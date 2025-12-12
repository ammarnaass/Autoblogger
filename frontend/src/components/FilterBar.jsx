import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { useNewsStore } from '../store/newsStore';
import { useSources } from '../hooks/useNews';

export default function FilterBar() {
  const { filters, setFilters, resetFilters } = useNewsStore();
  const { sources } = useSources();
  const [isExpanded, setIsExpanded] = React.useState(false);

  const hasActiveFilters = 
    filters.search || filters.source || filters.startDate || filters.endDate;

  return (
    <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-700">
      {/* Main search bar */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute right-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="ابحث عن مقالات..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="w-full pl-4 pr-10 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex items-center gap-2"
        >
          <Filter size={20} />
          <span className="hidden sm:inline">تصفية</span>
        </button>
      </div>

      {/* Advanced filters */}
      {isExpanded && (
        <div className="border-t border-gray-700 pt-4 space-y-4">
          {/* Source filter */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              المصدر
            </label>
            <select
              value={filters.source}
              onChange={(e) => setFilters({ source: e.target.value })}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-accent"
            >
              <option value="">جميع المصادر</option>
              {sources?.map(source => (
                <option key={source.id} value={source.id}>
                  {source.name}
                </option>
              ))}
            </select>
          </div>

          {/* Date range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                من التاريخ
              </label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters({ startDate: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                إلى التاريخ
              </label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters({ endDate: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-accent"
              />
            </div>
          </div>

          {/* Filter buttons */}
          <div className="flex gap-2 pt-2">
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors text-white text-sm font-medium"
              >
                <X size={16} />
                مسح التصفية
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
