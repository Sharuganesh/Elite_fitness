import React, { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "sonner";

import Navbar from "./components/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Classes from "./components/sections/Classes";
import Trainers from "./components/sections/Trainers";
import Offers from "./components/sections/Offers";
import Pricing from "./components/sections/Pricing";
import Transformations from "./components/sections/Transformations";
import Reviews from "./components/sections/Reviews";
import Gallery from "./components/sections/Gallery";
import InstagramFeed from "./components/sections/InstagramFeed";
import BMI from "./components/sections/BMI";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";
import Footer from "./components/Footer";
import StickyCTAs from "./components/StickyCTAs";
import BookTrialDialog from "./components/BookTrialDialog";

function HomePage() {
  const [trialOpen, setTrialOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  const openTrial = () => setTrialOpen(true);

  return (
    <div className="App relative">
      <Navbar onBookTrial={openTrial} />
      <main>
        <Hero onBookTrial={openTrial} />
        <About />
        <Services />
        <Classes />
        <Trainers />
        <Offers onBookTrial={openTrial} />
        <Pricing onJoinClick={openTrial} />
        <Transformations />
        <Reviews />
        <Gallery />
        <InstagramFeed />
        <BMI onBookTrial={openTrial} />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyCTAs />
      <BookTrialDialog open={trialOpen} onOpenChange={setTrialOpen} />
      <Toaster
        theme="dark"
        position="top-center"
        toastOptions={{
          style: {
            background: "#141414",
            color: "#fff",
            border: "1px solid rgba(212,175,55,0.4)",
          },
        }}
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
