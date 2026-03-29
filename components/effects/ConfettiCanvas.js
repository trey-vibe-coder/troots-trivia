'use client';
import { forwardRef } from 'react';

const ConfettiCanvas = forwardRef(function ConfettiCanvas(_, ref) {
  return (
    <canvas
      ref={ref}
      id="confetti-canvas"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999 }}
    />
  );
});

export default ConfettiCanvas;
