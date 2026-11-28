import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const FOCUSABLE =
  'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])';

const iconBtn =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const Chevron = ({ dir }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GalleryModal = ({ project, accent, returnFocusTo, onClose }) => {
  const shots = project.screenshots ?? [];
  const hasVideo = Boolean(project.video);
  const [tab, setTab] = useState(shots.length ? "images" : "video");
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState({});
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const reduce = useReducedMotion();

  const go = useCallback(
    (d) => setIndex((i) => (i + d + shots.length) % shots.length),
    [shots.length]
  );

  // lock scroll, move focus in, restore focus on close
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      returnFocusTo?.current?.focus?.();
    };
  }, [returnFocusTo]);

  // keyboard: Esc, arrows, focus trap
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (tab === "images" && shots.length > 1) {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll(FOCUSABLE);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, go, tab, shots.length]);

  const current = shots[index];
  const titleId = `gallery-title-${project.id}`;

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0907]/90 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#16130F]"
        style={{
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: `0 0 60px ${accent}22, 0 20px 60px rgba(0,0,0,0.6)`,
        }}
        initial={reduce ? false : { opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {/* header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h3 id={titleId} className="truncate text-[17px] font-bold text-white">
              {project.name}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {hasVideo && shots.length > 0 && (
              <div className="mr-1 hidden gap-1 rounded-full bg-black/30 p-1 sm:flex">
                {[
                  ["images", "Screenshots"],
                  ["video", "Screen recording"],
                ].map(([key, text]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={tab === key}
                    onClick={() => setTab(key)}
                    className="rounded-full px-3 py-1 text-[12px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2"
                    style={
                      tab === key
                        ? { background: accent, color: "#16130F" }
                        : { color: "#b8b1a5" }
                    }
                  >
                    {text}
                  </button>
                ))}
              </div>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className={iconBtn}
              style={{ outlineColor: accent }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* mobile tab switch */}
        {hasVideo && shots.length > 0 && (
          <div className="flex gap-2 px-4 pt-3 sm:hidden">
            {[
              ["images", "Screenshots"],
              ["video", "Screen recording"],
            ].map(([key, text]) => (
              <button
                key={key}
                type="button"
                aria-pressed={tab === key}
                onClick={() => setTab(key)}
                className="flex-1 rounded-full border border-white/10 py-1.5 text-[12px] font-semibold"
                style={
                  tab === key
                    ? { background: accent, color: "#16130F", borderColor: accent }
                    : { color: "#b8b1a5" }
                }
              >
                {text}
              </button>
            ))}
          </div>
        )}

        {/* stage */}
        <div className="relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden bg-black/30 p-3 sm:p-5">
          {tab === "video" && hasVideo ? (
            <video
              key={project.video}
              src={project.video}
              poster={project.thumbnail}
              controls
              playsInline
              preload="metadata"
              className="max-h-[60vh] w-full rounded-lg"
            >
              Your browser can't play this video.
            </video>
          ) : (
            <>
              <AnimatePresence mode="wait" initial={false}>
                {failed[current] ? (
                  <motion.p
                    key={`${current}-failed`}
                    className="px-6 text-center text-[13px] text-[#b8b1a5]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    This screenshot couldn't be loaded.
                  </motion.p>
                ) : (
                  <motion.img
                    key={current}
                    src={current}
                    alt={`${project.name} screenshot ${index + 1} of ${shots.length}`}
                    draggable={false}
                    drag={shots.length > 1 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -60) go(1);
                      else if (info.offset.x > 60) go(-1);
                    }}
                    onError={() => setFailed((f) => ({ ...f, [current]: true }))}
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="max-h-[58vh] w-auto max-w-full select-none rounded-lg object-contain"
                  />
                )}
              </AnimatePresence>

              {shots.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() => go(-1)}
                    className={`${iconBtn} absolute left-2 top-1/2 -translate-y-1/2 sm:left-4`}
                    style={{ outlineColor: accent }}
                  >
                    <Chevron dir="left" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => go(1)}
                    className={`${iconBtn} absolute right-2 top-1/2 -translate-y-1/2 sm:right-4`}
                    style={{ outlineColor: accent }}
                  >
                    <Chevron dir="right" />
                  </button>
                </>
              )}
            </>
          )}
        </div>

        {/* footer: counter + thumbnails */}
        {tab === "images" && shots.length > 0 && (
          <div className="border-t border-white/[0.07] px-4 py-3 sm:px-6">
            <p className="mb-2 text-[12px] text-[#b8b1a5]" aria-live="polite">
              Screenshot {index + 1} of {shots.length}
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {shots.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show screenshot ${i + 1}`}
                  aria-current={i === index}
                  className="h-12 w-20 flex-shrink-0 overflow-hidden rounded-md bg-black/40 transition-opacity focus-visible:outline focus-visible:outline-2"
                  style={{
                    outlineColor: accent,
                    border: `1px solid ${i === index ? accent : "rgba(255,255,255,0.1)"}`,
                    opacity: i === index ? 1 : 0.6,
                  }}
                >
                  <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>,
    document.body
  );
};

export default GalleryModal;
