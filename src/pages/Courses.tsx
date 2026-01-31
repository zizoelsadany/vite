import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useScrollAnimations } from '../hooks/useScrollAnimation';
import { Clock, DollarSign, BookOpen, Star, Users, Award, TrendingUp } from 'lucide-react';
import { Course } from '../types';
import PublicImage from '../components/PublicImage';
import Modal from '../components/Modal';

const Courses: React.FC = () => {
  const { state } = useApp();
  const { courses } = state;
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Initialize scroll animations
  useScrollAnimations('.animate-on-scroll');

  const handleLearnMore = (course: Course) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCourse(null);
  };

  return (
    <div className="space-y-16">
      {/* Header Section */}
      <div className="text-center animate-on-scroll">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-accent-600 to-primary-600 dark:from-accent-400 dark:to-primary-400 bg-clip-text text-transparent mb-4">Veterinary Courses</h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-4xl mx-auto leading-relaxed">
          Enhance your veterinary knowledge with our comprehensive courses designed for professionals and pet owners alike, featuring expert instruction and practical skills.
        </p>
        <div className="flex justify-center mt-6">
          <div className="h-1 bg-gradient-to-r from-accent-500 to-primary-500 w-32 rounded-full"></div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course, index) => (
          <div
            key={course.id}
            className="group bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-800 dark:to-neutral-900 rounded-2xl shadow-medium hover:shadow-2xl overflow-hidden transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 border border-neutral-100 dark:border-neutral-700 animate-on-scroll"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Course Badge */}
            <div className="absolute top-4 left-4 z-10">
              <div className="bg-gradient-to-r from-accent-500 to-primary-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                <Star className="h-3 w-3 mr-1" />
                Popular
              </div>
            </div>
            
            {/* Image Section */}
            <div className="relative overflow-hidden h-56">
              <PublicImage
                src={course.imageUrl}
                alt={course.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                fallback="https://via.placeholder.com/400x300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/90 dark:bg-neutral-800/90 backdrop-blur-sm rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm font-semibold text-neutral-900 dark:text-white">
                      <Users className="h-4 w-4 mr-2 text-primary-600" />
                      <span>245 enrolled</span>
                    </div>
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-3 w-3 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Content Section */}
            <div className="p-8">
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 transition-colors duration-300 group-hover:text-accent-600 dark:group-hover:text-accent-400">{course.title}</h3>
              
              <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed line-clamp-3">{course.description}</p>
              
              {/* Course Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-700/50 rounded-xl">
                  <div className="flex items-center text-sm text-neutral-700 dark:text-neutral-300">
                    <Clock className="h-4 w-4 mr-2 text-accent-600" />
                    <span className="font-medium">Duration</span>
                  </div>
                  <span className="text-sm font-semibold text-neutral-900 dark:text-white">{course.duration}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-700/50 rounded-xl">
                  <div className="flex items-center text-sm text-neutral-700 dark:text-neutral-300">
                    <DollarSign className="h-4 w-4 mr-2 text-primary-600" />
                    <span className="font-medium">Price</span>
                  </div>
                  <span className="text-lg font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent">${course.price}</span>
                </div>
              </div>

              {/* Action Button */}
              <button 
                onClick={() => handleLearnMore(course)}
                className="w-full bg-gradient-to-r from-accent-500 to-primary-500 text-white py-3 px-4 rounded-xl font-semibold hover:from-accent-600 hover:to-primary-600 transition-all duration-300 transform hover:scale-105 shadow-medium hover:shadow-large flex items-center justify-center group"
              >
                <BookOpen className="h-5 w-5 mr-2" />
                <span>Enroll Now</span>
                <TrendingUp className="h-4 w-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {courses.length === 0 && (
        <div className="text-center py-16 animate-on-scroll">
          <div className="bg-gradient-to-br from-accent-50 to-primary-50 dark:from-accent-900/20 dark:to-primary-900/20 rounded-3xl p-12 border border-accent-100 dark:border-accent-800">
            <div className="bg-gradient-to-r from-accent-100 to-primary-100 dark:from-accent-800 dark:to-primary-800 rounded-full p-4 w-20 h-20 mx-auto mb-6">
              <BookOpen className="h-12 w-12 text-accent-600 dark:text-accent-400 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">No Courses Available</h3>
            <p className="text-neutral-600 dark:text-neutral-300 max-w-md mx-auto leading-relaxed">
              Courses will be added soon. Check back later for educational opportunities in veterinary medicine and animal care.
            </p>
            <div className="mt-8">
              <button className="bg-gradient-to-r from-accent-500 to-primary-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-accent-600 hover:to-primary-600 transition-all duration-300 transform hover:scale-105 shadow-medium">
                Get Notified
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Why Choose Section */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-3xl p-12 animate-on-scroll border border-primary-100 dark:border-primary-800">
        <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent mb-12">Why Choose Our Courses?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Award,
              title: 'Expert Instruction',
              description: 'Learn from Dr. Mohamed Saker with over 10 years of clinical experience in veterinary medicine.',
              delay: '0ms'
            },
            {
              icon: BookOpen,
              title: 'Practical Knowledge',
              description: 'Gain hands-on skills and real-world knowledge applicable to daily veterinary practice.',
              delay: '200ms'
            },
            {
              icon: Clock,
              title: 'Flexible Learning',
              description: 'Study at your own pace with course materials designed to fit your busy schedule.',
              delay: '400ms'
            }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="text-center group animate-on-scroll"
                style={{ animationDelay: item.delay }}
              >
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                  <div className="relative bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-800 dark:to-accent-800 rounded-full p-4 w-20 h-20 mx-auto">
                    <Icon className="h-12 w-12 text-primary-600 dark:text-primary-400 mx-auto" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4 transition-colors duration-300 group-hover:text-primary-600 dark:group-hover:text-primary-400">{item.title}</h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
      {/* Course Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        item={selectedCourse}
        type="course"
      />
    </div>
  );
};

export default Courses;
