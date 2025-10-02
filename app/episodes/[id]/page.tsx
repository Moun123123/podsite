import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AudioPlayer from '@/components/AudioPlayer';
import ShowNotes from '@/components/ShowNotes';
import { getEpisodeById } from '@/utils/episodes';
import { formatDate } from '@/utils/episodes';

interface EpisodePageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: EpisodePageProps): Promise<Metadata> {
  const episode = getEpisodeById(params.id);
  
  if (!episode) {
    return {
      title: 'Episode Not Found | Podsite',
    };
  }

  return {
    title: `${episode.title} | Podsite`,
    description: episode.description,
  };
}

export default function EpisodePage({ params }: EpisodePageProps) {
  const episode = getEpisodeById(params.id);

  if (!episode) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
          <div className="relative aspect-video">
            <Image
              src={episode.imageUrl}
              alt={episode.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {episode.title}
            </h1>
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <time dateTime={episode.publishedDate}>
                {formatDate(episode.publishedDate)}
              </time>
              <span className="mx-2">•</span>
              <span>{episode.duration}</span>
            </div>
            <p className="text-gray-600 mb-6">
              {episode.description}
            </p>
            <AudioPlayer
              audioUrl={episode.audioUrl}
              title={episode.title}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Show Notes</h2>
          <ShowNotes content={episode.showNotes} />
        </div>
      </div>
    </main>
  );
}