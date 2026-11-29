from pathlib import Path
import re

product_updates = {
    1: {
        'image': 'https://images.unsplash.com/photo-1518449071483-0cad9855172a?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1518449071483-0cad9855172a?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=900&q=80'
        ]
    },
    2: {
        'image': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80'
        ]
    },
    3: {
        'image': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80'
        ]
    },
    4: {
        'image': 'https://images.unsplash.com/photo-1580689166207-8f1d6f012808?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1580689166207-8f1d6f012808?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=900&q=80'
        ]
    },
    5: {
        'image': 'https://images.unsplash.com/photo-1515548210389-7fe6f1f3d534?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1515548210389-7fe6f1f3d534?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1519741499595-5a1eb51381bb?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=900&q=80'
        ]
    },
    6: {
        'image': 'https://images.unsplash.com/photo-1520975919172-28b31708c1b6?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1520975919172-28b31708c1b6?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1520975919172-28b31708c1b6?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1520975919172-28b31708c1b6?auto=format&fit=crop&w=900&q=80'
        ]
    },
    7: {
        'image': 'https://images.unsplash.com/photo-1512058564366-c9b34ba38bfa?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1512058564366-c9b34ba38bfa?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1512058564366-c9b34ba38bfa?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80'
        ]
    },
    8: {
        'image': 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80'
        ]
    },
    9: {
        'image': 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80'
        ]
    },
    10: {
        'image': 'https://images.unsplash.com/photo-1522535795691-94e9d0c5c56d?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1522535795691-94e9d0c5c56d?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1522535795691-94e9d0c5c56d?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=900&q=80'
        ]
    },
    11: {
        'image': 'https://images.unsplash.com/photo-1520418869870-8c4c8db16035?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1520418869870-8c4c8db16035?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1520418869870-8c4c8db16035?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1509475826633-fed577a2c71b?auto=format&fit=crop&w=900&q=80'
        ]
    },
    12: {
        'image': 'https://images.unsplash.com/photo-1517832278610-1c30d3ab70aa?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1517832278610-1c30d3ab70aa?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1517832278610-1c30d3ab70aa?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1534308143481-6520fd7c2a0c?auto=format&fit=crop&w=900&q=80'
        ]
    },
    13: {
        'image': 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80'
        ]
    },
    14: {
        'image': 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1525097487452-6278ff080c31?auto=format&fit=crop&w=900&q=80'
        ]
    },
    15: {
        'image': 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1560185127-6ae8d4ab1c61?auto=format&fit=crop&w=900&q=80'
        ]
    },
    16: {
        'image': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80'
        ]
    },
    17: {
        'image': 'https://images.unsplash.com/photo-1522252234503-e356532cafd5?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1522252234503-e356532cafd5?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1522252234503-e356532cafd5?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1520975919172-28b31708c1b6?auto=format&fit=crop&w=900&q=80'
        ]
    },
    18: {
        'image': 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80'
        ]
    },
    19: {
        'image': 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1595950659430-c3a7eae4a711?auto=format&fit=crop&w=900&q=80'
        ]
    },
    20: {
        'image': 'https://images.unsplash.com/photo-1514894780887-121968d00567?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1514894780887-121968d00567?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1514894780887-121968d00567?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1493244040629-496f6d136cc3?auto=format&fit=crop&w=900&q=80'
        ]
    },
    21: {
        'image': 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80'
        ]
    },
    22: {
        'image': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1560963680-c6ac3c25fca0?auto=format&fit=crop&w=900&q=80'
        ]
    },
    23: {
        'image': 'https://images.unsplash.com/photo-1600181954859-87be2e0523f4?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1600181954859-87be2e0523f4?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1600181954859-87be2e0523f4?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1598514981769-314a8332b8ef?auto=format&fit=crop&w=900&q=80'
        ]
    },
    24: {
        'image': 'https://images.unsplash.com/photo-1500315331616-db5f89f1cb8e?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1500315331616-db5f89f1cb8e?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1500315331616-db5f89f1cb8e?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1528701800489-20c408d7ae6d?auto=format&fit=crop&w=900&q=80'
        ]
    },
    25: {
        'image': 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=900&q=80'
        ]
    },
    26: {
        'image': 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1517511620798-cec17d428bc0?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80'
        ]
    },
    27: {
        'image': 'https://images.unsplash.com/photo-1516685018646-549f13b0be4f?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1516685018646-549f13b0be4f?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1516685018646-549f13b0be4f?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1496412705862-e0088f16f791?auto=format&fit=crop&w=900&q=80'
        ]
    },
    28: {
        'image': 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80'
        ]
    },
    29: {
        'image': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80'
        ]
    },
    30: {
        'image': 'https://images.unsplash.com/photo-1517836277880-41e0d738b5d0?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1517836277880-41e0d738b5d0?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1517836277880-41e0d738b5d0?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1517836277880-41e0d738b5d0?auto=format&fit=crop&w=900&q=80'
        ]
    },
    31: {
        'image': 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1512481798526-2cd5be48ef28?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80'
        ]
    },
    32: {
        'image': 'https://images.unsplash.com/photo-1515003197210-e8f1f318ba72?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1515003197210-e8f1f318ba72?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1515003197210-e8f1f318ba72?auto=format&fit=crop&w=1200&q=80'
        ]
    },
    33: {
        'image': 'https://images.unsplash.com/photo-1549187774-b4e9e4ef11d6?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1549187774-b4e9e4ef11d6?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1529631437525-7764da2833d4?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1565625207940-03b88d51ef6f?auto=format&fit=crop&w=900&q=80'
        ]
    },
    34: {
        'image': 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        'gallery': [
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80'
        ]
    }
}

file_path = Path('src/data/products.jsx')
text = file_path.read_text(encoding='utf-8')

for product_id, data in product_updates.items():
    # Replace main image
    pattern_image = re.compile(
        rf"(id:\s*{product_id},\n(?:.*?\n)*?\s*image:\s*')([^']*)(',)",
        re.DOTALL
    )
    text, count_image = pattern_image.subn(
        lambda m: m.group(1) + data['image'] + m.group(3),
        text,
        count=1
    )
    if count_image != 1:
        raise RuntimeError(f'Image pattern not replaced for product {product_id}')

    gallery_text = ', '.join(f"'{url}'" for url in data['gallery'])
    pattern_gallery = re.compile(
        rf"(id:\s*{product_id},\n(?:.*?\n)*?\s*gallery:\s*\[)([^\]]*)(\])",
        re.DOTALL
    )
    text, count_gallery = pattern_gallery.subn(
        lambda m: m.group(1) + gallery_text + m.group(3),
        text,
        count=1
    )
    if count_gallery != 1:
        raise RuntimeError(f'Gallery pattern not replaced for product {product_id}')

file_path.write_text(text, encoding='utf-8')
print('Updated product images and galleries for all products.')
