import { Star, ExternalLink, Calendar } from 'lucide-react';
import Image from 'next/image';
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from '@/components/ui/Card';
import { IconButton } from '@/components/ui/IconButton';
import { Badge } from '@/components/ui/Badge';
import { formatNumber, formatLanguageName, truncateText } from '@/utils/format';
import { formatRelativeTime } from '@/utils/date';
import { clsx } from '@/utils/classNames';
import { UI } from '@/constants';
import { GitHubRepository } from '@/schemas/github';
import styles from './RepositoryCard.module.scss';

interface RepositoryCardProps {
  repository: GitHubRepository;
  isStarred: boolean;
  onToggleStar: () => void;
  showStarredDate?: boolean;
  starredDate?: string;
}

export function RepositoryCard({
  repository,
  isStarred,
  onToggleStar,
  showStarredDate = false,
  starredDate,
}: RepositoryCardProps) {
  const {
    name,
    full_name,
    description,
    html_url,
    stargazers_count,
    language,
    owner,
    topics,
    updated_at,
  } = repository;

  return (
    <Card
      hoverable
      className={styles.repositoryCard}
      aria-labelledby={`repo-title-${repository.id}`}
      aria-describedby={description ? `repo-desc-${repository.id}` : undefined}
    >
      <CardHeader>
        <div className={styles.owner}>
          <Image
            src={owner.avatar_url}
            alt={`${owner.login} avatar`}
            width={UI.DIMENSIONS.AVATAR_SIZE}
            height={UI.DIMENSIONS.AVATAR_SIZE}
            className={styles.avatar}
          />
          <section className={styles.info}>
            <h3 className={styles.name} id={`repo-title-${repository.id}`}>
              {name}
            </h3>
            <p className={styles.fullName}>{full_name}</p>
          </section>
        </div>

        <IconButton
          icon={<Star size={UI.ICON_SIZES.MD} />}
          onClick={onToggleStar}
          variant={isStarred ? 'primary' : 'ghost'}
          aria-label={isStarred ? 'Unstar repository' : 'Star repository'}
          title={isStarred ? 'Unstar repository' : 'Star repository'}
          className={clsx(styles.starButton, { [styles.starred]: isStarred })}
        />
      </CardHeader>

      <CardContent>
        {description && (
          <p className={styles.description} id={`repo-desc-${repository.id}`}>
            {truncateText(
              description,
              UI.DIMENSIONS.DESCRIPTION_TRUNCATE_LENGTH
            )}
          </p>
        )}

        {topics && topics.length > 0 && (
          <div className={styles.topics} aria-label="Repository topics">
            {topics.slice(0, UI.DIMENSIONS.TOPIC_DISPLAY_LIMIT).map(topic => (
              <Badge key={topic} variant="primary" size="sm">
                {topic}
              </Badge>
            ))}
            {topics.length > UI.DIMENSIONS.TOPIC_DISPLAY_LIMIT && (
              <Badge variant="secondary" size="sm">
                +{topics.length - UI.DIMENSIONS.TOPIC_DISPLAY_LIMIT}
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter>
        <div className={styles.stats} aria-label="Repository statistics">
          {language && (
            <div className={styles.stat}>
              <span
                className={styles.languageDot}
                data-language={language.toLowerCase()}
              />
              <span>{formatLanguageName(language)}</span>
            </div>
          )}

          <div className={styles.stat}>
            <Star size={UI.ICON_SIZES.SM} />
            <span>{formatNumber(stargazers_count)} stars</span>
          </div>

          <div className={styles.stat}>
            <Calendar size={UI.ICON_SIZES.SM} />
            <span>Updated {formatRelativeTime(updated_at)}</span>
          </div>
        </div>

        <div className={styles.actions}>
          {showStarredDate && starredDate && (
            <span className={styles.starredDate}>Starred {starredDate}</span>
          )}

          <IconButton
            as="a"
            href={html_url}
            target="_blank"
            rel="noopener noreferrer"
            icon={<ExternalLink size={UI.ICON_SIZES.MD} />}
            variant="ghost"
            aria-label={`View ${name} repository on GitHub`}
          />
        </div>
      </CardFooter>
    </Card>
  );
}
