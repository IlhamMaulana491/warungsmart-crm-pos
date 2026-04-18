import { BarChart3, ShoppingCart, Package, Users, FileText, Settings, Store, LogOut } from 'lucide-react';
import { cn, UserRole } from '../types';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: any) => void;
  onLogout: () => void;
  role: UserRole;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3, roles: ['admin'] },
  { id: 'pos', label: 'Kasir (POS)', icon: ShoppingCart, roles: ['admin', 'kasir'] },
  { id: 'inventory', label: 'Stok Barang', icon: Package, roles: ['admin', 'kasir'] },
  { id: 'customers', label: 'Pelanggan', icon: Users, roles: ['admin', 'kasir'] },
  { id: 'reports', label: 'Laporan', icon: FileText, roles: ['admin'] },
];

export default function Sidebar({ currentView, onViewChange, onLogout, role }: SidebarProps) {
  const filteredMenu = menuItems.filter(item => item.roles.includes(role));

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3 border-bottom border-slate-100 mb-2">
        <div className="bg-brand-600 p-2 rounded-xl text-white">
          <Store size={24} />
        </div>
        <div>
          <h1 className="font-bold text-slate-900 tracking-tight">WarungSmart</h1>
          <p className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">
            {role === 'admin' ? 'Pemilik Toko' : 'Petugas Kasir'}
          </p>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1 py-4">
        {filteredMenu.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",
              currentView === item.id 
                ? "bg-brand-50 text-brand-600 shadow-sm" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <item.icon size={20} className={cn(currentView === item.id ? "text-brand-600" : "text-slate-400")} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-2">
        <div className="px-4 py-3 mb-2 bg-slate-50 rounded-xl">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Akun Aktif</p>
          <p className="text-xs font-bold text-slate-700 truncate">{sessionStorage.getItem('ws_user') || 'User'}</p>
        </div>
        
        {role === 'admin' && (
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 text-sm font-medium group transition-colors">
            <Settings size={20} className="text-slate-400 group-hover:text-slate-600" />
            Pengaturan
          </button>
        )}
        
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-rose-600 hover:bg-rose-50 text-sm font-bold group transition-colors"
        >
          <LogOut size={20} className="text-rose-400 group-hover:text-rose-600" />
          Keluar
        </button>
      </div>
    </aside>
  );
}
