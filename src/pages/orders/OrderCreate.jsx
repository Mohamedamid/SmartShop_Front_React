import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clientService } from "../../services/clientService";
import { productService } from "../../services/productService";
import { commandeService } from "../../services/commandeService";
import { 
  ShoppingCart, Plus, Trash2, Save, User, Package, ArrowLeft 
} from "lucide-react";
import Swal from 'sweetalert2';

const OrderCreate = () => {
  const navigate = useNavigate();
  
  // Data Sources
  const [clients, setClients] = useState([]);
  const [products, setProducts] = useState([]);
  
  // Form State
  const [selectedClient, setSelectedClient] = useState("");
  const [cart, setCart] = useState([]); // [{ productId, nom, prix, quantite, total }]
  const [codePromo, setCodePromo] = useState("");
  
  // Item Selection State
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Fetch Clients & Products on Mount
  useEffect(() => {
    const loadData = async () => {
      try {
        // 1. Fetch Clients
        const clientsData = await clientService.getAll(0, 100);
        // Fix: Check List vs Page
        setClients(clientsData.content || (Array.isArray(clientsData) ? clientsData : []));

        // 2. Fetch Products
        const productsData = await productService.getAll(0, 100);
        
        console.log("📦 Produits reçus:", productsData); // <--- Chouf Console

        // Fix: Check List vs Page
        setProducts(productsData.content || (Array.isArray(productsData) ? productsData : []));

      } catch (error) {
        console.error("Erreur chargement:", error);
        Swal.fire({icon: 'error', title: 'Erreur', text: 'Impossible de charger les données'});
      }
    };
    loadData();
  }, []);

  // Add to Cart
  const handleAddToCart = () => {
    if (!selectedProduct || quantity < 1) return;

    const product = products.find(p => p.id === parseInt(selectedProduct));
    if (!product) return;

    if (product.stockDisponible < quantity) {
        Swal.fire({icon: 'warning', title: 'Stock insuffisant', text: `Seulement ${product.stockDisponible} en stock.`});
        return;
    }

    const existingItem = cart.find(item => item.productId === product.id);
    if (existingItem) {
        const newQty = existingItem.quantite + parseInt(quantity);
        if (newQty > product.stockDisponible) {
             Swal.fire({icon: 'warning', title: 'Stock insuffisant', text: 'Cumul dépasse le stock.'});
             return;
        }
        setCart(cart.map(item => item.productId === product.id ? { ...item, quantite: newQty, total: newQty * product.prixUnitaire } : item));
    } else {
        setCart([...cart, {
            productId: product.id,
            nom: product.nom,
            prix: product.prixUnitaire,
            quantite: parseInt(quantity),
            total: parseInt(quantity) * product.prixUnitaire
        }]);
    }
    
    // Reset selection
    setSelectedProduct("");
    setQuantity(1);
  };

  const handleRemoveFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const handleSubmit = async () => {
    if (!selectedClient) {
        Swal.fire({icon: 'error', title: 'Erreur', text: 'Veuillez sélectionner un client'});
        return;
    }
    if (cart.length === 0) {
        Swal.fire({icon: 'error', title: 'Erreur', text: 'Le panier est vide'});
        return;
    }

    try {
        const payload = {
            clientId: parseInt(selectedClient),
            items: cart.map(item => ({ productId: item.productId, quantite: item.quantite })),
            codePromo: codePromo || null
        };
        
        await commandeService.create(payload);
        
        Swal.fire({ icon: 'success', title: 'Succès', text: 'Commande créée !', background: '#0f172a', color: '#fff' });
        navigate('/orders');
    } catch (error) {
        const msg = error.response?.data?.message || "Erreur création";
        Swal.fire({ icon: 'error', title: 'Erreur', text: msg, background: '#0f172a', color: '#fff' });
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
        <button onClick={() => navigate('/orders')} className="flex items-center gap-2 text-slate-400 hover:text-white mb-4"><ArrowLeft size={20}/> Retour</button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT: FORMULAIRE */}
            <div className="lg:col-span-2 space-y-6">
                
                {/* 1. Choix Client */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><User className="text-orange-500"/> Client</h3>
                    <select className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-orange-500"
                        value={selectedClient} onChange={e => setSelectedClient(e.target.value)}>
                        <option value="">-- Sélectionner un client --</option>
                        {clients.map(c => (
                            <option key={c.id} value={c.id}>{c.prenom} {c.nom} ({c.email})</option>
                        ))}
                    </select>
                </div>

                {/* 2. Choix Produit */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Package className="text-blue-500"/> Ajouter des Produits</h3>
                    <div className="flex gap-4 items-end">
                        <div className="flex-1">
                            <label className="text-slate-400 text-xs mb-1 block">Produit</label>
                            <select className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-orange-500"
                                value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)}>
                                <option value="">-- Choisir --</option>
                                {products.map(p => (
                                    <option key={p.id} value={p.id} disabled={p.stockDisponible === 0}>
                                        {p.nom} - {p.prixUnitaire} DH (Stock: {p.stockDisponible})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="w-24">
                            <label className="text-slate-400 text-xs mb-1 block">Qté</label>
                            <input type="number" min="1" className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-orange-500"
                                value={quantity} onChange={e => setQuantity(e.target.value)} />
                        </div>
                        <button onClick={handleAddToCart} className="bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-xl"><Plus size={24}/></button>
                    </div>
                </div>

                {/* 3. Panier Table */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-950 text-slate-400 text-xs uppercase">
                            <tr>
                                <th className="p-4">Produit</th>
                                <th className="p-4 text-center">Qté</th>
                                <th className="p-4 text-right">Total Ligne</th>
                                <th className="p-4 w-10"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {cart.map((item, idx) => (
                                <tr key={idx}>
                                    <td className="p-4 text-white font-medium">{item.nom}</td>
                                    <td className="p-4 text-center text-slate-300">{item.quantite}</td>
                                    <td className="p-4 text-right text-emerald-400 font-bold">{item.total} DH</td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => handleRemoveFromCart(idx)} className="text-red-500 hover:text-red-400"><Trash2 size={18}/></button>
                                    </td>
                                </tr>
                            ))}
                             {cart.length === 0 && <tr><td colSpan="4" className="p-6 text-center text-slate-500">Panier vide</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* RIGHT: SUMMARY */}
            <div className="space-y-6">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl sticky top-6">
                    <h3 className="text-xl font-bold text-white mb-6">Résumé</h3>
                    
                    <div className="space-y-3 text-sm border-b border-slate-800 pb-4 mb-4">
                        <div className="flex justify-between text-slate-400">
                            <span>Sous-total estimé</span>
                            <span>{cartTotal} DH</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                            <span>TVA (20%)</span>
                            <span>{(cartTotal * 0.2).toFixed(2)} DH</span>
                        </div>
                        <div className="relative pt-2">
                             <input type="text" placeholder="Code Promo (ex: PROMO2025)" 
                                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white text-sm"
                                value={codePromo} onChange={e => setCodePromo(e.target.value)} />
                        </div>
                    </div>

                    <div className="flex justify-between items-center text-white text-xl font-bold mb-6">
                        <span>Total TTC</span>
                        <span className="text-emerald-400">{(cartTotal * 1.2).toFixed(2)} DH</span>
                    </div>

                    <button onClick={handleSubmit} className="w-full py-4 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-orange-900/20">
                        <Save size={20}/> Valider la commande
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default OrderCreate;