export const heroTechnologies = [
  { id: 'react', name: 'React', category: 'Frontend' },
  { id: 'javascript', name: 'JavaScript', category: 'Language' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend' },
  { id: 'mongodb', name: 'MongoDB', category: 'Database' },
  { id: 'css3', name: 'CSS3', category: 'Styling' },
  { id: 'ai-apis', name: 'AI APIs', category: 'AI Integration' },
];

export const techGroups = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description: 'Component architectures, responsive layouts, and accessible interfaces.',
    items: [
      { id: 'react', name: 'React', label: 'UI & State' },
      { id: 'javascript', name: 'JavaScript (ES6+)', label: 'Core Logic' },
      { id: 'html5', name: 'HTML5', label: 'Semantics' },
      { id: 'css3', name: 'CSS3 & 3D Transforms', label: 'Design Systems' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    description: 'Structured APIs, server logic, and practical database modeling.',
    items: [
      { id: 'nodejs', name: 'Node.js', label: 'Runtime' },
      { id: 'express', name: 'Express', label: 'API Layer' },
      { id: 'mongodb', name: 'MongoDB', label: 'Document DB' },
      { id: 'rest', name: 'REST APIs', label: 'Integration' },
    ],
  },
  {
    id: 'ai-tooling',
    title: 'AI & Developer Workflow',
    description: 'Connecting modern language models and reliable tooling into real apps.',
    items: [
      { id: 'ai-apis', name: 'AI Model APIs', label: 'LLM Apps' },
      { id: 'prompts', name: 'Prompt Workflows', label: 'Structured Output' },
      { id: 'git', name: 'Git & GitHub', label: 'Version Control' },
      { id: 'vite', name: 'Vite', label: 'Build Tooling' },
    ],
  },
];
