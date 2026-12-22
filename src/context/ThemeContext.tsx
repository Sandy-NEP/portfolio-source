'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_THEME_MODE, DEFAULT_THEME_PRESET, THEME_PRESETS } from '@/data/themes';
import type { ThemeColorSet, ThemeMode, ThemePresetId } from '@/types/portfolio';

const MODE_STORAGE_KEY = 'portfolio-theme-mode';
const PRESET_STORAGE_KEY = 'portfolio-theme-preset';

interface ThemeContextValue {
  mode: ThemeMode;
  preset: ThemePresetId;
  colors: ThemeColorSet;
  isLight: boolean;
  mounted: boolean;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setPreset: (preset: ThemePresetId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function isThemeMode(value: string | null): value is ThemeMode {
  return value === 'dark' || value === 'light';
}

function isThemePresetId(value: string | null): value is ThemePresetId {
  return value !== null && Object.prototype.hasOwnProperty.call(THEME_PRESETS, value);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(DEFAULT_THEME_MODE);
  const [preset, setPresetState] = useState<ThemePresetId>(DEFAULT_THEME_PRESET);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const savedMode = window.localStorage.getItem(MODE_STORAGE_KEY);
      const savedPreset = window.localStorage.getItem(PRESET_STORAGE_KEY);

      if (isThemeMode(savedMode)) {
        setModeState(savedMode);
      }
      if (isThemePresetId(savedPreset)) {
        setPresetState(savedPreset);
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
    setMounted(true);
  }, []);

  const colors = useMemo<ThemeColorSet>(() => {
    return THEME_PRESETS[preset][mode];
  }, [preset, mode]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.dataset.accent = preset;
    root.style.setProperty('--accent', colors.accent);
  }, [mode, preset, colors.accent]);

  const setMode = useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode);
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(MODE_STORAGE_KEY, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  const setPreset = useCallback((nextPreset: ThemePresetId) => {
    setPresetState(nextPreset);
    try {
      window.localStorage.setItem(PRESET_STORAGE_KEY, nextPreset);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      preset,
      colors,
      isLight: mode === 'light',
      mounted,
      setMode,
      toggleMode,
      setPreset,
    }),
    [mode, preset, colors, mounted, setMode, toggleMode, setPreset]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
