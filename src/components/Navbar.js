'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import { navLinks } from '@/data/navigation';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="w-full pt-7 px-6">
      <nav className="max-w-3xl mx-auto px-6 py-3 rounded-3xl sm:rounded-full border border-slate-200/90 dark:border-blue-800/70 bg-white/95 dark:bg-[#0b1738]/95 backdrop-blur-md shadow-sm dark:shadow-[0_8px_30px_rgba(2,6,23,0.5)]">
        <div className="flex items-center justify-between sm:justify-center gap-2 sm:gap-5">
          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className="sm:hidden p-2 rounded-full text-slate-700 dark:text-blue-200 hover:bg-slate-100 dark:hover:bg-blue-900/40"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden sm:flex items-center gap-2 sm:gap-5">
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
          </div>

          {/* Dark/Light Mode Switch */}
          <button
            onClick={toggleTheme}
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
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="sm:hidden mt-3 pt-3 border-t border-slate-200/80 dark:border-blue-800/60 flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-blue-500 dark:text-white font-semibold'
                      : 'text-slate-600 dark:text-blue-200/80 hover:bg-slate-100 dark:hover:bg-blue-900/40'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}