'use client';

import React from 'react';
import { useDashboardWidgets } from '@/hooks/usePermissions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  CheckSquare, 
  FolderKanban, 
  Activity,
  DollarSign,
  Clock,
  Target
} from 'lucide-react';

interface DashboardWidgetsProps {
  className?: string;
}

export const DashboardWidgets: React.FC<DashboardWidgetsProps> = ({ className }) => {
  const widgets = useDashboardWidgets();

  if (widgets.length === 0) {
    return (
      <div className={`text-center text-gray-500 py-8 ${className}`}>
        No widgets available for your role.
      </div>
    );
  }

  return (
    <div className={`grid gap-6 ${getGridClass(widgets)} ${className}`}>
      {widgets.map((widget) => (
        <WidgetCard key={widget.id} widget={widget} />
      ))}
    </div>
  );
};

// Helper function to determine grid classes based on widget sizes
const getGridClass = (widgets: any[]) => {
  const hasLargeWidgets = widgets.some(w => w.size.width >= 2);
  
  if (hasLargeWidgets) {
    return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
  }
  
  return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
};

// Widget Card Component
interface WidgetCardProps {
  widget: any;
}

const WidgetCard: React.FC<WidgetCardProps> = ({ widget }) => {
  switch (widget.type) {
    case 'stat':
      return <StatWidget widget={widget} />;
    case 'chart':
      return <ChartWidget widget={widget} />;
    case 'list':
      return <ListWidget widget={widget} />;
    case 'card':
      return <CardWidget widget={widget} />;
    default:
      return <DefaultWidget widget={widget} />;
  }
};

