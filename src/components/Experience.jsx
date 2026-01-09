
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ExperienceItem = ({ role, company, location, date, description, tags }) => (
    <div className="experience-item relative pl-8 md:pl-0 md:grid md:grid-cols-5 md:gap-10 mb-16 last:mb-0 group opacity-0 translate-y-8">

        {/* Date / Location Column */}
        <div className="hidden md:flex flex-col items-end md:col-span-1 text-right mt-1">
            <span className="text-white font-medium text-lg">{date}</span>
            <span className="text-slate-500 text-sm mt-1">{location}</span>
        </div>

        {/* Timeline Line */}
        <div className="hidden md:flex flex-col items-center md:col-span-1 relative">
            <div className="w-px h-full bg-indigo-500/20 group-last:h-0 absolute top-4"></div>
            <div className="w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)] z-10 scale-0 transition-transform duration-500 group-[.visible]:scale-100"></div>
        </div>

        {/* Content Column */}
        <div className="md:col-span-3 pb-8 md:pb-0 border-l border-indigo-500/20 pl-8 md:pl-0 md:border-l-0">
            <span className="md:hidden text-xs font-mono text-indigo-400 mb-2 block">{date} | {location}</span>
            <h3 className="text-2xl font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors">{role}</h3>
            <h4 className="text-lg text-slate-400 mb-4">{company}</h4>

            <ul className="list-none space-y-3 mb-6">
                {description.map((item, i) => (
                    <li key={i} className="text-slate-300 text-sm leading-relaxed flex items-start gap-3">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-indigo-500 shrink-0"></span>
                        {item}
                    </li>
                ))}
            </ul>

            <div className="flex flex-wrap gap-2">
                {tags && tags.map((tag, i) => (
                    <span key={i} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    </div>
);

const Experience = () => {
    const container = useRef();

    useGSAP(() => {
        const items = gsap.utils.toArray('.experience-item');

        items.forEach(item => {
            gsap.to(item, {
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    onEnter: () => item.classList.add('visible') // Trigger timeline dot
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out"
            });
        });

        gsap.from("#experience-title", {
            scrollTrigger: {
                trigger: "#experience-title",
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

    }, { scope: container });

    return (
        <section id="experience" ref={container} className="py-20 px-8 px-4 md:px-20 min-h-screen">
            <h2 id="experience-title" className="text-4xl md:text-6xl font-black text-white/20 mb-16 md:mb-24 text-center md:text-left select-none opacity-0">
                EXPERIENCE
            </h2>

            <div className="max-w-6xl mx-auto">
                <ExperienceItem
                    role="Freelancer Software Developer"
                    company="Infeed Medias"
                    location="Remote"
                    date="Sep 2025 – Present" // Assuming future date is intentional/typo from user data
                    description={[
                        "Responsible for software development of frontend and backend web applications, managing stakeholder relationships.",
                        "Integrating secure payment gateways and REST APIs, delivering scalable, production‑ready solutions.",
                        "Leveraged engineering principles in designing maintainable and efficient systems.",
                        "Tested Golang backend API endpoints to validate vector embeddings generation and data retrieval.",
                        "Applied AI tools to optimize workflow management."
                    ]}
                    tags={["Golang", "Vector DB", "Frontend", "Backend", "REST API"]}
                />

                <ExperienceItem
                    role="Frontend Developer"
                    company="Go For Gold"
                    location="Delhi"
                    date="Oct 2024 – Oct 2024"
                    description={[
                        "Developed the Go For Gold website using React JS and Tailwind CSS.",
                        "Delivered a responsive platform for global learners to join the ICPC Bootcamp."
                    ]}
                    tags={["React JS", "Tailwind CSS", "Responsive Design"]}
                />

                <ExperienceItem
                    role="Volunteer"
                    company="GDG Rishihood University"
                    location="Sonipat, Haryana"
                    date="Oct 2024"
                    description={[
                        "Volunteered at Google Developer Groups events."
                    ]}
                    tags={["Community", "Events"]}
                />
            </div>
        </section>
    );
};

export default Experience;
