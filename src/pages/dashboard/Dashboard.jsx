// import { useEffect, useState } from "react";
// import api from "../../services/api";
// import {
//   DollarSign,
//   ShoppingBag,
//   Users,
//   Package,
//   TrendingUp,
//   TrendingDown,
//   Loader2,
//   LayoutDashboard,
//   ArrowRight,
// } from "lucide-react";
// import SalesChart from './SalesChart'; // Import mn nafs dossier
// import toast from "react-hot-toast";

// // --- HELPERS ---
// const formatMoney = (amount) => {
//   return new Intl.NumberFormat("fr-MA", {
//     style: "currency",
//     currency: "MAD",
//     minimumFractionDigits: 2,
//   }).format(amount);
// };

// const formatTrend = (val) => {
//   if (val === undefined || val === null) return "0%";
//   const sign = val > 0 ? "+" : "";
//   return `${sign}${val.toFixed(1)}%`;
// };

// // --- COMPOSANT CARD ---
// const StatCard = ({ title, value, icon: Icon, color, trendValue }) => {
//   const isPositive = trendValue >= 0;
//   const TrendIcon = isPositive ? TrendingUp : TrendingDown;
//   const trendColor = isPositive
//     ? "text-emerald-400 border-emerald-400/20 bg-emerald-400/10"
//     : "text-red-400 border-red-400/20 bg-red-400/10";

//   return (
//     <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl hover:border-slate-700 transition-all group relative overflow-hidden">
//       <div className={`absolute top-0 right-0 w-24 h-24 bg-${color}-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none`}></div>
      
//       <div className="flex justify-between items-start relative z-10">
//         <div className="pr-4 flex-1">
//           <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
//           <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight break-words">
//             {value}
//           </h3>
//         </div>
//         <div className={`shrink-0 p-3 rounded-xl bg-${color}-500/10 border border-${color}-500/20 group-hover:scale-110 transition-transform duration-300`}>
//           <Icon className={`text-${color}-500 h-6 w-6`} />
//         </div>
//       </div>

//       <div className="mt-4 flex items-center text-xs sm:text-sm relative z-10">
//         <span className={`flex items-center font-bold px-2.5 py-1 rounded-lg mr-2 border ${trendColor}`}>
//           <TrendIcon size={14} className="mr-1" />
//           {formatTrend(trendValue)}
//         </span>
//         <span className="text-slate-500">vs mois dernier</span>
//       </div>
//     </div>
//   );
// };

// // --- MAIN DASHBOARD ---
// const Dashboard = () => {
//   // 1. State 'filter' bach nekhtaro bin YEAR w MONTH
//   const [filter, setFilter] = useState('YEAR');
  
//   const [stats, setStats] = useState({
//     chiffreAffaires: 0,
//     totalCommandes: 0,
//     totalClients: 0,
//     totalProduits: 0,
//     caGrowth: 0,
//     commandesGrowth: 0,
//     clientsGrowth: 0,
//     produitsGrowth: 0,
//     salesHistory: [],
//   });

//   const [loading, setLoading] = useState(true);

//   // 2. Fetch Data (Kayt3awd kola ma tbeddel 'filter')
//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         setLoading(true);
//         // Sifet l-filter l Backend (?filter=MONTH ola ?filter=YEAR)
//         const { data } = await api.get(`/dashboard/stats?filter=${filter}`);
//         setStats(data);
//       } catch (error) {
//         console.error("Erreur Dashboard:", error);
//         toast.error("Impossible de charger les statistiques");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchStats();
//   }, [filter]); // <-- Dependency array fih 'filter'

//   if (loading && !stats.chiffreAffaires) {
//     return (
//       <div className="flex justify-center items-center h-[80vh]">
//         <div className="flex flex-col items-center gap-3 animate-pulse">
//           <Loader2 className="animate-spin text-orange-500 h-10 w-10" />
//           <p className="text-slate-500 text-sm">Chargement des données...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-8">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row justify-between  items-start sm:items-end gap-4 border-b border-slate-800/50 pb-7">
//         <div>
//           <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2 h-6">
//             <LayoutDashboard className="text-orange-500 h-8 w-8" />
//             Tableau de bord
//           </h2>
//         </div>
//       </div>

