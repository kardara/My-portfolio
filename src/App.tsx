import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import About from "./components/About";
import Skills from "./components/Skills";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import CvViewer from "./components/CvViewer";
import { startSmoothScroll } from "./lib/scroll";

const skip = { en: "Skip to content", fr: "Aller au contenu", ar: "انتقل إلى المحتوى" };

const SkipLink = () => {
  const { tr } = useLanguage();
  return (
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-fill focus:px-4 focus:py-3 focus:text-white">
      {tr(skip)}
    </a>
  );
};

const App = () => {
  useEffect(startSmoothScroll, []);
  return (
  <MotionConfig reducedMotion="user">
    <ThemeProvider>
      <LanguageProvider>
        <SkipLink />
        <Header />
        <main id="main">
          <Hero />
          <Projects />
          <Journey />
          <About />
          <Skills />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <CommandPalette />
        <CvViewer />
      </LanguageProvider>
    </ThemeProvider>
  </MotionConfig>
  );
};

export default App;
