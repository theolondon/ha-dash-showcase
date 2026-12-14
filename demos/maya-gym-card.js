import React, { useState, useEffect, useRef } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const h = React.createElement;

/* ---------------- CONFIG ---------------- */

const MA_CONFIG_ENTRY = "01M4R75WM7G2H7FZY3H9NC7HYP";
const MAYA_PLAYER = "media_player.amzn_echo_show_8";
const SNOW_ENTITY = "input_boolean.dashboard_snow";

const LIGHTS = {
  ceiling: "light.maya_s_dimmer_switch",
  rgb: "light.mayas_rgb_light",
  cupboard: "light.cupboard_lights",
};

const COLOR_SWATCHES = [
  { name: "Blush", hex: "#F9A8D4", rgb: [255, 130, 195] },
  { name: "Berry", hex: "#EC4899", rgb: [240, 55, 150] },
  { name: "Lilac", hex: "#C084FC", rgb: [185, 110, 255] },
  { name: "Violet", hex: "#8B5CF6", rgb: [130, 75, 255] },
  { name: "Sky", hex: "#7DD3FC", rgb: [110, 200, 255] },
  { name: "Gold", hex: "#FCD34D", rgb: [255, 205, 105] },
];

const WLED_EFFECTS = [
  { id: "Solid", label: "Solid" },
  { id: "Fairytwinkle", label: "Fairy" },
  { id: "Rainbow", label: "Rainbow" },
  { id: "Sparkle", label: "Sparkle" },
  { id: "Aurora", label: "Aurora" },
];

/* ---------------- ICONS ---------------- */

const ICONS = {
  bulb: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z",
  sparkle: "M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4L3.5 10.5l6.4-2.1L12 2z",
  strip: "M4 6h16v3H4V6zm0 5h16v2H4v-2zm0 4h16v3H4v-3z",
  palette: "M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z",
  power: "M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.05.88-3.89 2.29-5.18L5.88 5.4A8.96 8.96 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83z",
  sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5h-1v3h2V2h-1zm0 17h-1v3h2v-3h-1zM2 11v2h3v-2H2zm17 0v2h3v-2h-3zM4.93 3.51L3.51 4.93l2.12 2.12 1.42-1.42-2.12-2.12zm14.14 14.14l-1.42 1.42 2.12 2.12 1.42-1.42-2.12-2.12zM19.07 3.51l-2.12 2.12 1.42 1.42 2.12-2.12-1.42-1.42zM7.05 17.65l-2.12 2.12 1.42 1.42 2.12-2.12-1.42-1.42z",
  moon: "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z",
  snowflake: "M22 11h-4.17l3.24-3.24-1.41-1.42L15 11h-2V9l4.66-4.66-1.42-1.41L13 6.17V2h-2v4.17L7.76 2.93 6.34 4.34 11 9v2H9L4.34 6.34 2.93 7.76 6.17 11H2v2h4.17l-3.24 3.24 1.41 1.42L9 13h2v2l-4.66 4.66 1.42 1.41L11 17.83V22h2v-4.17l3.24 3.24 1.42-1.41L13 15v-2h2l4.66 4.66 1.41-1.42L17.83 13H22v-2z",
  music: "M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z",
  radio: "M3.24 6.15C2.51 6.43 2 7.17 2 8v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8c0-1.11-.89-2-2-2H8.3l8.26-3.34L15.88 1 3.24 6.15zM7 20c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm13-8h-2v-2h-2v2H4V8h16v4z",
  play: "M8 5v14l11-7z",
  pause: "M6 19h4V5H6v14zm8-14v14h4V5h-4z",
  prev: "M6 6h2v12H6zm3.5 6l8.5 6V6z",
  next: "M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z",
  shuffle: "M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z",
  repeat: "M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z",
  volDown: "M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z",
  volUp: "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
  search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
  close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
};

const SvgIcon = ({ d, size = 20, color = "currentColor" }) =>
  h("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: color, style: { display: "block", flexShrink: 0 } },
    h("path", { d })
  );

const haptic = (ms = 8) => {
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch (_) {}
};

const cleanImg = (u) => (u && u !== "null" && u !== "None" ? u : null);

/* ---------------- FUZZY SEARCH HELPERS ---------------- */

const normStr = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

const editDist = (a, b) => {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 2) return 3;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, row[j], row[j - 1]);
      prev = tmp;
    }
  }
  return row[b.length];
};

const fuzzyScore = (query, target) => {
  const q = normStr(query);
  const t = normStr(target);
  if (!q || !t) return 0;
  if (t === q) return 100;
  if (t.startsWith(q)) return 92;
  if (t.includes(q)) return 82;
  const qWords = q.split(" ");
  const tWords = t.split(" ");
  let score = 0;
  let matched = 0;
  for (const qw of qWords) {
    let best = 0;
    for (const tw of tWords) {
      if (tw === qw) { best = 100; break; }
      if (tw.startsWith(qw)) best = Math.max(best, 88);
      else if (tw.includes(qw)) best = Math.max(best, 72);
      else if (qw.length >= 3) {
        const d = editDist(qw, tw);
        const maxD = qw.length >= 5 ? 2 : 1;
        if (d <= maxD) best = Math.max(best, d === 1 ? 66 : 52);
      }
    }
    if (best > 0) { matched++; score += best; }
  }
  if (matched === qWords.length) return Math.round(score / qWords.length);
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  if (qi === q.length && q.length >= 3) return 45;
  return 0;
};

const itemSearchText = (item) => {
  const arts = Array.isArray(item.artists) ? item.artists.map((a) => a.name).join(" ") : "";
  const alb = item.album?.name || "";
  return `${item.name || ""} ${arts} ${alb}`.trim();
};

/* ---------------- ABSTRACT GYMNASTICS BACKGROUND ---------------- */

