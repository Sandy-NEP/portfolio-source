import type { CSSProperties, ReactNode } from 'react';

export type ThemeMode = 'dark' | 'light';

export type ThemePresetId = 'canopy' | 'white' | 'violet' | 'cyan' | 'amber' | 'emerald';

export interface ThemeColorSet {
  rayColor: string;
  particleColor: string;
  glowColor: string;
  accent: string;
}

export interface ThemePreset {
  id: ThemePresetId;
  label: string;
  swatch: string;
  dark: ThemeColorSet;
  light: ThemeColorSet;
}

export interface SocialLink {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  background: string;
  textColor: string;
  symbol: string;
  tags: string[];
  imageScale?: number;
}

export interface ExperienceItem {
  title: string;
  description: string;
}

export interface TimelineItem {
  id: string;
  category: 'academic' | 'professional';
  title: string;
  subtitle: string;
  period: string;
  bullets: string[];
}

export interface LiquidDragItem {
  title: string;
  image: string;
  background?: string;
  color?: string;
  imageScale?: number;
  alt?: string;
}

export interface ParticleRaysProps {
  color?: string;
  particleColor?: string;
  intensity?: number;
  spread?: number;
  length?: number;
  originX?: number;
  angle?: number;
  rayCount?: number;
  particleCount?: number;
  particleSize?: number;
  speed?: number;
  sparkle?: number;
  hoverRadius?: number;
  rippleStrength?: number;
  rippleSpeed?: number;
  intro?: boolean;
  introDuration?: number;
  introRipple?: boolean;
  lightMode?: boolean;
  onIntroProgress?: (progress: number) => void;
  className?: string;
  style?: CSSProperties;
}

export interface GlowCursorProps {
  color?: string;
  secondaryColor?: string;
  intensity?: number;
  trailWidth?: number;
  linger?: number;
  glow?: number;
  hotspot?: number;
  followSpeed?: number;
  grain?: number;
  clickBurst?: boolean;
  quality?: 'low' | 'medium' | 'high';
  theme?: ThemeMode;
  blendMode?: CSSProperties['mixBlendMode'];
  maxDevicePixelRatio?: number;
  enabled?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}
