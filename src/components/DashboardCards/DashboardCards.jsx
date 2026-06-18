import { motion } from 'framer-motion';
import {
  FiList,
  FiCheckCircle,
  FiClock,
  FiAlertTriangle,
  FiTrendingUp,
} from 'react-icons/fi';

const cardConfig = [
  {
    key: 'total',
    label: 'Total Tasks',
    icon: FiList,
    gradient: 'from-indigo-500 to-indigo-600',
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
    iconColor: 'text-indigo-500',
  },
  {
    key: 'completed',
    label: 'Completed',
    icon: FiCheckCircle,
    gradient: 'from-green-500 to-emerald-600',
    bg: 'bg-green-50 dark:bg-green-900/20',
    iconColor: 'text-success',
  },
  {
    key: 'pending',
    label: 'Pending',
    icon: FiClock,
    gradient: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    iconColor: 'text-warning',
  },
  {
    key: 'overdue',
    label: 'Overdue',
    icon: FiAlertTriangle,
    gradient: 'from-red-500 to-rose-600',
    bg: 'bg-red-50 dark:bg-red-900/20',
    iconColor: 'text-danger',
  },
  {
    key: 'productivity',
    label: 'Productivity',
    icon: FiTrendingUp,
    gradient: 'from-purple-500 to-violet-600',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    iconColor: 'text-secondary',
    suffix: '%',
  },
];

export default function DashboardCards({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {cardConfig.map((card, i) => {
        const Icon = card.icon;
        const value = stats[card.key];
        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="glass rounded-[18px] p-5 card-shadow cursor-default"
          >
            <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center mb-3`}>
              <Icon className={`w-5 h-5 ${card.iconColor}`} />
            </div>
            <p className="text-2xl font-bold text-slate-800 dark:text-white">
              {value}{card.suffix || ''}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{card.label}</p>
            <div className={`mt-3 h-1 rounded-full bg-gradient-to-r ${card.gradient} opacity-60`} />
          </motion.div>
        );
      })}
    </div>
  );
}
