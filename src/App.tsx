import { useState } from 'react';
import JsonInput from './components/JsonInput';
import TreeVisualizer from './components/TreeVisualizer';
import { type JsonNode } from './types';
import { parseJsonToNodes } from './utils/jsonParser';

function App() {
  const [nodes, setNodes] = useState<JsonNode[]>([]);
  const [searchPath, setSearchPath] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleVisualize = (jsonString: string) => {
    try {
      const parsedJson = JSON.parse(jsonString);
      const treeNodes = parseJsonToNodes(parsedJson);
      setNodes(treeNodes);
      setSearchPath('');
    } catch (error) {
      console.error('Failed to parse JSON:', error);
    }
  };

  const handleClear = () => {
    setNodes([]);
    setSearchPath('');
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className={`text-4xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              JSON Tree Visualizer
            </h1>
            <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Visualize and explore JSON data as an interactive tree
            </p>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-3 rounded-lg transition-colors ${
              isDarkMode
                ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <JsonInput
              onVisualize={handleVisualize}
              onClear={handleClear}
              isDarkMode={isDarkMode}
            />
          </div>

          <div className="lg:col-span-2">
            <TreeVisualizer
              nodes={nodes}
              searchPath={searchPath}
              onSearchChange={setSearchPath}
              isDarkMode={isDarkMode}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
