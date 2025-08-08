import React from 'react';

export interface DisplayProps {
  /** The content to be displayed */
  children: React.ReactNode;
  /** The display variant to apply */
  variant?: 'none' | 'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'grid' | 'inline-grid';
  /** Additional CSS classes */
  className?: string;
}

/** Display component for controlling the display property of elements */
export const Display: React.FC<DisplayProps> = ({
  children,
  variant = 'block',
  className = '',
}) => {
  const displayClasses = {
    none: 'hidden',
    block: 'block',
    inline: 'inline',
    'inline-block': 'inline-block',
    flex: 'flex',
    'inline-flex': 'inline-flex',
    grid: 'grid',
    'inline-grid': 'inline-grid',
  };

  return (
    <div
      style={{
        display: variant === 'none' ? 'none' :
                 variant === 'block' ? 'block' :
                 variant === 'inline' ? 'inline' :
                 variant === 'inline-block' ? 'inline-block' :
                 variant === 'flex' ? 'flex' :
                 variant === 'inline-flex' ? 'inline-flex' :
                 variant === 'grid' ? 'grid' :
                 variant === 'inline-grid' ? 'inline-grid' : 'block',
      }}
      className={className}
    >
      {children}
    </div>
  );
}; 