import { Component, ErrorInfo, ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlatformsMarquee } from './components/PlatformsMarquee';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { PlatformsSection } from './components/PlatformsSection';
import { ExperienceSection } from './components/ExperienceSection';
import {
  ClientReviewsSection,
  SelectedProjectsSection,
} from './components/FutureReadySections';
import { ContactFooter } from './components/ContactFooter';
import { ScrollProgressHairline } from './components/Reveal';

interface ErrorBoundaryState {
  hasError: boolean;
}

class PortfolioErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFAF8] text-[#171717] flex items-center justify-center px-6">
          <div className="max-w-md border border-[#DEDAD1] bg-white p-8 text-center">
            <h1 className="font-heading text-xl font-extrabold text-[#151515]">
              Muhammad Huzaifa Nawaz
            </h1>
            <p className="mt-2 text-sm font-semibold text-[#444444]">
              Online Reputation Management Expert
            </p>
            <p className="mt-4 text-sm font-medium text-[#171717]">
              Please refresh the page or get in touch directly at{' '}
              <a
                href="mailto:huzaifanawaz679@gmail.com"
                className="underline font-bold text-[#76572D]"
              >
                huzaifanawaz679@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  return (
    <PortfolioErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#FAFAF8] text-[#171717]">
          <ScrollProgressHairline />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#151515] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#FAFAF8]"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content">
            <Hero />
            <PlatformsMarquee />
            <AboutSection />
            <ServicesSection />
            <ProcessSection />
            <PlatformsSection />
            <ExperienceSection />
            <ClientReviewsSection />
            <SelectedProjectsSection />
          </main>

          <ContactFooter />
        </div>
      </MotionConfig>
    </PortfolioErrorBoundary>
  );
}
