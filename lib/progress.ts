"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "agentic-course-read-v1";
const PROGRESS_EVENT = "agentic-progress-changed";

const LEGACY_ID_MAP: Record<string, string> = {
  "01-modul-1-grunnlaget/05-fire-modenhetsnivaer":
    "01-modul-1-grunnlaget/07-veikartet-videre",
  "02-modul-2-proof-agent/04-lab-uke-1-og-2-forste-skript":
    "02-modul-2-proof-agent/01-lab-3-forste-skript",
  "02-modul-2-proof-agent/03-proof-agent-under-panseret":
    "02-modul-2-proof-agent/02-proof-agent-under-panseret",
  "02-modul-2-proof-agent/05-lab-uke-3-og-4-proof-verify":
    "02-modul-2-proof-agent/03-lab-4-proof-verify",
  "02-modul-2-proof-agent/06-fra-lab-til-automatikk":
    "02-modul-2-proof-agent/04-sett-opp-i-demo-app",
  "03-modul-3-data-forge/02-lab-3-project-init-og-manifest":
    "03-modul-3-data-forge/02-lab-5-project-init-og-manifest",
  "03-modul-3-data-forge/03-lab-4-faseinndelt-feature-slice":
    "03-modul-3-data-forge/03-lab-6-faseinndelt-feature-slice",
  "03-modul-3-data-forge/05-veien-videre":
    "03-modul-3-data-forge/05-kodekvalitet-med-prettier",
  "03-modul-3-data-forge/06-fra-lab-til-automatikk":
    "03-modul-3-data-forge/06-selvgaende-byggeflyt",
  "04-modul-4-samspill/01-lab-5-tilstandsfil-og-samspill":
    "04-modul-4-orkestrering/01-lab-7-tilstandsfil",
  "04-modul-4-samspill/02-lab-6-ci-og-flytte-til-egne-prosjekter":
    "04-modul-4-orkestrering/02-lab-8-github-actions",
  "04-modul-4-samspill/03-lab-7-regler-og-hooks":
    "04-modul-4-orkestrering/03-lab-9-regler-og-hooks",
  "05-modul-5-eierskap/02-lab-8-kodekart-og-overtakelse":
    "05-modul-5-eierskap/02-lab-10-kodekart-og-overtakelse",
};

function readStoredIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(
        parsed
          .filter((v): v is string => typeof v === "string")
          .map((id) => LEGACY_ID_MAP[id] ?? id)
      )
    );
  } catch {
    return [];
  }
}

function writeStoredIds(ids: string[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event(PROGRESS_EVENT));
}

export function useCourseProgress() {
  const [readIds, setReadIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const sync = () => {
      setReadIds(readStoredIds());
      setHydrated(true);
    };

    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isRead = useCallback((id: string) => readIds.includes(id), [readIds]);

  const toggleRead = useCallback((id: string) => {
    const current = readStoredIds();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeStoredIds(next);
  }, []);

  const markRead = useCallback((id: string) => {
    const current = readStoredIds();
    if (!current.includes(id)) {
      writeStoredIds([...current, id]);
    }
  }, []);

  const resetProgress = useCallback(() => {
    writeStoredIds([]);
  }, []);

  return {
    readIds,
    hydrated,
    isRead,
    toggleRead,
    markRead,
    resetProgress,
  };
}
