import type { Metadata } from 'next';
import AboutContent from '@/components/sections/AboutContent';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Sandesh Ghimire — Web developer building interactive Next.js, TypeScript, and browser experiences.',
};

export default function AboutPage() {
  return <AboutContent />;
}
