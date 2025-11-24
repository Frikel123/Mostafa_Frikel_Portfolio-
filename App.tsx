import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { CONTENT } from './constants';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [isDark, setIsDark] = useState<boolean>(false);

  // Initialize theme based on system preference
  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  // Update HTML class for Tailwind Dark Mode
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 transition-colors duration-300 font-sans selection:bg-beige-200 dark:selection:bg-beige-900">
      <Navbar 
        lang={lang} 
        setLang={setLang} 
        isDark={isDark} 
        toggleTheme={toggleTheme} 
        content={CONTENT[lang]} 
      />
      
      <main>
        <Hero content={CONTENT[lang]} />
        <About content={CONTENT[lang]} lang={lang} />
        <Experience content={CONTENT[lang]} lang={lang} />
        <Projects content={CONTENT[lang]} lang={lang} />
        <Contact content={CONTENT[lang]} />
      </main>
    </div>
  );
};

export default App;