import React, { useState, useEffect, useRef } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const h = React.createElement;

const FONT_ID = "wt-taste-fonts";
const ensureFonts = () => {
  if (typeof document === "undefined" || document.getElementById(FONT_ID)) return;
  const link = document.createElement("link");
  link.id = FONT_ID;
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?family=Geist:wght@400..600&family=Geist+Mono:wght@400..500&display=swap";
  document.head.appendChild(link);
};

const haptic = (ms = 12) => {
  try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {}
};

const ICONS = {
  home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
  rooms: "M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z",
  media: "M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z",
  camera: "M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z",
  bulb: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z",
  bed: "M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z",
  sofa: "M20 9V6c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v3c-1.1 0-2 .9-2 2v5c0 1.1.9 2 2 2v1h2v-1h12v1h2v-1c1.1 0 2-.9 2-2v-5c0-1.1-.9-2-2-2zm-14-3h12v3h-2v2H8V9H6V6z",
  kitchen: "M18 2.01L6 2c-1.1 0-2 .89-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.11-.9-1.99-2-1.99zM18 20H6v-9.02h12V20zm0-11H6V4h12v5zM8 5h2v3H8zm0 7h2v5H8z",
  bath: "M7 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm13 5V6a4 4 0 0 0-7.46-2H11a2 2 0 0 0-2 2v6H2v2h1v4a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-4h1v-2h-2z",
  stairs: "M15 5v4h-4v4H7v4H3v2h6v-4h4v-4h4V7h4V5h-6z",
  star: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6L12 2z",
  shed: "M12 3L2 12h3v8h14v-8h3L12 3zm0 13a2 2 0 1 1 0-4 2 2 0 0 1 0 4z",
  blinds: "M20 19V3H4v16H2v2h20v-2h-2zM6 5h12v2H6V5zm0 4h12v2H6V9zm0 4h12v2H6v-2zm0 4h12v2H6v-2z",
  blindsOpen: "M20 19V3H4v16H2v2h20v-2h-2zM6 5h12v2H6V5zm0 4h12v10H6V9z",
  tv: "M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z",
  lock: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",
  unlock: "M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z",
  flame: "M13.5 2s.5 2.5-1.5 4.5S9 10 9 13a3 3 0 0 0 6 0c0-1.5-.8-2.8-1.5-3.8 2.2 1 4.5 3.2 4.5 6.3a6 6 0 1 1-12 0C6 10.5 11.5 6.5 13.5 2z",
  drop: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z",
  wind: "M14.5 17c0 1.65-1.35 3-3 3s-3-1.35-3-3h2c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1H2v-2h9.5c1.65 0 3 1.35 3 3zM19 6.5C19 4.57 17.43 3 15.5 3S12 4.57 12 6.5h2c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S16.33 8 15.5 8H2v2h13.5c1.93 0 3.5-1.57 3.5-3.5zm-.5 4.5H2v2h16.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5v2c1.93 0 3.5-1.57 3.5-3.5S20.43 11 18.5 11z",
  sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5h-1v3h2V2h-1zm0 17h-1v3h2v-3h-1zM2 11v2h3v-2H2zm17 0v2h3v-2h-3zM4.93 3.51L3.51 4.93l2.12 2.12 1.42-1.42-2.12-2.12zm14.14 14.14l-1.42 1.42 2.12 2.12 1.42-1.42-2.12-2.12zM19.07 3.51l-2.12 2.12 1.42 1.42 2.12-2.12-1.42-1.42zM7.05 17.65l-2.12 2.12 1.42 1.42 2.12-2.12-1.42-1.42z",
  moon: "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z",
  climate: "M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0zM12 4a1 1 0 0 1 1 1v3h-2V5a1 1 0 0 1 1-1z",
  leaf: "M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z",
  plane: "M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",
  power: "M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.05.88-3.89 2.29-5.18L5.88 5.4A8.96 8.96 0 0 0 3 12a9 9 0 0 0 18 0c0-2.74-1.23-5.18-3.17-6.83z",
  minus: "M5 11h14v2H5z",
  plus: "M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z",
  close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  info: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",
  search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
  snowflake: "M22 11h-4.17l3.24-3.24-1.41-1.42L15 11h-2V9l4.66-4.66-1.42-1.41L13 6.17V2h-2v4.17L7.76 2.93 6.34 4.34 11 9v2H9L4.34 6.34 2.93 7.76 6.17 11H2v2h4.17l-3.24 3.24 1.41 1.42L9 13h2v2l-4.66 4.66 1.42 1.41L11 17.83V22h2v-4.17l3.24 3.24 1.42-1.41L13 15v-2h2l4.66 4.66 1.41-1.42L17.83 13H22v-2z",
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
  menu: "M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z",
  speaker: "M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 16c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z",
  shuffle: "M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z",
  repeat: "M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z",
  refresh: "M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
  micOn: "M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 14.2 14.47 16 12 16s-4.52-1.8-4.93-4.15a.998.998 0 0 0-.98-.85c-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V21h2v-3.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z",
  micOff: "M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.09.9-3.28zm-4.02.17c0-.06.02-.11.02-.17V5c0-1.66-1.34-3-3-3S9 3.34 9 5v.18l5.98 5.99zM4.27 3L3 4.27l6.01 6.01V11c0 1.66 1.33 3 2.99 3 .22 0 .44-.03.65-.08l1.66 1.66c-.71.33-1.5.52-2.31.52-2.76 0-5.3-2.1-5.3-5.1H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c.91-.13 1.77-.45 2.54-.9L19.73 21 21 19.73 4.27 3z",
  warn: "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",
  radar: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
};

const SvgIcon = ({ d, size = 18, color = "currentColor", style }) =>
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
    if (firedRef.current) { e.preventDefault(); e.stopPropagation(); firedRef.current = false; return; }
    if (movedRef.current) return;
    if (onShortClick) { haptic(8); onShortClick(e); }
  };

  return {
    onPointerDown, onPointerMove,
    onPointerUp: cancel, onPointerLeave: cancel, onPointerCancel: cancel,
    onContextMenu: (e) => e.preventDefault(), onClick,
  };
};

const SafeSlider = ({ value, variant = "warm", onPreview, onCommit, label }) => {
  const wrapRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const stRef = useRef({ mode: "idle", pointerId: null, sx: 0, sy: 0, last: value });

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
    ref: wrapRef, "data-stop-lp": "true",
    role: "slider", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": value,
    className: `p-slider ${dragging ? "is-drag" : ""}`,
    onPointerDown: (e) => {
      if (!e.isPrimary) return;
      stRef.current = { mode: "pending", pointerId: e.pointerId, sx: e.clientX, sy: e.clientY, last: value };
    },
    onPointerMove: (e) => {
      const s = stRef.current;
      if (s.pointerId !== e.pointerId) return;
      const dx = e.clientX - s.sx, dy = e.clientY - s.sy;
      if (s.mode === "pending") {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx) * 0.8) { abort(); return; }
        if (Math.abs(dx) >= 8 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          s.mode = "dragging"; setDragging(true);
          try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
          const n = pctFromX(e.clientX); s.last = n; onPreview && onPreview(n);
        }
      } else if (s.mode === "dragging") {
        if (Math.abs(dy) > 56) { try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (_) {} abort(); return; }
        const n = pctFromX(e.clientX); s.last = n; onPreview && onPreview(n);
      }
    },
    onPointerUp: (e) => {
      const s = stRef.current;
      if (s.pointerId !== e.pointerId) return;
      const was = s.mode === "dragging";
      const val = pctFromX(e.clientX);
      const dist = Math.hypot(e.clientX - s.sx, e.clientY - s.sy);
      s.mode = "idle"; s.pointerId = null; setDragging(false);
      if (was || dist < 8) { haptic(10); onCommit && onCommit(val); }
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

/* ---------------- SHEETS (IDENTICAL TO PHONE-TASTE) ---------------- */

const Sheet = ({ title, subtitle, entityId, onMoreInfo, onClose, children }) => {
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
        type: "button", className: "more-info-btn",
        onClick: () => { onClose(); onMoreInfo(entityId); },
      }, h(SvgIcon, { d: ICONS.info, size: 16, color: "var(--p-accent)" }), h("span", null, "Open Home Assistant more info"))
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

  return h(Sheet, {
    title: title || st?.attributes?.friendly_name || entityId,
    subtitle: isOn ? `${hasBright ? `${shownPct}%` : "On"}${hasColorTemp && st?.attributes?.color_temp_kelvin ? ` · ${shownK}K` : ""}` : "Off",
    entityId, onMoreInfo, onClose,
  },
    h("div", { className: hasBright ? "light-sheet-grid" : "sheet-col" },
      hasBright && h("div", {
        ref: barRef, className: "vbar-track",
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
          type: "button", className: `action-btn ${isOn ? "btn-primary" : ""}`,
          onClick: () => isOn ? hass.callService("light", "turn_off", { entity_id: entityId }) : hass.callService("light", "turn_on", { entity_id: entityId, ...(defaultCt ? { color_temp_kelvin: defaultCt } : {}) }),
        }, h(SvgIcon, { d: ICONS.power, size: 18 }), h("span", null, isOn ? "Turn off" : "Turn on")),
        hasBright && h("div", { className: "chip-row" },
          [10, 25, 50, 100].map((p) =>
            h("button", { key: p, type: "button", className: `chip-btn mono ${isOn && Math.abs(shownPct - p) <= 6 ? "is-on" : ""}`, onClick: () => commitPct(p) }, `${p}%`)
          )
        ),
        hasColorTemp && h("div", { className: "sheet-group" },
          h("div", { className: "lbl-sm" }, "Colour temperature · ", h("span", { className: "mono" }, `${shownK}K`)),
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
      h("div", { className: "vblind-curtain", style: { height: `${Math.max(8, 100 - pos)}%` } }, h("div", { className: "vblind-bar" }))
    )
  );
};

