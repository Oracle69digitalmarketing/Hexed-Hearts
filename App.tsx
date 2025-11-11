import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Storyboard from './components/Storyboard';
import Script from './components/Script';
import Timeline from './components/Timeline';
import Workflow from './components/Workflow';
import { View } from './types';
import Header from './components/Header';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);

  const renderContent = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard />;
      case View.STORYBOARD:
        return <Storyboard />;
      case View.SCRIPT:
        return <Script />;
      case View.TIMELINE:
        return <Timeline />;
      case View.WORKFLOW:
        return <Workflow />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 font-sans">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header currentView={currentView} />
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
