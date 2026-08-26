import { useState, useEffect } from 'react';
import Rough from './Rough';
import "./ThemeToggle.css";

function useResolvedTheme(theme) {
  // 1. Check current system preference
  const [isSystemDark, setIsSystemDark] = useState(() => 
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    // 2. Listen for real-time OS theme switches
    const handleChange = (e) => setIsSystemDark(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // 3. Resolve 'system' to actual 'dark' or 'light'
  if (theme === 'system') {
    return isSystemDark ? 'dark' : 'light';
  }

  return theme;
}

export default function ThemeToggle({ children }) {
  const [theme, setTheme] = useState(() => {
    // Read initial theme from localStorage if present
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'system';
    }
    return 'system';
  });

  const resolvedTheme = useResolvedTheme(theme); // Always returns 'dark' or 'light'

  // 1. UPDATE THE GLOBAL HTML ELEMENT
  useEffect(() => {
    const root = document.documentElement;

    if (theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }

    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      { children }
    </button>
  );
}