const GymnasticsBackdrop = () =>
  h("div", { className: "gym-bg", "aria-hidden": "true" },
    h("svg", { className: "gym-svg", viewBox: "0 0 1280 800", preserveAspectRatio: "xMidYMid slice" },
      h("defs", null,
        h("linearGradient", { id: "ribA", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", stopColor: "#f472b6", stopOpacity: "0.34" }),
          h("stop", { offset: "50%", stopColor: "#c084fc", stopOpacity: "0.24" }),
          h("stop", { offset: "100%", stopColor: "#f9a8d4", stopOpacity: "0.08" })
        ),
        h("linearGradient", { id: "ribB", x1: "100%", y1: "0%", x2: "0%", y2: "100%" },
          h("stop", { offset: "0%", stopColor: "#a855f7", stopOpacity: "0.28" }),
          h("stop", { offset: "55%", stopColor: "#f472b6", stopOpacity: "0.18" }),
          h("stop", { offset: "100%", stopColor: "#fde68a", stopOpacity: "0.08" })
        ),
        h("linearGradient", { id: "silGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%" },
          h("stop", { offset: "0%", stopColor: "#ec4899", stopOpacity: "0.16" }),
          h("stop", { offset: "100%", stopColor: "#8b5cf6", stopOpacity: "0.12" })
        )
      ),
      /* Sweeping rhythmic gymnastics silk ribbons */
      h("path", {
        className: "gym-ribbon rib-1",
        d: "M -80 650 C 160 520, 290 740, 540 540 C 780 350, 920 140, 1340 210",
        fill: "none", stroke: "url(#ribA)", strokeWidth: "26", strokeLinecap: "round",
      }),
      h("path", {
        className: "gym-ribbon rib-2",
        d: "M -60 220 C 200 100, 420 340, 680 200 C 920 70, 1080 320, 1340 120",
        fill: "none", stroke: "url(#ribB)", strokeWidth: "14", strokeLinecap: "round",
      }),
      h("path", {
        className: "gym-ribbon rib-3",
        d: "M 180 840 C 380 640, 640 760, 880 560 C 1060 410, 1180 510, 1340 420",
        fill: "none", stroke: "url(#ribA)", strokeWidth: "10", strokeLinecap: "round",
      }),
      /* Rhythmic hoop rings */
      h("circle", { cx: "1085", cy: "175", r: "135", fill: "none", stroke: "url(#ribB)", strokeWidth: "3", strokeDasharray: "10 12", className: "gym-hoop" }),
      h("circle", { cx: "165", cy: "630", r: "110", fill: "none", stroke: "url(#ribA)", strokeWidth: "2.5", strokeDasharray: "6 10", className: "gym-hoop-rev" }),
      /* Abstract leaping gymnast silhouette (top right) */
      h("g", { className: "gym-sil sil-leap", transform: "translate(955, 62) scale(1.15)" },
        h("circle", { cx: "118", cy: "44", r: "13", fill: "url(#silGrad)" }),
        h("path", {
          d: "M 110 62 C 98 84, 84 102, 72 114 C 46 118, 22 128, 2 142 C 26 140, 52 136, 76 132 C 98 138, 128 154, 168 176 C 176 180, 184 176, 178 168 C 146 142, 122 124, 104 114 C 118 98, 134 86, 158 72 C 166 68, 162 58, 152 62 C 134 70, 120 78, 110 62 Z",
          fill: "url(#silGrad)",
        }),
        /* Flowing ribbon held by gymnast */
        h("path", {
          d: "M 158 64 C 194 42, 224 72, 256 44 C 278 24, 294 40, 314 20",
          fill: "none", stroke: "#f472b6", strokeOpacity: "0.28", strokeWidth: "4", strokeLinecap: "round",
        })
      ),
      /* Abstract arabesque / balance beam gymnast silhouette (bottom left) */
      h("g", { className: "gym-sil sil-beam", transform: "translate(38, 525) scale(1.05)" },
        h("line", { x1: "0", y1: "212", x2: "260", y2: "212", stroke: "#c084fc", strokeOpacity: "0.22", strokeWidth: "4", strokeLinecap: "round" }),
        h("circle", { cx: "132", cy: "58", r: "12", fill: "url(#silGrad)" }),
        h("path", {
          d: "M 128 74 C 122 96, 120 116, 122 134 L 116 206 C 116 212, 126 212, 128 204 L 138 142 C 162 126, 192 108, 226 88 C 234 83, 228 73, 218 78 C 186 94, 160 108, 138 118 C 142 96, 154 78, 174 56 C 180 50, 172 42, 164 48 C 148 62, 138 72, 128 74 Z",
          fill: "url(#silGrad)",
        }),
        h("path", {
          d: "M 122 96 C 98 92, 74 84, 52 70 C 44 65, 40 74, 48 80 C 70 96, 94 106, 120 110 Z",
          fill: "url(#silGrad)",
        })
      ),
      /* Twinkling 4-point pastel stars */
      ...[
        { x: 110, y: 110, s: 1.0, d: "0s" },
        { x: 560, y: 78, s: 0.8, d: "1.1s" },
        { x: 890, y: 260, s: 1.1, d: "0.5s" },
        { x: 1210, y: 490, s: 0.9, d: "1.8s" },
        { x: 640, y: 720, s: 0.85, d: "2.3s" },
        { x: 310, y: 690, s: 0.75, d: "0.8s" },
      ].map((st, idx) =>
        h("path", {
          key: idx,
          className: "gym-star",
          style: { animationDelay: st.d },
          transform: `translate(${st.x}, ${st.y}) scale(${st.s})`,
          d: "M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z",
          fill: idx % 2 === 0 ? "#f472b6" : "#a855f7",
          fillOpacity: "0.38",
        })
      )
    )
  );

/* ---------------- SNOW OVERLAY (OPTIONAL HELPER) ---------------- */

const SnowOverlay = ({ active }) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId = 0;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const w = () => canvas.offsetWidth || 1280;
    const ht = () => canvas.offsetHeight || 800;
    const flakes = Array.from({ length: 36 }, () => ({
      x: Math.random() * w(), y: Math.random() * ht(),
      r: 1.2 + Math.random() * 2.4, vy: 0.8 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.6, phase: Math.random() * Math.PI * 2,
      op: 0.35 + Math.random() * 0.5,
    }));
    let lastTs = 0;
    const tick = (ts) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden || ts - lastTs < 42) return;
      lastTs = ts;
      const width = w(); const height = ht();
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.phase += 0.03; f.y += f.vy; f.x += f.vx + Math.sin(f.phase) * 0.6;
        if (f.y > height + 6) { f.y = -6; f.x = Math.random() * width; }
        if (f.x < -6) f.x = width + 6;
        if (f.x > width + 6) f.x = -6;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 240, 250, ${f.op})`;
        ctx.fill();
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(rafId); window.removeEventListener("resize", resize); };
  }, [active]);
  if (!active) return null;
  return h("canvas", { ref: canvasRef, className: "snow-canvas", "aria-hidden": "true" });
};

/* ---------------- LIQUID GLASS SLIDER ---------------- */

const GlassSlider = ({ value, accent = "pink", label, onPreview, onCommit }) => {
  const ref = useRef(null);
  const dragging = useRef(false);
  const [isDrag, setIsDrag] = useState(false);

  const pctFromX = (x) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || r.width <= 0) return value;
    return Math.round(Math.min(1, Math.max(0, (x - r.left) / r.width)) * 100);
  };

  return h("div", {
    ref,
    role: "slider",
    "aria-label": label,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": value,
    className: `lg-slider tone-${accent} ${isDrag ? "is-drag" : ""}`,
    onPointerDown: (e) => {
      if (!e.isPrimary) return;
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
      dragging.current = true;
      setIsDrag(true);
      onPreview && onPreview(pctFromX(e.clientX));
    },
    onPointerMove: (e) => {
      if (!dragging.current) return;
      onPreview && onPreview(pctFromX(e.clientX));
    },
    onPointerUp: (e) => {
      if (!dragging.current) return;
      dragging.current = false;
      setIsDrag(false);
      haptic(8);
      onCommit && onCommit(pctFromX(e.clientX));
    },
    onPointerCancel: () => { dragging.current = false; setIsDrag(false); },
  },
    h("div", { className: "lg-slider-fill", style: { width: `${value}%` } }),
    h("div", { className: "lg-slider-thumb", style: { left: `clamp(10px, ${value}%, calc(100% - 10px))` } })
  );
};

/* ---------------- LIGHT BENTO CARD ---------------- */

const LightBentoCard = ({ hass, entityId, title, icon, accent = "pink", showColors = false, showEffects = false }) => {
  const st = hass?.states?.[entityId];
  const isUnavail = !st || st.state === "unavailable" || st.state === "unknown";
  const isOn = st?.state === "on";
  const bri = isOn ? Math.round(((st?.attributes?.brightness ?? 255) / 255) * 100) : 0;
  const curEffect = st?.attributes?.effect || "Solid";
  const [dragV, setDragV] = useState(null);
  const shown = dragV !== null ? dragV : bri;

  const toggle = () => {
    haptic(10);
    if (isOn) {
      hass.callService("light", "turn_off", { entity_id: entityId, transition: 1 });
    } else {
      hass.callService("light", "turn_on", { entity_id: entityId, brightness_pct: 80, transition: 1 });
    }
  };

  const commitBri = (v) => {
    setDragV(v);
    setTimeout(() => setDragV(null), 600);
    if (v <= 1) {
      hass.callService("light", "turn_off", { entity_id: entityId });
    } else {
      hass.callService("light", "turn_on", { entity_id: entityId, brightness_pct: v });
    }
  };

  const pickColor = (rgb) => {
    haptic(8);
    hass.callService("light", "turn_on", { entity_id: entityId, rgb_color: rgb, brightness_pct: Math.max(shown, 70) });
  };

  const pickEffect = (eff) => {
    haptic(8);
    hass.callService("light", "turn_on", { entity_id: entityId, effect: eff, brightness_pct: Math.max(shown, 75) });
  };

  return h("div", { className: `bento-card light-card ${isOn ? `is-on tone-${accent} gleam` : ""} ${isUnavail ? "is-dim" : ""}` },
    h("div", { className: "lc-top" },
      h("button", { type: "button", className: `lc-bulb-btn ${isOn ? "is-on" : ""}`, onClick: toggle, "aria-label": `Toggle ${title}` },
        h(SvgIcon, { d: ICONS[icon] || ICONS.bulb, size: 22 })
      ),
      h("div", { className: "lc-meta", onClick: toggle },
        h("div", { className: "lc-title" }, title),
        h("div", { className: "lc-sub mono" }, isUnavail ? "Offline" : isOn ? `${shown}%${showEffects && curEffect ? ` · ${curEffect}` : ""}` : "Off")
      ),
      h("button", { type: "button", className: `lc-pill mono ${isOn ? "is-on" : ""}`, onClick: toggle }, isOn ? "ON" : "OFF")
    ),

    h("div", { className: "lc-slider-row" },
      h(GlassSlider, { value: shown, accent, label: `${title} brightness`, onPreview: setDragV, onCommit: commitBri }),
      h("span", { className: "mono lc-pct" }, `${shown}%`)
    ),

    showColors && h("div", { className: "swatch-row" },
      COLOR_SWATCHES.map((sw) =>
        h("button", {
          key: sw.name, type: "button", className: "swatch-dot",
          style: { background: sw.hex },
          title: sw.name, "aria-label": `${title} ${sw.name}`,
          onClick: () => pickColor(sw.rgb),
        })
      )
    ),

    showEffects && h("div", { className: "effect-row" },
      WLED_EFFECTS.map((ef) =>
        h("button", {
          key: ef.id, type: "button",
          className: `eff-pill ${isOn && curEffect === ef.id ? "is-sel" : ""}`,
          onClick: () => pickEffect(ef.id),
        }, ef.label)
      )
    )
  );
};

/* ---------------- MUSIC STUDIO BENTO (RIGHT COLUMN) ---------------- */

const MediaItemCard = ({ item, mediaType, showType = false, onPlay }) => {
  const kind = item.media_type || mediaType;
  const img = cleanImg(item.image) || cleanImg(item.album?.image);
  const artistStr = Array.isArray(item.artists) && item.artists.length
    ? item.artists.map((a) => a.name).filter(Boolean).join(", ")
    : "";
  const typeLabel = kind === "radio" ? "Radio" : kind === "artist" ? "Artist" : kind === "album" ? "Album" : kind === "track" ? "Song" : "Playlist";
  const sub = artistStr ? (showType ? `${typeLabel} · ${artistStr}` : artistStr) : typeLabel;

  return h("button", { type: "button", className: "lib-item-btn", onClick: onPlay },
    img
      ? h("img", { src: img, alt: "", className: "lib-item-art" })
      : h("div", { className: "lib-item-art lib-art-empty" },
          h(SvgIcon, { d: kind === "radio" ? ICONS.radio : ICONS.music, size: 20 })
        ),
    h("div", { className: "lib-item-meta" },
      h("div", { className: "lib-item-name trunc" }, item.name),
      h("div", { className: "lib-item-sub trunc" }, sub)
    )
  );
};

const MayaMusicStudio = ({ hass }) => {
  const [playlists, setPlaylists] = useState([]);
  const [radios, setRadios] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [artists, setArtists] = useState([]);
  const [tracks, setTracks] = useState([]);
  const [loadedExtra, setLoadedExtra] = useState({});
  const [libTab, setLibTab] = useState("playlist");
  const [loadingLib, setLoadingLib] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [searchFilter, setSearchFilter] = useState("all");
  const [searching, setSearching] = useState(false);
  const [dragVol, setDragVol] = useState(null);

  const loadLibrary = async (forceType = null) => {
    if (!hass?.callWS) return;
    setLoadingLib(true);
    try {
      if (!forceType || forceType === "playlist" || forceType === "radio") {
        const [plRes, radRes] = await Promise.allSettled([
          hass.callWS({
            type: "call_service", domain: "music_assistant", service: "get_library",
            service_data: { config_entry_id: MA_CONFIG_ENTRY, media_type: "playlist", favorite: true },
            return_response: true,
          }),
          hass.callWS({
            type: "call_service", domain: "music_assistant", service: "get_library",
            service_data: { config_entry_id: MA_CONFIG_ENTRY, media_type: "radio", limit: 25 },
            return_response: true,
          }),
        ]);
        if (plRes.status === "fulfilled") setPlaylists(plRes.value?.response?.items || plRes.value?.items || []);
        if (radRes.status === "fulfilled") setRadios(radRes.value?.response?.items || radRes.value?.items || []);
      }
      if (forceType === "album" || forceType === "artist" || forceType === "track") {
        const res = await hass.callWS({
          type: "call_service", domain: "music_assistant", service: "get_library",
          service_data: { config_entry_id: MA_CONFIG_ENTRY, media_type: forceType, limit: 30 },
          return_response: true,
        });
        const items = res?.response?.items || res?.items || [];
        if (forceType === "album") setAlbums(items);
        if (forceType === "artist") setArtists(items);
        if (forceType === "track") setTracks(items);
        setLoadedExtra((p) => ({ ...p, [forceType]: true }));
      }
    } catch (_) {
    } finally { setLoadingLib(false); }
  };

  useEffect(() => {
    loadLibrary();
    ["album", "artist", "track"].forEach((t) => loadLibrary(t));
  }, []);

  const localFuzzyMatch = (q) => {
    const pool = [
      ...tracks.map((x) => ({ ...x, media_type: "track" })),
      ...artists.map((x) => ({ ...x, media_type: "artist" })),
      ...albums.map((x) => ({ ...x, media_type: "album" })),
      ...playlists.map((x) => ({ ...x, media_type: "playlist" })),
      ...radios.map((x) => ({ ...x, media_type: "radio" })),
    ];
    const scored = [];
    const seen = new Set();
    for (const item of pool) {
      const key = item.uri || `${item.media_type}:${item.name}`;
      if (seen.has(key)) continue;
      const s = Math.max(fuzzyScore(q, item.name), fuzzyScore(q, itemSearchText(item)) - 4);
      if (s >= 45) { seen.add(key); scored.push({ item, s }); }
    }
    scored.sort((a, b) => b.s - a.s);
    return scored.map((x) => x.item);
  };

  const mergeSearch = (r, localList, q) => {
    const remote = [
      ...(r.tracks || []).map((x) => ({ ...x, media_type: "track" })),
      ...(r.artists || []).map((x) => ({ ...x, media_type: "artist" })),
      ...(r.albums || []).map((x) => ({ ...x, media_type: "album" })),
      ...(r.playlists || []).map((x) => ({ ...x, media_type: "playlist" })),
      ...(r.radio || []).map((x) => ({ ...x, media_type: "radio" })),
    ];
    const seen = new Set();
    const out = [];
    for (const item of [...remote, ...localList]) {
      const key = item.uri || `${item.media_type}:${item.name}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const s = Math.max(fuzzyScore(q, item.name), fuzzyScore(q, itemSearchText(item)) - 4, 40);
      out.push({ item, s });
    }
    out.sort((a, b) => b.s - a.s);
    return out.map((x) => x.item);
  };

  const runSearch = async (e, overrideQ = null) => {
    if (e) e.preventDefault();
    const q = (overrideQ !== null ? overrideQ : searchQ).trim();
    if (!q) { setSearchResults(null); setSearchFilter("all"); return; }
    const localMatches = localFuzzyMatch(q);
    if (localMatches.length > 0) setSearchResults(localMatches);
    if (!hass?.callWS) return;
    if (e) haptic(8);
    setSearching(true);
    try {
      const fetchMA = async (term) => {
        const res = await hass.callWS({
          type: "call_service", domain: "music_assistant", service: "search",
          service_data: { config_entry_id: MA_CONFIG_ENTRY, name: term, limit: 12 },
          return_response: true,
        });
        return res?.response || res || {};
      };
      let r = await fetchMA(q);
      const rc = (r.tracks?.length || 0) + (r.artists?.length || 0) + (r.albums?.length || 0) + (r.playlists?.length || 0) + (r.radio?.length || 0);
      if (rc === 0 && localMatches.length > 0 && normStr(localMatches[0].name) !== normStr(q)) {
        r = await fetchMA(localMatches[0].name);
      }
      setSearchResults(mergeSearch(r, localMatches, q));
    } catch (_) {
      setSearchResults(localMatches);
    } finally { setSearching(false); }
  };

  useEffect(() => {
    const q = searchQ.trim();
    if (q.length < 2) return;
    const instant = localFuzzyMatch(q);
    if (instant.length > 0) setSearchResults(instant);
    const tid = setTimeout(() => { runSearch(null, q); }, 450);
    return () => clearTimeout(tid);
  }, [searchQ]);

  const st = hass?.states?.[MAYA_PLAYER];
  const isPlaying = st?.state === "playing";
  const track = st?.attributes?.media_title || (isPlaying ? "Playing" : "Ready for music");
  const artist = st?.attributes?.media_artist || "Maya's Echo Show 8";
  const art = cleanImg(st?.attributes?.entity_picture);
  const vol = st?.attributes?.volume_level != null ? Math.round(st.attributes.volume_level * 100) : 25;
  const shownVol = dragVol !== null ? dragVol : vol;
  const shuffleOn = Boolean(st?.attributes?.shuffle);
  const repeatMode = st?.attributes?.repeat || "off";

  const stepVol = (delta) => {
    const next = Math.max(0, Math.min(100, shownVol + delta));
    haptic(8);
    setDragVol(next);
    setTimeout(() => setDragVol(null), 600);
    hass.callService("media_player", "volume_set", { entity_id: MAYA_PLAYER, volume_level: next / 100 });
  };

  const playItem = (item, type) => {
    haptic(12);
    hass.callService("music_assistant", "play_media", {
      entity_id: MAYA_PLAYER, media_id: item.uri, media_type: item.media_type || type, enqueue: "replace",
    });
  };

  const isSearchMode = searchResults !== null;
  const libMap = { playlist: playlists, radio: radios, album: albums, artist: artists, track: tracks };
  const browseTabs = [
    { id: "playlist", label: "Playlists", count: playlists.length },
    { id: "radio", label: "Radio", count: radios.length },
    { id: "album", label: "Albums", count: loadedExtra.album ? albums.length : null },
    { id: "artist", label: "Artists", count: loadedExtra.artist ? artists.length : null },
    { id: "track", label: "Songs", count: loadedExtra.track ? tracks.length : null },
  ];
  const searchCounts = isSearchMode ? {
    all: searchResults.length,
    track: searchResults.filter((x) => x.media_type === "track").length,
    artist: searchResults.filter((x) => x.media_type === "artist").length,
    album: searchResults.filter((x) => x.media_type === "album").length,
    playlist: searchResults.filter((x) => x.media_type === "playlist").length,
    radio: searchResults.filter((x) => x.media_type === "radio").length,
  } : null;
  const searchTabs = [
    { id: "all", label: "All" },
    { id: "track", label: "Songs" },
    { id: "artist", label: "Artists" },
    { id: "album", label: "Albums" },
    { id: "playlist", label: "Playlists" },
    { id: "radio", label: "Radio" },
  ];
  const activeList = isSearchMode
    ? (searchFilter === "all" ? searchResults : searchResults.filter((x) => x.media_type === searchFilter))
    : (libMap[libTab] || []);

  return h("div", { className: "music-col" },
    /* Now Playing Bento Card */
    h("div", { className: `bento-card np-bento ${isPlaying ? "is-playing gleam" : ""}` },
      h("div", { className: "np-hero-row" },
        art
          ? h("img", { src: art, alt: "", className: "np-art" })
          : h("div", { className: "np-art np-art-empty" },
              isPlaying
                ? h("div", { className: "eq-bars" }, h("i"), h("i"), h("i"), h("i"))
                : h(SvgIcon, { d: ICONS.music, size: 42 })
            ),
        h("div", { className: "np-info" },
          h("div", { className: "np-pill-badge mono" },
            h("span", { className: `dot ${isPlaying ? "is-live" : ""}` }),
            h("span", null, isPlaying ? "Now Playing" : "Echo Show 8")
          ),
          h("div", { className: "np-title trunc" }, track),
          h("div", { className: "np-artist trunc" }, artist),
          h("div", { className: "np-transport" },
            h("button", { type: "button", className: `tr-sm ${shuffleOn ? "is-on" : ""}`, onClick: () => { haptic(8); hass.callService("media_player", "shuffle_set", { entity_id: MAYA_PLAYER, shuffle: !shuffleOn }); }, "aria-label": "Shuffle" }, h(SvgIcon, { d: ICONS.shuffle, size: 18 })),
            h("button", { type: "button", className: "tr-sm", onClick: () => { haptic(8); hass.callService("media_player", "media_previous_track", { entity_id: MAYA_PLAYER }); }, "aria-label": "Previous" }, h(SvgIcon, { d: ICONS.prev, size: 22 })),
            h("button", { type: "button", className: "tr-play", onClick: () => { haptic(12); hass.callService("media_player", "media_play_pause", { entity_id: MAYA_PLAYER }); }, "aria-label": isPlaying ? "Pause" : "Play" }, h(SvgIcon, { d: isPlaying ? ICONS.pause : ICONS.play, size: 28 })),
            h("button", { type: "button", className: "tr-sm", onClick: () => { haptic(8); hass.callService("media_player", "media_next_track", { entity_id: MAYA_PLAYER }); }, "aria-label": "Next" }, h(SvgIcon, { d: ICONS.next, size: 22 })),
            h("button", { type: "button", className: `tr-sm ${repeatMode !== "off" ? "is-on" : ""}`, onClick: () => { haptic(8); hass.callService("media_player", "repeat_set", { entity_id: MAYA_PLAYER, repeat: repeatMode === "off" ? "all" : "off" }); }, "aria-label": "Repeat" }, h(SvgIcon, { d: ICONS.repeat, size: 18 }))
          )
        )
      ),
      h("div", { className: "np-vol" },
        h("button", { type: "button", className: "vol-btn", onClick: () => stepVol(-5), "aria-label": "Volume down" }, h(SvgIcon, { d: ICONS.volDown, size: 18 })),
        h(GlassSlider, {
          value: shownVol, accent: "purple", label: "Music volume",
          onPreview: setDragVol,
          onCommit: (v) => { setDragVol(v); setTimeout(() => setDragVol(null), 600); hass.callService("media_player", "volume_set", { entity_id: MAYA_PLAYER, volume_level: v / 100 }); },
        }),
        h("button", { type: "button", className: "vol-btn", onClick: () => stepVol(5), "aria-label": "Volume up" }, h(SvgIcon, { d: ICONS.volUp, size: 18 })),
        h("span", { className: "mono vol-pct" }, `${shownVol}%`)
      )
    ),

    /* Search & Library Bento Card */
    h("div", { className: "bento-card lib-bento" },
      h("form", { className: "lg-search", onSubmit: runSearch },
        h("span", { className: "lg-search-ico" }, h(SvgIcon, { d: ICONS.search, size: 18 })),
        h("input", {
          type: "search",
          className: "lg-search-input",
          placeholder: "Search songs, artists, albums…",
          value: searchQ,
          onChange: (e) => {
            setSearchQ(e.target.value);
            if (!e.target.value.trim()) { setSearchResults(null); setSearchFilter("all"); }
          },
        }),
        searchQ && h("button", {
          type: "button", className: "lg-search-clear",
          onClick: () => { setSearchQ(""); setSearchResults(null); setSearchFilter("all"); },
          "aria-label": "Clear search",
        }, h(SvgIcon, { d: ICONS.close, size: 15 })),
        h("button", { type: "submit", className: "lg-search-go", disabled: searching }, searching ? "…" : "Go")
      ),

      h("div", { className: "lib-tab-row" },
        h("div", { className: "lib-tabs-scroll" },
          isSearchMode
            ? searchTabs.map((t) =>
                h("button", {
                  key: t.id, type: "button",
                  className: `lib-tab ${searchFilter === t.id ? "is-sel" : ""}`,
                  onClick: () => { haptic(8); setSearchFilter(t.id); },
                }, `${t.label} (${searchCounts[t.id]})`)
              )
            : browseTabs.map((t) =>
                h("button", {
                  key: t.id, type: "button",
                  className: `lib-tab ${libTab === t.id ? "is-sel" : ""}`,
                  onClick: () => { haptic(8); setLibTab(t.id); if ((t.id === "album" || t.id === "artist" || t.id === "track") && !loadedExtra[t.id]) loadLibrary(t.id); },
                }, t.count != null ? `${t.label} (${t.count})` : t.label)
              )
        ),
        isSearchMode
          ? h("button", { type: "button", className: "lib-util-btn mono", onClick: () => { haptic(8); setSearchResults(null); setSearchFilter("all"); } }, "← Back")
          : h("button", { type: "button", className: "lib-util-btn mono", onClick: () => loadLibrary(libTab) }, loadingLib ? "…" : "Sync")
      ),

      activeList.length > 0
        ? h("div", { className: "lib-grid" },
            activeList.map((item, idx) =>
              h(MediaItemCard, {
                key: `${item.uri || item.name}-${idx}`,
                item,
                mediaType: item.media_type || libTab,
                showType: isSearchMode,
                onPlay: () => playItem(item, item.media_type || libTab),
              })
            )
          )
        : h("div", { className: "lib-empty" },
            searching ? `Searching for "${searchQ}"…` : isSearchMode ? `No matches for "${searchQ}"` : loadingLib ? "Loading music…" : "Tap Sync or search above"
          )
    )
  );
};

