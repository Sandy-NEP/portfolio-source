import type { Metadata } from 'next';
import WorkShowcase from '@/components/sections/WorkShowcase';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected projects by Sandesh Ghimire — interactive web apps, tools, and concepts.',
};

export default function WorkPage() {
  return <WorkShowcase />;
}
