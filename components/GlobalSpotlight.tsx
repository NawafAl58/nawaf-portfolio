"use client";

import { useEffect, useRef } from "react";

export default function GlobalSpotlight() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    function updatePointer(event: MouseEvent) {
      if (motionPreference.matches) return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        layerRef.current?.style.setProperty("--spotlight-x", `${x}px`);
        layerRef.current?.style.setProperty("--spotlight-y", `${y}px`);
        frame = 0;
      });
    }

    window.addEventListener("mousemove", updatePointer, { passive: true });

    return () => {
      window.removeEventListener("mousemove", updatePointer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="global-spotlight pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden"
    >
      <div className="global-spotlight__dots absolute inset-0" />
      <div className="global-spotlight__glow absolute" />
    </div>
  );
}
