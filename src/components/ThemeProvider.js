'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';

const ThemeContext = createContext();

export function useTheme() {
  return useContext(ThemeContext);
}

function subscribe(callback) {
  window.addEventListener('storage', callback);
  window.addEventListener('theme-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('theme-change', callback);
  };
}

function getSnapshot() {
  return localStorage.getItem('portfolio-theme') === 'dark';
}

function getServerSnapshot() {
  return false;
}

export default function ThemeProvider({ children }) {
  const darkMode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    const nextTheme = darkMode ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', nextTheme);
    window.dispatchEvent(new Event('theme-change'));
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <div className={darkMode ? 'dark' : ''}>
        <div className="min-h-screen overflow-x-clip bg-[#f4f7fb] text-slate-900 dark:bg-[#050b1c] dark:text-slate-100 transition-colors duration-300 flex flex-col justify-between">
          {children}
        </div>
      </div>
    </ThemeContext.Provider>
  );
}