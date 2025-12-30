import ReactFlow, { Background, Controls, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';
import { ControlPanel } from './ControlPanel';
import { SidePanel } from './SidePanel';
import { useMindmapData } from './hooks/useMindmapData';
import mindmapData from '../data/mindmapData.json';

export const MindMap=()=>{
  const{
    nodes,
    edges,
    selectedNode,
    setSelectedNode,
    onNodesChange,
    onEdgesChange,
    handleNodeClick,
    handleExpandAll,
    handleCollapseAll,
    handleDrillDown,
    handleDrillUp,
    handleAddNode,
    handleEdit,
    handleDownload
  }=useMindmapData(mindmapData);
  const handleFitView=()=>{
    window.dispatchEvent(new Event('fitview'));
  };
  const handleFullDoc=()=>{
    alert('Full Documentation feature - This would open a detailed documentation view');
  };
  return(
    <div className="w-screen h-screen bg-gradient-to-br from-gray-800 to-gray-900">
      <ControlPanel onExpandAll={handleExpandAll} onCollapseAll={handleCollapseAll} onDrillDown={handleDrillDown} onDrillUp={handleDrillUp} onFitView={handleFitView} onAddNode={handleAddNode} onDownload={handleDownload} onFullDoc={handleFullDoc}/>
      <SidePanel selectedNode={selectedNode} onEdit={handleEdit} onClose={()=>setSelectedNode(null)}/>
      <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onNodeClick={handleNodeClick} fitView>
        <Background color="#374151" gap={16}/>
        <Controls/>
        <MiniMap nodeColor={(node)=>node.style?.background||'#93C5FD'} maskColor="rgba(0,0,0,0.6)"/>
      </ReactFlow>
    </div>
  );
};