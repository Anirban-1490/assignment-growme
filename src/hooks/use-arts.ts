import { useEffect, useState } from "react";
import { fetchArts } from "../api/fetch-art";
import { IArtsProps } from "../type";

export function useArts() {
  const [arts, setArts] = useState<IArtsProps>();
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchArts(page).then((data) => {
      if (!data) return;
      setArts(() => {
        return { ...data };
      });
    });
  }, [page]);

  return { arts, setPage };
}
