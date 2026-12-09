
import React, { useEffect, useMemo, useState } from "react";
import ParticlesBackground from "../components/ParticlesBackground";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import avator from "../assets/avator.png";
const socials = [
  {
    Icon: FaXTwitter,
    label: "X",
    href: "https://x.com/ShibSankar0x",
  },
  {
    Icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shib-sankar-dandi-006b05293/",
  },
  {
    Icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/Shibsankar2004",
  },
];
const roles = [
  "Web Developer",
  "MERN Stack Developer",
  "Software Developer",
  "Front-end Developer",
  "Back-end Developer",
  "React Developer",
  "AI/ML Developer",
];
const glowVariants = {
  initial: {
    scale: 1,
    y: 0,
    filter: "drop-shadow(0 0 0 rgba(0,0,0,0))",
  },
  hover: {
    scale: 1.2,
    y: -3,
    filter:
      "drop-shadow(0 0 5px rgba(13,88,204,0.9)) drop-shadow(0 0 18px rgba(16,185,129,0.8))",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 15,
    },
  },
  tap: {
    scale: 0.95,
    y: 0,
    transition: {
      duration: 0.08,
    },
  },
};

export default function Home() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const currentRole = useMemo(() => roles[index], [index]);
  useEffect(() => {
    let timeout;

    if (!deleting && subIndex < currentRole.length) {
      timeout = setTimeout(() => {
        setSubIndex((prev) => prev + 1);
      }, 75);
    } else if (!deleting && subIndex === currentRole.length) {
      timeout = setTimeout(() => {
        setDeleting(true);
      }, 1200);
    } else if (deleting && subIndex > 0) {
      timeout = setTimeout(() => {
        setSubIndex((prev) => prev - 1);
      }, 40);
    } else if (deleting && subIndex === 0) {
      timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % roles.length);
      }, 200);
    }

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, currentRole]);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      <ParticlesBackground />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="
            absolute top-32 -left-32
            w-[70vw] sm:w-[50vw] md:w-[40vw]
            h-[70vw] sm:h-[50vw] md:h-[40vw]
            max-w-[500px] max-h-[500px]
            rounded-full
            bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2]
            opacity-30 sm:opacity-20 md:opacity-10
            blur-[100px] sm:blur-[130px] md:blur-[150px]
            animate-pulse
          "
        />

        <div
          className="
            absolute bottom-0 right-0
            w-[70vw] sm:w-[50vw] md:w-[40vw]
            h-[70vw] sm:h-[50vw] md:h-[40vw]
            max-w-[500px] max-h-[500px]
            rounded-full
            bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2]
            opacity-30 sm:opacity-20 md:opacity-10
            blur-[100px] sm:blur-[130px] md:blur-[150px]
            animate-pulse
          "
        />
      </div>
      <div
        className="
          relative z-10
          min-h-screen w-full
          max-w-7xl mx-auto
          px-4 sm:px-6 lg:px-8
          grid grid-cols-1 lg:grid-cols-2
          gap-4 lg:gap-0
        "
      >
        <div
          className="
            flex flex-col justify-center
            min-h-screen
            text-center lg:text-left
            py-28 lg:py-16
            min-w-0
          "
        >
          <div className="w-full mx-auto lg:mx-0 max-w-full lg:pr-6 min-w-0">

            <motion.div
              className="
                mb-3
                text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl
                font-semibold text-white tracking-wide
                min-h-[1.6em]
              "
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span>{currentRole.substring(0, subIndex)}</span>

              <span
                className="
                  inline-block w-[2px] ml-1
                  bg-white animate-pulse align-middle
                "
                style={{ height: "1em" }}
              />
            </motion.div>
            <motion.h1
              className="
                w-full
                text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl
                font-bold text-transparent bg-clip-text
                bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]
                drop-shadow-lg
              "
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Hello, I'm

              <span
                className="
                  block mt-2
                  text-white font-bold
                  text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl
                  leading-tight
                  whitespace-normal
                  break-words
                "
              >
                Shib Sankar Dandi
              </span>
            </motion.h1>
            <motion.p
              className="
                mt-6
                text-base sm:text-lg md:text-xl
                text-gray-300
                max-w-2xl mx-auto lg:mx-0
                leading-relaxed
              "
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              I transform ideas into innovative digital solutions by combining
              modern web technologies, full-stack development, and emerging
              AI/ML concepts. Passionate about building responsive, scalable,
              and high-performance applications that solve real-world problems.
            </motion.p>
            <motion.div
              className="
                mt-10
                flex flex-wrap items-center
                justify-center lg:justify-start
                gap-4 sm:gap-6
              "
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <a
                href="#projects"
                className="
                  px-6 py-3 rounded-full
                  font-medium text-base sm:text-lg text-white
                  bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]
                  shadow-lg
                  hover:scale-105 hover:shadow-emerald-500/30
                  transition-all duration-300
                "
              >
                View My Work
              </a>

              <a
                href="/resume.pdf"
                download
                className="
                  px-6 py-3 rounded-full
                  text-base sm:text-lg font-medium text-black
                  bg-white hover:bg-gray-200
                  shadow-lg hover:scale-105
                  transition-all duration-300
                "
              >
                My Resume
              </a>
            </motion.div>
            <motion.div
              className="
                mt-10
                flex gap-6
                text-2xl md:text-3xl
                justify-center lg:justify-start
              "
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              {socials.map(({ Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  variants={glowVariants}
                  initial="initial"
                  whileHover="hover"
                  whileTap="tap"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Icon />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
        <div
          className="
            relative hidden lg:flex
            items-center justify-center
            min-h-screen min-w-0
            overflow-visible
          "
        >
          <div
            className="
              absolute
              top-1/2
              -translate-y-1/2
              right-[-20px]
              w-[min(42vw,680px)]
              h-[90vh]
              flex items-center justify-center
              z-10
            "
          >
            <div
              className="
                absolute
                top-1/2 left-1/2
                -translate-x-1/2
                -translate-y-1/2
                w-[75%]
                h-[75%]
                rounded-full
                blur-[55px]
                opacity-60
                pointer-events-none
                z-0
              "
              style={{
                background:
                  "radial-gradient(ellipse, #00bf8f 0%, #1cd8d2 40%, #302b63 75%, transparent 100%)",
              }}
            />

            
            <motion.img
              src={avator}
              alt="Shib Sankar Dandi"
              draggable="false"
              className="
                relative
                w-full h-full
                object-contain
                object-center
                select-none
                pointer-events-none
                z-10
              "
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.2,
                duration: 0.8,
                ease: "easeOut",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
