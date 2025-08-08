import React, { ReactNode } from 'react';
import './Layout.css';

// Container Component
export interface ContainerProps {
  type?: 'standard' | 'fluid' | 'narrow';
  children: ReactNode;
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({
  type = 'standard',
  children,
  className = '',
}) => {
  return (
    <div className={`container container-${type} ${className}`}>
      {children}
    </div>
  );
};

// Display Component
export interface DisplayProps {
  displayType?: 'block' | 'inline' | 'inline-block' | 'flex' | 'grid' | 'none';
  children: ReactNode;
  className?: string;
}

export const Display: React.FC<DisplayProps> = ({
  displayType = 'block',
  children,
  className = '',
}) => {
  return (
    <div 
      className={`display display-${displayType} ${className}`}
      style={{ display: displayType }}
    >
      {children}
    </div>
  );
};

// Divider Component
export interface DividerProps {
  htmlTag?: 'div' | 'hr' | 'span';
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  htmlTag = 'div',
  className = '',
}) => {
  if (htmlTag === 'hr') {
    return <hr className={`divider ${className}`} />;
  }
  if (htmlTag === 'span') {
    return <span className={`divider ${className}`} />;
  }
  return <div className={`divider ${className}`} />;
};

// Grid Component
export interface GridProps {
  rowGap?: number;
  children: ReactNode;
  className?: string;
}

export const Grid: React.FC<GridProps> = ({
  rowGap = 0,
  children,
  className = '',
}) => {
  return (
    <div 
      className={`grid ${className}`}
      style={{ rowGap: `${rowGap * 0.25}rem` }}
    >
      {children}
    </div>
  );
};

export interface GridItemProps {
  span?: number;
  children: ReactNode;
  className?: string;
}

export const GridItem: React.FC<GridItemProps> = ({
  span = 12,
  children,
  className = '',
}) => {
  return (
    <div 
      className={`grid-item ${className}`}
      style={{ gridColumn: `span ${span}` }}
    >
      {children}
    </div>
  );
};

// Hidden Component
export interface HiddenProps {
  visibleBelow?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  visibleAbove?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  children: ReactNode;
  className?: string;
}

export const Hidden: React.FC<HiddenProps> = ({
  visibleBelow,
  visibleAbove,
  children,
  className = '',
}) => {
  return (
    <div className={`hidden ${className}`}>
      {children}
    </div>
  );
};

// Stack Component
export interface StackProps {
  gap?: number;
  align?: 'start' | 'center' | 'end' | 'stretch';
  distribute?: 'start' | 'center' | 'end' | 'space-between' | 'space-around' | 'space-evenly';
  wrap?: boolean;
  children: ReactNode;
  className?: string;
}

export const Stack: React.FC<StackProps> = ({
  gap = 4,
  align = 'start',
  distribute = 'start',
  wrap = false,
  children,
  className = '',
}) => {
  return (
    <div 
      className={`stack ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: `${gap * 0.25}rem`,
        alignItems: align,
        justifyContent: distribute,
        flexWrap: wrap ? 'wrap' : 'nowrap',
      }}
    >
      {children}
    </div>
  );
};

// VerticalSpace Component
export interface VerticalSpaceProps {
  top?: number;
  bottom?: number;
  children: ReactNode;
  className?: string;
}

export const VerticalSpace: React.FC<VerticalSpaceProps> = ({
  top = 0,
  bottom = 0,
  children,
  className = '',
}) => {
  return (
    <div 
      className={`vertical-space ${className}`}
      style={{
        marginTop: `${top * 0.25}rem`,
        marginBottom: `${bottom * 0.25}rem`,
      }}
    >
      {children}
    </div>
  );
};

// Main Layout component
export interface LayoutProps {
  children: ReactNode;
  className?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`layout ${className}`}>
      {children}
    </div>
  );
};

export default Layout; 