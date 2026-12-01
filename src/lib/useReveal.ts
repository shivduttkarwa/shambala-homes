import { useEffect, type RefObject } from "react";

export function useReveal(
  rootRef: RefObject<HTMLElement | null>,
  selector = "[data-rv]",
): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootRef, selector]);
}
