import { ChevronLeft, ChevronRight } from "lucide-react";

const ProductPagination = ({
  currentPage,
  totalPages,
  totalElements,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  const handlePrev = () => {
    if (currentPage > 0) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) onPageChange(currentPage + 1);
  };

  const start = currentPage * pageSize + 1;
  const end = Math.min((currentPage + 1) * pageSize, totalElements);

  return (
    <div className="p-4 border-t border-slate-800 bg-slate-950/30 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-b-2xl">
      <div className="text-sm text-slate-500 hidden sm:block">
        Affichage de <span className="text-white font-bold">{start}</span> à{" "}
        <span className="text-white font-bold">{end}</span> sur{" "}
        <span className="text-white font-bold">{totalElements}</span> résultats
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
        <button
          onClick={handlePrev}
          disabled={currentPage === 0}
          className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft size={20} />
        </button>

        <span className="text-sm font-medium text-slate-300 px-3 py-1 bg-slate-800 rounded-lg whitespace-nowrap">
          Page {currentPage + 1} / {totalPages || 1}
        </span>

        <button
          onClick={handleNext}
          disabled={currentPage >= totalPages - 1}
          className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight size={20} />
        </button>

        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="ml-2 bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-lg px-2 py-2 outline-none focus:border-orange-500 cursor-pointer"
        >
          <option value="5">5 / page</option>
          <option value="10">10 / page</option>
          <option value="20">20 / page</option>
        </select>
      </div>
    </div>
  );
};

export default ProductPagination;