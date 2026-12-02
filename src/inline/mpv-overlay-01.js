/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: src/inline/mpv-overlay-01.js
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
/* [BUG5-B·覆盖层图片重试 2026-06] 覆盖层(独立窗口)此前无任何图片重连守卫:剧集卡 emby/TMDB 缩略图
   一次连接失败(图床实测 ~5-10% TCP/TLS 抖动)即走内联 onerror 链(emby→TMDB→隐藏),无重连 → 海报时有时无。
   此处全局(capture)捕获 <img> error:失败多属瞬时,自动重连最多 2 次(指数退避 + cache-bust 强制新连接);
   重试期间拦下原内联 onerror(避免提前切兜底/隐藏);重试用尽才放行,由各自既有 onerror 链继续处理。
   与主窗 index.html 同构,用独立 dataset 键(ovBase/ovRetry),纯增量,不改任何现有 onerror/渲染代码。 */
(function () {
  var MAX = 2;
  var DELAY = 700;
  window.addEventListener("error", function (e) {
    var img = e && e.target;
    if (!img || img.tagName !== "IMG") {
      return;
    } /* 只处理 <img> 资源错误,JS 错误放行给调试日志 */
    var cur = img.src || "";
    if (!/^https?:\/\//i.test(cur)) {
      return;
    } /* 仅重试远程 http(s) 图,跳过 data:/blob:/空 */
    var base = cur.replace(/[?&]_ovr=[^&]*/, ""); /* 去掉自身 cache-buster 还原真实 URL */
    if (img.dataset.ovBase !== base) {
      img.dataset.ovBase = base;
      img.dataset.ovRetry = "0";
    } /* 新图/换源(emby→TMDB)→ 重置计数 */
    var n = parseInt(img.dataset.ovRetry || "0", 10);
    if (n >= MAX) {
      return;
    } /* 重试用尽 → 放行,让原 onerror 链(emby→TMDB→隐藏)执行 */
    e.stopImmediatePropagation(); /* 重试期间拦下原 onerror,避免提前置兜底 */
    img.dataset.ovRetry = String(n + 1);
    var sep = base.indexOf("?") >= 0 ? "&" : "?";
    setTimeout(function () {
      try {
        img.src = base + sep + "_ovr=" + (n + 1) + "_" + Date.now();
      } catch (_e) {}
    }, DELAY * (n + 1));
  }, true);
})();