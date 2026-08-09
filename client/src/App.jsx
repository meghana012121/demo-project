import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { SmoothScrollWrapper } from './components/layout/SmoothScrollWrapper';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { TechStack } from './components/sections/TechStack';
import { Experience } from './components/sections/Experience';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';
import { ProjectModal } from './components/common/ProjectModal';
import { Toast } from './components/common/Toast';
import { Footer } from './components/layout/Footer';
import { CustomCursor } from './components/ui/CustomCursor';
import { AuroraBackground } from './components/ui/AuroraBackground';
import { FloatingDock } from './components/layout/FloatingDock';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

export function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <Helmet>
          <title>Computer Science Student & Full-Stack Developer | Portfolio</title>
          <meta
            name="description"
            content="Portfolio of a Computer Science Student & Full-Stack Developer specializing in React 19, Node.js, Express, MongoDB, GSAP, Lenis, and modern Web Engineering."
          />
          <meta name="keywords" content="Computer Science, Student Developer, React 19, Node.js, Express, MongoDB, GSAP, Lenis, TailwindCSS, Portfolio" />
          <meta property="og:title" content="Computer Science Student & Full-Stack Developer" />
          <meta property="og:description" content="Production-grade web applications & interactive modern frontends." />
          <meta property="og:type" content="website" />
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Student Developer',
              jobTitle: 'Full-Stack Developer & CS Student',
              knowsAbout: ['React 19', 'Node.js', 'Express', 'MongoDB', 'GSAP', 'Lenis', 'TailwindCSS'],
            })}
          </script>
        </Helmet>

        {/* Custom Animated Dual-Ring Cursor */}
        <CustomCursor />

        <SmoothScrollWrapper>
          <AuroraBackground className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans selection:bg-[var(--accent-primary)]/30 selection:text-[var(--accent-primary)]">
            {/* Sticky Navigation Header */}
            <Navbar />

            {/* Main Page Sections */}
            <main id="main-content">
              <Hero />
              <About />
              <Projects />
              <TechStack />
              <Experience />
              <Testimonials />
              <Contact />
            </main>

            {/* Interactive Floating Capsule Dock */}
            <FloatingDock />

            {/* Interactive Overlay Utilities */}
            <ProjectModal />
            <Toast />

            {/* Global Footer */}
            <Footer />
          </AuroraBackground>
        </SmoothScrollWrapper>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
