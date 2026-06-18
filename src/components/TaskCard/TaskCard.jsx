import { motion } from 'framer-motion';
import {
  FiEdit2,
  FiTrash2,
  FiCheck,
  FiRotateCcw,
  FiCalendar,
  FiTag,
} from 'react-icons/fi';
import { PRIORITY_COLORS, PRIORITY_DOT, isOverdue } from '../../utils/taskHelpers';

export default function TaskCard({ task, onEdit, onDelete, onToggle, dragHandleProps }) {
  const overdue = isOverdue(task);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className={`glass rounded-[18px] p-4 card-shadow border ${
        overdue ? 'border-danger/30' : 'border-transparent'
      } ${task.status === 'completed' ? 'opacity-75' : ''}`}
    >
      <div className="flex items-start gap-3">
        {dragHandleProps && (
          <div {...dragHandleProps} className="cursor-grab active:cursor-grabbing pt-1 text-slate-400">
            ⠿
          </div>
        )}

        <button
          onClick={() => onToggle(task.id)}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
            task.status === 'completed'
              ? 'bg-success border-success text-white'
              : 'border-slate-300 dark:border-slate-600 hover:border-primary'
          }`}
          aria-label={task.status === 'completed' ? 'Mark pending' : 'Mark complete'}
        >
          {task.status === 'completed' && <FiCheck className="w-3 h-3" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`w-2 h-2 rounded-full ${PRIORITY_DOT[task.priority]}`} />
            <h3
              className={`font-medium text-sm text-slate-800 dark:text-white truncate ${
                task.status === 'completed' ? 'line-through text-slate-400' : ''
              }`}
            >
              {task.title}
            </h3>
            {overdue && (
              <span className="text-[10px] font-semibold text-danger bg-red-50 dark:bg-red-900/30 px-1.5 py-0.5 rounded-full">
                Overdue
              </span>
            )}
          </div>

          {task.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-2">
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${PRIORITY_COLORS[task.priority]}`}>
              {task.priority}
            </span>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
              {task.category}
            </span>
            {task.dueDate && (
              <span className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                <FiCalendar className="w-3 h-3" />
                {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>

          {task.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {task.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"
                >
                  <FiTag className="w-2.5 h-2.5" />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {task.status === 'completed' ? (
            <button
              onClick={() => onToggle(task.id)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-warning transition-colors"
              aria-label="Mark pending"
            >
              <FiRotateCcw className="w-3.5 h-3.5" />
            </button>
          ) : null}
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-primary transition-colors"
            aria-label="Edit task"
          >
            <FiEdit2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-danger transition-colors"
            aria-label="Delete task"
          >
            <FiTrash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
