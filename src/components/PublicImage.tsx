import React from 'react';
import { publicImagesService } from '../services/PublicImagesService';

interface PublicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallback?: string;
}

const PublicImage: React.FC<PublicImageProps> = ({ src, alt, className, fallback }) => {
  // If it's already a public URL, get the actual image data
  if (src.startsWith('/images/')) {
    const imageKey = src.replace('/images/', '').replace('.jpg', '');
    const imageData = publicImagesService.getImage(imageKey);
    
    if (imageData) {
      return <img src={imageData} alt={alt} className={className} />;
    }
  }

  // If it's a base64 image, use it directly
  if (src.startsWith('data:image/')) {
    return <img src={src} alt={alt} className={className} />;
  }

  // If it's an external URL, use it directly
  if (src.startsWith('http')) {
    return <img src={src} alt={alt} className={className} />;
  }

  // Fallback
  if (fallback) {
    return <img src={fallback} alt={alt} className={className} />;
  }

  return <div className={`bg-gray-200 ${className}`} />;
};

export default PublicImage;
