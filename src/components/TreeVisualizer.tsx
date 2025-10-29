import { useCallback, useEffect, useMemo, useState } from 'react';
import ReactFlow, {
  type Node,
 type Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MiniMap,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { type JsonNode } from '../types';
import { findNodeByPath } from '../utils/jsonParser';
import CustomNode from './CustomNode';
import SearchBar from './SearchBar';
import { layoutNodes } from '../utils/layoutNodes';
import { Download, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { toPng } from 'html-to-image';

interface TreeVisualizerProps {
  nodes: JsonNode[];
  searchPath: string;
  onSearchChange: (path: string) => void;
  isDarkMode: boolean;
}

const nodeTypes = {
  custom: CustomNode,
};

export default function TreeVisualizer({
  nodes: jsonNodes,
  searchPath,
  onSearchChange,
  isDarkMode,
}: TreeVisualizerProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [searchResult, setSearchResult] = useState<string | null>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

  const getNodeColor = (type: string, isHighlighted: boolean) => {
    if (isHighlighted) {
      return isDarkMode ? '#fbbf24' : '#f59e0b';
    }

    switch (type) {
      case 'object':
      case 'root':
        return isDarkMode ? '#6366f1' : '#8b5cf6';
      case 'array':
        return isDarkMode ? '#10b981' : '#059669';
      case 'primitive':
        return isDarkMode ? '#f97316' : '#ea580c';
      default:
        return isDarkMode ? '#6b7280' : '#9ca3af';
    }
  };

  useEffect(() => {
    if (jsonNodes.length === 0) {
      setNodes([]);
      setEdges([]);
      setSearchResult(null);
      return;
    }

    const highlightedNodeId = searchPath
      ? findNodeByPath(jsonNodes, searchPath)?.id
      : null;

    if (searchPath) {
      setSearchResult(highlightedNodeId ? 'Match found' : 'No match found');
    } else {
      setSearchResult(null);
    }

    const flowNodes: Node[] = jsonNodes.map((node) => ({
      id: node.id,
      type: 'custom',
      position: { x: 0, y: 0 },
      data: {
        label: node.label,
        path: node.path,
        value: node.value,
        nodeType: node.type,
        isDarkMode,
      },
      style: {
        background: getNodeColor(node.type, node.id === highlightedNodeId),
        color: 'white',
        border: node.id === highlightedNodeId ? '3px solid #fbbf24' : 'none',
        borderRadius: '8px',
        padding: '10px',
        fontSize: '14px',
        fontWeight: '500',
        minWidth: '150px',
        boxShadow: node.id === highlightedNodeId
          ? '0 0 20px rgba(251, 191, 36, 0.5)'
          : '0 4px 6px rgba(0, 0, 0, 0.1)',
      },
    }));

    const flowEdges: Edge[] = jsonNodes
      .filter((node) => node.parentId)
      .map((node) => ({
        id: `edge-${node.parentId}-${node.id}`,
        source: node.parentId!,
        target: node.id,
        type: 'smoothstep',
        animated: node.id === highlightedNodeId,
        style: {
          stroke: isDarkMode ? '#4b5563' : '#d1d5db',
          strokeWidth: node.id === highlightedNodeId ? 3 : 2,
        },
      }));

    const layoutedNodes = layoutNodes(flowNodes, flowEdges);
    setNodes(layoutedNodes);
    setEdges(flowEdges);

    if (highlightedNodeId && reactFlowInstance) {
      setTimeout(() => {
        const node = layoutedNodes.find((n) => n.id === highlightedNodeId);
        if (node) {
          reactFlowInstance.setCenter(node.position.x + 75, node.position.y + 20, {
            zoom: 1.2,
            duration: 800,
          });
        }
      }, 100);
    }
  }, [jsonNodes, searchPath, isDarkMode, reactFlowInstance]);

  const handleDownloadImage = useCallback(() => {
    const viewportElement = document.querySelector('.react-flow__viewport') as HTMLElement;
    if (viewportElement) {
      toPng(viewportElement, {
        backgroundColor: isDarkMode ? '#111827' : '#ffffff',
        filter: (node) => {
          return !node.classList?.contains('react-flow__controls') &&
                 !node.classList?.contains('react-flow__minimap') &&
                 !node.classList?.contains('react-flow__panel');
        },
      }).then((dataUrl) => {
        const link = document.createElement('a');
        link.download = 'json-tree.png';
        link.href = dataUrl;
        link.click();
      });
    }
  }, [isDarkMode]);

  const handleZoomIn = () => {
    if (reactFlowInstance) {
      reactFlowInstance.zoomIn({ duration: 300 });
    }
  };

  const handleZoomOut = () => {
    if (reactFlowInstance) {
      reactFlowInstance.zoomOut({ duration: 300 });
    }
  };

  const handleFitView = () => {
    if (reactFlowInstance) {
      reactFlowInstance.fitView({ padding: 0.2, duration: 300 });
    }
  };

  return (
    <div className={`rounded-xl shadow-lg h-[600px] overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className={`p-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <SearchBar
          searchPath={searchPath}
          onSearchChange={onSearchChange}
          searchResult={searchResult}
          isDarkMode={isDarkMode}
        />
      </div>

      <div className="h-[calc(100%-80px)]">
        {nodes.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className={`text-6xl mb-4 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`}>
                📊
              </div>
              <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Enter JSON to visualize
              </p>
              <p className={`text-sm mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                Your tree will appear here
              </p>
            </div>
          </div>
        ) : (
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onInit={setReactFlowInstance}
            nodeTypes={nodeTypes}
            fitView
            minZoom={0.1}
            maxZoom={2}
            className={isDarkMode ? 'dark-theme' : 'light-theme'}
          >
            <Background color={isDarkMode ? '#374151' : '#e5e7eb'} gap={16} />
            <Controls showInteractive={false} />
            <MiniMap
              nodeColor={(node) => node.style?.background as string}
              className={isDarkMode ? 'dark-minimap' : 'light-minimap'}
            />
            <Panel position="top-right" className="flex gap-2">
              <button
                onClick={handleZoomIn}
                className={`p-2 rounded shadow-lg transition-colors ${
                  isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-white hover:bg-gray-100 text-gray-700'
                }`}
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={handleZoomOut}
                className={`p-2 rounded shadow-lg transition-colors ${
                  isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-white hover:bg-gray-100 text-gray-700'
                }`}
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={handleFitView}
                className={`p-2 rounded shadow-lg transition-colors ${
                  isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-white hover:bg-gray-100 text-gray-700'
                }`}
                title="Fit View"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
              <button
                onClick={handleDownloadImage}
                className={`p-2 rounded shadow-lg transition-colors ${
                  isDarkMode
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
                title="Download as Image"
              >
                <Download className="w-4 h-4" />
              </button>
            </Panel>
          </ReactFlow>
        )}
      </div>
    </div>
  );
}
