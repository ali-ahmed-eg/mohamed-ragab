      DC = { myPick: "\u0627\u062E\u062A\u064A\u0627\u0631\u064A", recommended: "\u0645\u0648\u0635\u0649 \u0628\u0647", rangeLegend: "\u0627\u0644\u0623\u062F\u0646\u0649 \xB7 \u0627\u0644\u062D\u0627\u0644\u064A \xB7 \u0627\u0644\u0623\u0639\u0644\u0649", noPhoto: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0635\u0648\u0631\u0629", noData: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0639\u0631\u0636\u0647\u0627.", noMatches: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C.", chartData: "\u0639\u0631\u0636 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0633\u0645", observation: "\u0642\u064A\u0627\u0633", observationNumber: (e6) => `\u0627\u0644\u0642\u064A\u0627\u0633 ${e6}`, value: "\u0627\u0644\u0642\u064A\u0645\u0629", noObservation: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0642\u064A\u0627\u0633", attribute: "\u0627\u0644\u062E\u0627\u0635\u064A\u0629", price: "\u0627\u0644\u0633\u0639\u0631", was: "\u060C \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 ", close: "\u0625\u063A\u0644\u0627\u0642", previousPhoto: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629", nextPhoto: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629", photoCount: (e6, t) => `${e6} \u0645\u0646 ${t}`, photosOf: (e6) => `\u0635\u0648\u0631 ${e6}`, fullScreen: (e6) => `${e6}\u060C \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629`, view: (e6) => `\u0639\u0631\u0636 ${e6}`, viewAt: (e6) => `\u0639\u0631\u0636 \u0644\u062F\u0649 ${e6}`, buy: "\u0644\u0646\u0634\u062A\u0631\u0650 \u0647\u0630\u0627", buyShort: "\u0634\u0631\u0627\u0621", sending: "\u062C\u0627\u0631\u064D \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026", sentToInstinct: "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 Instinct", sent: "\u0623\u064F\u0631\u0633\u0644", soldOut: "\u0646\u0641\u062F", retry: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629", copy: "\u0646\u0633\u062E", copied: "\u062A\u0645 \u0627\u0644\u0646\u0633\u062E", copyFailed: "\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0646\u0633\u062E", choose: (e6) => `\u0627\u062E\u062A\u0631 ${e6}`, chooseToCheckStock: (e6) => `\u0627\u062E\u062A\u0631 ${e6} \u0644\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u0648\u0641\u0631`, soldOutIn: (e6) => `\u0646\u0641\u062F \u0641\u064A ${e6}`, onlyLeftIn: (e6, t) => `\u0628\u0642\u064A ${e6} \u0641\u0642\u0637 \u0641\u064A ${t}`, inStockIn: (e6) => `\u0645\u062A\u0648\u0641\u0631 \u0641\u064A ${e6}`, inStock: (e6) => `${e6} \u0645\u062A\u0648\u0641\u0631`, valuesSoldOut: (e6) => `${e6.join(", ")} ${e6.length > 1 ? "\u0646\u0641\u062F\u062A" : "\u0646\u0641\u062F"}`, valueSoldOut: (e6, t) => `${e6}\u060C \u0646\u0641\u062F${t ? ` \u0641\u064A ${t}` : ""}`, plural: Or, optionIn: (e6, t) => `${e6} \u0641\u064A ${t}`, andMore: (e6) => ` \u0648${e6} \u0623\u062E\u0631\u0649`, loadingState: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629\u2026", savingState: "\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026", savedState: "\u0645\u062D\u0641\u0648\u0638 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632", unsavedState: "\u063A\u064A\u0631 \u0645\u062D\u0641\u0648\u0638. \u062A\u0628\u0642\u0649 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0645\u0627 \u062F\u0627\u0645 \u0647\u0630\u0627 \u0627\u0644\u0640 File \u0645\u0641\u062A\u0648\u062D\u064B\u0627 \u0641\u0642\u0637.", wakeAccepted: "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 \u0648\u0643\u064A\u0644\u0643", wakeWait: (e6) => `\u0627\u0646\u062A\u0638\u0631 ${e6} \u062B\u0627\u0646\u064A\u0629\u060C \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.`, wakeRetryNow: "\u064A\u0645\u0643\u0646\u0643 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u0622\u0646.", wakeUnconfirmed: "\u0644\u0645 \u064A\u062A\u0623\u0643\u062F \u0627\u0644\u062A\u0633\u0644\u064A\u0645. \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0644\u0644\u062A\u062D\u0642\u0642 \u062F\u0648\u0646 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0645\u0631\u062A\u064A\u0646.", wakeForbidden: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u0635\u0641\u062A\u0643 \u0645\u0627\u0644\u0643 \u0627\u0644\u0640 File \u0644\u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0625\u0644\u0649 \u0648\u0643\u064A\u0644\u0643.", wakeCanceled: "\u0623\u064F\u0644\u063A\u064A \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628. \u064A\u0645\u0643\u0646\u0643 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u062C\u062F\u064A\u062F.", wakeFailed: "\u062A\u0639\u0630\u0651\u0631 \u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628.", wakeUnavailable: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0648\u0643\u064A\u0644 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0647\u0646\u0627.", listAdd: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0635\u0631", listItem: "\u0639\u0646\u0635\u0631", listDetail: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0641\u0635\u064A\u0644", listNote: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0644\u0627\u062D\u0638\u0629", listMore: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0623\u062E\u0631\u0649", listDelete: "\u062D\u0630\u0641", listOpenLink: "\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637", listEdit: (e6) => `\u062A\u0639\u062F\u064A\u0644 ${e6}`, locale: "ar" };
      NC = new Map(Object.entries({ en: cd, es: yC, fr: wC, de: xC, it: bC, pt: kC, ca: EC, nl: RC, ro: SC, ru: CC, he: Dx, iw: Dx, ar: DC }));
      LC = /* @__PURE__ */ new Set(["he", "iw", "ar", "fa", "ur"]);
      dd = (0, is.createContext)(cd);
      Jc = () => window.instinctFile;
      PC = "root";
      _C = "Region";
      um = "Collection";
      cm = "Item";
      AC = /^\/_live\/[0-9a-f]{32}\.(jpg|png|webp|gif)$/;
      Nb = Db(Qc);
      IC = Nb.right;
      EL = Nb.left;
      RL = Db(OC).center;
      jC = IC;
      Nx = class extends Map {
        constructor(e6, t = BC) {
          if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: t } }), e6 != null) for (let [r, n] of e6) this.set(r, n);
        }
        get(e6) {
          return super.get(Lx(this, e6));
        }
        has(e6) {
          return super.has(Lx(this, e6));
        }
        set(e6, t) {
          return super.set(HC(this, e6), t);
        }
        delete(e6) {
          return super.delete(UC(this, e6));
        }
      };
      V0 = Math.sqrt(50);
      W0 = Math.sqrt(10);
      Y0 = Math.sqrt(2);
      Mx = /* @__PURE__ */ Symbol("implicit");
      ri = 0.7;
      go = 1 / ri;
      po = "\\s*([+-]?\\d+)\\s*";
      Jl = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*";
      en = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*";
      qC = /^#([0-9a-f]{3,8})$/;
      GC = new RegExp(`^rgb\\(${po},${po},${po}\\)$`);
      KC = new RegExp(`^rgb\\(${en},${en},${en}\\)$`);
      XC = new RegExp(`^rgba\\(${po},${po},${po},${Jl}\\)$`);
      QC = new RegExp(`^rgba\\(${en},${en},${en},${Jl}\\)$`);
      ZC = new RegExp(`^hsl\\(${Jl},${en},${en}\\)$`);
      JC = new RegExp(`^hsla\\(${Jl},${en},${en},${Jl}\\)$`);
      Px = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
      yo(ya, es, { copy(e6) {
        return Object.assign(new this.constructor(), this, e6);
      }, displayable() {
        return this.rgb().displayable();
      }, hex: _x, formatHex: _x, formatHex8: e7, formatHsl: t7, formatRgb: Ax, toString: Ax });
      yo(ct, ed, os(ya, { brighter(e6) {
        return e6 = e6 == null ? go : Math.pow(go, e6), new ct(this.r * e6, this.g * e6, this.b * e6, this.opacity);
      }, darker(e6) {
        return e6 = e6 == null ? ri : Math.pow(ri, e6), new ct(this.r * e6, this.g * e6, this.b * e6, this.opacity);
      }, rgb() {
        return this;
      }, clamp() {
        return new ct(Ja(this.r), Ja(this.g), Ja(this.b), td(this.opacity));
      }, displayable() {
        return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
      }, hex: Fx, formatHex: Fx, formatHex8: r7, formatRgb: $x, toString: $x }));
      yo(zr, q0, os(ya, { brighter(e6) {
        return e6 = e6 == null ? go : Math.pow(go, e6), new zr(this.h, this.s, this.l * e6, this.opacity);
      }, darker(e6) {
        return e6 = e6 == null ? ri : Math.pow(ri, e6), new zr(this.h, this.s, this.l * e6, this.opacity);
      }, rgb() {
        var e6 = this.h % 360 + (this.h < 0) * 360, t = isNaN(e6) || isNaN(this.s) ? 0 : this.s, r = this.l, n = r + (r < 0.5 ? r : 1 - r) * t, a = 2 * r - n;
        return new ct(T0(e6 >= 240 ? e6 - 240 : e6 + 120, a, n), T0(e6, a, n), T0(e6 < 120 ? e6 + 240 : e6 - 120, a, n), this.opacity);
      }, clamp() {
        return new zr(Ox(this.h), Wc(this.s), Wc(this.l), td(this.opacity));
      }, displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
      }, formatHsl() {
        let e6 = td(this.opacity);
        return `${e6 === 1 ? "hsl(" : "hsla("}${Ox(this.h)}, ${Wc(this.s) * 100}%, ${Wc(this.l) * 100}%${e6 === 1 ? ")" : `, ${e6})`}`;
      } }));
      Ab = Math.PI / 180;
      Tb = 180 / Math.PI;
      rd = 18;
      Fb = 0.96422;
      $b = 1;
      zb = 0.82521;
      Ob = 4 / 29;
      mo = 6 / 29;
      Ib = 3 * mo * mo;
      n7 = mo * mo * mo;
      yo(tn, G0, os(ya, { brighter(e6) {
        return new tn(this.l + rd * (e6 ?? 1), this.a, this.b, this.opacity);
      }, darker(e6) {
        return new tn(this.l - rd * (e6 ?? 1), this.a, this.b, this.opacity);
      }, rgb() {
        var e6 = (this.l + 16) / 116, t = isNaN(this.a) ? e6 : e6 + this.a / 500, r = isNaN(this.b) ? e6 : e6 - this.b / 200;
        return t = Fb * $0(t), e6 = $b * $0(e6), r = zb * $0(r), new ct(z0(3.1338561 * t - 1.6168667 * e6 - 0.4906146 * r), z0(-0.9787684 * t + 1.9161415 * e6 + 0.033454 * r), z0(0.0719453 * t - 0.2289914 * e6 + 1.4052427 * r), this.opacity);
      } }));
      yo(Nn, K0, os(ya, { brighter(e6) {
        return new Nn(this.h, this.c, this.l + rd * (e6 ?? 1), this.opacity);
      }, darker(e6) {
        return new Nn(this.h, this.c, this.l - rd * (e6 ?? 1), this.opacity);
      }, rgb() {
        return Hb(this).rgb();
      } }));
      Ub = -0.14861;
      hm = 1.78277;
      pm = -0.29227;
      hd = -0.90649;
      ts = 1.97294;
      Ix = ts * hd;
      jx = ts * hm;
      Hx = hm * pm - hd * Ub;
      yo(ei, X0, os(ya, { brighter(e6) {
        return e6 = e6 == null ? go : Math.pow(go, e6), new ei(this.h, this.s, this.l * e6, this.opacity);
      }, darker(e6) {
        return e6 = e6 == null ? ri : Math.pow(ri, e6), new ei(this.h, this.s, this.l * e6, this.opacity);
      }, rgb() {
        var e6 = isNaN(this.h) ? 0 : (this.h + 120) * Ab, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), n = Math.cos(e6), a = Math.sin(e6);
        return new ct(255 * (t + r * (Ub * n + hm * a)), 255 * (t + r * (pm * n + hd * a)), 255 * (t + r * (ts * n)), this.opacity);
      } }));
      pd = (e6) => () => e6;
      Q0 = (function e(t) {
        var r = u7(t);
        function n(a, i) {
          var o = r((a = ed(a)).r, (i = ed(i)).r), l = r(a.g, i.g), s = r(a.b, i.b), u = dt(a.opacity, i.opacity);
          return function(c) {
            return a.r = o(c), a.g = l(c), a.b = s(c), a.opacity = u(c), a + "";
          };
        }
        return n.gamma = e, n;
      })(1);
      SL = Wb(o7);
      CL = Wb(l7);
      Z0 = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
      I0 = new RegExp(Z0.source, "g");
      y7 = qb(mm);
      w7 = qb(dt);
      b7 = Gb(mm);
      k7 = Gb(dt);
      E7 = Kb(mm);
      R7 = Kb(dt);
      Ux = [0, 1];
      $7 = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
      id.prototype = vm.prototype;
      vm.prototype.toString = function() {
        return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
      };
      Vx = { "%": (e6, t) => (e6 * 100).toFixed(t), b: (e6) => Math.round(e6).toString(2), c: (e6) => e6 + "", d: A7, e: (e6, t) => e6.toExponential(t), f: (e6, t) => e6.toFixed(t), g: (e6, t) => e6.toPrecision(t), o: (e6) => Math.round(e6).toString(8), p: (e6, t) => Bx(e6 * 100, t), r: Bx, s: O7, X: (e6) => Math.round(e6).toString(16).toUpperCase(), x: (e6) => Math.round(e6).toString(16) };
      Yx = Array.prototype.map;
      qx = ["y", "z", "a", "f", "p", "n", "\xB5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
      j7({ thousands: ",", grouping: [3], currency: ["$", ""] });
      j0 = /* @__PURE__ */ new Date();
      H0 = /* @__PURE__ */ new Date();
      ym = vt((e6) => {
        e6.setTime(e6 - e6.getMilliseconds());
      }, (e6, t) => {
        e6.setTime(+e6 + t * 1e3);
      }, (e6, t) => (t - e6) / 1e3, (e6) => e6.getUTCSeconds());
      DL = ym.range;
      e5 = vt((e6) => {
        e6.setTime(e6 - e6.getMilliseconds() - e6.getSeconds() * 1e3);
      }, (e6, t) => {
        e6.setTime(+e6 + t * 6e4);
      }, (e6, t) => (t - e6) / 6e4, (e6) => e6.getMinutes());
      NL = e5.range;
      t5 = vt((e6) => {
        e6.setUTCSeconds(0, 0);
      }, (e6, t) => {
        e6.setTime(+e6 + t * 6e4);
      }, (e6, t) => (t - e6) / 6e4, (e6) => e6.getUTCMinutes());
      LL = t5.range;
      r5 = vt((e6) => {
        e6.setTime(e6 - e6.getMilliseconds() - e6.getSeconds() * 1e3 - e6.getMinutes() * 6e4);
      }, (e6, t) => {
        e6.setTime(+e6 + t * 36e5);
      }, (e6, t) => (t - e6) / 36e5, (e6) => e6.getHours());
      ML = r5.range;
      n5 = vt((e6) => {
        e6.setUTCMinutes(0, 0, 0);
      }, (e6, t) => {
        e6.setTime(+e6 + t * 36e5);
      }, (e6, t) => (t - e6) / 36e5, (e6) => e6.getUTCHours());
      PL = n5.range;
      a5 = vt((e6) => e6.setHours(0, 0, 0, 0), (e6, t) => e6.setDate(e6.getDate() + t), (e6, t) => (t - e6 - (t.getTimezoneOffset() - e6.getTimezoneOffset()) * 6e4) / 864e5, (e6) => e6.getDate() - 1);
      _L = a5.range;
      i5 = vt((e6) => {
        e6.setUTCHours(0, 0, 0, 0);
      }, (e6, t) => {
        e6.setUTCDate(e6.getUTCDate() + t);
      }, (e6, t) => (t - e6) / 864e5, (e6) => e6.getUTCDate() - 1);
      AL = i5.range;
      Y7 = vt((e6) => {
        e6.setUTCHours(0, 0, 0, 0);
      }, (e6, t) => {
        e6.setUTCDate(e6.getUTCDate() + t);
      }, (e6, t) => (t - e6) / 864e5, (e6) => Math.floor(e6 / 864e5));
      TL = Y7.range;
      o5 = ai(0);
      q7 = ai(1);
      G7 = ai(2);
      K7 = ai(3);
      X7 = ai(4);
      Q7 = ai(5);
      Z7 = ai(6);
      FL = o5.range;
      $L = q7.range;
      zL = G7.range;
      OL = K7.range;
      IL = X7.range;
      jL = Q7.range;
      HL = Z7.range;
      l5 = ii(0);
      J7 = ii(1);
      eD = ii(2);
      tD = ii(3);
      rD = ii(4);
      nD = ii(5);
      aD = ii(6);
      UL = l5.range;
      BL = J7.range;
      VL = eD.range;
      WL = tD.range;
      YL = rD.range;
      qL = nD.range;
      GL = aD.range;
      s5 = vt((e6) => {
        e6.setDate(1), e6.setHours(0, 0, 0, 0);
      }, (e6, t) => {
        e6.setMonth(e6.getMonth() + t);
      }, (e6, t) => t.getMonth() - e6.getMonth() + (t.getFullYear() - e6.getFullYear()) * 12, (e6) => e6.getMonth());
      KL = s5.range;
      u5 = vt((e6) => {
        e6.setUTCDate(1), e6.setUTCHours(0, 0, 0, 0);
      }, (e6, t) => {
        e6.setUTCMonth(e6.getUTCMonth() + t);
      }, (e6, t) => t.getUTCMonth() - e6.getUTCMonth() + (t.getUTCFullYear() - e6.getUTCFullYear()) * 12, (e6) => e6.getUTCMonth());
      XL = u5.range;
      wm = vt((e6) => {
        e6.setMonth(0, 1), e6.setHours(0, 0, 0, 0);
      }, (e6, t) => {
        e6.setFullYear(e6.getFullYear() + t);
      }, (e6, t) => t.getFullYear() - e6.getFullYear(), (e6) => e6.getFullYear());
      wm.every = (e6) => !isFinite(e6 = Math.floor(e6)) || !(e6 > 0) ? null : vt((t) => {
        t.setFullYear(Math.floor(t.getFullYear() / e6) * e6), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
      }, (t, r) => {
        t.setFullYear(t.getFullYear() + r * e6);
      });
      QL = wm.range;
      xm = vt((e6) => {
        e6.setUTCMonth(0, 1), e6.setUTCHours(0, 0, 0, 0);
      }, (e6, t) => {
        e6.setUTCFullYear(e6.getUTCFullYear() + t);
      }, (e6, t) => t.getUTCFullYear() - e6.getUTCFullYear(), (e6) => e6.getUTCFullYear());
      xm.every = (e6) => !isFinite(e6 = Math.floor(e6)) || !(e6 > 0) ? null : vt((t) => {
        t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e6) * e6), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
      }, (t, r) => {
        t.setUTCFullYear(t.getUTCFullYear() + r * e6);
      });
      ZL = xm.range;
      Gx = { lab: x7, hcl: b7, "hcl-long": k7, hsl: y7, "hsl-long": w7, cubehelix: E7, "cubehelix-long": R7, rgb: Q0 };
      pD = new Date(Date.UTC(2020, 1, 2, 3, 4, 5));
      mD = "%Y-%m-%d %H:%M";
      Kx = { day: a5, hour: r5, minute: e5, month: s5, second: ym, week: o5, year: wm };
      Xx = { day: i5, hour: n5, minute: t5, month: u5, second: ym, week: l5, year: xm };
      ED = ["domain", "nice", "zero", "interpolate", "round", "range", "reverse", "align", "base", "clamp", "constant", "exponent", "padding", "unknown"];
      RD = { domain: iD, nice: vD, zero: kD, interpolate: hD, round: xD, align: lD, base: sD, clamp: uD, constant: cD, exponent: dD, padding: yD, range: oD, reverse: wD, unknown: bD };
      SD = c5("domain", "range", "reverse", "align", "padding", "round");
      DD = c5("domain", "range", "reverse", "clamp", "interpolate", "nice", "round", "zero");
      em = Math.PI;
      tm = 2 * em;
      Qa = 1e-6;
      ND = tm - Qa;
      rm.prototype = d5.prototype = { constructor: rm, moveTo: function(e6, t) {
        this._ += "M" + (this._x0 = this._x1 = +e6) + "," + (this._y0 = this._y1 = +t);
      }, closePath: function() {
        this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._ += "Z");
      }, lineTo: function(e6, t) {
        this._ += "L" + (this._x1 = +e6) + "," + (this._y1 = +t);
      }, quadraticCurveTo: function(e6, t, r, n) {
        this._ += "Q" + +e6 + "," + +t + "," + (this._x1 = +r) + "," + (this._y1 = +n);
      }, bezierCurveTo: function(e6, t, r, n, a, i) {
        this._ += "C" + +e6 + "," + +t + "," + +r + "," + +n + "," + (this._x1 = +a) + "," + (this._y1 = +i);
      }, arcTo: function(e6, t, r, n, a) {
        e6 = +e6, t = +t, r = +r, n = +n, a = +a;
        var i = this._x1, o = this._y1, l = r - e6, s = n - t, u = i - e6, c = o - t, d = u * u + c * c;
        if (a < 0) throw new Error("negative radius: " + a);
        if (this._x1 === null) this._ += "M" + (this._x1 = e6) + "," + (this._y1 = t);
        else if (d > Qa) if (!(Math.abs(c * l - s * u) > Qa) || !a) this._ += "L" + (this._x1 = e6) + "," + (this._y1 = t);
        else {
          var f = r - i, p = n - o, v = l * l + s * s, y = f * f + p * p, g = Math.sqrt(v), m = Math.sqrt(d), h = a * Math.tan((em - Math.acos((v + d - y) / (2 * g * m))) / 2), w = h / m, b = h / g;
          Math.abs(w - 1) > Qa && (this._ += "L" + (e6 + w * u) + "," + (t + w * c)), this._ += "A" + a + "," + a + ",0,0," + +(c * f > u * p) + "," + (this._x1 = e6 + b * l) + "," + (this._y1 = t + b * s);
        }
      }, arc: function(e6, t, r, n, a, i) {
        e6 = +e6, t = +t, r = +r, i = !!i;
        var o = r * Math.cos(n), l = r * Math.sin(n), s = e6 + o, u = t + l, c = 1 ^ i, d = i ? n - a : a - n;
        if (r < 0) throw new Error("negative radius: " + r);
        this._x1 === null ? this._ += "M" + s + "," + u : (Math.abs(this._x1 - s) > Qa || Math.abs(this._y1 - u) > Qa) && (this._ += "L" + s + "," + u), r && (d < 0 && (d = d % tm + tm), d > ND ? this._ += "A" + r + "," + r + ",0,1," + c + "," + (e6 - o) + "," + (t - l) + "A" + r + "," + r + ",0,1," + c + "," + (this._x1 = s) + "," + (this._y1 = u) : d > Qa && (this._ += "A" + r + "," + r + ",0," + +(d >= em) + "," + c + "," + (this._x1 = e6 + r * Math.cos(a)) + "," + (this._y1 = t + r * Math.sin(a))));
      }, rect: function(e6, t, r, n) {
        this._ += "M" + (this._x0 = this._x1 = +e6) + "," + (this._y0 = this._y1 = +t) + "h" + +r + "v" + +n + "h" + -r + "Z";
      }, toString: function() {
        return this._;
      } };
      LD = d5;
      f5.prototype = { areaStart: function() {
        this._line = 0;
      }, areaEnd: function() {
        this._line = NaN;
      }, lineStart: function() {
        this._point = 0;
      }, lineEnd: function() {
        (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
      }, point: function(e6, t) {
        switch (e6 = +e6, t = +t, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(e6, t) : this._context.moveTo(e6, t);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(e6, t);
            break;
        }
      } };
      FD = xb(bb());
      $D = ["children", "data", "x", "y", "fill", "className", "curve", "innerRef", "defined"];
      ID = xb(bb());
      jD = ["className", "innerRef"];
      md = (0, ls.createContext)(null);
      Mn = (e6, t = {}) => (0, R.jsx)("path", { d: e6, vectorEffect: "non-scaling-stroke", ...t });
      bm = (e6) => (0, R.jsx)("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: e6 });
      UD = bm(Mn("M6.25 6.25L17.75 17.75M17.75 6.25L6.25 17.75", { strokeLinecap: "round" }));
      km = bm(Mn("M15.0002 20L8.4144 13.4142C7.63335 12.6332 7.63335 11.3669 8.4144 10.5858L15.0002 4", { strokeLinecap: "round", strokeLinejoin: "round" }));
      Em = bm(Mn("M9 4L15.5858 10.5858C16.3668 11.3668 16.3668 12.6331 15.5858 13.4142L9 20", { strokeLinecap: "round", strokeLinejoin: "round" }));
      m5 = { photo: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }), (0, R.jsx)("circle", { cx: "9", cy: "9", r: "2" }), (0, R.jsx)("path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" })] }), food: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" }), (0, R.jsx)("path", { d: "M7 2v20" }), (0, R.jsx)("path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" })] }), poultry: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23" }), (0, R.jsx)("path", { d: "m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59" })] }), meat: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3" }), (0, R.jsx)("path", { d: "m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" }), (0, R.jsx)("circle", { cx: "12.5", cy: "8.5", r: "2.5" })] }), fish: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z" }), (0, R.jsx)("path", { d: "M18 12v.5" }), (0, R.jsx)("path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86" }), (0, R.jsx)("path", { d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" }), (0, R.jsx)("path", { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" }), (0, R.jsx)("path", { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" })] }), salad: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M7 21h10" }), (0, R.jsx)("path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }), (0, R.jsx)("path", { d: "M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1" }), (0, R.jsx)("path", { d: "m13 12 4-4" }), (0, R.jsx)("path", { d: "M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2" })] }), bowl: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }), (0, R.jsx)("path", { d: "M7 21h10" }), (0, R.jsx)("path", { d: "M19.5 12 22 6" }), (0, R.jsx)("path", { d: "M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62" }), (0, R.jsx)("path", { d: "M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62" }), (0, R.jsx)("path", { d: "M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62" })] }), bread: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487" }), (0, R.jsx)("path", { d: "M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132" }), (0, R.jsx)("path", { d: "M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42" }), (0, R.jsx)("path", { d: "M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14" }), (0, R.jsx)("path", { d: "M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676" })] }), pizza: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "m12 14-1 1" }), (0, R.jsx)("path", { d: "m13.75 18.25-1.25 1.42" }), (0, R.jsx)("path", { d: "M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" }), (0, R.jsx)("path", { d: "M18.8 9.3a1 1 0 0 0 2.1 7.7" }), (0, R.jsx)("path", { d: "M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" })] }), sandwich: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777" }), (0, R.jsx)("path", { d: "M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25" }), (0, R.jsx)("path", { d: "M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9" }), (0, R.jsx)("path", { d: "m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" }), (0, R.jsx)("rect", { width: "20", height: "4", x: "2", y: "11", rx: "1" })] }), dessert: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M16 13H3" }), (0, R.jsx)("path", { d: "M16 17H3" }), (0, R.jsx)("path", { d: "m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" }), (0, R.jsx)("circle", { cx: "9", cy: "7", r: "2" })] }), fruit: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M12 6.528V3a1 1 0 0 1 1-1h0" }), (0, R.jsx)("path", { d: "M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" })] }), vegetable: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46" }), (0, R.jsx)("path", { d: "M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z" }), (0, R.jsx)("path", { d: "M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z" })] }), drink: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" }), (0, R.jsx)("path", { d: "M5 8h14" }), (0, R.jsx)("path", { d: "M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" }), (0, R.jsx)("path", { d: "m12 8 1-6h2" })] }), coffee: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M10 2v2" }), (0, R.jsx)("path", { d: "M14 2v2" }), (0, R.jsx)("path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }), (0, R.jsx)("path", { d: "M6 2v2" })] }), wine: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M8 22h8" }), (0, R.jsx)("path", { d: "M7 10h10" }), (0, R.jsx)("path", { d: "M12 15v7" }), (0, R.jsx)("path", { d: "M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" })] }), cocktail: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M8 22h8" }), (0, R.jsx)("path", { d: "M12 11v11" }), (0, R.jsx)("path", { d: "m19 3-7 8-7-8Z" })] }), place: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }), (0, R.jsx)("circle", { cx: "12", cy: "10", r: "3" })] }), hotel: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" }), (0, R.jsx)("path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" }), (0, R.jsx)("path", { d: "M12 4v6" }), (0, R.jsx)("path", { d: "M2 18h20" })] }), home: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }), (0, R.jsx)("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })] }), building: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M10 12h4" }), (0, R.jsx)("path", { d: "M10 8h4" }), (0, R.jsx)("path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }), (0, R.jsx)("path", { d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" }), (0, R.jsx)("path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" })] }), flight: (0, R.jsx)(R.Fragment, { children: (0, R.jsx)("path", { d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" }) }), car: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" }), (0, R.jsx)("circle", { cx: "7", cy: "17", r: "2" }), (0, R.jsx)("path", { d: "M9 17h6" }), (0, R.jsx)("circle", { cx: "17", cy: "17", r: "2" })] }), nature: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" }), (0, R.jsx)("path", { d: "M7 16v6" }), (0, R.jsx)("path", { d: "M13 19v3" }), (0, R.jsx)("path", { d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" })] }), product: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M16 10a4 4 0 0 1-8 0" }), (0, R.jsx)("path", { d: "M3.103 6.034h17.794" }), (0, R.jsx)("path", { d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" })] }), clothing: (0, R.jsx)(R.Fragment, { children: (0, R.jsx)("path", { d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" }) }), device: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2" }), (0, R.jsx)("path", { d: "M12 18h.01" })] }), furniture: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" }), (0, R.jsx)("path", { d: "M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" }), (0, R.jsx)("path", { d: "M4 18v2" }), (0, R.jsx)("path", { d: "M20 18v2" }), (0, R.jsx)("path", { d: "M12 4v9" })] }), gift: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M12 7v14" }), (0, R.jsx)("path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" }), (0, R.jsx)("path", { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" }), (0, R.jsx)("rect", { x: "3", y: "7", width: "18", height: "4", rx: "1" })] }), book: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M12 7v14" }), (0, R.jsx)("path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" })] }), person: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("circle", { cx: "12", cy: "8", r: "5" }), (0, R.jsx)("path", { d: "M20 21a8 8 0 0 0-16 0" })] }), pet: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("circle", { cx: "11", cy: "4", r: "2" }), (0, R.jsx)("circle", { cx: "18", cy: "8", r: "2" }), (0, R.jsx)("circle", { cx: "20", cy: "16", r: "2" }), (0, R.jsx)("path", { d: "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" })] }), music: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M9 18V5l12-2v13" }), (0, R.jsx)("circle", { cx: "6", cy: "18", r: "3" }), (0, R.jsx)("circle", { cx: "18", cy: "16", r: "3" })] }), event: (0, R.jsxs)(R.Fragment, { children: [(0, R.jsx)("path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }), (0, R.jsx)("path", { d: "M13 5v2" }), (0, R.jsx)("path", { d: "M13 17v2" }), (0, R.jsx)("path", { d: "M13 11v2" })] }) };
      BD = Object.keys(m5);
      oi = (e6) => function({ size: t = 16, className: r }) {
        return (0, R.jsx)("svg", { width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", className: r, "aria-hidden": "true", children: e6 });
      };
      Rm = oi(Mn("M18.25 15.25V5.75M18.25 5.75H8.75M18.25 5.75L6 18", { strokeLinecap: "round", strokeLinejoin: "round" }));
      g5 = oi(Mn("M4.75 12.7768L10 19.25L19.25 4.75", { strokeLinecap: "round" }));
      WD = oi(Mn("M15.25 8.75V4C15.25 3.30964 14.6904 2.75 14 2.75H4C3.30964 2.75 2.75 3.30964 2.75 4V14C2.75 14.6904 3.30964 15.25 4 15.25H8.75M10 8.75H20C20.6904 8.75 21.25 9.30964 21.25 10V20C21.25 20.6904 20.6904 21.25 20 21.25H10C9.30964 21.25 8.75 20.6904 8.75 20V10C8.75 9.30964 9.30964 8.75 10 8.75Z", { strokeLinecap: "round", strokeLinejoin: "round" }));
      YD = oi((0, R.jsxs)(R.Fragment, { children: [Mn("M12 21.25C6.89137 21.25 2.75 17.1086 2.75 12C2.75 6.89137 6.89137 2.75 12 2.75C17.1086 2.75 21.25 6.89137 21.25 12", { strokeOpacity: 0.3 }), Mn("M21.25 12C21.25 17.1086 17.1086 21.25 12 21.25", { strokeLinecap: "round" })] }));
      v5 = oi(Mn("M12 5.25V12M12 12V18.75M12 12H5.25M12 12H18.75", { strokeLinecap: "round" }));
      qD = oi((0, R.jsx)(R.Fragment, { children: [3.75, 12, 20.25].map((e6) => (0, R.jsx)("circle", { cx: e6, cy: "12", r: "1", fill: "currentColor", vectorEffect: "non-scaling-stroke" }, e6)) }));
      GD = oi((0, R.jsx)("path", { d: "M13.3602 1.8549C12.8126 0.715033 11.1861 0.715035 10.6384 1.8549L8.26986 6.78487C8.26986 6.78487 8.26707 6.78867 8.26265 6.78925L2.81303 7.50272C1.55724 7.66713 1.04518 9.21568 1.97288 10.0903L5.95701 13.8466C5.9588 13.8483 5.95864 13.8502 5.95864 13.8502L4.95808 19.2169C4.72462 20.4691 6.04988 21.4152 7.15912 20.8172L11.9937 18.2111C11.9971 18.2093 12.0015 18.2093 12.0049 18.2111L16.8395 20.8172C17.9488 21.4152 19.274 20.4691 19.0406 19.2169L18.04 13.8502C18.04 13.8502 18.0398 13.8483 18.0416 13.8466L22.0258 10.0903C22.9535 9.21568 22.4414 7.66713 21.1856 7.50272L15.736 6.78925C15.7316 6.78867 15.7288 6.78487 15.7288 6.78487L13.3602 1.8549Z", fill: "currentColor", stroke: "none" }));
      KD = 2e3;
      XD = 1500;
      JD = 320;
      e9 = typeof window > "u" ? _t.useEffect : _t.useLayoutEffect;
      Xl = { scale: 1, x: 0, y: 0 };
      w5 = (e6) => Math.min(4, Math.max(1, e6));
      eb = (e6, t) => Math.min(t, Math.max(-t, e6));
      tb = (e6, t) => Math.hypot(e6.x - t.x, e6.y - t.y);
      rb = (e6, t) => ({ x: (e6.x + t.x) / 2, y: (e6.y + t.y) / 2 });
      rs = ["pointerdown", "wheel", "touchstart"];
      u9 = ["https:", "http:", "mailto:", "tel:"];
      S5 = (0, wa.createContext)(false);
      c9 = (0, ce.jsx)("svg", { "aria-hidden": "true", width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor", children: (0, ce.jsx)("path", { d: "M11.5497 2.03292C11.7307 1.65569 12.2693 1.65569 12.4503 2.03292L15.0189 7.38732C15.0918 7.53919 15.2367 7.64404 15.4041 7.66599L21.3154 8.44106C21.732 8.49569 21.8986 9.0078 21.5935 9.29588L17.2708 13.3775C17.1479 13.4935 17.0924 13.6637 17.1232 13.8297L18.2087 19.6603C18.2853 20.0717 17.8494 20.388 17.4803 20.1888L12.2376 17.3585C12.0894 17.2785 11.9106 17.2785 11.7624 17.3585L6.51969 20.1888C6.15063 20.388 5.71473 20.0717 5.79132 19.6603L6.87675 13.8297C6.90764 13.6637 6.8521 13.4935 6.7292 13.3775L2.40651 9.29588C2.10142 9.0078 2.26803 8.49569 2.68463 8.44106L8.5959 7.66599C8.7633 7.64404 8.90823 7.53919 8.98108 7.38732L11.5497 2.03292Z" }) });
      f9 = [0, 0.5, 1];
      H5 = (e6) => String(e6);
      ti = "var(--ds-teal)";
      sd = ["var(--ds-ink-2)", "var(--ds-ink-3)", "var(--ds-ink-4)"];
      ns = (e6) => sd[e6 % sd.length];
      h9 = (e6) => ({ "--file-series": ns(e6) });
      p9 = 350;
      nb = (e6) => [...e6].reduce((t, r) => t + (r >= "\u2E80" ? 2 : 1), 0);
      k9 = "M0.42 3.09L1.61 2.89L0.48 2.69L1.62 2.43L0.99 2.17L1.97 2.13L1.43 1.9L2.46 1.86L2.15 1.73L2.75 1.64L2.37 1.39L3.35 0.96L2.98 0.79L8.51 0.11L26.87 0.15L26.4 0.56L27.63 0.18L31.8 0.62L38.9 0.13L45.68 0.81L47.76 0.4L55.48 0.77L56.29 1.18L55.58 1.23L58.14 1.65L59.81 1.57L60.9 0.86L60.75 1.02L60.99 1.16L60.77 1.29L60.96 1.36L60.12 1.53L61 1.98L60.66 2.11L60.78 2.4L60.62 2.54L60.91 2.62L60.59 2.74L60.77 2.86L60.64 3.13L60.21 3.27L60.83 4.03L60.31 4.49L60.77 4.95L60.3 5.23L60.56 5.37L60.37 5.65L60.88 5.7L60.33 5.9L60.73 6.04L60.24 6.22L60.41 6.56L53.72 6.69L51.56 7.12L53.3 7.17L53.68 7.37L52.95 7.49L43.88 7.49L43.34 7.17L44.31 7.17L44.04 6.91L36.19 6.62L21.85 7.21L21.55 6.53L20.27 6.65L21.36 6.91L19.71 7.23L16.12 7.16L16.75 7.45L16.16 7.64L16.78 7.65L15.91 7.79L6.54 7.78L2.19 7.22L2.59 6.92L1.52 6.51L1.67 6.34L1.46 6.11L1.89 6.11L1.25 5.8L1.75 5.46L1.07 5.17L1.42 5.03L1.18 4.66L1.6 4.6L0.78 4.06L1.65 3.81L0.57 3.8L1.45 3.75L1.26 3.62L1.67 3.27L1.31 3.25L1.96 3.02L0.68 3.51ZM4.51 7.91L5.27 7.67ZM11.88 7.73L12.5 7.71ZM18.52 7.52L19.25 7.58ZM48.59 7.44L49.2 7.51ZM56.71 7.35L57.69 7.39ZM46.44 7.35L47.22 7.29ZM42.12 7.21L42.92 7.23ZM40.43 7.11L41.23 7.11ZM44.47 7.25L44.94 7.28ZM19.76 7.21L20.66 7.19ZM54.52 7.24L55.14 7.2ZM46.78 7.12L49.14 7.11ZM25.38 7L25.99 7.05ZM40.06 7.06L40.64 6.92ZM17.92 6.98L18.45 6.98ZM31.56 6.87L32.37 6.87ZM51.56 6.74L53.26 6.67ZM59.1 6.78L59.62 6.72ZM21.76 6.42L22.95 6.75ZM16.15 6.52L16.67 6.42ZM17.54 6.49L18.05 6.51ZM0.81 3.97L1.43 3.86ZM58.65 2.16L59.99 2.16ZM0 2.15L0.9 2.03ZM57.21 1.79L57.78 2.15L58.45 1.72ZM0.39 1.96L0.96 1.94ZM59.2 1.89L60.35 1.77ZM55.93 1.38L57.07 1.33ZM59.1 1.38L59.57 1.39ZM57.17 1.29L58.35 1.28ZM59.18 1.23L59.86 1.17ZM55.19 1.1L55.75 1.02ZM53.92 1.05L54.38 1.08ZM2.03 0.84L2.99 0.9ZM59.36 1.02L59.87 1.09ZM56.26 0.83L56.73 0.76ZM46.89 0.54L47.4 0.59ZM48.54 0.56L51.82 0.61ZM28.76 0.57L29.23 0.53ZM30.84 0.35L32.27 0.45ZM32.23 0.33L33.89 0.31ZM39.33 0.17L40.33 0.19Z";
      E9 = "0 0 61 8";
      ab = "http://www.w3.org/2000/svg";
      ib = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
      Kt = (e6) => Math.round(e6 * 10) / 10;
      A9 = class {
        drawn = /* @__PURE__ */ new Map();
        point(e6, t, r) {
          let n = this.drawn.get(e6);
          if (n?.id === t && n.element === r) {
            n.nodes.length > 0 && this.stay(e6, n);
            return;
          }
          n && this.release(n, 200);
          let a = { id: t, element: r, nodes: [], drawMs: 0, stop: () => {
          } };
          this.drawn.set(e6, a), a.stop = _9(r, () => this.draw(e6, a));
        }
        check() {
          for (let [e6, t] of this.drawn) {
            if (!t.place) continue;
            let r = t.element.isConnected ? this.place(t.element) : void 0;
            r && Math.abs(r.left - t.place.left) < 1 && Math.abs(r.top - t.place.top) < 1 && Math.abs(r.width - t.place.width) < 1 && Math.abs(r.height - t.place.height) < 1 || (this.drawn.delete(e6), this.release(t, 200));
          }
        }
        area(e6) {
          return e6.closest("dialog") ?? document.body;
        }
        within(e6, t) {
          let r = ob(this.area(e6)).getBoundingClientRect();
          return { left: t.left - r.left, top: t.top - r.top, width: t.width, height: t.height };
        }
        place(e6) {
          return this.within(e6, e6.getBoundingClientRect());
        }
        draw(e6, t) {
          if (!t.element.isConnected) {
            this.drawn.delete(e6);
            return;
          }
          let r = ob(this.area(t.element)), n = this.place(t.element), a = R9(P9(M9(t.element)));
          if (S9(t.element.getAttribute("data-live-mark"), n, a) === "stroke") {
            let i = C9(a.length);
            if (a.forEach((o, l) => {
              let s = this.within(t.element, o), u = { left: s.left - 0.18 * o.size, top: s.top + s.height - (0.13 + 0.42) * o.size, width: s.width + 2 * 0.18 * o.size, height: 0.42 * o.size };
              t.nodes.push(lb("stroke", t.id, u, E9, k9, i[l].ms, i[l].wait));
            }), t.drawMs = i[i.length - 1].wait + i[i.length - 1].ms, getComputedStyle(t.element).direction === "rtl") for (let o of t.nodes) o.setAttribute("data-rtl", "");
          } else {
            let i = Math.max(n.left, 10), o = Math.min(n.left + n.width, this.area(t.element).clientWidth - 10) - i, l = { left: i - 7, top: n.top - 7, width: o + 14, height: n.height + 14 };
            t.drawMs = L9(o, n.height), t.nodes.push(lb("loop", t.id, l, `0 0 ${Kt(l.width)} ${Kt(l.height)}`, N9(o, n.height), t.drawMs, 0));
          }
          ib() && (t.drawMs = 0), t.place = n;
          for (let i of t.nodes) r.appendChild(i);
          r.getBoundingClientRect();
          for (let i of t.nodes) i.setAttribute("data-phase", "shown");
          this.stay(e6, t);
        }
        stay(e6, t) {
          clearTimeout(t.hold), t.hold = setTimeout(() => {
            this.drawn.get(e6) === t && this.drawn.delete(e6), this.release(t, 400);
          }, t.drawMs + 1100);
        }
        release(e6, t) {
          e6.stop(), clearTimeout(e6.hold);
          for (let r of e6.nodes) {
            if (ib()) {
              r.remove();
              continue;
            }
            r.style.setProperty("--file-live-mark-fade", `${t}ms`), r.setAttribute("data-phase", "leaving"), setTimeout(() => r.remove(), t);
          }
        }
      };
      T9 = 30;
      F9 = 500;
      $9 = 250;
      z9 = 5;
      O9 = 360;
      I9 = 200;
      j9 = 2e3;
      H9 = 280;
      U9 = "cubic-bezier(0.2, 0.7, 0.2, 1)";
      Gc = () => [...document.querySelectorAll("[data-live-id]")];
      B0 = () => [...document.querySelectorAll("[data-live-reveal]")];
      q5 = [];
      B9 = /* @__PURE__ */ new Set(["PhotoCard"]);
      sb = 16;
      W9 = class {
        constructor(e6) {
          this.runtime = e6;
        }
        base = TC();
        data = this.base;
        seq = null;
        own = [];
        sending = Promise.resolve();
        reading = false;
        pending = [];
        started = false;
        listeners = /* @__PURE__ */ new Set();
        marks = new A9();
        open = null;
        details = /* @__PURE__ */ new Set();
        entering = /* @__PURE__ */ new Map();
        gliding = /* @__PURE__ */ new WeakMap();
        enterSlot = 0;
        itemOf = /* @__PURE__ */ new WeakMap();
        lists = /* @__PURE__ */ new Map();
        subscribe = (e6) => (this.listeners.add(e6), () => {
          this.listeners.delete(e6);
        });
        getData = () => this.data;
        getOpen = () => this.open;
        setOpen(e6) {
          this.open !== e6 && (this.open = e6, this.emit());
        }
        holdDetail(e6) {
          return this.details.add(e6), () => {
            this.details.delete(e6);
          };
        }
        drawerOf(e6) {
          let t = this.data.nodes;
          for (let r = e6; r !== void 0; r = Object.keys(t).find((n) => t[n].children.includes(r))) {
            let n = t[r];
            if (n && n.children.length > 0 && (B9.has(n.type) || this.details.has(r))) return r;
          }
          return null;
        }
        start() {
          if (this.started || typeof window > "u") return;
          this.started = true;
          let e6 = this.runtime()?.live;
          e6?.subscribe((r) => this.receive(r));
          let t = this.read();
          t && e6?.hold?.(t);
        }
        item(e6) {
          let t = this.data.nodes[e6];
          if (t?.type !== cm) return;
          let r = this.itemOf.get(t);
          return r || (r = { ...t.props, id: e6 }, this.itemOf.set(t, r)), r;
        }
        items(e6) {
          let t = this.data.nodes[e6];
          if (t?.type !== um) return q5;
          let r = t.children.map((i) => this.data.nodes[i]), n = this.lists.get(e6);
          if (n?.collection === t && r.every((i, o) => i === n.nodes[o])) return n.items;
          let a = t.children.map((i) => this.item(i));
          return this.lists.set(e6, { collection: t, nodes: r, items: a }), a;
        }
        emit() {
          for (let e6 of [...this.listeners]) e6();
        }
        read() {
          let e6 = this.runtime();
          if (!(this.reading || !e6?.request)) return this.reading = true, e6.request("live.read", null).then((t) => {
            this.reading = false, t.status === "ok" && typeof t.seq == "number" && typeof t.data == "string" && (this.seq === null || t.seq > this.seq) ? this.load(t.seq, JSON.parse(t.data)) : this.drain(), t.status === "ok" && this.readBehind();
          }, () => {
            this.reading = false, this.drain();
          });
        }
        readBehind() {
          let e6 = this.seq, t = this.own.filter((n) => n.at !== void 0 && (e6 === null || n.at > e6));
          if (t.length === 0) return;
          let r = t[t.length - 1];
          r.behind = (r.behind ?? 0) + 1, r.behind === 1 ? this.read() : r.behind <= z9 && setTimeout(() => {
            this.own.includes(r) && this.read();
          }, $9 * 2 ** (r.behind - 2));
        }
        load(e6, t) {
          this.base = t, this.seq = e6, this.show(), this.drain();
        }
        show() {
          let e6 = this.seq;
          e6 !== null && (this.own = this.own.filter((t) => t.at === void 0 || t.at > e6)), this.data = this.own.reduce((t, r) => Kl(t, r.op) ? Bc(t, r.op) : t, this.base);
        }
        drain() {
          let e6 = this.pending;
          this.pending = [];
          for (let t of e6) this.apply(t);
          this.emit();
        }
        inStep(e6) {
          return this.seq !== null && e6.seq === this.seq + 1;
        }
        apply(e6) {
          this.inStep(e6) && (Kl(this.base, e6.op) && (this.base = Bc(this.base, e6.op)), this.seq = e6.seq, this.show());
        }
        change(e6) {
          let t = new Map(Gc().map((n) => [n, n.getBoundingClientRect()])), r = new Set(B0());
          e6(), this.emit(), requestAnimationFrame(() => this.settle(t, r));
        }
        write(e6) {
          Kl(this.data, e6) && this.change(() => {
            this.base = Bc(this.base, e6), this.show();
          });
        }
        edit(e6) {
          let t = this.runtime();
          if (!t?.request) return this.write(e6);
          if (!Kl(this.data, e6)) return;
          let r = { op: e6 };
          this.change(() => {
            this.own.push(r), this.show();
          });
          let n = async () => {
            for (; ; ) {
              let a = await t.request("live.write", { op: e6 }).catch(() => ({ status: "unknown" }));
              if (a.status !== "rate_limited") return a;
              await new Promise((i) => setTimeout(i, Math.max(a.retryAfterMs ?? 0, F9)));
            }
          };
          this.sending = this.sending.then(n).then((a) => this.answer(r, a)).catch((a) => {
            console.error(a), this.own = this.own.filter((i) => i !== r), this.show(), this.read();
          });
        }
        answer(e6, t) {
          if (this.own.includes(e6)) {
            if (t.status === "local") return this.own = this.own.filter((r) => r !== e6), this.change(() => {
              Kl(this.base, e6.op) && (this.base = Bc(this.base, e6.op)), this.show();
            });
            if (t.status === "ok" && typeof t.seq == "number") return t.applied ? e6.at = t.seq : this.own = this.own.filter((r) => r !== e6), t.applied && !this.reading && this.inStep({ seq: t.seq }) ? this.change(() => this.apply({ seq: t.seq, op: e6.op })) : ((this.seq === null || t.seq > this.seq) && this.read(), this.change(() => this.show()));
            this.own = this.own.filter((r) => r !== e6), this.change(() => this.show()), t.status === "unknown" && this.read();
          }
        }
        receive(e6) {
          if (e6.kind === "resync") this.read();
          else if (e6.kind === "op") {
            if (this.seq !== null && e6.seq <= this.seq) return;
            if (this.reading || !this.inStep(e6)) {
              this.pending.push(e6), this.read();
              return;
            }
            let t = this.data.nodes, r = new Map(Gc().map((a) => [a, a.getBoundingClientRect()])), n = new Set(B0());
            this.apply(e6), e6.op.op === "add" && !(e6.op.id in t) && this.entering.set(e6.op.id, this.nextEnter()), this.emit(), requestAnimationFrame(() => this.settle(r, n));
          } else this.setOpen(this.drawerOf(e6.id)), this.focus(e6, T9);
        }
        nextEnter() {
          let e6 = performance.now();
          return this.enterSlot = Math.min(Math.max(e6, this.enterSlot + I9), e6 + j9), this.enterSlot - e6;
        }
        settle(e6, t) {
          let r = Gc();
          for (let o of r) this.gliding.get(o)?.cancel();
          let n = B0().filter((o) => !t.has(o));
          for (let o of n) {
            let l = r.find((s) => o.contains(s) && this.entering.has(s.getAttribute("data-live-id")));
            this.enter(o, l ? this.entering.get(l.getAttribute("data-live-id")) : this.nextEnter());
          }
          let a = new Map(r.map((o) => [o, o.getBoundingClientRect()])), i = /* @__PURE__ */ new Map();
          for (let o of r) {
            let l = e6.get(o), s = this.entering.get(o.getAttribute("data-live-id"));
            if (!l) {
              s !== void 0 && !n.some((v) => v.contains(o)) && this.enter(o, s);
              continue;
            }
            let u = a.get(o), c = { x: l.left - u.left, y: l.top - u.top };
            i.set(o, c);
            let d = o.parentElement?.closest("[data-live-id]"), f = (d && i.get(d)) ?? { x: 0, y: 0 }, p = { x: c.x - f.x, y: c.y - f.y };
            Math.abs(p.x) < 1 && Math.abs(p.y) < 1 || matchMedia("(prefers-reduced-motion: reduce)").matches || this.gliding.set(o, o.animate([{ transform: `translate(${p.x}px, ${p.y}px)` }, { transform: "none" }], { duration: H9, easing: U9 }));
          }
          this.entering.clear(), this.marks.check();
        }
        enter(e6, t) {
          e6.style.setProperty("--file-live-enter-delay", `${Math.round(t)}ms`), e6.setAttribute("data-live-enter", ""), setTimeout(() => this.endEnter(e6), t + O9);
        }
        endEnter(e6) {
          e6.removeAttribute("data-live-enter"), e6.style.removeProperty("--file-live-enter-delay");
        }
        focus(e6, t) {
          let r = Gc().find((a) => a.getAttribute("data-live-id") === e6.id);
          if (!r) {
            t > 0 && requestAnimationFrame(() => this.focus(e6, t - 1));
            return;
          }
          if (this.open === e6.id) return;
          let n = r.closest("dialog");
          n ? V9(n, r) : this.runtime()?.live?.reveal(e6.request, r);
          for (let a = r; a; a = a.parentElement?.closest("[data-live-id]")) this.endEnter(a), this.gliding.get(a)?.cancel();
          this.marks.point(e6.actor, e6.id, r);
        }
      };
      jt = new W9(() => window.instinctFile);
      Kc = "owner";
      G9 = () => `item-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
      X9 = { Region: (e6, t) => (0, Se.jsx)(Se.Fragment, { children: t }), Group: (e6, t) => (0, Se.jsx)(R5, { ...e6, children: t }), Rows: (e6, t) => (0, Se.jsx)(C5, { ...e6, children: t }), PhotoCards: (e6, t) => (0, Se.jsx)(B5, { children: t }), Text: (e6, t) => (0, Se.jsx)(N5, { children: t }), Header: (e6) => (0, Se.jsx)(E5, { ...e6 }), Row: (e6) => (0, Se.jsx)(D5, { ...e6 }), PhotoCard: (e6, t) => (0, Se.jsx)(K9, { props: e6, children: t }), Facts: (e6) => (0, Se.jsx)(xd, { ...e6 }), Heading: (e6) => (0, Se.jsx)(L5, { sub: typeof e6.sub == "string" ? e6.sub : void 0, children: fa(e6.text) }), Paragraph: (e6) => (0, Se.jsx)(M5, { children: fa(e6.text) }), Bullets: (e6) => (0, Se.jsx)(P5, { ...e6 }), KeySentence: (e6) => (0, Se.jsx)(_5, { children: fa(e6.text) }), Callout: (e6) => (0, Se.jsx)($5, { title: fa(e6.title), tone: e6.tone, children: fa(e6.text) }), NumberedList: (e6) => (0, Se.jsx)(z5, { ...e6 }), Table: (e6) => (0, Se.jsx)(O5, { ...e6 }), Caption: (e6) => (0, Se.jsx)(T5, { children: fa(e6.text) }), Rule: () => (0, Se.jsx)(F5, {}), Closing: (e6) => (0, Se.jsx)(I5, { children: fa(e6.text) }), Figure: (e6) => (0, Se.jsx)(A5, { ...e6 }), Photos: (e6) => (0, Se.jsx)(Nm, { ...e6 }), BarChart: (e6) => (0, Se.jsx)(U5, { ...e6 }), ButtonLink: (e6) => (0, Se.jsx)(y5, { ...e6, children: fa(e6.label) }) };
      ub = /* @__PURE__ */ new Set();
      Q9 = class extends fd.Component {
        state = { failed: false };
        static getDerivedStateFromError() {
          return { failed: true };
        }
        componentDidCatch(e6) {
          Q5(this.props.id, `could not render as ${this.props.node.type}: ${e6.message}`);
        }
        componentDidUpdate(e6) {
          this.state.failed && e6.node !== this.props.node && this.setState({ failed: false });
        }
        render() {
          return this.state.failed ? null : this.props.children;
        }
      };
      Z5 = (0, fd.memo)(function({ id: e6 }) {
        let t = Pm(e6);
        if (!t || t.type === um || t.type === cm) return null;
        let r = X9[t.type];
        if (!r) return Q5(e6, `has unknown type "${t.type}"; this File's kit cannot render it`), null;
        let n = t.children.map((a) => (0, Ql.jsx)(Z5, { id: a }, a));
        return (0, Ql.jsx)(Q9, { id: e6, node: t, children: (0, Ql.jsx)(md.Provider, { value: e6, children: r(t.props, n) }) });
      });
      eN = { label: "Let\u2019s buy this", request: "I want this product. Check the current offer and prepare checkout for the selected variant. Resolve only essential missing choices in our conversation.", kind: "checkout" };
      cb = (e6, t) => Object.entries(t).every(([r, n]) => e6.options[r] === n);
      nN = (e6) => e6.map((t) => t.src).join(" ");
      db = (e6) => o3(e6.map((t) => t.photos?.length ? t.photos : void 0), nN);
      fb = (e6) => e6.length > 1 ? `${e6[0]}\u2013${e6[e6.length - 1]}` : e6[0];
      om = 320;
      d3 = (e6) => e6.detail || !e6.note ? "detail" : "note";
      ho = (e6) => e6[d3(e6)] ?? "";
      ha = (e6) => !!(e6.photo || e6.photos.length > 0 || e6.price || e6.was || e6.store || e6.rating !== void 0 || e6.badge || e6.url);
      f3 = (e6) => e6 && /^https?:/i.test(e6) ? Cm(e6) : void 0;
      hb = (e6) => e6 && AC.test(e6) ? e6 : f3(e6);
      br = (e6) => typeof e6 == "string" && e6.trim() ? e6 : void 0;
      pb = (e6) => typeof e6 == "number" && Number.isFinite(e6) ? e6 : void 0;
      gb = /* @__PURE__ */ new WeakMap();
      h3 = 22;
      yb = [0, 1, 2, 3, 4].map((e6) => (0, z.jsx)(GD, { size: 12 }, e6));
      Rd = j(be(), 1);
    }
  });

  // page-kit:react-dom/client
  var require_client = __commonJS({
    "page-kit:react-dom/client"(exports, module) {
      module.exports = (init_kit(), __toCommonJS(kit_exports)).ReactDomClient;
    }
  });

  // page-kit:react
  var require_react = __commonJS({
    "page-kit:react"(exports, module) {
      module.exports = (init_kit(), __toCommonJS(kit_exports)).React;
    }
  });

  // page-kit:react/jsx-runtime
  var require_jsx_runtime = __commonJS({
    "page-kit:react/jsx-runtime"(exports, module) {
      module.exports = (init_kit(), __toCommonJS(kit_exports)).ReactJsxRuntime;
    }
  });

  // src/main.tsx
  var import_client = __toESM(require_client());

  // page-kit:@instinct/files
  var { BarChart, Bullets, Button, ButtonLink, Callout, Caption, ChoiceRow, CloseButton, Closing, CompareColumns, CopyButton, DataTable, DotChart, Drawer, DsButton, DsIconButton, Facts, Figure, FileButton, FileCard, FileGround, FileRouter, Group, Header, Heading, ImageFrame, KeySentence, LineChart, Link, List, LiveRegion, NavLink, NumberedList, Paragraph, PhotoCard, PhotoCards, PhotoViewer, Photos, ProductCard, ProductCarousel, ProductDetail, ProductGrid, ProductImage, ProductModal, ProductTable, ProductTile, RangeChart, RecommendationCard, RecommendationGrid, Reveal, Route, Routes, Row, Rows, Rule, Slider, Sparklines, StackedBar, StripArrows, Table, Text, TextField, TextLink, Wordmark, liveListEdits, liveTarget, productBadge, stripTakeoverEvents, useFileContext, useLiveDetail, useLiveItem, useLiveItems, useLiveValue, useLocalState, useLocation, useNavigate, useWakeAgent } = (init_kit(), __toCommonJS(kit_exports)).Files;

  // src/App.tsx
  var import_react = __toESM(require_react());

  // src/photos/portrait.jpg
  var portrait_default = "./NXVV4NWW.jpg";

  // src/photos/study.jpg
  var study_default = "./DUP6GZQ3.jpg";

  // src/photos/ziad.jpg
  var ziad_default = "./UCBA7HXQ.jpg";

  // src/photos/ragab.jpg
  var ragab_default = "./VDZOYXSD.jpg";

  // src/fonts/baloo-arabic.woff2
  var baloo_arabic_default = "./U2PWYYYN.woff2";

  // src/fonts/baloo-latin.woff2
  var baloo_latin_default = "./VLXV3OXE.woff2";

  // src/App.tsx
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var fontCss = `@font-face {
    font-family: 'Baloo Bhaijaan 2';
    font-style: normal;
    font-weight: 400 800;
    font-display: swap;
    src: url(${baloo_arabic_default}) format('woff2');
    unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC;
}
@font-face {
    font-family: 'Baloo Bhaijaan 2';
    font-style: normal;
    font-weight: 400 800;
    font-display: swap;
    src: url(${baloo_latin_default}) format('woff2');
    unicode-range: U+0000-00FF, U+2000-206F, U+20A0-20CF;
}`;
  var nav = [
    { label: "\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629", id: "ali-about" },
    { label: "\u0642\u0631\u0622\u0646", id: "ali-quran" },
    { label: "\u0628\u0648\u062f\u0643\u0627\u0633\u062a", id: "ali-podcast" },
    { label: "\u0623\u063a\u0644\u0649 \u0627\u0644\u0646\u0627\u0633", id: "ali-friends" },
    { label: "\u062a\u0627\u0628\u0639\u0646\u064a", id: "ali-social" }
  ];
  var icons = {
    facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
    tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
    whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
    instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    telegram: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
    youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
  };
  var socials = [
    { icon: "facebook", label: "\u0641\u064A\u0633\u0628\u0648\u0643", handle: "Ali Ahmed", href: "https://www.facebook.com/ali.ahmed.192565" },
    { icon: "instagram", label: "\u0625\u0646\u0633\u062A\u062C\u0631\u0627\u0645", handle: "@ail_elmalkey", href: "https://www.instagram.com/ail_elmalkey/" },
    { icon: "tiktok", label: "\u062A\u064A\u0643 \u062A\u0648\u0643", handle: "@ali_a_o3", href: "https://www.tiktok.com/@ali_a_o3" },
    { icon: "whatsapp", label: "\u0648\u0627\u062A\u0633\u0627\u0628", handle: "0122 658 5929", href: "https://wa.me/201226585929" }
  ];
  function SocialIcon({ name }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { className: "zn-social-svg", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: icons[name], fill: "currentColor" }) });
  }
  var pillars = [
    "\u0627\u062C\u062A\u0647\u0627\u062F",
    "\u062A\u0639\u0644\u0651\u0645",
    "\u0627\u0644\u062A\u0632\u0627\u0645",
    "\u0635\u0628\u0631",
    "\u0634\u063A\u0644"
  ];
  var people = [
    { name: "\u0632\u064A\u0627\u062F \u0645\u062D\u0645\u062F \u063A\u0632\u0627\u0644", tag: "\u0635\u0627\u062D\u0628 \u0639\u0645\u0631\u064A", img: ziad_default, text: null, body: "\u0623\u0639\u0632 \u062D\u062F \u0641\u064A \u062D\u064A\u0627\u062A\u064A \u0648\u0623\u062E\u0648\u064A\u0627... \u0648\u0627\u0642\u0641 \u062C\u0646\u0628\u064A \u0641\u064A \u0643\u0644 \u062D\u0627\u062C\u0629 \u0645\u0646 \u0648\u0627\u062D\u0646\u0627 \u0635\u063A\u064A\u0631\u064A\u0646." },
    { name: "\u0645\u062D\u0645\u062F \u0631\u062C\u0628", tag: "\u0627\u0644\u0633\u0646\u062F", img: ragab_default, text: null, body: "\u0645\u0646 \u0642\u0631\u064A\u0629 \u0637\u0648\u0647\u060C \u0648\u0645\u0646 \u0623\u063A\u0644\u0649 \u0627\u062A\u0646\u064A\u0646 \u0639\u0644\u0649 \u0642\u0644\u0628\u064A. \u0627\u0644\u0633\u0646\u062F \u0648\u0642\u062A \u0627\u0644\u062C\u062F \u0648\u0627\u0644\u0636\u062D\u0643\u0629 \u0648\u0642\u062A \u0627\u0644\u0647\u0632\u0627\u0631." },
    { name: "\u0623\u0647\u0644\u064A", tag: "\u0643\u0644 \u062D\u0627\u062C\u0629", img: null, text: "\u0623\u0647\u0644\u064A", body: "\u062A\u0639\u0628\u0648\u0627 \u0639\u0634\u0627\u0646\u064A \u0643\u062A\u064A\u0631\u060C \u0648\u0643\u0644 \u062E\u0637\u0648\u0629 \u0628\u0639\u0645\u0644\u0647\u0627 \u0647\u064A \u0645\u062D\u0627\u0648\u0644\u0629 \u0645\u0646\u064A \u0623\u0634\u0648\u0641 \u0627\u0644\u062F\u0646\u064A\u0627 \u0641\u064A \u0639\u064A\u0646\u064A\u0647\u0645." }
  ];
  var filters = ["\u0627\u0644\u0643\u0644", "\u0627\u0644\u0633\u0646\u0629 \u062F\u064A", "\u0628\u0639\u062F \u0643\u062F\u0647", "\u0645\u064A\u0646 \u0623\u0646\u0627"];
  var dreamCards = [
    { cat: "\u0628\u0639\u062F \u0643\u062F\u0647", tag: "\u062D\u0644\u0645\u064A", title: "\u0643\u0644\u064A\u0629 \u062D\u0627\u0633\u0628\u0627\u062A \u0648\u0645\u0639\u0644\u0648\u0645\u0627\u062A", body: "\u062D\u0644\u0645\u064A \u0623\u062F\u062E\u0644 \u0643\u0644\u064A\u0629 \u062D\u0627\u0633\u0628\u0627\u062A \u0648\u0645\u0639\u0644\u0648\u0645\u0627\u062A.", link: "\u0634\u0648\u0641 \u0637\u0631\u064A\u0642\u064A", target: "ali-path", mediaText: null, mediaAlt: "\u0643\u0644\u064A\u0629 \u0627\u0644\u062D\u0627\u0633\u0628\u0627\u062A \u0648\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A", mediaImg: "./dream-fci.jpg" },
    { cat: "\u0627\u0644\u0633\u0646\u0629 \u062F\u064A", tag: "\u0627\u0644\u0633\u0646\u0629 \u062F\u064A", title: "\u0627\u0633\u0645\u064A \u064A\u0628\u0642\u0649 \u0645\u0639\u0631\u0648\u0641", body: "\u0623\u0628\u0646\u064A \u0627\u0633\u0645\u064A \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629\u060C \u0648\u0623\u062E\u0644\u0651\u064A \u0623\u064A \u062D\u062F \u064A\u0633\u0645\u0639 \u0639\u0646\u0651\u064A \u064A\u0639\u0631\u0641 \u0625\u0646\u064A \u062C\u0627\u064A \u0628\u062C\u062F.", link: "\u0634\u0648\u0641 \u0637\u0631\u064A\u0642\u064A", target: "ali-path", mediaText: "\u0627\u0644\u0633\u0646\u0629 \u062F\u064A", mediaImg: null },
    { cat: "\u0628\u0639\u062F \u0643\u062F\u0647", tag: "\u0627\u0644\u062D\u0644\u0645", title: "\u062D\u064A\u0627\u0629 \u062A\u0644\u064A\u0642 \u0628\u0623\u0647\u0644\u064A", body: "\u0623\u0648\u0635\u0644 \u0644\u062D\u064A\u0627\u0629 \u062A\u0644\u064A\u0642 \u0628\u0623\u0647\u0644\u064A\u060C \u0648\u0623\u0631\u062F\u0651 \u0644\u0647\u0645 \u062C\u0632\u0621 \u0645\u0646 \u0627\u0644\u0644\u064A \u0639\u0645\u0644\u0648\u0647 \u0639\u0634\u0627\u0646\u064A... \u0648\u0627\u0644\u062D\u0644\u0645 \u0645\u0634 \u0628\u064A\u062A\u0641\u0627\u0648\u0636 \u0639\u0644\u064A\u0647.", link: "\u0643\u0644\u0645\u064A\u0646\u064A", target: "ali-contact", mediaText: "\u062D\u0644\u0645 \u0643\u0628\u064A\u0631", mediaImg: null },
    { cat: "\u0645\u064A\u0646 \u0623\u0646\u0627", tag: "\u0645\u064A\u0646 \u0623\u0646\u0627", title: "\u0635\u0627\u062D\u0628 \u0627\u0644\u062D\u0643\u0627\u064A\u0629", body: "\u0645\u0646 \u0646\u0632\u0644\u0629 \u0627\u0644\u0645\u0634\u0627\u0631\u0642\u0629\u060C \u0645\u0631\u0643\u0632 \u0625\u0647\u0646\u0627\u0633\u064A\u0627\u060C \u0628\u0646\u064A \u0633\u0648\u064A\u0641. \u0628\u064A\u062D\u0644\u0645 \u0628\u0628\u0643\u0631\u0629 \u0623\u062D\u0633\u0646 \u0648\u0628\u064A\u0634\u062A\u063A\u0644 \u0639\u0644\u064A\u0647.", link: "\u0627\u0642\u0631\u0623 \u062D\u0643\u0627\u064A\u062A\u064A", target: "ali-about", mediaText: null, mediaImg: portrait_default }
  ];
  var scrollTo = (id2) => (event) => {
    event.preventDefault();
    document.getElementById(id2)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  function App() {
    const J = (t, p) => (0, import_jsx_runtime.jsxs)(t, p);
    return J(FileCard, { lang: "ar", dir: "rtl", children: [
      J("style", { children: fontCss }),
      J("div", { className: "zn-root", children: [
        J("header", { className: "zn-header", children: J("nav", { className: "zn-nav", children: nav.map((item) => J("a", { className: "zn-nav-link", href: "#" + item.id, onClick: scrollTo(item.id), children: item.label }, item.id)) }) }),
        J("section", { id: "ali-about", className: "zn-hero", children: [
          J("div", { className: "zn-hero-circle" }),
          J("div", { className: "zn-hero-text", children: [
            J("div", { className: "zn-rule" }),
            J("h1", { className: "zn-name", children: "\u0645\u062d\u0645\u062f \u0631\u062c\u0628" }),
            J("div", { className: "zn-ctas", children: [
              J("a", { className: "zn-cta zn-cta-dark", href: "#ali-quran", onClick: scrollTo("ali-quran"), children: "\u0642\u0631\u0622\u0646" }),
              J("a", { className: "zn-cta zn-cta-pink", href: "#ali-podcast", onClick: scrollTo("ali-podcast"), children: "\u0628\u0648\u062f\u0643\u0627\u0633\u062a" })
            ] })
          ] }),
          J("div", { className: "zn-hero-photo", children: J("img", { src: "./mohamed.jpg", alt: "\u0645\u062d\u0645\u062f \u0631\u062c\u0628" }) })
        ] }),
        J("section", { id: "ali-friends", className: "zn-section", children: [
          J("h2", { className: "zn-heading", children: "\u0623\u063a\u0644\u0649 \u0627\u0644\u0646\u0627\u0633" }),
          J("div", { className: "zn-bar" }),
          J("div", { className: "zn-grid zn-grid-3", children: [
            J("article", { className: "zn-card", children: [
              J("div", { className: "zn-card-media zn-card-media-tall", children: J("img", { src: "./NXVV4NWW.jpg", alt: "\u0635\u0648\u0631\u0629 \u0639\u0644\u0649 \u0623\u062d\u0645\u062f" }) }),
              J("h3", { className: "zn-card-title", children: "\u0635\u0627\u062d\u0628 \u0639\u0645\u0631\u064a" })
            ] }, "ali"),
            J("article", { className: "zn-card", children: [
              J("div", { className: "zn-card-media zn-card-media-tall", children: J("span", { className: "zn-card-media-text", children: "\u0623\u0647\u0644\u064a" }) }),
              J("span", { className: "zn-tag", children: "\u0643\u0644 \u062d\u0627\u062c\u0629" }),
              J("h3", { className: "zn-card-title", children: "\u0623\u0647\u0644\u064a" }),
              J("p", { className: "zn-card-body", children: "\u062a\u0639\u0628\u0648\u0627 \u0639\u0634\u0627\u0646\u064a \u0643\u062a\u064a\u0631\u060c \u0648\u0643\u0644 \u062e\u0637\u0648\u0629 \u0628\u0639\u0645\u0644\u0647\u0627 \u0647\u064a \u0645\u062d\u0627\u0648\u0644\u0629 \u0645\u0646\u064a \u0623\u0634\u0648\u0641 \u0627\u0644\u062f\u0646\u064a\u0627 \u0641\u064a \u0639\u064a\u0648\u0646\u0647\u0645." })
            ] }, "family")
          ] })
        ] }),
        J("section", { id: "ali-social", className: "zn-section", children: [
          J("h2", { className: "zn-heading", children: "\u062a\u0627\u0628\u0639\u0646\u064a" }),
          J("div", { className: "zn-bar" }),
          J("div", { className: "zn-social", children: [
            J("a", { className: "zn-social-link", href: "https://www.instagram.com/moo_10000000", target: "_blank", rel: "noreferrer", children: [
              J("span", { className: "zn-social-icon", children: J(SocialIcon, { name: "instagram" }) }),
              J("span", { className: "zn-social-texts", children: [
                J("span", { className: "zn-social-label", children: "\u0625\u0646\u0633\u062a\u062c\u0631\u0627\u0645" }),
                J("span", { className: "zn-social-handle", dir: "ltr", children: "@moo_10000000" })
              ] })
            ] }, "instagram"),
            J("a", { className: "zn-social-link", href: "https://www.tiktok.com/@user622565437", target: "_blank", rel: "noreferrer", children: [
              J("span", { className: "zn-social-icon", children: J(SocialIcon, { name: "tiktok" }) }),
              J("span", { className: "zn-social-texts", children: [
                J("span", { className: "zn-social-label", children: "\u062a\u064a\u0643 \u062a\u0648\u0643" }),
                J("span", { className: "zn-social-handle", dir: "ltr", children: "@user622565437" })
              ] })
            ] }, "tiktok")
          ] })
        ] }),
        J("section", { id: "ali-end", className: "zn-contact", children: [
          J("div", { className: "zn-blob zn-blob-a" }),
          J("div", { className: "zn-blob zn-blob-b" }),
          J("p", { className: "zn-footer", children: "\u0645\u062d\u0645\u062f \u0631\u062c\u0628" })
        ] })
      ] })
    ] });
  }

  // src/main.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(FileRouter, { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App, {}) }));
})();
/*! Bundled license information:

classnames/index.js:
  (*!
  	Copyright (c) 2018 Jed Watson.
  	Licensed under the MIT License (MIT), see
  	http://jedwatson.github.io/classnames
  *)
*/
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-router/dist/development/chunk-BV7QT456.mjs:
react-router/dist/development/chunk-HT4INDD5.mjs:
react-router/dist/development/dom-export.mjs:
react-router/dist/development/index.mjs:
  (**
   * react-router v7.18.3
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

react-router-dom/dist/index.mjs:
  (**
   * react-router-dom v7.18.3
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)
*/
