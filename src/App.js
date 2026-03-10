import React, { useState } from 'react';
import { Sparkles, LogOut, User } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import categories from './data/categories';
import CategoryNav from './components/CategoryNav';
import OptionsPanel from './components/OptionsPanel';
import PromptDisplay from './components/PromptDisplay';
import { generatePrompt } from './utils/promptGenerator';
import { savePrompt, getSavedPrompts } from './utils/storage';

// ─── Dashboard (only shown when logged in) ───────────────────────────────────
const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [activeCategory, setActiveCategory] = useState('image');
  const [selections, setSelections] = useState({});
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [savedPrompts, setSavedPrompts] = useState(getSavedPrompts());
  const [showToast, setShowToast] = useState({ visible: false, message: '', type: '' });

  const showNotification = (message, type = 'success') => {
    setShowToast({ visible: true, message, type });
    setTimeout(() => setShowToast({ visible: false, message: '', type: '' }), 3000);
  };

  const handleSelection = (optionKey, value) => {
    setSelections(prev => ({
      ...prev,
      [activeCategory]: {
        ...prev[activeCategory],
        [optionKey]: prev[activeCategory]?.[optionKey] === value ? undefined : value
      }
    }));
  };

  const handleGenerate = () => {
    const currentSelections = selections[activeCategory] || {};
    const prompt = generatePrompt(activeCategory, currentSelections, categories);
    setGeneratedPrompt(prompt);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPrompt);
    showNotification('Prompt copied to clipboard!');
  };

  const handleSave = () => {
    if (generatedPrompt && savePrompt(generatedPrompt)) {
      setSavedPrompts(getSavedPrompts());
      showNotification('Prompt saved successfully!');
    }
  };

  const handleClear = () => {
    setSelections(prev => ({ ...prev, [activeCategory]: {} }));
    setGeneratedPrompt('');
  };

  const currentSelections = selections[activeCategory] || {};

  return (
    <div className="min-h-screen bg-[#0a0a0f]">

      {/* Toast Notification */}
      {showToast.visible && (
        <div className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-2xl text-white text-sm font-medium shadow-2xl transition-all ${
          showToast.type === 'error' ? 'bg-red-500' : 'bg-gradient-to-r from-violet-600 to-fuchsia-600'
        }`}>
          {showToast.message}
        </div>
      )}

      {/* Header */}
      <header className="border-b border-zinc-800/80 bg-zinc-900/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl shadow-lg shadow-violet-500/20">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight">
                  Prompt<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Forge</span>
                </h1>
                <p className="text-zinc-600 text-xs">AI Prompt Generation System</p>
              </div>
            </div>

            {/* User Info + Logout */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-zinc-800/50 border border-zinc-700/50 rounded-xl px-4 py-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                  <User className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-zinc-300 text-sm font-medium">{currentUser?.name}</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-800/50 border border-zinc-700/50 hover:border-red-500/40 hover:bg-red-500/10 rounded-xl text-zinc-400 hover:text-red-400 text-sm transition-all"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Banner */}
        <div className="mb-8 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 rounded-2xl px-6 py-4">
          <p className="text-zinc-300 text-sm">
            👋 Welcome back, <span className="text-violet-300 font-semibold">{currentUser?.name}</span>! Start generating your AI prompts below.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-3">
            <CategoryNav
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              savedCount={savedPrompts.length}
            />
          </div>

          <div className="col-span-6">
            <OptionsPanel
              category={categories[activeCategory]}
              selections={currentSelections}
              onSelection={handleSelection}
              onGenerate={handleGenerate}
              onClear={handleClear}
            />
          </div>

          <div className="col-span-3">
            <PromptDisplay
              prompt={generatedPrompt}
              onCopy={handleCopy}
              onSave={handleSave}
              selectionCount={Object.keys(currentSelections).filter(k => currentSelections[k]).length}
              savedCount={savedPrompts.length}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Auth Gate (shows login/register when logged out) ────────────────────────
const AuthGate = () => {
  const { currentUser } = useAuth();
  const [authPage, setAuthPage] = useState('login'); // 'login' | 'register'

  if (currentUser) {
    return <Dashboard />;
  }

  if (authPage === 'register') {
    return <RegisterPage onSwitchToLogin={() => setAuthPage('login')} />;
  }

  return <LoginPage onSwitchToRegister={() => setAuthPage('register')} />;
};

// ─── Root App ─────────────────────────────────────────────────────────────────
function App() {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  );
}

export default App;