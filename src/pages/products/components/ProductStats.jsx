import { Package, Box, DollarSign } from "lucide-react";

const ProductStats = ({ totalElements, totalStock, currentPage, totalPages }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Title Card */}
      <div className="md:col-span-1 bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl p-6 text-white shadow-lg shadow-orange-900/20 flex flex-col justify-center">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
            <Package size={28} /> Produits
          </h2>
          <p className="text-orange-100 mt-2 opacity-90 font-medium text-sm sm:text-base">
            Total global: {totalElements} produits
          </p>
        </div>
      </div>

      {/* Stats Cards Wrapper */}
      <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Stock Card */}
        <div className="bg-slate-900/50 border border-slate-700/50 backdrop-blur-xl rounded-2xl p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
              <Box size={24} />
            </div>
            <span className="text-slate-400 font-medium text-sm">Stock (Page)</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            {totalStock} <span className="text-sm text-slate-500 font-normal">unités</span>
          </h3>
        </div>

        {/* Pagination Info Card */}
        <div className="bg-slate-900/50 border border-slate-700/50 backdrop-blur-xl rounded-2xl p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
              <DollarSign size={24} />
            </div>
            <span className="text-slate-400 font-medium text-sm">Page Actuelle</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            {currentPage + 1} <span className="text-slate-500 text-lg font-normal">/ {totalPages || 1}</span>
          </h3>
        </div>
      </div>
    </div>
  );
};

export default ProductStats;