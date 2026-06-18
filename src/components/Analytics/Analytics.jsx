import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { getWeeklyProgress, getProductivityTrend } from '../../utils/taskHelpers';

const PIE_COLORS = ['#6366F1', '#8B5CF6', '#06B6D4', '#22C55E'];

const tooltipStyle = {
  backgroundColor: 'rgba(30, 41, 59, 0.9)',
  border: 'none',
  borderRadius: '12px',
  color: '#fff',
  fontSize: '12px',
};

export default function Analytics({ tasks }) {
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const pending = tasks.filter((t) => t.status === 'pending').length;
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
  const overdue = tasks.filter(
    (t) => t.dueDate && t.status !== 'completed' && new Date(t.dueDate) < new Date()
  ).length;

  const pieData = [
    { name: 'Completed', value: completed },
    { name: 'In Progress', value: inProgress },
    { name: 'Pending', value: pending },
    { name: 'Overdue', value: overdue },
  ].filter((d) => d.value > 0);

  const weeklyData = getWeeklyProgress(tasks);
  const trendData = getProductivityTrend(tasks);

  const chartCard = 'glass rounded-[18px] p-6 card-shadow';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={chartCard}
      >
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">
          Task Completion
        </h3>
        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[250px] flex items-center justify-center text-slate-400 text-sm">
            No data yet. Add some tasks!
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={chartCard}
      >
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">
          Weekly Progress
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" allowDecimals={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="completed" fill="#6366F1" radius={[8, 8, 0, 0]} name="Completed" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`${chartCard} lg:col-span-2`}
      >
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">
          Productivity Trend
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
            <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" unit="%" />
            <Tooltip contentStyle={tooltipStyle} />
            <Line
              type="monotone"
              dataKey="rate"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={{ fill: '#6366F1', r: 5 }}
              activeDot={{ r: 7 }}
              name="Productivity %"
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
