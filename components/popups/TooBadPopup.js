'use client';
import { useMemo } from 'react';

const FACES = ['😂','🤣','😜','🫠','💀','🤡','😈','🙃','🥴','🤪','🗿','🤯','😵‍💫','🖕','😘','🫵'];

export default function TooBadPopup({ visible }) {
  const face = useMemo(() => FACES[Math.floor(Math.random() * FACES.length)], []);

  return (
    <div className={`popup-overlay${visible ? ' show' : ''}`} id="popup-toobad">
      <div className="popup-box toobad-box">
        <div className="toobad-face">{face}</div>
        <h2 className="popup-h toobad-h">TOO BAD!</h2>
        <p className="popup-p">RESTARTING ANYWAY...</p>
        <div className="loading-dots">
          <span>.</span><span>.</span><span>.</span>
        </div>
      </div>
    </div>
  );
}
