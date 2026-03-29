'use client';
import CabinetFrame from '@/components/cabinet/CabinetFrame';
import { LEVEL_META } from '@/data/levelMeta';

export default function LevelComplete({ currentLevel, levelScore, onAfterLevel }) {
  const m = LEVEL_META[currentLevel] || LEVEL_META[0];
  const stars = levelScore >= 9 ? 3 : levelScore >= 7 ? 2 : levelScore >= 4 ? 1 : 0;
  const msg = levelScore >= 9 ? 'ABSOLUTELY CRACKED' : levelScore >= 7 ? 'PRETTY SOLID' : levelScore >= 4 ? 'COULD BE WORSE' : 'YIKES...';
  const isLast = currentLevel >= 4;

  return (
    <div id="complete-screen" className="screen active">
      <CabinetFrame
        marquee="★ NICE ★ FAR OUT ★ GROOVY ★ RIGHT ON ★ NICE ★ FAR OUT ★ GROOVY ★ RIGHT ON ★"
      >
        <div className="screen-inner complete-inner">
          <div className="stars-row">
            {'★'.repeat(stars)}{'☆'.repeat(3 - stars)}
          </div>
          <h2 className="complete-h">LEVEL {m.num} CLEAR!</h2>
          <div className="score-box">
            <span className="score-big">{levelScore}</span>
            <span className="score-of">/10</span>
          </div>
          <p className="complete-msg">{msg}</p>
          <button className="retro-btn" onClick={onAfterLevel}>
            <span>{isLast ? '► SEE RESULTS ◄' : '► NEXT LEVEL ◄'}</span>
          </button>
        </div>
      </CabinetFrame>
    </div>
  );
}
