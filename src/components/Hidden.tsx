import React from 'react';

export interface HiddenProps {
  children: React.ReactNode;
  breakpoint?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

export const Hidden: React.FC<HiddenProps> = ({
  children,
  breakpoint = 'md',
  className = '',
}) => {
  const breakpointClasses = {
    sm: 'hidden sm:block',
    md: 'hidden md:block',
    lg: 'hidden lg:block',
    xl: 'hidden xl:block',
    '2xl': 'hidden 2xl:block',
  };

  return (
    <div
      className={`
        ${breakpointClasses[breakpoint]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}; 