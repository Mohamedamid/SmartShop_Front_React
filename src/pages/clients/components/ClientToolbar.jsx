import { Search, Plus } from "lucide-react";

const ClientToolbar = ({ searchTerm, onSearchChange, onAddClick }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-slate-900/50 p-4 rounded-2xl border border-slate-800 shadow-sm">
      {/* Barre de recherche (prend toute la place disponible) */}
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-500" />
        </div>
        <input
          type="text"
          placeholder="Rechercher par nom, email..."
          className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-xl pl-12 p-3 focus:ring-2 focus:ring-orange-500 outline-none transition-all placeholder-slate-600 shadow-inner"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Bouton Ajouter (Juste à côté sur PC, en bas sur Mobile) */}
      <button
        onClick={onAddClick}
        className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 font-bold shadow-lg shadow-orange-900/20 transition-all active:scale-95 whitespace-nowrap"
      >
        <Plus size={20} /> <span className="hidden sm:inline">Nouveau Client</span><span className="sm:hidden">Ajouter</span>
      </button>
    </div>
  );
};

export default ClientToolbar;