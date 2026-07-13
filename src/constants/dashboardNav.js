// Drives the dashboard Sidebar the same way the old navSections config drove
// the docs sidebar — add a page here and it shows up in the nav automatically.

export const dashboardNavSections = [
  {
    title: null,
    items: [{ label: 'Overview', path: '/dashboard', icon: '🏠' }],
  },
  {
    title: 'Catalog',
    items: [
      { label: 'Products', path: '/dashboard/products', icon: '🧸' },
      { label: 'Tasks', path: '/dashboard/tasks', icon: '✅' },
      { label: 'Analytics', path: '/dashboard/analytics', icon: '📊' },
    ],
  },
  {
    title: 'Team',
    items: [{ label: 'Users', path: '/dashboard/users', icon: '👥' }],
  },
  {
    title: 'Account',
    items: [
      { label: 'Profile', path: '/dashboard/profile', icon: '🙂' },
      { label: 'Settings', path: '/dashboard/settings', icon: '⚙️' },
    ],
  },
];
