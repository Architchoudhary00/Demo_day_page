import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SkillCaptain Demo Day - Showcase Your Projects & Launch Your Career',
  description: 'Join SkillCaptain Demo Day where learners showcase their best projects to mentors and peers. Build your portfolio, ace interviews, and land your dream job.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}