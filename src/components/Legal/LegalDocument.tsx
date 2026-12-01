import React, { useEffect, useRef, useState } from "react";

interface TocItem {
  id: string;
  title: string;
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const LegalDocument: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;

    const sections = Array.from(body.querySelectorAll<HTMLElement>(".legal-section"));
    const items = sections.map((section) => {
      const title = section.querySelector("h2")?.textContent?.trim() ?? "";
      if (!section.id) section.id = slug(title);
      return { id: section.id, title };
    });
    setToc(items);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, []);

  return (
    <div className="ed lgl">
      <div className="lgl-grid">
        <nav className="lgl-toc" aria-label="On this page">
          <p className="t-label ed-muted lgl-toc-label">On this page</p>
          <ol className="lgl-toc-list">
            {toc.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`lgl-toc-link${item.id === active ? " is-active" : ""}`}
                  aria-current={item.id === active ? "true" : undefined}
                >
                  <span className="t-label">{String(i + 1).padStart(2, "0")}</span>
                  <span>{item.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="lgl-body" ref={bodyRef}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default LegalDocument;
