import { useEffect, useState } from "react";

export function useSessionStorage<T>(
  key: string,
  defaultValue: T = null as any,
) {
  const [state, setState] = useState<T>(defaultValue);

  useEffect(() => {
    const stored = sessionStorage.getItem(key);
    if (stored) setState(JSON.parse(stored));
  }, [key]);

  const setSessionStorage = (value: T) => {
    setState(value);
    sessionStorage.setItem(key, JSON.stringify(value));
  };

  return [state, setSessionStorage] as const;
}
