import { projectsData } from '@/utils/data/projects-data';
import ProjectCard from './project-card';

const Projects = () => {
  return (
    <div id='projects' className="relative z-50 my-12 lg:my-28">
      {/* Background ambient decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-violet-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>

      <div className="sticky top-10 mb-16 lg:mb-24 z-10 w-full max-w-7xl mx-auto px-4 lg:px-8">
        <div className="w-[80px] h-[80px] bg-violet-100 rounded-full absolute -top-3 left-0 translate-x-1/2 filter blur-3xl opacity-30"></div>
        <div className="flex items-center justify-start relative">
          <span className="bg-[#1a1443] absolute left-0 w-fit text-white px-5 py-3 text-xl rounded-md font-bold uppercase tracking-widest shadow-lg shadow-[#1a1443]/50 border border-white/10">
            Featured Projects
          </span>
          <span className="w-full h-[2px] bg-gradient-to-r from-[#1a1443] via-violet-600 to-transparent"></span>
        </div>
      </div>

      <div className="pt-10 w-full max-w-7xl mx-auto px-4 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {projectsData.map((project, index) => (
            <div
              key={index}
              className={`transform transition-all duration-700 hover:-translate-y-3 h-full ${
                index % 3 === 1 ? 'lg:mt-12' : index % 3 === 2 ? 'lg:mt-24' : ''
              } ${index % 2 === 1 ? 'md:mt-12 lg:mt-0' : ''}`}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;