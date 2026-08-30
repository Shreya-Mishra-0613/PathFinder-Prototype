import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'SkillRoute AI — Adaptive AI Learning Planner',
  description: 'Personalized, adaptive learning paths driven by skill-gap analysis, prerequisite knowledge graphs, hybrid recommendation, and interactive assessments.',
  openGraph: {
    title: 'SkillRoute AI — Adaptive AI Learning Planner',
    description: 'Personalized, adaptive learning paths driven by skill-gap analysis, prerequisite knowledge graphs, hybrid recommendation, and interactive assessments.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SkillRoute AI — Adaptive AI Learning Planner',
    description: 'Personalized, adaptive learning paths driven by skill-gap analysis, prerequisite knowledge graphs, hybrid recommendation, and interactive assessments.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
