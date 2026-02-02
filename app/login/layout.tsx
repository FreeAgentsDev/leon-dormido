import type { Metadata } from 'next';
import { meta } from '@/lib/copy';

export const metadata: Metadata = {
  title: meta.login.title,
  description: meta.login.description,
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
