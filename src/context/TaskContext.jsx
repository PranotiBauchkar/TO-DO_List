import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/localStorage';

const TaskContext = createContext();

function generateId() {
  return crypto.randomUUID();
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => loadFromStorage(STORAGE_KEYS.TASKS, []));
  const [dailyGoal, setDailyGoal] = useState(() =>
    loadFromStorage(STORAGE_KEYS.DAILY_GOAL, 5)
  );
  const [streak, setStreak] = useState(() =>
    loadFromStorage(STORAGE_KEYS.STREAK, { count: 0, lastDate: null })
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TASKS, tasks);
  }, [tasks]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.DAILY_GOAL, dailyGoal);
  }, [dailyGoal]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.STREAK, streak);
  }, [streak]);

  const updateStreak = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    const completedToday = tasks.filter(
      (t) =>
        t.status === 'completed' &&
        t.completedAt?.split('T')[0] === today
    ).length;

    if (completedToday >= dailyGoal) {
      setStreak((prev) => {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        const newCount =
          prev.lastDate === yesterdayStr || prev.lastDate === today
            ? prev.lastDate === today
              ? prev.count
              : prev.count + 1
            : prev.lastDate === null
              ? 1
              : 1;
        return { count: newCount, lastDate: today };
      });
    }
  }, [tasks, dailyGoal]);

  useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  const checkAllCompleted = useCallback(
    (updatedTasks) => {
      if (updatedTasks.length > 0 && updatedTasks.every((t) => t.status === 'completed')) {
        confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
        toast.success('🎉 All tasks completed! Amazing work!');
      }
    },
    []
  );

  const addTask = useCallback(
    (taskData) => {
      const newTask = {
        ...taskData,
        id: generateId(),
        createdAt: new Date().toISOString(),
        completedAt: null,
        tags: taskData.tags || [],
      };
      setTasks((prev) => {
        const updated = [...prev, newTask];
        return updated;
      });
      toast.success('Task created successfully!');
    },
    []
  );

  const updateTask = useCallback((id, updates) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const updated = { ...t, ...updates };
        if (updates.status === 'completed' && t.status !== 'completed') {
          updated.completedAt = new Date().toISOString();
        } else if (updates.status && updates.status !== 'completed') {
          updated.completedAt = null;
        }
        return updated;
      })
    );
    toast.success('Task updated!');
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast.success('Task deleted');
  }, []);

  const toggleComplete = useCallback(
    (id) => {
      setTasks((prev) => {
        const updated = prev.map((t) => {
          if (t.id !== id) return t;
          const isCompleting = t.status !== 'completed';
          return {
            ...t,
            status: isCompleting ? 'completed' : 'pending',
            completedAt: isCompleting ? new Date().toISOString() : null,
          };
        });
        checkAllCompleted(updated);
        return updated;
      });
    },
    [checkAllCompleted]
  );

  const moveTask = useCallback(
    (id, newStatus) => {
      setTasks((prev) => {
        const updated = prev.map((t) => {
          if (t.id !== id) return t;
          return {
            ...t,
            status: newStatus,
            completedAt: newStatus === 'completed' ? new Date().toISOString() : null,
          };
        });
        checkAllCompleted(updated);
        return updated;
      });
    },
    [checkAllCompleted]
  );

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleComplete,
        moveTask,
        dailyGoal,
        setDailyGoal,
        streak,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
}
