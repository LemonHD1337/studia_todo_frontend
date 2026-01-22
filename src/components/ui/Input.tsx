import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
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
      <input className={className} {...props} />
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

