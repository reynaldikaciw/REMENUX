import { MenuItem, Order, UserActivity } from './types';

export const DUMMY_MENU_ITEMS: MenuItem[] = [
  {
    id: 'c1',
    name: 'Espresso Romano Premium',
    price: 28000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&auto=format&fit=crop&q=60',
    rating: 4.8,
    description: 'Double-shot espresso premium dicampur dengan perasan lemon segar untuk sentuhan citrus revolusioner.',
    isPopular: true
  },
  {
    id: 'c2',
    name: 'Kopi Aren Remenux Cold',
    price: 32000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60',
    rating: 4.9,
    description: 'Biji kopi arabika pilihan dengan susu creamy premium dan racikan asli gula aren organik rahasia bar kami.',
    isPopular: true
  },
  {
    id: 'c3',
    name: 'Vanilla Sweet Cream Cold Brew',
    price: 35000,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500&auto=format&fit=crop&q=60',
    rating: 4.7,
    description: 'Cold brew kopi lambat saji selama 14 jam disiram dengan sweet cream vanila dingin yang memanjakan lidah.'
  },
  {
    id: 'nc1',
    name: 'Kyoto Matcha Latte Glaze',
    price: 36000,
    category: 'non-coffee',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=60',
    rating: 4.9,
    description: 'Bubuk murni matcha impor Uji, Kyoto dipadukan dengan steamed oat milk tebal dan pemanis alami kental.',
    isPopular: true
  },
  {
    id: 'nc2',
    name: 'Crimson Velvet Berry Shaked',
    price: 34000,
    category: 'non-coffee',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=60',
    rating: 4.6,
    description: 'Susu red velvet artisan tebal dipadu raspberry crumble panggang garing di atasnya.'
  },
  {
    id: 'ds1',
    name: 'Salted Caramel Croissant Cube',
    price: 38000,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60',
    rating: 4.8,
    description: 'Pastry renyah berlapis khas Prancis berisikan krim lava salted caramel hangat melimpah.',
    isPopular: true
  },
  {
    id: 'ds2',
    name: 'Lotus Biscoff Lava Cheesecake',
    price: 42000,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?w=500&auto=format&fit=crop&q=60',
    rating: 4.9,
    description: 'New York style cheesecake dipadu lumuran biskuit remukan Lotus Biscoff legendaris yang manis gurih.'
  },
  {
    id: 'mc1',
    name: 'Nasi Goreng Wagyu Remenux',
    price: 65000,
    category: 'main-course',
    image: 'https://images.unsplash.com/photo-1603133872878-68550a5e2b6a?w=500&auto=format&fit=crop&q=60',
    rating: 5.0,
    description: 'Nasi goreng bumbu rempah warisan nusantara dengan potongan daging sapi Wagyu MB5 super lembut dan telur ceplok setengah matang.',
    isPopular: true
  },
  {
    id: 'mc2',
    name: 'Truffle Cream Fettuccine',
    price: 58000,
    category: 'main-course',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&auto=format&fit=crop&q=60',
    rating: 4.7,
    description: 'Fettuccine pasta al dente dengan saus mentega jamur krim truffle hitam aromatik impor Italia.'
  },
  {
    id: 'sn1',
    name: 'Golden Garlic Truffle Fries',
    price: 29000,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60',
    rating: 4.5,
    description: 'Kentang potong tebal digoreng garing, dibumbui minyak truffle dan parutan keju parmesan impor melimpah.'
  },
  {
    id: 'sn2',
    name: 'Spicy Honey Crispy Chicken Skins',
    price: 27000,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500&auto=format&fit=crop&q=60',
    rating: 4.6,
    description: 'Kulit ayam super krispi yang dilumuri saus madu pedas ala bar kopi kekinian.'
  },
  {
    id: 'sig1',
    name: 'Nirvana Haze Nitro Brew',
    price: 45000,
    category: 'signature',
    image: 'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?w=500&auto=format&fit=crop&q=60',
    rating: 4.9,
    description: 'Nitro cold brew yang diresapi nitrogen dengan sensasi asap lavender kering di atasnya untuk visual magis.',
    isPopular: true
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-2026-001',
    customerName: 'Reynaldi Rakha',
    customerEmail: 'reynaldirakha@gmail.com',
    items: [
      { menuItem: DUMMY_MENU_ITEMS[0], quantity: 2 },
      { menuItem: DUMMY_MENU_ITEMS[5], quantity: 1 }
    ],
    totalAmount: 94000,
    status: 'preparing',
    tableNumber: 'Table 04',
    orderType: 'dine-in',
    createdAt: '2026-05-20 12:44',
    paymentMethod: 'ShopeePay'
  },
  {
    id: 'ORD-2026-002',
    customerName: 'Fiona Lestari',
    customerEmail: 'fiona.l@gmail.com',
    items: [
      { menuItem: DUMMY_MENU_ITEMS[3], quantity: 1 },
      { menuItem: DUMMY_MENU_ITEMS[7], quantity: 1 }
    ],
    totalAmount: 101000,
    status: 'pending',
    tableNumber: 'Table 12',
    orderType: 'dine-in',
    createdAt: '2026-05-20 12:35',
    paymentMethod: 'GoPay'
  },
  {
    id: 'ORD-2026-003',
    customerName: 'Budi Santoso',
    customerEmail: 'budi@gmail.com',
    items: [
      { menuItem: DUMMY_MENU_ITEMS[1], quantity: 1 },
      { menuItem: DUMMY_MENU_ITEMS[9], quantity: 3 }
    ],
    totalAmount: 119000,
    status: 'completed',
    tableNumber: 'Takeaway',
    orderType: 'takeaway',
    createdAt: '2026-05-20 11:15',
    paymentMethod: 'E-Wallet QRIS'
  },
  {
    id: 'ORD-2026-004',
    customerName: 'Andi Wijaya',
    customerEmail: 'andi@gmail.com',
    items: [
      { menuItem: DUMMY_MENU_ITEMS[11], quantity: 2 }
    ],
    totalAmount: 90000,
    status: 'completed',
    tableNumber: 'Table 02',
    orderType: 'dine-in',
    createdAt: '2026-05-20 09:30',
    paymentMethod: 'OVO'
  }
];

