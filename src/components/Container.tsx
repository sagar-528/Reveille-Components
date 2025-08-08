import React from 'react';

export interface ContainerProps {
  /** The content to be wrapped by the container */
  children: React.ReactNode;
  /** Maximum width of the container */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  /** Horizontal padding of the container */
  padding?: 'none' | 'small' | 'medium' | 'large';
  /** Additional CSS classes */
  className?: string;
}

/** Container component for wrapping content with configurable max-width and padding */
export const Container: React.FC<ContainerProps> = ({
  children,
  maxWidth = 'lg',
  padding = 'medium',
  className = '',
}) => {
  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    full: 'max-w-full',
  };

  const paddingClasses = {
    none: '',
    small: 'px-4',
    medium: 'px-6',
    large: 'px-8',
  };

  return (
    <div
      style={{
        margin: '0 auto',
        maxWidth: maxWidth === 'sm' ? '24rem' : 
                  maxWidth === 'md' ? '28rem' :
                  maxWidth === 'lg' ? '32rem' :
                  maxWidth === 'xl' ? '36rem' :
                  maxWidth === '2xl' ? '42rem' : '100%',
        paddingLeft: padding === 'small' ? '1rem' :
                    padding === 'medium' ? '1.5rem' :
                    padding === 'large' ? '2rem' : '0',
        paddingRight: padding === 'small' ? '1rem' :
                     padding === 'medium' ? '1.5rem' :
                     padding === 'large' ? '2rem' : '0',
      }}
      className={className}
    >
      {children}
    </div>
  );
}; 