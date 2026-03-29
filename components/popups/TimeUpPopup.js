'use client';

export default function TimeUpPopup({ visible, onYes, onNo }) {
  return (
    <div className={`popup-overlay${visible ? ' show' : ''}`} id="popup-timeup">
      <div className="popup-box timeup-box">
        <h2 className="popup-h">TIME&apos;S UP!</h2>
        <p className="popup-p">RESTART THE GAME?</p>
        <div className="popup-actions">
          <button className="popup-btn popup-yes" onClick={onYes}>YES</button>
          <button className="popup-btn popup-no" onClick={onNo}>NO</button>
        </div>
      </div>
    </div>
  );
}
