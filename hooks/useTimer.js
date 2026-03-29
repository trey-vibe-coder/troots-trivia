'use client';
import { useState, useRef, useCallback, useEffect } from 'react';

export function useTimer(onExpire) {
  const [seconds, setSeconds] = useState(15);
  const [active, setActive] = useState(false);
  const [warning, setWarning] = useState(false);
  const intervalRef = useRef(null);
  const onExpireRef = useRef(onExpire);

  useEffect(() => { onExpireRef.current = onExpire; }, [onExpire]);

  const stop = useCallback(() => {
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
    setActive(false);
    setWarning(false);
  }, []);

  const hide = useCallback(() => {
    stop();
    setActive(false);
  }, [stop]);

  const start = useCallback(() => {
    stop();
    setSeconds(15);
    setWarning(false);
    setActive(true);
    let s = 15;
    intervalRef.current = setInterval(() => {
      s--;
      setSeconds(s < 0 ? 0 : s);
      if (s <= 4) setWarning(true);
      if (s <= 0) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        onExpireRef.current();
      }
    }, 1000);
  }, [stop]);

  useEffect(() => () => stop(), [stop]);

  return { seconds, active, warning, start, stop, hide };
}
