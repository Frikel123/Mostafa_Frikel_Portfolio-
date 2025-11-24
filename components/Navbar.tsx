import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Globe } from 'lucide-react';
import { Language, ContentData } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  isDark: boolean;
  toggleTheme: () => void;
  content: ContentData;
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang, isDark, toggleTheme, content }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cycleLanguage = () => {
    if (lang === 'en') setLang('fr');
    else if (lang === 'fr') setLang('de');
    else setLang('en');
  };

  const navLinks = [
    { label: content.nav.about, href: '#about' },
    { label: content.nav.experience, href: '#experience' },
    { label: content.nav.projects, href: '#projects' },
    { label: content.nav.contact, href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a href="#" className="font-serif text-2xl font-bold text-zinc-900 dark:text-beige-100 tracking-tight">
              M.F.
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-zinc-700 dark:text-zinc-300 hover:text-beige-600 dark:hover:text-beige-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
             <button
              onClick={cycleLanguage}
              className="flex items-center text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
            >
              <Globe className="h-5 w-5 mr-1" />
              <span className="uppercase text-xs font-bold">{lang}</span>
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 focus:outline-none transition-colors"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-700 dark:text-zinc-200 hover:text-zinc-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-900 shadow-xl border-t dark:border-zinc-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-zinc-700 dark:text-zinc-300 hover:text-beige-600 dark:hover:text-beige-400 block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="px-4 py-4 border-t dark:border-zinc-800 flex items-center justify-between">
            <button
              onClick={() => {
                cycleLanguage();
              }}
              className="flex items-center text-zinc-700 dark:text-zinc-300"
            >
              <Globe className="h-5 w-5 mr-2" />
              <span className="uppercase font-bold">{lang}</span>
            </button>
            <button
              onClick={() => {
                toggleTheme();
                setIsOpen(false);
              }}
              className="p-2 text-zinc-700 dark:text-zinc-300"
            >
               {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;