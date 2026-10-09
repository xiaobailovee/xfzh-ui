import { inject as Le, computed as c, ref as E, defineComponent as ee, provide as Ie, watch as we, onMounted as Pe, onBeforeUnmount as Be, openBlock as i, createElementBlock as d, renderSlot as Y, normalizeStyle as J, normalizeClass as r, unref as l, Fragment as re, renderList as ge, mergeProps as It, createCommentVNode as V, createBlock as ae, createElementVNode as T, withModifiers as ze, withDirectives as Ze, toDisplayString as W, vShow as ct, reactive as yt, nextTick as Te, createTextVNode as xe, createVNode as ce, withKeys as nt, withCtx as Ce, vModelText as zt, Teleport as Oe, resolveComponent as aa, Transition as rt, useSlots as Ue, toRef as Na, cloneVNode as In, resolveDynamicComponent as Ke, Comment as bl, Text as kl, getCurrentInstance as $o, shallowRef as Mo, markRaw as Co, normalizeProps as zo, guardReactiveProps as So, useId as xl, TransitionGroup as wl, createApp as vn, h as pn } from "vue";
const Ut = {
  prefix: "xf",
  theme: "system",
  size: "md",
  zIndex: 2e3,
  locale: "zh-CN"
}, $l = Symbol("xf-config");
function Qe() {
  const e = Le($l, null);
  return c(() => (e == null ? void 0 : e.value) ?? Ut);
}
const jt = E("light");
let Oa;
function hn(e) {
  var s, t;
  return e !== "system" ? e : typeof window > "u" ? "light" : (t = (s = window.matchMedia) == null ? void 0 : s.call(window, "(prefers-color-scheme: dark)")) != null && t.matches ? "dark" : "light";
}
function xa() {
  if (typeof document > "u") return jt.value;
  const e = document.documentElement.getAttribute("data-theme");
  if (e === "dark" || e === "light")
    return jt.value = e, e;
  const s = hn("system");
  return jt.value = s, s;
}
function En() {
  Oa || typeof document > "u" || typeof MutationObserver > "u" || (Oa = new MutationObserver(() => {
    xa();
  }), Oa.observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["data-theme"]
  }));
}
function Qa(e) {
  const s = hn(e);
  jt.value = s, !(typeof document > "u") && document.documentElement.setAttribute("data-theme", s);
}
const To = {
  locale: "en",
  empty: { description: "No data" },
  table: { emptyText: "No data", sumText: "Total" },
  pagination: {
    total: "{total} in total",
    pageSize: "{size} / page",
    goto: "Go to",
    page: "",
    prev: "Previous page",
    next: "Next page",
    jumper: "Page"
  },
  modal: { ok: "OK", cancel: "Cancel" },
  popconfirm: { title: "Are you sure?", confirm: "Confirm", cancel: "Cancel" },
  tour: { next: "Next", prev: "Previous", finish: "Done" },
  datePicker: { placeholder: "Select date", rangeSeparator: "to" },
  timePicker: { placeholder: "Select time" },
  transfer: { titles: ["List 1", "List 2"], filterPlaceholder: "Search" },
  select: { placeholder: "Please select", empty: "No match" },
  qrcode: { expired: "Expired", loading: "Loading", scanned: "Scanned", refresh: "Refresh" },
  confirm: { title: "Confirm", alertTitle: "Notice" }
}, wa = {
  locale: "zh-CN",
  empty: { description: "暂无数据" },
  table: { emptyText: "暂无数据", sumText: "合计" },
  pagination: {
    total: "共 {total} 条",
    pageSize: "{size} 条/页",
    goto: "前往",
    page: "页",
    prev: "上一页",
    next: "下一页",
    jumper: "页码"
  },
  modal: { ok: "确定", cancel: "取消" },
  popconfirm: { title: "确认执行该操作吗", confirm: "确认", cancel: "取消" },
  tour: { next: "下一步", prev: "上一步", finish: "完成" },
  datePicker: { placeholder: "选择日期", rangeSeparator: "至" },
  timePicker: { placeholder: "选择时间" },
  transfer: { titles: ["列表 1", "列表 2"], filterPlaceholder: "请输入搜索内容" },
  select: { placeholder: "请选择", empty: "无匹配项" },
  qrcode: { expired: "已过期", loading: "加载中", scanned: "已扫描", refresh: "刷新" },
  confirm: { title: "确认操作", alertTitle: "提示" }
}, Bo = {
  "zh-CN": wa,
  en: To
}, Ml = Symbol("xf-locale");
function Vo(e) {
  return e ? typeof e == "string" ? Bo[e] ?? wa : e : wa;
}
function Ao(e, s) {
  return e.replace(/\{(\w+)\}/g, (t, n) => String(s[n] ?? ""));
}
function Tt() {
  const e = Le(Ml, null), s = c(() => (e == null ? void 0 : e.value) ?? wa);
  function t(n, a) {
    const o = n.split(".");
    let u = s.value;
    for (const f of o)
      if (u && typeof u == "object" && f in u)
        u = u[f];
      else
        return n;
    return typeof u != "string" ? n : a ? Ao(u, a) : u;
  }
  return { locale: s, t };
}
const Lo = { class: "xf-config-provider" }, Ro = /* @__PURE__ */ ee({
  name: "XfConfigProvider",
  __name: "ConfigProvider",
  props: {
    prefix: { default: Ut.prefix },
    theme: { default: Ut.theme },
    size: { default: Ut.size },
    zIndex: { default: Ut.zIndex },
    locale: { default: "zh-CN" }
  },
  setup(e) {
    const s = e, t = c(() => ({
      prefix: s.prefix,
      theme: s.theme,
      size: s.size,
      zIndex: s.zIndex,
      locale: s.locale
    })), n = c(() => Vo(s.locale));
    Ie($l, t), Ie(Ml, n), we(
      () => s.theme,
      (u) => Qa(u ?? "system"),
      { immediate: !0 }
    );
    let a;
    function o() {
      s.theme === "system" && Qa("system");
    }
    return Pe(() => {
      a = window.matchMedia("(prefers-color-scheme: dark)"), a.addEventListener("change", o);
    }), Be(() => {
      a == null || a.removeEventListener("change", o);
    }), (u, f) => (i(), d("div", Lo, [
      Y(u.$slots, "default")
    ]));
  }
});
function se(e) {
  const s = Qe(), t = () => `${s.value.prefix}-${e}`, n = (f) => `${t()}__${f}`, a = (f) => `${t()}--${f}`, o = (f, v) => `${n(f)}--${v}`;
  function u(f, v) {
    return (arguments.length < 2 ? !0 : !!v) ? `is-${f}` : "";
  }
  return { b: t, e: n, m: a, em: o, is: u };
}
const mn = Symbol("xf-form"), Cl = Symbol("xf-form-item");
function zl(e) {
  if (!(e === void 0 || e === ""))
    return typeof e == "number" ? `${e}px` : e;
}
function Pn(e, s) {
  if (!(!e || !s))
    return s.split(".").reduce((t, n) => {
      if (t && typeof t == "object") return t[n];
    }, e);
}
function Do(e, s, t) {
  const n = s.split(".");
  let a = e;
  for (let o = 0; o < n.length - 1; o += 1) {
    const u = n[o], f = a[u];
    (!f || typeof f != "object") && (a[u] = {}), a = a[u];
  }
  a[n[n.length - 1]] = t;
}
function Ja(e) {
  if (Array.isArray(e)) return e.map(Ja);
  if (e && typeof e == "object") {
    const s = {};
    for (const [t, n] of Object.entries(e)) s[t] = Ja(n);
    return s;
  }
  return e;
}
function Xn(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
function Io(e) {
  return e.trigger ? Array.isArray(e.trigger) ? e.trigger : [e.trigger] : null;
}
function et(e, s) {
  return e.message || s;
}
async function Eo(e, s, t) {
  if (s.required && Xn(e)) return et(s, "此项为必填");
  if (Xn(e)) return;
  if (s.type === "email" && (typeof e != "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)))
    return et(s, "请输入有效的邮箱");
  if (s.type === "url" && (typeof e != "string" || !/^https?:\/\/\S+$/.test(e)))
    return et(s, "请输入有效的链接");
  if (s.type === "number" && typeof e != "number") return et(s, "请输入数字");
  if (s.type === "array" && !Array.isArray(e)) return et(s, "请选择");
  if (s.type === "string" && typeof e != "string") return et(s, "请输入文本");
  const n = typeof e == "string" || Array.isArray(e) ? e.length : void 0;
  if (s.len !== void 0 && n !== void 0 && n !== s.len)
    return et(s, `长度需要为 ${s.len}`);
  if (typeof e == "number") {
    if (s.min !== void 0 && e < s.min) return et(s, `不能小于 ${s.min}`);
    if (s.max !== void 0 && e > s.max) return et(s, `不能大于 ${s.max}`);
  } else if (n !== void 0) {
    if (s.min !== void 0 && n < s.min) return et(s, `不能少于 ${s.min}`);
    if (s.max !== void 0 && n > s.max) return et(s, `不能多于 ${s.max}`);
  }
  if (s.pattern && typeof e == "string" && !s.pattern.test(e))
    return et(s, "格式不正确");
  if (s.validator) {
    const a = await s.validator(e, t);
    if (a === !1) return et(s, "校验未通过");
    if (typeof a == "string" && a) return a;
  }
}
async function Po(e, s, t, n) {
  for (const a of s) {
    const o = Io(a);
    if (n && n !== "submit" && o && !o.includes(n)) continue;
    const u = await Eo(e, a, t);
    if (u) return u;
  }
}
function Hn(e) {
  return e ? Array.isArray(e) ? e : [e] : [];
}
function He(e) {
  const s = Qe(), t = Le(mn, null), n = Le(Cl, null), a = c(() => !!e.disabled || !!(t != null && t.disabled.value)), o = c(() => e.size ?? (t == null ? void 0 : t.size.value) ?? s.value.size), u = c(() => e.status || ((n == null ? void 0 : n.status.value) === "error" ? "error" : (n == null ? void 0 : n.status.value) === "success" ? "success" : ""));
  function f(v) {
    n == null || n.onControl(v);
  }
  return { disabled: a, size: o, status: u, notify: f };
}
function I(e, s) {
  return { name: e, viewBox: "0 0 24 24", nodes: s };
}
const Xo = {
  "arrow-up": I("arrow-up", [
    { tag: "path", attrs: { d: "m5 12 7-7 7 7" } },
    { tag: "path", attrs: { d: "M12 19V5" } }
  ]),
  "arrow-down": I("arrow-down", [
    { tag: "path", attrs: { d: "M12 5v14" } },
    { tag: "path", attrs: { d: "m19 12-7 7-7-7" } }
  ]),
  "arrow-left": I("arrow-left", [
    { tag: "path", attrs: { d: "m12 19-7-7 7-7" } },
    { tag: "path", attrs: { d: "M19 12H5" } }
  ]),
  "arrow-right": I("arrow-right", [
    { tag: "path", attrs: { d: "M5 12h14" } },
    { tag: "path", attrs: { d: "m12 5 7 7-7 7" } }
  ]),
  "arrow-up-left": I("arrow-up-left", [
    { tag: "path", attrs: { d: "M7 17V7h10" } },
    { tag: "path", attrs: { d: "M17 17 7 7" } }
  ]),
  "arrow-up-right": I("arrow-up-right", [
    { tag: "path", attrs: { d: "M7 7h10v10" } },
    { tag: "path", attrs: { d: "M7 17 17 7" } }
  ]),
  "arrow-down-left": I("arrow-down-left", [
    { tag: "path", attrs: { d: "M17 7 7 17" } },
    { tag: "path", attrs: { d: "M17 17H7V7" } }
  ]),
  "arrow-down-right": I("arrow-down-right", [
    { tag: "path", attrs: { d: "m7 7 10 10" } },
    { tag: "path", attrs: { d: "M17 7v10H7" } }
  ]),
  "chevron-up": I("chevron-up", [
    { tag: "path", attrs: { d: "m18 15-6-6-6 6" } }
  ]),
  "chevron-down": I("chevron-down", [
    { tag: "path", attrs: { d: "m6 9 6 6 6-6" } }
  ]),
  "chevron-left": I("chevron-left", [
    { tag: "path", attrs: { d: "m15 18-6-6 6-6" } }
  ]),
  "chevron-right": I("chevron-right", [
    { tag: "path", attrs: { d: "m9 18 6-6-6-6" } }
  ]),
  "chevrons-up": I("chevrons-up", [
    { tag: "path", attrs: { d: "m17 11-5-5-5 5" } },
    { tag: "path", attrs: { d: "m17 18-5-5-5 5" } }
  ]),
  "chevrons-down": I("chevrons-down", [
    { tag: "path", attrs: { d: "m7 6 5 5 5-5" } },
    { tag: "path", attrs: { d: "m7 13 5 5 5-5" } }
  ]),
  "chevrons-left": I("chevrons-left", [
    { tag: "path", attrs: { d: "m11 17-5-5 5-5" } },
    { tag: "path", attrs: { d: "m18 17-5-5 5-5" } }
  ]),
  "chevrons-right": I("chevrons-right", [
    { tag: "path", attrs: { d: "m6 17 5-5-5-5" } },
    { tag: "path", attrs: { d: "m13 17 5-5-5-5" } }
  ]),
  "corner-up-left": I("corner-up-left", [
    { tag: "polyline", attrs: { points: "9 14 4 9 9 4" } },
    { tag: "path", attrs: { d: "M20 20v-7a4 4 0 0 0-4-4H4" } }
  ]),
  "corner-up-right": I("corner-up-right", [
    { tag: "polyline", attrs: { points: "15 14 20 9 15 4" } },
    { tag: "path", attrs: { d: "M4 20v-7a4 4 0 0 1 4-4h12" } }
  ]),
  "move-up": I("move-up", [
    { tag: "path", attrs: { d: "M8 6L12 2L16 6" } },
    { tag: "path", attrs: { d: "M12 2V22" } }
  ]),
  "move-down": I("move-down", [
    { tag: "path", attrs: { d: "M8 18L12 22L16 18" } },
    { tag: "path", attrs: { d: "M12 2V22" } }
  ]),
  undo: I("undo", [
    { tag: "path", attrs: { d: "M9 14 4 9l5-5" } },
    { tag: "path", attrs: { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" } }
  ]),
  redo: I("redo", [
    { tag: "path", attrs: { d: "m15 14 5-5-5-5" } },
    { tag: "path", attrs: { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" } }
  ]),
  plus: I("plus", [
    { tag: "path", attrs: { d: "M5 12h14" } },
    { tag: "path", attrs: { d: "M12 5v14" } }
  ]),
  minus: I("minus", [
    { tag: "path", attrs: { d: "M5 12h14" } }
  ]),
  close: I("close", [
    { tag: "path", attrs: { d: "M18 6 6 18" } },
    { tag: "path", attrs: { d: "m6 6 12 12" } }
  ]),
  check: I("check", [
    { tag: "path", attrs: { d: "M20 6 9 17l-5-5" } }
  ]),
  search: I("search", [
    { tag: "circle", attrs: { cx: "11", cy: "11", r: "8" } },
    { tag: "path", attrs: { d: "m21 21-4.3-4.3" } }
  ]),
  pencil: I("pencil", [
    { tag: "path", attrs: { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" } },
    { tag: "path", attrs: { d: "m15 5 4 4" } }
  ]),
  trash: I("trash", [
    { tag: "path", attrs: { d: "M3 6h18" } },
    { tag: "path", attrs: { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" } },
    { tag: "path", attrs: { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" } },
    { tag: "line", attrs: { x1: "10", x2: "10", y1: "11", y2: "17" } },
    { tag: "line", attrs: { x1: "14", x2: "14", y1: "11", y2: "17" } }
  ]),
  copy: I("copy", [
    { tag: "rect", attrs: { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" } },
    { tag: "path", attrs: { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" } }
  ]),
  clipboard: I("clipboard", [
    { tag: "rect", attrs: { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" } },
    { tag: "path", attrs: { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" } }
  ]),
  paste: I("paste", [
    { tag: "path", attrs: { d: "M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z" } },
    { tag: "path", attrs: { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10" } },
    { tag: "path", attrs: { d: "m17 10 4 4-4 4" } }
  ]),
  save: I("save", [
    { tag: "path", attrs: { d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" } },
    { tag: "path", attrs: { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" } },
    { tag: "path", attrs: { d: "M7 3v4a1 1 0 0 0 1 1h7" } }
  ]),
  share: I("share", [
    { tag: "circle", attrs: { cx: "18", cy: "5", r: "3" } },
    { tag: "circle", attrs: { cx: "6", cy: "12", r: "3" } },
    { tag: "circle", attrs: { cx: "18", cy: "19", r: "3" } },
    { tag: "line", attrs: { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49" } },
    { tag: "line", attrs: { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49" } }
  ]),
  download: I("download", [
    { tag: "path", attrs: { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" } },
    { tag: "polyline", attrs: { points: "7 10 12 15 17 10" } },
    { tag: "line", attrs: { x1: "12", x2: "12", y1: "15", y2: "3" } }
  ]),
  upload: I("upload", [
    { tag: "path", attrs: { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" } },
    { tag: "polyline", attrs: { points: "17 8 12 3 7 8" } },
    { tag: "line", attrs: { x1: "12", x2: "12", y1: "3", y2: "15" } }
  ]),
  "refresh-cw": I("refresh-cw", [
    { tag: "path", attrs: { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" } },
    { tag: "path", attrs: { d: "M21 3v5h-5" } },
    { tag: "path", attrs: { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" } },
    { tag: "path", attrs: { d: "M8 16H3v5" } }
  ]),
  "rotate-ccw": I("rotate-ccw", [
    { tag: "path", attrs: { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" } },
    { tag: "path", attrs: { d: "M3 3v5h5" } }
  ]),
  "rotate-cw": I("rotate-cw", [
    { tag: "path", attrs: { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" } },
    { tag: "path", attrs: { d: "M21 3v5h-5" } }
  ]),
  filter: I("filter", [
    { tag: "polygon", attrs: { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" } }
  ]),
  settings: I("settings", [
    { tag: "path", attrs: { d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" } },
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "3" } }
  ]),
  sliders: I("sliders", [
    { tag: "line", attrs: { x1: "21", x2: "14", y1: "4", y2: "4" } },
    { tag: "line", attrs: { x1: "10", x2: "3", y1: "4", y2: "4" } },
    { tag: "line", attrs: { x1: "21", x2: "12", y1: "12", y2: "12" } },
    { tag: "line", attrs: { x1: "8", x2: "3", y1: "12", y2: "12" } },
    { tag: "line", attrs: { x1: "21", x2: "16", y1: "20", y2: "20" } },
    { tag: "line", attrs: { x1: "12", x2: "3", y1: "20", y2: "20" } },
    { tag: "line", attrs: { x1: "14", x2: "14", y1: "2", y2: "6" } },
    { tag: "line", attrs: { x1: "8", x2: "8", y1: "10", y2: "14" } },
    { tag: "line", attrs: { x1: "16", x2: "16", y1: "18", y2: "22" } }
  ]),
  more: I("more", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "1" } },
    { tag: "circle", attrs: { cx: "19", cy: "12", r: "1" } },
    { tag: "circle", attrs: { cx: "5", cy: "12", r: "1" } }
  ]),
  "more-vertical": I("more-vertical", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "1" } },
    { tag: "circle", attrs: { cx: "12", cy: "5", r: "1" } },
    { tag: "circle", attrs: { cx: "12", cy: "19", r: "1" } }
  ]),
  external: I("external", [
    { tag: "path", attrs: { d: "M15 3h6v6" } },
    { tag: "path", attrs: { d: "M10 14 21 3" } },
    { tag: "path", attrs: { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" } }
  ]),
  link: I("link", [
    { tag: "path", attrs: { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" } },
    { tag: "path", attrs: { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" } }
  ]),
  unlink: I("unlink", [
    { tag: "path", attrs: { d: "m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71" } },
    { tag: "path", attrs: { d: "m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71" } },
    { tag: "line", attrs: { x1: "8", x2: "8", y1: "2", y2: "5" } },
    { tag: "line", attrs: { x1: "2", x2: "5", y1: "8", y2: "8" } },
    { tag: "line", attrs: { x1: "16", x2: "16", y1: "19", y2: "22" } },
    { tag: "line", attrs: { x1: "19", x2: "22", y1: "16", y2: "16" } }
  ]),
  lock: I("lock", [
    { tag: "rect", attrs: { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" } },
    { tag: "path", attrs: { d: "M7 11V7a5 5 0 0 1 10 0v4" } }
  ]),
  unlock: I("unlock", [
    { tag: "rect", attrs: { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" } },
    { tag: "path", attrs: { d: "M7 11V7a5 5 0 0 1 9.9-1" } }
  ]),
  eye: I("eye", [
    { tag: "path", attrs: { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" } },
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "3" } }
  ]),
  "eye-off": I("eye-off", [
    { tag: "path", attrs: { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" } },
    { tag: "path", attrs: { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" } },
    { tag: "path", attrs: { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" } },
    { tag: "path", attrs: { d: "m2 2 20 20" } }
  ]),
  "zoom-in": I("zoom-in", [
    { tag: "circle", attrs: { cx: "11", cy: "11", r: "8" } },
    { tag: "line", attrs: { x1: "21", x2: "16.65", y1: "21", y2: "16.65" } },
    { tag: "line", attrs: { x1: "11", x2: "11", y1: "8", y2: "14" } },
    { tag: "line", attrs: { x1: "8", x2: "14", y1: "11", y2: "11" } }
  ]),
  "zoom-out": I("zoom-out", [
    { tag: "circle", attrs: { cx: "11", cy: "11", r: "8" } },
    { tag: "line", attrs: { x1: "21", x2: "16.65", y1: "21", y2: "16.65" } },
    { tag: "line", attrs: { x1: "8", x2: "14", y1: "11", y2: "11" } }
  ]),
  maximize: I("maximize", [
    { tag: "path", attrs: { d: "M8 3H5a2 2 0 0 0-2 2v3" } },
    { tag: "path", attrs: { d: "M21 8V5a2 2 0 0 0-2-2h-3" } },
    { tag: "path", attrs: { d: "M3 16v3a2 2 0 0 0 2 2h3" } },
    { tag: "path", attrs: { d: "M16 21h3a2 2 0 0 0 2-2v-3" } }
  ]),
  minimize: I("minimize", [
    { tag: "path", attrs: { d: "M8 3v3a2 2 0 0 1-2 2H3" } },
    { tag: "path", attrs: { d: "M21 8h-3a2 2 0 0 1-2-2V3" } },
    { tag: "path", attrs: { d: "M3 16h3a2 2 0 0 1 2 2v3" } },
    { tag: "path", attrs: { d: "M16 21v-3a2 2 0 0 1 2-2h3" } }
  ]),
  expand: I("expand", [
    { tag: "polyline", attrs: { points: "15 3 21 3 21 9" } },
    { tag: "polyline", attrs: { points: "9 21 3 21 3 15" } },
    { tag: "line", attrs: { x1: "21", x2: "14", y1: "3", y2: "10" } },
    { tag: "line", attrs: { x1: "3", x2: "10", y1: "21", y2: "14" } }
  ]),
  collapse: I("collapse", [
    { tag: "polyline", attrs: { points: "4 14 10 14 10 20" } },
    { tag: "polyline", attrs: { points: "20 10 14 10 14 4" } },
    { tag: "line", attrs: { x1: "14", x2: "21", y1: "10", y2: "3" } },
    { tag: "line", attrs: { x1: "3", x2: "10", y1: "21", y2: "14" } }
  ]),
  move: I("move", [
    { tag: "path", attrs: { d: "M12 2v20" } },
    { tag: "path", attrs: { d: "m15 19-3 3-3-3" } },
    { tag: "path", attrs: { d: "m19 9 3 3-3 3" } },
    { tag: "path", attrs: { d: "M2 12h20" } },
    { tag: "path", attrs: { d: "m5 9-3 3 3 3" } },
    { tag: "path", attrs: { d: "m9 5 3-3 3 3" } }
  ]),
  pin: I("pin", [
    { tag: "path", attrs: { d: "M12 17v5" } },
    { tag: "path", attrs: { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" } }
  ]),
  "pin-off": I("pin-off", [
    { tag: "path", attrs: { d: "M12 17v5" } },
    { tag: "path", attrs: { d: "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" } },
    { tag: "path", attrs: { d: "m2 2 20 20" } },
    { tag: "path", attrs: { d: "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" } }
  ]),
  scissors: I("scissors", [
    { tag: "circle", attrs: { cx: "6", cy: "6", r: "3" } },
    { tag: "path", attrs: { d: "M8.12 8.12 12 12" } },
    { tag: "path", attrs: { d: "M20 4 8.12 15.88" } },
    { tag: "circle", attrs: { cx: "6", cy: "18", r: "3" } },
    { tag: "path", attrs: { d: "M14.8 14.8 20 20" } }
  ]),
  replace: I("replace", [
    { tag: "path", attrs: { d: "M14 4a2 2 0 0 1 2-2" } },
    { tag: "path", attrs: { d: "M16 10a2 2 0 0 1-2-2" } },
    { tag: "path", attrs: { d: "M20 2a2 2 0 0 1 2 2" } },
    { tag: "path", attrs: { d: "M22 8a2 2 0 0 1-2 2" } },
    { tag: "path", attrs: { d: "m3 7 3 3 3-3" } },
    { tag: "path", attrs: { d: "M6 10V5a3 3 0 0 1 3-3h1" } },
    { tag: "rect", attrs: { x: "2", y: "14", width: "8", height: "8", rx: "2" } }
  ]),
  info: I("info", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
    { tag: "path", attrs: { d: "M12 16v-4" } },
    { tag: "path", attrs: { d: "M12 8h.01" } }
  ]),
  warning: I("warning", [
    { tag: "path", attrs: { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" } },
    { tag: "path", attrs: { d: "M12 9v4" } },
    { tag: "path", attrs: { d: "M12 17h.01" } }
  ]),
  success: I("success", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
    { tag: "path", attrs: { d: "m9 12 2 2 4-4" } }
  ]),
  error: I("error", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
    { tag: "path", attrs: { d: "m15 9-6 6" } },
    { tag: "path", attrs: { d: "m9 9 6 6" } }
  ]),
  "circle-alert": I("circle-alert", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
    { tag: "line", attrs: { x1: "12", x2: "12", y1: "8", y2: "12" } },
    { tag: "line", attrs: { x1: "12", x2: "12.01", y1: "16", y2: "16" } }
  ]),
  "circle-help": I("circle-help", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
    { tag: "path", attrs: { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" } },
    { tag: "path", attrs: { d: "M12 17h.01" } }
  ]),
  ban: I("ban", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
    { tag: "path", attrs: { d: "m4.9 4.9 14.2 14.2" } }
  ]),
  "badge-check": I("badge-check", [
    { tag: "path", attrs: { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" } },
    { tag: "path", attrs: { d: "m9 12 2 2 4-4" } }
  ]),
  shield: I("shield", [
    { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" } }
  ]),
  "shield-check": I("shield-check", [
    { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" } },
    { tag: "path", attrs: { d: "m9 12 2 2 4-4" } }
  ]),
  "shield-alert": I("shield-alert", [
    { tag: "path", attrs: { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" } },
    { tag: "path", attrs: { d: "M12 8v4" } },
    { tag: "path", attrs: { d: "M12 16h.01" } }
  ]),
  user: I("user", [
    { tag: "path", attrs: { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" } },
    { tag: "circle", attrs: { cx: "12", cy: "7", r: "4" } }
  ]),
  users: I("users", [
    { tag: "path", attrs: { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" } },
    { tag: "circle", attrs: { cx: "9", cy: "7", r: "4" } },
    { tag: "path", attrs: { d: "M22 21v-2a4 4 0 0 0-3-3.87" } },
    { tag: "path", attrs: { d: "M16 3.13a4 4 0 0 1 0 7.75" } }
  ]),
  "user-plus": I("user-plus", [
    { tag: "path", attrs: { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" } },
    { tag: "circle", attrs: { cx: "9", cy: "7", r: "4" } },
    { tag: "line", attrs: { x1: "19", x2: "19", y1: "8", y2: "14" } },
    { tag: "line", attrs: { x1: "22", x2: "16", y1: "11", y2: "11" } }
  ]),
  "user-minus": I("user-minus", [
    { tag: "path", attrs: { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" } },
    { tag: "circle", attrs: { cx: "9", cy: "7", r: "4" } },
    { tag: "line", attrs: { x1: "22", x2: "16", y1: "11", y2: "11" } }
  ]),
  "user-check": I("user-check", [
    { tag: "path", attrs: { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" } },
    { tag: "circle", attrs: { cx: "9", cy: "7", r: "4" } },
    { tag: "polyline", attrs: { points: "16 11 18 13 22 9" } }
  ]),
  "log-in": I("log-in", [
    { tag: "path", attrs: { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" } },
    { tag: "polyline", attrs: { points: "10 17 15 12 10 7" } },
    { tag: "line", attrs: { x1: "15", x2: "3", y1: "12", y2: "12" } }
  ]),
  "log-out": I("log-out", [
    { tag: "path", attrs: { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" } },
    { tag: "polyline", attrs: { points: "16 17 21 12 16 7" } },
    { tag: "line", attrs: { x1: "21", x2: "9", y1: "12", y2: "12" } }
  ]),
  key: I("key", [
    { tag: "path", attrs: { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" } },
    { tag: "path", attrs: { d: "m21 2-9.6 9.6" } },
    { tag: "circle", attrs: { cx: "7.5", cy: "15.5", r: "5.5" } }
  ]),
  fingerprint: I("fingerprint", [
    { tag: "path", attrs: { d: "M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" } },
    { tag: "path", attrs: { d: "M14 13.12c0 2.38 0 6.38-1 8.88" } },
    { tag: "path", attrs: { d: "M17.29 21.02c.12-.6.43-2.3.5-3.02" } },
    { tag: "path", attrs: { d: "M2 12a10 10 0 0 1 18-6" } },
    { tag: "path", attrs: { d: "M2 16h.01" } },
    { tag: "path", attrs: { d: "M21.8 16c.2-2 .131-5.354 0-6" } },
    { tag: "path", attrs: { d: "M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" } },
    { tag: "path", attrs: { d: "M8.65 22c.21-.66.45-1.32.57-2" } },
    { tag: "path", attrs: { d: "M9 6.8a6 6 0 0 1 9 5.2v2" } }
  ]),
  file: I("file", [
    { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" } },
    { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4" } }
  ]),
  "file-text": I("file-text", [
    { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" } },
    { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4" } },
    { tag: "path", attrs: { d: "M10 9H8" } },
    { tag: "path", attrs: { d: "M16 13H8" } },
    { tag: "path", attrs: { d: "M16 17H8" } }
  ]),
  "file-plus": I("file-plus", [
    { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" } },
    { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4" } },
    { tag: "path", attrs: { d: "M9 15h6" } },
    { tag: "path", attrs: { d: "M12 18v-6" } }
  ]),
  folder: I("folder", [
    { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" } }
  ]),
  "folder-open": I("folder-open", [
    { tag: "path", attrs: { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" } }
  ]),
  "folder-plus": I("folder-plus", [
    { tag: "path", attrs: { d: "M12 10v6" } },
    { tag: "path", attrs: { d: "M9 13h6" } },
    { tag: "path", attrs: { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" } }
  ]),
  image: I("image", [
    { tag: "rect", attrs: { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" } },
    { tag: "circle", attrs: { cx: "9", cy: "9", r: "2" } },
    { tag: "path", attrs: { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" } }
  ]),
  images: I("images", [
    { tag: "path", attrs: { d: "M18 22H4a2 2 0 0 1-2-2V6" } },
    { tag: "path", attrs: { d: "m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18" } },
    { tag: "circle", attrs: { cx: "12", cy: "8", r: "2" } },
    { tag: "rect", attrs: { width: "16", height: "16", x: "6", y: "2", rx: "2" } }
  ]),
  paperclip: I("paperclip", [
    { tag: "path", attrs: { d: "M13.234 20.252 21 12.3" } },
    { tag: "path", attrs: { d: "m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486" } }
  ]),
  inbox: I("inbox", [
    { tag: "polyline", attrs: { points: "22 12 16 12 14 15 10 15 8 12 2 12" } },
    { tag: "path", attrs: { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" } }
  ]),
  archive: I("archive", [
    { tag: "rect", attrs: { width: "20", height: "5", x: "2", y: "3", rx: "1" } },
    { tag: "path", attrs: { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" } },
    { tag: "path", attrs: { d: "M10 12h4" } }
  ]),
  book: I("book", [
    { tag: "path", attrs: { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" } }
  ]),
  "book-open": I("book-open", [
    { tag: "path", attrs: { d: "M12 7v14" } },
    { tag: "path", attrs: { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" } }
  ]),
  bookmark: I("bookmark", [
    { tag: "path", attrs: { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" } }
  ]),
  "clipboard-list": I("clipboard-list", [
    { tag: "rect", attrs: { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" } },
    { tag: "path", attrs: { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" } },
    { tag: "path", attrs: { d: "M12 11h4" } },
    { tag: "path", attrs: { d: "M12 16h4" } },
    { tag: "path", attrs: { d: "M8 11h.01" } },
    { tag: "path", attrs: { d: "M8 16h.01" } }
  ]),
  mail: I("mail", [
    { tag: "rect", attrs: { width: "20", height: "16", x: "2", y: "4", rx: "2" } },
    { tag: "path", attrs: { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" } }
  ]),
  "mail-open": I("mail-open", [
    { tag: "path", attrs: { d: "M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" } },
    { tag: "path", attrs: { d: "m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" } }
  ]),
  "message-square": I("message-square", [
    { tag: "path", attrs: { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" } }
  ]),
  "message-circle": I("message-circle", [
    { tag: "path", attrs: { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" } }
  ]),
  phone: I("phone", [
    { tag: "path", attrs: { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" } }
  ]),
  "phone-call": I("phone-call", [
    { tag: "path", attrs: { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" } },
    { tag: "path", attrs: { d: "M14.05 2a9 9 0 0 1 8 7.94" } },
    { tag: "path", attrs: { d: "M14.05 6A5 5 0 0 1 18 10" } }
  ]),
  send: I("send", [
    { tag: "path", attrs: { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" } },
    { tag: "path", attrs: { d: "m21.854 2.147-10.94 10.939" } }
  ]),
  bell: I("bell", [
    { tag: "path", attrs: { d: "M10.268 21a2 2 0 0 0 3.464 0" } },
    { tag: "path", attrs: { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" } }
  ]),
  "bell-off": I("bell-off", [
    { tag: "path", attrs: { d: "M10.268 21a2 2 0 0 0 3.464 0" } },
    { tag: "path", attrs: { d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742" } },
    { tag: "path", attrs: { d: "m2 2 20 20" } },
    { tag: "path", attrs: { d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05" } }
  ]),
  "at-sign": I("at-sign", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "4" } },
    { tag: "path", attrs: { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" } }
  ]),
  play: I("play", [
    { tag: "polygon", attrs: { points: "6 3 20 12 6 21 6 3" } }
  ]),
  pause: I("pause", [
    { tag: "rect", attrs: { x: "14", y: "4", width: "4", height: "16", rx: "1" } },
    { tag: "rect", attrs: { x: "6", y: "4", width: "4", height: "16", rx: "1" } }
  ]),
  square: I("square", [
    { tag: "rect", attrs: { width: "18", height: "18", x: "3", y: "3", rx: "2" } }
  ]),
  "skip-back": I("skip-back", [
    { tag: "polygon", attrs: { points: "19 20 9 12 19 4 19 20" } },
    { tag: "line", attrs: { x1: "5", x2: "5", y1: "19", y2: "5" } }
  ]),
  "skip-forward": I("skip-forward", [
    { tag: "polygon", attrs: { points: "5 4 15 12 5 20 5 4" } },
    { tag: "line", attrs: { x1: "19", x2: "19", y1: "5", y2: "19" } }
  ]),
  rewind: I("rewind", [
    { tag: "polygon", attrs: { points: "11 19 2 12 11 5 11 19" } },
    { tag: "polygon", attrs: { points: "22 19 13 12 22 5 22 19" } }
  ]),
  "fast-forward": I("fast-forward", [
    { tag: "polygon", attrs: { points: "13 19 22 12 13 5 13 19" } },
    { tag: "polygon", attrs: { points: "2 19 11 12 2 5 2 19" } }
  ]),
  volume: I("volume", [
    { tag: "path", attrs: { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" } },
    { tag: "path", attrs: { d: "M16 9a5 5 0 0 1 0 6" } },
    { tag: "path", attrs: { d: "M19.364 18.364a9 9 0 0 0 0-12.728" } }
  ]),
  "volume-x": I("volume-x", [
    { tag: "path", attrs: { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" } },
    { tag: "line", attrs: { x1: "22", x2: "16", y1: "9", y2: "15" } },
    { tag: "line", attrs: { x1: "16", x2: "22", y1: "9", y2: "15" } }
  ]),
  mic: I("mic", [
    { tag: "path", attrs: { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" } },
    { tag: "path", attrs: { d: "M19 10v2a7 7 0 0 1-14 0v-2" } },
    { tag: "line", attrs: { x1: "12", x2: "12", y1: "19", y2: "22" } }
  ]),
  "mic-off": I("mic-off", [
    { tag: "line", attrs: { x1: "2", x2: "22", y1: "2", y2: "22" } },
    { tag: "path", attrs: { d: "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2" } },
    { tag: "path", attrs: { d: "M5 10v2a7 7 0 0 0 12 5" } },
    { tag: "path", attrs: { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33" } },
    { tag: "path", attrs: { d: "M9 9v3a3 3 0 0 0 5.12 2.12" } },
    { tag: "line", attrs: { x1: "12", x2: "12", y1: "19", y2: "22" } }
  ]),
  camera: I("camera", [
    { tag: "path", attrs: { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" } },
    { tag: "circle", attrs: { cx: "12", cy: "13", r: "3" } }
  ]),
  video: I("video", [
    { tag: "path", attrs: { d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" } },
    { tag: "rect", attrs: { x: "2", y: "6", width: "14", height: "12", rx: "2" } }
  ]),
  film: I("film", [
    { tag: "rect", attrs: { width: "18", height: "18", x: "3", y: "3", rx: "2" } },
    { tag: "path", attrs: { d: "M7 3v18" } },
    { tag: "path", attrs: { d: "M3 7.5h4" } },
    { tag: "path", attrs: { d: "M3 12h18" } },
    { tag: "path", attrs: { d: "M3 16.5h4" } },
    { tag: "path", attrs: { d: "M17 3v18" } },
    { tag: "path", attrs: { d: "M17 7.5h4" } },
    { tag: "path", attrs: { d: "M17 16.5h4" } }
  ]),
  music: I("music", [
    { tag: "path", attrs: { d: "M9 18V5l12-2v13" } },
    { tag: "circle", attrs: { cx: "6", cy: "18", r: "3" } },
    { tag: "circle", attrs: { cx: "18", cy: "16", r: "3" } }
  ]),
  headphones: I("headphones", [
    { tag: "path", attrs: { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" } }
  ]),
  home: I("home", [
    { tag: "path", attrs: { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" } },
    { tag: "path", attrs: { d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" } }
  ]),
  menu: I("menu", [
    { tag: "line", attrs: { x1: "4", x2: "20", y1: "12", y2: "12" } },
    { tag: "line", attrs: { x1: "4", x2: "20", y1: "6", y2: "6" } },
    { tag: "line", attrs: { x1: "4", x2: "20", y1: "18", y2: "18" } }
  ]),
  "layout-grid": I("layout-grid", [
    { tag: "rect", attrs: { width: "7", height: "7", x: "3", y: "3", rx: "1" } },
    { tag: "rect", attrs: { width: "7", height: "7", x: "14", y: "3", rx: "1" } },
    { tag: "rect", attrs: { width: "7", height: "7", x: "14", y: "14", rx: "1" } },
    { tag: "rect", attrs: { width: "7", height: "7", x: "3", y: "14", rx: "1" } }
  ]),
  "layout-list": I("layout-list", [
    { tag: "rect", attrs: { width: "7", height: "7", x: "3", y: "3", rx: "1" } },
    { tag: "rect", attrs: { width: "7", height: "7", x: "3", y: "14", rx: "1" } },
    { tag: "path", attrs: { d: "M14 4h7" } },
    { tag: "path", attrs: { d: "M14 9h7" } },
    { tag: "path", attrs: { d: "M14 15h7" } },
    { tag: "path", attrs: { d: "M14 20h7" } }
  ]),
  list: I("list", [
    { tag: "path", attrs: { d: "M3 12h.01" } },
    { tag: "path", attrs: { d: "M3 18h.01" } },
    { tag: "path", attrs: { d: "M3 6h.01" } },
    { tag: "path", attrs: { d: "M8 12h13" } },
    { tag: "path", attrs: { d: "M8 18h13" } },
    { tag: "path", attrs: { d: "M8 6h13" } }
  ]),
  "list-ordered": I("list-ordered", [
    { tag: "path", attrs: { d: "M10 12h11" } },
    { tag: "path", attrs: { d: "M10 18h11" } },
    { tag: "path", attrs: { d: "M10 6h11" } },
    { tag: "path", attrs: { d: "M4 10h2" } },
    { tag: "path", attrs: { d: "M4 6h1v4" } },
    { tag: "path", attrs: { d: "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" } }
  ]),
  "panel-left": I("panel-left", [
    { tag: "rect", attrs: { width: "18", height: "18", x: "3", y: "3", rx: "2" } },
    { tag: "path", attrs: { d: "M9 3v18" } }
  ]),
  columns: I("columns", [
    { tag: "rect", attrs: { width: "18", height: "18", x: "3", y: "3", rx: "2" } },
    { tag: "path", attrs: { d: "M12 3v18" } }
  ]),
  "app-window": I("app-window", [
    { tag: "rect", attrs: { x: "2", y: "4", width: "20", height: "16", rx: "2" } },
    { tag: "path", attrs: { d: "M10 4v4" } },
    { tag: "path", attrs: { d: "M2 8h20" } },
    { tag: "path", attrs: { d: "M6 4v4" } }
  ]),
  calendar: I("calendar", [
    { tag: "path", attrs: { d: "M8 2v4" } },
    { tag: "path", attrs: { d: "M16 2v4" } },
    { tag: "rect", attrs: { width: "18", height: "18", x: "3", y: "4", rx: "2" } },
    { tag: "path", attrs: { d: "M3 10h18" } }
  ]),
  "calendar-days": I("calendar-days", [
    { tag: "path", attrs: { d: "M8 2v4" } },
    { tag: "path", attrs: { d: "M16 2v4" } },
    { tag: "rect", attrs: { width: "18", height: "18", x: "3", y: "4", rx: "2" } },
    { tag: "path", attrs: { d: "M3 10h18" } },
    { tag: "path", attrs: { d: "M8 14h.01" } },
    { tag: "path", attrs: { d: "M12 14h.01" } },
    { tag: "path", attrs: { d: "M16 14h.01" } },
    { tag: "path", attrs: { d: "M8 18h.01" } },
    { tag: "path", attrs: { d: "M12 18h.01" } },
    { tag: "path", attrs: { d: "M16 18h.01" } }
  ]),
  clock: I("clock", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
    { tag: "polyline", attrs: { points: "12 6 12 12 16 14" } }
  ]),
  history: I("history", [
    { tag: "path", attrs: { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" } },
    { tag: "path", attrs: { d: "M3 3v5h5" } },
    { tag: "path", attrs: { d: "M12 7v5l4 2" } }
  ]),
  timer: I("timer", [
    { tag: "line", attrs: { x1: "10", x2: "14", y1: "2", y2: "2" } },
    { tag: "line", attrs: { x1: "12", x2: "15", y1: "14", y2: "11" } },
    { tag: "circle", attrs: { cx: "12", cy: "14", r: "8" } }
  ]),
  hourglass: I("hourglass", [
    { tag: "path", attrs: { d: "M5 22h14" } },
    { tag: "path", attrs: { d: "M5 2h14" } },
    { tag: "path", attrs: { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" } },
    { tag: "path", attrs: { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" } }
  ]),
  heart: I("heart", [
    { tag: "path", attrs: { d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" } }
  ]),
  "heart-off": I("heart-off", [
    { tag: "line", attrs: { x1: "2", y1: "2", x2: "22", y2: "22" } },
    { tag: "path", attrs: { d: "M16.5 16.5 12 21l-7-7c-1.5-1.45-3-3.2-3-5.5a5.5 5.5 0 0 1 2.14-4.35" } },
    { tag: "path", attrs: { d: "M8.76 3.1c1.15.22 2.13.78 3.24 1.9 1.5-1.5 2.74-2 4.5-2A5.5 5.5 0 0 1 22 8.5c0 2.12-1.3 3.78-2.67 5.17" } }
  ]),
  star: I("star", [
    { tag: "path", attrs: { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" } }
  ]),
  "shopping-cart": I("shopping-cart", [
    { tag: "circle", attrs: { cx: "8", cy: "21", r: "1" } },
    { tag: "circle", attrs: { cx: "19", cy: "21", r: "1" } },
    { tag: "path", attrs: { d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" } }
  ]),
  "shopping-bag": I("shopping-bag", [
    { tag: "path", attrs: { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" } },
    { tag: "path", attrs: { d: "M3 6h18" } },
    { tag: "path", attrs: { d: "M16 10a4 4 0 0 1-8 0" } }
  ]),
  "credit-card": I("credit-card", [
    { tag: "rect", attrs: { width: "20", height: "14", x: "2", y: "5", rx: "2" } },
    { tag: "line", attrs: { x1: "2", x2: "22", y1: "10", y2: "10" } }
  ]),
  tag: I("tag", [
    { tag: "path", attrs: { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" } },
    { tag: "circle", attrs: { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" } }
  ]),
  gift: I("gift", [
    { tag: "rect", attrs: { x: "3", y: "8", width: "18", height: "4", rx: "1" } },
    { tag: "path", attrs: { d: "M12 8v13" } },
    { tag: "path", attrs: { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" } },
    { tag: "path", attrs: { d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" } }
  ]),
  wallet: I("wallet", [
    { tag: "path", attrs: { d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" } },
    { tag: "path", attrs: { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" } }
  ]),
  percent: I("percent", [
    { tag: "line", attrs: { x1: "19", x2: "5", y1: "5", y2: "19" } },
    { tag: "circle", attrs: { cx: "6.5", cy: "6.5", r: "2.5" } },
    { tag: "circle", attrs: { cx: "17.5", cy: "17.5", r: "2.5" } }
  ]),
  monitor: I("monitor", [
    { tag: "rect", attrs: { width: "20", height: "14", x: "2", y: "3", rx: "2" } },
    { tag: "line", attrs: { x1: "8", x2: "16", y1: "21", y2: "21" } },
    { tag: "line", attrs: { x1: "12", x2: "12", y1: "17", y2: "21" } }
  ]),
  smartphone: I("smartphone", [
    { tag: "rect", attrs: { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2" } },
    { tag: "path", attrs: { d: "M12 18h.01" } }
  ]),
  tablet: I("tablet", [
    { tag: "rect", attrs: { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2" } },
    { tag: "line", attrs: { x1: "12", x2: "12.01", y1: "18", y2: "18" } }
  ]),
  laptop: I("laptop", [
    { tag: "path", attrs: { d: "M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" } }
  ]),
  wifi: I("wifi", [
    { tag: "path", attrs: { d: "M12 20h.01" } },
    { tag: "path", attrs: { d: "M2 8.82a15 15 0 0 1 20 0" } },
    { tag: "path", attrs: { d: "M5 12.859a10 10 0 0 1 14 0" } },
    { tag: "path", attrs: { d: "M8.5 16.429a5 5 0 0 1 7 0" } }
  ]),
  "wifi-off": I("wifi-off", [
    { tag: "path", attrs: { d: "M12 20h.01" } },
    { tag: "path", attrs: { d: "M8.5 16.429a5 5 0 0 1 7 0" } },
    { tag: "path", attrs: { d: "M5 12.859a10 10 0 0 1 5.17-2.69" } },
    { tag: "path", attrs: { d: "M19 12.859a10 10 0 0 0-2.007-1.523" } },
    { tag: "path", attrs: { d: "M2 8.82a15 15 0 0 1 4.177-2.643" } },
    { tag: "path", attrs: { d: "M22 8.82a15 15 0 0 0-11.288-3.764" } },
    { tag: "path", attrs: { d: "m2 2 20 20" } }
  ]),
  bluetooth: I("bluetooth", [
    { tag: "path", attrs: { d: "m7 7 10 10-5 5V2l5 5L7 17" } }
  ]),
  battery: I("battery", [
    { tag: "rect", attrs: { width: "16", height: "10", x: "2", y: "7", rx: "2", ry: "2" } },
    { tag: "line", attrs: { x1: "22", x2: "22", y1: "11", y2: "13" } }
  ]),
  "battery-charging": I("battery-charging", [
    { tag: "path", attrs: { d: "M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" } },
    { tag: "path", attrs: { d: "M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1" } },
    { tag: "path", attrs: { d: "m11 7-3 5h4l-3 5" } },
    { tag: "line", attrs: { x1: "22", x2: "22", y1: "11", y2: "13" } }
  ]),
  printer: I("printer", [
    { tag: "path", attrs: { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" } },
    { tag: "path", attrs: { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" } },
    { tag: "rect", attrs: { x: "6", y: "14", width: "12", height: "8", rx: "1" } }
  ]),
  cpu: I("cpu", [
    { tag: "rect", attrs: { width: "16", height: "16", x: "4", y: "4", rx: "2" } },
    { tag: "rect", attrs: { width: "6", height: "6", x: "9", y: "9", rx: "1" } },
    { tag: "path", attrs: { d: "M15 2v2" } },
    { tag: "path", attrs: { d: "M15 20v2" } },
    { tag: "path", attrs: { d: "M2 15h2" } },
    { tag: "path", attrs: { d: "M2 9h2" } },
    { tag: "path", attrs: { d: "M20 15h2" } },
    { tag: "path", attrs: { d: "M20 9h2" } },
    { tag: "path", attrs: { d: "M9 2v2" } },
    { tag: "path", attrs: { d: "M9 20v2" } }
  ]),
  database: I("database", [
    { tag: "path", attrs: { d: "M3 5V19A9 3 0 0 0 21 19V5" } },
    { tag: "path", attrs: { d: "M3 12A9 3 0 0 0 21 12" } }
  ]),
  server: I("server", [
    { tag: "rect", attrs: { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2" } },
    { tag: "rect", attrs: { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2" } },
    { tag: "line", attrs: { x1: "6", x2: "6.01", y1: "6", y2: "6" } },
    { tag: "line", attrs: { x1: "6", x2: "6.01", y1: "18", y2: "18" } }
  ]),
  globe: I("globe", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
    { tag: "path", attrs: { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" } },
    { tag: "path", attrs: { d: "M2 12h20" } }
  ]),
  "map-pin": I("map-pin", [
    { tag: "path", attrs: { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" } },
    { tag: "circle", attrs: { cx: "12", cy: "10", r: "3" } }
  ]),
  map: I("map", [
    { tag: "path", attrs: { d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" } },
    { tag: "path", attrs: { d: "M15 5.764v15" } },
    { tag: "path", attrs: { d: "M9 3.236v15" } }
  ]),
  compass: I("compass", [
    { tag: "path", attrs: { d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" } },
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } }
  ]),
  type: I("type", [
    { tag: "polyline", attrs: { points: "4 7 4 4 20 4 20 7" } },
    { tag: "line", attrs: { x1: "9", x2: "15", y1: "20", y2: "20" } },
    { tag: "line", attrs: { x1: "12", x2: "12", y1: "4", y2: "20" } }
  ]),
  bold: I("bold", [
    { tag: "path", attrs: { d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" } }
  ]),
  italic: I("italic", [
    { tag: "line", attrs: { x1: "19", x2: "10", y1: "4", y2: "4" } },
    { tag: "line", attrs: { x1: "14", x2: "5", y1: "20", y2: "20" } },
    { tag: "line", attrs: { x1: "15", x2: "9", y1: "4", y2: "20" } }
  ]),
  underline: I("underline", [
    { tag: "path", attrs: { d: "M6 4v6a6 6 0 0 0 12 0V4" } },
    { tag: "line", attrs: { x1: "4", x2: "20", y1: "20", y2: "20" } }
  ]),
  strikethrough: I("strikethrough", [
    { tag: "path", attrs: { d: "M16 4H9a3 3 0 0 0-2.83 4" } },
    { tag: "path", attrs: { d: "M14 12a4 4 0 0 1 0 8H6" } },
    { tag: "line", attrs: { x1: "4", x2: "20", y1: "12", y2: "12" } }
  ]),
  "align-left": I("align-left", [
    { tag: "path", attrs: { d: "M15 12H3" } },
    { tag: "path", attrs: { d: "M17 18H3" } },
    { tag: "path", attrs: { d: "M21 6H3" } }
  ]),
  "align-center": I("align-center", [
    { tag: "path", attrs: { d: "M17 12H7" } },
    { tag: "path", attrs: { d: "M19 18H5" } },
    { tag: "path", attrs: { d: "M21 6H3" } }
  ]),
  "align-right": I("align-right", [
    { tag: "path", attrs: { d: "M21 12H9" } },
    { tag: "path", attrs: { d: "M21 18H7" } },
    { tag: "path", attrs: { d: "M21 6H3" } }
  ]),
  "align-justify": I("align-justify", [
    { tag: "path", attrs: { d: "M3 12h18" } },
    { tag: "path", attrs: { d: "M3 18h18" } },
    { tag: "path", attrs: { d: "M3 6h18" } }
  ]),
  quote: I("quote", [
    { tag: "path", attrs: { d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" } },
    { tag: "path", attrs: { d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" } }
  ]),
  sun: I("sun", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "4" } },
    { tag: "path", attrs: { d: "M12 2v2" } },
    { tag: "path", attrs: { d: "M12 20v2" } },
    { tag: "path", attrs: { d: "m4.93 4.93 1.41 1.41" } },
    { tag: "path", attrs: { d: "m17.66 17.66 1.41 1.41" } },
    { tag: "path", attrs: { d: "M2 12h2" } },
    { tag: "path", attrs: { d: "M20 12h2" } },
    { tag: "path", attrs: { d: "m6.34 17.66-1.41 1.41" } },
    { tag: "path", attrs: { d: "m19.07 4.93-1.41 1.41" } }
  ]),
  moon: I("moon", [
    { tag: "path", attrs: { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" } }
  ]),
  cloud: I("cloud", [
    { tag: "path", attrs: { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" } }
  ]),
  "cloud-rain": I("cloud-rain", [
    { tag: "path", attrs: { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" } },
    { tag: "path", attrs: { d: "M16 14v6" } },
    { tag: "path", attrs: { d: "M8 14v6" } },
    { tag: "path", attrs: { d: "M12 16v6" } }
  ]),
  "cloud-sun": I("cloud-sun", [
    { tag: "path", attrs: { d: "M12 2v2" } },
    { tag: "path", attrs: { d: "m4.93 4.93 1.41 1.41" } },
    { tag: "path", attrs: { d: "M20 12h2" } },
    { tag: "path", attrs: { d: "m19.07 4.93-1.41 1.41" } },
    { tag: "path", attrs: { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128" } },
    { tag: "path", attrs: { d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" } }
  ]),
  snowflake: I("snowflake", [
    { tag: "path", attrs: { d: "m10 20-1.25-2.5L6 18" } },
    { tag: "path", attrs: { d: "M10 4 8.75 6.5 6 6" } },
    { tag: "path", attrs: { d: "m14 20 1.25-2.5L18 18" } },
    { tag: "path", attrs: { d: "m14 4 1.25 2.5L18 6" } },
    { tag: "path", attrs: { d: "m17 21-3-6h-4" } },
    { tag: "path", attrs: { d: "m17 3-3 6 1.5 3" } },
    { tag: "path", attrs: { d: "M2 12h6.5L10 9" } },
    { tag: "path", attrs: { d: "m20 10-1.5 2 1.5 2" } },
    { tag: "path", attrs: { d: "M22 12h-6.5L14 15" } },
    { tag: "path", attrs: { d: "m4 10 1.5 2L4 14" } },
    { tag: "path", attrs: { d: "m7 21 3-6-1.5-3" } },
    { tag: "path", attrs: { d: "m7 3 3 6h4" } }
  ]),
  zap: I("zap", [
    { tag: "path", attrs: { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" } }
  ]),
  flame: I("flame", [
    { tag: "path", attrs: { d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" } }
  ]),
  droplet: I("droplet", [
    { tag: "path", attrs: { d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" } }
  ]),
  leaf: I("leaf", [
    { tag: "path", attrs: { d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" } },
    { tag: "path", attrs: { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" } }
  ]),
  sparkles: I("sparkles", [
    { tag: "path", attrs: { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" } },
    { tag: "path", attrs: { d: "M20 3v4" } },
    { tag: "path", attrs: { d: "M22 5h-4" } },
    { tag: "path", attrs: { d: "M4 17v2" } },
    { tag: "path", attrs: { d: "M5 18H3" } }
  ]),
  code: I("code", [
    { tag: "polyline", attrs: { points: "16 18 22 12 16 6" } },
    { tag: "polyline", attrs: { points: "8 6 2 12 8 18" } }
  ]),
  "code-xml": I("code-xml", [
    { tag: "path", attrs: { d: "m18 16 4-4-4-4" } },
    { tag: "path", attrs: { d: "m6 8-4 4 4 4" } },
    { tag: "path", attrs: { d: "m14.5 4-5 16" } }
  ]),
  terminal: I("terminal", [
    { tag: "polyline", attrs: { points: "4 17 10 11 4 5" } },
    { tag: "line", attrs: { x1: "12", x2: "20", y1: "19", y2: "19" } }
  ]),
  bug: I("bug", [
    { tag: "path", attrs: { d: "m8 2 1.88 1.88" } },
    { tag: "path", attrs: { d: "M14.12 3.88 16 2" } },
    { tag: "path", attrs: { d: "M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" } },
    { tag: "path", attrs: { d: "M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" } },
    { tag: "path", attrs: { d: "M12 20v-9" } },
    { tag: "path", attrs: { d: "M6.53 9C4.6 8.8 3 7.1 3 5" } },
    { tag: "path", attrs: { d: "M6 13H2" } },
    { tag: "path", attrs: { d: "M3 21c0-2.1 1.7-3.9 3.8-4" } },
    { tag: "path", attrs: { d: "M20.97 5c0 2.1-1.6 3.8-3.5 4" } },
    { tag: "path", attrs: { d: "M22 13h-4" } },
    { tag: "path", attrs: { d: "M17.2 17c2.1.1 3.8 1.9 3.8 4" } }
  ]),
  "git-branch": I("git-branch", [
    { tag: "line", attrs: { x1: "6", x2: "6", y1: "3", y2: "15" } },
    { tag: "circle", attrs: { cx: "18", cy: "6", r: "3" } },
    { tag: "circle", attrs: { cx: "6", cy: "18", r: "3" } },
    { tag: "path", attrs: { d: "M18 9a9 9 0 0 1-9 9" } }
  ]),
  "git-commit": I("git-commit", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "3" } },
    { tag: "line", attrs: { x1: "3", x2: "9", y1: "12", y2: "12" } },
    { tag: "line", attrs: { x1: "15", x2: "21", y1: "12", y2: "12" } }
  ]),
  package: I("package", [
    { tag: "path", attrs: { d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" } },
    { tag: "path", attrs: { d: "M12 22V12" } },
    { tag: "path", attrs: { d: "m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" } },
    { tag: "path", attrs: { d: "m7.5 4.27 9 5.15" } }
  ]),
  box: I("box", [
    { tag: "path", attrs: { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" } },
    { tag: "path", attrs: { d: "m3.3 7 8.7 5 8.7-5" } },
    { tag: "path", attrs: { d: "M12 22V12" } }
  ]),
  layers: I("layers", [
    { tag: "path", attrs: { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" } },
    { tag: "path", attrs: { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" } },
    { tag: "path", attrs: { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" } }
  ]),
  puzzle: I("puzzle", [
    { tag: "path", attrs: { d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" } }
  ]),
  flask: I("flask", [
    { tag: "path", attrs: { d: "M10 2v7.31" } },
    { tag: "path", attrs: { d: "M14 9.3V2" } },
    { tag: "path", attrs: { d: "M8.5 2h7" } },
    { tag: "path", attrs: { d: "M14 9.3a6.5 6.5 0 1 1-4 0" } },
    { tag: "path", attrs: { d: "M5.52 16h12.96" } }
  ]),
  component: I("component", [
    { tag: "path", attrs: { d: "M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" } },
    { tag: "path", attrs: { d: "M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z" } },
    { tag: "path", attrs: { d: "M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z" } },
    { tag: "path", attrs: { d: "M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" } }
  ]),
  palette: I("palette", [
    { tag: "circle", attrs: { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor" } },
    { tag: "circle", attrs: { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor" } },
    { tag: "circle", attrs: { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor" } },
    { tag: "circle", attrs: { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor" } },
    { tag: "path", attrs: { d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" } }
  ]),
  brush: I("brush", [
    { tag: "path", attrs: { d: "m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" } },
    { tag: "path", attrs: { d: "M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" } }
  ]),
  pipette: I("pipette", [
    { tag: "path", attrs: { d: "m2 22 1-1h3l9-9" } },
    { tag: "path", attrs: { d: "M3 21v-3l9-9" } },
    { tag: "path", attrs: { d: "m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" } }
  ]),
  "wand-sparkles": I("wand-sparkles", [
    { tag: "path", attrs: { d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" } },
    { tag: "path", attrs: { d: "m14 7 3 3" } },
    { tag: "path", attrs: { d: "M5 6v4" } },
    { tag: "path", attrs: { d: "M19 14v4" } },
    { tag: "path", attrs: { d: "M10 2v2" } },
    { tag: "path", attrs: { d: "M7 8H3" } },
    { tag: "path", attrs: { d: "M21 16h-4" } },
    { tag: "path", attrs: { d: "M11 3H9" } }
  ]),
  wrench: I("wrench", [
    { tag: "path", attrs: { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" } }
  ]),
  hammer: I("hammer", [
    { tag: "path", attrs: { d: "m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9" } },
    { tag: "path", attrs: { d: "m18 15 4-4" } },
    { tag: "path", attrs: { d: "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" } }
  ]),
  lightbulb: I("lightbulb", [
    { tag: "path", attrs: { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" } },
    { tag: "path", attrs: { d: "M9 18h6" } },
    { tag: "path", attrs: { d: "M10 22h4" } }
  ]),
  flag: I("flag", [
    { tag: "path", attrs: { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" } },
    { tag: "line", attrs: { x1: "4", x2: "4", y1: "22", y2: "15" } }
  ]),
  award: I("award", [
    { tag: "path", attrs: { d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" } },
    { tag: "circle", attrs: { cx: "12", cy: "8", r: "6" } }
  ]),
  trophy: I("trophy", [
    { tag: "path", attrs: { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6" } },
    { tag: "path", attrs: { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18" } },
    { tag: "path", attrs: { d: "M4 22h16" } },
    { tag: "path", attrs: { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" } },
    { tag: "path", attrs: { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" } },
    { tag: "path", attrs: { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z" } }
  ]),
  crown: I("crown", [
    { tag: "path", attrs: { d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" } },
    { tag: "path", attrs: { d: "M5 21h14" } }
  ]),
  gem: I("gem", [
    { tag: "path", attrs: { d: "M6 3h12l4 6-10 13L2 9Z" } },
    { tag: "path", attrs: { d: "M11 3 8 9l4 13 4-13-3-6" } },
    { tag: "path", attrs: { d: "M2 9h20" } }
  ]),
  rocket: I("rocket", [
    { tag: "path", attrs: { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" } },
    { tag: "path", attrs: { d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" } },
    { tag: "path", attrs: { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" } },
    { tag: "path", attrs: { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" } }
  ]),
  plane: I("plane", [
    { tag: "path", attrs: { d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" } }
  ]),
  car: I("car", [
    { tag: "path", attrs: { d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" } },
    { tag: "circle", attrs: { cx: "7", cy: "17", r: "2" } },
    { tag: "path", attrs: { d: "M9 17h6" } },
    { tag: "circle", attrs: { cx: "17", cy: "17", r: "2" } }
  ]),
  building: I("building", [
    { tag: "path", attrs: { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" } },
    { tag: "path", attrs: { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" } },
    { tag: "path", attrs: { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" } },
    { tag: "path", attrs: { d: "M10 6h4" } },
    { tag: "path", attrs: { d: "M10 10h4" } },
    { tag: "path", attrs: { d: "M10 14h4" } },
    { tag: "path", attrs: { d: "M10 18h4" } }
  ]),
  store: I("store", [
    { tag: "path", attrs: { d: "m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" } },
    { tag: "path", attrs: { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" } },
    { tag: "path", attrs: { d: "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" } },
    { tag: "path", attrs: { d: "M2 7h20" } },
    { tag: "path", attrs: { d: "M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" } }
  ]),
  coffee: I("coffee", [
    { tag: "path", attrs: { d: "M10 2v2" } },
    { tag: "path", attrs: { d: "M14 2v2" } },
    { tag: "path", attrs: { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" } },
    { tag: "path", attrs: { d: "M6 2v2" } }
  ]),
  utensils: I("utensils", [
    { tag: "path", attrs: { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" } },
    { tag: "path", attrs: { d: "M7 2v20" } },
    { tag: "path", attrs: { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" } }
  ]),
  power: I("power", [
    { tag: "path", attrs: { d: "M12 2v10" } },
    { tag: "path", attrs: { d: "M18.4 6.6a9 9 0 1 1-12.77.04" } }
  ]),
  activity: I("activity", [
    { tag: "path", attrs: { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" } }
  ]),
  "chart-column": I("chart-column", [
    { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16" } },
    { tag: "path", attrs: { d: "M18 17V9" } },
    { tag: "path", attrs: { d: "M13 17V5" } },
    { tag: "path", attrs: { d: "M8 17v-3" } }
  ]),
  "chart-line": I("chart-line", [
    { tag: "path", attrs: { d: "M3 3v16a2 2 0 0 0 2 2h16" } },
    { tag: "path", attrs: { d: "m19 9-5 5-4-4-3 3" } }
  ]),
  "chart-pie": I("chart-pie", [
    { tag: "path", attrs: { d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" } },
    { tag: "path", attrs: { d: "M21.21 15.89A10 10 0 1 1 8 2.83" } }
  ]),
  "trending-up": I("trending-up", [
    { tag: "polyline", attrs: { points: "22 7 13.5 15.5 8.5 10.5 2 17" } },
    { tag: "polyline", attrs: { points: "16 7 22 7 22 13" } }
  ]),
  "trending-down": I("trending-down", [
    { tag: "polyline", attrs: { points: "22 17 13.5 8.5 8.5 13.5 2 7" } },
    { tag: "polyline", attrs: { points: "16 17 22 17 22 11" } }
  ]),
  loading: I("loading", [
    { tag: "path", attrs: { d: "M21 12a9 9 0 1 1-6.219-8.56" } }
  ]),
  hash: I("hash", [
    { tag: "line", attrs: { x1: "4", x2: "20", y1: "9", y2: "9" } },
    { tag: "line", attrs: { x1: "4", x2: "20", y1: "15", y2: "15" } },
    { tag: "line", attrs: { x1: "10", x2: "8", y1: "3", y2: "21" } },
    { tag: "line", attrs: { x1: "16", x2: "14", y1: "3", y2: "21" } }
  ]),
  "circle-plus": I("circle-plus", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
    { tag: "path", attrs: { d: "M8 12h8" } },
    { tag: "path", attrs: { d: "M12 8v8" } }
  ]),
  "circle-minus": I("circle-minus", [
    { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
    { tag: "path", attrs: { d: "M8 12h8" } }
  ])
};
function Ho(e) {
  return Xo[e];
}
const Fo = ["aria-label"], No = ["viewBox"], ne = /* @__PURE__ */ ee({
  name: "XfIcon",
  __name: "Icon",
  props: {
    name: {},
    size: { default: 18 },
    color: {},
    spin: { type: Boolean }
  },
  setup(e) {
    const s = e, t = se("icon"), n = c(() => Ho(s.name)), a = c(() => typeof s.size == "number" ? `${s.size}px` : s.size);
    return (o, u) => (i(), d("i", {
      class: r([l(t).b(), l(t).is("spin", e.spin)]),
      style: J({ color: e.color, width: a.value, height: a.value, fontSize: a.value }),
      role: "img",
      "aria-label": e.name,
      "aria-hidden": !1
    }, [
      n.value ? (i(), d("svg", {
        key: 0,
        viewBox: n.value.viewBox,
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      }, [
        (i(!0), d(re, null, ge(n.value.nodes, (f, v) => (i(), d(re, { key: v }, [
          f.tag === "path" ? (i(), d("path", It({
            key: 0,
            ref_for: !0
          }, f.attrs), null, 16)) : f.tag === "circle" ? (i(), d("circle", It({
            key: 1,
            ref_for: !0
          }, f.attrs), null, 16)) : f.tag === "rect" ? (i(), d("rect", It({
            key: 2,
            ref_for: !0
          }, f.attrs), null, 16)) : f.tag === "line" ? (i(), d("line", It({
            key: 3,
            ref_for: !0
          }, f.attrs), null, 16)) : f.tag === "polyline" ? (i(), d("polyline", It({
            key: 4,
            ref_for: !0
          }, f.attrs), null, 16)) : f.tag === "polygon" ? (i(), d("polygon", It({
            key: 5,
            ref_for: !0
          }, f.attrs), null, 16)) : V("", !0)
        ], 64))), 128))
      ], 8, No)) : V("", !0)
    ], 14, Fo));
  }
}), Oo = ["type", "disabled", "aria-busy", "aria-disabled"], St = /* @__PURE__ */ ee({
  name: "XfButton",
  __name: "Button",
  props: {
    type: { default: "default" },
    size: {},
    nativeType: { default: "button" },
    plain: { type: Boolean },
    text: { type: Boolean },
    dashed: { type: Boolean },
    disabled: { type: Boolean },
    loading: { type: Boolean },
    block: { type: Boolean },
    round: { type: Boolean },
    circle: { type: Boolean },
    icon: {}
  },
  emits: ["click"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("button"), { disabled: o, size: u } = He(t), f = c(() => o.value || t.loading), v = c(() => !!(t.circle && (t.icon || t.loading))), h = c(() => [
      a.b(),
      a.m(t.type),
      a.m(u.value),
      a.is("plain", t.plain),
      a.is("text", t.text),
      a.is("dashed", t.dashed),
      a.is("disabled", f.value),
      a.is("loading", t.loading),
      a.is("block", t.block),
      a.is("round", t.round),
      a.is("circle", t.circle)
    ]);
    function m(p) {
      if (f.value) {
        p.preventDefault(), p.stopPropagation();
        return;
      }
      n("click", p);
    }
    return (p, M) => (i(), d("button", {
      class: r(h.value),
      type: e.nativeType,
      disabled: l(o) || e.loading,
      "aria-busy": e.loading || void 0,
      "aria-disabled": l(o) || e.loading || void 0,
      onClick: m
    }, [
      e.loading ? (i(), ae(ne, {
        key: 0,
        class: "xf-button__icon",
        name: "loading",
        spin: ""
      })) : e.icon ? (i(), ae(ne, {
        key: 1,
        class: "xf-button__icon",
        name: e.icon
      }, null, 8, ["name"])) : V("", !0),
      p.$slots.default ? (i(), d("span", {
        key: 2,
        class: r([l(a).e("text"), l(a).is("hidden", v.value)])
      }, [
        Y(p.$slots, "default")
      ], 2)) : V("", !0)
    ], 10, Oo));
  }
}), Wo = ["href", "target", "rel", "aria-disabled"], Ko = /* @__PURE__ */ ee({
  name: "XfLink",
  __name: "Link",
  props: {
    href: {},
    target: {},
    type: { default: "default" },
    underline: { type: [Boolean, String], default: "hover" },
    disabled: { type: Boolean },
    icon: {},
    color: {},
    hoverColor: {},
    size: {}
  },
  setup(e) {
    const s = e, t = se("link"), n = c(() => [
      t.b(),
      t.m(s.type),
      s.size ? t.m(s.size) : "",
      t.is("disabled", s.disabled),
      t.is("underline", s.underline === !0),
      t.is("underline-hover", s.underline === "hover")
    ]), a = c(() => {
      const u = {};
      return s.color && (u["--xf-link-color"] = s.color), s.hoverColor && (u["--xf-link-hover-color"] = s.hoverColor), u;
    }), o = c(() => s.size === "sm" ? 12 : s.size === "lg" ? 16 : 14);
    return (u, f) => (i(), d("a", {
      class: r(n.value),
      style: J(a.value),
      href: e.disabled ? void 0 : e.href,
      target: e.target,
      rel: e.target === "_blank" ? "noopener noreferrer" : void 0,
      "aria-disabled": e.disabled || void 0,
      onClick: f[0] || (f[0] = (v) => e.disabled ? v.preventDefault() : void 0)
    }, [
      e.icon ? (i(), ae(ne, {
        key: 0,
        name: e.icon,
        size: o.value
      }, null, 8, ["name", "size"])) : V("", !0),
      T("span", null, [
        Y(u.$slots, "default")
      ])
    ], 14, Wo));
  }
}), Yo = ["aria-checked", "aria-disabled", "disabled"], qo = /* @__PURE__ */ ee({
  name: "XfSwitch",
  __name: "Switch",
  props: {
    modelValue: { type: Boolean, default: !1 },
    disabled: { type: Boolean },
    loading: { type: Boolean },
    size: {},
    activeColor: {},
    inactiveColor: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("switch"), { disabled: o, size: u, notify: f } = He(t), v = c(() => o.value || t.loading), h = c(() => [
      a.b(),
      a.m(u.value),
      a.is("checked", t.modelValue),
      a.is("disabled", v.value),
      a.is("loading", t.loading)
    ]), m = c(() => {
      const S = t.modelValue ? t.activeColor : t.inactiveColor;
      return S ? { backgroundColor: S } : void 0;
    }), p = c(() => u.value === "sm" ? 10 : u.value === "lg" ? 14 : 12);
    function M() {
      if (v.value) return;
      const S = !t.modelValue;
      n("update:modelValue", S), n("change", S), f("change");
    }
    return (S, w) => (i(), d("button", {
      class: r(h.value),
      type: "button",
      role: "switch",
      "aria-checked": e.modelValue,
      "aria-disabled": v.value || void 0,
      disabled: v.value,
      style: J(m.value),
      onClick: M
    }, [
      T("span", {
        class: r(l(a).e("thumb"))
      }, [
        e.loading ? (i(), ae(ne, {
          key: 0,
          name: "loading",
          spin: "",
          size: p.value
        }, null, 8, ["size"])) : V("", !0)
      ], 2)
    ], 14, Yo));
  }
}), Uo = ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-disabled", "aria-orientation", "disabled"], jo = ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-disabled", "aria-orientation", "disabled"], Zo = /* @__PURE__ */ ee({
  name: "XfSlider",
  __name: "Slider",
  props: {
    modelValue: { default: 0 },
    min: { default: 0 },
    max: { default: 100 },
    step: { default: 1 },
    disabled: { type: Boolean },
    range: { type: Boolean },
    vertical: { type: Boolean },
    height: {},
    showStops: { type: Boolean },
    showTooltip: { type: Boolean, default: !0 },
    formatTooltip: {},
    marks: {},
    size: {},
    placement: { default: "top" }
  },
  emits: ["update:modelValue", "input", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("slider"), { disabled: o, size: u, notify: f } = He(t), v = E(null), h = E(null), m = E(null), p = c(() => Math.min(t.min, t.max)), M = c(() => Math.max(t.min, t.max)), S = c(() => M.value - p.value || 1);
    function w(q) {
      const H = String(q), O = H.indexOf(".");
      return O < 0 ? 0 : H.length - O - 1;
    }
    function k(q) {
      const H = t.step > 0 ? t.step : 1, O = p.value + Math.round((q - p.value) / H) * H, P = Math.min(M.value, Math.max(p.value, O));
      return Number(P.toFixed(w(H)));
    }
    const B = c(() => t.range || Array.isArray(t.modelValue)), L = c(() => {
      if (Array.isArray(t.modelValue)) {
        const H = k(Number(t.modelValue[0] ?? p.value)), O = k(Number(t.modelValue[1] ?? H));
        return H <= O ? [H, O] : [O, H];
      }
      const q = k(Number(t.modelValue ?? p.value));
      return B.value ? [p.value, q] : [p.value, q];
    });
    function C(q) {
      return (q - p.value) / S.value * 100;
    }
    const A = c(() => {
      if (B.value) {
        const q = C(L.value[0]), H = C(L.value[1]);
        return t.vertical ? { bottom: `${q}%`, height: `${H - q}%` } : { left: `${q}%`, width: `${H - q}%` };
      }
      return t.vertical ? { height: `${C(L.value[1])}%` } : { width: `${C(L.value[1])}%` };
    }), D = c(() => {
      if (!t.showStops) return [];
      const q = t.step > 0 ? t.step : 1, H = [];
      for (let O = p.value + q; O < M.value; O += q)
        H.push(Number(O.toFixed(w(q))));
      return H;
    }), x = c(() => {
      const q = t.marks ?? {};
      return Object.keys(q).map((H) => Number(H)).filter((H) => H >= p.value && H <= M.value).sort((H, O) => H - O).map((H) => ({ value: H, label: q[H], percent: C(H) }));
    }), g = c(() => {
      if (!t.vertical) return;
      const q = t.height ?? 200;
      return { height: typeof q == "number" ? `${q}px` : q };
    });
    function y(q) {
      return t.formatTooltip ? t.formatTooltip(q) : String(q);
    }
    function b(q, H) {
      const O = B.value ? q : q[1];
      if (H === "input") {
        n("update:modelValue", O), n("input", O);
        return;
      }
      n("change", O), f("change");
    }
    function $(q) {
      const H = v.value;
      if (!H) return p.value;
      const O = H.getBoundingClientRect(), P = t.vertical ? (O.bottom - q.clientY) / O.height : (q.clientX - O.left) / O.width;
      return k(p.value + Math.min(1, Math.max(0, P)) * S.value);
    }
    function X(q) {
      if (!B.value) return 1;
      const H = Math.abs(q - L.value[0]), O = Math.abs(q - L.value[1]);
      return H === O ? q < L.value[0] ? 0 : 1 : H < O ? 0 : 1;
    }
    function R(q, H, O) {
      let P;
      B.value ? q === 0 ? P = [Math.min(H, L.value[1]), L.value[1]] : P = [L.value[0], Math.max(H, L.value[0])] : P = [p.value, H], b(P, O);
    }
    function N(q, H) {
      if (o.value) return;
      q.preventDefault();
      const O = $(q), P = H ?? X(O);
      h.value = P, R(P, O, "input"), window.addEventListener("pointermove", Q), window.addEventListener("pointerup", Z);
    }
    function Q(q) {
      h.value === null || o.value || R(h.value, $(q), "input");
    }
    function Z(q) {
      h.value !== null && (R(h.value, $(q), "change"), h.value = null, window.removeEventListener("pointermove", Q), window.removeEventListener("pointerup", Z));
    }
    function oe(q, H) {
      if (o.value) return;
      const O = t.step > 0 ? t.step : 1, P = B.value ? L.value[H] : L.value[1];
      let G = P;
      if (q.key === "ArrowLeft" || q.key === "ArrowDown") G = P - O;
      else if (q.key === "ArrowRight" || q.key === "ArrowUp") G = P + O;
      else if (q.key === "Home") G = p.value;
      else if (q.key === "End") G = M.value;
      else return;
      q.preventDefault();
      const j = k(G);
      R(H, j, "input"), R(H, j, "change");
    }
    Be(() => {
      window.removeEventListener("pointermove", Q), window.removeEventListener("pointerup", Z);
    });
    const ve = c(() => [
      a.b(),
      a.m(u.value),
      a.is("disabled", o.value),
      a.is("vertical", t.vertical),
      a.is("range", B.value)
    ]);
    function de(q) {
      const H = B.value ? L.value[q] : L.value[1], O = `${C(H)}%`;
      return t.vertical ? { bottom: O } : { left: O };
    }
    function he(q) {
      const H = `${C(q)}%`;
      return t.vertical ? { bottom: H } : { left: H };
    }
    function ue(q) {
      return t.showTooltip ? h.value === q || m.value === q : !1;
    }
    return (q, H) => (i(), d("div", {
      class: r(ve.value),
      style: J(g.value)
    }, [
      T("div", {
        ref_key: "runwayRef",
        ref: v,
        class: r(l(a).e("runway")),
        onPointerdown: H[8] || (H[8] = (O) => N(O))
      }, [
        T("div", {
          class: r(l(a).e("bar")),
          style: J(A.value)
        }, null, 6),
        (i(!0), d(re, null, ge(D.value, (O) => (i(), d("span", {
          key: O,
          class: r(l(a).e("stop")),
          style: J(he(O))
        }, null, 6))), 128)),
        B.value ? (i(), d("button", {
          key: 0,
          type: "button",
          class: r([l(a).e("thumb"), l(a).is("dragging", h.value === 0)]),
          style: J(de(0)),
          role: "slider",
          "aria-valuemin": p.value,
          "aria-valuemax": L.value[1],
          "aria-valuenow": L.value[0],
          "aria-disabled": l(o) || void 0,
          "aria-orientation": e.vertical ? "vertical" : "horizontal",
          disabled: l(o),
          onPointerdown: H[0] || (H[0] = ze((O) => N(O, 0), ["stop"])),
          onKeydown: H[1] || (H[1] = (O) => oe(O, 0)),
          onMouseenter: H[2] || (H[2] = (O) => m.value = 0),
          onMouseleave: H[3] || (H[3] = (O) => m.value = m.value === 0 ? null : m.value)
        }, [
          Ze(T("span", {
            class: r([l(a).e("tooltip"), l(a).em("tooltip", e.placement)])
          }, W(y(L.value[0])), 3), [
            [ct, ue(0)]
          ])
        ], 46, Uo)) : V("", !0),
        T("button", {
          type: "button",
          class: r([l(a).e("thumb"), l(a).is("dragging", h.value === 1)]),
          style: J(de(1)),
          role: "slider",
          "aria-valuemin": B.value ? L.value[0] : p.value,
          "aria-valuemax": M.value,
          "aria-valuenow": L.value[1],
          "aria-disabled": l(o) || void 0,
          "aria-orientation": e.vertical ? "vertical" : "horizontal",
          disabled: l(o),
          onPointerdown: H[4] || (H[4] = ze((O) => N(O, 1), ["stop"])),
          onKeydown: H[5] || (H[5] = (O) => oe(O, 1)),
          onMouseenter: H[6] || (H[6] = (O) => m.value = 1),
          onMouseleave: H[7] || (H[7] = (O) => m.value = m.value === 1 ? null : m.value)
        }, [
          Ze(T("span", {
            class: r([l(a).e("tooltip"), l(a).em("tooltip", e.placement)])
          }, W(y(L.value[1])), 3), [
            [ct, ue(1)]
          ])
        ], 46, jo)
      ], 34),
      x.value.length ? (i(), d("div", {
        key: 0,
        class: r(l(a).e("marks"))
      }, [
        (i(!0), d(re, null, ge(x.value, (O) => (i(), d("span", {
          key: O.value,
          class: r(l(a).e("mark")),
          style: J(he(O.value))
        }, W(O.label), 7))), 128))
      ], 2)) : V("", !0)
    ], 6));
  }
}), Go = /* @__PURE__ */ ee({
  name: "XfForm",
  __name: "Form",
  props: {
    model: {},
    rules: {},
    labelWidth: {},
    labelPosition: { default: "right" },
    inline: { type: Boolean },
    disabled: { type: Boolean },
    size: {},
    showMessage: { type: Boolean, default: !0 },
    hideRequiredAsterisk: { type: Boolean },
    requireAsteriskPosition: { default: "left" },
    labelSuffix: { default: "" },
    statusIcon: { type: Boolean },
    inlineMessage: { type: Boolean },
    scrollToError: { type: Boolean },
    validateOnRuleChange: { type: Boolean, default: !0 }
  },
  emits: ["submit", "validate"],
  setup(e, { expose: s, emit: t }) {
    const n = e, a = t, o = se("form"), u = Qe(), f = E(null), v = yt([]), h = E({}), m = c(() => n.size ?? u.value.size), p = c(() => zl(n.labelWidth));
    function M(x) {
      const g = v.findIndex((y) => y.prop === x.prop);
      g >= 0 ? v.splice(g, 1, x) : v.push(x);
    }
    function S(x) {
      const g = v.findIndex((y) => y.prop === x);
      g >= 0 && v.splice(g, 1);
    }
    function w(x) {
      var y;
      const g = (y = f.value) == null ? void 0 : y.querySelector(`[data-prop="${CSS.escape(x)}"]`);
      g && "scrollIntoView" in g && g.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    async function k(x, g) {
      const y = v.find(($) => $.prop === x);
      if (!y) return;
      const b = await y.validate(g ?? "submit");
      return a("validate", x, !b, b), b;
    }
    async function B() {
      const x = {};
      for (const g of v) {
        const y = await g.validate("submit");
        a("validate", g.prop, !y, y), y && (x[g.prop] = y);
      }
      if (Object.keys(x).length) {
        if (n.scrollToError) {
          await Te();
          const g = Object.keys(x)[0];
          g && w(g);
        }
        return Promise.reject(x);
      }
      return !0;
    }
    function L() {
      for (const x of v) x.reset(h.value);
    }
    function C(x) {
      const g = x === void 0 ? v.map((y) => y.prop) : Array.isArray(x) ? x : [x];
      for (const y of v)
        g.includes(y.prop) && y.clear();
    }
    function A(x) {
      x.preventDefault(), a("submit", n.model);
    }
    Pe(() => {
      h.value = Ja(n.model) ?? {};
    }), we(
      () => n.rules,
      () => {
        n.validateOnRuleChange && B().catch(() => {
        });
      },
      { deep: !0 }
    ), Ie(mn, {
      model: c(() => n.model),
      rules: c(() => n.rules),
      disabled: c(() => !!n.disabled),
      size: c(() => n.size),
      labelWidth: p,
      labelPosition: c(() => n.labelPosition),
      showMessage: c(() => n.showMessage),
      hideRequiredAsterisk: c(() => !!n.hideRequiredAsterisk),
      requireAsteriskPosition: c(() => n.requireAsteriskPosition),
      labelSuffix: c(() => n.labelSuffix),
      statusIcon: c(() => !!n.statusIcon),
      inlineMessage: c(() => !!n.inlineMessage),
      addField: M,
      removeField: S
    }), s({ validate: B, validateField: k, resetFields: L, clearValidate: C, scrollToField: w });
    const D = c(() => [
      o.b(),
      o.m(n.labelPosition),
      o.m(m.value),
      o.is("inline", n.inline)
    ]);
    return (x, g) => (i(), d("form", {
      ref_key: "rootRef",
      ref: f,
      class: r(D.value),
      onSubmit: A
    }, [
      Y(x.$slots, "default")
    ], 34));
  }
}), Qo = ["data-prop"], Jo = /* @__PURE__ */ ee({
  name: "XfFormItem",
  __name: "FormItem",
  props: {
    label: {},
    prop: {},
    required: { type: Boolean },
    rules: {},
    help: {},
    extra: {},
    error: {},
    labelWidth: {},
    labelPosition: {},
    validateStatus: {},
    showMessage: { type: Boolean, default: void 0 }
  },
  setup(e) {
    const s = e, t = se("form"), n = Le(mn, null), a = E(""), o = E(""), u = c(() => {
      var b;
      const g = Hn(s.rules);
      return [...s.prop ? Hn((b = n == null ? void 0 : n.rules.value) == null ? void 0 : b[s.prop]) : [], ...g];
    }), f = c(() => s.required || u.value.some((g) => g.required)), v = c(() => zl(s.labelWidth) ?? (n == null ? void 0 : n.labelWidth.value)), h = c(() => s.labelPosition ?? (n == null ? void 0 : n.labelPosition.value) ?? "right"), m = c(() => s.showMessage ?? (n == null ? void 0 : n.showMessage.value) ?? !0), p = c(() => s.error || (m.value ? o.value : "")), M = c(() => (n == null ? void 0 : n.labelSuffix.value) ?? ""), S = c(() => s.error ? "error" : s.validateStatus ? s.validateStatus : a.value), w = c(() => !(n != null && n.statusIcon.value) || !S.value ? "" : S.value === "success" ? "check" : S.value === "error" ? "close" : "loading"), k = c(() => {
      if (!(!v.value || h.value === "top"))
        return { width: v.value, flexBasis: v.value };
    });
    async function B(g) {
      if (s.error)
        return a.value = "error", o.value = s.error, s.error;
      if (!s.prop) return;
      const y = Pn(n == null ? void 0 : n.model.value, s.prop), b = L(g);
      if (!b.length) return o.value || void 0;
      a.value = "validating";
      const $ = await Po(y, b, (n == null ? void 0 : n.model.value) ?? {}, g);
      return a.value = $ ? "error" : n != null && n.statusIcon.value ? "success" : "", o.value = $ ?? "", $;
    }
    function L(g) {
      return !g || g === "submit" ? u.value : u.value.filter((y) => y.trigger ? (Array.isArray(y.trigger) ? y.trigger : [y.trigger]).includes(g) : !0);
    }
    function C() {
      a.value = "", o.value = "";
    }
    function A(g) {
      s.prop && (n != null && n.model.value) && Do(n.model.value, s.prop, Pn(g, s.prop)), C();
    }
    function D(g) {
      B(g);
    }
    Pe(() => {
      s.prop && (n == null || n.addField({ prop: s.prop, validate: B, reset: A, clear: C }));
    }), Be(() => {
      s.prop && (n == null || n.removeField(s.prop));
    }), we(
      () => s.error,
      (g) => {
        g ? (a.value = "error", o.value = g) : C();
      }
    ), Ie(Cl, {
      status: c(() => S.value === "validating" ? "" : S.value),
      onControl: D
    });
    const x = c(() => [
      t.e("item"),
      t.is(h.value, !0),
      t.is("error", S.value === "error"),
      t.is("success", S.value === "success"),
      t.is("validating", S.value === "validating"),
      t.is("required", f.value && !(n != null && n.hideRequiredAsterisk.value)),
      t.is("asterisk-right", (n == null ? void 0 : n.requireAsteriskPosition.value) === "right"),
      t.is("inline-message", !!(n != null && n.inlineMessage.value))
    ]);
    return (g, y) => {
      var b, $;
      return i(), d("div", {
        class: r(x.value),
        "data-prop": e.prop || void 0
      }, [
        e.label || g.$slots.label ? (i(), d("label", {
          key: 0,
          class: r(l(t).e("label")),
          style: J(k.value)
        }, [
          Y(g.$slots, "label", {}, () => [
            xe(W(e.label), 1),
            M.value ? (i(), d("span", {
              key: 0,
              class: r(l(t).e("suffix"))
            }, W(M.value), 3)) : V("", !0)
          ])
        ], 6)) : V("", !0),
        T("div", {
          class: r(l(t).e("content"))
        }, [
          T("div", {
            class: r(l(t).e("main"))
          }, [
            T("div", {
              class: r(l(t).e("control"))
            }, [
              Y(g.$slots, "default")
            ], 2),
            w.value ? (i(), d("span", {
              key: 0,
              class: r(l(t).e("status"))
            }, [
              ce(ne, {
                name: w.value,
                size: 16,
                spin: w.value === "loading"
              }, null, 8, ["name", "spin"])
            ], 2)) : V("", !0),
            p.value && ((b = l(n)) != null && b.inlineMessage.value) ? (i(), d("div", {
              key: 1,
              class: r(l(t).e("error")),
              role: "alert"
            }, W(p.value), 3)) : V("", !0)
          ], 2),
          p.value && !(($ = l(n)) != null && $.inlineMessage.value) ? (i(), d("div", {
            key: 0,
            class: r(l(t).e("error")),
            role: "alert"
          }, W(p.value), 3)) : e.help ? (i(), d("div", {
            key: 1,
            class: r(l(t).e("help"))
          }, W(e.help), 3)) : V("", !0),
          e.extra || g.$slots.extra ? (i(), d("div", {
            key: 2,
            class: r(l(t).e("extra"))
          }, [
            Y(g.$slots, "extra", {}, () => [
              xe(W(e.extra), 1)
            ])
          ], 2)) : V("", !0)
        ], 2)
      ], 10, Qo);
    };
  }
}), _o = ["id", "type", "name", "value", "placeholder", "disabled", "readonly", "maxlength", "autocomplete"], er = ["aria-label"], tr = /* @__PURE__ */ ee({
  name: "XfInput",
  __name: "Input",
  props: {
    modelValue: { default: "" },
    type: { default: "text" },
    size: {},
    placeholder: { default: "请输入" },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    clearable: { type: Boolean },
    maxlength: {},
    showWordLimit: { type: Boolean },
    prefixIcon: {},
    suffixIcon: {},
    status: {},
    name: {},
    id: {},
    autocomplete: {}
  },
  emits: ["update:modelValue", "input", "change", "focus", "blur", "clear"],
  setup(e, { expose: s, emit: t }) {
    const n = e, a = t, o = se("input"), { disabled: u, size: f, status: v, notify: h } = He(n), m = E(null), p = E(!1), M = E(!1), S = c(() => n.modelValue === void 0 || n.modelValue === null ? "" : String(n.modelValue)), w = c(() => n.type === "password" && !M.value ? "password" : "text"), k = c(() => n.clearable && !u.value && !n.readonly && S.value.length > 0), B = c(() => [
      o.b(),
      o.m(f.value),
      o.is("disabled", u.value),
      o.is("focus", p.value),
      o.is("error", v.value === "error"),
      o.is("success", v.value === "success")
    ]);
    function L(b) {
      a("update:modelValue", b), a("input", b), h("change");
    }
    function C(b) {
      L(b.target.value);
    }
    function A(b) {
      const $ = b.target.value;
      a("change", $);
    }
    function D(b) {
      p.value = !0, a("focus", b);
    }
    function x(b) {
      p.value = !1, a("blur", b), h("blur");
    }
    function g() {
      var b;
      L(""), a("change", ""), a("clear"), (b = m.value) == null || b.focus();
    }
    function y() {
      var b;
      (b = m.value) == null || b.focus();
    }
    return s({ focus: y }), (b, $) => (i(), d("div", {
      class: r(B.value)
    }, [
      b.$slots.prepend ? (i(), d("div", {
        key: 0,
        class: r(l(o).e("addon"))
      }, [
        Y(b.$slots, "prepend")
      ], 2)) : V("", !0),
      T("div", {
        class: r(l(o).e("control"))
      }, [
        e.prefixIcon || b.$slots.prefix ? (i(), d("span", {
          key: 0,
          class: r(l(o).e("affix"))
        }, [
          e.prefixIcon ? (i(), ae(ne, {
            key: 0,
            name: e.prefixIcon,
            size: 16
          }, null, 8, ["name"])) : V("", !0),
          Y(b.$slots, "prefix")
        ], 2)) : V("", !0),
        T("input", {
          id: e.id,
          ref_key: "inputRef",
          ref: m,
          class: r(l(o).e("inner")),
          type: w.value,
          name: e.name,
          value: S.value,
          placeholder: e.placeholder,
          disabled: l(u),
          readonly: e.readonly,
          maxlength: e.maxlength,
          autocomplete: e.autocomplete,
          onInput: C,
          onChange: A,
          onFocus: D,
          onBlur: x
        }, null, 42, _o),
        k.value ? (i(), d("button", {
          key: 1,
          class: r(l(o).e("action")),
          type: "button",
          "aria-label": "清空",
          onMousedown: $[0] || ($[0] = ze(() => {
          }, ["prevent"])),
          onClick: g
        }, [
          ce(ne, {
            name: "close",
            size: 14
          })
        ], 34)) : V("", !0),
        e.type === "password" ? (i(), d("button", {
          key: 2,
          class: r(l(o).e("action")),
          type: "button",
          "aria-label": M.value ? "隐藏密码" : "显示密码",
          onClick: $[1] || ($[1] = (X) => M.value = !M.value)
        }, [
          ce(ne, {
            name: M.value ? "eye-off" : "eye",
            size: 16
          }, null, 8, ["name"])
        ], 10, er)) : V("", !0),
        e.suffixIcon || b.$slots.suffix || e.showWordLimit ? (i(), d("span", {
          key: 3,
          class: r(l(o).e("affix"))
        }, [
          e.suffixIcon ? (i(), ae(ne, {
            key: 0,
            name: e.suffixIcon,
            size: 16
          }, null, 8, ["name"])) : V("", !0),
          Y(b.$slots, "suffix"),
          e.showWordLimit && e.maxlength ? (i(), d("span", {
            key: 1,
            class: r(l(o).e("count"))
          }, W(S.value.length) + "/" + W(e.maxlength), 3)) : V("", !0)
        ], 2)) : V("", !0)
      ], 2),
      b.$slots.append ? (i(), d("div", {
        key: 1,
        class: r(l(o).e("addon"))
      }, [
        Y(b.$slots, "append")
      ], 2)) : V("", !0)
    ], 2));
  }
}), ar = ["disabled"], nr = ["id", "name", "value", "placeholder", "disabled", "readonly"], lr = ["disabled"], sr = /* @__PURE__ */ ee({
  name: "XfInputNumber",
  __name: "InputNumber",
  props: {
    modelValue: { default: null },
    min: {},
    max: {},
    step: { default: 1 },
    precision: {},
    stepStrictly: { type: Boolean },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    controls: { type: Boolean, default: !0 },
    size: {},
    placeholder: { default: "请输入" },
    status: {},
    name: {},
    id: {}
  },
  emits: ["update:modelValue", "change", "focus", "blur"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("input-number"), { disabled: o, size: u, status: f, notify: v } = He(t), h = E(null), m = E(!1), p = E("");
    let M, S;
    function w(R) {
      const N = String(R), Q = N.indexOf(".");
      return Q < 0 ? 0 : N.length - Q - 1;
    }
    function k(R) {
      const Q = 10 ** (t.precision ?? w(t.step));
      return Math.round(R * Q) / Q;
    }
    function B(R) {
      let N = R;
      if (t.min !== void 0 && (N = Math.max(t.min, N)), t.max !== void 0 && (N = Math.min(t.max, N)), t.stepStrictly) {
        const Q = t.min ?? 0;
        N = Q + Math.round((N - Q) / t.step) * t.step;
      }
      return k(N);
    }
    function L(R) {
      return R == null || Number.isNaN(R) ? "" : t.precision !== void 0 ? R.toFixed(t.precision) : String(R);
    }
    we(
      () => t.modelValue,
      (R) => {
        m.value || (p.value = L(R));
      },
      { immediate: !0 }
    );
    const C = c(() => [
      a.b(),
      a.m(u.value),
      a.is("disabled", o.value),
      a.is("error", f.value === "error"),
      a.is("success", f.value === "success")
    ]);
    function A(R, N = !1) {
      if (R.trim() === "") {
        n("update:modelValue", null), n("change", null), v("change"), p.value = "";
        return;
      }
      const Q = Number(R);
      if (Number.isNaN(Q)) {
        p.value = L(t.modelValue);
        return;
      }
      const Z = B(Q);
      n("update:modelValue", Z), N || n("change", Z), v("change"), p.value = L(Z);
    }
    function D() {
      return typeof t.modelValue == "number" ? t.modelValue : t.min ?? 0;
    }
    function x(R) {
      if (o.value || t.readonly) return;
      const N = B(D() + t.step * R);
      t.min !== void 0 && N < t.min || t.max !== void 0 && N > t.max || (n("update:modelValue", N), n("change", N), v("change"), p.value = L(N));
    }
    function g() {
      window.clearTimeout(M), window.clearInterval(S);
    }
    function y(R) {
      o.value || t.readonly || (x(R), M = window.setTimeout(() => {
        S = window.setInterval(() => x(R), 80);
      }, 360));
    }
    function b(R) {
      m.value = !1, A(p.value), n("blur", R), v("blur");
    }
    Be(g);
    const $ = c(() => t.min !== void 0 && typeof t.modelValue == "number" && t.modelValue <= t.min), X = c(() => t.max !== void 0 && typeof t.modelValue == "number" && t.modelValue >= t.max);
    return (R, N) => (i(), d("div", {
      class: r(C.value)
    }, [
      e.controls ? (i(), d("button", {
        key: 0,
        class: r(l(a).e("step")),
        type: "button",
        "aria-label": "减少",
        disabled: l(o) || e.readonly || $.value,
        onMousedown: N[0] || (N[0] = ze((Q) => y(-1), ["prevent"])),
        onMouseup: g,
        onMouseleave: g
      }, [
        ce(ne, {
          name: "minus",
          size: 14
        })
      ], 42, ar)) : V("", !0),
      T("input", {
        id: e.id,
        ref_key: "inputRef",
        ref: h,
        class: r(l(a).e("inner")),
        name: e.name,
        inputmode: "decimal",
        value: p.value,
        placeholder: e.placeholder,
        disabled: l(o),
        readonly: e.readonly,
        onFocus: N[1] || (N[1] = (Q) => {
          m.value = !0, n("focus", Q);
        }),
        onInput: N[2] || (N[2] = (Q) => p.value = Q.target.value),
        onBlur: b,
        onKeydown: [
          N[3] || (N[3] = nt(ze((Q) => x(1), ["prevent"]), ["up"])),
          N[4] || (N[4] = nt(ze((Q) => x(-1), ["prevent"]), ["down"]))
        ]
      }, null, 42, nr),
      e.controls ? (i(), d("button", {
        key: 1,
        class: r(l(a).e("step")),
        type: "button",
        "aria-label": "增加",
        disabled: l(o) || e.readonly || X.value,
        onMousedown: N[5] || (N[5] = ze((Q) => y(1), ["prevent"])),
        onMouseup: g,
        onMouseleave: g
      }, [
        ce(ne, {
          name: "plus",
          size: 14
        })
      ], 42, lr)) : V("", !0)
    ], 2));
  }
}), _a = /* @__PURE__ */ ee({
  name: "XfTag",
  __name: "Tag",
  props: {
    type: { default: "default" },
    size: { default: "md" },
    closable: { type: Boolean },
    plain: { type: Boolean },
    round: { type: Boolean },
    disabled: { type: Boolean }
  },
  emits: ["close", "click"],
  setup(e, { emit: s }) {
    const t = s, n = se("tag"), a = E(!1);
    function o(u) {
      u.stopPropagation(), a.value = !0, t("close", u);
    }
    return (u, f) => a.value ? V("", !0) : (i(), d("span", {
      key: 0,
      class: r([
        l(n).b(),
        l(n).m(e.type),
        l(n).m(e.size),
        l(n).is("plain", e.plain),
        l(n).is("round", e.round),
        l(n).is("disabled", e.disabled)
      ]),
      onClick: f[0] || (f[0] = (v) => t("click", v))
    }, [
      Y(u.$slots, "default"),
      e.closable ? (i(), d("button", {
        key: 0,
        type: "button",
        class: r(l(n).e("close")),
        "aria-label": "关闭",
        onClick: o
      }, [
        ce(ne, {
          name: "close",
          size: 12
        })
      ], 2)) : V("", !0)
    ], 2));
  }
});
function or(e, s) {
  return s ? e.split(s) : [e];
}
function rr(e) {
  return e.trim();
}
function ir(e, s, t) {
  const n = e.slice();
  for (const a of s) {
    const o = rr(a);
    if (o && !(!t.allowRepeat && n.includes(o))) {
      if (t.max != null && n.length >= t.max) break;
      n.push(o);
    }
  }
  return n;
}
const ur = ["placeholder", "disabled", "readonly"], cr = /* @__PURE__ */ ee({
  name: "XfInputTag",
  __name: "InputTag",
  props: {
    modelValue: { default: () => [] },
    placeholder: { default: "" },
    size: {},
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    max: {},
    allowRepeat: { type: Boolean, default: !1 },
    delimiter: {},
    tagType: { default: "primary" },
    collapseTags: { type: Boolean, default: !1 },
    collapseCount: { default: 1 }
  },
  emits: ["update:modelValue", "change", "add", "remove", "focus", "blur"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("input-tag"), { disabled: o, size: u, notify: f } = He(t), v = E(""), h = E(!1), m = E(null), p = c(() => t.modelValue ?? []), M = c(() => t.max == null ? 1 / 0 : Math.max(0, t.max - p.value.length)), S = c(() => !t.collapseTags || p.value.length <= t.collapseCount ? p.value : p.value.slice(0, Math.max(1, t.collapseCount))), w = c(() => Math.max(0, p.value.length - S.value.length));
    function k(y) {
      n("update:modelValue", y), n("change", y), f("change");
    }
    function B(y) {
      if (o.value || t.readonly || M.value <= 0) return;
      const b = or(y, t.delimiter), $ = new Set(p.value), X = ir(p.value, b, { max: t.max, allowRepeat: t.allowRepeat });
      X.filter((R) => !$.has(R)).forEach((R) => n("add", R)), X.join("\0") !== p.value.join("\0") && k(X);
    }
    function L(y) {
      if (y.key === "Enter" || y.key === t.delimiter) {
        y.preventDefault(), v.value && (B(v.value), v.value = "");
        return;
      }
      if (y.key === "Backspace" && !v.value && p.value.length) {
        const b = p.value[p.value.length - 1];
        A(b);
      }
    }
    function C(y) {
      var $;
      const b = (($ = y.clipboardData) == null ? void 0 : $.getData("text")) ?? "";
      !t.delimiter || !b.includes(typeof t.delimiter == "string" ? t.delimiter : ",") || (y.preventDefault(), B(b), v.value = "");
    }
    function A(y) {
      o.value || t.readonly || (k(p.value.filter((b) => b !== y)), n("remove", y));
    }
    function D(y) {
      h.value = !0, n("focus", y);
    }
    function x(y) {
      h.value = !1, v.value && (B(v.value), v.value = ""), n("blur", y), f("blur");
    }
    const g = c(() => [
      a.b(),
      a.m(u.value),
      a.is("disabled", o.value),
      a.is("focus", h.value)
    ]);
    return (y, b) => (i(), d("div", {
      class: r(g.value),
      onClick: b[1] || (b[1] = ($) => {
        var X;
        return (X = m.value) == null ? void 0 : X.focus();
      })
    }, [
      (i(!0), d(re, null, ge(S.value, ($) => (i(), ae(_a, {
        key: $,
        type: e.tagType,
        size: l(u) === "lg" ? "md" : "sm",
        closable: !l(o) && !e.readonly,
        onClose: (X) => A($)
      }, {
        default: Ce(() => [
          xe(W($), 1)
        ]),
        _: 2
      }, 1032, ["type", "size", "closable", "onClose"]))), 128)),
      w.value ? (i(), ae(_a, {
        key: 0,
        type: e.tagType,
        size: l(u) === "lg" ? "md" : "sm",
        plain: ""
      }, {
        default: Ce(() => [
          xe("+" + W(w.value), 1)
        ]),
        _: 1
      }, 8, ["type", "size"])) : V("", !0),
      Ze(T("input", {
        ref_key: "inputRef",
        ref: m,
        "onUpdate:modelValue": b[0] || (b[0] = ($) => v.value = $),
        class: r(l(a).e("input")),
        placeholder: p.value.length ? "" : e.placeholder,
        disabled: l(o) || M.value <= 0,
        readonly: e.readonly,
        onKeydown: L,
        onPaste: C,
        onFocus: D,
        onBlur: x
      }, null, 42, ur), [
        [zt, v.value]
      ])
    ], 2));
  }
});
function Wt(e, s, t) {
  return (t ? t(String(e ?? "")) : String(e ?? "").replace(/\s+/g, "")).slice(0, Math.max(1, s));
}
function dr(e, s) {
  return Array.from({ length: s }, (t, n) => e[n] ?? "");
}
const fr = ["value", "type", "disabled", "readonly", "aria-label", "onInput", "onKeydown", "onPaste", "onFocus", "onBlur"], vr = /* @__PURE__ */ ee({
  name: "XfOtpInput",
  __name: "OtpInput",
  props: {
    modelValue: { default: "" },
    length: { default: 6 },
    size: {},
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    mask: { type: Boolean, default: !1 },
    gap: { default: 8 },
    formatter: {}
  },
  emits: ["update:modelValue", "input", "change", "finish", "focus", "blur"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("otp-input"), { disabled: o, size: u, notify: f } = He(t), v = E(-1), h = E([]), m = c(() => Math.max(1, Math.min(12, Math.trunc(t.length) || 6))), p = c(() => Wt(t.modelValue, m.value, t.formatter)), M = c(() => dr(p.value, m.value));
    function S(x, g) {
      x instanceof HTMLInputElement && (h.value[g] = x);
    }
    function w(x, g = !1) {
      const y = Wt(x, m.value, t.formatter);
      n("update:modelValue", y), n("input", y), f("change"), (g || y.length === m.value) && (n("change", y), y.length === m.value && n("finish", y));
    }
    function k(x) {
      const g = Math.min(m.value - 1, Math.max(0, x));
      Te(() => {
        var y;
        return (y = h.value[g]) == null ? void 0 : y.focus();
      });
    }
    function B(x, g) {
      const y = g.target.value, b = Wt(y, m.value, t.formatter);
      if (!b) {
        const X = M.value.slice();
        X[x] = "", w(X.join(""));
        return;
      }
      const $ = M.value.slice();
      if (b.length > 1) {
        b.split("").forEach((X, R) => {
          x + R < m.value && ($[x + R] = X);
        }), w($.join("")), k(x + b.length);
        return;
      }
      $[x] = b[b.length - 1] ?? "", w($.join("")), x < m.value - 1 && k(x + 1);
    }
    function L(x, g) {
      if (g.key === "Backspace") {
        const y = M.value.slice();
        y[x] ? (y[x] = "", w(y.join(""))) : x > 0 && (y[x - 1] = "", w(y.join("")), k(x - 1)), g.preventDefault();
        return;
      }
      g.key === "ArrowLeft" && (k(x - 1), g.preventDefault()), g.key === "ArrowRight" && (k(x + 1), g.preventDefault());
    }
    function C(x, g) {
      var $;
      const y = (($ = g.clipboardData) == null ? void 0 : $.getData("text")) ?? "";
      if (!y) return;
      g.preventDefault();
      const b = M.value.slice();
      Wt(y, m.value, t.formatter).split("").forEach((X, R) => {
        x + R < m.value && (b[x + R] = X);
      }), w(b.join(""), !0), k(x + y.length);
    }
    we(
      () => t.modelValue,
      (x) => {
        const g = Wt(x, m.value, t.formatter);
        g !== x && n("update:modelValue", g);
      }
    );
    const A = c(() => ({ gap: `${t.gap}px` })), D = c(() => [a.b(), a.m(u.value), a.is("disabled", o.value)]);
    return (x, g) => (i(), d("div", {
      class: r(D.value),
      style: J(A.value),
      role: "group"
    }, [
      (i(!0), d(re, null, ge(M.value, (y, b) => (i(), d("input", {
        key: b,
        ref_for: !0,
        ref: ($) => S($, b),
        class: r([l(a).e("cell"), l(a).is("focus", v.value === b)]),
        value: y,
        type: e.mask ? "password" : "text",
        inputmode: "numeric",
        autocomplete: "one-time-code",
        disabled: l(o),
        readonly: e.readonly,
        maxlength: "1",
        "aria-label": `第 ${b + 1} 位`,
        onInput: ($) => B(b, $),
        onKeydown: ($) => L(b, $),
        onPaste: ($) => C(b, $),
        onFocus: ($) => {
          v.value = b, n("focus", b);
        },
        onBlur: ($) => {
          v.value = -1, n("blur", b), l(f)("blur");
        }
      }, null, 42, fr))), 128))
    ], 6));
  }
});
function Fn(e, s) {
  const t = Array.from(`${e}|${s}`).reduce((u, f) => u + f.charCodeAt(0), 0), n = 21, a = Array.from({ length: n }, () => Array(n).fill(!1));
  function o(u, f) {
    for (let v = 0; v < 7; v += 1)
      for (let h = 0; h < 7; h += 1)
        a[u + v][f + h] = v === 0 || v === 6 || h === 0 || h === 6 || v >= 2 && v <= 4 && h >= 2 && h <= 4;
  }
  o(0, 0), o(0, 14), o(14, 0);
  for (let u = 8; u < 13; u += 1)
    a[6][u] = u % 2 === 0, a[u][6] = u % 2 === 0;
  for (let u = 0; u < n; u += 1)
    for (let f = 0; f < n; f += 1)
      u < 9 && f < 9 || u < 9 && f > 11 || u > 11 && f < 9 || (a[u][f] = (u * 17 + f * 13 + t & 3) === 0);
  return {
    size: n,
    get: (u, f) => {
      var v;
      return !!((v = a[u]) != null && v[f]);
    }
  };
}
const pr = {
  active: "",
  expired: "已过期",
  loading: "加载中",
  scanned: "已扫描"
};
function Nn(e, s) {
  return e && e.trim() ? e : s;
}
function hr(e, s) {
  if (typeof document > "u") return;
  const t = document.createElement("a");
  t.href = e, t.download = s, document.body.appendChild(t), t.click(), t.remove();
}
const mr = ["src"], gr = /* @__PURE__ */ ee({
  name: "XfQrcode",
  __name: "Qrcode",
  props: {
    value: { default: "" },
    size: { default: 160 },
    color: {},
    background: {},
    level: { default: "M" },
    margin: { default: 2 },
    dot: { default: "square" },
    anchor: { default: "square" },
    icon: {},
    iconSize: { default: 28 },
    bordered: { type: Boolean, default: !0 },
    status: { default: "active" },
    statusText: {}
  },
  emits: ["refresh"],
  setup(e, { expose: s, emit: t }) {
    const n = e, a = t, o = se("qrcode"), { t: u } = Tt(), f = E(null), v = E(Fn(n.value || "xfzh", n.level)), h = c(() => n.statusText ? n.statusText : n.status === "expired" ? u("qrcode.expired") : n.status === "loading" ? u("qrcode.loading") : n.status === "scanned" ? u("qrcode.scanned") : pr[n.status]), m = c(() => n.status === "expired" || n.status === "loading" || n.status === "scanned");
    async function p() {
      var D;
      const A = n.value || " ";
      try {
        const x = await import("./browser-ey6Iih3j.js").then((y) => y.b), g = ((D = x.default) == null ? void 0 : D.create) ?? x.create;
        if (g) {
          const y = g(A, { errorCorrectionLevel: n.level });
          v.value = {
            size: y.modules.size,
            get: (b, $) => !!y.modules.get(b, $)
          };
          return;
        }
      } catch {
      }
      v.value = Fn(A, n.level);
    }
    function M() {
      const A = f.value;
      if (!A) return;
      const D = Math.max(48, n.size), x = v.value, g = x.size + n.margin * 2, y = D / g, b = typeof window > "u" ? 1 : window.devicePixelRatio || 1;
      A.width = Math.round(D * b), A.height = Math.round(D * b), A.style.width = `${D}px`, A.style.height = `${D}px`;
      const $ = A.getContext("2d");
      if (!$) return;
      $.setTransform(b, 0, 0, b, 0, 0), $.fillStyle = Nn(n.background, "#ffffff"), $.fillRect(0, 0, D, D), $.fillStyle = Nn(n.color, "#2a2e30");
      const X = /* @__PURE__ */ new Set(["0:0", `0:${x.size - 7}`, `${x.size - 7}:0`]);
      function R(N, Q) {
        for (const Z of X) {
          const [oe, ve] = Z.split(":").map(Number);
          if (N >= oe && N < oe + 7 && Q >= ve && Q < ve + 7) return !0;
        }
        return !1;
      }
      for (let N = 0; N < x.size; N += 1)
        for (let Q = 0; Q < x.size; Q += 1) {
          if (!x.get(N, Q)) continue;
          const Z = (Q + n.margin) * y, oe = (N + n.margin) * y, de = R(N, Q) ? n.anchor : n.dot;
          if (de === "dot")
            $.beginPath(), $.arc(Z + y / 2, oe + y / 2, y * 0.38, 0, Math.PI * 2), $.fill();
          else if (de === "rounded" || de === "leaf") {
            const he = de === "leaf" ? y * 0.55 : y * 0.32;
            S($, Z + 0.15, oe + 0.15, y - 0.3, y - 0.3, he), $.fill();
          } else
            $.fillRect(Z, oe, y, y);
        }
    }
    function S(A, D, x, g, y, b) {
      const $ = Math.min(b, g / 2, y / 2);
      A.beginPath(), A.moveTo(D + $, x), A.arcTo(D + g, x, D + g, x + y, $), A.arcTo(D + g, x + y, D, x + y, $), A.arcTo(D, x + y, D, x, $), A.arcTo(D, x, D + g, x, $), A.closePath();
    }
    async function w() {
      await p(), await Te(), M();
    }
    function k(A = "image/png") {
      var D;
      return ((D = f.value) == null ? void 0 : D.toDataURL(A)) ?? "";
    }
    function B(A = "qrcode.png") {
      const D = k();
      D && hr(D, A);
    }
    s({ toDataURL: k, download: B, refresh: w }), Pe(w), we(
      () => [n.value, n.size, n.color, n.background, n.level, n.margin, n.dot, n.anchor],
      () => w()
    );
    const L = c(() => ({
      width: `${Math.max(48, n.size)}px`,
      height: `${Math.max(48, n.size)}px`
    })), C = c(() => `${n.iconSize}px`);
    return (A, D) => (i(), d("div", {
      class: r([l(o).b(), l(o).is("bordered", e.bordered), l(o).is(e.status)]),
      style: J(L.value)
    }, [
      T("canvas", {
        ref_key: "canvasRef",
        ref: f,
        class: r(l(o).e("canvas"))
      }, null, 2),
      e.icon && e.status === "active" ? (i(), d("div", {
        key: 0,
        class: r(l(o).e("icon")),
        style: J({ width: C.value, height: C.value })
      }, [
        T("img", {
          src: e.icon,
          alt: ""
        }, null, 8, mr)
      ], 6)) : V("", !0),
      m.value ? (i(), d("div", {
        key: 1,
        class: r(l(o).e("mask"))
      }, [
        e.status === "expired" ? (i(), ae(ne, {
          key: 0,
          name: "refresh-cw",
          size: 20
        })) : e.status === "scanned" ? (i(), ae(ne, {
          key: 1,
          name: "check",
          size: 20
        })) : V("", !0),
        T("span", null, W(h.value), 1),
        e.status === "expired" ? (i(), ae(St, {
          key: 2,
          size: "sm",
          type: "primary",
          onClick: D[0] || (D[0] = (x) => a("refresh"))
        }, {
          default: Ce(() => [
            xe(W(l(u)("qrcode.refresh")), 1)
          ]),
          _: 1
        })) : V("", !0)
      ], 2)) : V("", !0)
    ], 6));
  }
}), yr = ["id", "name", "value", "rows", "placeholder", "disabled", "readonly", "maxlength"], br = /* @__PURE__ */ ee({
  name: "XfTextarea",
  __name: "Textarea",
  props: {
    modelValue: { default: "" },
    placeholder: { default: "请输入" },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    rows: { default: 3 },
    autosize: { type: [Boolean, Object] },
    maxlength: {},
    showWordLimit: { type: Boolean },
    resize: { default: "vertical" },
    status: {},
    name: {},
    id: {}
  },
  emits: ["update:modelValue", "input", "change", "focus", "blur"],
  setup(e, { expose: s, emit: t }) {
    const n = e, a = t, o = se("textarea"), { disabled: u, status: f, notify: v } = He(n), h = E(null), m = c(() => n.modelValue ?? ""), p = c(() => [
      o.b(),
      o.is("disabled", u.value),
      o.is("error", f.value === "error"),
      o.is("success", f.value === "success"),
      o.m(n.resize === "none" ? "fixed" : n.resize)
    ]);
    function M() {
      const w = h.value, k = n.autosize;
      if (!w || !k) return;
      const B = getComputedStyle(w), L = Number.parseFloat(B.lineHeight) || 22, C = Number.parseFloat(B.paddingTop) + Number.parseFloat(B.paddingBottom), A = k === !0 ? n.rows : k.minRows ?? n.rows, D = k === !0 ? Number.POSITIVE_INFINITY : k.maxRows ?? Number.POSITIVE_INFINITY;
      w.style.height = "auto";
      const x = Math.min(D * L + C, Math.max(A * L + C, w.scrollHeight));
      w.style.height = `${x}px`;
    }
    function S(w) {
      const k = w.target.value;
      a("update:modelValue", k), a("input", k), v("change"), Te(M);
    }
    return Pe(M), we(() => n.modelValue, () => void Te(M)), s({ focus: () => {
      var w;
      return (w = h.value) == null ? void 0 : w.focus();
    } }), (w, k) => (i(), d("div", {
      class: r(p.value)
    }, [
      T("textarea", {
        id: e.id,
        ref_key: "areaRef",
        ref: h,
        class: r(l(o).e("inner")),
        name: e.name,
        value: m.value,
        rows: e.rows,
        placeholder: e.placeholder,
        disabled: l(u),
        readonly: e.readonly,
        maxlength: e.maxlength,
        onInput: S,
        onChange: k[0] || (k[0] = (B) => a("change", B.target.value)),
        onFocus: k[1] || (k[1] = (B) => a("focus", B)),
        onBlur: k[2] || (k[2] = (B) => {
          a("blur", B), l(v)("blur");
        })
      }, null, 42, yr),
      e.showWordLimit && e.maxlength ? (i(), d("span", {
        key: 0,
        class: r(l(o).e("count"))
      }, W(m.value.length) + "/" + W(e.maxlength), 3)) : V("", !0)
    ], 2));
  }
});
let On = 0;
function tt() {
  const e = Qe();
  return { next: () => (On += 1, e.value.zIndex + On) };
}
function bt(e) {
  const s = (e == null ? void 0 : e.matchWidth) !== !1, t = E(!1), n = E(null), a = E(null), o = E({}), { next: u } = tt();
  let f = 0;
  function v() {
    const w = n.value;
    if (!w) return;
    const k = w.getBoundingClientRect();
    o.value = {
      top: `${k.bottom + window.scrollY + 4}px`,
      left: `${k.left + window.scrollX}px`,
      zIndex: f,
      ...s ? { minWidth: `${Math.max(k.width, 160)}px` } : {}
    };
  }
  async function h() {
    f = u(), t.value = !0, await Te(), v();
  }
  function m() {
    t.value = !1;
  }
  function p() {
    t.value ? m() : h();
  }
  function M(w) {
    var B, L;
    if (!t.value) return;
    const k = w.target;
    k instanceof Node && ((B = n.value) != null && B.contains(k) || (L = a.value) != null && L.contains(k) || m());
  }
  function S() {
    t.value && v();
  }
  return document.addEventListener("pointerdown", M), window.addEventListener("resize", S), window.addEventListener("scroll", S, !0), Be(() => {
    document.removeEventListener("pointerdown", M), window.removeEventListener("resize", S), window.removeEventListener("scroll", S, !0);
  }), { visible: t, triggerRef: n, popperRef: a, style: o, open: h, close: m, toggle: p, place: v };
}
const kr = ["aria-disabled", "aria-expanded"], xr = ["value", "placeholder"], wr = ["value", "placeholder"], $r = ["disabled", "aria-selected", "onClick"], Mr = /* @__PURE__ */ ee({
  name: "XfSelect",
  __name: "Select",
  props: {
    modelValue: { default: void 0 },
    options: { default: () => [] },
    multiple: { type: Boolean },
    clearable: { type: Boolean },
    filterable: { type: Boolean },
    disabled: { type: Boolean },
    placeholder: { default: "请选择" },
    size: {},
    status: {},
    maxTagCount: {},
    filterOption: {}
  },
  emits: ["update:modelValue", "change", "clear", "search"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("select"), o = bt(), { disabled: u, size: f, status: v, notify: h } = He(t), m = E(""), p = E(0), M = c(() => Array.isArray(t.modelValue) ? t.modelValue : []), S = c(() => t.options.find((X) => X.value === t.modelValue)), w = c(() => {
      const X = m.value.trim().toLowerCase();
      return !t.filterable || !X ? t.options : t.options.filter(
        (R) => t.filterOption ? t.filterOption(m.value, R) : R.label.toLowerCase().includes(X)
      );
    }), k = c(() => {
      const X = t.options.filter((R) => M.value.includes(R.value));
      return !t.maxTagCount || X.length <= t.maxTagCount ? { shown: X, rest: 0 } : { shown: X.slice(0, t.maxTagCount), rest: X.length - t.maxTagCount };
    }), B = c(() => !t.clearable || u.value ? !1 : t.multiple ? M.value.length > 0 : t.modelValue !== void 0 && t.modelValue !== null && t.modelValue !== "");
    we(w, () => {
      p.value = 0;
    });
    function L(X) {
      return t.multiple ? M.value.includes(X.value) : X.value === t.modelValue;
    }
    function C(X) {
      n("update:modelValue", X), n("change", X), h("change");
    }
    function A(X) {
      if (!(X.disabled || u.value)) {
        if (t.multiple) {
          const R = L(X) ? M.value.filter((N) => N !== X.value) : [...M.value, X.value];
          C(R), m.value = "";
          return;
        }
        C(X.value), m.value = "", o.close();
      }
    }
    function D(X) {
      X.stopPropagation(), C(t.multiple ? [] : void 0), n("clear"), m.value = "";
    }
    function x(X, R) {
      R.stopPropagation(), C(M.value.filter((N) => N !== X));
    }
    async function g() {
      u.value || await (o.visible.value ? Promise.resolve(o.close()) : o.open());
    }
    function y(X) {
      if (!u.value) {
        if (X.key === "Escape") {
          o.close();
          return;
        }
        if (X.key === "ArrowDown" || X.key === "ArrowUp") {
          if (X.preventDefault(), !o.visible.value) {
            o.open();
            return;
          }
          const R = w.value.length;
          if (!R) return;
          p.value = X.key === "ArrowDown" ? (p.value + 1) % R : (p.value - 1 + R) % R;
        }
        if (X.key === "Enter" && o.visible.value) {
          X.preventDefault();
          const R = w.value[p.value];
          R && A(R);
        }
      }
    }
    function b(X) {
      m.value = X.target.value, n("search", m.value), o.visible.value || o.open();
    }
    const $ = c(() => [
      a.b(),
      a.m(f.value),
      a.is("disabled", u.value),
      a.is("open", o.visible.value),
      a.is("error", v.value === "error"),
      a.is("success", v.value === "success"),
      a.is("multiple", t.multiple)
    ]);
    return (X, R) => {
      var N, Q;
      return i(), d("div", {
        class: r($.value)
      }, [
        T("div", {
          ref: (Z) => l(o).triggerRef.value = Z,
          class: r(l(a).e("trigger")),
          role: "combobox",
          tabindex: "0",
          "aria-disabled": l(u) || void 0,
          "aria-haspopup": "listbox",
          "aria-expanded": l(o).visible.value,
          onClick: g,
          onKeydown: y,
          onBlur: R[2] || (R[2] = (Z) => l(h)("blur"))
        }, [
          e.multiple ? (i(), d("span", {
            key: 0,
            class: r(l(a).e("tags"))
          }, [
            (i(!0), d(re, null, ge(k.value.shown, (Z) => (i(), d("span", {
              key: Z.value,
              class: r(l(a).e("tag"))
            }, [
              xe(W(Z.label) + " ", 1),
              ce(ne, {
                name: "close",
                size: 12,
                onClick: (oe) => x(Z.value, oe)
              }, null, 8, ["onClick"])
            ], 2))), 128)),
            k.value.rest ? (i(), d("span", {
              key: 0,
              class: r(l(a).e("tag"))
            }, "+" + W(k.value.rest), 3)) : V("", !0),
            e.filterable ? (i(), d("input", {
              key: 1,
              class: r(l(a).e("search")),
              value: m.value,
              placeholder: M.value.length ? "" : e.placeholder,
              onInput: b,
              onClick: R[0] || (R[0] = ze(() => {
              }, ["stop"]))
            }, null, 42, xr)) : M.value.length ? V("", !0) : (i(), d("span", {
              key: 2,
              class: r(l(a).e("placeholder"))
            }, W(e.placeholder), 3))
          ], 2)) : (i(), d(re, { key: 1 }, [
            e.filterable ? (i(), d("input", {
              key: 0,
              class: r(l(a).e("search")),
              value: l(o).visible.value ? m.value : ((N = S.value) == null ? void 0 : N.label) ?? "",
              placeholder: e.placeholder,
              onInput: b,
              onClick: R[1] || (R[1] = ze((Z) => l(o).open(), ["stop"]))
            }, null, 42, wr)) : (i(), d("span", {
              key: 1,
              class: r(S.value ? l(a).e("value") : l(a).e("placeholder"))
            }, W(((Q = S.value) == null ? void 0 : Q.label) ?? e.placeholder), 3))
          ], 64)),
          B.value ? (i(), ae(ne, {
            key: 2,
            name: "close",
            size: 14,
            class: r(l(a).e("clear")),
            onClick: D
          }, null, 8, ["class"])) : V("", !0),
          ce(ne, {
            name: "chevron-down",
            size: 16,
            class: r(l(a).e("arrow"))
          }, null, 8, ["class"])
        ], 42, kr),
        (i(), ae(Oe, { to: "body" }, [
          l(o).visible.value ? (i(), d("div", {
            key: 0,
            ref: (Z) => l(o).popperRef.value = Z,
            class: r(l(a).e("panel")),
            style: J(l(o).style.value),
            role: "listbox"
          }, [
            (i(!0), d(re, null, ge(w.value, (Z, oe) => (i(), d("button", {
              key: Z.value,
              type: "button",
              class: r([l(a).e("option"), l(a).is("selected", L(Z)), l(a).is("active", oe === p.value), l(a).is("disabled", Z.disabled)]),
              disabled: Z.disabled,
              role: "option",
              "aria-selected": L(Z),
              onClick: (ve) => A(Z)
            }, [
              Y(X.$slots, "option", { option: Z }, () => [
                xe(W(Z.label), 1)
              ]),
              L(Z) ? (i(), ae(ne, {
                key: 0,
                name: "check",
                size: 14
              })) : V("", !0)
            ], 10, $r))), 128)),
            w.value.length ? V("", !0) : (i(), d("div", {
              key: 0,
              class: r(l(a).e("empty"))
            }, "无匹配结果", 2))
          ], 6)) : V("", !0)
        ]))
      ], 2);
    };
  }
}), Sl = Symbol("xf-checkbox-group"), Cr = ["name", "checked", "disabled", "aria-checked"], Tl = /* @__PURE__ */ ee({
  name: "XfCheckbox",
  __name: "Checkbox",
  props: {
    modelValue: { type: Boolean, default: !1 },
    value: { type: [String, Number, Boolean] },
    label: {},
    disabled: { type: Boolean },
    indeterminate: { type: Boolean },
    size: {},
    name: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("checkbox"), o = Le(Sl, null), { disabled: u, size: f, notify: v } = He(t), h = c(() => u.value || !!(o != null && o.disabled.value)), m = c(() => t.size ?? (o == null ? void 0 : o.size.value) ?? f.value), p = c(() => (o == null ? void 0 : o.optionType.value) ?? "default"), M = c(() => o && t.value !== void 0 ? o.has(t.value) : t.modelValue), S = c(() => [
      a.b(),
      a.m(m.value),
      a.m(p.value),
      a.is("checked", M.value),
      a.is("disabled", h.value),
      a.is("indeterminate", t.indeterminate && !M.value)
    ]);
    function w() {
      if (h.value) return;
      if (o && t.value !== void 0) {
        o.toggle(t.value), v("change");
        return;
      }
      const k = !t.modelValue;
      n("update:modelValue", k), n("change", k), v("change");
    }
    return (k, B) => {
      var L;
      return i(), d("label", {
        class: r(S.value)
      }, [
        T("input", {
          class: r(l(a).e("native")),
          type: "checkbox",
          name: e.name ?? ((L = l(o)) == null ? void 0 : L.name.value),
          checked: M.value,
          disabled: h.value,
          "aria-checked": e.indeterminate && !M.value ? "mixed" : M.value,
          onChange: w
        }, null, 42, Cr),
        T("span", {
          class: r(l(a).e("box")),
          "aria-hidden": "true"
        }, [
          e.indeterminate && !M.value ? (i(), ae(ne, {
            key: 0,
            name: "minus",
            size: 12
          })) : M.value ? (i(), ae(ne, {
            key: 1,
            name: "check",
            size: 12
          })) : V("", !0)
        ], 2),
        e.label || k.$slots.default ? (i(), d("span", {
          key: 0,
          class: r(l(a).e("label"))
        }, [
          Y(k.$slots, "default", {}, () => [
            xe(W(e.label), 1)
          ])
        ], 2)) : V("", !0)
      ], 2);
    };
  }
}), zr = /* @__PURE__ */ ee({
  name: "XfCheckboxGroup",
  __name: "CheckboxGroup",
  props: {
    modelValue: { default: () => [] },
    options: { default: () => [] },
    disabled: { type: Boolean },
    size: {},
    direction: { default: "horizontal" },
    optionType: { default: "default" },
    name: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("checkbox-group"), { disabled: o, notify: u } = He(t);
    function f(m) {
      return t.modelValue.includes(m);
    }
    function v(m) {
      const p = f(m) ? t.modelValue.filter((M) => M !== m) : [...t.modelValue, m];
      n("update:modelValue", p), n("change", p), u("change");
    }
    Ie(Sl, {
      name: c(() => t.name),
      disabled: o,
      size: c(() => t.size),
      optionType: c(() => t.optionType),
      has: f,
      toggle: v
    });
    const h = c(() => [
      a.b(),
      a.m(t.direction),
      a.m(t.optionType),
      a.is("disabled", o.value)
    ]);
    return (m, p) => (i(), d("div", {
      class: r(h.value),
      role: "group"
    }, [
      e.options.length ? (i(!0), d(re, { key: 0 }, ge(e.options, (M) => (i(), ae(Tl, {
        key: String(M.value),
        value: M.value,
        disabled: M.disabled
      }, {
        default: Ce(() => [
          xe(W(M.label), 1)
        ]),
        _: 2
      }, 1032, ["value", "disabled"]))), 128)) : Y(m.$slots, "default", {}, void 0, void 0, 1)
    ], 2));
  }
}), Bl = Symbol("xf-radio-group"), Sr = ["name", "checked", "disabled"], Vl = /* @__PURE__ */ ee({
  name: "XfRadio",
  __name: "Radio",
  props: {
    modelValue: { type: [String, Number, Boolean] },
    value: { type: [String, Number, Boolean] },
    label: {},
    disabled: { type: Boolean },
    size: {},
    name: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("radio"), o = Le(Bl, null), { disabled: u, size: f, notify: v } = He(t), h = c(() => u.value || !!(o != null && o.disabled.value)), m = c(() => t.size ?? (o == null ? void 0 : o.size.value) ?? f.value), p = c(() => (o == null ? void 0 : o.optionType.value) ?? "default"), M = c(() => o && t.value !== void 0 ? o.modelValue.value === t.value : t.modelValue === !0 || t.modelValue === t.value), S = c(() => [
      a.b(),
      a.m(m.value),
      a.m(p.value),
      a.is("checked", M.value),
      a.is("disabled", h.value)
    ]);
    function w() {
      if (!(h.value || t.value === void 0 && !o)) {
        if (o && t.value !== void 0) {
          o.select(t.value), v("change");
          return;
        }
        n("update:modelValue", t.value ?? !0), n("change", t.value ?? !0), v("change");
      }
    }
    return (k, B) => {
      var L;
      return i(), d("label", {
        class: r(S.value)
      }, [
        T("input", {
          class: r(l(a).e("native")),
          type: "radio",
          name: e.name ?? ((L = l(o)) == null ? void 0 : L.name.value),
          checked: M.value,
          disabled: h.value,
          onChange: w
        }, null, 42, Sr),
        T("span", {
          class: r(l(a).e("dot")),
          "aria-hidden": "true"
        }, null, 2),
        e.label || k.$slots.default ? (i(), d("span", {
          key: 0,
          class: r(l(a).e("label"))
        }, [
          Y(k.$slots, "default", {}, () => [
            xe(W(e.label), 1)
          ])
        ], 2)) : V("", !0)
      ], 2);
    };
  }
}), Tr = /* @__PURE__ */ ee({
  name: "XfRadioGroup",
  __name: "RadioGroup",
  props: {
    modelValue: { type: [String, Number, Boolean] },
    options: { default: () => [] },
    disabled: { type: Boolean },
    size: {},
    direction: { default: "horizontal" },
    optionType: { default: "default" },
    name: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("radio-group"), { disabled: o, notify: u } = He(t);
    function f(h) {
      n("update:modelValue", h), n("change", h), u("change");
    }
    Ie(Bl, {
      name: c(() => t.name),
      disabled: o,
      size: c(() => t.size),
      optionType: c(() => t.optionType),
      modelValue: c(() => t.modelValue),
      select: f
    });
    const v = c(() => [
      a.b(),
      a.m(t.direction),
      a.m(t.optionType),
      a.is("disabled", o.value)
    ]);
    return (h, m) => (i(), d("div", {
      class: r(v.value),
      role: "radiogroup"
    }, [
      e.options.length ? (i(!0), d(re, { key: 0 }, ge(e.options, (p) => (i(), ae(Vl, {
        key: String(p.value),
        value: p.value,
        disabled: p.disabled
      }, {
        default: Ce(() => [
          xe(W(p.label), 1)
        ]),
        _: 2
      }, 1032, ["value", "disabled"]))), 128)) : Y(h.$slots, "default", {}, void 0, void 0, 1)
    ], 2));
  }
}), Br = ["accept", "multiple", "disabled"], Vr = ["src"], Ar = ["onClick"], Lr = /* @__PURE__ */ ee({
  name: "XfUpload",
  __name: "Upload",
  props: {
    modelValue: { default: () => [] },
    accept: {},
    multiple: { type: Boolean, default: !0 },
    disabled: { type: Boolean },
    drag: { type: Boolean },
    listType: { default: "text" },
    limit: {},
    action: {},
    name: { default: "file" },
    headers: {},
    data: {},
    autoUpload: { type: Boolean, default: !0 },
    showFileList: { type: Boolean, default: !0 },
    status: {},
    beforeUpload: {},
    customRequest: {}
  },
  emits: ["update:modelValue", "change", "remove", "success", "error", "exceed"],
  setup(e, { expose: s, emit: t }) {
    const n = e, a = t, o = se("upload"), { disabled: u, notify: f } = He(n), v = E(null), h = E(!1), m = E([]);
    let p = 0;
    we(
      () => n.modelValue,
      (x) => {
        m.value = x;
      },
      { immediate: !0 }
    );
    const M = c(() => [
      o.b(),
      o.m(n.listType),
      o.is("disabled", u.value),
      o.is("drag", n.drag),
      o.is("over", h.value)
    ]);
    function S(x) {
      m.value = x, a("update:modelValue", x), a("change", x), f("change");
    }
    function w(x, g) {
      S(m.value.map((y) => y.uid === x ? { ...y, ...g } : y));
    }
    function k(x) {
      if (n.customRequest) {
        n.customRequest({
          file: x,
          onProgress: (b) => w(x.uid, { percent: b, status: "uploading" }),
          onSuccess: (b) => {
            w(x.uid, { status: "done", percent: 100, url: b ?? x.url }), a("success", { ...x, status: "done", percent: 100, url: b });
          },
          onError: () => {
            w(x.uid, { status: "error" }), a("error", { ...x, status: "error" });
          }
        });
        return;
      }
      if (!n.action) {
        w(x.uid, { status: "done", percent: 100 }), a("success", { ...x, status: "done", percent: 100 });
        return;
      }
      const g = new XMLHttpRequest(), y = new FormData();
      Object.entries(n.data ?? {}).forEach(([b, $]) => y.append(b, $)), x.raw && y.append(n.name, x.raw), g.upload.onprogress = (b) => {
        b.lengthComputable && w(x.uid, { status: "uploading", percent: Math.round(b.loaded / b.total * 100) });
      }, g.onload = () => {
        g.status >= 200 && g.status < 300 ? (w(x.uid, { status: "done", percent: 100 }), a("success", { ...x, status: "done", percent: 100 })) : (w(x.uid, { status: "error" }), a("error", { ...x, status: "error" }));
      }, g.onerror = () => {
        w(x.uid, { status: "error" }), a("error", { ...x, status: "error" });
      }, g.open("POST", n.action), Object.entries(n.headers ?? {}).forEach(([b, $]) => g.setRequestHeader(b, $)), g.send(y);
    }
    async function B(x) {
      if (u.value) return;
      const g = n.limit === void 0 ? x.length : Math.max(0, n.limit - m.value.length);
      x.length > g && a("exceed", x);
      const y = x.slice(0, g), b = m.value.length, $ = [...m.value];
      for (const R of y) {
        if (n.beforeUpload && !await n.beforeUpload(R, $))
          continue;
        const N = {
          uid: `${Date.now()}-${p++}`,
          name: R.name,
          size: R.size,
          type: R.type,
          status: n.autoUpload ? "uploading" : "ready",
          percent: 0,
          url: R.type.startsWith("image/") ? URL.createObjectURL(R) : void 0,
          raw: R
        };
        $.push(N);
      }
      const X = $.slice(b);
      S($), n.autoUpload && X.forEach(k);
    }
    function L(x) {
      const g = x.target;
      B(Array.from(g.files ?? [])), g.value = "";
    }
    function C(x) {
      var g;
      h.value = !1, !u.value && B(Array.from(((g = x.dataTransfer) == null ? void 0 : g.files) ?? []));
    }
    function A(x) {
      var g;
      (g = x.url) != null && g.startsWith("blob:") && URL.revokeObjectURL(x.url), S(m.value.filter((y) => y.uid !== x.uid)), a("remove", x);
    }
    function D() {
      var x;
      u.value || (x = v.value) == null || x.click();
    }
    return s({ open: D, submit: () => m.value.filter((x) => x.status === "ready").forEach(k) }), (x, g) => (i(), d("div", {
      class: r(M.value)
    }, [
      T("div", {
        class: r(l(o).e("trigger")),
        onClick: D,
        onDragover: g[0] || (g[0] = ze((y) => h.value = !0, ["prevent"])),
        onDragleave: g[1] || (g[1] = ze((y) => h.value = !1, ["prevent"])),
        onDrop: ze(C, ["prevent"])
      }, [
        T("input", {
          ref_key: "inputRef",
          ref: v,
          class: r(l(o).e("input")),
          type: "file",
          accept: e.accept,
          multiple: e.multiple,
          disabled: l(u),
          onChange: L
        }, null, 42, Br),
        Y(x.$slots, "default", {}, () => [
          T("span", {
            class: r(l(o).e("button"))
          }, [
            ce(ne, {
              name: "upload",
              size: 16
            }),
            xe(" " + W(e.drag ? "点击或拖拽文件到此处" : "选择文件"), 1)
          ], 2)
        ])
      ], 34),
      e.showFileList && m.value.length ? (i(), d("ul", {
        key: 0,
        class: r(l(o).e("list"))
      }, [
        (i(!0), d(re, null, ge(m.value, (y) => (i(), d("li", {
          key: y.uid,
          class: r([l(o).e("file"), l(o).is(y.status, !0)])
        }, [
          e.listType === "picture" && y.url ? (i(), d("img", {
            key: 0,
            class: r(l(o).e("thumb")),
            src: y.url,
            alt: ""
          }, null, 10, Vr)) : (i(), ae(ne, {
            key: 1,
            name: "file",
            size: 16
          })),
          T("span", {
            class: r(l(o).e("name"))
          }, W(y.name), 3),
          y.status === "uploading" ? (i(), d("span", {
            key: 2,
            class: r(l(o).e("percent"))
          }, W(y.percent) + "%", 3)) : V("", !0),
          T("button", {
            type: "button",
            class: r(l(o).e("remove")),
            "aria-label": "移除",
            onClick: ze((b) => A(y), ["stop"])
          }, [
            ce(ne, {
              name: "close",
              size: 14
            })
          ], 10, Ar)
        ], 2))), 128))
      ], 2)) : V("", !0)
    ], 2));
  }
}), Rr = ["aria-valuenow", "aria-valuemax", "aria-disabled"], Dr = ["disabled", "aria-label", "onMousemove", "onClick"], Ir = /* @__PURE__ */ ee({
  name: "XfRate",
  __name: "Rate",
  props: {
    modelValue: { default: 0 },
    count: { default: 5 },
    allowHalf: { type: Boolean },
    allowClear: { type: Boolean, default: !0 },
    disabled: { type: Boolean },
    size: {},
    color: {},
    voidColor: {},
    texts: { default: () => ["极差", "失望", "一般", "满意", "惊喜"] },
    showText: { type: Boolean }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("rate"), { disabled: o, notify: u } = He(t), f = E(null), v = c(() => t.size === "sm" ? 16 : t.size === "lg" ? 28 : 22), h = c(() => f.value ?? t.modelValue), m = c(() => {
      const B = Math.ceil(h.value) - 1;
      return B >= 0 ? t.texts[B] ?? "" : "";
    });
    function p(B, L) {
      if (!t.allowHalf) return L;
      const C = B.currentTarget.clientWidth || 1;
      return B.offsetX < C / 2 ? L - 0.5 : L;
    }
    function M(B) {
      n("update:modelValue", B), n("change", B), u("change");
    }
    function S(B) {
      o.value || M(t.allowClear && B === t.modelValue ? 0 : B);
    }
    function w(B) {
      if (o.value) return;
      const L = t.allowHalf ? 0.5 : 1;
      (B.key === "ArrowRight" || B.key === "ArrowUp") && (B.preventDefault(), M(Math.min(t.count, t.modelValue + L))), (B.key === "ArrowLeft" || B.key === "ArrowDown") && (B.preventDefault(), M(Math.max(0, t.modelValue - L)));
    }
    const k = c(() => [a.b(), a.m(t.size || "md"), a.is("disabled", o.value)]);
    return (B, L) => (i(), d("div", {
      class: r(k.value),
      role: "slider",
      "aria-valuenow": e.modelValue,
      "aria-valuemin": 0,
      "aria-valuemax": e.count,
      "aria-disabled": l(o) || void 0,
      tabindex: "0",
      onKeydown: w,
      onMouseleave: L[0] || (L[0] = (C) => f.value = null)
    }, [
      (i(!0), d(re, null, ge(e.count, (C) => (i(), d("button", {
        key: C,
        class: r(l(a).e("star")),
        type: "button",
        disabled: l(o),
        "aria-label": `${C} 星`,
        onMousemove: (A) => f.value = l(o) ? null : p(A, C),
        onClick: (A) => S(p(A, C))
      }, [
        ce(ne, {
          name: "star",
          size: v.value,
          style: J({ color: e.voidColor })
        }, null, 8, ["size", "style"]),
        T("span", {
          class: r(l(a).e("fill")),
          style: J({ width: `${Math.min(1, Math.max(0, h.value - C + 1)) * 100}%`, color: e.color })
        }, [
          ce(ne, {
            name: "star",
            size: v.value
          }, null, 8, ["size"])
        ], 6)
      ], 42, Dr))), 128)),
      e.showText ? (i(), d("span", {
        key: 0,
        class: r(l(a).e("text"))
      }, W(m.value), 3)) : V("", !0)
    ], 42, Rr));
  }
});
function ya(e) {
  return Math.max(0, Math.min(255, Math.round(e)));
}
function ia(e) {
  const s = (e || "").trim().replace("#", ""), t = s.length === 3 || s.length === 4 ? s.split("").map((o) => o + o).join("") : s;
  if (!/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(t)) return { r: 46, g: 139, b: 168, a: 1 };
  const n = Number.parseInt(t.slice(0, 6), 16), a = t.length === 8 ? Number.parseInt(t.slice(6, 8), 16) / 255 : 1;
  return { r: n >> 16 & 255, g: n >> 8 & 255, b: n & 255, a };
}
function ua({ r: e, g: s, b: t, a: n }) {
  const a = e / 255, o = s / 255, u = t / 255, f = Math.max(a, o, u), v = Math.min(a, o, u), h = f - v;
  let m = 0;
  return h !== 0 && (f === a ? m = (o - u) / h % 6 : f === o ? m = (u - a) / h + 2 : m = (a - o) / h + 4, m *= 60, m < 0 && (m += 360)), { h: m, s: f === 0 ? 0 : h / f, v: f, a: n };
}
function Wa({ h: e, s, v: t, a: n }) {
  const a = t * s, o = a * (1 - Math.abs(e / 60 % 2 - 1)), u = t - a;
  let f = 0, v = 0, h = 0;
  return e < 60 ? [f, v, h] = [a, o, 0] : e < 120 ? [f, v, h] = [o, a, 0] : e < 180 ? [f, v, h] = [0, a, o] : e < 240 ? [f, v, h] = [0, o, a] : e < 300 ? [f, v, h] = [o, 0, a] : [f, v, h] = [a, 0, o], { r: ya((f + u) * 255), g: ya((v + u) * 255), b: ya((h + u) * 255), a: n };
}
function ca(e) {
  return ya(e).toString(16).padStart(2, "0");
}
function Ka(e, s) {
  const t = `#${ca(e.r)}${ca(e.g)}${ca(e.b)}`;
  return s ? `${t}${ca(e.a * 255)}` : t;
}
const Er = ["disabled"], Pr = ["value"], Xr = ["aria-label", "onClick"], Hr = /* @__PURE__ */ ee({
  name: "XfColorPicker",
  __name: "ColorPicker",
  props: {
    modelValue: { default: "#2e8ba8" },
    disabled: { type: Boolean },
    showAlpha: { type: Boolean },
    presets: { default: () => ["#2e8ba8", "#488b67", "#d89b48", "#cb5753", "#2a2e30", "#ffffff"] },
    size: {},
    status: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("color-picker"), o = bt({ matchWidth: !1 }), { disabled: u, size: f, status: v, notify: h } = He(t), m = E(ua(ia(t.modelValue))), p = E(t.modelValue);
    we(
      () => t.modelValue,
      (x) => {
        m.value = ua(ia(x)), p.value = x;
      }
    );
    const M = c(() => Wa(m.value)), S = c(() => Ka(Wa({ h: m.value.h, s: 1, v: 1, a: 1 }), !1)), w = c(() => Ka(M.value, !!t.showAlpha));
    function k(x) {
      m.value = x;
      const g = Ka(Wa(x), !!t.showAlpha);
      p.value = g, n("update:modelValue", g), n("change", g), h("change");
    }
    function B(x, g) {
      const y = x.currentTarget;
      y.setPointerCapture(x.pointerId);
      const b = (X) => {
        const R = y.getBoundingClientRect(), N = Math.min(1, Math.max(0, (X.clientX - R.left) / R.width)), Q = Math.min(1, Math.max(0, (X.clientY - R.top) / R.height));
        g === "sv" && k({ ...m.value, s: N, v: 1 - Q }), g === "hue" && k({ ...m.value, h: N * 360 }), g === "alpha" && k({ ...m.value, a: N });
      };
      b(x);
      const $ = () => {
        y.removeEventListener("pointermove", b), y.removeEventListener("pointerup", $);
      };
      y.addEventListener("pointermove", b), y.addEventListener("pointerup", $);
    }
    function L() {
      const x = ua(ia(p.value));
      k(x);
    }
    function C(x) {
      p.value = x, k(ua(ia(x))), o.close();
    }
    const A = c(() => [
      a.b(),
      a.m(f.value),
      a.is("disabled", u.value),
      a.is("error", v.value === "error"),
      a.is("success", v.value === "success")
    ]), D = c(() => ({ backgroundColor: w.value }));
    return (x, g) => (i(), d("div", {
      class: r(A.value)
    }, [
      T("button", {
        ref: (y) => l(o).triggerRef.value = y,
        class: r(l(a).e("trigger")),
        type: "button",
        disabled: l(u),
        "aria-label": "选择颜色",
        onClick: g[0] || (g[0] = (y) => l(u) ? void 0 : l(o).toggle())
      }, [
        T("span", {
          class: r(l(a).e("swatch")),
          style: J(D.value)
        }, null, 6),
        T("span", {
          class: r(l(a).e("text"))
        }, W(w.value), 3)
      ], 10, Er),
      (i(), ae(Oe, { to: "body" }, [
        l(o).visible.value ? (i(), d("div", {
          key: 0,
          ref: (y) => l(o).popperRef.value = y,
          class: r(l(a).e("panel")),
          style: J(l(o).style.value)
        }, [
          T("div", {
            class: r(l(a).e("sv")),
            style: J({ backgroundColor: S.value }),
            onPointerdown: g[1] || (g[1] = (y) => B(y, "sv"))
          }, [
            T("span", {
              class: r(l(a).e("sv-white"))
            }, null, 2),
            T("span", {
              class: r(l(a).e("sv-black"))
            }, null, 2),
            T("span", {
              class: r(l(a).e("knob")),
              style: J({ left: `${m.value.s * 100}%`, top: `${(1 - m.value.v) * 100}%` })
            }, null, 6)
          ], 38),
          T("div", {
            class: r([l(a).e("slider"), l(a).e("hue")]),
            onPointerdown: g[2] || (g[2] = (y) => B(y, "hue"))
          }, [
            T("span", {
              class: r(l(a).e("knob")),
              style: J({ left: `${m.value.h / 360 * 100}%` })
            }, null, 6)
          ], 34),
          e.showAlpha ? (i(), d("div", {
            key: 0,
            class: r([l(a).e("slider"), l(a).e("alpha")]),
            onPointerdown: g[3] || (g[3] = (y) => B(y, "alpha"))
          }, [
            T("span", {
              class: r(l(a).e("alpha-bar")),
              style: J({ backgroundImage: `linear-gradient(90deg, transparent, ${S.value})` })
            }, null, 6),
            T("span", {
              class: r(l(a).e("knob")),
              style: J({ left: `${m.value.a * 100}%` })
            }, null, 6)
          ], 34)) : V("", !0),
          T("input", {
            class: r(l(a).e("hex")),
            value: p.value,
            "aria-label": "颜色值",
            onChange: g[4] || (g[4] = (y) => {
              p.value = y.target.value, L();
            })
          }, null, 42, Pr),
          e.presets.length ? (i(), d("div", {
            key: 1,
            class: r(l(a).e("presets"))
          }, [
            (i(!0), d(re, null, ge(e.presets, (y) => (i(), d("button", {
              key: y,
              type: "button",
              class: r(l(a).e("preset")),
              style: J({ backgroundColor: y }),
              "aria-label": y,
              onClick: (b) => C(y)
            }, null, 14, Xr))), 128))
          ], 2)) : V("", !0)
        ], 6)) : V("", !0)
      ]))
    ], 2));
  }
}), Fr = ["aria-disabled"], Nr = ["value", "placeholder"], Or = ["disabled", "onClick"], Wr = ["disabled", "onClick"], Kr = /* @__PURE__ */ ee({
  name: "XfCascader",
  __name: "Cascader",
  props: {
    modelValue: { default: () => [] },
    options: { default: () => [] },
    placeholder: { default: "请选择" },
    disabled: { type: Boolean },
    clearable: { type: Boolean },
    changeOnSelect: { type: Boolean },
    showAllLevels: { type: Boolean, default: !0 },
    separator: { default: " / " },
    filterable: { type: Boolean },
    size: {},
    status: {}
  },
  emits: ["update:modelValue", "change", "clear"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("cascader"), o = bt({ matchWidth: !1 }), { disabled: u, size: f, status: v, notify: h } = He(t), m = E([]), p = E("");
    function M(g, y, b = []) {
      if (!y.length) return b;
      const [$, ...X] = y, R = g.find((N) => N.value === $);
      return R ? M(R.children ?? [], X, [...b, R]) : null;
    }
    const S = c(() => M(t.options, t.modelValue) ?? []), w = c(() => {
      if (!S.value.length) return "";
      const g = S.value.map((y) => y.label);
      return t.showAllLevels ? g.join(t.separator) : g[g.length - 1];
    }), k = c(() => {
      var $;
      const g = [t.options], y = m.value.length ? m.value : t.modelValue;
      let b = t.options;
      for (const X of y) {
        const R = b.find((N) => N.value === X);
        if (!(($ = R == null ? void 0 : R.children) != null && $.length)) break;
        g.push(R.children), b = R.children;
      }
      return g;
    });
    function B(g, y = []) {
      var $;
      const b = [];
      for (const X of g) {
        const R = [...y, X];
        ($ = X.children) != null && $.length ? b.push(...B(X.children, R)) : b.push({
          labels: R.map((N) => N.label).join(t.separator),
          values: R.map((N) => N.value),
          options: R,
          disabled: R.some((N) => N.disabled)
        });
      }
      return b;
    }
    const L = c(() => {
      const g = p.value.trim().toLowerCase();
      return g ? B(t.options).filter((y) => y.labels.toLowerCase().includes(g)) : [];
    });
    function C(g, y) {
      var R;
      if (g.disabled || u.value) return;
      const b = [...m.value.slice(0, y), g.value];
      m.value = b;
      const $ = M(t.options, b) ?? [], X = !((R = g.children) != null && R.length);
      (X || t.changeOnSelect) && (n("update:modelValue", b), n("change", b, $), h("change")), X && (p.value = "", o.close());
    }
    function A(g) {
      g.disabled || (n("update:modelValue", g.values), n("change", g.values, g.options), h("change"), p.value = "", m.value = g.values, o.close());
    }
    function D(g) {
      g.stopPropagation(), m.value = [], p.value = "", n("update:modelValue", []), n("change", [], []), n("clear"), h("change");
    }
    const x = c(() => [
      a.b(),
      a.m(f.value),
      a.is("disabled", u.value),
      a.is("open", o.visible.value),
      a.is("error", v.value === "error"),
      a.is("success", v.value === "success")
    ]);
    return (g, y) => (i(), d("div", {
      class: r(x.value)
    }, [
      T("div", {
        ref: (b) => l(o).triggerRef.value = b,
        class: r(l(a).e("trigger")),
        role: "combobox",
        tabindex: "0",
        "aria-disabled": l(u) || void 0,
        onClick: y[2] || (y[2] = (b) => l(u) ? void 0 : l(o).toggle()),
        onKeydown: y[3] || (y[3] = nt((b) => l(o).close(), ["esc"])),
        onBlur: y[4] || (y[4] = (b) => l(h)("blur"))
      }, [
        e.filterable ? (i(), d("input", {
          key: 0,
          class: r(l(a).e("search")),
          value: l(o).visible.value ? p.value : w.value,
          placeholder: e.placeholder,
          onInput: y[0] || (y[0] = (b) => p.value = b.target.value),
          onClick: y[1] || (y[1] = ze((b) => l(o).open(), ["stop"]))
        }, null, 42, Nr)) : (i(), d("span", {
          key: 1,
          class: r(w.value ? l(a).e("value") : l(a).e("placeholder"))
        }, W(w.value || e.placeholder), 3)),
        e.clearable && w.value ? (i(), ae(ne, {
          key: 2,
          name: "close",
          size: 14,
          class: r(l(a).e("clear")),
          onClick: D
        }, null, 8, ["class"])) : V("", !0),
        ce(ne, {
          name: "chevron-down",
          size: 16,
          class: r(l(a).e("arrow"))
        }, null, 8, ["class"])
      ], 42, Fr),
      (i(), ae(Oe, { to: "body" }, [
        l(o).visible.value ? (i(), d("div", {
          key: 0,
          ref: (b) => l(o).popperRef.value = b,
          class: r(l(a).e("panel")),
          style: J(l(o).style.value)
        }, [
          e.filterable && p.value.trim() ? (i(), d("div", {
            key: 0,
            class: r(l(a).e("suggest"))
          }, [
            (i(!0), d(re, null, ge(L.value, (b) => (i(), d("button", {
              key: b.values.join("/"),
              type: "button",
              class: r(l(a).e("option")),
              disabled: b.disabled,
              onClick: ($) => A(b)
            }, W(b.labels), 11, Or))), 128)),
            L.value.length ? V("", !0) : (i(), d("div", {
              key: 0,
              class: r(l(a).e("empty"))
            }, "无匹配结果", 2))
          ], 2)) : (i(), d("div", {
            key: 1,
            class: r(l(a).e("columns"))
          }, [
            (i(!0), d(re, null, ge(k.value, (b, $) => (i(), d("div", {
              key: $,
              class: r(l(a).e("column"))
            }, [
              (i(!0), d(re, null, ge(b, (X) => {
                var R;
                return i(), d("button", {
                  key: X.value,
                  type: "button",
                  class: r([l(a).e("option"), l(a).is("active", m.value[$] === X.value || e.modelValue[$] === X.value)]),
                  disabled: X.disabled,
                  onClick: (N) => C(X, $)
                }, [
                  T("span", null, W(X.label), 1),
                  (R = X.children) != null && R.length ? (i(), ae(ne, {
                    key: 0,
                    name: "chevron-right",
                    size: 14
                  })) : V("", !0)
                ], 10, Wr);
              }), 128))
            ], 2))), 128))
          ], 2))
        ], 6)) : V("", !0)
      ]))
    ], 2));
  }
}), Yr = ["aria-label", "onClick"], qr = ["disabled", "onClick"], Ur = /* @__PURE__ */ ee({
  name: "XfTreeNodes",
  __name: "TreeNodes",
  props: {
    nodes: {},
    depth: {},
    expanded: {},
    selected: {},
    multiple: { type: Boolean }
  },
  emits: ["toggle", "pick"],
  setup(e, { emit: s }) {
    const t = s, n = se("tree-select");
    function a(o) {
      return String(o);
    }
    return (o, u) => {
      const f = aa("xf-tree-nodes");
      return i(), d("ul", {
        class: r(l(n).e("list"))
      }, [
        (i(!0), d(re, null, ge(e.nodes, (v) => {
          var h, m;
          return i(), d("li", {
            key: v.value
          }, [
            T("div", {
              class: r(l(n).e("row")),
              style: J({ paddingLeft: `${(e.depth ?? 0) * 16 + 4}px` })
            }, [
              (h = v.children) != null && h.length ? (i(), d("button", {
                key: 0,
                class: r(l(n).e("expand")),
                type: "button",
                "aria-label": e.expanded[a(v.value)] ? "收起" : "展开",
                onClick: ze((p) => t("toggle", v.value), ["stop"])
              }, [
                ce(ne, {
                  name: e.expanded[a(v.value)] ? "chevron-down" : "chevron-right",
                  size: 14
                }, null, 8, ["name"])
              ], 10, Yr)) : (i(), d("span", {
                key: 1,
                class: r(l(n).e("expand"))
              }, null, 2)),
              T("button", {
                type: "button",
                class: r([l(n).e("node"), l(n).is("selected", e.selected.includes(v.value)), l(n).is("disabled", v.disabled)]),
                disabled: v.disabled,
                onClick: (p) => t("pick", v)
              }, [
                e.multiple ? (i(), d("span", {
                  key: 0,
                  class: r([l(n).e("check"), l(n).is("on", e.selected.includes(v.value))])
                }, [
                  e.selected.includes(v.value) ? (i(), ae(ne, {
                    key: 0,
                    name: "check",
                    size: 12
                  })) : V("", !0)
                ], 2)) : V("", !0),
                T("span", null, W(v.label), 1)
              ], 10, qr)
            ], 6),
            (m = v.children) != null && m.length && e.expanded[a(v.value)] ? (i(), ae(f, {
              key: 0,
              nodes: v.children,
              depth: (e.depth ?? 0) + 1,
              expanded: e.expanded,
              selected: e.selected,
              multiple: e.multiple,
              onToggle: u[0] || (u[0] = (p) => t("toggle", p)),
              onPick: u[1] || (u[1] = (p) => t("pick", p))
            }, null, 8, ["nodes", "depth", "expanded", "selected", "multiple"])) : V("", !0)
          ]);
        }), 128))
      ], 2);
    };
  }
}), jr = ["aria-disabled"], Zr = ["value", "placeholder"], Gr = ["disabled", "onClick"], Qr = /* @__PURE__ */ ee({
  name: "XfTreeSelect",
  __name: "TreeSelect",
  props: {
    modelValue: {},
    data: { default: () => [] },
    multiple: { type: Boolean },
    checkStrictly: { type: Boolean },
    defaultExpandAll: { type: Boolean },
    filterable: { type: Boolean },
    clearable: { type: Boolean },
    disabled: { type: Boolean },
    placeholder: { default: "请选择" },
    size: {},
    status: {}
  },
  emits: ["update:modelValue", "change", "clear"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("tree-select"), o = bt(), { disabled: u, size: f, status: v, notify: h } = He(t), m = yt({}), p = E("");
    function M(y, b) {
      var $;
      for (const X of y)
        b(X), ($ = X.children) != null && $.length && M(X.children, b);
    }
    we(
      () => t.data,
      (y) => {
        t.defaultExpandAll && M(y, (b) => {
          var $;
          ($ = b.children) != null && $.length && (m[String(b.value)] = !0);
        });
      },
      { immediate: !0 }
    );
    function S(y, b) {
      for (const $ of y) {
        if ($.value === b) return $;
        const X = $.children ? S($.children, b) : void 0;
        if (X) return X;
      }
    }
    const w = c(() => t.multiple ? Array.isArray(t.modelValue) ? t.modelValue : [] : t.modelValue === void 0 || t.modelValue === null || t.modelValue === "" ? [] : [t.modelValue]), k = c(
      () => w.value.map((y) => {
        var b;
        return ((b = S(t.data, y)) == null ? void 0 : b.label) ?? String(y);
      }).join("、")
    ), B = c(() => {
      const y = [], b = p.value.trim().toLowerCase();
      return b && M(t.data, ($) => {
        $.label.toLowerCase().includes(b) && y.push($);
      }), y;
    });
    function L(y) {
      const b = y.disabled ? [] : [y.value];
      for (const $ of y.children ?? []) b.push(...L($));
      return b;
    }
    function C(y) {
      n("update:modelValue", y), n("change", y), h("change");
    }
    function A(y) {
      if (!(y.disabled || u.value)) {
        if (t.multiple) {
          const b = t.checkStrictly ? [y.value] : L(y), $ = new Set(w.value), X = b.every((R) => $.has(R));
          for (const R of b)
            X ? $.delete(R) : $.add(R);
          C([...$]);
          return;
        }
        C(y.value), p.value = "", o.close();
      }
    }
    function D(y) {
      const b = String(y);
      m[b] = !m[b];
    }
    function x(y) {
      y.stopPropagation(), C(t.multiple ? [] : void 0), n("clear");
    }
    const g = c(() => [
      a.b(),
      a.m(f.value),
      a.is("disabled", u.value),
      a.is("open", o.visible.value),
      a.is("error", v.value === "error"),
      a.is("success", v.value === "success")
    ]);
    return (y, b) => (i(), d("div", {
      class: r(g.value)
    }, [
      T("div", {
        ref: ($) => l(o).triggerRef.value = $,
        class: r(l(a).e("trigger")),
        role: "combobox",
        tabindex: "0",
        "aria-disabled": l(u) || void 0,
        onClick: b[2] || (b[2] = ($) => l(u) ? void 0 : l(o).toggle()),
        onKeydown: b[3] || (b[3] = nt(($) => l(o).close(), ["esc"])),
        onBlur: b[4] || (b[4] = ($) => l(h)("blur"))
      }, [
        e.filterable ? (i(), d("input", {
          key: 0,
          class: r(l(a).e("search")),
          value: l(o).visible.value ? p.value : k.value,
          placeholder: e.placeholder,
          onInput: b[0] || (b[0] = ($) => p.value = $.target.value),
          onClick: b[1] || (b[1] = ze(($) => l(o).open(), ["stop"]))
        }, null, 42, Zr)) : (i(), d("span", {
          key: 1,
          class: r(k.value ? l(a).e("value") : l(a).e("placeholder"))
        }, W(k.value || e.placeholder), 3)),
        e.clearable && w.value.length ? (i(), ae(ne, {
          key: 2,
          name: "close",
          size: 14,
          class: r(l(a).e("clear")),
          onClick: x
        }, null, 8, ["class"])) : V("", !0),
        ce(ne, {
          name: "chevron-down",
          size: 16,
          class: r(l(a).e("arrow"))
        }, null, 8, ["class"])
      ], 42, jr),
      (i(), ae(Oe, { to: "body" }, [
        l(o).visible.value ? (i(), d("div", {
          key: 0,
          ref: ($) => l(o).popperRef.value = $,
          class: r(l(a).e("panel")),
          style: J(l(o).style.value)
        }, [
          e.filterable && p.value.trim() ? (i(), d(re, { key: 0 }, [
            (i(!0), d(re, null, ge(B.value, ($) => (i(), d("button", {
              key: $.value,
              type: "button",
              class: r([l(a).e("node"), l(a).is("selected", w.value.includes($.value))]),
              disabled: $.disabled,
              onClick: (X) => A($)
            }, W($.label), 11, Gr))), 128)),
            B.value.length ? V("", !0) : (i(), d("div", {
              key: 0,
              class: r(l(a).e("empty"))
            }, "无匹配结果", 2))
          ], 64)) : (i(), ae(Ur, {
            key: 1,
            nodes: e.data,
            expanded: m,
            selected: w.value,
            multiple: e.multiple,
            onToggle: D,
            onPick: A
          }, null, 8, ["nodes", "expanded", "selected", "multiple"]))
        ], 6)) : V("", !0)
      ]))
    ], 2));
  }
}), Jr = ["value", "placeholder", "disabled"], _r = ["disabled", "onClick"], ei = /* @__PURE__ */ ee({
  name: "XfAutoComplete",
  __name: "AutoComplete",
  props: {
    modelValue: { default: "" },
    options: { default: () => [] },
    placeholder: { default: "请输入" },
    disabled: { type: Boolean },
    clearable: { type: Boolean },
    size: {},
    status: {},
    filterOption: {}
  },
  emits: ["update:modelValue", "change", "select", "search", "clear"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("auto-complete"), o = bt(), { disabled: u, size: f, status: v, notify: h } = He(t), m = E(0), p = c(
      () => t.options.map((C) => typeof C == "string" ? { value: C, label: C } : { ...C, label: C.label ?? C.value })
    ), M = c(() => {
      const C = t.modelValue.trim().toLowerCase();
      return p.value.filter((A) => C ? t.filterOption ? t.filterOption(t.modelValue, A) : (A.label ?? A.value).toLowerCase().includes(C) : !0);
    });
    function S(C) {
      n("update:modelValue", C), n("search", C), h("change"), o.visible.value || o.open();
    }
    function w(C) {
      C.disabled || (n("update:modelValue", C.value), n("change", C.value), n("select", C), h("change"), o.close());
    }
    function k() {
      n("update:modelValue", ""), n("change", ""), n("clear"), h("change");
    }
    function B(C) {
      if (C.key === "Escape" && o.close(), !!M.value.length) {
        if (C.key === "ArrowDown" || C.key === "ArrowUp") {
          C.preventDefault(), o.visible.value || o.open();
          const A = M.value.length;
          m.value = C.key === "ArrowDown" ? (m.value + 1) % A : (m.value - 1 + A) % A;
        }
        if (C.key === "Enter" && o.visible.value) {
          C.preventDefault();
          const A = M.value[m.value];
          A && w(A);
        }
      }
    }
    const L = c(() => [
      a.b(),
      a.m(f.value),
      a.is("disabled", u.value),
      a.is("error", v.value === "error"),
      a.is("success", v.value === "success")
    ]);
    return (C, A) => (i(), d("div", {
      class: r(L.value)
    }, [
      T("div", {
        ref: (D) => l(o).triggerRef.value = D,
        class: r(l(a).e("control"))
      }, [
        T("input", {
          class: r(l(a).e("inner")),
          value: e.modelValue,
          placeholder: e.placeholder,
          disabled: l(u),
          onInput: A[0] || (A[0] = (D) => S(D.target.value)),
          onFocus: A[1] || (A[1] = (D) => l(o).open()),
          onBlur: A[2] || (A[2] = (D) => l(h)("blur")),
          onKeydown: B
        }, null, 42, Jr),
        e.clearable && e.modelValue && !l(u) ? (i(), d("button", {
          key: 0,
          class: r(l(a).e("clear")),
          type: "button",
          "aria-label": "清空",
          onMousedown: A[3] || (A[3] = ze(() => {
          }, ["prevent"])),
          onClick: k
        }, [
          ce(ne, {
            name: "close",
            size: 14
          })
        ], 34)) : V("", !0)
      ], 2),
      (i(), ae(Oe, { to: "body" }, [
        l(o).visible.value && M.value.length ? (i(), d("div", {
          key: 0,
          ref: (D) => l(o).popperRef.value = D,
          class: r(l(a).e("panel")),
          style: J(l(o).style.value),
          role: "listbox"
        }, [
          (i(!0), d(re, null, ge(M.value, (D, x) => (i(), d("button", {
            key: D.value,
            type: "button",
            class: r([l(a).e("option"), l(a).is("active", x === m.value)]),
            disabled: D.disabled,
            onMousedown: A[4] || (A[4] = ze(() => {
            }, ["prevent"])),
            onClick: (g) => w(D)
          }, [
            Y(C.$slots, "option", { option: D }, () => [
              xe(W(D.label), 1)
            ])
          ], 42, _r))), 128))
        ], 6)) : V("", !0)
      ]))
    ], 2));
  }
}), ti = ["placeholder", "disabled"], ai = ["disabled", "onClick"], ni = { key: 0 }, li = ["disabled"], si = ["disabled"], oi = ["placeholder", "disabled"], ri = ["disabled", "onClick"], ii = { key: 0 }, ui = /* @__PURE__ */ ee({
  name: "XfTransfer",
  __name: "Transfer",
  props: {
    modelValue: { default: () => [] },
    data: { default: () => [] },
    titles: { default: () => ["可选项", "已选项"] },
    showSearch: { type: Boolean },
    disabled: { type: Boolean },
    filterPlaceholder: { default: "搜索" },
    oneWay: { type: Boolean }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("transfer"), { disabled: o, notify: u } = He(t), f = E(""), v = E(""), h = E([]), m = E([]), p = c(() => new Set(t.modelValue)), M = c(() => t.data.filter((D) => !p.value.has(D.key))), S = c(() => t.modelValue.map((D) => t.data.find((x) => x.key === D)).filter((D) => !!D));
    function w(D, x) {
      const g = x.trim().toLowerCase();
      return g ? D.filter((y) => {
        var b;
        return y.label.toLowerCase().includes(g) || ((b = y.description) == null ? void 0 : b.toLowerCase().includes(g));
      }) : D;
    }
    const k = c(() => w(M.value, f.value)), B = c(() => w(S.value, v.value));
    function L(D, x, g) {
      if (o.value || g) return;
      const y = D === "left" ? h : m;
      y.value = y.value.includes(x) ? y.value.filter((b) => b !== x) : [...y.value, x];
    }
    function C(D) {
      if (!o.value) {
        if (D === "right") {
          const x = h.value.filter((y) => M.value.some((b) => b.key === y && !b.disabled)), g = [...t.modelValue, ...x];
          h.value = [], n("update:modelValue", g), n("change", g, "right", x);
        } else {
          const x = m.value, g = t.modelValue.filter((y) => !x.includes(y));
          m.value = [], n("update:modelValue", g), n("change", g, "left", x);
        }
        u("change");
      }
    }
    const A = c(() => [a.b(), a.is("disabled", o.value)]);
    return (D, x) => (i(), d("div", {
      class: r(A.value)
    }, [
      T("section", {
        class: r(l(a).e("panel"))
      }, [
        T("header", {
          class: r(l(a).e("head"))
        }, [
          T("span", null, W(e.titles[0]), 1),
          T("span", null, W(h.value.length) + "/" + W(M.value.length), 1)
        ], 2),
        e.showSearch ? Ze((i(), d("input", {
          key: 0,
          "onUpdate:modelValue": x[0] || (x[0] = (g) => f.value = g),
          class: r(l(a).e("search")),
          placeholder: e.filterPlaceholder,
          disabled: l(o)
        }, null, 10, ti)), [
          [zt, f.value]
        ]) : V("", !0),
        T("ul", {
          class: r(l(a).e("list"))
        }, [
          (i(!0), d(re, null, ge(k.value, (g) => (i(), d("li", {
            key: g.key
          }, [
            T("button", {
              type: "button",
              class: r([l(a).e("item"), l(a).is("checked", h.value.includes(g.key))]),
              disabled: l(o) || g.disabled,
              onClick: (y) => L("left", g.key, g.disabled)
            }, [
              T("span", null, W(g.label), 1),
              g.description ? (i(), d("small", ni, W(g.description), 1)) : V("", !0)
            ], 10, ai)
          ]))), 128)),
          k.value.length ? V("", !0) : (i(), d("li", {
            key: 0,
            class: r(l(a).e("empty"))
          }, "无数据", 2))
        ], 2)
      ], 2),
      T("div", {
        class: r(l(a).e("ops"))
      }, [
        T("button", {
          type: "button",
          disabled: l(o) || !h.value.length,
          "aria-label": "移到右侧",
          onClick: x[1] || (x[1] = (g) => C("right"))
        }, [
          ce(ne, {
            name: "chevron-right",
            size: 16
          })
        ], 8, li),
        e.oneWay ? V("", !0) : (i(), d("button", {
          key: 0,
          type: "button",
          disabled: l(o) || !m.value.length,
          "aria-label": "移到左侧",
          onClick: x[2] || (x[2] = (g) => C("left"))
        }, [
          ce(ne, {
            name: "chevron-left",
            size: 16
          })
        ], 8, si))
      ], 2),
      T("section", {
        class: r(l(a).e("panel"))
      }, [
        T("header", {
          class: r(l(a).e("head"))
        }, [
          T("span", null, W(e.titles[1]), 1),
          T("span", null, W(m.value.length) + "/" + W(S.value.length), 1)
        ], 2),
        e.showSearch ? Ze((i(), d("input", {
          key: 0,
          "onUpdate:modelValue": x[3] || (x[3] = (g) => v.value = g),
          class: r(l(a).e("search")),
          placeholder: e.filterPlaceholder,
          disabled: l(o)
        }, null, 10, oi)), [
          [zt, v.value]
        ]) : V("", !0),
        T("ul", {
          class: r(l(a).e("list"))
        }, [
          (i(!0), d(re, null, ge(B.value, (g) => (i(), d("li", {
            key: g.key
          }, [
            T("button", {
              type: "button",
              class: r([l(a).e("item"), l(a).is("checked", m.value.includes(g.key))]),
              disabled: l(o) || g.disabled || e.oneWay,
              onClick: (y) => L("right", g.key, g.disabled)
            }, [
              T("span", null, W(g.label), 1),
              g.description ? (i(), d("small", ii, W(g.description), 1)) : V("", !0)
            ], 10, ri)
          ]))), 128)),
          B.value.length ? V("", !0) : (i(), d("li", {
            key: 0,
            class: r(l(a).e("empty"))
          }, "无数据", 2))
        ], 2)
      ], 2)
    ], 2));
  }
}), ci = ["value", "rows", "placeholder", "disabled"], di = ["disabled", "onClick"], fi = /* @__PURE__ */ ee({
  name: "XfMentions",
  __name: "Mentions",
  props: {
    modelValue: { default: "" },
    options: { default: () => [] },
    prefix: { default: "@" },
    split: { default: " " },
    rows: { default: 3 },
    placeholder: { default: "输入 @ 提及" },
    disabled: { type: Boolean },
    status: {},
    filterOption: {}
  },
  emits: ["update:modelValue", "change", "select", "search"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("mentions"), o = bt(), { disabled: u, status: f, notify: v } = He(t), h = E(null), m = E(0), p = E(0), M = c(() => Array.isArray(t.prefix) ? t.prefix : [t.prefix]), S = c(() => {
      const g = t.modelValue.slice(0, m.value);
      let y = null;
      for (const b of M.value) {
        const $ = g.lastIndexOf(b);
        if ($ < 0) continue;
        const X = g.slice($ + b.length);
        /\s/.test(X) || (!y || $ >= y.start) && (y = { start: $, query: X, prefix: b });
      }
      return y;
    }), w = c(() => {
      if (!S.value || !o.visible.value) return [];
      const g = S.value.query.toLowerCase();
      return t.options.filter((y) => {
        if (t.filterOption) return t.filterOption(S.value.query, y);
        const b = y.label ?? y.value;
        return !g || b.toLowerCase().includes(g) || y.value.toLowerCase().includes(g);
      });
    });
    function k(g, y) {
      m.value = y, n("update:modelValue", g), v("change"), S.value ? (n("search", S.value.query, S.value.prefix), o.open()) : o.close();
    }
    function B(g) {
      const y = g.target;
      k(y.value, y.selectionStart ?? y.value.length);
    }
    function L(g) {
      if (!S.value || g.disabled) return;
      const y = m.value, b = `${t.modelValue.slice(0, S.value.start)}${S.value.prefix}${g.value}${t.split}${t.modelValue.slice(y)}`, $ = S.value.start + S.value.prefix.length + g.value.length + t.split.length;
      n("update:modelValue", b), n("change", b), n("select", g, S.value.prefix), v("change"), o.close(), requestAnimationFrame(() => {
        var X, R;
        (X = h.value) == null || X.focus(), (R = h.value) == null || R.setSelectionRange($, $), m.value = $;
      });
    }
    function C(g) {
      const y = g instanceof Element ? g : (g == null ? void 0 : g.$el) instanceof Element ? g.$el : null;
      h.value = y, o.triggerRef.value = y;
    }
    function A() {
      S.value && o.open();
    }
    function D(g) {
      if (!(!o.visible.value || !w.value.length)) {
        if (g.key === "ArrowDown" || g.key === "ArrowUp") {
          g.preventDefault();
          const y = w.value.length;
          p.value = g.key === "ArrowDown" ? (p.value + 1) % y : (p.value - 1 + y) % y;
        }
        if (g.key === "Enter") {
          g.preventDefault();
          const y = w.value[p.value];
          y && L(y);
        }
        g.key === "Escape" && o.close();
      }
    }
    const x = c(() => [
      a.b(),
      a.is("disabled", u.value),
      a.is("error", f.value === "error"),
      a.is("success", f.value === "success")
    ]);
    return (g, y) => (i(), d("div", {
      class: r(x.value)
    }, [
      T("textarea", {
        ref: C,
        class: r(l(a).e("inner")),
        value: e.modelValue,
        rows: e.rows,
        placeholder: e.placeholder,
        disabled: l(u),
        onInput: B,
        onKeyup: y[0] || (y[0] = (b) => m.value = b.target.selectionStart ?? m.value),
        onClick: y[1] || (y[1] = (b) => {
          m.value = b.target.selectionStart ?? m.value, S.value ? l(o).open() : l(o).close();
        }),
        onKeydown: D,
        onFocus: A,
        onBlur: y[2] || (y[2] = (b) => l(v)("blur"))
      }, null, 42, ci),
      (i(), ae(Oe, { to: "body" }, [
        l(o).visible.value && w.value.length ? (i(), d("div", {
          key: 0,
          ref: (b) => l(o).popperRef.value = b,
          class: r(l(a).e("panel")),
          style: J(l(o).style.value),
          role: "listbox"
        }, [
          (i(!0), d(re, null, ge(w.value, (b, $) => (i(), d("button", {
            key: b.value,
            type: "button",
            class: r([l(a).e("option"), l(a).is("active", $ === p.value)]),
            disabled: b.disabled,
            onMousedown: y[3] || (y[3] = ze(() => {
            }, ["prevent"])),
            onClick: (X) => L(b)
          }, [
            Y(g.$slots, "option", { option: b }, () => [
              xe(W(b.label ?? b.value), 1)
            ])
          ], 42, di))), 128))
        ], 6)) : V("", !0)
      ]))
    ], 2));
  }
}), Al = ["YYYY", "MM", "DD", "HH", "hh", "mm", "ss", "ww", "A", "Q"];
function na(e) {
  return new Date(e.getTime());
}
function je(e) {
  const s = na(e);
  return s.setHours(0, 0, 0, 0), s;
}
function ot(e) {
  return new Date(e.getFullYear(), e.getMonth(), 1);
}
function mt(e, s) {
  const t = na(e);
  return t.setDate(t.getDate() + s), t;
}
function ut(e, s) {
  const t = na(e), n = t.getDate();
  t.setDate(1), t.setMonth(t.getMonth() + s);
  const a = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  return t.setDate(Math.min(n, a)), t;
}
function Ll(e, s) {
  return ut(e, s * 12);
}
function at(e, s) {
  return e.getFullYear() === s.getFullYear() && e.getMonth() === s.getMonth() && e.getDate() === s.getDate();
}
function pt(e, s) {
  return e.getFullYear() === s.getFullYear() && e.getMonth() === s.getMonth();
}
function en(e, s) {
  const t = je(e), n = (t.getDay() - s + 7) % 7;
  return mt(t, -n);
}
function Wn(e) {
  const s = mt(je(e), 3 - (e.getDay() + 6) % 7), t = new Date(s.getFullYear(), 0, 4), n = mt(je(t), 3 - (t.getDay() + 6) % 7), a = 1 + Math.round((s.getTime() - n.getTime()) / 864e5 / 7);
  return { year: s.getFullYear(), week: a };
}
function vi(e, s) {
  const t = new Date(e, 0, 4);
  return mt(en(t, 1), (s - 1) * 7);
}
function tn(e) {
  return Math.floor(e.getMonth() / 3) + 1;
}
function Ya(e, s) {
  return new Date(e, (s - 1) * 3, 1);
}
function Rl(e, s) {
  const t = ot(e), n = (t.getDay() - s + 7) % 7, a = mt(t, -n);
  return Array.from({ length: 42 }, (o, u) => mt(a, u));
}
function pi(e) {
  const s = e - (e % 12 + 12) % 12;
  return Array.from({ length: 12 }, (t, n) => s + n);
}
function hi(e) {
  return e.endsWith("range");
}
function mi(e) {
  return e === "dates" || e === "months";
}
function gi(e) {
  return e === "year" || e === "yearrange" ? "year" : e === "month" || e === "months" || e === "monthrange" ? "month" : e === "quarter" || e === "quarterrange" ? "quarter" : "day";
}
function yi(e, s = !1) {
  return e === "datetime" || e === "datetimerange" || s && (e === "date" || e === "daterange");
}
function bi(e) {
  switch (e) {
    case "week":
      return "YYYY-ww周";
    case "month":
    case "months":
    case "monthrange":
      return "YYYY-MM";
    case "quarter":
    case "quarterrange":
      return "YYYY-[Q]Q";
    case "year":
    case "yearrange":
      return "YYYY";
    case "datetime":
    case "datetimerange":
      return "YYYY-MM-DD HH:mm:ss";
    default:
      return "YYYY-MM-DD";
  }
}
function st(e) {
  return String(e).padStart(2, "0");
}
function da(e, s, t) {
  const n = Math.max(1, t || 1), a = [];
  for (let o = e; o <= s; o += n) a.push(o);
  return a;
}
function ki(e, s, t) {
  const n = e.getHours();
  switch (s) {
    case "YYYY":
      return String(t ? Wn(e).year : e.getFullYear());
    case "MM":
      return st(e.getMonth() + 1);
    case "DD":
      return st(e.getDate());
    case "HH":
      return st(n);
    case "hh":
      return st(n % 12 || 12);
    case "mm":
      return st(e.getMinutes());
    case "ss":
      return st(e.getSeconds());
    case "ww":
      return st(Wn(e).week);
    case "Q":
      return String(tn(e));
    case "A":
      return n < 12 ? "上午" : "下午";
    default:
      return s;
  }
}
function ht(e, s) {
  const t = s.includes("ww");
  let n = "";
  for (let a = 0; a < s.length; a += 1) {
    if (s[a] === "[") {
      const u = s.indexOf("]", a);
      if (u > a) {
        n += s.slice(a + 1, u), a = u;
        continue;
      }
    }
    const o = Al.find((u) => s.startsWith(u, a));
    if (o) {
      n += ki(e, o, t), a += o.length - 1;
      continue;
    }
    n += s[a];
  }
  return n;
}
function Zt(e, s) {
  const t = e.trim();
  if (!t) return null;
  let n = 0, a = 1970, o = 0, u = 1, f = 0, v = 0, h = 0, m = null, p = null, M = null, S = null;
  for (let k = 0; k < s.length; ) {
    if (s[k] === "[") {
      const L = s.indexOf("]", k);
      if (L < 0) return null;
      const C = s.slice(k + 1, L);
      if (!t.startsWith(C, n)) return null;
      n += C.length, k = L + 1;
      continue;
    }
    const B = Al.find((L) => s.startsWith(L, k));
    if (B === "A") {
      if (t.startsWith("上午", n) || t.startsWith("AM", n) || t.startsWith("am", n))
        p = "am", n += 2;
      else if (t.startsWith("下午", n) || t.startsWith("PM", n) || t.startsWith("pm", n))
        p = "pm", n += 2;
      else return null;
      k += 1;
      continue;
    }
    if (B === "YYYY") {
      const L = t.slice(n, n + 4);
      if (!/^\d{4}$/.test(L)) return null;
      a = Number(L), n += 4, k += 4;
      continue;
    }
    if (B === "Q") {
      const L = t[n];
      if (!L || !/[1-4]/.test(L)) return null;
      S = Number(L), n += 1, k += 1;
      continue;
    }
    if (B) {
      const L = t.slice(n, n + 2);
      if (!/^\d{2}$/.test(L)) return null;
      const C = Number(L);
      B === "MM" ? o = C - 1 : B === "DD" ? u = C : B === "HH" ? f = C : B === "hh" ? m = C : B === "mm" ? v = C : B === "ss" ? h = C : B === "ww" && (M = C), n += 2, k += 2;
      continue;
    }
    if (t[n] !== s[k]) return null;
    n += 1, k += 1;
  }
  if (n !== t.length) return null;
  if (m != null) {
    if (m < 1 || m > 12) return null;
    f = m % 12, p === "pm" && (f += 12);
  }
  if (M != null)
    return M < 1 || M > 53 ? null : vi(a, M);
  S != null && (o = (S - 1) * 3, u = 1);
  const w = new Date(a, o, u, f, v, h);
  return w.getFullYear() !== a || w.getMonth() !== o || w.getDate() !== u ? null : w;
}
function Ct(e, s) {
  if (e == null || e === "") return null;
  if (e instanceof Date) return Number.isNaN(e.getTime()) ? null : na(e);
  if (typeof e == "number") {
    const n = new Date(e);
    return Number.isNaN(n.getTime()) ? null : n;
  }
  if (s) {
    const n = Zt(e, s);
    if (n) return n;
  }
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? null : t;
}
function qa(e, s) {
  const t = na(e);
  return t.setHours(s.getHours(), s.getMinutes(), s.getSeconds(), 0), t;
}
function it(e, s) {
  return s === "year" ? e.getFullYear() : s === "month" ? e.getFullYear() * 12 + e.getMonth() : s === "quarter" ? e.getFullYear() * 4 + Math.floor(e.getMonth() / 3) : je(e).getTime();
}
function xi(e, s) {
  const t = [], n = je(s).getTime();
  for (let a = je(e); a.getTime() <= n && (t.push(a), !(t.length > 4e3)); a = mt(a, 1))
    ;
  return t;
}
const wi = ["disabled", "onClick"], $i = ["disabled", "onClick"], Mi = ["disabled", "onClick"], Ci = ["disabled"], zi = ["disabled"], an = /* @__PURE__ */ ee({
  name: "XfTimePanel",
  __name: "TimePanel",
  props: {
    modelValue: {},
    format: { default: "HH:mm:ss" },
    use12Hours: { type: Boolean },
    hourStep: { default: 1 },
    minuteStep: { default: 1 },
    secondStep: { default: 1 },
    disabled: { type: Boolean },
    hideDisabled: { type: Boolean },
    disabledHours: {},
    disabledMinutes: {},
    disabledSeconds: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("time-panel"), o = E(null), u = c(() => ({
      hour: /H|h/.test(t.format),
      minute: /m/.test(t.format),
      second: /s/.test(t.format),
      meridiem: t.use12Hours || t.format.includes("A")
    })), f = c(() => t.modelValue.getHours()), v = c(() => f.value >= 12);
    function h(y) {
      var X;
      const b = ((X = t.disabledHours) == null ? void 0 : X.call(t)) ?? [];
      if (!t.use12Hours && !t.format.includes("A") && !t.format.includes("h")) return b.includes(y);
      const $ = y % 12 + (v.value ? 12 : 0);
      return b.includes($ === 24 ? 12 : $);
    }
    function m(y) {
      var b;
      return (((b = t.disabledMinutes) == null ? void 0 : b.call(t, f.value)) ?? []).includes(y);
    }
    function p(y) {
      var b;
      return (((b = t.disabledSeconds) == null ? void 0 : b.call(t, f.value, t.modelValue.getMinutes())) ?? []).includes(y);
    }
    const M = c(() => {
      const y = t.use12Hours || t.format.includes("h") ? da(1, 12, t.hourStep) : da(0, 23, t.hourStep);
      return t.hideDisabled ? y.filter((b) => !h(b)) : y;
    }), S = c(() => {
      const y = da(0, 59, t.minuteStep);
      return t.hideDisabled ? y.filter((b) => !m(b)) : y;
    }), w = c(() => {
      const y = da(0, 59, t.secondStep);
      return t.hideDisabled ? y.filter((b) => !p(b)) : y;
    });
    function k(y) {
      t.disabled || n("update:modelValue", y);
    }
    function B(y) {
      if (h(y)) return;
      const b = new Date(t.modelValue.getTime());
      if (t.use12Hours || t.format.includes("h")) {
        const $ = y % 12;
        b.setHours(v.value ? $ + 12 : $);
      } else b.setHours(y);
      k(b);
    }
    function L(y) {
      if (m(y)) return;
      const b = new Date(t.modelValue.getTime());
      b.setMinutes(y), k(b);
    }
    function C(y) {
      if (p(y)) return;
      const b = new Date(t.modelValue.getTime());
      b.setSeconds(y), k(b);
    }
    function A(y) {
      if (y === v.value) return;
      const b = new Date(t.modelValue.getTime());
      b.setHours(b.getHours() + (y ? 12 : -12)), k(b);
    }
    function D(y) {
      return t.use12Hours || t.format.includes("h") ? (f.value % 12 || 12) === y : f.value === y;
    }
    function x() {
      var y;
      (y = o.value) == null || y.querySelectorAll(".is-selected").forEach((b) => {
        const $ = b, X = $.closest(".xf-time-panel__list");
        X && (X.scrollTop = $.offsetTop - X.clientHeight / 2 + $.clientHeight / 2);
      });
    }
    Pe(x), we(() => t.modelValue, async () => {
      await Te(), x();
    });
    function g(y) {
      return String(y).padStart(2, "0");
    }
    return (y, b) => (i(), d("div", {
      ref_key: "root",
      ref: o,
      class: r([l(a).b(), l(a).is("disabled", e.disabled)])
    }, [
      u.value.hour ? (i(), d("div", {
        key: 0,
        class: r(l(a).e("col"))
      }, [
        T("span", {
          class: r(l(a).e("label"))
        }, "时", 2),
        T("div", {
          class: r(l(a).e("list")),
          role: "listbox",
          "aria-label": "时"
        }, [
          (i(!0), d(re, null, ge(M.value, ($) => (i(), d("button", {
            key: $,
            type: "button",
            class: r([l(a).e("item"), l(a).is("selected", D($)), l(a).is("disabled", h($))]),
            disabled: e.disabled || h($),
            onClick: (X) => B($)
          }, W(g($)), 11, wi))), 128))
        ], 2)
      ], 2)) : V("", !0),
      u.value.minute ? (i(), d("div", {
        key: 1,
        class: r(l(a).e("col"))
      }, [
        T("span", {
          class: r(l(a).e("label"))
        }, "分", 2),
        T("div", {
          class: r(l(a).e("list")),
          role: "listbox",
          "aria-label": "分"
        }, [
          (i(!0), d(re, null, ge(S.value, ($) => (i(), d("button", {
            key: $,
            type: "button",
            class: r([l(a).e("item"), l(a).is("selected", e.modelValue.getMinutes() === $), l(a).is("disabled", m($))]),
            disabled: e.disabled || m($),
            onClick: (X) => L($)
          }, W(g($)), 11, $i))), 128))
        ], 2)
      ], 2)) : V("", !0),
      u.value.second ? (i(), d("div", {
        key: 2,
        class: r(l(a).e("col"))
      }, [
        T("span", {
          class: r(l(a).e("label"))
        }, "秒", 2),
        T("div", {
          class: r(l(a).e("list")),
          role: "listbox",
          "aria-label": "秒"
        }, [
          (i(!0), d(re, null, ge(w.value, ($) => (i(), d("button", {
            key: $,
            type: "button",
            class: r([l(a).e("item"), l(a).is("selected", e.modelValue.getSeconds() === $), l(a).is("disabled", p($))]),
            disabled: e.disabled || p($),
            onClick: (X) => C($)
          }, W(g($)), 11, Mi))), 128))
        ], 2)
      ], 2)) : V("", !0),
      u.value.meridiem ? (i(), d("div", {
        key: 3,
        class: r([l(a).e("col"), l(a).em("col", "meridiem")])
      }, [
        T("span", {
          class: r(l(a).e("label"))
        }, "午", 2),
        T("div", {
          class: r(l(a).e("list")),
          role: "listbox",
          "aria-label": "上午下午"
        }, [
          T("button", {
            type: "button",
            class: r([l(a).e("item"), l(a).is("selected", !v.value)]),
            disabled: e.disabled,
            onClick: b[0] || (b[0] = ($) => A(!1))
          }, "上午", 10, Ci),
          T("button", {
            type: "button",
            class: r([l(a).e("item"), l(a).is("selected", v.value)]),
            disabled: e.disabled,
            onClick: b[1] || (b[1] = ($) => A(!0))
          }, "下午", 10, zi)
        ], 2)
      ], 2)) : V("", !0)
    ], 2));
  }
}), Si = ["aria-expanded", "aria-disabled"], Ti = ["placeholder", "disabled", "readonly", "onKeydown"], Bi = ["placeholder", "disabled", "readonly", "onKeydown"], Vi = ["onClick"], Ai = ["onClick"], Li = ["onClick"], Ri = { key: 2 }, Di = ["onClick"], Ii = ["onClick"], Ei = ["data-date", "disabled", "onMouseenter", "onClick"], Pi = ["onMouseenter", "onClick"], Xi = ["onMouseenter", "onClick"], Hi = ["onMouseenter", "onClick"], Fi = /* @__PURE__ */ ee({
  name: "XfDatePicker",
  __name: "DatePicker",
  props: {
    modelValue: {},
    type: { default: "date" },
    format: {},
    valueFormat: {},
    placeholder: {},
    startPlaceholder: {},
    endPlaceholder: {},
    rangeSeparator: { default: "至" },
    clearable: { type: Boolean, default: !0 },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    editable: { type: Boolean, default: !0 },
    size: {},
    status: {},
    disabledDate: {},
    shortcuts: {},
    showTime: { type: Boolean },
    showToday: { type: Boolean, default: !0 },
    showNow: { type: Boolean, default: !0 },
    firstDayOfWeek: { default: 1 },
    defaultValue: {},
    unlinkPanels: { type: Boolean },
    hourStep: { default: 1 },
    minuteStep: { default: 1 },
    secondStep: { default: 1 },
    use12Hours: { type: Boolean },
    disabledHours: {},
    disabledMinutes: {},
    disabledSeconds: {}
  },
  emits: ["update:modelValue", "change", "clear"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("date-picker"), o = bt({ matchWidth: !1 }), { disabled: u, size: f, status: v, notify: h } = He(t), m = E(!1), p = E(ot(/* @__PURE__ */ new Date())), M = E(ut(p.value, 1)), S = E(p.value.getFullYear()), w = E("day"), k = E([]), B = E(null), L = E(["", ""]), C = E(!1), A = ["日", "一", "二", "三", "四", "五", "六"], D = Array.from({ length: 12 }, (_, ie) => `${ie + 1}月`), x = ["一季度", "二季度", "三季度", "四季度"], g = c(() => hi(t.type)), y = c(() => mi(t.type)), b = c(() => yi(t.type, t.showTime)), $ = c(() => t.format || t.valueFormat || bi(b.value && t.type === "date" ? "datetime" : b.value && t.type === "daterange" ? "datetimerange" : t.type)), X = c(() => t.type === "month" || t.type === "months" || t.type === "monthrange" ? "month" : t.type === "year" || t.type === "yearrange" ? "year" : t.type === "quarter" || t.type === "quarterrange" ? "quarter" : "day"), R = c(() => b.value || y.value), N = c(
      () => R.value || t.showToday && !b.value && X.value === "day" || t.showNow && b.value
    ), Q = c(() => k.value.length > 0 || L.value.some(Boolean)), Z = c(() => t.clearable && !u.value && !t.readonly && m.value && Q.value), oe = c(() => t.startPlaceholder ?? (b.value ? "开始时间" : "开始日期")), ve = c(() => t.endPlaceholder ?? (b.value ? "结束时间" : "结束日期")), de = c(() => t.placeholder ?? "请选择日期"), he = c(() => {
      const _ = (t.firstDayOfWeek % 7 + 7) % 7;
      return Array.from({ length: 7 }, (ie, pe) => A[(_ + pe) % 7]);
    }), ue = c(() => pi(S.value)), q = c(() => {
      if (!(g.value && w.value === "day")) return [{ key: "start", view: p.value, side: "start" }];
      const _ = t.unlinkPanels ? M.value : ut(p.value, 1);
      return [
        { key: "start", view: p.value, side: "start" },
        { key: "end", view: _, side: "end" }
      ];
    });
    function H() {
      const _ = t.modelValue;
      return _ == null || _ === "" ? [] : (Array.isArray(_) ? _ : [_]).map((pe) => Ct(pe, t.valueFormat || t.format)).filter((pe) => !!pe);
    }
    function O() {
      if (y.value) {
        L.value = [k.value.map((_) => ht(_, $.value)).join("、"), ""];
        return;
      }
      L.value = [
        k.value[0] ? ht(k.value[0], $.value) : "",
        k.value[1] ? ht(k.value[1], $.value) : ""
      ];
    }
    function P(_) {
      const ie = _.map((ke) => t.valueFormat ? ht(ke, t.valueFormat) : ke), pe = _.length === 0 ? null : g.value || y.value ? ie : ie[0];
      n("update:modelValue", pe), n("change", pe), h("change"), O();
    }
    function G(_, ie) {
      if (!t.disabledDate) return !1;
      if (X.value === "day") return xi(_, ie).some((pe) => t.disabledDate(pe));
      if (X.value === "month") {
        let pe = ot(_);
        const ke = ot(ie).getTime();
        for (; pe.getTime() <= ke; ) {
          if (t.disabledDate(pe)) return !0;
          pe = ut(pe, 1);
        }
      }
      return !1;
    }
    function j(_, ie) {
      k.value = _, C.value = ie, P(_), o.close();
    }
    function K(_) {
      const [ie, pe] = k.value;
      if (!ie || pe) {
        k.value = [_], B.value = null;
        return;
      }
      let ke = it(_, X.value) < it(ie, X.value) ? [_, ie] : [ie, _];
      G(ke[0], ke[1]) || (k.value = ke, b.value || j(ke, !0));
    }
    function le(_) {
      var ie;
      if (!((ie = t.disabledDate) != null && ie.call(t, _))) {
        if (t.type === "week") {
          j([en(_, t.firstDayOfWeek)], !0);
          return;
        }
        if (t.type === "dates") {
          const pe = k.value.some((ke) => at(ke, _));
          k.value = pe ? k.value.filter((ke) => !at(ke, _)) : [...k.value, je(_)];
          return;
        }
        if (g.value) {
          K(b.value ? qa(_, k.value[0] ?? _) : je(_));
          return;
        }
        if (b.value) {
          k.value = [qa(_, k.value[0] ?? /* @__PURE__ */ new Date())];
          return;
        }
        j([je(_)], !0);
      }
    }
    function $e(_, ie) {
      var Me;
      const pe = new Date(_, ie, 1);
      if (!((t.type === "month" || t.type === "months" || t.type === "monthrange") && ((Me = t.disabledDate) != null && Me.call(t, pe)))) {
        if (t.type === "month") {
          j([pe], !0);
          return;
        }
        if (t.type === "months") {
          const Xe = k.value.some((_e) => pt(_e, pe));
          k.value = Xe ? k.value.filter((_e) => !pt(_e, pe)) : [...k.value, pe];
          return;
        }
        if (t.type === "monthrange") {
          K(pe);
          return;
        }
        p.value = pe, w.value = "day";
      }
    }
    function Se(_, ie) {
      var ke;
      const pe = Ya(_, ie);
      if (!((ke = t.disabledDate) != null && ke.call(t, pe) && (t.type === "quarter" || t.type === "quarterrange"))) {
        if (t.type === "quarter") {
          j([pe], !0);
          return;
        }
        if (t.type === "quarterrange") {
          K(pe);
          return;
        }
        p.value = pe, w.value = "day";
      }
    }
    function Fe(_) {
      var pe;
      const ie = new Date(_, 0, 1);
      if (!((t.type === "year" || t.type === "yearrange") && ((pe = t.disabledDate) != null && pe.call(t, ie)))) {
        if (t.type === "year") {
          j([ie], !0);
          return;
        }
        if (t.type === "yearrange") {
          K(ie);
          return;
        }
        p.value = new Date(_, p.value.getMonth(), 1), S.value = _, t.type === "quarter" || t.type === "quarterrange" ? w.value = "quarter" : w.value = "month";
      }
    }
    function Ne(_, ie) {
      const pe = k.value.slice(), ke = pe[_];
      ke && (pe[_] = qa(ke, ie), k.value = pe);
    }
    function Re() {
      if (y.value) {
        j(k.value, !0);
        return;
      }
      if (g.value) {
        if (k.value.length < 2) return;
        j(k.value.slice(0, 2), !0);
        return;
      }
      k.value[0] && j([k.value[0]], !0);
    }
    function Ee() {
      var ie;
      const _ = /* @__PURE__ */ new Date();
      (ie = t.disabledDate) != null && ie.call(t, _) || (p.value = ot(_), w.value = "day", le(_));
    }
    function Ve() {
      var ie;
      const _ = /* @__PURE__ */ new Date();
      if (!((ie = t.disabledDate) != null && ie.call(t, _))) {
        if (p.value = ot(_), g.value) {
          k.value[0] ? k.value[1] || (k.value = [k.value[0], _]) : k.value = [_];
          return;
        }
        j([_], !0);
      }
    }
    function Ye(_) {
      const ie = typeof _.value == "function" ? _.value() : _.value, pe = (Array.isArray(ie) ? ie : [ie]).map((ke) => Ct(ke)).filter((ke) => !!ke);
      pe.length && j(g.value || y.value ? pe : [pe[0]], !0);
    }
    function Ae() {
      k.value = H(), O();
    }
    function Je(_) {
      const ie = H();
      return ie.length === _.length && ie.every((pe, ke) => pe.getTime() === _[ke].getTime());
    }
    function me() {
      var ie;
      if (!t.editable || y.value) {
        Ae();
        return;
      }
      if (g.value) {
        const pe = Zt(L.value[0], $.value), ke = Zt(L.value[1], $.value);
        if (!pe || !ke || G(pe, ke)) {
          Ae();
          return;
        }
        const Me = it(ke, X.value) < it(pe, X.value) ? [ke, pe] : [pe, ke];
        if (Je(Me)) {
          k.value = Me, O();
          return;
        }
        C.value = !0, k.value = Me, P(Me);
        return;
      }
      const _ = Zt(L.value[0], $.value);
      if (!_ || (ie = t.disabledDate) != null && ie.call(t, _)) {
        Ae();
        return;
      }
      if (Je([_])) {
        k.value = [_], O();
        return;
      }
      C.value = !0, k.value = [_], P([_]);
    }
    function ye() {
      u.value || t.readonly || o.visible.value || o.open();
    }
    function fe(_) {
      _.stopPropagation(), k.value = [], L.value = ["", ""], P([]), n("clear");
    }
    function De(_) {
      _.key === "Escape" && o.close(), _.key === "Enter" && (_.preventDefault(), me(), o.close());
    }
    function qe(_, ie) {
      if (g.value && t.unlinkPanels && w.value === "day") {
        _ === "start" ? p.value = ut(p.value, ie) : M.value = ut(M.value, ie);
        return;
      }
      p.value = ut(p.value, ie);
    }
    function Ge(_, ie) {
      if (w.value === "year") {
        S.value += ie * 12;
        return;
      }
      w.value === "day" ? qe(_, ie * 12) : p.value = Ll(p.value, ie);
    }
    function Aa(_) {
      return Rl(_, t.firstDayOfWeek);
    }
    function La() {
      const [_, ie] = k.value;
      return !g.value || !_ ? null : ie ?? B.value;
    }
    function kt(_) {
      const ie = La(), pe = k.value[0];
      if (!pe || !ie) return !1;
      const ke = Math.min(it(pe, X.value), it(ie, X.value)), Me = Math.max(it(pe, X.value), it(ie, X.value)), Xe = it(_, X.value);
      return Xe >= ke && Xe <= Me;
    }
    function dt(_) {
      !g.value || !(w.value === "day" && X.value === "day" || w.value === "month" && X.value === "month" || w.value === "year" && X.value === "year" || w.value === "quarter" && X.value === "quarter") || (B.value = _);
    }
    function la(_) {
      return `${_.getFullYear()}-${lt(_.getMonth() + 1)}-${lt(_.getDate())}`;
    }
    function lt(_) {
      return String(_).padStart(2, "0");
    }
    function sa(_) {
      if (t.type === "week") {
        const ie = k.value[0];
        if (!ie) return !1;
        const pe = en(ie, t.firstDayOfWeek), ke = je(_);
        return ke.getTime() >= pe.getTime() && ke.getTime() <= mt(pe, 6).getTime();
      }
      return t.type === "dates" ? k.value.some((ie) => at(ie, _)) : g.value && X.value === "day" ? k.value.some((ie) => at(ie, _)) : b.value && k.value[0] || k.value[0] ? at(k.value[0], _) : !1;
    }
    function xt(_, ie) {
      const pe = new Date(_, ie, 1);
      return t.type === "months" || t.type === "monthrange" ? k.value.some((ke) => pt(ke, pe)) : k.value[0] ? pt(k.value[0], pe) : !1;
    }
    function ft(_) {
      var ie;
      return t.type === "yearrange" ? k.value.some((pe) => pe.getFullYear() === _) : ((ie = k.value[0]) == null ? void 0 : ie.getFullYear()) === _;
    }
    function Ra(_, ie) {
      return t.type === "quarterrange" ? k.value.some((pe) => tn(pe) === ie && pe.getFullYear() === _) : !!k.value[0] && k.value[0].getFullYear() === _ && tn(k.value[0]) === ie;
    }
    return we(
      () => t.modelValue,
      () => {
        o.visible.value || (k.value = H(), O());
      },
      { immediate: !0, deep: !0 }
    ), we(
      () => o.visible.value,
      (_) => {
        if (_) {
          k.value = H();
          const ie = Ct(t.defaultValue, t.valueFormat || t.format), pe = k.value[0] ?? ie ?? /* @__PURE__ */ new Date();
          p.value = ot(pe), M.value = ut(p.value, 1), S.value = pe.getFullYear(), w.value = gi(t.type), B.value = null, O();
          return;
        }
        C.value ? C.value = !1 : me(), h("blur");
      }
    ), (_, ie) => (i(), d("div", {
      class: r([l(a).b(), l(a).m(l(f)), l(a).is("disabled", l(u)), l(a).is("range", g.value), l(a).is("error", l(v) === "error"), l(a).is("success", l(v) === "success")]),
      onMouseenter: ie[5] || (ie[5] = (pe) => m.value = !0),
      onMouseleave: ie[6] || (ie[6] = (pe) => m.value = !1),
      onKeydown: De
    }, [
      T("div", {
        ref: (pe) => l(o).triggerRef.value = pe,
        class: r(l(a).e("control")),
        role: "combobox",
        "aria-expanded": l(o).visible.value,
        "aria-haspopup": "dialog",
        "aria-disabled": l(u) || void 0,
        onClick: ye
      }, [
        Ze(T("input", {
          "onUpdate:modelValue": ie[0] || (ie[0] = (pe) => L.value[0] = pe),
          class: r(l(a).e("input")),
          placeholder: g.value ? oe.value : de.value,
          disabled: l(u),
          readonly: e.readonly || !e.editable,
          onFocus: ye,
          onKeydown: nt(ze(me, ["prevent"]), ["enter"])
        }, null, 42, Ti), [
          [zt, L.value[0]]
        ]),
        g.value ? (i(), d("span", {
          key: 0,
          class: r(l(a).e("separator"))
        }, W(e.rangeSeparator), 3)) : V("", !0),
        g.value ? Ze((i(), d("input", {
          key: 1,
          "onUpdate:modelValue": ie[1] || (ie[1] = (pe) => L.value[1] = pe),
          class: r(l(a).e("input")),
          placeholder: ve.value,
          disabled: l(u),
          readonly: e.readonly || !e.editable,
          onFocus: ye,
          onKeydown: nt(ze(me, ["prevent"]), ["enter"])
        }, null, 42, Bi)), [
          [zt, L.value[1]]
        ]) : V("", !0),
        Z.value ? (i(), d("button", {
          key: 2,
          type: "button",
          class: r(l(a).e("clear")),
          "aria-label": "清空",
          onClick: fe
        }, [
          ce(ne, {
            name: "close",
            size: 14
          })
        ], 2)) : (i(), ae(ne, {
          key: 3,
          name: "calendar",
          size: 16,
          class: r(l(a).e("icon"))
        }, null, 8, ["class"]))
      ], 10, Si),
      (i(), ae(Oe, { to: "body" }, [
        ce(rt, { name: "xf-picker" }, {
          default: Ce(() => {
            var pe;
            return [
              l(o).visible.value ? (i(), d("div", {
                key: 0,
                ref: (ke) => l(o).popperRef.value = ke,
                class: r(l(a).e("panel")),
                style: J(l(o).style.value),
                role: "dialog"
              }, [
                (pe = e.shortcuts) != null && pe.length ? (i(), d("div", {
                  key: 0,
                  class: r(l(a).e("shortcuts"))
                }, [
                  (i(!0), d(re, null, ge(e.shortcuts, (ke) => (i(), d("button", {
                    key: ke.label,
                    type: "button",
                    class: r(l(a).e("shortcut")),
                    onClick: (Me) => Ye(ke)
                  }, W(ke.label), 11, Vi))), 128))
                ], 2)) : V("", !0),
                T("div", {
                  class: r(l(a).e("main"))
                }, [
                  T("div", {
                    class: r(l(a).e("grids"))
                  }, [
                    (i(!0), d(re, null, ge(q.value, (ke) => (i(), d("section", {
                      key: ke.key,
                      class: r(l(a).e("grid"))
                    }, [
                      T("div", {
                        class: r(l(a).e("calendar"))
                      }, [
                        T("header", {
                          class: r(l(a).e("head"))
                        }, [
                          T("span", {
                            class: r(l(a).e("navs"))
                          }, [
                            g.value && w.value === "day" && ke.side === "end" ? V("", !0) : (i(), d("button", {
                              key: 0,
                              type: "button",
                              class: r(l(a).e("nav")),
                              "aria-label": "上一年",
                              onClick: (Me) => Ge(ke.side, -1)
                            }, [
                              ce(ne, {
                                name: "chevrons-left",
                                size: 16
                              })
                            ], 10, Ai)),
                            w.value === "day" && !(g.value && ke.side === "end") ? (i(), d("button", {
                              key: 1,
                              type: "button",
                              class: r(l(a).e("nav")),
                              "aria-label": "上一月",
                              onClick: (Me) => qe(ke.side, -1)
                            }, [
                              ce(ne, {
                                name: "chevron-left",
                                size: 16
                              })
                            ], 10, Li)) : V("", !0)
                          ], 2),
                          T("span", {
                            class: r(l(a).e("title"))
                          }, [
                            w.value === "day" ? (i(), d(re, { key: 0 }, [
                              T("button", {
                                type: "button",
                                onClick: ie[2] || (ie[2] = (Me) => w.value = "year")
                              }, W(ke.view.getFullYear()) + "年", 1),
                              T("button", {
                                type: "button",
                                onClick: ie[3] || (ie[3] = (Me) => w.value = "month")
                              }, W(ke.view.getMonth() + 1) + "月", 1)
                            ], 64)) : w.value === "month" || w.value === "quarter" ? (i(), d("button", {
                              key: 1,
                              type: "button",
                              onClick: ie[4] || (ie[4] = (Me) => w.value = "year")
                            }, W(p.value.getFullYear()) + "年", 1)) : (i(), d("span", Ri, W(ue.value[0]) + "年 - " + W(ue.value[11]) + "年", 1))
                          ], 2),
                          T("span", {
                            class: r(l(a).e("navs"))
                          }, [
                            w.value === "day" && !(g.value && ke.side === "start") ? (i(), d("button", {
                              key: 0,
                              type: "button",
                              class: r(l(a).e("nav")),
                              "aria-label": "下一月",
                              onClick: (Me) => qe(ke.side, 1)
                            }, [
                              ce(ne, {
                                name: "chevron-right",
                                size: 16
                              })
                            ], 10, Di)) : V("", !0),
                            g.value && w.value === "day" && ke.side === "start" ? V("", !0) : (i(), d("button", {
                              key: 1,
                              type: "button",
                              class: r(l(a).e("nav")),
                              "aria-label": "下一年",
                              onClick: (Me) => Ge(ke.side, 1)
                            }, [
                              ce(ne, {
                                name: "chevrons-right",
                                size: 16
                              })
                            ], 10, Ii))
                          ], 2)
                        ], 2),
                        w.value === "day" ? (i(), d(re, { key: 0 }, [
                          T("div", {
                            class: r(l(a).e("weeks"))
                          }, [
                            (i(!0), d(re, null, ge(he.value, (Me) => (i(), d("span", { key: Me }, W(Me), 1))), 128))
                          ], 2),
                          T("div", {
                            class: r(l(a).e("days"))
                          }, [
                            (i(!0), d(re, null, ge(Aa(ke.view), (Me) => {
                              var Xe, _e;
                              return i(), d("button", {
                                key: `${ke.key}-${Me.getFullYear()}-${Me.getMonth()}-${Me.getDate()}`,
                                type: "button",
                                class: r([l(a).e("cell"), l(a).is("outside", !l(pt)(Me, ke.view)), l(a).is("today", l(at)(Me, /* @__PURE__ */ new Date())), l(a).is("selected", sa(Me)), l(a).is("in-range", kt(Me)), l(a).is("disabled", !!((Xe = e.disabledDate) != null && Xe.call(e, Me)))]),
                                "data-date": la(Me),
                                disabled: !!((_e = e.disabledDate) != null && _e.call(e, Me)),
                                onMouseenter: (Bt) => dt(Me),
                                onClick: (Bt) => le(Me)
                              }, W(Me.getDate()), 43, Ei);
                            }), 128))
                          ], 2)
                        ], 64)) : w.value === "month" ? (i(), d("div", {
                          key: 1,
                          class: r(l(a).e("months"))
                        }, [
                          (i(!0), d(re, null, ge(l(D), (Me, Xe) => {
                            var _e;
                            return i(), d("button", {
                              key: Me,
                              type: "button",
                              class: r([l(a).e("cell"), l(a).is("selected", xt(p.value.getFullYear(), Xe)), l(a).is("in-range", e.type === "monthrange" && kt(new Date(p.value.getFullYear(), Xe, 1))), l(a).is("disabled", !!((_e = e.disabledDate) != null && _e.call(e, new Date(p.value.getFullYear(), Xe, 1))))]),
                              onMouseenter: (Bt) => dt(new Date(p.value.getFullYear(), Xe, 1)),
                              onClick: (Bt) => $e(p.value.getFullYear(), Xe)
                            }, W(Me), 43, Pi);
                          }), 128))
                        ], 2)) : w.value === "quarter" ? (i(), d("div", {
                          key: 2,
                          class: r(l(a).e("quarters"))
                        }, [
                          (i(), d(re, null, ge(x, (Me, Xe) => T("button", {
                            key: Me,
                            type: "button",
                            class: r([l(a).e("cell"), l(a).is("selected", Ra(p.value.getFullYear(), Xe + 1)), l(a).is("in-range", e.type === "quarterrange" && kt(l(Ya)(p.value.getFullYear(), Xe + 1)))]),
                            onMouseenter: (_e) => dt(l(Ya)(p.value.getFullYear(), Xe + 1)),
                            onClick: (_e) => Se(p.value.getFullYear(), Xe + 1)
                          }, W(Me), 43, Xi)), 64))
                        ], 2)) : (i(), d("div", {
                          key: 3,
                          class: r(l(a).e("years"))
                        }, [
                          (i(!0), d(re, null, ge(ue.value, (Me) => (i(), d("button", {
                            key: Me,
                            type: "button",
                            class: r([l(a).e("cell"), l(a).is("selected", ft(Me)), l(a).is("in-range", e.type === "yearrange" && kt(new Date(Me, 0, 1)))]),
                            onMouseenter: (Xe) => dt(new Date(Me, 0, 1)),
                            onClick: (Xe) => Fe(Me)
                          }, W(Me), 43, Hi))), 128))
                        ], 2))
                      ], 2),
                      b.value && w.value === "day" ? (i(), ae(an, {
                        key: 0,
                        "model-value": k.value[ke.side === "start" ? 0 : 1] || ke.view,
                        format: e.use12Hours ? "hh:mm:ss A" : "HH:mm:ss",
                        "use12-hours": e.use12Hours,
                        "hour-step": e.hourStep,
                        "minute-step": e.minuteStep,
                        "second-step": e.secondStep,
                        disabled: ke.side === "end" ? !k.value[1] : !k.value[0],
                        "disabled-hours": e.disabledHours,
                        "disabled-minutes": e.disabledMinutes,
                        "disabled-seconds": e.disabledSeconds,
                        "onUpdate:modelValue": (Me) => Ne(ke.side === "start" ? 0 : 1, Me)
                      }, null, 8, ["model-value", "format", "use12-hours", "hour-step", "minute-step", "second-step", "disabled", "disabled-hours", "disabled-minutes", "disabled-seconds", "onUpdate:modelValue"])) : V("", !0)
                    ], 2))), 128))
                  ], 2),
                  N.value ? (i(), d("footer", {
                    key: 0,
                    class: r(l(a).e("footer"))
                  }, [
                    e.showToday && !b.value && X.value === "day" ? (i(), d("button", {
                      key: 0,
                      type: "button",
                      class: r(l(a).e("link")),
                      onClick: Ee
                    }, "今天", 2)) : V("", !0),
                    e.showNow && b.value ? (i(), d("button", {
                      key: 1,
                      type: "button",
                      class: r(l(a).e("link")),
                      onClick: Ve
                    }, "此刻", 2)) : V("", !0),
                    R.value ? (i(), d("button", {
                      key: 2,
                      type: "button",
                      class: r(l(a).e("ok")),
                      onClick: Re
                    }, "确定", 2)) : V("", !0)
                  ], 2)) : V("", !0)
                ], 2)
              ], 6)) : V("", !0)
            ];
          }),
          _: 1
        })
      ]))
    ], 34));
  }
}), Ni = ["aria-expanded", "aria-disabled"], Oi = ["placeholder", "disabled", "readonly", "onKeydown"], Wi = ["placeholder", "disabled", "readonly", "onKeydown"], Ki = /* @__PURE__ */ ee({
  name: "XfTimePicker",
  __name: "TimePicker",
  props: {
    modelValue: {},
    format: {},
    valueFormat: {},
    placeholder: {},
    startPlaceholder: {},
    endPlaceholder: {},
    rangeSeparator: { default: "至" },
    range: { type: Boolean },
    clearable: { type: Boolean, default: !0 },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    editable: { type: Boolean, default: !0 },
    size: {},
    status: {},
    use12Hours: { type: Boolean },
    hourStep: { default: 1 },
    minuteStep: { default: 1 },
    secondStep: { default: 1 },
    hideDisabled: { type: Boolean },
    showNow: { type: Boolean, default: !0 },
    disabledHours: {},
    disabledMinutes: {},
    disabledSeconds: {}
  },
  emits: ["update:modelValue", "change", "clear"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("time-picker"), o = bt({ matchWidth: !1 }), { disabled: u, size: f, status: v, notify: h } = He(t), m = E(!1), p = E([]), M = E([/* @__PURE__ */ new Date(), /* @__PURE__ */ new Date()]), S = E(["", ""]), w = E(!1), k = c(() => t.format || (t.use12Hours ? "hh:mm:ss A" : "HH:mm:ss")), B = c(() => p.value.some(Boolean) || S.value.some(Boolean)), L = c(() => t.clearable && !u.value && !t.readonly && m.value && B.value), C = c(() => t.startPlaceholder ?? "开始时间"), A = c(() => t.endPlaceholder ?? "结束时间");
    function D() {
      const ue = t.modelValue;
      return ue == null || ue === "" ? [] : (Array.isArray(ue) ? ue : [ue]).map((H) => Ct(H, t.valueFormat || t.format)).filter((H) => !!H);
    }
    function x(ue, q) {
      const H = new Date((ue ?? /* @__PURE__ */ new Date()).getTime());
      return H.setHours(q.getHours(), q.getMinutes(), q.getSeconds(), 0), H;
    }
    function g(ue, q) {
      const H = Zt(ue, k.value);
      return H ? x(q, H) : null;
    }
    function y() {
      S.value = [p.value[0] ? ht(p.value[0], k.value) : "", p.value[1] ? ht(p.value[1], k.value) : ""];
    }
    function b(ue) {
      return !t.range || ue.length < 2 ? ue : ue[1].getTime() < ue[0].getTime() ? [ue[1], ue[0]] : ue;
    }
    function $(ue) {
      const q = b(ue);
      p.value = q;
      const H = q.map((P) => t.valueFormat ? ht(P, t.valueFormat) : P), O = q.length === 0 ? null : t.range ? H : H[0];
      n("update:modelValue", O), n("change", O), h("change"), y();
    }
    function X(ue, q) {
      const H = p.value.slice();
      H[ue] = q, M.value[ue] = q, p.value = H, t.range ? H[0] && H[1] ? $([H[0], H[1]]) : y() : $([H[0]]);
    }
    function R() {
      w.value = !0, t.range ? $([p.value[0] ?? M.value[0], p.value[1] ?? M.value[1]]) : p.value[0] || $([M.value[0]]), o.close();
    }
    function N() {
      const ue = /* @__PURE__ */ new Date();
      M.value[0] = ue, w.value = !0, $([ue]), o.close();
    }
    function Q() {
      p.value = D(), y();
    }
    function Z(ue) {
      const q = D(), H = b(ue);
      return q.length === H.length && q.every((O, P) => O.getTime() === H[P].getTime());
    }
    function oe() {
      if (!t.editable) {
        Q();
        return;
      }
      const ue = D();
      if (t.range) {
        const H = g(S.value[0], ue[0] ?? M.value[0]), O = g(S.value[1], ue[1] ?? M.value[1]);
        if (!H || !O) {
          Q();
          return;
        }
        const P = b([H, O]);
        if (Z(P)) {
          p.value = P, y();
          return;
        }
        w.value = !0, $(P);
        return;
      }
      const q = g(S.value[0], ue[0] ?? M.value[0]);
      if (!q) {
        Q();
        return;
      }
      if (Z([q])) {
        p.value = [q], y();
        return;
      }
      w.value = !0, $([q]);
    }
    function ve() {
      u.value || t.readonly || o.visible.value || o.open();
    }
    function de(ue) {
      ue.stopPropagation(), p.value = [], S.value = ["", ""], $([]), n("clear");
    }
    function he(ue) {
      ue.key === "Escape" && o.close(), ue.key === "Enter" && (ue.preventDefault(), oe(), o.close());
    }
    return we(
      () => t.modelValue,
      () => {
        o.visible.value || (p.value = D(), p.value[0] && (M.value[0] = p.value[0]), p.value[1] && (M.value[1] = p.value[1]), y());
      },
      { immediate: !0, deep: !0 }
    ), we(
      () => o.visible.value,
      (ue) => {
        if (ue) {
          p.value = D(), M.value = [p.value[0] ?? /* @__PURE__ */ new Date(), p.value[1] ?? /* @__PURE__ */ new Date()], y();
          return;
        }
        w.value ? w.value = !1 : oe(), h("blur");
      }
    ), (ue, q) => (i(), d("div", {
      class: r([l(a).b(), l(a).m(l(f)), l(a).is("disabled", l(u)), l(a).is("range", e.range), l(a).is("error", l(v) === "error"), l(a).is("success", l(v) === "success")]),
      onMouseenter: q[4] || (q[4] = (H) => m.value = !0),
      onMouseleave: q[5] || (q[5] = (H) => m.value = !1),
      onKeydown: he
    }, [
      T("div", {
        ref: (H) => l(o).triggerRef.value = H,
        class: r(l(a).e("control")),
        role: "combobox",
        "aria-expanded": l(o).visible.value,
        "aria-haspopup": "dialog",
        "aria-disabled": l(u) || void 0,
        onClick: ve
      }, [
        Ze(T("input", {
          "onUpdate:modelValue": q[0] || (q[0] = (H) => S.value[0] = H),
          class: r(l(a).e("input")),
          placeholder: e.range ? C.value : e.placeholder || "请选择时间",
          disabled: l(u),
          readonly: e.readonly || !e.editable,
          onFocus: ve,
          onKeydown: nt(ze(oe, ["prevent"]), ["enter"])
        }, null, 42, Oi), [
          [zt, S.value[0]]
        ]),
        e.range ? (i(), d("span", {
          key: 0,
          class: r(l(a).e("separator"))
        }, W(e.rangeSeparator), 3)) : V("", !0),
        e.range ? Ze((i(), d("input", {
          key: 1,
          "onUpdate:modelValue": q[1] || (q[1] = (H) => S.value[1] = H),
          class: r(l(a).e("input")),
          placeholder: A.value,
          disabled: l(u),
          readonly: e.readonly || !e.editable,
          onFocus: ve,
          onKeydown: nt(ze(oe, ["prevent"]), ["enter"])
        }, null, 42, Wi)), [
          [zt, S.value[1]]
        ]) : V("", !0),
        L.value ? (i(), d("button", {
          key: 2,
          type: "button",
          class: r(l(a).e("clear")),
          "aria-label": "清空",
          onClick: de
        }, [
          ce(ne, {
            name: "close",
            size: 14
          })
        ], 2)) : (i(), ae(ne, {
          key: 3,
          name: "clock",
          size: 16,
          class: r(l(a).e("icon"))
        }, null, 8, ["class"]))
      ], 10, Ni),
      (i(), ae(Oe, { to: "body" }, [
        ce(rt, { name: "xf-picker" }, {
          default: Ce(() => [
            l(o).visible.value ? (i(), d("div", {
              key: 0,
              ref: (H) => l(o).popperRef.value = H,
              class: r(l(a).e("panel")),
              style: J(l(o).style.value),
              role: "dialog"
            }, [
              T("div", {
                class: r([l(a).e("body"), l(a).is("range", e.range)])
              }, [
                T("section", {
                  class: r(l(a).e("side"))
                }, [
                  e.range ? (i(), d("span", {
                    key: 0,
                    class: r(l(a).e("caption"))
                  }, "开始", 2)) : V("", !0),
                  ce(an, {
                    "model-value": p.value[0] || M.value[0],
                    format: k.value,
                    "use12-hours": e.use12Hours,
                    "hour-step": e.hourStep,
                    "minute-step": e.minuteStep,
                    "second-step": e.secondStep,
                    "hide-disabled": e.hideDisabled,
                    "disabled-hours": e.disabledHours,
                    "disabled-minutes": e.disabledMinutes,
                    "disabled-seconds": e.disabledSeconds,
                    "onUpdate:modelValue": q[2] || (q[2] = (H) => X(0, H))
                  }, null, 8, ["model-value", "format", "use12-hours", "hour-step", "minute-step", "second-step", "hide-disabled", "disabled-hours", "disabled-minutes", "disabled-seconds"])
                ], 2),
                e.range ? (i(), d("span", {
                  key: 0,
                  class: r(l(a).e("split"))
                }, W(e.rangeSeparator), 3)) : V("", !0),
                e.range ? (i(), d("section", {
                  key: 1,
                  class: r(l(a).e("side"))
                }, [
                  T("span", {
                    class: r(l(a).e("caption"))
                  }, "结束", 2),
                  ce(an, {
                    "model-value": p.value[1] || M.value[1],
                    format: k.value,
                    "use12-hours": e.use12Hours,
                    "hour-step": e.hourStep,
                    "minute-step": e.minuteStep,
                    "second-step": e.secondStep,
                    "hide-disabled": e.hideDisabled,
                    "disabled-hours": e.disabledHours,
                    "disabled-minutes": e.disabledMinutes,
                    "disabled-seconds": e.disabledSeconds,
                    "onUpdate:modelValue": q[3] || (q[3] = (H) => X(1, H))
                  }, null, 8, ["model-value", "format", "use12-hours", "hour-step", "minute-step", "second-step", "hide-disabled", "disabled-hours", "disabled-minutes", "disabled-seconds"])
                ], 2)) : V("", !0)
              ], 2),
              T("footer", {
                class: r(l(a).e("footer"))
              }, [
                e.showNow && !e.range ? (i(), d("button", {
                  key: 0,
                  type: "button",
                  class: r(l(a).e("link")),
                  onClick: N
                }, "此刻", 2)) : V("", !0),
                T("button", {
                  type: "button",
                  class: r(l(a).e("ok")),
                  onClick: R
                }, "确定", 2)
              ], 2)
            ], 6)) : V("", !0)
          ]),
          _: 1
        })
      ]))
    ], 34));
  }
}), Yi = ["public", "traditional", "solar-term", "memorial"], Kn = {
  extra: 0,
  public: 1,
  traditional: 2,
  "solar-term": 3,
  memorial: 4
}, Ba = [
  19416,
  19168,
  42352,
  21717,
  53856,
  55632,
  91476,
  22176,
  39632,
  21970,
  19168,
  42422,
  42192,
  53840,
  119381,
  46400,
  54944,
  44450,
  38320,
  84343,
  18800,
  42160,
  46261,
  27216,
  27968,
  109396,
  11104,
  38256,
  21234,
  18800,
  25958,
  54432,
  59984,
  28309,
  23248,
  11104,
  100067,
  37600,
  116951,
  51536,
  54432,
  120998,
  46416,
  22176,
  107956,
  9680,
  37584,
  53938,
  43344,
  46423,
  27808,
  46416,
  86869,
  19872,
  42416,
  83315,
  21168,
  43432,
  59728,
  27296,
  44710,
  43856,
  19296,
  43748,
  42352,
  21088,
  62051,
  55632,
  23383,
  22176,
  38608,
  19925,
  19152,
  42192,
  54484,
  53840,
  54616,
  46400,
  46752,
  103846,
  38320,
  18864,
  43380,
  42160,
  45690,
  27216,
  27968,
  44870,
  43872,
  38256,
  19189,
  18800,
  25776,
  29859,
  59984,
  27480,
  23232,
  43872,
  38613,
  37600,
  51552,
  55636,
  54432,
  55888,
  30034,
  22176,
  43959,
  9680,
  37584,
  51893,
  43344,
  46240,
  47780,
  44368,
  21977,
  19360,
  42416,
  86390,
  21168,
  43312,
  31060,
  27296,
  44368,
  23378,
  19296,
  42726,
  42208,
  53856,
  60005,
  54576,
  23200,
  30371,
  38608,
  19195,
  19152,
  42192,
  118966,
  53840,
  54560,
  56645,
  46496,
  22224,
  21938,
  18864,
  42359,
  42160,
  43600,
  111189,
  27936,
  44448,
  84835,
  37744,
  18936,
  18800,
  25776,
  92326,
  59984,
  27424,
  108228,
  43744,
  41696,
  53987,
  51552,
  54615,
  54432,
  55888,
  23893,
  22176,
  42704,
  21972,
  21200,
  43448,
  43344,
  46240,
  46758,
  44368,
  21920,
  43940,
  42416,
  21168,
  45683,
  26928,
  29495,
  27296,
  44368,
  84821,
  19296,
  42352,
  21732,
  53600,
  59752,
  54560,
  55968,
  92838,
  22224,
  19168,
  43476,
  41680,
  53584,
  62034,
  54560
], qi = [
  0,
  21208,
  42467,
  63836,
  85337,
  107014,
  128867,
  150921,
  173149,
  195551,
  218072,
  240693,
  263343,
  285989,
  308563,
  331033,
  353350,
  375494,
  397447,
  419210,
  440795,
  462224,
  483532,
  504758
], Ui = [
  "小寒",
  "大寒",
  "立春",
  "雨水",
  "惊蛰",
  "春分",
  "清明",
  "谷雨",
  "立夏",
  "小满",
  "芒种",
  "夏至",
  "小暑",
  "大暑",
  "立秋",
  "处暑",
  "白露",
  "秋分",
  "寒露",
  "霜降",
  "立冬",
  "小雪",
  "大雪",
  "冬至"
], ji = [
  ["01-01", "元旦", "public"],
  ["02-14", "情人节", "memorial"],
  ["03-08", "妇女节", "memorial"],
  ["03-12", "植树节", "memorial"],
  ["04-01", "愚人节", "memorial"],
  ["05-01", "劳动节", "public"],
  ["05-04", "青年节", "memorial"],
  ["05-12", "护士节", "memorial"],
  ["06-01", "儿童节", "memorial"],
  ["07-01", "建党节", "memorial"],
  ["08-01", "建军节", "memorial"],
  ["09-10", "教师节", "memorial"],
  ["09-18", "九一八", "memorial"],
  ["10-01", "国庆节", "public"],
  ["10-31", "万圣节", "memorial"],
  ["12-13", "国家公祭日", "memorial"],
  ["12-24", "平安夜", "memorial"],
  ["12-25", "圣诞节", "memorial"]
], Zi = [
  [1, 1, "春节"],
  [1, 15, "元宵节"],
  [2, 2, "龙抬头"],
  [5, 5, "端午节"],
  [7, 7, "七夕"],
  [7, 15, "中元节"],
  [8, 15, "中秋节"],
  [9, 9, "重阳节"],
  [10, 1, "寒衣节"],
  [10, 15, "下元节"],
  [12, 8, "腊八节"],
  [12, 23, "北方小年"],
  [12, 24, "南方小年"]
], Yn = /* @__PURE__ */ new Map();
function $a(e) {
  return String(e).padStart(2, "0");
}
function Dl(e) {
  return `${e.getFullYear()}-${$a(e.getMonth() + 1)}-${$a(e.getDate())}`;
}
function Il(e) {
  return Ba[e - 1900] & 15;
}
function El(e) {
  return Il(e) ? Ba[e - 1900] & 65536 ? 30 : 29 : 0;
}
function Pl(e, s) {
  return Ba[e - 1900] & 65536 >> s ? 30 : 29;
}
function Gi(e) {
  let s = 348;
  for (let t = 32768; t > 8; t >>= 1)
    Ba[e - 1900] & t && (s += 1);
  return s + El(e);
}
function Qi(e) {
  const s = e.getFullYear();
  if (s < 1901 || s > 2100) return null;
  let t = Math.round((Date.UTC(s, e.getMonth(), e.getDate()) - Date.UTC(1900, 0, 31)) / 864e5), n = 1900, a = 0;
  for (; n < 2101 && t > 0; n += 1)
    a = Gi(n), t -= a;
  t < 0 && (t += a, n -= 1);
  const o = Il(n);
  let u = !1, f = 1, v = 0;
  for (; f < 13 && t > 0; f += 1)
    o > 0 && f === o + 1 && !u ? (f -= 1, u = !0, v = El(n)) : v = Pl(n, f), u && f === o + 1 && (u = !1), t -= v;
  return t === 0 && o > 0 && f === o + 1 && (u ? u = !1 : (u = !0, f -= 1)), t < 0 && (t += v, f -= 1), { year: n, month: f, day: t + 1, isLeap: u };
}
function qn(e, s) {
  const t = new Date(Date.UTC(1900, 0, 6, 2, 5) + 315569259747e-1 * (e - 1900) + qi[s] * 6e4);
  return new Date(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate());
}
function Un(e, s, t, n) {
  const a = new Date(e, s, 1), o = (t - a.getDay() + 7) % 7;
  return new Date(e, s, 1 + o + (n - 1) * 7);
}
function Ji(e) {
  const s = Yn.get(e);
  if (s) return s;
  const t = /* @__PURE__ */ new Map(), n = (a, o, u) => {
    if (a.getFullYear() !== e) return;
    const f = Dl(a), v = t.get(f) ?? [];
    v.push({ name: o, kind: u }), t.set(f, v);
  };
  Ui.forEach((a, o) => {
    n(qn(e, o), a, "solar-term");
  }), n(qn(e, 6), "清明", "public");
  for (const [a, o, u] of ji) {
    const [f, v] = a.split("-").map(Number);
    n(new Date(e, f - 1, v), o, u);
  }
  n(Un(e, 4, 0, 2), "母亲节", "memorial"), n(Un(e, 5, 0, 3), "父亲节", "memorial");
  for (let a = new Date(e, 0, 1); a.getFullYear() === e; a.setDate(a.getDate() + 1)) {
    const o = Qi(a);
    if (!(!o || o.isLeap)) {
      for (const [u, f, v] of Zi)
        o.month === u && o.day === f && n(new Date(a), v, "traditional");
      o.month === 12 && o.day === Pl(o.year, 12) && n(new Date(a), "除夕", "traditional");
    }
  }
  return Yn.set(e, t), t;
}
function _i(e, s) {
  var a;
  if (!(s != null && s.length)) return null;
  const t = `${$a(e.getMonth() + 1)}-${$a(e.getDate())}`, n = `${e.getFullYear()}-${t}`;
  return ((a = s.find((o) => o.date === n || o.date === t)) == null ? void 0 : a.name) ?? null;
}
function eu(e, s, t) {
  const n = _i(e, t);
  if (n) return { name: n, kind: "extra" };
  if (!s.length || e.getFullYear() < 1901 || e.getFullYear() > 2100) return null;
  const o = (Ji(e.getFullYear()).get(Dl(e)) ?? []).filter(
    (u) => u.kind !== "extra" && s.includes(u.kind)
  );
  return o.sort((u, f) => Kn[u.kind] - Kn[f.kind]), o[0] ?? null;
}
const tu = /^(\d{4})-(\d{2})-(\d{2})$/;
function Xl(e) {
  if (!e || typeof e != "object") return !1;
  const s = e.date, t = e.type;
  if (typeof s != "string" || t !== "rest" && t !== "work") return !1;
  const n = tu.exec(s);
  if (!n) return !1;
  const a = Number(n[1]), o = Number(n[2]), u = Number(n[3]), f = new Date(a, o - 1, u);
  return f.getFullYear() === a && f.getMonth() === o - 1 && f.getDate() === u;
}
function I1(e) {
  let s = e;
  if (typeof e == "string")
    try {
      s = JSON.parse(e);
    } catch {
      throw new Error("文件不是合法的 JSON");
    }
  if (!Array.isArray(s)) throw new Error("放假安排需要是数组");
  const t = /* @__PURE__ */ new Map();
  for (const n of s)
    Xl(n) && t.set(n.date, { date: n.date, type: n.type });
  return [...t.values()];
}
const au = ["aria-expanded"], nu = ["data-pick-month", "onClick"], lu = ["data-pick-year", "onClick"], su = ["data-date", "data-holiday", "disabled", "onClick"], ou = ["data-month", "disabled", "onClick"], ru = /* @__PURE__ */ ee({
  name: "XfCalendar",
  __name: "Calendar",
  props: {
    modelValue: {},
    valueFormat: {},
    mode: {},
    fullscreen: { type: Boolean, default: !0 },
    firstDayOfWeek: { default: 1 },
    disabledDate: {},
    validRange: {},
    festivals: { type: [Boolean, Array] },
    extraFestivals: {},
    holidays: {},
    background: {},
    hoverBackground: {},
    textColor: {},
    sundayColor: {},
    selectedStyle: {},
    todayStyle: {}
  },
  emits: ["update:modelValue", "change", "update:mode", "panelChange"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("calendar"), o = Ue(), u = E(), f = ["日", "一", "二", "三", "四", "五", "六"], v = je(/* @__PURE__ */ new Date()), h = E(!1), m = E("month"), p = E(v.getFullYear() - v.getFullYear() % 12), M = E("forward"), S = c(() => Ct(t.modelValue, t.valueFormat)), w = E(ot(S.value ?? v)), k = E("month"), B = c(() => t.mode ?? k.value);
    we(S, (me) => {
      me && (w.value = ot(me));
    });
    const L = c(() => (t.firstDayOfWeek % 7 + 7) % 7), C = c(() => Array.from({ length: 7 }, (me, ye) => f[(L.value + ye) % 7])), A = c(() => Rl(w.value, L.value)), D = c(() => w.value.getFullYear()), x = c(() => w.value.getMonth() + 1), g = c(() => B.value === "year" ? `${D.value}年` : `${D.value}年${x.value}月`), y = c(() => !pt(w.value, v) || !!(S.value && !at(S.value, v))), b = c(() => Array.from({ length: 12 }, (me, ye) => p.value + ye)), $ = c(() => M.value === "forward" ? "xf-calendar-forward" : "xf-calendar-back"), X = c(() => t.festivals === !0 ? Yi : Array.isArray(t.festivals) ? t.festivals : []);
    function R(me) {
      return eu(me, X.value, t.extraFestivals);
    }
    const N = c(() => {
      const me = /* @__PURE__ */ new Map();
      for (const ye of t.holidays ?? [])
        Xl(ye) && me.set(ye.date, ye.type);
      return me;
    });
    function Q(me) {
      return N.value.get(he(me));
    }
    function Z() {
      const me = {}, ye = (fe, De) => {
        De && (me[fe] = De);
      };
      return ye("--xf-calendar-bg", t.background), ye("--xf-calendar-hover", t.hoverBackground), ye("--xf-calendar-text", t.textColor), ye("--xf-calendar-sunday", t.sundayColor), oe(me, "selected", t.selectedStyle), oe(me, "today", t.todayStyle), me;
    }
    function oe(me, ye, fe) {
      if (!fe) return;
      const De = (qe, Ge) => {
        Ge && (me[qe] = Ge);
      };
      De(`--xf-calendar-${ye}-radius`, fe.radius ?? (fe.shape === "square" ? "6px" : void 0)), De(`--xf-calendar-${ye}-text`, fe.textColor ?? (ye === "today" ? fe.color : void 0)), ye === "selected" ? De("--xf-calendar-selected-bg", fe.background ?? fe.color) : (De("--xf-calendar-today-bg", fe.background), De("--xf-calendar-today-ring", fe.color));
    }
    function ve() {
      h.value = !1;
    }
    function de(me) {
      var fe;
      if (!h.value) return;
      const ye = me.target;
      (!(ye instanceof Node) || !((fe = u.value) != null && fe.contains(ye))) && ve();
    }
    Pe(() => document.addEventListener("pointerdown", de, !0)), Be(() => document.removeEventListener("pointerdown", de, !0));
    function he(me) {
      return `${me.getFullYear()}-${st(me.getMonth() + 1)}-${st(me.getDate())}`;
    }
    function ue(me) {
      return pt(me, w.value) ? "current" : me < w.value ? "prev" : "next";
    }
    function q(me) {
      var Ge;
      if ((Ge = t.disabledDate) != null && Ge.call(t, me)) return !0;
      const ye = t.validRange;
      if (!ye) return !1;
      const fe = Ct(ye[0], t.valueFormat), De = Ct(ye[1], t.valueFormat), qe = je(me).getTime();
      return !!(fe && qe < je(fe).getTime() || De && qe > je(De).getTime());
    }
    function H(me) {
      const ye = new Date(D.value, me + 1, 0).getDate();
      for (let fe = 1; fe <= ye; fe += 1)
        if (!q(new Date(D.value, me, fe))) return !1;
      return !0;
    }
    function O() {
      n("panelChange", { year: D.value, month: x.value, mode: B.value });
    }
    function P(me) {
      const ye = t.valueFormat ? ht(je(me), t.valueFormat) : je(me);
      n("update:modelValue", ye), n("change", ye);
    }
    function G(me) {
      B.value !== me && (k.value = me, n("update:mode", me), O());
    }
    function j(me) {
      const ye = ot(me);
      return ye.getTime() === w.value.getTime() ? !1 : (M.value = ye.getTime() > w.value.getTime() ? "forward" : "back", w.value = ye, O(), !0);
    }
    function K(me) {
      ve(), j(Ll(w.value, me));
    }
    function le(me) {
      ve(), j(ut(w.value, me));
    }
    function $e() {
      ve(), B.value === "year" ? K(-1) : le(-1);
    }
    function Se() {
      ve(), B.value === "year" ? K(1) : le(1);
    }
    function Fe() {
      ve();
      const me = B.value !== "month";
      me && (k.value = "month", n("update:mode", "month"));
      const ye = j(v);
      me && !ye && O(), q(v) || P(v);
    }
    function Ne() {
      h.value = !h.value, m.value = "month";
      const me = D.value - D.value % 12;
      p.value = me;
    }
    function Re(me) {
      j(new Date(me, x.value - 1, 1)), m.value = "month";
    }
    function Ee(me) {
      B.value !== "month" && (k.value = "month", n("update:mode", "month")), j(new Date(D.value, me, 1)), ve();
    }
    function Ve(me) {
      q(me) || (pt(me, w.value) || j(me), P(me));
    }
    function Ye(me) {
      if (H(me)) return;
      const ye = new Date(D.value, me, 1);
      w.value = ye, q(ye) || P(ye), G("month");
    }
    function Ae(me) {
      const ye = S.value;
      return !!(ye && ye.getFullYear() === D.value && ye.getMonth() === me);
    }
    function Je(me) {
      return v.getFullYear() === D.value && v.getMonth() === me;
    }
    return (me, ye) => (i(), d("section", {
      class: r([l(a).b(), l(a).is("card", !e.fullscreen)]),
      style: J(Z())
    }, [
      l(o).header ? Y(me.$slots, "header", {
        year: D.value,
        month: x.value,
        mode: B.value,
        onPrev: $e,
        onNext: Se,
        onToday: Fe,
        onMode: G
      }, void 0, void 0, 0) : (i(), d(re, { key: 1 }, [
        h.value ? (i(), d("div", {
          key: 0,
          class: r(l(a).e("mask")),
          onPointerdown: ve
        }, null, 34)) : V("", !0),
        T("header", {
          ref_key: "headRef",
          ref: u,
          class: r([l(a).e("head"), l(a).is("open", h.value)])
        }, [
          T("div", {
            class: r(l(a).e("side"))
          }, null, 2),
          T("div", {
            class: r(l(a).e("pager"))
          }, [
            T("button", {
              type: "button",
              class: r(l(a).e("nav")),
              "aria-label": "上一年",
              onClick: ye[0] || (ye[0] = (fe) => K(-1))
            }, [
              ce(ne, {
                name: "chevrons-left",
                size: 16
              })
            ], 2),
            B.value === "month" ? (i(), d("button", {
              key: 0,
              type: "button",
              class: r(l(a).e("nav")),
              "aria-label": "上一月",
              onClick: ye[1] || (ye[1] = (fe) => le(-1))
            }, [
              ce(ne, {
                name: "chevron-left",
                size: 16
              })
            ], 2)) : V("", !0),
            T("div", {
              class: r(l(a).e("title-wrap"))
            }, [
              T("button", {
                type: "button",
                class: r([l(a).e("title"), l(a).is("open", h.value)]),
                "data-action": "title",
                "aria-haspopup": "dialog",
                "aria-expanded": h.value,
                onClick: Ne
              }, W(g.value), 11, au),
              h.value ? (i(), d("div", {
                key: 0,
                class: r(l(a).e("picker")),
                role: "dialog",
                "aria-label": "选择年月"
              }, [
                T("div", {
                  class: r(l(a).e("picker-head"))
                }, [
                  m.value === "year" ? (i(), d("button", {
                    key: 0,
                    type: "button",
                    class: r(l(a).e("nav")),
                    "aria-label": "上一段年份",
                    onClick: ye[2] || (ye[2] = (fe) => p.value -= 12)
                  }, [
                    ce(ne, {
                      name: "chevron-left",
                      size: 16
                    })
                  ], 2)) : V("", !0),
                  T("button", {
                    type: "button",
                    class: r(l(a).e("picker-label")),
                    onClick: ye[3] || (ye[3] = (fe) => m.value = m.value === "month" ? "year" : "month")
                  }, W(m.value === "month" ? `${D.value}年` : `${b.value[0]} – ${b.value[11]}`), 3),
                  m.value === "year" ? (i(), d("button", {
                    key: 1,
                    type: "button",
                    class: r(l(a).e("nav")),
                    "aria-label": "下一段年份",
                    onClick: ye[4] || (ye[4] = (fe) => p.value += 12)
                  }, [
                    ce(ne, {
                      name: "chevron-right",
                      size: 16
                    })
                  ], 2)) : V("", !0)
                ], 2),
                m.value === "month" ? (i(), d("div", {
                  key: 0,
                  class: r(l(a).e("picker-grid"))
                }, [
                  (i(), d(re, null, ge(12, (fe) => T("button", {
                    key: fe,
                    type: "button",
                    class: r([l(a).e("pick"), l(a).is("active", B.value === "month" && fe === x.value)]),
                    "data-pick-month": fe,
                    onClick: (De) => Ee(fe - 1)
                  }, W(fe) + "月 ", 11, nu)), 64))
                ], 2)) : (i(), d("div", {
                  key: 1,
                  class: r(l(a).e("picker-grid"))
                }, [
                  (i(!0), d(re, null, ge(b.value, (fe) => (i(), d("button", {
                    key: fe,
                    type: "button",
                    class: r([l(a).e("pick"), l(a).is("active", fe === D.value)]),
                    "data-pick-year": fe,
                    onClick: (De) => Re(fe)
                  }, W(fe), 11, lu))), 128))
                ], 2))
              ], 2)) : V("", !0)
            ], 2),
            B.value === "month" ? (i(), d("button", {
              key: 1,
              type: "button",
              class: r(l(a).e("nav")),
              "aria-label": "下一月",
              onClick: ye[5] || (ye[5] = (fe) => le(1))
            }, [
              ce(ne, {
                name: "chevron-right",
                size: 16
              })
            ], 2)) : V("", !0),
            T("button", {
              type: "button",
              class: r(l(a).e("nav")),
              "aria-label": "下一年",
              onClick: ye[6] || (ye[6] = (fe) => K(1))
            }, [
              ce(ne, {
                name: "chevrons-right",
                size: 16
              })
            ], 2)
          ], 2),
          T("div", {
            class: r(l(a).e("tools"))
          }, [
            ce(rt, { name: "xf-calendar-reset" }, {
              default: Ce(() => [
                y.value ? (i(), d("button", {
                  key: 0,
                  type: "button",
                  class: r(l(a).e("today")),
                  "data-action": "reset",
                  onClick: Fe
                }, "回到今天", 2)) : V("", !0)
              ]),
              _: 1
            })
          ], 2)
        ], 2)
      ], 64)),
      B.value === "month" ? (i(), d("div", {
        key: 2,
        class: r(l(a).e("body"))
      }, [
        T("div", {
          class: r(l(a).e("weekdays"))
        }, [
          (i(!0), d(re, null, ge(C.value, (fe) => (i(), d("span", {
            key: fe,
            class: r([l(a).e("weekday"), l(a).is("sunday", fe === "日")])
          }, W(fe), 3))), 128))
        ], 2),
        T("div", {
          class: r(l(a).e("pane"))
        }, [
          ce(rt, { name: $.value }, {
            default: Ce(() => [
              (i(), d("div", {
                key: `${D.value}-${x.value}`,
                class: r(l(a).e("days")),
                role: "grid"
              }, [
                (i(!0), d(re, null, ge(A.value, (fe) => {
                  var De, qe;
                  return i(), d("button", {
                    key: he(fe),
                    type: "button",
                    class: r([
                      l(a).e("cell"),
                      l(a).is("selected", !!(S.value && l(at)(fe, S.value))),
                      l(a).is("today", l(at)(fe, l(v))),
                      l(a).is("outside", ue(fe) !== "current"),
                      l(a).is("disabled", q(fe)),
                      l(a).is("sunday", fe.getDay() === 0),
                      l(a).is("festival", !!R(fe)),
                      l(a).is("holiday", !!Q(fe))
                    ]),
                    "data-date": he(fe),
                    "data-holiday": Q(fe) || void 0,
                    disabled: q(fe),
                    onClick: (Ge) => Ve(fe)
                  }, [
                    T("span", {
                      class: r(l(a).e("num"))
                    }, W(fe.getDate()), 3),
                    Q(fe) ? (i(), d("span", {
                      key: 0,
                      class: r([l(a).e("holiday"), l(a).is("work", Q(fe) === "work")])
                    }, W(Q(fe) === "rest" ? "休" : "班"), 3)) : V("", !0),
                    l(o)["date-cell"] || R(fe) ? (i(), d("span", {
                      key: 1,
                      class: r(l(a).e("extra"))
                    }, [
                      R(fe) ? (i(), d("span", {
                        key: 0,
                        class: r([l(a).e("festival"), l(a).is(R(fe).kind === "solar-term" ? "term" : "mark")])
                      }, W(R(fe).name), 3)) : V("", !0),
                      Y(me.$slots, "date-cell", {
                        date: fe,
                        isSelected: !!(S.value && l(at)(fe, S.value)),
                        isToday: l(at)(fe, l(v)),
                        type: ue(fe),
                        festival: (De = R(fe)) == null ? void 0 : De.name,
                        festivalKind: (qe = R(fe)) == null ? void 0 : qe.kind,
                        holiday: Q(fe)
                      })
                    ], 2)) : V("", !0)
                  ], 10, su);
                }), 128))
              ], 2))
            ]),
            _: 3
          }, 8, ["name"])
        ], 2)
      ], 2)) : (i(), d("div", {
        key: 3,
        class: r(l(a).e("months"))
      }, [
        (i(), d(re, null, ge(12, (fe) => T("button", {
          key: fe,
          type: "button",
          class: r([l(a).e("month"), l(a).is("selected", Ae(fe - 1)), l(a).is("current", Je(fe - 1)), l(a).is("disabled", H(fe - 1))]),
          "data-month": `${D.value}-${l(st)(fe)}`,
          disabled: H(fe - 1),
          onClick: (De) => Ye(fe - 1)
        }, [
          T("span", null, W(fe) + "月", 1),
          l(o)["month-cell"] ? (i(), d("span", {
            key: 0,
            class: r(l(a).e("extra"))
          }, [
            Y(me.$slots, "month-cell", {
              year: D.value,
              month: fe,
              isSelected: Ae(fe - 1),
              isCurrent: Je(fe - 1)
            })
          ], 2)) : V("", !0)
        ], 10, ou)), 64))
      ], 2))
    ], 6));
  }
}), Hl = Symbol("xf-avatar-group"), iu = ["src", "alt"], uu = /* @__PURE__ */ ee({
  name: "XfAvatar",
  __name: "Avatar",
  props: {
    src: {},
    icon: {},
    alt: {},
    size: {},
    shape: {},
    fit: { default: "cover" },
    gap: { default: 4 }
  },
  emits: ["error"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("avatar"), o = Ue(), u = Le(Hl, null), f = u ? u.register() : -1, v = E(!1), h = E(null), m = E(1), p = c(() => t.size ?? (u == null ? void 0 : u.size.value) ?? "default"), M = c(() => t.shape ?? (u == null ? void 0 : u.shape.value) ?? "circle"), S = c(() => {
      const D = u == null ? void 0 : u.max.value;
      return D != null && f >= D;
    }), w = c(() => !!t.src && !v.value), k = c(() => !w.value && !!o.default), B = c(() => w.value || k.value ? "" : t.icon || "user"), L = c(() => {
      if (typeof p.value != "number") return;
      const D = `${p.value}px`;
      return { width: D, height: D, fontSize: `${Math.round(p.value * 0.45)}px` };
    });
    function C(D) {
      v.value = !0, n("error", D);
    }
    function A() {
      const D = h.value, x = D == null ? void 0 : D.parentElement;
      if (!D || !x) return;
      const g = x.clientWidth - t.gap * 2, y = D.scrollWidth;
      m.value = g > 0 && y > g ? g / y : 1;
    }
    return we(
      () => t.src,
      () => {
        v.value = !1;
      }
    ), we([k, p, () => t.gap], () => Te(A)), Pe(() => Te(A)), (D, x) => Ze((i(), d("span", {
      class: r([l(a).b(), l(a).is("sm", p.value === "small"), l(a).is("lg", p.value === "large"), l(a).is("square", M.value === "square")]),
      style: J(L.value)
    }, [
      w.value ? (i(), d("img", {
        key: 0,
        src: e.src,
        alt: e.alt ?? "",
        style: J({ objectFit: e.fit }),
        draggable: "false",
        onError: C
      }, null, 44, iu)) : k.value ? (i(), d("span", {
        key: 1,
        ref_key: "textRef",
        ref: h,
        class: r(l(a).e("text")),
        style: J({ transform: `scale(${m.value})` })
      }, [
        Y(D.$slots, "default")
      ], 6)) : (i(), ae(ne, {
        key: 2,
        name: B.value,
        size: typeof p.value == "number" ? Math.round(p.value * 0.5) : p.value === "small" ? 14 : p.value === "large" ? 26 : 20
      }, null, 8, ["name", "size"]))
    ], 6)), [
      [ct, !S.value]
    ]);
  }
}), cu = /* @__PURE__ */ ee({
  name: "XfAvatarGroup",
  __name: "AvatarGroup",
  props: {
    max: {},
    size: {},
    shape: {}
  },
  setup(e) {
    const s = e, t = se("avatar"), n = E(0);
    Ie(Hl, {
      max: Na(s, "max"),
      size: Na(s, "size"),
      shape: Na(s, "shape"),
      register: () => n.value++
    });
    const a = c(() => s.max != null && n.value > s.max ? n.value - s.max : 0), o = c(() => {
      if (typeof s.size == "number")
        return {
          width: `${s.size}px`,
          height: `${s.size}px`,
          fontSize: `${Math.round(s.size * 0.36)}px`
        };
    });
    return (u, f) => (i(), d("div", {
      class: r(l(t).e("group"))
    }, [
      Y(u.$slots, "default"),
      a.value > 0 ? (i(), d("span", {
        key: 0,
        class: r([l(t).b(), l(t).is("sm", e.size === "small"), l(t).is("lg", e.size === "large"), l(t).is("square", e.shape === "square"), l(t).is("extra")]),
        style: J(o.value)
      }, " +" + W(a.value), 7)) : V("", !0)
    ], 2));
  }
}), du = ["src"], fu = ["disabled"], vu = ["disabled"], jn = 200, pu = /* @__PURE__ */ ee({
  name: "XfImageViewer",
  __name: "ImageViewer",
  props: {
    list: {},
    index: {},
    zIndex: {},
    origin: {},
    leaving: { type: Boolean }
  },
  emits: ["close", "closed", "update:index"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("image-viewer"), o = E(t.index), u = E(1), f = E(0), v = E(0), h = E(0), m = E(!1), p = E(!1), M = E(null), S = E(null);
    let w = { x: 0, y: 0, px: 0, py: 0 }, k, B;
    const L = c(() => t.list[o.value] ?? ""), C = E(1), A = c(() => u.value * C.value), D = c(() => `${Math.round(A.value * 100)}%`), x = c(() => ({
      transform: `translate(${v.value}px, ${h.value}px) scale(${A.value}) rotate(${f.value}deg)`
    }));
    function g(H) {
      return H.width > 0 && H.height > 0;
    }
    function y() {
      const H = S.value;
      if (!H || !H.naturalWidth || !H.naturalHeight) {
        C.value = 1;
        return;
      }
      const O = window.innerWidth * 0.8, P = window.innerHeight * 0.8, G = Math.min(O / H.naturalWidth, P / H.naturalHeight, 1), j = H.naturalWidth * G, K = H.naturalHeight * G, le = (Math.round(f.value / 90) % 4 + 4) % 4, $e = le % 2 === 1 ? K : j, Se = le % 2 === 1 ? j : K;
      C.value = Math.round(Math.min(1, O / $e, P / Se) * 1e4) / 1e4;
    }
    function b() {
      const H = M.value;
      if (!H || p.value || !g(t.origin ?? { width: 0, height: 0 })) return;
      const O = H.getBoundingClientRect();
      if (!g(O)) return;
      const P = t.origin;
      H.style.transition = "none", H.style.transformOrigin = "top left", H.style.transform = `translate(${P.left - O.left}px, ${P.top - O.top}px) scale(${P.width / O.width}, ${P.height / O.height})`, H.getBoundingClientRect(), H.style.transition = "", requestAnimationFrame(() => {
        H.style.transform = "", H.style.transformOrigin = "";
      }), p.value = !0;
    }
    function $() {
      if (p.value) return;
      if (!g(t.origin ?? { width: 0, height: 0 })) {
        p.value = !0;
        return;
      }
      const H = S.value;
      H ? H.complete && H.naturalWidth > 0 ? (y(), b()) : (H.addEventListener("load", () => b(), { once: !0 }), H.addEventListener("error", () => {
        p.value = !0;
      }, { once: !0 })) : p.value = !0;
    }
    function X() {
      const H = M.value;
      if (H && g(t.origin ?? { width: 0, height: 0 })) {
        H.style.transformOrigin = "top left", H.style.transitionDuration = `${jn}ms`;
        const P = H.getBoundingClientRect(), G = t.origin;
        g(P) && (H.style.transform = `translate(${G.left - P.left}px, ${G.top - P.top}px) scale(${G.width / P.width}, ${G.height / P.height})`);
      }
      const O = S.value;
      O && (O.style.transform = ""), k = window.setTimeout(() => n("closed"), jn);
    }
    function R() {
      k && (window.clearTimeout(k), k = void 0), B && (window.clearTimeout(B), B = void 0);
    }
    function N() {
      u.value = 1, f.value = 0, v.value = 0, h.value = 0;
    }
    function Q() {
      u.value = 1, v.value = 0, h.value = 0;
    }
    function Z(H) {
      u.value = Math.min(5, Math.max(0.2, Math.round((u.value + H) * 100) / 100));
    }
    function oe(H) {
      t.list.length < 2 || (o.value = (o.value + H + t.list.length) % t.list.length, n("update:index", o.value), N());
    }
    function ve(H) {
      t.leaving || (H.key === "Escape" ? n("close") : H.key === "ArrowLeft" ? oe(-1) : H.key === "ArrowRight" && oe(1));
    }
    function de(H) {
      Z(H.deltaY < 0 ? 0.2 : -0.2);
    }
    function he(H) {
      if (t.leaving) return;
      m.value = !0, H.currentTarget.setPointerCapture(H.pointerId), w = { x: H.clientX, y: H.clientY, px: v.value, py: h.value };
    }
    function ue(H) {
      m.value && (v.value = w.px + H.clientX - w.x, h.value = w.py + H.clientY - w.y);
    }
    function q() {
      m.value = !1;
    }
    return we(
      () => t.index,
      (H) => {
        o.value = H;
      }
    ), we(f, y), we(o, () => {
      Te(() => {
        const H = S.value;
        H && (H.complete && H.naturalWidth > 0 ? y() : H.addEventListener("load", y, { once: !0 }));
      });
    }), we(
      () => t.leaving,
      (H) => {
        H && X();
      }
    ), Pe(() => {
      window.addEventListener("keydown", ve), window.addEventListener("resize", y), Te($), B = window.setTimeout(() => {
        p.value = !0;
      }, 600);
    }), Be(() => {
      window.removeEventListener("keydown", ve), window.removeEventListener("resize", y), R();
    }), (H, O) => (i(), d("div", {
      class: r([l(a).b(), l(a).is("enter", !p.value), l(a).is("leaving", e.leaving)]),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "图片预览",
      style: J({ zIndex: e.zIndex }),
      onPointerdown: O[8] || (O[8] = ze((P) => n("close"), ["self"]))
    }, [
      e.list.length > 1 ? (i(), d("button", {
        key: 0,
        type: "button",
        class: r([l(a).e("nav"), l(a).em("nav", "prev")]),
        "aria-label": "上一张",
        onClick: O[0] || (O[0] = (P) => oe(-1))
      }, [
        ce(ne, {
          name: "chevron-left",
          size: 22
        })
      ], 2)) : V("", !0),
      T("div", {
        ref_key: "zoomRef",
        ref: M,
        class: r(l(a).e("zoom"))
      }, [
        T("img", {
          ref_key: "imgRef",
          ref: S,
          class: r([l(a).e("img"), l(a).is("dragging", m.value)]),
          src: L.value,
          alt: "",
          draggable: "false",
          style: J(x.value),
          onPointerdown: ze(he, ["stop"]),
          onPointermove: ue,
          onPointerup: q,
          onPointercancel: q,
          onWheel: ze(de, ["prevent"])
        }, null, 46, du)
      ], 2),
      e.list.length > 1 ? (i(), d("button", {
        key: 1,
        type: "button",
        class: r([l(a).e("nav"), l(a).em("nav", "next")]),
        "aria-label": "下一张",
        onClick: O[1] || (O[1] = (P) => oe(1))
      }, [
        ce(ne, {
          name: "chevron-right",
          size: 22
        })
      ], 2)) : V("", !0),
      T("div", {
        class: r(l(a).e("bar")),
        onPointerdown: O[7] || (O[7] = ze(() => {
        }, ["stop"]))
      }, [
        T("button", {
          type: "button",
          class: r(l(a).e("btn")),
          "aria-label": "缩小",
          disabled: u.value <= 0.2,
          onClick: O[2] || (O[2] = (P) => Z(-0.2))
        }, [
          ce(ne, {
            name: "zoom-out",
            size: 18
          })
        ], 10, fu),
        T("span", {
          class: r(l(a).e("percent"))
        }, W(D.value), 3),
        T("button", {
          type: "button",
          class: r(l(a).e("btn")),
          "aria-label": "放大",
          disabled: u.value >= 5,
          onClick: O[3] || (O[3] = (P) => Z(0.2))
        }, [
          ce(ne, {
            name: "zoom-in",
            size: 18
          })
        ], 10, vu),
        T("button", {
          type: "button",
          class: r(l(a).e("btn")),
          "aria-label": "重置大小",
          onClick: Q
        }, [
          ce(ne, {
            name: "refresh-cw",
            size: 18
          })
        ], 2),
        T("button", {
          type: "button",
          class: r(l(a).e("btn")),
          "aria-label": "向左旋转",
          onClick: O[4] || (O[4] = (P) => f.value -= 90)
        }, [
          ce(ne, {
            name: "rotate-ccw",
            size: 18
          })
        ], 2),
        T("button", {
          type: "button",
          class: r(l(a).e("btn")),
          "aria-label": "向右旋转",
          onClick: O[5] || (O[5] = (P) => f.value += 90)
        }, [
          ce(ne, {
            name: "rotate-cw",
            size: 18
          })
        ], 2),
        T("button", {
          type: "button",
          class: r(l(a).e("btn")),
          "aria-label": "关闭",
          onClick: O[6] || (O[6] = (P) => n("close"))
        }, [
          ce(ne, {
            name: "close",
            size: 18
          })
        ], 2)
      ], 34)
    ], 38));
  }
}), hu = ["src", "alt"], mu = /* @__PURE__ */ ee({
  name: "XfImage",
  __name: "Image",
  props: {
    src: {},
    fallback: {},
    alt: {},
    fit: { default: "fill" },
    lazy: { type: Boolean },
    preview: { type: Boolean, default: !0 },
    previewList: {},
    initialIndex: { default: 0 },
    width: {},
    height: {},
    zIndex: {}
  },
  emits: ["load", "error", "show", "close"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("image"), { next: o } = tt(), u = E(null), f = E(!t.lazy), v = E(!1), h = E(!1), m = E(!1), p = E(0), M = E(0), S = E(null);
    let w;
    const k = E(t.src || t.fallback ? "loading" : "error"), B = c(() => (v.value ? t.fallback : t.src) || ""), L = c(() => t.width != null || t.height != null), C = c(() => t.preview !== !1 && k.value === "loaded"), A = c(() => {
      var Q;
      const N = ((Q = t.previewList) == null ? void 0 : Q.filter(Boolean)) ?? [];
      return N.length ? N : B.value ? [B.value] : [];
    });
    function D(N) {
      if (!(N == null || N === ""))
        return typeof N == "number" ? `${N}px` : N;
    }
    const x = c(() => ({
      width: D(t.width),
      height: D(t.height)
    }));
    function g() {
      v.value = !1, k.value = B.value ? "loading" : "error";
    }
    function y(N) {
      k.value = "loaded", n("load", N);
    }
    function b(N) {
      if (!v.value && t.fallback && t.fallback !== t.src) {
        v.value = !0, k.value = "loading";
        return;
      }
      k.value = "error", n("error", N);
    }
    function $() {
      var Z, oe;
      if (!C.value || !A.value.length) return;
      const N = (Z = u.value) == null ? void 0 : Z.getBoundingClientRect();
      S.value = N && N.width > 0 && N.height > 0 ? { left: N.left, top: N.top, width: N.width, height: N.height } : null;
      const Q = (oe = t.previewList) != null && oe.length ? t.initialIndex : 0;
      p.value = Math.min(Math.max(Q, 0), A.value.length - 1), M.value = t.zIndex ?? o(), m.value = !1, h.value = !0, n("show");
    }
    function X() {
      m.value || (m.value = !0);
    }
    function R() {
      m.value = !1, h.value = !1, n("close");
    }
    return we(() => [t.src, t.fallback], g), Pe(() => {
      if (!t.lazy) return;
      const N = u.value;
      if (!N || typeof IntersectionObserver > "u") {
        f.value = !0;
        return;
      }
      w = new IntersectionObserver((Q) => {
        Q.some((Z) => Z.isIntersecting) && (f.value = !0, w == null || w.disconnect());
      }), w.observe(N);
    }), Be(() => w == null ? void 0 : w.disconnect()), (N, Q) => (i(), d(re, null, [
      T("div", {
        ref_key: "rootRef",
        ref: u,
        class: r([l(a).b(), l(a).is("preview", C.value), l(a).is("sized", L.value)]),
        style: J(x.value),
        onClick: $
      }, [
        f.value && B.value && k.value !== "error" ? (i(), d("img", {
          key: 0,
          src: B.value,
          alt: e.alt ?? "",
          style: J({ objectFit: e.fit }),
          draggable: "false",
          onLoad: y,
          onError: b
        }, null, 44, hu)) : V("", !0),
        !f.value || k.value === "loading" ? (i(), d("div", {
          key: 1,
          class: r(l(a).e("placeholder"))
        }, [
          Y(N.$slots, "placeholder", {}, () => [
            ce(ne, {
              name: "image",
              size: 22
            })
          ])
        ], 2)) : k.value === "error" ? (i(), d("div", {
          key: 2,
          class: r(l(a).e("error"))
        }, [
          Y(N.$slots, "error", {}, () => [
            ce(ne, {
              name: "image",
              size: 22
            })
          ])
        ], 2)) : V("", !0)
      ], 6),
      (i(), ae(Oe, { to: "body" }, [
        h.value ? (i(), ae(pu, {
          key: 0,
          list: A.value,
          index: p.value,
          "z-index": M.value,
          origin: S.value,
          leaving: m.value,
          onClose: X,
          onClosed: R,
          "onUpdate:index": Q[0] || (Q[0] = (Z) => p.value = Z)
        }, null, 8, ["list", "index", "z-index", "origin", "leaving"])) : V("", !0)
      ]))
    ], 64));
  }
}), gu = ["d", "fill"], yu = ["cx", "cy", "r", "fill"], bu = 56, Zn = 320, Gn = 440, ku = /* @__PURE__ */ ee({
  name: "XfBadge",
  __name: "Badge",
  props: {
    value: {},
    max: {},
    dot: { type: Boolean },
    hidden: { type: Boolean },
    type: { default: "danger" },
    offset: {},
    draggable: { type: Boolean }
  },
  emits: ["read"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("badge"), o = Ue(), u = c(() => {
      if (t.dot || t.hidden) return "";
      const he = t.value;
      return he == null || he === "" ? "" : typeof he == "number" && t.max != null && he > t.max ? `${t.max}+` : String(he);
    }), f = c(() => !!o.default), v = c(() => !t.hidden && (f.value || t.dot || !!u.value)), h = c(() => {
      const [he = 0, ue = 0] = t.offset ?? [];
      if (!(!he && !ue))
        return { right: `${-he}px`, top: `${-ue}px` };
    }), m = E(null), p = E(!1), M = E(!1), S = E(!1), w = E(!1), k = E(0), B = E(0), L = E({ x: 0, y: 0 }), C = E(""), A = E(0), D = E([]), { next: x } = tt();
    let g = 0, y = 0, b, $;
    function X(he) {
      if (!t.draggable || t.hidden || p.value || he.pointerType === "mouse" && he.button !== 0) return;
      const ue = m.value;
      if (!ue) return;
      const q = ue.getBoundingClientRect();
      L.value = { x: q.left + q.width / 2, y: q.top + q.height / 2 }, g = he.clientX - L.value.x, y = he.clientY - L.value.y, k.value = L.value.x, B.value = L.value.y, C.value = getComputedStyle(ue).backgroundColor, A.value = x(), M.value = !1, S.value = !1, w.value = !1, p.value = !0, window.addEventListener("pointermove", R), window.addEventListener("pointerup", N), window.addEventListener("pointercancel", N), he.preventDefault();
    }
    function R(he) {
      if (!p.value || S.value || w.value) return;
      k.value = he.clientX - g, B.value = he.clientY - y;
      const ue = k.value - L.value.x, q = B.value - L.value.y;
      M.value = Math.hypot(ue, q) > bu;
    }
    function N() {
      window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", N), window.removeEventListener("pointercancel", N), !(!p.value || S.value || w.value) && (M.value ? (Q(), w.value = !0, $ = window.setTimeout(() => {
        w.value = !1, p.value = !1, n("read");
      }, Gn)) : (S.value = !0, k.value = L.value.x, B.value = L.value.y, b = window.setTimeout(() => {
        p.value = !1, S.value = !1;
      }, Zn + 60)));
    }
    function Q() {
      D.value = Array.from({ length: 7 }, (ue, q) => {
        const H = Math.PI * 2 * q / 7 + (q % 2 ? 0.22 : -0.16), O = 16 + q % 3 * 8;
        return {
          x: k.value,
          y: B.value,
          dx: Math.round(Math.cos(H) * O),
          dy: Math.round(Math.sin(H) * O),
          size: 4 + q % 3 * 2,
          duration: Gn - q % 3 * 50
        };
      });
    }
    function Z(he) {
      return {
        left: `${he.x}px`,
        top: `${he.y}px`,
        width: `${he.size}px`,
        height: `${he.size}px`,
        background: C.value,
        zIndex: A.value,
        animationDuration: `${he.duration}ms`,
        "--xf-puff-x": `${he.dx}px`,
        "--xf-puff-y": `${he.dy}px`
      };
    }
    function oe() {
      b && window.clearTimeout(b), $ && window.clearTimeout($), b = void 0, $ = void 0;
    }
    const ve = c(() => {
      const he = L.value, ue = { x: k.value, y: B.value }, q = ue.x - he.x, H = ue.y - he.y, O = Math.hypot(q, H);
      if (O < 0.01) return "";
      const P = q / O, G = H / O, j = -G, K = P, le = 6, $e = 10, Se = Math.min(O * 0.45, 40), Fe = he.x + P * Se, Ne = he.y + G * Se, Re = ue.x - P * Se, Ee = ue.y - G * Se, Ve = (Ye) => Math.round(Ye * 100) / 100;
      return [
        `M ${Ve(he.x + j * le)} ${Ve(he.y + K * le)}`,
        `C ${Ve(Fe + j * le)} ${Ve(Ne + K * le)} ${Ve(Re + j * $e)} ${Ve(Ee + K * $e)} ${Ve(ue.x + j * $e)} ${Ve(ue.y + K * $e)}`,
        `L ${Ve(ue.x - j * $e)} ${Ve(ue.y - K * $e)}`,
        `C ${Ve(Re - j * $e)} ${Ve(Ee - K * $e)} ${Ve(Fe - j * le)} ${Ve(Ne - K * le)} ${Ve(he.x - j * le)} ${Ve(he.y - K * le)}`,
        "Z"
      ].join(" ");
    }), de = c(() => ({
      position: "fixed",
      left: "0",
      top: "0",
      zIndex: A.value,
      transform: `translate3d(${k.value}px, ${B.value}px, 0) translate(-50%, -50%)`,
      transition: S.value ? `transform ${Zn}ms cubic-bezier(0.34, 1.56, 0.64, 1)` : "none"
    }));
    return Be(() => {
      window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", N), window.removeEventListener("pointercancel", N), oe();
    }), (he, ue) => (i(), d(re, null, [
      f.value ? (i(), d("div", {
        key: 0,
        class: r(l(a).b())
      }, [
        Y(he.$slots, "default"),
        v.value ? (i(), d("sup", {
          key: 0,
          ref_key: "supRef",
          ref: m,
          class: r([l(a).e("sup"), l(a).m(e.type), l(a).is("dot", e.dot), l(a).is("draggable", e.draggable), l(a).is("dragging", p.value)]),
          style: J(h.value),
          onPointerdown: X
        }, W(e.dot ? "" : u.value), 39)) : V("", !0)
      ], 2)) : v.value ? (i(), d("sup", {
        key: 1,
        ref_key: "supRef",
        ref: m,
        class: r([l(a).e("sup"), l(a).m(e.type), l(a).em("sup", "standalone"), l(a).is("dot", e.dot)]),
        style: J(h.value)
      }, W(e.dot ? "" : u.value), 7)) : V("", !0),
      (i(), ae(Oe, { to: "body" }, [
        p.value ? (i(), d("svg", {
          key: 0,
          class: r(l(a).e("slime")),
          style: J({ zIndex: A.value }),
          "aria-hidden": "true"
        }, [
          T("path", {
            d: ve.value,
            fill: C.value,
            style: J({ opacity: M.value ? 0 : 1 })
          }, null, 12, gu),
          T("circle", {
            cx: L.value.x,
            cy: L.value.y,
            r: M.value ? 0 : 6,
            fill: C.value
          }, null, 8, yu)
        ], 6)) : V("", !0),
        p.value && !w.value ? (i(), d("span", {
          key: 1,
          class: r([l(a).e("sup"), l(a).e("floating"), l(a).m(e.type), l(a).is("dot", e.dot)]),
          style: J(de.value)
        }, W(e.dot ? "" : u.value), 7)) : V("", !0),
        (i(!0), d(re, null, ge(w.value ? D.value : [], (q, H) => (i(), d("i", {
          key: H,
          class: r(l(a).e("puff")),
          style: J(Z(q))
        }, null, 6))), 128))
      ]))
    ], 64));
  }
}), xu = /* @__PURE__ */ ee({
  name: "XfCard",
  __name: "Card",
  props: {
    header: {},
    shadow: { default: "always" },
    bordered: { type: Boolean, default: !0 },
    bodyStyle: {}
  },
  setup(e) {
    const s = e, t = se("card"), n = Ue(), a = c(() => !!s.header || !!n.header);
    return (o, u) => (i(), d("div", {
      class: r([
        l(t).b(),
        l(t).is("bordered", e.bordered),
        l(t).is(`shadow-${e.shadow}`)
      ])
    }, [
      a.value ? (i(), d("div", {
        key: 0,
        class: r(l(t).e("header"))
      }, [
        Y(o.$slots, "header", {}, () => [
          xe(W(e.header), 1)
        ])
      ], 2)) : V("", !0),
      T("div", {
        class: r(l(t).e("body")),
        style: J(e.bodyStyle)
      }, [
        Y(o.$slots, "default")
      ], 6),
      l(n).footer ? (i(), d("div", {
        key: 1,
        class: r(l(t).e("footer"))
      }, [
        Y(o.$slots, "footer")
      ], 2)) : V("", !0)
    ], 2));
  }
});
function ba(e) {
  if (typeof e == "number") return Number.isFinite(e) ? e : Number.NaN;
  if (e == null || e === "") return Number.NaN;
  const s = Number(String(e).replace(/,/g, ""));
  return Number.isFinite(s) ? s : Number.NaN;
}
function wu(e, s) {
  if (!s) return e;
  const t = e.startsWith("-") ? "-" : "", n = t ? e.slice(1) : e;
  return t + n.replace(/\B(?=(\d{3})+(?!\d))/g, s);
}
function $u(e, s = {}) {
  const t = ba(e);
  if (!Number.isFinite(t)) return e == null ? "" : String(e);
  const n = s.groupSeparator ?? ",", a = s.decimalSeparator ?? ".", o = s.precision, u = o != null ? t.toFixed(Math.max(0, o)) : String(t), [f, v] = u.split("."), h = wu(f ?? "0", n);
  return v != null ? `${h}${a}${v}` : h;
}
function Mu(e) {
  if (e == null) return Number.NaN;
  if (e instanceof Date) return e.getTime();
  if (typeof e == "number") return e;
  const s = Date.parse(e);
  return Number.isFinite(s) ? s : Number.NaN;
}
function fa(e) {
  return String(Math.max(0, Math.floor(e))).padStart(2, "0");
}
function Cu(e, s = "HH:mm:ss") {
  const t = Math.max(0, Math.floor(e / 1e3)), n = Math.floor(t / 86400), a = Math.floor(t % 86400 / 3600), o = Math.floor(t % 3600 / 60), u = t % 60, f = Math.floor(t / 3600), v = Math.floor(t / 60);
  return s.replace(/DD/g, fa(n)).replace(/HH/g, fa(s.includes("DD") || s.includes("D") ? a : f)).replace(/mm/g, fa(s.includes("H") ? o : v)).replace(/ss/g, fa(u)).replace(/D/g, String(n)).replace(/H/g, String(s.includes("D") ? a : f)).replace(/m/g, String(s.includes("H") ? o : v)).replace(/s/g, String(u));
}
function zu(e) {
  return 1 - (1 - e) ** 3;
}
const Su = /* @__PURE__ */ ee({
  name: "XfStatistic",
  __name: "Statistic",
  props: {
    title: {},
    value: {},
    precision: {},
    prefix: {},
    suffix: {},
    groupSeparator: { default: "," },
    decimalSeparator: { default: "." },
    valueStyle: {},
    loading: { type: Boolean, default: !1 }
  },
  setup(e) {
    const s = e, t = se("statistic"), n = E(ba(s.value));
    let a = 0, o = 0, u = 0;
    function f() {
      a && cancelAnimationFrame(a), a = 0;
    }
    function v(M) {
      const w = Math.min(1, (M - o) / 640), k = ba(s.value);
      if (!Number.isFinite(k)) {
        n.value = Number.NaN;
        return;
      }
      n.value = u + (k - u) * zu(w), w < 1 && (a = requestAnimationFrame(v));
    }
    function h() {
      f();
      const M = ba(s.value);
      if (!Number.isFinite(M) || !Number.isFinite(n.value)) {
        n.value = M;
        return;
      }
      u = n.value, o = performance.now(), a = requestAnimationFrame(v);
    }
    Pe(h), we(
      () => s.value,
      () => h()
    ), Be(f);
    const m = c(
      () => $u(Number.isFinite(n.value) ? n.value : s.value, {
        precision: s.precision,
        groupSeparator: s.groupSeparator,
        decimalSeparator: s.decimalSeparator
      })
    ), p = c(() => [t.b(), t.is("loading", s.loading)]);
    return (M, S) => (i(), d("div", {
      class: r(p.value)
    }, [
      e.title || M.$slots.title ? (i(), d("div", {
        key: 0,
        class: r(l(t).e("head"))
      }, [
        Y(M.$slots, "title", {}, () => [
          xe(W(e.title), 1)
        ])
      ], 2)) : V("", !0),
      T("div", {
        class: r(l(t).e("content"))
      }, [
        e.prefix || M.$slots.prefix ? (i(), d("span", {
          key: 0,
          class: r(l(t).e("prefix"))
        }, [
          Y(M.$slots, "prefix", {}, () => [
            xe(W(e.prefix), 1)
          ])
        ], 2)) : V("", !0),
        T("span", {
          class: r(l(t).e("value")),
          style: J(e.valueStyle)
        }, W(e.loading ? "—" : m.value), 7),
        e.suffix || M.$slots.suffix ? (i(), d("span", {
          key: 1,
          class: r(l(t).e("suffix"))
        }, [
          Y(M.$slots, "suffix", {}, () => [
            xe(W(e.suffix), 1)
          ])
        ], 2)) : V("", !0)
      ], 2)
    ], 2));
  }
}), Tu = /* @__PURE__ */ ee({
  name: "XfCountdown",
  __name: "Countdown",
  props: {
    title: {},
    value: {},
    format: { default: "HH:mm:ss" },
    prefix: {},
    suffix: {},
    valueStyle: {}
  },
  emits: ["finish", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("statistic"), o = E(0);
    let u = 0, f = !1;
    function v() {
      return Mu(t.value);
    }
    function h() {
      const S = v();
      if (!Number.isFinite(S)) {
        o.value = 0;
        return;
      }
      const w = Math.max(0, S - Date.now());
      o.value = w, n("change", w), w <= 0 && !f && (f = !0, n("finish"));
    }
    function m() {
      h(), o.value > 0 && (u = window.setTimeout(m, 250));
    }
    function p() {
      window.clearTimeout(u), f = !1, m();
    }
    Pe(p), we(
      () => [t.value, t.format],
      () => p()
    ), Be(() => window.clearTimeout(u));
    const M = c(() => Cu(o.value, t.format));
    return (S, w) => (i(), d("div", {
      class: r([l(a).b(), l(a).m("countdown")])
    }, [
      e.title || S.$slots.title ? (i(), d("div", {
        key: 0,
        class: r(l(a).e("head"))
      }, [
        Y(S.$slots, "title", {}, () => [
          xe(W(e.title), 1)
        ])
      ], 2)) : V("", !0),
      T("div", {
        class: r(l(a).e("content"))
      }, [
        e.prefix || S.$slots.prefix ? (i(), d("span", {
          key: 0,
          class: r(l(a).e("prefix"))
        }, [
          Y(S.$slots, "prefix", {}, () => [
            xe(W(e.prefix), 1)
          ])
        ], 2)) : V("", !0),
        T("span", {
          class: r(l(a).e("value")),
          style: J(e.valueStyle)
        }, W(M.value), 7),
        e.suffix || S.$slots.suffix ? (i(), d("span", {
          key: 1,
          class: r(l(a).e("suffix"))
        }, [
          Y(S.$slots, "suffix", {}, () => [
            xe(W(e.suffix), 1)
          ])
        ], 2)) : V("", !0)
      ], 2)
    ], 2));
  }
}), Bu = {
  color: "rgba(42, 46, 48, 0.12)",
  fontSize: 16,
  fontWeight: "normal",
  fontFamily: "sans-serif",
  fontStyle: "normal"
};
function Vu(e) {
  return e == null ? [] : (Array.isArray(e) ? e : [e]).map((s) => String(s)).filter(Boolean);
}
function Au(e, s) {
  if (e == null) return s;
  if (typeof e == "number") return e;
  const t = Number.parseFloat(e);
  return Number.isFinite(t) ? t : s;
}
function Lu(e) {
  const s = Math.abs(e.rotate) * Math.PI / 180, t = Math.abs(e.width * Math.sin(s)) + Math.abs(e.height * Math.cos(s)), n = Math.ceil(e.width + t / 2 + e.gap[0]), a = Math.ceil(e.height + t / 2 + e.gap[1]);
  return { canvasW: Math.max(1, n), canvasH: Math.max(1, a) };
}
const Ru = /* @__PURE__ */ ee({
  name: "XfWatermark",
  __name: "Watermark",
  props: {
    content: {},
    image: {},
    width: {},
    height: {},
    rotate: { default: -22 },
    gap: { default: () => [100, 100] },
    offset: {},
    zIndex: {},
    font: {},
    opacity: { default: 1 }
  },
  setup(e) {
    const s = e, t = se("watermark"), n = E(null), a = E(""), u = tt().next();
    let f = null, v = null;
    const h = c(() => Vu(s.content)), m = c(() => {
      const x = s.gap ?? [100, 100];
      return [x[0] ?? 100, x[1] ?? 100];
    }), p = c(() => {
      const x = s.offset;
      return x ? [x[0] ?? m.value[0] / 2, x[1] ?? m.value[1] / 2] : [m.value[0] / 2, m.value[1] / 2];
    });
    function M() {
      const x = { ...Bu, ...s.font }, g = Au(x.fontSize, 16);
      return {
        ...x,
        size: g,
        css: `${x.fontStyle} ${x.fontWeight} ${g}px ${x.fontFamily}`
      };
    }
    function S(x, g, y) {
      const b = M();
      x.clearRect(0, 0, g, y), x.globalAlpha = s.opacity ?? 1, x.translate(g / 2, y / 2), x.rotate(s.rotate * Math.PI / 180), x.fillStyle = b.color, x.font = b.css, x.textAlign = "center", x.textBaseline = "middle";
      const $ = b.size * 1.4, X = -((h.value.length - 1) * $) / 2;
      h.value.forEach((R, N) => {
        x.fillText(R, 0, X + N * $);
      });
    }
    function w() {
      const x = M();
      if (typeof document > "u") return { width: s.width ?? 120, height: s.height ?? 64 };
      const y = document.createElement("canvas").getContext("2d");
      if (!y) return { width: s.width ?? 120, height: s.height ?? 64 };
      y.font = x.css;
      const b = h.value.map((R) => y.measureText(R).width), $ = Math.ceil(Math.max(s.width ?? 0, ...b, 1) + 16), X = Math.ceil(s.height ?? h.value.length * x.size * 1.4 + 16);
      return { width: $, height: X };
    }
    function k(x) {
      a.value = x.toDataURL();
    }
    async function B() {
      if (typeof document > "u") return;
      const x = s.image ? { width: s.width ?? 120, height: s.height ?? 64 } : w(), { canvasW: g, canvasH: y } = Lu({
        width: x.width,
        height: x.height,
        rotate: s.rotate,
        gap: m.value
      }), b = document.createElement("canvas"), $ = Math.max(1, window.devicePixelRatio || 1);
      b.width = g * $, b.height = y * $;
      const X = b.getContext("2d");
      if (X) {
        if (X.scale($, $), s.image) {
          await new Promise((R) => {
            const N = new Image();
            N.crossOrigin = "anonymous", N.onload = () => {
              X.globalAlpha = s.opacity ?? 1, X.translate(g / 2, y / 2), X.rotate(s.rotate * Math.PI / 180), X.drawImage(N, -x.width / 2, -x.height / 2, x.width, x.height), k(b), R();
            }, N.onerror = () => R(), N.src = s.image;
          });
          return;
        }
        if (!h.value.length) {
          a.value = "";
          return;
        }
        S(X, g, y), k(b);
      }
    }
    function L() {
      const x = n.value;
      x && (v && x.contains(v) || (v = document.createElement("div"), v.setAttribute("aria-hidden", "true"), v.className = t.e("mark"), C(), x.appendChild(v)));
    }
    function C() {
      v && Object.assign(v.style, {
        position: "absolute",
        inset: "0",
        zIndex: String(s.zIndex ?? u),
        pointerEvents: "none",
        backgroundRepeat: "repeat",
        backgroundImage: a.value ? `url(${a.value})` : "none",
        backgroundPosition: `${p.value[0]}px ${p.value[1]}px`
      });
    }
    function A() {
      f == null || f.disconnect();
      const x = n.value;
      !x || typeof MutationObserver > "u" || (f = new MutationObserver(() => {
        L(), C();
      }), f.observe(x, { childList: !0 }));
    }
    Pe(async () => {
      L(), A(), await B(), C();
    }), we(
      () => [s.content, s.image, s.width, s.height, s.rotate, s.gap, s.offset, s.font, s.opacity, s.zIndex],
      async () => {
        await B(), L(), C();
      },
      { deep: !0 }
    ), Be(() => {
      f == null || f.disconnect(), v = null;
    });
    const D = c(() => [t.b()]);
    return (x, g) => (i(), d("div", {
      ref_key: "rootRef",
      ref: n,
      class: r(D.value)
    }, [
      Y(x.$slots, "default")
    ], 2));
  }
}), Du = Symbol("xf-segmented");
function Iu(e) {
  return typeof e == "object" && e != null ? {
    value: e.value,
    label: e.label ?? String(e.value),
    icon: e.icon,
    disabled: !!e.disabled
  } : { value: e, label: String(e) };
}
const Eu = ["aria-checked", "disabled", "onClick"], Pu = /* @__PURE__ */ ee({
  name: "XfSegmented",
  __name: "Segmented",
  props: {
    modelValue: {},
    options: { default: () => [] },
    size: {},
    block: { type: Boolean, default: !1 },
    disabled: { type: Boolean },
    shape: { default: "round" }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("segmented"), o = Qe(), { disabled: u, size: f, notify: v } = He(t), h = E(null), m = E({ opacity: "0" }), p = c(() => t.options.map(Iu)), M = c(() => f.value ?? o.value.size);
    function S(B) {
      if (u.value) return;
      const L = p.value.find((C) => C.value === B);
      !L || L.disabled || (n("update:modelValue", B), n("change", B), v("change"));
    }
    function w() {
      const B = h.value;
      if (!B) return;
      const L = B.querySelector(".is-active");
      if (!L) {
        m.value = { opacity: "0" };
        return;
      }
      m.value = {
        opacity: "1",
        width: `${L.offsetWidth}px`,
        height: `${L.offsetHeight}px`,
        transform: `translate(${L.offsetLeft}px, ${L.offsetTop}px)`
      };
    }
    Pe(() => Te(w)), we(
      () => [t.modelValue, t.options, t.block, t.size, t.shape],
      () => Te(w)
    ), Ie(Du, {
      value: c(() => t.modelValue),
      disabled: u,
      size: M,
      select: S
    });
    const k = c(() => [
      a.b(),
      a.m(M.value),
      a.m(t.shape),
      a.is("block", t.block),
      a.is("disabled", u.value)
    ]);
    return (B, L) => (i(), d("div", {
      ref_key: "rootRef",
      ref: h,
      class: r(k.value),
      role: "radiogroup"
    }, [
      T("div", {
        class: r(l(a).e("thumb")),
        style: J(m.value),
        "aria-hidden": "true"
      }, null, 6),
      p.value.length ? (i(!0), d(re, { key: 0 }, ge(p.value, (C) => (i(), d("button", {
        key: String(C.value),
        type: "button",
        role: "radio",
        class: r([l(a).e("item"), l(a).is("active", C.value === e.modelValue), l(a).is("disabled", C.disabled)]),
        "aria-checked": C.value === e.modelValue,
        disabled: l(u) || C.disabled,
        onClick: (A) => S(C.value)
      }, [
        C.icon ? (i(), ae(ne, {
          key: 0,
          name: C.icon,
          size: 16
        }, null, 8, ["name"])) : V("", !0),
        T("span", null, W(C.label), 1)
      ], 10, Eu))), 128)) : Y(B.$slots, "default", {}, void 0, void 0, 1)
    ], 2));
  }
}), Fl = Symbol("xf-descriptions");
function Xu(e, s) {
  const t = Math.max(1, s), n = [];
  let a = [], o = 0;
  for (const u of e) {
    const f = Math.min(Math.max(1, u.span || 1), t);
    if (o + f > t && a.length) {
      const h = a[a.length - 1];
      h.span += t - o, n.push(a), a = [], o = 0;
    }
    const v = o + f > t ? t : f;
    a.push({ ...u, span: v }), o += v, o >= t && (n.push(a), a = [], o = 0);
  }
  if (a.length) {
    const u = a[a.length - 1];
    u.span += t - o, n.push(a);
  }
  return n;
}
function Hu(e) {
  if (e != null)
    return typeof e == "number" ? `${e}px` : e;
}
const Fu = ["colspan"], Nu = ["colspan"], Ou = ["colspan"], Wu = /* @__PURE__ */ ee({
  name: "XfDescriptions",
  __name: "Descriptions",
  props: {
    title: {},
    extra: {},
    column: { default: 3 },
    bordered: { type: Boolean, default: !1 },
    size: {},
    layout: { default: "horizontal" },
    colon: { type: Boolean, default: !0 },
    labelWidth: {},
    items: { default: () => [] }
  },
  setup(e) {
    const s = ee({
      name: "XfDescriptionsVNodeView",
      props: {
        vnode: { type: null, default: null }
      },
      setup(C) {
        return () => C.vnode ?? null;
      }
    }), t = e, n = se("descriptions"), a = Qe(), o = Ue(), u = yt([]), f = c(() => u.length);
    let v = 0;
    function h(C) {
      return C.id || (v += 1, C.id = v), u.push(C), () => {
        const A = u.indexOf(C);
        A >= 0 && u.splice(A, 1);
      };
    }
    Ie(Fl, {
      colon: c(() => t.colon !== !1),
      layout: c(() => t.layout),
      stamp: f,
      register: h
    });
    const m = c(() => t.size ?? a.value.size), p = c(
      () => (t.items ?? []).map((C, A) => ({
        key: `data-${A}`,
        label: C.label ?? "",
        value: C.value,
        span: C.span ?? 1,
        labelAlign: C.labelAlign,
        align: C.align
      }))
    ), M = c(
      () => u.map((C) => {
        var A, D;
        return {
          key: `slot-${C.id}`,
          label: C.label(),
          span: C.span(),
          labelAlign: (A = C.labelAlign) == null ? void 0 : A.call(C),
          align: (D = C.align) == null ? void 0 : D.call(C),
          labelNodes: C.labelNodes(),
          valueNodes: C.valueNodes()
        };
      })
    ), S = c(() => p.value.length ? p.value : M.value), w = c(() => Xu(S.value, t.column)), k = c(() => !!(t.title || t.extra || o.title || o.extra)), B = c(() => Hu(t.labelWidth)), L = c(() => [
      n.b(),
      n.m(m.value),
      n.m(t.layout),
      n.is("bordered", t.bordered)
    ]);
    return (C, A) => (i(), d("div", {
      class: r(L.value)
    }, [
      k.value ? (i(), d("div", {
        key: 0,
        class: r(l(n).e("header"))
      }, [
        T("div", {
          class: r(l(n).e("title"))
        }, [
          Y(C.$slots, "title", {}, () => [
            xe(W(e.title), 1)
          ])
        ], 2),
        e.extra || C.$slots.extra ? (i(), d("div", {
          key: 0,
          class: r(l(n).e("extra"))
        }, [
          Y(C.$slots, "extra", {}, () => [
            xe(W(e.extra), 1)
          ])
        ], 2)) : V("", !0)
      ], 2)) : V("", !0),
      T("div", {
        class: r(l(n).e("view")),
        style: J(B.value ? { "--xf-descriptions-label-width": B.value } : void 0)
      }, [
        T("table", {
          class: r(l(n).e("table"))
        }, [
          T("tbody", null, [
            e.layout === "vertical" ? (i(!0), d(re, { key: 0 }, ge(w.value, (D, x) => (i(), d(re, {
              key: `v-${x}`
            }, [
              T("tr", null, [
                (i(!0), d(re, null, ge(D, (g) => (i(), d("th", {
                  key: `${g.key}-label`,
                  class: r([l(n).e("label"), l(n).is(g.labelAlign ?? "left")]),
                  colspan: g.span
                }, [
                  g.labelNodes ? (i(), ae(l(s), {
                    key: 0,
                    vnode: g.labelNodes
                  }, null, 8, ["vnode"])) : (i(), d(re, { key: 1 }, [
                    xe(W(g.label), 1)
                  ], 64)),
                  e.colon ? (i(), d("span", {
                    key: 2,
                    class: r(l(n).e("colon"))
                  }, ":", 2)) : V("", !0)
                ], 10, Fu))), 128))
              ]),
              T("tr", null, [
                (i(!0), d(re, null, ge(D, (g) => (i(), d("td", {
                  key: `${g.key}-value`,
                  class: r([l(n).e("content"), l(n).is(g.align ?? "left")]),
                  colspan: g.span
                }, [
                  g.valueNodes ? (i(), ae(l(s), {
                    key: 0,
                    vnode: g.valueNodes
                  }, null, 8, ["vnode"])) : (i(), d(re, { key: 1 }, [
                    xe(W(g.value), 1)
                  ], 64))
                ], 10, Nu))), 128))
              ])
            ], 64))), 128)) : (i(!0), d(re, { key: 1 }, ge(w.value, (D, x) => (i(), d("tr", {
              key: `h-${x}`
            }, [
              (i(!0), d(re, null, ge(D, (g) => (i(), d(re, {
                key: g.key
              }, [
                T("th", {
                  class: r([l(n).e("label"), l(n).is(g.labelAlign ?? "left")]),
                  style: J(B.value ? { width: B.value } : void 0)
                }, [
                  g.labelNodes ? (i(), ae(l(s), {
                    key: 0,
                    vnode: g.labelNodes
                  }, null, 8, ["vnode"])) : (i(), d(re, { key: 1 }, [
                    xe(W(g.label), 1)
                  ], 64)),
                  e.colon && !e.bordered ? (i(), d("span", {
                    key: 2,
                    class: r(l(n).e("colon"))
                  }, ":", 2)) : V("", !0)
                ], 6),
                T("td", {
                  class: r([l(n).e("content"), l(n).is(g.align ?? "left")]),
                  colspan: Math.max(1, g.span * 2 - 1)
                }, [
                  g.valueNodes ? (i(), ae(l(s), {
                    key: 0,
                    vnode: g.valueNodes
                  }, null, 8, ["vnode"])) : (i(), d(re, { key: 1 }, [
                    xe(W(g.value), 1)
                  ], 64))
                ], 10, Ou)
              ], 64))), 128))
            ]))), 128))
          ])
        ], 2)
      ], 6),
      C.$slots.default && !e.items.length ? (i(), d("div", {
        key: 1,
        class: r(l(n).e("items"))
      }, [
        Y(C.$slots, "default")
      ], 2)) : V("", !0)
    ], 2));
  }
}), Ku = {
  class: "xf-descriptions-item",
  hidden: ""
}, Yu = /* @__PURE__ */ ee({
  name: "XfDescriptionsItem",
  __name: "DescriptionsItem",
  props: {
    label: {},
    span: { default: 1 },
    labelAlign: {},
    align: {}
  },
  setup(e) {
    const s = e, t = Ue(), n = Le(Fl);
    if (!n) throw new Error("XfDescriptionsItem 必须放在 XfDescriptions 内使用");
    const a = {
      id: 0,
      span: () => s.span ?? 1,
      label: () => s.label ?? "",
      labelAlign: () => s.labelAlign,
      align: () => s.align,
      labelNodes: () => {
        var u;
        return (u = t.label) == null ? void 0 : u.call(t);
      },
      valueNodes: () => {
        var u;
        return (u = t.default) == null ? void 0 : u.call(t);
      }
    };
    let o;
    return Pe(() => {
      o = n.register(a);
    }), Be(() => o == null ? void 0 : o()), (u, f) => (i(), d("span", Ku, [
      Y(u.$slots, "label"),
      Y(u.$slots, "default")
    ]));
  }
}), Nl = Symbol("XfList"), qu = /* @__PURE__ */ ee({
  name: "XfList",
  __name: "List",
  props: {
    header: { default: void 0 },
    footer: { default: void 0 },
    bordered: { type: Boolean, default: !0 },
    split: { type: Boolean, default: !0 },
    size: { default: void 0 }
  },
  setup(e) {
    const s = e, t = se("list");
    return Ie(Nl, yt({ size: () => s.size })), (n, a) => (i(), d("div", {
      class: r([l(t).b(), l(t).is("bordered", e.bordered), l(t).is("split", e.split), l(t).m(e.size ?? "md")])
    }, [
      e.header || n.$slots.header ? (i(), d("div", {
        key: 0,
        class: r(l(t).e("header"))
      }, [
        Y(n.$slots, "header", {}, () => [
          xe(W(e.header), 1)
        ])
      ], 2)) : V("", !0),
      T("ul", {
        class: r(l(t).e("items"))
      }, [
        Y(n.$slots, "default")
      ], 2),
      e.footer || n.$slots.footer ? (i(), d("div", {
        key: 1,
        class: r(l(t).e("footer"))
      }, [
        Y(n.$slots, "footer", {}, () => [
          xe(W(e.footer), 1)
        ])
      ], 2)) : V("", !0)
    ], 2));
  }
}), Uu = /* @__PURE__ */ ee({
  name: "XfListItem",
  __name: "ListItem",
  props: {
    extra: { default: void 0 }
  },
  setup(e) {
    const s = se("list"), t = Le(Nl, null), n = c(() => (t == null ? void 0 : t.size()) ?? "md");
    return (a, o) => (i(), d("li", {
      class: r([l(s).e("item"), l(s).em("item", n.value)])
    }, [
      T("div", {
        class: r(l(s).e("content"))
      }, [
        Y(a.$slots, "default")
      ], 2),
      e.extra || a.$slots.extra ? (i(), d("div", {
        key: 0,
        class: r(l(s).e("extra"))
      }, [
        Y(a.$slots, "extra", {}, () => [
          xe(W(e.extra), 1)
        ])
      ], 2)) : V("", !0)
    ], 2));
  }
}), Ol = Symbol("XfTree"), ju = ["aria-expanded", "aria-selected"], Zu = ["aria-label"], Gu = /* @__PURE__ */ ee({
  name: "XfTreeNode",
  __name: "TreeNode",
  props: {
    node: {},
    depth: {}
  },
  setup(e) {
    const s = e, t = se("tree"), n = Le(Ol, null), a = c(() => {
      var v;
      return !!((v = s.node.children) != null && v.length);
    }), o = c(() => !!(n != null && n.expanded().has(s.node.key))), u = c(() => (n == null ? void 0 : n.selectedKey()) === s.node.key), f = c(() => (n == null ? void 0 : n.selectable()) ?? !0);
    return (v, h) => {
      const m = aa("XfTreeNode");
      return i(), d("div", {
        class: r([l(t).e("node"), l(t).is("open", o.value)])
      }, [
        T("div", {
          class: r([l(t).e("row"), l(t).is("selected", u.value), l(t).is("disabled", e.node.disabled)]),
          style: J({ paddingLeft: `${e.depth * 20 + 8}px` }),
          role: "treeitem",
          "aria-expanded": a.value ? o.value : void 0,
          "aria-selected": f.value && !e.node.disabled ? u.value : void 0,
          onClick: h[1] || (h[1] = (p) => {
            var M;
            return (M = l(n)) == null ? void 0 : M.select(e.node);
          })
        }, [
          T("span", {
            class: r(l(t).e("indent"))
          }, null, 2),
          a.value ? (i(), d("button", {
            key: 0,
            type: "button",
            class: r([l(t).e("arrow"), l(t).is("open", o.value)]),
            "aria-label": o.value ? "收起" : "展开",
            onClick: h[0] || (h[0] = ze((p) => {
              var M;
              return (M = l(n)) == null ? void 0 : M.toggle(e.node);
            }, ["stop"]))
          }, [
            ce(ne, {
              name: "chevron-right",
              size: 14
            })
          ], 10, Zu)) : (i(), d("span", {
            key: 1,
            class: r([l(t).e("arrow"), l(t).is("leaf", !0)])
          }, null, 2)),
          T("span", {
            class: r(l(t).e("label"))
          }, W(e.node.label), 3)
        ], 14, ju),
        a.value ? (i(), d("div", {
          key: 0,
          class: r([l(t).e("group"), l(t).is("open", o.value)])
        }, [
          T("div", {
            class: r(l(t).e("group-inner"))
          }, [
            (i(!0), d(re, null, ge(e.node.children, (p) => (i(), ae(m, {
              key: p.key,
              node: p,
              depth: e.depth + 1
            }, null, 8, ["node", "depth"]))), 128))
          ], 2)
        ], 2)) : V("", !0)
      ], 2);
    };
  }
}), Qu = /* @__PURE__ */ ee({
  name: "XfTree",
  __name: "Tree",
  props: {
    data: { default: () => [] },
    defaultExpandAll: { type: Boolean, default: !1 },
    defaultExpandedKeys: { default: void 0 },
    selectable: { type: Boolean, default: !0 },
    selectedKey: { default: void 0 }
  },
  emits: ["update:selectedKey", "select", "expand"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("tree");
    function o() {
      const m = /* @__PURE__ */ new Set();
      if (t.defaultExpandAll) {
        const p = (M) => {
          var S;
          for (const w of M)
            (S = w.children) != null && S.length && (m.add(w.key), p(w.children));
        };
        p(t.data);
      } else
        for (const p of t.defaultExpandedKeys ?? []) m.add(p);
      return m;
    }
    const u = E(o()), f = E(t.selectedKey);
    we(
      () => t.selectedKey,
      (m) => {
        f.value = m;
      }
    );
    function v(m) {
      var M;
      if (!((M = m.children) != null && M.length)) return;
      const p = new Set(u.value);
      p.has(m.key) ? p.delete(m.key) : p.add(m.key), u.value = p, n("expand", [...p], m);
    }
    function h(m) {
      !t.selectable || m.disabled || (f.value = m.key, n("update:selectedKey", m.key), n("select", m));
    }
    return Ie(Ol, {
      expanded: () => u.value,
      toggle: v,
      selectedKey: () => f.value,
      select: h,
      selectable: () => t.selectable
    }), (m, p) => (i(), d("div", {
      class: r(l(a).b()),
      role: "tree"
    }, [
      (i(!0), d(re, null, ge(e.data, (M) => (i(), ae(Gu, {
        key: M.key,
        node: M,
        depth: 0
      }, null, 8, ["node"]))), 128))
    ], 2));
  }
}), Ju = /* @__PURE__ */ ee({
  name: "XfSkeleton",
  __name: "Skeleton",
  props: {
    loading: { type: Boolean, default: !0 },
    avatar: { type: Boolean, default: !1 },
    title: { type: Boolean, default: !0 },
    rows: { default: 3 },
    animated: { type: Boolean, default: !0 },
    size: { default: void 0 }
  },
  setup(e) {
    const s = e, t = se("skeleton"), n = c(() => Array.from({ length: Math.max(0, Math.floor(s.rows)) }, (a, o) => o));
    return (a, o) => e.loading ? (i(), d("div", {
      key: 0,
      class: r([l(t).b(), l(t).m(e.size ?? "md"), l(t).is("animated", e.animated)]),
      "aria-busy": "true"
    }, [
      e.avatar ? (i(), d("div", {
        key: 0,
        class: r(l(t).e("avatar"))
      }, null, 2)) : V("", !0),
      T("div", {
        class: r(l(t).e("main"))
      }, [
        e.title ? (i(), d("div", {
          key: 0,
          class: r([l(t).e("title"), l(t).e("block")])
        }, null, 2)) : V("", !0),
        (i(!0), d(re, null, ge(n.value, (u) => (i(), d("span", {
          key: u,
          class: r([l(t).e("paragraph"), l(t).e("block"), l(t).is("last", u === n.value.length - 1 && e.rows > 1)])
        }, null, 2))), 128))
      ], 2)
    ], 2)) : (i(), d("div", {
      key: 1,
      class: r([l(t).e("content"), l(t).m(e.size ?? "md")]),
      "aria-busy": "false"
    }, [
      Y(a.$slots, "default")
    ], 2));
  }
}), Ma = Symbol("XfCarousel");
function _u(e) {
  if (!(e == null || e === ""))
    return typeof e == "number" ? `${e}px` : e;
}
const ec = 0.62, Qn = /* @__PURE__ */ ee({
  name: "XfCarouselCloneScope",
  __name: "CarouselCloneScope",
  props: {
    index: {}
  },
  setup(e) {
    const s = e, t = Le(Ma, null);
    return t && Ie(Ma, { ...t, register: () => s.index }), (n, a) => Y(n.$slots, "default");
  }
}), tc = ["aria-label", "aria-current", "onClick", "onMouseenter"], ac = { key: 0 }, nc = /* @__PURE__ */ ee({
  name: "XfCarousel",
  __name: "Carousel",
  props: {
    height: { default: void 0 },
    effect: { default: "slide" },
    autoplay: { type: Boolean, default: !1 },
    interval: { default: 3e3 },
    loop: { type: Boolean, default: !0 },
    seamless: { type: Boolean, default: !1 },
    arrow: { default: "hover" },
    indicatorShape: { default: "bar" },
    trigger: { default: "click" },
    activeIndex: { default: void 0 }
  },
  emits: ["update:activeIndex", "change"],
  setup(e, { emit: s }) {
    const t = ee({
      name: "XfCarouselVNodeView",
      props: {
        vnode: {
          type: Object,
          default: null
        }
      },
      setup(j) {
        return () => j.vnode;
      }
    }), n = e, a = s, o = se("carousel"), u = Ue(), f = E(null), v = E(0), h = E(n.activeIndex ?? 0), m = E(0), p = E(!1), M = E(0), S = E(!1), w = E(0), k = E(!1);
    let B = 0, L, C;
    const A = c(
      () => n.seamless && n.loop && n.effect === "slide" && v.value > 1
    );
    we(
      () => n.activeIndex,
      (j) => {
        j != null && j !== h.value && (h.value = j, A.value || (w.value = j));
      }
    );
    function D() {
      return v.value++;
    }
    function x() {
      var le;
      const j = ((le = f.value) == null ? void 0 : le.clientWidth) ?? 0, K = Math.max(v.value, 2);
      m.value = Math.round(j * ec / 2 / Math.tan(Math.PI / K));
    }
    we(v, x), we(() => n.effect, x);
    function g() {
      n.effect === "card" && x();
    }
    Pe(() => {
      x(), window.addEventListener("resize", g);
    }), Be(() => {
      oe(), window.clearTimeout(C), window.removeEventListener("resize", g);
    });
    function y(j) {
      const K = v.value;
      return (j % K + K) % K;
    }
    function b(j) {
      const K = v.value;
      if (K === 0) return;
      let le = j;
      if (n.loop && K > 1 ? le = y(j) : le = Math.max(0, Math.min(K - 1, j)), le === h.value && w.value === le) return;
      A.value && w.value !== h.value && X(h.value);
      const $e = h.value;
      h.value = le, A.value ? ($e === K - 1 && le === 0 ? w.value = K : $e === 0 && le === K - 1 ? w.value = -1 : w.value = le, window.clearTimeout(C), w.value !== le && (C = window.setTimeout($, 340))) : w.value = le, a("update:activeIndex", le), a("change", le);
    }
    function $() {
      A.value && (w.value === v.value ? X(0) : w.value === -1 && X(v.value - 1));
    }
    function X(j) {
      k.value = !0, w.value = j, window.setTimeout(() => {
        k.value = !1;
      }, 40);
    }
    function R(j) {
      j.target === j.currentTarget && A.value && $();
    }
    function N() {
      b(h.value - 1);
    }
    function Q() {
      b(h.value + 1);
    }
    function Z() {
      oe(), !(!n.autoplay || v.value < 2) && (L = window.setInterval(() => b(h.value + 1), Math.max(500, n.interval)));
    }
    function oe() {
      L && (window.clearInterval(L), L = void 0);
    }
    we(
      [() => n.autoplay, () => n.interval, v, () => p.value],
      () => {
        oe(), n.autoplay && !p.value && Z();
      },
      { immediate: !0 }
    );
    const ve = c(() => {
      const j = _u(n.height);
      return j ? { height: j } : void 0;
    }), de = c(() => 360 / Math.max(v.value, 1)), he = c(() => {
      if (n.effect === "card")
        return { transform: `rotateY(${(-h.value * de.value).toFixed(3)}deg)` };
      if (n.effect === "slide")
        return { transform: `translateX(calc(${w.value * -100}% + ${M.value}px))` };
    });
    function ue() {
      var K;
      const j = [];
      for (const le of ((K = u.default) == null ? void 0 : K.call(u)) ?? []) {
        if (le.type === re) {
          const $e = le.children;
          if (Array.isArray($e))
            for (const Se of $e)
              typeof Se.type == "object" && j.push(Se);
          continue;
        }
        typeof le.type == "object" && j.push(le);
      }
      return j;
    }
    const q = c(() => {
      const j = ue().at(-1);
      return j ? In(j, { key: "xf-carousel-clone-head", "data-xf-carousel-clone": "head" }) : null;
    }), H = c(() => {
      const j = ue()[0];
      return j ? In(j, { key: "xf-carousel-clone-tail", "data-xf-carousel-clone": "tail" }) : null;
    });
    function O(j) {
      n.effect !== "slide" || v.value < 2 || j.button !== 0 || (S.value = !0, B = j.clientX, oe());
    }
    function P(j) {
      S.value && (M.value = j.clientX - B);
    }
    function G() {
      if (!S.value) return;
      S.value = !1;
      const j = M.value;
      M.value = 0, j <= -40 ? b(h.value + 1) : j >= 40 && b(h.value - 1), n.autoplay && !p.value && Z();
    }
    return Ie(Ma, {
      register: D,
      current: () => h.value,
      count: () => v.value,
      setActive: b,
      effect: () => n.effect,
      radius: () => m.value
    }), (j, K) => (i(), d("div", {
      ref_key: "rootRef",
      ref: f,
      class: r([
        l(o).b(),
        l(o).m(e.arrow),
        l(o).m(e.effect),
        l(o).m(`indicator-${e.indicatorShape}`),
        l(o).is("dragging", S.value),
        l(o).is("jumping", k.value),
        l(o).is("hover", p.value)
      ]),
      style: J(ve.value),
      role: "region",
      "aria-roledescription": "carousel",
      onMouseenter: K[0] || (K[0] = (le) => p.value = !0),
      onMouseleave: K[1] || (K[1] = (le) => p.value = !1),
      onPointerdown: O,
      onPointermove: P,
      onPointerup: G,
      onPointercancel: G
    }, [
      T("div", {
        class: r(l(o).e("track")),
        style: J(he.value),
        onTransitionend: R
      }, [
        A.value ? (i(), ae(Qn, {
          key: 0,
          index: v.value - 1
        }, {
          default: Ce(() => [
            ce(l(t), { vnode: q.value }, null, 8, ["vnode"])
          ]),
          _: 1
        }, 8, ["index"])) : V("", !0),
        Y(j.$slots, "default"),
        A.value ? (i(), ae(Qn, {
          key: 1,
          index: 0
        }, {
          default: Ce(() => [
            ce(l(t), { vnode: H.value }, null, 8, ["vnode"])
          ]),
          _: 1
        })) : V("", !0)
      ], 38),
      e.arrow !== "never" ? (i(), d("button", {
        key: 0,
        type: "button",
        class: r(l(o).e("arrow")),
        "data-direction": "prev",
        "aria-label": "上一张",
        onClick: ze(N, ["stop"])
      }, [
        ce(ne, {
          name: "chevron-left",
          size: 18
        })
      ], 2)) : V("", !0),
      e.arrow !== "never" ? (i(), d("button", {
        key: 1,
        type: "button",
        class: r(l(o).e("arrow")),
        "data-direction": "next",
        "aria-label": "下一张",
        onClick: ze(Q, ["stop"])
      }, [
        ce(ne, {
          name: "chevron-right",
          size: 18
        })
      ], 2)) : V("", !0),
      e.indicatorShape !== "none" ? (i(), d("div", {
        key: 2,
        class: r(l(o).e("indicators"))
      }, [
        (i(!0), d(re, null, ge(v.value, (le) => (i(), d("button", {
          key: le,
          type: "button",
          class: r([l(o).e("indicator"), l(o).is("active", le - 1 === h.value)]),
          "aria-label": `第 ${le} 张`,
          "aria-current": le - 1 === h.value,
          onClick: ze(($e) => b(le - 1), ["stop"]),
          onMouseenter: ($e) => e.trigger === "hover" && b(le - 1)
        }, [
          e.indicatorShape === "number" ? (i(), d("span", ac, W(le), 1)) : V("", !0)
        ], 42, tc))), 128))
      ], 2)) : V("", !0)
    ], 38));
  }
}), lc = ["aria-label"], sc = /* @__PURE__ */ ee({
  name: "XfCarouselItem",
  __name: "CarouselItem",
  props: {
    index: {}
  },
  setup(e) {
    const s = e, t = se("carousel"), n = Le(Ma, null), a = s.index ?? (n == null ? void 0 : n.register()) ?? 0, o = c(() => (n == null ? void 0 : n.current()) ?? 0), u = c(() => (n == null ? void 0 : n.count()) ?? 0), f = c(() => {
      const M = u.value;
      return M <= 1 ? 0 : ((a - o.value) % M + M) % M;
    }), v = c(() => f.value === 0), h = c(() => u.value > 2 && f.value === u.value - 1), m = c(() => f.value === 1), p = c(() => {
      if ((n == null ? void 0 : n.effect()) !== "card") return;
      const M = 360 / Math.max(n.count(), 1), S = n.radius();
      return {
        transform: `translate(-50%, -50%) rotateY(${(a * M).toFixed(3)}deg) translateZ(${S}px)`
      };
    });
    return (M, S) => (i(), d("div", {
      class: r([l(t).e("item"), l(t).is("active", v.value), l(t).is("prev", h.value), l(t).is("next", m.value)]),
      style: J(p.value),
      role: "group",
      "aria-label": `第 ${l(a) + 1} 张`
    }, [
      Y(M.$slots, "default")
    ], 14, lc));
  }
}), oc = /* @__PURE__ */ ee({
  name: "XfEmpty",
  __name: "Empty",
  props: {
    description: {}
  },
  setup(e) {
    const s = e, t = se("empty"), { t: n } = Tt(), a = c(() => s.description ?? n("empty.description"));
    return (o, u) => (i(), d("div", {
      class: r(l(t).b())
    }, [
      T("div", {
        class: r(l(t).e("icon"))
      }, [
        Y(o.$slots, "icon", {}, () => [
          ce(ne, {
            name: "inbox",
            size: 30
          })
        ])
      ], 2),
      T("p", {
        class: r(l(t).e("description"))
      }, [
        Y(o.$slots, "description", {}, () => [
          xe(W(a.value), 1)
        ])
      ], 2),
      o.$slots.default ? (i(), d("div", {
        key: 0,
        class: r(l(t).e("extra"))
      }, [
        Y(o.$slots, "default")
      ], 2)) : V("", !0)
    ], 2));
  }
}), Wl = Symbol("xf-collapse"), rc = /* @__PURE__ */ ee({
  name: "XfCollapse",
  __name: "Collapse",
  props: {
    modelValue: { default: () => [] },
    accordion: { type: Boolean }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("collapse"), o = c(() => Array.isArray(t.modelValue) ? t.modelValue : [t.modelValue]);
    function u(v) {
      let h;
      t.accordion ? h = o.value.includes(v) ? [] : [v] : h = o.value.includes(v) ? o.value.filter((m) => m !== v) : [...o.value, v], n("update:modelValue", h), n("change", h);
    }
    let f = 0;
    return Ie(Wl, { active: o, toggle: u, register: () => f++ }), (v, h) => (i(), d("div", {
      class: r(l(a).b())
    }, [
      Y(v.$slots, "default")
    ], 2));
  }
}), ic = ["disabled", "aria-expanded"], uc = /* @__PURE__ */ ee({
  name: "XfCollapseItem",
  __name: "CollapseItem",
  props: {
    name: {},
    title: {},
    disabled: { type: Boolean, default: !1 }
  },
  setup(e) {
    const s = e, t = se("collapse"), n = Le(Wl, null), a = n ? n.register() : 0, o = c(() => s.name ?? a), u = c(() => !!(n != null && n.active.value.includes(o.value)));
    function f() {
      s.disabled || n == null || n.toggle(o.value);
    }
    return (v, h) => (i(), d("div", {
      class: r([l(t).e("item"), l(t).is("open", u.value), l(t).is("disabled", e.disabled)])
    }, [
      T("button", {
        type: "button",
        class: r(l(t).e("header")),
        disabled: e.disabled,
        "aria-expanded": u.value,
        onClick: f
      }, [
        T("span", {
          class: r(l(t).e("title"))
        }, [
          Y(v.$slots, "title", {}, () => [
            xe(W(e.title), 1)
          ])
        ], 2),
        ce(ne, {
          name: "chevron-down",
          size: 16,
          class: r(l(t).e("arrow"))
        }, null, 8, ["class"])
      ], 10, ic),
      T("div", {
        class: r([l(t).e("wrap"), l(t).is("open", u.value)])
      }, [
        T("div", {
          class: r(l(t).e("body"))
        }, [
          T("div", {
            class: r(l(t).e("content"))
          }, [
            Y(v.$slots, "default")
          ], 2)
        ], 2)
      ], 2)
    ], 2));
  }
}), Kl = /* @__PURE__ */ ee({
  name: "XfPopover",
  __name: "Popover",
  props: {
    content: {},
    placement: { default: "top" },
    trigger: { default: "click" },
    disabled: { type: Boolean },
    width: {}
  },
  emits: ["show", "hide"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("popover"), { next: o } = tt(), u = E(!1), f = E(null), v = E(null), h = E({ top: "0px", left: "0px", zIndex: 0 });
    let m;
    const p = c(() => {
      const A = t.width == null || t.width === "" ? void 0 : typeof t.width == "number" ? `${t.width}px` : t.width;
      return {
        top: h.value.top,
        left: h.value.left,
        zIndex: h.value.zIndex,
        width: A
      };
    });
    function M() {
      const A = f.value, D = v.value;
      if (!A || !D) return;
      const x = A.getBoundingClientRect(), g = D.getBoundingClientRect(), y = 8;
      let b = 0, $ = 0;
      t.placement === "bottom" ? (b = x.bottom + y, $ = x.left + x.width / 2 - g.width / 2) : t.placement === "left" ? (b = x.top + x.height / 2 - g.height / 2, $ = x.left - g.width - y) : t.placement === "right" ? (b = x.top + x.height / 2 - g.height / 2, $ = x.right + y) : (b = x.top - g.height - y, $ = x.left + x.width / 2 - g.width / 2), h.value = {
        top: `${Math.max(8, b + window.scrollY)}px`,
        left: `${Math.max(8, $ + window.scrollX)}px`,
        zIndex: o()
      };
    }
    async function S() {
      t.disabled || u.value || (window.clearTimeout(m), u.value = !0, await Te(), M(), n("show"));
    }
    function w() {
      window.clearTimeout(m), u.value && (u.value = !1, n("hide"));
    }
    function k() {
      t.trigger === "hover" && (window.clearTimeout(m), S());
    }
    function B() {
      t.trigger === "hover" && w();
    }
    function L() {
      t.trigger === "click" && (u.value ? w() : S());
    }
    function C(A) {
      var x, g;
      if (!u.value) return;
      const D = A.target;
      D && ((x = f.value) != null && x.contains(D) || (g = v.value) != null && g.contains(D)) || w();
    }
    return we(
      () => t.trigger,
      (A, D) => {
        A === "click" && D !== "click" ? document.addEventListener("pointerdown", C, !0) : D === "click" && A !== "click" && (document.removeEventListener("pointerdown", C, !0), w());
      }
    ), we(u, (A) => {
      A && t.trigger === "click" ? document.addEventListener("pointerdown", C, !0) : A || document.removeEventListener("pointerdown", C, !0);
    }), Be(() => {
      window.clearTimeout(m), document.removeEventListener("pointerdown", C, !0);
    }), (A, D) => (i(), d("span", {
      ref_key: "triggerRef",
      ref: f,
      class: r(l(a).b()),
      onMouseenter: k,
      onMouseleave: B,
      onFocusin: D[0] || (D[0] = (x) => e.trigger === "focus" && S()),
      onFocusout: D[1] || (D[1] = (x) => e.trigger === "focus" && w()),
      onClick: L
    }, [
      Y(A.$slots, "default"),
      (i(), ae(Oe, { to: "body" }, [
        u.value ? (i(), d("div", {
          key: 0,
          ref_key: "popperRef",
          ref: v,
          class: r([l(a).e("popper"), l(a).m(e.placement)]),
          role: "dialog",
          style: J(p.value)
        }, [
          Y(A.$slots, "content", { close: w }, () => [
            xe(W(e.content), 1)
          ])
        ], 6)) : V("", !0)
      ]))
    ], 34));
  }
}), cc = /* @__PURE__ */ ee({
  name: "XfPopconfirm",
  __name: "Popconfirm",
  props: {
    title: { default: void 0 },
    confirmText: { default: void 0 },
    cancelText: { default: void 0 },
    confirmType: { default: "danger" },
    placement: { default: "top" },
    disabled: { type: Boolean }
  },
  emits: ["confirm", "cancel"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("popconfirm"), { t: o } = Tt(), u = c(() => t.title ?? o("popconfirm.title")), f = c(() => t.confirmText ?? o("popconfirm.confirm")), v = c(() => t.cancelText ?? o("popconfirm.cancel"));
    function h(p) {
      p(), n("confirm");
    }
    function m(p) {
      p(), n("cancel");
    }
    return (p, M) => (i(), ae(Kl, {
      placement: e.placement,
      disabled: e.disabled,
      trigger: "click",
      width: 232
    }, {
      content: Ce(({ close: S }) => [
        T("div", {
          class: r(l(a).b())
        }, [
          T("div", {
            class: r(l(a).e("title"))
          }, [
            ce(ne, {
              name: "circle-alert",
              size: 16
            }),
            T("span", null, W(u.value), 1)
          ], 2),
          T("div", {
            class: r(l(a).e("actions"))
          }, [
            ce(St, {
              size: "sm",
              plain: "",
              onClick: (w) => m(S)
            }, {
              default: Ce(() => [
                xe(W(v.value), 1)
              ]),
              _: 1
            }, 8, ["onClick"]),
            ce(St, {
              size: "sm",
              type: e.confirmType,
              onClick: (w) => h(S)
            }, {
              default: Ce(() => [
                xe(W(f.value), 1)
              ]),
              _: 1
            }, 8, ["type", "onClick"])
          ], 2)
        ], 2)
      ]),
      default: Ce(() => [
        Y(p.$slots, "default")
      ]),
      _: 3
    }, 8, ["placement", "disabled"]));
  }
}), dc = /* @__PURE__ */ ee({
  name: "XfTitle",
  __name: "Title",
  props: {
    level: { default: 2 }
  },
  setup(e) {
    const s = e, t = se("title"), n = c(() => `h${s.level}`);
    return (a, o) => (i(), ae(Ke(n.value), {
      class: r([l(t).b(), l(t).m(String(e.level))])
    }, {
      default: Ce(() => [
        Y(a.$slots, "default")
      ]),
      _: 3
    }, 8, ["class"]));
  }
}), fc = { key: 0 }, vc = { key: 1 }, pc = { key: 2 }, hc = { key: 3 }, mc = /* @__PURE__ */ ee({
  name: "XfText",
  __name: "Text",
  props: {
    type: {},
    size: { default: "m" },
    strong: { type: Boolean },
    code: { type: Boolean },
    mark: { type: Boolean },
    underline: { type: Boolean },
    deleted: { type: Boolean },
    ellipsis: { type: Boolean }
  },
  setup(e) {
    const s = e, t = se("text"), n = c(() => [
      t.b(),
      t.m(s.size),
      s.type && s.type !== "default" ? t.m(s.type) : "",
      t.is("strong", s.strong),
      t.is("ellipsis", s.ellipsis)
    ]);
    return (a, o) => (i(), d("span", {
      class: r(n.value)
    }, [
      e.mark ? (i(), d("mark", fc, [
        Y(a.$slots, "default")
      ])) : e.code ? (i(), d("code", vc, [
        Y(a.$slots, "default")
      ])) : e.underline ? (i(), d("u", pc, [
        Y(a.$slots, "default")
      ])) : e.deleted ? (i(), d("del", hc, [
        Y(a.$slots, "default")
      ])) : Y(a.$slots, "default", {}, void 0, void 0, 4)
    ], 2));
  }
}), gc = /* @__PURE__ */ ee({
  name: "XfParagraph",
  __name: "Paragraph",
  props: {
    ellipsis: { type: Boolean }
  },
  setup(e) {
    const s = e, t = se("paragraph"), n = c(() => [t.b(), t.is("ellipsis", s.ellipsis)]);
    return (a, o) => (i(), d("p", {
      class: r(n.value)
    }, [
      Y(a.$slots, "default")
    ], 2));
  }
}), yc = ["role"], bc = /* @__PURE__ */ ee({
  name: "XfDivider",
  __name: "Divider",
  props: {
    direction: { default: "horizontal" },
    dashed: { type: Boolean },
    contentPosition: { default: "center" }
  },
  setup(e) {
    const s = e, t = Ue(), n = se("divider"), a = c(() => s.direction === "horizontal" && !!t.default), o = c(() => [
      n.b(),
      n.m(s.direction),
      n.is("dashed", s.dashed),
      n.is("with-text", a.value),
      a.value ? n.m(s.contentPosition) : ""
    ]);
    return (u, f) => (i(), d("div", {
      class: r(o.value),
      role: (e.direction === "vertical", "separator")
    }, [
      a.value ? (i(), d("span", {
        key: 0,
        class: r(l(n).e("text"))
      }, [
        Y(u.$slots, "default")
      ], 2)) : V("", !0)
    ], 10, yc));
  }
}), kc = /* @__PURE__ */ ee({
  name: "XfSpace",
  __name: "Space",
  props: {
    direction: { default: "horizontal" },
    size: { default: 8 },
    align: {},
    wrap: { type: Boolean, default: !1 }
  },
  setup(e) {
    const s = e, t = se("space"), n = Ue();
    function a(v) {
      const h = [];
      for (const m of v)
        if (m.type !== bl) {
          if (m.type === re && Array.isArray(m.children)) {
            h.push(...a(m.children));
            continue;
          }
          m.type === kl && String(m.children).trim() === "" || h.push(m);
        }
      return h;
    }
    const o = c(() => {
      const v = n.default;
      return a((v == null ? void 0 : v()) ?? []);
    }), u = c(() => typeof s.size == "number" ? `${s.size}px` : s.size), f = c(() => ({
      gap: u.value,
      alignItems: s.align === "start" ? "flex-start" : s.align === "end" ? "flex-end" : s.align,
      flexWrap: s.wrap ? "wrap" : "nowrap"
    }));
    return (v, h) => (i(), d("div", {
      class: r([l(t).b(), l(t).m(e.direction)]),
      style: J(f.value)
    }, [
      (i(!0), d(re, null, ge(o.value, (m, p) => (i(), d("div", {
        key: p,
        class: r(l(t).e("item"))
      }, [
        (i(), ae(Ke(m)))
      ], 2))), 128))
    ], 6));
  }
}), Xt = ["xs", "sm", "md", "lg", "xl", "xxl"], Jn = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1600
}, Yl = Symbol("xf-grid");
function xc(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Ua(e, s, t) {
  if (e == null) return t;
  if (!xc(e)) return e;
  let n = t;
  for (const a of Xt) {
    const o = e[a];
    if (o != null && (n = o), a === s) break;
  }
  return n;
}
function wc(e) {
  return Array.isArray(e) ? [Number(e[0] ?? 0), Number(e[1] ?? 0)] : [Number(e ?? 0), 0];
}
function ql(e) {
  if (typeof e == "number") return `${e} ${e} auto`;
  const s = String(e).trim();
  return /^\d+(\.\d+)?$/.test(s) ? `${s} ${s} auto` : s === "auto" ? "1 1 auto" : s === "none" ? "none" : /^\d+(\.\d+)?(px|%|em|rem|vw|vh)$/.test(s) ? `0 0 ${s}` : s;
}
function $c(e) {
  return e == null ? {} : typeof e == "number" ? { span: e } : { ...e };
}
function Mc(e, s) {
  const t = {
    span: e.span,
    offset: e.offset,
    push: e.push,
    pull: e.pull,
    order: e.order,
    flex: e.flex
  };
  for (const n of Xt) {
    const a = e[n];
    if (a != null && Object.assign(t, $c(a)), n === s) break;
  }
  return t;
}
function Cc(e) {
  return e === "start" ? "flex-start" : e === "end" ? "flex-end" : e;
}
function zc(e) {
  return e === "top" || e === "start" ? "flex-start" : e === "middle" || e === "center" ? "center" : e === "bottom" || e === "end" ? "flex-end" : "stretch";
}
const Ul = E("xs");
let Kt = 0, nn = [];
function jl(e) {
  if (e === "xs") return 0;
  if (typeof window > "u") return Jn[e];
  const s = getComputedStyle(document.documentElement).getPropertyValue(`--xf-screen-${e}`).trim(), t = Number.parseFloat(s);
  return Number.isFinite(t) ? t : Jn[e];
}
function Ca() {
  if (typeof window > "u") return;
  const e = window.innerWidth;
  let s = "xs";
  for (const t of Xt)
    e >= jl(t) && (s = t);
  Ul.value = s;
}
function Sc() {
  typeof window > "u" || (Ca(), typeof window.matchMedia == "function" && (nn = Xt.filter((e) => e !== "xs").map((e) => {
    const s = window.matchMedia(`(min-width: ${jl(e)}px)`);
    return s.addEventListener("change", Ca), s;
  })));
}
function Tc() {
  for (const e of nn) e.removeEventListener("change", Ca);
  nn = [];
}
function gn() {
  return Pe(() => {
    Kt += 1, Kt === 1 ? Sc() : Ca();
  }), Be(() => {
    Kt = Math.max(0, Kt - 1), Kt === 0 && Tc();
  }), Ul;
}
const Bc = /* @__PURE__ */ ee({
  name: "XfRow",
  __name: "Row",
  props: {
    gutter: { default: 0 },
    justify: { default: "start" },
    align: {},
    wrap: { type: Boolean, default: !0 },
    columns: { default: 24 },
    tag: { default: "div" }
  },
  setup(e) {
    const s = e, t = se("row"), n = gn(), a = c(
      () => wc(Ua(s.gutter, n.value, 0))
    ), o = c(
      () => Ua(s.justify, n.value, "start")
    ), u = c(
      () => Ua(s.align, n.value, "top")
    ), f = c(() => Math.max(1, s.columns || 24));
    Ie(Yl, { columns: f });
    const v = c(() => [
      t.b(),
      t.is("nowrap", !s.wrap)
    ]), h = c(() => ({
      "--xf-row-gutter-x": `${a.value[0]}px`,
      "--xf-row-gutter-y": `${a.value[1]}px`,
      "--xf-row-columns": String(f.value),
      justifyContent: Cc(o.value),
      alignItems: zc(u.value)
    }));
    return (m, p) => (i(), ae(Ke(e.tag), {
      class: r(v.value),
      style: J(h.value)
    }, {
      default: Ce(() => [
        Y(m.$slots, "default")
      ]),
      _: 3
    }, 8, ["class", "style"]));
  }
}), Vc = /* @__PURE__ */ ee({
  name: "XfCol",
  __name: "Col",
  props: {
    span: { default: 24 },
    offset: { default: 0 },
    push: { default: 0 },
    pull: { default: 0 },
    order: {},
    flex: {},
    xs: {},
    sm: {},
    md: {},
    lg: {},
    xl: {},
    xxl: {},
    tag: { default: "div" }
  },
  setup(e) {
    const s = e, t = se("col"), n = gn(), a = Le(Yl, null), o = c(() => (a == null ? void 0 : a.columns.value) ?? 24), u = c(() => Mc(s, n.value)), f = c(() => u.value.flex == null && (u.value.span ?? 24) <= 0), v = c(() => [
      t.b(),
      t.is("hidden", f.value),
      t.is("flex", u.value.flex != null),
      t.is("shifted", !!(u.value.push || u.value.pull))
    ]), h = c(() => {
      const m = {
        "--xf-row-columns": String(o.value),
        "--xf-col-span": String(u.value.span ?? 24),
        "--xf-col-offset": String(u.value.offset ?? 0),
        "--xf-col-push": String(u.value.push ?? 0),
        "--xf-col-pull": String(u.value.pull ?? 0)
      };
      return u.value.order != null && (m["--xf-col-order"] = String(u.value.order)), u.value.flex != null && (m["--xf-col-flex"] = ql(u.value.flex)), m;
    });
    return (m, p) => (i(), ae(Ke(e.tag), {
      class: r(v.value),
      style: J(h.value)
    }, {
      default: Ce(() => [
        Y(m.$slots, "default")
      ]),
      _: 3
    }, 8, ["class", "style"]));
  }
});
function Ac(e) {
  return e.vertical || e.direction === "vertical" ? "vertical" : "horizontal";
}
function Lc(e) {
  return e === "end" ? "flex-end" : e === "start" || e == null ? "flex-start" : e;
}
function Zl(e) {
  if (e != null)
    return e === "start" ? "flex-start" : e === "end" ? "flex-end" : e;
}
function _n(e) {
  return e === !0 || e === "wrap" ? "wrap" : e === "wrap-reverse" ? "wrap-reverse" : "nowrap";
}
function ja(e) {
  return typeof e == "number" ? `${e}px` : e;
}
function Rc(e) {
  return e == null ? "0px" : Array.isArray(e) ? `${ja(e[0] ?? 0)} ${ja(e[1] ?? 0)}` : ja(e);
}
function Gl(e) {
  if (e != null)
    return ql(e);
}
const Dc = /* @__PURE__ */ ee({
  name: "XfFlex",
  __name: "Flex",
  props: {
    vertical: { type: Boolean },
    direction: {},
    justify: {},
    align: {},
    wrap: { type: [Boolean, String], default: !1 },
    gap: {},
    flex: {},
    inline: { type: Boolean, default: !1 },
    tag: { default: "div" }
  },
  setup(e) {
    const s = e, t = se("flex"), n = c(() => Ac(s)), a = c(() => Rc(s.gap)), o = c(() => [
      t.b(),
      t.m(n.value),
      t.is("inline", s.inline),
      t.is("wrap", _n(s.wrap) !== "nowrap")
    ]), u = c(() => {
      const f = {
        "--xf-flex-gap": a.value,
        justifyContent: Lc(s.justify),
        flexWrap: _n(s.wrap),
        flexDirection: n.value === "vertical" ? "column" : "row"
      }, v = Zl(s.align);
      v && (f.alignItems = v);
      const h = Gl(s.flex);
      return h && (f.flex = h), f;
    });
    return (f, v) => (i(), ae(Ke(e.tag), {
      class: r(o.value),
      style: J(u.value)
    }, {
      default: Ce(() => [
        Y(f.$slots, "default")
      ]),
      _: 3
    }, 8, ["class", "style"]));
  }
}), Ic = /* @__PURE__ */ ee({
  name: "XfFlexItem",
  __name: "FlexItem",
  props: {
    flex: {},
    order: {},
    align: {},
    tag: { default: "div" }
  },
  setup(e) {
    const s = e, t = se("flex-item"), n = c(() => [t.b(), t.is("flex", s.flex != null)]), a = c(() => {
      const o = {}, u = Gl(s.flex);
      u && (o.flex = u), s.order != null && (o.order = String(s.order));
      const f = Zl(s.align);
      return f && (o.alignSelf = f), o;
    });
    return (o, u) => (i(), ae(Ke(e.tag), {
      class: r(n.value),
      style: J(a.value)
    }, {
      default: Ce(() => [
        Y(o.$slots, "default")
      ]),
      _: 3
    }, 8, ["class", "style"]));
  }
}), Ql = Symbol("xf-splitter");
function Za(e, s) {
  if (e == null) return;
  if (typeof e == "number")
    return Number.isFinite(e) ? e >= 0 && e <= 1 ? s * e : e : void 0;
  const t = String(e).trim();
  if (!t) return;
  if (t.endsWith("%")) {
    const a = Number.parseFloat(t);
    return Number.isFinite(a) ? s * a / 100 : void 0;
  }
  const n = Number.parseFloat(t);
  return Number.isFinite(n) ? n : void 0;
}
const el = 8;
function Ec(e, s, t) {
  return Number.isFinite(e) ? Math.min(t, Math.max(s, e)) : s;
}
function Pc(e, s, t, n, a) {
  const o = e.slice(), u = s, f = s + 1;
  if (f >= o.length) return o;
  if (t >= 0) {
    const h = Math.min(t, o[f] - n[f], a[u] - o[u]);
    return o[u] += h, o[f] -= h, o;
  }
  const v = Math.min(-t, o[u] - n[u], a[f] - o[f]);
  return o[u] -= v, o[f] += v, o;
}
const Xc = /* @__PURE__ */ ee({
  name: "XfSplitter",
  __name: "Splitter",
  props: {
    layout: { default: "horizontal" },
    lazy: { type: Boolean, default: !1 }
  },
  emits: ["resizeStart", "resize", "resizeEnd", "collapse"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("splitter"), o = E(null), u = yt([]), f = E([]), v = E(null), h = E(!1), m = E(-1), p = E(0);
    let M = 0, S = 0, w = [], k = 0, B = [];
    const L = c(() => t.layout), C = c(() => v.value ?? f.value);
    function A() {
      const O = o.value;
      return O ? L.value === "horizontal" ? O.clientWidth : O.clientHeight : 0;
    }
    function D(O) {
      return u.map((P) => P.getState(O));
    }
    function x(O) {
      return u.findIndex((P) => P.id === O);
    }
    function g(O = !0) {
      const P = A();
      if (!u.length) {
        f.value = [], v.value = null;
        return;
      }
      if (!P) return;
      const G = D(P), j = G.map((Re, Ee) => u[Ee].isCollapsed() ? el : Re.preferred != null ? Re.preferred : O && f.value[Ee] != null ? f.value[Ee] : Re.defaultSize), K = j.reduce((Re, Ee) => Re + (Ee ?? 0), 0), le = j.filter((Re) => Re == null).length, $e = Math.max(0, P - K), Se = le > 0 ? $e / le : 0, Fe = j.map((Re, Ee) => u[Ee].isCollapsed() ? el : Ec(Re ?? Se, G[Ee].min, Math.min(G[Ee].max, P))), Ne = Fe.reduce((Re, Ee) => Re + Ee, 0);
      if (Ne > 0 && Math.abs(Ne - P) > 0.5) {
        const Re = Fe.map((Ve, Ye) => ({ index: Ye, value: Ve })).filter((Ve) => !u[Ve.index].isCollapsed()), Ee = P - Ne;
        if (Ee > 0) {
          const Ve = Re.reduce((Ye, Ae) => Ye + Math.max(0, G[Ae.index].max - Ae.value), 0) || Re.length || 1;
          Re.forEach((Ye) => {
            Fe[Ye.index] += Math.max(0, G[Ye.index].max - Ye.value) / Ve * Ee;
          });
        } else {
          const Ve = Re.filter((Ae) => Ae.value > G[Ae.index].min), Ye = Ve.reduce((Ae, Je) => Ae + (Je.value - G[Je.index].min), 0) || Ve.length || 1;
          Ve.forEach((Ae) => {
            Fe[Ae.index] -= (Ae.value - G[Ae.index].min) / Ye * -Ee;
          });
        }
      }
      f.value = Fe, p.value += 1;
    }
    function y(O, P) {
      f.value = O, v.value = null, O.forEach((G, j) => {
        u[j].isCollapsed() || u[j].setSize(G);
      }), p.value += 1, P === "resize" && n("resize", O.slice()), P === "resizeEnd" && n("resizeEnd", O.slice());
    }
    function b(O) {
      const P = o.value;
      if (!P) return 0;
      const G = P.getBoundingClientRect();
      return L.value === "horizontal" ? O.clientX - G.left : O.clientY - G.top;
    }
    function $(O) {
      const P = D(O);
      return {
        mins: P.map((G, j) => u[j].isCollapsed() ? 0 : G.min),
        maxs: P.map((G, j) => u[j].isCollapsed() ? 0 : Math.min(G.max, O))
      };
    }
    function X(O, P) {
      const G = x(O);
      de(O) && (P.preventDefault(), h.value = !0, m.value = G, S = b(P), k = A(), w = f.value.slice(), B = w.slice(), n("resizeStart", w.slice()), window.addEventListener("pointermove", R), window.addEventListener("pointerup", N));
    }
    function R(O) {
      if (!h.value || m.value < 0) return;
      const { mins: P, maxs: G } = $(k), j = Pc(w, m.value, b(O) - S, P, G);
      if (B = j, t.lazy) {
        v.value = j, p.value += 1;
        return;
      }
      y(j, "resize");
    }
    function N() {
      h.value && (y(B.length ? B : f.value, "resizeEnd"), h.value = !1, m.value = -1, v.value = null, window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", N));
    }
    function Q(O) {
      const P = x(O), G = u[P];
      if (!(G != null && G.getState(A() || 1).collapsible)) return;
      const j = !G.isCollapsed();
      G.setCollapsed(j), n("collapse", P, j), Te(() => g(!1));
    }
    function Z(O) {
      return O.id || (M += 1, O.id = M), u.push(O), Te(() => g(!1)), () => {
        const P = u.indexOf(O);
        P >= 0 && u.splice(P, 1), Te(() => g(!1));
      };
    }
    function oe(O) {
      const P = x(O);
      if (P < 0) return;
      const G = C.value[P];
      return G == null ? { flex: "1 1 0", minWidth: "0", minHeight: "0" } : {
        flex: `0 0 ${Math.max(0, G)}px`,
        minWidth: "0",
        minHeight: "0"
      };
    }
    function ve(O) {
      const P = x(O);
      return P >= 0 && P < u.length - 1;
    }
    function de(O) {
      const P = x(O);
      return P < 0 || P >= u.length - 1 || u[P].isCollapsed() || u[P + 1].isCollapsed() ? !1 : u[P].getState(A() || 1).resizable !== !1;
    }
    function he(O) {
      var G;
      const P = x(O);
      return !!((G = u[P]) != null && G.getState(A() || 1).collapsible);
    }
    function ue() {
      if (!v.value || m.value < 0) return;
      const O = v.value.slice(0, m.value + 1).reduce((P, G) => P + G, 0);
      return L.value === "horizontal" ? { left: `${O}px` } : { top: `${O}px` };
    }
    Ie(Ql, {
      layout: L,
      stamp: p,
      register: Z,
      paneStyle: oe,
      showBarAfter: ve,
      canResizeAfter: de,
      canCollapse: he,
      beginResize: X,
      toggleCollapse: Q,
      dragging: h
    });
    let q = null;
    Pe(() => {
      g(!1), typeof ResizeObserver < "u" && o.value && (q = new ResizeObserver(() => g(!0)), q.observe(o.value));
    }), Be(() => {
      q == null || q.disconnect(), window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", N);
    }), we(L, () => Te(() => g(!1)));
    const H = c(() => [
      a.b(),
      a.m(L.value),
      a.is("dragging", h.value),
      a.is("lazy", t.lazy && h.value)
    ]);
    return (O, P) => (i(), d("div", {
      ref_key: "rootRef",
      ref: o,
      class: r(H.value)
    }, [
      Y(O.$slots, "default"),
      e.lazy && h.value && v.value ? (i(), d("div", {
        key: 0,
        class: r(l(a).e("preview")),
        style: J(ue())
      }, null, 6)) : V("", !0)
    ], 2));
  }
}), Hc = ["aria-orientation", "aria-disabled"], Fc = ["aria-label"], Nc = /* @__PURE__ */ ee({
  name: "XfSplitterPanel",
  __name: "SplitterPanel",
  props: {
    size: {},
    defaultSize: {},
    min: { default: 0 },
    max: { default: Number.POSITIVE_INFINITY },
    resizable: { type: Boolean, default: !0 },
    collapsible: { type: Boolean, default: !1 }
  },
  emits: ["update:size", "collapse"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("splitter-panel"), o = Le(Ql);
    if (!o) throw new Error("XfSplitterPanel 必须放在 XfSplitter 内使用");
    const u = E(!1), f = E();
    let v;
    function h(k, B, L) {
      const C = Za(k, B);
      return C ?? L;
    }
    const m = {
      id: 0,
      isCollapsed: () => u.value,
      getState: (k) => ({
        min: h(t.min, k, 0),
        max: h(t.max, k, Number.POSITIVE_INFINITY),
        resizable: t.resizable !== !1,
        collapsible: !!t.collapsible,
        preferred: Za(t.size, k),
        defaultSize: Za(t.defaultSize, k)
      }),
      setSize: (k) => {
        f.value = k, k != null && n("update:size", k);
      },
      setCollapsed: (k) => {
        u.value = k, n("collapse", k);
      }
    };
    Pe(() => {
      v = o.register(m);
    }), Be(() => {
      v == null || v();
    });
    const p = c(() => (o.stamp.value, [a.b(), a.is("collapsed", u.value), a.is("last", !o.showBarAfter(m.id))])), M = c(() => (o.stamp.value, o.paneStyle(m.id)));
    function S(k) {
      o.beginResize(m.id, k);
    }
    const w = c(() => {
      const k = o.layout.value === "vertical";
      return u.value ? k ? "chevron-down" : "chevron-right" : k ? "chevron-up" : "chevron-left";
    });
    return (k, B) => (i(), d("div", {
      class: r(p.value),
      style: J(M.value)
    }, [
      T("div", {
        class: r(l(a).e("body"))
      }, [
        Y(k.$slots, "default")
      ], 2),
      l(o).showBarAfter(m.id) ? (i(), d("div", {
        key: 0,
        class: r([
          l(a).e("bar"),
          l(a).is("disabled", !l(o).canResizeAfter(m.id)),
          l(a).is("dragging", l(o).dragging.value)
        ]),
        role: "separator",
        "aria-orientation": l(o).layout.value,
        "aria-disabled": !l(o).canResizeAfter(m.id) || void 0,
        onPointerdown: S
      }, [
        l(o).canCollapse(m.id) ? (i(), d("button", {
          key: 0,
          type: "button",
          class: r(l(a).e("collapse")),
          "aria-label": u.value ? "展开面板" : "收起面板",
          onPointerdown: B[0] || (B[0] = ze(() => {
          }, ["stop"])),
          onClick: B[1] || (B[1] = (L) => l(o).toggleCollapse(m.id))
        }, [
          ce(ne, {
            name: w.value,
            size: 12
          }, null, 8, ["name"])
        ], 42, Fc)) : V("", !0),
        T("span", {
          class: r(l(a).e("grip")),
          "aria-hidden": "true"
        }, null, 2)
      ], 42, Hc)) : V("", !0)
    ], 6));
  }
});
function tl(e) {
  if (e == null) return;
  if (typeof e == "number") return e;
  const s = Number.parseFloat(e);
  return Number.isFinite(s) ? s : void 0;
}
function Oc(e) {
  return typeof document > "u" || !e ? window : typeof e == "function" ? e() ?? window : typeof e == "string" ? document.querySelector(e) ?? window : e;
}
function Wc(e) {
  if (e === window)
    return { top: 0, bottom: window.innerHeight, left: 0, right: window.innerWidth, height: window.innerHeight, width: window.innerWidth };
  const s = e.getBoundingClientRect();
  return {
    top: s.top,
    bottom: s.bottom,
    left: s.left,
    right: s.right,
    height: s.height,
    width: s.width
  };
}
const Jl = /* @__PURE__ */ ee({
  name: "XfAffix",
  __name: "Affix",
  props: {
    offsetTop: {},
    offsetBottom: {},
    target: {},
    zIndex: {},
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["change", "scroll"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("affix"), o = tt(), u = E(null), f = E(null), v = E(null), h = E(!1), m = E(null), p = E({ width: 0, height: 0 }), M = E({ top: 0, left: 0, width: 0 }), S = o.next();
    let w = null;
    const k = c(() => tl(t.offsetTop)), B = c(() => tl(t.offsetBottom));
    function L() {
      const $ = w;
      return !$ || $ === window ? window.scrollY || document.documentElement.scrollTop : $.scrollTop;
    }
    function C() {
      var ue;
      const $ = f.value ?? u.value;
      if (!$ || t.disabled) {
        h.value && (h.value = !1, m.value = null, n("change", !1));
        return;
      }
      const X = w ?? window, R = $.getBoundingClientRect(), N = Wc(X), Q = R.width, Z = ((ue = v.value) == null ? void 0 : ue.offsetHeight) ?? R.height;
      p.value = { width: Q, height: Z };
      let oe = !1, ve = null, de = 0, he = R.left;
      if (B.value != null && k.value == null) {
        const q = N.bottom - B.value;
        R.bottom > q && (oe = !0, ve = "bottom", de = q - Z);
      } else {
        const q = k.value ?? 0, H = N.top + q;
        R.top <= H && (oe = !0, ve = "top", de = H);
      }
      oe && (M.value = { top: de, left: he, width: Q }), oe !== h.value ? (h.value = oe, m.value = ve, n("change", oe)) : m.value = ve, n("scroll", { scrollTop: L(), fixed: h.value });
    }
    function A() {
      C();
    }
    function D() {
      w == null || w.removeEventListener("scroll", A), window.removeEventListener("resize", A), w = null;
    }
    function x() {
      D(), w = Oc(t.target), w.addEventListener("scroll", A, { passive: !0 }), window.addEventListener("resize", A, { passive: !0 }), Te(C);
    }
    Pe(x), we(
      () => [t.target, t.offsetTop, t.offsetBottom, t.disabled],
      () => {
        x();
      }
    ), Be(D);
    const g = c(
      () => h.value ? { width: `${p.value.width}px`, height: `${p.value.height}px` } : void 0
    ), y = c(() => {
      if (h.value)
        return {
          position: "fixed",
          top: `${M.value.top}px`,
          left: `${M.value.left}px`,
          width: `${M.value.width}px`,
          zIndex: t.zIndex ?? S
        };
    }), b = c(() => [a.b(), a.is("fixed", h.value), a.is("top", m.value === "top"), a.is("bottom", m.value === "bottom")]);
    return ($, X) => (i(), d("div", {
      ref_key: "rootRef",
      ref: u,
      class: r(b.value)
    }, [
      T("div", {
        ref_key: "placeholderRef",
        ref: f,
        class: r(l(a).e("placeholder")),
        style: J(g.value)
      }, [
        T("div", {
          ref_key: "contentRef",
          ref: v,
          class: r(l(a).e("content")),
          style: J(y.value)
        }, [
          Y($.$slots, "default", { fixed: h.value })
        ], 6)
      ], 6)
    ], 2));
  }
});
function al(e) {
  if (e != null)
    return typeof e == "number" ? `${e}px` : e;
}
function nl(e, s, t, n) {
  return t <= s || e <= 0 ? 0 : Math.max(n, s / t * e);
}
function va(e, s, t, n, a) {
  const o = Math.max(0, e - s), u = Math.max(0, n - t);
  return !o || !u ? 0 : a / u * o;
}
function pa(e, s, t, n, a) {
  const o = Math.max(0, e - s), u = Math.max(0, n - t);
  return o ? a / o * u : 0;
}
const Kc = /* @__PURE__ */ ee({
  name: "XfScrollbar",
  __name: "Scrollbar",
  props: {
    height: {},
    maxHeight: {},
    native: { type: Boolean, default: !1 },
    always: { type: Boolean, default: !1 },
    wrapClass: {},
    wrapStyle: {},
    viewClass: {},
    viewStyle: {},
    tag: { default: "div" },
    noresize: { type: Boolean, default: !1 },
    minSize: { default: 20 },
    size: { default: "md" },
    theme: { default: "default" }
  },
  emits: ["scroll"],
  setup(e, { expose: s, emit: t }) {
    const n = e, a = t, o = se("scrollbar"), u = E(null), f = E(null), v = E(!1), h = E({
      clientWidth: 0,
      clientHeight: 0,
      scrollWidth: 0,
      scrollHeight: 0,
      scrollLeft: 0,
      scrollTop: 0
    }), m = E(null);
    let p = 0, M = 0, S = null;
    const w = c(() => {
      const R = {}, N = al(n.height), Q = al(n.maxHeight);
      return N && (R.height = N), Q && (R.maxHeight = Q), typeof n.wrapStyle == "string" ? [R, n.wrapStyle] : { ...R, ...n.wrapStyle ?? {} };
    });
    function k() {
      const R = u.value;
      R && (h.value = {
        clientWidth: R.clientWidth,
        clientHeight: R.clientHeight,
        scrollWidth: R.scrollWidth,
        scrollHeight: R.scrollHeight,
        scrollLeft: R.scrollLeft,
        scrollTop: R.scrollTop
      });
    }
    function B() {
      k(), a("scroll", { scrollTop: h.value.scrollTop, scrollLeft: h.value.scrollLeft });
    }
    const L = c(() => {
      const { clientHeight: R, scrollHeight: N, scrollTop: Q } = h.value, Z = R, oe = nl(Z, R, N, n.minSize);
      return {
        visible: N - R > 1,
        thumb: oe,
        offset: va(Z, oe, R, N, Q)
      };
    }), C = c(() => {
      const { clientWidth: R, scrollWidth: N, scrollLeft: Q } = h.value, Z = R, oe = nl(Z, R, N, n.minSize);
      return {
        visible: N - R > 1,
        thumb: oe,
        offset: va(Z, oe, R, N, Q)
      };
    });
    function A(R, N) {
      const Q = u.value;
      !Q || n.native || (N.preventDefault(), m.value = R, p = R === "y" ? N.clientY : N.clientX, M = R === "y" ? Q.scrollTop : Q.scrollLeft, window.addEventListener("pointermove", D), window.addEventListener("pointerup", x));
    }
    function D(R) {
      const N = u.value;
      if (!(!N || !m.value))
        if (m.value === "y") {
          const Q = R.clientY - p;
          N.scrollTop = pa(
            h.value.clientHeight,
            L.value.thumb,
            h.value.clientHeight,
            h.value.scrollHeight,
            va(
              h.value.clientHeight,
              L.value.thumb,
              h.value.clientHeight,
              h.value.scrollHeight,
              M
            ) + Q
          );
        } else {
          const Q = R.clientX - p;
          N.scrollLeft = pa(
            h.value.clientWidth,
            C.value.thumb,
            h.value.clientWidth,
            h.value.scrollWidth,
            va(
              h.value.clientWidth,
              C.value.thumb,
              h.value.clientWidth,
              h.value.scrollWidth,
              M
            ) + Q
          );
        }
    }
    function x() {
      m.value = null, window.removeEventListener("pointermove", D), window.removeEventListener("pointerup", x);
    }
    function g(R, N) {
      const Q = u.value, Z = N.currentTarget;
      if (!Q || !Z || N.target.closest(`.${o.e("thumb")}`)) return;
      const oe = Z.getBoundingClientRect();
      if (R === "y") {
        const ve = N.clientY - oe.top - L.value.thumb / 2;
        Q.scrollTop = pa(
          h.value.clientHeight,
          L.value.thumb,
          h.value.clientHeight,
          h.value.scrollHeight,
          ve
        );
      } else {
        const ve = N.clientX - oe.left - C.value.thumb / 2;
        Q.scrollLeft = pa(
          h.value.clientWidth,
          C.value.thumb,
          h.value.clientWidth,
          h.value.scrollWidth,
          ve
        );
      }
    }
    function y(R) {
      u.value && (u.value.scrollTop = R);
    }
    function b(R) {
      u.value && (u.value.scrollLeft = R);
    }
    function $(R, N) {
      if (u.value) {
        if (typeof R == "number") {
          u.value.scrollTo(R, N ?? 0);
          return;
        }
        u.value.scrollTo(R);
      }
    }
    s({ wrapRef: u, update: k, setScrollTop: y, setScrollLeft: b, scrollTo: $ }), Pe(() => {
      Te(k), !n.noresize && typeof ResizeObserver < "u" && (S = new ResizeObserver(() => k()), u.value && S.observe(u.value), f.value && S.observe(f.value));
    }), Be(() => {
      S == null || S.disconnect(), x();
    }), we(
      () => [n.height, n.maxHeight, n.native],
      () => Te(k)
    );
    const X = c(() => [
      o.b(),
      o.m(n.size),
      o.m(n.theme),
      o.is("native", n.native),
      o.is("always", n.always),
      o.is("hover", v.value || !!m.value),
      o.is("both", C.value.visible && L.value.visible)
    ]);
    return (R, N) => (i(), d("div", {
      class: r(X.value),
      onMouseenter: N[4] || (N[4] = (Q) => v.value = !0),
      onMouseleave: N[5] || (N[5] = (Q) => v.value = !1)
    }, [
      T("div", {
        ref_key: "wrapRef",
        ref: u,
        class: r([l(o).e("wrap"), e.wrapClass, l(o).is("hidden-native", !e.native)]),
        style: J(w.value),
        onScroll: B
      }, [
        (i(), ae(Ke(e.tag), {
          ref_key: "viewRef",
          ref: f,
          class: r([l(o).e("view"), e.viewClass]),
          style: J(e.viewStyle)
        }, {
          default: Ce(() => [
            Y(R.$slots, "default")
          ]),
          _: 3
        }, 8, ["class", "style"]))
      ], 38),
      e.native ? V("", !0) : (i(), d(re, { key: 0 }, [
        Ze(T("div", {
          class: r([l(o).e("bar"), l(o).em("bar", "vertical")]),
          onPointerdown: N[1] || (N[1] = (Q) => g("y", Q))
        }, [
          T("div", {
            class: r([l(o).e("thumb"), l(o).is("dragging", m.value === "y")]),
            style: J({ height: `${L.value.thumb}px`, transform: `translateY(${L.value.offset}px)` }),
            onPointerdown: N[0] || (N[0] = ze((Q) => A("y", Q), ["stop"]))
          }, null, 38)
        ], 34), [
          [ct, L.value.visible]
        ]),
        Ze(T("div", {
          class: r([l(o).e("bar"), l(o).em("bar", "horizontal")]),
          onPointerdown: N[3] || (N[3] = (Q) => g("x", Q))
        }, [
          T("div", {
            class: r([l(o).e("thumb"), l(o).is("dragging", m.value === "x")]),
            style: J({ width: `${C.value.thumb}px`, transform: `translateX(${C.value.offset}px)` }),
            onPointerdown: N[2] || (N[2] = ze((Q) => A("x", Q), ["stop"]))
          }, null, 38)
        ], 34), [
          [ct, C.value.visible]
        ])
      ], 64))
    ], 34));
  }
}), _l = Symbol("xf-sider");
function gt(e, s = "0px") {
  if (e == null || e === "") return s;
  if (typeof e == "number") return `${e}px`;
  const t = String(e).trim();
  return /^-?\d+(\.\d+)?$/.test(t) ? `${t}px` : t;
}
function Yc(e) {
  if (typeof e == "number") return e;
  const s = Number.parseFloat(String(e ?? ""));
  return Number.isFinite(s) ? s : 0;
}
function es(e) {
  const s = [];
  for (const t of e)
    if (t.type !== bl) {
      if (t.type === re && Array.isArray(t.children)) {
        s.push(...es(t.children));
        continue;
      }
      t.type === kl && String(t.children).trim() === "" || s.push(t);
    }
  return s;
}
function ll(e) {
  const s = e.type;
  return typeof s == "string" ? s : s && typeof s == "object" && (s.name || s.__name) || "";
}
const qc = /* @__PURE__ */ ee({
  name: "XfLayout",
  __name: "Layout",
  props: {
    direction: { default: "auto" },
    hasSider: { type: Boolean, default: void 0 },
    fill: { type: Boolean, default: !1 },
    tag: { default: "div" }
  },
  setup(e) {
    const s = e, t = se("layout"), n = Ue(), a = c(() => {
      var m;
      return es(((m = n.default) == null ? void 0 : m.call(n)) ?? []);
    }), o = c(() => a.value.some((m) => ll(m) === "XfSider")), u = c(
      () => a.value.some((m) => {
        const p = ll(m);
        return p === "XfHeader" || p === "XfFooter";
      })
    ), f = c(() => s.hasSider ?? o.value), v = c(() => s.direction === "vertical" ? !0 : s.direction === "horizontal" || s.hasSider ? !1 : !!u.value), h = c(() => [
      t.b(),
      t.is("vertical", v.value),
      t.is("has-sider", f.value && !v.value),
      t.is("fill", s.fill)
    ]);
    return (m, p) => (i(), ae(Ke(e.tag), {
      class: r(h.value)
    }, {
      default: Ce(() => [
        Y(m.$slots, "default")
      ]),
      _: 3
    }, 8, ["class"]));
  }
}), Uc = /* @__PURE__ */ ee({
  name: "XfHeader",
  __name: "Header",
  props: {
    height: { default: 56 },
    padding: { default: 16 },
    sticky: { type: Boolean, default: !1 },
    bordered: { type: Boolean, default: !0 },
    tag: { default: "header" }
  },
  setup(e) {
    const s = e, t = se("header"), n = c(() => [
      t.b(),
      t.is("sticky", s.sticky),
      t.is("bordered", s.bordered)
    ]), a = c(() => ({
      "--xf-layout-header-height": gt(s.height, "56px"),
      "--xf-layout-header-padding": gt(s.padding, "16px")
    }));
    return (o, u) => (i(), ae(Ke(e.tag), {
      class: r(n.value),
      style: J(a.value)
    }, {
      default: Ce(() => [
        Y(o.$slots, "default")
      ]),
      _: 3
    }, 8, ["class", "style"]));
  }
}), jc = /* @__PURE__ */ ee({
  name: "XfFooter",
  __name: "Footer",
  props: {
    height: { default: 56 },
    sticky: { type: Boolean, default: !1 },
    bordered: { type: Boolean, default: !0 },
    tag: { default: "footer" }
  },
  setup(e) {
    const s = e, t = se("footer"), n = c(() => [
      t.b(),
      t.is("sticky", s.sticky),
      t.is("bordered", s.bordered)
    ]), a = c(() => ({
      "--xf-layout-footer-height": gt(s.height, "56px")
    }));
    return (o, u) => (i(), ae(Ke(e.tag), {
      class: r(n.value),
      style: J(a.value)
    }, {
      default: Ce(() => [
        Y(o.$slots, "default")
      ]),
      _: 3
    }, 8, ["class", "style"]));
  }
}), Zc = /* @__PURE__ */ ee({
  name: "XfContent",
  __name: "Content",
  props: {
    padding: { default: 16 },
    overflow: { default: "auto" },
    tag: { default: "main" }
  },
  setup(e) {
    const s = e, t = se("content"), n = c(() => ({
      "--xf-layout-content-padding": gt(s.padding, "16px"),
      overflow: s.overflow
    }));
    return (a, o) => (i(), ae(Ke(e.tag), {
      class: r([l(t).b()]),
      style: J(n.value)
    }, {
      default: Ce(() => [
        Y(a.$slots, "default")
      ]),
      _: 3
    }, 8, ["class", "style"]));
  }
}), Gc = ["aria-expanded", "aria-label", "onKeydown"], Qc = ["aria-expanded", "aria-label"], Jc = /* @__PURE__ */ ee({
  name: "XfSider",
  __name: "Sider",
  props: {
    width: { default: 220 },
    collapsedWidth: { default: 64 },
    collapsed: { type: Boolean, default: void 0 },
    defaultCollapsed: { type: Boolean, default: !1 },
    collapsible: { type: Boolean, default: !1 },
    showTrigger: { type: Boolean, default: !0 },
    breakpoint: {},
    placement: { default: "start" },
    reverseArrow: { type: Boolean, default: !1 },
    theme: { default: "light" },
    overlay: { type: Boolean, default: !1 },
    zeroWidthTriggerStyle: {},
    tag: { default: "aside" }
  },
  emits: ["update:collapsed", "collapse", "breakpoint"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("sider"), o = gn(), u = E(t.defaultCollapsed), f = c(() => t.collapsed ?? u.value), v = c(
      () => f.value ? gt(t.collapsedWidth, "64px") : gt(t.width, "220px")
    );
    Ie(_l, {
      collapsed: f,
      theme: c(() => t.theme),
      placement: c(() => t.placement)
    });
    const h = c(() => f.value && Yc(t.collapsedWidth) === 0), m = c(
      () => t.collapsible && t.showTrigger && !h.value
    ), p = c(
      () => t.collapsible && t.showTrigger && h.value
    ), M = c(() => t.breakpoint ? Xt.indexOf(o.value) < Xt.indexOf(t.breakpoint) : !1);
    we(
      M,
      (C, A) => {
        if (t.breakpoint) {
          if (A === void 0) {
            n("breakpoint", C), C && S(!0, "responsive");
            return;
          }
          C !== A && (n("breakpoint", C), S(C, "responsive"));
        }
      },
      { immediate: !0 }
    );
    function S(C, A) {
      f.value !== C && (u.value = C, n("update:collapsed", C), n("collapse", C, A));
    }
    function w() {
      t.collapsible && S(!f.value, "click");
    }
    const k = c(() => {
      let C = f.value;
      return t.placement === "end" && (C = !C), t.reverseArrow && (C = !C), C ? "chevron-right" : "chevron-left";
    }), B = c(() => [
      a.b(),
      a.is("collapsed", f.value),
      a.is("end", t.placement === "end"),
      a.is("dark", t.theme === "dark"),
      a.is("overlay", t.overlay),
      a.is("zero", h.value)
    ]), L = c(() => ({
      "--xf-sider-width": v.value
    }));
    return (C, A) => (i(), ae(Ke(e.tag), {
      class: r(B.value),
      style: J(L.value)
    }, {
      default: Ce(() => [
        T("div", {
          class: r(l(a).e("body"))
        }, [
          Y(C.$slots, "default", { collapsed: f.value })
        ], 2),
        m.value ? (i(), d("div", {
          key: 0,
          class: r(l(a).e("trigger")),
          role: "button",
          tabindex: "0",
          "aria-expanded": !f.value,
          "aria-label": f.value ? "展开侧栏" : "收起侧栏",
          onClick: w,
          onKeydown: [
            nt(ze(w, ["prevent"]), ["enter"]),
            nt(ze(w, ["prevent"]), ["space"])
          ]
        }, [
          Y(C.$slots, "trigger", { collapsed: f.value }, () => [
            ce(ne, {
              name: k.value,
              size: 16
            }, null, 8, ["name"])
          ])
        ], 42, Gc)) : V("", !0),
        p.value ? (i(), d("button", {
          key: 1,
          type: "button",
          class: r(l(a).e("zero-trigger")),
          style: J(e.zeroWidthTriggerStyle),
          "aria-expanded": !f.value,
          "aria-label": f.value ? "展开侧栏" : "收起侧栏",
          onClick: w
        }, [
          Y(C.$slots, "trigger", { collapsed: f.value }, () => [
            ce(ne, {
              name: k.value,
              size: 16
            }, null, 8, ["name"])
          ])
        ], 14, Qc)) : V("", !0)
      ]),
      _: 3
    }, 8, ["class", "style"]));
  }
}), ts = /* @__PURE__ */ ee({
  name: "XfMenuDivider",
  __name: "MenuDivider",
  setup(e) {
    const s = se("menu");
    return (t, n) => (i(), d("div", {
      class: r(l(s).e("divider")),
      role: "separator"
    }, null, 2));
  }
}), Va = Symbol("xf-menu"), za = Symbol("xf-menu-parent"), Qt = Symbol("xf-menu-level");
function _c(e) {
  var s;
  return !!((s = e.children) != null && s.length) && e.type !== "item" && e.type !== "group";
}
function ed(e) {
  return e.type === "group";
}
function td(e) {
  return e.type === "divider";
}
const as = /* @__PURE__ */ ee({
  name: "XfMenuGroup",
  __name: "MenuGroup",
  props: {
    title: {}
  },
  setup(e) {
    const s = se("menu"), t = Le(Qt, c(() => 0)), n = c(() => ({
      "--xf-menu-level": String(t.value)
    }));
    return (a, o) => (i(), d("div", {
      class: r(l(s).e("group")),
      role: "group"
    }, [
      e.title || a.$slots.title ? (i(), d("div", {
        key: 0,
        class: r(l(s).e("group-title")),
        style: J(n.value)
      }, [
        Y(a.$slots, "title", {}, () => [
          xe(W(e.title), 1)
        ])
      ], 6)) : V("", !0),
      T("div", {
        class: r(l(s).e("group-list"))
      }, [
        Y(a.$slots, "default")
      ], 2)
    ], 2));
  }
}), ns = /* @__PURE__ */ ee({
  name: "XfMenuItem",
  __name: "MenuItem",
  props: {
    index: {},
    icon: {},
    disabled: { type: Boolean, default: !1 },
    danger: { type: Boolean, default: !1 },
    href: {},
    target: {},
    title: {}
  },
  setup(e) {
    const s = e, t = Le(Va);
    if (!t) throw new Error("XfMenuItem 需要放在 XfMenu 内");
    const n = Le(za, null), a = Le(Qt, c(() => 0));
    t.registerParent(s.index, (n == null ? void 0 : n.value) ?? null);
    const o = se("menu"), u = c(() => t.isSelected(s.index)), f = c(() => s.href ? "a" : "button"), v = c(() => [
      o.e("item"),
      o.is("selected", u.value),
      o.is("disabled", s.disabled),
      o.is("danger", s.danger)
    ]), h = c(() => ({
      "--xf-menu-level": String(a.value)
    })), m = c(() => {
      if (t.collapse.value)
        return s.title || void 0;
    });
    function p(M) {
      if (s.disabled) {
        M.preventDefault(), M.stopPropagation();
        return;
      }
      t.select(s.index, M);
    }
    return Be(() => {
    }), (M, S) => (i(), ae(Ke(f.value), {
      class: r(v.value),
      style: J(h.value),
      href: e.href,
      target: e.target,
      type: e.href ? void 0 : "button",
      disabled: e.href ? void 0 : e.disabled,
      title: m.value,
      role: "menuitem",
      "aria-disabled": e.disabled || void 0,
      "aria-current": u.value ? "page" : void 0,
      onClick: p
    }, {
      default: Ce(() => [
        e.icon ? (i(), ae(ne, {
          key: 0,
          class: r(l(o).e("icon")),
          name: e.icon,
          size: 16
        }, null, 8, ["class", "name"])) : V("", !0),
        T("span", {
          class: r(l(o).e("label"))
        }, [
          Y(M.$slots, "default")
        ], 2)
      ]),
      _: 3
    }, 8, ["class", "style", "href", "target", "type", "disabled", "title", "aria-disabled", "aria-current"]));
  }
}), ad = /* @__PURE__ */ ee({
  name: "XfMenuPopup",
  __name: "MenuPopup",
  props: {
    visible: { type: Boolean },
    triggerEl: {},
    placement: {},
    dark: { type: Boolean }
  },
  emits: ["enter", "leave"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("menu"), o = Le(Va, null), { next: u } = tt(), f = E(null), v = E({ top: "0px", left: "0px", zIndex: 0 }), h = c(() => ({
      top: v.value.top,
      left: v.value.left,
      zIndex: v.value.zIndex,
      ...o == null ? void 0 : o.colors.value
    }));
    function m(S) {
      const w = t.triggerEl, k = S ?? f.value;
      if (!w || !k) return;
      const B = w.getBoundingClientRect(), L = 4;
      let C = 0, A = 0;
      t.placement === "bottom" ? (C = B.bottom + L + window.scrollY, A = B.left + window.scrollX) : (C = B.top + window.scrollY, A = B.right + L + window.scrollX), v.value = {
        top: `${Math.max(8, C)}px`,
        left: `${Math.max(8, A)}px`,
        zIndex: v.value.zIndex || u()
      };
    }
    function p(S) {
      m(S);
    }
    we(
      () => t.visible,
      async (S) => {
        S && (await Te(), m());
      }
    );
    function M(S) {
      var k, B;
      if (!t.visible) return;
      const w = S.target;
      (k = t.triggerEl) != null && k.contains(w) || (B = f.value) != null && B.contains(w) || n("leave");
    }
    return we(
      () => t.visible,
      (S) => {
        S ? document.addEventListener("mousedown", M, !0) : document.removeEventListener("mousedown", M, !0);
      }
    ), Be(() => document.removeEventListener("mousedown", M, !0)), (S, w) => (i(), ae(Oe, { to: "body" }, [
      ce(rt, {
        name: "xf-menu-popup",
        onBeforeEnter: p
      }, {
        default: Ce(() => [
          e.visible ? (i(), d("div", {
            key: 0,
            ref_key: "popperRef",
            ref: f,
            class: r([l(a).e("popup"), l(a).is(e.placement), l(a).is("dark", e.dark)]),
            style: J(h.value),
            role: "menu",
            onMouseenter: w[0] || (w[0] = (k) => n("enter")),
            onMouseleave: w[1] || (w[1] = (k) => n("leave"))
          }, [
            Y(S.$slots, "default")
          ], 38)) : V("", !0)
        ]),
        _: 3
      })
    ]));
  }
}), nd = ["disabled", "title", "aria-haspopup", "aria-expanded", "aria-disabled"], ls = /* @__PURE__ */ ee({
  name: "XfSubMenu",
  __name: "SubMenu",
  props: {
    index: {},
    icon: {},
    disabled: { type: Boolean, default: !1 },
    title: {}
  },
  setup(e) {
    const s = e, t = Le(Va);
    if (!t) throw new Error("XfSubMenu 需要放在 XfMenu 内");
    const n = Le(za, null), a = Le(Qt, c(() => 0));
    t.registerParent(s.index, (n == null ? void 0 : n.value) ?? null);
    const o = E(s.index), u = c(() => t.popup.value);
    Ie(za, o), Ie(
      Qt,
      c(() => u.value ? 0 : a.value + 1)
    );
    const f = se("menu"), v = E(null), h = c(() => t.isOpen(s.index)), m = c(() => t.trigger.value === "hover"), p = c(
      () => t.selectedKeys.value.some((X) => X !== s.index && t.pathOf(X).includes(s.index))
    );
    let M;
    const S = c(() => [
      f.e("submenu"),
      f.is("open", h.value),
      f.is("disabled", s.disabled),
      f.is("popup", u.value),
      f.is("selected", p.value)
    ]), w = c(() => [
      f.e("item"),
      f.e("submenu-title"),
      f.is("open", h.value),
      f.is("disabled", s.disabled),
      f.is("selected", p.value)
    ]), k = c(() => ({
      "--xf-menu-level": String(a.value)
    })), B = c(() => u.value ? t.mode.value === "horizontal" && a.value === 0 ? "chevron-down" : "chevron-right" : "chevron-down"), L = c(() => t.mode.value === "horizontal" && a.value === 0 ? "bottom" : "right"), C = c(() => {
      if (t.collapse.value)
        return s.title || void 0;
    });
    function A() {
      window.clearTimeout(M);
    }
    function D() {
      s.disabled || t.setOpen(s.index, !0);
    }
    function x() {
      t.setOpen(s.index, !1);
    }
    function g(X) {
      if (s.disabled) {
        X.preventDefault();
        return;
      }
      u.value && m.value || t.toggleOpen(s.index);
    }
    function y() {
      !u.value || !m.value || s.disabled || (A(), D());
    }
    function b() {
      !u.value || !m.value || (A(), M = window.setTimeout(() => x(), 120));
    }
    async function $() {
      !u.value || !m.value || (A(), await Te(), D());
    }
    return Be(() => A()), (X, R) => (i(), d("div", {
      class: r(S.value),
      onMouseenter: y,
      onMouseleave: b
    }, [
      T("button", {
        ref_key: "triggerRef",
        ref: v,
        class: r(w.value),
        style: J(k.value),
        type: "button",
        disabled: e.disabled,
        title: C.value,
        role: "menuitem",
        "aria-haspopup": u.value ? "menu" : void 0,
        "aria-expanded": h.value,
        "aria-disabled": e.disabled || void 0,
        onClick: g
      }, [
        e.icon ? (i(), ae(ne, {
          key: 0,
          class: r(l(f).e("icon")),
          name: e.icon,
          size: 16
        }, null, 8, ["class", "name"])) : V("", !0),
        T("span", {
          class: r(l(f).e("label"))
        }, [
          Y(X.$slots, "title", {}, () => [
            xe(W(e.title), 1)
          ])
        ], 2),
        ce(ne, {
          class: r(l(f).e("arrow")),
          name: B.value,
          size: 14
        }, null, 8, ["class", "name"])
      ], 14, nd),
      u.value ? (i(), ae(ad, {
        key: 1,
        visible: h.value,
        "trigger-el": v.value,
        placement: L.value,
        dark: l(t).theme.value === "dark",
        onEnter: $,
        onLeave: b
      }, {
        default: Ce(() => [
          Y(X.$slots, "default")
        ]),
        _: 3
      }, 8, ["visible", "trigger-el", "placement", "dark"])) : (i(), d("div", {
        key: 0,
        class: r(l(f).e("submenu-list"))
      }, [
        T("div", {
          class: r(l(f).e("submenu-inner"))
        }, [
          T("div", {
            class: r(l(f).e("submenu-body"))
          }, [
            Y(X.$slots, "default")
          ], 2)
        ], 2)
      ], 2))
    ], 34));
  }
}), ld = /* @__PURE__ */ ee({
  name: "XfMenuNodes",
  __name: "MenuNodes",
  props: {
    items: {}
  },
  setup(e) {
    return (s, t) => {
      const n = aa("xf-menu-nodes");
      return i(!0), d(re, null, ge(e.items, (a) => (i(), d(re, {
        key: a.key || a.label
      }, [
        l(td)(a) ? (i(), ae(ts, { key: 0 })) : l(ed)(a) ? (i(), ae(as, {
          key: 1,
          title: a.label
        }, {
          default: Ce(() => {
            var o;
            return [
              (o = a.children) != null && o.length ? (i(), ae(n, {
                key: 0,
                items: a.children
              }, null, 8, ["items"])) : V("", !0)
            ];
          }),
          _: 2
        }, 1032, ["title"])) : l(_c)(a) ? (i(), ae(ls, {
          key: 2,
          index: a.key,
          icon: a.icon,
          disabled: a.disabled,
          title: a.label
        }, {
          default: Ce(() => [
            ce(n, {
              items: a.children ?? []
            }, null, 8, ["items"])
          ]),
          _: 2
        }, 1032, ["index", "icon", "disabled", "title"])) : (i(), ae(ns, {
          key: 3,
          index: a.key,
          icon: a.icon,
          disabled: a.disabled,
          danger: a.danger,
          href: a.href,
          target: a.target,
          title: a.title || a.label
        }, {
          default: Ce(() => [
            xe(W(a.label), 1)
          ]),
          _: 2
        }, 1032, ["index", "icon", "disabled", "danger", "href", "target", "title"]))
      ], 64))), 128);
    };
  }
}), sd = /* @__PURE__ */ ee({
  name: "XfMenu",
  __name: "Menu",
  props: {
    mode: { default: "inline" },
    theme: { default: void 0 },
    collapse: { type: Boolean, default: void 0 },
    selectedKeys: {},
    defaultSelectedKeys: { default: () => [] },
    openKeys: {},
    defaultOpenKeys: { default: () => [] },
    accordion: { type: Boolean, default: !1 },
    multiple: { type: Boolean, default: !1 },
    selectable: { type: Boolean, default: !0 },
    trigger: {},
    indent: { default: 20 },
    items: {},
    tag: { default: "nav" },
    backgroundColor: {},
    submenuColor: {},
    itemColor: {},
    hoverBackgroundColor: {},
    hoverTextColor: {},
    activeBackgroundColor: {},
    activeTextColor: {}
  },
  emits: ["update:selectedKeys", "update:openKeys", "select", "click", "openChange"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("menu"), o = Le(_l, null), u = E([...t.defaultSelectedKeys]), f = E([...t.defaultOpenKeys]), v = /* @__PURE__ */ new Map(), h = c(() => t.mode), m = c(() => t.collapse ?? (o == null ? void 0 : o.collapsed.value) ?? !1), p = c(() => t.theme ?? (o == null ? void 0 : o.theme.value) ?? "light"), M = c(() => t.selectedKeys ?? u.value), S = c(() => t.openKeys ?? f.value), w = c(() => m.value || h.value !== "inline"), k = c(() => t.trigger ?? (h.value === "inline" && !m.value ? "click" : "hover")), B = E(null), L = c(() => 0);
    function C(Z) {
      u.value = Z, n("update:selectedKeys", Z);
    }
    function A(Z) {
      f.value = Z, n("update:openKeys", Z), n("openChange", Z);
    }
    function D(Z) {
      const oe = [Z];
      let ve = v.get(Z) ?? null;
      for (; ve; )
        oe.unshift(ve), ve = v.get(ve) ?? null;
      return oe;
    }
    function x(Z, oe) {
      let ve = v.get(Z) ?? null;
      for (; ve; ) {
        if (ve === oe) return !0;
        ve = v.get(ve) ?? null;
      }
      return !1;
    }
    function g(Z, oe) {
      const ve = D(Z), de = { index: Z, path: ve, event: oe };
      if (n("click", de), !t.selectable) return;
      let he;
      t.multiple ? he = M.value.includes(Z) ? M.value.filter((ue) => ue !== Z) : [...M.value, Z] : he = [Z], C(he), n("select", de), w.value && A([]);
    }
    function y(Z) {
      b(Z, !S.value.includes(Z));
    }
    function b(Z, oe) {
      if (oe) {
        if (S.value.includes(Z)) return;
        if (t.accordion) {
          A(D(Z));
          return;
        }
        A([...S.value, Z]);
        return;
      }
      A(S.value.filter((ve) => ve !== Z && !x(ve, Z)));
    }
    function $(Z, oe) {
      v.set(Z, oe);
    }
    const X = c(() => {
      const Z = {};
      return t.backgroundColor && (Z["--xf-menu-bg"] = t.backgroundColor), t.submenuColor && (Z["--xf-menu-submenu-bg"] = t.submenuColor), t.itemColor && (Z["--xf-menu-item-color"] = t.itemColor), t.hoverBackgroundColor && (Z["--xf-menu-hover-bg"] = t.hoverBackgroundColor), t.hoverTextColor && (Z["--xf-menu-hover-color"] = t.hoverTextColor), t.activeBackgroundColor && (Z["--xf-menu-active-bg"] = t.activeBackgroundColor), t.activeTextColor && (Z["--xf-menu-active-color"] = t.activeTextColor), Z;
    }), R = {
      mode: h,
      theme: p,
      collapse: m,
      selectedKeys: M,
      openKeys: S,
      accordion: c(() => t.accordion),
      multiple: c(() => t.multiple),
      selectable: c(() => t.selectable),
      trigger: k,
      indent: c(() => t.indent),
      popup: w,
      select: g,
      toggleOpen: y,
      setOpen: b,
      isSelected: (Z) => M.value.includes(Z),
      isOpen: (Z) => S.value.includes(Z),
      registerParent: $,
      pathOf: D,
      colors: X
    };
    Ie(Va, R), Ie(za, B), Ie(Qt, L), we(m, (Z, oe) => {
      Z && oe === !1 && A([]);
    });
    const N = c(() => [
      a.b(),
      a.m(h.value),
      a.is("dark", p.value === "dark"),
      a.is("collapse", m.value)
    ]), Q = c(() => ({
      "--xf-menu-indent": `${t.indent}px`,
      ...X.value
    }));
    return (Z, oe) => (i(), ae(Ke(e.tag), {
      class: r(N.value),
      style: J(Q.value),
      role: "menu"
    }, {
      default: Ce(() => {
        var ve;
        return [
          (ve = e.items) != null && ve.length ? (i(), ae(ld, {
            key: 0,
            items: e.items
          }, null, 8, ["items"])) : V("", !0),
          Y(Z.$slots, "default")
        ];
      }),
      _: 3
    }, 8, ["class", "style"]));
  }
}), od = /* @__PURE__ */ ee({
  name: "XfNavbar",
  __name: "Navbar",
  props: {
    height: { default: 56 },
    bordered: { type: Boolean, default: !0 },
    sticky: { type: Boolean, default: !1 },
    ghost: { type: Boolean, default: !1 },
    theme: { default: "light" },
    tag: { default: "div" }
  },
  setup(e) {
    const s = e, t = se("navbar"), n = c(() => [
      t.b(),
      t.is("bordered", s.bordered),
      t.is("sticky", s.sticky),
      t.is("ghost", s.ghost),
      t.is("dark", s.theme === "dark")
    ]), a = c(() => ({
      "--xf-navbar-height": gt(s.height, "56px")
    }));
    return (o, u) => (i(), ae(Ke(e.tag), {
      class: r(n.value),
      style: J(a.value)
    }, {
      default: Ce(() => [
        o.$slots.brand ? (i(), d("div", {
          key: 0,
          class: r(l(t).e("brand"))
        }, [
          Y(o.$slots, "brand")
        ], 2)) : V("", !0),
        T("div", {
          class: r(l(t).e("body"))
        }, [
          Y(o.$slots, "default")
        ], 2),
        o.$slots.extra ? (i(), d("div", {
          key: 1,
          class: r(l(t).e("extra"))
        }, [
          Y(o.$slots, "extra")
        ], 2)) : V("", !0)
      ]),
      _: 3
    }, 8, ["class", "style"]));
  }
}), ss = Symbol("xf-breadcrumb"), rd = ee({
  name: "XfNodes",
  props: {
    nodes: { type: [Array, Object] }
  },
  setup(e) {
    return () => e.nodes ?? null;
  }
});
function sl(e, s) {
  return e.key ?? e.href ?? (typeof e.to == "string" ? e.to : void 0) ?? `crumb-${s}`;
}
function id(e, s) {
  if (!s || e.length <= s)
    return { head: e, collapsed: [], tail: [] };
  if (s <= 1)
    return { head: [], collapsed: e.slice(0, -1), tail: e.slice(-1) };
  if (s === 2)
    return { head: [], collapsed: e.slice(0, -1), tail: e.slice(-1) };
  const t = s - 2;
  return {
    head: e.slice(0, 1),
    collapsed: e.slice(1, e.length - t),
    tail: e.slice(e.length - t)
  };
}
const ud = /* @__PURE__ */ ee({
  name: "XfBreadcrumbOverlay",
  __name: "BreadcrumbOverlay",
  props: {
    visible: { type: Boolean },
    triggerEl: {}
  },
  emits: ["enter", "leave"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("breadcrumb"), { next: o } = tt(), u = E(null), f = E({ top: "0px", left: "0px", zIndex: 0 });
    function v() {
      const m = t.triggerEl, p = u.value;
      if (!m || !p) return;
      const M = m.getBoundingClientRect(), S = 6;
      f.value = {
        top: `${M.bottom + S + window.scrollY}px`,
        left: `${Math.max(8, M.left + window.scrollX)}px`,
        zIndex: o()
      };
    }
    we(
      () => t.visible,
      async (m) => {
        m && (await Te(), v());
      }
    );
    function h(m) {
      var M, S;
      if (!t.visible) return;
      const p = m.target;
      (M = t.triggerEl) != null && M.contains(p) || (S = u.value) != null && S.contains(p) || n("leave");
    }
    return we(
      () => t.visible,
      (m) => {
        m ? document.addEventListener("mousedown", h, !0) : document.removeEventListener("mousedown", h, !0);
      }
    ), Be(() => document.removeEventListener("mousedown", h, !0)), (m, p) => (i(), ae(Oe, { to: "body" }, [
      e.visible ? (i(), d("div", {
        key: 0,
        ref_key: "popperRef",
        ref: u,
        class: r([l(a).e("overlay")]),
        style: J(f.value),
        role: "menu",
        onMouseenter: p[0] || (p[0] = (M) => n("enter")),
        onMouseleave: p[1] || (p[1] = (M) => n("leave"))
      }, [
        Y(m.$slots, "default")
      ], 38)) : V("", !0)
    ]));
  }
}), cd = ["href", "target", "onClick"], ka = /* @__PURE__ */ ee({
  name: "XfBreadcrumbItem",
  __name: "BreadcrumbItem",
  props: {
    href: {},
    to: {},
    replace: { type: Boolean, default: !1 },
    target: {},
    icon: {},
    disabled: { type: Boolean, default: !1 },
    isLast: { type: Boolean, default: void 0 },
    children: {},
    data: {}
  },
  setup(e) {
    const s = e, t = se("breadcrumb"), n = Le(ss, null), a = $o(), o = E(null), u = E(null), f = E(!1), v = `crumb-${Math.random().toString(36).slice(2, 9)}`;
    let h = 0;
    n && s.isLast === void 0 && (n.register(v), Be(() => n.unregister(v)));
    const m = c(() => s.isLast ?? (n ? n.lastId.value === v : !1)), p = c(() => (n == null ? void 0 : n.size.value) ?? "md"), M = c(() => p.value === "sm" ? 12 : p.value === "lg" ? 16 : 14), S = c(() => s.children ?? []), w = c(() => S.value.length > 0), k = c(() => {
      if (!(s.disabled || m.value))
        return s.href ? s.href : typeof s.to == "string" ? s.to : void 0;
    }), B = c(() => [
      t.e("item"),
      t.is("last", m.value),
      t.is("disabled", s.disabled),
      t.is("open", f.value)
    ]), L = c(() => [t.e("link"), t.is("current", m.value)]);
    function C() {
      return a == null ? void 0 : a.appContext.config.globalProperties.$router;
    }
    function A($, X, R, N) {
      if (s.disabled) {
        $.preventDefault();
        return;
      }
      if (n == null || n.emitClick({ item: s.data, href: X, to: R, event: $ }), m.value) {
        $.preventDefault();
        return;
      }
      const Q = C();
      R && Q && ($.preventDefault(), N ? Q.replace(R) : Q.push(R));
    }
    function D($) {
      A($, s.href, s.to, s.replace);
    }
    function x($, X) {
      if ($.disabled) {
        X.preventDefault();
        return;
      }
      n == null || n.emitClick({ item: $, href: $.href, to: $.to, event: X });
      const R = C();
      $.to && R && (X.preventDefault(), $.replace ? R.replace($.to) : R.push($.to)), f.value = !1;
    }
    function g($) {
      if (!$.disabled)
        return $.href ? $.href : typeof $.to == "string" ? $.to : void 0;
    }
    function y() {
      !w.value || s.disabled || (window.clearTimeout(h), f.value = !0);
    }
    function b() {
      window.clearTimeout(h), h = window.setTimeout(() => {
        f.value = !1;
      }, 120);
    }
    return Pe(() => {
      w.value && (u.value = o.value);
    }), Be(() => window.clearTimeout(h)), ($, X) => (i(), d("li", {
      ref_key: "rootRef",
      ref: o,
      class: r(B.value),
      onMouseenter: y,
      onMouseleave: b
    }, [
      (i(), ae(Ke(k.value ? "a" : "span"), {
        class: r(L.value),
        href: k.value,
        target: k.value ? e.target : void 0,
        rel: e.target === "_blank" ? "noopener noreferrer" : void 0,
        "aria-current": m.value ? "page" : void 0,
        "aria-disabled": e.disabled || void 0,
        "aria-expanded": w.value ? f.value : void 0,
        "aria-haspopup": w.value ? "menu" : void 0,
        onClick: D
      }, {
        default: Ce(() => [
          e.icon ? (i(), ae(ne, {
            key: 0,
            name: e.icon,
            size: M.value
          }, null, 8, ["name", "size"])) : V("", !0),
          T("span", {
            class: r(l(t).e("label"))
          }, [
            Y($.$slots, "default")
          ], 2),
          w.value ? (i(), ae(ne, {
            key: 1,
            name: "chevron-down",
            size: 12,
            class: r(l(t).e("caret"))
          }, null, 8, ["class"])) : V("", !0)
        ]),
        _: 3
      }, 8, ["class", "href", "target", "rel", "aria-current", "aria-disabled", "aria-expanded", "aria-haspopup"])),
      T("span", {
        class: r(l(t).e("separator")),
        "aria-hidden": "true"
      }, [
        Y($.$slots, "separator", {}, () => {
          var R, N, Q;
          return [
            (R = l(n)) != null && R.separatorSlot ? (i(), ae(l(rd), {
              key: 0,
              nodes: l(n).separatorSlot()
            }, null, 8, ["nodes"])) : (N = l(n)) != null && N.separatorIcon.value ? (i(), ae(ne, {
              key: 1,
              name: l(n).separatorIcon.value,
              size: M.value
            }, null, 8, ["name", "size"])) : (i(), d(re, { key: 2 }, [
              xe(W(((Q = l(n)) == null ? void 0 : Q.separator.value) ?? "/"), 1)
            ], 64))
          ];
        })
      ], 2),
      ce(ud, {
        visible: f.value,
        "trigger-el": o.value,
        onEnter: y,
        onLeave: b
      }, {
        default: Ce(() => [
          (i(!0), d(re, null, ge(S.value, (R, N) => (i(), d("a", {
            key: R.key ?? g(R) ?? N,
            class: r([l(t).e("overlay-item"), l(t).is("disabled", R.disabled)]),
            href: g(R),
            target: R.target,
            role: "menuitem",
            onClick: (Q) => x(R, Q)
          }, [
            R.icon ? (i(), ae(ne, {
              key: 0,
              name: R.icon,
              size: 14
            }, null, 8, ["name"])) : V("", !0),
            T("span", null, W(R.label), 1)
          ], 10, cd))), 128))
        ]),
        _: 1
      }, 8, ["visible", "trigger-el"])
    ], 34));
  }
}), dd = /* @__PURE__ */ ee({
  name: "XfBreadcrumb",
  __name: "Breadcrumb",
  props: {
    separator: { default: "/" },
    separatorIcon: {},
    items: {},
    maxCount: {},
    size: {},
    tag: { default: "nav" }
  },
  emits: ["click"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = Ue(), o = se("breadcrumb"), u = Qe(), f = E([]), v = c(() => t.size ?? u.value.size), h = c(() => id(t.items ?? [], t.maxCount)), m = c(() => {
      var B;
      return (((B = t.items) == null ? void 0 : B.length) ?? 0) > 0;
    }), p = c(() => [o.b(), o.m(v.value)]);
    function M(B) {
      f.value.includes(B) || (f.value = [...f.value, B]);
    }
    function S(B) {
      f.value = f.value.filter((L) => L !== B);
    }
    const w = c(() => f.value[f.value.length - 1] ?? "");
    function k(B) {
      n("click", B);
    }
    return Ie(ss, {
      separator: c(() => t.separator),
      separatorIcon: c(() => t.separatorIcon),
      separatorSlot: a.separator,
      size: v,
      lastId: w,
      register: M,
      unregister: S,
      emitClick: k
    }), (B, L) => (i(), ae(Ke(e.tag), {
      class: r(p.value),
      "aria-label": "面包屑"
    }, {
      default: Ce(() => [
        T("ol", {
          class: r(l(o).e("list"))
        }, [
          m.value ? (i(), d(re, { key: 0 }, [
            (i(!0), d(re, null, ge(h.value.head, (C, A) => (i(), ae(ka, {
              key: l(sl)(C, A),
              href: C.href,
              to: C.to,
              replace: C.replace,
              target: C.target,
              icon: C.icon,
              disabled: C.disabled,
              children: C.children,
              data: C,
              "is-last": h.value.collapsed.length === 0 && h.value.tail.length === 0 && A === h.value.head.length - 1
            }, {
              default: Ce(() => [
                xe(W(C.label), 1)
              ]),
              _: 2
            }, 1032, ["href", "to", "replace", "target", "icon", "disabled", "children", "data", "is-last"]))), 128)),
            h.value.collapsed.length ? (i(), ae(ka, {
              key: 0,
              icon: "more",
              children: h.value.collapsed,
              "is-last": !1
            }, null, 8, ["children"])) : V("", !0),
            (i(!0), d(re, null, ge(h.value.tail, (C, A) => (i(), ae(ka, {
              key: l(sl)(C, A + h.value.head.length + 1),
              href: C.href,
              to: C.to,
              replace: C.replace,
              target: C.target,
              icon: C.icon,
              disabled: C.disabled,
              children: C.children,
              data: C,
              "is-last": A === h.value.tail.length - 1
            }, {
              default: Ce(() => [
                xe(W(C.label), 1)
              ]),
              _: 2
            }, 1032, ["href", "to", "replace", "target", "icon", "disabled", "children", "data", "is-last"]))), 128))
          ], 64)) : Y(B.$slots, "default", {}, void 0, void 0, 1)
        ], 2)
      ]),
      _: 3
    }, 8, ["class"]));
  }
}), os = Symbol("xf-tabs");
function ln(e) {
  return `xf-tab-${e}`;
}
function sn(e) {
  return `xf-tabpanel-${e}`;
}
function fd(e, s) {
  const t = e.indexOf(s);
  return t < 0 ? e[0] ?? "" : e[t + 1] ?? e[t - 1] ?? "";
}
function vd(e) {
  return e.filter((s) => !s.disabled).map((s) => s.name);
}
function ol(e, s, t) {
  if (!e.length) return s;
  const a = (Math.max(0, e.indexOf(s)) + t + e.length * 10) % e.length;
  return e[a] ?? s;
}
const pd = ["disabled"], hd = ["aria-orientation"], md = ["id", "aria-selected", "aria-controls", "aria-disabled", "tabindex", "onClick"], gd = ["onClick"], yd = ["disabled"], bd = ["id", "aria-labelledby"], kd = /* @__PURE__ */ ee({
  name: "XfTabs",
  __name: "Tabs",
  props: {
    modelValue: {},
    type: { default: "line" },
    tabPosition: { default: "top" },
    closable: { type: Boolean, default: !1 },
    addable: { type: Boolean, default: !1 },
    editable: { type: Boolean, default: !1 },
    hideAdd: { type: Boolean, default: !1 },
    stretch: { type: Boolean, default: !1 },
    size: {},
    gutter: {},
    centered: { type: Boolean, default: !1 },
    animated: { type: Boolean, default: !0 },
    destroyOnHide: { type: Boolean, default: !1 },
    lazy: { type: Boolean, default: !1 },
    beforeLeave: {},
    items: {}
  },
  emits: ["update:modelValue", "tab-click", "tab-change", "change", "tab-remove", "tab-add", "edit"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("tabs"), o = Qe(), u = Mo([]), f = E(t.modelValue ?? ""), v = E(/* @__PURE__ */ new Set()), h = E(null), m = E(null), p = E(null), M = E(!1), S = E(!1), w = E(!1), k = E({ opacity: "0" }), B = c(() => t.size ?? o.value.size), L = c(() => t.tabPosition === "left" || t.tabPosition === "right"), C = c(() => (t.addable || t.editable) && !t.hideAdd), A = c(() => {
      var P;
      return (P = t.items) != null && P.length ? t.items.map((G) => ({
        name: G.name,
        label: G.label ?? G.name,
        icon: G.icon,
        disabled: !!G.disabled,
        closable: G.closable,
        lazy: G.lazy,
        content: G.content,
        data: G
      })) : u.value.map((G) => ({
        name: y(G.name),
        label: y(G.label),
        icon: y(G.icon),
        disabled: !!y(G.disabled),
        closable: y(G.closable),
        lazy: !!y(G.lazy),
        content: void 0,
        data: void 0
      }));
    }), D = c(() => t.modelValue != null && t.modelValue !== "" ? t.modelValue : f.value), x = c(() => [
      a.b(),
      a.m(t.type),
      a.m(t.tabPosition),
      a.m(B.value),
      a.is("stretch", t.stretch),
      a.is("centered", t.centered),
      a.is("animated", t.animated),
      a.is("overflow", M.value)
    ]), g = c(() => ({
      "--xf-tabs-gutter": gt(t.gutter, t.type === "line" ? "0px" : "4px")
    }));
    function y(P) {
      return P && typeof P == "object" && "value" in P ? P.value : P;
    }
    function b(P) {
      const G = u.value.findIndex((j) => j.id === P.id);
      if (G >= 0) {
        const j = u.value.slice();
        j[G] = P, u.value = j;
        return;
      }
      u.value = [...u.value, P];
    }
    function $(P) {
      u.value = u.value.filter((G) => G.id !== P);
    }
    function X(P) {
      if (v.value.has(P)) return;
      const G = new Set(v.value);
      G.add(P), v.value = G;
    }
    function R(P) {
      return P.closable === !1 ? !1 : P.closable === !0 ? !0 : t.closable || t.editable;
    }
    function N(P) {
      return t.destroyOnHide ? D.value === P.name : t.lazy || P.lazy ? v.value.has(P.name) : !0;
    }
    async function Q(P, G) {
      const j = A.value.find((K) => K.name === P);
      !j || j.disabled || (n("tab-click", P, G), P !== D.value && (t.beforeLeave && await t.beforeLeave(P, D.value) === !1 || (f.value = P, X(P), n("update:modelValue", P), n("tab-change", P), n("change", P))));
    }
    function Z() {
      n("tab-add"), n("edit", void 0, "add");
    }
    function oe(P, G) {
      G == null || G.stopPropagation(), G == null || G.preventDefault();
      const j = A.value.find((Se) => Se.name === P);
      if (!j || j.disabled || (n("tab-remove", P), n("edit", P, "remove"), P !== D.value)) return;
      const K = A.value.filter((Se) => Se.name !== P && !Se.disabled).map((Se) => Se.name), le = fd(
        A.value.filter((Se) => Se.name !== P).map((Se) => Se.name),
        P
      ), $e = K.includes(le) ? le : K[0];
      $e && (f.value = $e, X($e), n("update:modelValue", $e), n("tab-change", $e), n("change", $e));
    }
    function ve(P) {
      const G = vd(A.value);
      if (!G.length) return;
      const j = !L.value;
      let K;
      if (j && P.key === "ArrowRight" || !j && P.key === "ArrowDown")
        K = ol(G, D.value, 1);
      else if (j && P.key === "ArrowLeft" || !j && P.key === "ArrowUp")
        K = ol(G, D.value, -1);
      else if (P.key === "Home")
        K = G[0];
      else if (P.key === "End")
        K = G[G.length - 1];
      else if ((P.key === "Delete" || P.key === "Backspace") && R(A.value.find((le) => le.name === D.value) ?? {})) {
        oe(D.value, P);
        return;
      }
      !K || K === D.value || (P.preventDefault(), Q(K, P));
    }
    function de() {
      const P = m.value;
      if (!P) {
        M.value = !1;
        return;
      }
      L.value ? (M.value = P.scrollHeight > P.clientHeight + 1, S.value = P.scrollTop > 1, w.value = P.scrollTop + P.clientHeight < P.scrollHeight - 1) : (M.value = P.scrollWidth > P.clientWidth + 1, S.value = P.scrollLeft > 1, w.value = P.scrollLeft + P.clientWidth < P.scrollWidth - 1);
    }
    function he() {
      const P = p.value, G = P == null ? void 0 : P.querySelector(".xf-tabs__tab.is-active");
      if (!P || !G) {
        k.value = { opacity: "0" };
        return;
      }
      if (t.type !== "line") {
        k.value = { opacity: "0" };
        return;
      }
      if (L.value) {
        k.value = {
          top: `${G.offsetTop}px`,
          height: `${G.offsetHeight}px`,
          opacity: "1"
        };
        return;
      }
      k.value = {
        left: `${G.offsetLeft}px`,
        width: `${G.offsetWidth}px`,
        opacity: "1"
      };
    }
    function ue(P) {
      const G = m.value;
      G && (L.value ? G.scrollBy({ top: P * G.clientHeight * 0.7, behavior: "smooth" }) : G.scrollBy({ left: P * G.clientWidth * 0.7, behavior: "smooth" }));
    }
    function q() {
      var le;
      const P = m.value, G = (le = p.value) == null ? void 0 : le.querySelector(".xf-tabs__tab.is-active");
      if (!P || !G) return;
      const j = P.getBoundingClientRect(), K = G.getBoundingClientRect();
      if (L.value) {
        K.top < j.top ? P.scrollTop -= j.top - K.top : K.bottom > j.bottom && (P.scrollTop += K.bottom - j.bottom);
        return;
      }
      K.left < j.left ? P.scrollLeft -= j.left - K.left : K.right > j.right && (P.scrollLeft += K.right - j.right);
    }
    async function H() {
      await Te(), de(), he(), q();
    }
    let O;
    return Pe(() => {
      typeof ResizeObserver < "u" && (O = new ResizeObserver(() => {
        de(), he();
      }), m.value && O.observe(m.value), p.value && O.observe(p.value)), H();
    }), Be(() => O == null ? void 0 : O.disconnect()), we(
      () => [D.value, t.type, t.tabPosition, t.stretch, t.centered, t.gutter, A.value.map((P) => P.name).join(",")],
      () => {
        X(D.value), H();
      }
    ), we(
      () => t.modelValue,
      (P) => {
        P && (f.value = P);
      }
    ), we(
      A,
      (P) => {
        var j, K;
        if (!P.length) return;
        if (P.some((le) => le.name === D.value)) {
          X(D.value);
          return;
        }
        const G = ((j = P.find((le) => !le.disabled)) == null ? void 0 : j.name) ?? ((K = P[0]) == null ? void 0 : K.name);
        G && (f.value = G, X(G), n("update:modelValue", G));
      },
      { immediate: !0 }
    ), Ie(os, {
      active: D,
      animated: c(() => t.animated),
      destroyOnHide: c(() => t.destroyOnHide),
      lazy: c(() => t.lazy),
      register: b,
      unregister: $
    }), (P, G) => {
      var j;
      return i(), d("div", {
        ref_key: "rootRef",
        ref: h,
        class: r(x.value),
        style: J(g.value)
      }, [
        T("div", {
          class: r(l(a).e("header"))
        }, [
          P.$slots["extra-left"] ? (i(), d("div", {
            key: 0,
            class: r([l(a).e("extra"), l(a).em("extra", "left")])
          }, [
            Y(P.$slots, "extra-left")
          ], 2)) : V("", !0),
          T("div", {
            class: r(l(a).e("nav-wrap"))
          }, [
            M.value ? (i(), d("button", {
              key: 0,
              type: "button",
              class: r([l(a).e("arrow"), l(a).is("disabled", !S.value)]),
              disabled: !S.value,
              tabindex: "-1",
              "aria-label": "上一批标签",
              onClick: G[0] || (G[0] = (K) => ue(-1))
            }, [
              ce(ne, {
                name: L.value ? "chevron-up" : "chevron-left",
                size: 14
              }, null, 8, ["name"])
            ], 10, pd)) : V("", !0),
            T("div", {
              ref_key: "scrollRef",
              ref: m,
              class: r(l(a).e("scroll")),
              onScroll: de
            }, [
              T("div", {
                ref_key: "navRef",
                ref: p,
                class: r(l(a).e("nav")),
                role: "tablist",
                "aria-orientation": L.value ? "vertical" : "horizontal",
                onKeydown: ve
              }, [
                (i(!0), d(re, null, ge(A.value, (K) => (i(), d("div", {
                  id: l(ln)(K.name),
                  key: K.name,
                  class: r([
                    l(a).e("tab"),
                    l(a).is("active", D.value === K.name),
                    l(a).is("disabled", K.disabled),
                    l(a).is("closable", R(K))
                  ]),
                  role: "tab",
                  "aria-selected": D.value === K.name,
                  "aria-controls": l(sn)(K.name),
                  "aria-disabled": K.disabled || void 0,
                  tabindex: K.disabled ? -1 : D.value === K.name ? 0 : -1,
                  onClick: (le) => Q(K.name, le)
                }, [
                  K.icon ? (i(), ae(ne, {
                    key: 0,
                    name: K.icon,
                    size: B.value === "sm" ? 12 : 14
                  }, null, 8, ["name", "size"])) : V("", !0),
                  T("span", {
                    class: r(l(a).e("label"))
                  }, W(K.label), 3),
                  R(K) ? (i(), d("button", {
                    key: 1,
                    type: "button",
                    class: r(l(a).e("close")),
                    tabindex: "-1",
                    "aria-label": "关闭",
                    onClick: (le) => oe(K.name, le)
                  }, [
                    ce(ne, {
                      name: "close",
                      size: 12
                    })
                  ], 10, gd)) : V("", !0)
                ], 10, md))), 128)),
                T("span", {
                  class: r(l(a).e("ink")),
                  style: J(k.value)
                }, null, 6)
              ], 42, hd)
            ], 34),
            M.value ? (i(), d("button", {
              key: 1,
              type: "button",
              class: r([l(a).e("arrow"), l(a).is("disabled", !w.value)]),
              disabled: !w.value,
              tabindex: "-1",
              "aria-label": "下一批标签",
              onClick: G[1] || (G[1] = (K) => ue(1))
            }, [
              ce(ne, {
                name: L.value ? "chevron-down" : "chevron-right",
                size: 14
              }, null, 8, ["name"])
            ], 10, yd)) : V("", !0),
            C.value ? (i(), d("button", {
              key: 2,
              type: "button",
              class: r(l(a).e("add")),
              "aria-label": "新增标签",
              onClick: Z
            }, [
              Y(P.$slots, "add-icon", {}, () => [
                ce(ne, {
                  name: "plus",
                  size: 14
                })
              ])
            ], 2)) : V("", !0)
          ], 2),
          P.$slots.extra ? (i(), d("div", {
            key: 1,
            class: r(l(a).e("extra"))
          }, [
            Y(P.$slots, "extra")
          ], 2)) : V("", !0)
        ], 2),
        T("div", {
          class: r(l(a).e("body"))
        }, [
          Y(P.$slots, "default"),
          (j = e.items) != null && j.length ? (i(!0), d(re, { key: 0 }, ge(A.value, (K) => (i(), d(re, {
            key: K.name
          }, [
            N(K) ? Ze((i(), d("div", {
              key: 0,
              id: l(sn)(K.name),
              class: r([l(a).e("panel"), l(a).is("active", D.value === K.name), l(a).is("animated", e.animated)]),
              role: "tabpanel",
              "aria-labelledby": l(ln)(K.name)
            }, [
              Y(P.$slots, K.name, {
                item: K.data
              }, () => [
                Y(P.$slots, "panel", {
                  item: K.data
                }, () => [
                  xe(W(K.content), 1)
                ])
              ])
            ], 10, bd)), [
              [ct, D.value === K.name]
            ]) : V("", !0)
          ], 64))), 128)) : V("", !0)
        ], 2)
      ], 6);
    };
  }
}), xd = ["id", "aria-labelledby", "aria-hidden"], wd = /* @__PURE__ */ ee({
  name: "XfTabPane",
  __name: "TabPane",
  props: {
    name: {},
    label: {},
    icon: {},
    disabled: { type: Boolean, default: !1 },
    closable: { type: Boolean },
    lazy: { type: Boolean, default: !1 },
    forceRender: { type: Boolean, default: !1 }
  },
  setup(e) {
    const s = e, t = se("tabs"), n = Le(os, null), a = `pane-${Math.random().toString(36).slice(2, 9)}`, o = E(s.forceRender), u = {
      id: a,
      name: c(() => s.name),
      label: c(() => s.label ?? s.name),
      icon: c(() => s.icon),
      disabled: c(() => s.disabled),
      closable: c(() => s.closable),
      lazy: c(() => s.lazy),
      forceRender: c(() => s.forceRender)
    };
    n == null || n.register(Co(u)), Be(() => n == null ? void 0 : n.unregister(a));
    const f = c(() => (n == null ? void 0 : n.active.value) === s.name);
    we(
      f,
      (h) => {
        h && (o.value = !0);
      },
      { immediate: !0 }
    );
    const v = c(() => !n || s.forceRender ? !0 : n.destroyOnHide.value ? f.value : s.lazy || n.lazy.value ? o.value : !0);
    return (h, m) => {
      var p;
      return v.value ? Ze((i(), d("div", {
        key: 0,
        id: l(sn)(e.name),
        class: r([l(t).e("panel"), l(t).is("active", f.value), l(t).is("animated", (p = l(n)) == null ? void 0 : p.animated.value)]),
        role: "tabpanel",
        "aria-labelledby": l(ln)(e.name),
        "aria-hidden": !f.value
      }, [
        Y(h.$slots, "default")
      ], 10, xd)), [
        [ct, f.value]
      ]) : V("", !0);
    };
  }
}), rs = Symbol("xf-steps");
function $d(e, s, t, n) {
  return t || (e < s ? "finish" : e === s ? n : "wait");
}
const Md = ["aria-current"], Cd = { key: 3 }, is = /* @__PURE__ */ ee({
  name: "XfStep",
  __name: "Step",
  props: {
    title: {},
    description: {},
    icon: {},
    status: {},
    disabled: { type: Boolean, default: !1 }
  },
  setup(e) {
    const s = e, t = Le(rs);
    if (!t) throw new Error("XfStep 必须放在 XfSteps 内使用");
    const n = se("step"), a = t.register(), o = c(() => $d(a, t.current.value, s.status, t.status.value)), u = c(() => !1), f = c(() => [
      n.b(),
      n.m(o.value),
      n.is("clickable", t.clickable.value && !s.disabled),
      n.is("disabled", s.disabled)
    ]);
    function v() {
      s.disabled || !t.clickable.value || t.select(a);
    }
    return (h, m) => (i(), d("div", {
      class: r(f.value),
      role: "listitem",
      "aria-current": o.value === "process" ? "step" : void 0,
      onClick: v
    }, [
      T("div", {
        class: r(l(n).e("head"))
      }, [
        T("span", {
          class: r(l(n).e("icon"))
        }, [
          Y(h.$slots, "icon", {}, () => [
            o.value === "finish" ? (i(), ae(ne, {
              key: 0,
              name: "check",
              size: 14
            })) : o.value === "error" ? (i(), ae(ne, {
              key: 1,
              name: "close",
              size: 14
            })) : e.icon ? (i(), ae(ne, {
              key: 2,
              name: e.icon,
              size: 14
            }, null, 8, ["name"])) : (i(), d("span", Cd, W(l(a) + 1), 1))
          ])
        ], 2),
        u.value ? V("", !0) : (i(), d("span", {
          key: 0,
          class: r(l(n).e("line"))
        }, null, 2))
      ], 2),
      T("div", {
        class: r(l(n).e("main"))
      }, [
        T("div", {
          class: r(l(n).e("title"))
        }, [
          Y(h.$slots, "title", {}, () => [
            xe(W(e.title), 1)
          ])
        ], 2),
        (e.description || h.$slots.description) && !l(t).simple.value ? (i(), d("div", {
          key: 0,
          class: r(l(n).e("desc"))
        }, [
          Y(h.$slots, "description", {}, () => [
            xe(W(e.description), 1)
          ])
        ], 2)) : V("", !0)
      ], 2)
    ], 10, Md));
  }
}), zd = /* @__PURE__ */ ee({
  name: "XfSteps",
  __name: "Steps",
  props: {
    modelValue: {},
    current: {},
    direction: { default: "horizontal" },
    status: { default: "process" },
    size: {},
    simple: { type: Boolean, default: !1 },
    alignCenter: { type: Boolean, default: !1 },
    items: { default: () => [] }
  },
  emits: ["update:modelValue", "update:current", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("steps"), o = Qe();
    let u = 0;
    const f = E(0), v = c(() => t.modelValue ?? t.current ?? 0), h = c(() => t.size ?? o.value.size);
    function m() {
      const S = u;
      return u += 1, f.value = u, S;
    }
    function p(S) {
      n("update:modelValue", S), n("update:current", S), n("change", S);
    }
    Ie(rs, {
      current: v,
      status: c(() => t.status),
      direction: c(() => t.direction),
      simple: c(() => t.simple),
      clickable: c(() => t.modelValue != null || t.current != null),
      register: m,
      select: p
    });
    const M = c(() => [
      a.b(),
      a.m(t.direction),
      a.m(h.value),
      a.is("simple", t.simple),
      a.is("center", t.alignCenter)
    ]);
    return (S, w) => (i(), d("div", {
      class: r(M.value),
      role: "list"
    }, [
      e.items.length ? (i(!0), d(re, { key: 0 }, ge(e.items, (k, B) => (i(), ae(is, {
        key: B,
        title: k.title,
        description: k.description,
        icon: k.icon,
        status: k.status,
        disabled: k.disabled
      }, null, 8, ["title", "description", "icon", "status", "disabled"]))), 128)) : Y(S.$slots, "default", {}, void 0, void 0, 1)
    ], 2));
  }
});
function Sd(e, s, t, n = 6) {
  const a = window.scrollX, o = window.scrollY;
  let u = e.bottom + n, f = e.left;
  return t.startsWith("top") && (u = e.top - s.height - n), t.endsWith("end") ? f = e.right - s.width : !t.endsWith("start") && !t.includes("-") && (f = e.left + e.width / 2 - s.width / 2), {
    top: `${Math.max(8, u + o)}px`,
    left: `${Math.max(8, f + a)}px`
  };
}
const Td = ["aria-disabled"], us = /* @__PURE__ */ ee({
  name: "XfDropdownItem",
  __name: "DropdownItem",
  props: {
    command: {},
    disabled: { type: Boolean, default: !1 },
    divided: { type: Boolean, default: !1 },
    danger: { type: Boolean, default: !1 },
    icon: {}
  },
  setup(e) {
    const s = e, t = se("dropdown-item"), n = Le("xf-dropdown-select", () => {
    }), a = c(() => [
      t.b(),
      t.is("disabled", s.disabled),
      t.is("danger", s.danger),
      t.is("divided", s.divided)
    ]);
    function o() {
      s.disabled || s.command != null && n(s.command);
    }
    return (u, f) => (i(), d("li", {
      class: r(a.value),
      role: "menuitem",
      "aria-disabled": e.disabled || void 0,
      onClick: o
    }, [
      e.icon ? (i(), ae(ne, {
        key: 0,
        name: e.icon,
        size: 14
      }, null, 8, ["name"])) : V("", !0),
      T("span", {
        class: r(l(t).e("label"))
      }, [
        Y(u.$slots, "default")
      ], 2)
    ], 10, Td));
  }
}), cs = /* @__PURE__ */ ee({
  name: "XfDropdownMenu",
  __name: "DropdownMenu",
  props: {
    items: { default: () => [] }
  },
  setup(e) {
    const s = se("dropdown-menu");
    function t(a) {
      return a.type === "divider" || a.divided;
    }
    function n(a) {
      return a.type === "group";
    }
    return (a, o) => {
      const u = aa("xf-dropdown-menu");
      return i(), d("ul", {
        class: r(l(s).b()),
        role: "none"
      }, [
        e.items.length ? (i(!0), d(re, { key: 0 }, ge(e.items, (f, v) => {
          var h;
          return i(), d(re, {
            key: f.key ?? v
          }, [
            t(f) ? (i(), d("li", {
              key: 0,
              class: r(l(s).e("divider")),
              role: "separator"
            }, null, 2)) : n(f) ? (i(), d("li", {
              key: 1,
              class: r(l(s).e("group")),
              role: "none"
            }, [
              T("div", {
                class: r(l(s).e("group-title"))
              }, W(f.label), 3),
              (h = f.children) != null && h.length ? (i(), ae(u, {
                key: 0,
                items: f.children
              }, null, 8, ["items"])) : V("", !0)
            ], 2)) : (i(), ae(us, {
              key: 2,
              command: f.key,
              icon: f.icon,
              disabled: f.disabled,
              danger: f.danger,
              divided: f.divided
            }, {
              default: Ce(() => [
                xe(W(f.label), 1)
              ]),
              _: 2
            }, 1032, ["command", "icon", "disabled", "danger", "divided"]))
          ], 64);
        }), 128)) : Y(a.$slots, "default", {}, void 0, void 0, 1)
      ], 2);
    };
  }
}), Bd = /* @__PURE__ */ ee({
  name: "XfDropdown",
  __name: "Dropdown",
  props: {
    trigger: { default: "hover" },
    placement: { default: "bottom-start" },
    disabled: { type: Boolean },
    hideOnClick: { type: Boolean, default: !0 },
    items: {}
  },
  emits: ["command", "visibleChange"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("dropdown"), { next: o } = tt(), u = E(!1), f = E(null), v = E(null), h = E({ top: "0px", left: "0px", zIndex: 0 });
    let m = 0;
    function p() {
      const x = f.value, g = v.value;
      if (!x || !g) return;
      const y = Sd(x.getBoundingClientRect(), g.getBoundingClientRect(), t.placement);
      h.value = { ...y, zIndex: o() };
    }
    async function M() {
      t.disabled || u.value || (u.value = !0, n("visibleChange", !0), await Te(), p());
    }
    function S() {
      u.value && (u.value = !1, n("visibleChange", !1));
    }
    function w(x) {
      n("command", x), t.hideOnClick && S();
    }
    function k() {
      t.trigger === "hover" && (window.clearTimeout(m), M());
    }
    function B() {
      t.trigger === "hover" && (window.clearTimeout(m), m = window.setTimeout(S, 120));
    }
    function L() {
      t.trigger === "click" && (u.value ? S() : M());
    }
    function C(x) {
      t.trigger !== "contextmenu" || t.disabled || (x.preventDefault(), M());
    }
    function A(x) {
      var y, b;
      if (!u.value) return;
      const g = x.target;
      g instanceof Node && ((y = f.value) != null && y.contains(g) || (b = v.value) != null && b.contains(g) || S());
    }
    we(u, (x) => {
      x ? document.addEventListener("pointerdown", A, !0) : document.removeEventListener("pointerdown", A, !0);
    }), Be(() => {
      window.clearTimeout(m), document.removeEventListener("pointerdown", A, !0);
    }), Ie("xf-dropdown-select", w);
    const D = c(() => [a.b(), a.is("disabled", t.disabled), a.is("open", u.value)]);
    return (x, g) => (i(), d("span", {
      ref_key: "triggerRef",
      ref: f,
      class: r(D.value),
      onMouseenter: k,
      onMouseleave: B,
      onClick: L,
      onContextmenu: C
    }, [
      Y(x.$slots, "default"),
      (i(), ae(Oe, { to: "body" }, [
        ce(rt, {
          name: l(a).e("fade")
        }, {
          default: Ce(() => [
            u.value ? (i(), d("div", {
              key: 0,
              ref_key: "menuRef",
              ref: v,
              class: r([l(a).e("popper"), l(a).m(e.placement)]),
              role: "menu",
              style: J(h.value),
              onMouseenter: k,
              onMouseleave: B
            }, [
              Y(x.$slots, "dropdown", {}, () => [
                ce(cs, { items: e.items }, null, 8, ["items"])
              ])
            ], 38)) : V("", !0)
          ]),
          _: 3
        }, 8, ["name"])
      ]))
    ], 34));
  }
});
function Vd(e) {
  return typeof document > "u" || !e ? window : typeof e == "string" ? document.querySelector(e) ?? window : e;
}
function rl(e) {
  if (e.startsWith("#")) return e.slice(1);
  try {
    return new URL(e, "http://local.invalid").hash.replace(/^#/, "");
  } catch {
    return e.replace(/^#/, "");
  }
}
function Ad(e, s, t) {
  if (typeof document > "u" || !e) return;
  const n = document.getElementById(e);
  if (!n) return;
  if (s === window) {
    const u = window.scrollY + n.getBoundingClientRect().top - t;
    window.scrollTo({ top: Math.max(0, u), behavior: "smooth" });
    return;
  }
  const a = s, o = n.getBoundingClientRect().top - a.getBoundingClientRect().top + a.scrollTop - t;
  a.scrollTo({ top: Math.max(0, o), behavior: "smooth" });
}
function ds(e) {
  var t;
  const s = [];
  for (const n of e ?? [])
    s.push(n), (t = n.children) != null && t.length && s.push(...ds(n.children));
  return s;
}
const Ld = ["href"], fs = /* @__PURE__ */ ee({
  name: "XfAnchorLink",
  __name: "AnchorLink",
  props: {
    href: {},
    title: {},
    items: {}
  },
  setup(e) {
    const s = e, t = se("anchor-link"), n = Le("xf-anchor-current"), a = Le("xf-anchor-select", () => {
    }), o = c(() => (n == null ? void 0 : n.value) === s.href);
    function u(f) {
      f.preventDefault(), a(s.href, f);
    }
    return (f, v) => {
      var m;
      const h = aa("xf-anchor-link");
      return i(), d("div", {
        class: r([l(t).b(), l(t).is("active", o.value)])
      }, [
        T("a", {
          class: r(l(t).e("title")),
          href: e.href,
          onClick: u
        }, W(e.title ?? e.href), 11, Ld),
        (m = e.items) != null && m.length ? (i(), d("div", {
          key: 0,
          class: r(l(t).e("children"))
        }, [
          (i(!0), d(re, null, ge(e.items, (p) => (i(), ae(h, {
            key: p.href,
            href: p.href,
            title: p.title,
            items: p.children
          }, null, 8, ["href", "title", "items"]))), 128))
        ], 2)) : V("", !0)
      ], 2);
    };
  }
}), Rd = /* @__PURE__ */ ee({
  name: "XfAnchor",
  __name: "Anchor",
  props: {
    offset: { default: 0 },
    bounds: { default: 8 },
    target: {},
    affix: { type: Boolean, default: !1 },
    direction: { default: "vertical" },
    items: { default: () => [] }
  },
  emits: ["change", "click"],
  setup(e, { emit: s }) {
    var L;
    const t = e, n = s, a = se("anchor"), o = E(((L = t.items[0]) == null ? void 0 : L.href) ?? ""), u = E(null), f = E({ top: "8px", height: "16px", left: "8px", width: "16px", opacity: "0" });
    let v = typeof window > "u" ? void 0 : window;
    function h() {
      return ds(t.items);
    }
    function m() {
      const C = u.value, A = C == null ? void 0 : C.querySelector(".is-active");
      if (!C || !A) {
        f.value = { ...f.value, opacity: "0" };
        return;
      }
      if (t.direction === "horizontal") {
        f.value = {
          top: `${A.offsetHeight - 2}px`,
          left: `${A.offsetLeft}px`,
          width: `${A.offsetWidth}px`,
          height: "2px",
          opacity: "1"
        };
        return;
      }
      f.value = {
        top: `${A.offsetTop + 6}px`,
        left: "0px",
        width: "2px",
        height: `${Math.max(12, A.offsetHeight - 12)}px`,
        opacity: "1"
      };
    }
    function p(C, A = !1) {
      o.value !== C && (o.value = C, A || n("change", C), Te(m));
    }
    function M() {
      const C = h();
      if (!C.length) return;
      let A = C[0].href;
      for (const D of C) {
        const x = document.getElementById(rl(D.href));
        if (!x) continue;
        (v === window ? x.getBoundingClientRect().top : x.getBoundingClientRect().top - v.getBoundingClientRect().top) - t.offset <= t.bounds && (A = D.href);
      }
      p(A, !0);
    }
    function S(C, A) {
      A && n("click", C, A), p(C), Ad(rl(C), v, t.offset);
    }
    function w() {
      v == null || v.removeEventListener("scroll", M), v = Vd(t.target), v.addEventListener("scroll", M, { passive: !0 }), M(), Te(m);
    }
    Pe(w), we(
      () => [t.target, t.offset, t.items],
      () => w(),
      { deep: !0 }
    ), Be(() => v == null ? void 0 : v.removeEventListener("scroll", M)), Ie("xf-anchor-current", o), Ie("xf-anchor-select", S);
    const k = c(() => [a.b(), a.m(t.direction)]);
    function B(C) {
      return C;
    }
    return (C, A) => (i(), ae(Ke(e.affix ? Jl : "div"), zo(So(e.affix ? { offsetTop: e.offset, target: e.target } : {})), {
      default: Ce(() => [
        T("div", {
          ref_key: "rootRef",
          ref: u,
          class: r(k.value)
        }, [
          T("span", {
            class: r(l(a).e("ink")),
            style: J(f.value),
            "aria-hidden": "true"
          }, null, 6),
          e.items.length ? (i(!0), d(re, { key: 0 }, ge(e.items, (D) => (i(), ae(fs, {
            key: D.href,
            href: D.href,
            title: D.title,
            items: D.children
          }, null, 8, ["href", "title", "items"]))), 128)) : Y(C.$slots, "default", {}, void 0, void 0, 1)
        ], 2)
      ]),
      _: 3
    }, 16));
  }
});
function Dd() {
  if (typeof document > "u") return;
  const e = Number(document.body.dataset.xfLock ?? 0) + 1;
  document.body.dataset.xfLock = String(e), e === 1 && (document.body.dataset.xfOverflow = document.body.style.overflow, document.body.style.overflow = "hidden");
}
function Id() {
  if (typeof document > "u") return;
  const e = Math.max(0, Number(document.body.dataset.xfLock ?? 0) - 1);
  if (e === 0) {
    document.body.style.overflow = document.body.dataset.xfOverflow ?? "", delete document.body.dataset.xfLock, delete document.body.dataset.xfOverflow;
    return;
  }
  document.body.dataset.xfLock = String(e);
}
function Ed(e, s) {
  const t = { zIndex: e };
  return s && (t["--xf-overlay-mask"] = s), t;
}
const Pd = /* @__PURE__ */ ee({
  name: "XfOverlay",
  __name: "Overlay",
  props: {
    modelValue: { type: Boolean, default: !1 },
    mask: { type: Boolean, default: !0 },
    maskClosable: { type: Boolean, default: !0 },
    lockScroll: { type: Boolean, default: !0 },
    zIndex: {},
    maskColor: {},
    align: { default: "center" },
    teleportTo: { default: "body" }
  },
  emits: ["update:modelValue", "click"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("overlay"), { next: o } = tt(), u = c(() => t.zIndex ?? o());
    we(
      () => !!(t.modelValue && t.lockScroll),
      (m, p) => {
        m ? Dd() : p && Id();
      },
      { immediate: !0 }
    );
    function f(m) {
      n("click", m), t.maskClosable && n("update:modelValue", !1);
    }
    const v = c(() => [
      a.b(),
      a.is("top", t.align === "top"),
      a.is("maskless", t.mask === !1)
    ]), h = c(() => Ed(u.value, t.maskColor));
    return (m, p) => (i(), ae(Oe, { to: e.teleportTo }, [
      ce(rt, {
        name: l(a).b()
      }, {
        default: Ce(() => [
          e.modelValue ? (i(), d("div", {
            key: 0,
            class: r(v.value),
            style: J(h.value)
          }, [
            e.mask ? (i(), d("div", {
              key: 0,
              class: r(l(a).e("mask")),
              onClick: f
            }, null, 2)) : V("", !0),
            T("div", {
              class: r(l(a).e("content"))
            }, [
              Y(m.$slots, "default")
            ], 2)
          ], 6)) : V("", !0)
        ]),
        _: 3
      }, 8, ["name"])
    ], 8, ["to"]));
  }
}), Xd = ["datetime"], on = /* @__PURE__ */ ee({
  name: "XfTimelineItem",
  __name: "TimelineItem",
  props: {
    time: {},
    title: {},
    type: { default: "primary" },
    color: {},
    icon: {},
    hollow: { type: Boolean, default: !1 },
    placement: {},
    pending: { type: Boolean, default: !1 }
  },
  setup(e) {
    const s = e, t = se("timeline"), n = Ue(), a = c(() => s.color ? { "--xf-timeline-node": s.color } : void 0), o = c(() => !!(s.icon || n.dot));
    return (u, f) => (i(), d("li", {
      class: r([
        l(t).e("item"),
        l(t).em("item", e.type),
        l(t).is("hollow", e.hollow),
        l(t).is("pending", e.pending),
        l(t).is("top", e.placement === "top")
      ]),
      style: J(a.value)
    }, [
      T("div", {
        class: r(l(t).e("rail"))
      }, [
        T("div", {
          class: r([l(t).e("node"), o.value ? l(t).em("node", "icon") : ""])
        }, [
          Y(u.$slots, "dot", {}, () => [
            e.icon ? (i(), ae(ne, {
              key: 0,
              name: e.icon,
              size: 14
            }, null, 8, ["name"])) : V("", !0)
          ])
        ], 2),
        T("div", {
          class: r(l(t).e("line"))
        }, null, 2)
      ], 2),
      T("div", {
        class: r(l(t).e("body"))
      }, [
        e.time || u.$slots.time ? (i(), d("time", {
          key: 0,
          class: r(l(t).e("time")),
          datetime: e.time
        }, [
          Y(u.$slots, "time", {}, () => [
            xe(W(e.time), 1)
          ])
        ], 10, Xd)) : V("", !0),
        e.title || u.$slots.title ? (i(), d("div", {
          key: 1,
          class: r(l(t).e("title"))
        }, [
          Y(u.$slots, "title", {}, () => [
            xe(W(e.title), 1)
          ])
        ], 2)) : V("", !0),
        u.$slots.default ? (i(), d("div", {
          key: 2,
          class: r(l(t).e("content"))
        }, [
          Y(u.$slots, "default")
        ], 2)) : V("", !0)
      ], 2)
    ], 6));
  }
}), Hd = /* @__PURE__ */ ee({
  name: "XfTimeline",
  __name: "Timeline",
  props: {
    mode: { default: "left" },
    direction: { default: "vertical" },
    reverse: { type: Boolean, default: !1 },
    pending: { type: [Boolean, String], default: !1 },
    size: {},
    items: {}
  },
  setup(e) {
    const s = e, t = se("timeline"), n = Qe(), a = Ue(), o = c(() => s.size ?? n.value.size), u = c(() => {
      const h = s.items ? [...s.items] : [];
      return s.reverse ? h.reverse() : h;
    }), f = c(() => typeof s.pending == "string" ? s.pending : ""), v = c(
      () => s.pending === !0 || f.value !== "" || !!a.pending
    );
    return (h, m) => (i(), d("ol", {
      class: r([l(t).b(), l(t).m(e.mode), l(t).m(e.direction), l(t).m(o.value)])
    }, [
      e.items ? (i(!0), d(re, { key: 0 }, ge(u.value, (p, M) => (i(), ae(on, {
        key: p.key ?? M,
        time: p.time,
        title: p.title,
        type: p.type,
        color: p.color,
        icon: p.icon,
        hollow: p.hollow,
        placement: p.placement
      }, {
        default: Ce(() => [
          p.content ? (i(), d(re, { key: 0 }, [
            xe(W(p.content), 1)
          ], 64)) : V("", !0)
        ]),
        _: 2
      }, 1032, ["time", "title", "type", "color", "icon", "hollow", "placement"]))), 128)) : Y(h.$slots, "default", {}, void 0, void 0, 1),
      v.value ? (i(), ae(on, {
        key: 2,
        pending: "",
        hollow: ""
      }, {
        default: Ce(() => [
          Y(h.$slots, "pending", {}, () => [
            xe(W(f.value || "进行中"), 1)
          ])
        ]),
        _: 3
      })) : V("", !0)
    ], 2));
  }
});
function vs(e) {
  if (!(e == null || e === ""))
    return typeof e == "number" ? `${e}px` : e;
}
const il = {
  sm: "400px",
  md: "520px",
  lg: "720px",
  xl: "920px"
};
function Fd(e = "md", s) {
  return vs(s) ?? il[e] ?? il.md;
}
let Gt = 0, ps = "", hs = "";
function ms() {
  if (!(typeof document > "u")) {
    if (Gt === 0) {
      const e = window.innerWidth - document.documentElement.clientWidth;
      ps = document.body.style.overflow, hs = document.body.style.paddingRight, document.body.style.overflow = "hidden", e > 0 && (document.body.style.paddingRight = `${e}px`);
    }
    Gt += 1;
  }
}
function gs() {
  typeof document > "u" || (Gt = Math.max(0, Gt - 1), Gt === 0 && (document.body.style.overflow = ps, document.body.style.paddingRight = hs));
}
const Jt = [];
let ul = 0;
function ys() {
  return ul += 1, ul;
}
function bs(e) {
  Jt.push(e);
}
function ks(e) {
  const s = Jt.lastIndexOf(e);
  s >= 0 && Jt.splice(s, 1);
}
function xs(e) {
  return Jt[Jt.length - 1] === e;
}
const Nd = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
function ws(e, s) {
  const t = Array.from(e.querySelectorAll(Nd)).filter(
    (u) => u.tabIndex !== -1 && u.offsetParent !== null
  );
  if (!t.length) {
    s.preventDefault(), e.focus();
    return;
  }
  const n = t[0], a = t[t.length - 1], o = document.activeElement;
  s.shiftKey && (o === n || o === e) ? (s.preventDefault(), a.focus()) : !s.shiftKey && o === a && (s.preventDefault(), n.focus());
}
const Od = { key: 0 }, Wd = ["aria-labelledby"], $s = /* @__PURE__ */ ee({
  name: "XfModal",
  __name: "Modal",
  props: {
    modelValue: { type: Boolean },
    title: {},
    subtitle: {},
    icon: {},
    width: {},
    size: { default: "md" },
    align: { default: "center" },
    top: {},
    fullscreen: { type: Boolean, default: !1 },
    mask: { type: Boolean, default: !0 },
    maskClosable: { type: Boolean, default: !0 },
    maskColor: {},
    closable: { type: Boolean, default: !0 },
    closeIcon: {},
    keyboard: { type: Boolean, default: !0 },
    lockScroll: { type: Boolean, default: !0 },
    destroyOnClose: { type: Boolean, default: !1 },
    draggable: { type: Boolean, default: !1 },
    zIndex: {},
    appendTo: {},
    footer: { type: Boolean, default: void 0 },
    actions: {},
    okText: {},
    cancelText: {},
    okType: { default: "primary" },
    okLoading: { type: Boolean },
    okDisabled: { type: Boolean },
    cancelDisabled: { type: Boolean },
    showOk: { type: Boolean, default: void 0 },
    showCancel: { type: Boolean, default: void 0 },
    closeOnOk: { type: Boolean, default: !0 },
    footerAlign: { default: "end" },
    header: { type: Boolean, default: void 0 },
    bordered: { type: Boolean, default: !0 },
    loading: { type: Boolean, default: !1 },
    bodyStyle: {},
    panelClass: {},
    beforeClose: {}
  },
  emits: ["update:modelValue", "open", "opened", "close", "closed", "ok", "cancel", "action"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = Ue(), o = se("modal"), { next: u } = tt(), { t: f } = Tt(), v = xl(), h = ys(), m = E(null), p = E(!1), M = E(0), S = E({ x: 0, y: 0 }), w = E(!1);
    let k = null, B = !1, L = !1, C = !1, A = !1;
    const D = c(() => !!t.modelValue), x = `${v}-title`, g = `${v}-body`, y = c(() => {
      var $e;
      if (t.footer === !1) return [];
      if (($e = t.actions) != null && $e.length)
        return t.actions.map((Se) => ({
          ...Se,
          loading: Se.loading || Se.key === "ok" && t.okLoading,
          disabled: Se.disabled || Se.key === "ok" && t.okDisabled || Se.key === "cancel" && t.cancelDisabled
        }));
      if (!(t.footer === !0 || t.showOk === !0 || t.showCancel === !0 || !!t.okText || !!t.cancelText)) return [];
      const le = [];
      return t.showCancel !== !1 && le.push({
        key: "cancel",
        label: t.cancelText ?? f("modal.cancel"),
        disabled: t.cancelDisabled
      }), t.showOk !== !1 && le.push({
        key: "ok",
        label: t.okText ?? f("modal.ok"),
        type: t.okType,
        loading: t.okLoading,
        disabled: t.okDisabled
      }), le;
    }), b = c(
      () => t.footer !== !1 && (!!a.footer || y.value.length > 0)
    ), $ = c(() => !!(t.title || a.title || a.header)), X = c(() => {
      if (t.header === !1) return !1;
      const K = $.value || !!(t.subtitle || t.icon || a.extra);
      return t.header === !0 ? !0 : K;
    }), R = c(() => t.closable && !X.value), N = c(() => t.appendTo ?? "body"), Q = c(() => {
      const K = {
        zIndex: String(t.zIndex ?? M.value)
      };
      return t.maskColor && (K["--xf-modal-mask"] = t.maskColor), K;
    }), Z = c(() => t.fullscreen || t.align !== "top" ? void 0 : { paddingTop: vs(t.top) ?? "12vh", alignItems: "flex-start" }), oe = c(() => {
      const K = {
        "--xf-modal-x": `${S.value.x}px`,
        "--xf-modal-y": `${S.value.y}px`
      };
      return t.fullscreen || (K.width = Fd(t.size, t.width)), K;
    });
    function ve(K) {
      return K.close != null ? K.close : K.key === "cancel" ? !0 : K.key === "ok" ? t.closeOnOk : !1;
    }
    async function de(K) {
      if (!(!D.value || w.value)) {
        w.value = !0;
        try {
          if (t.beforeClose && await t.beforeClose(K) === !1)
            return;
          n("update:modelValue", !1), n("close", K);
        } finally {
          w.value = !1;
        }
      }
    }
    function he() {
      !t.mask || !t.maskClosable || de("mask");
    }
    function ue(K) {
      K.disabled || K.loading || (n("action", K), K.key === "ok" && n("ok"), K.key === "cancel" && n("cancel"), ve(K) && de(K.key));
    }
    function q(K) {
      if (!(!D.value || !xs(h))) {
        if (K.key === "Escape" && t.keyboard) {
          K.preventDefault(), K.stopPropagation(), de("esc");
          return;
        }
        K.key === "Tab" && m.value && ws(m.value, K);
      }
    }
    function H(K) {
      K ? (L || (bs(h), L = !0), t.lockScroll && !B && (ms(), B = !0), window.addEventListener("keydown", q, !0)) : (window.removeEventListener("keydown", q, !0), L && (ks(h), L = !1), B && (gs(), B = !1));
    }
    function O() {
      var le, $e;
      ($e = ((le = m.value) == null ? void 0 : le.querySelector("[data-xf-autofocus]")) ?? m.value) == null || $e.focus();
    }
    function P() {
      C || (C = !0, O(), n("opened"));
    }
    function G() {
      if (A) return;
      A = !0, S.value = { x: 0, y: 0 }, t.destroyOnClose && (p.value = !1);
      const K = k;
      k = null, K && typeof K.focus == "function" && document.contains(K) && K.focus(), n("closed");
    }
    function j(K) {
      if (!t.draggable || t.fullscreen || K.button !== 0) return;
      const le = { ...S.value }, $e = K.clientX, Se = K.clientY, Fe = (Re) => {
        S.value = { x: le.x + Re.clientX - $e, y: le.y + Re.clientY - Se };
      }, Ne = () => {
        window.removeEventListener("pointermove", Fe), window.removeEventListener("pointerup", Ne);
      };
      window.addEventListener("pointermove", Fe), window.addEventListener("pointerup", Ne);
    }
    return we(
      D,
      async (K) => {
        if (K) {
          typeof document < "u" && document.activeElement instanceof HTMLElement && (k = document.activeElement), C = !1, A = !1, S.value = { x: 0, y: 0 }, p.value = !0, M.value = t.zIndex ?? u(), H(!0), n("open"), await Te(), O();
          return;
        }
        H(!1);
      },
      { immediate: !0 }
    ), Be(() => {
      H(!1);
    }), (K, le) => (i(), ae(Oe, { to: N.value }, [
      p.value ? (i(), d("div", Od, [
        ce(rt, {
          appear: "",
          name: l(o).b(),
          onAfterEnter: P,
          onAfterLeave: G
        }, {
          default: Ce(() => [
            Ze(T("div", {
              class: r([
                l(o).b(),
                l(o).m(e.size),
                l(o).is("fullscreen", e.fullscreen),
                l(o).is("top", e.align === "top" && !e.fullscreen),
                l(o).is("bordered", e.bordered),
                l(o).is("maskless", e.mask === !1)
              ]),
              style: J(Q.value)
            }, [
              e.mask ? (i(), d("div", {
                key: 0,
                class: r(l(o).e("mask"))
              }, null, 2)) : V("", !0),
              T("div", {
                class: r(l(o).e("wrap")),
                style: J(Z.value),
                onClick: ze(he, ["self"])
              }, [
                T("div", {
                  ref_key: "panelRef",
                  ref: m,
                  class: r([l(o).e("panel"), e.panelClass]),
                  style: J(oe.value),
                  role: "dialog",
                  "aria-modal": "true",
                  "aria-labelledby": $.value ? x : void 0,
                  "aria-describedby": g,
                  tabindex: "-1",
                  onClick: le[4] || (le[4] = ze(() => {
                  }, ["stop"]))
                }, [
                  X.value ? (i(), d("header", {
                    key: 0,
                    class: r([l(o).e("header"), l(o).is("draggable", e.draggable && !e.fullscreen)]),
                    onPointerdown: j
                  }, [
                    T("div", {
                      class: r(l(o).e("heading"))
                    }, [
                      e.icon ? (i(), ae(ne, {
                        key: 0,
                        class: r(l(o).e("icon")),
                        name: e.icon,
                        size: 18
                      }, null, 8, ["class", "name"])) : V("", !0),
                      T("div", {
                        class: r(l(o).e("titles"))
                      }, [
                        T("div", {
                          id: x,
                          class: r(l(o).e("title"))
                        }, [
                          Y(K.$slots, "header", {}, () => [
                            Y(K.$slots, "title", {}, () => [
                              xe(W(e.title), 1)
                            ])
                          ])
                        ], 2),
                        e.subtitle || K.$slots.subtitle ? (i(), d("div", {
                          key: 0,
                          class: r(l(o).e("subtitle"))
                        }, [
                          Y(K.$slots, "subtitle", {}, () => [
                            xe(W(e.subtitle), 1)
                          ])
                        ], 2)) : V("", !0)
                      ], 2)
                    ], 2),
                    T("div", {
                      class: r(l(o).e("header-side"))
                    }, [
                      K.$slots.extra ? (i(), d("div", {
                        key: 0,
                        class: r(l(o).e("extra")),
                        onPointerdown: le[0] || (le[0] = ze(() => {
                        }, ["stop"]))
                      }, [
                        Y(K.$slots, "extra")
                      ], 34)) : V("", !0),
                      e.closable ? (i(), d("button", {
                        key: 1,
                        type: "button",
                        class: r(l(o).e("close")),
                        "aria-label": "关闭",
                        onClick: le[1] || (le[1] = ($e) => de("close")),
                        onPointerdown: le[2] || (le[2] = ze(() => {
                        }, ["stop"]))
                      }, [
                        Y(K.$slots, "close-icon", {}, () => [
                          ce(ne, {
                            name: e.closeIcon ?? "close",
                            size: 14
                          }, null, 8, ["name"])
                        ])
                      ], 34)) : V("", !0)
                    ], 2)
                  ], 34)) : V("", !0),
                  R.value ? (i(), d("button", {
                    key: 1,
                    type: "button",
                    class: r([l(o).e("close"), l(o).em("close", "float")]),
                    "aria-label": "关闭",
                    onClick: le[3] || (le[3] = ($e) => de("close"))
                  }, [
                    ce(ne, {
                      name: e.closeIcon ?? "close",
                      size: 14
                    }, null, 8, ["name"])
                  ], 2)) : V("", !0),
                  T("div", {
                    id: g,
                    class: r(l(o).e("body")),
                    style: J(e.bodyStyle)
                  }, [
                    e.loading ? (i(), d("div", {
                      key: 0,
                      class: r(l(o).e("loading"))
                    }, [
                      ce(ne, {
                        name: "loading",
                        size: 22,
                        spin: ""
                      })
                    ], 2)) : V("", !0),
                    Y(K.$slots, "default")
                  ], 6),
                  b.value ? (i(), d("footer", {
                    key: 2,
                    class: r([l(o).e("footer"), l(o).is(e.footerAlign)])
                  }, [
                    Y(K.$slots, "footer", {
                      actions: y.value,
                      close: de
                    }, () => [
                      (i(!0), d(re, null, ge(y.value, ($e) => (i(), ae(St, {
                        key: $e.key,
                        type: $e.type ?? "default",
                        plain: $e.plain === !0,
                        text: $e.text === !0,
                        dashed: $e.dashed === !0,
                        round: $e.round === !0,
                        disabled: $e.disabled === !0,
                        loading: $e.loading === !0,
                        icon: $e.icon,
                        "data-xf-autofocus": $e.autofocus ? "" : void 0,
                        onClick: (Se) => ue($e)
                      }, {
                        default: Ce(() => [
                          xe(W($e.label), 1)
                        ]),
                        _: 2
                      }, 1032, ["type", "plain", "text", "dashed", "round", "disabled", "loading", "icon", "data-xf-autofocus", "onClick"]))), 128))
                    ])
                  ], 2)) : V("", !0)
                ], 14, Wd)
              ], 6)
            ], 6), [
              [ct, D.value]
            ])
          ]),
          _: 3
        }, 8, ["name"])
      ])) : V("", !0)
    ], 8, ["to"]));
  }
});
function Kd(e) {
  if (!(e == null || e === ""))
    return typeof e == "number" ? `${e}px` : e;
}
const Yd = { key: 0 }, qd = ["aria-labelledby"], Ud = /* @__PURE__ */ ee({
  name: "XfDrawer",
  __name: "Drawer",
  props: {
    modelValue: { type: Boolean },
    title: { default: void 0 },
    placement: { default: "right" },
    size: { default: void 0 },
    mask: { type: Boolean, default: !0 },
    maskClosable: { type: Boolean, default: !0 },
    closable: { type: Boolean, default: !0 },
    keyboard: { type: Boolean, default: !0 },
    lockScroll: { type: Boolean, default: !0 },
    destroyOnClose: { type: Boolean, default: !1 },
    zIndex: { default: void 0 },
    appendTo: { default: void 0 },
    header: { type: Boolean, default: void 0 },
    bodyStyle: { default: void 0 },
    beforeClose: { type: Function, default: void 0 }
  },
  emits: ["update:modelValue", "open", "opened", "close", "closed"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = Ue(), o = se("drawer"), { next: u } = tt(), f = xl(), v = ys(), h = E(null), m = E(!1), p = E(0), M = E(!1);
    let S = null, w = !1, k = !1, B = !1, L = !1;
    const C = c(() => !!t.modelValue), A = `${f}-title`, D = `${f}-body`, x = c(() => t.appendTo ?? "body"), g = c(() => {
      const de = {
        zIndex: String(t.zIndex ?? p.value)
      }, he = Kd(t.size);
      return he && (de["--xf-drawer-size"] = he), de;
    }), y = c(() => !!(t.title || a.title || a.header)), b = c(() => t.header !== !1 && (y.value || t.closable));
    async function $(de) {
      if (!(!C.value || M.value)) {
        M.value = !0;
        try {
          if (t.beforeClose && await t.beforeClose(de) === !1)
            return;
          n("update:modelValue", !1), n("close", de);
        } finally {
          M.value = !1;
        }
      }
    }
    function X() {
      $("close");
    }
    function R() {
      !t.mask || !t.maskClosable || $("mask");
    }
    function N(de) {
      if (!(!C.value || !xs(v))) {
        if (de.key === "Escape" && t.keyboard) {
          de.preventDefault(), de.stopPropagation(), $("esc");
          return;
        }
        de.key === "Tab" && h.value && ws(h.value, de);
      }
    }
    function Q(de) {
      de ? (k || (bs(v), k = !0), t.lockScroll && !w && (ms(), w = !0), window.addEventListener("keydown", N, !0)) : (window.removeEventListener("keydown", N, !0), k && (ks(v), k = !1), w && (gs(), w = !1));
    }
    function Z() {
      var he, ue;
      (ue = ((he = h.value) == null ? void 0 : he.querySelector("[data-xf-autofocus]")) ?? h.value) == null || ue.focus();
    }
    function oe() {
      B || (B = !0, Z(), n("opened"));
    }
    function ve() {
      if (L) return;
      L = !0, t.destroyOnClose && (m.value = !1);
      const de = S;
      S = null, de && typeof de.focus == "function" && document.contains(de) && de.focus(), n("closed");
    }
    return we(
      C,
      async (de) => {
        if (de) {
          typeof document < "u" && document.activeElement instanceof HTMLElement && (S = document.activeElement), B = !1, L = !1, m.value = !0, p.value = t.zIndex ?? u(), Q(!0), n("open"), await Te(), Z();
          return;
        }
        Q(!1);
      },
      { immediate: !0 }
    ), Be(() => {
      Q(!1);
    }), (de, he) => (i(), ae(Oe, { to: x.value }, [
      m.value ? (i(), d("div", Yd, [
        ce(rt, {
          appear: "",
          name: l(o).b(),
          onAfterEnter: oe,
          onAfterLeave: ve
        }, {
          default: Ce(() => [
            Ze(T("div", {
              class: r([l(o).b(), l(o).m(e.placement), l(o).is("maskless", e.mask === !1)]),
              style: J(g.value)
            }, [
              e.mask ? (i(), d("div", {
                key: 0,
                class: r(l(o).e("mask")),
                onClick: R
              }, null, 2)) : V("", !0),
              T("div", {
                ref_key: "panelRef",
                ref: h,
                class: r(l(o).e("panel")),
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": y.value ? A : void 0,
                "aria-describedby": D,
                tabindex: "-1"
              }, [
                b.value ? (i(), d("header", {
                  key: 0,
                  class: r([l(o).e("header"), l(o).is("bordered", !0)])
                }, [
                  T("div", {
                    id: A,
                    class: r(l(o).e("title"))
                  }, [
                    Y(de.$slots, "header", {}, () => [
                      Y(de.$slots, "title", {}, () => [
                        xe(W(e.title), 1)
                      ])
                    ])
                  ], 2),
                  e.closable ? (i(), d("button", {
                    key: 0,
                    type: "button",
                    class: r(l(o).e("close")),
                    "aria-label": "关闭",
                    onClick: he[0] || (he[0] = (ue) => $("close"))
                  }, [
                    ce(ne, {
                      name: "close",
                      size: 14
                    })
                  ], 2)) : V("", !0)
                ], 2)) : V("", !0),
                T("div", {
                  id: D,
                  class: r(l(o).e("body")),
                  style: J(e.bodyStyle)
                }, [
                  Y(de.$slots, "default")
                ], 6),
                l(a).footer ? (i(), d("footer", {
                  key: 1,
                  class: r(l(o).e("footer"))
                }, [
                  Y(de.$slots, "footer", { close: X })
                ], 2)) : V("", !0)
              ], 10, qd)
            ], 6), [
              [ct, C.value]
            ])
          ]),
          _: 3
        }, 8, ["name"])
      ])) : V("", !0)
    ], 8, ["to"]));
  }
}), jd = /* @__PURE__ */ ee({
  name: "XfAlert",
  __name: "Alert",
  props: {
    type: { default: "info" },
    title: {},
    closable: { type: Boolean, default: !1 },
    banner: { type: Boolean }
  },
  emits: ["close"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("alert"), o = E(null), u = E(!0), f = c(() => t.type === "success" ? "success" : t.type === "warning" ? "warning" : t.type === "danger" ? "error" : "info");
    function v(h) {
      u.value = !1, n("close", h);
    }
    return (h, m) => u.value ? (i(), d("div", {
      key: 0,
      ref_key: "rootRef",
      ref: o,
      class: r([l(a).b(), l(a).m(e.type), l(a).is("banner", e.banner)]),
      role: "alert"
    }, [
      ce(ne, {
        class: r(l(a).e("icon")),
        name: f.value,
        size: 18
      }, null, 8, ["class", "name"]),
      T("div", {
        class: r(l(a).e("body"))
      }, [
        e.title || h.$slots.title ? (i(), d("div", {
          key: 0,
          class: r(l(a).e("title"))
        }, [
          Y(h.$slots, "title", {}, () => [
            xe(W(e.title), 1)
          ])
        ], 2)) : V("", !0),
        h.$slots.default ? (i(), d("div", {
          key: 1,
          class: r(l(a).e("content"))
        }, [
          Y(h.$slots, "default")
        ], 2)) : V("", !0)
      ], 2),
      e.closable ? (i(), d("button", {
        key: 0,
        type: "button",
        class: r(l(a).e("close")),
        "aria-label": "关闭",
        onClick: v
      }, [
        ce(ne, {
          name: "close",
          size: 14
        })
      ], 2)) : V("", !0)
    ], 2)) : V("", !0);
  }
}), Zd = (e) => Math.min(100, Math.max(0, e)), Gd = 8, Qd = 6, Jd = 120, _d = ["aria-valuenow"], ef = ["r", "stroke-width"], tf = ["r"], af = /* @__PURE__ */ ee({
  name: "XfProgress",
  __name: "Progress",
  props: {
    percentage: {},
    type: { default: "line" },
    strokeWidth: { default: void 0 },
    width: { default: void 0 },
    color: { default: void 0 },
    status: { default: void 0 },
    showText: { type: Boolean, default: !0 },
    format: { type: Function, default: void 0 },
    indeterminate: { type: Boolean, default: !1 }
  },
  setup(e) {
    const s = e, t = se("progress"), n = c(() => Zd(s.percentage ?? 0)), a = c(() => s.status ?? (n.value >= 100 ? "success" : void 0)), o = c(() => s.strokeWidth ?? (s.type === "circle" ? Qd : Gd)), u = c(() => s.width ?? Jd), f = c(() => s.format ? s.format(n.value) : `${n.value}%`), v = c(() => {
      const k = { width: `${n.value}%` };
      return s.color && (k.background = s.color), k;
    }), h = c(() => o.value / u.value * 100), m = c(() => (100 - h.value) / 2), p = c(() => 2 * Math.PI * m.value), M = c(() => p.value * (1 - n.value / 100)), S = c(() => ({
      width: `${u.value}px`,
      height: `${u.value}px`,
      color: s.color || void 0
    })), w = c(() => ({
      strokeDasharray: `${p.value}`,
      strokeDashoffset: `${M.value}`,
      strokeWidth: `${h.value}`
    }));
    return (k, B) => (i(), d("div", {
      class: r([
        l(t).b(),
        l(t).m(e.type),
        l(t).is("indeterminate", e.indeterminate && e.type === "line"),
        a.value ? l(t).m(a.value) : void 0
      ]),
      role: "progressbar",
      "aria-valuenow": n.value,
      "aria-valuemin": "0",
      "aria-valuemax": "100"
    }, [
      e.type === "line" ? (i(), d("div", {
        key: 0,
        class: r(l(t).e("rail")),
        style: J({ height: `${o.value}px` })
      }, [
        T("div", {
          class: r(l(t).e("fill")),
          style: J(v.value)
        }, null, 6)
      ], 6)) : (i(), d("div", {
        key: 1,
        class: r(l(t).e("ring")),
        style: J(S.value)
      }, [
        (i(), d("svg", {
          viewBox: "0 0 100 100",
          class: r(l(t).e("svg"))
        }, [
          T("circle", {
            class: r(l(t).e("track")),
            cx: "50",
            cy: "50",
            r: m.value,
            fill: "none",
            "stroke-width": h.value
          }, null, 10, ef),
          T("circle", {
            class: r(l(t).e("stroke")),
            cx: "50",
            cy: "50",
            r: m.value,
            fill: "none",
            "stroke-linecap": "round",
            style: J(w.value),
            transform: "rotate(-90 50 50)"
          }, null, 14, tf)
        ], 2)),
        e.showText ? (i(), d("span", {
          key: 0,
          class: r(l(t).e("text"))
        }, W(f.value), 3)) : V("", !0)
      ], 6)),
      e.type === "line" && e.showText && !e.indeterminate ? (i(), d("span", {
        key: 2,
        class: r(l(t).e("label"))
      }, W(f.value), 3)) : V("", !0)
    ], 10, _d));
  }
}), cl = {
  success: { icon: "success", title: "操作成功" },
  warning: { icon: "warning", title: "需要注意" },
  danger: { icon: "error", title: "操作失败" },
  info: { icon: "info", title: "暂无结果" }
}, nf = /* @__PURE__ */ ee({
  name: "XfResult",
  __name: "Result",
  props: {
    status: { default: "info" },
    title: { default: void 0 },
    description: { default: void 0 },
    icon: { default: void 0 }
  },
  setup(e) {
    const s = e, t = se("result"), n = c(() => cl[s.status] ?? cl.info), a = c(() => s.icon ?? n.value.icon), o = c(() => s.title ?? n.value.title);
    return (u, f) => (i(), d("div", {
      class: r([l(t).b(), l(t).m(e.status)]),
      role: "status"
    }, [
      T("div", {
        class: r(l(t).e("icon"))
      }, [
        Y(u.$slots, "icon", {}, () => [
          ce(ne, {
            name: a.value,
            size: 32
          }, null, 8, ["name"])
        ])
      ], 2),
      T("div", {
        class: r(l(t).e("title"))
      }, [
        Y(u.$slots, "title", {}, () => [
          xe(W(o.value), 1)
        ])
      ], 2),
      e.description || u.$slots.description ? (i(), d("div", {
        key: 0,
        class: r(l(t).e("description"))
      }, [
        Y(u.$slots, "description", {}, () => [
          xe(W(e.description), 1)
        ])
      ], 2)) : V("", !0),
      u.$slots.default ? (i(), d("div", {
        key: 1,
        class: r(l(t).e("extra"))
      }, [
        Y(u.$slots, "default")
      ], 2)) : V("", !0)
    ], 2));
  }
}), lf = {
  sm: 16,
  md: 22,
  lg: 30
}, sf = /* @__PURE__ */ ee({
  name: "XfSpin",
  __name: "Spin",
  props: {
    loading: { type: Boolean, default: !0 },
    fullscreen: { type: Boolean, default: !1 },
    text: { default: void 0 },
    size: { default: void 0 }
  },
  setup(e) {
    const s = e, t = se("spin"), n = Ue(), a = Qe(), o = c(() => s.size ?? a.value.size ?? "md"), u = c(() => lf[o.value]), f = c(() => !!n.default);
    return (v, h) => f.value || e.loading ? (i(), d("div", {
      key: 0,
      class: r([l(t).b(), l(t).is("fullscreen", e.fullscreen), l(t).m(o.value)])
    }, [
      f.value && !e.fullscreen ? (i(), d("div", {
        key: 0,
        class: r([l(t).e("content"), l(t).is("masked", e.loading)])
      }, [
        Y(v.$slots, "default")
      ], 2)) : V("", !0),
      e.loading ? (i(), d("div", {
        key: 1,
        class: r([l(t).e("mask"), l(t).is("standalone", !f.value && !e.fullscreen)])
      }, [
        T("div", {
          class: r(l(t).e("spinner")),
          role: "status",
          "aria-live": "polite"
        }, [
          ce(ne, {
            name: "loading",
            spin: "",
            size: u.value
          }, null, 8, ["size"]),
          e.text ? (i(), d("span", {
            key: 0,
            class: r(l(t).e("text"))
          }, W(e.text), 3)) : V("", !0)
        ], 2)
      ], 2)) : V("", !0)
    ], 2)) : V("", !0);
  }
});
function Ga(e) {
  return e ? typeof e == "string" ? document.querySelector(e) : e : null;
}
function of(e, s, t, n) {
  let o = 0, u = 0;
  return s === "top" ? (o = e.top - n - 12, u = e.left + e.width / 2 - t / 2) : s === "left" ? (o = e.top + e.height / 2 - n / 2, u = e.left - t - 12) : s === "right" ? (o = e.top + e.height / 2 - n / 2, u = e.left + e.width + 12) : (o = e.top + e.height + 12, u = e.left + e.width / 2 - t / 2), o = Math.max(12, Math.min(o, window.innerHeight - n - 12)), u = Math.max(12, Math.min(u, window.innerWidth - t - 12)), { top: o, left: u };
}
const rf = /* @__PURE__ */ ee({
  name: "XfTour",
  __name: "Tour",
  props: {
    modelValue: { type: Boolean, default: !1 },
    steps: {},
    current: { default: void 0 },
    mask: { type: Boolean, default: !0 },
    nextText: { default: void 0 },
    prevText: { default: void 0 },
    finishText: { default: void 0 },
    maskClosable: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "update:current", "change", "finish", "close"],
  setup(e, { expose: s, emit: t }) {
    const n = e, a = t, o = se("tour"), { t: u } = Tt(), f = c(() => n.nextText ?? u("tour.next")), v = c(() => n.prevText ?? u("tour.prev")), h = c(() => n.finishText ?? u("tour.finish")), m = E(null), p = E(null), M = E({ top: 0, left: 0 }), S = E(!1);
    let w = 0;
    const k = E(n.current ?? 0);
    we(
      () => n.current,
      (oe) => {
        oe != null && oe !== k.value && (k.value = oe);
      }
    );
    const B = c(() => n.steps[k.value] ?? {}), L = c(() => n.steps.length), C = c(() => k.value === 0), A = c(() => k.value === L.value - 1), D = c(() => !!B.value.target && !!p.value);
    function x() {
      const oe = Ga(B.value.target);
      if (!oe) return null;
      const ve = oe.getBoundingClientRect();
      return ve.width === 0 && ve.height === 0 ? null : { top: ve.top, left: ve.left, width: ve.width, height: ve.height };
    }
    async function g() {
      if (!n.modelValue) return;
      const oe = x();
      p.value = oe, await Te();
      const ve = m.value;
      if (oe && ve) {
        const de = ve.getBoundingClientRect(), { top: he, left: ue } = of(oe, B.value.placement ?? "bottom", de.width, de.height);
        M.value = { top: he, left: ue };
      } else
        M.value = { top: 0, left: 0 };
      S.value = !0;
    }
    function y() {
      w || (w = requestAnimationFrame(() => {
        w = 0, g();
      }));
    }
    async function b(oe) {
      var he;
      const ve = Math.max(0, Math.min(L.value - 1, oe));
      if (ve === k.value) return;
      k.value = ve, a("update:current", ve), a("change", ve), S.value = !1;
      const de = Ga(B.value.target);
      (he = de == null ? void 0 : de.scrollIntoView) == null || he.call(de, { block: "center", behavior: "smooth" }), await g();
    }
    function $() {
      if (A.value) {
        R();
        return;
      }
      b(k.value + 1);
    }
    function X() {
      b(k.value - 1);
    }
    function R() {
      a("finish"), a("update:modelValue", !1), a("close");
    }
    function N() {
      a("update:modelValue", !1), a("close");
    }
    function Q() {
      n.maskClosable && N();
    }
    function Z() {
      y();
    }
    return we(
      () => n.modelValue,
      async (oe) => {
        var ve;
        if (oe) {
          n.current === void 0 && k.value !== 0 && (k.value = 0), S.value = !1;
          const de = Ga(B.value.target);
          (ve = de == null ? void 0 : de.scrollIntoView) == null || ve.call(de, { block: "center", behavior: "smooth" }), await g(), window.addEventListener("resize", Z), window.addEventListener("scroll", Z, !0);
        } else
          window.removeEventListener("resize", Z), window.removeEventListener("scroll", Z, !0);
      },
      { immediate: !0 }
    ), Be(() => {
      w && cancelAnimationFrame(w), window.removeEventListener("resize", Z), window.removeEventListener("scroll", Z, !0);
    }), s({ goTo: b, next: $, prev: X }), (oe, ve) => (i(), ae(Oe, { to: "body" }, [
      e.modelValue ? (i(), d("div", {
        key: 0,
        class: r(l(o).b())
      }, [
        e.mask ? (i(), d("div", {
          key: 0,
          class: r(l(o).e("mask")),
          onClick: Q
        }, null, 2)) : V("", !0),
        p.value ? (i(), d("div", {
          key: 1,
          class: r(l(o).e("hole")),
          style: J({
            top: `${p.value.top}px`,
            left: `${p.value.left}px`,
            width: `${p.value.width}px`,
            height: `${p.value.height}px`
          })
        }, null, 6)) : V("", !0),
        T("div", {
          ref_key: "cardRef",
          ref: m,
          class: r([l(o).e("card"), l(o).is("center", !D.value), l(o).is("placed", S.value)]),
          style: J(D.value ? { top: `${M.value.top}px`, left: `${M.value.left}px` } : void 0),
          role: "dialog",
          "aria-modal": "true"
        }, [
          T("div", {
            class: r(l(o).e("body"))
          }, [
            B.value.title || oe.$slots.title ? (i(), d("div", {
              key: 0,
              class: r(l(o).e("title"))
            }, [
              Y(oe.$slots, "title", {
                step: B.value,
                current: k.value
              }, () => [
                xe(W(B.value.title), 1)
              ])
            ], 2)) : V("", !0),
            B.value.description || oe.$slots.description ? (i(), d("div", {
              key: 1,
              class: r(l(o).e("description"))
            }, [
              Y(oe.$slots, "description", {
                step: B.value,
                current: k.value
              }, () => [
                xe(W(B.value.description), 1)
              ])
            ], 2)) : V("", !0)
          ], 2),
          T("div", {
            class: r(l(o).e("footer"))
          }, [
            T("span", {
              class: r(l(o).e("count"))
            }, W(k.value + 1) + " / " + W(L.value), 3),
            T("div", {
              class: r(l(o).e("actions"))
            }, [
              C.value ? V("", !0) : (i(), ae(St, {
                key: 0,
                size: "sm",
                onClick: X
              }, {
                default: Ce(() => [
                  xe(W(v.value), 1)
                ]),
                _: 1
              })),
              ce(St, {
                size: "sm",
                type: "primary",
                onClick: $
              }, {
                default: Ce(() => [
                  xe(W(A.value ? h.value : f.value), 1)
                ]),
                _: 1
              })
            ], 2)
          ], 2)
        ], 6)
      ], 2)) : V("", !0)
    ]));
  }
}), rn = /* @__PURE__ */ ee({
  name: "XfTooltip",
  __name: "Tooltip",
  props: {
    content: {},
    placement: { default: "top" },
    disabled: { type: Boolean },
    delay: { default: 80 }
  },
  setup(e) {
    const s = e, t = se("tooltip"), { next: n } = tt(), a = E(!1), o = E(null), u = E(null), f = E({ top: "0px", left: "0px", zIndex: 0 });
    let v;
    function h() {
      const S = o.value, w = u.value;
      if (!S || !w) return;
      const k = S.getBoundingClientRect(), B = w.getBoundingClientRect(), L = 8;
      let C = 0, A = 0;
      s.placement === "bottom" ? (C = k.bottom + L, A = k.left + k.width / 2 - B.width / 2) : s.placement === "left" ? (C = k.top + k.height / 2 - B.height / 2, A = k.left - B.width - L) : s.placement === "right" ? (C = k.top + k.height / 2 - B.height / 2, A = k.right + L) : (C = k.top - B.height - L, A = k.left + k.width / 2 - B.width / 2), f.value = {
        top: `${Math.max(8, C + window.scrollY)}px`,
        left: `${Math.max(8, A + window.scrollX)}px`,
        zIndex: n()
      };
    }
    function m() {
      s.disabled || (window.clearTimeout(v), v = window.setTimeout(async () => {
        a.value = !0, await Te(), h();
      }, s.delay));
    }
    function p() {
      window.clearTimeout(v), a.value = !1;
    }
    Be(() => window.clearTimeout(v));
    const M = c(() => ({
      top: f.value.top,
      left: f.value.left,
      zIndex: f.value.zIndex
    }));
    return (S, w) => (i(), d("span", {
      ref_key: "triggerRef",
      ref: o,
      class: r(l(t).b()),
      onMouseenter: m,
      onMouseleave: p,
      onFocusin: m,
      onFocusout: p
    }, [
      Y(S.$slots, "default"),
      (i(), ae(Oe, { to: "body" }, [
        a.value ? (i(), d("div", {
          key: 0,
          ref_key: "popperRef",
          ref: u,
          class: r([l(t).e("popper"), l(t).m(e.placement)]),
          role: "tooltip",
          style: J(M.value)
        }, [
          Y(S.$slots, "content", {}, () => [
            xe(W(e.content), 1)
          ])
        ], 6)) : V("", !0)
      ]))
    ], 34));
  }
}), uf = /* @__PURE__ */ ee({
  name: "XfBackTop",
  __name: "BackTop",
  props: {
    visibilityHeight: { default: 200 },
    target: {},
    right: { default: 40 },
    bottom: { default: 40 }
  },
  emits: ["click"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("back-top"), o = E(!1), u = E(null), f = c(
      () => typeof t.target < "u" && typeof t.target != "string"
    ), v = c(() => ({
      right: `${t.right}px`,
      bottom: `${t.bottom}px`
    }));
    function h() {
      return typeof document > "u" || !t.target ? window : typeof t.target == "string" ? document.querySelector(t.target) ?? window : t.target;
    }
    function m() {
      const k = u.value;
      return !k || k === window ? window.scrollY : k.scrollTop;
    }
    function p() {
      o.value = m() >= t.visibilityHeight;
    }
    function M() {
      var k;
      (k = u.value) == null || k.removeEventListener("scroll", p), u.value = null;
    }
    function S() {
      M(), u.value = h(), u.value.addEventListener("scroll", p, { passive: !0 }), p();
    }
    function w(k) {
      const B = u.value;
      B && B !== window ? B.scrollTo({ top: 0, behavior: "smooth" }) : window.scrollTo({ top: 0, behavior: "smooth" }), n("click", k);
    }
    return Pe(S), we(() => t.target, S), Be(M), (k, B) => (i(), ae(rt, {
      name: l(a).b()
    }, {
      default: Ce(() => [
        o.value ? (i(), d("button", {
          key: 0,
          type: "button",
          class: r([l(a).b(), l(a).is("contained", f.value)]),
          style: J(v.value),
          "aria-label": "回到顶部",
          onClick: w
        }, [
          Y(k.$slots, "default", {}, () => [
            ce(ne, {
              name: "chevron-up",
              size: 18
            })
          ])
        ], 6)) : V("", !0)
      ]),
      _: 3
    }, 8, ["name"]));
  }
}), cf = [
  { mode: "circle-click", label: "点击处扩散", desc: "以鼠标点击位置为圆心，新主题向外铺开" },
  { mode: "circle-center", label: "屏幕中心扩散", desc: "以屏幕中心为圆心，新主题向外铺开" },
  { mode: "wipe-down", label: "上 → 下", desc: "新主题从屏幕上方擦到下方" },
  { mode: "wipe-up", label: "下 → 上", desc: "新主题从屏幕下方擦到上方" },
  { mode: "wipe-right", label: "左 → 右", desc: "新主题从屏幕左侧擦到右侧" },
  { mode: "wipe-left", label: "右 → 左", desc: "新主题从屏幕右侧擦到左侧" },
  { mode: "wipe-diagonal", label: "左上 → 右下", desc: "从左上角斜向右下铺开" },
  { mode: "wipe-diagonal-tr", label: "右上 → 左下", desc: "从右上角斜向左下铺开" },
  { mode: "wipe-diagonal-bl", label: "左下 → 右上", desc: "从左下角斜向右上铺开" },
  { mode: "wipe-diagonal-br", label: "右下 → 左上", desc: "从右下角斜向左上铺开" },
  { mode: "grid", label: "栅格", desc: "整屏点阵同时放大，直至铺满" },
  { mode: "pinwheel", label: "风车", desc: "屏幕中心四片扇叶同时旋开" },
  { mode: "doors", label: "双开门", desc: "从屏幕中缝向左右拉开" },
  { mode: "doors-y", label: "上下对开", desc: "从屏幕中线向上下拉开" },
  { mode: "diamond", label: "菱形展开", desc: "中心菱形放大至铺满全屏" },
  { mode: "rect", label: "矩形展开", desc: "中心矩形放大至铺满全屏" },
  { mode: "cross", label: "十字展开", desc: "十字从中心向四周撑满" },
  { mode: "blinds", label: "百叶窗", desc: "水平叶片逐条展开铺满" },
  { mode: "sweep", label: "扇形扫描", desc: "从 12 点方向顺时针扫过全屏" },
  { mode: "corners", label: "四角扩散", desc: "四个角同时向外扩散并汇合" },
  { mode: "vortex", label: "旋涡", desc: "中心圆形扩散，并带旋转" },
  { mode: "fade", label: "整屏淡入", desc: "旧主题淡出，新主题整屏淡入" },
  { mode: "none", label: "无过渡", desc: "立即切换，不播放过渡" }
], E1 = cf.map((e) => e.mode), df = "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%, 0% 10%, 100% 10%, 100% 10%, 0% 10%, 0% 20%, 100% 20%, 100% 20%, 0% 20%, 0% 30%, 100% 30%, 100% 30%, 0% 30%, 0% 40%, 100% 40%, 100% 40%, 0% 40%, 0% 50%, 100% 50%, 100% 50%, 0% 50%, 0% 60%, 100% 60%, 100% 60%, 0% 60%, 0% 70%, 100% 70%, 100% 70%, 0% 70%, 0% 80%, 100% 80%, 100% 80%, 0% 80%, 0% 90%, 100% 90%, 100% 90%, 0% 90%)", ff = "polygon(0% 0%, 100% 0%, 100% 10%, 0% 10%, 0% 10%, 100% 10%, 100% 20%, 0% 20%, 0% 20%, 100% 20%, 100% 30%, 0% 30%, 0% 30%, 100% 30%, 100% 40%, 0% 40%, 0% 40%, 100% 40%, 100% 50%, 0% 50%, 0% 50%, 100% 50%, 100% 60%, 0% 60%, 0% 60%, 100% 60%, 100% 70%, 0% 70%, 0% 70%, 100% 70%, 100% 80%, 0% 80%, 0% 80%, 100% 80%, 100% 90%, 0% 90%, 0% 90%, 100% 90%, 100% 100%, 0% 100%)", vf = /* @__PURE__ */ new Set([
  "circle-center",
  "grid",
  "pinwheel",
  "doors",
  "doors-y",
  "diamond",
  "rect",
  "cross",
  "blinds",
  "sweep",
  "corners",
  "vortex"
]), pf = 2e3, hf = "cubic-bezier(0.4, 0, 0.2, 1)", Ms = "--xf-theme-x", Cs = "--xf-theme-y", zs = "--xf-theme-r", Ss = "--xf-theme-duration", Ts = "--xf-theme-easing";
let Et;
function mf() {
  return xa();
}
function gf(e = mf()) {
  return e === "dark" ? "light" : "dark";
}
function Bs(e, s) {
  return Math.hypot(
    Math.max(e.x, s.width - e.x),
    Math.max(e.y, s.height - e.y)
  );
}
function P1(e, s, t) {
  const { x: n, y: a } = s, o = Bs(s, t);
  switch (e) {
    case "circle-click":
    case "circle-center":
      return [
        { clipPath: `circle(0px at ${n}px ${a}px)` },
        { clipPath: `circle(${o}px at ${n}px ${a}px)` }
      ];
    case "wipe-down":
      return [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }];
    case "wipe-up":
      return [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }];
    case "wipe-right":
      return [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }];
    case "wipe-left":
      return [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0)" }];
    case "wipe-diagonal":
      return [
        { clipPath: "polygon(0 0, 0 0, 0 0)" },
        { clipPath: "polygon(0 0, 220% 0, 0 220%)" }
      ];
    case "wipe-diagonal-tr":
      return [
        { clipPath: "polygon(100% 0, 100% 0, 100% 0)" },
        { clipPath: "polygon(100% 0, -120% 0, 100% 220%)" }
      ];
    case "wipe-diagonal-bl":
      return [
        { clipPath: "polygon(0 100%, 0 100%, 0 100%)" },
        { clipPath: "polygon(0 100%, 0 -120%, 220% 100%)" }
      ];
    case "wipe-diagonal-br":
      return [
        { clipPath: "polygon(100% 100%, 100% 100%, 100% 100%)" },
        { clipPath: "polygon(100% 100%, -120% 100%, 100% -120%)" }
      ];
    case "doors":
      return [{ clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(0)" }];
    case "doors-y":
      return [{ clipPath: "inset(50% 0 50% 0)" }, { clipPath: "inset(0)" }];
    case "diamond":
      return [
        { clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)" },
        { clipPath: "polygon(50% -80%, 180% 50%, 50% 180%, -80% 50%)" }
      ];
    case "rect":
      return [{ clipPath: "inset(50%)" }, { clipPath: "inset(0)" }];
    case "cross":
      return [
        {
          clipPath: "polygon(49.5% 0, 50.5% 0, 50.5% 49.5%, 100% 49.5%, 100% 50.5%, 50.5% 50.5%, 50.5% 100%, 49.5% 100%, 49.5% 50.5%, 0 50.5%, 0 49.5%, 49.5% 49.5%)"
        },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 0, 100% 0, 100% 100%, 100% 100%, 100% 100%, 0 100%, 0 100%, 0 100%, 0 0, 0 0)"
        }
      ];
    case "blinds":
      return [{ clipPath: df }, { clipPath: ff }];
    case "vortex":
      return [
        { clipPath: `circle(0px at ${n}px ${a}px)`, transform: "rotate(-90deg)" },
        { clipPath: `circle(${o}px at ${n}px ${a}px)`, transform: "rotate(0deg)" }
      ];
    case "fade":
      return [{ opacity: 0 }, { opacity: 1 }];
    default:
      return null;
  }
}
function yf() {
  var e, s;
  return !!((s = (e = window.matchMedia) == null ? void 0 : e.call(window, "(prefers-reduced-motion: reduce)")) != null && s.matches);
}
function bf() {
  return typeof document.startViewTransition == "function";
}
function kf(e, s) {
  const t = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  return vf.has(e) ? t : s ?? t;
}
function xf(e, s, t, n) {
  const a = Bs(t, {
    width: window.innerWidth,
    height: window.innerHeight
  });
  e.style.setProperty(Ms, `${t.x}px`), e.style.setProperty(Cs, `${t.y}px`), e.style.setProperty(zs, `${a}px`), e.style.setProperty(Ss, `${n}ms`), e.style.setProperty(Ts, hf), e.classList.add("xf-theme-transitioning"), e.setAttribute("data-xf-theme-transition", s);
}
function wf(e) {
  e.classList.remove("xf-theme-transitioning"), e.removeAttribute("data-xf-theme-transition"), e.style.removeProperty(Ms), e.style.removeProperty(Cs), e.style.removeProperty(zs), e.style.removeProperty(Ss), e.style.removeProperty(Ts);
}
async function $f(e, s = {}) {
  const t = hn(e), n = s.mode ?? "fade", a = s.duration ?? pf, o = async () => {
    var h;
    Qa(e), await ((h = s.update) == null ? void 0 : h.call(s)), await Te();
  };
  if (typeof document > "u" || n === "none" || a <= 0 || !bf() || yf())
    return await o(), t;
  const u = kf(n, s.origin), f = document.documentElement;
  Et == null || Et.skipTransition(), xf(f, n, u, a);
  let v;
  try {
    v = document.startViewTransition(o), Et = v, await v.finished;
  } catch {
    await o();
  } finally {
    v && Et === v && (Et = void 0), wf(f);
  }
  return t;
}
const Mf = ["disabled", "aria-label", "aria-pressed"], Cf = /* @__PURE__ */ ee({
  name: "XfThemeToggle",
  __name: "ThemeToggle",
  props: {
    modelValue: {},
    transition: { default: "circle-click" },
    duration: { default: 2e3 },
    size: {},
    round: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change", "click"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("theme-toggle"), o = Qe(), u = c(() => t.size ?? o.value.size);
    xa(), En();
    const f = c(() => jt.value), v = c(() => [
      a.b(),
      a.m(u.value),
      a.is("round", t.round),
      a.is("disabled", t.disabled),
      a.is("dark", f.value === "dark")
    ]), h = c(() => f.value === "dark" ? "sun" : "moon"), m = c(() => u.value === "lg" ? 20 : u.value === "sm" ? 14 : 18), p = c(() => f.value === "dark" ? "切换亮色" : "切换暗色");
    async function M(S) {
      if (t.disabled) {
        S.preventDefault(), S.stopPropagation();
        return;
      }
      n("click", S);
      const w = gf(f.value);
      await $f(w, {
        mode: t.transition,
        duration: t.duration,
        origin: { x: S.clientX, y: S.clientY }
      }), n("update:modelValue", w), n("change", w);
    }
    return Pe(() => {
      xa(), En();
    }), (S, w) => (i(), d("button", {
      type: "button",
      class: r(v.value),
      disabled: e.disabled,
      "aria-label": p.value,
      "aria-pressed": f.value === "dark",
      onClick: M
    }, [
      Y(S.$slots, "default", {}, () => [
        ce(ne, {
          name: h.value,
          size: m.value
        }, null, 8, ["name", "size"])
      ])
    ], 10, Mf));
  }
}), zf = 10, Vs = [10, 20, 50, 100];
function un(e, s) {
  const t = new Set(e != null && e.length ? e : Vs);
  return Number.isFinite(s) && s > 0 && t.add(s), [...t].sort((n, a) => n - a);
}
function dl(e, s) {
  return Math.max(1, Math.ceil(Math.max(0, e) / Math.max(1, s)));
}
function Sf(e, s) {
  const t = [];
  for (let n = 1; n <= e; n += 1)
    (n === 1 || n === e || Math.abs(n - s) <= 2) && t.push(n);
  return t;
}
const Tf = ["value", "disabled"], Bf = ["value"], Vf = ["disabled", "aria-label"], Af = ["aria-current", "disabled", "onClick"], Lf = ["disabled", "aria-label"], Rf = ["value", "disabled", "aria-label", "onKeydown"], As = /* @__PURE__ */ ee({
  name: "XfPagination",
  __name: "Pagination",
  props: {
    current: {},
    pageSize: {},
    total: { default: 0 },
    pageSizeOptions: { default: () => [...Vs] },
    showSizeChanger: { type: Boolean, default: !0 },
    showQuickJumper: { type: Boolean, default: !1 },
    showTotal: { type: Boolean, default: !0 },
    hideOnSinglePage: { type: Boolean, default: !1 },
    simple: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    size: {}
  },
  emits: ["update:current", "update:pageSize", "change"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("pagination"), o = Qe(), { t: u } = Tt(), f = E(t.current ?? 1), v = E(t.pageSize ?? zf), h = E("");
    we(
      () => t.current,
      (g) => {
        typeof g == "number" && g > 0 && (f.value = g);
      }
    ), we(
      () => t.pageSize,
      (g) => {
        typeof g == "number" && g > 0 && (v.value = g);
      }
    );
    const m = c(() => t.size ?? o.value.size), p = c(() => t.current ?? f.value), M = c(() => t.pageSize ?? v.value), S = c(() => un(t.pageSizeOptions, M.value)), w = c(() => Math.max(0, t.total ?? 0)), k = c(() => dl(w.value, M.value)), B = c(() => Sf(k.value, p.value)), L = c(() => !(t.hideOnSinglePage && k.value <= 1));
    function C(g, y = M.value) {
      const b = Math.max(1, y), $ = dl(w.value, b), X = Math.min($, Math.max(1, Math.trunc(g)));
      v.value = b, f.value = X, n("update:pageSize", b), n("update:current", X), n("change", X, b);
    }
    function A(g) {
      t.disabled || g === p.value || C(g);
    }
    function D(g) {
      t.disabled || g === M.value || C(1, g);
    }
    function x() {
      const g = h.value.trim();
      if (!g) return;
      const y = Number(g);
      h.value = "", Number.isFinite(y) && A(y);
    }
    return we(k, (g) => {
      p.value > g && C(g);
    }), (g, y) => L.value ? (i(), d("nav", {
      key: 0,
      class: r([l(a).b(), l(a).m(m.value), l(a).is("simple", e.simple), l(a).is("disabled", e.disabled)]),
      "aria-label": "分页"
    }, [
      e.showTotal ? (i(), d("span", {
        key: 0,
        class: r(l(a).e("total"))
      }, W(l(u)("pagination.total", { total: w.value })), 3)) : V("", !0),
      e.showSizeChanger ? (i(), d("select", {
        key: 1,
        class: r(l(a).e("size")),
        value: M.value,
        disabled: e.disabled,
        "aria-label": "每页条数",
        onChange: y[0] || (y[0] = (b) => D(Number(b.target.value)))
      }, [
        (i(!0), d(re, null, ge(S.value, (b) => (i(), d("option", {
          key: b,
          value: b
        }, W(l(u)("pagination.pageSize", { size: b })), 9, Bf))), 128))
      ], 42, Tf)) : V("", !0),
      T("button", {
        type: "button",
        disabled: p.value <= 1 || e.disabled,
        "aria-label": l(u)("pagination.prev"),
        onClick: y[1] || (y[1] = (b) => A(p.value - 1))
      }, [
        ce(ne, {
          name: "chevron-left",
          size: 14
        })
      ], 8, Vf),
      e.simple ? (i(), d("span", {
        key: 2,
        class: r(l(a).e("simple"))
      }, W(p.value) + " / " + W(k.value), 3)) : (i(!0), d(re, { key: 3 }, ge(B.value, (b, $) => (i(), d(re, { key: b }, [
        $ > 0 && b - B.value[$ - 1] > 1 ? (i(), d("span", {
          key: 0,
          class: r(l(a).e("ellipsis"))
        }, "…", 2)) : V("", !0),
        T("button", {
          type: "button",
          class: r(l(a).is("active", b === p.value)),
          "aria-current": b === p.value ? "page" : void 0,
          disabled: e.disabled,
          onClick: (X) => A(b)
        }, W(b), 11, Af)
      ], 64))), 128)),
      T("button", {
        type: "button",
        disabled: p.value >= k.value || e.disabled,
        "aria-label": l(u)("pagination.next"),
        onClick: y[2] || (y[2] = (b) => A(p.value + 1))
      }, [
        ce(ne, {
          name: "chevron-right",
          size: 14
        })
      ], 8, Lf),
      e.showQuickJumper ? (i(), d("span", {
        key: 4,
        class: r(l(a).e("jumper"))
      }, [
        T("span", null, W(l(u)("pagination.goto")), 1),
        T("input", {
          class: r(l(a).e("jumper-input")),
          value: h.value,
          disabled: e.disabled,
          inputmode: "numeric",
          "aria-label": l(u)("pagination.jumper"),
          onInput: y[3] || (y[3] = (b) => h.value = b.target.value),
          onKeydown: nt(ze(x, ["prevent"]), ["enter"]),
          onBlur: x
        }, null, 42, Rf),
        T("span", null, W(l(u)("pagination.page")), 1)
      ], 2)) : V("", !0)
    ], 2)) : V("", !0);
  }
});
function Yt(e) {
  if (e != null)
    return typeof e == "number" ? `${e}px` : e;
}
function fl(e) {
  if (typeof e == "number") return e;
  if (typeof e == "string") {
    const s = Number.parseFloat(e);
    return Number.isFinite(s) ? s : 0;
  }
  return 0;
}
function _t(e, s) {
  if (s)
    return s.split(".").reduce((t, n) => {
      if (t && typeof t == "object" && n in t)
        return t[n];
    }, e);
}
function $t(e) {
  var t;
  const s = [];
  for (const n of e)
    (t = n.children) != null && t.length ? s.push(...$t(n.children)) : s.push(n);
  return s;
}
function Ls(e) {
  var s;
  return (s = e.children) != null && s.length ? e.children.reduce((t, n) => t + Ls(n), 0) : 1;
}
function Rs(e) {
  return e.reduce((s, t) => {
    var n;
    return (n = t.children) != null && n.length ? Math.max(s, 1 + Rs(t.children)) : Math.max(s, 1);
  }, 0);
}
function Df(e) {
  const s = Math.max(1, Rs(e)), t = Array.from({ length: s }, () => []);
  function n(a, o) {
    var u;
    for (const f of a) {
      const v = !((u = f.children) != null && u.length);
      t[o].push({
        column: f,
        colSpan: Ls(f),
        rowSpan: v ? s - o : 1,
        isLeaf: v
      }), v || n(f.children, o + 1);
    }
  }
  return n(e, 0), t;
}
function qt(e) {
  if (e === !0 || e === "left") return "left";
  if (e === "right") return "right";
}
function If(e, s) {
  return e == null && s == null ? 0 : e == null ? -1 : s == null ? 1 : typeof e == "number" && typeof s == "number" ? e - s : String(e).localeCompare(String(s), "zh-CN", { numeric: !0 });
}
function Ef(e, s, t) {
  if (!(s != null && s.order)) return e;
  const n = t.find((u) => u.key === s.key);
  if (!n || n.sortable === "custom" || n.sorter === !0) return e;
  const a = [...e], o = s.order === "ascend" ? 1 : -1;
  return a.sort((u, f) => {
    if (typeof n.sorter == "function") return n.sorter(u, f) * o;
    const v = n.dataIndex ?? n.key;
    return If(_t(u, v), _t(f, v)) * o;
  }), a;
}
function Pf(e, s, t) {
  if (!t.length) return !0;
  if (s.filterMethod) return t.some((o) => s.filterMethod(o, e, s));
  if (s.onFilter) return t.some((o) => s.onFilter(o, e));
  const n = s.dataIndex ?? s.key, a = _t(e, n);
  return t.some((o) => String(a) === String(o));
}
function Xf(e, s, t) {
  const n = Object.entries(s).filter(([, a]) => a.length);
  return n.length ? e.filter(
    (a) => n.every(([o, u]) => {
      const f = t.find((v) => v.key === o);
      return f ? Pf(a, f, u) : !0;
    })
  ) : e;
}
function Hf(e, s) {
  const t = [], n = { value: 0 };
  function a(o) {
    for (const u of o) {
      const f = s.getKey(u, n.value);
      n.value += 1;
      const v = u[s.childrenKey], h = Array.isArray(v) ? v : [];
      h.length && (t.push(f), a(h));
    }
  }
  return a(e), t;
}
function Ds(e, s, t = 0, n = { value: 0 }) {
  const a = [];
  for (const o of e) {
    const u = s.getKey(o, n.value), f = o[s.childrenKey], v = Array.isArray(f) ? f : [], h = v.length > 0, m = h && s.expanded.has(String(u));
    a.push({
      row: o,
      key: u,
      depth: t,
      hasChildren: h,
      treeExpanded: m,
      sourceIndex: n.value
    }), n.value += 1, h && m && a.push(...Ds(v, s, t + 1, n));
  }
  return a;
}
function Ff(e, s) {
  const t = [...s, null], n = t.findIndex((a) => a === e);
  return t[(n + 1) % t.length] ?? null;
}
function Nf(e) {
  return e ? Array.isArray(e) ? { rowspan: e[0] ?? 1, colspan: e[1] ?? 1 } : {
    rowspan: e.rowspan ?? 1,
    colspan: e.colspan ?? 1
  } : { rowspan: 1, colspan: 1 };
}
function Of(e, s) {
  const t = s.dataIndex ?? s.key;
  let n = 0, a = !1;
  for (const o of e) {
    const u = _t(o, t);
    typeof u == "number" && Number.isFinite(u) && (n += u, a = !0);
  }
  return a ? n : "";
}
function Wf(e, s, t) {
  return e.map((n, a) => {
    if (a === 0) return t;
    if (n.type) return "";
    const o = Of(s, n);
    return o === "" ? "" : o;
  });
}
const Kf = {
  edit: "pencil",
  delete: "trash",
  remove: "trash",
  view: "eye",
  preview: "eye",
  add: "plus",
  create: "plus"
};
function vl(e) {
  const s = e.trim().replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase();
  return Kf[s] ?? s;
}
const Yf = ["aria-label"], qf = ["aria-expanded"], Uf = ["checked", "disabled", "onChange"], jf = {
  key: 0,
  style: { width: "48px" }
}, Zf = {
  key: 1,
  style: { width: "40px" }
}, Gf = ["rowspan"], Qf = ["checked", "indeterminate", "disabled"], Jf = ["rowspan"], _f = ["colspan", "rowspan", "onClick"], e1 = ["onClick"], t1 = ["data-filter-key"], a1 = ["onClick"], n1 = ["onMousedown"], l1 = { key: 0 }, s1 = ["colspan"], o1 = { key: 1 }, r1 = ["colspan"], i1 = ["onClick", "onDblclick", "onContextmenu"], u1 = ["type", "checked", "disabled", "aria-label", "onChange"], c1 = ["aria-label", "onClick"], d1 = ["rowspan", "colspan", "onClick"], f1 = ["aria-label", "onClick"], v1 = ["aria-label", "disabled", "onClick"], p1 = ["colspan"], h1 = { key: 2 }, m1 = ["colspan"], g1 = ["type", "checked", "onChange"], pl = "action", hl = 6, y1 = /* @__PURE__ */ ee({
  name: "XfTable",
  __name: "Table",
  props: {
    columns: { default: () => [] },
    data: { default: () => [] },
    rowKey: { type: [String, Function], default: "id" },
    title: {},
    headerAlign: { default: "center" },
    align: { default: "center" },
    stripe: { type: Boolean, default: !1 },
    borderHorizontal: { type: Boolean, default: !0 },
    borderVertical: { type: Boolean, default: !1 },
    selection: { type: Boolean, default: !1 },
    selectionType: { default: "checkbox" },
    selectedKeys: {},
    reserveSelection: { type: Boolean, default: !1 },
    hideSelectAll: { type: Boolean, default: !1 },
    selectable: {},
    actionFixed: { type: Boolean, default: !1 },
    actions: { default: () => [] },
    toolbar: { type: Boolean, default: !0 },
    showRefresh: { type: Boolean, default: !0 },
    showFullscreen: { type: Boolean, default: !0 },
    showColumnSetting: { type: Boolean, default: !0 },
    loading: { type: Boolean, default: !1 },
    emptyText: { default: "暂无数据" },
    size: {},
    height: {},
    maxHeight: {},
    scrollX: {},
    sticky: { type: Boolean },
    showHeader: { type: Boolean, default: !0 },
    highlightCurrentRow: { type: Boolean, default: !1 },
    currentRowKey: {},
    defaultSort: {},
    expandable: { type: Boolean, default: !1 },
    expandedKeys: {},
    treeExpandedKeys: {},
    defaultExpandAll: { type: Boolean, default: !1 },
    expandRowByClick: { type: Boolean, default: !1 },
    rowExpandable: {},
    indentSize: { default: 16 },
    childrenColumnName: { default: "children" },
    virtual: { type: Boolean, default: !1 },
    rowHeight: {},
    showSummary: { type: Boolean, default: !1 },
    sumText: { default: "合计" },
    summaryMethod: {},
    spanMethod: {},
    pagination: { type: [Boolean, Object], default: !1 },
    rowClassName: {},
    showOverflowTooltip: { type: Boolean, default: !1 }
  },
  emits: ["refresh", "fullscreen-change", "update:selectedKeys", "update:expandedKeys", "update:treeExpandedKeys", "update:currentRowKey", "select", "select-all", "selection-change", "visible-change", "sort-change", "filter-change", "expand-change", "current-change", "row-click", "row-dblclick", "row-contextmenu", "cell-click", "header-click", "action", "change", "page-change"],
  setup(e, { expose: s, emit: t }) {
    const n = e, a = t, o = se("table"), u = Qe(), f = Ue(), v = E(null), h = E(null), m = E(null), p = E(null), M = E(!1), S = E(null), w = E({ top: 0, left: 0 }), k = E(!1), B = E(!1), L = E(!1), C = E([]), A = E([]), D = E([]), x = E(), g = E(/* @__PURE__ */ new Set()), y = E({}), b = E(n.defaultSort ?? null), $ = E({}), X = E([]), R = E(1), N = E(10), Q = E(0), Z = E(0), oe = c(() => n.size ?? u.value.size), ve = c(() => n.rowHeight ?? (oe.value === "sm" ? 36 : oe.value === "lg" ? 52 : 44)), de = c({
      get: () => n.selectedKeys ?? C.value,
      set: (z) => {
        C.value = z, a("update:selectedKeys", z), a(
          "selection-change",
          z,
          qe(n.data).filter((U, F) => z.some((te) => String(te) === String(De(U, F))))
        );
      }
    }), he = c({
      get: () => n.expandedKeys ?? A.value,
      set: (z) => {
        A.value = z, a("update:expandedKeys", z);
      }
    }), ue = c({
      get: () => n.treeExpandedKeys ?? D.value,
      set: (z) => {
        D.value = z, a("update:treeExpandedKeys", z);
      }
    });
    function q(z) {
      return z.type === "action" || z.key === pl;
    }
    function H(z) {
      return !!z.type || q(z);
    }
    const O = c(() => !!f.action), P = c(
      () => !!n.actions.length || n.columns.some((z) => {
        var U;
        return !!((U = z.actions) != null && U.length);
      })
    ), G = c(() => !!f.expand || n.expandable), j = c(() => {
      const z = n.columns.map((F) => ({ ...F })), U = z.some(q);
      if ((O.value || P.value) && !U) {
        const F = n.actions.length;
        z.push({
          key: pl,
          title: "操作",
          type: "action",
          hideable: !1,
          width: Math.max(88, F * 32 + 24)
        });
      }
      return z.map((F) => q(F) && n.actionFixed ? { ...F, fixed: "right", hideable: F.hideable ?? !1 } : F);
    });
    we(
      () => j.value.map((z) => `${z.key}:${z.hidden ? 1 : 0}`).join("|"),
      (z, U) => {
        if (z === U) return;
        g.value = new Set(j.value.filter((te) => te.hidden).map((te) => te.key));
        const F = { ...$.value };
        for (const te of $t(j.value))
          te.defaultFilteredValue && (F[te.key] = [...te.defaultFilteredValue]), te.defaultSortOrder && !b.value && (b.value = { key: te.key, order: te.defaultSortOrder });
        $.value = F;
      },
      { immediate: !0 }
    );
    const K = c(
      () => j.value.filter((z) => {
        var U;
        return (U = z.children) != null && U.length ? $t([z]).some((F) => !g.value.has(F.key)) : !g.value.has(z.key);
      })
    ), le = c(
      () => $t(K.value).filter((z) => !g.value.has(z.key))
    ), $e = c(() => Df(K.value)), Se = c(
      () => $t(j.value).filter((z) => z.hideable !== !1 && !q(z) && z.type !== "expand")
    ), Fe = c(
      () => n.selection || j.value.some((z) => z.type === "selection")
    ), Ne = c(() => G.value), Re = c(() => (Fe.value ? 1 : 0) + (Ne.value ? 1 : 0)), Ee = c(() => le.value.length + Re.value), Ve = c(() => le.value.some((z) => qt(z.fixed))), Ye = c(
      () => n.toolbar && !!(n.title || f.toolbar || n.showRefresh || n.showFullscreen || n.showColumnSetting)
    ), Ae = c(() => {
      if (n.pagination === !1) return null;
      if (n.pagination === !0)
        return {
          current: R.value,
          pageSize: N.value,
          pageSizeOptions: un(void 0, N.value),
          showSizeChanger: !0
        };
      const z = N.value;
      return {
        current: n.pagination.current ?? R.value,
        pageSize: z,
        total: n.pagination.total,
        pageSizeOptions: un(n.pagination.pageSizeOptions, z),
        showSizeChanger: n.pagination.showSizeChanger ?? !0,
        showQuickJumper: n.pagination.showQuickJumper,
        showTotal: n.pagination.showTotal,
        hideOnSinglePage: n.pagination.hideOnSinglePage,
        simple: n.pagination.simple,
        disabled: n.pagination.disabled
      };
    });
    we(
      () => typeof n.pagination == "object" && n.pagination ? n.pagination.pageSize : void 0,
      (z) => {
        typeof z == "number" && z > 0 && (N.value = z);
      },
      { immediate: !0 }
    ), we(
      () => typeof n.pagination == "object" && n.pagination ? n.pagination.current : void 0,
      (z) => {
        typeof z == "number" && z > 0 && (R.value = z);
      }
    );
    const Je = c(() => {
      var z;
      return ((z = Ae.value) == null ? void 0 : z.current) ?? 1;
    }), me = c(() => {
      var z;
      return ((z = Ae.value) == null ? void 0 : z.pageSize) ?? 10;
    }), ye = c(() => {
      const z = le.value.find((U) => U.sortOrder !== void 0);
      return z ? { key: z.key, order: z.sortOrder ?? null } : b.value;
    }), fe = c(() => {
      const z = { ...$.value };
      for (const U of le.value)
        U.filteredValue && (z[U.key] = U.filteredValue);
      return z;
    });
    function De(z, U) {
      if (typeof n.rowKey == "function") return n.rowKey(z, U);
      const F = z[n.rowKey];
      return typeof F == "string" || typeof F == "number" ? F : U;
    }
    function qe(z) {
      const U = n.childrenColumnName, F = [];
      for (const te of z) {
        F.push(te);
        const be = te[U];
        Array.isArray(be) && be.length && F.push(...qe(be));
      }
      return F;
    }
    const Ge = c(() => {
      const z = $t(j.value), U = Xf(n.data, fe.value, z);
      return Ef(U, ye.value, z);
    }), Aa = c(() => {
      var z;
      return typeof ((z = Ae.value) == null ? void 0 : z.total) == "number";
    }), La = c(() => {
      if (!Ae.value || Aa.value) return Ge.value;
      const z = (Je.value - 1) * me.value;
      return Ge.value.slice(z, z + me.value);
    }), kt = c(() => {
      var z;
      return ((z = Ae.value) == null ? void 0 : z.total) ?? Ge.value.length;
    }), dt = c(() => Math.max(1, Math.ceil(kt.value / me.value))), la = c(() => new Set(ue.value.map(String))), lt = c(
      () => Ds(La.value, {
        childrenKey: n.childrenColumnName,
        expanded: la.value,
        getKey: De
      })
    );
    function sa(z) {
      let U = 0;
      for (const F of z) {
        U += 1;
        const te = F[n.childrenColumnName];
        Array.isArray(te) && (U += sa(te));
      }
      return U;
    }
    we(
      () => [n.defaultExpandAll, n.treeExpandedKeys !== void 0, n.childrenColumnName, sa(n.data)],
      () => {
        n.treeExpandedKeys !== void 0 || !n.defaultExpandAll || (ue.value = Hf(n.data, {
          childrenKey: n.childrenColumnName,
          getKey: De
        }));
      },
      { immediate: !0 }
    );
    const xt = c(() => n.virtual && !!(n.height || n.maxHeight || Z.value)), ft = c(() => {
      const z = lt.value.length;
      if (!xt.value) return { start: 0, end: z, padTop: 0, padBottom: 0 };
      const U = Math.max(0, Math.floor(Q.value / ve.value) - hl), F = Math.ceil((Z.value || fl(n.height) || 400) / ve.value) + hl * 2, te = Math.min(z, U + F);
      return {
        start: U,
        end: te,
        padTop: U * ve.value,
        padBottom: Math.max(0, (z - te) * ve.value)
      };
    }), Ra = c(
      () => xt.value ? lt.value.slice(ft.value.start, ft.value.end) : lt.value
    );
    function _(z) {
      return y.value[z.key] ?? fl(z.width) ?? (q(z) ? 140 : 0);
    }
    function ie() {
      return Ve.value ? "left" : void 0;
    }
    function pe() {
      return Ve.value ? "left" : void 0;
    }
    const ke = c(() => {
      const z = {}, U = {};
      let F = 0;
      Fe.value && ie() === "left" && (z.__selection = F, F += 48), Ne.value && pe() === "left" && (z.__expand = F, F += 40);
      for (const be of le.value)
        qt(be.fixed) === "left" && (z[be.key] = F, F += _(be) || 120);
      let te = 0;
      for (const be of [...le.value].reverse())
        qt(be.fixed) === "right" && (U[be.key] = te, te += _(be) || 120);
      return { lefts: z, rights: U };
    });
    function Me(z) {
      const U = qt(z.fixed);
      if (U)
        return U === "left" ? { left: `${ke.value.lefts[z.key] ?? 0}px` } : { right: `${ke.value.rights[z.key] ?? 0}px` };
    }
    function Xe(z) {
      const U = Yt(y.value[z.key] ?? z.width), F = Yt(z.minWidth ?? z.width);
      return {
        width: U,
        minWidth: F,
        ...Me(z)
      };
    }
    function _e(z) {
      return z.headerAlign ?? n.headerAlign;
    }
    function Bt(z) {
      return z.align ?? n.align;
    }
    function Da(z, U) {
      const F = qt(z.fixed);
      return [
        o.e("cell"),
        o.em("cell", U),
        o.is("ellipsis", !!z.ellipsis),
        o.is("fixed-left", F === "left"),
        o.is("fixed-right", F === "right"),
        o.is("action", q(z))
      ];
    }
    function Vt(z, U) {
      return [
        o.e("cell"),
        o.em("cell", "center"),
        U,
        o.is("fixed-left", z === "left"),
        o.is("fixed-right", z === "right")
      ];
    }
    function Ia(z, U, F) {
      if (U.type === "index") return F + 1;
      if (H(U) && U.type !== void 0 && U.type !== "action") return "";
      const te = _t(z, U.dataIndex ?? U.key);
      return U.formatter ? U.formatter(te, z, F) : te == null ? "" : String(te);
    }
    function Ns(z) {
      return q(z) ? !1 : !!(z.ellipsis && (z.showOverflowTooltip ?? n.showOverflowTooltip));
    }
    function Os(z) {
      var U;
      return (U = z.actions) != null && U.length ? z.actions : q(z) && n.actions.length ? n.actions : [];
    }
    function kn(z, U, F) {
      return Os(z).filter((te) => typeof te.hidden == "function" ? !te.hidden(U, F) : !te.hidden);
    }
    function xn(z, U, F) {
      return typeof z.disabled == "function" ? z.disabled(U, F) : !!z.disabled;
    }
    function Ws(z) {
      return z.key ?? vl(z.icon);
    }
    function Ks(z, U, F) {
      var te;
      xn(z, U, F) || ((te = z.onClick) == null || te.call(z, U, F), a("action", z, U, F));
    }
    const wn = c(() => n.currentRowKey ?? x.value);
    function Ys(z) {
      return wn.value != null && String(wn.value) === String(z.key);
    }
    function wt(z) {
      return de.value.some((U) => String(U) === String(z));
    }
    function Ea(z, U) {
      return n.selectable ? n.selectable(z, U) : !0;
    }
    const Ft = c(
      () => lt.value.filter((z) => Ea(z.row, z.sourceIndex)).map((z) => z.key)
    ), Pa = c(
      () => Ft.value.length > 0 && Ft.value.every((z) => wt(z))
    ), qs = c(
      () => !Pa.value && Ft.value.some((z) => wt(z))
    );
    function vt() {
      a("change", {
        sorter: ye.value,
        filters: fe.value,
        pagination: { current: Je.value, pageSize: me.value }
      });
    }
    function $n(z, U, F) {
      if (!Ea(z, U)) return;
      const te = De(z, U);
      n.selectionType === "radio" ? de.value = F ? [te] : [] : F ? wt(te) || (de.value = [...de.value, te]) : de.value = de.value.filter((be) => String(be) !== String(te)), a("select", z, F);
    }
    function Mn(z) {
      if (n.selectionType !== "radio") {
        if (z) {
          const U = new Set(de.value.map(String)), F = [...de.value];
          for (const te of Ft.value)
            U.has(String(te)) || F.push(te);
          de.value = F;
        } else if (n.reserveSelection) {
          const U = new Set(Ft.value.map(String));
          de.value = de.value.filter((F) => !U.has(String(F)));
        } else
          de.value = [];
        a("select-all", z);
      }
    }
    function Cn() {
      return Se.value.filter((z) => !g.value.has(z.key)).length;
    }
    function Us(z, U) {
      const F = new Set(g.value);
      if (U) F.delete(z);
      else {
        if (Cn() <= 1) return;
        F.add(z);
      }
      g.value = F, a(
        "visible-change",
        $t(j.value).filter((te) => !F.has(te.key)).map((te) => te.key)
      );
    }
    function zn(z) {
      return !g.value.has(z);
    }
    function Sn(z) {
      return zn(z) && Cn() <= 1;
    }
    function js(z) {
      var be;
      if (!z.sortable && !z.sorter) return;
      const U = z.sortDirections ?? ["ascend", "descend"], F = ((be = ye.value) == null ? void 0 : be.key) === z.key ? ye.value.order : null, te = Ff(F, U);
      b.value = { key: z.key, order: te }, a("sort-change", b.value), vt();
    }
    function Tn(z, U) {
      var F;
      return ((F = ye.value) == null ? void 0 : F.key) === z.key && ye.value.order === U;
    }
    const At = c(() => le.value.find((z) => z.key === S.value));
    function Zs(z) {
      const U = v.value, F = z.currentTarget;
      if (!U || !F) return;
      const te = U.getBoundingClientRect(), be = F.getBoundingClientRect(), We = 168;
      w.value = {
        top: be.bottom - te.top + 6,
        left: Math.max(8, Math.min(be.right - te.left - We, te.width - We - 8))
      };
    }
    function Gs(z, U) {
      const F = S.value === z.key ? null : z.key;
      S.value = F, X.value = [...fe.value[z.key] ?? []], M.value = !1, F && Zs(U);
    }
    function Qs(z) {
      $.value = { ...$.value, [z.key]: [...X.value] }, S.value = null, R.value = 1, a("filter-change", $.value), vt();
    }
    function Js(z) {
      X.value = [];
      const U = { ...$.value };
      delete U[z.key], $.value = U, S.value = null, R.value = 1, a("filter-change", $.value), vt();
    }
    function _s(z, U) {
      if (!U) {
        X.value = X.value.includes(z) ? [] : [z];
        return;
      }
      X.value.includes(z) ? X.value = X.value.filter((F) => F !== z) : X.value = [...X.value, z];
    }
    function Lt(z) {
      return he.value.some((U) => String(U) === String(z));
    }
    function Bn(z) {
      return Ne.value ? n.rowExpandable ? n.rowExpandable(z) : !0 : !1;
    }
    function Xa(z, U) {
      if (!Bn(z)) return;
      const F = De(z, U), te = Lt(F);
      he.value = te ? he.value.filter((be) => String(be) !== String(F)) : [...he.value, F], a("expand-change", z, !te);
    }
    function eo(z) {
      if (!z.hasChildren) return;
      const U = la.value.has(String(z.key));
      ue.value = U ? ue.value.filter((F) => String(F) !== String(z.key)) : [...ue.value, z.key];
    }
    function Vn(z, U = 0) {
      const F = z ? De(z, U) : void 0;
      x.value = F, a("update:currentRowKey", F), a("current-change", z);
    }
    function to(z, U) {
      a("row-click", z.row, U), n.highlightCurrentRow && Vn(z.row, z.sourceIndex), n.expandRowByClick && Xa(z.row, z.sourceIndex);
    }
    const An = c(() => {
      var z;
      return (z = le.value.find((U) => !H(U))) == null ? void 0 : z.key;
    });
    function ao() {
      const z = le.value;
      return n.summaryMethod ? n.summaryMethod({ columns: z, data: Ge.value }) : Wf(z, Ge.value, n.sumText);
    }
    function oa(z, U, F, te) {
      return n.spanMethod ? Nf(n.spanMethod({ row: z, column: U, rowIndex: F, columnIndex: te })) : { rowspan: 1, colspan: 1 };
    }
    function ra(z) {
      return Re.value + z;
    }
    function no() {
      a("refresh");
    }
    function Ln() {
      k.value = document.fullscreenElement === v.value, a("fullscreen-change", k.value);
    }
    async function lo() {
      var U;
      const z = v.value;
      if (z)
        try {
          document.fullscreenElement === z ? await ((U = document.exitFullscreen) == null ? void 0 : U.call(document)) : z.requestFullscreen && await z.requestFullscreen();
        } catch {
        }
    }
    function Nt() {
      const z = h.value;
      if (!z) {
        B.value = !1, L.value = !1;
        return;
      }
      B.value = z.scrollLeft > 1, L.value = z.scrollLeft + z.clientWidth < z.scrollWidth - 1, Q.value = z.scrollTop, Z.value = z.clientHeight;
    }
    function so() {
      S.value && (S.value = null), Nt();
    }
    function Rn(z) {
      var F;
      const U = z.target;
      if (M.value && m.value && !m.value.contains(U) && (M.value = !1), S.value) {
        const te = (F = v.value) == null ? void 0 : F.querySelector(`[data-filter-key="${S.value}"]`), be = p.value, We = !!(te != null && te.contains(U)), Ot = !!(be != null && be.contains(U));
        !We && !Ot && (S.value = null);
      }
    }
    function Dn(z) {
      z.key === "Escape" && (M.value = !1, S.value = null);
    }
    function oo(z) {
      var F;
      const U = Math.min(dt.value, Math.max(1, z));
      R.value = U, a("page-change", U, me.value), vt(), (F = h.value) == null || F.scrollTo({ top: 0 });
    }
    function ro(z, U) {
      var F;
      N.value = U, R.value = z, a("page-change", z, U), vt(), (F = h.value) == null || F.scrollTo({ top: 0 });
    }
    let Rt = null;
    function io(z, U) {
      var F;
      z.resizable !== !1 && (U.preventDefault(), Rt = {
        key: z.key,
        startX: U.clientX,
        startW: _(z) || ((F = U.currentTarget.parentElement) == null ? void 0 : F.offsetWidth) || 120
      }, window.addEventListener("mousemove", Ha), window.addEventListener("mouseup", Fa));
    }
    function Ha(z) {
      if (!Rt) return;
      const U = Math.max(48, Rt.startW + z.clientX - Rt.startX);
      y.value = { ...y.value, [Rt.key]: U };
    }
    function Fa() {
      Rt = null, window.removeEventListener("mousemove", Ha), window.removeEventListener("mouseup", Fa), Te(Nt);
    }
    const uo = c(() => ({
      height: Yt(n.height),
      maxHeight: Yt(n.maxHeight),
      "--xf-table-row-height": `${ve.value}px`
    })), co = c(() => ({
      minWidth: Yt(n.scrollX) ?? "max-content",
      width: "100%"
    })), fo = c(() => [
      o.b(),
      o.m(oe.value),
      o.is("stripe", n.stripe),
      o.is("border-h", n.borderHorizontal),
      o.is("border-v", n.borderVertical),
      o.is("ping-left", B.value),
      o.is("ping-right", L.value),
      o.is("virtual", xt.value),
      o.is("sticky", n.sticky || !!(n.height || n.maxHeight))
    ]);
    we(Je, (z) => {
      z > dt.value && oo(dt.value);
    }), Pe(() => {
      document.addEventListener("mousedown", Rn), document.addEventListener("keydown", Dn), document.addEventListener("fullscreenchange", Ln), Te(Nt);
    }), Be(() => {
      var z;
      document.removeEventListener("mousedown", Rn), document.removeEventListener("keydown", Dn), document.removeEventListener("fullscreenchange", Ln), window.removeEventListener("mousemove", Ha), window.removeEventListener("mouseup", Fa), document.fullscreenElement === v.value && ((z = document.exitFullscreen) == null || z.call(document));
    }), we(() => [n.data, le.value], () => Te(Nt), { deep: !0 });
    function vo() {
      de.value = [];
    }
    function po(z, U) {
      const F = qe(n.data).indexOf(z), te = De(z, F < 0 ? 0 : F), be = U ?? !wt(te);
      $n(z, F < 0 ? 0 : F, be);
    }
    function ho() {
      Mn(!Pa.value);
    }
    function mo() {
      return qe(n.data).filter((z, U) => wt(De(z, U)));
    }
    function go(z, U) {
      const F = qe(n.data).indexOf(z), te = De(z, F < 0 ? 0 : F);
      (U ?? !Lt(te)) !== Lt(te) && Xa(z, F < 0 ? 0 : F);
    }
    function yo() {
      b.value = null, a("sort-change", { key: "", order: null }), vt();
    }
    function bo(z) {
      if (!(z != null && z.length)) $.value = {};
      else {
        const U = { ...$.value };
        for (const F of z) delete U[F];
        $.value = U;
      }
      a("filter-change", $.value), vt();
    }
    function ko(z, U) {
      b.value = { key: z, order: U }, a("sort-change", b.value), vt();
    }
    function xo(z) {
      const U = h.value;
      U && (typeof z == "number" ? U.scrollTo({ top: z }) : U.scrollTo(z));
    }
    function wo() {
      Te(Nt);
    }
    return s({
      clearSelection: vo,
      toggleRowSelection: po,
      toggleAllSelection: ho,
      getSelectionRows: mo,
      toggleRowExpansion: go,
      setCurrentRow: Vn,
      clearSort: yo,
      clearFilter: bo,
      sort: ko,
      scrollTo: xo,
      doLayout: wo
    }), (z, U) => (i(), d("div", {
      ref_key: "rootRef",
      ref: v,
      class: r(fo.value)
    }, [
      Ye.value ? (i(), d("div", {
        key: 0,
        class: r(l(o).e("toolbar"))
      }, [
        T("div", {
          class: r(l(o).e("toolbar-start"))
        }, [
          e.title ? (i(), d("span", {
            key: 0,
            class: r(l(o).e("title"))
          }, W(e.title), 3)) : V("", !0),
          Y(z.$slots, "toolbar")
        ], 2),
        T("div", {
          class: r(l(o).e("toolbar-end"))
        }, [
          e.showRefresh ? (i(), d("button", {
            key: 0,
            type: "button",
            class: r(l(o).e("tool")),
            "aria-label": "刷新",
            onClick: no
          }, [
            ce(ne, {
              name: "refresh-cw",
              size: 16,
              spin: e.loading
            }, null, 8, ["spin"])
          ], 2)) : V("", !0),
          e.showFullscreen ? (i(), d("button", {
            key: 1,
            type: "button",
            class: r([l(o).e("tool"), l(o).is("active", k.value)]),
            "aria-label": k.value ? "退出全屏" : "全屏",
            onClick: lo
          }, [
            ce(ne, {
              name: k.value ? "minimize" : "maximize",
              size: 16
            }, null, 8, ["name"])
          ], 10, Yf)) : V("", !0),
          e.showColumnSetting ? (i(), d("div", {
            key: 2,
            ref_key: "settingRef",
            ref: m,
            class: r(l(o).e("setting"))
          }, [
            T("button", {
              type: "button",
              class: r([l(o).e("tool"), l(o).is("active", M.value)]),
              "aria-label": "列设置",
              "aria-expanded": M.value,
              onClick: U[0] || (U[0] = (F) => M.value = !M.value)
            }, [
              ce(ne, {
                name: "settings",
                size: 16
              })
            ], 10, qf),
            M.value ? (i(), d("div", {
              key: 0,
              class: r(l(o).e("panel")),
              role: "menu"
            }, [
              (i(!0), d(re, null, ge(Se.value, (F) => (i(), d("label", {
                key: F.key,
                class: r([l(o).e("panel-item"), l(o).is("disabled", Sn(F.key))])
              }, [
                T("input", {
                  type: "checkbox",
                  checked: zn(F.key),
                  disabled: Sn(F.key),
                  onChange: (te) => Us(F.key, te.target.checked)
                }, null, 40, Uf),
                T("span", null, W(F.title || F.key), 1)
              ], 2))), 128))
            ], 2)) : V("", !0)
          ], 2)) : V("", !0)
        ], 2)
      ], 2)) : V("", !0),
      T("div", {
        ref_key: "scrollerRef",
        ref: h,
        class: r(l(o).e("scroller")),
        style: J(uo.value),
        onScroll: so
      }, [
        T("table", {
          class: r(l(o).e("table")),
          style: J(co.value)
        }, [
          T("colgroup", null, [
            Fe.value ? (i(), d("col", jf)) : V("", !0),
            Ne.value ? (i(), d("col", Zf)) : V("", !0),
            (i(!0), d(re, null, ge(le.value, (F) => (i(), d("col", {
              key: F.key,
              style: J(Xe(F))
            }, null, 4))), 128))
          ]),
          e.showHeader ? (i(), d("thead", {
            key: 0,
            class: r(l(o).e("head"))
          }, [
            (i(!0), d(re, null, ge($e.value, (F, te) => (i(), d("tr", { key: te }, [
              Fe.value && te === 0 ? (i(), d("th", {
                key: 0,
                class: r(Vt(ie())),
                style: J(Me({ key: "__selection", fixed: ie() })),
                rowspan: $e.value.length,
                scope: "col"
              }, [
                e.selectionType === "checkbox" && !e.hideSelectAll ? (i(), d("label", {
                  key: 0,
                  class: r(l(o).e("check"))
                }, [
                  T("input", {
                    type: "checkbox",
                    checked: Pa.value,
                    indeterminate: qs.value,
                    disabled: !lt.value.length,
                    "aria-label": "全选",
                    onChange: U[1] || (U[1] = (be) => Mn(be.target.checked))
                  }, null, 40, Qf)
                ], 2)) : V("", !0)
              ], 14, Gf)) : V("", !0),
              Ne.value && te === 0 ? (i(), d("th", {
                key: 1,
                class: r(Vt(pe())),
                style: J(Me({ key: "__expand", fixed: pe() })),
                rowspan: $e.value.length,
                scope: "col"
              }, null, 14, Jf)) : V("", !0),
              (i(!0), d(re, null, ge(F, (be) => {
                var We, Ot;
                return i(), d("th", {
                  key: be.column.key,
                  class: r(Da(be.column, _e(be.column))),
                  style: J(Xe(be.column)),
                  colspan: be.colSpan,
                  rowspan: be.rowSpan,
                  scope: "col",
                  onClick: (Dt) => a("header-click", be.column, Dt)
                }, [
                  T("div", {
                    class: r(l(o).e("th"))
                  }, [
                    be.isLeaf && (be.column.sortable || be.column.sorter) ? (i(), d("button", {
                      key: 0,
                      type: "button",
                      class: r(l(o).e("th-sort")),
                      onClick: ze((Dt) => js(be.column), ["stop"])
                    }, [
                      Y(z.$slots, `header-${be.column.key}`, {
                        column: be.column
                      }, () => [
                        xe(W(be.column.title ?? be.column.key), 1)
                      ]),
                      T("span", {
                        class: r(l(o).e("sort")),
                        "aria-hidden": "true"
                      }, [
                        T("i", {
                          class: r(l(o).is("on", Tn(be.column, "ascend")))
                        }, null, 2),
                        T("i", {
                          class: r(l(o).is("on", Tn(be.column, "descend")))
                        }, null, 2)
                      ], 2)
                    ], 10, e1)) : (i(), d("span", {
                      key: 1,
                      class: r(l(o).e("th-text"))
                    }, [
                      Y(z.$slots, `header-${be.column.key}`, {
                        column: be.column
                      }, () => [
                        xe(W(be.column.title ?? be.column.key), 1)
                      ])
                    ], 2)),
                    be.isLeaf && ((We = be.column.filters) != null && We.length) ? (i(), d("div", {
                      key: 2,
                      class: r(l(o).e("filter")),
                      "data-filter-key": be.column.key
                    }, [
                      T("button", {
                        type: "button",
                        class: r([l(o).e("filter-btn"), l(o).is("active", !!((Ot = fe.value[be.column.key]) != null && Ot.length) || S.value === be.column.key)]),
                        "aria-label": "筛选",
                        onClick: ze((Dt) => Gs(be.column, Dt), ["stop"])
                      }, [
                        ce(ne, {
                          name: "filter",
                          size: 13
                        })
                      ], 10, a1)
                    ], 10, t1)) : V("", !0),
                    be.isLeaf && be.column.resizable ? (i(), d("i", {
                      key: 3,
                      class: r(l(o).e("resize")),
                      onMousedown: ze((Dt) => io(be.column, Dt), ["stop"])
                    }, null, 42, n1)) : V("", !0)
                  ], 2)
                ], 14, _f);
              }), 128))
            ]))), 128))
          ], 2)) : V("", !0),
          T("tbody", {
            class: r(l(o).e("body"))
          }, [
            xt.value && ft.value.padTop ? (i(), d("tr", l1, [
              T("td", {
                colspan: Math.max(Ee.value, 1),
                style: J({ height: `${ft.value.padTop}px`, padding: 0, border: 0 })
              }, null, 12, s1)
            ])) : V("", !0),
            lt.value.length ? V("", !0) : (i(), d("tr", o1, [
              T("td", {
                class: r(l(o).e("empty")),
                colspan: Math.max(Ee.value, 1)
              }, [
                Y(z.$slots, "empty", {}, () => [
                  xe(W(e.emptyText), 1)
                ])
              ], 10, r1)
            ])),
            (i(!0), d(re, null, ge(Ra.value, (F) => (i(), d(re, {
              key: F.key
            }, [
              T("tr", {
                class: r([
                  l(o).is("selected", wt(F.key)),
                  l(o).is("current", Ys(F)),
                  typeof e.rowClassName == "function" ? e.rowClassName(F.row, F.sourceIndex) : e.rowClassName
                ]),
                onClick: (te) => to(F, te),
                onDblclick: (te) => a("row-dblclick", F.row, te),
                onContextmenu: (te) => a("row-contextmenu", F.row, te)
              }, [
                Fe.value ? (i(), d("td", {
                  key: 0,
                  class: r(Vt(ie())),
                  style: J(Me({ key: "__selection", fixed: ie() }))
                }, [
                  T("label", {
                    class: r(l(o).e("check"))
                  }, [
                    T("input", {
                      type: e.selectionType,
                      checked: wt(F.key),
                      disabled: !Ea(F.row, F.sourceIndex),
                      "aria-label": `选择第 ${F.sourceIndex + 1} 行`,
                      onClick: U[2] || (U[2] = ze(() => {
                      }, ["stop"])),
                      onChange: (te) => $n(F.row, F.sourceIndex, te.target.checked)
                    }, null, 40, u1)
                  ], 2)
                ], 6)) : V("", !0),
                Ne.value ? (i(), d("td", {
                  key: 1,
                  class: r(Vt(pe())),
                  style: J(Me({ key: "__expand", fixed: pe() }))
                }, [
                  Bn(F.row) ? (i(), d("button", {
                    key: 0,
                    type: "button",
                    class: r([l(o).e("expand"), l(o).is("open", Lt(F.key))]),
                    "aria-label": Lt(F.key) ? "收起" : "展开",
                    onClick: ze((te) => Xa(F.row, F.sourceIndex), ["stop"])
                  }, [
                    ce(ne, {
                      name: "chevron-right",
                      size: 14
                    })
                  ], 10, c1)) : V("", !0)
                ], 6)) : V("", !0),
                (i(!0), d(re, null, ge(le.value, (te, be) => (i(), d(re, {
                  key: te.key
                }, [
                  oa(F.row, te, F.sourceIndex, ra(be)).rowspan && oa(F.row, te, F.sourceIndex, ra(be)).colspan ? (i(), d("td", {
                    key: 0,
                    class: r(Da(te, Bt(te))),
                    style: J(Xe(te)),
                    rowspan: oa(F.row, te, F.sourceIndex, ra(be)).rowspan,
                    colspan: oa(F.row, te, F.sourceIndex, ra(be)).colspan,
                    onClick: (We) => a("cell-click", F.row, te, We)
                  }, [
                    An.value === te.key && F.hasChildren ? (i(), d("button", {
                      key: 0,
                      type: "button",
                      class: r([l(o).e("tree"), l(o).is("open", F.treeExpanded)]),
                      style: J({ marginLeft: `${F.depth * e.indentSize}px` }),
                      "aria-label": F.treeExpanded ? "收起" : "展开",
                      onClick: ze((We) => eo(F), ["stop"])
                    }, [
                      ce(ne, {
                        name: "chevron-right",
                        size: 14
                      })
                    ], 14, f1)) : An.value === te.key && F.depth ? (i(), d("span", {
                      key: 1,
                      class: r(l(o).e("tree-gap")),
                      style: J({ marginLeft: `${F.depth * e.indentSize}px` })
                    }, null, 6)) : V("", !0),
                    Ns(te) ? (i(), ae(rn, {
                      key: 2,
                      content: String(Ia(F.row, te, F.sourceIndex))
                    }, {
                      default: Ce(() => [
                        T("span", {
                          class: r(l(o).e("ellipsis"))
                        }, [
                          Y(z.$slots, te.key, {
                            row: F.row,
                            index: F.sourceIndex,
                            column: te
                          }, () => [
                            xe(W(Ia(F.row, te, F.sourceIndex)), 1)
                          ])
                        ], 2)
                      ]),
                      _: 2
                    }, 1032, ["content"])) : Y(z.$slots, te.key, {
                      row: F.row,
                      index: F.sourceIndex,
                      column: te
                    }, () => [
                      q(te) && kn(te, F.row, F.sourceIndex).length ? (i(), d("div", {
                        key: 0,
                        class: r(l(o).e("actions"))
                      }, [
                        (i(!0), d(re, null, ge(kn(te, F.row, F.sourceIndex), (We) => (i(), ae(rn, {
                          key: Ws(We),
                          content: We.label
                        }, {
                          default: Ce(() => [
                            T("button", {
                              type: "button",
                              class: r([l(o).e("action-btn"), l(o).is("danger", We.type === "danger")]),
                              "aria-label": We.label,
                              disabled: xn(We, F.row, F.sourceIndex),
                              onClick: ze((Ot) => Ks(We, F.row, F.sourceIndex), ["stop"])
                            }, [
                              ce(ne, {
                                name: l(vl)(We.icon),
                                size: 16
                              }, null, 8, ["name"])
                            ], 10, v1)
                          ]),
                          _: 2
                        }, 1032, ["content"]))), 128))
                      ], 2)) : (i(), d(re, { key: 1 }, [
                        xe(W(Ia(F.row, te, F.sourceIndex)), 1)
                      ], 64))
                    ], void 0, 3)
                  ], 14, d1)) : V("", !0)
                ], 64))), 128))
              ], 42, i1),
              Ne.value && Lt(F.key) ? (i(), d("tr", {
                key: 0,
                class: r(l(o).e("expand-row"))
              }, [
                T("td", {
                  class: r(l(o).e("expand-cell")),
                  colspan: Math.max(Ee.value, 1)
                }, [
                  Y(z.$slots, "expand", {
                    row: F.row,
                    index: F.sourceIndex
                  })
                ], 10, p1)
              ], 2)) : V("", !0)
            ], 64))), 128)),
            xt.value && ft.value.padBottom ? (i(), d("tr", h1, [
              T("td", {
                colspan: Math.max(Ee.value, 1),
                style: J({ height: `${ft.value.padBottom}px`, padding: 0, border: 0 })
              }, null, 12, m1)
            ])) : V("", !0)
          ], 2),
          e.showSummary && lt.value.length ? (i(), d("tfoot", {
            key: 1,
            class: r(l(o).e("foot"))
          }, [
            T("tr", null, [
              Fe.value ? (i(), d("td", {
                key: 0,
                class: r(Vt(ie())),
                style: J(Me({ key: "__selection", fixed: ie() }))
              }, null, 6)) : V("", !0),
              Ne.value ? (i(), d("td", {
                key: 1,
                class: r(Vt(pe())),
                style: J(Me({ key: "__expand", fixed: pe() }))
              }, null, 6)) : V("", !0),
              (i(!0), d(re, null, ge(ao(), (F, te) => {
                var be;
                return i(), d("td", {
                  key: ((be = le.value[te]) == null ? void 0 : be.key) ?? te,
                  class: r(Da(le.value[te] ?? { key: String(te) }, Bt(le.value[te] ?? {}))),
                  style: J(le.value[te] ? Xe(le.value[te]) : void 0)
                }, [
                  Y(z.$slots, "summary", {
                    index: te,
                    column: le.value[te],
                    value: F
                  }, () => [
                    xe(W(F), 1)
                  ])
                ], 6);
              }), 128))
            ])
          ], 2)) : V("", !0)
        ], 6)
      ], 38),
      At.value ? (i(), d("div", {
        key: 1,
        ref_key: "filterPanelRef",
        ref: p,
        class: r([l(o).e("panel"), l(o).e("filter-panel")]),
        style: J({ top: `${w.value.top}px`, left: `${w.value.left}px` }),
        onClick: U[5] || (U[5] = ze(() => {
        }, ["stop"]))
      }, [
        (i(!0), d(re, null, ge(At.value.filters, (F) => (i(), d("label", {
          key: String(F.value),
          class: r(l(o).e("panel-item"))
        }, [
          T("input", {
            type: At.value.filterMultiple === !1 ? "radio" : "checkbox",
            checked: X.value.includes(F.value),
            onChange: (te) => _s(F.value, At.value.filterMultiple !== !1)
          }, null, 40, g1),
          T("span", null, W(F.text), 1)
        ], 2))), 128)),
        T("div", {
          class: r(l(o).e("filter-actions"))
        }, [
          T("button", {
            type: "button",
            onClick: U[3] || (U[3] = (F) => Js(At.value))
          }, "重置"),
          T("button", {
            type: "button",
            class: "is-primary",
            onClick: U[4] || (U[4] = (F) => Qs(At.value))
          }, "确定")
        ], 2)
      ], 6)) : V("", !0),
      z.$slots.footer ? (i(), d("div", {
        key: 2,
        class: r(l(o).e("footer"))
      }, [
        Y(z.$slots, "footer")
      ], 2)) : V("", !0),
      Ae.value ? (i(), ae(As, {
        key: 3,
        class: r(l(o).e("pager")),
        current: Je.value,
        "page-size": me.value,
        total: kt.value,
        "page-size-options": Ae.value.pageSizeOptions,
        "show-size-changer": Ae.value.showSizeChanger !== !1,
        "show-quick-jumper": Ae.value.showQuickJumper,
        "show-total": Ae.value.showTotal !== !1,
        "hide-on-single-page": Ae.value.hideOnSinglePage,
        simple: Ae.value.simple,
        disabled: Ae.value.disabled,
        size: oe.value,
        onChange: ro
      }, null, 8, ["class", "current", "page-size", "total", "page-size-options", "show-size-changer", "show-quick-jumper", "show-total", "hide-on-single-page", "simple", "disabled", "size"])) : V("", !0),
      e.loading ? (i(), d("div", {
        key: 4,
        class: r(l(o).e("loading")),
        "aria-busy": "true"
      }, [
        ce(ne, {
          name: "loading",
          spin: "",
          size: 22
        })
      ], 2)) : V("", !0)
    ], 2));
  }
}), b1 = ["onClick"], k1 = /* @__PURE__ */ ee({
  name: "XfMessageHost",
  __name: "MessageHost",
  props: {
    messages: {}
  },
  emits: ["close"],
  setup(e, { emit: s }) {
    const t = s, n = se("message");
    function a(o) {
      return o.icon ? o.icon : o.type === "success" ? "success" : o.type === "warning" ? "warning" : o.type === "danger" ? "error" : "info";
    }
    return (o, u) => (i(), d("div", {
      class: r(l(n).b())
    }, [
      ce(wl, {
        name: l(n).b(),
        tag: "div",
        class: r(l(n).e("list"))
      }, {
        default: Ce(() => [
          (i(!0), d(re, null, ge(e.messages, (f) => (i(), d("div", {
            key: f.id,
            class: r([l(n).e("item"), l(n).em("item", f.type)]),
            style: J(f.color ? { color: f.color } : void 0),
            role: "status"
          }, [
            ce(ne, {
              name: a(f),
              size: 16
            }, null, 8, ["name"]),
            T("span", {
              class: r(l(n).e("content"))
            }, W(f.content), 3),
            f.closable ? (i(), d("button", {
              key: 0,
              type: "button",
              class: r(l(n).e("close")),
              "aria-label": "关闭",
              onClick: (v) => t("close", f.id)
            }, [
              ce(ne, {
                name: "close",
                size: 12
              })
            ], 10, b1)) : V("", !0)
          ], 6))), 128))
        ]),
        _: 1
      }, 8, ["name", "class"])
    ], 2));
  }
}), ea = yt({ list: [] }), Sa = /* @__PURE__ */ new Map();
let x1 = 0, ml = !1;
function w1() {
  if (ml || typeof document > "u") return;
  const e = document.createElement("div");
  document.body.appendChild(e), vn({
    setup() {
      return () => pn(k1, {
        messages: ea.list,
        onClose: yn
      });
    }
  }).mount(e), ml = !0;
}
function Is(e) {
  const s = Sa.get(e);
  s && (window.clearTimeout(s), Sa.delete(e));
}
function yn(e) {
  Is(e);
  const s = ea.list.findIndex((t) => t.id === e);
  s >= 0 && ea.list.splice(s, 1);
}
function cn(e) {
  w1();
  const s = typeof e == "string" ? { content: e } : e, t = s.duration ?? 3e3, n = ++x1, a = {
    id: n,
    type: s.type ?? "info",
    content: s.content,
    duration: t,
    closable: s.closable ?? t === 0,
    icon: s.icon,
    color: s.color
  };
  return ea.list.push(a), t > 0 && Sa.set(
    n,
    window.setTimeout(() => yn(n), t)
  ), n;
}
function ha(e) {
  return (s, t) => cn(typeof s == "string" ? t === void 0 ? { type: e, content: s } : { type: e, content: s, duration: t } : { ...s, type: e });
}
const Es = {
  open: cn,
  info: ha("info"),
  success: ha("success"),
  warning: ha("warning"),
  danger: ha("danger"),
  close: yn,
  closeAll() {
    for (const e of Sa.keys()) Is(e);
    ea.list.splice(0);
  }
}, X1 = Es, $1 = ["aria-live"], M1 = ["onClick"], C1 = ["onClick"], z1 = /* @__PURE__ */ ee({
  name: "XfNotificationHost",
  __name: "NotificationHost",
  props: {
    items: {}
  },
  emits: ["close", "click"],
  setup(e, { emit: s }) {
    const t = e, n = s, a = se("notification"), o = [
      "top-right",
      "top-left",
      "bottom-right",
      "bottom-left"
    ], u = c(() => o.map((v) => {
      const h = t.items.filter((p) => p.placement === v), m = v.startsWith("top") ? [...h].reverse() : h;
      return { placement: v, items: m };
    }).filter((v) => v.items.length > 0));
    function f(v) {
      return v.icon ? v.icon : v.type === "success" ? "success" : v.type === "warning" ? "warning" : v.type === "danger" ? "error" : "info";
    }
    return (v, h) => (i(!0), d(re, null, ge(u.value, (m) => (i(), d("div", {
      key: m.placement,
      class: r([l(a).b(), l(a).m(m.placement)]),
      "aria-live": m.placement.startsWith("top") ? "polite" : void 0
    }, [
      ce(wl, {
        name: l(a).b()
      }, {
        default: Ce(() => [
          (i(!0), d(re, null, ge(m.items, (p) => (i(), d("div", {
            key: p.id,
            class: r([l(a).e("item"), l(a).em("item", p.type)]),
            role: "alert",
            onClick: (M) => n("click", p)
          }, [
            ce(ne, {
              class: r(l(a).e("icon")),
              name: f(p),
              size: 18
            }, null, 8, ["class", "name"]),
            T("div", {
              class: r(l(a).e("main"))
            }, [
              p.title ? (i(), d("div", {
                key: 0,
                class: r(l(a).e("title"))
              }, W(p.title), 3)) : V("", !0),
              T("div", {
                class: r([l(a).e("content"), l(a).is("plain", !p.title)])
              }, W(p.content), 3)
            ], 2),
            p.closable ? (i(), d("button", {
              key: 0,
              type: "button",
              class: r(l(a).e("close")),
              "aria-label": "关闭",
              onClick: ze((M) => n("close", p.id), ["stop"])
            }, [
              ce(ne, {
                name: "close",
                size: 12
              })
            ], 10, C1)) : V("", !0)
          ], 10, M1))), 128))
        ]),
        _: 2
      }, 1032, ["name"])
    ], 10, $1))), 128));
  }
}), ta = yt({ list: [] }), Ta = /* @__PURE__ */ new Map();
let S1 = 0, gl = !1;
function T1() {
  if (gl || typeof document > "u") return;
  const e = document.createElement("div");
  document.body.appendChild(e), vn({
    setup() {
      return () => pn(z1, {
        items: ta.list,
        onClose: bn,
        onClick: (s) => {
          var t;
          return (t = s.onClick) == null ? void 0 : t.call(s, s.id);
        }
      });
    }
  }).mount(e), gl = !0;
}
function Ps(e) {
  const s = Ta.get(e);
  s && (window.clearTimeout(s), Ta.delete(e));
}
function bn(e) {
  Ps(e);
  const s = ta.list.findIndex((t) => t.id === e);
  s >= 0 && ta.list.splice(s, 1);
}
function dn(e) {
  T1();
  const s = typeof e == "string" ? { content: e } : e, t = s.duration ?? 4500, n = ++S1, a = {
    id: n,
    title: s.title,
    content: s.content,
    type: s.type ?? "info",
    duration: t,
    closable: s.closable ?? !0,
    placement: s.placement ?? "top-right",
    icon: s.icon,
    onClick: s.onClick
  };
  return ta.list.push(a), t > 0 && Ta.set(
    n,
    window.setTimeout(() => bn(n), t)
  ), n;
}
function ma(e) {
  return (s, t) => dn(typeof s == "string" ? t === void 0 ? { type: e, content: s } : { type: e, content: s, title: t } : { ...s, type: e });
}
const Xs = {
  open: dn,
  info: ma("info"),
  success: ma("success"),
  warning: ma("warning"),
  danger: ma("danger"),
  close: bn,
  closeAll() {
    for (const e of Ta.keys()) Ps(e);
    ta.list.splice(0);
  }
}, H1 = Xs;
function B1(e) {
  return e === "success" ? "success" : e === "warning" ? "warning" : e === "danger" ? "error" : "info";
}
const V1 = { class: "xf-confirm__content" }, A1 = /* @__PURE__ */ ee({
  name: "XfConfirmHost",
  __name: "ConfirmHost",
  props: {
    modelValue: { type: Boolean },
    options: {}
  },
  emits: ["update:modelValue", "ok", "cancel", "close"],
  setup(e, { emit: s }) {
    const t = e, n = s, { t: a } = Tt(), o = c(() => t.options.title ?? (t.options.showCancel === !1 ? a("confirm.alertTitle") : a("confirm.title"))), u = c(() => t.options.okText ?? a("modal.ok")), f = c(() => t.options.cancelText ?? a("modal.cancel"));
    return (v, h) => (i(), ae($s, {
      "model-value": e.modelValue,
      title: o.value,
      icon: l(B1)(e.options.type),
      "ok-text": u.value,
      "cancel-text": f.value,
      "ok-type": e.options.okType ?? (e.options.type === "danger" ? "danger" : "primary"),
      "show-cancel": e.options.showCancel !== !1,
      closable: e.options.closable !== !1,
      size: "sm",
      footer: "",
      align: "center",
      "onUpdate:modelValue": h[0] || (h[0] = (m) => n("update:modelValue", m)),
      onOk: h[1] || (h[1] = (m) => n("ok")),
      onCancel: h[2] || (h[2] = (m) => n("cancel")),
      onClose: h[3] || (h[3] = (m) => n("close"))
    }, {
      default: Ce(() => [
        T("p", V1, W(e.options.content), 1)
      ]),
      _: 1
    }, 8, ["model-value", "title", "icon", "ok-text", "cancel-text", "ok-type", "show-cancel", "closable"]));
  }
}), Ht = yt({
  open: !1,
  options: {}
}), fn = [];
let Mt = null, yl = !1;
function L1() {
  if (yl || typeof document > "u") return;
  const e = document.createElement("div");
  document.body.appendChild(e), vn({
    setup() {
      return () => pn(A1, {
        modelValue: Ht.open,
        options: Ht.options,
        "onUpdate:modelValue": (s) => {
          s || ga(!1);
        },
        onOk: () => ga(!0),
        onCancel: () => ga(!1),
        onClose: () => ga(!1)
      });
    }
  }).mount(e), yl = !0;
}
function Hs() {
  Mt || !fn.length || (Mt = fn.shift() ?? null, Mt && (Ht.options = Mt.options, Ht.open = !0));
}
function ga(e) {
  if (!Mt) {
    Ht.open = !1;
    return;
  }
  Ht.open = !1, Mt.resolve(e), Mt = null, window.setTimeout(Hs, 80);
}
function Pt(e) {
  L1();
  const s = typeof e == "string" ? { content: e } : e;
  return new Promise((t) => {
    fn.push({ options: s, resolve: t }), Hs();
  });
}
const Fs = {
  open: Pt,
  info: (e, s) => Pt({ content: e, title: s, type: "info" }),
  success: (e, s) => Pt({ content: e, title: s, type: "success" }),
  warning: (e, s) => Pt({ content: e, title: s, type: "warning" }),
  danger: (e, s) => Pt({ content: e, title: s, type: "danger", okType: "danger" }),
  alert: (e, s) => Pt({ content: e, title: s, showCancel: !1, type: "info" })
}, F1 = Fs, R1 = [
  Ro,
  St,
  ne,
  Ko,
  dc,
  mc,
  gc,
  bc,
  kc,
  Bc,
  Vc,
  Dc,
  Ic,
  Xc,
  Nc,
  Jl,
  Kc,
  qc,
  Uc,
  jc,
  Zc,
  Jc,
  sd,
  ns,
  ls,
  as,
  ts,
  od,
  dd,
  ka,
  kd,
  wd,
  zd,
  is,
  Bd,
  cs,
  us,
  Rd,
  fs,
  Pd,
  Hd,
  on,
  $s,
  Ud,
  jd,
  af,
  nf,
  sf,
  rf,
  rn,
  uf,
  Cf,
  As,
  y1,
  qo,
  Zo,
  Go,
  Jo,
  tr,
  sr,
  cr,
  vr,
  gr,
  br,
  Mr,
  Tl,
  zr,
  Vl,
  Tr,
  Lr,
  Ir,
  Hr,
  Kr,
  Qr,
  ei,
  ui,
  fi,
  Fi,
  Ki,
  ru,
  uu,
  cu,
  mu,
  _a,
  ku,
  xu,
  Su,
  Tu,
  Ru,
  Pu,
  Wu,
  Yu,
  qu,
  Uu,
  Qu,
  Ju,
  nc,
  sc,
  oc,
  rc,
  uc,
  Kl,
  cc
], N1 = {
  install(e) {
    for (const s of R1)
      e.component(s.name, s);
    e.config.globalProperties.$message = Es, e.config.globalProperties.$notification = Xs, e.config.globalProperties.$confirm = Fs;
  }
};
export {
  Xt as XF_BREAKPOINTS,
  Jn as XF_BREAKPOINT_MIN,
  E1 as XF_THEME_TRANSITIONS,
  cf as XF_THEME_TRANSITION_META,
  Jl as XfAffix,
  jd as XfAlert,
  Rd as XfAnchor,
  fs as XfAnchorLink,
  ei as XfAutoComplete,
  uu as XfAvatar,
  cu as XfAvatarGroup,
  uf as XfBackTop,
  ku as XfBadge,
  dd as XfBreadcrumb,
  ka as XfBreadcrumbItem,
  St as XfButton,
  ru as XfCalendar,
  xu as XfCard,
  nc as XfCarousel,
  sc as XfCarouselItem,
  Kr as XfCascader,
  Tl as XfCheckbox,
  zr as XfCheckboxGroup,
  Vc as XfCol,
  rc as XfCollapse,
  uc as XfCollapseItem,
  Hr as XfColorPicker,
  Ro as XfConfigProvider,
  F1 as XfConfirm,
  Zc as XfContent,
  Tu as XfCountdown,
  Fi as XfDatePicker,
  Wu as XfDescriptions,
  Yu as XfDescriptionsItem,
  bc as XfDivider,
  Ud as XfDrawer,
  Bd as XfDropdown,
  us as XfDropdownItem,
  cs as XfDropdownMenu,
  oc as XfEmpty,
  Dc as XfFlex,
  Ic as XfFlexItem,
  jc as XfFooter,
  Go as XfForm,
  Jo as XfFormItem,
  Uc as XfHeader,
  ne as XfIcon,
  mu as XfImage,
  tr as XfInput,
  sr as XfInputNumber,
  cr as XfInputTag,
  qc as XfLayout,
  Ko as XfLink,
  qu as XfList,
  Uu as XfListItem,
  fi as XfMentions,
  sd as XfMenu,
  ts as XfMenuDivider,
  as as XfMenuGroup,
  ns as XfMenuItem,
  X1 as XfMessage,
  $s as XfModal,
  od as XfNavbar,
  H1 as XfNotification,
  vr as XfOtpInput,
  Pd as XfOverlay,
  As as XfPagination,
  gc as XfParagraph,
  cc as XfPopconfirm,
  Kl as XfPopover,
  af as XfProgress,
  gr as XfQrcode,
  Vl as XfRadio,
  Tr as XfRadioGroup,
  Ir as XfRate,
  nf as XfResult,
  Bc as XfRow,
  Kc as XfScrollbar,
  Pu as XfSegmented,
  Mr as XfSelect,
  Jc as XfSider,
  Ju as XfSkeleton,
  Zo as XfSlider,
  kc as XfSpace,
  sf as XfSpin,
  Xc as XfSplitter,
  Nc as XfSplitterPanel,
  Su as XfStatistic,
  is as XfStep,
  zd as XfSteps,
  ls as XfSubMenu,
  qo as XfSwitch,
  wd as XfTabPane,
  y1 as XfTable,
  kd as XfTabs,
  _a as XfTag,
  mc as XfText,
  br as XfTextarea,
  Cf as XfThemeToggle,
  Ki as XfTimePicker,
  Hd as XfTimeline,
  on as XfTimelineItem,
  dc as XfTitle,
  rn as XfTooltip,
  rf as XfTour,
  ui as XfTransfer,
  Qu as XfTree,
  Qr as XfTreeSelect,
  Lr as XfUpload,
  Ru as XfWatermark,
  N1 as XfzhUI,
  Qa as applyTheme,
  Fs as confirm,
  mf as currentTheme,
  N1 as default,
  To as en,
  Es as message,
  Xs as notification,
  gf as oppositeTheme,
  I1 as parseHolidays,
  Vo as resolveLocale,
  hn as resolveTheme,
  P1 as themeTransitionKeyframes,
  $f as transitionTheme,
  gn as useBreakpoint,
  Qe as useConfig,
  Tt as useLocale,
  se as useNamespace,
  tt as useZIndex,
  wa as zhCN
};
