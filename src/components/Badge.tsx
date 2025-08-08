import React from 'react';
import classNames from 'classnames';

interface BadgeProps {
  count: number;
  maxCount?: number;
  showZero?: boolean;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ count, maxCount = 99, showZero = false, className }) => {
  let displayCount = count > maxCount ? `${maxCount}+` : count;
  if (count === 0 && !showZero) {
    return null;
  }

  return (
    <span
      className={classNames(
        'inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full',
        className
      )}
      aria-label={`You have ${displayCount} notifications`}
    >
      {displayCount}
    </span>
  );
};

export default Badge;
