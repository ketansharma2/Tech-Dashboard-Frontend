'use client';

import { cn } from '@/lib/utils';
import { Circle, PlayCircle, Eye, Ban, CheckCircle2, AlertTriangle, ArrowUp, Minus, Calendar, Clock, AlertCircle, Video, History } from 'lucide-react';

type TaskFilter = 'MY_DAY' | 'IMPORTANT' | 'PLANNED' | 'ASSIGNED_TO_ME' | 'MEETINGS' | 'TASKS';

interface GroupButton {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  count?: number;
}

interface GroupNavigationProps {
  filter: TaskFilter;
  activeGroup: string | null;
  onGroupSelect: (groupId: string | null) => void;
  groupCounts: Record<string, number>;
}

const getGroupButtons = (filter: TaskFilter): GroupButton[] => {
  switch (filter) {
    // My Day: Simple morning/afternoon/evening time-based groups (like MS To Do)
    case 'MY_DAY':
      return [
        { id: 'morning', label: 'Morning', icon: <Clock className="h-4 w-4" />, color: 'text-yellow-600 dark:text-yellow-400' },
        { id: 'afternoon', label: 'Afternoon', icon: <Clock className="h-4 w-4" />, color: 'text-orange-600 dark:text-orange-400' },
        { id: 'evening', label: 'Evening', icon: <Clock className="h-4 w-4" />, color: 'text-purple-600 dark:text-purple-400' },
        { id: 'completed', label: 'Completed', icon: <CheckCircle2 className="h-4 w-4" />, color: 'text-green-600 dark:text-green-400' },
      ];
    
    // Important: Priority-based groups
    case 'IMPORTANT':
      return [
        { id: 'urgent', label: 'Urgent', icon: <AlertTriangle className="h-4 w-4" />, color: 'text-red-600 dark:text-red-400' },
        { id: 'high', label: 'High', icon: <ArrowUp className="h-4 w-4" />, color: 'text-orange-600 dark:text-orange-400' },
        { id: 'medium', label: 'Medium', icon: <Minus className="h-4 w-4" />, color: 'text-blue-600 dark:text-blue-400' },
        { id: 'low', label: 'Low', icon: <Minus className="h-4 w-4" />, color: 'text-gray-600 dark:text-gray-400' },
      ];
    
    // Planned: Date-based groups (like MS To Do)
    case 'PLANNED':
      return [
        { id: 'overdue', label: 'Overdue', icon: <AlertCircle className="h-4 w-4" />, color: 'text-red-600 dark:text-red-400' },
        { id: 'today', label: 'Today', icon: <Calendar className="h-4 w-4" />, color: 'text-blue-600 dark:text-blue-400' },
        { id: 'tomorrow', label: 'Tomorrow', icon: <Clock className="h-4 w-4" />, color: 'text-green-600 dark:text-green-400' },
        { id: 'thisWeek', label: 'This Week', icon: <Calendar className="h-4 w-4" />, color: 'text-purple-600 dark:text-purple-400' },
        { id: 'later', label: 'Later', icon: <Calendar className="h-4 w-4" />, color: 'text-gray-600 dark:text-gray-400' },
      ];
    
    // Assigned to Me: Status-based groups
    case 'ASSIGNED_TO_ME':
      return [
        { id: 'new', label: 'New', icon: <Circle className="h-4 w-4" />, color: 'text-blue-600 dark:text-blue-400' },
        { id: 'inProgress', label: 'In Progress', icon: <PlayCircle className="h-4 w-4" />, color: 'text-yellow-600 dark:text-yellow-400' },
        { id: 'overdue', label: 'Overdue', icon: <AlertCircle className="h-4 w-4" />, color: 'text-red-600 dark:text-red-400' },
        { id: 'completed', label: 'Completed', icon: <CheckCircle2 className="h-4 w-4" />, color: 'text-green-600 dark:text-green-400' },
      ];

    // Tasks: Status workflow groups
    case 'TASKS':
      return [
        { id: 'todo', label: 'To Do', icon: <Circle className="h-4 w-4" />, color: 'text-gray-600 dark:text-gray-400' },
        { id: 'inProgress', label: 'In Progress', icon: <PlayCircle className="h-4 w-4" />, color: 'text-blue-600 dark:text-blue-400' },
        { id: 'review', label: 'Review', icon: <Eye className="h-4 w-4" />, color: 'text-purple-600 dark:text-purple-400' },
        { id: 'completed', label: 'Completed', icon: <CheckCircle2 className="h-4 w-4" />, color: 'text-green-600 dark:text-green-400' },
      ];
    
    // Meetings: Time-based groups
    case 'MEETINGS':
      return [
        { id: 'today', label: 'Today', icon: <Video className="h-4 w-4" />, color: 'text-blue-600 dark:text-blue-400' },
        { id: 'tomorrow', label: 'Tomorrow', icon: <Clock className="h-4 w-4" />, color: 'text-green-600 dark:text-green-400' },
        { id: 'thisWeek', label: 'This Week', icon: <Calendar className="h-4 w-4" />, color: 'text-purple-600 dark:text-purple-400' },
        { id: 'upcoming', label: 'Upcoming', icon: <Calendar className="h-4 w-4" />, color: 'text-gray-600 dark:text-gray-400' },
        { id: 'past', label: 'Past', icon: <History className="h-4 w-4" />, color: 'text-gray-500 dark:text-gray-400' },
      ];
    
    default:
      return [];
  }
};

export function GroupNavigation({ filter, activeGroup, onGroupSelect, groupCounts }: GroupNavigationProps) {
  const buttons = getGroupButtons(filter);

  return (
    <div className="flex-shrink-0 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {/* All button */}
        <button
          onClick={() => onGroupSelect(null)}
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap",
            activeGroup === null
              ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
              : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
          )}
        >
          All
        </button>

        {/* Group buttons */}
        {buttons.map((button) => {
          const count = groupCounts[button.id] || 0;
          return (
            <button
              key={button.id}
              onClick={() => onGroupSelect(button.id)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap",
                activeGroup === button.id
                  ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                  : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700",
                button.color
              )}
            >
              {button.icon}
              <span>{button.label}</span>
              <span className="ml-1 px-1.5 py-0.5 text-xs rounded-full bg-white dark:bg-gray-900">
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
