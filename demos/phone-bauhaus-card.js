import React, { useState, useEffect, useRef } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const h = React.createElement;

const FONT_ID = "pb-bauhaus-fonts";
const ensureFonts = () => {
  if (typeof document === "undefined" || document.getElementById(FONT_ID)) return;
  const link = document.createElement("link");
  link.id = FONT_ID;
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Space+Grotesk:wght@500;600;700&family=Space+Mono:wght@400;700&display=swap";
  document.head.appendChild(link);
};

const haptic = (ms = 12) => {
  try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {}
};

const ICONS = {
  home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
  rooms: "M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z",
  climate: "M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0zM12 4a1 1 0 0 1 1 1v3h-2V5a1 1 0 0 1 1-1z",
  media: "M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z",
  bulb: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z",
  blinds: "M20 19V3H4v16H2v2h20v-2h-2zM6 5h12v2H6V5zm0 4h12v2H6V9zm0 4h12v2H6v-2zm0 4h12v2H6v-2z",
  blindsOpen: "M20 19V3H4v16H2v2h20v-2h-2zM6 5h12v2H6V5zm0 4h12v10H6V9z",
  tv: "M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z",
  lock: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",
  unlock: "M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z",
  bell: "M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",
  camera: "M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z",
  bolt: "M11 21h-1l1-7H7.5c-.88 0-.33-.75-.31-.78C8.48 10.94 10.42 7.54 13.01 3h1l-1 7h3.51c.4 0 .62.19.4.66C12.97 17.55 11 21 11 21z",
  drop: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z",
  broom: "M19.36 2.72l1.42 1.42-5.72 5.71c1.07 1.54 1.22 3.39.32 4.59L9.06 8.12c1.2-.9 3.05-.75 4.59.32l5.71-5.72zM5.93 17.57c-2.01-2.01-3.24-4.41-3.58-6.65l4.88-2.09 7.44 7.44-2.09 4.88c-2.24-.34-4.64-1.57-6.65-3.58z",
  plane: "M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",
  scene: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6L12 2z",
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
  arrowRight: "M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z",
  back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
  volUp: "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
  volDown: "M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z",
  mute: "M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z",
  menu: "M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z",
  speaker: "M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 16c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z",
  shuffle: "M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z",
  repeat: "M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z",
  refresh: "M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",
  sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5h-1v3h2V2h-1zm0 17h-1v3h2v-3h-1zM2 11v2h3v-2H2zm17 0v2h3v-2h-3zM4.93 3.51L3.51 4.93l2.12 2.12 1.42-1.42-2.12-2.12zm14.14 14.14l-1.42 1.42 2.12 2.12 1.42-1.42-2.12-2.12zM19.07 3.51l-2.12 2.12 1.42 1.42 2.12-2.12-1.42-1.42zM7.05 17.65l-2.12 2.12 1.42 1.42 2.12-2.12-1.42-1.42z",
  moon: "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z",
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

const SafeSlider = ({ value, variant = "red", onPreview, onCommit, label }) => {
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
    ref: wrapRef,
    "data-stop-lp": "true",
    role: "slider",
    "aria-label": label,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": value,
    className: `pb-slider ${dragging ? "is-drag" : ""}`,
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
      const val = was ? pctFromX(e.clientX) : pctFromX(e.clientX);
      const dist = Math.hypot(e.clientX - s.sx, e.clientY - s.sy);
      s.mode = "idle"; s.pointerId = null; setDragging(false);
      if (was || dist < 8) { haptic(10); onCommit && onCommit(val); }
      else onPreview && onPreview(null);
    },
    onPointerCancel: (e) => { if (stRef.current.pointerId === e.pointerId) abort(); },
  },
    h("div", { className: "pb-slider-track" },
      h("div", { className: `pb-slider-fill v-${variant}`, style: { width: `${value}%` } })
    ),
    h("div", {
      className: `pb-slider-thumb v-${variant}`,
      style: { left: `clamp(0px, calc(${value}% - 8px), calc(100% - 16px))` },
    })
  );
};

/* ---------------- BOTTOM SHEETS ---------------- */

