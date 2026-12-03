"use client";

import { useSyncExternalStore } from "react";

export type LocalDate = { month: number; date: number };

// The visitor's own calendar date, rechecked every half minute so doors unlock at their midnight.
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}
function getSnapshot() {
  const now = new Date();
  return now.getMonth() * 100 + now.getDate();
}
const getServerSnapshot = () => 0;

/** Null while rendering on the server, before the visitor's date is known. */
export function useLocalDate(): LocalDate | null {
  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return value ? { month: Math.floor(value / 100), date: value % 100 } : null;
}
