from pathlib import Path
import re

path = Path(__file__).resolve().parents[1] / 'src' / 'data' / 'products.jsx'
text = path.read_text(encoding='utf-8')
product_array = re.search(r'export const products = \[\n(.*?\n)\];\n', text, re.S)
if not product_array:
    raise RuntimeError('Unable to locate products array in products.jsx')

body = product_array.group(1)
entries = re.findall(r'(^  \{.*?^  \},)', body, re.S | re.M)
if not entries:
    raise RuntimeError('No product entries found')

new_body = body
updated_count = 0
for entry in entries:
    if 'sizes:' in entry:
        continue
    price_match = re.search(r'\n\s*price:\s*(\d+),', entry)
    original_match = re.search(r'\n\s*originalPrice:\s*(\d+),', entry)
    discount_match = re.search(r'\n\s*discount:\s*(\d+),', entry)
    if not price_match or not original_match or not discount_match:
        continue

    price = int(price_match.group(1))
    original_price = int(original_match.group(1))
    discount = int(discount_match.group(1))

    sizes = [
        ('Small', price, original_price, discount),
        ('Medium', round(price * 1.18), round(original_price * 1.18), discount),
        ('Large', round(price * 1.35), round(original_price * 1.35), discount)
    ]
    size_text = '    sizes: [\n'
    for label, p, op, d in sizes:
        size_text += f"      {{ label: '{label}', price: {p}, originalPrice: {op}, discount: {d} }},\n"
    size_text += '    ],\n'

    new_entry = re.sub(r'(\n\s*price:\s*\d+,)', '\n' + size_text + '\1', entry, count=1)
    new_body = new_body.replace(entry, new_entry, 1)
    updated_count += 1

if updated_count == 0:
    print('No products needed size insertion.')
else:
    new_text = text[:product_array.start(1)] + new_body + text[product_array.end(1):]
    path.write_text(new_text, encoding='utf-8')
    print(f'Updated {updated_count} product entries with size pricing.')
