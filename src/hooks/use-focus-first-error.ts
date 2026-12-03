"use client";

import { useEffect, useRef } from "react";

/**
 * After a submit comes back with errors, put the cursor in the first field
 * that needs fixing. Pass the result's `submittedAt` so it runs once per submit.
 */
export function useFocusFirstError<T extends HTMLElement = HTMLFormElement>(submittedAt?: number) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!submittedAt) return;
    const invalid = ref.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]');
    invalid?.focus();
  }, [submittedAt]);

  return ref;
}
