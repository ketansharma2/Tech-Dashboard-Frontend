'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useAuth, usePermissions } from '@/hooks/usePermissions';
import { AccessControl } from '@/utils/permissions';
import { Sidebar, MobileSidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { Button } from '@/components/ui/button';
import { Shield, AlertTriangle } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  requiredRoles?: string[];
  title?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  requiredRoles = [],
  title,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth);
  const { userRole } = useAuth();
  const { canAccess } = usePermissions();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Set client-side flag
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Check role-based access
  useEffect(() => {
    if (isAuthenticated && userRole && requiredRoles.length > 0) {
      if (!canAccess(requiredRoles as any)) {
        router.push('/unauthorized');
        return;
      }
    }

    // Check route access
    if (isAuthenticated && userRole && pathname) {
      if (!AccessControl.canAccessRoute(userRole, pathname)) {
        const redirectTo = AccessControl.getRoleRedirect(userRole);
        router.push(redirectTo);
        return;
      }
    }
  }, [isAuthenticated, userRole, requiredRoles, canAccess, pathname, router]);

  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(true);
      } else {
        setSidebarCollapsed(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Loading state
  if (isLoading || !isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Unauthorized state
  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center space-y-4">
          <Shield className="h-12 w-12 text-gray-400" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Authentication Required
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please log in to access the dashboard.
          </p>
          <Button onClick={() => router.push('/auth/login')}>
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

  // Role-based access denied
  if (requiredRoles.length > 0 && !canAccess(requiredRoles as any)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center space-y-4 max-w-md text-center">
          <AlertTriangle className="h-12 w-12 text-yellow-500" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Access Denied
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            You don't have permission to access this page. Please contact your administrator if you believe this is an error.
          </p>
          <div className="flex space-x-4">
            <Button variant="outline" onClick={() => router.back()}>
              Go Back
            </Button>
            <Button onClick={() => router.push(AccessControl.getRoleRedirect(userRole!))}>
              Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar
          title={title}
          onMenuClick={() => setMobileSidebarOpen(true)}
          showMobileMenu={true}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

// Wrapper component for specific role-based layouts
export const createRoleLayout = (requiredRoles: string[]) => {
  return function RoleLayout({ children, title }: { children: React.ReactNode; title?: string }) {
    return (
      <DashboardLayout requiredRoles={requiredRoles} title={title}>
        {children}
      </DashboardLayout>
    );
  };
};

// Predefined role layouts
export const SuperAdminLayout = createRoleLayout(['SUPERADMIN']);
export const AdminLayout = createRoleLayout(['ADMIN']);
export const HodLayout = createRoleLayout(['HOD']);
export const LeadLayout = createRoleLayout(['LEAD']);
export const AssociateLayout = createRoleLayout(['ASSOCIATE']);

export default DashboardLayout;
