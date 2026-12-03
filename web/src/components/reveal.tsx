"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

// Entrada suave ao rolar. Sem JavaScript ou com "reduzir movimento", o conteúdo já aparece.
export function Reveal({
  as: Tag = "div", delay = 0, className = "", children,
}: { as?: ElementType; delay?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // já está visível
    el.dataset.rv = "pending";
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { delete el.dataset.rv; io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
