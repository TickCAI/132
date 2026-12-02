/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: src/inline/index-01.js
 * 中文文案: 原尺寸重连看门狗, ;
    } /* 新图/复用节点 → 重置计数 * /
    var n = parseInt(img.datase, 仍是本元素最新一轮排程 + 仍指向这次失败的地址 + 仍处于失败态
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  var MAX = 2;
  var DELAY = 700;
  window.addEventListener("error", function (e) {
    var img = e && e.target;
    if (!img || img.tagName !== "IMG") {
      return;
    }
    /* 剧照由详情页唯一的、带并发预算与状态分类的加载控制器负责。
       这里必须跳过，避免全局 cache-bust 重试与剧照控制器叠加成两套重试策略。 */
    if (img.classList && (img.classList.contains("pw-detail-still-img") || img.classList.contains("pw-stills-lightbox-img"))) {
      return;
    }
    /* [herologo-20261007 ①] 空/缺失 src(及解析后等于页面自身地址)不是图片请求失败 → 不接管, 业务 onerror 照常执行。 */
    var cur = img.src || "";
    var _rawSrc = img.getAttribute("src");
    if (!_rawSrc || !_rawSrc.trim() || cur.split("#")[0] === String(document.baseURI || location.href).split("#")[0]) {
      return;
    }
    var curKey = cur.replace(/[?&]_pwr=[^&]*/, ""); /* 去掉自身 cache-buster 还原真实 URL(两个自愈标记与重试计数共用) */
    /* [闭环修复·L1·TMDB自愈] 直连 TMDB 图床失败 → 改走本地 /tmdbimg 代理重试一次(优先于下方 pwDetailBackdropImg 跳过 / _pwr 重试)。
       healed 标记 + normalize 对已代理URL返回同值 → 防循环; 非TMDB(_fx===cur)不接管 → 走原逻辑(零回归)。
       [herologo-20261007 ③] 标记值 = 自愈到的地址: 仅该地址自身(含其 _pwr 重试)再失败才不再自愈; 换成别的图后失败可再次自愈。 */
    if (img.dataset.polarisTmdbHealed !== curKey) {
      var _fx = window.__polarisNormalizeTmdbImg ? window.__polarisNormalizeTmdbImg(cur) : cur;
      if (_fx && _fx !== cur) {
        img.dataset.polarisTmdbHealed = _fx;
        e.stopImmediatePropagation();
        if (e.preventDefault) {
          e.preventDefault();
        }
        try {
          img.src = _fx;
        } catch (_e) {}
        return;
      }
    }
    /* [B16·imgcache旧端口自愈] 影视库图片 (/imgcache?url=...) 若 src 还是上一会话残留的旧本地端口
       (如二次实例时期写入缓存的 127.0.0.1:19528), 用 _polarisImgProxy 重写为该上游所属图片池的当前端口重试一次([imgpool-20260907] 分池后端口按上游 origin 决定)。
       仅匹配 127.0.0.1/imgcache 形态 → 远程 URL/当前端口 URL 均不接管 (normalizeProxyUrl 对
       当前端口返回原值 → 不命中), healed 标记防循环, 行为与上方 TMDB 自愈完全同构([herologo-20261007 ③] 标记同样按地址记录)。 */
    if (img.dataset.polarisImgcacheHealed !== curKey && /^https?:\/\/127\.0\.0\.1:\d+\/imgcache/i.test(cur)) {
      var _icFx = window._polarisImgProxy && typeof window._polarisImgProxy.normalizeProxyUrl === "function" ? window._polarisImgProxy.normalizeProxyUrl(cur) : cur;
      if (_icFx && _icFx !== cur) {
        img.dataset.polarisImgcacheHealed = _icFx.replace(/[?&]_pwr=[^&]*/, "");
        e.stopImmediatePropagation();
        if (e.preventDefault) {
          e.preventDefault();
        }
        try {
          img.src = _icFx;
        } catch (_e2) {}
        return;
      }
    }
    if (img.id === "pwDetailBackdropImg") {
      return;
    } /* 背景大海报有专属"原尺寸重连看门狗"(09-poster-wall.js), 此处不接管, 避免双重重试 */
    if (!/^https?:\/\//i.test(cur)) {
      return;
    } /* 仅重试远程 http(s) 图片, 跳过 data:/blob:/占位(空 src 已由上方 ① 放行) */
    var base = curKey;
    if (img.dataset.pwBase !== base) {
      img.dataset.pwBase = base;
      img.dataset.pwRetry = "0";
    } /* 新图/复用节点 → 重置计数 */
    var n = parseInt(img.dataset.pwRetry || "0", 10);
    if (n >= MAX) {
      return;
    } /* 重试用尽 → 放行, 让原 onerror 占位逻辑执行 */
    e.stopImmediatePropagation(); /* 重试期间拦下原 onerror, 避免提前置占位 */
    img.dataset.pwRetry = String(n + 1);
    var sep = base.indexOf("?") >= 0 ? "&" : "?";
    var tok = img.__pwRetryTok = (img.__pwRetryTok || 0) + 1; /* [herologo-20261007 ②] 本元素最新一轮重试排程号 */
    setTimeout(function () {
      /* [herologo-20261007 ②] 仅当"仍是本元素最新一轮排程 + 仍指向这次失败的地址 + 仍处于失败态"才重试;
         否则业务已接手(换了别的图 / 已出图 / 正在重新加载), 绝不覆盖。 */
      if (img.__pwRetryTok !== tok || img.src !== cur || !img.complete || img.naturalWidth > 0) {
        return;
      }
      try {
        img.src = base + sep + "_pwr=" + (n + 1) + "_" + Date.now();
      } catch (_e) {}
    }, DELAY * (n + 1));
  }, true);
})();