import React from 'react';
import { 
  Code2, 
  Database, 
  Layout, 
  Server, 
  Terminal, 
  Cpu,
  Layers,
  Box,
  Github,
  Globe,
  Wrench,
  Braces
} from 'lucide-react';

const skills = [
   {
    category: "Languages",
    items: [
      { name: "C++", level: 85, icon: Braces, color: "text-blue-600" },
      { name: "Java", level: 80, icon: Cpu, color: "text-red-500" },
      { name: "Python", level: 75, icon: Cpu, color: "text-yellow-400" },
      { name: "SQL", level: 80, icon: Database, color: "text-indigo-500" },
      { name: "HTML", level: 90, icon: Globe, color: "text-orange-500" },
      { name: "CSS", level: 90, icon: Layout, color: "text-blue-400" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "VS Code", level: 90, icon: Code2, color: "text-blue-500" },
      { name: "GitHub", level: 85, icon: Github, color: "text-gray-300" },
      { name: "Vercel", level: 80, icon: Globe, color: "text-white" },
      { name: "Kotlin", level: 70, icon: Cpu, color: "text-purple-500" },
      { name: "UiPath Studio", level: 75, icon: Wrench, color: "text-orange-400" },
    ],
  },
  {
    category: "Core Skills",
    items: [
      { name: "Problem Solving", level: 85, icon: Cpu, color: "text-green-500" },
      { name: "Web Development", level: 90, icon: Globe, color: "text-blue-500" },
      { name: "System Design", level: 80, icon: Box, color: "text-purple-500" },
    ],
  }
];

const SkillsApp = () => {
  return (
    <div className="p-8">
      <div className="grid grid-cols-1 gap-8">
        {skills.map((section) => (
          <div key={section.category}>
            <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-200 flex items-center gap-2">
              {section.category}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {section.items.map((skill) => (
                <div 
                  key={skill.name}
                  className="group relative bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 flex flex-col items-center gap-3 cursor-default"
                >
                  <div className={`p-3 rounded-full bg-gray-50 dark:bg-gray-900 ${skill.color}`}>
                    <skill.icon size={24} />
                  </div>
                  <span className="font-medium text-gray-700 dark:text-gray-200">{skill.name}</span>
                  
                  {/* Progress Bar shown on hover */}
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full mt-2 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                    <div 
                      className="h-full bg-blue-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%`, backgroundColor: "color" }}
                      title={`${skill.level}% proficiency`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsApp;
