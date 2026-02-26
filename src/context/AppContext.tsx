import React, { createContext, useContext, useReducer, useEffect, ReactNode, useRef } from 'react';
import { Project, Course, VetInfo } from '../types';
import { initialVetInfo, initialProjects, initialCourses } from '../data/mockData';
import { loadRemoteData, saveRemoteData, isRemoteSyncEnabled, RemoteAppData } from '../services/RemoteDataService';

// Local storage keys
const STORAGE_KEYS = {
  VET_INFO: 'vet-vetInfo',
  PROJECTS: 'vet-projects',
  COURSES: 'vet-courses',
  DARK_MODE: 'vet-darkMode'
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
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
};

interface AppState {
  vetInfo: VetInfo;
  projects: Project[];
  courses: Course[];
  darkMode: boolean;
}

type AppAction =
  | { type: 'HYDRATE_STATE'; payload: Partial<AppState> }
  | { type: 'UPDATE_VET_INFO'; payload: VetInfo }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: Project }
  | { type: 'DELETE_PROJECT'; payload: string }
  | { type: 'ADD_COURSE'; payload: Course }
  | { type: 'UPDATE_COURSE'; payload: Course }
  | { type: 'DELETE_COURSE'; payload: string }
  | { type: 'TOGGLE_DARK_MODE' };

const initialState: AppState = {
  vetInfo: loadFromStorage(STORAGE_KEYS.VET_INFO, initialVetInfo),
  projects: loadFromStorage(STORAGE_KEYS.PROJECTS, initialProjects),
  courses: loadFromStorage(STORAGE_KEYS.COURSES, initialCourses),
  darkMode: loadFromStorage(STORAGE_KEYS.DARK_MODE, false),
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'HYDRATE_STATE':
      if (action.payload.vetInfo) saveToStorage(STORAGE_KEYS.VET_INFO, action.payload.vetInfo);
      if (action.payload.projects) saveToStorage(STORAGE_KEYS.PROJECTS, action.payload.projects);
      if (action.payload.courses) saveToStorage(STORAGE_KEYS.COURSES, action.payload.courses);
      if (typeof action.payload.darkMode === 'boolean') saveToStorage(STORAGE_KEYS.DARK_MODE, action.payload.darkMode);
      return { ...state, ...action.payload };
    case 'UPDATE_VET_INFO':
      const newVetInfo = { ...state, vetInfo: action.payload };
      saveToStorage(STORAGE_KEYS.VET_INFO, action.payload);
      return newVetInfo;
    case 'ADD_PROJECT':
      const newProjects = { ...state, projects: [...state.projects, action.payload] };
      saveToStorage(STORAGE_KEYS.PROJECTS, newProjects.projects);
      return newProjects;
    case 'UPDATE_PROJECT':
      const updatedProjects = {
        ...state,
        projects: state.projects.map(p => p.id === action.payload.id ? action.payload : p),
      };
      saveToStorage(STORAGE_KEYS.PROJECTS, updatedProjects.projects);
      return updatedProjects;
    case 'DELETE_PROJECT':
      const filteredProjects = {
        ...state,
        projects: state.projects.filter(p => p.id !== action.payload),
      };
      saveToStorage(STORAGE_KEYS.PROJECTS, filteredProjects.projects);
      return filteredProjects;
    case 'ADD_COURSE':
      const newCourses = { ...state, courses: [...state.courses, action.payload] };
      saveToStorage(STORAGE_KEYS.COURSES, newCourses.courses);
      return newCourses;
    case 'UPDATE_COURSE':
      const updatedCourses = {
        ...state,
        courses: state.courses.map(c => c.id === action.payload.id ? action.payload : c),
      };
      saveToStorage(STORAGE_KEYS.COURSES, updatedCourses.courses);
      return updatedCourses;
    case 'DELETE_COURSE':
      const filteredCourses = {
        ...state,
        courses: state.courses.filter(c => c.id !== action.payload),
      };
      saveToStorage(STORAGE_KEYS.COURSES, filteredCourses.courses);
      return filteredCourses;
    case 'TOGGLE_DARK_MODE':
      const newDarkMode = { ...state, darkMode: !state.darkMode };
      saveToStorage(STORAGE_KEYS.DARK_MODE, newDarkMode.darkMode);
      return newDarkMode;
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const hydrationFinished = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const hydrateFromRemote = async () => {
      if (!isRemoteSyncEnabled) {
        hydrationFinished.current = true;
        return;
      }

      try {
        const remoteState = await loadRemoteData();
        if (!cancelled && remoteState) {
          dispatch({ type: 'HYDRATE_STATE', payload: remoteState });
        }
      } catch (error) {
        console.error('Remote sync load failed:', error);
      } finally {
        if (!cancelled) {
          hydrationFinished.current = true;
        }
      }
    };

    hydrateFromRemote();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isRemoteSyncEnabled || !hydrationFinished.current) {
      return;
    }

    const timeout = window.setTimeout(() => {
      const remotePayload: RemoteAppData = {
        vetInfo: state.vetInfo,
        projects: state.projects,
        courses: state.courses,
        darkMode: state.darkMode,
      };

      saveRemoteData(remotePayload).catch((error) => {
        console.error('Remote sync save failed:', error);
      });
    }, 400);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [state.vetInfo, state.projects, state.courses, state.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
