import { Metadata } from 'next';
import HostCard from '@/components/HostCard';
import { getHosts } from '@/utils/hosts';

export const metadata: Metadata = {
  title: 'Hosts | Podsite',
  description: 'Meet our podcast hosts and learn about their backgrounds',
};

export default function HostsPage() {
  const hosts = getHosts();

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Meet Our Hosts
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get to know the voices behind the podcast and their unique perspectives
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hosts.map((host) => (
            <HostCard key={host.id} host={host} />
          ))}
        </div>
      </div>
    </main>
  );
}