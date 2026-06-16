'use client';

import { PageHeader } from '@/components/common/PageHeader';
import { ComingSoon } from '@/components/common/ComingSoon';
import { RoleGuard } from '@/components/guards/RoleGuard';

export default function UsersPage() {
  return (
    <RoleGuard allowedRoles={['SUPERADMIN', 'ADMIN']}>
      <div className="h-full overflow-auto p-6 bg-white dark:bg-slate-900">
        <PageHeader
          title="Users"
          description="Manage system users"
        />
        
        <div className="mt-6">
          <ComingSoon
            title="User Management"
            description="Comprehensive user management system coming soon"
            features={[
              'Create and manage user accounts',
              'Assign roles and permissions',
              'Manage user access and security',
              'View user activity and audit logs',
              'Bulk user operations',
              'User import and export',
            ]}
          />
        </div>
      </div>
    </RoleGuard>
  );
}
