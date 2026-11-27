import { useCallback, useEffect, useState } from "react";

const TOAST_DURATION_MS = 2400;

export function useToast() {
  const [toast, setToast] = useState<{ message: string } | null>(null);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(null), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => setToast({ message }), []);

  return { toastMessage: toast?.message ?? null, showToast };
}
