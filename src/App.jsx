import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_SECTIONS } from './data/navigation';
import { FEATURED_PROJECTS } from './data/projects';
import { HACKATHONS } from './data/hackathons';
import { INTERNSHIPS } from './data/internships';
import { PERSONAL_INFO } from './data/personal';
import Navbar from './components/layout/Navbar';
import BackToTop from './components/layout/BackToTop';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ProjectDetailPage from './components/projects/ProjectDetailPage';
import HackathonsSection from './components/sections/HackathonsSection';
import HackathonDetailModal from './components/hackathons/HackathonDetailModal';
import InternshipsSection from './components/sections/InternshipsSection';
import InternshipDetailModal from './components/internships/InternshipDetailModal';
import TechnicalExpertiseSection from './components/sections/TechnicalExpertiseSection';
import CertificationsSection from './components/sections/CertificationsSection';
import CodingProfilesSection from './components/sections/CodingProfilesSection';
import BeyondAcademicsSection from './components/sections/BeyondAcademicsSection';
import ContactSection from './components/sections/ContactSection';
import { AssetViewerModal } from './components/ui/EditorialPrimitives';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [modalState, setModalState] = useState(null);

  // Track active section with IntersectionObserver for champagne-gold nav indicator
  useEffect(() => {
    const sectionElements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Support direct project (#project/<slug>), hackathon (#event/<id>), and experience (#experience/<id>) hash links
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const slug = hash.replace('#project/', '');
        const match = FEATURED_PROJECTS.find((p) => p.slug === slug);
        setSelectedProject(match || null);
        setSelectedEvent(null);
        setSelectedInternship(null);
      } else if (hash.startsWith('#event/')) {
        const id = hash.replace('#event/', '');
        const match = HACKATHONS.find((h) => h.id === id);
        setSelectedEvent(match || null);
        setSelectedProject(null);
        setSelectedInternship(null);
      } else if (hash.startsWith('#experience/')) {
        const id = hash.replace('#experience/', '');
        const match = INTERNSHIPS.find((i) => i.id === id);
        setSelectedInternship(match || null);
        setSelectedProject(null);
        setSelectedEvent(null);
      } else {
        setSelectedProject(null);
        setSelectedEvent(null);
        setSelectedInternship(null);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  // Keep body scroll cleanly locked whenever any detail view or lightbox is open
  useEffect(() => {
    document.body.style.overflow =
      selectedProject || selectedEvent || selectedInternship || modalState ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, selectedEvent, selectedInternship, modalState]);

  const handleOpenProject = (project) => {
    setSelectedEvent(null);
    setSelectedInternship(null);
    setSelectedProject(project);
    const targetHash = `#project/${project.slug}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', '#projects');
    }
  };

  const handleOpenEvent = (event) => {
    setSelectedProject(null);
    setSelectedInternship(null);
    setSelectedEvent(event);
    const targetHash = `#event/${event.id}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  };

  const handleCloseEvent = () => {
    setSelectedEvent(null);
    if (window.location.hash.startsWith('#event/')) {
      window.history.replaceState(null, '', '#hackathons');
    }
  };

  const handleOpenInternship = (internship) => {
    setSelectedProject(null);
    setSelectedEvent(null);
    setSelectedInternship(internship);
    const targetHash = `#experience/${internship.id}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  };

  const handleCloseInternship = () => {
    setSelectedInternship(null);
    if (window.location.hash.startsWith('#experience/')) {
      window.history.replaceState(null, '', '#internships');
    }
  };

  const handleOpenResume = () => {
    setModalState({
      type: 'document',
      title: `${PERSONAL_INFO.fullName} — Resume`,
      subtitle: 'Curriculum Vitae',
      file: PERSONAL_INFO.resumeFile,
      fileType: 'pdf',
      downloadUrl: PERSONAL_INFO.resumeFile,
      downloadName: PERSONAL_INFO.resumeFileName,
      folderHint: 'public/assets/resume/',
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#171412] text-[#F4EBD9]">
      <Navbar activeSection={activeSection} />

      <main>
        {/* 01 — HERO */}
        <HeroSection onOpenResume={handleOpenResume} />

        {/* 02 — ABOUT ME: SCHOOLING & COLLEGE */}
        <AboutSection onOpenLightbox={setModalState} />

        {/* 03 — FEATURED PROJECTS */}
        <ProjectsSection
          onSelectProject={handleOpenProject}
          isDetailOpen={Boolean(selectedProject)}
        />

        {/* 04 — HACKATHONS & ACHIEVEMENTS */}
        <HackathonsSection
          onSelectEvent={handleOpenEvent}
          onOpenLightbox={setModalState}
        />

        {/* 05 — INTERNSHIPS & EXPERIENCE */}
        <InternshipsSection
          onSelectInternship={handleOpenInternship}
          onPreviewDocument={setModalState}
        />

        {/* 06 — TECHNICAL EXPERTISE & DOMAINS */}
        <TechnicalExpertiseSection />

        {/* 07 — CERTIFICATIONS */}
        <CertificationsSection onPreviewDocument={setModalState} />

        {/* 08 — CODING PROFILES */}
        <CodingProfilesSection onOpenLightbox={setModalState} />

        {/* 09 — BEYOND ACADEMICS */}
        <BeyondAcademicsSection onOpenLightbox={setModalState} />
      </main>

      {/* 10 — CONTACT & THANK YOU */}
      <ContactSection onOpenResume={handleOpenResume} />

      <BackToTop />

      {/* Dedicated Full-Page Individual Project Case Study */}
      <ProjectDetailPage
        project={selectedProject}
        onClose={handleCloseProject}
        onSelectProject={handleOpenProject}
        onOpenLightbox={setModalState}
        hasActiveLightbox={Boolean(modalState)}
      />

      {/* Dedicated Full-Page Hackathon & Achievement Detail View */}
      <HackathonDetailModal
        event={selectedEvent}
        onClose={handleCloseEvent}
        onSelectEvent={handleOpenEvent}
        onOpenLightbox={setModalState}
        hasActiveLightbox={Boolean(modalState)}
      />

      {/* Dedicated Full-Page Internship Case Study View */}
      <InternshipDetailModal
        internship={selectedInternship}
        onClose={handleCloseInternship}
        onSelectInternship={handleOpenInternship}
        onOpenLightbox={setModalState}
        hasActiveLightbox={Boolean(modalState)}
      />

      {/* Unified Certificate / Resume / Photo Lightbox Modal */}
      <AssetViewerModal modalState={modalState} onClose={() => setModalState(null)} />
    </div>
    </MotionConfig>
  );
}
