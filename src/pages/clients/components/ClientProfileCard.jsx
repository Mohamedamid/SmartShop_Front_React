import { Mail, Phone, Calendar, Wallet, User, Hash } from "lucide-react";

const ClientProfileCard = ({ client }) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl">
      {/* Décoration d'arrière-plan */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="relative z-10 p-6 sm:p-8">
        
        {/* SECTION 1: IDENTITÉ (Avatar + Nom + Email) */}
        <div className="flex flex-row items-center gap-5 mb-6">
            {/* Avatar Carré-Arrondi */}
            <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-orange-900/20 border border-white/10">
                    {client.prenom?.charAt(0)}{client.nom?.charAt(0)}
                </div>
                {/* Indicateur Actif */}
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-slate-900 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full border border-slate-900 animate-pulse"></div>
                </div>
            </div>

            {/* Infos Textuelles */}
            <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-white truncate leading-tight">
                    {client.prenom} <span className="text-slate-400 font-normal">{client.nom}</span>
                </h1>
                
                <div className="flex items-center gap-2 mt-2">
                    <div className="p-1.5 bg-slate-800/80 rounded-md shrink-0">
                        <Mail size={14} className="text-orange-500" />
                    </div>
                    <span className="text-slate-400 text-sm truncate font-medium">{client.email}</span>
                </div>
            </div>
        </div>

        {/* SECTION 2: GRILLE D'INFOS (Tel + Date) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
             {/* Carte Téléphone */}
             {client.telephone ? (
                 <div className="bg-slate-800/30 border border-slate-700/50 p-3 rounded-xl flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 shrink-0">
                        <Phone size={18} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Téléphone</p>
                        <p className="text-sm font-medium text-slate-200 truncate">{client.telephone}</p>
                    </div>
                 </div>
             ) : (
                <div className="bg-slate-800/30 border border-slate-700/50 p-3 rounded-xl flex items-center gap-3 opacity-50">
                    <div className="p-2 bg-slate-700/50 rounded-lg text-slate-400">
                        <Phone size={18} />
                    </div>
                    <p className="text-sm text-slate-500 italic">Non renseigné</p>
                </div>
             )}
             
             {/* Carte Date */}
             <div className="bg-slate-800/30 border border-slate-700/50 p-3 rounded-xl flex items-center gap-3">
                <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400 shrink-0">
                    <Calendar size={18} />
                </div>
                <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Membre depuis</p>
                    <p className="text-sm font-medium text-slate-200">{new Date(client.createdAt).toLocaleDateString()}</p>
                </div>
             </div>
        </div>

        {/* SECTION 3: FOOTER (ID + Argent) */}
        <div className="pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* ID Client discret */}
            <div className="flex items-center gap-2 text-slate-500 text-xs font-mono bg-slate-950/50 px-3 py-1.5 rounded-lg border border-slate-800/50">
                <Hash size={12} />
                <span>ID: {client.id}</span>
            </div>

            {/* Total Dépensé (Mis en valeur) */}
            <div className="w-full sm:w-auto bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 p-3 px-5 rounded-xl flex items-center justify-between sm:justify-start gap-6 shadow-lg">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-full">
                        <Wallet size={16} />
                    </div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wide">Total</span>
                </div>
                <span className="text-xl sm:text-2xl font-bold text-white font-mono tracking-tight">
                    {new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(client.totalSoldCommande || 0)}
                </span>
            </div>
        </div>

      </div>
    </div>
  );
};

export default ClientProfileCard;