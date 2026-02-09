import { Mail, Phone, Eye, Edit, Trash2, Loader2, Search, User, Trophy, ShoppingBag, DollarSign } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ClientTable = ({ clients, loading, onEdit, onDelete }) => {
  const navigate = useNavigate();

  // Helper pour le badge de fidélité
  const getFidelityBadge = (totalSpent) => {
    if (totalSpent > 15000) return <span className="px-2 py-1 rounded-full text-xs font-bold bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 flex items-center gap-1 w-fit"><Trophy size={10} /> Platinum</span>;
    if (totalSpent > 5000) return <span className="px-2 py-1 rounded-full text-xs font-bold bg-slate-400/10 text-slate-300 border border-slate-400/20 flex items-center gap-1 w-fit"><Trophy size={10} /> Gold</span>;
    if (totalSpent > 1000) return <span className="px-2 py-1 rounded-full text-xs font-bold bg-slate-400/10 text-slate-300 border border-slate-400/20 flex items-center gap-1 w-fit"><Trophy size={10} /> Silver</span>;
    return <span className="px-2 py-1 rounded-full text-xs font-bold bg-orange-500/10 text-orange-500 border border-orange-500/20 flex items-center gap-1 w-fit"><User size={10} /> Basic</span>;
  };

  // --- LOADING STATE ---
  if (loading) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl min-h-[400px] flex flex-col items-center justify-center text-slate-500 gap-4 py-20">
        <Loader2 className="animate-spin text-orange-500 h-10 w-10" />
        <p>Chargement des clients...</p>
      </div>
    );
  }

  // --- EMPTY STATE ---
  if (clients.length === 0) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl min-h-[400px] flex flex-col items-center justify-center text-slate-500 py-20">
        <div className="bg-slate-800/50 p-4 rounded-full mb-4">
          <Search className="h-8 w-8 opacity-50" />
        </div>
        <p className="text-lg font-medium">Aucun client trouvé</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden shadow-xl relative">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      {/* --- VUE MOBILE (CARDS) --- */}
      <div className="block md:hidden">
        <div className="divide-y divide-slate-800">
          {clients.map((c) => (
            <div key={c.id} className="p-4 flex flex-col gap-3">
              
              {/* Header: Nom + Actions */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                    {/* Avatar Initials */}
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-orange-500 font-bold text-sm border border-slate-700">
                        {c.prenom.charAt(0)}{c.nom.charAt(0)}
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-base leading-tight">{c.prenom} {c.nom}</h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                            <Mail size={10}/> {c.email}
                        </p>
                    </div>
                </div>
                
                {/* Actions */}
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => navigate(`/clients/${c.id}`)} className="p-1.5 bg-slate-800 text-slate-300 rounded-lg active:scale-95">
                    <Eye size={16} />
                  </button>
                  <button onClick={() => onEdit(c)} className="p-1.5 bg-slate-800 text-blue-400 rounded-lg active:scale-95">
                    <Edit size={16} />
                  </button>
                  <button onClick={() => onDelete(c.id)} className="p-1.5 bg-slate-800 text-red-400 rounded-lg active:scale-95">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Info Grid Mobile */}
              <div className="grid grid-cols-2 gap-2 mt-1">
                {/* Fidelity & Phone */}
                <div className="space-y-2">
                    <div>{getFidelityBadge(c.totalSoldCommande || 0)}</div>
                    <div className="text-xs text-slate-400 flex items-center gap-1">
                        <Phone size={10} /> {c.telephone || "N/A"}
                    </div>
                </div>

                {/* Stats Financiaires */}
                <div className="bg-slate-950/50 p-2 rounded-lg border border-slate-800/50 flex flex-col justify-center items-end">
                    <div className="text-emerald-400 font-bold font-mono text-sm">
                        {new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" }).format(c.totalSoldCommande || 0)}
                    </div>
                    <div className="text-[10px] text-slate-500 flex items-center gap-1">
                        <ShoppingBag size={10}/> {c.totalCommande || 0} commandes
                    </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* --- VUE DESKTOP (TABLEAU) --- */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-950/80 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800/80">
              <th className="p-5 font-semibold pl-8">Client</th>
              <th className="p-5 font-semibold">Contact</th>
              <th className="p-5 font-semibold text-center">Fidélité</th>
              <th className="p-5 font-semibold text-center">Commandes</th>
              <th className="p-5 font-semibold text-center">Dépenses</th>
              <th className="p-5 font-semibold text-center pr-8">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {clients.map((c) => (
              <tr key={c.id} className="hover:bg-slate-800/40 transition-colors group">
                <td className="p-5 pl-8">
                  <div className="font-bold text-white text-base group-hover:text-orange-400 transition-colors">
                    {c.prenom} {c.nom}
                  </div>
                  <div className="text-xs text-slate-500">
                    Inscrit: {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : "-"}
                  </div>
                </td>
                <td className="p-5">
                  <div className="flex items-center gap-2 text-slate-300 text-sm">
                    <Mail size={14} className="text-orange-500/70" /> {c.email}
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs mt-1">
                    <Phone size={14} /> {c.telephone || "N/A"}
                  </div>
                </td>
                <td className="p-5 text-center flex justify-center">
                    {getFidelityBadge(c.totalSoldCommande || 0)}
                </td>
                <td className="p-5 text-center font-mono text-slate-300">
                    {c.totalCommande || 0}
                </td>
                <td className="p-5 text-center">
                    <div className="font-mono text-emerald-400 font-bold bg-emerald-500/5 px-3 py-1 rounded-lg inline-block border border-emerald-500/10">
                        {new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" }).format(c.totalSoldCommande || 0)}
                    </div>
                </td>
                <td className="p-5 text-center pr-8">
                  <div className="flex justify-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => navigate(`/clients/${c.id}`)} className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors" title="Détails">
                      <Eye size={18} />
                    </button>
                    <button onClick={() => onEdit(c)} className="p-2 bg-slate-800 hover:bg-blue-500/20 hover:text-blue-400 text-slate-400 rounded-lg transition-colors" title="Modifier">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => onDelete(c.id)} className="p-2 bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-400 rounded-lg transition-colors" title="Supprimer">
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

export default ClientTable;