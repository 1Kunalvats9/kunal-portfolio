
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Skills = () => {
    const container = useRef();

    const skills = [
        { name: "React JS", icon: "ri-reactjs-line" },
        { name: "Next JS", icon: "ri-nextjs-line" },
        { name: "Node JS", icon: "ri-nodejs-line" },
        { name: "Express JS", icon: "ri-server-line" },
        { name: "Golang", icon: "ri-google-line" },
        { name: "C++", icon: "ri-code-box-line" },
        { name: "Python", icon: "ri-terminal-box-line" },
        { name: "Java", icon: "ri-java-line" },
        { name: "JavaScript", icon: "ri-javascript-line" },
        { name: "SQL", icon: "ri-database-2-line" },
        { name: "MongoDB", icon: "ri-database-line" },
        { name: "PostgreSQL", icon: "ri-database-2-fill" },
        { name: "Redis", icon: "ri-server-fill" },
        { name: "Prisma", icon: "ri-triangle-line" }
    ];

    useGSAP(() => {
        const items = gsap.utils.toArray('.skill-item');

        gsap.to(items, {
            scrollTrigger: {
                trigger: container.current,
                start: "top 75%",
            },
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.05,
            ease: "back.out(1.7)"
        });

        gsap.from("#skills-title", {
            scrollTrigger: {
                trigger: "#skills-title",
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

    }, { scope: container });

    return (
        <section id="skills" ref={container} className="py-20 px-8 px-4 md:px-20 min-h-screen relative">
            <h2 id="skills-title" className="text-4xl md:text-6xl font-black text-white/20 mb-16 md:mb-24 text-center md:text-left select-none">
                CORE SKILLS
            </h2>

            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {skills.map((skill, index) => (
                    <div key={index} className="skill-item group flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-indigo-500/50 transition-all duration-300 opacity-0 translate-y-8 cursor-default">
                        <i className={`${skill.icon} text-5xl text-slate-400 group-hover:text-indigo-400 transition-colors mb-4`}></i>
                        <h3 className="text-lg font-semibold text-slate-200 group-hover:text-white transition-colors text-center">
                            {skill.name}
                        </h3>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
