// Movimento do site: liga/pausa o que se mexe. Quem tem sensibilidade (vista cansada, astigmatismo,
// ceratocone) pode pausar tudo; "reduzir movimento" do sistema também pausa por padrão.
export const MOTION_KEY = "ftl-movimento";
export const MOTION_EVENT = "ftl-movimento";

export function isStill(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("still");
}

export function readStored(): "on" | "still" | null {
  try {
    const v = localStorage.getItem(MOTION_KEY);
    return v === "on" || v === "still" ? v : null;
  } catch {
    return null;
  }
}

export function setStill(still: boolean, remember = true): void {
  document.documentElement.classList.toggle("still", still);
  if (remember) {
    try { localStorage.setItem(MOTION_KEY, still ? "still" : "on"); } catch { /* sem armazenamento */ }
  }
  window.dispatchEvent(new Event(MOTION_EVENT));
}

// Escolha salva vence; sem escolha, vale a preferência do sistema.
export function applyInitialMotion(): void {
  const stored = readStored();
  const system = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setStill(stored ? stored === "still" : system, false);
}
