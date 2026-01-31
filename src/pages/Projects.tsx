import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useScrollAnimations } from '../hooks/useScrollAnimation';
import { Calendar, ExternalLink, Heart, Award, TrendingUp } from 'lucide-react';
import { Project } from '../types';
import PublicImage from '../components/PublicImage';
import Modal from '../components/Modal';

const Projects: React.FC = () => {
  const { state } = useApp();
  const { projects } = state;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Initialize scroll animations
  useScrollAnimations('.animate-on-scroll');

  const handleLearnMore = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="space-y-16">
      {/* Header Section */}
      <div className="text-center animate-on-scroll">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent mb-4">Projects</h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-4xl mx-auto leading-relaxed">
          Explore my recent veterinary projects and initiatives aimed at improving animal healthcare and welfare through innovative solutions and compassionate care.
        </p>
        <div className="flex justify-center mt-6">
          <div className="h-1 bg-gradient-to-r from-primary-500 to-accent-500 w-32 rounded-full"></div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="group bg-white dark:bg-neutral-800 rounded-2xl shadow-medium hover:shadow-2xl overflow-hidden transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 border border-neutral-100 dark:border-neutral-700 animate-on-scroll"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Image Section */}
            <div className="relative overflow-hidden h-56">
              <PublicImage
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                fallback="https://via.placeholder.com/400x300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 dark:bg-neutral-800/90 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Heart className="h-4 w-4 text-red-500" />
                </div>
              </div>
            </div>
            
            {/* Content Section */}
            <div className="p-8">
              <div className="flex items-center mb-4">
                <div className="bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-800 dark:to-accent-800 rounded-full p-2 mr-3">
                  <Award className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                </div>
                <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">Featured Project</span>
              </div>
              
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 transition-colors duration-300 group-hover:text-primary-600 dark:group-hover:text-primary-400">{project.title}</h3>
              
              <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed line-clamp-3">{project.description}</p>
              
              {/* Meta Information */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center text-sm text-neutral-500 dark:text-neutral-400">
                  <Calendar className="h-4 w-4 mr-2" />
                  {project.date}
                </div>
                <div className="flex items-center text-sm text-accent-600 dark:text-accent-400">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Active
                </div>
              </div>
              
              {/* Action Button */}
              <button 
                onClick={() => handleLearnMore(project)}
                className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white py-3 px-4 rounded-xl font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300 transform hover:scale-105 shadow-medium hover:shadow-large flex items-center justify-center group"
              >
                <span className="mr-2">Learn More</span>
                <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {projects.length === 0 && (
        <div className="text-center py-16 animate-on-scroll">
          <div className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-3xl p-12 border border-primary-100 dark:border-primary-800">
            <div className="bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-800 dark:to-accent-800 rounded-full p-4 w-20 h-20 mx-auto mb-6">
              <Award className="h-12 w-12 text-primary-600 dark:text-primary-400 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">No Projects Yet</h3>
            <p className="text-neutral-600 dark:text-neutral-300 max-w-md mx-auto leading-relaxed">
              Projects will be added soon. Check back later for updates on veterinary initiatives and case studies that showcase our commitment to animal welfare.
            </p>
            <div className="mt-8">
              <button className="bg-gradient-to-r from-primary-500 to-accent-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300 transform hover:scale-105 shadow-medium">
                Notify Me When Available
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        item={selectedProject}
        type="project"
      />
    </div>
  );
};

export default Projects;
