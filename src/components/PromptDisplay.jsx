import React from 'react';
import { Copy, Save } from 'lucide-react';

const PromptDisplay = ({ prompt, onCopy, onSave, selectionCount, savedCount }) => {
  return (
    <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-6 sticky top-8">
      <h3 className="text-lg font-bold text-purple-300 mb-4">Generated Prompt</h3>
      
      <div className="bg-slate-950/50 rounded-xl p-4 min-h-[300px] max-h-[500px] overflow-y-auto border border-purple-500/20">
        {prompt ? (
          <p className="text-sm text-purple-200 leading-relaxed whitespace-pre-line">
            {prompt}
          </p>
        ) : (
          <p className="text-sm text-purple-400/50 italic">
            Your generated prompt will appear here...
          </p>
        )}
      </div>

      {prompt && (
        <div className="flex gap-2 mt-4">
          <button
            onClick={onCopy}
            className="flex-1 px-4 py-3 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-xl text-purple-300 transition-all flex items-center justify-center gap-2"
          >
            <Copy className="w-4 h-4" />
            Copy
          </button>
          <button
            onClick={onSave}
            className="flex-1 px-4 py-3 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-xl text-purple-300 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="bg-purple-500/10 rounded-xl p-4 border border-purple-500/20">
          <div className="text-2xl font-bold text-purple-300">{selectionCount}</div>
          <div className="text-xs text-purple-400/70 mt-1">Selected</div>
        </div>
        <div className="bg-pink-500/10 rounded-xl p-4 border border-pink-500/20">
          <div className="text-2xl font-bold text-pink-300">{savedCount}</div>
          <div className="text-xs text-pink-400/70 mt-1">Saved</div>
        </div>
      </div>
    </div>
  );
};

export default PromptDisplay;