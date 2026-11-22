import Image from "next/image";
import Arrowupderecha from "../../public/iconos/arrowupderecha";

export default function Projectsection(){
    return(
        <section className="w-full bg-[#F0EEEB] flex justify-center gap-[10px] items-center min-h-[1685px] noise relative" id="proyectos">
            <div className="w-[1200px] flex flex-col gap-[20px]">

                <div className="inline-flex gap-[3px] items-center relative">
                    <h2 className="font-bold text-[#282828]">PROYECTOS</h2> <span className="w-[28px] h-px bg-[#282828] block"></span>
                </div>

                <div className="p-[10px] flex justify-between content-between flex-wrap min-h-[1449px]">

                    <article className="border-1 border-[#9AA4B3] rounded-[24px] w-[533px]">
                        <Image src="/img/fondo-proyectos.png" height={290} width={531}/>
                        <div className="bg-[#EBEDF0] p-[20px] flex flex-col min-h-[339px] w-[531px] justify-between rounded-[24px]">
                            <h2 className="text-[1.5rem] font-bold text-[#141414]">Erick Portfolio</h2>
                            <p className="font-light text-[#282828]">
                                Landing page personal de estilo minimalista, diseñada para presentar mi perfil y proyectos mediante una interfaz limpia y moderna. Inspirada en tendencias actuales de diseño, combina una paleta de colores neutros, contrastes sutiles y una distribución visual equilibrada, desarrollada con tecnologías actuales.
                            </p>
                            <ul className="flex gap-[35px] text-[#141414]">
                                <li className=" w-[109px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">Next.js</li>
                                <li className=" w-[120px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">TailWind CSS</li>
                                <li className=" w-[109px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">Figma</li>
                            </ul>
                            <div className="pt-[10px] w-full border-t-1 border-black/20 flex relative">
                                <a href="" target="_blank" className="font-medium text-[#F0EEEB] bg-[#141414] rounded-[25px] p-[10px] inline-flex items-center gap-[10px] hover:text-[#141414] hover:bg-transparent hover:ring-1 hover:ring-[#282828]"> Ver en vivo <Arrowupderecha/> </a>
                            </div>
                        </div>
                    </article>

                    <article className="border-1 border-[#9AA4B3] rounded-[24px] w-[533px]">
                        <Image src="/img/fondo-proyectos.png" height={290} width={531}/>
                        <div className="bg-[#EBEDF0] p-[20px] flex flex-col min-h-[339px] w-[531px] justify-between rounded-[24px]">
                            <h2 className="text-[1.5rem] font-bold text-[#141414]">Venaltec - Sitio Web</h2>
                            <p className="font-light text-[#282828]">
                                Desarrolle un sitio web informativo para la empresa Grupo Venaltec empleando una arquitectura hibrida JAMstack y Headless capaz de poder gestionar su informacion tanto de Blog como eBooks consumiendo la api de WP mediante GraphQL
                            </p>
                            <ul className="flex gap-[35px] text-[#141414]">
                                <li className=" w-[109px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">Next.js</li>
                                <li className=" w-[120px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">TailWind CSS</li>
                                <li className=" w-[109px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">Figma</li>
                                <li className=" w-[109px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">WordPress</li>
                            </ul>
                            <div className="pt-[10px] w-full border-t-1 border-black/20 flex relative">
                                <a href="https://sitio-web-venaltec.vercel.app/" target="_blank" className="font-medium text-[#F0EEEB] bg-[#141414] rounded-[25px] p-[10px] inline-flex items-center gap-[10px] hover:text-[#141414] hover:bg-transparent hover:ring-1 hover:ring-[#282828]"> Ver en vivo <Arrowupderecha/> </a>
                            </div>
                        </div>
                    </article>

                    <article className="border-1 border-[#9AA4B3] rounded-[24px] w-[533px]">
                        <Image src="/img/fondo-proyectos.png" height={290} width={531}/>
                        <div className="bg-[#EBEDF0] p-[20px] flex flex-col min-h-[339px] w-[531px] justify-between rounded-[24px]">
                            <h2 className="text-[1.5rem] font-bold text-[#141414]">TalkNotes - Landing </h2>
                            <p className="font-light text-[#282828]">
                                Réplica visual de la landing page de TalkNotes, desarrollada desde cero con HTML, CSS3 y JavaScript, recreando su estructura, secciones y elementos visuales con un diseño moderno, limpio y adaptable a distintos dispositivos.
                            </p>
                            <ul className="flex gap-[35px] text-[#141414]">
                                <li className=" w-[109px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">HTML</li>
                                <li className=" w-[109px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">CSS3</li>
                                <li className=" w-[109px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">JavaScript</li>
                                <li className=" w-[109px] text-center text-nowrap px-[9px] py-[6px] bg-[#F0EEEB] border-1 border-[#282828] rounded-[25px] font-medium hover:text-[#F0EEEB] hover:bg-[#141414]">Figma</li>
                            </ul>
                            <div className="pt-[10px] w-full border-t-1 border-black/20 flex relative">
                                <a href="https://talknotes-liart.vercel.app/" target="_blank" className="font-medium text-[#F0EEEB] bg-[#141414] rounded-[25px] p-[10px] inline-flex items-center gap-[10px] hover:text-[#141414] hover:bg-transparent hover:ring-1 hover:ring-[#282828]"> Ver en vivo <Arrowupderecha/> </a>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
};