//       {/* Cards Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatCard title="Chiffre d'affaires" value={formatMoney(stats.chiffreAffaires)} icon={DollarSign} color="orange" trendValue={stats.caGrowth} />
//         <StatCard title="Commandes Totales" value={stats.totalCommandes} icon={ShoppingBag} color="blue" trendValue={stats.commandesGrowth} />
//         <StatCard title="Clients Actifs" value={stats.totalClients} icon={Users} color="emerald" trendValue={stats.clientsGrowth} />
//         <StatCard title="Produits en Stock" value={stats.totalProduits} icon={Package} color="purple" trendValue={stats.produitsGrowth} />
//       </div>

//       {/* Graphiques Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
//         {/* GRAND GRAPHIQUE */}
//         <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 h-90 flex flex-col relative overflow-hidden group hover:border-slate-700 transition-colors">
//           <div className="flex justify-between items-center mb-6">
//             <h3 className="text-lg font-bold text-white z-10">Évolution des Ventes</h3>
            
//             {/* 3. SELECT POUR CHANGER LE FILTRE */}
//             <select 
//               value={filter}
//               onChange={(e) => setFilter(e.target.value)}
//               className="bg-slate-950 border border-slate-700 text-slate-400 text-sm rounded-lg px-3 py-1 outline-none focus:border-orange-500 z-10 cursor-pointer"
//             >
//               <option value="YEAR">Cette année</option>
//               <option value="MONTH">Ce mois</option>
//             </select>
//           </div>

//           <div className="flex-1 w-full min-h-0 z-10">
//             {/* 4. On passe data ET filter au composant Chart */}
//             <SalesChart dataHistory={stats.salesHistory} filter={filter} />
//           </div>
          
//           <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
//         </div>

//         {/* PETIT COMPOSANT (Vide pour l'instant) */}
//         <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-90 flex flex-col relative overflow-hidden hover:border-slate-700 transition-colors">
//           <h3 className="text-lg font-bold text-white mb-6 z-10">Dernières Activités</h3>
//           <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-2 z-10">
//             <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
//               <ShoppingBag className="w-6 h-6 opacity-50" />
//             </div>
//             <p className="text-sm">Aucune activité récente</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import { useEffect, useState } from "react";
import api from "../../services/api";
import { LayoutDashboard, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

// Import des sous-composants
import StatsGrid from "./components/StatsGrid";
import SalesChartSection from "./components/SalesChartSection";
import RecentActivities from "./components/RecentActivities";

const Dashboard = () => {
  const [filter, setFilter] = useState('YEAR');
  const [stats, setStats] = useState({
    chiffreAffaires: 0,
    totalCommandes: 0,
    totalClients: 0,
    totalProduits: 0,
    caGrowth: 0,
    commandesGrowth: 0,
    clientsGrowth: 0,
    produitsGrowth: 0,
    recentActivities: [],
    salesHistory: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/dashboard/stats?filter=${filter}`);
        setStats(data);
      } catch (error) {
        console.error("Erreur Dashboard:", error);
        toast.error("Impossible de charger les statistiques");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [filter]);

  if (loading && !stats.chiffreAffaires) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="flex flex-col items-center gap-3 animate-pulse">
          <Loader2 className="animate-spin text-orange-500 h-10 w-10" />
          <p className="text-slate-500 text-sm">Chargement des données...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-800/50 pb-7">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
            <LayoutDashboard className="text-orange-500 h-8 w-8" />
            Tableau de bord
          </h2>
          <p className="text-slate-400 mt-2">Vue d'ensemble de votre activité</p>
        </div>
      </div>

      {/* 1. GRILLE DES STATS */}
      <StatsGrid stats={stats} />

      {/* 2. SECTION GRAPHIQUE + ACTIVITÉS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Graphique (Prend 2 colonnes sur grand écran) */}
        <SalesChartSection 
            stats={stats} 
            filter={filter} 
            setFilter={setFilter} 
        />

        {/* Dernières Activités (Prend 1 colonne) */}
        <RecentActivities activities={stats.recentActivities} />
        
      </div>
    </div>
  );
};

export default Dashboard;