/* ---------------- MAIN APP ---------------- */

const MayaGymApp = ({ hass }) => {
  const [now, setNow] = useState(() => new Date());
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("jg_theme") || "pastel"; } catch (_) { return "pastel"; }
  });

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);

  const toggleTheme = () => {
    haptic(8);
    const next = theme === "pastel" ? "night" : "pastel";
    setTheme(next);
    try { localStorage.setItem("jg_theme", next); } catch (_) {}
  };

  const snowOn = hass?.states?.[SNOW_ENTITY]?.state === "on";
  const toggleSnow = () => {
    haptic(8);
    hass.callService("input_boolean", "toggle", { entity_id: SNOW_ENTITY });
  };

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const dateStr = now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const hr = now.getHours();
  const greet = hr < 12 ? "Morning Maya" : hr < 17 ? "Hi Maya" : "Evening Maya";

  const applyMood = (mood) => {
    haptic(12);
    if (mood === "off") {
      Object.values(LIGHTS).forEach((id) => hass.callService("light", "turn_off", { entity_id: id, transition: 1 }));
    } else if (mood === "bright") {
      hass.callService("light", "turn_on", { entity_id: LIGHTS.ceiling, brightness_pct: 100, transition: 1 });
      hass.callService("light", "turn_on", { entity_id: LIGHTS.rgb, brightness_pct: 100, rgb_color: [255, 225, 235], transition: 1 });
      hass.callService("light", "turn_on", { entity_id: LIGHTS.cupboard, brightness_pct: 100, rgb_color: [255, 225, 245], effect: "Solid" });
    } else if (mood === "pink") {
      hass.callService("light", "turn_on", { entity_id: LIGHTS.ceiling, brightness_pct: 55, transition: 1 });
      hass.callService("light", "turn_on", { entity_id: LIGHTS.rgb, brightness_pct: 90, rgb_color: [255, 105, 185], transition: 1 });
      hass.callService("light", "turn_on", { entity_id: LIGHTS.cupboard, brightness_pct: 90, rgb_color: [244, 114, 182], effect: "Solid" });
    } else if (mood === "sparkle") {
      hass.callService("light", "turn_on", { entity_id: LIGHTS.ceiling, brightness_pct: 25, transition: 1 });
      hass.callService("light", "turn_on", { entity_id: LIGHTS.rgb, brightness_pct: 85, rgb_color: [175, 105, 255], transition: 1 });
      hass.callService("light", "turn_on", { entity_id: LIGHTS.cupboard, brightness_pct: 90, rgb_color: [192, 132, 252], effect: "Fairytwinkle" });
    }
  };

  const anyLightOn = Object.values(LIGHTS).some((id) => hass?.states?.[id]?.state === "on");

  return h("div", { className: `jg-root ${theme === "night" ? "theme-night" : "theme-pastel"}` },
    h(GymnasticsBackdrop),
    h(SnowOverlay, { active: snowOn }),

    h("div", { className: "bento-stage" },
      /* LEFT COLUMN: HEADER + MOODS + LIGHTS BENTO */
      h("section", { className: "lights-col", "aria-label": "Maya's Lights" },
        /* Hero Header Bento */
        h("div", { className: "bento-card hero-bento" },
          h("div", { className: "hero-left" },
            h("div", { className: "hero-badge" }, h(SvgIcon, { d: ICONS.sparkle, size: 13 }), h("span", null, "MAYA'S ROOM")),
            h("div", { className: "hero-greet" }, greet),
            h("div", { className: "hero-date" }, dateStr)
          ),
          h("div", { className: "hero-right" },
            h("div", { className: "hero-clock mono" }, hh, h("span", { className: "colon" }, ":"), mm),
            h("div", { className: "hero-tools" },
              h("button", { type: "button", className: `icon-pill ${snowOn ? "is-snow" : ""}`, onClick: toggleSnow, "aria-label": "Toggle snow" },
                h(SvgIcon, { d: ICONS.snowflake, size: 15 })
              ),
              h("button", { type: "button", className: "icon-pill", onClick: toggleTheme, "aria-label": "Switch theme" },
                h(SvgIcon, { d: theme === "pastel" ? ICONS.moon : ICONS.sun, size: 15 })
              )
            )
          )
        ),

        /* Quick Moods Bento Row */
        h("div", { className: "mood-grid" },
          h("button", { type: "button", className: "bento-card mood-btn mood-pink", onClick: () => applyMood("pink") },
            h(SvgIcon, { d: ICONS.sparkle, size: 18 }), h("span", null, "Gym Pink")
          ),
          h("button", { type: "button", className: "bento-card mood-btn mood-purple", onClick: () => applyMood("sparkle") },
            h(SvgIcon, { d: ICONS.palette, size: 18 }), h("span", null, "Sparkle")
          ),
          h("button", { type: "button", className: "bento-card mood-btn mood-bright", onClick: () => applyMood("bright") },
            h(SvgIcon, { d: ICONS.sun, size: 18 }), h("span", null, "Bright")
          ),
          h("button", { type: "button", className: `bento-card mood-btn mood-off ${anyLightOn ? "is-armed" : ""}`, onClick: () => applyMood("off") },
            h(SvgIcon, { d: ICONS.power, size: 18 }), h("span", null, "All Off")
          )
        ),

        /* Light Cards Stack */
        h("div", { className: "lights-stack" },
          h(LightBentoCard, { hass, entityId: LIGHTS.ceiling, title: "Ceiling Light", icon: "bulb", accent: "pink" }),
          h(LightBentoCard, { hass, entityId: LIGHTS.rgb, title: "RGB Lamp", icon: "palette", accent: "purple", showColors: true }),
          h(LightBentoCard, { hass, entityId: LIGHTS.cupboard, title: "Cupboard Lights", icon: "strip", accent: "pink", showColors: true, showEffects: true })
        )
      ),

      /* RIGHT COLUMN: MUSIC CONTROL BENTO */
      h("section", { className: "music-wrap", "aria-label": "Maya's Music" },
        h(MayaMusicStudio, { hass })
      )
    )
  );
};

