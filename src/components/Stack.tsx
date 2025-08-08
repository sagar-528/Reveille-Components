import React from 'react';

export interface StackProps {
  children: React.ReactNode;
  direction?: 'horizontal' | 'vertical';
  spacing?: 'none' | 'small' | 'medium' | 'large';
  alignment?: 'start' | 'center' | 'end' | 'stretch';
  className?: string;
}

export const Stack: React.FC<StackProps> = ({
  children,
  direction = 'vertical',
  spacing = 'medium',
  alignment = 'start',
  className = '',
}) => {
  const directionClasses = {
    horizontal: 'flex-row',
    vertical: 'flex-col',
  };

  const spacingClasses = {
    none: '',
    small: direction === 'horizontal' ? 'space-x-2' : 'space-y-2',
    medium: direction === 'horizontal' ? 'space-x-4' : 'space-y-4',
    large: direction === 'horizontal' ? 'space-x-6' : 'space-y-6',
  };

  const alignmentClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };

  return (
    <div
      className={`
        flex
        ${directionClasses[direction]}
        ${spacingClasses[spacing]}
        ${alignmentClasses[alignment]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}; 