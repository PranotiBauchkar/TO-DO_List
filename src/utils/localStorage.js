export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded or private browsing
  }
}

export const STORAGE_KEYS = {
  TASKS: 'taskflow_tasks',
  NOTES: 'taskflow_notes',
  THEME: 'taskflow_theme',
  DAILY_GOAL: 'taskflow_daily_goal',
  STREAK: 'taskflow_streak',
  POMODORO: 'taskflow_pomodoro',
  PROFILE: 'taskflow_profile',
  SKILLS: 'taskflow_skills',
  LINKS: 'taskflow_links',
};
