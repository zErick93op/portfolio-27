import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Herosection from "@/components/HeroSection";
import Techstacksection from "@/components/TechStackSection";
import Aboutsection from "@/components/AboutSection";

export default function landing(){
  return(
    <>
    <Navbar/>
    <main>
    <Herosection/>
    <Techstacksection/>
    <Aboutsection/>
    </main>
    <Footer/>
    </>
  );
};