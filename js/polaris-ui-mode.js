/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/polaris-ui-mode.js
 * 全局导出: __POLARIS_UI_MODE_LOADED__, __polarisUIMode__
 * DOM 锚点: #settingUIModeVal
 * 中文文案: UI 性能模式 CSS 规则, - ultra（极致）：不做任何限制，100% 原样视觉, - balanced（平衡，默认）：默认全局 paused + 精确白名单保留功能动画, - performance（性能）：全部 animation + transition 关闭, 装饰类 infinite 动画元素\, 交互效果\, 看不见的元素不跑动画\, 减少动效\, [UIMode] style 注入失败:, [UIMode] 已切换到:, 旗舰, 极致
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  if (window.__POLARIS_UI_MODE_LOADED__) {
    return;
  }
  window.__POLARIS_UI_MODE_LOADED__ = true;
  var _0x377550 = "cinema_ui_mode";
  var _0x5b1f24 = ["ultra", "balanced", "performance"];
  var _0xe571c6 = "balanced";
  try {
    var _0x15c59f = document.createElement("style");
    _0x15c59f.id = "__polaris_ui_mode_style__";
    _0x15c59f.textContent = ["/* ================================================================", "   UI 性能模式 CSS 规则", "   - ultra（极致）：不做任何限制，100% 原样视觉", "   - balanced（平衡，默认）：默认全局 paused + 精确白名单保留功能动画", "   - performance（性能）：全部 animation + transition 关闭", "   ================================================================ */", "", "/* ---- 平衡模式（Balanced，默认）：精确黑名单 ---- */", "/* 策略：只暂停明确的\"装饰类 infinite 动画元素\"，不影响任何一次性动画和功能动画 */", "/* 这样详情页、菜单、toast、面板等所有 fadeIn/slideIn 一次性动画完全不受影响 */", "", "/* 装饰类 infinite 动画元素（16 个精确选择器）*/", "body.ui-mode-balanced .app-container.style-ios-v1 .player-stage::before,", "body.ui-mode-balanced .pw-detail-backdrop-fixed.is-glass-fallback::before,", "body.ui-mode-balanced .pw-detail-poster-fallback:not(.is-error)::after,", "body.ui-mode-balanced .pw-sim-skel-card::after,", "body.ui-mode-balanced .cl-ambient-flow,", "body.ui-mode-balanced .v10-blob,", "body.ui-mode-balanced .v10-hero-title,", "body.ui-mode-balanced .v10-update-badge,", "body.ui-mode-balanced .v10-is-pro .v10-apple-pro-badge,", "body.ui-mode-balanced .v10-home-blob,", "body.ui-mode-balanced .v10-home-hero-title,", "body.ui-mode-balanced .pw-mascot-eye-anim,", "body.ui-mode-balanced .v10-home-card-update-dot,", "body.ui-mode-balanced .cos-blob,", "body.ui-mode-balanced .pw-poster-glow,", "/* [GPU-B5 2026-06-12] 黑名单补漏 3 项 (GPU 审查实锤的漏网常驻动画):", "   1. .pw-brand svg circle — logo pw-breathe 呼吸 (index.html 内联 style 动画, 全页面常驻,", "      任何一个不停的 infinite 动画都让整窗合成器保持满帧率提交 → 它是主窗永不休眠的心跳源;", "      stylesheet !important 可覆盖内联非 important 声明)", "   2. .pw-detail-backdrop-img.is-loaded — ken-burns 40s 漂移, 在 backdrop-filter 链底下", "      逐帧带动上方全部毛玻璃重采样 (原仅 performance 档 P6-1 禁用)", "   3. img.pw-lazy — 骨架 shimmer 为 background-position 动画 (repaint 型逐帧重绘,", "      海报墙加载期几十张并发; 原仅 performance 档暂停)", "   ultra 档三者均保持原样运行, 视觉零变化。*/", "body.ui-mode-balanced .pw-brand svg circle,", "body.ui-mode-balanced .pw-detail-backdrop-img.is-loaded,", "body.ui-mode-balanced img.pw-lazy {", "  animation-play-state: paused !important;", "}", "", "/* hover 容器时恢复其内部装饰动画（用户看到的地方动，看不到的地方停）*/", "body.ui-mode-balanced .pw-poster-card:hover .pw-poster-glow,", "body.ui-mode-balanced .pw-poster-card-page:hover .pw-poster-glow,", "body.ui-mode-balanced .v10-home-logo:hover .v10-home-blob {", "  animation-play-state: running !important;", "}", "", "/* ---- 极致模式（Ultra）：无损优化（视觉 100% 不变，只改渲染路径）---- */", "", "/* 1. 大型模糊装饰元素 → 独立 GPU 合成层（避免每帧 blur 触发父级重排）*/", "body.ui-mode-ultra .v10-blob,", "body.ui-mode-ultra .v10-home-blob,", "body.ui-mode-ultra .cos-blob {", "  will-change: transform;", "  contain: layout paint;", "  transform: translateZ(0);", "}", "", "/* 2. 装饰光效容器 → 渲染隔离（动画不影响父级计算）*/", "body.ui-mode-ultra .cl-ambient-flow,", "body.ui-mode-ultra .pw-poster-glow {", "  contain: paint;", "  will-change: transform, opacity;", "}", "", "/* 3. 海报墙卡片 → 视口外跳过渲染（content-visibility 扩展到海报墙）*/", "body.ui-mode-ultra .pw-poster-card,", "body.ui-mode-ultra .pw-poster-card-page {", "  content-visibility: auto;", "  contain-intrinsic-size: auto 280px;", "}", "", "/* 4. 装饰状态动画元素 → 提前声明 will-change（避免每帧提升合成层）*/", "body.ui-mode-ultra .pw-mascot-eye-anim,", "body.ui-mode-ultra .v10-hero-title,", "body.ui-mode-ultra .v10-home-hero-title,", "body.ui-mode-ultra .v10-is-pro .v10-apple-pro-badge,", "body.ui-mode-ultra .v10-update-badge {", "  will-change: transform, opacity;", "}", "", "/* 5. [megaopt7 需求2D] 极致模式 3A 级补强(视觉 100% 不变、保留全部 hover 交互, 仅改渲染路径):", "   继续观看/我的收藏·观看历史/云盘墙 卡片 → content-visibility 视口外跳过布局与绘制(与热门卡 .pw-poster-card 同款 3A 技术),", "   极致档下海报墙横滚/纵滚时 GPU/绘制大幅下降, 绝不动尺寸/布局(content-visibility 仅跳过离屏渲染)。 */", "body.ui-mode-ultra .pw-continue-card {", "  content-visibility: auto;", "  contain-intrinsic-size: auto 220px;", "}", "body.ui-mode-ultra .pw-mini-card {", "  content-visibility: auto;", "  contain-intrinsic-size: auto 300px;", "}", "body.ui-mode-ultra .lib-cloud-card {", "  content-visibility: auto;", "  contain-intrinsic-size: auto 300px;", "}", "", "/* ---- 性能模式（Performance）：精确黑名单 + 更激进 ---- */", "/* 策略：和平衡模式相同的安全策略（精确选择器 + animation-play-state: paused），", "   但比平衡模式多暂停骨架屏 shimmer，且 hover 时也不恢复装饰动画，CPU 占用更低。 */", "/* 绝对不使用 * 通配符、不使用 animation:none、不禁用 transition，", "   因此所有一次性 forwards 动画（详情页/菜单/toast/面板等 32+ 处）都会正常播放，", "   所有 UI 状态切换 transition（543 处）都会正常过渡，彻底避免显示 bug。*/", "", "/* —— 1. 继承平衡模式的 16 个装饰 infinite 动画 —— */", "body.ui-mode-performance .app-container.style-ios-v1 .player-stage::before,", "body.ui-mode-performance .pw-detail-backdrop-fixed.is-glass-fallback::before,", "body.ui-mode-performance .pw-detail-poster-fallback:not(.is-error)::after,", "body.ui-mode-performance .pw-sim-skel-card::after,", "body.ui-mode-performance .cl-ambient-flow,", "body.ui-mode-performance .v10-blob,", "body.ui-mode-performance .v10-hero-title,", "body.ui-mode-performance .v10-update-badge,", "body.ui-mode-performance .v10-is-pro .v10-apple-pro-badge,", "body.ui-mode-performance .v10-home-blob,", "body.ui-mode-performance .v10-home-hero-title,", "body.ui-mode-performance .pw-mascot-eye-anim,", "body.ui-mode-performance .v10-home-card-update-dot,", "body.ui-mode-performance .cos-blob,", "body.ui-mode-performance .pw-poster-glow,", "/* [GPU-B5] 同 balanced 补漏: logo 呼吸 + ken-burns (后者 P6-1 已 animation:none, 此处冗余加固;", "   img.pw-lazy 性能档原本就在下方第 2 段名单内) */", "body.ui-mode-performance .pw-brand svg circle,", "body.ui-mode-performance .pw-detail-backdrop-img.is-loaded,", "", "/* —— 2. 性能模式额外暂停：骨架屏 shimmer（纯占位装饰，停后仅静止不影响显示）—— */", "body.ui-mode-performance .pw-cast-skel-avatar::before,", "body.ui-mode-performance .pw-cast-skel-name,", "body.ui-mode-performance .pw-cast-avatar-wrapper::before,", "body.ui-mode-performance .pw-sim-skel-title,", "body.ui-mode-performance .pw-detail-title-skeleton,", "body.ui-mode-performance .lib-qa-movie-skeleton,", "body.ui-mode-performance .lib-lazy-bg,", "body.ui-mode-performance .lib-skeleton-card .lib-skeleton-title,", "body.ui-mode-performance .lib-skeleton-card .lib-skeleton-meta,", "body.ui-mode-performance img.pw-lazy {", "  animation-play-state: paused !important;", "}", "", "/* 注意：性能模式不添加任何 hover 恢复规则，相比平衡模式更省电。*/", "", "/* ════════════════════════════════════════════════════════════════", "   P1 Tier 1：CSS Containment + content-visibility（平衡+性能模式）", "   目标：交互时（切换/滚动/移动）CPU 峰值降 50~70%，视觉 0 差异，功能 0 影响", "   策略：", "     - 面板级 contain: layout paint style → 面板内部变化不触发外部重排", "     - 卡片级 content-visibility: auto → 视口外卡片完全跳过布局/绘制", "     - 极致模式不应用（保留最大视觉渲染精度）", "   ════════════════════════════════════════════════════════════════ */", "", "/* ---- 1. 面板级 containment（平衡+性能模式）---- */", "body.ui-mode-balanced #settingsPanel,", "body.ui-mode-balanced #aiAssistantWrapper,", "body.ui-mode-balanced #posterWallContainer,", "body.ui-mode-balanced #libraryDrawer,", "body.ui-mode-balanced #pwDetailOverlay,", "body.ui-mode-balanced #videoStatsPanel,", "body.ui-mode-balanced #qualitySheet,", "body.ui-mode-balanced #subtitleSheet,", "body.ui-mode-balanced #speedSheet,", "body.ui-mode-balanced #proModeSheet,", "body.ui-mode-balanced #settingsOptionSheet,", "body.ui-mode-performance #settingsPanel,", "body.ui-mode-performance #aiAssistantWrapper,", "body.ui-mode-performance #posterWallContainer,", "body.ui-mode-performance #libraryDrawer,", "body.ui-mode-performance #pwDetailOverlay,", "body.ui-mode-performance #videoStatsPanel,", "body.ui-mode-performance #qualitySheet,", "body.ui-mode-performance #subtitleSheet,", "body.ui-mode-performance #speedSheet,", "body.ui-mode-performance #proModeSheet,", "body.ui-mode-performance #settingsOptionSheet {", "  contain: layout paint style;", "}", "", "/* ---- 2. 卡片级 content-visibility（平衡+性能模式）---- */", "/* 注意：极致模式的 .pw-poster-card/.pw-poster-card-page 已有 content-visibility（见前面规则），", "   此处为平衡+性能模式补充，保证三模式一致优化滚动性能 */", "body.ui-mode-balanced .pw-poster-card-page,", "body.ui-mode-performance .pw-poster-card-page {", "  content-visibility: auto;", "  contain-intrinsic-size: auto 280px;", "}", "", "body.ui-mode-balanced .lib-qa-movie-card,", "body.ui-mode-performance .lib-qa-movie-card {", "  content-visibility: auto;", "  contain-intrinsic-size: auto 180px;", "}", "", "/* [gpuopt B3 20260620] content-visibility 补到 平衡(默认)+性能 档的横滚卡(此前仅 ultra 档有, 见行 102-113):", "   继续观看 / 我的收藏·观看历史 / 云盘墙 横滚行的离屏卡跳过布局与绘制; intrinsic-size 与 ultra 档逐字一致(记忆真实尺寸防跳动)。视觉 0 变化, 仅离屏生效。 */", "body.ui-mode-balanced .lib-cloud-card,", "body.ui-mode-performance .lib-cloud-card {", "  content-visibility: auto;", "  contain-intrinsic-size: auto 300px;", "}", "", "/* ════════════════════════════════════════════════════════════════", "   P5: 合成层精简（平衡+性能模式）", "   目标：减少 GPU 内存，让滚动更顺滑", "   策略：", "     - 静态时取消 will-change → 浏览器不创建合成层", "     - 平衡模式：hover 时动态激活 → 交互流畅度不降", "     - 性能模式：hover 也不激活 → 最省 GPU 内存", "     - 极致模式不应用：保留最大视觉渲染", "   ════════════════════════════════════════════════════════════════ */", "", "/* 1. 影视库卡片：取消全局 will-change（最大合成层爆炸源）*/", "body.ui-mode-balanced .lib-atv-card-bg-img,", "body.ui-mode-balanced .lib-atv-card-bg,", "body.ui-mode-performance .lib-atv-card-bg-img,", "body.ui-mode-performance .lib-atv-card-bg {", "  will-change: auto;", "}", "", "/* 2. 平衡模式：hover 时动态激活合成层（瞬间响应，静止时不占用）*/", "body.ui-mode-balanced .lib-atv-card:hover .lib-atv-card-bg-img,", "body.ui-mode-balanced .lib-atv-card:hover .lib-atv-card-bg,", "body.ui-mode-balanced .pw-poster-card:hover,", "body.ui-mode-balanced .pw-poster-card-page:hover,", "body.ui-mode-balanced .pw-detail-rec-card:hover {", "  will-change: transform;", "}", "", "/* ════════════════════════════════════════════════════════════════", "   P6: 性能模式高占用场景降级（仅 performance 模式生效）", "   目标：用户主动选择性能模式时，三大场景 CPU/GPU 额外降低", "   策略：禁用 scale 动画 + 简化阴影 + 降低模糊强度", "   极致模式完全不受影响", "   ════════════════════════════════════════════════════════════════ */", "", "/* P6-1: 详情页背景 — 禁用 scale(1.1) 重栅格化 + 强制释放合成层 + 禁用 Ken Burns 动画时间线 */", "body.ui-mode-performance .pw-detail-backdrop-img {", "  transform: none !important;", "  will-change: auto !important;", "  transition: opacity 0.35s ease !important;", "  animation: none !important;", "}", "", "/* P6-2: 详情页 BlurHash — 降低模糊强度减少 GPU pass */", "body.ui-mode-performance .pw-detail-backdrop-blurhash {", "  filter: blur(4px) !important;", "  transform: scale(1.02) !important;", "}", "", "/* P6-3: 媒体库卡片 — 简化 hover 动画(禁用 scale + 减小阴影) */", "body.ui-mode-performance .lib-atv-card:hover {", "  transform: translateY(-4px) !important;", "  box-shadow: 0 8px 16px rgba(0,0,0,.4) !important;", "}", "", "/* P6-4: 媒体库卡片背景 — hover 时不放大 */", "body.ui-mode-performance .lib-atv-card:hover .lib-atv-card-bg-img {", "  transform: none !important;", "}", "", "/* P6-5 [megaopt7 需求2D] 性能模式: 去除全部首页海报卡 hover 交互效果(GPU 渲染占用最大头)——", "   卡外层与内部海报图 hover 一律不变换(transform:none!important), 杜绝 hover 重栅格化/重合成。", "   严格只去\"交互效果\", 绝不动尺寸/布局(不碰 width/height/aspect-ratio/grid/padding/border)。", "   覆盖: 继续观看/热门/我的收藏·观看历史/全部展开榜单/就地展开/云盘卡。 */", "body.ui-mode-performance .pw-cw-card,", "body.ui-mode-performance .lib-cloud-card,", "body.ui-mode-performance .pw-popsheet-card,", "body.ui-mode-performance .pw-mini-card-inner {", "  transform: none !important;", "}", "body.ui-mode-performance .pw-continue-card:hover .pw-continue-thumb img,", "body.ui-mode-performance .pw-poster-card:hover .pw-poster-artwork img,", "body.ui-mode-performance .pw-mini-card:hover .pw-mini-poster img,", "body.ui-mode-performance .pw-popsheet-card:hover .pw-poster-artwork img,", "body.ui-mode-performance .lib-cloud-card:hover .lib-cloud-art,", "body.ui-mode-performance .lib-cloud-card:hover .lib-cloud-art img,", "body.ui-mode-performance .pw-cw-card:hover img {", "  transform: none !important;", "}", "/* 性能模式: 停 全部展开榜单卡加载骨架扫光动画(pwGlassShimmer 常驻 GPU) */", "body.ui-mode-performance .pw-popsheet-card .pw-poster-artwork::before,", "body.ui-mode-performance .pw-popsheet-card .pw-poster-artwork::after {", "  animation: none !important;", "}", "", "/* ════════════════════════════════════════════════════════════════", "   #1 全局装饰动画可视性门控（默认/平衡/性能/极致 全模式生效）", "   目标：让默认模式也能享受\"看不见的元素不跑动画\"的省电效果", "   策略：", "     - 仅 CSS，0 JS 改动，0 DOM 改动，0 业务逻辑影响", "     - 依赖现有的 .active/.visible/.open 状态类（不新增任何类）", "     - 仅作用 animation-play-state，不影响 layout/paint/transition/display", "   ════════════════════════════════════════════════════════════════ */", "", "/* —— 3A-1: 详情页打开时暂停主页装饰动画（背后被遮挡看不见的层）—— */", "body:has(.pw-detail-overlay.active) .app-container.style-ios-v1 .player-stage::before,", "body:has(.pw-detail-overlay.active) .cl-ambient-flow,", "body:has(.pw-detail-overlay.active) .v10-blob,", "body:has(.pw-detail-overlay.active) .v10-home-blob,", "body:has(.pw-detail-overlay.active) .v10-hero-title,", "body:has(.pw-detail-overlay.active) .v10-home-hero-title,", "body:has(.pw-detail-overlay.active) .v10-update-badge,", "body:has(.pw-detail-overlay.active) .v10-is-pro .v10-apple-pro-badge,", "body:has(.pw-detail-overlay.active) .pw-mascot-eye-anim,", "body:has(.pw-detail-overlay.active) .v10-home-card-update-dot,", "body:has(.pw-detail-overlay.active) .cos-blob,", "body:has(.pw-detail-overlay.active) .pw-poster-glow,", "/* [GPU-B5] 详情页打开时 logo 被遮看不见 → 同停呼吸 (使 ultra 档也受益于可视性门控) */", "body:has(.pw-detail-overlay.active) .pw-brand svg circle {", "  animation-play-state: paused !important;", "}", "", "/* —— 3A-2: AI 助手面板关闭时暂停其内部所有装饰动画 —— */", "/* AI 面板关闭时仅 opacity:0 + pointer-events:none，元素仍在 DOM 内动画继续跑 */", ".ai-assistant-wrapper:not(.active) *,", ".ai-assistant-wrapper:not(.active) *::before,", ".ai-assistant-wrapper:not(.active) *::after {", "  animation-play-state: paused !important;", "}", "", "/* —— 3A-3: 设置/媒体库抽屉/iOS Sheet/视频统计面板关闭时暂停内部动画 —— */", "#settingsPanel:not(.visible) *,", "#settingsPanel:not(.visible) *::before,", "#settingsPanel:not(.visible) *::after,", "#libraryDrawer:not(.open) *,", "#libraryDrawer:not(.open) *::before,", "#libraryDrawer:not(.open) *::after,", ".ios-sheet:not(.open) *,", ".ios-sheet:not(.open) *::before,", ".ios-sheet:not(.open) *::after,", "#videoStatsPanel:not(.visible) *,", "#videoStatsPanel:not(.visible) *::before,", "#videoStatsPanel:not(.visible) *::after {", "  animation-play-state: paused !important;", "}", "", "/* —— 3B: 系统级 \"减少动效\" 开关响应（OS 无障碍合规）—— */", "@media (prefers-reduced-motion: reduce) {", "  *, *::before, *::after {", "    animation-duration: 0.01ms !important;", "    animation-iteration-count: 1 !important;", "    transition-duration: 0.01ms !important;", "    scroll-behavior: auto !important;", "  }", "}"].join("\n");
    (document.head || document.documentElement).appendChild(_0x15c59f);
  } catch (_0x2558d7) {
    try {
      console.error("[UIMode] style 注入失败:", _0x2558d7 && _0x2558d7.message);
    } catch (_0x299bec) {}
  }
  function _0x268aa0() {
    try {
      var _0x1f870f = localStorage.getItem(_0x377550);
      if (_0x5b1f24.indexOf(_0x1f870f) !== -1) {
        return _0x1f870f;
      }
    } catch (_0xb36baa) {}
    return _0xe571c6;
  }
  function _0x196095(_0x2af2f5) {
    if (_0x5b1f24.indexOf(_0x2af2f5) === -1) {
      _0x2af2f5 = _0xe571c6;
    }
    try {
      localStorage.setItem(_0x377550, _0x2af2f5);
    } catch (_0x4b41cd) {}
  }
  function _0x5d4367(_0x53c7b7) {
    if (_0x5b1f24.indexOf(_0x53c7b7) === -1) {
      _0x53c7b7 = _0xe571c6;
    }
    try {
      var _0xc11fdc = document.body && document.body.classList;
      if (!_0xc11fdc) {
        return;
      }
      _0xc11fdc.remove("ui-mode-ultra");
      _0xc11fdc.remove("ui-mode-balanced");
      _0xc11fdc.remove("ui-mode-performance");
      _0xc11fdc.add("ui-mode-" + _0x53c7b7);
    } catch (_0x2cceb2) {}
  }
  window.__polarisUIMode__ = {
    get: _0x268aa0,
    set: function (_0xcb312) {
      if (_0x5b1f24.indexOf(_0xcb312) === -1) {
        _0xcb312 = _0xe571c6;
      }
      _0x196095(_0xcb312);
      _0x5d4367(_0xcb312);
      try {
        console.log("[UIMode] 已切换到:", _0xcb312);
      } catch (_0x2dcb0f) {}
      return _0xcb312;
    },
    MODES: _0x5b1f24.slice(),
    DEFAULT: _0xe571c6,
    LABEL: {
      ultra: "旗舰",
      balanced: "极致",
      performance: "性能"
    }
  };
  function _0x2ea588() {
    var _0x5de194 = _0x268aa0();
    _0x5d4367(_0x5de194);
    try {
      var _0x3803fe = document.getElementById("settingUIModeVal");
      if (_0x3803fe) {
        var _0x1c9439 = {
          ultra: "旗舰",
          balanced: "极致",
          performance: "性能"
        };
        _0x3803fe.textContent = _0x1c9439[_0x5de194] || "极致";
      }
    } catch (_0x517b66) {}
    try {
      console.log("[UIMode] ✓ 已初始化，当前模式:", _0x5de194);
    } catch (_0x571122) {}
  }
  if (document.body) {
    _0x2ea588();
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x2ea588, {
      once: true
    });
  } else {
    setTimeout(_0x2ea588, 0);
  }
})();