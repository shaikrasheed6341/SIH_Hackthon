import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DBTPage from './pages/DBTPage';
import ScholarshipsPage from './pages/ScholarshipsPage';
import AadhaarSeedingPage from './pages/AadhaarSeedingPage';
import HowItWorksPage from './pages/HowItWorksPage';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dbt" element={<DBTPage />} />
            <Route path="/scholarships" element={<ScholarshipsPage />} />
            <Route path="/aadhaar-seeding" element={<AadhaarSeedingPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App
