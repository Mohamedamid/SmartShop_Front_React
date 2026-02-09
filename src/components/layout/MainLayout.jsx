import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Menu, ShoppingCart } from 'lucide-react';

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    // PARENT: h-screen (Tol dyal ecran fix) + overflow-hidden (Mmnou3 scroll 3la l-page kamla)
    <div className="h-screen bg-slate-950 text-slate-200 font-sans flex overflow-hidden">
      
      {/* Sidebar Fixe */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
      />

      {/* CONTENT WRAPPER: Flex column bash header ybqa lfouq */}
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 relative">
        
        {/* MOBILE HEADER (Sticky top) */}
        <header className="lg:hidden bg-slate-900 border-b border-slate-800 h-16 flex items-center justify-between px-4 sticky top-0 z-30 shadow-md shrink-0">
          <div className="flex items-center">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -ml-2 text-slate-400 hover:text-white rounded-lg active:bg-slate-800"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center ml-3">
              <ShoppingCart className="text-orange-500 h-6 w-6 mr-2" />
              <span className="font-bold text-lg text-white">SmartShop</span>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT: Hada howa li khasso y-scrolli bouhdou */}
        {/* overflow-y-auto: Scroll amoudi ghir hna */}
        {/* h-full: Ychad li bqa mn tol */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto"> {/* Container bash mayfoutch l-9yas */}
             <Outlet /> 
          </div>
        </main>

      </div>
    </div>
  );
};

export default MainLayout;