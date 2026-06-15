'use client';

import React, { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cn } from '@/lib/utils';
import { RootState, AppDispatch } from '@/store';
import { createTask, deleteTask, setFilters } from '@/store/slices/taskSlice';
import { Task, TaskCategory, TaskFilters } from '@/types/task.types';
import { TaskCard } from './TaskCard';
import { TaskEmptyState } from './TaskEmptyState';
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
} from 'lucide-react';
import { isToday, parseISO, startOfDay, endOfDay, isWithinInterval, addDays } from 'date-fns';

interface TaskListProps {
  category: TaskCategory;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  showAddTask?: boolean;
  emptyStateMessage?: string;
  emptyStateIcon?: React.ReactNode;
}

export const TaskList: React.FC<TaskListProps> = ({
  category,
  title,
  subtitle,
  icon,
  showAddTask = true,
  emptyStateMessage,
  emptyStateIcon,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, isLoading, isCreating, filters } = useSelector(
    (state: RootState) => state.tasks
  );
  
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCompleted, setShowCompleted] = useState(false);
  const [sortBy, setSortBy] = useState<'dueDate' | 'priority' | 'createdAt' | 'title'>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Filter tasks based on category
  const filteredTasks = useMemo(() => {
    let result = [...tasks];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Category-based filtering
    switch (category) {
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
  }, [tasks, category, searchQuery, showCompleted, sortBy, sortOrder]);

  const completedCount = useMemo(() => {
    return tasks.filter(t => {
      switch (category) {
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
  }, [tasks, category]);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const payload: any = {
      title: newTaskTitle.trim(),
    };

    // Set category-specific defaults
    switch (category) {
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
      {/* Header */}
      <div className="flex-shrink-0 p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {icon}
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">
              {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
            </Badge>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0"
                onClick={() => setSearchQuery('')}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Sort */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
                Sort
                <ChevronDown className="h-4 w-4" />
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

          {/* Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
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

        {/* Add Task */}
        {showAddTask && (
          <form onSubmit={handleAddTask} className="mt-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Plus className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Add a task..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="pl-10"
                  disabled={isCreating}
                />
              </div>
              <Button type="submit" disabled={!newTaskTitle.trim() || isCreating}>
                {isCreating ? 'Adding...' : 'Add'}
              </Button>
            </div>
          </form>
        )}
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {filteredTasks.length === 0 ? (
          <TaskEmptyState
            message={emptyStateMessage || `No tasks in ${title.toLowerCase()}`}
            icon={emptyStateIcon}
          />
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
    </div>
  );
};

export default TaskList;
