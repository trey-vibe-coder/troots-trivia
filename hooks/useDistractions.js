'use client';
import { useRef, useCallback } from 'react';
import { getLevelTexts } from '@/data/distractionTexts';
import { getEmojiPool } from '@/data/emojis';

const ANIMS = ['driftLR','driftRL','dropDown','crazyBounce','zigzagDown','wobblePlace','spiralIn'];

export function useDistractions(distractionLayerRef, crackOverlayRef, gameScreenRef, marqueeRef) {
  const timersRef = useRef([]);

  const clearDist = useCallback(() => {
    if (distractionLayerRef.current) distractionLayerRef.current.innerHTML = '';
    if (crackOverlayRef.current) crackOverlayRef.current.innerHTML = '';
    timersRef.current.forEach(t => clearTimeout(t));
    timersRef.current = [];
    document.body.style.filter = '';
    document.body.style.cursor = '';
    document.body.style.boxShadow = '';
  }, [distractionLayerRef, crackOverlayRef]);

  const addTimer = useCallback((fn, delay) => {
    const t = setTimeout(fn, delay);
    timersRef.current.push(t);
    return t;
  }, []);

  const spawnEmoji = useCallback((theme) => {
    const layer = distractionLayerRef.current; if (!layer) return;
    const pool = getEmojiPool(theme);
    const el = document.createElement('div'); el.className = 'distraction-item';
    el.textContent = pool[Math.floor(Math.random() * pool.length)];
    const anim = ANIMS[Math.floor(Math.random() * ANIMS.length)];
    const dur = 2.5 + Math.random() * 6;
    switch (anim) {
      case 'driftLR': el.style.top = (5 + Math.random() * 85) + 'vh'; el.style.left = '-80px'; break;
      case 'driftRL': el.style.top = (5 + Math.random() * 85) + 'vh'; el.style.right = '-80px'; break;
      case 'dropDown': el.style.left = (5 + Math.random() * 85) + 'vw'; el.style.top = '-80px'; break;
      default: el.style.left = (8 + Math.random() * 80) + 'vw'; el.style.top = (8 + Math.random() * 80) + 'vh'; break;
    }
    el.style.animationName = anim;
    el.style.animationDuration = dur + 's';
    el.style.animationTimingFunction = 'linear';
    el.style.animationFillMode = 'forwards';
    el.style.fontSize = (1.5 + Math.random() * 2.5) + 'rem';
    layer.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.remove(); }, dur * 1000 + 300);
  }, [distractionLayerRef]);

  const spawnText = useCallback((theme) => {
    const layer = distractionLayerRef.current; if (!layer) return;
    const el = document.createElement('div'); el.className = 'distraction-text';
    const texts = getLevelTexts(theme);
    el.textContent = texts[Math.floor(Math.random() * texts.length)];
    el.style.top = (5 + Math.random() * 85) + 'vh';
    el.style.left = '0';
    const dur = 4 + Math.random() * 8;
    el.style.animation = `textScroll ${dur}s linear forwards, colorCycle ${1 + Math.random() * 3}s linear infinite`;
    layer.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.remove(); }, dur * 1000 + 300);
  }, [distractionLayerRef]);

  const spawnColorFlash = useCallback(() => {
    const layer = distractionLayerRef.current; if (!layer) return;
    const el = document.createElement('div');
    el.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:55;transition:opacity .5s;opacity:1;';
    const f = ['rgba(255,0,255,0.08)','rgba(0,255,255,0.08)','rgba(255,34,34,0.06)','rgba(51,255,51,0.06)','rgba(218,165,32,0.08)'];
    el.style.background = f[Math.floor(Math.random() * f.length)];
    layer.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; }, 200);
    setTimeout(() => { if (el.parentNode) el.remove(); }, 800);
  }, [distractionLayerRef]);

  const hijackMarquee = useCallback(() => {
    const m = marqueeRef?.current; if (!m) return;
    const orig = m.textContent;
    const msgs = ['PICK A! PICK A! PICK A!','WRONG WRONG WRONG WRONG','TROOT WUZ HERE TROOT WUZ HERE','IM IN YOUR WALLS IM IN YOUR WALLS','SKILL ISSUE SKILL ISSUE SKILL ISSUE','HURRY UP HURRY UP HURRY UP'];
    m.textContent = msgs[Math.floor(Math.random() * msgs.length)];
    m.style.color = 'var(--red)';
    setTimeout(() => { m.textContent = orig; m.style.color = ''; }, 2000 + Math.random() * 2500);
  }, [marqueeRef]);

  const doScreenInvert = useCallback(() => {
    document.body.style.filter = 'invert(1) hue-rotate(180deg)';
    setTimeout(() => { document.body.style.filter = ''; }, 250 + Math.random() * 350);
  }, []);

  const doScreenGlitch = useCallback(() => {
    const el = gameScreenRef?.current; if (!el) return;
    el.style.transform = `translate(${(Math.random() - 0.5) * 10}px,${(Math.random() - 0.5) * 6}px) skew(${(Math.random() - 0.5) * 3}deg)`;
    setTimeout(() => { el.style.transform = ''; }, 200);
  }, [gameScreenRef]);

  const doCursorMess = useCallback(() => {
    const c = ['wait','not-allowed','help','grab','zoom-in','cell','move','progress'];
    document.body.style.cursor = c[Math.floor(Math.random() * c.length)];
    setTimeout(() => { document.body.style.cursor = ''; }, 2500);
  }, []);

  const doScreenShake = useCallback(() => {
    const el = gameScreenRef?.current; if (!el) return;
    el.classList.add('screen-shake');
    setTimeout(() => el.classList.remove('screen-shake'), 500);
  }, [gameScreenRef]);

  const doHueShift = useCallback(() => {
    document.body.style.filter = `hue-rotate(${Math.floor(Math.random() * 360)}deg)`;
    setTimeout(() => { document.body.style.filter = ''; }, 800);
  }, []);

  const doTextSizeFlicker = useCallback((qTextRef) => {
    const q = qTextRef?.current; if (!q) return;
    const o = q.style.fontSize;
    q.style.fontSize = Math.random() < 0.5 ? '0.8rem' : '2.2rem';
    q.style.transition = 'font-size 0.1s';
    setTimeout(() => { q.style.fontSize = o || ''; q.style.transition = ''; }, 500);
  }, []);

  const doAnswerShuffle = useCallback((ansZoneRef) => {
    const z = ansZoneRef?.current; if (!z) return;
    z.style.transform = 'scaleY(-1)';
    setTimeout(() => { z.style.transform = ''; }, 400);
  }, []);

  const spawn3DBugs = useCallback((count) => {
    const layer = distractionLayerRef.current; if (!layer) return;
    const bugs = ['🕷️','🪳','🐜','🪲','🦂'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div'); el.className = 'bug-3d';
      el.textContent = bugs[Math.floor(Math.random() * bugs.length)];
      el.style.fontSize = (2 + Math.random() * 3) + 'rem';
      const edge = Math.floor(Math.random() * 4);
      if (edge === 0) { el.style.left = (Math.random() * 100) + 'vw'; el.style.top = '-5vh'; }
      else if (edge === 1) { el.style.left = '105vw'; el.style.top = (Math.random() * 100) + 'vh'; }
      else if (edge === 2) { el.style.left = (Math.random() * 100) + 'vw'; el.style.top = '105vh'; }
      else { el.style.left = '-5vw'; el.style.top = (Math.random() * 100) + 'vh'; }
      const dur = 3 + Math.random() * 5;
      el.style.animation = ['bugCrawlDiag','bugCrawlZigzag','bugCrawlCircle'][Math.floor(Math.random() * 3)] + ` ${dur}s linear forwards`;
      layer.appendChild(el);
      timersRef.current.push(setTimeout(() => { if (el.parentNode) el.remove(); }, dur * 1000 + 300));
    }
  }, [distractionLayerRef]);

  const spawnFullScreenCrack = useCallback(() => {
    const overlay = crackOverlayRef.current; if (!overlay) return;
    const crack = document.createElement('div'); crack.className = 'viewport-crack';
    const cx = 10 + Math.random() * 80, cy = 10 + Math.random() * 80;
    let paths = '';
    for (let i = 0; i < 6 + Math.floor(Math.random() * 8); i++) {
      let ex = Math.random() * 100, ey = Math.random() * 100;
      if (Math.random() < 0.3) ex = Math.random() < 0.5 ? 0 : 100;
      if (Math.random() < 0.3) ey = Math.random() < 0.5 ? 0 : 100;
      let path = `M${cx},${cy}`;
      for (let s = 0; s < 2 + Math.floor(Math.random() * 3); s++) {
        const p = (s + 1) / 3;
        path += ` L${cx + (ex - cx) * p + (Math.random() - 0.5) * 15},${cy + (ey - cy) * p + (Math.random() - 0.5) * 15}`;
      }
      paths += path + ' ';
    }
    for (let i = 0; i < 4; i++) {
      const fx = cx + (Math.random() - 0.5) * 18, fy = cy + (Math.random() - 0.5) * 18, fs = 1 + Math.random() * 3;
      paths += `M${fx},${fy} L${fx + fs},${fy - fs} L${fx + fs * 2},${fy} Z `;
    }
    crack.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${paths}" stroke="rgba(255,255,255,0.55)" stroke-width="0.25" fill="none"/><path d="${paths}" stroke="rgba(0,0,0,0.8)" stroke-width="0.12" fill="none" transform="translate(0.08,0.08)"/></svg>`;
    overlay.appendChild(crack);
    doScreenShake();
    timersRef.current.push(setTimeout(() => { if (crack.parentNode) crack.remove(); }, 5000 + Math.random() * 5000));
  }, [crackOverlayRef, doScreenShake]);

  const spawnGlitchBar = useCallback(() => {
    const layer = distractionLayerRef.current; if (!layer) return;
    const bar = document.createElement('div'); bar.className = 'glitch-bar';
    bar.style.top = (Math.random() * 100) + 'vh';
    bar.style.height = (2 + Math.random() * 20) + 'px';
    layer.appendChild(bar);
    setTimeout(() => { if (bar.parentNode) bar.remove(); }, 500);
  }, [distractionLayerRef]);

  const spawnFakeError = useCallback(() => {
    const layer = distractionLayerRef.current; if (!layer) return;
    const err = document.createElement('div'); err.className = 'fake-error';
    const msgs = ["brain.exe has stopped working","FATAL ERROR: Too many wrong answers","WARNING: IQ levels critically low","System32 deleted successfully","Error 418: I'm a teapot","KERNEL PANIC: trivia overflow","Segmentation fault (core dumped)"];
    err.innerHTML = `<div class="fake-error-title">ERROR</div><div class="fake-error-msg">${msgs[Math.floor(Math.random() * msgs.length)]}</div><div class="fake-error-btn">OK</div>`;
    err.style.left = (10 + Math.random() * 55) + 'vw';
    err.style.top = (10 + Math.random() * 55) + 'vh';
    layer.appendChild(err);
    setTimeout(() => { if (err.parentNode) err.remove(); }, 2000 + Math.random() * 2000);
  }, [distractionLayerRef]);

  const spawnStaticNoise = useCallback(() => {
    const layer = distractionLayerRef.current; if (!layer) return;
    const el = document.createElement('canvas'); el.className = 'static-noise';
    el.width = 200; el.height = 150;
    const ctx = el.getContext('2d'), img = ctx.createImageData(200, 150);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 80;
    }
    ctx.putImageData(img, 0, 0);
    el.style.left = (Math.random() * 80) + 'vw';
    el.style.top = (Math.random() * 80) + 'vh';
    layer.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.remove(); }, 300 + Math.random() * 500);
  }, [distractionLayerRef]);

  const spawnWave = useCallback((count, theme) => {
    for (let i = 0; i < count; i++) {
      timersRef.current.push(setTimeout(() => {
        Math.random() < 0.35 ? spawnEmoji(theme) : spawnText(theme);
      }, i * 250 + Math.random() * 600));
    }
  }, [spawnEmoji, spawnText]);

  const rollChaos = useCallback((levelIdx, theme, qTextRef, ansZoneRef) => {
    const lvl = levelIdx;
    const intensity = 0.25 + lvl * 0.12;

    if (Math.random() < intensity * 0.45)
      addTimer(() => spawnWave(1 + Math.floor(Math.random() * (1 + Math.floor(lvl / 2))), theme), 300 + Math.random() * 1500);
    if (Math.random() < intensity)
      addTimer(() => spawnText(theme), 500 + Math.random() * 2500);
    if (Math.random() < intensity - 0.1)
      addTimer(spawnColorFlash, 800 + Math.random() * 3000);
    if (Math.random() < 0.12 + lvl * 0.04)
      addTimer(doScreenShake, 1000 + Math.random() * 3500);
    if (Math.random() < 0.18 + lvl * 0.06)
      addTimer(hijackMarquee, 400 + Math.random() * 2000);
    if (Math.random() < 0.06 + lvl * 0.04)
      addTimer(doScreenInvert, 1500 + Math.random() * 4000);
    if (Math.random() < 0.08 + lvl * 0.05)
      addTimer(doScreenGlitch, 1000 + Math.random() * 3000);
    if (Math.random() < 0.10 + lvl * 0.03)
      addTimer(doCursorMess, 800 + Math.random() * 2500);
    if (lvl >= 2 && Math.random() < 0.12 + lvl * 0.04)
      addTimer(doHueShift, 1200 + Math.random() * 3000);
    if (lvl >= 1 && Math.random() < 0.10 + lvl * 0.03)
      addTimer(() => doTextSizeFlicker(qTextRef), 2000 + Math.random() * 4000);
    if (lvl >= 3 && Math.random() < 0.10)
      addTimer(() => doAnswerShuffle(ansZoneRef), 1500 + Math.random() * 3000);
    if (lvl >= 1 && Math.random() < 0.15 + lvl * 0.05)
      addTimer(() => spawn3DBugs(2 + lvl), 1500 + Math.random() * 2000);
    if (lvl >= 1 && Math.random() < 0.10 + lvl * 0.08)
      addTimer(spawnFullScreenCrack, 2000 + Math.random() * 3000);
    if (lvl >= 2 && Math.random() < 0.15 + lvl * 0.05)
      for (let i = 0; i < 2 + lvl; i++)
        addTimer(spawnGlitchBar, 500 + i * 300 + Math.random() * 2000);
    if (lvl >= 2 && Math.random() < 0.08 + lvl * 0.04)
      addTimer(spawnFakeError, 1500 + Math.random() * 4000);
    if (lvl >= 3 && Math.random() < 0.12 + lvl * 0.03)
      addTimer(spawnStaticNoise, 800 + Math.random() * 3000);

    if (theme === 'gta' && Math.random() < 0.3) {
      addTimer(() => {
        let c = 0;
        const fl = setInterval(() => {
          document.body.style.boxShadow = c % 2 === 0 ? 'inset 0 0 80px rgba(255,0,0,0.15)' : 'inset 0 0 80px rgba(0,0,255,0.15)';
          c++;
          if (c > 6) { clearInterval(fl); document.body.style.boxShadow = ''; }
        }, 150);
      }, 1000 + Math.random() * 3000);
    }
    if (theme === 'geocities') {
      for (let i = 0; i < 2; i++) addTimer(spawnFakeError, 500 + i * 2000 + Math.random() * 1500);
      for (let i = 0; i < 3; i++) addTimer(spawnGlitchBar, 300 + i * 500 + Math.random() * 1000);
    }
  }, [addTimer, spawnWave, spawnText, spawnColorFlash, doScreenShake, hijackMarquee, doScreenInvert, doScreenGlitch, doCursorMess, doHueShift, doTextSizeFlicker, doAnswerShuffle, spawn3DBugs, spawnFullScreenCrack, spawnGlitchBar, spawnFakeError, spawnStaticNoise]);

  return { clearDist, rollChaos, spawnWave, spawnFullScreenCrack, doScreenInvert, doScreenGlitch };
}
