import React, { useEffect } from 'react';

export interface ModalProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Callback function to close the modal */
  onClose: () => void;
  /** The text of the title in the header */
  title?: string;
  /** The text of the subtitle in the header */
  subtitle?: string;
  /** The content in the body */
  body?: string;
  /** The placement of the modal relative to the window */
  placement?: 'left' | 'center' | 'right';
  /** The size of the modal */
  size?: 'small' | 'medium' | 'large';
  /** Prevent the dismiss button within the header from being rendered */
  excludeDismissButton?: boolean;
  /** Closes the modal when clicked outside its content */
  clickOutsideToClose?: boolean;
  /** Closes the modal when the escape key is pressed */
  pressEscapeToClose?: boolean;
  /** Include a visually hidden button with the content of the modal */
  includeHiddenCloseButton?: boolean;
  /** Exclude the header from the Modal */
  excludeHeader?: boolean;
  /** Removes padding from the body */
  unpaddedBody?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/** Modal component for displaying content in an overlay with configurable behavior and styling */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title = 'Title',
  subtitle = 'Subtitle',
  body = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  placement = 'center',
  size = 'medium',
  excludeDismissButton = false,
  clickOutsideToClose = true,
  pressEscapeToClose = true,
  includeHiddenCloseButton = false,
  excludeHeader = false,
  unpaddedBody = false,
  className = '',
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && pressEscapeToClose && isOpen) {
        onClose();
      }
    };

    if (isOpen && pressEscapeToClose) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, pressEscapeToClose, onClose]);

  const sizeStyles = {
    small: { maxWidth: '28rem' },
    medium: { maxWidth: '32rem' },
    large: { maxWidth: '42rem' },
  };

  const placementStyles = {
    left: { justifyContent: 'flex-start' as const },
    center: { justifyContent: 'center' as const },
    right: { justifyContent: 'flex-end' as const },
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        ...placementStyles[placement],
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
      }}
      onClick={clickOutsideToClose ? onClose : undefined}
      className={className}
    >
      <div
        style={{
          position: 'relative',
          backgroundColor: 'white',
          borderRadius: '0.5rem',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          ...sizeStyles[size],
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {!excludeHeader && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.5rem',
            borderBottom: '1px solid #e5e7eb',
            backgroundColor: '#f8f9fa',
          }}>
            <div>
              <h2 style={{ 
                fontSize: '1.125rem', 
                fontWeight: 600,
                margin: 0,
                color: '#1f2937',
              }}>
                {title}
              </h2>
              {subtitle && (
                <p style={{
                  fontSize: '0.875rem',
                  color: '#6b7280',
                  margin: '0.25rem 0 0 0',
                }}>
                  {subtitle}
                </p>
              )}
            </div>
            {!excludeDismissButton && (
              <button
                onClick={onClose}
                style={{
                  fontSize: '1.125rem',
                  color: '#9ca3af',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '0.25rem',
                }}
                aria-label="Close modal"
              >
                ×
              </button>
            )}
          </div>
        )}
        
        {/* Content */}
        <div style={{ 
          padding: unpaddedBody ? '0' : '1.5rem',
          fontSize: '0.875rem',
          lineHeight: '1.5',
          color: '#374151',
        }}>
          {body}
        </div>

        {/* Hidden close button for accessibility */}
        {includeHiddenCloseButton && (
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              left: '-9999px',
              width: '1px',
              height: '1px',
              overflow: 'hidden',
            }}
            aria-label="Close modal"
          >
            Close modal
          </button>
        )}
      </div>
    </div>
  );
}; 