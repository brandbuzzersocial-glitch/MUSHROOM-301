import React from 'react';
import '../components.css';

export default function Input({ label, type = 'text', ...props }) {
  return (
    <div className="mush-input-container">
      {label && <label className="mush-label">{label}</label>}
      {type === 'textarea' ? (
        <textarea className="mush-input" rows={4} {...props} />
      ) : (
        <input className="mush-input" type={type} {...props} />
      )}
    </div>
  );
}