/* ---------------- STYLES ---------------- */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');

:host { display: block; width: 100%; height: 100%; }
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }

.jg-root {
  --font-display: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
  position: relative; width: 100%; height: 100dvh; min-height: 100vh; overflow: hidden;
  font-family: var(--font-display);
  transition: background 260ms ease, color 220ms ease;
}

/* Pastel Pink & Lavender Day Theme (Default) */
.theme-pastel {
  --bg:
    radial-gradient(900px 620px at 10% 8%, rgba(249, 168, 212, 0.55), transparent 62%),
    radial-gradient(820px 580px at 90% 14%, rgba(196, 181, 253, 0.56), transparent 60%),
    radial-gradient(760px 520px at 55% 96%, rgba(251, 207, 232, 0.48), transparent 58%),
    linear-gradient(145deg, #fdf2f8 0%, #f5f0ff 52%, #fce7f3 100%);
  --card-bg: linear-gradient(145deg, rgba(255, 255, 255, 0.76) 0%, rgba(255, 255, 255, 0.52) 55%, rgba(253, 244, 255, 0.68) 100%);
  --card-border: rgba(255, 255, 255, 0.85);
  --card-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.96), inset 0 -1px 0 rgba(192, 132, 252, 0.22), 0 12px 32px rgba(139, 92, 246, 0.10);
  --surface-2: rgba(255, 255, 255, 0.62);
  --line: rgba(168, 85, 247, 0.16);
  --ink: #2e1842;
  --muted: #7b6194;
  --pink: #ec4899;
  --pink-soft: rgba(236, 72, 153, 0.16);
  --purple: #9333ea;
  --purple-soft: rgba(147, 51, 234, 0.15);
  --track-bg: rgba(168, 85, 247, 0.14);
  background: var(--bg);
  color: var(--ink);
}

