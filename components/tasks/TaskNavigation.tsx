'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { TaskNavItem, TaskCategory } from '@/types/task.types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Sun,
  Star,
  Calendar,
  UserCheck,
  Video,
  CheckSquare,
  Plus,
  Settings,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sun,
  Star,
  Calendar,
  UserCheck,
  Video,
  CheckSquare,
};

const categoryRoutes: Record<TaskCategory, string> = {
  MY_DAY: '/tasks/my-day',
  IMPORTANT: '/tasks/important',
  PLANNED: '/tasks/planned',
  ASSIGNED_TO_ME: '/tasks/assigned',
  MEETINGS: '/tasks/meetings',
  TASKS: '/tasks/all',
};

interface TaskNavigationProps {
  items: TaskNavItem[];
  activeCategory: TaskCategory;
  onItemClick?: () => void;
}

export const TaskNavigation: React.FC<TaskNavigationProps> = ({
  items,
  activeCategory,
  onItemClick,
}) => {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full w-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Tasks
        </h2>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = item.id === activeCategory;
          const href = categoryRoutes[item.id];

          return (
            <Link
              key={item.id}
              href={href}
              onClick={onItemClick}
              className={cn(
                'flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200',
                'hover:bg-gray-100 dark:hover:bg-gray-800',
                isActive && 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
              )}
            >
              <div className="flex items-center gap-3">
                {Icon && (
                  <Icon
                    className={cn(
                      'h-5 w-5',
                      isActive ? 'text-blue-600 dark:text-blue-400' : item.color || 'text-gray-500'
                    )}
                  />
                )}
                <span
                  className={cn(
                    'text-sm font-medium',
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-700 dark:text-gray-300'
                  )}
                >
                  {item.label}
                </span>
              </div>
              {item.count !== undefined && item.count > 0 && (
                <Badge
                  variant="secondary"
                  className={cn(
                    'text-xs min-w-[20px] justify-center',
                    isActive && 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400'
                  )}
                >
                  {item.count}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-gray-600 dark:text-gray-400"
        >
          <Settings className="h-4 w-4 mr-2" />
          Settings
        </Button>
      </div>
    </div>
  );
};

export default TaskNavigation;
