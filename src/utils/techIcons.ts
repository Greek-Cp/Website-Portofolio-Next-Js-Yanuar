export const getTechIcon = (name: string): string | null => {
  const n = name.toLowerCase();
  
  // Mobile
  if (n.includes('flutter')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg';
  if (n.includes('kotlin')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg';
  if (n.includes('java') && !n.includes('script')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg';
  if (n.includes('swift')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg';
  if (n.includes('android')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg';
  if (n.includes('compose')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jetpackcompose/jetpackcompose-original.svg'; // Check if exists, mostly likely android is safer fallback?
  // Actually devicon might not have compose. Let's fallback to Android or specific URL if broken.
  // Using a specific raw URL for Compose if needed, or just let it fall back to null (Lucide).
  
  // Web/Backend
  if (n.includes('react')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg';
  if (n.includes('next')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg';
  if (n.includes('laravel')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg'; // or original
  if (n.includes('php')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg';
  if (n.includes('javascript')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg';
  if (n.includes('typescript')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg';
  
  // Database
  if (n.includes('firebase')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg';
  if (n.includes('mysql')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg';
  if (n.includes('postgres')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg';
  
  // Tools
  if (n.includes('git')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg';
  if (n.includes('figma')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg';
  
  // AI/Other
  if (n.includes('python')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg';
  if (n.includes('tensorflow')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg';
  if (n.includes('openai')) return 'https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg'; // Devicon might generally lack OpenAI
  
  return null;
};
