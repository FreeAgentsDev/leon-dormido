'use client';

import { useAuth } from '@/contexts/AuthContext';
import { mockProjects, mockClients } from '@/lib/mockData';
import { redirect } from 'next/navigation';

export default function ProjectIndexPage() {
  const { user } = useAuth();
  const client = mockClients.find((c) => c.email === user?.email) ?? mockClients[0];
  const firstProject = mockProjects.find((p) => client.projects.includes(p.id));

  if (firstProject) {
    redirect(`/dashboard/project/${firstProject.id}`);
  }

  redirect('/dashboard');
}
