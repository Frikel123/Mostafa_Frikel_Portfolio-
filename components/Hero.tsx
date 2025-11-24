import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { ContentData } from '../types';

interface HeroProps {
  content: ContentData;
}

const Hero: React.FC<HeroProps> = ({ content }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 bg-beige-50 dark:bg-zinc-950 transition-colors duration-500 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-beige-100 dark:bg-zinc-900 skew-x-12 transform origin-top translate-x-20 opacity-50 z-0"></div>
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-beige-200 dark:bg-zinc-800 rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="flex-1 text-center md:text-left space-y-8 animate-fade-in-up">
            <div className="inline-block px-4 py-1.5 rounded-full border border-beige-300 dark:border-zinc-700 bg-white dark:bg-zinc-900">
               <span className="text-sm font-semibold tracking-wider uppercase text-beige-600 dark:text-beige-400">
                 {content.hero.role}
               </span>
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-zinc-900 dark:text-white leading-tight">
              Mostafa <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-beige-600 to-zinc-600 dark:from-beige-400 dark:to-zinc-400">
                Frikel
              </span>
            </h1>

            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto md:mx-0 leading-relaxed">
              {content.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <a 
                href="#projects"
                className="group px-8 py-3.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full font-medium transition-all hover:shadow-lg hover:-translate-y-1 flex items-center gap-2"
              >
                {content.hero.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <button 
                className="px-8 py-3.5 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-full font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                {content.hero.downloadCv}
              </button>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-6 pt-4 text-zinc-500 dark:text-zinc-500">
               <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                 <Github className="w-6 h-6" />
               </a>
               <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                 <Linkedin className="w-6 h-6" />
               </a>
               <a href={`mailto:frikel.mostafa00@gmail.com`} className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                 <Mail className="w-6 h-6" />
               </a>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
              {/* Decorative border ring */}
              <div className="absolute inset-0 border-2 border-beige-300 dark:border-zinc-700 rounded-full transform -rotate-6 scale-105"></div>
              {/* Image container */}
              <div className="absolute inset-0 rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-zinc-800">
                <img 
                  src="./profile.jpg" 
                  onError={(e) => {
                    e.currentTarget.src = "C:\Users\HP\Downloads\mostafa-frikel-portfolio\public\profile.jpg";
                  }}
                  alt="Mostafa Frikel" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;