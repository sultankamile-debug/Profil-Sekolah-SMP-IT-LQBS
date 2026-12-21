import { useEffect, useState } from 'react';
import { ActivitiesSection } from './components/ActivitiesSection';
import { AdminDashboard } from './components/AdminDashboard';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FacilitiesSection } from './components/FacilitiesSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProfileSection } from './components/ProfileSection';
import { ProgramsSection } from './components/ProgramsSection';
import { SpmbSection } from './components/SpmbSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SchoolProvider } from './contexts/SchoolContext';

function AppShell() {
  const [view, setView] = useState<'public' | 'admin'>(() =>
    window.location.hash === '#admin' ? 'admin' : 'public'
  );

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#admin') {
        setView('admin');
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleNavigateSection = (sectionId: string) => {
    if (view !== 'public') {
      setView('public');
      window.history.replaceState(null, '', `#${sectionId}`);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    } else if (sectionId === 'beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenAdmin = () => {
    setView('admin');
    window.history.replaceState(null, '', '#admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToSite = () => {
    setView('public');
    window.history.replaceState(null, '', '#beranda');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'admin') {
    return (
      <div className="min-h-screen bg-[#FAFBF9]">
        <Navbar
          onNavigateSection={handleNavigateSection}
          onOpenAdmin={handleOpenAdmin}
          isAdminView
        />
        <AdminDashboard onBackToSite={handleBackToSite} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBF9] text-[#11221B]">
      <Navbar
        onNavigateSection={handleNavigateSection}
        onOpenAdmin={handleOpenAdmin}
        isAdminView={false}
      />
      <main>
        <HeroSection onNavigateSection={handleNavigateSection} />
        <ProfileSection />
        <ProgramsSection />
        <FacilitiesSection />
        <ActivitiesSection />
        <SpmbSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenAdmin={handleOpenAdmin}
      />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SchoolProvider>
        <AppShell />
      </SchoolProvider>
    </ErrorBoundary>
  );
}
