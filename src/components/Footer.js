export default function Footer(){
    return (
        <footer className="w-full bg-[#EBEDF0]  flex py-2.5 justify-center noise relative border-t-1 border-[#9AA4B3]/20 px-[24px] md:px-[120px]">
            <div className=" w-full md:w-[1200px] flex justify-between relative">
                <div className="inline-flex items-center gap-[23px] bg-[#EBEDF0] px-[10px] py-[5px] rounded-[25px]">
                    <span className="font-light text-[#141414] text-[.5rem] md:text-[1rem]">© 2026 Erick</span>
                </div>
                <div className="inline-flex items-center gap-[10px] font-light text-[#141414] text-[.5rem] md:text-[1rem] ">
                    <a className="hover:text-[#141414]/60" href="#inicio">Inicio</a>
                    <span>/</span>
                    <a className="hover:text-[#141414]/60" href="#sobremi">Sobre mi</a>
                    <span>/</span>
                    <a className="hover:text-[#141414]/60" href="#proyectos">Proyectos</a>
                </div>
            </div>
        </footer>
    )
}