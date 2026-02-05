import { useState, useEffect, useCallback } from "react";

export enum DataLoadState {
  Loading = "loading",
  Error = "error",
  Empty = "empty",
  Success = "success",
}

interface UseDataLoaderProps<T, Args extends any[] = any[]> {
  fetcher: (...args: Args) => Promise<T[]>; // fetcher теперь принимает аргументы
  autoLoad?: boolean; // грузить сразу при монтировании
  autoLoadArgs?: Args; // аргументы для авто-загрузки
}

export function useDataLoader<T, Args extends any[] = any[]>({
  fetcher,
  autoLoad = true,
  autoLoadArgs,
}: UseDataLoaderProps<T, Args>) {
  const [data, setData] = useState<T[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  const loadData = useCallback(
    async (...args: Args) => {
      if (isLoading) return;
      setIsLoading(true);
      try {
        const result = await fetcher(...args);
        setData(result);
        setError(false);
      } catch (err) {
        console.error("Ошибка загрузки данных:", err);
        setData(null);
        setError(true);
      } finally {
        setIsLoading(false);
      }
    },
    [fetcher, isLoading],
  );

  let dataLoadState: DataLoadState;
  if (error) dataLoadState = DataLoadState.Error;
  else if (isLoading || data === null) dataLoadState = DataLoadState.Loading;
  else if (data.length === 0) dataLoadState = DataLoadState.Empty;
  else dataLoadState = DataLoadState.Success;

  return { data, dataLoadState, refresh: loadData };
}
