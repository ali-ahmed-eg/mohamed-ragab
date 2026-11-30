      FE = (e6) => !e6 || e6 === "#" ? "" : e6.startsWith("#") ? e6 : "#" + e6;
      $E = class {
        constructor(e6, t) {
          this.type = "DataWithResponseInit", this.data = e6, this.init = t || null;
        }
      };
      Ba = (e6, t = 302) => {
        let r = t;
        typeof r == "number" ? r = { status: r } : typeof r.status > "u" && (r.status = 302);
        let n = new Headers(r.headers);
        return n.set("Location", e6), new Response(null, { ...r, headers: n });
      };
      sc = (e6, t) => {
        let r = Ba(e6, t);
        return r.headers.set("X-Remix-Reload-Document", "true"), r;
      };
      uc = (e6, t) => {
        let r = Ba(e6, t);
        return r.headers.set("X-Remix-Replace", "true"), r;
      };
      Ep = ["EvalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"];
      lt = class {
        constructor(e6, t, r, n = false) {
          this.status = e6, this.statusText = t || "", this.internal = n, r instanceof Error ? (this.data = r.toString(), this.error = r) : this.data = r;
        }
      };
      Nw = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
      aa = /* @__PURE__ */ Symbol("Uninstrumented");
      OE = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
      By = new URL("http://localhost");
      Fw = ["POST", "PUT", "PATCH", "DELETE"];
      HE = new Set(Fw);
      UE = ["GET", ...Fw];
      BE = new Set(UE);
      $w = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
      VE = /* @__PURE__ */ new Set([307, 308]);
      Vi = { state: "idle", location: void 0, matches: void 0, historyAction: void 0, formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0 };
      Nl = { state: "idle", data: void 0, formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0 };
      vn = { state: "unblocked", proceed: void 0, reset: void 0, location: void 0 };
      zw = (e6) => ({ hasErrorBoundary: !!e6.hasErrorBoundary });
      Ow = "remix-router-transitions";
      Iw = /* @__PURE__ */ Symbol("ResetLoaderData");
      WE = class {
        constructor(e6) {
          yl(this, Ia), yl(this, ji), yl(this, ra), yl(this, Hi), qr(this, Ia, e6), qr(this, ji, xl(e6));
        }
        get stableRoutes() {
          return pr(this, Ia);
        }
        get activeRoutes() {
          return pr(this, ra) ?? pr(this, Ia);
        }
        get branches() {
          return pr(this, Hi) ?? pr(this, ji);
        }
        get hasHMRRoutes() {
          return pr(this, ra) != null;
        }
        setRoutes(e6) {
          qr(this, Ia, e6), qr(this, ji, xl(e6));
        }
        setHmrRoutes(e6) {
          qr(this, ra, e6), qr(this, Hi, xl(e6));
        }
        commitHmrRoutes() {
          pr(this, ra) && (qr(this, Ia, pr(this, ra)), qr(this, ji, pr(this, Hi)), qr(this, ra, void 0), qr(this, Hi, void 0));
        }
      };
      Ia = /* @__PURE__ */ new WeakMap();
      ji = /* @__PURE__ */ new WeakMap();
      ra = /* @__PURE__ */ new WeakMap();
      Hi = /* @__PURE__ */ new WeakMap();
      Ky = /* @__PURE__ */ new WeakMap();
      Np = ({ key: e6, route: t, manifest: r, mapRouteProperties: n }) => {
        let a = r[t.id];
        if (G(a, "No route found in manifest"), !a.lazy || typeof a.lazy != "object") return;
        let i = a.lazy[e6];
        if (!i) return;
        let o = Ky.get(a);
        o || (o = {}, Ky.set(a, o));
        let l = o[e6];
        if (l) return l;
        let s = (async () => {
          let u = yE(e6), d = a[e6] !== void 0 && e6 !== "hasErrorBoundary";
          if (u) Re(!u, "Route property " + e6 + " is not a supported lazy route property. This property will be ignored."), o[e6] = Promise.resolve();
          else if (d) Re(false, `Route "${a.id}" has a static property "${e6}" defined. The lazy property will be ignored.`);
          else {
            let f = await i();
            f != null && (Object.assign(a, { [e6]: f }), Object.assign(a, n(a)));
          }
          typeof a.lazy == "object" && (a.lazy[e6] = void 0, Object.values(a.lazy).every((f) => f === void 0) && (a.lazy = void 0));
        })();
        return o[e6] = s, s;
      };
      Xy = /* @__PURE__ */ new WeakMap();
      JE = ["about:", "blob:", "chrome:", "chrome-untrusted:", "content:", "data:", "devtools:", "file:", "filesystem:", "javascript:"];
      Tr = Ot.createContext(null);
      Tr.displayName = "DataRouter";
      Xr = Ot.createContext(null);
      Xr.displayName = "DataRouterState";
      Ml = Ot.createContext(false);
      to = Ot.createContext({ isTransitioning: false });
      to.displayName = "ViewTransition";
      ro = Ot.createContext(/* @__PURE__ */ new Map());
      ro.displayName = "Fetchers";
      Xi = Ot.createContext(null);
      Xi.displayName = "Await";
      t2 = (e6) => Ot.createElement(Xi.Provider, e6);
      mt = Ot.createContext(null);
      mt.displayName = "Navigation";
      la = Ot.createContext(null);
      la.displayName = "Location";
      It = Ot.createContext({ outlet: null, matches: [], isDataRoute: false });
      It.displayName = "Route";
      Pp = Ot.createContext(null);
      Pp.displayName = "RouteError";
      Kr = true;
      r2 = "REACT_ROUTER_ERROR";
      oR = "REDIRECT";
      lR = "ROUTE_ERROR_RESPONSE";
      i2 = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
      l2 = B.createContext(null);
      cR = B.createElement(uR, null);
      c2 = class extends B.Component {
        constructor(e6) {
          super(e6), this.state = { location: e6.location, revalidation: e6.revalidation, error: e6.error };
        }
        static getDerivedStateFromError(e6) {
          return { error: e6 };
        }
        static getDerivedStateFromProps(e6, t) {
          return t.location !== e6.location || t.revalidation !== "idle" && e6.revalidation === "idle" ? { error: e6.error, location: e6.location, revalidation: e6.revalidation } : { error: e6.error !== void 0 ? e6.error : t.error, location: t.location, revalidation: e6.revalidation || t.revalidation };
        }
        componentDidCatch(e6, t) {
          this.props.onError ? this.props.onError(e6, t) : console.error("React Router caught the following error during render", e6);
        }
        render() {
          let e6 = this.state.error;
          if (this.context && typeof e6 == "object" && e6 && "digest" in e6 && typeof e6.digest == "string") {
            let r = dc(e6.digest);
            r && (e6 = r);
          }
          let t = e6 !== void 0 ? B.createElement(It.Provider, { value: this.props.routeContext }, B.createElement(Pp.Provider, { value: e6, children: this.props.component })) : this.props.children;
          return this.context ? B.createElement(dR, { error: e6 }, t) : t;
        }
      };
      c2.contextType = Ml;
      ep = /* @__PURE__ */ new WeakMap();
      mR = 0;
      ow = {};
      sw = {};
      vR = "useOptimistic";
      uw = V[vR];
      yR = () => {
      };
      qa = ["HydrateFallback", "hydrateFallbackElement"];
      xR = class {
        constructor() {
          this.status = "pending", this.promise = new Promise((e6, t) => {
            this.resolve = (r) => {
              this.status === "pending" && (this.status = "resolved", e6(r));
            }, this.reject = (r) => {
              this.status === "pending" && (this.status = "rejected", t(r));
            };
          });
        }
      };
      bR = V.memo(y2);
      kR = class extends V.Component {
        constructor(e6) {
          super(e6), this.state = { error: null };
        }
        static getDerivedStateFromError(e6) {
          return { error: e6 };
        }
        componentDidCatch(e6, t) {
          this.props.onError ? this.props.onError(e6, t) : console.error("<Await> caught the following error during render", e6, t);
        }
        render() {
          let { children: e6, errorElement: t, resolve: r } = this.props, n = null, a = 0;
          if (!(r instanceof Promise)) a = 1, n = Promise.resolve(), Object.defineProperty(n, "_tracked", { get: () => true }), Object.defineProperty(n, "_data", { get: () => r });
          else if (this.state.error) {
            a = 2;
            let i = this.state.error;
            n = Promise.reject().catch(() => {
            }), Object.defineProperty(n, "_tracked", { get: () => true }), Object.defineProperty(n, "_error", { get: () => i });
          } else r._tracked ? (n = r, a = "_error" in n ? 2 : "_data" in n ? 1 : 0) : (a = 0, Object.defineProperty(r, "_tracked", { get: () => true }), n = r.then((i) => Object.defineProperty(r, "_data", { get: () => i }), (i) => {
            this.props.onError?.(i), Object.defineProperty(r, "_error", { get: () => i });
          }));
          if (a === 2 && !t) throw n._error;
          if (a === 2) return V.createElement(Xi.Provider, { value: n, children: t });
          if (a === 1) return V.createElement(Xi.Provider, { value: n, children: e6 });
          throw n;
        }
      };
      b2 = Zi;
      Gu = "get";
      Ku = "application/x-www-form-urlencoded";
      Bu = null;
      PR = /* @__PURE__ */ new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);
      L2 = -1;
      jp = -2;
      Hp = -3;
      Up = -4;
      ec = -5;
      Bp = -6;
      Vp = -7;
      M2 = "B";
      P2 = "D";
      Yi = "E";
      cp = "M";
      _2 = "N";
      qi = "P";
      A2 = "R";
      dp = "S";
      T2 = "Y";
      F2 = "U";
      fp = "Z";
      $2 = class {
        constructor() {
          this.promise = new Promise((e6, t) => {
            this.resolve = e6, this.reject = t;
          });
        }
      };
      TR = 1;
      rp = () => Date.now();
      FR = () => new Promise((e6) => setTimeout(e6, 0));
      zR = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
      Vu = typeof window < "u" ? window : typeof globalThis < "u" ? globalThis : void 0;
      UR = { "&": "\\u0026", ">": "\\u003e", "<": "\\u003c", "\u2028": "\\u2028", "\u2029": "\\u2029" };
      BR = /[&><\u2028\u2029]/g;
      Ar = /* @__PURE__ */ Symbol("SingleFetchRedirect");
      I2 = class extends Error {
      };
      xc = 202;
      Wp = /* @__PURE__ */ new Set([100, 101, 204, 205]);
      Qu = /* @__PURE__ */ new Set();
      oS = 1e3;
      tc = /* @__PURE__ */ new Set();
      Rc = 7680;
      ap = "react-router-manifest-version";
      xr = K.createContext(void 0);
      xr.displayName = "FrameworkContext";
      mw = "data-react-router-critical-css";
      rc = false;
      ao = class extends it.Component {
        constructor(e6) {
          super(e6), this.state = { error: e6.error || null, location: e6.location };
        }
        static getDerivedStateFromError(e6) {
          return { error: e6 };
        }
        static getDerivedStateFromProps(e6, t) {
          return t.location !== e6.location ? { error: e6.error || null, location: e6.location } : { error: e6.error || t.error, location: t.location };
        }
        render() {
          return this.state.error ? it.createElement(t4, { error: this.state.error, isOutsideRemixApp: true }) : this.props.children;
        }
      };
      gS = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
      try {
        gS && (window.__reactRouterVersion = "7.18.3");
      } catch {
      }
      t0.displayName = "unstable_HistoryRouter";
      io = H.forwardRef(function({ onClick: t, discover: r = "render", prefetch: n = "none", relative: a, reloadDocument: i, replace: o, mask: l, state: s, target: u, to: c, preventScrollReset: d, viewTransition: f, defaultShouldRevalidate: p, ...v }, y) {
        let { basename: g, navigator: m, useTransitions: h } = H.useContext(mt), w = typeof c == "string" && Sl.test(c), b = Lw(c, g);
        c = b.to;
        let k = _p(c, { relative: a }), L = Ke(), D = null;
        if (l) {
          let re = Dl(l, [], L.mask ? L.mask.pathname : "/", true);
          g !== "/" && (re.pathname = re.pathname === "/" ? g : nr([g, re.pathname])), D = m.createHref(re);
        }
        let [x, S, N] = cS(n, v), A = a0(c, { replace: o, mask: l, state: s, target: u, preventScrollReset: d, relative: a, viewTransition: f, defaultShouldRevalidate: p, useTransitions: h });
        function P(re) {
          t && t(re), re.defaultPrevented || A(re);
        }
        let _ = !(b.isExternal || i), I = H.createElement("a", { ...v, ...N, href: (_ ? D : void 0) || b.absoluteURL || k, onClick: _ ? P : t, ref: mS(y, S), target: u, "data-discover": !w && r === "render" ? "true" : void 0 });
        return x && !w ? H.createElement(H.Fragment, null, I, H.createElement(Lc, { page: k })) : I;
      });
      io.displayName = "Link";
      zl = H.forwardRef(function({ "aria-current": t = "page", caseSensitive: r = false, className: n = "", end: a = false, style: i, to: o, viewTransition: l, children: s, ...u }, c) {
        let d = Wa(o, { relative: u.relative }), f = Ke(), p = H.useContext(Xr), { navigator: v, basename: y } = H.useContext(mt), g = p != null && l0(d) && l === true, m = v.encodeLocation ? v.encodeLocation(d).pathname : d.pathname, h = f.pathname, w = p && p.navigation && p.navigation.location ? p.navigation.location.pathname : null;
        r || (h = h.toLowerCase(), w = w ? w.toLowerCase() : null, m = m.toLowerCase()), w && y && (w = Ze(w, y) || w);
        let b = m !== "/" && m.endsWith("/") ? m.length - 1 : m.length, k = h === m || !a && h.startsWith(m) && h.charAt(b) === "/", L = w != null && (w === m || !a && w.startsWith(m) && w.charAt(m.length) === "/"), D = { isActive: k, isPending: L, isTransitioning: g }, x = k ? t : void 0, S;
        typeof n == "function" ? S = n(D) : S = [n, k ? "active" : null, L ? "pending" : null, g ? "transitioning" : null].filter(Boolean).join(" ");
        let N = typeof i == "function" ? i(D) : i;
        return H.createElement(io, { ...u, "aria-current": x, className: S, ref: c, style: N, to: o, viewTransition: l }, typeof s == "function" ? s(D) : s);
      });
      zl.displayName = "NavLink";
      Mc = H.forwardRef(({ discover: e6 = "render", fetcherKey: t, navigate: r, reloadDocument: n, replace: a, state: i, method: o = Gu, action: l, onSubmit: s, relative: u, preventScrollReset: c, viewTransition: d, defaultShouldRevalidate: f, ...p }, v) => {
        let { useTransitions: y } = H.useContext(mt), g = _c(), m = i0(l, { relative: u }), h = o.toLowerCase() === "get" ? "get" : "post", w = typeof l == "string" && Sl.test(l);
        return H.createElement("form", { ref: v, method: h, action: m, onSubmit: n ? s : (k) => {
          if (s && s(k), k.defaultPrevented) return;
          k.preventDefault();
          let L = k.nativeEvent.submitter, D = L?.getAttribute("formmethod") || o, x = () => g(L || k.currentTarget, { fetcherKey: t, method: D, navigate: r, replace: a, state: i, relative: u, preventScrollReset: c, viewTransition: d, defaultShouldRevalidate: f });
          y && r !== false ? H.startTransition(() => x()) : x();
        }, ...p, "data-discover": !w && e6 === "render" ? "true" : void 0 });
      });
      Mc.displayName = "Form";
      r0.displayName = "ScrollRestoration";
      yS = 0;
      wS = () => `__${String(++yS)}__`;
      gp = "react-router-scroll-positions";
      qu = {};
      Fr = j(te(), 1);
      lo = j(te(), 1);
      zc = j(k4(), 1);
      Y4 = j(R4(), 1);
      oo = j(te(), 1);
      gt = j(te(), 1);
      w0 = new TextEncoder();
      _S = async (e6, t) => {
        let r = w0.encode(e6), n = await I4(t, ["sign"]), a = await crypto.subtle.sign("HMAC", n, r), i = btoa(String.fromCharCode(...new Uint8Array(a))).replace(/=+$/, "");
        return e6 + "." + i;
      };
      AS = async (e6, t) => {
        let r = e6.lastIndexOf("."), n = e6.slice(0, r), a = e6.slice(r + 1), i = w0.encode(n), o = await I4(t, ["verify"]);
        try {
          let l = TS(atob(a));
          return await crypto.subtle.verify("HMAC", o, l, i) ? n : false;
        } catch {
          return false;
        }
      };
      I4 = async (e6, t) => crypto.subtle.importKey("raw", w0.encode(e6), { name: "HMAC", hash: "SHA-256" }, false, t);
      Oc = (e6, t = {}) => {
        let { secrets: r = [], ...n } = { path: "/", sameSite: "lax", ...t };
        return jS(e6, n.expires), { get name() {
          return e6;
        }, get isSigned() {
          return r.length > 0;
        }, get expires() {
          return typeof n.maxAge < "u" ? new Date(Date.now() + n.maxAge * 1e3) : n.expires;
        }, async parse(a, i) {
          if (!a) return null;
          let o = (0, zc.parse)(a, { ...n, ...i });
          if (e6 in o) {
            let l = o[e6];
            return typeof l == "string" && l !== "" ? await $S(l, r) : "";
          } else return null;
        }, async serialize(a, i) {
          return (0, zc.serialize)(e6, a === "" ? "" : await FS(a, r), { ...n, ...i });
        } };
      };
      Ic = (e6) => e6 != null && typeof e6.name == "string" && typeof e6.isSigned == "boolean" && typeof e6.parse == "function" && typeof e6.serialize == "function";
      x0 = ((e6) => (e6.Development = "development", e6.Production = "production", e6.Test = "test", e6))(x0 || {});
      U4 = "__reactRouterDevServerHooks";
      G4 = /* @__PURE__ */ new Set([...Wp, 304]);
      K4 = (e6, t) => {
        let r, n, a, i, o;
        return async function(s, u) {
          if (r = typeof e6 == "function" ? await e6() : e6, typeof e6 == "function") {
            let c = M4(r, t);
            n = c.serverMode, a = c.staticHandler, i = c.errorHandler, o = c.requestHandler;
          } else if (!n || !a || !i || !o) {
            let c = M4(r, t);
            n = c.serverMode, a = c.staticHandler, i = c.errorHandler, o = c.requestHandler;
          }
          return o(s, u);
        };
      };
      jc = (e6 = {}, t = "") => {
        let r = new Map(Object.entries(e6));
        return { get id() {
          return t;
        }, get data() {
          return Object.fromEntries(r);
        }, has(n) {
          return r.has(n) || r.has(m0(n));
        }, get(n) {
          if (r.has(n)) return r.get(n);
          let a = m0(n);
          if (r.has(a)) {
            let i = r.get(a);
            return r.delete(a), i;
          }
        }, set(n, a) {
          r.set(n, a);
        }, flash(n, a) {
          r.set(m0(n), a);
        }, unset(n) {
          r.delete(n);
        } };
      };
      X4 = (e6) => e6 != null && typeof e6.id == "string" && typeof e6.data < "u" && typeof e6.has == "function" && typeof e6.get == "function" && typeof e6.set == "function" && typeof e6.flash == "function" && typeof e6.unset == "function";
      y0 = new TextEncoder();
      P4 = "</body></html>";
      tx = class extends gt.default.Component {
        constructor(e6) {
          super(e6), this.state = { error: null, location: e6.location };
        }
        static getDerivedStateFromError(e6) {
          return { error: e6 };
        }
        static getDerivedStateFromProps(e6, t) {
          return t.location !== e6.location ? { error: null, location: e6.location } : { error: t.error, location: t.location };
        }
        render() {
          return this.state.error ? gt.default.createElement(rx, { error: this.state.error, renderAppShell: true }) : this.props.children;
        }
      };
      s8 = () => null;
      T4 = "/__manifest";
      u8 = "use";
      F4 = oo[u8];
      lx = j(te(), 1);
      sx = j(ml(), 1);
      st = j(te(), 1);
      so = j(te(), 1);
      m8 = j(ml(), 1);
      X = null;
      Vl = null;
      uL = ic();
      b3 = {};
      Jm(b3, { BarChart: () => U5, Bullets: () => P5, Button: () => M0, ButtonLink: () => y5, Callout: () => $5, Caption: () => T5, ChoiceRow: () => r9, CloseButton: () => vd, Closing: () => I5, CompareColumns: () => d9, CopyButton: () => ZD, DataTable: () => j5, DotChart: () => b9, Drawer: () => W5, DsButton: () => _0, DsIconButton: () => A0, Facts: () => xd, Figure: () => A5, FileButton: () => Pn, FileCard: () => s9, FileGround: () => l9, FileRouter: () => _N, Group: () => R5, Header: () => E5, Heading: () => L5, ImageFrame: () => y3, KeySentence: () => _5, LineChart: () => g9, Link: () => io, List: () => dN, LiveRegion: () => J5, NavLink: () => zl, NumberedList: () => z5, Paragraph: () => M5, PhotoCard: () => V5, PhotoCards: () => B5, PhotoViewer: () => ss, Photos: () => Nm, ProductCard: () => bN, ProductCarousel: () => RN, ProductDetail: () => lN, ProductGrid: () => EN, ProductImage: () => CN, ProductModal: () => sN, ProductTable: () => NN, ProductTile: () => Om, RangeChart: () => w9, RecommendationCard: () => MN, RecommendationGrid: () => LN, Reveal: () => J9, Route: () => $l, Routes: () => mc, Row: () => D5, Rows: () => C5, Rule: () => F5, Slider: () => a9, Sparklines: () => y9, StackedBar: () => x9, StripArrows: () => x5, Table: () => O5, Text: () => N5, TextField: () => n9, TextLink: () => Dm, Wordmark: () => v3, liveListEdits: () => X5, liveTarget: () => ld, productBadge: () => n3, stripTakeoverEvents: () => rs, useFileContext: () => sm, useLiveDetail: () => Z9, useLiveItem: () => q9, useLiveItems: () => K5, useLiveValue: () => Y9, useLocalState: () => MC, useLocation: () => Ke, useNavigate: () => Rn, useWakeAgent: () => Rb });
      Im = j(te(), 1);
      Je = j(te(), 1);
      xL = j(te(), 1);
      D0 = j(be(), 1);
      Sx = j(te(), 1);
      Cx = j(be(), 1);
      P0 = j(te(), 1);
      Gl = j(be(), 1);
      g8 = (e6) => {
        let t = y8(e6), { conflictingClassGroups: r, conflictingClassGroupModifiers: n } = e6;
        return { getClassGroupId: (a) => {
          let i = a.split("-");
          return i[0] === "" && i.length !== 1 && i.shift(), xx(i, t) || v8(a);
        }, getConflictingClassGroupIds: (a, i) => {
          let o = r[a] || [];
          return i && n[a] ? [...o, ...n[a]] : o;
        } };
      };
      xx = (e6, t) => {
        if (e6.length === 0) return t.classGroupId;
        let r = e6[0], n = t.nextPart.get(r), a = n ? xx(e6.slice(1), n) : void 0;
        if (a) return a;
        if (t.validators.length === 0) return;
        let i = e6.join("-");
        return t.validators.find(({ validator: o }) => o(i))?.classGroupId;
      };
      dx = /^\[(.+)\]$/;
      v8 = (e6) => {
        if (dx.test(e6)) {
          let t = dx.exec(e6)[1], r = t?.substring(0, t.indexOf(":"));
          if (r) return "arbitrary.." + r;
        }
      };
      y8 = (e6) => {
        let { theme: t, prefix: r } = e6, n = { nextPart: /* @__PURE__ */ new Map(), validators: [] };
        return x8(Object.entries(e6.classGroups), r).forEach(([a, i]) => {
          C0(i, n, a, t);
        }), n;
      };
      C0 = (e6, t, r, n) => {
        e6.forEach((a) => {
          if (typeof a == "string") {
            let i = a === "" ? t : fx(t, a);
            i.classGroupId = r;
            return;
          }
          if (typeof a == "function") {
            if (w8(a)) {
              C0(a(n), t, r, n);
              return;
            }
            t.validators.push({ validator: a, classGroupId: r });
            return;
          }
          Object.entries(a).forEach(([i, o]) => {
            C0(o, fx(t, i), r, n);
          });
        });
      };
      fx = (e6, t) => {
        let r = e6;
        return t.split("-").forEach((n) => {
          r.nextPart.has(n) || r.nextPart.set(n, { nextPart: /* @__PURE__ */ new Map(), validators: [] }), r = r.nextPart.get(n);
        }), r;
      };
      w8 = (e6) => e6.isThemeGetter;
      x8 = (e6, t) => t ? e6.map(([r, n]) => {
        let a = n.map((i) => typeof i == "string" ? t + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map(([o, l]) => [t + o, l])) : i);
        return [r, a];
      }) : e6;
      b8 = (e6) => {
        if (e6 < 1) return { get: () => {
        }, set: () => {
        } };
        let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), a = (i, o) => {
          r.set(i, o), t++, t > e6 && (t = 0, n = r, r = /* @__PURE__ */ new Map());
        };
        return { get(i) {
          let o = r.get(i);
          if (o !== void 0) return o;
          if ((o = n.get(i)) !== void 0) return a(i, o), o;
        }, set(i, o) {
          r.has(i) ? r.set(i, o) : a(i, o);
        } };
      };
      k8 = (e6) => {
        let { separator: t, experimentalParseClassName: r } = e6, n = t.length === 1, a = t[0], i = t.length, o = (l) => {
          let s = [], u = 0, c = 0, d;
          for (let g = 0; g < l.length; g++) {
            let m = l[g];
            if (u === 0) {
              if (m === a && (n || l.slice(g, g + i) === t)) {
                s.push(l.slice(c, g)), c = g + i;
                continue;
              }
              if (m === "/") {
                d = g;
                continue;
              }
            }
            m === "[" ? u++ : m === "]" && u--;
          }
          let f = s.length === 0 ? l : l.substring(c), p = f.startsWith("!"), v = p ? f.substring(1) : f, y = d && d > c ? d - c : void 0;
          return { modifiers: s, hasImportantModifier: p, baseClassName: v, maybePostfixModifierPosition: y };
        };
        return r ? (l) => r({ className: l, parseClassName: o }) : o;
      };
      E8 = (e6) => {
        if (e6.length <= 1) return e6;
        let t = [], r = [];
        return e6.forEach((n) => {
          n[0] === "[" ? (t.push(...r.sort(), n), r = []) : r.push(n);
        }), t.push(...r.sort()), t;
      };
      R8 = (e6) => ({ cache: b8(e6.cacheSize), parseClassName: k8(e6), ...g8(e6) });
      S8 = /\s+/;
      C8 = (e6, t) => {
        let { parseClassName: r, getClassGroupId: n, getConflictingClassGroupIds: a } = t, i = [], o = e6.trim().split(S8), l = "";
        for (let s = o.length - 1; s >= 0; s -= 1) {
          let u = o[s], { modifiers: c, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: p } = r(u), v = !!p, y = n(v ? f.substring(0, p) : f);
          if (!y) {
            if (!v) {
              l = u + (l.length > 0 ? " " + l : l);
              continue;
            }
            if (y = n(f), !y) {
              l = u + (l.length > 0 ? " " + l : l);
              continue;
            }
            v = false;
          }
          let g = E8(c).join(":"), m = d ? g + "!" : g, h = m + y;
          if (i.includes(h)) continue;
          i.push(h);
          let w = a(y, v);
          for (let b = 0; b < w.length; ++b) {
            let k = w[b];
            i.push(m + k);
          }
          l = u + (l.length > 0 ? " " + l : l);
        }
        return l;
      };
      bx = (e6) => {
        if (typeof e6 == "string") return e6;
        let t, r = "";
        for (let n = 0; n < e6.length; n++) e6[n] && (t = bx(e6[n])) && (r && (r += " "), r += t);
        return r;
      };
      Pe = (e6) => {
        let t = (r) => r[e6] || [];
        return t.isThemeGetter = true, t;
      };
      kx = /^\[(?:([a-z-]+):)?(.+)\]$/i;
      N8 = /^\d+\/\d+$/;
      L8 = /* @__PURE__ */ new Set(["px", "full", "screen"]);
      M8 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
      P8 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/;
      _8 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/;
      A8 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
      T8 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
      Dn = (e6) => uo(e6) || L8.has(e6) || N8.test(e6);
      ca = (e6) => co(e6, "length", U8);
      uo = (e6) => !!e6 && !Number.isNaN(Number(e6));
      S0 = (e6) => co(e6, "number", uo);
      Wl = (e6) => !!e6 && Number.isInteger(Number(e6));
      F8 = (e6) => e6.endsWith("%") && uo(e6.slice(0, -1));
      ue = (e6) => kx.test(e6);
      da = (e6) => M8.test(e6);
      $8 = /* @__PURE__ */ new Set(["length", "size", "percentage"]);
      z8 = (e6) => co(e6, $8, Ex);
      O8 = (e6) => co(e6, "position", Ex);
      I8 = /* @__PURE__ */ new Set(["image", "url"]);
      j8 = (e6) => co(e6, I8, V8);
      H8 = (e6) => co(e6, "", B8);
      Yl = () => true;
      co = (e6, t, r) => {
        let n = kx.exec(e6);
        return n ? n[1] ? typeof t == "string" ? n[1] === t : t.has(n[1]) : r(n[2]) : false;
      };
      U8 = (e6) => P8.test(e6) && !_8.test(e6);
      Ex = () => false;
      B8 = (e6) => A8.test(e6);
      V8 = (e6) => T8.test(e6);
      px = () => {
        let e6 = Pe("colors"), t = Pe("spacing"), r = Pe("blur"), n = Pe("brightness"), a = Pe("borderColor"), i = Pe("borderRadius"), o = Pe("borderSpacing"), l = Pe("borderWidth"), s = Pe("contrast"), u = Pe("grayscale"), c = Pe("hueRotate"), d = Pe("invert"), f = Pe("gap"), p = Pe("gradientColorStops"), v = Pe("gradientColorStopPositions"), y = Pe("inset"), g = Pe("margin"), m = Pe("opacity"), h = Pe("padding"), w = Pe("saturate"), b = Pe("scale"), k = Pe("sepia"), L = Pe("skew"), D = Pe("space"), x = Pe("translate"), S = () => ["auto", "contain", "none"], N = () => ["auto", "hidden", "clip", "visible", "scroll"], A = () => ["auto", ue, t], P = () => [ue, t], _ = () => ["", Dn, ca], I = () => ["auto", uo, ue], re = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], Q = () => ["solid", "dashed", "dotted", "double", "none"], oe = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], _e = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], le = () => ["", "0", ue], Ye = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], Ae = () => [uo, ue];
        return { cacheSize: 500, separator: ":", theme: { colors: [Yl], spacing: [Dn, ca], blur: ["none", "", da, ue], brightness: Ae(), borderColor: [e6], borderRadius: ["none", "", "full", da, ue], borderSpacing: P(), borderWidth: _(), contrast: Ae(), grayscale: le(), hueRotate: Ae(), invert: le(), gap: P(), gradientColorStops: [e6], gradientColorStopPositions: [F8, ca], inset: A(), margin: A(), opacity: Ae(), padding: P(), saturate: Ae(), scale: Ae(), sepia: le(), skew: Ae(), space: P(), translate: P() }, classGroups: { aspect: [{ aspect: ["auto", "square", "video", ue] }], container: ["container"], columns: [{ columns: [da] }], "break-after": [{ "break-after": Ye() }], "break-before": [{ "break-before": Ye() }], "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }], "box-decoration": [{ "box-decoration": ["slice", "clone"] }], box: [{ box: ["border", "content"] }], display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"], float: [{ float: ["right", "left", "none", "start", "end"] }], clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }], isolation: ["isolate", "isolation-auto"], "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }], "object-position": [{ object: [...re(), ue] }], overflow: [{ overflow: N() }], "overflow-x": [{ "overflow-x": N() }], "overflow-y": [{ "overflow-y": N() }], overscroll: [{ overscroll: S() }], "overscroll-x": [{ "overscroll-x": S() }], "overscroll-y": [{ "overscroll-y": S() }], position: ["static", "fixed", "absolute", "relative", "sticky"], inset: [{ inset: [y] }], "inset-x": [{ "inset-x": [y] }], "inset-y": [{ "inset-y": [y] }], start: [{ start: [y] }], end: [{ end: [y] }], top: [{ top: [y] }], right: [{ right: [y] }], bottom: [{ bottom: [y] }], left: [{ left: [y] }], visibility: ["visible", "invisible", "collapse"], z: [{ z: ["auto", Wl, ue] }], basis: [{ basis: A() }], "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }], "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }], flex: [{ flex: ["1", "auto", "initial", "none", ue] }], grow: [{ grow: le() }], shrink: [{ shrink: le() }], order: [{ order: ["first", "last", "none", Wl, ue] }], "grid-cols": [{ "grid-cols": [Yl] }], "col-start-end": [{ col: ["auto", { span: ["full", Wl, ue] }, ue] }], "col-start": [{ "col-start": I() }], "col-end": [{ "col-end": I() }], "grid-rows": [{ "grid-rows": [Yl] }], "row-start-end": [{ row: ["auto", { span: [Wl, ue] }, ue] }], "row-start": [{ "row-start": I() }], "row-end": [{ "row-end": I() }], "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }], "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", ue] }], "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", ue] }], gap: [{ gap: [f] }], "gap-x": [{ "gap-x": [f] }], "gap-y": [{ "gap-y": [f] }], "justify-content": [{ justify: ["normal", ..._e()] }], "justify-items": [{ "justify-items": ["start", "end", "center", "stretch"] }], "justify-self": [{ "justify-self": ["auto", "start", "end", "center", "stretch"] }], "align-content": [{ content: ["normal", ..._e(), "baseline"] }], "align-items": [{ items: ["start", "end", "center", "baseline", "stretch"] }], "align-self": [{ self: ["auto", "start", "end", "center", "stretch", "baseline"] }], "place-content": [{ "place-content": [..._e(), "baseline"] }], "place-items": [{ "place-items": ["start", "end", "center", "baseline", "stretch"] }], "place-self": [{ "place-self": ["auto", "start", "end", "center", "stretch"] }], p: [{ p: [h] }], px: [{ px: [h] }], py: [{ py: [h] }], ps: [{ ps: [h] }], pe: [{ pe: [h] }], pt: [{ pt: [h] }], pr: [{ pr: [h] }], pb: [{ pb: [h] }], pl: [{ pl: [h] }], m: [{ m: [g] }], mx: [{ mx: [g] }], my: [{ my: [g] }], ms: [{ ms: [g] }], me: [{ me: [g] }], mt: [{ mt: [g] }], mr: [{ mr: [g] }], mb: [{ mb: [g] }], ml: [{ ml: [g] }], "space-x": [{ "space-x": [D] }], "space-x-reverse": ["space-x-reverse"], "space-y": [{ "space-y": [D] }], "space-y-reverse": ["space-y-reverse"], w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", ue, t] }], "min-w": [{ "min-w": [ue, t, "min", "max", "fit"] }], "max-w": [{ "max-w": [ue, t, "none", "full", "min", "max", "fit", "prose", { screen: [da] }, da] }], h: [{ h: [ue, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }], "min-h": [{ "min-h": [ue, t, "min", "max", "fit", "svh", "lvh", "dvh"] }], "max-h": [{ "max-h": [ue, t, "min", "max", "fit", "svh", "lvh", "dvh"] }], size: [{ size: [ue, t, "auto", "min", "max", "fit"] }], "font-size": [{ text: ["base", da, ca] }], "font-smoothing": ["antialiased", "subpixel-antialiased"], "font-style": ["italic", "not-italic"], "font-weight": [{ font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", S0] }], "font-family": [{ font: [Yl] }], "fvn-normal": ["normal-nums"], "fvn-ordinal": ["ordinal"], "fvn-slashed-zero": ["slashed-zero"], "fvn-figure": ["lining-nums", "oldstyle-nums"], "fvn-spacing": ["proportional-nums", "tabular-nums"], "fvn-fraction": ["diagonal-fractions", "stacked-fractions"], tracking: [{ tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", ue] }], "line-clamp": [{ "line-clamp": ["none", uo, S0] }], leading: [{ leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Dn, ue] }], "list-image": [{ "list-image": ["none", ue] }], "list-style-type": [{ list: ["none", "disc", "decimal", ue] }], "list-style-position": [{ list: ["inside", "outside"] }], "placeholder-color": [{ placeholder: [e6] }], "placeholder-opacity": [{ "placeholder-opacity": [m] }], "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }], "text-color": [{ text: [e6] }], "text-opacity": [{ "text-opacity": [m] }], "text-decoration": ["underline", "overline", "line-through", "no-underline"], "text-decoration-style": [{ decoration: [...Q(), "wavy"] }], "text-decoration-thickness": [{ decoration: ["auto", "from-font", Dn, ca] }], "underline-offset": [{ "underline-offset": ["auto", Dn, ue] }], "text-decoration-color": [{ decoration: [e6] }], "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"], "text-overflow": ["truncate", "text-ellipsis", "text-clip"], "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }], indent: [{ indent: P() }], "vertical-align": [{ align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", ue] }], whitespace: [{ whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] }], break: [{ break: ["normal", "words", "all", "keep"] }], hyphens: [{ hyphens: ["none", "manual", "auto"] }], content: [{ content: ["none", ue] }], "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }], "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }], "bg-opacity": [{ "bg-opacity": [m] }], "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }], "bg-position": [{ bg: [...re(), O8] }], "bg-repeat": [{ bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] }], "bg-size": [{ bg: ["auto", "cover", "contain", z8] }], "bg-image": [{ bg: ["none", { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, j8] }], "bg-color": [{ bg: [e6] }], "gradient-from-pos": [{ from: [v] }], "gradient-via-pos": [{ via: [v] }], "gradient-to-pos": [{ to: [v] }], "gradient-from": [{ from: [p] }], "gradient-via": [{ via: [p] }], "gradient-to": [{ to: [p] }], rounded: [{ rounded: [i] }], "rounded-s": [{ "rounded-s": [i] }], "rounded-e": [{ "rounded-e": [i] }], "rounded-t": [{ "rounded-t": [i] }], "rounded-r": [{ "rounded-r": [i] }], "rounded-b": [{ "rounded-b": [i] }], "rounded-l": [{ "rounded-l": [i] }], "rounded-ss": [{ "rounded-ss": [i] }], "rounded-se": [{ "rounded-se": [i] }], "rounded-ee": [{ "rounded-ee": [i] }], "rounded-es": [{ "rounded-es": [i] }], "rounded-tl": [{ "rounded-tl": [i] }], "rounded-tr": [{ "rounded-tr": [i] }], "rounded-br": [{ "rounded-br": [i] }], "rounded-bl": [{ "rounded-bl": [i] }], "border-w": [{ border: [l] }], "border-w-x": [{ "border-x": [l] }], "border-w-y": [{ "border-y": [l] }], "border-w-s": [{ "border-s": [l] }], "border-w-e": [{ "border-e": [l] }], "border-w-t": [{ "border-t": [l] }], "border-w-r": [{ "border-r": [l] }], "border-w-b": [{ "border-b": [l] }], "border-w-l": [{ "border-l": [l] }], "border-opacity": [{ "border-opacity": [m] }], "border-style": [{ border: [...Q(), "hidden"] }], "divide-x": [{ "divide-x": [l] }], "divide-x-reverse": ["divide-x-reverse"], "divide-y": [{ "divide-y": [l] }], "divide-y-reverse": ["divide-y-reverse"], "divide-opacity": [{ "divide-opacity": [m] }], "divide-style": [{ divide: Q() }], "border-color": [{ border: [a] }], "border-color-x": [{ "border-x": [a] }], "border-color-y": [{ "border-y": [a] }], "border-color-s": [{ "border-s": [a] }], "border-color-e": [{ "border-e": [a] }], "border-color-t": [{ "border-t": [a] }], "border-color-r": [{ "border-r": [a] }], "border-color-b": [{ "border-b": [a] }], "border-color-l": [{ "border-l": [a] }], "divide-color": [{ divide: [a] }], "outline-style": [{ outline: ["", ...Q()] }], "outline-offset": [{ "outline-offset": [Dn, ue] }], "outline-w": [{ outline: [Dn, ca] }], "outline-color": [{ outline: [e6] }], "ring-w": [{ ring: _() }], "ring-w-inset": ["ring-inset"], "ring-color": [{ ring: [e6] }], "ring-opacity": [{ "ring-opacity": [m] }], "ring-offset-w": [{ "ring-offset": [Dn, ca] }], "ring-offset-color": [{ "ring-offset": [e6] }], shadow: [{ shadow: ["", "inner", "none", da, H8] }], "shadow-color": [{ shadow: [Yl] }], opacity: [{ opacity: [m] }], "mix-blend": [{ "mix-blend": [...oe(), "plus-lighter", "plus-darker"] }], "bg-blend": [{ "bg-blend": oe() }], filter: [{ filter: ["", "none"] }], blur: [{ blur: [r] }], brightness: [{ brightness: [n] }], contrast: [{ contrast: [s] }], "drop-shadow": [{ "drop-shadow": ["", "none", da, ue] }], grayscale: [{ grayscale: [u] }], "hue-rotate": [{ "hue-rotate": [c] }], invert: [{ invert: [d] }], saturate: [{ saturate: [w] }], sepia: [{ sepia: [k] }], "backdrop-filter": [{ "backdrop-filter": ["", "none"] }], "backdrop-blur": [{ "backdrop-blur": [r] }], "backdrop-brightness": [{ "backdrop-brightness": [n] }], "backdrop-contrast": [{ "backdrop-contrast": [s] }], "backdrop-grayscale": [{ "backdrop-grayscale": [u] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [c] }], "backdrop-invert": [{ "backdrop-invert": [d] }], "backdrop-opacity": [{ "backdrop-opacity": [m] }], "backdrop-saturate": [{ "backdrop-saturate": [w] }], "backdrop-sepia": [{ "backdrop-sepia": [k] }], "border-collapse": [{ border: ["collapse", "separate"] }], "border-spacing": [{ "border-spacing": [o] }], "border-spacing-x": [{ "border-spacing-x": [o] }], "border-spacing-y": [{ "border-spacing-y": [o] }], "table-layout": [{ table: ["auto", "fixed"] }], caption: [{ caption: ["top", "bottom"] }], transition: [{ transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", ue] }], duration: [{ duration: Ae() }], ease: [{ ease: ["linear", "in", "out", "in-out", ue] }], delay: [{ delay: Ae() }], animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", ue] }], transform: [{ transform: ["", "gpu", "none"] }], scale: [{ scale: [b] }], "scale-x": [{ "scale-x": [b] }], "scale-y": [{ "scale-y": [b] }], rotate: [{ rotate: [Wl, ue] }], "translate-x": [{ "translate-x": [x] }], "translate-y": [{ "translate-y": [x] }], "skew-x": [{ "skew-x": [L] }], "skew-y": [{ "skew-y": [L] }], "transform-origin": [{ origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", ue] }], accent: [{ accent: ["auto", e6] }], appearance: [{ appearance: ["none", "auto"] }], cursor: [{ cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", ue] }], "caret-color": [{ caret: [e6] }], "pointer-events": [{ "pointer-events": ["none", "auto"] }], resize: [{ resize: ["none", "y", "x", ""] }], "scroll-behavior": [{ scroll: ["auto", "smooth"] }], "scroll-m": [{ "scroll-m": P() }], "scroll-mx": [{ "scroll-mx": P() }], "scroll-my": [{ "scroll-my": P() }], "scroll-ms": [{ "scroll-ms": P() }], "scroll-me": [{ "scroll-me": P() }], "scroll-mt": [{ "scroll-mt": P() }], "scroll-mr": [{ "scroll-mr": P() }], "scroll-mb": [{ "scroll-mb": P() }], "scroll-ml": [{ "scroll-ml": P() }], "scroll-p": [{ "scroll-p": P() }], "scroll-px": [{ "scroll-px": P() }], "scroll-py": [{ "scroll-py": P() }], "scroll-ps": [{ "scroll-ps": P() }], "scroll-pe": [{ "scroll-pe": P() }], "scroll-pt": [{ "scroll-pt": P() }], "scroll-pr": [{ "scroll-pr": P() }], "scroll-pb": [{ "scroll-pb": P() }], "scroll-pl": [{ "scroll-pl": P() }], "snap-align": [{ snap: ["start", "end", "center", "align-none"] }], "snap-stop": [{ snap: ["normal", "always"] }], "snap-type": [{ snap: ["none", "x", "y", "both"] }], "snap-strictness": [{ snap: ["mandatory", "proximity"] }], touch: [{ touch: ["auto", "none", "manipulation"] }], "touch-x": [{ "touch-pan": ["x", "left", "right"] }], "touch-y": [{ "touch-pan": ["y", "up", "down"] }], "touch-pz": ["touch-pinch-zoom"], select: [{ select: ["none", "text", "all", "auto"] }], "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", ue] }], fill: [{ fill: [e6, "none"] }], "stroke-w": [{ stroke: [Dn, ca, S0] }], stroke: [{ stroke: [e6, "none"] }], sr: ["sr-only", "not-sr-only"], "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }] }, conflictingClassGroups: { overflow: ["overflow-x", "overflow-y"], overscroll: ["overscroll-x", "overscroll-y"], inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"], "inset-x": ["right", "left"], "inset-y": ["top", "bottom"], flex: ["basis", "grow", "shrink"], gap: ["gap-x", "gap-y"], p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"], px: ["pr", "pl"], py: ["pt", "pb"], m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"], mx: ["mr", "ml"], my: ["mt", "mb"], size: ["w", "h"], "font-size": ["leading"], "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"], "fvn-ordinal": ["fvn-normal"], "fvn-slashed-zero": ["fvn-normal"], "fvn-figure": ["fvn-normal"], "fvn-spacing": ["fvn-normal"], "fvn-fraction": ["fvn-normal"], "line-clamp": ["display", "overflow"], rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"], "rounded-s": ["rounded-ss", "rounded-es"], "rounded-e": ["rounded-se", "rounded-ee"], "rounded-t": ["rounded-tl", "rounded-tr"], "rounded-r": ["rounded-tr", "rounded-br"], "rounded-b": ["rounded-br", "rounded-bl"], "rounded-l": ["rounded-tl", "rounded-bl"], "border-spacing": ["border-spacing-x", "border-spacing-y"], "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"], "border-w-x": ["border-w-r", "border-w-l"], "border-w-y": ["border-w-t", "border-w-b"], "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"], "border-color-x": ["border-color-r", "border-color-l"], "border-color-y": ["border-color-t", "border-color-b"], "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"], "scroll-mx": ["scroll-mr", "scroll-ml"], "scroll-my": ["scroll-mt", "scroll-mb"], "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"], "scroll-px": ["scroll-pr", "scroll-pl"], "scroll-py": ["scroll-pt", "scroll-pb"], touch: ["touch-x", "touch-y", "touch-pz"], "touch-x": ["touch"], "touch-y": ["touch"], "touch-pz": ["touch"] }, conflictingClassGroupModifiers: { "font-size": ["leading"] } };
      };
      W8 = (e6, { cacheSize: t, prefix: r, separator: n, experimentalParseClassName: a, extend: i = {}, override: o = {} }) => {
        ql(e6, "cacheSize", t), ql(e6, "prefix", r), ql(e6, "separator", n), ql(e6, "experimentalParseClassName", a);
        for (let l in o) Y8(e6[l], o[l]);
        for (let l in i) q8(e6[l], i[l]);
        return e6;
      };
      ql = (e6, t, r) => {
        r !== void 0 && (e6[t] = r);
      };
      Y8 = (e6, t) => {
        if (t) for (let r in t) ql(e6, r, t[r]);
      };
      q8 = (e6, t) => {
        if (t) for (let r in t) {
          let n = t[r];
          n !== void 0 && (e6[r] = (e6[r] || []).concat(n));
        }
      };
      G8 = (e6, ...t) => typeof e6 == "function" ? hx(px, e6, ...t) : hx(() => W8(px(), e6), ...t);
      K8 = { size4xl: "2.1125rem", size3xl: "1.75625rem", size2xl: "1.40625rem", sizeXl: "1.175rem", sizeLg: "1.0625rem", sizeBody: "0.875rem", sizeSm: "0.75rem", sizeXs: "0.6875rem", sizeMono: "0.875rem" };
      X8 = { leading4xl: "2.625rem", leading3xl: "2.5rem", leading2xl: "2.25rem", leadingXl: "2rem", leadingLg: "1.75rem", leadingBody: "1.5rem", leadingSm: "1.125rem", leadingXs: "1rem", leadingMono: "1.5rem" };
      Q8 = G8({ extend: { classGroups: { "font-size": [{ text: Object.keys(K8) }], leading: [{ leading: Object.keys(X8) }] } } });
      J8 = /* @__PURE__ */ Symbol.for("react.lazy");
      Uc = Je[" use ".trim().toString()];
      L0 = tC("Slot");
      nC = /* @__PURE__ */ Symbol("radix.slottable");
      gx = (e6) => typeof e6 == "boolean" ? `${e6}` : e6 === 0 ? "0" : e6;
      vx = wx;
      lC = (e6, t) => (r) => {
        var n;
        if (t?.variants == null) return vx(e6, r?.class, r?.className);
        let { variants: a, defaultVariants: i } = t, o = Object.keys(a).map((u) => {
          let c = r?.[u], d = i?.[u];
          if (c === null) return null;
          let f = gx(c) || gx(d);
          return a[u][f];
        }), l = r && Object.entries(r).reduce((u, c) => {
          let [d, f] = c;
          return f === void 0 || (u[d] = f), u;
        }, {}), s = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((u, c) => {
          let { class: d, className: f, ...p } = c;
          return Object.entries(p).every((v) => {
            let [y, g] = v;
            return Array.isArray(g) ? g.includes({ ...i, ...l }[y]) : { ...i, ...l }[y] === g;
          }) ? [...u, d, f] : u;
        }, []);
        return vx(e6, o, s, r?.class, r?.className);
      };
      sC = lC("inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", { variants: { variant: { default: "border border-border bg-card text-card-foreground shadow-sm hover:bg-muted", primary: "bg-foreground text-background hover:bg-foreground/90", destructive: "bg-red-600 text-white hover:bg-red-700", outline: "border border-border bg-transparent text-textSecondary hover:bg-muted hover:text-textPrimary", secondary: "bg-secondary text-textPrimary hover:bg-secondary/80", ghost: "text-textSecondary hover:bg-muted hover:text-textPrimary", link: "text-textSecondary underline-offset-4 hover:underline hover:text-textPrimary", danger: "bg-destructive/10 text-destructive hover:bg-destructive/20", destructiveOutline: "border border-destructive/40 bg-card text-destructive shadow-sm hover:bg-destructive/5" }, size: { default: "h-10 px-4 py-2 rounded-full", sm: "h-8 px-3 text-xs rounded-full", lg: "h-11 px-6 rounded-full", icon: "h-9 w-9 rounded-lg", control: "h-8 px-4 rounded font-normal", controlIcon: "h-8 w-8 rounded" } }, defaultVariants: { variant: "default", size: "default" } });
      M0 = (0, Sx.forwardRef)(({ className: e6, variant: t, size: r, asChild: n = false, ...a }, i) => (0, Cx.jsx)(n ? L0 : "button", { className: N0(sC({ variant: t, size: r, className: e6 })), ref: i, ...a }));
      M0.displayName = "Button";
      uC = { primary: "border-ds-foreground1 bg-ds-foreground1 text-ds-onPrimary", secondary: "border-transparent bg-ds-background1 text-ds-foreground1 shadow-[0_0_0_1px_var(--ds-hairline)] disabled:bg-ds-background2 disabled:shadow-[0_0_0_1px_var(--ds-hairline)]", ghost: "border-transparent bg-transparent font-semibold text-ds-foreground1 underline [text-underline-position:from-font] disabled:bg-transparent disabled:font-medium", destructive: "border-transparent bg-ds-dangerWash text-ds-danger", success: "border-transparent bg-ds-successWash text-ds-success" };
      _0 = (0, P0.forwardRef)(({ variant: e6, fullWidth: t, large: r, className: n, asChild: a = false, iconBefore: i, iconAfter: o, type: l = "button", children: s, ...u }, c) => {
        let d = cC({ variant: e6, fullWidth: t, large: r, className: n });
        return a ? (0, Gl.jsx)(L0, { ref: c, className: d, ...u, children: s }) : (0, Gl.jsxs)("button", { ref: c, type: l, className: d, ...u, children: [i, s, o] });
      });
      _0.displayName = "DsButton";
      A0 = (0, P0.forwardRef)(({ label: e6, className: t, asChild: r = false, type: n = "button", ...a }, i) => (0, Gl.jsx)(r ? L0 : "button", { ref: i, type: r ? void 0 : n, "aria-label": e6, title: e6, className: N0("inline-flex h-8 w-8 flex-none cursor-pointer items-center justify-center rounded-[var(--ds-radius-compact)] border-0 bg-transparent p-2 leading-none text-ds-ink transition-[background-color,color,transform] [transition-duration:120ms] [[data-app-motion]_&]:motion-safe:enabled:active:scale-[0.94] hover:bg-ds-hover active:bg-ds-hoverStrong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-ink4 disabled:cursor-default disabled:bg-transparent disabled:text-ds-ink4 [&_svg]:h-4 [&_svg]:w-4", t), ...a }));
      A0.displayName = "DsIconButton";
      Ve = j(te(), 1);
      is = j(te(), 1);
      fd = j(te(), 1);
      Cb = j(te(), 1);
      ma = j(te(), 1);
      Zc = j(te(), 1);
      h5 = j(te(), 1);
      ls = j(te(), 1);
      Ln = j(te(), 1);
      wa = j(te(), 1);
      gd = j(te(), 1);
      R = j(be(), 1);
      Mt = j(te(), 1);
      _t = j(te(), 1);
      ge = j(be(), 1);
      yd = j(te(), 1);
      ar = j(be(), 1);
      li = j(te(), 1);
      ga = j(be(), 1);
      im = j(te(), 1);
      U = j(be(), 1);
      ce = j(be(), 1);
      T = j(be(), 1);
      wo = j(te(), 1);
      ze = j(be(), 1);
      Y5 = j(te(), 1);
      Se = j(be(), 1);
      Ql = j(be(), 1);
      e3 = j(te(), 1);
      t3 = j(be(), 1);
      r3 = j(be(), 1);
      de = j(te(), 1);
      ni = j(te(), 1);
      Pt = j(be(), 1);
      cs = j(te(), 1);
      ut = j(be(), 1);
      i3 = j(te(), 1);
      ae = j(be(), 1);
      z = j(be(), 1);
      $r = j(be(), 1);
      pa = j(be(), 1);
      Ed = j(te(), 1);
      me = j(be(), 1);
      Nt = j(be(), 1);
      w3 = j(te(), 1);
      Ce = j(be(), 1);
      x3 = j(te(), 1);
      Lt = j(be(), 1);
      dC = Object.create;
      wb = Object.defineProperty;
      fC = Object.getOwnPropertyDescriptor;
      hC = Object.getOwnPropertyNames;
      pC = Object.getPrototypeOf;
      mC = Object.prototype.hasOwnProperty;
      gC = (e6, t) => () => (t || e6((t = { exports: {} }).exports, t), t.exports);
      vC = (e6, t, r, n) => {
        if (t && typeof t == "object" || typeof t == "function") for (let a of hC(t)) !mC.call(e6, a) && a !== r && wb(e6, a, { get: () => t[a], enumerable: !(n = fC(t, a)) || n.enumerable });
        return e6;
      };
      xb = (e6, t, r) => (r = e6 != null ? dC(pC(e6)) : {}, vC(t || !e6 || !e6.__esModule ? wb(r, "default", { value: e6, enumerable: true }) : r, e6));
      bb = gC((e6, t) => {
        (function() {
          "use strict";
          var r = {}.hasOwnProperty;
          function n() {
            for (var o = "", l = 0; l < arguments.length; l++) {
              var s = arguments[l];
              s && (o = i(o, a(s)));
            }
            return o;
          }
          function a(o) {
            if (typeof o == "string" || typeof o == "number") return o;
            if (typeof o != "object") return "";
            if (Array.isArray(o)) return n.apply(null, o);
            if (o.toString !== Object.prototype.toString && !o.toString.toString().includes("[native code]")) return o.toString();
            var l = "";
            for (var s in o) r.call(o, s) && o[s] && (l = i(l, s));
            return l;
          }
          function i(o, l) {
            return l ? o ? o + " " + l : o + l : o;
          }
          typeof t < "u" && t.exports ? (n.default = n, t.exports = n) : typeof define == "function" && typeof define.amd == "object" && define.amd ? define("classnames", [], function() {
            return n;
          }) : window.classNames = n;
        })();
      });
      Or = (e6) => e6;
      At = (e6) => e6.toLocaleLowerCase();
      cd = { myPick: "My pick", recommended: "Recommended", rangeLegend: "low \xB7 now \xB7 high", noPhoto: "No photo supplied", noData: "No data to display.", noMatches: "No matching items.", chartData: "View chart data", observation: "Observation", observationNumber: (e6) => `Observation ${e6}`, value: "Value", noObservation: "No observation", attribute: "Attribute", price: "Price", was: ", was ", close: "Close", previousPhoto: "Previous photo", nextPhoto: "Next photo", photoCount: (e6, t) => `${e6} of ${t}`, photosOf: (e6) => `Photos of ${e6}`, fullScreen: (e6) => `${e6}, full screen`, view: (e6) => `View ${e6}`, viewAt: (e6) => `View at ${e6}`, buy: "Let\u2019s buy this", buyShort: "Buy this", sending: "Sending\u2026", sentToInstinct: "Sent to Instinct", sent: "Sent", soldOut: "Sold out", retry: "Retry", copy: "Copy", copied: "Copied", copyFailed: "Copy blocked", choose: (e6) => `Choose ${/^[aeiou]/i.test(e6) ? "an" : "a"} ${At(e6)}`, chooseToCheckStock: (e6) => `${cd.choose(e6)} to check stock`, soldOutIn: (e6) => `Sold out in ${e6}`, onlyLeftIn: (e6, t) => `Only ${e6} left in ${t}`, inStockIn: (e6) => `In stock in ${e6}`, inStock: (e6) => `${e6} in stock`, valuesSoldOut: (e6) => `${e6.join(", ")} sold out`, valueSoldOut: (e6, t) => `${e6}, sold out${t ? ` in ${t}` : ""}`, plural: (e6) => /(s|sh|ch|x|z)$/i.test(e6) ? `${e6}es` : /[^aeiou]y$/i.test(e6) ? `${e6.slice(0, -1)}ies` : `${e6}s`, optionIn: (e6, t) => `${e6} in ${t}`, andMore: (e6) => ` and ${e6} more`, loadingState: "Loading saved state\u2026", savingState: "Saving\u2026", savedState: "Saved on this device", unsavedState: "Not saved. Changes last only while this File is open.", wakeAccepted: "Sent to your agent", wakeWait: (e6) => `Please wait ${e6} seconds, then retry.`, wakeRetryNow: "You can retry now.", wakeUnconfirmed: "Delivery not confirmed. Retry to check without sending twice.", wakeForbidden: "Sign in as the File owner to send this to your agent.", wakeCanceled: "This request was canceled. You can send a new request.", wakeFailed: "This request could not be sent.", wakeUnavailable: "Agent actions are unavailable here.", listAdd: "Add an item", listItem: "Item", listDetail: "Add a detail", listNote: "Add a note", listMore: "More actions", listDelete: "Delete", listOpenLink: "Open link", listEdit: (e6) => `Edit ${e6}`, locale: "en" };
      yC = { myPick: "Mi elecci\xF3n", recommended: "Recomendado", rangeLegend: "m\xEDn. \xB7 actual \xB7 m\xE1x.", noPhoto: "Sin foto", noData: "No hay datos que mostrar.", noMatches: "No hay resultados.", chartData: "Ver los datos del gr\xE1fico", observation: "Observaci\xF3n", observationNumber: (e6) => `Observaci\xF3n ${e6}`, value: "Valor", noObservation: "Sin observaci\xF3n", attribute: "Atributo", price: "Precio", was: ", antes ", close: "Cerrar", previousPhoto: "Foto anterior", nextPhoto: "Foto siguiente", photoCount: (e6, t) => `${e6} de ${t}`, photosOf: (e6) => `Fotos de ${e6}`, fullScreen: (e6) => `${e6}, pantalla completa`, view: (e6) => `Ver ${e6}`, viewAt: (e6) => `Ver en ${e6}`, buy: "Vamos a comprarlo", buyShort: "Comprar", sending: "Enviando\u2026", sentToInstinct: "Enviado a Instinct", sent: "Enviado", soldOut: "Agotado", retry: "Reintentar", copy: "Copiar", copied: "Copiado", copyFailed: "No se pudo copiar", choose: (e6) => `Elige ${At(e6)}`, chooseToCheckStock: (e6) => `Elige ${At(e6)} para ver la disponibilidad`, soldOutIn: (e6) => `Agotado en ${e6}`, onlyLeftIn: (e6, t) => `Solo quedan ${e6} en ${t}`, inStockIn: (e6) => `Disponible en ${e6}`, inStock: (e6) => `${e6} disponible`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "agotados" : "agotado"}`, valueSoldOut: (e6, t) => `${e6}, agotado${t ? ` en ${t}` : ""}`, plural: Or, optionIn: (e6, t) => `${e6} en ${t}`, andMore: (e6) => ` y ${e6} m\xE1s`, loadingState: "Cargando lo guardado\u2026", savingState: "Guardando\u2026", savedState: "Guardado en este dispositivo", unsavedState: "Sin guardar. Los cambios duran solo mientras este File est\xE9 abierto.", wakeAccepted: "Enviado a tu agente", wakeWait: (e6) => `Espera ${e6} segundos y vuelve a intentarlo.`, wakeRetryNow: "Ya puedes reintentarlo.", wakeUnconfirmed: "Entrega sin confirmar. Reintenta para comprobarlo sin enviarlo dos veces.", wakeForbidden: "Inicia sesi\xF3n como due\xF1o del File para envi\xE1rselo a tu agente.", wakeCanceled: "Se cancel\xF3 esta solicitud. Puedes enviar una nueva.", wakeFailed: "No se pudo enviar esta solicitud.", wakeUnavailable: "Las acciones del agente no est\xE1n disponibles aqu\xED.", listAdd: "A\xF1adir un elemento", listItem: "Elemento", listDetail: "A\xF1adir un detalle", listNote: "A\xF1adir una nota", listMore: "M\xE1s acciones", listDelete: "Eliminar", listOpenLink: "Abrir enlace", listEdit: (e6) => `Editar ${e6}`, locale: "es" };
      wC = { myPick: "Mon choix", recommended: "Recommand\xE9", rangeLegend: "min \xB7 actuel \xB7 max", noPhoto: "Pas de photo", noData: "Aucune donn\xE9e \xE0 afficher.", noMatches: "Aucun r\xE9sultat.", chartData: "Voir les donn\xE9es du graphique", observation: "Observation", observationNumber: (e6) => `Observation ${e6}`, value: "Valeur", noObservation: "Aucune observation", attribute: "Attribut", price: "Prix", was: ", au lieu de ", close: "Fermer", previousPhoto: "Photo pr\xE9c\xE9dente", nextPhoto: "Photo suivante", photoCount: (e6, t) => `${e6} sur ${t}`, photosOf: (e6) => `Photos de ${e6}`, fullScreen: (e6) => `${e6}, plein \xE9cran`, view: (e6) => `Voir ${e6}`, viewAt: (e6) => `Voir chez ${e6}`, buy: "On l\u2019ach\xE8te", buyShort: "Acheter", sending: "Envoi\u2026", sentToInstinct: "Envoy\xE9 \xE0 Instinct", sent: "Envoy\xE9", soldOut: "\xC9puis\xE9", retry: "R\xE9essayer", copy: "Copier", copied: "Copi\xE9", copyFailed: "Copie impossible", choose: (e6) => `${e6} \xE0 choisir`, chooseToCheckStock: (e6) => `Choisissez ${At(e6)} pour voir le stock`, soldOutIn: (e6) => `\xC9puis\xE9 en ${e6}`, onlyLeftIn: (e6, t) => `Plus que ${e6} en ${t}`, inStockIn: (e6) => `En stock en ${e6}`, inStock: (e6) => `${e6} en stock`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "\xE9puis\xE9s" : "\xE9puis\xE9"}`, valueSoldOut: (e6, t) => `${e6}, \xE9puis\xE9${t ? ` en ${t}` : ""}`, plural: Or, optionIn: (e6, t) => `${e6} en ${t}`, andMore: (e6) => ` et ${e6} de plus`, loadingState: "Chargement de l\u2019\xE9tat enregistr\xE9\u2026", savingState: "Enregistrement\u2026", savedState: "Enregistr\xE9 sur cet appareil", unsavedState: "Non enregistr\xE9. Les modifications durent tant que ce File reste ouvert.", wakeAccepted: "Envoy\xE9 \xE0 votre agent", wakeWait: (e6) => `Attendez ${e6} secondes, puis r\xE9essayez.`, wakeRetryNow: "Vous pouvez r\xE9essayer.", wakeUnconfirmed: "Envoi non confirm\xE9. R\xE9essayez pour v\xE9rifier sans envoyer deux fois.", wakeForbidden: "Connectez-vous en tant que propri\xE9taire du File pour l\u2019envoyer \xE0 votre agent.", wakeCanceled: "Cette demande a \xE9t\xE9 annul\xE9e. Vous pouvez en envoyer une nouvelle.", wakeFailed: "Cette demande n\u2019a pas pu \xEAtre envoy\xE9e.", wakeUnavailable: "Les actions de l\u2019agent ne sont pas disponibles ici.", listAdd: "Ajouter un \xE9l\xE9ment", listItem: "\xC9l\xE9ment", listDetail: "Ajouter un d\xE9tail", listNote: "Ajouter une note", listMore: "Plus d\u2019actions", listDelete: "Supprimer", listOpenLink: "Ouvrir le lien", listEdit: (e6) => `Modifier ${e6}`, locale: "fr" };
      xC = { myPick: "Meine Wahl", recommended: "Empfohlen", rangeLegend: "min. \xB7 aktuell \xB7 max.", noPhoto: "Kein Foto", noData: "Keine Daten vorhanden.", noMatches: "Keine Treffer.", chartData: "Diagrammdaten anzeigen", observation: "Messpunkt", observationNumber: (e6) => `Messpunkt ${e6}`, value: "Wert", noObservation: "Kein Messwert", attribute: "Merkmal", price: "Preis", was: ", vorher ", close: "Schlie\xDFen", previousPhoto: "Vorheriges Foto", nextPhoto: "N\xE4chstes Foto", photoCount: (e6, t) => `${e6} von ${t}`, photosOf: (e6) => `Fotos von ${e6}`, fullScreen: (e6) => `${e6}, Vollbild`, view: (e6) => `${e6} ansehen`, viewAt: (e6) => `Bei ${e6} ansehen`, buy: "Lass es uns kaufen", buyShort: "Kaufen", sending: "Wird gesendet\u2026", sentToInstinct: "An Instinct gesendet", sent: "Gesendet", soldOut: "Ausverkauft", retry: "Erneut versuchen", copy: "Kopieren", copied: "Kopiert", copyFailed: "Kopieren blockiert", choose: (e6) => `${e6} w\xE4hlen`, chooseToCheckStock: (e6) => `${e6} w\xE4hlen, um den Bestand zu sehen`, soldOutIn: (e6) => `Ausverkauft in ${e6}`, onlyLeftIn: (e6, t) => `Nur noch ${e6} in ${t}`, inStockIn: (e6) => `Verf\xFCgbar in ${e6}`, inStock: (e6) => `${e6} verf\xFCgbar`, valuesSoldOut: (e6) => `${e6.join(", ")} ausverkauft`, valueSoldOut: (e6, t) => `${e6}, ausverkauft${t ? ` in ${t}` : ""}`, plural: Or, optionIn: (e6, t) => `${e6} in ${t}`, andMore: (e6) => ` und ${e6} weitere`, loadingState: "Gespeicherter Stand wird geladen\u2026", savingState: "Wird gespeichert\u2026", savedState: "Auf diesem Ger\xE4t gespeichert", unsavedState: "Nicht gespeichert. \xC4nderungen bleiben nur, solange dieses File offen ist.", wakeAccepted: "An deinen Agenten gesendet", wakeWait: (e6) => `Bitte warte ${e6} Sekunden und versuche es dann erneut.`, wakeRetryNow: "Du kannst es jetzt erneut versuchen.", wakeUnconfirmed: "Zustellung nicht best\xE4tigt. Versuche es erneut, um ohne doppeltes Senden nachzusehen.", wakeForbidden: "Melde dich als Besitzer dieses Files an, um es an deinen Agenten zu senden.", wakeCanceled: "Diese Anfrage wurde abgebrochen. Du kannst eine neue senden.", wakeFailed: "Diese Anfrage konnte nicht gesendet werden.", wakeUnavailable: "Agentenaktionen sind hier nicht verf\xFCgbar.", listAdd: "Eintrag hinzuf\xFCgen", listItem: "Eintrag", listDetail: "Detail hinzuf\xFCgen", listNote: "Notiz hinzuf\xFCgen", listMore: "Weitere Aktionen", listDelete: "L\xF6schen", listOpenLink: "Link \xF6ffnen", listEdit: (e6) => `${e6} bearbeiten`, locale: "de" };
      bC = { myPick: "La mia scelta", recommended: "Consigliato", rangeLegend: "min \xB7 attuale \xB7 max", noPhoto: "Nessuna foto", noData: "Nessun dato da mostrare.", noMatches: "Nessun risultato.", chartData: "Vedi i dati del grafico", observation: "Osservazione", observationNumber: (e6) => `Osservazione ${e6}`, value: "Valore", noObservation: "Nessuna osservazione", attribute: "Attributo", price: "Prezzo", was: ", prima ", close: "Chiudi", previousPhoto: "Foto precedente", nextPhoto: "Foto successiva", photoCount: (e6, t) => `${e6} di ${t}`, photosOf: (e6) => `Foto di ${e6}`, fullScreen: (e6) => `${e6}, schermo intero`, view: (e6) => `Vedi ${e6}`, viewAt: (e6) => `Vedi su ${e6}`, buy: "Compriamolo", buyShort: "Compra", sending: "Invio\u2026", sentToInstinct: "Inviato a Instinct", sent: "Inviato", soldOut: "Esaurito", retry: "Riprova", copy: "Copia", copied: "Copiato", copyFailed: "Copia bloccata", choose: (e6) => `Scegli ${At(e6)}`, chooseToCheckStock: (e6) => `Scegli ${At(e6)} per vedere la disponibilit\xE0`, soldOutIn: (e6) => `Esaurito in ${e6}`, onlyLeftIn: (e6, t) => `Solo ${e6} rimasti in ${t}`, inStockIn: (e6) => `Disponibile in ${e6}`, inStock: (e6) => `${e6} disponibile`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "esauriti" : "esaurito"}`, valueSoldOut: (e6, t) => `${e6}, esaurito${t ? ` in ${t}` : ""}`, plural: Or, optionIn: (e6, t) => `${e6} in ${t}`, andMore: (e6) => ` e altri ${e6}`, loadingState: "Caricamento dello stato salvato\u2026", savingState: "Salvataggio\u2026", savedState: "Salvato su questo dispositivo", unsavedState: "Non salvato. Le modifiche durano solo finch\xE9 questo File resta aperto.", wakeAccepted: "Inviato al tuo agente", wakeWait: (e6) => `Aspetta ${e6} secondi, poi riprova.`, wakeRetryNow: "Ora puoi riprovare.", wakeUnconfirmed: "Consegna non confermata. Riprova per controllare senza inviare due volte.", wakeForbidden: "Accedi come proprietario del File per inviarlo al tuo agente.", wakeCanceled: "Questa richiesta \xE8 stata annullata. Puoi inviarne una nuova.", wakeFailed: "Non \xE8 stato possibile inviare questa richiesta.", wakeUnavailable: "Le azioni dell\u2019agente non sono disponibili qui.", listAdd: "Aggiungi un elemento", listItem: "Elemento", listDetail: "Aggiungi un dettaglio", listNote: "Aggiungi una nota", listMore: "Altre azioni", listDelete: "Elimina", listOpenLink: "Apri link", listEdit: (e6) => `Modifica ${e6}`, locale: "it" };
      kC = { myPick: "Minha escolha", recommended: "Recomendado", rangeLegend: "m\xEDn. \xB7 atual \xB7 m\xE1x.", noPhoto: "Sem foto", noData: "N\xE3o h\xE1 dados para mostrar.", noMatches: "Nenhum resultado.", chartData: "Ver os dados do gr\xE1fico", observation: "Observa\xE7\xE3o", observationNumber: (e6) => `Observa\xE7\xE3o ${e6}`, value: "Valor", noObservation: "Sem observa\xE7\xE3o", attribute: "Atributo", price: "Pre\xE7o", was: ", antes ", close: "Fechar", previousPhoto: "Foto anterior", nextPhoto: "Pr\xF3xima foto", photoCount: (e6, t) => `${e6} de ${t}`, photosOf: (e6) => `Fotos de ${e6}`, fullScreen: (e6) => `${e6}, tela cheia`, view: (e6) => `Ver ${e6}`, viewAt: (e6) => `Ver em ${e6}`, buy: "Vamos comprar", buyShort: "Comprar", sending: "Enviando\u2026", sentToInstinct: "Enviado ao Instinct", sent: "Enviado", soldOut: "Esgotado", retry: "Tentar de novo", copy: "Copiar", copied: "Copiado", copyFailed: "C\xF3pia bloqueada", choose: (e6) => `Selecione ${At(e6)}`, chooseToCheckStock: (e6) => `Selecione ${At(e6)} para ver o estoque`, soldOutIn: (e6) => `Esgotado em ${e6}`, onlyLeftIn: (e6, t) => `S\xF3 restam ${e6} em ${t}`, inStockIn: (e6) => `Dispon\xEDvel em ${e6}`, inStock: (e6) => `${e6} dispon\xEDvel`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "esgotados" : "esgotado"}`, valueSoldOut: (e6, t) => `${e6}, esgotado${t ? ` em ${t}` : ""}`, plural: Or, optionIn: (e6, t) => `${e6} em ${t}`, andMore: (e6) => ` e mais ${e6}`, loadingState: "Carregando o que foi salvo\u2026", savingState: "Salvando\u2026", savedState: "Salvo neste dispositivo", unsavedState: "N\xE3o salvo. As altera\xE7\xF5es duram s\xF3 enquanto este File estiver aberto.", wakeAccepted: "Enviado ao seu agente", wakeWait: (e6) => `Aguarde ${e6} segundos e tente de novo.`, wakeRetryNow: "Voc\xEA j\xE1 pode tentar de novo.", wakeUnconfirmed: "Entrega n\xE3o confirmada. Tente de novo para verificar sem enviar duas vezes.", wakeForbidden: "Entre como dono do File para enviar isto ao seu agente.", wakeCanceled: "Esta solicita\xE7\xE3o foi cancelada. Voc\xEA pode enviar uma nova.", wakeFailed: "N\xE3o foi poss\xEDvel enviar esta solicita\xE7\xE3o.", wakeUnavailable: "As a\xE7\xF5es do agente n\xE3o est\xE3o dispon\xEDveis aqui.", listAdd: "Adicionar um item", listItem: "Item", listDetail: "Adicionar um detalhe", listNote: "Adicionar uma nota", listMore: "Mais a\xE7\xF5es", listDelete: "Excluir", listOpenLink: "Abrir link", listEdit: (e6) => `Editar ${e6}`, locale: "pt" };
      EC = { myPick: "La meva tria", recommended: "Recomanat", rangeLegend: "m\xEDn. \xB7 actual \xB7 m\xE0x.", noPhoto: "Sense foto", noData: "No hi ha dades per mostrar.", noMatches: "Cap resultat.", chartData: "Mostra les dades del gr\xE0fic", observation: "Observaci\xF3", observationNumber: (e6) => `Observaci\xF3 ${e6}`, value: "Valor", noObservation: "Sense observaci\xF3", attribute: "Atribut", price: "Preu", was: ", abans ", close: "Tanca", previousPhoto: "Foto anterior", nextPhoto: "Foto seg\xFCent", photoCount: (e6, t) => `${e6} de ${t}`, photosOf: (e6) => `Fotos de ${e6}`, fullScreen: (e6) => `${e6}, pantalla completa`, view: (e6) => `Mostra ${e6}`, viewAt: (e6) => `Mostra a ${e6}`, buy: "Comprem-ho", buyShort: "Compra", sending: "S\u2019est\xE0 enviant\u2026", sentToInstinct: "Enviat a Instinct", sent: "Enviat", soldOut: "Esgotat", retry: "Torna-ho a provar", copy: "Copia", copied: "Copiat", copyFailed: "No s\u2019ha pogut copiar", choose: (e6) => `Tria ${At(e6)}`, chooseToCheckStock: (e6) => `Tria ${At(e6)} per veure la disponibilitat`, soldOutIn: (e6) => `Esgotat en ${e6}`, onlyLeftIn: (e6, t) => `Nom\xE9s en queden ${e6} en ${t}`, inStockIn: (e6) => `Disponible en ${e6}`, inStock: (e6) => `${e6} disponible`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "esgotats" : "esgotat"}`, valueSoldOut: (e6, t) => `${e6}, esgotat${t ? ` en ${t}` : ""}`, plural: Or, optionIn: (e6, t) => `${e6} en ${t}`, andMore: (e6) => ` i ${e6} m\xE9s`, loadingState: "S\u2019est\xE0 carregant l\u2019estat desat\u2026", savingState: "S\u2019est\xE0 desant\u2026", savedState: "Desat en aquest dispositiu", unsavedState: "No desat. Els canvis nom\xE9s duren mentre aquest File estigui obert.", wakeAccepted: "Enviat al teu agent", wakeWait: (e6) => `Espera ${e6} segons i torna-ho a provar.`, wakeRetryNow: "Ja ho pots tornar a provar.", wakeUnconfirmed: "Lliurament no confirmat. Torna-ho a provar per comprovar-ho sense enviar-ho dues vegades.", wakeForbidden: "Inicia la sessi\xF3 com a propietari del File per enviar-ho al teu agent.", wakeCanceled: "S\u2019ha cancel\xB7lat aquesta sol\xB7licitud. Pots enviar-ne una de nova.", wakeFailed: "No s\u2019ha pogut enviar aquesta sol\xB7licitud.", wakeUnavailable: "Les accions de l\u2019agent no estan disponibles aqu\xED.", listAdd: "Afegeix un element", listItem: "Element", listDetail: "Afegeix un detall", listNote: "Afegeix una nota", listMore: "M\xE9s accions", listDelete: "Suprimeix", listOpenLink: "Obre l\u2019enlla\xE7", listEdit: (e6) => `Edita ${e6}`, locale: "ca" };
      RC = { myPick: "Mijn keuze", recommended: "Aanbevolen", rangeLegend: "laag \xB7 nu \xB7 hoog", noPhoto: "Geen foto", noData: "Geen gegevens om te tonen.", noMatches: "Geen resultaten.", chartData: "Grafiekgegevens bekijken", observation: "Meting", observationNumber: (e6) => `Meting ${e6}`, value: "Waarde", noObservation: "Geen meting", attribute: "Kenmerk", price: "Prijs", was: ", was ", close: "Sluiten", previousPhoto: "Vorige foto", nextPhoto: "Volgende foto", photoCount: (e6, t) => `${e6} van ${t}`, photosOf: (e6) => `Foto\u2019s van ${e6}`, fullScreen: (e6) => `${e6}, volledig scherm`, view: (e6) => `${e6} bekijken`, viewAt: (e6) => `Bekijken bij ${e6}`, buy: "Laten we dit kopen", buyShort: "Kopen", sending: "Versturen\u2026", sentToInstinct: "Naar Instinct gestuurd", sent: "Verstuurd", soldOut: "Uitverkocht", retry: "Opnieuw", copy: "Kopi\xEBren", copied: "Gekopieerd", copyFailed: "Kopi\xEBren geblokkeerd", choose: (e6) => `Kies ${At(e6)}`, chooseToCheckStock: (e6) => `Kies ${At(e6)} om de voorraad te zien`, soldOutIn: (e6) => `Uitverkocht in ${e6}`, onlyLeftIn: (e6, t) => `Nog maar ${e6} in ${t}`, inStockIn: (e6) => `Op voorraad in ${e6}`, inStock: (e6) => `${e6} op voorraad`, valuesSoldOut: (e6) => `${e6.join(", ")} uitverkocht`, valueSoldOut: (e6, t) => `${e6}, uitverkocht${t ? ` in ${t}` : ""}`, plural: Or, optionIn: (e6, t) => `${e6} in ${t}`, andMore: (e6) => ` en nog ${e6}`, loadingState: "Opgeslagen stand laden\u2026", savingState: "Opslaan\u2026", savedState: "Opgeslagen op dit apparaat", unsavedState: "Niet opgeslagen. Wijzigingen blijven alleen zolang dit File open is.", wakeAccepted: "Naar je agent gestuurd", wakeWait: (e6) => `Wacht ${e6} seconden en probeer het dan opnieuw.`, wakeRetryNow: "Je kunt het nu opnieuw proberen.", wakeUnconfirmed: "Bezorging niet bevestigd. Probeer opnieuw om te controleren zonder dubbel te versturen.", wakeForbidden: "Log in als eigenaar van dit File om dit naar je agent te sturen.", wakeCanceled: "Dit verzoek is geannuleerd. Je kunt een nieuw verzoek sturen.", wakeFailed: "Dit verzoek kon niet worden verstuurd.", wakeUnavailable: "Agentacties zijn hier niet beschikbaar.", listAdd: "Item toevoegen", listItem: "Item", listDetail: "Detail toevoegen", listNote: "Notitie toevoegen", listMore: "Meer acties", listDelete: "Verwijderen", listOpenLink: "Link openen", listEdit: (e6) => `${e6} bewerken`, locale: "nl" };
      SC = { myPick: "Alegerea mea", recommended: "Recomandat", rangeLegend: "min. \xB7 acum \xB7 max.", noPhoto: "F\u0103r\u0103 fotografie", noData: "Nu exist\u0103 date de afi\u0219at.", noMatches: "Niciun rezultat.", chartData: "Vezi datele graficului", observation: "Observa\u021Bie", observationNumber: (e6) => `Observa\u021Bia ${e6}`, value: "Valoare", noObservation: "F\u0103r\u0103 observa\u021Bie", attribute: "Atribut", price: "Pre\u021B", was: ", \xEEnainte ", close: "\xCEnchide", previousPhoto: "Fotografia anterioar\u0103", nextPhoto: "Fotografia urm\u0103toare", photoCount: (e6, t) => `${e6} din ${t}`, photosOf: (e6) => `Fotografii cu ${e6}`, fullScreen: (e6) => `${e6}, ecran complet`, view: (e6) => `Vezi ${e6}`, viewAt: (e6) => `Vezi la ${e6}`, buy: "Hai s\u0103-l cump\u0103r\u0103m", buyShort: "Cump\u0103r\u0103", sending: "Se trimite\u2026", sentToInstinct: "Trimis la Instinct", sent: "Trimis", soldOut: "Epuizat", retry: "Re\xEEncearc\u0103", copy: "Copiaz\u0103", copied: "Copiat", copyFailed: "Copiere blocat\u0103", choose: (e6) => `Alege ${At(e6)}`, chooseToCheckStock: (e6) => `Alege ${At(e6)} ca s\u0103 vezi stocul`, soldOutIn: (e6) => `Epuizat \xEEn ${e6}`, onlyLeftIn: (e6, t) => `Doar ${e6} r\u0103mase \xEEn ${t}`, inStockIn: (e6) => `\xCEn stoc \xEEn ${e6}`, inStock: (e6) => `${e6} \xEEn stoc`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "epuizate" : "epuizat"}`, valueSoldOut: (e6, t) => `${e6}, epuizat${t ? ` \xEEn ${t}` : ""}`, plural: Or, optionIn: (e6, t) => `${e6} \xEEn ${t}`, andMore: (e6) => ` \u0219i \xEEnc\u0103 ${e6}`, loadingState: "Se \xEEncarc\u0103 starea salvat\u0103\u2026", savingState: "Se salveaz\u0103\u2026", savedState: "Salvat pe acest dispozitiv", unsavedState: "Nesalvat. Modific\u0103rile r\u0103m\xE2n doar c\xE2t timp acest File e deschis.", wakeAccepted: "Trimis agentului t\u0103u", wakeWait: (e6) => `A\u0219teapt\u0103 ${e6} secunde, apoi re\xEEncearc\u0103.`, wakeRetryNow: "Po\u021Bi re\xEEncerca acum.", wakeUnconfirmed: "Livrare neconfirmat\u0103. Re\xEEncearc\u0103 pentru a verifica f\u0103r\u0103 a trimite de dou\u0103 ori.", wakeForbidden: "Conecteaz\u0103-te ca proprietar al File-ului ca s\u0103-l trimi\u021Bi agentului t\u0103u.", wakeCanceled: "Cererea a fost anulat\u0103. Po\u021Bi trimite una nou\u0103.", wakeFailed: "Cererea nu a putut fi trimis\u0103.", wakeUnavailable: "Ac\u021Biunile agentului nu sunt disponibile aici.", listAdd: "Adaug\u0103 un element", listItem: "Element", listDetail: "Adaug\u0103 un detaliu", listNote: "Adaug\u0103 o not\u0103", listMore: "Mai multe ac\u021Biuni", listDelete: "\u0218terge", listOpenLink: "Deschide linkul", listEdit: (e6) => `Editeaz\u0103 ${e6}`, locale: "ro" };
      CC = { myPick: "\u041C\u043E\u0439 \u0432\u044B\u0431\u043E\u0440", recommended: "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u044E", rangeLegend: "\u043C\u0438\u043D. \xB7 \u0441\u0435\u0439\u0447\u0430\u0441 \xB7 \u043C\u0430\u043A\u0441.", noPhoto: "\u041D\u0435\u0442 \u0444\u043E\u0442\u043E", noData: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445.", noMatches: "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E.", chartData: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0433\u0440\u0430\u0444\u0438\u043A\u0430", observation: "\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435", observationNumber: (e6) => `\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435 ${e6}`, value: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435", noObservation: "\u041D\u0435\u0442 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F", attribute: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440", price: "\u0426\u0435\u043D\u0430", was: ", \u0431\u044B\u043B\u043E ", close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C", previousPhoto: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u0444\u043E\u0442\u043E", nextPhoto: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u0444\u043E\u0442\u043E", photoCount: (e6, t) => `${e6} \u0438\u0437 ${t}`, photosOf: (e6) => `\u0424\u043E\u0442\u043E: ${e6}`, fullScreen: (e6) => `${e6}, \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D`, view: (e6) => `\u041E\u0442\u043A\u0440\u044B\u0442\u044C ${e6}`, viewAt: (e6) => `\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430 ${e6}`, buy: "\u0414\u0430\u0432\u0430\u0439 \u043A\u0443\u043F\u0438\u043C", buyShort: "\u041A\u0443\u043F\u0438\u0442\u044C", sending: "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430\u2026", sentToInstinct: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0432 Instinct", sent: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E", soldOut: "\u041D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438", retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C", copy: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", copied: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E", copyFailed: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043E", choose: (e6) => `\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 ${At(e6)}`, chooseToCheckStock: (e6) => `\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 ${At(e6)}, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043D\u0430\u043B\u0438\u0447\u0438\u0435`, soldOutIn: (e6) => `\u041D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438: ${e6}`, onlyLeftIn: (e6, t) => `\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${e6}: ${t}`, inStockIn: (e6) => `\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438: ${e6}`, inStock: (e6) => `${e6} \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438`, valuesSoldOut: (e6) => `${e6.join(", ")} \u043D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438`, valueSoldOut: (e6, t) => `${e6}, \u043D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438${t ? ` (${t})` : ""}`, plural: Or, optionIn: (e6, t) => `${e6}: ${t}`, andMore: (e6) => ` \u0438 \u0435\u0449\u0451 ${e6}`, loadingState: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E\u2026", savingState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u2026", savedState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435", unsavedState: "\u041D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442, \u043F\u043E\u043A\u0430 \u044D\u0442\u043E\u0442 File \u043E\u0442\u043A\u0440\u044B\u0442.", wakeAccepted: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u0430\u0433\u0435\u043D\u0442\u0443", wakeWait: (e6) => `\u041F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 ${e6} \u0441 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.`, wakeRetryNow: "\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C.", wakeUnconfirmed: "\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0431\u0435\u0437 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0439 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438.", wakeForbidden: "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u043A\u0430\u043A \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 File, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u044D\u0442\u043E \u0430\u0433\u0435\u043D\u0442\u0443.", wakeCanceled: "\u0417\u0430\u043F\u0440\u043E\u0441 \u043E\u0442\u043C\u0435\u043D\u0451\u043D. \u041C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u043E\u0432\u044B\u0439.", wakeFailed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441.", wakeUnavailable: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0430\u0433\u0435\u043D\u0442\u0430 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.", listAdd: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u0443\u043D\u043A\u0442", listItem: "\u041F\u0443\u043D\u043A\u0442", listDetail: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u044C", listNote: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443", listMore: "\u0414\u0440\u0443\u0433\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F", listDelete: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", listOpenLink: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", listEdit: (e6) => `\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \xAB${e6}\xBB`, locale: "ru" };
      Dx = { myPick: "\u05D4\u05D1\u05D7\u05D9\u05E8\u05D4 \u05E9\u05DC\u05D9", recommended: "\u05DE\u05D5\u05DE\u05DC\u05E5", rangeLegend: "\u05DE\u05D9\u05E0\u05D9\u05DE\u05D5\u05DD \xB7 \u05E2\u05DB\u05E9\u05D9\u05D5 \xB7 \u05DE\u05E7\u05E1\u05D9\u05DE\u05D5\u05DD", noPhoto: "\u05D0\u05D9\u05DF \u05EA\u05DE\u05D5\u05E0\u05D4", noData: "\u05D0\u05D9\u05DF \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05DC\u05D4\u05E6\u05D2\u05D4.", noMatches: "\u05D0\u05D9\u05DF \u05EA\u05D5\u05E6\u05D0\u05D5\u05EA.", chartData: "\u05D4\u05E6\u05D2\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05EA\u05E8\u05E9\u05D9\u05DD", observation: "\u05DE\u05D3\u05D9\u05D3\u05D4", observationNumber: (e6) => `\u05DE\u05D3\u05D9\u05D3\u05D4 ${e6}`, value: "\u05E2\u05E8\u05DA", noObservation: "\u05D0\u05D9\u05DF \u05DE\u05D3\u05D9\u05D3\u05D4", attribute: "\u05DE\u05D0\u05E4\u05D9\u05D9\u05DF", price: "\u05DE\u05D7\u05D9\u05E8", was: ", \u05D1\u05DE\u05E7\u05D5\u05DD ", close: "\u05E1\u05D2\u05D9\u05E8\u05D4", previousPhoto: "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05E7\u05D5\u05D3\u05DE\u05EA", nextPhoto: "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05D1\u05D0\u05D4", photoCount: (e6, t) => `${e6} \u05DE\u05EA\u05D5\u05DA ${t}`, photosOf: (e6) => `\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC ${e6}`, fullScreen: (e6) => `${e6}, \u05DE\u05E1\u05DA \u05DE\u05DC\u05D0`, view: (e6) => `\u05D4\u05E6\u05D2\u05EA ${e6}`, viewAt: (e6) => `\u05DC\u05E6\u05E4\u05D9\u05D9\u05D4 \u05D1-${e6}`, buy: "\u05D1\u05D5\u05D0\u05D5 \u05E0\u05E7\u05E0\u05D4 \u05D0\u05EA \u05D6\u05D4", buyShort: "\u05DC\u05E7\u05E0\u05D5\u05EA", sending: "\u05E9\u05D5\u05DC\u05D7\u2026", sentToInstinct: "\u05E0\u05E9\u05DC\u05D7 \u05DC-Instinct", sent: "\u05E0\u05E9\u05DC\u05D7", soldOut: "\u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9", retry: "\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1", copy: "\u05D4\u05E2\u05EA\u05E7\u05D4", copied: "\u05D4\u05D5\u05E2\u05EA\u05E7", copyFailed: "\u05D4\u05D4\u05E2\u05EA\u05E7\u05D4 \u05E0\u05D7\u05E1\u05DE\u05D4", choose: (e6) => `\u05D1\u05D7\u05E8\u05D5 ${e6}`, chooseToCheckStock: (e6) => `\u05D1\u05D7\u05E8\u05D5 ${e6} \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DE\u05DC\u05D0\u05D9`, soldOutIn: (e6) => `\u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9 \u05D1-${e6}`, onlyLeftIn: (e6, t) => `\u05E0\u05E9\u05D0\u05E8\u05D5 \u05E8\u05E7 ${e6} \u05D1-${t}`, inStockIn: (e6) => `\u05D1\u05DE\u05DC\u05D0\u05D9 \u05D1-${e6}`, inStock: (e6) => `${e6} \u05D1\u05DE\u05DC\u05D0\u05D9`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "\u05D0\u05D6\u05DC\u05D5" : "\u05D0\u05D6\u05DC"}`, valueSoldOut: (e6, t) => `${e6}, \u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9${t ? ` \u05D1-${t}` : ""}`, plural: Or, optionIn: (e6, t) => `${e6} \u05D1-${t}`, andMore: (e6) => ` \u05D5\u05E2\u05D5\u05D3 ${e6}`, loadingState: "\u05D8\u05D5\u05E2\u05DF \u05D0\u05EA \u05DE\u05D4 \u05E9\u05E0\u05E9\u05DE\u05E8\u2026", savingState: "\u05E9\u05D5\u05DE\u05E8\u2026", savedState: "\u05E0\u05E9\u05DE\u05E8 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4", unsavedState: "\u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05E0\u05E9\u05D0\u05E8\u05D9\u05DD \u05E8\u05E7 \u05DB\u05DC \u05E2\u05D5\u05D3 \u05D4-File \u05E4\u05EA\u05D5\u05D7.", wakeAccepted: "\u05E0\u05E9\u05DC\u05D7 \u05DC\u05E1\u05D5\u05DB\u05DF \u05E9\u05DC\u05DA", wakeWait: (e6) => `\u05D9\u05E9 \u05DC\u05D4\u05DE\u05EA\u05D9\u05DF ${e6} \u05E9\u05E0\u05D9\u05D5\u05EA \u05D5\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1.`, wakeRetryNow: "\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05E2\u05DB\u05E9\u05D9\u05D5.", wakeUnconfirmed: "\u05D4\u05DE\u05E1\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D0\u05D5\u05E9\u05E8\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D1\u05DC\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05E4\u05E2\u05DE\u05D9\u05D9\u05DD.", wakeForbidden: "\u05D9\u05E9 \u05DC\u05D4\u05EA\u05D7\u05D1\u05E8 \u05DB\u05D1\u05E2\u05DC\u05D9\u05DD \u05E9\u05DC \u05D4-File \u05DB\u05D3\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D6\u05D4 \u05DC\u05E1\u05D5\u05DB\u05DF \u05E9\u05DC\u05DA.", wakeCanceled: "\u05D4\u05D1\u05E7\u05E9\u05D4 \u05D1\u05D5\u05D8\u05DC\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D1\u05E7\u05E9\u05D4 \u05D7\u05D3\u05E9\u05D4.", wakeFailed: "\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D4\u05D1\u05E7\u05E9\u05D4.", wakeUnavailable: "\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D4\u05E1\u05D5\u05DB\u05DF \u05DC\u05D0 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05DB\u05D0\u05DF.", listAdd: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D9\u05D8", listItem: "\u05E4\u05E8\u05D9\u05D8", listDetail: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D8", listNote: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D4\u05E2\u05E8\u05D4", listMore: "\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA", listDelete: "\u05DE\u05D7\u05D9\u05E7\u05D4", listOpenLink: "\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8", listEdit: (e6) => `\u05E2\u05E8\u05D9\u05DB\u05EA ${e6}`, locale: "he" };
