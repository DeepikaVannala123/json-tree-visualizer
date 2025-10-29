import { memo, useState } from 'react';
import { Handle, Position } from 'reactflow';
import { Copy, Check } from 'lucide-react';

interface CustomNodeProps {
  data: {
    label: string;
    path: string;
    value: any;
    nodeType: string;
    isDarkMode: boolean;
  };
}

function CustomNode({ data }: CustomNodeProps) {
  const [copied, setCopied] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleCopyPath = () => {
    navigator.clipboard.writeText(data.path);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="relative group"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <Handle type="target" position={Position.Top} className="w-2 h-2" />

      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="font-medium truncate">{data.label}</div>
        </div>

        <button
          onClick={handleCopyPath}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white/20 rounded"
          title="Copy path"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
        </button>
      </div>

      {showTooltip && (
        <div
          className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 rounded shadow-lg text-xs whitespace-nowrap z-50 ${
            data.isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-800 text-white'
          }`}
        >
          <div className="font-semibold mb-1">Path: {data.path}</div>
          {data.nodeType === 'primitive' && (
            <div className="text-gray-300">
              Value: {data.value === null ? 'null' : String(data.value)}
            </div>
          )}
        </div>
      )}

      <Handle type="source" position={Position.Bottom} className="w-2 h-2" />
    </div>
  );
}

export default memo(CustomNode);
