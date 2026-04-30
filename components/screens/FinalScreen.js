'use client';
import { useState, useCallback } from 'react';
import CabinetFrame from '@/components/cabinet/CabinetFrame';

export default function FinalScreen({ score, levelScores, leaderboardScores, currentRunScore, onRestart, startLevel = 0 }) {
  const [copied, setCopied] = useState(false);
  const totalAnswered = levelScores.length * 10 || 50;
  const isFreePlay = startLevel > 0;

  const handleShare = useCallback(async () => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}${window.location.pathname}?score=${score}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch {}
      document.body.removeChild(ta);
    }
  }, [score]);

  return (
    <div id="final-screen" className="screen active">
      <CabinetFrame
        marquee="★ GAME OVER ★ GAME OVER ★ GAME OVER ★ GAME OVER ★ GAME OVER ★ GAME OVER ★"
      >
        <div className="screen-inner final-inner">
          <div className="final-trophy">🏆</div>
          <h1 className="final-h">NICE!</h1>
          <p className="final-sub">GOOD JOB</p>
          <div className="final-total">
            <span className="ft-num">{score}</span>
            <span className="ft-of">/ {totalAnswered}</span>
          </div>
          <div className="breakdown-row">
            {levelScores.map((s, i) => (
              <div key={i} className="bd-chip">
                LVL {startLevel + i + 1}: <span>{s}/10</span>
              </div>
            ))}
          </div>
          {isFreePlay && (
            <div className="freeplay-tag">FREE PLAY · started at L{startLevel + 1}</div>
          )}
          <div className="hs-section">
            <h3 className="hs-header">HIGH SCORES</h3>
            <div className="hs-table">
              {leaderboardScores.map((s, i) => {
                const isCurrent = s.score === currentRunScore &&
                  i === leaderboardScores.findIndex(x => x.score === currentRunScore);
                return (
                  <div key={i} className={`hs-row${isCurrent ? ' current' : ''}`}>
                    <span className="hs-rank">#{i + 1}</span>
                    <span className="hs-val">{s.score}/50</span>
                    <span className="hs-date">{s.date}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="final-actions">
            <button className="retro-btn" onClick={onRestart}>► PLAY AGAIN ◄</button>
            <button className="retro-btn share-btn" onClick={handleShare}>
              {copied ? '✓ COPIED!' : '⎘ SHARE SCORE'}
            </button>
          </div>
        </div>
      </CabinetFrame>
    </div>
  );
}
