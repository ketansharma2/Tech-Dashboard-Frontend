'use client';

import { PageHeader } from '@/components/common/PageHeader';
import { ComingSoon } from '@/components/common/ComingSoon';
import { RoleGuard } from '@/components/guards/RoleGuard';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function UserDetailPage({ params }: { params: { id: string } }) {
  return (
    <RoleGuard allowedRoles={['SUPERADMIN', 'ADMIN']}>
      <div className="h-full overflow-auto p-6 bg-white dark:bg-slate-900">
        <PageHeader
          title={`User #${params.id}`}
          description="View and manage user details"
          actions={
            <Link href="/users">
              <Button variant="outline" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Users
              </Button>
            </Link>
          }
        />
        
        <div className="mt-6">
          <ComingSoon
            title="User Profile"
            description="Detailed user view and management coming soon"
            features={[
              'View complete user profile',
              'Edit user information and settings',
              'Manage user roles and permissions',
              'View user activity history',
              'Reset passwords and security settings',
              'Manage user notifications',
            ]}
          />
        </div>
      </div>
    </RoleGuard>
  );
}
