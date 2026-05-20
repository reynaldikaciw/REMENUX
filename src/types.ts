export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'coffee' | 'non-coffee' | 'dessert' | 'main-course' | 'snacks' | 'signature';
  image: string;
  rating: number;
  description: string;
  isPopular?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  customNotes?: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'preparing' | 'completed' | 'cancelled';
  tableNumber?: string;
  orderType: 'dine-in' | 'takeaway';
  createdAt: string;
  paymentMethod: string;
}

export interface TableReservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guestsCount: number;
  tableNumber: string;
  status: 'confirmed' | 'cancelled';
}

export interface UserActivity {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  status: 'Active' | 'Inactive';
  lastActive: string;
}
