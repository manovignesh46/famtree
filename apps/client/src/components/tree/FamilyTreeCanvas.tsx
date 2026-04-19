import { useCallback, useEffect, useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Panel,
} from 'reactflow';
import type { Connection, Edge } from 'reactflow';
import 'reactflow/dist/style.css';

import { useFamilyStore } from '../../store/useFamilyStore';
import { getLayoutedElements } from '../../lib/layout';
import FamilyNode from './FamilyNode';
import { Maximize, Search } from 'lucide-react';

const nodeTypes = {
  familyNode: FamilyNode,
};

const FamilyTreeCanvas = () => {
  const { people, fetchData } = useFamilyStore();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onAddRelative = useCallback((type: string, person: any) => {
    console.log('Add relative:', type, 'to', person);
    // TODO: Open detailed modal
  }, []);

  useEffect(() => {
    if (people.length > 0) {
      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(people);
      
      // Inject callbacks into node data
      const nodesWithCallbacks = layoutedNodes.map(node => ({
        ...node,
        data: { ...node.data, onAddRelative }
      }));
      
      setNodes(nodesWithCallbacks);
      setEdges(layoutedEdges);
    }
  }, [people, setNodes, setEdges, onAddRelative]);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="w-screen h-screen bg-background relative overflow-hidden">
      <header className="absolute top-0 left-0 right-0 z-50 px-8 py-8 flex justify-between items-center bg-gradient-to-b from-background via-background/80 to-transparent pointer-events-none">
        <div className="pointer-events-auto">
          <h1 className="text-4xl font-heading font-bold text-foreground tracking-tight">AncestryFlow</h1>
          <p className="text-muted-foreground font-sans tracking-wide uppercase text-[10px] font-bold mt-1 opacity-60">Visual Genealogy Interface</p>
        </div>
        
        <div className="flex gap-4 pointer-events-auto items-center">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-brand transition-colors" />
            <input 
              type="text" 
              placeholder="Search ancestors..." 
              className="pl-12 pr-6 py-3 rounded-2xl glass focus:outline-none focus:ring-2 focus:ring-brand/30 text-sm w-64 transition-all focus:w-80"
            />
          </div>
          <button className="px-8 py-3 rounded-2xl bg-brand text-brand-foreground font-bold text-sm transition-all hover:opacity-90 active:scale-95 shadow-2xl shadow-brand/40 uppercase tracking-widest">
            Export JSON
          </button>
        </div>
      </header>


      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.05}
        maxZoom={1.5}
        className="bg-background"
      >
        <Background 
          color="oklch(0.6 0.25 280)" 
          gap={40} 
          size={1} 
          variant={Background.Dots}
          className="opacity-[0.03]"
        />
        
        <Controls 
          position="bottom-right"
          showInteractive={false}
        />
        
        <MiniMap 
          nodeColor="oklch(0.6 0.25 280)"
          maskColor="oklch(0 0 0 / 0.5)"
          strokeWidth={0}
        />

        <Panel position="bottom-left" className="mb-8 ml-8 flex gap-3">
            <button 
                onClick={() => fetchData()}
                className="w-14 h-14 rounded-2xl glass hover:bg-white/10 transition-all flex items-center justify-center group active:scale-90"
                title="Refresh Tree"
            >
                <Maximize className="w-6 h-6 text-foreground/70 group-hover:text-brand transition-colors" />
            </button>
        </Panel>

      </ReactFlow>
    </div>
  );
};

export default FamilyTreeCanvas;
