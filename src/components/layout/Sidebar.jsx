import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingCart, 
  LogOut, 
  X 
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { logout, user } = useAuth();

  const navItems = [
    { path: '/', label: 'Tableau de bord', icon: LayoutDashboard },
    { path: '/products', label: 'Produits', icon: Package },
    { path: '/clients', label: 'Clients', icon: Users },
    { path: '/orders', label: 'Commandes', icon: ShoppingCart },
  ];

  return (
    <>
      {/* OVERLAY MOBILE */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={toggleSidebar}
        />
      )}

      {/* SIDEBAR */}
      <aside 
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-slate-900 border-r border-slate-800 transition-transform duration-300 ease-in-out flex flex-col
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          lg:translate-x-0 lg:static shadow-2xl lg:shadow-none`}
      >
        
        {/* Header */}
        <div className="h-16 min-h-[64px] flex items-center justify-between px-6 border-b border-slate-800">
          <div className="flex items-center">
            <ShoppingCart className="text-orange-500 h-7 w-7 mr-3" />
            <h1 className="text-xl font-bold text-white tracking-wide">
              Smart<span className="text-orange-500">Shop</span>
            </h1>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Navigation (Scrollable DAKHEL Sidebar ila kan menu twil) */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => isOpen && toggleSidebar()}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500/10 to-amber-500/10 text-orange-500 border border-orange-500/20'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon 
                    size={20} 
                    className={`mr-3 transition-colors ${isActive ? 'text-orange-500' : 'text-slate-500 group-hover:text-white'}`} 
                  />
                  <span className="font-medium">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User Profile (Fixe f l-afl) */}
        <div className="p-4 border-t border-slate-800 mt-auto">
          <div className="bg-slate-800/50 rounded-xl p-3 flex items-center justify-between border border-slate-700">
            <div className="flex items-center overflow-hidden">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold shadow-lg text-sm shrink-0">
                {user?.username?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="ml-3 hidden sm:block overflow-hidden">
                <p className="text-sm font-bold text-white truncate max-w-[80px]">
                  {user?.username}
                </p>
                <p className="text-[10px] text-slate-400 uppercase">Admin</p>
              </div>
            </div>
            <button 
              onClick={logout}
              className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;