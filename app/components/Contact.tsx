"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Glow from "./effects/Glow";
import { monaSans } from "../fonts/monaSans";
import "./animations/animate.css";
import AnimatedBody from "./animations/AnimatedBody";
import AnimatedTitle from "./animations/AnimatedTitle";
import AnimatedWords2 from "./animations/AnimatedWords2";
import { motion } from "framer-motion";
import heartIcon from "../../public/heart icon.png";

const EMAIL = "logavasua@gmail.com";

const Contact = () => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  // Clipboard API first; fall back to a hidden textarea for older or restricted browsers.
  const writeToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      return true;
    } catch {
      const area = document.createElement("textarea");
      area.value = EMAIL;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(area);
      return ok;
    }
  };

  const copyEmail = async () => {
    setStatus((await writeToClipboard()) ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <motion.section
      className="relative z-10 flex h-[85vh] w-full items-center justify-center overflow-hidden bg-[#0E1016] bg-cover bg-center py-16 md:h-[80vh] md:py-20 lg:h-[90vh] lg:pt-0 lg:pb-28"
      id="contact"
      initial="initial"
      animate="animate"
    >
      <Glow className="-left-40 top-[10%]" />
      <Glow className="-right-40 bottom-[5%]" color="teal" />
      <div className="relative mx-auto flex w-[90%] flex-col items-center justify-center pt-10 md:pt-0">
        <div
          className={`flex flex-col items-start justify-center ${monaSans.className} relative w-full sm:items-center lg:max-w-[1440px] `}
        >
          <AnimatedWords2
            title={"Let's Talk"}
            style={
              "flex max-w-[500px] flex-col items-start text-left text-[150px] font-extrabold uppercase leading-[0.9em] text-[#e4ded7] sm:max-w-full sm:flex-row sm:items-center sm:justify-center sm:text-center sm:text-[170px] md:text-[200px] lg:text-center lg:text-[270px] xl:text-[390px]"
            }
          />
          <Image
            src={heartIcon}
            alt="Heart Icon"
            className="heartbeat md:-bottom-18 absolute -bottom-5 left-64 w-[120px] sm:-bottom-14 sm:left-[40%] md:left-[40%] md:w-[150px] lg:-bottom-16 lg:left-[42%] lg:w-[230px]"
          />
        </div>

        <div className="mt-20 flex w-full flex-col items-end justify-center gap-16 sm:mt-32 sm:gap-12 md:mt-40 md:flex-row md:items-start md:justify-between lg:mt-12 lg:max-w-[1440px]">
          <div className=" flex w-[350px] max-w-[90%] flex-col items-end text-right text-[14px] font-semibold uppercase text-[#e4ded7] sm:w-[350px] sm:text-[14px] md:w-[310px] md:items-start md:text-left md:text-[16px] lg:w-[420px] lg:text-[16px]">
            <AnimatedBody
              text={
                "Got a question, proposal, project, or want to work together on something?"
              }
              className={
                "-mb-1 inline-block overflow-hidden pt-1 sm:-mb-2 md:-mb-3 lg:-mb-4"
              }
            />
            <Link
              href="mailto:logavasua@gmail.com?subject=Let%27s%20work%20together&amp;body=Hello%2C%20I%27d%20like%20to%20work%20with%20you%20on%20a%20project.%20Please%20get%20in%20touch%20when%20you%20can."
              target="_blank"
              aria-label="Send me an email"
              className="mt-1 w-[147px] flex-1 underline underline-offset-2 hover:no-underline sm:mt-2 sm:w-[147px] md:mt-3 md:w-[170px] lg:mt-4"
            >
              <AnimatedBody text={"Send me an email"} className={""} />
            </Link>
            <div className="mt-5 flex flex-wrap justify-end gap-3 md:justify-start">
            <a
              href="/Logavasu_A_Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#e4ded7] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E1016] transition duration-300 hover:bg-[#c9954a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4ded7]"
            >
              Download résumé <span aria-hidden="true">↓</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e4ded7] transition duration-300 hover:border-[#6ea8ff] hover:bg-[#6ea8ff]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4ded7]"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  status === "copied"
                    ? "bg-[#65d6c0]"
                    : status === "failed"
                    ? "bg-[#ff7a7a]"
                    : "bg-[#6ea8ff]"
                }`}
              />
              {status === "copied"
                ? "Copied to clipboard"
                : status === "failed"
                ? "Copy failed, use the link"
                : "Copy email"}
            </button>
            </div>
          </div>

          <div className="flex gap-10 text-[16px] font-bold text-[#e4ded7]  sm:gap-14 sm:text-[24px] md:gap-10 md:text-[16px] lg:gap-20 lg:text-[28px]">
            <Link
              href="tel:+919789508283"
              target="_blank"
              aria-label="Call me"
              className="group relative"
            >
              <AnimatedTitle
                text={"CALL"}
                className={
                  "text-[16px] font-bold text-[#e4ded7] sm:text-[20px] md:text-[16px] lg:text-[28px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#6ea8ff] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
            <Link
              href="https://github.com/Logavasu-A"
              target="_blank"
              aria-label="View GitHub Profile"
              className="group relative"
            >
              <AnimatedTitle
                text={"GITHUB"}
                className={
                  "text-[16px] font-bold text-[#e4ded7] sm:text-[20px] md:text-[16px] lg:text-[28px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#6ea8ff] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/logavasu"
              target="_blank"
              aria-label="View LinkedIn Profile"
              className="group relative"
            >
              <AnimatedTitle
                text={"LN"}
                className={
                  "text-[16px] font-bold text-[#e4ded7] sm:text-[20px] md:text-[16px] lg:text-[28px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#6ea8ff] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
