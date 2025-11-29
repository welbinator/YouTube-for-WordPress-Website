import React from 'react';
import { Layout, Settings, PlayCircle, Plus } from 'lucide-react';

const WPMockup: React.FC = () => {
  return (
    <div className="w-full h-full bg-white flex flex-col cursor-default select-none pointer-events-none">
      {/* Browser/Window Header */}
      <div className="bg-slate-100 px-4 py-3 flex items-center gap-2 border-b border-slate-200 flex-shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div className="ml-4 flex-1 bg-white rounded-md h-6 w-1/2 mx-auto border border-slate-200 text-xs flex items-center justify-center text-slate-400 font-mono">
          yourwebsite.com/wp-admin/post-new.php
        </div>
      </div>

      {/* WP Admin Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar (Fake) */}
        <div className="w-12 md:w-40 bg-slate-900 flex-shrink-0 flex flex-col items-center md:items-start py-4">
          <div className="w-8 h-8 md:w-6 md:h-6 bg-slate-700 rounded-full md:mx-4 mb-6"></div>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-8 md:w-28 h-3 bg-slate-700/50 rounded md:mx-4 mb-3"></div>
          ))}
          <div className="mt-4 w-full border-l-4 border-red-500 bg-slate-800 py-2">
            <div className="w-8 md:w-20 h-3 bg-white/20 rounded md:ml-4 mx-auto"></div>
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 bg-white flex flex-col">
          {/* Editor Toolbar */}
          <div className="h-10 border-b border-slate-200 flex items-center justify-between px-4 flex-shrink-0">
            <div className="flex items-center gap-3">
              <Plus className="text-slate-400" size={20} />
              <div className="text-xs font-medium text-slate-400">Saved</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-xs text-slate-400">Preview</div>
              <div className="bg-blue-600 text-white text-xs px-2 py-1 rounded font-medium opacity-90">Update</div>
              <Settings className="text-slate-400" size={16} />
            </div>
          </div>

          {/* Gutenberg Canvas */}
          <div className="flex-1 p-6 md:p-8 bg-slate-50 relative overflow-hidden flex flex-col items-center">
            <div className="bg-white shadow-sm border border-slate-100 w-full h-full max-w-3xl p-6 rounded-sm">
              <div className="h-8 w-2/3 bg-slate-100 rounded mb-6"></div>
              <div className="space-y-2 mb-8">
                <div className="h-2 w-full bg-slate-50 rounded"></div>
                <div className="h-2 w-5/6 bg-slate-50 rounded"></div>
              </div>
              
              {/* The "Block" Visual */}
              <div className="border-2 border-blue-500 rounded relative group ring-4 ring-blue-500/10">
                {/* Block Handle */}
                <div className="absolute -top-3 left-4 bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded flex items-center gap-1 uppercase font-bold tracking-wider shadow-sm">
                  <Layout size={10} /> YouTube Feed
                </div>

                <div className="p-3 bg-slate-50/50">
                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="bg-white rounded border border-slate-200 overflow-hidden shadow-sm">
                        <div className="bg-slate-200 aspect-video relative flex items-center justify-center">
                            <PlayCircle className="text-slate-400 opacity-50" size={24} />
                        </div>
                        <div className="p-2 space-y-1.5">
                            <div className="h-2 bg-slate-200 rounded w-3/4"></div>
                            <div className="h-1.5 bg-slate-100 rounded w-1/2"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Block Controls overlay */}
                <div className="absolute top-2 right-2 flex gap-1">
                   <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                   <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                   <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WPMockup;