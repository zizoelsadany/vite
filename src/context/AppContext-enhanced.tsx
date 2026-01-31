import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Project, Course, VetInfo } from '../types';
import { initialVetInfo, initialProjects, initialCourses } from '../data/mockData';

// Local storage keys (fallback)
const STORAGE_KEYS = {
  VET_INFO: 'vet-vetInfo',
  PROJECTS: 'vet-projects',
  COURSES: 'vet-courses',
  DARK_MODE: 'vet-darkMode'
};

// Load data from localStorage with fallback to initial data
const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
  try {
    const item = window.localStorage.getItem(key);
    if (item) {
      return JSON.parse(item);
    }
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error);
  }
  return defaultValue;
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

// Save data to server (for future implementation)
const saveToServer = async (key: string, data: any): Promise<void> => {
  try {
    // This is a placeholder for future server implementation
    // For now, we'll use localStorage as the primary storage
    console.log(`🔄 Attempting to save ${key} to server...`);
    // TODO: Implement server-side saving
    // await fetch('/api/save-data', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ key, data })
    // });
  } catch (error) {
    console.error(`Error saving ${key} to server:`, error);
  }
};

// Load data from server (for future implementation)
const loadFromServer = async (key: string): Promise<any> => {
  try {
    // This is a placeholder for future server implementation
    console.log(`🔄 Attempting to load ${key} from server...`);
    // TODO: Implement server-side loading
    // const response = await fetch(`/api/load-data?key=${key}`);
    // return await response.json();
    return null;
  } catch (error) {
    console.error(`Error loading ${key} from server:`, error);
    return null;
  }
};

// Types
type AppState = {
  vetInfo: VetInfo;
  projects: Project[];
  courses: Course[];
  darkMode: boolean;
};

type AppAction =
  | { type: 'UPDATE_VET_INFO'; payload: VetInfo }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: Project }
  | { type: 'DELETE_PROJECT'; payload: string }
  | { type: 'ADD_COURSE'; payload: Course }
  | { type: 'UPDATE_COURSE'; payload: Course }
  | { type: 'DELETE_COURSE'; payload: string }
  | { type: 'TOGGLE_DARK_MODE' };

// Initial state
const initialState: AppState = {
  vetInfo: loadFromStorage(STORAGE_KEYS.VET_INFO, initialVetInfo),
  projects: loadFromStorage(STORAGE_KEYS.PROJECTS, initialProjects),
  courses: loadFromStorage(STORAGE_KEYS.COURSES, initialCourses),
  darkMode: loadFromStorage(STORAGE_KEYS.DARK_MODE, false),
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'UPDATE_VET_INFO':
      saveToStorage(STORAGE_KEYS.VET_INFO, action.payload);
      saveToServer(STORAGE_KEYS.VET_INFO, action.payload);
      return { ...state, vetInfo: action.payload };
      
    case 'ADD_PROJECT':
      const newProjects = [...state.projects, action.payload];
      saveToStorage(STORAGE_KEYS.PROJECTS, newProjects);
      saveToServer(STORAGE_KEYS.PROJECTS, newProjects);
      return { ...state, projects: newProjects };
      
    case 'UPDATE_PROJECT':
      const updatedProjects = state.projects.map(p => p.id === action.payload.id ? action.payload : p);
      saveToStorage(STORAGE_KEYS.PROJECTS, updatedProjects);
      saveToServer(STORAGE_KEYS.PROJECTS, updatedProjects);
      return { ...state, projects: updatedProjects };
      
    case 'DELETE_PROJECT':
      const filteredProjects = state.projects.filter(p => p.id !== action.payload);
      saveToStorage(STORAGE_KEYS.PROJECTS, filteredProjects);
      saveToServer(STORAGE_KEYS.PROJECTS, filteredProjects);
      return { ...state, projects: filteredProjects };
      
    case 'ADD_COURSE':
      const newCourses = [...state.courses, action.payload];
      saveToStorage(STORAGE_KEYS.COURSES, newCourses);
      saveToServer(STORAGE_KEYS.COURSES, newCourses);
      return { ...state, courses: newCourses };
      
    case 'UPDATE_COURSE':
      const updatedCourses = state.courses.map(c => c.id === action.payload.id ? action.payload : c);
      saveToStorage(STORAGE_KEYS.COURSES, updatedCourses);
      saveToServer(STORAGE_KEYS.COURSES, updatedCourses);
      return { ...state, courses: updatedCourses };
      
    case 'DELETE_COURSE':
      const filteredCourses = state.courses.filter(c => c.id !== action.payload);
      saveToStorage(STORAGE_KEYS.COURSES, filteredCourses);
      saveToServer(STORAGE_KEYS.COURSES, filteredCourses);
      return { ...state, courses: filteredCourses };
      
    case 'TOGGLE_DARK_MODE':
      const newDarkMode = !state.darkMode;
      saveToStorage(STORAGE_KEYS.DARK_MODE, newDarkMode);
      return { ...state, darkMode: newDarkMode };
      
    default:
      return state;
  }
}

// Context
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

// Provider
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Sync with server on mount (for future implementation)
  useEffect(() => {
    const syncWithServer = async () => {
      try {
        // TODO: Implement server synchronization
        console.log('🔄 Checking for server updates...');
      } catch (error) {
        console.error('Error syncing with server:', error);
      }
    };
    
    syncWithServer();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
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
