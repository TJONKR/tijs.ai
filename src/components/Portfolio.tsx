"use client";

import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Character } from "./Character";

const projects = [
  {
    title: "Project Alpha",
    desc: "Full-stack web app",
    color: "#FF6B35",
    link: "#",
  },
  {
    title: "Project Beta",
    desc: "Mobile experience",
    color: "#4ECDC4",
    link: "#",
  },
  {
    title: "Project Gamma",
    desc: "AI-powered tool",
    color: "#FFE66D",
    link: "#",
  },
  {
    title: "Project Delta",
    desc: "Creative experiment",
    color: "#F38181",
    link: "#",
  },
];

export default function Portfolio() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div
      className="relative h-screen w-screen overflow-hidden select-none"
      style={{ background: "#F5F0EB" }}
    >
      {/* Grain overlay */}
      <div className="grain" />

      {/* Warm spotlight glow */}
      <div className="spotlight" />

      {/* Header */}
      <header className="absolute top-8 left-10 z-10">
        <h1
          className="text-7xl font-black tracking-[-0.04em] leading-none"
          style={{ fontFamily: "var(--font-display)" }}
        >
          TIJS
        </h1>
        <p
          className="text-sm mt-2 tracking-[0.25em] uppercase opacity-40 font-medium"
          style={{ fontFamily: "var(--font-body)" }}
        >
          developer &middot; creator
        </p>
      </header>

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-[1]">
        <Canvas camera={{ position: [0, 0.05, 1.8], fov: 45 }} dpr={[1, 2]}>
          <color attach="background" args={["#F5F0EB"]} />
          <fog attach="fog" args={["#F5F0EB", 4, 12]} />

          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1.4} />
          <directionalLight
            position={[-3, 2, -2]}
            intensity={0.25}
            color="#4ECDC4"
          />
          <pointLight
            position={[0, -2, 1]}
            intensity={0.15}
            color="#FF6B35"
          />

          <Suspense fallback={null}>
            <Character isOpen={isOpen} onClick={handleToggle} />
            <ContactShadows
              position={[0, -1.2, 0]}
              opacity={0.2}
              scale={3}
              blur={2.5}
              far={4}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Click instruction */}
      <div
        className="absolute bottom-20 left-1/2 z-10 pointer-events-none"
        style={{
          transform: "translateX(-50%)",
          opacity: isOpen ? 0 : 1,
          transition: "opacity 0.6s ease",
        }}
      >
        <p
          className="text-xs tracking-[0.35em] uppercase instruction-pulse"
          style={{ fontFamily: "var(--font-body)" }}
        >
          click my head
        </p>
      </div>

      {/* Project Cards */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 flex justify-center pb-8 gap-4 flex-wrap max-w-3xl mx-auto px-6"
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
      >
        {projects.map((project, i) => (
          <a
            key={project.title}
            href={project.link}
            className="project-card block"
            style={{
              transform: isOpen
                ? "translateY(0) scale(1)"
                : "translateY(60px) scale(0.8)",
              opacity: isOpen ? 1 : 0,
              transitionDelay: isOpen ? `${200 + i * 100}ms` : "0ms",
            }}
          >
            <div
              className="project-card-inner w-40 rounded-2xl p-4 flex flex-col gap-2 border-2 border-black/[0.04]"
              style={{
                backgroundColor: project.color,
                boxShadow: "0 8px 24px rgba(26,26,46,0.08)",
              }}
            >
              <h3
                className="text-sm font-bold text-[#1a1a2e]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {project.title}
              </h3>
              <p
                className="text-xs text-[#1a1a2e]/60 leading-relaxed"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {project.desc}
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Bottom right contact */}
      <div className="absolute bottom-8 right-10 z-10">
        <a
          href="mailto:hello@tijs.ai"
          className="text-xs tracking-[0.2em] uppercase opacity-25 hover:opacity-80 transition-opacity duration-300"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Get in touch &rarr;
        </a>
      </div>
    </div>
  );
}
