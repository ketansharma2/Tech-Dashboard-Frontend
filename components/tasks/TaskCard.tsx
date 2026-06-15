'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cn } from '@/lib/utils';
import { AppDispatch, RootState } from '@/store';
import {
  setSelectedTask,
  toggleTaskComplete,
  toggleTaskImportant,
  toggleTaskMyDay,
} from '@/store/slices/taskSlice';
import { Task, PRIORITY_CONFIG } from '@/types/task.types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Star,
  Sun,
  Calendar,
  Clock,
  MoreHorizontal,
  CheckCircle2,
  Circle,
  Flag,
  Video,
  Trash2,
  Edit,
  User,
} from 'lucide-react';
import { format, parseISO, isToday, isTomorrow, isPast } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onDelete?: (taskId: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedTask } = useSelector((state: RootState) => state.tasks);
  const isSelected = selectedTask?.id === task.id;

  const handleClick = () => {
    // If the same task is already selected, deselect it
    if (isSelected) {
      dispatch(setSelectedTask(null));
    } else {
      // Otherwise, select the new task
      dispatch(setSelectedTask(task));
    }
  };

  const handleToggleComplete = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleTaskComplete({ taskId: task.id, isCompleted: !task.isCompleted }));
  };

  const handleToggleImportant = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleTaskImportant({ taskId: task.id, isImportant: !task.isImportant }));
  };

  const handleToggleMyDay = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleTaskMyDay({ taskId: task.id, isMyDay: !task.isMyDay }));
  };

  const formatDueDate = (dateStr: string) => {
    const date = parseISO(dateStr);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM d');
  };

  const getDueDateColor = (dateStr: string) => {
    const date = parseISO(dateStr);
    if (task.isCompleted) return 'text-gray-400';
    if (isPast(date) && !isToday(date)) return 'text-red-500';
    if (isToday(date)) return 'text-blue-500';
    return 'text-gray-500';
  };

  const priorityConfig = PRIORITY_CONFIG[task.priority];

  return (
    <div
      onClick={handleClick}
      className={cn(
        'group flex items-start gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg border transition-all duration-200 cursor-pointer',
        isSelected 
          ? 'border-blue-500 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md' 
          : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-sm',
        task.isCompleted && 'opacity-60'
      )}
    >
      {/* Checkbox */}
      <button
        onClick={handleToggleComplete}
        className="flex-shrink-0 mt-0.5"
      >
        {task.isCompleted ? (
          <CheckCircle2 className="h-5 w-5 text-green-500" />
        ) : (
          <Circle className="h-5 w-5 text-gray-400 hover:text-blue-500 transition-colors" />
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Title */}
        <h3
          className={cn(
            'text-sm font-medium text-gray-900 dark:text-white truncate',
            task.isCompleted && 'line-through text-gray-500'
          )}
        >
          {task.title}
        </h3>

        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-2 mt-1.5">
          {/* Meeting badge */}
          {task.isMeeting && (
            <Badge variant="secondary" className="gap-1 text-purple-600 bg-purple-100 dark:bg-purple-900/30 pointer-events-none">
              <Video className="h-3 w-3" />
              Meeting
            </Badge>
          )}

          {/* Priority */}
          {task.priority !== 'MEDIUM' && (
            <Badge variant="secondary" className={cn('gap-1', priorityConfig.bgColor, priorityConfig.color, 'pointer-events-none')}>
              <Flag className="h-3 w-3" />
              {priorityConfig.label}
            </Badge>
          )}

          {/* Due date */}
          {task.dueDate && (
            <span className={cn('flex items-center gap-1 text-xs', getDueDateColor(task.dueDate), 'pointer-events-none')}>
              <Calendar className="h-3 w-3" />
              {formatDueDate(task.dueDate)}
              {task.dueTime && (
                <>
                  <Clock className="h-3 w-3 ml-1" />
                  {task.dueTime}
                </>
              )}
            </span>
          )}

          {/* My Day indicator */}
          {task.isMyDay && !task.isCompleted && (
            <span className="flex items-center gap-1 text-xs text-yellow-600 pointer-events-none">
              <Sun className="h-3 w-3" />
              My Day
            </span>
          )}

          {/* Assignee */}
          {task.assignee && (
            <span className="flex items-center gap-1 text-xs text-gray-500 pointer-events-none">
              <div className="h-4 w-4 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px] font-medium">
                {task.assignee.firstName[0]}
              </div>
              {task.assignee.firstName}
            </span>
          )}

          {/* Tags */}
          {task.tags && task.tags.length > 0 && (
            <div className="flex gap-1 pointer-events-none">
              {task.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs py-0">
                  {tag}
                </Badge>
              ))}
              {task.tags.length > 2 && (
                <Badge variant="outline" className="text-xs py-0">
                  +{task.tags.length - 2}
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {/* Important star */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleToggleImportant}
          className={cn(
            'h-8 w-8 p-0',
            task.isImportant ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
          )}
        >
          <Star className={cn('h-4 w-4', task.isImportant && 'fill-current')} />
        </Button>

        {/* My Day sun */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleToggleMyDay}
          className={cn(
            'h-8 w-8 p-0',
            task.isMyDay ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'
          )}
        >
          <Sun className={cn('h-4 w-4', task.isMyDay && 'fill-current')} />
        </Button>

        {/* More actions */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-gray-400"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
            <DropdownMenuItem onClick={handleClick}>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onDelete?.(task.id)}
              className="text-red-600"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default TaskCard;
