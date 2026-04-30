'use client';
import { useEffect, useState } from 'react';
import CabinetFrame from '@/components/cabinet/CabinetFrame';
import { LEVEL_META } from '@/data/levelMeta';

const CATEGORIES = [
  { name: 'UT ATHLETICS', desc: 'Hook em' },
  { name: 'RANGERS',      desc: 'Globe Life dirt' },
  { name: 'DUNE',         desc: 'Spice & sand' },
  { name: 'AUSTIN TX',    desc: 'Local lore' },
  { name: 'OBSCURE',      desc: 'Trivia ammo' },
];

export default function IntroScreen({ onStart, marqueeRef, friendScore }) {
  const [topScore, setTopScore] = useState(null);
  const [unlocked, setUnlocked] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem('troot_hs')) || [];
      if (s.length > 0) setTopScore(s[0].score);
    } catch {}
    try {
      if (localStorage.getItem('troot_completed') === '1') setUnlocked(true);
    } catch {}
  }, []);

  return (
    <div id="intro-screen" className="screen active">
      <CabinetFrame
        marquee="★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★"
        marqueeRef={marqueeRef}
      >
        <div className="screen-inner intro-inner">
          <h1 className="game-title">
            <span className="title-the">THE</span>
            <span className="title-trivia">TRIVIA</span>
            <span className="title-game">GAME</span>
          </h1>
          <p className="by-line">by <span className="troot">TROOT</span></p>

          {friendScore != null && (
            <div className="friend-score">
              A FRIEND SCORED <strong>{friendScore}/50</strong>. BEAT IT.
            </div>
          )}

          <div className="intro-section">
            <div className="intro-section-title">CATEGORIES</div>
            <div className="cat-grid">
              {CATEGORIES.map(c => (
                <div key={c.name} className="cat-card">
                  <span className="cat-card-name">{c.name}</span>
                  <span className="cat-card-desc">{c.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="intro-section">
            <div className="intro-section-title">5 LEVELS · 50 QUESTIONS</div>
            <div className="lvl-row">
              {LEVEL_META.map((m, i) => (
                <div key={m.num} className={`lvl-chip lvl-chip-${m.theme}`}>
                  <span className="lvl-chip-num">L{m.num}</span>
                  <span className="lvl-chip-theme">{m.theme}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="intro-section how-to">
            <div className="intro-section-title">HOW TO PLAY</div>
            <ul className="how-list">
              <li>10 questions per level</li>
              <li>3 choices · 4 on levels 4-5</li>
              <li>Every other question is timed</li>
              <li>Stay focused — distractions get worse</li>
            </ul>
          </div>

          {!pickerOpen ? (
            <button className="retro-btn start-btn" onClick={() => onStart(0)}>► START GAME ◄</button>
          ) : (
            <div className="freeplay-grid">
              {LEVEL_META.map((m, i) => (
                <button
                  key={m.num}
                  className="retro-btn freeplay-btn"
                  onClick={() => onStart(i)}
                >
                  L{m.num} · {m.theme}
                </button>
              ))}
            </div>
          )}

          {unlocked && (
            <button
              className="freeplay-toggle"
              onClick={() => setPickerOpen(v => !v)}
            >
              {pickerOpen ? '« BACK' : '★ FREE PLAY ★'}
            </button>
          )}

          <div className="hs-mini">
            {topScore !== null ? `HIGH SCORE: ${topScore}/50` : 'HIGH SCORE: ---'}
          </div>
        </div>
      </CabinetFrame>
    </div>
  );
}
