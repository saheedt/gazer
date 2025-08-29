import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { delayedScroll, delayedStateReset } from '@/utils/delays';
import { Dropdown } from '@/components/ui/Dropdown';
import { RepositoryCard } from '@/components/domain/RepositoryCard';
import { LoadingStateWrapper } from '@/components/common/LoadingStateWrapper';
import { PaginationProvider } from '@/providers/PaginationProvider';
import { PaginatedGrid } from '@/components/common/PaginatedGrid';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { useRepositories } from '@/hooks/useRepositories';
import { usePagination } from '@/providers/PaginationProvider';
import { API_CONFIG, UI } from '@/constants';
import { GitHubRepository } from '@/schemas/github';
import styles from './TrendingRepositories.module.scss';
import type { LanguageFilter } from '@/types';

const PaginationControls = dynamic(
  () =>
    import('@/components/common/PaginationControls').then(mod => ({
      default: mod.PaginationControls,
    })),
  { ssr: false }
);

interface TrendingRepositoriesProps {
  onToggleStar: (repository: GitHubRepository) => void;
  isStarred: (repoId: number) => boolean;
}

function TrendingContent({
  onToggleStar,
  isStarred,
  selectedLanguage,
  currentPage,
}: {
  onToggleStar: (repository: GitHubRepository) => void;
  isStarred: (repoId: number) => boolean;
  selectedLanguage: LanguageFilter;
  currentPage: number;
}) {
  const {
    contentRef,
    scrollToTop,
    shouldScrollAfterLoad,
    setShouldScrollAfterLoad,
  } = usePagination();

  const {
    data: repositories,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useRepositories(selectedLanguage, currentPage);

  useEffect(() => {
    if (!isLoading && !isFetching && shouldScrollAfterLoad && repositories) {
      const cleanup = delayedScroll(() => {
        scrollToTop();
        setShouldScrollAfterLoad(false);
      });

      return cleanup;
    }
  }, [
    isLoading,
    isFetching,
    shouldScrollAfterLoad,
    repositories,
    scrollToTop,
    setShouldScrollAfterLoad,
  ]);

  return (
    <div ref={contentRef} className={styles.content}>
      <LoadingStateWrapper
        isLoading={isLoading}
        isInitialLoad={isLoading}
        error={error}
        isEmpty={!repositories || repositories.length === 0}
        onRetry={refetch}
        skeletonCount={UI.LOADING.SKELETON_COUNT}
      >
        {repositories && repositories.length > 0 && (
          <>
            <PaginatedGrid>
              {repositories.map(repository => (
                <RepositoryCard
                  key={repository.id}
                  repository={repository}
                  isStarred={isStarred(repository.id)}
                  onToggleStar={() => onToggleStar(repository)}
                />
              ))}
            </PaginatedGrid>

            <PaginationControls isLoading={isFetching} />
          </>
        )}
      </LoadingStateWrapper>
    </div>
  );
}

export function TrendingRepositories({
  onToggleStar,
  isStarred,
}: TrendingRepositoriesProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageFilter>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLanguageChanging, setIsLanguageChanging] = useState(false);

  const handleLanguageChange = (language: LanguageFilter) => {
    setIsLanguageChanging(true);
    setSelectedLanguage(language);
    setCurrentPage(1);

    delayedStateReset(() => {
      setIsLanguageChanging(false);
    });
  };

  const totalItems = UI.PAGINATION.MAX_GITHUB_RESULTS;
  const itemsPerPage = API_CONFIG.PARAMS.PER_PAGE;
  const maxPages = UI.PAGINATION.MAX_PAGES_LIMIT;

  return (
    <div className={styles.container}>
      <div className={styles.filters}>
        <Dropdown
          id="lang-drop-down"
          value={selectedLanguage}
          onChange={handleLanguageChange}
          disabled={isLanguageChanging}
          aria-label="Filter repositories by programming language"
        />
      </div>

      <ErrorBoundary level="feature">
        <PaginationProvider
          currentPage={currentPage}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          maxPages={maxPages}
        >
          <TrendingContent
            onToggleStar={onToggleStar}
            isStarred={isStarred}
            selectedLanguage={selectedLanguage}
            currentPage={currentPage}
          />
        </PaginationProvider>
      </ErrorBoundary>
    </div>
  );
}
