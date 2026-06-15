'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChartBar, TrendingUp, Download, Calendar, Users, FolderKanban } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30">
              <ChartBar className="h-6 w-6 text-orange-500" />
            </div>
            Reports
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Analytics and insights for your tasks and projects
          </p>
        </div>

        {/* Coming Soon Card */}
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="h-20 w-20 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-6">
              <TrendingUp className="h-10 w-10 text-orange-500" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Reports Coming Soon
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-center max-w-md mb-6">
              We're building powerful analytics and reporting features to help you track productivity, 
              project progress, and team performance.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" disabled>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              <Button disabled>
                <ChartBar className="h-4 w-4 mr-2" />
                View Analytics
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="opacity-60">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Calendar className="h-4 w-4 text-green-500" />
                Task Completion
              </CardTitle>
              <CardDescription>Weekly task completion rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-32 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                <span className="text-sm text-gray-400">Chart Preview</span>
              </div>
            </CardContent>
          </Card>

          <Card className="opacity-60">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-500" />
                Team Activity
              </CardTitle>
              <CardDescription>Team member contributions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-32 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                <span className="text-sm text-gray-400">Chart Preview</span>
              </div>
            </CardContent>
          </Card>

          <Card className="opacity-60">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <FolderKanban className="h-4 w-4 text-indigo-500" />
                Project Progress
              </CardTitle>
              <CardDescription>Overall project status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-32 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                <span className="text-sm text-gray-400">Chart Preview</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
