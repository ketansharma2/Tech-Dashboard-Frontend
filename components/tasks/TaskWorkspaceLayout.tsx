'use client';

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { RootState, AppDispatch } from '@/store';
import { fetchTasks, setActiveCategory, setSelectedTask } from '@/store/slices/taskSlice';
import { TaskCategory, TASK_NAV_ITEMS } from '@/types/task.types';
import { TaskNavigation } from './TaskNavigation';
import { TaskDetailPanel } from './TaskDetailPanel';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { VisuallyHidden } from '@/components/ui/visually-hidden';

interface TaskWorkspaceLayoutProps {
  children: React.ReactNode;
  category: TaskCategory;
}

export const TaskWorkspaceLayout: React.FC<TaskWorkspaceLayoutProps> = ({
  children,
  category,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedTask, tasks } = useSelector((state: RootState) => state.tasks);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showDetailPanel, setShowDetailPanel] = useState(false);

  useEffect(() => {
    dispatch(setActiveCategory(category));
    dispatch(fetchTasks(undefined));
  }, [dispatch, category]);

  useEffect(() => {
    if (selectedTask) {
      setShowDetailPanel(true);
    }
  }, [selectedTask]);

  const handleCloseDetail = () => {
    setShowDetailPanel(false);
    setTimeout(() => {
      dispatch(setSelectedTask(null));
    }, 300);
  };

  // Calculate counts for navigation
  const getTaskCount = (cat: TaskCategory): number => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (cat) {
      case 'MY_DAY':
        return tasks.filter(t => t.isMyDay && !t.isCompleted).length;
      case 'IMPORTANT':
        return tasks.filter(t => t.isImportant && !t.isCompleted).length;
      case 'PLANNED':
        return tasks.filter(t => t.dueDate && !t.isCompleted).length;
      case 'ASSIGNED_TO_ME':
        return tasks.filter(t => t.assigneeId && !t.isCompleted).length;
      case 'MEETINGS':
        return tasks.filter(t => t.isMeeting && !t.isCompleted).length;
      case 'TASKS':
        return tasks.filter(t => !t.isCompleted).length;
      default:
        return 0;
    }
  };

  const navItemsWithCounts = TASK_NAV_ITEMS.map(item => ({
    ...item,
    count: getTaskCount(item.id),
  }));

  return (
    <div className="flex h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-900">
      {/* Desktop Navigation Sidebar */}
      <div className="hidden md:flex w-64 flex-shrink-0 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <TaskNavigation
          items={navItemsWithCounts}
          activeCategory={category}
        />
      </div>

      {/* Mobile Navigation */}
      <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <VisuallyHidden>
          <SheetTitle>Task Navigation</SheetTitle>
        </VisuallyHidden>
        <SheetContent side="left" className="w-64 p-0" showCloseButton={false}>
          <TaskNavigation
            items={navItemsWithCounts}
            activeCategory={category}
            onItemClick={() => setMobileNavOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center gap-2 p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMobileNavOpen(true)}
            className="h-8 w-8 p-0"
          >
            <Menu className="h-4 w-4" />
          </Button>
          <h1 className="text-lg font-semibold">
            {TASK_NAV_ITEMS.find(item => item.id === category)?.label || 'Tasks'}
          </h1>
        </div>

        {/* Task List Content */}
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </div>

      {/* Task Detail Panel */}
      <TaskDetailPanel
        task={selectedTask}
        isOpen={showDetailPanel}
        onClose={handleCloseDetail}
      />
    </div>
  );
};

export default TaskWorkspaceLayout;
