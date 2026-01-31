import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, Home, Info, Briefcase, BookOpen, Phone, Settings, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import ScrollProgress from './ScrollProgress';
import { useApp } from '../context/AppContext';
import { useScrollAnimations } from '../hooks/useScrollAnimation';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { state } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Initialize scroll animations
  useScrollAnimations('.animate-on-scroll');

  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  useEffect(() => {
    // Add page transition animation
    const pageContent = document.querySelector('#page-content');
    if (pageContent) {
      pageContent.classList.add('animate-fade-in-up');
      setTimeout(() => {
        pageContent.classList.remove('animate-fade-in-up');
      }, 600);
    }
  }, [location.pathname]);

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: Info },
    { name: 'Projects', href: '/projects', icon: Briefcase },
    { name: 'Courses', href: '/courses', icon: BookOpen },
    { name: 'Contact', href: '/contact', icon: Phone },
    { name: 'Admin', href: '/admin', icon: Settings },
  ];

  return (
    <>
      <ScrollProgress />
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50 dark:from-neutral-900 dark:to-neutral-950 transition-all duration-500">
      <header className="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-md shadow-soft border-b border-neutral-200 dark:border-neutral-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center group">
              <div className="relative">
                <User className="h-8 w-8 text-primary-600 dark:text-primary-400 transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-accent-500 rounded-full animate-bounce-soft"></div>
              </div>
              <span className="ml-3 text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105">Dr. Mohamed Saker</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <nav className="flex space-x-2">
                {navigation.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 transform hover:scale-105 ${
                        location.pathname === item.href
                          ? 'text-white bg-gradient-to-r from-primary-500 to-accent-500 shadow-glow'
                          : 'text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-neutral-800'
                      }`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <Icon className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
              <ThemeToggle />
            </div>
            
            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-3">
              <ThemeToggle />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-700 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors duration-300"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6 text-neutral-600 dark:text-neutral-400" />
                ) : (
                  <Menu className="h-6 w-6 text-neutral-600 dark:text-neutral-400" />
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 dark:border-neutral-700 bg-white/95 dark:bg-neutral-800/95 backdrop-blur-md">
            <div className="px-4 py-4 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center px-4 py-3 text-base font-medium rounded-xl transition-all duration-300 ${
                      location.pathname === item.href
                        ? 'text-white bg-gradient-to-r from-primary-500 to-accent-500 shadow-glow'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-neutral-800'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main id="page-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-gradient-to-r from-neutral-900 to-neutral-950 dark:from-neutral-950 dark:to-black text-white mt-8 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <p className="text-neutral-300 dark:text-neutral-400 transition-colors duration-300">&copy; 2026 Dr. Mohamed Saker. All rights reserved.</p>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
};

export default Layout;
