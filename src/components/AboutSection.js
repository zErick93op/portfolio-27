export default function Aboutsection(){
    return(
        <section className="bg-[#F0EEEB] min-h-auto relative noise py-[30px]" id="sobremi">
            <div className="bg-[#EBEDF0] min-h-[501px] md:mi-h-[531px]  rounded-b-[100px] border-b-1 border-[#9AA4B3] flex justify-center items-center py-[30px]">
                <div className="w-[1200px] flex flex-col gap-[30px] md:gap-[55px] min-h-[313px] md:min-h-[314px]">
                    <div className="flex flex-col gap-[20px] w-full">

                        <div className="w-full inline-flex items-center justify-center md:justify-start gap-[3px]">
                            <h2 className="font-bold text-[1.5rem] md:text-[1rem]">SOBRE MI</h2> <span className="w-[28px] h-px bg-[#282828] block"></span>
                        </div>
                        <div className="w-full flex justify-center">
                            <div className=" w-[358px] md:w-[648px]">
                                <p className="font-light text-[1rem] md:text-[1.3rem] text-center">Desarrollador de software enfocado en el desarrollo frontend, con capacidad para crear experiencias digitales modernas, atractivas y funcionales. Cuento también con conocimientos en soporte de TI, diagnóstico, mantenimiento y configuración de equipos informáticos, abarcando tanto el entorno de software como el de hardware.</p>
                            </div>
                        </div>

                    </div>

                    <div className="w-full flex justify-center ">
                        <div className="md:flex md:flex-col w-full md:w-[648px] gap-[10px] grid grid-cols-2 px-[35px] min-h-[126px]">

                            <ul className="contents font-medium md:flex md:justify-center gap-[41px]">
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-full md:w-fit text-center rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414] text-[0.5rem] md:text-[1rem] ">Git / GitHub</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-full md:w-fit text-center rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414] text-[0.5rem] md:text-[1rem] ">Tailwind CSS</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-full md:w-fit text-center rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414] text-[0.5rem] md:text-[1rem] ">Next.js</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-full md:w-fit text-center rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414] text-[0.5rem] md:text-[1rem] ">JavaScript</li>
                            </ul>
                        
                        
                            <ul className=" contents font-medium md:flex md:justify-center gap-[41px]">
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-full md:w-fit text-center rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]  text-[0.5rem] md:text-[1rem]">Python</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-full md:w-fit text-center rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]  text-[0.5rem] md:text-[1rem]">React</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-full md:w-fit text-center rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]  text-[0.5rem] md:text-[1rem]">MySQL</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-full md:w-fit text-center rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]  text-[0.5rem] md:text-[1rem]">UI/UX</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};