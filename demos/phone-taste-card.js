import React, { useState, useEffect, useRef } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const h = React.createElement;

const FONT_ID = "pt-taste-fonts";
const ensureFonts = () => {
  if (typeof document === "undefined" || document.getElementById(FONT_ID)) return;
  const link = document.createElement("link");
  link.id = FONT_ID;
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?family=Geist:wght@400..600&family=Geist+Mono:wght@400..500&display=swap";
  document.head.appendChild(link);
};

const haptic = (ms = 14) => {
  try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {}
};

const ICONS = {
  home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
  rooms: "M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z",
  climate: "M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0zM12 4a1 1 0 0 1 1 1v3h-2V5a1 1 0 0 1 1-1z",
  media: "M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z",
  bulb: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z",
  lamp: "M8 2h8l3 9H5l3-9zm3 11h2v7h3v2H8v-2h3v-7z",
  blinds: "M20 19V3H4v16H2v2h20v-2h-2zM6 5h12v2H6V5zm0 4h12v2H6V9zm0 4h12v2H6v-2zm0 4h12v2H6v-2z",
  blindsOpen: "M20 19V3H4v16H2v2h20v-2h-2zM6 5h12v2H6V5zm0 4h12v10H6V9z",
  tv: "M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z",
  lock: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",
  unlock: "M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z",
  bell: "M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",
  camera: "M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z",
  bolt: "M11 21h-1l1-7H7.5c-.88 0-.33-.75-.31-.78C8.48 10.94 10.42 7.54 13.01 3h1l-1 7h3.51c.4 0 .62.19.4.66C12.97 17.55 11 21 11 21z",
  flame: "M13.5 2s.5 2.5-1.5 4.5S9 10 9 13a3 3 0 0 0 6 0c0-1.5-.8-2.8-1.5-3.8 2.2 1 4.5 3.2 4.5 6.3a6 6 0 1 1-12 0C6 10.5 11.5 6.5 13.5 2z",
  drop: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z",
  broom: "M19.36 2.72l1.42 1.42-5.72 5.71c1.07 1.54 1.22 3.39.32 4.59L9.06 8.12c1.2-.9 3.05-.75 4.59.32l5.71-5.72zM5.93 17.57c-2.01-2.01-3.24-4.41-3.58-6.65l4.88-2.09 7.44 7.44-2.09 4.88c-2.24-.34-4.64-1.57-6.65-3.58z",
  plane: "M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",
  scene: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6L12 2z",
  leaving: "M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5a2 2 0 0 0-2 2v4h2V5h14v14H5v-4H3v4a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z",
  power: "M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.05.88-3.89 2.29-5.18L5.88 5.4A8.96 8.96 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83z",
  minus: "M5 11h14v2H5z",
  plus: "M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z",
  close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  info: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",
  play: "M8 5v14l11-7z",
  pause: "M6 19h4V5H6v14zm8-14v14h4V5h-4z",
  prev: "M6 6h2v12H6zm3.5 6l8.5 6V6z",
  next: "M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z",
  up: "M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z",
  down: "M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z",
  left: "M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6z",
  right: "M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z",
  back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
  volUp: "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
  volDown: "M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z",
  mute: "M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z",
  stop: "M6 6h12v12H6z",
  menu: "M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z",
  speaker: "M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 16c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z",
  shuffle: "M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z",
  repeat: "M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z",
  refresh: "M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
  sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5h-1v3h2V2h-1zm0 17h-1v3h2v-3h-1zM2 11v2h3v-2H2zm17 0v2h3v-2h-3zM4.93 3.51L3.51 4.93l2.12 2.12 1.42-1.42-2.12-2.12zm14.14 14.14l-1.42 1.42 2.12 2.12 1.42-1.42-2.12-2.12zM19.07 3.51l-2.12 2.12 1.42 1.42 2.12-2.12-1.42-1.42zM7.05 17.65l-2.12 2.12 1.42 1.42 2.12-2.12-1.42-1.42z",
  moon: "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z",
};

const SvgIcon = ({ d, size = 20, color = "currentColor", style }) =>
  h("svg", {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    "aria-hidden": "true",
    style: { fill: color, display: "block", flexShrink: 0, ...style },
  }, h("path", { d }));

const useLongPress = (onLongPress, onShortClick, ms = 420) => {
  const timerRef = useRef(null);
  const firedRef = useRef(false);
  const movedRef = useRef(false);
  const startRef = useRef(null);

  const onPointerDown = (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.closest?.("[data-stop-lp]"))) return;
    firedRef.current = false;
    movedRef.current = false;
    startRef.current = { x: e.clientX, y: e.clientY };
    clearTimeout(timerRef.current);
    if (onLongPress) {
      timerRef.current = setTimeout(() => {
        firedRef.current = true;
        haptic(20);
        onLongPress(e);
      }, ms);
    }
  };

  const onPointerMove = (e) => {
    if (!startRef.current) return;
    if (Math.hypot(e.clientX - startRef.current.x, e.clientY - startRef.current.y) > 12) {
      movedRef.current = true;
      clearTimeout(timerRef.current);
    }
  };

  const cancel = () => clearTimeout(timerRef.current);

  const onClick = (e) => {
    if (firedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      firedRef.current = false;
      return;
    }
    if (movedRef.current) return;
    if (onShortClick) {
      haptic(8);
      onShortClick(e);
    }
  };

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: cancel,
    onPointerLeave: cancel,
    onPointerCancel: cancel,
    onContextMenu: (e) => e.preventDefault(),
    onClick,
  };
};

const SafeSlider = ({ value, variant = "warm", onPreview, onCommit, label }) => {
  const wrapRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const stRef = useRef({ mode: "idle", pointerId: null, sx: 0, sy: 0, st: 0, last: value });

  const pctFromX = (x) => {
    const el = wrapRef.current;
    if (!el) return value;
    const r = el.getBoundingClientRect();
    return r.width > 0 ? Math.max(0, Math.min(100, Math.round(((x - r.left) / r.width) * 100))) : value;
  };
  const abort = () => {
    stRef.current.mode = "aborted";
    stRef.current.pointerId = null;
    setDragging(false);
    onPreview && onPreview(null);
  };

  return h("div", {
    ref: wrapRef,
    "data-stop-lp": "true",
    role: "slider",
    "aria-label": label,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": value,
    className: `p-slider ${dragging ? "is-drag" : ""}`,
    onPointerDown: (e) => {
      if (!e.isPrimary) return;
      stRef.current = { mode: "pending", pointerId: e.pointerId, sx: e.clientX, sy: e.clientY, st: performance.now(), last: value };
    },
    onPointerMove: (e) => {
      const s = stRef.current;
      if (s.pointerId !== e.pointerId) return;
      const dx = e.clientX - s.sx, dy = e.clientY - s.sy;
      if (s.mode === "pending") {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx) * 0.8) { abort(); return; }
        if (Math.abs(dx) >= 10 && Math.abs(dx) > Math.abs(dy) * 1.6) {
          s.mode = "dragging"; setDragging(true);
          try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
          const n = pctFromX(e.clientX); s.last = n; onPreview && onPreview(n);
        }
      } else if (s.mode === "dragging") {
        if (Math.abs(dy) > 52) { try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (_) {} abort(); return; }
        const n = pctFromX(e.clientX); s.last = n; onPreview && onPreview(n);
      }
    },
    onPointerUp: (e) => {
      const s = stRef.current;
      if (s.pointerId !== e.pointerId) return;
      const was = s.mode === "dragging";
      const val = was ? pctFromX(e.clientX) : s.last;
      s.mode = "idle"; s.pointerId = null; setDragging(false);
      if (was) { haptic(10); onCommit && onCommit(val); }
      else onPreview && onPreview(null);
    },
    onPointerCancel: (e) => { if (stRef.current.pointerId === e.pointerId) abort(); },
  },
    h("div", { className: "p-slider-track" },
      h("div", { className: `p-slider-fill v-${variant}`, style: { width: `${value}%` } })
    ),
    value > 2 && h("div", {
      className: `p-slider-lens v-${variant}`,
      style: { left: `clamp(4px, calc(${value}% - 9px), calc(100% - 22px))` },
    })
  );
};

const BottomSheet = ({ title, subtitle, entityId, onMoreInfo, onClose, children }) => {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return h("div", { className: "sheet-backdrop", onClick: onClose, role: "dialog", "aria-modal": "true" },
    h("div", { className: "sheet-panel", onClick: (e) => e.stopPropagation() },
      h("div", { className: "sheet-handle" }),
      h("div", { className: "sheet-head" },
        h("div", { className: "sheet-head-txt" },
          h("div", { className: "sheet-title" }, title),
          subtitle && h("div", { className: "sheet-sub mono" }, subtitle)
        ),
        h("button", { type: "button", className: "icon-btn", onClick: onClose, "aria-label": "Close" },
          h(SvgIcon, { d: ICONS.close, size: 18 })
        )
      ),
      h("div", { className: "sheet-body" }, children),
      entityId && h("button", {
        type: "button",
        className: "more-info-btn",
        onClick: () => { onClose(); onMoreInfo(entityId); },
      },
        h(SvgIcon, { d: ICONS.info, size: 16, color: "var(--p-accent)" }),
        h("span", null, "Open Home Assistant more info")
      )
    )
  );
};

const LightSheet = ({ hass, entityId, title, defaultCt, onMoreInfo, onClose }) => {
  const st = hass?.states?.[entityId];
  const isOn = st?.state === "on";
  const modes = st?.attributes?.supported_color_modes || [];
  const hasBright = isOn ? st?.attributes?.brightness != null : !modes.includes("onoff") || modes.length > 1;
  const hasColorTemp = modes.includes("color_temp") || st?.attributes?.color_temp_kelvin != null;
  const hasRgb = modes.some((m) => ["rgb", "hs", "xy", "rgbw", "rgbww"].includes(m));
  const realPct = isOn && st?.attributes?.brightness != null ? Math.max(1, Math.round((st.attributes.brightness / 255) * 100)) : 0;
  const minK = st?.attributes?.min_color_temp_kelvin || 2000;
  const maxK = st?.attributes?.max_color_temp_kelvin || 6500;
  const realK = st?.attributes?.color_temp_kelvin || defaultCt || 2700;

  const [dragPct, setDragPct] = useState(null);
  const [dragK, setDragK] = useState(null);
  const barRef = useRef(null);
  const dragRef = useRef(false);
  const shownPct = dragPct !== null ? dragPct : realPct;
  const shownK = dragK !== null ? dragK : realK;

  const pctY = (y) => {
    const r = barRef.current.getBoundingClientRect();
    return Math.round(Math.min(1, Math.max(0, 1 - (y - r.top) / r.height)) * 100);
  };
  const commitPct = (pct) => {
    setDragPct(pct); setTimeout(() => setDragPct(null), 700);
    if (pct <= 0) hass.callService("light", "turn_off", { entity_id: entityId });
    else hass.callService("light", "turn_on", { entity_id: entityId, brightness_pct: pct, ...(!isOn && defaultCt ? { color_temp_kelvin: defaultCt } : {}) });
  };
  const commitK = (k) => {
    setDragK(k); setTimeout(() => setDragK(null), 700);
    hass.callService("light", "turn_on", { entity_id: entityId, color_temp_kelvin: k });
  };

  const swatches = [
    { name: "Candle", rgb: [255, 147, 41], hex: "#F59E0B" },
    { name: "Ember", rgb: [224, 96, 84], hex: "#E06054" },
    { name: "Warm", rgb: [255, 224, 178], hex: "#FDE0B2" },
    { name: "Sage", rgb: [159, 199, 184], hex: "#9FC7B8" },
    { name: "Daylight", rgb: [143, 184, 214], hex: "#8FB8D6" },
    { name: "Emerald", rgb: [52, 211, 153], hex: "#34D399" },
  ];

  return h(BottomSheet, {
    title: title || st?.attributes?.friendly_name || entityId,
    subtitle: isOn ? `${hasBright ? `${shownPct}%` : "On"}${hasColorTemp && st?.attributes?.color_temp_kelvin ? ` · ${shownK}K` : ""}` : "Off",
    entityId, onMoreInfo, onClose,
  },
    h("div", { className: hasBright ? "light-sheet-grid" : "sheet-col" },
      hasBright && h("div", {
        ref: barRef,
        className: "vbar-track",
        onPointerDown: (e) => { e.currentTarget.setPointerCapture(e.pointerId); dragRef.current = true; setDragPct(pctY(e.clientY)); },
        onPointerMove: (e) => { if (dragRef.current) setDragPct(pctY(e.clientY)); },
        onPointerUp: (e) => { if (!dragRef.current) return; dragRef.current = false; commitPct(pctY(e.clientY)); },
        onPointerCancel: () => { dragRef.current = false; setDragPct(null); },
      },
        h("div", { className: "vbar-fill", style: { height: `${shownPct}%` } }),
        h("div", { className: "vbar-val mono" }, `${shownPct}%`)
      ),
      h("div", { className: "sheet-col" },
        h("button", {
          type: "button",
          className: `action-btn ${isOn ? "btn-primary" : ""}`,
          onClick: () => isOn ? hass.callService("light", "turn_off", { entity_id: entityId }) : hass.callService("light", "turn_on", { entity_id: entityId, ...(defaultCt ? { color_temp_kelvin: defaultCt } : {}) }),
        },
          h(SvgIcon, { d: ICONS.power, size: 18 }),
          h("span", null, isOn ? "Turn off" : "Turn on")
        ),
        hasBright && h("div", { className: "chip-row" },
          [10, 25, 50, 100].map((p) =>
            h("button", {
              key: p,
              type: "button",
              className: `chip-btn mono ${isOn && Math.abs(shownPct - p) <= 6 ? "is-on" : ""}`,
              onClick: () => commitPct(p),
            }, `${p}%`)
          )
        ),
        hasColorTemp && h("div", { className: "sheet-group" },
          h("div", { className: "lbl-sm" }, `Colour temperature · `, h("span", { className: "mono" }, `${shownK}K`)),
          h("div", { className: "kelvin-wrap" },
            h("div", { className: "kelvin-bar" }),
            h("input", {
              type: "range", min: minK, max: maxK, step: 100, value: shownK, className: "kelvin-in",
              onChange: (e) => setDragK(Number(e.target.value)),
              onMouseUp: (e) => commitK(Number(e.target.value)),
              onTouchEnd: (e) => commitK(Number(e.target.value)),
            })
          )
        ),
        hasRgb && h("div", { className: "sheet-group" },
          h("div", { className: "lbl-sm" }, "Tones"),
          h("div", { className: "swatch-grid" },
            swatches.map((sw) =>
              h("button", {
                key: sw.name, type: "button", className: "swatch", title: sw.name,
                style: { background: sw.hex },
                onClick: () => hass.callService("light", "turn_on", { entity_id: entityId, rgb_color: sw.rgb }),
              })
            )
          )
        )
      )
    )
  );
};

const VisualBlind = ({ hass, entityId, label }) => {
  const st = hass?.states?.[entityId];
  const realPos = st?.attributes?.current_position != null ? Number(st.attributes.current_position) : (st?.state === "open" ? 100 : 0);
  const [dragPos, setDragPos] = useState(null);
  const ref = useRef(null);
  const dragRef = useRef(false);
  const pos = dragPos !== null ? dragPos : realPos;

  const posY = (y) => {
    const r = ref.current.getBoundingClientRect();
    return Math.round((1 - Math.min(1, Math.max(0, (y - r.top) / r.height))) * 100);
  };

  return h("div", { className: "vblind" },
    h("div", { className: "vblind-head" },
      h("span", null, label),
      h("span", { className: "mono", style: { color: "var(--c-sky)" } }, pos === 0 ? "Closed" : pos === 100 ? "Open" : `${pos}%`)
    ),
    h("div", {
      ref, className: "vblind-frame",
      onPointerDown: (e) => { e.currentTarget.setPointerCapture(e.pointerId); dragRef.current = true; setDragPos(posY(e.clientY)); },
      onPointerMove: (e) => { if (dragRef.current) setDragPos(posY(e.clientY)); },
      onPointerUp: (e) => {
        if (!dragRef.current) return;
        dragRef.current = false;
        const p = posY(e.clientY); setDragPos(p); setTimeout(() => setDragPos(null), 1400);
        hass.callService("cover", "set_cover_position", { entity_id: entityId, position: p });
      },
      onPointerCancel: () => { dragRef.current = false; setDragPos(null); },
    },
      h("div", { className: "vblind-sky" }),
      h("div", { className: "vblind-curtain", style: { height: `${Math.max(8, 100 - pos)}%` } },
        h("div", { className: "vblind-bar" })
      )
    )
  );
};

