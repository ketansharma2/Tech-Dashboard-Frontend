import { UserRole } from '@/types/auth.types';
import { LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  roles: UserRole[];
  badge?: {
    text: string;
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  };
}

export interface NavSection {
  id: string;
  label?: string;
  items: NavItem[];
  roles: UserRole[];
}

// Common task navigation for all roles
const commonTaskNav: NavItem[] = [
  {
    id: 'my-day',
    label: 'My Day',
    href: '/my-day',
    icon: 'Sun',
    roles: ['SUPERADMIN', 'ADMIN', 'HOD', 'LEAD', 'ASSOCIATE'],
  },
  {
    id: 'important',
    label: 'Important',
    href: '/important',
    icon: 'Star',
    roles: ['SUPERADMIN', 'ADMIN', 'HOD', 'LEAD', 'ASSOCIATE'],
  },
  {
    id: 'planned',
    label: 'Planned',
    href: '/planned',
    icon: 'Calendar',
    roles: ['SUPERADMIN', 'ADMIN', 'HOD', 'LEAD', 'ASSOCIATE'],
  },
  {
    id: 'assigned',
    label: 'Assigned to Me',
    href: '/assigned',
    icon: 'UserCheck',
    roles: ['SUPERADMIN', 'ADMIN', 'HOD', 'LEAD', 'ASSOCIATE'],
  },
  {
    id: 'meetings',
    label: 'Meetings',
    href: '/meetings',
    icon: 'Video',
    roles: ['SUPERADMIN', 'ADMIN', 'HOD', 'LEAD', 'ASSOCIATE'],
  },
  {
    id: 'tasks',
    label: 'Tasks',
    href: '/tasks',
    icon: 'CheckSquare',
    roles: ['SUPERADMIN', 'ADMIN', 'HOD', 'LEAD', 'ASSOCIATE'],
  },
];

// SUPERADMIN specific navigation
const superAdminNav: NavItem[] = [
  {
    id: 'companies',
    label: 'Companies',
    href: '/companies',
    icon: 'Building2',
    roles: ['SUPERADMIN'],
  },
  {
    id: 'users',
    label: 'Users',
    href: '/users',
    icon: 'Users',
    roles: ['SUPERADMIN'],
  },
  {
    id: 'departments',
    label: 'Departments',
    href: '/departments',
    icon: 'Building',
    roles: ['SUPERADMIN'],
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '/projects',
    icon: 'FolderKanban',
    roles: ['SUPERADMIN'],
  },
  {
    id: 'reports',
    label: 'Reports',
    href: '/reports',
    icon: 'FileText',
    roles: ['SUPERADMIN'],
  },
  {
    id: 'analytics',
    label: 'Analytics',
    href: '/analytics',
    icon: 'BarChart3',
    roles: ['SUPERADMIN'],
  },
];

const superAdminSystemNav: NavItem[] = [
  {
    id: 'roles-permissions',
    label: 'Roles & Permissions',
    href: '/roles-permissions',
    icon: 'Shield',
    roles: ['SUPERADMIN'],
  },
  {
    id: 'system-settings',
    label: 'System Settings',
    href: '/system-settings',
    icon: 'Settings',
    roles: ['SUPERADMIN'],
  },
  {
    id: 'audit-logs',
    label: 'Audit Logs',
    href: '/audit-logs',
    icon: 'FileSearch',
    roles: ['SUPERADMIN'],
  },
  {
    id: 'integrations',
    label: 'Integrations',
    href: '/integrations',
    icon: 'Plug',
    roles: ['SUPERADMIN'],
  },
];

// ADMIN specific navigation
const adminNav: NavItem[] = [
  {
    id: 'users',
    label: 'Users',
    href: '/users',
    icon: 'Users',
    roles: ['ADMIN'],
  },
  {
    id: 'departments',
    label: 'Departments',
    href: '/departments',
    icon: 'Building',
    roles: ['ADMIN'],
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '/projects',
    icon: 'FolderKanban',
    roles: ['ADMIN'],
  },
  {
    id: 'reports',
    label: 'Reports',
    href: '/reports',
    icon: 'FileText',
    roles: ['ADMIN'],
  },
  {
    id: 'analytics',
    label: 'Analytics',
    href: '/analytics',
    icon: 'BarChart3',
    roles: ['ADMIN'],
  },
];

