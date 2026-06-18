import { motion } from 'framer-motion';
import { FiRefreshCw, FiMessageSquare } from 'react-icons/fi';
import { useQuote } from '../../hooks/useQuote';

export default function QuoteWidget() {
  const { quote, refresh } = useQuote();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-[18px] p-5 card-shadow"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <FiMessageSquare className="w-4 h-4 text-secondary" />
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Daily Motivation</h3>
        </div>
        <button
          onClick={refresh}
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          aria-label="New quote"
        >
          <FiRefreshCw className="w-3.5 h-3.5 text-slate-400" />
        </button>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
        &ldquo;{quote.text}&rdquo;
      </p>
      <p className="text-xs text-slate-400 mt-2">— {quote.author}</p>
    </motion.div>
  );
}
