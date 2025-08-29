'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { RepositoryDiscovery } from '@/views/RepositoryDiscovery';

export default function Home() {
  return (
    <MainLayout>
      <RepositoryDiscovery />
    </MainLayout>
  );
}
