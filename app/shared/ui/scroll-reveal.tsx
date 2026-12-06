import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import styles from "./scroll-reveal.module.css";

export function ScrollReveal({ children, className }: { children: ReactNode; className?: string }) {
  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = element.current;
    if (!node || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.classList.add(styles.revealed);
      observer.disconnect();
    }, { threshold: .1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={element} className={className}>{children}</div>;
}
