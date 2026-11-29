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
    entry = entry.replace(chr(1), '')
    # Strip nested sizes block so we can inspect top-level price/originalPrice.
    entry_no_sizes = re.sub(r'\n\s*sizes:\s*\[.*?\],\n', '\n', entry, flags=re.S)
    has_top_price = re.search(r'^\s*price:\s*\d+,\s*$', entry_no_sizes, re.M) is not None
    has_top_original = re.search(r'^\s*originalPrice:\s*\d+,\s*$', entry_no_sizes, re.M) is not None
    first_size_price = None
    first_size_original = None
    size_match = re.search(r"label:\s*'Small',\s*price:\s*(\d+),\s*originalPrice:\s*(\d+),", entry)
    if size_match:
        first_size_price = int(size_match.group(1))
        first_size_original = int(size_match.group(2))
    if not has_top_price and first_size_price is not None and has_top_original:
        entry = re.sub(
            r'(^\s*originalPrice:\s*\d+,\s*$)',
            lambda m: f'    price: {first_size_price},\n{m.group(1)}',
            entry,
            count=1,
            flags=re.M
        )
    if not has_top_original and first_size_original is not None and has_top_price:
        entry = re.sub(
            r'(^\s*price:\s*\d+,\s*$)',
            lambda m: f'{m.group(1)}\n    originalPrice: {first_size_original},',
            entry,
            count=1,
            flags=re.M
        )
    # If both top-level price and originalPrice are missing but we have size defaults, insert both before discount.
    if not has_top_price and not has_top_original and first_size_price is not None:
        entry = re.sub(
            r'(^\s*discount:\s*\d+,\s*$)',
            lambda m: f'    price: {first_size_price},\n    originalPrice: {first_size_original},\n{m.group(1)}',
            entry,
            count=1,
            flags=re.M
        )
    if entry != original_entry:
        fixed_body = fixed_body.replace(original_entry, entry, 1)
        fixed_count += 1

if fixed_count > 0:
    path.write_text(text[:product_array.start(1)] + fixed_body + text[product_array.end(1):], encoding='utf-8')
print(f'Fixed {fixed_count} products top-level price data')
