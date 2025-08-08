import React from 'react';

export interface IconProps {
  name: string;
  size?: 'small' | 'medium' | 'large';
  color?: string;
  className?: string;
}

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