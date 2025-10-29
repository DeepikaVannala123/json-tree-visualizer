import {type Node, type Edge } from 'reactflow';

interface TreeNode {
  id: string;
  children: TreeNode[];
  width: number;
  height: number;
}

export function layoutNodes(nodes: Node[], edges: Edge[]): Node[] {
  const nodeMap = new Map<string, Node>();
  nodes.forEach((node) => nodeMap.set(node.id, node));

  const childrenMap = new Map<string, string[]>();
  edges.forEach((edge) => {
    const children = childrenMap.get(edge.source) || [];
    children.push(edge.target);
    childrenMap.set(edge.source, children);
  });

  const rootNodes = nodes.filter((node) => {
    return !edges.some((edge) => edge.target === node.id);
  });

  const HORIZONTAL_SPACING = 200;
  const VERTICAL_SPACING = 100;

  function calculateSubtreeWidth(nodeId: string, memo: Map<string, number>): number {
    if (memo.has(nodeId)) {
      return memo.get(nodeId)!;
    }

    const children = childrenMap.get(nodeId) || [];
    if (children.length === 0) {
      memo.set(nodeId, 1);
      return 1;
    }

    const subtreeWidth = children.reduce(
      (sum, childId) => sum + calculateSubtreeWidth(childId, memo),
      0
    );
    memo.set(nodeId, subtreeWidth);
    return subtreeWidth;
  }

  function positionNode(
    nodeId: string,
    x: number,
    y: number,
    widthMemo: Map<string, number>
  ) {
    const node = nodeMap.get(nodeId);
    if (!node) return;

    node.position = { x, y };

    const children = childrenMap.get(nodeId) || [];
    if (children.length === 0) return;

    const subtreeWidth = calculateSubtreeWidth(nodeId, widthMemo);
    let currentX = x - ((subtreeWidth - 1) * HORIZONTAL_SPACING) / 2;

    children.forEach((childId) => {
      const childWidth = calculateSubtreeWidth(childId, widthMemo);
      const childX = currentX + ((childWidth - 1) * HORIZONTAL_SPACING) / 2;
      positionNode(childId, childX, y + VERTICAL_SPACING, widthMemo);
      currentX += childWidth * HORIZONTAL_SPACING;
    });
  }

  const widthMemo = new Map<string, number>();
  rootNodes.forEach((rootNode) => {
    calculateSubtreeWidth(rootNode.id, widthMemo);
  });

  let currentX = 0;
  rootNodes.forEach((rootNode) => {
    const subtreeWidth = calculateSubtreeWidth(rootNode.id, widthMemo);
    const rootX = currentX + ((subtreeWidth - 1) * HORIZONTAL_SPACING) / 2;
    positionNode(rootNode.id, rootX, 0, widthMemo);
    currentX += subtreeWidth * HORIZONTAL_SPACING;
  });

  return Array.from(nodeMap.values());
}
