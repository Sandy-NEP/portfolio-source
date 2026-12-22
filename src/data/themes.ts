import type { ThemePreset, ThemePresetId } from '@/types/portfolio';

export const DEFAULT_THEME_MODE = 'dark' as const;
export const DEFAULT_THEME_PRESET: ThemePresetId = 'canopy';

export const THEME_PRESETS: Record<ThemePresetId, ThemePreset> = {
  canopy: {
    id: 'canopy',
    label: 'Canopy',
    swatch: '#cdcdc0',
    dark: {
      rayColor: '#000000',
      particleColor: '#cdcdc0',
      glowColor: '#cdcdc0',
      accent: '#cdcdc0',
    },
    light: {
      rayColor: '#1e1d1a',
      particleColor: '#45433b',
      glowColor: '#2d2c26',
      accent: '#1e1d1a',
    },
  },
  white: {
    id: 'white',
    label: 'Pure White',
    swatch: '#ffffff',
    dark: {
      rayColor: '#ffffff',
      particleColor: '#ffffff',
      glowColor: '#ffffff',
      accent: '#ffffff',
    },
    light: {
      rayColor: '#1f1b2e',
      particleColor: '#2d2842',
      glowColor: '#2a2444',
      accent: '#15122b',
    },
  },
  violet: {
    id: 'violet',
    label: 'Cosmic Violet',
    swatch: '#7c6cff',
    dark: {
      rayColor: '#7c6cff',
      particleColor: '#cdc8ff',
      glowColor: '#8f7bff',
      accent: '#8f7bff',
    },
    light: {
      rayColor: '#4b3fd1',
      particleColor: '#3a2fb0',
      glowColor: '#5a3fd6',
      accent: '#4b3fd1',
    },
  },
  cyan: {
    id: 'cyan',
    label: 'Arctic Cyan',
    swatch: '#38bdf8',
    dark: {
      rayColor: '#38bdf8',
      particleColor: '#bae6fd',
      glowColor: '#38bdf8',
      accent: '#38bdf8',
    },
    light: {
      rayColor: '#0284c7',
      particleColor: '#0369a1',
      glowColor: '#0284c7',
      accent: '#0284c7',
    },
  },
  amber: {
    id: 'amber',
    label: 'Solar Ember',
    swatch: '#ff7a45',
    dark: {
      rayColor: '#ff7a45',
      particleColor: '#ffd1b8',
      glowColor: '#ff8a5b',
      accent: '#ff8a5b',
    },
    light: {
      rayColor: '#c2410c',
      particleColor: '#9a3412',
      glowColor: '#ea580c',
      accent: '#c2410c',
    },
  },
  emerald: {
    id: 'emerald',
    label: 'Emerald Mist',
    swatch: '#34d399',
    dark: {
      rayColor: '#34d399',
      particleColor: '#a7f3d0',
      glowColor: '#34d399',
      accent: '#34d399',
    },
    light: {
      rayColor: '#059669',
      particleColor: '#047857',
      glowColor: '#059669',
      accent: '#059669',
    },
  },
};

export const THEME_PRESET_LIST: ThemePreset[] = Object.values(THEME_PRESETS);
