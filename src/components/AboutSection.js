export default function Aboutsection(){
    return(
        <section className="bg-[#F0EEEB] relative noise" id="sobremi">
            <div className="bg-[#EBEDF0] min-h-[531px] rounded-b-[100px] border-b-1 border-[#9AA4B3] flex justify-center items-center">
                <div className="w-[1200px] mim-h-[314px] flex flex-col gap-[55px]">
                    <div className="flex flex-col gap-[20px]">
                        <div className="w-full inline-flex items-center gap-[3px]">
                            <h2 className="font-bold">SOBRE MI</h2> <span className="w-[28px] h-px bg-[#282828] block"></span>
                        </div>
                        <div className="w-full flex justify-center">
                            <div className="w-[648px]">
                                <p className="font-light text-[1.3rem]">Desarrollador de software enfocado en el desarrollo frontend, con capacidad para crear experiencias digitales modernas, atractivas y funcionales. Cuento también con conocimientos en soporte de TI, diagnóstico, mantenimiento y configuración de equipos informáticos, abarcando tanto el entorno de software como el de hardware.</p>
                            </div>
                        </div>
                    </div>
                    <div className="w-full flex justify-center">
                        <div className="flex flex-col w-[648px] gap-[20px]">
                            <ul className="font-medium flex justify-center gap-[41px]">
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-fit rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]">Git / GitHub</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-fit rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]">Tailwind CSS</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-fit rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]">Next.js</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-fit rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]">JavaScript</li>
                            </ul>
                        
                        
                            <ul className="font-medium flex justify-center gap-[41px]">
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-fit rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]">Python</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-fit rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]">React</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-fit rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]">MySQL</li>
                                <li className="px-[9px] py-[6px] border-1 border-[#282828] w-fit rounded-[25px] bg-[#F0EEEB] hover:text-[#F0EEEB] hover:bg-[#141414]">UI/UX</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};