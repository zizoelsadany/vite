import React from 'react';
import { getImageWithFallback } from '../data/builtinImages';

interface PublicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallback?: string;
}

const PublicImage: React.FC<PublicImageProps> = ({ src, alt, className, fallback }) => {
  if (src.startsWith('/images/')) {
    const imageKey = src.replace('/images/', '').replace('.jpg', '');
    const imageData = getImageWithFallback(imageKey);
    return <img src={imageData} alt={alt} className={className} />;
  }
  if (src.startsWith('data:image/')) {
    return <img src={src} alt={alt} className={className} />;
  }
  if (src.startsWith('http')) {
    return <img src={src} alt={alt} className={className} />;
  }
  if (fallback) {
    return <img src={fallback} alt={alt} className={className} />;
  }
  return <div className={`bg-gray-200 ${className}`} />;
};

export default PublicImage;
