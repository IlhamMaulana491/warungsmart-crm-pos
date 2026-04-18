import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Printer, 
  X, 
  CheckCircle2, 
  Store,
  Calendar,
  Clock,
  User,
  Hash
} from 'lucide-react';
import { Transaction, formatCurrency } from '../types';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface ReceiptModalProps {
  transaction: Transaction;
  onClose: () => void;
  customerName?: string;
}

export default function ReceiptModal({ transaction, onClose, customerName }: ReceiptModalProps) {
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose} />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[2rem] shadow-2xl relative z-10 overflow-hidden flex flex-col"
      >
        <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-100 text-emerald-600 p-2 rounded-xl">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Transaksi Berhasil</h3>
              <p className="text-xs text-slate-500">Struk siap dicetak</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
          {/* Receipt Content for Display & Print */}
          <div 
            ref={receiptRef}
            className="bg-white p-8 shadow-sm rounded-2xl border border-slate-100 receipt-print-area font-mono text-slate-800"
          >
            <div className="text-center space-y-2 mb-6">
              <div className="inline-flex items-center justify-center p-2 bg-slate-900 text-white rounded-lg mb-2">
                <Store size={20} />
              </div>
              <h2 className="text-xl font-bold uppercase tracking-widest text-slate-900">WarungSmart</h2>
              <p className="text-[10px] text-slate-500 leading-tight">
                Jl. Niaga Utama No. 42<br />
                Kota Kelontong, 12345<br />
                Telp: 0812-3456-7890
              </p>
            </div>

            <div className="border-t border-dashed border-slate-200 py-3 space-y-1.5 text-[11px]">
              <div className="flex justify-between">
                <span className="flex items-center gap-1"><Hash size={10} /> No. Struk</span>
                <span className="font-bold">#{transaction.id.slice(-8).toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1"><Calendar size={10} /> Tanggal</span>
                <span>{format(new Date(transaction.timestamp), 'dd/MM/yyyy')}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1"><Clock size={10} /> Waktu</span>
                <span>{format(new Date(transaction.timestamp), 'HH:mm')}</span>
              </div>
              {customerName && (
                <div className="flex justify-between">
                  <span className="flex items-center gap-1"><User size={10} /> Pelanggan</span>
                  <span className="truncate max-w-[150px]">{customerName}</span>
                </div>
              )}
            </div>

            <div className="border-t border-dashed border-slate-200 py-4 mb-4">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="border-b border-slate-100 pb-2">
                    <th className="text-left font-normal italic pb-2">Item</th>
                    <th className="text-center font-normal italic pb-2">Qty</th>
                    <th className="text-right font-normal italic pb-2">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="space-y-4">
                  {transaction.items.map((item, idx) => (
                    <tr key={idx} className="align-top">
                      <td className="pt-2">
                        <p className="font-bold leading-tight">{item.name}</p>
                        <p className="text-[9px] text-slate-400">@{formatCurrency(item.price)}</p>
                      </td>
                      <td className="text-center pt-2">x{item.quantity}</td>
                      <td className="text-right pt-2 font-bold">{formatCurrency(item.total).replace('Rp', '')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t-2 border-slate-900 pt-4 space-y-2">
              <div className="flex justify-between font-bold text-sm">
                <span>TOTAL</span>
                <span>{formatCurrency(transaction.total)}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="capitalize">Bayar via {transaction.paymentMethod}</span>
                {transaction.paymentMethod === 'cash' ? (
                  <span>Tunai</span>
                ) : transaction.paymentMethod === 'qris' ? (
                  <span>QRIS</span>
                ) : (
                  <span>Bon</span>
                )}
              </div>
            </div>

            <div className="mt-8 text-center space-y-1">
              <p className="text-[10px] font-bold text-slate-900 italic">Terima Kasih Atas Kunjungan Anda</p>
              <p className="text-[8px] text-slate-400">WarungSmart • POS & CRM Pintar</p>
            </div>
            
            <div className="mt-4 flex justify-center">
              <div className="w-full h-8 flex gap-0.5 justify-center opacity-20">
                {[...Array(60)].map((_, i) => (
                  <div key={i} className="bg-slate-900" style={{ width: Math.random() > 0.5 ? '1px' : '2px', height: '100%' }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white border-t border-slate-100 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-4 text-slate-600 font-bold hover:bg-slate-50 transition-colors border border-slate-200 rounded-2xl text-sm"
          >
            Tutup
          </button>
          <button 
            onClick={handlePrint}
            className="flex-2 py-4 bg-slate-900 text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all text-sm"
          >
            <Printer size={18} />
            Cetak Struk
          </button>
        </div>
      </motion.div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .receipt-print-area, .receipt-print-area * {
            visibility: visible;
          }
          .receipt-print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 80mm;
            padding: 5mm;
            box-shadow: none !important;
            border: none !important;
          }
          @page {
            size: 80mm auto;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}
