
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();
        tl.fromTo(heroRef.current.querySelectorAll(".hero-text"),
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.15, duration: 1, ease: "power3.out", delay: 0.5 }
        );
    }, []);

    return (
        <section id="hero" className="flex items-center justify-start min-h-screen px-4 md:px-20 pt-20" ref={heroRef}>
            <div className="relative z-10 w-full max-w-4xl">
                <h2 className="hero-text text-xl md:text-2xl font-light text-slate-400 mb-4 tracking-wide">
                    HELLO, I'M
                </h2>
                <h1 className="hero-text text-6xl md:text-9xl font-bold leading-none mb-6 tracking-tighter text-white mix-blend-difference">
                    KUNAL <br /> VATS
                </h1>
                <div className="hero-text h-[1px] w-24 bg-indigo-500 mb-6"></div>
                <p className="hero-text text-xl md:text-3xl text-slate-300 max-w-2xl font-light leading-relaxed">
                    Full Stack & <span className="text-white font-semibold">AI Engineer</span>
                </p>
                <p className="hero-text text-sm md:text-base text-slate-500 mt-4 max-w-lg">
                    Crafting intelligent software solutions with React, Go, and AI.
                </p>
            </div>
        </section>
    );
};

export default Hero;
