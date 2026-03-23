import React from 'react';
import '../components.css';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const cls = variant === 'secondary' ? 'mush-btn-secondary' : 'mush-btn';
  return (
    <button className={`${cls} ${className}`} {...props}>
      {children}
    </button>
  );
}
