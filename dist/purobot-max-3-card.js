const xe = "0.2.0";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const B = globalThis, G = B.ShadowRoot && (B.ShadyCSS === void 0 || B.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, X = Symbol(), ie = /* @__PURE__ */ new WeakMap();
let ge = class {
  constructor(e, i, n) {
    if (this._$cssResult$ = !0, n !== X) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (G && e === void 0) {
      const n = i !== void 0 && i.length === 1;
      n && (e = ie.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ie.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ae = (t) => new ge(typeof t == "string" ? t : t + "", void 0, X), me = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((n, s, r) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + t[r + 1], t[0]);
  return new ge(i, t, X);
}, Se = (t, e) => {
  if (G) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const n = document.createElement("style"), s = B.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = i.cssText, t.appendChild(n);
  }
}, ne = G ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const n of e.cssRules) i += n.cssText;
  return Ae(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ke, defineProperty: Ee, getOwnPropertyDescriptor: Ce, getOwnPropertyNames: ze, getOwnPropertySymbols: Pe, getPrototypeOf: Oe } = Object, v = globalThis, se = v.trustedTypes, Ne = se ? se.emptyScript : "", Me = v.reactiveElementPolyfillSupport, R = (t, e) => t, I = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? Ne : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let i = t;
  switch (e) {
    case Boolean:
      i = t !== null;
      break;
    case Number:
      i = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(t);
      } catch {
        i = null;
      }
  }
  return i;
} }, Z = (t, e) => !ke(t, e), re = { attribute: !0, type: String, converter: I, reflect: !1, useDefault: !1, hasChanged: Z };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), v.litPropertyMetadata ?? (v.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let A = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = re) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const n = Symbol(), s = this.getPropertyDescriptor(e, n, i);
      s !== void 0 && Ee(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, i, n) {
    const { get: s, set: r } = Ce(this.prototype, e) ?? { get() {
      return this[i];
    }, set(a) {
      this[i] = a;
    } };
    return { get: s, set(a) {
      const c = s?.call(this);
      r?.call(this, a), this.requestUpdate(e, c, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? re;
  }
  static _$Ei() {
    if (this.hasOwnProperty(R("elementProperties"))) return;
    const e = Oe(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const i = this.properties, n = [...ze(i), ...Pe(i)];
      for (const s of n) this.createProperty(s, i[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const i = litPropertyMetadata.get(e);
      if (i !== void 0) for (const [n, s] of i) this.elementProperties.set(n, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, n] of this.elementProperties) {
      const s = this._$Eu(i, n);
      s !== void 0 && this._$Eh.set(s, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const i = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const s of n) i.unshift(ne(s));
    } else e !== void 0 && i.push(ne(e));
    return i;
  }
  static _$Eu(e, i) {
    const n = i.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const n of i.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Se(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, i, n) {
    this._$AK(e, n);
  }
  _$ET(e, i) {
    const n = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, n);
    if (s !== void 0 && n.reflect === !0) {
      const r = (n.converter?.toAttribute !== void 0 ? n.converter : I).toAttribute(i, n.type);
      this._$Em = e, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(e, i) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const r = n.getPropertyOptions(s), a = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : I;
      this._$Em = s;
      const c = a.fromAttribute(i, r.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, i, n, s = !1, r) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (r = this[e]), n ?? (n = a.getPropertyOptions(e)), !((n.hasChanged ?? Z)(r, i) || n.useDefault && n.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
      this.C(e, i, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, i, { useDefault: n, reflect: s, wrapped: r }, a) {
    n && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, a ?? i ?? this[e]), r !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (i = void 0), this._$AL.set(e, i)), s === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [s, r] of this._$Ep) this[s] = r;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, r] of n) {
        const { wrapped: a } = r, c = this[s];
        a !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, r, c);
      }
    }
    let e = !1;
    const i = this._$AL;
    try {
      e = this.shouldUpdate(i), e ? (this.willUpdate(i), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (n) {
      throw e = !1, this._$EM(), n;
    }
    e && this._$AE(i);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((i) => i.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((i) => this._$ET(i, this[i]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
A.elementStyles = [], A.shadowRootOptions = { mode: "open" }, A[R("elementProperties")] = /* @__PURE__ */ new Map(), A[R("finalized")] = /* @__PURE__ */ new Map(), Me?.({ ReactiveElement: A }), (v.reactiveElementVersions ?? (v.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const T = globalThis, ae = (t) => t, W = T.trustedTypes, oe = W ? W.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, fe = "$lit$", f = `lit$${Math.random().toFixed(9).slice(2)}$`, ve = "?" + f, Re = `<${ve}>`, b = document, D = () => b.createComment(""), H = (t) => t === null || typeof t != "object" && typeof t != "function", Q = Array.isArray, Te = (t) => Q(t) || typeof t?.[Symbol.iterator] == "function", K = `[ 	
\f\r]`, O = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ce = /-->/g, le = />/g, y = RegExp(`>|${K}(?:([^\\s"'>=/]+)(${K}*=${K}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), de = /'/g, _e = /"/g, ye = /^(?:script|style|textarea|title)$/i, Ue = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), d = Ue(1), E = Symbol.for("lit-noChange"), l = Symbol.for("lit-nothing"), pe = /* @__PURE__ */ new WeakMap(), $ = b.createTreeWalker(b, 129);
function $e(t, e) {
  if (!Q(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return oe !== void 0 ? oe.createHTML(e) : e;
}
const Le = (t, e) => {
  const i = t.length - 1, n = [];
  let s, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = O;
  for (let c = 0; c < i; c++) {
    const o = t[c];
    let h, p, _ = -1, u = 0;
    for (; u < o.length && (a.lastIndex = u, p = a.exec(o), p !== null); ) u = a.lastIndex, a === O ? p[1] === "!--" ? a = ce : p[1] !== void 0 ? a = le : p[2] !== void 0 ? (ye.test(p[2]) && (s = RegExp("</" + p[2], "g")), a = y) : p[3] !== void 0 && (a = y) : a === y ? p[0] === ">" ? (a = s ?? O, _ = -1) : p[1] === void 0 ? _ = -2 : (_ = a.lastIndex - p[2].length, h = p[1], a = p[3] === void 0 ? y : p[3] === '"' ? _e : de) : a === _e || a === de ? a = y : a === ce || a === le ? a = O : (a = y, s = void 0);
    const g = a === y && t[c + 1].startsWith("/>") ? " " : "";
    r += a === O ? o + Re : _ >= 0 ? (n.push(h), o.slice(0, _) + fe + o.slice(_) + f + g) : o + f + (_ === -2 ? c : g);
  }
  return [$e(t, r + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class j {
  constructor({ strings: e, _$litType$: i }, n) {
    let s;
    this.parts = [];
    let r = 0, a = 0;
    const c = e.length - 1, o = this.parts, [h, p] = Le(e, i);
    if (this.el = j.createElement(h, n), $.currentNode = this.el.content, i === 2 || i === 3) {
      const _ = this.el.content.firstChild;
      _.replaceWith(..._.childNodes);
    }
    for (; (s = $.nextNode()) !== null && o.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const _ of s.getAttributeNames()) if (_.endsWith(fe)) {
          const u = p[a++], g = s.getAttribute(_).split(f), w = /([.?@])?(.*)/.exec(u);
          o.push({ type: 1, index: r, name: w[2], strings: g, ctor: w[1] === "." ? He : w[1] === "?" ? je : w[1] === "@" ? qe : F }), s.removeAttribute(_);
        } else _.startsWith(f) && (o.push({ type: 6, index: r }), s.removeAttribute(_));
        if (ye.test(s.tagName)) {
          const _ = s.textContent.split(f), u = _.length - 1;
          if (u > 0) {
            s.textContent = W ? W.emptyScript : "";
            for (let g = 0; g < u; g++) s.append(_[g], D()), $.nextNode(), o.push({ type: 2, index: ++r });
            s.append(_[u], D());
          }
        }
      } else if (s.nodeType === 8) if (s.data === ve) o.push({ type: 2, index: r });
      else {
        let _ = -1;
        for (; (_ = s.data.indexOf(f, _ + 1)) !== -1; ) o.push({ type: 7, index: r }), _ += f.length - 1;
      }
      r++;
    }
  }
  static createElement(e, i) {
    const n = b.createElement("template");
    return n.innerHTML = e, n;
  }
}
function C(t, e, i = t, n) {
  if (e === E) return e;
  let s = n !== void 0 ? i._$Co?.[n] : i._$Cl;
  const r = H(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(t), s._$AT(t, i, n)), n !== void 0 ? (i._$Co ?? (i._$Co = []))[n] = s : i._$Cl = s), s !== void 0 && (e = C(t, s._$AS(t, e.values), s, n)), e;
}
class De {
  constructor(e, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: i }, parts: n } = this._$AD, s = (e?.creationScope ?? b).importNode(i, !0);
    $.currentNode = s;
    let r = $.nextNode(), a = 0, c = 0, o = n[0];
    for (; o !== void 0; ) {
      if (a === o.index) {
        let h;
        o.type === 2 ? h = new q(r, r.nextSibling, this, e) : o.type === 1 ? h = new o.ctor(r, o.name, o.strings, this, e) : o.type === 6 && (h = new Be(r, this, e)), this._$AV.push(h), o = n[++c];
      }
      a !== o?.index && (r = $.nextNode(), a++);
    }
    return $.currentNode = b, s;
  }
  p(e) {
    let i = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, i), i += n.strings.length - 2) : n._$AI(e[i])), i++;
  }
}
class q {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, i, n, s) {
    this.type = 2, this._$AH = l, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && e?.nodeType === 11 && (e = i.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, i = this) {
    e = C(this, e, i), H(e) ? e === l || e == null || e === "" ? (this._$AH !== l && this._$AR(), this._$AH = l) : e !== this._$AH && e !== E && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Te(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== l && H(this._$AH) ? this._$AA.nextSibling.data = e : this.T(b.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: i, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = j.createElement($e(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(i);
    else {
      const r = new De(s, this), a = r.u(this.options);
      r.p(i), this.T(a), this._$AH = r;
    }
  }
  _$AC(e) {
    let i = pe.get(e.strings);
    return i === void 0 && pe.set(e.strings, i = new j(e)), i;
  }
  k(e) {
    Q(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let n, s = 0;
    for (const r of e) s === i.length ? i.push(n = new q(this.O(D()), this.O(D()), this, this.options)) : n = i[s], n._$AI(r), s++;
    s < i.length && (this._$AR(n && n._$AB.nextSibling, s), i.length = s);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); e !== this._$AB; ) {
      const n = ae(e).nextSibling;
      ae(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class F {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, n, s, r) {
    this.type = 1, this._$AH = l, this._$AN = void 0, this.element = e, this.name = i, this._$AM = s, this.options = r, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = l;
  }
  _$AI(e, i = this, n, s) {
    const r = this.strings;
    let a = !1;
    if (r === void 0) e = C(this, e, i, 0), a = !H(e) || e !== this._$AH && e !== E, a && (this._$AH = e);
    else {
      const c = e;
      let o, h;
      for (e = r[0], o = 0; o < r.length - 1; o++) h = C(this, c[n + o], i, o), h === E && (h = this._$AH[o]), a || (a = !H(h) || h !== this._$AH[o]), h === l ? e = l : e !== l && (e += (h ?? "") + r[o + 1]), this._$AH[o] = h;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === l ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class He extends F {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === l ? void 0 : e;
  }
}
class je extends F {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== l);
  }
}
class qe extends F {
  constructor(e, i, n, s, r) {
    super(e, i, n, s, r), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = C(this, e, i, 0) ?? l) === E) return;
    const n = this._$AH, s = e === l && n !== l || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, r = e !== l && (n === l || s);
    s && this.element.removeEventListener(this.name, this, n), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Be {
  constructor(e, i, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    C(this, e);
  }
}
const Ie = T.litHtmlPolyfillSupport;
Ie?.(j, q), (T.litHtmlVersions ?? (T.litHtmlVersions = [])).push("3.3.3");
const We = (t, e, i) => {
  const n = i?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const r = i?.renderBefore ?? null;
    n._$litPart$ = s = new q(e.insertBefore(D(), r), r, void 0, i ?? {});
  }
  return s._$AI(t), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const U = globalThis;
class k extends A {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var i;
    const e = super.createRenderRoot();
    return (i = this.renderOptions).renderBefore ?? (i.renderBefore = e.firstChild), e;
  }
  update(e) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = We(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return E;
  }
}
k._$litElement$ = !0, k.finalized = !0, U.litElementHydrateSupport?.({ LitElement: k });
const Fe = U.litElementPolyfillSupport;
Fe?.({ LitElement: k });
(U.litElementVersions ?? (U.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const be = (t) => (e, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ve = { attribute: !0, type: String, converter: I, reflect: !1, hasChanged: Z }, Ke = (t = Ve, e, i) => {
  const { kind: n, metadata: s } = i;
  let r = globalThis.litPropertyMetadata.get(s);
  if (r === void 0 && globalThis.litPropertyMetadata.set(s, r = /* @__PURE__ */ new Map()), n === "setter" && ((t = Object.create(t)).wrapped = !0), r.set(i.name, t), n === "accessor") {
    const { name: a } = i;
    return { set(c) {
      const o = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(a, o, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(a, void 0, t, c), c;
    } };
  }
  if (n === "setter") {
    const { name: a } = i;
    return function(c) {
      const o = this[a];
      e.call(this, c), this.requestUpdate(a, o, t, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function Y(t) {
  return (e, i) => typeof i == "object" ? Ke(t, e, i) : ((n, s, r) => {
    const a = s.hasOwnProperty(r);
    return s.constructor.createProperty(r, n), a ? Object.getOwnPropertyDescriptor(s, r) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ee(t) {
  return Y({ ...t, state: !0, attribute: !1 });
}
const he = {
  // Status / sensors
  litter_state: "state",
  // device_status is "Online" / "Offline". The header already shows that from
  // the power switch. Mapping it here replaced the work state (Idle, Cleaning).
  error_message: "error",
  power: "power",
  rssi: "rssi",
  litter_level: "litter_level",
  sand_lack: "litter",
  // binary: litter low problem (not the % gauge)
  litter_weight: "litter_weight",
  waste_bin: "wastebin",
  // binary: box_full
  waste_bin_presence: "wastebin_presence",
  garbage_bag_box_state: "bag_state",
  package_used: "package_used",
  total_package: "total_package",
  odor_eliminator_n50_left_days: "n50",
  odor_eliminator_n60_left_days: "n60",
  purification_n60_left_days: "purification",
  sand_tray_left_days: "sand_tray",
  last_pack_time: "last_pack",
  last_bag_replacement_time: "last_bag",
  toilet_occupied: "toilet_occupied",
  frequent_use: "frequent_use",
  litter_tray_installed: "litter_tray",
  low_power: "low_power",
  n60_deodorize_presence: "n60_module",
  weight_error: "weight_error",
  deodorization_running: "deodorizing",
  litter_last_event: "last_event",
  last_used_by: "last_used_by",
  times_used: "times_used",
  average_time: "average_use",
  total_time: "total_use",
  // Buttons
  start_scoop: "clean",
  dump_litter: "dump",
  level_litter: "level",
  deodorize: "deodorize",
  start_maintenance: "start_maintenance",
  exit_maintenance: "exit_maintenance",
  reset_n50_odor_eliminator: "reset_n50",
  reset_n60_odor_eliminator: "reset_n60",
  action_pause: "pause_cleaning",
  action_continue: "resume",
  action_reset: "reset_cycle",
  ptz_left: "ptz_left",
  ptz_right: "ptz_right",
  ptz_stop: "ptz_stop",
  ptz_flip: "ptz_flip",
  // Switches
  auto_clean: "auto_clean",
  avoid_repeat_clean: "avoid_repeat",
  periodic_cleaning: "periodic_cleaning",
  auto_deodor: "auto_deodor",
  periodic_deodorizing: "periodic_deodorizing",
  deep_deodor: "deep_deodor",
  cont_rotation: "continuous_rotation",
  deep_cleaning: "deep_cleaning",
  sand_saving: "enhanced_adsorption",
  light_weight: "light_weight",
  child_lock: "child_lock",
  child_lock_lb: "child_lock",
  display: "display",
  do_not_disturb: "do_not_disturb",
  kitten_mode: "kitten_mode",
  waste_covering: "waste_covering",
  light_assist: "light_assist",
  camera_light: "camera_light",
  toilet_light: "toilet_light",
  privacy_mode: "privacy_mode",
  privacy_camera_off: "privacy_camera_off",
  privacy_camera_inward: "privacy_camera_inward",
  privacy_microphone_off: "privacy_mic_off",
  microphone: "microphone",
  night_vision: "night_vision",
  video_timestamp: "video_timestamp",
  pet_tracking: "pet_tracking",
  highlight: "pet_tracking",
  system_notification: "system_sound",
  lack_liquid_notify: "lack_liquid_notify",
  pet_visit_notif: "pet_visit_notify",
  litter_full_notify: "litter_full_notify",
  pet_in_notify: "pet_in_notify",
  work_notify: "work_notify",
  deodorant_n50_notify: "n50_notify",
  deodorant_n60_notify: "n60_notify",
  lack_sand_notify: "sand_notify",
  work_log_notify: "work_log_notify",
  pet_toileting_notif: "toileting_notify",
  ai_ph_detection: "ai_ph",
  ai_yowling: "ai_yowling",
  soft_stool: "soft_stool",
  soft_stool_stop_cleaning: "soft_stool_stop",
  // Number / select
  cleaning_delay: "cleaning_delay",
  avoid_repeat_cleaning_interval: "cleaning_interval",
  litter_type: "litter_type"
}, ue = {
  state: "state",
  error: "error",
  power: "power",
  rssi: "rssi",
  "litter level": "litter_level",
  litter: "litter",
  "litter weight": "litter_weight",
  wastebin: "wastebin",
  "waste bin": "wastebin",
  "wastebin filled": "wastebin",
  "wastebin presence": "wastebin_presence",
  "sand lack": "litter",
  "litter tray installed": "litter_tray",
  "frequent use detection": "frequent_use",
  "toilet occupied": "toilet_occupied",
  "n60 deodorizer module state": "n60_module",
  "weight error": "weight_error",
  deodorization: "deodorizing",
  "total package": "total_package",
  "purification n60 left days": "purification",
  "sand tray left days": "sand_tray",
  "last pack time": "last_pack",
  "last bag replacement": "last_bag",
  "n50 odor eliminator": "n50",
  "n60 odor eliminator": "n60",
  "last event": "last_event",
  "last used by": "last_used_by",
  "times used": "times_used",
  "average use": "average_use",
  "total use": "total_use",
  "start/resume cleaning": "clean",
  scoop: "clean",
  "action : pause": "pause_cleaning",
  "action : continue": "resume",
  "action : reset": "reset_cycle",
  "maintenance : start": "start_maintenance",
  "maintenance : exit": "exit_maintenance",
  "dump litter": "dump",
  "level litter": "level",
  deodorize: "deodorize",
  "start maintenance mode": "start_maintenance",
  "exit maintenance mode": "exit_maintenance",
  "reset n50 odor eliminator": "reset_n50",
  "reset n60 odor eliminator": "reset_n60",
  "pause cleaning": "pause_cleaning",
  "pause litter dumping": "pause_dumping",
  "pause exiting maintenance mode": "pause_exit_maintenance",
  "resume litter dumping": "resume_dumping",
  "resume exiting maintenance mode": "resume_exit_maintenance",
  "auto cleaning": "auto_clean",
  "avoid repeat cleaning": "avoid_repeat",
  "periodic cleaning": "periodic_cleaning",
  "auto deodorizing": "auto_deodor",
  "periodic deodorizing": "periodic_deodorizing",
  "deep deodorizing": "deep_deodor",
  "cleaning delay": "cleaning_delay",
  "cleaning interval": "cleaning_interval",
  "continuous rotation": "continuous_rotation",
  "deep cleaning": "deep_cleaning",
  "enhanced adsorption": "enhanced_adsorption",
  "litter saving": "enhanced_adsorption",
  "light weight cleaning disabled": "light_weight",
  "light weight": "light_weight",
  "waste covering": "waste_covering",
  "light on cleaning": "light_assist",
  "camera light indicator": "camera_light",
  "light on toileting": "toilet_light",
  "privacy mode": "privacy_mode",
  "privacy: camera off": "privacy_camera_off",
  "privacy: camera inward": "privacy_camera_inward",
  "privacy: microphone off": "privacy_mic_off",
  camera: "camera",
  "camera stream": "camera_feed",
  microphone: "microphone",
  "night vision": "night_vision",
  "display timestamp": "video_timestamp",
  "pet tracking": "pet_tracking",
  "pet tracking highlight": "pet_tracking",
  "system sound": "system_sound",
  "notif on purifying liquid shortage": "lack_liquid_notify",
  "notif on pet visit": "pet_visit_notify",
  "notif on waste bin full": "litter_full_notify",
  "notif on pet appeared": "pet_in_notify",
  "notif on pet toileting": "toileting_notify",
  "notif on device cleaning": "work_notify",
  "notif on n50 replacement need": "n50_notify",
  "notif on n60 replacement need": "n60_notify",
  "notif on litter shortage": "sand_notify",
  "notif on executing scheduled tasks": "work_log_notify",
  "ai ph detection": "ai_ph",
  "ai yowling detection": "ai_yowling",
  "ai soft stool detection": "soft_stool",
  "stop cleaning on soft stool detected": "soft_stool_stop",
  "ptz left": "ptz_left",
  "ptz right": "ptz_right",
  "ptz stop": "ptz_stop",
  "ptz flip": "ptz_flip",
  "child lock": "child_lock",
  display: "display",
  "do not disturb": "do_not_disturb",
  "kitten mode": "kitten_mode",
  "litter type": "litter_type"
}, x = {
  state: "State",
  error: "Error",
  power: "Power",
  rssi: "RSSI",
  litter_level: "Litter level",
  litter: "Litter low",
  litter_weight: "Litter weight",
  wastebin: "Wastebin",
  wastebin_presence: "Wastebin present",
  bag_state: "Bag state",
  package_used: "Bags used",
  total_package: "Bags total",
  n50: "N50",
  n60: "N60",
  purification: "Purification",
  sand_tray: "Sand tray",
  last_pack: "Last pack",
  last_bag: "Bag replaced",
  toilet_occupied: "Occupied",
  frequent_use: "Frequent use",
  litter_tray: "Tray issue",
  low_power: "Low power",
  n60_module: "N60 missing",
  weight_error: "Weight error",
  deodorizing: "Deodorizing",
  last_event: "Last event",
  last_used_by: "Last used by",
  times_used: "Times used",
  average_use: "Average use",
  total_use: "Total use",
  clean: "Clean",
  dump: "Dump",
  level: "Level",
  deodorize: "Deodorize",
  resume: "Resume",
  reset_cycle: "Stop",
  start_maintenance: "Start maintenance",
  exit_maintenance: "Exit maintenance",
  reset_n50: "Reset N50",
  reset_n60: "Reset N60",
  pause_cleaning: "Pause cleaning",
  pause_dumping: "Pause dumping",
  pause_exit_maintenance: "Pause exit maintenance",
  resume_dumping: "Resume dumping",
  resume_exit_maintenance: "Resume exit maintenance",
  auto_clean: "Auto clean",
  avoid_repeat: "Avoid repeat",
  periodic_cleaning: "Periodic cleaning",
  auto_deodor: "Auto deodorize",
  periodic_deodorizing: "Periodic deodorize",
  deep_deodor: "Deep deodorize",
  cleaning_delay: "Cleaning delay",
  cleaning_interval: "Cleaning interval",
  continuous_rotation: "Continuous rotation",
  deep_cleaning: "Deep cleaning",
  enhanced_adsorption: "Litter saving",
  light_weight: "Light weight",
  child_lock: "Child lock",
  display: "Display",
  do_not_disturb: "Do not disturb",
  kitten_mode: "Kitten mode",
  litter_type: "Litter type",
  waste_covering: "Waste covering",
  light_assist: "Light on cleaning",
  camera_light: "Camera light",
  toilet_light: "Light on toileting",
  privacy_mode: "Privacy mode",
  privacy_camera_off: "Camera off",
  privacy_camera_inward: "Camera inward",
  privacy_mic_off: "Microphone off",
  camera: "Camera",
  microphone: "Microphone",
  night_vision: "Night vision",
  video_timestamp: "Timestamp",
  pet_tracking: "Pet tracking",
  system_sound: "System sound",
  lack_liquid_notify: "Liquid low alert",
  pet_visit_notify: "Visit alert",
  litter_full_notify: "Bin full alert",
  pet_in_notify: "Pet inside alert",
  work_notify: "Cleaning alert",
  n50_notify: "N50 alert",
  n60_notify: "N60 alert",
  sand_notify: "Litter low alert",
  work_log_notify: "Schedule alert",
  toileting_notify: "Toileting alert",
  ai_ph: "AI pH detection",
  ai_yowling: "AI yowling detection",
  soft_stool: "AI soft stool detection",
  soft_stool_stop: "Stop clean on soft stool",
  camera_feed: "Camera",
  ptz_left: "Pan left",
  ptz_right: "Pan right",
  ptz_stop: "Stop pan",
  ptz_flip: "Flip"
}, Je = {
  clean: "mdi:broom",
  dump: "mdi:delete-circle-outline",
  level: "mdi:spirit-level",
  deodorize: "mdi:spray",
  resume: "mdi:play",
  reset_cycle: "mdi:stop",
  ptz_left: "mdi:arrow-left",
  ptz_right: "mdi:arrow-right",
  ptz_stop: "mdi:stop",
  ptz_flip: "mdi:flip-horizontal",
  pause_cleaning: "mdi:pause",
  pause_dumping: "mdi:pause",
  pause_exit_maintenance: "mdi:pause",
  resume_dumping: "mdi:play",
  resume_exit_maintenance: "mdi:play",
  start_maintenance: "mdi:progress-wrench",
  exit_maintenance: "mdi:location-exit",
  reset_n50: "mdi:restart",
  reset_n60: "mdi:restart",
  litter_level: "mdi:gauge-low",
  wastebin: "mdi:trash-can",
  n50: "mdi:scent",
  n60: "mdi:air-filter",
  auto_clean: "mdi:broom",
  avoid_repeat: "mdi:repeat",
  periodic_cleaning: "mdi:calendar",
  auto_deodor: "mdi:air-filter",
  periodic_deodorizing: "mdi:calendar-multiple-check",
  do_not_disturb: "mdi:minus-circle",
  cleaning_delay: "mdi:clock",
  cleaning_interval: "mdi:timer-pause"
}, Ge = [
  [/_start_scoop$/i, "clean"],
  [/_dump_litter$/i, "dump"],
  [/_level_litter$/i, "level"],
  [/_deodorize$/i, "deodorize"],
  [/_start_maintenance$/i, "start_maintenance"],
  [/_exit_maintenance$/i, "exit_maintenance"],
  [/_reset_n50/i, "reset_n50"],
  [/_reset_n60/i, "reset_n60"],
  [/_litter_level$/i, "litter_level"],
  [/_litter_weight$/i, "litter_weight"],
  [/_odor_eliminator_n50/i, "n50"],
  [/_odor_eliminator_n60/i, "n60"],
  [/_purification_n60/i, "n60"],
  [/_waste_bin$/i, "wastebin"],
  [/_sand_lack$/i, "litter"],
  [/_garbage_bag/i, "bag_state"],
  [/_package_used$/i, "package_used"],
  [/_auto_clean$/i, "auto_clean"],
  [/_periodic_cleaning$/i, "periodic_cleaning"],
  [/_cleaning_delay$/i, "cleaning_delay"],
  [/_avoid_repeat_cleaning_interval$/i, "cleaning_interval"],
  [/_litter_type$/i, "litter_type"],
  [/_last_used_by$/i, "last_used_by"],
  [/_times_used$/i, "times_used"],
  [/_average_time$/i, "average_use"],
  [/_total_time$/i, "total_use"],
  [/_litter_last_event$/i, "last_event"],
  [/_error_message$/i, "error"],
  [/_total_package$/i, "total_package"],
  [/_purification_n60/i, "purification"],
  [/_sand_tray/i, "sand_tray"],
  [/_action_pause$/i, "pause_cleaning"],
  [/_action_continue$/i, "resume"],
  [/_action_reset$/i, "reset_cycle"],
  [/_waste_covering$/i, "waste_covering"],
  [/_toilet_occupied$/i, "toilet_occupied"],
  [/_frequent_use$/i, "frequent_use"]
];
function J(t) {
  return t.toLowerCase().replace(/^petkit\s+/i, "").replace(/^purobot\s+max\s*3\s*/i, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
}
function Xe(t, e, i) {
  const n = t.translation_key?.toLowerCase(), s = t.entity_id.split(".", 1)[0];
  if (n === "camera")
    return {
      role: s === "camera" ? "camera_feed" : "camera",
      strength: 3
    };
  if (n && he[n])
    return { role: he[n], strength: 3 };
  if (t.unique_id) {
    for (const [c, o] of Ge)
      if (c.test(t.unique_id))
        return { role: o, strength: 2 };
  }
  const r = e?.attributes.friendly_name || t.name || t.original_name || "";
  let a = J(r);
  if (i && (a = J(a.replace(J(i), ""))), ue[a])
    return { role: ue[a], strength: 1 };
  if (a.startsWith("pause ")) {
    if (a.includes("dump")) return { role: "pause_dumping", strength: 1 };
    if (a.includes("maintenance"))
      return { role: "pause_exit_maintenance", strength: 1 };
    if (a.includes("clean")) return { role: "pause_cleaning", strength: 1 };
  }
  if (a.startsWith("resume ")) {
    if (a.includes("dump")) return { role: "resume_dumping", strength: 1 };
    if (a.includes("maintenance"))
      return { role: "resume_exit_maintenance", strength: 1 };
  }
}
function Ze(t, e) {
  const i = t.split(".", 1)[0];
  return e === "litter_level" && i === "sensor" || e === "wastebin" && i === "binary_sensor" || e === "litter" && i === "binary_sensor" ? 2 : 1;
}
function we(t, e) {
  return t.devices?.[e];
}
function L(t) {
  return t && (t.name_by_user || t.name || t.model) || "Purobot Max 3";
}
function Qe(t, e) {
  const i = we(t, e), n = L(i), s = {}, r = {}, a = Object.values(t.entities || {}).filter(
    (c) => c.device_id === e && !c.disabled_by
  );
  for (const c of a) {
    const o = t.states[c.entity_id], h = Xe(c, o, n);
    if (!h) continue;
    const { role: p, strength: _ } = h, u = _ * 10 + Ze(c.entity_id, p), g = r[p] ?? -1, w = s[p] ? t.states[s[p]] : void 0;
    (!s[p] || !w || u > g) && (s[p] = c.entity_id, r[p] = u);
  }
  return s;
}
function Ye(t) {
  if (!t || m(t)) return null;
  const e = Number.parseFloat(t.state);
  if (!Number.isFinite(e)) return null;
  const i = String(t.attributes.unit_of_measurement || "").trim().toLowerCase();
  return i === "%" || i.includes("percent") ? Math.max(0, Math.min(100, e)) : e > 0 && e <= 1 ? Math.round(e * 1e3) / 10 : e >= 0 && e <= 100 ? e : null;
}
function M(t, e) {
  if (e)
    return t.states[e];
}
function m(t) {
  return t ? t.state === "unavailable" || t.state === "unknown" : !0;
}
function et(t) {
  return t ? t.state === "unavailable" : !0;
}
function S(t) {
  return t?.state === "on" || t?.state === "true";
}
function N(t, e) {
  if (!e) return "—";
  if (t.formatEntityState)
    try {
      return t.formatEntityState(e);
    } catch {
    }
  const i = e.attributes.unit_of_measurement;
  return i ? `${e.state} ${i}` : e.state;
}
function tt(t) {
  if (!t || m(t)) return null;
  const e = Number.parseFloat(t.state);
  return Number.isFinite(e) ? e : null;
}
function it(t, e) {
  const i = M(t, e.state);
  if (i && !m(i)) {
    const r = i.state.toLowerCase();
    if (r.includes("clean") || r.includes("dump") || r.includes("maintenance") || r.includes("level") || r.includes("deodor") || r.includes("working") || r.includes("busy") || r.includes("pause"))
      return !0;
    if (r === "idle" || r === "ok" || r === "standby" || r === "ready")
      return !1;
  }
  const n = M(t, e.clean);
  if (n && n.state === "unavailable") {
    const r = M(t, e.power);
    if (r && S(r)) return !0;
  }
  return [
    "pause_cleaning",
    "pause_dumping",
    "pause_exit_maintenance",
    "resume",
    "reset_cycle"
  ].some((r) => {
    const a = M(t, e[r]);
    return a && !m(a);
  });
}
function nt(t) {
  if (!(t.identifiers || []).some(([s]) => s === "petkit")) return !1;
  const n = [
    t.model,
    t.name,
    t.name_by_user
  ].filter(Boolean).join(" ").toLowerCase();
  return n.includes("purobot") || n.includes("pura") || n.includes("litter") || n.includes("max 3") || n.includes("t4");
}
const st = me`
  :host {
    display: block;
  }

  ha-card {
    padding: 12px 14px 14px;
    overflow: hidden;
  }

  .header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 12px;
  }

  .title {
    font-size: 1.1rem;
    font-weight: 600;
    line-height: 1.3;
    color: var(--primary-text-color);
  }

  .subtitle {
    font-size: 0.8rem;
    color: var(--secondary-text-color);
    margin-top: 2px;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: flex-end;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 0.75rem;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
    color: var(--primary-text-color);
    max-width: 160px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .chip.error {
    background: color-mix(in srgb, var(--error-color, #db4437) 22%, transparent);
    color: var(--error-color, #db4437);
  }

  .chip.warn {
    background: color-mix(in srgb, var(--warning-color, #ffa600) 22%, transparent);
  }

  .chip.ok {
    background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent);
  }

  .section {
    margin-top: 12px;
  }

  .section-title {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--secondary-text-color);
    margin-bottom: 8px;
  }

  .gauges {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .gauge {
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    border-radius: 10px;
    padding: 10px;
  }

  .gauge-label {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
    margin-bottom: 6px;
  }

  .gauge-value {
    font-weight: 600;
    color: var(--primary-text-color);
  }

  .bar {
    height: 8px;
    border-radius: 999px;
    background: rgba(127, 127, 127, 0.25);
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--primary-color);
  }

  .bar.warn > span {
    background: var(--warning-color, #ffa600);
  }

  .bar.danger > span {
    background: var(--error-color, #db4437);
  }

  .consumables {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    gap: 8px;
    margin-top: 8px;
  }

  .stat {
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    border-radius: 10px;
    padding: 8px 10px;
  }

  .stat-label {
    font-size: 0.72rem;
    color: var(--secondary-text-color);
  }

  .stat-value {
    font-size: 0.95rem;
    font-weight: 600;
    margin-top: 2px;
    color: var(--primary-text-color);
    word-break: break-word;
  }

  .actions {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
    gap: 8px;
  }

  button.action {
    appearance: none;
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    background: var(--card-background-color, var(--ha-card-background, white));
    color: var(--primary-text-color);
    border-radius: 10px;
    padding: 10px 6px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font: inherit;
    font-size: 0.75rem;
    min-height: 64px;
  }

  button.action:hover:not(:disabled) {
    border-color: var(--primary-color);
  }

  button.action:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  button.action ha-icon {
    --mdc-icon-size: 22px;
    width: 22px;
    height: 22px;
  }

  .toggles {
    display: grid;
    grid-template-columns: 1fr;
    gap: 4px;
  }

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    min-height: 36px;
    padding: 2px 0;
  }

  .row-label {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
    color: var(--primary-text-color);
  }

  .row-control {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  input[type="range"] {
    width: 110px;
  }

  select.ha-select {
    max-width: 150px;
    padding: 4px 6px;
    border-radius: 6px;
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
    background: var(--card-background-color, transparent);
    color: var(--primary-text-color);
    font: inherit;
  }

  .switch {
    position: relative;
    width: 40px;
    height: 22px;
    flex-shrink: 0;
  }

  .switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: absolute;
    inset: 0;
    cursor: pointer;
    background: rgba(127, 127, 127, 0.35);
    border-radius: 999px;
    transition: 0.15s;
  }

  .slider::before {
    content: "";
    position: absolute;
    height: 16px;
    width: 16px;
    left: 3px;
    bottom: 3px;
    background: white;
    border-radius: 50%;
    transition: 0.15s;
  }

  .switch input:checked + .slider {
    background: var(--primary-color);
  }

  .switch input:checked + .slider::before {
    transform: translateX(18px);
  }

  .switch input:disabled + .slider {
    opacity: 0.45;
    cursor: not-allowed;
  }

  details.more {
    margin-top: 12px;
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    padding-top: 8px;
  }

  details.more > summary {
    cursor: pointer;
    list-style: none;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--secondary-text-color);
    user-select: none;
  }

  details.more > summary::-webkit-details-marker {
    display: none;
  }

  .warning {
    padding: 12px;
    color: var(--error-color, #db4437);
    font-size: 0.9rem;
  }

  .activity-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .camera-frame {
    border-radius: 12px;
    overflow: hidden;
    background: #111;
    min-height: 160px;
  }

  .camera-frame hui-image {
    display: block;
    height: 200px;
  }

  .actions.ptz {
    margin-top: 8px;
  }

  @media (max-width: 420px) {
    .gauges,
    .activity-grid {
      grid-template-columns: 1fr;
    }
  }
`;
var rt = Object.defineProperty, at = Object.getOwnPropertyDescriptor, V = (t, e, i, n) => {
  for (var s = n > 1 ? void 0 : n ? at(e, i) : e, r = t.length - 1, a; r >= 0; r--)
    (a = t[r]) && (s = (n ? a(e, i, s) : a(s)) || s);
  return n && s && rt(e, i, s), s;
};
let z = class extends k {
  constructor() {
    super(...arguments), this._moreOpen = !1;
  }
  static getStubConfig(t, e, i, n) {
    return {
      type: "custom:purobot-max-3-card",
      device_id: n || ""
    };
  }
  setConfig(t) {
    if (!t || typeof t != "object")
      throw new Error("Invalid configuration");
    if (!("device_id" in t) || !t.device_id)
      throw new Error("Please define a Petkit device_id");
    this._config = t;
  }
  getCardSize() {
    return 6;
  }
  static async getConfigElement() {
    return await Promise.resolve().then(() => lt), document.createElement("purobot-max-3-card-editor");
  }
  shouldUpdate() {
    return !!(this._config && this.hass);
  }
  _roles() {
    return !this.hass || !this._config ? {} : Qe(this.hass, this._config.device_id);
  }
  async _call(t, e, i, n = {}) {
    await this.hass.callService(t, e, {
      entity_id: i,
      ...n
    });
  }
  async _press(t) {
    t && await this._call("button", "press", t);
  }
  async _toggle(t) {
    t && await this._call("switch", "toggle", t);
  }
  async _setNumber(t, e) {
    t && await this._call("number", "set_value", t, { value: e });
  }
  async _selectOption(t, e) {
    t && await this._call("select", "select_option", t, { option: e });
  }
  _entity(t, e) {
    return M(this.hass, t[e]);
  }
  _has(t, e) {
    return !!(t[e] && this.hass.states[t[e]]);
  }
  _hasAny(t, e) {
    return e.some((i) => this._has(t, i));
  }
  _gaugeTone(t, e = !1) {
    return t === null ? "ok" : e ? t >= 90 ? "danger" : t >= 70 ? "warn" : "ok" : t <= 15 ? "danger" : t <= 35 ? "warn" : "ok";
  }
  _renderGauge(t, e, i = !1) {
    if (!e) return l;
    if (e.entity_id.split(".", 1)[0] === "binary_sensor") {
      const o = S(e), h = i ? o ? "Full" : "OK" : o ? "Low" : "OK", p = o ? "danger" : "ok", _ = i ? o ? 100 : 5 : o ? 10 : 100;
      return d`
        <div class="gauge" title=${e.entity_id}>
          <div class="gauge-label">
            <span>${t}</span>
            <span class="gauge-value">${h}</span>
          </div>
          <div class="bar ${p === "ok" ? "" : p}">
            <span style="width: ${_}%"></span>
          </div>
        </div>
      `;
    }
    const s = Ye(e), r = s === null ? 0 : s, a = this._gaugeTone(s, i), c = s === null ? N(this.hass, e) : `${Math.round(r)}%`;
    return d`
      <div class="gauge" title=${e.entity_id}>
        <div class="gauge-label">
          <span>${t}</span>
          <span class="gauge-value">${c}</span>
        </div>
        <div class="bar ${a === "ok" ? "" : a}">
          <span style="width: ${s === null ? 0 : r}%"></span>
        </div>
      </div>
    `;
  }
  _renderAction(t, e, i) {
    if (!this._has(t, e)) return l;
    const n = t[e], s = this._entity(t, e), r = et(s), a = Je[e] || "mdi:circle";
    return d`
      <button
        class="action"
        type="button"
        ?disabled=${r}
        title=${x[e]}
        @click=${() => this._press(n)}
      >
        <ha-icon .icon=${a}></ha-icon>
        <span>${i || x[e]}</span>
      </button>
    `;
  }
  _renderSwitch(t, e) {
    if (!this._has(t, e)) return l;
    const i = t[e], n = this._entity(t, e);
    if (n.entity_id.split(".", 1)[0] !== "switch") return l;
    const s = m(n);
    return d`
      <div class="row">
        <div class="row-label">${x[e]}</div>
        <label class="switch">
          <input
            type="checkbox"
            .checked=${S(n)}
            ?disabled=${s}
            @change=${() => this._toggle(i)}
          />
          <span class="slider"></span>
        </label>
      </div>
    `;
  }
  _renderNumber(t, e) {
    if (!this._has(t, e)) return l;
    const i = t[e], n = this._entity(t, e), s = m(n), r = Number(n.attributes.min ?? 0), a = Number(n.attributes.max ?? 100), c = Number(n.attributes.step ?? 1), o = tt(n) ?? r, h = n.attributes.unit_of_measurement || "";
    return d`
      <div class="row">
        <div class="row-label">
          ${x[e]}
          <span class="stat-label">${N(this.hass, n)}</span>
        </div>
        <div class="row-control">
          <input
            type="range"
            .min=${String(r)}
            .max=${String(a)}
            .step=${String(c)}
            .value=${String(o)}
            ?disabled=${s}
            @change=${(p) => {
      const _ = p.target;
      this._setNumber(i, Number(_.value));
    }}
          />
          ${h ? d`<span class="stat-label">${h}</span>` : l}
        </div>
      </div>
    `;
  }
  _renderSelect(t, e) {
    if (!this._has(t, e)) return l;
    const i = t[e], n = this._entity(t, e), s = m(n), r = n.attributes.options || [];
    return d`
      <div class="row">
        <div class="row-label">${x[e]}</div>
        <select
          class="ha-select"
          ?disabled=${s}
          .value=${n.state}
          @change=${(a) => {
      const c = a.target;
      this._selectOption(i, c.value);
    }}
        >
          ${r.length ? r.map(
      (a) => d`<option value=${a} ?selected=${a === n.state}>
                    ${a}
                  </option>`
    ) : d`<option value=${n.state}>${n.state}</option>`}
        </select>
      </div>
    `;
  }
  _renderStat(t, e) {
    if (!this._has(t, e)) return l;
    const i = this._entity(t, e);
    return d`
      <div class="stat">
        <div class="stat-label">${x[e]}</div>
        <div class="stat-value">${N(this.hass, i)}</div>
      </div>
    `;
  }
  _renderOccupied(t) {
    const e = this._entity(t, "toilet_occupied");
    if (!e || e.state === "unavailable" || e.state === "unknown")
      return l;
    const i = S(e);
    return d`<span class="chip ${i ? "warn" : "ok"}"
      >${i ? "Occupied" : "Empty"}</span
    >`;
  }
  _alertChip(t, e, i, n = "error") {
    const s = this._entity(t, e);
    return !s || m(s) || !S(s) ? l : d`<span class="chip ${n}">${i}</span>`;
  }
  _renderSwitches(t, e) {
    return d`${e.map((i) => this._renderSwitch(t, i))}`;
  }
  _renderCamera(t) {
    const e = this._entity(t, "camera_feed");
    if (!e || m(e)) return l;
    const i = ["ptz_left", "ptz_right", "ptz_stop", "ptz_flip"];
    return d`
      <div class="section">
        <div class="section-title">Camera</div>
        <div class="camera-frame">
          <hui-image
            .hass=${this.hass}
            .cameraImage=${e.entity_id}
            cameraView="auto"
          ></hui-image>
        </div>
        ${this._hasAny(t, i) ? d`<div class="actions ptz">${i.map(
      (n) => this._renderAction(t, n)
    )}</div>` : l}
      </div>
    `;
  }
  _renderActions(t) {
    if (it(this.hass, t)) {
      const i = d`
        ${this._renderAction(t, "pause_cleaning", "Pause")}
        ${this._renderAction(t, "pause_dumping")}
        ${this._renderAction(t, "pause_exit_maintenance")}
        ${this._renderAction(t, "resume")}
        ${this._renderAction(t, "resume_dumping")}
        ${this._renderAction(t, "resume_exit_maintenance")}
        ${this._renderAction(t, "reset_cycle")}
      `;
      return d`<div class="actions">${i}</div>`;
    }
    return d`
      <div class="actions">
        ${this._renderAction(t, "clean")}
        ${this._renderAction(t, "level")}
        ${this._renderAction(t, "dump")}
        ${this._renderAction(t, "deodorize")}
      </div>
    `;
  }
  render() {
    if (!this._config || !this.hass)
      return d``;
    const t = we(this.hass, this._config.device_id);
    if (!t)
      return d`
        <ha-card>
          <div class="warning">
            Device not found. Check <code>device_id</code> for your Petkit
            Purobot Max 3.
          </div>
        </ha-card>
      `;
    const e = this._roles(), i = this._config.title || L(t), n = this._entity(e, "state"), s = this._entity(e, "error"), r = this._entity(e, "power"), a = s && !m(s) && s.state.toLowerCase() !== "ok" ? N(this.hass, s) : null, c = r ? S(r) : !0;
    return d`
      <ha-card>
        <div class="header">
          <div>
            <div class="title">${i}</div>
            ${t.model ? d`<div class="subtitle">${t.model}</div>` : l}
          </div>
          <div class="chips">
            ${r ? d`<span class="chip ${c ? "ok" : ""}"
                  >${c ? "Online" : "Off"}</span
                >` : l}
            ${n && n.entity_id !== r?.entity_id ? d`<span class="chip">${N(this.hass, n)}</span>` : l}
            ${this._renderOccupied(e)}
            ${a ? d`<span class="chip error">${a}</span>` : l}
            ${this._alertChip(e, "deodorizing", "Deodorizing", "")}
            ${this._alertChip(e, "frequent_use", "Frequent use", "warn")}
            ${this._alertChip(e, "litter_tray", "Tray issue")}
            ${this._alertChip(e, "wastebin_presence", "Bin missing")}
            ${this._alertChip(e, "n60_module", "N60 missing")}
            ${this._alertChip(e, "weight_error", "Weight error")}
            ${this._alertChip(e, "low_power", "Low power", "warn")}
          </div>
        </div>

        <div class="section">
          <div class="gauges">
            ${this._renderGauge(
      "Litter level",
      this._entity(e, "litter_level")
    )}
            ${this._renderGauge(
      "Wastebin",
      this._entity(e, "wastebin"),
      !0
    )}
          </div>
          <div class="consumables">
            ${this._renderStat(e, "litter")}
            ${this._renderStat(e, "n50")}
            ${this._renderStat(e, "n60")}
            ${this._renderStat(e, "purification")}
            ${this._renderStat(e, "litter_weight")}
            ${this._renderStat(e, "bag_state")}
            ${this._renderStat(e, "package_used")}
            ${this._renderStat(e, "total_package")}
            ${this._renderStat(e, "sand_tray")}
            ${this._renderStat(e, "last_pack")}
            ${this._renderStat(e, "last_bag")}
          </div>
        </div>

        ${this._hasAny(e, [
      "clean",
      "level",
      "dump",
      "deodorize",
      "pause_cleaning",
      "pause_dumping",
      "pause_exit_maintenance",
      "resume",
      "resume_dumping",
      "resume_exit_maintenance",
      "reset_cycle"
    ]) ? d`
              <div class="section">
                <div class="section-title">Actions</div>
                ${this._renderActions(e)}
              </div>
            ` : l}

        ${this._renderCamera(e)}

        ${this._hasAny(e, [
      "auto_clean",
      "avoid_repeat",
      "auto_deodor",
      "do_not_disturb",
      "waste_covering"
    ]) ? d`
              <div class="section">
                <div class="section-title">Quick toggles</div>
                <div class="toggles">
                  ${this._renderSwitch(e, "auto_clean")}
                  ${this._renderSwitch(e, "avoid_repeat")}
                  ${this._renderSwitch(e, "auto_deodor")}
                  ${this._renderSwitch(e, "waste_covering")}
                  ${this._renderSwitch(e, "do_not_disturb")}
                </div>
              </div>
            ` : l}

        ${this._hasAny(e, [
      "periodic_cleaning",
      "cleaning_delay",
      "cleaning_interval",
      "periodic_deodorizing"
    ]) ? d`
              <div class="section">
                <div class="section-title">Schedule</div>
                <div class="toggles">
                  ${this._renderSwitch(e, "periodic_cleaning")}
                  ${this._renderNumber(e, "cleaning_delay")}
                  ${this._renderSelect(e, "cleaning_interval")}
                  ${this._renderSwitch(e, "periodic_deodorizing")}
                </div>
              </div>
            ` : l}

        ${this._hasAny(e, [
      "last_used_by",
      "last_event",
      "times_used",
      "average_use",
      "total_use"
    ]) ? d`
              <div class="section">
                <div class="section-title">Activity</div>
                <div class="activity-grid">
                  ${this._renderStat(e, "last_used_by")}
                  ${this._renderStat(e, "last_event")}
                  ${this._renderStat(e, "times_used")}
                  ${this._renderStat(e, "average_use")}
                  ${this._renderStat(e, "total_use")}
                </div>
              </div>
            ` : l}

        <details
          class="more"
          ?open=${this._moreOpen}
          @toggle=${(o) => {
      this._moreOpen = o.target.open;
    }}
        >
          <summary>More</summary>
          <div class="section">
            <div class="actions">
              ${this._renderAction(e, "start_maintenance")}
              ${this._renderAction(e, "exit_maintenance")}
              ${this._renderAction(e, "reset_n50")}
              ${this._renderAction(e, "reset_n60")}
            </div>
          </div>
          <div class="toggles">
            ${this._renderSwitch(e, "power")}
            ${this._renderSwitch(e, "child_lock")}
            ${this._renderSwitch(e, "display")}
            ${this._renderSwitch(e, "kitten_mode")}
            ${this._renderSwitch(e, "continuous_rotation")}
            ${this._renderSwitch(e, "deep_cleaning")}
            ${this._renderSwitch(e, "deep_deodor")}
            ${this._renderSwitch(e, "enhanced_adsorption")}
            ${this._renderSwitch(e, "light_weight")}
            ${this._renderSwitch(e, "light_assist")}
            ${this._renderSwitch(e, "toilet_light")}
            ${this._renderSwitch(e, "camera_light")}
            ${this._renderSelect(e, "litter_type")}
          </div>
          ${this._hasAny(e, [
      "camera",
      "microphone",
      "night_vision",
      "video_timestamp",
      "pet_tracking",
      "privacy_mode",
      "privacy_camera_off",
      "privacy_camera_inward",
      "privacy_mic_off"
    ]) ? d`
                <div class="section">
                  <div class="section-title">Camera & privacy</div>
                  <div class="toggles">
                    ${this._renderSwitches(e, [
      "camera",
      "microphone",
      "night_vision",
      "video_timestamp",
      "pet_tracking",
      "privacy_mode",
      "privacy_camera_off",
      "privacy_camera_inward",
      "privacy_mic_off"
    ])}
                  </div>
                </div>
              ` : l}
          ${this._hasAny(e, [
      "ai_ph",
      "ai_yowling",
      "soft_stool",
      "soft_stool_stop"
    ]) ? d`
                <div class="section">
                  <div class="section-title">Health detection</div>
                  <div class="toggles">
                    ${this._renderSwitches(e, [
      "ai_ph",
      "ai_yowling",
      "soft_stool",
      "soft_stool_stop"
    ])}
                  </div>
                </div>
              ` : l}
          ${this._hasAny(e, [
      "system_sound",
      "pet_visit_notify",
      "pet_in_notify",
      "toileting_notify",
      "work_notify",
      "litter_full_notify",
      "sand_notify",
      "n50_notify",
      "n60_notify",
      "lack_liquid_notify",
      "work_log_notify"
    ]) ? d`
                <div class="section">
                  <div class="section-title">Notifications</div>
                  <div class="toggles">
                    ${this._renderSwitches(e, [
      "system_sound",
      "pet_visit_notify",
      "pet_in_notify",
      "toileting_notify",
      "work_notify",
      "litter_full_notify",
      "sand_notify",
      "n50_notify",
      "n60_notify",
      "lack_liquid_notify",
      "work_log_notify"
    ])}
                  </div>
                </div>
              ` : l}
          ${this._has(e, "rssi") ? d`
                <div class="activity-grid">
                  ${this._renderStat(e, "rssi")}
                </div>
              ` : l}
        </details>
      </ha-card>
    `;
  }
};
z.styles = st;
V([
  Y({ attribute: !1 })
], z.prototype, "hass", 2);
V([
  ee()
], z.prototype, "_config", 2);
V([
  ee()
], z.prototype, "_moreOpen", 2);
z = V([
  be("purobot-max-3-card")
], z);
var ot = Object.defineProperty, ct = Object.getOwnPropertyDescriptor, te = (t, e, i, n) => {
  for (var s = n > 1 ? void 0 : n ? ct(e, i) : e, r = t.length - 1, a; r >= 0; r--)
    (a = t[r]) && (s = (n ? a(e, i, s) : a(s)) || s);
  return n && s && ot(e, i, s), s;
};
let P = class extends k {
  setConfig(t) {
    this._config = t;
  }
  _devices() {
    return this.hass?.devices ? Object.values(this.hass.devices).filter(nt).sort(
      (t, e) => L(t).localeCompare(L(e))
    ) : [];
  }
  _update(t) {
    if (!this._config) return;
    const e = { ...this._config, ...t };
    this._config = e, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  render() {
    if (!this._config || !this.hass) return l;
    const t = this._devices();
    return d`
      <div class="form">
        <label>
          Device
          <select
            .value=${this._config.device_id || ""}
            @change=${(e) => {
      const i = e.target;
      this._update({ device_id: i.value });
    }}
          >
            <option value="" disabled ?selected=${!this._config.device_id}>
              Select Petkit litter device
            </option>
            ${t.map(
      (e) => d`
                <option
                  value=${e.id}
                  ?selected=${e.id === this._config.device_id}
                >
                  ${L(e)}${e.model ? ` (${e.model})` : ""}
                </option>
              `
    )}
          </select>
        </label>

        <label>
          Title (optional)
          <input
            type="text"
            .value=${this._config.title || ""}
            placeholder="Defaults to device name"
            @input=${(e) => {
      const i = e.target;
      this._update({ title: i.value || void 0 });
    }}
          />
        </label>

        ${t.length ? l : d`<p class="hint">
              No Petkit litter devices found. Install and configure
              <a
                href="https://github.com/Jezza34000/homeassistant_petkit"
                target="_blank"
                rel="noreferrer"
                >homeassistant_petkit</a
              >
              first.
            </p>`}
      </div>
    `;
  }
};
P.styles = me`
    .form {
      display: grid;
      gap: 12px;
      padding: 4px 0;
    }

    label {
      display: grid;
      gap: 4px;
      font-size: 0.9rem;
      color: var(--primary-text-color);
    }

    input,
    select {
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }

    .hint {
      font-size: 0.85rem;
      color: var(--secondary-text-color);
      margin: 0;
    }

    a {
      color: var(--primary-color);
    }
  `;
te([
  Y({ attribute: !1 })
], P.prototype, "hass", 2);
te([
  ee()
], P.prototype, "_config", 2);
P = te([
  be("purobot-max-3-card-editor")
], P);
const lt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get PurobotMax3CardEditor() {
    return P;
  }
}, Symbol.toStringTag, { value: "Module" }));
window.customCards = window.customCards || [];
window.customCards.push({
  type: "purobot-max-3-card",
  name: "Purobot Max 3 Card",
  description: "Purpose-built control card for the Petkit Purobot Max 3 (Jezza34000/homeassistant_petkit).",
  preview: !0,
  documentationURL: "https://github.com/tsb3500/purobot_max_3_ha_card"
});
console.info(
  `%c PUROBOT-MAX-3-CARD %c ${xe} `,
  "color:#fff;background:#2e7d32;font-weight:700",
  "color:#2e7d32;background:transparent;font-weight:700"
);
//# sourceMappingURL=purobot-max-3-card.js.map
