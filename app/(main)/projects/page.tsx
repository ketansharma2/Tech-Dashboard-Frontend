'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { FolderKanban, Plus, MoreHorizontal, Calendar, Users } from 'lucide-react';

const mockProjects = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Complete overhaul of the company website',
    progress: 65,
    status: 'In Progress',
    dueDate: '2024-02-15',
    members: 4,
  },
  {
    id: '2',
    name: 'Mobile App Development',
    description: 'Native mobile app for iOS and Android',
    progress: 30,
    status: 'In Progress',
    dueDate: '2024-03-30',
    members: 6,
  },
  {
    id: '3',
    name: 'Q4 Marketing Campaign',
    description: 'Marketing initiatives for Q4',
    progress: 100,
    status: 'Completed',
    dueDate: '2024-01-15',
    members: 3,
  },
];

export default function ProjectsPage() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                <FolderKanban className="h-6 w-6 text-indigo-500" />
              </div>
              Projects
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Manage and track your projects
            </p>
          </div>
          <Button disabled>
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>

        {/* Coming Soon Notice */}
        <Card className="border-indigo-200 bg-indigo-50 dark:bg-indigo-900/10">
          <CardContent className="py-4">
            <p className="text-sm text-indigo-700 dark:text-indigo-300">
              <strong>Coming Soon:</strong> Full project management with kanban boards, 
              milestones, and team collaboration features.
            </p>
          </CardContent>
        </Card>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{project.name}</CardTitle>
                    <CardDescription className="text-xs mt-1">
                      {project.description}
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0" disabled>
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Progress</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
                
                <div className="flex items-center justify-between">
                  <Badge
                    variant={project.status === 'Completed' ? 'default' : 'secondary'}
                    className={project.status === 'Completed' ? 'bg-green-500' : ''}
                  >
                    {project.status}
                  </Badge>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {project.dueDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {project.members}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Add Project Card */}
          <Card className="border-dashed hover:border-indigo-300 transition-colors cursor-not-allowed opacity-60">
            <CardContent className="flex flex-col items-center justify-center h-full min-h-[200px]">
              <div className="h-12 w-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-3">
                <Plus className="h-6 w-6 text-gray-400" />
              </div>
              <p className="text-sm font-medium text-gray-500">Create New Project</p>
              <p className="text-xs text-gray-400 mt-1">Coming soon</p>
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <Card className="opacity-60">
            <CardHeader className="pb-2">
              <CardDescription>Total Projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
            </CardContent>
          </Card>
          <Card className="opacity-60">
            <CardHeader className="pb-2">
              <CardDescription>In Progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">2</div>
            </CardContent>
          </Card>
          <Card className="opacity-60">
            <CardHeader className="pb-2">
              <CardDescription>Completed</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">1</div>
            </CardContent>
          </Card>
          <Card className="opacity-60">
            <CardHeader className="pb-2">
              <CardDescription>Overdue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">0</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
