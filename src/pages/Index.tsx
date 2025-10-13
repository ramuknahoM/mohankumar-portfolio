import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { AdminLogin } from '@/components/AdminLogin';
import { EditModeIndicator } from '@/components/EditModeIndicator';
import { useEditMode } from '@/contexts/EditModeContext';

const Index = () => {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [profileImageUrl, setProfileImageUrl] = useState<string>('');
  const { isAuthenticated } = useEditMode();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />

      {showAdminLogin && <AdminLogin onClose={() => setShowAdminLogin(false)} />}
      
      {isAuthenticated && <EditModeIndicator onImageUpdate={setProfileImageUrl} />}

      {/* Floating Admin Access Button (only if not authenticated) */}
      {!isAuthenticated && (
        <button
          onClick={() => setShowAdminLogin(true)}
          className="fixed bottom-6 left-6 p-3 rounded-full bg-gradient-primary text-primary-foreground shadow-glow hover:scale-110 transition-all duration-300 z-40"
          aria-label="Admin Login"
        >
          <span className="text-sm font-medium px-2">Admin</span>
        </button>
      )}
    </div>
  );
};

export default Index;
