import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { RepositoryCard } from '@/components/domain/RepositoryCard';
import { LoadingStateWrapper } from '@/components/common/LoadingStateWrapper';
import { PaginationProvider } from '@/providers/PaginationProvider';
import { PaginatedGrid } from '@/components/common/PaginatedGrid';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { usePagination } from '@/providers/PaginationProvider';
import { formatRelativeTime } from '@/utils/date';
import { delayedStateReset } from '@/utils/delays';
import { StarredRepository } from '@/schemas/github';
import styles from './StarredRepositories.module.scss';
import { UI } from '@/constants';

const PaginationControls = dynamic(
  () =>
	import('@/components/common/PaginationControls').then(mod => ({
	  default: mod.PaginationControls,
	})),
  { ssr: false }
);

interface StarredRepositoriesProps {
  repositories: StarredRepository[];
  onUnstar: (repoId: number) => void;
}

interface StarredContentProps extends StarredRepositoriesProps {
  isChangingPage?: boolean;
}

const ITEMS_PER_PAGE = UI.PAGINATION.STARRED_ITEMS_PER_PAGE;

function StarredContent({
  repositories,
  onUnstar,
  isChangingPage = false,
}: StarredContentProps) {
  const { contentRef, currentPage } = usePagination();

  const paginatedRepositories = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return repositories.slice(startIndex, endIndex);
  }, [repositories, currentPage]);

  return (
    <div ref={contentRef} className={styles.content}>
      <LoadingStateWrapper
        isLoading={isChangingPage}
        isInitialLoad={false}
        isEmpty={repositories.length === 0}
        emptyComponent={
          <div className={styles.empty}>
            <h3>No starred repositories yet</h3>
            <p>
              Star some repositories from the trending tab to see them here.
            </p>
          </div>
        }
      >
        {repositories.length > 0 && (
          <>
            <PaginatedGrid>
              {paginatedRepositories.map(repository => (
                <RepositoryCard
                  key={repository.id}
                  repository={repository}
                  isStarred={true}
                  onToggleStar={() => onUnstar(repository.id)}
                  showStarredDate={true}
                  starredDate={formatRelativeTime(repository.starred_at)}
                />
              ))}
            </PaginatedGrid>

            {repositories.length > ITEMS_PER_PAGE && (
              <PaginationControls isLoading={isChangingPage} />
            )}
          </>
        )}
      </LoadingStateWrapper>
    </div>
  );
}

export function StarredRepositories({
  repositories,
  onUnstar,
}: StarredRepositoriesProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [isChangingPage, setIsChangingPage] = useState(false);

  const totalPages = Math.ceil(repositories.length / ITEMS_PER_PAGE);
  if (currentPage > totalPages && totalPages > 0) {
    setCurrentPage(1);
  }

  const handlePageChange = (page: number) => {
    setIsChangingPage(true);
    setCurrentPage(page);

    delayedStateReset(() => {
      setIsChangingPage(false);
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Your Starred Repositories</h2>
        <p>{repositories.length} repositories starred</p>
      </div>

      <ErrorBoundary level="feature">
        <PaginationProvider
          currentPage={currentPage}
          totalItems={repositories.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={handlePageChange}
        >
          <StarredContent
            repositories={repositories}
            onUnstar={onUnstar}
            isChangingPage={isChangingPage}
          />
        </PaginationProvider>
      </ErrorBoundary>
    </div>
  );
}
