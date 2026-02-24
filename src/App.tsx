import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import FloatingShapes from "./components/FloatingShapes";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import PersonalSection from "./components/PersonalSection";
// import FloatingShapes from "./components/FloatingShapes";

function App() {
  return (
    <>
      <FloatingShapes />
      <ScrollProgress />
      <FloatingShapes />
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Experience />
      <Projects />
      <PersonalSection />
      <Contact />
    </>
  );
}

export default App;
