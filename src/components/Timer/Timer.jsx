import { motion } from 'framer-motion';
import { FiPlay, FiPause, FiRotateCcw } from 'react-icons/fi';
import { usePomodoro } from '../../hooks/usePomodoro';

export default function Timer() {
  const { minutes, seconds, isRunning, sessions, start, pause, reset, progress } = usePomodoro();

  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="glass rounded-[18px] p-6 card-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Pomodoro Timer</h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {sessions} session{sessions !== 1 ? 's' : ''} today
        </span>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-slate-200 dark:text-slate-700"
            />
            <motion.circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="url(#timerGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.5 }}
            />
            <defs>
              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-slate-800 dark:text-white tabular-nums">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">Focus Time</span>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={isRunning ? pause : start}
            className="w-12 h-12 rounded-full gradient-bg text-white flex items-center justify-center shadow-lg shadow-indigo-500/30"
            aria-label={isRunning ? 'Pause' : 'Start'}
          >
            {isRunning ? <FiPause className="w-5 h-5" /> : <FiPlay className="w-5 h-5 ml-0.5" />}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={reset}
            className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            aria-label="Reset"
          >
            <FiRotateCcw className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
