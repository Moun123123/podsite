import { Metadata } from 'next';
import EpisodeCard from '@/components/EpisodeCard';
import Pagination from '@/components/Pagination';
import { getEpisodes } from '@/utils/episodes';

export const metadata: Metadata = {
  title: 'Episodes | Podsite',
  description: 'Browse all episodes of our podcast',
};

interface EpisodesPageProps {
  searchParams: { page?: string };
}

export default function EpisodesPage({ searchParams }: EpisodesPageProps) {
  const page = searchParams.page ? parseInt(searchParams.page, 10) : 1;
  const { episodes, totalPages, currentPage } = getEpisodes(page);

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Episodes</h1>
          <p className="mt-2 text-gray-600">
            Browse through all our podcast episodes
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {episodes.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} />
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            baseUrl="/episodes"
          />
        )}
      </div>
    </main>
  );
}