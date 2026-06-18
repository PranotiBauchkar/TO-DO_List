export function seedDemoData() {
  if (localStorage.getItem('taskflow_tasks')) return;

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const fmt = (d) => d.toISOString().split('T')[0];

  const demoTasks = [
    {
      id: crypto.randomUUID(),
      title: 'Review project requirements',
      description: 'Go through the spec document and note any questions.',
      priority: 'high',
      dueDate: fmt(today),
      category: 'Work',
      tags: ['planning', 'urgent'],
      status: 'in-progress',
      createdAt: new Date(today.getTime() - 86400000).toISOString(),
      completedAt: null,
    },
    {
      id: crypto.randomUUID(),
      title: 'Morning workout',
      description: '30 min cardio + stretching',
      priority: 'medium',
      dueDate: fmt(today),
      category: 'Health',
      tags: ['fitness'],
      status: 'completed',
      createdAt: new Date(today.getTime() - 172800000).toISOString(),
      completedAt: today.toISOString(),
    },
    {
      id: crypto.randomUUID(),
      title: 'Buy groceries',
      description: 'Milk, eggs, bread, vegetables',
      priority: 'low',
      dueDate: fmt(tomorrow),
      category: 'Shopping',
      tags: ['errands'],
      status: 'pending',
      createdAt: today.toISOString(),
      completedAt: null,
    },
    {
      id: crypto.randomUUID(),
      title: 'Learn React hooks',
      description: 'Complete chapter 5 of the course',
      priority: 'medium',
      dueDate: fmt(nextWeek),
      category: 'Learning',
      tags: ['react', 'coding'],
      status: 'pending',
      createdAt: today.toISOString(),
      completedAt: null,
    },
    {
      id: crypto.randomUUID(),
      title: 'Submit expense report',
      description: 'Q1 expenses due',
      priority: 'high',
      dueDate: fmt(yesterday),
      category: 'Work',
      tags: ['finance'],
      status: 'pending',
      createdAt: new Date(today.getTime() - 259200000).toISOString(),
      completedAt: null,
    },
  ];

  localStorage.setItem('taskflow_tasks', JSON.stringify(demoTasks));

  const demoNotes = [
    {
      id: crypto.randomUUID(),
      title: 'Ideas',
      content: 'Build a portfolio project with animations and dark mode!',
      color: '#BBF7D0',
      createdAt: today.toISOString(),
      updatedAt: today.toISOString(),
    },
    {
      id: crypto.randomUUID(),
      title: 'Meeting Notes',
      content: 'Discuss sprint goals for next week. Focus on UI polish.',
      color: '#BFDBFE',
      createdAt: today.toISOString(),
      updatedAt: today.toISOString(),
    },
  ];

  localStorage.setItem('taskflow_notes', JSON.stringify(demoNotes));

  const demoProfile = {
    name: 'Alex Johnson',
    email: 'alex@taskflow.app',
    phone: '+1 555 0123',
    role: 'Product Designer',
    location: 'San Francisco, CA',
    bio: 'Passionate about building beautiful, user-friendly applications.',
    avatar: '',
  };

  const demoSkills = [
    { id: crypto.randomUUID(), name: 'React', level: 'expert', createdAt: today.toISOString() },
    { id: crypto.randomUUID(), name: 'UI/UX Design', level: 'intermediate', createdAt: today.toISOString() },
    { id: crypto.randomUUID(), name: 'TypeScript', level: 'intermediate', createdAt: today.toISOString() },
  ];

  const demoLinks = [
    { id: crypto.randomUUID(), label: 'GitHub', url: 'https://github.com', createdAt: today.toISOString() },
    { id: crypto.randomUUID(), label: 'LinkedIn', url: 'https://linkedin.com', createdAt: today.toISOString() },
  ];

  localStorage.setItem('taskflow_profile', JSON.stringify(demoProfile));
  localStorage.setItem('taskflow_skills', JSON.stringify(demoSkills));
  localStorage.setItem('taskflow_links', JSON.stringify(demoLinks));
}
