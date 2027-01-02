// frontend/src/Library/FilterPanel.jsx
import React from 'react';
import { Filter, RotateCcw, Search } from 'lucide-react';
import { formatINR } from '../utils/formatters';

export const FilterPanel = ({
  search,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories = [],
  selectedState,
  onStateChange,
  states = [],
  selectedGrade,
  onGradeChange,
  grades = [],
  maxPrice,
  onMaxPriceChange,
  organicOnly,
  onOrganicChange,
  coldStorageOnly,
  onColdStorageChange,
  availableOnly,
  onAvailableOnlyChange,
  onReset
}) => (
  <aside className="bg-white rounded-2xl border border-[#E7EAE4] p-5 space-y-5 h-fit">
    <div className="flex items-center justify-between pb-3 border-b border-[#E7EAE4]">
      <span className="text-xs font-bold uppercase tracking-wider text-[#202820] flex items-center gap-1.5">
        <Filter className="w-4 h-4 text-[#174D36]" />
        <span>Filters</span>
      </span>
      <button
        type="button"
        onClick={onReset}
        className="text-xs font-semibold text-[#174D36] hover:underline flex items-center gap-1 cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" />
        <span>Reset</span>
      </button>
    </div>

    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-[#747D75] block">Search Produce or Farmer</label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#747D75]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Crop, variety, or farmer..."
          className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E7EAE4] text-xs text-[#202820] focus:border-[#174D36] focus:outline-none bg-[#F8F7F0]/50 focus:bg-white"
        />
      </div>
    </div>

    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-[#747D75] block">Category</label>
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="w-full px-3 py-2 rounded-xl border border-[#E7EAE4] text-xs bg-white font-medium text-[#202820] focus:border-[#174D36] focus:outline-none"
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>

    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-[#747D75] block">State / Location</label>
      <select
        value={selectedState}
        onChange={(e) => onStateChange(e.target.value)}
        className="w-full px-3 py-2 rounded-xl border border-[#E7EAE4] text-xs bg-white font-medium text-[#202820] focus:border-[#174D36] focus:outline-none"
      >
        {states.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>

    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-[#747D75] block">Quality Grade</label>
      <select
        value={selectedGrade}
        onChange={(e) => onGradeChange(e.target.value)}
        className="w-full px-3 py-2 rounded-xl border border-[#E7EAE4] text-xs bg-white font-medium text-[#202820] focus:border-[#174D36] focus:outline-none"
      >
        {grades.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
    </div>

    <div className="space-y-2 pt-3 border-t border-[#E7EAE4]">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#747D75] font-medium">Max Price:</span>
        <span className="font-bold text-[#202820]">{formatINR(maxPrice)}/kg</span>
      </div>
      <input
        type="range"
        min="10"
        max="250"
        step="5"
        value={maxPrice}
        onChange={(e) => onMaxPriceChange(Number(e.target.value))}
        className="w-full accent-[#174D36]"
      />
    </div>

    <div className="space-y-2.5 pt-3 border-t border-[#E7EAE4] text-xs">
      <label className="flex items-center gap-2 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={organicOnly}
          onChange={(e) => onOrganicChange(e.target.checked)}
          className="rounded border-[#E7EAE4] accent-[#174D36] w-4 h-4"
        />
        <span className="font-medium text-[#202820]">Organic Certified Only</span>
      </label>

      <label className="flex items-center gap-2 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={coldStorageOnly}
          onChange={(e) => onColdStorageChange(e.target.checked)}
          className="rounded border-[#E7EAE4] accent-[#174D36] w-4 h-4"
        />
        <span className="font-medium text-[#202820]">Cold Storage Ready</span>
      </label>

      {onAvailableOnlyChange && (
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => onAvailableOnlyChange(e.target.checked)}
            className="rounded border-[#E7EAE4] accent-[#174D36] w-4 h-4"
          />
          <span className="font-medium text-[#202820]">In Stock Only</span>
        </label>
      )}
    </div>
  </aside>
);

export default FilterPanel;
