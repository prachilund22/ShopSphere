const STOP_WORDS = new Set(['a', 'an', 'and', 'for', 'in', 'is', 'of', 'on', 'the', 'to', 'with']);

const normalize = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function getProductSearchScore(product, query) {
  const normalizedQuery = normalize(query);
  if (normalizedQuery.length === 1) {
    return normalize(product.title).startsWith(normalizedQuery) ? 20 : 0;
  }

  const rawTerms = normalizedQuery.split(' ').filter(Boolean);
  const terms = rawTerms.filter((term) => !STOP_WORDS.has(term));
  if (terms.length === 0) return 0;

  const fields = [
    { value: normalize(product.title), weight: 8 },
    { value: normalize(product.category), weight: 6 },
    { value: normalize(product.description), weight: 3 },
    { value: normalize((product.details || []).join(' ')), weight: 1 }
  ];

  let score = 0;
  for (const term of terms) {
    const match = fields.find((field) => field.value.includes(term));
    if (!match) return 0;
    score += match.weight;
  }

  if (fields[0].value.includes(normalizedQuery)) score += 12;
  return score;
}

export function searchProducts(query, productList) {
  return productList
    .map((product) => ({ product, score: getProductSearchScore(product, query) }))
    .filter(({ score }) => score > 0)
    .sort((left, right) => right.score - left.score || right.product.rating - left.product.rating)
    .map(({ product }) => product);
}
