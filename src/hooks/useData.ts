import ApiClient from "@/services/ApiClient";
import { CanceledError, type AxiosRequestConfig } from "axios";
import { useEffect, useState } from "react";

interface FetchRequest<T> {
  count: number;
  results: T[];
}

const useData = <T>(
  endpoint: string,
  requestConfig?: AxiosRequestConfig,
  deps?: any[],
) => {
  const [data, setGenres] = useState<T[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(
    () => {
      setIsLoading(true);
      const controller = new AbortController();

      ApiClient.get<FetchRequest<T>>(endpoint, {
        signal: controller.signal,
        ...requestConfig,
      })
        .then((res) => {
          setGenres(res.data.results);
        })
        .catch((err) => {
          if (!(err instanceof CanceledError)) setError(err.message);
        })
        .finally(() => {
          if (!controller.signal.aborted) setIsLoading(false);
        });

      return () => controller.abort();
    },
    deps ? deps : [],
  );

  return { data, error, isLoading };
};

export default useData;
