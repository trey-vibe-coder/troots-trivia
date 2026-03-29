'use client';
import { forwardRef } from 'react';

const MarqueeStrip = forwardRef(function MarqueeStrip({ text }, ref) {
  return (
    <div className="marquee-strip">
      <span className="marquee-text" ref={ref}>{text}</span>
    </div>
  );
});

export default MarqueeStrip;
