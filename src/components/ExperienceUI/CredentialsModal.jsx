import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { theme } from "./theme";

const FOCUSABLE =
  'button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])';

// Cloudinary: fl_attachment forces a real download instead of opening the PDF.
const toDownloadUrl = (url = "") =>
  url.includes("res.cloudinary.com") && url.includes("/upload/") && !url.includes("fl_attachment")
    ? url.replace("/upload/", "/upload/fl_attachment/")
    : url;

const CredentialsModal = ({ company, docs, initialId, returnFocusTo, onClose }) => {
  const [activeId, setActiveId] = useState(initialId);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const reduce = useReducedMotion();

  const doc = docs.find((d) => d.id === activeId) ?? docs[0];
  // Chrome on Android (and some others) can't render PDFs inline
  const canInline = typeof navigator === "undefined" || navigator.pdfViewerEnabled !== false;
  const titleId = "credentials-title";

  // lock scroll, focus in, restore focus on close
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      returnFocusTo?.current?.focus?.();
    };
  }, [returnFocusTo]);

  // Esc + focus trap
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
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
  }, [onClose]);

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
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl"
        style={{
          background: theme.ink,
          color: theme.paper,
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: `0 0 60px ${theme.accent}22, 0 20px 60px rgba(0,0,0,0.6)`,
        }}
        initial={reduce ? false : { opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {/* header */}
        <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-6">
          <div className="min-w-0">
            <h3 id={titleId} className="truncate text-[17px] font-bold">
              Credentials
            </h3>
            <p className="truncate text-[12.5px]" style={{ color: "#b8b1a5" }}>
              {company}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close credentials"
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/40 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: theme.accent }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* document switcher */}
        <div className="flex gap-2 overflow-x-auto px-4 pb-3 pt-3 sm:px-6">
          {docs.map((d) => {
            const on = d.id === doc.id;
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActiveId(d.id)}
                className="flex-shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  outlineColor: theme.accent,
                  background: on ? theme.accent : "transparent",
                  color: on ? theme.ink : "#b8b1a5",
                  border: `1px solid ${on ? theme.accent : "rgba(255,255,255,0.15)"}`,
                }}
              >
                {d.title}
              </button>
            );
          })}
        </div>

        {/* preview */}
        <div className="relative min-h-0 flex-1 overflow-auto bg-[#0b0907]">
          {canInline ? (
            <iframe
              key={doc.id}
              src={doc.pdf}
              title={`${doc.title} (PDF preview)`}
              className="h-full w-full border-0 bg-white"
            />
          ) : doc.previewImage ? (
            <img
              key={doc.id}
              src={doc.previewImage}
              alt={`${doc.title} preview`}
              className="mx-auto block h-auto w-full max-w-2xl bg-white"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center text-[14px]" style={{ color: "#b8b1a5" }}>
              Your browser can't show PDF previews inline. Open: <a className="inline" href={doc.pdf} target="_blank">{doc.pdf}</a> OR Use Download PDF to view.
            </div>
          )}
        </div>

        {/* download */}
        <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 sm:px-6">
          <p className="hidden truncate text-[12.5px] sm:block" style={{ color: "#b8b1a5" }}>
            {doc.title}
          </p>
          <a
            href={toDownloadUrl(doc.pdf)}
            download={`${doc.title}.pdf`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
            style={{ background: theme.accent, color: theme.ink, outlineColor: theme.paper }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Download PDF
          </a>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

export default CredentialsModal;
