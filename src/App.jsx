import AboutFTG from "./components/AboutFTG";
import AppPreview from "./components/AppPreview";
import Comparison from "./components/Comparison";
import CTA from "./components/CTA";
import FAQ from "./components/FAQ";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Navbar from "./components/Navbar";
import StudentsInstitutions from "./components/StudentsInstitutions";
import Testimonials from "./components/Testimonials";
import WhyFTG from "./components/WhyFTG";

import "./App.css";

function App() {
  return (
    <div
      className="
        min-h-screen
        overflow-x-hidden
        bg-[#030712]
        text-white
        antialiased
        selection:bg-violet-500/30
        selection:text-white
      "
    >
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-0 h-[450px] w-[450px] rounded-2xl bg-violet-600/10 blur-[120px]" />

        <div className="absolute right-0 top-1/3 h-[450px] w-[450px] rounded-2xl bg-cyan-500/10 blur-[120px]" />

        <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-2xl bg-purple-500/10 blur-[120px]" />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />

        <section id="about">
          <AboutFTG />
        </section>

        <section id="why-ftg">
          <WhyFTG />
        </section>

        <section id="features">
          <Features />
        </section>

        <section id="how-it-works">
          <HowItWorks />
        </section>

        <section id="app-preview">
          <AppPreview />
        </section>

        <section id="comparison">
          <Comparison />
        </section>

        <section id="students">
          <StudentsInstitutions />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="faq">
          <FAQ />
        </section>

        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;