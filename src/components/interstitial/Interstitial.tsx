import React from 'react';

export interface InterstitialProps {
  title: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  variant?: 'default' | 'success' | 'error' | 'warning';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const Interstitial: React.FC<InterstitialProps> = ({
  title,
  description,
  actionText,
  onAction,
  variant = 'default',
  size = 'medium',
  className = '',
}) => {
  const variantClasses = {
    default: 'bg-white border-gray-200',
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-yellow-50 border-yellow-200',
  };

  const sizeClasses = {
    small: 'p-4',
    medium: 'p-6',
    large: 'p-8',
  };

  return (
    <div
      className={`
        border rounded-lg shadow-sm
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        {description && (
          <p className="text-gray-600 mb-4">{description}</p>
        )}
        {actionText && onAction && (
          <button
            onClick={onAction}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            {actionText}
          </button>
        )}
      </div>
    </div>
  );
}; 