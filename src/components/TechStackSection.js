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
        <section className="min-h-[193px] bg-[#EBEDF0] flex noise relative">
            <div className="bg-[#F0EEEB] w-full rounded-b-[100px] border-b-1 border-[#9AA4B3] flex-col flex justify-center items-center">


                <div className="group w-[300px] sm:w-[500px] md:w-[650px] lg:w-[1000px] min-h-[70px] overflow-hidden marquee-mask flex items-center" data-reveal >

                    <div className="tech-track flex w-max flex-none animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none items-center">

                        <div className="flex min-h-[70px] w-[1200px] flex-none items-center justify-between">
                            <Html/>
                            <Css/>
                            <Js/>
                            <Next/>
                            <Tailwind/>
                            <Astro/>
                            <Figma/>
                            <Mysql/>
                        </div>

                            {/*Aqui Duplicamos el div con sus logos */}

                        <div className="flex min-h-[70px] w-[1200px] flex-none items-center justify-between" aria-hidden="true">
                            <Html/>
                            <Css/>
                            <Js/>
                            <Next/>
                            <Tailwind/>
                            <Astro/>
                            <Figma/>
                            <Mysql/>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};