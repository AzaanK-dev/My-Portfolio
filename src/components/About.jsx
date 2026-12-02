import React, { useEffect, useRef } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import profilePic from "../assets/profile.png";
import useIsMobile from "../hooks/useIsMobile";

// ── X-Ray Photo ───────────────────────────────────────────────
const LENS = 70;
const CHARS = " .:-=+*<>/{}[]01#@";

const XRayPhoto = ({ className = "" }) => {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const touched = useRef(false);

  const setLens = (x, y) => {
    boxRef.current?.style.setProperty("--x", `${x}px`);
    boxRef.current?.style.setProperty("--y", `${y}px`);
  };

  // Draw ASCII version of the photo
  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const img = new Image();

    const draw = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      if (!w || !h || !img.complete || !img.naturalWidth) return;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = w * dpr;
      canvas.height = h * dpr;

      const cell = 6;
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);

      // Sample the image while preserving its aspect ratio
      const sample = document.createElement("canvas");
      sample.width = cols;
      sample.height = rows;

      const sctx = sample.getContext("2d");

      const scale = Math.min(
        cols / img.naturalWidth,
        rows / img.naturalHeight
      );

      const sw = img.naturalWidth * scale;
      const sh = img.naturalHeight * scale;

      sctx.drawImage(
        img,
        0,
        0,
        img.naturalWidth,
        img.naturalHeight,
        (cols - sw) / 2,
        (rows - sh) / 2,
        sw,
        sh
      );

      const { data } = sctx.getImageData(0, 0, cols, rows);

      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);

      // Original dark ASCII background restored
      ctx.fillStyle = "#050816";
      ctx.fillRect(0, 0, w, h);

      ctx.font = `bold ${cell + 1}px monospace`;
      ctx.textBaseline = "top";
      ctx.globalAlpha = 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 4;

          const lum =
            (0.299 * data[i] +
              0.587 * data[i + 1] +
              0.114 * data[i + 2]) / 255;

          ctx.fillStyle = `hsl(${170 + (r / rows) * 100}, 90%, ${5 + lum * 95}%)`;

          ctx.fillText(
            CHARS[Math.floor(lum * (CHARS.length - 1))],
            c * cell,
            r * cell
          );
        }
      }
    };

    img.onload = draw;
    img.src = profilePic;

    const observer = new ResizeObserver(draw);
    observer.observe(box);

    return () => observer.disconnect();
  }, []);

  // Idle auto-scan until the user interacts
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frame;

    const loop = (t) => {
      const box = boxRef.current;
      if (!box || touched.current) return;

      const w = box.clientWidth;
      const h = box.clientHeight;

      setLens(
        w / 2 + Math.sin(t / 1400) * w * 0.25,
        h / 2 + Math.cos(t / 1900) * h * 0.25
      );

      if (!reduce) frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(frame);
  }, []);

  const move = (e) => {
    touched.current = true;

    const rect = boxRef.current.getBoundingClientRect();

    setLens(
      Math.min(Math.max(e.clientX - rect.left, 0), rect.width),
      Math.min(Math.max(e.clientY - rect.top, 0), rect.height)
    );
  };

  return (
    <div className={`relative ${className}`}>
      <div
        ref={boxRef}
        className="absolute inset-0 select-none cursor-crosshair"
        style={{
          "--x": "50%",
          "--y": "40%",
          touchAction: "pan-y",
        }}
        onPointerDown={move}
        onPointerMove={move}
      >
        <img
          src={profilePic}
          alt="profile"
          draggable={false}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />

        {/* Code layer, visible only inside the lens */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{
            clipPath: `circle(${LENS}px at var(--x) var(--y))`,
          }}
        />

        {/* Original Lens ring + drag handle restored */}
        <div
          className="absolute rounded-full border-2 border-teal-300"
          style={{
            width: LENS * 2,
            height: LENS * 2,
            left: `calc(var(--x) - ${LENS}px)`,
            top: `calc(var(--y) - ${LENS}px)`,
            boxShadow:
              "0 0 20px rgba(45,212,191,.7), inset 0 0 20px rgba(168,85,247,.6)",
            touchAction: "none",
          }}
        />

        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/60 px-3 py-1 text-[12px] font-mono text-teal-300 pointer-events-none">
          &lt;drag to scan /&gt;
        </span>
      </div>
    </div>
  );
};

