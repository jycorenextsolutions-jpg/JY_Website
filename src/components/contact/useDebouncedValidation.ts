"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { validateField, type ContactField } from "@/lib/contact-schema";

export type FieldErrors = Partial<Record<ContactField, string>>;

/**
 * Validates individual fields `delay` ms after the user stops typing.
 * Only validation is debounced — form submission is never debounced.
 */
export function useDebouncedValidation(delay = 400) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const timers = useRef<Partial<Record<ContactField, ReturnType<typeof setTimeout>>>>({});

  const setFieldError = useCallback((field: ContactField, message: string | undefined) => {
    setErrors((prev) => (prev[field] === message ? prev : { ...prev, [field]: message }));
  }, []);

  const schedule = useCallback(
    (field: ContactField, value: string) => {
      clearTimeout(timers.current[field]);
      timers.current[field] = setTimeout(() => {
        setFieldError(field, validateField(field, value));
      }, delay);
    },
    [delay, setFieldError],
  );

  const cancelAll = useCallback(() => {
    Object.values(timers.current).forEach(clearTimeout);
    timers.current = {};
  }, []);

  useEffect(() => cancelAll, [cancelAll]);

  return { errors, setErrors, schedule, cancelAll };
}
