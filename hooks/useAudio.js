'use client';
import { useRef, useState, useCallback } from 'react';

const LEVEL_MUSIC = {
  arcade: { wave:'square', tempo:180, notes:[
    [262,1],[330,1],[392,1],[523,2],[0,1],[392,1],[330,1],[262,2],[0,1],
    [349,1],[440,1],[523,1],[659,2],[0,1],[523,1],[440,1],[349,2],[0,2]
  ]},
  surf: { wave:'sine', tempo:120, notes:[
    [392,2],[440,1],[523,2],[440,1],[392,2],[0,1],[349,2],[330,1],[294,2],[0,1],
    [330,2],[349,1],[392,2],[440,2],[0,1],[523,2],[440,1],[392,3],[0,2]
  ]},
  gta: { wave:'sawtooth', tempo:140, notes:[
    [131,2],[0,1],[131,1],[165,1],[0,1],[131,2],[0,1],[175,1],[165,2],[0,1],
    [131,2],[0,1],[131,1],[196,2],[175,1],[165,1],[131,2],[0,2]
  ]},
  terraria: { wave:'triangle', tempo:100, notes:[
    [220,3],[0,2],[262,2],[0,3],[196,2],[0,2],[175,3],[0,2],
    [220,2],[262,1],[294,2],[0,3],[262,2],[0,2],[220,3],[0,3]
  ]},
  geocities: { wave:'square', tempo:220, notes:[
    [523,1],[659,1],[784,1],[1047,1],[784,1],[659,1],[523,1],[0,1],
    [587,1],[740,1],[880,1],[1175,1],[880,1],[740,1],[587,1],[0,1],
    [262,2],[330,1],[262,1],[220,1],[196,2],[0,1]
  ]},
};

export function useAudio() {
  const ctxRef = useRef(null);
  const gainRef = useRef(null);
  const loopRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  const currentThemeRef = useRef('arcade');

  const initAudio = useCallback(() => {
    if (ctxRef.current) return;
    ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    gainRef.current = ctxRef.current.createGain();
    gainRef.current.gain.value = 0.08;
    gainRef.current.connect(ctxRef.current.destination);
  }, []);

  const stopMusic = useCallback(() => {
    if (loopRef.current) { loopRef.current.stop(); loopRef.current = null; }
  }, []);

  const playLevelMusic = useCallback((theme) => {
    stopMusic();
    if (mutedRef.current) return;
    initAudio();
    const ctx = ctxRef.current;
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const music = LEVEL_MUSIC[theme];
    if (!music) return;
    let running = true;
    loopRef.current = { stop: () => { running = false; } };
    (async function loop() {
      while (running) {
        for (const [freq, beats] of music.notes) {
          if (!running) return;
          const dur = (60 / music.tempo) * beats;
          if (freq > 0) {
            const osc = ctx.createOscillator();
            const env = ctx.createGain();
            osc.type = music.wave;
            osc.frequency.value = freq;
            env.gain.setValueAtTime(0.08, ctx.currentTime);
            env.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur * 0.9);
            osc.connect(env);
            env.connect(gainRef.current);
            osc.start();
            osc.stop(ctx.currentTime + dur);
          }
          await new Promise(r => setTimeout(r, dur * 1000));
        }
      }
    })();
  }, [stopMusic, initAudio]);

  const toggleMute = useCallback(() => {
    const nowMuted = !mutedRef.current;
    mutedRef.current = nowMuted;
    setMuted(nowMuted);
    if (nowMuted) {
      stopMusic();
    } else {
      playLevelMusic(currentThemeRef.current);
    }
  }, [stopMusic, playLevelMusic]);

  const playTheme = useCallback((theme) => {
    currentThemeRef.current = theme;
    playLevelMusic(theme);
  }, [playLevelMusic]);

  return { muted, initAudio, playTheme, stopMusic, toggleMute };
}
