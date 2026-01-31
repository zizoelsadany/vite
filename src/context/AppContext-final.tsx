import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Project, Course, VetInfo } from '../types';
import { initialVetInfo, initialProjects, initialCourses } from '../data/mockData';
import { imageUploadService } from '../services/ImageUploadService';

// Storage keys
const STORAGE_KEYS = {
  VET_INFO: 'vet-vetInfo',
  PROJECTS: 'vet-projects',
  COURSES: 'vet-courses',
  DARK_MODE: 'vet-darkMode',
  USE_CLOUD_STORAGE: 'vet-useCloudStorage'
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
  useCloudStorage: boolean;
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
  | { type: 'TOGGLE_CLOUD_STORAGE' };

// Initial state
const initialState: AppState = {
  vetInfo: loadFromStorage(STORAGE_KEYS.VET_INFO, initialVetInfo),
  projects: loadFromStorage(STORAGE_KEYS.PROJECTS, initialProjects),
  courses: loadFromStorage(STORAGE_KEYS.COURSES, initialCourses),
  darkMode: loadFromStorage(STORAGE_KEYS.DARK_MODE, false),
  useCloudStorage: loadFromStorage(STORAGE_KEYS.USE_CLOUD_STORAGE, false),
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
      
    case 'TOGGLE_CLOUD_STORAGE':
      const newCloudStorage = !state.useCloudStorage;
      saveToStorage(STORAGE_KEYS.USE_CLOUD_STORAGE, newCloudStorage);
      return { ...state, useCloudStorage: newCloudStorage };
      
    default:
      return state;
  }
}

// Context
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  uploadImage: (file: File, type: 'vet' | 'project' | 'course') => Promise<string>;
} | null>(null);

// Provider
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Upload image function
  const uploadImage = async (file: File, type: 'vet' | 'project' | 'course'): Promise<string> => {
    try {
      if (state.useCloudStorage) {
        // Try cloud storage first
        const result = await imageUploadService.uploadImage(file, true);
        if (result.success && result.url) {
          console.log(`✅ Uploaded ${type} image to cloud:`, result.url);
          return result.url;
        }
      }

      // Fallback to base64
      const result = await imageUploadService.uploadImage(file, false);
      if (result.success && result.url) {
        console.log(`✅ Saved ${type} image as base64`);
        return result.url;
      }

      throw new Error('Failed to upload image');
    } catch (error) {
      console.error(`Error uploading ${type} image:`, error);
      throw error;
    }
  };

  return (
    <AppContext.Provider value={{ state, dispatch, uploadImage }}>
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
