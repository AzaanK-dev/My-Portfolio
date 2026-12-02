import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { techStack } from "../constants";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";


const TECHS = [
  ...techStack.frontend.map((t) => ({ ...t, color: "#018CE3" })),
  ...techStack.backend.map((t) => ({ ...t, color: "#a855f7" })),
  ...techStack.databases.map((t) => ({ ...t, color: "#f472b6" })),
  ...techStack.tools.map((t) => ({ ...t, color: "#6AA947" })),
];

const STEP = 1000 / 60;
const WALL = 200;
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

const roundRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

// Draw each pill once, then reuse it every frame
const makeSprite = (tech, img, w, h, dpr) => {
  const c = document.createElement("canvas");
  c.width = w * dpr;
  c.height = h * dpr;
  const ctx = c.getContext("2d");
  ctx.scale(dpr, dpr);

  roundRect(ctx, 1, 1, w - 2, h - 2, h / 2 - 1);
  ctx.fillStyle = "#151030";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = tech.color;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(h / 2, h / 2, h * 0.38, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();
  if (img) ctx.drawImage(img, h * 0.25, h * 0.25, h * 0.5, h * 0.5);

  ctx.fillStyle = "#fff";
  ctx.font = `600 ${h * 0.36}px Poppins, sans-serif`;
  ctx.textBaseline = "middle";
  ctx.fillText(tech.name, h, h / 2 + 1);
  return c;
};

// ── Gravity Jar ───────────────────────────────────────────────
const GravityJar = () => {
  const canvasRef = useRef(null);
  const apiRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [failed, setFailed] = useState(false);
  const [motionOn, setMotionOn] = useState(false);
  const isTouch =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  // Rebuild only when width changes (ignores mobile URL bar resizing)
  useEffect(() => {
    const ro = new ResizeObserver(([entry]) =>
      setWidth(Math.round(entry.contentRect.width))
    );
    ro.observe(canvasRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!width) return;

    const canvas = canvasRef.current;
    let cancelled = false;
    let cleanup = () => { };

    const init = async () => {
      const [mod, images] = await Promise.all([
        import("matter-js"),
        Promise.all(TECHS.map((t) => loadImage(t.icon))),
      ]);
      if (cancelled) return;

      const M = mod.default ?? mod;
      const { Engine, Bodies, Body, Composite, Constraint, Query, Sleeping } = M;

      const W = width;
      const H = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      const ctx = canvas.getContext("2d");

      const engine = Engine.create({ enableSleeping: true });
      const wall = (x, y, w, h) =>
        Bodies.rectangle(x, y, w, h, { isStatic: true });
      Composite.add(engine.world, [
        wall(W / 2, H + WALL / 2, W + WALL * 2, WALL),
        wall(W / 2, -WALL / 2, W + WALL * 2, WALL),
        wall(-WALL / 2, H / 2, WALL, H),
        wall(W + WALL / 2, H / 2, WALL, H),
      ]);

      // Size pills so they all fit inside the jar
      const baseH = W < 640 ? 38 : 48;
      ctx.font = `600 ${baseH * 0.36}px Poppins, sans-serif`;
      const widths = TECHS.map(
        (t) => ctx.measureText(t.name).width + baseH * 1.45
      );
      const area = widths.reduce((sum, w) => sum + w * baseH, 0);
      const scale = Math.min(1, Math.sqrt((W * H * 0.5) / area));

      const queue = TECHS.map((tech, i) => {
        const w = widths[i] * scale;
        const h = baseH * scale;
        const x = w / 2 + Math.random() * Math.max(W - w, 1);
        const body = Bodies.rectangle(x, h, w, h, {
          chamfer: { radius: h / 2 - 1 },
          restitution: 0.35,
          friction: 0.3,
        });
        body.sprite = makeSprite(tech, images[i], w, h, dpr);
        body.size = { w, h };
        return body;
      });

      const pills = [];
      let raf = 0;
      let last = 0;
      let acc = 0;
      let tick = 0;
      let visible = false;
      let drag = null;

      const draw = () => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        for (const b of pills) {
          const cos = Math.cos(b.angle) * dpr;
          const sin = Math.sin(b.angle) * dpr;
          ctx.setTransform(
            cos,
            sin,
            -sin,
            cos,
            b.position.x * dpr,
            b.position.y * dpr
          );
          ctx.drawImage(
            b.sprite,
            -b.size.w / 2,
            -b.size.h / 2,
            b.size.w,
            b.size.h
          );
        }
      };

      const loop = (now) => {
        raf = 0;
        acc += Math.min(now - last, STEP * 2);
        last = now;

        let stepped = false;
        while (acc >= STEP) {
          if (queue.length && tick++ % 5 === 0) {
            const body = queue.shift();
            pills.push(body);
            Composite.add(engine.world, body);
          }
          Engine.update(engine, STEP);
          acc -= STEP;
          stepped = true;
        }
        if (stepped) draw();

        // Stop the loop completely once everything is resting
        if (queue.length || drag || pills.some((b) => !b.isSleeping)) start();
      };

      function start() {
        if (!raf && visible && !document.hidden) {
          raf = requestAnimationFrame(loop);
        }
      }

      const resume = () => {
        last = performance.now();
        start();
      };

      const stop = () => {
        cancelAnimationFrame(raf);
        raf = 0;
      };

      const wake = () => {
        pills.forEach((b) => Sleeping.set(b, false));
        if (!raf) resume();
      };

      // Drag and fling
      const point = (e) => {
        const r = canvas.getBoundingClientRect();
        return {
          x: clamp(e.clientX - r.left, 0, W),
          y: clamp(e.clientY - r.top, 0, H),
        };
      };

      const down = (e) => {
        if (drag) return;
        const p = point(e);
        const body = Query.point(pills, p)[0];
        if (!body) return;
        const dx = p.x - body.position.x;
        const dy = p.y - body.position.y;
        drag = Constraint.create({
          pointA: p,
          bodyB: body,
          pointB: { x: dx, y: dy },
          length: 0,
          stiffness: 0.15,
          damping: 0.1,
        });
        drag.pointerId = e.pointerId;
        Composite.add(engine.world, drag);
        canvas.setPointerCapture(e.pointerId);
        wake();
      };

      const move = (e) => {
        if (drag?.pointerId === e.pointerId) drag.pointA = point(e);
      };

      const up = (e) => {
        if (drag?.pointerId !== e.pointerId) return;
        Composite.remove(engine.world, drag);
        drag = null;
      };

      // Block page scroll only when a pill is touched
      const touchStart = (e) => {
        if (Query.point(pills, point(e.touches[0])).length) e.preventDefault();
      };

      canvas.addEventListener("touchstart", touchStart, { passive: false });
      canvas.addEventListener("pointerdown", down);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", up);
      canvas.addEventListener("pointercancel", up);

      // Pause when off screen or tab hidden
      const io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          visible ? resume() : stop();
        },
        { threshold: 0.15 }
      );
      io.observe(canvas);

      const onVisibility = () => (document.hidden ? stop() : resume());
      document.addEventListener("visibilitychange", onVisibility);

      apiRef.current = {
        tilt: (x, y) => {
          const g = engine.gravity;
          if (!visible || Math.abs(g.x - x) + Math.abs(g.y - y) < 0.15) return;
          g.x = x;
          g.y = y;
          wake();
        },
        shake: () => {
          if (!visible) return;
          wake();
          pills.forEach((b) =>
            Body.setVelocity(b, {
              x: (Math.random() - 0.5) * 20,
              y: -Math.random() * 15,
            })
          );
        },
      };

      cleanup = () => {
        stop();
        io.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        canvas.removeEventListener("touchstart", touchStart);
        canvas.removeEventListener("pointerdown", down);
        canvas.removeEventListener("pointermove", move);
        canvas.removeEventListener("pointerup", up);
        canvas.removeEventListener("pointercancel", up);
        Composite.clear(engine.world, false);
        Engine.clear(engine);
        apiRef.current = null;
      };
    };

    // Load the physics library only when the section is near
    const lazy = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        lazy.disconnect();
        init().catch(() => setFailed(true));
      },
      { rootMargin: "300px" }
    );
    lazy.observe(canvas);

    return () => {
      cancelled = true;
      lazy.disconnect();
      cleanup();
    };
  }, [width]);

  // Tilt and shake
  useEffect(() => {
    if (!motionOn) return;
    let lastShake = 0;

    const onTilt = ({ beta, gamma }) => {
      if (beta === null || gamma === null) return;
      apiRef.current?.tilt(clamp(gamma / 35, -1, 1), beta < -20 ? -1 : 1);
    };

    const onShake = ({ acceleration: a }) => {
      if (!a || Math.hypot(a.x || 0, a.y || 0, a.z || 0) < 14) return;
      if (Date.now() - lastShake < 600) return;
      lastShake = Date.now();
      apiRef.current?.shake();
    };

    window.addEventListener("deviceorientation", onTilt);
    window.addEventListener("devicemotion", onShake);
    return () => {
      window.removeEventListener("deviceorientation", onTilt);
      window.removeEventListener("devicemotion", onShake);
    };
  }, [motionOn]);

  const enableMotion = async () => {
    try {
      // iOS needs both requests to start directly from the tap
      const requests = [
        window.DeviceMotionEvent,
        window.DeviceOrientationEvent,
      ].map((E) => E?.requestPermission?.() ?? "granted");
      const results = await Promise.all(requests);
      if (results.every((r) => r === "granted")) setMotionOn(true);
    } catch {
      setMotionOn(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="rounded-b-[40px] rounded-t-xl border-2 border-t-[16px] border-teal-300/60 bg-white/5 overflow-hidden">
        <motion.div
          variants={textVariant()}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className={styles.sectionSubText}>Technologies I Use In Projects</p>
          <h2 className={styles.sectionHeadText}>Tech Stack.</h2>
        </motion.div>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block w-full h-[460px] md:h-[400px] select-none cursor-grab"
        ></canvas>
      </div>



      <ul
        className={
          failed
            ? "mt-4 flex flex-wrap justify-center gap-2 text-white"
            : "sr-only"
        }
      >
        {TECHS.map((t) => (
          <li key={t.name}>{t.name}</li>
        ))}
      </ul>

      {isTouch && !motionOn && (
        <button
          type="button"
          onClick={enableMotion}
          className="mt-4 mx-auto block rounded-full border border-teal-300 px-5 py-2 text-[13px] font-mono text-teal-300"
        >
          Tap to enable tilt & shake
        </button>
      )}
    </div>
  );
};

// ── Tech Section ──────────────────────────────────────────────
const Tech = () => (
  <>
    <GravityJar />
  </>
);

export default SectionWrapper(Tech, "tech");