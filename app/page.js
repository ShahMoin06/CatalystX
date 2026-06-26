'use client';

import dynamic from 'next/dynamic';

// Use dynamic import with ssr: false to prevent hydration errors
// since the frontend relies heavily on window, canvas, WebGL, and localStorage.
const CatalystXApp = dynamic(() => import('../src/CatalystX'), { ssr: false });

export default function Home() {
  return <CatalystXApp />;
}
