import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import POS from './components/POS';
import Inventory from './components/Inventory';
import Customers from './components/Customers';
import Reports from './components/Reports';
import Login from './components/Login';
import { 
  ViewType, 
  Product, 
  Customer, 
  Transaction, 
  TransactionItem,
  UserRole
} from './types';
import { INITIAL_PRODUCTS, INITIAL_CUSTOMERS } from './constants';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('ws_auth') === 'true';
  });
  const [userRole, setUserRole] = useState<UserRole | null>(() => {
    return sessionStorage.getItem('ws_role') as UserRole | null;
  });
  
  // State Initialization from LocalStorage or Constants
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('ws_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('ws_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('ws_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync with LocalStorage
  useEffect(() => localStorage.setItem('ws_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('ws_customers', JSON.stringify(customers)), [customers]);
  useEffect(() => localStorage.setItem('ws_transactions', JSON.stringify(transactions)), [transactions]);

  // Actions
  const handleAddProduct = (newP: Partial<Product>) => {
    const product: Product = {
      id: Math.random().toString(36).substr(2, 9),
      name: newP.name || '',
      category: newP.category || 'Lainnya',
      price: newP.price || 0,
      cost: newP.cost || 0,
      stock: newP.stock || 0,
      minStock: newP.minStock || 5,
      unit: newP.unit || 'pcs'
    };
    setProducts([...products, product]);
  };

  const handleUpdateStock = (id: string, delta: number) => {
    setProducts(products.map(p => p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p));
  };

  const handleAddCustomer = (newC: Partial<Customer>) => {
    const customer: Customer = {
      id: 'c-' + Math.random().toString(36).substr(2, 5),
      name: newC.name || '',
      phone: newC.phone || '',
      points: 0,
      debt: 0,
    };
    setCustomers([...customers, customer]);
  };

  const handleSettleDebt = (id: string, amount: number) => {
    setCustomers(customers.map(c => c.id === id ? { ...c, debt: Math.max(0, c.debt - amount) } : c));
  };

  const handleLogin = (user: string, role: UserRole) => {
    setIsAuthenticated(true);
    setUserRole(role);
    sessionStorage.setItem('ws_auth', 'true');
    sessionStorage.setItem('ws_user', user);
    sessionStorage.setItem('ws_role', role);
    
    // Redirect cashier to POS by default
    if (role === 'kasir') {
      setCurrentView('pos');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    sessionStorage.removeItem('ws_auth');
    sessionStorage.removeItem('ws_user');
    sessionStorage.removeItem('ws_role');
  };

  const handleCompleteTransaction = (items: TransactionItem[], paymentMethod: 'cash' | 'debt' | 'qris' = 'cash', customerId?: string): Transaction => {
    const total = items.reduce((sum, i) => sum + i.total, 0);
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      items,
      total,
      paymentMethod,
      customerId,
      status: 'completed'
    };

    setTransactions([newTransaction, ...transactions]);

    // Update Product Stock
    setProducts(currentProducts => {
      const updated = [...currentProducts];
      items.forEach(item => {
        const idx = updated.findIndex(p => p.id === item.productId);
        if (idx !== -1) {
          updated[idx] = { ...updated[idx], stock: Math.max(0, updated[idx].stock - item.quantity) };
        }
      });
      return updated;
    });

    // Update Customer points/debt
    if (customerId) {
      setCustomers(currentCustomers => 
        currentCustomers.map(c => {
          if (c.id === customerId) {
            return {
              ...c,
              points: c.points + Math.floor(total / 1000), // 1 point per 1000 IDR
              debt: paymentMethod === 'debt' ? c.debt + total : c.debt,
              lastVisit: new Date().toISOString().split('T')[0]
            };
          }
          return c;
        })
      );
    }

    return newTransaction;
  };

  // Mock sales data for the chart
  const salesData = [
    { name: 'Sen', sales: 400000 },
    { name: 'Sel', sales: 300000 },
    { name: 'Rab', sales: 500000 },
    { name: 'Kam', sales: 450000 },
    { name: 'Jum', sales: 700000 },
    { name: 'Sab', sales: 1200000 },
    { name: 'Min', sales: 900000 },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard products={products} customers={customers} salesData={salesData} />;
      case 'pos':
        return <POS products={products} customers={customers} onCompleteTransaction={handleCompleteTransaction} />;
      case 'inventory':
        return <Inventory products={products} onAddProduct={handleAddProduct} onUpdateStock={handleUpdateStock} role={userRole || 'kasir'} />;
      case 'customers':
        return <Customers customers={customers} onAddCustomer={handleAddCustomer} onSettleDebt={handleSettleDebt} />;
      case 'reports':
        return <Reports transactions={transactions} />;
      default:
        return <Dashboard products={products} customers={customers} salesData={salesData} />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        onLogout={handleLogout} 
        role={userRole || 'kasir'} 
      />
      <main className="flex-1 ml-64 p-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
}
