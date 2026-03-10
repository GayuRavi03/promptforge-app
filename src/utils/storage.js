const STORAGE_KEY = 'promptforge_saved_prompts';

export const savePrompt = (prompt) => {
  try {
    const existing = getSavedPrompts();
    const newPrompt = {
      id: Date.now(),
      text: prompt,
      timestamp: new Date().toISOString()
    };
    const updated = [newPrompt, ...existing];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return true;
  } catch (error) {
    console.error('Error saving:', error);
    return false;
  }
};

export const getSavedPrompts = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
};