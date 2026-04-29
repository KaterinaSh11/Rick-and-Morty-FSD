import { useState, useEffect, useRef, useCallback } from "react";

type ApiResponse<T> = {
  info: {
    next: string | null;
  };
  results: T[];
};

type UseInfiniteScrollProps = {
  url: string;
};

export const useInfiniteScroll = <T extends { id: number }>({
  url,
}: UseInfiniteScrollProps) => {
  const [items, setItems] = useState<T[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const observer = useRef<IntersectionObserver | null>(null);
  const loadingRef = useRef(false);

  const fetchData = async (pageNumber: number) => {
    if (loadingRef.current || !hasMore) return;

    loadingRef.current = true;
    setLoading(true);

    try {
      const res = await fetch(`${url}?page=${pageNumber}`);
      const data: ApiResponse<T> = await res.json();

      setItems((prev) => [...prev, ...data.results]);
      setHasMore(data.info.next !== null);
      setPage(pageNumber + 1);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  };

  useEffect(() => {
    setItems([]);
    setHasMore(true);
    setPage(1);

    fetchData(1);
  }, [url]);

  const lastElementRef = useCallback(
    (node: HTMLElement | null) => {
      if (loadingRef.current) return;

      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        const entry = entries[0];

        if (entry?.isIntersecting && hasMore) {
          fetchData(page);
        }
      });

      if (node) observer.current.observe(node);
    },
    [page, hasMore]
  );

  return {
    items,
    loading,
    lastElementRef,
  };
};
