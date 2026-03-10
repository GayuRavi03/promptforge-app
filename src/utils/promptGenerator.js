export const generatePrompt = (categoryKey, selections, categories) => {
  if (!selections || Object.keys(selections).length === 0) {
    return 'Please select at least one option to generate a prompt.';
  }

  const categoryData = categories[categoryKey];
  let promptParts = [];

  Object.entries(selections).forEach(([optionKey, value]) => {
    if (value) {
      const label = categoryData.options[optionKey].label;
      promptParts.push(`${label}: ${value}`);
    }
  });

  const formattedPrompt = `Create a ${categoryData.name.toLowerCase()} with these specifications:

${promptParts.join('\n')}

Generate a detailed, high-quality result incorporating all elements.`;

  return formattedPrompt;
};