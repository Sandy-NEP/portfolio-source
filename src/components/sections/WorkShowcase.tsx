'use client';

import { useEffect, useRef, useState } from 'react';
import LiquidDrag from '@/components/effects/LiquidDrag';
import { LIQUID_PROJECT_ITEMS, PROJECTS } from '@/data/portfolio';

export default function WorkShowcase() {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const currentIndexRef = useRef(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let targetIndex = 0;

    const step = () => {
      if (targetIndex === currentIndexRef.current) return;
      const selector = targetIndex > currentIndexRef.current ? '.liquid-drag__next' : '.liquid-drag__prev';
      const button = boxRef.current?.querySelector<HTMLButtonElement>(selector);
      button?.click();
      timer = setTimeout(step, 450);
    };

    const handleScroll = () => {
      const container = boxRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      targetIndex = Math.round(progress * (PROJECTS.length - 1));
      if (timer) clearTimeout(timer);
      step();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  return (
    <main>
      <header className="wrap">
        <h1>Projects</h1>
        <p>Scroll to move through them, or drag sideways.</p>
      </header>
      <div ref={boxRef} style={{ height: `${PROJECTS.length * 80}vh` }}>
        <div className="stick">
          <div className="stage">
            <LiquidDrag
              items={LIQUID_PROJECT_ITEMS}
              loop={false}
              shine={0.75}
              fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
              onIndexChange={(nextIndex) => {
                currentIndexRef.current = nextIndex;
                setActiveIndex(nextIndex);
              }}
            />
          </div>
          <h2>{activeProject.title}</h2>
          <p>{activeProject.description}</p>
          <div className="work-meta">
            <span className="work-counter">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            {activeProject.tags.map((tag) => (
              <span key={tag} className="work-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
