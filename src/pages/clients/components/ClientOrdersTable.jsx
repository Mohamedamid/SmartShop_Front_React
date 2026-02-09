import { Package, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ClientOrdersTable = ({ orders = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950/30">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Package className="text-slate-400" /> Historique des Commandes
        </h3>
        <span className="text-xs font-medium bg-slate-800 text-slate-300 px-2 py-1 rounded-full">
          {orders.length} commandes
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="p-10 text-center text-slate-500">
          Aucune commande trouvée pour ce client.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-950/50 text-slate-400 text-xs uppercase">
              <tr>
                <th className="p-4">Référence</th>
                <th className="p-4">Date</th>
                <th className="p-4">Statut</th>
                <th className="p-4 text-right">Montant</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="p-4 text-white font-mono font-bold">#{order.id}</td>
                  <td className="p-4 text-slate-300">
                    {new Date(order.date).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold ${
                        order.status === "CONFIRMED"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : order.status === "PENDING"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-red-500/10 text-red-400 border border-red-500/20"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 text-right text-white font-bold">
                    {new Intl.NumberFormat("fr-MA", {
                      style: "currency",
                      currency: "MAD",
                    }).format(order.total)}
                  </td>
                  <td className="p-4 text-right">
                    <button 
                        onClick={() => navigate(`/orders/${order.id}`)}
                        className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center justify-end gap-1"
                    >
                        <Eye size={16} /> Voir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ClientOrdersTable;