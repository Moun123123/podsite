import Link from 'next/link';
import Button from '@/components/Button';

export default function EpisodeNotFound() {
  return (
    <main className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Episode Not Found
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Sorry, we couldn't find the episode you're looking for.
        </p>
        <Link href="/episodes">
          <Button>
            Browse All Episodes
          </Button>
        </Link>
      </div>
    </main>
  );
}