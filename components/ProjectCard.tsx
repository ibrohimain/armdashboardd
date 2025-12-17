import React from 'react';
import { ExternalLink, Activity, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const Icon = project.icon;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className={`h-2 ${project.color}`} />
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className={`p-3 rounded-lg bg-gray-50 text-gray-700 group-hover:${project.color.replace('bg-', 'text-')} transition-colors`}>
            <Icon size={32} />
          </div>
          <div className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 border ${
            project.status === 'active' 
              ? 'bg-green-50 text-green-700 border-green-200' 
              : 'bg-amber-50 text-amber-700 border-amber-200'
          }`}>
            {project.status === 'active' ? (
              <>
                <span className="relative flex h-2 w-2">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span>Faol</span>
              </>
            ) : (
              <>
                <AlertCircle size={12} />
                <span>Texnik ishlar</span>
              </>
            )}
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {project.name}
        </h3>
        <p className="text-gray-500 text-sm mb-6 line-clamp-2 min-h-[40px]">
          {project.description}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {project.stats.map((stat, idx) => (
            <div key={idx} className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
              <p className="text-lg font-semibold text-gray-900">
                {typeof stat.value === 'number' ? stat.value.toLocaleString('uz-UZ') : stat.value}
              </p>
            </div>
          ))}
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 hover:bg-blue-600 text-white rounded-lg transition-all duration-300 font-medium"
        >
          <span>Tizimga kirish</span>
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
};