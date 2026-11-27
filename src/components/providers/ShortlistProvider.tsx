"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface ShortlistContextValue {
  savedIds: string[];
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
  clearAll: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const ShortlistContext = createContext<ShortlistContextValue>({
  savedIds: [],
  toggleSave: () => {},
  isSaved: () => false,
  clearAll: () => {},
  drawerOpen: false,
  setDrawerOpen: () => {},
});

const STORAGE_KEY = "hh_shortlist_ids_v1";

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedIds(parsed.slice(0, 4));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const isSaved = (id: string) => savedIds.includes(id);
  const clearAll = () => setSavedIds([]);

  return (
    <ShortlistContext.Provider
      value={{ savedIds, toggleSave, isSaved, clearAll, drawerOpen, setDrawerOpen }}
    >
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  return useContext(ShortlistContext);
}
