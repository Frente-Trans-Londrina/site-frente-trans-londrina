"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { isStill } from "@/lib/motion";

const COVER_MS = 780; // cinco faixas entram em cascata e cobrem a tela
const LEAVE_MS = 900;
const FAILSAFE_MS = 2200;

// Cortina das cinco faixas da bandeira entre uma página e outra.
// Cobre a tela, troca a rota por baixo e descobre. Com movimento pausado, a navegação é a normal.
export function PageWipe() {
  const pathname = usePathname();
  const router = useRouter();
  const host = useRef<HTMLDivElement>(null);
  const waiting = useRef(false);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const reset = () => {
    const el = host.current;
    if (!el) return;
    el.classList.add("reset");
    el.classList.remove("cover", "leave");
    void el.offsetWidth; // aplica o estado inicial sem animar
    el.classList.remove("reset");
    waiting.current = false;
  };

  // A rota trocou: descobre a tela.
  useEffect(() => {
    const el = host.current;
    if (!el || !waiting.current) return;
    clear();
    el.classList.remove("cover");
    el.classList.add("leave");
    later(reset, LEAVE_MS);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // mesma página ou só âncora
      if (isStill() || waiting.current) return;
      const el = host.current;
      if (!el) return;

      e.preventDefault();
      e.stopPropagation();
      waiting.current = true;
      el.classList.add("cover");
      later(() => router.push(url.pathname + url.search + url.hash), COVER_MS);
      later(reset, FAILSAFE_MS); // se a rota não trocar, não deixa a tela coberta
    };
    document.addEventListener("click", onClick, true);
    return () => { document.removeEventListener("click", onClick, true); clear(); };
  }, [router]);

  return (
    <div className="wipe" ref={host} aria-hidden="true">
      <i /><i /><i /><i /><i />
    </div>
  );
}
