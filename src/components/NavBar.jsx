
import Link from 'next/link';
import { useState } from 'react';

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 backdrop-blur-sm bg-black/10">
            <div className="text-2xl font-bold tracking-tighter mix-blend-difference z-50 relative">
                KV.
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide mix-blend-difference">
                <Link href="#about" className="hover:text-white/60 transition-colors">ABOUT</Link>
                <Link href="#experience" className="hover:text-white/60 transition-colors">EXPERIENCE</Link>
                <Link href="#skills" className="hover:text-white/60 transition-colors">SKILLS</Link>
                <Link href="#projects" className="hover:text-white/60 transition-colors">PROJECTS</Link>
                <Link href="#contact" className="hover:text-white/60 transition-colors">CONTACT</Link>
            </div>

            {/* Mobile Menu Icon */}
            <div
                className="md:hidden text-2xl z-50 relative cursor-pointer text-white"
                onClick={toggleMenu}
            >
                <i className={isOpen ? "ri-close-line" : "ri-menu-3-line"}></i>
            </div>

            {/* Mobile Overlay Menu */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center space-y-8 text-2xl font-light tracking-wide text-white md:hidden">
                    <Link href="#about" onClick={closeMenu} className="hover:text-indigo-400 transition-colors">About</Link>
                    <Link href="#experience" onClick={closeMenu} className="hover:text-indigo-400 transition-colors">Experience</Link>
                    <Link href="#skills" onClick={closeMenu} className="hover:text-indigo-400 transition-colors">Skills</Link>
                    <Link href="#projects" onClick={closeMenu} className="hover:text-indigo-400 transition-colors">Projects</Link>
                    <Link href="#contact" onClick={closeMenu} className="hover:text-indigo-400 transition-colors">Contact</Link>
                </div>
            )}
        </nav>
    );
};

export default NavBar;
