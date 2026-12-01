"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "rental-blueprint-progress-v1";
const EVENT = "rental-blueprint-progress";

export type Progress = Record<string, number[]>; // chapter slug -> checked checklist indexes

function read(): Progress {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as Progress;
  } catch {
    return {};
  }
}

/** Checklist progress, saved in this browser. */
export function useProgress() {
  const [progress, setProgress] = useState<Progress>({});

  useEffect(() => {
    setProgress(read());
    const sync = () => setProgress(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = useCallback((slug: string, index: number) => {
    const current = read();
    const set = new Set(current[slug] ?? []);
    if (set.has(index)) set.delete(index);
    else set.add(index);
    current[slug] = Array.from(set).sort((a, b) => a - b);
    try {
      localStorage.setItem(KEY, JSON.stringify(current));
    } catch {
      // storage blocked; progress just won't persist
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { progress, toggle };
}
