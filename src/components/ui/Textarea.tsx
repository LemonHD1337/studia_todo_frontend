import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && (
        <label
          style={{
            display: 'block',
            marginBottom: '0.5rem',
            fontWeight: 500,
            color: 'var(--text-primary)',
          }}
        >
          {label}
        </label>
      )}
      <textarea
        className={className}
        style={{ width: '100%', minHeight: '100px', resize: 'vertical' }}
        {...props}
      />
      {error && (
        <span
          style={{
            display: 'block',
            marginTop: '0.25rem',
            fontSize: '0.875rem',
            color: '#f44336',
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
};

