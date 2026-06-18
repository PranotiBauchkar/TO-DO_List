import { useState, useEffect, useCallback } from 'react';
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/localStorage';

const POMODORO_DURATION = 25 * 60;

export function usePomodoro() {
  const saved = loadFromStorage(STORAGE_KEYS.POMODORO, null);
  const [timeLeft, setTimeLeft] = useState(saved?.timeLeft ?? POMODORO_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(saved?.sessions ?? 0);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.POMODORO, { timeLeft, sessions });
  }, [timeLeft, sessions]);

  useEffect(() => {
    if (!isRunning) return;
    if (timeLeft <= 0) {
      setIsRunning(false);
      setSessions((s) => s + 1);
      setTimeLeft(POMODORO_DURATION);
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(POMODORO_DURATION);
  }, []);

  const progress = 1 - timeLeft / POMODORO_DURATION;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return { timeLeft, isRunning, sessions, start, pause, reset, progress, minutes, seconds, total: POMODORO_DURATION };
}
