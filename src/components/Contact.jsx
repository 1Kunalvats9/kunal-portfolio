
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Contact = () => {
    const container = useRef();

    useGSAP(() => {
        gsap.from(".contact-reveals", {
            scrollTrigger: {
                trigger: container.current,
                start: "top 75%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });
    }, { scope: container });

    return (
        <section id="contact" ref={container} className="min-h-screen flex flex-col items-center justify-center py-20 px-8 text-center">
            <h2 className="contact-reveals text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter">
                LET'S BUILD <br />SOMETHING AMAZING
            </h2>

            <p className="contact-reveals text-slate-400 text-lg md:text-xl max-w-2xl mb-12 font-light">
                Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="contact-reveals flex flex-col md:flex-row items-center gap-6">
                <a
                    href="mailto:kunalvats2004@gmail.com"
                    className="group flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-indigo-500 hover:text-white transition-all duration-300"
                >
                    <i className="ri-mail-send-line text-xl"></i>
                    <span>kunalvats2004@gmail.com</span>
                </a>

                <a
                    href="tel:+918076044719"
                    className="group flex items-center gap-3 px-8 py-4 border border-white/20 text-white rounded-full font-medium hover:border-indigo-500 hover:text-indigo-400 transition-all duration-300"
                >
                    <i className="ri-phone-line text-xl"></i>
                    <span>+91 80760 44719</span>
                </a>
            </div>

            <div className="contact-reveals mt-20 flex gap-8 text-3xl text-slate-500">
                <a href="https://github.com/kunalvats-dev" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><i className="ri-github-fill"></i></a>
                <a href="https://linkedin.com/in/kunalvats-dev" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><i className="ri-linkedin-fill"></i></a>
                <a href="https://twitter.com/kunalvats_dev" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><i className="ri-twitter-x-fill"></i></a>
            </div>
        </section>
    );
};

export default Contact;
