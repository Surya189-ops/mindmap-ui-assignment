import { MarkerType } from 'reactflow';

const nodeWidth=180;
const nodeHeight=80;
const levelSpacing=220;
const siblingSpacing=350;

export const calculateNodePositions=(node,level=0,parentX=0,parentY=0,index=0,siblingsCount=1,parentNode=null)=>{
  const nodes=[];
  const edges=[];
  let x=parentX;
  let y=parentY;
  if(level===0){
    x=600;
    y=200;
  }else{
    const childrenCount=node.children?.length || 0;
    const spacing=childrenCount>3?380:siblingSpacing;
    const totalWidth=(siblingsCount-1)*spacing;
    const startX=parentX-totalWidth/2;
    x=startX+index*spacing;
    y=parentY+levelSpacing;
  }
  const nodeSize=node.size==='large'?'large':'medium';
  const nodeDimensions=nodeSize==='large'?{width:200,height:200}:{width:nodeWidth,height:nodeHeight};
  nodes.push({
    id:node.id,
    data:{
      label:node.label,
      summary:node.summary,
      fullData:node
    },
    position:{x:x-nodeDimensions.width/2,y:y-nodeDimensions.height/2},
    style:{
      background:node.color||'#93C5FD',
      color:node.color==='#FCD34D'||node.color==='#E9D5FF'?'#000':'#333',
      border:'2px solid #4B5563',
      borderRadius:nodeSize==='large'?'50%':'50px',
      padding:'16px',
      fontSize:nodeSize==='large'?'22px':'16px',
      fontWeight:'600',
      width:`${nodeDimensions.width}px`,
      height:`${nodeDimensions.height}px`,
      display:'flex',
      alignItems:'center',
      justifyContent:'center',
      textAlign:'center',
      boxShadow:'0 4px 6px rgba(0,0,0,0.3)'
    },
    type:'default'
  });
  if(node.children && node.children.length>0){
    node.children.forEach((child,idx)=>{
      const childResult=calculateNodePositions(child,level+1,x,y,idx,node.children.length,node);
      nodes.push(...childResult.nodes);
      edges.push(...childResult.edges);
      edges.push({
        id:`${node.id}-${child.id}`,
        source:node.id,
        target:child.id,
        type:'smoothstep',
        animated:false,
        style:{stroke:'#64748B',strokeWidth:2},
        markerEnd:{type:MarkerType.ArrowClosed,color:'#64748B'}
      });
    });
  }
  return{nodes,edges};
};

export const findNodeInTree=(tree,nodeId)=>{
  if(tree.id===nodeId) return tree;
  if(tree.children){
    for(const child of tree.children){
      const found=findNodeInTree(child,nodeId);
      if(found) return found;
    }
  }
  return null;
};

export const addNodeToTree=(tree,parentId,newNode)=>{
  if(tree.id===parentId){
    if(!tree.children) tree.children=[];
    tree.children.push(newNode);
    return true;
  }
  if(tree.children){
    for(const child of tree.children){
      if(addNodeToTree(child,parentId,newNode)) return true;
    }
  }
  return false;
};

export const updateNodeInTree=(tree,nodeId,newSummary)=>{
  if(tree.id===nodeId){
    tree.summary=newSummary;
    return true;
  }
  if(tree.children){
    for(const child of tree.children){
      if(updateNodeInTree(child,nodeId,newSummary)) return true;
    }
  }
  return false;
};