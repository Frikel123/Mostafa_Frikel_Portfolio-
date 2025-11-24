import React from 'react';
import { ContentData, Language } from '../types';
import { EXPERIENCES, EDUCATION_DATA } from '../constants';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

interface ExperienceProps {
  content: ContentData;
  lang: Language;
}

const Experience: React.FC<ExperienceProps> = ({ content, lang }) => {
  return (
    <section id="experience" className="py-20 bg-beige-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            {content.experience.title}
          </h2>
          <div className="w-20 h-1 bg-beige-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-beige-200 dark:bg-zinc-800 rounded-full text-beige-700 dark:text-beige-400">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">Experience</h3>
            </div>

            <div className="relative border-l-2 border-beige-200 dark:border-zinc-800 ml-6 space-y-12">
              {EXPERIENCES[lang].map((exp) => (
                <div key={exp.id} className="relative pl-10">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-beige-500 border-4 border-white dark:border-zinc-950"></div>
                  
                  <div className="group">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-3">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </span>
                    <h4 className="text-xl font-bold text-zinc-900 dark:text-white mt-1 group-hover:text-beige-600 transition-colors">
                      {exp.role}
                    </h4>
                    <p className="text-beige-700 dark:text-beige-400 font-medium mb-3">{exp.company}</p>
                    <ul className="space-y-2">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed flex items-start gap-2">
                           <span className="mt-1.5 min-w-[4px] h-[4px] rounded-full bg-zinc-400"></span>
                           {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
               <div className="p-3 bg-beige-200 dark:bg-zinc-800 rounded-full text-beige-700 dark:text-beige-400">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">{content.education.title}</h3>
            </div>

             <div className="relative border-l-2 border-beige-200 dark:border-zinc-800 ml-6 space-y-12">
              {EDUCATION_DATA[lang].map((edu) => (
                <div key={edu.id} className="relative pl-10">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-zinc-400 border-4 border-white dark:border-zinc-950"></div>
                  
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-3">
                      {edu.period}
                    </span>
                    <h4 className="text-xl font-bold text-zinc-900 dark:text-white mt-1">
                      {edu.degree}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-400 italic mb-3">{edu.institution}</p>
                    
                    {edu.details && (
                       <ul className="space-y-1 mt-2">
                        {edu.details.map((detail, idx) => (
                          <li key={idx} className="text-zinc-600 dark:text-zinc-400 text-sm">
                             • {detail}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;