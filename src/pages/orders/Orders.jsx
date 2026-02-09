import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { commandeService } from "../../services/commandeService";
import { 
  ShoppingCart, Plus, Search, Eye, Loader2, Calendar, 
  User, CheckCircle, XCircle, Clock, AlertCircle
} from "lucide-react";

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await commandeService.getAll();
      setOrders(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter(o => 
    o.nomClient?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.id.toString().includes(searchTerm)
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "CONFIRMED": return <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><CheckCircle size={12}/> Confirmée</span>;
      case "PENDING": return <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20"><Clock size={12}/> En Attente</span>;
      case "CANCELED": return <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20"><XCircle size={12}/> Annulée</span>;
      case "REJECTED": return <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-slate-500/10 text-slate-400 border border-slate-500/20"><AlertCircle size={12}/> Rejetée</span>;
      default: return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-2">
                <ShoppingCart className="text-orange-500" size={32} /> Commandes
            </h2>
            <p className="text-slate-400 mt-1">Suivi des ventes et paiements</p>
        </div>
        <button onClick={() => navigate('/orders/new')} className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-orange-900/20 transition-all">
            <Plus size={20} /> Nouvelle Commande
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Search className="h-5 w-5 text-slate-500" /></div>
        <input type="text" placeholder="Rechercher par client ou N° commande..." className="w-full bg-slate-900 border border-slate-800 text-slate-200 rounded-xl pl-12 p-4 focus:ring-2 focus:ring-orange-500 outline-none"
          value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden shadow-xl min-h-[400px]">
        {loading ? (
           <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin text-orange-500 h-10 w-10"/></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/80 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800/80">
                  <th className="p-5">Référence</th>
                  <th className="p-5">Client</th>
                  <th className="p-5">Date</th>
                  <th className="p-5 text-center">Statut</th>
                  <th className="p-5 text-right">Total</th>
                  <th className="p-5 text-right">Reste à Payer</th>
                  <th className="p-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-5 font-mono text-white font-bold">#{o.id}</td>
                    <td className="p-5">
                        <div className="flex items-center gap-2 text-slate-300"><User size={14} className="text-orange-500" /> {o.nomClient}</div>
                    </td>
                    <td className="p-5 text-slate-400 text-sm">
                        <div className="flex items-center gap-2"><Calendar size={14}/> {new Date(o.date).toLocaleDateString()}</div>
                    </td>
                    <td className="p-5 text-center">{getStatusBadge(o.status)}</td>
                    <td className="p-5 text-right font-bold text-white">
                        {new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" }).format(o.total)}
                    </td>
                    <td className="p-5 text-right">
                        {o.montantRestant > 0 ? (
                            <span className="text-red-400 font-bold">{new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" }).format(o.montantRestant)}</span>
                        ) : (
                            <span className="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded-full">Payé</span>
                        )}
                    </td>
                    <td className="p-5 text-right">
                        <button onClick={() => navigate(`/orders/${o.id}`)} className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"><Eye size={18} /></button>
                    </td>
                  </tr>
                ))}
                {filteredOrders.length === 0 && (
                    <tr><td colSpan="7" className="p-10 text-center text-slate-500">Aucune commande trouvée.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;