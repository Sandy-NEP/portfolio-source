'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import ParticleRays from '@/components/effects/ParticleRays';
import { useTheme } from '@/context/ThemeContext';
import { OWNER } from '@/data/portfolio';

export default function HomeHero() {
  const { colors, isLight } = useTheme();
  const [illuminated, setIlluminated] = useState(false);

  const handleIntroProgress = useCallback((progress: number) => {
    if (progress >= 0.18) {
      setIlluminated(true);
    }
  }, []);

  useEffect(() => {
    const fallback = window.setTimeout(() => {
      setIlluminated(true);
    }, 900);
    return () => window.clearTimeout(fallback);
  }, []);

  return (
    <main className="screen">
      <ParticleRays
        color={colors.rayColor}
        particleColor={colors.particleColor}
        lightMode={isLight}
        intensity={0.65}
        spread={1.55}
        length={1.35}
        originX={0.26}
        angle={24}
        rayCount={22}
        particleCount={3500}
        particleSize={1.7}
        speed={0.7}
        introRipple={false}
        onIntroProgress={handleIntroProgress}
        style={{ position: 'absolute', inset: 0 }}
      />
      <div className={`hero ${illuminated ? 'hero--illuminated' : 'hero--waiting'}`}>
        <div className="hero__copy">
          <h1>{OWNER.heroHeadline}</h1>
          <p>{OWNER.heroTagline}</p>
          <Link className="btn" href="/work">
            See my projects
          </Link>
        </div>
        <div className="hero__media">
          <figure className="hero__portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={OWNER.demoImage} alt={OWNER.demoImageAlt} width={600} height={720} />
            <figcaption className="hero__portrait-caption">
              <span>{OWNER.name}</span>
              <span>{OWNER.role}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </main>
  );
}
