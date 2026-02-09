import { TrendingUp, TrendingDown } from "lucide-react";

const StatCard = ({ title, value, icon: Icon, color, trendValue }) => {
  // Helpers internes
  const formatTrend = (val) => {
    if (val === undefined || val === null) return "0%";
    const sign = val > 0 ? "+" : "";
    return `${sign}${val.toFixed(1)}%`;
  };

  const isPositive = trendValue >= 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  
  // Gestion dynamique des couleurs Tailwind (Note: Tailwind doit avoir ces classes safelistées ou utilisées explicitement)
  // Pour faire simple et robuste, on utilise des mappings fixes :
  const colorStyles = {
    orange: { bg: "bg-orange-500/10", border: "border-orange-500/20", text: "text-orange-500", glow: "bg-orange-500/5" },
    blue: { bg: "bg-blue-500/10", border: "border-blue-500/20", text: "text-blue-500", glow: "bg-blue-500/5" },
    emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-500", glow: "bg-emerald-500/5" },
    purple: { bg: "bg-purple-500/10", border: "border-purple-500/20", text: "text-purple-500", glow: "bg-purple-500/5" },
  };

  const theme = colorStyles[color] || colorStyles.orange;

  const trendColor = isPositive
    ? "text-emerald-400 border-emerald-400/20 bg-emerald-400/10"
    : "text-red-400 border-red-400/20 bg-red-400/10";

  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl hover:border-slate-700 transition-all group relative overflow-hidden">
      <div className={`absolute top-0 right-0 w-24 h-24 ${theme.glow} rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none`}></div>
      
      <div className="flex justify-between items-start relative z-10">
        <div className="pr-4 flex-1">
          <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight break-words">
            {value}
          </h3>
        </div>
        <div className={`shrink-0 p-3 rounded-xl ${theme.bg} border ${theme.border} group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`${theme.text} h-6 w-6`} />
        </div>
      </div>

      <div className="mt-4 flex items-center text-xs sm:text-sm relative z-10">
        <span className={`flex items-center font-bold px-2.5 py-1 rounded-lg mr-2 border ${trendColor}`}>
          <TrendIcon size={14} className="mr-1" />
          {formatTrend(trendValue)}
        </span>
        <span className="text-slate-500">vs mois dernier</span>
      </div>
    </div>
  );
};

export default StatCard;