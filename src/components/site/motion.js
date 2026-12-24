import { useEffect, useState } from "react";

/** One switch for all looping motion. Starts off when the visitor's device asks for less. */
const KEY = "motion";
const listeners = new Set();

const prefersLess = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function read() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved === "on";
  } catch {
    /* storage can be blocked */
  }
  return !prefersLess();
}

let on = read();
document.documentElement.dataset.motion = on ? "on" : "off";

export function toggleMotion() {
  on = !on;
  document.documentElement.dataset.motion = on ? "on" : "off";
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    /* storage can be blocked */
  }
  listeners.forEach((fn) => fn(on));
}

export function useMotion() {
  const [value, setValue] = useState(on);
  useEffect(() => {
    listeners.add(setValue);
    return () => listeners.delete(setValue);
  }, []);
  return value;
}
