import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { products } from '../data/products';
import { Spinner } from '../components/LoadingUI';
import { formatPrice } from '../utils/format';

const ShopSphereContext = createContext(null);

const STORAGE_KEYS = {
  theme: 'shopsphere-theme',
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

const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('shopsphere-session-token');
  const response = await fetch(endpoint, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });
  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.error || `Request failed (${response.status}).`);
  }
  return payload;
};

const productMap = Object.fromEntries(products.map((product) => [product.id, product]));
const clampQuantity = (quantity, max = 9) => Math.max(1, Math.min(max, quantity));
const defaultInventory = Object.fromEntries(products.map((product) => [product.id, product.stock]));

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
  const [currentUser, setCurrentUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [theme, setTheme] = useState(() => readJSON(STORAGE_KEYS.theme, 'light'));
  const [lastOrder, setLastOrder] = useState(null);
  const [orderHistory, setOrderHistory] = useState([]);
  const [inventory, setInventory] = useState(defaultInventory);
  const [recentlyViewed, setRecentlyViewed] = useState(() => readJSON(STORAGE_KEYS.recentlyViewed, []));
  const [reviews, setReviews] = useState({});
  const [accountDataReady, setAccountDataReady] = useState(() => !localStorage.getItem('shopsphere-session-token'));
  const [toasts, setToasts] = useState([]);
  const orderInProgress = useRef(false);

  const applyAccountState = (state = {}, savedWishlist = [], sharedInventory = {}) => {
    setCart(Array.isArray(state.cart) ? state.cart : []);
    setWishlist(Array.isArray(savedWishlist) ? savedWishlist : []);
    setInventory({
      ...defaultInventory,
      ...(sharedInventory && typeof sharedInventory === 'object' ? sharedInventory : {})
    });
    setLastOrder(state.lastOrder || null);
    setOrderHistory(Array.isArray(state.orderHistory) ? state.orderHistory : []);
    setAccountDataReady(true);
  };

  useEffect(() => {
    const token = localStorage.getItem('shopsphere-session-token');
    if (!token) {
      setAccountDataReady(true);
      apiRequest('/api/inventory')
        .then(({ inventory: sharedInventory }) => {
          setInventory({ ...defaultInventory, ...(sharedInventory || {}) });
        })
        .catch((error) => {
          showToast(`Unable to load inventory: ${error.message}`, 'error');
        });
      return;
    }

    apiRequest('/api/session')
      .then(({ user, state, wishlist: savedWishlist, inventory: sharedInventory }) => {
        setCurrentUser(user);
        applyAccountState(state, savedWishlist, sharedInventory);
      })
      .catch((error) => {
        localStorage.removeItem('shopsphere-session-token');
        setAccountDataReady(true);
        showToast(`Could not restore your account: ${error.message}`, 'error');
        apiRequest('/api/inventory')
          .then(({ inventory: sharedInventory }) => {
            setInventory({ ...defaultInventory, ...(sharedInventory || {}) });
          })
          .catch((inventoryError) => {
            showToast(`Unable to load inventory: ${inventoryError.message}`, 'error');
          });
      });
  }, []);

  useEffect(() => {
    apiRequest('/api/reviews')
      .then(({ reviews: savedReviews }) => {
        setReviews(savedReviews && typeof savedReviews === 'object' ? savedReviews : {});
      })
      .catch((error) => {
        showToast(`Unable to load reviews: ${error.message}`, 'error');
      });
  }, [currentUser]);

  useEffect(() => writeJSON(STORAGE_KEYS.theme, theme), [theme]);
  useEffect(() => writeJSON(STORAGE_KEYS.recentlyViewed, recentlyViewed), [recentlyViewed]);

  useEffect(() => {
    if (!currentUser || !accountDataReady) return undefined;
    const timer = window.setTimeout(() => {
      apiRequest('/api/account/state', {
        method: 'PUT',
        body: JSON.stringify({
          state: { cart, lastOrder, orderHistory }
        })
      }).catch((error) => {
        showToast(`Unable to save your account data: ${error.message}`, 'error');
      });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [currentUser, accountDataReady, cart, lastOrder, orderHistory]);

  useEffect(() => {
    if (!currentUser || !accountDataReady) return undefined;
    const timer = window.setTimeout(() => {
      apiRequest('/api/account/wishlist', {
        method: 'PUT',
        body: JSON.stringify({ items: wishlist })
      }).catch((error) => {
        showToast(`Unable to save your wishlist: ${error.message}`, 'error');
      });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [currentUser, accountDataReady, wishlist]);

  useEffect(() => {
    if (!currentUser || !accountDataReady) return undefined;
    const timer = window.setTimeout(() => {
      apiRequest('/api/inventory', {
        method: 'PUT',
        body: JSON.stringify({ inventory })
      }).catch((error) => {
        showToast(`Unable to save inventory: ${error.message}`, 'error');
      });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [currentUser, accountDataReady, inventory]);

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

  const register = async ({ name, email, password }) => {
    try {
      await apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
      });
      showToast('Registration successful. Please login with the same details.', 'success');
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  };

  const login = async ({ email, password }) => {
    try {
      const { token, user, state, wishlist: savedWishlist, inventory: sharedInventory } = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      localStorage.setItem('shopsphere-session-token', token);
      setAccountDataReady(false);
      applyAccountState(state, savedWishlist, sharedInventory);
      setCurrentUser(user);
      showToast(`Welcome back, ${user.name}!`, 'success');
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  };

  const logout = () => {
    if (!window.confirm('Are you sure you want to log out?')) return;
    apiRequest('/api/auth/logout', { method: 'POST' }).catch((error) => {
      showToast(`Could not end the server session: ${error.message}`, 'error');
    });
    localStorage.removeItem('shopsphere-session-token');
    setCurrentUser(null);
    setCart([]);
    setWishlist([]);
    setLastOrder(null);
    setOrderHistory([]);
    setReviews({});
    setAccountDataReady(true);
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

  const addReview = async (productId, { rating, comment = '' }) => {
    if (!currentUser) {
      return { ok: false, message: 'Login required to submit a review.' };
    }
    try {
      const { review } = await apiRequest('/api/reviews', {
        method: 'POST',
        body: JSON.stringify({ productId, rating: Number(rating), comment: comment.trim() })
      });
      setReviews((existing) => ({
        ...existing,
        [productId]: [...(existing[productId] || []), review]
      }));
      showToast('Thanks for your review!', 'success');
      return { ok: true };
    } catch (error) {
      showToast(`Unable to save your review: ${error.message}`, 'error');
      return { ok: false, message: error.message };
    }
  };

  const deleteReview = async (productId, reviewId) => {
    if (!currentUser || !reviewId) {
      showToast('Please log in to delete your review.', 'info');
      return false;
    }

    try {
      await apiRequest(`/api/reviews/${encodeURIComponent(reviewId)}`, { method: 'DELETE' });
      setReviews((existing) => ({
        ...existing,
        [productId]: (existing[productId] || []).filter((review) => review.reviewId !== reviewId)
      }));
      showToast('Your review has been deleted.', 'success');
      return true;
    } catch (error) {
      showToast(`Unable to delete your review: ${error.message}`, 'error');
      return false;
    }
  };

  const placeOrder = async (orderDetails) => {
    if (orderInProgress.current) return null;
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
    const nextInventory = cart.reduce((next, item) => ({
      ...next,
      [item.productId]: Math.max(0, (inventory[item.productId] ?? productMap[item.productId]?.stock ?? 0) - item.quantity)
    }), { ...inventory });
    const nextOrderHistory = [savedOrder, ...orderHistory];
    orderInProgress.current = true;
    try {
      await apiRequest('/api/inventory', {
        method: 'PUT',
        body: JSON.stringify({ inventory: nextInventory })
      });
      await apiRequest('/api/account/state', {
        method: 'PUT',
        body: JSON.stringify({
          state: {
            cart: [],
            lastOrder: savedOrder,
            orderHistory: nextOrderHistory
          }
        })
      });
    } catch (error) {
      showToast(`Unable to save your order and update inventory: ${error.message}`, 'error');
      return null;
    } finally {
      orderInProgress.current = false;
    }

    setInventory(nextInventory);
    setLastOrder(savedOrder);
    setOrderHistory(nextOrderHistory);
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
      deleteReview,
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
      reviews,
      toasts
    ]
  );

  if (!accountDataReady) {
    return <div className="container page-section"><Spinner /></div>;
  }

  return <ShopSphereContext.Provider value={value}>{children}</ShopSphereContext.Provider>;
}

export const useShopSphere = () => {
  const context = useContext(ShopSphereContext);
  if (!context) {
    throw new Error('useShopSphere must be used within ShopSphereProvider');
  }
  return context;
};