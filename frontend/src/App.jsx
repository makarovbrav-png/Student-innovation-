import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components';
import { AuthProvider } from './context/AuthContext';
import { MusicProvider } from './context/MusicContext';
import Dashboard from './pages/Dashboard';
import StudyPlanner from './pages/StudyPlanner';
import Notes from './pages/Notes';
import Flashcards from './pages/Flashcards';
import Social from './pages/Social';
import MusicPage from './pages/MusicPage';
import PastPapers from './pages/PastPapers';

function App() {
  return (
    <AuthProvider>
      <MusicProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="planner" element={<StudyPlanner />} />
              <Route path="notes" element={<Notes />} />
              <Route path="flashcards" element={<Flashcards />} />
              <Route path="social" element={<Social />} />
              <Route path="music" element={<MusicPage />} />
              <Route path="papers" element={<PastPapers />} />
              <Route path="profile" element={<div className="p-8 text-center py-20 text-slate-500 font-bold">Profile Settings (Under Development)</div>} />
            </Route>
          </Routes>
        </Router>
      </MusicProvider>
    </AuthProvider>
  );
}

export default App;
