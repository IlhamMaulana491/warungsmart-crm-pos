import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Search, 
  User, 
  Phone, 
  Award, 
  Wallet, 
  ChevronRight,
  History,
  AlertCircle
} from 'lucide-react';
import { Customer, formatCurrency, cn } from '../types';

interface CustomersProps {
  customers: Customer[];
  onAddCustomer: (customer: Partial<Customer>) => void;
  onSettleDebt: (id: string, amount: number) => void;
}

export default function Customers({ customers, onAddCustomer, onSettleDebt }: CustomersProps) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '' });

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCustomer(newCustomer);
    setIsModalOpen(false);
    setNewCustomer({ name: '', phone: '' });
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Database Pelanggan</h2>
          <p className="text-slate-500 text-sm">Kelola loyalitas poin dan riwayat hutang/bon pelanggan.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-brand-700 shadow-lg shadow-brand-100"
        >
          <Plus size={18} />
          Tambah Pelanggan
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card p-4 flex items-center gap-4 bg-indigo-50 border-indigo-100">
          <div className="bg-indigo-600 p-3 rounded-2xl text-white">
            <Award size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Top Loyalitas</p>
            <p className="text-lg font-bold text-slate-900">Pak RT (890 Poin)</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4 bg-rose-50 border-rose-100">
          <div className="bg-rose-600 p-3 rounded-2xl text-white">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-rose-400 uppercase tracking-wider">Total Hutang</p>
            <p className="text-lg font-bold text-slate-900">{formatCurrency(customers.reduce((s, c) => s + c.debt, 0))}</p>
          </div>
        </div>
        <div className="card p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text"
              placeholder="Cari pelanggan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pelanggan</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Poin Loyalitas</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Saldo Hutang</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Terakhir Berkunjung</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(customer => {
                const hasDebt = customer.debt > 0;
                
                return (
                  <tr key={customer.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors">
                          <User size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-sm">{customer.name}</p>
                          <p className="text-xs text-slate-400 flex items-center gap-1">
                            <Phone size={10} /> {customer.phone}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                          <Award size={14} />
                        </div>
                        <p className="text-sm font-bold text-slate-700">{customer.points} <span className="text-[10px] text-slate-400 font-normal">POIN</span></p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={cn(
                        "text-sm font-bold px-3 py-1 rounded-full",
                        hasDebt ? "text-rose-600 bg-rose-50" : "text-emerald-600 bg-emerald-50"
                      )}>
                        {hasDebt ? formatCurrency(customer.debt) : 'Lunas'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <p className="text-xs text-slate-500">{customer.lastVisit || 'Belum ada'}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 text-slate-400">
                        <button className="p-2 hover:bg-slate-100 rounded-lg">
                          <History size={16} />
                        </button>
                        <button 
                          onClick={() => hasDebt && onSettleDebt(customer.id, customer.debt)}
                          className={cn(
                            "p-2 rounded-lg transition-colors",
                            hasDebt ? "text-emerald-600 hover:bg-emerald-50" : "text-slate-200 cursor-not-allowed"
                          )}
                        >
                          <Wallet size={16} />
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded-lg">
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-sm bg-white rounded-3xl shadow-2xl relative z-10"
          >
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <h3 className="font-bold text-xl text-slate-900">Registrasi Pelanggan</h3>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nama Lengkap</label>
                <input 
                  required
                  type="text" 
                  value={newCustomer.name}
                  onChange={e => setNewCustomer({...newCustomer, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="Bp. / Ibu..."
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nomor WhatsApp</label>
                <input 
                  required
                  type="tel" 
                  value={newCustomer.phone}
                  onChange={e => setNewCustomer({...newCustomer, phone: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="08xxxxxxxx"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-100 rounded-2xl">Batal</button>
                <button type="submit" className="flex-2 py-3 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 shadow-lg shadow-brand-100">Simpan</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
