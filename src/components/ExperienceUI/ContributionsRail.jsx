import React, { useCallback, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import GalleryModal from "./GalleryModal";
import { theme } from "./theme";

const Tile = ({ project, onOpen }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const mediaCount = (project.screenshots?.length ?? 0) + (project.video ? 1 : 0);
  const hasMedia = mediaCount > 0;

  const body = (
    <>
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-2xl"
        style={{ background: theme.tile }}
      >
        {!imgFailed && project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.name} preview`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-auto object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center text-5xl font-black"
            style={{ color: theme.accent }}
          >
            {project.name.charAt(0)}
          </div>
        )}

        {hasMedia && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
            style={{ background: theme.accent }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 17L17 7M9 7h8v8"
                stroke={theme.paper}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h5 className="text-[16px] font-bold leading-snug">{project.name}</h5>
        </div>
        <div className="flex flex-shrink-0 gap-1.5">
            <span
              className="rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
              style={{ border: `1px solid ${theme.ink}`, color: theme.ink }}
            >
              View Gallery
            </span>
        </div>
      </div>

    </>
  );

  return (
    <li className="w-[78%] flex-shrink-0 snap-start sm:w-[46%] lg:w-auto">
      {hasMedia ? (
        <button
          type="button"
          onClick={(e) => onOpen(project, e.currentTarget)}
          aria-label={`View gallery for ${project.name}`}
          className="group block w-full rounded-2xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ outlineColor: theme.accentText }}
        >
          {body}
        </button>
      ) : (
        <div className="group">{body}</div>
      )}
    </li>
  );
};

const ContributionsRail = ({ id, contributions }) => {
  const [active, setActive] = useState(null);
  const triggerRef = useRef(null);

  const open = useCallback((project, trigger) => {
    triggerRef.current = trigger;
    setActive(project);
  }, []);
  const close = useCallback(() => setActive(null), []);

  if (!contributions?.length) return null;

  return (
    <section aria-labelledby={id} className="mt-12 lg:col-span-7 lg:mt-0">
      <h4 id={id} className="text-[20px] font-bold">
        Selected Product Contributions
      </h4>

      <div
        tabIndex={0}
        role="region"
        aria-label="Product contributions"
        className="-mx-5 mt-6 snap-x snap-mandatory scroll-pl-5 overflow-x-auto px-5 pb-3 [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 sm:-mx-10 sm:scroll-pl-10 sm:px-10 lg:mx-0 lg:snap-none lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
        style={{ outlineColor: theme.accentText }}
      >
        <ul role="list" className="flex gap-4 lg:grid lg:grid-cols-2 lg:gap-x-5 lg:gap-y-8">
          {contributions.map((p) => (
            <Tile key={p.id} project={p} onOpen={open} />
          ))}
        </ul>
      </div>
      <p className="mt-1 text-[12px] lg:hidden" style={{ color: theme.muted }}>
        Swipe to browse
      </p>

      <AnimatePresence>
        {active && (
          <GalleryModal
            key={active.id}
            project={active}
            accent={theme.accent}
            returnFocusTo={triggerRef}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ContributionsRail;
