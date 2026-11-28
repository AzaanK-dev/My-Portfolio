import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ContributionsRail from "./ContributionsRail";
import { theme } from "./theme";
import CredentialsMenu from "./CredentialsMenu";
import { productContributions, experienceCredentials } from "../../constants";

const slug = (s = "") => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// productContributions is keyed by lowercase company name
const getContributions = (company = "") => {
  const name = company.toLowerCase();
  const key = Object.keys(productContributions ?? {}).find((k) => name.includes(k));
  return key ? productContributions[key] : [];
};

const getCredentials = (company = "") => {
  const name = company.toLowerCase();
  const key = Object.keys(experienceCredentials ?? {}).find((k) => name.includes(k));
  return key ? experienceCredentials[key] : [];
};


const ExperienceRow = ({ exp, index }) => {
  const reduce = useReducedMotion();
  const contributions = getContributions(exp.company);
  const titleId = `exp-${slug(exp.company)}`;
  const [showMore, setShowMore] = useState(false);
  const isMobile = window.innerWidth < 640;
  const credentials = getCredentials(exp.company);

  return (
    <motion.li
      className="py-10 sm:py-14 lg:grid lg:grid-cols-12 lg:gap-14 [&:not(:first-child)]:border-t-[5px]"
      style={{ borderColor: theme.line }}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* content (left on laptop) */}
      <article
        aria-labelledby={titleId}
        className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start"
      >
        {/* index + drawn rule + period */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-[13px] font-semibold" style={{ color: theme.accentText }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <motion.span
            aria-hidden="true"
            className="h-[2px] flex-1 origin-left"
            style={{ background: theme.accent }}
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          />
          <span className="text-[13px] font-semibold">{exp.period}</span>
        </div>
        {exp.location && (
          <p className="mt-1 text-right text-[13px]" style={{ color: theme.muted }}>
            {exp.location}
          </p>
        )}

        {/* role */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <div className="mt-6 flex items-center gap-3">
            <div
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white"
              style={{ border: `1px solid ${theme.line}` }}
            >
              {exp.logo && (
                <img src={exp.logo} alt={`${exp.company} logo`} className="h-full w-full object-contain" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-semibold">{exp.company}</p>
              <p className="text-[13px]" style={{ color: theme.muted }}>
                {exp.type}
              </p>
            </div>
          </div>

          {!isMobile && (
            <CredentialsMenu id={`${titleId}-credentials`} company={exp.company} docs={credentials} />
          )}

        </div>

        {isMobile && (
          <CredentialsMenu id={`${titleId}-credentials`} company={exp.company} docs={credentials} />
        )}

        <h3 id={titleId} className="mt-4 text-[26px] font-bold leading-tight sm:text-[30px]">
          {exp.role}
        </h3>

        <p className="mt-4 text-[15px] leading-7" style={{ color: theme.muted }}>
          {exp.description}
        </p>


        {(!isMobile || showMore) && exp.highlights?.length > 0 && (
          <ul className="mt-5 flex flex-col gap-3">
            {exp.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[10px] h-[6px] w-[6px] flex-shrink-0 rounded-full"
                  style={{ background: theme.accent }}
                />
                <span className="text-[14.5px] leading-[1.7]">{h}</span>
              </li>
            ))}
          </ul>
        )}

        {isMobile && (
          <button onClick={() => setShowMore(!showMore)} className="ml-[72%] text-[13px] font-semibold" style={{ color: theme.accent }}>
            {showMore ? "View Less..." : "View More..."}
          </button>
        )}

        {exp.skills?.length > 0 && (
          <ul role="list" aria-label="Skills used" className="mt-6 flex flex-wrap gap-2">
            {exp.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full px-3 py-1 text-[12.5px] font-medium"
                style={{ border: `1px solid ${theme.line}`, background: "rgba(255,255,255,0.55)" }}
              >
                {skill}
              </li>
            ))}
          </ul>
        )}
      </article>

      {/* contributions (right on laptop); renders only when entries exist */}
      <ContributionsRail id={`${titleId}-contributions`} contributions={contributions} />
    </motion.li>
  );
};

export default ExperienceRow;
