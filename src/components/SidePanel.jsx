import { Edit2, Sun, X } from 'lucide-react';
import { useState } from 'react';

export const SidePanel=({selectedNode,onEdit,onClose})=>{
  const [isEditing,setIsEditing]=useState(false);
  const [editedSummary,setEditedSummary]=useState('');
  const handleEdit=()=>{
    setIsEditing(true);
    setEditedSummary(selectedNode?.summary || '');
  };
  const handleSave=()=>{
    if(onEdit && selectedNode){
      onEdit(selectedNode.id,editedSummary);
    }
    setIsEditing(false);
  };
  const handleCancel=()=>{
    setIsEditing(false);
    setEditedSummary('');
  };
  if(!selectedNode) return null;
  return(
    <div className="absolute top-4 right-4 w-96 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl shadow-2xl z-10">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-white text-2xl font-bold">Architecture Documentation</h2>
            <p className="text-indigo-200 text-sm mt-1">Interactive component visualization</p>
          </div>
          <div className="flex gap-2">
            <button className="bg-yellow-500 hover:bg-yellow-600 p-2 rounded-full transition-colors">
              <Sun className="w-5 h-5 text-white"/>
            </button>
            <button onClick={onClose} className="bg-red-500 hover:bg-red-600 p-2 rounded-full transition-colors">
              <X className="w-5 h-5 text-white"/>
            </button>
          </div>
        </div>
      </div>
      <div className="bg-gray-800 rounded-b-2xl p-6">
        <div className="mb-4">
          <span className="text-indigo-400 text-sm font-medium">Root</span>
        </div>
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-indigo-400 text-xl font-semibold">{selectedNode.label}</h3>
            {!isEditing && (
              <button onClick={handleEdit} className="text-orange-500 hover:text-orange-400 transition-colors">
                <Edit2 className="w-5 h-5"/>
              </button>
            )}
          </div>
          <div className="mb-2">
            <span className="text-white font-semibold text-sm">SUMMARY:</span>
          </div>
          {isEditing?(
            <div>
              <textarea value={editedSummary} onChange={(e)=>setEditedSummary(e.target.value)} className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:border-indigo-500 focus:outline-none min-h-[120px]" />
              <div className="flex gap-2 mt-3">
                <button onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Save
                </button>
                <button onClick={handleCancel} className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          ):(
            <p className="text-gray-300 text-sm leading-relaxed">{selectedNode.summary}</p>
          )}
        </div>
      </div>
    </div>
  );
};