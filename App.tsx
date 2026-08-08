import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './components/landing/LandingPage';
import { EmailGenerator } from './components/generator/EmailGenerator';
import { AIToolsSuite } from './components/suite/AIToolsSuite';
import { TemplatesLibrary } from './components/templates/TemplatesLibrary';
import { UserDashboard } from './components/dashboard/UserDashboard';
import { UserProfileView } from './components/profile/UserProfile';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ToastNotification } from './components/common/ToastNotification';
import { AIChatbot } from './components/common/AIChatbot';
import { AuthModal } from './components/auth/AuthModal';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <main className="flex-1 min-h-[calc(100vh-140px)]">
      {activeTab === 'landing' && <LandingPage />}
      {activeTab === 'generator' && <EmailGenerator />}
      {activeTab === 'suite' && <AIToolsSuite />}
      {activeTab === 'templates' && <TemplatesLibrary />}
      {activeTab === 'dashboard' && <UserDashboard />}
      {activeTab === 'profile' && <UserProfileView />}
      {activeTab === 'admin' && <AdminDashboard />}
    </main>
  );
};

export function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-purple-500 selection:text-white">
        <Navbar />
        <MainContent />
        <Footer />
        <ToastNotification />
        <AIChatbot />
        <AuthModal />
      </div>
    </AppProvider>
  );
}

export default App;
