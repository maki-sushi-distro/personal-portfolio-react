import "./index.css";
import Header from "@/components/header/Header";
import AboutMe from "@/components/home/homeAbout";
import Projects from "@/components/projects/Projects";
import About from "@/components/about/About";
import Education from "@/components/education/Education";
import ContactFooter from "@/components/footer/contactFooter";

function App() {
  return (
    <>
      <Header />
      <main>
        <AboutMe />
        <Projects />
        <About />
        <Education />
        <ContactFooter />
      </main>
    </>
  );
}

export default App;
