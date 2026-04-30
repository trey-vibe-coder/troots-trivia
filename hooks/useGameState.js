'use client';
import { useState, useCallback, useRef } from 'react';
import { buildGameQuestions } from '@/utils/buildGameQuestions';
import { LEVEL_META } from '@/data/levelMeta';
import { applyTheme } from '@/utils/themeUtils';

export const SCREENS = {
  INTRO: 'intro',
  LEVEL: 'level',
  GAME: 'game',
  COMPLETE: 'complete',
  FINAL: 'final',
};

export function useGameState({ onLevelTheme, onConfetti, onClearDist }) {
  const [screen, setScreen] = useState(SCREENS.INTRO);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [levelScores, setLevelScores] = useState([]);
  const [answered, setAnswered] = useState(false);
  const [timeUpVisible, setTimeUpVisible] = useState(false);
  const [tooBadVisible, setTooBadVisible] = useState(false);

  const levelsRef = useRef([]);
  const currentLevelRef = useRef(0);
  const currentQRef = useRef(0);
  const scoreRef = useRef(0);
  const levelScoresRef = useRef([]);
  const answeredRef = useRef(false);
  const startLevelRef = useRef(0);

  const syncLevel = useCallback((v) => { setCurrentLevel(v); currentLevelRef.current = v; }, []);
  const syncQ = useCallback((v) => { setCurrentQ(v); currentQRef.current = v; }, []);
  const syncScore = useCallback((v) => { setScore(v); scoreRef.current = v; }, []);
  const syncLevelScores = useCallback((v) => { setLevelScores(v); levelScoresRef.current = v; }, []);
  const syncAnswered = useCallback((v) => { setAnswered(v); answeredRef.current = v; }, []);

  const startGame = useCallback((startLevel = 0) => {
    const lvl = Math.max(0, Math.min(4, startLevel | 0));
    startLevelRef.current = lvl;
    levelsRef.current = buildGameQuestions();
    syncLevel(lvl); syncQ(0); syncScore(0); syncLevelScores([]);
    syncAnswered(false);
    onClearDist?.();
    const m = LEVEL_META[lvl];
    applyTheme(m.theme);
    onLevelTheme?.(m.theme);
    setScreen(SCREENS.LEVEL);
  }, [syncLevel, syncQ, syncScore, syncLevelScores, syncAnswered, onClearDist, onLevelTheme]);

  const beginLevel = useCallback(() => {
    syncQ(0);
    setScreen(SCREENS.GAME);
  }, [syncQ]);

  const getCurrentQuestion = useCallback(() => {
    return levelsRef.current[currentLevelRef.current]?.[currentQRef.current];
  }, []);

  const isTimed = useCallback(() => {
    return currentQRef.current % 2 === 0;
  }, []);

  const handleAnswer = useCallback((idx) => {
    if (answeredRef.current) return false;
    syncAnswered(true);
    const q = levelsRef.current[currentLevelRef.current]?.[currentQRef.current];
    if (!q) return false;
    const correct = idx === q.c;
    if (correct) {
      const newScore = scoreRef.current + 1;
      syncScore(newScore);
    }
    return correct;
  }, [syncAnswered, syncScore]);

  const nextQuestion = useCallback(() => {
    const next = currentQRef.current + 1;
    if (next >= 10) {
      return 'level_complete';
    }
    syncQ(next);
    syncAnswered(false);
    return 'next';
  }, [syncQ, syncAnswered]);

  const showLevelComplete = useCallback(() => {
    onClearDist?.();
    const lvlScore = scoreRef.current - levelScoresRef.current.reduce((a, b) => a + b, 0);
    const newLevelScores = [...levelScoresRef.current, lvlScore];
    syncLevelScores(newLevelScores);
    onConfetti?.(80, 2500);
    setScreen(SCREENS.COMPLETE);
    return lvlScore;
  }, [onClearDist, onConfetti, syncLevelScores]);

  const afterLevel = useCallback(() => {
    const next = currentLevelRef.current + 1;
    if (next >= 5) {
      return 'final';
    }
    syncLevel(next);
    const m = LEVEL_META[next];
    applyTheme(m.theme);
    onLevelTheme?.(m.theme);
    setScreen(SCREENS.LEVEL);
    return 'continue';
  }, [syncLevel, onLevelTheme]);

  const showFinal = useCallback(() => {
    onClearDist?.();
    applyTheme('arcade');
    onConfetti?.(200, 5000);
    try {
      if (startLevelRef.current === 0 && typeof window !== 'undefined') {
        localStorage.setItem('troot_completed', '1');
      }
    } catch {}
    setScreen(SCREENS.FINAL);
  }, [onClearDist, onConfetti]);

  const restartGame = useCallback(() => {
    setTimeUpVisible(false);
    setTooBadVisible(false);
    startGame(0);
  }, [startGame]);

  const popupYes = useCallback(() => {
    setTimeUpVisible(false);
    restartGame();
  }, [restartGame]);

  const popupNo = useCallback(() => {
    setTimeUpVisible(false);
    setTooBadVisible(true);
    setTimeout(() => { setTooBadVisible(false); restartGame(); }, 3000);
  }, [restartGame]);

  const showTimeUp = useCallback(() => {
    setTimeUpVisible(true);
  }, []);

  return {
    screen, currentLevel, currentQ, score, levelScores, answered,
    timeUpVisible, tooBadVisible,
    levelsRef, currentLevelRef, currentQRef, scoreRef, levelScoresRef,
    startLevelRef,
    startGame, beginLevel, getCurrentQuestion, isTimed,
    handleAnswer, nextQuestion, showLevelComplete, afterLevel, showFinal,
    restartGame, popupYes, popupNo, showTimeUp,
    syncAnswered,
  };
}
