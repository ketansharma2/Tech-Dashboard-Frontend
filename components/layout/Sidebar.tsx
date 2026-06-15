'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { VisuallyHidden } from '@/components/ui/visually-hidden';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  FolderKanban, 
  ChartBar, 
  Settings, 
  Server, 
  Shield, 
  FileText, 
  BarChart3, 
  TrendingUp, 
  Download, 
  CheckSquare, 
  Menu,
  X,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { useNavigation } from '@/hooks/usePermissions';
import { NavigationItem } from '@/types/permissions.types';

// Icon mapping
const iconMap: Record<string, React.ComponentType<any>> = {
  LayoutDashboard,
  Users,
  Building2,
  FolderKanban,
  ChartBar,
  Settings,
  Server,
  Shield,
  FileText,
  BarChart3,
  TrendingUp,
  Download,
  CheckSquare,
};

interface SidebarItemProps {
  item: NavigationItem;
  level?: number;
  isMobile?: boolean;
  isCollapsed?: boolean;
  onItemClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ 
  item, 
  level = 0, 
  isMobile = false, 
  isCollapsed = false,
  onItemClick 
}) => {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);
  const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
  const Icon = iconMap[item.icon];
  const hasChildren = item.children && item.children.length > 0;

  // Auto-expand if current path is in children
  useEffect(() => {
    if (hasChildren && item.children?.some(child => pathname === child.href)) {
      setIsExpanded(true);
    }
  }, [pathname, hasChildren, item.children]);

  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    } else {
      onItemClick?.();
    }
  };

  const baseClasses = cn(
    'flex items-center px-3 py-2 rounded-lg transition-all duration-200',
    'hover:bg-gray-100 dark:hover:bg-gray-800',
    isActive && 'bg-primary/10 text-primary font-medium',
    isMobile && 'w-full justify-between',
    isCollapsed && 'justify-center'
  );

  const indentClass = level > 0 && !isCollapsed ? `ml-${Math.min(level * 4, 12)}` : '';

  if (hasChildren) {
    return (
      <div className="w-full">
        <button
          onClick={handleClick}
          className={cn(baseClasses, indentClass, 'w-full')}
        >
          <div className="flex items-center gap-3">
            {Icon && <Icon className="h-4 w-4 flex-shrink-0" />}
            {!isCollapsed && <span className="text-sm">{item.label}</span>}
          </div>
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              {item.badge && (
                <Badge variant={item.badge.variant} className="text-xs">
                  {item.badge.text}
                </Badge>
              )}
              {isExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>
          )}
        </button>
        {isExpanded && item.children && !isCollapsed && (
          <div className="mt-1 space-y-1">
            {item.children.map((child) => (
              <SidebarItem
                key={child.id}
                item={child}
                level={level + 1}
                isMobile={isMobile}
                isCollapsed={isCollapsed}
                onItemClick={onItemClick}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(baseClasses, indentClass)}
      onClick={onItemClick}
    >
      <div className="flex items-center gap-3">
        {Icon && <Icon className="h-4 w-4 flex-shrink-0" />}
        {!isCollapsed && <span className="text-sm">{item.label}</span>}
      </div>
      {!isCollapsed && item.badge && (
        <Badge variant={item.badge.variant} className="text-xs">
          {item.badge.text}
        </Badge>
      )}
    </Link>
  );
};

interface SidebarProps {
  className?: string;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  className, 
  isCollapsed = false,
  onToggleCollapse 
}) => {
  const navigationItems = useNavigation();

  return (
    <div
      className={cn(
        'flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-64',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        {!isCollapsed && (
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Dashboard
          </h2>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleCollapse}
          className="h-8 w-8 p-0"
        >
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navigationItems.map((item) => (
          <SidebarItem key={item.id} item={item} isCollapsed={isCollapsed} />
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        {!isCollapsed ? (
          <div className="text-xs text-gray-500 dark:text-gray-400">
            ERP Dashboard v1.0
          </div>
        ) : (
          <div className="h-2 w-2 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto"></div>
        )}
      </div>
    </div>
  );
};

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileSidebar: React.FC<MobileSidebarProps> = ({ 
  isOpen, 
  onClose 
}) => {
  const navigationItems = useNavigation();

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <VisuallyHidden>
        <SheetTitle>Navigation Menu</SheetTitle>
      </VisuallyHidden>
      <SheetContent side="left" className="w-64 p-0" showCloseButton={false}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Dashboard
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navigationItems.map((item) => (
              <SidebarItem
                key={item.id}
                item={item}
                isMobile={true}
                onItemClick={onClose}
              />
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="text-xs text-gray-500 dark:text-gray-400">
              ERP Dashboard v1.0
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Sidebar;
