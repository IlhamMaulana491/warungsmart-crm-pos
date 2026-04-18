import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  unit: string;
  image?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  points: number;
  debt: number;
  lastVisit?: string;
}

export interface TransactionItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  total: number;
}

export interface Transaction {
  id: string;
  timestamp: string;
  items: TransactionItem[];
  total: number;
  paymentMethod: 'cash' | 'debt' | 'qris';
  customerId?: string;
  status: 'completed' | 'pending';
}

export type ViewType = 'dashboard' | 'pos' | 'inventory' | 'customers' | 'reports';

export type UserRole = 'admin' | 'kasir';

export interface UserSession {
  username: string;
  role: UserRole;
}
