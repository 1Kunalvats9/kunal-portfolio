
const About = () => {
    return (
        <section id="about" className="flex items-center justify-center min-h-[50vh] py-20 px-8">
            <div className="max-w-4xl text-center md:text-left backdrop-blur-md bg-white/5 p-10 rounded-2xl border border-white/10 shadow-2xl">
                <h4 className="text-xs font-bold tracking-widest text-indigo-400 mb-4 bg-indigo-900/30 inline-block px-3 py-1 rounded-full border border-indigo-700/30">
                    PROFESSIONAL SUMMARY
                </h4>
                <p className="text-lg md:text-2xl leading-relaxed text-slate-300 font-light">
                    Recent Bachelor of Technology student in <span className="text-white font-medium">Computer Science and AI</span> with a strong foundation in software development, data structures, and algorithms.
                </p>
                <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent my-8"></div>
                <p className="text-base md:text-lg text-slate-400 leading-relaxed">
                    Completed coursework and projects in full-stack development, backend engineering, and AI-powered semantic search systems. Eager to leverage analytical abilities to solve complex problems and deliver innovative software solutions that drive impact in a dynamic software engineering environment.
                </p>
            </div>
        </section>
    );
};

export default About;
