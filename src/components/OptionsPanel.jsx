import React from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';

const OptionsPanel = ({ category, selections, onSelection, onGenerate, onClear }) => {
  return (
    <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-8">
      <h2 className="text-2xl font-bold text-purple-300 mb-6">{category.name}</h2>
      
      <div className="space-y-6">
        {Object.entries(category.options).map(([optionKey, option]) => (
          <div key={optionKey} className="space-y-3">
            <label className="block text-sm font-semibold text-purple-300">
              {option.label}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {option.choices.map((choice) => (
                <button
                  key={choice}
                  onClick={() => onSelection(optionKey, choice)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    selections[optionKey] === choice
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                      : 'bg-slate-800/50 text-purple-300 hover:bg-slate-800 hover:scale-105'
                  }`}
                >
                  {choice}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mt-8">
        <button
          onClick={onGenerate}
          className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-xl shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Generate Prompt
        </button>
        <button
          onClick={onClear}
          className="px-6 py-4 bg-slate-800/50 hover:bg-slate-800 text-purple-300 font-medium rounded-xl transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-5 h-5" />
          Clear
        </button>
      </div>
    </div>
  );
};

export default OptionsPanel;