import React from 'react';

export interface IllustrationProps {
  type: 'empty' | 'error' | 'success' | 'loading' | 'custom';
  title?: string;
  description?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const Illustration: React.FC<IllustrationProps> = ({
  type,
  title,
  description,
  size = 'medium',
  className = '',
}) => {
  const sizeClasses = {
    small: 'w-32 h-32',
    medium: 'w-48 h-48',
    large: 'w-64 h-64',
  };

  const getIllustrationContent = () => {
    switch (type) {
      case 'empty':
        return '📭';
      case 'error':
        return '❌';
      case 'success':
        return '✅';
      case 'loading':
        return '⏳';
      default:
        return '🎨';
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center ${sizeClasses[size]} ${className}`}>
      <div className="text-6xl mb-4">{getIllustrationContent()}</div>
      {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
      {description && <p className="text-gray-600 text-center">{description}</p>}
    </div>
  );
}; 