import { Navigation } from './components/Navigation';
import { HeroWireframe } from './components/HeroWireframe';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectSection } from './components/ProjectSection';
import { WorkExperienceSection } from './components/WorkExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white overflow-x-hidden">
      <Navigation />
      
      {/* Hero Section */}
      <HeroWireframe />

      {/* About Me Section */}
      <AboutSection />

      {/* Skills Section */}
      <SkillsSection />

      {/* Project Section */}
      <ProjectSection />

      {/* Work Experience */}
      <WorkExperienceSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}