import React, { useState } from 'react';
import { ChevronDown, Plus, Settings } from 'lucide-react';

function WorkspaceSelector({ workspaces, currentWorkspace, onSelectWorkspace, onCreateWorkspace, onEditWorkspace, darkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-body font-medium border transition-all duration-200 ${
          darkMode
            ? 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
        }`}
      >
        <span className="max-w-[200px] truncate">
          {currentWorkspace ? currentWorkspace.name : 'Select Workspace'}
        </span>
        <ChevronDown size={16} />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className={`absolute top-full left-0 mt-2 w-64 rounded-lg shadow-lg border z-50 ${
            darkMode
              ? 'bg-slate-800 border-slate-700'
              : 'bg-white border-slate-200'
          }`}>
            <div className="p-2">
              <button
                onClick={() => {
                  onCreateWorkspace();
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-body transition-colors duration-200 ${
                  darkMode
                    ? 'text-slate-300 hover:bg-slate-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Plus size={16} />
                <span>Create Workspace</span>
              </button>
            </div>
            
            <div className={`border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
              <div className="max-h-64 overflow-y-auto p-2">
                {workspaces.length === 0 ? (
                  <div className={`text-center py-4 text-caption ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    No workspaces yet
                  </div>
                ) : (
                  workspaces.map((workspace) => (
                    <div
                      key={workspace.id}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200 ${
                        currentWorkspace?.id === workspace.id
                          ? darkMode
                            ? 'bg-blue-900/50 text-blue-300'
                            : 'bg-blue-50 text-blue-700'
                          : darkMode
                            ? 'text-slate-300 hover:bg-slate-700'
                            : 'text-slate-700 hover:bg-slate-50'
                      }`}
                      onClick={() => {
                        onSelectWorkspace(workspace);
                        setIsOpen(false);
                      }}
                    >
                      <span className="flex-1 truncate text-body">{workspace.name}</span>
                      {currentWorkspace?.id === workspace.id && (
                        <Settings
                          size={14}
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditWorkspace(workspace);
                            setIsOpen(false);
                          }}
                          className="cursor-pointer"
                        />
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default WorkspaceSelector;