// HOD specific navigation
const hodNav: NavItem[] = [
  {
    id: 'department',
    label: 'Department',
    href: '/department',
    icon: 'Building',
    roles: ['HOD'],
  },
  {
    id: 'users',
    label: 'Users',
    href: '/users',
    icon: 'Users',
    roles: ['HOD'],
  },
  {
    id: 'team',
    label: 'Team',
    href: '/team',
    icon: 'Users',
    roles: ['HOD'],
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '/projects',
    icon: 'FolderKanban',
    roles: ['HOD'],
  },
  {
    id: 'reports',
    label: 'Reports',
    href: '/reports',
    icon: 'FileText',
    roles: ['HOD'],
  },
];

// LEAD specific navigation
const leadNav: NavItem[] = [
  {
    id: 'team',
    label: 'Team',
    href: '/team',
    icon: 'Users',
    roles: ['LEAD'],
  },
  {
    id: 'users',
    label: 'Users',
    href: '/users',
    icon: 'Users',
    roles: ['LEAD'],
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '/projects',
    icon: 'FolderKanban',
    roles: ['LEAD'],
  },
  {
    id: 'reports',
    label: 'Reports',
    href: '/reports',
    icon: 'FileText',
    roles: ['LEAD'],
  },
];

// ASSOCIATE specific navigation
const associateNav: NavItem[] = [
  {
    id: 'my-projects',
    label: 'My Projects',
    href: '/my-projects',
    icon: 'FolderKanban',
    roles: ['ASSOCIATE'],
  },
  {
    id: 'my-reports',
    label: 'My Reports',
    href: '/my-reports',
    icon: 'FileText',
    roles: ['ASSOCIATE'],
  },
];

// Navigation sections by role
export const navigationSections: Record<UserRole, NavSection[]> = {
  SUPERADMIN: [
    {
      id: 'common',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          href: '/dashboard',
          icon: 'LayoutDashboard',
          roles: ['SUPERADMIN'],
        },
      ],
      roles: ['SUPERADMIN'],
    },
    {
      id: 'tasks',
      label: 'Personal',
      items: commonTaskNav,
      roles: ['SUPERADMIN'],
    },
    {
      id: 'management',
      label: 'Management',
      items: superAdminNav,
      roles: ['SUPERADMIN'],
    },
    {
      id: 'system',
      label: 'System',
      items: superAdminSystemNav,
      roles: ['SUPERADMIN'],
    },
  ],
  ADMIN: [
    {
      id: 'common',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          href: '/dashboard',
          icon: 'LayoutDashboard',
          roles: ['ADMIN'],
        },
      ],
      roles: ['ADMIN'],
    },
    {
      id: 'tasks',
      label: 'Personal',
      items: commonTaskNav,
      roles: ['ADMIN'],
    },
    {
      id: 'management',
      label: 'Management',
      items: adminNav,
      roles: ['ADMIN'],
    },
  ],
  HOD: [
    {
      id: 'common',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          href: '/dashboard',
          icon: 'LayoutDashboard',
          roles: ['HOD'],
        },
      ],
      roles: ['HOD'],
    },
    {
      id: 'tasks',
      label: 'Personal',
      items: commonTaskNav,
      roles: ['HOD'],
    },
    {
      id: 'management',
      label: 'Management',
      items: hodNav,
      roles: ['HOD'],
    },
  ],
  LEAD: [
    {
      id: 'common',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          href: '/dashboard',
          icon: 'LayoutDashboard',
          roles: ['LEAD'],
        },
      ],
      roles: ['LEAD'],
    },
    {
      id: 'tasks',
      label: 'Personal',
      items: commonTaskNav,
      roles: ['LEAD'],
    },
    {
      id: 'management',
      label: 'Management',
      items: leadNav,
      roles: ['LEAD'],
    },
  ],
  ASSOCIATE: [
    {
      id: 'common',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          href: '/dashboard',
          icon: 'LayoutDashboard',
          roles: ['ASSOCIATE'],
        },
      ],
      roles: ['ASSOCIATE'],
    },
    {
      id: 'tasks',
      label: 'Personal',
      items: commonTaskNav,
      roles: ['ASSOCIATE'],
    },
    {
      id: 'work',
      label: 'Work',
      items: associateNav,
      roles: ['ASSOCIATE'],
    },
  ],
};

export function getNavigationForRole(role: UserRole): NavSection[] {
  return navigationSections[role] || [];
}

export function getAllNavItems(role: UserRole): NavItem[] {
  const sections = getNavigationForRole(role);
  return sections.flatMap((section) => section.items);
}

export function findNavItem(id: string, role: UserRole): NavItem | undefined {
  const allItems = getAllNavItems(role);
  return allItems.find((item) => item.id === id);
}
