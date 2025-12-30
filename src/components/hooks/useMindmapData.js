import { useState, useCallback, useEffect } from 'react';
import { useNodesState, useEdgesState } from 'reactflow';
import { calculateNodePositions, findNodeInTree, addNodeToTree, updateNodeInTree } from '../utils/nodeCalculations';

export const useMindmapData=(initialData)=>{
  const [selectedNode,setSelectedNode]=useState(null);
  const [collapsedNodes,setCollapsedNodes]=useState(new Set());
  const [mindmapDataState,setMindmapDataState]=useState(initialData);
  const initialCalculation=calculateNodePositions(mindmapDataState);
  const [nodes,setNodes,onNodesChange]=useNodesState(initialCalculation.nodes);
  const [edges,setEdges,onEdgesChange]=useEdgesState(initialCalculation.edges);
  const updateMindmap=useCallback((data)=>{
    const{nodes:newNodes,edges:newEdges}=calculateNodePositions(data);
    const visibleNodes=newNodes.filter(node=>{
      let current=node.id;
      while(current){
        if(collapsedNodes.has(current)) return false;
        const parent=newEdges.find(e=>e.target===current);
        current=parent?.source;
      }
      return true;
    });
    const visibleNodeIds=new Set(visibleNodes.map(n=>n.id));
    const visibleEdges=newEdges.filter(edge=>visibleNodeIds.has(edge.source) && visibleNodeIds.has(edge.target));
    setNodes(visibleNodes);
    setEdges(visibleEdges);
  },[collapsedNodes,setNodes,setEdges]);
  useEffect(()=>{
    updateMindmap(mindmapDataState);
  },[collapsedNodes,mindmapDataState,updateMindmap]);
  const handleNodeClick=useCallback((event,node)=>{
    setSelectedNode(node.data.fullData);
    const nodeId=node.id;
    setCollapsedNodes(prev=>{
      const newSet=new Set(prev);
      if(newSet.has(nodeId)){
        newSet.delete(nodeId);
      }else{
        const hasChildren=mindmapDataState.id===nodeId?mindmapDataState.children?.length>0:findNodeInTree(mindmapDataState,nodeId)?.children?.length>0;
        if(hasChildren){
          newSet.add(nodeId);
        }
      }
      return newSet;
    });
  },[mindmapDataState]);
  const handleExpandAll=()=>{
    setCollapsedNodes(new Set());
  };
  const handleCollapseAll=()=>{
    const allNodeIds=nodes.filter(n=>n.data.fullData.children?.length>0).map(n=>n.id);
    setCollapsedNodes(new Set(allNodeIds));
  };
  const handleDrillDown=()=>{
    if(selectedNode && selectedNode.children && selectedNode.children.length>0){
      setCollapsedNodes(prev=>{
        const newSet=new Set(prev);
        newSet.delete(selectedNode.id);
        return newSet;
      });
    }
  };
  const handleDrillUp=()=>{
    if(selectedNode){
      setCollapsedNodes(prev=>new Set(prev).add(selectedNode.id));
    }
  };
  const handleAddNode=()=>{
    if(!selectedNode) return;
    const newNode={
      id:`node-${Date.now()}`,
      label:'New Node',
      summary:'This is a new node. Click edit to update the summary.',
      color:'#FCD34D',
      children:[]
    };
    const newData=JSON.parse(JSON.stringify(mindmapDataState));
    addNodeToTree(newData,selectedNode.id,newNode);
    setMindmapDataState(newData);
  };
  const handleEdit=(nodeId,newSummary)=>{
    const newData=JSON.parse(JSON.stringify(mindmapDataState));
    updateNodeInTree(newData,nodeId,newSummary);
    setMindmapDataState(newData);
    if(selectedNode && selectedNode.id===nodeId){
      setSelectedNode({...selectedNode,summary:newSummary});
    }
  };
  const handleDownload=()=>{
    const dataStr=JSON.stringify(mindmapDataState,null,2);
    const dataBlob=new Blob([dataStr],{type:'application/json'});
    const url=URL.createObjectURL(dataBlob);
    const link=document.createElement('a');
    link.href=url;
    link.download='mindmap-data.json';
    link.click();
    URL.revokeObjectURL(url);
  };
  return{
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
  };
};