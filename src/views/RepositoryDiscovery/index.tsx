'use client';
import { Star, TrendingUp } from 'lucide-react';
import { TabView, TabList, Tab, TabPanel } from '@/components/common/TabView';
import { Badge } from '@/components/ui/Badge';
import { TrendingRepositories } from '@/components/features/trending';
import { StarredRepositories } from '@/components/features/starred';
import { useStarredRepositories } from '@/hooks/useStarredRepositories';
import { formatNumber } from '@/utils/format';
import { UI } from '@/constants';
import styles from './RepositoryDiscovery.module.scss';

export function RepositoryDiscovery() {
  const { starredRepos, starRepository, unstarRepository, isStarred } =
    useStarredRepositories();

  return (
    <div className={styles.container}>
      <section className={styles.header}>
        <h1 className={styles.title}>Discover Amazing Repositories</h1>
        <p className={styles.subtitle}>
          Explore trending open source projects and build your personal
          collection
        </p>
      </section>

      <TabView defaultTab={UI.TABS.TRENDING}>
        <TabList>
          <Tab
            id={UI.TABS.TRENDING}
            icon={<TrendingUp size={UI.ICON_SIZES.LG} />}
          >
            Trending
          </Tab>
          <Tab
            id={UI.TABS.STARRED}
            icon={<Star size={UI.ICON_SIZES.LG} />}
            badge={
              starredRepos.length > 0 && (
                <Badge variant="primary" size="sm">
                  {formatNumber(starredRepos.length)}
                </Badge>
              )
            }
          >
            Starred
          </Tab>
        </TabList>

        <TabPanel id={UI.TABS.TRENDING}>
          <TrendingRepositories
            onToggleStar={repo => {
              if (isStarred(repo.id)) {
                unstarRepository(repo.id);
              } else {
                starRepository(repo);
              }
            }}
            isStarred={isStarred}
          />
        </TabPanel>

        <TabPanel id={UI.TABS.STARRED}>
          <StarredRepositories
            repositories={starredRepos}
            onUnstar={unstarRepository}
          />
        </TabPanel>
      </TabView>
    </div>
  );
}
