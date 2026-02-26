// Built-in images for deployment
// This file contains all the images that will be included in the deployed website

export const BUILTIN_IMAGES = {
  // Default vet profile image
  'vet-profile': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABkAAAAZICAYAAADiGtqFAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAABvSURBVHhe7cEBDQAAAMKg909tDjegAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBby6EDAAFoB1fZAAAAAElFTkSuQmCC',

  // Default project images
  'project-1': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX',

  'project-2': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/8A8A',

  // Default course images
  'course-1': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/8A8A',

  'course-2': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/8A8A',

  // Placeholder images
  'placeholder': 'https://via.placeholder.com/400x300/e0e7ff/6366f1?text=Veterinary+Image',
  'placeholder-project': 'https://via.placeholder.com/400x300/ddd6fe/7c3aed?text=Project+Image',
  'placeholder-course': 'https://via.placeholder.com/400x300/fce7f3/ec4899?text=Course+Image'
};

// Function to get image with fallback to built-in images
export const getImageWithFallback = (imageKey: string): string => {
  // Try to get from localStorage first (supports both current and legacy keys).
  const storedImages = localStorage.getItem('vet-publicImages') || localStorage.getItem('publicImages');
  if (storedImages) {
    try {
      const images = JSON.parse(storedImages);
      if (images[imageKey]) {
        return images[imageKey];
      }
    } catch (error) {
      console.error('Error reading stored images:', error);
    }
  }

  // Fallback to built-in images
  if (imageKey in BUILTIN_IMAGES) {
    return BUILTIN_IMAGES[imageKey as keyof typeof BUILTIN_IMAGES];
  }

  // Final fallback
  return BUILTIN_IMAGES.placeholder;
};

// Function to add image to built-in collection (for development)
export const addBuiltinImage = (key: string, base64Data: string) => {
  // This would be used during development to update the built-in images
  console.log(`To make this image permanent, add this to BUILTIN_IMAGES in src/data/builtinImages.ts:`);
  console.log(`'${key}': '${base64Data}',`);
};
