import type { Metadata } from 'next';
import { GridAlignment } from '@/components/grid-alignment';
import { SmoothScroll } from '@/components/smooth-scroll';
import { SmoothCursor } from '@/components/smooth-cursor';
import { ScrollReveals } from '@/components/scroll-reveals';
import { VisualMotion } from '@/components/visual-motion';
import { ThemeSwitch } from '@/components/theme-switch';
import { ClickSound } from '@/components/click-sound';
import { PageIntro } from '@/components/page-intro';
import 'lenis/dist/lenis.css';
import './globals.css';
export const metadata: Metadata = {
  title: 'Powerplay — Keep every project on track.',
  description: 'Connect your site and office. Track progress, manage materials, and stay on top of project costs with Powerplay.',
  icons: { icon: '/favicon.svg' },
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" data-theme="light" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try{if(matchMedia('(min-width: 651px)').matches&&location.pathname==='/'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){document.documentElement.setAttribute('data-intro','pending');setTimeout(()=>{document.documentElement.removeAttribute('data-intro');window.dispatchEvent(new Event('powerplay-intro-timeout'))},4500)}}catch{}" }} /><link rel="preload" href="/fonts/geist-sans-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head><body><main className="mobile-notice"><p lang="hi-Latn">Asli mazaa<br /><s>sab k saath</s><br />desktop par<br />aata hai.</p></main><PageIntro /><ThemeSwitch /><ClickSound /><GridAlignment /><SmoothScroll /><SmoothCursor /><ScrollReveals /><VisualMotion />{children}</body></html>;
}
