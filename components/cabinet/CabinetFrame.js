'use client';

export default function CabinetFrame({ marquee, marqueeRef, children }) {
  return (
    <div className="cabinet-frame">
      <div className="marquee-strip">
        <span className="marquee-text" ref={marqueeRef}>{marquee}</span>
      </div>
      {children}
      <div className="wood-panel" />
    </div>
  );
}