const BlindsSheet = ({ hass, entityId = "cover.living_room_blinds", onMoreInfo, onClose }) => {
  const send = (service, data = {}) => hass.callService("cover", service, { entity_id: entityId, ...data });
  return h(BottomSheet, { title: "Living room blinds", subtitle: "Drag left or right blind directly", entityId, onMoreInfo, onClose },
    h("div", { className: "blinds-pair" },
      h(VisualBlind, { hass, entityId: "cover.living_room_blind_left_cover", label: "Left" }),
      h(VisualBlind, { hass, entityId: "cover.living_room_blind_right_cover", label: "Right" })
    ),
    h("div", { className: "chip-row", style: { marginTop: "12px" } },
      h("button", { type: "button", className: "action-btn btn-primary", onClick: () => send("open_cover") }, "Open"),
      h("button", { type: "button", className: "action-btn", onClick: () => send("stop_cover") }, "Stop"),
      h("button", { type: "button", className: "action-btn", onClick: () => send("close_cover") }, "Close")
    ),
    h("div", { className: "chip-row", style: { marginTop: "8px" } },
      [0, 25, 50, 75, 100].map((p) =>
        h("button", { key: p, type: "button", className: "chip-btn mono", onClick: () => send("set_cover_position", { position: p }) }, `${p}%`)
      )
    )
  );
};

const ClimateSheet = ({ hass, entityId, title, onMoreInfo, onClose }) => {
  const st = hass?.states?.[entityId];
  const cur = st?.attributes?.current_temperature;
  const tgt = st?.attributes?.temperature;
  const hum = st?.attributes?.current_humidity;
  const mode = st?.state || "off";
  const action = st?.attributes?.hvac_action || "idle";
  const preset = st?.attributes?.preset_mode || "none";
  const presets = st?.attributes?.preset_modes || ["none", "comfort", "eco", "manual"];
  const [opt, setOpt] = useState(null);
  const shown = opt !== null ? opt : tgt;

  const step = (d) => {
    if (shown == null) return;
    const next = Math.min(30, Math.max(5, Math.round((Number(shown) + d) * 2) / 2));
    setOpt(next); setTimeout(() => setOpt(null), 900);
    hass.callService("climate", "set_temperature", { entity_id: entityId, temperature: next });
  };

  const humStr = hum != null && !isNaN(Number(hum)) ? `${Math.round(Number(hum))}%` : null;

  return h(BottomSheet, {
    title: title || st?.attributes?.friendly_name || entityId,
    subtitle: `Current ${cur != null ? Number(cur).toFixed(1) : "--"}°C${humStr ? ` · Humidity ${humStr}` : ""} · ${action === "heating" ? "Heating" : mode === "off" ? "Off" : "Idle"}`,
    entityId, onMoreInfo, onClose,
  },
    humStr && h("div", { className: "hum-banner" },
      h(SvgIcon, { d: ICONS.drop, size: 15, color: "var(--c-sky)" }),
      h("span", null, "RoomMind humidity"),
      h("span", { className: "mono hum-banner-val" }, humStr)
    ),
    h("div", { className: "dial-row" },
      h("button", { type: "button", className: "dial-btn", onClick: () => step(-0.5) }, h(SvgIcon, { d: ICONS.minus, size: 24 })),
      h("div", { className: "dial-val mono" }, shown != null ? `${Number(shown).toFixed(1)}°` : "--°"),
      h("button", { type: "button", className: "dial-btn", onClick: () => step(0.5) }, h(SvgIcon, { d: ICONS.plus, size: 24 }))
    ),
    h("div", { className: "sheet-group" },
      h("div", { className: "lbl-sm" }, "Mode"),
      h("div", { className: "chip-row" },
        ["heat", "off"].map((m) =>
          h("button", {
            key: m, type: "button", className: `chip-btn ${mode === m ? "is-on" : ""}`,
            onClick: () => hass.callService("climate", "set_hvac_mode", { entity_id: entityId, hvac_mode: m }),
          }, m === "heat" ? "Heat" : "Off")
        )
      )
    ),
    h("div", { className: "sheet-group" },
      h("div", { className: "lbl-sm" }, "Preset"),
      h("div", { className: "chip-row" },
        presets.map((pm) =>
          h("button", {
            key: pm, type: "button", className: `chip-btn ${preset === pm ? "is-on" : ""}`,
            onClick: () => hass.callService("climate", "set_preset_mode", { entity_id: entityId, preset_mode: pm }),
          }, pm.charAt(0).toUpperCase() + pm.slice(1))
        )
      )
    )
  );
};

const TvSheet = ({ hass, onMoreInfo, onClose }) => {
  const st = hass?.states?.["remote.shield"];
  const isOn = st?.state === "on";
  const send = (cmd) => { haptic(10); hass.callService("remote", "send_command", { entity_id: "remote.shield", command: cmd }); };

  return h(BottomSheet, { title: "Living room TV · Shield", subtitle: isOn ? "Active" : "Standby", entityId: "remote.shield", onMoreInfo, onClose },
    h("button", {
      type: "button", className: `action-btn ${isOn ? "btn-primary" : ""}`,
      onClick: () => hass.callService("remote", "toggle", { entity_id: "remote.shield" }),
    }, h(SvgIcon, { d: ICONS.power, size: 18 }), h("span", null, isOn ? "Turn TV off" : "Wake TV")),
    h("div", { className: "dpad" },
      h("div"),
      h("button", { type: "button", className: "dpad-k", onClick: () => send("DPAD_UP") }, h(SvgIcon, { d: ICONS.up, size: 22 })),
      h("div"),
      h("button", { type: "button", className: "dpad-k", onClick: () => send("DPAD_LEFT") }, h(SvgIcon, { d: ICONS.left, size: 22 })),
      h("button", { type: "button", className: "dpad-k dpad-ok", onClick: () => send("DPAD_CENTER") }, "OK"),
      h("button", { type: "button", className: "dpad-k", onClick: () => send("DPAD_RIGHT") }, h(SvgIcon, { d: ICONS.right, size: 22 })),
      h("div"),
      h("button", { type: "button", className: "dpad-k", onClick: () => send("DPAD_DOWN") }, h(SvgIcon, { d: ICONS.down, size: 22 })),
      h("div")
    ),
    h("div", { className: "chip-row" },
      h("button", { type: "button", className: "chip-btn", onClick: () => send("BACK") }, h(SvgIcon, { d: ICONS.back, size: 16 }), "Back"),
      h("button", { type: "button", className: "chip-btn", onClick: () => send("HOME") }, h(SvgIcon, { d: ICONS.home, size: 16 }), "Home"),
      h("button", { type: "button", className: "chip-btn", onClick: () => send("MEDIA_PLAY_PAUSE") }, h(SvgIcon, { d: ICONS.play, size: 16 }), "Play")
    ),
    h("div", { className: "chip-row", style: { marginTop: "8px" } },
      h("button", { type: "button", className: "chip-btn", onClick: () => send("VOLUME_DOWN") }, h(SvgIcon, { d: ICONS.volDown, size: 16 }), "Vol −"),
      h("button", { type: "button", className: "chip-btn", onClick: () => send("VOLUME_MUTE") }, h(SvgIcon, { d: ICONS.mute, size: 16 }), "Mute"),
      h("button", { type: "button", className: "chip-btn", onClick: () => send("VOLUME_UP") }, h(SvgIcon, { d: ICONS.volUp, size: 16 }), "Vol +")
    )
  );
};

const CameraSheet = ({ hass, onMoreInfo, onClose }) => {
  const hostRef = useRef(null);
  const elRef = useRef(null);
  const evHostRef = useRef(null);
  const evElRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const container = hostRef.current;
    if (!container) return;

    const mount = async () => {
      try {
        if (!customElements.get("webrtc-camera")) {
          await customElements.whenDefined("webrtc-camera");
        }
      } catch (_) {}
      if (cancelled || !hostRef.current) return;
      container.innerHTML = "";
      const card = document.createElement("webrtc-camera");
      card.style.width = "100%";
      card.style.height = "100%";
      card.style.display = "block";
      card.setConfig({
        url: "front_door_sub",
        mode: "webrtc,mse",
        media: "video,audio",
        muted,
        ui: false,
        background: false,
        style: `
          :host, ha-card, .card, video-rtc {
            width: 100% !important; height: 100% !important; display: block !important;
            background: #0a0c0b !important; border: none !important; border-radius: 0 !important;
            box-shadow: none !important; margin: 0 !important; padding: 0 !important;
          }
          video { width: 100% !important; height: 100% !important; object-fit: cover !important; background: #0a0c0b !important; }
          .header, .mode { display: none !important; }
        `,
      });
      if (hass) card.hass = hass;
      container.appendChild(card);
      elRef.current = card;
    };

    mount();
    return () => {
      cancelled = true;
      if (container) container.innerHTML = "";
      elRef.current = null;
    };
  }, [reloadKey]);

  useEffect(() => {
    let cancelled = false;
    const container = evHostRef.current;
    if (!container) return;

    const mountEvents = async () => {
      try {
        if (!customElements.get("frigate-events-card")) {
          await customElements.whenDefined("frigate-events-card");
        }
      } catch (_) {}
      if (cancelled || !evHostRef.current) return;
      container.innerHTML = "";
      const card = document.createElement("frigate-events-card");
      card.style.width = "100%";
      card.style.display = "block";
      card.setConfig({
        frigate_client_id: "frigate",
        event_count: 6,
      });
      if (hass) card.hass = hass;
      container.appendChild(card);
      evElRef.current = card;
    };

    mountEvents();
    return () => {
      cancelled = true;
      if (container) container.innerHTML = "";
      evElRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (elRef.current && hass) elRef.current.hass = hass;
    if (evElRef.current && hass) evElRef.current.hass = hass;
  }, [hass]);

  useEffect(() => {
    const card = elRef.current;
    if (!card) return;
    const findVideo = (root) => {
      if (!root) return null;
      const v = root.querySelector("video");
      if (v) return v;
      for (const child of root.querySelectorAll("*")) {
        if (child.shadowRoot) { const n = findVideo(child.shadowRoot); if (n) return n; }
      }
      return null;
    };
    const v = findVideo(card.shadowRoot || card);
    if (v) v.muted = muted;
  }, [muted]);

  return h(BottomSheet, {
    title: "Front door camera",
    subtitle: "WebRTC · front_door_sub · Frigate events",
    entityId: "camera.front_door_2",
    onMoreInfo,
    onClose,
  },
    h("div", { className: "cam-frame", ref: hostRef }),
    h("div", { className: "chip-row", style: { marginTop: "8px" } },
      h("button", { type: "button", className: `chip-btn ${!muted ? "is-on" : ""}`, onClick: () => setMuted((m) => !m) },
        h(SvgIcon, { d: muted ? ICONS.mute : ICONS.volUp, size: 16 }), h("span", null, muted ? "Muted" : "Audio on")
      ),
      h("button", { type: "button", className: "chip-btn", onClick: () => setReloadKey((k) => k + 1) },
        h(SvgIcon, { d: ICONS.refresh, size: 16 }), h("span", null, "Reconnect")
      ),
      h("button", {
        type: "button", className: "chip-btn",
        onClick: () => { haptic(24); hass.callService("lock", "unlock", { entity_id: "lock.front_entrance" }); },
      }, h(SvgIcon, { d: ICONS.unlock, size: 16 }), h("span", null, "Unlock"))
    ),
    h("div", { className: "acc-wrap", style: { marginTop: "8px" }, ref: evHostRef })
  );
};

const LockSheet = ({ hass, onMoreInfo, onClose }) => {
  const st = hass?.states?.["lock.front_entrance"];
  const locked = st?.state === "locked";
  return h(BottomSheet, { title: "Front entrance", subtitle: locked ? "Locked" : st?.state || "Unlocked", entityId: "lock.front_entrance", onMoreInfo, onClose },
    h("div", { className: "chip-row" },
      h("button", {
        type: "button", className: `action-btn ${!locked ? "btn-primary" : ""}`,
        onClick: () => hass.callService("lock", "lock", { entity_id: "lock.front_entrance" }),
      }, h(SvgIcon, { d: ICONS.lock, size: 18 }), "Lock"),
      h("button", {
        type: "button", className: `action-btn ${locked ? "btn-warn" : ""}`,
        onClick: () => hass.callService("lock", "unlock", { entity_id: "lock.front_entrance" }),
      }, h(SvgIcon, { d: ICONS.unlock, size: 18 }), "Unlock")
    ),
    h("div", { className: "chip-row", style: { marginTop: "8px" } },
      h("button", {
        type: "button", className: "chip-btn",
        onClick: () => hass.callService("script", "turn_on", { entity_id: "script.front_door_buzzer" }),
      }, h(SvgIcon, { d: ICONS.bell, size: 16 }), "Buzzer"),
      h("button", {
        type: "button", className: "chip-btn",
        onClick: () => hass.callService("script", "turn_on", { entity_id: "script.front_door_open" }),
      }, "Front door open")
    )
  );
};

const MediaSheet = ({ hass, entityId, title, onMoreInfo, onClose }) => {
  const st = hass?.states?.[entityId];
  const playing = st?.state === "playing";
  const vol = st?.attributes?.volume_level != null ? Math.round(st.attributes.volume_level * 100) : 0;
  const muted = st?.attributes?.is_volume_muted;
  const [dragVol, setDragVol] = useState(null);
  const shownVol = dragVol !== null ? dragVol : vol;
  const track = st?.attributes?.media_title || st?.state || "Idle";

  return h(BottomSheet, { title: title || st?.attributes?.friendly_name || entityId, subtitle: track, entityId, onMoreInfo, onClose },
    h("div", { className: "chip-row" },
      h("button", { type: "button", className: "chip-btn", onClick: () => hass.callService("media_player", "media_previous_track", { entity_id: entityId }) }, h(SvgIcon, { d: ICONS.prev, size: 20 })),
      h("button", { type: "button", className: "action-btn btn-primary", onClick: () => hass.callService("media_player", "media_play_pause", { entity_id: entityId }) }, h(SvgIcon, { d: playing ? ICONS.pause : ICONS.play, size: 20 })),
      h("button", { type: "button", className: "chip-btn", onClick: () => hass.callService("media_player", "media_next_track", { entity_id: entityId }) }, h(SvgIcon, { d: ICONS.next, size: 20 }))
    ),
    h("div", { className: "sheet-group", style: { marginTop: "14px" } },
      h("div", { className: "lbl-sm" }, `Volume · `, h("span", { className: "mono" }, muted ? "Muted" : `${shownVol}%`)),
      h(SafeSlider, {
        value: shownVol, variant: "sage", label: "Volume",
        onPreview: setDragVol,
        onCommit: (v) => { setDragVol(v); setTimeout(() => setDragVol(null), 600); hass.callService("media_player", "volume_set", { entity_id: entityId, volume_level: v / 100 }); },
      })
    )
  );
};

const GenericSheet = ({ hass, entityId, title, onMoreInfo, onClose }) => {
  const st = hass?.states?.[entityId];
  const domain = entityId.split(".")[0];
  const isOn = st?.state === "on";
  const canToggle = ["switch", "input_boolean", "light"].includes(domain);
  const canRun = ["scene", "script"].includes(domain);

  return h(BottomSheet, {
    title: title || st?.attributes?.friendly_name || entityId,
    subtitle: `${st?.state || "unknown"}${st?.attributes?.unit_of_measurement ? ` ${st.attributes.unit_of_measurement}` : ""}`,
    entityId, onMoreInfo, onClose,
  },
    canToggle && h("button", {
      type: "button", className: `action-btn ${isOn ? "btn-primary" : ""}`,
      onClick: () => hass.callService(domain, "toggle", { entity_id: entityId }),
    }, h(SvgIcon, { d: ICONS.power, size: 18 }), h("span", null, isOn ? "Turn off" : "Turn on")),
    canRun && h("button", {
      type: "button", className: "action-btn btn-primary",
      onClick: () => { hass.callService(domain, "turn_on", { entity_id: entityId }); onClose(); },
    }, h(SvgIcon, { d: ICONS.scene, size: 18 }), h("span", null, domain === "scene" ? "Activate scene" : "Run script"))
  );
};

