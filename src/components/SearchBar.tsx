import { Search, CheckCircle2, XCircle } from 'lucide-react';

interface SearchBarProps {
  searchPath: string;
  onSearchChange: (path: string) => void;
  searchResult: string | null;
  isDarkMode: boolean;
}

export default function SearchBar({
  searchPath,
  onSearchChange,
  searchResult,
  isDarkMode,
}: SearchBarProps) {
  return (
    <div className="space-y-2">
      <div className="relative">
        <Search
          className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-500'
          }`}
        />
        <input
          type="text"
          value={searchPath}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by path (e.g., $.user.address.city or user.name)"
          className={`w-full pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 transition-all ${
            isDarkMode
              ? 'bg-gray-900 text-gray-100 placeholder-gray-500 focus:ring-blue-500 border border-gray-700'
              : 'bg-gray-50 text-gray-900 placeholder-gray-400 focus:ring-blue-500 border border-gray-200'
          }`}
        />
      </div>

      {searchResult && (
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
            searchResult === 'Match found'
              ? isDarkMode
                ? 'bg-green-900/30 text-green-400 border border-green-800'
                : 'bg-green-50 text-green-700 border border-green-200'
              : isDarkMode
              ? 'bg-red-900/30 text-red-400 border border-red-800'
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}
        >
          {searchResult === 'Match found' ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <XCircle className="w-4 h-4" />
          )}
          <span className="font-medium">{searchResult}</span>
        </div>
      )}
    </div>
  );
}
