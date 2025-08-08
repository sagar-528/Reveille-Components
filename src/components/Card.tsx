import React from 'react';

export interface CardProps {
  /** The body content of the card */
  body?: string;
  /** The URL of the image to display at the top of the card */
  image?: string;
  /** The horizontal alignment of the content */
  align?: 'left' | 'center' | 'right';
  /** Additional CSS classes */
  className?: string;
}

/** Card component for displaying content in a bordered container with optional image and configurable alignment */
export const Card: React.FC<CardProps> = ({
  body = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  image,
  align = 'left',
  className = '',
}) => {
  const alignmentStyles = {
    left: { textAlign: 'left' as const },
    center: { textAlign: 'center' as const },
    right: { textAlign: 'right' as const },
  };

  return (
    <div
      style={{
        backgroundColor: '#f8f9fa',
        border: '1px solid #dee2e6',
        borderRadius: '0.375rem',
        padding: '1rem',
        maxWidth: '400px',
        ...alignmentStyles[align],
      }}
      className={className}
    >
      {image && (
        <div style={{ marginBottom: '1rem' }}>
          <img
            src={image}
            alt="Card image"
            style={{
              width: '100%',
              height: '200px',
              objectFit: 'cover',
              borderRadius: '0.25rem',
            }}
          />
        </div>
      )}
      <div style={{ fontSize: '0.875rem', lineHeight: '1.5' }}>
        {body}
      </div>
    </div>
  );
}; 