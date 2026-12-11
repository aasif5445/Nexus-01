/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ConnectionModal } from './components/ConnectionModal';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InnovationShowcase } from './components/InnovationShowcase';
import { Navbar } from './components/Navbar';
import { SystemInterface } from './components/SystemInterface';
import { TechnologySection } from './components/TechnologySection';

export default function App() {
  const [connectOpen, setConnectOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#06070A] text-[#F1F5F9] selection:bg-cyan-400/25 selection:text-cyan-100">
        <Navbar onOpenConnect={() => setConnectOpen(true)} />

        <main>
          <Hero onOpenConnect={() => setConnectOpen(true)} />
          <SystemInterface />
          <TechnologySection />
          <InnovationShowcase />
          <AboutSection />
          <FinalCta onOpenConnect={() => setConnectOpen(true)} />
        </main>

        <Footer onOpenConnect={() => setConnectOpen(true)} />

        <ConnectionModal isOpen={connectOpen} onClose={() => setConnectOpen(false)} />
      </div>
    </MotionConfig>
  );
}
