import React from 'react';
import { 
  User, 
  Briefcase, 
  Code2, 
  FolderOpen, 
  Mail, 
  Globe,
  FileText, 
  Settings 
} from 'lucide-react';
import { AppConfig } from './types';
import AboutApp from './components/apps/AboutApp';
import ExperienceApp from './components/apps/ExperienceApp';
import SkillsApp from './components/apps/SkillsApp';
import ProjectsApp from './components/apps/ProjectsApp';
import ContactApp from './components/apps/ContactApp';
import BrowserApp from './components/apps/BrowserApp';

export const APPS: AppConfig[] = [
  {
    id: 'about',
    title: 'About Me',
    icon: User,
    component: <AboutApp />,
    width: 600,
    height: 500,
  },
  {
    id: 'experience',
    title: 'Experience',
    icon: Briefcase,
    component: <ExperienceApp />,
    width: 800,
    height: 600,
  },
  {
    id: 'skills',
    title: 'Skills',
    icon: Code2,
    component: <SkillsApp />,
    width: 600,
    height: 550,
  },
  {
    id: 'projects',
    title: 'Projects',
    icon: FolderOpen,
    component: <ProjectsApp />,
    width: 800,
    height: 600,
  },
  {
    id: 'contact',
    title: 'Contact',
    icon: Mail,
    component: <ContactApp />,
    width: 800,
    height: 450,
  },
  {
    id: 'browser',
    title: 'Browser',
    icon: Globe,
    component: <BrowserApp />,
    width: 900,
    height: 650,
  },
];
