import React from 'react';

export interface ButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** What background color to use */
  backgroundColor?: string;
  /** How large should the button be? */
  size?: 'small' | 'medium' | 'large';
  /** Button contents */
  label: string;
  /** Optional click handler */
  onClick?: () => void;
  /** Whether the button is disabled */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export interface ButtonGroupProps {
  /** Whether the buttons should be stacked vertically at all breakpoints */
  vertical?: boolean;
  /** The alignment of the tertiary buttons when stacked vertically */
  align?: 'left' | 'center' | 'right';
  /** The buttons to align to the left at larger breakpoints */
  leftButtons?: ButtonProps[];
  /** The buttons to align to the right at larger breakpoints */
  rightButtons?: ButtonProps[];
  /** Additional CSS classes */
  className?: string;
}

/** Button group component for displaying multiple buttons with configurable layout and alignment */
const ButtonGroup: React.FC<ButtonGroupProps> = ({
  vertical = false,
  align = 'center',
  leftButtons = [],
  rightButtons = [],
  className = '',
}) => {
  const alignmentStyles = {
    left: { justifyContent: 'flex-start' as const },
    center: { justifyContent: 'center' as const },
    right: { justifyContent: 'flex-end' as const },
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: vertical ? 'column' : 'row',
        gap: '0.5rem',
        alignItems: vertical ? 'stretch' : 'center',
        ...alignmentStyles[align],
      }}
      className={className}
    >
      {leftButtons.map((button, index) => (
        <Button
          key={`left-${index}`}
          label={button.label}
          primary={button.primary}
          disabled={button.disabled}
          onClick={button.onClick}
        />
      ))}
      
      {rightButtons.map((button, index) => (
        <Button
          key={`right-${index}`}
          label={button.label}
          primary={button.primary}
          disabled={button.disabled}
          onClick={button.onClick}
        />
      ))}
    </div>
  );
};

/** Primary UI component for user interaction */
export const Button: React.FC<ButtonProps> & { Group: React.FC<ButtonGroupProps> } = ({
  primary = false,
  size = 'medium',
  backgroundColor,
  label,
  disabled = false,
  onClick,
  className = '',
  ...props
}) => {
  const sizeStyles = {
    small: {
      fontSize: '0.875rem',
      padding: '0.5rem 1rem',
    },
    medium: {
      fontSize: '1rem',
      padding: '0.75rem 1.5rem',
    },
    large: {
      fontSize: '1.125rem',
      padding: '1rem 2rem',
    },
  };

  const modeStyles = primary
    ? {
        backgroundColor: backgroundColor || '#007bff',
        color: 'white',
        border: 'none',
      }
    : {
        backgroundColor: 'transparent',
        color: backgroundColor || '#007bff',
        border: `1px solid ${backgroundColor || '#007bff'}`,
      };

  return (
    <button
      type="button"
      style={{
        fontFamily: 'inherit',
        fontWeight: 600,
        borderRadius: '0.375rem',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        transition: 'all 0.2s ease-in-out',
        ...sizeStyles[size],
        ...modeStyles,
      }}
      onClick={onClick}
      disabled={disabled}
      className={className}
      {...props}
    >
      {label}
    </button>
  );
};

// Attach ButtonGroup as a static property
Button.Group = ButtonGroup; 