const getLightGlowRgb = (st) => {
  const attrs = st?.attributes || {};
  if (Array.isArray(attrs.rgb_color) && attrs.rgb_color.length === 3) {
    return attrs.rgb_color.map((v) => Math.max(0, Math.min(255, Math.round(v))));
  }
  const k = Number(attrs.color_temp_kelvin);
  if (!isNaN(k) && k > 0) {
    const t = Math.max(0, Math.min(1, (k - 2000) / 4500));
    const r = Math.round(255 - t * 48);
    const g = Math.round(150 + t * 82);
    const b = Math.round(68 + t * 187);
    return [r, g, b];
  }
  return [229, 164, 84];
};

const LightRow = ({ hass, entityId, label, defaultCt, onOpenSheet }) => {
  const st = hass?.states?.[entityId];
  const isOn = st?.state === "on";
  const hasBright = st?.attributes?.brightness != null;
  const pct = isOn && hasBright ? Math.max(1, Math.round((st.attributes.brightness / 255) * 100)) : (isOn ? 100 : 0);
  const [drag, setDrag] = useState(null);
  const shown = drag !== null ? drag : pct;
  const lit = drag !== null ? drag > 0 : isOn;
  const [gr, gg, gb] = getLightGlowRgb(st);
  const lightCol = `rgb(${gr}, ${gg}, ${gb})`;
  const lightBright = `rgb(${Math.min(255, gr + 55)}, ${Math.min(255, gg + 55)}, ${Math.min(255, gb + 55)})`;
  const glowStyle = lit
    ? {
        "--glow-rgb": `${gr}, ${gg}, ${gb}`,
        "--glow-c1": lightCol,
        "--glow-c2": lightBright,
        borderColor: `rgba(${gr}, ${gg}, ${gb}, 0.36)`,
      }
    : undefined;

  const lp = useLongPress(
    () => onOpenSheet({ type: "light", entityId, title: label, defaultCt }),
    () => isOn ? hass.callService("light", "turn_off", { entity_id: entityId }) : hass.callService("light", "turn_on", { entity_id: entityId, ...(defaultCt ? { color_temp_kelvin: defaultCt } : {}) })
  );

  return h("div", { className: `tile light-row ${lit ? "is-active tone-warm gleam" : ""}`, style: glowStyle, ...lp },
    h("div", { className: "tile-icon-box" },
      h(SvgIcon, { d: ICONS.bulb, size: 19, color: lit ? lightCol : "var(--p-muted)" })
    ),
    h("div", { className: "tile-mid" },
      h("div", { className: "tile-title-row" },
        h("span", { className: "tile-name" }, label),
        h("span", { className: `led ${lit ? "led-warm" : ""}`, style: lit ? { background: lightCol } : undefined })
      ),
      h("div", { className: "tile-sub mono" }, lit ? (hasBright || drag !== null ? `${shown}%` : "On") : "Off")
    ),
    h("div", { className: "row-slider" },
      h(SafeSlider, {
        value: shown, variant: "warm", label: `${label} brightness`,
        onPreview: setDrag,
        onCommit: (v) => {
          setDrag(v); setTimeout(() => setDrag(null), 700);
          if (v <= 0) hass.callService("light", "turn_off", { entity_id: entityId });
          else hass.callService("light", "turn_on", { entity_id: entityId, brightness_pct: v, ...(!isOn && defaultCt ? { color_temp_kelvin: defaultCt } : {}) });
        },
      })
    )
  );
};

const ClimateRow = ({ hass, entityId, label, onOpenSheet }) => {
  const st = hass?.states?.[entityId];
  const cur = st?.attributes?.current_temperature;
  const tgt = st?.attributes?.temperature;
  const mode = st?.state || "off";
  const heating = st?.attributes?.hvac_action === "heating";
  const isOff = mode === "off";
  const [opt, setOpt] = useState(null);
  const shown = opt !== null ? opt : tgt;

  const step = (e, d) => {
    e.stopPropagation();
    if (shown == null) return;
    haptic(10);
    const next = Math.min(30, Math.max(5, Math.round((Number(shown) + d) * 2) / 2));
    setOpt(next); setTimeout(() => setOpt(null), 900);
    hass.callService("climate", "set_temperature", { entity_id: entityId, temperature: next });
  };

  const lp = useLongPress(() => onOpenSheet({ type: "climate", entityId, title: label }), null);

  return h("div", { className: `tile clim-row ${heating ? "is-active tone-heat gleam" : ""}`, ...lp },
    h("div", { className: "clim-top" },
      h("div", { className: "clim-id", onClick: () => onOpenSheet({ type: "climate", entityId, title: label }) },
        h("span", { className: "tile-name" }, label),
        h("span", { className: `pill-sm ${heating ? "pill-heat" : ""}` },
          heating && h("span", { className: "heat-flame", "aria-hidden": "true" }, h(SvgIcon, { d: ICONS.flame, size: 12 })),
          h("span", null, isOff ? "Off" : heating ? "Heating" : "Idle")
        )
      ),
      h("button", {
        type: "button",
        "data-stop-lp": "true",
        className: `mini-btn ${!isOff ? "mini-on" : ""}`,
        onClick: (e) => { e.stopPropagation(); haptic(10); hass.callService("climate", "set_hvac_mode", { entity_id: entityId, hvac_mode: isOff ? "heat" : "off" }); },
        "aria-label": `Toggle ${label} heating`,
      }, h(SvgIcon, { d: ICONS.power, size: 15 }))
    ),
    h("div", { className: "clim-bot" },
      h("div", { className: "clim-cur", onClick: () => onOpenSheet({ type: "climate", entityId, title: label }) },
        h("span", { className: "clim-num mono" }, cur != null ? `${Number(cur).toFixed(1)}°` : "--°"),
        h("span", { className: "tile-sub" }, "Now")
      ),
      h("div", { className: "clim-ctrl", "data-stop-lp": "true" },
        h("button", { type: "button", className: "step-btn", onClick: (e) => step(e, -0.5) }, h(SvgIcon, { d: ICONS.minus, size: 18 })),
        h("span", { className: "clim-tgt mono" }, shown != null ? `${Number(shown).toFixed(1)}°` : "--°"),
        h("button", { type: "button", className: "step-btn", onClick: (e) => step(e, 0.5) }, h(SvgIcon, { d: ICONS.plus, size: 18 }))
      )
    )
  );
};

const MediaRow = ({ hass, entityId, label, onOpenSheet }) => {
  const st = hass?.states?.[entityId];
  const playing = st?.state === "playing";
  const unavailable = !st || st.state === "unavailable";
  const track = st?.attributes?.media_title || (unavailable ? "Offline" : st?.state || "Idle");
  const artist = st?.attributes?.media_artist;

  const lp = useLongPress(() => onOpenSheet({ type: "media", entityId, title: label }), null);

  return h("div", { className: `tile media-row ${playing ? "is-active tone-sage gleam" : ""}`, ...lp },
    h("div", { className: "media-head" },
      h("div", { className: "tile-icon-box" },
        playing
          ? h("div", { className: "eq-bars" }, h("i"), h("i"), h("i"))
          : h(SvgIcon, { d: ICONS.media, size: 18, color: "var(--p-muted)" })
      ),
      h("div", { className: "tile-mid", onClick: () => onOpenSheet({ type: "media", entityId, title: label }) },
        h("div", { className: "tile-name" }, label),
        h("div", { className: "tile-sub trunc" }, artist ? `${track} · ${artist}` : track)
      ),
      h("button", {
        type: "button", "data-stop-lp": "true",
        className: `mini-btn ${playing ? "mini-on" : ""}`,
        onClick: (e) => { e.stopPropagation(); haptic(10); hass.callService("media_player", "media_play_pause", { entity_id: entityId }); },
      }, h(SvgIcon, { d: playing ? ICONS.pause : ICONS.play, size: 16 }))
    )
  );
};

const SceneTile = ({ sc, litCount, onTrigger, onHold }) => {
  const [sweeping, setSweeping] = useState(false);
  const triggerWithSweep = () => {
    setSweeping(true);
    setTimeout(() => setSweeping(false), 420);
    onTrigger && onTrigger();
  };
  const lp = useLongPress(onHold, triggerWithSweep);
  const isLeaving = sc.domain === "leaving";
  return h("button", {
    type: "button",
    className: `tile scene-tile ${isLeaving && litCount > 0 ? "tone-coral" : ""} ${sweeping ? "is-sweep" : ""}`,
    ...lp,
  },
    sweeping && h("span", { className: "lg-sweep" }),
    h(SvgIcon, { d: ICONS[sc.icon || "scene"], size: 18, color: isLeaving ? "var(--c-coral)" : "var(--p-accent)" }),
    h("span", { className: "scene-lbl" }, sc.name)
  );
};

const StatTile = ({ label, value, onHold }) => {
  const lp = useLongPress(onHold, onHold);
  return h("div", { className: "tile stat-tile", ...lp },
    h("div", { className: "tile-sub" }, label),
    h("div", { className: "stat-val mono" }, value)
  );
};

const SwitchRow = ({ hass, sw, onOpenSheet }) => {
  const on = hass?.states?.[sw.id]?.state === "on";
  const lp = useLongPress(
    () => onOpenSheet({ type: "generic", entityId: sw.id, title: sw.name }),
    () => hass.callService("switch", "toggle", { entity_id: sw.id })
  );
  return h("button", { type: "button", className: `tile light-row ${on ? "is-active tone-sky gleam" : ""}`, ...lp },
    h("div", { className: "tile-icon-box" }, h(SvgIcon, { d: ICONS[sw.icon] || ICONS.power, size: 19, color: on ? "var(--c-sky)" : "var(--p-muted)" })),
    h("div", { className: "tile-mid" },
      h("div", { className: "tile-name" }, sw.name),
      h("div", { className: "tile-sub mono" }, on ? "Running" : "Off")
    ),
    h("span", { className: `led ${on ? "led-sky" : ""}` })
  );
};

const ThermoMiniTile = ({ hass, entityId, label, onOpenSheet }) => {
  const st = hass?.states?.[entityId];
  const cur = st?.attributes?.current_temperature;
  const tgt = st?.attributes?.temperature;
  const mode = st?.state || "off";
  const heating = st?.attributes?.hvac_action === "heating";
  const isOff = mode === "off";
  const numCur = cur != null ? Number(cur) : null;
  const fillPct = numCur != null ? Math.max(12, Math.min(100, Math.round(((numCur - 12) / 14) * 100))) : 20;

  const open = () => onOpenSheet({ type: "climate", entityId, title: label });
  const lp = useLongPress(open, open);

  return h("button", {
    type: "button",
    className: `tile thermo-mini ${heating ? "is-active tone-heat gleam" : ""}`,
    ...lp,
  },
    h("div", { className: "thermo-top" },
      h("div", { className: "thermo-name" }, label),
      h("div", { className: `thermo-tube ${heating ? "is-heat" : isOff ? "is-off" : ""}` },
        h("div", { className: "thermo-mercury", style: { height: `${fillPct}%` } }),
        h("div", { className: "thermo-bulb" })
      )
    ),
    h("div", { className: "thermo-val mono" }, numCur != null ? `${numCur.toFixed(1)}°` : "--°"),
    h("div", { className: "thermo-sub mono" },
      heating && h("span", { className: "heat-flame", "aria-hidden": "true" }, h(SvgIcon, { d: ICONS.flame, size: 13 })),
      h("span", null, isOff ? "Off" : tgt != null ? `→ ${Number(tgt).toFixed(1)}°` : "Idle")
    )
  );
};

const TvQuickTile = ({ hass, onOpenSheet }) => {
  const realOn = hass?.states?.["remote.shield"]?.state === "on";
  const [optOn, setOptOn] = useState(null);
  const [flashKey, setFlashKey] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const isOn = optOn !== null ? optOn : realOn;

  const toggleTv = () => {
    const next = !isOn;
    setHasInteracted(true);
    setOptOn(next);
    setFlashKey((k) => k + 1);
    setTimeout(() => setOptOn(null), 1500);
    hass.callService("remote", "toggle", { entity_id: "remote.shield" });
  };

  const lp = useLongPress(() => onOpenSheet({ type: "tv" }), toggleTv);

  return h("button", {
    type: "button",
    "aria-pressed": String(isOn),
    className: `tile quick-card tv-crt-tile ${isOn ? "is-active tone-sage gleam" : ""} ${hasInteracted ? "has-anim" : ""}`,
    title: "Tap to toggle TV · Hold for remote",
    ...lp,
  },
    h("div", { className: "tv-crt-screen" },
      h("div", { className: "sq-top" },
        h(SvgIcon, { d: ICONS.tv, size: 20, color: "#9fc7b8" }),
        h("span", { className: "led led-sage" })
      ),
      h("div", { className: "sq-name tv-crt-title" }, "Living TV"),
      h("div", { className: "sq-sub tv-crt-sub mono" }, "Shield on · Hold")
    ),
    flashKey > 0 && h("span", { key: flashKey, className: "tv-scanline scanline-flash" }),
    h("div", { className: "tv-crt-off" },
      h("div", { className: "sq-top" },
        h(SvgIcon, { d: ICONS.tv, size: 20, color: "var(--p-muted)" }),
        h("span", { className: "led" })
      ),
      h("div", { className: "sq-name" }, "Living TV"),
      h("div", { className: "sq-sub mono" }, "Standby · Hold")
    )
  );
};

const PlaylistSheet = ({ hass, playlist, targetId, targetName, onClose }) => {
  const play = (opts) => {
    haptic(12);
    hass.callService("music_assistant", "play_media", {
      entity_id: targetId,
      media_id: playlist.uri,
      media_type: "playlist",
      ...opts,
    });
    onClose();
  };
  return h(BottomSheet, { title: playlist.name, subtitle: `Target · ${targetName}`, onClose },
    h("button", { type: "button", className: "action-btn btn-primary", onClick: () => play({ enqueue: "replace" }) },
      h(SvgIcon, { d: ICONS.play, size: 18 }), h("span", null, "Play now")
    ),
    h("div", { className: "chip-row" },
      h("button", { type: "button", className: "chip-btn", onClick: () => play({ enqueue: "replace", shuffle: true }) },
        h(SvgIcon, { d: ICONS.shuffle, size: 16 }), h("span", null, "Shuffle")
      ),
      h("button", { type: "button", className: "chip-btn", onClick: () => play({ enqueue: "add" }) },
        h(SvgIcon, { d: ICONS.plus, size: 16 }), h("span", null, "Add to queue")
      )
    )
  );
};

const MA_CONFIG_ENTRY = "01M4R75WM7G2H7FZY3H9NC7HYP";
const MA_GROUP = "media_player.whole_house";
const MA_SPEAKERS = [
  { id: "media_player.living_room_pair_2", name: "Living pair" },
  { id: "media_player.kitchen_display", name: "Kitchen" },
  { id: "media_player.bedroom_3", name: "Bedroom" },
  { id: "media_player.amzn_echo_show_5", name: "Hall Show 5" },
  { id: "media_player.sofa_echo_show_8", name: "Sofa Echo" },
  { id: "media_player.amzn_echo_show_8", name: "Echo Show 8" },
];

const SpeakerTile = ({ hass, sp, isJoined, isFocused, onToggle, onHold }) => {
  const st = hass?.states?.[sp.id];
  const playing = st?.state === "playing";
  const vol = st?.attributes?.volume_level != null ? Math.round(st.attributes.volume_level * 100) : null;
  const active = playing || isJoined;
  const lp = useLongPress(onHold, onToggle);

  return h("button", {
    type: "button",
    className: `tile spk-tile ${active ? "is-active tone-sage gleam" : isFocused ? "is-focused" : ""}`,
    ...lp,
  },
    h("div", { className: "sq-top" },
      playing
        ? h("div", { className: "eq-bars" }, h("i"), h("i"), h("i"))
        : h(SvgIcon, { d: ICONS.speaker, size: 18, color: active ? "var(--p-accent)" : "var(--p-muted)" }),
      h("span", { className: `led ${active ? "led-sage" : ""}` })
    ),
    h("div", { className: "sq-name trunc" }, sp.name),
    h("div", { className: "sq-sub mono" },
      playing ? (vol != null ? `Playing · ${vol}%` : "Playing")
        : isJoined ? (vol != null ? `In group · ${vol}%` : "In group")
        : vol != null ? `Idle · ${vol}%` : "Idle"
    )
  );
};

