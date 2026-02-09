import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { commandeService } from "../../services/commandeService";
import { 
  ArrowLeft, CheckCircle, XCircle, DollarSign, Printer, CreditCard, Banknote, Plus // <-- Ajout de Plus
} from "lucide-react";
import Swal from 'sweetalert2';

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modal Paiement State
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [payAmount, setPayAmount] = useState("");
  const [payMethod, setPayMethod] = useState("ESPECE");

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const data = await commandeService.getById(id);
      setOrder(data);
      setPayAmount(data.montantRestant); // Prefill amount
    } catch (error) {
        Swal.fire({icon: 'error', title: 'Erreur', text: 'Impossible de charger la commande'});
        navigate('/orders');
    } finally {
      setLoading(false);
    }
  };

  const handleAddPayment = async (e) => {
    e.preventDefault();
    try {
        await commandeService.addPaiement({
            commandeId: order.id,
            montant: parseFloat(payAmount),
            typePaiement: payMethod,
            reference: `REF-${Date.now()}` // Génération auto simple
        });
        Swal.fire({ icon: 'success', title: 'Paiement ajouté', background: '#0f172a', color: '#fff', timer: 1500, showConfirmButton: false });
        setIsPayModalOpen(false);
        fetchOrder(); // Reload data
    } catch (error) {
        const msg = error.response?.data?.message || "Erreur paiement";
        Swal.fire({ icon: 'error', title: 'Erreur', text: msg, background: '#0f172a', color: '#fff' });
    }
  };

  const handleConfirm = async () => {
      try {
        await commandeService.confirm(order.id);
        Swal.fire({ icon: 'success', title: 'Commande Confirmée !', background: '#0f172a', color: '#fff' });
        fetchOrder();
      } catch (error) {
        const msg = error.response?.data?.message || "Erreur";
        Swal.fire({ icon: 'error', title: 'Erreur', text: msg, background: '#0f172a', color: '#fff' });
      }
  };

  const handleCancel = async () => {
    const res = await Swal.fire({
        title: 'Annuler la commande ?', text: "Le stock sera restitué.", icon: 'warning',
        showCancelButton: true, confirmButtonColor: '#d33', cancelButtonColor: '#3085d6', background: '#0f172a', color: '#fff'
    });
    if (res.isConfirmed) {
        try {
            await commandeService.cancel(order.id);
            Swal.fire({ icon: 'success', title: 'Annulée', background: '#0f172a', color: '#fff' });
            fetchOrder();
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Erreur', text: error.response?.data?.message, background: '#0f172a', color: '#fff' });
        }
    }
  };

  if (loading || !order) return <div className="text-center p-10 text-white">Chargement...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
        
        {/* HEADER & ACTIONS */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-4">
                <button onClick={() => navigate('/orders')} className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white"><ArrowLeft size={20}/></button>
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        Commande #{order.id}
                        <span className={`text-xs px-2 py-1 rounded-full border ${
                            order.status === 'CONFIRMED' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 
                            order.status === 'PENDING' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 
                            'bg-red-500/10 border-red-500/20 text-red-400'
                        }`}>{order.status}</span>
                    </h2>
                    <p className="text-slate-400 text-sm">{new Date(order.date).toLocaleString()} • Client: {order.nomClient}</p>
                </div>
            </div>

            <div className="flex gap-2">
                {order.status === 'PENDING' && (
                    <>
                        <button onClick={handleCancel} className="px-4 py-2 bg-slate-800 hover:bg-red-900/30 text-red-400 border border-transparent hover:border-red-500/50 rounded-lg font-medium transition-all">Annuler</button>
                        {order.montantRestant === 0 && (
                             <button onClick={handleConfirm} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-emerald-900/20">
                                <CheckCircle size={18}/> Confirmer
                            </button>
                        )}
                    </>
                )}
                <button className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 flex items-center gap-2"><Printer size={18}/> Imprimer</button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* COLUMN 1: ITEMS */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                    <div className="p-4 border-b border-slate-800 bg-slate-950/50 font-bold text-white">Articles</div>
                    <table className="w-full text-left">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-950/30">
                            <tr><th className="p-4">Produit</th><th className="p-4 text-center">Qté</th><th className="p-4 text-right">Prix U.</th><th className="p-4 text-right">Total</th></tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {order.items.map((item, idx) => (
                                <tr key={idx}>
                                    <td className="p-4 text-white font-medium">{item.nomProduit}</td>
                                    <td className="p-4 text-center text-slate-300">{item.quantite}</td>
                                    <td className="p-4 text-right text-slate-400">{item.prixUnitaire}</td>
                                    <td className="p-4 text-right text-white font-bold">{item.totalLigne} DH</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* PAIEMENTS */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                     <div className="p-4 border-b border-slate-800 bg-slate-950/50 flex justify-between items-center">
                        <span className="font-bold text-white">Paiements</span>
                        {order.status !== 'CANCELED' && order.montantRestant > 0 && (
                            <button onClick={() => setIsPayModalOpen(true)} className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg flex items-center gap-1">
                                <Plus size={14}/> Ajouter Paiement
                            </button>
                        )}
                    </div>
                    {order.paiements.length === 0 ? (
                        <div className="p-6 text-center text-slate-500 text-sm">Aucun paiement enregistré.</div>
                    ) : (
                        <table className="w-full text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-950/30">
                                <tr><th className="p-4">Date</th><th className="p-4">Type</th><th className="p-4 text-right">Montant</th></tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {order.paiements.map((p) => (
                                    <tr key={p.id}>
                                        <td className="p-4 text-slate-400 text-sm">{new Date(p.datePaiement).toLocaleDateString()}</td>
                                        <td className="p-4 text-slate-300 text-sm font-medium">{p.typePaiement}</td>
                                        <td className="p-4 text-right text-emerald-400 font-bold">{p.montant} DH</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* COLUMN 2: FINANCIALS */}
            <div className="space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Résumé Financier</h3>
                    <div className="space-y-3 text-sm pb-4 border-b border-slate-800">
                        <div className="flex justify-between text-slate-400"><span>Sous-total</span><span>{order.sousTotal} DH</span></div>
                        <div className="flex justify-between text-emerald-500"><span>Remise</span><span>- {order.remise} DH</span></div>
                        <div className="flex justify-between text-slate-400"><span>TVA (20%)</span><span>{order.tva} DH</span></div>
                    </div>
                    <div className="flex justify-between items-center text-xl font-bold text-white mt-4">
                        <span>Total TTC</span>
                        <span>{order.total} DH</span>
                    </div>
                    
                    <div className={`mt-6 p-4 rounded-xl border ${order.montantRestant > 0 ? 'bg-red-500/10 border-red-500/20' : 'bg-emerald-500/10 border-emerald-500/20'}`}>
                        <p className="text-xs uppercase tracking-wider font-bold mb-1 opacity-70 text-slate-300">Reste à payer</p>
                        <p className={`text-2xl font-bold ${order.montantRestant > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                            {order.montantRestant} DH
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* MODAL PAIEMENT */}
        {isPayModalOpen && (
             <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl p-6 shadow-2xl animate-in zoom-in-95">
                    <h3 className="text-xl font-bold text-white mb-6">Encaisser un paiement</h3>
                    <form onSubmit={handleAddPayment} className="space-y-4">
                        <div>
                            <label className="text-slate-400 text-xs mb-1 block">Montant (Max: {order.montantRestant} DH)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-3 text-slate-500" size={16}/>
                                <input type="number" step="0.01" max={order.montantRestant} required
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 p-3 text-white outline-none focus:border-blue-500"
                                    value={payAmount} onChange={e => setPayAmount(e.target.value)} />
                            </div>
                        </div>
                        <div>
                            <label className="text-slate-400 text-xs mb-1 block">Moyen de Paiement</label>
                            <div className="grid grid-cols-3 gap-2">
                                {['ESPECE', 'CHEQUE', 'VIREMENT'].map(m => (
                                    <button type="button" key={m} onClick={() => setPayMethod(m)}
                                        className={`p-2 rounded-lg text-xs font-bold border transition-all ${payMethod === m ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-950 border-slate-700 text-slate-400 hover:bg-slate-800'}`}>
                                        {m}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="flex gap-3 pt-4">
                            <button type="button" onClick={() => setIsPayModalOpen(false)} className="flex-1 p-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700">Annuler</button>
                            <button type="submit" className="flex-1 p-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500">Encaisser</button>
                        </div>
                    </form>
                </div>
             </div>
        )}
    </div>
  );
};

export default OrderDetails;