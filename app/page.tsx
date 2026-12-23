"use client";
import Hero from "./components/Hero";
import useBlobity from "blobity/lib/react/useBlobity";
import { useEffect } from "react";
import PreLoader from "./components/PreLoader/PreLoader";
import { initialBlobityOptions } from "./lib/BlobityConfig";
import NavBar from "./components/NavBar";
import ScrollProgress from "./components/effects/ScrollProgress";
import Marquee from "./components/effects/Marquee";
import BackToTop from "./components/effects/BackToTop";
import StatsStrip from "./components/effects/StatsStrip";

import dynamic from "next/dynamic";
const Experience = dynamic(() => import("./components/Experience"));
const Projects = dynamic(() => import("./components/Projects"));
const Skills = dynamic(() => import("./components/Skills"));
const About = dynamic(() => import("./components/About"));
const Contact = dynamic(() => import("./components/Contact"));
const Footer = dynamic(() => import("./components/Footer"));

export default function Home() {
  useBlobity(initialBlobityOptions);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
    });
  }, []);

  return (
    <>
      <PreLoader />

      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-[#e4ded7] px-5 py-3 text-[13px] font-bold text-[#0E1016] transition focus:translate-y-0 focus:outline-none"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <NavBar />
      <BackToTop />

      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-col items-center justify-center focus:outline-none"
      >
        <Hero />
        <Marquee />
        <StatsStrip />
        <Experience />
        <Projects />
        <Skills />
        <About />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
