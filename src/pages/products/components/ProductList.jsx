import { Edit, Trash2, Search, Loader2, Box, Tag } from "lucide-react";

const ProductList = ({ products, loading, onEdit, onDelete }) => {
  
  // Loading State
  if (loading) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl min-h-[400px] flex flex-col items-center justify-center text-slate-500 gap-4 py-20">
        <Loader2 className="animate-spin text-orange-500 h-10 w-10" />
        <p>Chargement du catalogue...</p>
      </div>
    );
  }

  // Empty State
  if (products.length === 0) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl min-h-[400px] flex flex-col items-center justify-center text-slate-500 py-20">
        <div className="bg-slate-800/50 p-4 rounded-full mb-4">
          <Search className="h-8 w-8 opacity-50" />
        </div>
        <p className="text-lg font-medium">Aucun produit trouvé</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden shadow-xl relative">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      {/* --- VUE MOBILE (CARDS) --- */}
      <div className="block md:hidden">
        <div className="divide-y divide-slate-800">
          {products.map((p) => (
            <div key={p.id} className="p-4 flex flex-col gap-3"> {/* Padding nqasto l p-4 */}
              
              {/* Header Card: Nom + Actions */}
              <div className="flex justify-between items-start">
                <div className="pr-2">
                  <h3 className="font-bold text-white text-base leading-tight">{p.nom}</h3> {/* text-base */}
                  <span className="text-[10px] text-slate-500 font-mono">REF: #{p.id}</span>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button 
                    onClick={() => onEdit(p)} 
                    className="p-1.5 bg-slate-800 text-blue-400 rounded-lg active:scale-95 transition-transform"
                  >
                    <Edit size={16} />
                  </button>
                  <button 
                    onClick={() => onDelete(p.id)} 
                    className="p-1.5 bg-slate-800 text-red-400 rounded-lg active:scale-95 transition-transform"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Details Grid (Compact) */}
              <div className="grid grid-cols-2 gap-2">
                {/* Prix */}
                <div className="bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/50 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase tracking-wider mb-0.5">
                    <Tag size={10} /> Prix
                  </div>
                  {/* ✅ HNA FIN NQAST SIZE: text-sm blast text-lg */}
                  <div className="font-mono text-emerald-400 font-bold text-sm">
                    {new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" }).format(p.prixUnitaire)}
                  </div>
                </div>

                {/* Stock */}
                <div className="bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/50 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[10px] uppercase tracking-wider mb-0.5">
                    <Box size={10} /> Stock
                  </div>
                  {/* ✅ HNA FIN NQAST SIZE: text-sm */}
                  <div className={`font-bold text-sm flex items-center gap-2 ${p.stockDisponible === 0 ? 'text-red-400' : 'text-white'}`}>
                    {p.stockDisponible}
                    <span className={`w-1.5 h-1.5 rounded-full ${p.stockDisponible > 0 ? 'bg-blue-500' : 'bg-red-500 animate-pulse'}`}></span>
                  </div>
                </div>
              </div>

              {/* Progress Bar (Visual Stock) */}
              {p.stockDisponible < 10 && (
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mt-1">
                   <div 
                      className={`h-full rounded-full ${p.stockDisponible < 5 ? 'bg-red-500' : 'bg-blue-500'}`} 
                      style={{ width: `${Math.min(p.stockDisponible * 10, 100)}%` }} // *10 bash yban chwiya 3amer
                   ></div>
                </div>
              )}

            </div>
          ))}
        </div>
      </div>

      {/* --- VUE DESKTOP (TABLEAU) --- */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-950/80 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800/80">
              <th className="p-5 font-semibold text-left pl-8">Produit</th>
              <th className="p-5 font-semibold text-center">Prix Unitaire</th>
              <th className="p-5 font-semibold text-center">État du Stock</th>
              <th className="p-5 font-semibold text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-slate-800/40 transition-colors group">
                <td className="p-5 pl-8">
                  <div className="font-bold text-white text-base">{p.nom}</div>
                  <div className="text-xs text-slate-500">ID: #{p.id}</div>
                </td>

                <td className="p-5 text-center">
                  <div className="font-mono text-emerald-400 font-bold bg-emerald-500/5 px-3 py-1 rounded-lg inline-block border border-emerald-500/10">
                    {new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" }).format(p.prixUnitaire)}
                  </div>
                </td>

                <td className="p-5 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${p.stockDisponible > 0 ? 'bg-blue-500' : 'bg-red-500 animate-pulse'}`}></div>
                    <span className={`text-sm font-medium ${p.stockDisponible === 0 ? 'text-red-400' : 'text-slate-300'}`}>
                      {p.stockDisponible} unités
                    </span>
                  </div>
                  <div className="w-24 h-1 bg-slate-800 rounded-full mt-2 overflow-hidden mx-auto">
                    <div className={`h-full rounded-full ${p.stockDisponible < 5 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(p.stockDisponible, 100)}%` }}></div>
                  </div>
                </td>

                <td className="p-5 text-center">
                  <div className="flex justify-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => onEdit(p)} className="p-2.5 bg-slate-800 hover:bg-blue-500/20 hover:text-blue-400 rounded-xl text-slate-400 transition-all active:scale-95" title="Modifier">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => onDelete(p.id)} className="p-2.5 bg-slate-800 hover:bg-red-500/20 hover:text-red-400 rounded-xl text-slate-400 transition-all active:scale-95" title="Supprimer">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;