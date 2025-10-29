import { useState } from 'react';
import { AlertCircle, Code2, Trash2 } from 'lucide-react';

interface JsonInputProps {
  onVisualize: (jsonString: string) => void;
  onClear: () => void;
  isDarkMode: boolean;
}

const SAMPLE_JSON = `{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "country": "USA"
    },
    "isActive": true
  },
  "orders": [
    {
      "orderId": "A001",
      "product": "Laptop",
      "price": 999.99
    },
    {
      "orderId": "A002",
      "product": "Mouse",
      "price": 29.99
    }
  ],
  "metadata": {
    "version": "1.0",
    "timestamp": "2024-01-15T10:30:00Z"
  }
}`;

export default function JsonInput({ onVisualize, onClear, isDarkMode }: JsonInputProps) {
  const [jsonInput, setJsonInput] = useState(SAMPLE_JSON);
  const [error, setError] = useState<string | null>(null);

  const handleVisualize = () => {
    setError(null);
    try {
      JSON.parse(jsonInput);
      onVisualize(jsonInput);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid JSON format');
    }
  };

  const handleClear = () => {
    setJsonInput('');
    setError(null);
    onClear();
  };

  const handleInputChange = (value: string) => {
    setJsonInput(value);
    if (error) {
      setError(null);
    }
  };

  return (
    <div className={`rounded-xl shadow-lg p-6 h-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="flex items-center gap-2 mb-4">
        <Code2 className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
        <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          JSON Input
        </h2>
      </div>

      <textarea
        value={jsonInput}
        onChange={(e) => handleInputChange(e.target.value)}
        placeholder="Paste your JSON here..."
        className={`w-full h-80 p-4 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 transition-all ${
          isDarkMode
            ? 'bg-gray-900 text-gray-100 focus:ring-blue-500 border border-gray-700'
            : 'bg-gray-50 text-gray-900 focus:ring-blue-500 border border-gray-200'
        }`}
      />

      {error && (
        <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-800 dark:text-red-300">Invalid JSON</p>
            <p className="text-xs text-red-600 dark:text-red-400 mt-1">{error}</p>
          </div>
        </div>
      )}

      <div className="mt-6 flex gap-3">
        <button
          onClick={handleVisualize}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            isDarkMode
              ? 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500'
              : 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500'
          }`}
        >
          Generate Tree
        </button>
        <button
          onClick={handleClear}
          className={`p-3 rounded-lg font-medium transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            isDarkMode
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-200 focus:ring-gray-500'
              : 'bg-gray-200 hover:bg-gray-300 text-gray-700 focus:ring-gray-400'
          }`}
          title="Clear"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
