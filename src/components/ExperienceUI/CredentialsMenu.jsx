import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CredentialsModal from "./CredentialsModal";
import { theme } from "./theme";

const DocIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0">
    <path
      d="M7 3h7l5 5v13H7V3zm7 0v5h5M10 13h6M10 17h6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CredentialsMenu = ({ id, company, docs }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const menuRef = useRef(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeModal = useCallback(() => setActiveId(null), []);

  // close on outside press / Esc
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) closeMenu();
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        closeMenu();
        btnRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu]);

  // arrow-key navigation inside the menu
  const onMenuKey = (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = [...menuRef.current.querySelectorAll('[role="menuitem"]')];
    const i = items.indexOf(document.activeElement);
    const next = e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  const onButtonKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setMenuOpen(true);
      setTimeout(() => menuRef.current?.querySelector('[role="menuitem"]')?.focus(), 0);
    }
  };

  if (!docs?.length) return null;

  return (
    <div ref={wrapRef} className="relative mt-4 inline-block">
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-controls={id}
        onClick={() => setMenuOpen((o) => !o)}
        onKeyDown={onButtonKey}
        className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          border: `1px solid ${theme.ink}`,
          color: theme.ink,
          outlineColor: theme.accentText,
        }}
      >
        <DocIcon />
        View Credentials
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-200 ${menuOpen ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id={id}
            role="menu"
            aria-label="Credentials"
            onKeyDown={onMenuKey}
            className="absolute left-0 top-full z-20 mt-2 w-[min(280px,calc(100vw-4rem))] rounded-2xl bg-white p-1.5"
            style={{
              border: `1px solid ${theme.line}`,
              boxShadow: "0 12px 32px rgba(22,19,15,0.18)",
            }}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            {docs.map((d) => (
              <button
                key={d.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  closeMenu();
                  setActiveId(d.id);
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] font-medium transition-colors hover:bg-[#F3EFE8] focus-visible:bg-[#F3EFE8] focus-visible:outline-none"
                style={{ color: theme.ink }}
              >
                <span style={{ color: theme.accentText }}>
                  <DocIcon />
                </span>
                {d.title}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeId && (
          <CredentialsModal
            company={company}
            docs={docs}
            initialId={activeId}
            returnFocusTo={btnRef}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default CredentialsMenu;
