import React from 'react';
import './Toast.css';

export default function Toast({ toasts, onRemove }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`toast-card toast-${toast.type || 'info'} fade-in`}
          onClick={() => onRemove(toast.id)}
        >
          <div className="toast-icon-circle">
            {toast.type === 'success' && '✓'}
            {toast.type === 'danger' && '✗'}
            {toast.type === 'warning' && '!'}
            {toast.type === 'info' && 'i'}
          </div>
          <div className="toast-content">
            <p className="toast-message">{toast.message}</p>
          </div>
          <button className="toast-close" onClick={(e) => {
            e.stopPropagation();
            onRemove(toast.id);
          }}>&times;</button>
        </div>
      ))}
    </div>
  );
}
