import { forwardRef, SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANGUAGES } from '@/constants';
import type { LanguageFilter } from '@/types';
import { generateFormId } from '@/utils/id';
import { UI } from '@/constants';
import styles from './Dropdown.module.scss';

export interface DropdownOption {
  value: string;
  display: string;
}

export interface DropdownProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange'> {
  value: LanguageFilter;
  onChange: (value: LanguageFilter) => void;
  disabled?: boolean;
  label?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  id?: string;
}

export const Dropdown = forwardRef<HTMLSelectElement, DropdownProps>(
  (
    {
      value,
      onChange,
      disabled = false,
      className = '',
      label,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      id,
      ...props
    },
    ref
  ) => {
    const options = Object.values(LANGUAGES);
    const dropdownId = id || generateFormId('dropdown');

    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
      onChange(event.target.value as LanguageFilter);
    };

    return (
      <>
        {label && (
          <label htmlFor={dropdownId} className={styles.label}>
            {label}
          </label>
        )}
        <div className={styles.dropdownWrapper}>
          <select
            ref={ref}
            id={dropdownId}
            value={value}
            onChange={handleChange}
            disabled={disabled}
            className={`${styles.dropdown} ${className}`}
            aria-label={ariaLabel || label}
            aria-labelledby={ariaLabelledBy}
            {...props}
          >
            {options.map(option => (
              <option key={option.value} value={option.value}>
                {option.display}
              </option>
            ))}
          </select>
          <ChevronDown
            size={UI.ICON_SIZES.MD}
            className={styles.dropdownIcon}
            aria-hidden="true"
          />
        </div>
      </>
    );
  }
);

Dropdown.displayName = 'Dropdown';
