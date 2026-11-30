import { categories, deals, products } from '../data/products';

const STOP_WORDS = new Set([
  'a', 'about', 'an', 'and', 'are', 'can', 'do', 'for', 'have', 'i', 'in', 'is',
  'it', 'me', 'my', 'of', 'on', 'or', 'please', 'product', 'products', 'show',
  'some', 'tell', 'the', 'to', 'what', 'which', 'with', 'you', 'your', 'account',
  'cart', 'checkout', 'delivery', 'help', 'login', 'order', 'orders', 'policy',
  'profile', 'refund', 'returns', 'shipping', 'status', 'track', 'tracking', 'sell',
  'available', 'browse', 'buy', 'catalog', 'collection', 'collections', 'find',
  'inventory', 'item', 'items', 'list', 'recommend', 'shop', 'shopping'
]);

const TRACKING_STEPS = ['Order placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];

const normalize = (value) => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const siteKnowledge = {
  storeName: 'ShopSphere',
  currency: 'INR (₹)',
  catalog: {
    productCount: products.length,
    categories: categories.map((category) => ({
      name: category,
      productCount: products.filter((product) => product.category === category).length
    })),
    inventoryNote: 'Shared stock counts are stored in MongoDB Atlas and update after purchases; they are not live retailer inventory.'
  },
  promotions: deals,
  policies: {
    shipping: 'Shipping costs ₹99 for a non-empty cart with subtotal ₹500 or less. Shipping is free when subtotal is greater than ₹500.',
    coupons: {
      SAVE10: '10% off the cart subtotal.',
      WELCOME5: '5% off the cart subtotal.'
    },
    returns: 'A return can be requested within 3 days of purchase. A request does not guarantee approval. The app does not define a refund processing time.',
    delivery: 'Orders show a 2-4 day estimated delivery window; this is not a carrier estimate.'
  },
  websiteFeatures: [
    'Home page: featured products, categories, promotional banners, and trending products.',
    'Product listing: search by product title, filter by category, price range, and minimum rating, and sort products.',
    'Product details: product specifications, available sizes when provided, ratings, reviews, wishlist, and add-to-cart controls.',
    'Cart: change quantities, remove items, clear the cart, apply coupon codes, and review shipping and totals.',
    'Checkout: login is required; the form collects a shipping address and offers UPI, card, and cash-on-delivery choices.',
    'Wishlist: view saved products.',
    'Account: registration, login, profile, and order history.',
    'Orders: account-specific order summary, status timeline, and return-request history persisted in MongoDB Atlas.',
    'ShopSphere is an e-commerce storefront. Account names, emails, hashed passwords, carts, and orders are stored in MongoDB Atlas. Wishlists and reviews are stored in separate collections, and inventory is shared in its own collection. Theme and recently viewed products stay in the current browser.',
    'Newsletter: when EmailJS is configured, the form sends the configured email template. The success message confirms subscription but does not promise a welcome email.',
    'The checkout page offers UPI, card, and cash-on-delivery options. Do not claim that a payment was processed.',
    'Order status follows the in-app timeline and is not connected to live carrier tracking.'
  ]
};

function productSummary(product, inventory) {
  return {
    id: product.id,
    title: product.title,
    category: product.category,
    price: product.price,
    originalPrice: product.originalPrice,
    discountPercent: product.discount,
    rating: product.rating,
    reviewCount: product.reviews,
    stock: inventory?.[product.id] ?? product.stock,
    sizes: (product.sizes || []).map((size) => {
      if (typeof size === 'string') return size;
      return {
        label: size.label,
        price: size.price,
        originalPrice: size.originalPrice
      };
    }),
    description: product.description,
    details: (product.details || []).slice(0, 3).map((detail) => String(detail).slice(0, 240))
  };
}

function getRelevantProducts(message, inventory) {
  const query = normalize(message);
  const terms = query.split(' ').filter((term) => term.length > 1 && !STOP_WORDS.has(term));
  const requestedCategory = categories.find((category) => query.includes(normalize(category)))
    || categories.find((category) => normalize(category).split(' ').some((part) => part.length > 3 && terms.includes(part)));
  const maxPriceMatch = String(message).match(/(?:under|below|less than|max(?:imum)?(?: price)?(?: of)?)\s*(?:₹|rs\.?\s*)?([\d,]+)|up to\s*(?:₹|rs\.?\s*)([\d,]+)/i);
  const maxPrice = maxPriceMatch ? Number((maxPriceMatch[1] || maxPriceMatch[2]).replace(/,/g, '')) : null;
  const cheapest = /\b(cheapest|lowest price|least expensive)\b/i.test(message);
  const mostExpensive = /\b(most expensive|highest price|priciest)\b/i.test(message);
  const topRated = /\b(best rated|top rated|highest rated|trending|popular)\b/i.test(message);
  const broadCatalogQuestion = /\b(products?|catalog|inventory|items|collections|sell|available|recommend|browse)\b/i.test(message);
  const hasCatalogFilter = Boolean(requestedCategory || maxPrice !== null || cheapest || mostExpensive || topRated);

  let candidates = products.filter((product) => !requestedCategory || product.category === requestedCategory);
  if (maxPrice !== null) candidates = candidates.filter((product) => product.price <= maxPrice);

  const scored = candidates.map((product) => {
    const title = normalize(product.title);
    const category = normalize(product.category);
    const details = normalize([product.description, ...(product.details || [])].join(' '));
    const score = terms.reduce((total, term) => {
      if (title.includes(term)) return total + 5;
      if (category.includes(term)) return total + 4;
      return details.includes(term) ? total + 1 : total;
    }, 0);
    return { product, score };
  });

  const matching = scored.filter(({ score }) =>
    hasCatalogFilter || score > 0 || (broadCatalogQuestion && terms.length === 0)
  );

  matching.sort((left, right) => {
    if (cheapest) return left.product.price - right.product.price;
    if (mostExpensive) return right.product.price - left.product.price;
    if (topRated || requestedCategory || maxPrice !== null || (broadCatalogQuestion && terms.length === 0)) {
      return right.product.rating - left.product.rating || right.score - left.score;
    }
    return right.score - left.score || right.product.rating - left.product.rating;
  });

  return {
    totalMatches: matching.length,
    products: matching.slice(0, 5).map(({ product }) => productSummary(product, inventory))
  };
}

function summarizeOrder(order) {
  if (!order) return null;
  const steps = Array.isArray(order.trackingSteps) && order.trackingSteps.length
    ? order.trackingSteps
    : TRACKING_STEPS;
  const placedAt = order.placedAt ? new Date(order.placedAt).getTime() : Date.now();
  const automaticIndex = Math.min(steps.length - 1, Math.floor(Math.max(0, Date.now() - placedAt) / 5000));
  const statusIndex = Math.max(order.trackingIndex || 0, automaticIndex);

  return {
    orderId: order.orderId,
    status: steps[statusIndex] || order.status || null,
    placedAt: order.placedAt,
    estimatedDelivery: order.estimatedDelivery,
    total: order.total,
    items: (order.items || []).map((item) => ({
      product: item.product?.title || item.title || null,
      quantity: item.quantity,
      size: item.selectedSize || null,
      unitPrice: item.price
    })),
    returns: (order.returns || []).map((returnRequest) => ({
      returnId: returnRequest.returnId,
      status: returnRequest.status,
      requestedAt: returnRequest.requestedAt,
      refundAmount: returnRequest.refundAmount
    }))
  };
}

export function buildChatContext({ message, currentUser, lastOrder, orderHistory, inventory }) {
  const userEmail = currentUser?.email?.toLowerCase();
  const userOrders = userEmail
    ? (Array.isArray(orderHistory) ? orderHistory : []).filter((order) => order.userEmail?.toLowerCase() === userEmail)
    : [];
  const userLastOrder = userEmail && lastOrder?.userEmail?.toLowerCase() === userEmail ? lastOrder : null;

  return {
    userName: currentUser?.name || null,
    storeKnowledge: siteKnowledge,
    relevantCatalog: getRelevantProducts(message, inventory),
    customerOrders: userEmail
      ? {
          lastOrder: summarizeOrder(userLastOrder),
          recentOrders: userOrders.slice(0, 5).map(summarizeOrder)
        }
      : null
  };
}
