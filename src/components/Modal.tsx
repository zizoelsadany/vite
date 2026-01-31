import React from 'react';
import { X, Calendar, Clock, DollarSign, ExternalLink, Award } from 'lucide-react';
import { Project, Course } from '../types';
import PublicImage from './PublicImage';
import { useNavigate } from 'react-router-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: Project | Course | null;
  type: 'project' | 'course';
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, item, type }) => {
  const navigate = useNavigate();
  
  if (!isOpen || !item) return null;

  const isProject = type === 'project';

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleAction = () => {
    if (isProject) {
      // For projects, you could add a project details page or external link
      console.log('View full project:', item.title);
    } else {
      // For courses, navigate to contact page for enrollment
      navigate('/contact', { state: { fromCourse: true, courseName: item.title } });
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in">
        {/* Header */}
        <div className="relative">
          <div className="h-64 overflow-hidden">
            <PublicImage
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover"
              fallback="https://via.placeholder.com/800x400"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/90 dark:bg-neutral-800/90 backdrop-blur-sm rounded-full p-2 hover:bg-white dark:hover:bg-neutral-700 transition-colors"
            >
              <X className="h-5 w-5 text-gray-700 dark:text-gray-300" />
            </button>
            <div className="absolute bottom-4 left-4 right-4">
              <h2 className="text-3xl font-bold text-white mb-2">{item.title}</h2>
              {isProject ? (
                <div className="flex items-center text-white/90">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{(item as Project).date}</span>
                </div>
              ) : (
                <div className="flex items-center justify-between text-white/90">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{(item as Course).duration}</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-1" />
                    <span className="font-semibold">${(item as Course).price}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Description */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Award className="h-5 w-5 mr-2 text-primary-600 dark:text-primary-400" />
              {isProject ? 'Project Overview' : 'Course Description'}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              {item.description}
            </p>
          </div>

          {/* Additional Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {isProject ? (
              <>
                <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-6 border border-primary-100 dark:border-primary-800">
                  <h4 className="font-semibold text-primary-900 dark:text-primary-100 mb-3">Project Details</h4>
                  <div className="space-y-2 text-sm text-primary-700 dark:text-primary-300">
                    <p>• Advanced veterinary techniques</p>
                    <p>• Professional medical care</p>
                    <p>• Cutting-edge technology</p>
                    <p>• Expert supervision</p>
                  </div>
                </div>
                <div className="bg-accent-50 dark:bg-accent-900/20 rounded-xl p-6 border border-accent-100 dark:border-accent-800">
                  <h4 className="font-semibold text-accent-900 dark:text-accent-100 mb-3">Key Features</h4>
                  <div className="space-y-2 text-sm text-accent-700 dark:text-accent-300">
                    <p>• Comprehensive analysis</p>
                    <p>• Detailed documentation</p>
                    <p>• Quality assurance</p>
                    <p>• Client satisfaction</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-6 border border-primary-100 dark:border-primary-800">
                  <h4 className="font-semibold text-primary-900 dark:text-primary-100 mb-3">Course Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <Clock className="h-4 w-4 mr-2 text-primary-600" />
                      <span className="text-primary-700 dark:text-primary-300">Duration: {(item as Course).duration}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <DollarSign className="h-4 w-4 mr-2 text-primary-600" />
                      <span className="text-primary-700 dark:text-primary-300">Price: ${(item as Course).price}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Award className="h-4 w-4 mr-2 text-primary-600" />
                      <span className="text-primary-700 dark:text-primary-300">Certificate: Yes</span>
                    </div>
                  </div>
                </div>
                <div className="bg-accent-50 dark:bg-accent-900/20 rounded-xl p-6 border border-accent-100 dark:border-accent-800">
                  <h4 className="font-semibold text-accent-900 dark:text-accent-100 mb-3">What You'll Learn</h4>
                  <div className="space-y-2 text-sm text-accent-700 dark:text-accent-300">
                    <p>• Veterinary fundamentals</p>
                    <p>• Practical skills</p>
                    <p>• Industry best practices</p>
                    <p>• Professional ethics</p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleAction}
              className="flex-1 bg-gradient-to-r from-primary-500 to-accent-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              {isProject ? 'View Full Project' : 'Enroll Now'}
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
