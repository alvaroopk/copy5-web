"use client";

import { useSyncExternalStore } from "react";
import { ORIGINAL_URL } from "@/lib/constants";

const KEY = "demo_banner_dismissed";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot() {
  return localStorage.getItem(KEY) === "true";
}

function dismiss() {
  localStorage.setItem(KEY, "true");
  listeners.forEach((l) => l());
}

export default function DemoBanner() {
  const dismissed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => true,
  );

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de demostración"
      className="fixed bottom-0 left-0 right-0 z-[100] bg-yellow-400 text-black"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 py-3 text-center text-sm sm:flex-row sm:justify-between sm:text-left">
        <p className="font-medium">
          ⚠️ Esta es una propuesta de rediseño no oficial con fines
          demostrativos.{" "}
          <a
            href={ORIGINAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:opacity-80"
          >
            Visitar la web original
          </a>
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="shrink-0 rounded-md border border-black/30 px-3 py-1 font-semibold transition-colors hover:bg-black/10"
          aria-label="Cerrar aviso de demostración"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
