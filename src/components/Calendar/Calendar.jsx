import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Calendar({ tasks, onDateClick }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getTasksForDate = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return tasks.filter((t) => t.dueDate === dateStr);
  };

  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="aspect-square" />);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayTasks = getTasksForDate(day);
    const isToday = date.getTime() === today.getTime();
    const hasOverdue = dayTasks.some(
      (t) => t.status !== 'completed' && date < today
    );

    cells.push(
      <motion.button
        key={day}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onDateClick?.(new Date(year, month, day), dayTasks)}
        className={`aspect-square rounded-xl p-1 flex flex-col items-center justify-start transition-all text-sm ${
          isToday
            ? 'gradient-bg text-white font-bold shadow-md'
            : hasOverdue
              ? 'bg-red-50 dark:bg-red-900/20 text-danger'
              : dayTasks.length > 0
                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50'
                : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
        }`}
      >
        <span className="text-xs font-medium">{day}</span>
        {dayTasks.length > 0 && (
          <div className="flex gap-0.5 mt-0.5 flex-wrap justify-center">
            {dayTasks.slice(0, 3).map((t) => (
              <span
                key={t.id}
                className={`w-1.5 h-1.5 rounded-full ${
                  t.status === 'completed'
                    ? 'bg-success'
                    : t.priority === 'high'
                      ? 'bg-danger'
                      : t.priority === 'medium'
                        ? 'bg-warning'
                        : 'bg-success'
                }`}
              />
            ))}
          </div>
        )}
      </motion.button>
    );
  }

  return (
    <div className="glass rounded-[18px] p-6 card-shadow">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h3>
        <div className="flex gap-1">
          <button
            onClick={prevMonth}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Previous month"
          >
            <FiChevronLeft className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
          <button
            onClick={nextMonth}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Next month"
          >
            <FiChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-xs font-medium text-slate-500 dark:text-slate-400 py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">{cells}</div>
    </div>
  );
}
