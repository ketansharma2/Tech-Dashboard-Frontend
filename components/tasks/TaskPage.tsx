'use client';

import React, { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cn } from '@/lib/utils';
import { RootState, AppDispatch } from '@/store';
import { createTask, deleteTask, setSelectedTask } from '@/store/slices/taskSlice';
import { Task, TaskCategory, PRIORITY_CONFIG } from '@/types/task.types';
import { TaskCard } from './TaskCard';
import { TaskListSkeleton } from './TaskListSkeleton';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import {
  Plus,
  Search,
  Filter,
  SortAsc,
  SortDesc,
  ChevronDown,
  X,
  Sun,
  Star,
  Calendar,
  UserCheck,
  Video,
  CheckSquare,
  Inbox,
  MoreHorizontal,
} from 'lucide-react';
import { format, parseISO, isToday, isTomorrow, isPast } from 'date-fns';

type TaskFilter = 'MY_DAY' | 'IMPORTANT' | 'PLANNED' | 'ASSIGNED_TO_ME' | 'MEETINGS' | 'TASKS';

interface TaskPageProps {
  filter: TaskFilter;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  iconColor?: string;
  backgroundImage?: string;
  backgroundColor?: string;
}

export const TaskPage: React.FC<TaskPageProps> = ({
  filter,
  title,
  subtitle,
  icon,
  iconColor,
  backgroundImage,
  backgroundColor = 'bg-gradient-to-br from-blue-400 to-blue-600',
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, isLoading, isCreating } = useSelector((state: RootState) => state.tasks);
  
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCompleted, setShowCompleted] = useState(false);
  const [sortBy, setSortBy] = useState<'dueDate' | 'priority' | 'createdAt' | 'title'>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Filter tasks based on category
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Category-based filtering
    switch (filter) {
      case 'MY_DAY':
        result = result.filter(t => t.isMyDay);
        break;
      case 'IMPORTANT':
        result = result.filter(t => t.isImportant);
        break;
      case 'PLANNED':
        result = result.filter(t => t.dueDate);
        break;
      case 'ASSIGNED_TO_ME':
        result = result.filter(t => t.assigneeId);
        break;
      case 'MEETINGS':
        result = result.filter(t => t.isMeeting);
        break;
      case 'TASKS':
        // Show all tasks
        break;
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        t =>
          t.title.toLowerCase().includes(query) ||
          t.description?.toLowerCase().includes(query) ||
          t.tags?.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Completed filter
    if (!showCompleted) {
      result = result.filter(t => !t.isCompleted);
    }

    // Sorting
    result.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) comparison = 0;
          else if (!a.dueDate) comparison = 1;
          else if (!b.dueDate) comparison = -1;
          else comparison = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          break;
        case 'priority':
          const priorityOrder = { URGENT: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'createdAt':
        default:
          comparison = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [tasks, filter, searchQuery, showCompleted, sortBy, sortOrder]);

  const completedCount = useMemo(() => {
    return tasks.filter(t => {
      let matches = t.isCompleted;
      switch (filter) {
        case 'MY_DAY':
          return t.isMyDay && t.isCompleted;
        case 'IMPORTANT':
          return t.isImportant && t.isCompleted;
        case 'PLANNED':
          return t.dueDate && t.isCompleted;
        case 'ASSIGNED_TO_ME':
          return t.assigneeId && t.isCompleted;
        case 'MEETINGS':
          return t.isMeeting && t.isCompleted;
        default:
          return t.isCompleted;
      }
    }).length;
  }, [tasks, filter]);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const payload: any = {
      title: newTaskTitle.trim(),
    };

    // Set filter-specific defaults
    switch (filter) {
      case 'MY_DAY':
        payload.isMyDay = true;
        payload.dueDate = new Date().toISOString();
        break;
      case 'IMPORTANT':
        payload.isImportant = true;
        break;
      case 'PLANNED':
        payload.dueDate = new Date().toISOString();
        break;
      case 'MEETINGS':
        payload.isMeeting = true;
        payload.dueDate = new Date().toISOString();
        break;
    }

    await dispatch(createTask(payload));
    setNewTaskTitle('');
  };

  const handleDeleteTask = (taskId: string) => {
    dispatch(deleteTask(taskId));
  };

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  if (isLoading) {
    return <TaskListSkeleton />;
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header with background */}
      <div
        className={cn(
          'flex-shrink-0 p-6 pb-4 text-white relative overflow-hidden',
          backgroundColor
        )}
        style={backgroundImage ? {
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        } : undefined}
      >
        {backgroundImage && (
          <div className="absolute inset-0 bg-black/20" />
        )}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={cn('p-2 rounded-lg bg-white/20', iconColor)}>
                {icon}
              </div>
              <div>
                <h1 className="text-2xl font-bold">{title}</h1>
                {subtitle && (
                  <p className="text-sm text-white/80">{subtitle}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Task List Area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-gray-900">
        {/* Filters */}
        <div className="flex-shrink-0 px-4 py-2 flex items-center gap-2 border-b border-gray-200 dark:border-gray-700">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-8 text-sm"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1 h-8">
                {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
                Sort
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => toggleSort('createdAt')}>
                Date created {sortBy === 'createdAt' && (sortOrder === 'asc' ? '↑' : '↓')}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toggleSort('dueDate')}>
                Due date {sortBy === 'dueDate' && (sortOrder === 'asc' ? '↑' : '↓')}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toggleSort('priority')}>
                Priority {sortBy === 'priority' && (sortOrder === 'asc' ? '↑' : '↓')}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toggleSort('title')}>
                Alphabetically {sortBy === 'title' && (sortOrder === 'asc' ? '↑' : '↓')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1 h-8">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuCheckboxItem
                checked={showCompleted}
                onCheckedChange={setShowCompleted}
              >
                Show completed ({completedCount})
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Task List */}
        <div className="flex-1 overflow-y-auto p-4">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="h-16 w-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                <Inbox className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                {searchQuery ? 'No tasks found' : `No tasks in ${title.toLowerCase()}`}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                {searchQuery 
                  ? 'Try adjusting your search terms'
                  : 'Tasks you add will appear here. Start by adding a new task below.'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </div>

        {/* Add Task Input - Bottom */}
        <form onSubmit={handleAddTask} className="flex-shrink-0 p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <div className="h-5 w-5 rounded-full border-2 border-gray-300 dark:border-gray-600 flex-shrink-0" />
            <Input
              placeholder="Add a task"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0 px-0 text-sm"
              disabled={isCreating}
            />
            {newTaskTitle.trim() && (
              <Button type="submit" size="sm" disabled={isCreating}>
                Add
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskPage;
