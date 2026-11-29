'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Skills', href: '/skills' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen overflow-x-clip bg-[#f4f7fb] text-slate-900 dark:bg-[#050b1c] dark:text-slate-100 transition-colors duration-300 flex flex-col justify-between">
        <header className="w-full pt-7 px-6">
          <nav className="max-w-3xl mx-auto px-6 py-3 rounded-full border border-slate-200/90 dark:border-blue-800/70 bg-white/95 dark:bg-[#0b1738]/95 backdrop-blur-md flex flex-wrap justify-center items-center gap-2 sm:gap-5 shadow-sm dark:shadow-[0_8px_30px_rgba(2,6,23,0.5)]">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-blue-500 dark:text-white font-semibold shadow-sm dark:shadow-[0_0_16px_rgba(59,130,246,0.45)]'
                      : 'text-slate-600 dark:text-blue-200/80 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/90 dark:hover:bg-blue-900/40'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Theme"
              className="group ml-1 relative inline-flex items-center h-8 w-16 rounded-full p-1 transition-all duration-200 cursor-pointer bg-slate-200/90 dark:bg-[#132759] border border-slate-300 dark:border-blue-600/50 hover:scale-105 active:scale-95 hover:border-blue-400 dark:hover:border-blue-400 hover:shadow-[0_0_14px_rgba(59,130,246,0.25)]"
            >
              <span
                className={`block h-6 w-6 rounded-full transition-transform duration-300 shadow-sm group-hover:scale-105 ${
                  darkMode
                    ? 'translate-x-8 bg-blue-400'
                    : 'translate-x-0 bg-slate-800'
                }`}
              />
            </button>
          </nav>
        </header>

        <main className="max-w-7xl w-full mx-auto px-6 py-12 flex-1 flex items-center">
          {children}
        </main>
      </div>
    </div>
  );
}