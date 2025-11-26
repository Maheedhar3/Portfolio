import React, { useState } from 'react';
import { ExternalLink, Github, Tag } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Color Palette Extractor & Analyzer",
    desc: "Web tool to extract, refine, and analyze color palettes from images with contrast-based UI previews.",
    tech: ["JavaScript", "Node.js", "Color Thief", "HTML", "CSS"],
    image: "../source/first.png", // replace with your image
    link: "https://make-ur-demo.vercel.app/", // live demo link (Vercel)
    github: "https://github.com/Maheedhar3/make_ur_demo" // GitHub repo
  },
  {
    id: 2,
    title: "Advanced To-Do List Application",
    desc: "Modern task management system with smart categories, scheduling, filtering, and full CRUD functionality.",
    tech: ["React", "TypeScript", "Tailwind", "Date Handling"],
    image: "../source/second.png", // replace with your image
    link: "https://advancedtodo-maheedhar3s-projects.vercel.app?_vercel_share=2pLhWvoGnSAgo93ratzwfkTFbHzTf4KJ",
    github: "https://github.com/Maheedhar3/ADV-Todo-list"
  }
];

const ProjectsApp = () => {
  const [filter, setFilter] = useState<string | null>(null);

  const allTags = Array.from(new Set(projects.flatMap(p => p.tech)));

  const filteredProjects = filter 
    ? projects.filter(p => p.tech.includes(filter))
    : projects;

  return (
    <div className="p-6 h-full flex flex-col">
      {/* Filter Bar */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        <button 
            onClick={() => setFilter(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${!filter ? 'bg-blue-500 text-white border-blue-500' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-blue-400'}`}
        >
            All
        </button>
        {allTags.map(tag => (
            <button 
                key={tag}
                onClick={() => setFilter(tag === filter ? null : tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border whitespace-nowrap ${tag === filter ? 'bg-blue-500 text-white border-blue-500' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-blue-400'}`}
            >
                {tag}
            </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto pb-4">
        {filteredProjects.map(project => (
          <div key={project.id} className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="relative h-48 overflow-hidden">
                <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
                    <a href={project.link} className="p-2 bg-white rounded-full hover:scale-110 transition-transform text-gray-900" title="View Live">
                        <ExternalLink size={20} />
                    </a>
                    <a href={project.github} className="p-2 bg-white rounded-full hover:scale-110 transition-transform text-gray-900" title="View Code">
                        <Github size={20} />
                    </a>
                </div>
            </div>
            <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                        <span key={t} className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded">
                            {t}
                        </span>
                    ))}
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsApp;
