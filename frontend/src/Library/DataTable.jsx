// frontend/src/Library/DataTable.jsx
import React, { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Search,
  Filter,
  FileSpreadsheet
} from 'lucide-react';

export const DataTable = ({
  columns,
  data,
  searchKey = 'name',
  searchPlaceholder = 'Search records...',
  pageSize = 8,
  actions,
  emptyMessage = 'No records found'
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc'); // 'asc' | 'desc'
  const [currentPage, setCurrentPage] = useState(1);

  // Filtered & Sorted Data
  const processedData = useMemo(() => {
    let result = [...data];

    // Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter((item) => {
        const val = item[searchKey];
        if (typeof val === 'string') return val.toLowerCase().includes(q);
        if (typeof val === 'number') return val.toString().includes(q);
        return Object.values(item).some(
          (v) => typeof v === 'string' && v.toLowerCase().includes(q)
        );
      });
    }

    // Sort
    if (sortColumn) {
      result.sort((a, b) => {
        let aVal = a[sortColumn];
        let bVal = b[sortColumn];

        if (typeof aVal === 'string') aVal = aVal.toLowerCase();
        if (typeof bVal === 'string') bVal = bVal.toLowerCase();

        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, searchTerm, searchKey, sortColumn, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(processedData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedData.slice(start, start + pageSize);
  }, [processedData, currentPage, pageSize]);

  const handleSort = (columnKey) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnKey);
      setSortDirection('asc');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E7EAE4] shadow-2xs overflow-hidden">
      {/* Search & Actions Header */}
      <div className="p-4 border-b border-[#E7EAE4] flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#F8F7F0]/70">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#747D75]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={searchPlaceholder}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-[#E7EAE4] bg-white text-[#202820] placeholder:text-[#747D75] focus:outline-none focus:ring-2 focus:ring-[#174D36] transition"
          />
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto text-xs text-[#747D75]">
          <span>
            Showing <strong className="text-[#202820]">{processedData.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</strong> -{' '}
            <strong className="text-[#202820]">{Math.min(currentPage * pageSize, processedData.length)}</strong> of{' '}
            <strong className="text-[#202820]">{processedData.length}</strong>
          </span>
          {actions}
        </div>
      </div>

      {/* Table view for Desktop */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F8F7F0] text-[#747D75] uppercase font-bold tracking-wider border-b border-[#E7EAE4]">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable && handleSort(col.key)}
                  className={`p-3.5 ${col.sortable ? 'cursor-pointer select-none hover:bg-[#EAF3E9]/50' : ''} ${
                    col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : ''
                  }`}
                >
                  <div
                    className={`inline-flex items-center gap-1 ${
                      col.align === 'right' ? 'justify-end' : col.align === 'center' ? 'justify-center' : ''
                    }`}
                  >
                    <span>{col.label}</span>
                    {col.sortable && <ArrowUpDown className="w-3 h-3 text-[#747D75]" />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E7EAE4]">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="p-12 text-center text-[#747D75]">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <FileSpreadsheet className="w-8 h-8 text-[#747D75]/60" />
                    <p className="text-sm font-medium text-[#202820]">{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rIdx) => (
                <tr key={row.id || rIdx} className="hover:bg-[#F8F7F0]/70 transition">
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`p-3.5 ${
                        col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : ''
                      }`}
                    >
                      {col.render ? col.render(row[col.key], row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="p-3.5 border-t border-[#E7EAE4] flex items-center justify-between bg-[#F8F7F0]/60 text-xs">
          <span className="text-[#747D75] font-medium">
            Page {currentPage} of {totalPages}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="p-1.5 rounded-lg border border-[#E7EAE4] bg-white hover:bg-[#F8F7F0] disabled:opacity-40 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[#202820]" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
              <button
                key={pg}
                onClick={() => setCurrentPage(pg)}
                className={`w-7 h-7 rounded-lg font-bold transition cursor-pointer ${
                  currentPage === pg
                    ? 'bg-[#174D36] text-white shadow-2xs'
                    : 'bg-white border border-[#E7EAE4] text-[#202820] hover:bg-[#F8F7F0]'
                }`}
              >
                {pg}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="p-1.5 rounded-lg border border-[#E7EAE4] bg-white hover:bg-[#F8F7F0] disabled:opacity-40 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-[#202820]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
