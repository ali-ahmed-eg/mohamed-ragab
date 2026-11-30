(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e6) {
      throw err = [e6], e6;
    }
  };
  var __commonJS = (cb2, mod) => function __require() {
    try {
      return mod || (0, cb2[__getOwnPropNames(cb2)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e6) {
      throw mod = 0, e6;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to2, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to2, key) && key !== except)
          __defProp(to2, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to2;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../skills/platform/files/render/page-kit/kit.js
  var kit_exports = {};
  __export(kit_exports, {
    Files: () => b3,
    React: () => fM,
    ReactDom: () => pM,
    ReactDomClient: () => mM,
    ReactJsxRuntime: () => hM,
    ReactRouterDom: () => cx
  });
  function yw(e6, t) {
    return t + e6.replace(/\\/g, "/");
  }
  function Zu(e6) {
    return typeof e6 == "object" && e6 != null && "pathname" in e6 && "search" in e6 && "hash" in e6 && "state" in e6 && "key" in e6;
  }
  function nc(e6 = {}) {
    let { initialEntries: t = ["/"], initialIndex: r, v5Compat: n = false } = e6, a;
    a = t.map((p, v) => c(p, typeof p == "string" ? null : p.state, v === 0 ? "default" : void 0, typeof p == "string" ? void 0 : p.mask));
    let i = s(r ?? a.length - 1), o = "POP", l = null;
    function s(p) {
      return Math.min(Math.max(p, 0), a.length - 1);
    }
    function u() {
      return a[i];
    }
    function c(p, v = null, y, g) {
      let m = xn(a ? u().pathname : "/", p, v, y, g);
      return Re(m.pathname.charAt(0) === "/", `relative pathnames are not supported in memory history: ${JSON.stringify(p)}`), m;
    }
    function d(p) {
      return typeof p == "string" ? p : Ue(p);
    }
    return { get index() {
      return i;
    }, get action() {
      return o;
    }, get location() {
      return u();
    }, createHref: d, createURL(p) {
      return new URL(d(p), "http://localhost");
    }, encodeLocation(p) {
      let v = typeof p == "string" ? Dt(p) : p;
      return { pathname: v.pathname || "", search: v.search || "", hash: v.hash || "" };
    }, push(p, v) {
      o = "PUSH";
      let y = Zu(p) ? p : c(p, v);
      i += 1, a.splice(i, a.length, y), n && l && l({ action: o, location: y, delta: 1 });
    }, replace(p, v) {
      o = "REPLACE";
      let y = Zu(p) ? p : c(p, v);
      a[i] = y, n && l && l({ action: o, location: y, delta: 0 });
    }, go(p) {
      o = "POP";
      let v = s(i + p), y = a[v];
      i = v, l && l({ action: o, location: y, delta: p });
    }, listen(p) {
      return l = p, () => {
        l = null;
      };
    } };
  }
  function Ji(e6 = {}) {
    function t(n, a) {
      let i = a.state?.masked, { pathname: o, search: l, hash: s } = i || n.location;
      return xn("", { pathname: o, search: l, hash: s }, a.state && a.state.usr || null, a.state && a.state.key || "default", i ? { pathname: n.location.pathname, search: n.location.search, hash: n.location.hash } : void 0);
    }
    function r(n, a) {
      return typeof a == "string" ? a : Ue(a);
    }
    return ww(t, r, null, e6);
  }
  function ac(e6 = {}) {
    function t(a, i) {
      let { pathname: o = "/", search: l = "", hash: s = "" } = Dt(a.location.hash.substring(1));
      return !o.startsWith("/") && !o.startsWith(".") && (o = "/" + o), xn("", { pathname: o, search: l, hash: s }, i.state && i.state.usr || null, i.state && i.state.key || "default");
    }
    function r(a, i) {
      let o = a.document.querySelector("base"), l = "";
      if (o && o.getAttribute("href")) {
        let s = a.location.href, u = s.indexOf("#");
        l = u === -1 ? s : s.slice(0, u);
      }
      return l + "#" + (typeof i == "string" ? i : Ue(i));
    }
    function n(a, i) {
      Re(a.pathname.charAt(0) === "/", `relative pathnames are not supported in hash history.push(${JSON.stringify(i)})`);
    }
    return ww(t, r, n, e6);
  }
  function G(e6, t) {
    if (e6 === false || e6 === null || typeof e6 > "u") throw new Error(t);
  }
  function Re(e6, t) {
    if (!e6) {
      typeof console < "u" && console.warn(t);
      try {
        throw new Error(t);
      } catch {
      }
    }
  }
  function gE() {
    return Math.random().toString(36).substring(2, 10);
  }
  function zy(e6, t) {
    return { usr: e6.state, key: e6.key, idx: t, masked: e6.mask ? { pathname: e6.pathname, search: e6.search, hash: e6.hash } : void 0 };
  }
  function xn(e6, t, r = null, n, a) {
    return { pathname: typeof e6 == "string" ? e6 : e6.pathname, search: "", hash: "", ...typeof t == "string" ? Dt(t) : t, state: r, key: t && t.key || n || gE(), mask: a };
  }
  function Ue({ pathname: e6 = "/", search: t = "", hash: r = "" }) {
    return t && t !== "?" && (e6 += t.charAt(0) === "?" ? t : "?" + t), r && r !== "#" && (e6 += r.charAt(0) === "#" ? r : "#" + r), e6;
  }
  function Dt(e6) {
    let t = {};
    if (e6) {
      let r = e6.indexOf("#");
      r >= 0 && (t.hash = e6.substring(r), e6 = e6.substring(0, r));
      let n = e6.indexOf("?");
      n >= 0 && (t.search = e6.substring(n), e6 = e6.substring(0, n)), e6 && (t.pathname = e6);
    }
    return t;
  }
  function ww(e6, t, r, n = {}) {
    let { window: a = document.defaultView, v5Compat: i = false } = n, o = a.history, l = "POP", s = null, u = c();
    u == null && (u = 0, o.replaceState({ ...o.state, idx: u }, ""));
    function c() {
      return (o.state || { idx: null }).idx;
    }
    function d() {
      l = "POP";
      let g = c(), m = g == null ? null : g - u;
      u = g, s && s({ action: l, location: y.location, delta: m });
    }
    function f(g, m) {
      l = "PUSH";
      let h = Zu(g) ? g : xn(y.location, g, m);
      r && r(h, g), u = c() + 1;
      let w = zy(h, u), b = y.createHref(h.mask || h);
      try {
        o.pushState(w, "", b);
      } catch (k) {
        if (k instanceof DOMException && k.name === "DataCloneError") throw k;
        a.location.assign(b);
      }
      i && s && s({ action: l, location: y.location, delta: 1 });
    }
    function p(g, m) {
      l = "REPLACE";
      let h = Zu(g) ? g : xn(y.location, g, m);
      r && r(h, g), u = c();
      let w = zy(h, u), b = y.createHref(h.mask || h);
      o.replaceState(w, "", b), i && s && s({ action: l, location: y.location, delta: 0 });
    }
    function v(g) {
      return xw(a, g);
    }
    let y = { get action() {
      return l;
    }, get location() {
      return e6(a, o);
    }, listen(g) {
      if (s) throw new Error("A history only accepts one active listener");
      return a.addEventListener($y, d), s = g, () => {
        a.removeEventListener($y, d), s = null;
      };
    }, createHref(g) {
      return t(a, g);
    }, createURL: v, encodeLocation(g) {
      let m = v(g);
      return { pathname: m.pathname, search: m.search, hash: m.hash };
    }, push: f, replace: p, go(g) {
      return o.go(g);
    } };
    return y;
  }
  function xw(e6, t, r = false) {
    let n = "http://localhost";
    e6 && (n = e6.location.origin !== "null" ? e6.location.origin : e6.location.href), G(n, "No window.location.(origin|href) available to create URL");
    let a = typeof t == "string" ? t : Ue(t);
    return a = a.replace(/ $/, "%20"), !r && Cl.test(a) && (a = n + a), new URL(a, n);
  }
  function ic(e6) {
    return { defaultValue: e6 };
  }
  function yE(e6) {
    return vE.has(e6);
  }
  function xE(e6) {
    return wE.has(e6);
  }
  function bE(e6) {
    return e6.index === true;
  }
  function bn(e6, t, r = [], n = {}, a = false) {
    return e6.map((i, o) => {
      let l = [...r, String(o)], s = typeof i.id == "string" ? i.id : l.join("-");
      if (G(i.index !== true || !i.children, "Cannot specify children on an index route"), G(a || !n[s], `Found a route id collision on id "${s}".  Route id's must be globally unique within Data Router usages`), bE(i)) {
        let u = { ...i, id: s };
        return n[s] = Oy(u, t(u)), u;
      } else {
        let u = { ...i, id: s, children: void 0 };
        return n[s] = Oy(u, t(u)), i.children && (u.children = bn(i.children, t, l, n, a)), u;
      }
    });
  }
  function Oy(e6, t) {
    return Object.assign(e6, { ...t, ...typeof t.lazy == "object" && t.lazy != null ? { lazy: { ...e6.lazy, ...t.lazy } } : {} });
  }
  function eo(e6, t, r = "/") {
    return St(e6, t, r, false);
  }
  function St(e6, t, r, n, a) {
    let i = typeof t == "string" ? Dt(t) : t, o = Ze(i.pathname || "/", r);
    if (o == null) return null;
    let l = a ?? xl(e6), s = null, u = Cw(o);
    for (let c = 0; s == null && c < l.length; ++c) s = PE(l[c], u, n);
    return s;
  }
  function bw(e6, t) {
    let { route: r, pathname: n, params: a } = e6;
    return { id: r.id, pathname: n, params: a, data: t[r.id], loaderData: t[r.id], handle: r.handle };
  }
  function xl(e6) {
    let t = kw(e6);
    return kE(t), t;
  }
  function kw(e6, t = [], r = [], n = "", a = false) {
    let i = (o, l, s = a, u) => {
      let c = { relativePath: u === void 0 ? o.path || "" : u, caseSensitive: o.caseSensitive === true, childrenIndex: l, route: o };
      if (c.relativePath.startsWith("/")) {
        if (!c.relativePath.startsWith(n) && s) return;
        G(c.relativePath.startsWith(n), `Absolute route path "${c.relativePath}" nested under path "${n}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`), c.relativePath = c.relativePath.slice(n.length);
      }
      let d = nr([n, c.relativePath]), f = r.concat(c);
      o.children && o.children.length > 0 && (G(o.index !== true, `Index routes must not have child routes. Please remove all child routes from route path "${d}".`), kw(o.children, t, f, d, s)), !(o.path == null && !o.index) && t.push({ path: d, score: LE(d, o.index), routesMeta: f.map((p, v) => {
        let [y, g] = wp(p.relativePath, p.caseSensitive, v === f.length - 1);
        return { ...p, matcher: y, compiledParams: g };
      }) });
    };
    return e6.forEach((o, l) => {
      if (o.path === "" || !o.path?.includes("?")) i(o, l);
      else for (let s of Ew(o.path)) i(o, l, true, s);
    }), t;
  }
  function Ew(e6) {
    let t = e6.split("/");
    if (t.length === 0) return [];
    let [r, ...n] = t, a = r.endsWith("?"), i = r.replace(/\?$/, "");
    if (n.length === 0) return a ? [i, ""] : [i];
    let o = Ew(n.join("/")), l = [];
    return l.push(...o.map((s) => s === "" ? i : [i, s].join("/"))), a && l.push(...o), l.map((s) => e6.startsWith("/") && s === "" ? "/" : s);
  }
  function kE(e6) {
    e6.sort((t, r) => t.score !== r.score ? r.score - t.score : ME(t.routesMeta.map((n) => n.childrenIndex), r.routesMeta.map((n) => n.childrenIndex)));
  }
  function LE(e6, t) {
    let r = e6.split("/"), n = r.length;
    return r.some(Iy) && (n += NE), t && (n += SE), r.filter((a) => !Iy(a)).reduce((a, i) => a + (EE.test(i) ? RE : i === "" ? CE : DE), n);
  }
  function ME(e6, t) {
    return e6.length === t.length && e6.slice(0, -1).every((n, a) => n === t[a]) ? e6[e6.length - 1] - t[t.length - 1] : 0;
  }
  function PE(e6, t, r = false) {
    let { routesMeta: n } = e6, a = {}, i = "/", o = [];
    for (let l = 0; l < n.length; ++l) {
      let s = n[l], u = l === n.length - 1, c = i === "/" ? t : t.slice(i.length) || "/", d = { path: s.relativePath, caseSensitive: s.caseSensitive, end: u }, f = s.matcher && s.compiledParams ? Sw(d, c, s.matcher, s.compiledParams) : Ua(d, c), p = s.route;
      if (!f && u && r && !n[n.length - 1].route.index && (f = Ua({ path: s.relativePath, caseSensitive: s.caseSensitive, end: false }, c)), !f) return null;
      Object.assign(a, f.params), o.push({ params: a, pathname: nr([i, f.pathname]), pathnameBase: AE(nr([i, f.pathnameBase])), route: p }), f.pathnameBase !== "/" && (i = nr([i, f.pathnameBase]));
    }
    return o;
  }
  function Rw(e6, t = {}) {
    let r = e6;
    r.endsWith("*") && r !== "*" && !r.endsWith("/*") && (Re(false, `Route path "${r}" will be treated as if it were "${r.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/, "/*")}".`), r = r.replace(/\*$/, "/*"));
    let n = r.startsWith("/") ? "/" : "", a = (o) => o == null ? "" : typeof o == "string" ? o : String(o), i = r.split(/\/+/).map((o, l, s) => {
      if (l === s.length - 1 && o === "*") return a(t["*"]);
      let c = o.match(/^:([\w-]+)(\??)(.*)/);
      if (c) {
        let [, d, f, p] = c, v = t[d];
        return G(f === "?" || v != null, `Missing ":${d}" param`), encodeURIComponent(a(v)) + p;
      }
      return o.replace(/\?$/g, "");
    }).filter((o) => !!o);
    return n + i.join("/");
  }
  function Ua(e6, t) {
    typeof e6 == "string" && (e6 = { path: e6, caseSensitive: false, end: true });
    let [r, n] = wp(e6.path, e6.caseSensitive, e6.end);
    return Sw(e6, t, r, n);
  }
  function Sw(e6, t, r, n) {
    let a = t.match(r);
    if (!a) return null;
    let i = a[0], o = Gi(i, 1), l = a.slice(1);
    return { params: n.reduce((u, { paramName: c, isOptional: d }, f) => {
      if (c === "*") {
        let v = l[f] || "";
        o = Gi(i.slice(0, i.length - v.length), 1);
      }
      let p = l[f];
      return d && !p ? u[c] = void 0 : u[c] = (p || "").replace(/%2F/g, "/"), u;
    }, {}), pathname: i, pathnameBase: o, pattern: e6 };
  }
  function wp(e6, t = false, r = true) {
    Re(e6 === "*" || !e6.endsWith("*") || e6.endsWith("/*"), `Route path "${e6}" will be treated as if it were "${e6.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e6.replace(/\*$/, "/*")}".`);
    let n = [], a = "^" + e6.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (o, l, s, u, c) => {
      if (n.push({ paramName: l, isOptional: s != null }), s) {
        let d = c.charAt(u + o.length);
        return d && d !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    return e6.endsWith("*") ? (n.push({ paramName: "*" }), a += e6 === "*" || e6 === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : r ? a += "\\/*$" : e6 !== "" && e6 !== "/" && (a += "(?:(?=\\/|$))"), [new RegExp(a, t ? void 0 : "i"), n];
  }
  function Cw(e6) {
    try {
      return e6.split("/").map((t) => decodeURIComponent(t).replace(/\//g, "%2F")).join("/");
    } catch (t) {
      return Re(false, `The URL path "${e6}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`), e6;
    }
  }
  function Ze(e6, t) {
    if (t === "/") return e6;
    if (!e6.toLowerCase().startsWith(t.toLowerCase())) return null;
    let r = t.endsWith("/") ? t.length - 1 : t.length, n = e6.charAt(r);
    return n && n !== "/" ? null : e6.slice(r) || "/";
  }
  function _E({ basename: e6, pathname: t }) {
    return t === "/" ? e6 : nr([e6, t]);
  }
  function oc(e6, t = "/") {
    let { pathname: r, search: n = "", hash: a = "" } = typeof e6 == "string" ? Dt(e6) : e6, i;
    return r ? (r = bp(r), r.startsWith("/") || r.startsWith("\\") ? i = jy(r.substring(1), "/") : i = jy(r, t)) : i = t, { pathname: i, search: TE(n), hash: FE(a) };
  }
  function jy(e6, t) {
    let r = Gi(t).split("/");
    return e6.split("/").forEach((a) => {
      a === ".." ? r.length > 1 && r.pop() : a !== "." && r.push(a);
    }), r.length > 1 ? r.join("/") : "/";
  }
  function Qh(e6, t, r, n) {
    return `Cannot include a '${e6}' character in a manually specified \`to.${t}\` field [${JSON.stringify(n)}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
  }
  function Dw(e6) {
    return e6.filter((t, r) => r === 0 || t.route.path && t.route.path.length > 0);
  }
  function lc(e6) {
    let t = Dw(e6);
    return t.map((r, n) => n === t.length - 1 ? r.pathname : r.pathnameBase);
  }
  function Dl(e6, t, r, n = false) {
    let a;
    typeof e6 == "string" ? a = Dt(e6) : (a = { ...e6 }, G(!a.pathname || !a.pathname.includes("?"), Qh("?", "pathname", "search", a)), G(!a.pathname || !a.pathname.includes("#"), Qh("#", "pathname", "hash", a)), G(!a.search || !a.search.includes("#"), Qh("#", "search", "hash", a)));
    let i = e6 === "" || a.pathname === "", o = i ? "/" : a.pathname, l;
    if (o == null) l = r;
    else {
      let d = t.length - 1;
      if (!n && o.startsWith("..")) {
        let f = o.split("/");
        for (; f[0] === ".."; ) f.shift(), d -= 1;
        a.pathname = f.join("/");
      }
      l = d >= 0 ? t[d] : "/";
    }
    let s = oc(a, l), u = o && o !== "/" && o.endsWith("/"), c = (i || o === ".") && r.endsWith("/");
    return !s.pathname.endsWith("/") && (u || c) && (s.pathname += "/"), s;
  }
  function Gi(e6, t = 0) {
    let r = e6.length;
    for (; r > t && e6.charCodeAt(r - 1) === 47; ) r--;
    return r === e6.length ? e6 : e6.slice(0, r);
  }
  function kp(e6, t) {
    return new $E(e6, typeof t == "number" ? { status: t } : t);
  }
  function Be(e6) {
    return e6 != null && typeof e6.status == "number" && typeof e6.statusText == "string" && typeof e6.internal == "boolean" && "data" in e6;
  }
  function yn(e6) {
    let t = e6.map((r) => r.route.path).filter(Boolean);
    return nr(t) || "/";
  }
  function Lw(e6, t) {
    let r = e6;
    if (typeof r != "string" || !Sl.test(r)) return { absoluteURL: void 0, isExternal: false, to: r };
    let n = r, a = false;
    if (Nw) try {
      let i = new URL(window.location.href), o = Cl.test(r) ? new URL(yw(r, i.protocol)) : new URL(r), l = Ze(o.pathname, t);
      o.origin === i.origin && l != null ? r = l + o.search + o.hash : a = true;
    } catch {
      Re(false, `<Link to="${r}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`);
    }
    return { absoluteURL: n, isExternal: a, to: r };
  }
  function Mw(e6, t) {
    let r = { lazy: [], "lazy.loader": [], "lazy.action": [], "lazy.middleware": [], middleware: [], loader: [], action: [] };
    e6.forEach((a) => a({ id: t.id, index: t.index, path: t.path, instrument(i) {
      let o = Object.keys(r);
      for (let l of o) i[l] && r[l].push(i[l]);
    } }));
    let n = {};
    if (typeof t.lazy == "function" && r.lazy.length > 0) {
      let a = ja(r.lazy, t.lazy, () => {
      });
      a && (n.lazy = a);
    }
    if (typeof t.lazy == "object") {
      let a = t.lazy;
      ["middleware", "loader", "action"].forEach((i) => {
        let o = a[i], l = r[`lazy.${i}`];
        if (typeof o == "function" && l.length > 0) {
          let s = ja(l, o, () => {
          });
          s && (n.lazy = Object.assign(n.lazy || {}, { [i]: s }));
        }
      });
    }
    return ["loader", "action"].forEach((a) => {
      let i = t[a];
      if (typeof i == "function" && r[a].length > 0) {
        let o = i[aa] ?? i, l = ja(r[a], o, (...s) => Hy(s[0]));
        l && (a === "loader" && o.hydrate === true && (l.hydrate = true), l[aa] = o, n[a] = l);
      }
    }), t.middleware && t.middleware.length > 0 && r.middleware.length > 0 && (n.middleware = t.middleware.map((a) => {
      let i = a[aa] ?? a, o = ja(r.middleware, i, (...l) => Hy(l[0]));
      return o ? (o[aa] = i, o) : a;
    })), n;
  }
  function zE(e6, t) {
    let r = { navigate: [], fetch: [] };
    if (t.forEach((n) => n({ instrument(a) {
      let i = Object.keys(a);
      for (let o of i) a[o] && r[o].push(a[o]);
    } })), r.navigate.length > 0) {
      let n = e6.navigate[aa] ?? e6.navigate, a = ja(r.navigate, n, (...i) => {
        let [o, l] = i;
        return { to: typeof o == "number" || typeof o == "string" ? o : o ? Ue(o) : ".", ...Uy(e6, l ?? {}) };
      });
      a && (a[aa] = n, e6.navigate = a);
    }
    if (r.fetch.length > 0) {
      let n = e6.fetch[aa] ?? e6.fetch, a = ja(r.fetch, n, (...i) => {
        let [o, , l, s] = i;
        return { href: l ?? ".", fetcherKey: o, ...Uy(e6, s ?? {}) };
      });
      a && (a[aa] = n, e6.fetch = a);
    }
    return e6;
  }
  function Pw(e6, t) {
    let r = { request: [] };
    t.forEach((a) => a({ instrument(i) {
      let o = Object.keys(i);
      for (let l of o) i[l] && r[l].push(i[l]);
    } }));
    let n = e6;
    return r.request.length > 0 && (n = ja(r.request, e6, (...a) => {
      let [i, o] = a;
      return { request: Aw(i), context: o != null ? Tw(o) : o };
    })), n;
  }
  function ja(e6, t, r) {
    return e6.length === 0 ? null : async (...n) => {
      let a = await _w(e6, r(...n), () => t(...n), e6.length - 1);
      if (a.type === "error") throw a.value;
      return a.value;
    };
  }
  async function _w(e6, t, r, n) {
    let a = e6[n], i;
    if (a) {
      let o, l = async () => (o ? console.error("You cannot call instrumented handlers more than once") : o = _w(e6, t, r, n - 1), i = await o, G(i, "Expected a result"), i.type === "error" && i.value instanceof Error ? { status: "error", error: i.value } : { status: "success", error: void 0 });
      try {
        await a(l, t);
      } catch (s) {
        console.error("An instrumentation function threw an error:", s);
      }
      o || await l(), await o;
    } else try {
      i = { type: "success", value: await r() };
    } catch (o) {
      i = { type: "error", value: o };
    }
    return i || { type: "error", value: new Error("No result assigned in instrumentation chain.") };
  }
  function Hy(e6) {
    let { request: t, context: r, params: n, pattern: a } = e6;
    return { request: Aw(t), params: { ...n }, pattern: a, context: Tw(r) };
  }
  function Uy(e6, t) {
    return { currentUrl: Ue(e6.state.location), ..."formMethod" in t ? { formMethod: t.formMethod } : {}, ..."formEncType" in t ? { formEncType: t.formEncType } : {}, ..."formData" in t ? { formData: t.formData } : {}, ..."body" in t ? { body: t.body } : {} };
  }
  function Aw(e6) {
    return { method: e6.method, url: e6.url, headers: { get: (...t) => e6.headers.get(...t) } };
  }
  function Tw(e6) {
    if (IE(e6)) {
      let t = { ...e6 };
      return Object.freeze(t), t;
    } else return { get: (t) => e6.get(t) };
  }
  function IE(e6) {
    if (e6 === null || typeof e6 != "object") return false;
    let t = Object.getPrototypeOf(e6);
    return t === Object.prototype || t === null || Object.getOwnPropertyNames(t).sort().join("\0") === OE;
  }
  function Rp(e6) {
    if (e6.createURL) return e6.createURL("/");
    try {
      return new URL(e6.createHref("/"), By);
    } catch {
      return By;
    }
  }
  function Zh(e6, t) {
    return e6.origin === t.origin && (e6.origin !== "null" || e6.protocol === t.protocol && e6.host === t.host);
  }
  function jE(e6, t) {
    if (e6.startsWith("//")) return true;
    let r = t.protocol.toLowerCase();
    return e6.toLowerCase().startsWith(r) ? t.host === "" || e6.slice(r.length).startsWith("//") : false;
  }
  function Ha(e6, t, r, n) {
    let a = null;
    try {
      a = e6 == null ? null : new URL(e6, r);
    } catch {
    }
    let i = new URL(t, r), o = a != null && !Zh(a, r), l = !Zh(i, r);
    if (n === "reject") {
      if (o || l) throw new Error("External navigation is not allowed");
    } else if (l && (a == null || !jE(e6, a) || !Zh(a, i))) throw new Error("External navigation is not allowed");
  }
  function Va(e6) {
    let t = e6.window ? e6.window : typeof window < "u" ? window : void 0, r = typeof t < "u" && typeof t.document < "u" && typeof t.document.createElement < "u";
    G(e6.routes.length > 0, "You must provide a non-empty routes array to createRouter");
    let n = e6.hydrationRouteProperties || [], a = e6.mapRouteProperties || zw, i = a;
    if (e6.instrumentations) {
      let E = e6.instrumentations;
      i = (C) => ({ ...a(C), ...Mw(E.map((M) => M.route).filter(Boolean), C) });
    }
    let o = {}, l = new WE(bn(e6.routes, i, void 0, o)), s = e6.basename || "/";
    s.startsWith("/") || (s = `/${s}`);
    let u = e6.dataStrategy || QE, c = { ...e6.future }, d = null, f = /* @__PURE__ */ new Set(), p = null, v = null, y = null, g = null, m = e6.hydrationData != null, h = St(l.activeRoutes, e6.history.location, s, false, l.branches), w = false, b = null, k, L;
    if (h == null && !e6.patchRoutesOnNavigation) {
      let E = Qe(404, { pathname: e6.history.location.pathname }), { matches: C, route: M } = Bi(l.activeRoutes);
      k = true, L = !k, h = C, b = { [M.id]: E };
    } else if (h && !e6.hydrationData && ps(h, l.activeRoutes, e6.history.location.pathname).active && (h = null), h) if (h.some((E) => E.route.lazy)) k = false, L = !k;
    else if (!h.some((E) => Dp(E.route))) k = true, L = !k;
    else {
      let E = e6.hydrationData ? e6.hydrationData.loaderData : null, C = e6.hydrationData ? e6.hydrationData.errors : null, M = h;
      if (C) {
        let F = h.findIndex(($) => C[$.route.id] !== void 0);
        M = M.slice(0, F + 1);
      }
      L = false, k = true, M.forEach((F) => {
        let $ = jw(F.route, E, C);
        L = L || $.renderFallback, k = k && !$.shouldLoad;
      });
    }
    else {
      k = false, L = !k, h = [];
      let E = ps(null, l.activeRoutes, e6.history.location.pathname);
      E.active && E.matches && (w = true, h = E.matches);
    }
    let D, x = { historyAction: e6.history.action, location: e6.history.location, matches: h, initialized: k, renderFallback: L, navigation: Vi, restoreScrollPosition: e6.hydrationData != null ? false : null, preventScrollReset: false, revalidation: "idle", loaderData: e6.hydrationData && e6.hydrationData.loaderData || {}, actionData: e6.hydrationData && e6.hydrationData.actionData || null, errors: e6.hydrationData && e6.hydrationData.errors || b, fetchers: /* @__PURE__ */ new Map(), blockers: /* @__PURE__ */ new Map() }, S = "POP", N = null, A = false, P, _ = false, I = /* @__PURE__ */ new Map(), re = null, Q = false, oe = false, _e = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Map(), Ye = 0, Ae = -1, Er = /* @__PURE__ */ new Map(), yt = /* @__PURE__ */ new Set(), ir = /* @__PURE__ */ new Map(), or = /* @__PURE__ */ new Map(), Xt = /* @__PURE__ */ new Set(), xa = /* @__PURE__ */ new Map(), fs, xo = null;
    function k3() {
      if (d = e6.history.listen(({ action: E, location: C, delta: M }) => {
        if (fs) {
          fs(), fs = void 0;
          return;
        }
        Re(xa.size === 0 || M != null, "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.");
        let F = qm({ currentLocation: x.location, nextLocation: C, historyAction: E });
        if (F && M != null) {
          let $ = new Promise((Z) => {
            fs = Z;
          });
          e6.history.go(M * -1), hs(F, { state: "blocked", location: C, proceed() {
            hs(F, { state: "proceeding", proceed: void 0, reset: void 0, location: C }), $.then(() => e6.history.go(M));
          }, reset() {
            let Z = new Map(x.blockers);
            Z.set(F, vn), wt({ blockers: Z });
          } }), N?.resolve(), N = null;
          return;
        }
        return ba(E, C);
      }), r) {
        aR(t, I);
        let E = () => iR(t, I);
        t.addEventListener("pagehide", E), re = () => t.removeEventListener("pagehide", E);
      }
      return x.initialized || ba("POP", x.location, { initialHydration: true }), D;
    }
    function E3() {
      d && d(), re && re(), f.clear(), P && P.abort(), x.fetchers.forEach((E, C) => Cd(x.fetchers, C)), x.blockers.forEach((E, C) => Ym(C));
    }
    function R3(E) {
      if (f.add(E), p) {
        let { newErrors: C } = p;
        p = null, E(x, { deletedFetchers: [], newErrors: C, viewTransitionOpts: void 0, flushSync: false });
      }
      return () => f.delete(E);
    }
    function wt(E, C = {}) {
      E.matches && (E.matches = E.matches.map(($) => {
        let Z = o[$.route.id], q = $.route;
        return q.element !== Z.element || q.errorElement !== Z.errorElement || q.hydrateFallbackElement !== Z.hydrateFallbackElement ? { ...$, route: Z } : $;
      })), x = { ...x, ...E };
      let M = [], F = [];
      x.fetchers.forEach(($, Z) => {
        $.state === "idle" && (Xt.has(Z) ? M.push(Z) : F.push(Z));
      }), Xt.forEach(($) => {
        !x.fetchers.has($) && !le.has($) && M.push($);
      }), f.size === 0 && (p = { newErrors: E.errors ?? null }), [...f].forEach(($) => $(x, { deletedFetchers: M, newErrors: E.errors ?? null, viewTransitionOpts: C.viewTransitionOpts, flushSync: C.flushSync === true })), M.forEach(($) => Cd(x.fetchers, $)), F.forEach(($) => x.fetchers.delete($));
    }
    function si(E, C, { flushSync: M } = {}) {
      let F = x.actionData != null && x.navigation.formMethod != null && Ge(x.navigation.formMethod) && x.navigation.state === "loading" && E.state?._isRedirect !== true, $;
      C.actionData ? Object.keys(C.actionData).length > 0 ? $ = C.actionData : $ = null : F ? $ = x.actionData : $ = null;
      let Z = C.loaderData ? rw(x.loaderData, C.loaderData, C.matches || [], C.errors) : x.loaderData, q = x.blockers;
      q.size > 0 && (q = new Map(q), q.forEach((ee, se) => q.set(se, vn)));
      let J = Q ? false : Km(E, C.matches || x.matches), Y = A === true || x.navigation.formMethod != null && Ge(x.navigation.formMethod) && E.state?._isRedirect !== true;
      l.commitHmrRoutes(), Q || S === "POP" || (S === "PUSH" ? e6.history.push(E, E.state) : S === "REPLACE" && e6.history.replace(E, E.state));
      let ne;
      if (S === "POP") {
        let ee = I.get(x.location.pathname);
        ee && ee.has(E.pathname) ? ne = { currentLocation: x.location, nextLocation: E } : I.has(E.pathname) && (ne = { currentLocation: E, nextLocation: x.location });
      } else if (_) {
        let ee = I.get(x.location.pathname);
        ee ? ee.add(E.pathname) : (ee = /* @__PURE__ */ new Set([E.pathname]), I.set(x.location.pathname, ee)), ne = { currentLocation: x.location, nextLocation: E };
      }
      wt({ ...C, actionData: $, loaderData: Z, historyAction: S, location: E, initialized: true, renderFallback: false, navigation: Vi, revalidation: "idle", restoreScrollPosition: J, preventScrollReset: Y, blockers: q }, { viewTransitionOpts: ne, flushSync: M === true }), S = "POP", A = false, _ = false, Q = false, oe = false, N?.resolve(), N = null, xo?.resolve(), xo = null;
    }
    async function jm(E, C) {
      if (N?.resolve(), N = null, typeof E == "number") {
        N || (N = iw());
        let Ee = N.promise;
        return e6.history.go(E), Ee;
      }
      let M = ip(x.location, x.matches, s, E, C?.fromRouteId, C?.relative), { path: F, submission: $, error: Z } = Yy(false, M, C), q;
      if (C?.mask) {
        let Ee = typeof C.mask == "string" ? Dt(C.mask) : { ...x.location.mask, ...C.mask };
        if (q = { pathname: Ee.pathname ?? "", search: Ee.search ?? "", hash: Ee.hash ?? "" }, Cl.test(q.pathname)) throw new Error("External navigation is not allowed");
        q.pathname.startsWith("\\") && (q.pathname = q.pathname.replace(/^\\+/, "/")), Ha(typeof C.mask == "string" ? C.mask : Ue(C.mask), Ue(q), e6.history.createURL("/"), "reject");
      }
      let J = x.location, Y = xn(J, F, C && C.state, void 0, q);
      Y = { ...Y, ...e6.history.encodeLocation(Y) }, Ha(E == null ? e6.history.createHref(x.location) : typeof E == "string" ? E : Ue(E), e6.history.createHref(Y.mask || Y), e6.history.createURL("/"), "reject");
      let ne = C && C.replace != null ? C.replace : void 0, ee = "PUSH";
      ne === true ? ee = "REPLACE" : ne === false || $ != null && Ge($.formMethod) && $.formAction === x.location.pathname + x.location.search && (ee = "REPLACE");
      let se = C && "preventScrollReset" in C ? C.preventScrollReset === true : void 0, ie = (C && C.flushSync) === true, ye = qm({ currentLocation: J, nextLocation: Y, historyAction: ee });
      if (ye) {
        hs(ye, { state: "blocked", location: Y, proceed() {
          hs(ye, { state: "proceeding", proceed: void 0, reset: void 0, location: Y }), jm(E, C);
        }, reset() {
          let Ee = new Map(x.blockers);
          Ee.set(ye, vn), wt({ blockers: Ee });
        } });
        return;
      }
      await ba(ee, Y, { submission: $, pendingError: Z, preventScrollReset: se, replace: C && C.replace, enableViewTransition: C && C.viewTransition, flushSync: ie, callSiteDefaultShouldRevalidate: C && C.defaultShouldRevalidate });
    }
    function S3() {
      xo || (xo = iw()), Sd(), wt({ revalidation: "loading" });
      let E = xo.promise;
      return x.navigation.state === "submitting" ? E : x.navigation.state === "idle" ? (ba(x.historyAction, x.location, { startUninterruptedRevalidation: true }), E) : (ba(S || x.historyAction, x.navigation.location, { overrideNavigation: x.navigation, enableViewTransition: _ === true }), E);
    }
    async function ba(E, C, M) {
      P && P.abort(), P = null, S = E, Q = (M && M.startUninterruptedRevalidation) === true, z3(x.location, x.matches), A = (M && M.preventScrollReset) === true, _ = (M && M.enableViewTransition) === true;
      let F = l.activeRoutes, $ = M?.initialHydration && x.matches && x.matches.length > 0 && !w ? x.matches : St(F, C, s, false, l.branches), Z = (M && M.flushSync) === true;
      if ($ && x.initialized && !oe && eR(x.location, C) && !(M && M.submission && Ge(M.submission.formMethod))) {
        si(C, { matches: $ }, { flushSync: Z });
        return;
      }
      let q = ps($, F, C.pathname);
      if (q.active && q.matches && ($ = q.matches), !$) {
        let { error: xe, notFoundMatches: we, route: Ht } = Dd(C.pathname);
        si(C, { matches: we, loaderData: {}, errors: { [Ht.id]: xe } }, { flushSync: Z });
        return;
      }
      let J = M && M.overrideNavigation ? { ...M.overrideNavigation, matches: $, historyAction: E } : void 0;
      P = new AbortController();
      let Y = Ui(e6.history, C, P.signal, M && M.submission), ne = e6.getContext ? await e6.getContext() : new yr(), ee;
      if (M && M.pendingError) ee = [vr($).route.id, { type: "error", error: M.pendingError }];
      else if (M && M.submission && Ge(M.submission.formMethod)) {
        let xe = await C3(Y, C, M.submission, $, E, ne, q.active, M && M.initialHydration === true, { replace: M.replace, flushSync: Z });
        if (xe.shortCircuited) return;
        if (xe.pendingActionResult) {
          let [we, Ht] = xe.pendingActionResult;
          if (ot(Ht) && Be(Ht.error) && Ht.error.status === 404) {
            P = null, si(C, { matches: xe.matches, loaderData: {}, errors: { [we]: Ht.error } });
            return;
          }
        }
        $ = xe.matches || $, ee = xe.pendingActionResult, J = Jh(C, $, E, M.submission), Z = false, q.active = false, Y = Ui(e6.history, Y.url, Y.signal);
      }
      let { shortCircuited: se, matches: ie, loaderData: ye, errors: Ee, workingFetchers: et } = await D3(Y, C, $, E, ne, q.active, J, M && M.submission, M && M.fetcherSubmission, M && M.replace, M && M.initialHydration === true, Z, ee, M && M.callSiteDefaultShouldRevalidate);
      se || (P = null, si(C, { matches: ie || $, ...nw(ee), loaderData: ye, errors: Ee, ...et ? { fetchers: et } : {} }));
    }
    async function C3(E, C, M, F, $, Z, q, J, Y = {}) {
      Sd();
      let ne = rR(C, F, $, M);
      if (wt({ navigation: ne }, { flushSync: Y.flushSync === true }), q) {
        let ie = await ms(F, C.pathname, E.signal);
        if (ie.type === "aborted") return { shortCircuited: true };
        if (ie.type === "error") {
          if (ie.partialMatches.length === 0) {
            let { matches: Ee, route: et } = Bi(l.activeRoutes);
            return { matches: Ee, pendingActionResult: [et.id, { type: "error", error: ie.error }] };
          }
          let ye = vr(ie.partialMatches).route.id;
          return { matches: ie.partialMatches, pendingActionResult: [ye, { type: "error", error: ie.error }] };
        } else if (ie.matches) F = ie.matches;
        else {
          let { notFoundMatches: ye, error: Ee, route: et } = Dd(C.pathname);
          return { matches: ye, pendingActionResult: [et.id, { type: "error", error: Ee }] };
        }
      }
      let ee, se = Wi(F, C);
      if (!se.route.action && !se.route.lazy) ee = { type: "error", error: Qe(405, { method: E.method, pathname: C.pathname, routeId: se.route.id }) };
      else {
        let ie = oa(i, o, E, C, F, se, J ? [] : n, Z), ye = await bo(E, C, ie, Z, null);
        if (ee = ye[se.route.id], !ee) {
          for (let Ee of F) if (ye[Ee.route.id]) {
            ee = ye[Ee.route.id];
            break;
          }
        }
        if (E.signal.aborted) return { shortCircuited: true };
      }
      if (ia(ee)) {
        let ie;
        return Y && Y.replace != null ? ie = Y.replace : ie = Jy(ee.response.headers.get("Location"), new URL(E.url), s, e6.history) === x.location.pathname + x.location.search, await ka(E, ee, true, { submission: M, replace: ie }), { shortCircuited: true };
      }
      if (ot(ee)) {
        let ie = vr(F, se.route.id);
        return (Y && Y.replace) !== true && (S = "PUSH"), { matches: F, pendingActionResult: [ie.route.id, ee, se.route.id] };
      }
      return { matches: F, pendingActionResult: [se.route.id, ee] };
    }
    async function D3(E, C, M, F, $, Z, q, J, Y, ne, ee, se, ie, ye) {
      let Ee = q || Jh(C, M, F, J), et = J || Y || aw(Ee), xe = !Q && !ee;
      if (Z) {
        if (xe) {
          let Bt = Hm(ie);
          wt({ navigation: Ee, ...Bt !== void 0 ? { actionData: Bt } : {} }, { flushSync: se });
        }
        let pe = await ms(M, C.pathname, E.signal);
        if (pe.type === "aborted") return { shortCircuited: true };
        if (pe.type === "error") {
          if (pe.partialMatches.length === 0) {
            let { matches: jr, route: on } = Bi(l.activeRoutes);
            return { matches: jr, loaderData: {}, errors: { [on.id]: pe.error } };
          }
          let Bt = vr(pe.partialMatches).route.id;
          return { matches: pe.partialMatches, loaderData: {}, errors: { [Bt]: pe.error } };
        } else if (pe.matches) M = pe.matches;
        else {
          let { error: Bt, notFoundMatches: jr, route: on } = Dd(C.pathname);
          return { matches: jr, loaderData: {}, errors: { [on.id]: Bt } };
        }
      }
      let we = l.activeRoutes, { dsMatches: Ht, revalidatingFetchers: Ut } = qy(E, $, i, o, e6.history, x, M, et, C, ee ? [] : n, ee === true, oe, _e, Xt, ir, yt, we, s, e6.patchRoutesOnNavigation != null, l.branches, ie, ye);
      if (Ae = ++Ye, !e6.dataStrategy && !Ht.some((pe) => pe.shouldLoad) && !Ht.some((pe) => pe.route.middleware && pe.route.middleware.length > 0) && Ut.length === 0) {
        let pe = new Map(x.fetchers), Bt = Vm(pe);
        return si(C, { matches: M, loaderData: {}, errors: ie && ot(ie[1]) ? { [ie[0]]: ie[1].error } : null, ...nw(ie), ...Bt ? { fetchers: pe } : {} }, { flushSync: se }), { shortCircuited: true };
      }
      if (xe) {
        let pe = {};
        if (!Z) {
          pe.navigation = Ee;
          let Bt = Hm(ie);
          Bt !== void 0 && (pe.actionData = Bt);
        }
        Ut.length > 0 && (pe.fetchers = N3(Ut)), wt(pe, { flushSync: se });
      }
      Ut.forEach((pe) => {
        an(pe.key), pe.controller && le.set(pe.key, pe.controller);
      });
      let ko = () => Ut.forEach((pe) => an(pe.key));
      P && P.signal.addEventListener("abort", ko);
      let { loaderResults: _n, fetcherResults: ui } = await Um(Ht, Ut, E, C, $);
      if (E.signal.aborted) return { shortCircuited: true };
      P && P.signal.removeEventListener("abort", ko), Ut.forEach((pe) => le.delete(pe.key));
      let An = Uu(_n);
      if (An) return await ka(E, An.result, true, { replace: ne }), { shortCircuited: true };
      if (An = Uu(ui), An) return yt.add(An.key), await ka(E, An.result, true, { replace: ne }), { shortCircuited: true };
      let Ir = new Map(x.fetchers), { loaderData: Nd, errors: Tn } = tw(x, M, _n, ie, Ut, ui, Ir);
      ee && x.errors && (Tn = { ...x.errors, ...Tn });
      let gs = Vm(Ir), vs = Wm(Ae, Ir), ys = gs || vs || Ut.length > 0;
      return { matches: M, loaderData: Nd, errors: Tn, ...ys ? { workingFetchers: Ir } : {} };
    }
    function Hm(E) {
      if (E && !ot(E[1])) return { [E[0]]: E[1].data };
      if (x.actionData) return Object.keys(x.actionData).length === 0 ? null : x.actionData;
    }
    function N3(E) {
      let C = new Map(x.fetchers);
      return E.forEach((M) => {
        let F = C.get(M.key), $ = gl(void 0, F ? F.data : void 0);
        C.set(M.key, $);
      }), C;
    }
    async function L3(E, C, M, F) {
      an(E);
      let $ = (F && F.flushSync) === true, Z = l.activeRoutes, q = ip(x.location, x.matches, s, M, C, F?.relative), J = St(Z, q, s, false, l.branches), Y = ps(J, Z, q);
      if (Y.active && Y.matches && (J = Y.matches), !J) {
        nn(E, C, Qe(404, { pathname: q }), { flushSync: $ });
        return;
      }
      let { path: ne, submission: ee, error: se } = Yy(true, q, F);
      if (se) {
        nn(E, C, se, { flushSync: $ });
        return;
      }
      let ie = e6.getContext ? await e6.getContext() : new yr(), ye = (F && F.preventScrollReset) === true;
      if (ee && Ge(ee.formMethod)) {
        await M3(E, C, ne, J, ie, Y.active, $, ye, ee, F && F.defaultShouldRevalidate);
        return;
      }
      ir.set(E, { routeId: C, path: ne }), await P3(E, C, ne, J, ie, Y.active, $, ye, ee);
    }
    async function M3(E, C, M, F, $, Z, q, J, Y, ne) {
      Sd(), ir.delete(E);
      let ee = x.fetchers.get(E);
      rn(E, nR(Y, ee), { flushSync: q });
      let se = new AbortController(), ie = Ui(e6.history, M, se.signal, Y);
      if (Z) {
        let Te = await ms(F, new URL(ie.url).pathname, ie.signal, E);
        if (Te.type === "aborted") return;
        if (Te.type === "error") {
          nn(E, C, Te.error, { flushSync: q });
          return;
        } else if (Te.matches) F = Te.matches;
        else {
          nn(E, C, Qe(404, { pathname: M }), { flushSync: q });
          return;
        }
      }
      let ye = Wi(F, M);
      if (!ye.route.action && !ye.route.lazy) {
        let Te = Qe(405, { method: Y.formMethod, pathname: M, routeId: C });
        nn(E, C, Te, { flushSync: q });
        return;
      }
      le.set(E, se);
      let Ee = Ye, et = oa(i, o, ie, M, F, ye, n, $), xe = await bo(ie, M, et, $, E), we = xe[ye.route.id];
      if (!we) {
        for (let Te of et) if (xe[Te.route.id]) {
          we = xe[Te.route.id];
          break;
        }
      }
      if (ie.signal.aborted) {
        le.get(E) === se && le.delete(E);
        return;
      }
      if (Xt.has(E)) {
        if (ia(we) || ot(we)) {
          rn(E, Gr(void 0));
          return;
        }
      } else {
        if (ia(we)) if (le.delete(E), Ae > Ee) {
          rn(E, Gr(void 0));
          return;
        } else return yt.add(E), rn(E, gl(Y)), ka(ie, we, false, { fetcherSubmission: Y, preventScrollReset: J });
        if (ot(we)) {
          nn(E, C, we.error);
          return;
        }
      }
      let Ht = x.navigation.location || x.location, Ut = Ui(e6.history, Ht, se.signal), ko = l.activeRoutes, _n = x.navigation.state !== "idle" ? St(ko, x.navigation.location, s, false, l.branches) : x.matches;
      G(_n, "Didn't find any matches after fetcher action");
      let ui = ++Ye;
      Er.set(E, ui);
      let { dsMatches: An, revalidatingFetchers: Ir } = qy(Ut, $, i, o, e6.history, x, _n, Y, Ht, n, false, oe, _e, Xt, ir, yt, ko, s, e6.patchRoutesOnNavigation != null, l.branches, [ye.route.id, we], ne), Nd = gl(Y, we.data), Tn = new Map(x.fetchers);
      Tn.set(E, Nd), Ir.filter((Te) => Te.key !== E).forEach((Te) => {
        let Ea = Te.key, Zm = Tn.get(Ea), j3 = gl(void 0, Zm ? Zm.data : void 0);
        Tn.set(Ea, j3), an(Ea), Te.controller && le.set(Ea, Te.controller);
      }), wt({ fetchers: Tn });
      let gs = () => Ir.forEach((Te) => an(Te.key));
      se.signal.addEventListener("abort", gs);
      let { loaderResults: vs, fetcherResults: ys } = await Um(An, Ir, Ut, Ht, $);
      if (se.signal.aborted) return;
      se.signal.removeEventListener("abort", gs), Er.delete(E), le.delete(E), Ir.forEach((Te) => le.delete(Te.key));
      let pe = x.fetchers.has(E), Bt = (Te) => {
        if (!pe) return Te;
        let Ea = new Map(Te.fetchers);
        return Ea.set(E, Gr(we.data)), { ...Te, fetchers: Ea };
      }, jr = Uu(vs);
      if (jr) return x = Bt(x), ka(Ut, jr.result, false, { preventScrollReset: J });
      if (jr = Uu(ys), jr) return yt.add(jr.key), x = Bt(x), ka(Ut, jr.result, false, { preventScrollReset: J });
      let on = new Map(x.fetchers);
      pe && on.set(E, Gr(we.data));
      let { loaderData: Qm, errors: Ld } = tw(x, _n, vs, void 0, Ir, ys, on);
      Wm(ui, on), x.navigation.state === "loading" && ui > Ae ? (G(S, "Expected pending action"), P && P.abort(), si(x.navigation.location, { matches: _n, loaderData: Qm, errors: Ld, fetchers: on })) : (wt({ errors: Ld, loaderData: rw(x.loaderData, Qm, _n, Ld), fetchers: on }), oe = false);
    }
    async function P3(E, C, M, F, $, Z, q, J, Y) {
      let ne = x.fetchers.get(E);
      rn(E, gl(Y, ne ? ne.data : void 0), { flushSync: q });
      let ee = new AbortController(), se = Ui(e6.history, M, ee.signal);
      if (Z) {
        let we = await ms(F, new URL(se.url).pathname, se.signal, E);
        if (we.type === "aborted") return;
        if (we.type === "error") {
          nn(E, C, we.error, { flushSync: q });
          return;
        } else if (we.matches) F = we.matches;
        else {
          nn(E, C, Qe(404, { pathname: M }), { flushSync: q });
          return;
        }
      }
      let ie = Wi(F, M);
      le.set(E, ee);
      let ye = Ye, Ee = oa(i, o, se, M, F, ie, n, $), et = await bo(se, M, Ee, $, E), xe = et[ie.route.id];
      if (!xe) {
        for (let we of F) if (et[we.route.id]) {
          xe = et[we.route.id];
          break;
        }
      }
      if (le.get(E) === ee && le.delete(E), !se.signal.aborted) {
        if (Xt.has(E)) {
          rn(E, Gr(void 0));
          return;
        }
        if (ia(xe)) if (Ae > ye) {
          rn(E, Gr(void 0));
          return;
        } else {
          yt.add(E), await ka(se, xe, false, { preventScrollReset: J });
          return;
        }
        if (ot(xe)) {
          nn(E, C, xe.error);
          return;
        }
        rn(E, Gr(xe.data));
      }
    }
    async function ka(E, C, M, { submission: F, fetcherSubmission: $, preventScrollReset: Z, replace: q } = {}) {
      M || (N?.resolve(), N = null), C.response.headers.has("X-Remix-Revalidate") && (oe = true);
      let J = C.response.headers.get("Location");
      G(J, "Expected a Location header on the redirect Response");
      let Y = J, ne = new URL(E.url);
      J = Jy(J, ne, s, e6.history), Ha(Y, J, ne, "allow-explicit");
      let ee = xn(x.location, J, { _isRedirect: true });
      if (r) {
        let xe = false;
        if (C.response.headers.has("X-Remix-Reload-Document")) xe = true;
        else if (xp(J)) {
          let we = xw(t, J, true);
          xe = we.origin !== t.location.origin || Ze(we.pathname, s) == null;
        }
        if (xe) {
          q ? t.location.replace(J) : t.location.assign(J);
          return;
        }
      }
      P = null;
      let se = q === true || C.response.headers.has("X-Remix-Replace") ? "REPLACE" : "PUSH", { formMethod: ie, formAction: ye, formEncType: Ee } = x.navigation;
      !F && !$ && ie && ye && Ee && (F = aw(x.navigation));
      let et = F || $;
      if (VE.has(C.response.status) && et && Ge(et.formMethod)) await ba(se, ee, { submission: { ...et, formAction: J }, preventScrollReset: Z || A, enableViewTransition: M ? _ : void 0 });
      else {
        let xe = Jh(ee, [], se, F);
        await ba(se, ee, { overrideNavigation: xe, fetcherSubmission: $, preventScrollReset: Z || A, enableViewTransition: M ? _ : void 0 });
      }
    }
    async function bo(E, C, M, F, $) {
      let Z, q = {};
      try {
        Z = await Yw(u, E, C, M, $, F, false);
      } catch (J) {
        return M.filter((Y) => Y.shouldLoad).forEach((Y) => {
          q[Y.route.id] = { type: "error", error: J };
        }), q;
      }
      if (E.signal.aborted) return q;
      if (!Ge(E.method)) for (let J of M) {
        if (Z[J.route.id]?.type === "error") break;
        !Z.hasOwnProperty(J.route.id) && !x.loaderData.hasOwnProperty(J.route.id) && (!x.errors || !x.errors.hasOwnProperty(J.route.id)) && J.shouldCallHandler() && (Z[J.route.id] = { type: "error", result: new Error(`No result returned from dataStrategy for route ${J.route.id}`) });
      }
      for (let [J, Y] of Object.entries(Z)) if (e2(Y)) {
        let ne = Y.result;
        q[J] = { type: "redirect", response: Kw(ne, E, J, M, s) };
      } else q[J] = await Gw(Y);
      return q;
    }
    async function Um(E, C, M, F, $) {
      let Z = bo(M, F, E, $, null), q = Promise.all(C.map(async (ne) => {
        if (ne.matches && ne.match && ne.request && ne.controller) {
          let se = (await bo(ne.request, ne.path, ne.matches, $, ne.key))[ne.match.route.id];
          return { [ne.key]: se };
        } else return Promise.resolve({ [ne.key]: { type: "error", error: Qe(404, { pathname: ne.path }) } });
      })), J = await Z, Y = (await q).reduce((ne, ee) => Object.assign(ne, ee), {});
      return { loaderResults: J, fetcherResults: Y };
    }
    function Sd() {
      oe = true, ir.forEach((E, C) => {
        le.has(C) && _e.add(C), an(C);
      });
    }
    function rn(E, C, M = {}) {
      let F = new Map(x.fetchers);
      F.set(E, C), wt({ fetchers: F }, { flushSync: (M && M.flushSync) === true });
    }
    function nn(E, C, M, F = {}) {
      let $ = vr(x.matches, C), Z = new Map(x.fetchers);
      Cd(Z, E), wt({ errors: { [$.route.id]: M }, fetchers: Z }, { flushSync: (F && F.flushSync) === true });
    }
    function _3(E) {
      return or.set(E, (or.get(E) || 0) + 1), Xt.has(E) && Xt.delete(E), x.fetchers.get(E) || Nl;
    }
    function A3(E, C) {
      an(E, C?.reason), rn(E, Gr(null));
    }
    function Cd(E, C) {
      let M = x.fetchers.get(C);
      le.has(C) && !(M && M.state === "loading" && Er.has(C)) && an(C), ir.delete(C), Er.delete(C), yt.delete(C), Xt.delete(C), _e.delete(C), E.delete(C);
    }
    function T3(E) {
      let C = (or.get(E) || 0) - 1;
      C <= 0 ? (or.delete(E), Xt.add(E)) : or.set(E, C), wt({ fetchers: new Map(x.fetchers) });
    }
    function an(E, C) {
      let M = le.get(E);
      M && (M.abort(C), le.delete(E));
    }
    function Bm(E, C) {
      for (let M of E) {
        let F = C.get(M);
        G(F, `Expected fetcher: ${M}`);
        let $ = Gr(F.data);
        C.set(M, $);
      }
    }
    function Vm(E) {
      let C = [], M = false;
      for (let F of yt) {
        let $ = E.get(F);
        G($, `Expected fetcher: ${F}`), $.state === "loading" && (yt.delete(F), C.push(F), M = true);
      }
      return Bm(C, E), M;
    }
    function Wm(E, C) {
      let M = [];
      for (let [F, $] of Er) if ($ < E) {
        let Z = C.get(F);
        G(Z, `Expected fetcher: ${F}`), Z.state === "loading" && (an(F), Er.delete(F), M.push(F));
      }
      return Bm(M, C), M.length > 0;
    }
    function F3(E, C) {
      let M = x.blockers.get(E) || vn;
      return xa.get(E) !== C && xa.set(E, C), M;
    }
    function Ym(E) {
      x.blockers.delete(E), xa.delete(E);
    }
    function hs(E, C) {
      let M = x.blockers.get(E) || vn;
      G(M.state === "unblocked" && C.state === "blocked" || M.state === "blocked" && C.state === "blocked" || M.state === "blocked" && C.state === "proceeding" || M.state === "blocked" && C.state === "unblocked" || M.state === "proceeding" && C.state === "unblocked", `Invalid blocker state transition: ${M.state} -> ${C.state}`);
      let F = new Map(x.blockers);
      F.set(E, C), wt({ blockers: F });
    }
    function qm({ currentLocation: E, nextLocation: C, historyAction: M }) {
      if (xa.size === 0) return;
      xa.size > 1 && Re(false, "A router only supports one blocker at a time");
      let F = Array.from(xa.entries()), [$, Z] = F[F.length - 1], q = x.blockers.get($);
      if (!(q && q.state === "proceeding") && Z({ currentLocation: E, nextLocation: C, historyAction: M })) return $;
    }
    function Dd(E) {
      let C = Qe(404, { pathname: E }), M = l.activeRoutes, { matches: F, route: $ } = Bi(M);
      return { notFoundMatches: F, route: $, error: C };
    }
    function $3(E, C, M) {
      if (v = E, g = C, y = M || null, !m && x.navigation === Vi) {
        m = true;
        let F = Km(x.location, x.matches);
        F != null && wt({ restoreScrollPosition: F });
      }
      return () => {
        v = null, g = null, y = null;
      };
    }
    function Gm(E, C) {
      return y && y(E, C.map((F) => bw(F, x.loaderData))) || E.key;
    }
    function z3(E, C) {
      if (v && g) {
        let M = Gm(E, C);
        v[M] = g();
      }
    }
    function Km(E, C) {
      if (v) {
        let M = Gm(E, C), F = v[M];
        if (typeof F == "number") return F;
      }
      return null;
    }
    function ps(E, C, M) {
      if (e6.patchRoutesOnNavigation) {
        let F = l.branches;
        if (E) {
          if (Object.keys(E[0].params).length > 0) return { active: true, matches: St(C, M, s, true, F) };
        } else return { active: true, matches: St(C, M, s, true, F) || [] };
      }
      return { active: false, matches: null };
    }
    async function ms(E, C, M, F) {
      if (!e6.patchRoutesOnNavigation) return { type: "success", matches: E };
      let $ = E;
      for (; ; ) {
        let Z = o;
        try {
          await e6.patchRoutesOnNavigation({ signal: M, path: C, matches: $, fetcherKey: F, patch: (ne, ee) => {
            M.aborted || Gy(ne, ee, l, Z, i, false);
          } });
        } catch (ne) {
          return { type: "error", error: ne, partialMatches: $ };
        }
        if (M.aborted) return { type: "aborted" };
        let q = l.branches, J = St(l.activeRoutes, C, s, false, q), Y = null;
        if (J) {
          if (Object.keys(J[0].params).length === 0) return { type: "success", matches: J };
          if (Y = St(l.activeRoutes, C, s, true, q), !(Y && $.length < Y.length && Xm($, Y.slice(0, $.length)))) return { type: "success", matches: J };
        }
        if (Y || (Y = St(l.activeRoutes, C, s, true, q)), !Y || Xm($, Y)) return { type: "success", matches: null };
        $ = Y;
      }
    }
    function Xm(E, C) {
      return E.length === C.length && E.every((M, F) => M.route.id === C[F].route.id);
    }
    function O3(E) {
      o = {}, l.setHmrRoutes(bn(E, i, void 0, o));
    }
    function I3(E, C, M = false) {
      Gy(E, C, l, o, i, M), l.hasHMRRoutes || wt({});
    }
    return D = { get basename() {
      return s;
    }, get future() {
      return c;
    }, get state() {
      return x;
    }, get routes() {
      return l.stableRoutes;
    }, get branches() {
      return l.branches;
    }, get manifest() {
      return o;
    }, get window() {
      return t;
    }, initialize: k3, subscribe: R3, enableScrollRestoration: $3, navigate: jm, fetch: L3, revalidate: S3, createHref: (E) => e6.history.createHref(E), createURL: (E) => e6.history.createURL(E), encodeLocation: (E) => e6.history.encodeLocation(E), getFetcher: _3, resetFetcher: A3, deleteFetcher: T3, dispose: E3, getBlocker: F3, deleteBlocker: Ym, patchRoutes: I3, _internalFetchControllers: le, _internalSetRoutes: O3, _internalSetStateDoNotUseOrYouWillBreakYourApp(E) {
      wt(E);
    } }, e6.instrumentations && (D = zE(D, e6.instrumentations.map((E) => E.router).filter(Boolean))), D;
  }
  function Sp(e6, t) {
    G(e6.length > 0, "You must provide a non-empty routes array to createStaticHandler");
    let r = {}, n = (t ? t.basename : null) || "/", a = t?.mapRouteProperties || zw, i = a, o = { ...t?.future };
    if (t?.instrumentations) {
      let y = t.instrumentations;
      i = (g) => ({ ...a(g), ...Mw(y.map((m) => m.route).filter(Boolean), g) });
    }
    let l = bn(e6, i, void 0, r), s = xl(l);
    async function u(y, { requestContext: g, filterMatchesToLoad: m, skipLoaderErrorBubbling: h, skipRevalidation: w, dataStrategy: b, generateMiddlewareResponse: k, normalizePath: L } = {}) {
      let D = L || Wy, x = y.method, S = xn("", D(y), null, "default"), N = St(l, S, n, false, s);
      if (g = g ?? new yr(), !up(x) && x !== "HEAD") {
        let P = Qe(405, { method: x }), { matches: _, route: I } = Bi(l), re = { basename: n, location: S, matches: _, loaderData: {}, actionData: null, errors: { [I.id]: P }, statusCode: P.status, loaderHeaders: {}, actionHeaders: {} };
        return k ? k(() => Promise.resolve(re)) : re;
      } else if (!N) {
        let P = Qe(404, { pathname: S.pathname }), { matches: _, route: I } = Bi(l), re = { basename: n, location: S, matches: _, loaderData: {}, actionData: null, errors: { [I.id]: P }, statusCode: P.status, loaderHeaders: {}, actionHeaders: {} };
        return k ? k(() => Promise.resolve(re)) : re;
      }
      if (k) {
        G(g instanceof yr, "When using middleware in `staticHandler.query()`, any provided `requestContext` must be an instance of `RouterContextProvider`");
        try {
          await Qy(N, r, i);
          let P, _ = await Zy({ request: y, url: Ju(y, S), pattern: yn(N), matches: N, params: N[0].params, context: g }, async () => await k(async (re, Q = {}) => {
            let oe = await d(re, S, N, g, b || null, h === true, null, "filterMatchesToLoad" in Q ? Q.filterMatchesToLoad ?? null : m ?? null, w === true);
            return $e(oe) ? oe : (P = { location: S, basename: n, ...oe }, P);
          }), async (I, re) => {
            if (Ki(I)) return I;
            if ($e(I)) try {
              I = new lt(I.status, I.statusText, await qw(I));
            } catch (Q) {
              I = Q;
            }
            if (wn(I) && (I = Zw(I)), P) {
              re in P.loaderData && (P.loaderData[re] = void 0);
              let Q = Cp(l, P, I, h ? re : vr(N, re).route.id);
              return k(() => Promise.resolve(Q));
            } else {
              let Q = h ? re : vr(N, N.find((_e) => _e.route.id === re || _e.route.loader)?.route.id || re).route.id, oe = { matches: N, location: S, basename: n, loaderData: {}, actionData: null, errors: { [Q]: I }, statusCode: Be(I) ? I.status : 500, actionHeaders: {}, loaderHeaders: {} };
              return k(() => Promise.resolve(oe));
            }
          });
          return G($e(_), "Expected a response in query()"), _;
        } catch (P) {
          if ($e(P)) return P;
          throw P;
        }
      }
      let A = await d(y, S, N, g, b || null, h === true, null, m || null, w === true);
      return $e(A) ? A : { location: S, basename: n, ...A };
    }
    async function c(y, { routeId: g, requestContext: m, dataStrategy: h, generateMiddlewareResponse: w, normalizePath: b } = {}) {
      let k = b || Wy, L = y.method, D = xn("", k(y), null, "default"), x = St(l, D, n, false, s);
      if (m = m ?? new yr(), !up(L) && L !== "HEAD" && L !== "OPTIONS") throw Qe(405, { method: L });
      if (!x) throw Qe(404, { pathname: D.pathname });
      let S = g ? x.find((P) => P.route.id === g) : Wi(x, D);
      if (g && !S) throw Qe(403, { pathname: D.pathname, routeId: g });
      if (!S) throw Qe(404, { pathname: D.pathname });
      if (w) return G(m instanceof yr, "When using middleware in `staticHandler.queryRoute()`, any provided `requestContext` must be an instance of `RouterContextProvider`"), await Qy(x, r, i), await Zy({ request: y, url: Ju(y, D), pattern: yn(x), matches: x, params: x[0].params, context: m }, async () => await w(async (I) => {
        let re = await d(I, D, x, m, h || null, false, S, null, false), Q = A(re);
        return $e(Q) ? Q : typeof Q == "string" ? new Response(Q) : Response.json(Q);
      }), (_) => {
        if (wn(_)) return Promise.resolve(sp(_));
        if ($e(_)) return Promise.resolve(_);
        throw _;
      });
      let N = await d(y, D, x, m, h || null, false, S, null, false);
      return A(N);
      function A(P) {
        if ($e(P)) return P;
        let _ = P.errors ? Object.values(P.errors)[0] : void 0;
        if (_ !== void 0) throw _;
        if (P.actionData) return Object.values(P.actionData)[0];
        if (P.loaderData) return Object.values(P.loaderData)[0];
      }
    }
    async function d(y, g, m, h, w, b, k, L, D) {
      G(y.signal, "query()/queryRoute() requests must contain an AbortController signal");
      try {
        if (Ge(y.method)) return await f(y, g, m, k || Wi(m, g), h, w, b, k != null, L, D);
        let x = await p(y, g, m, h, w, b, k, L);
        return $e(x) ? x : { ...x, actionData: null, actionHeaders: {} };
      } catch (x) {
        if (Jw(x) && $e(x.result)) {
          if (x.type === "error") throw x.result;
          return x.result;
        }
        if (Ki(x)) return x;
        throw x;
      }
    }
    async function f(y, g, m, h, w, b, k, L, D, x) {
      let S;
      if (!h.route.action && !h.route.lazy) {
        let P = Qe(405, { method: y.method, pathname: new URL(y.url).pathname, routeId: h.route.id });
        if (L) throw P;
        S = { type: "error", error: P };
      } else {
        let P = oa(i, r, y, g, m, h, [], w);
        S = (await v(y, g, P, L, w, b))[h.route.id], y.signal.aborted && Vy(y, L);
      }
      if (ia(S)) throw new Response(null, { status: S.response.status, headers: { Location: S.response.headers.get("Location") } });
      if (L) {
        if (ot(S)) throw S.error;
        return { matches: [h], loaderData: {}, actionData: { [h.route.id]: S.data }, errors: null, statusCode: 200, loaderHeaders: {}, actionHeaders: {} };
      }
      if (x) if (ot(S)) {
        let P = k ? h : vr(m, h.route.id);
        return { statusCode: Be(S.error) ? S.error.status : S.statusCode != null ? S.statusCode : 500, actionData: null, actionHeaders: { ...S.headers ? { [h.route.id]: S.headers } : {} }, matches: m, loaderData: {}, errors: { [P.route.id]: S.error }, loaderHeaders: {} };
      } else return { actionData: { [h.route.id]: S.data }, actionHeaders: S.headers ? { [h.route.id]: S.headers } : {}, matches: m, loaderData: {}, errors: null, statusCode: S.statusCode || 200, loaderHeaders: {} };
      let N = new Request(y.url, { headers: y.headers, redirect: y.redirect, signal: y.signal });
      if (ot(S)) {
        let P = k ? h : vr(m, h.route.id);
        return { ...await p(N, g, m, w, b, k, null, D, [P.route.id, S]), statusCode: Be(S.error) ? S.error.status : S.statusCode != null ? S.statusCode : 500, actionData: null, actionHeaders: { ...S.headers ? { [h.route.id]: S.headers } : {} } };
      }
      return { ...await p(N, g, m, w, b, k, null, D), actionData: { [h.route.id]: S.data }, ...S.statusCode ? { statusCode: S.statusCode } : {}, actionHeaders: S.headers ? { [h.route.id]: S.headers } : {} };
    }
    async function p(y, g, m, h, w, b, k, L, D) {
      let x = k != null;
      if (x && !k?.route.loader && !k?.route.lazy) throw Qe(400, { method: y.method, pathname: new URL(y.url).pathname, routeId: k?.route.id });
      let S;
      if (k) S = oa(i, r, y, g, m, k, [], h);
      else {
        let P = D && ot(D[1]) ? m.findIndex((I) => I.route.id === D[0]) - 1 : void 0, _ = yn(m);
        S = m.map((I, re) => P != null && re > P ? kl(i, r, y, g, _, I, [], h, false) : kl(i, r, y, g, _, I, [], h, (I.route.loader || I.route.lazy) != null && (!L || L(I))));
      }
      if (!w && !S.some((P) => P.shouldLoad)) return { matches: m, loaderData: {}, errors: D && ot(D[1]) ? { [D[0]]: D[1].error } : null, statusCode: 200, loaderHeaders: {} };
      let N = await v(y, g, S, x, h, w);
      return y.signal.aborted && Vy(y, x), { ...Xw(m, N, D, true, b), matches: m };
    }
    async function v(y, g, m, h, w, b) {
      let k = await Yw(b || op, y, g, m, null, w, true), L = {};
      return await Promise.all(m.map(async (D) => {
        if (!(D.route.id in k)) return;
        let x = k[D.route.id];
        if (e2(x)) {
          let S = x.result;
          throw Kw(S, y, D.route.id, m, n);
        }
        if (h) {
          if ($e(x.result)) throw x;
          if (wn(x.result)) throw sp(x.result);
        }
        L[D.route.id] = await Gw(x);
      })), L;
    }
    return { dataRoutes: l, _internalRouteBranches: s, query: u, queryRoute: c };
  }
  function Cp(e6, t, r, n) {
    let a = n || t._deepestRenderedBoundaryId || e6[0].id;
    return { ...t, statusCode: Be(r) ? r.status : 500, errors: { [a]: r } };
  }
  function Vy(e6, t) {
    if (e6.signal.reason !== void 0) throw e6.signal.reason;
    let r = t ? "queryRoute" : "query";
    throw new Error(`${r}() call aborted without an \`AbortSignal.reason\`: ${e6.method} ${e6.url}`);
  }
  function YE(e6) {
    return e6 != null && ("formData" in e6 && e6.formData != null || "body" in e6 && e6.body !== void 0);
  }
  function Wy(e6) {
    let t = new URL(e6.url);
    return { pathname: t.pathname, search: t.search, hash: t.hash };
  }
  function ip(e6, t, r, n, a, i) {
    let o, l;
    if (a) {
      o = [];
      for (let u of t) if (o.push(u), u.route.id === a) {
        l = u;
        break;
      }
    } else o = t, l = t[t.length - 1];
    let s = Dl(n || ".", lc(o), Ze(e6.pathname, r) || e6.pathname, i === "path");
    if (n == null && (s.search = e6.search, s.hash = e6.hash), (n == null || n === "" || n === ".") && l) {
      let u = Lp(s.search);
      if (l.route.index && !u) s.search = s.search ? s.search.replace(/^\?/, "?index&") : "?index";
      else if (!l.route.index && u) {
        let c = new URLSearchParams(s.search), d = c.getAll("index");
        c.delete("index"), d.filter((p) => p).forEach((p) => c.append("index", p));
        let f = c.toString();
        s.search = f ? `?${f}` : "";
      }
    }
    return r !== "/" && (s.pathname = _E({ basename: r, pathname: s.pathname })), Ue(s);
  }
  function Yy(e6, t, r) {
    if (!r || !YE(r)) return { path: t };
    if (r.formMethod && !up(r.formMethod)) return { path: t, error: Qe(405, { method: r.formMethod }) };
    let n = () => ({ path: t, error: Qe(400, { type: "invalid-body" }) }), i = (r.formMethod || "get").toUpperCase(), o = Qw(t);
    if (r.body !== void 0) {
      if (r.formEncType === "text/plain") {
        if (!Ge(i)) return n();
        let d = typeof r.body == "string" ? r.body : r.body instanceof FormData || r.body instanceof URLSearchParams ? Array.from(r.body.entries()).reduce((f, [p, v]) => `${f}${p}=${v}
`, "") : String(r.body);
        return { path: t, submission: { formMethod: i, formAction: o, formEncType: r.formEncType, formData: void 0, json: void 0, text: d } };
      } else if (r.formEncType === "application/json") {
        if (!Ge(i)) return n();
        try {
          let d = typeof r.body == "string" ? JSON.parse(r.body) : r.body;
          return { path: t, submission: { formMethod: i, formAction: o, formEncType: r.formEncType, formData: void 0, json: d, text: void 0 } };
        } catch {
          return n();
        }
      }
    }
    G(typeof FormData == "function", "FormData is not available in this environment");
    let l, s;
    if (r.formData) l = lp(r.formData), s = r.formData;
    else if (r.body instanceof FormData) l = lp(r.body), s = r.body;
    else if (r.body instanceof URLSearchParams) l = r.body, s = ew(l);
    else if (r.body == null) l = new URLSearchParams(), s = new FormData();
    else try {
      l = new URLSearchParams(r.body), s = ew(l);
    } catch {
      return n();
    }
    let u = { formMethod: i, formAction: o, formEncType: r && r.formEncType || "application/x-www-form-urlencoded", formData: s, json: void 0, text: void 0 };
    if (Ge(u.formMethod)) return { path: t, submission: u };
    let c = Dt(t);
    return e6 && c.search && Lp(c.search) && l.append("index", ""), c.search = `?${l}`, { path: Ue(c), submission: u };
  }
  function qy(e6, t, r, n, a, i, o, l, s, u, c, d, f, p, v, y, g, m, h, w, b, k) {
    let L = b ? ot(b[1]) ? b[1].error : b[1].data : void 0, D = a.createURL(i.location), x = a.createURL(s), S;
    if (c && i.errors) {
      let Q = Object.keys(i.errors)[0];
      S = o.findIndex((oe) => oe.route.id === Q);
    } else if (b && ot(b[1])) {
      let Q = b[0];
      S = o.findIndex((oe) => oe.route.id === Q) - 1;
    }
    let N = b ? b[1].statusCode : void 0, A = N && N >= 400, P = { currentUrl: D, currentParams: i.matches[0]?.params || {}, nextUrl: x, nextParams: o[0].params, ...l, actionResult: L, actionStatus: N }, _ = yn(o), I = o.map((Q, oe) => {
      let { route: _e } = Q, le = null;
      if (S != null && oe > S) le = false;
      else if (_e.lazy) le = true;
      else if (!Dp(_e)) le = false;
      else if (c) {
        let { shouldLoad: yt } = jw(_e, i.loaderData, i.errors);
        le = yt;
      } else qE(i.loaderData, i.matches[oe], Q) && (le = true);
      if (le !== null) return kl(r, n, e6, s, _, Q, u, t, le);
      let Ye = false;
      typeof k == "boolean" ? Ye = k : A ? Ye = false : (d || D.pathname + D.search === x.pathname + x.search || D.search !== x.search || GE(i.matches[oe], Q)) && (Ye = true);
      let Ae = { ...P, defaultShouldRevalidate: Ye }, Er = bl(Q, Ae);
      return kl(r, n, e6, s, _, Q, u, t, Er, Ae, k);
    }), re = [];
    return v.forEach((Q, oe) => {
      if (c || !o.some((or) => or.route.id === Q.routeId) || p.has(oe)) return;
      let _e = i.fetchers.get(oe), le = _e && _e.state !== "idle" && _e.data === void 0, Ye = St(g, Q.path, m ?? "/", false, w);
      if (!Ye) {
        if (h && le) return;
        re.push({ key: oe, routeId: Q.routeId, path: Q.path, matches: null, match: null, request: null, controller: null });
        return;
      }
      if (y.has(oe)) return;
      let Ae = Wi(Ye, Q.path), Er = new AbortController(), yt = Ui(a, Q.path, Er.signal), ir = null;
      if (f.has(oe)) f.delete(oe), ir = oa(r, n, yt, Q.path, Ye, Ae, u, t);
      else if (le) d && (ir = oa(r, n, yt, Q.path, Ye, Ae, u, t));
      else {
        let or;
        typeof k == "boolean" ? or = k : A ? or = false : or = d;
        let Xt = { ...P, defaultShouldRevalidate: or };
        bl(Ae, Xt) && (ir = oa(r, n, yt, Q.path, Ye, Ae, u, t, Xt));
      }
      ir && re.push({ key: oe, routeId: Q.routeId, path: Q.path, matches: ir, match: Ae, request: yt, controller: Er });
    }), { dsMatches: I, revalidatingFetchers: re };
  }
  function Dp(e6) {
    return e6.loader != null || e6.middleware != null && e6.middleware.length > 0;
  }
  function jw(e6, t, r) {
    if (e6.lazy) return { shouldLoad: true, renderFallback: true };
    if (!Dp(e6)) return { shouldLoad: false, renderFallback: false };
    let n = t != null && e6.id in t, a = r != null && r[e6.id] !== void 0;
    if (!n && a) return { shouldLoad: false, renderFallback: false };
    if (typeof e6.loader == "function" && e6.loader.hydrate === true) return { shouldLoad: true, renderFallback: !n };
    let i = !n && !a;
    return { shouldLoad: i, renderFallback: i };
  }
  function qE(e6, t, r) {
    let n = !t || r.route.id !== t.route.id, a = !e6.hasOwnProperty(r.route.id);
    return n || a;
  }
  function GE(e6, t) {
    let r = e6.route.path;
    return e6.pathname !== t.pathname || r != null && r.endsWith("*") && e6.params["*"] !== t.params["*"];
  }
  function bl(e6, t) {
    if (e6.route.shouldRevalidate) {
      let r = e6.route.shouldRevalidate(t);
      if (typeof r == "boolean") return r;
    }
    return t.defaultShouldRevalidate;
  }
  function Gy(e6, t, r, n, a, i) {
    let o;
    if (e6) {
      let u = n[e6];
      G(u, `No route found to patch children into: routeId = ${e6}`), u.children || (u.children = []), o = u.children;
    } else o = r.activeRoutes;
    let l = [], s = [];
    if (t.forEach((u) => {
      let c = o.find((d) => Hw(u, d));
      c ? s.push({ existingRoute: c, newRoute: u }) : l.push(u);
    }), l.length > 0) {
      let u = bn(l, a, [e6 || "_", "patch", String(o?.length || "0")], n);
      o.push(...u);
    }
    if (i && s.length > 0) for (let u = 0; u < s.length; u++) {
      let { existingRoute: c, newRoute: d } = s[u], f = c, [p] = bn([d], a, [], {}, true);
      Object.assign(f, { element: p.element ? p.element : f.element, errorElement: p.errorElement ? p.errorElement : f.errorElement, hydrateFallbackElement: p.hydrateFallbackElement ? p.hydrateFallbackElement : f.hydrateFallbackElement });
    }
    r.hasHMRRoutes || r.setRoutes([...r.activeRoutes]);
  }
  function Hw(e6, t) {
    return "id" in e6 && "id" in t && e6.id === t.id ? true : e6.index === t.index && e6.path === t.path && e6.caseSensitive === t.caseSensitive ? (!e6.children || e6.children.length === 0) && (!t.children || t.children.length === 0) ? true : e6.children?.every((r, n) => t.children?.some((a) => Hw(r, a))) ?? false : false;
  }
  function KE(e6, t, r, n, a) {
    let i = r[e6.id];
    if (G(i, "No route found in manifest"), !e6.lazy) return { lazyRoutePromise: void 0, lazyHandlerPromise: void 0 };
    if (typeof e6.lazy == "function") {
      let c = Xy.get(i);
      if (c) return { lazyRoutePromise: c, lazyHandlerPromise: c };
      let d = (async () => {
        G(typeof e6.lazy == "function", "No lazy route function found");
        let f = await e6.lazy(), p = {};
        for (let v in f) {
          let y = f[v];
          if (y === void 0) continue;
          let g = xE(v), h = i[v] !== void 0 && v !== "hasErrorBoundary";
          g ? Re(!g, "Route property " + v + " is not a supported property to be returned from a lazy route function. This property will be ignored.") : h ? Re(!h, `Route "${i.id}" has a static property "${v}" defined but its lazy function is also returning a value for this property. The lazy route property "${v}" will be ignored.`) : p[v] = y;
        }
        Object.assign(i, p), Object.assign(i, { ...n(i), lazy: void 0 });
      })();
      return Xy.set(i, d), d.catch(() => {
      }), { lazyRoutePromise: d, lazyHandlerPromise: d };
    }
    let o = Object.keys(e6.lazy), l = [], s;
    for (let c of o) {
      if (a && a.includes(c)) continue;
      let d = Np({ key: c, route: e6, manifest: r, mapRouteProperties: n });
      d && (l.push(d), c === t && (s = d));
    }
    let u = l.length > 0 ? Promise.all(l).then(() => {
    }) : void 0;
    return u?.catch(() => {
    }), s?.catch(() => {
    }), { lazyRoutePromise: u, lazyHandlerPromise: s };
  }
  function XE(e6) {
    return e6 !== void 0;
  }
  function Qy(e6, t, r) {
    let n = e6.map(({ route: a }) => {
      if (!(typeof a.lazy != "object" || !a.lazy.middleware)) return Np({ key: "middleware", route: a, manifest: t, mapRouteProperties: r });
    }).filter(XE);
    return n.length > 0 ? Promise.all(n) : void 0;
  }
  async function op(e6) {
    let t = e6.matches.filter((a) => a.shouldLoad), r = {};
    return (await Promise.all(t.map((a) => a.resolve()))).forEach((a, i) => {
      r[t[i].route.id] = a;
    }), r;
  }
  async function QE(e6) {
    return e6.matches.some((t) => t.route.middleware) ? Uw(e6, () => op(e6)) : op(e6);
  }
  function Zy(e6, t, r) {
    return Bw(e6, t, n, $e, r);
    function n(a) {
      return wn(a) ? sp(a) : a;
    }
  }
  function Uw(e6, t) {
    return Bw(e6, t, (n) => {
      if (Ki(n)) throw n;
      return n;
    }, tR, r);
    function r(n, a, i) {
      if (i) return Promise.resolve(Object.assign(i.value, { [a]: { type: "error", result: n } }));
      {
        let { matches: o } = e6, l = Math.min(Math.max(o.findIndex((u) => u.route.id === a), 0), Math.max(o.findIndex((u) => u.shouldCallHandler()), 0)), s = vr(o, o[l].route.id).route.id;
        return Promise.resolve({ [s]: { type: "error", result: n } });
      }
    }
  }
  async function Bw(e6, t, r, n, a) {
    let { matches: i, ...o } = e6, l = i.flatMap((u) => u.route.middleware ? u.route.middleware.map((c) => [u.route.id, c]) : []);
    return await Vw(o, l, t, r, n, a);
  }
  async function Vw(e6, t, r, n, a, i, o = 0) {
    let { request: l } = e6;
    if (l.signal.aborted) throw l.signal.reason ?? new Error(`Request aborted: ${l.method} ${l.url}`);
    let s = t[o];
    if (!s) return await r();
    let [u, c] = s, d, f = async () => {
      if (d) throw new Error("You may only call `next()` once per middleware");
      try {
        return d = { value: await Vw(e6, t, r, n, a, i, o + 1) }, d.value;
      } catch (p) {
        return d = { value: await i(p, u, d) }, d.value;
      }
    };
    try {
      let p = await c(e6, f), v = p != null ? n(p) : void 0;
      return a(v) ? v : d ? v ?? d.value : (d = { value: await f() }, d.value);
    } catch (p) {
      return await i(p, u, d);
    }
  }
  function Ww(e6, t, r, n, a) {
    let i = Np({ key: "middleware", route: n.route, manifest: t, mapRouteProperties: e6 }), o = KE(n.route, Ge(r.method) ? "action" : "loader", t, e6, a);
    return { middleware: i, route: o.lazyRoutePromise, handler: o.lazyHandlerPromise };
  }
  function kl(e6, t, r, n, a, i, o, l, s, u = null, c) {
    let d = false, f = Ww(e6, t, r, i, o);
    return { ...i, _lazyPromises: f, shouldLoad: s, shouldRevalidateArgs: u, shouldCallHandler(p) {
      return d = true, u ? typeof c == "boolean" ? bl(i, { ...u, defaultShouldRevalidate: c }) : typeof p == "boolean" ? bl(i, { ...u, defaultShouldRevalidate: p }) : bl(i, u) : s;
    }, resolve(p) {
      let { lazy: v, loader: y, middleware: g } = i.route, m = d || s || p && !Ge(r.method) && (v || y), h = g && g.length > 0 && !y && !v;
      return m && (Ge(r.method) || !h) ? ZE({ request: r, path: n, pattern: a, match: i, lazyHandlerPromise: f?.handler, lazyRoutePromise: f?.route, handlerOverride: p, scopedContext: l }) : Promise.resolve({ type: "data", result: void 0 });
    } };
  }
  function oa(e6, t, r, n, a, i, o, l, s = null) {
    return a.map((u) => u.route.id !== i.route.id ? { ...u, shouldLoad: false, shouldRevalidateArgs: s, shouldCallHandler: () => false, _lazyPromises: Ww(e6, t, r, u, o), resolve: () => Promise.resolve({ type: "data", result: void 0 }) } : kl(e6, t, r, n, yn(a), u, o, l, true, s));
  }
  async function Yw(e6, t, r, n, a, i, o) {
    n.some((c) => c._lazyPromises?.middleware) && await Promise.all(n.map((c) => c._lazyPromises?.middleware));
    let l = { request: t, url: Ju(t, r), pattern: yn(n), params: n[0].params, context: i, matches: n }, u = await e6({ ...l, fetcherKey: a, runClientMiddleware: o ? () => {
      throw new Error("You cannot call `runClientMiddleware()` from a static handler `dataStrategy`. Middleware is run outside of `dataStrategy` during SSR in order to bubble up the Response.  You can enable middleware via the `respond` API in `query`/`queryRoute`");
    } : (c) => {
      let d = l;
      return Uw(d, () => c({ ...d, fetcherKey: a, runClientMiddleware: () => {
        throw new Error("Cannot call `runClientMiddleware()` from within an `runClientMiddleware` handler");
      } }));
    } });
    try {
      await Promise.all(n.flatMap((c) => [c._lazyPromises?.handler, c._lazyPromises?.route]));
    } catch {
    }
    return u;
  }
  async function ZE({ request: e6, path: t, pattern: r, match: n, lazyHandlerPromise: a, lazyRoutePromise: i, handlerOverride: o, scopedContext: l }) {
    let s, u, c = Ge(e6.method), d = c ? "action" : "loader", f = (p) => {
      let v, y = new Promise((h, w) => v = w);
      u = () => v(), e6.signal.addEventListener("abort", u);
      let g = (h) => typeof p != "function" ? Promise.reject(new Error(`You cannot call the handler for a route which defines a boolean "${d}" [routeId: ${n.route.id}]`)) : p({ request: e6, url: Ju(e6, t), pattern: r, params: n.params, context: l }, ...h !== void 0 ? [h] : []), m = (async () => {
        try {
          return { type: "data", result: await (o ? o((w) => g(w)) : g()) };
        } catch (h) {
          return { type: "error", result: h };
        }
      })();
      return Promise.race([m, y]);
    };
    try {
      let p = c ? n.route.action : n.route.loader;
      if (a || i) if (p) {
        let v, [y] = await Promise.all([f(p).catch((g) => {
          v = g;
        }), a, i]);
        if (v !== void 0) throw v;
        s = y;
      } else {
        await a;
        let v = c ? n.route.action : n.route.loader;
        if (v) [s] = await Promise.all([f(v), i]);
        else if (d === "action") {
          let y = new URL(e6.url), g = y.pathname + y.search;
          throw Qe(405, { method: e6.method, pathname: g, routeId: n.route.id });
        } else return { type: "data", result: void 0 };
      }
      else if (p) s = await f(p);
      else {
        let v = new URL(e6.url), y = v.pathname + v.search;
        throw Qe(404, { pathname: y });
      }
    } catch (p) {
      return { type: "error", result: p };
    } finally {
      u && e6.signal.removeEventListener("abort", u);
    }
    return s;
  }
  async function qw(e6) {
    let t = e6.headers.get("Content-Type");
    return t && /\bapplication\/json\b/.test(t) ? e6.body == null ? null : e6.json() : e6.text();
  }
  async function Gw(e6) {
    let { result: t, type: r } = e6;
    if ($e(t)) {
      let n;
      try {
        n = await qw(t);
      } catch (a) {
        return { type: "error", error: a };
      }
      return r === "error" ? { type: "error", error: new lt(t.status, t.statusText, n), statusCode: t.status, headers: t.headers } : { type: "data", data: n, statusCode: t.status, headers: t.headers };
    }
    return r === "error" ? wn(t) ? t.data instanceof Error ? { type: "error", error: t.data, statusCode: t.init?.status, headers: t.init?.headers ? new Headers(t.init.headers) : void 0 } : { type: "error", error: Zw(t), statusCode: Be(t) ? t.status : void 0, headers: t.init?.headers ? new Headers(t.init.headers) : void 0 } : { type: "error", error: t, statusCode: Be(t) ? t.status : void 0 } : wn(t) ? { type: "data", data: t.data, statusCode: t.init?.status, headers: t.init?.headers ? new Headers(t.init.headers) : void 0 } : { type: "data", data: t };
  }
  function Kw(e6, t, r, n, a) {
    let i = e6.headers.get("Location");
    if (G(i, "Redirects returned/thrown from loaders/actions must have a Location header"), !xp(i)) {
      let o = n.slice(0, n.findIndex((l) => l.route.id === r) + 1);
      i = ip(new URL(t.url), o, a, i), e6.headers.set("Location", i);
    }
    return e6;
  }
  function wr(e6) {
    try {
      return JE.includes(new URL(e6).protocol);
    } catch {
      return false;
    }
  }
  function Jy(e6, t, r, n) {
    if (xp(e6)) {
      let a = e6, i = Cl.test(a) ? new URL(yw(a, t.protocol)) : new URL(a);
      if (wr(i.toString())) throw new Error("Invalid redirect location");
      let o = Ze(i.pathname, r) != null;
      if (i.origin === t.origin && o) return bp(i.pathname) + i.search + i.hash;
    }
    try {
      let a = n.createURL(e6);
      if (wr(a.toString())) throw new Error("Invalid redirect location");
    } catch {
    }
    return e6;
  }
  function Ui(e6, t, r, n) {
    let a = e6.createURL(Qw(t)).toString(), i = { signal: r };
    if (n && Ge(n.formMethod)) {
      let { formMethod: o, formEncType: l } = n;
      i.method = o.toUpperCase(), l === "application/json" ? (i.headers = new Headers({ "Content-Type": l }), i.body = JSON.stringify(n.json)) : l === "text/plain" ? i.body = n.text : l === "application/x-www-form-urlencoded" && n.formData ? i.body = lp(n.formData) : i.body = n.formData;
    }
    return new Request(a, i);
  }
  function Ju(e6, t) {
    let r = new URL(e6.url), n = typeof t == "string" ? Dt(t) : t;
    if (r.pathname = n.pathname || "/", n.search) {
      let a = new URLSearchParams(n.search), i = a.getAll("index");
      a.delete("index");
      for (let o of i.filter(Boolean)) a.append("index", o);
      r.search = a.size ? `?${a.toString()}` : "";
    } else r.search = "";
    return r.hash = n.hash || "", r;
  }
  function lp(e6) {
    let t = new URLSearchParams();
    for (let [r, n] of e6.entries()) t.append(r, typeof n == "string" ? n : n.name);
    return t;
  }
  function ew(e6) {
    let t = new FormData();
    for (let [r, n] of e6.entries()) t.append(r, n);
    return t;
  }
  function Xw(e6, t, r, n = false, a = false) {
    let i = {}, o = null, l, s = false, u = {}, c = r && ot(r[1]) ? r[1].error : void 0;
    return e6.forEach((d) => {
      if (!(d.route.id in t)) return;
      let f = d.route.id, p = t[f];
      if (G(!ia(p), "Cannot handle redirect results in processLoaderData"), ot(p)) {
        let v = p.error;
        if (c !== void 0 && (v = c, c = void 0), o = o || {}, a) o[f] = v;
        else {
          let y = vr(e6, f);
          o[y.route.id] == null && (o[y.route.id] = v);
        }
        n || (i[f] = Iw), s || (s = true, l = Be(p.error) ? p.error.status : 500), p.headers && (u[f] = p.headers);
      } else i[f] = p.data, p.statusCode && p.statusCode !== 200 && !s && (l = p.statusCode), p.headers && (u[f] = p.headers);
    }), c !== void 0 && r && (o = { [r[0]]: c }, r[2] && (i[r[2]] = void 0)), { loaderData: i, errors: o, statusCode: l || 200, loaderHeaders: u };
  }
  function tw(e6, t, r, n, a, i, o) {
    let { loaderData: l, errors: s } = Xw(t, r, n);
    return a.filter((u) => !u.matches || u.matches.some((c) => c.shouldLoad)).forEach((u) => {
      let { key: c, match: d, controller: f } = u;
      if (f && f.signal.aborted) return;
      let p = i[c];
      if (G(p, "Did not find corresponding fetcher result"), ot(p)) {
        let v = vr(e6.matches, d?.route.id);
        s && s[v.route.id] || (s = { ...s, [v.route.id]: p.error }), o.delete(c);
      } else if (ia(p)) G(false, "Unhandled fetcher revalidation redirect");
      else {
        let v = Gr(p.data);
        o.set(c, v);
      }
    }), { loaderData: l, errors: s };
  }
  function rw(e6, t, r, n) {
    let a = Object.entries(t).filter(([, i]) => i !== Iw).reduce((i, [o, l]) => (i[o] = l, i), {});
    for (let i of r) {
      let o = i.route.id;
      if (!t.hasOwnProperty(o) && e6.hasOwnProperty(o) && i.route.loader && (a[o] = e6[o]), n && n.hasOwnProperty(o)) break;
    }
    return a;
  }
  function nw(e6) {
    return e6 ? ot(e6[1]) ? { actionData: {} } : { actionData: { [e6[0]]: e6[1].data } } : {};
  }
  function vr(e6, t) {
    return (t ? e6.slice(0, e6.findIndex((n) => n.route.id === t) + 1) : [...e6]).reverse().find((n) => n.route.hasErrorBoundary === true) || e6[0];
  }
  function Bi(e6) {
    let t = e6.length === 1 ? e6[0] : e6.find((r) => r.index || !r.path || r.path === "/") || { id: "__shim-error-route__" };
    return { matches: [{ params: {}, pathname: "", pathnameBase: "", route: t }], route: t };
  }
  function Qe(e6, { pathname: t, routeId: r, method: n, type: a, message: i } = {}) {
    let o = "Unknown Server Error", l = "Unknown @remix-run/router error";
    return e6 === 400 ? (o = "Bad Request", n && t && r ? l = `You made a ${n} request to "${t}" but did not provide a \`loader\` for route "${r}", so there is no way to handle the request.` : a === "invalid-body" && (l = "Unable to encode submission body")) : e6 === 403 ? (o = "Forbidden", l = `Route "${r}" does not match URL "${t}"`) : e6 === 404 ? (o = "Not Found", l = `No route matches URL "${t}"`) : e6 === 405 && (o = "Method Not Allowed", n && t && r ? l = `You made a ${n.toUpperCase()} request to "${t}" but did not provide an \`action\` for route "${r}", so there is no way to handle the request.` : n && (l = `Invalid request method "${n.toUpperCase()}"`)), new lt(e6 || 500, o, new Error(l), true);
  }
  function Uu(e6) {
    let t = Object.entries(e6);
    for (let r = t.length - 1; r >= 0; r--) {
      let [n, a] = t[r];
      if (ia(a)) return { key: n, result: a };
    }
  }
  function Qw(e6) {
    let t = typeof e6 == "string" ? Dt(e6) : e6;
    return Ue({ ...t, hash: "" });
  }
  function eR(e6, t) {
    return e6.pathname !== t.pathname || e6.search !== t.search ? false : e6.hash === "" ? t.hash !== "" : e6.hash === t.hash ? true : t.hash !== "";
  }
  function sp(e6) {
    return Response.json(e6.data, e6.init ?? void 0);
  }
  function Zw(e6) {
    return new lt(e6.init?.status ?? 500, e6.init?.statusText ?? "Internal Server Error", e6.data);
  }
  function tR(e6) {
    return e6 != null && typeof e6 == "object" && Object.entries(e6).every(([t, r]) => typeof t == "string" && Jw(r));
  }
  function Jw(e6) {
    return e6 != null && typeof e6 == "object" && "type" in e6 && "result" in e6 && (e6.type === "data" || e6.type === "error");
  }
  function e2(e6) {
    return $e(e6.result) && $w.has(e6.result.status);
  }
  function ot(e6) {
    return e6.type === "error";
  }
  function ia(e6) {
    return (e6 && e6.type) === "redirect";
  }
  function wn(e6) {
    return typeof e6 == "object" && e6 != null && "type" in e6 && "data" in e6 && "init" in e6 && e6.type === "DataWithResponseInit";
  }
  function $e(e6) {
    return e6 != null && typeof e6.status == "number" && typeof e6.statusText == "string" && typeof e6.headers == "object" && typeof e6.body < "u";
  }
  function Ll(e6) {
    return $w.has(e6);
  }
  function Ki(e6) {
    return $e(e6) && Ll(e6.status) && e6.headers.has("Location");
  }
  function up(e6) {
    return BE.has(e6.toUpperCase());
  }
  function Ge(e6) {
    return HE.has(e6.toUpperCase());
  }
  function Lp(e6) {
    return new URLSearchParams(e6).getAll("index").some((t) => t === "");
  }
  function Wi(e6, t) {
    let r = typeof t == "string" ? Dt(t).search : t.search;
    if (e6[e6.length - 1].route.index && Lp(r || "")) return e6[e6.length - 1];
    let n = Dw(e6);
    return n[n.length - 1];
  }
  function aw(e6) {
    let { formMethod: t, formAction: r, formEncType: n, text: a, formData: i, json: o } = e6;
    if (!(!t || !r || !n)) {
      if (a != null) return { formMethod: t, formAction: r, formEncType: n, formData: void 0, json: void 0, text: a };
      if (i != null) return { formMethod: t, formAction: r, formEncType: n, formData: i, json: void 0, text: void 0 };
      if (o !== void 0) return { formMethod: t, formAction: r, formEncType: n, formData: void 0, json: o, text: void 0 };
    }
  }
  function Jh(e6, t, r, n) {
    return n ? { state: "loading", location: e6, matches: t, historyAction: r, formMethod: n.formMethod, formAction: n.formAction, formEncType: n.formEncType, formData: n.formData, json: n.json, text: n.text } : { state: "loading", location: e6, matches: t, historyAction: r, formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0 };
  }
  function rR(e6, t, r, n) {
    return { state: "submitting", location: e6, matches: t, historyAction: r, formMethod: n.formMethod, formAction: n.formAction, formEncType: n.formEncType, formData: n.formData, json: n.json, text: n.text };
  }
  function gl(e6, t) {
    return e6 ? { state: "loading", formMethod: e6.formMethod, formAction: e6.formAction, formEncType: e6.formEncType, formData: e6.formData, json: e6.json, text: e6.text, data: t } : { state: "loading", formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0, data: t };
  }
  function nR(e6, t) {
    return { state: "submitting", formMethod: e6.formMethod, formAction: e6.formAction, formEncType: e6.formEncType, formData: e6.formData, json: e6.json, text: e6.text, data: t ? t.data : void 0 };
  }
  function Gr(e6) {
    return { state: "idle", formMethod: void 0, formAction: void 0, formEncType: void 0, formData: void 0, json: void 0, text: void 0, data: e6 };
  }
  function aR(e6, t) {
    try {
      let r = e6.sessionStorage.getItem(Ow);
      if (r) {
        let n = JSON.parse(r);
        for (let [a, i] of Object.entries(n || {})) i && Array.isArray(i) && t.set(a, new Set(i || []));
      }
    } catch {
    }
  }
  function iR(e6, t) {
    if (t.size > 0) {
      let r = {};
      for (let [n, a] of t) r[n] = [...a];
      try {
        e6.sessionStorage.setItem(Ow, JSON.stringify(r));
      } catch (n) {
        Re(false, `Failed to save applied view transitions in sessionStorage (${n}).`);
      }
    }
  }
  function iw() {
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
  function Mp() {
    return Ot.useContext(Ml);
  }
  function cc(e6) {
    if (e6.startsWith(`${r2}:${oR}:{`)) try {
      let t = JSON.parse(e6.slice(28));
      if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.location == "string" && typeof t.reloadDocument == "boolean" && typeof t.replace == "boolean") return t;
    } catch {
    }
  }
  function dc(e6) {
    if (e6.startsWith(`${r2}:${lR}:{`)) try {
      let t = JSON.parse(e6.slice(40));
      if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string") return new lt(t.status, t.statusText, t.data);
    } catch {
    }
  }
  function _p(e6, { relative: t } = {}) {