const PlaylistCard = ({ pl, onPlay, onHold }) => {
  const lp = useLongPress(onHold, onPlay);
  return h("button", { type: "button", className: "tile pl-card", ...lp },
    pl.image
      ? h("img", { src: pl.image, alt: "", className: "pl-art" })
      : h("div", { className: "pl-art pl-art-empty" }, h(SvgIcon, { d: ICONS.media, size: 20, color: "var(--p-accent)" })),
    h("div", { className: "pl-meta" },
      h("div", { className: "pl-name trunc" }, pl.name),
      h("div", { className: "pl-sub" }, "Tap to play · Hold")
    )
  );
};

const MusicAssistantView = ({ hass, tvOn, lpTv, onOpenSheet }) => {
  const [focusId, setFocusId] = useState(MA_GROUP);
  const [playlists, setPlaylists] = useState([]);
  const [loadingPl, setLoadingPl] = useState(false);
  const [dragVol, setDragVol] = useState(null);

  const loadPlaylists = async () => {
    if (!hass?.callWS) return;
    setLoadingPl(true);
    try {
      const res = await hass.callWS({
        type: "call_service",
        domain: "music_assistant",
        service: "get_library",
        service_data: {
          config_entry_id: MA_CONFIG_ENTRY,
          media_type: "playlist",
          favorite: true,
        },
        return_response: true,
      });
      const items = res?.response?.items || res?.items || [];
      setPlaylists(items);
    } catch (_) {
    } finally {
      setLoadingPl(false);
    }
  };

  useEffect(() => { loadPlaylists(); }, []);

  const wholeSt = hass?.states?.[MA_GROUP];
  const playingSpk = MA_SPEAKERS.find((s) => hass?.states?.[s.id]?.state === "playing");
  const activeId = wholeSt?.state === "playing" ? MA_GROUP : (playingSpk ? playingSpk.id : focusId);
  const activeSt = hass?.states?.[activeId];
  const isPlaying = activeSt?.state === "playing";
  const activeName = activeId === MA_GROUP ? "Whole House" : (MA_SPEAKERS.find((s) => s.id === activeId)?.name || activeSt?.attributes?.friendly_name || "Speaker");
  const track = activeSt?.attributes?.media_title || (isPlaying ? "Playing" : "Nothing playing");
  const artist = activeSt?.attributes?.media_artist || activeName;
  const art = activeSt?.attributes?.entity_picture;
  const vol = activeSt?.attributes?.volume_level != null ? Math.round(activeSt.attributes.volume_level * 100) : 0;
  const shownVol = dragVol !== null ? dragVol : vol;
  const shuffleOn = Boolean(activeSt?.attributes?.shuffle);
  const repeatMode = activeSt?.attributes?.repeat || "off";

  const joinedSet = new Set(activeSt?.attributes?.group_members || []);
  if (isPlaying && activeId !== MA_GROUP) joinedSet.add(activeId);

  const toggleSpeaker = (spId) => {
    const spPlaying = hass?.states?.[spId]?.state === "playing";
    const inGroup = joinedSet.has(spId);
    if (isPlaying) {
      if (inGroup || spPlaying) {
        if (spId === activeId && joinedSet.size <= 1) {
          hass.callService("media_player", "media_pause", { entity_id: spId });
        } else {
          hass.callService("media_player", "unjoin", { entity_id: spId });
        }
      } else {
        hass.callService("media_player", "join", { entity_id: activeId, group_members: [spId] });
      }
    } else {
      setFocusId((prev) => (prev === spId ? MA_GROUP : spId));
    }
  };

  const lpHero = useLongPress(() => onOpenSheet({ type: "media", entityId: activeId, title: activeName }), null);

  return h("div", { className: "stack" },
    h("div", { className: `tile np-card ${isPlaying ? "is-active tone-sage gleam" : ""}`, ...lpHero },
      h("div", { className: "np-top" },
        art
          ? h("img", { src: art, alt: "", className: "np-art" })
          : h("div", { className: "np-art np-art-empty" },
              isPlaying
                ? h("div", { className: "eq-bars" }, h("i"), h("i"), h("i"))
                : h(SvgIcon, { d: ICONS.media, size: 22, color: "var(--p-accent)" })
            ),
        h("div", { className: "np-info" },
          h("div", { className: "np-badge mono" },
            h("span", { className: `led ${isPlaying ? "led-sage" : ""}` }),
            h("span", null, activeName)
          ),
          h("div", { className: "np-track trunc" }, track),
          h("div", { className: "np-artist trunc" }, artist)
        )
      ),
      h("div", { className: "np-controls", "data-stop-lp": "true" },
        h("button", {
          type: "button", className: `np-sm-btn ${shuffleOn ? "is-on" : ""}`,
          onClick: () => hass.callService("media_player", "shuffle_set", { entity_id: activeId, shuffle: !shuffleOn }),
          "aria-label": "Shuffle",
        }, h(SvgIcon, { d: ICONS.shuffle, size: 16 })),
        h("button", {
          type: "button", className: "np-sm-btn",
          onClick: () => hass.callService("media_player", "media_previous_track", { entity_id: activeId }),
          "aria-label": "Previous",
        }, h(SvgIcon, { d: ICONS.prev, size: 18 })),
        h("button", {
          type: "button", className: "np-play-btn",
          onClick: () => { haptic(12); hass.callService("media_player", "media_play_pause", { entity_id: activeId }); },
          "aria-label": isPlaying ? "Pause" : "Play",
        }, h(SvgIcon, { d: isPlaying ? ICONS.pause : ICONS.play, size: 22 })),
        h("button", {
          type: "button", className: "np-sm-btn",
          onClick: () => hass.callService("media_player", "media_next_track", { entity_id: activeId }),
          "aria-label": "Next",
        }, h(SvgIcon, { d: ICONS.next, size: 18 })),
        h("button", {
          type: "button", className: `np-sm-btn ${repeatMode !== "off" ? "is-on" : ""}`,
          onClick: () => hass.callService("media_player", "repeat_set", { entity_id: activeId, repeat: repeatMode === "off" ? "all" : "off" }),
          "aria-label": "Repeat",
        }, h(SvgIcon, { d: ICONS.repeat, size: 16 }))
      ),
      h("div", { className: "np-vol-row", "data-stop-lp": "true" },
        h(SvgIcon, { d: ICONS.volDown, size: 15, color: "var(--p-muted)" }),
        h("div", { style: { flex: 1 } },
          h(SafeSlider, {
            value: shownVol, variant: "sage", label: "Master volume",
            onPreview: setDragVol,
            onCommit: (v) => { setDragVol(v); setTimeout(() => setDragVol(null), 600); hass.callService("media_player", "volume_set", { entity_id: activeId, volume_level: v / 100 }); },
          })
        ),
        h("span", { className: "mono np-vol-num" }, `${shownVol}%`)
      )
    ),

    h("div", { className: "sec-row" },
      h("span", { className: "sec-label" }, isPlaying ? "Speakers · tap to join/leave" : "Speakers · tap to target · hold for vol"),
      focusId !== MA_GROUP && !isPlaying && h("button", {
        type: "button", className: "text-pill mono", onClick: () => setFocusId(MA_GROUP),
      }, "Whole House")
    ),
    h("div", { className: "grid-2" },
      MA_SPEAKERS.map((sp) =>
        h(SpeakerTile, {
          key: sp.id,
          hass,
          sp,
          isJoined: joinedSet.has(sp.id),
          isFocused: !isPlaying && focusId === sp.id,
          onToggle: () => toggleSpeaker(sp.id),
          onHold: () => onOpenSheet({ type: "media", entityId: sp.id, title: sp.name }),
        })
      )
    ),

    h("div", { className: "sec-row" },
      h("span", { className: "sec-label" }, "Favourited playlists"),
      h("button", { type: "button", className: "text-pill mono", onClick: loadPlaylists },
        loadingPl ? "Syncing…" : "Refresh"
      )
    ),
    playlists.length > 0
      ? h("div", { className: "stack" },
          playlists.map((pl) =>
            h(PlaylistCard, {
              key: pl.uri,
              pl,
              onPlay: () => {
                haptic(12);
                hass.callService("music_assistant", "play_media", {
                  entity_id: activeId,
                  media_id: pl.uri,
                  media_type: "playlist",
                  enqueue: "replace",
                });
              },
              onHold: () => onOpenSheet({ type: "playlist", playlist: pl, targetId: activeId, targetName: activeName }),
            })
          )
        )
      : h("div", { className: "tile empty-pl" },
          loadingPl ? "Loading favourited playlists from Music Assistant…" : "No favourited playlists found yet — favourite a playlist in Music Assistant and tap Refresh."
        ),

    h("div", { className: "sec-label" }, "TV"),
    h("button", { type: "button", className: `tile light-row ${tvOn ? "is-active tone-sage gleam" : ""}`, ...lpTv },
      h("div", { className: "tile-icon-box" }, h(SvgIcon, { d: ICONS.tv, size: 20, color: tvOn ? "var(--p-accent)" : "var(--p-muted)" })),
      h("div", { className: "tile-mid" },
        h("div", { className: "tile-name" }, "Living room TV (Shield)"),
        h("div", { className: "tile-sub mono" }, tvOn ? "Active · Hold for D-pad" : "Standby · Hold for D-pad")
      ),
      h("span", { className: `led ${tvOn ? "led-sage" : ""}` })
    )
  );
};

const WeatherSheet = ({ hass, onMoreInfo, onClose }) => {
  const st = hass?.states?.["weather.home_2"];
  const a = st?.attributes || {};
  const cond = (st?.state || "unknown").replace(/-/g, " ");
  const label = cond.charAt(0).toUpperCase() + cond.slice(1);
  return h(BottomSheet, {
    title: "Outside weather",
    subtitle: `${a.temperature != null ? `${Number(a.temperature).toFixed(1)}°C` : "--"} · ${label}`,
    entityId: "weather.home_2",
    onMoreInfo,
    onClose,
  },
    h("div", { className: "grid-2" },
      h("div", { className: "tile stat-tile" },
        h("div", { className: "tile-sub" }, "Feels like"),
        h("div", { className: "stat-val mono" }, a.apparent_temperature != null ? `${Number(a.apparent_temperature).toFixed(1)}°C` : "--")
      ),
      h("div", { className: "tile stat-tile" },
        h("div", { className: "tile-sub" }, "Humidity"),
        h("div", { className: "stat-val mono" }, a.humidity != null ? `${Math.round(Number(a.humidity))}%` : "--")
      ),
      h("div", { className: "tile stat-tile" },
        h("div", { className: "tile-sub" }, "Wind"),
        h("div", { className: "stat-val mono" }, a.wind_speed != null ? `${Math.round(Number(a.wind_speed))} ${a.wind_speed_unit || "km/h"}` : "--")
      ),
      h("div", { className: "tile stat-tile" },
        h("div", { className: "tile-sub" }, "Pressure"),
        h("div", { className: "stat-val mono" }, a.pressure != null ? `${Math.round(Number(a.pressure))} ${a.pressure_unit || "hPa"}` : "--")
      )
    )
  );
};

const WeatherStatTile = ({ hass, onOpenSheet }) => {
  const st = hass?.states?.["weather.home_2"];
  const cond = (st?.state || "cloudy").toLowerCase();
  const temp = st?.attributes?.temperature;
  const numT = temp != null ? Number(temp) : null;
  const tempTone = numT == null ? "" : numT <= 5 ? "tone-sky" : numT >= 19 ? "tone-warm" : "tone-sage";

  const wxKind =
    cond.includes("snow") ? "snow"
      : cond.includes("lightning") ? "storm"
      : cond.includes("rain") || cond.includes("pour") || cond.includes("hail") ? "rain"
      : cond === "sunny" ? "sun"
      : cond === "clear-night" ? "night"
      : cond.includes("wind") ? "wind"
      : "cloud";

  const shortCond = {
    "partlycloudy": "Partly cloudy",
    "clear-night": "Clear",
    "lightning-rainy": "Storm",
    "snowy-rainy": "Sleet",
    "windy-variant": "Windy",
  }[cond] || (cond.charAt(0).toUpperCase() + cond.slice(1));

  const open = () => onOpenSheet({ type: "weather" });
  const lp = useLongPress(open, open);

  return h("button", {
    type: "button",
    className: `tile stat-tile wx-tile wx-mode-${wxKind} ${tempTone}`,
    ...lp,
  },
    h("div", { className: "wx-fx", "aria-hidden": "true" },
      (wxKind === "rain" || wxKind === "storm") && [0, 1, 2, 3, 4].map((i) => h("span", { key: i, className: "wx-drop", style: { "--i": i } })),
      wxKind === "storm" && h("span", { className: "wx-bolt" }),
      wxKind === "snow" && [0, 1, 2, 3, 4, 5].map((i) => h("span", { key: i, className: "wx-flake", style: { "--i": i } })),
      wxKind === "cloud" && [0, 1].map((i) => h("span", { key: i, className: "wx-cloud", style: { "--i": i } })),
      wxKind === "sun" && h("span", { className: "wx-sun" }),
      wxKind === "night" && [0, 1, 2, 3].map((i) => h("span", { key: i, className: "wx-star", style: { "--i": i } })),
      wxKind === "wind" && [0, 1, 2].map((i) => h("span", { key: i, className: "wx-gust", style: { "--i": i } }))
    ),
    h("div", { className: "tile-sub wx-z" }, "Outside"),
    h("div", { className: "stat-val mono wx-z" }, numT != null ? `${numT.toFixed(1)}°` : "--°"),
    h("div", { className: "wx-cond trunc wx-z" }, shortCond)
  );
};

const ROOMS = [
  {
    id: "living", name: "Living",
    lights: [
      { id: "light.living_room_dimmer_533a89fe_level_on_off", name: "Pendant lamps" },
      { id: "light.sofa_light", name: "Sofa light" },
      { id: "light.bookcase_both", name: "Bookcase" },
      { id: "light.purple_lamp_bulb_light", name: "Corner lamp" },
    ],
    scenes: [
      { id: "scene.living_room_chilled", name: "Dim" },
      { id: "scene.living_room_bright", name: "Bright" },
      { id: "scene.warm_dim_gradient", name: "Warm dim" },
      { id: "scene.bookcase_red_shift", name: "Red shift" },
      { id: "scene.ukraine", name: "Ukraine" },
      { id: "scene.living_room_off", name: "All off" },
    ],
    climate: "climate.roommind_living_room",
    hasBlinds: true,
    hasTv: true,
  },
  {
    id: "bedroom", name: "Bedroom",
    lights: [
      { id: "light.bedroom_dimmer_level_on_off", name: "Bedroom dimmer" },
      { id: "light.hzc_dimmer_switch_zb3_0_level_on_off", name: "Sam's bedside" },
      { id: "light.alex_s_bedside_bulb", name: "Alex's bedside", defaultCt: 2000 },
    ],
    scenes: [
      { id: "scene.bedroom_night", name: "Night" },
      { id: "scene.bedroom_dim", name: "Dim" },
      { id: "scene.bedroom_bright", name: "Bright" },
      { id: "scene.bedroom_off", name: "All off" },
    ],
    climate: "climate.roommind_bedroom",
    media: { id: "media_player.bedroom_3", name: "Bedroom speaker" },
  },
  {
    id: "kitchen", name: "Kitchen",
    lights: [
      { id: "light.kitchen_dimmer_level_on_off", name: "Kitchen pendant" },
      { id: "light.kitchen_lamp_on_off", name: "Kitchen lamp" },
    ],
    climate: "climate.roommind_kitchen",
    media: { id: "media_player.kitchen_display", name: "Kitchen display" },
  },
  {
    id: "hall", name: "Hall",
    lights: [
      { id: "light.stairs_2", name: "Stairs" },
      { id: "light.wled_handrail", name: "Handrail LED" },
      { id: "light.hall_hall_bulb", name: "Hall bulb" },
      { id: "light.wall_tablet_wall_tablet_rgb", name: "Wall tablet RGB" },
    ],
    climate: "climate.roommind_hall",
  },
  {
    id: "maya", name: "Maya",
    lights: [
      { id: "light.maya_s_dimmer_switch", name: "Maya's dimmer" },
      { id: "light.cupboard_lights", name: "Cupboard lights" },
      { id: "light.mayas_rgb_light", name: "Maya's RGB" },
    ],
    climate: "climate.roommind_maya_s_room",
  },
  {
    id: "bathroom", name: "Bathroom",
    lights: [],
    climate: "climate.roommind_bathroom",
  },
  {
    id: "shed", name: "Shed",
    lights: [
      { id: "light.shed_ceiling_led", name: "Shed ceiling" },
      { id: "light.mi_desk_light", name: "Desk light" },
    ],
    switches: [{ id: "switch.dehumidifier_switch", name: "Dehumidifier", icon: "drop" }],
  },
];

