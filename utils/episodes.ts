import contentData from '@/data/content.json';
import { Episode } from '@/types';

const ITEMS_PER_PAGE = 10;

export function getEpisodeById(id: string): Episode | undefined {
  return (contentData.episodes as Episode[]).find(episode => episode.id === id);
}

export function getEpisodes(page: number = 1): {
  episodes: Episode[];
  totalPages: number;
  currentPage: number;
} {
  const allEpisodes = contentData.episodes as Episode[];
  const totalPages = Math.ceil(allEpisodes.length / ITEMS_PER_PAGE);
  const normalizedPage = Math.min(Math.max(1, page), totalPages);
  
  const startIndex = (normalizedPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  
  return {
    episodes: allEpisodes.slice(startIndex, endIndex),
    totalPages,
    currentPage: normalizedPage,
  };
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}