import React from 'react';

export interface RadioProps {
  /** The label for the radio button */
  label?: string;
  /** The sublabel for the radio button */
  sublabel?: string;
  /** Whether the radio button is disabled */
  disabled?: boolean;
  /** Whether the radio button should be expressive */
  expressive?: boolean;
  /** Whether the radio button is checked */
  checked?: boolean;
  /** Callback when the radio button is changed */
  onChange?: (checked: boolean) => void;
  /** Additional CSS classes */
  className?: string;
}

/** Radio button component with configurable label, sublabel, disabled state, and expressive styling */
export const Radio: React.FC<RadioProps> = ({
  label = 'Label',
  sublabel,
  disabled = false,
  expressive = false,
  checked = false,
  onChange,
  className = '',
}) => {
  const handleClick = () => {
    if (!disabled && onChange) {
      onChange(!checked);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.75rem',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
      }}
      onClick={handleClick}
      className={className}
    >
      <div
        style={{
          width: '1.25rem',
          height: '1.25rem',
          borderRadius: '50%',
          border: `2px solid ${checked ? '#007bff' : '#6c757d'}`,
          backgroundColor: checked ? '#007bff' : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          marginTop: '0.125rem',
        }}
      >
        {checked && (
          <div
            style={{
              width: '0.5rem',
              height: '0.5rem',
              borderRadius: '50%',
              backgroundColor: 'white',
            }}
          />
        )}
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontSize: expressive ? '1.125rem' : '1rem',
            fontWeight: expressive ? 600 : 400,
            color: disabled ? '#6c757d' : '#212529',
            lineHeight: 1.5,
          }}
        >
          {label}
        </div>
        {sublabel && (
          <div
            style={{
              fontSize: '0.875rem',
              color: '#6c757d',
              marginTop: '0.25rem',
              lineHeight: 1.4,
            }}
          >
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
}; 