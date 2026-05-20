import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Sparkles, 
  Coffee, 
  Flame, 
  Search, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  Plus, 
  Minus, 
  Trash2, 
  Compass, 
  Activity, 
  Menu as HamburgerMenu, 
  X, 
  Info, 
  LayoutDashboard, 
  Sliders, 
  LogOut, 
  ChevronRight, 
  Star, 
  Lock, 
  Mail, 
  User, 
  Utensils, 
  CreditCard,
  Percent, 
  Calendar, 
  UserCheck, 
  Eye, 
  EyeOff, 
  ShoppingBag as CartIcon,
  Filter,
  CheckCircle2,
  ListOrdered,
  PlusCircle,
  XCircle,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell,
  BarChart,
  Bar
} from 'recharts';

import { MenuItem, CartItem, Order, TableReservation, UserActivity } from './src/types';
import { 
  DUMMY_MENU_ITEMS, 
  INITIAL_ORDERS, 
  DUMMY_USERS, 
  DAILY_REVENUE_CHART, 
  MONTHLY_SALES_CHART, 
  BEST_SELLERS_DATA 
} from './src/dummyData';

export default function App() {
  // Navigation & Router
  const [currentView, setCurrentView] = useState<'landing' | 'menu' | 'login' | 'register' | 'admin'>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('remenux_auth') === 'true';
  });
  const [userRole, setUserRole] = useState<'admin' | 'customer'>(() => {
    return (localStorage.getItem('remenux_role') as 'admin' | 'customer') || 'customer';
  });
  const [userEmail, setUserEmail] = useState<string>(() => {
    return localStorage.getItem('remenux_email') || 'reynaldirakha@gmail.com';
  });
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('remenux_name') || 'Reynaldi Rakha';
  });

  // Master States
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('remenux_menu');
    return saved ? JSON.parse(saved) : DUMMY_MENU_ITEMS;
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('remenux_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });
  const [reservations, setReservations] = useState<TableReservation[]>(() => {
    const saved = localStorage.getItem('remenux_reservations');
    return saved ? JSON.parse(saved) : [];
  });
  const [usersList, setUsersList] = useState<UserActivity[]>(DUMMY_USERS);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Local Storage Syncing
  useEffect(() => {
    localStorage.setItem('remenux_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('remenux_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('remenux_reservations', JSON.stringify(reservations));
  }, [reservations]);

  // Cart State Management
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState('');
  const [activeDiscount, setActiveDiscount] = useState<{ code: string; percent: number } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Interactive Reservation State
  const [reserveForm, setReserveForm] = useState({
    name: userName,
    email: userEmail,
    phone: '',
    date: '2026-05-21',
    time: '18:00',
    guestsCount: 2,
    tableNumber: 'Table 04'
  });
  const [reservationSuccess, setReservationSuccess] = useState(false);

  // checkout form
  const [checkoutTable, setCheckoutTable] = useState('Table 04');
  const [checkoutOrderType, setCheckoutOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [checkoutPaymentMethod, setCheckoutPaymentMethod] = useState('E-Wallet QRIS');
  const [orderTrackingId, setOrderTrackingId] = useState<string | null>(null);

  // Authentication Fields
  const [loginEmail, setLoginEmail] = useState('reynaldirakha@gmail.com');
  const [loginPassword, setLoginPassword] = useState('password123');
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Register Fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');

  // Administrative Dashboard Tab
  const [adminTab, setAdminTab] = useState<'dashboard' | 'menu' | 'orders' | 'customers' | 'analytics' | 'settings'>('dashboard');

  // Menu Creation/Editing Form
  const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);
  const [menuForm, setMenuForm] = useState({
    name: '',
    price: 30000,
    category: 'coffee' as MenuItem['category'],
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60',
    rating: 4.8,
    description: '',
    isPopular: false
  });
  const [showMenuForm, setShowMenuForm] = useState(false);

  // Mobile drawer state
  const [isMobileMenu, setIsMobileMenu] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Notifications
  const [notifications, setNotifications] = useState<string[]>([
    'Selamat datang di REMENUX! Dapatkan diskon 15% pakai kode: COFFEETIME',
    'Pesanan Nasi Goreng Wagyu Anda sedang disiapkan oleh chef utama.'
  ]);

  // Derived Values
  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    const sub = cartSubtotal;
    if (activeDiscount) {
      return sub - (sub * (activeDiscount.percent / 100));
    }
    return sub;
  }, [cartSubtotal, activeDiscount]);

  const filteredMenuItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [menuItems, searchQuery, selectedCategory]);

  // Auth actions
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError('Email dan password wajib diisi.');
      return;
    }

    // Default admin simulation
    if (loginEmail === 'reynaldirakha@gmail.com' && loginPassword === 'password123') {
      setIsLoggedIn(true);
      setUserRole('admin');
      setUserEmail(loginEmail);
      setUserName('Reynaldi Admin');
      localStorage.setItem('remenux_auth', 'true');
      localStorage.setItem('remenux_role', 'admin');
      localStorage.setItem('remenux_email', loginEmail);
      localStorage.setItem('remenux_name', 'Reynaldi Admin');
      setCurrentView('admin');
    } else {
      // General customer log in simulation
      setIsLoggedIn(true);
      setUserRole('customer');
      setUserEmail(loginEmail);
      const nameFromEmail = loginEmail.split('@')[0];
      const properName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
      setUserName(properName);
      localStorage.setItem('remenux_auth', 'true');
      localStorage.setItem('remenux_role', 'customer');
      localStorage.setItem('remenux_email', loginEmail);
      localStorage.setItem('remenux_name', properName);
      setCurrentView('menu');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess('');

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setRegError('Semua baris input wajib diisi.');
      return;
    }
    if (regPassword !== regConfirm) {
      setRegError('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    setRegSuccess('Pendaftaran berhasil! Silakan masuk menggunakan akun baru Anda.');
    // Populate form login with the registered email
    setLoginEmail(regEmail);
    setLoginPassword(regPassword);
    setTimeout(() => {
      setCurrentView('login');
      setRegSuccess('');
    }, 1500);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole('customer');
    localStorage.removeItem('remenux_auth');
    localStorage.removeItem('remenux_role');
    localStorage.removeItem('remenux_email');
    localStorage.removeItem('remenux_name');
    setCurrentView('landing');
  };

  // Cart operations
  const addToCart = (product: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(item => item.menuItem.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.menuItem.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { menuItem: product, quantity: 1, customNotes: '' }];
    });
    // Visual trigger feedback
    setIsCartOpen(true);
  };

  const decrementCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.menuItem.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(item => 
          item.menuItem.id === productId 
            ? { ...item, quantity: item.quantity - 1 } 
            : item
        );
      }
      return prev.filter(item => item.menuItem.id !== productId);
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.menuItem.id !== productId));
  };

  const applyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'COFFEETIME') {
      setActiveDiscount({ code: 'COFFEETIME', percent: 15 });
      setPromoSuccess('Diskon 15% sukses dipasang!');
    } else if (code === 'REMENUXGRAND') {
      setActiveDiscount({ code: 'REMENUXGRAND', percent: 20 });
      setPromoSuccess('Diskon Grand Opening 20% sukses dipasang!');
    } else {
      setPromoError('Kode promosi tidak aktif atau salah.');
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  // Checkout submit
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const newOrder: Order = {
      id: `ORD-2026-${Math.floor(100 + Math.random() * 900)}`,
      customerName: userName,
      customerEmail: userEmail,
      items: [...cart],
      totalAmount: cartTotal,
      status: 'pending',
      tableNumber: checkoutOrderType === 'dine-in' ? checkoutTable : 'Takeaway',
      orderType: checkoutOrderType,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      paymentMethod: checkoutPaymentMethod
    };

    setOrders(prev => [newOrder, ...prev]);
    setOrderTrackingId(newOrder.id);
    
    // Clean cart
    setCart([]);
    setIsCartOpen(false);
    setActiveDiscount(null);
    setPromoCode('');
    
    // Notification setup
    setNotifications(prev => [
      `Pesanan baru berhasil dibuat (${newOrder.id})! Hub digital cafe kami akan segera memprosesnya.`,
      ...prev
    ]);
  };

  // Reservation submit
  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    const newRes: TableReservation = {
      id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      name: reserveForm.name,
      email: reserveForm.email,
      phone: reserveForm.phone,
      date: reserveForm.date,
      time: reserveForm.time,
      guestsCount: reserveForm.guestsCount,
      tableNumber: reserveForm.tableNumber,
      status: 'confirmed'
    };
    setReservations(prev => [newRes, ...prev]);
    setReservationSuccess(true);
    setTimeout(() => {
      setReservationSuccess(false);
      // Reset reserve form
      setReserveForm({
        name: userName,
        email: userEmail,
        phone: '',
        date: '2026-05-21',
        time: '18:00',
        guestsCount: 2,
        tableNumber: 'Table 04'
      });
    }, 4000);
  };

  // Live order state modifier inside administrative board
  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(ord => 
      ord.id === orderId ? { ...ord, status } : ord
    ));
  };

  // Add/Edit menu item submit
  const handleMenuFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuForm.name || !menuForm.description) {
      alert('Mohon isi nama dan deskripsi menu.');
      return;
    }

    if (editingMenuItem) {
      // Edit
      setMenuItems(prev => prev.map(item => 
        item.id === editingMenuItem.id 
          ? { ...item, ...menuForm }
          : item
      ));
      setEditingMenuItem(null);
    } else {
      // Add
      const newItem: MenuItem = {
        id: `custom-${Date.now()}`,
        name: menuForm.name,
        price: Number(menuForm.price),
        category: menuForm.category,
        image: menuForm.image,
        rating: 4.8,
        description: menuForm.description,
        isPopular: menuForm.isPopular
      };
      setMenuItems(prev => [...prev, newItem]);
    }

    // Reset Form
    setMenuForm({
      name: '',
      price: 30000,
      category: 'coffee',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60',
      rating: 4.8,
      description: '',
      isPopular: false
    });
    setShowMenuForm(false);
  };

  const startEditMenu = (item: MenuItem) => {
    setEditingMenuItem(item);
    setMenuForm({
      name: item.name,
      price: item.price,
      category: item.category,
      image: item.image,
      rating: item.rating,
      description: item.description,
      isPopular: !!item.isPopular
    });
    setShowMenuForm(true);
  };

  const deleteMenuItem = (itemId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus menu ini dari daftar saji?')) {
      setMenuItems(prev => prev.filter(item => item.id !== itemId));
    }
  };

  return (
    <div className="relative min-h-screen bg-[#09070f] text-gray-200 overflow-x-hidden selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Absolute Aesthetic Glow Background Atmosphere */}
      <div className="absolute top-0 left-0 right-0 h-[600px] overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[6 \vw] bg-amber-950/20 rounded-full blur-[140px]"></div>
        <div className="absolute top-[30%] right-[-10%] w-[45vw] h-[45vw] bg-orange-950/15 rounded-full blur-[120px]"></div>
      </div>

      {/* Dynamic Notification Ticker line */}
      {notifications.length > 0 && (
        <div className="bg-gradient-to-r from-amber-700 via-[#100b1a] to-orange-850 px-4 py-2 text-center text-xs font-semibold text-amber-200 tracking-wide border-b border-amber-900/30 flex items-center justify-center gap-2 z-50 relative animate-pulse">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{notifications[0]}</span>
          <button 
            onClick={() => setNotifications(prev => prev.slice(1))}
            className="ml-4 hover:text-white transition"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#09070f]/85 border-b border-white/[0.04] transition-all px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setCurrentView('landing')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-orange-600 rounded-xl blur-md opacity-70 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-[#1a1226] border border-amber-500/20 p-2 text-amber-400 rounded-xl">
                <Coffee className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <span className="text-xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-orange-400">
                REMENUX
              </span>
              <span className="text-[9px] block font-semibold text-orange-400 tracking-widest uppercase font-mono">
                Premium Digital Cafe
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <span 
              onClick={() => setCurrentView('landing')} 
              className={`hover:text-orange-400 transition cursor-pointer ${currentView === 'landing' ? 'text-orange-400 border-b border-orange-500/30 pb-1' : ''}`}
            >
              Beranda
            </span>
            <span 
              onClick={() => setCurrentView('menu')} 
              className={`hover:text-orange-400 transition cursor-pointer ${currentView === 'menu' ? 'text-orange-400 border-b border-orange-500/30 pb-1' : ''}`}
            >
              E-Menu Cafe
            </span>
            {isLoggedIn && userRole === 'admin' && (
              <span 
                onClick={() => {
                  setCurrentView('admin');
                  setAdminTab('dashboard');
                }} 
                className="hover:text-orange-400 transition cursor-pointer text-amber-400 flex items-center gap-1.5 font-bold"
              >
                <LayoutDashboard className="w-4 h-4" /> Admin Panel
              </span>
            )}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Cart Trigger */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-white/[0.03] hover:bg-white/[0.08] text-gray-300 hover:text-white rounded-xl border border-white/10 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gradient-to-tr from-amber-500 to-orange-600 rounded-full text-[10px] font-black text-white flex items-center justify-center animate-bounce">
                  {cart.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              )}
            </button>

            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-semibold text-gray-200">{userName}</span>
                  <span className="text-[10px] text-orange-400 capitalize font-mono">{userRole} mode</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2.5 bg-white/5 border border-white/10 hover:bg-red-950/40 text-gray-400 hover:text-red-300 rounded-xl transition"
                  title="Log Out"
                >
                  <LogOut className="w-4.5 h-4.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setCurrentView('login')}
                  className="px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white transition"
                >
                  Masuk
                </button>
                <button 
                  onClick={() => setCurrentView('register')}
                  className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl text-xs font-bold hover:brightness-110 shadow-md transition"
                >
                  Daftar Sekarang
                </button>
              </div>
            )}
          </div>

          {/* Mobile Right Bar */}
          <div className="flex md:hidden items-center gap-2">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 bg-white/5 border border-white/10 text-amber-400 rounded-xl"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-600 rounded-full text-[8px] font-bold text-white flex items-center justify-center">
                  {cart.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsMobileMenu(!isMobileMenu)}
              className="p-2 text-gray-400 hover:text-white bg-white/5 rounded-xl border border-white/10 transition"
            >
              {isMobileMenu ? <X className="w-5 h-5" /> : <HamburgerMenu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenu && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/[0.06] flex flex-col gap-2 pb-2">
            <span 
              onClick={() => { setCurrentView('landing'); setIsMobileMenu(false); }}
              className="px-3 py-2 text-gray-300 hover:bg-white/5 rounded-lg text-sm cursor-pointer"
            >
              Beranda
            </span>
            <span 
              onClick={() => { setCurrentView('menu'); setIsMobileMenu(false); }}
              className="px-3 py-2 text-gray-300 hover:bg-white/5 rounded-lg text-sm cursor-pointer"
            >
              E-Menu Cafe
            </span>
            {isLoggedIn && userRole === 'admin' && (
              <span 
                onClick={() => { setCurrentView('admin'); setAdminTab('dashboard'); setIsMobileMenu(false); }}
                className="px-3 py-2 text-amber-400 hover:bg-white/5 rounded-lg text-sm font-bold flex items-center gap-2 cursor-pointer animate-pulse"
              >
                <LayoutDashboard className="w-4 h-4" /> Admin Panel
              </span>
            )}
            <div className="pt-2 border-t border-white/[0.06]">
              {isLoggedIn ? (
                <div className="flex flex-col gap-2 px-3">
                  <div className="text-[11px] text-orange-400">{userName} ({userEmail})</div>
                  <button 
                    onClick={() => { handleLogout(); setIsMobileMenu(false); }}
                    className="w-full py-2.5 bg-red-950/40 border border-red-500/20 rounded-lg text-xs text-red-300 font-semibold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex gap-2 px-3">
                  <button 
                    onClick={() => { setCurrentView('login'); setIsMobileMenu(false); }}
                    className="flex-1 py-2 text-center bg-white/5 border border-white/10 rounded-lg text-xs"
                  >
                    Login
                  </button>
                  <button 
                    onClick={() => { setCurrentView('register'); setIsMobileMenu(false); }}
                    className="flex-1 py-2 text-center bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg text-xs"
                  >
                    Daftar
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* ==================== 1. LANDING PAGE ==================== */}
      {currentView === 'landing' && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-20">
          
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-950/60 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-6">
                <Flame className="w-4 h-4 text-orange-400 animate-bounce" />
                <span>Modern Digital Cafe No.1 di Indonesia</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] mb-6">
                Order Your Favorite <br />
                <span className="bg-gradient-to-r from-amber-400 via-orange-450 to-orange-600 bg-clip-text text-transparent">
                  Food & Drinks
                </span> <br />
                Online Instantly
              </h1>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
                Nikmati kenyamanan memesan specialty coffee, teh herbal premium, dan signature main course kustomisasi chef langsung ke meja Anda atau takeaway melalui sistem cloud REMENUX yang andal.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <button 
                  onClick={() => setCurrentView('menu')}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-950/50 hover:brightness-110 hover:translate-y-[-1px] active:translate-y-0 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Utensils className="w-5 h-5" />
                  Order Now (E-Menu)
                </button>
                <button 
                  onClick={() => {
                    const el = document.getElementById('reservation-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-gray-200 font-bold rounded-xl border border-white/10 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-5 h-5 text-orange-400" />
                  Table Reservation
                </button>
              </div>

              {/* Mini Features */}
              <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/[0.04]">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Penyajian Cepat</div>
                  <div className="text-sm font-bold text-white">&lt; 15 Menit</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Metode Bayar</div>
                  <div className="text-sm font-bold text-white">Full Digital (QRIS)</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Bahan Pilihan</div>
                  <div className="text-sm font-bold text-white">100% Organik</div>
                </div>
              </div>
            </div>

            {/* Aesthetic Visual Side */}
            <div className="relative">
              {/* Decorative Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-orange-600/10 rounded-3xl blur-2xl"></div>
              
              {/* Image Grid Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] p-4 bg-[#110c1c]/70 backdrop-blur-xl">
                <img 
                  src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=800&auto=format&fit=crop&q=80" 
                  alt="Aesthetic Cafe Setup" 
                  className="w-full h-[350px] object-cover rounded-2xl mb-4 group-hover:scale-105 transition duration-500" 
                  referrerPolicy="no-referrer"
                />
                
                {/* Float Card */}
                <div className="absolute bottom-10 left-10 right-10 bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center text-white">
                      <Coffee className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-mono">Dine-in special selection</div>
                      <div className="text-sm font-bold text-white">Espresso Romano Double</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-orange-400 block font-bold">★ 4.9</span>
                    <span className="text-xs text-gray-300 font-mono">Rp 28.000</span>
                  </div>
                </div>
              </div>

              {/* Sparkle decorative */}
              <div className="absolute -top-4 -right-4 p-4 bg-[#130d22] border border-amber-500/30 rounded-2xl shadow-xl flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400 animate-spin" />
                <div className="text-xs font-mono">AI Recommended</div>
              </div>
            </div>
          </div>

          {/* Real Live Statistic Bento */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-24">
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 bg-amber-500/5 text-amber-400 rounded-bl-2xl">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider font-mono">Total Orders</div>
              <div className="text-2xl sm:text-4.5xl font-black text-white">{orders.length + 312}</div>
              <div className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1">
                <span>+14.2%</span>
                <span className="text-gray-500">vs yesterday</span>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 bg-orange-500/5 text-orange-400 rounded-bl-2xl">
                <Users className="w-5 h-5" />
              </div>
              <div className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider font-mono">Active Customers</div>
              <div className="text-2xl sm:text-4.5xl font-black text-white">{usersList.length + 84}</div>
              <div className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1">
                <span>+8%</span>
                <span className="text-gray-500">this hour logins</span>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 bg-pink-500/5 text-pink-400 rounded-bl-2xl">
                <Flame className="w-5 h-5" />
              </div>
              <div className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider font-mono">Best Seller Menu</div>
              <div className="text-md sm:text-lg font-bold text-amber-300 truncate mt-1">Kopi Aren & Wagyu</div>
              <div className="text-[10px] text-orange-400 mt-2">Dipesan &gt; 120 pax / hari</div>
            </div>

            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 bg-emerald-500/5 text-emerald-450 rounded-bl-2xl">
                <DollarSign className="w-5 h-5" />
              </div>
              <div className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider font-mono">Daily Revenue</div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1">Rp 4.82M</div>
              <div className="text-[10px] text-gray-500 mt-2">Real-time point of sale values</div>
            </div>
          </div>

          {/* Featured Menu Teaser List */}
          <div className="mb-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
              <div>
                <span className="text-orange-400 text-xs font-bold uppercase tracking-widest font-mono">Today's Special Selection</span>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mt-1">
                  Menu Unggulan REMENUX
                </h2>
              </div>
              <button 
                onClick={() => setCurrentView('menu')}
                className="mt-4 sm:mt-0 px-6 py-2.5 bg-white/5 hover:bg-white/10 text-xs font-bold rounded-xl border border-white/10 transition-all flex items-center justify-center gap-1 hover:text-orange-400"
              >
                Lihat Seluruh E-Menu <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {menuItems.filter(item => item.isPopular).slice(0, 3).map(item => (
                <div 
                  key={item.id}
                  className="bg-[#100b1a]/90 rounded-2xl border border-white/[0.05] p-4 hover:border-amber-500/20 transition-all group overflow-hidden"
                >
                  <div className="relative rounded-xl overflow-hidden mb-4 aspect-video">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 right-2 px-2.5 py-1 bg-[#100b1a]/70 backdrop-blur-md rounded-lg text-amber-400 text-xs font-mono font-bold flex items-center gap-1">
                      ★ {item.rating}
                    </div>
                  </div>
                  <span className="text-[10px] text-orange-450 uppercase font-mono font-bold">{item.category}</span>
                  <h3 className="text-base font-bold text-white mt-1 mb-2 group-hover:text-amber-300 transition-colors">{item.name}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-2">{item.description}</p>
                  
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-sm font-black font-mono text-emerald-400">Rp {item.price.toLocaleString('id-ID')}</span>
                    <button 
                      onClick={() => addToCart(item)}
                      className="px-3.5 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg text-xs font-bold hover:brightness-115 transition"
                    >
                      Beli +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Reservation Section */}
          <div id="reservation-section" className="bg-[#110c1c]/90 border border-amber-500/10 rounded-3xl p-6 sm:p-12 relative overflow-hidden">
            <div className="absolute bottom-[-10%] right-[-10%] w-60 h-60 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-orange-400 text-xs font-bold uppercase tracking-widest font-mono">Dine-In Convenience</span>
                <h2 className="text-3xl font-black text-white mt-2 mb-4">Reservasi Meja Instan</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  Hindari antrean panjang selama akhir pekan. Pilih meja makan andalan Anda di dalam ruangan ber-AC yang nyaman dengan stopkontak lengkap atau area smoking luar ruangan bertema taman aesthetic.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-orange-600/10 text-orange-455 rounded-lg">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-200">Jam Operasional</h4>
                      <p className="text-xs text-gray-400">Setiap Hari: 09.00 - 23.00 WIB</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-amber-600/10 text-amber-455 rounded-lg font-mono">
                      <Coffee className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-200">Tanpa Minimum Surcharge</h4>
                      <p className="text-xs text-gray-400">Bebas memesan berapapun yang diinginkan dari platform.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Booking Table form */}
              <div className="bg-[#09070f]/90 border border-white/10 rounded-2xl p-6 sm:p-8">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-500" /> Book a Table Meja
                </h3>

                {reservationSuccess ? (
                  <div className="p-6 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-center">
                    <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4 animate-bounce" />
                    <h4 className="text-base font-bold text-white mb-2">Reservasi Anda Terkonfirmasi!</h4>
                    <p className="text-xs text-gray-300">
                      Kode Reservasi dan posisi meja dikunci. Tunjukkan halaman ini kepada barista saat tiba di lokasi.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleReservation} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">Nama Pemesan</label>
                        <input 
                          type="text" 
                          required
                          value={reserveForm.name}
                          onChange={(e) => setReserveForm({...reserveForm, name: e.target.value})}
                          placeholder="cth: Reynaldi" 
                          className="w-full bg-[#110c1c] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">Telepon</label>
                        <input 
                          type="text" 
                          required
                          value={reserveForm.phone}
                          onChange={(e) => setReserveForm({...reserveForm, phone: e.target.value})}
                          placeholder="08123xxxx" 
                          className="w-full bg-[#110c1c] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">Pilih Tanggal</label>
                        <input 
                          type="date" 
                          required
                          value={reserveForm.date}
                          onChange={(e) => setReserveForm({...reserveForm, date: e.target.value})}
                          className="w-full bg-[#110c1c] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">Pukul Jam</label>
                        <input 
                          type="time" 
                          required
                          value={reserveForm.time}
                          onChange={(e) => setReserveForm({...reserveForm, time: e.target.value})}
                          className="w-full bg-[#110c1c] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">Jumlah Orang</label>
                        <select 
                          value={reserveForm.guestsCount}
                          onChange={(e) => setReserveForm({...reserveForm, guestsCount: Number(e.target.value)})}
                          className="w-full bg-[#110c1c] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="1">1 Orang</option>
                          <option value="2">2 Orang</option>
                          <option value="4">4 Orang</option>
                          <option value="6">6+ Orang (Grup)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-400 mb-1">Area Meja Preferensi</label>
                        <select 
                          value={reserveForm.tableNumber}
                          onChange={(e) => setReserveForm({...reserveForm, tableNumber: e.target.value})}
                          className="w-full bg-[#110c1c] border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="Meja AC 01">Indoor AC Meja 01</option>
                          <option value="Meja AC 03">Indoor AC Meja 03</option>
                          <option value="Meja Garden 04">Garden Outdoor Meja 04</option>
                          <option value="Meja Sofa G7">Sofa Lounge Meja G7</option>
                          <option value="Meja Bar B2">Bar Table Meja B2</option>
                        </select>
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition shadow-md"
                    >
                      Kirim Formulir Reservasi
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ==================== 2. DIGITAL MENU SECTION ==================== */}
      {currentView === 'menu' && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-10">
          
          {/* Menu Title Block with Search */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <span className="text-orange-400 text-xs font-bold uppercase tracking-widest font-mono">Real-time order experience</span>
              <h1 className="text-3xl sm:text-4.5xl font-black text-white mt-1">E-Menu Interaktif REMENUX</h1>
              <p className="text-gray-450 text-xs sm:text-sm mt-1 max-w-xl">
                Temukan variasi cita rasa kafein premium hingga main course terbaik menggunakan filter kategori instan.
              </p>
            </div>

            {/* Live Search and Filters bar */}
            <div className="flex gap-2 max-w-md w-full">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="text"
                  placeholder="Cari menu favorit Anda..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  >
                    ✕
                  </button>
                )}
              </div>
              <div className="px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-orange-400">
                <Filter className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Categories Tab Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-white/[0.04]">
            {[
              { id: 'all', label: 'Semua Menu', count: menuItems.length },
              { id: 'coffee', label: 'Coffee Brews', count: menuItems.filter(i => i.category === 'coffee').length },
              { id: 'non-coffee', label: 'Non-Coffee', count: menuItems.filter(i => i.category === 'non-coffee').length },
              { id: 'dessert', label: 'Sweet Dessert', count: menuItems.filter(i => i.category === 'dessert').length },
              { id: 'main-course', label: 'Main Courses', count: menuItems.filter(i => i.category === 'main-course').length },
              { id: 'snacks', label: 'Finger Snacks', count: menuItems.filter(i => i.category === 'snacks').length },
              { id: 'signature', label: 'Signatures ⚡', count: menuItems.filter(i => i.category === 'signature').length }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id 
                    ? 'bg-gradient-to-r from-amber-600 to-orange-650 text-white shadow-md' 
                    : 'bg-white/5 text-gray-400 border border-white/5 hover:text-white'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>

          {/* Quick Active Promotion Voucher Box banner */}
          <div className="p-4 bg-gradient-to-r from-amber-950/40 via-[#130d22] to-amber-950/40 border border-amber-500/20 rounded-2xl mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                <Percent className="w-5 h-5 animate-bounce" />
              </div>
              <div className="text-center sm:text-left">
                <div className="text-sm font-bold text-white">Kode Promosi Aktif Bulan Ini</div>
                <div className="text-xs text-gray-400 leading-normal">Ketik kode kupon <span className="text-amber-300 font-mono font-bold font-semibold">COFFEETIME</span> di kasir kounter digital guna pemotongan harga sebesar 15%!</div>
              </div>
            </div>
            <div className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold rounded-lg uppercase tracking-wider">
              COFFEETIME
            </div>
          </div>

          {/* Live tracking overlay info if order exists */}
          {orderTrackingId && (
            <div className="p-5 bg-gradient-to-r from-[#170e28] to-[#1a1226] border border-orange-500/30 rounded-2xl mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 bg-orange-600/15 rounded-xl flex items-center justify-center text-orange-400">
                  <Clock className="w-6 h-6 animate-spin" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-mono uppercase">ID Pesanan Aktif Anda</div>
                  <div className="text-base font-black text-white">{orderTrackingId}</div>
                  <div className="text-xs text-orange-400 font-semibold mt-0.5">Status: {orders.find(o => o.id === orderTrackingId)?.status === 'pending' ? 'Menunggu Konfirmasi' : orders.find(o => o.id === orderTrackingId)?.status === 'preparing' ? 'Sedang Diproses Dapur' : 'Selesai'}</div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    alert(`Status Pesanan: ${orders.find(o => o.id === orderTrackingId)?.status.toUpperCase()}.\nHubungi kounter pelayan terdekat jika memerlukan perubahan.`);
                  }}
                  className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold rounded-lg text-gray-200"
                >
                  Tanya Barista
                </button>
                <button 
                  onClick={() => {
                    setOrderTrackingId(null);
                  }}
                  className="px-4 py-2 bg-[#be123c]/20 hover:bg-[#be123c]/30 text-red-300 text-xs font-bold rounded-lg border border-red-500/20"
                >
                  Tutup Tracker
                </button>
              </div>
            </div>
          )}

          {/* Menu Items Grid */}
          {filteredMenuItems.length === 0 ? (
            <div className="text-center py-20 bg-white/[0.01] rounded-2xl border border-white/5">
              <ShoppingBag className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-400">Menu tidak ditemukan...</h3>
              <p className="text-xs text-gray-500 mt-2">Coba kata kunci pencarian menu lainnya.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredMenuItems.map(item => {
                const isFav = favorites.includes(item.id);
                return (
                  <div 
                    key={item.id}
                    className="relative bg-[#100b1a]/90 rounded-2.5xl border border-white/[0.04] p-4 hover:border-amber-500/25 transition-all group/card flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      {/* Image Frame */}
                      <div className="relative rounded-2xl overflow-hidden mb-4 aspect-[4/3]">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover/card:scale-105 transition duration-500"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Favorite button icon */}
                        <button 
                          onClick={() => toggleFavorite(item.id)}
                          className="absolute top-2.5 left-2.5 p-2 bg-[#100b1a]/80 backdrop-blur-md rounded-xl text-gray-400 hover:text-rose-500 transition-colors"
                        >
                          <Star className={`w-4 h-4 ${isFav ? 'fill-rose-550 text-rose-500' : ''}`} />
                        </button>

                        {/* Rating tag */}
                        <div className="absolute top-2.5 right-2.5 px-2 py-1 bg-black/70 backdrop-blur-sm rounded-lg text-amber-400 text-[11px] font-bold font-mono flex items-center gap-1">
                          ★ {item.rating}
                        </div>

                        {item.isPopular && (
                          <div className="absolute bottom-2 left-2 px-2.5 py-0.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-[9px] font-black uppercase font-mono rounded">
                            Popular Choice
                          </div>
                        )}
                      </div>

                      {/* Content block */}
                      <span className="text-[10px] text-orange-400 uppercase tracking-widest font-mono font-bold block mb-1">
                        {item.category}
                      </span>
                      <h3 className="text-base font-bold text-white group-hover/card:text-amber-300 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed mt-1 mb-4 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    {/* Pricing & Add to cart CTA */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.03] mt-2">
                      <span className="text-base font-black font-mono text-emerald-400">
                        Rp {item.price.toLocaleString('id-ID')}
                      </span>
                      <button 
                        onClick={() => addToCart(item)}
                        className="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 hover:brightness-110 text-white rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-md"
                      >
                        Tambah +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      )}

      {/* ==================== 3. LOGIN PAGE ==================== */}
      {currentView === 'login' && (
        <div className="relative z-10 max-w-md mx-auto px-4 py-16">
          <div className="bg-[#110c1c]/90 rounded-3xl border border-amber-500/20 p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative">
            <h2 className="text-2xl font-black text-white text-center mb-1">Masuk Akun REMENUX</h2>
            <p className="text-xs text-gray-400 text-center mb-8">Akses platform pemesanan dan riwayat cashback kustomer</p>

            {loginError && (
              <div className="p-3 bg-red-950/40 border border-red-500/20 rounded-xl text-red-300 text-xs mb-6 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Alamat Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="email" 
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="cth: reynaldirakha@gmail.com" 
                    className="w-full bg-[#09070f] border border-white/15 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <p className="text-[10px] text-gray-500 mt-1">Hint: Gunakan <span className="text-amber-400">reynaldirakha@gmail.com</span> untuk login mode Admin</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Sandi / Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type={showPass ? "text" : "password"}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••" 
                    className="w-full bg-[#09070f] border border-white/15 rounded-xl pl-10 pr-10 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-gray-450">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-amber-500 focus:ring-0 focus:ring-offset-0 bg-transparent border-gray-600" />
                  <span>Ingat Saya</span>
                </label>
                <span className="hover:text-amber-400 cursor-pointer">Lupa Password?</span>
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-650 hover:brightness-110 active:scale-95 transition text-white text-xs font-bold uppercase rounded-xl shadow-md mt-4"
              >
                Sign In Masuk
              </button>
            </form>

            <div className="text-center mt-6 pt-6 border-t border-white/[0.04]">
              <span className="text-xs text-gray-400">Belum punya akun kafe? </span>
              <span onClick={() => setCurrentView('register')} className="text-xs text-amber-400 font-bold hover:underline cursor-pointer">Daftar Baru</span>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 4. REGISTER PAGE ==================== */}
      {currentView === 'register' && (
        <div className="relative z-10 max-w-md mx-auto px-4 py-16">
          <div className="bg-[#110c1c]/90 rounded-3xl border border-amber-500/20 p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative">
            <h2 className="text-2xl font-black text-white text-center mb-1">Buat Akun Member</h2>
            <p className="text-xs text-gray-400 text-center mb-8">Pendaftaran gratis untuk mendapatkan cashback 5% setiap pemesanan</p>

            {regError && (
              <div className="p-3 bg-red-950/40 border border-red-500/20 rounded-xl text-red-300 text-xs mb-6 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{regError}</span>
              </div>
            )}

            {regSuccess && (
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/20 rounded-xl text-emerald-350 text-xs mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-450 shrink-0" />
                <span>{regSuccess}</span>
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Nama Lengkap</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="text" 
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="cth: Reynaldi Rakha" 
                    className="w-full bg-[#09070f] border border-white/15 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Alamat Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="email" 
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="reynaldi@email.com" 
                    className="w-full bg-[#09070f] border border-white/15 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Sandi Baru</label>
                <input 
                  type="password" 
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Minimal 6 karakter" 
                  className="w-full bg-[#09070f] border border-white/15 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Ulangi Sandi</label>
                <input 
                  type="password" 
                  required
                  value={regConfirm}
                  onChange={(e) => setRegConfirm(e.target.value)}
                  placeholder="Konfirmasi password" 
                  className="w-full bg-[#09070f] border border-white/15 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:brightness-110 active:scale-95 transition text-white text-xs font-bold uppercase rounded-xl shadow-md mt-4"
              >
                Buat Akun Member
              </button>
            </form>

            <div className="text-center mt-6 pt-6 border-t border-white/[0.04]">
              <span className="text-xs text-gray-400">Sudah punya akun member? </span>
              <span onClick={() => setCurrentView('login')} className="text-xs text-amber-400 font-bold hover:underline cursor-pointer">Login Akun</span>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 5. ADMIN SAAS DASHBOARD VIEW ==================== */}
      {currentView === 'admin' && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-10">
          
          {/* Admin Header with Tab Menu */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-white/[0.05] mb-10 gap-6">
            <div>
              <div className="text-orange-400 text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-1 mb-1">
                <Sparkles className="w-3.5 h-3.5" /> REMENUX Cloud Operator Portal
              </div>
              <h1 className="text-3xl font-black text-white">Cafe Backoffice Analytics</h1>
              <p className="text-xs text-gray-400 mt-0.5">Pantau pendapatan harian, pesanan langsung dapur, dan edit menu saji aktif.</p>
            </div>

            {/* Tab navigation inside back-office */}
            <div className="flex items-center gap-1 bg-[#100b1a] p-1.5 rounded-xl border border-white/10 overflow-x-auto">
              {[
                { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
                { id: 'menu', label: 'Menu List', icon: Coffee },
                { id: 'orders', label: 'Live Orders', icon: ListOrdered },
                { id: 'analytics', label: 'Financial Chart', icon: TrendingUp }
              ].map(tab => {
                const IconComp = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setAdminTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                      adminTab === tab.id 
                        ? 'bg-amber-600 text-white shadow-md' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <IconComp className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: DASHBOARD OVERVIEW */}
          {adminTab === 'dashboard' && (
            <div className="space-y-10">
              
              {/* Statistic blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-[#110c1c] border border-white/[0.05] rounded-2.5xl p-6 relative overflow-hidden">
                  <div className="p-3 bg-amber-500/5 text-amber-400 rounded-xl w-fit mb-4">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <div className="text-xs text-gray-400 font-mono">ESTIMASI OMSET HARI INI</div>
                  <div className="text-2xl sm:text-3xl font-black text-white mt-1">Rp 4.821.500</div>
                  <p className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1">★ +18.2% dibanding target target</p>
                </div>

                <div className="bg-[#110c1c] border border-white/[0.05] rounded-2.5xl p-6 relative overflow-hidden">
                  <div className="p-3 bg-orange-500/5 text-orange-400 rounded-xl w-fit mb-4">
                    <ListOrdered className="w-6 h-6" />
                  </div>
                  <div className="text-xs text-gray-400 font-mono">PESANAN AKTIF DAPUR</div>
                  <div className="text-2xl sm:text-3xl font-black text-white mt-1">{orders.filter(o=>o.status==='pending'||o.status==='preparing').length} Pesanan</div>
                  <p className="text-[10px] text-amber-400 mt-2">Dibutuhkan persiapan segera</p>
                </div>

                <div className="bg-[#110c1c] border border-white/[0.05] rounded-2.5xl p-6 relative overflow-hidden">
                  <div className="p-3 bg-purple-500/5 text-purple-400 rounded-xl w-fit mb-4">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div className="text-xs text-gray-400 font-mono">RESERVASI CONFIRMED</div>
                  <div className="text-2xl sm:text-3xl font-black text-white mt-1">{reservations.length + 3} Meja</div>
                  <p className="text-[10px] text-gray-400 mt-2">Dipesan pelanggan minggu ini</p>
                </div>

                <div className="bg-[#110c1c] border border-white/[0.05] rounded-2.5xl p-6 relative overflow-hidden">
                  <div className="p-3 bg-pink-500/5 text-pink-400 rounded-xl w-fit mb-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="text-xs text-gray-400 font-mono">RATA-RATA RATING CAFE</div>
                  <div className="text-2xl sm:text-3xl font-black text-white mt-1">★ 4.85 / 5.0</div>
                  <p className="text-[10px] text-emerald-400 mt-2">Dihitung dari 412 ulasan pelanggan</p>
                </div>
              </div>

              {/* Graphical charts visualization via Recharts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Area Chart: Revenue Trend */}
                <div className="col-span-1 lg:col-span-2 bg-[#110c1c] border border-white/10 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Daily Traffic Peak Period</h4>
                      <p className="text-xs text-gray-400">Hubungan trafik jam makan siang/malam dengan nilai penjualan</p>
                    </div>
                  </div>
                  
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={DAILY_REVENUE_CHART} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25}/>
                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#2a1f3d" />
                        <XAxis dataKey="time" stroke="#9ca3af" fontSize={11} />
                        <YAxis stroke="#9ca3af" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#110c1c', borderColor: '#d97706' }} />
                        <Area type="monotone" dataKey="Pendapatan" stroke="#f59e0b" fillOpacity={1} fill="url(#colorRevenue)" name="Rupiah Penjualan (IDR)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Pie Chart: Popular categories breakdown */}
                <div className="bg-[#110c1c] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-1">Populer Categories</h4>
                    <p className="text-xs text-gray-400 mb-6">Proporsi pangsa pasar penjualan menu</p>
                  </div>

                  <div className="h-44 flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={BEST_SELLERS_DATA}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {BEST_SELLERS_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-xl font-bold text-white">45%</span>
                      <span className="text-[10px] text-gray-450 uppercase">Best seller</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 mt-4">
                    {BEST_SELLERS_DATA.map((entry, index) => (
                      <div key={index} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <span style={{ backgroundColor: entry.color }} className="w-2.5 h-2.5 rounded-full inline-block"></span>
                          <span className="text-gray-300">{entry.name}</span>
                        </div>
                        <span className="font-mono text-gray-400">{entry.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders log & status change mechanism */}
              <div className="bg-[#110c1c] border border-white/10 rounded-2.5xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-base font-bold text-white uppercase tracking-widest font-mono">Daftar Order Dapur & Kassir</h3>
                  <span className="text-xs text-amber-400 font-mono">Real-time update stream</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-500 uppercase tracking-widest text-[9px]">
                        <th className="pb-3 opacity-80">ORDER-ID</th>
                        <th className="pb-3 opacity-80">Pelanggan</th>
                        <th className="pb-3 opacity-80">Item Detail</th>
                        <th className="pb-3 opacity-80">Tipe / Meja</th>
                        <th className="pb-3 opacity-80">Total Tagihan</th>
                        <th className="pb-3 opacity-80">Metode Bayar</th>
                        <th className="pb-3 opacity-80">Status Saji</th>
                        <th className="pb-3 opacity-80 text-right">Kelola Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.04]">
                      {orders.map((order, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.01] transition-all">
                          <td className="py-3.5 font-mono font-bold text-gray-300">{order.id}</td>
                          <td className="py-3.5">
                            <div className="font-semibold text-white">{order.customerName}</div>
                            <div className="text-[10px] text-gray-500 font-mono">{order.customerEmail}</div>
                          </td>
                          <td className="py-3.5">
                            <span className="text-amber-400 font-semibold font-mono">
                              {order.items.reduce((sum, i) => sum + i.quantity, 0)} Porsi:
                            </span>{' '}
                            {order.items.map(item => `${item.menuItem.name} (x${item.quantity})`).join(', ')}
                          </td>
                          <td className="py-3.5 uppercase font-mono">{order.tableNumber}</td>
                          <td className="py-3.5 text-emerald-400 font-mono font-bold">Rp {order.totalAmount.toLocaleString('id-ID')}</td>
                          <td className="py-3.5 font-mono text-[10px] text-gray-400">{order.paymentMethod}</td>
                          <td className="py-3.5">
                            <span className={`px-2 py-1 rounded text-[10px] uppercase font-bold ${
                              order.status === 'pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                              order.status === 'preparing' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30' :
                              order.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                              'bg-red-500/10 text-red-400 border border-red-500/30'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right space-x-1 whitespace-nowrap">
                            <button 
                              onClick={() => updateOrderStatus(order.id, 'preparing')}
                              className="px-2 py-1 bg-indigo-650/40 hover:bg-indigo-600 text-indigo-200 text-[10px] rounded border border-indigo-500/20"
                            >
                              Masak
                            </button>
                            <button 
                              onClick={() => updateOrderStatus(order.id, 'completed')}
                              className="px-2 py-1 bg-emerald-650/40 hover:bg-emerald-600 text-emerald-200 text-[10px] rounded border border-emerald-500/20"
                            >
                              Selesai
                            </button>
                            <button 
                              onClick={() => updateOrderStatus(order.id, 'cancelled')}
                              className="p-1 bg-red-950/40 hover:bg-red-900/60 text-red-400 text-[10px] rounded border border-red-500/20"
                              title="Batalkan"
                            >
                              ✕
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: MENU MANAGEMENT */}
          {adminTab === 'menu' && (
            <div className="space-y-10">
              
              {/* Creator button */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Kelola Etalase Menu Saji</h3>
                  <p className="text-xs text-gray-400 mt-1">Gunakan form di bawah untuk menambah ke daftar jual e-menu kustomer.</p>
                </div>
                <button 
                  onClick={() => {
                    setEditingMenuItem(null);
                    setShowMenuForm(!showMenuForm);
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:brightness-110 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-md"
                >
                  <PlusCircle className="w-4 h-4" /> Tambah Varian Baru
                </button>
              </div>

              {/* Form Overlay */}
              {showMenuForm && (
                <div className="p-6 bg-[#110c1c] border border-amber-500/20 rounded-2xl">
                  <h4 className="text-base font-bold text-white mb-6 uppercase tracking-wider font-mono">
                    {editingMenuItem ? 'Ubah Informasi Menu' : 'Tambah Menu Baru Ke Sistem'}
                  </h4>
                  
                  <form onSubmit={handleMenuFormSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">Nama Hidangan / Minuman</label>
                      <input 
                        type="text"
                        required
                        placeholder="cth: Cloud Creamy Nitro Cold Brew"
                        value={menuForm.name}
                        onChange={(e) => setMenuForm({...menuForm, name: e.target.value})}
                        className="w-full bg-[#09070f] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">Harga Saji (IDR Rupiah)</label>
                      <input 
                        type="number"
                        required
                        placeholder="cth: 35000"
                        value={menuForm.price}
                        onChange={(e) => setMenuForm({...menuForm, price: Number(e.target.value)})}
                        className="w-full bg-[#09070f] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">Kategori Menu</label>
                      <select 
                        value={menuForm.category}
                        onChange={(e) => setMenuForm({...menuForm, category: e.target.value as any})}
                        className="w-full bg-[#09070f] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-550"
                      >
                        <option value="coffee">Coffee Brews</option>
                        <option value="non-coffee">Non Coffee</option>
                        <option value="dessert">Sweet Dessert</option>
                        <option value="main-course">Main Course</option>
                        <option value="snacks">Finger Snacks</option>
                        <option value="signature">Signatures Menu ⚡</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">Teks Deskripsi Penyajian</label>
                      <input 
                        type="text"
                        required
                        placeholder="Tuliskan racikan rasa kopi, sensasi rasa, atau alergen..."
                        value={menuForm.description}
                        onChange={(e) => setMenuForm({...menuForm, description: e.target.value})}
                        className="w-full bg-[#09070f] border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-550"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">Link Gambar Visual (Unsplash)</label>
                      <input 
                        type="text"
                        placeholder="Masukkan https URL foto makanan..."
                        value={menuForm.image}
                        onChange={(e) => setMenuForm({...menuForm, image: e.target.value})}
                        className="w-full bg-[#09070f] border border-white/10 rounded-xl p-3 text-xs text-white font-mono focus:outline-none focus:border-amber-550"
                      />
                    </div>

                    <div className="flex items-center gap-4 py-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="checkbox"
                          checked={menuForm.isPopular}
                          onChange={(e) => setMenuForm({...menuForm, isPopular: e.target.checked})}
                          className="rounded text-amber-500 focus:ring-0"
                        />
                        <span className="text-xs text-gray-300">Set sebagai populer (Pilihan Utama)</span>
                      </label>
                    </div>

                    <div className="md:col-span-3 flex justify-end gap-3 border-t border-white/[0.04] pt-4 mt-2">
                      <button 
                        type="button" 
                        onClick={() => setShowMenuForm(false)}
                        className="px-5 py-2.5 bg-white/5 border border-white/10 text-gray-400 hover:text-white rounded-xl text-xs font-bold transition-all"
                      >
                        Batalkan
                      </button>
                      <button 
                        type="submit"
                        className="px-6 py-2.5 bg-gradient-to-r from-amber-600 to-orange-650 hover:brightness-110 text-white font-bold text-xs rounded-xl transition shadow-md"
                      >
                        Simpan Modifikasi
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Grid representation */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuItems.map(item => (
                  <div key={item.id} className="bg-[#110c1c] border border-white/10 rounded-2xl p-4 flex gap-4 items-center">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 rounded-xl object-cover shrink-0" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[9px] uppercase tracking-wider font-mono text-orange-400 font-bold block">{item.category}</span>
                      <h4 className="text-sm font-bold text-white truncate">{item.name}</h4>
                      <p className="text-[11px] text-gray-400 font-mono mt-1 font-semibold text-emerald-400">Rp {item.price.toLocaleString('id-ID')}</p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <button 
                        onClick={() => startEditMenu(item)}
                        className="p-1.5 bg-white/5 border border-white/10 hover:text-amber-400 rounded-lg text-gray-400 transition"
                        title="Edit Info"
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => deleteMenuItem(item.id)}
                        className="p-1.5 bg-red-950/40 border border-red-500/20 hover:text-red-400 rounded-lg text-gray-400 transition"
                        title="Hapus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 3: LIVE ORDERS LIST (DUPLICATED ENDPOINT FOCUSSED SCREEN) */}
          {adminTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <LayoutDashboard className="w-5 h-5 text-amber-500 animate-pulse" /> Live Kitchen Processing Queue
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {orders.map((ord, i) => (
                  <div key={i} className="bg-[#110c1c] border border-white/10 rounded-2xl p-5 relative">
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      <select 
                        value={ord.status}
                        onChange={(e) => updateOrderStatus(ord.id, e.target.value as any)}
                        className="bg-[#09070f] border border-white/10 text-[10px] text-orange-400 rounded p-1"
                      >
                        <option value="pending">Pending</option>
                        <option value="preparing">Preparing</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>

                    <span className="font-mono text-[10px] text-gray-500 font-bold block mb-1">{ord.id} • {ord.createdAt}</span>
                    <h4 className="text-sm font-bold text-gray-200">{ord.customerName}</h4>
                    <p className="text-xs text-gray-400 font-mono mt-0.5">{ord.customerEmail}</p>

                    <div className="my-4 pt-3 border-t border-white/[0.04]">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between text-xs py-1">
                          <span className="text-gray-300">{it.menuItem.name} <span className="text-orange-450 font-bold">x{it.quantity}</span></span>
                          <span className="text-gray-400">Rp {(it.menuItem.price * it.quantity).toLocaleString('id-ID')}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs border-t border-white/[0.04] pt-3">
                      <div>
                        <span className="text-gray-500 block uppercase text-[9px] font-semibold">Tipe Penyerahan</span>
                        <span className="font-bold text-amber-400 font-mono uppercase">{ord.tableNumber}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-gray-500 block uppercase text-[9px] font-semibold">Uang Pelunasan</span>
                        <span className="font-black text-emerald-400 text-sm font-mono">Rp {ord.totalAmount.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: FINANCIAL ANALYTICS */}
          {adminTab === 'analytics' && (
            <div className="space-y-10">
              <h3 className="text-xl font-bold text-white">Laporan Keuangan Cafe Bulanan</h3>
              
              <div className="bg-[#110c1c] border border-white/10 rounded-2.5xl p-6">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-4">Grafik Pertumbuhan Omset Bulanan</h4>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MONTHLY_SALES_CHART} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#251b36" />
                      <XAxis dataKey="month" stroke="#9ca3af" fontSize={11} />
                      <YAxis stroke="#9ca3af" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: '#110c1c', borderColor: '#d97706' }} />
                      <Bar dataKey="Sales" stroke="#f59e0b" fill="#d97706" fillOpacity={0.65} name="Total Penjualan Kotor (IDR)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* ==================== 6. FLOATING COZY PERSISTENT CART PANEL ==================== */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-md bg-[#100b1a] h-full shadow-2.5xl border-l border-white/[0.08] p-6 flex flex-col justify-between overflow-y-auto animate-fade-in">
            
            {/* Header top */}
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.05] pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-500" />
                  <h3 className="text-lg font-black text-white">Keranjang Saji Anda</h3>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items Listing */}
              {cart.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                  <CartIcon className="w-12 h-12 text-gray-650 mx-auto mb-4 opacity-50" />
                  <p className="text-sm font-medium">Keranjang saji masih kosong...</p>
                  <span onClick={() => { setIsCartOpen(false); setCurrentView('menu'); }} className="text-xs text-amber-400 mt-2 inline-block hover:underline cursor-pointer">
                    Pesan Secangkir Kopi Sekarang →
                  </span>
                </div>
              ) : (
                <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
                  {cart.map((cartItem, idx) => (
                    <div key={idx} className="flex gap-4 p-3 bg-[#09070f] border border-white/5 rounded-xl justify-between items-center group/item">
                      <img 
                        src={cartItem.menuItem.image} 
                        alt={cartItem.menuItem.name} 
                        className="w-12 h-12 object-cover rounded-lg shrink-0" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">{cartItem.menuItem.name}</h4>
                        <span className="text-[11px] text-gray-500 font-mono mt-0.5">Rp {cartItem.menuItem.price.toLocaleString('id-ID')}</span>
                      </div>
                      
                      {/* Controls adjust quantity */}
                      <div className="flex items-center gap-2 bg-[#120e24] px-2 py-1 rounded-lg border border-white/5">
                        <button 
                          onClick={() => decrementCart(cartItem.menuItem.id)}
                          className="hover:text-amber-500 transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold font-mono text-white">{cartItem.quantity}</span>
                        <button 
                          onClick={() => addToCart(cartItem.menuItem.id as any || cartItem.menuItem)}
                          className="hover:text-amber-500 transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeFromCart(cartItem.menuItem.id)}
                        className="p-1 hover:text-red-400 transition text-gray-600 self-center"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Billing, Promo, & Checkout Submit Section */}
            {cart.length > 0 && (
              <div className="mt-6 pt-6 border-t border-white/[0.08] space-y-4">
                
                {/* Promo Coupon form */}
                <div className="space-y-1.5">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Masukkan Kupon Diskon..." 
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-[#09070f] border border-white/10 rounded-lg px-3 py-2 text-xs text-white uppercase focus:outline-none focus:border-amber-500"
                    />
                    <button 
                      onClick={applyPromo}
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold font-mono uppercase transition-all whitespace-nowrap"
                    >
                      Klaim
                    </button>
                  </div>
                  {promoError && <p className="text-[10px] text-red-400">{promoError}</p>}
                  {promoSuccess && <p className="text-[10px] text-emerald-450">{promoSuccess}</p>}
                </div>

                {/* Service Choice Settings Dine in / takeaway */}
                <div className="bg-[#09070f] border border-white/5 rounded-xl p-3 space-y-2.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">Tipe Penyajian</span>
                    <div className="flex bg-[#120e24] p-0.5 rounded-lg border border-white/5">
                      <button 
                        onClick={() => setCheckoutOrderType('dine-in')}
                        className={`px-3 py-1 text-[10px] font-bold rounded-md ${checkoutOrderType === 'dine-in' ? 'bg-amber-600 text-white' : 'text-gray-400 hover:text-white'}`}
                      >
                        Dine-In (Meja)
                      </button>
                      <button 
                        onClick={() => setCheckoutOrderType('takeaway')}
                        className={`px-3 py-1 text-[10px] font-bold rounded-md ${checkoutOrderType === 'takeaway' ? 'bg-amber-600 text-white' : 'text-gray-400 hover:text-white'}`}
                      >
                        Takeaway
                      </button>
                    </div>
                  </div>

                  {checkoutOrderType === 'dine-in' && (
                    <div className="flex justify-between items-center pt-2 border-t border-white/[0.04]">
                      <span className="text-[11px] text-gray-500 font-semibold">Nomor Meja Anda</span>
                      <select 
                        value={checkoutTable}
                        onChange={(e) => setCheckoutTable(e.target.value)}
                        className="bg-[#120e24] text-xs text-amber-400 border border-white/10 rounded p-1"
                      >
                        <option value="Table 01">Meja No.01 (Window)</option>
                        <option value="Table 02">Meja No.02</option>
                        <option value="Table 04">Meja No.04 (Sofa Lounge)</option>
                        <option value="Table 07">Meja No.07 (Family)</option>
                        <option value="Table 12">Meja No.12 (VIP AC)</option>
                      </select>
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-2 border-t border-white/[0.04]">
                    <span className="text-[11px] text-gray-500 font-semibold">Metode Pembayaran</span>
                    <select 
                      value={checkoutPaymentMethod}
                      onChange={(e) => setCheckoutPaymentMethod(e.target.value)}
                      className="bg-[#120e24] text-xs text-gray-300 border border-white/10 rounded p-1"
                    >
                      <option value="E-Wallet QRIS">E-Wallet QRIS Instan</option>
                      <option value="GoPay">GoPay Pembayaran Kilat</option>
                      <option value="ShopeePay">ShopeePay</option>
                      <option value="Transfer Mandiri">Mandiri Bank Transfer</option>
                      <option value="Bayar di Kasir">Bayar Tunai di Kasir</option>
                    </select>
                  </div>
                </div>

                {/* Total Invoice */}
                <div className="space-y-1.5 p-3 bg-[#09070f] border border-white/5 rounded-xl font-mono">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="text-gray-300">Rp {cartSubtotal.toLocaleString('id-ID')}</span>
                  </div>
                  {activeDiscount && (
                    <div className="flex justify-between text-xs text-amber-400">
                      <span>Diskon ({activeDiscount.code})</span>
                      <span>- Rp {(cartSubtotal * (activeDiscount.percent / 100)).toLocaleString('id-ID')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-black pt-2 border-t border-white/[0.04]">
                    <span className="text-white uppercase text-xs">Total Pembayaran</span>
                    <span className="text-emerald-400">Rp {cartTotal.toLocaleString('id-ID')}</span>
                  </div>
                </div>

                <form onSubmit={handleCheckout}>
                  <button 
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-650 hover:brightness-110 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4" />
                    Tuntaskan Pesanan Sekarang
                  </button>
                </form>

              </div>
            )}

          </div>
        </div>
      )}

      {/* Footer Branding Area */}
      <footer className="border-t border-white/[0.04] bg-[#09070f]/95 py-12 px-4 sm:px-8 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl w-fit">
                <Coffee className="w-6 h-6" />
              </div>
              <span className="text-lg font-black tracking-wider text-white">REMENUX CAFE</span>
            </div>
            <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
              REMENUX adalah website pemesanan makanan dan minuman online yang dirancang untuk memberikan kemudahan kepada pelanggan dalam melakukan pemesanan secara cepat, praktis, dan modern melalui platform digital.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase font-extrabold font-mono text-gray-400 tracking-wider mb-4 border-l-2 border-orange-550 pl-2">Informasi</h4>
            <div className="space-y-2 text-xs text-gray-500">
              <p className="hover:text-amber-400 transition duration-300">Hubungi CS Kounter</p>
              <p className="hover:text-amber-400 transition duration-300">Syarat & Ketentuan Layanan</p>
              <p className="hover:text-amber-400 transition duration-300">Kebijakan Cashback Member</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase font-extrabold font-mono text-gray-400 tracking-wider mb-4 border-l-2 border-orange-550 pl-2">Zona Digital</h4>
            <div className="space-y-2 text-xs text-gray-500">
              <p className="hover:text-amber-400 transition duration-300">Sistem Kasir Cloud Admin</p>
              <p className="hover:text-amber-400 transition duration-300">Google AI Studio API</p>
              <p className="hover:text-amber-400 transition duration-300">Keamanan Server Pihak Ketiga</p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-white/[0.04] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-600 gap-4">
          <p>© 2026 REMENUX - Cafe Food & Beverage Ordering System. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md font-mono text-[10px]">Ver.3.1.20</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

// Render root check
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
