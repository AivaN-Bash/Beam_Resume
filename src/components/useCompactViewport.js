import { useEffect, useState } from "react";

const COMPACT_QUERY = "(max-width: 800px)";

/** Tracks whether the viewport is in the mobile/compact breakpoint without extra mount renders. */
export default function useCompactViewport() {
  const [compact, setCompact] = useState(
    () => typeof window !== "undefined" && window.matchMedia(COMPACT_QUERY).matches,
  );

  useEffect(() => {
    const query = window.matchMedia(COMPACT_QUERY);
    const update = (event) => setCompact(event.matches);
    setCompact(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return compact;
}
