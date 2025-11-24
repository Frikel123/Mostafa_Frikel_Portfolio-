import React from 'react';
import { ContentData, Language } from '../types';
import { SKILLS, LANGUAGES, HOBBIES } from '../constants';
import { Code, Database, Layout, Terminal, Heart, Globe } from 'lucide-react';

interface AboutProps {
  content: ContentData;
  lang: Language;
}

const About: React.FC<AboutProps> = ({ content, lang }) => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-2 gap-16">
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-6 relative inline-block">
                {content.about.title}
                <span className="absolute bottom-0 left-0 w-1/3 h-1 bg-beige-500 rounded-full"></span>
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
                {content.about.bio}
              </p>
            </div>

            {/* Languages & Hobbies */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-white mb-4">
                  <Globe className="w-5 h-5 text-beige-600" />
                  {content.about.languagesTitle}
                </h3>
                <ul className="space-y-2">
                  {LANGUAGES[lang].map((l, i) => (
                    <li key={i} className="text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-beige-400 rounded-full"></span>
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                 <h3 className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-white mb-4">
                  <Heart className="w-5 h-5 text-beige-600" />
                  {content.about.hobbiesTitle}
                </h3>
                <ul className="space-y-2">
                  {HOBBIES[lang].map((h, i) => (
                    <li key={i} className="text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
                       <span className="w-1.5 h-1.5 bg-beige-400 rounded-full"></span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="bg-beige-50 dark:bg-zinc-800/50 p-8 rounded-2xl">
            <h3 className="font-serif text-2xl font-bold text-zinc-900 dark:text-white mb-8">
              {content.about.skillsTitle}
            </h3>

            <div className="space-y-8">
              {/* Frontend */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-beige-700 dark:text-beige-400 font-semibold">
                  <Layout className="w-5 h-5" />
                  <span>Front-end</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.frontend.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-white dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-sm rounded-md shadow-sm border border-zinc-100 dark:border-zinc-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Backend */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-beige-700 dark:text-beige-400 font-semibold">
                  <Database className="w-5 h-5" />
                  <span>Back-end & DB</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.backend.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-white dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-sm rounded-md shadow-sm border border-zinc-100 dark:border-zinc-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tools */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-beige-700 dark:text-beige-400 font-semibold">
                  <Terminal className="w-5 h-5" />
                  <span>Tools & Management</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.tools.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-white dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-sm rounded-md shadow-sm border border-zinc-100 dark:border-zinc-600">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;