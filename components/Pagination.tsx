import Link from 'next/link';
import Button from './Button';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}

export default function Pagination({ currentPage, totalPages, baseUrl }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  
  return (
    <nav className="flex justify-center items-center space-x-2" aria-label="Pagination">
      <Link 
        href={`${baseUrl}?page=${currentPage - 1}`}
        aria-label="Previous page"
        className={currentPage <= 1 ? 'pointer-events-none opacity-50' : ''}
      >
        <Button variant="outline" size="sm" disabled={currentPage <= 1}>
          Previous
        </Button>
      </Link>

      <div className="hidden md:flex space-x-2">
        {pages.map((page) => {
          const isCurrentPage = page === currentPage;
          return (
            <Link 
              key={page}
              href={`${baseUrl}?page=${page}`}
              aria-current={isCurrentPage ? 'page' : undefined}
              className={`
                inline-flex items-center justify-center w-10 h-10 rounded-md
                ${isCurrentPage 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              {page}
            </Link>
          );
        })}
      </div>

      <div className="md:hidden">
        <span className="text-sm text-gray-700">
          Page {currentPage} of {totalPages}
        </span>
      </div>

      <Link 
        href={`${baseUrl}?page=${currentPage + 1}`}
        aria-label="Next page"
        className={currentPage >= totalPages ? 'pointer-events-none opacity-50' : ''}
      >
        <Button variant="outline" size="sm" disabled={currentPage >= totalPages}>
          Next
        </Button>
      </Link>
    </nav>
  );
}