import { forwardRef } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { UI } from '@/constants';
import styles from './ErrorMessage.module.scss';

interface ErrorMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage = forwardRef<HTMLDivElement, ErrorMessageProps>(
  ({ title, message, onRetry, className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`${styles.container} ${className}`}
        role="alert"
        aria-live="assertive"
        {...props}
      >
        <div className={styles.content}>
          <AlertCircle size={UI.ICON_SIZES.XXXL} className={styles.icon} />
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.message}>{message}</p>
          {onRetry && (
            <Button
              onClick={onRetry}
              variant="primary"
              icon={<RefreshCw size={UI.ICON_SIZES.MD} />}
              aria-describedby="error-message"
            >
              Try Again
            </Button>
          )}
        </div>
      </div>
    );
  }
);