const ALL_CLIMATES = [
  { id: "climate.roommind_living_room", name: "Living room", short: "Living" },
  { id: "climate.roommind_bedroom", name: "Bedroom", short: "Bedroom" },
  { id: "climate.roommind_hall", name: "Hall", short: "Hall" },
  { id: "climate.roommind_kitchen", name: "Kitchen", short: "Kitchen" },
  { id: "climate.roommind_bathroom", name: "Bathroom", short: "Bathroom" },
  { id: "climate.roommind_maya_s_room", name: "Maya's room", short: "Maya" },
];

const PhoneTasteApp = ({ hass, onMoreInfo, onToggleMenu }) => {
  const [tab, setTab] = useState("home");
  const [roomId, setRoomId] = useState("living");
  const [sheet, setSheet] = useState(null);
  const [buzzing, setBuzzing] = useState(false);
  const [allOffFlash, setAllOffFlash] = useState(false);
  const [tvFlash, setTvFlash] = useState(0);
  const [now, setNow] = useState(() => new Date());
  const [theme, setTheme] = useState(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("pt_theme");
      if (q === "light" || q === "dark") return q;
      return localStorage.getItem("pt_theme") || "dark";
    } catch (_) { return "dark"; }
  });
  const toggleTheme = () => {
    haptic(10);
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try { localStorage.setItem("pt_theme", next); } catch (_) {}
      return next;
    });
  };
  const kioskOff = typeof window !== "undefined" && window.location.search.includes("disable_km");

  const toggleKiosk = () => {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("disable_km")) url.searchParams.delete("disable_km");
      else url.searchParams.set("disable_km", "");
      window.location.href = url.toString();
    } catch (_) {}
  };
  const lpMenu = useLongPress(toggleKiosk, () => onToggleMenu && onToggleMenu());

  useEffect(() => {
    ensureFonts();
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      const bg = theme === "light" ? "#e3e2da" : "#161c1a";
      document.documentElement.style.backgroundColor = bg;
      document.body.style.backgroundColor = bg;
    } catch (_) {}
  }, [theme]);

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const dateStr = now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });

  const alexHome = hass?.states?.["person.alex"]?.state === "home";
  const samHome = hass?.states?.["person.sam"]?.state === "home";
  const powerRaw = parseFloat(hass?.states?.["sensor.shelley_em_channel_1_power"]?.state);
  const powerW = isNaN(powerRaw) ? "--" : `${Math.round(powerRaw)}W`;
  const highPower = !isNaN(powerRaw) && powerRaw > 1200;

  const lockSt = hass?.states?.["lock.front_entrance"]?.state;
  const isLocked = lockSt === "locked";
  const camState = hass?.states?.["camera.front_door_2"]?.state || "idle";

  const tvOn = hass?.states?.["remote.shield"]?.state === "on";
  const blindsSt = hass?.states?.["cover.living_room_blinds"];
  const blindsPos = blindsSt?.attributes?.current_position != null ? Number(blindsSt.attributes.current_position) : (blindsSt?.state === "open" ? 100 : 0);

  const cleanerOn = hass?.states?.["input_boolean.cleaner_mode"]?.state === "on";
  const vacOn = hass?.states?.["switch.roommind_vacation"]?.state === "on";
  const dehumOn = hass?.states?.["switch.dehumidifier_switch"]?.state === "on";

  const roomLightsAll = ROOMS.flatMap((r) => r.lights);
  const litCount = roomLightsAll.filter((l) => hass?.states?.[l.id]?.state === "on").length;

  const lpAlex = useLongPress(() => setSheet({ type: "generic", entityId: "person.alex", title: "Alex" }), () => setSheet({ type: "generic", entityId: "person.alex", title: "Alex" }));
  const lpSam = useLongPress(() => setSheet({ type: "generic", entityId: "person.sam", title: "Sam" }), () => setSheet({ type: "generic", entityId: "person.sam", title: "Sam" }));
  const lpPower = useLongPress(() => setSheet({ type: "generic", entityId: "sensor.shelley_em_channel_1_power", title: "Live power" }), () => setSheet({ type: "generic", entityId: "sensor.shelley_em_channel_1_power", title: "Live power" }));

  const lpLock = useLongPress(
    () => setSheet({ type: "lock" }),
    () => hass.callService("lock", isLocked ? "unlock" : "lock", { entity_id: "lock.front_entrance" })
  );
  const lpBuzzer = useLongPress(
    () => setSheet({ type: "generic", entityId: "script.front_door_buzzer", title: "Front door buzzer" }),
    () => {
      setBuzzing(true);
      setTimeout(() => setBuzzing(false), 1200);
      hass.callService("script", "turn_on", { entity_id: "script.front_door_buzzer" });
    }
  );
  const lpCam = useLongPress(() => setSheet({ type: "camera" }), () => setSheet({ type: "camera" }));

  const lpTv = useLongPress(
    () => setSheet({ type: "tv" }),
    () => { setTvFlash((k) => k + 1); hass.callService("remote", "toggle", { entity_id: "remote.shield" }); }
  );
  const lpBlinds = useLongPress(
    () => setSheet({ type: "blinds" }),
    () => hass.callService("cover", "set_cover_position", { entity_id: "cover.living_room_blinds", position: blindsPos > 0 ? 0 : 100 })
  );
  const lpAllLights = useLongPress(
    () => setSheet({ type: "generic", entityId: "light.all_house_lights", title: "All house lights" }),
    () => setTab("rooms")
  );
  const lpCleaner = useLongPress(
    () => setSheet({ type: "generic", entityId: "input_boolean.cleaner_mode", title: "Cleaner mode" }),
    () => hass.callService("input_boolean", "toggle", { entity_id: "input_boolean.cleaner_mode" })
  );
  const lpVac = useLongPress(
    () => setSheet({ type: "generic", entityId: "switch.roommind_vacation", title: "Vacation mode" }),
    () => hass.callService("switch", "toggle", { entity_id: "switch.roommind_vacation" })
  );
  const lpDehum = useLongPress(
    () => setSheet({ type: "generic", entityId: "switch.dehumidifier_switch", title: "Shed dehumidifier" }),
    () => hass.callService("switch", "toggle", { entity_id: "switch.dehumidifier_switch" })
  );

  const renderSceneBtn = (sc) =>
    h(SceneTile, {
      key: sc.id + sc.name,
      sc,
      litCount,
      onHold: () => setSheet({ type: "generic", entityId: sc.id, title: sc.name }),
      onTrigger: () => {
        if (sc.domain === "leaving") hass.callService("light", "turn_off", { entity_id: "light.all_house_lights" });
        else hass.callService("scene", "turn_on", { entity_id: sc.id });
      },
    });

  const rootRef = useRef(null);
  useEffect(() => {
    const host = rootRef.current?.getRootNode?.()?.host;
    if (host) host.scrollTop = 0;
  }, [tab, roomId]);

  const activeRoom = ROOMS.find((r) => r.id === roomId) || ROOMS[0];

  const heatingCount = ALL_CLIMATES.filter((c) => hass?.states?.[c.id]?.attributes?.hvac_action === "heating").length;
  const validTemps = ALL_CLIMATES.map((c) => Number(hass?.states?.[c.id]?.attributes?.current_temperature)).filter((n) => !isNaN(n));
  const avgTemp = validTemps.length ? (validTemps.reduce((a, b) => a + b, 0) / validTemps.length).toFixed(1) : "--";

  return h("div", { ref: rootRef, className: `pt-root ${theme === "light" ? "theme-light" : ""} ${tab === "rooms" ? "has-room-float" : ""}` },
    h("header", { className: "pt-header" },
      h("div", { className: "head-left-wrap" },
        h("button", {
          type: "button",
          className: `menu-btn ${kioskOff ? "is-kiosk-off" : ""}`,
          title: "Tap for HA menu · Hold to toggle kiosk mode",
          "aria-label": "Home Assistant menu",
          ...lpMenu,
        }, h(SvgIcon, { d: ICONS.menu, size: 18, color: kioskOff ? "var(--p-accent)" : "var(--p-ink)" })),
        h("div", { className: "head-left" },
          h("div", { className: "head-clock mono" }, hh, h("span", { className: "colon" }, ":"), mm),
          h("div", { className: "head-date" }, dateStr)
        )
      ),
      h("div", { className: "head-right" },
        h("button", {
          type: "button",
          className: "theme-pill",
          onClick: toggleTheme,
          title: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
          "aria-label": theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        }, h(SvgIcon, { d: theme === "dark" ? ICONS.sun : ICONS.moon, size: 14, color: "var(--p-ink)" })),
        h("button", { type: "button", className: `status-pill ${alexHome ? "is-home" : ""}`, ...lpAlex },
          h("span", { className: `led ${alexHome ? "led-sage" : ""}` }),
          h("span", null, "Alex")
        ),
        h("button", { type: "button", className: `status-pill ${samHome ? "is-home" : ""}`, ...lpSam },
          h("span", { className: `led ${samHome ? "led-sage" : ""}` }),
          h("span", null, "Sam")
        ),
        h("button", { type: "button", className: `status-pill mono ${highPower ? "is-high-w" : ""}`, ...lpPower },
          h(SvgIcon, { d: ICONS.bolt, size: 13, color: highPower ? "var(--c-warm)" : "var(--p-accent)" }),
          h("span", null, powerW)
        )
      )
    ),

    h("main", { className: "pt-main" },
      tab === "home" && h("div", { className: "stack" },
        h("div", { className: "sec-label" }, "Entry"),
        h("div", { className: "grid-2" },
          h("button", { type: "button", className: `tile quick-card ${!isLocked ? "is-active tone-coral gleam" : ""}`, ...lpLock },
            h("div", { className: "sq-top" },
              h(SvgIcon, { d: isLocked ? ICONS.lock : ICONS.unlock, size: 20, color: isLocked ? "var(--p-accent)" : "var(--c-coral)" }),
              h("span", { className: `led ${isLocked ? "led-sage" : "led-coral"}` })
            ),
            h("div", { className: "sq-name" }, "Front door"),
            h("div", { className: "sq-sub mono" }, isLocked ? "Locked · Hold" : "Unlocked · Hold")
          ),
          h("button", { type: "button", className: `tile quick-card ${camState === "recording" ? "is-active" : ""}`, ...lpCam },
            h("div", { className: "sq-top" },
              h(SvgIcon, { d: ICONS.camera, size: 20, color: "var(--p-ink)" }),
              h("span", { className: `led ${camState === "recording" ? "led-coral" : "led-sage"}` })
            ),
            h("div", { className: "sq-name" }, "Door cam"),
            h("div", { className: "sq-sub mono" }, camState === "recording" ? "Live · Tap" : "Idle · Tap")
          )
        ),

        h("div", { className: "sec-row" },
          h("span", { className: "sec-label" }, "All off"),
          h("button", { type: "button", className: "text-pill mono", ...lpAllLights }, `${litCount} lights on →`)
        ),
        h("button", {
          type: "button",
          className: `tile light-row all-off-btn ${litCount > 0 || tvOn ? "is-active tone-coral gleam" : ""} ${allOffFlash ? "is-buzzing" : ""}`,
          onClick: () => {
            haptic(14);
            setAllOffFlash(true);
            setTimeout(() => setAllOffFlash(false), 900);
            hass.callService("light", "turn_off", { entity_id: roomLightsAll.map((l) => l.id) });
            hass.callService("remote", "turn_off", { entity_id: "remote.shield" });
          },
        },
          h("div", { className: "tile-icon-box" },
            h(SvgIcon, { d: ICONS.power, size: 19, color: litCount > 0 || tvOn ? "var(--c-coral)" : "var(--p-muted)" })
          ),
          h("div", { className: "tile-mid" },
            h("div", { className: "tile-name" }, "Turn all lights & TV off"),
            h("div", { className: "tile-sub mono" },
              litCount > 0 || tvOn
                ? `${litCount} light${litCount === 1 ? "" : "s"}${tvOn ? " · Shield on" : ""}`
                : "Everything off"
            )
          ),
          h("span", { className: `led ${litCount > 0 || tvOn ? "led-coral" : ""}` })
        ),

        h("div", { className: "sec-label" }, "Living room"),
        h("div", { className: "grid-2" },
          h(TvQuickTile, { hass, onOpenSheet: setSheet }),
          h("button", { type: "button", className: `tile quick-card ${blindsPos > 0 ? "is-active tone-sky gleam" : ""}`, ...lpBlinds },
            h("div", { className: "sq-top" },
              h(SvgIcon, { d: blindsPos > 0 ? ICONS.blindsOpen : ICONS.blinds, size: 20, color: blindsPos > 0 ? "var(--c-sky)" : "var(--p-muted)" }),
              h("span", { className: "mono sq-pct" }, blindsPos === 0 ? "Closed" : blindsPos === 100 ? "Open" : `${blindsPos}%`)
            ),
            h("div", { className: "sq-name" }, "Blinds"),
            h("div", { className: "mini-bar" }, h("div", { className: "mini-bar-fill", style: { width: `${blindsPos}%` } }))
          )
        ),

        h("div", { className: "sec-row" },
          h("span", { className: "sec-label" }, "RoomMind · hold for controls"),
          h("button", { type: "button", className: "text-pill mono", onClick: () => { haptic(8); setTab("climate"); } }, `${avgTemp}° avg →`)
        ),
        h("div", { className: "grid-3" },
          ALL_CLIMATES.map((c) => h(ThermoMiniTile, { key: c.id, hass, entityId: c.id, label: c.short, onOpenSheet: setSheet }))
        ),

        h("div", { className: "sec-label" }, "Modes & utilities"),
        h("div", { className: "grid-3" },
          h("button", { type: "button", className: `tile sq-tile ${cleanerOn ? "is-active tone-warm gleam" : ""}`, ...lpCleaner },
            h("div", { className: "sq-top" },
              h(SvgIcon, { d: ICONS.broom, size: 19, color: cleanerOn ? "var(--c-warm)" : "var(--p-muted)" }),
              h("span", { className: `led ${cleanerOn ? "led-warm" : ""}` })
            ),
            h("div", { className: "sq-name" }, "Cleaner"),
            h("div", { className: "sq-sub mono" }, cleanerOn ? "Active" : "Off")
          ),
          h("button", { type: "button", className: `tile sq-tile ${vacOn ? "is-active tone-coral gleam" : ""}`, ...lpVac },
            h("div", { className: "sq-top" },
              h(SvgIcon, { d: ICONS.plane, size: 19, color: vacOn ? "var(--c-coral)" : "var(--p-muted)" }),
              h("span", { className: `led ${vacOn ? "led-coral" : ""}` })
            ),
            h("div", { className: "sq-name" }, "Vacation"),
            h("div", { className: "sq-sub mono" }, vacOn ? "Active" : "Off")
          ),
          h("button", { type: "button", className: `tile sq-tile ${dehumOn ? "is-active tone-sky gleam" : ""}`, ...lpDehum },
            h("div", { className: "sq-top" },
              h(SvgIcon, { d: ICONS.drop, size: 19, color: dehumOn ? "var(--c-sky)" : "var(--p-muted)" }),
              h("span", { className: `led ${dehumOn ? "led-sky" : ""}` })
            ),
            h("div", { className: "sq-name" }, "Shed dry"),
            h("div", { className: "sq-sub mono" }, dehumOn ? "Running" : "Off")
          )
        )
      ),

      tab === "rooms" && h("div", { className: "stack" },
        activeRoom.lights.length > 0 && h("div", { className: "sec-label" }, "Lights · hold for full control"),
        activeRoom.lights.map((l) => h(LightRow, { key: l.id, hass, entityId: l.id, label: l.name, defaultCt: l.defaultCt, onOpenSheet: setSheet })),
        activeRoom.hasBlinds && h("div", { className: "grid-2" },
          h("button", { type: "button", className: `tile quick-card ${blindsPos > 0 ? "is-active tone-sky gleam" : ""}`, ...lpBlinds },
            h("div", { className: "sq-top" },
              h(SvgIcon, { d: blindsPos > 0 ? ICONS.blindsOpen : ICONS.blinds, size: 20, color: blindsPos > 0 ? "var(--c-sky)" : "var(--p-muted)" }),
              h("span", { className: "mono sq-pct" }, `${blindsPos}%`)
            ),
            h("div", { className: "sq-name" }, "Blinds"),
            h("div", { className: "sq-sub" }, "Hold for left/right")
          ),
          h(TvQuickTile, { hass, onOpenSheet: setSheet })
        ),
        activeRoom.switches && activeRoom.switches.map((sw) => h(SwitchRow, { key: sw.id, hass, sw, onOpenSheet: setSheet })),
        activeRoom.climate && h(ClimateRow, { hass, entityId: activeRoom.climate, label: `${activeRoom.name} climate`, onOpenSheet: setSheet }),
        activeRoom.media && h(MediaRow, { hass, entityId: activeRoom.media.id, label: activeRoom.media.name, onOpenSheet: setSheet }),
        activeRoom.scenes && h("div", { className: "sec-label" }, "Scenes"),
        activeRoom.scenes && h("div", { className: "grid-2" },
          activeRoom.scenes.map((sc) => renderSceneBtn({ ...sc, domain: "scene", icon: "scene" }))
        )
      ),

      tab === "climate" && h("div", { className: "stack" },
        h("div", { className: "grid-3" },
          h("div", { className: "tile stat-tile" },
            h("div", { className: "tile-sub" }, "House avg"),
            h("div", { className: "stat-val mono" }, `${avgTemp}°`)
          ),
          h("div", { className: `tile stat-tile ${heatingCount > 0 ? "is-active tone-heat gleam" : ""}` },
            h("div", { className: "tile-sub" }, "Radiators"),
            h("div", { className: "stat-val mono" }, heatingCount > 0 ? `${heatingCount} on` : "Idle")
          ),
          h(WeatherStatTile, { hass, onOpenSheet: setSheet })
        ),
        ALL_CLIMATES.map((c) => h(ClimateRow, { key: c.id, hass, entityId: c.id, label: c.name, onOpenSheet: setSheet }))
      ),

      tab === "media" && h(MusicAssistantView, { hass, tvOn, lpTv, onOpenSheet: setSheet })
    ),

    tab === "rooms" && h("div", { className: "room-float-wrap", role: "tablist", "aria-label": "Select room" },
      h("div", { className: "room-pills" },
        ROOMS.map((r) => {
          const onCount = r.lights.filter((l) => hass?.states?.[l.id]?.state === "on").length;
          return h("button", {
            key: r.id, type: "button",
            className: `room-pill ${roomId === r.id ? "is-sel" : ""}`,
            onClick: () => { haptic(8); setRoomId(r.id); },
          },
            h("span", null, r.name),
            onCount > 0 && h("span", { className: "led led-warm" })
          );
        })
      )
    ),

    (() => {
      const dockTabs = [
        { id: "home", label: "Home", icon: "home" },
        { id: "rooms", label: "Rooms", icon: "rooms" },
        { id: "climate", label: "Climate", icon: "climate" },
        { id: "media", label: "Media", icon: "media" },
      ];
      const dockIdx = Math.max(0, dockTabs.findIndex((t) => t.id === tab));
      return h("nav", { className: "pt-dock", "aria-label": "Dashboard sections" },
        h("span", {
          className: "dock-lens",
          style: { transform: `translate3d(${dockIdx * 100}%, 0, 0)` },
        }),
        dockTabs.map((t) =>
          h("button", {
            key: t.id, type: "button",
            className: `dock-btn ${tab === t.id ? "is-cur" : ""}`,
            onClick: () => { haptic(8); setTab(t.id); },
          },
            h(SvgIcon, { d: ICONS[t.icon], size: 20, color: tab === t.id ? "var(--p-accent)" : "var(--p-muted)" }),
            h("span", null, t.label)
          )
        )
      );
    })(),

    sheet?.type === "light" && h(LightSheet, { hass, entityId: sheet.entityId, title: sheet.title, defaultCt: sheet.defaultCt, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "blinds" && h(BlindsSheet, { hass, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "climate" && h(ClimateSheet, { hass, entityId: sheet.entityId, title: sheet.title, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "tv" && h(TvSheet, { hass, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "camera" && h(CameraSheet, { hass, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "lock" && h(LockSheet, { hass, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "media" && h(MediaSheet, { hass, entityId: sheet.entityId, title: sheet.title, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "playlist" && h(PlaylistSheet, { hass, playlist: sheet.playlist, targetId: sheet.targetId, targetName: sheet.targetName, onClose: () => setSheet(null) }),
    sheet?.type === "weather" && h(WeatherSheet, { hass, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "generic" && h(GenericSheet, { hass, entityId: sheet.entityId, title: sheet.title, onMoreInfo, onClose: () => setSheet(null) })
  );
};

/* tasteskill 2.5.1 — green-black-bone + Geist / Geist Mono + soft radius + living hardware idle motion */
const STYLES = `
:host {
  --p-bg: #161c1a;
  --p-surface: #1f2725;
  --p-surface-2: #27312e;
  --p-surface-3: #303c39;
  --p-ink: #e3e2da;
  --p-muted: #8e948d;
  --p-line: rgba(227, 226, 218, 0.09);
  --p-line-strong: rgba(227, 226, 218, 0.18);
  --p-accent: #9fc7b8;
  --p-accent-ink: #161c1a;
  --c-warm: #e5a454;
  --c-sky: #8fb8d6;
  --c-coral: #e06c64;

  --r-lg: 16px;
  --r-md: 12px;
  --r-sm: 8px;

  --font-display: "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-enter: cubic-bezier(0.22, 1, 0.36, 1);

  position: fixed;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  background: var(--p-bg);
  color: var(--p-ink);
  font-family: var(--font-display);
  overscroll-behavior: none;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

* { box-sizing: border-box; }
.mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
.trunc { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.pt-root {
  position: relative;
  width: 100%;
  max-width: 540px;
  margin: 0 auto;
  min-height: 100dvh;
  background-color: var(--p-bg);
  background-image: radial-gradient(circle at 50% 50%, rgba(143, 184, 214, 0.06) 0%, transparent 72%);
  color: var(--p-ink);
  overscroll-behavior: none;
  padding-bottom: calc(100px + env(safe-area-inset-bottom, 0px));
  transition: background 200ms var(--ease), color 200ms var(--ease);
}

.pt-root.theme-light {
  --p-bg: #e3e2da;
  --p-surface: #efeee8;
  --p-surface-2: #d8d7cf;
  --p-surface-3: #cecdc4;
  --p-ink: #161c1a;
  --p-muted: #555a55;
  --p-line: rgba(22, 28, 26, 0.11);
  --p-line-strong: rgba(22, 28, 26, 0.22);
  --p-accent: #245c4b;
  --p-accent-ink: #efeee8;
  --c-warm: #b86a14;
  --c-sky: #2d6f96;
  --c-coral: #b83b32;
  background-image:
    radial-gradient(circle at 12% 8%, rgba(36, 92, 75, 0.11) 0%, transparent 46%),
    radial-gradient(circle at 88% 28%, rgba(184, 106, 20, 0.09) 0%, transparent 44%),
    radial-gradient(circle at 50% 88%, rgba(45, 111, 150, 0.08) 0%, transparent 48%);
}
.theme-light .tile.gleam {
  box-shadow:
    0 6px 20px rgba(22, 28, 26, 0.08),
    0 0 14px rgba(var(--glow-rgb, 184, 106, 20), 0.24),
    inset 0 0 14px rgba(var(--glow-rgb, 184, 106, 20), 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.88);
}
.theme-light .tile.tone-warm { border-color: rgba(184, 106, 20, 0.36); background: linear-gradient(180deg, rgba(184, 106, 20, 0.09) 0%, var(--p-surface) 70%); }
.theme-light .tile.tone-sage { border-color: rgba(36, 92, 75, 0.36); background: linear-gradient(180deg, rgba(36, 92, 75, 0.09) 0%, var(--p-surface) 70%); }
.theme-light .tile.tone-sky  { border-color: rgba(45, 111, 150, 0.36); background: linear-gradient(180deg, rgba(45, 111, 150, 0.09) 0%, var(--p-surface) 70%); }
.theme-light .tile.tone-coral { border-color: rgba(184, 59, 50, 0.42); background: linear-gradient(180deg, rgba(184, 59, 50, 0.09) 0%, var(--p-surface) 70%); }
.theme-light .tile.tone-heat { border-color: rgba(184, 106, 20, 0.45); background: linear-gradient(180deg, rgba(184, 106, 20, 0.12) 0%, var(--p-surface) 72%); }
.theme-light .led { background: rgba(22, 28, 26, 0.18); }
.theme-light .led-sage { background: var(--p-accent); }
.theme-light .led-warm { background: var(--c-warm); }
.theme-light .led-sky  { background: var(--c-sky); }
.theme-light .led-coral { background: var(--c-coral); }
.theme-light .pt-dock {
  background: linear-gradient(145deg, rgba(244, 243, 238, 0.78) 0%, rgba(227, 226, 218, 0.68) 100%);
  border-color: rgba(22, 28, 26, 0.14);
  box-shadow: 0 12px 32px rgba(22, 28, 26, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.85);
}
.theme-light .dock-lens {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.72) 0%, rgba(36, 92, 75, 0.14) 100%);
  border-color: rgba(36, 92, 75, 0.30);
  box-shadow: 0 4px 12px rgba(22, 28, 26, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9);
}
.theme-light .tile {
  background: linear-gradient(145deg, rgba(247, 246, 241, 0.78) 0%, rgba(235, 234, 227, 0.66) 100%);
  border-top-color: rgba(255, 255, 255, 0.85);
  box-shadow: 0 6px 20px rgba(22, 28, 26, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.88), inset 0 -1px 0 rgba(22, 28, 26, 0.06);
}
.theme-light .sheet-panel {
  background: linear-gradient(160deg, rgba(247, 246, 241, 0.88) 0%, rgba(235, 234, 227, 0.84) 100%);
  border-top-color: rgba(255, 255, 255, 0.9);
}
.theme-light .room-float-wrap {
  background: rgba(239, 238, 232, 0.82);
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  box-shadow: 0 10px 26px rgba(22, 28, 26, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.8);
}
.theme-light .sheet-backdrop { background: rgba(22, 28, 26, 0.42); }
.theme-light .dock-btn.is-cur { background: transparent; }
.theme-light .status-pill.is-home { border-color: rgba(36, 92, 75, 0.32); }
.theme-light .vbar-val { color: #161c1a; text-shadow: 0 1px 4px rgba(239, 238, 232, 0.75); }
.theme-light .action-btn.btn-warn { color: #efeee8; }

.theme-pill {
  width: 30px; height: 30px; border-radius: 999px; flex-shrink: 0;
  background: var(--p-surface); border: 1px solid var(--p-line);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
  transition: transform 110ms var(--ease), border-color 150ms var(--ease);
}
.theme-pill:active { transform: scale(0.92); }

.pt-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: calc(12px + env(safe-area-inset-top, 0px)) 16px 12px;
  background: linear-gradient(150deg, rgba(24, 32, 30, 0.80) 0%, rgba(15, 20, 19, 0.72) 100%);
  backdrop-filter: blur(22px) saturate(170%);
  -webkit-backdrop-filter: blur(22px) saturate(170%);
  border-bottom: 1px solid rgba(227, 226, 218, 0.14);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.32), inset 0 -1px 0 rgba(255, 255, 255, 0.08);
}
.theme-light .pt-header {
  background: rgba(227, 226, 218, 0.55);
  border-bottom-color: rgba(22, 28, 26, 0.08);
}
.head-clock { font-size: 22px; font-weight: 500; letter-spacing: -0.04em; line-height: 1.1; }
.colon { color: var(--p-muted); animation: colonBeat 2.4s linear infinite; }
@keyframes colonBeat { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
.head-date { font-size: 12px; color: var(--p-muted); margin-top: 1px; }
.head-right { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
.status-pill {
  display: inline-flex; align-items: center; gap: 5px;
  height: 30px; padding: 0 9px; border-radius: 999px;
  background: rgba(39, 49, 46, 0.62); border: 1px solid rgba(227, 226, 218, 0.12);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
  color: var(--p-muted); font-family: var(--font-display); font-size: 12px; font-weight: 500;
  cursor: pointer; transition: transform 120ms var(--ease), border-color 150ms var(--ease);
}
.theme-light .status-pill,
.theme-light .theme-pill,
.theme-light .menu-btn {
  background: rgba(244, 243, 238, 0.72);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
}
.status-pill.is-home { color: var(--p-ink); border-color: rgba(159, 199, 184, 0.28); }
.status-pill.is-high-w { color: var(--c-warm); border-color: rgba(229, 164, 84, 0.35); }
.status-pill:active { transform: scale(0.96); }

.pt-main { padding: 14px 16px 16px; }
.stack { display: flex; flex-direction: column; gap: 10px; }
.sec-label { font-size: 13px; font-weight: 500; color: var(--p-muted); margin-top: 4px; }
.sec-row { display: flex; align-items: center; justify-content: space-between; margin-top: 4px; }
.text-pill {
  background: transparent; border: 0; color: var(--p-accent); font-size: 12px; font-weight: 500;
  padding: 4px 2px; cursor: pointer;
}
.grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }

.tile {
  position: relative;
  background: linear-gradient(145deg, rgba(39, 49, 46, 0.72) 0%, rgba(28, 36, 34, 0.60) 100%);
  backdrop-filter: blur(16px) saturate(145%);
  -webkit-backdrop-filter: blur(16px) saturate(145%);
  border: 1px solid rgba(227, 226, 218, 0.12);
  border-top-color: rgba(255, 255, 255, 0.22);
  border-radius: var(--r-lg);
  box-shadow:
    0 8px 22px rgba(0, 0, 0, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    inset 0 -1px 0 rgba(159, 199, 184, 0.08);
  color: var(--p-ink);
  font-family: var(--font-display);
  text-align: left;
  overflow: hidden;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.22, 1.25, 0.36, 1), border-color 180ms var(--ease);
}
.tile:active { transform: scale(1.025); }
.lg-sweep {
  position: absolute;
  top: -15%; bottom: -15%; left: -70%; width: 65%;
  pointer-events: none; z-index: 4;
  will-change: transform, opacity;
  background: linear-gradient(105deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.46) 50%, rgba(255,255,255,0) 100%);
  transform: translate3d(0%, 0, 0) skewX(-16deg);
  animation: ptSweep 380ms cubic-bezier(0.2, 0.9, 0.3, 1) forwards;
}
@keyframes ptSweep {
  0% { transform: translate3d(0%, 0, 0) skewX(-16deg); opacity: 0.95; }
  100% { transform: translate3d(340%, 0, 0) skewX(-16deg); opacity: 0; }
}

@property --glow-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}
.tile.gleam {
  --glow-rgb: 229, 164, 84;
  --glow-c1: rgba(var(--glow-rgb), 0.95);
  --glow-c2: rgba(255, 255, 255, 0.92);
  box-shadow:
    0 8px 22px rgba(0, 0, 0, 0.24),
    0 0 18px rgba(var(--glow-rgb), 0.24),
    inset 0 0 18px rgba(var(--glow-rgb), 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
}
.tile.gleam:active {
  box-shadow:
    0 8px 24px rgba(0, 0, 0, 0.28),
    0 0 26px rgba(var(--glow-rgb), 0.42),
    inset 0 0 22px rgba(var(--glow-rgb), 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.34);
}
.tile.gleam::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: 2px;
  border-radius: inherit;
  background: conic-gradient(
    from var(--glow-angle, 0deg),
    transparent 0deg,
    var(--glow-c1) 70deg,
    var(--glow-c2) 115deg,
    transparent 175deg,
    transparent 215deg,
    var(--glow-c1) 285deg,
    var(--glow-c2) 325deg,
    transparent 360deg
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  animation: glowSpin 7.5s linear infinite;
  pointer-events: none;
  z-index: 3;
}
@keyframes glowSpin {
  0% { --glow-angle: 0deg; }
  100% { --glow-angle: 360deg; }
}

.tile.tone-warm { --glow-rgb: 229, 164, 84; border-color: rgba(229, 164, 84, 0.34); background: linear-gradient(180deg, rgba(var(--glow-rgb), 0.11) 0%, rgba(28, 36, 34, 0.64) 72%); }
.tile.tone-sage { --glow-rgb: 159, 199, 184; border-color: rgba(159, 199, 184, 0.38); background: linear-gradient(180deg, rgba(159, 199, 184, 0.10) 0%, rgba(28, 36, 34, 0.64) 72%); }
.tile.tone-sky  { --glow-rgb: 143, 184, 214; border-color: rgba(143, 184, 214, 0.34); background: linear-gradient(180deg, rgba(143, 184, 214, 0.10) 0%, rgba(28, 36, 34, 0.64) 72%); }
.tile.tone-coral { --glow-rgb: 224, 108, 100; border-color: rgba(224, 108, 100, 0.42); background: linear-gradient(180deg, rgba(224, 108, 100, 0.11) 0%, rgba(28, 36, 34, 0.64) 72%); }
.tile.tone-heat { --glow-rgb: 229, 164, 84; border-color: rgba(229, 164, 84, 0.45); background: linear-gradient(180deg, rgba(229, 164, 84, 0.13) 0%, rgba(28, 36, 34, 0.64) 72%); }
.light-row.is-active .p-slider-fill.v-warm { background: linear-gradient(90deg, rgba(var(--glow-rgb), 0.72) 0%, rgb(var(--glow-rgb)) 100%); }

.led {
  width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
  background: rgba(227, 226, 218, 0.18);
}
.led-sage { background: var(--p-accent); animation: ledBreath 3.2s ease-in-out infinite; }
.led-warm { background: var(--c-warm); animation: ledBreath 2.8s ease-in-out infinite; }
.led-sky  { background: var(--c-sky); animation: ledBreath 3.0s ease-in-out infinite; }
.led-coral { background: var(--c-coral); animation: ledBreath 2.2s ease-in-out infinite; }
@keyframes ledBreath {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(159, 199, 184, 0.35); }
  50% { opacity: 0.45; box-shadow: 0 0 0 4px rgba(159, 199, 184, 0); }
}

.sq-tile { padding: 12px; display: flex; flex-direction: column; gap: 6px; min-height: 92px; }
.quick-card { padding: 13px 14px; display: flex; flex-direction: column; gap: 6px; min-height: 92px; }
.sq-top { display: flex; align-items: center; justify-content: space-between; width: 100%; }
.sq-name { font-size: 14px; font-weight: 500; letter-spacing: -0.01em; margin-top: auto; }
.sq-sub { font-size: 12px; color: var(--p-muted); }
.sq-pct { font-size: 12px; color: var(--c-sky); }

.is-buzzing { animation: buzzPulse 0.4s ease-out 2; }
@keyframes buzzPulse { 0% { box-shadow: 0 0 0 0 rgba(159, 199, 184, 0.45); } 100% { box-shadow: 0 0 0 12px rgba(159, 199, 184, 0); } }

.crt-flash {
  position: absolute; left: 0; right: 0; top: 50%; height: 2px;
  background: var(--p-accent); box-shadow: 0 0 12px var(--p-accent);
  animation: scanFlash 320ms ease-out forwards; pointer-events: none;
}
@keyframes scanFlash { 0% { transform: scaleX(0.1); opacity: 1; } 50% { transform: scaleX(1); opacity: 1; } 100% { transform: scaleX(0); opacity: 0; } }

.tv-crt-tile { padding: 0; overflow: hidden; }
.tv-crt-screen {
  position: absolute; inset: 0;
  padding: 13px 14px;
  display: flex; flex-direction: column; gap: 6px;
  background: linear-gradient(180deg, rgba(16, 48, 38, 0.94) 0%, rgba(12, 24, 20, 0.97) 100%);
  transform-origin: center;
  z-index: 2;
}
.tv-crt-title { color: #eef3f0; }
.tv-crt-sub { color: rgba(167, 243, 208, 0.85); }
.tv-crt-tile:not(.has-anim)[aria-pressed="false"] .tv-crt-screen { opacity: 0; transform: scaleX(0) scaleY(0.01); pointer-events: none; }
.tv-crt-tile.has-anim[aria-pressed="true"] .tv-crt-screen { animation: crtOn 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
.tv-crt-tile.has-anim[aria-pressed="false"] .tv-crt-screen { animation: crtOff 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards; pointer-events: none; }
.tv-crt-off {
  position: relative; z-index: 1;
  width: 100%; height: 100%; min-height: 92px;
  padding: 13px 14px;
  display: flex; flex-direction: column; gap: 6px;
  opacity: 0;
  transition: opacity 0.2s ease 0.16s;
  pointer-events: none;
}
.tv-crt-tile[aria-pressed="false"] .tv-crt-off { opacity: 1; }
.tv-scanline {
  position: absolute; left: 0; right: 0; top: 50%; height: 2px;
  background: #ffffff;
  box-shadow: 0 0 10px #ffffff, 0 0 22px #9fc7b8;
  transform: translateY(-50%) scaleX(0);
  opacity: 0; pointer-events: none; z-index: 4;
}
.scanline-flash { animation: scanlineFlash 0.32s ease-out forwards; }
@keyframes crtOff {
  0% { transform: scaleX(1) scaleY(1); filter: brightness(1); opacity: 1; }
  45% { transform: scaleX(1.04) scaleY(0.03); filter: brightness(3); opacity: 1; }
  100% { transform: scaleX(0) scaleY(0.01); filter: brightness(3.5); opacity: 0; }
}
@keyframes crtOn {
  0% { transform: scaleX(0.05) scaleY(0.02); filter: brightness(3.5); opacity: 0; }
  40% { transform: scaleX(1.03) scaleY(0.04); filter: brightness(2.4); opacity: 1; }
  100% { transform: scaleX(1) scaleY(1); filter: brightness(1); opacity: 1; }
}
@keyframes scanlineFlash {
  0% { transform: translateY(-50%) scaleX(0.1); opacity: 1; }
  45% { transform: translateY(-50%) scaleX(1); opacity: 1; }
  100% { transform: translateY(-50%) scaleX(0); opacity: 0; }
}

.mini-bar { width: 100%; height: 6px; border-radius: 4px; background: var(--p-bg); overflow: hidden; margin-top: 2px; }
.mini-bar-fill { height: 100%; background: var(--c-sky); border-radius: 4px; transition: width 160ms var(--ease); }

.scene-tile { display: flex; align-items: center; gap: 10px; padding: 13px 14px; min-height: 48px; }
.scene-lbl { font-size: 14px; font-weight: 500; }

.light-row { display: flex; align-items: center; gap: 12px; padding: 12px 14px; min-height: 64px; width: 100%; }
.tile-icon-box {
  width: 40px; height: 40px; border-radius: var(--r-md);
  background: var(--p-surface-2); border: 1px solid var(--p-line);
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.tile-mid { flex: 1; min-width: 0; }
.tile-title-row { display: flex; align-items: center; gap: 7px; }
.tile-name { font-size: 15px; font-weight: 500; letter-spacing: -0.01em; }
.tile-sub { font-size: 12.5px; color: var(--p-muted); margin-top: 2px; }
.row-slider { width: 112px; flex-shrink: 0; }

.p-slider { position: relative; height: 38px; display: flex; align-items: center; touch-action: pan-y; cursor: ew-resize; }
.p-slider-track {
  width: 100%; height: 14px; border-radius: 999px;
  background: rgba(12, 16, 15, 0.52); border: 1px solid rgba(227, 226, 218, 0.14);
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.35); overflow: hidden;
}
.p-slider-fill { height: 100%; border-radius: 999px; transition: width 90ms linear; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.38); }
.p-slider.is-drag .p-slider-fill { transition: none; }
.p-slider-fill.v-warm { background: linear-gradient(90deg, #d48c3b 0%, var(--c-warm) 100%); }
.p-slider-fill.v-sage { background: linear-gradient(90deg, #6fa390 0%, var(--p-accent) 100%); }
.p-slider-lens {
  position: absolute; top: 50%; width: 18px; height: 22px; border-radius: 8px;
  transform: translate3d(0, -50%, 0) scale(1);
  background: linear-gradient(160deg, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.16) 55%, rgba(159,199,184,0.28) 100%);
  border: 1px solid rgba(255,255,255,0.62);
  box-shadow: 0 2px 8px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.85);
  pointer-events: none; will-change: transform;
  transition: transform 160ms cubic-bezier(0.22, 1.25, 0.36, 1);
}
.p-slider.is-drag .p-slider-lens { transform: translate3d(0, -50%, 0) scale(1.18); }

.thermo-mini {
  padding: 11px 11px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 96px;
}
.thermo-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 6px;
}
.thermo-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--p-ink);
  letter-spacing: -0.01em;
}
.thermo-tube {
  position: relative;
  width: 7px;
  height: 26px;
  border-radius: 999px;
  background: var(--p-bg);
  border: 1px solid var(--p-line-strong);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 1px;
  flex-shrink: 0;
}
.thermo-mercury {
  width: 100%;
  border-radius: 999px;
  background: var(--p-accent);
  transition: height 240ms var(--ease);
}
.thermo-tube.is-heat .thermo-mercury { background: var(--c-warm); }
.thermo-tube.is-off .thermo-mercury { background: var(--p-muted); opacity: 0.45; }
.thermo-bulb {
  position: absolute;
  bottom: -3px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--p-accent);
  border: 1.5px solid var(--p-surface);
}
.thermo-tube.is-heat .thermo-bulb {
  background: var(--c-warm);
  animation: ledBreath 2.4s ease-in-out infinite;
}
.thermo-tube.is-off .thermo-bulb { background: var(--p-muted); opacity: 0.5; }
.thermo-val {
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.1;
  margin-top: auto;
}
.thermo-sub {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--p-muted);
}

.clim-row { padding: 14px; display: flex; flex-direction: column; gap: 10px; }
.clim-top { display: flex; align-items: center; justify-content: space-between; }
.clim-id { display: flex; align-items: center; gap: 8px; }
.pill-sm {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 12px; font-weight: 500; padding: 2px 8px; border-radius: var(--r-sm);
  background: var(--p-surface-2); color: var(--p-muted); border: 1px solid var(--p-line);
}
.pill-heat { background: rgba(229, 164, 84, 0.16); color: var(--c-warm); border-color: rgba(229, 164, 84, 0.35); }
.heat-flame { display: inline-flex; align-items: center; justify-content: center; color: var(--c-warm); line-height: 1; filter: drop-shadow(0 0 4px rgba(229, 164, 84, 0.45)); }
.heat-flame svg { transform-origin: 50% 85%; animation: heatFlicker 1.6s ease-in-out infinite; }
@keyframes heatFlicker {
  0%, 100% { transform: scale(1) skewX(0deg); opacity: 0.92; }
  25% { transform: scale(1.08, 1.14) skewX(-3deg); opacity: 1; }
  55% { transform: scale(0.95, 0.92) skewX(2.5deg); opacity: 0.8; }
  80% { transform: scale(1.05, 1.1) skewX(-1.5deg); opacity: 1; }
}
.eq-bars { display: inline-flex; align-items: flex-end; gap: 2px; height: 14px; color: var(--p-accent); }
.eq-bars i { width: 2px; background: currentColor; border-radius: 2px; animation: barWave 1.1s ease-in-out infinite; }
.eq-bars i:nth-child(2) { animation-delay: 0.22s; }
.eq-bars i:nth-child(3) { animation-delay: 0.44s; }
@keyframes barWave { 0%, 100% { height: 3px; } 50% { height: 11px; } }

.clim-bot { display: flex; align-items: flex-end; justify-content: space-between; }
.clim-cur { display: flex; flex-direction: column; }
.clim-num { font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1; }
.clim-ctrl { display: flex; align-items: center; gap: 8px; }
.clim-tgt { font-size: 18px; font-weight: 500; min-width: 48px; text-align: center; }
.step-btn, .mini-btn {
  width: 38px; height: 38px; border-radius: var(--r-sm);
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.mini-btn.mini-on { background: var(--p-accent); border-color: var(--p-accent); color: var(--p-accent-ink); }
.step-btn:active, .mini-btn:active { transform: scale(0.95); }

.media-row { padding: 12px 14px; }
.media-head { display: flex; align-items: center; gap: 12px; }

.pt-root.has-room-float {
  padding-bottom: calc(158px + env(safe-area-inset-bottom, 0px));
}
.head-left-wrap { display: flex; align-items: center; gap: 10px; }
.menu-btn {
  width: 36px; height: 36px; border-radius: var(--r-sm); flex-shrink: 0;
  background: var(--p-surface); border: 1px solid var(--p-line); color: var(--p-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
  transition: transform 110ms var(--ease), border-color 150ms var(--ease);
}
.menu-btn.is-kiosk-off { border-color: var(--p-accent); background: rgba(159, 199, 184, 0.12); }
.menu-btn:active { transform: scale(0.94); }

.room-float-wrap {
  position: fixed;
  left: 50%; transform: translateX(-50%);
  bottom: calc(84px + env(safe-area-inset-bottom, 0px));
  width: calc(100% - 24px); max-width: 516px;
  z-index: 19;
  padding: 6px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(35, 45, 42, 0.76) 0%, rgba(22, 28, 26, 0.68) 100%);
  backdrop-filter: blur(18px) saturate(150%);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
  border: 1px solid rgba(227, 226, 218, 0.15);
  border-top-color: rgba(255, 255, 255, 0.24);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.18);
}
.room-pills { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; }
.room-pills::-webkit-scrollbar { display: none; }
.room-pill {
  display: inline-flex; align-items: center; gap: 6px;
  height: 36px; padding: 0 14px; border-radius: 999px; flex-shrink: 0;
  background: transparent; border: 1px solid transparent;
  color: var(--p-muted); font-family: var(--font-display); font-size: 13px; font-weight: 500; cursor: pointer;
}
.room-pill.is-sel { background: var(--p-ink); color: var(--p-bg); border-color: var(--p-ink); }
.stat-tile { padding: 12px 12px; display: flex; flex-direction: column; justify-content: space-between; min-height: 84px; }
.stat-val { font-size: 21px; font-weight: 500; margin-top: 2px; letter-spacing: -0.03em; }

.wx-tile { position: relative; overflow: hidden; }
.wx-z { position: relative; z-index: 2; }
.wx-cond { font-size: 11px; color: var(--p-muted); margin-top: 2px; }
.wx-fx { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 1; }

.wx-drop {
  position: absolute; top: -14px; left: calc(14% + var(--i) * 18%);
  width: 1.5px; height: 12px; border-radius: 2px;
  background: var(--c-sky); opacity: 0.45;
  transform: rotate(14deg);
  animation: wxRain 1.3s linear infinite;
  animation-delay: calc(var(--i) * -0.27s);
}
@keyframes wxRain {
  0% { transform: translate(0, 0) rotate(14deg); opacity: 0; }
  20% { opacity: 0.55; }
  100% { transform: translate(-14px, 98px) rotate(14deg); opacity: 0; }
}
.wx-bolt {
  position: absolute; inset: 0; background: rgba(255, 255, 255, 0.25); opacity: 0;
  animation: wxBolt 4.8s ease-out infinite;
}
@keyframes wxBolt { 0%, 88%, 100% { opacity: 0; } 90% { opacity: 0.4; } 93% { opacity: 0; } 95% { opacity: 0.22; } }

.wx-flake {
  position: absolute; top: -8px; left: calc(10% + var(--i) * 16%);
  width: 4px; height: 4px; border-radius: 50%;
  background: var(--p-ink); opacity: 0.45;
  animation: wxSnow 3.4s linear infinite;
  animation-delay: calc(var(--i) * -0.58s);
}
@keyframes wxSnow {
  0% { transform: translate(0, 0); opacity: 0; }
  15% { opacity: 0.55; }
  50% { transform: translate(6px, 46px); }
  100% { transform: translate(-4px, 96px); opacity: 0; }
}

.wx-cloud {
  position: absolute; top: calc(8px + var(--i) * 26px); left: -30%;
  width: 68px; height: 18px; border-radius: 999px;
  background: var(--p-ink); opacity: 0.06;
  animation: wxDrift 8.5s linear infinite;
  animation-delay: calc(var(--i) * -4.2s);
}
@keyframes wxDrift {
  0% { transform: translateX(-20px); opacity: 0; }
  20%, 80% { opacity: 0.075; }
  100% { transform: translateX(170px); opacity: 0; }
}

.wx-sun {
  position: absolute; top: -18px; right: -18px; width: 58px; height: 58px; border-radius: 50%;
  background: radial-gradient(circle, rgba(229, 164, 84, 0.34) 0%, transparent 70%);
  animation: wxSun 3.6s ease-in-out infinite;
}
@keyframes wxSun { 0%, 100% { transform: scale(1); opacity: 0.85; } 50% { transform: scale(1.18); opacity: 0.5; } }

.wx-star {
  position: absolute; top: calc(12% + var(--i) * 18%); right: calc(10% + var(--i) * 14%);
  width: 2.5px; height: 2.5px; border-radius: 50%; background: var(--p-ink);
  animation: wxStar 2.8s ease-in-out infinite;
  animation-delay: calc(var(--i) * -0.7s);
}
@keyframes wxStar { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.65; } }

.wx-gust {
  position: absolute; top: calc(22% + var(--i) * 24%); left: -40%;
  width: 44px; height: 1.5px; border-radius: 2px; background: var(--p-muted); opacity: 0.25;
  animation: wxWind 2.4s linear infinite;
  animation-delay: calc(var(--i) * -0.8s);
}
@keyframes wxWind {
  0% { transform: translateX(0); opacity: 0; }
  25%, 70% { opacity: 0.3; }
  100% { transform: translateX(180px); opacity: 0; }
}

.pt-dock {
  position: fixed;
  left: 50%; transform: translateX(-50%);
  bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  width: calc(100% - 24px); max-width: 516px;
  z-index: 20;
  display: grid; grid-template-columns: repeat(4, 1fr);
  padding: 5px;
  border-radius: 999px;
  background: linear-gradient(150deg, rgba(24, 32, 30, 0.80) 0%, rgba(15, 20, 19, 0.72) 100%);
  backdrop-filter: blur(22px) saturate(170%);
  -webkit-backdrop-filter: blur(22px) saturate(170%);
  border: 1px solid rgba(227, 226, 218, 0.16);
  border-top-color: rgba(255, 255, 255, 0.30);
  box-shadow:
    0 14px 34px rgba(0, 0, 0, 0.46),
    inset 0 2px 6px rgba(0, 0, 0, 0.32),
    inset 0 1px 0 rgba(255, 255, 255, 0.22);
}
.dock-lens {
  position: absolute;
  top: 5px; left: 5px;
  width: calc((100% - 10px) / 4);
  height: calc(100% - 10px);
  border-radius: 999px;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.26) 0%, rgba(159, 199, 184, 0.22) 52%, rgba(255, 255, 255, 0.08) 100%);
  border: 1px solid rgba(255, 255, 255, 0.44);
  border-top-color: rgba(255, 255, 255, 0.68);
  box-shadow:
    0 6px 18px rgba(0, 0, 0, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.72),
    inset 0 -1px 0 rgba(159, 199, 184, 0.32);
  pointer-events: none;
  z-index: 1;
  will-change: transform;
  transition: transform 300ms cubic-bezier(0.32, 1.32, 0.45, 1);
}
.dock-btn {
  position: relative; z-index: 2;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  height: 50px; border: 0; border-radius: 999px; background: transparent;
  color: var(--p-muted); font-family: var(--font-display); font-size: 11.5px; font-weight: 600;
  cursor: pointer; transition: color 150ms var(--ease), transform 140ms cubic-bezier(0.22, 1.25, 0.36, 1);
}
.dock-btn:active { transform: scale(1.06); }
.dock-btn.is-cur { color: #FFFFFF; background: transparent; }
.theme-light .dock-btn.is-cur { color: var(--p-accent); }

.sheet-backdrop {
  position: fixed; inset: 0; z-index: 60;
  background: rgba(10, 14, 12, 0.62);
  backdrop-filter: blur(12px) saturate(130%);
  -webkit-backdrop-filter: blur(12px) saturate(130%);
  display: flex; align-items: flex-end; justify-content: center;
  animation: fadeBg 160ms var(--ease);
}
@keyframes fadeBg { from { opacity: 0; } to { opacity: 1; } }
.sheet-panel {
  width: 100%; max-width: 540px; max-height: 86dvh; overflow-y: auto;
  background: linear-gradient(160deg, rgba(37, 47, 44, 0.86) 0%, rgba(24, 31, 29, 0.82) 100%);
  backdrop-filter: blur(22px) saturate(155%);
  -webkit-backdrop-filter: blur(22px) saturate(155%);
  border-top: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: 0 -12px 36px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.24);
  border-radius: 24px 24px 0 0;
  padding: 10px 18px calc(18px + env(safe-area-inset-bottom, 0px));
  display: flex; flex-direction: column; gap: 14px;
  animation: slideUp 220ms var(--ease-enter);
}
@keyframes slideUp { from { transform: translateY(28px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
.sheet-handle { width: 42px; height: 4px; border-radius: 999px; background: rgba(255, 255, 255, 0.34); box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25); margin: 0 auto 2px; }
.sheet-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.sheet-title { font-size: 18px; font-weight: 500; letter-spacing: -0.02em; }
.sheet-sub { font-size: 13px; color: var(--p-muted); margin-top: 2px; }
.icon-btn {
  width: 36px; height: 36px; border-radius: var(--r-sm);
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.sheet-body { display: flex; flex-direction: column; gap: 12px; }
.sheet-col { display: flex; flex-direction: column; gap: 10px; flex: 1; }
.sheet-group { display: flex; flex-direction: column; gap: 6px; }
.lbl-sm { font-size: 12.5px; color: var(--p-muted); }

.action-btn {
  height: 44px; padding: 0 16px; border-radius: var(--r-md); width: 100%;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  font-family: var(--font-display); font-size: 14px; font-weight: 500;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer;
}
.action-btn.btn-primary { background: var(--p-accent); border-color: var(--p-accent); color: var(--p-accent-ink); }
.action-btn.btn-warn { background: var(--c-coral); border-color: var(--c-coral); color: #161c1a; }

.chip-row { display: flex; gap: 8px; flex-wrap: wrap; }
.chip-btn {
  flex: 1; min-width: 56px; height: 42px; padding: 0 10px; border-radius: var(--r-sm);
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  font-family: var(--font-display); font-size: 13px; font-weight: 500;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer;
}
.chip-btn.is-on { background: var(--p-accent); border-color: var(--p-accent); color: var(--p-accent-ink); }

.more-info-btn {
  height: 42px; border-radius: var(--r-md); width: 100%; margin-top: 4px;
  background: transparent; border: 1px solid var(--p-line); color: var(--p-muted);
  font-family: var(--font-display); font-size: 13px; font-weight: 500;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer;
}

.light-sheet-grid { display: grid; grid-template-columns: 96px 1fr; gap: 16px; align-items: stretch; }
.vbar-track {
  position: relative; width: 96px; height: 220px; border-radius: var(--r-md);
  background: var(--p-bg); border: 1px solid var(--p-line-strong); overflow: hidden; touch-action: none;
}
.vbar-fill { position: absolute; bottom: 0; left: 0; right: 0; background: var(--c-warm); transition: height 80ms linear; }
.vbar-val { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 500; text-shadow: 0 1px 6px rgba(0,0,0,0.7); }
.kelvin-wrap { position: relative; height: 32px; display: flex; align-items: center; }
.kelvin-bar { width: 100%; height: 12px; border-radius: 6px; background: linear-gradient(90deg, #e58e3c 0%, #f3d2a2 50%, #8fb8d6 100%); }
.kelvin-in { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: pointer; }
.swatch-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; }
.swatch { height: 38px; border-radius: var(--r-sm); border: 1px solid rgba(255,255,255,0.18); cursor: pointer; }

.blinds-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.vblind { display: flex; flex-direction: column; gap: 6px; }
.vblind-head { display: flex; justify-content: space-between; font-size: 13px; font-weight: 500; }
.vblind-frame { position: relative; height: 190px; border-radius: var(--r-md); overflow: hidden; border: 1px solid var(--p-line-strong); touch-action: none; }
.vblind-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #3b6b8c 0%, #7ea7c4 60%, #d9c8a9 100%); opacity: 0.6; }
.vblind-curtain { position: absolute; top: 0; left: 0; right: 0; background: #1c2220; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px; transition: height 60ms linear; }
.vblind-bar { width: 32px; height: 3px; border-radius: 2px; background: var(--p-muted); }

.hum-banner {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 12px; border-radius: var(--r-md);
  background: var(--p-surface-2); border: 1px solid var(--p-line);
  font-size: 13px; color: var(--p-muted);
}
.hum-banner-val { margin-left: auto; color: var(--c-sky); font-weight: 500; font-size: 14px; }

.np-card { padding: 14px; display: flex; flex-direction: column; gap: 12px; }
.np-top { display: flex; align-items: center; gap: 12px; }
.np-art {
  width: 56px; height: 56px; border-radius: var(--r-md); object-fit: cover; flex-shrink: 0;
  border: 1px solid var(--p-line);
}
.np-art-empty {
  background: var(--p-surface-2); display: flex; align-items: center; justify-content: center;
}
.np-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.np-badge { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: var(--p-accent); }
.np-track { font-size: 16px; font-weight: 500; letter-spacing: -0.015em; }
.np-artist { font-size: 13px; color: var(--p-muted); }
.np-controls { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.np-sm-btn {
  width: 40px; height: 40px; border-radius: var(--r-sm);
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-muted);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.np-sm-btn.is-on { color: var(--p-accent); border-color: rgba(159, 199, 184, 0.4); }
.np-play-btn {
  flex: 1; max-width: 120px; height: 44px; border-radius: var(--r-md);
  background: var(--p-accent); border: 1px solid var(--p-accent); color: var(--p-accent-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.np-vol-row { display: flex; align-items: center; gap: 10px; }
.np-vol-num { font-size: 12px; color: var(--p-muted); min-width: 34px; text-align: right; }

.spk-tile { padding: 12px; display: flex; flex-direction: column; gap: 5px; min-height: 84px; }
.spk-tile.is-focused { border-color: var(--p-line-strong); background: var(--p-surface-2); }

.pl-card { display: flex; align-items: center; gap: 12px; padding: 10px 12px; width: 100%; }
.pl-art { width: 44px; height: 44px; border-radius: var(--r-sm); object-fit: cover; flex-shrink: 0; border: 1px solid var(--p-line); }
.pl-art-empty { background: var(--p-surface-2); display: flex; align-items: center; justify-content: center; }
.pl-meta { flex: 1; min-width: 0; }
.pl-name { font-size: 14px; font-weight: 500; }
.pl-sub { font-size: 12px; color: var(--p-muted); margin-top: 2px; }
.empty-pl { padding: 14px; font-size: 13px; color: var(--p-muted); line-height: 1.45; }

.dial-row { display: flex; align-items: center; justify-content: center; gap: 24px; padding: 8px 0; }
.dial-btn { width: 56px; height: 56px; border-radius: var(--r-md); background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.dial-val { font-size: 48px; font-weight: 500; letter-spacing: -0.04em; min-width: 120px; text-align: center; }

.dpad { display: grid; grid-template-columns: repeat(3, 58px); grid-template-rows: repeat(3, 58px); gap: 8px; justify-content: center; margin: 8px 0; }
.dpad-k { width: 58px; height: 58px; border-radius: var(--r-md); background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink); font-weight: 500; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.dpad-ok { background: var(--p-accent); border-color: var(--p-accent); color: var(--p-accent-ink); }

.acc-wrap {
  width: 100%;
  border-radius: var(--r-md);
  overflow: hidden;
  border: 1px solid var(--p-line);
  background: #0a0c0b;
}
.cam-frame {
  position: relative;
  width: 100%;
  padding-top: 56.25%;
  flex-shrink: 0;
  border-radius: var(--r-md);
  overflow: hidden;
  background: #0a0c0b;
  border: 1px solid var(--p-line);
}
.cam-frame > * {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
}
.cam-img { width: 100%; height: 100%; object-fit: contain; display: block; background: #0a0c0b; }
.cam-empty { font-size: 13px; color: var(--p-muted); }

.frigate-strip {
  display: flex; gap: 10px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: none;
}
.frigate-strip::-webkit-scrollbar { display: none; }
.frigate-ev {
  width: 132px; flex-shrink: 0; padding: 6px; border-radius: var(--r-md);
  background: var(--p-surface-2); border: 1px solid var(--p-line);
  color: var(--p-ink); font-family: var(--font-display); text-align: left;
  display: flex; flex-direction: column; gap: 4px; cursor: pointer;
}
.frigate-ev.is-sel { border-color: var(--p-accent); background: rgba(159, 199, 184, 0.14); }
.frigate-thumb-wrap {
  width: 100%; aspect-ratio: 16 / 9; border-radius: 6px; overflow: hidden;
  background: var(--p-bg);
}
.frigate-thumb { width: 100%; height: 100%; object-fit: cover; display: block; }
.frigate-time { font-size: 11.5px; font-weight: 500; color: var(--p-ink); }
.frigate-meta { font-size: 10.5px; color: var(--p-muted); }

@media (prefers-reduced-motion: reduce) {
  .tile.gleam::after, .led, .colon, .heat-flame svg, .eq-bars i,
  .wx-drop, .wx-bolt, .wx-flake, .wx-cloud, .wx-sun, .wx-star, .wx-gust { animation: none !important; }
  .tile, .sheet-panel { transition: none !important; animation: none !important; }
}
`;

class PhoneTasteCard extends HTMLElement {
  setConfig(config) { this._config = config || {}; }
  connectedCallback() {
    ensureFonts();
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      style.textContent = STYLES;
      this._mount = document.createElement("div");
      if (!document.getElementById("pt-glow-prop")) {
        const gs = document.createElement("style");
        gs.id = "pt-glow-prop";
        gs.textContent = '@property --glow-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }';
        document.head.appendChild(gs);
      }
      this.shadowRoot.append(style, this._mount);
      this._root = createRoot(this._mount);
    }
    this._render();
  }
  set hass(hass) {
    this._hass = hass;
    this._render();
  }
  _openMoreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", {
      bubbles: true,
      composed: true,
      detail: { entityId },
    }));
  }
  _toggleMenu() {
    this.dispatchEvent(new CustomEvent("hass-toggle-menu", {
      bubbles: true,
      composed: true,
    }));
  }
  _render() {
    if (this._root && this._hass) {
      this._root.render(h(PhoneTasteApp, {
        hass: this._hass,
        onMoreInfo: (id) => this._openMoreInfo(id),
        onToggleMenu: () => this._toggleMenu(),
      }));
    }
  }
  disconnectedCallback() {
    if (this._root) { this._root.unmount(); this._root = null; }
  }
  getCardSize() { return 10; }
}

if (!customElements.get("phone-taste-card")) {
  customElements.define("phone-taste-card", PhoneTasteCard);
}
window.customCards = window.customCards || [];
window.customCards.push({
  type: "phone-taste-card",
  name: "Phone Taste Dashboard (React)",
  description: "tasteskill 2.5.1 Android mobile React dashboard with living-hardware animations and universal long-press sheets",
});
