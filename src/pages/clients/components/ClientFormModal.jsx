import { User, Key, Lock, X } from "lucide-react";

const ClientFormModal = ({ isOpen, onClose, onSubmit, formData, setFormData, isEditing, isSubmitting }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-3xl p-6 shadow-2xl animate-in zoom-in-95 relative">
        
        {/* Titre + Bouton Fermer */}
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-white">
            {isEditing ? "Modifier Client" : "Nouveau Client"}
            </h3>
            <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
                <X size={20} />
            </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {/* Section Infos Personnelles */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
                <label className="text-xs text-slate-400 ml-1">Prénom</label>
                <input
                type="text"
                placeholder="Ex: John"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:border-orange-500 outline-none transition-colors"
                value={formData.prenom}
                onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                />
            </div>
            <div className="space-y-1">
                <label className="text-xs text-slate-400 ml-1">Nom</label>
                <input
                type="text"
                placeholder="Ex: Doe"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:border-orange-500 outline-none transition-colors"
                value={formData.nom}
                onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-400 ml-1">Email</label>
            <input
                type="email"
                placeholder="client@email.com"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:border-orange-500 outline-none transition-colors"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="space-y-1">
             <label className="text-xs text-slate-400 ml-1">Téléphone</label>
             <input
                type="tel"
                placeholder="06..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:border-orange-500 outline-none transition-colors"
                value={formData.telephone}
                onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
            />
          </div>

          {/* Section Identifiants */}
          <div className="pt-4 border-t border-slate-800 mt-2">
            <p className="text-slate-400 text-sm mb-3 font-medium flex items-center gap-2">
              <Lock size={14} className="text-orange-500"/> Accès Compte
            </p>
            <div className="space-y-3">
              <div className="relative">
                <User className="absolute left-3 top-3.5 text-slate-500" size={18} />
                <input
                  type="text"
                  placeholder="Nom d'utilisateur"
                  required={!isEditing}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 p-3 text-white focus:border-orange-500 outline-none transition-colors"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                />
              </div>

              {!isEditing && (
                <div className="relative">
                  <Key className="absolute left-3 top-3.5 text-slate-500" size={18} />
                  <input
                    type="password"
                    placeholder="Mot de passe"
                    required
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 p-3 text-white focus:border-orange-500 outline-none transition-colors"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Boutons Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 p-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 p-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-orange-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "..." : "Sauvegarder"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClientFormModal;