import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiTrash2, FiEdit2 } from 'react-icons/fi';
import { useNotes } from '../../context/NotesContext';

export default function Notes() {
  const { notes, addNote, updateNote, deleteNote, noteColors } = useNotes();
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: '', content: '', color: noteColors[0] });

  const handleCreate = () => {
    if (!form.title.trim() && !form.content.trim()) return;
    addNote(form);
    setForm({ title: '', content: '', color: noteColors[Math.floor(Math.random() * noteColors.length)] });
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setForm({ title: note.title, content: note.content, color: note.color });
  };

  const saveEdit = () => {
    updateNote(editingId, form);
    setEditingId(null);
    setForm({ title: '', content: '', color: noteColors[0] });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Notes</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Sticky notes for quick thoughts and reminders
          </p>
        </div>
      </div>

      <div className="glass rounded-[18px] p-5 card-shadow">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">
          {editingId ? 'Edit Note' : 'New Note'}
        </h3>
        <div className="space-y-3">
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Note title"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Write your note..."
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-sm text-slate-800 dark:text-white resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {noteColors.map((color) => (
                <button
                  key={color}
                  onClick={() => setForm({ ...form, color })}
                  className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
                    form.color === color ? 'border-slate-800 dark:border-white scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={`Color ${color}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              {editingId && (
                <button
                  onClick={() => {
                    setEditingId(null);
                    setForm({ title: '', content: '', color: noteColors[0] });
                  }}
                  className="px-4 py-2 rounded-xl text-sm text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
              )}
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={editingId ? saveEdit : handleCreate}
                className="flex items-center gap-2 px-4 py-2 rounded-xl gradient-bg text-white text-sm font-medium"
              >
                <FiPlus className="w-4 h-4" />
                {editingId ? 'Save' : 'Add Note'}
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <AnimatePresence mode="popLayout">
          {notes.map((note, i) => (
            <motion.div
              key={note.id}
              layout
              initial={{ opacity: 0, rotate: -2, scale: 0.9 }}
              animate={{ opacity: 1, rotate: i % 2 === 0 ? -1 : 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ y: -4, rotate: 0 }}
              className="rounded-[18px] p-5 shadow-lg relative min-h-[160px] flex flex-col"
              style={{ backgroundColor: note.color }}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-slate-800 text-sm">{note.title}</h4>
                <div className="flex gap-1">
                  <button
                    onClick={() => startEdit(note)}
                    className="p-1 rounded-lg hover:bg-black/10 transition-colors"
                    aria-label="Edit note"
                  >
                    <FiEdit2 className="w-3.5 h-3.5 text-slate-700" />
                  </button>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="p-1 rounded-lg hover:bg-black/10 transition-colors"
                    aria-label="Delete note"
                  >
                    <FiTrash2 className="w-3.5 h-3.5 text-slate-700" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-700 flex-1 whitespace-pre-wrap">{note.content}</p>
              <p className="text-[10px] text-slate-500 mt-3">
                {new Date(note.updatedAt).toLocaleDateString()}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {notes.length === 0 && (
        <div className="text-center py-12 glass rounded-[18px] card-shadow">
          <p className="text-slate-400 text-sm">No notes yet. Create your first sticky note above!</p>
        </div>
      )}
    </motion.div>
  );
}
