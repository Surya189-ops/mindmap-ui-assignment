import { Maximize2, Download, Plus, FileText, ChevronDown, ChevronUp, Minimize2, Maximize } from 'lucide-react';

export const ControlPanel=({onExpandAll,onCollapseAll,onDrillDown,onDrillUp,onFitView,onAddNode,onDownload,onFullDoc})=>{
  return(
    <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-3">
      <button onClick={onExpandAll} className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
        <Maximize className="w-4 h-4"/>
        Expand All
      </button>
      <button onClick={onCollapseAll} className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
        <Minimize2 className="w-4 h-4"/>
        Collapse All
      </button>
      <button onClick={onDrillDown} className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
        <ChevronDown className="w-4 h-4"/>
        Drill Down
      </button>
      <button onClick={onDrillUp} className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
        <ChevronUp className="w-4 h-4"/>
        Drill Up
      </button>
      <button onClick={onFitView} className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
        <Maximize2 className="w-4 h-4"/>
        Fit View
      </button>
      <button onClick={onAddNode} className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
        <Plus className="w-4 h-4"/>
        Add Node
      </button>
      <button onClick={onFullDoc} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
        <FileText className="w-4 h-4"/>
        Full Documentation
      </button>
      <button onClick={onDownload} className="flex items-center gap-2 bg-cyan-700 hover:bg-cyan-800 text-white px-4 py-2 rounded-lg font-medium transition-colors">
        <Download className="w-4 h-4"/>
        Download
      </button>
    </div>
  );
};