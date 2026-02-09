// import { useEffect, useState } from "react";
// import { productService } from "../../services/productService";
// import { 
//   Plus, 
//   Search, 
//   Edit, 
//   Trash2, 
//   Package, 
//   X,
//   Loader2,
//   Box,
//   DollarSign,
//   ChevronLeft,
//   ChevronRight
// } from "lucide-react";
// import Swal from 'sweetalert2';

// // --- CONFIG SWEETALERT (TOAST STYLE) ---
// const Toast = Swal.mixin({
//   toast: true,
//   position: 'top-end',
//   showConfirmButton: false,
//   timer: 3000,
//   timerProgressBar: true,
//   background: '#1e293b',
//   color: '#fff',
//   didOpen: (toast) => {
//     toast.addEventListener('mouseenter', Swal.stopTimer)
//     toast.addEventListener('mouseleave', Swal.resumeTimer)
//   }
// });

// const Products = () => {
//   // --- STATES ---
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
  
//   // PAGINATION STATES
//   const [currentPage, setCurrentPage] = useState(0);
//   const [totalPages, setTotalPages] = useState(0);
//   const [pageSize, setPageSize] = useState(5);
//   const [totalElements, setTotalElements] = useState(0);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [editingProduct, setEditingProduct] = useState(null);

//   const [formData, setFormData] = useState({ nom: "", prixUnitaire: "", stockDisponible: "" });

//   const totalStock = products.reduce((acc, p) => acc + p.stockDisponible, 0);
//   const totalValue = products.reduce((acc, p) => acc + (p.stockDisponible * p.prixUnitaire), 0);

//   // --- FETCH DATA ---
//   const fetchProducts = async (page = 0) => {
//     try {
//       setLoading(true);
//       const data = await productService.getAll(page, pageSize);
      
//       // FIX EMPTY PAGE BUG
//       if (data.content.length === 0 && page > 0 && data.totalElements > 0) {
//           setCurrentPage(prev => prev - 1);
//           return; 
//       }

//       setProducts(data.content || []);
//       setTotalPages(data.totalPages);
//       setTotalElements(data.totalElements);
//       setCurrentPage(data.number);

//     } catch (error) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Erreur',
//         text: 'Impossible de charger les produits',
//         background: '#0f172a',
//         color: '#fff'
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProducts(currentPage);
//   }, [currentPage, pageSize]);

//   useEffect(() => {
//     const filtered = products.filter(p => 
//       p.nom.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     setFilteredProducts(filtered);
//   }, [searchTerm, products]);

//   const handlePrevPage = () => {
//     if (currentPage > 0) setCurrentPage(prev => prev - 1);
//   };

//   const handleNextPage = () => {
//     if (currentPage < totalPages - 1) setCurrentPage(prev => prev + 1);
//   };

//   const handleOpenAdd = () => {
//     setEditingProduct(null);
//     setFormData({ nom: "", prixUnitaire: "", stockDisponible: "" });
//     setIsModalOpen(true);
//   };

//   const handleOpenEdit = (product) => {
//     setEditingProduct(product);
//     setFormData({
//       nom: product.nom,
//       prixUnitaire: product.prixUnitaire,
//       stockDisponible: product.stockDisponible
//     });
//     setIsModalOpen(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
    
