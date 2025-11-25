


import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { Product, CartItem, Category, Order, ToastMessage, DeliveryAddress, Banner, Review, BundleOffer, Notification } from '../types';
import { DUMMY_PRODUCTS, DUMMY_CATEGORIES, DUMMY_ORDERS, DUMMY_BANNERS, DUMMY_REVIEWS, DUMMY_BUNDLE_OFFERS, DUMMY_NOTIFICATIONS } from '../constants';

type FreeDeliveryReason = 'MIN_SPEND' | 'MIN_QUANTITY' | null;

interface AppContextType {
  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: number) => boolean;
  clearProducts: () => void;

  // Categories
  categories: Category[];
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (category: Category) => void;
  deleteCategory: (categoryId: number) => void;
  clearCategories: () => void;

  // Bundles
  bundleOffers: BundleOffer[];

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartBundleDiscount: number;
  cartDeliveryCost: number;
  cartFinalTotal: number;
  
  // Orders
  orders: Order[];
  addOrder: (orderData: Omit<Order, 'id' | 'date' | 'status' | 'subtotal' | 'total' | 'deliveryCharge' | 'bundleDiscount'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  updateOrderPaymentStatus: (orderId: string, paymentStatus: Order['paymentStatus']) => void;
  shipOrder: (orderId: string, courierName: string, trackingNumber: string) => void;
  clearOrders: () => void;
  cancelOrder: (orderId: string) => void;
  // New UPI specific actions
  confirmUpiPayment: (orderId: string) => void;
  cancelUpiPayment: (orderId: string) => void;
  
  // Reviews
  reviews: Review[];
  addReview: (productId: number, reviewData: Omit<Review, 'id' | 'avatarUrl' | 'productId'>) => void;
  clearReviews: () => void;
  
  // Notifications
  notifications: Notification[];
  markNotificationAsRead: (notificationId: number) => void;
  markAllNotificationsAsRead: () => void;

  // Auth
  isAuthenticated: boolean;
  login: (pass: string) => boolean;
  logout: () => void;
  changePassword: (currentPass: string, newPass: string) => boolean;
  verifyPassword: (pass: string) => boolean;

  // Toast Notifications
  toast: ToastMessage | null;
  showToast: (message: string, type: 'success' | 'error') => void;

  // Address
  deliveryAddress: DeliveryAddress;
  updateDeliveryAddress: (address: DeliveryAddress) => void;
  resetDeliveryAddress: () => void;
  
  // Banners
  banners: Banner[];
  updateBanners: (banners: Banner[]) => void;
  
  // Payment System
  qrCodeUrl: string | null;
  updateQrCode: (url: string | null) => void;
  upiName: string | null;
  upiId: string | null;
  updateUpiDetails: (name: string | null, id: string | null) => void;
  resetPaymentConfig: () => void;

  // Shipping
  isMinQuantityRuleActive: boolean;
  minQuantityForFreeDelivery: number;
  updateMinQuantityRule: (isActive: boolean, quantity: number) => void;

  // DB Maintenance
  lastCleaned: string | null;
  setLastCleaned: () => void;

  // Free Delivery Modal
  isFreeDeliveryModalOpen: boolean;
  closeFreeDeliveryModal: () => void;
  freeDeliveryReason: FreeDeliveryReason;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AppProvider');
    }
    return context;
};

export const useAppContext = (): AppContextType => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};


