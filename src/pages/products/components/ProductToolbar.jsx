import { Search, Plus } from "lucide-react";

const ProductToolbar = ({ searchTerm, onSearchChange, onAddClick }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Search Input */}
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-500" />
        </div>
        <input
          type="text"
          placeholder="Rechercher un produit par nom..."
          className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent block pl-12 p-4 transition-all shadow-sm placeholder-slate-600"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Add Button */}
      <button
        onClick={onAddClick}
        className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-all font-bold shadow-lg shadow-orange-900/20 active:scale-95 shrink-0"
      >
        <Plus size={20} />
        <span className="hidden sm:inline">Nouveau Produit</span>
        <span className="sm:hidden">Ajouter</span>
      </button>
    </div>
  );
};

export default ProductToolbar;