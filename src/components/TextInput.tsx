import React, { useState } from 'react';

export interface TextInputProps {
  /** The placeholder text for the input */
  placeholder?: string;
  /** The value of the input */
  value?: string;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Whether the input is invalid */
  invalid?: boolean;
  /** Whether to include a button to toggle the input visibility */
  includeVisibleToggle?: boolean;
  /** The content to prepend to the input */
  prepend?: React.ReactNode;
  /** The content to append to the input */
  append?: React.ReactNode;
  /** The text to include for screen readers */
  screenReaderText?: string;
  /** Callback when the input value changes */
  onChange?: (value: string) => void;
  /** Additional CSS classes */
  className?: string;
}

/** Text input component with configurable prepend/append content, visibility toggle, and accessibility features */
export const TextInput: React.FC<TextInputProps> = ({
  placeholder = 'Enter text...',
  value = '',
  disabled = false,
  invalid = false,
  includeVisibleToggle = false,
  prepend,
  append,
  screenReaderText,
  onChange,
  className = '',
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        border: `1px solid ${invalid ? '#dc3545' : disabled ? '#e9ecef' : '#ced4da'}`,
        borderRadius: '0.375rem',
        backgroundColor: disabled ? '#f8f9fa' : 'white',
        opacity: disabled ? 0.65 : 1,
      }}
      className={className}
    >
      {prepend && (
        <div
          style={{
            padding: '0.5rem 0.75rem',
            borderRight: '1px solid #ced4da',
            backgroundColor: '#f8f9fa',
            color: '#6c757d',
            fontSize: '0.875rem',
          }}
        >
          {prepend}
        </div>
      )}
      
      <div style={{ position: 'relative', flex: 1 }}>
        <input
          type={includeVisibleToggle && !showPassword ? 'password' : 'text'}
          value={inputValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          style={{
            width: '100%',
            padding: '0.5rem 0.75rem',
            border: 'none',
            outline: 'none',
            backgroundColor: 'transparent',
            fontSize: '1rem',
            color: disabled ? '#6c757d' : '#212529',
          }}
          aria-describedby={screenReaderText ? 'screen-reader-text' : undefined}
        />
        
        {screenReaderText && (
          <span id="screen-reader-text" style={{ display: 'none' }}>
            {screenReaderText}
          </span>
        )}
      </div>
      
      {includeVisibleToggle && (
        <button
          type="button"
          onClick={togglePasswordVisibility}
          disabled={disabled}
          style={{
            padding: '0.5rem 0.75rem',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: disabled ? 'not-allowed' : 'pointer',
            color: '#6c757d',
            fontSize: '1rem',
          }}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? '👁️' : '👁️‍🗨️'}
        </button>
      )}
      
      {append && (
        <div
          style={{
            padding: '0.5rem 0.75rem',
            borderLeft: '1px solid #ced4da',
            backgroundColor: '#f8f9fa',
            color: '#6c757d',
            fontSize: '0.875rem',
          }}
        >
          {append}
        </div>
      )}
    </div>
  );
}; 