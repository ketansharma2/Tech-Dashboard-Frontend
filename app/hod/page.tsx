import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { DashboardTabs } from '@/components/dashboard/DashboardTabs';
import { DashboardWidgets } from '@/components/dashboard/DashboardWidgets';

export default function HodDashboard() {
  return (
    <DashboardLayout title="Head of Department Dashboard" requiredRoles={['HOD']}>
      <div className="space-y-8">
        {/* Dashboard Widgets */}
        <DashboardWidgets />
        
        {/* Dashboard Tabs */}
        <DashboardTabs />
      </div>
    </DashboardLayout>
  );
}
