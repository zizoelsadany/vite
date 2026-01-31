import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useScrollAnimations } from '../hooks/useScrollAnimation';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Clock, MessageCircle, Calendar, AlertCircle, GraduationCap } from 'lucide-react';

const Contact: React.FC = () => {
  const { state } = useApp();
  const { vetInfo } = state;
  const location = useLocation();
  const [isFromCourse, setIsFromCourse] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Initialize scroll animations
  useScrollAnimations('.animate-on-scroll');

  // Check if user came from course enrollment
  useEffect(() => {
    if (location.state?.fromCourse) {
      setIsFromCourse(true);
      setFormData(prev => ({
        ...prev,
        subject: 'Course Enrollment Inquiry',
        message: 'I am interested in enrolling in one of your courses. Please provide me with more information about available courses and enrollment process.'
      }));
    }
  }, [location.state]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="space-y-16">
      {/* Header Section */}
      <div className="text-center animate-on-scroll">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent mb-4">Contact Me</h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-4xl mx-auto leading-relaxed">
          Get in touch for veterinary consultations, appointments, or any questions about animal healthcare. I'm here to help your pets thrive.
        </p>
        <div className="flex justify-center mt-6">
          <div className="h-1 bg-gradient-to-r from-primary-500 to-accent-500 w-32 rounded-full"></div>
        </div>
      </div>

      {/* Course Enrollment Banner */}
      {isFromCourse && (
        <div className="bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-2xl p-8 animate-on-scroll">
          <div className="flex items-center mb-4">
            <GraduationCap className="h-8 w-8 mr-3" />
            <h2 className="text-2xl font-bold">Course Enrollment</h2>
          </div>
          <p className="text-lg mb-4">
            Great choice! You're interested in enrolling in our veterinary courses. 
            Please fill out the form below with your details, and we'll get back to you with enrollment information.
          </p>
          <div className="flex items-center text-sm opacity-90">
            <AlertCircle className="h-4 w-4 mr-2" />
            <span>We'll contact you within 24 hours with course details and enrollment options</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="space-y-8">
          {/* Get in Touch Card */}
          <section className="bg-white dark:bg-neutral-800 rounded-2xl shadow-large p-8 animate-on-scroll border border-neutral-100 dark:border-neutral-700">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-800 dark:to-accent-800 rounded-full p-3 mr-4">
                <MessageCircle className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Get in Touch</h2>
            </div>
            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  title: 'Email',
                  value: vetInfo.email,
                  description: 'For general inquiries and appointments',
                  color: 'primary'
                },
                {
                  icon: Phone,
                  title: 'Phone',
                  value: vetInfo.phone,
                  description: 'For urgent cases and emergencies',
                  color: 'accent'
                },
                {
                  icon: MapPin,
                  title: 'Address',
                  value: vetInfo.address,
                  description: 'Clinic location for in-person consultations',
                  color: 'primary'
                }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start group hover:bg-neutral-50 dark:hover:bg-neutral-700/50 p-4 rounded-xl transition-all duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`bg-gradient-to-r from-${item.color}-100 to-${item.color}-100 dark:from-${item.color}-800 dark:to-${item.color}-800 rounded-full p-2 mr-4 transition-transform duration-300 group-hover:scale-110`}>
                      <Icon className={`h-5 w-5 text-${item.color}-600 dark:text-${item.color}-400`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 dark:text-white mb-1">{item.title}</h3>
                      <p className="text-neutral-600 dark:text-neutral-300 mb-1">{item.value}</p>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Office Hours Card */}
          <section className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl p-8 animate-on-scroll border border-primary-100 dark:border-primary-800">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-accent-100 to-primary-100 dark:from-accent-800 dark:to-primary-800 rounded-full p-3 mr-4">
                <Clock className="h-6 w-6 text-accent-600 dark:text-accent-400" />
              </div>
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Office Hours</h2>
            </div>
            <div className="space-y-4">
              {[
                { days: 'Monday - Friday', hours: '9:00 AM - 6:00 PM', status: 'available' },
                { days: 'Saturday', hours: '10:00 AM - 4:00 PM', status: 'available' },
                { days: 'Sunday', hours: 'Emergency cases only', status: 'emergency' }
              ].map((schedule, index) => (
                <div
                  key={schedule.days}
                  className="flex items-center justify-between p-4 bg-white/50 dark:bg-neutral-800/50 rounded-xl backdrop-blur-sm hover:bg-white/70 dark:hover:bg-neutral-800/70 transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3" />
                    <div>
                      <p className="font-semibold text-neutral-900 dark:text-white">{schedule.days}</p>
                      <p className="text-neutral-600 dark:text-neutral-300">{schedule.hours}</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    schedule.status === 'available' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {schedule.status === 'available' ? 'Available' : 'Emergency'}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Emergency Notice */}
            <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mr-3 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-red-700 dark:text-red-300">24/7 Emergency Support</p>
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                    For life-threatening emergencies, please call immediately or visit the nearest emergency veterinary clinic.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Contact Form */}
        <section className="bg-white dark:bg-neutral-800 rounded-2xl shadow-large p-8 animate-on-scroll border border-neutral-100 dark:border-neutral-700">
          <div className="flex items-center mb-6">
            <div className="bg-gradient-to-r from-accent-100 to-primary-100 dark:from-accent-800 dark:to-primary-800 rounded-full p-3 mr-4">
              <Send className="h-6 w-6 text-accent-600 dark:text-accent-400" />
            </div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Send a Message</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-700/50 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:text-white transition-all duration-300 hover:bg-white dark:hover:bg-neutral-700"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-700/50 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:text-white transition-all duration-300 hover:bg-white dark:hover:bg-neutral-700"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-700/50 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:text-white transition-all duration-300 hover:bg-white dark:hover:bg-neutral-700"
                placeholder="General Inquiry"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-700/50 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:text-white transition-all duration-300 hover:bg-white dark:hover:bg-neutral-700 resize-none"
                placeholder="Tell me about your inquiry..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white py-4 px-4 rounded-xl font-semibold hover:from-primary-600 hover:to-accent-600 transition-all duration-300 transform hover:scale-105 shadow-medium hover:shadow-large disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center group"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5 mr-2 transition-transform duration-300 group-hover:translate-x-1" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Contact;
