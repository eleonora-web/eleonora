import React from 'react';

export default function Button({ children, variant = 'solid', as: Tag = 'button', className = '', ...rest }) {
  return (
    <Tag className={`btn ${variant === 'ghost' ? 'btn-ghost' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
