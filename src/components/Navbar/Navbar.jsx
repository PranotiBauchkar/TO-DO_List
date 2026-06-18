import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiMenu, FiSun, FiMoon, FiBell } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';
import { useTasks } from '../../context/TaskContext';
import { useProfile } from '../../context/ProfileContext';
import { isOverdue } from '../../utils/taskHelpers';

export default function Navbar({ onMenuClick }) {
  const { darkMode, toggleTheme } = useTheme();
  const { tasks } = useTasks();
  const { profile, getInitials } = useProfile();
  const overdueCount = tasks.filter((t) => isOverdue(t)).length;
  const greeting = profile.name ? `Welcome back, ${profile.name.split(' ')[0]}!` : 'Welcome back!';

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-30 glass border-b border-slate-200/50 dark:border-slate-700/50 px-4 md:px-6 py-3"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Toggle menu"
          >
            <FiMenu className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-slate-800 dark:text-white">
              {greeting} 👋
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="relative p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Notifications"
          >
            <FiBell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            {overdueCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {overdueCount}
              </span>
            )}
          </button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-all"
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <FiSun className="w-5 h-5 text-amber-400" />
            ) : (
              <FiMoon className="w-5 h-5 text-indigo-500" />
            )}
          </motion.button>

          <Link
            to="/profile"
            className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center text-white text-sm font-bold shadow-md shadow-indigo-500/25 hover:opacity-90 transition-opacity"
            title="Profile"
          >
            {profile.avatar ? (
              <img src={profile.avatar} alt="" className="w-full h-full rounded-xl object-cover" />
            ) : (
              getInitials()
            )}
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
