'use client';
import { useState, useCallback } from 'react';

const LS_KEY = 'troot_hs';

function getHS() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; } catch { return []; }
}

export function useLeaderboard() {
  const [scores, setScores] = useState([]);

  const loadScores = useCallback(() => {
    setScores(getHS());
  }, []);

  const saveScore = useCallback((sc) => {
    const s = getHS();
    s.push({ score: sc, date: new Date().toLocaleDateString() });
    s.sort((a, b) => b.score - a.score);
    if (s.length > 10) s.length = 10;
    localStorage.setItem(LS_KEY, JSON.stringify(s));
    setScores([...s]);
    return s;
  }, []);

  const getTopScore = useCallback(() => {
    const s = getHS();
    return s.length > 0 ? s[0].score : null;
  }, []);

  return { scores, loadScores, saveScore, getTopScore };
}
