
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ProjectCard = ({ title, type, description, tech, link, dataProject }) => (
    <div
        className="project-card group relative p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 title opacity-0 translate-y-8"
        data-project={dataProject}
    >
        <div className="flex justify-between items-start mb-4">
            <div>
                <span className="text-sm font-mono text-indigo-400 mb-2 block tracking-widest uppercase">{type}</span>
                <h3 className="text-3xl font-bold text-white group-hover:text-indigo-300 transition-colors">{title}</h3>
            </div>
            <a href={link} className="text-white/50 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                <i className="ri-arrow-right-up-line text-2xl"></i>
            </a>
        </div>

        <p className="text-slate-400 text-base leading-relaxed mb-6">
            {description}
        </p>

        <div className="flex flex-wrap gap-2">
            {tech.map((t, i) => (
                <span key={i} className="text-sm px-3 py-1 rounded-full bg-black/30 text-slate-300 border border-white/5">
                    {t}
                </span>
            ))}
        </div>
    </div>
);

const Projects = () => {
    const container = useRef();

    useGSAP(() => {
        const cards = gsap.utils.toArray('.project-card');

        gsap.to(cards, {
            scrollTrigger: {
                trigger: container.current,
                start: "top 80%",
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out"
        });

        gsap.from("#projects-title", {
            scrollTrigger: {
                trigger: "#projects-title",
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

    }, { scope: container });

    return (
        <section id="projects" ref={container} className="py-20 px-8 px-4 md:px-20 min-h-screen">
            <h2 id="projects-title" className="text-4xl md:text-6xl font-black text-white/20 mb-16 md:mb-24 text-center md:text-left select-none">
                PROJECTS
            </h2>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                <ProjectCard
                    title="Go For Gold"
                    type="Web Application"
                    description="A comprehensive platform for the ICPC Bootcamp, facilitating registration and information dissemination for global learners."
                    tech={["React", "Tailwind CSS", "Vite"]}
                    link=""
                    dataProject="go-for-gold"
                />

                <ProjectCard
                    title="Dory"
                    type="Backend Server and Mobile App"
                    description="An AI-powered Chrome extension designed to summarize documentation and enhance developer productivity."
                    tech={["JavaScript", "Chrome API", "AI Integration"]}
                    link="https://github.com/1Kunalvats9/dory-backend"
                    dataProject="dory"
                />

                <ProjectCard
                    title="Movie Recommendation System"
                    type="ML + Mobile App"
                    description="Developed a Netflix-style recommendation system using Python ML, vectorization, and cosine similarity to generate personalized movie suggestions, exposing the model via FastAPI and integrating it into a SwiftUI-based mobile application."
                    tech={["Python", "Machine Learning", "FastAPI", "SwiftUI"]}
                    link="https://github.com/1Kunalvats9/movie_recommendation_server"
                    dataProject="movie-rec"
                />

                <ProjectCard
                    title="Portfolio Website"
                    type="Personal"
                    description="A 3D interactive portfolio showcasing skills and projects with immersive scroll animations."
                    tech={["Next.js", "Three.js", "GSAP", "Tailwind"]}
                    link="https://github.com/1Kunalvats9/kunal-portfolio"
                    dataProject="portfolio"
                />
            </div>
        </section>
    );
};

export default Projects;
