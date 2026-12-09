"use client";

import { useEffect } from "react";

// Rede de segurança da animação do fecho (as duas metades que vêm cada uma de um lado).
// O normal é a rolagem conduzir o movimento (CSS, animation-timeline). Se o navegador não ler a faixa da animação,
// as metades podiam ficar paradas no meio do caminho, com o texto cortado. Aqui, quando a seção já está nos 15%
// de cima da janela, ela é marcada com data-no-lugar e o CSS põe as metades no lugar, sem depender da rolagem.
// Com o movimento funcionando o efeito é invisível: nesse ponto a animação já terminou. Ao subir, a marca sai.
export function FechoGuarda({ alvo }: { alvo: string }) {
  useEffect(() => {
    const el = document.getElementById(alvo);
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => el.toggleAttribute("data-no-lugar", e.isIntersecting),
      { rootMargin: "0px 0px -85% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeAttribute("data-no-lugar");
    };
  }, [alvo]);
  return null;
}
