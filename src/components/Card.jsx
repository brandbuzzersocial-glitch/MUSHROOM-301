import React from 'react';
import '../components.css';

export default function Card({ children, className = '', ...props }) {
  return (
    <div className={`mush-card ${className}`} {...props}>
      {children}
    </div>
  );
}