/* Dreamy Lavender Twilight Night Theme */
.theme-night {
  --bg:
    radial-gradient(900px 620px at 12% 10%, rgba(236, 72, 153, 0.24), transparent 60%),
    radial-gradient(840px 600px at 88% 16%, rgba(168, 85, 247, 0.28), transparent 60%),
    radial-gradient(720px 520px at 50% 95%, rgba(244, 114, 182, 0.18), transparent 58%),
    linear-gradient(145deg, #1a1026 0%, #211532 52%, #191127 100%);
  --card-bg: linear-gradient(145deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 50%, rgba(244, 114, 182, 0.07) 100%);
  --card-border: rgba(249, 168, 212, 0.22);
  --card-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 -1px 0 rgba(192, 132, 252, 0.20), 0 14px 36px rgba(10, 4, 20, 0.42);
  --surface-2: rgba(255, 255, 255, 0.09);
  --line: rgba(249, 168, 212, 0.18);
  --ink: #fdf2f8;
  --muted: #cbb6de;
  --pink: #f472b6;
  --pink-soft: rgba(244, 114, 182, 0.22);
  --purple: #c084fc;
  --purple-soft: rgba(192, 132, 252, 0.22);
  --track-bg: rgba(15, 8, 26, 0.55);
  background: var(--bg);
  color: var(--ink);
}

.mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
.trunc { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Abstract Gymnastics Background Layer */
.gym-bg { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
.gym-svg { width: 100%; height: 100%; display: block; }
@keyframes ribbonFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-7px); }
}
@keyframes starTwinkle {
  0%, 100% { opacity: 0.25; transform: scale(0.88); }
  50% { opacity: 0.78; transform: scale(1.12); }
}
@keyframes hoopSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.rib-1 { animation: ribbonFloat 9s ease-in-out infinite; }
.rib-2 { animation: ribbonFloat 11s ease-in-out infinite reverse; }
.gym-star { transform-box: fill-box; transform-origin: center; animation: starTwinkle 4.2s ease-in-out infinite; }
.gym-hoop { transform-box: fill-box; transform-origin: center; animation: hoopSpin 70s linear infinite; }
.gym-hoop-rev { transform-box: fill-box; transform-origin: center; animation: hoopSpin 85s linear infinite reverse; }
.snow-canvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 40; }

