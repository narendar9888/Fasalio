// frontend/src/Library/SearchBar.jsx
import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

export const SearchBar = ({
  value,
  onChange,
  onClear,
  placeholder = 'Search by crop, variety, or location...',
  categories = [],
  selectedCategory = 'All',
  onSelectCategory,
  showFilters = true
}) => {
  return (
    <div className="space-y-3">
      {/* Input row */}
      <div className="relative flex items-center">
        <Search className="absolute left-4 w-4 h-4 text-[#747D75] pointer-events-none" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-11 pr-10 py-3 text-sm rounded-xl border border-[#E7EAE4] bg-white text-[#202820] placeholder:text-[#747D75] focus:outline-none focus:ring-2 focus:ring-[#174D36] focus:border-transparent transition shadow-2xs"
        />
        {value && (
          <button
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-3.5 p-1 rounded-lg text-[#747D75] hover:text-[#202820] hover:bg-[#F8F7F0] transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Categories chips row */}
      {showFilters && categories.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory && onSelectCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#174D36] text-white shadow-2xs'
                    : 'bg-white border border-[#E7EAE4] text-[#202820] hover:bg-[#F8F7F0]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
