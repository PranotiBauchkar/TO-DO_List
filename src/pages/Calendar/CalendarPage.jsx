import { useState } from 'react';
import { motion } from 'framer-motion';
import Calendar from '../../components/Calendar';
import TaskCard from '../../components/TaskCard';
import { useTasks } from '../../context/TaskContext';

export default function CalendarPage() {
  const { tasks, toggleComplete, deleteTask } = useTasks();
  const [selectedDate, setSelectedDate] = useState(null);
  const [dayTasks, setDayTasks] = useState([]);

  const handleDateClick = (date, tasksForDay) => {
    setSelectedDate(date);
    setDayTasks(tasksForDay);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Calendar</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          View your task deadlines by month
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Calendar tasks={tasks} onDateClick={handleDateClick} />
        </div>

        <div className="glass rounded-[18px] p-6 card-shadow">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">
            {selectedDate
              ? selectedDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                })
              : 'Select a date'}
          </h3>

          {dayTasks.length > 0 ? (
            <div className="space-y-3">
              {dayTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={() => {}}
                  onDelete={deleteTask}
                  onToggle={toggleComplete}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 text-center py-8">
              {selectedDate ? 'No tasks for this date' : 'Click a date to see tasks'}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
