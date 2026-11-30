    G(En(), "useHref() may be used only in the context of a <Router> component.");
    let { basename: r, navigator: n } = B.useContext(mt), { hash: a, pathname: i, search: o } = Wa(e6, { relative: t }), l = i;
    return r !== "/" && (l = i === "/" ? r : nr([r, i])), n.createHref({ pathname: l, search: o, hash: a });
  }
  function En() {
    return B.useContext(la) != null;
  }
  function Ke() {
    return G(En(), "useLocation() may be used only in the context of a <Router> component."), B.useContext(la).location;
  }
  function n2() {
    return B.useContext(la).navigationType;
  }
  function a2(e6) {
    G(En(), "useMatch() may be used only in the context of a <Router> component.");
    let { pathname: t } = Ke();
    return B.useMemo(() => Ua(e6, Cw(t)), [t, e6]);
  }
  function o2(e6) {
    B.useContext(mt).static || B.useLayoutEffect(e6);
  }
  function Rn() {
    let { isDataRoute: e6 } = B.useContext(It);
    return e6 ? gR() : sR();
  }
  function sR() {
    G(En(), "useNavigate() may be used only in the context of a <Router> component.");
    let e6 = B.useContext(Tr), { basename: t, navigator: r } = B.useContext(mt), { matches: n } = B.useContext(It), { pathname: a } = Ke(), i = JSON.stringify(lc(n)), o = B.useRef(false);
    return o2(() => {
      o.current = true;
    }), B.useCallback((s, u = {}) => {
      if (Re(o.current, i2), !o.current) return;
      if (typeof s == "number") {
        r.go(s);
        return;
      }
      let c = Dl(s, JSON.parse(i), a, u.relative === "path");
      e6 == null && t !== "/" && (c.pathname = c.pathname === "/" ? t : nr([t, c.pathname])), Ha(typeof s == "string" ? s : Ue(s), r.createHref(c), Rp(r), "reject"), (u.replace ? r.replace : r.push)(c, u.state, u);
    }, [t, r, i, a, e6]);
  }
  function s2() {
    return B.useContext(l2);
  }
  function Ap(e6) {
    let t = B.useContext(It).outlet;
    return B.useMemo(() => t && B.createElement(l2.Provider, { value: e6 }, t), [t, e6]);
  }
  function Pl() {
    let { matches: e6 } = B.useContext(It);
    return e6[e6.length - 1]?.params ?? {};
  }
  function Wa(e6, { relative: t } = {}) {
    let { matches: r } = B.useContext(It), { pathname: n } = Ke(), a = JSON.stringify(lc(r));
    return B.useMemo(() => Dl(e6, JSON.parse(a), n, t === "path"), [e6, a, n, t]);
  }
  function Tp(e6, t) {
    return u2(e6, t);
  }
  function u2(e6, t, r) {
    G(En(), "useRoutes() may be used only in the context of a <Router> component.");
    let { navigator: n } = B.useContext(mt), { matches: a } = B.useContext(It), i = a[a.length - 1], o = i ? i.params : {}, l = i ? i.pathname : "/", s = i ? i.pathnameBase : "/", u = i && i.route;
    if (Kr) {
      let g = u && u.path || "";
      m2(l, !u || g.endsWith("*") || g.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${l}" (under <Route path="${g}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${g}"> to <Route path="${g === "/" ? "*" : `${g}/*`}">.`);
    }
    let c = Ke(), d;
    if (t) {
      let g = typeof t == "string" ? Dt(t) : t;
      G(s === "/" || g.pathname?.startsWith(s), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${s}" but pathname "${g.pathname}" was given in the \`location\` prop.`), d = g;
    } else d = c;
    let f = d.pathname || "/", p = f;
    if (s !== "/") {
      let g = s.replace(/^\//, "").split("/");
      p = "/" + f.replace(/^\//, "").split("/").slice(g.length).join("/");
    }
    let v = r && r.state.matches.length ? r.state.matches.map((g) => Object.assign(g, { route: r.manifest[g.route.id] || g.route })) : eo(e6, { pathname: p });
    Kr && (Re(u || v != null, `No routes matched location "${d.pathname}${d.search}${d.hash}" `), Re(v == null || v[v.length - 1].route.element !== void 0 || v[v.length - 1].route.Component !== void 0 || v[v.length - 1].route.lazy !== void 0, `Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`));
    let y = d2(v && v.map((g) => Object.assign({}, g, { params: Object.assign({}, o, g.params), pathname: nr([s, n.encodeLocation ? n.encodeLocation(g.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : g.pathname]), pathnameBase: g.pathnameBase === "/" ? s : nr([s, n.encodeLocation ? n.encodeLocation(g.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : g.pathnameBase]) })), a, r);
    return t && y ? B.createElement(la.Provider, { value: { location: { pathname: "/", search: "", hash: "", state: null, key: "default", mask: void 0, ...d }, navigationType: "POP" } }, y) : y;
  }
  function uR() {
    let e6 = Ya(), t = Be(e6) ? `${e6.status} ${e6.statusText}` : e6 instanceof Error ? e6.message : JSON.stringify(e6), r = e6 instanceof Error ? e6.stack : null, n = "rgba(200,200,200, 0.5)", a = { padding: "0.5rem", backgroundColor: n }, i = { padding: "2px 4px", backgroundColor: n }, o = null;
    return Kr && (console.error("Error handled by React Router default ErrorBoundary:", e6), o = B.createElement(B.Fragment, null, B.createElement("p", null, "\u{1F4BF} Hey developer \u{1F44B}"), B.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", B.createElement("code", { style: i }, "ErrorBoundary"), " or", " ", B.createElement("code", { style: i }, "errorElement"), " prop on your route."))), B.createElement(B.Fragment, null, B.createElement("h2", null, "Unexpected Application Error!"), B.createElement("h3", { style: { fontStyle: "italic" } }, t), r ? B.createElement("pre", { style: a }, r) : null, o);
  }
  function dR({ children: e6, error: t }) {
    let { basename: r, navigator: n } = B.useContext(mt);
    if (typeof t == "object" && t && "digest" in t && typeof t.digest == "string") {
      let a = cc(t.digest);
      if (a) {
        let i = ep.get(t);
        if (i) throw i;
        let o = Lw(a.location, r), l = o.absoluteURL || o.to;
        if (Ha(a.location, l, Rp(n), "allow-explicit"), wr(l)) throw new Error("Invalid redirect location");
        if (Nw && !ep.get(t)) if (o.isExternal || a.reloadDocument) window.location.href = l;
        else {
          let s = Promise.resolve().then(() => window.__reactRouterDataRouter.navigate(o.to, { replace: a.replace }));
          throw ep.set(t, s), s;
        }
        return B.createElement("meta", { httpEquiv: "refresh", content: `0;url=${l}` });
      }
    }
    return e6;
  }
  function fR({ routeContext: e6, match: t, children: r }) {
    let n = B.useContext(Tr);
    return n && n.static && n.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (n.staticContext._deepestRenderedBoundaryId = t.route.id), B.createElement(It.Provider, { value: e6 }, r);
  }
  function d2(e6, t = [], r) {
    let n = r?.state;
    if (e6 == null) {
      if (!n) return null;
      if (n.errors) e6 = n.matches;
      else if (t.length === 0 && !n.initialized && n.matches.length > 0) e6 = n.matches;
      else return null;
    }
    let a = e6, i = n?.errors;
    if (i != null) {
      let c = a.findIndex((d) => d.route.id && i?.[d.route.id] !== void 0);
      G(c >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(i).join(",")}`), a = a.slice(0, Math.min(a.length, c + 1));
    }
    let o = false, l = -1;
    if (r && n) {
      o = n.renderFallback;
      for (let c = 0; c < a.length; c++) {
        let d = a[c];
        if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (l = c), d.route.id) {
          let { loaderData: f, errors: p } = n, v = d.route.loader && !f.hasOwnProperty(d.route.id) && (!p || p[d.route.id] === void 0);
          if (d.route.lazy || v) {
            r.isStatic && (o = true), l >= 0 ? a = a.slice(0, l + 1) : a = [a[0]];
            break;
          }
        }
      }
    }
    let s = r?.onError, u = n && s ? (c, d) => {
      s(c, { location: n.location, params: n.matches?.[0]?.params ?? {}, pattern: yn(n.matches), errorInfo: d });
    } : void 0;
    return a.reduceRight((c, d, f) => {
      let p, v = false, y = null, g = null;
      n && (p = i && d.route.id ? i[d.route.id] : void 0, y = d.route.errorElement || cR, o && (l < 0 && f === 0 ? (m2("route-fallback", false, "No `HydrateFallback` element provided to render during initial hydration"), v = true, g = null) : l === f && (v = true, g = d.route.hydrateFallbackElement || null)));
      let m = t.concat(a.slice(0, f + 1)), h = () => {
        let w;
        return p ? w = y : v ? w = g : d.route.Component ? w = B.createElement(d.route.Component, null) : d.route.element ? w = d.route.element : w = c, B.createElement(fR, { match: d, routeContext: { outlet: c, matches: m, isDataRoute: n != null }, children: w });
      };
      return n && (d.route.ErrorBoundary || d.route.errorElement || f === 0) ? B.createElement(c2, { location: n.location, revalidation: n.revalidation, component: y, error: p, children: h(), routeContext: { outlet: null, matches: m, isDataRoute: true }, onError: u }) : h();
    }, null);
  }
  function Fp(e6) {
    return `${e6} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function $p(e6) {
    let t = B.useContext(Tr);
    return G(t, Fp(e6)), t;
  }
  function Qr(e6) {
    let t = B.useContext(Xr);
    return G(t, Fp(e6)), t;
  }
  function hR(e6) {
    let t = B.useContext(It);
    return G(t, Fp(e6)), t;
  }
  function no(e6) {
    let t = hR(e6), r = t.matches[t.matches.length - 1];
    return G(r.route.id, `${e6} can only be used on routes that contain a unique "id"`), r.route.id;
  }
  function pR() {
    return no("useRouteId");
  }
  function zp() {
    let e6 = Qr("useNavigation");
    return B.useMemo(() => {
      let { matches: t, historyAction: r, ...n } = e6.navigation;
      return n;
    }, [e6.navigation]);
  }
  function f2() {
    let e6 = $p("useRevalidator"), t = Qr("useRevalidator"), r = B.useCallback(async () => {
      await e6.router.revalidate();
    }, [e6.router]);
    return B.useMemo(() => ({ revalidate: r, state: t.revalidation }), [r, t.revalidation]);
  }
  function _l() {
    let { matches: e6, loaderData: t } = Qr("useMatches");
    return B.useMemo(() => e6.map((r) => bw(r, t)), [e6, t]);
  }
  function Al() {
    let e6 = Qr("useLoaderData"), t = no("useLoaderData");
    return e6.loaderData[t];
  }
  function h2(e6) {
    return Qr("useRouteLoaderData").loaderData[e6];
  }
  function Tl() {
    let e6 = Qr("useActionData"), t = no("useLoaderData");
    return e6.actionData ? e6.actionData[t] : void 0;
  }
  function Ya() {
    let e6 = B.useContext(Pp), t = Qr("useRouteError"), r = no("useRouteError");
    return e6 !== void 0 ? e6 : t.errors?.[r];
  }
  function Op() {
    return B.useContext(Xi)?._data;
  }
  function p2() {
    return B.useContext(Xi)?._error;
  }
  function Ip(e6) {
    let { router: t, basename: r } = $p("useBlocker"), n = Qr("useBlocker"), [a, i] = B.useState(""), o = B.useCallback((l) => {
      if (typeof e6 != "function") return !!e6;
      if (r === "/") return e6(l);
      let { currentLocation: s, nextLocation: u, historyAction: c } = l;
      return e6({ currentLocation: { ...s, pathname: Ze(s.pathname, r) || s.pathname }, nextLocation: { ...u, pathname: Ze(u.pathname, r) || u.pathname }, historyAction: c });
    }, [r, e6]);
    return B.useEffect(() => {
      let l = String(++mR);
      return i(l), () => t.deleteBlocker(l);
    }, [t]), B.useEffect(() => {
      a !== "" && t.getBlocker(a, o);
    }, [t, a, o]), a && n.blockers.has(a) ? n.blockers.get(a) : vn;
  }
  function gR() {
    let { router: e6 } = $p("useNavigate"), t = no("useNavigate"), r = B.useRef(false);
    return o2(() => {
      r.current = true;
    }), B.useCallback(async (a, i = {}) => {
      Re(r.current, i2), r.current && (typeof a == "number" ? await e6.navigate(a) : await e6.navigate(a, { fromRouteId: t, ...i }));
    }, [e6, t]);
  }
  function m2(e6, t, r) {
    !t && !ow[e6] && (ow[e6] = true, Re(false, r));
  }
  function g2(...e6) {
    let t = no("useRoute"), r = e6[0] ?? t, n = Qr("useRoute"), a = n.matches.find(({ route: i }) => i.id === r);
    if (a !== void 0) return { handle: a.route.handle, loaderData: n.loaderData[r], actionData: n.actionData?.[r] };
  }
  function lw(e6) {
    return { id: e6.route.id, pathname: e6.pathname, params: e6.params, handle: e6.route.handle };
  }
  function v2() {
    let { location: e6, historyAction: t, matches: r, navigation: n } = Qr("unstable_useRouterState"), a = B.useMemo(() => ({ type: t, location: e6, searchParams: new URLSearchParams(e6.search), params: r[r.length - 1]?.params ?? {}, matches: r.map((o) => lw(o)) }), [e6, r, t]), i = B.useMemo(() => {
      if (n.state === "idle") return null;
      let o = { type: n.historyAction, location: n.location, searchParams: new URLSearchParams(n.location.search), params: n.matches[n.matches.length - 1]?.params ?? {}, matches: n.matches.map((l) => lw(l)) };
      return n.state === "loading" ? { ...o, state: "loading", formMethod: n.formMethod, formAction: n.formAction, formEncType: n.formEncType, formData: n.formData, json: n.json, text: n.text } : { ...o, state: "submitting", formMethod: n.formMethod, formAction: n.formAction, formEncType: n.formEncType, formData: n.formData, json: n.json, text: n.text };
    }, [n]);
    return B.useMemo(() => ({ active: a, pending: i }), [a, i]);
  }
  function Qi(e6, t) {
    !e6 && !sw[t] && (sw[t] = true, console.warn(t));
  }
  function wR(e6) {
    return uw ? uw(e6) : [e6, yR];
  }
  function Sn(e6) {
    let t = { hasErrorBoundary: e6.hasErrorBoundary || e6.ErrorBoundary != null || e6.errorElement != null };
    return e6.Component && (Kr && e6.element && Re(false, "You should not include both `Component` and `element` on your route - `Component` will be used."), Object.assign(t, { element: V.createElement(e6.Component), Component: void 0 })), e6.HydrateFallback && (Kr && e6.hydrateFallbackElement && Re(false, "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used."), Object.assign(t, { hydrateFallbackElement: V.createElement(e6.HydrateFallback), HydrateFallback: void 0 })), e6.ErrorBoundary && (Kr && e6.errorElement && Re(false, "You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used."), Object.assign(t, { errorElement: V.createElement(e6.ErrorBoundary), ErrorBoundary: void 0 })), t;
  }
  function fc(e6, t) {
    return Va({ basename: t?.basename, getContext: t?.getContext, future: t?.future, history: nc({ initialEntries: t?.initialEntries, initialIndex: t?.initialIndex }), hydrationData: t?.hydrationData, routes: e6, hydrationRouteProperties: qa, mapRouteProperties: Sn, dataStrategy: t?.dataStrategy, patchRoutesOnNavigation: t?.patchRoutesOnNavigation, instrumentations: t?.instrumentations }).initialize();
  }
  function Fl({ router: e6, flushSync: t, onError: r, useTransitions: n }) {
    n = Mp() || n;
    let [i, o] = V.useState(e6.state), [l, s] = wR(i), [u, c] = V.useState(), [d, f] = V.useState({ isTransitioning: false }), [p, v] = V.useState(), [y, g] = V.useState(), [m, h] = V.useState(), w = V.useRef(/* @__PURE__ */ new Map()), b = V.useCallback((x, { deletedFetchers: S, newErrors: N, flushSync: A, viewTransitionOpts: P }) => {
      N && r && Object.values(N).forEach((I) => r(I, { location: x.location, params: x.matches[0]?.params ?? {}, pattern: yn(x.matches) })), x.fetchers.forEach((I, re) => {
        I.data !== void 0 && w.current.set(re, I.data);
      }), S.forEach((I) => w.current.delete(I)), Qi(A === false || t != null, 'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.');
      let _ = e6.window != null && e6.window.document != null && typeof e6.window.document.startViewTransition == "function";
      if (Qi(P == null || _, "You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available."), !P || !_) {
        t && A ? t(() => o(x)) : n === false ? o(x) : V.startTransition(() => {
          n === true && s((I) => cw(I, x)), o(x);
        });
        return;
      }
      if (t && A) {
        t(() => {
          y && (p?.resolve(), y.skipTransition()), f({ isTransitioning: true, flushSync: true, currentLocation: P.currentLocation, nextLocation: P.nextLocation });
        });
        let I = e6.window.document.startViewTransition(() => {
          t(() => o(x));
        });
        I.finished.finally(() => {
          t(() => {
            v(void 0), g(void 0), c(void 0), f({ isTransitioning: false });
          });
        }), t(() => g(I));
        return;
      }
      y ? (p?.resolve(), y.skipTransition(), h({ state: x, currentLocation: P.currentLocation, nextLocation: P.nextLocation })) : (c(x), f({ isTransitioning: true, flushSync: false, currentLocation: P.currentLocation, nextLocation: P.nextLocation }));
    }, [e6.window, t, y, p, n, s, r]);
    V.useLayoutEffect(() => e6.subscribe(b), [e6, b]), V.useEffect(() => {
      d.isTransitioning && !d.flushSync && v(new xR());
    }, [d]), V.useEffect(() => {
      if (p && u && e6.window) {
        let x = u, S = p.promise, N = e6.window.document.startViewTransition(async () => {
          n === false ? o(x) : V.startTransition(() => {
            n === true && s((A) => cw(A, x)), o(x);
          }), await S;
        });
        N.finished.finally(() => {
          v(void 0), g(void 0), c(void 0), f({ isTransitioning: false });
        }), g(N);
      }
    }, [u, p, e6.window, n, s]), V.useEffect(() => {
      p && u && l.location.key === u.location.key && p.resolve();
    }, [p, y, l.location, u]), V.useEffect(() => {
      !d.isTransitioning && m && (c(m.state), f({ isTransitioning: true, flushSync: false, currentLocation: m.currentLocation, nextLocation: m.nextLocation }), h(void 0));
    }, [d.isTransitioning, m]);
    let k = V.useMemo(() => ({ createHref: e6.createHref, createURL: e6.createURL, encodeLocation: e6.encodeLocation, go: (x) => e6.navigate(x), push: (x, S, N) => e6.navigate(x, { state: S, preventScrollReset: N?.preventScrollReset }), replace: (x, S, N) => e6.navigate(x, { replace: true, state: S, preventScrollReset: N?.preventScrollReset }) }), [e6]), L = e6.basename || "/", D = V.useMemo(() => ({ router: e6, navigator: k, static: false, basename: L, onError: r }), [e6, k, L, r]);
    return V.createElement(V.Fragment, null, V.createElement(Tr.Provider, { value: D }, V.createElement(Xr.Provider, { value: l }, V.createElement(ro.Provider, { value: w.current }, V.createElement(to.Provider, { value: d }, V.createElement(Cn, { basename: L, location: l.location, navigationType: l.historyAction, navigator: k, useTransitions: n }, V.createElement(bR, { routes: e6.routes, manifest: e6.manifest, future: e6.future, state: l, isStatic: false, onError: r })))))), null);
  }
  function cw(e6, t) {
    return { ...e6, navigation: t.navigation.state !== "idle" ? t.navigation : e6.navigation, revalidation: t.revalidation !== "idle" ? t.revalidation : e6.revalidation, actionData: t.navigation.state !== "submitting" ? t.actionData : e6.actionData, fetchers: t.fetchers };
  }
  function y2({ routes: e6, manifest: t, future: r, state: n, isStatic: a, onError: i }) {
    return u2(e6, void 0, { manifest: t, state: n, isStatic: a, onError: i, future: r });
  }
  function hc({ basename: e6, children: t, initialEntries: r, initialIndex: n, useTransitions: a }) {
    let i = V.useRef();
    i.current == null && (i.current = nc({ initialEntries: r, initialIndex: n, v5Compat: true }));
    let o = i.current, [l, s] = V.useState({ action: o.action, location: o.location }), u = V.useCallback((c) => {
      a === false ? s(c) : V.startTransition(() => s(c));
    }, [a]);
    return V.useLayoutEffect(() => o.listen(u), [o, u]), V.createElement(Cn, { basename: e6, children: t, location: l.location, navigationType: l.action, navigator: o, useTransitions: a });
  }
  function w2({ to: e6, replace: t, state: r, relative: n }) {
    G(En(), "<Navigate> may be used only in the context of a <Router> component.");
    let { static: a, navigator: i } = V.useContext(mt);
    Re(!a, "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");
    let { matches: o } = V.useContext(It), { pathname: l } = Ke(), s = Rn(), u = Dl(e6, lc(o), l, n === "path");
    Ha(typeof e6 == "string" ? e6 : Ue(e6), i.createHref(u), Rp(i), "reject");
    let c = JSON.stringify(u);
    return V.useEffect(() => {
      s(JSON.parse(c), { replace: t, state: r, relative: n });
    }, [s, c, n, t, r]), null;
  }
  function pc(e6) {
    return Ap(e6.context);
  }
  function $l(e6) {
    G(false, "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.");
  }
  function Cn({ basename: e6 = "/", children: t = null, location: r, navigationType: n = "POP", navigator: a, static: i = false, useTransitions: o }) {
    G(!En(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let l = e6.replace(/^\/*/, "/"), s = V.useMemo(() => ({ basename: l, navigator: a, static: i, useTransitions: o, future: {} }), [l, a, i, o]);
    typeof r == "string" && (r = Dt(r));
    let { pathname: u = "/", search: c = "", hash: d = "", state: f = null, key: p = "default", mask: v } = r, y = V.useMemo(() => {
      let g = Ze(u, l);
      return g == null ? null : { location: { pathname: g, search: c, hash: d, state: f, key: p, mask: v }, navigationType: n };
    }, [l, u, c, d, f, p, n, v]);
    return Re(y != null, `<Router basename="${l}"> is not able to match the URL "${u}${c}${d}" because it does not start with the basename, so the <Router> won't render anything.`), y == null ? null : V.createElement(mt.Provider, { value: s }, V.createElement(la.Provider, { children: t, value: y }));
  }
  function mc({ children: e6, location: t }) {
    return Tp(Zi(e6), t);
  }
  function x2({ children: e6, errorElement: t, resolve: r }) {
    let n = V.useContext(Tr), a = V.useContext(Xr), i = V.useCallback((o, l) => {
      n && n.onError && a && n.onError(o, { location: a.location, params: a.matches[0]?.params || {}, pattern: yn(a.matches), errorInfo: l });
    }, [n, a]);
    return V.createElement(kR, { resolve: r, errorElement: t, onError: i }, V.createElement(ER, null, e6));
  }
  function ER({ children: e6 }) {
    let t = Op(), r = typeof e6 == "function" ? e6(t) : e6;
    return V.createElement(V.Fragment, null, r);
  }
  function Zi(e6, t = []) {
    let r = [];
    return V.Children.forEach(e6, (n, a) => {
      if (!V.isValidElement(n)) return;
      let i = [...t, a];
      if (n.type === V.Fragment) {
        r.push.apply(r, Zi(n.props.children, i));
        return;
      }
      G(n.type === $l, `[${typeof n.type == "string" ? n.type : n.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`), G(!n.props.index || !n.props.children, "An index route cannot have child routes.");
      let o = { id: n.props.id || i.join("-"), caseSensitive: n.props.caseSensitive, element: n.props.element, Component: n.props.Component, index: n.props.index, path: n.props.path, middleware: n.props.middleware, loader: n.props.loader, action: n.props.action, hydrateFallbackElement: n.props.hydrateFallbackElement, HydrateFallback: n.props.HydrateFallback, errorElement: n.props.errorElement, ErrorBoundary: n.props.ErrorBoundary, hasErrorBoundary: n.props.hasErrorBoundary === true || n.props.ErrorBoundary != null || n.props.errorElement != null, shouldRevalidate: n.props.shouldRevalidate, handle: n.props.handle, lazy: n.props.lazy };
      n.props.children && (o.children = Zi(n.props.children, i)), r.push(o);
    }), r;
  }
  function k2(e6) {
    return d2(e6);
  }
  function E2() {
    return { params: Pl(), loaderData: Al(), actionData: Tl(), matches: _l() };
  }
  function R2({ children: e6 }) {
    let t = E2();
    return V.cloneElement(e6, t);
  }
  function gc(e6) {
    return function() {
      let r = E2();
      return V.createElement(e6, r);
    };
  }
  function S2() {
    return { params: Pl(), loaderData: Al(), actionData: Tl() };
  }
  function C2({ children: e6 }) {
    let t = S2();
    return V.cloneElement(e6, t);
  }
  function vc(e6) {
    return function() {
      let r = S2();
      return V.createElement(e6, r);
    };
  }
  function D2() {
    return { params: Pl(), loaderData: Al(), actionData: Tl(), error: Ya() };
  }
  function N2({ children: e6 }) {
    let t = D2();
    return V.cloneElement(e6, t);
  }
  function yc(e6) {
    return function() {
      let r = D2();
      return V.createElement(e6, r);
    };
  }
  function wc(e6) {
    return typeof HTMLElement < "u" && e6 instanceof HTMLElement;
  }
  function RR(e6) {
    return wc(e6) && e6.tagName.toLowerCase() === "button";
  }
  function SR(e6) {
    return wc(e6) && e6.tagName.toLowerCase() === "form";
  }
  function CR(e6) {
    return wc(e6) && e6.tagName.toLowerCase() === "input";
  }
  function DR(e6) {
    return !!(e6.metaKey || e6.altKey || e6.ctrlKey || e6.shiftKey);
  }
  function NR(e6, t) {
    return e6.button === 0 && (!t || t === "_self") && !DR(e6);
  }
  function El(e6 = "") {
    return new URLSearchParams(typeof e6 == "string" || Array.isArray(e6) || e6 instanceof URLSearchParams ? e6 : Object.keys(e6).reduce((t, r) => {
      let n = e6[r];
      return t.concat(Array.isArray(n) ? n.map((a) => [r, a]) : [[r, n]]);
    }, []));
  }
  function LR(e6, t) {
    let r = El(e6);
    return t && t.forEach((n, a) => {
      r.has(a) || t.getAll(a).forEach((i) => {
        r.append(a, i);
      });
    }), r;
  }
  function MR() {
    if (Bu === null) try {
      new FormData(document.createElement("form"), 0), Bu = false;
    } catch {
      Bu = true;
    }
    return Bu;
  }
  function tp(e6) {
    return e6 != null && !PR.has(e6) ? (Re(false, `"${e6}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ku}"`), null) : e6;
  }
  function _R(e6, t) {
    let r, n, a, i, o;
    if (SR(e6)) {
      let l = e6.getAttribute("action");
      n = l ? Ze(l, t) : null, r = e6.getAttribute("method") || Gu, a = tp(e6.getAttribute("enctype")) || Ku, i = new FormData(e6);
    } else if (RR(e6) || CR(e6) && (e6.type === "submit" || e6.type === "image")) {
      let l = e6.form;
      if (l == null) throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
      let s = e6.getAttribute("formaction") || l.getAttribute("action");
      if (n = s ? Ze(s, t) : null, r = e6.getAttribute("formmethod") || l.getAttribute("method") || Gu, a = tp(e6.getAttribute("formenctype")) || tp(l.getAttribute("enctype")) || Ku, i = new FormData(l, e6), !MR()) {
        let { name: u, type: c, value: d } = e6;
        if (c === "image") {
          let f = u ? `${u}.` : "";
          i.append(`${f}x`, "0"), i.append(`${f}y`, "0");
        } else u && i.append(u, d);
      }
    } else {
      if (wc(e6)) throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
      r = Gu, n = null, a = Ku, o = e6;
    }
    return i && a === "text/plain" && (o = i, i = void 0), { action: n, method: r.toLowerCase(), encType: a, formData: i, body: o };
  }
  function AR() {
    let e6 = new TextDecoder(), t = "";
    return new TransformStream({ transform(r, n) {
      let a = e6.decode(r, { stream: true }), i = (t + a).split(`
`);
      t = i.pop() || "";
      for (let o of i) n.enqueue(o);
    }, flush(r) {
      t && r.enqueue(t);
    } });
  }
  async function np(e6) {
    let { indices: t } = this, r = t.get(e6);
    if (r) return [r];
    if (e6 === void 0) return Vp;
    if (e6 === null) return ec;
    if (Number.isNaN(e6)) return jp;
    if (e6 === Number.POSITIVE_INFINITY) return Bp;
    if (e6 === Number.NEGATIVE_INFINITY) return Hp;
    if (e6 === 0 && 1 / e6 < 0) return Up;
    let n = this.index++;
    t.set(e6, n);
    let a = [[e6, n]];
    return await $R.call(this, a), n;
  }
  async function $R(e6) {
    let { deferred: t, indices: r, plugins: n, postPlugins: a } = this, i = this.stringified, o = rp(), l = (u) => {
      let c = r.get(u);
      if (c) return [c];
      if (u === void 0) return Vp;
      if (u === null) return ec;
      if (Number.isNaN(u)) return jp;
      if (u === Number.POSITIVE_INFINITY) return Bp;
      if (u === Number.NEGATIVE_INFINITY) return Hp;
      if (u === 0 && 1 / u < 0) return Up;
      let d = this.index++;
      return r.set(u, d), e6.push([u, d]), d;
    }, s = 0;
    for (; e6.length > 0; ) {
      let u = rp();
      ++s % 6e3 === 0 && u - o >= TR && (await FR(), o = rp());
      let [c, d] = e6.pop(), f = (v) => Object.keys(v).map((y) => `"_${l(y)}":${l(v[y])}`).join(","), p = null;
      switch (typeof c) {
        case "boolean":
        case "number":
        case "string":
          i[d] = JSON.stringify(c);
          break;
        case "bigint":
          i[d] = `["${M2}","${c}"]`;
          break;
        case "symbol": {
          let v = Symbol.keyFor(c);
          v ? i[d] = `["${T2}",${JSON.stringify(v)}]` : p = new Error("Cannot encode symbol unless created with Symbol.for()");
          break;
        }
        case "object": {
          if (!c) {
            i[d] = `${ec}`;
            break;
          }
          let v = Array.isArray(c), y = false;
          if (!v && n) for (let g of n) {
            let m = g(c);
            if (Array.isArray(m)) {
              y = true;
              let [h, ...w] = m;
              i[d] = `[${JSON.stringify(h)}`, w.length > 0 && (i[d] += `,${w.map((b) => l(b)).join(",")}`), i[d] += "]";
              break;
            }
          }
          if (!y) {
            let g = v ? "[" : "{";
            if (v) {
              for (let m = 0; m < c.length; m++) g += (m ? "," : "") + (m in c ? l(c[m]) : L2);
              i[d] = `${g}]`;
            } else if (c instanceof Date) {
              let m = c.getTime();
              i[d] = `["${P2}",${Number.isNaN(m) ? JSON.stringify("invalid") : m}]`;
            } else c instanceof URL ? i[d] = `["${F2}",${JSON.stringify(c.href)}]` : c instanceof RegExp ? i[d] = `["${A2}",${JSON.stringify(c.source)},${JSON.stringify(c.flags)}]` : c instanceof Set ? c.size > 0 ? i[d] = `["${dp}",${[...c].map((m) => l(m)).join(",")}]` : i[d] = `["${dp}"]` : c instanceof Map ? c.size > 0 ? i[d] = `["${cp}",${[...c].flatMap(([m, h]) => [l(m), l(h)]).join(",")}]` : i[d] = `["${cp}"]` : c instanceof Promise ? (i[d] = `["${qi}",${d}]`, t[d] = c) : c instanceof Error ? (i[d] = `["${Yi}",${JSON.stringify(c.message)}`, c.name !== "Error" && (i[d] += `,${JSON.stringify(c.name)}`), i[d] += "]") : Object.getPrototypeOf(c) === null ? i[d] = `["${_2}",{${f(c)}}]` : OR(c) ? i[d] = `{${f(c)}}` : p = new Error("Cannot encode object with prototype");
          }
          break;
        }
        default: {
          let v = Array.isArray(c), y = false;
          if (!v && n) for (let g of n) {
            let m = g(c);
            if (Array.isArray(m)) {
              y = true;
              let [h, ...w] = m;
              i[d] = `[${JSON.stringify(h)}`, w.length > 0 && (i[d] += `,${w.map((b) => l(b)).join(",")}`), i[d] += "]";
              break;
            }
          }
          y || (p = new Error("Cannot encode function or unexpected type"));
        }
      }
      if (p) {
        let v = false;
        if (a) for (let y of a) {
          let g = y(c);
          if (Array.isArray(g)) {
            v = true;
            let [m, ...h] = g;
            i[d] = `[${JSON.stringify(m)}`, h.length > 0 && (i[d] += `,${h.map((w) => l(w)).join(",")}`), i[d] += "]";
            break;
          }
        }
        if (!v) throw p;
      }
    }
  }
  function OR(e6) {
    let t = Object.getPrototypeOf(e6);
    return t === Object.prototype || t === null || Object.getOwnPropertyNames(t).sort().join("\0") === zR;
  }
  function hp(e6) {
    let { hydrated: t, values: r } = this;
    if (typeof e6 == "number") return dw.call(this, e6);
    if (!Array.isArray(e6) || !e6.length) throw new SyntaxError();
    let n = r.length;
    for (let a of e6) r.push(a);
    return t.length = r.length, dw.call(this, n);
  }
  function dw(e6) {
    let { hydrated: t, values: r, deferred: n, plugins: a } = this, i, o = [[e6, (s) => {
      i = s;
    }]], l = [];
    for (; o.length > 0; ) {
      let [s, u] = o.pop();
      switch (s) {
        case Vp:
          u(void 0);
          continue;
        case ec:
          u(null);
          continue;
        case jp:
          u(NaN);
          continue;
        case Bp:
          u(1 / 0);
          continue;
        case Hp:
          u(-1 / 0);
          continue;
        case Up:
          u(-0);
          continue;
      }
      if (t[s]) {
        u(t[s]);
        continue;
      }
      let c = r[s];
      if (!c || typeof c != "object") {
        t[s] = c, u(c);
        continue;
      }
      if (Array.isArray(c)) if (typeof c[0] == "string") {
        let [d, f, p] = c;
        switch (d) {
          case P2:
            u(t[s] = new Date(f));
            continue;
          case F2:
            u(t[s] = new URL(f));
            continue;
          case M2:
            u(t[s] = BigInt(f));
            continue;
          case A2:
            u(t[s] = new RegExp(f, p));
            continue;
          case T2:
            u(t[s] = Symbol.for(f));
            continue;
          case dp:
            let v = /* @__PURE__ */ new Set();
            t[s] = v;
            for (let b = c.length - 1; b > 0; b--) o.push([c[b], (k) => {
              v.add(k);
            }]);
            u(v);
            continue;
          case cp:
            let y = /* @__PURE__ */ new Map();
            t[s] = y;
            for (let b = c.length - 2; b > 0; b -= 2) {
              let k = [];
              o.push([c[b + 1], (L) => {
                k[1] = L;
              }]), o.push([c[b], (L) => {
                k[0] = L;
              }]), l.push(() => {
                y.set(k[0], k[1]);
              });
            }
            u(y);
            continue;
          case _2:
            let g = /* @__PURE__ */ Object.create(null);
            t[s] = g;
            for (let b of Object.keys(f).reverse()) {
              let k = [];
              o.push([f[b], (L) => {
                k[1] = L;
              }]), o.push([Number(b.slice(1)), (L) => {
                k[0] = L;
              }]), l.push(() => {
                g[k[0]] = k[1];
              });
            }
            u(g);
            continue;
          case qi:
            if (t[f]) u(t[s] = t[f]);
            else {
              let b = new $2();
              n[f] = b, u(t[s] = b.promise);
            }
            continue;
          case Yi:
            let [, m, h] = c, w = h && Vu && Ep.includes(h) && h in Vu && typeof Vu[h] == "function" ? new Vu[h](m) : new Error(m);
            t[s] = w, u(w);
            continue;
          case fp:
            u(t[s] = t[f]);
            continue;
          default:
            if (Array.isArray(a)) {
              let b = [], k = c.slice(1);
              for (let L = 0; L < k.length; L++) {
                let D = k[L];
                o.push([D, (x) => {
                  b[L] = x;
                }]);
              }
              l.push(() => {
                for (let L of a) {
                  let D = L(c[0], ...b);
                  if (D) {
                    u(t[s] = D.value);
                    return;
                  }
                }
                throw new SyntaxError();
              });
              continue;
            }
            throw new SyntaxError();
        }
      } else {
        let d = [];
        t[s] = d;
        for (let f = 0; f < c.length; f++) {
          let p = c[f];
          p !== L2 && o.push([p, (v) => {
            d[f] = v;
          }]);
        }
        u(d);
        continue;
      }
      else {
        let d = {};
        t[s] = d;
        for (let f of Object.keys(c).reverse()) {
          let p = [];
          o.push([c[f], (v) => {
            p[1] = v;
          }]), o.push([Number(f.slice(1)), (v) => {
            p[0] = v;
          }]), l.push(() => {
            d[p[0]] = p[1];
          });
        }
        u(d);
        continue;
      }
    }
    for (; l.length > 0; ) l.pop()();
    return i;
  }
  async function IR(e6, t) {
    let { plugins: r } = t ?? {}, n = new $2(), a = e6.pipeThrough(AR()).getReader(), i = { values: [], hydrated: [], deferred: {}, plugins: r }, o = await jR.call(i, a), l = n.promise;
    return o.done ? n.resolve() : l = HR.call(i, a).then(n.resolve).catch((s) => {
      for (let u of Object.values(i.deferred)) u.reject(s);
      n.reject(s);
    }), { done: l.then(() => a.closed), value: o.value };
  }
  async function jR(e6) {
    let t = await e6.read();
    if (!t.value) throw new SyntaxError();
    let r;
    try {
      r = JSON.parse(t.value);
    } catch {
      throw new SyntaxError();
    }
    return { done: t.done, value: hp.call(this, r) };
  }
  async function HR(e6) {
    let t = await e6.read();
    for (; !t.done; ) {
      if (!t.value) continue;
      let r = t.value;
      switch (r[0]) {
        case qi: {
          let n = r.indexOf(":"), a = Number(r.slice(1, n)), i = this.deferred[a];
          if (!i) throw new Error(`Deferred ID ${a} not found in stream`);
          let o = r.slice(n + 1), l;
          try {
            l = JSON.parse(o);
          } catch {
            throw new SyntaxError();
          }
          let s = hp.call(this, l);
          i.resolve(s);
          break;
        }
        case Yi: {
          let n = r.indexOf(":"), a = Number(r.slice(1, n)), i = this.deferred[a];
          if (!i) throw new Error(`Deferred ID ${a} not found in stream`);
          let o = r.slice(n + 1), l;
          try {
            l = JSON.parse(o);
          } catch {
            throw new SyntaxError();
          }
          let s = hp.call(this, l);
          i.reject(s);
          break;
        }
        default:
          throw new SyntaxError();
      }
      t = await e6.read();
    }
  }
  function z2(e6, t) {
    let { onComplete: r, plugins: n, postPlugins: a, signal: i } = t ?? {}, o = { deferred: {}, index: 0, indices: /* @__PURE__ */ new Map(), stringified: [], plugins: n, postPlugins: a, signal: i }, l = new TextEncoder(), s = 0;
    return new ReadableStream({ async start(c) {
      let d = await np.call(o, e6);
      if (Array.isArray(d)) throw new Error("This should never happen");
      d < 0 ? c.enqueue(l.encode(`${d}
`)) : (c.enqueue(l.encode(`[${o.stringified.join(",")}]
`)), s = o.stringified.length - 1);
      let f = /* @__PURE__ */ new WeakSet(), p = Promise.resolve();
      if (Object.keys(o.deferred).length) {
        let v, y = new Promise((g, m) => {
          if (v = g, i) {
            let h = () => m(i.reason || new Error("Signal was aborted."));
            i.aborted ? h() : i.addEventListener("abort", (w) => {
              h();
            });
          }
        });
        for (; Object.keys(o.deferred).length > 0; ) {
          for (let [g, m] of Object.entries(o.deferred)) f.has(m) || f.add(o.deferred[Number(g)] = Promise.race([y, m]).then((h) => (p = p.then(async () => {
            let w = await np.call(o, h);
            if (Array.isArray(w)) c.enqueue(l.encode(`${qi}${g}:[["${fp}",${w[0]}]]
`)), o.index++, s++;
            else if (w < 0) c.enqueue(l.encode(`${qi}${g}:${w}
`));
            else {
              let b = o.stringified.slice(s + 1).join(",");
              c.enqueue(l.encode(`${qi}${g}:[${b}]
`)), s = o.stringified.length - 1;
            }
          }), p), (h) => (p = p.then(async () => {
            (!h || typeof h != "object" || !(h instanceof Error)) && (h = new Error("An unknown error occurred"));
            let w = await np.call(o, h);
            if (Array.isArray(w)) c.enqueue(l.encode(`${Yi}${g}:[["${fp}",${w[0]}]]
`)), o.index++, s++;
            else if (w < 0) c.enqueue(l.encode(`${Yi}${g}:${w}
`));
            else {
              let b = o.stringified.slice(s + 1).join(",");
              c.enqueue(l.encode(`${Yi}${g}:[${b}]
`)), s = o.stringified.length - 1;
            }
          }), p)).finally(() => {
            delete o.deferred[Number(g)];
          }));
          await Promise.race(Object.values(o.deferred));
        }
        v();
      }
      await Promise.all(Object.values(o.deferred)), await p, c.close(), r?.();
    } });
  }
  async function O2(e6) {
    let t = { signal: e6.signal };
    if (e6.method !== "GET") {
      t.method = e6.method;
      let r = e6.headers.get("Content-Type");
      r && /\bapplication\/json\b/.test(r) ? (t.headers = { "Content-Type": r }, t.body = JSON.stringify(await e6.json())) : r && /\btext\/plain\b/.test(r) ? (t.headers = { "Content-Type": r }, t.body = await e6.text()) : r && /\bapplication\/x-www-form-urlencoded\b/.test(r) ? t.body = new URLSearchParams(await e6.text()) : t.body = await e6.formData();
    }
    return t;
  }
  function kn(e6) {
    return e6.replace(BR, (t) => UR[t]);
  }
  function Ct(e6, t) {
    if (e6 === false || e6 === null || typeof e6 > "u") throw new Error(t);
  }
  function Yp({ context: e6, identifier: t, reader: r, textDecoder: n, nonce: a }) {
    if (!e6.renderMeta || !e6.renderMeta.didRenderScripts) return null;
    e6.renderMeta.streamCache || (e6.renderMeta.streamCache = {});
    let { streamCache: i } = e6.renderMeta, o = i[t];
    if (o || (o = i[t] = r.read().then((c) => {
      i[t].result = { done: c.done, value: n.decode(c.value, { stream: true }) };
    }).catch((c) => {
      i[t].error = c;
    })), o.error) throw o.error;
    if (o.result === void 0) throw o;
    let { done: l, value: s } = o.result, u = s ? gr.createElement("script", { nonce: a, dangerouslySetInnerHTML: { __html: `window.__reactRouterContext.streamController.enqueue(${kn(JSON.stringify(s))});` } }) : null;
    return l ? gr.createElement(gr.Fragment, null, u, gr.createElement("script", { nonce: a, dangerouslySetInnerHTML: { __html: "window.__reactRouterContext.streamController.close();" } })) : gr.createElement(gr.Fragment, null, u, gr.createElement(gr.Suspense, null, gr.createElement(Yp, { context: e6, identifier: t + 1, reader: r, textDecoder: n, nonce: a })));
  }
  function bc(e6, t, r, n, a, i) {
    let o = j2(e6, (l) => {
      let s = t.routes[l.route.id];
      return Ct(s, "Route not found in manifest"), { hasLoader: s.hasLoader, hasClientLoader: s.hasClientLoader };
    }, KR, n, a, i);
    return async (l) => l.runClientMiddleware(o);
  }
  function j2(e6, t, r, n, a, i, o = () => true) {
    return async (l) => {
      let { request: s, matches: u, fetcherKey: c } = l, d = e6();
      if (s.method !== "GET") return VR(l, r, a, i);
      let f = u.some((p) => {
        let { hasLoader: v, hasClientLoader: y } = t(p);
        return p.shouldCallHandler() && v && !y;
      });
      return !n && !f ? WR(l, t, r, a, i) : c ? GR(l, r, a, i) : YR(l, d, t, r, n, a, i, o);
    };
  }
  async function VR(e6, t, r, n) {
    let a = e6.matches.find((l) => l.shouldCallHandler());
    Ct(a, "No action match found");
    let i, o = await a.resolve(async (l) => await l(async () => {
      let { data: u, status: c } = await t(e6, r, n, [a.route.id]);
      return i = c, Rl(u, a.route.id);
    }));
    return $e(o.result) || Be(o.result) || wn(o.result) ? { [a.route.id]: o } : { [a.route.id]: { type: o.type, result: kp(o.result, i) } };
  }
  async function WR(e6, t, r, n, a) {
    let i = e6.matches.filter((l) => l.shouldCallHandler()), o = {};
    return await Promise.all(i.map((l) => l.resolve(async (s) => {
      try {
        let { hasClientLoader: u } = t(l), c = l.route.id, d = u ? await s(async () => {
          let { data: f } = await r(e6, n, a, [c]);
          return Rl(f, c);
        }) : await s();
        o[l.route.id] = { type: "data", result: d };
      } catch (u) {
        o[l.route.id] = { type: "error", result: u };
      }
    }))), o;
  }
  async function YR(e6, t, r, n, a, i, o, l = () => true) {
    let s = /* @__PURE__ */ new Set(), u = false, c = e6.matches.map(() => fw()), d = fw(), f = {}, p = Promise.all(e6.matches.map(async (y, g) => y.resolve(async (m) => {
      c[g].resolve();
      let h = y.route.id, { hasLoader: w, hasClientLoader: b } = r(y), k = !y.shouldRevalidateArgs || y.shouldRevalidateArgs.actionStatus == null || y.shouldRevalidateArgs.actionStatus < 400;
      if (!y.shouldCallHandler(k)) {
        u || (u = y.shouldRevalidateArgs != null && w);
        return;
      }
      if (l(y) && b) {
        w && (u = true);
        try {
          let D = await m(async () => {
            let { data: x } = await n(e6, i, o, [h]);
            return Rl(x, h);
          });
          f[h] = { type: "data", result: D };
        } catch (D) {
          f[h] = { type: "error", result: D };
        }
        return;
      }
      w && s.add(h);
      try {
        let D = await m(async () => {
          let x = await d.promise;
          return Rl(x, h);
        });
        f[h] = { type: "data", result: D };
      } catch (D) {
        f[h] = { type: "error", result: D };
      }
    })));
    if (await Promise.all(c.map((y) => y.promise)), (!t.state.initialized && t.state.navigation.state === "idle" || s.size === 0) && !window.__reactRouterHdrActive) d.resolve({ routes: {} });
    else {
      let y = a && u && s.size > 0 ? [...s.keys()] : void 0;
      try {
        let g = await n(e6, i, o, y);
        d.resolve(g.data);
      } catch (g) {
        d.reject(g);
      }
    }
    return await p, await qR(d.promise, e6.matches, s, f), f;
  }
  async function qR(e6, t, r, n) {
    try {
      let a, i = await e6;
      if ("routes" in i) {
        for (let o of t) if (o.route.id in i.routes) {
          let l = i.routes[o.route.id];
          if ("error" in l) {
            a = l.error, n[o.route.id]?.result == null && (n[o.route.id] = { type: "error", result: a });
            break;
          }
        }
      }
      a !== void 0 && Array.from(r.values()).forEach((o) => {
        n[o].result instanceof I2 && (n[o].result = a);
      });
    } catch {
    }
  }
  async function GR(e6, t, r, n) {
    let a = e6.matches.find((l) => l.shouldCallHandler());
    Ct(a, "No fetcher match found");
    let i = a.route.id, o = await a.resolve(async (l) => l(async () => {
      let { data: s } = await t(e6, r, n, [i]);
      return Rl(s, i);
    }));
    return { [a.route.id]: o };
  }
  function H2(e6) {
    let t = e6.searchParams.getAll("index");
    e6.searchParams.delete("index");
    let r = [];
    for (let n of t) n && r.push(n);
    for (let n of r) e6.searchParams.append("index", n);
    return e6;
  }
  function kc(e6, t, r, n) {
    let a = typeof e6 == "string" ? new URL(e6, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : e6;
    return r ? a.pathname.endsWith("/") ? a.pathname = `${a.pathname}_.${n}` : a.pathname = `${a.pathname}.${n}` : a.pathname === "/" ? a.pathname = `_root.${n}` : t && Ze(a.pathname, t) === "/" ? a.pathname = `${Gi(t)}/_root.${n}` : a.pathname = `${Gi(a.pathname)}.${n}`, a;
  }
  async function KR(e6, t, r, n) {
    let { request: a } = e6, i = kc(a.url, t, r, "data");
    a.method === "GET" && (i = H2(i), n && i.searchParams.set("_routes", n.join(",")));
    let o = await fetch(i, await O2(a));
    if (o.status >= 400 && !o.headers.has("X-Remix-Response")) throw new lt(o.status, o.statusText, await o.text());
    if (o.status === 204 && o.headers.has("X-Remix-Redirect")) return { status: xc, data: { redirect: { redirect: o.headers.get("X-Remix-Redirect"), status: Number(o.headers.get("X-Remix-Status") || "302"), revalidate: o.headers.get("X-Remix-Revalidate") === "true", reload: o.headers.get("X-Remix-Reload-Document") === "true", replace: o.headers.get("X-Remix-Replace") === "true" } } };
    if (Wp.has(o.status)) {
      let l = {};
      return n && a.method !== "GET" && (l[n[0]] = { data: void 0 }), { status: o.status, data: { routes: l } };
    }
    Ct(o.body, "No response body to decode");
    try {
      let l = await Ga(o.body, window), s;
      if (a.method === "GET") {
        let u = l.value;
        Ar in u ? s = { redirect: u[Ar] } : s = { routes: u };
      } else {
        let u = l.value, c = n?.[0];
        Ct(c, "No routeId found for single fetch call decoding"), "redirect" in u ? s = { redirect: u } : s = { routes: { [c]: u } };
      }
      return { status: o.status, data: s };
    } catch {
      throw new Error("Unable to decode turbo-stream response");
    }
  }
  function Ga(e6, t) {
    return IR(e6, { plugins: [(r, ...n) => {
      if (r === "SanitizedError") {
        let [a, i, o] = n, l = Error;
        a && Ep.includes(a) && a in t && typeof t[a] == "function" && (l = t[a]);
        let s = new l(i);
        return s.stack = o, { value: s };
      }
      if (r === "ErrorResponse") {
        let [a, i, o] = n;
        return { value: new lt(i, o, a) };
      }
      if (r === "SingleFetchRedirect") return { value: { [Ar]: n[0] } };
      if (r === "SingleFetchClassInstance") return { value: n[0] };
      if (r === "SingleFetchFallback") return { value: void 0 };
    }] });
  }
  function Rl(e6, t) {
    if ("redirect" in e6) {
      let { redirect: n, revalidate: a, reload: i, replace: o, status: l } = e6.redirect;
      throw Ba(n, { status: l, headers: { ...a ? { "X-Remix-Revalidate": "yes" } : null, ...i ? { "X-Remix-Reload-Document": "yes" } : null, ...o ? { "X-Remix-Replace": "yes" } : null } });
    }
    let r = e6.routes[t];
    if (r == null) throw new I2(`No result found for routeId "${t}"`);
    if ("error" in r) throw r.error;
    if ("data" in r) return r.data;
    throw new Error(`Invalid response found for routeId "${t}"`);
  }
  function fw() {
    let e6, t, r = new Promise((n, a) => {
      e6 = async (i) => {
        n(i);
        try {
          await r;
        } catch {
        }
      }, t = async (i) => {
        a(i);
        try {
          await r;
        } catch {
        }
      };
    });
    return { promise: r, resolve: e6, reject: t };
  }
  async function U2(e6, t) {
    if (e6.id in t) return t[e6.id];
    try {
      let r = await import(e6.module);
      return t[e6.id] = r, r;
    } catch (r) {
      if (console.error(`Error loading route module \`${e6.module}\`, reloading page...`), console.error(r), window.__reactRouterContext && window.__reactRouterContext.isSpaMode && import_meta.hot) throw r;
      return window.location.reload(), new Promise(() => {
      });
    }
  }
  function XR(e6, t, r) {
    let n = e6.map((i) => {
      let o = t[i.route.id], l = r.routes[i.route.id];
      return [l && l.css ? l.css.map((s) => ({ rel: "stylesheet", href: s })) : [], o?.links?.() || []];
    }).flat(2), a = Gp(e6, r);
    return Y2(n, a);
  }
  function B2(e6) {
    return e6.css ? e6.css.map((t) => ({ rel: "stylesheet", href: t })) : [];
  }
  async function QR(e6) {
    if (!e6.css) return;
    let t = B2(e6);
    await Promise.all(t.map(W2));
  }
  async function V2(e6, t) {
    if (!e6.css && !t.links || !rS()) return;
    let r = [];
    if (e6.css && r.push(...B2(e6)), t.links && r.push(...t.links()), r.length === 0) return;
    let n = [];
    for (let a of r) !qp(a) && a.rel === "stylesheet" && n.push({ ...a, rel: "preload", as: "style" });
    await Promise.all(n.map(W2));
  }
  async function W2(e6) {
    return new Promise((t) => {
      if (e6.media && !window.matchMedia(e6.media).matches || document.querySelector(`link[rel="stylesheet"][href="${e6.href}"]`)) return t();
      let r = document.createElement("link");
      Object.assign(r, e6);
      function n() {
        document.head.contains(r) && document.head.removeChild(r);
      }
      r.onload = () => {
        n(), t();
      }, r.onerror = () => {
        n(), t();
      }, document.head.appendChild(r);
    });
  }
  function qp(e6) {
    return e6 != null && typeof e6.page == "string";
  }
  function ZR(e6) {
    return e6 == null ? false : e6.href == null ? e6.rel === "preload" && typeof e6.imageSrcSet == "string" && typeof e6.imageSizes == "string" : typeof e6.rel == "string" && typeof e6.href == "string";
  }
  async function JR(e6, t, r) {
    let n = await Promise.all(e6.map(async (a) => {
      let i = t.routes[a.route.id];
      if (i) {
        let o = await U2(i, r);
        return o.links ? o.links() : [];
      }
      return [];
    }));
    return Y2(n.flat(1).filter(ZR).filter((a) => a.rel === "stylesheet" || a.rel === "preload").map((a) => a.rel === "stylesheet" ? { ...a, rel: "prefetch", as: "style" } : { ...a, rel: "prefetch" }));
  }
  function hw(e6, t, r, n, a, i) {
    let o = (s, u) => r[u] ? s.route.id !== r[u].route.id : true, l = (s, u) => r[u].pathname !== s.pathname || r[u].route.path?.endsWith("*") && r[u].params["*"] !== s.params["*"];
    return i === "assets" ? t.filter((s, u) => o(s, u) || l(s, u)) : i === "data" ? t.filter((s, u) => {
      let c = n.routes[s.route.id];
      if (!c || !c.hasLoader) return false;
      if (o(s, u) || l(s, u)) return true;
      if (s.route.shouldRevalidate) {
        let d = s.route.shouldRevalidate({ currentUrl: new URL(a.pathname + a.search + a.hash, window.origin), currentParams: r[0]?.params || {}, nextUrl: new URL(e6, window.origin), nextParams: s.params, defaultShouldRevalidate: true });
        if (typeof d == "boolean") return d;
      }
      return true;
    }) : [];
  }
  function Gp(e6, t, { includeHydrateFallback: r } = {}) {
    return eS(e6.map((n) => {
      let a = t.routes[n.route.id];
      if (!a) return [];
      let i = [a.module];
      return a.clientActionModule && (i = i.concat(a.clientActionModule)), a.clientLoaderModule && (i = i.concat(a.clientLoaderModule)), r && a.hydrateFallbackModule && (i = i.concat(a.hydrateFallbackModule)), a.imports && (i = i.concat(a.imports)), i;
    }).flat(1));
  }
  function eS(e6) {
    return [...new Set(e6)];
  }
  function tS(e6) {
    let t = {}, r = Object.keys(e6).sort();
    for (let n of r) t[n] = e6[n];
    return t;
  }
  function Y2(e6, t) {
    let r = /* @__PURE__ */ new Set(), n = new Set(t);
    return e6.reduce((a, i) => {
      if (t && !qp(i) && i.as === "script" && i.href && n.has(i.href)) return a;
      let l = JSON.stringify(tS(i));
      return r.has(l) || (r.add(l), a.push({ key: l, link: i })), a;
    }, []);
  }
  function rS() {
    if (Wu !== void 0) return Wu;
    let e6 = document.createElement("link");
    return Wu = e6.relList.supports("preload"), e6 = null, Wu;
  }
  function nS() {
    let { nonce: e6 } = Zr();
    return pp.createElement(mp, { title: "Loading...", renderScripts: true }, Kr ? pp.createElement("script", { nonce: e6, dangerouslySetInnerHTML: { __html: `
              console.log(
                "\u{1F4BF} Hey developer \u{1F44B}. You can provide a way better UX than this " +
                "when your app is loading JS modules and/or running \`clientLoader\` " +
                "functions. Check out https://reactrouter.com/start/framework/route-module#hydratefallback " +
                "for more information."
              );
            ` } }) : null);
  }
  function Kp(e6) {
    let t = {};
    return Object.values(e6).forEach((r) => {
      if (r) {
        let n = r.parentId || "";
        t[n] || (t[n] = []), t[n].push(r);
      }
    }), t;
  }
  function G2(e6, t, r) {
    let n = K2(t), a = t.HydrateFallback && (!r || e6.id === "root") ? t.HydrateFallback : e6.id === "root" ? nS : void 0, i = t.ErrorBoundary ? t.ErrorBoundary : e6.id === "root" ? () => na.createElement(t4, { error: Ya() }) : void 0;
    return e6.id === "root" && t.Layout ? { ...n ? { element: na.createElement(t.Layout, null, na.createElement(n, null)) } : { Component: n }, ...i ? { errorElement: na.createElement(t.Layout, null, na.createElement(i, null)) } : { ErrorBoundary: i }, ...a ? { hydrateFallbackElement: na.createElement(t.Layout, null, na.createElement(a, null)) } : { HydrateFallback: a } } : { Component: n, ErrorBoundary: i, HydrateFallback: a };
  }
  function Xp(e6, t, r, n, a = "", i = Kp(e6), o = Promise.resolve({ Component: () => null })) {
    return (i[a] || []).map((l) => {
      let s = t[l.id];
      Ct(s, "No `routeModule` available to create server routes");
      let u = { ...G2(l, s, n), caseSensitive: l.caseSensitive, id: l.id, index: l.index, path: l.path, handle: s.handle, lazy: n ? () => o : void 0, loader: l.hasLoader || l.hasClientLoader ? () => null : void 0 }, c = Xp(e6, t, r, n, l.id, i, o);
      return c.length > 0 && (u.children = c), u;
    });
  }
  function Ec(e6, t, r, n, a, i) {
    return Ka(t, r, n, a, i, "", Kp(t), e6);
  }
  function Yu(e6, t) {
    if (e6 === "loader" && !t.hasLoader || e6 === "action" && !t.hasAction) {
      let n = `You are trying to call ${e6 === "action" ? "serverAction()" : "serverLoader()"} on a route that does not have a server ${e6} (routeId: "${t.id}")`;
      throw console.error(n), new lt(400, "Bad Request", new Error(n), true);
    }
  }
  function Xu(e6, t) {
    let r = e6 === "clientAction" ? "a" : "an", n = `Route "${t}" does not have ${r} ${e6}, but you are trying to submit to it. To fix this, please add ${r} \`${e6}\` function to the route`;
    throw console.error(n), new lt(405, "Method Not Allowed", new Error(n), true);
  }
  function Ka(e6, t, r, n, a, i = "", o = Kp(e6), l) {
    return (o[i] || []).map((s) => {
      let u = t[s.id];
      function c(h) {
        return Ct(typeof h == "function", "No single fetch function available for route handler"), h();
      }
      function d(h) {
        return s.hasLoader ? c(h) : Promise.resolve(null);
      }
      function f(h) {
        if (!s.hasAction) throw Xu("action", s.id);
        return c(h);
      }
      function p(h) {
        import(h);
      }
      function v(h) {
        h.clientActionModule && p(h.clientActionModule), h.clientLoaderModule && p(h.clientLoaderModule);
      }
      async function y(h) {
        let w = t[s.id], b = w ? V2(s, w) : Promise.resolve();
        try {
          return h();
        } finally {
          await b;
        }
      }
      let g = { id: s.id, index: s.index, path: s.path };
      if (u) {
        Object.assign(g, { ...g, ...G2(s, u, a), middleware: u.clientMiddleware, handle: u.handle, shouldRevalidate: pw(g.path, u, s, n, l) });
        let h = r && r.loaderData && s.id in r.loaderData, w = h ? r?.loaderData?.[s.id] : void 0, b = r && r.errors && s.id in r.errors, k = b ? r?.errors?.[s.id] : void 0, L = l == null && (u.clientLoader?.hydrate === true || !s.hasLoader);
        g.loader = async ({ request: D, params: x, context: S, pattern: N, url: A }, P) => {
          let _ = L;
          return L = false, await y(async () => (Ct(u, "No `routeModule` available for critical-route loader"), u.clientLoader ? u.clientLoader({ request: D, params: x, context: S, pattern: N, url: A, async serverLoader() {
            if (Yu("loader", s), _) {
              if (h) return w;
              if (b) throw k;
            }
            return d(P);
          } }) : d(P)));
        }, g.loader.hydrate = sa(s.id, u.clientLoader, s.hasLoader, a), g.action = ({ request: D, params: x, context: S, pattern: N, url: A }, P) => y(async () => {
          if (Ct(u, "No `routeModule` available for critical-route action"), !u.clientAction) {
            if (a) throw Xu("clientAction", s.id);
            return f(P);
          }
          return u.clientAction({ request: D, params: x, context: S, pattern: N, url: A, async serverAction() {
            return Yu("action", s), f(P);
          } });
        });
      } else {
        s.hasClientLoader || (g.loader = (b, k) => y(() => d(k))), s.hasClientAction || (g.action = (b, k) => y(() => {
          if (a) throw Xu("clientAction", s.id);
          return f(k);
        }));
        let h;
        async function w() {
          return h ? await h : (h = (async () => {
            (s.clientLoaderModule || s.clientActionModule) && await new Promise((k) => setTimeout(k, 0));
            let b = iS(s, t);
            return v(s), await b;
          })(), await h);
        }
        g.lazy = { loader: s.hasClientLoader ? async () => {
          let { clientLoader: b } = s.clientLoaderModule ? await import(s.clientLoaderModule) : await w();
          return Ct(b, "No `clientLoader` export found"), (k, L) => b({ ...k, async serverLoader() {
            return Yu("loader", s), d(L);
          } });
        } : void 0, action: s.hasClientAction ? async () => {
          let b = s.clientActionModule ? import(s.clientActionModule) : w();
          v(s);
          let { clientAction: k } = await b;
          return Ct(k, "No `clientAction` export found"), (L, D) => k({ ...L, async serverAction() {
            return Yu("action", s), f(D);
          } });
        } : void 0, middleware: s.hasClientMiddleware ? async () => {
          let { clientMiddleware: b } = s.clientMiddlewareModule ? await import(s.clientMiddlewareModule) : await w();
          return Ct(b, "No `clientMiddleware` export found"), b;
        } : void 0, shouldRevalidate: async () => {
          let b = await w();
          return pw(g.path, b, s, n, l);
        }, handle: async () => (await w()).handle, Component: async () => (await w()).Component, ErrorBoundary: s.hasErrorBoundary ? async () => (await w()).ErrorBoundary : void 0 };
      }
      let m = Ka(e6, t, r, n, a, s.id, o, l);
      return m.length > 0 && (g.children = m), g;
    });
  }
  function pw(e6, t, r, n, a) {
    if (a) return aS(r.id, t.shouldRevalidate, a);
    if (!n && r.hasLoader && !r.hasClientLoader) {
      let i = e6 ? wp(e6)[1].map((l) => l.paramName) : [], o = (l) => i.some((s) => l.currentParams[s] !== l.nextParams[s]);
      if (t.shouldRevalidate) {
        let l = t.shouldRevalidate;
        return (s) => l({ ...s, defaultShouldRevalidate: o(s) });
      } else return (l) => o(l);
    }
    return t.shouldRevalidate;
  }
  function aS(e6, t, r) {
    let n = false;
    return (a) => n ? t ? t(a) : a.defaultShouldRevalidate : (n = true, r.has(e6));
  }
  async function iS(e6, t) {
    let r = U2(e6, t), n = QR(e6), a = await r;
    return await Promise.all([n, V2(e6, a)]), { Component: K2(a), ErrorBoundary: a.ErrorBoundary, clientMiddleware: a.clientMiddleware, clientAction: a.clientAction, clientLoader: a.clientLoader, handle: a.handle, links: a.links, meta: a.meta, shouldRevalidate: a.shouldRevalidate };
  }
  function K2(e6) {
    if (e6.default == null) return;
    if (!(typeof e6.default == "object" && Object.keys(e6.default).length === 0)) return e6.default;
  }
  function sa(e6, t, r, n) {
    return n && e6 !== "root" || t != null && (t.hydrate === true || r !== true);
  }
  function X2(e6) {
    let t = /* @__PURE__ */ new Set();
    return e6.forEach((r) => {
      r.startsWith("/") || (r = `/${r}`);
      for (let n = 1; n < r.length; n++) r[n] === "/" && t.add(r.slice(0, n));
      t.add(r);
    }), Array.from(t);
  }
  function Qp(e6, t) {
    return e6.mode === "lazy" && t === true;
  }
  function lS({ sri: e6, ...t }, r) {
    let n = new Set(r.state.matches.map((l) => l.route.id)), a = r.state.location.pathname.split("/").filter(Boolean), i = ["/"];
    for (a.pop(); a.length > 0; ) i.push(`/${a.join("/")}`), a.pop();
    i.forEach((l) => {
      let s = St(r.routes, l, r.basename || "/", false, r.branches);
      s && s.forEach((u) => n.add(u.route.id));
    });
    let o = [...n].reduce((l, s) => Object.assign(l, { [s]: t.routes[s] }), {});
    return { ...t, routes: o, sri: e6 ? true : void 0 };
  }
  function Sc(e6, t, r, n, a, i, o) {
    if (Qp(a, n)) return async ({ path: l, patch: s, signal: u, fetcherKey: c }) => {
      if (tc.has(l)) return;
      let { state: d } = e6();
      await Q2([l], c ? window.location.href : Ue(d.navigation.location || d.location), t, r, n, i, o, a.manifestPath, s, u);
    };
  }
  function Cc(e6, t, r, n, a, i) {
    q2.useEffect(() => {
      if (!Qp(a, n) || window.navigator?.connection?.saveData === true) return;
      function o(c) {
        let d = c.tagName === "FORM" ? c.getAttribute("action") : c.getAttribute("href");
        if (!d) return;
        let f = c.tagName === "A" ? c.pathname : new URL(d, window.location.origin).pathname;
        tc.has(f) || Qu.add(f);
      }
      async function l() {
        document.querySelectorAll("a[data-discover], form[data-discover]").forEach(o);
        let c = Array.from(Qu.keys()).filter((d) => tc.has(d) ? (Qu.delete(d), false) : true);
        if (c.length !== 0) try {
          await Q2(c, null, t, r, n, i, e6.basename, a.manifestPath, e6.patchRoutes);
        } catch (d) {
          console.error("Failed to fetch manifest patches", d);
        }
      }
      let s = uS(l, 100);
      l();
      let u = new MutationObserver(() => s());
      return u.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-discover", "href", "action"] }), () => u.disconnect();
    }, [n, i, t, r, e6, a]);
  }
  function Zp(e6, t) {
    let r = e6 || "/__manifest";
    return t == null ? r : nr([t, r]);
  }
  async function Q2(e6, t, r, n, a, i, o, l, s, u) {
    e6 = X2(e6);
    let c = new URLSearchParams();
    c.set("paths", e6.sort().join(",")), c.set("version", r.version);
    let d = new URL(Zp(l, o), window.location.origin);
    if (d.search = c.toString(), d.toString().length > Rc) {
      Qu.clear();
      return;
    }
    let f;
    try {
      let g = await fetch(d, { signal: u });
      if (g.ok) {
        if (g.status === 204 && g.headers.has("X-Remix-Reload-Document")) {
          if (!t) {
            console.warn("Detected a manifest version mismatch during eager route discovery. The next navigation/fetch to an undiscovered route will result in a new document navigation to sync up with the latest manifest.");
            return;
          }
          try {
            if (sessionStorage.getItem(ap) === r.version) {
              console.error("Unable to discover routes due to manifest version mismatch.");
              return;
            }
            sessionStorage.setItem(ap, r.version);
          } catch {
          }
          window.location.href = t, console.warn("Detected manifest version mismatch, reloading..."), await new Promise(() => {
          });
        } else if (g.status >= 400) throw new Error(await g.text());
      } else throw new Error(`${g.status} ${g.statusText}`);
      try {
        sessionStorage.removeItem(ap);
      } catch {
      }
      f = await g.json();
    } catch (g) {
      if (u?.aborted) return;
      throw g;
    }
    let p = new Set(Object.keys(r.routes)), v = Object.values(f).reduce((g, m) => (m && !p.has(m.id) && (g[m.id] = m), g), {});
    Object.assign(r.routes, v), e6.forEach((g) => sS(g, tc));
    let y = /* @__PURE__ */ new Set();
    Object.values(v).forEach((g) => {
      g && (!g.parentId || !v[g.parentId]) && y.add(g.parentId);
    }), y.forEach((g) => s(g || null, Ka(v, n, null, a, i, g)));
  }
  function sS(e6, t) {
    if (t.size >= oS) {
      let r = t.values().next().value;
      t.delete(r);
    }
    t.add(e6);
  }
  function uS(e6, t) {
    let r;
    return (...n) => {
      window.clearTimeout(r), r = window.setTimeout(() => e6(...n), t);
    };
  }
  function Dc() {
    let e6 = K.useContext(Tr);
    return Ct(e6, "You must render this element inside a <DataRouterContext.Provider> element"), e6;
  }
  function Nc() {
    let e6 = K.useContext(Xr);
    return Ct(e6, "You must render this element inside a <DataRouterStateContext.Provider> element"), e6;
  }
  function Zr() {
    let e6 = K.useContext(xr);
    return Ct(e6, "You must render this element inside a <HydratedRouter> element"), e6;
  }
  function cS(e6, t) {
    let r = K.useContext(xr), [n, a] = K.useState(false), [i, o] = K.useState(false), { onFocus: l, onBlur: s, onMouseEnter: u, onMouseLeave: c, onTouchStart: d } = t, f = K.useRef(null);
    K.useEffect(() => {
      if (e6 === "render" && o(true), e6 === "viewport") {
        let y = (m) => {
          m.forEach((h) => {
            o(h.isIntersecting);
          });
        }, g = new IntersectionObserver(y, { threshold: 0.5 });
        return f.current && g.observe(f.current), () => {
          g.disconnect();
        };
      }
    }, [e6]), K.useEffect(() => {
      if (n) {
        let y = setTimeout(() => {
          o(true);
        }, 100);
        return () => {
          clearTimeout(y);
        };
      }
    }, [n]);
    let p = () => {
      a(true);
    }, v = () => {
      a(false), o(false);
    };
    return r ? e6 !== "intent" ? [i, f, {}] : [i, f, { onFocus: vl(l, p), onBlur: vl(s, v), onMouseEnter: vl(u, p), onMouseLeave: vl(c, v), onTouchStart: vl(d, p) }] : [false, f, {}];
  }
  function vl(e6, t) {
    return (r) => {
      e6 && e6(r), r.defaultPrevented || t(r);
    };
  }
  function Jp(e6, t, r) {
    if (r && !rc) return [e6[0]];
    if (t) {
      let n = e6.findIndex((a) => t[a.route.id] !== void 0);
      return e6.slice(0, n + 1);
    }
    return e6;
  }
  function Z2({ nonce: e6, crossOrigin: t }) {
    let { isSpaMode: r, manifest: n, routeModules: a, criticalCss: i, nonce: o } = Zr(), { errors: l, matches: s } = Nc(), u = Jp(s, l, r), c = K.useMemo(() => XR(u, a, n), [u, a, n]);
    return e6 == null && o && (e6 = o), K.createElement(K.Fragment, null, typeof i == "string" ? K.createElement("style", { [mw]: "", nonce: e6, dangerouslySetInnerHTML: { __html: i } }) : null, typeof i == "object" ? K.createElement("link", { [mw]: "", rel: "stylesheet", href: i.href, nonce: e6, crossOrigin: t }) : null, c.map(({ key: d, link: f }) => qp(f) ? K.createElement(Lc, { key: d, nonce: e6, ...f, crossOrigin: f.crossOrigin ?? t }) : K.createElement("link", { key: d, nonce: e6, ...f, crossOrigin: f.crossOrigin ?? t })));
  }
  function Lc({ page: e6, ...t }) {
    let r = Mp(), { nonce: n } = Zr(), { router: a } = Dc(), i = K.useMemo(() => eo(a.routes, e6, a.basename), [a.routes, e6, a.basename]);
    return i ? (t.nonce == null && n && (t = { ...t, nonce: n }), r ? K.createElement(fS, { page: e6, matches: i, ...t }) : K.createElement(hS, { page: e6, matches: i, ...t })) : null;
  }
  function dS(e6) {
    let { manifest: t, routeModules: r } = Zr(), [n, a] = K.useState([]);
    return K.useEffect(() => {
      let i = false;
      return JR(e6, t, r).then((o) => {
        i || a(o);
      }), () => {
        i = true;
      };
    }, [e6, t, r]), n;
  }
  function fS({ page: e6, matches: t, ...r }) {
    let n = Ke(), { future: a } = Zr(), { basename: i } = Dc(), o = K.useMemo(() => {
      if (e6 === n.pathname + n.search + n.hash) return [];
      let l = kc(e6, i, a.v8_trailingSlashAwareDataRequests, "rsc"), s = false, u = [];
      for (let c of t) typeof c.route.shouldRevalidate == "function" ? s = true : u.push(c.route.id);
      return s && u.length > 0 && l.searchParams.set("_routes", u.join(",")), [l.pathname + l.search];
    }, [i, a.v8_trailingSlashAwareDataRequests, e6, n, t]);
    return K.createElement(K.Fragment, null, o.map((l) => K.createElement("link", { key: l, rel: "prefetch", as: "fetch", href: l, ...r })));
  }
  function hS({ page: e6, matches: t, ...r }) {
    let n = Ke(), { future: a, manifest: i, routeModules: o } = Zr(), { basename: l } = Dc(), { loaderData: s, matches: u } = Nc(), c = K.useMemo(() => hw(e6, t, u, i, n, "data"), [e6, t, u, i, n]), d = K.useMemo(() => hw(e6, t, u, i, n, "assets"), [e6, t, u, i, n]), f = K.useMemo(() => {
      if (e6 === n.pathname + n.search + n.hash) return [];
      let y = /* @__PURE__ */ new Set(), g = false;
      if (t.forEach((h) => {
        let w = i.routes[h.route.id];
        !w || !w.hasLoader || (!c.some((b) => b.route.id === h.route.id) && h.route.id in s && o[h.route.id]?.shouldRevalidate || w.hasClientLoader ? g = true : y.add(h.route.id));
      }), y.size === 0) return [];
      let m = kc(e6, l, a.v8_trailingSlashAwareDataRequests, "data");
      return g && y.size > 0 && m.searchParams.set("_routes", t.filter((h) => y.has(h.route.id)).map((h) => h.route.id).join(",")), [m.pathname + m.search];
    }, [l, a.v8_trailingSlashAwareDataRequests, s, n, i, c, t, e6, o]), p = K.useMemo(() => Gp(d, i), [d, i]), v = dS(d);
    return K.createElement(K.Fragment, null, f.map((y) => K.createElement("link", { key: y, rel: "prefetch", as: "fetch", href: y, ...r })), p.map((y) => K.createElement("link", { key: y, rel: "modulepreload", href: y, ...r })), v.map(({ key: y, link: g }) => K.createElement("link", { key: y, nonce: r.nonce, ...g, crossOrigin: g.crossOrigin ?? r.crossOrigin })));
  }
  function J2() {
    let { isSpaMode: e6, routeModules: t } = Zr(), { errors: r, matches: n, loaderData: a } = Nc(), i = Ke(), o = Jp(n, r, e6), l = null;
    r && (l = r[o[o.length - 1].route.id]);
    let s = [], u = null, c = [];
    for (let d = 0; d < o.length; d++) {
      let f = o[d], p = f.route.id, v = a[p], y = f.params, g = t[p], m = [], h = { id: p, data: v, loaderData: v, meta: [], params: f.params, pathname: f.pathname, handle: f.route.handle, error: l };
      if (c[d] = h, g?.meta ? m = typeof g.meta == "function" ? g.meta({ data: v, loaderData: v, params: y, location: i, matches: c, error: l }) : Array.isArray(g.meta) ? [...g.meta] : g.meta : u && (m = [...u]), m = m || [], !Array.isArray(m)) throw new Error("The route at " + f.route.path + ` returns an invalid value. All route meta functions must return an array of meta objects.

To reference the meta function API, see https://reactrouter.com/start/framework/route-module#meta`);
      h.meta = m, c[d] = h, s = [...m], u = s;
    }
    return K.createElement(K.Fragment, null, s.flat().map((d) => {
      if (!d) return null;
      if ("tagName" in d) {
        let { tagName: f, ...p } = d;
        return pS(f) ? K.createElement(f, { key: JSON.stringify(p), ...p }) : (console.warn(`A meta object uses an invalid tagName: ${f}. Expected either 'link' or 'meta'`), null);
      }
      if ("title" in d) return K.createElement("title", { key: "title" }, String(d.title));
      if ("charset" in d && (d.charSet ?? (d.charSet = d.charset), delete d.charset), "charSet" in d && d.charSet != null) return typeof d.charSet == "string" ? K.createElement("meta", { key: "charSet", charSet: d.charSet }) : null;
      if ("script:ld+json" in d) try {
        let f = JSON.stringify(d["script:ld+json"]);
        return K.createElement("script", { key: `script:ld+json:${f}`, type: "application/ld+json", dangerouslySetInnerHTML: { __html: kn(f) } });
      } catch {
        return null;
      }
      return K.createElement("meta", { key: JSON.stringify(d), ...d });
    }));
  }
  function pS(e6) {
    return typeof e6 == "string" && /^(meta|link)$/.test(e6);
  }
  function e4() {
    rc = true;
  }
  function e0(e6) {
    let { manifest: t, serverHandoffString: r, isSpaMode: n, renderMeta: a, routeDiscovery: i, ssr: o, nonce: l } = Zr(), { router: s, static: u, staticContext: c } = Dc(), { matches: d } = Nc(), f = Mp(), p = Qp(i, o);
    e6.nonce == null && l && (e6 = { ...e6, nonce: l }), a && (a.didRenderScripts = true);
    let v = Jp(d, null, n);
    K.useEffect(() => {
      e4();
    }, []);
    let y = K.useMemo(() => {
      if (f) return null;
      let w = c ? `window.__reactRouterContext = ${r};window.__reactRouterContext.stream = new ReadableStream({start(controller){window.__reactRouterContext.streamController = controller;}}).pipeThrough(new TextEncoderStream());` : " ", b = u ? `${t.hmr?.runtime ? `import ${JSON.stringify(t.hmr.runtime)};` : ""}${p ? "" : `import ${JSON.stringify(t.url)}`};
${v.map((k, L) => {
        let D = `route${L}`, x = t.routes[k.route.id];
        Ct(x, `Route ${k.route.id} not found in manifest`);
        let { clientActionModule: S, clientLoaderModule: N, clientMiddlewareModule: A, hydrateFallbackModule: P, module: _ } = x, I = [...S ? [{ module: S, varName: `${D}_clientAction` }] : [], ...N ? [{ module: N, varName: `${D}_clientLoader` }] : [], ...A ? [{ module: A, varName: `${D}_clientMiddleware` }] : [], ...P ? [{ module: P, varName: `${D}_HydrateFallback` }] : [], { module: _, varName: `${D}_main` }];
        if (I.length === 1) return `import * as ${D} from ${JSON.stringify(_)};`;
        let re = I.map((oe) => `import * as ${oe.varName} from "${oe.module}";`).join(`
`), Q = `const ${D} = {${I.map((oe) => `...${oe.varName}`).join(",")}};`;
        return [re, Q].join(`
`);
      }).join(`
`)}
  ${p ? `window.__reactRouterManifest = ${JSON.stringify(lS(t, s), null, 2)};` : ""}
  window.__reactRouterRouteModules = {${v.map((k, L) => `${JSON.stringify(k.route.id)}:route${L}`).join(",")}};

import(${JSON.stringify(t.entry.module)});` : " ";
      return K.createElement(K.Fragment, null, K.createElement("script", { ...e6, suppressHydrationWarning: true, dangerouslySetInnerHTML: { __html: w }, type: void 0 }), K.createElement("script", { ...e6, suppressHydrationWarning: true, dangerouslySetInnerHTML: { __html: b }, type: "module", async: true }));
    }, []), g = rc || f ? [] : [...new Set(t.entry.imports.concat(Gp(v, t, { includeHydrateFallback: true })))], m = typeof t.sri == "object" ? t.sri : {};
    return Qi(!f, "The <Scripts /> element is a no-op when using RSC and can be safely removed."), rc || f ? null : K.createElement(K.Fragment, null, typeof t.sri == "object" ? K.createElement("script", { ...e6, "rr-importmap": "", type: "importmap", suppressHydrationWarning: true, dangerouslySetInnerHTML: { __html: JSON.stringify({ integrity: m }) } }) : null, p ? null : K.createElement("link", { rel: "modulepreload", href: t.url, crossOrigin: e6.crossOrigin, integrity: m[t.url], nonce: e6.nonce, suppressHydrationWarning: true }), K.createElement("link", { rel: "modulepreload", href: t.entry.module, crossOrigin: e6.crossOrigin, integrity: m[t.entry.module], nonce: e6.nonce, suppressHydrationWarning: true }), g.map((h) => K.createElement("link", { key: h, rel: "modulepreload", href: h, crossOrigin: e6.crossOrigin, integrity: m[h], nonce: e6.nonce, suppressHydrationWarning: true })), y);
  }
  function mS(...e6) {
    return (t) => {
      e6.forEach((r) => {
        typeof r == "function" ? r(t) : r != null && (r.current = t);
      });
    };
  }
  function t4({ error: e6, isOutsideRemixApp: t }) {
    let { nonce: r } = Zr();
    console.error(e6);
    let n = it.createElement("script", { nonce: r, dangerouslySetInnerHTML: { __html: `
        console.log(
          "\u{1F4BF} Hey developer \u{1F44B}. You can provide a way better UX than this when your app throws errors. Check out https://reactrouter.com/how-to/error-boundary for more information."
        );
      ` } });
    if (Be(e6)) return it.createElement(mp, { title: "Unhandled Thrown Response!" }, it.createElement("h1", { style: { fontSize: "24px" } }, e6.status, " ", e6.statusText), Kr ? n : null);
    let a;
    if (e6 instanceof Error) a = e6;
    else {
      let i = e6 == null ? "Unknown Error" : typeof e6 == "object" && "toString" in e6 ? e6.toString() : JSON.stringify(e6);
      a = new Error(i);
    }
    return it.createElement(mp, { title: "Application Error!", isOutsideRemixApp: t }, it.createElement("h1", { style: { fontSize: "24px" } }, "Application Error"), it.createElement("pre", { style: { padding: "2rem", background: "hsla(10, 50%, 50%, 0.1)", color: "red", overflow: "auto" } }, a.stack), n);
  }
  function mp({ title: e6, renderScripts: t, isOutsideRemixApp: r, children: n }) {
    let { routeModules: a } = Zr();
    return a.root?.Layout && !r ? n : it.createElement("html", { lang: "en" }, it.createElement("head", null, it.createElement("meta", { charSet: "utf-8" }), it.createElement("meta", { name: "viewport", content: "width=device-width,initial-scale=1,viewport-fit=cover" }), it.createElement("title", null, e6)), it.createElement("body", null, it.createElement("main", { style: { fontFamily: "system-ui, sans-serif", padding: "2rem" } }, n, t ? it.createElement(e0, null) : null)));
  }
  function r4(e6, t) {
    return Va({ basename: t?.basename, getContext: t?.getContext, future: t?.future, history: Ji({ window: t?.window }), hydrationData: t?.hydrationData || a4(), routes: e6, mapRouteProperties: Sn, hydrationRouteProperties: qa, dataStrategy: t?.dataStrategy, patchRoutesOnNavigation: t?.patchRoutesOnNavigation, window: t?.window, instrumentations: t?.instrumentations }).initialize();
  }
  function n4(e6, t) {
    return Va({ basename: t?.basename, getContext: t?.getContext, future: t?.future, history: ac({ window: t?.window }), hydrationData: t?.hydrationData || a4(), routes: e6, mapRouteProperties: Sn, hydrationRouteProperties: qa, dataStrategy: t?.dataStrategy, patchRoutesOnNavigation: t?.patchRoutesOnNavigation, window: t?.window, instrumentations: t?.instrumentations }).initialize();
  }
  function a4() {
    let e6 = window?.__staticRouterHydrationData;
    return e6 && e6.errors && (e6 = { ...e6, errors: vS(e6.errors) }), e6;
  }
  function vS(e6) {
    if (!e6) return null;
    let t = Object.entries(e6), r = {};
    for (let [n, a] of t) if (a && a.__type === "RouteErrorResponse") r[n] = new lt(a.status, a.statusText, a.data, a.internal === true);
    else if (a && a.__type === "Error") {
      if (typeof a.__subType == "string" && Ep.includes(a.__subType)) {
        let i = window[a.__subType];
        if (typeof i == "function") try {
          let o = new i(a.message);
          o.stack = "", r[n] = o;
        } catch {
        }
      }
      if (r[n] == null) {
        let i = new Error(a.message);
        i.stack = "", r[n] = i;
      }
    } else r[n] = a;
    return r;
  }
  function i4({ basename: e6, children: t, useTransitions: r, window: n }) {
    let a = H.useRef();
    a.current == null && (a.current = Ji({ window: n, v5Compat: true }));
    let i = a.current, [o, l] = H.useState({ action: i.action, location: i.location }), s = H.useCallback((u) => {
      r === false ? l(u) : H.startTransition(() => l(u));
    }, [r]);
    return H.useLayoutEffect(() => i.listen(s), [i, s]), H.createElement(Cn, { basename: e6, children: t, location: o.location, navigationType: o.action, navigator: i, useTransitions: r });
  }
  function o4({ basename: e6, children: t, useTransitions: r, window: n }) {
    let a = H.useRef();
    a.current == null && (a.current = ac({ window: n, v5Compat: true }));
    let i = a.current, [o, l] = H.useState({ action: i.action, location: i.location }), s = H.useCallback((u) => {
      r === false ? l(u) : H.startTransition(() => l(u));
    }, [r]);
    return H.useLayoutEffect(() => i.listen(s), [i, s]), H.createElement(Cn, { basename: e6, children: t, location: o.location, navigationType: o.action, navigator: i, useTransitions: r });
  }
  function t0({ basename: e6, children: t, history: r, useTransitions: n }) {
    let [a, i] = H.useState({ action: r.action, location: r.location }), o = H.useCallback((l) => {
      n === false ? i(l) : H.startTransition(() => i(l));
    }, [n]);
    return H.useLayoutEffect(() => r.listen(o), [r, o]), H.createElement(Cn, { basename: e6, children: t, location: a.location, navigationType: a.action, navigator: r, useTransitions: n });
  }
  function r0({ getKey: e6, storageKey: t, ...r }) {
    let n = H.useContext(xr), { basename: a } = H.useContext(mt), i = Ke(), o = _l();
    o0({ getKey: e6, storageKey: t });
    let l = H.useMemo(() => {
      if (!n || !e6) return null;
      let u = vp(i, o, a, e6);
      return u !== i.key ? u : null;
    }, []);
    if (!n || n.isSpaMode) return null;
    let s = ((u, c) => {
      if (!window.history.state || !window.history.state.key) {
        let d = Math.random().toString(32).slice(2);
        window.history.replaceState({ key: d }, "");
      }
      try {
        let f = JSON.parse(sessionStorage.getItem(u) || "{}")[c || window.history.state.key];
        typeof f == "number" && window.scrollTo(0, f);
      } catch (d) {
        console.error(d), sessionStorage.removeItem(u);
      }
    }).toString();
    return r.nonce == null && n?.nonce && (r.nonce = n.nonce), H.createElement("script", { ...r, suppressHydrationWarning: true, dangerouslySetInnerHTML: { __html: `(${s})(${kn(JSON.stringify(t || gp))}, ${kn(JSON.stringify(l))})` } });
  }
  function l4(e6) {
    return `${e6} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function Pc(e6) {
    let t = H.useContext(Tr);
    return G(t, l4(e6)), t;
  }
  function n0(e6) {
    let t = H.useContext(Xr);
    return G(t, l4(e6)), t;
  }
  function a0(e6, { target: t, replace: r, mask: n, state: a, preventScrollReset: i, relative: o, viewTransition: l, defaultShouldRevalidate: s, useTransitions: u } = {}) {
    let c = Rn(), d = Ke(), f = Wa(e6, { relative: o });
    return H.useCallback((p) => {
      if (NR(p, t)) {
        p.preventDefault();
        let v = r !== void 0 ? r : Ue(d) === Ue(f), y = () => c(e6, { replace: v, mask: n, state: a, preventScrollReset: i, relative: o, viewTransition: l, defaultShouldRevalidate: s });
        u ? H.startTransition(() => y()) : y();
      }
    }, [d, c, f, r, n, a, t, e6, i, o, l, s, u]);
  }
  function s4(e6) {
    Re(typeof URLSearchParams < "u", "You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");
    let t = H.useRef(El(e6)), r = H.useRef(false), n = Ke(), a = H.useMemo(() => LR(n.search, r.current ? null : t.current), [n.search]), i = Rn(), o = H.useCallback((l, s) => {
      let u = El(typeof l == "function" ? l(new URLSearchParams(a)) : l);
      r.current = true, i("?" + u, s);
    }, [i, a]);
    return [a, o];
  }
  function _c() {
    let { router: e6 } = Pc("useSubmit"), { basename: t } = H.useContext(mt), r = pR(), n = e6.fetch, a = e6.navigate;
    return H.useCallback(async (i, o = {}) => {
      let { action: l, method: s, encType: u, formData: c, body: d } = _R(i, t);
      if (o.navigate === false) {
        let f = o.fetcherKey || wS();
        await n(f, r, o.action || l, { defaultShouldRevalidate: o.defaultShouldRevalidate, preventScrollReset: o.preventScrollReset, formData: c, body: d, formMethod: o.method || s, formEncType: o.encType || u, flushSync: o.flushSync });
      } else await a(o.action || l, { defaultShouldRevalidate: o.defaultShouldRevalidate, preventScrollReset: o.preventScrollReset, formData: c, body: d, formMethod: o.method || s, formEncType: o.encType || u, replace: o.replace, state: o.state, fromRouteId: r, flushSync: o.flushSync, viewTransition: o.viewTransition });
    }, [n, a, t, r]);
  }
  function i0(e6, { relative: t } = {}) {
    let { basename: r } = H.useContext(mt), n = H.useContext(It);
    G(n, "useFormAction must be used inside a RouteContext");
    let [a] = n.matches.slice(-1), i = { ...Wa(e6 || ".", { relative: t }) }, o = Ke();
    if (e6 == null) {
      i.search = o.search;
      let l = new URLSearchParams(i.search), s = l.getAll("index");
      if (s.some((c) => c === "")) {
        l.delete("index"), s.filter((d) => d).forEach((d) => l.append("index", d));
        let c = l.toString();
        i.search = c ? `?${c}` : "";
      }
    }
    return (!e6 || e6 === ".") && a.route.index && (i.search = i.search ? i.search.replace(/^\?/, "?index&") : "?index"), r !== "/" && (i.pathname = i.pathname === "/" ? r : nr([r, i.pathname])), Ue(i);
  }
  function u4({ key: e6 } = {}) {
    let { router: t } = Pc("useFetcher"), r = n0("useFetcher"), n = H.useContext(ro), a = H.useContext(It), i = a.matches[a.matches.length - 1]?.route.id;
    G(n, "useFetcher must be used inside a FetchersContext"), G(a, "useFetcher must be used inside a RouteContext"), G(i != null, 'useFetcher can only be used on routes that contain a unique "id"');
    let o = H.useId(), [l, s] = H.useState(e6 || o);
    e6 && e6 !== l && s(e6);
    let { deleteFetcher: u, getFetcher: c, resetFetcher: d, fetch: f } = t;
    H.useEffect(() => (c(l), () => u(l)), [u, c, l]);
    let p = H.useCallback(async (k, L) => {
      G(i, "No routeId available for fetcher.load()"), await f(l, i, k, L);
    }, [l, i, f]), v = _c(), y = H.useCallback(async (k, L) => {
      await v(k, { ...L, navigate: false, fetcherKey: l });
    }, [l, v]), g = H.useCallback((k) => d(l, k), [d, l]), m = H.useMemo(() => {
      let k = H.forwardRef((L, D) => H.createElement(Mc, { ...L, navigate: false, fetcherKey: l, ref: D }));
      return k.displayName = "fetcher.Form", k;
    }, [l]), h = r.fetchers.get(l) || Nl, w = n.get(l);
    return H.useMemo(() => ({ Form: m, submit: y, load: p, reset: g, ...h, data: w }), [m, y, p, g, h, w]);
  }
  function c4() {
    let e6 = n0("useFetchers");
    return H.useMemo(() => Array.from(e6.fetchers.entries()).map(([t, r]) => ({ ...r, key: t })), [e6.fetchers]);
  }
  function vp(e6, t, r, n) {
    let a = null;
    return n && (r !== "/" ? a = n({ ...e6, pathname: Ze(e6.pathname, r) || e6.pathname }, t) : a = n(e6, t)), a == null && (a = e6.key), a;
  }
  function o0({ getKey: e6, storageKey: t } = {}) {
    let { router: r } = Pc("useScrollRestoration"), { restoreScrollPosition: n, preventScrollReset: a } = n0("useScrollRestoration"), { basename: i } = H.useContext(mt), o = Ke(), l = _l(), s = zp();
    H.useEffect(() => (window.history.scrollRestoration = "manual", () => {
      window.history.scrollRestoration = "auto";
    }), []), xS(H.useCallback(() => {
      if (s.state === "idle") {
        let u = vp(o, l, i, e6);
        qu[u] = window.scrollY;
      }
      try {
        sessionStorage.setItem(t || gp, JSON.stringify(qu));
      } catch (u) {
        Re(false, `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${u}).`);
      }
      window.history.scrollRestoration = "auto";
    }, [s.state, e6, i, o, l, t])), typeof document < "u" && (H.useLayoutEffect(() => {
      try {
        let u = sessionStorage.getItem(t || gp);
        u && (qu = JSON.parse(u));
      } catch {
      }
    }, [t]), H.useLayoutEffect(() => {
      let u = r?.enableScrollRestoration(qu, () => window.scrollY, e6 ? (c, d) => vp(c, d, i, e6) : void 0);
      return () => u && u();
    }, [r, i, e6]), H.useLayoutEffect(() => {
      if (n !== false) {
        if (typeof n == "number") {
          window.scrollTo(0, n);
          return;
        }
        try {
          if (o.hash) {
            let u = document.getElementById(decodeURIComponent(o.hash.slice(1)));
            if (u) {
              u.scrollIntoView();
              return;
            }
          }
        } catch {
          Re(false, `"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`);
        }
        a !== true && window.scrollTo(0, 0);
      }
    }, [o, n, a]));
  }
  function d4(e6, t) {
    let { capture: r } = t || {};
    H.useEffect(() => {
      let n = r != null ? { capture: r } : void 0;
      return window.addEventListener("beforeunload", e6, n), () => {
        window.removeEventListener("beforeunload", e6, n);
      };
    }, [e6, r]);
  }
  function xS(e6, t) {
    let { capture: r } = t || {};
    H.useEffect(() => {
      let n = r != null ? { capture: r } : void 0;
      return window.addEventListener("pagehide", e6, n), () => {
        window.removeEventListener("pagehide", e6, n);
      };
    }, [e6, r]);
  }
  function f4({ when: e6, message: t }) {
    let r = Ip(e6);
    H.useEffect(() => {
      r.state === "blocked" && (window.confirm(t) ? setTimeout(r.proceed, 0) : r.reset());
    }, [r, t]), H.useEffect(() => {
      r.state === "blocked" && !e6 && r.reset();
    }, [r, e6]);
  }
  function l0(e6, { relative: t } = {}) {
    let r = H.useContext(to);
    G(r != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let { basename: n } = Pc("useViewTransitionState"), a = Wa(e6, { relative: t });
    if (!r.isTransitioning) return false;
    let i = Ze(r.currentLocation.pathname, n) || r.currentLocation.pathname, o = Ze(r.nextLocation.pathname, n) || r.nextLocation.pathname;
    return Ua(a.pathname, o) != null || Ua(a.pathname, i) != null;
  }
  function h4({ basename: e6, children: t, location: r = "/" }) {
    typeof r == "string" && (r = Dt(r));
    let n = "POP", a = { pathname: r.pathname || "/", search: r.search || "", hash: r.hash || "", state: r.state != null ? r.state : null, key: r.key || "default", mask: void 0 }, i = p4();
    return mr.createElement(Cn, { basename: e6, children: t, location: a, navigationType: n, navigator: i, static: true, useTransitions: false });
  }
  function Ol({ context: e6, router: t, hydrate: r = true, nonce: n }) {
    G(t && e6, "You must provide `router` and `context` to <StaticRouterProvider>");
    let a = { router: t, navigator: p4(), static: true, staticContext: e6, basename: e6.basename || "/" }, i = /* @__PURE__ */ new Map(), o = "";
    if (r !== false) {
      let s = { loaderData: e6.loaderData, actionData: e6.actionData, errors: bS(e6.errors) };
      o = `window.__staticRouterHydrationData = JSON.parse(${kn(JSON.stringify(JSON.stringify(s)))});`;
    }
    let { state: l } = a.router;
