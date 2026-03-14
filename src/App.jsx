import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar  from './components/Navbar';
import Footer  from './components/Footer';

import Home     from './pages/Home';
import Services from './pages/Services';
import Doctor   from './pages/Doctor';
import Reviews  from './pages/Reviews';
import Location from './pages/Location';
import Contact  from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"         element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/doctor"   element={<Doctor />} />
        <Route path="/reviews"  element={<Reviews />} />
        <Route path="/location" element={<Location />} />
        <Route path="/contact"  element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
