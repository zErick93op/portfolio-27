import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Arrowupderecha from "../../public/iconos/arrowupderecha";
import Image from "next/image";

export default function ProjectsCards({slide, title, text, href,techs}){
    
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
        <article className="border-1 border-[#9AA4B3] rounded-[24px] w-[533px]">
                        <Image src={slide[actualIndex].src} height={271} width={531} className="rounded-t-3xl relative"/>
                        <div className="bg-[#EBEDF0] p-[20px] flex flex-col min-h-[339px] w-[531px] justify-between rounded-[24px]">
                            <div className="flex justify-between items-center">
                                <h2 className="text-[1.5rem] font-bold text-[#141414]">{title}</h2>
                                <div className="flex gap-6">
                                        <ChevronLeft size={24} onClick={prevSlide} stroke="#141414" className="cursor-pointer border-1 border-[#141414] rounded-full"/>
                                        <ChevronRight size={24} onClick={nextSlide} stroke="#141414" className="cursor-pointer border-1 border-[#141414] rounded-full"/>
                                </div>
                            </div>
                            <p className="font-light text-[#282828]">{text}</p>
                            <ul className="flex gap-[35px] text-[#141414] flex-w">
                                { techs.map((tech) => (
                                    <li key={tech.name} className={`border rounded-[25px] py-[6px] px-[9px] text-center text-nowrap bg-[#F0EEEB] ${tech.className}`}>{tech.name}</li>
                                ))}
                            </ul>
                            <div className="pt-[10px] w-full border-t-1 border-black/20 flex relative">
                                <a href={href} target="_blank" className="font-medium text-[#F0EEEB] bg-[#141414] rounded-[25px] p-[10px] inline-flex items-center gap-[10px] hover:text-[#141414] hover:bg-transparent hover:ring-1 hover:ring-[#282828]"> Ver en vivo <Arrowupderecha/> </a>
                            </div>
                        </div>
                    </article>

    )
}