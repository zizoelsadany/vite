import { Course, Project, VetInfo } from '../types';

export interface RemoteAppData {
  vetInfo: VetInfo;
  projects: Project[];
  courses: Course[];
  darkMode: boolean;
}

const FIREBASE_DATABASE_URL = process.env.REACT_APP_FIREBASE_DATABASE_URL?.replace(/\/+$/, '');
const REMOTE_DOCUMENT = 'vet-website';

export const isRemoteSyncEnabled = Boolean(FIREBASE_DATABASE_URL);

const getRemoteUrl = (): string => {
  if (!FIREBASE_DATABASE_URL) {
    throw new Error('Missing REACT_APP_FIREBASE_DATABASE_URL');
  }

  return `${FIREBASE_DATABASE_URL}/${REMOTE_DOCUMENT}.json`;
};

export const loadRemoteData = async (): Promise<Partial<RemoteAppData> | null> => {
  if (!isRemoteSyncEnabled) {
    return null;
  }

  const response = await fetch(getRemoteUrl(), {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to load remote data: ${response.status}`);
  }

  const payload = await response.json();
  if (!payload || typeof payload !== 'object') {
    return null;
  }

  return payload as Partial<RemoteAppData>;
};

export const saveRemoteData = async (data: RemoteAppData): Promise<void> => {
  if (!isRemoteSyncEnabled) {
    return;
  }

  const response = await fetch(getRemoteUrl(), {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Failed to save remote data: ${response.status}`);
  }
};
