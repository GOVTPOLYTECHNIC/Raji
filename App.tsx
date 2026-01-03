
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Placements from './components/Placements';
import LeadershipSection from './components/LeadershipSection';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Assistant from './components/Assistant';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 heading-font mb-6">Welcome to Rajiv Gandhi Polytechnic</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Established with a vision to provide quality technical education, our polytechnic in Musafirkhana, Amethi 
              stands as a beacon of excellence. We offer state-of-the-art facilities and a curriculum 
              designed to meet industry standards.
            </p>
          </div>
        </div>
      </section>
      <Courses />
      <LeadershipSection />
      <Placements />
      <Gallery />
      <Contact />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="relative">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <Assistant />
      </div>
    </Router>
  );
};

export default App;
