'use client';
import { useEffect, useState } from 'react';
import CabinetFrame from '@/components/cabinet/CabinetFrame';

export default function IntroScreen({ onStart, marqueeRef }) {
  const [topScore, setTopScore] = useState(null);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem('troot_hs')) || [];
      if (s.length > 0) setTopScore(s[0].score);
    } catch {}
  }, []);

  return (
    <div id="intro-screen" className="screen active">
      <CabinetFrame
        marquee="★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★ TRIVIA ★"
        marqueeRef={marqueeRef}
      >
        <div className="screen-inner intro-inner">
          <div className="coin-slot">INSERT BRAIN TO CONTINUE</div>
          <h1 className="game-title">
            <span className="title-the">THE</span>
            <span className="title-trivia">TRIVIA</span>
            <span className="title-game">GAME</span>
          </h1>
          <p className="by-line">by <span className="troot">TROOT</span></p>
          <div className="cat-list">
            <span className="cat-pill">UT ATHLETICS</span>
            <span className="cat-pill">RANGERS</span>
            <span className="cat-pill">DUNE</span>
            <span className="cat-pill">AUSTIN TX</span>
            <span className="cat-pill">OBSCURE</span>
          </div>
          <div className="level-dots">
            <span className="dot">1</span>
            <span className="dot">2</span>
            <span className="dot">3</span>
            <span className="dot">4</span>
            <span className="dot">5</span>
          </div>
          <button className="retro-btn start-btn" onClick={onStart}>► START GAME ◄</button>
          <div className="blink-text">PRESS START</div>
          <div className="hs-mini">
            {topScore !== null ? `HIGH SCORE: ${topScore}/50` : 'HIGH SCORE: ---'}
          </div>
        </div>
      </CabinetFrame>
    </div>
  );
}
