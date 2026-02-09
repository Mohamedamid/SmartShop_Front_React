import { ShoppingBag, CheckCircle, Clock } from "lucide-react";

const ClientStatsGrid = ({ client }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Carte 1 : Commandes Totales */}
      <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex items-center gap-4 hover:bg-slate-900/80 transition-colors">
        <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
          <ShoppingBag size={24} />
        </div>
        <div>
          <p className="text-slate-400 text-sm">Commandes Totales</p>
          <p className="text-2xl font-bold text-white">{client.totalCommande || 0}</p>
        </div>
      </div>

      {/* Carte 2 : Tier / Fidélité (Ou Confirmées si tu préfères) */}
      <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex items-center gap-4 hover:bg-slate-900/80 transition-colors">
        <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
          <CheckCircle size={24} />
        </div>
        <div>
          <p className="text-slate-400 text-sm">Niveau Fidélité</p>
          <p className="text-2xl font-bold text-white">{client.tier || "BASIC"}</p>
        </div>
      </div>

      {/* Carte 3 : Dernière Activité */}
      <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex items-center gap-4 hover:bg-slate-900/80 transition-colors">
        <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
          <Clock size={24} />
        </div>
        <div>
          <p className="text-slate-400 text-sm">Dernière commande</p>
          <p className="text-lg font-bold text-white">
            {client.lastOrderDate
              ? new Date(client.lastOrderDate).toLocaleDateString()
              : "Jamais"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ClientStatsGrid;