//     try {
//       if (editingProduct) {
//         await productService.update(editingProduct.id, formData);
//         Swal.fire({
//           icon: 'success',
//           title: 'Modifié !',
//           text: 'Produit mis à jour avec succès.',
//           background: '#0f172a',
//           color: '#fff',
//           confirmButtonColor: '#ea580c'
//         });
//       } else {
//         await productService.create(formData);
//         Swal.fire({
//           icon: 'success',
//           title: 'Ajouté !',
//           text: 'Nouveau produit ajouté au stock.',
//           background: '#0f172a',
//           color: '#fff',
//           confirmButtonColor: '#ea580c'
//         });
//       }
//       setIsModalOpen(false);
//       fetchProducts(currentPage);
//     } catch (error) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Oups...',
//         text: error.response?.data?.error || "Une erreur est survenue",
//         background: '#0f172a',
//         color: '#fff',
//         confirmButtonColor: '#ea580c'
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     const result = await Swal.fire({
//       title: 'Supprimer ce produit ?',
//       text: "Cette action est irréversible !",
//       icon: 'warning',
//       showCancelButton: true,
//       confirmButtonColor: '#f59e0b', 
//       cancelButtonColor: '#334155',
//       confirmButtonText: 'Oui, supprimer',
//       cancelButtonText: 'Annuler',
//       background: '#0f172a',
//       color: '#fff',
//       iconColor: '#f59e0b'
//     });

//     if (result.isConfirmed) {
//       try {
//         await productService.delete(id);
//         Toast.fire({ icon: 'success', title: 'Produit supprimé' });
//         fetchProducts(currentPage);
//       } catch (error) {
//         Swal.fire({
//             icon: 'error',
//             title: 'Erreur',
//             text: "Impossible de supprimer (Droits insuffisants)",
//             background: '#0f172a',
//             color: '#fff'
//           });
//       }
//     }
//   };

//   return (
//     <div className="space-y-8 animate-in fade-in duration-500">
      
//       {/* 1. HEADER & STATS */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         {/* Title Card (Bouton mcha mn hna ❌) */}
//         <div className="md:col-span-1 bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl p-6 text-white shadow-lg shadow-orange-900/20 flex flex-col justify-center">
//             <div>
//                 <h2 className="text-3xl font-bold flex items-center gap-2">
//                     <Package size={28} /> Produits
//                 </h2>
//                 <p className="text-orange-100 mt-2 opacity-90 font-medium">Total global: {totalElements} produits</p>
//             </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="md:col-span-2 grid grid-cols-2 gap-4">
//             <div className="bg-slate-900/50 border border-slate-700/50 backdrop-blur-xl rounded-2xl p-6 flex flex-col justify-center">
//                 <div className="flex items-center gap-3 mb-2">
//                     <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
//                         <Box size={24} />
//                     </div>
//                     <span className="text-slate-400 font-medium">Stock (Page)</span>
//                 </div>
//                 <h3 className="text-3xl font-bold text-white">{totalStock} <span className="text-sm text-slate-500 font-normal">unités</span></h3>
//             </div>
//             <div className="bg-slate-900/50 border border-slate-700/50 backdrop-blur-xl rounded-2xl p-6 flex flex-col justify-center">
//                 <div className="flex items-center gap-3 mb-2">
//                     <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
//                         <DollarSign size={24} />
//                     </div>
//                     <span className="text-slate-400 font-medium">Page Actuelle</span>
//                 </div>
//                 <h3 className="text-3xl font-bold text-white">
//                     {currentPage + 1} <span className="text-slate-500 text-lg font-normal">/ {totalPages}</span>
//                 </h3>
//             </div>
//         </div>
//       </div>

//       {/* 2. SEARCH BAR + ADD BUTTON (HNA FIN ZIDNAH ✅) */}
//       <div className="flex flex-col sm:flex-row gap-4">
//         {/* Search Input (flex-1 bash ydi l-espace kamel) */}
//         <div className="relative flex-1">
//             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//             <Search className="h-5 w-5 text-slate-500" />
//             </div>
//             <input
//             type="text"
//             placeholder="Rechercher un produit par nom..."
//             className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent block pl-12 p-4 transition-all shadow-sm placeholder-slate-600"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             />
//         </div>

//         {/* Add Button (Jabnah hna) */}
//         <button 
//             onClick={handleOpenAdd}
//             className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-all font-bold shadow-lg shadow-orange-900/20 active:scale-95 shrink-0"
//         >
//             <Plus size={20} />
//             <span className="hidden sm:inline">Nouveau Produit</span>
//             <span className="sm:hidden">Ajouter</span>
//         </button>
//       </div>

//       {/* 3. TABLEAU */}
//       <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden shadow-xl relative flex flex-col">
//         <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

//         {loading ? (
//           <div className="p-20 flex flex-col items-center justify-center text-slate-500 gap-4">
//             <Loader2 className="animate-spin text-orange-500 h-10 w-10" />
//             <p>Chargement du catalogue...</p>
//           </div>
//         ) : filteredProducts.length === 0 ? (
//           <div className="p-20 text-center text-slate-500 flex flex-col items-center">
//             <div className="bg-slate-800/50 p-4 rounded-full mb-4">
//                 <Search className="h-8 w-8 opacity-50" />
//             </div>
//             <p className="text-lg font-medium">Aucun produit trouvé</p>
//           </div>
//         ) : (
//           <>
//             <div className="overflow-x-auto">
//                 <table className="w-full border-collapse">
//                 <thead>
//                     <tr className="bg-slate-950/80 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-800/80">
//                         <th className="p-5 font-semibold text-center">Produit</th>
//                         <th className="p-5 font-semibold text-center">Prix Unitaire</th>
//                         <th className="p-5 font-semibold text-center">État du Stock</th>
//                         <th className="p-5 font-semibold text-center">Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-800/50">
//                     {filteredProducts.map((p) => (
//                     <tr key={p.id} className="hover:bg-slate-800/40 transition-colors group">
//                         <td className="p-5 text-center">
//                             <div className="font-bold text-white text-base">{p.nom}</div>
//                             <div className="text-xs text-slate-500">ID: #{p.id}</div>
//                         </td>

//                         <td className="p-5 text-center">
//                             <div className="font-mono text-emerald-400 font-bold bg-emerald-500/5 px-3 py-1 rounded-lg inline-block border border-emerald-500/10">
//                                 {new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" }).format(p.prixUnitaire)}
//                             </div>
//                         </td>

//                         <td className="p-5 text-center">
//                             <div className="flex items-center justify-center gap-2">
//                                 <div className={`w-2 h-2 rounded-full ${p.stockDisponible > 0 ? 'bg-blue-500' : 'bg-red-500 animate-pulse'}`}></div>
//                                 <span className={`text-sm font-medium ${p.stockDisponible === 0 ? 'text-red-400' : 'text-slate-300'}`}>
//                                     {p.stockDisponible} unités
//                                 </span>
//                             </div>
//                             <div className="w-24 h-1 bg-slate-800 rounded-full mt-2 overflow-hidden mx-auto">
//                                 <div 
//                                     className={`h-full rounded-full ${p.stockDisponible < 5 ? 'bg-red-500' : 'bg-blue-500'}`} 
//                                     style={{ width: `${Math.min(p.stockDisponible, 100)}%` }}
//                                 ></div>
//                             </div>
//                         </td>

//                         <td className="p-5 text-center">
//                             <div className="flex justify-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
//                                 <button 
//                                 onClick={() => handleOpenEdit(p)}
//                                 className="p-2.5 bg-slate-800 hover:bg-blue-500/20 hover:text-blue-400 rounded-xl text-slate-400 transition-all active:scale-95"
//                                 title="Modifier"
//                                 >
//                                 <Edit size={18} />
//                                 </button>
//                                 <button 
//                                 onClick={() => handleDelete(p.id)}
//                                 className="p-2.5 bg-slate-800 hover:bg-red-500/20 hover:text-red-400 rounded-xl text-slate-400 transition-all active:scale-95"
//                                 title="Supprimer"
//                                 >
//                                 <Trash2 size={18} />
//                                 </button>
//                             </div>
//                         </td>
//                     </tr>
//                     ))}
//                 </tbody>
//                 </table>
//             </div>

//             {/* 4. BARRE DE PAGINATION */}
//             <div className="p-4 border-t border-slate-800 bg-slate-950/30 flex flex-col sm:flex-row items-center justify-between gap-4">
//                 <div className="text-sm text-slate-500 hidden sm:block">
//                     Affichage de <span className="text-white font-bold">{currentPage * pageSize + 1}</span> à <span className="text-white font-bold">{Math.min((currentPage + 1) * pageSize, totalElements)}</span> sur <span className="text-white font-bold">{totalElements}</span> résultats
//                 </div>
                
//                 <div className="flex items-center gap-2">
//                     <button 
//                         onClick={handlePrevPage}
//                         disabled={currentPage === 0}
//                         className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
//                     >
//                         <ChevronLeft size={20} />
//                     </button>
                    
//                     <span className="text-sm font-medium text-slate-300 px-3 py-1 bg-slate-800 rounded-lg">
//                         Page {currentPage + 1} / {totalPages}
//                     </span>

//                     <button 
//                         onClick={handleNextPage}
//                         disabled={currentPage >= totalPages - 1}
//                         className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
//                     >
//                         <ChevronRight size={20} />
//                     </button>

//                     <select 
//                         value={pageSize}
//                         onChange={(e) => {
//                             setPageSize(Number(e.target.value));
//                             setCurrentPage(0);
//                         }}
//                         className="ml-2 bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg px-2 py-2 outline-none focus:border-orange-500 cursor-pointer"
//                     >
//                         <option value="5">5 / page</option>
//                         <option value="10">10 / page</option>
//                         <option value="20">20 / page</option>
//                     </select>
//                 </div>
//             </div>
//           </>
//         )}
//       </div>

//       {/* 5. MODAL FORM */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//             <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setIsModalOpen(false)}></div>
            
//             <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-3xl shadow-2xl relative z-10 animate-in zoom-in-95 duration-300 overflow-hidden">
//                 <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-500"></div>
//                 <div className="p-8">
//                     <div className="flex justify-between items-center mb-8">
//                         <div>
//                             <h3 className="text-2xl font-bold text-white">
//                                 {editingProduct ? "Mise à jour" : "Nouveau Produit"}
//                             </h3>
//                             <p className="text-slate-400 text-sm mt-1">
//                                 {editingProduct ? "Modifiez les informations ci-dessous" : "Remplissez les informations pour ajouter au stock"}
//                             </p>
//                         </div>
//                         <button onClick={() => setIsModalOpen(false)} className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
//                             <X size={20} />
//                         </button>
//                     </div>
                    
//                     <form onSubmit={handleSubmit} className="space-y-5">
//                         <div className="space-y-2">
//                             <label className="text-sm font-semibold text-slate-300 ml-1">Nom du produit</label>
//                             <input 
//                                 type="text" 
//                                 required
//                                 className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all placeholder:text-slate-600"
//                                 placeholder="Ex: MacBook Pro M3..."
//                                 value={formData.nom}
//                                 onChange={(e) => setFormData({...formData, nom: e.target.value})}
//                             />
//                         </div>

//                         <div className="grid grid-cols-2 gap-5">
//                             <div className="space-y-2">
//                                 <label className="text-sm font-semibold text-slate-300 ml-1">Prix (MAD)</label>
//                                 <div className="relative">
//                                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                         <span className="text-slate-500 text-sm">Dh</span>
//                                     </div>
//                                     <input 
//                                         type="number" 
//                                         required
//                                         min="0"
//                                         step="0.01"
//                                         className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all placeholder:text-slate-600"
//                                         placeholder="0.00"
//                                         value={formData.prixUnitaire}
//                                         onChange={(e) => setFormData({...formData, prixUnitaire: e.target.value})}
//                                     />
//                                 </div>
//                             </div>
//                             <div className="space-y-2">
//                                 <label className="text-sm font-semibold text-slate-300 ml-1">Stock Initial</label>
//                                 <input 
//                                     type="number" 
//                                     required
//                                     min="0"
//                                     className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all placeholder:text-slate-600"
//                                     placeholder="0"
//                                     value={formData.stockDisponible}
//                                     onChange={(e) => setFormData({...formData, stockDisponible: e.target.value})}
//                                 />
//                             </div>
//                         </div>

//                         <div className="pt-6 flex gap-3">
//                             <button 
//                                 type="button" 
//                                 onClick={() => setIsModalOpen(false)}
//                                 className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold transition-all"
//                             >
//                                 Annuler
//                             </button>
//                             <button 
//                                 type="submit" 
//                                 disabled={isSubmitting}
//                                 className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-orange-900/20 active:scale-95 flex justify-center items-center gap-2"
//                             >
//                                 {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : (editingProduct ? "Sauvegarder" : "Créer le produit")}
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Products;

import { useEffect, useState } from "react";
import { productService } from "../../services/productService";
import Swal from "sweetalert2";

// Import des composants
import ProductStats from "./components/ProductStats";
import ProductToolbar from "./components/ProductToolbar";
import ProductList from "./components/ProductList";
import ProductPagination from "./components/ProductPagination";
import ProductFormModal from "./components/ProductFormModal";

// Config SweetAlert Toast
const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  background: "#1e293b",
  color: "#fff",
  didOpen: (toast) => {
    toast.addEventListener("mouseenter", Swal.stopTimer);
    toast.addEventListener("mouseleave", Swal.resumeTimer);
  },
});

