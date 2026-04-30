'use client';
import CabinetFrame from '@/components/cabinet/CabinetFrame';
import { LEVEL_META } from '@/data/levelMeta';

export default function LevelIntro({ currentLevel, onBeginLevel, marqueeRef }) {
  const m = LEVEL_META[currentLevel] || LEVEL_META[0];

  return (
    <div id="level-screen" className="screen active">
      <CabinetFrame
        marquee="★ GET READY ★ GET READY ★ GET READY ★ GET READY ★ GET READY ★ GET READY ★ GET READY ★"
        marqueeRef={marqueeRef}
      >
        <div className="screen-inner level-inner">
          <div className="level-badge">LEVEL {m.num}</div>
          <p className="level-desc">{m.desc}</p>
          <div className="level-info">
            <span className="info-box">10 Q&apos;S</span>
            <span className="info-box">{currentLevel >= 3 ? '4 CHOICES' : '3 CHOICES'}</span>
            <span className="info-box">TIMED</span>
          </div>
          <button className="retro-btn" onClick={onBeginLevel}>► READY ◄</button>
        </div>
      </CabinetFrame>
    </div>
  );
}