const BottomSheet = ({ title, subtitle, entityId, onMoreInfo, onClose, children }) => {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return h("div", { className: "sheet-backdrop", onClick: onClose, role: "dialog", "aria-modal": "true" },
    h("div", { className: "sheet-panel", onClick: (e) => e.stopPropagation() },
      h("div", { className: "sheet-head" },
        h("div", { className: "sheet-head-txt" },
          h("div", { className: "sheet-title" }, title),
          subtitle && h("div", { className: "sheet-sub mono" }, subtitle)
        ),
        h("button", { type: "button", className: "sq-icon-btn", onClick: onClose, "aria-label": "Close" },
          h(SvgIcon, { d: ICONS.close, size: 18 })
        )
      ),
      h("div", { className: "sheet-body" }, children),
      entityId && h("button", {
        type: "button",
        className: "more-info-btn",
        onClick: () => { onClose(); onMoreInfo(entityId); },
      },
        h(SvgIcon, { d: ICONS.info, size: 15 }),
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
    { name: "Candle", rgb: [255, 147, 41], hex: "#E5A910" },
    { name: "Bauhaus Red", rgb: [217, 56, 41], hex: "#D93829" },
    { name: "Warm", rgb: [255, 224, 178], hex: "#FDE0B2" },
    { name: "Cobalt", rgb: [29, 86, 163], hex: "#1D56A3" },
    { name: "Daylight", rgb: [143, 184, 214], hex: "#7DABFE" },
    { name: "White", rgb: [255, 250, 240], hex: "#FCF9F5" },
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
          className: `action-btn ${isOn ? "btn-red" : ""}`,
          onClick: () => isOn ? hass.callService("light", "turn_off", { entity_id: entityId }) : hass.callService("light", "turn_on", { entity_id: entityId, ...(defaultCt ? { color_temp_kelvin: defaultCt } : {}) }),
        },
          h(SvgIcon, { d: ICONS.power, size: 18 }),
          h("span", null, isOn ? "Turn off" : "Turn on")
        ),
        hasBright && h("div", { className: "chip-row" },
          [10, 25, 50, 100].map((p) =>
            h("button", {
              key: p, type: "button",
              className: `chip-btn mono ${isOn && Math.abs(shownPct - p) <= 6 ? "is-on" : ""}`,
              onClick: () => commitPct(p),
            }, `${p}%`)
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
      h("span", { className: "mono", style: { color: "var(--secondary)" } }, pos === 0 ? "Closed" : pos === 100 ? "Open" : `${pos}%`)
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
    h("div", { className: "chip-row" },
      h("button", { type: "button", className: "action-btn btn-blue", onClick: () => send("open_cover") }, "Open"),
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

  return h(BottomSheet, {
    title: title || st?.attributes?.friendly_name || entityId,
    subtitle: `Current ${cur != null ? Number(cur).toFixed(1) : "--"}°C${humStr ? ` · Humidity ${humStr}` : ""} · ${action === "heating" ? "Heating" : mode === "off" ? "Off" : "Idle"}`,
    entityId, onMoreInfo, onClose,
  },
    humStr && h("div", { className: "hum-banner" },
      h(SvgIcon, { d: ICONS.drop, size: 15, color: "var(--secondary)" }),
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
            key: m, type: "button", className: `chip-btn ${mode === m ? "is-on-red" : ""}`,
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
      type: "button", className: `action-btn ${isOn ? "btn-red" : "btn-ink"}`,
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
            background: #131312 !important; border: none !important; border-radius: 0 !important;
            box-shadow: none !important; margin: 0 !important; padding: 0 !important;
          }
          video { width: 100% !important; height: 100% !important; object-fit: cover !important; background: #131312 !important; }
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
      card.setConfig({ frigate_client_id: "frigate", event_count: 6 });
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
    onMoreInfo, onClose,
  },
    h("div", { className: "cam-frame", ref: hostRef }),
    h("div", { className: "chip-row" },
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
    h("div", { className: "acc-wrap", ref: evHostRef })
  );
};

const LockSheet = ({ hass, onMoreInfo, onClose }) => {
  const st = hass?.states?.["lock.front_entrance"];
  const locked = st?.state === "locked";
  return h(BottomSheet, { title: "Front entrance", subtitle: locked ? "Locked" : st?.state || "Unlocked", entityId: "lock.front_entrance", onMoreInfo, onClose },
    h("div", { className: "chip-row" },
      h("button", {
        type: "button", className: `action-btn ${!locked ? "btn-blue" : ""}`,
        onClick: () => hass.callService("lock", "lock", { entity_id: "lock.front_entrance" }),
      }, h(SvgIcon, { d: ICONS.lock, size: 18 }), "Lock"),
      h("button", {
        type: "button", className: `action-btn ${locked ? "btn-red" : ""}`,
        onClick: () => hass.callService("lock", "unlock", { entity_id: "lock.front_entrance" }),
      }, h(SvgIcon, { d: ICONS.unlock, size: 18 }), "Unlock")
    ),
    h("div", { className: "chip-row" },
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
      h("button", { type: "button", className: "action-btn btn-red", onClick: () => hass.callService("media_player", "media_play_pause", { entity_id: entityId }) }, h(SvgIcon, { d: playing ? ICONS.pause : ICONS.play, size: 20 })),
      h("button", { type: "button", className: "chip-btn", onClick: () => hass.callService("media_player", "media_next_track", { entity_id: entityId }) }, h(SvgIcon, { d: ICONS.next, size: 20 }))
    ),
    h("div", { className: "sheet-group" },
      h("div", { className: "lbl-sm" }, "Volume · ", h("span", { className: "mono" }, muted ? "Muted" : `${shownVol}%`)),
      h(SafeSlider, {
        value: shownVol, variant: "blue", label: "Volume",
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
  return h(BottomSheet, { title: playlist.name, subtitle: `Target · ${targetName}`, onClose },
    h("button", { type: "button", className: "action-btn btn-red", onClick: () => play({ enqueue: "replace" }) },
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

const WeatherSheet = ({ hass, onMoreInfo, onClose }) => {
  const st = hass?.states?.["weather.home_2"];
  const a = st?.attributes || {};
  const cond = (st?.state || "unknown").replace(/-/g, " ");
  const label = cond.charAt(0).toUpperCase() + cond.slice(1);
  return h(BottomSheet, {
    title: "Outside weather",
    subtitle: `${a.temperature != null ? `${Number(a.temperature).toFixed(1)}°C` : "--"} · ${label}`,
    entityId: "weather.home_2", onMoreInfo, onClose,
  },
    h("div", { className: "grid-2" },
      h("div", { className: "b-cell-idle stat-box" },
        h("div", { className: "lbl-sm" }, "Feels like"),
        h("div", { className: "mono-lg" }, a.apparent_temperature != null ? `${Number(a.apparent_temperature).toFixed(1)}°C` : "--")
      ),
      h("div", { className: "b-cell-idle stat-box" },
        h("div", { className: "lbl-sm" }, "Humidity"),
        h("div", { className: "mono-lg" }, a.humidity != null ? `${Math.round(Number(a.humidity))}%` : "--")
      ),
      h("div", { className: "b-cell-idle stat-box" },
        h("div", { className: "lbl-sm" }, "Wind"),
        h("div", { className: "mono-lg" }, a.wind_speed != null ? `${Math.round(Number(a.wind_speed))} ${a.wind_speed_unit || "km/h"}` : "--")
      ),
      h("div", { className: "b-cell-idle stat-box" },
        h("div", { className: "lbl-sm" }, "Pressure"),
        h("div", { className: "mono-lg" }, a.pressure != null ? `${Math.round(Number(a.pressure))} ${a.pressure_unit || "hPa"}` : "--")
      )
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
      type: "button", className: `action-btn ${isOn ? "btn-red" : "btn-ink"}`,
      onClick: () => hass.callService(domain, "toggle", { entity_id: entityId }),
    }, h(SvgIcon, { d: ICONS.power, size: 18 }), h("span", null, isOn ? "Turn off" : "Turn on")),
    canRun && h("button", {
      type: "button", className: "action-btn btn-red",
      onClick: () => { hass.callService(domain, "turn_on", { entity_id: entityId }); onClose(); },
    }, h(SvgIcon, { d: ICONS.scene, size: 18 }), h("span", null, domain === "scene" ? "Activate scene" : "Run script"))
  );
};

/* ---------------- ROOM & CLIMATE & MEDIA COMPONENTS ---------------- */

const LightCard = ({ hass, entityId, label, defaultCt, onOpenSheet }) => {
  const st = hass?.states?.[entityId];
  const isOn = st?.state === "on";
  const hasBright = st?.attributes?.brightness != null;
  const pct = isOn && hasBright ? Math.max(1, Math.round((st.attributes.brightness / 255) * 100)) : (isOn ? 100 : 0);
  const [drag, setDrag] = useState(null);
  const shown = drag !== null ? drag : pct;
  const lit = drag !== null ? drag > 0 : isOn;

  const lp = useLongPress(
    () => onOpenSheet({ type: "light", entityId, title: label, defaultCt }),
    () => isOn ? hass.callService("light", "turn_off", { entity_id: entityId }) : hass.callService("light", "turn_on", { entity_id: entityId, ...(defaultCt ? { color_temp_kelvin: defaultCt } : {}) })
  );

  return h("div", { className: `light-card ${lit ? "b-cell-strong" : "b-cell-idle"}`, ...lp },
    h("div", { className: "light-card-top" },
      h("div", { className: "light-card-title" },
        h("span", { className: `dot ${lit ? "dot-red" : "dot-off"}` }),
        h("span", { className: `title-md ${lit ? "" : "txt-muted"}` }, label)
      ),
      h("span", { className: `mono-md ${lit ? "txt-primary" : "txt-muted"}` }, lit ? (hasBright || drag !== null ? `${shown}%` : "On") : "0%")
    ),
    h(SafeSlider, {
      value: shown,
      variant: lit ? "red" : "muted",
      label: `${label} brightness`,
      onPreview: setDrag,
      onCommit: (v) => {
        setDrag(v); setTimeout(() => setDrag(null), 700);
        if (v <= 0) hass.callService("light", "turn_off", { entity_id: entityId });
        else hass.callService("light", "turn_on", { entity_id: entityId, brightness_pct: v, ...(!isOn && defaultCt ? { color_temp_kelvin: defaultCt } : {}) });
      },
    })
  );
};

const SwitchCard = ({ hass, sw, onOpenSheet }) => {
  const on = hass?.states?.[sw.id]?.state === "on";
  const lp = useLongPress(
    () => onOpenSheet({ type: "generic", entityId: sw.id, title: sw.name }),
    () => hass.callService("switch", "toggle", { entity_id: sw.id })
  );
  return h("button", { type: "button", className: `row-card ${on ? "b-cell-strong" : "b-cell-idle"}`, ...lp },
    h("div", { className: "row-card-left" },
      h("div", { className: `icon-sq ${on ? "icon-sq-blue" : ""}` }, h(SvgIcon, { d: ICONS[sw.icon] || ICONS.power, size: 18 })),
      h("div", null,
        h("div", { className: "title-md" }, sw.name),
        h("div", { className: "mono-sm txt-muted" }, on ? "Running" : "Off")
      )
    ),
    h("span", { className: `dot ${on ? "dot-blue" : "dot-off"}` })
  );
};

const ClimateActionCard = ({ hass, entityId, label, onOpenSheet }) => {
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

  return h("article", { className: `clim-card ${heating ? "b-cell-strong" : "b-cell-idle"}`, ...lp },
    h("header", { className: "clim-card-head" },
      h("div", { className: "clim-card-id", onClick: () => onOpenSheet({ type: "climate", entityId, title: label }) },
        h("h3", { className: "title-md" }, label),
        h("span", { className: `tag-mono ${heating ? "tag-red" : "tag-muted"}` }, isOff ? "Off" : heating ? "Heating" : "Idle")
      ),
      h("div", { className: "clim-card-right" },
        h("span", { className: "mono-lg" }, cur != null ? `${Number(cur).toFixed(1)}°` : "--°"),
        h("button", {
          type: "button", "data-stop-lp": "true",
          className: `sq-sm-btn ${!isOff ? "is-ink" : ""}`,
          onClick: (e) => { e.stopPropagation(); haptic(10); hass.callService("climate", "set_hvac_mode", { entity_id: entityId, hvac_mode: isOff ? "heat" : "off" }); },
          "aria-label": `Toggle ${label} heating`,
        }, h(SvgIcon, { d: ICONS.power, size: 15 }))
      )
    ),
    h("footer", { className: "clim-card-foot", "data-stop-lp": "true" },
      h("span", { className: "body-md txt-muted" }, "Target"),
      h("div", { className: "stepper" },
        h("button", { type: "button", className: "sq-sm-btn", onClick: (e) => step(e, -0.5), "aria-label": `Decrease ${label} temperature` }, h(SvgIcon, { d: ICONS.minus, size: 16 })),
        h("span", { className: "mono-md stepper-val" }, shown != null ? `${Number(shown).toFixed(1)}°` : "--°"),
        h("button", { type: "button", className: "sq-sm-btn", onClick: (e) => step(e, 0.5), "aria-label": `Increase ${label} temperature` }, h(SvgIcon, { d: ICONS.plus, size: 16 }))
      )
    )
  );
};

const MediaMiniCard = ({ hass, entityId, label, onOpenSheet }) => {
  const st = hass?.states?.[entityId];
  const playing = st?.state === "playing";
  const unavailable = !st || st.state === "unavailable";
  const track = st?.attributes?.media_title || (unavailable ? "Offline" : st?.state || "Idle");
  const artist = st?.attributes?.media_artist;

  const lp = useLongPress(() => onOpenSheet({ type: "media", entityId, title: label }), () => onOpenSheet({ type: "media", entityId, title: label }));

  return h("div", { className: `row-card ${playing ? "b-cell-blue" : "b-cell-idle"}`, ...lp },
    h("div", { className: "row-card-left min-w-0" },
      h("div", { className: "icon-sq" }, h(SvgIcon, { d: ICONS.media, size: 18 })),
      h("div", { className: "min-w-0" },
        h("div", { className: "title-md trunc" }, label),
        h("div", { className: "mono-sm trunc opacity-85" }, artist ? `${track} · ${artist}` : track)
      )
    ),
    h("button", {
      type: "button", "data-stop-lp": "true",
      className: "sq-sm-btn",
      onClick: (e) => { e.stopPropagation(); haptic(10); hass.callService("media_player", "media_play_pause", { entity_id: entityId }); },
      "aria-label": playing ? "Pause" : "Play",
    }, h(SvgIcon, { d: playing ? ICONS.pause : ICONS.play, size: 16 }))
  );
};

/* ---------------- MUSIC ASSISTANT VIEW ---------------- */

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

const SpeakerCard = ({ hass, sp, isJoined, isFocused, onToggle, onHold }) => {
  const st = hass?.states?.[sp.id];
  const playing = st?.state === "playing";
  const vol = st?.attributes?.volume_level != null ? Math.round(st.attributes.volume_level * 100) : null;
  const active = playing || isJoined;
  const lp = useLongPress(onHold, onToggle);

  return h("button", {
    type: "button",
    className: `spk-card ${active ? "b-cell-blue" : isFocused ? "b-cell-strong" : "b-cell-idle"}`,
    ...lp,
  },
    h("div", { className: "cell-top" },
      h(SvgIcon, { d: ICONS.speaker, size: 18 }),
      h("span", { className: `dot ${active ? "dot-yellow" : "dot-off"}` })
    ),
    h("div", null,
      h("div", { className: "title-md trunc" }, sp.name),
      h("div", { className: "mono-sm opacity-85" },
        playing ? (vol != null ? `Playing · ${vol}%` : "Playing")
          : isJoined ? (vol != null ? `In group · ${vol}%` : "In group")
          : vol != null ? `Idle · ${vol}%` : "Idle"
      )
    )
  );
};

const PlaylistCard = ({ pl, onPlay, onHold }) => {
  const lp = useLongPress(onHold, onPlay);
  return h("button", { type: "button", className: "pl-card b-cell-idle", ...lp },
    pl.image
      ? h("img", { src: pl.image, alt: "", className: "pl-art" })
      : h("div", { className: "pl-art pl-art-empty" }, h(SvgIcon, { d: ICONS.media, size: 18 })),
    h("div", { className: "min-w-0 flex-1" },
      h("div", { className: "title-md trunc" }, pl.name),
      h("div", { className: "mono-sm txt-muted" }, "Tap to play · Hold")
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
        service_data: { config_entry_id: MA_CONFIG_ENTRY, media_type: "playlist", favorite: true },
        return_response: true,
      });
      setPlaylists(res?.response?.items || res?.items || []);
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
        if (spId === activeId && joinedSet.size <= 1) hass.callService("media_player", "media_pause", { entity_id: spId });
        else hass.callService("media_player", "unjoin", { entity_id: spId });
      } else {
        hass.callService("media_player", "join", { entity_id: activeId, group_members: [spId] });
      }
    } else {
      setFocusId((prev) => (prev === spId ? MA_GROUP : spId));
    }
  };

  const lpHero = useLongPress(() => onOpenSheet({ type: "media", entityId: activeId, title: activeName }), null);

  return h("div", { className: "stack-lg" },
    h("article", { className: "np-card b-cell-strong", ...lpHero },
      h("div", { className: "np-top" },
        art
          ? h("img", { src: art, alt: "", className: "np-art" })
          : h("div", { className: "np-art np-art-blue" }, h(SvgIcon, { d: ICONS.media, size: 24, color: "#FFFFFF" })),
        h("div", { className: "min-w-0 flex-1" },
          h("div", { className: "mono-sm txt-secondary uppercase" }, `${activeName} · ${isPlaying ? "Playing" : "Idle"}`),
          h("div", { className: "headline-md trunc" }, track),
          h("div", { className: "body-md txt-muted trunc" }, artist)
        )
      ),
      h("div", { className: "np-controls", "data-stop-lp": "true" },
        h("button", {
          type: "button", className: `sq-md-btn ${shuffleOn ? "is-blue" : ""}`,
          onClick: () => hass.callService("media_player", "shuffle_set", { entity_id: activeId, shuffle: !shuffleOn }),
          "aria-label": "Shuffle",
        }, h(SvgIcon, { d: ICONS.shuffle, size: 16 })),
        h("button", {
          type: "button", className: "sq-md-btn",
          onClick: () => hass.callService("media_player", "media_previous_track", { entity_id: activeId }),
          "aria-label": "Previous track",
        }, h(SvgIcon, { d: ICONS.prev, size: 18 })),
        h("button", {
          type: "button", className: "np-play-btn",
          onClick: () => { haptic(12); hass.callService("media_player", "media_play_pause", { entity_id: activeId }); },
          "aria-label": isPlaying ? "Pause" : "Play",
        },
          h(SvgIcon, { d: isPlaying ? ICONS.pause : ICONS.play, size: 20 }),
          h("span", { className: "label-lg" }, isPlaying ? "Pause" : "Play")
        ),
        h("button", {
          type: "button", className: "sq-md-btn",
          onClick: () => hass.callService("media_player", "media_next_track", { entity_id: activeId }),
          "aria-label": "Next track",
        }, h(SvgIcon, { d: ICONS.next, size: 18 })),
        h("button", {
          type: "button", className: `sq-md-btn ${repeatMode !== "off" ? "is-blue" : ""}`,
          onClick: () => hass.callService("media_player", "repeat_set", { entity_id: activeId, repeat: repeatMode === "off" ? "all" : "off" }),
          "aria-label": "Repeat",
        }, h(SvgIcon, { d: ICONS.repeat, size: 16 }))
      ),
      h("div", { className: "np-vol-wrap", "data-stop-lp": "true" },
        h("div", { className: "cell-top" },
          h("span", { className: "label-sm txt-muted" }, "Volume"),
          h("span", { className: "mono-sm" }, `${shownVol}%`)
        ),
        h(SafeSlider, {
          value: shownVol, variant: "blue", label: "Master volume",
          onPreview: setDragVol,
          onCommit: (v) => { setDragVol(v); setTimeout(() => setDragVol(null), 600); hass.callService("media_player", "volume_set", { entity_id: activeId, volume_level: v / 100 }); },
        })
      )
    ),

    h("section", { className: "stack-sm" },
      h("div", { className: "sec-head" },
        h("h2", { className: "sec-title" }, isPlaying ? "Speakers · tap to join/leave" : "Speakers · tap to target"),
        focusId !== MA_GROUP && !isPlaying && h("button", {
          type: "button", className: "link-mono", onClick: () => setFocusId(MA_GROUP),
        }, "Whole House")
      ),
      h("div", { className: "grid-2" },
        MA_SPEAKERS.map((sp) =>
          h(SpeakerCard, {
            key: sp.id, hass, sp,
            isJoined: joinedSet.has(sp.id),
            isFocused: !isPlaying && focusId === sp.id,
            onToggle: () => toggleSpeaker(sp.id),
            onHold: () => onOpenSheet({ type: "media", entityId: sp.id, title: sp.name }),
          })
        )
      )
    ),

    h("section", { className: "stack-sm" },
      h("div", { className: "sec-head" },
        h("h2", { className: "sec-title" }, "Favourited playlists"),
        h("button", { type: "button", className: "link-mono", onClick: loadPlaylists }, loadingPl ? "Syncing…" : "Refresh")
      ),
      playlists.length > 0
        ? h("div", { className: "stack-sm" },
            playlists.map((pl) =>
              h(PlaylistCard, {
                key: pl.uri, pl,
                onPlay: () => {
                  haptic(12);
                  hass.callService("music_assistant", "play_media", {
                    entity_id: activeId, media_id: pl.uri, media_type: "playlist", enqueue: "replace",
                  });
                },
                onHold: () => onOpenSheet({ type: "playlist", playlist: pl, targetId: activeId, targetName: activeName }),
              })
            )
          )
        : h("div", { className: "b-cell-idle empty-box body-md txt-muted" },
            loadingPl ? "Loading favourited playlists from Music Assistant…" : "No favourited playlists found yet — favourite a playlist in Music Assistant and tap Refresh."
          )
    ),

    h("section", { className: "stack-sm" },
      h("h2", { className: "sec-title" }, "TV"),
      h("button", { type: "button", className: `row-card ${tvOn ? "b-cell-ink" : "b-cell-idle"}`, ...lpTv },
        h("div", { className: "row-card-left" },
          h(SvgIcon, { d: ICONS.tv, size: 20 }),
          h("div", null,
            h("div", { className: "title-md" }, "Living Room TV (Shield)"),
            h("div", { className: "mono-sm opacity-85" }, tvOn ? "Active · Hold for D-pad" : "Standby · Hold for D-pad")
          )
        ),
        h("span", { className: `dot ${tvOn ? "dot-yellow" : "dot-off"}` })
      )
    )
  );
};

/* ---------------- ROOM & CLIMATE DATA (LIVE HA ENTITIES) ---------------- */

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
      { id: "scene.living_room_chilled", name: "Chilled" },
      { id: "scene.living_room_bright", name: "Bright" },
      { id: "scene.warm_dim_gradient", name: "Warm Dim" },
      { id: "scene.bookcase_red_shift", name: "Red Shift" },
      { id: "scene.ukraine", name: "Ukraine" },
      { id: "scene.living_room_off", name: "Living Off" },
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
      { id: "scene.bedroom_off", name: "Bedroom Off" },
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
  { id: "climate.roommind_living_room", name: "Living Room", short: "Living" },
  { id: "climate.roommind_bathroom", name: "Bathroom", short: "Bath" },
  { id: "climate.roommind_bedroom", name: "Bedroom", short: "Bedroom" },
  { id: "climate.roommind_kitchen", name: "Kitchen", short: "Kitchen" },
  { id: "climate.roommind_hall", name: "Hall", short: "Hall" },
  { id: "climate.roommind_maya_s_room", name: "Maya's", short: "Maya's" },
];

const shortWeatherCond = (raw) => {
  const c = (raw || "unknown").toLowerCase();
  return {
    "partlycloudy": "Partly cloudy",
    "clear-night": "Clear",
    "lightning-rainy": "Storm",
    "snowy-rainy": "Sleet",
    "windy-variant": "Windy",
  }[c] || (c.charAt(0).toUpperCase() + c.slice(1).replace(/-/g, " "));
};

/* ---------------- MAIN BAUHAUS APP ---------------- */

const PhoneBauhausApp = ({ hass, onMoreInfo, onToggleMenu }) => {
  const [tab, setTab] = useState("home");
  const [roomId, setRoomId] = useState("living");
  const [sheet, setSheet] = useState(null);
  const [now, setNow] = useState(() => new Date());
  const [theme, setTheme] = useState(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("pb_theme");
      if (q === "light" || q === "dark") return q;
      return localStorage.getItem("pb_theme") || "light";
    } catch (_) { return "light"; }
  });

  const toggleTheme = () => {
    haptic(10);
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try { localStorage.setItem("pb_theme", next); } catch (_) {}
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
      const bg = theme === "dark" ? "#131312" : "#FCF9F5";
      document.documentElement.style.backgroundColor = bg;
      document.body.style.backgroundColor = bg;
    } catch (_) {}
  }, [theme]);

  const rootRef = useRef(null);
  useEffect(() => {
    const host = rootRef.current?.getRootNode?.()?.host;
    if (host) host.scrollTop = 0;
  }, [tab, roomId]);

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const dateStr = now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });

  // Live States
  const alexHome = hass?.states?.["person.alex"]?.state === "home";
  const samHome = hass?.states?.["person.sam"]?.state === "home";
  const powerRaw = parseFloat(hass?.states?.["sensor.shelley_em_channel_1_power"]?.state);
  const powerW = isNaN(powerRaw) ? "-- W" : `${Math.round(powerRaw)} W`;
  const highPower = !isNaN(powerRaw) && powerRaw > 1200;

  const lockSt = hass?.states?.["lock.front_entrance"]?.state;
  const isLocked = lockSt === "locked";
  const camState = hass?.states?.["camera.front_door_2"]?.state || "idle";

  const tvSt = hass?.states?.["remote.shield"];
  const tvOn = tvSt?.state === "on";
  const tvActivity = tvSt?.attributes?.current_activity;

  const blindsSt = hass?.states?.["cover.living_room_blinds"];
  const blindsPos = blindsSt?.attributes?.current_position != null ? Number(blindsSt.attributes.current_position) : (blindsSt?.state === "open" ? 100 : 0);

  const cleanerOn = hass?.states?.["input_boolean.cleaner_mode"]?.state === "on";
  const vacOn = hass?.states?.["switch.roommind_vacation"]?.state === "on";
  const dehumOn = hass?.states?.["switch.dehumidifier_switch"]?.state === "on";

  const roomLightsAll = ROOMS.flatMap((r) => r.lights);
  const litCount = roomLightsAll.filter((l) => hass?.states?.[l.id]?.state === "on").length;

  // Climates & Weather
  const getClim = (id) => {
    const s = hass?.states?.[id];
    const cur = s?.attributes?.current_temperature;
    const tgt = s?.attributes?.temperature;
    const mode = s?.state || "off";
    const heating = s?.attributes?.hvac_action === "heating";
    return {
      cur: cur != null ? `${Number(cur).toFixed(1)}°` : "--°",
      tgt: tgt != null ? `${Number(tgt).toFixed(1)}°` : "--°",
      heating,
      isOff: mode === "off",
      statusTxt: mode === "off" ? "Off" : heating ? `Heat ${tgt != null ? Number(tgt).toFixed(1) + "°" : ""}` : `Idle ${tgt != null ? Number(tgt).toFixed(1) + "°" : ""}`,
    };
  };

  const livingClim = getClim("climate.roommind_living_room");
  const bathClim = getClim("climate.roommind_bathroom");
  const bedClim = getClim("climate.roommind_bedroom");
  const kitClim = getClim("climate.roommind_kitchen");
  const hallClim = getClim("climate.roommind_hall");
  const jasClim = getClim("climate.roommind_maya_s_room");

  const heatingCount = ALL_CLIMATES.filter((c) => hass?.states?.[c.id]?.attributes?.hvac_action === "heating").length;
  const validTemps = ALL_CLIMATES.map((c) => Number(hass?.states?.[c.id]?.attributes?.current_temperature)).filter((n) => !isNaN(n));
  const avgTemp = validTemps.length ? (validTemps.reduce((a, b) => a + b, 0) / validTemps.length).toFixed(1) : "--";

  const wxSt = hass?.states?.["weather.home_2"];
  const wxTemp = wxSt?.attributes?.temperature != null ? `${Number(wxSt.attributes.temperature).toFixed(1)}°` : "--°";
  const wxCond = shortWeatherCond(wxSt?.state);

  // Now Playing summary for Home bento
  const wholeSt = hass?.states?.[MA_GROUP];
  const playingSpk = MA_SPEAKERS.find((s) => hass?.states?.[s.id]?.state === "playing");
  const npId = wholeSt?.state === "playing" ? MA_GROUP : (playingSpk ? playingSpk.id : MA_GROUP);
  const npSt = hass?.states?.[npId];
  const npPlaying = npSt?.state === "playing";
  const npTitle = npSt?.attributes?.media_title || (npPlaying ? "Playing" : "Music");
  const npArtist = npSt?.attributes?.media_artist || (npPlaying ? "Playing" : "Tap for Media");

  // Long-press handlers
  const lpAlex = useLongPress(() => setSheet({ type: "generic", entityId: "person.alex", title: "Alex" }), () => setSheet({ type: "generic", entityId: "person.alex", title: "Alex" }));
  const lpSam = useLongPress(() => setSheet({ type: "generic", entityId: "person.sam", title: "Sam" }), () => setSheet({ type: "generic", entityId: "person.sam", title: "Sam" }));
  const lpPower = useLongPress(() => setSheet({ type: "generic", entityId: "sensor.shelley_em_channel_1_power", title: "Live power" }), () => setSheet({ type: "generic", entityId: "sensor.shelley_em_channel_1_power", title: "Live power" }));

  const lpLivingHero = useLongPress(
    () => setSheet({ type: "climate", entityId: "climate.roommind_living_room", title: "Living Room" }),
    () => setTab("climate")
  );
  const lpLock = useLongPress(
    () => setSheet({ type: "lock" }),
    () => hass.callService("lock", isLocked ? "unlock" : "lock", { entity_id: "lock.front_entrance" })
  );
  const lpCam = useLongPress(() => setSheet({ type: "camera" }), () => setSheet({ type: "camera" }));
  const lpLightsCount = useLongPress(
    () => setSheet({ type: "generic", entityId: "light.all_house_lights", title: "All house lights" }),
    () => setTab("rooms")
  );
  const lpBlinds = useLongPress(
    () => setSheet({ type: "blinds" }),
    () => hass.callService("cover", "set_cover_position", { entity_id: "cover.living_room_blinds", position: blindsPos > 0 ? 0 : 100 })
  );
  const lpTv = useLongPress(
    () => setSheet({ type: "tv" }),
    () => hass.callService("remote", "toggle", { entity_id: "remote.shield" })
  );
  const lpMediaBento = useLongPress(
    () => setSheet({ type: "media", entityId: npId, title: "Now Playing" }),
    () => setTab("media")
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

  const openClim = (id, title) => () => { haptic(8); setSheet({ type: "climate", entityId: id, title }); };
  const activeRoom = ROOMS.find((r) => r.id === roomId) || ROOMS[0];

  const dockTabs = [
    { id: "home", label: "Home", icon: "home" },
    { id: "rooms", label: "Rooms", icon: "rooms" },
    { id: "climate", label: "Climate", icon: "climate" },
    { id: "media", label: "Media", icon: "media" },
  ];

  return h("div", { ref: rootRef, className: `pb-root ${theme === "dark" ? "theme-dark" : ""}` },

    /* Sticky Architectural Header */
    h("header", { className: "pb-header" },
      h("div", { className: "head-left" },
        h("button", {
          type: "button",
          className: `menu-btn ${kioskOff ? "is-kiosk-off" : ""}`,
          title: "Tap for HA menu · Hold to toggle kiosk mode",
          "aria-label": "Home Assistant menu",
          ...lpMenu,
        }, h(SvgIcon, { d: ICONS.menu, size: 18 })),
        h("div", { className: "clock-wrap" },
          h("span", { className: "mono-lg clock-val" }, `${hh}:${mm}`),
          h("span", { className: "mono-sm txt-muted" }, dateStr)
        )
      ),
      h("div", { className: "head-right" },
        h("button", {
          type: "button",
          className: "theme-btn",
          onClick: toggleTheme,
          "aria-label": theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        }, h(SvgIcon, { d: theme === "dark" ? ICONS.sun : ICONS.moon, size: 16 })),
        h("button", { type: "button", className: "presence-chip", ...lpAlex },
          h("span", { className: `dot ${alexHome ? "dot-blue" : "dot-off"}` }),
          h("span", { className: "label-sm" }, "Alex")
        ),
        h("button", { type: "button", className: "presence-chip", ...lpSam },
          h("span", { className: `dot ${samHome ? "dot-blue" : "dot-off"}` }),
          h("span", { className: "label-sm" }, "Sam")
        ),
        h("button", { type: "button", className: `power-chip ${highPower ? "is-high" : ""}`, ...lpPower },
          h(SvgIcon, { d: ICONS.bolt, size: 15 }),
          h("span", { className: "mono-sm" }, powerW)
        )
      )
    ),

    /* Main Content */
    h("main", { className: "pb-main" },

      /* TAB 1: HOME (BENTO BOX GRID) */
      tab === "home" && h("div", { className: "stack-md" },

        /* Primary 6-col Bento Grid */
        h("section", { "aria-label": "Home bento overview", className: "bento-grid" },

          /* 3x2 Hero Climate Bento Cell */
          h("button", { type: "button", className: "bento-cell col-3 row-2 b-cell-strong", ...lpLivingHero },
            h("div", { className: "cell-top" },
              h("span", { className: "label-sm uppercase txt-muted" }, "Living"),
              h("span", { className: `dot-lg ${livingClim.heating ? "dot-red" : "dot-off"}` })
            ),
            h("div", { className: "hero-mid" },
              h("span", { className: "display-temp" }, livingClim.cur),
              h("span", { className: `tag-mono ${livingClim.heating ? "tag-red" : "tag-muted"}` }, livingClim.statusTxt)
            ),
            h("div", { className: "hero-foot" },
              h("span", { className: "mono-sm txt-muted" }, `${avgTemp}° avg`),
              h(SvgIcon, { d: ICONS.arrowRight, size: 16, color: "var(--primary)" })
            )
          ),

          /* Front Door Bento Cell (3x1) */
          h("button", { type: "button", className: `bento-cell col-3 row-1 ${!isLocked ? "b-cell-red" : "b-cell-strong"}`, ...lpLock },
            h("div", { className: "cell-top" },
              h(SvgIcon, { d: isLocked ? ICONS.lock : ICONS.unlock, size: 19, color: isLocked ? "var(--secondary)" : "var(--on-primary-container)" }),
              h("span", { className: `dot ${isLocked ? "dot-blue" : "dot-yellow"}` })
            ),
            h("div", null,
              h("div", { className: "title-md" }, "Front door"),
              h("div", { className: `mono-sm ${isLocked ? "txt-muted" : "opacity-90"}` }, isLocked ? "Locked · Hold" : "Unlocked · Hold")
            )
          ),

          /* Door Cam Bento Cell (3x1) */
          h("button", { type: "button", className: "bento-cell col-3 row-1 b-cell-strong", ...lpCam },
            h("div", { className: "cell-top" },
              h(SvgIcon, { d: ICONS.camera, size: 19 }),
              h("span", { className: `dot ${camState === "recording" ? "dot-red" : "dot-blue"}` })
            ),
            h("div", null,
              h("div", { className: "title-md" }, "Door cam"),
              h("div", { className: "mono-sm txt-muted" }, camState === "recording" ? "Live · Tap" : "Idle · Tap")
            )
          ),

          /* All Off Action Cell (4x1) */
          h("button", {
            type: "button",
            className: `bento-cell-row col-4 row-1 ${litCount > 0 || tvOn ? "b-cell-red" : "b-cell-idle"}`,
            onClick: () => {
              haptic(14);
              hass.callService("light", "turn_off", { entity_id: roomLightsAll.map((l) => l.id) });
              hass.callService("remote", "turn_off", { entity_id: "remote.shield" });
            },
          },
            h("div", { className: "row-card-left min-w-0" },
              h("div", { className: "icon-sq-white" }, h(SvgIcon, { d: ICONS.power, size: 18, color: "#1C1C1A" })),
              h("div", { className: "min-w-0" },
                h("div", { className: "title-md" }, "All off"),
                h("div", { className: "mono-sm trunc opacity-90" },
                  litCount > 0 || tvOn
                    ? `${litCount} light${litCount === 1 ? "" : "s"}${tvOn ? " · Shield" : ""}`
                    : "Everything off"
                )
              )
            ),
            h("span", { className: `dot ${litCount > 0 || tvOn ? "dot-white" : "dot-off"}` })
          ),

          /* Lights Counter Cell (2x1) */
          h("button", { type: "button", className: `bento-cell col-2 row-1 ${litCount > 0 ? "b-cell-yellow" : "b-cell-idle"}`, ...lpLightsCount },
            h("div", { className: "cell-top" },
              h(SvgIcon, { d: ICONS.bulb, size: 17 }),
              h(SvgIcon, { d: ICONS.arrowRight, size: 15 })
            ),
            h("div", null,
              h("div", { className: "mono-lg" }, `${litCount} on`),
              h("div", { className: "label-sm" }, "Lights")
            )
          ),

          /* Vertical Tall Blinds Cell (2x2) */
          h("button", { type: "button", className: "bento-cell col-2 row-2 b-cell-strong", ...lpBlinds },
            h("div", { className: "cell-top" },
              h(SvgIcon, { d: blindsPos > 0 ? ICONS.blindsOpen : ICONS.blinds, size: 18, color: "var(--secondary)" }),
              h("span", { className: "mono-sm txt-secondary" }, blindsPos === 0 ? "0%" : `${blindsPos}%`)
            ),
            h("div", { className: "blinds-meter-wrap" },
              h("div", { className: "blinds-meter" },
                h("div", { className: "blinds-meter-fill", style: { height: `${blindsPos}%` } })
              )
            ),
            h("div", null,
              h("div", { className: "title-md" }, "Blinds"),
              h("div", { className: "mono-sm txt-muted" }, "Living · Hold")
            )
          ),

          /* Living Room TV Cell (4x1) */
          h("button", { type: "button", className: `bento-cell-row col-4 row-1 ${tvOn ? "b-cell-ink" : "b-cell-idle"}`, ...lpTv },
            h("div", { className: "row-card-left min-w-0" },
              h(SvgIcon, { d: ICONS.tv, size: 19 }),
              h("div", { className: "min-w-0" },
                h("div", { className: "title-md trunc" }, "Living Room TV"),
                h("div", { className: "mono-sm trunc opacity-85" }, tvOn ? `${tvActivity || "Shield"} · On` : "Standby · Hold")
              )
            ),
            h("span", { className: `dot-lg ${tvOn ? "dot-yellow" : "dot-off"}` })
          ),

          /* Now Playing Cobalt Cell (4x1) */
          h("button", { type: "button", className: `bento-cell-row col-4 row-1 ${npPlaying ? "b-cell-blue" : "b-cell-strong"}`, ...lpMediaBento },
            h("div", { className: "row-card-left min-w-0" },
              h("div", { className: "icon-sq-white" }, h(SvgIcon, { d: ICONS.media, size: 18, color: "#1C1C1A" })),
              h("div", { className: "min-w-0" },
                h("div", { className: "title-md trunc" }, npTitle),
                h("div", { className: `mono-sm trunc ${npPlaying ? "opacity-90" : "txt-muted"}` }, npPlaying ? `${npArtist} · Playing` : npArtist)
              )
            ),
            h("span", {
              "data-stop-lp": "true",
              className: "np-mini-ctrl",
              onClick: (e) => { e.stopPropagation(); haptic(10); hass.callService("media_player", "media_play_pause", { entity_id: npId }); },
              role: "button",
              "aria-label": npPlaying ? "Pause music" : "Play music",
            }, h(SvgIcon, { d: npPlaying ? ICONS.pause : ICONS.play, size: 19 }))
          )
        ),

        /* RoomMind Asymmetric Bento Section */
        h("section", { className: "stack-sm" },
          h("div", { className: "sec-head" },
            h("h2", { className: "sec-title" }, "RoomMind · climate zones"),
            h("span", { className: "mono-sm txt-primary" }, heatingCount > 0 ? `${heatingCount} heating` : "All idle")
          ),
          h("div", { className: "bento-zones" },
            /* Bathroom (3 cols) */
            h("button", {
              type: "button",
              className: `zone-h col-3 ${bathClim.heating ? "b-cell-strong" : "b-cell-idle"}`,
              onClick: openClim("climate.roommind_bathroom", "Bathroom"),
            },
              h("div", null,
                h("div", { className: "zone-lbl" },
                  h("span", { className: `dot ${bathClim.heating ? "dot-red" : "dot-off"}` }),
                  h("span", { className: "label-sm" }, "Bath")
                ),
                h("div", { className: `mono-sm mt-xs ${bathClim.heating ? "txt-primary" : "txt-muted"}` }, bathClim.statusTxt)
              ),
              h("span", { className: "mono-lg" }, bathClim.cur)
            ),

            /* Outside Weather (3 cols) */
            h("button", {
              type: "button",
              className: "zone-h col-3 b-cell-idle",
              onClick: () => { haptic(8); setSheet({ type: "weather" }); },
            },
              h("div", { className: "min-w-0" },
                h("div", { className: "zone-lbl" },
                  h("span", { className: "dot dot-off" }),
                  h("span", { className: "label-sm" }, "Outside")
                ),
                h("div", { className: "mono-sm mt-xs txt-secondary trunc" }, wxCond)
              ),
              h("span", { className: "mono-lg txt-secondary" }, wxTemp)
            ),

            /* Bedroom, Kitchen, Hall (2 cols each) */
            [
              { id: "climate.roommind_bedroom", name: "Bedroom", c: bedClim },
              { id: "climate.roommind_kitchen", name: "Kitchen", c: kitClim },
              { id: "climate.roommind_hall", name: "Hall", c: hallClim },
            ].map((z) =>
              h("button", {
                key: z.id, type: "button",
                className: `zone-v col-2 ${z.c.heating ? "b-cell-strong" : "b-cell-idle"}`,
                onClick: openClim(z.id, z.name),
              },
                h("span", { className: "label-sm" }, z.name),
                h("div", null,
                  h("div", { className: "mono-lg" }, z.c.cur),
                  h("div", { className: `mono-sm ${z.c.heating ? "txt-primary" : "txt-muted"}` }, z.c.statusTxt)
                )
              )
            ),

            /* Maya's (6 cols full-width bar) */
            h("button", {
              type: "button",
              className: `zone-h col-6 ${jasClim.heating ? "b-cell-strong" : "b-cell-idle"}`,
              onClick: openClim("climate.roommind_maya_s_room", "Maya's room"),
            },
              h("div", { className: "zone-lbl" },
                h("span", { className: `dot ${jasClim.heating ? "dot-red" : "dot-off"}` }),
                h("span", { className: "label-lg" }, "Maya's")
              ),
              h("div", { className: "zone-bar-right" },
                h("span", { className: `mono-sm ${jasClim.heating ? "txt-primary" : "txt-muted"}` }, jasClim.statusTxt),
                h("span", { className: "mono-lg" }, jasClim.cur)
              )
            )
          )
        ),

        /* Modes & Utilities Bento Row */
        h("section", { className: "stack-sm" },
          h("h2", { className: "sec-title" }, "Modes & utilities"),
          h("div", { className: "bento-zones" },
            h("button", { type: "button", className: `mode-cell col-2 ${cleanerOn ? "b-cell-strong" : "b-cell-idle"}`, ...lpCleaner },
              h("div", { className: "cell-top" },
                h(SvgIcon, { d: ICONS.broom, size: 17, color: cleanerOn ? "var(--ink)" : "var(--ink-var)" }),
                h("span", { className: `dot ${cleanerOn ? "dot-yellow" : "dot-off"}` })
              ),
              h("div", null,
                h("div", { className: "label-lg" }, "Cleaner"),
                h("div", { className: "mono-sm txt-muted" }, cleanerOn ? "Active" : "Off")
              )
            ),
            h("button", { type: "button", className: `mode-cell col-2 ${vacOn ? "b-cell-strong" : "b-cell-idle"}`, ...lpVac },
              h("div", { className: "cell-top" },
                h(SvgIcon, { d: ICONS.plane, size: 17, color: vacOn ? "var(--ink)" : "var(--ink-var)" }),
                h("span", { className: `dot ${vacOn ? "dot-red" : "dot-off"}` })
              ),
              h("div", null,
                h("div", { className: "label-lg" }, "Vacation"),
                h("div", { className: "mono-sm txt-muted" }, vacOn ? "Active" : "Off")
              )
            ),
            h("button", { type: "button", className: `mode-cell col-2 ${dehumOn ? "b-cell-strong" : "b-cell-idle"}`, ...lpDehum },
              h("div", { className: "cell-top" },
                h(SvgIcon, { d: ICONS.drop, size: 17, color: dehumOn ? "var(--ink)" : "var(--ink-var)" }),
                h("span", { className: `dot ${dehumOn ? "dot-blue" : "dot-off"}` })
              ),
              h("div", null,
                h("div", { className: "label-lg" }, "Shed dry"),
                h("div", { className: "mono-sm txt-muted" }, dehumOn ? "Running" : "Off")
              )
            )
          )
        )
      ),

      /* TAB 2: ROOMS */
      tab === "rooms" && h("div", { className: "stack-lg" },
        h("div", { className: "room-tabs-box", role: "tablist", "aria-label": "Select room" },
          h("div", { className: "room-tabs-scroll" },
            ROOMS.map((r) => {
              const onCount = r.lights.filter((l) => hass?.states?.[l.id]?.state === "on").length;
              const isSel = roomId === r.id;
              return h("button", {
                key: r.id, type: "button", role: "tab", "aria-selected": String(isSel),
                className: `room-tab ${isSel ? "is-sel" : ""}`,
                onClick: () => { haptic(8); setRoomId(r.id); },
              },
                h("span", { className: "label-lg" }, r.name),
                onCount > 0 && h("span", { className: "dot dot-yellow" })
              );
            })
          )
        ),

        activeRoom.lights.length > 0 && h("section", { className: "stack-sm" },
          h("h2", { className: "sec-title" }, `Lights · ${activeRoom.name} (hold for full control)`),
          h("div", { className: "stack-sm" },
            activeRoom.lights.map((l) => h(LightCard, { key: l.id, hass, entityId: l.id, label: l.name, defaultCt: l.defaultCt, onOpenSheet: setSheet }))
          )
        ),

        activeRoom.hasBlinds && h("div", { className: "grid-2" },
          h("button", { type: "button", className: "bento-cell b-cell-strong", ...lpBlinds },
            h("div", { className: "cell-top" },
              h(SvgIcon, { d: blindsPos > 0 ? ICONS.blindsOpen : ICONS.blinds, size: 18, color: "var(--secondary)" }),
              h("span", { className: "mono-sm txt-secondary" }, `${blindsPos}%`)
            ),
            h("div", null,
              h("div", { className: "title-md" }, "Blinds"),
              h("div", { className: "mono-sm txt-muted" }, "Hold for left/right")
            )
          ),
          h("button", { type: "button", className: `bento-cell ${tvOn ? "b-cell-ink" : "b-cell-idle"}`, ...lpTv },
            h("div", { className: "cell-top" },
              h(SvgIcon, { d: ICONS.tv, size: 18 }),
              h("span", { className: `dot ${tvOn ? "dot-yellow" : "dot-off"}` })
            ),
            h("div", null,
              h("div", { className: "title-md" }, "Living TV"),
              h("div", { className: "mono-sm opacity-85" }, tvOn ? "Active · Hold" : "Standby · Hold")
            )
          )
        ),

        activeRoom.switches && h("div", { className: "stack-sm" },
          activeRoom.switches.map((sw) => h(SwitchCard, { key: sw.id, hass, sw, onOpenSheet: setSheet }))
        ),

        activeRoom.climate && h("section", { className: "stack-sm" },
          h("h2", { className: "sec-title" }, "Climate"),
          h(ClimateActionCard, { hass, entityId: activeRoom.climate, label: `${activeRoom.name} climate`, onOpenSheet: setSheet })
        ),

        activeRoom.media && h("section", { className: "stack-sm" },
          h("h2", { className: "sec-title" }, "Speaker"),
          h(MediaMiniCard, { hass, entityId: activeRoom.media.id, label: activeRoom.media.name, onOpenSheet: setSheet })
        ),

        activeRoom.scenes && h("section", { className: "stack-sm" },
          h("h2", { className: "sec-title" }, "Scenes"),
          h("div", { className: "grid-2" },
            activeRoom.scenes.map((sc) =>
              h("button", {
                key: sc.id, type: "button", className: "scene-btn b-cell-strong label-lg",
                onClick: () => { haptic(10); hass.callService("scene", "turn_on", { entity_id: sc.id }); },
              }, sc.name)
            )
          )
        )
      ),

      /* TAB 3: CLIMATE */
      tab === "climate" && h("div", { className: "stack-lg" },
        h("div", { className: "grid-3" },
          h("div", { className: "b-cell-strong stat-box" },
            h("span", { className: "label-sm txt-muted" }, "House avg"),
            h("span", { className: "mono-lg" }, `${avgTemp}°`)
          ),
          h("div", { className: `${heatingCount > 0 ? "b-cell-red" : "b-cell-strong"} stat-box` },
            h("span", { className: "label-sm" }, "Radiators"),
            h("span", { className: "mono-lg" }, heatingCount > 0 ? `${heatingCount} on` : "Idle")
          ),
          h("button", {
            type: "button", className: "b-cell-strong stat-box text-left",
            onClick: () => { haptic(8); setSheet({ type: "weather" }); },
          },
            h("span", { className: "label-sm txt-muted" }, "Outside"),
            h("span", { className: "mono-lg txt-secondary" }, wxTemp)
          )
        ),
        h("div", { className: "stack-md" },
          ALL_CLIMATES.map((c) => h(ClimateActionCard, { key: c.id, hass, entityId: c.id, label: c.name, onOpenSheet: setSheet }))
        )
      ),

      /* TAB 4: MEDIA */
      tab === "media" && h(MusicAssistantView, { hass, tvOn, lpTv, onOpenSheet: setSheet })
    ),

    /* Fixed 4-Tab Bauhaus Bottom Dock */
    h("nav", { className: "pb-dock", "aria-label": "Dashboard sections" },
      dockTabs.map((t) => {
        const isCur = tab === t.id;
        return h("button", {
          key: t.id, type: "button", role: "tab", "aria-selected": String(isCur),
          className: `dock-tab ${isCur ? "is-cur" : ""}`,
          onClick: () => { haptic(8); setTab(t.id); },
        },
          h(SvgIcon, { d: ICONS[t.icon], size: 20 }),
          h("span", { className: "label-sm" }, t.label)
        );
      })
    ),

    /* Sheets */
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

/* ---------------- BAUHAUS BENTO STYLES ---------------- */

const STYLES = `
:host {
  --b-red: #D93829;
  --b-blue: #1D56A3;
  --b-yellow: #E5A910;

  --bg: #FCF9F5;
  --surface: #FCF9F5;
  --surface-lowest: #FFFFFF;
  --surface-low: #F6F3EF;
  --surface-mid: #F0EDEA;
  --surface-high: #EBE8E4;
  --surface-highest: #E5E2DE;
  --surface-dim: #DCDAD6;
  --ink: #1C1C1A;
  --ink-var: #5B403C;
  --primary: #B51D13;
  --on-primary: #FFFFFF;
  --primary-container: #D93829;
  --on-primary-container: #FFFCFF;
  --secondary: #275DAB;
  --on-secondary: #FFFFFF;
  --outline: #8B6C68;
  --outline-var: #C9C6C3;

  --font-display: "Space Grotesk", sans-serif;
  --font-body: "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: "Space Mono", ui-monospace, Menlo, Consolas, monospace;

  position: fixed;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-body);
  overscroll-behavior: none;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

* { box-sizing: border-box; }
button { font: inherit; color: inherit; }
.min-w-0 { min-width: 0; }
.flex-1 { flex: 1; }
.trunc { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.uppercase { text-transform: uppercase; letter-spacing: 0.05em; }
.text-left { text-align: left; }
.opacity-85 { opacity: 0.85; }
.opacity-90 { opacity: 0.9; }
.mt-xs { margin-top: 4px; }

.pb-root {
  position: relative;
  width: 100%;
  max-width: 540px;
  margin: 0 auto;
  min-height: 100dvh;
  background: var(--bg);
  color: var(--ink);
  padding-bottom: calc(84px + env(safe-area-inset-bottom, 0px));
}

.pb-root.theme-dark {
  --bg: #131312;
  --surface: #131312;
  --surface-lowest: #0E0E0C;
  --surface-low: #1C1C1A;
  --surface-mid: #20201E;
  --surface-high: #2A2A28;
  --surface-highest: #353532;
  --surface-dim: #2A2A28;
  --ink: #E5E2DE;
  --ink-var: #E4BEB8;
  --primary: #FFB4A8;
  --on-primary: #690001;
  --primary-container: #D93829;
  --on-primary-container: #FFFCFF;
  --secondary: #ABC7FF;
  --on-secondary: #002F65;
  --outline: #AB8984;
  --outline-var: #474744;
}

/* Typography */
.display-temp {
  font-family: var(--font-display);
  font-size: 32px;
  line-height: 34px;
  letter-spacing: -0.75px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.headline-md { font-family: var(--font-display); font-size: 18px; line-height: 24px; letter-spacing: -0.25px; font-weight: 600; }
.title-md { font-family: var(--font-body); font-size: 15px; line-height: 20px; letter-spacing: -0.1px; font-weight: 600; }
.body-md { font-family: var(--font-body); font-size: 14px; line-height: 20px; font-weight: 400; }
.label-lg { font-family: var(--font-body); font-size: 13px; line-height: 16px; letter-spacing: 0.2px; font-weight: 600; }
.label-sm { font-family: var(--font-body); font-size: 12px; line-height: 16px; letter-spacing: 0.4px; font-weight: 600; }
.mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
.mono-lg { font-family: var(--font-mono); font-size: 21px; line-height: 25px; letter-spacing: -0.5px; font-weight: 700; font-variant-numeric: tabular-nums; }
.mono-md { font-family: var(--font-mono); font-size: 13px; line-height: 18px; font-weight: 400; font-variant-numeric: tabular-nums; }
.mono-sm { font-family: var(--font-mono); font-size: 11.5px; line-height: 16px; letter-spacing: 0.1px; font-weight: 400; font-variant-numeric: tabular-nums; }

.txt-muted { color: var(--ink-var); }
.txt-primary { color: var(--primary); }
.txt-secondary { color: var(--secondary); }

/* Header */
.pb-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--surface);
  border-bottom: 2px solid var(--ink);
  padding: calc(10px + env(safe-area-inset-top, 0px)) 16px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.head-left { display: flex; align-items: center; gap: 10px; }
.head-right { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; justify-content: flex-end; }
.clock-wrap { display: flex; flex-direction: column; }
.clock-val { font-size: 20px; line-height: 22px; }

.menu-btn {
  width: 38px; height: 38px; flex-shrink: 0;
  background: var(--surface-lowest); color: var(--ink);
  border: 2px solid var(--ink); border-radius: 0;
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.theme-dark .menu-btn { background: var(--surface-low); }
.menu-btn.is-kiosk-off { background: var(--b-yellow); color: #1C1C1A; }
.menu-btn:active, .theme-btn:active, .presence-chip:active, .power-chip:active { opacity: 0.8; }

.theme-btn {
  width: 34px; height: 34px; flex-shrink: 0;
  background: var(--surface-lowest); color: var(--ink);
  border: 2px solid var(--ink); border-radius: 0;
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.theme-dark .theme-btn { background: var(--surface-low); }

.presence-chip {
  height: 34px; padding: 0 7px;
  background: var(--surface-lowest); color: var(--ink);
  border: 1px solid var(--ink); border-radius: 0;
  display: inline-flex; align-items: center; gap: 5px; cursor: pointer;
}
.theme-dark .presence-chip { background: var(--surface-low); }

.power-chip {
  height: 34px; padding: 0 8px;
  background: var(--b-yellow); color: #1C1C1A;
  border: 2px solid var(--ink); border-radius: 0;
  display: inline-flex; align-items: center; gap: 4px; cursor: pointer;
}
.power-chip.is-high { background: var(--b-red); color: #FFFFFF; }

/* Main & Stacks */
.pb-main { padding: 14px 16px 20px; }
.stack-sm { display: flex; flex-direction: column; gap: 8px; }
.stack-md { display: flex; flex-direction: column; gap: 14px; }
.stack-lg { display: flex; flex-direction: column; gap: 16px; }
.sec-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.sec-title {
  margin: 0;
  font-family: var(--font-body);
  font-size: 11.5px; line-height: 16px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.06em;
  color: var(--ink-var);
}
.link-mono {
  background: transparent; border: 0; padding: 2px 4px; cursor: pointer;
  font-family: var(--font-mono); font-size: 12px; color: var(--primary);
}

/* Grids */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  grid-auto-rows: minmax(86px, auto);
}
.bento-zones {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  align-items: stretch;
}
.grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }

.col-2 { grid-column: span 2; }
.col-3 { grid-column: span 3; }
.col-4 { grid-column: span 4; }
.col-6 { grid-column: span 6; }
.row-1 { grid-row: span 1; }
.row-2 { grid-row: span 2; }

/* Bauhaus Surface Variants */
.b-cell-strong {
  background: var(--surface-lowest);
  color: var(--ink);
  border: 2px solid var(--ink);
  border-radius: 0;
}
.theme-dark .b-cell-strong { background: var(--surface-low); }

.b-cell-idle {
  background: var(--surface-low);
  color: var(--ink);
  border: 1px solid var(--outline-var);
  border-radius: 0;
}
.theme-dark .b-cell-idle { background: var(--surface-mid); }

.b-cell-red {
  background: var(--primary);
  color: var(--on-primary);
  border: 2px solid var(--ink);
  border-radius: 0;
}
.theme-dark .b-cell-red { background: var(--primary-container); color: var(--on-primary-container); }

.b-cell-yellow {
  background: var(--b-yellow);
  color: #1C1C1A;
  border: 2px solid var(--ink);
  border-radius: 0;
}

.b-cell-blue {
  background: var(--b-blue);
  color: #FFFFFF;
  border: 2px solid var(--ink);
  border-radius: 0;
}

.b-cell-ink {
  background: var(--ink);
  color: var(--surface);
  border: 2px solid var(--ink);
  border-radius: 0;
}
.theme-dark .b-cell-ink { background: var(--surface-highest); color: var(--ink); }

/* Cells */
.bento-cell {
  height: 100%;
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  text-align: left;
  cursor: pointer;
  transition: background-color 100ms ease-out;
}
.bento-cell:active, .bento-cell-row:active, .zone-h:active, .zone-v:active, .mode-cell:active, .scene-btn:active {
  filter: brightness(0.94);
}
.bento-cell-row {
  height: 100%;
  padding: 11px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  cursor: pointer;
  transition: background-color 100ms ease-out;
}
.cell-top { display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 6px; }

/* Dots & Tags */
.dot { width: 9px; height: 9px; border-radius: 9999px; flex-shrink: 0; display: inline-block; }
.dot-lg { width: 11px; height: 11px; border-radius: 9999px; flex-shrink: 0; display: inline-block; }
.dot-red { background: var(--b-red); border: 1px solid var(--ink); }
.dot-blue { background: var(--secondary); }
.dot-yellow { background: var(--b-yellow); border: 1px solid #1C1C1A; }
.dot-white { background: #FFFFFF; }
.dot-off { background: var(--surface-dim); border: 1px solid var(--outline); }

.tag-mono {
  display: inline-flex; align-items: center; align-self: flex-start;
  padding: 2px 7px;
  font-family: var(--font-mono); font-size: 11.5px; line-height: 15px;
}
.tag-red { background: var(--b-red); color: #FFFFFF; }
.tag-muted { background: var(--surface-high); color: var(--ink-var); border: 1px solid var(--outline-var); }

/* Living Hero Cell */
.hero-mid { display: flex; flex-direction: column; gap: 6px; margin: auto 0; padding: 6px 0; }
.hero-foot {
  width: 100%; padding-top: 8px;
  border-top: 1px solid var(--outline-var);
  display: flex; align-items: center; justify-content: space-between;
}

/* Square Icon Boxes */
.icon-sq-white {
  width: 36px; height: 36px; flex-shrink: 0;
  background: #FFFFFF; border: 1px solid #1C1C1A;
  display: inline-flex; align-items: center; justify-content: center;
}
.icon-sq {
  width: 36px; height: 36px; flex-shrink: 0;
  background: var(--surface-mid); border: 1px solid var(--ink);
  display: inline-flex; align-items: center; justify-content: center;
}
.icon-sq-blue { background: var(--b-blue); color: #FFFFFF; }

/* Blinds Vertical Meter */
.blinds-meter-wrap { width: 100%; flex: 1; display: flex; align-items: flex-end; padding: 4px 0; }
.blinds-meter {
  width: 100%; height: 76px;
  background: var(--surface-high);
  border: 1px solid var(--ink);
  display: flex; align-items: flex-end;
}
.theme-dark .blinds-meter { background: var(--surface-highest); border-color: var(--outline-var); }
.blinds-meter-fill { width: 100%; background: var(--secondary); transition: height 120ms ease-out; }

.np-mini-ctrl {
  width: 34px; height: 34px; flex-shrink: 0;
  display: inline-flex; align-items: center; justify-content: center;
}

/* RoomMind Zone Bento */
.zone-h {
  padding: 11px 12px; height: 100%;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  text-align: left; cursor: pointer;
}
.zone-v {
  padding: 11px 10px; height: 100%;
  display: flex; flex-direction: column; justify-content: space-between; gap: 6px;
  text-align: left; cursor: pointer;
}
.zone-lbl { display: flex; align-items: center; gap: 6px; }
.zone-bar-right { display: flex; align-items: center; gap: 12px; }

/* Modes */
.mode-cell {
  padding: 11px 12px; height: 100%;
  display: flex; flex-direction: column; justify-content: space-between; gap: 12px;
  text-align: left; cursor: pointer;
}

/* Rooms Tab Bar */
.room-tabs-box {
  border: 2px solid var(--ink);
  background: var(--surface-lowest);
}
.theme-dark .room-tabs-box { background: var(--surface-low); }
.room-tabs-scroll { display: flex; overflow-x: auto; scrollbar-width: none; }
.room-tabs-scroll::-webkit-scrollbar { display: none; }
.room-tab {
  height: 40px; padding: 0 15px; flex-shrink: 0;
  background: transparent; color: var(--ink-var);
  border: 0; border-right: 1px solid var(--outline-var);
  display: inline-flex; align-items: center; gap: 7px; cursor: pointer;
}
.room-tab.is-sel { background: var(--ink); color: var(--surface); }

/* Light Card & Bauhaus Slider */
.light-card { padding: 12px 14px; display: flex; flex-direction: column; gap: 8px; cursor: pointer; }
.light-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.light-card-title { display: flex; align-items: center; gap: 8px; }

.pb-slider {
  position: relative; height: 28px;
  display: flex; align-items: center;
  touch-action: pan-y; cursor: ew-resize;
}
.pb-slider-track {
  width: 100%; height: 10px;
  background: var(--surface-high);
  border: 1px solid var(--ink);
  overflow: hidden;
}
.theme-dark .pb-slider-track { background: var(--surface-highest); border-color: var(--outline-var); }
.pb-slider-fill { height: 100%; transition: width 80ms linear; }
.pb-slider.is-drag .pb-slider-fill { transition: none; }
.pb-slider-fill.v-red { background: var(--b-red); }
.pb-slider-fill.v-blue { background: var(--secondary); }
.pb-slider-fill.v-muted { background: var(--outline); }

.pb-slider-thumb {
  position: absolute; top: 50%; transform: translateY(-50%);
  width: 16px; height: 20px;
  background: var(--surface-lowest);
  border: 2px solid var(--ink);
  pointer-events: none;
}
.pb-slider-thumb.v-red { background: var(--b-red); border-color: var(--ink); }
.pb-slider-thumb.v-blue { background: var(--b-blue); border-color: var(--ink); }

.row-card {
  width: 100%; padding: 12px 14px;
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  text-align: left; cursor: pointer;
}
.row-card-left { display: flex; align-items: center; gap: 10px; }

.scene-btn {
  height: 48px; padding: 0 14px;
  text-align: left; cursor: pointer;
  transition: background-color 100ms ease-out;
}
.scene-btn:active { background: var(--b-yellow); color: #1C1C1A; }

/* Climate Tab */
.stat-box {
  padding: 12px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px;
}
.clim-card { padding: 14px 16px; display: flex; flex-direction: column; gap: 12px; }
.clim-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.clim-card-id { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.clim-card-id h3 { margin: 0; }
.clim-card-right { display: flex; align-items: center; gap: 10px; }
.clim-card-foot {
  display: flex; align-items: center; justify-content: space-between;
  padding-top: 10px; border-top: 1px solid var(--outline-var);
}
.stepper { display: flex; align-items: center; gap: 8px; }
.stepper-val { min-width: 48px; text-align: center; font-weight: 700; }

.sq-sm-btn {
  width: 36px; height: 36px;
  background: var(--surface-mid); color: var(--ink);
  border: 1px solid var(--ink); border-radius: 0;
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.sq-sm-btn.is-ink { background: var(--ink); color: var(--surface); }

.sq-md-btn {
  width: 42px; height: 42px; flex-shrink: 0;
  background: var(--surface-mid); color: var(--ink);
  border: 1px solid var(--ink); border-radius: 0;
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.sq-md-btn.is-blue { background: var(--b-blue); color: #FFFFFF; }

/* Media Tab */
.np-card { padding: 16px; display: flex; flex-direction: column; gap: 14px; }
.np-top { display: flex; align-items: center; gap: 12px; }
.np-art { width: 56px; height: 56px; object-fit: cover; flex-shrink: 0; border: 2px solid var(--ink); }
.np-art-blue { background: var(--b-blue); display: flex; align-items: center; justify-content: center; }
.np-controls {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding-top: 12px; border-top: 1px solid var(--outline-var);
}
.np-play-btn {
  flex: 1; height: 42px;
  background: var(--primary); color: var(--on-primary);
  border: 2px solid var(--ink); border-radius: 0;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer;
}
.theme-dark .np-play-btn { background: var(--primary-container); color: var(--on-primary-container); }
.np-vol-wrap { display: flex; flex-direction: column; gap: 4px; }

.spk-card {
  padding: 12px; min-height: 82px;
  display: flex; flex-direction: column; justify-content: space-between; gap: 8px;
  text-align: left; cursor: pointer;
}
.pl-card {
  width: 100%; padding: 10px 12px;
  display: flex; align-items: center; gap: 12px;
  text-align: left; cursor: pointer;
}
.pl-art { width: 42px; height: 42px; object-fit: cover; flex-shrink: 0; border: 1px solid var(--ink); }
.pl-art-empty { background: var(--surface-high); display: flex; align-items: center; justify-content: center; }
.empty-box { padding: 14px; }

/* Fixed 4-Tab Bauhaus Bottom Dock */
.pb-dock {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 540px;
  z-index: 30;
  background: var(--surface);
  border-top: 2px solid var(--ink);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.dock-tab {
  height: 62px;
  background: var(--surface-lowest);
  color: var(--ink-var);
  border: 0;
  border-right: 1px solid var(--outline-var);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  transition: background-color 100ms ease-out;
}
.dock-tab:last-child { border-right: 0; }
.theme-dark .dock-tab { background: var(--surface-low); }
.dock-tab.is-cur {
  background: var(--primary);
  color: var(--on-primary);
  border-right-color: var(--ink);
}
.theme-dark .dock-tab.is-cur {
  background: var(--primary-container);
  color: var(--on-primary-container);
}

/* Bottom Sheets */
.sheet-backdrop {
  position: fixed; inset: 0; z-index: 60;
  background: rgba(19, 19, 18, 0.65);
  display: flex; align-items: flex-end; justify-content: center;
}
.sheet-panel {
  width: 100%; max-width: 540px; max-height: 86dvh; overflow-y: auto;
  background: var(--surface);
  color: var(--ink);
  border-top: 2px solid var(--ink);
  border-left: 2px solid var(--ink);
  border-right: 2px solid var(--ink);
  padding: 16px 18px calc(18px + env(safe-area-inset-bottom, 0px));
  display: flex; flex-direction: column; gap: 14px;
}
.sheet-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--outline-var); }
.sheet-title { font-family: var(--font-display); font-size: 19px; font-weight: 700; letter-spacing: -0.3px; }
.sheet-sub { font-size: 12.5px; color: var(--ink-var); margin-top: 2px; }
.sq-icon-btn {
  width: 36px; height: 36px; flex-shrink: 0;
  background: var(--surface-lowest); color: var(--ink);
  border: 2px solid var(--ink); border-radius: 0;
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.theme-dark .sq-icon-btn { background: var(--surface-low); }
.sheet-body { display: flex; flex-direction: column; gap: 12px; }
.sheet-col { display: flex; flex-direction: column; gap: 10px; flex: 1; }
.sheet-group { display: flex; flex-direction: column; gap: 6px; }
.lbl-sm { font-size: 12px; font-weight: 600; color: var(--ink-var); text-transform: uppercase; letter-spacing: 0.04em; }

.action-btn {
  height: 44px; padding: 0 14px; width: 100%;
  background: var(--surface-low); color: var(--ink);
  border: 2px solid var(--ink); border-radius: 0;
  font-size: 14px; font-weight: 600;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer;
}
.action-btn.btn-red { background: var(--b-red); color: #FFFFFF; }
.action-btn.btn-blue { background: var(--b-blue); color: #FFFFFF; }
.action-btn.btn-ink { background: var(--ink); color: var(--surface); }

.chip-row { display: flex; gap: 8px; flex-wrap: wrap; }
.chip-btn {
  flex: 1; min-width: 56px; height: 40px; padding: 0 10px;
  background: var(--surface-low); color: var(--ink);
  border: 1px solid var(--ink); border-radius: 0;
  font-size: 13px; font-weight: 600;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer;
}
.chip-btn.is-on { background: var(--ink); color: var(--surface); }
.chip-btn.is-on-red { background: var(--b-red); color: #FFFFFF; border-width: 2px; }

.more-info-btn {
  height: 40px; width: 100%; margin-top: 4px;
  background: transparent; color: var(--ink-var);
  border: 1px solid var(--outline-var); border-radius: 0;
  font-size: 12.5px; font-weight: 600;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer;
}

.light-sheet-grid { display: grid; grid-template-columns: 92px 1fr; gap: 14px; align-items: stretch; }
.vbar-track {
  position: relative; width: 92px; height: 216px;
  background: var(--surface-high); border: 2px solid var(--ink); overflow: hidden; touch-action: none;
}
.vbar-fill { position: absolute; bottom: 0; left: 0; right: 0; background: var(--b-yellow); transition: height 80ms linear; }
.vbar-val { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 19px; font-weight: 700; color: #1C1C1A; }

.kelvin-wrap { position: relative; height: 32px; display: flex; align-items: center; }
.kelvin-bar { width: 100%; height: 12px; border: 1px solid var(--ink); background: linear-gradient(90deg, #E5A910 0%, #FCF9F5 50%, #1D56A3 100%); }
.kelvin-in { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: pointer; }
.swatch-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; }
.swatch { height: 36px; border: 2px solid var(--ink); border-radius: 0; cursor: pointer; }

.blinds-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.vblind { display: flex; flex-direction: column; gap: 6px; }
.vblind-head { display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; }
.vblind-frame { position: relative; height: 180px; border: 2px solid var(--ink); overflow: hidden; touch-action: none; }
.vblind-sky { position: absolute; inset: 0; background: var(--b-blue); opacity: 0.25; }
.vblind-curtain { position: absolute; top: 0; left: 0; right: 0; background: var(--ink); display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px; transition: height 60ms linear; }
.vblind-bar { width: 32px; height: 3px; background: var(--b-yellow); }

.hum-banner {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 12px;
  background: var(--surface-low); border: 1px solid var(--outline-var);
  font-size: 13px; color: var(--ink-var);
}
.hum-banner-val { margin-left: auto; color: var(--secondary); font-weight: 700; }

.dial-row { display: flex; align-items: center; justify-content: center; gap: 20px; padding: 6px 0; }
.dial-btn { width: 52px; height: 52px; background: var(--surface-low); border: 2px solid var(--ink); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.dial-val { font-size: 42px; font-weight: 700; letter-spacing: -1px; min-width: 120px; text-align: center; }

.dpad { display: grid; grid-template-columns: repeat(3, 56px); grid-template-rows: repeat(3, 56px); gap: 8px; justify-content: center; margin: 6px 0; }
.dpad-k { width: 56px; height: 56px; background: var(--surface-low); border: 2px solid var(--ink); font-weight: 700; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }
.dpad-ok { background: var(--b-red); color: #FFFFFF; }

.cam-frame {
  position: relative; width: 100%; padding-top: 56.25%;
  background: #131312; border: 2px solid var(--ink); overflow: hidden;
}
.cam-frame > * { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; }
.acc-wrap { width: 100%; border: 2px solid var(--ink); background: #131312; overflow: hidden; }
`;

class PhoneBauhausCard extends HTMLElement {
  setConfig(config) { this._config = config || {}; }
  connectedCallback() {
    ensureFonts();
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      style.textContent = STYLES;
      this._mount = document.createElement("div");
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
      bubbles: true, composed: true, detail: { entityId },
    }));
  }
  _toggleMenu() {
    this.dispatchEvent(new CustomEvent("hass-toggle-menu", {
      bubbles: true, composed: true,
    }));
  }
  _render() {
    if (this._root && this._hass) {
      this._root.render(h(PhoneBauhausApp, {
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

if (!customElements.get("phone-bauhaus-card")) {
  customElements.define("phone-bauhaus-card", PhoneBauhausCard);
}
window.customCards = window.customCards || [];
window.customCards.push({
  type: "phone-bauhaus-card",
  name: "Phone Bauhaus Bento Dashboard (React)",
  description: "Bauhaus Bento mobile dashboard with modular primary blocks, Space Grotesk / Geist / Space Mono typography, and full HA controls",
});
