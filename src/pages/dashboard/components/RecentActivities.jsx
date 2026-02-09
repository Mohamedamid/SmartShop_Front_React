import { ShoppingBag, UserPlus, AlertCircle, CheckCircle, Clock } from "lucide-react";

// Fonction utilitaire pour "Il y a X temps"
const timeAgo = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " an(s)";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " mois";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " j";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " h";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " min";
  return "À l'instant";
};

// On reçoit "activities" via les props
const RecentActivities = ({ activities = [] }) => {
  
  const getIcon = (type) => {
    switch (type) {
      case "ORDER": return <ShoppingBag size={16} className="text-blue-400" />;
      case "CLIENT": return <UserPlus size={16} className="text-emerald-400" />;
      case "PAYMENT": return <CheckCircle size={16} className="text-orange-400" />;
      case "STOCK": return <AlertCircle size={16} className="text-red-400" />;
      default: return <Clock size={16} />;
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case "ORDER": return "bg-blue-500/10 border-blue-500/20";
      case "CLIENT": return "bg-emerald-500/10 border-emerald-500/20";
      case "PAYMENT": return "bg-orange-500/10 border-orange-500/20";
      case "STOCK": return "bg-red-500/10 border-red-500/20";
      default: return "bg-slate-800";
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full flex flex-col relative overflow-hidden hover:border-slate-700 transition-colors">
      <h3 className="text-lg font-bold text-white mb-6 z-10">Dernières Activités</h3>
      
      <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar z-10 h-[350px]">
        {activities.length > 0 ? activities.map((act, index) => (
          <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/50 border border-slate-800/50 hover:bg-slate-800/50 transition-colors group">
            {/* Icone */}
            <div className={`p-2 rounded-lg border shrink-0 ${getBgColor(act.type)}`}>
              {getIcon(act.type)}
            </div>
            
            {/* Contenu */}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-300 font-medium truncate">{act.message}</p>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                 <Clock size={10}/> {timeAgo(act.date)}
              </p>
            </div>

            {/* Montant (optionnel) */}
            {act.amount && (
              <span className={`text-xs font-bold whitespace-nowrap px-2 py-1 rounded-md border ${
                  act.type === 'STOCK' ? 'text-red-400 bg-red-500/5 border-red-500/10' : 'text-emerald-400 bg-emerald-500/5 border-emerald-500/10'
              }`}>
                {act.amount}
              </span>
            )}
          </div>
        )) : (
            <div className="text-center text-slate-500 text-sm mt-10">Aucune activité récente.</div>
        )}
      </div>
      
      {/* Petit effet de dégradé en bas */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none z-20"></div>
    </div>
  );
};

export default RecentActivities;