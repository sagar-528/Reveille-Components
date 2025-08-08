import React from 'react';

export interface IconProps {
  /** The name of the icon to display */
  name: string;
  /** The size of the icon */
  size?: 'small' | 'medium' | 'large';
  /** The color of the icon */
  color?: string;
  /** Additional CSS classes */
  className?: string;
}

/** Icon component for displaying icons with configurable size and color */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 'medium',
  color = 'currentColor',
  className = '',
}) => {
  const sizeStyles = {
    small: { width: '1rem', height: '1rem' },
    medium: { width: '1.5rem', height: '1.5rem' },
    large: { width: '2rem', height: '2rem' },
  };

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color,
        ...sizeStyles[size],
      }}
      className={className}
      data-testid={`icon-${name}`}
    >
      {/* Icon content would be rendered here based on name */}
      <span style={{ color: 'currentColor' }}>{name}</span>
    </div>
  );
}; 