import { ChevronLeft, ChevronRight } from "lucide-react";

const ClientPagination = ({ currentPage, totalPages, totalElements, onPageChange }) => {
  return (
    <div className="p-4 bg-slate-900/40 border border-slate-800 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
      <span className="text-sm text-slate-500">
        Total : <span className="text-white font-bold">{totalElements}</span> clients
      </span>
      
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(Math.max(0, currentPage - 1))}
          disabled={currentPage === 0}
          className="p-2 rounded-lg border border-slate-700 text-slate-400 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        
        <span className="text-sm font-medium text-slate-300 px-4 py-2 bg-slate-800 rounded-lg min-w-[100px] text-center">
          Page {currentPage + 1} / {totalPages || 1}
        </span>
        
        <button
          onClick={() => onPageChange(Math.min(totalPages - 1, currentPage + 1))}
          disabled={currentPage >= totalPages - 1}
          className="p-2 rounded-lg border border-slate-700 text-slate-400 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800 transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default ClientPagination;