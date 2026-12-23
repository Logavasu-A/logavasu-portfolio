"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#experience", label: "Experience", mobileLabel: "Exp." },
  { href: "#projects", label: "Projects", mobileLabel: "Proj." },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const NavBar = () => {
  const [active, setActive] = useState("#home");

  // Highlight the section currently crossing the middle of the viewport.
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    navItems.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(href);
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-0 right-0 z-50 mx-auto grid w-[calc(100vw-1.5rem)] max-w-[580px] grid-cols-6 items-center rounded-xl border border-white/10 bg-[#07070a]/90 p-1 text-[#e4ded7] shadow-2xl backdrop-blur-md sm:bottom-8 sm:p-2"
    >
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={(e) => handleClick(e, item.href)}
          data-blobity-magnetic="false"
          aria-label={`Scroll to ${item.label} section`}
          aria-current={active === item.href ? "true" : undefined}
          className={`flex min-h-[44px] items-center justify-center rounded-lg px-1 text-center text-[11px] font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4ded7] hover:bg-white/10 sm:px-2 sm:text-[13px] ${
            active === item.href
              ? "bg-white/[0.12] text-white shadow-[inset_0_-2px_0_#6ea8ff]"
              : "text-[#e4ded7]/70 hover:text-white"
          }`}
        >
          {item.mobileLabel ? (
            <>
              <span className="sm:hidden">{item.mobileLabel}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </>
          ) : (
            item.label
          )}
        </Link>
      ))}
    </nav>
  );
};

export default NavBar;
