import React, { useState } from 'react';

export interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  value,
  onChange,
  min,
  max,
  step = 1,
  placeholder = 'Enter number',
  disabled = false,
  size = 'medium',
  className = '',
}) => {
  const [inputValue, setInputValue] = useState(value.toString());

  const sizeClasses = {
    small: 'px-2 py-1 text-sm',
    medium: 'px-3 py-2 text-base',
    large: 'px-4 py-3 text-lg',
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    
    const numValue = parseFloat(newValue);
    if (!isNaN(numValue)) {
      let finalValue = numValue;
      
      if (min !== undefined && numValue < min) {
        finalValue = min;
      }
      if (max !== undefined && numValue > max) {
        finalValue = max;
      }
      
      onChange(finalValue);
    }
  };

  const handleIncrement = () => {
    if (disabled) return;
    const newValue = value + step;
    if (max === undefined || newValue <= max) {
      onChange(newValue);
      setInputValue(newValue.toString());
    }
  };

  const handleDecrement = () => {
    if (disabled) return;
    const newValue = value - step;
    if (min === undefined || newValue >= min) {
      onChange(newValue);
      setInputValue(newValue.toString());
    }
  };

  return (
    <div className={`flex items-center ${className}`}>
      <button
        type="button"
        onClick={handleDecrement}
        disabled={disabled || (min !== undefined && value <= min)}
        className={`
          border border-r-0 rounded-l-md
          ${sizeClasses[size]}
          ${disabled || (min !== undefined && value <= min)
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-white hover:bg-gray-50 cursor-pointer'
          }
        `}
        aria-label="Decrease value"
      >
        −
      </button>
      
      <input
        type="number"
        value={inputValue}
        onChange={handleInputChange}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        disabled={disabled}
        className={`
          border border-gray-300 text-center
          ${sizeClasses[size]}
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        `}
      />
      
      <button
        type="button"
        onClick={handleIncrement}
        disabled={disabled || (max !== undefined && value >= max)}
        className={`
          border border-l-0 rounded-r-md
          ${sizeClasses[size]}
          ${disabled || (max !== undefined && value >= max)
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-white hover:bg-gray-50 cursor-pointer'
          }
        `}
        aria-label="Increase value"
      >
        +
      </button>
    </div>
  );
}; 