import useDocumentMeta from '../hooks/useDocumentMeta';
import HeroSection from '../sections/HeroSection';
import ProjectsSection from '../sections/ProjectsSection';
import SkillsSection from '../sections/SkillsSection';
import AcademicsSection from '../sections/AcademicsSection';
import ContactSection from '../sections/ContactSection';

export default function HomePage() {
  useDocumentMeta({ path: '/' });
  return (
    <div className="container">
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <AcademicsSection />
      <ContactSection />
    </div>
  );
}
