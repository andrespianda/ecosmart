import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { VideoSection } from './components/VideoSection';
import { Sustainability } from './components/Sustainability';
import { Auth } from './components/Auth';
import { ContactSupport } from './components/ContactSupport';
import { Footer } from './components/Footer';
import { BinActivation } from './components/BinActivation';

function HomePage({ user, handleRegister }) {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-emerald-500 selection:text-white overflow-x-hidden font-sans">
      <div className="mesh-gradient" />
      <Navbar user={user} />
      <main className="relative z-10">
        <Hero />
        <VideoSection />
        <Services />
        <Sustainability />
        <section id="puntos" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <Auth user={user} onRegister={handleRegister} />
          </div>
        </section>
        <ContactSupport />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('ecosmart_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleRegister = (nick) => {
    const newUser = { name: nick, points: 0 };
    setUser(newUser);
    localStorage.setItem('ecosmart_user', JSON.stringify(newUser));
  };

  const handleUpdatePoints = (pointsToAdd) => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, points: prev.points + pointsToAdd };
      localStorage.setItem('ecosmart_user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage user={user} handleRegister={handleRegister} />} />
        <Route path="/activar" element={<BinActivation onUpdatePoints={handleUpdatePoints} />} />
      </Routes>
    </Router>
  );
}
