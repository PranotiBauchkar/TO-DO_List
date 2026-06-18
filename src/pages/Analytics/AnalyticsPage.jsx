import { motion } from 'framer-motion';
import Analytics from '../../components/Analytics';
import { useTasks } from '../../context/TaskContext';
import { getTaskStats } from '../../utils/taskHelpers';

export default function AnalyticsPage() {
  const { tasks } = useTasks();
  const stats = getTaskStats(tasks);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Analytics</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Track your productivity and task completion trends
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: stats.total, color: 'text-indigo-500' },
          { label: 'Completed', value: stats.completed, color: 'text-success' },
          { label: 'Pending', value: stats.pending, color: 'text-warning' },
          { label: 'Productivity', value: `${stats.productivity}%`, color: 'text-secondary' },
        ].map((item) => (
          <div key={item.label} className="glass rounded-[18px] p-4 card-shadow text-center">
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      <Analytics tasks={tasks} />
    </motion.div>
  );
}
