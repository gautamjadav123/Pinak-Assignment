import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Navbar />

      {/* page content wrapper */}
      <main className="max-w-[90vw] mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <Services />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