const BlindsSheet = ({ hass, entityId = "cover.living_room_blinds", onMoreInfo, onClose }) => {
  const send = (service, data = {}) => hass.callService("cover", service, { entity_id: entityId, ...data });
  return h(Sheet, { title: "Living room blinds", subtitle: "Drag left or right blind directly", entityId, onMoreInfo, onClose },
    h("div", { className: "blinds-pair" },
      h(VisualBlind, { hass, entityId: "cover.living_room_blind_left_cover", label: "Left" }),
      h(VisualBlind, { hass, entityId: "cover.living_room_blind_right_cover", label: "Right" })
    ),
    h("div", { className: "chip-row" },
      h("button", { type: "button", className: "action-btn btn-primary", onClick: () => send("open_cover") }, "Open"),
      h("button", { type: "button", className: "action-btn", onClick: () => send("stop_cover") }, "Stop"),
      h("button", { type: "button", className: "action-btn", onClick: () => send("close_cover") }, "Close")
    ),
    h("div", { className: "chip-row" },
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
    haptic(10);
    const next = Math.min(30, Math.max(5, Math.round((Number(shown) + d) * 2) / 2));
    setOpt(next); setTimeout(() => setOpt(null), 900);
    hass.callService("climate", "set_temperature", { entity_id: entityId, temperature: next });
  };
  const humStr = hum != null && !isNaN(Number(hum)) ? `${Math.round(Number(hum))}%` : null;

  return h(Sheet, {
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
      h("button", { type: "button", className: "dial-btn", onClick: () => step(-0.5) }, h(SvgIcon, { d: ICONS.minus, size: 22 })),
      h("div", { className: "dial-val mono" }, shown != null ? `${Number(shown).toFixed(1)}°` : "--°"),
      h("button", { type: "button", className: "dial-btn", onClick: () => step(0.5) }, h(SvgIcon, { d: ICONS.plus, size: 22 }))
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

const MediaSheet = ({ hass, entityId, title, onMoreInfo, onClose }) => {
  const st = hass?.states?.[entityId];
  const playing = st?.state === "playing";
  const vol = st?.attributes?.volume_level != null ? Math.round(st.attributes.volume_level * 100) : 0;
  const muted = st?.attributes?.is_volume_muted;
  const [dragVol, setDragVol] = useState(null);
  const shownVol = dragVol !== null ? dragVol : vol;
  const track = st?.attributes?.media_title || st?.state || "Idle";

  return h(Sheet, { title: title || st?.attributes?.friendly_name || entityId, subtitle: track, entityId, onMoreInfo, onClose },
    h("div", { className: "chip-row" },
      h("button", { type: "button", className: "chip-btn", onClick: () => hass.callService("media_player", "media_previous_track", { entity_id: entityId }) }, h(SvgIcon, { d: ICONS.prev, size: 20 })),
      h("button", { type: "button", className: "action-btn btn-primary", onClick: () => hass.callService("media_player", "media_play_pause", { entity_id: entityId }) }, h(SvgIcon, { d: playing ? ICONS.pause : ICONS.play, size: 20 })),
      h("button", { type: "button", className: "chip-btn", onClick: () => hass.callService("media_player", "media_next_track", { entity_id: entityId }) }, h(SvgIcon, { d: ICONS.next, size: 20 }))
    ),
    h("div", { className: "sheet-group" },
      h("div", { className: "lbl-sm" }, "Volume · ", h("span", { className: "mono" }, muted ? "Muted" : `${shownVol}%`)),
      h(SafeSlider, {
        value: shownVol, variant: "sage", label: "Volume",
        onPreview: setDragVol,
        onCommit: (v) => { setDragVol(v); setTimeout(() => setDragVol(null), 600); hass.callService("media_player", "volume_set", { entity_id: entityId, volume_level: v / 100 }); },
      })
    )
  );
};

const PlaylistSheet = ({ hass, playlist, targetId, targetName, onClose }) => {
  const play = (opts) => {
    haptic(12);
    hass.callService("music_assistant", "play_media", {
      entity_id: targetId, media_id: playlist.uri, media_type: "playlist", ...opts,
    });
    onClose();
  };
  return h(Sheet, { title: playlist.name, subtitle: `Target · ${targetName}`, onClose },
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

const TvSheet = ({ hass, onMoreInfo, onClose }) => {
  const st = hass?.states?.["remote.shield"];
  const isOn = st?.state === "on";
  const send = (cmd) => { haptic(10); hass.callService("remote", "send_command", { entity_id: "remote.shield", command: cmd }); };

  return h(Sheet, { title: "Living room TV · Shield", subtitle: isOn ? "Active" : "Standby", entityId: "remote.shield", onMoreInfo, onClose },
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
    h("div", { className: "chip-row" },
      h("button", { type: "button", className: "chip-btn", onClick: () => send("VOLUME_DOWN") }, h(SvgIcon, { d: ICONS.volDown, size: 16 }), "Vol −"),
      h("button", { type: "button", className: "chip-btn", onClick: () => send("VOLUME_MUTE") }, h(SvgIcon, { d: ICONS.mute, size: 16 }), "Mute"),
      h("button", { type: "button", className: "chip-btn", onClick: () => send("VOLUME_UP") }, h(SvgIcon, { d: ICONS.volUp, size: 16 }), "Vol +")
    )
  );
};

const GenericSheet = ({ hass, entityId, title, onMoreInfo, onClose }) => {
  const st = hass?.states?.[entityId];
  const domain = entityId.split(".")[0];
  const isOn = st?.state === "on";
  const canToggle = ["switch", "input_boolean", "light"].includes(domain);

  return h(Sheet, {
    title: title || st?.attributes?.friendly_name || entityId,
    subtitle: `${st?.state || "unknown"}${st?.attributes?.unit_of_measurement ? ` ${st.attributes.unit_of_measurement}` : ""}`,
    entityId, onMoreInfo, onClose,
  },
    canToggle && h("button", {
      type: "button", className: `action-btn ${isOn ? "btn-primary" : ""}`,
      onClick: () => hass.callService(domain, "toggle", { entity_id: entityId }),
    }, h(SvgIcon, { d: ICONS.power, size: 18 }), h("span", null, isOn ? "Turn off" : "Turn on"))
  );
};

/* ---------------- SVG WEATHER CHARTS & 9-TAB PANEL ---------------- */

const fmtHour = (iso) => {
  try {
    const d = new Date(iso);
    return `${String(d.getHours()).padStart(2, "0")}:00`;
  } catch (_) { return ""; }
};

const bearingToDir = (deg) => {
  if (deg == null || isNaN(deg)) return "--";
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(((deg % 360) / 45)) % 8];
};

const getMoonInfo = (date = new Date()) => {
  const synodic = 29.53058867;
  const knownNew = Date.UTC(2000, 0, 6, 18, 14, 0);
  const days = (date.getTime() - knownNew) / 86400000;
  const phase = ((days % synodic) + synodic) % synodic;
  const frac = phase / synodic;
  const illum = Math.round(((1 - Math.cos(2 * Math.PI * frac)) / 2) * 100);
  const name =
    frac < 0.03 || frac > 0.97 ? "New Moon"
      : frac < 0.22 ? "Waxing Crescent"
      : frac < 0.28 ? "First Quarter"
      : frac < 0.47 ? "Waxing Gibbous"
      : frac < 0.53 ? "Full Moon"
      : frac < 0.72 ? "Waning Gibbous"
      : frac < 0.78 ? "Last Quarter"
      : "Waning Crescent";
  const daysToFull = frac <= 0.5 ? (0.5 - frac) * synodic : (1.5 - frac) * synodic;
  return { name, illum, age: phase.toFixed(1), daysToFull: Math.round(daysToFull), frac };
};

const MiniChart = ({ items, getVal, getVal2, color1 = "#9fc7b8", color2 = "#e5a454", unit = "", mode = "line", label1, label2, fixedMin, fixedMax }) => {
  if (!items.length) return h("div", { className: "wx-empty" }, "No hourly forecast data available.");
  const W = 380, H = 150, PL = 28, PR = 10, PT = 14, PB = 24;
  const vals1 = items.map((x) => Number(getVal(x) || 0));
  const vals2 = getVal2 ? items.map((x) => Number(getVal2(x) || 0)) : [];
  const allV = [...vals1, ...vals2];
  const minV = fixedMin !== undefined ? fixedMin : (mode === "bar" ? 0 : Math.floor(Math.min(...allV)));
  const maxV = fixedMax !== undefined ? fixedMax : Math.max(minV + 1, Math.ceil(Math.max(...allV)));
  const xAt = (i) => PL + (i / Math.max(1, items.length - 1)) * (W - PL - PR);
  const yAt = (v) => PT + (1 - (v - minV) / (maxV - minV)) * (H - PT - PB);

  const path1 = vals1.map((v, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(" ");
  const area1 = `${path1} L${xAt(vals1.length - 1).toFixed(1)},${(H - PB).toFixed(1)} L${xAt(0).toFixed(1)},${(H - PB).toFixed(1)} Z`;
  const path2 = vals2.length ? vals2.map((v, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(" ") : "";

  const barW = Math.max(4, ((W - PL - PR) / items.length) * 0.62);

  return h("div", { className: "chart-wrap" },
    h("svg", { viewBox: `0 0 ${W} ${H}`, className: "chart-svg" },
      [0, 0.5, 1].map((t) => {
        const y = PT + t * (H - PT - PB);
        const lbl = Math.round(maxV - t * (maxV - minV));
        return h("g", { key: t },
          h("line", { x1: PL, x2: W - PR, y1: y, y2: y, stroke: "var(--p-line)", strokeWidth: 1 }),
          h("text", { x: PL - 5, y: y + 3, textAnchor: "end", fill: "var(--p-muted)", fontSize: 9, className: "mono" }, `${lbl}`)
        );
      }),
      mode === "bar"
        ? vals1.map((v, i) => {
            const x = xAt(i) - barW / 2;
            const y = yAt(v);
            const bh = Math.max(1, H - PB - y);
            return h("rect", { key: i, x, y, width: barW, height: bh, rx: 2, fill: color1, opacity: 0.85 });
          })
        : h("g", null,
            h("path", { d: area1, fill: color1, opacity: 0.16 }),
            h("path", { d: path1, fill: "none", stroke: color1, strokeWidth: 2.2, strokeLinejoin: "round" })
          ),
      path2 && h("path", { d: path2, fill: "none", stroke: color2, strokeWidth: 1.8, strokeDasharray: "4 3" }),
      items.map((it, i) =>
        (i % 4 === 0 || i === items.length - 1) &&
          h("text", { key: i, x: xAt(i), y: H - 6, textAnchor: "middle", fill: "var(--p-muted)", fontSize: 9, className: "mono" }, fmtHour(it.datetime).slice(0, 2) + "h")
      )
    ),
    (label1 || label2) && h("div", { className: "chart-legend" },
      label1 && h("span", { className: "leg-item" }, h("i", { style: { background: color1 } }), `${label1}${unit ? ` (${unit})` : ""}`),
      label2 && h("span", { className: "leg-item" }, h("i", { style: { background: color2 } }), label2)
    )
  );
};

const WEATHER_TABS = [
  { id: "forecast", label: "Forecast" },
  { id: "rainfall", label: "Rainfall" },
  { id: "uv", label: "UV" },
  { id: "wind", label: "Wind" },
  { id: "radar", label: "Radar" },
  { id: "lunar", label: "Lunar" },
  { id: "warning", label: "Warning" },
  { id: "earthquake", label: "Quake" },
  { id: "volcano", label: "Volcano" },
];

const DayForecastSheet = ({ day, onClose }) => {
  const dt = day.datetime ? new Date(day.datetime) : null;
  const title = dt ? dt.toLocaleDateString([], { weekday: "long", day: "numeric", month: "short" }) : "Day forecast";
  const condRaw = (day.condition || "unknown").replace(/-/g, " ");
  const cond = condRaw.charAt(0).toUpperCase() + condRaw.slice(1);
  return h(Sheet, { title, subtitle: cond, onClose },
    h("div", { className: "grid-2" },
      h("div", { className: "wx-stat-box" },
        h("div", { className: "tile-sub" }, "High / Low"),
        h("div", { className: "stat-val mono" }, `${day.temperature != null ? Number(day.temperature).toFixed(1) + "°" : "--"} / ${day.templow != null ? Number(day.templow).toFixed(1) + "°" : "--"}`)
      ),
      h("div", { className: "wx-stat-box" },
        h("div", { className: "tile-sub" }, "Feels like"),
        h("div", { className: "stat-val mono" }, day.apparent_temperature != null ? `${Number(day.apparent_temperature).toFixed(1)}°` : "--")
      ),
      h("div", { className: "wx-stat-box" },
        h("div", { className: "tile-sub" }, "Rain chance"),
        h("div", { className: "stat-val mono", style: { color: "var(--c-sky)" } }, `${day.precipitation_probability ?? 0}%`),
        day.precipitation != null && h("div", { className: "tile-sub mono" }, `${Number(day.precipitation).toFixed(1)} mm`)
      ),
      h("div", { className: "wx-stat-box" },
        h("div", { className: "tile-sub" }, "Wind / Gusts"),
        h("div", { className: "stat-val mono" }, `${day.wind_speed != null ? Math.round(day.wind_speed) : "--"} / ${day.wind_gust_speed != null ? Math.round(day.wind_gust_speed) : "--"} km/h`),
        h("div", { className: "tile-sub mono" }, `Dir ${bearingToDir(day.wind_bearing)}`)
      ),
      h("div", { className: "wx-stat-box" },
        h("div", { className: "tile-sub" }, "Humidity"),
        h("div", { className: "stat-val mono" }, day.humidity != null ? `${Math.round(day.humidity)}%` : "--")
      ),
      h("div", { className: "wx-stat-box" },
        h("div", { className: "tile-sub" }, "Cloud / UV"),
        h("div", { className: "stat-val mono" }, `${day.cloud_coverage != null ? Math.round(day.cloud_coverage) + "%" : "--"} · UV ${day.uv_index ?? 0}`)
      )
    )
  );
};

const SnowOverlay = ({ active }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const w = () => canvas.offsetWidth || 1280;
    const ht = () => canvas.offsetHeight || 800;
    const flakes = Array.from({ length: 42 }, () => ({
      x: Math.random() * w(),
      y: Math.random() * ht(),
      r: 1.2 + Math.random() * 2.6,
      vy: 0.9 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.7,
      phase: Math.random() * Math.PI * 2,
      op: 0.35 + Math.random() * 0.55,
    }));

    let lastTs = 0;
    const tick = (ts) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden || ts - lastTs < 42) return;
      lastTs = ts;
      const width = w();
      const height = ht();
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.phase += 0.03;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.65;
        if (f.y > height + 6) { f.y = -6; f.x = Math.random() * width; }
        if (f.x < -6) f.x = width + 6;
        if (f.x > width + 6) f.x = -6;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${f.op})`;
        ctx.fill();
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  if (!active) return null;
  return h("canvas", { ref: canvasRef, className: "snow-canvas", "aria-hidden": "true" });
};

const getWxKind = (raw) => {
  const c = (raw || "cloudy").toLowerCase();
  if (c.includes("snow")) return "snow";
  if (c.includes("lightning")) return "storm";
  if (c.includes("rain") || c.includes("pour") || c.includes("hail")) return "rain";
  if (c === "sunny") return "sun";
  if (c === "clear-night") return "night";
  if (c.includes("wind")) return "wind";
  if (c.includes("partly")) return "partly";
  return "cloud";
};

const WxFx = ({ kind }) =>
  h("div", { className: "wx-fx", "aria-hidden": "true" },
    (kind === "rain" || kind === "storm") && [0, 1, 2, 3, 4].map((i) => h("span", { key: i, className: "wx-drop", style: { "--i": i } })),
    kind === "storm" && h("span", { className: "wx-bolt" }),
    kind === "snow" && [0, 1, 2, 3, 4, 5].map((i) => h("span", { key: i, className: "wx-flake", style: { "--i": i } })),
    (kind === "cloud" || kind === "partly") && [0, 1].map((i) => h("span", { key: i, className: "wx-cloud", style: { "--i": i } })),
    (kind === "sun" || kind === "partly") && h("span", { className: "wx-sun" }),
    kind === "night" && [0, 1, 2, 3].map((i) => h("span", { key: i, className: "wx-star", style: { "--i": i } })),
    kind === "wind" && [0, 1, 2].map((i) => h("span", { key: i, className: "wx-gust", style: { "--i": i } }))
  );

const WeatherHub = ({ hass, onOpenSheet }) => {
  const [wTab, setWTab] = useState("forecast");
  const [daily, setDaily] = useState([]);
  const wx = hass?.states?.["weather.home_2"];
  const wa = wx?.attributes || {};
  const hourly = hass?.states?.["sensor.google_weather_hourly_forecasts_full_hourly_forecast"]?.attributes?.forecasts || [];
  const slice18 = hourly.slice(0, 18);

  useEffect(() => {
    let cancelled = false;
    const loadDaily = async () => {
      if (!hass?.callWS) return;
      try {
        const res = await hass.callWS({
          type: "call_service",
          domain: "weather",
          service: "get_forecasts",
          service_data: { type: "daily" },
          target: { entity_id: "weather.home_2" },
          return_response: true,
        });
        const list = res?.response?.["weather.home_2"]?.forecast || res?.["weather.home_2"]?.forecast || [];
        if (!cancelled && Array.isArray(list)) setDaily(list);
      } catch (_) {}
    };
    loadDaily();
    const id = setInterval(loadDaily, 1800000);
    return () => { cancelled = true; clearInterval(id); };
  }, []);

  const condRaw = (wx?.state || "cloudy").toLowerCase();
  const cond = condRaw.replace(/-/g, " ");
  const condCap = cond.charAt(0).toUpperCase() + cond.slice(1);
  const wxKind = getWxKind(condRaw);

  const high24 = hass?.states?.["sensor.home_max_temperature_24h"]?.state;
  const low24 = hass?.states?.["sensor.home_min_temperature_24h"]?.state;

  const peakRain = slice18.reduce((m, x) => ((x.precipitation_probability || 0) > (m.precipitation_probability || 0) ? x : m), slice18[0] || {});
  const peakUv = slice18.reduce((m, x) => ((x.uv_index || 0) > (m.uv_index || 0) ? x : m), slice18[0] || {});
  const peakWind = slice18.reduce((m, x) => ((x.wind_speed || 0) > (m.wind_speed || 0) ? x : m), slice18[0] || {});
  const moon = getMoonInfo();

  const warnText = hass?.states?.["sensor.home_metservice_weather_warnings"]?.attributes?.warnings || "No active weather warnings.";
  const volcanoText = hass?.states?.["sensor.volcano_taupo"]?.attributes?.activity || "No active volcanic warnings.";
  const quakeEnt = Object.values(hass?.states || {}).find((s) => s.entity_id.startsWith("geo_location."));

  const daily10 = daily.slice(0, 10);
  const dailyMin = daily10.length ? Math.min(...daily10.map((d) => Number(d.templow ?? d.temperature ?? 0))) : 0;
  const dailyMax = daily10.length ? Math.max(...daily10.map((d) => Number(d.temperature ?? 20))) : 20;
  const dailySpan = Math.max(1, dailyMax - dailyMin);

  return h("section", { className: "tile wx-hub" },
    h("div", { className: "wx-tabs", role: "tablist", "aria-label": "Weather views" },
      WEATHER_TABS.map((t) =>
        h("button", {
          key: t.id, type: "button",
          className: `wx-tab ${wTab === t.id ? "is-sel" : ""}`,
          onClick: () => { haptic(6); setWTab(t.id); },
        }, t.label)
      )
    ),

    h("div", { className: "wx-body" },
      wTab === "forecast" && h("div", { className: "wx-pane wx-forecast-pane" },
        h("div", { className: `wx-hero-box wx-tint-${wxKind}` },
          h(WxFx, { kind: wxKind }),
          h("div", { className: "wx-hero-row wx-z" },
            h("div", null,
              h("div", { className: "wx-big mono" }, wa.temperature != null ? `${Number(wa.temperature).toFixed(1)}°` : "--°"),
              h("div", { className: "wx-sub" }, `${condCap} · Feels ${wa.apparent_temperature != null ? Number(wa.apparent_temperature).toFixed(1) + "°" : "--"}`)
            ),
            h("div", { className: "wx-pills-col" },
              h("div", { className: "wx-mini-stat mono" }, `H ${high24 || "--"}° · L ${low24 || "--"}°`),
              h("div", { className: "wx-mini-stat mono" }, `Hum ${wa.humidity ?? "--"}% · ${wa.pressure ? Math.round(wa.pressure) + " hPa" : "--"}`)
            )
          )
        ),

        h("div", { className: "wx-sub-lbl" }, "Hourly"),
        h("div", { className: "wx-hour-scroll" },
          slice18.slice(0, 12).map((f, i) =>
            h("div", { key: i, className: "wx-hour-col" },
              h("span", { className: "mono wx-h-t" }, i === 0 ? "Now" : fmtHour(f.datetime).slice(0, 2) + "h"),
              h("span", { className: "mono wx-h-v" }, `${Math.round(f.temperature)}°`),
              h("span", { className: "mono wx-h-p" }, `${f.precipitation_probability || 0}%`)
            )
          )
        ),

        h("div", { className: "wx-sub-lbl" }, "10-Day Forecast · tap a day for details"),
        h("div", { className: "wx-daily-list" },
          daily10.length > 0
            ? daily10.map((d, idx) => {
                const dayName = idx === 0 ? "Today" : new Date(d.datetime).toLocaleDateString([], { weekday: "short" });
                const dayDate = new Date(d.datetime).toLocaleDateString([], { day: "numeric", month: "short" });
                const lo = d.templow != null ? Math.round(d.templow) : Math.round(d.temperature);
                const hi = Math.round(d.temperature);
                const leftPct = Math.max(0, ((Number(d.templow ?? d.temperature) - dailyMin) / dailySpan) * 100);
                const widthPct = Math.max(12, ((Number(d.temperature) - Number(d.templow ?? d.temperature)) / dailySpan) * 100);
                const cShort = (d.condition || "").replace(/-/g, " ");
                const dKind = getWxKind(d.condition);
                return h("button", {
                  key: d.datetime || idx,
                  type: "button",
                  className: `wx-day-row wx-tint-${dKind}`,
                  onClick: () => { haptic(8); onOpenSheet && onOpenSheet({ type: "day", day: d }); },
                },
                  h(WxFx, { kind: dKind }),
                  h("div", { className: "wx-day-left wx-z" },
                    h("span", { className: "wx-day-name" }, dayName),
                    h("span", { className: "wx-day-date mono" }, dayDate)
                  ),
                  h("div", { className: "wx-day-mid wx-z" },
                    h("span", { className: "wx-day-cond trunc" }, cShort.charAt(0).toUpperCase() + cShort.slice(1)),
                    d.precipitation_probability > 0 && h("span", { className: "wx-day-rain mono" }, `${d.precipitation_probability}% rain`)
                  ),
                  h("div", { className: "wx-day-temps wx-z" },
                    h("span", { className: "wx-day-lo mono" }, `${lo}°`),
                    h("div", { className: "wx-day-bar" },
                      h("div", { className: "wx-day-fill", style: { left: `${leftPct}%`, width: `${widthPct}%` } })
                    ),
                    h("span", { className: "wx-day-hi mono" }, `${hi}°`)
                  )
                );
              })
            : h("div", { className: "wx-empty" }, "Loading 10-day forecast…")
        )
      ),

      wTab === "rainfall" && h("div", { className: "wx-pane" },
        h("div", { className: "wx-stat-grid" },
          h("div", { className: "wx-stat-box" },
            h("div", { className: "tile-sub" }, "Peak rain chance"),
            h("div", { className: "stat-val mono", style: { color: "var(--c-sky)" } }, `${peakRain.precipitation_probability ?? 0}%`),
            h("div", { className: "tile-sub mono" }, peakRain.datetime ? `at ${fmtHour(peakRain.datetime)}` : "")
          ),
          h("div", { className: "wx-stat-box" },
            h("div", { className: "tile-sub" }, "Humidity now"),
            h("div", { className: "stat-val mono" }, `${wa.humidity ?? "--"}%`),
            h("div", { className: "tile-sub mono" }, `Cloud ${wa.cloud_coverage != null ? Math.round(wa.cloud_coverage) + "%" : "--"}`)
          )
        ),
        h(MiniChart, { items: slice18, getVal: (x) => x.precipitation_probability || 0, color1: "#8fb8d6", unit: "%", mode: "bar", label1: "Rain probability", fixedMin: 0, fixedMax: 100 })
      ),

      wTab === "uv" && h("div", { className: "wx-pane" },
        h("div", { className: "wx-stat-grid" },
          h("div", { className: "wx-stat-box" },
            h("div", { className: "tile-sub" }, "UV now / Peak"),
            h("div", { className: "stat-val mono", style: { color: "var(--c-warm)" } }, `${wa.uv_index ?? 0} / ${peakUv.uv_index ?? 0}`),
            h("div", { className: "tile-sub mono" }, peakUv.datetime ? `Peak ${fmtHour(peakUv.datetime)}` : "")
          ),
          h("div", { className: "wx-stat-box" },
            h("div", { className: "tile-sub" }, "Cloud cover"),
            h("div", { className: "stat-val mono" }, `${wa.cloud_coverage != null ? Math.round(wa.cloud_coverage) : "--"}%`),
            h("div", { className: "tile-sub mono" }, `Vis ${wa.visibility ?? "--"} km`)
          )
        ),
        h(MiniChart, { items: slice18, getVal: (x) => x.uv_index || 0, color1: "#e5a454", unit: "UV", label1: "UV index" })
      ),

      wTab === "wind" && h("div", { className: "wx-pane" },
        h("div", { className: "wx-stat-grid" },
          h("div", { className: "wx-stat-box" },
            h("div", { className: "tile-sub" }, "Wind now"),
            h("div", { className: "stat-val mono" }, `${wa.wind_speed != null ? Math.round(wa.wind_speed) : "--"} ${wa.wind_speed_unit || "km/h"}`),
            h("div", { className: "tile-sub mono" }, `Dir ${bearingToDir(wa.wind_bearing)} (${wa.wind_bearing ?? "--"}°)`)
          ),
          h("div", { className: "wx-stat-box" },
            h("div", { className: "tile-sub" }, "Peak gust"),
            h("div", { className: "stat-val mono", style: { color: "var(--p-accent)" } }, `${peakWind.wind_gust_speed != null ? Math.round(peakWind.wind_gust_speed) : "--"} km/h`),
            h("div", { className: "tile-sub mono" }, peakWind.datetime ? `at ${fmtHour(peakWind.datetime)}` : "")
          )
        ),
        h(MiniChart, { items: slice18, getVal: (x) => x.wind_speed || 0, getVal2: (x) => x.wind_gust_speed || 0, color1: "#9fc7b8", color2: "#e06c64", unit: "km/h", label1: "Wind", label2: "Gusts" })
      ),

      wTab === "radar" && h("div", { className: "wx-pane wx-radar-pane" },
        h("div", { className: "radar-bar mono" },
          `${wa.temperature ?? "--"}° · Hum ${wa.humidity ?? "--"}% · Wind ${wa.wind_speed ?? "--"} ${wa.wind_speed_unit || "km/h"}`
        ),
        h("iframe", {
          className: "radar-iframe",
          title: "Weather Radar",
          src: "https://embed.windy.com/embed2.html?lat=51.507&lon=-0.128&detailLat=51.507&detailLon=-0.128&width=650&height=420&zoom=8&level=surface&overlay=rain&product=ecmwf&menu=&message=true&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1",
        })
      ),

      wTab === "lunar" && h("div", { className: "wx-pane wx-lunar" },
        h("div", { className: "moon-orb" },
          h(SvgIcon, { d: ICONS.moon, size: 54, color: "var(--c-warm)" })
        ),
        h("div", { className: "wx-big", style: { fontSize: "24px" } }, moon.name),
        h("div", { className: "wx-stat-grid", style: { width: "100%" } },
          h("div", { className: "wx-stat-box" },
            h("div", { className: "tile-sub" }, "Illumination"),
            h("div", { className: "stat-val mono" }, `${moon.illum}%`)
          ),
          h("div", { className: "wx-stat-box" },
            h("div", { className: "tile-sub" }, "Next full moon"),
            h("div", { className: "stat-val mono" }, `${moon.daysToFull}d`)
          )
        )
      ),

      wTab === "warning" && h("div", { className: "wx-pane wx-alert-pane" },
        h(SvgIcon, { d: ICONS.warn, size: 28, color: "var(--c-warm)" }),
        h("div", { className: "tile-name" }, "Weather warnings"),
        h("div", { className: "wx-alert-txt" }, String(warnText))
      ),

      wTab === "earthquake" && h("div", { className: "wx-pane wx-alert-pane" },
        h(SvgIcon, { d: ICONS.radar, size: 28, color: "var(--p-accent)" }),
        h("div", { className: "tile-name" }, "Earthquake feed"),
        h("div", { className: "wx-alert-txt" }, quakeEnt ? `${quakeEnt.attributes?.friendly_name || quakeEnt.entity_id}: ${quakeEnt.state}` : "No recent seismic alerts.")
      ),

      wTab === "volcano" && h("div", { className: "wx-pane wx-alert-pane" },
        h(SvgIcon, { d: ICONS.flame, size: 28, color: "var(--c-coral)" }),
        h("div", { className: "tile-name" }, "Volcano activity"),
        h("div", { className: "wx-alert-txt" }, String(volcanoText))
      )
    )
  );
};

/* ---------------- MUSIC ASSISTANT PANEL ---------------- */

const MA_CONFIG_ENTRY = "01M4R75WM7G2H7FZY3H9NC7HYP";
const MA_GROUP = "media_player.whole_house";
const MA_SPEAKERS = [
  { id: "media_player.living_room_pair_2", name: "Living pair", short: "Living" },
  { id: "media_player.kitchen_display", name: "Kitchen", short: "Kitchen" },
  { id: "media_player.bedroom_3", name: "Bedroom", short: "Bed" },
  { id: "media_player.amzn_echo_show_5", name: "Hall Show 5", short: "Hall" },
  { id: "media_player.sofa_echo_show_8", name: "Sofa Echo", short: "Sofa" },
  { id: "media_player.amzn_echo_show_8", name: "Echo Show 8", short: "Show 8" },
];

const SpeakerTile = ({ hass, sp, isJoined, isFocused, onToggle, onHold }) => {
  const st = hass?.states?.[sp.id];
  const playing = st?.state === "playing";
  const volSp = st?.attributes?.volume_level != null ? Math.round(st.attributes.volume_level * 100) : null;
  const active = playing || isJoined;
  const lp = useLongPress(onHold, onToggle);

  return h("button", {
    type: "button",
    className: `tile spk-tile spk-tile-big ${active ? "is-active tone-sage gleam" : isFocused ? "is-active tone-sky gleam" : ""}`,
    ...lp,
  },
    h("div", { className: "sq-top" },
      playing ? h("div", { className: "eq-bars" }, h("i"), h("i"), h("i")) : h(SvgIcon, { d: ICONS.speaker, size: 22, color: active ? "var(--p-accent)" : "var(--p-muted)" }),
      h("span", { className: `led ${active ? "led-sage" : ""}` })
    ),
    h("div", { className: "sq-name trunc" }, sp.name),
    h("div", { className: "sq-sub mono" }, playing ? `Playing · ${volSp ?? "--"}%` : active ? `In group · ${volSp ?? "--"}%` : isFocused ? `Targeted · ${volSp ?? "--"}%` : `Idle · ${volSp ?? "--"}%`)
  );
};

const cleanImg = (u) => (u && u !== "null" && u !== "None" ? u : null);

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

const MediaLibraryTile = ({ item, mediaType, showType = false, onPlay, onHold }) => {
  const lp = useLongPress(onHold, onPlay);
  const kind = item.media_type || mediaType;
  const img = cleanImg(item.image) || cleanImg(item.album?.image);
  const artistStr = Array.isArray(item.artists) && item.artists.length
    ? item.artists.map((a) => a.name).filter(Boolean).join(", ")
    : "";
  const typeLabel = kind === "radio" ? "Radio" : kind === "artist" ? "Artist" : kind === "album" ? "Album" : kind === "track" ? "Track" : "Playlist";
  const sub = artistStr
    ? (showType ? `${typeLabel} · ${artistStr}` : artistStr)
    : (showType ? `${typeLabel} · Tap to play` : (kind === "radio" ? "Tap to tune · Hold" : "Tap to play · Hold"));

  return h("button", { type: "button", className: "tile pl-card pl-card-big", ...lp },
    img
      ? h("img", { src: img, alt: "", className: "pl-art pl-art-big" })
      : h("div", { className: "pl-art pl-art-big pl-art-empty" }, h(SvgIcon, { d: kind === "radio" ? ICONS.radar : ICONS.media, size: 22, color: "var(--p-accent)" })),
    h("div", { className: "pl-meta" },
      h("div", { className: "pl-name trunc" }, item.name),
      h("div", { className: "pl-sub trunc" }, sub)
    )
  );
};

const SpeakerVolRow = ({ hass, sp, isJoined, isFocused, onToggle, onHold }) => {
  const st = hass?.states?.[sp.id];
  const playing = st?.state === "playing";
  const vol = st?.attributes?.volume_level != null ? Math.round(st.attributes.volume_level * 100) : 0;
  const active = playing || isJoined;
  const [dragV, setDragV] = useState(null);
  const trackRef = useRef(null);
  const dragRef = useRef(false);
  const shownV = dragV !== null ? dragV : vol;
  const lp = useLongPress(onHold, onToggle);

  const pctFromY = (y) => {
    const r = trackRef.current?.getBoundingClientRect();
    if (!r || r.height <= 0) return shownV;
    return Math.round(Math.min(1, Math.max(0, 1 - (y - r.top) / r.height)) * 100);
  };

  return h("div", { className: `spk-fader-col ${active ? "is-on" : isFocused ? "is-foc" : ""}` },
    h("button", { type: "button", className: "spk-fader-head", ...lp, title: `${sp.name} · Tap to join/remove` },
      h("span", { className: `led ${active ? "led-sage" : ""}` }),
      h("span", { className: "spk-fader-lbl trunc" }, sp.short || sp.name)
    ),
    h("div", {
      ref: trackRef,
      role: "slider",
      "aria-label": `${sp.name} volume`,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": shownV,
      className: `spk-fader-track ${dragV !== null ? "is-drag" : ""}`,
      onPointerDown: (e) => {
        if (!e.isPrimary) return;
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
        dragRef.current = true;
        setDragV(pctFromY(e.clientY));
      },
      onPointerMove: (e) => {
        if (!dragRef.current) return;
        setDragV(pctFromY(e.clientY));
      },
      onPointerUp: (e) => {
        if (!dragRef.current) return;
        dragRef.current = false;
        const v = pctFromY(e.clientY);
        haptic(8);
        setDragV(v);
        setTimeout(() => setDragV(null), 600);
        hass.callService("media_player", "volume_set", { entity_id: sp.id, volume_level: v / 100 });
      },
      onPointerCancel: () => { dragRef.current = false; setDragV(null); },
    },
      h("div", { className: "spk-fader-fill", style: { height: `${shownV}%` } }),
      h("div", { className: "spk-fader-cap", style: { bottom: `clamp(2px, calc(${shownV}% - 5px), calc(100% - 12px))` } }),
      h("span", { className: "mono spk-fader-pct" }, `${shownV}%`)
    )
  );
};

const MusicPanel = ({ hass, expanded = false, onOpenSheet }) => {
  const [focusId, setFocusId] = useState(MA_GROUP);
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
        setLoadedExtra((prev) => ({ ...prev, [forceType]: true }));
      }
    } catch (_) {
    } finally { setLoadingLib(false); }
  };

  useEffect(() => {
    loadLibrary();
    if (expanded) {
      ["album", "artist", "track"].forEach((t) => loadLibrary(t));
    }
  }, [expanded]);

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
      if (s >= 45) {
        seen.add(key);
        scored.push({ item, s });
      }
    }
    scored.sort((a, b) => b.s - a.s);
    return scored.map((x) => x.item);
  };

  const selectLibTab = (t) => {
    haptic(8);
    setLibTab(t);
    setSearchResults(null);
    if ((t === "album" || t === "artist" || t === "track") && !loadedExtra[t]) {
      loadLibrary(t);
    }
  };

  const mergeSearchItems = (r, localList, q) => {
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
      const remoteCount = (r.tracks?.length || 0) + (r.artists?.length || 0) + (r.albums?.length || 0) + (r.playlists?.length || 0) + (r.radio?.length || 0);
      // Typo fallback: if MA returned 0 hits but local fuzzy found a close match, re-query MA with that corrected name
      if (remoteCount === 0 && localMatches.length > 0 && normStr(localMatches[0].name) !== normStr(q)) {
        r = await fetchMA(localMatches[0].name);
      }
      setSearchResults(mergeSearchItems(r, localMatches, q));
    } catch (_) {
      setSearchResults(localMatches);
    } finally { setSearching(false); }
  };

  useEffect(() => {
    if (!expanded) return;
    const q = searchQ.trim();
    if (q.length < 2) return;
    const instant = localFuzzyMatch(q);
    if (instant.length > 0) setSearchResults(instant);
    const tid = setTimeout(() => { runSearch(null, q); }, 450);
    return () => clearTimeout(tid);
  }, [searchQ, expanded]);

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
  if (activeId !== MA_GROUP) joinedSet.add(activeId);

  const toggleSpeaker = (spId) => {
    haptic(10);
    const inGroup = joinedSet.has(spId);
    if (inGroup) {
      if (spId === activeId && joinedSet.size <= 1) {
        if (isPlaying) hass.callService("media_player", "media_pause", { entity_id: spId });
      } else {
        hass.callService("media_player", "unjoin", { entity_id: spId });
      }
    } else {
      hass.callService("media_player", "join", { entity_id: activeId, group_members: [spId] });
    }
  };

  const stepVol = (delta) => {
    const next = Math.max(0, Math.min(100, shownVol + delta));
    haptic(8);
    setDragVol(next);
    setTimeout(() => setDragVol(null), 600);
    hass.callService("media_player", "volume_set", { entity_id: activeId, volume_level: next / 100 });
  };

  const tvOn = hass?.states?.["remote.shield"]?.state === "on";
  const lpTv = useLongPress(() => onOpenSheet({ type: "tv" }), () => hass.callService("remote", "toggle", { entity_id: "remote.shield" }));

  const playItem = (item, type) => {
    haptic(12);
    hass.callService("music_assistant", "play_media", {
      entity_id: activeId, media_id: item.uri, media_type: item.media_type || type, enqueue: "replace",
    });
  };

  const homeQuickList = libTab === "radio" ? radios : playlists;

  const playerCore = h("div", { className: `tile np-card ${expanded ? "np-card-full" : "np-card-home"} ${isPlaying ? "is-active tone-sage gleam" : ""}` },
    h("div", { className: expanded ? "np-top np-top-full" : "np-top" },
      art
        ? h("img", { src: art, alt: "", className: expanded ? "np-art np-art-hero" : "np-art np-art-home" })
        : h("div", { className: `np-art np-art-empty ${expanded ? "np-art-hero" : "np-art-home"}` },
            isPlaying ? h("div", { className: "eq-bars" }, h("i"), h("i"), h("i")) : h(SvgIcon, { d: ICONS.media, size: expanded ? 64 : 28, color: "var(--p-accent)" })
          ),
      h("div", { className: expanded ? "np-info np-info-full" : "np-info" },
        h("div", { className: "np-badge mono" }, h("span", { className: `led ${isPlaying ? "led-sage" : ""}` }), h("span", null, activeName)),
        h("div", { className: expanded ? "np-track np-track-xl trunc" : "np-track np-track-home trunc" }, track),
        h("div", { className: expanded ? "np-artist np-artist-xl trunc" : "np-artist trunc" }, artist)
      )
    ),
    h("div", { className: expanded ? "np-controls np-controls-big" : "np-controls np-controls-home" },
      h("button", { type: "button", className: `${expanded ? "np-big-sm" : "np-home-sm"} ${shuffleOn ? "is-on" : ""}`, onClick: () => hass.callService("media_player", "shuffle_set", { entity_id: activeId, shuffle: !shuffleOn }) }, h(SvgIcon, { d: ICONS.shuffle, size: expanded ? 22 : 20 })),
      h("button", { type: "button", className: expanded ? "np-big-sm" : "np-home-sm", onClick: () => hass.callService("media_player", "media_previous_track", { entity_id: activeId }) }, h(SvgIcon, { d: ICONS.prev, size: expanded ? 28 : 26 })),
      h("button", { type: "button", className: expanded ? "np-play-big" : "np-home-play", onClick: () => { haptic(12); hass.callService("media_player", "media_play_pause", { entity_id: activeId }); } }, h(SvgIcon, { d: isPlaying ? ICONS.pause : ICONS.play, size: expanded ? 32 : 30 })),
      h("button", { type: "button", className: expanded ? "np-big-sm" : "np-home-sm", onClick: () => hass.callService("media_player", "media_next_track", { entity_id: activeId }) }, h(SvgIcon, { d: ICONS.next, size: expanded ? 28 : 26 })),
      h("button", { type: "button", className: `${expanded ? "np-big-sm" : "np-home-sm"} ${repeatMode !== "off" ? "is-on" : ""}`, onClick: () => hass.callService("media_player", "repeat_set", { entity_id: activeId, repeat: repeatMode === "off" ? "all" : "off" }) }, h(SvgIcon, { d: ICONS.repeat, size: expanded ? 22 : 20 }))
    ),
    h("div", { className: "np-vol-row" },
      expanded
        ? h("button", { type: "button", className: "vol-step-btn", onClick: () => stepVol(-5), "aria-label": "Volume down" }, h(SvgIcon, { d: ICONS.volDown, size: 20 }))
        : h(SvgIcon, { d: ICONS.volDown, size: 17, color: "var(--p-muted)" }),
      h("div", { style: { flex: 1 } },
        h(SafeSlider, {
          value: shownVol, variant: "sage", label: "Volume",
          onPreview: setDragVol,
          onCommit: (v) => { setDragVol(v); setTimeout(() => setDragVol(null), 600); hass.callService("media_player", "volume_set", { entity_id: activeId, volume_level: v / 100 }); },
        })
      ),
      expanded && h("button", { type: "button", className: "vol-step-btn", onClick: () => stepVol(5), "aria-label": "Volume up" }, h(SvgIcon, { d: ICONS.volUp, size: 20 })),
      h("span", { className: "mono np-vol-num" }, `${shownVol}%`)
    ),
    !expanded && h("div", { className: "np-home-scroll" },
      h("div", { className: "np-spk-vol-list" },
        MA_SPEAKERS.map((sp) =>
          h(SpeakerVolRow, {
            key: sp.id, hass, sp,
            isJoined: joinedSet.has(sp.id),
            isFocused: !isPlaying && focusId === sp.id,
            onToggle: () => toggleSpeaker(sp.id),
            onHold: () => onOpenSheet({ type: "media", entityId: sp.id, title: sp.name }),
          })
        )
      ),
      h("div", { className: "home-lib-bar" },
        h("button", {
          type: "button", className: `home-lib-pill ${libTab === "radio" ? "is-sel" : ""}`,
          onClick: () => { haptic(8); setLibTab("radio"); },
        }, `Radio (${radios.length})`),
        h("button", {
          type: "button", className: `home-lib-pill ${libTab === "playlist" ? "is-sel" : ""}`,
          onClick: () => { haptic(8); setLibTab("playlist"); },
        }, `Playlists (${playlists.length})`)
      ),
      homeQuickList.length > 0 && h("div", { className: "np-pl-grid" },
        homeQuickList.slice(0, 6).map((item) =>
          h("button", {
            key: item.uri, type: "button", className: "pl-mini-row",
            onClick: () => playItem(item, libTab),
          },
            item.image
              ? h("img", { src: item.image, alt: "", className: "pl-mini-art" })
              : h("div", { className: "pl-mini-art pl-art-empty" }, h(SvgIcon, { d: libTab === "radio" ? ICONS.radar : ICONS.media, size: 14, color: "var(--p-accent)" })),
            h("span", { className: "trunc" }, item.name)
          )
        )
      )
    )
  );

  if (!expanded) return playerCore;

  const libMap = { playlist: playlists, radio: radios, album: albums, artist: artists, track: tracks };
  const isSearchMode = searchResults !== null;
  const searchCounts = isSearchMode ? {
    all: searchResults.length,
    track: searchResults.filter((x) => x.media_type === "track").length,
    artist: searchResults.filter((x) => x.media_type === "artist").length,
    album: searchResults.filter((x) => x.media_type === "album").length,
    playlist: searchResults.filter((x) => x.media_type === "playlist").length,
    radio: searchResults.filter((x) => x.media_type === "radio").length,
  } : null;
  const searchFilterTabs = [
    { id: "all", label: "All" },
    { id: "track", label: "Songs" },
    { id: "artist", label: "Artists" },
    { id: "album", label: "Albums" },
    { id: "playlist", label: "Playlists" },
    { id: "radio", label: "Radio" },
  ];
  const filteredSearch = isSearchMode
    ? (searchFilter === "all" ? searchResults : searchResults.filter((x) => x.media_type === searchFilter))
    : [];
  const activeList = isSearchMode ? filteredSearch : (libMap[libTab] || []);
  const browseTabs = [
    { id: "playlist", label: "Playlists", count: playlists.length },
    { id: "radio", label: "Radio", count: radios.length },
    { id: "album", label: "Albums", count: loadedExtra.album ? albums.length : null },
    { id: "artist", label: "Artists", count: loadedExtra.artist ? artists.length : null },
    { id: "track", label: "Tracks", count: loadedExtra.track ? tracks.length : null },
  ];

  return h("div", { className: "music-full-grid" },
    h("div", { className: "music-left-col" },
      playerCore,
      h("button", { type: "button", className: `tile light-row tv-big-row ${tvOn ? "is-active tone-sage gleam" : ""}`, ...lpTv },
        h("div", { className: "tile-icon-box" }, h(SvgIcon, { d: ICONS.tv, size: 22, color: tvOn ? "var(--p-accent)" : "var(--p-muted)" })),
        h("div", { className: "tile-mid" },
          h("div", { className: "tile-name" }, "Living Room TV (Shield)"),
          h("div", { className: "tile-sub mono" }, tvOn ? "Active · Hold for D-pad" : "Standby · Hold for D-pad")
        ),
        h("span", { className: `led ${tvOn ? "led-sage" : ""}` })
      )
    ),

    h("div", { className: "music-right-col" },
      h("div", { className: "sec-row" },
        h("span", { className: "sec-label" }, "Rooms · tap speaker to join/leave · drag faders for volume"),
        h("button", {
          type: "button",
          className: `wh-pill mono ${activeId === MA_GROUP ? "is-on" : ""}`,
          onClick: () => { haptic(8); setFocusId(MA_GROUP); },
        }, "Whole House")
      ),
      h("div", { className: "np-spk-vol-list np-spk-vol-full" },
        MA_SPEAKERS.map((sp) =>
          h(SpeakerVolRow, {
            key: sp.id, hass, sp,
            isJoined: joinedSet.has(sp.id),
            isFocused: !isPlaying && focusId === sp.id,
            onToggle: () => toggleSpeaker(sp.id),
            onHold: () => onOpenSheet({ type: "media", entityId: sp.id, title: sp.name }),
          })
        )
      ),

      h("form", { className: "mus-search-bar", onSubmit: runSearch },
        h("div", { className: "mus-search-ico" }, h(SvgIcon, { d: ICONS.search, size: 18, color: "currentColor" })),
        h("input", {
          type: "search",
          className: "mus-search-input",
          placeholder: "Search artists, albums, tracks, radio…",
          value: searchQ,
          onChange: (e) => {
            setSearchQ(e.target.value);
            if (!e.target.value.trim()) setSearchResults(null);
          },
        }),
        searchQ && h("button", {
          type: "button", className: "mus-search-clear",
          onClick: () => { setSearchQ(""); setSearchResults(null); },
          "aria-label": "Clear search",
        }, h(SvgIcon, { d: ICONS.close, size: 16 })),
        h("button", { type: "submit", className: "mus-search-btn", disabled: searching }, searching ? "…" : "Search")
      ),

      h("div", { className: "sec-row" },
        h("div", { className: "lib-tabs lib-tabs-scroll" },
          isSearchMode
            ? searchFilterTabs.map((t) =>
                h("button", {
                  key: t.id,
                  type: "button",
                  className: `lib-tab ${searchFilter === t.id ? "is-sel" : ""}`,
                  onClick: () => { haptic(8); setSearchFilter(t.id); },
                }, `${t.label} (${searchCounts[t.id]})`)
              )
            : browseTabs.map((t) =>
                h("button", {
                  key: t.id,
                  type: "button",
                  className: `lib-tab ${libTab === t.id ? "is-sel" : ""}`,
                  onClick: () => selectLibTab(t.id),
                }, t.count != null ? `${t.label} (${t.count})` : t.label)
              )
        ),
        isSearchMode
          ? h("button", {
              type: "button", className: "text-pill mono",
              onClick: () => { haptic(8); setSearchResults(null); setSearchFilter("all"); },
            }, "← Library")
          : h("button", { type: "button", className: "text-pill mono", onClick: () => loadLibrary(libTab) }, loadingLib ? "Syncing…" : "Refresh")
      ),

      activeList.length > 0
        ? h("div", { className: "grid-2 lib-scroll" },
            activeList.map((item, idx) =>
              h(MediaLibraryTile, {
                key: `${item.uri || item.name}-${idx}`,
                item,
                mediaType: item.media_type || libTab,
                showType: isSearchMode,
                onPlay: () => playItem(item, item.media_type || libTab),
                onHold: () => onOpenSheet({ type: "playlist", playlist: item, targetId: activeId, targetName: activeName }),
              })
            )
          )
        : h("div", { className: "tile empty-pl" },
            searching
              ? `Searching Music Assistant for "${searchQ}"…`
              : isSearchMode
                ? `No results found for "${searchQ}".`
                : loadingLib
                  ? `Loading ${libTab}s from Music Assistant…`
                  : `No ${libTab}s found in Music Assistant — tap Refresh or use Search above.`
          )
    )
  );
};

/* ---------------- CAMERA FULL VIEW ---------------- */

const CameraFullView = ({ hass }) => {
  const hostRef = useRef(null);
  const elRef = useRef(null);
  const evHostRef = useRef(null);
  const evElRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [talkOn, setTalkOn] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const lockSt = hass?.states?.["lock.front_entrance"]?.state;
  const isLocked = lockSt === "locked";

  useEffect(() => {
    let cancelled = false;
    const container = hostRef.current;
    if (!container) return;
    const mount = async () => {
      try { if (!customElements.get("webrtc-camera")) await customElements.whenDefined("webrtc-camera"); } catch (_) {}
      if (cancelled || !hostRef.current) return;
      container.innerHTML = "";
      const card = document.createElement("webrtc-camera");
      card.style.cssText = "width:100%;height:100%;display:block;";
      card.setConfig({
        url: talkOn ? "front_door_2way" : "front_door_sub",
        mode: talkOn ? "webrtc" : "webrtc,mse",
        media: talkOn ? "video,audio,microphone" : "video,audio",
        muted: talkOn ? false : muted,
        ui: false, background: false,
        style: `
          :host, ha-card, .card, video-rtc { width:100%!important;height:100%!important;display:block!important;background:#0a0c0b!important;border:none!important;border-radius:0!important;box-shadow:none!important;margin:0!important;padding:0!important; }
          video { width:100%!important;height:100%!important;object-fit:cover!important;background:#0a0c0b!important; }
          .header, .mode { display:none!important; }
        `,
      });
      if (hass) card.hass = hass;
      container.appendChild(card);
      elRef.current = card;
    };
    mount();
    return () => { cancelled = true; if (container) container.innerHTML = ""; elRef.current = null; };
  }, [reloadKey, talkOn]);

  useEffect(() => {
    let cancelled = false;
    const container = evHostRef.current;
    if (!container) return;
    const mountEv = async () => {
      try { if (!customElements.get("frigate-events-card")) await customElements.whenDefined("frigate-events-card"); } catch (_) {}
      if (cancelled || !evHostRef.current) return;
      container.innerHTML = "";
      const card = document.createElement("frigate-events-card");
      card.style.cssText = "width:100%;display:block;";
      card.setConfig({ frigate_client_id: "frigate", event_count: 6 });
      if (hass) card.hass = hass;
      container.appendChild(card);
      evElRef.current = card;
    };
    mountEv();
    return () => { cancelled = true; if (container) container.innerHTML = ""; evElRef.current = null; };
  }, []);

  useEffect(() => {
    if (elRef.current && hass) elRef.current.hass = hass;
    if (evElRef.current && hass) evElRef.current.hass = hass;
  }, [hass]);

  return h("div", { className: "cam-view-grid" },
    h("div", { className: "tile cam-stage" },
      h("div", { className: "cam-video-box", ref: hostRef }),
      h("div", { className: "cam-controls" },
        h("button", { type: "button", className: `chip-btn ${talkOn ? "is-on" : ""}`, onClick: () => setTalkOn((v) => !v) },
          h(SvgIcon, { d: talkOn ? ICONS.micOn : ICONS.micOff, size: 16 }), h("span", null, talkOn ? "2-Way On" : "2-Way Talk")
        ),
        h("button", { type: "button", className: `chip-btn ${!muted ? "is-on" : ""}`, onClick: () => setMuted((m) => !m) },
          h(SvgIcon, { d: muted ? ICONS.mute : ICONS.volUp, size: 16 }), h("span", null, muted ? "Muted" : "Audio On")
        ),
        h("button", { type: "button", className: "chip-btn", onClick: () => setReloadKey((k) => k + 1) },
          h(SvgIcon, { d: ICONS.refresh, size: 16 }), h("span", null, "Reconnect")
        ),
        h("button", {
          type: "button", className: `chip-btn ${!isLocked ? "is-on" : ""}`,
          onClick: () => { haptic(20); hass.callService("lock", isLocked ? "unlock" : "lock", { entity_id: "lock.front_entrance" }); },
        }, h(SvgIcon, { d: isLocked ? ICONS.unlock : ICONS.lock, size: 16 }), h("span", null, isLocked ? "Unlock Door" : "Lock Door"))
      )
    ),
    h("div", { className: "tile cam-events-panel" },
      h("div", { className: "sec-label", style: { marginBottom: "8px" } }, "Frigate events"),
      h("div", { className: "ev-scroll", ref: evHostRef })
    )
  );
};

const HEATING_ZONES = [
  { id: "hall", name: "Hall", icon: "stairs", entity: "climate.roommind_hall", hum: "sensor.hall_temperature_sensor_humidity", ctrl: "switch.roommind_hall_climate_control" },
  { id: "living", name: "Living Room", icon: "sofa", entity: "climate.roommind_living_room", hum: "sensor.living_room_temperature_sensor_humidity", ctrl: "switch.roommind_living_room_climate_control" },
  { id: "bedroom", name: "Bedroom", icon: "bed", entity: "climate.roommind_bedroom", hum: "sensor.timmerflotte_temp_hmd_sensor_humidity", ctrl: "switch.roommind_bedroom_climate_control" },
  { id: "maya", name: "Maya's Room", icon: "star", entity: "climate.roommind_maya_s_room", hum: null, ctrl: "switch.roommind_maya_s_room_climate_control" },
  { id: "kitchen", name: "Kitchen", icon: "kitchen", entity: "climate.roommind_kitchen", hum: "sensor.kitchen_temperature_sensor_humidity", ctrl: "switch.roommind_kitchen_climate_control" },
  { id: "bathroom", name: "Bathroom", icon: "bath", entity: "climate.roommind_bathroom", hum: "sensor.bathroom_humidity_humidity", ctrl: "switch.roommind_bathroom_climate_control" },
];

const getZoneHumidity = (hass, zone) => {
  if (zone.hum) {
    const s = hass?.states?.[zone.hum]?.state;
    if (s && !isNaN(parseFloat(s))) return Math.round(parseFloat(s));
  }
  const attrH = hass?.states?.[zone.entity]?.attributes?.current_humidity;
  if (attrH != null && !isNaN(parseFloat(attrH))) return Math.round(parseFloat(attrH));
  return null;
};

const HeatingZoneCard = ({ hass, zone, onOpenSheet }) => {
  const clim = hass?.states?.[zone.entity];
  const cur = clim?.attributes?.current_temperature;
  const tgt = clim?.attributes?.temperature;
  const mode = clim?.state || "off";
  const heating = clim?.attributes?.hvac_action === "heating";
  const isOff = mode === "off";
  const preset = clim?.attributes?.preset_mode || "none";
  const hum = getZoneHumidity(hass, zone);
  const [opt, setOpt] = useState(null);
  const shown = opt !== null ? opt : tgt;
  const numCur = cur != null ? Number(cur) : null;
  const fillPct = numCur != null ? Math.max(12, Math.min(100, Math.round(((numCur - 12) / 14) * 100))) : 20;

  const step = (e, d) => {
    e.stopPropagation();
    if (shown == null) return;
    haptic(10);
    const next = Math.min(30, Math.max(5, Math.round((Number(shown) + d) * 2) / 2));
    setOpt(next); setTimeout(() => setOpt(null), 900);
    hass.callService("climate", "set_temperature", { entity_id: zone.entity, temperature: next });
  };

  const setPreset = (e, pm) => {
    e.stopPropagation();
    haptic(8);
    hass.callService("climate", "set_preset_mode", { entity_id: zone.entity, preset_mode: pm });
  };

  const open = () => onOpenSheet({ type: "climate", entityId: zone.entity, title: zone.name });
  const lp = useLongPress(open, null);

  return h("section", { className: `tile hz-card ${heating ? "is-active tone-heat gleam" : ""}`, ...lp },
    h("div", { className: "hz-top" },
      h("div", { className: "hz-id", onClick: open },
        h("div", { className: "ov-room-icon" },
          h(SvgIcon, { d: ICONS[zone.icon] || ICONS.climate, size: 19, color: heating ? "var(--c-warm)" : "var(--p-accent)" })
        ),
        h("div", null,
          h("div", { className: "tile-name" }, zone.name),
          h("div", { className: "hz-badges" },
            h("span", { className: `pill-sm ${heating ? "pill-heat" : ""}` },
              heating && h("span", { className: "heat-flame" }, h(SvgIcon, { d: ICONS.flame, size: 11 })),
              h("span", null, isOff ? "Off" : heating ? "Heating" : "Idle")
            ),
            hum != null && h("span", { className: "mono hz-hum" }, `${hum}%`)
          )
        )
      ),
      h("div", { className: `thermo-tube ${heating ? "is-heat" : isOff ? "is-off" : ""}` },
        h("div", { className: "thermo-mercury", style: { height: `${fillPct}%` } }),
        h("div", { className: "thermo-bulb" })
      )
    ),

    h("div", { className: "hz-mid" },
      h("div", { className: "hz-cur", onClick: open },
        h("div", { className: "hz-temp mono" }, numCur != null ? `${numCur.toFixed(1)}°` : "--°"),
        h("div", { className: "tile-sub" }, "Current")
      ),
      h("div", { className: "clim-ctrl", "data-stop-lp": "true" },
        h("button", { type: "button", className: "step-btn", onClick: (e) => step(e, -0.5) }, h(SvgIcon, { d: ICONS.minus, size: 18 })),
        h("div", { className: "hz-tgt-wrap", onClick: open },
          h("div", { className: "hz-tgt mono" }, shown != null ? `${Number(shown).toFixed(1)}°` : "--°"),
          h("div", { className: "tile-sub" }, "Target")
        ),
        h("button", { type: "button", className: "step-btn", onClick: (e) => step(e, 0.5) }, h(SvgIcon, { d: ICONS.plus, size: 18 }))
      )
    ),

    h("div", { className: "hz-presets", "data-stop-lp": "true" },
      [
        { id: "comfort", label: "Comfort", icon: "flame" },
        { id: "eco", label: "Eco", icon: "leaf" },
        { id: "none", label: "Auto", icon: "climate" },
      ].map((pm) =>
        h("button", {
          key: pm.id, type: "button",
          className: `hz-preset-btn ${preset === pm.id ? "is-on" : ""}`,
          onClick: (e) => setPreset(e, pm.id),
        },
          h(SvgIcon, { d: ICONS[pm.icon], size: 13 }),
          h("span", null, pm.label)
        )
      )
    )
  );
};

const ClimateFullView = ({ hass, onOpenSheet }) => {
  const temps = HEATING_ZONES.map((z) => Number(hass?.states?.[z.entity]?.attributes?.current_temperature)).filter((n) => !isNaN(n));
  const avg = temps.length ? (temps.reduce((a, b) => a + b, 0) / temps.length).toFixed(1) : "--";
  const heatingCount = HEATING_ZONES.filter((z) => hass?.states?.[z.entity]?.attributes?.hvac_action === "heating").length;
  const outTemp = hass?.states?.["weather.home_2"]?.attributes?.temperature;
  const vacOn = hass?.states?.["switch.roommind_vacation"]?.state === "on";

  const setAllPreset = (pm) => {
    haptic(12);
    HEATING_ZONES.forEach((z) => hass.callService("climate", "set_preset_mode", { entity_id: z.entity, preset_mode: pm }));
  };

  return h("div", { className: "clim-page" },
    h("div", { className: "clim-summary-bar" },
      h("div", { className: "tile clim-stat" },
        h("span", { className: "tile-sub" }, "House average"),
        h("span", { className: "clim-stat-val mono" }, `${avg}°`)
      ),
      h("div", { className: `tile clim-stat ${heatingCount > 0 ? "is-active tone-heat gleam" : ""}` },
        h("span", { className: "tile-sub" }, "Active zones"),
        h("span", { className: "clim-stat-val mono" },
          heatingCount > 0 && h("span", { className: "heat-flame", style: { marginRight: "6px" } }, h(SvgIcon, { d: ICONS.flame, size: 18 })),
          heatingCount > 0 ? `${heatingCount} heating` : "All idle"
        )
      ),
      h("div", { className: "tile clim-stat" },
        h("span", { className: "tile-sub" }, "Outside"),
        h("span", { className: "clim-stat-val mono", style: { color: "var(--c-sky)" } }, outTemp != null ? `${Number(outTemp).toFixed(1)}°` : "--°")
      ),
      h("div", { className: "tile clim-global-actions" },
        h("button", { type: "button", className: "chip-btn", onClick: () => setAllPreset("comfort") }, h(SvgIcon, { d: ICONS.flame, size: 14 }), "All Comfort"),
        h("button", { type: "button", className: "chip-btn", onClick: () => setAllPreset("eco") }, h(SvgIcon, { d: ICONS.leaf, size: 14 }), "All Eco"),
        h("button", { type: "button", className: "chip-btn", onClick: () => setAllPreset("none") }, "All Auto"),
        h("button", {
          type: "button", className: `chip-btn ${vacOn ? "is-on" : ""}`,
          onClick: () => { haptic(10); hass.callService("switch", "toggle", { entity_id: "switch.roommind_vacation" }); },
        }, h(SvgIcon, { d: ICONS.plane, size: 14 }), vacOn ? "Vacation On" : "Vacation")
      )
    ),
    h("div", { className: "hz-grid" },
      HEATING_ZONES.map((z) => h(HeatingZoneCard, { key: z.id, hass, zone: z, onOpenSheet }))
    )
  );
};

/* ---------------- ROOM DATA (MATCHING WALL-TABLET + ROOMMIND) ---------------- */

const OVERVIEW_ROOMS = [
  { id: "bedroom", name: "Bedroom", icon: "bed", climate: "climate.roommind_bedroom", light: "light.bedroom_dimmer_level_on_off" },
  { id: "living", name: "Living", icon: "sofa", climate: "climate.roommind_living_room", light: "light.living_room_dimmer_533a89fe_level_on_off" },
  { id: "kitchen", name: "Kitchen", icon: "kitchen", climate: "climate.roommind_kitchen", light: "light.kitchen_dimmer_level_on_off" },
  { id: "maya", name: "Maya's", icon: "star", climate: "climate.roommind_maya_s_room", light: "light.maya_s_dimmer_switch" },
  { id: "bathroom", name: "Bathroom", icon: "bath", climate: "climate.roommind_bathroom", light: null },
  { id: "hall", name: "Hall", icon: "stairs", climate: "climate.roommind_hall", light: "light.wled_handrail" },
];

const ROOM_STACKS = [
  {
    id: "living", name: "Living Room", icon: "sofa",
    climate: "climate.roommind_living_room",
    lights: [
      { id: "light.living_room_dimmer_533a89fe_level_on_off", name: "Pendant lamps" },
      { id: "light.sofa_light", name: "Sofa light" },
      { id: "light.bookcase_both", name: "Bookcase" },
      { id: "light.purple_lamp_bulb_light", name: "Corner lamp" },
    ],
    scenes: [
      { id: "scene.living_room_off", name: "Off" },
      { id: "scene.living_room_chilled", name: "Chilled" },
      { id: "scene.living_room_bright", name: "Bright" },
    ],
    hasBlinds: true,
  },
  {
    id: "bedroom", name: "Bedroom", icon: "bed",
    climate: "climate.roommind_bedroom",
    lights: [
      { id: "light.bedroom_dimmer_level_on_off", name: "Bedroom dimmer" },
      { id: "light.hzc_dimmer_switch_zb3_0_level_on_off", name: "Sam's bedside" },
      { id: "light.alex_s_bedside_bulb", name: "Alex's bedside", defaultCt: 2000 },
    ],
    scenes: [
      { id: "scene.bedroom_night", name: "Night" },
      { id: "scene.bedroom_dim", name: "Dim" },
      { id: "scene.bedroom_bright", name: "Bright" },
      { id: "scene.bedroom_off", name: "Off" },
    ],
  },
  {
    id: "maya", name: "Maya's Room", icon: "star",
    climate: "climate.roommind_maya_s_room",
    lights: [
      { id: "light.maya_s_dimmer_switch", name: "Maya's dimmer" },
      { id: "light.cupboard_lights", name: "Cupboard lights" },
      { id: "light.mayas_rgb_light", name: "Maya's RGB" },
    ],
  },
  {
    id: "kitchen", name: "Kitchen", icon: "kitchen",
    climate: "climate.roommind_kitchen",
    lights: [
      { id: "light.kitchen_dimmer_level_on_off", name: "Kitchen pendant" },
      { id: "light.kitchen_lamp_on_off", name: "Kitchen lamp" },
    ],
  },
  {
    id: "hall", name: "Hall", icon: "stairs",
    climate: "climate.roommind_hall",
    lights: [
      { id: "light.stairs_2", name: "Stairs" },
      { id: "light.wled_handrail", name: "Handrail LED" },
      { id: "light.wall_tablet_wall_tablet_rgb", name: "Wall tablet RGB" },
    ],
    switches: [{ id: "switch.outside_hall_switch", name: "Outside light" }],
  },
  {
    id: "shed", name: "Shed & Bath", icon: "shed",
    climate: "climate.roommind_bathroom",
    lights: [
      { id: "light.shed_ceiling_led", name: "Shed ceiling" },
      { id: "light.mi_desk_light", name: "Desk light" },
    ],
    switches: [{ id: "switch.dehumidifier_switch", name: "Shed dehumidifier" }],
  },
];

/* ---------------- ROOM CARD & LIGHT ROW ---------------- */

const OverviewRoomCard = ({ hass, rm, onOpenSheet }) => {
  const cSt = hass?.states?.[rm.climate];
  const cur = cSt?.attributes?.current_temperature;
  const tgt = cSt?.attributes?.temperature;
  const hum = cSt?.attributes?.current_humidity;
  const heating = cSt?.attributes?.hvac_action === "heating";
  const isOff = cSt?.state === "off";
  const lSt = rm.light ? hass?.states?.[rm.light] : null;
  const lit = lSt?.state === "on";
  const brightPct = lit && lSt?.attributes?.brightness != null ? Math.max(1, Math.round((lSt.attributes.brightness / 255) * 100)) : null;
  const numCur = cur != null ? Number(cur) : null;
  const fillPct = numCur != null ? Math.max(12, Math.min(100, Math.round(((numCur - 12) / 14) * 100))) : 20;

  const lpCard = useLongPress(
    () => onOpenSheet({ type: "climate", entityId: rm.climate, title: rm.name }),
    () => onOpenSheet({ type: "climate", entityId: rm.climate, title: rm.name })
  );

  const toggleLight = (e) => {
    e.stopPropagation();
    if (!rm.light) return;
    haptic(10);
    hass.callService("light", lit ? "turn_off" : "turn_on", { entity_id: rm.light });
  };

  const stepClim = (e, d) => {
    e.stopPropagation();
    if (tgt == null) return;
    haptic(10);
    const next = Math.min(30, Math.max(5, Math.round((Number(tgt) + d) * 2) / 2));
    hass.callService("climate", "set_temperature", { entity_id: rm.climate, temperature: next });
  };

  return h("div", {
    className: `tile ov-room-card ${heating ? "is-active tone-heat gleam" : lit ? "is-active tone-warm gleam" : ""}`,
    ...lpCard,
  },
    h("div", { className: "ov-room-top" },
      h("div", { className: "ov-room-id" },
        h("div", { className: "ov-room-icon" },
          h(SvgIcon, { d: ICONS[rm.icon] || ICONS.home, size: 20, color: heating || lit ? "var(--c-warm)" : "var(--p-accent)" })
        ),
        h("div", { className: "min-w-0" },
          h("div", { className: "ov-room-name trunc" }, rm.name),
          hum != null && h("div", { className: "ov-hum mono" }, `${Math.round(Number(hum))}% hum`)
        )
      ),
      h("div", { className: `thermo-tube ${heating ? "is-heat" : isOff ? "is-off" : ""}` },
        h("div", { className: "thermo-mercury", style: { height: `${fillPct}%` } }),
        h("div", { className: "thermo-bulb" })
      )
    ),

    h("div", { className: "ov-room-mid" },
      h("div", { className: "ov-temp mono" }, numCur != null ? `${numCur.toFixed(1)}°` : "--°"),
      h("div", { className: `ov-room-sub mono ${heating ? "is-heat" : ""}` },
        heating && h("span", { className: "heat-flame" }, h(SvgIcon, { d: ICONS.flame, size: 12 })),
        h("span", null, heating ? `Heat ${tgt != null ? Number(tgt).toFixed(1) + "°" : ""}` : tgt != null ? `Set ${Number(tgt).toFixed(1)}°` : "Idle")
      )
    ),

    rm.light
      ? h("button", {
          type: "button", "data-stop-lp": "true",
          className: `ov-touch-bar ${lit ? "is-lit" : ""}`,
          onClick: toggleLight,
          onContextMenu: (e) => { e.preventDefault(); e.stopPropagation(); onOpenSheet({ type: "light", entityId: rm.light, title: `${rm.name} light` }); },
          "aria-label": `Toggle ${rm.name} light`,
        },
          h(SvgIcon, { d: ICONS.bulb, size: 17, color: lit ? "var(--p-accent-ink)" : "var(--p-muted)" }),
          h("span", { className: "ov-touch-lbl" }, lit ? (brightPct != null ? `On · ${brightPct}%` : "Light On") : "Light Off")
        )
      : h("div", { className: "ov-touch-stepper", "data-stop-lp": "true" },
          h("button", { type: "button", className: "ov-step-btn", onClick: (e) => stepClim(e, -0.5), "aria-label": `Decrease ${rm.name} target` },
            h(SvgIcon, { d: ICONS.minus, size: 17 })
          ),
          h("button", { type: "button", className: "ov-step-btn", onClick: (e) => stepClim(e, 0.5), "aria-label": `Increase ${rm.name} target` },
            h(SvgIcon, { d: ICONS.plus, size: 17 })
          )
        )
  );
};

const LightRow = ({ hass, entityId, label, defaultCt, onOpenSheet }) => {
  const st = hass?.states?.[entityId];
  const isOn = st?.state === "on";
  const hasBright = st?.attributes?.brightness != null;
  const pct = isOn && hasBright ? Math.max(1, Math.round((st.attributes.brightness / 255) * 100)) : (isOn ? 100 : 0);
  const [drag, setDrag] = useState(null);
  const shown = drag !== null ? drag : pct;
  const lit = drag !== null ? drag > 0 : isOn;

  const toggleLight = (e) => {
    e && e.stopPropagation();
    haptic(10);
    if (isOn) hass.callService("light", "turn_off", { entity_id: entityId });
    else hass.callService("light", "turn_on", { entity_id: entityId, ...(defaultCt ? { color_temp_kelvin: defaultCt } : {}) });
  };

  const lp = useLongPress(
    () => onOpenSheet({ type: "light", entityId, title: label, defaultCt }),
    toggleLight
  );

  return h("div", { className: `tile room-light-row ${lit ? "is-lit is-active tone-warm gleam" : ""}`, ...lp },
    h("button", {
      type: "button",
      "data-stop-lp": "true",
      className: `rl-toggle-btn ${lit ? "is-lit" : ""}`,
      onClick: toggleLight,
      "aria-label": `Toggle ${label}`,
    }, h(SvgIcon, { d: ICONS.bulb, size: 17, color: lit ? "var(--p-accent-ink)" : "var(--p-muted)" })),
    h("div", { className: "rl-meta" },
      h("span", { className: "rl-name trunc" }, label),
      h("span", { className: "mono rl-pct" }, lit ? (hasBright || drag !== null ? `${shown}%` : "On") : "Off")
    ),
    h("div", { className: "rl-slider-wrap" },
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

/* ---------------- MAIN WALL-TASTE APP ---------------- */

const WallTasteApp = ({ hass, onMoreInfo, onToggleMenu }) => {
  const [tab, setTab] = useState("home");
  const [sheet, setSheet] = useState(null);
  const [now, setNow] = useState(() => new Date());
  const [lastFace, setLastFace] = useState(() => {
    try { return localStorage.getItem("wt_last_face") || ""; } catch (_) { return ""; }
  });
  const [theme, setTheme] = useState(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("wt_theme");
      if (q === "light" || q === "dark") return q;
      return localStorage.getItem("wt_theme") || "dark";
    } catch (_) { return "dark"; }
  });

  const toggleTheme = () => {
    haptic(10);
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try { localStorage.setItem("wt_theme", next); } catch (_) {}
      return next;
    });
  };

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

  const rawFace = (hass?.states?.["sensor.hall_wall_tablet_face"]?.state || "").trim();
  const validFace = rawFace && !["unknown", "unavailable", "none"].includes(rawFace.toLowerCase()) ? rawFace : "";

  useEffect(() => {
    if (validFace && validFace !== lastFace) {
      setLastFace(validFace);
      try { localStorage.setItem("wt_last_face", validFace); } catch (_) {}
    }
  }, [validFace, lastFace]);

  useEffect(() => {
    if (lastFace || validFace || !hass?.callWS) return;
    const start = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
    hass.callWS({
      type: "history/history_during_period",
      start_time: start,
      entity_ids: ["sensor.hall_wall_tablet_face"],
      minimal_response: true,
      no_attributes: true,
      significant_changes_only: true,
    }).then((res) => {
      const list = res?.["sensor.hall_wall_tablet_face"] || [];
      for (let i = list.length - 1; i >= 0; i--) {
        const s = (list[i]?.s || list[i]?.state || "").trim();
        if (s && !["unknown", "unavailable", "none"].includes(s.toLowerCase())) {
          setLastFace(s);
          try { localStorage.setItem("wt_last_face", s); } catch (_) {}
          break;
        }
      }
    }).catch(() => {});
  }, []);

  const hour = now.getHours();
  const timeGreeting = hour >= 18 ? "Good Evening" : hour >= 12 ? "Good Afternoon" : hour >= 5 ? "Good Morning" : "Welcome";
  const shownFace = validFace || lastFace;
  const greeting = shownFace ? `Hello ${shownFace}` : timeGreeting;
  const hh = String(hour).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const dateStr = now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });

  const wx = hass?.states?.["weather.home_2"];
  const wa = wx?.attributes || {};
  const wxCond = (wx?.state || "cloudy").replace(/-/g, " ");
  const wxCondCap = wxCond.charAt(0).toUpperCase() + wxCond.slice(1);
  const high24 = hass?.states?.["sensor.home_max_temperature_24h"]?.state;
  const low24 = hass?.states?.["sensor.home_min_temperature_24h"]?.state;

  const blindsSt = hass?.states?.["cover.living_room_blinds"];
  const blindsPos = blindsSt?.attributes?.current_position != null ? Number(blindsSt.attributes.current_position) : (blindsSt?.state === "open" ? 100 : 0);
  const snowOn = hass?.states?.["input_boolean.dashboard_snow"]?.state === "on";
  const toggleSnow = () => { haptic(10); hass.callService("input_boolean", "toggle", { entity_id: "input_boolean.dashboard_snow" }); };

  const dockTabs = [
    { id: "home", label: "Home", icon: "home" },
    { id: "rooms", label: "Rooms", icon: "rooms" },
    { id: "climate", label: "Climate", icon: "climate" },
    { id: "music", label: "Music", icon: "media" },
    { id: "camera", label: "Camera", icon: "camera" },
  ];
  const dockIdx = Math.max(0, dockTabs.findIndex((t) => t.id === tab));

  return h("div", { className: `wt-root ${theme === "light" ? "theme-light" : ""} ${snowOn ? "snow-on" : ""}` },
    h(SnowOverlay, { active: snowOn }),

    h("main", { className: "wt-main" },

      /* VIEW 1: OVERVIEW (EXACT 3-COLUMN WALL-TABLET LAYOUT) */
      tab === "home" && h("div", { className: "ov-grid" },
        /* Left Column: Header Greeting + 2x3 Room Cards */
        h("div", { className: "ov-left" },
          h("div", { className: "tile ov-header-card" },
            h("div", { className: "ov-head-top" },
              h("div", { className: "ov-head-left" },
                h("button", { type: "button", className: "menu-btn", onClick: () => onToggleMenu && onToggleMenu(), "aria-label": "Menu" },
                  h(SvgIcon, { d: ICONS.menu, size: 17 })
                ),
                h("div", null,
                  h("div", { className: "ov-greet" }, greeting),
                  h("div", { className: "ov-date" }, dateStr)
                )
              ),
              h("div", { className: "ov-head-right" },
                h("div", { className: "ov-clock mono" }, hh, h("span", { className: "colon" }, ":"), mm),
                h("button", { type: "button", className: `theme-pill ${snowOn ? "is-snow" : ""}`, onClick: toggleSnow, "aria-label": "Toggle dashboard snow", title: "Dashboard snow" },
                  h(SvgIcon, { d: ICONS.snowflake, size: 14, color: snowOn ? "#7DD3FC" : "currentColor" })
                ),
                h("button", { type: "button", className: "theme-pill", onClick: toggleTheme, "aria-label": "Toggle theme" },
                  h(SvgIcon, { d: theme === "dark" ? ICONS.sun : ICONS.moon, size: 14 })
                )
              )
            ),
            h("div", { className: "ov-wx-strip" },
              h("span", { className: "ov-wx-pill is-accent mono" }, `${wa.temperature != null ? Number(wa.temperature).toFixed(1) + "°" : "--°"} · ${wxCondCap}`),
              h("span", { className: "ov-wx-pill mono" }, `Wind ${wa.wind_speed != null ? Math.round(wa.wind_speed) : "--"} ${wa.wind_speed_unit || "km/h"}`),
              h("span", { className: "ov-wx-pill mono" }, `H ${high24 || "--"}° · L ${low24 || "--"}°`)
            )
          ),

          h("div", { className: "ov-rooms-grid" },
            OVERVIEW_ROOMS.map((rm) =>
              h(OverviewRoomCard, { key: rm.id, hass, rm, onOpenSheet: setSheet, onJumpRooms: () => setTab("rooms") })
            )
          )
        ),

        /* Middle Column: 9-Tab Weather Panel */
        h("div", { className: "ov-mid" }, h(WeatherHub, { hass, onOpenSheet: setSheet })),

        /* Right Column: Full-Height Music Assistant Panel */
        h("div", { className: "ov-right" }, h(MusicPanel, { hass, expanded: false, onOpenSheet: setSheet }))
      ),

      /* VIEW 2: ROOMS (3 balanced columns, proportional card heights, zero scroll) */
      tab === "rooms" && (() => {
        const roomWeight = (rm) =>
          (rm.lights?.length || 0) * 1.4 +
          (rm.hasBlinds ? 1.1 : 0) +
          (rm.switches?.length || 0) * 1.1 +
          (rm.scenes ? 1.2 : 0) +
          (rm.climate ? 1.2 : 0) + 1.2;

        const byId = Object.fromEntries(ROOM_STACKS.map((r) => [r.id, r]));
        const columns = [
          [byId.living, byId.kitchen],
          [byId.bedroom, byId.shed],
          [byId.hall, byId.maya],
        ].map((col) => col.filter(Boolean));

        const renderRoomCol = (rm) => {
          const cSt = hass?.states?.[rm.climate];
          const cur = cSt?.attributes?.current_temperature;
          const tgt = cSt?.attributes?.temperature;
          const heating = cSt?.attributes?.hvac_action === "heating";
          const stepT = (d) => {
            if (tgt == null) return;
            haptic(10);
            const next = Math.min(30, Math.max(5, Math.round((Number(tgt) + d) * 2) / 2));
            hass.callService("climate", "set_temperature", { entity_id: rm.climate, temperature: next });
          };

          return h("section", {
            key: rm.id,
            className: `tile room-col ${heating ? "is-active tone-heat gleam" : ""}`,
            style: { flex: `${roomWeight(rm)} 1 0%` },
          },
            h("div", { className: "room-col-head" },
              h("div", { className: "room-col-title" },
                h(SvgIcon, { d: ICONS[rm.icon] || ICONS.home, size: 18, color: "var(--p-accent)" }),
                h("span", null, rm.name)
              ),
              cSt && h("button", {
                type: "button", className: `pill-sm mono ${heating ? "pill-heat" : ""}`,
                onClick: () => setSheet({ type: "climate", entityId: rm.climate, title: rm.name }),
              },
                heating && h("span", { className: "heat-flame" }, h(SvgIcon, { d: ICONS.flame, size: 11 })),
                h("span", null, `${cur != null ? Number(cur).toFixed(1) + "°" : "--°"} → ${tgt != null ? Number(tgt).toFixed(1) + "°" : "--°"}`)
              )
            ),

            h("div", { className: "room-col-body" },
              rm.lights.map((l) => h(LightRow, { key: l.id, hass, entityId: l.id, label: l.name, defaultCt: l.defaultCt, onOpenSheet: setSheet })),

              rm.hasBlinds && h("button", {
                type: "button", className: "room-extra-btn",
                onClick: () => setSheet({ type: "blinds" }),
              },
                h(SvgIcon, { d: blindsPos > 0 ? ICONS.blindsOpen : ICONS.blinds, size: 17, color: "var(--c-sky)" }),
                h("span", null, "Living Blinds"),
                h("span", { className: "mono", style: { marginLeft: "auto", color: "var(--c-sky)" } }, `${blindsPos}%`)
              ),

              rm.switches && rm.switches.map((sw) => {
                const on = hass?.states?.[sw.id]?.state === "on";
                return h("button", {
                  key: sw.id, type: "button", className: `room-extra-btn ${on ? "is-on" : ""}`,
                  onClick: () => { haptic(10); hass.callService("switch", "toggle", { entity_id: sw.id }); },
                },
                  h(SvgIcon, { d: ICONS.power, size: 16, color: on ? "var(--c-sky)" : "var(--p-muted)" }),
                  h("span", null, sw.name),
                  h("span", { className: "mono", style: { marginLeft: "auto" } }, on ? "On" : "Off")
                );
              }),

              cSt && h("div", { className: "room-clim-bar" },
                h("span", { className: "tile-sub" }, "Target"),
                h("div", { className: "clim-ctrl" },
                  h("button", { type: "button", className: "step-btn", onClick: () => stepT(-0.5) }, h(SvgIcon, { d: ICONS.minus, size: 16 })),
                  h("span", { className: "mono", style: { minWidth: "42px", textAlign: "center" } }, tgt != null ? `${Number(tgt).toFixed(1)}°` : "--°"),
                  h("button", { type: "button", className: "step-btn", onClick: () => stepT(0.5) }, h(SvgIcon, { d: ICONS.plus, size: 16 }))
                )
              ),

              rm.scenes && h("div", { className: "room-scenes" },
                rm.scenes.map((sc) =>
                  h("button", {
                    key: sc.id, type: "button", className: "scene-chip",
                    onClick: () => { haptic(10); hass.callService("scene", "turn_on", { entity_id: sc.id, transition: 1 }); },
                  }, sc.name)
                )
              )
            )
          );
        };

        return h("div", { className: "rooms-grid" },
          columns.map((col, idx) =>
            h("div", { key: idx, className: "rooms-col-stack" }, col.map(renderRoomCol))
          )
        );
      })(),

      /* VIEW 3: CLIMATE (HEATING-GLASS STYLE IN PHONE-TASTE) */
      tab === "climate" && h(ClimateFullView, { hass, onOpenSheet: setSheet }),

      /* VIEW 4: MUSIC */
      tab === "music" && h(MusicPanel, { hass, expanded: true, onOpenSheet: setSheet }),

      /* VIEW 5: CAMERA */
      tab === "camera" && h(CameraFullView, { hass })
    ),

    /* Floating Liquid Glass 4-Tab Dock */
    h("nav", { className: "wt-dock", "aria-label": "Wall Tablet views" },
      h("span", { className: "dock-lens", style: { transform: `translate3d(${dockIdx * 100}%, 0, 0)` } }),
      dockTabs.map((t) =>
        h("button", {
          key: t.id, type: "button",
          className: `dock-btn ${tab === t.id ? "is-cur" : ""}`,
          onClick: () => { haptic(8); setTab(t.id); },
        },
          h(SvgIcon, { d: ICONS[t.icon], size: 24, color: tab === t.id ? "var(--p-accent)" : "var(--p-muted)" }),
          h("span", null, t.label)
        )
      )
    ),

    /* Sheets */
    sheet?.type === "light" && h(LightSheet, { hass, entityId: sheet.entityId, title: sheet.title, defaultCt: sheet.defaultCt, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "blinds" && h(BlindsSheet, { hass, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "climate" && h(ClimateSheet, { hass, entityId: sheet.entityId, title: sheet.title, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "tv" && h(TvSheet, { hass, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "media" && h(MediaSheet, { hass, entityId: sheet.entityId, title: sheet.title, onMoreInfo, onClose: () => setSheet(null) }),
    sheet?.type === "playlist" && h(PlaylistSheet, { hass, playlist: sheet.playlist, targetId: sheet.targetId, targetName: sheet.targetName, onClose: () => setSheet(null) }),
    sheet?.type === "day" && h(DayForecastSheet, { day: sheet.day, onClose: () => setSheet(null) }),
    sheet?.type === "generic" && h(GenericSheet, { hass, entityId: sheet.entityId, title: sheet.title, onMoreInfo, onClose: () => setSheet(null) })
  );
};

/* ---------------- TASTESKILL 2.5.1 LIQUID GLASS STYLES ---------------- */

const STYLES = `
:host {
  --p-bg: #161c1a;
  --p-surface: #1f2725;
  --p-surface-2: #27312e;
  --p-ink: #e3e2da;
  --p-muted: #8e948d;
  --p-line: rgba(227, 226, 218, 0.09);
  --p-line-strong: rgba(227, 226, 218, 0.18);
  --p-accent: #9fc7b8;
  --p-accent-ink: #161c1a;
  --c-warm: #e5a454;
  --c-sky: #8fb8d6;
  --c-coral: #e06c64;
  --r-lg: 18px;
  --r-md: 12px;
  --r-sm: 8px;
  --font-display: "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, Menlo, Consolas, monospace;
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);

  position: fixed; inset: 0; display: block; width: 100%; height: 100%;
  overflow: hidden; background: var(--p-bg); color: var(--p-ink);
  font-family: var(--font-display); -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent; user-select: none;
}
* { box-sizing: border-box; }
.mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
.trunc { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.wt-root {
  position: relative; width: 100%; height: 100%;
  background-color: var(--p-bg);
  background-image:
    radial-gradient(circle at 18% 12%, rgba(159, 199, 184, 0.08) 0%, transparent 45%),
    radial-gradient(circle at 82% 80%, rgba(143, 184, 214, 0.07) 0%, transparent 50%);
  color: var(--p-ink);
  display: flex; flex-direction: column;
}
.wt-root.theme-light {
  --p-bg: #e3e2da;
  --p-surface: #efeee8;
  --p-surface-2: #d8d7cf;
  --p-ink: #161c1a;
  --p-muted: #555a55;
  --p-line: rgba(22, 28, 26, 0.11);
  --p-line-strong: rgba(22, 28, 26, 0.22);
  --p-accent: #245c4b;
  --p-accent-ink: #efeee8;
  --c-warm: #b86a14;
  --c-sky: #2d6f96;
  --c-coral: #b83b32;
}
.theme-light .tile {
  background: linear-gradient(145deg, rgba(247, 246, 241, 0.82) 0%, rgba(235, 234, 227, 0.70) 100%);
  border-top-color: rgba(255, 255, 255, 0.88);
  box-shadow: 0 6px 20px rgba(22, 28, 26, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.88);
}
.theme-light .wt-dock {
  background: linear-gradient(145deg, rgba(244, 243, 238, 0.82) 0%, rgba(227, 226, 218, 0.72) 100%);
  border-color: rgba(22, 28, 26, 0.14);
}
.theme-light .dock-btn.is-cur { color: var(--p-accent); }

.wt-main {
  flex: 1; min-height: 0;
  padding: 14px 16px 104px;
  overflow-y: auto;
}

.tile {
  position: relative;
  background: linear-gradient(145deg, rgba(39, 49, 46, 0.74) 0%, rgba(28, 36, 34, 0.62) 100%);
  backdrop-filter: blur(16px) saturate(145%);
  -webkit-backdrop-filter: blur(16px) saturate(145%);
  border: 1px solid rgba(227, 226, 218, 0.12);
  border-top-color: rgba(255, 255, 255, 0.22);
  border-radius: var(--r-lg);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.16);
  color: var(--p-ink);
  font-family: var(--font-display);
  text-align: left;
  overflow: hidden;
  transition: transform 140ms var(--ease), border-color 180ms var(--ease);
}
.tile.tone-warm { --glow-rgb: 229, 164, 84; border-color: rgba(229, 164, 84, 0.36); }
.tile.tone-heat { --glow-rgb: 229, 164, 84; border-color: rgba(229, 164, 84, 0.48); background: linear-gradient(180deg, rgba(229, 164, 84, 0.13) 0%, rgba(28, 36, 34, 0.64) 75%); }
.tile.tone-sage { --glow-rgb: 159, 199, 184; border-color: rgba(159, 199, 184, 0.40); }
.tile.tone-sky  { --glow-rgb: 143, 184, 214; border-color: rgba(143, 184, 214, 0.38); }
.theme-light .tile.gleam {
  box-shadow: 0 6px 20px rgba(22, 28, 26, 0.08), 0 0 14px rgba(var(--glow-rgb, 184, 106, 20), 0.24), inset 0 0 14px rgba(var(--glow-rgb, 184, 106, 20), 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.88);
}

@property --glow-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
.tile.gleam {
  --glow-rgb: 229, 164, 84;
  --glow-c1: rgba(var(--glow-rgb), 0.95);
  --glow-c2: rgba(255, 255, 255, 0.92);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.24), 0 0 18px rgba(var(--glow-rgb), 0.24), inset 0 0 16px rgba(var(--glow-rgb), 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.22);
}
.tile.gleam::after {
  content: ""; position: absolute; inset: 0; padding: 2px; border-radius: inherit;
  background: conic-gradient(from var(--glow-angle, 0deg), transparent 0deg, var(--glow-c1) 70deg, var(--glow-c2) 115deg, transparent 175deg, transparent 215deg, var(--glow-c1) 285deg, var(--glow-c2) 325deg, transparent 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); mask-composite: exclude;
  animation: glowSpin 7.5s linear infinite; pointer-events: none; z-index: 3;
}
@keyframes glowSpin { 0% { --glow-angle: 0deg; } 100% { --glow-angle: 360deg; } }

.led { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; background: rgba(227, 226, 218, 0.18); }
.led-sage { background: var(--p-accent); animation: ledBreath 3.2s ease-in-out infinite; }
.led-warm { background: var(--c-warm); animation: ledBreath 2.8s ease-in-out infinite; }
@keyframes ledBreath {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(159, 199, 184, 0.35); }
  50% { opacity: 0.45; box-shadow: 0 0 0 4px rgba(159, 199, 184, 0); }
}
.colon { color: var(--p-muted); animation: colonBeat 2.4s linear infinite; }
@keyframes colonBeat { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
.heat-flame { display: inline-flex; color: var(--c-warm); filter: drop-shadow(0 0 4px rgba(229, 164, 84, 0.45)); }
.heat-flame svg { transform-origin: 50% 85%; animation: heatFlicker 1.6s ease-in-out infinite; }
@keyframes heatFlicker {
  0%, 100% { transform: scale(1) skewX(0deg); opacity: 0.92; }
  25% { transform: scale(1.08, 1.14) skewX(-3deg); opacity: 1; }
  55% { transform: scale(0.95, 0.92) skewX(2.5deg); opacity: 0.8; }
  80% { transform: scale(1.05, 1.1) skewX(-1.5deg); opacity: 1; }
}

.thermo-tube {
  position: relative; width: 7px; height: 26px; border-radius: 999px;
  background: var(--p-bg); border: 1px solid var(--p-line-strong);
  display: flex; align-items: flex-end; justify-content: center; padding: 1px; flex-shrink: 0;
}
.thermo-mercury { width: 100%; border-radius: 999px; background: var(--p-accent); transition: height 240ms var(--ease); }
.thermo-tube.is-heat .thermo-mercury { background: var(--c-warm); }
.thermo-tube.is-off .thermo-mercury { background: var(--p-muted); opacity: 0.45; }
.thermo-bulb {
  position: absolute; bottom: -3px; width: 9px; height: 9px; border-radius: 50%;
  background: var(--p-accent); border: 1.5px solid var(--p-surface);
}
.thermo-tube.is-heat .thermo-bulb { background: var(--c-warm); animation: ledBreath 2.4s ease-in-out infinite; }
.thermo-tube.is-off .thermo-bulb { background: var(--p-muted); opacity: 0.5; }
.eq-bars { display: inline-flex; align-items: flex-end; gap: 2px; height: 14px; color: var(--p-accent); }
.eq-bars i { width: 2px; background: currentColor; border-radius: 2px; animation: barWave 1.1s ease-in-out infinite; }
.eq-bars i:nth-child(2) { animation-delay: 0.22s; }
.eq-bars i:nth-child(3) { animation-delay: 0.44s; }
@keyframes barWave { 0%, 100% { height: 3px; } 50% { height: 11px; } }

/* OVERVIEW 3-COLUMN LAYOUT (locked 30% / 40% / 30%) */
.ov-grid {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 4fr) minmax(0, 3fr);
  gap: 12px;
  height: 100%;
  min-height: 540px;
}
@media (max-width: 900px) {
  .ov-grid { grid-template-columns: 1fr; height: auto; }
}
.ov-left { display: flex; flex-direction: column; gap: 12px; min-height: 0; min-width: 0; }
.ov-mid, .ov-right { display: flex; flex-direction: column; min-height: 0; min-width: 0; }

.ov-header-card { padding: 14px 16px; display: flex; flex-direction: column; gap: 12px; }
.ov-head-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; }
.ov-head-left { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1; }
.ov-head-left > div { min-width: 0; flex: 1; }
.ov-head-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.ov-greet {
  font-size: 20px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.15;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.ov-date { font-size: 12.5px; color: var(--p-muted); margin-top: 2px; }
.ov-clock { font-size: 24px; font-weight: 500; letter-spacing: -0.04em; }
.menu-btn, .theme-pill {
  width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.theme-pill.is-snow {
  border-color: rgba(125, 211, 252, 0.55);
  background: rgba(125, 211, 252, 0.16);
  color: #7DD3FC;
  box-shadow: 0 0 12px rgba(125, 211, 252, 0.25);
}
.snow-canvas {
  position: fixed; inset: 0; width: 100%; height: 100%;
  pointer-events: none; z-index: 45;
}
.ov-wx-strip { display: flex; flex-wrap: wrap; gap: 6px; }
.ov-wx-pill {
  font-size: 12px; padding: 4px 10px; border-radius: 999px;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-muted);
}
.ov-wx-pill.is-accent { background: rgba(159, 199, 184, 0.16); border-color: rgba(159, 199, 184, 0.35); color: var(--p-accent); }

.ov-rooms-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 10px;
}
.ov-room-card {
  padding: 12px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; cursor: pointer; min-width: 0;
}
.ov-room-card:active { transform: scale(0.985); }
.ov-room-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; min-width: 0; }
.ov-room-id { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }
.ov-room-icon {
  width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0;
  background: var(--p-surface-2); border: 1px solid var(--p-line);
  display: flex; align-items: center; justify-content: center;
}
.ov-room-name { font-size: 14px; font-weight: 600; line-height: 1.15; }
.ov-hum { font-size: 11px; color: var(--c-sky); margin-top: 1px; }
.ov-room-mid { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; }
.ov-temp { font-size: 26px; font-weight: 500; letter-spacing: -0.04em; line-height: 1; }
.ov-room-sub { display: inline-flex; align-items: center; gap: 4px; font-size: 11.5px; color: var(--p-muted); }
.ov-room-sub.is-heat { color: var(--c-warm); }
.ov-touch-bar {
  width: 100%; height: 40px; border-radius: 11px; padding: 0 12px;
  background: var(--p-surface-2); border: 1px solid var(--p-line-strong); color: var(--p-muted);
  font-family: var(--font-display); font-size: 13px; font-weight: 600;
  display: flex; align-items: center; justify-content: center; gap: 7px; cursor: pointer;
  transition: transform 110ms var(--ease), background 160ms var(--ease);
}
.ov-touch-bar:active { transform: scale(0.96); }
.ov-touch-bar.is-lit { background: var(--c-warm); border-color: var(--c-warm); color: var(--p-accent-ink); }
.ov-touch-lbl { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ov-touch-stepper { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; width: 100%; }
.ov-step-btn {
  height: 40px; border-radius: 11px;
  background: var(--p-surface-2); border: 1px solid var(--p-line-strong); color: var(--p-ink);
  display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.ov-step-btn:active { transform: scale(0.95); }

/* 9-TAB WEATHER HUB */
.wx-hub { flex: 1; padding: 14px; display: flex; flex-direction: column; gap: 12px; min-height: 0; }
.wx-tabs { display: flex; gap: 5px; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; flex-shrink: 0; }
.wx-tabs::-webkit-scrollbar { display: none; }
.wx-tab {
  height: 30px; padding: 0 11px; border-radius: 999px; flex-shrink: 0;
  background: var(--p-surface-2); border: 1px solid var(--p-line);
  color: var(--p-muted); font-size: 12px; font-weight: 500; cursor: pointer;
}
.wx-tab.is-sel { background: var(--p-accent); border-color: var(--p-accent); color: var(--p-accent-ink); }
.wx-body { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.wx-pane { flex: 1; display: flex; flex-direction: column; gap: 12px; min-height: 0; }
.wx-hero-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.wx-big { font-size: 36px; font-weight: 500; letter-spacing: -0.04em; line-height: 1; }
.wx-sub { font-size: 13px; color: var(--p-muted); margin-top: 4px; }
.wx-pills-col { display: flex; flex-direction: column; gap: 4px; align-items: flex-end; }
.wx-mini-stat { font-size: 12px; color: var(--p-muted); }
.wx-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.wx-stat-box { padding: 10px 12px; border-radius: var(--r-md); background: var(--p-surface-2); border: 1px solid var(--p-line); }
.stat-val { font-size: 20px; font-weight: 500; margin-top: 2px; }
.chart-wrap { display: flex; flex-direction: column; gap: 6px; }
.chart-svg { width: 100%; height: auto; display: block; }
.chart-legend { display: flex; gap: 14px; font-size: 11.5px; color: var(--p-muted); }
.leg-item { display: inline-flex; align-items: center; gap: 5px; }
.leg-item i { width: 8px; height: 8px; border-radius: 2px; display: inline-block; }
.wx-hour-strip { display: grid; grid-template-columns: repeat(8, 1fr); gap: 4px; margin-top: auto; }
.wx-hero-box {
  position: relative; overflow: hidden; padding: 10px 12px; border-radius: var(--r-md);
  background: var(--p-surface-2); border: 1px solid var(--p-line);
}
.wx-z { position: relative; z-index: 2; }
.wx-fx { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 1; }
.wx-drop { position: absolute; top: -14px; left: calc(14% + var(--i) * 18%); width: 1.5px; height: 12px; border-radius: 2px; background: var(--c-sky); opacity: 0.45; transform: rotate(14deg); animation: wxRain 1.3s linear infinite; animation-delay: calc(var(--i) * -0.27s); }
@keyframes wxRain { 0% { transform: translate(0, 0) rotate(14deg); opacity: 0; } 20% { opacity: 0.55; } 100% { transform: translate(-14px, 90px) rotate(14deg); opacity: 0; } }
.wx-bolt { position: absolute; inset: 0; background: rgba(255,255,255,0.22); opacity: 0; animation: wxBolt 4.8s ease-out infinite; }
@keyframes wxBolt { 0%, 88%, 100% { opacity: 0; } 90% { opacity: 0.4; } 93% { opacity: 0; } }
.wx-flake { position: absolute; top: -8px; left: calc(10% + var(--i) * 16%); width: 4px; height: 4px; border-radius: 50%; background: var(--p-ink); opacity: 0.45; animation: wxSnow 3.4s linear infinite; animation-delay: calc(var(--i) * -0.58s); }
@keyframes wxSnow { 0% { transform: translate(0, 0); opacity: 0; } 15% { opacity: 0.55; } 100% { transform: translate(-4px, 90px); opacity: 0; } }
.wx-cloud { position: absolute; top: calc(8px + var(--i) * 24px); left: -30%; width: 72px; height: 18px; border-radius: 999px; background: var(--p-ink); opacity: 0.06; animation: wxDrift 8.5s linear infinite; animation-delay: calc(var(--i) * -4.2s); }
@keyframes wxDrift { 0% { transform: translateX(-20px); opacity: 0; } 20%, 80% { opacity: 0.08; } 100% { transform: translateX(360px); opacity: 0; } }
.wx-sun { position: absolute; top: -18px; right: -18px; width: 64px; height: 64px; border-radius: 50%; background: radial-gradient(circle, rgba(229, 164, 84, 0.34) 0%, transparent 70%); animation: wxSun 3.6s ease-in-out infinite; }
@keyframes wxSun { 0%, 100% { transform: scale(1); opacity: 0.85; } 50% { transform: scale(1.18); opacity: 0.5; } }
.wx-star { position: absolute; top: calc(12% + var(--i) * 18%); right: calc(10% + var(--i) * 14%); width: 2.5px; height: 2.5px; border-radius: 50%; background: var(--p-ink); animation: wxStar 2.8s ease-in-out infinite; animation-delay: calc(var(--i) * -0.7s); }
@keyframes wxStar { 0%, 100% { opacity: 0.15; } 50% { opacity: 0.65; } }
.wx-gust { position: absolute; top: calc(22% + var(--i) * 24%); left: -40%; width: 48px; height: 1.5px; background: var(--p-muted); opacity: 0.25; animation: wxWind 2.4s linear infinite; animation-delay: calc(var(--i) * -0.8s); }
@keyframes wxWind { 0% { transform: translateX(0); opacity: 0; } 25%, 70% { opacity: 0.3; } 100% { transform: translateX(360px); opacity: 0; } }

.wx-forecast-pane { gap: 9px; min-height: 0; overflow: hidden; }
.wx-sub-lbl { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--p-muted); flex-shrink: 0; }
.wx-hour-scroll { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; flex-shrink: 0; }
.wx-hour-scroll::-webkit-scrollbar { display: none; }
.wx-hour-scroll .wx-hour-col { min-width: 52px; flex-shrink: 0; }
.wx-daily-list {
  flex: 1; min-height: 0; overflow-y: auto;
  display: flex; flex-direction: column; gap: 8px;
  padding-right: 2px; scrollbar-width: thin;
}
.wx-day-row {
  position: relative; overflow: hidden; flex-shrink: 0;
  width: 100%; min-height: 60px; text-align: left; cursor: pointer;
  display: grid; grid-template-columns: 62px 1fr 134px; align-items: center; gap: 10px;
  padding: 10px 13px; border-radius: 13px;
  background: var(--p-surface-2); border: 1px solid var(--p-line);
  color: var(--p-ink); font-family: var(--font-display);
  transition: transform 120ms var(--ease), border-color 140ms var(--ease);
}
.wx-day-row:active { transform: scale(0.985); }
.wx-day-left { display: flex; flex-direction: column; gap: 1px; }
.wx-day-name { font-size: 14.5px; font-weight: 600; }
.wx-day-date { font-size: 11px; color: var(--p-muted); }
.wx-day-mid { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.wx-day-cond { font-size: 13px; color: var(--p-ink); opacity: 0.88; }
.wx-day-rain { color: var(--c-sky); font-size: 11.5px; font-weight: 500; }
.wx-day-temps { display: flex; align-items: center; gap: 7px; justify-content: flex-end; }
.wx-day-lo { color: var(--p-muted); font-size: 13px; min-width: 26px; text-align: right; }
.wx-day-hi { font-weight: 600; font-size: 14px; min-width: 26px; text-align: right; }
.wx-day-bar { position: relative; flex: 1; min-width: 56px; height: 7px; border-radius: 999px; background: rgba(0, 0, 0, 0.25); overflow: hidden; }
.wx-day-fill { position: absolute; top: 0; bottom: 0; border-radius: 999px; background: linear-gradient(90deg, var(--c-sky) 0%, var(--c-warm) 100%); }

/* Weather condition tints */
.wx-tint-sun { background: linear-gradient(135deg, rgba(229, 164, 84, 0.20) 0%, var(--p-surface-2) 78%); border-color: rgba(229, 164, 84, 0.36); }
.wx-tint-partly { background: linear-gradient(135deg, rgba(159, 199, 184, 0.16) 0%, rgba(229, 164, 84, 0.10) 55%, var(--p-surface-2) 100%); border-color: rgba(159, 199, 184, 0.30); }
.wx-tint-rain { background: linear-gradient(135deg, rgba(143, 184, 214, 0.20) 0%, var(--p-surface-2) 78%); border-color: rgba(143, 184, 214, 0.38); }
.wx-tint-storm { background: linear-gradient(135deg, rgba(224, 108, 100, 0.20) 0%, rgba(143, 184, 214, 0.12) 60%, var(--p-surface-2) 100%); border-color: rgba(224, 108, 100, 0.38); }
.wx-tint-snow { background: linear-gradient(135deg, rgba(226, 232, 240, 0.18) 0%, var(--p-surface-2) 78%); border-color: rgba(226, 232, 240, 0.34); }
.wx-tint-cloud { background: linear-gradient(135deg, rgba(148, 163, 184, 0.14) 0%, var(--p-surface-2) 78%); border-color: rgba(148, 163, 184, 0.24); }
.wx-tint-wind { background: linear-gradient(135deg, rgba(159, 199, 184, 0.16) 0%, var(--p-surface-2) 78%); border-color: rgba(159, 199, 184, 0.30); }
.wx-tint-night { background: linear-gradient(135deg, rgba(99, 102, 241, 0.16) 0%, var(--p-surface-2) 78%); border-color: rgba(143, 184, 214, 0.28); }

/* CLIMATE PAGE (HEATING-GLASS IN PHONE-TASTE STYLE) */
.clim-page { display: flex; flex-direction: column; gap: 12px; }
.clim-summary-bar { display: grid; grid-template-columns: 1fr 1fr 1fr 2.2fr; gap: 10px; }
@media (max-width: 960px) { .clim-summary-bar { grid-template-columns: 1fr 1fr; } }
.clim-stat { padding: 12px 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 4px; }
.clim-stat-val { font-size: 22px; font-weight: 500; display: inline-flex; align-items: center; }
.clim-global-actions { padding: 10px; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.hz-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
@media (max-width: 960px) { .hz-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 620px) { .hz-grid { grid-template-columns: 1fr; } }
.hz-card { padding: 14px; display: flex; flex-direction: column; gap: 12px; }
.hz-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.hz-id { display: flex; align-items: center; gap: 10px; cursor: pointer; }
.hz-badges { display: flex; align-items: center; gap: 6px; margin-top: 3px; }
.hz-hum { font-size: 11.5px; color: var(--c-sky); }
.hz-mid { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px; }
.hz-cur { cursor: pointer; }
.hz-temp { font-size: 32px; font-weight: 500; letter-spacing: -0.04em; line-height: 1; }
.hz-tgt-wrap { text-align: center; min-width: 52px; cursor: pointer; }
.hz-tgt { font-size: 18px; font-weight: 500; }
.hz-presets { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.hz-preset-btn {
  height: 34px; border-radius: var(--r-sm); background: var(--p-surface-2); border: 1px solid var(--p-line);
  color: var(--p-muted); font-size: 12px; font-weight: 500;
  display: inline-flex; align-items: center; justify-content: center; gap: 5px; cursor: pointer;
}
.hz-preset-btn.is-on { background: var(--p-accent); border-color: var(--p-accent); color: var(--p-accent-ink); }
.wx-hour-col {
  padding: 6px 2px; border-radius: var(--r-sm); background: var(--p-surface-2); border: 1px solid var(--p-line);
  display: flex; flex-direction: column; align-items: center; gap: 3px;
}
.wx-h-t { font-size: 10.5px; color: var(--p-muted); }
.wx-h-v { font-size: 12.5px; font-weight: 500; }
.wx-h-p { font-size: 10px; color: var(--c-sky); }
.wx-radar-pane { gap: 8px; }
.radar-bar { font-size: 12px; color: var(--p-muted); }
.radar-iframe { flex: 1; width: 100%; min-height: 260px; border: 1px solid var(--p-line); border-radius: var(--r-md); background: #0d1210; }
.wx-lunar { align-items: center; justify-content: center; text-align: center; }
.moon-orb {
  width: 92px; height: 92px; border-radius: 50%;
  background: radial-gradient(circle, rgba(229, 164, 84, 0.22) 0%, var(--p-surface-2) 72%);
  border: 1px solid rgba(229, 164, 84, 0.35);
  display: flex; align-items: center; justify-content: center;
}
.wx-alert-pane { align-items: flex-start; justify-content: center; padding: 16px; }
.wx-alert-txt { font-size: 13.5px; color: var(--p-muted); line-height: 1.5; }
.wx-empty { font-size: 13px; color: var(--p-muted); padding: 16px 0; }

/* MUSIC PANEL */
.np-card { flex: 1; padding: 16px; display: flex; flex-direction: column; gap: 12px; min-height: 0; min-width: 0; max-width: 100%; }
.np-card-home { padding: 16px; gap: 12px; }
.np-top { display: flex; align-items: center; gap: 12px; flex-shrink: 0; min-width: 0; width: 100%; max-width: 100%; }
.np-art { width: 58px; height: 58px; border-radius: var(--r-md); object-fit: cover; flex-shrink: 0; border: 1px solid var(--p-line); }
.np-art-home { width: 74px; height: 74px; border-radius: 14px; }
.np-art-lg { width: 80px; height: 80px; }
.np-art-empty { background: var(--p-surface-2); display: flex; align-items: center; justify-content: center; }
.np-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.np-badge { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: var(--p-accent); }
.np-track { font-size: 16px; font-weight: 500; }
.np-track-home { font-size: 18px; font-weight: 600; letter-spacing: -0.02em; }
.np-artist { font-size: 13px; color: var(--p-muted); }
.np-controls { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-shrink: 0; }
.np-controls-home { gap: 7px; }
.np-home-sm {
  width: 48px; height: 68px; border-radius: 14px; flex-shrink: 0;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.np-home-sm.is-on { color: var(--p-accent); border-color: rgba(159, 199, 184, 0.5); background: rgba(159, 199, 184, 0.14); }
.np-home-play {
  flex: 1; height: 72px; border-radius: 16px;
  background: var(--p-accent); border: 1px solid var(--p-accent); color: var(--p-accent-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.np-home-sm:active, .np-home-play:active { transform: scale(0.95); }
.np-home-scroll {
  flex: 1; min-height: 0; overflow-y: auto;
  display: flex; flex-direction: column; gap: 10px;
  padding-right: 2px; scrollbar-width: thin;
}
.np-spk-vol-list { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; flex-shrink: 0; }
.np-spk-vol-full { gap: 10px; }
.np-spk-vol-full .spk-fader-head { height: 56px; font-size: 13px; border-radius: 12px; }
.np-spk-vol-full .spk-fader-track { height: 156px; border-radius: 14px; }
.np-spk-vol-full .spk-fader-pct { font-size: 13px; padding-bottom: 10px; }
.spk-fader-col {
  display: flex; flex-direction: column; align-items: stretch; gap: 5px; min-width: 0;
}
.spk-fader-head {
  height: 54px; padding: 0 4px; border-radius: 11px;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-muted);
  font-family: var(--font-display); font-size: 11.5px; font-weight: 600;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; cursor: pointer;
}
.spk-fader-col.is-on .spk-fader-head {
  border-color: rgba(159, 199, 184, 0.55); background: rgba(159, 199, 184, 0.16); color: var(--p-ink);
}
.spk-fader-col.is-foc .spk-fader-head { border-color: var(--p-line-strong); color: var(--p-ink); }
.spk-fader-lbl { max-width: 100%; line-height: 1; }
.spk-fader-track {
  position: relative; height: 168px; width: 100%; border-radius: 12px;
  background: rgba(12, 16, 15, 0.52); border: 1px solid var(--p-line);
  overflow: hidden; touch-action: none; cursor: ns-resize;
}
.theme-light .spk-fader-track { background: rgba(22, 28, 26, 0.10); }
.spk-fader-col.is-on .spk-fader-track { border-color: rgba(159, 199, 184, 0.45); }
.spk-fader-fill {
  position: absolute; left: 0; right: 0; bottom: 0;
  background: linear-gradient(0deg, rgba(111, 163, 144, 0.72) 0%, var(--p-accent) 100%);
  transition: height 80ms linear;
}
.spk-fader-track.is-drag .spk-fader-fill { transition: none; }
.spk-fader-cap {
  position: absolute; left: 4px; right: 4px; height: 7px; border-radius: 999px;
  background: rgba(255, 255, 255, 0.85); box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
  pointer-events: none;
}
.spk-fader-pct {
  position: absolute; inset: 0; display: flex; align-items: flex-end; justify-content: center;
  padding-bottom: 8px; font-size: 11.5px; font-weight: 600; color: var(--p-ink);
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.65); pointer-events: none;
}
.home-lib-bar { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; flex-shrink: 0; }
.home-lib-pill {
  height: 36px; border-radius: 10px;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-muted);
  font-family: var(--font-display); font-size: 12.5px; font-weight: 600; cursor: pointer;
}
.home-lib-pill.is-sel { background: var(--p-ink); border-color: var(--p-ink); color: var(--p-bg); }
.np-pl-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.np-pl-grid .pl-mini-row { height: 42px; padding: 0 9px; font-size: 12px; font-weight: 500; }
.np-sm-btn {
  width: 38px; height: 38px; border-radius: var(--r-sm);
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-muted);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.np-sm-btn.is-on { color: var(--p-accent); border-color: rgba(159, 199, 184, 0.45); }
.np-play-btn {
  flex: 1; max-width: 110px; height: 42px; border-radius: var(--r-md);
  background: var(--p-accent); border: 1px solid var(--p-accent); color: var(--p-accent-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.np-vol-row { display: flex; align-items: center; gap: 8px; }
.np-vol-num { font-size: 12px; color: var(--p-muted); min-width: 34px; text-align: right; }
.np-spk-mini { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.spk-chip {
  height: 32px; padding: 0 9px; border-radius: var(--r-sm);
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-muted);
  font-size: 12px; display: inline-flex; align-items: center; gap: 6px; cursor: pointer;
}
.spk-chip.is-on { border-color: rgba(159, 199, 184, 0.45); color: var(--p-ink); background: rgba(159, 199, 184, 0.14); }
.spk-chip.is-foc { border-color: var(--p-line-strong); color: var(--p-ink); }
.np-pl-mini { display: flex; flex-direction: column; gap: 6px; margin-top: auto; }
.pl-mini-row {
  height: 36px; padding: 0 8px; border-radius: var(--r-sm);
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  font-size: 12.5px; display: flex; align-items: center; gap: 8px; cursor: pointer; text-align: left;
}
.pl-mini-art { width: 24px; height: 24px; border-radius: 5px; object-fit: cover; flex-shrink: 0; }

.music-full-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; width: 100%; max-width: 100%; height: calc(100dvh - 122px); max-height: calc(100dvh - 122px); }
@media (max-width: 900px) { .music-full-grid { grid-template-columns: minmax(0, 1fr); height: auto; max-height: none; } }
.music-left-col, .music-right-col { display: flex; flex-direction: column; gap: 12px; min-height: 0; min-width: 0; max-width: 100%; }
.np-card-full { padding: 20px 22px; flex: 1; min-height: 0; min-width: 0; max-width: 100%; overflow: hidden; justify-content: space-between; gap: 14px; }
.np-top-full { flex-direction: column; align-items: center; text-align: center; gap: 14px; flex: 1; justify-content: center; min-height: 0; min-width: 0; width: 100%; max-width: 100%; }
.np-art-hero {
  width: min(260px, 34dvh); height: min(260px, 34dvh); max-width: 100%; aspect-ratio: 1 / 1; object-fit: cover; flex-shrink: 0; border-radius: 22px;
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.12);
}
.np-info-full { align-items: center; width: 100%; min-width: 0; max-width: 100%; }
.np-info-full .np-badge { justify-content: center; max-width: 100%; }
.np-track-xl { font-size: 22px; font-weight: 600; letter-spacing: -0.02em; width: 100%; max-width: 100%; }
.np-artist-xl { font-size: 15px; width: 100%; max-width: 100%; }
.mus-search-bar {
  position: relative; display: flex; align-items: center; gap: 10px;
  height: 50px; padding: 0 7px 0 16px; border-radius: 999px; flex-shrink: 0;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.03) 48%, rgba(255, 255, 255, 0.09) 100%);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.30),
    inset 0 -1px 0 rgba(159, 199, 184, 0.18),
    0 10px 28px rgba(0, 0, 0, 0.28);
  transition: transform 300ms cubic-bezier(0.34, 1.38, 0.64, 1), border-color 180ms ease, box-shadow 220ms ease;
}
.mus-search-bar:focus-within {
  transform: scale(1.012);
  border-color: rgba(159, 199, 184, 0.55);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    inset 0 -1px 0 rgba(159, 199, 184, 0.38),
    0 12px 32px rgba(0, 0, 0, 0.36),
    0 0 0 3px rgba(159, 199, 184, 0.12);
}
.theme-light .mus-search-bar {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.82) 0%, rgba(255, 255, 255, 0.52) 50%, rgba(255, 255, 255, 0.72) 100%);
  border-color: rgba(22, 28, 26, 0.14);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(22, 28, 26, 0.08),
    0 8px 22px rgba(22, 28, 26, 0.08);
}
.mus-search-ico { display: inline-flex; align-items: center; flex-shrink: 0; color: var(--p-muted); transition: color 180ms ease, transform 260ms cubic-bezier(0.34, 1.38, 0.64, 1); }
.mus-search-bar:focus-within .mus-search-ico { color: var(--p-accent); transform: scale(1.08); }
.mus-search-input {
  flex: 1; min-width: 0; height: 100%; background: transparent; border: 0; outline: none;
  color: var(--p-ink); font-family: var(--font-display); font-size: 14.5px; font-weight: 500;
}
.mus-search-input::placeholder { color: var(--p-muted); font-weight: 400; }
.mus-search-clear {
  width: 32px; height: 32px; border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24);
  color: var(--p-ink); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0;
  transition: transform 220ms cubic-bezier(0.34, 1.38, 0.64, 1);
}
.mus-search-clear:active { transform: scale(0.9); }
.mus-search-btn {
  height: 36px; padding: 0 16px; border-radius: 999px;
  border: 1px solid rgba(159, 199, 184, 0.45);
  background: linear-gradient(145deg, rgba(159, 199, 184, 0.34) 0%, rgba(111, 163, 144, 0.22) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.36),
    inset 0 -1px 0 rgba(159, 199, 184, 0.24),
    0 4px 12px rgba(0, 0, 0, 0.22);
  color: var(--p-ink); font-family: var(--font-display); font-size: 13px; font-weight: 600; cursor: pointer; flex-shrink: 0;
  transition: transform 240ms cubic-bezier(0.34, 1.38, 0.64, 1), background 160ms ease;
}
.mus-search-btn:active { transform: scale(0.94); }
.theme-light .mus-search-btn {
  background: linear-gradient(145deg, rgba(52, 120, 96, 0.18), rgba(52, 120, 96, 0.10));
  border-color: rgba(52, 120, 96, 0.30);
}
.lib-tabs-scroll { overflow-x: auto; scrollbar-width: none; max-width: calc(100% - 86px); }
.lib-tabs-scroll::-webkit-scrollbar { display: none; }
.lib-tab { flex-shrink: 0; }
.np-controls-big { gap: 10px; }
.np-big-sm {
  width: 54px; height: 54px; border-radius: 14px;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.np-big-sm.is-on { color: var(--p-accent); border-color: rgba(159, 199, 184, 0.5); background: rgba(159, 199, 184, 0.14); }
.np-play-big {
  flex: 1; height: 62px; border-radius: 16px;
  background: var(--p-accent); border: 1px solid var(--p-accent); color: var(--p-accent-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.vol-step-btn {
  width: 44px; height: 44px; border-radius: 12px; flex-shrink: 0;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.tv-big-row { min-height: 66px; }
.spk-tile-big { min-height: 92px; padding: 14px; }
.wh-pill {
  height: 34px; padding: 0 14px; border-radius: 999px;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-muted);
  font-size: 12.5px; cursor: pointer;
}
.wh-pill.is-on { background: var(--p-accent); border-color: var(--p-accent); color: var(--p-accent-ink); }
.lib-tabs { display: inline-flex; gap: 6px; }
.lib-tab {
  height: 36px; padding: 0 16px; border-radius: 999px;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-muted);
  font-size: 13px; font-weight: 500; cursor: pointer;
}
.lib-tab.is-sel { background: var(--p-ink); border-color: var(--p-ink); color: var(--p-bg); }
.lib-scroll { overflow-y: auto; flex: 1; min-height: 0; align-content: start; }
.pl-card-big { min-height: 66px; padding: 12px 14px; }
.pl-art-big { width: 48px; height: 48px; border-radius: 10px; }
.empty-pl { padding: 18px; font-size: 13.5px; color: var(--p-muted); }

/* ROOMS VIEW (zero-scroll 3 proportional columns: more lights = taller card) */
.rooms-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  height: calc(100dvh - 122px);
  max-height: calc(100dvh - 122px);
  overflow: hidden;
}
.rooms-col-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
  min-width: 0;
  height: 100%;
}
@media (max-width: 820px) {
  .rooms-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.room-col {
  padding: 10px 12px; display: flex; flex-direction: column; gap: 6px;
  min-height: 0; min-width: 0; overflow: hidden;
}
.room-col-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-shrink: 0; }
.room-col-title { display: flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600; min-width: 0; }
.room-col-body { flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 5px; }
.room-light-row {
  flex: 1; min-height: 36px; max-height: 54px;
  padding: 5px 10px 5px 6px; border-radius: 12px;
  background: var(--p-surface-2); border: 1px solid var(--p-line); cursor: pointer;
  display: flex; align-items: center; gap: 9px; min-width: 0;
}
.room-light-row.is-lit { border-color: rgba(229, 164, 84, 0.42); }
.rl-toggle-btn {
  width: 34px; height: 34px; border-radius: 9px; flex-shrink: 0;
  background: var(--p-surface); border: 1px solid var(--p-line-strong);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
  transition: transform 110ms var(--ease), background 150ms var(--ease);
}
.rl-toggle-btn:active { transform: scale(0.92); }
.rl-toggle-btn.is-lit { background: var(--c-warm); border-color: var(--c-warm); }
.rl-meta {
  display: flex; flex-direction: column; gap: 1px;
  flex: 0 0 108px; min-width: 0;
}
.rl-name { font-size: 12.5px; font-weight: 500; line-height: 1.15; }
.rl-pct { font-size: 11px; color: var(--p-muted); line-height: 1.1; }
.rl-slider-wrap { flex: 1; min-width: 72px; }
.room-light-row .p-slider { height: 28px; width: 100%; }
.room-extra-btn {
  height: 32px; padding: 0 10px; border-radius: 10px; flex-shrink: 0;
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  font-size: 12.5px; font-weight: 500; display: flex; align-items: center; gap: 7px; cursor: pointer;
}
.room-extra-btn.is-on { border-color: rgba(143, 184, 214, 0.45); }
.room-clim-bar {
  display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
  padding-top: 4px; border-top: 1px solid var(--p-line);
}
.room-clim-bar .step-btn { width: 28px; height: 28px; }
.room-scenes { display: flex; flex-wrap: nowrap; gap: 5px; flex-shrink: 0; }
.scene-chip {
  flex: 1; min-width: 0; height: 28px; padding: 0 6px; border-radius: var(--r-sm);
  background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink);
  font-size: 11.5px; font-weight: 500; cursor: pointer;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.scene-chip:active { background: var(--p-accent); color: var(--p-accent-ink); }

/* CAMERA FULL VIEW */
.cam-view-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 12px; height: calc(100dvh - 122px); max-height: calc(100dvh - 122px); }
@media (max-width: 900px) { .cam-view-grid { grid-template-columns: 1fr; height: auto; max-height: none; } }
.cam-stage { padding: 12px; display: flex; flex-direction: column; gap: 10px; min-height: 0; }
.cam-video-box { flex: 1; min-height: 240px; border-radius: var(--r-md); overflow: hidden; background: #0a0c0b; border: 1px solid var(--p-line); position: relative; }
.cam-controls { display: flex; gap: 8px; flex-wrap: wrap; flex-shrink: 0; }
.cam-events-panel { padding: 12px; display: flex; flex-direction: column; overflow: hidden; min-height: 0; }
.ev-scroll { flex: 1; overflow-y: auto; }

/* SLIDER & SHARED */
.stack { display: flex; flex-direction: column; gap: 10px; }
.grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.sec-label { font-size: 13px; font-weight: 500; color: var(--p-muted); }
.sec-row { display: flex; align-items: center; justify-content: space-between; }
.text-pill { background: transparent; border: 0; color: var(--p-accent); font-size: 12px; cursor: pointer; }
.tile-name { font-size: 14.5px; font-weight: 500; }
.tile-sub { font-size: 12px; color: var(--p-muted); }
.tile-icon-box { width: 38px; height: 38px; border-radius: var(--r-md); background: var(--p-surface-2); border: 1px solid var(--p-line); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.tile-mid { flex: 1; min-width: 0; }
.light-row { display: flex; align-items: center; gap: 12px; padding: 12px 14px; width: 100%; cursor: pointer; }
.sq-top { display: flex; align-items: center; justify-content: space-between; width: 100%; }
.sq-name { font-size: 13.5px; font-weight: 500; margin-top: auto; }
.sq-sub { font-size: 11.5px; color: var(--p-muted); }
.spk-tile { padding: 12px; display: flex; flex-direction: column; gap: 6px; min-height: 82px; cursor: pointer; }
.pl-card { display: flex; align-items: center; gap: 10px; padding: 10px 12px; width: 100%; cursor: pointer; }
.pl-art { width: 42px; height: 42px; border-radius: var(--r-sm); object-fit: cover; flex-shrink: 0; }
.pl-art-empty { background: var(--p-surface-2); display: flex; align-items: center; justify-content: center; }
.pl-meta { flex: 1; min-width: 0; }
.pl-name { font-size: 13.5px; font-weight: 500; }
.pl-sub { font-size: 11.5px; color: var(--p-muted); }
.pill-sm { display: inline-flex; align-items: center; gap: 4px; font-size: 11.5px; padding: 3px 8px; border-radius: var(--r-sm); background: var(--p-surface-2); color: var(--p-muted); border: 1px solid var(--p-line); cursor: pointer; }
.pill-heat { background: rgba(229, 164, 84, 0.16); color: var(--c-warm); border-color: rgba(229, 164, 84, 0.38); }
.clim-ctrl { display: flex; align-items: center; gap: 6px; }
.step-btn { width: 32px; height: 32px; border-radius: var(--r-sm); background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }

.p-slider { position: relative; height: 28px; display: flex; align-items: center; touch-action: pan-y; cursor: ew-resize; }
.p-slider-track { width: 100%; height: 10px; border-radius: 999px; background: rgba(12, 16, 15, 0.52); border: 1px solid rgba(227, 226, 218, 0.14); overflow: hidden; }
.p-slider-fill { height: 100%; border-radius: 999px; transition: width 90ms linear; }
.p-slider.is-drag .p-slider-fill { transition: none; }
.p-slider-fill.v-warm { background: linear-gradient(90deg, #d48c3b 0%, var(--c-warm) 100%); }
.p-slider-fill.v-sage { background: linear-gradient(90deg, #6fa390 0%, var(--p-accent) 100%); }
.p-slider-lens {
  position: absolute; top: 50%; width: 16px; height: 18px; border-radius: 7px; transform: translate3d(0, -50%, 0);
  background: linear-gradient(160deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.18) 100%);
  border: 1px solid rgba(255,255,255,0.6); pointer-events: none;
}

/* FLOATING DOCK */
.wt-dock {
  position: fixed; left: 50%; transform: translateX(-50%);
  bottom: 14px; width: min(680px, calc(100% - 24px)); z-index: 45;
  display: grid; grid-template-columns: repeat(5, 1fr); padding: 6px; border-radius: 999px;
  background: linear-gradient(150deg, rgba(24, 32, 30, 0.88) 0%, rgba(15, 20, 19, 0.80) 100%);
  backdrop-filter: blur(22px) saturate(170%); -webkit-backdrop-filter: blur(22px) saturate(170%);
  border: 1px solid rgba(227, 226, 218, 0.18); border-top-color: rgba(255, 255, 255, 0.30);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.46), inset 0 1px 0 rgba(255, 255, 255, 0.22);
}
.dock-lens {
  position: absolute; top: 6px; left: 6px; width: calc((100% - 12px) / 5); height: calc(100% - 12px); border-radius: 999px;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.24) 0%, rgba(159, 199, 184, 0.22) 55%, rgba(255, 255, 255, 0.08) 100%);
  border: 1px solid rgba(255, 255, 255, 0.42); pointer-events: none; z-index: 1;
  transition: transform 300ms cubic-bezier(0.32, 1.32, 0.45, 1);
}
.dock-btn {
  position: relative; z-index: 2; height: 64px; border: 0; border-radius: 999px; background: transparent;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
  color: var(--p-muted); font-family: var(--font-display); font-size: 13.5px; font-weight: 600; cursor: pointer;
}
.dock-btn.is-cur { color: #FFFFFF; }

/* SHEETS */
.sheet-backdrop {
  position: fixed; inset: 0; z-index: 60; background: rgba(10, 14, 12, 0.62);
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  display: flex; align-items: center; justify-content: center; padding: 16px;
}
.sheet-panel {
  width: 100%; max-width: 480px; max-height: 86dvh; overflow-y: auto;
  background: linear-gradient(160deg, rgba(37, 47, 44, 0.92) 0%, rgba(24, 31, 29, 0.88) 100%);
  border: 1px solid rgba(255, 255, 255, 0.22); border-radius: 22px;
  padding: 14px 18px 18px; display: flex; flex-direction: column; gap: 14px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
}
.sheet-handle { width: 40px; height: 4px; border-radius: 999px; background: rgba(255,255,255,0.28); margin: 0 auto; }
.sheet-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.sheet-title { font-size: 18px; font-weight: 500; }
.sheet-sub { font-size: 13px; color: var(--p-muted); margin-top: 2px; }
.icon-btn { width: 34px; height: 34px; border-radius: var(--r-sm); background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.sheet-body, .sheet-col { display: flex; flex-direction: column; gap: 10px; flex: 1; }
.sheet-group { display: flex; flex-direction: column; gap: 6px; }
.lbl-sm { font-size: 12px; color: var(--p-muted); }
.action-btn { height: 42px; padding: 0 14px; border-radius: var(--r-md); width: 100%; background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink); font-size: 14px; font-weight: 500; display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; }
.action-btn.btn-primary { background: var(--p-accent); border-color: var(--p-accent); color: var(--p-accent-ink); }
.chip-row { display: flex; gap: 8px; flex-wrap: wrap; }
.chip-btn { flex: 1; min-width: 60px; height: 40px; padding: 0 10px; border-radius: var(--r-sm); background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink); font-size: 13px; font-weight: 500; display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; }
.chip-btn.is-on { background: var(--p-accent); border-color: var(--p-accent); color: var(--p-accent-ink); }
.more-info-btn { height: 40px; border-radius: var(--r-md); width: 100%; background: transparent; border: 1px solid var(--p-line); color: var(--p-muted); font-size: 13px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; }
.light-sheet-grid { display: grid; grid-template-columns: 90px 1fr; gap: 14px; }
.vbar-track { position: relative; width: 90px; height: 210px; border-radius: var(--r-md); background: var(--p-bg); border: 1px solid var(--p-line-strong); overflow: hidden; touch-action: none; }
.vbar-fill { position: absolute; bottom: 0; left: 0; right: 0; background: var(--c-warm); }
.vbar-val { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 19px; font-weight: 500; }
.kelvin-wrap { position: relative; height: 30px; display: flex; align-items: center; }
.kelvin-bar { width: 100%; height: 12px; border-radius: 6px; background: linear-gradient(90deg, #e58e3c 0%, #f3d2a2 50%, #8fb8d6 100%); }
.kelvin-in { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: pointer; }
.swatch-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; }
.swatch { height: 34px; border-radius: var(--r-sm); border: 1px solid rgba(255,255,255,0.18); cursor: pointer; }
.blinds-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.vblind { display: flex; flex-direction: column; gap: 6px; }
.vblind-head { display: flex; justify-content: space-between; font-size: 13px; }
.vblind-frame { position: relative; height: 180px; border-radius: var(--r-md); overflow: hidden; border: 1px solid var(--p-line-strong); touch-action: none; }
.vblind-sky { position: absolute; inset: 0; background: linear-gradient(180deg, #3b6b8c 0%, #7ea7c4 60%, #d9c8a9 100%); opacity: 0.6; }
.vblind-curtain { position: absolute; top: 0; left: 0; right: 0; background: #1c2220; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px; }
.vblind-bar { width: 32px; height: 3px; border-radius: 2px; background: var(--p-muted); }
.hum-banner { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: var(--r-md); background: var(--p-surface-2); border: 1px solid var(--p-line); font-size: 13px; color: var(--p-muted); }
.hum-banner-val { margin-left: auto; color: var(--c-sky); font-weight: 500; }
.dial-row { display: flex; align-items: center; justify-content: center; gap: 20px; padding: 6px 0; }
.dial-btn { width: 52px; height: 52px; border-radius: var(--r-md); background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.dial-val { font-size: 44px; font-weight: 500; min-width: 110px; text-align: center; }
.dpad { display: grid; grid-template-columns: repeat(3, 54px); grid-template-rows: repeat(3, 54px); gap: 8px; justify-content: center; }
.dpad-k { width: 54px; height: 54px; border-radius: var(--r-md); background: var(--p-surface-2); border: 1px solid var(--p-line); color: var(--p-ink); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.dpad-ok { background: var(--p-accent); border-color: var(--p-accent); color: var(--p-accent-ink); }
`;

class WallTasteCard extends HTMLElement {
  setConfig(config) { this._config = config || {}; }
  connectedCallback() {
    ensureFonts();
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      style.textContent = STYLES;
      this._mount = document.createElement("div");
      this._mount.style.cssText = "width:100%;height:100%;";
      if (!document.getElementById("wt-glow-prop")) {
        const gs = document.createElement("style");
        gs.id = "wt-glow-prop";
        gs.textContent = '@property --glow-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }';
        document.head.appendChild(gs);
      }
      this.shadowRoot.append(style, this._mount);
      this._root = createRoot(this._mount);
    }
    this._render();
  }
  set hass(hass) { this._hass = hass; this._render(); }
  _openMoreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
  }
  _toggleMenu() {
    this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }));
  }
  _render() {
    if (this._root && this._hass) {
      this._root.render(h(WallTasteApp, {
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

if (!customElements.get("wall-taste-card")) {
  customElements.define("wall-taste-card", WallTasteCard);
}
window.customCards = window.customCards || [];
window.customCards.push({
  type: "wall-taste-card",
  name: "Wall Taste Dashboard (React)",
  description: "tasteskill 2.5.1 Liquid Glass tablet dashboard matching wall-tablet layout & functionality with RoomMind, 9-tab Weather, Music Assistant, and WebRTC Camera",
});
