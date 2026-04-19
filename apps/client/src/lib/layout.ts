import dagre from 'dagre';
import type { Node, Edge } from 'reactflow';
import type { Person } from '../types/family';

const nodeWidth = 280;
const nodeHeight = 180;

export const getLayoutedElements = (people: Person[]) => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setGraph({ rankdir: 'TB', nodesep: 150, ranksep: 200 });
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  people.forEach((p) => {
    dagreGraph.setNode(p.id, { width: nodeWidth, height: nodeHeight });
  });

  const edges: Edge[] = [];
  people.forEach((p) => {
    if (p.father_id) {
      edges.push({ id: `e-${p.father_id}-${p.id}`, source: p.father_id, target: p.id, animated: true });
      dagreGraph.setEdge(p.father_id, p.id);
    }
    if (p.mother_id) {
      edges.push({ id: `e-${p.mother_id}-${p.id}`, source: p.mother_id, target: p.id, animated: true });
      dagreGraph.setEdge(p.mother_id, p.id);
    }
    
    // Partner edges (purely visual in direct tree layouts)
    p.partner_ids.forEach(partnerId => {
      if (p.id < partnerId) {
        edges.push({ 
          id: `e-${p.id}-${partnerId}`, 
          source: p.id, 
          target: partnerId, 
          type: 'simplebezier', 
          style: { strokeDasharray: '5,5', stroke: 'rgba(255,255,255,0.3)' } 
        });
      }
    });
  });

  dagre.layout(dagreGraph);

  const layoutedNodes: Node[] = people.map((p) => {
    const nodeWithPosition = dagreGraph.node(p.id);
    return {
      id: p.id,
      type: 'familyNode',
      data: { person: p },
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
};