// ── Service Card ──────────────────────────────────────────────
const ServiceCard = ({ index, title, icon }) => {
  const isMobile = useIsMobile();

  const CardContent = () => (
    <div className="green-pink-gradient p-[1px] rounded-[20px] shadow-card">
      <div
        className="
          bg-tertiary rounded-[20px]
          py-5 px-8 sm:px-12
          h-[240px] sm:h-[260px]
          flex justify-evenly items-center flex-col
        "
      >
        <img
          src={icon}
          alt={title}
          className="w-16 h-16 object-contain"
        />

        <h3 className="text-white text-[20px] font-bold text-center">
          {title}
        </h3>
      </div>
    </div>
  );

  // Mobile: Sticky overlapping cards
  if (isMobile) {
    return (
      <div
        className="sticky top-24 self-start pb-6 w-full"
        style={{ zIndex: index + 1 }}
      >
        <Tilt
          className="w-full"
          tiltMaxAngleX={5}
          tiltMaxAngleY={5}
          perspective={1000}
          transitionSpeed={400}
          scale={1}
          glareEnable={false}
        >
          <CardContent />
        </Tilt>
      </div>
    );
  }

  // Desktop: Original Tilt + Framer Motion
  return (
    <Tilt className="xs:w-[250px] w-full">
      <motion.div
        variants={fadeIn("right", "spring", index * 0.5, 0.75)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="w-full"
      >
        <CardContent />
      </motion.div>
    </Tilt>
  );
};

// ── About Section ─────────────────────────────────────────────
const About = () => {
  const isMobile = useIsMobile();

  return (
    <>
      {/* Introduction */}
      {isMobile ? (
        <div className="pt-[1rem] flex flex-col items-center gap-6">
          <div className="flex-1">
            <p className={styles.sectionSubText}>Introduction</p>

            <h2 className={styles.sectionHeadText}>Overview.</h2>

            <XRayPhoto className="w-80 h-[26rem] my-6 mx-auto" />

            <p
              className="
                mt-4 text-secondary text-[17px]
                leading-[30px] text-justify
                max-w-xl mx-auto
              "
            >
              Ambitious Software Engineering undergraduate, building impactful technology solutions that combine
              strong engineering practices with exceptional user experiences. Experienced in developing scalable
              applications through internships and self-driven projects, with exposure to the complete software
              development lifecycle. Open to internship, co-op, and early
              career opportunities in Software Engineering, Full-Stack Development, Frontend, Backend,
              and AI Engineering.
            </p>
          </div>
        </div>
      ) : (
        <motion.div
          className="
            pt-12 md:pt-0 flex flex-col md:flex-row
            items-center md:items-start gap-10 mt-6
          "
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div
            className="flex-1"
            variants={fadeIn("left", "spring", 0.1, 1)}
          >
            <p className={styles.sectionSubText}>Introduction</p>

            <h2 className={styles.sectionHeadText}>Overview.</h2>

            <p
              className="
                mt-4 text-secondary text-[17px]
                leading-[30px] text-justify max-w-xl
              "
            >
              Ambitious Software Engineering undergraduate, building impactful technology solutions that combine
              strong engineering practices with exceptional user experiences. Experienced in developing scalable
              applications through internships and self-driven projects, with exposure to the complete software
              development lifecycle. Driven by curiosity, continuous learning, and a problem-solving mindset, with a
              growing interest in modern software systems and artificial intelligence. Open to internship, co-op, and early
              career opportunities in Software Engineering, Full-Stack Development, Backend Engineering, Frontend
              Engineering, and AI Engineering.
            </p>
          </motion.div>

          <motion.div variants={fadeIn("right", "spring", 0.3, 1)}>
            <XRayPhoto className="w-[26rem] h-[31rem] lg:w-[28rem] lg:h-[33rem]" />
          </motion.div>
        </motion.div>
      )}

      {/* Services Cards */}
      <div
        className={`
          mt-12 md:mt-20
          grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4
          justify-items-center
          gap-0 md:gap-10
        `}
      >
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            index={index}
            {...service}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
