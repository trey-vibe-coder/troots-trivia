'use client';
import { useRef, useState, useCallback, useEffect, useMemo } from 'react';
import { useGameState, SCREENS } from '@/hooks/useGameState';
import { LEVEL_META } from '@/data/levelMeta';
import { useTimer } from '@/hooks/useTimer';
import { useAudio } from '@/hooks/useAudio';
import { useConfetti } from '@/hooks/useConfetti';
import { useDistractions } from '@/hooks/useDistractions';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import IntroScreen from '@/components/screens/IntroScreen';
import LevelIntro from '@/components/screens/LevelIntro';
import GameScreen from '@/components/screens/GameScreen';
import LevelComplete from '@/components/screens/LevelComplete';
import FinalScreen from '@/components/screens/FinalScreen';
import TimeUpPopup from '@/components/popups/TimeUpPopup';
import TooBadPopup from '@/components/popups/TooBadPopup';
import ConfettiCanvas from '@/components/effects/ConfettiCanvas';

export default function TriviaGame() {
  // DOM refs
  const canvasRef = useRef(null);
  const distractionLayerRef = useRef(null);
  const crackOverlayRef = useRef(null);
  const gameScreenRef = useRef(null);
  const marqueeRef = useRef(null);
  const qTextRef = useRef(null);
  const ansZoneRef = useRef(null);

  // UI state
  const [answerStates, setAnswerStates] = useState([null, null, null]);
  const [feedbackVisible, setFeedbackVisible] = useState(false);
  const friendScore = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const p = new URLSearchParams(window.location.search).get('score');
    const n = p ? parseInt(p, 10) : NaN;
    return Number.isFinite(n) && n >= 0 && n <= 50 ? n : null;
  }, []);
  const [feedbackCorrect, setFeedbackCorrect] = useState(false);
  const [feedbackIcon, setFeedbackIcon] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [currentLevelScore, setCurrentLevelScore] = useState(0);

  // Refs to break circular deps
  const showTimeUpRef = useRef(null);
  const handleRestartRef = useRef(null);

  const { fire: fireConfetti } = useConfetti(canvasRef);
  const { muted, initAudio, playTheme, stopMusic, toggleMute } = useAudio();
  const { scores: leaderboardScores, saveScore } = useLeaderboard();

  const distHooks = useDistractions(distractionLayerRef, crackOverlayRef, gameScreenRef, marqueeRef);

  // Timer uses a ref-forwarded callback to avoid stale closure
  const timerExpireCb = useCallback(() => {
    showTimeUpRef.current?.();
  }, []);
  const timer = useTimer(timerExpireCb);

  const gameState = useGameState({
    onLevelTheme: playTheme,
    onConfetti: fireConfetti,
    onClearDist: distHooks.clearDist,
  });

  // Wire up the showTimeUp ref
  useEffect(() => {
    showTimeUpRef.current = gameState.showTimeUp;
  }, [gameState.showTimeUp]);

  const resetQuestionUI = useCallback(() => {
    setAnswerStates([null, null, null, null]);
    setFeedbackVisible(false);
    setFeedbackCorrect(false);
    setFeedbackIcon('');
    setFeedbackMsg('');
  }, []);

  const loadQuestion = useCallback(() => {
    resetQuestionUI();
    timer.stop();
    timer.hide();
    const lvl = gameState.currentLevelRef.current;
    const { theme } = LEVEL_META[lvl];
    if (gameState.isTimed()) {
      timer.start();
    }
    distHooks.rollChaos(lvl, theme, qTextRef, ansZoneRef);
  }, [resetQuestionUI, timer, gameState, distHooks]);

  // Track screen changes to trigger loadQuestion on entering game screen
  const prevScreenRef = useRef(null);
  const prevQRef = useRef(-1);

  useEffect(() => {
    if (gameState.screen === SCREENS.GAME && prevScreenRef.current !== SCREENS.GAME) {
      prevQRef.current = gameState.currentQ;
      loadQuestion();
    }
    prevScreenRef.current = gameState.screen;
  }, [gameState.screen]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (gameState.screen === SCREENS.GAME && prevQRef.current !== gameState.currentQ && prevQRef.current !== -1) {
      prevQRef.current = gameState.currentQ;
      loadQuestion();
    }
  }, [gameState.currentQ]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAnswer = useCallback((idx) => {
    const correct = gameState.handleAnswer(idx);
    timer.stop();
    const q = gameState.getCurrentQuestion();
    const n = q?.a?.length || 3;
    const newStates = new Array(n).fill(null);
    if (q) {
      newStates[q.c] = 'correct';
      if (!correct) newStates[idx] = 'wrong';
    }
    setAnswerStates(newStates);
    setFeedbackVisible(true);
    setFeedbackCorrect(correct);
    setFeedbackIcon(correct ? '✓' : '✗');
    setFeedbackMsg(q?.f || (correct ? 'Nice one!' : 'Better luck next time!'));
    const reduced = typeof window !== 'undefined' && window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (correct) {
      if (!reduced) fireConfetti(40, 1500);
    } else if (!reduced && gameState.currentLevelRef.current >= 1) {
      distHooks.spawnFullScreenCrack();
    }
  }, [gameState, timer, fireConfetti, distHooks]);

  const handleNext = useCallback(() => {
    const result = gameState.nextQuestion();
    if (result === 'level_complete') {
      timer.stop();
      const lvlScore = gameState.showLevelComplete();
      setCurrentLevelScore(lvlScore);
    }
    // else currentQ increments and the useEffect fires loadQuestion
  }, [gameState, timer]);

  const handleAfterLevel = useCallback(() => {
    const result = gameState.afterLevel();
    if (result === 'final') {
      timer.stop();
      stopMusic();
      saveScore(gameState.scoreRef.current);
      gameState.showFinal();
    }
  }, [gameState, timer, stopMusic, saveScore]);

  const handleRestart = useCallback(() => {
    timer.stop();
    gameState.restartGame();
    resetQuestionUI();
    prevScreenRef.current = null;
    prevQRef.current = -1;
  }, [gameState, timer, resetQuestionUI]);

  handleRestartRef.current = handleRestart;

  const handlePopupNo = useCallback(() => {
    gameState.popupNo();
    const reduced = typeof window !== 'undefined' && window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const lvl = gameState.currentLevelRef.current;
    const theme = LEVEL_META[lvl]?.theme || 'arcade';
    distHooks.spawnWave(6, theme);
    distHooks.spawnFullScreenCrack();
    setTimeout(() => distHooks.spawnFullScreenCrack(), 800);
    setTimeout(() => distHooks.doScreenGlitch(), 400);
  }, [gameState, distHooks]);

  const handleStartGame = useCallback((startLevel = 0) => {
    initAudio();
    gameState.startGame(startLevel | 0);
    resetQuestionUI();
    prevScreenRef.current = null;
    prevQRef.current = -1;
  }, [initAudio, gameState, resetQuestionUI]);

  // Init audio on first click anywhere
  useEffect(() => {
    const onFirstClick = () => initAudio();
    document.addEventListener('click', onFirstClick, { once: true });
    return () => document.removeEventListener('click', onFirstClick);
  }, [initAudio]);

  const currentQ = gameState.getCurrentQuestion();
  const { screen } = gameState;

  return (
    <>
      {/* Fixed overlays */}
      <div id="crack-overlay" ref={crackOverlayRef} />
      <button
        id="mute-btn"
        className={`mute-btn${muted ? ' muted' : ''}`}
        onClick={toggleMute}
        title="Toggle Music"
      >
        {muted ? '♪̸' : '♪'}
      </button>
      <div id="crt-overlay" />
      <div id="crt-flicker" />
      <div id="level-bg-fx" />
      <ConfettiCanvas ref={canvasRef} />
      <div id="distraction-layer" ref={distractionLayerRef} />

      {/* Screens — only render active screen */}
      {screen === SCREENS.INTRO && (
        <IntroScreen onStart={handleStartGame} marqueeRef={marqueeRef} friendScore={friendScore} />
      )}
      {screen === SCREENS.LEVEL && (
        <LevelIntro
          currentLevel={gameState.currentLevel}
          onBeginLevel={gameState.beginLevel}
          marqueeRef={marqueeRef}
        />
      )}
      {screen === SCREENS.GAME && (
        <GameScreen
          ref={gameScreenRef}
          currentLevel={gameState.currentLevel}
          currentQ={gameState.currentQ}
          score={gameState.score}
          question={currentQ}
          answerStates={answerStates}
          answered={gameState.answered}
          timerSeconds={timer.seconds}
          timerActive={timer.active}
          timerWarning={timer.warning}
          feedbackVisible={feedbackVisible}
          feedbackCorrect={feedbackCorrect}
          feedbackIcon={feedbackIcon}
          feedbackMsg={feedbackMsg}
          onAnswer={handleAnswer}
          onNext={handleNext}
          marqueeRef={marqueeRef}
          qTextRef={qTextRef}
          ansZoneRef={ansZoneRef}
        />
      )}
      {screen === SCREENS.COMPLETE && (
        <LevelComplete
          currentLevel={gameState.currentLevel}
          levelScore={currentLevelScore}
          onAfterLevel={handleAfterLevel}
        />
      )}
      {screen === SCREENS.FINAL && (
        <FinalScreen
          score={gameState.score}
          levelScores={gameState.levelScores}
          leaderboardScores={leaderboardScores}
          currentRunScore={gameState.score}
          onRestart={handleRestart}
          startLevel={gameState.startLevelRef.current}
        />
      )}

      {/* Popups */}
      <TimeUpPopup
        visible={gameState.timeUpVisible}
        onYes={gameState.popupYes}
        onNo={handlePopupNo}
      />
      <TooBadPopup visible={gameState.tooBadVisible} />
    </>
  );
}
