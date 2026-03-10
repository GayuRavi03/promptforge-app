import React from 'react';
import { Image, User, Mountain, Save } from 'lucide-react';

const iconMap = {
  Image: Image,
  User: User,
  Mountain: Mountain
};

const CategoryNav = ({ categories, activeCategory, onCategoryChange, savedCount }) => {
  return (
    <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-purple-500/20 p-6 sticky top-8">
      <h2 className="text-lg font-bold text-purple-300 mb-4">Categories</h2>
      
      <div className="space-y-2">
        {Object.entries(categories).map(([key, cat]) => {
          const Icon = iconMap[cat.icon];
          return (
            <button
              key={key}
              onClick={() => onCategoryChange(key)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeCategory === key
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-slate-800/50 text-purple-300 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{cat.name}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-bold text-purple-300 mb-3 flex items-center gap-2">
          <Save className="w-4 h-4" />
          Saved ({savedCount})
        </h3>
      </div>
    </div>
  );
};

export default CategoryNav;