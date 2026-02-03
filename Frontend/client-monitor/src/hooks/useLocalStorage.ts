import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, defaultValue: T = null as any) {
  const [state, setState] = useState<T>(defaultValue);

  useEffect(() => {
    const stored = localStorage.getItem(key);
    if (stored) setState(JSON.parse(stored));
  }, [key]);

  const setLocalStorage = (value: T) => {
    setState(value);
    localStorage.setItem(key, JSON.stringify(value));
  };

  return [state, setLocalStorage] as const;
}
