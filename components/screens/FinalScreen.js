'use client';
import CabinetFrame from '@/components/cabinet/CabinetFrame';

export default function FinalScreen({ score, levelScores, leaderboardScores, currentRunScore, onRestart }) {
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
            <span className="ft-of">/ 50</span>
          </div>
          <div className="breakdown-row">
            {levelScores.map((s, i) => (
              <div key={i} className="bd-chip">
                LVL {i + 1}: <span>{s}/10</span>
              </div>
            ))}
          </div>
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
          <button className="retro-btn" onClick={onRestart}>► PLAY AGAIN ◄</button>
        </div>
      </CabinetFrame>
    </div>
  );
}
