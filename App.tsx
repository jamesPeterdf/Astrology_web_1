import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Horoscope from './pages/Horoscope';
import MoonTracker from './pages/MoonTracker';
import Chatbot from './pages/Chatbot';
import Kundli from './pages/Kundli';
import Compatibility from './pages/Compatibility';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/horoscope" element={<Horoscope />} />
        <Route path="/moon-phase" element={<MoonTracker />} />
        <Route path="/chat" element={<Chatbot />} />
        <Route path="/kundli" element={<Kundli />} />
        <Route path="/compatibility" element={<Compatibility />} />
      </Routes>
    </AnimatePresence>
  );
}

import { useState } from 'react';
import Preloader from './components/layout/Preloader';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Preloader onComplete={() => setLoading(false)} />
      {!loading && (
        <Router>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </Router>
      )}
    </>
  );
}

export default App;
