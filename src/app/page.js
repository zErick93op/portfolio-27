import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Herosection from "@/components/HeroSection";
import Techstacksection from "@/components/TechStackSection";
import Aboutsection from "@/components/AboutSection";
import Projectsection from "@/components/ProjectsSection"
import Contactsection from "@/components/ContactSection";

export default function landing(){
  return(
    <>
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