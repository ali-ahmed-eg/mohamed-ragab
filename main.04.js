    var t = e6.children, r = e6.data, n = r === void 0 ? [] : r, a = e6.x, i = e6.y, o = e6.fill, l = o === void 0 ? "transparent" : o, s = e6.className, u = e6.curve, c = e6.innerRef, d = e6.defined, f = d === void 0 ? function() {
      return true;
    } : d, p = zD(e6, $D), v = TD({ x: a, y: i, defined: f, curve: u });
    return t ? Zc.default.createElement(Zc.default.Fragment, null, t({ path: v })) : Zc.default.createElement("path", nm({ ref: c, className: (0, FD.default)("visx-linepath", s), d: v(n) || "", fill: l, strokeLinecap: "round" }, p));
  }
  function am() {
    return am = Object.assign ? Object.assign.bind() : function(e6) {
      for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t];
        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e6[n] = r[n]);
      }
      return e6;
    }, am.apply(this, arguments);
  }
  function HD(e6, t) {
    if (e6 == null) return {};
    var r = {}, n = Object.keys(e6), a, i;
    for (i = 0; i < n.length; i++) a = n[i], !(t.indexOf(a) >= 0) && (r[a] = e6[a]);
    return r;
  }
  function Zx(e6) {
    var t = e6.className, r = e6.innerRef, n = HD(e6, jD);
    return h5.default.createElement("rect", am({ ref: r, className: (0, ID.default)("visx-bar", t) }, n));
  }
  function We(e6) {
    let t = (0, ls.useContext)(md);
    return t === null ? {} : ld(t, { mark: e6 });
  }
  function p5() {
    return (0, ls.useContext)(md) === null ? {} : { "data-live-mark-text": "" };
  }
  function ld(e6, t = {}) {
    return t.mark ? { "data-live-id": e6, "data-live-mark": t.mark } : { "data-live-id": e6 };
  }
  function VD(e6 = "photo") {
    let t = gd.Children.toArray(m5[BD.includes(e6) ? e6 : "photo"].props.children);
    return (0, R.jsx)("svg", { className: "file-placeholder-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: { "--file-strokes": t.length }, children: t.map((r, n) => (0, gd.cloneElement)(r, { pathLength: 1, style: { "--file-stroke": n } })) });
  }
  function Pn({ variant: e6 = "secondary", compact: t = false, pill: r = false, selected: n, unavailable: a = false, states: i, state: o, className: l, children: s, ...u }) {
    let c = ["file-button", t && "is-compact", r && "is-pill", a && "is-unavailable", l].filter(Boolean).join(" "), d = i && o !== void 0 ? { states: i, state: o } : null, f = d?.states[d.state];
    return (0, ge.jsx)("button", { type: "button", ...u, className: c, "data-variant": e6, "data-state": d?.state, "aria-pressed": n, disabled: a || u.disabled || f?.variant === "disabled", children: d ? (0, ge.jsx)(t9, { ...d }) : s });
  }
  function vd({ label: e6, className: t, ...r }) {
    let n = he();
    return (0, ge.jsx)(Pn, { variant: "ghost", ...r, className: ["file-close", t].filter(Boolean).join(" "), "aria-label": e6 ?? n.close, children: UD });
  }
  function QD(e6, t) {
    let r = document.createElement("textarea");
    r.value = e6, r.setAttribute("readonly", ""), r.style.cssText = "position:fixed;inset-block-start:0;opacity:0;pointer-events:none;font-size:16px";
    let n = document.activeElement;
    (t.closest("dialog") ?? document.body).append(r), r.focus({ preventScroll: true }), r.select(), r.setSelectionRange(0, r.value.length);
    let a = document.activeElement === r && r.selectionStart === 0 && r.selectionEnd === r.value.length, i;
    try {
      i = a && document.execCommand("copy");
    } catch {
      i = false;
    }
    return r.remove(), n?.focus({ preventScroll: true }), i ? Promise.resolve() : Promise.race([Promise.resolve().then(() => navigator.clipboard.writeText(e6)), new Promise((o, l) => setTimeout(l, XD))]);
  }
  function ZD({ text: e6, label: t, variant: r = "secondary", compact: n = true }) {
    let a = he(), [i, o] = (0, _t.useState)("idle");
    (0, _t.useEffect)(() => {
      if (i === "idle") return;
      let s = setTimeout(() => o("idle"), KD);
      return () => clearTimeout(s);
    }, [i]);
    let l = { idle: { icon: (0, ge.jsx)(WD, { size: 16 }), label: t ?? a.copy }, copied: { icon: (0, ge.jsx)(g5, { size: 16 }), label: a.copied }, failed: { label: a.copyFailed } };
    return (0, ge.jsxs)(ge.Fragment, { children: [(0, ge.jsx)(Pn, { variant: r, compact: n, states: l, state: i, onClick: (s) => {
      QD(e6, s.currentTarget).then(() => o("copied"), () => o("failed"));
    } }), (0, ge.jsx)("span", { className: "file-visually-hidden", role: "status", children: i === "idle" ? "" : l[i].label })] });
  }
  function Jx({ state: e6, className: t, hidden: r = false, faceRef: n }) {
    return (0, ge.jsxs)("span", { ref: n, className: t, "aria-hidden": r || void 0, children: [e6.icon, (0, ge.jsx)("span", { className: "file-button-label", children: e6.label }), e6.shortLabel && (0, ge.jsx)("span", { className: "file-button-label is-short", children: e6.shortLabel })] });
  }
  function t9({ states: e6, state: t }) {
    let r = (0, _t.useRef)(null), n = (0, _t.useRef)(null), a = (0, _t.useRef)(null), [i, o] = (0, _t.useState)(null);
    return e9(() => {
      let l = n.current.offsetWidth, s = a.current;
      if (a.current = { state: t, width: l }, !s || s.state === t) return;
      let u = r.current;
      u.style.width = `${s.width}px`, u.offsetWidth, u.style.width = `${l}px`, o(s.state);
      let c = setTimeout(() => {
        u.style.width = "", o(null);
      }, JD);
      return () => clearTimeout(c);
    }, [t]), (0, ge.jsxs)("span", { ref: r, className: "file-button-slot", children: [i !== null && (0, ge.jsx)(Jx, { state: e6[i], className: "file-button-face is-leaving", hidden: true }, `leaving-${i}`), (0, ge.jsx)(Jx, { state: e6[t], className: i !== null ? "file-button-face is-entering" : "file-button-face", faceRef: n }, t)] });
  }
  function y5({ href: e6, variant: t = "secondary", compact: r = false, pill: n = false, children: a }) {
    let i = Cm(e6), o = We(), l = ["file-button", r && "is-compact", n && "is-pill"].filter(Boolean).join(" ");
    if (!i) return (0, ge.jsx)("span", { ...o, className: l, "data-variant": t, children: a });
    let s = /^(?:https?:|mailto:|tel:|\/\/)/i.test(i);
    return (0, ge.jsxs)("a", { ...o, className: l, "data-variant": t, href: i, target: s ? "_blank" : void 0, rel: "noopener noreferrer", children: [(0, ge.jsx)("span", { children: a }), s && (0, ge.jsx)(Rm, { size: 16 })] });
  }
  function r9({ label: e6, options: t, value: r, onChange: n }) {
    let a = _t.default.useId();
    return (0, ge.jsxs)("div", { className: "file-control", role: "group", "aria-labelledby": a, children: [(0, ge.jsx)("span", { id: a, className: "file-control-label", children: e6 }), (0, ge.jsx)("div", { className: "file-choice-row", children: t.map((i) => (0, ge.jsx)(Pn, { compact: true, selected: i.value === r, unavailable: i.unavailable, onClick: () => n(i.value), children: i.label }, i.value)) })] });
  }
  function n9({ label: e6, value: t, onChange: r, ...n }) {
    let a = _t.default.useId();
    return (0, ge.jsxs)("div", { className: "file-control", children: [(0, ge.jsx)("label", { htmlFor: a, className: "file-control-label", children: e6 }), (0, ge.jsx)("input", { id: a, className: "file-field", type: "text", value: t, onChange: (i) => r(i.target.value), ...n })] });
  }
  function a9({ label: e6, min: t, max: r, step: n = 1, value: a, onChange: i, describe: o }) {
    let l = _t.default.useId(), s = `${((a - t) / (r - t || 1) * 100).toFixed(1)}%`;
    return (0, ge.jsxs)("div", { className: "file-control", children: [(0, ge.jsxs)("div", { className: "file-control-head", children: [(0, ge.jsx)("label", { htmlFor: l, className: "file-control-label", children: e6 }), (0, ge.jsx)("span", { children: o(a) })] }), (0, ge.jsx)("input", { id: l, className: "file-slider", type: "range", min: t, max: r, step: n, value: a, onChange: (u) => i(Number(u.target.value)), style: { "--file-slider-fill": s } })] });
  }
  function Sm(e6, t) {
    return (0, yd.useEffect)(() => {
      if (!t) return;
      let r = e6.current, n = r.ownerDocument.activeElement, a = !n.matches(":focus-visible"), i = [];
      for (let o = r.parentElement; o; o = o.parentElement) {
        let l = r.ownerDocument.defaultView.getComputedStyle(o);
        o !== r.ownerDocument.scrollingElement && !["auto", "scroll"].includes(l.overflowY) || (i.push({ element: o, overflow: o.style.getPropertyValue("overflow-y"), priority: o.style.getPropertyPriority("overflow-y"), gutter: o.style.getPropertyValue("scrollbar-gutter"), gutterPriority: o.style.getPropertyPriority("scrollbar-gutter") }), (o === r.ownerDocument.documentElement ? r.ownerDocument.defaultView.innerWidth - o.clientWidth : o.offsetWidth - o.clientWidth - parseFloat(l.borderLeftWidth) - parseFloat(l.borderRightWidth)) > 0 && !l.scrollbarGutter.includes("stable") && o.style.setProperty("scrollbar-gutter", "stable", "important"), o.style.setProperty("overflow-y", "hidden", "important"));
      }
      return r.showModal(), r.focus({ preventScroll: true }), () => {
        r.close();
        for (let { element: o, overflow: l, priority: s, gutter: u, gutterPriority: c } of i) o.style.setProperty("overflow-y", l, s), o.style.setProperty("scrollbar-gutter", u, c);
        n.isConnected && (a && (n.setAttribute("data-quiet-focus", ""), n.addEventListener("blur", () => n.removeAttribute("data-quiet-focus"), { once: true })), n.focus({ preventScroll: true }));
      };
    }, [e6, t]), (0, yd.useCallback)((r) => {
      let n = e6.current;
      n.hasAttribute("data-leaving") || (n.setAttribute("data-leaving", ""), Promise.allSettled(n.getAnimations().map((a) => a.finished)).then(r));
    }, [e6]);
  }
  function i9(e6, t, r) {
    let n = w5(t.scale), a = n === 1 ? Xl : { scale: n, x: eb(t.x, e6.offsetWidth * (n - 1) / 2), y: eb(t.y, e6.offsetHeight * (n - 1) / 2) };
    return e6.style.transition = r ? "transform 200ms ease-out" : "none", e6.style.transform = `translate(${a.x}px, ${a.y}px) scale(${a.scale})`, a;
  }
  function U0(e6, t, r, n) {
    let a = e6.parentElement.getBoundingClientRect(), i = { x: a.left + e6.offsetLeft + e6.offsetWidth / 2, y: a.top + e6.offsetTop + e6.offsetHeight / 2 }, o = w5(t), l = o / n.scale;
    return { scale: o, x: n.x + (r.x - i.x - n.x) * (1 - l), y: n.y + (r.y - i.y - n.y) * (1 - l) };
  }
  function ss({ photos: e6, start: t, title: r, detail: n, onClose: a }) {
    let i = he(), o = (0, Mt.useRef)(null), l = (0, Mt.useRef)(null), s = (0, Mt.useRef)(Xl), u = (0, Mt.useRef)(/* @__PURE__ */ new Map()), c = (0, Mt.useRef)(null), d = (0, Mt.useRef)(null), [f, p] = (0, Mt.useState)(t), [v, y] = (0, Mt.useState)(false), g = Sm(o, true), m = () => g(a), h = (0, Mt.useCallback)((S, N) => {
      s.current = i9(l.current, S, N), y(s.current.scale > 1);
    }, []);
    (0, Mt.useEffect)(() => {
      let S = o.current, N = (A) => {
        A.preventDefault(), A.ctrlKey ? h(U0(l.current, s.current.scale * Math.exp(-A.deltaY * 0.01), { x: A.clientX, y: A.clientY }, s.current), false) : s.current.scale > 1 && h({ ...s.current, x: s.current.x - A.deltaX, y: s.current.y - A.deltaY }, false);
      };
      return S.addEventListener("wheel", N, { passive: false }), () => S.removeEventListener("wheel", N);
    }, [h]), (0, Mt.useEffect)(() => {
      let S = o.current, N = S.ownerDocument.activeElement;
      v && N !== S && S.contains(N) && S.focus({ preventScroll: true });
    }, [v]), (0, Mt.useEffect)(() => {
      let S = o.current, N = S.ownerDocument.activeElement;
      (!N || !S.contains(N) || N.matches(":disabled")) && S.focus({ preventScroll: true });
    }, [f]);
    let w = (S) => {
      let N = Math.min(e6.length - 1, Math.max(0, f + S));
      N !== f && (s.current = Xl, y(false), p(N));
    }, b = (S) => {
      let N = S.target;
      if (N.closest("button")) return;
      let A = N.closest(".file-viewer-stage") ? d.current : "outside";
      d.current = null, !(A === null || A === "handled") && (s.current.scale > 1 ? h(Xl, true) : A === "outside" && m());
    }, k = (S) => {
      if (S.target.closest("button")) return;
      S.preventDefault(), d.current = null;
      try {
        S.currentTarget.setPointerCapture(S.pointerId);
      } catch {
      }
      u.current.set(S.pointerId, { x: S.clientX, y: S.clientY });
      let [N, A] = [...u.current.values()];
      u.current.size === 1 ? c.current = { type: s.current.scale > 1 ? "pan" : "swipe", start: N, origin: s.current, time: Date.now(), onPhoto: S.target === l.current } : u.current.size === 2 && (c.current = { type: "pinch", distance: tb(N, A), middle: rb(N, A), origin: s.current });
    }, L = (S) => {
      let N = c.current;
      if (!N || !u.current.has(S.pointerId)) return;
      u.current.set(S.pointerId, { x: S.clientX, y: S.clientY });
      let [A, P] = [...u.current.values()];
      if (N.type === "pinch" && P) {
        let _ = rb(A, P);
        h(U0(l.current, N.origin.scale * tb(A, P) / N.distance, _, { scale: N.origin.scale, x: N.origin.x + _.x - N.middle.x, y: N.origin.y + _.y - N.middle.y }), false);
      } else N.type === "pan" && h({ scale: s.current.scale, x: N.origin.x + S.clientX - N.start.x, y: N.origin.y + S.clientY - N.start.y }, false);
    }, D = (S) => {
      if (!u.current.delete(S.pointerId)) return;
      let N = c.current, [A] = [...u.current.values()];
      if (A) {
        N?.type === "pinch" && (c.current = { type: "pan", start: A, origin: s.current, time: Date.now(), onPhoto: true, afterPinch: true });
        return;
      }
      if (c.current = null, !N) return;
      if (N.type === "pinch" || N.afterPinch) {
        s.current.scale < 1.05 && h(Xl, true);
        return;
      }
      let P = { x: S.clientX - N.start.x, y: S.clientY - N.start.y }, _ = Date.now();
      if (Math.hypot(P.x, P.y) < 10 && _ - N.time < 300) {
        N.onPhoto && s.current.scale === 1 ? (d.current = "handled", h(U0(l.current, 4, { x: S.clientX, y: S.clientY }, s.current), true)) : d.current = N.onPhoto ? "photo" : "outside";
        return;
      }
      N.type === "swipe" && Math.abs(P.x) > 40 && Math.abs(P.x) > Math.abs(P.y) && w(P.x < 0 ? 1 : -1);
    }, x = e6[f];
    return (0, ar.jsxs)("dialog", { ref: o, className: "file-viewer", "data-zoomed": v || void 0, "aria-label": i.photosOf(r), tabIndex: -1, onClick: b, onCancel: (S) => {
      S.preventDefault(), S.stopPropagation(), m();
    }, onKeyDown: (S) => {
      S.key === "Escape" ? (S.preventDefault(), S.stopPropagation(), m()) : (S.key === "ArrowRight" || S.key === "ArrowLeft") && (S.preventDefault(), w(S.key === "ArrowRight" ? 1 : -1));
    }, children: [(0, ar.jsx)("div", { className: "file-viewer-bar", children: (0, ar.jsx)(vd, { className: "file-viewer-button", onClick: m }) }), (0, ar.jsx)("div", { className: "file-viewer-stage", onPointerDown: k, onPointerMove: L, onPointerUp: D, onPointerCancel: D, onDragStart: (S) => S.preventDefault(), children: (0, ar.jsx)("img", { ref: l, src: x.src, alt: x.alt, draggable: false }, x.src) }), (0, ar.jsxs)("div", { className: "file-viewer-footer", children: [e6.length > 1 && (0, ar.jsxs)("div", { className: "file-viewer-steps", children: [(0, ar.jsx)(Pn, { variant: "ghost", className: "file-viewer-button", "aria-label": i.previousPhoto, disabled: f === 0, onClick: () => w(-1), children: km }), (0, ar.jsx)("span", { className: "file-viewer-count", "aria-live": "polite", children: i.photoCount(f + 1, e6.length) }), (0, ar.jsx)(Pn, { variant: "ghost", className: "file-viewer-button", "aria-label": i.nextPhoto, disabled: f === e6.length - 1, onClick: () => w(1), children: Em })] }), (0, ar.jsxs)("span", { className: "file-viewer-title", children: [r, n && ` \xB7 ${n}`] })] })] });
  }
  function x5({ atStart: e6, atEnd: t, onPrevious: r, onNext: n }) {
    let a = he();
    return (0, ga.jsxs)("div", { className: "file-strip-arrows", children: [(0, ga.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": a.previousPhoto, disabled: e6, onClick: r, children: km }), (0, ga.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": a.nextPhoto, disabled: t, onClick: n, children: Em })] });
  }
  function o9(e6) {
    let [t, r] = (0, li.useState)(null), n = (0, li.useRef)(null);
    (0, li.useEffect)(() => {
      let i = e6.current, o = i.ownerDocument.defaultView, l = () => {
        n.current = null;
      }, s = () => {
        n.current !== null && Math.abs(i.scrollLeft - n.current) < 2 && l();
        let u = i.scrollWidth - i.clientWidth;
        r(u < 2 ? null : { atStart: i.scrollLeft < 2, atEnd: i.scrollLeft > u - 2 });
      };
      s(), i.addEventListener("scroll", s, { passive: true });
      for (let u of rs) i.addEventListener(u, l, { passive: true });
      return i.addEventListener("load", s, true), o.addEventListener("resize", s), () => {
        i.removeEventListener("scroll", s);
        for (let u of rs) i.removeEventListener(u, l);
        i.removeEventListener("load", s, true), o.removeEventListener("resize", s);
      };
    }, [e6]);
    let a = (i) => {
      let o = e6.current, l = [...o.children], s = l.map((f) => f.offsetLeft - l[0].offsetLeft), u = n.current ?? o.scrollLeft, c = i > 0 ? s.find((f) => f > u + 2) : [...s].reverse().find((f) => f < u - 2), d = Math.min(o.scrollWidth - o.clientWidth, Math.max(0, c ?? (i > 0 ? o.scrollWidth : 0)));
      n.current = d, o.scrollTo({ left: d, behavior: "smooth" });
    };
    return t && { ...t, onPrevious: () => a(-1), onNext: () => a(1) };
  }
  function b5({ bleed: e6, className: t, children: r, ...n }) {
    let a = (0, li.useRef)(null), i = o9(a);
    return (0, ga.jsxs)("div", { className: "file-strip", "data-bleed": e6 || void 0, children: [(0, ga.jsx)("div", { ref: a, ...n, className: [t, e6 && "file-bleed"].filter(Boolean).join(" "), children: r }), i && (0, ga.jsx)(x5, { ...i })] });
  }
  function wd() {
    let e6 = (0, im.useRef)(null), t = (0, im.useRef)(false), r = (n) => {
      e6.current?.pointerId === n.pointerId && (e6.current = null, delete n.currentTarget.dataset.dragging, n.currentTarget.hasPointerCapture(n.pointerId) && n.currentTarget.releasePointerCapture(n.pointerId));
    };
    return { "data-drag-scroll": "", onPointerEnter: (n) => {
      n.currentTarget.toggleAttribute("data-can-drag", n.pointerType === "mouse" && n.currentTarget.scrollWidth > n.currentTarget.clientWidth);
    }, onPointerDown: (n) => {
      t.current = false, !(n.pointerType !== "mouse" || n.button !== 0 || n.currentTarget.scrollWidth <= n.currentTarget.clientWidth) && n.target.closest("[data-drag-scroll], dialog") === n.currentTarget && (e6.current = { pointerId: n.pointerId, startX: n.clientX, scrollLeft: n.currentTarget.scrollLeft, active: false });
    }, onPointerMove: (n) => {
      let a = e6.current;
      if (!a || a.pointerId !== n.pointerId) return;
      let i = n.clientX - a.startX;
      !a.active && Math.abs(i) < 5 || (a.active || (a.active = true, t.current = true, n.currentTarget.dataset.dragging = "", n.currentTarget.setPointerCapture(n.pointerId)), n.preventDefault(), n.currentTarget.scrollLeft = a.scrollLeft - i);
    }, onPointerUp: r, onPointerCancel: r, onLostPointerCapture: r, onPointerLeave: () => {
      e6.current?.active || (e6.current = null);
    }, onDragStart: (n) => n.preventDefault(), onClickCapture: (n) => {
      !t.current || n.detail === 0 || (t.current = false, n.preventDefault(), n.stopPropagation());
    } };
  }
  function kr(e6) {
    return { objectFit: e6.fit, objectPosition: e6.position, backgroundColor: e6.background };
  }
  function k5({ icon: e6 }) {
    return (0, U.jsx)("span", { className: "file-placeholder", "aria-hidden": "true", children: VD(e6) });
  }
  function l9({ children: e6, className: t }) {
    return (0, U.jsx)("div", { className: t ? `file-ground ${t}` : "file-ground", children: e6 });
  }
  function s9({ children: e6, width: t = "fluid", className: r, ...n }) {
    return (0, U.jsx)(dd.Provider, { value: lm(n.lang), children: (0, U.jsx)("main", { dir: Eb(n.lang), ...n, className: r ? `file-card ${r}` : "file-card", "data-width": t, children: e6 }) });
  }
  function Cm(e6) {
    if (/^[#./]/.test(e6)) return e6;
    try {
      return u9.includes(new URL(e6).protocol) ? e6 : void 0;
    } catch {
      return;
    }
  }
  function E5({ title: e6, fact: t, factKnown: r = false, intro: n }) {
    return (0, U.jsxs)("header", { ...We(), className: "file-header", children: [(0, U.jsx)("h1", { className: "file-title", children: e6 }), t && (0, U.jsx)("p", { className: r ? "file-fact is-known" : "file-fact", children: t }), n && (0, U.jsx)("p", { className: "file-intro", children: n })] });
  }
  function R5({ label: e6, heading: t = false, children: r }) {
    let n = wa.default.useId();
    return (0, U.jsxs)("section", { ...We("loop"), className: "file-group", "aria-labelledby": n, children: [typeof t == "string" ? (0, U.jsxs)("hgroup", { className: "file-group-head", children: [(0, U.jsx)("p", { className: "file-group-label", children: e6 }), (0, U.jsx)("h2", { id: n, className: "file-group-heading", children: t })] }) : (0, U.jsx)("h2", { id: n, className: t ? "file-group-heading" : "file-group-label", children: e6 }), r] });
  }
  function C5({ numbered: e6 = false, children: t }) {
    let r = We();
    return e6 ? (0, U.jsx)(S5.Provider, { value: true, children: (0, U.jsx)("ol", { ...r, className: "file-rows is-numbered", children: t }) }) : (0, U.jsx)("div", { ...r, className: "file-rows", children: t });
  }
  function D5({ number: e6, thumbnail: t, name: r, detail: n, value: a, valueKnown: i = false, checked: o }) {
    let l = (0, wa.useContext)(S5);
    return (0, U.jsxs)(l ? "li" : "div", { ...We("stroke"), className: "file-row", style: l && e6 !== void 0 ? { counterSet: `file-row ${e6}` } : void 0, children: [e6 !== void 0 ? (0, U.jsx)("span", { className: "file-row-slot is-number", children: e6 }) : l && (0, U.jsx)("span", { className: "file-row-slot is-number is-counted" }), o !== void 0 && (0, U.jsx)("span", { className: "file-row-check", role: "checkbox", "aria-checked": o, "aria-readonly": "true", "aria-label": r }), t && (0, U.jsxs)("span", { className: "file-row-slot", children: [(0, U.jsx)(k5, { icon: t.icon }), t.src && (0, U.jsx)("img", { src: t.src, alt: t.alt, style: kr(t), loading: "lazy" })] }), (0, U.jsxs)("div", { className: "file-row-body", children: [(0, U.jsxs)("div", { className: "file-row-main", children: [(0, U.jsx)("span", { ...p5(), className: "file-strong", children: r }), n && (0, U.jsx)("span", { className: "file-row-detail", children: n })] }), a && (0, U.jsx)("bdi", { className: i ? "file-row-value file-known" : "file-row-value", children: a })] })] });
  }
  function xd({ items: e6 }) {
    return (0, U.jsx)("dl", { ...We(), className: "file-facts", children: e6.map((t) => (0, U.jsxs)("div", { children: [(0, U.jsx)("dt", { children: t.label }), (0, U.jsx)("dd", { children: (0, U.jsx)("bdi", { children: t.value }) })] }, t.label)) });
  }
  function N5({ children: e6 }) {
    return (0, U.jsx)("div", { ...We(), className: "file-text", children: e6 });
  }
  function L5({ children: e6, sub: t }) {
    return (0, U.jsxs)("div", { ...We("stroke"), className: "file-heading", children: [(0, U.jsx)("span", { ...p5(), className: "file-strong", children: e6 }), t && (0, U.jsx)("span", { className: "file-secondary", children: t })] });
  }
  function M5({ children: e6 }) {
    return (0, U.jsx)("p", { ...We("stroke"), className: "file-p", children: e6 });
  }
  function P5({ items: e6 }) {
    return (0, U.jsx)("ul", { ...We(), className: "file-bullets", children: e6.map((t, r) => (0, U.jsx)("li", { children: t }, r)) });
  }
  function _5({ children: e6 }) {
    return (0, U.jsx)("p", { ...We("stroke"), className: "file-key file-bar", children: e6 });
  }
  function A5({ src: e6, alt: t, caption: r, fit: n = "contain", width: a, height: i }) {
    let o = n === "contain" && a && i ? { width: `min(${a}px, 100%, var(--file-photo-max-height) * ${a / i})` } : void 0;
    return (0, U.jsxs)("figure", { ...We("loop"), className: "file-figure", "data-fit": n, children: [(0, U.jsx)("img", { src: e6, alt: t, width: a, height: i, style: o, loading: "lazy" }), (0, U.jsx)("figcaption", { children: r })] });
  }
  function T5({ children: e6 }) {
    return (0, U.jsx)("p", { ...We("stroke"), className: "file-caption", children: e6 });
  }
  function F5() {
    return (0, U.jsx)("hr", { ...We(), className: "file-rule" });
  }
  function Dm({ href: e6, children: t }) {
    let r = Cm(e6);
    return r ? (0, U.jsx)("a", { className: "file-link", href: r, target: /^(?:https?:|mailto:|tel:|\/\/)/i.test(r) ? "_blank" : void 0, rel: "noopener noreferrer", children: t }) : (0, U.jsx)("span", { className: "file-link", children: t });
  }
  function $5({ title: e6, children: t, tone: r = "note" }) {
    return (0, U.jsxs)("aside", { ...We(), className: "file-callout file-bar", "data-tone": r, children: [(0, U.jsx)("span", { className: "file-strong", children: e6 }), (0, U.jsx)("span", { children: t })] });
  }
  function z5({ items: e6 }) {
    return (0, U.jsx)("ol", { ...We(), className: "file-steps", children: e6.map((t, r) => (0, U.jsxs)("li", { children: [(0, U.jsx)("span", { className: "file-step-n", children: r + 1 }), (0, U.jsx)("span", { children: t })] }, r)) });
  }
  function O5({ caption: e6, options: t, rows: r }) {
    let n = he(), a = We("loop"), i = (o, l) => ({ order: o * (r.length + 1) + l });
    return (0, U.jsx)("div", { ...a, className: "file-table-scroll", role: "region", "aria-label": e6, tabIndex: 0, children: (0, U.jsxs)("table", { className: "file-table is-options is-stacking", style: { "--file-table-columns": t.length + 1 }, children: [(0, U.jsx)("caption", { className: "file-visually-hidden", children: e6 }), (0, U.jsx)("thead", { children: (0, U.jsxs)("tr", { children: [(0, U.jsx)("th", { scope: "col", className: "file-table-corner", children: (0, U.jsx)("span", { className: "file-visually-hidden", children: n.attribute }) }), t.map((o, l) => (0, U.jsxs)("th", { scope: "col", style: i(l, 0), children: [(0, U.jsx)("span", { className: "file-strong", children: o.name }), (0, U.jsx)("span", { className: "file-secondary", children: o.number })] }, o.number))] }) }), (0, U.jsx)("tbody", { children: r.map((o, l) => (0, U.jsxs)("tr", { children: [(0, U.jsx)("th", { scope: "row", children: o.label }), o.values.map((s, u) => (0, U.jsxs)("td", { className: o.best === u ? "is-best" : void 0, style: i(u, l + 1), children: [(0, U.jsx)("span", { className: "file-cell-label", children: o.label }), (0, U.jsx)("bdi", { children: s })] }, u))] }, o.label)) })] }) });
  }
  function Nm({ items: e6, label: t, title: r = t, layout: n = "grid", bleed: a = n === "strip" && e6.length > 1 }) {
    let i = he(), o = wd(), l = We(), [s, u] = (0, wa.useState)(null), c = e6.map((f, p) => (0, U.jsx)("button", { type: "button", className: "file-photo-zoom", "aria-label": i.fullScreen(f.alt), onClick: () => u(p), children: (0, U.jsx)("img", { src: f.src, alt: f.alt, style: kr(f), loading: "lazy" }) }, f.src)), d = e6.length === 1 ? " is-single" : "";
    return (0, U.jsxs)(U.Fragment, { children: [n === "strip" && e6.length > 1 ? (0, U.jsx)(b5, { ...o, ...l, bleed: a, className: "file-photos", "data-layout": "strip", role: "region", "aria-label": t, tabIndex: 0, children: c }) : (0, U.jsx)("div", { ...n === "strip" ? o : {}, ...l, className: `file-photos${d}${n === "strip" && a ? " file-bleed" : ""}`, "data-layout": n, role: "region", "aria-label": t, children: c }), s !== null && (0, U.jsx)(ss, { photos: e6, start: s, title: r, onClose: () => u(null) })] });
  }
  function I5({ children: e6 }) {
    return (0, U.jsx)("footer", { ...We(), className: "file-closing", children: e6 });
  }
  function j5({ caption: e6, columns: t, rows: r, sort: n, onSort: a, empty: i }) {
    let o = he();
    return (0, ce.jsx)("div", { className: "file-table-scroll", role: "region", "aria-label": e6, tabIndex: 0, children: (0, ce.jsxs)("table", { className: "file-table file-data-table", children: [(0, ce.jsx)("caption", { children: e6 }), (0, ce.jsx)("thead", { children: (0, ce.jsx)("tr", { children: t.map((l) => (0, ce.jsx)("th", { scope: "col", "data-numeric": l.numeric || void 0, "aria-sort": l.sortable ? n?.key === l.key ? n.direction : "none" : void 0, children: l.sortable && a ? (0, ce.jsxs)("button", { type: "button", onClick: () => a(l.key), children: [l.label, n?.key === l.key && (0, ce.jsxs)("span", { "aria-hidden": "true", children: [" ", n.direction === "ascending" ? "\u2191" : "\u2193"] })] }) : l.label }, l.key)) }) }), (0, ce.jsxs)("tbody", { children: [r.map((l) => (0, ce.jsx)("tr", { children: t.map((s, u) => u === 0 ? (0, ce.jsx)("th", { scope: "row", children: l.cells[s.key] }, s.key) : (0, ce.jsx)("td", { "data-numeric": s.numeric || void 0, children: l.cells[s.key] }, s.key)) }, l.id)), r.length === 0 && (0, ce.jsx)("tr", { children: (0, ce.jsx)("td", { colSpan: t.length, children: i ?? o.noMatches }) })] })] }) });
  }
  function d9({ caption: e6, items: t, rows: r, selected: n, onSelect: a, onOpen: i, openLabel: o }) {
    let l = he(), s = (0, Ln.useRef)(null), u = (0, Ln.useRef)(/* @__PURE__ */ new Map()), c = (0, Ln.useRef)(), d = (0, Ln.useRef)(), f = wd();
    function p(g) {
      window.clearTimeout(d.current.timer), d.current.timer = window.setTimeout(v, g);
    }
    function v() {
      let g = d.current?.id;
      d.current = void 0, g !== void 0 && y();
    }
    (0, Ln.useLayoutEffect)(() => {
      if (n === void 0) {
        d.current && (d.current.id = void 0);
        return;
      }
      if (n === c.current) return;
      c.current = void 0;
      let g = u.current.get(n).offsetLeft - u.current.get(t[0].id).offsetLeft, m = s.current.scrollLeft !== g && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.clearTimeout(d.current?.timer), d.current = void 0, m && (d.current = { id: n, timer: 0 }, p(900)), s.current.scrollTo({ left: g, behavior: m ? "smooth" : "instant" });
    }, [n]), (0, Ln.useEffect)(() => () => window.clearTimeout(d.current?.timer), []);
    function y() {
      if (!a || t.length < 2) return;
      let g = s.current, m = u.current.get(t[0].id), h = u.current.get(t[1].id), w = g.scrollWidth > g.clientWidth && g.scrollLeft >= g.scrollWidth - g.clientWidth - 1 ? t[t.length - 1] : t[Math.min(t.length - 1, Math.max(0, Math.round(g.scrollLeft / (h.offsetLeft - m.offsetLeft))))];
      if (d.current) {
        d.current.id !== void 0 && w.id === d.current.id ? (window.clearTimeout(d.current.timer), d.current = void 0) : p(150);
        return;
      }
      w.id !== n && (c.current = w.id, a(w.id));
    }
    return (0, ce.jsx)("div", { ...f, ref: s, className: "file-compare", role: "region", "aria-label": e6, tabIndex: 0, style: { gridTemplateRows: `auto repeat(${r.length}, auto)` }, onScroll: y, children: t.map((g, m) => {
      let h = (0, ce.jsxs)(ce.Fragment, { children: [(0, ce.jsxs)("span", { className: "file-compare-photo", children: [g.photo ? (0, ce.jsx)("img", { src: g.photo.src, alt: g.photo.alt, style: kr(g.photo), draggable: false }) : (0, ce.jsx)("span", { className: "file-compare-photo-name", "aria-hidden": "true", children: g.title }), (0, ce.jsxs)("span", { className: "file-compare-tags", children: [(0, ce.jsx)("b", { className: "file-pill", children: g.number }), (g.tag || g.starred) && (0, ce.jsxs)("span", { className: "file-badge", children: [g.starred && c9, g.starred && !g.tag && (0, ce.jsx)("span", { className: "file-visually-hidden", children: l.recommended }), g.tag] })] })] }), (0, ce.jsx)("strong", { className: "file-hover-underline", children: g.title }), i && o && (0, ce.jsxs)("span", { className: "file-compare-open", children: [(0, ce.jsx)("span", { className: "file-hover-underline", children: o }), (0, ce.jsx)("svg", { "aria-hidden": "true", width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeLinecap: "round", strokeLinejoin: "round", children: (0, ce.jsx)("path", { d: "M10 16L13.6464 12.3536C13.8417 12.1583 13.8417 11.8417 13.6464 11.6464L10 8" }) })] })] });
      return (0, ce.jsxs)("article", { ref: (w) => {
        w ? u.current.set(g.id, w) : u.current.delete(g.id);
      }, className: `file-compare-column${g.id === n ? " is-selected" : ""}`, "aria-label": g.title, children: [i ? (0, ce.jsx)("button", { type: "button", className: "file-compare-head", "aria-label": l.view(g.title), onClick: () => i(g.id), children: h }) : (0, ce.jsx)("div", { className: "file-compare-head", children: h }), (0, ce.jsx)("dl", { children: r.map((w) => (0, ce.jsxs)("div", { className: `file-compare-cell${w.best === m ? " is-best" : ""}`, children: [(0, ce.jsx)("dt", { className: w.quiet ? "file-visually-hidden" : "file-cell-label", children: w.label }), (0, ce.jsx)("dd", { children: w.values[m] })] }, w.label)) })] }, g.id);
    }) });
  }
  function Lm() {
    let [e6, t] = (0, ma.useState)(null), [r, n] = (0, ma.useState)(p9);
    return (0, ma.useLayoutEffect)(() => {
      if (!e6) return;
      let a = () => {
        let o = Math.round(e6.getBoundingClientRect().width);
        o > 0 && n(o);
      };
      a();
      let i = new ResizeObserver(a);
      return i.observe(e6), () => i.disconnect();
    }, [e6]), [t, r];
  }
  function va({ label: e6, summary: t }) {
    return (0, T.jsxs)("div", { className: "file-chart-head", children: [(0, T.jsx)("span", { children: e6 }), t && (0, T.jsx)("span", { children: t })] });
  }
  function Mm(e6, t) {
    if (e6.some((i) => !Number.isFinite(i))) throw new RangeError("Chart values must be finite; use null for missing line observations.");
    let r = Math.min(...e6), n = Math.max(...e6);
    if (t) {
      if (!t.every(Number.isFinite) || t[0] >= t[1] || t[0] > r || t[1] < n) throw new RangeError("Chart bounds must be finite, ascending and contain every value.");
      return t;
    }
    let a = r === n ? Math.max(Math.abs(r) * 0.15, 1) : (n - r) * 0.15;
    return [r - a, n + a];
  }
  function m9(e6) {
    let t = Math.floor(30 / e6.length);
    return e6.length <= 5 && e6.every((r) => nb(r.label) <= t * 2 && r.label.split(/\s+/).every((n) => nb(n) <= t));
  }
  function U5({ label: e6, data: t, format: r = H5, max: n, orientation: a = m9(t) ? "columns" : "bars" }) {
    let i = he(), o = We(), [l, s] = Lm();
    if (t.length === 0) return (0, T.jsxs)("div", { ...o, className: "file-chart", children: [(0, T.jsx)(va, { label: e6 }), (0, T.jsx)("p", { children: i.noData })] });
    let u = [0, ...t.map((m) => m.value)], c = Math.min(...u), d = Math.max(...u), f = c === d ? 1 : (d - c) * 0.15, p = [c < 0 ? c - f : 0, d > 0 ? d + f : c < 0 ? 0 : 1], v = Mm(u, n === void 0 ? p : [c, n]), y = od({ domain: v, range: a === "bars" ? [0, 250] : [120, 0] }), g = CD({ domain: t.map((m, h) => h), range: [0, s], paddingInner: 0.35, paddingOuter: 0.35 / 2 });
    return (0, T.jsxs)("div", { ...o, className: "file-chart file-drawn-chart", children: [(0, T.jsx)(va, { label: e6 }), a === "bars" ? c < 0 ? (0, T.jsx)("div", { className: "file-signed-bars", children: t.map((m, h) => (0, T.jsxs)("div", { children: [(0, T.jsx)("span", { children: m.label }), (0, T.jsxs)("svg", { viewBox: "0 -2 250 24", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, T.jsx)("line", { x1: y(0), x2: y(0), y1: -2, y2: 22, stroke: "var(--ds-ink-2)", vectorEffect: "non-scaling-stroke" }), (0, T.jsx)(Zx, { x: Math.min(y(0), y(m.value)), y: 2, width: Math.abs(y(m.value) - y(0)), height: 16, fill: m.highlight ? ti : ns(h), stroke: "var(--ds-ink-2)", vectorEffect: "non-scaling-stroke" })] }), (0, T.jsx)("strong", { children: (0, T.jsx)("bdi", { children: m.valueLabel ?? r(m.value) }) })] }, h)) }) : (0, T.jsx)("div", { className: "file-filled-bars", children: t.map((m, h) => (0, T.jsxs)("div", { className: "file-filled-bar", children: [(0, T.jsx)("span", { className: "file-filled-bar-fill", style: { width: m.value > 0 ? `max(8px, ${m.value / (n ?? d) * 100}%)` : 0, background: ti } }), m.icon && (0, T.jsx)("span", { className: "file-filled-bar-icon", "aria-hidden": "true", children: m.icon }), (0, T.jsx)("span", { className: "file-filled-bar-label", children: m.label }), (0, T.jsxs)("span", { className: "file-filled-bar-value", children: [(0, T.jsx)("bdi", { children: m.valueLabel ?? r(m.value) }), m.note && (0, T.jsxs)("span", { className: "file-filled-bar-note", children: [" ", (0, T.jsx)("bdi", { children: m.note })] })] })] }, h)) }) : (0, T.jsxs)(T.Fragment, { children: [(0, T.jsxs)("svg", { ref: l, viewBox: `0 -20 ${s} 160`, role: "img", "aria-label": `${e6}: ${t.map((m) => `${m.label} ${m.valueLabel ?? r(m.value)}`).join(", ")}`, children: [y.ticks(3).map((m) => (0, T.jsx)("line", { x1: 0, x2: s, y1: y(m), y2: y(m), stroke: m === 0 ? "var(--ds-ink-2)" : "var(--ds-hairline)" }, m)), t.map((m, h) => (0, T.jsxs)("g", { children: [(0, T.jsx)(Zx, { x: g(h), y: Math.min(y(0), y(m.value)), width: g.bandwidth(), height: Math.abs(y(m.value) - y(0)), fill: m.highlight ? ti : ns(h), stroke: "var(--ds-ink-2)" }), (0, T.jsx)("text", { x: g(h) + g.bandwidth() / 2, y: y(m.value) + (m.value < 0 ? 16 : -6), textAnchor: "middle", fill: "var(--ds-ink-2)", fontSize: 13, children: m.valueLabel ?? r(m.value) })] }, h))] }), (0, T.jsx)("div", { className: "file-bar-labels", children: t.map((m, h) => (0, T.jsx)("span", { children: m.label }, h)) })] })] });
  }
  function g9({ label: e6, summary: t, headline: r, xName: n, data: a, points: i, range: o, target: l, xLabels: s = [], format: u = H5 }) {
    let c = he(), [d, f] = (0, ma.useState)(null), p = (0, ma.useRef)(false), [v, y] = Lm(), g = a ?? i.map((_, I) => ({ x: I, value: _, label: c.observationNumber(I + 1) }));
    if (g.some((_, I) => !Number.isFinite(_.x) || I > 0 && _.x <= g[I - 1].x)) throw new RangeError("Line coordinates must be finite and strictly increasing.");
    let m = g.filter((_) => _.value !== null), h = m.map((_) => _.value);
    if (l && h.push(l.value), h.some((_) => !Number.isFinite(_))) throw new RangeError("Line values must be finite; use null for missing observations.");
    if (m.length === 0) return (0, T.jsxs)("div", { className: "file-chart", children: [(0, T.jsx)(va, { label: e6, summary: t }), (0, T.jsx)("p", { children: c.noData })] });
    let w = Mm(h, o), b = a === void 0 && o ? (o[1] - o[0]) * 0.15 : 0, k = od({ domain: [w[0] - b, w[1] + b], range: [120, 0] }), L = g[0].x, D = g[g.length - 1].x, x = od({ domain: L === D ? [L - 1, D + 1] : [L, D], range: [8, y - 8] }), S = m.find((_) => _.x === d), N = S ?? m[m.length - 1], A = (_) => {
      let I = _.currentTarget.getBoundingClientRect(), re = (_.clientX - I.left) / I.width * y;
      f(m.reduce((Q, oe) => Math.abs(x(oe.x) - re) < Math.abs(x(Q.x) - re) ? oe : Q).x);
    }, P = (_) => `${_.label}: ${_.value === null ? c.noObservation : _.valueLabel ?? u(_.value)}`;
    return (0, T.jsxs)("div", { className: "file-chart file-drawn-chart", children: [r ? (0, T.jsx)("div", { className: "file-chart-head is-headline", "aria-live": "polite", children: (0, T.jsx)("span", { children: r(N) }) }) : (0, T.jsx)(va, { label: e6, summary: t }), (0, T.jsxs)("svg", { ref: v, className: "file-line-plot", viewBox: `0 -15 ${y} 150`, "aria-label": e6, role: "group", onPointerDown: (_) => {
      _.currentTarget.setPointerCapture(_.pointerId), p.current = true, A(_);
    }, onPointerMove: (_) => {
      (p.current || _.pointerType === "mouse") && A(_);
    }, onPointerUp: (_) => {
      p.current = false, _.pointerType !== "mouse" && f(null);
    }, onPointerCancel: () => {
      p.current = false, f(null);
    }, onPointerLeave: (_) => {
      _.pointerType === "mouse" && !p.current && f(null);
    }, children: [l && (0, T.jsxs)(T.Fragment, { children: [(0, T.jsx)("line", { x1: 0, x2: y, y1: k(l.value), y2: k(l.value), stroke: "var(--ds-ink-2)", strokeDasharray: "4 3" }), (0, T.jsx)("text", { x: 4, y: k(l.value) - 7, fill: "var(--ds-ink-2)", stroke: "var(--ds-white)", strokeWidth: 3, paintOrder: "stroke", fontSize: 13, children: l.label })] }), S && (0, T.jsx)("line", { x1: x(S.x), x2: x(S.x), y1: 0, y2: 120, stroke: "var(--ds-ink-3)", strokeDasharray: "4 3", "aria-hidden": "true" }), (0, T.jsx)(OD, { data: g, defined: (_) => _.value !== null, x: (_) => x(_.x), y: (_) => k(_.value), stroke: ti, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" }), m.map((_) => (0, T.jsx)("g", { tabIndex: 0, role: "img", "aria-label": P(_), onFocus: () => f(_.x), onBlur: () => f(null), children: (0, T.jsx)("circle", { cx: x(_.x), cy: k(_.value), r: 12, fill: "transparent" }) }, _.x)), S && (0, T.jsx)("circle", { cx: x(S.x), cy: k(S.value), r: 6, fill: ti, stroke: "var(--ds-white)", strokeWidth: 2, "aria-hidden": "true" })] }), (0, T.jsx)("div", { className: "file-chart-axis", children: (s.length ? s : [g[0].label, ...g.length > 1 ? [g[g.length - 1].label] : []]).map((_, I) => (0, T.jsx)("span", { children: _ }, I)) }), !r && (0, T.jsxs)("p", { className: "file-chart-readout", "aria-live": "polite", children: [(0, T.jsx)("span", { className: "file-chart-readout-point", children: P(N) }), l && (0, T.jsxs)("span", { children: [" \xB7 ", l.label, ": ", u(l.value), " (dashed)"] })] }), (0, T.jsxs)("details", { children: [(0, T.jsx)("summary", { children: c.chartData }), (0, T.jsx)(j5, { caption: e6, columns: [{ key: "label", label: n ?? c.observation }, { key: "value", label: c.value, numeric: true }], rows: g.map((_) => ({ id: String(_.x), cells: { label: _.label, value: _.value === null ? c.noObservation : _.valueLabel ?? u(_.value) } })) })] })] });
  }
  function v9(e6, t, r, n, a) {
    let i = (l) => e6.length === 1 ? t / 2 : l / (e6.length - 1) * t, o = od({ domain: Mm(e6, n < a ? [n, a] : void 0), range: [r, 0] });
    return { x: i, y: o, d: e6.map((l, s) => `${s ? "L" : "M"}${i(s).toFixed(1)} ${o(l).toFixed(1)}`).join(" ") };
  }
  function y9({ label: e6, series: t }) {
    let r = he(), n = 110, a = 28;
    return (0, T.jsxs)("div", { className: "file-chart", children: [(0, T.jsx)(va, { label: e6 }), (0, T.jsx)("div", { className: "file-sparklines", children: t.map((i, o) => {
      if (i.values.length === 0) return (0, T.jsxs)("div", { className: "file-sparkline", children: [(0, T.jsx)("span", { children: i.name }), (0, T.jsx)("span", { children: r.noData }), (0, T.jsx)("bdi", { className: "file-sparkline-delta", children: i.delta })] }, i.name);
      let { d: l, x: s, y: u } = v9(i.values, n, a, Math.min(...i.values), Math.max(...i.values)), c = i.highlight ? ti : ns(o);
      return (0, T.jsxs)("div", { className: i.highlight ? "file-sparkline is-highlight" : "file-sparkline", children: [(0, T.jsx)("span", { className: "file-sparkline-name", children: i.name }), (0, T.jsxs)("svg", { viewBox: `0 -2 ${n} ${a + 4}`, "aria-hidden": "true", children: [(0, T.jsx)("path", { d: l, fill: "none", stroke: c, strokeWidth: 1.5, strokeLinejoin: "round", strokeLinecap: "round" }), (0, T.jsx)("circle", { cx: s(i.values.length - 1), cy: u(i.values[i.values.length - 1]), r: 3, fill: c })] }), (0, T.jsx)("bdi", { className: "file-sparkline-delta", children: i.delta })] }, i.name);
    }) })] });
  }
  function w9({ label: e6, legend: t, rows: r, range: n, scaleLabels: a }) {
    let i = he(), [o, l] = n, s = (u) => `${((u - o) / (l - o || 1) * 100).toFixed(1)}%`;
    return (0, T.jsxs)("div", { className: "file-chart", children: [(0, T.jsx)(va, { label: e6, summary: t ?? i.rangeLegend }), (0, T.jsx)("div", { className: "file-ranges", children: r.map((u, c) => (0, T.jsxs)("div", { className: u.highlight ? "file-range is-highlight" : "file-range", style: h9(c), children: [(0, T.jsx)("span", { className: "file-range-label", title: u.label, children: u.label }), (0, T.jsxs)("div", { className: "file-range-track", children: [(0, T.jsx)("div", { className: "file-range-line" }), (0, T.jsx)("div", { className: "file-range-band", style: { left: s(u.low), width: `calc(${s(u.high)} - ${s(u.low)})` } }), (0, T.jsx)("div", { className: "file-range-now", style: { left: s(u.now) } })] })] }, u.label)) }), (0, T.jsxs)("div", { className: "file-range-scale", children: [(0, T.jsx)("span", {}), (0, T.jsx)("div", { className: "file-chart-axis", children: a.map((u, c) => (0, T.jsx)("span", { children: u }, c)) })] })] });
  }
  function x9({ label: e6, legend: t, parts: r }) {
    let n = (a) => sd[a % sd.length];
    return (0, T.jsxs)("div", { className: "file-chart", children: [(0, T.jsx)(va, { label: e6, summary: t }), (0, T.jsx)("div", { className: "file-stack-bar", role: "img", "aria-label": r.map((a) => `${a.label} ${a.share}%`).join(", "), children: r.map((a, i) => (0, T.jsx)("div", { style: { width: `${a.share}%`, background: n(i) } }, a.label)) }), (0, T.jsx)("div", { className: "file-stack-parts", children: r.map((a, i) => (0, T.jsxs)("div", { className: "file-stack-part", children: [(0, T.jsx)("span", { className: "file-stack-swatch", style: { background: n(i) } }), (0, T.jsx)("span", { children: a.label }), (0, T.jsxs)("bdi", { className: "file-stack-share", children: [a.share, "%"] })] }, a.label)) })] });
  }
  function b9({ label: e6, summary: t, points: r, xRange: n, yRange: a, axisLabels: i }) {
    let [o, l] = Lm(), s = l - 8, u = 140, c = (f) => (f - n[0]) / (n[1] - n[0] || 1) * s, d = (f) => u - (f - a[0]) / (a[1] - a[0] || 1) * u;
    return (0, T.jsxs)("div", { className: "file-chart", children: [(0, T.jsx)(va, { label: e6, summary: t }), (0, T.jsxs)("svg", { ref: o, viewBox: `-4 -8 ${s + 8} ${u + 12}`, role: "img", "aria-label": e6, children: [f9.map((f) => (0, T.jsx)("line", { x1: 0, x2: s, y1: f * u, y2: f * u, stroke: "var(--ds-hairline)", strokeWidth: 1 }, f)), r.map((f, p) => (0, T.jsxs)("g", { children: [(0, T.jsx)("circle", { cx: c(f.x), cy: d(f.y), r: f.highlight ? 6 : 5, fill: f.highlight ? ti : ns(p), stroke: "var(--ds-white)", strokeWidth: 1.5 }), f.label && (0, T.jsx)("text", { x: c(f.x) + 10, y: d(f.y) + 4, fontSize: 13, fontFamily: "var(--file-font-text)", fontWeight: f.highlight ? 600 : 350, style: { letterSpacing: "calc(-0.01em * var(--file-tracking))" }, fill: f.highlight ? "var(--ds-teal)" : "var(--ds-ink-2)", children: f.label })] }, p))] }), (0, T.jsx)("div", { className: "file-chart-axis", children: i.map((f, p) => (0, T.jsx)("span", { children: f }, p)) })] });
  }
  function B5({ children: e6 }) {
    return (0, ze.jsx)("div", { ...We(), className: "file-photo-cards", children: e6 });
  }
  function V5({ name: e6, detail: t, icon: r, photo: n, checked: a = false, open: i, onOpenChange: o, children: l }) {
    let [s, u] = (0, wo.useState)(false), c = wo.Children.count(l) > 0, d = (p) => {
      u(p), o?.(p);
    }, f = (0, ze.jsxs)(ze.Fragment, { children: [(0, ze.jsxs)("span", { className: "file-photo-card-photo", children: [(0, ze.jsx)(k5, { icon: r }), n?.src && (0, ze.jsx)("img", { src: n.src, alt: n.alt, style: kr(n), loading: "lazy" }), a && (0, ze.jsx)("span", { className: "file-row-check file-photo-card-check", role: "checkbox", "aria-checked": true, "aria-readonly": "true", "aria-label": e6 })] }), (0, ze.jsxs)("span", { className: "file-photo-card-text", children: [(0, ze.jsx)("span", { className: "file-strong", children: e6 }), t && (0, ze.jsx)("span", { className: "file-row-detail", children: t })] })] });
    return (0, ze.jsxs)("div", { ...We("loop"), className: "file-photo-card", children: [c ? (0, ze.jsx)("button", { type: "button", className: "file-photo-card-open", "aria-haspopup": "dialog", onClick: () => d(true), children: f }) : f, c && (i ?? s) && (0, ze.jsx)(W5, { name: e6, detail: t, photo: n, onClose: () => d(false), children: l })] });
  }
  function W5({ name: e6, detail: t, photo: r, onClose: n, children: a }) {
    let i = (0, wo.useRef)(null), o = Sm(i, true), l = () => o(n);
    return (0, ze.jsxs)("dialog", { ref: i, className: "file-drawer", "aria-label": e6, tabIndex: -1, onCancel: (s) => {
      s.preventDefault(), l();
    }, onClick: (s) => {
      if (s.target !== s.currentTarget) return;
      let u = s.currentTarget.getBoundingClientRect();
      (s.clientX < u.left || s.clientX > u.right || s.clientY < u.top || s.clientY > u.bottom) && l();
    }, children: [(0, ze.jsx)("div", { className: "file-drawer-header", children: (0, ze.jsx)(vd, { onClick: l }) }), r?.src && (0, ze.jsx)("img", { className: "file-drawer-photo", src: r.src, alt: r.alt, style: kr(r) }), (0, ze.jsxs)("hgroup", { className: "file-drawer-title", children: [(0, ze.jsx)("h2", { className: "file-group-heading", children: e6 }), t && (0, ze.jsx)("p", { className: "file-secondary", children: t })] }), (0, ze.jsx)("div", { className: "file-drawer-body", children: a })] });
  }
  function R9(e6) {
    let t = [];
    for (let r of e6.filter((n) => n.width > 0 && n.height > 0).sort((n, a) => n.top - a.top || n.left - a.left)) {
      let n = r.top + r.height / 2, a = t.find((l) => n > l.top && n < l.top + l.height);
      if (!a) {
        t.push({ ...r });
        continue;
      }
      let i = Math.max(a.left + a.width, r.left + r.width), o = Math.max(a.top + a.height, r.top + r.height);
      a.left = Math.min(a.left, r.left), a.top = Math.min(a.top, r.top), a.width = i - a.left, a.height = o - a.top, a.size = Math.max(a.size, r.size);
    }
    return t;
  }
  function S9(e6, t, r) {
    if (r.length === 0) return "loop";
    if (e6 === "stroke" || e6 === "loop") return e6;
    let n = r[r.length - 1];
    return r.length <= 3 && t.height <= n.top + n.height - r[0].top + 48 ? "stroke" : "loop";
  }
  function C9(e6) {
    let t = Math.round(Math.max(160, Math.min(550, 1400 / e6)));
    return Array.from({ length: e6 }, (r, n) => ({ ms: t, wait: Math.round(n * t * 0.9) }));
  }
  function D9(e6, t, r, n, a, i) {
    let o = r - e6 - 2 * a, l = n - t - 2 * a, s = Math.PI / 2 * a, u = (d, f, p, v) => {
      let y = p + v / s * (Math.PI / 2);
      return [d + a * Math.cos(y), f + a * Math.sin(y), Math.cos(y), Math.sin(y)];
    }, c = i;
    return c < o ? [e6 + a + c, t, 0, -1] : (c -= o, c < s ? u(r - a, t + a, -Math.PI / 2, c) : (c -= s, c < l ? [r, t + a + c, 1, 0] : (c -= l, c < s ? u(r - a, n - a, 0, c) : (c -= s, c < o ? [r - a - c, n, 0, 1] : (c -= o, c < s ? u(e6 + a, n - a, Math.PI / 2, c) : (c -= s, c < l ? [e6, n - a - c, -1, 0] : u(e6 + a, t + a, Math.PI, c - l)))))));
  }
  function N9(e6, t) {
    let r = 7 + e6 + 3, n = 7 + t + 3, a = Math.min(18, (r - 4) / 4, (n - 4) / 4), i = r - 4 - 2 * a, o = 2 * (i + n - 4 - 2 * a) + 2 * Math.PI * a, l = i * 0.22, s = i * 0.42, u = Math.round(Math.max(24, Math.min(160, (o + s) / 8))), c = [];
    for (let f = 0; f <= u; f++) {
      let p = (o + s) * f / u, [v, y, g, m] = D9(4, 4, r, n, a, (l + p) % o), h = (p < o ? -1 + 4.7 * (p / o) : 3.7 + 3.2 * ((p - o) / s)) + 0.7 * Math.sin(p / 23 + e6) + 0.4 * Math.sin(p / 9 + t);
      c.push([v + g * h, y + m * h]);
    }
    let d = `M${Kt(c[0][0])} ${Kt(c[0][1])}`;
    for (let f = 0; f < c.length - 1; f++) {
      let p = c[Math.max(0, f - 1)], v = c[f], y = c[f + 1], g = c[Math.min(c.length - 1, f + 2)];
      d += `C${Kt(v[0] + (y[0] - p[0]) / 6)} ${Kt(v[1] + (y[1] - p[1]) / 6)} ${Kt(y[0] - (g[0] - v[0]) / 6)} ${Kt(y[1] - (g[1] - v[1]) / 6)} ${Kt(y[0])} ${Kt(y[1])}`;
    }
    return d;
  }
  function L9(e6, t) {
    return Math.round(Math.max(600, Math.min(1100, 400 + (e6 + t) * 0.96)));
  }
  function M9(e6) {
    for (let t of e6.querySelectorAll("[data-live-mark-text]")) if (t.closest("[data-live-id]") === e6) return t;
    return e6;
  }
  function P9(e6) {
    let t = [], r = e6.closest("dialog"), n = document.createTreeWalker(e6, NodeFilter.SHOW_TEXT), a = document.createRange();
    for (let i = n.nextNode(); i; i = n.nextNode()) {
      let o = i.parentElement;
      if (o.closest(".file-visually-hidden") || o.closest("dialog") !== r) continue;
      let l = parseFloat(getComputedStyle(o).fontSize);
      a.selectNodeContents(i);
      for (let s of a.getClientRects()) t.push({ left: s.left, top: s.top, width: s.width, height: s.height, size: l });
    }
    return t;
  }
  function ob(e6) {
    for (let r of e6.children) if (r.hasAttribute("data-live-marks")) return r;
    let t = document.createElement("div");
    return t.setAttribute("data-live-marks", ""), t.setAttribute("aria-hidden", "true"), e6.appendChild(t);
  }
  function lb(e6, t, r, n, a, i, o) {
    let l = document.createElementNS(ab, "svg");
    l.setAttribute("data-live-drawn", e6), l.setAttribute("data-live-for", t), l.setAttribute("viewBox", n), l.setAttribute("preserveAspectRatio", "none"), l.style.cssText = `left:${Kt(r.left)}px;top:${Kt(r.top)}px;width:${Kt(r.width)}px;height:${Kt(r.height)}px;--file-live-mark-ms:${i}ms;--file-live-mark-wait:${o}ms`;
    let s = document.createElementNS(ab, "path");
    return s.setAttribute("d", a), e6 === "loop" && s.setAttribute("pathLength", "1"), l.appendChild(s), l;
  }
  function _9(e6, t) {
    let r = () => {
      a.disconnect(), clearTimeout(i);
    }, n = () => {
      r(), t();
    }, a = new IntersectionObserver((o) => o.some((l) => l.intersectionRatio >= 0.5) && n(), { threshold: 0.5 }), i = setTimeout(n, 700);
    return a.observe(e6), r;
  }
  function V9(e6, t) {
    let r = e6.getBoundingClientRect(), n = e6.querySelector(".file-drawer-header")?.getBoundingClientRect().bottom ?? r.top, a = r.bottom - (parseFloat(getComputedStyle(e6).scrollPaddingBottom) || 0), i = t.getBoundingClientRect(), o = a - n - i.height, l = o > 2 * sb ? o / 2 : sb, s = matchMedia("(prefers-reduced-motion: reduce)").matches;
    e6.scrollTo({ top: e6.scrollTop + i.top - n - l, behavior: s ? "auto" : "smooth" });
  }
  function Kl(e6, t) {
    let r = e6.nodes;
    return t.op === "update" ? r[t.id] !== void 0 : t.op === "add" ? !t.parent || r[t.parent] !== void 0 : true;
  }
  function us(e6, t) {
    return jt.start(), (0, Y5.useSyncExternalStore)(jt.subscribe, e6, () => t);
  }
  function G5() {
    return us(jt.getOpen, null);
  }
  function Pm(e6) {
    return us(() => jt.getData().nodes[e6], void 0);
  }
  function Y9(e6, t) {
    let r = us(() => jt.getData().values[e6], void 0);
    return r === void 0 ? t : r;
  }
  function K5(e6) {
    return us(() => jt.items(e6), q5);
  }
  function q9(e6) {
    return us(() => jt.item(e6), void 0);
  }
  function X5(e6) {
    return { add(t, r) {
      jt.getData().nodes[e6] || jt.write({ actor: Kc, op: "add", id: e6, type: um });
      let n = G9();
      return jt.edit({ actor: Kc, op: "add", id: n, parent: e6, after: r, type: cm, props: t }), n;
    }, update(t, r) {
      jt.edit({ actor: Kc, op: "update", id: t, props: r });
    }, remove(t) {
      jt.edit({ actor: Kc, op: "remove", id: t });
    } };
  }
  function fa(e6) {
    return typeof e6 == "string" ? e6 : "";
  }
  function K9({ props: e6, children: t }) {
    let r = (0, Cb.useContext)(md), n = G5() === r;
    return (0, Se.jsx)(V5, { ...e6, open: n, onOpenChange: (a) => jt.setOpen(a ? r : null), children: t });
  }
  function Q5(e6, t) {
    let r = `${e6}:${t}`;
    ub.has(r) || (ub.add(r), console.warn(`Live node "${e6}" ${t}`));
  }
  function J5({ id: e6 }) {
    return (0, Ql.jsx)(Z5, { id: e6 });
  }
  function Z9(e6) {
    let t = Pm(e6)?.children ?? [], r = G5() === e6;
    return (0, e3.useEffect)(() => jt.holdDetail(e6), [e6]), { open: r, onOpenChange: (n) => jt.setOpen(n ? e6 : null), children: t.map((n) => (0, t3.jsx)(J5, { id: n }, n)) };
  }
  function J9(e6) {
    return (0, r3.jsx)("div", { ...e6, "data-live-reveal": "" });
  }
  function bd(e6, t) {
    let r = he(), n = sm(), a = Rb(), i = (0, ni.useRef)(false), [o, l] = (0, ni.useState)(null), [s, u] = (0, ni.useState)([]), c = t.photos[0], d = { type: "shopping.action", action: eN, product: { number: e6.number, title: e6.title, brand: e6.brand ?? null, meta: e6.meta ?? null, price: t.price ?? null, merchant: t.merchant ?? null, selection: t.selection ?? null, variant: t.variant ? { title: t.options.map((h) => t.chosen[h.name]).join(" / "), price: t.variant.price ?? null, listPrice: t.variant.listPrice ?? null, available: t.variant.available ?? null } : null, photo: c ? { src: c.src.startsWith("data:") ? null : c.src, alt: c.alt } : null } }, f = JSON.stringify(d), p = o === f, v = s.includes(f), y = p && ["forbidden", "invalid", "conflict", "unavailable"].includes(a.status), g = async () => {
      if (!(i.current || a.canRetry || v || y)) {
        i.current = true, l(f);
        try {
          (await a.wakeAgent({ content: d })).status === "accepted" && u((h) => [...h, f]);
        } finally {
          i.current = false;
        }
      }
    }, m = async () => {
      (await a.retry()).status === "accepted" && o && u((h) => [...h, o]);
    };
    return { available: n.isOwnerUser && e6.merchant !== void 0, soldOut: t.variant?.available === false, sent: v, sending: p && a.busy, disabled: a.busy || a.canRetry || a.retryAfterMs > 0 || v || y, send: g, canRetry: a.canRetry, retryDisabled: a.busy || a.retryAfterMs > 0, retry: m, message: o && !["sending", "accepted"].includes(a.status) ? `${r.buy}: ${a.message}` : "" };
  }
  function tN() {
    return (0, Pt.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: (0, Pt.jsx)("path", { d: "M20.5 12C20.5 9.76676 19.686 8.06004 18.2871 6.89355C16.8661 5.70886 14.7409 5 12 5C9.25912 5 7.13392 5.70886 5.71288 6.89355C4.31396 8.06004 3.49999 9.76677 3.49999 12C3.49999 12.4778 3.67754 13.2204 3.91698 13.9678C4.14619 14.6832 4.39417 15.2886 4.45995 15.4463C4.47153 15.474 4.45918 15.4447 4.47753 15.4883L4.51269 15.5781L4.55273 15.6973C4.71413 16.2258 4.88032 17.3955 4.10253 18.9609C4.45806 18.9447 4.80995 18.8667 5.14062 18.752C5.48117 18.6338 5.77064 18.4882 5.9746 18.3721C6.07544 18.3146 6.15337 18.2661 6.20312 18.2334C6.22792 18.2171 6.2459 18.2042 6.25585 18.1973C6.25889 18.1952 6.26114 18.1935 6.26269 18.1924C6.57078 17.9671 6.98047 17.9376 7.31835 18.1152C8.64944 18.8149 10.295 19 12 19C14.7409 19 16.8661 18.2911 18.2871 17.1064C19.686 15.94 20.5 14.2332 20.5 12ZM22.5 12C22.5 14.7665 21.4668 17.06 19.5674 18.6436C17.6898 20.2087 15.0646 21 12 21C10.3808 21 8.55858 20.8483 6.91699 20.1357C6.63773 20.2919 6.25326 20.4829 5.79589 20.6416C4.84476 20.9715 3.45924 21.2047 2.07226 20.5479C1.80018 20.419 1.59992 20.1742 1.52831 19.8818C1.45679 19.5894 1.52128 19.28 1.70312 19.04C2.39144 18.1322 2.60883 17.4279 2.66894 16.9775C2.72939 16.5244 2.63731 16.2736 2.63476 16.2666L2.63378 16.2646C2.63187 16.2601 2.63059 16.2546 2.62695 16.2461C2.62373 16.2386 2.61901 16.2282 2.61425 16.2168L2.61327 16.2158C2.53665 16.0321 2.2661 15.369 2.01269 14.5781C1.76944 13.8189 1.49999 12.8165 1.49999 12C1.49999 9.23347 2.5332 6.93995 4.43261 5.35645C6.31017 3.79128 8.93544 3 12 3C15.0646 3 17.6898 3.79129 19.5674 5.35645C21.4668 6.93996 22.5 9.23348 22.5 12Z" }) });
  }
  function rN(e6) {
    return { idle: { icon: (0, Pt.jsx)(tN, {}), label: e6.buy, shortLabel: e6.buyShort, variant: "active" }, sending: { icon: (0, Pt.jsx)(YD, { className: "file-spin", size: 16 }), label: e6.sending, variant: "disabled" }, sent: { icon: (0, Pt.jsx)(g5, { size: 16 }), label: e6.sentToInstinct, shortLabel: e6.sent, variant: "disabled" } };
  }
  function as({ state: e6 }) {
    let t = he(), r = (0, ni.useMemo)(() => rN(t), [t]);
    return e6.available ? (0, Pt.jsxs)("div", { className: "file-product-actions", children: [e6.soldOut ? (0, Pt.jsx)(Pn, { className: "file-product-action", pill: true, "data-kind": "checkout", disabled: true, children: t.soldOut }) : (0, Pt.jsx)(Pn, { className: "file-product-action", variant: "primary", pill: true, "data-kind": "checkout", "data-sent": e6.sent, disabled: e6.disabled, onClick: () => {
      e6.send();
    }, states: r, state: e6.sending ? "sending" : e6.sent ? "sent" : "idle" }), e6.message && (0, Pt.jsxs)("p", { className: "file-caption", role: "status", children: [e6.message, e6.canRetry && (0, Pt.jsxs)(Pt.Fragment, { children: [" ", (0, Pt.jsx)("button", { type: "button", disabled: e6.retryDisabled, onClick: () => {
      e6.retry();
    }, children: t.retry })] })] }), (0, Pt.jsx)("p", { className: "file-visually-hidden", role: "status", children: e6.sent ? t.sentToInstinct : "" })] }) : null;
  }
  function n3(e6, t = kb(void 0)) {
    return e6.badge ?? (e6.pick ? t.myPick : void 0);
  }
  function a3({ selection: e6 }) {
    let t = he();
    return e6.options.length === 0 ? null : (0, ut.jsxs)("div", { className: "file-variants", children: [e6.options.map((r) => {
      let n = e6.chosen[r.name], a = Object.entries(e6.chosen).filter(([i]) => i !== r.name).map(([, i]) => i).join(", ");
      return (0, ut.jsxs)("fieldset", { className: "file-variant", children: [(0, ut.jsx)("legend", { className: "file-visually-hidden", children: r.name }), (0, ut.jsxs)("span", { className: "file-variant-label", "aria-hidden": "true", children: [r.name, n ? (0, ut.jsx)("b", { children: n }) : (0, ut.jsx)("em", { children: t.choose(r.name) })] }), r === e6.swatches ? (0, ut.jsx)("div", { className: "file-swatches", children: r.values.map(({ value: i, swatch: o }) => {
        let l = e6.soldOut(r.name, i);
        return (0, ut.jsx)("button", { type: "button", className: l ? "file-swatch is-out" : "file-swatch", style: { background: o }, "aria-pressed": i === n, "aria-label": l ? t.valueSoldOut(i, a) : i, title: i, onClick: () => e6.choose(r.name, i) }, i);
      }) }) : (0, ut.jsx)("div", { className: "file-sizes", children: r.values.map(({ value: i }) => {
        let o = e6.soldOut(r.name, i);
        return (0, ut.jsx)(Pn, { className: "file-size", selected: i === n, unavailable: o, "aria-label": o ? t.valueSoldOut(i, "") : void 0, onClick: () => e6.choose(r.name, i), children: i }, i);
      }) })] }, r.name);
    }), e6.stock && (0, ut.jsx)("p", { className: e6.stock.tone ? `file-stock ${e6.stock.tone}` : "file-stock", "aria-live": "polite", children: e6.stock.text })] });
  }
  function _m({ view: e6, limit: t, label: r = false, choose: n }) {
    let a = e6.swatches;
    if (!a || a.values.length < 2) return null;
    let i = a.values.slice(0, t), o = a.values.length - i.length;
    return (0, ut.jsxs)("div", { className: "file-dots", role: n ? "group" : "img", "aria-label": n ? a.name : `${a.name}: ${a.values.map(({ value: l }) => l).join(", ")}`, children: [i.map(({ value: l, swatch: s }) => {
      let u = l === e6.swatch ? "file-dot is-current" : "file-dot";
      return n ? (0, ut.jsx)("button", { type: "button", className: u, style: { background: s }, "aria-pressed": l === e6.swatch, "aria-label": l, title: l, onClick: () => n(a.name, l) }, l) : (0, ut.jsx)("span", { className: u, style: { background: s } }, l);
    }), o > 0 && (0, ut.jsxs)("span", { className: "file-dots-more", children: ["+", o] }), r && e6.swatch && (0, ut.jsx)("span", { className: "file-dots-label", children: e6.swatch })] });
  }
  function o3(e6, t = String) {
    let r = e6.filter((n) => n !== void 0);
    return r.length > 0 && r.every((n) => t(n) === t(r[0])) ? r[0] : void 0;
  }
  function aN({ options: e6, swatches: t, chosen: r, unresolved: n, variants: a, variant: i }, o) {
    if (!a.some((c) => c.available !== void 0 || c.low !== void 0)) return;
    if (n.length > 0) return { text: o.chooseToCheckStock(n[0]) };
    if (!i) return;
    let l = e6.map((c) => r[c.name]), s = e6.filter((c) => c !== t).map((c) => r[c.name]), u = (s.length > 0 ? s : l).join(", ");
    if (i.available === false) return { tone: "is-out", text: o.soldOutIn(l.join(", ")) };
    if (i.low !== void 0) return { tone: "is-low", text: o.onlyLeftIn(i.low, u) };
    if (i.available) return { tone: "is-in", text: o.inStockIn(u) };
  }
  function l3(e6, t, r) {
    let n = e6.options ?? [], a = n.length > 0 ? e6.variants ?? [] : [], i = e6.selection, o = n.find((b) => b.values.length > 0 && b.values.every((k) => k.swatch)), l = n.length === 0 ? i?.options ?? {} : Object.fromEntries(n.flatMap((b) => {
      let k = t[b.name] ?? i?.options[b.name] ?? (b.values.length === 1 ? b.values[0].value : void 0);
      return k !== void 0 && b.values.some((L) => L.value === k) ? [[b.name, k]] : [];
    })), s = n.length === 0 ? i?.unresolvedOptions ?? [] : n.filter((b) => l[b.name] === void 0).map((b) => b.name), u = a.filter((b) => cb(b, l)), c = n.length > 0 && s.length === 0 ? u[0] : void 0, d = o ? l[o.name] : void 0, f = db(u) ?? (o && d !== void 0 ? db(a.filter((b) => b.options[o.name] === d)) : void 0) ?? e6.photos, p = u.filter((b) => b.price !== void 0), v = p.length > 0 && p.every((b) => b.price === p[0].price) ? p[0].price : void 0, y = v !== void 0 && p.every((b) => b.listPrice === p[0].listPrice) ? p[0].listPrice : void 0, g = (b, k) => a.filter((L) => cb(L, { ...l, [b]: k })), m = Object.entries(t).every(([b, k]) => i?.options[b] === k), h = c?.id ?? (m ? i?.variantId : void 0), w = Object.fromEntries(Object.entries(i?.options ?? {}).filter(([b]) => !n.some((k) => k.name === b)));
    return { options: n, swatches: o, swatch: d, chosen: l, unresolved: s, variant: c, photos: f, price: v ?? e6.price, listPrice: y, merchant: e6.merchant && { name: e6.merchant.name, url: o3(u.map((b) => b.url)) ?? e6.merchant.url }, stock: aN({ options: n, swatches: o, chosen: l, unresolved: s, variants: a, variant: c }, r), soldOut: (b, k) => {
      let L = g(b, k);
      return L.length > 0 && L.every((D) => D.available === false);
    }, offered: (b, k) => a.length === 0 || g(b, k).length > 0, selection: n.length === 0 ? i : { ...i?.productId !== void 0 && { productId: i.productId }, ...h !== void 0 && { variantId: h }, options: { ...w, ...l }, unresolvedOptions: s, ...i?.quantity !== void 0 && { quantity: i.quantity } } };
  }
  function s3(e6) {
    let t = he(), [r, n] = (0, i3.useState)({});
    return e6.map((a) => ({ ...l3(a, r[a.number] ?? {}, t), choose: (i, o) => n((l) => ({ ...l, [a.number]: { ...l[a.number], [i]: o } })) }));
  }
  function ds(e6) {
    return s3([e6])[0];
  }
  function ud(e6) {
    return e6.options.find((t) => t !== e6.swatches);
  }
  function u3(e6, t) {
    let r = ud(e6);
    if (!r) return;
    let n = r.values.map((o) => o.value).filter((o) => e6.offered(r.name, o)), a = n.filter((o) => !e6.soldOut(r.name, o)), i = n.filter((o) => e6.soldOut(r.name, o));
    if (n.length !== 0) return a.length === 0 ? t.soldOut : i.length === 0 ? fb(a) : a.length === 1 ? t.inStock(a[0]) : `${fb(a)} \xB7 ${t.valuesSoldOut(i)}`;
  }
  function kd({ product: e6 }) {
    let t = n3(e6, he());
    return (0, ae.jsxs)("span", { className: "file-tags", children: [(0, ae.jsx)("span", { className: e6.pick ? "file-pill is-pick" : "file-pill", children: e6.number }), t && (0, ae.jsx)("span", { className: "file-badge", children: t })] });
  }
  function iN({ product: e6, photo: t }) {
    let r = he();
    return (0, ae.jsxs)("span", { className: "file-product-photo", children: [t ? (0, ae.jsx)("img", { src: t.src, alt: t.alt, style: kr(t), loading: "lazy" }) : (0, ae.jsx)("span", { className: "file-product-empty", children: r.noPhoto }), (0, ae.jsx)(kd, { product: e6 })] });
  }
  function Am({ price: e6, listPrice: t }) {
    let r = he();
    return (0, ae.jsxs)(ae.Fragment, { children: [(0, ae.jsx)("bdi", { children: e6 }), t && (0, ae.jsxs)("s", { className: "file-price-was", children: [(0, ae.jsx)("span", { className: "file-visually-hidden", children: r.was }), (0, ae.jsx)("bdi", { children: t })] })] });
  }
  function Tm({ photos: e6, label: t, onOpen: r }) {
    let n = he(), a = wd(), i = e6.map((o, l) => (0, ae.jsx)("button", { type: "button", className: "file-product-zoom", "aria-label": n.fullScreen(o.alt), onClick: () => r(l), children: (0, ae.jsx)("img", { src: o.src, alt: o.alt, style: kr(o), loading: "lazy" }) }, o.src));
    return e6.length > 1 ? (0, ae.jsx)(b5, { ...a, bleed: true, className: "file-photos", "data-layout": "strip", role: "region", "aria-label": t, tabIndex: 0, children: i }) : (0, ae.jsx)("div", { ...a, className: "file-photos is-single", "data-layout": "strip", role: "region", "aria-label": t, children: i });
  }
  function Fm({ product: e6, view: t, source: r = false }) {
    let n = he(), a = r && t.merchant ? (0, ae.jsx)("span", { className: "file-product-source", children: (0, ae.jsxs)(Dm, { href: t.merchant.url, children: [n.viewAt(t.merchant.name), (0, ae.jsx)(Rm, { size: 14 })] }) }) : null;
    return (0, ae.jsxs)("div", { className: "file-product-copy", children: [(0, ae.jsxs)("div", { className: "file-product-line", children: [(0, ae.jsx)("span", { className: "file-product-name file-hover-underline", children: e6.title }), t.price && (0, ae.jsx)("span", { className: "file-product-price", children: (0, ae.jsx)(Am, { price: t.price, listPrice: t.listPrice }) })] }), (e6.brand || e6.meta) && (0, ae.jsx)("span", { className: "file-product-brand", children: [e6.brand, e6.meta].filter(Boolean).join(" \xB7 ") }), e6.note ? (0, ae.jsxs)("p", { className: "file-product-note", children: [e6.note, a] }) : a && (0, ae.jsx)("p", { className: "file-product-note", children: a })] });
  }
  function c3({ product: e6, selection: t, action: r }) {
    let n = he(), [a, i] = (0, cs.useState)(null), o = t.photos;
    return (0, ae.jsxs)("div", { className: "file-product-detail", children: [(0, ae.jsxs)("div", { className: "file-product-gallery", children: [o.length > 0 ? (0, ae.jsx)(Tm, { photos: o, label: n.photosOf(e6.title), onOpen: i }, o[0].src) : (0, ae.jsx)("span", { className: "file-product-empty", children: n.noPhoto }), (0, ae.jsx)(kd, { product: e6 })] }), (0, ae.jsxs)("div", { className: "file-product-info", children: [(0, ae.jsx)(Fm, { product: e6, view: t, source: true }), (0, ae.jsx)(a3, { selection: t }), e6.details && e6.details.length > 0 && (0, ae.jsx)(xd, { items: e6.details }), e6.merchant && (r === void 0 ? (0, ae.jsx)(oN, { product: e6, selection: t }) : r)] }), a !== null && (0, ae.jsx)(ss, { photos: o, start: a, title: e6.title, detail: t.swatch, onClose: () => i(null) })] });
  }
  function oN({ product: e6, selection: t }) {
    let r = bd(e6, t);
    return (0, ae.jsx)(as, { state: r });
  }
  function lN({ product: e6, action: t }) {
    let r = ds(e6);
    return (0, ae.jsx)(c3, { product: e6, selection: r, action: t });
  }
  function $m({ product: e6, selection: t, onClose: r, action: n }) {
    let [a, i] = (0, cs.useState)(true), o = (0, cs.useRef)(null), l = Sm(o, a), s = () => l(() => {
      i(false), r?.();
    });
    return a ? (0, ae.jsxs)("dialog", { ref: o, className: "file-product-modal", "aria-label": e6.title, onCancel: (u) => {
      u.preventDefault(), s();
    }, onClick: (u) => {
      if (u.target !== u.currentTarget) return;
      let c = u.currentTarget.getBoundingClientRect();
      (u.clientX < c.left || u.clientX > c.right || u.clientY < c.top || u.clientY > c.bottom) && s();
    }, children: [(0, ae.jsx)("div", { className: "file-product-modal-header", children: (0, ae.jsx)(vd, { onClick: s }) }), (0, ae.jsx)(c3, { product: e6, selection: t, action: n })] }) : null;
  }
  function sN({ product: e6, onClose: t, action: r }) {
    let n = ds(e6);
    return (0, ae.jsx)($m, { product: e6, selection: n, onClose: t, action: r });
  }
  function mb(e6, t) {
    if (typeof e6 == "string") {
      let a = hb(e6);
      return a ? { src: a, alt: t } : void 0;
    }
    if (!e6 || typeof e6 != "object") return;
    let r = e6, n = hb(br(r.src));
    if (n) return { src: n, alt: br(r.alt) ?? t, fit: r.fit === "contain" || r.fit === "cover" ? r.fit : void 0, position: br(r.position), background: br(r.background) };
  }
  function uN(e6) {
    let t = gb.get(e6);
    if (t) return t;
    let r = e6, n = br(r.title) ?? "", a = Array.isArray(r.photos) ? r.photos.flatMap((l) => mb(l, n) ?? []) : [], i = mb(r.photo, n), o = { id: e6.id, title: n, detail: br(r.detail), note: br(r.note), done: r.done === true, photo: i, photos: a.length > 0 ? a : i ? [i] : [], price: br(r.price), was: br(r.was), store: br(r.store), rating: pb(r.rating), reviews: pb(r.reviews), badge: br(r.badge), url: br(r.url) };
    return gb.set(e6, o), o;
  }
  function Zl(e6) {
    if (!e6) return;
    let t = e6.style.height || `${h3}px`, r = e6.style.transition;
    e6.style.transition = "none", e6.style.height = "auto";
    let n = `${e6.scrollHeight}px`;
    e6.style.height = t, e6.getBoundingClientRect(), e6.style.transition = r, e6.style.height = n;
  }
  function Xc(e6) {
    e6 && (e6.style.height = `${h3}px`);
  }
  function zm(e6, t, r) {
    (0, de.useEffect)(() => {
      if (!t) return;
      let n = (a) => {
        e6.current?.contains(a.target) || r();
      };
      return document.addEventListener("pointerdown", n), () => document.removeEventListener("pointerdown", n);
    });
  }
  function cN(e6) {
    let t = typeof window < "u" && !!window.instinctFile, { ready: r, isOwnerUser: n } = sm(), a = !!Pm(e6), i = !t || r && n;
    return { editable: i, addable: i && (!t || a) };
  }
  function dN({ collection: e6, checks: t = false }) {
    let { editable: r, addable: n } = cN(e6), a = K5(e6), i = (0, de.useMemo)(() => a.map(uN), [a]), o = (0, de.useMemo)(() => X5(e6), [e6]), l = he(), [s, u] = (0, de.useState)(null), [c, d] = (0, de.useState)(false), [f, p] = (0, de.useState)(false), [v, y] = (0, de.useState)(false), g = (0, de.useRef)(false), m = (0, de.useRef)(null), h = s ? i.findIndex((x) => x.id === s.id) : -1;
    (0, de.useEffect)(() => {
      s && !s.lifted && !g.current && (m.current?.getBoundingClientRect(), u({ ...s, lifted: true }));
    }, [s]), (0, de.useEffect)(() => {
      c && (m.current?.getBoundingClientRect(), p(true));
    }, [c]), (0, de.useEffect)(() => {
      s && h === -1 && (g.current = false, u(null));
    }, [s, h]);
    let w = (x) => {
      !s && !c && u({ id: x, lifted: false });
    }, b = (x) => {
      !s || g.current || (g.current = true, fN(m.current?.querySelector(`[data-live-id="${CSS.escape(s.id)}"]`)), u({ ...s, lifted: false }), setTimeout(() => {
        x?.(), g.current = false, u(null);
      }, om));
    }, k = !!s?.lifted, L = c && f, D = (x) => t ? (0, z.jsx)(wN, { done: !!x.done, label: x.title, onToggle: r ? () => o.update(x.id, { done: x.done ? null : true }) : void 0 }) : void 0;
    return (0, z.jsxs)("ul", { ref: m, ...ld(e6), className: "file-list", "data-checks": t ? "" : void 0, children: [i.map((x, S) => {
      let N = s?.id === x.id;
      return (0, z.jsx)("li", { ...ld(x.id, { mark: "stroke" }), className: "file-list-row", "data-above": k && S < h || L ? "" : void 0, "data-lifted": N && k ? "" : void 0, "data-quiet-line": k && (S === h || S === h + 1) ? "" : void 0, children: N && !ha(x) ? (0, z.jsx)(vb, { item: x, check: D(x), lifted: k, menu: [{ label: l.listDelete, destructive: true, onSelect: () => b(() => o.remove(x.id)) }], onDone: (A) => b(() => hN(o, x, A)) }) : (0, z.jsx)(pN, { item: x, check: D(x), open: N, lifted: N && k, edits: r ? o : void 0, onOpen: r || ha(x) ? () => w(x.id) : void 0, onClose: b }) }, x.id);
    }), n && (0, z.jsx)("li", { className: "file-list-row file-list-add-row", "data-above": L ? "" : void 0, "data-quiet-line": L || k && h === i.length - 1 ? "" : void 0, "data-hidden": s ? "" : void 0, children: c ? (0, z.jsx)(vb, { lifted: f, onAdd: (x) => o.add(x), onDone: (x) => {
      p(false), setTimeout(() => {
        x && o.add(x), d(false), y(!!x);
      }, om);
    } }) : (0, z.jsxs)("button", { type: "button", className: "file-list-add", "data-returning": v ? "" : void 0, disabled: !!s, onClick: () => d(true), children: [(0, z.jsx)(v5, { size: 16 }), (0, z.jsx)("span", { children: l.listAdd })] }) })] });
  }
  function fN(e6) {
    if (!e6 || e6.getBoundingClientRect().top >= 0) return;
    let t = e6.nextElementSibling ?? e6, r = () => t === e6 ? e6.getBoundingClientRect().bottom : t.getBoundingClientRect().top, n = r(), a = performance.now() + om * 2, i = () => {
      let o = r() - n;
      Math.abs(o) >= 0.5 && window.scrollBy(0, o), performance.now() < a && requestAnimationFrame(i);
    };
    requestAnimationFrame(i);
  }
  function hN(e6, t, r) {
    if (!r) {
      e6.remove(t.id);
      return;
    }
    r.title === t.title && (r.detail ?? "") === ho(t) || e6.update(t.id, { title: r.title, [d3(t)]: r.detail ?? null });
  }
  function p3() {
    return (0, z.jsx)("span", { "aria-hidden": "true", className: "file-list-pillow" });
  }
  function vb({ item: e6, check: t, lifted: r, menu: n, onAdd: a, onDone: i }) {
    let o = he(), l = a !== void 0, [s, u] = (0, de.useState)(e6?.title ?? ""), [c, d] = (0, de.useState)(e6 ? ho(e6) : ""), f = (0, de.useRef)(null), p = (0, de.useRef)(null), v = (0, de.useRef)(null), y = (0, de.useRef)(false), g = (0, de.useRef)(null), m = () => {
      let [D, x] = [s.trim(), c.trim()];
      return D ? { title: D, ...x ? { detail: x } : {} } : x ? { title: x } : null;
    }, h = (D = m()) => {
      y.current || (y.current = true, !e6 && D === null ? g.current = null : e6 && D === null ? g.current = { title: e6.title, detail: ho(e6) } : D && (g.current = { title: D.title, detail: D.detail ?? "" }), Xc(p.current), Xc(v.current), i(D));
    };
    zm(f, true, () => h()), (0, de.useEffect)(() => {
      let D = p.current;
      D.focus(), D.setSelectionRange(D.value.length, D.value.length);
    }, []), (0, de.useEffect)(() => {
      r && (Zl(p.current), Zl(v.current));
    }, [r]);
    let w = (D) => {
      if (D.key === "Escape") D.preventDefault(), e6 ? (u(e6.title), d(ho(e6)), h({ title: e6.title, detail: ho(e6) || void 0 })) : h(null);
      else if (D.key === "Enter" && !D.nativeEvent.isComposing) {
        D.preventDefault();
        let x = m();
        a && x ? (a(x), u(""), d(""), Xc(p.current), Xc(v.current), p.current?.focus()) : h(x);
      }
    }, b = g.current ?? { title: s, detail: c }, k = r || !!b.detail.trim(), L = (D, x, S, N, A) => (0, z.jsx)("textarea", { ref: D, rows: 1, className: x, "data-hidden": !l && !r ? "" : void 0, "aria-label": S, placeholder: S === o.listItem ? o.listAdd : o.listDetail, enterKeyHint: l ? "next" : "done", value: N, onKeyDown: w, onChange: (P) => {
      A(P.target.value), Zl(P.target);
    } });
    return (0, z.jsxs)("div", { ref: f, className: "file-list-editor", "data-lifted": r ? "" : void 0, "data-done": e6?.done ? "" : void 0, children: [(0, z.jsx)(p3, {}), t, l && (0, z.jsxs)("span", { "aria-hidden": "true", className: "file-list-lead", "data-gone": r || g.current ? "" : void 0, children: [(0, z.jsx)(v5, { size: 16 }), (0, z.jsx)("span", { className: "file-list-lead-check" })] }), (0, z.jsxs)("div", { className: "file-list-fields", children: [!l && (0, z.jsxs)("span", { "aria-hidden": "true", className: "file-list-ghost", children: [(0, z.jsx)("span", { className: "file-list-title", children: b.title }), b.detail.trim() && (0, z.jsx)("span", { className: "file-list-sub", children: b.detail })] }), L(p, "file-list-field file-list-title", o.listItem, s, u), (0, z.jsx)("div", { className: "file-list-detail", "data-open": k ? "" : void 0, children: (0, z.jsx)("div", { className: "file-list-detail-inner", children: L(v, "file-list-field file-list-sub", o.listDetail, c, d) }) })] }), n && (0, z.jsx)("span", { className: "file-list-fades-in", children: (0, z.jsx)(g3, { entries: n }) })] });
  }
  function pN({ item: e6, check: t, open: r, lifted: n, edits: a, onOpen: i, onClose: o }) {
    let l = he(), s = (0, de.useRef)(null), u = e6.photos, c = e6.photo ?? u[0], d = e6.note?.trim(), f = ha(e6) && !!(e6.price || e6.was || e6.rating !== void 0), p = ha(e6) ? d || e6.detail : ho(e6) || void 0;
    zm(s, n, () => o()), (0, de.useEffect)(() => {
      if (!n) return;
      let g = (m) => {
        m.key === "Escape" && o();
      };
      return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
    }, [n, o]);
    let v = f3(e6.url), y = [...v ? [{ label: l.listOpenLink, href: v }] : [], ...a ? [{ label: l.listDelete, destructive: true, onSelect: () => o(() => a.remove(e6.id)) }] : []];
    return (0, z.jsxs)("div", { ref: s, className: "file-list-card", "data-lifted": n ? "" : void 0, "data-done": e6.done ? "" : void 0, "data-product": ha(e6) ? "" : void 0, children: [(0, z.jsx)(p3, {}), t, (0, z.jsxs)("div", { className: "file-list-stack", children: [(0, z.jsxs)("div", { className: "file-list-summary", "data-card": ha(e6) ? "" : void 0, children: [i && (0, z.jsx)("button", { type: "button", className: "file-list-hit", "aria-label": a ? l.listEdit(e6.title) : e6.title, "aria-expanded": n, onClick: i }), (0, z.jsxs)("span", { className: "file-list-text", children: [(0, z.jsx)("span", { className: "file-list-title file-list-held", children: e6.title }), f ? (0, z.jsxs)("span", { className: "file-list-sub file-list-fades file-list-price-line", children: [e6.price && (0, z.jsx)("span", { className: "file-list-price", children: e6.price }), e6.was && (0, z.jsx)("s", { className: "file-list-was", children: e6.was }), e6.rating !== void 0 && (0, z.jsx)(m3, { rating: e6.rating, reviews: e6.reviews })] }) : p && (0, z.jsx)("span", { className: "file-list-sub file-list-fades", "data-note": d && ha(e6) ? "" : void 0, children: p })] }), c && (0, z.jsx)("img", { className: "file-list-thumb file-list-fades", src: c.src, alt: "", style: kr(c) })] }), ha(e6) && (0, z.jsx)("div", { className: "file-list-reveal", children: (0, z.jsx)("div", { className: "file-list-reveal-inner", children: r && (0, z.jsx)(mN, { item: e6, photo: c, photos: u, link: v, twoLines: f || !!p, menu: y, onNote: a ? (g) => a.update(e6.id, { note: g || null }) : void 0 }) }) })] })] });
  }
  function mN({ item: e6, photo: t, photos: r, link: n, twoLines: a, menu: i, onNote: o }) {
    let l = he(), [s, u] = (0, de.useState)(e6.note ?? ""), [c, d] = (0, de.useState)(null), f = r, p = (0, de.useRef)(null);
    (0, de.useEffect)(() => Zl(p.current), []);
    let v = e6.store ?? (n ? new URL(n).hostname : void 0), y = n && v ? (0, z.jsxs)("a", { className: "file-list-source", href: n, target: "_blank", rel: "noopener noreferrer", children: [l.viewAt(v), (0, z.jsx)(Rm, { size: 14 })] }) : v && (0, z.jsx)("span", { className: "file-list-source", children: v });
    return (0, z.jsxs)("div", { className: "file-list-details", "data-two-lines": a ? "" : void 0, children: [(0, z.jsx)("div", { className: "file-list-copy", children: (0, z.jsxs)("div", { className: "file-list-body", children: [(0, z.jsxs)("div", { className: "file-list-head", children: [(0, z.jsx)("span", { className: "file-list-title file-list-swap", children: e6.title }), i.length > 0 && (0, z.jsx)("span", { className: "file-list-shows", children: (0, z.jsx)(g3, { entries: i }) })] }), (e6.price || e6.was || e6.rating !== void 0) && (0, z.jsxs)("div", { className: "file-list-group", children: [(e6.price || e6.was) && (0, z.jsxs)("span", { className: "file-list-price-line", children: [e6.price && (0, z.jsx)("span", { className: "file-list-price", children: e6.price }), e6.was && (0, z.jsx)("s", { className: "file-list-was", children: e6.was })] }), e6.rating !== void 0 && (0, z.jsx)("span", { className: "file-list-price-line", children: (0, z.jsx)(m3, { rating: e6.rating, reviews: e6.reviews }) })] }), (0, z.jsxs)("div", { className: "file-list-group file-list-words", children: [e6.detail && (0, z.jsx)("span", { className: "file-list-sub", children: e6.detail }), !o && e6.note && (0, z.jsx)("span", { className: "file-list-sub file-list-note", children: e6.note }), o && (0, z.jsx)("textarea", { ref: p, rows: 1, className: "file-list-field file-list-note", "aria-label": l.listNote, placeholder: l.listNote, enterKeyHint: "done", value: s, onChange: (g) => {
      u(g.target.value), Zl(g.target);
    }, onKeyDown: (g) => {
      g.key === "Enter" && !g.nativeEvent.isComposing && (g.preventDefault(), g.currentTarget.blur());
    }, onBlur: () => {
      s.trim() !== (e6.note ?? "") && o(s.trim());
    } })] }), n && (0, z.jsx)(yN, { item: e6, photo: t, link: n }), y && (0, z.jsx)("div", { className: "file-list-foot", children: y })] }) }), r.length > 0 && (0, z.jsxs)("div", { className: "file-list-photos", children: [(0, z.jsxs)("div", { className: "file-list-strip file-product-gallery", children: [(0, z.jsx)(Tm, { photos: f, label: l.photosOf(e6.title), onOpen: d }), e6.badge && (0, z.jsx)("span", { className: "file-list-badge", children: e6.badge })] }), (0, z.jsx)("div", { className: "file-list-photo-stack", children: f.map((g, m) => (0, z.jsxs)("button", { type: "button", className: "file-list-photo", "aria-label": l.fullScreen(g.alt), onClick: () => d(m), children: [(0, z.jsx)("img", { src: g.src, alt: g.alt, style: kr(g), loading: "lazy" }), m === 0 && e6.badge && (0, z.jsx)("span", { className: "file-list-badge", children: e6.badge })] }, g.src)) })] }), r.length > 1 && (0, z.jsx)(vN, {}), c !== null && (0, z.jsx)(ss, { photos: f, start: c, title: e6.title, onClose: () => d(null) })] });
  }
  function gN(e6, t, r) {
    return { number: 1, title: e6.title, brand: e6.store, meta: e6.detail, price: e6.price, note: e6.note, badge: e6.badge, photos: t ? [t] : [], merchant: r ? { name: e6.store ?? new URL(r).hostname, url: r } : void 0 };
  }
  function vN() {
    let e6 = he(), t = (0, de.useRef)(null), r = (0, de.useRef)(null), [n, a] = (0, de.useState)(null), i = () => t.current.closest(".file-list-reveal-inner"), o = (s) => {
      let u = s.getBoundingClientRect().top - s.scrollTop;
      return [...s.querySelectorAll(".file-list-photo-stack > .file-list-photo")].map((c) => c.getBoundingClientRect().top - u - 12);
    };
    (0, de.useEffect)(() => {
      let s = i(), u = s.parentElement, c = () => {
        r.current = null;
      }, d = () => {
        r.current !== null && Math.abs(s.scrollTop - r.current) < 2 && c();
        let f = s.scrollHeight - s.clientHeight, p = o(s), v = p[p.length - 1] ?? 0;
        a(f < 2 ? null : { atStart: s.scrollTop < 2, atEnd: s.scrollTop > Math.min(f, v) - 2 });
      };
      d(), s.addEventListener("scroll", d, { passive: true });
      for (let f of rs) s.addEventListener(f, c, { passive: true });
      return s.addEventListener("load", d, true), u.addEventListener("transitionend", d), window.addEventListener("resize", d), () => {
        s.removeEventListener("scroll", d);
        for (let f of rs) s.removeEventListener(f, c);
        s.removeEventListener("load", d, true), u.removeEventListener("transitionend", d), window.removeEventListener("resize", d);
      };
    }, []);
    let l = (s) => {
      let u = i(), c = o(u), d = r.current ?? u.scrollTop, f = s > 0 ? c.find((v) => v > d + 2) : [...c].reverse().find((v) => v < d - 2), p = Math.min(u.scrollHeight - u.clientHeight, Math.max(0, f ?? (s > 0 ? u.scrollHeight : 0)));
      r.current = p, u.scrollTo({ top: p, behavior: "smooth" });
    };
    return (0, z.jsx)("div", { ref: t, className: "file-list-photo-arrows", children: n && (0, z.jsxs)(z.Fragment, { children: [(0, z.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": e6.previousPhoto, disabled: n.atStart, onClick: () => l(-1), children: km }), (0, z.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": e6.nextPhoto, disabled: n.atEnd, onClick: () => l(1), children: Em })] }) });
  }
  function yN({ item: e6, photo: t, link: r }) {
    let n = (0, de.useMemo)(() => gN(e6, t, r), [e6, t, r]), a = bd(n, ds(n));
    return (0, z.jsx)("div", { className: "file-list-action", children: (0, z.jsx)(as, { state: a }) });
  }
  function m3({ rating: e6, reviews: t }) {
    let { locale: r } = he(), n = `${Math.min(Math.max(e6, 0), 5) / 5 * 100}%`;
    return (0, z.jsxs)("span", { className: "file-list-rating", children: [(0, z.jsx)("span", { children: new Intl.NumberFormat(r, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(e6) }), (0, z.jsxs)("span", { "aria-hidden": "true", className: "file-list-stars", children: [(0, z.jsx)("span", { className: "file-list-stars-on", style: { width: n }, children: yb }), yb] }), t !== void 0 && (0, z.jsxs)("span", { children: ["(", new Intl.NumberFormat(r, { notation: "compact", maximumFractionDigits: 1 }).format(t).replace(/K$/, "k"), ")"] })] });
  }
  function wN({ done: e6, label: t, onToggle: r }) {
    return (0, z.jsxs)("button", { type: "button", role: "checkbox", "aria-checked": e6, "aria-label": t, className: "file-list-check", "data-done": e6 ? "" : void 0, disabled: !r, onClick: r, children: [(0, z.jsx)("span", { className: "file-list-check-fill" }), (0, z.jsx)("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: (0, z.jsx)("path", { d: "M5 12.5l4.5 4.5L19 7.5", pathLength: 1 }) })] });
  }
  function g3({ entries: e6 }) {
    let t = he(), [r, n] = (0, de.useState)(false), a = (0, de.useRef)(null);
    return zm(a, r, () => n(false)), (0, z.jsxs)("span", { ref: a, className: "file-list-menu-anchor", children: [(0, z.jsx)("button", { type: "button", className: "file-list-more", "aria-label": t.listMore, "aria-haspopup": "menu", "aria-expanded": r, onClick: () => n(!r), children: (0, z.jsx)(qD, { size: 16 }) }), r && (0, z.jsx)("span", { role: "menu", className: "file-list-menu", onKeyDown: (i) => {
      i.key === "Escape" && n(false);
    }, children: e6.map((i) => i.href ? (0, z.jsx)("a", { role: "menuitem", className: "file-list-menu-item", href: i.href, target: "_blank", rel: "noopener noreferrer", onClick: () => n(false), children: i.label }, i.label) : (0, z.jsx)("button", { type: "button", role: "menuitem", className: "file-list-menu-item", "data-destructive": i.destructive ? "" : void 0, onClick: () => {
      n(false), i.onSelect?.();
    }, children: i.label }, i.label)) })] });
  }
  function v3({ height: e6 = 16, title: t = "Instinct" }) {