export const DUMMY_USERS: UserActivity[] = [
  { id: 'u1', name: 'Reynaldi Rakha', email: 'reynaldirakha@gmail.com', role: 'admin', status: 'Active', lastActive: '2026-05-20 12:56' },
  { id: 'u2', name: 'Andi Wijaya', email: 'andi@gmail.com', role: 'customer', status: 'Active', lastActive: '2026-05-20 11:22' },
  { id: 'u3', name: 'Fiona Lestari', email: 'fiona.l@gmail.com', role: 'customer', status: 'Active', lastActive: '2026-05-20 12:35' },
  { id: 'u4', name: 'Budi Santoso', email: 'budi@gmail.com', role: 'customer', status: 'Inactive', lastActive: '2026-05-18 15:40' }
];

// Recharts Dummy Analytics
export const DAILY_REVENUE_CHART = [
  { time: '09:00', Pendapatan: 450000, Transaksi: 12 },
  { time: '11:00', Pendapatan: 920000, Transaksi: 24 },
  { time: '13:00', Pendapatan: 1480000, Transaksi: 38 },
  { time: '15:00', Pendapatan: 1120000, Transaksi: 29 },
  { time: '17:00', Pendapatan: 2210000, Transaksi: 54 },
  { time: '19:00', Pendapatan: 3850000, Transaksi: 82 },
  { time: '21:00', Pendapatan: 1980000, Transaksi: 41 }
];

export const MONTHLY_SALES_CHART = [
  { month: 'Jan', Sales: 38000000 },
  { month: 'Feb', Sales: 44000000 },
  { month: 'Mar', Sales: 55000000 },
  { month: 'Apr', Sales: 72000000 },
  { month: 'May', Sales: 94000000 }
];

export const BEST_SELLERS_DATA = [
  { name: 'Nasi Goreng Wagyu', value: 45, color: '#f97316' },
  { name: 'Kopi Aren', value: 35, color: '#d97706' },
  { name: 'Matcha Latte', value: 12, color: '#10b981' },
  { name: 'Salted Caramel Croissant', value: 8, color: '#8b5cf6' }
];
