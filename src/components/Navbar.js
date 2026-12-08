'use client'

import Menu from "../../public/iconos/menu"
import { useState } from "react"


export default function Navbar(){
    
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => {
        setIsOpen((prev) => !prev)
    }

    return (
        <header className="w-full bg-[#EBEDF0]  flex py-2.5 md:px-[120px] justify-center noise relative" id="inicio">
            <div className=" w-full md:w-[1200px] flex justify-end md:justify-between relative">
                <div className="hidden md:inline-flex items-center gap-[23px] bg-[#EBEDF0] px-[10px] py-[5px] rounded-[25px]">
                    <span className="font-light text-[#141414]">ericklarreacarlos@outlook.com</span>
                    <div className="flex flex-row gap-[15px]">
                        <a href="https://github.com/zErick93op" target="_blank" className="font-medium py-[6px] px-[9px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] w-[70px] text-center text-[#141414] hover:text-[#F0EEEB] hover:bg-[#141414]">Github</a>
                        <a href="#" className="font-medium py-[6px] px-[9px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] w-[70px] text-center text-[#141414] hover:text-[#F0EEEB] hover:bg-[#141414]">CV</a>
                    </div>
                </div>
                <div className="hidden md:inline-flex items-center gap-[10px] font-light text-[#141414]">
                    <a href="#inicio">Inicio</a>
                    <span>/</span>
                    <a href="#sobremi">Sobre mi</a>
                    <span>/</span>
                    <a href="#proyectos">Proyectos</a>
                </div>
                <button onClick={toggleMenu} type="button" className="block md:hidden cursor-pointer">
                    <Menu/>
                </button>
                    {isOpen && (
                        <div className="absolute w-full z-50  top-10 md:hidden">
                            <ul className="text-[1.5rem] font-light text-[#141414]">
                                <li><a href="#inicio">Inicio</a></li>
                                <li><a href="#sobremi">Sobre mi</a></li>
                                <li><a href="#proyectos">Proyectos</a></li>
                                <li>ericklarreacarlos@outlook.com</li>
                            </ul>
                            <div className="flex flex-col px-[10px] gap-[15px]">
                                <a href="https://github.com/zErick93op" target="_blank" className="text-[#141414] text-[1.5rem] font-medium border-1 border-[#282828] rounded-[25px] text-center bg-[#F0EEEB]">Github</a>
                                <a href="#" target="_blank" className="text-[#141414] text-[1.5rem] font-medium border-1 border-[#282828] rounded-[25px] text-center bg-[#F0EEEB] ">CV</a>
                            </div>
                        </div>
                    )}
            </div>
        </header>
    )
}