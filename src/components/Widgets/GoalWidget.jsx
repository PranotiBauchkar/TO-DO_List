import { motion } from 'framer-motion';
import { FiTarget, FiAward } from 'react-icons/fi';
import { useTasks } from '../../context/TaskContext';

export default function GoalWidget() {
  const { tasks, dailyGoal, setDailyGoal, streak } = useTasks();

  const today = new Date().toISOString().split('T')[0];
  const completedToday = tasks.filter(
    (t) => t.status === 'completed' && t.completedAt?.split('T')[0] === today
  ).length;

  const progress = Math.min((completedToday / dailyGoal) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-[18px] p-5 card-shadow"
    >
      <div className="flex items-center gap-2 mb-4">
        <FiTarget className="w-4 h-4 text-accent" />
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Daily Goal</h3>
      </div>

      <div className="flex items-end justify-between mb-3">
        <div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">
            {completedToday}
            <span className="text-lg text-slate-400 font-normal">/{dailyGoal}</span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">tasks completed today</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/20">
          <FiAward className="w-4 h-4 text-orange-500" />
          <span className="text-sm font-bold text-orange-500">{streak.count}</span>
          <span className="text-xs text-slate-500">day streak</span>
        </div>
      </div>

      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden mb-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full rounded-full gradient-bg"
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="text-xs text-slate-500 dark:text-slate-400">Goal:</label>
        <input
          type="number"
          min={1}
          max={20}
          value={dailyGoal}
          onChange={(e) => setDailyGoal(Number(e.target.value) || 1)}
          className="w-16 px-2 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-sm text-center"
        />
        <span className="text-xs text-slate-500">tasks/day</span>
      </div>
    </motion.div>
  );
}
