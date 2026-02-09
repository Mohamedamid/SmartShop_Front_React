import SalesChart from "../SalesChart"; // Assure-toi que le chemin est bon

const SalesChartSection = ({ stats, filter, setFilter }) => {
  return (
    <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 min-h-[400px] flex flex-col relative overflow-hidden group hover:border-slate-700 transition-colors">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white z-10">Évolution des Ventes</h3>
        
        <select 
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-slate-950 border border-slate-700 text-slate-400 text-sm rounded-lg px-3 py-1 outline-none focus:border-orange-500 z-10 cursor-pointer"
        >
          <option value="YEAR">Cette année</option>
          <option value="MONTH">Ce mois</option>
        </select>
      </div>

      <div className="flex-1 w-full min-h-0 z-10">
        <SalesChart dataHistory={stats.salesHistory} filter={filter} />
      </div>
      
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
    </div>
  );
};

export default SalesChartSection;