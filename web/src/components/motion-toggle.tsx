"use client";

import { useEffect, useState } from "react";
import { applyInitialMotion, isStill, MOTION_EVENT, setStill } from "@/lib/motion";

// Botão fixo "Movimento: ligado/pausado". Também aplica a escolha salva ao carregar.
export function MotionToggle() {
  const [still, setLocal] = useState(false);

  useEffect(() => {
    applyInitialMotion();
    const sync = () => setLocal(isStill());
    sync();
    window.addEventListener(MOTION_EVENT, sync);
    return () => window.removeEventListener(MOTION_EVENT, sync);
  }, []);

  return (
    <button
      type="button"
      className="motion"
      aria-pressed={still}
      onClick={() => setStill(!still)}
      title="Pausa as animações do site"
    >
      <span aria-hidden="true">{still ? "▶" : "❚❚"}</span>
      <span className="motion-txt">Movimento: {still ? "pausado" : "ligado"}</span>
    </button>
  );
}
