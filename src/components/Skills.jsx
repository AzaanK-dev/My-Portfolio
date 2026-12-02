import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { skills } from "../constants";
import useIsMobile from "../hooks/useIsMobile";

const SkillCard = ({ index, skill, name, proficiency, percent, image }) => {
  const isMobile = useIsMobile();

  const content = (
    <div className="flex items-center gap-4">
      <img
        src={image}
        alt={name}
        className="w-12 h-12 rounded-full object-cover border-2 border-white/30 flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-white font-semibold text-[17px] truncate">{name}</p>
        <p className="text-secondary text-[12px] mb-2">{proficiency}</p>
        <div className="w-full bg-white/10 h-1.5 rounded-full">
          <div
            className="bg-gradient-to-r from-purple-900 to-violet-400 h-1.5 rounded-full transition-all duration-700"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );

  return isMobile ? (
    <div className="skill-card p-6 rounded-2xl w-full">
      {content}
      <p className="mt-4 text-white/70 tracking-wide text-[14px] leading-relaxed">{skill}</p>
    </div>
  ) : (
    <motion.div
      variants={fadeIn("", "spring", index * 0.5, 0.75)}
      className="skill-card  p-6 rounded-2xl w-full"
    >
      {content}
      <p className="mt-4 text-white/70 tracking-wide text-[14px] leading-relaxed">{skill}</p>
    </motion.div>
  );
};

const Skills = () => {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const distance = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    [scrollYProgress, distance],
    ([progress, max]) => -progress * max
  );

  // Section height = one screen + horizontal distance
  useEffect(() => {
    const measure = () => {
      const max = Math.max(
        trackRef.current.offsetWidth - viewportRef.current.clientWidth,
        0
      );
      distance.set(max);
      sectionRef.current.style.height = `calc(100svh + ${max}px)`;
    };

    const observer = new ResizeObserver(measure);
    observer.observe(trackRef.current);
    observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, [distance]);

  return (
    <>
      <style>{`
        .skill-card {
          background: #0d0723;
          border: 1px solid rgba(255,255,255,0.08);
          transition: background 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
        }
        @media (hover: hover) {
          .skill-card:hover {
            background: #161032;
            border-color: rgba(145,94,255,0.3);
            transform: translateY(-3px);
          }
        }
      `}</style>

      <div ref={sectionRef} className="relative">
        {/* Pinned screen */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="sticky top-0 h-[100svh] flex flex-col justify-center gap-6 pt-16 overflow-hidden"
        >
          <motion.div variants={textVariant()} className={styles.paddingX}>
            <p className={styles.sectionSubText}>What I Do Best</p>
            <h2 className={styles.sectionHeadText}>Skills & Expertise.</h2>
          </motion.div>

          {/* Horizontal track */}
          <div ref={viewportRef} className="w-full overflow-hidden py-2">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className={`${styles.paddingX} flex w-max gap-6 will-change-transform`}
            >
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="flex-shrink-0 w-[280px] sm:w-[300px] md:w-[320px]"
                >
                  <SkillCard index={index} {...skill} />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Progress bar */}
          <div className="mx-auto w-40 h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="h-full origin-left bg-[#FD3314]"
            />
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(Skills, "skills");


