import { DollarSign, ShoppingBag, Users, Package } from "lucide-react";
import StatCard from "./StatCard";

const StatsGrid = ({ stats }) => {
  const formatMoney = (amount) => {
    return new Intl.NumberFormat("fr-MA", {
      style: "currency",
      currency: "MAD",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard 
        title="Chiffre d'affaires" 
        value={formatMoney(stats.chiffreAffaires)} 
        icon={DollarSign} 
        color="orange" 
        trendValue={stats.caGrowth} 
      />
      <StatCard 
        title="Commandes Totales" 
        value={stats.totalCommandes} 
        icon={ShoppingBag} 
        color="blue" 
        trendValue={stats.commandesGrowth} 
      />
      <StatCard 
        title="Clients Actifs" 
        value={stats.totalClients} 
        icon={Users} 
        color="emerald" 
        trendValue={stats.clientsGrowth} 
      />
      <StatCard 
        title="Produits en Stock" 
        value={stats.totalProduits} 
        icon={Package} 
        color="purple" 
        trendValue={stats.produitsGrowth} 
      />
    </div>
  );
};

export default StatsGrid;