import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Herosection from "@/components/HeroSection";
import Techstacksection from "@/components/TechStackSection";
import Aboutsection from "@/components/AboutSection";
import Projectsection from "@/components/ProjectsSection"
import Contactsection from "@/components/ContactSection";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function landing(){
  return(
    <>
    <RevealOnScroll/>
    <Navbar/>
    <main>
    <Herosection/>
    <Techstacksection/>
    <Aboutsection/>
    <Projectsection/>
    <Contactsection/>
    </main>
    <Footer/>
    </>
  );
};