import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ThemeToggle: React.FC = () => {
  const { state, dispatch } = useApp();

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_DARK_MODE' });
  };

  return (
    <button
      onClick={toggleTheme}
      className="relative p-3 rounded-2xl bg-gradient-to-r from-neutral-100 to-neutral-200 dark:from-neutral-700 dark:to-neutral-800 hover:from-primary-100 hover:to-accent-100 dark:hover:from-primary-600 dark:hover:to-accent-600 transition-all duration-500 transform hover:scale-110 hover:rotate-12 shadow-soft hover:shadow-medium group"
      aria-label="Toggle theme"
    >
      <div className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 transition-opacity duration-500 ${state.darkMode ? 'opacity-100' : 'opacity-0'}`}></div>
        {state.darkMode ? (
          <Sun className="relative h-5 w-5 text-yellow-300 transition-all duration-500 group-hover:rotate-180" />
        ) : (
          <Moon className="relative h-5 w-5 text-primary-600 transition-all duration-500 group-hover:rotate-12" />
        )}
      </div>
      <div className="absolute -top-1 -right-1 h-2 w-2 bg-accent-500 rounded-full animate-pulse opacity-75"></div>
    </button>
  );
};

export default ThemeToggle;
