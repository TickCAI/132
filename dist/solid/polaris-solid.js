/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: dist/solid/polaris-solid.js
 * 全局导出: __cosLoginRebindFocus, PolarisSolid
 * DOM 锚点: #libDropdownSearchInput, #trayDialogOverlay, #trayOptionMinimize, #trayOptionExit, #trayRememberCheckbox, #trayRememberLabel
 * 中文文案: [shellApi] electronAPI.invoke 不可用,channel=, >${r}源</span>, <div class=lib-loading-hint>点击上方\, 按钮登录 Emby/Jellyfin 服务器, 该分类暂无内容, 加载失败，请检查连接, 请先连接媒体服务器, 剧集, 电影, <div class=pw-my-empty-inline style=width:100%;text-align:ce, 连载中, 已完结
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  "use strict";

  const Ue = (a, e) => a === e;
  const _e = Symbol("solid-track");
  const Z = {
    equals: Ue
  };
  let Se = $e;
  const N = 1;
  const ee = 2;
  const be = {
    owned: null,
    cleanups: null,
    context: null,
    owner: null
  };
  var O = null;
  let de = null;
  let ze = null;
  let k = null;
  let G = null;
  let W = null;
  let te = 0;
  function X(a, e) {
    const t = k;
    const r = O;
    const n = a.length === 0;
    const s = e === undefined ? r : e;
    const i = n ? be : {
      owned: null,
      cleanups: null,
      context: s ? s.context : null,
      owner: s
    };
    const l = n ? a : () => a(() => F(() => V(i)));
    O = i;
    k = null;
    try {
      return U(l, true);
    } finally {
      k = t;
      O = r;
    }
  }
  function _(a, e) {
    e = e ? Object.assign({}, Z, e) : Z;
    const t = {
      value: a,
      observers: null,
      observerSlots: null,
      comparator: e.equals || undefined
    };
    const r = n => {
      if (typeof n == "function") {
        n = n(t.value);
      }
      return Ie(t, n);
    };
    return [Ae.bind(t), r];
  }
  function A(a, e, t) {
    const r = fe(a, e, false, N);
    j(r);
  }
  function je(a, e, t) {
    Se = Ye;
    const r = fe(a, e, false, N);
    r.user = true;
    if (W) {
      W.push(r);
    } else {
      j(r);
    }
  }
  function Q(a, e, t) {
    t = t ? Object.assign({}, Z, t) : Z;
    const r = fe(a, e, true, 0);
    r.observers = null;
    r.observerSlots = null;
    r.comparator = t.equals || undefined;
    j(r);
    return Ae.bind(r);
  }
  function b(a) {
    return U(a, false);
  }
  function F(a) {
    if (k === null) {
      return a();
    }
    const e = k;
    k = null;
    try {
      return a();
    } finally {
      k = e;
    }
  }
  function Le(a) {
    je(() => F(a));
  }
  function Ce(a) {
    if (O !== null) {
      if (O.cleanups === null) {
        O.cleanups = [a];
      } else {
        O.cleanups.push(a);
      }
    }
    return a;
  }
  function Ae() {
    if (this.sources && this.state) {
      if (this.state === N) {
        j(this);
      } else {
        const a = G;
        G = null;
        U(() => ne(this), false);
        G = a;
      }
    }
    if (k) {
      const a = this.observers;
      if (!a || a[a.length - 1] !== k) {
        const e = a ? a.length : 0;
        if (k.sources) {
          k.sources.push(this);
          k.sourceSlots.push(e);
        } else {
          k.sources = [this];
          k.sourceSlots = [e];
        }
        if (a) {
          a.push(k);
          this.observerSlots.push(k.sources.length - 1);
        } else {
          this.observers = [k];
          this.observerSlots = [k.sources.length - 1];
        }
      }
    }
    return this.value;
  }
  function Ie(a, e, t) {
    let r = a.value;
    if (!a.comparator || !a.comparator(r, e)) {
      a.value = e;
      if (a.observers && a.observers.length) {
        U(() => {
          for (let n = 0; n < a.observers.length; n += 1) {
            const s = a.observers[n];
            const i = de && de.running;
            if (i) {
              de.disposed.has(s);
            }
            if (i ? !s.tState : !s.state) {
              if (s.pure) {
                G.push(s);
              } else {
                W.push(s);
              }
              if (s.observers) {
                Te(s);
              }
            }
            if (!i) {
              s.state = N;
            }
          }
          if (G.length > 1000000) {
            G = [];
            throw new Error();
          }
        }, false);
      }
    }
    return e;
  }
  function j(a) {
    if (!a.fn) {
      return;
    }
    V(a);
    const e = te;
    Ve(a, a.value, e);
  }
  function Ve(a, e, t) {
    let r;
    const n = O;
    const s = k;
    k = O = a;
    try {
      r = a.fn(e);
    } catch (i) {
      if (a.pure) {
        a.state = N;
        if (a.owned) {
          a.owned.forEach(V);
        }
        a.owned = null;
      }
      a.updatedAt = t + 1;
      return Pe(i);
    } finally {
      k = s;
      O = n;
    }
    if (!a.updatedAt || a.updatedAt <= t) {
      if (a.updatedAt != null && "observers" in a) {
        Ie(a, r);
      } else {
        a.value = r;
      }
      a.updatedAt = t;
    }
  }
  function fe(a, e, t, r = N, n) {
    const s = {
      fn: a,
      state: r,
      updatedAt: null,
      owned: null,
      sources: null,
      sourceSlots: null,
      cleanups: null,
      value: e,
      owner: O,
      context: O ? O.context : null,
      pure: t
    };
    if (O !== null) {
      if (O !== be) {
        if (O.owned) {
          O.owned.push(s);
        } else {
          O.owned = [s];
        }
      }
    }
    return s;
  }
  function re(a) {
    if (a.state === 0) {
      return;
    }
    if (a.state === ee) {
      return ne(a);
    }
    if (a.suspense && F(a.suspense.inFallback)) {
      return a.suspense.effects.push(a);
    }
    const e = [a];
    while ((a = a.owner) && (!a.updatedAt || a.updatedAt < te)) {
      if (a.state) {
        e.push(a);
      }
    }
    for (let t = e.length - 1; t >= 0; t--) {
      a = e[t];
      if (a.state === N) {
        j(a);
      } else if (a.state === ee) {
        const r = G;
        G = null;
        U(() => ne(a, e[0]), false);
        G = r;
      }
    }
  }
  function U(a, e) {
    if (G) {
      return a();
    }
    let t = false;
    if (!e) {
      G = [];
    }
    if (W) {
      t = true;
    } else {
      W = [];
    }
    te++;
    try {
      const r = a();
      qe(t);
      return r;
    } catch (r) {
      if (!t) {
        W = null;
      }
      G = null;
      Pe(r);
    }
  }
  function qe(a) {
    if (G) {
      $e(G);
      G = null;
    }
    if (a) {
      return;
    }
    const e = W;
    W = null;
    if (e.length) {
      U(() => Se(e), false);
    }
  }
  function $e(a) {
    for (let e = 0; e < a.length; e++) {
      re(a[e]);
    }
  }
  function Ye(a) {
    let e;
    let t = 0;
    for (e = 0; e < a.length; e++) {
      const r = a[e];
      if (r.user) {
        a[t++] = r;
      } else {
        re(r);
      }
    }
    for (e = 0; e < t; e++) {
      re(a[e]);
    }
  }
  function ne(a, e) {
    a.state = 0;
    for (let t = 0; t < a.sources.length; t += 1) {
      const r = a.sources[t];
      if (r.sources) {
        const n = r.state;
        if (n === N) {
          if (r !== e && (!r.updatedAt || r.updatedAt < te)) {
            re(r);
          }
        } else if (n === ee) {
          ne(r, e);
        }
      }
    }
  }
  function Te(a) {
    for (let e = 0; e < a.observers.length; e += 1) {
      const t = a.observers[e];
      if (!t.state) {
        t.state = ee;
        if (t.pure) {
          G.push(t);
        } else {
          W.push(t);
        }
        if (t.observers) {
          Te(t);
        }
      }
    }
  }
  function V(a) {
    let e;
    if (a.sources) {
      while (a.sources.length) {
        const t = a.sources.pop();
        const r = a.sourceSlots.pop();
        const n = t.observers;
        if (n && n.length) {
          const s = n.pop();
          const i = t.observerSlots.pop();
          if (r < n.length) {
            s.sourceSlots[i] = r;
            n[r] = s;
            t.observerSlots[r] = i;
          }
        }
      }
    }
    if (a.tOwned) {
      for (e = a.tOwned.length - 1; e >= 0; e--) {
        V(a.tOwned[e]);
      }
      delete a.tOwned;
    }
    if (a.owned) {
      for (e = a.owned.length - 1; e >= 0; e--) {
        V(a.owned[e]);
      }
      a.owned = null;
    }
    if (a.cleanups) {
      for (e = a.cleanups.length - 1; e >= 0; e--) {
        a.cleanups[e]();
      }
      a.cleanups = null;
    }
    a.state = 0;
  }
  function Ke(a) {
    if (a instanceof Error) {
      return a;
    } else {
      return new Error(typeof a == "string" ? a : "Unknown error", {
        cause: a
      });
    }
  }
  function Pe(a, e = O) {
    throw Ke(a);
  }
  const ge = Symbol("fallback");
  function se(a) {
    for (let e = 0; e < a.length; e++) {
      a[e]();
    }
  }
  function Je(a, e, t = {}) {
    let r = [];
    let n = [];
    let s = [];
    let i = 0;
    let l = e.length > 1 ? [] : null;
    Ce(() => se(s));
    return () => {
      let u = a() || [];
      let o = u.length;
      let d;
      let c;
      u[_e];
      return F(() => {
        let v;
        let p;
        let C;
        let I;
        let L;
        let $;
        let S;
        let P;
        let R;
        if (o === 0) {
          if (i !== 0) {
            se(s);
            s = [];
            r = [];
            n = [];
            i = 0;
            l &&= [];
          }
          if (t.fallback) {
            r = [ge];
            n[0] = X(M => {
              s[0] = M;
              return t.fallback();
            });
            i = 1;
          }
        } else if (i === 0) {
          n = new Array(o);
          c = 0;
          for (; c < o; c++) {
            r[c] = u[c];
            n[c] = X(w);
          }
          i = o;
        } else {
          C = new Array(o);
          I = new Array(o);
          if (l) {
            L = new Array(o);
          }
          $ = 0;
          S = Math.min(i, o);
          for (; $ < S && r[$] === u[$]; $++);
          S = i - 1;
          P = o - 1;
          for (; S >= $ && P >= $ && r[S] === u[P]; S--, P--) {
            C[P] = n[S];
            I[P] = s[S];
            if (l) {
              L[P] = l[S];
            }
          }
          v = new Map();
          p = new Array(P + 1);
          c = P;
          for (; c >= $; c--) {
            R = u[c];
            d = v.get(R);
            p[c] = d === undefined ? -1 : d;
            v.set(R, c);
          }
          for (d = $; d <= S; d++) {
            R = r[d];
            c = v.get(R);
            if (c !== undefined && c !== -1) {
              C[c] = n[d];
              I[c] = s[d];
              if (l) {
                L[c] = l[d];
              }
              c = p[c];
              v.set(R, c);
            } else {
              s[d]();
            }
          }
          for (c = $; c < o; c++) {
            if (c in C) {
              n[c] = C[c];
              s[c] = I[c];
              if (l) {
                l[c] = L[c];
                l[c](c);
              }
            } else {
              n[c] = X(w);
            }
          }
          n = n.slice(0, i = o);
          r = u.slice(0);
        }
        return n;
      });
      function w(v) {
        s[c] = v;
        if (l) {
          const [p, C] = _(c);
          l[c] = C;
          return e(u[c], p);
        }
        return e(u[c]);
      }
    };
  }
  function Ze(a, e, t = {}) {
    let r = [];
    let n = [];
    let s = [];
    let i = [];
    let l = 0;
    let u;
    Ce(() => se(s));
    return () => {
      const o = a() || [];
      const d = o.length;
      o[_e];
      return F(() => {
        if (d === 0) {
          if (l !== 0) {
            se(s);
            s = [];
            r = [];
            n = [];
            l = 0;
            i = [];
          }
          if (t.fallback) {
            r = [ge];
            n[0] = X(w => {
              s[0] = w;
              return t.fallback();
            });
            l = 1;
          }
          return n;
        }
        if (r[0] === ge) {
          s[0]();
          s = [];
          r = [];
          n = [];
          l = 0;
        }
        u = 0;
        for (; u < d; u++) {
          if (u < r.length && r[u] !== o[u]) {
            i[u](() => o[u]);
          } else if (u >= r.length) {
            n[u] = X(c);
          }
        }
        for (; u < r.length; u++) {
          s[u]();
        }
        l = i.length = s.length = d;
        r = o.slice(0);
        return n = n.slice(0, l);
      });
      function c(w) {
        s[u] = w;
        const [v, p] = _(o[u]);
        i[u] = p;
        return e(v, u);
      }
    };
  }
  function f(a, e) {
    return F(() => a(e || {}));
  }
  const et = a => `Stale read from <${a}>.`;
  function E(a) {
    const e = "fallback" in a && {
      fallback: () => a.fallback
    };
    return Q(Je(() => a.each, a.children, e || undefined));
  }
  function Ee(a) {
    const e = "fallback" in a && {
      fallback: () => a.fallback
    };
    return Q(Ze(() => a.each, a.children, e || undefined));
  }
  function y(a) {
    const e = a.keyed;
    const t = Q(() => a.when, undefined, undefined);
    const r = e ? t : Q(t, undefined, {
      equals: (n, s) => !n == !s
    });
    return Q(() => {
      const n = r();
      if (n) {
        const s = a.children;
        if (typeof s == "function" && s.length > 0) {
          return F(() => s(e ? n : () => {
            if (!F(r)) {
              throw et("Show");
            }
            return t();
          }));
        } else {
          return s;
        }
      }
      return a.fallback;
    }, undefined, undefined);
  }
  const B = a => Q(() => a());
  function tt(a, e, t) {
    let r = t.length;
    let n = e.length;
    let s = r;
    let i = 0;
    let l = 0;
    let u = e[n - 1].nextSibling;
    let o = null;
    while (i < n || l < s) {
      if (e[i] === t[l]) {
        i++;
        l++;
        continue;
      }
      while (e[n - 1] === t[s - 1]) {
        n--;
        s--;
      }
      if (n === i) {
        const d = s < r ? l ? t[l - 1].nextSibling : t[s - l] : u;
        while (l < s) {
          a.insertBefore(t[l++], d);
        }
      } else if (s === l) {
        while (i < n) {
          if (!o || !o.has(e[i])) {
            e[i].remove();
          }
          i++;
        }
      } else if (e[i] === t[s - 1] && t[l] === e[n - 1]) {
        const d = e[--n].nextSibling;
        a.insertBefore(t[l++], e[i++].nextSibling);
        a.insertBefore(t[--s], d);
        e[n] = t[s];
      } else {
        if (!o) {
          o = new Map();
          let c = l;
          while (c < s) {
            o.set(t[c], c++);
          }
        }
        const d = o.get(e[i]);
        if (d != null) {
          if (l < d && d < s) {
            let c = i;
            let w = 1;
            let v;
            while (++c < n && c < s && (v = o.get(e[c])) != null && v === d + w) {
              w++;
            }
            if (w > d - l) {
              const p = e[i];
              while (l < d) {
                a.insertBefore(t[l++], p);
              }
            } else {
              a.replaceChild(t[l++], e[i++]);
            }
          } else {
            i++;
          }
        } else {
          e[i++].remove();
        }
      }
    }
  }
  const Re = "_$DX_DELEGATE";
  function T(a, e, t, r = {}) {
    let n;
    X(s => {
      n = s;
      if (e === document) {
        a();
      } else {
        m(e, a(), e.firstChild ? null : undefined, t);
      }
    }, r.owner);
    return () => {
      n();
      e.textContent = "";
    };
  }
  function g(a, e, t, r) {
    let n;
    const s = () => {
      const l = r ? document.createElementNS("http://www.w3.org/1998/Math/MathML", "template") : document.createElement("template");
      l.innerHTML = a;
      if (t) {
        return l.content.firstChild.firstChild;
      } else if (r) {
        return l.firstChild;
      } else {
        return l.content.firstChild;
      }
    };
    const i = e ? () => F(() => document.importNode(n ||= s(), true)) : () => (n ||= s()).cloneNode(true);
    i.cloneNode = i;
    return i;
  }
  function ae(a, e = window.document) {
    const t = e[Re] ||= new Set();
    for (let r = 0, n = a.length; r < n; r++) {
      const s = a[r];
      if (!t.has(s)) {
        t.add(s);
        e.addEventListener(s, rt);
      }
    }
  }
  function h(a, e, t) {
    if (t == null) {
      a.removeAttribute(e);
    } else {
      a.setAttribute(e, t);
    }
  }
  function x(a, e) {
    if (e == null) {
      a.removeAttribute("class");
    } else {
      a.className = e;
    }
  }
  function me(a, e, t, r) {
    if (Array.isArray(t)) {
      const n = t[0];
      a.addEventListener(e, t[0] = s => n.call(a, t[1], s));
    } else {
      a.addEventListener(e, t, typeof t != "function" && t);
    }
  }
  function De(a, e, t) {
    if (!e) {
      if (t) {
        return h(a, "style");
      } else {
        return e;
      }
    }
    const r = a.style;
    if (typeof e == "string") {
      return r.cssText = e;
    }
    if (typeof t == "string") {
      r.cssText = t = undefined;
    }
    t ||= {};
    e ||= {};
    let n;
    let s;
    for (s in t) {
      if (e[s] == null) {
        r.removeProperty(s);
      }
      delete t[s];
    }
    for (s in e) {
      n = e[s];
      if (n !== t[s]) {
        r.setProperty(s, n);
        t[s] = n;
      }
    }
    return t;
  }
  function m(a, e, t, r) {
    if (t !== undefined && !r) {
      r = [];
    }
    if (typeof e != "function") {
      return le(a, e, r, t);
    }
    A(n => le(a, e(), n, t), r);
  }
  function rt(a) {
    let e = a.target;
    const t = `$$${a.type}`;
    const r = a.target;
    const n = a.currentTarget;
    const s = u => Object.defineProperty(a, "target", {
      configurable: true,
      value: u
    });
    const i = () => {
      const u = e[t];
      if (u && !e.disabled) {
        const o = e[`${t}Data`];
        if (o !== undefined) {
          u.call(e, o, a);
        } else {
          u.call(e, a);
        }
        if (a.cancelBubble) {
          return;
        }
      }
      if (e.host && typeof e.host != "string" && !e.host._$host && e.contains(a.target)) {
        s(e.host);
      }
      return true;
    };
    const l = () => {
      while (i() && (e = e._$host || e.parentNode || e.host));
    };
    Object.defineProperty(a, "currentTarget", {
      configurable: true,
      get() {
        return e || document;
      }
    });
    if (a.composedPath) {
      const u = a.composedPath();
      s(u[0]);
      for (let o = 0; o < u.length - 2 && (e = u[o], !!i()); o++) {
        if (e._$host) {
          e = e._$host;
          l();
          break;
        }
        if (e.parentNode === n) {
          break;
        }
      }
    } else {
      l();
    }
    s(r);
  }
  function le(a, e, t, r, n) {
    while (typeof t == "function") {
      t = t();
    }
    if (e === t) {
      return t;
    }
    const s = typeof e;
    const i = r !== undefined;
    a = i && t[0] && t[0].parentNode || a;
    if (s === "string" || s === "number") {
      if (s === "number" && (e = e.toString(), e === t)) {
        return t;
      }
      if (i) {
        let l = t[0];
        if (l && l.nodeType === 3) {
          if (l.data !== e) {
            l.data = e;
          }
        } else {
          l = document.createTextNode(e);
        }
        t = z(a, t, r, l);
      } else if (t !== "" && typeof t == "string") {
        t = a.firstChild.data = e;
      } else {
        t = a.textContent = e;
      }
    } else if (e == null || s === "boolean") {
      t = z(a, t, r);
    } else {
      if (s === "function") {
        A(() => {
          let l = e();
          while (typeof l == "function") {
            l = l();
          }
          t = le(a, l, t, r);
        });
        return () => t;
      }
      if (Array.isArray(e)) {
        const l = [];
        const u = t && Array.isArray(t);
        if (pe(l, e, t, n)) {
          A(() => t = le(a, l, t, r, true));
          return () => t;
        }
        if (l.length === 0) {
          t = z(a, t, r);
          if (i) {
            return t;
          }
        } else if (u) {
          if (t.length === 0) {
            ke(a, l, r);
          } else {
            tt(a, t, l);
          }
        } else {
          if (t) {
            z(a);
          }
          ke(a, l);
        }
        t = l;
      } else if (e.nodeType) {
        if (Array.isArray(t)) {
          if (i) {
            return t = z(a, t, r, e);
          }
          z(a, t, null, e);
        } else if (t == null || t === "" || !a.firstChild) {
          a.appendChild(e);
        } else {
          a.replaceChild(e, a.firstChild);
        }
        t = e;
      }
    }
    return t;
  }
  function pe(a, e, t, r) {
    let n = false;
    for (let s = 0, i = e.length; s < i; s++) {
      let l = e[s];
      let u = t && t[a.length];
      let o;
      if (l != null && l !== true && l !== false) {
        if ((o = typeof l) == "object" && l.nodeType) {
          a.push(l);
        } else if (Array.isArray(l)) {
          n = pe(a, l, u) || n;
        } else if (o === "function") {
          if (r) {
            while (typeof l == "function") {
              l = l();
            }
            n = pe(a, Array.isArray(l) ? l : [l], Array.isArray(u) ? u : [u]) || n;
          } else {
            a.push(l);
            n = true;
          }
        } else {
          const d = String(l);
          if (u && u.nodeType === 3 && u.data === d) {
            a.push(u);
          } else {
            a.push(document.createTextNode(d));
          }
        }
      }
    }
    return n;
  }
  function ke(a, e, t = null) {
    for (let r = 0, n = e.length; r < n; r++) {
      a.insertBefore(e[r], t);
    }
  }
  function z(a, e, t, r) {
    if (t === undefined) {
      return a.textContent = "";
    }
    const n = r || document.createTextNode("");
    if (e.length) {
      let s = false;
      for (let i = e.length - 1; i >= 0; i--) {
        const l = e[i];
        if (n !== l) {
          const u = l.parentNode === a;
          if (!s && !i) {
            if (u) {
              a.replaceChild(n, l);
            } else {
              a.insertBefore(n, t);
            }
          } else if (u) {
            l.remove();
          }
        } else {
          s = true;
        }
      }
    } else {
      a.insertBefore(n, t);
    }
    return [n];
  }
  function nt(a, e, t) {
    return T(() => a(t || {}), e);
  }
  var st = g("<div data-solid-island=_example style=\"font:11px monospace;color:#0a0;padding:4px\">[Solid Example Island Ready]");
  const at = () => st();
  function lt() {
    const a = document.querySelector(".lib-dropdown-search-bar");
    const e = document.getElementById("libDropdownSearchInput");
    if (!!a && !!e) {
      a.addEventListener("click", t => {
        const r = t.target;
        if (!r || !r.closest || !r.closest("button")) {
          e.focus();
        }
      });
      e.addEventListener("focus", () => a.classList.add("focused"));
      e.addEventListener("blur", () => a.classList.remove("focused"));
    }
  }
  function xe() {
    [{
      id: "cosProtoBtnText",
      isButton: true
    }, {
      id: "cosInputUrl",
      isButton: false
    }, {
      id: "cosInputPort",
      isButton: false
    }, {
      id: "cosInputUser",
      isButton: false
    }, {
      id: "cosInputPass",
      isButton: false
    }].forEach(e => {
      const t = document.getElementById(e.id);
      if (!t) {
        return;
      }
      const r = t.closest ? t.closest(".cos-input-group") : null;
      if (r && r.dataset.cosFocusBound !== "1") {
        r.dataset.cosFocusBound = "1";
        t.addEventListener("focus", () => r.classList.add("focused"));
        t.addEventListener("blur", () => r.classList.remove("focused"));
      }
    });
  }
  const it = () => {
    Le(() => {
      lt();
      xe();
      window.__cosLoginRebindFocus = xe;
    });
    return null;
  };
  function ie() {
    return window.electronAPI || null;
  }
  const q = {
    invoke: (a, ...e) => {
      const t = ie();
      if (!t || typeof t.invoke != "function") {
        try {
          console.warn("[shellApi] electronAPI.invoke 不可用,channel=", a);
        } catch {}
        return Promise.resolve(null);
      }
      return t.invoke(a, ...e);
    },
    on: (a, e) => {
      const t = ie();
      if (t && typeof t.on == "function") {
        t.on(a, e);
      }
    },
    send: (a, ...e) => {
      const t = ie();
      if (t && typeof t.send == "function") {
        t.send(a, ...e);
      }
    },
    system: {
      getPlatform: () => {
        const a = ie();
        if (a && a.system && typeof a.system.getPlatform == "function") {
          return a.system.getPlatform();
        } else {
          return Promise.resolve(null);
        }
      }
    }
  };
  const ot = () => {
    Le(() => {
      const a = document.getElementById("trayDialogOverlay");
      const e = document.getElementById("trayOptionMinimize");
      const t = document.getElementById("trayOptionExit");
      const r = document.getElementById("trayRememberCheckbox");
      const n = document.getElementById("trayRememberLabel");
      if (!a || !e || !t || !r || !n) {
        return;
      }
      let s = false;
      try {
        localStorage.getItem("closeWindowBehavior");
      } catch {}
      function i() {
        s = !s;
        r.classList.toggle("checked", s);
      }
      r.addEventListener("click", i);
      n.addEventListener("click", i);
      function l() {
        a.classList.add("show");
      }
      function u() {
        a.classList.remove("show");
      }
      e.addEventListener("click", () => {
        if (s) {
          try {
            localStorage.setItem("closeWindowBehavior", "minimize");
          } catch {}
        }
        u();
        q.send("minimize-to-tray");
      });
      t.addEventListener("click", () => {
        if (s) {
          try {
            localStorage.setItem("closeWindowBehavior", "exit");
          } catch {}
        }
        u();
        q.send("quit-app");
      });
      q.on("show-close-dialog", () => {
        try {
          const d = window.traceLog;
          if (typeof d == "function") {
            d("recv show-close-dialog savedPref=" + (localStorage.getItem("closeWindowBehavior") || ""));
          }
        } catch {}
        const o = (() => {
          try {
            return localStorage.getItem("closeWindowBehavior");
          } catch {
            return null;
          }
        })();
        if (o === "minimize") {
          q.send("minimize-to-tray");
        } else if (o === "exit") {
          q.send("quit-app");
        } else {
          l();
        }
      });
      document.addEventListener("keydown", o => {
        if (o.key === "Escape" && a.classList.contains("show")) {
          u();
        }
      });
      a.addEventListener("click", o => {
        if (o.target === a) {
          u();
        }
      });
    });
    return null;
  };
  var ct = g("<img alt class=lib-lazy-img style=display:none>");
  var Oe = g("<span>·");
  var ut = g("<span>");
  var dt = g("<span class=lib-atv-card-rating><img class=pw-tmdb-logo alt=TMDB><span class=lib-atv-card-rating-value>");
  var ft = g("<div class=lib-new-badge>NEW");
  var gt = g("<div><div class=lib-atv-card-bg><div></div><div class=lib-format-tags></div></div><div class=lib-atv-card-body><div class=lib-atv-card-info><div class=lib-atv-card-title></div><div class=lib-atv-card-meta><span></span></div></div><div class=lib-atv-card-play>▶");
  function mt(a) {
    if (document.body.classList.contains("lib-portrait-mode")) {
      return a.poster || a.backdrop || "";
    } else {
      return a.backdrop || a.poster || "";
    }
  }
  function pt(a) {
    let e = "background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);";
    let t = false;
    if (a.blurhash && window.blurHashToDataURL) {
      try {
        const r = window.blurHashToDataURL(a.blurhash, 32, 32);
        if (r) {
          e = `background-image: url('${r}'); background-size: cover; background-position: center;`;
          t = true;
        }
      } catch {}
    }
    return {
      style: e,
      hasBlurHash: t
    };
  }
  function wt(a) {
    let e = "";
    const t = a.mediaFormat || {};
    if (a.hasMultipleSources) {
      const r = (a.multiSources || []).length;
      e += `<span class="lib-format-tag multi-source" title="${r}个服务器源可选">${r}源</span>`;
    }
    if (t.hdr) {
      const r = t.hdr.includes("DOLBY") ? "dolby" : t.hdr.includes("HDR10+") ? "hdr10plus" : "hdr";
      e += `<span class="lib-format-tag ${r}">${t.hdr}</span>`;
    }
    if (t.resolution) {
      e += `<span class="lib-format-tag resolution">${t.resolution}</span>`;
    }
    if (t.codec) {
      e += `<span class="lib-format-tag codec">${t.codec}</span>`;
    }
    if (t.audio) {
      e += `<span class="lib-format-tag audio">${t.audio}</span>`;
    }
    e ||= "<span class=\"lib-atv-badge\">HD</span>";
    return e;
  }
  const ht = a => {
    const e = a.data;
    const t = mt(e);
    const {
      style: r,
      hasBlurHash: n
    } = pt(e);
    const s = e.hasEmbyPoster !== false;
    const i = e.hasEmbyBackdrop !== false;
    const l = wt(e);
    const u = e.poster ? "" : "🎬";
    const o = "lib-atv-card" + (e._isSlideIn ? " slide-in" : "") + (e._isFadeOut ? " fade-out" : "");
    return (() => {
      var d = gt();
      var c = d.firstChild;
      var w = c.firstChild;
      var v = w.nextSibling;
      var p = c.nextSibling;
      var C = p.firstChild;
      var I = C.firstChild;
      var L = I.nextSibling;
      var $ = L.firstChild;
      x(d, o);
      x(w, "lib-atv-card-bg-img lib-lazy-bg" + (n ? " lib-has-blurhash" : ""));
      h(w, "data-bg-url", t);
      m(c, u, v);
      m(c, f(y, {
        get when() {
          return e.poster;
        },
        get children() {
          var S = ct();
          S.addEventListener("error", P => {
            const R = P.target;
            const M = R.parentElement;
            if (M) {
              const H = M.querySelector(".lib-atv-card-bg-img");
              if (H) {
                H.style.background = "linear-gradient(135deg,#1a1a2e,#16213e)";
              }
            }
            R.remove();
          });
          A(() => h(S, "data-lazy-src", e.poster ?? ""));
          return S;
        }
      }), v);
      v.innerHTML = l;
      m(I, () => e.title ?? "");
      m($, () => e.year ?? "");
      m(L, f(y, {
        get when() {
          return e.genres;
        },
        get children() {
          return [Oe(), (() => {
            var S = ut();
            m(S, () => e.genres);
            return S;
          })()];
        }
      }), null);
      m(L, f(y, {
        get when() {
          return B(() => e.rating != null)() && e.rating !== "--";
        },
        get children() {
          return [Oe(), (() => {
            var S = dt();
            var P = S.firstChild;
            var R = P.nextSibling;
            m(R, () => e.rating);
            A(() => h(P, "src", window.PolarisTmdbLogoSrc || ""));
            return S;
          })()];
        }
      }), null);
      m(d, f(y, {
        get when() {
          return e._isNew;
        },
        get children() {
          return ft();
        }
      }), null);
      A(S => {
        var P = e.embyId ?? "";
        var R = e.tmdbId ?? "";
        var M = e.title ?? "";
        var H = e.year ?? "";
        var ce = e.mediaType ?? "";
        var ue = e.poster ?? "";
        var D = e.backdrop ?? "";
        var Y = e.rating ?? "--";
        var K = e.genres ?? "";
        var J = e.blurhash ?? "";
        var Fe = String(s);
        var Ne = String(i);
        var Xe = e.hasMultipleSources ? JSON.stringify(e.multiSources || []) : undefined;
        var Qe = e.sourceServer ? JSON.stringify(e.sourceServer) : undefined;
        var $s = r;
        if (P !== S.e) {
          h(d, "data-emby-id", S.e = P);
        }
        if (R !== S.t) {
          h(d, "data-tmdb-id", S.t = R);
        }
        if (M !== S.a) {
          h(d, "data-title", S.a = M);
        }
        if (H !== S.o) {
          h(d, "data-year", S.o = H);
        }
        if (ce !== S.i) {
          h(d, "data-type", S.i = ce);
        }
        if (ue !== S.n) {
          h(d, "data-poster", S.n = ue);
        }
        if (D !== S.s) {
          h(d, "data-backdrop", S.s = D);
        }
        if (Y !== S.h) {
          h(d, "data-rating", S.h = Y);
        }
        if (K !== S.r) {
          h(d, "data-genres", S.r = K);
        }
        if (J !== S.d) {
          h(d, "data-blurhash", S.d = J);
        }
        if (Fe !== S.l) {
          h(d, "data-has-emby-poster", S.l = Fe);
        }
        if (Ne !== S.u) {
          h(d, "data-has-emby-backdrop", S.u = Ne);
        }
        if (Xe !== S.c) {
          h(d, "data-multi-sources", S.c = Xe);
        }
        if (Qe !== S.w) {
          h(d, "data-source-server", S.w = Qe);
        }
        S.m = De(w, $s, S.m);
        return S;
      }, {
        e: undefined,
        t: undefined,
        a: undefined,
        o: undefined,
        i: undefined,
        n: undefined,
        s: undefined,
        h: undefined,
        r: undefined,
        d: undefined,
        l: undefined,
        u: undefined,
        c: undefined,
        w: undefined,
        m: undefined
      });
      return d;
    })();
  };
  var vt = g("<div class=lib-loading-hint>点击上方\"家庭影院\"按钮登录 Emby/Jellyfin 服务器");
  var yt = g("<div class=lib-loading-placeholder><div class=lib-loading-text>");
  var _t = g("<div class=\"lib-atv-card lib-skeleton-card\"><div class=lib-atv-card-bg><div class=\"lib-atv-card-bg-img lib-lazy-bg\"data-bg-url style=\"background:linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)\"></div><div class=lib-format-tags><span class=lib-atv-badge>HD</span></div></div><div class=lib-atv-card-body><div class=lib-atv-card-info><div class=\"lib-atv-card-title lib-skeleton-title\"></div><div class=lib-atv-card-meta><span class=lib-skeleton-meta></span></div></div><div class=lib-atv-card-play>▶");
  function St(a) {
    const [e, t] = _([]);
    const [r, n] = _("idle");
    const [s, i] = _("");
    const [l, u] = _(12);
    const [o, d] = _("");
    let c = null;
    const w = T(() => [f(y, {
      get when() {
        return r() === "skeleton";
      },
      get children() {
        return f(E, {
          get each() {
            return Array.from({
              length: l()
            });
          },
          children: () => _t()
        });
      }
    }), f(y, {
      get when() {
        return r() === "empty" || r() === "error" || r() === "notConnected";
      },
      get children() {
        var p = yt();
        var C = p.firstChild;
        m(C, s);
        m(p, f(y, {
          get when() {
            return r() === "notConnected";
          },
          get children() {
            return vt();
          }
        }), null);
        return p;
      }
    }), f(y, {
      get when() {
        return r() === "data";
      },
      get children() {
        return f(E, {
          get each() {
            return e();
          },
          children: p => f(ht, {
            data: p
          })
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setData(p, C) {
        b(() => {
          t(p);
          n("data");
          if (C !== undefined) {
            d(C);
          }
        });
        c = null;
      },
      appendData(p) {
        if (!!p && p.length !== 0) {
          t(C => [...C, ...p]);
          if (r() !== "data") {
            n("data");
          }
        }
      },
      insertNewItems(p) {
        if (!p || p.length === 0) {
          return;
        }
        const C = p.map(I => ({
          ...I,
          _isNew: true,
          _isSlideIn: true
        }));
        t(I => [...C, ...I]);
        if (r() !== "data") {
          n("data");
        }
        setTimeout(() => {
          t(I => I.map(L => {
            if (L._isNew || L._isSlideIn) {
              const {
                _isNew: $,
                _isSlideIn: S,
                ...P
              } = L;
              return P;
            }
            return L;
          }));
        }, 3000);
      },
      removeItems(p) {
        if (!p || p.length === 0) {
          return;
        }
        const C = new Set(p.map(String));
        t(I => I.map(L => C.has(String(L.embyId)) ? {
          ...L,
          _isFadeOut: true
        } : L));
        setTimeout(() => {
          t(I => I.filter(L => !C.has(String(L.embyId))));
        }, 400);
      },
      setHtmlSnapshot(p) {
        a.innerHTML = p != null ? String(p) : "";
        c = null;
      },
      appendHtmlSnapshot(p) {
        if (p != null && p !== "") {
          a.insertAdjacentHTML("beforeend", String(p));
        }
      },
      prependHtmlSnapshot(p) {
        if (p != null && p !== "") {
          a.insertAdjacentHTML("afterbegin", String(p));
        }
      },
      setSkeleton(p = 12) {
        b(() => {
          u(p);
          n("skeleton");
        });
      },
      setEmpty(p = "该分类暂无内容") {
        b(() => {
          i(p);
          n("empty");
        });
      },
      setError(p = "加载失败，请检查连接") {
        b(() => {
          i(p);
          n("error");
        });
      },
      setNotConnected(p = "请先连接媒体服务器") {
        b(() => {
          i(p);
          n("notConnected");
        });
      },
      hasCards() {
        return r() === "data" && e().length > 0;
      },
      serializeHtmlForCache() {
        return a.innerHTML;
      },
      clear() {
        c = a.innerHTML;
        b(() => {
          t([]);
          n("idle");
        });
      },
      restore() {
        if (c != null && r() === "idle") {
          a.innerHTML = c;
          c = null;
        }
      },
      setPortraitMode(p) {},
      getElement() {
        return a;
      },
      dispose() {
        try {
          w();
        } catch {}
      }
    };
  }
  var bt = g("<img>");
  var Lt = g("<div class=pw-continue-card-lg><div class=pw-continue-inner><div class=pw-continue-poster></div><div class=pw-continue-info-lg><div class=pw-continue-title-lg></div><div class=pw-continue-meta-lg></div><div class=pw-continue-progress-lg><div class=pw-continue-progress-bar></div></div><div class=pw-continue-time>剩余 ");
  var Ct = g("<div class=pw-continue-poster-fallback>🎬");
  const At = a => {
    const e = a.data;
    return (() => {
      var t = Lt();
      var r = t.firstChild;
      var n = r.firstChild;
      var s = n.nextSibling;
      var i = s.firstChild;
      var l = i.nextSibling;
      var u = l.nextSibling;
      var o = u.firstChild;
      var d = u.nextSibling;
      d.firstChild;
      m(n, f(y, {
        get when() {
          return e.poster;
        },
        get fallback() {
          return Ct();
        },
        get children() {
          var c = bt();
          c.addEventListener("error", w => {
            const v = w.target;
            v.style.display = "none";
          });
          A(w => {
            var v = e.poster;
            var p = e.displayTitle;
            if (v !== w.e) {
              h(c, "src", w.e = v);
            }
            if (p !== w.t) {
              h(c, "alt", w.t = p);
            }
            return w;
          }, {
            e: undefined,
            t: undefined
          });
          return c;
        }
      }));
      m(i, () => e.displayTitle);
      m(l, () => e.detectedAsEpisode ? "剧集" : "电影", null);
      m(l, () => e.episodeText, null);
      m(l, (() => {
        var c = B(() => !!e.parsedYear);
        return () => c() ? " · " + e.parsedYear : "";
      })(), null);
      m(d, () => e.remainingText, null);
      A(c => {
        var w = `pwMyContentCard${e.index}`;
        var v = e.videoUrl ?? "";
        var p = e.videoSource ?? "";
        var C = String(e.currentTime ?? 0);
        var I = e.displayTitle;
        var L = e.canResume ? "true" : "false";
        var $ = `pwMyContentPoster${e.index}`;
        var S = `width: ${e.progress}%`;
        if (w !== c.e) {
          h(t, "id", c.e = w);
        }
        if (v !== c.t) {
          h(t, "data-video-url", c.t = v);
        }
        if (p !== c.a) {
          h(t, "data-video-source", c.a = p);
        }
        if (C !== c.o) {
          h(t, "data-current-time", c.o = C);
        }
        if (I !== c.i) {
          h(t, "data-title", c.i = I);
        }
        if (L !== c.n) {
          h(t, "data-can-resume", c.n = L);
        }
        if ($ !== c.s) {
          h(n, "id", c.s = $);
        }
        c.h = De(o, S, c.h);
        return c;
      }, {
        e: undefined,
        t: undefined,
        a: undefined,
        o: undefined,
        i: undefined,
        n: undefined,
        s: undefined,
        h: undefined
      });
      return t;
    })();
  };
  var It = g("<div class=pw-my-empty><div class=pw-my-empty-text>暂无观看记录</div><div class=pw-my-empty-hint>播放视频后将在此显示");
  function $t(a) {
    const [e, t] = _([]);
    const [r, n] = _("idle");
    const s = T(() => [f(y, {
      get when() {
        return r() === "empty";
      },
      get children() {
        return It();
      }
    }), f(y, {
      get when() {
        return r() === "data";
      },
      get children() {
        return f(E, {
          get each() {
            return e();
          },
          children: l => f(At, {
            data: l
          })
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setItems(l) {
        b(() => {
          t(l || []);
          n("data");
        });
      },
      setEmpty() {
        b(() => {
          t([]);
          n("empty");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var Tt = g("<img class=pw-lazy>");
  var Pt = g("<div class=pw-mini-card><div class=pw-mini-card-inner><div class=pw-mini-poster><div class=pw-mini-badge><span class=pw-mini-badge-star>★</span></div></div></div><div class=pw-mini-info><div class=pw-mini-title></div><div class=pw-mini-meta>");
  var Et = g("<div class=pw-mini-poster-fallback>🎬");
  const Rt = a => {
    const e = a.data;
    return (() => {
      var t = Pt();
      var r = t.firstChild;
      var n = r.firstChild;
      var s = n.firstChild;
      s.firstChild;
      var i = r.nextSibling;
      var l = i.firstChild;
      var u = l.nextSibling;
      m(n, f(y, {
        get when() {
          return e.poster;
        },
        get fallback() {
          return Et();
        },
        get children() {
          var o = Tt();
          o.addEventListener("error", d => {
            const c = d.target;
            c.style.display = "none";
          });
          A(d => {
            var c = e.poster;
            var w = e.title;
            if (c !== d.e) {
              h(o, "data-src", d.e = c);
            }
            if (w !== d.t) {
              h(o, "alt", d.t = w);
            }
            return d;
          }, {
            e: undefined,
            t: undefined
          });
          return o;
        }
      }), s);
      m(s, () => String(e.rating ?? "--"), null);
      m(l, () => e.title);
      m(u, () => String(e.year ?? ""));
      A(o => {
        var d = String(e.tmdbId ?? "");
        var c = e.mediaType ?? "movie";
        var w = e.title ?? "";
        var v = e.poster ?? "";
        var p = e.cloudPath ?? "";
        if (d !== o.e) {
          h(t, "data-tmdb-id", o.e = d);
        }
        if (c !== o.t) {
          h(t, "data-media-type", o.t = c);
        }
        if (w !== o.a) {
          h(t, "data-title", o.a = w);
        }
        if (v !== o.o) {
          h(t, "data-poster", o.o = v);
        }
        if (p !== o.i) {
          h(t, "data-cloud-path", o.i = p);
        }
        return o;
      }, {
        e: undefined,
        t: undefined,
        a: undefined,
        o: undefined,
        i: undefined
      });
      return t;
    })();
  };
  var Dt = g("<div class=pw-my-empty-inline style=width:100%;text-align:center><span>暂无收藏</span><span class=pw-my-empty-hint-inline>在影片详情页点击❤️添加收藏");
  function kt(a) {
    const [e, t] = _([]);
    const [r, n] = _("idle");
    const s = T(() => [f(y, {
      get when() {
        return r() === "empty";
      },
      get children() {
        return Dt();
      }
    }), f(y, {
      get when() {
        return r() === "data";
      },
      get children() {
        return f(E, {
          get each() {
            return e();
          },
          children: l => f(Rt, {
            data: l
          })
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setItems(l) {
        b(() => {
          t(l || []);
          n("data");
        });
      },
      setEmpty() {
        b(() => {
          t([]);
          n("empty");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var xt = g("<img class=pw-lazy>");
  var Ot = g("<div class=pw-mini-card><div class=pw-mini-card-inner><div class=pw-history-delete title=删除>✕</div><div class=pw-mini-poster><div class=pw-mini-badge><span class=pw-mini-badge-star>★</span>%</div></div></div><div class=pw-mini-info><div class=pw-mini-title></div><div class=pw-mini-meta>");
  var Gt = g("<div class=pw-mini-poster-fallback>🎬");
  const Mt = a => {
    const e = a.data;
    return (() => {
      var t = Ot();
      var r = t.firstChild;
      var n = r.firstChild;
      var s = n.nextSibling;
      var i = s.firstChild;
      var l = i.firstChild;
      var u = l.nextSibling;
      var o = r.nextSibling;
      var d = o.firstChild;
      var c = d.nextSibling;
      m(s, f(y, {
        get when() {
          return e.poster;
        },
        get fallback() {
          return Gt();
        },
        get children() {
          var w = xt();
          w.addEventListener("error", v => {
            const p = v.target;
            p.style.display = "none";
          });
          A(v => {
            var p = e.poster;
            var C = e.displayTitle;
            if (p !== v.e) {
              h(w, "data-src", v.e = p);
            }
            if (C !== v.t) {
              h(w, "alt", v.t = C);
            }
            return v;
          }, {
            e: undefined,
            t: undefined
          });
          return w;
        }
      }), i);
      m(i, () => String(e.progress ?? 0), u);
      m(d, () => e.displayTitle);
      m(c, () => e.mediaType === "tv" ? "剧集" : "电影", null);
      m(c, (() => {
        var w = B(() => !!e.parsedYear);
        return () => w() ? " · " + e.parsedYear : "";
      })(), null);
      m(c, (() => {
        var w = B(() => !!e.parsedSeason);
        return () => w() ? " · S" + e.parsedSeason + "E" + e.parsedEpisode : "";
      })(), null);
      A(w => {
        var v = `pwHistoryCard${e.index}`;
        var p = String(e.tmdbId ?? "");
        var C = e.mediaType ?? "movie";
        var I = e.displayTitle ?? "";
        var L = String(e.index);
        var $ = `pwHistoryPoster${e.index}`;
        if (v !== w.e) {
          h(t, "id", w.e = v);
        }
        if (p !== w.t) {
          h(t, "data-tmdb-id", w.t = p);
        }
        if (C !== w.a) {
          h(t, "data-media-type", w.a = C);
        }
        if (I !== w.o) {
          h(t, "data-title", w.o = I);
        }
        if (L !== w.i) {
          h(n, "data-index", w.i = L);
        }
        if ($ !== w.n) {
          h(s, "id", w.n = $);
        }
        return w;
      }, {
        e: undefined,
        t: undefined,
        a: undefined,
        o: undefined,
        i: undefined,
        n: undefined
      });
      return t;
    })();
  };
  var Bt = g("<div class=pw-my-empty-inline style=width:100%;text-align:center><span>暂无观看历史");
  function Ht(a) {
    const [e, t] = _([]);
    const [r, n] = _("idle");
    const s = T(() => [f(y, {
      get when() {
        return r() === "empty";
      },
      get children() {
        return Bt();
      }
    }), f(y, {
      get when() {
        return r() === "data";
      },
      get children() {
        return f(E, {
          get each() {
            return e();
          },
          children: l => f(Mt, {
            data: l
          })
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setItems(l) {
        b(() => {
          t(l || []);
          n("data");
        });
      },
      setEmpty() {
        b(() => {
          t([]);
          n("empty");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var Wt = g("<div class=pw-continue-card-lg><div class=pw-continue-inner><div class=pw-continue-poster><div class=pw-continue-poster-fallback>🎬</div></div><div class=pw-continue-info-lg><div class=pw-continue-title-lg></div><div class=pw-continue-meta-lg>本地文件");
  const Ft = a => {
    const e = a.data;
    return (() => {
      var t = Wt();
      var r = t.firstChild;
      var n = r.firstChild;
      var s = n.nextSibling;
      var i = s.firstChild;
      var l = i.nextSibling;
      l.firstChild;
      t.$$click = () => {
        const u = window.pwPlayPlaylistItem;
        if (typeof u == "function") {
          u(e.playlistIndex);
        }
      };
      m(i, () => e.displayTitle);
      m(l, (() => {
        var u = B(() => !!e.parsedYear);
        return () => u() ? " · " + e.parsedYear : "";
      })(), null);
      m(l, (() => {
        var u = B(() => !!e.parsedSeason);
        return () => u() ? " · S" + e.parsedSeason + "E" + e.parsedEpisode : "";
      })(), null);
      A(() => h(t, "data-playlist-index", String(e.playlistIndex)));
      return t;
    })();
  };
  ae(["click"]);
  var Nt = g("<div class=pw-my-empty><div class=pw-my-empty-icon>⬇️</div><div class=pw-my-empty-text>暂无已下载内容</div><div class=pw-my-empty-hint>播放列表中的文件将显示在此");
  function Xt(a) {
    const [e, t] = _([]);
    const [r, n] = _("idle");
    const s = T(() => [f(y, {
      get when() {
        return r() === "empty";
      },
      get children() {
        return Nt();
      }
    }), f(y, {
      get when() {
        return r() === "data";
      },
      get children() {
        return f(E, {
          get each() {
            return e();
          },
          children: l => f(Ft, {
            data: l
          })
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setItems(l) {
        b(() => {
          t(l || []);
          n("data");
        });
      },
      setEmpty() {
        b(() => {
          t([]);
          n("empty");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var oe = g("<span>");
  var we = g("<span>·");
  var Qt = g("<span>⭐ ");
  function Ut(a) {
    const [e, t] = _({
      year: "",
      runtime: "",
      genres: "",
      rating: ""
    });
    const [r, n] = _("");
    const [s, i] = _("idle");
    const l = T(() => [f(y, {
      get when() {
        return s() === "main";
      },
      get children() {
        return [(() => {
          var o = oe();
          m(o, () => e().year);
          return o;
        })(), we(), (() => {
          var o = oe();
          m(o, () => e().runtime);
          return o;
        })(), we(), (() => {
          var o = oe();
          m(o, () => e().genres);
          return o;
        })(), we(), (() => {
          var o = Qt();
          o.firstChild;
          m(o, () => e().rating, null);
          return o;
        })()];
      }
    }), f(y, {
      get when() {
        return s() === "fallback";
      },
      get children() {
        var o = oe();
        m(o, r);
        return o;
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setMain(o) {
        b(() => {
          t(o);
          i("main");
        });
      },
      setFallback(o) {
        b(() => {
          n(o || "");
          i("fallback");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          l();
        } catch {}
      }
    };
  }
  var zt = g("<div>");
  function jt(a) {
    const [e, t] = _(0);
    const [r, n] = _(0);
    const s = T(() => f(Ee, {
      get each() {
        return Array.from({
          length: e()
        });
      },
      children: (l, u) => (() => {
        var o = zt();
        A(d => {
          var c = "lib-carousel-dot " + (u === r() ? "active" : "");
          var w = String(u);
          if (c !== d.e) {
            x(o, d.e = c);
          }
          if (w !== d.t) {
            h(o, "data-index", d.t = w);
          }
          return d;
        }, {
          e: undefined,
          t: undefined
        });
        return o;
      })()
    }), a);
    return {
      get mounted() {
        return true;
      },
      setDots(l, u) {
        b(() => {
          t(Math.max(0, l || 0));
          n(Math.max(0, u || 0));
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var Vt = g("<img class=pw-lazy>");
  var qt = g("<div class=\"pw-poster-card-page pw-show-card\"data-media-type=tv><div class=pw-poster-inner><div class=pw-poster-artwork-page><div class=pw-poster-badge><span class=pw-badge-star>★</span><span class=pw-badge-value></span></div><div class=pw-poster-tags><span></span></div><div class=pw-poster-overlay-page><div class=pw-overlay-title></div><div class=pw-overlay-meta> · </div><div class=pw-overlay-desc></div><div class=pw-overlay-actions><div class=pw-action-play>▶ 播放</div><div class=pw-action-btn>+</div><div class=pw-action-btn>ℹ</div></div></div></div><div class=pw-poster-info><div class=pw-poster-title></div><div class=pw-poster-meta> · ");
  var Yt = g("<div class=pw-no-poster-page>📺");
  const Kt = a => {
    const e = a.data;
    return (() => {
      var t = qt();
      var r = t.firstChild;
      var n = r.firstChild;
      var s = n.firstChild;
      var i = s.firstChild;
      var l = i.nextSibling;
      var u = s.nextSibling;
      var o = u.firstChild;
      var d = u.nextSibling;
      var c = d.firstChild;
      var w = c.nextSibling;
      var v = w.firstChild;
      var p = w.nextSibling;
      var C = n.nextSibling;
      var I = C.firstChild;
      var L = I.nextSibling;
      var $ = L.firstChild;
      m(n, f(y, {
        get when() {
          return e.poster;
        },
        get fallback() {
          return Yt();
        },
        get children() {
          var S = Vt();
          S.addEventListener("error", P => {
            const R = P.target;
            R.style.display = "none";
          });
          A(P => {
            var R = e.poster;
            var M = e.title;
            if (R !== P.e) {
              h(S, "data-src", P.e = R);
            }
            if (M !== P.t) {
              h(S, "alt", P.t = M);
            }
            return P;
          }, {
            e: undefined,
            t: undefined
          });
          return S;
        }
      }), s);
      m(l, () => e.rating);
      m(o, () => e.isOngoing ? "连载中" : "已完结");
      m(c, () => e.title);
      m(w, () => e.year, v);
      m(w, () => e.genre, null);
      m(p, () => e.desc);
      m(I, () => e.title);
      m(L, () => e.year, $);
      m(L, () => e.genre, null);
      A(S => {
        var P = String(e.tmdbId);
        var R = e.title;
        var M = e.poster;
        var H = "pw-poster-tag " + (e.isOngoing ? "ongoing" : "completed");
        if (P !== S.e) {
          h(t, "data-tmdb-id", S.e = P);
        }
        if (R !== S.t) {
          h(t, "data-title", S.t = R);
        }
        if (M !== S.a) {
          h(t, "data-poster", S.a = M);
        }
        if (H !== S.o) {
          x(o, S.o = H);
        }
        return S;
      }, {
        e: undefined,
        t: undefined,
        a: undefined,
        o: undefined
      });
      return t;
    })();
  };
  var Jt = g("<div class=\"pw-loading pw-loading-pulse\">加载剧集数据...");
  var Zt = g("<div class=pw-loading>暂无剧集数据");
  function er(a) {
    const [e, t] = _([]);
    const [r, n] = _("idle");
    const s = T(() => [f(y, {
      get when() {
        return r() === "loading";
      },
      get children() {
        return Jt();
      }
    }), f(y, {
      get when() {
        return r() === "empty";
      },
      get children() {
        return Zt();
      }
    }), f(y, {
      get when() {
        return r() === "data";
      },
      get children() {
        return f(E, {
          get each() {
            return e();
          },
          children: l => f(Kt, {
            data: l
          })
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setItems(l) {
        b(() => {
          t(l || []);
          n("data");
        });
      },
      setLoading() {
        b(() => {
          t([]);
          n("loading");
        });
      },
      setEmpty() {
        b(() => {
          t([]);
          n("empty");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var tr = g("<div class=pw-detail-rec-card><div class=pw-detail-rec-card-inner><div class=pw-detail-gloss-layer></div><img class=pw-detail-rec-img loading=lazy decoding=async><div class=pw-detail-rec-overlay><span class=pw-detail-rec-title>", true, false, false);
  const rr = "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 280 157%22><rect fill=%22%23222%22 width=%22280%22 height=%22157%22/><text x=%22140%22 y=%2285%22 text-anchor=%22middle%22 fill=%22%23444%22 font-size=%2220%22>🎬</text></svg>";
  const nr = a => {
    const e = a.data;
    const t = e.backdrop || e.poster || "";
    const r = !!e.embyId && !!e.sourceServer;
    const n = r ? JSON.stringify({
      url: e.sourceServer.url,
      accessToken: e.sourceServer.accessToken,
      name: e.sourceServer.name || "",
      id: e.sourceServer.id || "",
      type: e.sourceServer.type || "emby"
    }) : "";
    return (() => {
      var s = tr();
      var i = s.firstChild;
      var l = i.firstChild;
      var u = l.nextSibling;
      var o = u.nextSibling;
      var d = o.firstChild;
      h(s, "data-source-server", r ? n : undefined);
      u.addEventListener("error", c => {
        const w = c.target;
        w.src = rr;
      });
      h(u, "src", t);
      m(d, () => e.title);
      A(c => {
        var w = String(e.id);
        var v = e.mediaType ?? "movie";
        var p = e.title ?? "";
        var C = e.year ?? "";
        var I = r ? String(e.embyId) : undefined;
        var L = e.title;
        if (w !== c.e) {
          h(s, "data-id", c.e = w);
        }
        if (v !== c.t) {
          h(s, "data-type", c.t = v);
        }
        if (p !== c.a) {
          h(s, "data-title", c.a = p);
        }
        if (C !== c.o) {
          h(s, "data-year", c.o = C);
        }
        if (I !== c.i) {
          h(s, "data-emby-id", c.i = I);
        }
        if (L !== c.n) {
          h(u, "alt", c.n = L);
        }
        return c;
      }, {
        e: undefined,
        t: undefined,
        a: undefined,
        o: undefined,
        i: undefined,
        n: undefined
      });
      return s;
    })();
  };
  var sr = g("<div class=pw-detail-section-header><i class=\"fas fa-fire\"></i> <!>片单");
  var ar = g("<div class=pw-detail-rail-container><div class=\"pw-detail-rail-arrow left\"><i class=\"fas fa-chevron-left\"></i></div><div class=pw-detail-horizontal-rail></div><div class=\"pw-detail-rail-arrow right\"><i class=\"fas fa-chevron-right\">");
  function lr(a) {
    const [e, t] = _({
      genreLabel: "",
      items: [],
      railId: "pwDetailHotRail"
    });
    const [r, n] = _(false);
    const s = T(() => B(() => B(() => !!r())() && [(() => {
      var l = sr();
      var u = l.firstChild;
      var o = u.nextSibling;
      var d = o.nextSibling;
      d.nextSibling;
      m(l, () => e().genreLabel, d);
      return l;
    })(), (() => {
      var l = ar();
      var u = l.firstChild;
      var o = u.nextSibling;
      var d = o.nextSibling;
      m(o, f(E, {
        get each() {
          return e().items;
        },
        children: c => f(nr, {
          data: c
        })
      }));
      A(c => {
        var w = e().railId;
        var v = e().railId;
        var p = e().railId;
        if (w !== c.e) {
          h(u, "data-rail", c.e = w);
        }
        if (v !== c.t) {
          h(o, "id", c.t = v);
        }
        if (p !== c.a) {
          h(d, "data-rail", c.a = p);
        }
        return c;
      }, {
        e: undefined,
        t: undefined,
        a: undefined
      });
      return l;
    })()]), a);
    return {
      get mounted() {
        return true;
      },
      setHot(l) {
        b(() => {
          t(l);
          n(true);
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var ir = g("<span class=genre-count>");
  var or = g("<div>");
  const cr = a => {
    const e = a.data;
    return (() => {
      var t = or();
      m(t, () => e.name, null);
      m(t, f(y, {
        get when() {
          return e.count !== undefined;
        },
        get children() {
          var r = ir();
          m(r, () => String(e.count));
          return r;
        }
      }), null);
      A(r => {
        var n = "lib-genre-tag" + (e.active ? " active" : "");
        var s = e.name;
        if (n !== r.e) {
          x(t, r.e = n);
        }
        if (s !== r.t) {
          h(t, "data-genre", r.t = s);
        }
        return r;
      }, {
        e: undefined,
        t: undefined
      });
      return t;
    })();
  };
  var ur = g("<div class=lib-genres-loading>正在加载类型...");
  var dr = g("<div class=lib-genres-empty>暂无类型数据");
  function fr(a) {
    const [e, t] = _([]);
    const [r, n] = _("idle");
    const s = T(() => [f(y, {
      get when() {
        return r() === "loading";
      },
      get children() {
        return ur();
      }
    }), f(y, {
      get when() {
        return r() === "empty";
      },
      get children() {
        return dr();
      }
    }), f(y, {
      get when() {
        return r() === "data";
      },
      get children() {
        return f(E, {
          get each() {
            return e();
          },
          children: l => f(cr, {
            data: l
          })
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setItems(l) {
        b(() => {
          t(l || []);
          n("data");
        });
      },
      setLoading() {
        b(() => {
          t([]);
          n("loading");
        });
      },
      setEmpty() {
        b(() => {
          t([]);
          n("empty");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var gr = g("<img class=pw-version-server-icon alt>");
  var mr = g("<button type=button role=option><span class=pw-version-server-name>");
  var pr = g("<span class=pw-pill-icon aria-hidden=true>");
  const wr = a => {
    const e = a.data;
    return (() => {
      var t = mr();
      var r = t.firstChild;
      m(t, f(y, {
        get when() {
          return e.customIconUrl;
        },
        get fallback() {
          return f(y, {
            get when() {
              return e.svgString;
            },
            get children() {
              var n = pr();
              A(() => n.innerHTML = e.svgString || "");
              return n;
            }
          });
        },
        get children() {
          var n = gr();
          A(() => h(n, "src", e.customIconUrl));
          return n;
        }
      }), r);
      m(r, () => e.label);
      A(n => {
        var s = e.active;
        var i = "pw-server-pill " + (e.active ? "active" : "");
        var l = String(e.index);
        if (s !== n.e) {
          h(t, "aria-selected", n.e = s);
        }
        if (i !== n.t) {
          x(t, n.t = i);
        }
        if (l !== n.a) {
          h(t, "data-server-index", n.a = l);
        }
        return n;
      }, {
        e: undefined,
        t: undefined,
        a: undefined
      });
      return t;
    })();
  };
  function hr(a) {
    const [e, t] = _([]);
    const r = T(() => f(E, {
      get each() {
        return e();
      },
      children: s => f(wr, {
        data: s
      })
    }), a);
    return {
      get mounted() {
        return true;
      },
      setItems(s) {
        b(() => {
          t(s || []);
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var vr = g("<i class=\"fa-solid fa-circle-info\"style=margin-right:8px>");
  var yr = g("<span>");
  function _r(a) {
    const [e, t] = _("");
    const r = T(() => [vr(), (() => {
      var s = yr();
      m(s, e);
      return s;
    })()], a);
    return {
      get mounted() {
        return true;
      },
      setSubtitle(s) {
        t(s || "");
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var Sr = g("<div class=update-item><div class=update-dot></div><div class=update-text>");
  function br(a) {
    const [e, t] = _([]);
    const r = T(() => f(E, {
      get each() {
        return e();
      },
      children: s => (() => {
        var i = Sr();
        var l = i.firstChild;
        var u = l.nextSibling;
        m(u, s);
        return i;
      })()
    }), a);
    return {
      get mounted() {
        return true;
      },
      setLines(s) {
        b(() => {
          t(s || []);
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var Lr = g("<span class=cb-bc-icon style=margin-right:4px;flex-shrink:0>📁");
  var Cr = g("<span>");
  var Ar = g("<span class=cb-bc-sep>›");
  function Ir(a) {
    const [e, t] = _([]);
    const r = T(() => [Lr(), f(E, {
      get each() {
        return e();
      },
      children: (s, i) => [(() => {
        var l = Cr();
        m(l, () => s.label);
        A(u => {
          var o = "cb-bc-chip" + (s.isCurrent ? " cb-bc-current" : "");
          var d = String(s.idx);
          var c = s.title;
          if (o !== u.e) {
            x(l, u.e = o);
          }
          if (d !== u.t) {
            h(l, "data-bc-idx", u.t = d);
          }
          if (c !== u.a) {
            h(l, "title", u.a = c);
          }
          return u;
        }, {
          e: undefined,
          t: undefined,
          a: undefined
        });
        return l;
      })(), f(y, {
        get when() {
          return i() < e().length - 1;
        },
        get children() {
          return Ar();
        }
      })]
    })], a);
    return {
      get mounted() {
        return true;
      },
      setChips(s) {
        b(() => {
          t(s || []);
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var Ge = g("<span>");
  function $r(a) {
    const [e, t] = _([]);
    const [r, n] = _(false);
    const s = T(() => f(y, {
      get when() {
        return r();
      },
      get children() {
        return f(E, {
          get each() {
            return e();
          },
          children: l => f(y, {
            get when() {
              return l.html;
            },
            get fallback() {
              return (() => {
                var u = Ge();
                m(u, () => l.label);
                A(o => {
                  var d = "cb-hero-badge " + l.type;
                  var c = l.title || undefined;
                  if (d !== o.e) {
                    x(u, o.e = d);
                  }
                  if (c !== o.t) {
                    h(u, "title", o.t = c);
                  }
                  return o;
                }, {
                  e: undefined,
                  t: undefined
                });
                return u;
              })();
            },
            get children() {
              var u = Ge();
              A(o => {
                var d = "cb-hero-badge " + l.type;
                var c = l.title || undefined;
                var w = l.html;
                if (d !== o.e) {
                  x(u, o.e = d);
                }
                if (c !== o.t) {
                  h(u, "title", o.t = c);
                }
                if (w !== o.a) {
                  u.innerHTML = o.a = w;
                }
                return o;
              }, {
                e: undefined,
                t: undefined,
                a: undefined
              });
              return u;
            }
          })
        });
      }
    }), a);
    return {
      get mounted() {
        return true;
      },
      setBadges(l) {
        b(() => {
          t(l || []);
          n(true);
        });
      },
      clear() {
        b(() => {
          t([]);
          n(false);
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var Tr = g("<svg viewBox=\"0 0 24 24\"><path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z\">");
  var Pr = g("<svg viewBox=\"0 0 24 24\"><path d=\"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z\">");
  function Er(a) {
    const [e, t] = _("idle");
    const r = T(() => [f(y, {
      get when() {
        return e() === "success";
      },
      get children() {
        return Tr();
      }
    }), f(y, {
      get when() {
        return e() === "error";
      },
      get children() {
        return Pr();
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setSuccess() {
        t("success");
      },
      setError() {
        t("error");
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var Rr = g("<div class=ai-welcome><div class=ai-welcome-icon>🎬</div><div class=ai-welcome-text>你好！我是小影～<br>想看点什么？聊聊电影？随时找我~");
  function Dr(a) {
    const [e, t] = _(false);
    const r = T(() => f(y, {
      get when() {
        return e();
      },
      get children() {
        return Rr();
      }
    }), a);
    return {
      get mounted() {
        return true;
      },
      showWelcome() {
        t(true);
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var kr = g("<div style=display:contents>");
  function xr(a) {
    const [e, t] = _("");
    const r = T(() => (() => {
      var s = kr();
      A(() => s.innerHTML = e());
      return s;
    })(), a);
    return {
      get mounted() {
        return true;
      },
      setHtml(s) {
        t(s || "");
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var Or = g("<div style=display:contents>");
  function Gr(a) {
    const [e, t] = _("");
    const r = T(() => (() => {
      var s = Or();
      A(() => s.innerHTML = e());
      return s;
    })(), a);
    return {
      get mounted() {
        return true;
      },
      setIcon(s) {
        t(s || "");
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var Mr = g("<div>");
  function Br(a) {
    const [e, t] = _(0);
    const [r, n] = _(0);
    const [s, i] = _(false);
    const l = T(() => f(y, {
      get when() {
        return s();
      },
      get children() {
        return f(Ee, {
          get each() {
            return Array.from({
              length: e()
            });
          },
          children: (o, d) => (() => {
            var c = Mr();
            A(w => {
              var v = "pw-dot " + (d === r() ? "active" : "");
              var p = String(d);
              if (v !== w.e) {
                x(c, w.e = v);
              }
              if (p !== w.t) {
                h(c, "data-index", w.t = p);
              }
              return w;
            }, {
              e: undefined,
              t: undefined
            });
            return c;
          })()
        });
      }
    }), a);
    return {
      get mounted() {
        return true;
      },
      setDots(o, d) {
        b(() => {
          t(Math.max(0, o || 0));
          n(Math.max(0, d || 0));
          i(true);
        });
      },
      clear() {
        b(() => {
          t(0);
          n(0);
          i(false);
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          l();
        } catch {}
      }
    };
  }
  var Hr = g("<span class=\"pw-badge gold\">⭐ ");
  var Wr = g("<span class=pw-badge>4K HDR");
  var Fr = g("<span class=pw-badge>杜比视界");
  var Nr = g("<span class=pw-spotlight-local-badge id=pwSpotlightLocalBadge>✓ CD2可用");
  var Xr = g("<span class=pw-badge>离线");
  function Qr(a) {
    const [e, t] = _({
      rating: undefined,
      hasCD2: false
    });
    const [r, n] = _("idle");
    const s = T(() => [f(y, {
      get when() {
        return r() === "main";
      },
      get children() {
        return [(() => {
          var l = Hr();
          l.firstChild;
          m(l, (() => {
            var u = B(() => e().rating != null);
            return () => u() ? e().rating.toFixed(1) : "-";
          })(), null);
          return l;
        })(), Wr(), Fr(), f(y, {
          get when() {
            return B(() => !!e().hasCD2)() && e().cd2Url;
          },
          get children() {
            var l = Nr();
            l.$$click = () => {
              const u = window.pwPlayCD2Resource;
              if (typeof u == "function") {
                u(e().cd2Url, e().title || "");
              }
            };
            A(() => h(l, "data-cd2-url", e().cd2Url));
            return l;
          }
        })];
      }
    }), f(y, {
      get when() {
        return r() === "offline";
      },
      get children() {
        return Xr();
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setMain(l) {
        b(() => {
          t(l);
          n("main");
        });
      },
      setOffline() {
        b(() => {
          t({
            rating: undefined,
            hasCD2: false
          });
          n("offline");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  ae(["click"]);
  var he = g("<span>");
  var Me = g("<span class=pw-meta-dot>");
  var Ur = g("<span>-");
  function zr(a) {
    if (!Array.isArray(a) || a.length === 0) {
      return "-";
    } else {
      return a.slice(0, 2).join(" / ") || "-";
    }
  }
  function jr(a) {
    if (typeof a != "number" || !(a > 0)) {
      return "-";
    } else {
      return Math.floor(a / 60) + "小时" + a % 60 + "分钟";
    }
  }
  function Vr(a) {
    const [e, t] = _({});
    const [r, n] = _("idle");
    const s = T(() => [f(y, {
      get when() {
        return r() === "main";
      },
      get children() {
        return [(() => {
          var l = he();
          m(l, (() => {
            var u = B(() => !!e().year);
            return () => u() ? String(e().year) : "-";
          })());
          return l;
        })(), Me(), (() => {
          var l = he();
          m(l, () => zr(e().genres));
          return l;
        })(), Me(), (() => {
          var l = he();
          m(l, () => jr(e().runtime));
          return l;
        })()];
      }
    }), f(y, {
      get when() {
        return r() === "fallback";
      },
      get children() {
        return Ur();
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setMain(l) {
        b(() => {
          t(l || {});
          n("main");
        });
      },
      setFallback() {
        b(() => {
          t({});
          n("fallback");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var qr = g("<img alt>");
  var Yr = g("<div style=display:contents>");
  function Kr(a) {
    const [e, t] = _("cleared");
    const [r, n] = _("");
    const [s, i] = _("");
    const l = T(() => [f(y, {
      get when() {
        return e() === "customIcon";
      },
      get children() {
        var o = qr();
        A(() => h(o, "src", r()));
        return o;
      }
    }), f(y, {
      get when() {
        return e() === "svg";
      },
      get children() {
        var o = Yr();
        A(() => o.innerHTML = s());
        return o;
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setCustomIcon(o) {
        b(() => {
          n(o || "");
          t("customIcon");
        });
      },
      setSvg(o) {
        b(() => {
          i(o || "");
          t("svg");
        });
      },
      clear() {
        b(() => {
          n("");
          i("");
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          l();
        } catch {}
      }
    };
  }
  var Jr = g("<span class=lib-dropdown-history-tag><span class=lib-dropdown-history-tag-text></span><span class=lib-dropdown-history-tag-close title=删除>×");
  function Zr(a) {
    const [e, t] = _([]);
    const r = T(() => f(E, {
      get each() {
        return e();
      },
      children: s => (() => {
        var i = Jr();
        var l = i.firstChild;
        var u = l.nextSibling;
        m(l, () => s.keyword);
        A(o => {
          var d = s.keyword;
          var c = s.keyword;
          if (d !== o.e) {
            h(i, "data-keyword", o.e = d);
          }
          if (c !== o.t) {
            h(u, "data-keyword", o.t = c);
          }
          return o;
        }, {
          e: undefined,
          t: undefined
        });
        return i;
      })()
    }), a);
    return {
      get mounted() {
        return true;
      },
      setTags(s) {
        b(() => {
          t(s || []);
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var en = g("<button>");
  function tn(a) {
    const [e, t] = _([]);
    const r = T(() => f(E, {
      get each() {
        return e();
      },
      children: (s, i) => (() => {
        var l = en();
        m(l, () => s.name);
        A(u => {
          var o = "lib-dropdown-tab-btn" + (s.active ? " active" : "");
          var d = String(i());
          if (o !== u.e) {
            x(l, u.e = o);
          }
          if (d !== u.t) {
            h(l, "data-tab-idx", u.t = d);
          }
          return u;
        }, {
          e: undefined,
          t: undefined
        });
        return l;
      })()
    }), a);
    return {
      get mounted() {
        return true;
      },
      setTabs(s) {
        b(() => {
          t(s || []);
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var rn = g("<span class=qm-highlight>");
  var nn = g("<div class=lib-dropdown-quickmatch-item><span class=lib-dropdown-quickmatch-text></span><span class=lib-dropdown-quickmatch-icon><svg viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><circle cx=11 cy=11 r=8></circle><line x1=21 y1=21 x2=16.65 y2=16.65>");
  function sn(a) {
    return a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function an(a, e) {
    if (!e) {
      return [a];
    }
    const t = new RegExp(`(${sn(e)})`, "gi");
    return a.split(t).map((n, s) => s % 2 === 1 ? (() => {
      var i = rn();
      m(i, n);
      return i;
    })() : n);
  }
  function ln(a) {
    const [e, t] = _([]);
    const [r, n] = _("");
    const [s, i] = _(false);
    const l = T(() => f(y, {
      get when() {
        return s();
      },
      get children() {
        return f(E, {
          get each() {
            return e();
          },
          children: o => (() => {
            var d = nn();
            var c = d.firstChild;
            m(c, () => an(o.text, r()));
            A(() => h(d, "data-keyword", o.text));
            return d;
          })()
        });
      }
    }), a);
    return {
      get mounted() {
        return true;
      },
      setItems(o, d) {
        b(() => {
          t(o || []);
          n(d || "");
          i(true);
        });
      },
      clear() {
        b(() => {
          t([]);
          n("");
          i(false);
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          l();
        } catch {}
      }
    };
  }
  var on = g("<img alt loading=lazy>", true, false, false);
  var cn = g("<div class=suggestion-poster-fallback style=display:none>🎬");
  var un = g("<div class=lib-dropdown-suggestion-item><div class=lib-dropdown-suggestion-poster></div><div class=lib-dropdown-suggestion-info><div class=lib-dropdown-suggestion-title-row><span class=lib-dropdown-suggestion-title></span><span class=lib-dropdown-suggestion-type></span></div><div class=lib-dropdown-suggestion-desc></div></div><div class=lib-dropdown-suggestion-arrow><svg viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><polyline points=\"9 18 15 12 9 6\">");
  var dn = g("<div class=suggestion-poster-fallback>🎬");
  const fn = a => {
    const e = a.data;
    return (() => {
      var t = un();
      var r = t.firstChild;
      var n = r.nextSibling;
      var s = n.firstChild;
      var i = s.firstChild;
      var l = i.nextSibling;
      var u = s.nextSibling;
      m(r, f(y, {
        get when() {
          return e.posterUrl;
        },
        get fallback() {
          return dn();
        },
        get children() {
          return [(() => {
            var o = on();
            o.addEventListener("error", d => {
              const c = d.target;
              c.style.display = "none";
              const w = c.nextElementSibling;
              if (w) {
                w.style.display = "flex";
              }
            });
            A(() => h(o, "src", e.posterUrl));
            return o;
          })(), cn()];
        }
      }));
      m(i, () => e.name);
      m(l, () => e.type ?? "电影");
      m(u, () => e.desc ?? "");
      A(o => {
        var d = String(e.id ?? "");
        var c = String(e.tmdbId ?? "");
        var w = e.mediaType ?? "movie";
        var v = e.name ?? "";
        var p = e.serverUrl ?? "";
        var C = e.serverToken ?? "";
        if (d !== o.e) {
          h(t, "data-emby-id", o.e = d);
        }
        if (c !== o.t) {
          h(t, "data-tmdb-id", o.t = c);
        }
        if (w !== o.a) {
          h(t, "data-media-type", o.a = w);
        }
        if (v !== o.o) {
          h(t, "data-title", o.o = v);
        }
        if (p !== o.i) {
          h(t, "data-server-url", o.i = p);
        }
        if (C !== o.n) {
          h(t, "data-server-token", o.n = C);
        }
        return o;
      }, {
        e: undefined,
        t: undefined,
        a: undefined,
        o: undefined,
        i: undefined,
        n: undefined
      });
      return t;
    })();
  };
  var gn = g("<div class=lib-dropdown-searching>");
  function mn(a) {
    const [e, t] = _([]);
    const [r, n] = _("");
    const [s, i] = _("idle");
    const l = T(() => [f(y, {
      get when() {
        return s() === "status";
      },
      get children() {
        var o = gn();
        m(o, r);
        return o;
      }
    }), f(y, {
      get when() {
        return s() === "items";
      },
      get children() {
        return f(E, {
          get each() {
            return e();
          },
          children: o => f(fn, {
            data: o
          })
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setStatus(o) {
        b(() => {
          n(o || "");
          t([]);
          i("status");
        });
      },
      setItems(o) {
        b(() => {
          t(o || []);
          n("");
          i("items");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          l();
        } catch {}
      }
    };
  }
  var pn = g("<div>");
  function wn(a) {
    const [e, t] = _([]);
    const r = T(() => f(E, {
      get each() {
        return e();
      },
      children: s => (() => {
        var i = pn();
        m(i, () => s.label);
        A(l => {
          var u = "lib-genre-item" + (s.selected ? " selected" : "");
          var o = s.genre;
          if (u !== l.e) {
            x(i, l.e = u);
          }
          if (o !== l.t) {
            h(i, "data-genre", l.t = o);
          }
          return l;
        }, {
          e: undefined,
          t: undefined
        });
        return i;
      })()
    }), a);
    return {
      get mounted() {
        return true;
      },
      setItems(s) {
        b(() => {
          t(s || []);
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var hn = g("<div style=display:contents>");
  function vn(a) {
    const [e, t] = _("cleared");
    const [r, n] = _("");
    const s = T(() => f(y, {
      get when() {
        return e() === "svg";
      },
      get children() {
        var l = hn();
        A(() => l.innerHTML = r());
        return l;
      }
    }), a);
    return {
      get mounted() {
        return true;
      },
      setSvg(l) {
        b(() => {
          n(l || "");
          t("svg");
        });
      },
      clear() {
        b(() => {
          n("");
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var yn = g("<div style=display:contents>");
  function _n(a) {
    const [e, t] = _("cleared");
    const [r, n] = _("");
    const s = T(() => f(y, {
      get when() {
        return e() === "svg";
      },
      get children() {
        var l = yn();
        A(() => l.innerHTML = r());
        return l;
      }
    }), a);
    return {
      get mounted() {
        return true;
      },
      setSvg(l) {
        b(() => {
          n(l || "");
          t("svg");
        });
      },
      clear() {
        b(() => {
          n("");
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var Sn = g("<div><span class=cl-account-chip-dot></span><span>");
  function bn(a) {
    const [e, t] = _("cleared");
    const [r, n] = _([]);
    const s = T(() => f(y, {
      get when() {
        return e() === "items";
      },
      get children() {
        return f(E, {
          get each() {
            return r();
          },
          children: l => (() => {
            var u = Sn();
            var o = u.firstChild;
            var d = o.nextSibling;
            m(d, () => l.displayName);
            A(c => {
              var w = "cl-account-chip" + (l.isActive ? " active" : "");
              var v = l.id;
              var p = l.displayName;
              if (w !== c.e) {
                x(u, c.e = w);
              }
              if (v !== c.t) {
                h(u, "data-acc-id", c.t = v);
              }
              if (p !== c.a) {
                h(u, "title", c.a = p);
              }
              return c;
            }, {
              e: undefined,
              t: undefined,
              a: undefined
            });
            return u;
          })()
        });
      }
    }), a);
    return {
      get mounted() {
        return true;
      },
      setItems(l) {
        b(() => {
          n(Array.isArray(l) ? l : []);
          t("items");
        });
      },
      clear() {
        b(() => {
          n([]);
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var Ln = g("<div style=color:rgba(255,255,255,0.4);font-size:13px>暂无音频信息");
  var Cn = g("<div class=pw-detail-audio-track><div class=pw-detail-audio-track-header><span class=pw-detail-audio-track-lang></span><span class=pw-detail-audio-track-codec></span></div><div class=pw-detail-audio-track-info><div class=pw-detail-audio-track-row><span class=pw-detail-audio-track-label>声道布局:</span><span class=pw-detail-audio-track-value></span></div><div class=pw-detail-audio-track-row><span class=pw-detail-audio-track-label>采样率:</span><span class=pw-detail-audio-track-value>");
  function An(a) {
    const [e, t] = _("cleared");
    const [r, n] = _([]);
    const s = T(() => [f(y, {
      get when() {
        return e() === "empty";
      },
      get children() {
        return Ln();
      }
    }), f(y, {
      get when() {
        return e() === "tracks";
      },
      get children() {
        return f(E, {
          get each() {
            return r();
          },
          children: l => (() => {
            var u = Cn();
            var o = u.firstChild;
            var d = o.firstChild;
            var c = d.nextSibling;
            var w = o.nextSibling;
            var v = w.firstChild;
            var p = v.firstChild;
            var C = p.nextSibling;
            var I = v.nextSibling;
            var L = I.firstChild;
            var $ = L.nextSibling;
            m(d, () => l.langDisplay);
            m(c, () => l.codecDisplay);
            m(C, () => l.channelLayout);
            m($, () => l.sampleRateDisplay);
            return u;
          })()
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setTracks(l) {
        b(() => {
          n(Array.isArray(l) ? l : []);
          t("tracks");
        });
      },
      setEmpty() {
        b(() => {
          n([]);
          t("empty");
        });
      },
      clear() {
        b(() => {
          n([]);
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var In = g("<div class=lib-cloud-sync-popover-title>");
  var $n = g("<div class=lib-cloud-sync-popover-stats><span>已找到 </span><span>待识别 </span><span>已更新 </span><span>其他 </span><span>失败 ");
  var Tn = g("<div class=lib-cloud-sync-popover-path>");
  function Pn(a) {
    const [e, t] = _("cleared");
    const [r, n] = _({
      title: "",
      found: 0,
      pending: 0,
      matched: 0,
      noMatch: 0,
      failed: 0,
      pathText: ""
    });
    const s = T(() => f(y, {
      get when() {
        return e() === "progress";
      },
      get children() {
        return [(() => {
          var l = In();
          m(l, () => r().title);
          return l;
        })(), (() => {
          var l = $n();
          var u = l.firstChild;
          u.firstChild;
          var o = u.nextSibling;
          o.firstChild;
          var d = o.nextSibling;
          d.firstChild;
          var c = d.nextSibling;
          c.firstChild;
          var w = c.nextSibling;
          w.firstChild;
          m(u, () => r().found, null);
          m(o, () => r().pending, null);
          m(d, () => r().matched, null);
          m(c, () => r().noMatch, null);
          m(w, () => r().failed, null);
          return l;
        })(), (() => {
          var l = Tn();
          m(l, () => r().pathText);
          return l;
        })()];
      }
    }), a);
    return {
      get mounted() {
        return true;
      },
      setProgress(l) {
        b(() => {
          n({
            title: typeof l?.title == "string" ? l.title : "",
            found: Number(l?.found) || 0,
            pending: Number(l?.pending) || 0,
            matched: Number(l?.matched) || 0,
            noMatch: Number(l?.noMatch) || 0,
            failed: Number(l?.failed) || 0,
            pathText: typeof l?.pathText == "string" ? l.pathText : ""
          });
          t("progress");
        });
      },
      clear() {
        t("cleared");
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var En = g("<div class=pw-rematch-loading>");
  var Rn = g("<div class=pw-rematch-loading style=\"padding:8px 12px;color:#FFB845;font-size:12px;text-align:left\">⚠ 检测到 <!> 个同名版本,请选择正确版本");
  var Dn = g("<div class=pw-rematch-item-overview>");
  var kn = g("<div class=pw-rematch-item><img alt><div class=pw-rematch-item-info><div class=pw-rematch-item-title></div><div class=pw-rematch-item-meta>");
  const xn = "data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\"/>";
  function On(a) {
    const [e, t] = _("cleared");
    const [r, n] = _("");
    const [s, i] = _([]);
    const [l, u] = _(undefined);
    const o = (v, p) => {
      try {
        const C = window.pwSelectRematch;
        if (typeof C == "function") {
          C(v, p);
        }
      } catch {}
    };
    const d = v => {
      const p = v.currentTarget;
      if (p) {
        p.style.opacity = "0.2";
      }
    };
    const c = T(() => [f(y, {
      get when() {
        return e() === "message";
      },
      get children() {
        var v = En();
        m(v, r);
        return v;
      }
    }), f(y, {
      get when() {
        return e() === "list";
      },
      get children() {
        return [f(y, {
          get when() {
            return l() !== undefined;
          },
          get children() {
            var v = Rn();
            var p = v.firstChild;
            var C = p.nextSibling;
            C.nextSibling;
            m(v, l, C);
            return v;
          }
        }), f(E, {
          get each() {
            return s();
          },
          children: v => (() => {
            var p = kn();
            var C = p.firstChild;
            var I = C.nextSibling;
            var L = I.firstChild;
            var $ = L.nextSibling;
            p.$$click = () => o(v.id, v.mediaType);
            C.addEventListener("error", d);
            m(L, () => v.title);
            m($, () => v.meta);
            m(I, f(y, {
              get when() {
                return !!v.overview;
              },
              get children() {
                var S = Dn();
                m(S, () => v.overview);
                return S;
              }
            }), null);
            A(() => h(C, "src", v.posterUrl || xn));
            return p;
          })()
        })];
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setMessage(v) {
        b(() => {
          n(typeof v == "string" ? v : "");
          t("message");
        });
      },
      setList(v, p) {
        b(() => {
          i(Array.isArray(v) ? v : []);
          u(typeof p == "number" ? p : undefined);
          t("list");
        });
      },
      clear() {
        b(() => {
          i([]);
          n("");
          u(undefined);
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          c();
        } catch {}
      }
    };
  }
  ae(["click"]);
  var Gn = g("<span data-home-server=tmdb>TMDB");
  var Mn = g("<span class=\"pw-server-pill pw-server-add-pill\">+");
  var Bn = g("<img alt style=width:14px;height:14px;border-radius:3px;object-fit:contain;flex-shrink:0>");
  var Be = g("<span>");
  function Hn(a) {
    const [e, t] = _({
      mode: "tmdb-only",
      tmdbActive: true,
      servers: [],
      addPillTitle: "登录影视库"
    });
    const r = T(() => [(() => {
      var s = Gn();
      A(() => x(s, "pw-server-pill " + (e().tmdbActive ? "active" : "")));
      return s;
    })(), f(y, {
      get when() {
        return e().mode === "server-list";
      },
      get children() {
        return f(E, {
          get each() {
            return e().servers;
          },
          children: s => (() => {
            var i = Be();
            m(i, f(y, {
              get when() {
                return s.customIconUrl;
              },
              get fallback() {
                return (() => {
                  var l = Be();
                  A(() => x(l, "server-dot server-" + s.dotIndex));
                  return l;
                })();
              },
              get children() {
                var l = Bn();
                A(() => h(l, "src", s.customIconUrl));
                return l;
              }
            }), null);
            m(i, () => s.name, null);
            A(l => {
              var u = "pw-server-pill " + (s.isActive ? "active" : "");
              var o = s.url;
              if (u !== l.e) {
                x(i, l.e = u);
              }
              if (o !== l.t) {
                h(i, "data-home-server", l.t = o);
              }
              return l;
            }, {
              e: undefined,
              t: undefined
            });
            return i;
          })()
        });
      }
    }), (() => {
      var s = Mn();
      A(() => h(s, "title", e().addPillTitle));
      return s;
    })()], a);
    return {
      get mounted() {
        return true;
      },
      setItems(s) {
        t(s);
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var Wn = g("<span class=\"pw-quality-tag resolution\">");
  var Fn = g("<span>");
  function Nn(a) {
    const [e, t] = _("cleared");
    const [r, n] = _({
      resolution: "",
      format: ""
    });
    const s = T(() => {
      const l = r();
      const u = l.format === "DOLBY" || l.format === "ATMOS" ? "dolby" : "hdr";
      return f(y, {
        get when() {
          return e() === "tags";
        },
        get children() {
          return [f(y, {
            get when() {
              return !!l.resolution;
            },
            get children() {
              var o = Wn();
              m(o, () => l.resolution);
              return o;
            }
          }), f(y, {
            get when() {
              return !!l.format;
            },
            get children() {
              var o = Fn();
              x(o, "pw-quality-tag " + u);
              m(o, () => l.format);
              return o;
            }
          })];
        }
      });
    }, a);
    return {
      get mounted() {
        return true;
      },
      setTags(l) {
        b(() => {
          n({
            resolution: l.resolution || "",
            format: l.format || ""
          });
          t("tags");
        });
      },
      clear() {
        b(() => {
          n({
            resolution: "",
            format: ""
          });
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var Xn = g("<div style=color:rgba(255,255,255,0.4);font-size:14px>暂无演员信息");
  var Qn = g("<div class=pw-cast-skel-item><div class=pw-cast-skel-avatar></div><div class=pw-cast-skel-name>");
  var Un = g("<div class=pw-cast-avatar-wrapper><img class=pw-detail-c-img loading=lazy decoding=async><div class=pw-cast-avatar-none>无", true, false, false);
  var zn = g("<div class=pw-detail-c-unit><span class=pw-detail-c-name>");
  var jn = g("<div class=\"pw-cast-avatar-wrapper is-none\"><div class=pw-cast-avatar-none>无");
  function Vn(a) {
    const [e, t] = _("cleared");
    const [r, n] = _(8);
    const [s, i] = _([]);
    const l = T(() => [f(y, {
      get when() {
        return e() === "skeleton";
      },
      get children() {
        return f(E, {
          get each() {
            return Array.from({
              length: r()
            });
          },
          children: () => Qn()
        });
      }
    }), f(y, {
      get when() {
        return e() === "empty";
      },
      get children() {
        return Xn();
      }
    }), f(y, {
      get when() {
        return e() === "cast";
      },
      get children() {
        return f(E, {
          get each() {
            return s();
          },
          children: o => {
            const d = !!o.profile && typeof o.profile == "string" && o.profile.trim() !== "";
            const c = String(o.name || "--");
            return (() => {
              var w = zn();
              var v = w.firstChild;
              m(w, f(y, {
                when: d,
                get fallback() {
                  return jn();
                },
                get children() {
                  var p = Un();
                  var C = p.firstChild;
                  me(C, "error", I => {
                    const L = I.currentTarget;
                    if (L.parentElement) {
                      L.parentElement.classList.add("is-none");
                    }
                  });
                  me(C, "load", I => {
                    const L = I.currentTarget;
                    if (L.parentElement) {
                      L.parentElement.classList.add("is-loaded");
                    }
                  });
                  A(I => {
                    var L = o.profile;
                    var $ = String(o.name || "");
                    if (L !== I.e) {
                      h(C, "src", I.e = L);
                    }
                    if ($ !== I.t) {
                      h(C, "alt", I.t = $);
                    }
                    return I;
                  }, {
                    e: undefined,
                    t: undefined
                  });
                  return p;
                }
              }), v);
              m(v, c);
              return w;
            })();
          }
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setSkeleton(o) {
        b(() => {
          n(typeof o == "number" && o > 0 ? o : 8);
          i([]);
          t("skeleton");
        });
      },
      setEmpty() {
        b(() => {
          i([]);
          t("empty");
        });
      },
      setCast(o) {
        b(() => {
          i(Array.isArray(o) ? o : []);
          t("cast");
        });
      },
      clear() {
        b(() => {
          i([]);
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          l();
        } catch {}
      }
    };
  }
  var qn = g("<div class=dolby-vision-badge><div class=dolby-double-d><svg viewBox=\"0 0 32 18\"fill=none xmlns=http://www.w3.org/2000/svg><path d=\"M0 0h5.5c5 0 9 4 9 9s-4 9-9 9H0V0z\"fill=#fff></path><path d=\"M32 0h-5.5c-5 0-9 4-9 9s4 9 9 9H32V0z\"fill=#fff></path></svg></div><span class=dolby-text>Dolby</span><span class=vision-text>Vision");
  var He = g("<div class=quality-badge><span class=quality-text>");
  var Yn = g("<div class=quality-badge><span class=quality-text>HD");
  var Kn = g("<div class=info-item><i class=\"fa-solid fa-hard-drive\"></i><span>");
  var Jn = g("<div class=info-item><i class=\"fa-solid fa-headphones\"></i><span>");
  var Zn = g("<div class=info-row>");
  var es = g("<div class=server-logo>");
  var ts = g("<div><div class=server-info><span class=server-name>");
  const rs = {
    emby: "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"#52B54B\"><path d=\"M11.041 0c-.007 0-1.456 1.43-3.219 3.176L4.615 6.352l.512.513.512.512-2.819 2.791L0 12.961l1.83 1.848c1.006 1.016 2.438 2.46 3.182 3.209l1.351 1.359.508-.496c.28-.273.515-.498.524-.498.008 0 1.266 1.264 2.794 2.808L12.97 24l.187-.182c.23-.225 5.007-4.95 5.717-5.656l.52-.516-.502-.513c-.276-.282-.5-.52-.496-.53.003-.009 1.264-1.26 2.802-2.783 1.538-1.522 2.8-2.776 2.803-2.785.005-.012-3.617-3.684-6.107-6.193L17.65 4.6l-.505.505c-.279.278-.517.501-.53.497-.013-.005-1.27-1.267-2.793-2.805A449.655 449.655 0 0011.041 0zM9.223 7.367c.091.038 7.951 4.608 7.957 4.627.003.013-1.781 1.056-3.965 2.32a999.898 999.898 0 01-3.996 2.307c-.019.006-.026-1.266-.026-4.629 0-3.7.007-4.634.03-4.625Z\"/></svg>",
    jellyfin: "<svg viewBox=\"0 0 512 512\" xmlns=\"http://www.w3.org/2000/svg\"><defs><linearGradient id=\"jfGrad\" gradientUnits=\"userSpaceOnUse\" x1=\"110.25\" y1=\"213.3\" x2=\"496.14\" y2=\"436.09\"><stop offset=\"0\" stop-color=\"#AA5CC3\"/><stop offset=\"1\" stop-color=\"#00A4DC\"/></linearGradient></defs><path fill=\"url(#jfGrad)\" d=\"M256,201.6c-20.4,0-86.2,119.3-76.2,139.4s142.5,19.9,152.4,0S276.5,201.6,256,201.6z\"/><path fill=\"url(#jfGrad)\" d=\"M256,23.3c-61.6,0-259.8,359.4-229.6,420.1s429.3,60,459.2,0S317.6,23.3,256,23.3z M406.5,390.8c-19.6,39.3-281.1,39.8-300.9,0C85.8,351,215.7,115.5,256,115.5c40.3,0,170.1,235.9,150.5,275.3z\"/></svg>",
    plex: "<svg viewBox=\"0 0 250 250\" xmlns=\"http://www.w3.org/2000/svg\"><defs><radialGradient id=\"plexGrad\" cx=\"89.267%\" cy=\"49.76%\" r=\"92.5%\" fx=\"89.267%\" fy=\"49.76%\" gradientTransform=\"matrix(1 0 0 .60416 0 .197)\"><stop offset=\"0%\" stop-color=\"#F9BE03\"/><stop offset=\"100%\" stop-color=\"#CC7C19\"/></radialGradient></defs><polygon fill=\"url(#plexGrad)\" points=\"74.75 42.5 122.648 42.5 175.5 125 122.648 207.5 74.75 207.5 127.602 125\"/></svg>"
  };
  const ns = {
    emby: "Emby",
    jellyfin: "Jellyfin",
    plex: "Plex",
    feiniu: "飞牛",
    webdav: "WebDAV"
  };
  function ss(a, e) {
    const t = (a || "").toUpperCase();
    const r = (e || "").toUpperCase();
    if (t.includes("4K") || t.includes("2160") || r.includes("DOLBY") || r.includes("DV") || r.includes("HDR10")) {
      return "4k";
    } else if (t.includes("2K") || t.includes("1440")) {
      return "2k";
    } else if (t.includes("1080")) {
      return "1080p";
    } else if (t.includes("720")) {
      return "720p";
    } else if (t.includes("480") || t.includes("576") || t.includes("SD")) {
      return "480p";
    } else {
      return "4k";
    }
  }
  function as(a) {
    if (!a) {
      return false;
    }
    const e = a.toUpperCase();
    return e.includes("DOLBY") || e.includes("DV");
  }
  function ls(a) {
    const [e, t] = _("cleared");
    const [r, n] = _([]);
    const s = T(() => f(y, {
      get when() {
        return e() === "cards";
      },
      get children() {
        return f(E, {
          get each() {
            return r();
          },
          children: l => {
            const u = ss(l.resolution, l.hdr);
            const o = as(l.hdr);
            const d = l.type || "webdav";
            const c = l.name || ns[d] || "服务器";
            const w = rs[d] || null;
            const v = l.fileSize || l.size || null;
            return (() => {
              var p = ts();
              var C = p.firstChild;
              var I = C.firstChild;
              h(p, "data-resolution", u);
              m(p, f(y, {
                when: o,
                get children() {
                  return qn();
                }
              }), C);
              m(p, f(y, {
                get when() {
                  return !o && !!l.hdr;
                },
                get children() {
                  var L = He();
                  var $ = L.firstChild;
                  m($, () => l.hdr);
                  return L;
                }
              }), C);
              m(p, f(y, {
                get when() {
                  return B(() => !o && !l.hdr)() && !!l.resolution;
                },
                get children() {
                  var L = He();
                  var $ = L.firstChild;
                  m($, () => l.resolution);
                  return L;
                }
              }), C);
              m(p, f(y, {
                get when() {
                  return B(() => !o && !l.hdr)() && !l.resolution;
                },
                get children() {
                  return Yn();
                }
              }), C);
              m(p, f(y, {
                get when() {
                  return !!v || !!l.audio;
                },
                get children() {
                  var L = Zn();
                  m(L, f(y, {
                    when: !!v,
                    get children() {
                      var $ = Kn();
                      var S = $.firstChild;
                      var P = S.nextSibling;
                      m(P, v);
                      return $;
                    }
                  }), null);
                  m(L, f(y, {
                    get when() {
                      return !!l.audio;
                    },
                    get children() {
                      var $ = Jn();
                      var S = $.firstChild;
                      var P = S.nextSibling;
                      m(P, () => l.audio);
                      return $;
                    }
                  }), null);
                  return L;
                }
              }), C);
              m(C, f(y, {
                when: !!w,
                get children() {
                  var L = es();
                  L.innerHTML = w;
                  return L;
                }
              }), I);
              m(I, c);
              A(L => {
                var $ = l.isCurrent ? "source-card active" : "source-card";
                var S = String(l.index);
                if ($ !== L.e) {
                  x(p, L.e = $);
                }
                if (S !== L.t) {
                  h(p, "data-index", L.t = S);
                }
                return L;
              }, {
                e: undefined,
                t: undefined
              });
              return p;
            })();
          }
        });
      }
    }), a);
    return {
      get mounted() {
        return true;
      },
      setCards(l) {
        b(() => {
          n(Array.isArray(l) ? l : []);
          t("cards");
        });
      },
      clear() {
        b(() => {
          n([]);
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  var is = g("<span class=\"cos-route-tag route-privacy-toggle\"><i>");
  var os = g("<span class=cos-route-remove>&times;");
  var cs = g("<span>");
  function us(a) {
    const [e, t] = _("cleared");
    const [r, n] = _(null);
    const s = T(() => {
      const l = r();
      return f(y, {
        get when() {
          return e() === "tags" && l !== null;
        },
        get children() {
          return [f(E, {
            get each() {
              return l.items;
            },
            children: u => {
              const o = l.privacyHidden ? l.maskString : u.label;
              const d = l.privacyHidden ? "" : u.url;
              return (() => {
                var c = cs();
                c.$$click = () => {
                  try {
                    window.CinemaOSLogin.switchRoute(u.url);
                  } catch {}
                };
                h(c, "title", d);
                m(c, o, null);
                m(c, f(y, {
                  get when() {
                    return !u.isActive;
                  },
                  get children() {
                    var w = os();
                    w.$$click = v => {
                      v.stopPropagation();
                      try {
                        window.CinemaOSLogin.removeRoute(u.url);
                      } catch {}
                    };
                    return w;
                  }
                }), null);
                A(() => x(c, u.isActive ? "cos-route-tag active" : "cos-route-tag"));
                return c;
              })();
            }
          }), (() => {
            var u = is();
            var o = u.firstChild;
            u.$$click = () => {
              try {
                window.CinemaOSLogin.toggleRoutePrivacy();
              } catch {}
            };
            A(d => {
              var c = l.privacyHidden ? "显示地址" : "隐藏地址";
              var w = "fa-solid " + (l.privacyHidden ? "fa-eye-slash" : "fa-eye");
              if (c !== d.e) {
                h(u, "title", d.e = c);
              }
              if (w !== d.t) {
                x(o, d.t = w);
              }
              return d;
            }, {
              e: undefined,
              t: undefined
            });
            return u;
          })()];
        }
      });
    }, a);
    return {
      get mounted() {
        return true;
      },
      setTags(l) {
        b(() => {
          n(l);
          t("tags");
        });
      },
      clear() {
        b(() => {
          n(null);
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          s();
        } catch {}
      }
    };
  }
  ae(["click"]);
  var ve = g("<span style=\"display:inline-block;width:6px;height:6px;border-radius:50%;background:#4ade80;box-shadow:0 0 6px rgba(74,222,128,0.5);animation:pw-pulse 1.5s infinite;vertical-align:middle;margin-right:6px\">");
  function ds(a) {
    const [e, t] = _("none");
    while (a.firstChild) {
      a.removeChild(a.firstChild);
    }
    const r = T(() => [f(y, {
      get when() {
        return e() === "both";
      },
      get children() {
        return [ve(), "CD2/OpenList"];
      }
    }), f(y, {
      get when() {
        return e() === "cd2";
      },
      get children() {
        return [ve(), "CD2已配置"];
      }
    }), f(y, {
      get when() {
        return e() === "openlist";
      },
      get children() {
        return [ve(), "OpenList已配置"];
      }
    }), f(y, {
      get when() {
        return e() === "none";
      },
      children: "☁️ 云盘配置"
    })], a);
    return {
      get mounted() {
        return true;
      },
      setState(s) {
        t(s);
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var fs = g("<i class=\"fa-solid fa-pen-to-square\"style=margin-right:6px;font-size:12px>");
  function gs(a) {
    const [e, t] = _("编辑连接信息");
    while (a.firstChild) {
      a.removeChild(a.firstChild);
    }
    const r = T(() => [fs(), B(e)], a);
    return {
      get mounted() {
        return true;
      },
      setLabel(s) {
        t(s);
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          r();
        } catch {}
      }
    };
  }
  var ms = g("<svg viewBox=\"0 0 24 24\"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><polyline points=\"9 18 15 12 9 6\">");
  var ps = g("<div class=lib-dropdown-searching>");
  var ws = g("<div class=lib-dropdown-rank-skeleton><div class=skel-num></div><div class=skel-poster></div><div class=skel-lines><div class=skel-line></div><div class=skel-line>");
  var hs = g("<img alt loading=lazy>", true, false, false);
  var vs = g("<div class=rank-poster-fallback style=display:none>🎬");
  var ye = g("<span class=meta-dot>·");
  var ys = g("<span>");
  var _s = g("<span>★");
  var Ss = g("<span class=meta-highlight>");
  var bs = g("<div class=lib-dropdown-rank-item><div class=lib-dropdown-rank-num></div><div class=lib-dropdown-rank-poster></div><div class=lib-dropdown-rank-info><div class=lib-dropdown-rank-title-row><span class=lib-dropdown-rank-title></span><span class=lib-dropdown-rank-hot>HOT</span></div><div class=lib-dropdown-rank-meta><span></span></div></div><div class=lib-dropdown-rank-arrow>");
  var Ls = g("<div class=rank-poster-fallback>🎬");
  const Cs = 3;
  const As = () => ms();
  function Is(a) {
    const [e, t] = _("cleared");
    const [r, n] = _("");
    const [s, i] = _([]);
    const l = d => {
      const c = d.currentTarget;
      if (!c) {
        return;
      }
      c.style.display = "none";
      const w = c.nextElementSibling;
      if (w) {
        w.style.display = "flex";
      }
    };
    const u = T(() => [f(y, {
      get when() {
        return e() === "skeleton";
      },
      get children() {
        return f(E, {
          get each() {
            return Array.from({
              length: Cs
            });
          },
          children: () => ws()
        });
      }
    }), f(y, {
      get when() {
        return e() === "message";
      },
      get children() {
        var d = ps();
        m(d, r);
        return d;
      }
    }), f(y, {
      get when() {
        return e() === "list";
      },
      get children() {
        return f(E, {
          get each() {
            return s();
          },
          children: (d, c) => {
            const w = d.mediaType === "tv" ? "电视剧" : "电影";
            const v = !!d.posterUrl;
            const p = !!d.year;
            const C = !!d.rating;
            const I = !!d.popularity;
            return (() => {
              var L = bs();
              var $ = L.firstChild;
              var S = $.nextSibling;
              var P = S.nextSibling;
              var R = P.firstChild;
              var M = R.firstChild;
              var H = R.nextSibling;
              var ce = H.firstChild;
              var ue = P.nextSibling;
              m($, () => c() + 1);
              m(S, f(y, {
                when: v,
                get fallback() {
                  return Ls();
                },
                get children() {
                  return [(() => {
                    var D = hs();
                    me(D, "error", l);
                    A(() => h(D, "src", d.posterUrl));
                    return D;
                  })(), vs()];
                }
              }));
              m(M, () => d.title);
              m(ce, w);
              m(H, f(y, {
                when: p,
                get children() {
                  return [ye(), (() => {
                    var D = ys();
                    m(D, () => d.year);
                    return D;
                  })()];
                }
              }), null);
              m(H, f(y, {
                when: C,
                get children() {
                  return [ye(), (() => {
                    var D = _s();
                    D.firstChild;
                    m(D, () => d.rating, null);
                    return D;
                  })()];
                }
              }), null);
              m(H, f(y, {
                when: I,
                get children() {
                  return [ye(), (() => {
                    var D = Ss();
                    m(D, () => d.popularity);
                    return D;
                  })()];
                }
              }), null);
              m(ue, f(As, {}));
              A(D => {
                var Y = d.tmdbId != null ? String(d.tmdbId) : "";
                var K = String(d.mediaType || "movie");
                var J = String(d.title || "");
                if (Y !== D.e) {
                  h(L, "data-tmdb-id", D.e = Y);
                }
                if (K !== D.t) {
                  h(L, "data-media-type", D.t = K);
                }
                if (J !== D.a) {
                  h(L, "data-title", D.a = J);
                }
                return D;
              }, {
                e: undefined,
                t: undefined,
                a: undefined
              });
              return L;
            })();
          }
        });
      }
    })], a);
    return {
      get mounted() {
        return true;
      },
      setSkeleton() {
        b(() => {
          n("");
          i([]);
          t("skeleton");
        });
      },
      setMessage(d) {
        b(() => {
          n(typeof d == "string" ? d : "");
          i([]);
          t("message");
        });
      },
      setList(d) {
        b(() => {
          i(Array.isArray(d) ? d : []);
          n("");
          t("list");
        });
      },
      clear() {
        b(() => {
          i([]);
          n("");
          t("cleared");
        });
      },
      getElement() {
        return a;
      },
      dispose() {
        try {
          u();
        } catch {}
      }
    };
  }
  const We = {
    _example: at,
    libSearchFocus: it,
    trayTooltip: ot
  };
  (function () {
    const e = {
      version: "0.1.0-a",
      ready: Promise.resolve(),
      islands: We,
      mount(t, r, n) {
        const s = We[t];
        if (!s) {
          try {
            console.warn("[PolarisSolid] 未知岛屿:", t);
          } catch {}
          return null;
        }
        try {
          return nt(s, r, n);
        } catch (i) {
          try {
            console.error("[PolarisSolid] mount 失败:", t, i);
          } catch {}
          return null;
        }
      },
      libGrid: null,
      mountLibGrid(t) {
        if (!t) {
          return null;
        }
        if (e.libGrid) {
          try {
            e.libGrid.dispose();
          } catch {}
          e.libGrid = null;
        }
        try {
          const r = St(t);
          e.libGrid = r;
          try {
            console.log("[Solid] libGrid mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountLibGrid 失败:", r);
          } catch {}
          return null;
        }
      },
      continueWatching: null,
      mountContinueWatching(t) {
        if (!t) {
          return null;
        }
        if (e.continueWatching) {
          try {
            e.continueWatching.dispose();
          } catch {}
          e.continueWatching = null;
        }
        try {
          const r = $t(t);
          e.continueWatching = r;
          try {
            console.log("[Solid] continueWatching mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountContinueWatching 失败:", r);
          } catch {}
          return null;
        }
      },
      favoritesRow: null,
      mountFavoritesRow(t) {
        if (!t) {
          return null;
        }
        if (e.favoritesRow) {
          try {
            e.favoritesRow.dispose();
          } catch {}
          e.favoritesRow = null;
        }
        try {
          const r = kt(t);
          e.favoritesRow = r;
          try {
            console.log("[Solid] favoritesRow mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountFavoritesRow 失败:", r);
          } catch {}
          return null;
        }
      },
      historyRow: null,
      mountHistoryRow(t) {
        if (!t) {
          return null;
        }
        if (e.historyRow) {
          try {
            e.historyRow.dispose();
          } catch {}
          e.historyRow = null;
        }
        try {
          const r = Ht(t);
          e.historyRow = r;
          try {
            console.log("[Solid] historyRow mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountHistoryRow 失败:", r);
          } catch {}
          return null;
        }
      },
      downloadsRow: null,
      mountDownloadsRow(t) {
        if (!t) {
          return null;
        }
        if (e.downloadsRow) {
          try {
            e.downloadsRow.dispose();
          } catch {}
          e.downloadsRow = null;
        }
        try {
          const r = Xt(t);
          e.downloadsRow = r;
          try {
            console.log("[Solid] downloadsRow mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountDownloadsRow 失败:", r);
          } catch {}
          return null;
        }
      },
      heroMeta: null,
      carouselDots: null,
      mountHeroMeta(t) {
        if (!t) {
          return null;
        }
        if (e.heroMeta) {
          try {
            e.heroMeta.dispose();
          } catch {}
          e.heroMeta = null;
        }
        try {
          const r = Ut(t);
          e.heroMeta = r;
          try {
            console.log("[Solid] heroMeta mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountHeroMeta 失败:", r);
          } catch {}
          return null;
        }
      },
      mountCarouselDots(t) {
        if (!t) {
          return null;
        }
        if (e.carouselDots) {
          try {
            e.carouselDots.dispose();
          } catch {}
          e.carouselDots = null;
        }
        try {
          const r = jt(t);
          e.carouselDots = r;
          try {
            console.log("[Solid] carouselDots mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountCarouselDots 失败:", r);
          } catch {}
          return null;
        }
      },
      tvShowsGrid: null,
      mountTvShowsGrid(t) {
        if (!t) {
          return null;
        }
        if (e.tvShowsGrid) {
          try {
            e.tvShowsGrid.dispose();
          } catch {}
          e.tvShowsGrid = null;
        }
        try {
          const r = er(t);
          e.tvShowsGrid = r;
          try {
            console.log("[Solid] tvShowsGrid mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountTvShowsGrid 失败:", r);
          } catch {}
          return null;
        }
      },
      hotSection: null,
      mountHotSection(t) {
        if (!t) {
          return null;
        }
        if (e.hotSection) {
          try {
            e.hotSection.dispose();
          } catch {}
          e.hotSection = null;
        }
        try {
          const r = lr(t);
          e.hotSection = r;
          try {
            console.log("[Solid] hotSection mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountHotSection 失败:", r);
          } catch {}
          return null;
        }
      },
      libGenresList: null,
      mountLibGenresList(t) {
        if (!t) {
          return null;
        }
        if (e.libGenresList) {
          try {
            e.libGenresList.dispose();
          } catch {}
          e.libGenresList = null;
        }
        try {
          const r = fr(t);
          e.libGenresList = r;
          try {
            console.log("[Solid] libGenresList mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountLibGenresList 失败:", r);
          } catch {}
          return null;
        }
      },
      cosWatermarkIcon: null,
      mountCosWatermarkIcon(t) {
        if (!t) {
          return null;
        }
        if (e.cosWatermarkIcon) {
          try {
            e.cosWatermarkIcon.dispose();
          } catch {}
          e.cosWatermarkIcon = null;
        }
        try {
          const r = _n(t);
          e.cosWatermarkIcon = r;
          try {
            console.log("[Solid] cosWatermarkIcon mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountCosWatermarkIcon 失败:", r);
          } catch {}
          return null;
        }
      },
      clAccountList: null,
      mountClAccountList(t) {
        if (!t) {
          return null;
        }
        if (e.clAccountList) {
          try {
            e.clAccountList.dispose();
          } catch {}
          e.clAccountList = null;
        }
        try {
          const r = bn(t);
          e.clAccountList = r;
          try {
            console.log("[Solid] clAccountList mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountClAccountList 失败:", r);
          } catch {}
          return null;
        }
      },
      pwDetailAudioList: null,
      mountPwDetailAudioList(t) {
        if (!t) {
          return null;
        }
        if (e.pwDetailAudioList) {
          try {
            e.pwDetailAudioList.dispose();
          } catch {}
          e.pwDetailAudioList = null;
        }
        try {
          const r = An(t);
          e.pwDetailAudioList = r;
          try {
            console.log("[Solid] pwDetailAudioList mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwDetailAudioList 失败:", r);
          } catch {}
          return null;
        }
      },
      libCloudSyncPopover: null,
      mountLibCloudSyncPopover(t) {
        if (!t) {
          return null;
        }
        if (e.libCloudSyncPopover) {
          try {
            e.libCloudSyncPopover.dispose();
          } catch {}
          e.libCloudSyncPopover = null;
        }
        try {
          const r = Pn(t);
          e.libCloudSyncPopover = r;
          try {
            console.log("[Solid] libCloudSyncPopover mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountLibCloudSyncPopover 失败:", r);
          } catch {}
          return null;
        }
      },
      pwRematchPanel: null,
      mountPwRematchPanel(t) {
        if (!t) {
          return null;
        }
        if (e.pwRematchPanel) {
          try {
            e.pwRematchPanel.dispose();
          } catch {}
          e.pwRematchPanel = null;
        }
        try {
          const r = On(t);
          e.pwRematchPanel = r;
          try {
            console.log("[Solid] pwRematchPanel mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwRematchPanel 失败:", r);
          } catch {}
          return null;
        }
      },
      pwHomeServerPills: null,
      mountPwHomeServerPills(t) {
        if (!t) {
          return null;
        }
        if (e.pwHomeServerPills) {
          try {
            e.pwHomeServerPills.dispose();
          } catch {}
          e.pwHomeServerPills = null;
        }
        try {
          const r = Hn(t);
          e.pwHomeServerPills = r;
          try {
            console.log("[Solid] pwHomeServerPills mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwHomeServerPills 失败:", r);
          } catch {}
          return null;
        }
      },
      pwDetailQualityTags: null,
      mountPwDetailQualityTags(t) {
        if (!t) {
          return null;
        }
        if (e.pwDetailQualityTags) {
          try {
            e.pwDetailQualityTags.dispose();
          } catch {}
          e.pwDetailQualityTags = null;
        }
        try {
          const r = Nn(t);
          e.pwDetailQualityTags = r;
          try {
            console.log("[Solid] pwDetailQualityTags mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwDetailQualityTags 失败:", r);
          } catch {}
          return null;
        }
      },
      pwDetailCastRow: null,
      mountPwDetailCastRow(t) {
        if (!t) {
          return null;
        }
        if (e.pwDetailCastRow) {
          try {
            e.pwDetailCastRow.dispose();
          } catch {}
          e.pwDetailCastRow = null;
        }
        try {
          const r = Vn(t);
          e.pwDetailCastRow = r;
          try {
            console.log("[Solid] pwDetailCastRow mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwDetailCastRow 失败:", r);
          } catch {}
          return null;
        }
      },
      pwSourcePanelList: null,
      mountPwSourcePanelList(t) {
        if (!t) {
          return null;
        }
        if (e.pwSourcePanelList) {
          try {
            e.pwSourcePanelList.dispose();
          } catch {}
          e.pwSourcePanelList = null;
        }
        try {
          const r = ls(t);
          e.pwSourcePanelList = r;
          try {
            console.log("[Solid] pwSourcePanelList mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwSourcePanelList 失败:", r);
          } catch {}
          return null;
        }
      },
      pwCosRouteTags: null,
      mountPwCosRouteTags(t) {
        if (!t) {
          return null;
        }
        if (e.pwCosRouteTags) {
          try {
            e.pwCosRouteTags.dispose();
          } catch {}
          e.pwCosRouteTags = null;
        }
        try {
          const r = us(t);
          e.pwCosRouteTags = r;
          try {
            console.log("[Solid] pwCosRouteTags mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwCosRouteTags 失败:", r);
          } catch {}
          return null;
        }
      },
      pwCloudConfigBtn: null,
      mountPwCloudConfigBtn(t) {
        if (!t) {
          return null;
        }
        if (e.pwCloudConfigBtn) {
          try {
            e.pwCloudConfigBtn.dispose();
          } catch {}
          e.pwCloudConfigBtn = null;
        }
        try {
          const r = ds(t);
          e.pwCloudConfigBtn = r;
          try {
            console.log("[Solid] pwCloudConfigBtn mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwCloudConfigBtn 失败:", r);
          } catch {}
          return null;
        }
      },
      pwCosEditConnectionBtn: null,
      mountPwCosEditConnectionBtn(t) {
        if (!t) {
          return null;
        }
        if (e.pwCosEditConnectionBtn) {
          try {
            e.pwCosEditConnectionBtn.dispose();
          } catch {}
          e.pwCosEditConnectionBtn = null;
        }
        try {
          const r = gs(t);
          e.pwCosEditConnectionBtn = r;
          try {
            console.log("[Solid] pwCosEditConnectionBtn mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwCosEditConnectionBtn 失败:", r);
          } catch {}
          return null;
        }
      },
      pwLibDropdownRankList: null,
      mountPwLibDropdownRankList(t) {
        if (!t) {
          return null;
        }
        if (e.pwLibDropdownRankList) {
          try {
            e.pwLibDropdownRankList.dispose();
          } catch {}
          e.pwLibDropdownRankList = null;
        }
        try {
          const r = Is(t);
          e.pwLibDropdownRankList = r;
          try {
            console.log("[Solid] pwLibDropdownRankList mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwLibDropdownRankList 失败:", r);
          } catch {}
          return null;
        }
      },
      cosModalIcon: null,
      mountCosModalIcon(t) {
        if (!t) {
          return null;
        }
        if (e.cosModalIcon) {
          try {
            e.cosModalIcon.dispose();
          } catch {}
          e.cosModalIcon = null;
        }
        try {
          const r = vn(t);
          e.cosModalIcon = r;
          try {
            console.log("[Solid] cosModalIcon mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountCosModalIcon 失败:", r);
          } catch {}
          return null;
        }
      },
      libGenrePopup: null,
      mountLibGenrePopup(t) {
        if (!t) {
          return null;
        }
        if (e.libGenrePopup) {
          try {
            e.libGenrePopup.dispose();
          } catch {}
          e.libGenrePopup = null;
        }
        try {
          const r = wn(t);
          e.libGenrePopup = r;
          try {
            console.log("[Solid] libGenrePopup mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountLibGenrePopup 失败:", r);
          } catch {}
          return null;
        }
      },
      libSuggestionList: null,
      mountLibSuggestionList(t) {
        if (!t) {
          return null;
        }
        if (e.libSuggestionList) {
          try {
            e.libSuggestionList.dispose();
          } catch {}
          e.libSuggestionList = null;
        }
        try {
          const r = mn(t);
          e.libSuggestionList = r;
          try {
            console.log("[Solid] libSuggestionList mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountLibSuggestionList 失败:", r);
          } catch {}
          return null;
        }
      },
      libQuickMatchList: null,
      mountLibQuickMatchList(t) {
        if (!t) {
          return null;
        }
        if (e.libQuickMatchList) {
          try {
            e.libQuickMatchList.dispose();
          } catch {}
          e.libQuickMatchList = null;
        }
        try {
          const r = ln(t);
          e.libQuickMatchList = r;
          try {
            console.log("[Solid] libQuickMatchList mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountLibQuickMatchList 失败:", r);
          } catch {}
          return null;
        }
      },
      libDropdownTabBar: null,
      mountLibDropdownTabBar(t) {
        if (!t) {
          return null;
        }
        if (e.libDropdownTabBar) {
          try {
            e.libDropdownTabBar.dispose();
          } catch {}
          e.libDropdownTabBar = null;
        }
        try {
          const r = tn(t);
          e.libDropdownTabBar = r;
          try {
            console.log("[Solid] libDropdownTabBar mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountLibDropdownTabBar 失败:", r);
          } catch {}
          return null;
        }
      },
      historyTagsList: null,
      mountHistoryTagsList(t) {
        if (!t) {
          return null;
        }
        if (e.historyTagsList) {
          try {
            e.historyTagsList.dispose();
          } catch {}
          e.historyTagsList = null;
        }
        try {
          const r = Zr(t);
          e.historyTagsList = r;
          try {
            console.log("[Solid] historyTagsList mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountHistoryTagsList 失败:", r);
          } catch {}
          return null;
        }
      },
      libQaServerIcon: null,
      mountLibQaServerIcon(t) {
        if (!t) {
          return null;
        }
        if (e.libQaServerIcon) {
          try {
            e.libQaServerIcon.dispose();
          } catch {}
          e.libQaServerIcon = null;
        }
        try {
          const r = Kr(t);
          e.libQaServerIcon = r;
          try {
            console.log("[Solid] libQaServerIcon mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountLibQaServerIcon 失败:", r);
          } catch {}
          return null;
        }
      },
      spotlightMeta: null,
      mountSpotlightMeta(t) {
        if (!t) {
          return null;
        }
        if (e.spotlightMeta) {
          try {
            e.spotlightMeta.dispose();
          } catch {}
          e.spotlightMeta = null;
        }
        try {
          const r = Vr(t);
          e.spotlightMeta = r;
          try {
            console.log("[Solid] spotlightMeta mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountSpotlightMeta 失败:", r);
          } catch {}
          return null;
        }
      },
      spotlightBadges: null,
      mountSpotlightBadges(t) {
        if (!t) {
          return null;
        }
        if (e.spotlightBadges) {
          try {
            e.spotlightBadges.dispose();
          } catch {}
          e.spotlightBadges = null;
        }
        try {
          const r = Qr(t);
          e.spotlightBadges = r;
          try {
            console.log("[Solid] spotlightBadges mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountSpotlightBadges 失败:", r);
          } catch {}
          return null;
        }
      },
      pwCarouselDots: null,
      mountPwCarouselDots(t) {
        if (!t) {
          return null;
        }
        if (e.pwCarouselDots) {
          try {
            e.pwCarouselDots.dispose();
          } catch {}
          e.pwCarouselDots = null;
        }
        try {
          const r = Br(t);
          e.pwCarouselDots = r;
          try {
            console.log("[Solid] pwCarouselDots mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountPwCarouselDots 失败:", r);
          } catch {}
          return null;
        }
      },
      securityStatusIcon: null,
      mountSecurityStatusIcon(t) {
        if (!t) {
          return null;
        }
        if (e.securityStatusIcon) {
          try {
            e.securityStatusIcon.dispose();
          } catch {}
          e.securityStatusIcon = null;
        }
        try {
          const r = Gr(t);
          e.securityStatusIcon = r;
          try {
            console.log("[Solid] securityStatusIcon mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountSecurityStatusIcon 失败:", r);
          } catch {}
          return null;
        }
      },
      agreementContent: null,
      mountAgreementContent(t) {
        if (!t) {
          return null;
        }
        if (e.agreementContent) {
          try {
            e.agreementContent.dispose();
          } catch {}
          e.agreementContent = null;
        }
        try {
          const r = xr(t);
          e.agreementContent = r;
          try {
            console.log("[Solid] agreementContent mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountAgreementContent 失败:", r);
          } catch {}
          return null;
        }
      },
      aiChatWelcome: null,
      mountAiChatWelcome(t) {
        if (!t) {
          return null;
        }
        if (e.aiChatWelcome) {
          try {
            e.aiChatWelcome.dispose();
          } catch {}
          e.aiChatWelcome = null;
        }
        try {
          const r = Dr(t);
          e.aiChatWelcome = r;
          try {
            console.log("[Solid] aiChatWelcome mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountAiChatWelcome 失败:", r);
          } catch {}
          return null;
        }
      },
      vipModalIcon: null,
      mountVipModalIcon(t) {
        if (!t) {
          return null;
        }
        if (e.vipModalIcon) {
          try {
            e.vipModalIcon.dispose();
          } catch {}
          e.vipModalIcon = null;
        }
        try {
          const r = Er(t);
          e.vipModalIcon = r;
          try {
            console.log("[Solid] vipModalIcon mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountVipModalIcon 失败:", r);
          } catch {}
          return null;
        }
      },
      cbHeroBadges: null,
      mountCbHeroBadges(t) {
        if (!t) {
          return null;
        }
        if (e.cbHeroBadges) {
          try {
            e.cbHeroBadges.dispose();
          } catch {}
          e.cbHeroBadges = null;
        }
        try {
          const r = $r(t);
          e.cbHeroBadges = r;
          try {
            console.log("[Solid] cbHeroBadges mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountCbHeroBadges 失败:", r);
          } catch {}
          return null;
        }
      },
      breadcrumbHeader: null,
      mountBreadcrumbHeader(t) {
        if (!t) {
          return null;
        }
        if (e.breadcrumbHeader) {
          try {
            e.breadcrumbHeader.dispose();
          } catch {}
          e.breadcrumbHeader = null;
        }
        try {
          const r = Ir(t);
          e.breadcrumbHeader = r;
          try {
            console.log("[Solid] breadcrumbHeader mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountBreadcrumbHeader 失败:", r);
          } catch {}
          return null;
        }
      },
      changelogList: null,
      mountChangelogList(t) {
        if (!t) {
          return null;
        }
        if (e.changelogList) {
          try {
            e.changelogList.dispose();
          } catch {}
          e.changelogList = null;
        }
        try {
          const r = br(t);
          e.changelogList = r;
          try {
            console.log("[Solid] changelogList mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountChangelogList 失败:", r);
          } catch {}
          return null;
        }
      },
      cosSubTitle: null,
      mountCosSubTitle(t) {
        if (!t) {
          return null;
        }
        if (e.cosSubTitle) {
          try {
            e.cosSubTitle.dispose();
          } catch {}
          e.cosSubTitle = null;
        }
        try {
          const r = _r(t);
          e.cosSubTitle = r;
          try {
            console.log("[Solid] cosSubTitle mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountCosSubTitle 失败:", r);
          } catch {}
          return null;
        }
      },
      detailServerPills: null,
      mountDetailServerPills(t) {
        if (!t) {
          return null;
        }
        if (e.detailServerPills) {
          try {
            e.detailServerPills.dispose();
          } catch {}
          e.detailServerPills = null;
        }
        try {
          const r = hr(t);
          e.detailServerPills = r;
          try {
            console.log("[Solid] detailServerPills mounted on", t.id || t.tagName);
          } catch {}
          return r;
        } catch (r) {
          try {
            console.error("[Solid] mountDetailServerPills 失败:", r);
          } catch {}
          return null;
        }
      },
      routeLibGridHtml(t, r, n) {
        try {
          const s = window.SOLID_FLAGS;
          if (!s || !s.E_LIB_GRID || !t) {
            return false;
          }
          if (!e.libGrid) {
            try {
              e.mountLibGrid(t);
            } catch {}
          }
          const i = e.libGrid;
          if (!i || !i.mounted) {
            return false;
          } else {
            if (n === "append") {
              i.appendHtmlSnapshot(r);
            } else if (n === "prepend") {
              i.prependHtmlSnapshot(r);
            } else {
              i.setHtmlSnapshot(r);
            }
            return true;
          }
        } catch (s) {
          try {
            console.warn("[Solid] routeLibGridHtml 异常,降级 vanilla:", s);
          } catch {}
          return false;
        }
      },
      routeLibGridStatus(t, r, n) {
        try {
          const s = window.SOLID_FLAGS;
          if (!s || !s.E_LIB_GRID || !t) {
            return false;
          }
          if (!e.libGrid) {
            try {
              e.mountLibGrid(t);
            } catch {}
          }
          const i = e.libGrid;
          if (!i || !i.mounted) {
            return false;
          }
          if (r === "notConnected") {
            i.setNotConnected(typeof n == "string" ? n : undefined);
          } else if (r === "skeleton") {
            i.setSkeleton(typeof n == "number" ? n : undefined);
          } else if (r === "empty") {
            i.setEmpty(typeof n == "string" ? n : undefined);
          } else if (r === "error") {
            i.setError(typeof n == "string" ? n : undefined);
          } else {
            return false;
          }
          return true;
        } catch (s) {
          try {
            console.warn("[Solid] routeLibGridStatus 异常,降级 vanilla:", s);
          } catch {}
          return false;
        }
      },
      routeLibGridData(t, r, n) {
        try {
          const s = window.SOLID_FLAGS;
          if (!s || !s.E_LIB_GRID || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.libGrid) {
            try {
              e.mountLibGrid(t);
            } catch {}
          }
          const i = e.libGrid;
          if (!i || !i.mounted) {
            return false;
          } else {
            i.setData(r, n);
            return true;
          }
        } catch (s) {
          try {
            console.warn("[Solid] routeLibGridData 异常,降级 vanilla:", s);
          } catch {}
          return false;
        }
      },
      routeLibGridAppend(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.E_LIB_GRID || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.libGrid) {
            try {
              e.mountLibGrid(t);
            } catch {}
          }
          const s = e.libGrid;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.appendData(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeLibGridAppend 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeLibGridInsertNew(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.E_LIB_GRID || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.libGrid) {
            try {
              e.mountLibGrid(t);
            } catch {}
          }
          const s = e.libGrid;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.insertNewItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeLibGridInsertNew 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeLibGridRemove(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.E_LIB_GRID || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.libGrid) {
            try {
              e.mountLibGrid(t);
            } catch {}
          }
          const s = e.libGrid;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.removeItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeLibGridRemove 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeContinueWatchingItems(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.continueWatching) {
            try {
              e.mountContinueWatching(t);
            } catch {}
          }
          const s = e.continueWatching;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeContinueWatchingItems 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeContinueWatchingEmpty(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.continueWatching) {
            try {
              e.mountContinueWatching(t);
            } catch {}
          }
          const n = e.continueWatching;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setEmpty();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeContinueWatchingEmpty 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeFavoritesItems(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.favoritesRow) {
            try {
              e.mountFavoritesRow(t);
            } catch {}
          }
          const s = e.favoritesRow;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeFavoritesItems 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeFavoritesEmpty(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.favoritesRow) {
            try {
              e.mountFavoritesRow(t);
            } catch {}
          }
          const n = e.favoritesRow;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setEmpty();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeFavoritesEmpty 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeHistoryItems(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.historyRow) {
            try {
              e.mountHistoryRow(t);
            } catch {}
          }
          const s = e.historyRow;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeHistoryItems 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeHistoryEmpty(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.historyRow) {
            try {
              e.mountHistoryRow(t);
            } catch {}
          }
          const n = e.historyRow;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setEmpty();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeHistoryEmpty 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeDownloadsItems(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.downloadsRow) {
            try {
              e.mountDownloadsRow(t);
            } catch {}
          }
          const s = e.downloadsRow;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeDownloadsItems 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeDownloadsEmpty(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.downloadsRow) {
            try {
              e.mountDownloadsRow(t);
            } catch {}
          }
          const n = e.downloadsRow;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setEmpty();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeDownloadsEmpty 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeHeroMetaMain(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !r) {
            return false;
          }
          if (!e.heroMeta) {
            try {
              e.mountHeroMeta(t);
            } catch {}
          }
          const s = e.heroMeta;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setMain(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeHeroMetaMain 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeHeroMetaFallback(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.heroMeta) {
            try {
              e.mountHeroMeta(t);
            } catch {}
          }
          const s = e.heroMeta;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setFallback(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeHeroMetaFallback 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeCarouselDots(t, r, n) {
        try {
          const s = window.SOLID_FLAGS;
          if (!s || !s.I_POSTER_WALL_EXTRA || !t || typeof r != "number" || r < 0) {
            return false;
          }
          if (!e.carouselDots) {
            try {
              e.mountCarouselDots(t);
            } catch {}
          }
          const i = e.carouselDots;
          if (!i || !i.mounted) {
            return false;
          } else {
            i.setDots(r, n);
            return true;
          }
        } catch (s) {
          try {
            console.warn("[Solid] routeCarouselDots 异常,降级 vanilla:", s);
          } catch {}
          return false;
        }
      },
      routeTvShowsItems(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.tvShowsGrid) {
            try {
              e.mountTvShowsGrid(t);
            } catch {}
          }
          const s = e.tvShowsGrid;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeTvShowsItems 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeTvShowsLoading(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.tvShowsGrid) {
            try {
              e.mountTvShowsGrid(t);
            } catch {}
          }
          const n = e.tvShowsGrid;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setLoading();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeTvShowsLoading 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeTvShowsEmpty(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.tvShowsGrid) {
            try {
              e.mountTvShowsGrid(t);
            } catch {}
          }
          const n = e.tvShowsGrid;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setEmpty();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeTvShowsEmpty 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeHotSection(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !r || !Array.isArray(r.items)) {
            return false;
          }
          if (!e.hotSection) {
            try {
              e.mountHotSection(t);
            } catch {}
          }
          const s = e.hotSection;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setHot(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeHotSection 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeGenresItems(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.libGenresList) {
            try {
              e.mountLibGenresList(t);
            } catch {}
          }
          const s = e.libGenresList;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeGenresItems 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeGenresLoading(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.libGenresList) {
            try {
              e.mountLibGenresList(t);
            } catch {}
          }
          const n = e.libGenresList;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setLoading();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeGenresLoading 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeGenresEmpty(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.libGenresList) {
            try {
              e.mountLibGenresList(t);
            } catch {}
          }
          const n = e.libGenresList;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setEmpty();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeGenresEmpty 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeCosWatermarkIconSvg(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.cosWatermarkIcon) {
            try {
              e.mountCosWatermarkIcon(t);
            } catch {}
          }
          const s = e.cosWatermarkIcon;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setSvg(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeCosWatermarkIconSvg 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeCosWatermarkIconClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.cosWatermarkIcon) {
            try {
              e.mountCosWatermarkIcon(t);
            } catch {}
          }
          const n = e.cosWatermarkIcon;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeCosWatermarkIconClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeClAccountList(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.clAccountList) {
            try {
              e.mountClAccountList(t);
            } catch {}
          }
          const s = e.clAccountList;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeClAccountList 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwDetailAudioListTracks(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwDetailAudioList) {
            try {
              e.mountPwDetailAudioList(t);
            } catch {}
          }
          const s = e.pwDetailAudioList;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setTracks(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwDetailAudioListTracks 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwDetailAudioListEmpty(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwDetailAudioList) {
            try {
              e.mountPwDetailAudioList(t);
            } catch {}
          }
          const n = e.pwDetailAudioList;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setEmpty();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwDetailAudioListEmpty 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routePwDetailAudioListClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwDetailAudioList) {
            try {
              e.mountPwDetailAudioList(t);
            } catch {}
          }
          const n = e.pwDetailAudioList;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwDetailAudioListClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeLibCloudSyncPopoverProgress(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.libCloudSyncPopover) {
            try {
              e.mountLibCloudSyncPopover(t);
            } catch {}
          }
          const s = e.libCloudSyncPopover;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setProgress(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeLibCloudSyncPopoverProgress 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeLibCloudSyncPopoverClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.libCloudSyncPopover) {
            try {
              e.mountLibCloudSyncPopover(t);
            } catch {}
          }
          const n = e.libCloudSyncPopover;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeLibCloudSyncPopoverClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routePwRematchPanelMessage(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (e.pwRematchPanel && e.pwRematchPanel.getElement() !== t) {
            try {
              e.pwRematchPanel.dispose();
            } catch {}
            e.pwRematchPanel = null;
          }
          if (!e.pwRematchPanel) {
            try {
              e.mountPwRematchPanel(t);
            } catch {}
          }
          const s = e.pwRematchPanel;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setMessage(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwRematchPanelMessage 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwRematchPanelList(t, r, n) {
        try {
          const s = window.SOLID_FLAGS;
          if (!s || !s.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (e.pwRematchPanel && e.pwRematchPanel.getElement() !== t) {
            try {
              e.pwRematchPanel.dispose();
            } catch {}
            e.pwRematchPanel = null;
          }
          if (!e.pwRematchPanel) {
            try {
              e.mountPwRematchPanel(t);
            } catch {}
          }
          const i = e.pwRematchPanel;
          if (!i || !i.mounted) {
            return false;
          } else {
            i.setList(r, n);
            return true;
          }
        } catch (s) {
          try {
            console.warn("[Solid] routePwRematchPanelList 异常,降级 vanilla:", s);
          } catch {}
          return false;
        }
      },
      routePwRematchPanelClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (e.pwRematchPanel && e.pwRematchPanel.getElement() !== t) {
            try {
              e.pwRematchPanel.dispose();
            } catch {}
            e.pwRematchPanel = null;
          }
          if (!e.pwRematchPanel) {
            try {
              e.mountPwRematchPanel(t);
            } catch {}
          }
          const n = e.pwRematchPanel;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwRematchPanelClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routePwRematchPanelDispose(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA) {
            return false;
          }
          const n = e.pwRematchPanel;
          if (!n) {
            return true;
          }
          const s = n.getElement();
          if (t && s && t !== s && !t.contains(s) && !s.contains(t)) {
            return false;
          }
          try {
            n.dispose();
          } catch {}
          e.pwRematchPanel = null;
          return true;
        } catch (r) {
          try {
            console.warn("[Solid] routePwRematchPanelDispose 异常:", r);
          } catch {}
          return false;
        }
      },
      routePwHomeServerPills(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !r) {
            return false;
          }
          if (e.pwHomeServerPills && e.pwHomeServerPills.getElement() !== t) {
            try {
              e.pwHomeServerPills.dispose();
            } catch {}
            e.pwHomeServerPills = null;
          }
          if (!e.pwHomeServerPills) {
            try {
              e.mountPwHomeServerPills(t);
            } catch {}
          }
          const s = e.pwHomeServerPills;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwHomeServerPills 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwDetailQualityTags(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !r) {
            return false;
          }
          if (!e.pwDetailQualityTags) {
            try {
              e.mountPwDetailQualityTags(t);
            } catch {}
          }
          const s = e.pwDetailQualityTags;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setTags(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwDetailQualityTags 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwDetailQualityTagsClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwDetailQualityTags) {
            try {
              e.mountPwDetailQualityTags(t);
            } catch {}
          }
          const n = e.pwDetailQualityTags;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwDetailQualityTagsClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routePwDetailCastRowSkeleton(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwDetailCastRow) {
            try {
              e.mountPwDetailCastRow(t);
            } catch {}
          }
          const s = e.pwDetailCastRow;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setSkeleton(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwDetailCastRowSkeleton 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwDetailCastRowEmpty(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwDetailCastRow) {
            try {
              e.mountPwDetailCastRow(t);
            } catch {}
          }
          const n = e.pwDetailCastRow;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setEmpty();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwDetailCastRowEmpty 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routePwDetailCastRowCast(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.pwDetailCastRow) {
            try {
              e.mountPwDetailCastRow(t);
            } catch {}
          }
          const s = e.pwDetailCastRow;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setCast(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwDetailCastRowCast 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwDetailCastRowClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwDetailCastRow) {
            try {
              e.mountPwDetailCastRow(t);
            } catch {}
          }
          const n = e.pwDetailCastRow;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwDetailCastRowClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routePwSourcePanelList(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.pwSourcePanelList) {
            try {
              e.mountPwSourcePanelList(t);
            } catch {}
          }
          const s = e.pwSourcePanelList;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setCards(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwSourcePanelList 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwSourcePanelListClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t || !e.pwSourcePanelList) {
            return false;
          }
          const n = e.pwSourcePanelList;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwSourcePanelListClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routePwCosRouteTags(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !r || !Array.isArray(r.items)) {
            return false;
          }
          if (!e.pwCosRouteTags) {
            try {
              e.mountPwCosRouteTags(t);
            } catch {}
          }
          const s = e.pwCosRouteTags;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setTags(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwCosRouteTags 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwCosRouteTagsClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t || !e.pwCosRouteTags) {
            return false;
          }
          const n = e.pwCosRouteTags;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwCosRouteTagsClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routePwCloudConfigBtn(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwCloudConfigBtn) {
            try {
              e.mountPwCloudConfigBtn(t);
            } catch {}
          }
          const s = e.pwCloudConfigBtn;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setState(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwCloudConfigBtn 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwCosEditConnectionBtn(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwCosEditConnectionBtn) {
            try {
              e.mountPwCosEditConnectionBtn(t);
            } catch {}
          }
          const s = e.pwCosEditConnectionBtn;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setLabel(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwCosEditConnectionBtn 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwLibDropdownRankListSkeleton(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwLibDropdownRankList) {
            try {
              e.mountPwLibDropdownRankList(t);
            } catch {}
          }
          const n = e.pwLibDropdownRankList;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setSkeleton();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwLibDropdownRankListSkeleton 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routePwLibDropdownRankListMessage(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwLibDropdownRankList) {
            try {
              e.mountPwLibDropdownRankList(t);
            } catch {}
          }
          const s = e.pwLibDropdownRankList;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setMessage(typeof r == "string" ? r : "");
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwLibDropdownRankListMessage 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwLibDropdownRankListList(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.pwLibDropdownRankList) {
            try {
              e.mountPwLibDropdownRankList(t);
            } catch {}
          }
          const s = e.pwLibDropdownRankList;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setList(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routePwLibDropdownRankListList 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routePwLibDropdownRankListClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t || !e.pwLibDropdownRankList) {
            return false;
          }
          const n = e.pwLibDropdownRankList;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwLibDropdownRankListClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeCosModalIconSvg(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.cosModalIcon) {
            try {
              e.mountCosModalIcon(t);
            } catch {}
          }
          const s = e.cosModalIcon;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setSvg(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeCosModalIconSvg 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeCosModalIconClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.cosModalIcon) {
            try {
              e.mountCosModalIcon(t);
            } catch {}
          }
          const n = e.cosModalIcon;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeCosModalIconClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeLibGenrePopup(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.libGenrePopup) {
            try {
              e.mountLibGenrePopup(t);
            } catch {}
          }
          const s = e.libGenrePopup;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeLibGenrePopup 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeLibSuggestionStatus(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.libSuggestionList) {
            try {
              e.mountLibSuggestionList(t);
            } catch {}
          }
          const s = e.libSuggestionList;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setStatus(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeLibSuggestionStatus 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeLibSuggestionItems(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.libSuggestionList) {
            try {
              e.mountLibSuggestionList(t);
            } catch {}
          }
          const s = e.libSuggestionList;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeLibSuggestionItems 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeLibQuickMatchList(t, r, n) {
        try {
          const s = window.SOLID_FLAGS;
          if (!s || !s.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.libQuickMatchList) {
            try {
              e.mountLibQuickMatchList(t);
            } catch {}
          }
          const i = e.libQuickMatchList;
          if (!i || !i.mounted) {
            return false;
          } else {
            i.setItems(r, n);
            return true;
          }
        } catch (s) {
          try {
            console.warn("[Solid] routeLibQuickMatchList 异常,降级 vanilla:", s);
          } catch {}
          return false;
        }
      },
      routeLibQuickMatchListClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.libQuickMatchList) {
            try {
              e.mountLibQuickMatchList(t);
            } catch {}
          }
          const n = e.libQuickMatchList;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeLibQuickMatchListClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeLibDropdownTabBar(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.libDropdownTabBar) {
            try {
              e.mountLibDropdownTabBar(t);
            } catch {}
          }
          const s = e.libDropdownTabBar;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setTabs(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeLibDropdownTabBar 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeHistoryTagsList(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.historyTagsList) {
            try {
              e.mountHistoryTagsList(t);
            } catch {}
          }
          const s = e.historyTagsList;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setTags(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeHistoryTagsList 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeLibQaServerIconCustom(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.libQaServerIcon) {
            try {
              e.mountLibQaServerIcon(t);
            } catch {}
          }
          const s = e.libQaServerIcon;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setCustomIcon(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeLibQaServerIconCustom 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeLibQaServerIconSvg(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.libQaServerIcon) {
            try {
              e.mountLibQaServerIcon(t);
            } catch {}
          }
          const s = e.libQaServerIcon;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setSvg(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeLibQaServerIconSvg 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeLibQaServerIconClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.libQaServerIcon) {
            try {
              e.mountLibQaServerIcon(t);
            } catch {}
          }
          const n = e.libQaServerIcon;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeLibQaServerIconClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeSpotlightMetaMain(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !r) {
            return false;
          }
          if (!e.spotlightMeta) {
            try {
              e.mountSpotlightMeta(t);
            } catch {}
          }
          const s = e.spotlightMeta;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setMain(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeSpotlightMetaMain 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeSpotlightMetaFallback(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.spotlightMeta) {
            try {
              e.mountSpotlightMeta(t);
            } catch {}
          }
          const n = e.spotlightMeta;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setFallback();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeSpotlightMetaFallback 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeSpotlightBadgesMain(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !r) {
            return false;
          }
          if (!e.spotlightBadges) {
            try {
              e.mountSpotlightBadges(t);
            } catch {}
          }
          const s = e.spotlightBadges;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setMain(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeSpotlightBadgesMain 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeSpotlightBadgesOffline(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.spotlightBadges) {
            try {
              e.mountSpotlightBadges(t);
            } catch {}
          }
          const n = e.spotlightBadges;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setOffline();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeSpotlightBadgesOffline 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routePwCarouselDots(t, r, n) {
        try {
          const s = window.SOLID_FLAGS;
          if (!s || !s.I_POSTER_WALL_EXTRA || !t || typeof r != "number" || r < 0) {
            return false;
          }
          if (!e.pwCarouselDots) {
            try {
              e.mountPwCarouselDots(t);
            } catch {}
          }
          const i = e.pwCarouselDots;
          if (!i || !i.mounted) {
            return false;
          } else {
            i.setDots(r, n);
            return true;
          }
        } catch (s) {
          try {
            console.warn("[Solid] routePwCarouselDots 异常,降级 vanilla:", s);
          } catch {}
          return false;
        }
      },
      routePwCarouselDotsClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.pwCarouselDots) {
            try {
              e.mountPwCarouselDots(t);
            } catch {}
          }
          const n = e.pwCarouselDots;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routePwCarouselDotsClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeSecurityStatusIcon(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_SECURITY_UI || !t) {
            return false;
          }
          if (!e.securityStatusIcon) {
            try {
              e.mountSecurityStatusIcon(t);
            } catch {}
          }
          const s = e.securityStatusIcon;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setIcon(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeSecurityStatusIcon 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeAgreementContent(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_AGREEMENT || !t) {
            return false;
          }
          if (!e.agreementContent) {
            try {
              e.mountAgreementContent(t);
            } catch {}
          }
          const s = e.agreementContent;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setHtml(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeAgreementContent 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeAiChatWelcome(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_AI_ASSISTANT || !t) {
            return false;
          }
          if (!e.aiChatWelcome) {
            try {
              e.mountAiChatWelcome(t);
            } catch {}
          }
          const n = e.aiChatWelcome;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.showWelcome();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeAiChatWelcome 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeVipModalIconSuccess(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_CLOUD_FEATURE || !t) {
            return false;
          }
          if (!e.vipModalIcon) {
            try {
              e.mountVipModalIcon(t);
            } catch {}
          }
          const n = e.vipModalIcon;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setSuccess();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeVipModalIconSuccess 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeVipModalIconError(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_CLOUD_FEATURE || !t) {
            return false;
          }
          if (!e.vipModalIcon) {
            try {
              e.mountVipModalIcon(t);
            } catch {}
          }
          const n = e.vipModalIcon;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.setError();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeVipModalIconError 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeCbHeroBadges(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_CLOUD_BROWSER || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.cbHeroBadges) {
            try {
              e.mountCbHeroBadges(t);
            } catch {}
          }
          const s = e.cbHeroBadges;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setBadges(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeCbHeroBadges 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeCbHeroBadgesClear(t) {
        try {
          const r = window.SOLID_FLAGS;
          if (!r || !r.I_CLOUD_BROWSER || !t) {
            return false;
          }
          if (!e.cbHeroBadges) {
            try {
              e.mountCbHeroBadges(t);
            } catch {}
          }
          const n = e.cbHeroBadges;
          if (!n || !n.mounted) {
            return false;
          } else {
            n.clear();
            return true;
          }
        } catch (r) {
          try {
            console.warn("[Solid] routeCbHeroBadgesClear 异常,降级 vanilla:", r);
          } catch {}
          return false;
        }
      },
      routeBreadcrumbHeader(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_CLOUD_BROWSER || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.breadcrumbHeader) {
            try {
              e.mountBreadcrumbHeader(t);
            } catch {}
          }
          const s = e.breadcrumbHeader;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setChips(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeBreadcrumbHeader 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeChangelogList(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_CLOUD_BROWSER || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.changelogList) {
            try {
              e.mountChangelogList(t);
            } catch {}
          }
          const s = e.changelogList;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setLines(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeChangelogList 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeCosSubTitle(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t) {
            return false;
          }
          if (!e.cosSubTitle) {
            try {
              e.mountCosSubTitle(t);
            } catch {}
          }
          const s = e.cosSubTitle;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setSubtitle(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeCosSubTitle 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeDetailServerPills(t, r) {
        try {
          const n = window.SOLID_FLAGS;
          if (!n || !n.I_POSTER_WALL_EXTRA || !t || !Array.isArray(r)) {
            return false;
          }
          if (!e.detailServerPills) {
            try {
              e.mountDetailServerPills(t);
            } catch {}
          }
          const s = e.detailServerPills;
          if (!s || !s.mounted) {
            return false;
          } else {
            s.setItems(r);
            return true;
          }
        } catch (n) {
          try {
            console.warn("[Solid] routeDetailServerPills 异常,降级 vanilla:", n);
          } catch {}
          return false;
        }
      },
      routeHostHtml(t, r, n, s) {
        try {
          const i = window.SOLID_FLAGS;
          if (!i || !s || !i[s] || !t) {
            return false;
          }
          const l = r != null ? String(r) : "";
          if (n === "append") {
            t.insertAdjacentHTML("beforeend", l);
          } else if (n === "prepend") {
            t.insertAdjacentHTML("afterbegin", l);
          } else {
            t.innerHTML = l;
          }
          return true;
        } catch (i) {
          try {
            console.warn("[Solid] routeHostHtml 异常,降级 vanilla:", i);
          } catch {}
          return false;
        }
      }
    };
    window.PolarisSolid = e;
    try {
      console.log("[Solid] ready · version", e.version);
    } catch {}
  })();
})();