import { useEffect, useState } from "react";
import { fetchArts } from "../api/fetch-art";
import { IArtsProps } from "../type";

export function useArts() {
  const [arts, setArts] = useState<IArtsProps>();
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const abortController = new AbortController();
    fetchArts(abortController.signal, page).then((data) => {
      if (!data) return;

      setArts(() => {
        return { ...data };
      });
      setLoading(false);
    });

    return () => abortController.abort();
  }, [page]);

  return { arts, setPage, loading, page, setLoading };
}
