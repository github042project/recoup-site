"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  makeId,
  nextOccurrence,
  todayISO,
  type Subscription,
} from "@/lib/subscriptions";

const STORAGE_KEY = "recoup:subscriptions";
const EMPTY: Subscription[] = [];

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function parseAndRoll(raw: string | null): Subscription[] {
  if (!raw) return EMPTY;
  try {
    const parsed = JSON.parse(raw) as Subscription[];
    // roll any past-due active subscriptions forward to their next occurrence
    return parsed.map((sub) =>
      sub.status === "active"
        ? { ...sub, nextRenewal: nextOccurrence(sub.nextRenewal, sub.cadence) }
        : sub,
    );
  } catch {
    return EMPTY;
  }
}

// cache the parsed snapshot so repeated getSnapshot() calls return a
// referentially stable value when the underlying storage hasn't changed —
// useSyncExternalStore requires this to avoid re-rendering on every call.
let cachedRaw: string | null = null;
let cachedSnapshot: Subscription[] = EMPTY;

function getSnapshot(): Subscription[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSnapshot = parseAndRoll(raw);
  }
  return cachedSnapshot;
}

function getServerSnapshot(): Subscription[] {
  return EMPTY;
}

function writeStorage(subs: Subscription[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(subs));
  emitChange();
}

export function useSubscriptions() {
  const subscriptions = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addSubscription = useCallback(
    (input: Omit<Subscription, "id" | "status">) => {
      const sub: Subscription = { ...input, id: makeId(), status: "active" };
      writeStorage([...getSnapshot(), sub]);
    },
    [],
  );

  const updateSubscription = useCallback(
    (id: string, patch: Partial<Omit<Subscription, "id">>) => {
      writeStorage(
        getSnapshot().map((sub) => (sub.id === id ? { ...sub, ...patch } : sub)),
      );
    },
    [],
  );

  const cancelSubscription = useCallback((id: string) => {
    writeStorage(
      getSnapshot().map((sub) =>
        sub.id === id
          ? { ...sub, status: "canceled" as const, canceledAt: todayISO() }
          : sub,
      ),
    );
  }, []);

  const deleteSubscription = useCallback((id: string) => {
    writeStorage(getSnapshot().filter((sub) => sub.id !== id));
  }, []);

  return {
    subscriptions,
    addSubscription,
    updateSubscription,
    cancelSubscription,
    deleteSubscription,
  };
}
