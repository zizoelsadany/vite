import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Project, Course, VetInfo } from '../types';
import { initialVetInfo, initialProjects, initialCourses } from '../data/mockData';

// Storage keys
const STORAGE_KEYS = {
  VET_INFO: 'vet-vetInfo',
  PROJECTS: 'vet-projects',
  COURSES: 'vet-courses',
  DARK_MODE: 'vet-darkMode',
  PUBLIC_IMAGES: 'vet-publicImages'
};

// Load data from localStorage
const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

// Save data to localStorage
const saveToStorage = <T,>(key: string, data: T): void => {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
    console.log(`✅ Saved ${key} to localStorage`);
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
};

// Types
type AppState = {
  vetInfo: VetInfo;
  projects: Project[];
  courses: Course[];
  darkMode: boolean;
  publicImages: { [key: string]: string };
};

type AppAction =
  | { type: 'UPDATE_VET_INFO'; payload: VetInfo }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: Project }
  | { type: 'DELETE_PROJECT'; payload: string }
  | { type: 'ADD_COURSE'; payload: Course }
  | { type: 'UPDATE_COURSE'; payload: Course }
  | { type: 'DELETE_COURSE'; payload: string }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'ADD_PUBLIC_IMAGE'; payload: { key: string; url: string } }
  | { type: 'REMOVE_PUBLIC_IMAGE'; payload: string };

// Initial state
const initialState: AppState = {
  vetInfo: loadFromStorage(STORAGE_KEYS.VET_INFO, initialVetInfo),
  projects: loadFromStorage(STORAGE_KEYS.PROJECTS, initialProjects),
  courses: loadFromStorage(STORAGE_KEYS.COURSES, initialCourses),
  darkMode: loadFromStorage(STORAGE_KEYS.DARK_MODE, false),
  publicImages: loadFromStorage(STORAGE_KEYS.PUBLIC_IMAGES, {}),
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'UPDATE_VET_INFO':
      saveToStorage(STORAGE_KEYS.VET_INFO, action.payload);
      return { ...state, vetInfo: action.payload };
      
    case 'ADD_PROJECT':
      const newProjects = [...state.projects, action.payload];
      saveToStorage(STORAGE_KEYS.PROJECTS, newProjects);
      return { ...state, projects: newProjects };
      
    case 'UPDATE_PROJECT':
      const updatedProjects = state.projects.map(p => p.id === action.payload.id ? action.payload : p);
      saveToStorage(STORAGE_KEYS.PROJECTS, updatedProjects);
      return { ...state, projects: updatedProjects };
      
    case 'DELETE_PROJECT':
      const filteredProjects = state.projects.filter(p => p.id !== action.payload);
      saveToStorage(STORAGE_KEYS.PROJECTS, filteredProjects);
      return { ...state, projects: filteredProjects };
      
    case 'ADD_COURSE':
      const newCourses = [...state.courses, action.payload];
      saveToStorage(STORAGE_KEYS.COURSES, newCourses);
      return { ...state, courses: newCourses };
      
    case 'UPDATE_COURSE':
      const updatedCourses = state.courses.map(c => c.id === action.payload.id ? action.payload : c);
      saveToStorage(STORAGE_KEYS.COURSES, updatedCourses);
      return { ...state, courses: updatedCourses };
      
    case 'DELETE_COURSE':
      const filteredCourses = state.courses.filter(c => c.id !== action.payload);
      saveToStorage(STORAGE_KEYS.COURSES, filteredCourses);
      return { ...state, courses: filteredCourses };
      
    case 'TOGGLE_DARK_MODE':
      const newDarkMode = !state.darkMode;
      saveToStorage(STORAGE_KEYS.DARK_MODE, newDarkMode);
      return { ...state, darkMode: newDarkMode };
      
    case 'ADD_PUBLIC_IMAGE':
      const newPublicImages = { ...state.publicImages, [action.payload.key]: action.payload.url };
      saveToStorage(STORAGE_KEYS.PUBLIC_IMAGES, newPublicImages);
      return { ...state, publicImages: newPublicImages };
      
    case 'REMOVE_PUBLIC_IMAGE':
      const { [action.payload]: removed, ...remainingImages } = state.publicImages;
      saveToStorage(STORAGE_KEYS.PUBLIC_IMAGES, remainingImages);
      return { ...state, publicImages: remainingImages };
      
    default:
      return state;
  }
}

// Context
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  uploadImage: (file: File, type: 'vet' | 'project' | 'course', id?: string) => Promise<string>;
  makeImagePublic: (imageUrl: string, type: string, id: string) => string;
} | null>(null);

// Provider
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Upload image and return public URL
  const uploadImage = async (file: File, type: 'vet' | 'project' | 'course', id?: string): Promise<string> => {
    try {
      // Convert to base64
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      // Create public URL (this will be accessible from any device)
      const imageKey = `${type}-${id || Date.now()}`;
      const publicUrl = `/images/${imageKey}.jpg`;
      
      // Store in public images
      dispatch({ 
        type: 'ADD_PUBLIC_IMAGE', 
        payload: { key: imageKey, url: base64 } 
      });

      console.log(`✅ Image uploaded as public: ${publicUrl}`);
      return publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
  };

  // Convert image URL to public format
  const makeImagePublic = (imageUrl: string, type: string, id: string): string => {
    if (imageUrl.startsWith('/images/')) {
      return imageUrl; // Already public
    }
    
    // Convert base64 to public URL
    const imageKey = `${type}-${id}`;
    dispatch({ 
      type: 'ADD_PUBLIC_IMAGE', 
      payload: { key: imageKey, url: imageUrl } 
    });
    
    return `/images/${imageKey}.jpg`;
  };

  return (
    <AppContext.Provider value={{ state, dispatch, uploadImage, makeImagePublic }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
