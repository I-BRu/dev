// @flow strict

import * as React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

function ProjectCard({ project }) {
  return (
    <div className="group relative w-full h-full rounded-2xl overflow-hidden p-[1px] transition-transform hover:scale-[1.02] duration-500">
      {/* Animated glowing border effect */}
      <div className="absolute inset-[-100%] bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_50%,#8b5cf6_70%,#ec4899_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-[spin_4s_linear_infinite]"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-pink-500 to-cyan-400 opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 rounded-2xl"></div>

      {/* Main Card Content */}
      <div className="relative h-full flex flex-col justify-between bg-[#0b0c10]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-[#111318]/95 overflow-hidden z-10">
        
        {/* Top Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
          </div>
          <div className="flex space-x-4">
             {project.code && project.code !== '' && (
               <a href={project.code} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500 transition-colors z-20">
                 <FaGithub size={20} />
               </a>
             )}
             {project.demo && project.demo !== '' && (
               <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors z-20">
                 <FaExternalLinkAlt size={18} />
               </a>
             )}
          </div>
        </div>
        
        {/* Content */}
        <div className="flex-grow z-10">
          <h3 className="text-xl lg:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-300 via-cyan-300 to-blue-400 mb-4 tracking-tight drop-shadow-lg group-hover:from-pink-400 group-hover:via-purple-400 group-hover:to-cyan-400 transition-all duration-500">
            {project.name}
          </h3>
          <p className="text-gray-400 group-hover:text-gray-300 text-xs lg:text-sm leading-relaxed mb-6 font-light transition-colors duration-300">
            {project.description}
          </p>
        </div>
        
        {/* Footer info: Tech stack & Role */}
        <div className="mt-4 pt-6 border-t border-white/5 z-10">
           <div className="flex flex-wrap gap-2 mb-6">
              {project.tools.map((tag, i) => (
                 <span key={i} className="px-3 py-1 text-[10px] lg:text-xs font-medium text-pink-200 bg-pink-500/10 rounded-full border border-pink-500/20 backdrop-blur-sm transition-all hover:bg-pink-500/30 hover:scale-105 cursor-default">
                    {tag}
                 </span>
              ))}
           </div>
           <div className="flex items-center text-xs lg:text-sm font-semibold text-violet-300 bg-violet-500/10 w-fit px-4 py-2 rounded-lg border border-violet-500/20 group-hover:border-violet-500/40 group-hover:bg-violet-500/20 transition-all">
              <span className="relative flex h-2 w-2 mr-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
              </span>
              Role: <span className="ml-1 text-white">{project.role}</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default ProjectCard;