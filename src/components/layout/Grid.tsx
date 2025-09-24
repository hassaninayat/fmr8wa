import React from 'react';
import classNames from 'classnames';

type GridProps = {
  children: React.ReactNode;
  columns?: number;
  gap?: string;
  className?: string;
};

const Grid: React.FC<GridProps> = ({ children, columns = 2, gap = 'gap-4', className }) => {
  const gridClasses = classNames(
    'grid',
    {
      'grid-cols-1': columns === 1,
      'grid-cols-2': columns === 2,
      'grid-cols-3': columns === 3,
      'grid-cols-4': columns === 4,
    },
    gap,
    className
  );

  return (
    <div className={gridClasses}>
      {children}
    </div>
  );
};

export default Grid;