import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiDownload, FiGrid, FiList } from 'react-icons/fi';
import SearchBar from '../../components/SearchBar';
import FilterPanel from '../../components/FilterPanel';
import TaskCard from '../../components/TaskCard';
import TaskModal from '../../components/TaskModal';
import KanbanBoard from '../../components/KanbanBoard';
import { useTasks } from '../../context/TaskContext';
import { filterTasks, sortTasks } from '../../utils/taskHelpers';
import { exportTasksToPDF } from '../../utils/exportPdf';

export default function Tasks() {
  const { tasks, addTask, updateTask, deleteTask, toggleComplete, moveTask } = useTasks();
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ priority: '', category: '', status: '' });
  const [sortBy, setSortBy] = useState('newest');
  const [view, setView] = useState('list');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const filteredTasks = useMemo(() => {
    const filtered = filterTasks(tasks, { search, ...filters });
    return sortTasks(filtered, sortBy);
  }, [tasks, search, filters, sortBy]);

  const handleSave = (formData) => {
    if (editingTask) {
      updateTask(editingTask.id, formData);
    } else {
      addTask(formData);
    }
    setEditingTask(null);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const openCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Tasks</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => exportTasksToPDF(tasks)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <FiDownload className="w-4 h-4" />
            <span className="hidden sm:inline">Export PDF</span>
          </button>
          <div className="flex rounded-xl border border-slate-200 dark:border-slate-600 overflow-hidden">
            <button
              onClick={() => setView('list')}
              className={`p-2.5 transition-colors ${
                view === 'list'
                  ? 'bg-primary text-white'
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
              aria-label="List view"
            >
              <FiList className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('kanban')}
              className={`p-2.5 transition-colors ${
                view === 'kanban'
                  ? 'bg-primary text-white'
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
              aria-label="Kanban view"
            >
              <FiGrid className="w-4 h-4" />
            </button>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={openCreate}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-bg text-white text-sm font-medium shadow-lg shadow-indigo-500/25"
          >
            <FiPlus className="w-4 h-4" />
            Add Task
          </motion.button>
        </div>
      </div>

      <SearchBar value={search} onChange={setSearch} />
      <FilterPanel filters={filters} onChange={setFilters} sortBy={sortBy} onSortChange={setSortBy} />

      {view === 'list' ? (
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={deleteTask}
                  onToggle={toggleComplete}
                />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16 glass rounded-[18px] card-shadow"
              >
                <p className="text-slate-400 text-sm">No tasks found. Create your first task!</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <KanbanBoard
          tasks={filteredTasks}
          onMove={moveTask}
          onEdit={handleEdit}
          onDelete={deleteTask}
          onToggle={toggleComplete}
        />
      )}

      <TaskModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSave}
        task={editingTask}
      />
    </motion.div>
  );
}
