import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import DashboardCards from '../../components/DashboardCards';
import Timer from '../../components/Timer';
import QuoteWidget from '../../components/Widgets/QuoteWidget';
import GoalWidget from '../../components/Widgets/GoalWidget';
import TaskCard from '../../components/TaskCard';
import { useTasks } from '../../context/TaskContext';
import { getTaskStats } from '../../utils/taskHelpers';

export default function Dashboard() {
  const { tasks, toggleComplete, deleteTask } = useTasks();
  const stats = getTaskStats(tasks);
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">
          Dashboard
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Your productivity at a glance
        </p>
      </div>

      <DashboardCards stats={stats} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GoalWidget />
        <QuoteWidget />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Timer />

        <div className="glass rounded-[18px] p-6 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Recent Tasks</h3>
            <Link
              to="/tasks"
              className="flex items-center gap-1 text-xs text-primary hover:text-indigo-600 font-medium"
            >
              View all <FiArrowRight className="w-3 h-3" />
            </Link>
          </div>
          {recentTasks.length > 0 ? (
            <div className="space-y-3">
              {recentTasks.map((task) => (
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
              No tasks yet. Head to Tasks to create one!
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
