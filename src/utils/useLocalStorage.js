import { useState, useCallback } from "react";

export const useLocalStorage = (key, initial) => {
  const [val, setVal] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : initial;
    } catch {
      return initial;
    }
  });

  const set = useCallback(
    (v) => {
      const next = typeof v === "function" ? v(val) : v;
      setVal(next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {}
    },
    [key, val]
  );

  return [val, set];
};