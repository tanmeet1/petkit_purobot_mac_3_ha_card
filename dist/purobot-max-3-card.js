const xe = "0.2.0";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const j = globalThis, Z = j.ShadowRoot && (j.ShadyCSS === void 0 || j.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, $ = Symbol(), ie = /* @__PURE__ */ new WeakMap();
let _e = class {
  constructor(e, i, n) {
    if (this._$cssResult$ = !0, n !== $) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (Z && e === void 0) {
      const n = i !== void 0 && i.length === 1;
      n && (e = ie.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ie.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ce = (t) => new _e(typeof t == "string" ? t : t + "", void 0, $), fe = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((n, r, s) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + t[s + 1], t[0]);
  return new _e(i, t, $);
}, ke = (t, e) => {
  if (Z) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const n = document.createElement("style"), r = j.litNonce;
    r !== void 0 && n.setAttribute("nonce", r), n.textContent = i.cssText, t.appendChild(n);
  }
}, ne = Z ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const n of e.cssRules) i += n.cssText;
  return Ce(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Oe, defineProperty: Se, getOwnPropertyDescriptor: Ee, getOwnPropertyNames: ze, getOwnPropertySymbols: Me, getPrototypeOf: Le } = Object, v = globalThis, re = v.trustedTypes, He = re ? re.emptyScript : "", Ne = v.reactiveElementPolyfillSupport, T = (t, e) => t, F = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? He : null;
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
} }, K = (t, e) => !Oe(t, e), se = { attribute: !0, type: String, converter: F, reflect: !1, useDefault: !1, hasChanged: K };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), v.litPropertyMetadata ?? (v.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let C = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = se) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const n = Symbol(), r = this.getPropertyDescriptor(e, n, i);
      r !== void 0 && Se(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, i, n) {
    const { get: r, set: s } = Ee(this.prototype, e) ?? { get() {
      return this[i];
    }, set(a) {
      this[i] = a;
    } };
    return { get: r, set(a) {
      const l = r?.call(this);
      s?.call(this, a), this.requestUpdate(e, l, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? se;
  }
  static _$Ei() {
    if (this.hasOwnProperty(T("elementProperties"))) return;
    const e = Le(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(T("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(T("properties"))) {
      const i = this.properties, n = [...ze(i), ...Me(i)];
      for (const r of n) this.createProperty(r, i[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const i = litPropertyMetadata.get(e);
      if (i !== void 0) for (const [n, r] of i) this.elementProperties.set(n, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, n] of this.elementProperties) {
      const r = this._$Eu(i, n);
      r !== void 0 && this._$Eh.set(r, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const i = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const r of n) i.unshift(ne(r));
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
    return ke(e, this.constructor.elementStyles), e;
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
    const n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
    if (r !== void 0 && n.reflect === !0) {
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : F).toAttribute(i, n.type);
      this._$Em = e, s == null ? this.removeAttribute(r) : this.setAttribute(r, s), this._$Em = null;
    }
  }
  _$AK(e, i) {
    const n = this.constructor, r = n._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const s = n.getPropertyOptions(r), a = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : F;
      this._$Em = r;
      const l = a.fromAttribute(i, s.type);
      this[r] = l ?? this._$Ej?.get(r) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, i, n, r = !1, s) {
    if (e !== void 0) {
      const a = this.constructor;
      if (r === !1 && (s = this[e]), n ?? (n = a.getPropertyOptions(e)), !((n.hasChanged ?? K)(s, i) || n.useDefault && n.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
      this.C(e, i, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, i, { useDefault: n, reflect: r, wrapped: s }, a) {
    n && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, a ?? i ?? this[e]), s !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (i = void 0), this._$AL.set(e, i)), r === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
        for (const [r, s] of this._$Ep) this[r] = s;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [r, s] of n) {
        const { wrapped: a } = s, l = this[r];
        a !== !0 || this._$AL.has(r) || l === void 0 || this.C(r, void 0, s, l);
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
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[T("elementProperties")] = /* @__PURE__ */ new Map(), C[T("finalized")] = /* @__PURE__ */ new Map(), Ne?.({ ReactiveElement: C }), (v.reactiveElementVersions ?? (v.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const P = globalThis, ae = (t) => t, W = P.trustedTypes, oe = W ? W.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, me = "$lit$", m = `lit$${Math.random().toFixed(9).slice(2)}$`, ve = "?" + m, Te = `<${ve}>`, w = document, R = () => w.createComment(""), U = (t) => t === null || typeof t != "object" && typeof t != "function", Y = Array.isArray, Pe = (t) => Y(t) || typeof t?.[Symbol.iterator] == "function", q = `[ 	
\f\r]`, L = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, le = /-->/g, ce = />/g, y = RegExp(`>|${q}(?:([^\\s"'>=/]+)(${q}*=${q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), de = /'/g, pe = /"/g, ye = /^(?:script|style|textarea|title)$/i, De = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), d = De(1), S = Symbol.for("lit-noChange"), c = Symbol.for("lit-nothing"), he = /* @__PURE__ */ new WeakMap(), b = w.createTreeWalker(w, 129);
function be(t, e) {
  if (!Y(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return oe !== void 0 ? oe.createHTML(e) : e;
}
const Ie = (t, e) => {
  const i = t.length - 1, n = [];
  let r, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = L;
  for (let l = 0; l < i; l++) {
    const o = t[l];
    let u, h, p = -1, g = 0;
    for (; g < o.length && (a.lastIndex = g, h = a.exec(o), h !== null); ) g = a.lastIndex, a === L ? h[1] === "!--" ? a = le : h[1] !== void 0 ? a = ce : h[2] !== void 0 ? (ye.test(h[2]) && (r = RegExp("</" + h[2], "g")), a = y) : h[3] !== void 0 && (a = y) : a === y ? h[0] === ">" ? (a = r ?? L, p = -1) : h[1] === void 0 ? p = -2 : (p = a.lastIndex - h[2].length, u = h[1], a = h[3] === void 0 ? y : h[3] === '"' ? pe : de) : a === pe || a === de ? a = y : a === le || a === ce ? a = L : (a = y, r = void 0);
    const _ = a === y && t[l + 1].startsWith("/>") ? " " : "";
    s += a === L ? o + Te : p >= 0 ? (n.push(u), o.slice(0, p) + me + o.slice(p) + m + _) : o + m + (p === -2 ? l : _);
  }
  return [be(t, s + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class V {
  constructor({ strings: e, _$litType$: i }, n) {
    let r;
    this.parts = [];
    let s = 0, a = 0;
    const l = e.length - 1, o = this.parts, [u, h] = Ie(e, i);
    if (this.el = V.createElement(u, n), b.currentNode = this.el.content, i === 2 || i === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (r = b.nextNode()) !== null && o.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const p of r.getAttributeNames()) if (p.endsWith(me)) {
          const g = h[a++], _ = r.getAttribute(p).split(m), A = /([.?@])?(.*)/.exec(g);
          o.push({ type: 1, index: s, name: A[2], strings: _, ctor: A[1] === "." ? Ue : A[1] === "?" ? Ve : A[1] === "@" ? Je : Q }), r.removeAttribute(p);
        } else p.startsWith(m) && (o.push({ type: 6, index: s }), r.removeAttribute(p));
        if (ye.test(r.tagName)) {
          const p = r.textContent.split(m), g = p.length - 1;
          if (g > 0) {
            r.textContent = W ? W.emptyScript : "";
            for (let _ = 0; _ < g; _++) r.append(p[_], R()), b.nextNode(), o.push({ type: 2, index: ++s });
            r.append(p[g], R());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ve) o.push({ type: 2, index: s });
      else {
        let p = -1;
        for (; (p = r.data.indexOf(m, p + 1)) !== -1; ) o.push({ type: 7, index: s }), p += m.length - 1;
      }
      s++;
    }
  }
  static createElement(e, i) {
    const n = w.createElement("template");
    return n.innerHTML = e, n;
  }
}
function E(t, e, i = t, n) {
  if (e === S) return e;
  let r = n !== void 0 ? i._$Co?.[n] : i._$Cl;
  const s = U(e) ? void 0 : e._$litDirective$;
  return r?.constructor !== s && (r?._$AO?.(!1), s === void 0 ? r = void 0 : (r = new s(t), r._$AT(t, i, n)), n !== void 0 ? (i._$Co ?? (i._$Co = []))[n] = r : i._$Cl = r), r !== void 0 && (e = E(t, r._$AS(t, e.values), r, n)), e;
}
class Re {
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
    const { el: { content: i }, parts: n } = this._$AD, r = (e?.creationScope ?? w).importNode(i, !0);
    b.currentNode = r;
    let s = b.nextNode(), a = 0, l = 0, o = n[0];
    for (; o !== void 0; ) {
      if (a === o.index) {
        let u;
        o.type === 2 ? u = new J(s, s.nextSibling, this, e) : o.type === 1 ? u = new o.ctor(s, o.name, o.strings, this, e) : o.type === 6 && (u = new je(s, this, e)), this._$AV.push(u), o = n[++l];
      }
      a !== o?.index && (s = b.nextNode(), a++);
    }
    return b.currentNode = w, r;
  }
  p(e) {
    let i = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, i), i += n.strings.length - 2) : n._$AI(e[i])), i++;
  }
}
class J {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, i, n, r) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
    e = E(this, e, i), U(e) ? e === c || e == null || e === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : e !== this._$AH && e !== S && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Pe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== c && U(this._$AH) ? this._$AA.nextSibling.data = e : this.T(w.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: i, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = V.createElement(be(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === r) this._$AH.p(i);
    else {
      const s = new Re(r, this), a = s.u(this.options);
      s.p(i), this.T(a), this._$AH = s;
    }
  }
  _$AC(e) {
    let i = he.get(e.strings);
    return i === void 0 && he.set(e.strings, i = new V(e)), i;
  }
  k(e) {
    Y(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let n, r = 0;
    for (const s of e) r === i.length ? i.push(n = new J(this.O(R()), this.O(R()), this, this.options)) : n = i[r], n._$AI(s), r++;
    r < i.length && (this._$AR(n && n._$AB.nextSibling, r), i.length = r);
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
class Q {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, n, r, s) {
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = e, this.name = i, this._$AM = r, this.options = s, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = c;
  }
  _$AI(e, i = this, n, r) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) e = E(this, e, i, 0), a = !U(e) || e !== this._$AH && e !== S, a && (this._$AH = e);
    else {
      const l = e;
      let o, u;
      for (e = s[0], o = 0; o < s.length - 1; o++) u = E(this, l[n + o], i, o), u === S && (u = this._$AH[o]), a || (a = !U(u) || u !== this._$AH[o]), u === c ? e = c : e !== c && (e += (u ?? "") + s[o + 1]), this._$AH[o] = u;
    }
    a && !r && this.j(e);
  }
  j(e) {
    e === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ue extends Q {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === c ? void 0 : e;
  }
}
class Ve extends Q {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== c);
  }
}
class Je extends Q {
  constructor(e, i, n, r, s) {
    super(e, i, n, r, s), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = E(this, e, i, 0) ?? c) === S) return;
    const n = this._$AH, r = e === c && n !== c || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, s = e !== c && (n === c || r);
    r && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class je {
  constructor(e, i, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    E(this, e);
  }
}
const Fe = P.litHtmlPolyfillSupport;
Fe?.(V, J), (P.litHtmlVersions ?? (P.litHtmlVersions = [])).push("3.3.3");
const We = (t, e, i) => {
  const n = i?.renderBefore ?? e;
  let r = n._$litPart$;
  if (r === void 0) {
    const s = i?.renderBefore ?? null;
    n._$litPart$ = r = new J(e.insertBefore(R(), s), s, void 0, i ?? {});
  }
  return r._$AI(t), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const D = globalThis;
class O extends C {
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
    return S;
  }
}
O._$litElement$ = !0, O.finalized = !0, D.litElementHydrateSupport?.({ LitElement: O });
const Qe = D.litElementPolyfillSupport;
Qe?.({ LitElement: O });
(D.litElementVersions ?? (D.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const we = (t) => (e, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Be = { attribute: !0, type: String, converter: F, reflect: !1, hasChanged: K }, qe = (t = Be, e, i) => {
  const { kind: n, metadata: r } = i;
  let s = globalThis.litPropertyMetadata.get(r);
  if (s === void 0 && globalThis.litPropertyMetadata.set(r, s = /* @__PURE__ */ new Map()), n === "setter" && ((t = Object.create(t)).wrapped = !0), s.set(i.name, t), n === "accessor") {
    const { name: a } = i;
    return { set(l) {
      const o = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(a, o, t, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(a, void 0, t, l), l;
    } };
  }
  if (n === "setter") {
    const { name: a } = i;
    return function(l) {
      const o = this[a];
      e.call(this, l), this.requestUpdate(a, o, t, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function X(t) {
  return (e, i) => typeof i == "object" ? qe(t, e, i) : ((n, r, s) => {
    const a = r.hasOwnProperty(s);
    return r.constructor.createProperty(s, n), a ? Object.getOwnPropertyDescriptor(r, s) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ee(t) {
  return X({ ...t, state: !0, attribute: !1 });
}
const ue = {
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
}, ge = {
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
}, Ge = {
  clean: "M19.36,2.72L20.78,4.14L15.06,9.85C16.13,11.39 16.28,13.24 15.38,14.44L9.06,8.12C10.26,7.22 12.11,7.37 13.65,8.44L19.36,2.72M5.93,17.57C3.92,15.56 2.69,13.16 2.35,10.92L7.23,8.83L14.67,16.27L12.58,21.15C10.34,20.81 7.94,19.58 5.93,17.57Z",
  level: "M22 8H2V16H22V8M18 14V10H20V14H18M11 12H13C14.1 12 15 11.11 15 10H17V14H7V10H9C9 11.11 9.9 12 11 12M4 14V10H6V14H4Z",
  dump: "M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M16,10V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V10H16M13.5,6L14.5,7H17V9H7V7H9.5L10.5,6H13.5Z",
  deodorize: "M10,4H12V6H10V4M7,3H9V5H7V3M7,6H9V8H7V6M6,8V10H4V8H6M6,5V7H4V5H6M6,2V4H4V2H6M13,22A2,2 0 0,1 11,20V10A2,2 0 0,1 13,8V7H14V4H17V7H18V8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H13M13,10V20H18V10H13Z",
  pause_cleaning: "M14,19H18V5H14M6,19H10V5H6V19Z",
  pause_dumping: "M14,19H18V5H14M6,19H10V5H6V19Z",
  pause_exit_maintenance: "M14,19H18V5H14M6,19H10V5H6V19Z",
  resume: "M8,5.14V19.14L19,12.14L8,5.14Z",
  resume_dumping: "M8,5.14V19.14L19,12.14L8,5.14Z",
  resume_exit_maintenance: "M8,5.14V19.14L19,12.14L8,5.14Z",
  reset_cycle: "M18,18H6V6H18V18Z",
  start_maintenance: "M13,2.03V2.05L13,4.05C17.39,4.59 20.5,8.58 19.96,12.97C19.5,16.61 16.64,19.5 13,19.93V21.93C18.5,21.38 22.5,16.5 21.95,11C21.5,6.25 17.73,2.5 13,2.03M11,2.06C9.05,2.25 7.19,3 5.67,4.26L7.1,5.74C8.22,4.84 9.57,4.26 11,4.06V2.06M4.26,5.67C3,7.19 2.25,9.04 2.05,11H4.05C4.24,9.58 4.8,8.23 5.69,7.1L4.26,5.67M2.06,13C2.26,14.96 3.03,16.81 4.27,18.33L5.69,16.9C4.81,15.77 4.24,14.42 4.06,13H2.06M7.1,18.37L5.67,19.74C7.18,21 9.04,21.79 11,22V20C9.58,19.82 8.23,19.25 7.1,18.37M16.82,15.19L12.71,11.08C13.12,10.04 12.89,8.82 12.03,7.97C11.13,7.06 9.78,6.88 8.69,7.38L10.63,9.32L9.28,10.68L7.29,8.73C6.75,9.82 7,11.17 7.88,12.08C8.74,12.94 9.96,13.16 11,12.76L15.11,16.86C15.29,17.05 15.56,17.05 15.74,16.86L16.78,15.83C17,15.65 17,15.33 16.82,15.19Z",
  exit_maintenance: "M22 12L18 8V11H10V13H18V16M20 18A10 10 0 1 1 20 6H17.27A8 8 0 1 0 17.27 18Z",
  reset_n50: "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z",
  reset_n60: "M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L11.4,17.9C13.1,18.1 14.9,17.5 16.2,16.2C18.5,13.9 18.5,10.1 16.2,7.7C15.1,6.6 13.5,6 12,6V10.6L7,5.6L12,0.6V4M6.3,17.6C3.7,15 3.3,11 5.1,7.9L6.6,9.4C5.5,11.6 5.9,14.4 7.8,16.2C8.3,16.7 8.9,17.1 9.6,17.4L9,19.4C8,19 7.1,18.4 6.3,17.6Z",
  ptz_left: "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",
  ptz_right: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z",
  ptz_stop: "M18,18H6V6H18V18Z",
  ptz_flip: "M15 21H17V19H15M19 9H21V7H19M3 5V19C3 20.1 3.9 21 5 21H9V19H5V5H9V3H5C3.9 3 3 3.9 3 5M19 3V5H21C21 3.9 20.1 3 19 3M11 23H13V1H11M19 17H21V15H19M15 5H17V3H15M19 13H21V11H19M19 21C20.1 21 21 20.1 21 19H19Z"
}, Ze = {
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
}, $e = [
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
function G(t) {
  return t.toLowerCase().replace(/^petkit\s+/i, "").replace(/^purobot\s+max\s*3\s*/i, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
}
function Ke(t, e, i) {
  const n = t.translation_key?.toLowerCase(), r = t.entity_id.split(".", 1)[0];
  if (n === "camera")
    return {
      role: r === "camera" ? "camera_feed" : "camera",
      strength: 3
    };
  if (n && ue[n])
    return { role: ue[n], strength: 3 };
  if (t.unique_id) {
    for (const [l, o] of $e)
      if (l.test(t.unique_id))
        return { role: o, strength: 2 };
  }
  const s = e?.attributes.friendly_name || t.name || t.original_name || "";
  let a = G(s);
  if (i && (a = G(a.replace(G(i), ""))), ge[a])
    return { role: ge[a], strength: 1 };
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
function Ye(t, e) {
  const i = t.split(".", 1)[0];
  return e === "litter_level" && i === "sensor" || e === "wastebin" && i === "binary_sensor" || e === "litter" && i === "binary_sensor" ? 2 : 1;
}
function Ae(t, e) {
  return t.devices?.[e];
}
function I(t) {
  return t && (t.name_by_user || t.name || t.model) || "Purobot Max 3";
}
function Xe(t, e) {
  const i = Ae(t, e), n = I(i), r = {}, s = {}, a = Object.values(t.entities || {}).filter(
    (l) => l.device_id === e && !l.disabled_by
  );
  for (const l of a) {
    const o = t.states[l.entity_id], u = Ke(l, o, n);
    if (!u) continue;
    const { role: h, strength: p } = u, g = p * 10 + Ye(l.entity_id, h), _ = s[h] ?? -1, A = r[h] ? t.states[r[h]] : void 0;
    (!r[h] || !A || g > _) && (r[h] = l.entity_id, s[h] = g);
  }
  return r;
}
function et(t) {
  if (!t || f(t)) return null;
  const e = Number.parseFloat(t.state);
  if (!Number.isFinite(e)) return null;
  const i = String(t.attributes.unit_of_measurement || "").trim().toLowerCase();
  return i === "%" || i.includes("percent") ? Math.max(0, Math.min(100, e)) : e > 0 && e <= 1 ? Math.round(e * 1e3) / 10 : e >= 0 && e <= 100 ? e : null;
}
function N(t, e) {
  if (e)
    return t.states[e];
}
function f(t) {
  return t ? t.state === "unavailable" || t.state === "unknown" : !0;
}
function tt(t) {
  return t ? t.state === "unavailable" : !0;
}
function k(t) {
  return t?.state === "on" || t?.state === "true";
}
function H(t, e) {
  if (!e) return "—";
  if (t.formatEntityState)
    try {
      return t.formatEntityState(e);
    } catch {
    }
  const i = e.attributes.unit_of_measurement;
  return i ? `${e.state} ${i}` : e.state;
}
function it(t) {
  if (!t || f(t)) return null;
  const e = Number.parseFloat(t.state);
  return Number.isFinite(e) ? e : null;
}
function nt(t, e) {
  const i = N(t, e.state);
  if (i && !f(i)) {
    const s = i.state.toLowerCase();
    if (s.includes("clean") || s.includes("dump") || s.includes("maintenance") || s.includes("level") || s.includes("deodor") || s.includes("working") || s.includes("busy") || s.includes("pause"))
      return !0;
    if (s === "idle" || s === "ok" || s === "standby" || s === "ready")
      return !1;
  }
  const n = N(t, e.clean);
  if (n && n.state === "unavailable") {
    const s = N(t, e.power);
    if (s && k(s)) return !0;
  }
  return [
    "pause_cleaning",
    "pause_dumping",
    "pause_exit_maintenance",
    "resume",
    "reset_cycle"
  ].some((s) => {
    const a = N(t, e[s]);
    return a && !f(a);
  });
}
function rt(t) {
  if (!(t.identifiers || []).some(([r]) => r === "petkit")) return !1;
  const n = [
    t.model,
    t.name,
    t.name_by_user
  ].filter(Boolean).join(" ").toLowerCase();
  return n.includes("purobot") || n.includes("pura") || n.includes("litter") || n.includes("max 3") || n.includes("t4");
}
const st = "data:image/webp;base64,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", at = fe`
  :host {
    display: block;
  }

  ha-card {
    display: block;
    padding: 0;
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, 12px);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    color: var(--primary-text-color);
  }

  .hero {
    position: relative;
    background-color: light-dark(#f3f0e8, transparent);
    background-image: radial-gradient(
      ellipse at 50% 58%,
      transparent 48%,
      color-mix(in srgb, var(--primary-text-color, #1c1c1c) 8%, transparent)
        100%
    );
  }

  .hero img {
    display: block;
    width: 100%;
    height: 220px;
    object-fit: contain;
    object-position: center center;
    filter: drop-shadow(0 16px 18px rgba(0, 0, 0, 0.28));
  }

  .identity {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 14px 0;
  }

  .hero-title {
    min-width: 0;
  }

  .kicker {
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }

  .title {
    font-size: 1.2rem;
    font-weight: 650;
    line-height: 1.2;
    color: var(--primary-text-color);
    letter-spacing: -0.01em;
  }

  .subtitle {
    font-size: 0.78rem;
    color: var(--secondary-text-color);
    margin-top: 2px;
  }

  .body {
    padding: 4px 14px 14px;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: flex-end;
    max-width: 58%;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 600;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.14));
    color: var(--primary-text-color);
    max-width: 148px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .chip.error {
    background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
    color: var(--error-color, #db4437);
  }

  .chip.warn {
    background: color-mix(in srgb, var(--warning-color, #ffa600) 22%, transparent);
    color: var(--primary-text-color);
  }

  .chip.ok {
    background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent);
    color: color-mix(
      in srgb,
      var(--success-color, #43a047) 72%,
      var(--primary-text-color)
    );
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
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.16));
    border-radius: 14px;
    padding: 12px;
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
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.14));
    border-radius: 14px;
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
    border: 1px solid color-mix(in srgb, var(--primary-color) 28%, transparent);
    background: color-mix(in srgb, var(--primary-color) 10%, transparent);
    color: var(--primary-text-color);
    border-radius: 14px;
    padding: 10px 6px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font: inherit;
    font-size: 0.75rem;
    font-weight: 600;
    min-height: 68px;
  }

  button.action:hover:not(:disabled) {
    background: color-mix(in srgb, var(--primary-color) 18%, transparent);
  }

  button.action:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  button.action ha-icon,
  button.action .action-icon {
    --mdc-icon-size: 22px;
    width: 22px;
    height: 22px;
    color: var(--primary-color);
  }

  button.action .action-icon {
    display: block;
    fill: currentColor;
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

    .identity {
      flex-direction: column;
    }

    .chips {
      max-width: 100%;
      justify-content: flex-start;
    }
  }
`;
var ot = Object.defineProperty, lt = Object.getOwnPropertyDescriptor, B = (t, e, i, n) => {
  for (var r = n > 1 ? void 0 : n ? lt(e, i) : e, s = t.length - 1, a; s >= 0; s--)
    (a = t[s]) && (r = (n ? a(e, i, r) : a(r)) || r);
  return n && r && ot(e, i, r), r;
};
let z = class extends O {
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
    return await Promise.resolve().then(() => pt), document.createElement("purobot-max-3-card-editor");
  }
  shouldUpdate() {
    return !!(this._config && this.hass);
  }
  _roles() {
    return !this.hass || !this._config ? {} : Xe(this.hass, this._config.device_id);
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
    return N(this.hass, t[e]);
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
    if (!e) return c;
    if (e.entity_id.split(".", 1)[0] === "binary_sensor") {
      const o = k(e), u = i ? o ? "Full" : "OK" : o ? "Low" : "OK", h = o ? "danger" : "ok", p = i ? o ? 100 : 5 : o ? 10 : 100;
      return d`
        <div class="gauge" title=${e.entity_id}>
          <div class="gauge-label">
            <span>${t}</span>
            <span class="gauge-value">${u}</span>
          </div>
          <div class="bar ${h === "ok" ? "" : h}">
            <span style="width: ${p}%"></span>
          </div>
        </div>
      `;
    }
    const r = et(e), s = r === null ? 0 : r, a = this._gaugeTone(r, i), l = r === null ? H(this.hass, e) : `${Math.round(s)}%`;
    return d`
      <div class="gauge" title=${e.entity_id}>
        <div class="gauge-label">
          <span>${t}</span>
          <span class="gauge-value">${l}</span>
        </div>
        <div class="bar ${a === "ok" ? "" : a}">
          <span style="width: ${r === null ? 0 : s}%"></span>
        </div>
      </div>
    `;
  }
  _renderAction(t, e, i) {
    if (!this._has(t, e)) return c;
    const n = t[e], r = this._entity(t, e), s = tt(r), a = Ge[e], l = Ze[e] || "mdi:circle";
    return d`
      <button
        class="action"
        type="button"
        ?disabled=${s}
        title=${x[e]}
        @click=${() => this._press(n)}
      >
        ${a ? d`<svg class="action-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${a}></path>
            </svg>` : d`<ha-icon .icon=${l}></ha-icon>`}
        <span>${i || x[e]}</span>
      </button>
    `;
  }
  _renderSwitch(t, e) {
    if (!this._has(t, e)) return c;
    const i = t[e], n = this._entity(t, e);
    if (n.entity_id.split(".", 1)[0] !== "switch") return c;
    const r = f(n);
    return d`
      <div class="row">
        <div class="row-label">${x[e]}</div>
        <label class="switch">
          <input
            type="checkbox"
            .checked=${k(n)}
            ?disabled=${r}
            @change=${() => this._toggle(i)}
          />
          <span class="slider"></span>
        </label>
      </div>
    `;
  }
  _renderNumber(t, e) {
    if (!this._has(t, e)) return c;
    const i = t[e], n = this._entity(t, e), r = f(n), s = Number(n.attributes.min ?? 0), a = Number(n.attributes.max ?? 100), l = Number(n.attributes.step ?? 1), o = it(n) ?? s, u = n.attributes.unit_of_measurement || "";
    return d`
      <div class="row">
        <div class="row-label">
          ${x[e]}
          <span class="stat-label">${H(this.hass, n)}</span>
        </div>
        <div class="row-control">
          <input
            type="range"
            .min=${String(s)}
            .max=${String(a)}
            .step=${String(l)}
            .value=${String(o)}
            ?disabled=${r}
            @change=${(h) => {
      const p = h.target;
      this._setNumber(i, Number(p.value));
    }}
          />
          ${u ? d`<span class="stat-label">${u}</span>` : c}
        </div>
      </div>
    `;
  }
  _renderSelect(t, e) {
    if (!this._has(t, e)) return c;
    const i = t[e], n = this._entity(t, e), r = f(n), s = n.attributes.options || [];
    return d`
      <div class="row">
        <div class="row-label">${x[e]}</div>
        <select
          class="ha-select"
          ?disabled=${r}
          .value=${n.state}
          @change=${(a) => {
      const l = a.target;
      this._selectOption(i, l.value);
    }}
        >
          ${s.length ? s.map(
      (a) => d`<option value=${a} ?selected=${a === n.state}>
                    ${a}
                  </option>`
    ) : d`<option value=${n.state}>${n.state}</option>`}
        </select>
      </div>
    `;
  }
  _renderStat(t, e) {
    if (!this._has(t, e)) return c;
    const i = this._entity(t, e);
    return d`
      <div class="stat">
        <div class="stat-label">${x[e]}</div>
        <div class="stat-value">${H(this.hass, i)}</div>
      </div>
    `;
  }
  _renderOccupied(t) {
    const e = this._entity(t, "toilet_occupied");
    if (!e || e.state === "unavailable" || e.state === "unknown")
      return c;
    const i = k(e);
    return d`<span class="chip ${i ? "warn" : "ok"}"
      >${i ? "Occupied" : "Empty"}</span
    >`;
  }
  _alertChip(t, e, i, n = "error") {
    const r = this._entity(t, e);
    return !r || f(r) || !k(r) ? c : d`<span class="chip ${n}">${i}</span>`;
  }
  _renderSwitches(t, e) {
    return d`${e.map((i) => this._renderSwitch(t, i))}`;
  }
  _renderCamera(t) {
    const e = this._entity(t, "camera_feed");
    if (!e || f(e)) return c;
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
    )}</div>` : c}
      </div>
    `;
  }
  _renderActions(t) {
    if (nt(this.hass, t)) {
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
    const t = Ae(this.hass, this._config.device_id);
    if (!t)
      return d`
        <ha-card>
          <div class="warning">
            Device not found. Check <code>device_id</code> for your Petkit
            Purobot Max 3.
          </div>
        </ha-card>
      `;
    const e = this._roles(), i = this._config.title || I(t), n = this._entity(e, "state"), r = this._entity(e, "error"), s = this._entity(e, "power"), a = r && !f(r) && r.state.toLowerCase() !== "ok" ? H(this.hass, r) : null, l = s ? k(s) : !0;
    return d`
      <ha-card>
        <div class="hero">
          <img
            src=${st}
            alt="PETKIT Purobot Max 3"
            width="631"
            height="576"
          />
        </div>
        <div class="identity">
          <div class="hero-title">
            <div class="kicker">PETKIT</div>
            <div class="title">${i}</div>
            ${t.model ? d`<div class="subtitle">${t.model}</div>` : c}
          </div>
          <div class="chips">
              ${s ? d`<span class="chip ${l ? "ok" : ""}"
                    >${l ? "Online" : "Off"}</span
                  >` : c}
              ${n && n.entity_id !== s?.entity_id ? d`<span class="chip">${H(this.hass, n)}</span>` : c}
              ${this._renderOccupied(e)}
              ${a ? d`<span class="chip error">${a}</span>` : c}
              ${this._alertChip(e, "deodorizing", "Deodorizing", "")}
              ${this._alertChip(e, "frequent_use", "Frequent use", "warn")}
              ${this._alertChip(e, "litter_tray", "Tray issue")}
              ${this._alertChip(e, "wastebin_presence", "Bin missing")}
              ${this._alertChip(e, "n60_module", "N60 missing")}
              ${this._alertChip(e, "weight_error", "Weight error")}
              ${this._alertChip(e, "low_power", "Low power", "warn")}
          </div>
        </div>

        <div class="body">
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
            ` : c}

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
            ` : c}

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
            ` : c}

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
            ` : c}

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
              ` : c}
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
              ` : c}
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
              ` : c}
          ${this._has(e, "rssi") ? d`
                <div class="activity-grid">
                  ${this._renderStat(e, "rssi")}
                </div>
              ` : c}
        </details>
        </div>
      </ha-card>
    `;
  }
};
z.styles = at;
B([
  X({ attribute: !1 })
], z.prototype, "hass", 2);
B([
  ee()
], z.prototype, "_config", 2);
B([
  ee()
], z.prototype, "_moreOpen", 2);
z = B([
  we("purobot-max-3-card")
], z);
var ct = Object.defineProperty, dt = Object.getOwnPropertyDescriptor, te = (t, e, i, n) => {
  for (var r = n > 1 ? void 0 : n ? dt(e, i) : e, s = t.length - 1, a; s >= 0; s--)
    (a = t[s]) && (r = (n ? a(e, i, r) : a(r)) || r);
  return n && r && ct(e, i, r), r;
};
let M = class extends O {
  setConfig(t) {
    this._config = t;
  }
  _devices() {
    return this.hass?.devices ? Object.values(this.hass.devices).filter(rt).sort(
      (t, e) => I(t).localeCompare(I(e))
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
    if (!this._config || !this.hass) return c;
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
                  ${I(e)}${e.model ? ` (${e.model})` : ""}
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

        ${t.length ? c : d`<p class="hint">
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
M.styles = fe`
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
  X({ attribute: !1 })
], M.prototype, "hass", 2);
te([
  ee()
], M.prototype, "_config", 2);
M = te([
  we("purobot-max-3-card-editor")
], M);
const pt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get PurobotMax3CardEditor() {
    return M;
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
