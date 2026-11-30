    return mr.createElement(mr.Fragment, null, mr.createElement(Tr.Provider, { value: a }, mr.createElement(Xr.Provider, { value: l }, mr.createElement(ro.Provider, { value: i }, mr.createElement(to.Provider, { value: { isTransitioning: false } }, mr.createElement(Cn, { basename: a.basename, location: l.location, navigationType: l.historyAction, navigator: a.navigator, static: a.static, useTransitions: false }, mr.createElement(y2, { manifest: t.manifest, routes: t.routes, future: t.future, state: l, isStatic: true })))))), o ? mr.createElement("script", { suppressHydrationWarning: true, nonce: n, dangerouslySetInnerHTML: { __html: o } }) : null);
  }
  function bS(e6) {
    if (!e6) return null;
    let t = Object.entries(e6), r = {};
    for (let [n, a] of t) Be(a) ? r[n] = { ...a, __type: "RouteErrorResponse" } : a instanceof Error ? r[n] = { message: a.message, __type: "Error", ...a.name !== "Error" ? { __subType: a.name } : {} } : r[n] = a;
    return r;
  }
  function p4() {
    return { createHref: g4, encodeLocation: v4, push(e6) {
      throw new Error(`You cannot use navigator.push() on the server because it is a stateless environment. This error was probably triggered when you did a \`navigate(${JSON.stringify(e6)})\` somewhere in your app.`);
    }, replace(e6) {
      throw new Error(`You cannot use navigator.replace() on the server because it is a stateless environment. This error was probably triggered when you did a \`navigate(${JSON.stringify(e6)}, { replace: true })\` somewhere in your app.`);
    }, go(e6) {
      throw new Error(`You cannot use navigator.go() on the server because it is a stateless environment. This error was probably triggered when you did a \`navigate(${e6})\` somewhere in your app.`);
    }, back() {
      throw new Error("You cannot use navigator.back() on the server because it is a stateless environment.");
    }, forward() {
      throw new Error("You cannot use navigator.forward() on the server because it is a stateless environment.");
    } };
  }
  function m4(e6, t) {
    return Sp(e6, { ...t, mapRouteProperties: Sn });
  }
  function Il(e6, t, r = {}) {
    let n = {}, a = bn(e6, Sn, void 0, n), i = t.matches.map((l) => {
      let s = n[l.route.id] || l.route;
      return { ...l, route: s };
    }), o = (l) => `You cannot use router.${l}() on the server because it is a stateless environment`;
    return { get basename() {
      return t.basename;
    }, get future() {
      return { v8_middleware: false, v8_passThroughRequests: false, v8_trailingSlashAwareDataRequests: false, ...r?.future };
    }, get state() {
      return { historyAction: "POP", location: t.location, matches: i, loaderData: t.loaderData, actionData: t.actionData, errors: t.errors, initialized: true, renderFallback: false, navigation: Vi, restoreScrollPosition: null, preventScrollReset: false, revalidation: "idle", fetchers: /* @__PURE__ */ new Map(), blockers: /* @__PURE__ */ new Map() };
    }, get routes() {
      return a;
    }, get branches() {
      return r.branches;
    }, get manifest() {
      return n;
    }, get window() {
    }, initialize() {
      throw o("initialize");
    }, subscribe() {
      throw o("subscribe");
    }, enableScrollRestoration() {
      throw o("enableScrollRestoration");
    }, navigate() {
      throw o("navigate");
    }, fetch() {
      throw o("fetch");
    }, revalidate() {
      throw o("revalidate");
    }, createHref: g4, encodeLocation: v4, getFetcher() {
      return Nl;
    }, deleteFetcher() {
      throw o("deleteFetcher");
    }, resetFetcher() {
      throw o("resetFetcher");
    }, dispose() {
      throw o("dispose");
    }, getBlocker() {
      return vn;
    }, deleteBlocker() {
      throw o("deleteBlocker");
    }, patchRoutes() {
      throw o("patchRoutes");
    }, _internalFetchControllers: /* @__PURE__ */ new Map(), _internalSetRoutes() {
      throw o("_internalSetRoutes");
    }, _internalSetStateDoNotUseOrYouWillBreakYourApp() {
      throw o("_internalSetStateDoNotUseOrYouWillBreakYourApp");
    } };
  }
  function g4(e6) {
    return typeof e6 == "string" ? e6 : Ue(e6);
  }
  function v4(e6) {
    let t = typeof e6 == "string" ? e6 : Ue(e6);
    t = t.replace(/ $/, "%20");
    let r = Sl.test(t) ? new URL(t) : new URL(t, "http://localhost");
    return { pathname: r.pathname, search: r.search, hash: r.hash };
  }
  function $4({ context: e6, url: t, nonce: r }) {
    typeof t == "string" && (t = new URL(t));
    let { manifest: n, routeModules: a, criticalCss: i, serverHandoffString: o } = e6, l = Xp(n.routes, a, e6.future, e6.isSpaMode);
    e6.staticHandlerContext.loaderData = { ...e6.staticHandlerContext.loaderData };
    for (let u of e6.staticHandlerContext.matches) {
      let c = u.route.id, d = a[c], f = e6.manifest.routes[c];
      d && f && sa(c, d.clientLoader, f.hasLoader, e6.isSpaMode) && (d.HydrateFallback || !f.hasLoader) && delete e6.staticHandlerContext.loaderData[c];
    }
    let s = Il(l, e6.staticHandlerContext, { branches: e6.branches });
    return Fr.createElement(Fr.Fragment, null, Fr.createElement(xr.Provider, { value: { manifest: n, routeModules: a, criticalCss: i, serverHandoffString: o, future: e6.future, ssr: e6.ssr, isSpaMode: e6.isSpaMode, routeDiscovery: e6.routeDiscovery, nonce: r, serializeError: e6.serializeError, renderMeta: e6.renderMeta } }, Fr.createElement(ao, { location: s.state.location }, Fr.createElement(Ol, { router: s, context: e6.staticHandlerContext, hydrate: false }))), e6.serverHandoffStream ? Fr.createElement(Fr.Suspense, null, Fr.createElement(Yp, { context: e6, identifier: 0, reader: e6.serverHandoffStream.getReader(), textDecoder: new TextDecoder(), nonce: r })) : null);
  }
  function z4(e6, t) {
    return function({ initialEntries: n, initialIndex: a, hydrationData: i, future: o }) {
      let l = lo.useRef(), s = lo.useRef();
      if (l.current == null) {
        s.current = { future: { v8_passThroughRequests: o?.v8_passThroughRequests === true, v8_middleware: o?.v8_middleware === true, v8_trailingSlashAwareDataRequests: o?.v8_trailingSlashAwareDataRequests === true }, manifest: { routes: {}, entry: { imports: [], module: "" }, url: "", version: "" }, routeModules: {}, ssr: false, isSpaMode: false, routeDiscovery: { mode: "lazy", manifestPath: "/__manifest" } };
        let u = O4(bn(e6, (c) => c), t !== void 0 ? t : o?.v8_middleware ? new yr() : {}, s.current.manifest, s.current.routeModules);
        l.current = fc(u, { initialEntries: n, initialIndex: a, hydrationData: i });
      }
      return lo.createElement(xr.Provider, { value: s.current }, lo.createElement(Fl, { router: l.current }));
    };
  }
  function O4(e6, t, r, n, a) {
    return e6.map((i) => {
      if (!i.id) throw new Error("Expected a route.id in react-router processRoutes() function");
      let o = { id: i.id, path: i.path, index: i.index, Component: i.Component ? gc(i.Component) : void 0, HydrateFallback: i.HydrateFallback ? vc(i.HydrateFallback) : void 0, ErrorBoundary: i.ErrorBoundary ? yc(i.ErrorBoundary) : void 0, action: i.action ? (s) => i.action({ ...s, context: t }) : void 0, loader: i.loader ? (s) => i.loader({ ...s, context: t }) : void 0, middleware: i.middleware ? i.middleware.map((s) => (...u) => s({ ...u[0], context: t }, u[1])) : void 0, handle: i.handle, shouldRevalidate: i.shouldRevalidate }, l = { id: i.id, path: i.path, index: i.index, parentId: a, hasAction: i.action != null, hasLoader: i.loader != null, hasClientAction: false, hasClientLoader: false, hasClientMiddleware: false, hasErrorBoundary: i.ErrorBoundary != null, module: "build/stub-path-to-module.js", clientActionModule: void 0, clientLoaderModule: void 0, clientMiddlewareModule: void 0, hydrateFallbackModule: void 0 };
      return r.routes[o.id] = l, n[i.id] = { default: o.Component || pc, ErrorBoundary: o.ErrorBoundary || void 0, handle: i.handle, links: i.links, meta: i.meta, shouldRevalidate: i.shouldRevalidate }, i.children && (o.children = O4(i.children, t, r, n, o.id)), o;
    });
  }
  function TS(e6) {
    let t = new Uint8Array(e6.length);
    for (let r = 0; r < e6.length; r++) t[r] = e6.charCodeAt(r);
    return t;
  }
  async function FS(e6, t) {
    let r = zS(e6);
    return t.length > 0 && (r = await _S(r, t[0])), r;
  }
  async function $S(e6, t) {
    if (t.length > 0) {
      for (let r of t) {
        let n = await AS(e6, r);
        if (n !== false) return S4(n);
      }
      return null;
    }
    return S4(e6);
  }
  function zS(e6) {
    return btoa(IS(encodeURIComponent(JSON.stringify(e6))));
  }
  function S4(e6) {
    try {
      return JSON.parse(decodeURIComponent(OS(atob(e6))));
    } catch {
      return {};
    }
  }
  function OS(e6) {
    let t = e6.toString(), r = "", n = 0, a, i;
    for (; n < t.length; ) a = t.charAt(n++), /[\w*+\-./@]/.exec(a) ? r += a : (i = a.charCodeAt(0), i < 256 ? r += "%" + C4(i, 2) : r += "%u" + C4(i, 4).toUpperCase());
    return r;
  }
  function C4(e6, t) {
    let r = e6.toString(16);
    for (; r.length < t; ) r = "0" + r;
    return r;
  }
  function IS(e6) {
    let t = e6.toString(), r = "", n = 0, a, i;
    for (; n < t.length; ) {
      if (a = t.charAt(n++), a === "%") {
        if (t.charAt(n) === "u") {
          if (i = t.slice(n + 1, n + 5), /^[\da-f]{4}$/i.exec(i)) {
            r += String.fromCharCode(parseInt(i, 16)), n += 5;
            continue;
          }
        } else if (i = t.slice(n, n + 2), /^[\da-f]{2}$/i.exec(i)) {
          r += String.fromCharCode(parseInt(i, 16)), n += 2;
          continue;
        }
      }
      r += a;
    }
    return r;
  }
  function jS(e6, t) {
    Qi(!t, `The "${e6}" cookie has an "expires" property set. This will cause the expires value to not be updated when the session is committed. Instead, you should set the expires value when serializing the cookie. You can use \`commitSession(session, { expires })\` if using a session storage object, or \`cookie.serialize("value", { expires })\` if you're using the cookie directly.`);
  }
  function HS(e6) {
    return Object.keys(e6).reduce((t, r) => {
      let n = e6[r];
      return n && (t[r] = n.module), t;
    }, {});
  }
  function US(e6) {
    return e6 === "development" || e6 === "production" || e6 === "test";
  }
  function b0(e6, t) {
    if (e6 instanceof Error && t !== "development") {
      let r = new Error("Unexpected Server Error");
      return r.stack = void 0, r;
    }
    return e6;
  }
  function Fc(e6, t) {
    return Object.entries(e6).reduce((r, [n, a]) => Object.assign(r, { [n]: b0(a, t) }), {});
  }
  function j4(e6, t) {
    let r = b0(e6, t);
    return { message: r.message, stack: r.stack };
  }
  function Hl(e6, t) {
    if (e6 === false || e6 === null || typeof e6 > "u") throw console.error("The following error is a bug in React Router; please open an issue! https://github.com/remix-run/react-router/issues/new/choose"), new Error(t);
  }
  function H4(e6, t, r, n, a) {
    let i = St(t, n, a ?? "/", false, r);
    return i ? i.map((o) => {
      let l = e6[o.route.id];
      return Hl(l, `Route with id "${o.route.id}" not found in manifest.`), { params: o.params, pathname: o.pathname, route: l };
    }) : null;
  }
  async function D4(e6, t, r) {
    let n = await e6({ request: r.v8_passThroughRequests ? t.request : VS(BS(t.request)), url: t.url, params: t.params, context: t.context, pattern: t.pattern });
    if (wn(n) && n.init && n.init.status && Ll(n.init.status)) throw new Response(null, n.init);
    return n;
  }
  function BS(e6) {
    let t = new URL(e6.url), r = t.searchParams.getAll("index");
    t.searchParams.delete("index");
    let n = [];
    for (let i of r) i && n.push(i);
    for (let i of n) t.searchParams.append("index", i);
    let a = { method: e6.method, body: e6.body, headers: e6.headers, signal: e6.signal };
    return a.body && (a.duplex = "half"), new Request(t.href, a);
  }
  function VS(e6) {
    let t = new URL(e6.url);
    t.searchParams.delete("_routes");
    let r = { method: e6.method, body: e6.body, headers: e6.headers, signal: e6.signal };
    return r.body && (r.duplex = "half"), new Request(t.href, r);
  }
  function B4(e6) {
    globalThis[U4] = e6;
  }
  function p0() {
    return globalThis[U4];
  }
  function V4(e6, t) {
    if (typeof process < "u") try {
      if (process.env.hasOwnProperty("IS_RR_BUILD_REQUEST") && process.env.IS_RR_BUILD_REQUEST === "yes") return e6.headers.get(t);
    } catch {
    }
    return null;
  }
  function WS(e6) {
    let t = {};
    return Object.values(e6).forEach((r) => {
      if (r) {
        let n = r.parentId || "";
        t[n] || (t[n] = []), t[n].push(r);
      }
    }), t;
  }
  function W4(e6, t, r = "", n = WS(e6)) {
    return (n[r] || []).map((a) => {
      let i = { hasErrorBoundary: a.id === "root" || a.module.ErrorBoundary != null, id: a.id, path: a.path, middleware: a.module.middleware, loader: a.module.loader ? async (o) => {
        let l = V4(o.request, "X-React-Router-Prerender-Data");
        if (l != null) {
          let u = l && decodeURI(l);
          Hl(u, "Missing prerendered data for route");
          let c = new TextEncoder().encode(u), d = new ReadableStream({ start(v) {
            v.enqueue(c), v.close();
          } }), p = (await Ga(d, global)).value;
          if (p && Ar in p) {
            let v = p[Ar], y = { status: v.status };
            throw v.reload ? sc(v.redirect, y) : v.replace ? uc(v.redirect, y) : Ba(v.redirect, y);
          } else {
            Hl(p && a.id in p, "Unable to decode prerendered data");
            let v = p[a.id];
            return Hl("data" in v, "Unable to process prerendered data"), v.data;
          }
        }
        return await D4(a.module.loader, o, t);
      } : void 0, action: a.module.action ? (o) => D4(a.module.action, o, t) : void 0, handle: a.module.handle };
      return a.index ? { index: true, ...i } : { caseSensitive: a.caseSensitive, children: W4(e6, t, a.id, n), ...i };
    });
  }
  function N4(e6) {
    return kn(JSON.stringify(e6));
  }
  function k0(e6, t) {
    return YS(e6, (r) => {
      let n = t.routes[r.route.id];
      return Hl(n, `Route with id "${r.route.id}" not found in build`), n.module.headers;
    });
  }
  function YS(e6, t, r) {
    let n = e6.errors ? e6.matches.findIndex((l) => e6.errors[l.route.id]) : -1, a = n >= 0 ? e6.matches.slice(0, n + 1) : e6.matches, i;
    if (n >= 0) {
      let { actionHeaders: l, actionData: s, loaderHeaders: u, loaderData: c } = e6;
      e6.matches.slice(n).some((d) => {
        let f = d.route.id;
        return l[f] && (!s || !s.hasOwnProperty(f)) ? i = l[f] : u[f] && !c.hasOwnProperty(f) && (i = u[f]), i != null;
      });
    }
    let o = new Headers(r);
    return a.reduce((l, s, u) => {
      let { id: c } = s.route, d = e6.loaderHeaders[c] || new Headers(), f = e6.actionHeaders[c] || new Headers(), p = i != null && u === a.length - 1, v = p && i !== d && i !== f, y = t(s);
      if (y == null) {
        let m = new Headers(l);
        return v && Xa(i, m), Xa(f, m), Xa(d, m), m;
      }
      let g = new Headers(typeof y == "function" ? y({ loaderHeaders: d, parentHeaders: l, actionHeaders: f, errorHeaders: p ? i : void 0 }) : y);
      return v && Xa(i, g), Xa(f, g), Xa(d, g), Xa(l, g), g;
    }, new Headers(o));
  }
  function Xa(e6, t) {
    let r = e6.get("Set-Cookie");
    if (r) {
      let n = (0, Y4.splitCookiesString)(r), a = new Set(t.getSetCookie());
      n.forEach((i) => {
        a.has(i) || t.append("Set-Cookie", i);
      });
    }
  }
  function q4(e6, t) {
    let r = e6.headers.get("origin"), n = null, a = null;
    try {
      typeof r == "string" && r !== "null" ? (a = new URL(r), n = a.host) : n = r;
    } catch {
      throw new Error("`origin` header is not a valid URL. Aborting the action.");
    }
    let i = new URL(e6.url), o = a ? a.origin === i.origin : n === i.host;
    if (n && !o && !GS(n, t)) throw new Error("The `request.url` origin does not match `origin` header from a forwarded action request. Aborting the action.");
  }
  function qS(e6, t) {
    let r = e6.split("."), n = t.split(".");
    if (n.length < 1 || r.length < n.length) return false;
    for (; n.length; ) {
      let a = n.pop(), i = r.pop();
      switch (a) {
        case "":
          return false;
        case "*": {
          if (i) continue;
          return false;
        }
        case "**":
          return n.length > 0 ? false : i !== void 0;
        case void 0:
        default:
          if (i !== a) return false;
      }
    }
    return r.length === 0;
  }
  function GS(e6, t = []) {
    return t.some((r) => r && (r === e6 || qS(e6, r)));
  }
  function Bl(e6, t, r) {
    t = t || "/";
    let n = new URL(e6.url), a = n.pathname;
    r?.v8_trailingSlashAwareDataRequests ? a.endsWith("/_.data") ? a = a.replace(/_\.data$/, "") : a = a.replace(/\.data$/, "") : (Ze(a, t) === "/_root.data" ? a = t : a.endsWith(".data") && (a = a.replace(/\.data$/, "")), Ze(a, t) !== "/" && a.endsWith("/") && (a = a.slice(0, -1)));
    let i = new URLSearchParams(n.search);
    i.delete("_routes");
    let o = i.toString();
    return o && (o = `?${o}`), { pathname: a, search: o, hash: "" };
  }
  async function KS(e6, t, r, n, a, i, o) {
    try {
      try {
        q4(n, Array.isArray(e6.allowedActionOrigins) ? e6.allowedActionOrigins : []);
      } catch {
        return s(new Error("Bad Request"), 400);
      }
      let c = e6.future.v8_passThroughRequests ? n : new Request(a, { method: n.method, body: n.body, headers: n.headers, signal: n.signal, ...n.body ? { duplex: "half" } : void 0 }), d = await r.query(c, { requestContext: i, skipLoaderErrorBubbling: true, skipRevalidation: true, generateMiddlewareResponse: e6.future.v8_middleware ? async (f) => {
        try {
          let p = await f(c);
          return l(p);
        } catch (p) {
          return s(p);
        }
      } : void 0, normalizePath: (f) => Bl(f, e6.basename, e6.future) });
      return l(d);
    } catch (c) {
      return s(c);
    }
    function l(c) {
      return $e(c) ? c : u(c);
    }
    function s(c, d = 500) {
      return o(c), Ul(n, e6, t, { result: { error: c }, headers: new Headers(), status: d });
    }
    function u(c) {
      let d = k0(c, e6);
      if (Ll(c.statusCode) && d.has("Location")) return new Response(null, { status: c.statusCode, headers: d });
      c.errors && (Object.values(c.errors).forEach((p) => {
        (!Be(p) || p.error) && o(p);
      }), c.errors = Fc(c.errors, t));
      let f;
      return c.errors ? f = { error: Object.values(c.errors)[0] } : f = { data: Object.values(c.actionData || {})[0] }, Ul(n, e6, t, { result: f, headers: d, status: c.statusCode });
    }
  }
  async function XS(e6, t, r, n, a, i, o) {
    let l = new URL(n.url).searchParams.get("_routes"), s = l ? new Set(l.split(",")) : null;
    try {
      let f = e6.future.v8_passThroughRequests ? n : new Request(a, { headers: n.headers, signal: n.signal }), p = await r.query(f, { requestContext: i, filterMatchesToLoad: (v) => !s || s.has(v.route.id), skipLoaderErrorBubbling: true, generateMiddlewareResponse: e6.future.v8_middleware ? async (v) => {
        try {
          let y = await v(f);
          return u(y);
        } catch (y) {
          return c(y);
        }
      } : void 0, normalizePath: (v) => Bl(v, e6.basename, e6.future) });
      return u(p);
    } catch (f) {
      return c(f);
    }
    function u(f) {
      return $e(f) ? f : d(f);
    }
    function c(f) {
      return o(f), Ul(n, e6, t, { result: { error: f }, headers: new Headers(), status: 500 });
    }
    function d(f) {
      let p = k0(f, e6);
      if (Ll(f.statusCode) && p.has("Location")) return new Response(null, { status: f.statusCode, headers: p });
      f.errors && (Object.values(f.errors).forEach((g) => {
        (!Be(g) || g.error) && o(g);
      }), f.errors = Fc(f.errors, t));
      let v = {}, y = new Set(f.matches.filter((g) => s ? s.has(g.route.id) : g.route.loader != null).map((g) => g.route.id));
      if (f.errors) for (let [g, m] of Object.entries(f.errors)) v[g] = { error: m };
      for (let [g, m] of Object.entries(f.loaderData)) !(g in v) && y.has(g) && (v[g] = { data: m });
      return Ul(n, e6, t, { result: v, headers: p, status: f.statusCode });
    }
  }
  function Ul(e6, t, r, { result: n, headers: a, status: i }) {
    let o = new Headers(a);
    return o.set("X-Remix-Response", "yes"), G4.has(i) ? new Response(null, { status: i, headers: o }) : (o.set("Content-Type", "text/x-script"), o.delete("Content-Length"), new Response(v0(n, e6.signal, t.entry.module.streamTimeout, r), { status: i || 200, headers: o }));
  }
  function L4(e6, t, r, n) {
    let a = QS(e6.status, e6.headers, r.basename), i = new Headers(e6.headers);
    return i.delete("Location"), i.set("Content-Type", "text/x-script"), Ul(t, r, n, { result: t.method === "GET" ? { [Ar]: a } : a, headers: i, status: xc });
  }
  function QS(e6, t, r) {
    let n = t.get("Location");
    return r && (n = Ze(n, r) || n), { redirect: n, status: e6, revalidate: t.has("X-Remix-Revalidate") || t.has("Set-Cookie"), reload: t.has("X-Remix-Reload-Document"), replace: t.has("X-Remix-Replace") };
  }
  function v0(e6, t, r, n) {
    let a = new AbortController(), i = setTimeout(() => {
      a.abort(new Error("Server Timeout")), l();
    }, typeof r == "number" ? r : 4950), o = () => {
      a.abort(t.reason), l();
    };
    t.addEventListener("abort", o);
    let l = () => {
      clearTimeout(i), t.removeEventListener("abort", o);
    };
    return z2(e6, { signal: a.signal, onComplete: l, plugins: [(s) => {
      if (s instanceof Error) {
        let { name: u, message: c, stack: d } = n === "production" ? b0(s, n) : s;
        return ["SanitizedError", u, c, d];
      }
      if (s instanceof lt) {
        let { data: u, status: c, statusText: d } = s;
        return ["ErrorResponse", u, c, d];
      }
      if (s && typeof s == "object" && Ar in s) return ["SingleFetchRedirect", s[Ar]];
    }], postPlugins: [(s) => {
      if (s && typeof s == "object") return ["SingleFetchClassInstance", Object.fromEntries(Object.entries(s))];
    }, () => ["SingleFetchFallback"]] });
  }
  function M4(e6, t) {
    let r = W4(e6.routes, e6.future), n = US(t) ? t : "production", a = Sp(r, { basename: e6.basename, instrumentations: e6.entry.module.instrumentations, future: e6.future }), i = e6.entry.module.handleError || ((l, { request: s }) => {
      n !== "test" && !s.signal.aborted && console.error(Be(l) && l.error ? l.error : l);
    }), o = async (l, s) => {
      let u = {}, c, d = (h) => {
        t === "development" && p0()?.processRequestError?.(h), i(h, { context: c, params: u, request: l });
      };
      if (e6.future.v8_middleware) {
        if (s && !(s instanceof yr)) {
          let h = new Error("Invalid `context` value provided to `handleRequest`. When middleware is enabled you must return an instance of `RouterContextProvider` from your `getLoadContext` function.");
          return d(h), $c(h, n);
        }
        c = s || new yr();
      } else c = s || {};
      let f = new URL(l.url), p = Bl(l, e6.basename, e6.future).pathname, v = V4(l, "X-React-Router-SPA-Mode") === "yes";
      if (!e6.ssr) {
        let h = decodeURI(p);
        if (e6.basename && e6.basename !== "/") {
          let w = Ze(h, e6.basename);
          if (w == null) return i(new lt(404, "Not Found", `Refusing to prerender the \`${h}\` path because it does not start with the basename \`${e6.basename}\``), { context: c, params: u, request: l }), new Response("Not Found", { status: 404, statusText: "Not Found" });
          h = w;
        }
        if (e6.prerender.length === 0) v = true;
        else if (!e6.prerender.includes(h.replace(/\/$/, "")) && !e6.prerender.includes(h.replace(/[^/]$/, "/"))) {
          if (f.pathname.endsWith(".data")) return i(new lt(404, "Not Found", `Refusing to SSR the path \`${h}\` because \`ssr:false\` is set and the path is not included in the \`prerender\` config, so in production the path will be a 404.`), { context: c, params: u, request: l }), new Response("Not Found", { status: 404, statusText: "Not Found" });
          v = true;
        }
      }
      let y = Zp(e6.routeDiscovery.manifestPath, e6.basename);
      if (e6.routeDiscovery.mode === "lazy" && f.pathname === y) try {
        return await ZS(e6, a.dataRoutes, a._internalRouteBranches, f);
      } catch (h) {
        return d(h), new Response("Unknown Server Error", { status: 500 });
      }
      let g = H4(e6.routes, a.dataRoutes, a._internalRouteBranches, p, e6.basename);
      g && g.length > 0 && Object.assign(u, g[0].params);
      let m;
      if (f.pathname.endsWith(".data")) m = await JS(n, e6, a, l, p, c, d), Ki(m) && (m = L4(m, l, e6, n)), e6.entry.module.handleDataRequest && (m = await e6.entry.module.handleDataRequest(m, { context: c, params: g ? g[0].params : {}, request: l }), Ki(m) && (m = L4(m, l, e6, n)));
      else if (!v && g && g[g.length - 1].route.module.default == null && g[g.length - 1].route.module.ErrorBoundary == null) m = await t8(n, e6, a, g.slice(-1)[0].route.id, l, c, d);
      else {
        let { pathname: h } = f, w;
        e6.unstable_getCriticalCss ? w = await e6.unstable_getCriticalCss({ pathname: h }) : t === "development" && p0()?.getCriticalCss && (w = await p0()?.getCriticalCss?.(h)), m = await e8(n, e6, a, l, c, d, v, w);
      }
      return l.method === "HEAD" ? new Response(null, { headers: m.headers, status: m.status, statusText: m.statusText }) : m;
    };
    return e6.entry.module.instrumentations && (o = Pw(o, e6.entry.module.instrumentations.map((l) => l.handler).filter(Boolean))), { serverMode: n, staticHandler: a, errorHandler: i, requestHandler: o };
  }
  async function ZS(e6, t, r, n) {
    if (n.toString().length > Rc) return new Response(null, { statusText: "Bad Request", status: 400 });
    if (e6.assets.version !== n.searchParams.get("version")) return new Response(null, { status: 204, headers: { "X-Remix-Reload-Document": "true" } });
    let a = {};
    if (n.searchParams.has("paths")) {
      let i = n.searchParams.get("paths") || "", o = new Set(i.split(",").filter(Boolean));
      for (let l of o) {
        l.startsWith("/") || (l = `/${l}`);
        let s = H4(e6.routes, t, r, l, e6.basename);
        if (s) for (let u of s) {
          let c = u.route.id, d = e6.assets.routes[c];
          d && (a[c] = d);
        }
      }
      return Response.json(a, { headers: { "Cache-Control": "public, max-age=31536000, immutable" } });
    }
    return new Response("Invalid Request", { status: 400 });
  }
  async function JS(e6, t, r, n, a, i, o) {
    let l = new URL(n.url);
    return l.pathname = a, Ge(n.method) ? await KS(t, e6, r, n, l, i, o) : await XS(t, e6, r, n, l, i, o);
  }
  async function e8(e6, t, r, n, a, i, o, l) {
    try {
      if (Ge(n.method)) try {
        q4(n, Array.isArray(t.allowedActionOrigins) ? t.allowedActionOrigins : []);
      } catch (c) {
        return i(c), new Response("Bad Request", { status: 400 });
      }
      let u = await r.query(n, { requestContext: a, generateMiddlewareResponse: t.future.v8_middleware ? async (c) => {
        try {
          let d = await c(n);
          return $e(d) || (d = await s(d, o)), d;
        } catch (d) {
          return i(d), new Response(null, { status: 500 });
        }
      } : void 0, normalizePath: (c) => Bl(c, t.basename, t.future) });
      return $e(u) || (u = await s(u, o)), u;
    } catch (u) {
      return i(u), new Response(null, { status: 500 });
    }
    async function s(u, c) {
      let d = k0(u, t);
      if (G4.has(u.statusCode)) return new Response(null, { status: u.statusCode, headers: d });
      u.errors && (Object.values(u.errors).forEach((g) => {
        (!Be(g) || g.error) && i(g);
      }), u.errors = Fc(u.errors, e6));
      let f = { loaderData: u.loaderData, actionData: u.actionData, errors: u.errors }, p = { basename: t.basename, future: t.future, routeDiscovery: t.routeDiscovery, ssr: t.ssr, isSpaMode: c }, v = { manifest: t.assets, branches: r._internalRouteBranches, routeModules: HS(t.routes), staticHandlerContext: u, criticalCss: l, serverHandoffString: N4({ ...p, criticalCss: l }), serverHandoffStream: v0(f, n.signal, t.entry.module.streamTimeout, e6), renderMeta: {}, future: t.future, ssr: t.ssr, routeDiscovery: t.routeDiscovery, isSpaMode: c, serializeError: (g) => j4(g, e6) }, y = t.entry.module.default;
      try {
        return await y(n, u.statusCode, d, v, a);
      } catch (g) {
        i(g);
        let m = g;
        if ($e(g)) try {
          let w = await n8(g);
          m = new lt(g.status, g.statusText, w);
        } catch {
        }
        u = Cp(r.dataRoutes, u, m), u.errors && (u.errors = Fc(u.errors, e6));
        let h = { loaderData: u.loaderData, actionData: u.actionData, errors: u.errors };
        v = { ...v, staticHandlerContext: u, serverHandoffString: N4(p), serverHandoffStream: v0(h, n.signal, t.entry.module.streamTimeout, e6), renderMeta: {} };
        try {
          return await y(n, u.statusCode, d, v, a);
        } catch (w) {
          return i(w), $c(w, e6);
        }
      }
    }
  }
  async function t8(e6, t, r, n, a, i, o) {
    try {
      let u = await r.queryRoute(a, { routeId: n, requestContext: i, generateMiddlewareResponse: t.future.v8_middleware ? async (c) => {
        try {
          let d = await c(a);
          return l(d);
        } catch (d) {
          return s(d);
        }
      } : void 0, normalizePath: (c) => Bl(c, t.basename, t.future) });
      return l(u);
    } catch (u) {
      return s(u);
    }
    function l(u) {
      return $e(u) ? u : typeof u == "string" ? new Response(u) : Response.json(u);
    }
    function s(u) {
      if ($e(u)) return u;
      if (Be(u)) return o(u), r8(u, e6);
      if (u instanceof Error && u.message === "Expected a response from queryRoute") {
        let c = new Error("Expected a Response to be returned from resource route handler");
        return o(c), $c(c, e6);
      }
      return o(u), $c(u, e6);
    }
  }
  function r8(e6, t) {
    return Response.json(j4(e6.error || new Error("Unexpected Server Error"), t), { status: e6.status, statusText: e6.statusText });
  }
  function $c(e6, t) {
    let r = "Unexpected Server Error";
    return t !== "production" && (r += `

${String(e6)}`), new Response(r, { status: 500, headers: { "Content-Type": "text/plain" } });
  }
  function n8(e6) {
    let t = e6.headers.get("Content-Type");
    return t && /\bapplication\/json\b/.test(t) ? e6.body == null ? null : e6.json() : e6.text();
  }
  function m0(e6) {
    return `__flash_${e6}__`;
  }
  function E0({ cookie: e6, createData: t, readData: r, updateData: n, deleteData: a }) {
    let i = Ic(e6) ? e6 : Oc(e6?.name || "__session", e6);
    return Q4(i), { async getSession(o, l) {
      let s = o && await i.parse(o, l), u = s && await r(s);
      return jc(u || {}, s || "");
    }, async commitSession(o, l) {
      let { id: s, data: u } = o, c = l?.maxAge != null ? new Date(Date.now() + l.maxAge * 1e3) : l?.expires != null ? l.expires : i.expires;
      return s ? await n(s, u, c) : s = await t(u, c), i.serialize(s, l);
    }, async destroySession(o, l) {
      return await a(o.id), i.serialize("", { ...l, maxAge: void 0, expires: /* @__PURE__ */ new Date(0) });
    } };
  }
  function Q4(e6) {
    Qi(e6.isSigned, `The "${e6.name}" cookie is not signed, but session cookies should be signed to prevent tampering on the client before they are sent back to the server. See https://reactrouter.com/explanation/sessions-and-cookies#signing-cookies for more information.`);
  }
  function Z4({ cookie: e6 } = {}) {
    let t = Ic(e6) ? e6 : Oc(e6?.name || "__session", e6);
    return Q4(t), { async getSession(r, n) {
      return jc(r && await t.parse(r, n) || {});
    }, async commitSession(r, n) {
      let a = await t.serialize(r.data, n);
      if (a.length > 4096) throw new Error("Cookie length will exceed browser maximum. Length: " + a.length);
      return a;
    }, async destroySession(r, n) {
      return t.serialize("", { ...n, maxAge: void 0, expires: /* @__PURE__ */ new Date(0) });
    } };
  }
  function J4({ cookie: e6 } = {}) {
    let t = /* @__PURE__ */ new Map();
    return E0({ cookie: e6, async createData(r, n) {
      let a = Math.random().toString(36).substring(2, 10);
      return t.set(a, { data: r, expires: n }), a;
    }, async readData(r) {
      if (t.has(r)) {
        let { data: n, expires: a } = t.get(r);
        if (!a || a > /* @__PURE__ */ new Date()) return n;
        a && t.delete(r);
      }
      return null;
    }, async updateData(r, n, a) {
      t.set(r, { data: n, expires: a });
    }, async deleteData(r) {
      t.delete(r);
    } });
  }
  function ex(e6, ...t) {
    let r = t[0], n = a8(e6).replace(/\/:([\w-]+)(\?)?/g, (a, i, o) => {
      let l = o === void 0, s = r?.[i];
      if (l && s === void 0) throw new Error(`Path '${e6}' requires param '${i}' but it was not provided`);
      return s === void 0 ? "" : "/" + s;
    });
    if (e6.endsWith("*")) {
      let a = r?.["*"];
      a !== void 0 && (n += "/" + a);
    }
    return n || "/";
  }
  function a8(e6) {
    let t = e6.length - 1, r = e6[t];
    if (r !== "*" && r !== "/") return e6;
    for (t--; t >= 0 && e6[t] === "/"; t--) ;
    return e6.slice(0, t + 1);
  }
  function _4(e6) {
    let t = new TextDecoder(), r, n = new Promise((s) => r = s), a = false, i = [], o = null;
    function l(s) {
      for (let u of i) {
        let c = t.decode(u, { stream: true });
        c.endsWith(P4) && (c = c.slice(0, -P4.length)), s.enqueue(y0.encode(c));
      }
      i.length = 0, o = null;
    }
    return new TransformStream({ transform(s, u) {
      i.push(s), !o && (o = setTimeout(async () => {
        l(u), a || (a = true, i8(e6, u).catch((c) => u.error(c)).then(r));
      }, 0));
    }, async flush(s) {
      await n, o && (clearTimeout(o), l(s)), s.enqueue(y0.encode("</body></html>"));
    } });
  }
  async function i8(e6, t) {
    let r = new TextDecoder("utf-8", { fatal: true }), n = e6.getReader();
    try {
      let i;
      for (; (i = await n.read()) && !i.done; ) {
        let o = i.value;
        try {
          g0(JSON.stringify(r.decode(o, { stream: true })), t);
        } catch {
          let s = JSON.stringify(btoa(String.fromCodePoint(...o)));
          g0(`Uint8Array.from(atob(${s}), m => m.codePointAt(0))`, t);
        }
      }
    } finally {
      n.releaseLock();
    }
    let a = r.decode();
    a.length && g0(JSON.stringify(a), t);
  }
  function g0(e6, t) {
    t.enqueue(y0.encode(`<script>${o8(`(self.__FLIGHT_DATA||=[]).push(${e6})`)}<\/script>`));
  }
  function o8(e6) {
    return e6.replace(/<!--/g, "<\\!--").replace(/<\/(script)/gi, "</\\$1");
  }
  function A4({ renderAppShell: e6, title: t, children: r }) {
    return e6 ? gt.default.createElement("html", { lang: "en" }, gt.default.createElement("head", null, gt.default.createElement("meta", { charSet: "utf-8" }), gt.default.createElement("meta", { name: "viewport", content: "width=device-width,initial-scale=1,viewport-fit=cover" }), gt.default.createElement("title", null, t)), gt.default.createElement("body", null, gt.default.createElement("main", { style: { fontFamily: "system-ui, sans-serif", padding: "2rem" } }, r))) : r;
  }
  function rx({ error: e6, renderAppShell: t }) {
    console.error(e6);
    let r = gt.default.createElement("script", { dangerouslySetInnerHTML: { __html: `
        console.log(
          "\u{1F4BF} Hey developer \u{1F44B}. You can provide a way better UX than this when your app throws errors. Check out https://reactrouter.com/how-to/error-boundary for more information."
        );
      ` } });
    if (Be(e6)) return gt.default.createElement(A4, { renderAppShell: t, title: "Unhandled Thrown Response!" }, gt.default.createElement("h1", { style: { fontSize: "24px" } }, e6.status, " ", e6.statusText), Kr ? r : null);
    let n;
    if (e6 instanceof Error) n = e6;
    else {
      let a = e6 == null ? "Unknown Error" : typeof e6 == "object" && "toString" in e6 ? e6.toString() : JSON.stringify(e6);
      n = new Error(a);
    }
    return gt.default.createElement(A4, { renderAppShell: t, title: "Application Error!" }, gt.default.createElement("h1", { style: { fontSize: "24px" } }, "Application Error"), gt.default.createElement("pre", { style: { padding: "2rem", background: "hsla(10, 50%, 50%, 0.1)", color: "red", overflow: "auto" } }, n.stack), r);
  }
  function nx({ hasRootLayout: e6 }) {
    let t = Ya();
    if (e6 === void 0) throw new Error("Missing 'hasRootLayout' prop");
    return gt.default.createElement(rx, { renderAppShell: !e6, error: t });
  }
  function l8(e6) {
    let t = {};
    for (let r of e6.matches) ax(t, r);
    return t;
  }
  function ax(e6, t) {
    t = Array.isArray(t) ? t : [t];
    for (let r of t) e6[r.id] = { links: r.links, meta: r.meta, default: s8 };
  }
  function c8(e6) {
    if (F4) return F4(e6);
    throw new Error("React Router v7 requires React 19+ for RSC features.");
  }
  async function ix({ request: e6, serverResponse: t, createFromReadableStream: r, renderHTML: n, hydrate: a = true }) {
    let i = new URL(e6.url);
    if (d8(i) || f8(i) || e6.headers.has("rsc-action-id") || t.headers.get("React-Router-Resource") === "true") return t;
    if (!t.body) throw new Error("Missing body in server response");
    let s = t.clone(), u = null;
    a && (u = t.clone());
    let c = t.body, d, f = [], p = () => d ? new ReadableStream({ start(h) {
      d.forEach((w) => h.enqueue(w)), f.push(h);
    } }) : (d = [], c.pipeThrough(new TransformStream({ transform(h, w) {
      d.push(h), w.enqueue(h), f.forEach((b) => b.enqueue(h));
    }, flush() {
      f.forEach((h) => h.close()), f = [];
    } }))), v = null, y = () => {
      let h = Promise.resolve(r(p()));
      return Object.defineProperties(h, { _deepestRenderedBoundaryId: { get() {
        return v;
      }, set(w) {
        v = w;
      } }, formState: { get() {
        return h.then((w) => w.type === "render" ? w.formState : void 0);
      } } });
    }, g, m;
    try {
      if (!s.body) throw new Error("Failed to clone server response");
      let h = await r(s.body);
      if (t.status === xc && h.type === "redirect") {
        if (wr(h.location)) throw new Error("Invalid redirect location");
        let N = new Headers(t.headers);
        return N.delete("Content-Encoding"), N.delete("Content-Length"), N.delete("Content-Type"), N.delete("X-Remix-Response"), N.set("Location", h.location), new Response(u?.body || "", { headers: N, status: h.status, statusText: t.statusText });
      }
      let w = new Headers(), b = t.status, k = t.statusText, L = await n(y, { onError(N) {
        if (typeof N == "object" && N && "digest" in N && typeof N.digest == "string") {
          if (g = cc(N.digest), g) return N.digest;
          let A = dc(N.digest);
          if (A) return m = A, b = A.status, k = A.statusText, N.digest;
        }
      }, onHeaders(N) {
        for (let [A, P] of N) w.append(A, P);
      } }), D = new Headers(w);
      for (let [N, A] of t.headers) D.append(N, A);
      if (D.set("Content-Type", "text/html; charset=utf-8"), g) {
        if (wr(g.location)) throw new Error("Invalid redirect location");
        return D.set("Location", g.location), new Response(L, { status: g.status, headers: D });
      }
      let x = new TransformStream({ flush(N) {
        if (g) {
          if (wr(g.location)) return;
          N.enqueue(new TextEncoder().encode(`<meta http-equiv="refresh" content="0;url=${kn(g.location)}"/>`));
        }
      } });
      if (!a) return new Response(L.pipeThrough(x), { status: b, statusText: k, headers: D });
      if (!u?.body) throw new Error("Failed to clone server response");
      let S = L.pipeThrough(_4(u.body)).pipeThrough(x);
      return new Response(S, { status: b, statusText: k, headers: D });
    } catch (h) {
      if (h instanceof Response) return h;
      if (g) {
        if (wr(g.location)) throw new Error("Invalid redirect location");
        return new Response(`Redirect: ${g.location}`, { status: g.status, headers: { Location: g.location } });
      }
      try {
        let w = m ?? h, [b, k] = Be(w) ? [w.status, w.statusText] : [500, ""], L, D = new Headers(), x = await n(() => {
          let _ = Promise.resolve(r(p())).then((I) => Object.assign(I, { status: b, errors: v ? { [v]: w } : {} }));
          return Object.defineProperties(_, { _deepestRenderedBoundaryId: { get() {
            return v;
          }, set(I) {
            v = I;
          } }, formState: { get() {
            return _.then((I) => I.type === "render" ? I.formState : void 0);
          } } });
        }, { onError(P) {
          if (typeof P == "object" && P && "digest" in P && typeof P.digest == "string") {
            if (L = cc(P.digest), L) return P.digest;
            let _ = dc(P.digest);
            if (_) return b = _.status, k = _.statusText, P.digest;
          }
        }, onHeaders(P) {
          for (let [_, I] of P) D.append(_, I);
        } }), S = new Headers(D);
        for (let [P, _] of t.headers) S.append(P, _);
        if (S.set("Content-Type", "text/html; charset=utf-8"), L) {
          if (wr(L.location)) throw new Error("Invalid redirect location");
          return S.set("Location", L.location), new Response(x, { status: L.status, headers: S });
        }
        let N = new TransformStream({ flush(P) {
          if (L) {
            if (wr(L.location)) return;
            P.enqueue(new TextEncoder().encode(`<meta http-equiv="refresh" content="0;url=${kn(L.location)}"/>`));
          }
        } });
        if (!a) return new Response(x.pipeThrough(N), { status: b, statusText: k, headers: S });
        if (!u?.body) throw new Error("Failed to clone server response");
        let A = x.pipeThrough(_4(u.body)).pipeThrough(N);
        return new Response(A, { status: b, statusText: k, headers: S });
      } catch {
      }
      throw h;
    }
  }
  function ox({ getPayload: e6 }) {
    let t = e6(), r = c8(t);
    if (r.type === "redirect") throw wr(r.location) ? new Error("Invalid redirect location") : new Response(null, { status: r.status, headers: { Location: r.location } });
    if (r.type !== "render") return null;
    let n = { ...r.loaderData };
    for (let l of r.matches) sa(l.id, l.clientLoader, l.hasLoader, false) && (l.hydrateFallbackElement || !l.hasLoader) && delete n[l.id];
    let a = { get _deepestRenderedBoundaryId() {
      return t._deepestRenderedBoundaryId ?? null;
    }, set _deepestRenderedBoundaryId(l) {
      t._deepestRenderedBoundaryId = l;
    }, actionData: r.actionData, actionHeaders: {}, basename: r.basename, errors: r.errors, loaderData: n, loaderHeaders: {}, location: r.location, statusCode: 200, matches: r.matches.map((l) => ({ params: l.params, pathname: l.pathname, pathnameBase: l.pathnameBase, route: { id: l.id, action: l.hasAction || !!l.clientAction, handle: l.handle, hasErrorBoundary: l.hasErrorBoundary, loader: l.hasLoader || !!l.clientLoader, index: l.index, path: l.path, shouldRevalidate: l.shouldRevalidate } })) }, i = Il(r.matches.reduceRight((l, s) => {
      let u = { id: s.id, action: s.hasAction || !!s.clientAction, element: s.element, errorElement: s.errorElement, handle: s.handle, hasErrorBoundary: !!s.errorElement, hydrateFallbackElement: s.hydrateFallbackElement, index: s.index, loader: s.hasLoader || !!s.clientLoader, path: s.path, shouldRevalidate: s.shouldRevalidate };
      return l.length > 0 && (u.children = l), [u];
    }, []), a), o = { future: { v8_middleware: false, v8_trailingSlashAwareDataRequests: true, v8_passThroughRequests: true }, isSpaMode: false, ssr: true, criticalCss: "", manifest: { routes: {}, version: "1", url: "", entry: { module: "", imports: [] } }, routeDiscovery: r.routeDiscovery.mode === "initial" ? { mode: "initial", manifestPath: T4 } : { mode: "lazy", manifestPath: r.routeDiscovery.manifestPath || T4 }, routeModules: l8(r) };
    return oo.createElement(Ml.Provider, { value: true }, oo.createElement(tx, { location: r.location }, oo.createElement(xr.Provider, { value: o }, oo.createElement(Ol, { context: a, router: i, hydrate: false, nonce: r.nonce }))));
  }
  function d8(e6) {
    return e6.pathname.endsWith(".rsc");
  }
  function f8(e6) {
    return e6.pathname.endsWith(".manifest");
  }
  function Hc({ state: e6, routes: t, getRouteInfo: r, location: n, basename: a, isSpaMode: i }) {
    let o = { ...e6, loaderData: { ...e6.loaderData } }, l = eo(t, n, a);
    if (l) for (let s of l) {
      let u = s.route.id, c = r(u);
      sa(u, c.clientLoader, c.hasLoader, i) && (c.hasHydrateFallback || !c.hasLoader) ? delete o.loaderData[u] : c.hasLoader || (o.loaderData[u] = null);
    }
    return o;
  }
  function R0(e6) {
    return lx.createElement(Fl, { flushSync: sx.flushSync, ...e6 });
  }
  function h8() {
    if (!X && window.__reactRouterContext && window.__reactRouterManifest && window.__reactRouterRouteModules) {
      if (window.__reactRouterManifest.sri === true) {
        let e6 = document.querySelector("script[rr-importmap]");
        if (e6?.textContent) try {
          window.__reactRouterManifest.sri = JSON.parse(e6.textContent).integrity;
        } catch (t) {
          console.error("Failed to parse import map", t);
        }
      }
      X = { context: window.__reactRouterContext, manifest: window.__reactRouterManifest, routeModules: window.__reactRouterRouteModules, stateDecodingPromise: void 0, router: void 0, routerInitialized: false };
    }
  }
  function p8({ getContext: e6, instrumentations: t }) {
    if (h8(), !X) throw new Error("You must be using the SSR features of React Router in order to skip passing a `router` prop to `<RouterProvider>`");
    let r = X;
    if (!X.stateDecodingPromise) {
      let o = X.context.stream;
      G(o, "No stream found for single fetch decoding"), X.context.stream = void 0, X.stateDecodingPromise = Ga(o, window).then((l) => {
        X.context.state = l.value, r.stateDecodingPromise.value = true;
      }).catch((l) => {
        r.stateDecodingPromise.error = l;
      });
    }
    if (X.stateDecodingPromise.error) throw X.stateDecodingPromise.error;
    if (!X.stateDecodingPromise.value) throw X.stateDecodingPromise;
    let n = Ka(X.manifest.routes, X.routeModules, X.context.state, X.context.ssr, X.context.isSpaMode), a;
    if (X.context.isSpaMode) {
      let { loaderData: o } = X.context.state;
      X.manifest.routes.root?.hasLoader && o && "root" in o && (a = { loaderData: { root: o.root } });
    } else a = Hc({ state: X.context.state, routes: n, getRouteInfo: (o) => ({ clientLoader: X.routeModules[o]?.clientLoader, hasLoader: X.manifest.routes[o]?.hasLoader === true, hasHydrateFallback: X.routeModules[o]?.HydrateFallback != null }), location: window.location, basename: window.__reactRouterContext?.basename, isSpaMode: X.context.isSpaMode });
    window.history.state && window.history.state.masked && window.history.replaceState({ ...window.history.state, masked: void 0 }, "");
    let i = Va({ routes: n, history: Ji(), basename: X.context.basename, getContext: e6, hydrationData: a, hydrationRouteProperties: qa, instrumentations: t, mapRouteProperties: Sn, future: { v8_passThroughRequests: X.context.future.v8_passThroughRequests }, dataStrategy: bc(() => i, X.manifest, X.routeModules, X.context.ssr, X.context.basename, X.context.future.v8_trailingSlashAwareDataRequests), patchRoutesOnNavigation: Sc(() => i, X.manifest, X.routeModules, X.context.ssr, X.context.routeDiscovery, X.context.isSpaMode, X.context.basename) });
    return X.router = i, i.state.initialized && (X.routerInitialized = true, i.initialize()), i.createRoutesForHMR = Ec, window.__reactRouterDataRouter = i, i;
  }
  function ux(e6) {
    Vl || (Vl = p8({ getContext: e6.getContext, instrumentations: e6.instrumentations }));
    let [t, r] = st.useState(void 0);
    st.useEffect(() => {
    }, []), st.useEffect(() => {
    }, [t]);
    let [n, a] = st.useState(Vl.state.location);
    return st.useLayoutEffect(() => {
      X && X.router && !X.routerInitialized && (X.routerInitialized = true, X.router.initialize());
    }, []), st.useLayoutEffect(() => {
      if (X && X.router) return X.router.subscribe((i) => {
        i.location !== n && a(i.location);
      });
    }, [n]), G(X, "ssrInfo unavailable for HydratedRouter"), Cc(Vl, X.manifest, X.routeModules, X.context.ssr, X.context.routeDiscovery, X.context.isSpaMode), st.createElement(st.Fragment, null, st.createElement(xr.Provider, { value: { manifest: X.manifest, routeModules: X.routeModules, future: X.context.future, criticalCss: t, ssr: X.context.ssr, isSpaMode: X.context.isSpaMode, routeDiscovery: X.context.routeDiscovery } }, st.createElement(ao, { location: n }, st.createElement(R0, { router: Vl, useTransitions: e6.useTransitions, onError: e6.onError }))), st.createElement(st.Fragment, null));
  }
  function yx(e6) {
    var t, r, n = "";
    if (typeof e6 == "string" || typeof e6 == "number") n += e6;
    else if (typeof e6 == "object") if (Array.isArray(e6)) {
      var a = e6.length;
      for (t = 0; t < a; t++) e6[t] && (r = yx(e6[t])) && (n && (n += " "), n += r);
    } else for (r in e6) e6[r] && (n && (n += " "), n += r);
    return n;
  }
  function wx() {
    for (var e6, t, r = 0, n = "", a = arguments.length; r < a; r++) (e6 = arguments[r]) && (t = yx(e6)) && (n && (n += " "), n += t);
    return n;
  }
  function D8() {
    let e6 = 0, t, r, n = "";
    for (; e6 < arguments.length; ) (t = arguments[e6++]) && (r = bx(t)) && (n && (n += " "), n += r);
    return n;
  }
  function hx(e6, ...t) {
    let r, n, a, i = o;
    function o(s) {
      let u = t.reduce((c, d) => d(c), e6());
      return r = R8(u), n = r.cache.get, a = r.cache.set, i = l, l(s);
    }
    function l(s) {
      let u = n(s);
      if (u) return u;
      let c = C8(s, r);
      return a(s, c), c;
    }
    return function() {
      return i(D8.apply(null, arguments));
    };
  }
  function N0(...e6) {
    return Q8(wx(e6));
  }
  function mx(e6, t) {
    if (typeof e6 == "function") return e6(t);
    e6 != null && (e6.current = t);
  }
  function Z8(...e6) {
    return (t) => {
      let r = false, n = e6.map((a) => {
        let i = mx(a, t);
        return !r && typeof i == "function" && (r = true), i;
      });
      if (r) return () => {
        for (let a = 0; a < n.length; a++) {
          let i = n[a];
          typeof i == "function" ? i() : mx(e6[a], null);
        }
      };
    };
  }
  function eC(e6) {
    return typeof e6 == "object" && e6 !== null && "then" in e6;
  }
  function Rx(e6) {
    return e6 != null && typeof e6 == "object" && "$$typeof" in e6 && e6.$$typeof === J8 && "_payload" in e6 && eC(e6._payload);
  }
  function tC(e6) {
    let t = rC(e6), r = Je.forwardRef((n, a) => {
      let { children: i, ...o } = n;
      Rx(i) && typeof Uc == "function" && (i = Uc(i._payload));
      let l = Je.Children.toArray(i), s = l.find(aC);
      if (s) {
        let u = s.props.children, c = l.map((d) => d === s ? Je.Children.count(u) > 1 ? Je.Children.only(null) : Je.isValidElement(u) ? u.props.children : null : d);
        return (0, D0.jsx)(t, { ...o, ref: a, children: Je.isValidElement(u) ? Je.cloneElement(u, void 0, c) : null });
      }
      return (0, D0.jsx)(t, { ...o, ref: a, children: i });
    });
    return r.displayName = `${e6}.Slot`, r;
  }
  function rC(e6) {
    let t = Je.forwardRef((r, n) => {
      let { children: a, ...i } = r;
      if (Rx(a) && typeof Uc == "function" && (a = Uc(a._payload)), Je.isValidElement(a)) {
        let o = oC(a), l = iC(i, a.props);
        return a.type !== Je.Fragment && (l.ref = n ? Z8(n, o) : o), Je.cloneElement(a, l);
      }
      return Je.Children.count(a) > 1 ? Je.Children.only(null) : null;
    });
    return t.displayName = `${e6}.SlotClone`, t;
  }
  function aC(e6) {
    return Je.isValidElement(e6) && typeof e6.type == "function" && "__radixId" in e6.type && e6.type.__radixId === nC;
  }
  function iC(e6, t) {
    let r = { ...t };
    for (let n in t) {
      let a = e6[n], i = t[n];
      /^on[A-Z]/.test(n) ? a && i ? r[n] = (...o) => {
        let l = i(...o);
        return a(...o), l;
      } : a && (r[n] = a) : n === "style" ? r[n] = { ...a, ...i } : n === "className" && (r[n] = [a, i].filter(Boolean).join(" "));
    }
    return { ...e6, ...r };
  }
  function oC(e6) {
    let t = Object.getOwnPropertyDescriptor(e6.props, "ref")?.get, r = t && "isReactWarning" in t && t.isReactWarning;
    return r ? e6.ref : (t = Object.getOwnPropertyDescriptor(e6, "ref")?.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e6.props.ref : e6.props.ref || e6.ref);
  }
  function cC({ variant: e6 = "primary", fullWidth: t = false, large: r = false, className: n }) {
    return N0("m-px box-border inline-flex h-[var(--ds-control-compact)] cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap border font-text text-sizeBody font-medium leading-none transition-[background-color,border-color,color,transform] [transition-duration:120ms] [[data-app-motion]_&]:motion-safe:enabled:active:scale-[0.98]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-foreground4", "disabled:cursor-default disabled:border-transparent disabled:bg-ds-muted disabled:text-ds-foreground4 disabled:shadow-none", r ? "h-[var(--ds-control)] rounded-[var(--ds-radius)] px-3.5" : "rounded-[var(--ds-radius-compact)] px-2.5", t && "flex w-[calc(100%-2px)]", uC[e6], n);
  }
  function kb(e6) {
    return NC.get((e6 ?? "").toLowerCase().split("-")[0]) ?? cd;
  }
  function Eb(e6) {
    return LC.has((e6 ?? "").toLowerCase().split("-")[0]) ? "rtl" : "auto";
  }
  function he() {
    return (0, is.useContext)(dd);
  }
  function lm(e6) {
    let t = (0, is.useContext)(dd);
    return e6 ? kb(e6) : t;
  }
  function sm() {
    let [e6, t] = (0, Ve.useState)({ ready: false, isOwnerUser: false });
    return (0, Ve.useEffect)(() => {
      let r = false, n = Jc();
      if (!n?.request) {
        t({ ready: true, isOwnerUser: false });
        return;
      }
      return n.request("context", null).then((a) => {
        r || t({ ready: true, isOwnerUser: a.isOwnerUser === true });
      }), () => {
        r = true;
      };
    }, []), e6;
  }
  function MC(e6, t) {
    let r = he(), [n, a] = (0, Ve.useState)({ scope: { key: e6, initialValue: t }, value: t, status: "loading", ready: false });
    n.scope.key !== e6 && a({ scope: { key: e6, initialValue: t }, value: t, status: "loading", ready: false });
    let { scope: i, value: o, status: l, ready: s } = n, u = (0, Ve.useRef)(null), c = (0, Ve.useCallback)((p) => {
      a((v) => v.scope === i ? { ...v, ...p } : v);
    }, [i]);
    (0, Ve.useEffect)(() => {
      let p = { scope: i, value: i.initialValue, hydrated: false, sequence: 0 };
      u.current = p;
      let v = Jc(), y = (g) => {
        if (u.current !== p) return;
        let m = i.initialValue;
        try {
          typeof g.value == "string" && (m = JSON.parse(g.value));
        } catch {
          g = { status: "invalid" };
        }
        p.value = m, p.hydrated = g.status === "saved" || g.status === "memory", c({ value: m, status: g.status ?? "memory", ready: true });
      };
      return v?.request ? v.request("local.read", { key: i.key }).then(y) : y({ status: "memory" }), () => {
        u.current === p && (u.current = null);
      };
    }, [i, c]);
    let d = (0, Ve.useCallback)((p) => {
      let v = u.current;
      if (!s || v?.scope !== i) return;
      let y = typeof p == "function" ? p(v.value) : p;
      v.value = y;
      let g = ++v.sequence, m;
      try {
        if (m = JSON.stringify(y), m === void 0) throw new Error("Invalid local state");
      } catch {
        c({ value: y, status: "invalid" });
        return;
      }
      let h = Jc();
      if (!h?.request || !v.hydrated) {
        c({ value: y, status: "memory" });
        return;
      }
      c({ value: y, status: "saving" }), h.request("local.write", { key: i.key, value: m }).then((w) => {
        u.current === v && v.sequence === g && c({ status: w.status ?? "unknown" });
      });
    }, [i, s, c]), f = l === "loading" ? r.loadingState : l === "saving" ? r.savingState : l === "saved" ? r.savedState : r.unsavedState;
    return [o, d, { ready: s, status: l, message: f }];
  }
  function Rb() {
    let e6 = he(), [t, r] = (0, Ve.useState)("idle"), [n, a] = (0, Ve.useState)(0), i = (0, Ve.useRef)(null), o = (0, Ve.useRef)(null), l = (0, Ve.useRef)(0), s = (0, Ve.useRef)(true);
    (0, Ve.useEffect)(() => (s.current = true, () => {
      s.current = false;
    }), []), (0, Ve.useEffect)(() => {
      if (n <= 0) return;
      let p = setTimeout(() => a(Math.max(0, l.current - Date.now())), Math.min(1e3, n));
      return () => clearTimeout(p);
    }, [n]);
    let u = (0, Ve.useCallback)((p) => {
      if (o.current) return o.current;
      if (Date.now() < l.current) return Promise.resolve({ status: "rate_limited", retryAfterMs: l.current - Date.now() });
      let v = Jc();
      if (!v?.request) return i.current = null, r("unavailable"), Promise.resolve({ status: "unavailable" });
      r("sending");
      let y = v.request("wake", p).then((g) => {
        if (!s.current) return g;
        let m = g.status ?? "unknown";
        r(m);
        let h = g.retryAfterMs ?? 0;
        return l.current = Date.now() + h, a(h), (m === "accepted" || m === "forbidden" || m === "invalid" || m === "conflict" || m === "canceled" || m === "unavailable") && (i.current = null), g;
      }).finally(() => {
        o.current = null;
      });
      return o.current = y, y;
    }, []), c = (0, Ve.useCallback)((p) => {
      if (o.current) return o.current;
      if (i.current) return Promise.resolve({ status: "retry_required" });
      let v;
      try {
        if (v = JSON.stringify(p.content), v === void 0 || new TextEncoder().encode(v).length > 16 * 1024) throw new Error("Invalid wake content");
      } catch {
        return r("invalid"), Promise.resolve({ status: "invalid" });
      }
      let y = { operationId: crypto.randomUUID(), content: v };
      return i.current = y, u(y);
    }, [u]), d = (0, Ve.useCallback)(() => i.current ? u(i.current) : Promise.resolve({ status: "idle" }), [u]), f = t === "idle" ? "" : t === "sending" ? e6.sending : t === "accepted" ? e6.wakeAccepted : t === "rate_limited" ? n > 0 ? e6.wakeWait(Math.ceil(n / 1e3)) : e6.wakeRetryNow : t === "unknown" ? e6.wakeUnconfirmed : t === "forbidden" ? e6.wakeForbidden : t === "canceled" ? e6.wakeCanceled : t === "invalid" || t === "conflict" ? e6.wakeFailed : e6.wakeUnavailable;
    return { wakeAgent: c, retry: d, busy: t === "sending", status: t, message: f, retryAfterMs: n, canRetry: t === "unknown" || t === "rate_limited" };
  }
  function TC() {
    return { values: {}, nodes: { [PC]: { type: _C, props: {}, children: [] } } };
  }
  function FC(e6, t) {
    return Object.keys(e6.nodes).find((r) => e6.nodes[r].children.includes(t));
  }
  function Sb(e6, t) {
    let r = e6[t];
    delete e6[t];
    for (let n of r.children) Sb(e6, n);
  }
  function Bc(e6, t) {
    if (t.op === "set") return { ...e6, values: { ...e6.values, [t.key]: t.value } };
    if (t.op === "add") {
      if (e6.nodes[t.id]) return e6;
      let a = { ...e6.nodes, [t.id]: { type: t.type, props: t.props ?? {}, children: [] } };
      if (!t.parent) return { ...e6, nodes: a };
      let i = e6.nodes[t.parent], o = t.after ? i.children.indexOf(t.after) + 1 : i.children.length;
      return a[t.parent] = { ...i, children: [...i.children.slice(0, o), t.id, ...i.children.slice(o)] }, { ...e6, nodes: a };
    }
    if (t.op === "update") {
      let a = { ...e6.nodes[t.id].props };
      for (let [i, o] of Object.entries(t.props)) o === null ? delete a[i] : a[i] = o;
      return { ...e6, nodes: { ...e6.nodes, [t.id]: { ...e6.nodes[t.id], props: a } } };
    }
    if (!e6.nodes[t.id]) return e6;
    let r = { ...e6.nodes }, n = FC(e6, t.id);
    return n && (r[n] = { ...r[n], children: r[n].children.filter((a) => a !== t.id) }), Sb(r, t.id), { ...e6, nodes: r };
  }
  function Qc(e6, t) {
    return e6 == null || t == null ? NaN : e6 < t ? -1 : e6 > t ? 1 : e6 >= t ? 0 : NaN;
  }
  function $C(e6, t) {
    return e6 == null || t == null ? NaN : t < e6 ? -1 : t > e6 ? 1 : t >= e6 ? 0 : NaN;
  }
  function Db(e6) {
    let t, r, n;
    e6.length !== 2 ? (t = Qc, r = (l, s) => Qc(e6(l), s), n = (l, s) => e6(l) - s) : (t = e6 === Qc || e6 === $C ? e6 : zC, r = e6, n = e6);
    function a(l, s, u = 0, c = l.length) {
      if (u < c) {
        if (t(s, s) !== 0) return c;
        do {
          let d = u + c >>> 1;
          r(l[d], s) < 0 ? u = d + 1 : c = d;
        } while (u < c);
      }
      return u;
    }
    function i(l, s, u = 0, c = l.length) {
      if (u < c) {
        if (t(s, s) !== 0) return c;
        do {
          let d = u + c >>> 1;
          r(l[d], s) <= 0 ? u = d + 1 : c = d;
        } while (u < c);
      }
      return u;
    }
    function o(l, s, u = 0, c = l.length) {
      let d = a(l, s, u, c - 1);
      return d > u && n(l[d - 1], s) > -n(l[d], s) ? d - 1 : d;
    }
    return { left: a, center: o, right: i };
  }
  function zC() {
    return 0;
  }
  function OC(e6) {
    return e6 === null ? NaN : +e6;
  }
  function Lx({ _intern: e6, _key: t }, r) {
    let n = t(r);
    return e6.has(n) ? e6.get(n) : r;
  }
  function HC({ _intern: e6, _key: t }, r) {
    let n = t(r);
    return e6.has(n) ? e6.get(n) : (e6.set(n, r), r);
  }
  function UC({ _intern: e6, _key: t }, r) {
    let n = t(r);
    return e6.has(n) && (r = e6.get(n), e6.delete(n)), r;
  }
  function BC(e6) {
    return e6 !== null && typeof e6 == "object" ? e6.valueOf() : e6;
  }
  function VC(e6, t, r) {
    var n, a = -1, i, o, l;
    if (t = +t, e6 = +e6, r = +r, e6 === t && r > 0) return [e6];
    if ((n = t < e6) && (i = e6, e6 = t, t = i), (l = Lb(e6, t, r)) === 0 || !isFinite(l)) return [];
    if (l > 0) {
      let s = Math.round(e6 / l), u = Math.round(t / l);
      for (s * l < e6 && ++s, u * l > t && --u, o = new Array(i = u - s + 1); ++a < i; ) o[a] = (s + a) * l;
    } else {
      l = -l;
      let s = Math.round(e6 * l), u = Math.round(t * l);
      for (s / l < e6 && ++s, u / l > t && --u, o = new Array(i = u - s + 1); ++a < i; ) o[a] = (s + a) / l;
    }
    return n && o.reverse(), o;
  }
  function Lb(e6, t, r) {
    var n = (t - e6) / Math.max(0, r), a = Math.floor(Math.log(n) / Math.LN10), i = n / Math.pow(10, a);
    return a >= 0 ? (i >= V0 ? 10 : i >= W0 ? 5 : i >= Y0 ? 2 : 1) * Math.pow(10, a) : -Math.pow(10, -a) / (i >= V0 ? 10 : i >= W0 ? 5 : i >= Y0 ? 2 : 1);
  }
  function WC(e6, t, r) {
    var n = Math.abs(t - e6) / Math.max(0, r), a = Math.pow(10, Math.floor(Math.log(n) / Math.LN10)), i = n / a;
    return i >= V0 ? a *= 10 : i >= W0 ? a *= 5 : i >= Y0 && (a *= 2), t < e6 ? -a : a;
  }
  function YC(e6, t, r) {
    e6 = +e6, t = +t, r = (a = arguments.length) < 2 ? (t = e6, e6 = 0, 1) : a < 3 ? 1 : +r;
    for (var n = -1, a = Math.max(0, Math.ceil((t - e6) / r)) | 0, i = new Array(a); ++n < a; ) i[n] = e6 + n * r;
    return i;
  }
  function dm(e6, t) {
    switch (arguments.length) {
      case 0:
        break;
      case 1:
        this.range(e6);
        break;
      default:
        this.range(t).domain(e6);
        break;
    }
    return this;
  }
  function Mb() {
    var e6 = new Nx(), t = [], r = [], n = Mx;
    function a(i) {
      let o = e6.get(i);
      if (o === void 0) {
        if (n !== Mx) return n;
        e6.set(i, o = t.push(i) - 1);
      }
      return r[o % r.length];
    }
    return a.domain = function(i) {
      if (!arguments.length) return t.slice();
      t = [], e6 = new Nx();
      for (let o of i) e6.has(o) || e6.set(o, t.push(o) - 1);
      return a;
    }, a.range = function(i) {
      return arguments.length ? (r = Array.from(i), a) : r.slice();
    }, a.unknown = function(i) {
      return arguments.length ? (n = i, a) : n;
    }, a.copy = function() {
      return Mb(t, r).unknown(n);
    }, dm.apply(a, arguments), a;
  }
  function Pb() {
    var e6 = Mb().unknown(void 0), t = e6.domain, r = e6.range, n = 0, a = 1, i, o, l = false, s = 0, u = 0, c = 0.5;
    delete e6.unknown;
    function d() {
      var f = t().length, p = a < n, v = p ? a : n, y = p ? n : a;
      i = (y - v) / Math.max(1, f - s + u * 2), l && (i = Math.floor(i)), v += (y - v - i * (f - s)) * c, o = i * (1 - s), l && (v = Math.round(v), o = Math.round(o));
      var g = YC(f).map(function(m) {
        return v + i * m;
      });
      return r(p ? g.reverse() : g);
    }
    return e6.domain = function(f) {
      return arguments.length ? (t(f), d()) : t();
    }, e6.range = function(f) {
      return arguments.length ? ([n, a] = f, n = +n, a = +a, d()) : [n, a];
    }, e6.rangeRound = function(f) {
      return [n, a] = f, n = +n, a = +a, l = true, d();
    }, e6.bandwidth = function() {
      return o;
    }, e6.step = function() {
      return i;
    }, e6.round = function(f) {
      return arguments.length ? (l = !!f, d()) : l;
    }, e6.padding = function(f) {
      return arguments.length ? (s = Math.min(1, u = +f), d()) : s;
    }, e6.paddingInner = function(f) {
      return arguments.length ? (s = Math.min(1, f), d()) : s;
    }, e6.paddingOuter = function(f) {
      return arguments.length ? (u = +f, d()) : u;
    }, e6.align = function(f) {
      return arguments.length ? (c = Math.max(0, Math.min(1, f)), d()) : c;
    }, e6.copy = function() {
      return Pb(t(), [n, a]).round(l).paddingInner(s).paddingOuter(u).align(c);
    }, dm.apply(d(), arguments);
  }
  function yo(e6, t, r) {
    e6.prototype = t.prototype = r, r.constructor = e6;
  }
  function os(e6, t) {
    var r = Object.create(e6.prototype);
    for (var n in t) r[n] = t[n];
    return r;
  }
  function ya() {
  }
  function _x() {
    return this.rgb().formatHex();
  }
  function e7() {
    return this.rgb().formatHex8();
  }
  function t7() {
    return _b(this).formatHsl();
  }
  function Ax() {
    return this.rgb().formatRgb();
  }
  function es(e6) {
    var t, r;
    return e6 = (e6 + "").trim().toLowerCase(), (t = qC.exec(e6)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? Tx(t) : r === 3 ? new ct(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? Vc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? Vc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = GC.exec(e6)) ? new ct(t[1], t[2], t[3], 1) : (t = KC.exec(e6)) ? new ct(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = XC.exec(e6)) ? Vc(t[1], t[2], t[3], t[4]) : (t = QC.exec(e6)) ? Vc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = ZC.exec(e6)) ? zx(t[1], t[2] / 100, t[3] / 100, 1) : (t = JC.exec(e6)) ? zx(t[1], t[2] / 100, t[3] / 100, t[4]) : Px.hasOwnProperty(e6) ? Tx(Px[e6]) : e6 === "transparent" ? new ct(NaN, NaN, NaN, 0) : null;
  }
  function Tx(e6) {
    return new ct(e6 >> 16 & 255, e6 >> 8 & 255, e6 & 255, 1);
  }
  function Vc(e6, t, r, n) {
    return n <= 0 && (e6 = t = r = NaN), new ct(e6, t, r, n);
  }
  function fm(e6) {
    return e6 instanceof ya || (e6 = es(e6)), e6 ? (e6 = e6.rgb(), new ct(e6.r, e6.g, e6.b, e6.opacity)) : new ct();
  }
  function ed(e6, t, r, n) {
    return arguments.length === 1 ? fm(e6) : new ct(e6, t, r, n ?? 1);
  }
  function ct(e6, t, r, n) {
    this.r = +e6, this.g = +t, this.b = +r, this.opacity = +n;
  }
  function Fx() {
    return `#${Za(this.r)}${Za(this.g)}${Za(this.b)}`;
  }
  function r7() {
    return `#${Za(this.r)}${Za(this.g)}${Za(this.b)}${Za((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
  }
  function $x() {
    let e6 = td(this.opacity);
    return `${e6 === 1 ? "rgb(" : "rgba("}${Ja(this.r)}, ${Ja(this.g)}, ${Ja(this.b)}${e6 === 1 ? ")" : `, ${e6})`}`;
  }
  function td(e6) {
    return isNaN(e6) ? 1 : Math.max(0, Math.min(1, e6));
  }
  function Ja(e6) {
    return Math.max(0, Math.min(255, Math.round(e6) || 0));
  }
  function Za(e6) {
    return e6 = Ja(e6), (e6 < 16 ? "0" : "") + e6.toString(16);
  }
  function zx(e6, t, r, n) {
    return n <= 0 ? e6 = t = r = NaN : r <= 0 || r >= 1 ? e6 = t = NaN : t <= 0 && (e6 = NaN), new zr(e6, t, r, n);
  }
  function _b(e6) {
    if (e6 instanceof zr) return new zr(e6.h, e6.s, e6.l, e6.opacity);
    if (e6 instanceof ya || (e6 = es(e6)), !e6) return new zr();
    if (e6 instanceof zr) return e6;
    e6 = e6.rgb();
    var t = e6.r / 255, r = e6.g / 255, n = e6.b / 255, a = Math.min(t, r, n), i = Math.max(t, r, n), o = NaN, l = i - a, s = (i + a) / 2;
    return l ? (t === i ? o = (r - n) / l + (r < n) * 6 : r === i ? o = (n - t) / l + 2 : o = (t - r) / l + 4, l /= s < 0.5 ? i + a : 2 - i - a, o *= 60) : l = s > 0 && s < 1 ? 0 : o, new zr(o, l, s, e6.opacity);
  }
  function q0(e6, t, r, n) {
    return arguments.length === 1 ? _b(e6) : new zr(e6, t, r, n ?? 1);
  }
  function zr(e6, t, r, n) {
    this.h = +e6, this.s = +t, this.l = +r, this.opacity = +n;
  }
  function Ox(e6) {
    return e6 = (e6 || 0) % 360, e6 < 0 ? e6 + 360 : e6;
  }
  function Wc(e6) {
    return Math.max(0, Math.min(1, e6 || 0));
  }
  function T0(e6, t, r) {
    return (e6 < 60 ? t + (r - t) * e6 / 60 : e6 < 180 ? r : e6 < 240 ? t + (r - t) * (240 - e6) / 60 : t) * 255;
  }
  function jb(e6) {
    if (e6 instanceof tn) return new tn(e6.l, e6.a, e6.b, e6.opacity);
    if (e6 instanceof Nn) return Hb(e6);
    e6 instanceof ct || (e6 = fm(e6));
    var t = O0(e6.r), r = O0(e6.g), n = O0(e6.b), a = F0((0.2225045 * t + 0.7168786 * r + 0.0606169 * n) / $b), i, o;
    return t === r && r === n ? i = o = a : (i = F0((0.4360747 * t + 0.3850649 * r + 0.1430804 * n) / Fb), o = F0((0.0139322 * t + 0.0971045 * r + 0.7141733 * n) / zb)), new tn(116 * a - 16, 500 * (i - a), 200 * (a - o), e6.opacity);
  }
  function G0(e6, t, r, n) {
    return arguments.length === 1 ? jb(e6) : new tn(e6, t, r, n ?? 1);
  }
  function tn(e6, t, r, n) {
    this.l = +e6, this.a = +t, this.b = +r, this.opacity = +n;
  }
  function F0(e6) {
    return e6 > n7 ? Math.pow(e6, 1 / 3) : e6 / Ib + Ob;
  }
  function $0(e6) {
    return e6 > mo ? e6 * e6 * e6 : Ib * (e6 - Ob);
  }
  function z0(e6) {
    return 255 * (e6 <= 31308e-7 ? 12.92 * e6 : 1.055 * Math.pow(e6, 1 / 2.4) - 0.055);
  }
  function O0(e6) {
    return (e6 /= 255) <= 0.04045 ? e6 / 12.92 : Math.pow((e6 + 0.055) / 1.055, 2.4);
  }
  function a7(e6) {
    if (e6 instanceof Nn) return new Nn(e6.h, e6.c, e6.l, e6.opacity);
    if (e6 instanceof tn || (e6 = jb(e6)), e6.a === 0 && e6.b === 0) return new Nn(NaN, 0 < e6.l && e6.l < 100 ? 0 : NaN, e6.l, e6.opacity);
    var t = Math.atan2(e6.b, e6.a) * Tb;
    return new Nn(t < 0 ? t + 360 : t, Math.sqrt(e6.a * e6.a + e6.b * e6.b), e6.l, e6.opacity);
  }
  function K0(e6, t, r, n) {
    return arguments.length === 1 ? a7(e6) : new Nn(e6, t, r, n ?? 1);
  }
  function Nn(e6, t, r, n) {
    this.h = +e6, this.c = +t, this.l = +r, this.opacity = +n;
  }
  function Hb(e6) {
    if (isNaN(e6.h)) return new tn(e6.l, 0, 0, e6.opacity);
    var t = e6.h * Ab;
    return new tn(e6.l, Math.cos(t) * e6.c, Math.sin(t) * e6.c, e6.opacity);
  }
  function i7(e6) {
    if (e6 instanceof ei) return new ei(e6.h, e6.s, e6.l, e6.opacity);
    e6 instanceof ct || (e6 = fm(e6));
    var t = e6.r / 255, r = e6.g / 255, n = e6.b / 255, a = (Hx * n + Ix * t - jx * r) / (Hx + Ix - jx), i = n - a, o = (ts * (r - a) - pm * i) / hd, l = Math.sqrt(o * o + i * i) / (ts * a * (1 - a)), s = l ? Math.atan2(o, i) * Tb - 120 : NaN;
    return new ei(s < 0 ? s + 360 : s, l, a, e6.opacity);
  }
  function X0(e6, t, r, n) {
    return arguments.length === 1 ? i7(e6) : new ei(e6, t, r, n ?? 1);
  }
  function ei(e6, t, r, n) {
    this.h = +e6, this.s = +t, this.l = +r, this.opacity = +n;
  }
  function Bb(e6, t, r, n, a) {
    var i = e6 * e6, o = i * e6;
    return ((1 - 3 * e6 + 3 * i - o) * t + (4 - 6 * i + 3 * o) * r + (1 + 3 * e6 + 3 * i - 3 * o) * n + o * a) / 6;
  }
  function o7(e6) {
    var t = e6.length - 1;
    return function(r) {
      var n = r <= 0 ? r = 0 : r >= 1 ? (r = 1, t - 1) : Math.floor(r * t), a = e6[n], i = e6[n + 1], o = n > 0 ? e6[n - 1] : 2 * a - i, l = n < t - 1 ? e6[n + 2] : 2 * i - a;
      return Bb((r - n / t) * t, o, a, i, l);
    };
  }
  function l7(e6) {
    var t = e6.length;
    return function(r) {
      var n = Math.floor(((r %= 1) < 0 ? ++r : r) * t), a = e6[(n + t - 1) % t], i = e6[n % t], o = e6[(n + 1) % t], l = e6[(n + 2) % t];
      return Bb((r - n / t) * t, a, i, o, l);
    };
  }
  function Vb(e6, t) {
    return function(r) {
      return e6 + r * t;
    };
  }
  function s7(e6, t, r) {
    return e6 = Math.pow(e6, r), t = Math.pow(t, r) - e6, r = 1 / r, function(n) {
      return Math.pow(e6 + n * t, r);
    };
  }
  function mm(e6, t) {
    var r = t - e6;
    return r ? Vb(e6, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : pd(isNaN(e6) ? t : e6);
  }
  function u7(e6) {
    return (e6 = +e6) == 1 ? dt : function(t, r) {
      return r - t ? s7(t, r, e6) : pd(isNaN(t) ? r : t);
    };
  }
  function dt(e6, t) {
    var r = t - e6;
    return r ? Vb(e6, r) : pd(isNaN(e6) ? t : e6);
  }
  function Wb(e6) {
    return function(t) {
      var r = t.length, n = new Array(r), a = new Array(r), i = new Array(r), o, l;
      for (o = 0; o < r; ++o) l = ed(t[o]), n[o] = l.r || 0, a[o] = l.g || 0, i[o] = l.b || 0;
      return n = e6(n), a = e6(a), i = e6(i), l.opacity = 1, function(s) {
        return l.r = n(s), l.g = a(s), l.b = i(s), l + "";
      };
    };
  }
  function c7(e6, t) {
    t || (t = []);
    var r = e6 ? Math.min(t.length, e6.length) : 0, n = t.slice(), a;
    return function(i) {
      for (a = 0; a < r; ++a) n[a] = e6[a] * (1 - i) + t[a] * i;
      return n;
    };
  }
  function d7(e6) {
    return ArrayBuffer.isView(e6) && !(e6 instanceof DataView);
  }
  function f7(e6, t) {
    var r = t ? t.length : 0, n = e6 ? Math.min(r, e6.length) : 0, a = new Array(n), i = new Array(r), o;
    for (o = 0; o < n; ++o) a[o] = gm(e6[o], t[o]);
    for (; o < r; ++o) i[o] = t[o];
    return function(l) {
      for (o = 0; o < n; ++o) i[o] = a[o](l);
      return i;
    };
  }
  function h7(e6, t) {
    var r = /* @__PURE__ */ new Date();
    return e6 = +e6, t = +t, function(n) {
      return r.setTime(e6 * (1 - n) + t * n), r;
    };
  }
  function nd(e6, t) {
    return e6 = +e6, t = +t, function(r) {
      return e6 * (1 - r) + t * r;
    };
  }
  function p7(e6, t) {
    var r = {}, n = {}, a;
    (e6 === null || typeof e6 != "object") && (e6 = {}), (t === null || typeof t != "object") && (t = {});
    for (a in t) a in e6 ? r[a] = gm(e6[a], t[a]) : n[a] = t[a];
    return function(i) {
      for (a in r) n[a] = r[a](i);
      return n;
    };
  }
  function m7(e6) {
    return function() {
      return e6;
    };
  }
  function g7(e6) {
    return function(t) {
      return e6(t) + "";
    };
  }
  function v7(e6, t) {
    var r = Z0.lastIndex = I0.lastIndex = 0, n, a, i, o = -1, l = [], s = [];
    for (e6 = e6 + "", t = t + ""; (n = Z0.exec(e6)) && (a = I0.exec(t)); ) (i = a.index) > r && (i = t.slice(r, i), l[o] ? l[o] += i : l[++o] = i), (n = n[0]) === (a = a[0]) ? l[o] ? l[o] += a : l[++o] = a : (l[++o] = null, s.push({ i: o, x: nd(n, a) })), r = I0.lastIndex;
    return r < t.length && (i = t.slice(r), l[o] ? l[o] += i : l[++o] = i), l.length < 2 ? s[0] ? g7(s[0].x) : m7(t) : (t = s.length, function(u) {
      for (var c = 0, d; c < t; ++c) l[(d = s[c]).i] = d.x(u);
      return l.join("");
    });
  }
  function gm(e6, t) {
    var r = typeof t, n;
    return t == null || r === "boolean" ? pd(t) : (r === "number" ? nd : r === "string" ? (n = es(t)) ? (t = n, Q0) : v7 : t instanceof es ? Q0 : t instanceof Date ? h7 : d7(t) ? c7 : Array.isArray(t) ? f7 : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? p7 : nd)(e6, t);
  }
  function Yb(e6, t) {
    return e6 = +e6, t = +t, function(r) {
      return Math.round(e6 * (1 - r) + t * r);
    };
  }
  function qb(e6) {
    return function(t, r) {
      var n = e6((t = q0(t)).h, (r = q0(r)).h), a = dt(t.s, r.s), i = dt(t.l, r.l), o = dt(t.opacity, r.opacity);
      return function(l) {
        return t.h = n(l), t.s = a(l), t.l = i(l), t.opacity = o(l), t + "";
      };
    };
  }
  function x7(e6, t) {
    var r = dt((e6 = G0(e6)).l, (t = G0(t)).l), n = dt(e6.a, t.a), a = dt(e6.b, t.b), i = dt(e6.opacity, t.opacity);
    return function(o) {
      return e6.l = r(o), e6.a = n(o), e6.b = a(o), e6.opacity = i(o), e6 + "";
    };
  }
  function Gb(e6) {
    return function(t, r) {
      var n = e6((t = K0(t)).h, (r = K0(r)).h), a = dt(t.c, r.c), i = dt(t.l, r.l), o = dt(t.opacity, r.opacity);
      return function(l) {
        return t.h = n(l), t.c = a(l), t.l = i(l), t.opacity = o(l), t + "";
      };
    };
  }
  function Kb(e6) {
    return (function t(r) {
      r = +r;
      function n(a, i) {
        var o = e6((a = X0(a)).h, (i = X0(i)).h), l = dt(a.s, i.s), s = dt(a.l, i.l), u = dt(a.opacity, i.opacity);
        return function(c) {
          return a.h = o(c), a.s = l(c), a.l = s(Math.pow(c, r)), a.opacity = u(c), a + "";
        };
      }
      return n.gamma = t, n;
    })(1);
  }
  function S7(e6) {
    return function() {
      return e6;
    };
  }
  function C7(e6) {
    return +e6;
  }
  function fo(e6) {
    return e6;
  }
  function J0(e6, t) {
    return (t -= e6 = +e6) ? function(r) {
      return (r - e6) / t;
    } : S7(isNaN(t) ? NaN : 0.5);
  }
  function D7(e6, t) {
    var r;
    return e6 > t && (r = e6, e6 = t, t = r), function(n) {
      return Math.max(e6, Math.min(t, n));
    };
  }
  function N7(e6, t, r) {
    var n = e6[0], a = e6[1], i = t[0], o = t[1];
    return a < n ? (n = J0(a, n), i = r(o, i)) : (n = J0(n, a), i = r(i, o)), function(l) {
      return i(n(l));
    };
  }
  function L7(e6, t, r) {
    var n = Math.min(e6.length, t.length) - 1, a = new Array(n), i = new Array(n), o = -1;
    for (e6[n] < e6[0] && (e6 = e6.slice().reverse(), t = t.slice().reverse()); ++o < n; ) a[o] = J0(e6[o], e6[o + 1]), i[o] = r(t[o], t[o + 1]);
    return function(l) {
      var s = jC(e6, l, 1, n) - 1;
      return i[s](a[s](l));
    };
  }
  function M7(e6, t) {
    return t.domain(e6.domain()).range(e6.range()).interpolate(e6.interpolate()).clamp(e6.clamp()).unknown(e6.unknown());
  }
  function P7() {
    var e6 = Ux, t = Ux, r = gm, n, a, i, o = fo, l, s, u;
    function c() {
      var f = Math.min(e6.length, t.length);
      return o !== fo && (o = D7(e6[0], e6[f - 1])), l = f > 2 ? L7 : N7, s = u = null, d;
    }
    function d(f) {
      return f == null || isNaN(f = +f) ? i : (s || (s = l(e6.map(n), t, r)))(n(o(f)));
    }
    return d.invert = function(f) {
      return o(a((u || (u = l(t, e6.map(n), nd)))(f)));
    }, d.domain = function(f) {
      return arguments.length ? (e6 = Array.from(f, C7), c()) : e6.slice();
    }, d.range = function(f) {
      return arguments.length ? (t = Array.from(f), c()) : t.slice();
    }, d.rangeRound = function(f) {
      return t = Array.from(f), r = Yb, c();
    }, d.clamp = function(f) {
      return arguments.length ? (o = f ? true : fo, c()) : o !== fo;
    }, d.interpolate = function(f) {
      return arguments.length ? (r = f, c()) : r;
    }, d.unknown = function(f) {
      return arguments.length ? (i = f, d) : i;
    }, function(f, p) {
      return n = f, a = p, c();
    };
  }
  function _7() {
    return P7()(fo, fo);
  }
  function A7(e6) {
    return Math.abs(e6 = Math.round(e6)) >= 1e21 ? e6.toLocaleString("en").replace(/,/g, "") : e6.toString(10);
  }
  function ad(e6, t) {
    if ((r = (e6 = t ? e6.toExponential(t - 1) : e6.toExponential()).indexOf("e")) < 0) return null;
    var r, n = e6.slice(0, r);
    return [n.length > 1 ? n[0] + n.slice(2) : n, +e6.slice(r + 1)];
  }
  function vo(e6) {
    return e6 = ad(Math.abs(e6)), e6 ? e6[1] : NaN;
  }
  function T7(e6, t) {
    return function(r, n) {
      for (var a = r.length, i = [], o = 0, l = e6[0], s = 0; a > 0 && l > 0 && (s + l + 1 > n && (l = Math.max(1, n - s)), i.push(r.substring(a -= l, a + l)), !((s += l + 1) > n)); ) l = e6[o = (o + 1) % e6.length];
      return i.reverse().join(t);
    };
  }
  function F7(e6) {
    return function(t) {
      return t.replace(/[0-9]/g, function(r) {
        return e6[+r];
      });
    };
  }
  function id(e6) {
    if (!(t = $7.exec(e6))) throw new Error("invalid format: " + e6);
    var t;
    return new vm({ fill: t[1], align: t[2], sign: t[3], symbol: t[4], zero: t[5], width: t[6], comma: t[7], precision: t[8] && t[8].slice(1), trim: t[9], type: t[10] });
  }
  function vm(e6) {
    this.fill = e6.fill === void 0 ? " " : e6.fill + "", this.align = e6.align === void 0 ? ">" : e6.align + "", this.sign = e6.sign === void 0 ? "-" : e6.sign + "", this.symbol = e6.symbol === void 0 ? "" : e6.symbol + "", this.zero = !!e6.zero, this.width = e6.width === void 0 ? void 0 : +e6.width, this.comma = !!e6.comma, this.precision = e6.precision === void 0 ? void 0 : +e6.precision, this.trim = !!e6.trim, this.type = e6.type === void 0 ? "" : e6.type + "";
  }
  function z7(e6) {
    e: for (var t = e6.length, r = 1, n = -1, a; r < t; ++r) switch (e6[r]) {
      case ".":
        n = a = r;
        break;
      case "0":
        n === 0 && (n = r), a = r;
        break;
      default:
        if (!+e6[r]) break e;
        n > 0 && (n = 0);
        break;
    }
    return n > 0 ? e6.slice(0, n) + e6.slice(a + 1) : e6;
  }
  function O7(e6, t) {
    var r = ad(e6, t);
    if (!r) return e6 + "";
    var n = r[0], a = r[1], i = a - (Xb = Math.max(-8, Math.min(8, Math.floor(a / 3))) * 3) + 1, o = n.length;
    return i === o ? n : i > o ? n + new Array(i - o + 1).join("0") : i > 0 ? n.slice(0, i) + "." + n.slice(i) : "0." + new Array(1 - i).join("0") + ad(e6, Math.max(0, t + i - 1))[0];
  }
  function Bx(e6, t) {
    var r = ad(e6, t);
    if (!r) return e6 + "";
    var n = r[0], a = r[1];
    return a < 0 ? "0." + new Array(-a).join("0") + n : n.length > a + 1 ? n.slice(0, a + 1) + "." + n.slice(a + 1) : n + new Array(a - n.length + 2).join("0");
  }
  function Wx(e6) {
    return e6;
  }
  function I7(e6) {
    var t = e6.grouping === void 0 || e6.thousands === void 0 ? Wx : T7(Yx.call(e6.grouping, Number), e6.thousands + ""), r = e6.currency === void 0 ? "" : e6.currency[0] + "", n = e6.currency === void 0 ? "" : e6.currency[1] + "", a = e6.decimal === void 0 ? "." : e6.decimal + "", i = e6.numerals === void 0 ? Wx : F7(Yx.call(e6.numerals, String)), o = e6.percent === void 0 ? "%" : e6.percent + "", l = e6.minus === void 0 ? "\u2212" : e6.minus + "", s = e6.nan === void 0 ? "NaN" : e6.nan + "";
    function u(d) {
      d = id(d);
      var f = d.fill, p = d.align, v = d.sign, y = d.symbol, g = d.zero, m = d.width, h = d.comma, w = d.precision, b = d.trim, k = d.type;
      k === "n" ? (h = true, k = "g") : Vx[k] || (w === void 0 && (w = 12), b = true, k = "g"), (g || f === "0" && p === "=") && (g = true, f = "0", p = "=");
      var L = y === "$" ? r : y === "#" && /[boxX]/.test(k) ? "0" + k.toLowerCase() : "", D = y === "$" ? n : /[%p]/.test(k) ? o : "", x = Vx[k], S = /[defgprs%]/.test(k);
      w = w === void 0 ? 6 : /[gprs]/.test(k) ? Math.max(1, Math.min(21, w)) : Math.max(0, Math.min(20, w));
      function N(A) {
        var P = L, _ = D, I, re, Q;
        if (k === "c") _ = x(A) + _, A = "";
        else {
          A = +A;
          var oe = A < 0 || 1 / A < 0;
          if (A = isNaN(A) ? s : x(Math.abs(A), w), b && (A = z7(A)), oe && +A == 0 && v !== "+" && (oe = false), P = (oe ? v === "(" ? v : l : v === "-" || v === "(" ? "" : v) + P, _ = (k === "s" ? qx[8 + Xb / 3] : "") + _ + (oe && v === "(" ? ")" : ""), S) {
            for (I = -1, re = A.length; ++I < re; ) if (Q = A.charCodeAt(I), 48 > Q || Q > 57) {
              _ = (Q === 46 ? a + A.slice(I + 1) : A.slice(I)) + _, A = A.slice(0, I);
              break;
            }
          }
        }
        h && !g && (A = t(A, 1 / 0));
        var _e = P.length + A.length + _.length, le = _e < m ? new Array(m - _e + 1).join(f) : "";
        switch (h && g && (A = t(le + A, le.length ? m - _.length : 1 / 0), le = ""), p) {
          case "<":
            A = P + A + _ + le;
            break;
          case "=":
            A = P + le + A + _;
            break;
          case "^":
            A = le.slice(0, _e = le.length >> 1) + P + A + _ + le.slice(_e);
            break;
          default:
            A = le + P + A + _;
            break;
        }
        return i(A);
      }
      return N.toString = function() {
        return d + "";
      }, N;
    }
    function c(d, f) {
      var p = u((d = id(d), d.type = "f", d)), v = Math.max(-8, Math.min(8, Math.floor(vo(f) / 3))) * 3, y = Math.pow(10, -v), g = qx[8 + v / 3];
      return function(m) {
        return p(y * m) + g;
      };
    }
    return { format: u, formatPrefix: c };
  }
  function j7(e6) {
    return Yc = I7(e6), Qb = Yc.format, Zb = Yc.formatPrefix, Yc;
  }
  function H7(e6) {
    return Math.max(0, -vo(Math.abs(e6)));
  }
  function U7(e6, t) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(vo(t) / 3))) * 3 - vo(Math.abs(e6)));
  }
  function B7(e6, t) {
    return e6 = Math.abs(e6), t = Math.abs(t) - e6, Math.max(0, vo(t) - vo(e6)) + 1;
  }
  function V7(e6, t, r, n) {
    var a = WC(e6, t, r), i;
    switch (n = id(n ?? ",f"), n.type) {
      case "s": {
        var o = Math.max(Math.abs(e6), Math.abs(t));
        return n.precision == null && !isNaN(i = U7(a, o)) && (n.precision = i), Zb(n, o);
      }
      case "":
      case "e":
      case "g":
      case "p":
      case "r": {
        n.precision == null && !isNaN(i = B7(a, Math.max(Math.abs(e6), Math.abs(t)))) && (n.precision = i - (n.type === "e"));
        break;
      }
      case "f":
      case "%": {
        n.precision == null && !isNaN(i = H7(a)) && (n.precision = i - (n.type === "%") * 2);
        break;
      }
    }
    return Qb(n);
  }
  function W7(e6) {
    var t = e6.domain;
    return e6.ticks = function(r) {
      var n = t();
      return VC(n[0], n[n.length - 1], r ?? 10);
    }, e6.tickFormat = function(r, n) {
      var a = t();
      return V7(a[0], a[a.length - 1], r ?? 10, n);
    }, e6.nice = function(r) {
      r == null && (r = 10);
      var n = t(), a = 0, i = n.length - 1, o = n[a], l = n[i], s, u, c = 10;
      for (l < o && (u = o, o = l, l = u, u = a, a = i, i = u); c-- > 0; ) {
        if (u = Lb(o, l, r), u === s) return n[a] = o, n[i] = l, t(n);
        if (u > 0) o = Math.floor(o / u) * u, l = Math.ceil(l / u) * u;
        else if (u < 0) o = Math.ceil(o * u) / u, l = Math.floor(l * u) / u;
        else break;
        s = u;
      }
      return e6;
    }, e6;
  }
  function Jb() {
    var e6 = _7();
    return e6.copy = function() {
      return M7(e6, Jb());
    }, dm.apply(e6, arguments), W7(e6);
  }
  function vt(e6, t, r, n) {
    function a(i) {
      return e6(i = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+i)), i;
    }
    return a.floor = (i) => (e6(i = /* @__PURE__ */ new Date(+i)), i), a.ceil = (i) => (e6(i = new Date(i - 1)), t(i, 1), e6(i), i), a.round = (i) => {
      let o = a(i), l = a.ceil(i);
      return i - o < l - i ? o : l;
    }, a.offset = (i, o) => (t(i = /* @__PURE__ */ new Date(+i), o == null ? 1 : Math.floor(o)), i), a.range = (i, o, l) => {
      let s = [];
      if (i = a.ceil(i), l = l == null ? 1 : Math.floor(l), !(i < o) || !(l > 0)) return s;
      let u;
      do
        s.push(u = /* @__PURE__ */ new Date(+i)), t(i, l), e6(i);
      while (u < i && i < o);
      return s;
    }, a.filter = (i) => vt((o) => {
      if (o >= o) for (; e6(o), !i(o); ) o.setTime(o - 1);
    }, (o, l) => {
      if (o >= o) if (l < 0) for (; ++l <= 0; ) for (; t(o, -1), !i(o); ) ;
      else for (; --l >= 0; ) for (; t(o, 1), !i(o); ) ;
    }), r && (a.count = (i, o) => (j0.setTime(+i), H0.setTime(+o), e6(j0), e6(H0), Math.floor(r(j0, H0))), a.every = (i) => (i = Math.floor(i), !isFinite(i) || !(i > 0) ? null : i > 1 ? a.filter(n ? (o) => n(o) % i === 0 : (o) => a.count(0, o) % i === 0) : a)), a;
  }
  function ai(e6) {
    return vt((t) => {
      t.setDate(t.getDate() - (t.getDay() + 7 - e6) % 7), t.setHours(0, 0, 0, 0);
    }, (t, r) => {
      t.setDate(t.getDate() + r * 7);
    }, (t, r) => (r - t - (r.getTimezoneOffset() - t.getTimezoneOffset()) * 6e4) / 6048e5);
  }
  function ii(e6) {
    return vt((t) => {
      t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e6) % 7), t.setUTCHours(0, 0, 0, 0);
    }, (t, r) => {
      t.setUTCDate(t.getUTCDate() + r * 7);
    }, (t, r) => (r - t) / 6048e5);
  }
  function iD(e6, t) {
    t.domain && ("nice" in e6 || "quantiles" in e6 || "padding" in e6, e6.domain(t.domain));
  }
  function oD(e6, t) {
    t.range && ("padding" in e6, e6.range(t.range));
  }
  function lD(e6, t) {
    "align" in e6 && "align" in t && typeof t.align < "u" && e6.align(t.align);
  }
  function sD(e6, t) {
    "base" in e6 && "base" in t && typeof t.base < "u" && e6.base(t.base);
  }
  function uD(e6, t) {
    "clamp" in e6 && "clamp" in t && typeof t.clamp < "u" && e6.clamp(t.clamp);
  }
  function cD(e6, t) {
    "constant" in e6 && "constant" in t && typeof t.constant < "u" && e6.constant(t.constant);
  }
  function dD(e6, t) {
    "exponent" in e6 && "exponent" in t && typeof t.exponent < "u" && e6.exponent(t.exponent);
  }
  function fD(e6) {
    switch (e6) {
      case "lab":
      case "hcl":
      case "hcl-long":
      case "hsl":
      case "hsl-long":
      case "cubehelix":
      case "cubehelix-long":
      case "rgb":
        return Gx[e6];
      default:
    }
    var t = e6.type, r = e6.gamma, n = Gx[t];
    return typeof r > "u" ? n : n.gamma(r);
  }
  function hD(e6, t) {
    if ("interpolate" in t && "interpolate" in e6 && typeof t.interpolate < "u") {
      var r = fD(t.interpolate);
      e6.interpolate(r);
    }
  }
  function gD(e6) {
    var t = e6.tickFormat(1, mD)(pD);
    return t === "2020-02-02 03:04";
  }
  function vD(e6, t) {
    if ("nice" in t && typeof t.nice < "u" && "nice" in e6) {
      var r = t.nice;
      if (typeof r == "boolean") r && e6.nice();
      else if (typeof r == "number") e6.nice(r);
      else {
        var n = e6, a = gD(n);
        if (typeof r == "string") n.nice(a ? Xx[r] : Kx[r]);
        else {
          var i = r.interval, o = r.step, l = (a ? Xx[i] : Kx[i]).every(o);
          l != null && n.nice(l);
        }
      }
    }
  }
  function yD(e6, t) {
    "padding" in e6 && "padding" in t && typeof t.padding < "u" && e6.padding(t.padding), "paddingInner" in e6 && "paddingInner" in t && typeof t.paddingInner < "u" && e6.paddingInner(t.paddingInner), "paddingOuter" in e6 && "paddingOuter" in t && typeof t.paddingOuter < "u" && e6.paddingOuter(t.paddingOuter);
  }
  function wD(e6, t) {
    if (t.reverse) {
      var r = e6.range().slice().reverse();
      "padding" in e6, e6.range(r);
    }
  }
  function xD(e6, t) {
    "round" in t && typeof t.round < "u" && (t.round && "interpolate" in t && typeof t.interpolate < "u" ? console.warn("[visx/scale/applyRound] ignoring round: scale config contains round and interpolate. only applying interpolate. config:", t) : "round" in e6 ? e6.round(t.round) : "interpolate" in e6 && t.round && e6.interpolate(Yb));
  }
  function bD(e6, t) {
    "unknown" in e6 && "unknown" in t && typeof t.unknown < "u" && e6.unknown(t.unknown);
  }
  function kD(e6, t) {
    if ("zero" in t && t.zero === true) {
      var r = e6.domain(), n = r[0], a = r[1], i = a < n, o = i ? [a, n] : [n, a], l = o[0], s = o[1], u = [Math.min(0, l), Math.max(0, s)];
      e6.domain(i ? u.reverse() : u);
    }
  }
  function c5() {
    for (var e6 = arguments.length, t = new Array(e6), r = 0; r < e6; r++) t[r] = arguments[r];
    var n = new Set(t), a = ED.filter(function(i) {
      return n.has(i);
    });
    return function(i, o) {
      return typeof o < "u" && a.forEach(function(l) {
        RD[l](i, o);
      }), i;
    };
  }
  function CD(e6) {
    return SD(Pb(), e6);
  }
  function od(e6) {
    return DD(Jb(), e6);
  }
  function rm() {
    this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "";
  }
  function d5() {
    return new rm();
  }
  function qc(e6) {
    return function() {
      return e6;
    };
  }
  function f5(e6) {
    this._context = e6;
  }
  function MD(e6) {
    return new f5(e6);
  }
  function PD(e6) {
    return e6[0];
  }
  function _D(e6) {
    return e6[1];
  }
  function AD() {
    var e6 = PD, t = _D, r = qc(true), n = null, a = MD, i = null;
    function o(l) {
      var s, u = l.length, c, d = false, f;
      for (n == null && (i = a(f = LD())), s = 0; s <= u; ++s) !(s < u && r(c = l[s], s, l)) === d && ((d = !d) ? i.lineStart() : i.lineEnd()), d && i.point(+e6(c, s, l), +t(c, s, l));
      if (f) return i = null, f + "" || null;
    }
    return o.x = function(l) {
      return arguments.length ? (e6 = typeof l == "function" ? l : qc(+l), o) : e6;
    }, o.y = function(l) {
      return arguments.length ? (t = typeof l == "function" ? l : qc(+l), o) : t;
    }, o.defined = function(l) {
      return arguments.length ? (r = typeof l == "function" ? l : qc(!!l), o) : r;
    }, o.curve = function(l) {
      return arguments.length ? (a = l, n != null && (i = a(n)), o) : a;
    }, o.context = function(l) {
      return arguments.length ? (l == null ? n = i = null : i = a(n = l), o) : n;
    }, o;
  }
  function Qx(e6, t) {
    e6(t);
  }
  function TD(e6) {
    var t = e6 === void 0 ? {} : e6, r = t.x, n = t.y, a = t.defined, i = t.curve, o = AD();
    return r && Qx(o.x, r), n && Qx(o.y, n), a && o.defined(a), i && o.curve(i), o;
  }
  function nm() {
    return nm = Object.assign ? Object.assign.bind() : function(e6) {
      for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t];
        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e6[n] = r[n]);
      }
      return e6;
    }, nm.apply(this, arguments);
  }
  function zD(e6, t) {
    if (e6 == null) return {};
    var r = {}, n = Object.keys(e6), a, i;
    for (i = 0; i < n.length; i++) a = n[i], !(t.indexOf(a) >= 0) && (r[a] = e6[a]);
    return r;
  }
  function OD(e6) {
