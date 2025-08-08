import React from 'react';

export interface MessageProps {
  /** The type of message to display */
  type: 'info' | 'success' | 'warning' | 'error';
  /** The title of the message */
  title?: string;
  /** The content of the message */
  children: React.ReactNode;
  /** Optional callback when the close button is clicked */
  onClose?: () => void;
  /** Additional CSS classes */
  className?: string;
}

/** Message component for displaying different types of messages with icons and optional close functionality */
export const Message: React.FC<MessageProps> = ({
  type,
  title,
  children,
  onClose,
  className = '',
}) => {
  const typeStyles = {
    info: { backgroundColor: '#eff6ff', borderColor: '#bfdbfe', color: '#1e40af' },
    success: { backgroundColor: '#f0fdf4', borderColor: '#bbf7d0', color: '#166534' },
    warning: { backgroundColor: '#fffbeb', borderColor: '#fde68a', color: '#92400e' },
    error: { backgroundColor: '#fef2f2', borderColor: '#fecaca', color: '#991b1b' },
  };

  const iconMap = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    error: '❌',
  };

  return (
    <div
      style={{
        border: '1px solid',
        borderRadius: '0.5rem',
        padding: '1rem',
        ...typeStyles[type],
      }}
      className={className}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
        <div style={{ flexShrink: 0, fontSize: '1.125rem' }}>{iconMap[type]}</div>
        <div style={{ flex: 1 }}>
          {title && (
            <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{title}</h4>
          )}
          <div style={{ fontSize: '0.875rem' }}>{children}</div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            style={{
              flexShrink: 0,
              fontSize: '1.125rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
            aria-label="Close message"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}; 