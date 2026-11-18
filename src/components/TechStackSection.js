import Astro from "../../public/stacktech/Astro";
import Css from "../../public/stacktech/Css";
import Html from "../../public/stacktech/Html";
import Js from "../../public/stacktech/Js";
import Next from "../../public/stacktech/Next";
import Tailwind from "../../public/stacktech/Tailwind";
import Figma from "../../public/stacktech/Figma";
import Mysql from "../../public/stacktech/Mysql";

export default function Techstacksection(){
    return(
        <section className="min-h-[193px] bg-[#EBEDF0] flex relative noise">
            <div className="bg-[#F0EEEB] w-full rounded-b-[100px] border-b-1 border-[#9AA4B3]  flex justify-center items-center">
                <div className="w-[1200px] flex justify-center min-h-[70px] border-red-700 items-center">
                    <ul className="flex justify-between w-full items-center">
                        <li><Html/></li>
                        <li><Css/></li>
                        <li><Js/></li>
                        <li><Next/></li>
                        <li><Tailwind/></li>
                        <li><Astro/></li>
                        <li><Figma/></li>
                        <li><Mysql/></li>
                    </ul>
                </div>
            </div>
        </section>
    );
};