import {type JsonNode, type NodeType } from '../types';

export function parseJsonToNodes(json: any): JsonNode[] {
  const nodes: JsonNode[] = [];
  let nodeIdCounter = 0;

  function getNodeType(value: any): NodeType {
    if (value === null || typeof value !== 'object') {
      return 'primitive';
    }
    return Array.isArray(value) ? 'array' : 'object';
  }

  function traverse(
    value: any,
    key: string,
    parentId: string | undefined,
    path: string
  ): string {
    const nodeId = `node-${nodeIdCounter++}`;
    const nodeType = getNodeType(value);

    let label = key;
    let nodeValue = value;

    if (nodeType === 'primitive') {
      const valueStr = value === null ? 'null' : String(value);
      label = `${key}: ${valueStr}`;
      nodeValue = value;
    } else if (nodeType === 'array') {
      label = `${key} [${value.length}]`;
    } else {
      label = `${key} {${Object.keys(value).length}}`;
    }

    nodes.push({
      id: nodeId,
      type: nodeType,
      label,
      value: nodeValue,
      path,
      parentId,
    });

    if (nodeType === 'object') {
      Object.entries(value).forEach(([childKey, childValue]) => {
        const childPath = path ? `${path}.${childKey}` : childKey;
        traverse(childValue, childKey, nodeId, childPath);
      });
    } else if (nodeType === 'array') {
      value.forEach((item: any, index: number) => {
        const childPath = `${path}[${index}]`;
        traverse(item, `[${index}]`, nodeId, childPath);
      });
    }

    return nodeId;
  }

  const rootType = getNodeType(json);
  traverse(json, rootType === 'array' ? 'root []' : 'root {}', undefined, '$');

  return nodes;
}

export function findNodeByPath(nodes: JsonNode[], searchPath: string): JsonNode | undefined {
  const normalizedSearch = searchPath.trim();

  if (!normalizedSearch) {
    return undefined;
  }

  return nodes.find(node => {
    const nodePath = node.path;

    if (nodePath === normalizedSearch) {
      return true;
    }

    const searchWithoutDollar = normalizedSearch.replace(/^\$\.?/, '');
    const nodePathWithoutDollar = nodePath.replace(/^\$\.?/, '');

    if (nodePathWithoutDollar === searchWithoutDollar) {
      return true;
    }

    const keyMatch = node.label.split(':')[0].trim();
    const searchKey = searchPath.split('.').pop()?.replace(/\[.*\]/, '').trim();

    if (searchKey && keyMatch.includes(searchKey)) {
      return nodePath.includes(searchWithoutDollar);
    }

    return false;
  });
}
