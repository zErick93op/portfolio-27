export default function Footer(){
    return (
        <footer className="w-full bg-[#EBEDF0]  flex py-2.5 px-[120px] justify-center noise relative border-t-1 border-[#9AA4B3]/20">
            <div className=" w-full md:w-[1200px] flex justify-between relative">
                <div className="inline-flex items-center gap-[23px] bg-[#EBEDF0] px-[10px] py-[5px] rounded-[25px]">
                    <span className="font-light text-[#141414]">© 2026 Erick</span>
                </div>
                <div className="inline-flex items-center gap-[10px] font-light text-[#141414]">
                    <a href="#inicio">Inicio</a>
                    <span>/</span>
                    <a href="#sobremi">Sobre mi</a>
                    <span>/</span>
                    <a href="#proyectos">Proyectos</a>
                </div>
            </div>
        </footer>
    )
}