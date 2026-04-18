import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Trash2, 
  Plus, 
  Minus, 
  UserPlus, 
  CreditCard, 
  Banknote,
  X,
  User,
  Store,
  ShoppingCart,
  QrCode,
  CheckCircle2
} from 'lucide-react';
import { Product, Customer, TransactionItem, Transaction, formatCurrency, cn } from '../types';
import ReceiptModal from './ReceiptModal';

interface POSProps {
  products: Product[];
  customers: Customer[];
  onCompleteTransaction: (items: TransactionItem[], paymentMethod: 'cash' | 'debt' | 'qris', customerId?: string) => Transaction;
}

export default function POS({ products, customers, onCompleteTransaction }: POSProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [cart, setCart] = useState<TransactionItem[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | undefined>();
  const [amountPaid, setAmountPaid] = useState<number | ''>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showQRIS, setShowQRIS] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<Transaction | null>(null);

  const categories = useMemo(() => ['Semua', ...new Set(products.map(p => p.category))], [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => 
          item.productId === product.id 
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
            : item
        );
      }
      return [...prev, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        total: product.price
      }];
    });
    // Fill amount paid if cart was empty or reset it
    setAmountPaid('');
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
    setAmountPaid('');
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty, total: newQty * item.price };
      }
      return item;
    }));
    setAmountPaid('');
  };

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.total, 0), [cart]);

  const change = useMemo(() => {
    if (typeof amountPaid === 'number' && amountPaid >= total) {
      return amountPaid - total;
    }
    return 0;
  }, [amountPaid, total]);

  const selectedCustomer = useMemo(() => 
    customers.find(c => c.id === selectedCustomerId), 
    [customers, selectedCustomerId]
  );

  const handleCheckout = (method: 'cash' | 'debt' | 'qris') => {
    if (cart.length === 0) return;
    setIsProcessing(true);
    setShowQRIS(false);
    
    setTimeout(() => {
      const transaction = onCompleteTransaction(cart, method, selectedCustomerId);
      setLastTransaction(transaction);
      setCart([]);
      setSelectedCustomerId(undefined);
      setAmountPaid('');
      setIsProcessing(false);
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">
      {/* Product Selection (Left) */}
      <div className="lg:col-span-8 flex flex-col space-y-4">
        <div className="flex gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text"
              placeholder="Cari produk..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto scroll-hide pb-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
                  selectedCategory === cat 
                    ? "bg-brand-600 text-white shadow-md shadow-brand-100" 
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
          {filteredProducts.map(product => (
            <motion.button
              whileTap={{ scale: 0.96 }}
              key={product.id}
              onClick={() => addToCart(product)}
              disabled={product.stock <= 0}
              className={cn(
                "card p-4 flex flex-col text-left group transition-all relative",
                product.stock <= 0 ? "opacity-50 grayscale cursor-not-allowed" : "hover:border-brand-300"
              )}
            >
              <div className="mb-3 aspect-square bg-slate-50 rounded-lg flex items-center justify-center text-slate-300">
                <Store size={40} strokeWidth={1} />
              </div>
              <p className="text-xs font-semibold text-brand-600 mb-1 uppercase tracking-wider">{product.category}</p>
              <h4 className="font-bold text-slate-900 text-sm mb-1 line-clamp-2 min-h-[40px]">{product.name}</h4>
              <p className="text-lg font-bold text-slate-900 mt-auto">{formatCurrency(product.price)}</p>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                <span className={cn(
                  "text-[10px] font-bold px-1.5 py-0.5 rounded uppercase",
                  product.stock < 10 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"
                )}>
                  Stok: {product.stock}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">/{product.unit}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Cart (Right) */}
      <div className="lg:col-span-4 flex flex-col space-y-4">
        <div className="card flex-1 flex flex-col bg-white border-brand-100 shadow-xl shadow-brand-900/5">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <ShoppingCart size={18} className="text-brand-600" />
              Pesanan
            </h3>
            <span className="text-xs bg-brand-100 text-brand-600 font-bold px-2 py-0.5 rounded-full">
              {cart.length} Item
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <AnimatePresence mode="popLayout">
              {cart.map(item => (
                <motion.div
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  key={item.productId}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 group border border-transparent hover:border-slate-200 transition-all"
                >
                  <div className="flex-1 pr-4">
                    <h5 className="text-sm font-bold text-slate-900 line-clamp-1">{item.name}</h5>
                    <p className="text-xs text-slate-500">{formatCurrency(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1">
                      <button onClick={() => updateQuantity(item.productId, -1)} className="p-1 hover:bg-slate-50 rounded text-slate-500"><Minus size={14} /></button>
                      <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, 1)} className="p-1 hover:bg-slate-50 rounded text-slate-500"><Plus size={14} /></button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.productId)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {cart.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-slate-300 pb-12">
                <ShoppingCart size={48} strokeWidth={1} className="mb-4 opacity-20" />
                <p className="text-sm">Keranjang masih kosong</p>
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-50/80 border-t border-slate-100 space-y-4">
            {/* Customer Selector */}
            <div className="relative">
              {!selectedCustomerId ? (
                <div className="flex items-center gap-2">
                  <select 
                    value={selectedCustomerId || ''} 
                    onChange={(e) => setSelectedCustomerId(e.target.value)}
                    className="flex-1 bg-white border border-slate-200 rounded-xl py-2 px-3 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                  >
                    <option value="">Pilih Pelanggan (Wajib untuk Bon)</option>
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.name} - {c.phone}</option>
                    ))}
                  </select>
                  <button className="bg-slate-200 p-2 rounded-xl text-slate-600 hover:bg-slate-300">
                    <UserPlus size={18} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between bg-brand-50 border border-brand-200 rounded-xl p-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-brand-600 p-1.5 rounded-full text-white">
                      <User size={14} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-900">{selectedCustomer?.name}</p>
                      <p className="text-[10px] text-brand-600 font-semibold tracking-wide">POIN: {selectedCustomer?.points} • HUTANG: {formatCurrency(selectedCustomer?.debt || 0)}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedCustomerId(undefined)} className="text-slate-400 hover:text-rose-500">
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-slate-500 text-sm">
                <span>Subtotal</span>
                <span>{formatCurrency(total)}</span>
              </div>
              
              {/* Cash Input & Change */}
              <div className="space-y-2 border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Uang Diterima</label>
                  <button 
                    onClick={() => setAmountPaid(total)}
                    className="text-[10px] font-bold text-brand-600 hover:text-brand-700 bg-brand-50 px-2 py-0.5 rounded"
                  >
                    Uang Pas
                  </button>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">Rp</span>
                  <input 
                    type="number"
                    value={amountPaid}
                    onChange={(e) => setAmountPaid(Number(e.target.value) || '')}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-4 text-sm font-mono outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="0"
                  />
                </div>
              </div>

              {amountPaid !== '' && amountPaid > total && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-between items-center bg-emerald-50 p-2 rounded-xl border border-emerald-100"
                >
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wide">Kembalian</span>
                  <span className="text-lg font-bold text-emerald-700 font-mono">{formatCurrency(change)}</span>
                </motion.div>
              )}

              <div className="flex justify-between items-center text-slate-900 font-bold text-xl pt-1">
                <span>Total</span>
                <span className="text-brand-600">{formatCurrency(total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <button
                disabled={cart.length === 0 || isProcessing || (amountPaid !== '' && (amountPaid as number) < total)}
                onClick={() => handleCheckout('cash')}
                className="flex flex-col items-center justify-center gap-1 bg-slate-900 text-white py-3 rounded-2xl font-bold hover:bg-slate-800 disabled:opacity-50 transition-all shadow-lg shadow-slate-200"
              >
                <Banknote size={20} />
                <span className="text-[10px] uppercase">Tunai</span>
              </button>
              <button
                disabled={cart.length === 0 || isProcessing}
                onClick={() => setShowQRIS(true)}
                className="flex flex-col items-center justify-center gap-1 bg-emerald-600 text-white py-3 rounded-2xl font-bold hover:bg-emerald-700 disabled:opacity-50 transition-all shadow-lg shadow-emerald-100"
              >
                <QrCode size={20} />
                <span className="text-[10px] uppercase">QRIS</span>
              </button>
              <button
                disabled={cart.length === 0 || !selectedCustomerId || isProcessing}
                onClick={() => handleCheckout('debt')}
                className="flex flex-col items-center justify-center gap-1 bg-brand-600 text-white py-3 rounded-2xl font-bold hover:bg-brand-700 disabled:opacity-50 transition-all shadow-lg shadow-brand-100"
              >
                <CreditCard size={20} />
                <span className="text-[10px] uppercase">Bon</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* QRIS Modal */}
      {showQRIS && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowQRIS(false)} />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-xs bg-white rounded-3xl shadow-2xl relative z-10 p-8 flex flex-col items-center text-center"
          >
            <div className="w-16 h-1 bg-slate-100 rounded-full mb-6" />
            <h3 className="font-bold text-xl text-slate-900 mb-2">Pembayaran QRIS</h3>
            <p className="text-sm text-slate-500 mb-6">Scan QR di bawah untuk membayar <br/> <span className="font-bold text-slate-900">{formatCurrency(total)}</span></p>
            
            <div className="bg-white p-4 border-2 border-slate-100 rounded-2xl mb-8 relative group">
              <img 
                src="https://quickchart.io/qr/?text=WarungSmart_QRIS_Demo&size=300&margin=2" 
                alt="QRIS QR Code" 
                className="w-48 h-48"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 rounded-2xl">
                <p className="text-[10px] font-bold text-slate-800">QRIS DEMO</p>
              </div>
            </div>

            <button 
              onClick={() => handleCheckout('qris')}
              className="w-full py-4 bg-brand-600 text-white rounded-2xl font-bold shadow-lg shadow-brand-100 flex items-center justify-center gap-2 hover:bg-brand-700 active:scale-[0.98] transition-all"
            >
              <CheckCircle2 size={20} />
              Sudah Bayar
            </button>
            <button 
              onClick={() => setShowQRIS(false)}
              className="mt-4 text-sm font-bold text-slate-400 hover:text-slate-600"
            >
              Batal
            </button>
          </motion.div>
        </div>
      )}

      {/* Receipt Modal */}
      {lastTransaction && (
        <ReceiptModal 
          transaction={lastTransaction} 
          onClose={() => setLastTransaction(null)} 
          customerName={customers.find(c => c.id === lastTransaction.customerId)?.name}
        />
      )}
    </div>
  );
}
