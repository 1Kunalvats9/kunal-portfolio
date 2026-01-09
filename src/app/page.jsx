"use client";
import React from 'react';
import { Canvas } from "@react-three/fiber";
import Dog from "@/components/Dog";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      {/* 3D Background */}
      <Canvas
        id='canvas-elem'
        style={{
          pointerEvents: 'none',
          height: '100vh',
          width: '100vw',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 0 // Ensure it is behind content
        }}
      >
        <Dog />
      </Canvas>

      {/* Main Content */}
      <main className="relative z-10 w-full overflow-hidden">
        <NavBar />

        {/* Sections */}
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
