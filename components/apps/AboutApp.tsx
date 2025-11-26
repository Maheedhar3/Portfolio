import React from 'react';
import { MapPin, Mail, Github, Linkedin, Calendar } from 'lucide-react';

const AboutApp = () => {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
        <div className="relative">
          <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-blue-500/20 shadow-xl">
            <img 
              src="..\source\dp.png" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-4 border-white dark:border-gray-900 rounded-full" />
        </div>
        
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Maheedhar Baratam
          </h1>
          <p className="text-lg text-blue-600 dark:text-blue-400 font-medium mb-4">
            Fresher
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>Andhra Pradesh, India</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>DoB : 08|02|2004</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed">
        <p>
          Versatile and motivated Computer Science graduate with a strong foundation in programming and user-centric
design principles. Proficient in front-end development, and software engineering practices. Eager to contribute to
innovative and collaborative projects while expanding expertise in modern technologies.
        </p>
        <p>
          My philosophy revolves around simplicity and user-centric design. Whether it's a complex dashboard or a simple landing page, I ensure that every interaction is smooth and meaningful.
        </p>
      </div>

      <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Connect</h3>
        <div className="flex gap-4">
          <SocialButton icon={Github} label="GitHub" href="https://github.com/Maheedhar3"/>
          <SocialButton icon={Linkedin} label="LinkedIn" href="https://www.linkedin.com/in/maheedar-bartam-3b3377385/"/>
          <SocialButton icon={Mail} label="maheedharbaratam3@gmail.com" href="mailto:maheedharbaratam3@gmail.com"/>
        </div>
      </div>
    </div>
  );
};

const SocialButton = ({ icon: Icon, label, href }: { icon: any, label: string, href: string}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm font-medium text-gray-700 dark:text-gray-200">    <Icon size={16} />
    {label}
  </a>
);

export default AboutApp;
