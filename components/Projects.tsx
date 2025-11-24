import React from 'react';
import { ContentData, Language } from '../types';
import { PROJECTS_DATA } from '../constants';
import { ExternalLink, Tag } from 'lucide-react';

interface ProjectsProps {
  content: ContentData;
  lang: Language;
}

const Projects: React.FC<ProjectsProps> = ({ content, lang }) => {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            {content.projects.title}
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            {content.projects.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA[lang].map((project) => (
            <div 
              key={project.id}
              className="group relative bg-beige-50 dark:bg-zinc-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Image */}
              <div className="aspect-w-16 aspect-h-9 w-full overflow-hidden bg-zinc-200 dark:bg-zinc-700">
                 {/* Overlay */}
                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all z-10"></div>
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-beige-600 dark:group-hover:text-beige-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center text-xs font-medium text-beige-800 dark:text-beige-200 bg-beige-100 dark:bg-zinc-700 px-2.5 py-0.5 rounded-full">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>

                <a 
                  href="#" 
                  className="inline-flex items-center text-sm font-semibold text-zinc-900 dark:text-white hover:text-beige-600 dark:hover:text-beige-400 transition-colors"
                >
                  View Details <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;