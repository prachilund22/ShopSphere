from pathlib import Path
import re

path = Path(__file__).resolve().parents[1] / 'src' / 'data' / 'products.jsx'
text = path.read_text(encoding='utf-8')
text = text.replace(chr(1), '')

product_array = re.search(r'export const products = \[\n(.*?\n)\];\n', text, re.S)
if not product_array:
    raise RuntimeError('Unable to locate products array')
body = product_array.group(1)
entries = re.findall(r'(^  \{.*?^  \},)', body, re.S | re.M)
if not entries:
    raise RuntimeError('No product entries found')

fixed_body = body
fixed_count = 0
for entry in entries:
    original_entry = entry
    # Remove any stray control chars
    entry = entry.replace(chr(1), '')
    # Detect if the top-level base price is missing by stripping nested size blocks.
    entry_without_sizes = re.sub(r'\n\s*sizes:\s*\[.*?\],\n', '\n', entry, flags=re.S)
    base_price_missing = re.search(r'^\s*price:\s*\d+,\s*$', entry_without_sizes, re.M) is None
    if base_price_missing:
        size_price_match = re.search(r"label: 'Small', price: (\d+),", entry)
        if size_price_match:
            base_price = int(size_price_match.group(1))
            entry = re.sub(r'(\n\s*originalPrice:\s*\d+,)', f'\n    price: {base_price},\1', entry, count=1)
    # If sizes are missing, add default size options before price
    if 'sizes:' not in entry:
        price_match = re.search(r'\n\s*price:\s*(\d+),', entry)
        original_match = re.search(r'\n\s*originalPrice:\s*(\d+),', entry)
        discount_match = re.search(r'\n\s*discount:\s*(\d+),', entry)
        if price_match and original_match and discount_match:
            price = int(price_match.group(1))
            original_price = int(original_match.group(1))
            discount = int(discount_match.group(1))
            size_text = '    sizes: [\n'
            size_text += f"      {{ label: 'Small', price: {price}, originalPrice: {original_price}, discount: {discount} }},\n"
            size_text += f"      {{ label: 'Medium', price: {round(price * 1.18)}, originalPrice: {round(original_price * 1.18)}, discount: {discount} }},\n"
            size_text += f"      {{ label: 'Large', price: {round(price * 1.35)}, originalPrice: {round(original_price * 1.35)}, discount: {discount} }},\n"
            size_text += '    ],\n'
            entry = re.sub(r'(\n\s*price:\s*\d+,)', '\n' + size_text + '\1', entry, count=1)
    if entry != original_entry:
        fixed_body = fixed_body.replace(original_entry, entry, 1)
        fixed_count += 1

if fixed_count > 0:
    new_text = text[:product_array.start(1)] + fixed_body + text[product_array.end(1):]
    path.write_text(new_text, encoding='utf-8')
print(f'Fixed {fixed_count} product entries')
