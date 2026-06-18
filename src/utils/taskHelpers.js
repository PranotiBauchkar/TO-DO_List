export const PRIORITIES = ['high', 'medium', 'low'];
export const STATUSES = ['pending', 'in-progress', 'completed'];
export const CATEGORIES = ['Work', 'Personal', 'Health', 'Shopping', 'Learning', 'Other'];

export const PRIORITY_COLORS = {
  high: 'text-danger bg-red-50 dark:bg-red-900/20',
  medium: 'text-warning bg-amber-50 dark:bg-amber-900/20',
  low: 'text-success bg-green-50 dark:bg-green-900/20',
};

export const PRIORITY_DOT = {
  high: 'bg-danger',
  medium: 'bg-warning',
  low: 'bg-success',
};

export const STATUS_LABELS = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  completed: 'Completed',
};

export function isOverdue(task) {
  if (!task.dueDate || task.status === 'completed') return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(task.dueDate);
  due.setHours(0, 0, 0, 0);
  return due < today;
}

export function getTaskStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const pending = tasks.filter((t) => t.status !== 'completed').length;
  const overdue = tasks.filter((t) => isOverdue(t)).length;
  const productivity = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { total, completed, pending, overdue, productivity };
}

export function filterTasks(tasks, { search, priority, category, status }) {
  return tasks.filter((task) => {
    if (search) {
      const q = search.toLowerCase();
      const matchTitle = task.title.toLowerCase().includes(q);
      const matchTags = task.tags?.some((tag) => tag.toLowerCase().includes(q));
      if (!matchTitle && !matchTags) return false;
    }
    if (priority && task.priority !== priority) return false;
    if (category && task.category !== category) return false;
    if (status && task.status !== status) return false;
    return true;
  });
}

export function sortTasks(tasks, sortBy) {
  const sorted = [...tasks];
  switch (sortBy) {
    case 'oldest':
      return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    case 'dueDate':
      return sorted.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    case 'priority': {
      const order = { high: 0, medium: 1, low: 2 };
      return sorted.sort((a, b) => order[a.priority] - order[b.priority]);
    }
    case 'newest':
    default:
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
}

export function createEmptyTask() {
  return {
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    category: 'Personal',
    tags: [],
    status: 'pending',
  };
}

export function getWeeklyProgress(tasks) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  return days.map((day, i) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    const completed = tasks.filter(
      (t) =>
        t.status === 'completed' &&
        t.completedAt &&
        t.completedAt.split('T')[0] === dateStr
    ).length;
    return { day, completed };
  });
}

export function getProductivityTrend(tasks) {
  const weeks = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - i * 7 - now.getDay());
    weekStart.setHours(0, 0, 0, 0);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    weekEnd.setHours(23, 59, 59, 999);

    const weekTasks = tasks.filter((t) => {
      if (!t.completedAt) return false;
      const d = new Date(t.completedAt);
      return d >= weekStart && d <= weekEnd;
    });

    const total = tasks.filter((t) => {
      const d = new Date(t.createdAt);
      return d <= weekEnd;
    }).length;

    const rate = total > 0 ? Math.round((weekTasks.length / total) * 100) : 0;
    weeks.push({ week: `W${6 - i}`, rate });
  }
  return weeks;
}
