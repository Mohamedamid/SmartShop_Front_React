import { Loader2, X } from "lucide-react";

const ProductFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  formData,
  setFormData,
  isEditing,
  isSubmitting,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-3xl shadow-2xl relative z-10 animate-in zoom-in-95 duration-300 overflow-hidden">
        <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-500"></div>
        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-2xl font-bold text-white">
                {isEditing ? "Mise à jour" : "Nouveau Produit"}
              </h3>
              <p className="text-slate-400 text-sm mt-1">
                {isEditing
                  ? "Modifiez les informations ci-dessous"
                  : "Remplissez les informations pour ajouter au stock"}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-300 ml-1">
                Nom du produit
              </label>
              <input
                type="text"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all placeholder:text-slate-600"
                placeholder="Ex: MacBook Pro M3..."
                value={formData.nom}
                onChange={(e) =>
                  setFormData({ ...formData, nom: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300 ml-1">
                  Prix (MAD)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 text-sm">Dh</span>
                  </div>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all placeholder:text-slate-600"
                    placeholder="0.00"
                    value={formData.prixUnitaire}
                    onChange={(e) =>
                      setFormData({ ...formData, prixUnitaire: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-300 ml-1">
                  Stock Initial
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all placeholder:text-slate-600"
                  placeholder="0"
                  value={formData.stockDisponible}
                  onChange={(e) =>
                    setFormData({ ...formData, stockDisponible: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="pt-6 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold transition-all"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-orange-900/20 active:scale-95 flex justify-center items-center gap-2"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : isEditing ? (
                  "Sauvegarder"
                ) : (
                  "Créer le produit"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductFormModal;