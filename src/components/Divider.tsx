import React from 'react';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  size?: 'thin' | 'medium' | 'thick';
  color?: 'gray' | 'blue' | 'green' | 'red' | 'yellow';
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  size = 'thin',
  color = 'gray',
  className = '',
}) => {
  const sizeClasses = {
    thin: orientation === 'horizontal' ? 'h-px' : 'w-px',
    medium: orientation === 'horizontal' ? 'h-0.5' : 'w-0.5',
    thick: orientation === 'horizontal' ? 'h-1' : 'w-1',
  };

  const colorClasses = {
    gray: 'bg-gray-300',
    blue: 'bg-blue-300',
    green: 'bg-green-300',
    red: 'bg-red-300',
    yellow: 'bg-yellow-300',
  };

  const orientationClasses = {
    horizontal: 'w-full',
    vertical: 'h-full',
  };

  return (
    <div
      className={`
        ${sizeClasses[size]}
        ${colorClasses[color]}
        ${orientationClasses[orientation]}
        ${className}
      `}
    />
  );
}; 