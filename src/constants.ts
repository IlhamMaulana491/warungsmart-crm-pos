import { Product, Customer } from './types';

export const CATEGORIES = [
  'Sembako',
  'Makanan Ringan',
  'Minuman',
  'Kebutuhan Mandi',
  'Bumbu Dapur',
  'Lainnya',
];

export const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Beras Pandan Wangi 5kg', category: 'Sembako', price: 75000, cost: 68000, stock: 12, minStock: 5, unit: 'pck' },
  { id: '2', name: 'Minyak Goreng 2L', category: 'Sembako', price: 34000, cost: 31000, stock: 24, minStock: 10, unit: 'btl' },
  { id: '3', name: 'Indomie Goreng', category: 'Makanan Ringan', price: 3500, cost: 2800, stock: 120, minStock: 50, unit: 'pcs' },
  { id: '4', name: 'Susu UHT Cokelat 250ml', category: 'Minuman', price: 6500, cost: 5200, stock: 36, minStock: 12, unit: 'pcs' },
  { id: '5', name: 'Sabun Batang Lifebuoy', category: 'Kebutuhan Mandi', price: 4500, cost: 3800, stock: 4, minStock: 10, unit: 'pcs' },
  { id: '6', name: 'Garam Dapur 250g', category: 'Bumbu Dapur', price: 2500, cost: 1800, stock: 15, minStock: 5, unit: 'pcs' },
  { id: '7', name: 'Telur Ayam (1kg)', category: 'Sembako', price: 28000, cost: 24500, stock: 10, minStock: 3, unit: 'kg' },
  { id: '8', name: 'Aqua 600ml', category: 'Minuman', price: 4000, cost: 2800, stock: 48, minStock: 12, unit: 'btl' },
  { id: '9', name: 'Rinso Bubuk 770g', category: 'Kebutuhan Mandi', price: 18500, cost: 16200, stock: 8, minStock: 5, unit: 'pcs' },
  { id: '10', name: 'Kopi Kapal Api 165g', category: 'Minuman', price: 14500, cost: 12800, stock: 15, minStock: 5, unit: 'pcs' },
  { id: '11', name: 'Gula Pasir 1kg', category: 'Sembako', price: 16000, cost: 14200, stock: 20, minStock: 10, unit: 'kg' },
  { id: '12', name: 'Pepsodent 190g', category: 'Kebutuhan Mandi', price: 15500, cost: 13400, stock: 12, minStock: 4, unit: 'pcs' },
  { id: '13', name: 'Sedaap Mie Kuah Soto', category: 'Makanan Ringan', price: 3200, cost: 2600, stock: 80, minStock: 30, unit: 'pcs' },
  { id: '14', name: 'Teh Celup Sariwangi', category: 'Minuman', price: 6500, cost: 5100, stock: 25, minStock: 10, unit: 'pcs' },
  { id: '15', name: 'Deterjen Ekonomi Biru', category: 'Kebutuhan Mandi', price: 5000, cost: 3900, stock: 30, minStock: 10, unit: 'pcs' },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Bp. Ahmad', phone: '08123456789', points: 450, debt: 0, lastVisit: '2026-04-10' },
  { id: 'c2', name: 'Ibu Siti', phone: '08987654321', points: 120, debt: 25000, lastVisit: '2026-04-12' },
  { id: 'c3', name: 'Pak RT', phone: '08555666777', points: 890, debt: 0, lastVisit: '2026-04-15' },
];
