import React from 'react';
import { useApp } from '../context/AppContext';
import { useScrollAnimations, useParallax, useScrollAnimation } from '../hooks/useScrollAnimation';
import { Award, GraduationCap, Stethoscope, Heart } from 'lucide-react';

const About: React.FC = () => {
  const { state } = useApp();
  const { vetInfo } = state;
  
  // Initialize scroll animations
  useScrollAnimations('.animate-on-scroll');
  const heroRef = useParallax(0.2);
  const { elementRef: titleRef } = useScrollAnimation<HTMLDivElement>({ animationClass: 'animate-slide-in-left', delay: 200 });
  const { elementRef: profileRef } = useScrollAnimation<HTMLDivElement>({ animationClass: 'animate-slide-in-right', delay: 400 });

  return (
    <div className="space-y-16">
      <div ref={titleRef} className="text-center animate-on-scroll">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent mb-4">About Dr. Mohamed Saker</h1>
        <div className="w-32 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full animate-fade-in"></div>
      </div>

      {/* Profile Section */}
      <section ref={profileRef} className="bg-white dark:bg-neutral-800 rounded-2xl shadow-large p-8 animate-on-scroll border border-neutral-100 dark:border-neutral-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
            <img
              src={vetInfo.imageUrl}
              alt={vetInfo.name}
              className="relative w-full rounded-2xl shadow-medium transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent">{vetInfo.name}</h2>
            <p className="text-2xl text-primary-600 dark:text-primary-400 font-semibold">{vetInfo.title}</p>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-lg">
              {vetInfo.bio}
            </p>
            <div className="space-y-4">
              <div className="flex items-center group">
                <Stethoscope className="h-6 w-6 text-primary-600 dark:text-primary-400 mr-4 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-neutral-700 dark:text-neutral-300 text-lg"><strong>Experience:</strong> {vetInfo.experience}</span>
              </div>
              <div className="flex items-center group">
                <GraduationCap className="h-6 w-6 text-primary-600 dark:text-primary-400 mr-4 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-neutral-700 dark:text-neutral-300 text-lg"><strong>Education:</strong> {vetInfo.education}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-3xl p-12 animate-on-scroll border border-primary-100 dark:border-primary-800">
        <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent mb-12">My Philosophy</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Heart, title: 'Compassionate Care', description: 'Treating every animal with the love and respect they deserve, ensuring their comfort and well-being.', delay: '0ms' },
            { icon: Award, title: 'Excellence', description: 'Committed to providing the highest standard of veterinary care using the latest medical advancements.', delay: '200ms' },
            { icon: Stethoscope, title: 'Professional Expertise', description: 'Bringing years of experience and specialized knowledge to every case for optimal outcomes.', delay: '400ms' },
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
                  <Icon className="relative h-20 w-20 text-primary-600 dark:text-primary-400 mx-auto transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 transition-colors duration-300 group-hover:text-primary-600 dark:group-hover:text-primary-400">{item.title}</h3>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed Bio */}
      <section className="bg-white dark:bg-neutral-800 rounded-2xl shadow-large p-12 animate-on-scroll border border-neutral-100 dark:border-neutral-700">
        <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-accent-600 to-primary-600 dark:from-accent-400 dark:to-primary-400 bg-clip-text text-transparent mb-12">Professional Journey</h2>
        <div className="prose max-w-none space-y-6">
          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-lg animate-on-scroll">
            Dr. Mohamed Saker is a dedicated veterinary professional with over a decade of experience in animal healthcare. 
            His journey in veterinary medicine began at Cairo University, where he earned his Doctor of Veterinary Medicine degree.
          </p>
          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-lg animate-on-scroll">
            Throughout his career, Dr. Saker has worked with various types of animals, from household pets to livestock, 
            gaining comprehensive knowledge in different areas of veterinary medicine. His expertise ranges from routine check-ups 
            and vaccinations to complex surgical procedures.
          </p>
          <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-lg animate-on-scroll">
            Beyond clinical practice, Dr. Saker is passionate about education and community outreach. He regularly conducts 
            workshops and training sessions for pet owners and aspiring veterinarians, sharing his knowledge and promoting 
            responsible animal care practices in the community.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