// Stat Widget Component
const StatWidget: React.FC<WidgetCardProps> = ({ widget }) => {
  const getStatData = (widgetId: string) => {
    switch (widgetId) {
      case 'total-users':
        return {
          value: '2,456',
          change: '+12.5%',
          trend: 'up',
          icon: Users,
          color: 'text-blue-600',
          bgColor: 'bg-blue-50 dark:bg-blue-900/20',
        };
      case 'active-projects':
        return {
          value: '23',
          change: '+8.2%',
          trend: 'up',
          icon: FolderKanban,
          color: 'text-green-600',
          bgColor: 'bg-green-50 dark:bg-green-900/20',
        };
      case 'pending-tasks':
        return {
          value: '47',
          change: '-3.1%',
          trend: 'down',
          icon: CheckSquare,
          color: 'text-orange-600',
          bgColor: 'bg-orange-50 dark:bg-orange-900/20',
        };
      case 'completed-tasks':
        return {
          value: '128',
          change: '+15.3%',
          trend: 'up',
          icon: CheckSquare,
          color: 'text-green-600',
          bgColor: 'bg-green-50 dark:bg-green-900/20',
        };
      case 'team-size':
        return {
          value: '12',
          change: '0%',
          trend: 'neutral',
          icon: Users,
          color: 'text-purple-600',
          bgColor: 'bg-purple-50 dark:bg-purple-900/20',
        };
      case 'team-members':
        return {
          value: '8',
          change: '+2',
          trend: 'up',
          icon: Users,
          color: 'text-indigo-600',
          bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
        };
      case 'assigned-tasks':
        return {
          value: '15',
          change: '+5',
          trend: 'up',
          icon: CheckSquare,
          color: 'text-cyan-600',
          bgColor: 'bg-cyan-50 dark:bg-cyan-900/20',
        };
      case 'active-departments':
        return {
          value: '6',
          change: '+1',
          trend: 'up',
          icon: Users,
          color: 'text-emerald-600',
          bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
        };
      default:
        return {
          value: '0',
          change: '0%',
          trend: 'neutral',
          icon: Activity,
          color: 'text-gray-600',
          bgColor: 'bg-gray-50 dark:bg-gray-900/20',
        };
    }
  };

  const statData = getStatData(widget.id);
  const Icon = statData.icon;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{widget.title}</CardTitle>
        <div className={`p-2 rounded-lg ${statData.bgColor}`}>
          <Icon className={`h-4 w-4 ${statData.color}`} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{statData.value}</div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          {statData.trend === 'up' && <TrendingUp className="h-3 w-3 text-green-600" />}
          {statData.trend === 'down' && <TrendingDown className="h-3 w-3 text-red-600" />}
          <span className={statData.trend === 'up' ? 'text-green-600' : statData.trend === 'down' ? 'text-red-600' : ''}>
            {statData.change} from last month
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

// Chart Widget Component
const ChartWidget: React.FC<WidgetCardProps> = ({ widget }) => {
  const getChartData = (widgetId: string) => {
    switch (widgetId) {
      case 'system-health':
        return {
          type: 'progress',
          data: [
            { label: 'CPU Usage', value: 23, color: 'bg-green-500' },
            { label: 'Memory', value: 67, color: 'bg-yellow-500' },
            { label: 'Storage', value: 45, color: 'bg-blue-500' },
          ],
        };
      case 'project-progress':
        return {
          type: 'progress',
          data: [
            { label: 'Completed', value: 75, color: 'bg-green-500' },
            { label: 'In Progress', value: 45, color: 'bg-blue-500' },
            { label: 'Pending', value: 20, color: 'bg-gray-500' },
          ],
        };
      case 'task-distribution':
        return {
          type: 'progress',
          data: [
            { label: 'High Priority', value: 30, color: 'bg-red-500' },
            { label: 'Medium Priority', value: 50, color: 'bg-yellow-500' },
            { label: 'Low Priority', value: 20, color: 'bg-green-500' },
          ],
        };
      case 'task-progress':
        return {
          type: 'progress',
          data: [
            { label: 'Completed', value: 65, color: 'bg-green-500' },
            { label: 'In Progress', value: 25, color: 'bg-blue-500' },
            { label: 'Not Started', value: 10, color: 'bg-gray-500' },
          ],
        };
      default:
        return {
          type: 'placeholder',
          data: [],
        };
    }
  };

  const chartData = getChartData(widget.id);

  if (chartData.type === 'progress') {
    return (
      <Card className={widget.size.width >= 2 ? 'md:col-span-2' : ''}>
        <CardHeader>
          <CardTitle>{widget.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {chartData.data.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{item.label}</span>
                <span className="text-muted-foreground">{item.value}%</span>
              </div>
              <Progress value={item.value} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={widget.size.width >= 2 ? 'md:col-span-2' : ''}>
      <CardHeader>
        <CardTitle>{widget.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-40 flex items-center justify-center text-gray-500">
          Chart visualization coming soon...
        </div>
      </CardContent>
    </Card>
  );
};

// List Widget Component
const ListWidget: React.FC<WidgetCardProps> = ({ widget }) => {
  const getListData = (widgetId: string) => {
    switch (widgetId) {
      case 'recent-activity':
        return [
          { text: 'New user registration', time: '2 minutes ago', type: 'info' },
          { text: 'Project deadline updated', time: '15 minutes ago', type: 'warning' },
          { text: 'Task completed by John Doe', time: '1 hour ago', type: 'success' },
          { text: 'System maintenance scheduled', time: '2 hours ago', type: 'info' },
          { text: 'New department created', time: '3 hours ago', type: 'success' },
        ];
      default:
        return [];
    }
  };

  const listData = getListData(widget.id);

  return (
    <Card className={widget.size.width >= 2 ? 'md:col-span-2' : ''}>
      <CardHeader>
        <CardTitle>{widget.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {listData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  item.type === 'success' ? 'bg-green-500' :
                  item.type === 'warning' ? 'bg-yellow-500' :
                  item.type === 'error' ? 'bg-red-500' :
                  'bg-blue-500'
                }`} />
                <span className="text-sm">{item.text}</span>
              </div>
              <span className="text-xs text-muted-foreground">{item.time}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

// Card Widget Component
const CardWidget: React.FC<WidgetCardProps> = ({ widget }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{widget.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center text-gray-500">
          Card widget content coming soon...
        </div>
      </CardContent>
    </Card>
  );
};

// Default Widget Component
const DefaultWidget: React.FC<WidgetCardProps> = ({ widget }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{widget.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center text-gray-500">
          Widget type "{widget.type}" not implemented yet.
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardWidgets;
