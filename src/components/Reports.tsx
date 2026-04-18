import { useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Calendar, 
  Download, 
  ArrowUpRight, 
  CreditCard, 
  Banknote,
  AlertCircle 
} from 'lucide-react';
import { Transaction, formatCurrency, cn } from '../types';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface ReportsProps {
  transactions: Transaction[];
}

export default function Reports({ transactions }: ReportsProps) {
  const summary = useMemo(() => {
    const totalRevenue = transactions.reduce((sum, t) => sum + t.total, 0);
    const cashTotal = transactions.filter(t => t.paymentMethod === 'cash').reduce((sum, t) => sum + t.total, 0);
    const debtTotal = transactions.filter(t => t.paymentMethod === 'debt').reduce((sum, t) => sum + t.total, 0);
    
    return {
      totalRevenue,
      cashTotal,
      debtTotal,
      avgTrans: transactions.length > 0 ? totalRevenue / transactions.length : 0,
    };
  }, [transactions]);

  return (
    <div className="space-y-6 pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Laporan Penjualan</h2>
          <p className="text-slate-500 text-sm">Analisis keuangan dan performa toko secara real-time.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-50">
            <Calendar size={18} />
            Pilih Periode
          </button>
          <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-800 shadow-lg">
            <Download size={18} />
            Download PDF
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5 bg-white">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Omzet Keseluruhan</p>
          <p className="text-2xl font-bold text-slate-900">{formatCurrency(summary.totalRevenue)}</p>
          <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold mt-2">
            <ArrowUpRight size={14} /> 12.5% vs kemarin
          </div>
        </div>
        <div className="card p-5 bg-white">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Tunai Hari Ini</p>
          <p className="text-2xl font-bold text-brand-600">{formatCurrency(summary.cashTotal)}</p>
          <div className="flex items-center gap-1 text-slate-400 text-xs mt-2">
            Dari {transactions.filter(t => t.paymentMethod === 'cash').length} Transaksi
          </div>
        </div>
        <div className="card p-5 bg-white border-l-4 border-l-rose-500">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Total Piutang Baru</p>
          <p className="text-2xl font-bold text-rose-600">{formatCurrency(summary.debtTotal)}</p>
          <div className="flex items-center gap-1 text-rose-400 text-xs mt-2">
            <AlertCircle size={14} /> Perlu penagihan aktif
          </div>
        </div>
        <div className="card p-5 bg-white">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Rata-rata Keranjang</p>
          <p className="text-2xl font-bold text-slate-900">{formatCurrency(summary.avgTrans)}</p>
          <div className="flex items-center gap-1 text-slate-400 text-xs mt-2">
            Per pelanggan berkunjung
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800">Riwayat Transaksi Terkini</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">ID / Waktu</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Detail</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Metode</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {transactions.slice(0, 10).map(t => (
                  <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-800 text-xs">#{t.id.slice(0, 8)}</p>
                      <p className="text-[10px] text-slate-400">{format(new Date(t.timestamp), 'HH:mm • dd MMM', { locale: id })}</p>
                    </td>
                    <td className="px-6 py-4 text-xs">
                       {t.items.length} Item • {t.items[0]?.name}
                    </td>
                    <td className="px-6 py-4 text-right">
                       <span className={cn(
                         "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                         t.paymentMethod === 'cash' ? "text-emerald-600 bg-emerald-50" : 
                         t.paymentMethod === 'qris' ? "text-indigo-600 bg-indigo-50" :
                         "text-rose-600 bg-rose-50"
                       )}>
                         {t.paymentMethod === 'cash' ? 'Tunai' : t.paymentMethod === 'qris' ? 'QRIS' : 'Bon'}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-sm">
                      {formatCurrency(t.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
