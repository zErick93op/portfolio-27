import Image from "next/image"
import Arrowupderecha from "../../public/iconos/arrowupderecha"

export default function Herosection() {
    return(
        <section className=" h-[675px] md:min-h-[775px] bg-[#F0EEEB] noise relative">
            <div className="w-full h-[675px] md:min-h-[775px] bg-[#EBEDF0] rounded-b-[100px] border-b-1 border-[#9AA4B3]/50 flex justify-center">
                <div className="w-[1200px] min-h-[775px] flex justify-center items-center"> 

                    <div className="max-w-[432px] max-h-[366px] flex flex-col justify-center items-center gap-[34px]">
                        <div className="w-[156px] h-[156px] animate-enter-scale [--enter-delay:120ms]">
                            <Image src="/fotoperfil/fotoperfilportfolio.webp" width={156} height={156} alt="Foto portfolio" className="rounded-full grayscale hover:grayscale-0 w-full h-full object-cover transition-[filter] duration-300 ease-[ease] motion-reduce:transition-none"/>
                        </div>
                        <div className="flex flex-col gap-[18px]">
                            <h1 className="font-bold text-[2rem] md:text-[2.5rem] bg-linear-to-r from-[#282828] from-40%  to-[#141414]/50  bg-clip-text text-transparent text-nowrap animate-enter-up [--enter-delay:300ms]">Hola, Soy Erick Larrea</h1>
                            <div className="flex flex-row justify-center gap-[9px] font-bold text-[0.5rem] md:text-[1rem] animate-enter-up [--enter-delay:480ms]">
                                <span>Software Developer</span>
                                <span>·</span>
                                <span>Fronted Developer</span>
                                <span>·</span>
                                <span>IT support</span>
                            </div>
                        </div>
                        <a href="#contacto" className="group p-[10px] md:text-[1.5rem] text-[#F0EEEB] bg-[#141414] font-medium relative rounded-full inline-flex items-center gap-[10px] h-[51px] border border-transparent hover:text-[#141414] hover:bg-transparent hover:border-[#282828] transition duration-150 ease-[ease] active:scale-[0.97] motion-reduce:transition-none animate-enter-up [--enter-delay:660ms]">CONTACTAME<Arrowupderecha className="text-[#F0EEEB] group-hover:text-[#141414]"/></a>
                    </div>
                
                </div>
            </div>
        </section>
    )
}