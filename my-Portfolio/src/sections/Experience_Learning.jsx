import { motion, useTransform, useScroll } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

const experiences = [
  {
    title: "Frontend Developer",
    company: "Personal Projects",
    duration: "2025 – Present",
    description:
      "Developing responsive and interactive web applications using React.js, JavaScript, HTML, and CSS. Focused on modern UI design and smooth user experiences.",
  },
  {
    title: "Full Stack Developer",
    company: "Learning & Development",
    duration: "2025 – Present",
    description:
      "Learning full-stack development with Node.js, Express.js, and MongoDB. Practicing REST API development, database management, and frontend-backend integration.",
  },
  {
    title: "Computer Science Engineering Student",
    company: "B.Tech | CSE",
    duration: "2023 – 2027",
    description:
      "Currently pursuing B.Tech in Computer Science and Engineering. Building technical skills through practical projects and exploring modern technologies, including AI/ML.",
  },
];

function ExperienceItem({ exp, idx, start, end, scrollYProgress, layout }) {
  const scale = useTransform(scrollYProgress, [start, end], [0, 1]);
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const y = useTransform(
    scrollYProgress,
    [start, end],
    [idx % 2 === 0 ? 30 : -30, 0]
  );
  const x = useTransform(scrollYProgress, [start, end], [-20, 0]);

  if (layout === "desktop") {
    return (
      <div className="relative flex flex-1 justify-center items-center min-w-0">
        {/* Timeline Dot */}
        <motion.div
          className="z-10 -mt-[17px] w-7 h-7 rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.1)]"
          style={{ scale, opacity }}
        />

        {/* Vertical Connector Line */}
        <motion.div
          className={`absolute ${
            idx % 2 === 0 ? "bottom-4" : "top-2"
          } w-[3px] h-8 bg-white/40`}
          style={{ opacity }}
        />

        {/* Card */}
        <motion.article
          className={`absolute ${
            idx % 2 === 0 ? "bottom-12" : "top-10"
          } bg-gray-900/80 backdrop-blur border border-gray-700/70 rounded-xl p-7 w-[320px] shadow-lg`}
          style={{ opacity, y, maxWidth: "90vw" }}
        >
          <h3 className="text-xl font-semibold">{exp.title}</h3>
          <p className="text-sm text-gray-400 mt-1 mb-2 break-words">
            {exp.company} | {exp.duration}
          </p>
          <p className="text-md text-gray-300 break-words">{exp.description}</p>
        </motion.article>
      </div>
    );
  }

  return (
    <div className="relative flex items-start w-full">
      {/* Mobile Timeline Dot (Aligned with vertical bar) */}
      <motion.div
        className="absolute -left-[43px] top-4 z-10 w-6 h-6 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.15)]"
        style={{ scale, opacity }}
      />

      {/* Mobile Card: w-full so it never overflows horizontally */}
      <motion.article
        className="bg-gray-900/80 backdrop-blur border border-gray-700/70 rounded-xl p-4 w-full shadow-lg"
        style={{ opacity, x }}
      >
        <h3 className="text-base font-semibold leading-snug">{exp.title}</h3>
        <p className="text-xs text-gray-400 mt-0.5 mb-1.5">
          {exp.company} | {exp.duration}
        </p>
        <p className="text-xs text-gray-300 leading-relaxed">
          {exp.description}
        </p>
      </motion.article>
    </div>
  );
}

export default function Experience_Learning() {
  const sceneRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const SCENE_HEIGHT_VH = isMobile
    ? 110 * experiences.length
    : 120 * experiences.length;

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  const thresholds = useMemo(
    () => experiences.map((_, i) => (i + 1) / experiences.length),
    []
  );
  const lineSize = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  return (
    <section id="experience" className="relative bg-black text-white">
      <div
        ref={sceneRef}
        style={{ height: `${SCENE_HEIGHT_VH}vh`, minHeight: "100vh" }}
        className="relative"
      >
        <div className="sticky top-0 h-[100dvh] flex flex-col overflow-hidden">
          <h2 className="text-2xl sm:text-5xl font-semibold mt-5 sm:mt-8 text-center px-4">
            Experience & Learning
          </h2>

          <div className="flex flex-1 items-center justify-center px-4 sm:px-6 pb-4 sm:pb-10">
            {!isMobile && (
              <div className="relative w-full max-w-7xl">
                <div className="relative h-[6px] bg-white/15 rounded">
                  <motion.div
                    className="absolute left-0 top-0 h-[6px] bg-white rounded origin-left"
                    style={{ width: lineSize }}
                  />
                </div>
                <div className="relative flex justify-between mt-0">
                  {experiences.map((exp, idx) => (
                    <ExperienceItem
                      key={idx}
                      exp={exp}
                      idx={idx}
                      start={idx === 0 ? 0 : thresholds[idx - 1]}
                      end={thresholds[idx]}
                      scrollYProgress={scrollYProgress}
                      layout="desktop"
                    />
                  ))}
                </div>
              </div>
            )}

            {isMobile && (
              <div className="relative w-full max-w-md my-auto">
                {/* Vertical Timeline Bar */}
                <div className="absolute left-[2px] top-0 bottom-0 w-[4px] bg-white/15 rounded">
                  <motion.div
                    className="absolute top-0 left-0 w-[4px] bg-white rounded origin-top"
                    style={{ height: lineSize }}
                  />
                </div>

                {/* Cards List */}
                <div className="relative flex flex-col gap-4 ml-9">
                  {experiences.map((exp, idx) => (
                    <ExperienceItem
                      key={idx}
                      exp={exp}
                      idx={idx}
                      start={idx === 0 ? 0 : thresholds[idx - 1]}
                      end={thresholds[idx]}
                      scrollYProgress={scrollYProgress}
                      layout="mobile"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}