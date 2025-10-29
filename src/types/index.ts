export type NodeType = 'object' | 'array' | 'primitive' | 'root';

export interface JsonNode {
  id: string;
  type: NodeType;
  label: string;
  value?: any;
  path: string;
  parentId?: string;
}
