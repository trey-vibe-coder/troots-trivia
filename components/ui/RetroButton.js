'use client';

export default function RetroButton({ onClick, children, className = '' }) {
  return (
    <button className={`retro-btn ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
