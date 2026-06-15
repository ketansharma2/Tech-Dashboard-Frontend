'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Users, UserPlus, Mail, MoreHorizontal } from 'lucide-react';

const mockTeamMembers = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Lead', status: 'online' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'Developer', status: 'online' },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', role: 'Designer', status: 'away' },
  { id: '4', name: 'Sarah Wilson', email: 'sarah@example.com', role: 'Developer', status: 'offline' },
];

export default function TeamPage() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-100 dark:bg-cyan-900/30">
                <Users className="h-6 w-6 text-cyan-500" />
              </div>
              Team
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Manage your team members and collaboration
            </p>
          </div>
          <Button disabled>
            <UserPlus className="h-4 w-4 mr-2" />
            Invite Member
          </Button>
        </div>

        {/* Coming Soon Notice */}
        <Card className="border-cyan-200 bg-cyan-50 dark:bg-cyan-900/10">
          <CardContent className="py-4">
            <p className="text-sm text-cyan-700 dark:text-cyan-300">
              <strong>Coming Soon:</strong> Full team management features including invitations, 
              role assignments, and collaboration tools.
            </p>
          </CardContent>
        </Card>

        {/* Team Members Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
            <CardDescription>People in your workspace</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTeamMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-800"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar>
                        <AvatarFallback className="bg-cyan-500 text-white">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span
                        className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white dark:border-gray-800 ${
                          member.status === 'online'
                            ? 'bg-green-500'
                            : member.status === 'away'
                            ? 'bg-yellow-500'
                            : 'bg-gray-400'
                        }`}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{member.name}</p>
                      <p className="text-sm text-gray-500">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary">{member.role}</Badge>
                    <Button variant="ghost" size="sm" disabled>
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" disabled>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stats Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="opacity-60">
            <CardHeader className="pb-2">
              <CardDescription>Total Members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
            </CardContent>
          </Card>
          <Card className="opacity-60">
            <CardHeader className="pb-2">
              <CardDescription>Active Now</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">2</div>
            </CardContent>
          </Card>
          <Card className="opacity-60">
            <CardHeader className="pb-2">
              <CardDescription>Pending Invites</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
