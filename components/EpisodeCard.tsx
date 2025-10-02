import Image from 'next/image';
import Link from 'next/link';
import { Episode } from '@/types';
import { formatDate } from '@/utils/episodes';

interface EpisodeCardProps {
  episode: Episode;
}

export default function EpisodeCard({ episode }: EpisodeCardProps) {
  return (
    <article className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <Link href={`/episodes/${episode.id}`} className="block h-full">
        <div className="relative aspect-video">
          <Image
            src={episode.imageUrl}
            alt={episode.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-4">
          <h2 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
            {episode.title}
          </h2>
          <p className="text-gray-600 mb-4 line-clamp-2">
            {episode.description}
          </p>
          <div className="flex justify-between items-center text-sm text-gray-500">
            <time dateTime={episode.publishedDate}>
              {formatDate(episode.publishedDate)}
            </time>
            <span>{episode.duration}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}