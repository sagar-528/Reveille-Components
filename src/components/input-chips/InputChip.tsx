import React, { useState } from 'react';

export interface InputChipProps {
  label: string;
  value: string;
  onRemove?: (value: string) => void;
  variant?: 'default' | 'success' | 'error' | 'warning';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  className?: string;
}

export const InputChip: React.FC<InputChipProps> = ({
  label,
  value,
  onRemove,
  variant = 'default',
  size = 'medium',
  disabled = false,
  className = '',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const variantClasses = {
    default: 'bg-gray-100 text-gray-800 border-gray-200',
    success: 'bg-green-100 text-green-800 border-green-200',
    error: 'bg-red-100 text-red-800 border-red-200',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  };

  const sizeClasses = {
    small: 'px-2 py-1 text-xs',
    medium: 'px-3 py-1.5 text-sm',
    large: 'px-4 py-2 text-base',
  };

  return (
    <div
      className={`
        inline-flex items-center gap-2 rounded-full border
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="font-medium">{label}</span>
      {onRemove && !disabled && (
        <button
          onClick={() => onRemove(value)}
          className="ml-1 hover:bg-gray-200 rounded-full p-0.5 transition-colors"
          aria-label={`Remove ${label}`}
        >
          ×
        </button>
      )}
    </div>
  );
}; 