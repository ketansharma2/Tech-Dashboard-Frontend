'use client';

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useDashboardTabs } from '@/hooks/usePermissions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface DashboardTabsProps {
  defaultValue?: string;
  onTabChange?: (value: string) => void;
}

export const DashboardTabs: React.FC<DashboardTabsProps> = ({
  defaultValue,
  onTabChange,
}) => {
  const tabs = useDashboardTabs();
  const [activeTab, setActiveTab] = useState(defaultValue || tabs[0]?.value || '');

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    onTabChange?.(value);
  };

  if (tabs.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-gray-500">
            No dashboard tabs available for your role.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
      <TabsList className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-4 h-auto">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.value}
            className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      
      {tabs.map((tab) => (
        <TabsContent key={tab.id} value={tab.value} className="mt-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{tab.label}</h2>
              <Badge variant="outline">{tab.value}</Badge>
            </div>
            <TabContent component={tab.component} />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
};

// Tab content components
const TabContent: React.FC<{ component: string }> = ({ component }) => {
  switch (component) {
    case 'OverviewTab':
      return <OverviewTab />;
    case 'AnalyticsTab':
      return <AnalyticsTab />;
    case 'UsersTab':
      return <UsersTab />;
    case 'SystemTab':
      return <SystemTab />;
    case 'ProjectsTab':
      return <ProjectsTab />;
    case 'TasksTab':
      return <TasksTab />;
    case 'TeamTab':
      return <TeamTab />;
    default:
      return (
        <Card>
          <CardContent className="p-6">
            <div className="text-center text-gray-500">
              Tab content for {component} is not yet implemented.
            </div>
          </CardContent>
        </Card>
      );
  }
};

// Overview Tab Component
const OverviewTab: React.FC = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          <span className="text-xs text-green-600">+12.5%</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">$45,231.89</div>
          <p className="text-xs text-muted-foreground">+20.1% from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Users</CardTitle>
          <span className="text-xs text-blue-600">+8.2%</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">2,350</div>
          <p className="text-xs text-muted-foreground">+180 from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Projects</CardTitle>
          <span className="text-xs text-orange-600">+4.3%</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">12</div>
          <p className="text-xs text-muted-foreground">+3 from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Tasks</CardTitle>
          <span className="text-xs text-red-600">-2.1%</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">89</div>
          <p className="text-xs text-muted-foreground">-19 from last month</p>
        </CardContent>
      </Card>
    </div>
  );
};

// Analytics Tab Component
const AnalyticsTab: React.FC = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Completion Rate</span>
              <span className="text-sm text-green-600">87.3%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '87.3%' }}></div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Efficiency Score</span>
              <span className="text-sm text-blue-600">92.1%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '92.1%' }}></div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Task completed</p>
                <p className="text-xs text-gray-500">2 minutes ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">New project created</p>
                <p className="text-xs text-gray-500">1 hour ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Deadline approaching</p>
                <p className="text-xs text-gray-500">3 hours ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Users Tab Component
const UsersTab: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">245</div>
              <p className="text-sm text-gray-600">Total Users</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">189</div>
              <p className="text-sm text-gray-600">Active Users</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">56</div>
              <p className="text-sm text-gray-600">New This Month</p>
            </div>
          </div>
          <div className="text-sm text-gray-500 text-center">
            User management features coming soon...
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// System Tab Component
const SystemTab: React.FC = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>System Health</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">CPU Usage</span>
              <span className="text-sm text-green-600">23%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Memory Usage</span>
              <span className="text-sm text-yellow-600">67%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Disk Space</span>
              <span className="text-sm text-blue-600">45%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Network</span>
              <span className="text-sm text-green-600">Optimal</span>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>System Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Version:</span>
              <span>v1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span>Environment:</span>
              <span>Production</span>
            </div>
            <div className="flex justify-between">
              <span>Uptime:</span>
              <span>99.9%</span>
            </div>
            <div className="flex justify-between">
              <span>Last Backup:</span>
              <span>2 hours ago</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Projects Tab Component
const ProjectsTab: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">12</div>
              <p className="text-sm text-gray-600">Total Projects</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">8</div>
              <p className="text-sm text-gray-600">Active</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">3</div>
              <p className="text-sm text-gray-600">In Progress</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">1</div>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
          </div>
          <div className="text-sm text-gray-500 text-center">
            Project management features coming soon...
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Tasks Tab Component
const TasksTab: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Task Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">89</div>
              <p className="text-sm text-gray-600">Total Tasks</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">34</div>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">45</div>
              <p className="text-sm text-gray-600">In Progress</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">10</div>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
          </div>
          <div className="text-sm text-gray-500 text-center">
            Task management features coming soon...
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Team Tab Component
const TeamTab: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">12</div>
              <p className="text-sm text-gray-600">Team Members</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">10</div>
              <p className="text-sm text-gray-600">Active Today</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">3</div>
              <p className="text-sm text-gray-600">On Leave</p>
            </div>
          </div>
          <div className="text-sm text-gray-500 text-center">
            Team management features coming soon...
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardTabs;
