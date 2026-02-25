import { useState } from 'react';
import Landing from './Landing';
import Dashboard from './Dashboard';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  if (view === 'dashboard') {
    return <Dashboard onBack={() => setView('landing')} />;
  }

  return <Landing onGetStarted={() => setView('dashboard')} />;
}
