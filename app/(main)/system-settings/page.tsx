'use client';

import { PageHeader } from '@/components/common/PageHeader';
import { ComingSoon } from '@/components/common/ComingSoon';
import { RoleGuard } from '@/components/guards/RoleGuard';

export default function SystemSettingsPage() {
  return (
    <RoleGuard allowedRoles={['SUPERADMIN']}>
      <div className="h-full overflow-auto p-6 bg-white dark:bg-slate-900">
        <PageHeader
          title="System Settings"
          description="Configure system settings"
        />
        
        <div className="mt-6">
          <ComingSoon
            title="System Settings"
            description="Comprehensive system configuration coming soon"
            features={[
              'General system configuration',
              'Email and notification settings',
              'Security and authentication settings',
              'Backup and restore options',
              'API and integration settings',
              'System maintenance and updates',
            ]}
          />
        </div>
      </div>
    </RoleGuard>
  );
}
