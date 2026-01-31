import { Project, Course, VetInfo } from '../types';

export const initialVetInfo: VetInfo = {
  name: 'Mohamed Saker',
  title: 'Veterinary Doctor',
  bio: 'Experienced veterinary doctor with over 10 years of practice in animal healthcare and surgery.',
  experience: '10+ years',
  education: 'Doctor of Veterinary Medicine, Cairo University',
  imageUrl: 'https://images.unsplash.com/photo-1601758345942-3d0e2b7b7c5b?w=400&h=400&fit=crop',
  email: 'mohamed.saker@vetclinic.com',
  phone: '+20 123 456 7890',
  address: 'Cairo, Egypt'
};

export const initialProjects: Project[] = [
  {
    id: '1',
    title: 'Animal Surgery Project',
    description: 'Advanced surgical procedures for small animals with modern equipment.',
    imageUrl: 'https://images.unsplash.com/photo-1576498228832-6c9a5a6b6c4c?w=400&h=300&fit=crop',
    date: '2024-01-15'
  },
  {
    id: '2',
    title: 'Vaccination Campaign',
    description: 'Community vaccination program for stray animals in Cairo.',
    imageUrl: 'https://images.unsplash.com/photo-1601758345942-3d0e2b7b7c5b?w=400&h=300&fit=crop',
    date: '2024-02-20'
  },
  {
    id: '3',
    title: 'Pet Nutrition Research',
    description: 'Research project on optimal nutrition for domestic pets.',
    imageUrl: 'https://images.unsplash.com/photo-1583337116000-2199d1f8d8f6?w=400&h=300&fit=crop',
    date: '2024-03-10'
  },
  {
    id: '4',
    title: 'Emergency Response Team',
    description: '24/7 emergency veterinary service for critical cases.',
    imageUrl: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&h=300&fit=crop',
    date: '2024-04-05'
  }
];

export const initialCourses: Course[] = [
  {
    id: '1',
    title: 'Basic Animal Care',
    description: 'Learn the fundamentals of animal healthcare and nutrition.',
    duration: '4 weeks',
    price: 150,
    imageUrl: 'https://images.unsplash.com/photo-1447069381530-cf4d933f517a?w=400&h=300&fit=crop'
  },
  {
    id: '2',
    title: 'Advanced Veterinary Surgery',
    description: 'Master advanced surgical techniques for small animals.',
    duration: '8 weeks',
    price: 500,
    imageUrl: 'https://images.unsplash.com/photo-1574158632622-40b1f9f2b032?w=400&h=300&fit=crop'
  },
  {
    id: '3',
    title: 'Animal Behavior Training',
    description: 'Understanding and modifying animal behavior through positive reinforcement.',
    duration: '6 weeks',
    price: 300,
    imageUrl: 'https://images.unsplash.com/photo-1450776067892-4d3a3c3347a5?w=400&h=300&fit=crop'
  },
  {
    id: '4',
    title: 'Pet First Aid',
    description: 'Essential first aid techniques for pet emergencies.',
    duration: '2 weeks',
    price: 100,
    imageUrl: 'https://images.unsplash.com/photo-1583337116000-2199d1f8d8f6?w=400&h=300&fit=crop'
  }
];
