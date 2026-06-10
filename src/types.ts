export enum ScreenId {
  HOME = 'home',
  ABOUT_US = 'about_us',
  SHOP = 'shop',
  CATEGORY_WOMEN = 'category_women',
  PRODUCT_DETAIL = 'product_detail',
  SEARCH_RESULTS = 'search_results',
  CART = 'cart',
  CHECKOUT = 'checkout',
  ORDER_CONFIRMATION = 'order_confirmation',
  ORDER_TRACKING = 'order_tracking',
  REGISTER = 'register',
  LOGIN = 'login',
  FORGOT_PASSWORD = 'forgot_password',
  RESET_PASSWORD = 'reset_password',
  USER_DASHBOARD = 'user_dashboard',
  MY_ORDERS = 'my_orders',
  ORDER_DETAIL = 'order_detail',
  SAVED_ADDRESSES = 'saved_addresses',
  WISHLIST = 'wishlist',
  CONTACT_US = 'contact_us',
  FAQ = 'faq',
  SIZE_GUIDE = 'size_guide',
  SHIPPING_RETURNS = 'shipping_returns',
  PRIVACY_POLICY = 'privacy_policy',
  NOT_FOUND = 'not_found'
}

export interface Product {
  id: string;
  name: string;
  category: 'Men' | 'Women' | 'Kids' | 'Sale' | 'Unstitched';
  subCategory: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  description: string;
  colors: string[];
  sizes: string[];
  badge?: 'New' | 'Sale' | 'Best Seller';
  fabric: string;
  inStock: boolean;
}

export interface CartItem {
  id: string; // unique for item + color + size combination
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface OrderAddress {
  name: string;
  email: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  province: string;
  postalCode: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shipping: number;
  total: number;
  paymentMethod: string;
  shippingAddress: OrderAddress;
  status: 'Processing' | 'In Transit' | 'Delivered' | 'Cancelled' | 'Returned';
  trackingId?: string;
  estimatedDelivery: string;
}

export interface Address {
  id: string;
  label: 'Home' | 'Office' | 'Other';
  name: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  province: string;
  postalCode: string;
  isDefault: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  title: string;
  key: string;
  items: FAQItem[];
}
