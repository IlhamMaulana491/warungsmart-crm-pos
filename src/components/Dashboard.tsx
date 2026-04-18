import { motion } from 'motion/react';
import { 
  ShoppingBag, 
  TrendingUp, 
  AlertCircle, 
  Users,
  ArrowRight,
  Package
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Product, Customer, formatCurrency } from '../types';

interface DashboardProps {
  products: Product[];
  customers: Customer[];
  salesData: any[];
}

export default function Dashboard({ products, customers, salesData }: DashboardProps) {
  const lowStockProducts = products.filter(p => p.stock <= p.minStock);
  const totalDebt = customers.reduce((sum, c) => sum + c.debt, 0);
  
  const stats = [
    { label: 'Penjualan Hari Ini', value: formatCurrency(1250000), icon: ShoppingBag, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Stok Rendah', value: lowStockProducts.length, icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Piutang Pelanggan', value: formatCurrency(totalDebt), icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Total Pelanggan', value: customers.length, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <header>
        <h2 className="text-2xl font-bold text-slate-900 font-sans tracking-tight">Ringkasan Toko</h2>
        <p className="text-slate-500 text-sm">Selamat datang kembali, berikut performa tokomu hari ini.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="card p-5 group hover:border-brand-300 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className={cn("p-3 rounded-2xl transition-transform group-hover:scale-110", stat.bg, stat.color)}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Tren Penjualan Mingguan</h3>
            <select className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 outline-none">
              <option>7 Hari Terakhir</option>
              <option>30 Hari Terakhir</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  formatter={(value: number) => [formatCurrency(value), 'Penjualan']}
                />
                <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="card">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <AlertCircle size={18} className="text-rose-500" />
              Peringatan Stok Rendah
            </h3>
            <span className="bg-rose-100 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              {lowStockProducts.length} Produk
            </span>
          </div>
          <div className="h-64 overflow-y-auto p-2 space-y-2">
            {lowStockProducts.length > 0 ? (
              lowStockProducts.map(product => (
                <div key={product.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-slate-800">{product.name}</p>
                    <p className="text-xs text-slate-500">Stok: <span className="text-rose-600 font-bold">{product.stock}</span> / {product.unit}</p>
                  </div>
                  <button className="text-brand-600 hover:bg-brand-50 p-2 rounded-lg transition-colors">
                    <ArrowRight size={16} />
                  </button>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 pb-8">
                <Package size={32} className="mb-2 opacity-20" />
                <p className="text-xs">Semua stok aman</p>
              </div>
            )}
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-100">
            <button className="w-full text-center text-xs font-semibold text-brand-600 hover:text-brand-700">
              Lihat Semua Inventaris
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
