export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: number;
  imageUrl: string;
}

export interface VetInfo {
  name: string;
  title: string;
  bio: string;
  experience: string;
  education: string;
  imageUrl: string;
  email: string;
  phone: string;
  address: string;
}
