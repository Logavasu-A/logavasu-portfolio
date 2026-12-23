import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedBody from "./animations/AnimatedBody";

const Footer = () => {
  return (
    <motion.section
      className="w-full border-t-2 border-[#e4ded7]/30 bg-[#0E1016] pb-40 pt-8 font-bold uppercase"
      initial="initial"
      animate="animate"
    >
      <motion.div className="mx-auto flex w-[90%] flex-row items-center justify-between text-center text-[12px] text-[#e4ded7] sm:text-[12px] md:text-[14px] lg:max-w-[1440px] lg:text-[14px]">
        <AnimatedBody text={"Copyright 2026"} className={"m-0 p-0"} />
        <div className="flex flex-col sm:flex-row  sm:gap-1 md:gap-2">
          <AnimatedBody
            text={"Design & Development by"}
            className={"m-0 p-0"}
          />
          <Link
            href="https://www.linkedin.com/in/logavasu"
            target="_blank"
            aria-label="Logavasu's LinkedIn Profile"
          >
            <span className="underline underline-offset-2 hover:no-underline">
              <AnimatedBody text={"LOGAVASU A"} className={"m-0 p-0"} />
            </span>{" "}
          </Link>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Footer;
