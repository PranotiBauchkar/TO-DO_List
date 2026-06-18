import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/localStorage';

const NotesContext = createContext();

const NOTE_COLORS = ['#FEF08A', '#BBF7D0', '#BFDBFE', '#FBCFE8', '#E9D5FF', '#FED7AA'];

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => loadFromStorage(STORAGE_KEYS.NOTES, []));

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.NOTES, notes);
  }, [notes]);

  const addNote = useCallback((data) => {
    const newNote = {
      id: crypto.randomUUID(),
      title: data.title || 'Untitled',
      content: data.content || '',
      color: data.color || NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes((prev) => [...prev, newNote]);
    toast.success('Note created!');
  }, []);

  const updateNote = useCallback((id, updates) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n
      )
    );
    toast.success('Note updated!');
  }, []);

  const deleteNote = useCallback((id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    toast.success('Note deleted');
  }, []);

  return (
    <NotesContext.Provider value={{ notes, addNote, updateNote, deleteNote, noteColors: NOTE_COLORS }}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNotes must be used within NotesProvider');
  return ctx;
}
