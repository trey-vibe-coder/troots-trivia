'use client';
import { forwardRef } from 'react';
import CabinetFrame from '@/components/cabinet/CabinetFrame';
import { LEVEL_META } from '@/data/levelMeta';

const LETTERS = ['A', 'B', 'C', 'D'];

const GameScreen = forwardRef(function GameScreen({
  currentLevel, currentQ, score,
  question, answerStates, answered,
  timerSeconds, timerActive, timerWarning,
  feedbackVisible, feedbackCorrect, feedbackIcon, feedbackMsg,
  onAnswer, onNext,
  marqueeRef, qTextRef, ansZoneRef,
}, ref) {
  const m = LEVEL_META[currentLevel] || LEVEL_META[0];
  const progressPct = (currentQ / 10) * 100;

  return (
    <div id="game-screen" className="screen active" ref={ref}>
      <CabinetFrame
        marquee="★ THINK FAST ★ THINK FAST ★ THINK FAST ★ THINK FAST ★ THINK FAST ★ THINK FAST ★"
        marqueeRef={marqueeRef}
      >
        <div className="screen-inner game-inner">
          <div className="hud">
            <div className="hud-block">
              <span className="hud-label">LVL</span>
              <span className="hud-val">{m.num}</span>
            </div>
            <div className="hud-block">
              <span className="hud-label">Q</span>
              <span className="hud-val">{currentQ + 1}/10</span>
            </div>
            <div className={`hud-block timer-block${timerActive ? ' active' : ''}${timerWarning ? ' warning' : ''}`}>
              <span className="timer-digit">
                {timerSeconds < 10 ? '0' + timerSeconds : '' + timerSeconds}
              </span>
            </div>
            <div className="hud-block">
              <span className="hud-label">SCORE</span>
              <span className="hud-val score-val">{score}</span>
            </div>
          </div>

          <div className="progress-track">
            <div className="progress-bar" style={{ width: progressPct + '%' }} />
          </div>

          <div className="q-zone">
            <div
              className="cat-tag"
              data-cat={question?.category || ''}
            >
              {question?.category?.toUpperCase() || ''}
            </div>
            <p className="q-text anim" ref={qTextRef}>
              {question?.q || ''}
            </p>
          </div>

          <div className="ans-zone" ref={ansZoneRef} id="ans-zone">
            {question?.a?.map((ans, i) => {
              let cls = 'ans-btn anim';
              if (answerStates[i] === 'correct') cls += ' correct';
              if (answerStates[i] === 'wrong') cls += ' wrong';
              if (answered) cls += ' locked';
              return (
                <button
                  key={i}
                  className={cls}
                  onClick={() => !answered && onAnswer(i)}
                  style={{ animationDelay: `${(i + 1) * 0.05}s` }}
                >
                  <span className="ans-letter">{LETTERS[i]}</span>
                  <span>{ans}</span>
                </button>
              );
            })}
          </div>

          <div className={`feedback-strip${feedbackVisible ? ' show' : ''}${feedbackCorrect ? ' is-correct' : feedbackVisible ? ' is-wrong' : ''}`}>
            <span className="fb-icon">{feedbackIcon}</span>
            <span className="fb-msg">{feedbackMsg}</span>
            <button className="next-btn" onClick={onNext}>NEXT ►</button>
          </div>
        </div>
      </CabinetFrame>
    </div>
  );
});

export default GameScreen;
