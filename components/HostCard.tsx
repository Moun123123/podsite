import Image from 'next/image';
import { Host } from '@/types';
import SocialLinks from './SocialLinks';

interface HostCardProps {
  host: Host;
}

export default function HostCard({ host }: HostCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="relative aspect-square">
        <Image
          src={host.imageUrl}
          alt={host.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{host.name}</h2>
        <p className="text-gray-600 mb-4">{host.bio}</p>
        <SocialLinks links={host.socialLinks} />
      </div>
    </div>
  );
}