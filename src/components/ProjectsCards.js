import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Arrowupderecha from "../../public/iconos/arrowupderecha";
import Image from "next/image";

export default function ProjectsCards({slide, title, text, href,techs, delayClass = ""}){
    
    const [actualIndex, setactualIndex] = useState(0)


    const prevSlide = () => {
        const isPrimerSlide = actualIndex === 0;
        const nuevoIndex = isPrimerSlide ? slide.length - 1 : actualIndex - 1;
        setactualIndex(nuevoIndex)
    }

    const nextSlide = () => {
        const isUltimoSlide = actualIndex === slide.length -1;
        const nuevoIndex = isUltimoSlide ? 0 : actualIndex + 1;
        setactualIndex(nuevoIndex)
    }


    return(
        <article className={`border-1 border-[#9AA4B3] rounded-[24px] min-w-[356px] md:w-[750px] lg:w-[533px] noise ${delayClass}`} data-reveal>
            
            <div className=" h-[271px] relative overflow-hidden rounded-t-[24px]">
                <Image key={slide[actualIndex].src} src={slide[actualIndex].src} alt={slide[actualIndex].alt} fill sizes="(max-width: 768px) 100vw, 531px" className=" object-cover rounded-t-3xl relative animate-card-fade motion-reduce:animate-none"/>
            </div>
            <div className="bg-[#EBEDF0] p-[20px] flex flex-col min-h-[339px] justify-between rounded-b-[24px]">
                <div className="flex justify-between items-center">
                    <h2 className="text-[1.25rem] md:text-[1.5rem] font-bold text-[#141414]">{title}</h2>
                    <div className="flex gap-6">
                            <button onClick={prevSlide}  className="cursor-pointer transition-transform duration-150 ease-[ease] active:scale-90 motion-reduce:transition-none">
                                <ChevronLeft size={24} stroke="currentColor" className=" text-[#141414] border-1 border-[#141414] rounded-full hover:bg-[#141414] hover:text-white transition-colors duration-150 ease-[ease] motion-reduce:transition-none " aria-label="Proyecto anterior"/>
                            </button>
                            <button onClick={nextSlide}  className="cursor-pointer transition-transform duration-150 ease-[ease] active:scale-90 motion-reduce:transition-none">
                                <ChevronRight size={24} stroke="currentColor" className=" text-[#141414] border-1 border-[#141414] rounded-full hover:bg-[#141414] hover:text-white transition-colors duration-150 ease-[ease] motion-reduce:transition-none " aria-label="Proyecto siguiente"/>
                            </button>
                    </div>
                </div>
                <p className="font-light text-[#282828] text-[.75rem] md:text-[1rem]">{text}</p>
                <ul className="flex gap-x-[10px] md:gap-x-[35px] gap-y-[10px] text-[#141414] flex-wrap">
                    { techs.map((tech) => (
                        <li key={tech.name} className={`border rounded-[25px] py-[6px] px-[9px] text-center text-nowrap bg-[#F0EEEB] text-[.75rem] md:text-[1rem] ${tech.className}`}>{tech.name}</li>
                    ))}
                </ul>
                <div className="pt-[10px] w-full border-t-1 border-black/20 flex relative">
                    <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-[#F0EEEB] bg-[#141414] rounded-[25px] p-[10px] inline-flex items-center gap-[10px] hover:text-[#141414] hover:bg-transparent hover:ring-1 hover:ring-[#282828] transition duration-150 ease-[ease] active:scale-[0.97] motion-reduce:transition-none"> Ver en vivo <Arrowupderecha/> </a>
                </div>
            </div>
            </article>

    )
}