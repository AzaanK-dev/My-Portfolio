import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import useIsMobile from "../hooks/useIsMobile";
import { experiences } from "../constants";
import ExperienceRow from "./ExperienceUI/ExperienceRow";
import { theme } from "./ExperienceUI/theme";

const SUBTITLE =
  "Real-world roles where I shipped products, broke things (intentionally), fixed them, and learned fast. Every position sharpened a different part of the stack—from writing code and squashing bugs to collaborating across teams and turning ideas into working products.";

const Experience = () => {
  const isMobile = useIsMobile();

  return (
    <>
      {/* heading stays on the dark background like your other sections */}
      {isMobile ? (
        <div>
          <p className={styles.sectionSubText}>Where I've worked</p>
          <h2 className={styles.sectionHeadText}>Experience.</h2>
        </div>
      ) : (
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Where I've worked</p>
          <h2 className={styles.sectionHeadText}>Experience.</h2>
        </motion.div>
      )}

      <div className="w-full flex">
        {isMobile ? (
          <p className="mt-3 max-w-3xl text-[17px] leading-[30px] text-secondary">{SUBTITLE}</p>
        ) : (
          <motion.p
            variants={fadeIn("", "", 0.1, 1)}
            className="mt-3 max-w-3xl text-[17px] leading-[30px] text-secondary"
          >
            {SUBTITLE}
          </motion.p>
        )}
      </div>

      <div
        className="mt-8 sm:mt-12 rounded-2xl sm:rounded-[36px]"
        style={{ background: theme.paper, color: theme.ink }}
      >
        <ol className="px-4 sm:px-10 lg:px-14 border-y-[8px] sm:border-y-[12px] border-red-500 rounded-2xl sm:rounded-[32px] overflow-hidden">
          {experiences.map((exp, index) => (
            <ExperienceRow key={exp.company} exp={exp} index={index} />
          ))}
        </ol>
      </div>
    </>
  );
};


export default SectionWrapper(Experience, "experience");