export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(DUMMY_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(DUMMY_CATEGORIES);
  const [orders, setOrders] = useState<Order[]>(DUMMY_ORDERS);
  const [banners, setBanners] = useState<Banner[]>(DUMMY_BANNERS);
  const [reviews, setReviews] =useState<Review[]>(DUMMY_REVIEWS);
  const [bundleOffers, setBundleOffers] = useState<BundleOffer[]>(DUMMY_BUNDLE_OFFERS);
  const [notifications, setNotifications] = useState<Notification[]>(DUMMY_NOTIFICATIONS);
  
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [adminPassword, setAdminPassword] = useState('Secure1234');
  const [lastCleaned, setLastCleaned] = useState<string | null>(() => localStorage.getItem('lastCleaned'));
  
  const [deliveryAddress, setDeliveryAddress] = useState<DeliveryAddress>(() => {
    const savedAddress = localStorage.getItem('deliveryAddress');
    return savedAddress ? JSON.parse(savedAddress) : {
        name: 'nonu',
        contactNumber: '+91 9877656166',
        house: 'vilage dhandoli khurd on highiway near hp petrol pump',
        area: 'Patran Sangur Road, Dhandoli Khurd, Dirba, Sangrur',
        pincode: '148035',
        city: 'Sangrur District',
        state: 'Punjab',
        email: 'customer@example.com',
    };
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
        const localCart = localStorage.getItem('cart');
        return localCart ? JSON.parse(localCart) : [];
    } catch (error) {
        return [];
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('isAuthenticated') === 'true';
  });
  
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(() => localStorage.getItem('qrCodeUrl'));
  const [upiName, setUpiName] = useState<string | null>(() => localStorage.getItem('upiName'));
  const [upiId, setUpiId] = useState<string | null>(() => localStorage.getItem('upiId'));

  // State for the free delivery pop-up
  const [isFreeDeliveryModalOpen, setIsFreeDeliveryModalOpen] = useState(false);
  const [freeDeliveryMilestoneHit, setFreeDeliveryMilestoneHit] = useState<FreeDeliveryReason>(null);
  
  // NEW Shipping state
  const [isMinQuantityRuleActive, setIsMinQuantityRuleActive] = useState(true);
  const [minQuantityForFreeDelivery, setMinQuantityForFreeDelivery] = useState(2);


  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);
  
  useEffect(() => {
    localStorage.setItem('deliveryAddress', JSON.stringify(deliveryAddress));
  }, [deliveryAddress]);


  // Toast Notification
  const showToast = (message: string, type: 'success' | 'error') => {
    const newToast: ToastMessage = { id: Date.now(), message, type };
    setToast(newToast);
    setTimeout(() => {
        setToast(null);
    }, 3000); // Toast disappears after 3 seconds
  };
  
    // Notification Management
  const createNotification = useCallback((orderId: string, message: string) => {
    const newNotification: Notification = {
      id: Date.now(),
      orderId,
      message,
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  const markNotificationAsRead = useCallback((notificationId: number) => {
    setNotifications(prev =>
      prev.map(n => (n.id === notificationId ? { ...n, isRead: true } : n))
    );
  }, []);

  const markAllNotificationsAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  }, []);
  
  // Product Management
  const addProduct = (productData: Omit<Product, 'id'>) => {
    setProducts(prev => {
        const newId = Math.max(...prev.map(p => p.id), 0) + 1;
        const newProduct = { ...productData, id: newId };
        return [...prev, newProduct];
    });
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = useCallback((productId: number): boolean => {
    const productExists = products.some(p => p.id === productId);
    if (!productExists) {
        showToast('Error: Product not found.', 'error');
        return false;
    }

    // Prevent deletion if the product is part of any non-cancelled order
    const isProductInActiveOrder = orders.some(order =>
        (order.status !== 'Cancelled' && order.status !== 'Payment Cancelled By Admin') &&
        order.items.some(item => item.id === productId)
    );

    if (isProductInActiveOrder) {
        showToast('Cannot delete product. It is part of one or more active orders.', 'error');
        return false;
    }

    setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
    return true;
  }, [products, orders, showToast]);
  
  const clearProducts = useCallback(() => setProducts([]), []);

  // Category Management
  const addCategory = (categoryData: Omit<Category, 'id'>) => {
    setCategories(prev => {
      const newId = Math.max(...prev.map(c => c.id), 0) + 1;
      const newCategory = { ...categoryData, id: newId, imageUrl: categoryData.imageUrl || '' };
      return [...prev, newCategory];
    });
  };

  const updateCategory = (updatedCategory: Category) => {
    setCategories(prev => prev.map(c => c.id === updatedCategory.id ? updatedCategory : c));
  };

  const deleteCategory = (categoryId: number) => {
    setCategories(prev => prev.filter(c => c.id !== categoryId));
  };
  
  const clearCategories = useCallback(() => setCategories([]), []);

  // Cart Management
  const addToCart = useCallback((product: Product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => (item.id === productId ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }, []);
  
  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Centralized Cart Calculations
    const cartSubtotal = useMemo(() => cart.reduce((total, item) => total + item.sellingPrice * item.quantity, 0), [cart]);

    const cartBundleDiscount = useMemo(() => {
        return cart.reduce((discount, item) => {
            const bundle = bundleOffers.find(b => b.id === item.bundleOfferId);
            if (bundle && item.quantity >= bundle.buy) {
                const itemTotal = item.sellingPrice * item.quantity;
                return discount + (itemTotal * (bundle.getPercentOff / 100));
            }
            return discount;
        }, 0);
    }, [cart, bundleOffers]);

    const { cartDeliveryCost, freeDeliveryReason } = useMemo(() => {
        // Priority 1 (Global Override): Free delivery on orders over a certain amount
        const totalAfterDiscount = cartSubtotal - cartBundleDiscount;
        if (totalAfterDiscount > 5000) {
            return { cartDeliveryCost: 0, freeDeliveryReason: 'MIN_SPEND' as FreeDeliveryReason };
        }

        // Check if the "Buy X" rule is met for *any* item, to determine if we should show the banner.
        const isMinQuantityRuleMetForAnyItem = isMinQuantityRuleActive && cart.some(item =>
            item.freeDeliveryOnTwo && item.quantity >= minQuantityForFreeDelivery
        );

        // Priority 2 (Item-level calculation): Sum delivery costs, applying the "Buy X" rule per item.
        const calculatedCost = cart.reduce((total, item) => {
            // Check if THIS SPECIFIC item qualifies for free delivery based on the rule
            if (isMinQuantityRuleActive && item.freeDeliveryOnTwo && item.quantity >= minQuantityForFreeDelivery) {
                return total; // This item's delivery cost is 0, so add nothing.
            }
            // Otherwise, add this item's standard delivery cost.
            return total + item.deliveryCost;
        }, 0);
        
        // If the final calculated cost is 0, it might be because the "Buy X" rule made it free,
        // or because all items just happened to have 0 delivery cost.
        // We only want to show the "MIN_QUANTITY" reason if the "Buy X" rule was actually triggered.
        if (calculatedCost === 0 && isMinQuantityRuleMetForAnyItem) {
             return { cartDeliveryCost: 0, freeDeliveryReason: 'MIN_QUANTITY' as FreeDeliveryReason };
        }
        
        // If cost is > 0 but a "Buy X" item is in cart, the reason is still MIN_QUANTITY for the UI banner.
        return { cartDeliveryCost: calculatedCost, freeDeliveryReason: isMinQuantityRuleMetForAnyItem ? 'MIN_QUANTITY' : null };
    
    }, [cart, cartSubtotal, cartBundleDiscount, isMinQuantityRuleActive, minQuantityForFreeDelivery]);

    const cartFinalTotal = useMemo(() => {
        return cartSubtotal - cartBundleDiscount + cartDeliveryCost;
    }, [cartSubtotal, cartBundleDiscount, cartDeliveryCost]);

    // Effect to trigger the free delivery modal
    useEffect(() => {
        if (freeDeliveryReason && freeDeliveryReason !== freeDeliveryMilestoneHit) {
            setIsFreeDeliveryModalOpen(true);
            setFreeDeliveryMilestoneHit(freeDeliveryReason);
        } else if (!freeDeliveryReason && freeDeliveryMilestoneHit) {
            // Reset if the user's cart no longer qualifies, allowing the modal to trigger again
            setFreeDeliveryMilestoneHit(null);
        }
    }, [freeDeliveryReason, freeDeliveryMilestoneHit]);

    const closeFreeDeliveryModal = useCallback(() => setIsFreeDeliveryModalOpen(false), []);


  // Order Management
  const addOrder = useCallback((orderData: Omit<Order, 'id' | 'date' | 'status' | 'subtotal' | 'total' | 'deliveryCharge' | 'bundleDiscount'>) => {
    const newOrder: Order = {
        ...orderData,
        id: `ORD-${Date.now()}`,
        date: new Date().toISOString(),
        status: 'Placed',
        subtotal: cartSubtotal,
        bundleDiscount: cartBundleDiscount,
        deliveryCharge: cartDeliveryCost,
        total: cartFinalTotal,
        ...(orderData.paymentMethod === 'UPI' && { 
            upiId: upiId || undefined,
            upiPaidAmount: cartFinalTotal, // Assume customer pays the full amount for now
            showInPendingUpi: true, // Add to verification queue
        }),
    };
    setOrders(prev => [newOrder, ...prev]);
  }, [upiId, cartSubtotal, cartBundleDiscount, cartDeliveryCost, cartFinalTotal]);

  const updateOrderStatus = useCallback((orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const message = `Order #${orderId} is now ${status}.`;
        createNotification(orderId, message);
        console.log(`[Email Simulation] Sent to ${o.customerEmail}: ${message}`);
        return {...o, status};
      }
      return o;
    }));
  }, [createNotification]);

  const updateOrderPaymentStatus = useCallback((orderId: string, paymentStatus: Order['paymentStatus']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? {...o, paymentStatus} : o));
  }, []);
  
  const shipOrder = useCallback((orderId: string, courierName: string, trackingNumber: string) => {
    setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
            const shippingDate = new Date();
            const expectedDeliveryDate = new Date(shippingDate.setDate(shippingDate.getDate() + 7));
            const newStatus: Order['status'] = 'Shipped';
            const message = `Your order #${orderId} has been shipped via ${courierName}. Tracking: ${trackingNumber}`;

            createNotification(orderId, message);
            console.log(`[Email Simulation] Sent to ${o.customerEmail}: ${message}`);
            
            return {
                ...o,
                status: newStatus,
                courierName,
                trackingNumber,
                expectedDeliveryDate: expectedDeliveryDate.toISOString(),
            };
        }
        return o;
    }));
    showToast(`Order ${orderId} has been marked as shipped.`, 'success');
  }, [showToast, createNotification]);
  
  const clearOrders = useCallback(() => {
    setOrders([]);
  }, []);

  const cancelOrder = useCallback((orderId: string) => {
    setOrders(currentOrders => {
        const orderToCancel = currentOrders.find(o => o.id === orderId);

        if (!orderToCancel) {
            showToast(`Error: Order ${orderId} not found.`, 'error');
            return currentOrders;
        }
        if (orderToCancel.status === 'Delivered') {
            showToast('Cannot cancel a delivered order.', 'error');
            return currentOrders;
        }
        if (orderToCancel.status === 'Cancelled' || orderToCancel.status === 'Payment Cancelled By Admin') {
            return currentOrders; // Already cancelled
        }

        // Restore stock
        setProducts(currentProducts => {
            const productsToUpdate = new Map<number, number>();
            orderToCancel.items.forEach(item => {
                productsToUpdate.set(item.id, item.quantity);
            });
            return currentProducts.map(p => {
                if (productsToUpdate.has(p.id)) {
                    return { ...p, stock: p.stock + (productsToUpdate.get(p.id) || 0) };
                }
                return p;
            });
        });

        let toastMessage = `Order ${orderId} has been cancelled and stock restored.`;
        if (orderToCancel.paymentStatus === 'Paid') {
            toastMessage += ' Please initiate a manual refund.';
        }
        showToast(toastMessage, 'success');

        return currentOrders.map(o =>
            o.id === orderId 
            ? { ...o, status: 'Cancelled', paymentStatus: o.paymentStatus !== 'Paid' ? 'Cancelled' : o.paymentStatus } 
            : o
        );
    });
  }, [showToast, setProducts]);

  const confirmUpiPayment = useCallback((orderId: string) => {
    setOrders(prevOrders => {
        const orderExists = prevOrders.some(o => o.id === orderId);
        if (orderExists) {
            showToast(`Payment verified for order ${orderId}.`, 'success');
            return prevOrders.map(o =>
                o.id === orderId ? {
                    ...o,
                    paymentStatus: 'Paid',
                    status: 'Processing',
                    showInPendingUpi: false,
                } : o
            );
        }
        return prevOrders;
    });
  }, [showToast]);

  const cancelUpiPayment = useCallback((orderId: string) => {
    setOrders(prevOrders => {
        const orderExists = prevOrders.some(o => o.id === orderId);
        if (orderExists) {
            showToast(`Payment for order ${orderId} has been cancelled.`, 'success');
            return prevOrders.map(o => {
                if (o.id === orderId) {
                    return {
                        ...o,
                        status: 'Payment Cancelled By Admin',
                        paymentStatus: 'Cancelled',
                        showInPendingUpi: false,
                        adminCancelReason: 'Payment cancelled by admin due to verification issue.'
                    };
                }
                return o;
            });
        } else {
            showToast(`Could not find order ${orderId} to cancel payment.`, 'error');
            return prevOrders;
        }
    });
  }, [showToast]);


  // Review Management
  const addReview = useCallback((productId: number, reviewData: Omit<Review, 'id' | 'avatarUrl' | 'productId'>) => {
    const newReview: Review = {
        id: Date.now(),
        productId: productId,
        avatarUrl: `https://i.pravatar.cc/150?u=${Date.now()}`,
        ...reviewData,
    };
    setReviews(prev => [newReview, ...prev]);
  }, []);
  
  const clearReviews = useCallback(() => {
    setReviews([]);
  }, []);

  // Auth Management
  const login = useCallback((password: string) => {
    if (password === adminPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem('isAuthenticated', 'true');
      return true;
    }
    return false;
  }, [adminPassword]);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('isAuthenticated');
  }, []);
  
  const changePassword = useCallback((currentPass: string, newPass: string) => {
      if (currentPass === adminPassword) {
          setAdminPassword(newPass);
          return true;
      }
      return false;
  }, [adminPassword]);
  
  const verifyPassword = useCallback((password: string) => {
      return password === adminPassword;
  }, [adminPassword]);
  
  // Address Management
  const updateDeliveryAddress = (address: DeliveryAddress) => {
    setDeliveryAddress(address);
  };

  const resetDeliveryAddress = useCallback(() => {
    const defaultAddress = {
        name: 'nonu',
        contactNumber: '+91 9877656166',
        house: 'vilage dhandoli khurd on highiway near hp petrol pump',
        area: 'Patran Sangur Road, Dhandoli Khurd, Dirba, Sangrur',
        pincode: '148035',
        city: 'Sangrur District',
        state: 'Punjab',
        email: 'customer@example.com',
    };
    setDeliveryAddress(defaultAddress);
    localStorage.setItem('deliveryAddress', JSON.stringify(defaultAddress));
  }, []);
  
  const updateBanners = useCallback((newBanners: Banner[]) => {
      setBanners(newBanners);
  }, []);

  // Payment Management
  const updateQrCode = useCallback((url: string | null) => {
    if (url) {
        localStorage.setItem('qrCodeUrl', url);
        setQrCodeUrl(url);
    } else {
        localStorage.removeItem('qrCodeUrl');
        setQrCodeUrl(null);
    }
  }, []);

  const updateUpiDetails = useCallback((name: string | null, id: string | null) => {
    if (name) {
        localStorage.setItem('upiName', name);
        setUpiName(name);
    } else {
        localStorage.removeItem('upiName');
        setUpiName(null);
    }

    if (id) {
        localStorage.setItem('upiId', id);
        setUpiId(id);
    } else {
        localStorage.removeItem('upiId');
        setUpiId(null);
    }
  }, []);
  
  const resetPaymentConfig = useCallback(() => {
    updateQrCode(null);
    updateUpiDetails(null, null);
  }, [updateQrCode, updateUpiDetails]);
  
  // Shipping Management
  const updateMinQuantityRule = useCallback((isActive: boolean, quantity: number) => {
      setIsMinQuantityRuleActive(isActive);
      setMinQuantityForFreeDelivery(quantity);
  }, []);


  // DB Maintenance
  const handleSetLastCleaned = useCallback(() => {
    const timestamp = new Date().toISOString();
    setLastCleaned(timestamp);
    localStorage.setItem('lastCleaned', timestamp);
  }, []);

  return (
    <AppContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        clearProducts,
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        clearCategories,
        bundleOffers,
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartSubtotal,
        cartBundleDiscount,
        cartDeliveryCost,
        cartFinalTotal,
        orders,
        addOrder,
        updateOrderStatus,
        updateOrderPaymentStatus,
        shipOrder,
        clearOrders,
        cancelOrder,
        confirmUpiPayment,
        cancelUpiPayment,
        reviews,
        addReview,
        clearReviews,
        notifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        isAuthenticated,
        login,
        logout,
        changePassword,
        verifyPassword,
        toast,
        showToast,
        deliveryAddress,
        updateDeliveryAddress,
        resetDeliveryAddress,
        banners,
        updateBanners,
        qrCodeUrl,
        updateQrCode,
        upiName,
        upiId,
        updateUpiDetails,
        resetPaymentConfig,
        isMinQuantityRuleActive,
        minQuantityForFreeDelivery,
        updateMinQuantityRule,
        lastCleaned,
        setLastCleaned: handleSetLastCleaned,
        isFreeDeliveryModalOpen,
        closeFreeDeliveryModal,
        freeDeliveryReason,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};