import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useScrollAnimations, useParallax } from '../hooks/useScrollAnimation';
import { Mail, Phone, MapPin, Calendar, Award } from 'lucide-react';
import { Project, Course } from '../types';
import PublicImage from '../components/PublicImage';
import Modal from '../components/Modal';

const Home: React.FC = () => {
  const { state } = useApp();
  const { vetInfo, projects, courses } = state;
  const [selectedItem, setSelectedItem] = useState<Project | Course | null>(null);
  const [modalType, setModalType] = useState<'project' | 'course'>('project');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Initialize scroll animations
  useScrollAnimations('.animate-on-scroll');
  const parallaxRef = useParallax(0.3);

  const handleProjectClick = (project: Project) => {
    setSelectedItem(project);
    setModalType('project');
    setIsModalOpen(true);
  };

  const handleCourseClick = (course: Course) => {
    setSelectedItem(course);
    setModalType('course');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section ref={parallaxRef} className="text-center py-12 animate-fade-in relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-100/20 via-transparent to-accent-100/20 dark:from-primary-900/20 dark:to-accent-900/20"></div>
        <div className="relative z-10">
          <div className="mb-8 relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-float"></div>
            <PublicImage
              src={vetInfo.imageUrl}
              alt={vetInfo.name}
              className="relative w-48 h-48 rounded-full mx-auto mb-6 object-cover shadow-large border-4 border-white dark:border-neutral-800 transition-transform duration-500 group-hover:scale-105"
              fallback="https://images.unsplash.com/photo-1601758345942-3d0e2b7b7c5b?w=400&h=400&fit=crop"
            />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent mb-4 animate-slide-in-left">{vetInfo.name}</h1>
          <p className="text-2xl text-primary-600 dark:text-primary-400 font-semibold mb-6 animate-slide-in-right">{vetInfo.title}</p>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed animate-fade-in-up">
              {vetInfo.bio}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Award, title: 'Experience', content: vetInfo.experience, delay: '0ms' },
          { icon: Calendar, title: 'Education', content: vetInfo.education, delay: '100ms' },
          { icon: MapPin, title: 'Location', content: vetInfo.address, delay: '200ms' },
        ].map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="group animate-on-scroll bg-white dark:bg-neutral-800 p-8 rounded-2xl shadow-medium hover:shadow-large transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-neutral-100 dark:border-neutral-700"
              style={{ animationDelay: item.delay }}
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                <Icon className="relative h-16 w-16 text-primary-600 dark:text-primary-400 mx-auto transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">{item.title}</h3>
              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">{item.content}</p>
            </div>
          );
        })}
      </section>

      {/* Recent Projects */}
      <section className="animate-on-scroll">
        <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-8 text-center bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent">Recent Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.slice(0, 2).map((project, index) => (
            <div
              key={project.id}
              onClick={() => handleProjectClick(project)}
              className="group bg-white dark:bg-neutral-800 rounded-2xl shadow-medium hover:shadow-large overflow-hidden transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 border border-neutral-100 dark:border-neutral-700 animate-on-scroll cursor-pointer"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative overflow-hidden h-48">
                <PublicImage
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  fallback="https://via.placeholder.com/400x300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 transition-colors duration-300 group-hover:text-primary-600 dark:group-hover:text-primary-400">{project.title}</h3>
                <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">{project.date}</p>
                  <div className="h-2 w-2 bg-accent-500 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="animate-on-scroll">
        <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-8 text-center bg-gradient-to-r from-accent-600 to-primary-600 dark:from-accent-400 dark:to-primary-400 bg-clip-text text-transparent">Featured Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.slice(0, 2).map((course, index) => (
            <div
              key={course.id}
              onClick={() => handleCourseClick(course)}
              className="group bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-800 dark:to-neutral-900 rounded-2xl shadow-medium hover:shadow-large overflow-hidden transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 border border-neutral-100 dark:border-neutral-700 animate-on-scroll cursor-pointer"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative overflow-hidden h-48">
                <PublicImage
                  src={course.imageUrl}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  fallback="https://via.placeholder.com/400x300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-500/20 to-accent-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 transition-colors duration-300 group-hover:text-accent-600 dark:group-hover:text-accent-400">{course.title}</h3>
                <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">{course.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">{course.duration}</span>
                  <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent">${course.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Info */}
      <section className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-3xl p-12 animate-on-scroll border border-primary-100 dark:border-primary-800">
        <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-8 text-center bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent">Get in Touch</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Mail, content: vetInfo.email, delay: '0ms' },
            { icon: Phone, content: vetInfo.phone, delay: '100ms' },
            { icon: MapPin, content: vetInfo.address, delay: '200ms' },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center group animate-on-scroll"
                style={{ animationDelay: item.delay }}
              >
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                  <Icon className="relative h-10 w-10 text-primary-600 dark:text-primary-400 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />
                </div>
                <p className="text-neutral-700 dark:text-neutral-300 text-center font-medium transition-colors duration-300 group-hover:text-primary-600 dark:group-hover:text-primary-400">{item.content}</p>
              </div>
            );
          })}
        </div>
      </section>
      
      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        item={selectedItem}
        type={modalType}
      />
    </div>
  );
};

export default Home;
