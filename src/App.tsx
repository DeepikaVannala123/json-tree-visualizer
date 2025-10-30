import { useState } from 'react';
import JsonInput from './components/JsonInput';
import TreeVisualizer from './components/TreeVisualizer';
import Header from './components/Header';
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
      <Header isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode(!isDarkMode)} />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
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
