'use client'

import Menu from "../../public/iconos/menu"
import { useState } from "react"

const navLink = "transition-opacity duration-150 ease-[ease] hover:opacity-60 motion-reduce:transition-none"

export default function Navbar(){

    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => {
        setIsOpen((prev) => !prev)
    }

    const closeMenu = () => {
        setIsOpen(false)
    }

    return (
        <header className="w-full bg-[#EBEDF0]  flex py-2.5 md:px-[120px] justify-center noise relative" id="inicio">
            <div className=" w-full md:w-[1200px] flex justify-end md:justify-between relative">
                <div className="hidden md:inline-flex items-center gap-[23px] bg-[#EBEDF0] px-[10px] py-[5px] rounded-[25px]">
                    <span className="font-light text-[#141414]">ericklarreacarlos@outlook.com</span>
                    <div className="flex flex-row gap-[15px]">
                        <a href="https://github.com/zErick93op" target="_blank" rel="noopener noreferrer" className="font-medium py-[6px] px-[9px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] w-[70px] text-center text-[#141414] hover:text-[#F0EEEB] hover:bg-[#141414] transition duration-150 ease-[ease] motion-reduce:transition-none">Github</a>
                        <a href="#" className="font-medium py-[6px] px-[9px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] w-[70px] text-center text-[#141414] hover:text-[#F0EEEB] hover:bg-[#141414] transition duration-150 ease-[ease] motion-reduce:transition-none">CV</a>
                    </div>
                </div>
                <div className="hidden md:inline-flex items-center gap-[10px] font-light text-[#141414]">
                    <a href="#inicio" className={navLink}>Inicio</a>
                    <span>/</span>
                    <a href="#sobremi" className={navLink}>Sobre mi</a>
                    <span>/</span>
                    <a href="#proyectos" className={navLink}>Proyectos</a>
                </div>
                <button
                    onClick={toggleMenu}
                    type="button"
                    className="block md:hidden cursor-pointer rounded-full p-1 transition-transform duration-150 ease-[ease] active:scale-90 motion-reduce:transition-none"
                    aria-expanded={isOpen}
                    aria-controls="menu-movil"
                    aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                >
                    <Menu/>
                </button>
                <div
                    id="menu-movil"
                    inert={!isOpen}
                    className={`absolute w-full z-50 top-10 md:hidden origin-top rounded-b-[24px] transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0 pointer-events-none"}`}
                >
                    <ul className="text-[1.5rem] font-light text-[#141414] px-[10px] pt-2">
                        <li><a href="#inicio" onClick={closeMenu}>Inicio</a></li>
                        <li><a href="#sobremi" onClick={closeMenu}>Sobre mi</a></li>
                        <li><a href="#proyectos" onClick={closeMenu}>Proyectos</a></li>
                        <li>ericklarreacarlos@outlook.com</li>
                    </ul>
                    <div className="flex flex-col px-[10px] pt-2 gap-[15px]">
                        <a href="https://github.com/zErick93op" target="_blank" rel="noopener noreferrer" className="text-[#141414] text-[1.5rem] font-medium border-1 border-[#282828] rounded-[25px] text-center bg-[#F0EEEB] transition-colors duration-150 ease-[ease] motion-reduce:transition-none">Github</a>
                        <a href="#" target="_blank" rel="noopener noreferrer" className="text-[#141414] text-[1.5rem] font-medium border-1 border-[#282828] rounded-[25px] text-center bg-[#F0EEEB] transition-colors duration-150 ease-[ease] motion-reduce:transition-none">CV</a>
                    </div>
                </div>
            </div>
        </header>
    )
}
