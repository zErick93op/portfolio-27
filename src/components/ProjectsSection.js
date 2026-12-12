'use client'

import ProjectsCards from "./ProjectsCards";

const slidestalk = [

    {
        src: '/talknotes/talknotes1.webp',
        alt: 'Inicio Talk 1'
    },
    {
        src: '/talknotes/talknotes2.webp',
        alt: 'Inicio Talk 2'
    },
    {
        src: '/talknotes/talknotes3.webp',
        alt: 'Inicio Talk 3'
    },
    {
        src: '/talknotes/talknotes4.webp',
        alt: 'Inicio Talk 3'
    }
]

const slidesvenaltec = [

    {
        src: '/venaltec/venaltec1.webp',  
        alt: 'Inicio Venaltec 1'
    },
    {
        src: '/venaltec/venaltec2.webp',
        alt: 'Inicio Venaltec 2'
    },
    {
        src: '/venaltec/venaltec3.webp',
        alt: 'Inicio Venaltec 3'
    },
    {
        src: '/venaltec/venaltec4.webp',     
        alt: 'Inicio Venaltec 4'   
    }

]

const slidesfolio = [ 
    {
        src: '/portfolio/1folio.webp', 
        alt: 'Inicio Portafolio 1' 
    },
    {
        src: '/portfolio/2folio.webp',
        alt: 'Inicio Portafolio 2' 
    },
    {
        src: '/portfolio/3folio.webp',
        alt: 'Inicio Portafolio 3'
    }

]


export default function Projectsection(){



    return(
        <section className="w-full bg-[#F0EEEB] flex justify-center gap-[10px] items-center min-h-[1685px] noise relative py-[30px]" id="proyectos">
            <div className="w-[1200px] flex flex-col gap-[20px] ">

                <div className="inline-flex gap-[3px] items-center relative justify-center md:justify-start" data-reveal>
                    <h2 className="font-bold text-[#282828] text-[1.5rem] md:text-[1rem] ">PROYECTOS</h2> <span className="w-[28px] h-px bg-[#282828] block"></span>
                </div>

                <div className="p-[10px] md:p-0 flex justify-center xl:justify-between content-between flex-wrap gap-[87px]  min-h-[1449px]">


                    <ProjectsCards slide={slidesfolio} title="Erick Portfolio" delayClass="[--reveal-delay:140ms]" text="Landing page personal de estilo minimalista, diseñada para presentar mi perfil y proyectos mediante una interfaz limpia y moderna. Inspirada en tendencias actuales de diseño, combina una paleta de colores neutros, contrastes sutiles y una distribución visual equilibrada, desarrollada con tecnologías actuales." href="https://portfolio-27-three.vercel.app/" techs={[{name: "Next.js" , className: " w-fit md:w-[109px]"}, {name: "Tailwind CSS", className: "w-[120px]"}, {name: "Figma", className: "w-[109px]"}]} />

                    <ProjectsCards slide={slidesvenaltec} title="Venaltec - Sitio Web" delayClass="[--reveal-delay:280ms]" techs={[{name: "Next.js", className: " w-fit md:w-[109px]"}, {name: "Tailwind CSS", className: "w-[120px]"}, {name: "Figma", className: " w-fit md:w-[109px]"}, {name: "WordPress", className: " w-fit md:w-[109px]"}]} text="Desarrolle un sitio web informativo para la empresa Grupo Venaltec empleando una arquitectura hibrida JAMstack y Headless capaz de poder gestionar su informacion tanto de Blog como eBooks consumiendo la api de WP mediante GraphQL" href="https://sitio-web-venaltec.vercel.app/"/>

                    <ProjectsCards slide={slidestalk} title="TalkNotes - Landing" delayClass="[--reveal-delay:420ms]" techs={[{name: "HTML", className: " w-fit md:w-[109px]"}, { name: "CSS3", className: " w-fit md:w-[109px]"},{ name: "JavaScript", className: " w-fit md:w-[109px]"},{ name: "Figma", className: " w-fit md:w-[109px]"}]} text="Réplica visual de la landing page de TalkNotes, desarrollada desde cero con HTML, CSS3 y JavaScript, recreando su estructura, secciones y elementos visuales con un diseño moderno, limpio y adaptable a distintos dispositivos." href="https://talknotes-liart.vercel.app/"/>


                </div>
            </div>
        </section>
    );
};