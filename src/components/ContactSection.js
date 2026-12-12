import Iconomanos from "../../public/iconos/icono-manos";
import { Mail } from "lucide-react";

export default function Contactsection(){
    return(
        <section className="w-full bg-[#F0EEEB] min-h-[627px] relative noise" id="contacto">
            <div className="w-full bg-[#EBEDF0] rounded-t-[100px] border-t-1 border-[#9AA4B3] flex justify-center items-center min-h-[627px]">
                <div className="w-[1200px] flex justify-center px-[35px]">
                    <div className=" w-full md:w-[493px] min-h-[472px] flex flex-col items-center justify-center gap-[35px] md:gap-[74px]">
                        <div className="flex flex-col items-center">
                            <div className="w-[156px] h-[156px] bg-[#F0EEEB] border-1 border-[#9AA4B3] rounded-full flex justify-center items-center" data-reveal>
                                <Iconomanos className="relative"/>
                            </div>
                        </div>
                        <h4 className="font-bold text-[2rem] md:text-[2.5rem] bg-linear-to-r from-[#282828] from-40%  to-[#141414]/50  bg-clip-text text-transparent text-center [--reveal-delay:140ms]" data-reveal>Háblame de tu próximo proyecto</h4>

                        <ul className="flex gap-[33px] relative flex-col md:flex-row [--reveal-delay:280ms]" data-reveal>
                            <li className="font-medium text-[#F0EEEB] bg-[#141414] px-[30px] py-[20px] rounded-[25px] inline-flex gap-[10px] hover:text-[#141414] hover:bg-transparent hover:ring-1 hover:ring-[#282828] group transition duration-150 ease-[ease] active:scale-[0.97] motion-reduce:transition-none"><Mail className="text-[#F0EEEB] transition-colors duration-150 ease-[ease] group-hover:text-[#141414] motion-reduce:transition-none"/><a href="mailto:ericklarreacarlos@outlook.com">Email Me</a></li>

                            <li className="font-medium text-[#141414] border-1 border-[#141414] px-[30px] py-[20px] rounded-[25px] hover:text-[#F0EEEB] hover:bg-[#141414] text-center transition duration-150 ease-[ease] active:scale-[0.97] motion-reduce:transition-none"><a href="https://api.whatsapp.com/send/?phone=51982471341&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};