const Products = () => {
  // --- STATES ---
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [totalElements, setTotalElements] = useState(0);

  // Search & Modal
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({ nom: "", prixUnitaire: "", stockDisponible: "" });

  // Calculated Stats
  const totalStock = products.reduce((acc, p) => acc + p.stockDisponible, 0);

  // --- API CALLS ---
  const fetchProducts = async (page = 0) => {
    try {
      setLoading(true);
      const data = await productService.getAll(page, pageSize);

      if (data.content.length === 0 && page > 0 && data.totalElements > 0) {
        setCurrentPage((prev) => prev - 1);
        return;
      }

      setProducts(data.content || []);
      setTotalPages(data.totalPages);
      setTotalElements(data.totalElements);
      setCurrentPage(data.number);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: "Impossible de charger les produits",
        background: "#0f172a",
        color: "#fff",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage, pageSize]);

  // Filtrage Client-side (si besoin, sinon faire appel backend)
  const filteredProducts = products.filter((p) =>
    p.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- HANDLERS ---
  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({ nom: "", prixUnitaire: "", stockDisponible: "" });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      nom: product.nom,
      prixUnitaire: product.prixUnitaire,
      stockDisponible: product.stockDisponible,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (editingProduct) {
        await productService.update(editingProduct.id, formData);
        Toast.fire({ icon: "success", title: "Produit mis à jour" });
      } else {
        await productService.create(formData);
        Toast.fire({ icon: "success", title: "Produit ajouté" });
      }
      setIsModalOpen(false);
      fetchProducts(currentPage);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oups...",
        text: error.response?.data?.error || "Une erreur est survenue",
        background: "#0f172a",
        color: "#fff",
        confirmButtonColor: "#ea580c",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Supprimer ce produit ?",
      text: "Cette action est irréversible !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#f59e0b",
      cancelButtonColor: "#334155",
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
      background: "#0f172a",
      color: "#fff",
      iconColor: "#f59e0b",
    });

    if (result.isConfirmed) {
      try {
        await productService.delete(id);
        Toast.fire({ icon: "success", title: "Produit supprimé" });
        fetchProducts(currentPage);
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Erreur",
          text: "Impossible de supprimer",
          background: "#0f172a",
          color: "#fff",
        });
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <ProductStats
        totalElements={totalElements}
        totalStock={totalStock}
        currentPage={currentPage}
        totalPages={totalPages}
      />

      <ProductToolbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAddClick={handleOpenAdd}
      />

      <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <ProductList
          products={filteredProducts}
          loading={loading}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
        <ProductPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalElements={totalElements}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(0);
          }}
        />
      </div>

      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        isEditing={!!editingProduct}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

export default Products;