import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { products } from '../data/products';
import { formatPrice } from '../utils/format';

const ShopSphereContext = createContext(null);

const STORAGE_KEYS = {
  users: 'shopsphere-users',
  session: 'shopsphere-current-user',
  reviews: 'shopsphere-reviews',
  cart: 'shopsphere-cart',
  wishlist: 'shopsphere-wishlist',
  inventory: 'shopsphere-inventory',
  theme: 'shopsphere-theme',
  lastOrder: 'shopsphere-last-order',
  orderHistory: 'shopsphere-order-history',
  recentlyViewed: 'shopsphere-recently-viewed'
};

const readJSON = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const productMap = Object.fromEntries(products.map((product) => [product.id, product]));
const clampQuantity = (quantity, max = 9) => Math.max(1, Math.min(max, quantity));
const readInventory = (orderHistory) => {
  const savedInventory = readJSON(STORAGE_KEYS.inventory, null);
  if (savedInventory && typeof savedInventory === 'object' && !Array.isArray(savedInventory)) {
    return Object.fromEntries(products.map((product) => {
      const stock = savedInventory[product.id];
      return [product.id, Number.isInteger(stock) && stock >= 0 ? stock : product.stock];
    }));
  }

  const inventory = Object.fromEntries(products.map((product) => [product.id, product.stock]));
  (Array.isArray(orderHistory) ? orderHistory : []).forEach((order) => {
    (Array.isArray(order.items) ? order.items : []).forEach((item) => {
      const product = productMap[item.productId];
      if (!product || !Number.isFinite(item.quantity) || item.quantity <= 0) return;
      inventory[item.productId] = Math.max(0, inventory[item.productId] - item.quantity);
    });
  });
  return inventory;
};

const findSizeOption = (product, selectedSize) => {
  if (!product?.sizes || product.sizes.length === 0) return null;
  const sizes = product.sizes;
  if (typeof sizes[0] === 'string') {
    return sizes.includes(selectedSize) ? { label: selectedSize } : null;
  }
  return sizes.find((option) => option.label === selectedSize) || sizes[0];
};

const getPriceForVariant = (product, selectedSize) => {
  const option = findSizeOption(product, selectedSize);
  return option?.price ?? product.price;
};

