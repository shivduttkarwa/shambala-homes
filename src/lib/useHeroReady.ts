import { useEffect, useState } from "react";

export function useHeroReady(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (document.body.classList.contains("content-loaded")) {
      // A short wait lets the hidden state paint first, so the entrance still transitions.
      const id = window.setTimeout(() => setReady(true), 40);
      return () => window.clearTimeout(id);
    }

    const onOpen = () => setReady(true);
    window.addEventListener("curtainOpened", onOpen);
    return () => window.removeEventListener("curtainOpened", onOpen);
  }, []);

  return ready;
}
