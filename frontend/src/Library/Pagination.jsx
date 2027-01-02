// frontend/src/Library/Pagination.jsx
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Pagination = ({ page = 1, totalPages = 1, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5 pt-4">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="p-2 rounded-xl border border-[#E7EAE4] bg-white text-[#202820] hover:bg-[#F8F7F0] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange(p)}
          className={`min-w-9 h-9 px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            p === page
              ? 'bg-[#174D36] text-white'
              : 'bg-white border border-[#E7EAE4] text-[#202820] hover:bg-[#EAF3E9]/60'
          }`}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="p-2 rounded-xl border border-[#E7EAE4] bg-white text-[#202820] hover:bg-[#F8F7F0] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        aria-label="Next page"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
};

export default Pagination;