export function ShopSphereProvider({ children }) {
  const [users, setUsers] = useState(() => readJSON(STORAGE_KEYS.users, []));
  const [currentUser, setCurrentUser] = useState(() => readJSON(STORAGE_KEYS.session, null));
  const [cart, setCart] = useState(() => readJSON(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readJSON(STORAGE_KEYS.wishlist, []));
  const [theme, setTheme] = useState(() => readJSON(STORAGE_KEYS.theme, 'light'));
  const [lastOrder, setLastOrder] = useState(() => readJSON(STORAGE_KEYS.lastOrder, null));
  const [orderHistory, setOrderHistory] = useState(() => readJSON(STORAGE_KEYS.orderHistory, []));
  const [inventory, setInventory] = useState(() => readInventory(orderHistory));
  const [recentlyViewed, setRecentlyViewed] = useState(() => readJSON(STORAGE_KEYS.recentlyViewed, []));
  const [reviews, setReviews] = useState(() => readJSON(STORAGE_KEYS.reviews, {}));
  const [toasts, setToasts] = useState([]);

  useEffect(() => writeJSON(STORAGE_KEYS.users, users), [users]);
  useEffect(() => writeJSON(STORAGE_KEYS.session, currentUser), [currentUser]);
  useEffect(() => writeJSON(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeJSON(STORAGE_KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => writeJSON(STORAGE_KEYS.inventory, inventory), [inventory]);
  useEffect(() => writeJSON(STORAGE_KEYS.theme, theme), [theme]);
  useEffect(() => writeJSON(STORAGE_KEYS.lastOrder, lastOrder), [lastOrder]);
  useEffect(() => writeJSON(STORAGE_KEYS.orderHistory, orderHistory), [orderHistory]);
  useEffect(() => writeJSON(STORAGE_KEYS.recentlyViewed, recentlyViewed), [recentlyViewed]);
  useEffect(() => writeJSON(STORAGE_KEYS.reviews, reviews), [reviews]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const showToast = (message, type = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setToasts((existing) => [...existing, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((existing) => existing.filter((toast) => toast.id !== id));
    }, 2800);
  };

  const requireLoginForShopping = () => {
    if (currentUser) return true;
    showToast('Please log in to add items to your cart or wishlist.', 'info');
    return false;
  };

  const register = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((user) => user.email === normalizedEmail)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    const nextUser = { name: name.trim(), email: normalizedEmail, password };
    setUsers((existing) => [...existing, nextUser]);
    showToast('Registration successful. Please login with the same details.', 'success');
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const matchedUser = users.find((user) => user.email === normalizedEmail && user.password === password);
    if (!matchedUser) {
      return { ok: false, message: 'Invalid email or password.' };
    }
    setCurrentUser({ name: matchedUser.name, email: matchedUser.email });
    showToast(`Welcome back, ${matchedUser.name}!`, 'success');
    return { ok: true };
  };

  const logout = () => {
    if (!window.confirm('Are you sure you want to log out?')) return;
    setCurrentUser(null);
    showToast('You have been successfully logged out.', 'success');
  };

  const addToCart = (productId, quantity = 1, variant = {}) => {
    if (!requireLoginForShopping()) return false;

    const selectedSize = variant.selectedSize || '';
    const product = productMap[productId];
    if (!product) {
      showToast('This product is unavailable.', 'info');
      return false;
    }
    const stockLimit = inventory[productId] ?? product.stock;
    if (stockLimit <= 0) {
      showToast('This product is out of stock.', 'info');
      return false;
    }
    let reachedStockLimit = false;
    let addedToCart = false;
    setCart((existing) => {
      const found = existing.find((item) => item.productId === productId && item.selectedSize === selectedSize);
      if (found) {
        if (found.quantity >= stockLimit) {
          reachedStockLimit = true;
          return existing;
        }
        const nextQuantity = found.quantity + quantity;
        if (nextQuantity > stockLimit) {
          reachedStockLimit = true;
        }
        addedToCart = true;
        return existing.map((item) =>
          item.productId === productId && item.selectedSize === selectedSize
            ? { ...item, quantity: clampQuantity(nextQuantity, stockLimit) }
            : item
        );
      }
      if (quantity > stockLimit) {
        reachedStockLimit = true;
      }
      addedToCart = true;
      return [...existing, { productId, quantity: clampQuantity(quantity, stockLimit), selectedSize }];
    });
    if (reachedStockLimit) {
      showToast('No more units available.', 'info');
    }
    if (addedToCart) {
      showToast('Product added to cart.', 'success');
    }
    return addedToCart;
  };

  const updateCartQuantity = (productId, delta, selectedSize = '') => {
    if (delta > 0 && !requireLoginForShopping()) return;

    const product = productMap[productId];
    const stockLimit = inventory[productId] ?? product?.stock ?? 0;
    let reachedStockLimit = false;
    setCart((existing) =>
      existing
        .map((item) => {
          if (item.productId !== productId || item.selectedSize !== selectedSize) {
            return item;
          }

          if (delta > 0 && item.quantity >= stockLimit) {
            reachedStockLimit = true;
            return item;
          }

          const nextQuantity = item.quantity + delta;
          if (delta > 0 && nextQuantity > stockLimit) {
            reachedStockLimit = true;
          }

          return { ...item, quantity: clampQuantity(nextQuantity, stockLimit) };
        })
        .filter((item) => item.quantity > 0)
    );
    if (reachedStockLimit) {
      showToast('No more units available.', 'info');
    }
  };

  const removeFromCart = (productId, selectedSize = '') => {
    setCart((existing) =>
      selectedSize
        ? existing.filter((item) => !(item.productId === productId && item.selectedSize === selectedSize))
        : existing.filter((item) => item.productId !== productId)
    );
    showToast('Product removed from cart.', 'info');
  };

  const clearCart = () => {
    setCart([]);
    showToast('Cart cleared.', 'info');
  };

  const addToWishlist = (productId) => {
    if (!requireLoginForShopping()) return false;

    setWishlist((existing) => (existing.includes(productId) ? existing : [...existing, productId]));
    showToast('Saved to wishlist.', 'success');
    return true;
  };

  const removeFromWishlist = (productId) => {
    setWishlist((existing) => existing.filter((id) => id !== productId));
    showToast('Removed from wishlist.', 'info');
  };

  const toggleWishlist = (productId) => {
    if (!requireLoginForShopping()) return;

    if (wishlist.includes(productId)) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  };

  const addRecentlyViewed = (productId) => {
    setRecentlyViewed((existing) => {
      const next = [productId, ...existing.filter((id) => id !== productId)];
      return next.slice(0, 8);
    });
  };

  const addReview = (productId, { rating, comment = '' }) => {
    if (!currentUser) {
      return { ok: false, message: 'Login required to submit a review.' };
    }
    const next = { user: currentUser.email, name: currentUser.name, rating: Number(rating), comment: comment.trim(), date: new Date().toISOString() };
    setReviews((existing) => {
      const productReviews = existing[productId] ? [...existing[productId], next] : [next];
      return { ...existing, [productId]: productReviews };
    });
    showToast('Thanks for your review!', 'success');
    return { ok: true };
  };

  const placeOrder = (orderDetails) => {
    const unavailableItem = cart.find((item) => {
      const product = productMap[item.productId];
      const stockLimit = inventory[item.productId] ?? product?.stock ?? 0;
      return item.quantity > stockLimit;
    });
    if (unavailableItem) {
      showToast('Some items no longer have enough stock. Please update your cart.', 'info');
      return null;
    }

    const orderId = `SS-${Math.floor(100000 + Math.random() * 900000)}`;
    const purchasedItems = cart.map((item) => ({
      ...item,
      product: productMap[item.productId],
      price: getPriceForVariant(productMap[item.productId], item.selectedSize)
    }));
    const subtotal = purchasedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const trackingSteps = ['Order placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];
    const savedOrder = {
      orderId,
      items: purchasedItems,
      subtotal,
      total: orderDetails.total,
      shippingAddress: orderDetails.shippingAddress,
      paymentMethod: orderDetails.paymentMethod,
      userEmail: currentUser?.email || null,
      placedAt: new Date().toISOString(),
      status: trackingSteps[0],
      trackingSteps,
      trackingIndex: 0,
      returns: [],
      estimatedDelivery: '2-4 days'
    };
    setInventory((existing) => cart.reduce((next, item) => ({
      ...next,
      [item.productId]: Math.max(0, (existing[item.productId] ?? productMap[item.productId]?.stock ?? 0) - item.quantity)
    }), { ...existing }));
    setLastOrder(savedOrder);
    setOrderHistory((existing) => [savedOrder, ...existing]);
    setCart([]);
    showToast('Order placed successfully.', 'success');
    return savedOrder;
  };

  const updateReturnStatus = (orderId, returnId, status) => {
    setOrderHistory((existing) =>
      existing.map((order) => {
        if (order.orderId !== orderId) return order;
        const nextReturns = (order.returns || []).map((r) => {
          if (r.returnId !== returnId) return r;
          const idx = r.returnSteps.indexOf(status);
          return { ...r, status, returnIndex: idx >= 0 ? idx : r.returnIndex };
        });
        return { ...order, returns: nextReturns };
      })
    );
  };

  const requestReturn = (orderId, { items = null, reason = 'No longer needed', note = '' } = {}) => {
    const order = orderHistory.find((o) => o.orderId === orderId) || (lastOrder && lastOrder.orderId === orderId ? lastOrder : null);
    if (!order) {
      showToast('Order not found.', 'info');
      return null;
    }

    // enforce 3-day return window
    const placedAtTime = order.placedAt ? new Date(order.placedAt).getTime() : 0;
    const threeDaysMs = 3 * 24 * 60 * 60 * 1000;
    if (Date.now() - placedAtTime > threeDaysMs) {
      showToast('Return window expired. Returns are allowed within 3 days of purchase.', 'info');
      return null;
    }

    const selectedItems =
      items && Array.isArray(items) && items.length > 0
        ? items.map((it) => {
            const original = order.items.find((oi) => oi.productId === it.productId && (it.selectedSize ? oi.selectedSize === it.selectedSize : true));
            const price = original?.price ?? (productMap[it.productId]?.price ?? 0);
            return { productId: it.productId, quantity: it.quantity ?? 1, price };
          })
        : order.items.map((it) => ({ productId: it.productId, quantity: it.quantity, price: it.price }));

    // compute refundAmount defensively using original order item prices when available
    const refundAmount = selectedItems.reduce((sum, it) => {
      const original = order.items.find((oi) => oi.productId === it.productId && (it.selectedSize ? oi.selectedSize === it.selectedSize : true));
      const priceFromOriginal = original?.price;
      const unitPrice = typeof priceFromOriginal === 'number' ? priceFromOriginal : typeof it.price === 'number' ? it.price : productMap[it.productId]?.price ?? 0;
      return sum + unitPrice * (it.quantity || 1);
    }, 0);

    const returnId = `R-${Math.floor(100000 + Math.random() * 900000)}`;
    const returnSteps = ['Requested', 'Approved', 'Pickup scheduled', 'Picked up', 'Received', 'Refunded'];
    const newReturn = {
      returnId,
      items: selectedItems,
      reason,
      note,
      requestedAt: new Date().toISOString(),
      status: 'Requested',
      returnSteps,
      returnIndex: 0,
      refundAmount
    };

    setOrderHistory((existing) => existing.map((o) => (o.orderId === orderId ? { ...o, returns: [...(o.returns || []), newReturn] } : o)));

    if (lastOrder && lastOrder.orderId === orderId) {
      setLastOrder((lo) => ({ ...lo, returns: [...(lo.returns || []), newReturn] }));
    }

    showToast(`Return requested. Refund: ${formatPrice(refundAmount)}`, 'success');
    console.debug('New return created', newReturn);

    // demo auto-advance
    const advance = (stepIndex, delay) =>
      window.setTimeout(() => {
        const step = returnSteps[stepIndex];
        if (step) updateReturnStatus(orderId, returnId, step);
      }, delay);

    advance(1, 5000);
    advance(2, 10000);
    advance(3, 15000);
    advance(4, 20000);
    advance(5, 25000);

    return newReturn;
  };

  const cartItems = cart
    .map((item) => {
      const product = productMap[item.productId];
      if (!product) return null;
      return {
        ...item,
        product,
        price: getPriceForVariant(product, item.selectedSize)
      };
    })
    .filter(Boolean);
  const wishlistItems = wishlist.map((productId) => productMap[productId]).filter(Boolean);
  const recentlyViewedItems = recentlyViewed.map((productId) => productMap[productId]).filter(Boolean);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const userOrderHistory = useMemo(() => {
    if (!currentUser) return [];
    const email = currentUser.email.toLowerCase();
    return orderHistory.filter((order) => order.userEmail?.toLowerCase() === email);
  }, [currentUser, orderHistory]);
  const userLastOrder = useMemo(() => {
    if (!currentUser || lastOrder?.userEmail?.toLowerCase() !== currentUser.email.toLowerCase()) return null;
    return lastOrder;
  }, [currentUser, lastOrder]);

  const value = useMemo(
    () => ({
      users,
      currentUser,
      cart,
      cartItems,
      cartCount,
      cartSubtotal,
      inventory,
      wishlist,
      wishlistItems,
      wishlistCount: wishlist.length,
      theme,
      lastOrder: userLastOrder,
      orderHistory: userOrderHistory,
      recentlyViewedItems,
      reviews,
      toasts,
      addReview,
      register,
      login,
      logout,
      showToast,
      toggleTheme: () => setTheme((existing) => (existing === 'light' ? 'dark' : 'light')),
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      addRecentlyViewed,
      placeOrder,
      requestReturn,
      updateReturnStatus,
      dismissToast: (id) => setToasts((existing) => existing.filter((toast) => toast.id !== id))
    }),
    [
      users,
      currentUser,
      cart,
      cartItems,
      cartCount,
      cartSubtotal,
      inventory,
      wishlist,
      wishlistItems,
      theme,
      userLastOrder,
      userOrderHistory,
      recentlyViewedItems,
      toasts
    ]
  );

  return <ShopSphereContext.Provider value={value}>{children}</ShopSphereContext.Provider>;
}

export const useShopSphere = () => {
  const context = useContext(ShopSphereContext);
  if (!context) {
    throw new Error('useShopSphere must be used within ShopSphereProvider');
  }
  return context;
};