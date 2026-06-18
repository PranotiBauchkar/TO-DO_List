import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/localStorage';

const ProfileContext = createContext();

const DEFAULT_PROFILE = {
  name: '',
  email: '',
  phone: '',
  role: '',
  location: '',
  bio: '',
  avatar: '',
};

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE)
  );
  const [skills, setSkills] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SKILLS, [])
  );
  const [links, setLinks] = useState(() =>
    loadFromStorage(STORAGE_KEYS.LINKS, [])
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PROFILE, profile);
  }, [profile]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SKILLS, skills);
  }, [skills]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LINKS, links);
  }, [links]);

  const updateProfile = useCallback((updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
    toast.success('Profile updated!');
  }, []);

  const addSkill = useCallback((data) => {
    const skill = {
      id: crypto.randomUUID(),
      name: data.name.trim(),
      level: data.level || 'intermediate',
      createdAt: new Date().toISOString(),
    };
    setSkills((prev) => [...prev, skill]);
    toast.success('Skill added!');
  }, []);

  const updateSkill = useCallback((id, updates) => {
    setSkills((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
    toast.success('Skill updated!');
  }, []);

  const deleteSkill = useCallback((id) => {
    setSkills((prev) => prev.filter((s) => s.id !== id));
    toast.success('Skill deleted');
  }, []);

  const addLink = useCallback((data) => {
    const link = {
      id: crypto.randomUUID(),
      label: data.label.trim(),
      url: data.url.trim(),
      createdAt: new Date().toISOString(),
    };
    setLinks((prev) => [...prev, link]);
    toast.success('Link added!');
  }, []);

  const updateLink = useCallback((id, updates) => {
    setLinks((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...updates } : l))
    );
    toast.success('Link updated!');
  }, []);

  const deleteLink = useCallback((id) => {
    setLinks((prev) => prev.filter((l) => l.id !== id));
    toast.success('Link deleted');
  }, []);

  const clearProfile = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    setSkills([]);
    setLinks([]);
    toast.success('Profile reset');
  }, []);

  const getInitials = useCallback(() => {
    if (!profile.name.trim()) return '?';
    return profile.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }, [profile.name]);

  return (
    <ProfileContext.Provider
      value={{
        profile,
        skills,
        links,
        updateProfile,
        addSkill,
        updateSkill,
        deleteSkill,
        addLink,
        updateLink,
        deleteLink,
        clearProfile,
        getInitials,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}
