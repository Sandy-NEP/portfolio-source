import type { Metadata } from 'next';
import ContactList from '@/components/sections/ContactList';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Sandesh Ghimire via email or social channels.',
};

export default function ContactPage() {
  return <ContactList />;
}