/* Main 2-Column Bento Grid */
.bento-stage {
  position: relative; z-index: 2;
  display: grid; grid-template-columns: 46% 1fr; gap: 14px;
  width: 100%; height: 100%; padding: 14px;
}
@media (max-width: 860px) {
  .bento-stage { grid-template-columns: 1fr; overflow-y: auto; }
}

.lights-col, .music-wrap, .music-col {
  display: flex; flex-direction: column; gap: 12px; min-height: 0; min-width: 0;
}

/* Liquid Glass Bento Card */
.bento-card {
  position: relative;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 22px;
  box-shadow: var(--card-shadow);
  overflow: hidden;
}

/* Subtle metallic pastel rim gleam on active cards */
@property --gleam-ang { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes gleamSpin { to { --gleam-ang: 360deg; } }
.gleam::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.5px; pointer-events: none;
  background: conic-gradient(from var(--gleam-ang), transparent 0deg, rgba(244, 114, 182, 0.72) 45deg, rgba(192, 132, 252, 0.78) 95deg, transparent 150deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  animation: gleamSpin 7s linear infinite;
}

/* Hero Greeting & Clock */
.hero-bento {
  padding: 14px 18px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-shrink: 0;
}
.hero-badge {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em;
  color: var(--pink); background: var(--pink-soft);
  padding: 3px 9px; border-radius: 999px; margin-bottom: 5px;
}
.hero-greet { font-size: 22px; font-weight: 800; letter-spacing: -0.025em; line-height: 1.1; }
.hero-date { font-size: 12.5px; color: var(--muted); font-weight: 600; margin-top: 2px; }
.hero-right { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
.hero-clock { font-size: 28px; font-weight: 600; letter-spacing: -0.04em; line-height: 1; }
.colon { opacity: 0.55; margin: 0 1px; }
.hero-tools { display: flex; gap: 6px; }
.icon-pill {
  width: 32px; height: 32px; border-radius: 999px;
  background: var(--surface-2); border: 1px solid var(--line); color: var(--ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
  transition: transform 220ms cubic-bezier(0.34, 1.38, 0.64, 1);
}
.icon-pill:active { transform: scale(0.9); }
.icon-pill.is-snow { background: rgba(125, 211, 252, 0.22); border-color: rgba(125, 211, 252, 0.55); color: #38bdf8; }

/* Quick Moods Row */
.mood-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 9px; flex-shrink: 0; }
.mood-btn {
  height: 54px; padding: 0 8px; border-radius: 16px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
  font-family: var(--font-display); font-size: 12px; font-weight: 700; color: var(--ink); cursor: pointer;
  transition: transform 240ms cubic-bezier(0.34, 1.38, 0.64, 1);
}
.mood-btn:active { transform: scale(0.93); }
.mood-pink { color: var(--pink); }
.mood-purple { color: var(--purple); }
.mood-bright { color: #d97706; }
.theme-night .mood-bright { color: #fcd34d; }
.mood-off.is-armed { color: #e11d48; }

/* Light Bento Cards */
.lights-stack { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; }
.light-card {
  flex: 1; min-height: 0; padding: 12px 15px;
  display: flex; flex-direction: column; justify-content: center; gap: 9px;
  transition: border-color 180ms ease;
}
.light-card.is-dim { opacity: 0.68; }
.lc-top { display: flex; align-items: center; gap: 11px; }
.lc-bulb-btn {
  width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0;
  background: var(--surface-2); border: 1px solid var(--line); color: var(--muted);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
  transition: transform 240ms cubic-bezier(0.34, 1.38, 0.64, 1), background 180ms ease, color 180ms ease;
}
.lc-bulb-btn:active { transform: scale(0.9); }
.lc-bulb-btn.is-on {
  background: linear-gradient(135deg, #f472b6 0%, #c084fc 100%);
  border-color: transparent; color: #ffffff;
  box-shadow: 0 6px 18px rgba(236, 72, 153, 0.34);
}
.lc-meta { flex: 1; min-width: 0; cursor: pointer; }
.lc-title { font-size: 15.5px; font-weight: 700; line-height: 1.15; }
.lc-sub { font-size: 12px; color: var(--muted); margin-top: 2px; }
.lc-pill {
  height: 30px; padding: 0 12px; border-radius: 999px;
  background: var(--surface-2); border: 1px solid var(--line); color: var(--muted);
  font-size: 11px; font-weight: 700; cursor: pointer;
}
.lc-pill.is-on { background: var(--pink-soft); border-color: rgba(236, 72, 153, 0.42); color: var(--pink); }

.lc-slider-row { display: flex; align-items: center; gap: 10px; }
.lc-pct { font-size: 12.5px; color: var(--muted); min-width: 36px; text-align: right; font-weight: 600; }

/* Liquid Glass Slider */
.lg-slider {
  position: relative; flex: 1; height: 28px; border-radius: 999px;
  background: var(--track-bg); border: 1px solid var(--line);
  overflow: hidden; touch-action: none; cursor: ew-resize;
  box-shadow: inset 0 2px 5px rgba(46, 24, 66, 0.12);
}
.lg-slider-fill {
  position: absolute; top: 0; bottom: 0; left: 0; border-radius: 999px;
  background: linear-gradient(90deg, #f472b6 0%, #c084fc 100%);
  transition: width 70ms linear;
}
.lg-slider.tone-purple .lg-slider-fill {
  background: linear-gradient(90deg, #a855f7 0%, #f472b6 100%);
}
.lg-slider.is-drag .lg-slider-fill { transition: none; }
.lg-slider-thumb {
  position: absolute; top: 50%; width: 20px; height: 20px; border-radius: 999px;
  transform: translate(-50%, -50%);
  background: linear-gradient(145deg, rgba(255,255,255,0.96), rgba(253,242,248,0.82));
  box-shadow: 0 2px 8px rgba(46, 24, 66, 0.28), inset 0 1px 0 #ffffff;
  pointer-events: none; transition: transform 180ms cubic-bezier(0.34, 1.38, 0.64, 1);
}
.lg-slider.is-drag .lg-slider-thumb { transform: translate(-50%, -50%) scale(1.16); }

/* Color Swatches & WLED Effects */
.swatch-row { display: flex; align-items: center; gap: 8px; }
.swatch-dot {
  flex: 1; height: 24px; border-radius: 999px; border: 2px solid rgba(255, 255, 255, 0.78);
  cursor: pointer; box-shadow: 0 3px 8px rgba(46, 24, 66, 0.14);
  transition: transform 220ms cubic-bezier(0.34, 1.38, 0.64, 1);
}
.swatch-dot:active { transform: scale(0.9); }

.effect-row { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; }
.effect-row::-webkit-scrollbar { display: none; }
.eff-pill {
  height: 28px; padding: 0 11px; border-radius: 999px; flex-shrink: 0;
  background: var(--surface-2); border: 1px solid var(--line); color: var(--muted);
  font-family: var(--font-display); font-size: 11.5px; font-weight: 700; cursor: pointer;
}
.eff-pill.is-sel {
  background: linear-gradient(135deg, #ec4899 0%, #9333ea 100%);
  border-color: transparent; color: #ffffff;
}

/* RIGHT COLUMN: MUSIC STUDIO */
.np-bento { padding: 16px 18px; display: flex; flex-direction: column; gap: 14px; flex-shrink: 0; }
.np-hero-row { display: flex; align-items: center; gap: 16px; }
.np-art {
  width: 144px; height: 144px; border-radius: 20px; object-fit: cover; flex-shrink: 0;
  box-shadow: 0 14px 32px rgba(147, 51, 234, 0.24), 0 0 0 1px rgba(255, 255, 255, 0.45);
}
.np-art-empty {
  background: linear-gradient(135deg, rgba(244, 114, 182, 0.28) 0%, rgba(192, 132, 252, 0.34) 100%);
  color: var(--pink); display: flex; align-items: center; justify-content: center;
}
.np-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.np-pill-badge {
  display: inline-flex; align-items: center; gap: 6px; align-self: flex-start;
  padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 600;
  background: var(--purple-soft); color: var(--purple);
}
.dot { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); }
.dot.is-live { background: var(--pink); box-shadow: 0 0 8px var(--pink); }
.np-title { font-size: 21px; font-weight: 800; letter-spacing: -0.025em; line-height: 1.15; }
.np-artist { font-size: 14px; color: var(--muted); font-weight: 600; }

.np-transport { display: flex; align-items: center; gap: 8px; margin-top: 8px; }
.tr-sm {
  width: 44px; height: 44px; border-radius: 14px;
  background: var(--surface-2); border: 1px solid var(--line); color: var(--ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
  transition: transform 220ms cubic-bezier(0.34, 1.38, 0.64, 1);
}
.tr-sm:active, .tr-play:active, .vol-btn:active { transform: scale(0.92); }
.tr-sm.is-on { color: var(--pink); border-color: rgba(236, 72, 153, 0.45); background: var(--pink-soft); }
.tr-play {
  flex: 1; height: 50px; border-radius: 16px; border: 0;
  background: linear-gradient(135deg, #ec4899 0%, #9333ea 100%);
  color: #ffffff; box-shadow: 0 8px 22px rgba(236, 72, 153, 0.34);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
  transition: transform 240ms cubic-bezier(0.34, 1.38, 0.64, 1);
}

.np-vol { display: flex; align-items: center; gap: 10px; }
.vol-btn {
  width: 36px; height: 36px; border-radius: 12px; flex-shrink: 0;
  background: var(--surface-2); border: 1px solid var(--line); color: var(--ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.vol-pct { font-size: 12.5px; color: var(--muted); min-width: 36px; text-align: right; font-weight: 600; }

/* Animated Equalizer */
.eq-bars { display: inline-flex; align-items: flex-end; gap: 4px; height: 32px; }
.eq-bars i {
  display: block; width: 5px; border-radius: 999px;
  background: linear-gradient(0deg, #ec4899, #a855f7);
  animation: eqBounce 0.9s ease-in-out infinite;
}
.eq-bars i:nth-child(2) { animation-delay: 0.18s; }
.eq-bars i:nth-child(3) { animation-delay: 0.36s; }
.eq-bars i:nth-child(4) { animation-delay: 0.54s; }
@keyframes eqBounce { 0%, 100% { height: 8px; } 50% { height: 30px; } }

/* Library & Liquid Glass Fuzzy Search */
.lib-bento {
  flex: 1; min-height: 0; padding: 14px 16px;
  display: flex; flex-direction: column; gap: 10px;
}
.lg-search {
  display: flex; align-items: center; gap: 9px;
  height: 48px; padding: 0 6px 0 15px; border-radius: 999px; flex-shrink: 0;
  background: var(--surface-2);
  border: 1px solid var(--card-border);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 rgba(192, 132, 252, 0.22), 0 8px 22px rgba(139, 92, 246, 0.10);
  transition: transform 280ms cubic-bezier(0.34, 1.38, 0.64, 1), border-color 180ms ease;
}
.lg-search:focus-within { transform: scale(1.012); border-color: var(--pink); }
.lg-search-ico { display: inline-flex; color: var(--pink); flex-shrink: 0; }
.lg-search-input {
  flex: 1; min-width: 0; height: 100%; background: transparent; border: 0; outline: none;
  color: var(--ink); font-family: var(--font-display); font-size: 14px; font-weight: 600;
}
.lg-search-input::placeholder { color: var(--muted); font-weight: 500; }
.lg-search-clear {
  width: 30px; height: 30px; border-radius: 999px; border: 0;
  background: var(--pink-soft); color: var(--pink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.lg-search-go {
  height: 36px; padding: 0 16px; border-radius: 999px; border: 0;
  background: linear-gradient(135deg, #ec4899 0%, #9333ea 100%);
  color: #ffffff; font-family: var(--font-display); font-size: 13px; font-weight: 700; cursor: pointer;
}
.lg-search-go:active { transform: scale(0.94); }

.lib-tab-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }
.lib-tabs-scroll { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; }
.lib-tabs-scroll::-webkit-scrollbar { display: none; }
.lib-tab {
  height: 32px; padding: 0 12px; border-radius: 999px; flex-shrink: 0;
  background: var(--surface-2); border: 1px solid var(--line); color: var(--muted);
  font-family: var(--font-display); font-size: 12px; font-weight: 700; cursor: pointer;
}
.lib-tab.is-sel {
  background: linear-gradient(135deg, #ec4899 0%, #9333ea 100%);
  border-color: transparent; color: #ffffff;
}
.lib-util-btn {
  height: 30px; padding: 0 10px; border-radius: 999px; flex-shrink: 0;
  background: var(--surface-2); border: 1px solid var(--line); color: var(--muted);
  font-size: 11.5px; font-weight: 600; cursor: pointer;
}

.lib-grid {
  flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin;
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; align-content: start;
}
.lib-item-btn {
  display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 15px;
  background: var(--surface-2); border: 1px solid var(--line); color: var(--ink);
  text-align: left; cursor: pointer; min-width: 0;
  transition: transform 220ms cubic-bezier(0.34, 1.38, 0.64, 1), border-color 160ms ease;
}
.lib-item-btn:active { transform: scale(0.96); }
.lib-item-btn:hover { border-color: rgba(236, 72, 153, 0.45); }
.lib-item-art { width: 44px; height: 44px; border-radius: 11px; object-fit: cover; flex-shrink: 0; }
.lib-art-empty {
  background: linear-gradient(135deg, var(--pink-soft), var(--purple-soft));
  color: var(--pink); display: flex; align-items: center; justify-content: center;
}
.lib-item-meta { flex: 1; min-width: 0; }
.lib-item-name { font-size: 13px; font-weight: 700; }
.lib-item-sub { font-size: 11.5px; color: var(--muted); margin-top: 1px; }
.lib-empty {
  flex: 1; display: flex; align-items: center; justify-content: center;
  font-size: 13.5px; color: var(--muted); font-weight: 600; text-align: center;
}
`;

/* ---------------- WEB COMPONENT ---------------- */

class MayaGymCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._root = null;
    this._hass = null;
  }

  setConfig(config) { this._config = config || {}; }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  connectedCallback() {
    if (!this._mount) {
      const style = document.createElement("style");
      style.textContent = STYLES;
      this._mount = document.createElement("div");
      this._mount.style.width = "100%";
      this._mount.style.height = "100%";
      this.shadowRoot.appendChild(style);
      this.shadowRoot.appendChild(this._mount);
      this._root = createRoot(this._mount);
    }
    this._render();
  }

  disconnectedCallback() {
    if (this._root) { this._root.unmount(); this._root = null; }
  }

  _render() {
    if (!this._root || !this._hass) return;
    this._root.render(h(MayaGymApp, { hass: this._hass }));
  }

  getCardSize() { return 10; }
}

if (!customElements.get("maya-gym-card")) {
  customElements.define("maya-gym-card", MayaGymCard);
}
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "maya-gym-card")) {
  window.customCards.push({
    type: "maya-gym-card",
    name: "Maya Gymnastics Bento",
    description: "Pastel pink & purple gymnastics Bento dashboard for Maya's Echo Show 8",
  });
}
