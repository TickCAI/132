/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: src/inline/mpv-overlay-02.js
 * 全局导出: _syncProOutputLocks, _audioPassthroughActive, _refreshAudioOutputPolicy, _syncAnime4kLock, _syncColorCalibLock, _syncSmoothMotionLock, _resetAudioDegradedNotice, _refreshAnime4kStatus, _syncColorCalibLockByOutput, _kopDmToggleGen, _seekDragging, pwJellyfinApiKeyUrl, _mpvResizeDragging
 * IPC 命令: mpv-check-pro-status, mpv-overlay-hover, mpv-toggle-fullscreen, mpv-toggle-pip, mpv-screenshot-to-clipboard-and-cache, mpv-get-hotkeys, mpv-get-dv-current-type, mpv-get-property, mpv-get-audio-output-policy, mpv-set-audio-output-policy, mpv-get-anime4k-status, mpv-set-anime4k-enabled, mpv-get-smooth-motion, mpv-set-smooth-motion
 * DOM 锚点: #bDV, #dvBadge, #osdCenterMsg, #seekFlash, #seekFlashIcon, #seekFlashSecs, #playFlash, #playFlashIcon, #dmCountBadge, #dmMatchInfo, #ovlSearchStrip, #ovlSearchStatus, #mpvResizeFrame, #audioOutputModes
 * 中文文案: ,
  /* [dmgap-20260713] dmGap=弹幕行距(字号%) * /
  dmStyle:, =仅滚动(旧版行为) |, ,
  /* [cinefav 20260710] 收藏联动身份(playlistInfo 顶层 tmdbId/medi, 记录键完全同源) * /
  tmdbId: null,
  mediaType:, 了解 PRO → 直达充值页, PRO 专属 ·, PRO 专属功能, 悬停豁免, 显示态 1 条/秒心跳续命
   Lua hideTimeout, 空白即藏窗, 覆盖层确认自己一个像素都没画, body 直接子元素可见性
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
'use strict';

const {
  ipcRenderer
} = require("electron");

/* ================================================================
   State (initial defaults — populated by IPC from main.js)
   ================================================================ */
const S = {
  epMode: false,
  epCount: 0,
  epIdx: 0,
  vPreset: "off",
  aPreset: "off",
  fit: "contain",
  dmOn: false,
  dmSpeed: 12,
  dmSize: 40,
  dmOpa: 80,
  dmArea: 75,
  dmGap: 25,
  dmDelay: 0,
  dmFontFamily: "",
  /* [dmgap-20260713] dmGap=弹幕行距(字号%) */
  dmStyle: "scroll",
  /* [mpvfix5-8] 'scroll'=仅滚动(旧版行为) | 'all'=含顶部/底部固定弹幕 */
  playlist: [],
  /* full playlist array for episode thumbnails */
  rating: "",
  genres: "",
  /* [cinefav 20260710] 收藏联动身份(playlistInfo 顶层 tmdbId/mediaType, 与主窗"我的收藏"记录键完全同源) */
  tmdbId: null,
  mediaType: "",
  /* [verswitch-20260901] 版本菜单状态: versions={itemId,mediaSourceId,list[]}(推送体), currentMediaSourceId(推送体),
     verPendingId/verPendingAt = 点击后的乐观 pending(成功由推送体 currentMediaSourceId 确认, 失败由 mpv-version-switch-failed 回滚) */
  versions: null,
  currentMediaSourceId: "",
  verPendingId: null,
  verPendingAt: 0,
  /* [Trickplay] 媒体服务器身份(主窗口经 playlistInfo 注入), 供 Emby/Jellyfin 进度条预览图 */
  serverType: "",
  serverUrl: "",
  token: "",
  userId: ""
};

/* ★★★ 首帧门控标志：MPV 视频画面是否已真正渲染到屏幕上 ★★★
   初始为 false，收到 main.js 的 mpv-first-frame-rendered 信号后置为 true。
   在此标志为 false 期间，showControls() 不会执行，按钮保持严格不可见。 */
let _mpvReady = false;
/* [覆盖层慢起播修复 2026-06-13] 控件兜底定时器:慢源/取流阻塞时首帧(mpv-first-frame-rendered)可迟到 7~20s+(日志实锤),
   而 showControls() 被 _mpvReady 门控锁死 → 期间只剩右上角 topbar、其余控件全藏 = 严重影响体验。
   修法:起播(overlay-visibility=true 且首帧未到)后 CONTROLS_FALLBACK_MS 内若首帧仍未到,强制解锁控件
   (置 _mpvReady=true + 撤无源态 + showControls),让用户在缓冲期也能暂停/返回/拖拽。
   真首帧到达时其 handler 仍会再跑一次(滤镜应用在那里,与本兜底无关、不冲突、幂等)。 */
let _controlsFallbackTimer = null;
const CONTROLS_FALLBACK_MS = 2000;
function armControlsFallback() {
  if (_controlsFallbackTimer) {
    return;
  } /* 已武装则不重置(防 mousemove 反复推迟); 统一在首帧/隐藏/退出时清除 */

  _controlsFallbackTimer = setTimeout(function () {
    _controlsFallbackTimer = null;
    if (_mpvReady) {
      return;
    } /* 首帧已到, 无需兜底 */
    try {
      _mpvReady = true; /* 仅解锁控件可见;滤镜应用在 mpv-first-frame-rendered handler, 不受影响 */
      try {
        document.body.classList.remove("mpv-nosource");
      } catch (e) {}
      showControls();
    } catch (e) {}
  }, CONTROLS_FALLBACK_MS);
}
function clearControlsFallback() {
  if (_controlsFallbackTimer) {
    clearTimeout(_controlsFallbackTimer);
    _controlsFallbackTimer = null;
  }
}

/* PRO 会员状态缓存：默认拒绝，任何变更都重新查询 Rust 许可证真相源。
   单调请求代号阻止较早的异步查询覆盖较新的权限结果。 */
let _overlayIsPro = false;
let _overlayProRefreshGeneration = 0;

/* [monp6-20260825 用户拍板] PRO 锁点话术统一出口。
   【病灶】覆盖层里 7 处锁点(音频模式切换/音频保存/Anime4K/补帧/ICC-LUT/视效预设/音效预设)
     原本一律弹同一句泛化提示 —— 它既不告诉用户这个开关能带来什么, 也不给任何出路,
     等于把一个可购买的功能显示成一堵墙, 转化机会当场蒸发。
   【为什么不在这里跳转商店】覆盖层是**播放中**的全屏窗口, 弹出/跳转到充值页是对观影的粗暴打断,
     比不提示更伤体验。故此处沿用本文件已有的那个好样板(播 DV/HDR 片源时的情境提示):
     在用户产生需求的那一秒, 说清这个能力具体能带来什么。真正的"了解 PRO → 直达充值页"
     走主窗口那条路(cinema-v10.js polarisHandleProGate), 那里不打断任何播放。
   话术集中在此处 —— 分散在 6 个调用点各写一句, 早晚会写出六种口径。 */
function showProLockedToast(benefit) {
  showOverlayToast(benefit ? "PRO 专属 · " + benefit : "PRO 专属功能", 2600);
}
function syncOverlayProDependents() {
  if (typeof syncPro === "function") {
    syncPro();
  }
  if (typeof syncDvButton === "function") {
    syncDvButton();
  }
  if (typeof window._syncProOutputLocks === "function") {
    window._syncProOutputLocks();
  }
}
function applyOverlayProStatus(isPro) {
  _overlayIsPro = !!isPro;
  syncOverlayProDependents();
}
async function refreshOverlayProStatus() {
  const generation = ++_overlayProRefreshGeneration;
  let isPro = false;
  try {
    const result = await ipcRenderer.invoke("mpv-check-pro-status");
    isPro = !!result && !!result.isPro;
  } catch (error) {
    isPro = false;
  }
  if (generation !== _overlayProRefreshGeneration) {
    return _overlayIsPro;
  }
  applyOverlayProStatus(isPro);
  return isPro;
}

/* 启动时立即查询 PRO 状态；查询失败保持默认锁定。 */
refreshOverlayProStatus();
/* ★★★ 【方案乙】DV/HDR 按钮状态变量 ★★★ */
/* _overlayCurrentDvType：由 dv-detect.lua 通过 user-data/dv-current-type 推送
   取值：'sdr' / 'hdr10' / 'hdr10plus' / 'hlg' / 'dv5' / 'dv7-fel' / 'dv8' / 'dv9' */
let _overlayCurrentDvType = "sdr";
/* display-adapt.lua 发布的实际物理输出模式：pending / hdr-pq / sdr。
   片源码类型只负责徽章，不再被用来猜测显示链路。 */
let _overlayOutputMode = "pending";
/* _dvButtonActive：保留变量以防其他代码引用；方案乙下不再使用手动切换，始终保持 false */
let _dvButtonActive = false;

/* 【方案乙】四态纯自动显示策略（按钮不再是开关，是 Pro 满血优化的状态指示灯）
   ┌──────────┬────────────┬─────────────────────────────────┐
   │ 视频类型 │ 用户身份   │ 按钮表现                        │
   ├──────────┼────────────┼─────────────────────────────────┤
   │ SDR      │ 任何人     │ display:none（完全隐藏）        │
   │ DV/HDR   │ 普通用户   │ 显示灰色 pro-locked + PRO 徽章  │
   │ DV/HDR   │ Pro 用户   │ 显示 lit 激活态（自动亮起白色） │
   └──────────┴────────────┴─────────────────────────────────┘
   Pro 用户的满血优化由 mpv-pro.conf + profiles.conf 后台全自动运行，
   按钮不控制任何满血优化的开关，仅作为视觉指示 + 点击反馈。 */
function syncDvButton() {
  const btn = document.getElementById("bDV");
  const badge = document.getElementById("dvBadge");
  if (!btn) {
    return;
  }
  const dvType = String(_overlayCurrentDvType || "sdr").toLowerCase();
  const isDolbyVision = /^dv/.test(dvType) || dvType.indexOf("dolby") >= 0;
  const isHdrOrDv = !!dvType && dvType !== "sdr" && dvType !== "none" && dvType !== "unknown";
  try {
    if (window._syncColorCalibLockByOutput) {
      window._syncColorCalibLockByOutput();
    }
  } catch (e) {}
  if (!isHdrOrDv) {
    /* SDR 内容 → 完全隐藏（两类用户都看不到，界面纯净） */
    btn.style.display = "none";
    btn.classList.remove("lit");
    btn.classList.remove("pro-locked");
    /* [批次C·req9] SDR → 顶部杜比视界标识隐藏 */
    if (badge) {
      badge.classList.remove("visible");
      badge.classList.remove("dv-dim");
    }
    try {
      if (typeof _cineRefreshSpecBadges === "function") {
        _cineRefreshSpecBadges();
      }
    } catch (e) {}
    return;
  }
  /* DV/HDR 内容 → 显示按钮 */
  btn.style.display = "";
  /* disabled 始终 false，让 click handler 根据身份分流显示不同 toast */
  btn.disabled = false;
  if (badge) {
    badge.classList.toggle("visible", isDolbyVision);
    badge.classList.remove("dv-dim");
  }
  if (_overlayIsPro) {
    /* Pro 用户 → 自动 lit 激活态（满血运行中的视觉印证） */
    btn.classList.remove("pro-locked");
    btn.classList.add("lit");
  } else {
    /* 普通用户 → 灰色锁定 + PRO 徽章（吸引升级） */
    btn.classList.remove("lit");
    btn.classList.add("pro-locked");
  }
  try {
    if (typeof _cineRefreshSpecBadges === "function") {
      _cineRefreshSpecBadges();
    }
  } catch (e) {}
}

/* ================================================================
   $ helper
   ================================================================ */
const $ = id => document.getElementById(id);

/* ================================================================
   Keyboard focus ownership

   mpv owns keyboard shortcuts by default. Only real text editors may borrow
   the overlay window's keyboard focus; every other pointer action commits a
   release back to mpv. A local generation invalidates delayed focus callbacks
   when the user closes/switches an editor before the native focusable change
   has settled. Rust mirrors this with an atomic lease token.
   ================================================================ */
let _overlayKeyboardLease = 0;
let _overlayKeyboardFocusable = false;
let _overlayKeyboardFocusTimer = null;
let _overlayKeyboardReleaseTimer = null;
function _overlayKeyboardEditor(target) {
  if (!target || !target.closest) {
    return null;
  }
  const editor = target.closest("input, textarea, select, [contenteditable]");
  if (!editor) {
    return null;
  }
  if (editor.tagName === "INPUT") {
    const type = String(editor.type || "text").toLowerCase();
    if (["button", "checkbox", "radio", "range", "color", "file", "submit", "reset", "image", "hidden"].includes(type)) {
      return null;
    }
  }
  if (editor.hasAttribute && editor.hasAttribute("contenteditable") && String(editor.getAttribute("contenteditable")).toLowerCase() === "false") {
    return null;
  }
  return editor;
}
function _overlayAcquireKeyboard(editor, shouldSelect) {
  if (!editor) {
    return 0;
  }
  const lease = ++_overlayKeyboardLease;
  if (_overlayKeyboardReleaseTimer) {
    clearTimeout(_overlayKeyboardReleaseTimer);
    _overlayKeyboardReleaseTimer = null;
  }
  if (_overlayKeyboardFocusTimer) {
    clearTimeout(_overlayKeyboardFocusTimer);
    _overlayKeyboardFocusTimer = null;
  }
  if (!_overlayKeyboardFocusable) {
    _overlayKeyboardFocusable = true;
    ipcRenderer.send("mpv-overlay-set-focusable", true);
  }
  _overlayKeyboardFocusTimer = setTimeout(function () {
    _overlayKeyboardFocusTimer = null;
    if (lease !== _overlayKeyboardLease || !_overlayKeyboardFocusable || !editor.isConnected) {
      return;
    }
    try {
      editor.focus();
      if (shouldSelect && typeof editor.select === "function") {
        editor.select();
      }
    } catch (_) {}
  }, 50);
  return lease;
}
function _overlayReleaseKeyboard(reason, forceCommit) {
  ++_overlayKeyboardLease;
  if (_overlayKeyboardFocusTimer) {
    clearTimeout(_overlayKeyboardFocusTimer);
    _overlayKeyboardFocusTimer = null;
  }
  if (_overlayKeyboardReleaseTimer) {
    clearTimeout(_overlayKeyboardReleaseTimer);
    _overlayKeyboardReleaseTimer = null;
  }
  const active = _overlayKeyboardEditor(document.activeElement);
  if (active && document.activeElement === active) {
    try {
      active.blur();
    } catch (_) {}
  }
  const mustCommit = _overlayKeyboardFocusable || !!forceCommit;
  _overlayKeyboardFocusable = false;
  if (mustCommit) {
    ipcRenderer.send("mpv-overlay-set-focusable", false);
  }
}
function _overlayScheduleKeyboardRelease() {
  if (_overlayKeyboardReleaseTimer) {
    clearTimeout(_overlayKeyboardReleaseTimer);
  }
  const lease = _overlayKeyboardLease;
  _overlayKeyboardReleaseTimer = setTimeout(function () {
    _overlayKeyboardReleaseTimer = null;
    if (lease !== _overlayKeyboardLease) {
      return;
    }
    const nextEditor = _overlayKeyboardEditor(document.activeElement);
    if (nextEditor) {
      return;
    }
    _overlayReleaseKeyboard("focusout", false);
  }, 0);
}
document.addEventListener("mousedown", function (e) {
  const editor = _overlayKeyboardEditor(e.target);
  if (editor) {
    _overlayAcquireKeyboard(editor, false);
    return;
  }
  // This is also the uniform hand-back for every dock/popup/topbar button.
  // forceCommit deliberately covers a stale native foreground even when no
  // JavaScript editor currently believes it owns the lease.
  _overlayReleaseKeyboard("non-editor-pointer", true);
}, true);
document.addEventListener("focusout", function () {
  _overlayScheduleKeyboardRelease();
}, true);

/* ================================================================
   Controls visibility — mouse activity driven
   (mirrors Lua OSC alpha behavior)
   ================================================================ */
let _hideTimer = null;
const HIDE_DELAY = 3000;
/* [vis-root 20260721] 唯一隐藏期限(performance.now 单调钟): setTimeout 只会晚不会早, 回调到期时
   以剩余时间重排, 后台调度延迟不会造成提前/错位隐藏。 */
let _hideDeadline = 0;
/* 原生确认后的实际 hover；不再在 IPC 发出前乐观改账。 */
let _overlayHovering = false;
/* [cursorroot-20260918] 当前 hover 是否仅由缩放热区产生(由 _applyHoverState 按命中元素记账): 热区 z-index:9 低于全部
   控件, elementFromPoint 命中热区即表示光标下别无控件。_hideTimerFire 的"悬停豁免"据此排除热区悬停。 */
let _overlayHoverResizeOnly = false;
let _overlayHoverDesired = false;
let _overlayHoverGeneration = 0;
/* Date.now() 只提供初始高水位；服务端 ack/probe 的权威 latestRequestSeq 会继续抬升它。 */
let _overlayHoverRequestSeq = Date.now();
let _overlayHoverAppliedSeq = 0;
let _overlayHoverInFlightSeq = 0;
let _overlayHoverRetryTimer = null;
let _overlayHoverRetryAttempt = 0;
const _overlayUsesConfirmedInteraction = !!window.__TAURI__ || !!window.__TAURI_INTERNALS__;
function _clearOverlayHoverRetry() {
  if (_overlayHoverRetryTimer) {
    clearTimeout(_overlayHoverRetryTimer);
    _overlayHoverRetryTimer = null;
  }
}
function _adoptOverlayInteractionState(payload, replaceDesired, replaceApplied, resetInFlight) {
  const data = payload && payload.state ? payload.state : payload;
  if (!data || typeof data !== "object") {
    return;
  }
  const generation = Number(data.generation || 0);
  if (Number.isFinite(generation) && generation > 0 && generation < _overlayHoverGeneration) {
    return;
  }
  const generationAdvanced = Number.isFinite(generation) && generation > _overlayHoverGeneration;
  if (generationAdvanced) {
    _overlayHoverGeneration = generation;
    _overlayHoverAppliedSeq = 0;
    if (resetInFlight) {
      _overlayHoverInFlightSeq = 0;
    }
    _clearOverlayHoverRetry();
    _overlayHoverRetryAttempt = 0;
  }
  const latestRequestSeq = Number(data.latestRequestSeq || 0);
  if (Number.isSafeInteger(latestRequestSeq) && latestRequestSeq > _overlayHoverRequestSeq) {
    _overlayHoverRequestSeq = latestRequestSeq;
  }
  if (replaceDesired && typeof data.desiredHover === "boolean") {
    _overlayHoverDesired = data.desiredHover;
  }
  const appliedSeq = Number(data.appliedRequestSeq || 0);
  if (replaceApplied && typeof data.appliedHover === "boolean" && Number.isFinite(appliedSeq) && (generationAdvanced || appliedSeq >= _overlayHoverAppliedSeq)) {
    _overlayHovering = data.appliedHover;
    _overlayHoverAppliedSeq = appliedSeq;
  }
}
function _scheduleOverlayHoverRetry(source) {
  if (!_overlayUsesConfirmedInteraction || _overlayHoverRetryTimer) {
    return;
  }
  const delays = [40, 120, 300, 700];
  if (_overlayHoverRetryAttempt >= delays.length) {
    return;
  }
  const delay = delays[_overlayHoverRetryAttempt++];
  _overlayHoverRetryTimer = setTimeout(function () {
    _overlayHoverRetryTimer = null;
    _requestOverlayHover(_overlayHoverDesired, String(source || "retry") + "-retry", true);
  }, delay);
}

/* 覆盖层穿透的唯一前端入口。Tauri 必须 await Rust generation/seq + 原生样式回读 ack；
   Electron 保留既有 send(bool) 语义，完全不改变旧主进程契约。 */
function _requestOverlayHover(hover, source, force) {
  const desired = !!hover;
  const desiredChanged = desired !== _overlayHoverDesired;
  _overlayHoverDesired = desired;
  if (desiredChanged) {
    _overlayHoverRetryAttempt = 0;
    _clearOverlayHoverRetry();
  }
  if (!_overlayUsesConfirmedInteraction) {
    if (force || desiredChanged || _overlayHovering !== desired) {
      try {
        ipcRenderer.send("mpv-overlay-hover", desired);
      } catch (_) {}
      _overlayHovering = desired;
    }
    return Promise.resolve({
      success: true,
      appliedHover: desired
    });
  }
  if (!force && !desiredChanged && _overlayHovering === desired && !_overlayHoverRetryTimer) {
    return Promise.resolve({
      success: true,
      appliedHover: desired
    });
  }
  const seq = ++_overlayHoverRequestSeq;
  const generation = _overlayHoverGeneration;
  _overlayHoverInFlightSeq = seq;
  return ipcRenderer.invoke("mpv-overlay-hover", {
    hover: desired,
    generation: generation,
    requestSeq: seq
  }).then(function (ack) {
    const stillLatest = seq === _overlayHoverInFlightSeq && desired === _overlayHoverDesired;
    const generationBeforeAck = _overlayHoverGeneration;
    _adoptOverlayInteractionState(ack, false, stillLatest, false);
    const generationAdvanced = _overlayHoverGeneration > generationBeforeAck;
    if (!stillLatest) {
      if (generationAdvanced) {
        _scheduleOverlayHoverRetry("generation-advanced");
      }
      return ack;
    }
    if (ack && ack.success === true && Number(ack.generation || 0) === _overlayHoverGeneration && Number(ack.requestSeq || 0) === seq && ack.appliedHover === desired) {
      _overlayHovering = desired;
      _overlayHoverRetryAttempt = 0;
      _clearOverlayHoverRetry();
      return ack;
    }
    // generation 失配时保留本次真实 DOM 命中意图，用服务端返回的新代际重试。
    _overlayHoverDesired = desired;
    _scheduleOverlayHoverRetry(source || "ack-failed");
    return ack;
  }).catch(function () {
    if (seq === _overlayHoverInFlightSeq && desired === _overlayHoverDesired) {
      _scheduleOverlayHoverRetry(source || "invoke-failed");
    }
    return {
      success: false,
      error: "invoke-failed"
    };
  });
}
ipcRenderer.on("overlay-interaction-state", function (_event, state) {
  _adoptOverlayInteractionState(state, true, true, true);
});

/* [批次4·⑰ 20260712 → vis-root 20260721] overlay-controls-sync 纯边沿化: 原"显示态 1 条/秒心跳续命
   Lua hideTimeout"模式已随 Lua 侧同批改造退役(osc-cinema.lua: externalControlsVisible 外部锁存 +
   reconcileVisibility 唯一协调器, 外部 hide 不再杀本地计时器)。现仅在显隐真边沿各发一次 true/false:
   两端状态锁存同步, 面板长开等长可见场景零稳态管道流量。 */
/* ══════════════════════════════════════════════════════════════════════════
   [gpumpo-20260829 用户拍板·底层根治] 覆盖层"空白即藏窗" —— 让 mpv 拿回独立翻转/MPO

   根因(实测锁定): 本覆盖层与 mpv 窗口像素级 1:1 等大、WS_EX_LAYERED + 置顶、且**全程常驻**。
   只要它盖在 mpv 上, DWM 就永远拿不到硬件叠加平面。同机同片实测(RTX 4080S / 4K HEVC10 → 1440p):
     全屏无遮挡 13%  |  全屏 + 一个**完全空的**置顶分层窗 29%  |  窗口化 33%
   那个测试窗不画任何东西、单独存在只占 2% —— 成本不是绘制成本, 是**遮挡吃掉了硬件路径**。

   本段做什么: 在"覆盖层确认自己一个像素都没画"时把**窗口**临时藏起来(Rust 侧
   commands::extra::overlay_set_window_painted), 任何要显示的边沿一到立刻显回。
   UI 代码一行不删、一个像素不改; 用户视角零差异(本就看不见的东西藏起来也看不见)。

   三条实现红线:
   ① **谓词必须是内容级而非容器级**。.mpv-resize-frame / .logo-area 是 inset:0 的全屏壳,
      恒有尺寸却零绘制(热区 background:transparent、台标由 .logo-wrap 自身 visibility 控制)。
      按"body 直接子元素可见性"判会恒真, Tier1 直接失效 —— 故用下面这份**真正会画像素**的白名单。
   ② **显现方向零定时器**。窗口隐藏时 Chromium 会把 setTimeout 节流到 ~1/秒, 若显现走定时器,
      用户动鼠标会有可感延迟。故 painted=true 在 MutationObserver 回调里**同步**上报(不经定时器);
      只有隐藏方向做 420ms 去抖(> 250ms 的 opacity 过渡时长, 防抖动式反复隐显)。
   ③ **失败方向恒为"有内容"**。任何异常/解析不出 → 返回 true → 不藏窗。宁可不省 GPU, 绝不误藏 UI。

   唤醒链不经过本窗口: 穿透态本就 WS_EX_TRANSPARENT 收不到鼠标, 事件归 mpv,
   由 osc-cinema.lua 观察 mouse-pos 后经 cinema-controls-show 回传 —— 藏不藏它都一样。
   ══════════════════════════════════════════════════════════════════════════ */
/* 真正会画像素的顶层元素白名单(逐个对照 body 直接子元素与其 CSS 显隐机制得出) */
const _OVL_PAINT_SELECTOR = [".topbar-wrap", ".controls-contrast-scrim", "#progressWrap", ".dock-wrap", ".dock-center-wrap", ".dock-vol-wrap", ".dock-ep-wrap", ".dock-side-wrap", ".dock-sideleft-wrap", ".dock-plot-wrap", ".logo-wrap", "#dvBadge", "#osdCenterMsg", "#seekFlash", "#playFlash", "#mpvBufferWave", ".popup", "#volPillWrap", "#overlayToast", "#skipPromptBtn"].join(",");
/* 快路径: 命中任一状态类即判定"有内容", 无需扫描(也兜住将来新增的动态元素) */
const _OVL_PAINT_BODY_CLASSES = ["controls-visible", "mpv-buffering", "mpv-load-failed", "mpv-nosource", "cine-open", "is-pip", "pip-simple", "preview-mode"];
function _ovlElPainted(el) {
  try {
    if (!el) {
      return false;
    }
    if (typeof el.checkVisibility === "function") {
      /* checkVisibility 会连祖先一起判(display/visibility/opacity), 比手算 computedStyle 完备 */
      if (!el.checkVisibility({
        checkOpacity: true,
        checkVisibilityCSS: true
      })) {
        return false;
      }
    } else {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") {
        return false;
      }
      if (parseFloat(cs.opacity || "1") < 0.01) {
        return false;
      }
    }
    const r = el.getBoundingClientRect();
    return r.width > 0.5 && r.height > 0.5;
  } catch (e) {
    return true;
  } /* 红线③ */
}
function _ovlAnyPainted() {
  try {
    const b = document.body;
    if (!b) {
      return true;
    }
    for (let i = 0; i < _OVL_PAINT_BODY_CLASSES.length; i++) {
      if (b.classList.contains(_OVL_PAINT_BODY_CLASSES[i])) {
        return true;
      }
    }
    if (typeof currentPopup !== "undefined" && currentPopup) {
      return true;
    }
    const nodes = document.querySelectorAll(_OVL_PAINT_SELECTOR);
    for (let i = 0; i < nodes.length; i++) {
      if (_ovlElPainted(nodes[i])) {
        return true;
      }
    }
    return false;
  } catch (e) {
    return true;
  } /* 红线③ */
}
let _ovlPaintedReported = null; /* null = 尚未上报过 */
let _ovlPaintHideTimer = null;
function _ovlReportPainted() {
  const painted = _ovlAnyPainted();
  if (painted) {
    if (_ovlPaintHideTimer) {
      clearTimeout(_ovlPaintHideTimer);
      _ovlPaintHideTimer = null;
    }
    if (_ovlPaintedReported !== true) {
      _ovlPaintedReported = true;
      /* 红线②: 同步上报, 不经定时器 —— 窗口隐藏态下定时器被节流, 走定时器会造成唤醒迟滞 */
      try {
        ipcRenderer.send("overlay-set-window-painted", true);
      } catch (e) {}
    }
    return;
  }
  /* 首次上报只允许是 true: 杜绝起播早期时序窗口里把尚未显示的窗口先判成"空"的竞态 */
  if (_ovlPaintedReported === null) {
    return;
  }
  if (_ovlPaintedReported === false || _ovlPaintHideTimer) {
    return;
  }
  _ovlPaintHideTimer = setTimeout(function () {
    _ovlPaintHideTimer = null;
    if (_ovlAnyPainted()) {
      _ovlReportPainted();
      return;
    } /* 去抖期内又有内容 → 撤销本次隐藏 */
    _ovlPaintedReported = false;
    try {
      ipcRenderer.send("overlay-set-window-painted", false);
    } catch (e) {}
  }, 420);
}
try {
  /* 观察 class/style/hidden 与子树增删: 覆盖层所有显隐都由这三者驱动, 一处接线即全覆盖,
     无需去逐个找 show/hide 调用点(那才是会漏的做法)。控制条隐藏稳态下零 mutation = 零成本。 */
  new MutationObserver(function () {
    _ovlReportPainted();
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "style", "hidden"],
    subtree: true,
    childList: true
  });
} catch (e) {}
function applyControlsVisible(visible, reason) {
  const body = document.body;
  if (!body) {
    return;
  }
  const _ctrlWasVisible = body.classList.contains("controls-visible");
  if (visible !== _ctrlWasVisible) {
    try {
      ipcRenderer.send("overlay-controls-sync", visible);
    } catch (e) {}
  }
  if (visible) {
    body.classList.add("controls-visible");
  } else {
    body.classList.remove("controls-visible");
    /* ★ CRITICAL: when hiding controls, also reset Electron-level
       click passthrough. Without this, setIgnoreMouseEvents stays
       false (= overlay captures clicks) even though controls are
       visually hidden — the root cause of "invisible but clickable". */
    if (_overlayHoverDesired || _overlayHovering) {
      _requestOverlayHover(false, "controls-hidden");
    }
  }
}

/* [vis-root 20260721] 唯一隐藏计时器回调: 到期先对 performance.now 重算剩余(定时器只会晚不会早,
   晚触发按剩余重排), 再按拍板一豁免(悬停交互区/面板打开)与三把拖动锁豁免决定是否隐藏。
   豁免路径不重排: 悬停/面板由下次活动重启计时(原 3924 行语义逐字保留), 拖动由释放路径
   showControls() 重启(进度条/音量药丸/剧情面板 pointerup·cancel·blur 全部接入)。 */
function _hideTimerFire() {
  _hideTimer = null;
  const _remain = _hideDeadline - performance.now();
  if (_remain > 16) {
    _hideTimer = setTimeout(_hideTimerFire, _remain);
    return;
  }
  /* [cursorroot-20260918] 悬停豁免不含"仅缩放热区"的悬停: 光标停在窗边热区时原豁免让控件与光标永不隐藏; 热区悬停
     并非在操作控件 → 到期照常隐藏(隐藏后热区随 body.controls-visible 失效、覆盖层回穿透, Rust 交还光标给 mpv)。
     缩放拖动进行中仍由 _overlayAnyDragActive(window._mpvResizeDragging)豁免。 */
  if ((_overlayHoverDesired || _overlayHovering) && !_overlayHoverResizeOnly || currentPopup || _overlayAnyDragActive()) {
    return;
  }
  applyControlsVisible(false, "hide-timer");
}
function showControls() {
  /* ★★★ 首帧门控：MPV 画面尚未渲染到屏幕前，禁止显示任何控件 ★★★ */
  if (!_mpvReady) {
    /* [覆盖层慢起播修复 2026-06-13] 用户交互(移鼠标/点击/心跳)但首帧迟迟未到 → 武装兜底, CONTROLS_FALLBACK_MS 后强制解锁控件。
       这是 Tauri 下 100% 会触发的真实信号(原 overlay-visibility 仅旧 Electron main.js 发, Tauri 不触发故不可靠)。 */
    armControlsFallback();
    return;
  }
  const body = document.body;
  if (!body) {
    return;
  }
  const wasVisible = body.classList.contains("controls-visible");
  applyControlsVisible(true, "input-activity");
  if (!wasVisible) {}
  /* [批次4·⑰ 20260712] 原此处每次 mousemove 无条件 send('overlay-controls-sync', true) 已收口到
     applyControlsVisible 单点(vis-root 20260721 起为纯显隐边沿, 见其函数头注释), 消除对 mpv 命令管道的高频冲刷。 */
  /* [mega9req-20260621] R2: 恢复业界标准 3 秒自动隐藏 —— 每次鼠标活动重置计时器, 3 秒无活动即隐藏控制栏(零延迟移动重新显示);
     悬停在交互区(_overlayHovering)或弹窗打开(currentPopup)时不隐藏(下次活动再计), 防误隐藏正在操作的面板
     [vis-root 20260721] 计时器本体收口到 _hideTimerFire(唯一回调 + deadline 重算 + 拖动锁豁免) */
  if (_hideTimer) {
    clearTimeout(_hideTimer);
    _hideTimer = null;
  }
  _hideDeadline = performance.now() + HIDE_DELAY;
  _hideTimer = setTimeout(_hideTimerFire, HIDE_DELAY);
}
document.addEventListener("mousemove", showControls);
document.addEventListener("mousedown", showControls);
/* ★★★ 兜底机制：setIgnoreMouseEvents forward 失效时，通过 main.js 1秒轮询鼠标位置心跳恢复控制栏 ★★★ */
ipcRenderer.on("overlay-mouse-activity", () => {
  showControls();
});
/* ================================================================
   Mouse event passthrough toggle
   ★★★ CRITICAL: This enables clicking on dock buttons and popups.
   With setIgnoreMouseEvents(true, {forward:true}), Chromium receives
   mousemove events but clicks pass through to MPV. We dynamically
   toggle passthrough OFF when cursor is over interactive elements.
   This mirrors the sidebar's mpv-sidebar-hover mechanism exactly.
   ================================================================ */

/* ★★★ FIX-4-PLUS (2026-05): 把 hover 状态机抽出为 _applyHoverState(el, source)
   供两条路径共用：
     - 路径 A（mousemove → checkHoverState）：原有行为完全保留
     - 路径 B（overlay-force-hover-check IPC）：由主进程 probe 驱动
   两条路径都只调用 _requestOverlayHover；Tauri 以 invoke ack 提交，Electron 仍由 send 驱动。★★★ */
function _isOverlayHoverInteractive(el) {
  /* [dvroot-D2 20260814] .mpv-resize-hot 加入白名单 = 缩放热区被探针判为"可交互", 覆盖层
     随即取消 WS_EX_TRANSPARENT 开始收鼠标 —— 这是无边框穿透窗口能拿到边缘 pointerdown 的唯一途径。
     热区 z-index:9 低于本文件所有 UI 层, 故 elementFromPoint 永远优先返回真正的控件, 二者不争。 */
  return !!el && !!el.closest && (!!el.closest(".dock") || !!el.closest(".dock-plot-wrap") || !!el.closest(".popup.open") || !!el.closest(".topbar") || !!el.closest(".vol-pill-wrap.open") || !!el.closest(".skip-prompt-btn") || !!el.closest("#progressWrap") || !!el.closest(".ovl-ep-flyout") || !!el.closest(".sub-search-fab") || !!el.closest(".mpv-resize-hot"));
}

/* 将 Rust 探针的窗口内物理坐标映射到 elementFromPoint 使用的实时 CSS 视口坐标。
   不能假定 GetDpiForWindow/96 等于 WebView 的 CSS 栅格比例：显示缩放切换、浏览器缩放或
   远程会话都可能让二者不同。显式 viewport 参数仅供契约测试；生产路径读取当前 DOM。 */
function _overlayProbePoint(data, viewportWidth, viewportHeight) {
  const payload = data || {};
  const px = Number(payload.physicalX);
  const py = Number(payload.physicalY);
  const physicalWidth = Number(payload.surfacePhysicalWidth);
  const physicalHeight = Number(payload.surfacePhysicalHeight);
  let cssWidth = Number(viewportWidth);
  let cssHeight = Number(viewportHeight);
  if (!Number.isFinite(cssWidth) || !(cssWidth > 0)) {
    cssWidth = typeof document !== "undefined" && document.documentElement ? Number(document.documentElement.clientWidth) : 0;
    if ((!Number.isFinite(cssWidth) || !(cssWidth > 0)) && typeof window !== "undefined") {
      cssWidth = Number(window.innerWidth);
    }
  }
  if (!Number.isFinite(cssHeight) || !(cssHeight > 0)) {
    cssHeight = typeof document !== "undefined" && document.documentElement ? Number(document.documentElement.clientHeight) : 0;
    if ((!Number.isFinite(cssHeight) || !(cssHeight > 0)) && typeof window !== "undefined") {
      cssHeight = Number(window.innerHeight);
    }
  }
  if (Number.isFinite(px) && Number.isFinite(py) && Number.isFinite(physicalWidth) && physicalWidth > 0 && Number.isFinite(physicalHeight) && physicalHeight > 0 && Number.isFinite(cssWidth) && cssWidth > 0 && Number.isFinite(cssHeight) && cssHeight > 0) {
    return {
      x: px * cssWidth / physicalWidth,
      y: py * cssHeight / physicalHeight
    };
  }
  const legacyX = Number(payload.x);
  const legacyY = Number(payload.y);
  if (Number.isFinite(legacyX) && Number.isFinite(legacyY)) {
    return {
      x: legacyX,
      y: legacyY
    };
  } else {
    return null;
  }
}
function _applyHoverState(el, source) {
  const interactive = _isOverlayHoverInteractive(el);
  _overlayHoverResizeOnly = interactive && !!el.closest(".mpv-resize-hot"); /* [cursorroot-20260918] 见其声明处 */
  _requestOverlayHover(interactive, source || "hover-check");
}

/* [vis-root 20260721] 统一拖动锁：主进度条与音量药丸持有 pointer capture 时，
   禁止覆盖层切回穿透并豁免自动隐藏。旧剧情卡进度拖动已随该界面退役。 */
function _overlayAnyDragActive() {
  /* [dvroot-D2 20260814] 第三把拖动锁: 窗口缩放期间同样禁止 mousemove 把覆盖层切回穿透,
     否则拖到一半光标离开热区 → 穿透 → 后续 pointerup 落进 mpv, 前端锁无法解除。
     用 window.* 而非模块级 let: 与既有 window._seekDragging 同范式, 且避免声明顺序造成的 TDZ。 */
  return !!window._seekDragging || !!_volDragging || !!window._mpvResizeDragging;
}
function checkHoverState(e) {
  /* 拖动期间锁定 hover, 防止 mousemove 把覆盖层切回穿透而中断拖动 [vis-root 20260721] 三锁统一 */
  if (_overlayAnyDragActive()) {
    return;
  }
  const el = document.elementFromPoint(e.clientX, e.clientY);
  if (!el) {
    _requestOverlayHover(false, "mousemove-empty");
    return;
  }
  _applyHoverState(el, "mousemove");
}
document.addEventListener("mousemove", checkHoverState);
document.addEventListener("mouseleave", () => {
  /* [vis-root 20260721] 闪隐根因根治(Tauri 门控): WS_EX_TRANSPARENT 穿透切换会把本窗从 OS 命中测试
     剔除 → WebView2 合成 WM_MOUSELEAVE → 本事件在鼠标仍物理悬于播放栏时假性触发, 整栏隐到半途又被
     下一拍探针活动拉回 = "闪隐"。Tauri 下 mouseleave 彻底退出显隐/hover 职责: "真离开"由 Rust 探针
     inside=false 权威接管(overlay-force-hover-check handler 的 probe-outside 分支, ≤50ms, 拍板二)。
     Electron 的 setIgnoreMouseEvents forward 模式无此假触发, 下方原行为逐字保留。 */
  if (_overlayUsesConfirmedInteraction) {
    return;
  }
  _requestOverlayHover(false, "document-mouseleave");
  /* [mega9req-20260621] R2: 鼠标离开 MPV 播放器 → 立即隐藏控制栏(无弹窗打开时); 同时清掉待定的 3 秒隐藏计时器 */
  if (!currentPopup) {
    if (_hideTimer) {
      clearTimeout(_hideTimer);
      _hideTimer = null;
    }
    try {
      applyControlsVisible(false, "mouse-leave");
    } catch (e) {}
  }
});

/* ★★★ FIX-4-PLUS (2026-05): 主进程覆盖层激活守卫 50ms 主动推送鼠标位置 ★★★
   收到后用 document.elementFromPoint + _applyHoverState 做 hover 判定，
   专治"用户静态悬停在按钮上但无 mousemove 导致按钮无法点击"场景。
   所有 setIgnoreMouseEvents(false) 仍通过 mpv-overlay-hover IPC 唯一写入点生效，
   与原 mousemove 路径共用 _overlayHovering 状态机，幂等守卫保证不会振荡。 */
ipcRenderer.on("overlay-force-hover-check", (event, data) => {
  try {
    _adoptOverlayInteractionState(data, false, true, false);
    /* [vis-root 20260721] 拖动锁门控(与 mousemove 路径 checkHoverState 首行守卫对齐): 拖拽中对
       非交互坐标/出界样本提交 hover=false 会让穿透落地、窗口级切断 pointer capture(拖拽中断 +
       假 mouseleave 连锁)。权威状态对账(_adoptOverlayInteractionState)保留在守卫之前 —— 只门控
       提交, 不门控对账。 */
    if (_overlayAnyDragActive()) {
      return;
    }
    if (data && data.inside === false) {
      _requestOverlayHover(false, "probe-outside");
      /* [vis-root 20260721] 拍板二: 探针 inside=false 是"真离开播放器"的唯一权威信号(全局光标 vs
         覆盖层窗口矩形, 移动中 ≤50ms 必达) → 无面板打开时立即隐藏并清计时器; 面板打开豁免
         (微决策2, 与原 mouseleave 的 !currentPopup 语义一致)。mouseleave 已整体退役。 */
      if (!currentPopup) {
        if (_hideTimer) {
          clearTimeout(_hideTimer);
          _hideTimer = null;
        }
        applyControlsVisible(false, "probe-outside");
      }
      return;
    }
    const point = _overlayProbePoint(data);
    if (!point || point.x < 0 || point.y < 0) {
      _requestOverlayHover(false, "probe-invalid");
      return;
    }
    const el = document.elementFromPoint(point.x, point.y);
    if (!el) {
      _requestOverlayHover(false, "probe-empty");
      return;
    }
    _applyHoverState(el, "probe");
  } catch (_) {}
});

/* ================================================================
   Popup manager — one popup at a time, toggle on re-click
   (identical logic to preview version)
   ================================================================ */
const POPUP_IDS = ["pEp", "pPro", "pDm", "pSkip", "pSub", "pAud", "pVer", "pSpeed", "pSeek", "pSearch", "pCine", "pChap", "pSet"]; /* [fsback-20260905] -pFit(画面迁入 pSet) */ /* [cinehero-single 20260729] pCine 走统一 openPopup/closeAll 生命周期 [iso2-B4] +pChap 章节/原盘标题 [ovlref-20260902] -pDecode(解码弹窗整链删除) */

/* [ovlref-20260902 用户拍板] 原 positionDecodePopup(pDecode 锚定 bDecode)随解码弹窗整链删除。 */
/* [verswitch-20260901] pVer 动态定位 — 精确居中于 bVer 正上方(复刻 positionSpeedPopup 范式 + 边缘钳制);
   不用固定 right: [ovlref-20260902] 该键现居右簇中段(音频轨道右侧, 原解码 D 键位), 自身按版本数据显隐、两侧按钮随缩放/精简模式变化, 固定值必然漂移。 */
function positionVerPopup() {
  var bv = $("bVer");
  var vp = $("pVer");
  if (!bv || !vp) {
    return;
  }
  var r = bv.getBoundingClientRect();
  var pw = 320; /* must match .popup.popup-ver width [verui-20260902] 300→320 */
  var left = Math.round(r.left + r.width / 2 - pw / 2);
  var maxLeft = Math.max(8, window.innerWidth - pw - 8);
  vp.style.left = Math.min(Math.max(8, left), maxLeft) + "px";
}
/* [dockswap-20260902] pChap 动态定位 — 章节键入左簇后精确居中于 bChap 正上方(同 positionSpeedPopup 范式 + 边缘钳制) */
function positionChapPopup() {
  var bc = $("bChap");
  var cp = $("pChap");
  if (!bc || !cp) {
    return;
  }
  var r = bc.getBoundingClientRect();
  var pw = 300; /* must match .popup.popup-chap width */
  var left = Math.round(r.left + r.width / 2 - pw / 2);
  var maxLeft = Math.max(8, window.innerWidth - pw - 8);
  cp.style.left = Math.min(Math.max(8, left), maxLeft) + "px";
}
/* [ovlset-20260902] pSet 动态定位 — 精确居中于 bSet 正上方(右缘钳制: 设置键贴近屏右) */
function positionSetPopup() {
  var bs = $("bSet");
  var sp = $("pSet");
  if (!bs || !sp) {
    return;
  }
  var r = bs.getBoundingClientRect();
  var pw = 280; /* must match .popup.popup-set width [ovlref-20260902] 252→280 容纳参考图行版式 */
  var left = Math.round(r.left + r.width / 2 - pw / 2);
  var maxLeft = Math.max(8, window.innerWidth - pw - 8);
  sp.style.left = Math.min(Math.max(8, left), maxLeft) + "px";
}
let currentPopup = null;
function openPopup(id) {
  if (currentPopup === id) {
    closeAll();
    return;
  }
  closeAll();
  $(id).classList.add("open");
  currentPopup = id;
}
function closeAll() {
  if (currentPopup) {}
  /* pSearch 关闭收敛: closeAll 的任何路径统一补走 closeOvlSearch(幂等)，清选集视图态。 */
  var _wasSearchOpen = false;
  try {
    var _psEl = $("pSearch");
    _wasSearchOpen = !!_psEl && !!_psEl.classList.contains("open");
  } catch (e) {}
  POPUP_IDS.forEach(id => $(id).classList.remove("open"));
  currentPopup = null;
  if (_wasSearchOpen && typeof closeOvlSearch === "function") {
    try {
      closeOvlSearch();
    } catch (e) {}
  }
  /* [cinehero-single 20260729] 任意关闭路径统一复位 Hero 的 ARIA、简介展开态和 body 生命周期标记。 */
  if (typeof _cineOnCloseAll === "function") {
    _cineOnCloseAll();
  }
  /* ★★★ 关闭弹幕搜索视图（重置为设置视图）★★★ */
  if (typeof closeDmSearch === "function" && _dmSearchOpen) {
    closeDmSearch();
  }
  /* [B3-20260616] 关闭统一搜索海报墙时清理向右选集浮层 */
  if (typeof _ovlRemoveEpFlyout === "function") {
    _ovlRemoveEpFlyout();
  }
  /* ★★★ 关闭弹幕面板时重置到主菜单 ★★★ */
  if (typeof dmShowMain === "function") {
    dmShowMain();
  }
  /* Reset search input state when closing episode panel */
  try {
    const si = $("epSearchInput");
    if (si && document.activeElement === si) {
      si.blur();
    }
  } catch (e) {}
  /* ★★★ 批次2/3修复：关闭面板时重置跳过输入框焦点状态 ★★★ */
  try {
    const active = document.activeElement;
    if (active && active.classList.contains("skip-segment")) {
      active.blur();
    }
  } catch (e) {}
  _overlayReleaseKeyboard("close-all", false);
}

/* Info panel is independent — stays open while other popups toggle */
/* info 面板打开时每 500ms 轮询视频实时信息；吞吐标签由后端按实际代理传输/MPV输入来源明确返回。 */
let _videoInfoTimer = null;
function toggleInfo() {
  $("pInfo").classList.toggle("open");
  const isOpen = $("pInfo").classList.contains("open");
  if (_videoInfoTimer) {
    clearInterval(_videoInfoTimer);
    _videoInfoTimer = null;
  }
  if (isOpen) {
    _videoInfoTimer = setInterval(requestVideoInfo, 500);
  }
}

/* ================================================================
   Button → action wiring (IPC calls to main.js)
   ================================================================ */
$("bEp").onclick = () => {
  openPopup("pEp");
  if (currentPopup === "pEp") {
    buildEpStrip();
  }
};
$("bPro").onclick = () => {
  openPopup("pPro");
  /* 每次打开 PRO 面板均刷新 Rust 权限真相源。 */
  refreshOverlayProStatus();
};
/* [fsback-20260905 用户拍板] 原 bFit.onclick(pFit) 随画面迁入设置面板删除; 三行 .fit-row 的选择逻辑见下方 syncFit 段 */
/* [ovlref-20260902 用户拍板] 原 bDecode.onclick(pDecode)随解码 D 键整链删除, 解码三档见 pSet */
$("bDm").onclick = () => {
  openPopup("pDm");
  if (currentPopup === "pDm") {
    dmShowMain();
  }
};
$("bSub").onclick = () => {
  openPopup("pSub");
  if (currentPopup === "pSub") {
    subShowMain();
    subLoadTracks();
    subLoadSettings();
  }
};
$("bAud").onclick = () => {
  openPopup("pAud");
  if (currentPopup === "pAud") {
    audLoadTracks();
  }
};
/* [verswitch-20260901] 版本按钮(当前条目带版本数据即可见, 见 _verSyncButton) */
if ($("bVer")) {
  $("bVer").onclick = () => {
    positionVerPopup();
    openPopup("pVer");
    if (currentPopup === "pVer") {
      verLoadVersions();
    }
  };
}
/* [iso2-B4 20260714] 章节按钮(有章节数据才可见, 见 _chapSyncButton); 点击语义同原 bInfo(纯点击, 不进 hoverMap; [fsback-20260905] 信息入口现为设置面板行) */
if ($("bChap")) {
  $("bChap").onclick = () => {
    positionChapPopup();
    openPopup("pChap");
    if (currentPopup === "pChap") {
      _chapBuildMenu();
    }
  };
}
$("bSkip").onclick = () => {
  openPopup("pSkip");
  if (currentPopup === "pSkip") {
    ovLoadSkipSettings();
  }
};
if ($("bPlot")) {
  $("bPlot").onclick = e => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") {
        e.stopImmediatePropagation();
      }
    }
    if (typeof _suppressPassthroughClick === "function") {
      _suppressPassthroughClick(500, "plot-pill-click");
    }
    /* [cinehero-single 20260729] 点击剧情简介直接开关唯一 Hero 视图；点击语义刻意不进 hoverMap。 */
    if (typeof cineOpen === "function") {
      if (currentPopup === "pCine") {
        cineClose();
      } else {
        cineOpen();
      }
    }
  };
}

/* ★★★ 悬停展开面板(2026.05 新增 · 与世界顶级播放器一致) ★★★
   设计:鼠标进入按钮 → 立即展开面板;离开按钮/面板 250ms 后自动隐藏。
        从按钮飞向面板途中(间隙穿越)由 enterPopup 取消 timer 救回。
   防御:
     1) 输入框 focused 时禁止自动关闭 — 防止用户在搜索/集号输入时面板消失
     2) 保留所有原 onclick — 键盘 Tab / 触屏用户兜底
     3) 媒体信息不参与悬停(它是独立 toggle,语义不同; [fsback-20260905] 入口已由 bInfo 迁为设置面板行 #setInfoRow)
     4) 250ms 行业标准延迟 — macOS Dock / Plex / Infuse 同款 */
(function setupHoverPopups() {
  var HOVER_CLOSE_DELAY_MS = 250;
  var _hoverCloseTimer = null;
  function _cancelHoverClose() {
    if (_hoverCloseTimer) {
      clearTimeout(_hoverCloseTimer);
      _hoverCloseTimer = null;
    }
  }
  function _scheduleHoverClose() {
    _cancelHoverClose();
    _hoverCloseTimer = setTimeout(function () {
      _hoverCloseTimer = null;
      /* [batch9-20260620] 弹幕/字幕搜索界面防鼠标移开消失: #pSearch 打开时永不 hover-close, 仅靠 X/返回键显式关(避免鼠标移开就被收掉→被迫重搜) */
      if (currentPopup === "pSearch") {
        return;
      }
      /* [iso2-fix2 20260714] pChap 同待遇: bChap 是纯点击键却物理夹在 bAud/bSkip 两个 hover 键
         之间 —— 从 hover 键滑入并在 250ms 内点击, 残存定时器会秒关刚点开的章节弹窗。显式豁免,
         切换其它弹窗/点章节项/外部关闭路径不受影响(同 pSearch 范式)。 */
      if (currentPopup === "pChap") {
        return;
      }
      /* 输入框聚焦保护:用户正在 epSearchInput / dmSearchInput 输入时不关
         [popmin-20260927 用户拍板·底层根治] 开关(复选框)与跳过时间框(skip-segment)获焦不再拦住关闭: 点过开关后焦点留在隐藏的
         复选框上、填过的时间框焦点残留, 原判据让关闭被跳过且此后不再重排 → 面板一直算开着 → 3 秒自动隐藏见面板开着即放弃 →
         控件与光标不再隐藏(用户反馈: 点过画质升级 / 自动跳转后鼠标移开面板不自动隐藏)。关闭走 closeAll(时间框失焦 → 按原有失焦语义保存)。 */
      var ae = document.activeElement;
      if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA") && ae.type !== "checkbox" && (!ae.classList || !ae.classList.contains("skip-segment")) && ae.closest && ae.closest(".popup.open")) {
        return;
      }
      if (currentPopup) {
        closeAll();
      }
    }, HOVER_CLOSE_DELAY_MS);
  }
  function _openOnHover(popupId, onOpenSideEffect) {
    _cancelHoverClose();
    if (currentPopup === popupId) {
      return;
    } /* 已经打开,无需切换 */
    /* 跨 popup 切换:closeAll → 打开新的;同一 hover 体验 */
    if (currentPopup) {
      closeAll();
    }
    /* 直接调用底层流程,避开 openPopup 的"同 id 切换关闭"分支 */
    var el = $(popupId);
    if (!el) {
      return;
    }
    el.classList.add("open");
    currentPopup = popupId;
    if (typeof onOpenSideEffect === "function") {
      try {
        onOpenSideEffect();
      } catch (_) {}
    }
  }

  /* 6 个面板按钮的 mouseenter — 每个对应原 onclick 的副作用(buildEpStrip/dmShowMain 等) */
  var hoverMap = [{
    btn: "bEp",
    popup: "pEp",
    side: function () {
      if (typeof buildEpStrip === "function") {
        buildEpStrip();
      }
    }
  }, {
    btn: "bPro",
    popup: "pPro",
    side: function () {
      refreshOverlayProStatus();
    }
  }, {
    btn: "bDm",
    popup: "pDm",
    side: function () {
      if (typeof dmShowMain === "function") {
        dmShowMain();
      }
    }
  }, {
    btn: "bSub",
    popup: "pSub",
    side: function () {
      if (typeof subShowMain === "function") {
        subShowMain();
      }
      if (typeof subLoadTracks === "function") {
        subLoadTracks();
      }
      if (typeof subLoadSettings === "function") {
        subLoadSettings();
      }
    }
  }, {
    btn: "bSkip",
    popup: "pSkip",
    side: function () {
      if (typeof ovLoadSkipSettings === "function") {
        ovLoadSkipSettings();
      }
    }
  }, {
    btn: "bAud",
    popup: "pAud",
    side: function () {
      if (typeof audLoadTracks === "function") {
        audLoadTracks();
      }
    }
  }, {
    btn: "bVer",
    popup: "pVer",
    side: function () {
      if (typeof positionVerPopup === "function") {
        positionVerPopup();
      }
      if (typeof verLoadVersions === "function") {
        verLoadVersions();
      }
    }
  }, {
    btn: "bSet",
    popup: "pSet",
    side: function () {
      if (typeof positionSetPopup === "function") {
        positionSetPopup();
      }
      if (typeof _setDecodeExpand === "function") {
        _setDecodeExpand(false, true);
      }
      if (typeof _setFitExpand === "function") {
        _setFitExpand(false, true);
      }
      if (typeof _syncInfoRow === "function") {
        _syncInfoRow();
      }
    }
  }, /* [fsback-20260905] 同上 */ /* [ovlset-20260902] [ovlref-20260902] 悬停打开亦无动画复位「解码模式」折叠态(_openOnHover 已保证此刻是刚打开) */
  {
    btn: "bSpeed",
    popup: "pSpeed",
    side: function () {
      if (typeof positionSpeedPopup === "function") {
        positionSpeedPopup();
      }
      if (typeof speedHighlight === "function") {
        speedHighlight();
      }
    }
  }, {
    btn: "bSeek",
    popup: "pSeek",
    side: function () {
      if (typeof positionSeekPopup === "function") {
        positionSeekPopup();
      }
      if (typeof seekHighlight === "function") {
        seekHighlight();
      }
    }
  }];
  hoverMap.forEach(function (entry) {
    var b = $(entry.btn);
    var p = $(entry.popup);
    if (!b || !p) {
      return;
    }
    b.addEventListener("mouseenter", function () {
      _openOnHover(entry.popup, entry.side);
    });
    b.addEventListener("mouseleave", function () {
      _scheduleHoverClose();
    });
    p.addEventListener("mouseenter", function () {
      _cancelHoverClose();
    });
    p.addEventListener("mouseleave", function () {
      _scheduleHoverClose();
    });
  });
})();

/* [fsback-20260905 用户拍板] 「媒体信息」入口迁入设置面板(#setInfoRow): 语义不变 = toggleInfo 单一入口 + 打开即刷新;
   行尾状态字随面板开合同步(_syncInfoRow 也挂在面板打开与两条外部关闭路径上)。 */
function _syncInfoRow() {
  var cur = $("setInfoCur");
  var row = $("setInfoRow");
  var panel = $("pInfo");
  var open = !!panel && !!panel.classList.contains("open");
  if (cur) {
    cur.textContent = open ? "显示中" : "隐藏";
  }
  if (row) {
    row.setAttribute("aria-pressed", open ? "true" : "false");
  }
}
if ($("setInfoRow")) {
  $("setInfoRow").onclick = () => {
    toggleInfo();
    if ($("pInfo").classList.contains("open")) {
      requestVideoInfo();
    }
    _syncInfoRow();
  };
}
/* [fsback-20260905 用户拍板] 全屏键回到底栏(设置键右侧): 复用既有 mpv-toggle-fullscreen 命令(与双击视频区/快捷键/顶栏窗控同一 Rust 入口);
   图标随 topbar-state.fullscreen 切换(_fsSyncButton, 见 topbar-state 处理器)。 */
$("bFS").onclick = () => ipcRenderer.invoke("mpv-toggle-fullscreen");
function _fsSyncButton(full) {
  var btn = $("bFS");
  var enter = $("bFSEnter");
  var exit = $("bFSExit");
  if (!btn) {
    return;
  }
  if (enter) {
    enter.style.display = full ? "none" : "";
  }
  if (exit) {
    exit.style.display = full ? "" : "none";
  }
  btn.title = full ? "退出全屏" : "全屏";
}
/* [ovlset-20260902] 原 bFS(mpv-toggle-fullscreen)键位改为设置键 → [fsback-20260905 用户拍板] bFS 回到设置键右侧(见上方接线), 双击视频区(overlay-passthrough-dblclick / Lua mbtn_left_dbl)、快捷键与顶栏窗控照旧同走一条 Rust 命令 */
$("bSet").onclick = () => {
  positionSetPopup();
  if (currentPopup !== "pSet" && typeof _setDecodeExpand === "function") {
    _setDecodeExpand(false, true);
  }
  if (currentPopup !== "pSet" && typeof _setFitExpand === "function") {
    _setFitExpand(false, true);
  }
  if (typeof _syncInfoRow === "function") {
    _syncInfoRow();
  }
  openPopup("pSet");
}; /* [fsback-20260905] 画面行同调复位折叠 + 信息行状态同步 */ /* [ovlref-20260902] 即将打开(非点击收起)时无动画复位「解码模式」折叠态 */
$("bPip").onclick = () => ipcRenderer.invoke("mpv-toggle-pip");

/* ════════════════════════════════════════════════════════════════
   [pipkit 20260723] 锁定 + 小窗精简播放栏 + PiP 状态感知 — 逻辑总块
   ── 状态载体全部为 body 类(纯 CSS 门控, 显隐引擎/契约测试切片零触碰):
      is-pip     Rust "toggle-pip" 事件权威驱动(进出 PIP + 会话终点复位广播);
      pip-simple 精简播放栏偏好(会话内记忆, 仅与 is-pip 同时在场才生效);
      ui-locked  锁定播放栏(reset-ready 会话终点自动解锁)。
   ════════════════════════════════════════════════════════════════ */
var _LOCK_ICON_OPEN = "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 9.9-1\"/>";
var _LOCK_ICON_CLOSED = "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>";
var _SIMPLE_ICON_COLLAPSE = "<path d=\"m7 20 5-5 5 5\"/><path d=\"m7 4 5 5 5-5\"/>"; /* 收拢=进入精简 */
var _SIMPLE_ICON_EXPAND = "<path d=\"m7 15 5 5 5-5\"/><path d=\"m7 9 5-5 5 5\"/>"; /* 展开=回到正常 */
function _syncLockBtn() {
  var b = $("bLock");
  if (!b) {
    return;
  }
  var locked = document.body.classList.contains("ui-locked");
  b.classList.toggle("locked", locked);
  b.title = locked ? "解锁播放栏" : "锁定播放栏";
  var ic = $("bLockIcon");
  if (ic) {
    ic.innerHTML = locked ? _LOCK_ICON_CLOSED : _LOCK_ICON_OPEN;
  }
}
function _syncSimpleBtn() {
  var b = $("bSimple");
  if (!b) {
    return;
  }
  var simple = document.body.classList.contains("pip-simple");
  b.classList.toggle("lit-simple", simple);
  b.title = simple ? "完整播放栏" : "精简播放栏";
  var ic = $("bSimpleIcon");
  if (ic) {
    ic.innerHTML = simple ? _SIMPLE_ICON_EXPAND : _SIMPLE_ICON_COLLAPSE;
  }
}
$("bLock").onclick = () => {
  var locking = !document.body.classList.contains("ui-locked");
  if (locking) {
    /* 锁定入口先收干净交互态: 面板/音量药丸全关(CSS 硬锁是第二道保险), 语义=市面播放器锁 */
    try {
      closeAll();
    } catch (e) {}
    try {
      volClosePill();
    } catch (e) {}
  }
  document.body.classList.toggle("ui-locked", locking);
  _syncLockBtn();
  showOverlayToast(locking ? "播放栏已锁定" : "播放栏已解锁", 1600);
};
$("bSimple").onclick = () => {
  /* 切换瞬间关闭所有已开面板: 精简模式将 display:none 掉部分面板的锚点按钮, 防悬空面板残留 */
  try {
    closeAll();
  } catch (e) {}
  document.body.classList.toggle("pip-simple");
  _syncSimpleBtn();
  _dockScaleSchedule(); /* 簇显隐变化 → 立即重解统一缩放(RO 兜底, 此为确定性显式驱动) */
};
/* PiP 权威状态: Rust mpv_toggle_pip 每次切换 emit("toggle-pip",{isPip}); 硬关闭/崩溃收敛
   两处 reset_pip_state 亦补发 isPip:false([pipkit] Rust 侧) → 前后端状态零漂移;
   软关闭不发(PIP 视觉延续, 与后端 P2-PIP 语义逐字对齐)。 */
ipcRenderer.on("toggle-pip", function (_e, data) {
  var isPip = !!data && !!data.isPip;
  document.body.classList.toggle("is-pip", isPip);
  _tbApplyState({
    pip: isPip
  }); /* [maxroot-20261002] 顶栏第 3 键在小窗态 = 退出小窗(动作 + 提示) */
  _syncSimpleBtn();
  _pipUiScaleApply();
  _dockScaleSchedule();
});
/* 小窗下 LOGO/杜比标识同比例自适应: k = clamp(0.34, 视口宽/1492, 1)。
   1492 = 本工程设计基准宽(主窗/覆盖层默认宽, tauri.conf 同源) → 正常尺寸下 k=1 无感,
   PIP(工作区 1/3 宽)下与窗口同比连续缩小; 0.34 下限保住 320px 极小窗的可辨识度。
   resize + toggle-pip 双驱动, 与 dockscale 引擎同为"读视口→写变量"单向流, 无反馈回路。 */
var _PIP_UI_BASE_W = 1492;
var _PIP_UI_MIN_SCALE = 0.34;
function _pipUiScaleApply() {
  var doc = document.documentElement;
  if (!doc) {
    return;
  }
  if (!document.body.classList.contains("is-pip")) {
    doc.style.removeProperty("--pip-ui-scale");
    return;
  }
  var w = doc.clientWidth || window.innerWidth || _PIP_UI_BASE_W;
  var k = Math.max(_PIP_UI_MIN_SCALE, Math.min(1, w / _PIP_UI_BASE_W));
  doc.style.setProperty("--pip-ui-scale", String(Math.round(k * 1000) / 1000));
}
window.addEventListener("resize", _pipUiScaleApply);
_syncLockBtn();
_syncSimpleBtn();
_pipUiScaleApply();
$("bShot").onclick = () => {
  // [P6] 截图 + 写剪贴板, 据 Rust 返回的 clipboardSuccess 给 toast 反馈
  ipcRenderer.invoke("mpv-screenshot-to-clipboard-and-cache").then(res => {
    if (res && res.success) {
      if (res.clipboardSuccess) {
        showOverlayToast("截图已复制到剪贴板", 2000);
      } else {
        showOverlayToast("截图已保存,剪贴板写入失败", 2600);
      }
    } else {
      showOverlayToast("截图失败", 2000);
    }
  }).catch(() => showOverlayToast("截图失败", 2000));
};

/* ================================================================
   【方案乙】DV/HDR 按钮 — 纯状态指示（非开关）
   - SDR 内容下按钮隐藏，理论上不会触发点击（防御性兜底）
   - 普通用户 + DV/HDR → Toast 升级提示（吸引转化）
   - Pro 用户   + DV/HDR → Toast 显示满血运行中（高级感反馈）
   - Pro 用户的满血优化由 mpv-pro.conf + profiles.conf 后台全自动运行，点击不切换任何参数
   ================================================================ */
$("bDV").onclick = async () => {
  /* SDR 内容下按钮已 display:none（防御性兜底：即使被调用也什么都不做） */
  if (_overlayCurrentDvType === "sdr") {
    return;
  }

  /* 非 Pro 用户：二次校验 Pro 状态（防首次查询失败） */
  if (!_overlayIsPro) {
    try {
      const result = await ipcRenderer.invoke("mpv-check-pro-status");
      _overlayIsPro = !!result && !!result.isPro;
    } catch (e) {
      _overlayIsPro = false;
    }
    syncPro();
    syncDvButton();
    if (!_overlayIsPro) {
      /* 普通用户 + DV/HDR 内容 → 升级提示（精准转化：只在 DV/HDR 片源下出现） */
      showOverlayToast("您正在观看杜比视界 / HDR 片源，升级 PRO 享受满血画质增强", 3000);
      return;
    }
  }

  /* Pro 用户 + DV/HDR 内容 → 高级感反馈（满血优化正在后台全自动运行） */
  showOverlayToast("✓ 杜比视界 / HDR 满血优化正在运行", 2500);
};

/* [mpvbatch-req3/req4] 覆盖层 OSD 显示函数: 字幕延迟(中上方 LOGO 下方) + 快进/快退闪现(正中央) */
var _osdMsgTimer = null;
/* [dmhotkeys-20260908] 延迟 OSD 通用化: 字幕延迟(user-data/kop-subdelay)与弹幕延迟(user-data/polaris-danmaku-delay)共用同一药丸, 仅文案前缀不同 */
function _kopShowDelayOsd(label, raw) {
  var el = document.getElementById("osdCenterMsg");
  if (!el) {
    return;
  }
  var val = parseFloat(String(raw == null ? "" : raw).split(":")[0]);
  if (isNaN(val)) {
    return;
  }
  el.textContent = label + "  " + (val > 0 ? "+" : "") + val.toFixed(1) + " s";
  el.classList.add("show");
  if (_osdMsgTimer) {
    clearTimeout(_osdMsgTimer);
  }
  _osdMsgTimer = setTimeout(function () {
    el.classList.remove("show");
  }, 1600);
}
function _kopShowSubDelay(raw) {
  _kopShowDelayOsd("字幕延迟", raw);
}
/* [dmhotkeys-20260908 用户拍板] 弹幕同步偏移快捷键回传: polaris-danmaku.lua 调整 cfg.delay 后写 user-data/polaris-danmaku-delay="值:nonce"
   → 覆盖层回写 S.dmDelay + 滑块/数值(真源已在 Lua 侧生效, 此处不再 sendDmConfig 回推同值), 并复用中上方延迟 OSD。
   S.dmDelay 回写是必要的: 之后任一滑块触发的 sendDmConfig 都整包携带 delay, 不回写就会把旧值压回 Lua(状态分叉)。 */
function _kopSyncDmDelayFromHotkey(raw) {
  var val = parseFloat(String(raw == null ? "" : raw).split(":")[0]);
  if (isNaN(val)) {
    return;
  }
  S.dmDelay = val;
  try {
    var _ds = $("sDelay");
    if (_ds) {
      _ds.value = String(val);
    }
    var _dv = $("vDelay");
    if (_dv) {
      _dv.textContent = val + "s";
    }
  } catch (e) {}
  _kopShowDelayOsd("弹幕延迟", raw);
}
/* [dmhotkeys-20260908 用户拍板] 同步行快捷键提示: 读 Rust 真源 mpvHotkeysV1(mpv-get-hotkeys, 与设置页「MPV 快捷键」同一命令),
   进入显示设置子面板时回填当前键位; 键名显示规则镜像 mpv-hotkey-settings.js keyLabel。取不到时留空(提示行 :empty 自动隐藏)。 */
var _KOP_KEY_LABELS = {
  SPACE: "Space",
  LEFT: "←",
  RIGHT: "→",
  UP: "↑",
  DOWN: "↓",
  PGUP: "Page Up",
  PGDWN: "Page Down",
  INS: "Insert",
  DEL: "Delete",
  BS: "Backspace",
  ENTER: "Enter"
};
function _kopHotkeyLabel(value) {
  return String(value || "").split("+").map(function (part) {
    return _KOP_KEY_LABELS[part] || part;
  }).join(" + ");
}
function _kopSetHotkeyHint(id, text) {
  var el = $(id);
  if (!el) {
    return;
  }
  el.textContent = text || "";
  var row = el.previousElementSibling;
  if (row && row.classList && row.classList.contains("sub-row")) {
    row.classList.toggle("has-hotkey-hint", !!text);
  }
}
function _kopRefreshHotkeyHints() {
  ipcRenderer.invoke("mpv-get-hotkeys").then(function (cfg) {
    if (!cfg || typeof cfg !== "object") {
      cfg = {};
    }
    function pair(minus, plus) {
      if (!cfg[minus] || !cfg[plus]) {
        return "";
      }
      return "快捷键  " + _kopHotkeyLabel(cfg[minus]) + " 提前 · " + _kopHotkeyLabel(cfg[plus]) + " 延后";
    }
    _kopSetHotkeyHint("subDelayHotkeyHint", pair("sub_delay_minus", "sub_delay_plus"));
    _kopSetHotkeyHint("dmDelayHotkeyHint", pair("dm_delay_minus", "dm_delay_plus"));
  }).catch(function () {
    _kopSetHotkeyHint("subDelayHotkeyHint", "");
    _kopSetHotkeyHint("dmDelayHotkeyHint", "");
  });
}
var _SEEK_ICON_FWD = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M4 5.5 13 12l-9 6.5z\"/><path d=\"M12.5 5.5 21.5 12l-9 6.5z\"/></svg>";
var _SEEK_ICON_REW = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M20 5.5 11 12l9 6.5z\"/><path d=\"M11.5 5.5 2.5 12l9 6.5z\"/></svg>";
var _seekFlashTimer = null;
function _kopShowSeekFlash(raw) {
  var box = document.getElementById("seekFlash");
  if (!box) {
    return;
  }
  var parts = String(raw == null ? "" : raw).split(":");
  var dir = parts[0];
  var secs = parseInt(parts[1], 10);
  if (dir !== "fwd" && dir !== "rew") {
    return;
  }
  if (isNaN(secs)) {
    secs = 0;
  }
  var ic = document.getElementById("seekFlashIcon");
  var sc = document.getElementById("seekFlashSecs");
  if (ic) {
    ic.innerHTML = dir === "fwd" ? _SEEK_ICON_FWD : _SEEK_ICON_REW;
  }
  if (sc) {
    sc.textContent = secs + "s";
  }
  box.classList.add("show");
  if (_seekFlashTimer) {
    clearTimeout(_seekFlashTimer);
  }
  _seekFlashTimer = setTimeout(function () {
    box.classList.remove("show");
  }, 700);
}

/* [R8a 20260621] 播放/暂停 居中视觉反馈: 复用 .seek-flash 玻璃圆(与快进/快退完全一致风格), 独立 #playFlash + _playFlashTimer 防与 seek 闪现互相 clearTimeout 打架 */
var _PLAY_ICON_PLAY = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" stroke=\"none\"><path d=\"M5 3.87v16.26a1 1 0 0 0 1.5.87l14-8.13a1 1 0 0 0 0-1.74l-14-8.13A1 1 0 0 0 5 3.87z\"/></svg>";
var _PLAY_ICON_PAUSE = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" stroke=\"none\"><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1.5\"/></svg>";
var _playFlashTimer = null;
var _lastPausedState;
function _kopShowPlayFlash(paused) {
  var box = document.getElementById("playFlash");
  if (!box) {
    return;
  }
  var ic = document.getElementById("playFlashIcon");
  if (ic) {
    ic.innerHTML = paused ? _PLAY_ICON_PLAY : _PLAY_ICON_PAUSE;
  }
  box.classList.add("show");
  if (_playFlashTimer) {
    clearTimeout(_playFlashTimer);
  }
  _playFlashTimer = setTimeout(function () {
    box.classList.remove("show");
  }, 600);
}

/* 【批次 5 新增】监听 mpv-event，解析 user-data/dv-current-type 属性变化 */
/* [subsel-20260920 用户拍板·底层根治] 字幕列表改为事件驱动: Rust 观察 sid / secondary-sid / track-list(mpv_ctrl.rs observe_mpv
   + property-change 白名单同批放行) → 字幕面板打开时按当前子面板重建列表。此前列表只在打开/悬停/自身切换后以 150~200ms
   定时器"猜"一次; 换片沿用轨、首帧后 0/2/6/12s 的自动双语、无效轨复位等异步写入全部不可见 → 勾选延迟/错勾。 */
var _kopSubListRefreshTimer = null;
function _kopScheduleSubListRefresh() {
  if (_kopSubListRefreshTimer) {
    clearTimeout(_kopSubListRefreshTimer);
  }
  _kopSubListRefreshTimer = setTimeout(function () {
    _kopSubListRefreshTimer = null;
    if (currentPopup !== "pSub") {
      return;
    }
    try {
      subLoadTracks();
    } catch (_e) {}
    try {
      var _c = $("subPanelMain").parentElement.classList;
      if (_c.contains("show-secondary")) {
        secLoadTracks();
      }
    } catch (_e2) {}
  }, 60);
}
ipcRenderer.on("mpv-event", (event, payload) => {
  try {
    const data = payload && payload.data || payload;
    if (!data) {
      return;
    }
    if (data.event === "property-change" && (data.name === "sid" || data.name === "secondary-sid" || data.name === "track-list")) {
      _kopScheduleSubListRefresh();
      return;
    }
    if (data.event === "property-change" && data.name === "user-data/dv-current-type") {
      _overlayCurrentDvType = data.data || "sdr";
      /* 切换视频后重置手动增强开关（新内容可能不支持） */
      if (_overlayCurrentDvType === "sdr") {
        _dvButtonActive = false;
      }
      syncDvButton();
    }
    if (data.event === "property-change" && data.name === "user-data/polaris-output-mode") {
      _overlayOutputMode = String(data.data || "pending").toLowerCase();
      try {
        if (window._syncColorCalibLockByOutput) {
          window._syncColorCalibLockByOutput();
        }
      } catch (e) {}
    }
    /* [mpvbatch-req3] 字幕延迟: kop-keys.lua 写 user-data/kop-subdelay="值:nonce" → 中上方 LOGO 下方显示 */
    if (data.event === "property-change" && data.name === "user-data/kop-subdelay") {
      _kopShowSubDelay(data.data);
    }
    /* [dmhotkeys-20260908] 弹幕同步偏移: polaris-danmaku.lua 写 user-data/polaris-danmaku-delay="值:nonce"(mpv_ctrl 观察表 25 + 白名单已放行) → 回写滑块 + OSD */
    if (data.event === "property-change" && data.name === "user-data/polaris-danmaku-delay") {
      _kopSyncDmDelayFromHotkey(data.data);
    }
    /* [mpvbatch-req4] 快进/快退: kop-keys.lua 写 user-data/kop-seek-flash="fwd|rew:秒:nonce" → 正中央闪现 */
    if (data.event === "property-change" && data.name === "user-data/kop-seek-flash") {
      _kopShowSeekFlash(data.data);
    }
    if (data.event === "seek") {
      _kopNoteSeekEvent();
    }
    if (data.event === "playback-restart") {
      _kopNoteSeekSettled();
    }
    /* 【防御性修复 #3】file-loaded 或 playback-restart 事件时主动拉取一次当前 DV 类型
       弥补 observe_property 对 user-data 动态子属性初始值推送不可靠的问题 */
    if (data.event === "file-loaded" || data.event === "playback-restart") {
      /* 延迟 350ms 确保 Lua 脚本 detect_and_publish 已经执行完写入 */
      setTimeout(() => {
        ipcRenderer.invoke("mpv-get-dv-current-type").then(res => {
          const newType = res && res.type || "sdr";
          if (newType !== _overlayCurrentDvType) {
            _overlayCurrentDvType = newType;
            if (_overlayCurrentDvType === "sdr") {
              _dvButtonActive = false;
            }
            syncDvButton();
          }
        }).catch(() => {});
      }, 350);
    }
  } catch (e) {}
});

/* 初始同步（首帧前先按 sdr 显示锁定） */
syncDvButton();

/* 【防御性修复 #3】overlay 启动时主动查询一次当前 DV 类型
   覆盖场景：overlay 启动晚于 mpv 的 file-loaded 事件，消息被丢弃 */
ipcRenderer.invoke("mpv-get-dv-current-type").then(res => {
  const t = res && res.type || "sdr";
  if (t !== _overlayCurrentDvType) {
    _overlayCurrentDvType = t;
    if (_overlayCurrentDvType === "sdr") {
      _dvButtonActive = false;
    }
    syncDvButton();
  }
}).catch(() => {});

/* 覆盖 overlay 晚于 file-loaded 才创建的场景；observe_property 仍是后续变化的权威推送。 */
ipcRenderer.invoke("mpv-get-property", "user-data/polaris-output-mode").then(mode => {
  _overlayOutputMode = String(mode || "pending").toLowerCase();
  try {
    if (window._syncColorCalibLockByOutput) {
      window._syncColorCalibLockByOutput();
    }
  } catch (e) {}
}).catch(() => {});

/* Pro 状态事件只作为失效通知：先立即锁定，再重新查询 Rust 权限真相源。
   不信任事件载荷中的宽松字段，避免 active/valid 等不同语义误授予 UI 权限。 */
ipcRenderer.on("pro-status-changed", () => {
  _dvButtonActive = false;
  applyOverlayProStatus(false);
  refreshOverlayProStatus();
});

/* [diskclamp-20260905 用户拍板] 容量档被缓存卷可用空间封顶: 事件由 Rust 在首帧后进入磁盘档时发出, 此刻主窗已隐藏,
   播放期唯一可见表面是覆盖层 → 在这里提示一次(每次运行一次, 与主窗设置页摘要"受磁盘限制"同源同事实)。 */
let _diskClampNotified = false;
ipcRenderer.on("mpv-cache-disk-clamped", (_ev, info) => {
  if (_diskClampNotified) {
    return;
  }
  _diskClampNotified = true;
  const freeGiB = (Number(info && info.freeMiB) / 1024).toFixed(1);
  showOverlayToast("缓存磁盘仅剩 " + freeGiB + " GiB，本次预缓存已按可用空间封顶；可在设置中更换缓存目录", 4200);
});

/* ================================================================
   音频输出策略
   - UI 只提交一份完整策略；不再分别写 user-config 与运行中 MPV 属性。
   - Rust 校验 PRO、WASAPI 设备和编码，并只在下一次创建 MPV 前应用。
   - 源码直通不支持倍速；UI 负责说明，Rust 负责最终不可绕过的约束。
   ================================================================ */
(function initAudioOutputPolicy() {
  const section = $("audioOutputSection");
  const modeButtons = Array.from(document.querySelectorAll("#audioOutputModes [data-audio-mode]"));
  const passthroughFields = $("audioPassthroughFields");
  const deviceTrigger = $("audioPassthroughDevice");
  const deviceCombobox = $("audioPassthroughDeviceCombobox");
  const deviceList = $("audioPassthroughDeviceList");
  const deviceValue = $("audioPassthroughDeviceValue");
  const codecInputs = Array.from(document.querySelectorAll("#audioPassthroughCodecs [data-audio-codec]"));
  const confirmedInput = $("audioPassthroughConfirmed");
  const saveButton = $("audioOutputSave");
  if (!section || !modeButtons.length || !passthroughFields || !deviceTrigger || !deviceCombobox || !deviceList || !deviceValue || !confirmedInput || !saveButton) {
    return;
  }
  const validDeviceId = /^wasapi\/\{[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\}$/i;
  let devices = [];
  let saving = false;
  let deviceListOpen = false;
  let activeDeviceIndex = -1;
  let state = {
    mode: "shared_pcm",
    deviceId: "",
    deviceLabel: "",
    codecs: [],
    confirmed: false
  };
  window._audioPassthroughActive = false;
  function modeNeedsPro(mode) {
    return mode === "exclusive_pcm" || mode === "passthrough";
  }
  function normalizePolicy(value) {
    const mode = value && ["shared_pcm", "exclusive_pcm", "passthrough"].indexOf(value.mode) >= 0 ? value.mode : "shared_pcm";
    return {
      mode: mode,
      deviceId: value && typeof value.deviceId === "string" ? value.deviceId : "",
      deviceLabel: value && typeof value.deviceLabel === "string" ? value.deviceLabel : "",
      codecs: value && Array.isArray(value.codecs) ? value.codecs.slice() : [],
      confirmed: !!value && !!value.confirmed
    };
  }
  function readDevices(value) {
    if (!Array.isArray(value)) {
      return [];
    }
    return value.map(function (item) {
      const name = item && typeof item.name === "string" ? item.name : "";
      const description = item && typeof item.description === "string" ? item.description : name;
      return {
        name: name,
        description: description
      };
    }).filter(function (item) {
      return validDeviceId.test(item.name);
    });
  }
  function selectedDeviceIndex() {
    const wanted = String(state.deviceId || "").toLowerCase();
    if (!wanted) {
      return -1;
    }
    return devices.findIndex(function (device) {
      return device.name.toLowerCase() === wanted;
    });
  }
  function syncDeviceOptionState(shouldScroll) {
    const selectedIndex = selectedDeviceIndex();
    const options = Array.from(deviceList.querySelectorAll("[data-device-index]"));
    options.forEach(function (option) {
      const index = Number(option.getAttribute("data-device-index"));
      option.classList.toggle("is-active", index === activeDeviceIndex);
      option.setAttribute("aria-selected", index === selectedIndex ? "true" : "false");
    });
    if (deviceListOpen && activeDeviceIndex >= 0) {
      const active = deviceList.querySelector("[data-device-index=\"" + activeDeviceIndex + "\"]");
      if (active) {
        deviceTrigger.setAttribute("aria-activedescendant", active.id);
        if (shouldScroll && typeof active.scrollIntoView === "function") {
          active.scrollIntoView({
            block: "nearest"
          });
        }
      }
    } else {
      deviceTrigger.removeAttribute("aria-activedescendant");
    }
  }
  function closeDeviceList(restoreFocus) {
    deviceListOpen = false;
    deviceList.hidden = true;
    deviceTrigger.setAttribute("aria-expanded", "false");
    deviceTrigger.removeAttribute("aria-activedescendant");
    if (restoreFocus) {
      try {
        deviceTrigger.focus({
          preventScroll: true
        });
      } catch (_) {
        try {
          deviceTrigger.focus();
        } catch (_e) {}
      }
    }
  }
  function openDeviceList() {
    if (deviceTrigger.disabled || !devices.length) {
      return;
    }
    deviceListOpen = true;
    deviceList.hidden = false;
    deviceTrigger.setAttribute("aria-expanded", "true");
    const selectedIndex = selectedDeviceIndex();
    activeDeviceIndex = selectedIndex >= 0 ? selectedIndex : 0;
    syncDeviceOptionState(true);
  }
  function moveActiveDevice(delta) {
    if (!devices.length) {
      return;
    }
    if (!deviceListOpen) {
      openDeviceList();
      return;
    }
    const start = activeDeviceIndex >= 0 ? activeDeviceIndex : 0;
    activeDeviceIndex = (start + delta + devices.length) % devices.length;
    syncDeviceOptionState(true);
  }
  function selectDeviceAt(index) {
    const selected = devices[index];
    if (!selected) {
      return;
    }
    state.deviceId = selected.name;
    state.deviceLabel = selected.description;
    state.confirmed = false;
    confirmedInput.checked = false;
    activeDeviceIndex = index;
    closeDeviceList(true);
    renderDevices();
  }
  function renderDevices() {
    deviceList.replaceChildren();
    const selectedIndex = selectedDeviceIndex();
    const selected = selectedIndex >= 0 ? devices[selectedIndex] : null;
    /* [passdeg-20260905 用户拍板·路线B] 策略绑定的设备不在当前在线列表里(功放关机/HDMI 切走/端点 GUID 变化):
       如实显示"设备离线"而不是把已保存的选择说成"未选择"; 下拉照常列出在线设备供重选。 */
    const savedOffline = !selected && state.mode === "passthrough" && !!state.deviceId;
    deviceValue.textContent = selected ? selected.description || selected.name : savedOffline ? "设备离线：" + (state.deviceLabel || state.deviceId) : devices.length ? "请选择明确的输出设备" : "未发现可用的 WASAPI 设备";
    deviceTrigger.title = selected ? selected.description || selected.name : deviceValue.textContent;
    if (!devices.length) {
      const empty = document.createElement("div");
      empty.className = "audio-device-option is-empty";
      empty.setAttribute("role", "option");
      empty.setAttribute("aria-disabled", "true");
      empty.textContent = "未发现可用的 WASAPI 设备";
      deviceList.appendChild(empty);
      activeDeviceIndex = -1;
      closeDeviceList(false);
      return;
    }
    devices.forEach(function (device, index) {
      const option = document.createElement("div");
      option.id = "audioPassthroughDeviceOption" + index;
      option.className = "audio-device-option";
      option.setAttribute("role", "option");
      option.setAttribute("data-device-index", String(index));
      option.setAttribute("aria-selected", index === selectedIndex ? "true" : "false");
      option.textContent = device.description || device.name;
      option.title = device.description || device.name;
      deviceList.appendChild(option);
    });
    if (activeDeviceIndex < 0 || activeDeviceIndex >= devices.length) {
      activeDeviceIndex = selectedIndex >= 0 ? selectedIndex : 0;
    }
    syncDeviceOptionState(false);
  }
  function syncAudioOutputLock() {
    modeButtons.forEach(function (button) {
      const mode = button.getAttribute("data-audio-mode");
      const locked = modeNeedsPro(mode) && !_overlayIsPro;
      button.disabled = locked;
      button.classList.toggle("pro-locked", locked);
      button.classList.toggle("active", mode === state.mode);
      button.setAttribute("aria-pressed", mode === state.mode ? "true" : "false");
    });
    const passthroughLocked = !_overlayIsPro || state.mode !== "passthrough";
    deviceTrigger.disabled = passthroughLocked || !devices.length;
    if (deviceTrigger.disabled) {
      closeDeviceList(false);
    }
    codecInputs.forEach(function (input) {
      input.disabled = passthroughLocked;
    });
    confirmedInput.disabled = passthroughLocked;
    saveButton.disabled = saving || modeNeedsPro(state.mode) && !_overlayIsPro;
  }
  function render() {
    passthroughFields.hidden = state.mode !== "passthrough";
    renderDevices();
    codecInputs.forEach(function (input) {
      input.checked = state.codecs.indexOf(input.getAttribute("data-audio-codec")) >= 0;
    });
    confirmedInput.checked = !!state.confirmed;
    syncAudioOutputLock();
  }
  function refreshPolicy() {
    const policyTask = ipcRenderer.invoke("mpv-get-audio-output-policy").catch(function () {
      return {
        mode: "shared_pcm",
        activePassthrough: false
      };
    });
    const devicesTask = ipcRenderer.invoke("mpv-get-property", "audio-device-list").catch(function () {
      return [];
    });
    return Promise.all([policyTask, devicesTask]).then(function (values) {
      state = normalizePolicy(values[0]);
      window._audioPassthroughActive = !!values[0] && !!values[0].activePassthrough;
      devices = readDevices(values[1]);
      render();
    });
  }
  modeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const nextMode = button.getAttribute("data-audio-mode");
      if (modeNeedsPro(nextMode) && !_overlayIsPro) {
        showProLockedToast("独占 PCM 与源码直通，把 AC3 / DTS-HD / TrueHD 原样送给功放");
        return;
      }
      if (nextMode === "passthrough" && state.mode !== "passthrough") {
        state.confirmed = false;
      }
      state.mode = nextMode;
      render();
    });
  });
  deviceTrigger.addEventListener("click", function () {
    if (deviceListOpen) {
      closeDeviceList(false);
    } else {
      openDeviceList();
    }
  });
  deviceTrigger.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveActiveDevice(1);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      moveActiveDevice(-1);
      return;
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      if (!deviceListOpen) {
        openDeviceList();
      }
      activeDeviceIndex = event.key === "Home" ? 0 : devices.length - 1;
      syncDeviceOptionState(true);
      return;
    }
    if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      if (deviceListOpen) {
        selectDeviceAt(activeDeviceIndex);
      } else {
        openDeviceList();
      }
      return;
    }
    if (event.key === "Escape" && deviceListOpen) {
      event.preventDefault();
      closeDeviceList(true);
      return;
    }
    if (event.key === "Tab") {
      closeDeviceList(false);
    }
  });
  deviceList.addEventListener("mousemove", function (event) {
    const option = event.target && event.target.closest ? event.target.closest("[data-device-index]") : null;
    if (!option || !deviceList.contains(option)) {
      return;
    }
    const index = Number(option.getAttribute("data-device-index"));
    if (!Number.isInteger(index) || index === activeDeviceIndex) {
      return;
    }
    activeDeviceIndex = index;
    syncDeviceOptionState(false);
  });
  deviceList.addEventListener("click", function (event) {
    const option = event.target && event.target.closest ? event.target.closest("[data-device-index]") : null;
    if (!option || !deviceList.contains(option)) {
      return;
    }
    selectDeviceAt(Number(option.getAttribute("data-device-index")));
  });
  document.addEventListener("pointerdown", function (event) {
    if (!deviceListOpen || deviceCombobox.contains(event.target)) {
      return;
    }
    closeDeviceList(false);
  });
  codecInputs.forEach(function (input) {
    input.addEventListener("change", function () {
      state.codecs = codecInputs.filter(function (item) {
        return item.checked;
      }).map(function (item) {
        return item.getAttribute("data-audio-codec");
      });
      state.confirmed = false;
      confirmedInput.checked = false;
    });
  });
  confirmedInput.addEventListener("change", function () {
    state.confirmed = !!confirmedInput.checked;
  });
  saveButton.addEventListener("click", function () {
    if (modeNeedsPro(state.mode) && !_overlayIsPro) {
      showProLockedToast("独占 PCM 与源码直通，把 AC3 / DTS-HD / TrueHD 原样送给功放");
      return;
    }
    if (state.mode === "passthrough") {
      const wantedDeviceId = String(state.deviceId || "").toLowerCase();
      const selected = devices.find(function (device) {
        return device.name.toLowerCase() === wantedDeviceId;
      });
      const codecs = codecInputs.filter(function (input) {
        return input.checked;
      }).map(function (input) {
        return input.getAttribute("data-audio-codec");
      });
      if (!selected) {
        showOverlayToast("请选择明确的 WASAPI 输出设备", 2200);
        return;
      }
      if (!codecs.length) {
        showOverlayToast("请至少选择一种设备原生支持的编码", 2200);
        return;
      }
      if (!confirmedInput.checked) {
        showOverlayToast("请先确认设备与编码兼容性", 2200);
        return;
      }
      state.deviceId = selected.name;
      state.deviceLabel = selected.description;
      state.codecs = codecs;
      state.confirmed = true;
    }
    saving = true;
    syncAudioOutputLock();
    ipcRenderer.invoke("mpv-set-audio-output-policy", {
      version: 1,
      mode: state.mode,
      deviceId: state.deviceId,
      deviceLabel: state.deviceLabel,
      codecs: state.codecs,
      confirmed: state.confirmed
    }).then(function (saved) {
      state = normalizePolicy(saved);
      window._audioPassthroughActive = !!saved && !!saved.activePassthrough;
      showOverlayToast("音频输出模式已保存，下次播放生效", 2200);
    }).catch(function (error) {
      const message = typeof error === "string" ? error : "音频输出策略保存失败";
      showOverlayToast(message, 2600);
    }).finally(function () {
      saving = false;
      render();
    });
  });
  window._refreshAudioOutputPolicy = refreshPolicy;
  window._syncProOutputLocks = function () {
    syncAudioOutputLock();
    if (typeof window._syncAnime4kLock === "function") {
      try {
        window._syncAnime4kLock();
      } catch (e) {}
    }
    if (typeof window._syncColorCalibLock === "function") {
      try {
        window._syncColorCalibLock();
      } catch (e) {}
    }
    /* [prosmooth 20260817] 补帧开关 Pro 锁随全局 Pro 状态刷新(syncOverlayProDependents → 此处) */
    if (typeof window._syncSmoothMotionLock === "function") {
      try {
        window._syncSmoothMotionLock();
      } catch (e) {}
    }
  };
  /* [passdeg-20260905 用户拍板·路线B] Rust 起播时若因直通设备缺席按共享 PCM 起播, 策略应答带 degradedReason
     ("device-missing:<设备名>"); 首帧后提示一次(同一会话不重复), 会话收尾由 _resetAudioDegradedNotice 复位 —
     下一会话设备仍缺席则再提示一次。持久化策略未被改动: 设备回来后下次播放自动恢复直通, 无需用户操作。 */
  let _degradedNoticeShown = false;
  window._resetAudioDegradedNotice = function () {
    _degradedNoticeShown = false;
  };
  ipcRenderer.on("mpv-first-frame-rendered", function () {
    ipcRenderer.invoke("mpv-get-audio-output-policy").then(function (value) {
      window._audioPassthroughActive = !!value && !!value.activePassthrough;
      const reason = value && typeof value.degradedReason === "string" ? value.degradedReason : "";
      if (!reason || _degradedNoticeShown) {
        return;
      }
      _degradedNoticeShown = true;
      const label = reason.indexOf("device-missing:") === 0 ? reason.slice("device-missing:".length) : reason;
      showOverlayToast("直通输出设备「" + label + "」当前不在线，本次以 PCM 播放；设备恢复后下次播放自动直通", 4200);
    }).catch(function () {});
  });
  refreshPolicy();
})();

/* ================================================================
   Anime4K v4.0.1 (仅 Pro):
   - Rust 是偏好、权限、兼容矩阵及 glsl-shaders 的唯一真相源；
   - 开关保持“用户请求”，暂停原因与实际 HQ/Fast 档位由状态事件展示；
   - 命令失败时重新查询权威状态，界面不做乐观提交。
   ================================================================ */
(function initAnime4kControl() {
  const row = $("anime4kRow");
  const toggle = $("anime4kToggle");
  const input = $("anime4kCheckbox");
  const badge = $("anime4kStateBadge");
  const desc = $("anime4kDesc");
  if (!row || !toggle || !input || !badge || !desc) {
    return;
  }
  const defaultDesc = "官方 v4.0.1 Mode B · 按实际倍率自适应 0 / 1 / 2 级并验证运行通道";
  const pausedReason = {
    "pro-required": "需要有效 PRO 会员；已保留开启偏好，续费后自动恢复",
    "hdr-content": "HDR / 杜比视界由现有高动态范围链路接管；切回 SDR 后自动恢复",
    "quality-smooth": "“流畅”画质档优先帧率；切换到“均衡”或“极致”后自动恢复",
    "smooth-motion": "运动平滑开启时为避免 GPU 管线叠加已暂停",
    "high-speed": "播放倍速高于 2.05×；降低倍速后自动恢复",
    "gpu-overload": "检测到持续 GPU 渲染瓶颈，本片已暂停以保护播放流畅度",
    "waiting-first-frame": "正在等待当前媒体首帧确认",
    "waiting-for-player": "等待播放器启动",
    disabled: defaultDesc
  };
  let latestStatus = null;
  let busy = false;
  function geometryText(evidence) {
    if (!evidence || typeof evidence !== "object") {
      return "";
    }
    const source = evidence.source;
    const output = evidence.output;
    const ratio = evidence.scaleRatio;
    const parts = [];
    if (source && output && Number(source.width) > 0 && Number(source.height) > 0 && Number(output.width) > 0 && Number(output.height) > 0) {
      parts.push("源 " + source.width + "×" + source.height + " → 输出 " + output.width + "×" + output.height);
    }
    const minRatio = ratio && Number(ratio.min);
    if (Number.isFinite(minRatio) && minRatio > 0) {
      parts.push("双轴最小 " + minRatio.toFixed(2) + "×");
    }
    return parts.join(" · ");
  }
  function tierLabel(value) {
    if (value.tier === "hq") {
      return "HQ";
    } else {
      return "FAST";
    }
  }
  function syncLock() {
    const locked = !_overlayIsPro;
    toggle.classList.toggle("pro-locked", locked);
    input.disabled = locked || busy;
    row.classList.toggle("is-busy", busy);
  }
  function render(status) {
    if (status && typeof status === "object") {
      latestStatus = status;
    }
    const value = latestStatus || {
      requested: false,
      active: false,
      effective: "off",
      reason: "disabled"
    };
    const requested = value.requested === true;
    const effective = String(value.effective || (value.active ? "active" : "off"));
    input.checked = requested;
    const evidence = value.renderEvidence && typeof value.renderEvidence === "object" ? value.renderEvidence : {};
    const geometry = geometryText(evidence);
    if (effective === "upscaling" && value.active === true && value.runtimeVerified === true) {
      const stages = Math.max(1, Number(evidence.upscaleStageCount) || 1);
      badge.dataset.state = "active";
      badge.textContent = tierLabel(value) + " 放大";
      desc.textContent = ["官方 v4.0.1 Mode B", geometry, stages + " 级 CNN 放大实际运行"].filter(Boolean).join(" · ");
    } else if (effective === "restoration" && value.active === true && value.runtimeVerified === true) {
      badge.dataset.state = "active";
      badge.textContent = tierLabel(value) + " 修复";
      desc.textContent = ["官方 v4.0.1 Mode B", geometry, "当前倍率无需 CNN 放大，修复/去环实际运行"].filter(Boolean).join(" · ");
    } else if ((effective === "verifying" || effective === "active") && value.active === true) {
      const predictedStages = Number(evidence.predictedUpscaleStages);
      badge.dataset.state = "verifying";
      badge.textContent = "验证中";
      const pending = evidence.upscaleEligible === true ? "等待新鲜画面确认预计 " + (predictedStages > 1 ? "2" : "1") + " 级 CNN 放大" : evidence.upscaleEligible === false ? "当前倍率无需 CNN 放大，等待修复通道确认" : "正在读取源/输出尺寸与实际渲染通道";
      desc.textContent = [tierLabel(value) + " 链已加载", geometry, pending].filter(Boolean).join(" · ");
    } else if (effective === "error") {
      badge.dataset.state = "error";
      badge.textContent = "已回滚";
      desc.textContent = "运行验证失败，原画面着色器链已恢复；可关闭后重试";
    } else if (requested) {
      badge.dataset.state = "paused";
      badge.textContent = "已暂停";
      desc.textContent = pausedReason[value.reason] || "当前条件不适合运行；条件恢复后自动启用";
    } else {
      badge.dataset.state = "off";
      badge.textContent = "关闭";
      desc.textContent = defaultDesc;
    }
    syncLock();
  }
  async function refreshStatus() {
    try {
      const status = await ipcRenderer.invoke("mpv-get-anime4k-status");
      render(status);
      return status;
    } catch (error) {
      render({
        requested: input.checked,
        active: false,
        effective: "error",
        reason: "status-query"
      });
      return null;
    }
  }
  input.addEventListener("change", async function () {
    const requested = !!input.checked;
    if (requested && !_overlayIsPro) {
      input.checked = latestStatus ? latestStatus.requested === true : false;
      showProLockedToast("Anime4K 实时超分，动漫线条更锐利、噪点更干净");
      syncLock();
      return;
    }
    busy = true;
    syncLock();
    try {
      const status = await ipcRenderer.invoke("mpv-set-anime4k-enabled", requested);
      render(status);
      if (!requested) {
        showOverlayToast("Anime4K 已关闭", 1800);
      } else if (status && status.effective === "upscaling" && status.runtimeVerified) {
        const stages = status.renderEvidence && Number(status.renderEvidence.upscaleStageCount) > 1 ? "2 级" : "1 级";
        showOverlayToast("Anime4K " + tierLabel(status) + " " + stages + "放大已运行", 2200);
      } else if (status && status.effective === "restoration" && status.runtimeVerified) {
        showOverlayToast("Anime4K " + tierLabel(status) + " 修复已运行；当前倍率无需放大", 2400);
      } else if (status && status.active) {
        showOverlayToast("Anime4K " + tierLabel(status) + " 链已加载，正在确认实际通道", 2200);
      } else {
        showOverlayToast("Anime4K 偏好已开启；当前条件下自动暂停", 2200);
      }
    } catch (error) {
      await refreshStatus();
      const message = typeof error === "string" && error ? error : "Anime4K 设置失败，已恢复原状态";
      showOverlayToast(message, 2800);
    } finally {
      busy = false;
      render(latestStatus);
    }
  });
  ipcRenderer.on("anime4k-status-changed", function (event, data) {
    const payload = data && typeof data === "object" ? data : event;
    if (payload && typeof payload === "object") {
      render(payload);
    }
  });
  window._syncAnime4kLock = syncLock;
  window._refreshAnime4kStatus = refreshStatus;
  if (typeof window._syncProOutputLocks === "function") {
    window._syncProOutputLocks();
  }
  refreshStatus();
})();

/* ================================================================
   [prosmooth 20260817] 运动平滑补帧开关(仅 Pro, 默认关):
   - Rust mpv_set/get_smooth_motion 是持久化(user-config.json:smoothMotion)与运行时
     interpolation/video-sync 切换的唯一所有者(GPU-B3 原链路, 本批仅复活 UI 入口);
   - get 返回的 enabled 已按 license_verify 折算为"有效值"(许可过期 → 恒 false),
     UI 不做乐观提交, set 失败即回读权威状态;
   - 起播读取(mpv_ctrl start)与倍速>2 挂起/恢复读取同样过 license 门 → 三层收口。
   ================================================================ */
(function initSmoothMotionControl() {
  const row = $("smoothMotionRow");
  const toggle = $("smoothMotionToggle");
  const input = $("smoothMotionCheckbox");
  if (!row || !toggle || !input) {
    return;
  }
  let busy = false;
  let lastKnown = false;
  function syncLock() {
    const locked = !_overlayIsPro;
    toggle.classList.toggle("pro-locked", locked);
    input.disabled = locked || busy;
  }
  async function refreshState() {
    try {
      const value = await ipcRenderer.invoke("mpv-get-smooth-motion");
      lastKnown = !!value && !!value.enabled;
    } catch (e) {
      lastKnown = false;
    }
    input.checked = lastKnown;
    syncLock();
    return lastKnown;
  }
  input.addEventListener("change", async function () {
    const requested = !!input.checked;
    if (requested && !_overlayIsPro) {
      /* 与 Anime4K 开关同款语义: 前端锁未同步到位时的兜路径也拒绝, 并回读真实态 */
      input.checked = lastKnown;
      showProLockedToast("智能补帧，低帧率片源也能拍出流畅顺滑的运动");
      syncLock();
      return;
    }
    busy = true;
    syncLock();
    try {
      await ipcRenderer.invoke("mpv-set-smooth-motion", requested);
      lastKnown = requested;
      showOverlayToast(requested ? "运动平滑补帧已开启" : "运动平滑补帧已关闭", 1800);
    } catch (error) {
      await refreshState();
      const message = typeof error === "string" && error ? error : "补帧设置失败，已恢复原状态";
      showOverlayToast(message, 2600);
    } finally {
      busy = false;
      syncLock();
    }
  });
  window._syncSmoothMotionLock = syncLock;
  if (typeof window._syncProOutputLocks === "function") {
    window._syncProOutputLocks();
  }
  refreshState();
})();

/* ================================================================
   色彩校准开关(自动 ICC / 3D LUT):
   - 界面只持久化用户偏好并发布请求；display-adapt.lua 是物理画质属性唯一所有者；
   - 请求严格在配置写入成功后发布，开/关共用同一路径，无竞态与双写；
   - 实际 PQ HDR 输出时暂停普通 ICC/LUT，但保留勾选偏好，回到 SDR 输出自动恢复。
   ================================================================ */
(function initColorCalibration() {
  const defs = [{
    wrapId: "iccAutoToggle",
    inputId: "iccAutoCheckbox",
    key: "iccAutoProfile",
    onMsg: "自动 ICC 校色已开启",
    offMsg: "自动 ICC 校色已关闭"
  }, {
    wrapId: "customLutToggle",
    inputId: "customLutCheckbox",
    key: "customLutEnabled",
    onMsg: "3D LUT 已开启",
    offMsg: "3D LUT 已关闭"
  }];
  const made = [];
  defs.forEach(def => {
    const wrap = $(def.wrapId);
    const input = $(def.inputId);
    if (!wrap || !input) {
      return;
    }
    /* 初始化读取持久化偏好(user-config; 缺省/失败=false=关) */
    ipcRenderer.invoke("user-config-get", def.key).then(v => {
      input.checked = v === true;
    }).catch(() => {
      input.checked = false;
    });
    input.addEventListener("change", async () => {
      if (!_overlayIsPro) {
        input.checked = false;
        showProLockedToast("自动 ICC 校色与 3D LUT，让画面色彩回到导演意图");
        return;
      }
      const enabled = !!input.checked;
      try {
        await ipcRenderer.invoke("user-config-set", def.key, enabled);
      } catch (e) {
        input.checked = !enabled;
        showOverlayToast("设置保存失败，请重试", 2000);
        return;
      }
      const message = enabled ? def.onMsg : def.offMsg;
      try {
        await ipcRenderer.invoke("mpv-apply-color-calibration");
        showOverlayToast(message, 2000);
      } catch (e) {
        showOverlayToast(message + "（已保存，下次播放生效）", 2000);
      }
    });
    made.push({
      wrap,
      input
    });
  });
  function readColorDesc(wrapId) {
    const wrap = $(wrapId);
    const row = wrap && wrap.closest(".audio-exclusive-row");
    const desc = row && row.querySelector(".audio-exclusive-desc");
    if (desc) {
      return desc.textContent;
    } else {
      return "";
    }
  }
  const colorControls = [{
    wrapId: "iccAutoToggle",
    inputId: "iccAutoCheckbox",
    defaultDesc: readColorDesc("iccAutoToggle"),
    hdrDesc: "HDR 输出使用 PQ/BT.2020，普通 Windows ICC 已自动暂停；切回 SDR 输出后按偏好恢复"
  }, {
    wrapId: "customLutToggle",
    inputId: "customLutCheckbox",
    defaultDesc: readColorDesc("customLutToggle"),
    hdrDesc: "HDR 输出已暂停通用 .cube 校准；切回 SDR 输出后按偏好恢复"
  }];
  window._syncColorCalibLockByOutput = function () {
    const outputMode = String(_overlayOutputMode || "pending").toLowerCase();
    const outputPending = outputMode !== "hdr-pq" && outputMode !== "sdr";
    const outputLocked = outputMode === "hdr-pq" || outputPending;
    colorControls.forEach(control => {
      const wrap = $(control.wrapId);
      const input = $(control.inputId);
      if (!wrap || !input) {
        return;
      }
      const row = wrap.closest(".audio-exclusive-row");
      const desc = row ? row.querySelector(".audio-exclusive-desc") : null;
      input.disabled = !_overlayIsPro || outputLocked;
      wrap.classList.toggle("content-locked", outputLocked);
      if (desc) {
        desc.textContent = outputPending ? "正在确认显示器实际输出模式，校准暂不可用" : outputMode === "hdr-pq" ? control.hdrDesc : control.defaultDesc;
      }
    });
  };
  window._syncColorCalibLock = function () {
    made.forEach(m => {
      m.wrap.classList.toggle("pro-locked", !_overlayIsPro);
      m.input.disabled = !_overlayIsPro;
    });
    /* Pro 权限与物理输出模式取交集；输出锁在后执行，ICC 与 LUT 同一规则。 */
    try {
      window._syncColorCalibLockByOutput();
    } catch (e) {}
  };
  if (typeof window._syncProOutputLocks === "function") {
    window._syncProOutputLocks();
  } else {
    window._syncColorCalibLock();
  }
})();

/* ================================================================
   【J2 2026-06-12】高级输出飞出层控制器
   - 入口: PRO 面板 #outputSettingsBtn; 弹层: 顶层 #pOutputFlyout(fixed)。
   - 定位: 默认弹按钮左侧、底边与按钮底边对齐; 左侧空间不足 → 右弹兜底;
     垂直方向钳制到 [8, viewport-8] — 数学上不可能"过低看不全"。
   - 关闭: 再点按钮 / 点弹层与按钮之外 / closeAll(任何面板切换·控制条隐藏链) / 窗口尺寸变化。
   - 测量: 基态 visibility:hidden 但保留布局 → offsetWidth/Height 可直接测量, 先定坐标再加 .open。
   ================================================================ */
/* [proviewswitch 2026-06-13] PRO "高级输出" 改为面板内 view-switch(替代原 #pOutputFlyout 左弹飞出层)。
   入口/返回都在 .popup.popup-pro 内, _applyHoverState 的 .popup.open 白名单天然命中 → 三开关可点。
   注: 下方旧 initOutputFlyout 因 $('pOutputFlyout')=null 已自动 early-return 成 no-op, 保留无副作用。 */
(function initProOutputPanel() {
  const _proBtn = $("outputSettingsBtn");
  if (!_proBtn) {
    return;
  }
  const _proContainer = () => _proBtn.closest(".pro-panel-container");
  const _proShowMain = () => {
    const c = _proContainer();
    if (c) {
      c.classList.remove("show-output");
    }
  };
  const _proShowOutput = () => {
    const c = _proContainer();
    if (c) {
      c.classList.add("show-output");
    }
    if (typeof window._refreshAudioOutputPolicy === "function") {
      window._refreshAudioOutputPolicy();
    }
  };
  _proBtn.addEventListener("click", e => {
    e.stopPropagation();
    _proShowOutput();
  });
  _proBtn.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      _proShowOutput();
    }
  });
  const _proBack = $("proBackMain");
  if (_proBack) {
    _proBack.addEventListener("click", e => {
      e.stopPropagation();
      _proShowMain();
    });
  }
  /* closeAll 联动: 切换其他面板/控制条隐藏时复位回主面板(包装顶层函数, 既有调用点自动生效) */
  try {
    const _proPrevCloseAll = closeAll;
    closeAll = function () {
      try {
        _proShowMain();
      } catch (e) {}
      return _proPrevCloseAll.apply(this, arguments);
    };
  } catch (e) {}
})();
(function initOutputFlyout() {
  const btn = $("outputSettingsBtn");
  const fly = $("pOutputFlyout");
  if (!btn || !fly) {
    return;
  }
  function closeFly() {
    fly.classList.remove("open");
  }
  function openFly() {
    const r = btn.getBoundingClientRect();
    const fw = fly.offsetWidth || 380;
    const fh = fly.offsetHeight || 260;
    let left = r.left - fw - 14; /* 默认左弹 */
    if (left < 8) {
      left = Math.min(window.innerWidth - fw - 8, r.right + 14);
    } /* 左侧放不下 → 右弹兜底 */
    let top = r.bottom - fh; /* 底边对齐按钮底边 */
    top = Math.max(8, Math.min(top, window.innerHeight - fh - 8)); /* 视口钳制 */
    fly.style.left = Math.max(8, left) + "px";
    fly.style.top = top + "px";
    fly.classList.add("open");
  }
  btn.addEventListener("click", e => {
    e.stopPropagation();
    if (fly.classList.contains("open")) {
      closeFly();
      return;
    }
    openFly();
  });
  btn.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      btn.click();
    }
  });
  document.addEventListener("click", e => {
    if (!fly.classList.contains("open")) {
      return;
    }
    if (fly.contains(e.target) || btn.contains(e.target)) {
      return;
    }
    closeFly();
  });
  window.addEventListener("resize", closeFly);
  /* closeAll 联动: PRO 面板关闭/切换其他面板时飞出层同生命周期收起(包装顶层函数绑定, 全部既有调用点自动生效) */
  try {
    const _ofPrevCloseAll = closeAll;
    closeAll = function () {
      try {
        closeFly();
      } catch (e) {}
      return _ofPrevCloseAll.apply(this, arguments);
    };
  } catch (e) {/* closeAll 不可包装时仅依赖外点关闭, 功能不受影响 */}
})();

/* ================================================================
   【GPU-B9 2026-06-12】解码模式三档 (自动/硬解/软解)
   - 全员可用 (无 PRO 锁): 软解是兼容性逃生口 (驱动 bug 花屏/绿屏), 不该锁
   - 自动档 = auto-safe 硬解优先 + Rust 侧丢帧哨兵 (硬解持续丢帧 → 本片自动切软解)
   - 初始化读持久化 (user-config.json:decodeMode); 切换即时生效 + 永久记忆
   - .decode-chip 独立类, 严禁改回 .pro-achip (全局绑定会误绑, 见 CSS 注释)
   - [ovlref-20260902 用户拍板] 三档现为设置面板「解码模式」展开行(.ref-row.decode-chip, 仅此一组); highlight 同步写主行状态字 #setDecodeCur
   ================================================================ */
(function initDecodeModeChips() {
  const chips = document.querySelectorAll(".decode-chip");
  if (!chips.length) {
    return;
  }
  function highlight(mode) {
    /* [GPU-B11-B] 原 GPU-B10 的 bDecode .lit 点亮已移除; [ovlref-20260902] D 键本身亦已删除 —
       当前档位由设置面板「解码模式」主行右侧状态字(#setDecodeCur)与展开行白底黑字高亮两处表达(同一 mode 单点写入)。 */
    chips.forEach(c => c.classList.toggle("active", c.dataset.dm === mode));
    var cur = $("setDecodeCur");
    if (cur) {
      cur.textContent = mode === "sw" ? "软解" : mode === "hw" ? "硬解" : "自动";
    }
  }
  /* 初始化高亮 */
  ipcRenderer.invoke("mpv-get-decode-mode").then(res => {
    highlight(res && res.mode || "auto");
  }).catch(() => {
    highlight("auto");
  });
  /* 切换 */
  chips.forEach(c => c.addEventListener("click", e => {
    /* [GPU-B11-A] 掐断冒泡 — 根因: 下方 closeAll() 同步摘掉 .popup.open, click 继续
       冒泡到 document 的 passthrough 转发器时, isOverlayInteractive 的
       closest('.popup.open') 守卫已失效 → 误判空白点击 → 300ms 后转发 mpv 切换暂停。
       (对照: fit-row 选完不收起弹窗故无此 bug; 主设置 MPV_QUALITY clickHandler 同样
       stopPropagation。) 双保险再压制转发窗口, 与进度条 pointerdown 同范式。 */
    e.stopPropagation();
    if (typeof _suppressPassthroughClick === "function") {
      _suppressPassthroughClick(600, "decode-chip");
    }
    const mode = c.dataset.dm || "auto";
    highlight(mode);
    ipcRenderer.invoke("mpv-set-decode-mode", mode).then(() => {
      const label = mode === "sw" ? "纯软解（兼容模式，CPU 解码）" : mode === "hw" ? "硬解优先（不自动切换）" : "自动（硬解优先，丢帧时自动降级）";
      showOverlayToast("解码模式：" + label, 2200);
    }).catch(() => {});
    /* [GPU-B10] 选完收起 popup (与 fit-mode 选项交互一致) */
    if (typeof closeAll === "function") {
      closeAll();
    }
  }));
  /* 哨兵自动降级告知 (Rust run_event_reader 触发时 emit)
     [hdrcpu-B2 20260814] 文案补"如何恢复"指引: 原文案只报事实不给出口, 用户误以为本片只能软解到底 */
  ipcRenderer.on("mpv-decode-fallback", () => {
    showOverlayToast("检测到硬解持续丢帧，本片已自动切换软解；可在「设置 › 解码模式」中手动切回硬解", 3600); /* [ovlref-20260902] 入口指引随 D 键删除改指设置面板 */
  });
})();

/* [ovlref-20260902 用户拍板] 设置面板「解码模式」可展开行控制器
   主行(#setDecodeRow) = 左标题 + 右当前档位 + chevron; 点击切换 #setDecodeSub 的 .open(grid 0fr↔1fr 动画向下展开三档行)。
   _setDecodeExpand(open, instant): instant=true 时挂 .no-anim 并强制重排, 让状态零动画落地(供打开面板前复位折叠态:
   bSet 点击路径与悬停路径同调), 随后摘除 .no-anim 恢复面板内展开/收起动画。行点击不 closeAll, 弹窗保持 .open, document 穿透
   守卫(isOverlayInteractive→closest('.popup.open'))天然命中, 无需截断冒泡。 */
function _setDecodeExpand(open, instant) {
  var row = $("setDecodeRow");
  var sub = $("setDecodeSub");
  if (!row || !sub) {
    return;
  }
  if (instant) {
    sub.classList.add("no-anim");
  }
  row.classList.toggle("expanded", !!open);
  row.setAttribute("aria-expanded", open ? "true" : "false");
  sub.classList.toggle("open", !!open);
  if (instant) {
    sub.offsetHeight;
    sub.classList.remove("no-anim");
  }
}
(function initSetDecodeRow() {
  var row = $("setDecodeRow");
  var sub = $("setDecodeSub");
  if (!row || !sub) {
    return;
  }
  row.addEventListener("click", function () {
    var open = !sub.classList.contains("open");
    if (open && typeof _setFitExpand === "function") {
      _setFitExpand(false, false);
    } /* [fsback-20260905] 手风琴: 同一时刻只展开一行 */
    _setDecodeExpand(open, false);
  });
})();

/* [fsback-20260905 用户拍板] 设置面板「画面」可展开行控制器: 与 _setDecodeExpand 同构(instant 复位 / grid 动画), 两行互斥展开。 */
function _setFitExpand(open, instant) {
  var row = $("setFitRow");
  var sub = $("setFitSub");
  if (!row || !sub) {
    return;
  }
  if (instant) {
    sub.classList.add("no-anim");
  }
  row.classList.toggle("expanded", !!open);
  row.setAttribute("aria-expanded", open ? "true" : "false");
  sub.classList.toggle("open", !!open);
  if (instant) {
    sub.offsetHeight;
    sub.classList.remove("no-anim");
  }
}
(function initSetFitRow() {
  var row = $("setFitRow");
  var sub = $("setFitSub");
  if (!row || !sub) {
    return;
  }
  row.addEventListener("click", function () {
    var open = !sub.classList.contains("open");
    if (open && typeof _setDecodeExpand === "function") {
      _setDecodeExpand(false, false);
    }
    _setFitExpand(open, false);
  });
})();

/* [hdrcut-20260827 用户拍板·底层根治] 原「HDR 自动切换」开关脚本块整体摘除:
   播放器绝不自动替用户开/关系统 HDR, 对应的持久化命令与 lua 开启分支已同批删除。 */

/* [GPU-B7 2026-06-12] 原 GPU-B3 initSmoothMotionToggle 已移除(档位联动, 后被 gpufix-20260619 解绑为恒关)。
   [prosmooth 20260817 用户拍板] 补帧以 Pro 专属独立开关复活: 实现 = 上方「高级输出」面板
   initSmoothMotionControl(#smoothMotionRow); 08-cloud-feature.js 的档位联动/启动自愈强制写已摘除,
   mpv_set_smooth_motion 为唯一写入方(命令层+起播/倍速读取层三层 license 收口)。 */

/* ================================================================
   Subtitle panel — iOS hierarchical menu + display settings
   ================================================================ */
var _subSettingsLoaded = false;

/* ---- Panel navigation ---- */
/* [dualsub-20260712] 各切换函数同步清理 show-secondary, 新增 subShowSecondary (与 tracks/search 同范式) */
function subShowMain() {
  var c = $("subPanelMain").parentElement.classList;
  c.remove("show-settings", "show-tracks", "show-search", "show-secondary");
}
function subShowSettings() {
  var c = $("subPanelMain").parentElement.classList;
  c.remove("show-tracks", "show-search", "show-secondary");
  c.add("show-settings");
  _kopRefreshHotkeyHints(); /* [dmhotkeys-20260908] 进入显示设置即按当前 mpvHotkeysV1 回填「同步」行快捷键提示 */
}
function subShowTracks() {
  var c = $("subPanelMain").parentElement.classList;
  c.remove("show-settings", "show-search", "show-secondary");
  c.add("show-tracks");
}
function subShowSearch() {
  var c = $("subPanelMain").parentElement.classList;
  c.remove("show-settings", "show-tracks", "show-secondary");
  c.add("show-search");
}
function subShowSecondary() {
  var c = $("subPanelMain").parentElement.classList;
  c.remove("show-settings", "show-tracks", "show-search");
  c.add("show-secondary");
}
$("subMenuSettings").addEventListener("click", subShowSettings);
$("subBackMain").addEventListener("click", function () {
  subShowMain();
});
$("subMenuTracks").addEventListener("click", function () {
  subShowTracks();
  subLoadTracks();
});
$("subBackFromTracks").addEventListener("click", function () {
  subShowMain();
});
$("subMenuSecondary").addEventListener("click", function () {
  subShowSecondary();
  secLoadTracks();
});
$("subBackFromSecondary").addEventListener("click", function () {
  subShowMain();
});
/* [B3-20260616] 字幕搜索 → 统一搜索海报墙(与弹幕搜索完全一致) */
var _subSearchFab = $("subSearchFab");
if (_subSearchFab) {
  _subSearchFab.addEventListener("click", function () {
    openOvlSearch("sub");
  });
}
$("subBackFromSearch").addEventListener("click", function () {
  subShowMain();
});

/* [trackswitch-hardening 2026-06-26] 音轨/字幕切换"串行化 + 深度1 latest-wins 队列":
   防御"快速连点切轨在 mpv 上一次解码器/音视频输出重建尚未完成时再次下发 set_property → 重入崩溃"(纵深防御层)。
   语义: 单击 = 与改前逐字节一致(immediate, 无延迟); 切换在途时再点 = 仅记最后一次意图, 上一次 settle 后再补发,
   既不丢用户最终选择、又保证任一时刻 mpv 只在处理一次 aid/sid 重建。模块级状态, 不被 setTimeout 重渲列表复位。 */
var _aidSwitching = false;
var _aidPending = null;
var _sidSwitching = false;
var _sidPending = null;
function _ovApplyAid(id) {
  _aidSwitching = true;
  ipcRenderer.invoke("mpv-switch-audio", id).catch(function () {
    return null;
  }).then(function (result) {
    _aidSwitching = false;
    if (_aidPending !== null) {
      var n = _aidPending;
      _aidPending = null;
      _ovApplyAid(n);
      return;
    }
    if (result && result.success === true) {
      audLoadTracks();
    }
  });
}
function _ovApplySid(id) {
  _sidSwitching = true;
  ipcRenderer.invoke("mpv-set-property", "sid", id).catch(function () {}).then(function () {
    setTimeout(function () {
      _sidSwitching = false;
      if (_sidPending !== null) {
        var n = _sidPending;
        _sidPending = null;
        _ovApplySid(n);
      }
    }, 250);
  });
  /* [subsel-20260920] 主/副列表刷新改由 sid / secondary-sid / track-list 属性变更事件驱动(_kopScheduleSubListRefresh),
     原 150/160ms 定时猜测刷新移除(3req-R3 的双列表联动语义由事件路径承接)。 */
}
/* [dualsub-20260712] 副字幕切换: 与 _ovApplySid 完全同款"串行化 + 深度1 latest-wins 队列"
   (防快速连点在 mpv 副轨重建未完成时重入 set_property); 完成后同时刷新主/副两个列表 UI。 */
var _secSwitching = false;
var _secPending = null;
function _ovApplySecSid(id) {
  _secSwitching = true;
  ipcRenderer.invoke("mpv-set-property", "secondary-sid", id).catch(function () {}).then(function () {
    setTimeout(function () {
      _secSwitching = false;
      if (_secPending !== null) {
        var n = _secPending;
        _secPending = null;
        _ovApplySecSid(n);
      }
    }, 250);
  });
  /* [subsel-20260920] 双列表刷新改由属性变更事件驱动(见 _kopScheduleSubListRefresh), 原 150/160ms 定时猜测刷新移除 */
}
/* [dualsub-20260712] secondary-sid 取值判空助手: mpv 关闭态返回 false/'no'(JSON IPC 将 choice no 映射为 false) */
function _secIsOffVal(v) {
  return v === null || v === undefined || v === false || v === "no";
}

/* [批次4·⑳ 20260712] 轨道列表一次整取: 原三个加载器各自 track-list/count + 每轨 7-9 次逐项
   mpv-get-property(30 轨 ≈ 210+ 次 IPC 往返, 每次都是一条 mpv 命令管道 JSON-RPC) → 一次读整属性
   'track-list'(mpv 原生返回全量数组, 本文件 5107/8245 已有同用法), 按调用方给定字段序投影成与
   旧逐项读取完全同形的元组数组 → 三个消费方渲染体零改动。缺字段/失败 → null, 与旧 .catch(null) 语义一致。 */
function _kopFetchTrackTuples(fields) {
  return ipcRenderer.invoke("mpv-get-property", "track-list").then(function (list) {
    if (!Array.isArray(list)) {
      return [];
    }
    return list.map(function (tr) {
      return fields.map(function (f) {
        var v = tr && typeof tr === "object" ? tr[f] : null;
        if (v === undefined) {
          return null;
        } else {
          return v;
        }
      });
    });
  }).catch(function () {
    return [];
  });
}

/* [disclang-20260926 用户拍板·底层根治] 原盘(蓝光 / DVD ISO 经解析管线以 EDL 播放)轨道的语言与编码。
   [dvdcat-20260926] DVD 已改吃 mpv 版 ffconcat, 轨道自带 lang(下方"容器自带 lang 优先"直接取用); 按 src-id 查表只剩蓝光 EDL。
   根因: EDL 轨道没有 lang / title(mpv 只给 src-id = 蓝光 PID / DVD 流 id), 各标题的流语言只在 Rust 解析管线里 →
   轨道列表只能显示"轨道 N · truehd · 8ch"、副字幕语言偏好存成空串、按语言自动配副字幕从不生效。
   现: Rust disc-list-titles(按 mpv 在播 EDL 解析出当前标题)给出当前标题的 {id, lang} 流表, 按 src-id 取语言;
   每次调用现取(不合并在途请求: 换片 / 换标题瞬间在途的请求答的是上一目标); 非原盘 → null(零原盘会话时 Rust 快路径不查 mpv)。 */
function _kopDiscInfo() {
  return ipcRenderer.invoke("disc-list-titles").then(function (r) {
    if (r && r.success && Array.isArray(r.titles)) {
      return r;
    } else {
      return null;
    }
  }).catch(function () {
    return null;
  });
}
/* 当前标题里 src-id 对应流的语言码(kind: 'audio' / 'sub'); 查不到 → '' */
function _kopDiscStreamLang(disc, kind, srcId) {
  if (!disc || srcId === null || srcId === undefined) {
    return "";
  }
  var title = null;
  for (var i = 0; i < disc.titles.length; i++) {
    if (disc.titles[i] && disc.titles[i].index === disc.currentIndex) {
      title = disc.titles[i];
      break;
    }
  }
  var streams = title ? kind === "audio" ? title.audioStreams : title.subtitleStreams : null;
  if (!Array.isArray(streams)) {
    return "";
  }
  for (var k = 0; k < streams.length; k++) {
    if (streams[k] && Number(streams[k].id) === Number(srcId)) {
      return String(streams[k].lang || "");
    }
  }
  return "";
}
/* 轨道语言: 容器自带 lang 优先; 原盘内嵌轨按 src-id 查当前标题的流表(外挂字幕不查) */
function _kopTrackLang(lang, srcId, external, kind, disc) {
  if (lang) {
    return lang;
  }
  if (external) {
    return "";
  }
  return _kopDiscStreamLang(disc, kind, srcId);
}
/* 编码常见名称(轨道行次行): mpv 编码名 → 通行叫法; DTS 按 codec-profile 细分(DTS-HD MA / DTS-HD HRA / DTS-ES…); 未收录原样 */
var _KOP_CODEC_NAMES = {
  truehd: "TrueHD",
  mlp: "MLP",
  ac3: "AC-3",
  eac3: "DD+",
  dts: "DTS",
  pcm_bluray: "LPCM",
  pcm_dvd: "LPCM",
  mp2: "MP2",
  mp3: "MP3",
  aac: "AAC",
  flac: "FLAC",
  alac: "ALAC",
  opus: "Opus",
  vorbis: "Vorbis",
  hdmv_pgs_subtitle: "PGS",
  dvd_subtitle: "VobSub",
  dvb_subtitle: "DVB",
  hdmv_text_subtitle: "TextST",
  subrip: "SRT",
  ass: "ASS",
  ssa: "SSA",
  webvtt: "WebVTT",
  mov_text: "TX3G"
};
function _kopCodecName(codec, profile) {
  var c = String(codec || "").toLowerCase();
  if (c === "dts" && profile) {
    return String(profile);
  }
  if (Object.prototype.hasOwnProperty.call(_KOP_CODEC_NAMES, c)) {
    return _KOP_CODEC_NAMES[c];
  } else {
    return String(codec || "");
  }
}
/* 声道: demux-channels 的布局名("7.1" / "5.1(side)" / "stereo" / "mono")优先, 否则声道数 */
function _kopChannelLayout(layout, count) {
  var s = String(layout || "").replace(/\(.*\)$/, "").trim().toLowerCase();
  if (s === "stereo") {
    return "2.0";
  }
  if (s === "mono") {
    return "1.0";
  }
  if (/^\d+\.\d+$/.test(s)) {
    return s;
  }
  var n = parseInt(count, 10) || 0;
  if (n > 0) {
    return n + "ch";
  } else {
    return "";
  }
}
/* 轨道行文本: 首行语言 / 标题, 次行编码细节(两行样式见 #subTrackList / #secTrackList / #audTrackList 专属块) */
function _kopTrackTextHtml(main, meta) {
  return "<span class=\"sub-menu-text\"><span class=\"trk-main\">" + _escHtml(main) + "</span>" + (meta ? "<span class=\"trk-meta\">" + _escHtml(meta) + "</span>" : "") + "</span>";
}

/* [9fix-B6 20260720] 轨道语言码 → 中文语言名映射(ISO639-1/2/B/T 常用集), 根治轨道列表
   "轨道 1 · truehd · 8ch"看不出是什么语言的问题: 原 label 直接拼裸 lang 码(chi/eng),
   且 lang/title 双缺时无任何兜底。映射未命中的罕见码原样显示(仍比没有强)。 */
var _KOP_LANG_NAMES = {
  chi: "中文",
  zho: "中文",
  zh: "中文",
  "zh-cn": "简体中文",
  "zh-hans": "简体中文",
  chs: "简体中文",
  "zh-tw": "繁体中文",
  "zh-hant": "繁体中文",
  cht: "繁体中文",
  yue: "粤语",
  wuu: "吴语",
  eng: "英语",
  en: "英语",
  jpn: "日语",
  ja: "日语",
  kor: "韩语",
  ko: "韩语",
  fre: "法语",
  fra: "法语",
  fr: "法语",
  ger: "德语",
  deu: "德语",
  de: "德语",
  spa: "西班牙语",
  es: "西班牙语",
  por: "葡萄牙语",
  pt: "葡萄牙语",
  rus: "俄语",
  ru: "俄语",
  ita: "意大利语",
  it: "意大利语",
  tha: "泰语",
  th: "泰语",
  vie: "越南语",
  vi: "越南语",
  ind: "印尼语",
  id: "印尼语",
  may: "马来语",
  msa: "马来语",
  ms: "马来语",
  hin: "印地语",
  hi: "印地语",
  ara: "阿拉伯语",
  ar: "阿拉伯语",
  tur: "土耳其语",
  tr: "土耳其语",
  pol: "波兰语",
  pl: "波兰语",
  dut: "荷兰语",
  nld: "荷兰语",
  nl: "荷兰语",
  swe: "瑞典语",
  sv: "瑞典语",
  nor: "挪威语",
  no: "挪威语",
  dan: "丹麦语",
  da: "丹麦语",
  fin: "芬兰语",
  fi: "芬兰语",
  cze: "捷克语",
  ces: "捷克语",
  cs: "捷克语",
  ukr: "乌克兰语",
  uk: "乌克兰语",
  heb: "希伯来语",
  he: "希伯来语",
  hun: "匈牙利语",
  hu: "匈牙利语",
  gre: "希腊语",
  ell: "希腊语",
  el: "希腊语",
  rum: "罗马尼亚语",
  ron: "罗马尼亚语",
  ro: "罗马尼亚语",
  /* [disclang-20260926] 蓝光常见的其余 ISO 639-2(B/T)/639-1 码(原盘轨道语言现可显示, 未收录时原样出码) */
  ice: "冰岛语",
  isl: "冰岛语",
  is: "冰岛语",
  slo: "斯洛伐克语",
  slk: "斯洛伐克语",
  sk: "斯洛伐克语",
  hrv: "克罗地亚语",
  scr: "克罗地亚语",
  hr: "克罗地亚语",
  srp: "塞尔维亚语",
  scc: "塞尔维亚语",
  sr: "塞尔维亚语",
  bul: "保加利亚语",
  bg: "保加利亚语",
  est: "爱沙尼亚语",
  et: "爱沙尼亚语",
  lav: "拉脱维亚语",
  lv: "拉脱维亚语",
  lit: "立陶宛语",
  lt: "立陶宛语",
  slv: "斯洛文尼亚语",
  sl: "斯洛文尼亚语",
  cat: "加泰罗尼亚语",
  ca: "加泰罗尼亚语",
  glg: "加利西亚语",
  gl: "加利西亚语",
  baq: "巴斯克语",
  eus: "巴斯克语",
  eu: "巴斯克语",
  per: "波斯语",
  fas: "波斯语",
  fa: "波斯语",
  tam: "泰米尔语",
  ta: "泰米尔语",
  tel: "泰卢固语",
  te: "泰卢固语",
  tgl: "菲律宾语",
  fil: "菲律宾语",
  tl: "菲律宾语",
  ben: "孟加拉语",
  bn: "孟加拉语",
  urd: "乌尔都语",
  ur: "乌尔都语",
  mon: "蒙古语",
  mn: "蒙古语",
  khm: "高棉语",
  km: "高棉语",
  lao: "老挝语",
  lo: "老挝语",
  bur: "缅甸语",
  mya: "缅甸语",
  my: "缅甸语",
  kan: "卡纳达语",
  kn: "卡纳达语",
  mal: "马拉雅拉姆语",
  ml: "马拉雅拉姆语",
  mar: "马拉地语",
  mr: "马拉地语",
  pan: "旁遮普语",
  pa: "旁遮普语",
  guj: "古吉拉特语",
  gu: "古吉拉特语",
  nob: "挪威语",
  nb: "挪威语",
  nno: "挪威语",
  nn: "挪威语",
  und: "",
  mul: "多语言",
  mis: "",
  zxx: ""
};
function _kopLangName(code) {
  var c = String(code || "").toLowerCase().trim();
  if (!c) {
    return "";
  }
  if (Object.prototype.hasOwnProperty.call(_KOP_LANG_NAMES, c)) {
    return _KOP_LANG_NAMES[c];
  }
  var base = c.split(/[-_]/)[0];
  if (Object.prototype.hasOwnProperty.call(_KOP_LANG_NAMES, base)) {
    return _KOP_LANG_NAMES[base];
  }
  return c; /* 罕见码原样显示 */
}
/* [9fix-B6] 轨道标签统一构建: 语言名(人话)优先 → title → "轨道 N"; default/forced 容器标记
   兜底标注(lang/title 双缺的 remux 场景至少能看出哪条是默认轨)。 */
function _kopTrackBaseLabel(track) {
  var langName = _kopLangName(track.lang);
  var label = "";
  if (langName && track.title) {
    label = langName + " · " + track.title;
  } else if (langName) {
    label = langName;
  } else if (track.title) {
    label = track.title;
  }
  if (!label) {
    label = "轨道 " + track.id;
    if (track.isDefault) {
      label += "（默认轨）";
    } else if (track.isForced) {
      label += "（强制）";
    }
  }
  return label;
}

/* ---- Load subtitle tracks from MPV ---- */
function subLoadTracks() {
  /* [9fix-B6 20260720] 字段集 +default/forced(语言名兜底标注用); [subsel-20260920] +main-selection(sid 读取失败时的唯一回退判据) */
  /* [disclang-20260926] +src-id(原盘轨道语言按它查当前标题流表, 与原盘标题信息并取) */
  _kopFetchTrackTuples(["type", "id", "title", "lang", "selected", "codec", "external", "default", "forced", "main-selection", "src-id"]).then(function (tracks) {
    /* [dualsub-20260712] 并取当前副字幕轨: 渲染需同时标注主(✓)与副(金色"副"角标高亮)
       [subsel-20260920 用户拍板·底层根治] 同时读取 sid: 主字幕轨此前用 track-list 的 selected 判定, 而 mpv 对主/副两条
       字幕轨的 selected 都为 true(仓库 mpv.exe v0.41.0 实测: sid=1/secondary-sid=2 时两轨 selected 均为 true,
       main-selection 分别为 0/1), 循环"后者覆盖前者" → 副轨 id 大于主轨时副轨被标成"主 ✓"。
       现: 主字幕 = sid 属性(与 secLoadTracks 同源); 仅 sid 读取失败才回退 main-selection===0 且 selected 的轨。 */
    return Promise.all([ipcRenderer.invoke("mpv-get-property", "secondary-sid").catch(function () {
      return null;
    }), ipcRenderer.invoke("mpv-get-property", "sid").catch(function () {
      return undefined;
    }), _kopDiscInfo()]).then(function (_cur) {
      var _curSecSid = _cur[0];
      var _curSid = _cur[1];
      var _disc = _cur[2];
      var container = $("subTrackList");
      container.innerHTML = "";
      var subTracks = [];
      var activeSid = _curSid === undefined ? null : _secIsOffVal(_curSid) ? null : _curSid;
      for (var i = 0; i < tracks.length; i++) {
        var t = tracks[i];
        if (t[0] !== "sub") {
          continue;
        }
        var info = {
          id: t[1],
          title: t[2],
          lang: _kopTrackLang(t[3], t[10], t[6], "sub", _disc),
          selected: t[4],
          codec: t[5],
          external: t[6],
          isDefault: t[7] === true,
          isForced: t[8] === true,
          mainSelection: t[9]
        };
        if (_curSid === undefined && info.mainSelection === 0 && (info.selected === true || info.selected === "yes")) {
          activeSid = info.id;
        }
        subTracks.push(info);
      }
      /* 更新"关闭字幕"勾选状态 */
      $("subCheckOff").textContent = activeSid == null ? "✓" : "";
      if (subTracks.length === 0) {
        var empty = document.createElement("div");
        empty.className = "sub-menu-item";
        empty.style.opacity = ".4";
        empty.style.cursor = "default";
        empty.innerHTML = "<span class=\"sub-menu-check\"></span><span class=\"sub-menu-text\">无字幕轨道</span>";
        container.appendChild(empty);
        return;
      }
      subTracks.forEach(function (track) {
        var item = document.createElement("div");
        item.className = "sub-menu-item";
        item.dataset.sid = track.id;
        /* [9fix-B6 20260720] 语言名人话化 + default/forced 兜底(机制见 _kopTrackBaseLabel 注释)
           [disclang-20260926] 两行: 首行语言 / 标题, 次行编码常见名(原单行拼接在窄面板里被截断) */
        var label = _kopTrackBaseLabel(track);
        if (track.external) {
          label += " [外挂]";
        }
        var meta = _kopCodecName(track.codec);
        var isActive = track.id == activeSid;
        /* [dualsub-20260712 → 3req-R3 20260712 用户拍板改版] 角标=轨道当前实际角色(与副字幕列表联动一致):
           当前主字幕轨 → 蓝"主"; 当前副字幕轨 → 金"副"(点击=取消副字幕); 其余轨道无角标。
           原"每行常驻灰'副'chip(点击=设为副字幕)"已废除 —— 它让主字幕列表满屏显示"副", 是主副混淆的根源;
           设为副字幕的入口统一走「副字幕（双语）」子面板。 */
        var isSec = !_secIsOffVal(_curSecSid) && String(_curSecSid) === String(track.id);
        var roleChip = isActive ? "<span class=\"sub-role-chip role-main\" title=\"当前主字幕\">主</span>" : isSec ? "<span class=\"sub-role-chip role-sec\" title=\"点击取消副字幕\" data-sec=\"1\">副</span>" : "";
        item.innerHTML = "<span class=\"sub-menu-check\">" + (isActive ? "✓" : "") + "</span>" + _kopTrackTextHtml(label, meta) + roleChip;
        item.addEventListener("click", function (e) {
          if (e.target && e.target.dataset && e.target.dataset.sec) {
            e.stopPropagation();
            /* [3req-R3] data-sec 角标仅在"该轨=当前副字幕"时渲染 → 点击语义唯一: 取消副字幕(记忆关) */
            try {
              localStorage.setItem("cinema_mpv_sec_sub_enabled", "off");
            } catch (_ls) {}
            if (_secSwitching) {
              _secPending = "no";
            } else {
              _ovApplySecSid("no");
            }
            if (typeof showOverlayToast === "function") {
              showOverlayToast("已取消副字幕");
            }
            return;
          }
          /* [dualsub-20260712] 反向守门: 点中"当前副字幕轨"设为主字幕时, mpv 会静默拒绝同轨双选 →
             先清副字幕再设主(实时查 secondary-sid, 不用渲染时快照; 查询失败退回原行为, 不阻断)。 */
          ipcRenderer.invoke("mpv-get-property", "secondary-sid").then(function (curSec) {
            if (!_secIsOffVal(curSec) && String(curSec) === String(track.id)) {
              try {
                localStorage.setItem("cinema_mpv_sec_sub_enabled", "off");
              } catch (_ls) {}
              ipcRenderer.invoke("mpv-set-property", "secondary-sid", "no").catch(function () {}).then(function () {
                if (typeof showOverlayToast === "function") {
                  showOverlayToast("已将该轨道从副字幕切换为主字幕");
                }
                if (_sidSwitching) {
                  _sidPending = track.id;
                  return;
                }
                _ovApplySid(track.id);
              });
              return;
            }
            if (_sidSwitching) {
              _sidPending = track.id;
              return;
            } /* [trackswitch-hardening] 切换在途 → 记最新意图, 串行化 */
            _ovApplySid(track.id);
          }).catch(function () {
            if (_sidSwitching) {
              _sidPending = track.id;
              return;
            }
            _ovApplySid(track.id);
          });
        });
        container.appendChild(item);
      });
    }); /* [dualsub-20260712] end secondary-sid wrap */
  }).catch(function () {});
}

/* ---- [dualsub-20260712 → 3req-R3 20260712] 副字幕轨道列表 (镜像 subLoadTracks; ✓+金"副"=当前副字幕,
   蓝"主"=当前主字幕轨联动高亮 —— 与字幕列表(主)同一套角色角标, 永不混淆) ---- */
function secLoadTracks() {
  /* [批次4·⑳ 20260712] 同 subLoadTracks: 一次 track-list 整取替代 N+1 逐项 IPC */
  /* [disclang-20260926] +src-id(原盘轨道语言; 选中后写入的副字幕语言偏好因此不再是空串) */
  _kopFetchTrackTuples(["type", "id", "title", "lang", "selected", "codec", "external", "default", "forced", "src-id"]).then(function (tracks) {
    return Promise.all([ipcRenderer.invoke("mpv-get-property", "secondary-sid").catch(function () {
      return null;
    }), ipcRenderer.invoke("mpv-get-property", "sid").catch(function () {
      return null;
    }), _kopDiscInfo()]).then(function (cur) {
      var curSec = cur[0];
      var curSid = cur[1];
      var disc = cur[2];
      var container = $("secTrackList");
      if (!container) {
        return;
      }
      container.innerHTML = "";
      var subTracks = [];
      for (var i = 0; i < tracks.length; i++) {
        var t = tracks[i];
        if (t[0] !== "sub") {
          continue;
        }
        subTracks.push({
          id: t[1],
          title: t[2],
          lang: _kopTrackLang(t[3], t[9], t[6], "sub", disc),
          selected: t[4],
          codec: t[5],
          external: t[6],
          isDefault: t[7] === true,
          isForced: t[8] === true
        });
      }
      var hasSec = !_secIsOffVal(curSec);
      var offCheck = $("secCheckOff");
      if (offCheck) {
        offCheck.textContent = hasSec ? "" : "✓";
      }
      if (subTracks.length === 0) {
        var empty = document.createElement("div");
        empty.className = "sub-menu-item";
        empty.style.opacity = ".4";
        empty.style.cursor = "default";
        empty.innerHTML = "<span class=\"sub-menu-check\"></span><span class=\"sub-menu-text\">无字幕轨道</span>";
        container.appendChild(empty);
        return;
      }
      subTracks.forEach(function (track) {
        var item = document.createElement("div");
        item.className = "sub-menu-item";
        item.dataset.secsid = track.id;
        /* [9fix-B6 20260720] 语言名人话化(与主字幕列表同规); [disclang-20260926] 两行(同主字幕列表) */
        var label = _kopTrackBaseLabel(track);
        if (track.external) {
          label += " [外挂]";
        }
        var meta = _kopCodecName(track.codec);
        var isSec = hasSec && String(curSec) === String(track.id);
        var isMain = curSid !== null && curSid !== undefined && String(curSid) === String(track.id);
        /* [3req-R3 20260712 用户拍板] 与字幕列表(主)同一套角色角标联动: 当前副字幕轨 → ✓ + 金"副";
           当前主字幕轨 → 蓝"主"高亮(联动同步: 在主列表选中的字幕在本列表同步高亮标"主", 表明其正被主字幕
           占用); 其余轨道无角标。原半透明小字"[主]"(视觉弱且与主列表满屏"副"叠加造成主副颠倒观感)已废除。 */
        var roleChip = isSec ? "<span class=\"sub-role-chip role-sec\" title=\"当前副字幕\">副</span>" : isMain ? "<span class=\"sub-role-chip role-main\" title=\"当前主字幕\">主</span>" : "";
        item.innerHTML = "<span class=\"sub-menu-check\">" + (isSec ? "✓" : "") + "</span>" + _kopTrackTextHtml(label, meta) + roleChip;
        item.addEventListener("click", function () {
          /* toggle: 点当前副轨 = 取消 */
          if (isSec) {
            try {
              localStorage.setItem("cinema_mpv_sec_sub_enabled", "off");
            } catch (_ls) {}
            if (_secSwitching) {
              _secPending = "no";
            } else {
              _ovApplySecSid("no");
            }
            return;
          }
          /* 守门: 实时查主字幕, 不可同轨 */
          ipcRenderer.invoke("mpv-get-property", "sid").then(function (liveSid) {
            /* [dualsub3-20260712 副依赖主] 业界通行状态机: 无字幕 → 单字幕 → 双语, 不存在"仅副"岔路。
               主字幕关闭时拦截副字幕开启入口(不写记忆键、不动 secondary-sid), 引导先开主字幕;
               渲染层引擎(polaris-dualsub.lua)另有同语义兜底守卫, 双层保险。 */
            if (_secIsOffVal(liveSid)) {
              if (typeof showOverlayToast === "function") {
                showOverlayToast("请先开启主字幕，再选择副字幕");
              }
              return;
            }
            if (String(liveSid) === String(track.id)) {
              if (typeof showOverlayToast === "function") {
                showOverlayToast("副字幕不能与主字幕相同");
              }
              return;
            }
            try {
              localStorage.setItem("cinema_mpv_sec_sub_enabled", "on");
              localStorage.setItem("cinema_mpv_sec_sub_lang_pref", String(track.lang || "").toLowerCase());
            } catch (_ls) {}
            if (_secSwitching) {
              _secPending = track.id;
            } else {
              _ovApplySecSid(track.id);
            }
          }).catch(function () {
            /* sid 查询失败(IPC 抖动): 维持原宽松放行(不因查询故障卡死功能), 渲染层引擎守卫兜底"主关副开" */
            try {
              localStorage.setItem("cinema_mpv_sec_sub_enabled", "on");
              localStorage.setItem("cinema_mpv_sec_sub_lang_pref", String(track.lang || "").toLowerCase());
            } catch (_ls) {}
            if (_secSwitching) {
              _secPending = track.id;
            } else {
              _ovApplySecSid(track.id);
            }
          });
        });
        container.appendChild(item);
      });
    });
  }).catch(function () {});
}
/* [dualsub-20260712] 关闭副字幕(仅副, 主字幕不动; 同步记忆关) */
(function () {
  var _secOff = $("secMenuOff");
  if (_secOff) {
    _secOff.addEventListener("click", function () {
      try {
        localStorage.setItem("cinema_mpv_sec_sub_enabled", "off");
      } catch (_ls) {}
      if (_secSwitching) {
        _secPending = "no";
      } else {
        _ovApplySecSid("no");
      }
    });
  }
})();

/* ================================================================
   [verswitch-20260901 用户拍板] 版本菜单(媒体库多版本切换)
   数据: playlist-updated 推送体的 versions{itemId, mediaSourceId, list[]} + currentMediaSourceId
   (由主窗 09 pwBuildPlaybackVersions 构造, Rust playlist_state 原样透传)。按钮显隐 = 列表 ≥1(单版本亦显示, 供查看
   在播版本信息 [verui-20260902 用户拍板]) 且 versions.itemId 与在播条目 embyId/plexRatingKey 一致(_verSyncButton, 范式同 bChap 的 _chapSyncButton)。
   条目呈现 = 详情页版本卡同构(_verCardHtml: 分辨率 + 杜比视界官方双 D / HDR / SDR 徽标 + 编码·位深·帧率·体积 + 版本名);
   [ovlref-20260902 用户拍板] 皮 = 参考图同构(深灰圆角行/白字, 当前版本白底黑字 + 行尾 SVG 细勾 ✓; CSS 见 .ver-card 专属块)。
   点击 → 乐观 pending → invoke mpv-overlay-switch-version(Rust emit pw-switch-version → 主窗事务);
   成功由随后的 playlist-updated(currentMediaSourceId 变更)确认, 失败由 mpv-version-switch-failed 回滚。
   pending 有界(45s): 被更新播放顶替等静默结局不回执, 到期即视为不再在途, 绝不永久卡住 ✓。
   ================================================================ */
var _VER_PENDING_MAX_MS = 45000;
function _verPendingActive() {
  if (!S.verPendingId) {
    return false;
  }
  if (Date.now() - (S.verPendingAt || 0) > _VER_PENDING_MAX_MS) {
    S.verPendingId = null;
    return false;
  }
  return true;
}
function _verLabelOf(v) {
  var parts = [];
  var head = String(v.name || "").trim() || String(v.resolution || "").trim();
  if (head) {
    parts.push(head);
  }
  if (v.resolution && head !== v.resolution && head.toUpperCase().indexOf(String(v.resolution).toUpperCase()) < 0) {
    parts.push(v.resolution);
  }
  if (v.isDolbyVision) {
    parts.push("Dolby Vision");
  } else if (v.hdr) {
    parts.push(v.hdr);
  } else {
    parts.push("SDR");
  }
  var bd = parseInt(v.bitDepth, 10) || 0;
  if (bd > 0) {
    parts.push(bd + "bit");
  }
  if (v.codec) {
    parts.push(String(v.codec).toUpperCase());
  }
  var sz = Number(v.size) || 0;
  if (sz > 0) {
    parts.push(sz >= 1073741824 ? (sz / 1073741824).toFixed(2) + " GB" : (sz / 1048576).toFixed(0) + " MB");
  }
  return parts.join(" · ");
}
/* [verui-20260902] 杜比视界官方双 D 标识: 与主窗 09 generateDolbyVisionBadge 的 SVG 路径逐字同源(viewBox 0 0 32 18, currentColor) */
var _VER_DV_SVG = "<svg viewBox=\"0 0 32 18\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 0h5.5c5 0 9 4 9 9s-4 9-9 9H0V0z\" fill=\"currentColor\"/><path d=\"M32 0h-5.5c-5 0-9 4-9 9s4 9 9 9H32V0z\" fill=\"currentColor\"/></svg>";
/* [ovlref-20260902] 行尾 ✓ = 参考图同规 SVG 细勾(与设置面板 .ref-check / 画面比例 .fit-check 同路径), 取代文本 ✓ 字形(随字体族漂移) */
var _REF_CHECK_SVG = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"20 6 9 17 4 12\"/></svg>";
function _verMetaOf(v) {
  /* 次行元数据(编码显示规则与详情页版本卡 _codecDisp2 逐字一致: HEVC/H265→H265, AVC/H264→H264) */
  var items = [];
  var codec = String(v.codec || "").toUpperCase();
  if (codec === "HEVC" || codec === "H265") {
    codec = "H265";
  } else if (codec === "AVC" || codec === "H264") {
    codec = "H264";
  }
  if (codec) {
    items.push(codec);
  }
  var bd = parseInt(v.bitDepth, 10) || 0;
  if (bd > 0) {
    items.push(bd + "bit");
  }
  var fps = Number(v.frameRate) || 0;
  if (fps > 0) {
    items.push(fps === Math.floor(fps) ? fps + "fps" : fps.toFixed(1) + "fps");
  }
  var sz = Number(v.size) || 0;
  if (sz > 0) {
    items.push(sz >= 1073741824 ? (sz / 1073741824).toFixed(2) + " GB" : (sz / 1048576).toFixed(0) + " MB");
  }
  return items;
}
function _verCardHtml(v, isActive) {
  var badge;
  if (v.isDolbyVision) {
    badge = "<span class=\"ver-dv\">" + _VER_DV_SVG + "<span class=\"ver-dv-a\">Dolby</span><span class=\"ver-dv-b\">Vision</span></span>";
  } else if (v.hdr) {
    badge = "<span class=\"ver-hdr\">" + _escHtml(v.hdr) + "</span>";
  } else {
    badge = "<span class=\"ver-hdr sdr\">SDR</span>";
  }
  var res = String(v.resolution || "").trim();
  var meta = _verMetaOf(v);
  var name = String(v.name || "").trim();
  /* [ovlref-20260902] 正文列(.ver-card-body) + 行尾 ✓ 列两列 flex(✓ 垂直居中于整卡, 仅当前版本渲染 SVG 细勾) */
  var html = "<div class=\"ver-card-body\"><div class=\"ver-card-top\">" + (res ? "<span class=\"ver-res\">" + _escHtml(res) + "</span>" : "") + badge + "</div>";
  if (meta.length) {
    html += "<div class=\"ver-meta\">" + meta.map(function (m) {
      return _escHtml(m);
    }).join("<span class=\"ver-sep\">·</span>") + "</div>";
  }
  if (name && name !== res) {
    html += "<div class=\"ver-name\">" + _escHtml(name) + "</div>";
  }
  html += "</div><span class=\"ver-check\">" + (isActive ? _REF_CHECK_SVG : "") + "</span>";
  return html;
}
function _verActiveList() {
  var vs = S.versions;
  if (!vs || !Array.isArray(vs.list) || vs.list.length < 1) {
    return null;
  } /* [verui-20260902] ≥1 即显示(原 ≥2) */
  var cur = S.playlist && S.playlist[S.epIdx] || null;
  var curId = cur ? cur.embyId || cur.plexRatingKey || "" : ""; /* [plexver-20260902] Plex 条目以 ratingKey 对账 */
  if (!curId || String(curId) !== String(vs.itemId || "")) {
    return null;
  }
  return vs;
}
function _verSyncButton() {
  var b = $("bVer");
  if (!b) {
    return;
  }
  var show = !!_verActiveList();
  b.style.display = show ? "" : "none";
  if (!show && currentPopup === "pVer") {
    closeAll();
  }
}
function verLoadVersions() {
  var container = $("verList");
  if (!container) {
    return;
  }
  container.innerHTML = "";
  var vs = _verActiveList();
  if (!vs) {
    var empty = document.createElement("div");
    empty.className = "ver-card ver-card-empty"; /* [ovlref-20260902] 空态 = 同皮灰行(不可点, 降不透明度; 原 .sub-menu-item 在纯黑卡上为翻白深字不可读) */
    empty.innerHTML = "<div class=\"ver-card-body\"><div class=\"ver-card-top\"><span class=\"ver-res\">无可切换版本</span></div></div>";
    container.appendChild(empty);
    return;
  }
  var pending = _verPendingActive();
  var activeId = String(pending && S.verPendingId || S.currentMediaSourceId || vs.mediaSourceId || "");
  vs.list.forEach(function (v) {
    var item = document.createElement("div");
    var isActive = String(v.id) === activeId;
    item.className = "ver-card" + (isActive ? " active" : ""); /* [verui-20260902] 详情页版本卡同构条目 */
    item.dataset.msid = String(v.id);
    item.title = _verLabelOf(v); /* 一行式全量描述留作原生悬停提示 */
    item.innerHTML = _verCardHtml(v, isActive);
    item.addEventListener("click", function () {
      if (String(v.id) === String(S.currentMediaSourceId || "")) {
        return;
      } /* 已是当前版本: 零事务 */
      if (_verPendingActive()) {
        return;
      } /* 切换在途: 忽略连点(主窗忙锁串行) */
      S.verPendingId = String(v.id);
      S.verPendingAt = Date.now();
      verLoadVersions();
      ipcRenderer.invoke("mpv-overlay-switch-version", String(v.id), String(vs.itemId)).catch(function () {
        S.verPendingId = null;
        verLoadVersions();
      });
    });
    container.appendChild(item);
  });
}

/* ---- Load audio tracks from MPV (镜像 subLoadTracks, 用 aid; 与 uosc audio 按钮一致 = set aid) ---- */
function audLoadTracks() {
  /* [批次4·⑳ 20260712] 同 subLoadTracks: 一次 track-list 整取替代 N+1 逐项 IPC(音轨含声道/采样率两附加字段) */
  /* [disclang-20260926] +src-id(原盘轨道语言) / demux-channels(声道布局) / codec-profile(DTS 细分), 与原盘标题信息并取 */
  Promise.all([_kopFetchTrackTuples(["type", "id", "title", "lang", "selected", "codec", "audio-channels", "demux-samplerate", "default", "forced", "src-id", "demux-channels", "codec-profile"]), _kopDiscInfo()]).then(function (rs) {
    var tracks = rs[0];
    var disc = rs[1];
    var container = $("audTrackList");
    if (!container) {
      return;
    }
    container.innerHTML = "";
    var audTracks = [];
    var activeAid = null;
    for (var i = 0; i < tracks.length; i++) {
      var t = tracks[i];
      if (t[0] !== "audio") {
        continue;
      }
      var info = {
        id: t[1],
        title: t[2],
        lang: _kopTrackLang(t[3], t[10], false, "audio", disc),
        selected: t[4],
        codec: t[5],
        channels: t[6],
        samplerate: t[7],
        isDefault: t[8] === true,
        isForced: t[9] === true,
        srcId: t[10],
        layout: t[11],
        profile: t[12]
      };
      if (info.selected === true || info.selected === "yes") {
        activeAid = info.id;
      }
      audTracks.push(info);
    }
    /* 蓝光 TrueHD 流在 mpv 里拆成同一 src-id 的两条音轨(TrueHD + 其内嵌 AC-3 兼容核心) → 后者标"兼容核心" */
    var trueHdSrc = {};
    audTracks.forEach(function (a) {
      if (String(a.codec || "").toLowerCase() === "truehd" && a.srcId !== null) {
        trueHdSrc[a.srcId] = true;
      }
    });
    /* 更新"静音音频"勾选状态 */
    var offCheck = $("audCheckOff");
    if (offCheck) {
      offCheck.textContent = activeAid == null ? "✓" : "";
    }
    if (audTracks.length === 0) {
      var empty = document.createElement("div");
      empty.className = "sub-menu-item";
      empty.style.opacity = ".4";
      empty.style.cursor = "default";
      empty.innerHTML = "<span class=\"sub-menu-check\"></span><span class=\"sub-menu-text\">无音频轨道</span>";
      container.appendChild(empty);
      return;
    }
    audTracks.forEach(function (track) {
      var item = document.createElement("div");
      item.className = "sub-menu-item";
      item.dataset.aid = track.id;
      /* [9fix-B6 20260720] 语言名人话化 + default/forced 兜底(截图"轨道 1 · truehd · 8ch"
         正是 lang/title 双缺场景 → 现至少显示"轨道 1（默认轨）· truehd · 8ch")
         [disclang-20260926] 两行: 首行语言 / 标题(原盘按 src-id 取语言), 次行"编码常见名 · 声道布局 · 采样率" */
      var label = _kopTrackBaseLabel(track);
      var sr = parseInt(track.samplerate) || 0;
      var meta = [_kopCodecName(track.codec, track.profile), _kopChannelLayout(track.layout, track.channels), sr > 0 ? Math.round(sr / 1000) + "kHz" : "", String(track.codec || "").toLowerCase() === "ac3" && track.srcId !== null && trueHdSrc[track.srcId] ? "兼容核心" : ""].filter(Boolean).join(" · ");
      var isActive = track.id == activeAid;
      item.innerHTML = "<span class=\"sub-menu-check\">" + (isActive ? "✓" : "") + "</span>" + _kopTrackTextHtml(label, meta);
      item.addEventListener("click", function () {
        if (_aidSwitching) {
          _aidPending = track.id;
          return;
        } /* [trackswitch-hardening] 切换在途 → 记最新意图, 串行化 */
        _ovApplyAid(track.id);
      });
      container.appendChild(item);
    });
  }).catch(function () {});
}
/* 静音音频 (aid no) */
(function () {
  var _audOff = $("audMenuOff");
  if (_audOff) {
    _audOff.addEventListener("click", function () {
      if (_aidSwitching) {
        _aidPending = "no";
      } else {
        _ovApplyAid("no");
      }
    });
  }
})();

/* HTML escape helper */
function _escHtml(s) {
  var d = document.createElement("span");
  d.textContent = s || "";
  return d.innerHTML;
}

/* ---- 关闭字幕 ---- */
$("subMenuOff").addEventListener("click", function () {
  ipcRenderer.invoke("mpv-set-property", "sid", "no");
  ipcRenderer.invoke("mpv-set-property", "secondary-sid", "no");
  /* [dualsub-20260712] 全关字幕 = 用户意图不再双语 → 同步关闭双语记忆(防下一集自动恢复副字幕) */
  try {
    localStorage.setItem("cinema_mpv_sec_sub_enabled", "off");
  } catch (_ls) {}
  /* [subsel-20260920] 列表刷新改由 sid / secondary-sid 属性变更事件驱动, 原 150/160ms 定时猜测刷新移除 */
});

/* ---- 导入字幕文件 ---- */
$("subMenuImport").addEventListener("click", function () {
  ipcRenderer.invoke("mpv-import-subtitle-file").then(function (result) {
    if (result && result.success) {
      subLoadTracks();
    }
  }).catch(function () {});
});

/* ---- 搜索在线字幕 ---- */
/* [mpvfix5-16 20260709] 死码摘除: subSearchOnline(原 4147-4278, 131 行)全仓零调用者且契约早已失效
   (languages=zh 为 OpenSubtitles 非法码; 消费 result.success/data.data 形状与 opensubtitles_request 实返不符,
   下方注释历来自认"旧链从来不可用")。活跃在线字幕链 = 字幕面板放大镜 openOvlSearch('sub') → subtitle-search-all。 */

/* [subnative-20260926 用户拍板·底层根治] 位置设定 P 只存在于 localStorage(cinema_mpv_sub_pos, 位置滑块写入); 未设定 → null
   (= mpv.conf sub-pos 出厂值, 联动引擎启动时自取)。mpv 的 sub-pos 属性是 polaris-dualsub.lua 按档位写入的生效值
   (原版样式下单条 ASS / 图形字幕 = 100), 不再回读作滑块值。 */
function _subPosStored() {
  var p = parseInt(localStorage.getItem("cinema_mpv_sub_pos"), 10);
  if (!isNaN(p) && p >= 0 && p <= 150) {
    return p;
  } else {
    return null;
  }
}

/* [ctxshadow-20261002 用户拍板] 字幕阴影距离(mpv sub-shadow-offset)。权威源 = Rust 落盘的 mpv_sub_shadow(建进程参数);
   面板回显读会话生效值([ui21-20261003 用户拍板 ②] 自研侧车会话同样可读: 其 HostBridge 已建模), 读不到时退本机镜像 cinema_mpv_sub_shadow, 再退出厂值 1.2。
   取值 0..5、0.1 网格(与 Rust normalize_sub_shadow_offset 同口径), 0 = 关闭阴影。 */
var SUB_SHADOW_KEY = "cinema_mpv_sub_shadow";
var SUB_SHADOW_DEFAULT = 1.2;
var SUB_SHADOW_MAX = 5;
function _subShadowValid(n) {
  return typeof n === "number" && isFinite(n) && n >= 0 && n <= SUB_SHADOW_MAX;
}
function _subShadowNormalize(v) {
  var n = v === null || v === undefined || v === "" || typeof v === "boolean" ? NaN : Number(v);
  if (!_subShadowValid(n)) {
    var saved = localStorage.getItem(SUB_SHADOW_KEY);
    n = saved === null || saved === "" ? NaN : Number(saved);
    if (!_subShadowValid(n)) {
      n = SUB_SHADOW_DEFAULT;
    }
  }
  return Math.round(n * 10) / 10;
}
function _subShadowRender(v) {
  var slider = $("subShadowSlider");
  if (slider) {
    slider.value = v;
  }
  var label = $("subShadowVal");
  if (label) {
    label.textContent = v > 0 ? v.toFixed(1) : "关";
  }
}

/* ---- Display settings (原有逻辑保留) ---- */
function subLoadSettings() {
  /* [subnative-20260926] 位置滑块回显位置设定 P(见 _subPosStored), 不读 mpv 的 sub-pos 生效值 */
  var pos = _subPosStored();
  if (pos === null) {
    pos = 90;
  }
  $("subPosSlider").value = pos;
  $("subPosVal").textContent = pos;
  Promise.all([ipcRenderer.invoke("mpv-get-property", "sub-font-size"), ipcRenderer.invoke("mpv-get-property", "sub-delay"), /* [dualsub2-20260712] 副字幕同步回显仍读原生属性; 间距/比例改读 localStorage(联动引擎配置的唯一真源, 首帧重放同源) */
  ipcRenderer.invoke("mpv-get-property", "secondary-sub-delay")]).then(function (vals) {
    var size = vals[0] != null && !isNaN(vals[0]) ? Number(vals[0]) : 42;
    var delay = vals[1] != null && !isNaN(vals[1]) ? Number(vals[1]) : 0;
    $("subSizeSlider").value = size;
    $("subSizeVal").textContent = size;
    _subRenderDelay(_subClampDelay(delay));
    var secDelay = vals[2] != null && !isNaN(vals[2]) ? Number(vals[2]) : 0;
    _secRenderDelay(_subClampDelay(secDelay));
  }).catch(function () {});
  /* [ctxshadow-20261002] 阴影回显单独一路: 自研侧车会话下本属性被拒, 不能连累上面大小 / 同步的回显 */
  _subShadowRender(_subShadowNormalize(null));
  ipcRenderer.invoke("mpv-get-property", "sub-shadow-offset").then(function (v) {
    _subShadowRender(_subShadowNormalize(v));
  }).catch(function () {});

  /* [dualsub2-20260712] 副字幕间距/比例回显(默认 10px / 75%) */
  var _sg = parseInt(localStorage.getItem("cinema_mpv_sec_sub_gap"));
  if (isNaN(_sg)) {
    _sg = 10;
  }
  var _spEl = $("secPosSlider");
  if (_spEl) {
    _spEl.value = _sg;
  }
  var _spvEl = $("secPosVal");
  if (_spvEl) {
    _spvEl.textContent = _sg;
  }
  var _sr = parseInt(localStorage.getItem("cinema_mpv_sec_sub_ratio"));
  if (isNaN(_sr)) {
    _sr = 75;
  }
  var _srEl = $("secRatioSlider");
  if (_srEl) {
    _srEl.value = _sr;
  }
  var _srvEl = $("secRatioVal");
  if (_srvEl) {
    _srvEl.textContent = _sr + "%";
  }
  var savedColor = localStorage.getItem("cinema_mpv_sub_color") || "#FFFFFFFF";
  document.querySelectorAll(".sub-color-dot").forEach(function (d) {
    d.classList.toggle("active", d.dataset.color === savedColor);
  });
  var savedFont = localStorage.getItem("cinema_mpv_sub_font_name") || "";
  $("subFontName").textContent = savedFont || "默认";
  /* [subautobg-20260613] 背景自适应开关状态回显 + 五色点禁用同步 */
  var _autoBgCb = $("subAutoBgCheckbox");
  if (_autoBgCb) {
    var savedAutoBg = localStorage.getItem("cinema_mpv_sub_autobg") === "on";
    _autoBgCb.checked = savedAutoBg;
    _subAutoBgApplyDisabledDots(savedAutoBg);
  }
  /* [subassorig-20260908] 原版样式开关回显 + 四行降透明提示同步(真源 localStorage, 与背景自适应同范式)
     [subnative-20260926] 无存值 = 原版样式(新默认), 仅显式 'off' 不勾选(口径见 _subAssOrigIsOn) */
  var _assOrigCb = $("subAssOrigCheckbox");
  if (_assOrigCb) {
    var savedAssOrig = _subAssOrigIsOn();
    _assOrigCb.checked = savedAssOrig;
    _subAssOrigMarkInert(savedAssOrig);
  }
  _subSettingsLoaded = true;
}
$("subPosSlider").addEventListener("input", function () {
  var v = parseInt(this.value);
  $("subPosVal").textContent = v;
  /* [subnative-20260926] 只写位置设定 P 并推给联动引擎: polaris-dualsub.lua 是 sub-pos 的唯一写入方(按档位 / 主字幕类型 / 双语
     裁决生效值, 同一事件拍内重渲), 覆盖层不再直写 sub-pos —— 否则原版样式下单条 ASS 会被拖离字幕文件原位后再被引擎拉回。 */
  localStorage.setItem("cinema_mpv_sub_pos", String(v));
  _secPushEngineCfg();
  ipcRenderer.send("mpv-save-user-pref", "subPos", v);
});
$("subSizeSlider").addEventListener("input", function () {
  var v = parseInt(this.value);
  $("subSizeVal").textContent = v;
  ipcRenderer.invoke("mpv-set-property", "sub-font-size", v);
  localStorage.setItem("cinema_mpv_sub_font_size", String(v));
  ipcRenderer.send("mpv-save-user-pref", "subFontSize", v);
});

/* [ctxshadow-20261002 用户拍板] 字幕阴影: 拖动(input)即时 set_property 预览 + 写本机镜像; 松手(change)才经 Rust 落盘一次
   (user-config.json:mpv_sub_shadow → 之后每个新 mpv 进程建进程带 --sub-shadow-offset), 不在拖动的每一档都写盘。 */
(function () {
  var slider = $("subShadowSlider");
  if (!slider) {
    return;
  }
  function sliderValue() {
    var v = Math.round(parseFloat(slider.value) * 10) / 10;
    if (_subShadowValid(v)) {
      return v;
    } else {
      return SUB_SHADOW_DEFAULT;
    }
  }
  slider.addEventListener("input", function () {
    var v = sliderValue();
    var label = $("subShadowVal");
    if (label) {
      label.textContent = v > 0 ? v.toFixed(1) : "关";
    }
    ipcRenderer.invoke("mpv-set-property", "sub-shadow-offset", v).catch(function () {});
    localStorage.setItem(SUB_SHADOW_KEY, String(v));
  });
  slider.addEventListener("change", function () {
    var v = sliderValue();
    localStorage.setItem(SUB_SHADOW_KEY, String(v));
    ipcRenderer.send("mpv-save-user-pref", "subShadow", v);
  });
})();

/* [fix4batch-20260615] 字幕延迟:数值显示 + 加减按钮(单击/长按加速) + 手动键入
   替代原 range 滑块;主步进 0.1s(100ms)= MPV 内核全球标准 */
var SUB_DELAY_STEP = 0.1;
var SUB_DELAY_MIN = -30;
var SUB_DELAY_MAX = 30;
function _subClampDelay(v) {
  if (v == null || isNaN(v)) {
    v = 0;
  }
  v = Math.max(SUB_DELAY_MIN, Math.min(SUB_DELAY_MAX, v));
  return Math.round(v * 10) / 10; /* 对齐 0.1 网格,消除浮点误差 */
}
function _subRenderDelay(v) {
  var inp = $("subDelayInput");
  if (inp && document.activeElement !== inp) {
    inp.value = v.toFixed(1);
  } /* 用户输入时不打断 */
  var info = $("infoSubDelay");
  if (info) {
    info.textContent = v.toFixed(1) + "s";
  }
}
function _subCurrentDelay() {
  var inp = $("subDelayInput");
  return _subClampDelay(inp ? parseFloat(inp.value) : 0);
}
function applySubDelay(v) {
  v = _subClampDelay(v);
  _subRenderDelay(v);
  ipcRenderer.invoke("mpv-set-property", "sub-delay", v);
  localStorage.setItem("cinema_mpv_sub_delay", String(v));
  ipcRenderer.send("mpv-save-user-pref", "subDelay", v);
}
/* 加减按钮:单击单步 + 长按 300ms 后每 80ms 连续加速 */
function _subBindStepBtn(btnId, dir) {
  var btn = $(btnId);
  if (!btn) {
    return;
  }
  var holdTimer = null;
  var repeatTimer = null;
  function doStep() {
    applySubDelay(_subCurrentDelay() + dir * SUB_DELAY_STEP);
  }
  function clearTimers() {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
    if (repeatTimer) {
      clearInterval(repeatTimer);
      repeatTimer = null;
    }
  }
  btn.addEventListener("mousedown", function (e) {
    e.preventDefault();
    doStep();
    holdTimer = setTimeout(function () {
      repeatTimer = setInterval(doStep, 80);
    }, 300);
  });
  btn.addEventListener("mouseup", clearTimers);
  btn.addEventListener("mouseleave", clearTimers);
}
_subBindStepBtn("subDelayMinus", -1);
_subBindStepBtn("subDelayPlus", 1);
/* 手动键入:change 或 Enter 提交 */
(function () {
  var inp = $("subDelayInput");
  if (!inp) {
    return;
  }
  function commit() {
    applySubDelay(parseFloat(inp.value));
  }
  inp.addEventListener("change", commit);
  inp.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      commit();
      inp.blur();
    }
  });
})();

/* ════════ [dualsub-20260712 → dualsub2-20260712] 副字幕间距/比例/同步(三件套范式不变) ════════
   间距+比例 = polaris-dualsub.lua 联动引擎的配置, 经既有 mpv-set-property 通道写 user-data/polaris-dualsub
   (引擎 observe 同帧重渲 → 拖动即变, 零延迟); 副字幕位置不再独立存在(引擎自动跟随主字幕正下方),
   旧 cinema_mpv_sec_sub_pos 键弃用。
   [subnative-20260926 用户拍板·底层根治] 配置另带主字幕位置设定 pos(= P, 仅用户设定过时下发; 未下发 → 引擎用 mpv.conf 出厂值):
   引擎据档位 / 主字幕类型 / 双语状态裁决 sub-pos 生效值并单点写入。随首帧(_secApplySavedStyle)与位置滑块下发 —— 首帧这条不受
   背景自适应门控, 修正"开着背景自适应时新 mpv 进程不恢复保存的位置"(旧首帧重放在其门控之内)。 */
function _secPushEngineCfg() {
  var g = parseInt(localStorage.getItem("cinema_mpv_sec_sub_gap"));
  var r = parseInt(localStorage.getItem("cinema_mpv_sec_sub_ratio"));
  var cfg = {
    gap: isNaN(g) ? 10 : g,
    ratio: (isNaN(r) ? 75 : r) / 100
  };
  var p = _subPosStored();
  if (p !== null) {
    cfg.pos = p;
  }
  ipcRenderer.invoke("mpv-set-property", "user-data/polaris-dualsub", cfg).catch(function () {});
}
(function () {
  var _sp = $("secPosSlider");
  if (_sp) {
    _sp.addEventListener("input", function () {
      var v = parseInt(this.value);
      var _v = $("secPosVal");
      if (_v) {
        _v.textContent = v;
      }
      localStorage.setItem("cinema_mpv_sec_sub_gap", String(v));
      _secPushEngineCfg();
      ipcRenderer.send("mpv-save-user-pref", "secSubGap", v);
    });
  }
  var _srr = $("secRatioSlider");
  if (_srr) {
    _srr.addEventListener("input", function () {
      var v = parseInt(this.value);
      var _v = $("secRatioVal");
      if (_v) {
        _v.textContent = v + "%";
      }
      localStorage.setItem("cinema_mpv_sec_sub_ratio", String(v));
      _secPushEngineCfg();
      ipcRenderer.send("mpv-save-user-pref", "secSubRatio", v);
    });
  }
})();
function _secRenderDelay(v) {
  var inp = $("secDelayInput");
  if (inp && document.activeElement !== inp) {
    inp.value = v.toFixed(1);
  } /* 用户输入时不打断 */
}
function _secCurrentDelay() {
  var inp = $("secDelayInput");
  return _subClampDelay(inp ? parseFloat(inp.value) : 0);
}
function applySecDelay(v) {
  v = _subClampDelay(v);
  _secRenderDelay(v);
  ipcRenderer.invoke("mpv-set-property", "secondary-sub-delay", v);
  localStorage.setItem("cinema_mpv_sec_sub_delay", String(v));
  ipcRenderer.send("mpv-save-user-pref", "secSubDelay", v);
}
/* 加减按钮:单击单步 + 长按 300ms 后每 80ms 连续加速(镜像 _subBindStepBtn) */
function _secBindStepBtn(btnId, dir) {
  var btn = $(btnId);
  if (!btn) {
    return;
  }
  var holdTimer = null;
  var repeatTimer = null;
  function doStep() {
    applySecDelay(_secCurrentDelay() + dir * SUB_DELAY_STEP);
  }
  function clearTimers() {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
    if (repeatTimer) {
      clearInterval(repeatTimer);
      repeatTimer = null;
    }
  }
  btn.addEventListener("mousedown", function (e) {
    e.preventDefault();
    doStep();
    holdTimer = setTimeout(function () {
      repeatTimer = setInterval(doStep, 80);
    }, 300);
  });
  btn.addEventListener("mouseup", clearTimers);
  btn.addEventListener("mouseleave", clearTimers);
}
_secBindStepBtn("secDelayMinus", -1);
_secBindStepBtn("secDelayPlus", 1);
(function () {
  var inp = $("secDelayInput");
  if (!inp) {
    return;
  }
  function commit() {
    applySecDelay(parseFloat(inp.value));
  }
  inp.addEventListener("change", commit);
  inp.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      commit();
      inp.blur();
    }
  });
})();
document.querySelectorAll(".sub-color-dot").forEach(function (dot) {
  dot.addEventListener("click", function () {
    var color = this.dataset.color;
    document.querySelectorAll(".sub-color-dot").forEach(function (d) {
      d.classList.remove("active");
    });
    this.classList.add("active");
    ipcRenderer.invoke("mpv-set-property", "sub-color", color);
    localStorage.setItem("cinema_mpv_sub_color", color);
    ipcRenderer.send("mpv-save-user-pref", "subColor", color);
  });
});

/* 字幕背景自适应：使用 MPV 原生 background-box，而不是只写入不会自行显示的 back-color。
   开启前保存全部会被改变的属性；关闭后原子恢复，避免破坏用户原有字幕样式。 */
var SUB_AUTOBG_SNAPSHOT_KEY = "cinema_mpv_sub_autobg_snapshot_v2";
function _subAutoBgApplyDisabledDots(disabled) {
  document.querySelectorAll(".sub-color-dot").forEach(function (d) {
    d.classList.toggle("sub-autobg-disabled", !!disabled);
  });
}
function _subAutoBgReadSnapshot() {
  try {
    var parsed = JSON.parse(localStorage.getItem(SUB_AUTOBG_SNAPSHOT_KEY) || "null");
    if (parsed && typeof parsed === "object") {
      return parsed;
    } else {
      return null;
    }
  } catch (_e) {
    return null;
  }
}
function _subAutoBgCaptureSnapshot() {
  return Promise.all([ipcRenderer.invoke("mpv-get-property", "sub-border-style"), ipcRenderer.invoke("mpv-get-property", "sub-back-color"), ipcRenderer.invoke("mpv-get-property", "sub-border-color"), ipcRenderer.invoke("mpv-get-property", "sub-border-size")]).then(function (values) {
    var snapshot = {
      borderStyle: values[0] || "outline-and-shadow",
      backColor: values[1] || "#AF000000",
      borderColor: values[2] || "#FF000000",
      borderSize: Number(values[3])
    };
    if (!isFinite(snapshot.borderSize)) {
      snapshot.borderSize = 3;
    }
    localStorage.setItem(SUB_AUTOBG_SNAPSHOT_KEY, JSON.stringify(snapshot));
    return snapshot;
  }).catch(function () {
    return null;
  });
}
function _subAutoBgApplyOn() {
  return Promise.all([ipcRenderer.invoke("mpv-set-property", "sub-border-style", "background-box"), ipcRenderer.invoke("mpv-set-property", "sub-color", "#FFFFFFFF"), ipcRenderer.invoke("mpv-set-property", "sub-border-color", "#FF000000"), ipcRenderer.invoke("mpv-set-property", "sub-border-size", 1.6), ipcRenderer.invoke("mpv-set-property", "sub-back-color", "#B2000000")]).catch(function () {});
}
function _subAutoBgApplyOff() {
  var snapshot = _subAutoBgReadSnapshot() || {};
  var style = /^(outline-and-shadow|opaque-box|background-box)$/.test(snapshot.borderStyle || "") ? snapshot.borderStyle : "outline-and-shadow";
  var size = Number(snapshot.borderSize);
  if (!isFinite(size)) {
    size = 3;
  }
  var prevColor = localStorage.getItem("cinema_mpv_sub_color") || "#FFFFFFFF";
  return Promise.all([ipcRenderer.invoke("mpv-set-property", "sub-border-style", style), ipcRenderer.invoke("mpv-set-property", "sub-color", prevColor), ipcRenderer.invoke("mpv-set-property", "sub-back-color", snapshot.backColor || "#AF000000"), ipcRenderer.invoke("mpv-set-property", "sub-border-color", snapshot.borderColor || "#FF000000"), ipcRenderer.invoke("mpv-set-property", "sub-border-size", size)]).then(function () {
    localStorage.removeItem(SUB_AUTOBG_SNAPSHOT_KEY);
  }).catch(function () {});
}
(function () {
  var _cb = $("subAutoBgCheckbox");
  if (!_cb) {
    return;
  }
  _cb.addEventListener("change", function () {
    var on = this.checked;
    localStorage.setItem("cinema_mpv_sub_autobg", on ? "on" : "off");
    ipcRenderer.send("mpv-save-user-pref", "subAutoBg", on ? "on" : "off");
    _subAutoBgApplyDisabledDots(on);
    if (on) {
      _subAutoBgCaptureSnapshot().then(_subAutoBgApplyOn);
    } else {
      _subAutoBgApplyOff();
    }
  });
  function reapplyAutoBackground() {
    try {
      if (localStorage.getItem("cinema_mpv_sub_autobg") === "on") {
        _subAutoBgApplyOn();
      }
    } catch (_e) {}
  }
  /* 覆盖层晚于首帧挂载时也立即生效；换片/重建 MPV 后再重放一次。 */
  reapplyAutoBackground();
  ipcRenderer.on("mpv-first-frame-rendered", reapplyAutoBackground);
})();
/* [subassorig-20260908 用户拍板·底层根治] 字幕原版样式开关。
   根因: 原 mpv.conf [subfix-20260616] sub-ass-override=force 让覆盖层的大小/颜色/背景自适应能作用于 ASS, 代价是 ASS/SSA 字幕
   自带的字体/颜色/描边/排版被整体替换成播放器样式(用户反馈"想要字幕原版样式")。本开关把这一档位交给用户。
   [subnative-20260926 用户拍板·底层根治] 基线翻转 + 档位成为建进程参数(按捆绑 mpv v0.41.0-1050 的 sub/sd_ass.c configure_ass 核对:
   force 才置 FONT_NAME/FONT_SIZE_FIELDS/COLORS/BORDER 覆盖位并用 sub-use-margins; scale 仅 sub-pos / sub-scale 作用于 ASS, 用
   sub-ass-force-margins):
   · ON(默认, 无存值即 ON) = mpv.conf 基线 scale + sub-ass-force-margins=yes(字幕文件自带样式; ASS 按整窗排版, 可落在黑边上);
   · OFF = force + sub-ass-force-margins=no(播放器样式): localStorage + Rust 落盘 mpv_sub_ass_orig, 新 mpv 进程建进程即按它起步
     (commands/mpv.rs session_pref_launch_args), 首帧 / 装载期不再重放 —— 档位切换是 UPDATE_SUB_HARD(mpv 丢弃并重解已缓存字幕),
     原"每个新进程首帧后切一次档"会让开头字幕整体重建;
   · 播放中切换走本处同一对属性, 当前正在显示的那一行字幕要到下一条才换样式(用户拍板接受);
   · 文本字幕(SRT/VTT 等 converted 轨)在任何档位都走播放器样式, 故四行控件不禁用, 只降透明提示;
   · 位置: sub-pos 生效值由 polaris-dualsub.lua 按档位单点写入(原版样式下单条 ASS / 图形字幕 = 100, 其余 = 位置设定 P),
     引擎观察 sub-ass-override, 切档即同拍重判。 */
var SUB_ASS_ORIG_KEY = "cinema_mpv_sub_ass_orig";
/* [subnative-20260926] 开关状态唯一口径: 未表态(无存值)= 原版样式, 仅显式 'off' = 播放器样式(与 Rust session_sub_ass_player_style 同口径) */
function _subAssOrigIsOn() {
  return localStorage.getItem(SUB_ASS_ORIG_KEY) !== "off";
}
function _subAssOrigMarkInert(on) {
  var p = $("subPanelSettings");
  if (p) {
    p.classList.toggle("sub-assorig-on", !!on);
  }
}
function _subAssOrigApply(on) {
  return Promise.all([ipcRenderer.invoke("mpv-set-property", "sub-ass-override", on ? "scale" : "force"), ipcRenderer.invoke("mpv-set-property", "sub-ass-force-margins", !!on)]).catch(function () {});
}
(function () {
  var _cb = $("subAssOrigCheckbox");
  if (!_cb) {
    return;
  }
  _cb.addEventListener("change", function () {
    var on = this.checked;
    localStorage.setItem(SUB_ASS_ORIG_KEY, on ? "on" : "off");
    ipcRenderer.send("mpv-save-user-pref", "subAssOrig", on ? "on" : "off");
    _subAssOrigMarkInert(on);
    _subAssOrigApply(on);
  });
})();
/* 内置方正粗圆的字体族内部名（styles/PolarisNavFZ.ttf 与 MPV fonts/ 中为同一字体文件）。 */
var KOP_DEFAULT_SUB_FONT = "方正粗圆简体";

/* [mega9req-20260621] R6: 字幕字体更换根治 —— 仅 set_property 'sub-font' 不会重栅格化"当前已显示"的字幕行(尤其 ASS),
   且换视频/重起播后未重下发字体 → 用户感觉"完全无效"。统一走本助手: 下发 sub-font 后立即 sub-reload 强制 libass 用新字体重渲当前轨;
   空字符串=恢复客户端内置默认字体。配合 mpv.conf 的 sub-font-provider=auto 按字体族名解析。 */
function _kopApplySubFont(name) {
  var f = name || KOP_DEFAULT_SUB_FONT;
  ipcRenderer.invoke("mpv-set-property", "sub-font", f).then(function () {
    /* 重新加载当前字幕轨, 让新字体立即对已显示/内嵌 ASS 字幕生效(无字幕轨时静默无害) */
    ipcRenderer.invoke("mpv-command", "sub-reload").catch(function () {});
  }).catch(function () {});
}
$("subFontBtn").addEventListener("click", function () {
  ipcRenderer.invoke("mpv-select-subtitle-font").then(function (result) {
    if (result && result.success && result.fontName) {
      $("subFontName").textContent = result.fontName;
      _kopApplySubFont(result.fontName);
      localStorage.setItem("cinema_mpv_sub_font", result.fontName);
      localStorage.setItem("cinema_mpv_sub_font_name", result.fontName);
      if (result.fontPath) {
        localStorage.setItem("cinema_mpv_sub_font_path", result.fontPath);
      }
      ipcRenderer.send("mpv-save-user-pref", "subFont", result.fontName);
    }
  }).catch(function () {});
});
$("subFontReset").addEventListener("click", function () {
  $("subFontName").textContent = "默认";
  _kopApplySubFont("");
  localStorage.removeItem("cinema_mpv_sub_font");
  localStorage.removeItem("cinema_mpv_sub_font_name");
  localStorage.removeItem("cinema_mpv_sub_font_path");
  ipcRenderer.send("mpv-save-user-pref", "subFont", "");
});
/* [ui21-20261003 用户拍板 ②⑤] 自研侧车字幕面板的样式改动(Rust apply_polaris_sub_style 已按同键落盘): 只镜像到本层 localStorage
   与面板回显 —— 它们是首帧重放与面板回显的真源, 下一个进程(mpv 或侧车)从同一份值起步。侧车自己已生效, 这里不对会话下发任何属性。
   背景自适应开启时若无快照, 存 mpv.conf 基线快照(之后在 mpv 会话里关闭时 _subAutoBgApplyOff 据此还原); 关闭时快照随之作废。 */
ipcRenderer.on("polaris-sub-style", function (event, p) {
  if (!p || typeof p.key !== "string") {
    return;
  }
  var v = p.value;
  switch (p.key) {
    case "subFontSize":
      localStorage.setItem("cinema_mpv_sub_font_size", String(v));
      break;
    case "subColor":
      localStorage.setItem("cinema_mpv_sub_color", String(v));
      break;
    case "subShadow":
      localStorage.setItem(SUB_SHADOW_KEY, String(v));
      break;
    case "subPos":
      localStorage.setItem("cinema_mpv_sub_pos", String(v));
      break;
    case "secSubGap":
      localStorage.setItem("cinema_mpv_sec_sub_gap", String(v));
      break;
    case "secSubRatio":
      localStorage.setItem("cinema_mpv_sec_sub_ratio", String(v));
      break;
    case "secSubDelay":
      localStorage.setItem("cinema_mpv_sec_sub_delay", String(v));
      break;
    case "subAssOrig":
      localStorage.setItem(SUB_ASS_ORIG_KEY, v === "off" ? "off" : "on");
      _subAssOrigMarkInert(v !== "off");
      break;
    case "subAutoBg":
      localStorage.setItem("cinema_mpv_sub_autobg", v === "on" ? "on" : "off");
      _subAutoBgApplyDisabledDots(v === "on");
      if (v === "on") {
        if (!_subAutoBgReadSnapshot()) {
          localStorage.setItem(SUB_AUTOBG_SNAPSHOT_KEY, JSON.stringify({
            borderStyle: "outline-and-shadow",
            backColor: "#A0000000",
            borderColor: "#FF000000",
            borderSize: 3.5
          }));
        }
      } else {
        localStorage.removeItem(SUB_AUTOBG_SNAPSHOT_KEY);
      }
      break;
    case "subFont":
      if (v) {
        localStorage.setItem("cinema_mpv_sub_font", String(v));
        localStorage.setItem("cinema_mpv_sub_font_name", String(v));
      } else {
        localStorage.removeItem("cinema_mpv_sub_font");
        localStorage.removeItem("cinema_mpv_sub_font_name");
      }
      localStorage.removeItem("cinema_mpv_sub_font_path");
      break;
    default:
      return;
  }
  if (_subSettingsLoaded) {
    subLoadSettings();
  }
});

/* [prestart-20260920 用户拍板·底层根治] 原 [mega9req-20260621] "mpv-first-frame-rendered → _kopApplySubFont(重下发字体 + sub-reload)"
   已移除: 字幕字体成为建进程参数(--sub-font, Rust session_pref_launch_args; subFont 偏好已随 mpv_save_user_pref 落盘并水合),
   新进程从第一条字幕起即用记忆字体, 首帧后不再下发 sub-font、也不再无条件 sub-reload; _kopApplySubFont 只在用户换字体时执行。 */

/* ════════════════════════════════════════════════════════════════
   [dualsub-20260712] 副字幕持久化 + 自动双语
   · 开关/语言偏好/位置/同步存 localStorage(cinema_mpv_sec_sub_*), 新 mpv 进程首帧重放
     (Rust 不持久化字幕偏好, 与 autobg/字体的 first-frame 重放同范式)。
   · 自动选轨: 开启双语时按 [用户偏好语言 → eng/en 族] 匹配一条"非当前主字幕"的字幕轨设为 secondary-sid;
     外挂字幕由 Rust spawn_background_subtitles 异步注入(最长 ~15s) → +2s/+6s/+12s 三次重试,
     每次以 path 比对防串台(期间换片/切集则作废), 且"已有副字幕(手选/上集同布局残留)"时不打扰。
   · 残留纠偏: 同一 mpv 进程切集时 secondary-sid 会被 mpv 沿用; 若沿用轨语言与偏好明显不符则按偏好纠正。
   ════════════════════════════════════════════════════════════════ */
var _secAutoTimers = [];
function _secClearAutoTimers() {
  for (var i = 0; i < _secAutoTimers.length; i++) {
    try {
      clearTimeout(_secAutoTimers[i]);
    } catch (_e) {}
  }
  _secAutoTimers = [];
}
function _secApplySavedStyle() {
  /* [dualsub2-20260712] 位置改由联动引擎自动跟随 → 重放对象从 secondary-sub-pos 换成引擎配置(间距/比例);
     新 mpv 进程 user-data 为空, 引擎用内置默认(10/0.75), 此处把用户已保存的自定义值灌回。 */
  _secPushEngineCfg();
  var d = parseFloat(localStorage.getItem("cinema_mpv_sec_sub_delay"));
  if (!isNaN(d) && d !== 0) {
    ipcRenderer.invoke("mpv-set-property", "secondary-sub-delay", _subClampDelay(d)).catch(function () {});
  }
}
function _secLangMatches(lg, fam) {
  if (!lg) {
    return false;
  }
  for (var i = 0; i < fam.length; i++) {
    var f = fam[i];
    if (!f) {
      continue;
    }
    if (lg === f || lg.indexOf(f) === 0 || f.indexOf(lg) === 0) {
      return true;
    }
  }
  return false;
}
function _secAutoSelect(expectedPath) {
  if (localStorage.getItem("cinema_mpv_sec_sub_enabled") !== "on") {
    return;
  }
  Promise.all([ipcRenderer.invoke("mpv-get-property", "path").catch(function () {
    return null;
  }), ipcRenderer.invoke("mpv-get-property", "secondary-sid").catch(function () {
    return null;
  }), ipcRenderer.invoke("mpv-get-property", "sid").catch(function () {
    return null;
  }), ipcRenderer.invoke("mpv-get-property", "track-list").catch(function () {
    return null;
  }), _kopDiscInfo()]).then(function (rs) {
    var curPath = rs[0];
    var curSec = rs[1];
    var curSid = rs[2];
    var tl = rs[3];
    var disc = rs[4];
    if (expectedPath && curPath && String(curPath) !== String(expectedPath)) {
      return;
    } /* 防串台: 期间已换片 → 本次作废 */
    /* [dualsub3-20260712 副依赖主] 主字幕未激活(用户关字幕/该片默认无主字幕轨被选中)时不自动开启副字幕 ——
       与选轨入口守卫同语义; +2s/+6s/+12s 重试仍在, 期间用户/记忆恢复了主字幕则双语照常自动接上。 */
    if (_secIsOffVal(curSid)) {
      return;
    }
    var tracks = Array.isArray(tl) ? tl : tl && Array.isArray(tl.value) ? tl.value : [];
    var subs = [];
    for (var i = 0; i < tracks.length; i++) {
      var t = tracks[i];
      /* [disclang-20260926] 语言经 _kopTrackLang(原盘内嵌轨按 src-id 查当前标题流表; 原先读空 lang, 原盘上从不生效) */
      if (t && String(t.type || "").toLowerCase() === "sub") {
        subs.push({
          id: t.id,
          lang: _kopTrackLang(t.lang, t["src-id"], t.external, "sub", disc)
        });
      }
    }
    if (!subs.length) {
      return;
    }
    var prefRaw = "";
    try {
      prefRaw = String(localStorage.getItem("cinema_mpv_sec_sub_lang_pref") || "").toLowerCase();
    } catch (_e) {}
    var famPref = prefRaw ? [prefRaw] : [];
    var famEng = ["eng", "en"];
    if (!_secIsOffVal(curSec)) {
      /* 已有副字幕(手选/残留): 语言与偏好一致或无法判定 → 不打扰; 明显不符 → 走下方纠正 */
      var curTrack = null;
      for (var c = 0; c < subs.length; c++) {
        if (String(subs[c].id) === String(curSec)) {
          curTrack = subs[c];
          break;
        }
      }
      var curLg = curTrack ? String(curTrack.lang || "").toLowerCase() : "";
      if (!prefRaw || !curLg) {
        return;
      }
      if (_secLangMatches(curLg, famPref)) {
        return;
      }
    }
    function pickFrom(fam) {
      for (var k = 0; k < subs.length; k++) {
        var s = subs[k];
        if (String(s.id) === String(curSid)) {
          continue;
        } /* 不与主字幕同轨 */
        if (_secLangMatches(String(s.lang || "").toLowerCase(), fam)) {
          return s;
        }
      }
      return null;
    }
    var picked = (famPref.length ? pickFrom(famPref) : null) || pickFrom(famEng);
    if (picked && String(picked.id) !== String(curSec)) {
      ipcRenderer.invoke("mpv-set-property", "secondary-sid", picked.id).catch(function () {});
      /* [subsel-20260920] 自动双语落轨后的列表刷新改由 secondary-sid 属性变更事件驱动(主/副两列表同步), 原 200ms 单列表定时刷新移除 */
    }
  }).catch(function () {});
}
ipcRenderer.on("mpv-first-frame-rendered", function () {
  try {
    _secClearAutoTimers();
    _secApplySavedStyle();
    if (localStorage.getItem("cinema_mpv_sec_sub_enabled") !== "on") {
      return;
    }
    ipcRenderer.invoke("mpv-get-property", "path").catch(function () {
      return null;
    }).then(function (p0) {
      _secAutoSelect(p0);
      [2000, 6000, 12000].forEach(function (ms) {
        _secAutoTimers.push(setTimeout(function () {
          _secAutoSelect(p0);
        }, ms));
      });
    });
  } catch (e) {}
});

/* — Next Episode button (progress ring + 5s countdown) — */
var _nextEpCountdownActive = false;
var _nextEpCountdownTimer = null;
var _nextEpCountdownSec = 0;
var _nextEpRingCircumference = 56.55; /* 2 * Math.PI * 9 */
var _nextEpLastSwitchAt = 0; /* timestamp of last episode switch — guards against stale progress data */
var _nextEpPaused = false;
var _nextEpBuffering = false;
var _nextEpSeeking = false;
var _nextEpAutoSuppressed = false;
var _nextEpCountdownSource = "";
function _nextEpPlaybackBlocked() {
  return _nextEpPaused || _nextEpBuffering || _nextEpSeeking;
}
/* [pfsess-20260927 用户拍板·底层根治] "本集不再自动播放下一集"的唯一写入口: 变化即经事件通报主窗预读事务(kop-next-ep-auto-suppressed;
   置位带当前集身份)。开了下集预缓存时下一集已在片尾追加进 mpv 播放列表, 只改本地标志的话本集自然播完照样原生连播 —— 与"已取消"矛盾;
   主窗据此撤下已追加的下一集。 */
function _nextEpSetAutoSuppressed(on) {
  on = !!on;
  if (_nextEpAutoSuppressed === on) {
    return;
  }
  _nextEpAutoSuppressed = on;
  var cur = on && Array.isArray(S.playlist) ? S.playlist[S.epIdx] : null;
  _kopEmitEvent("kop-next-ep-auto-suppressed", {
    suppressed: on,
    entry: cur ? {
      embyId: cur.embyId || "",
      plexRatingKey: cur.plexRatingKey || "",
      cloudPath: cur.cloudPath || "",
      url: cur.url || ""
    } : null
  });
}
/* [dmfollow-20260613] 弹幕切集跟随防抖计时器(playlist-updated 可能在 mpv-start 完成与 mpv-set-playlist-info 回灌时各触发一次,只处理最后一次) */
var _dmFollowTimer = null;
/* [B7 20260703] 弹幕"记忆自动开启"防抖计时器: playlist-updated 一次起播会触发两次(同上),
   原自动开启分支用裸 setTimeout 无去重 → 两次各排一次 danmaku-refresh-with-fallback = 对弹幕 API 双倍并发请求。
   与 _dmFollowTimer 同款"先清后排", 只处理最后一次, 消除自动开启的重复并发。 */
var _dmAutoOpenTimer = null;
/* [mountfast-20261006 用户拍板·底层根治] 弹幕自动开启 / 切集跟随等当前文件首帧之后再发起: 指纹匹配要读本文件前 16MB, 首帧前与
   播放器抢读同一文件(挂载盘 / 慢源上拖慢出画面)。换片边界 = mpv-path-changed、首帧 = mpv-first-frame-rendered, 两者由 Rust 同一
   事件读取器按序发出(先换片、后首帧)。已出首帧立即执行; 未出首帧时每类只保留最新一项待办, 首帧到达再执行(待办本身在执行时
   才读当前身份与开关, 并有既有的身份守卫); 换片即清空上一文件的待办。初值为"已出首帧": 覆盖层常驻、在起播之前就已载入, 每个
   文件的换片事件随即把它复位; 页面若晚于本文件首帧才载入(owner 级联销毁后的重建期间起播), 不会因错过首帧事件而压住本集弹幕。 */
var _ovFileFirstFrameSeen = true;
var _ovAfterFirstFrameTodo = {
  autoOpen: null,
  follow: null
};
function _kopAfterFileFirstFrame(slot, fn) {
  if (_ovFileFirstFrameSeen) {
    fn();
    return;
  }
  _ovAfterFirstFrameTodo[slot] = fn;
}
ipcRenderer.on("mpv-path-changed", function () {
  _ovFileFirstFrameSeen = false;
  _ovAfterFirstFrameTodo = {
    autoOpen: null,
    follow: null
  };
});
ipcRenderer.on("mpv-first-frame-rendered", function () {
  _ovFileFirstFrameSeen = true;
  var todo = _ovAfterFirstFrameTodo;
  _ovAfterFirstFrameTodo = {
    autoOpen: null,
    follow: null
  };
  ["autoOpen", "follow"].forEach(function (slot) {
    if (typeof todo[slot] === "function") {
      try {
        todo[slot]();
      } catch (_e) {}
    }
  });
});

/* Update ring stroke-dashoffset from a 0..1 ratio */
function _nextEpUpdateRing(ratio) {
  var ring = $("bNextRing");
  if (!ring || _nextEpCountdownActive) {
    return;
  }
  var clamped = Math.max(0, Math.min(1, ratio));
  ring.setAttribute("stroke-dashoffset", String(_nextEpRingCircumference * (1 - clamped)));
}

/* Start 5-second countdown → auto switch to next episode */
/* [mpvfix4-X1 20260709 终审修正] 武装位置记录: outro 跳过的倒计时武装点=dur-outro(主流片尾 30-120s ≫ 8s),
   若取消阈只用固定 dur-8, 武装后首个 progress 即被误杀(outro 自动续播整段回归)。取消判据改
   min(dur-8, 武装点-2) = 仅"真回拉出武装点"才取消; 自然片尾带([dur-5,dur-0.5))武装点≈dur-5 → 阈=dur-8 不变。 */
var _nextEpArmedPos = 0;
function _nextEpStartCountdown(source) {
  const countdownSource = source || "natural-end";
  const isAutomatic = countdownSource !== "outro-prompt" && countdownSource !== "manual";
  if (_nextEpCountdownActive) {
    return;
  }
  /* [autonext-20261005 根治] 切集事务在途(手动点选的乐观锁定 / 主窗 mpv-episode-switch-pending 回报)期间, 正在离开的这一集
     不再武装任何倒计时。慢源上切集确认晚于本集 EOF 时, backend-eof 会对同一目标再起一轮倒计时, 5 秒后同一集再冷开一次
     (7/21 rootfix6 删去主窗 X2/X3 去重后留下的缺口)。在途真源与选集高亮 / 下一集键基准 / 慢源提示同为 S.epPendingIdx,
     由 playlist-updated / 切集失败回滚 / 会话收尾三处复位。 */
  if (typeof S.epPendingIdx === "number") {
    return;
  }
  if (isAutomatic && _nextEpAutoSuppressed) {
    return;
  }
  if (_nextEpPlaybackBlocked()) {
    return;
  }
  if (!S.epMode || !(S.epCount > 1) || !(S.epIdx < S.epCount - 1)) {
    return;
  }
  _nextEpArmedPos = _ovSkipPosition || 0;
  _nextEpCountdownSource = countdownSource;
  _nextEpCountdownActive = true;
  _nextEpCountdownSec = 5;
  var btn = $("bNext");
  var label = $("bNextLabel");
  var ring = $("bNextRing");
  if (btn) {
    btn.classList.add("countdown");
    btn.title = "取消自动播放下一集";
    btn.setAttribute("aria-label", "取消自动播放下一集");
  }
  if (label) {
    label.textContent = "5";
  }
  if (ring) {
    ring.setAttribute("stroke-dashoffset", String(_nextEpRingCircumference));
  }
  var elapsed = 0;
  _nextEpCountdownTimer = setInterval(function () {
    if (_nextEpPaused || _nextEpSeeking) {
      _nextEpCancelCountdown({
        suppressAuto: true
      });
      return;
    }
    // 缓冲只冻结倒计时，不视为用户取消；恢复后从原剩余秒数继续。
    if (_nextEpBuffering) {
      return;
    }
    elapsed++;
    _nextEpCountdownSec = 5 - elapsed;
    if (ring) {
      ring.setAttribute("stroke-dashoffset", String(_nextEpRingCircumference * (1 - elapsed / 5)));
    }
    if (label) {
      label.textContent = String(_nextEpCountdownSec > 0 ? _nextEpCountdownSec : "");
    }
    if (elapsed >= 5) {
      _ovSwitchEpisode(S.epIdx + 1, "auto-countdown");
    }
  }, 1000);
}

/* Cancel countdown and restore normal state */
function _nextEpCancelCountdown(options) {
  if (options && options.suppressAuto) {
    _nextEpSetAutoSuppressed(true);
  }
  if (_nextEpCountdownTimer) {
    clearInterval(_nextEpCountdownTimer);
    _nextEpCountdownTimer = null;
  }
  _nextEpCountdownActive = false;
  _nextEpCountdownSec = 0;
  _nextEpCountdownSource = "";
  var btn = $("bNext");
  var label = $("bNextLabel");
  var ring = $("bNextRing");
  if (btn) {
    btn.classList.remove("countdown");
    btn.title = "下一集";
    btn.setAttribute("aria-label", "下一集");
  }
  if (label) {
    label.textContent = "下一集";
  }
  if (ring && _ovSkipDuration > 0) {
    const ratio = Math.max(0, Math.min(1, _ovSkipPosition / _ovSkipDuration));
    ring.setAttribute("stroke-dashoffset", String(_nextEpRingCircumference * (1 - ratio)));
  }
}

/* Full reset on episode change */
function _nextEpReset() {
  _nextEpCancelCountdown();
  _nextEpSetAutoSuppressed(false);
  var ring = $("bNextRing");
  if (ring) {
    ring.setAttribute("stroke-dashoffset", String(_nextEpRingCircumference));
  }
}

/* 切集统一收口：显式区分手动意图与自动倒计时。
   Rust 只允许 auto-countdown 在已存在原生预缓存接管时让行；所有手动选集必须继续进入主窗事务，
   由目标索引精确决定收养已预缓存条目或撤销旧尾后加载其他条目。 */
function _ovSwitchEpisode(targetIndex, origin) {
  var switchOrigin = origin === "auto-countdown" ? "auto-countdown" : "manual";
  try {
    _nextEpCancelCountdown();
  } catch (_e) {}
  _nextEpLastSwitchAt = Date.now();
  ipcRenderer.invoke("mpv-overlay-switch-episode", targetIndex, switchOrigin);
}
$("bNext").onclick = () => {
  if (_nextEpCountdownActive) {
    _nextEpCancelCountdown({
      suppressAuto: true
    });
    showOverlayToast("已取消本集自动播放下一集", 2200);
    return;
  }
  // 【v5】基准用 pending??committed，避免连点重复切同一集
  var _eff = typeof S.epPendingIdx === "number" ? S.epPendingIdx : S.epIdx;
  if (_eff < S.epCount - 1) {
    var _target = _eff + 1;
    // 乐观锁定：点击后立即设置本地 pending，下一次点击会从这里推进
    S.epPendingIdx = _target;
    if (currentPopup === "pEp") {
      buildEpStrip();
    }
    syncEpLabel();
    _ovSwitchEpisode(_target);
  }
};
function syncNextEpBtn() {
  var btn = $("bNext");
  if (!btn) {
    return;
  }
  var hasNext = S.epMode && S.epCount > 1 && S.epIdx < S.epCount - 1;
  btn.disabled = !hasNext;
}

/* ================================================================
   Volume pill — iOS Control Center vertical slider
   ================================================================ */
let _volValue = 100;
let _volPillOpen = false;
let _volDragging = false;
let _volCloseTimer = null;
function volUpdateUI(v) {
  _volValue = Math.max(0, Math.min(100, Math.round(v)));
  $("volPillFill").style.height = _volValue + "%";
  $("volPillPct").textContent = _volValue;
  $("volPillPct").classList.toggle("light", _volValue < 25);
}

/* 音量药丸只锚定底部播放栏 #bVol；旧剧情卡的第二锚点随界面一并退役。 */
function volPositionPill() {
  var btn = $("bVol");
  var wrap = $("volPillWrap");
  if (btn && wrap) {
    var rect = btn.getBoundingClientRect();
    var pillWidth = 36;
    var centerX = rect.left + rect.width / 2;
    wrap.style.left = Math.round(centerX - pillWidth / 2) + "px";
    wrap.style.bottom = Math.round(window.innerHeight - rect.top + 8) + "px";
  }
}
function volCancelClosePill() {
  if (_volCloseTimer) {
    clearTimeout(_volCloseTimer);
    _volCloseTimer = null;
  }
}
function volOpenPill() {
  volCancelClosePill();
  volPositionPill();
  if (!_volPillOpen) {
    _volPillOpen = true;
    $("volPillWrap").classList.add("open");
    /* Fetch current volume from MPV when opening */
    ipcRenderer.invoke("mpv-get-property", "volume").then(function (v) {
      if (v != null && !isNaN(v)) {
        volUpdateUI(Number(v));
      }
    }).catch(function () {});
    /* [volsync 20260710] 打开药丸时同步回读静音真值(键盘 m 等外部切换的兜底对账; 函数声明提升可达) */
    try {
      if (typeof _syncOverlayMuteState === "function") {
        _syncOverlayMuteState();
      }
    } catch (e) {}
  }
}
function volScheduleClosePill() {
  volCancelClosePill();
  _volCloseTimer = setTimeout(function () {
    _volCloseTimer = null;
    if (!_volDragging) {
      volClosePill();
    }
  }, 180);
}
function volClosePill() {
  volCancelClosePill();
  if (!_volPillOpen) {
    return;
  }
  _volPillOpen = false;
  $("volPillWrap").classList.remove("open");
}

/* [prestart-20260920 用户拍板·底层根治] 音量的权威源 = Rust prefs(mpv_save_user_pref 'volume' → mpv_volume 落盘并水合,
   新进程建进程即带 --volume, 取代首帧回放); localStorage 只作显示镜像。药丸拖动(volSetMpv)与键盘同步(mpv-volume-sync)
   两条写路径都经此一处同时写镜像与权威源, 二者不会分叉。 */
var _kopVolPersistTimer = null;
function _kopPersistVolume(v) {
  try {
    localStorage.setItem("cinema_mpv_volume", String(v));
  } catch (e) {}
  /* 权威源落盘走 300ms 尾沿合并: 键盘长按经 mpv-volume-sync 每步一发(Rust ≥0.5 变化门), 逐步落盘 = 每秒数十次
     user-config.json 读-改-写原子落盘; 合并后一次长按只落最终值。镜像仍即时写(UI 真源不受影响); 建进程读取的是
     内存 prefs, 与最近一次音量改动相隔远大于 300ms。 */
  if (_kopVolPersistTimer) {
    clearTimeout(_kopVolPersistTimer);
  }
  _kopVolPersistTimer = setTimeout(function () {
    _kopVolPersistTimer = null;
    try {
      ipcRenderer.send("mpv-save-user-pref", "volume", v);
    } catch (e) {}
  }, 300);
}
function volSetMpv(v) {
  volUpdateUI(v);
  ipcRenderer.invoke("mpv-set-volume", _volValue).catch(function () {});
  _kopPersistVolume(_volValue);
}

/* 用户手势调高音量时自动解除静音；程序化音量回灌不走此路径。 */
function _kopUnmuteOnUserVolume() {
  if (_overlayMuted && _volValue > 0) {
    _overlayMuted = false;
    ipcRenderer.invoke("mpv-set-property", "mute", false).catch(function () {});
    try {
      _kopApplyMuteUI();
    } catch (e) {}
  }
}

/* 静音 UI 单点同步：底栏音量键与音量药丸共享 _overlayMuted。 */
function _kopApplyMuteUI() {
  var mutedPaths = "<polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"22\" y1=\"9\" x2=\"16\" y2=\"15\"/><line x1=\"16\" y1=\"9\" x2=\"22\" y2=\"15\"/>";
  var normalPaths = "<polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><path d=\"M15.54 8.46a5 5 0 0 1 0 7.07\"/><path d=\"M19.07 4.93a10 10 0 0 1 0 14.14\"/>";
  var paths = _overlayMuted ? mutedPaths : normalPaths;
  try {
    var bottom = $("bVol");
    var bottomSvg = bottom && bottom.querySelector("svg");
    if (bottomSvg) {
      bottomSvg.innerHTML = paths;
    }
  } catch (e) {}
  try {
    var pillSvg = document.querySelector("#volPill .vol-pill-icon svg");
    if (pillSvg) {
      pillSvg.innerHTML = paths;
    }
  } catch (e) {}
}
ipcRenderer.on("mpv-mute-sync", function (event, muted) {
  var next = muted === true || muted === "yes";
  if (next === _overlayMuted) {
    return;
  }
  _overlayMuted = next;
  try {
    _kopApplyMuteUI();
  } catch (e) {}
});
var _bVol = $("bVol");
var _volWrap = $("volPillWrap");
if (_bVol) {
  _bVol.onclick = function (e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    volOpenPill();
    if (typeof _suppressPassthroughClick === "function") {
      _suppressPassthroughClick(650, "volume-click");
    }
  };
  _bVol.addEventListener("mouseenter", volOpenPill);
  _bVol.addEventListener("mouseleave", volScheduleClosePill);
}
if (_volWrap) {
  _volWrap.addEventListener("mouseenter", function () {
    volCancelClosePill();
    volOpenPill();
  });
  _volWrap.addEventListener("mouseleave", volScheduleClosePill);
}

/* Drag on the pill */
function volUpdateFromEvent(e) {
  var rect = $("volPill").getBoundingClientRect();
  var clientY = e.clientY ?? (e.touches && e.touches[0] ? e.touches[0].clientY : null);
  if (clientY == null) {
    return;
  }
  var pct = 100 - (clientY - rect.top) / rect.height * 100;
  volSetMpv(pct);
  _kopUnmuteOnUserVolume(); /* [volsync 20260710] 用户拖动药丸 → 静音自动解除(仅用户手势路径) */
}

/* [批次4·⑲ 20260712] 药丸拖拽照搬进度条(7449 起 progressTrack)的 pointer capture 范式:
   原 mousedown + document 级 mousemove/mouseup(touch 同构)在指针滑出无边框覆盖层窗口或滑过穿透区时
   丢失 mouseup → _volDragging 卡 true(此后全局 mousemove 持续改音量直到再点一次)。
   setPointerCapture 后 move/up/cancel 恒派发给药丸自身, 松手必达; pointer events 统一覆盖鼠标+触屏,
   原 4 个 document 级监听整体退役(它们只服务本药丸拖拽, 无其他消费方)。 */
(function () {
  var _vp = $("volPill");
  if (!_vp) {
    return;
  }
  _vp.addEventListener("pointerdown", function (e) {
    _volDragging = true;
    _vp.classList.add("dragging");
    try {
      _vp.setPointerCapture(e.pointerId);
    } catch (_) {}
    volUpdateFromEvent(e);
    e.preventDefault();
    e.stopPropagation();
  });
  _vp.addEventListener("pointermove", function (e) {
    if (_volDragging) {
      volUpdateFromEvent(e);
      e.preventDefault();
    }
  });
  function _vpEndDrag(e) {
    if (!_volDragging) {
      return;
    }
    _volDragging = false;
    _vp.classList.remove("dragging");
    try {
      _vp.releasePointerCapture(e.pointerId);
    } catch (_) {}
    try {
      showControls();
    } catch (_) {} /* [vis-root 20260721] 药丸拖动释放 → 重计满 3 秒 */
  }
  _vp.addEventListener("pointerup", _vpEndDrag);
  _vp.addEventListener("pointercancel", _vpEndDrag);
  /* 窗口失焦兜底(与进度条 _kopSeekDragRelease 同义): capture 极端丢失时复位拖拽标志, 仅复位不设值 */
  window.addEventListener("blur", function () {
    if (_volDragging) {
      _volDragging = false;
      _vp.classList.remove("dragging");
      try {
        showControls();
      } catch (_) {}
    }
  });
})();

/* Mouse wheel on pill */
$("volPill").addEventListener("wheel", function (e) {
  e.preventDefault();
  e.stopPropagation();
  volSetMpv(_volValue + (e.deltaY < 0 ? 5 : -5));
  _kopUnmuteOnUserVolume(); /* [volsync 20260710] 用户滚轮调音量 → 静音自动解除(仅用户手势路径) */
}, {
  passive: false
});

/* Close pill when other popups open or when clicking outside */
var _origOpenPopup = openPopup;
openPopup = function (id) {
  volClosePill();
  _origOpenPopup(id);
};

/* Close pill when controls hide */
ipcRenderer.on("overlay-visibility", function () {
  volClosePill();
});

/* Sync volume from mpv property-change observer */
ipcRenderer.on("mpv-volume-sync", function (event, v) {
  if (!_volDragging && v != null && !isNaN(v)) {
    volUpdateUI(Number(v));
    /* [mpvfix4-W1 20260709] 键盘音量(input.conf UP/DOWN 直改 mpv)持久化: 本监听器此前是零发射器的死链
       (Rust 侧本批补发)且只刷 UI 不落盘 → 首帧回灌(7325 读 localStorage)每集把键盘调的音量回滚。
       此处同步落盘 → 回灌值恒为最新, 回滚消失; 药丸拖动路径(volSetMpv)自带落盘, _volDragging 门防回环。
       [prestart-20260920] 落盘改经 _kopPersistVolume(镜像 + Rust 权威源同写); 首帧回灌已不存在, 该值现供下一个新进程建进程带参。 */
    _kopPersistVolume(Math.round(Number(v)));
  }
});

/* [prestart-20260920 用户拍板·底层根治] 覆盖层装载时把镜像值对齐到权威源并回显(幂等): 覆盖"升级前只存在于 localStorage"的
   既有用户值 —— 否则升级后第一个会话会按默认 100 / 默认字体起播而药丸仍显示旧值。此后每次改动两处同步写, 不会分叉。
   药丸初值由此处与 mpv-volume-sync 维护(原首帧回放 volSetMpv 已移除)。 */
try {
  var _volSaved = localStorage.getItem("cinema_mpv_volume");
  if (_volSaved !== null && _volSaved !== "" && !isNaN(_volSaved)) {
    volUpdateUI(+_volSaved);
    _kopPersistVolume(_volValue);
  }
  var _fontSaved = localStorage.getItem("cinema_mpv_sub_font_name") || "";
  if (_fontSaved) {
    ipcRenderer.send("mpv-save-user-pref", "subFont", _fontSaved);
  }
  /* [subnative-20260926] 字幕档位同为建进程参数: 升级前只存在于 localStorage 的明确选择(on / off)对齐给 Rust, 下一个 mpv 进程即按它起步 */
  var _assOrigSaved = localStorage.getItem(SUB_ASS_ORIG_KEY);
  if (_assOrigSaved === "on" || _assOrigSaved === "off") {
    ipcRenderer.send("mpv-save-user-pref", "subAssOrig", _assOrigSaved);
  }
} catch (e) {}

/* ================================================================
   Episode strip — builds carousel from playlist data
   Enhanced with: TMDB Logo, range tabs, search, controller-style cards
   ================================================================ */
const epStrip = $("epStrip");
const EP_RANGE_SIZE = 30; /* episodes per range tab */
let _epCurrentRange = 0; /* current range tab index */
let _epMediaTitle = ""; /* media title for fallback display */
let _epLogoUrl = ""; /* TMDB logo URL for episode panel */
let _epSeasons = []; /* ★★★ 批次4：缓存的季列表 ★★★ */
let _epCurrentSeasonNum = 0; /* ★★★ 批次4：当前季号(浏览季) ★★★ */
let _epPlayingSeasonNum = 0; /* [B5.1 20260705] 在播季号(= playlistInfo.seasonNumber, 恒为在播集所属季, 不随浏览季变); 与浏览季 _epCurrentSeasonNum 比对判定高亮 */
let _epSeasonsLoaded = false; /* ★★★ 批次4：是否已加载过季列表 ★★★ */

/* ★★★ 2026.05 修复(根因1):TMDB 图床 base URL,由主进程通过 'overlay-tmdb-img-base' IPC 推送注入。
   [切集根治 2026-06] 默认值改为与主程序一致的代理图床(img.myvideoplayer.icu),不再用直连 image.tmdb.org。
   原因:国内直连 image.tmdb.org 被墙/不稳定 → 剧集海报兜底链常失败变黑;主程序所有海报都走此代理(见 tmdb-config.js)。
   主进程随后推送的 overlay-tmdb-img-base 仍会覆盖此值(同为该代理),故默认值与运行期取值一致、不再有直连失败窗口。
   作用:海报兜底链(buildEpStrip + mpv-overlay-poster-delta)使用此变量代替硬编码。★★★ */
let _overlayTmdbImgBase = "https://img.myvideoplayer.icu/image/t/p";

/* [B5.3 20260705] 季 tab 常驻委托点击处理: 容器只绑一次(见 buildEpSeasonTabs 幂等门),
   按钮由 data-season-number 定位; innerHTML='' 重建 children 不再丢 mousedown/up 之间的点击。
   行为与原逐按钮监听等价(切换季 → mpv-switch-season → 成功后重绘)。 */
function _kopEpSeasonTabClick(e) {
  const btn = e.target && e.target.closest ? e.target.closest("[data-season-number]") : null;
  if (!btn) {
    return;
  }
  e.stopPropagation();
  const num = parseInt(btn.getAttribute("data-season-number"), 10);
  if (num === _epCurrentSeasonNum) {
    return;
  }
  /* 从缓存按 number 取回季对象, 保持 s.id 原始类型(dataset 会转字符串) */
  const s = _epSeasons.find(x => x.number === num);
  if (!s) {
    return;
  }
  /* 切换季：调用主进程重建 playlist */
  const container = $("epSeasonTabs");
  container.style.opacity = "0.5";
  container.style.pointerEvents = "none";
  ipcRenderer.invoke("mpv-switch-season", s.id, s.number).then(result => {
    container.style.opacity = "";
    container.style.pointerEvents = "";
    if (result && result.success) {
      _epCurrentSeasonNum = s.number;
      _epCurrentRange = 0;
      buildEpSeasonTabs();
      /* playlist-updated 事件会自动触发 buildEpStrip */
    }
  }).catch(() => {
    container.style.opacity = "";
    container.style.pointerEvents = "";
  });
}

/* ★★★ 批次4：构建季选择器 tabs ★★★ */
function buildEpSeasonTabs() {
  const container = $("epSeasonTabs");
  /* [B5.3 20260705] 常驻委托监听只绑一次(幂等, 与下方 _wheelBound 同款模式) */
  if (!container._kopSeasonDelegBound) {
    container.addEventListener("click", _kopEpSeasonTabClick);
    container._kopSeasonDelegBound = true;
  }
  if (!_epSeasons.length) {
    container.style.display = "none";
    return;
  }
  container.style.display = "flex";
  container.innerHTML = "";
  if (_epSeasons.length === 1) {
    const label = document.createElement("span");
    label.className = "ep-season-tab active";
    label.style.cursor = "default";
    label.textContent = _epSeasons[0].name;
    container.appendChild(label);
    return;
  }
  for (const s of _epSeasons) {
    const btn = document.createElement("button");
    btn.className = "ep-season-tab" + (s.number === _epCurrentSeasonNum ? " active" : "");
    btn.setAttribute("data-season-number", String(s.number));
    btn.setAttribute("data-season-id", String(s.id));
    btn.textContent = s.name;
    container.appendChild(btn);
  }
  /* ★ 鼠标滚轮横向滚动：季选项过多时垂直滚轮转为水平滚动（仅首次绑定）★ */
  if (!container._wheelBound) {
    container.addEventListener("wheel", e => {
      if (container.scrollWidth <= container.clientWidth) {
        return;
      }
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    }, {
      passive: false
    });
    container._wheelBound = true;
  }
}

/* ★★★ 批次4：加载季列表（首次打开选集面板时调用）★★★ */
function loadEpSeasons() {
  if (_epSeasonsLoaded) {
    buildEpSeasonTabs();
    return;
  }
  ipcRenderer.invoke("mpv-get-seasons").then(result => {
    if (result && result.success && result.seasons && result.seasons.length > 0) {
      _epSeasons = result.seasons;
      _epCurrentSeasonNum = typeof result.currentSeasonNumber === "number" ? result.currentSeasonNumber : 0;
      _epSeasonsLoaded = true;
      buildEpSeasonTabs();
    } else {
      $("epSeasonTabs").style.display = "none";
    }
  }).catch(() => {
    $("epSeasonTabs").style.display = "none";
  });
}
function buildEpRangeTabs() {
  const container = $("epRangeTabs");
  /* [folderseason-20260927 用户拍板·底层根治] 刮削季视图按面板实际卡片序分段(含"未入库"占位卡), 标签用集号; 否则原"第几个"逐字不变 */
  const _sv = _epSeasonView();
  const _count = _sv ? _sv.entries.length : S.epCount;
  if (_count <= EP_RANGE_SIZE) {
    container.style.display = "none";
    return;
  }
  container.style.display = "flex";
  container.innerHTML = "";
  const rangeCount = Math.ceil(_count / EP_RANGE_SIZE);
  for (let r = 0; r < rangeCount; r++) {
    const start = r * EP_RANGE_SIZE + 1;
    const end = Math.min((r + 1) * EP_RANGE_SIZE, _count);
    const btn = document.createElement("button");
    btn.className = "ep-range-tab" + (r === _epCurrentRange ? " active" : "");
    btn.textContent = _sv ? _epSvRangeLabel(_sv, start - 1, end) : start + "-" + end;
    btn.addEventListener("click", e => {
      e.stopPropagation();
      _epCurrentRange = r;
      buildEpStrip();
    });
    container.appendChild(btn);
  }
  /* ★ 鼠标滚轮横向滚动：区间过多时垂直滚轮转为水平滚动（仅首次绑定）★ */
  if (!container._wheelBound) {
    container.addEventListener("wheel", e => {
      if (container.scrollWidth <= container.clientWidth) {
        return;
      }
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    }, {
      passive: false
    });
    container._wheelBound = true;
  }
}
function updateEpPanelHeader() {
  const logoEl = $("epLogo");
  const titleEl = $("epTitleText");
  if (_epLogoUrl) {
    logoEl.src = _epLogoUrl;
    logoEl.style.display = "";
    titleEl.style.display = "none";
  } else if (_epMediaTitle) {
    logoEl.style.display = "none";
    titleEl.style.display = "";
    titleEl.textContent = _epMediaTitle;
  } else {
    logoEl.style.display = "none";
    titleEl.style.display = "";
    titleEl.textContent = "选集"; /* 选集 */
  }
}

/* [面板提速P2 20260701] "本次播放会话仍在等首个 playlist-updated"标志 —— 空面板加载占位的唯一依据:
   mpv-overlay-arm-controls(每次起播 wire 必发)置真 + 12s 安全超时自动清除;
   任何 playlist-updated 到达或 mpv-overlay-reset-ready(会话结束)置假。
   仅影响 buildEpStrip 的空态渲染分支, 不触碰任何既有状态机。 */
var _kopEpAwaitingPlaylist = false;
var _kopEpAwaitingTimer = null;
function _kopEpAwaitingSet(v) {
  _kopEpAwaitingPlaylist = !!v;
  if (_kopEpAwaitingTimer) {
    clearTimeout(_kopEpAwaitingTimer);
    _kopEpAwaitingTimer = null;
  }
  if (_kopEpAwaitingPlaylist) {
    _kopEpAwaitingTimer = setTimeout(function () {
      _kopEpAwaitingPlaylist = false;
      _kopEpAwaitingTimer = null;
      try {
        if (currentPopup === "pEp") {
          buildEpStrip();
        }
      } catch (e) {}
    }, 12000);
  }
}
function buildEpStrip() {
  epStrip.innerHTML = "";
  updateEpPanelHeader();
  loadEpSeasons(); /* ★★★ 批次4：构建季选择器 ★★★ */
  buildEpRangeTabs();

  /* [面板提速P2 20260701] 空态占位: 起播后列表数据尚未推达时不再渲染纯空白(原实现 epCount=0 → 下方循环零次,
     慢源上用户打开面板只见一片空 = "坏了/极慢"观感的直接来源), 改显示"加载中…";
     数据到达由 playlist-updated → buildEpStrip 既有链路自然替换, 超时 12s 自动回落为普通空态。 */
  if (S.epCount === 0 && _kopEpAwaitingPlaylist) {
    var _kopWaitEl = document.createElement("div");
    _kopWaitEl.style.cssText = "display:flex;align-items:center;justify-content:center;width:100%;min-height:110px;color:rgba(255,255,255,.5);font-size:13px;letter-spacing:3px;";
    _kopWaitEl.textContent = "加载中…";
    epStrip.appendChild(_kopWaitEl);
    return;
  }

  /* determine visible range
     [folderseason-20260927 用户拍板·底层根治] 刮削季视图(见 _epSeasonView)按面板实际卡片序排列与分段(含"未入库"占位卡);
     null = 原"第几个"排列, 下方逐字不变(_pos 即列表下标)。 */
  const _sv = _epSeasonView();
  const rangeStart = _epCurrentRange * EP_RANGE_SIZE;
  const rangeEnd = Math.min(rangeStart + EP_RANGE_SIZE, _sv ? _sv.entries.length : S.epCount);

  /* 【v5】高亮优先取 pending，没 pending 才用 committed
     [B5.1 20260705] 浏览季 ≠ 在播季 时 _highlightIdx=-1: 该视图无任何卡拿 current/NOW/played,
     根治"切季后 currentIndex 被保留 → 新季同下标集被误点亮"; 真实切集(点卡设 epPendingIdx)仍正确高亮。 */
  const _highlightIdx = typeof S.epPendingIdx === "number" ? S.epPendingIdx : _epCurrentSeasonNum === _epPlayingSeasonNum ? S.epIdx : -1;
  const _highlightPos = _sv ? _highlightIdx >= 0 && typeof _sv.posOfIdx[_highlightIdx] === "number" ? _sv.posOfIdx[_highlightIdx] : -1 : _highlightIdx;
  for (let _pos = rangeStart; _pos < rangeEnd; _pos++) {
    const _en = _sv ? _sv.entries[_pos] : null;
    if (_en && _en.virtual) {
      epStrip.appendChild(_epVirtualCard(_en));
      continue;
    }
    const i = _en ? _en.idx : _pos;
    const c = document.createElement("div");
    c.className = "ep-card" + (i === _highlightIdx ? " current" : "") + (_pos < _highlightPos ? " played" : "");

    /* thumbnail: use playlist URL if available, otherwise gradient placeholder */
    const item = S.playlist[i] || {};
    /* ★★★ 2026.04 字段统一:与主进程 main.js:4286-4293 候选字段对齐,
       从 4 个扩展为 6 个(新增 image / artwork)。
       ★★★ 2026.04 BUG-D 修复:emby URL 即使可能 404 也保留作为首选,
       通过 img.onerror 在加载失败时自动切到 TMDB stills,二级兜底真正生效。
       与海报详情页 index.html:69808 行附近的 _tmdbStills 兜底逻辑保持一致。★★★ */
    const _embyUrl = plotEpisodeCardImageOf(item, "w400");
    /* ★★★ 2026.05 修复(根因1):从硬编码 'https://image.tmdb.org/t/p/w400' 改为注入变量,
       使用主进程推送的 TMDB 代理地址,避免国内直连失败导致 stills 兜底 → img 隐藏 → 海报全黑渐变。★★★ */
    const _tmdbUrl = item.tmdbStillPath && (!_embyUrl || _embyUrl.indexOf(item.tmdbStillPath) === -1) ? _overlayTmdbImgBase + "/w400" + item.tmdbStillPath : "";
    /* ★★★ 批次④·路径C·Live Push:为卡片绑定 episodeNumber,以便 mpv-overlay-poster-delta 监听器
       能够通过 data-ep-num 精准定位并补图(优先用 playlist 自带 episodeNumber,缺失则用 i+1) ★★★ */
    const _epNumForDelta = typeof item.episodeNumber === "number" ? item.episodeNumber : i + 1;
    c.setAttribute("data-ep-num", String(_epNumForDelta));
    const hue = (i * 28 + 200) % 360;
    /* ★★★ ep-card-bg 容器只承担渐变兜底背景(emby/tmdb 都失败时显示);
       图片层用单独 img 元素覆盖在上面,失败由 onerror 链处理。★★★ */
    const bgStyle = "background:linear-gradient(135deg,hsl(" + hue + ",30%,15%),hsl(" + (hue + 40) + ",25%,22%))";
    /* 拼装图片层 HTML:仅在有任意图源时插入 <img>;src 优先 emby,onerror 切换到 TMDB,
       双失败则隐藏 img 露出渐变背景。所有字符串都做了 quote 转义。 */
    let imgHtml = "";
    if (_embyUrl || _tmdbUrl) {
      const _firstSrc = (_embyUrl || _tmdbUrl).replace(/"/g, "&quot;");
      const _hasFallback = !!_embyUrl && !!_tmdbUrl;
      const _fbAttr = _hasFallback ? " data-fallback=\"" + _tmdbUrl.replace(/"/g, "&quot;") + "\"" : "";
      /* onerror:有 fallback 就切到 fallback 并清掉 fallback 属性(防再次循环);否则直接 hide */
      const _onerr = "this.onerror=null;var f=this.getAttribute('data-fallback');if(f){this.removeAttribute('data-fallback');this.onerror=function(){this.style.display='none';};this.src=f;}else{this.style.display='none';}";
      /* [mpvlife-B6.1 20260708] loading="lazy": 每页最多 30 张剧照原一次性并发请求(慢源上面板文字
         秒出、图片成批卡进), 懒加载让仅视口内卡片发请求, 分页/滚动时按需加载。 */
      /* [epfit-20260920 用户拍板·底层根治] 卡框固定 16:9 而图源比例未知(Emby 竖版 Series Primary 2:3 / 云盘 poster /
         4:3 老剧照 都可能到达), object-fit: cover 一律裁切。现: 图片真实到达后按 naturalWidth/naturalHeight 判定,
         偏离 16:9 超过 0.15 的图切到 contain(完整显示、不裁), 16:9 图维持 cover。onload 属性随元素存活: onerror 换源、
         mpv-overlay-poster-delta 热补图(改 src)都会再次触发判定, 分类始终跟随当前 src。 */
      /* [epglass-20260920 用户拍板] 同一 onload 顺带裁决模糊垫层(.ep-card-bg-blur, 主图的前一个兄弟): contain 态把主图当前 src
         同步给它(同 URL 走缓存, 零额外请求), 16:9 态撤掉其 src(零解码)。onerror 换源与热补图改 src 后再次触发, 两层始终同源。 */
      const _onload = "var _f=this.naturalWidth>0&&this.naturalHeight>0&&Math.abs(this.naturalWidth/this.naturalHeight-16/9)>0.15;this.classList.toggle('ep-card-bg-img--fit',_f);var _b=this.previousElementSibling;if(_b&&_b.classList.contains('ep-card-bg-blur')){if(_f){if(_b.getAttribute('src')!==this.getAttribute('src'))_b.setAttribute('src',this.getAttribute('src'));}else if(_b.hasAttribute('src')){_b.removeAttribute('src');}}";
      imgHtml = "<img class=\"ep-card-bg-blur\" alt=\"\" aria-hidden=\"true\" loading=\"lazy\"><img class=\"ep-card-bg-img\" loading=\"lazy\" data-ep-num=\"" + _epNumForDelta + "\" src=\"" + _firstSrc + "\"" + _fbAttr + " onload=\"" + _onload + "\" onerror=\"" + _onerr + "\">";
    }
    const epTitle = (item.title || "第" + (i + 1) + "集").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); /* 集标题，安全转义 */

    /* double-layer card structure matching controller's poster-chip pattern */
    c.innerHTML = "<div class=\"ep-card-inner\"><div class=\"ep-card-bg\" style=\"" + bgStyle + "\">" + imgHtml + "</div>" + (_en ? _en.extra ? "" : "<span class=\"ep-card-num\">EPISODE " + _en.num + "</span>" : "<span class=\"ep-card-num\">EPISODE " + (i + 1) + "</span>") + /* [对号取代NOW·防重叠 20260705] 右上角玻璃对号(用户拍板 2.5)已作"当前在播"指示; NOW 文字徽章同角(top/right)与其重叠冗余 → 当前卡不再叠 NOW, 由对号单一表达 */"<span class=\"ep-card-label\">" + epTitle + "</span><div class=\"ep-card-play\"><svg viewBox=\"0 0 24 24\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M8 5.14v13.72c0 .87.95 1.4 1.69.93l10.83-6.86c.69-.44.69-1.42 0-1.86L9.69 4.21c-.74-.47-1.69.06-1.69.93z\"/></svg></div></div>" + (/* [B8.3 20260705] 当前在播玻璃对号: 复用 _highlightIdx 判定(i===_highlightIdx 且 >=0), 置于 .ep-card 层(.ep-card-inner overflow:hidden 会裁切故放外层) */
    i === _highlightIdx && _highlightIdx >= 0 ? "<div class=\"ep-card-check\"><svg viewBox=\"0 0 24 24\"><path d=\"M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z\"/></svg></div>" : "");
    c.addEventListener("click", () => {
      // 【v5】乐观锁定：点击即时设 pending，不等主进程广播
      if (i !== _highlightIdx) {
        S.epPendingIdx = i;
        if (currentPopup === "pEp") {
          buildEpStrip();
        }
        syncEpLabel();
      }
      /* [幽灵暂停根治P1 20260701] 上方 buildEpStrip() 同步 innerHTML='' 已把本卡片从 DOM 拆下 →
         事件冒泡到 document 穿透判定器时 closest 沿断链找不到 .popup.open → 误判空白点击 →
         300ms 后转发 mpv toggle pause = 每次切集必中的"切完自动暂停"。与 bPlay/解码芯片等 6 处同款抑制。 */
      if (typeof _suppressPassthroughClick === "function") {
        _suppressPassthroughClick(600, "ep-card-click");
      }
      _ovSwitchEpisode(i);
    });
    epStrip.appendChild(c);
  }
  requestAnimationFrame(() => {
    const cur = epStrip.querySelector(".ep-card.current");
    if (cur) {
      cur.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
      });
    }
  });
}
function syncEpLabel() {
  const _eff = typeof S.epPendingIdx === "number" ? S.epPendingIdx : S.epIdx;
  /* [folderseason-20260927 用户拍板·底层根治] 刮削季视图: E{刮削集号}/{这一季的集数}(见 _epSeasonView); 否则原"第几个 / 共几个"逐字不变 */
  const _sv = _epSeasonView();
  const _svNum = _sv ? _sv.numOfIdx[_eff] : "";
  const t = S.epCount > 0 ? _svNum ? "E" + _svNum + "/" + _sv.total : "E" + (_eff + 1) + "/" + S.epCount : "EP";
  $("epLabel").textContent = t;
  $("bEp").classList.toggle("lit", S.epMode && S.epCount > 0);
  /* auto-select the range tab that contains the current episode */
  if (_sv) {
    _epCurrentRange = _sv.entries.length > EP_RANGE_SIZE ? Math.floor(_sv.posOfIdx[S.epIdx] / EP_RANGE_SIZE) : 0;
  } else if (S.epCount > EP_RANGE_SIZE) {
    _epCurrentRange = Math.floor(S.epIdx / EP_RANGE_SIZE);
  } else {
    _epCurrentRange = 0;
  }
  /* sync next-episode button disabled state */
  syncNextEpBtn();
  try {
    syncPlotSummary();
  } catch (_e) {}
}

/* [folderseason-20260927 用户拍板·底层根治] 文件夹播放的"刮削季视图"(用户原话: 左下角集数按钮跟着 AI 刮削出来的集数显示, 总集数取 TMDB;
   选集面板里文件夹没有的集, 与海报详情页里媒体库没有的集同一种显示)。数据由主窗 cbAnnotateFolderSeason 随推送体下发:
   条目 scrapeTv {id, s, e[, c]} + 当前集那一季的 TMDB 集表 S.tmdbSeason {id, s, eps} + 列表是否完整文件夹且每个文件都已刮削 S.scrapeComplete。
   生效条件: 已提交的当前集属于这一季。生效时 ——
     按钮 E{刮削集号}/{这一季的集数}; 面板按集号排列: 文件夹里有的集 = 真实卡片(集号取刮削结果, 多集文件标 1-2);
     TMDB 有而文件夹里没有的集 = "未入库"占位卡(只在列表是完整文件夹且每个文件都已刮削时画 —— 否则无法断定缺哪几集);
     不属于这一季的文件(特别篇 / 其它作品 / 未刮削)排在最后、不标集号。集数搜索、慢源 / 失败提示、剧情页集号与按钮同一口径。
   不生效(当前集没有刮削结果 / 集表未到 / 媒体库服务器)时一切保持原来的"第几个 / 共几个"。同一份列表 + 集表只计算一次。 */
var _epSvMemo = null;
function _epSeasonDataFrom(pi) {
  S.tmdbSeason = pi && pi.tmdbSeason && Array.isArray(pi.tmdbSeason.eps) && pi.tmdbSeason.eps.length ? pi.tmdbSeason : null;
  S.tmdbSeasonWant = pi && pi.tmdbSeasonWant || null;
  S.scrapeComplete = !!pi && pi.scrapeComplete === true;
}
function _epSeasonView() {
  const ts = S.tmdbSeason;
  const list = Array.isArray(S.playlist) ? S.playlist : [];
  if (!ts || !Array.isArray(ts.eps) || !ts.eps.length || !list.length) {
    return null;
  }
  const inSeason = tv => !!tv && String(tv.id) === String(ts.id) && Number(tv.s) === Number(ts.s);
  const cur = list[S.epIdx];
  if (!inSeason(cur && cur.scrapeTv)) {
    return null;
  }
  const complete = S.scrapeComplete === true;
  if (_epSvMemo && _epSvMemo.list === list && _epSvMemo.ts === ts && _epSvMemo.complete === complete) {
    return _epSvMemo.view;
  }
  const byNum = new Map();
  ts.eps.forEach(ep => {
    const n = Number(ep && ep.n);
    if (Number.isInteger(n) && n >= 1 && !byNum.has(n)) {
      byNum.set(n, ep);
    }
  });
  const primary = new Map(); /* 主集号 → 条目下标(列表序) */
  const numsOfIdx = {};
  const numOfIdx = {};
  const covered = new Set();
  const extras = [];
  list.forEach((it, i) => {
    const tv = it && it.scrapeTv;
    const nums = inSeason(tv) ? (Array.isArray(tv.c) && tv.c.length > 1 ? tv.c : [tv.e]).map(Number).filter(n => Number.isInteger(n) && n >= 1) : [];
    if (!nums.length) {
      extras.push(i);
      return;
    }
    const lo = Math.min.apply(null, nums);
    const hi = Math.max.apply(null, nums);
    numsOfIdx[i] = nums;
    numOfIdx[i] = lo === hi ? String(lo) : lo + "-" + hi;
    nums.forEach(n => covered.add(n));
    if (!primary.has(lo)) {
      primary.set(lo, []);
    }
    primary.get(lo).push(i);
  });
  const slots = Array.from(new Set(Array.from(byNum.keys()).concat(Array.from(covered)))).sort((a, b) => a - b);
  const entries = [];
  const virtualNums = {};
  slots.forEach(n => {
    const reals = primary.get(n);
    if (reals) {
      reals.forEach(i => entries.push({
        idx: i,
        num: numOfIdx[i],
        lo: n,
        hi: Math.max.apply(null, numsOfIdx[i])
      }));
      return;
    }
    if (covered.has(n) || !complete) {
      return;
    }
    const ep = byNum.get(n);
    virtualNums[n] = true;
    entries.push({
      virtual: true,
      n: n,
      name: String(ep.name || ""),
      still: String(ep.still || "")
    });
  });
  extras.forEach(i => entries.push({
    idx: i,
    extra: true
  }));
  const posOfIdx = {};
  const idxOfNum = {};
  entries.forEach((en, pos) => {
    if (en.virtual) {
      return;
    }
    posOfIdx[en.idx] = pos;
    (numsOfIdx[en.idx] || []).forEach(n => {
      if (!(n in idxOfNum)) {
        idxOfNum[n] = en.idx;
      }
    });
  });
  const view = {
    total: slots.length,
    entries: entries,
    posOfIdx: posOfIdx,
    numOfIdx: numOfIdx,
    idxOfNum: idxOfNum,
    virtualNums: virtualNums
  };
  _epSvMemo = {
    list: list,
    ts: ts,
    complete: complete,
    view: view
  };
  return view;
}
/* 刮削季视图下条目显示的集号(多集文件 1-2), 其余为"第几个" —— 慢源 / 失败提示与按钮同一口径 */
function _epShownNum(idx) {
  const sv = _epSeasonView();
  return sv && sv.numOfIdx[idx] || idx + 1;
}
function _epSvRangeLabel(sv, start, end) {
  let lo = null;
  let hi = null;
  for (let k = start; k < end; k++) {
    const en = sv.entries[k];
    if (!en || en.extra) {
      continue;
    }
    const a = en.virtual ? en.n : en.lo;
    const b = en.virtual ? en.n : en.hi;
    if (lo === null) {
      lo = a;
    }
    hi = hi === null ? b : Math.max(hi, b);
  }
  if (lo === null) {
    return start + 1 + "-" + end;
  } else if (lo === hi) {
    return String(lo);
  } else {
    return lo + "-" + hi;
  }
}
function _epToastVirtual(n) {
  try {
    showOverlayToast("第 " + n + " 集未入库 — 当前文件夹里没有这一集，无法播放", 3500);
  } catch (_e) {}
}
/* "未入库"占位卡: 结构与真实卡同一骨架(剧照取 TMDB, 走同一图床代理), 无播放图标 / 当前对号, 右上角红点; 点击只提示 */
function _epVirtualCard(en) {
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const c = document.createElement("div");
  c.className = "ep-card ep-card--virtual";
  const hue = (en.n * 28 + 200) % 360;
  const bgStyle = "background:linear-gradient(135deg,hsl(" + hue + ",30%,15%),hsl(" + (hue + 40) + ",25%,22%))";
  const img = en.still ? "<img class=\"ep-card-bg-img\" loading=\"lazy\" alt=\"\" src=\"" + esc(_overlayTmdbImgBase + "/w400" + en.still) + "\" onerror=\"this.style.display='none'\">" : "";
  c.innerHTML = "<div class=\"ep-card-inner\"><div class=\"ep-card-bg\" style=\"" + bgStyle + "\">" + img + "</div><span class=\"ep-card-num\">EPISODE " + en.n + "</span><span class=\"ep-card-label\">" + esc(en.name || "第" + en.n + "集") + "</span><div class=\"ep-card-vdot\" aria-hidden=\"true\"></div></div>";
  c.addEventListener("click", () => _epToastVirtual(en.n));
  return c;
}
function plotCurrentIndex() {
  const p = typeof S.epPendingIdx === "number" ? S.epPendingIdx : S.epIdx;
  return Math.max(0, parseInt(p, 10) || 0);
}
function plotTextOf(item) {
  return item && (item.overview || item.episodeOverview || item.desc || item.plot || item.summary) || "";
}
function plotLandscapeImageOf(item, size) {
  if (!item) {
    return "";
  }
  const base = typeof _overlayTmdbImgBase === "string" && _overlayTmdbImgBase ? _overlayTmdbImgBase : "https://img.myvideoplayer.icu/image/t/p";
  if (item.backdrop) {
    return item.backdrop;
  }
  if (item.backdropUrl) {
    return item.backdropUrl;
  }
  if (item.landscapeUrl) {
    return item.landscapeUrl;
  }
  if (item.tmdbBackdropPath) {
    return base + "/" + (size || "w780") + item.tmdbBackdropPath;
  }
  if (item.episodeStill) {
    return item.episodeStill;
  }
  if (item.stillUrl) {
    return item.stillUrl;
  }
  if (item.tmdbStillPath) {
    return base + "/" + (size || "w780") + item.tmdbStillPath;
  }
  return item.cover || item.image || item.artwork || "";
}
function plotEpisodeCardImageOf(item, size) {
  if (!item) {
    return "";
  }
  const base = typeof _overlayTmdbImgBase === "string" && _overlayTmdbImgBase ? _overlayTmdbImgBase : "https://img.myvideoplayer.icu/image/t/p";
  if (item.episodeStill) {
    return item.episodeStill;
  }
  if (item.stillUrl) {
    return item.stillUrl;
  }
  if (item.tmdbStillPath) {
    return base + "/" + (size || "w400") + item.tmdbStillPath;
  }
  if (item.thumbUrl) {
    return item.thumbUrl;
  }
  if (item.backdrop) {
    return item.backdrop;
  }
  if (item.backdropUrl) {
    return item.backdropUrl;
  }
  if (item.landscapeUrl) {
    return item.landscapeUrl;
  }
  if (item.tmdbBackdropPath) {
    return base + "/" + (size || "w400") + item.tmdbBackdropPath;
  }
  if (item.poster) {
    return item.poster;
  } /* [FIX·B4] 云盘 playlist 项仅有 poster 字段(08-cloud-feature.js:12787);作末位兜底,不改 still/thumb/backdrop 既有优先级,其它源未设 poster 故不受影响 */
  return item.cover || item.image || item.artwork || "";
}
function plotImageOf(item) {
  return plotEpisodeCardImageOf(item, "w780");
}
function plotRuntimeText(v) {
  if (v == null || v === "") {
    return "--";
  }
  if (typeof v === "string") {
    return v;
  }
  const n = Number(v) || 0;
  if (!n) {
    return "--";
  }
  if (n >= 60) {
    return Math.floor(n / 60) + "h " + n % 60 + "m";
  }
  return n + "m";
}
function plotCleanMetaText(v) {
  if (Array.isArray(v)) {
    v = v.filter(Boolean).join(" / ");
  }
  if (v == null) {
    return "";
  }
  const text = String(v).trim();
  if (!text || text === "--") {
    return "";
  } else {
    return text;
  }
}
function syncPlotSummary() {
  const index = plotCurrentIndex();
  const item = Array.isArray(S.playlist) ? S.playlist[index] : null;
  const overview = plotTextOf(item);
  const fullText = overview || "暂无剧情简介";
  const pillText = fullText.length > 25 ? fullText.slice(0, 25) + "..." : fullText;
  const button = $("bPlot");
  if (button) {
    button.disabled = !item;
    button.classList.toggle("lit", !!overview);
    button.title = overview ? fullText : "剧情简介";
  }
  const pill = $("plotPillText");
  if (pill) {
    pill.textContent = pillText;
  }
  /* 播放列表、集号或元数据更新时，只同步当前唯一 Hero 视图。 */
  if (typeof _cineSyncContent === "function" && currentPopup === "pCine") {
    try {
      _cineSyncContent();
    } catch (e) {}
  }
}

/* — Search box: input number → jump to that episode.
   Keyboard focus is owned by the shared overlay focus manager. — */
$("epSearchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    const val = parseInt($("epSearchInput").value, 10);
    /* [folderseason-20260927 用户拍板·底层根治] 刮削季视图按集号查找(与卡片上的集号一致): 文件夹里有 → 切过去; 已确认未入库 → 提示;
       其余照旧不响应。非季视图仍按"第几个"(逐字同原判据)。 */
    const _sv = _epSeasonView();
    const _to = _sv ? isNaN(val) ? undefined : _sv.idxOfNum[val] : !isNaN(val) && val >= 1 && val <= S.epCount ? val - 1 : undefined;
    if (typeof _to === "number") {
      S.epPendingIdx = _to;
      syncEpLabel();
      if (currentPopup === "pEp") {
        buildEpStrip();
      }
      _ovSwitchEpisode(_to);
      $("epSearchInput").value = "";
      $("epSearchInput").blur();
      closeAll(); /* close episode panel after jump */
    } else if (_sv && !isNaN(val) && _sv.virtualNums[val]) {
      _epToastVirtual(val);
    }
    e.preventDefault();
  } else if (e.key === "Escape") {
    $("epSearchInput").value = "";
    $("epSearchInput").blur();
  }
});

/* carousel drag-to-scroll + wheel */
(function () {
  const g = epStrip;
  let down = false;
  let dragged = false;
  let sx = 0;
  let sl = 0;
  g.addEventListener("mousedown", e => {
    down = true;
    dragged = false;
    sx = e.pageX;
    sl = g.scrollLeft;
    g.classList.add("dragging");
  });
  g.addEventListener("mousemove", e => {
    if (!down) {
      return;
    }
    const d = e.pageX - sx;
    if (Math.abs(d) > 5) {
      dragged = true;
      e.preventDefault();
      g.scrollLeft = sl - d;
    }
  });
  g.addEventListener("mouseup", () => {
    down = false;
    g.classList.remove("dragging");
  });
  g.addEventListener("mouseleave", () => {
    down = false;
    g.classList.remove("dragging");
  });
  g.addEventListener("click", e => {
    if (dragged) {
      e.stopPropagation();
      e.preventDefault();
      dragged = false;
    }
  }, true);
  /* ★★★ 2026.05 修复:wheel listener 卡死 BUG ★★★
     原因:behavior:'smooth' + 高频 wheel 触发 → Chromium smooth scroll 队列饱和 →
          preventDefault 被吞 → 滚动卡死,必须重新打开面板才恢复。
     修复:直接同步赋值 scrollLeft,放弃 smooth 队列;同时支持触控板横向滑(deltaX)。 */
  g.addEventListener("wheel", e => {
    const dx = Math.abs(e.deltaX);
    const dy = Math.abs(e.deltaY);
    const delta = dy >= dx ? e.deltaY : e.deltaX;
    if (delta === 0) {
      return;
    }
    e.preventDefault();
    g.scrollLeft += delta * 2;
  }, {
    passive: false
  });
})();
$("epPrev").onclick = () => epStrip.scrollBy({
  left: -400,
  behavior: "smooth"
});
$("epNext").onclick = () => epStrip.scrollBy({
  left: 400,
  behavior: "smooth"
});

/* ================================================================
   PRO panel — video/audio preset selection → IPC
   ★★★ PRO 会员校验：非 PRO 用户的 PRO 选项灰色锁定不可点击 ★★★
   ================================================================ */
function syncPro() {
  document.querySelectorAll(".pro-vcard").forEach(c => {
    c.classList.toggle("active", c.dataset.vp === S.vPreset);
    /* OFF 选项不锁定，PRO 选项在非 PRO 时锁定 */
    c.classList.toggle("pro-locked", !_overlayIsPro && c.dataset.vp !== "off");
  });
  document.querySelectorAll(".pro-achip").forEach(c => {
    c.classList.toggle("active", c.dataset.ap === S.aPreset);
    /* OFF 选项不锁定，PRO 选项在非 PRO 时锁定 */
    c.classList.toggle("pro-locked", !_overlayIsPro && c.dataset.ap !== "off");
  });
  $("bPro").classList.toggle("lit", S.vPreset !== "off" || S.aPreset !== "off");
}
let _visualPresetCommitPending = false;
document.querySelectorAll(".pro-vcard").forEach(c => c.addEventListener("click", async () => {
  if (_visualPresetCommitPending) {
    return;
  }
  const targetPreset = c.dataset.vp;
  /* OFF 始终可用；开启项同时由前端真相查询与 Rust 命令做双层 Pro 校验。 */
  if (targetPreset !== "off" && !_overlayIsPro) {
    const verified = await refreshOverlayProStatus();
    if (!verified) {
      showProLockedToast("Z 视界画质增强，暗部细节与色彩更通透");
      syncPro();
      return;
    }
  }
  _visualPresetCommitPending = true;
  c.setAttribute("aria-busy", "true");
  try {
    if (targetPreset === "off") {
      await ipcRenderer.invoke("mpv-clear-visual-preset");
    } else {
      await ipcRenderer.invoke("mpv-apply-visual-preset", targetPreset);
    }
  } catch (error) {
    refreshOverlayProStatus();
    syncPro();
    const message = typeof error === "string" && error ? error : "视觉预设应用失败，已保留原画面设置";
    showOverlayToast(message, 2600);
    return;
  } finally {
    _visualPresetCommitPending = false;
    c.removeAttribute("aria-busy");
  }

  /* 只有 Rust 完成着色器事务并读回验证后，才提交 UI 与持久化状态。 */
  S.vPreset = targetPreset;
  syncPro();
  ipcRenderer.send("mpv-shared-state-update", {
    videoFilter: S.vPreset
  });
  ipcRenderer.send("mpv-save-filter-state", {
    videoFilter: S.vPreset,
    audioPreset: S.aPreset
  });
}));
document.querySelectorAll(".pro-achip").forEach(c => c.addEventListener("click", async () => {
  const targetPreset = c.dataset.ap;
  /* OFF 选项无需校验，直接允许关闭 */
  if (targetPreset !== "off") {
    /* ★ PRO 校验：先使用缓存快速判断，再异步二次确认 */
    if (!_overlayIsPro) {
      try {
        const result = await ipcRenderer.invoke("mpv-check-pro-status");
        _overlayIsPro = !!result && !!result.isPro;
      } catch (e) {
        _overlayIsPro = false;
      }
    }
    if (!_overlayIsPro) {
      showProLockedToast("Z 音效预设，对白更清晰、影院感更足");
      syncPro();
      return;
    }
  }
  S.aPreset = targetPreset;
  syncPro();
  ipcRenderer.invoke("mpv-overlay-set-audio-preset", S.aPreset);
  /* [FIX·P3-filter] 持久化到 prefs_state(复刻侧栏 mpv-sidebar.html:2420)→ 覆盖层 get-saved-filter 重启恢复;原 achip 完全不持久化(连 shared-state 都没写)。 */
  ipcRenderer.send("mpv-save-filter-state", {
    videoFilter: S.vPreset,
    audioPreset: S.aPreset
  });
}));

/* ================================================================
   Fit-mode panel — aspect ratio selection → IPC
   ================================================================ */
function syncFit() {
  document.querySelectorAll(".fit-row").forEach(r => r.classList.toggle("active", r.dataset.fit === S.fit));
  /* [fsback-20260905] 原 bFit 点亮改为设置面板「画面」主行右侧状态字(#setFitCur), 与解码行 #setDecodeCur 同款 */
  var fitCur = $("setFitCur");
  if (fitCur) {
    fitCur.textContent = S.fit === "stretch" ? "拉伸" : S.fit === "cover" ? "覆盖" : "包含";
  }
}
document.querySelectorAll(".fit-row").forEach(r => r.addEventListener("click", () => {
  S.fit = r.dataset.fit;
  syncFit();
  ipcRenderer.invoke("mpv-overlay-set-fit-mode", S.fit);
  // ★ 持久化：用户切换画面比例后下次打开视频自动恢复 ★
  try {
    ipcRenderer.send("mpv-save-fit-mode", S.fit);
  } catch (e) {}
}));

/* ================================================================
   Danmaku panel — settings → IPC
   ================================================================ */
/* ============================================================================
   [dmcount 20260813] 弹幕数量徽标 — 单一真相源
   ----------------------------------------------------------------------------
   数据语义: _dmAppliedCount = 本次真正投递到渲染器并生效的弹幕条数。三条 Rust 载荷全部返回 count:
     · danmaku-refresh-with-fallback 单源分支      (commands/cloud.rs danmaku_refresh_with_fallback)
     · danmaku-refresh-with-fallback 联合分支      (commands/cloud.rs danmaku_refresh_union, providerName="联合加载")
     · danmaku-load-by-episode-id                  (commands/cloud.rs danmaku_load_by_episode_id)
   写入锚点: 与 #dmMatchInfo 逐一同点落笔 —— 即全部世代守卫(_kopDmToggleGen)、身份守卫(_dmCurVideoKey /
     _keyAtFire)、stale 分支之后。故迟到的旧集回调既不改匹配信息、也不改数量, 天然无跨集串号。
   显隐锚点: 交给 syncDm() —— 它是本文件既有的 "S.dmOn 汇聚点(覆盖开关/搜索选集/切集跟随/外部同步全路径)",
     .dm-refresh-fab 已用同一机制。因此"关闭弹幕 / 匹配失败熄灯 / 切集跟随熄灯 / catch 熄灯"这些路径
     一行都不必改, 徽标自动隐藏 —— 零兜底、零散点补丁。
   ============================================================================ */
var _dmAppliedCount = 0;
function _kopDmRenderCount() {
  var el = document.getElementById("dmCountBadge");
  if (!el) {
    return;
  }
  var show = !!S.dmOn && _dmAppliedCount > 0;
  if (show) {
    var txt = _dmAppliedCount.toLocaleString("en-US");
    el.textContent = txt + " 条";
    el.setAttribute("title", "当前已应用 " + txt + " 条弹幕");
  } else {
    el.textContent = "";
    el.removeAttribute("title");
  }
  el.classList.toggle("show", show);
}
/* 唯一写入口: 传 null/undefined/非有限值/<=0 一律归零(换视频 _kopDmResetState 用) */
function _kopDmSetCount(n) {
  var v = Number(n);
  _dmAppliedCount = isFinite(v) && v > 0 ? Math.round(v) : 0;
  _kopDmRenderCount();
}
function syncDm() {
  $("dmToggle").classList.toggle("on", S.dmOn);
  $("bDm").classList.toggle("lit", S.dmOn);
  $("sSize").value = S.dmSize;
  $("vSize").textContent = S.dmSize;
  $("sOpa").value = S.dmOpa;
  $("vOpa").textContent = S.dmOpa + "%";
  $("sSpeed").value = S.dmSpeed;
  $("vSpeed").textContent = S.dmSpeed + "s";
  $("sArea").value = S.dmArea;
  $("vArea").textContent = S.dmArea + "%";
  if ($("sGap")) {
    $("sGap").value = S.dmGap;
    $("vGap").textContent = S.dmGap + "%";
  } /* [dmgap-20260713] */
  if ($("sDelay")) {
    $("sDelay").value = S.dmDelay;
    $("vDelay").textContent = S.dmDelay + "s";
  }
  if ($("dmFontName")) {
    $("dmFontName").textContent = S.dmFontFamily || "默认";
  }
  if ($("dmStyleName")) {
    $("dmStyleName").textContent = S.dmStyle === "all" ? "全部弹幕" : "滚动弹幕";
  } /* [mpvfix5-8] */
  /* [dmrefresh-20260617] 刷新弹幕浮动键: 仅开启应用弹幕后显示(S.dmOn 汇聚点, 覆盖开关/搜索选集/切集跟随/外部同步全路径) */
  var _dmRf = $("dmRefresh");
  if (_dmRf) {
    _dmRf.style.display = S.dmOn ? "flex" : "none";
  }
  var _pDm = $("pDm");
  if (_pDm) {
    _pDm.classList.toggle("dm-on", S.dmOn);
  } /* [ovlsearchui-20260903] 搜索键让位状态与刷新键显隐同源同点(CSS .popup-dm.dm-on .sub-search-fab) */
  /* [dmcount 20260813] 数量徽标显隐挂同一 S.dmOn 汇聚点(与上行刷新键同机制) → 全部熄灯路径自动生效 */
  _kopDmRenderCount();
}
function sendDmConfig() {
  ipcRenderer.send("mpv-overlay-danmaku-config", {
    enabled: S.dmOn,
    scrollDuration: S.dmSpeed,
    fontSize: S.dmSize,
    opacity: S.dmOpa,
    area: S.dmArea,
    lineGap: S.dmGap,
    /* [dmgap-20260713] 行距(字号%) → Rust extra(flatten) 透传 → 渲染器 getTrackHeight */
    style: S.dmStyle,
    /* [mpvfix5-8] 'scroll'|'all' → Rust extra 透传 → 渲染器 isModeAllowedByStyle */
    delay: S.dmDelay,
    fontFamily: S.dmFontFamily
  });
}

/* ================================================================
   ★★★ Overlay Toast — 进度条上方居中提示工具函数 ★★★
   ================================================================ */
let _overlayToastTimer = null;
function showOverlayToast(msg, durationMs) {
  const el = $("overlayToast");
  if (!el) {
    return;
  }
  el.textContent = msg;
  el.classList.add("show");
  if (_overlayToastTimer) {
    clearTimeout(_overlayToastTimer);
  }
  _overlayToastTimer = setTimeout(() => {
    el.classList.remove("show");
    _overlayToastTimer = null;
  }, durationMs || 2000);
}
/* [authnotice-20260918] 播放中媒体库登录失效提示: 主窗隐藏时由 09-poster-wall.js pwNotifyMediaAuthProblem 经
   __TAURI__.event.emit('pw-media-auth-notice') 广播; 回到主界面后主窗补弹带「重新登录」的对话框。 */
ipcRenderer.on("pw-media-auth-notice", function (_e, p) {
  try {
    if (p && p.text) {
      showOverlayToast(String(p.text), 6000);
    }
  } catch (_) {}
});

/* ★★★ 弹幕匹配标题极简化(2026.05 新增) ★★★
   原行为:animeTitle + ' - ' + episodeTitle 直接拼接,集标题往往很长被 ellipsis 截断,
          用户看不到完整匹配结果。
   新行为:只保留影片名 + 纯集数(若是剧集),例如:
          - "庆余年 第二季 · 第8集"
          - "复仇者联盟"(电影,无集数)
   提取规则:依次尝试"第N集/话"、"S0XEYY"、"E0YY"、开头纯数字四种模式,
          全部失败时不显示集数(电影场景兜底)。 */
function _formatDmEpisodeNum(epTitle) {
  if (!epTitle) {
    return "";
  }
  var m;
  /* 1) 第N集 / 第N话 */
  m = String(epTitle).match(/第\s*(\d+)\s*[集话話]/);
  if (m) {
    return "第" + parseInt(m[1], 10) + "集";
  }
  /* 2) S0XEYY → 取 EYY */
  m = String(epTitle).match(/S\d{1,2}E(\d{1,3})/i);
  if (m) {
    return "第" + parseInt(m[1], 10) + "集";
  }
  /* 3) EYY 单独 */
  m = String(epTitle).match(/(?:^|\s|\b)E(\d{1,3})\b/i);
  if (m) {
    return "第" + parseInt(m[1], 10) + "集";
  }
  /* 4) 开头纯数字(1-3位) */
  m = String(epTitle).match(/^\s*(\d{1,3})(?:[\s\.\-_]|$)/);
  if (m) {
    return "第" + parseInt(m[1], 10) + "集";
  }
  return "";
}
function formatDmMatchInfo(animeTitle, episodeTitle, episodeNumber) {
  var a = String(animeTitle || "").trim();
  if (!a) {
    return "";
  }
  var ep = _formatDmEpisodeNum(episodeTitle);
  /* [dminfo-20260713 用户拍板] 权威集号兜底: episodeTitle 自由文本正则不中(上游形态不受控, 如"剑来 第二季
     …from tencent"式无集数文本)时, 用 Rust 载荷透传的实际选中集 1-based 位置(episodeNumber, 三条自动载荷
     + 手动选集路径全线新增)。正则命中仍以文本为准 = 既有正常剧集零变化; 数据链根治, 非再添第五种正则。 */
  if (!ep && typeof episodeNumber === "number" && isFinite(episodeNumber) && episodeNumber >= 1) {
    ep = "第" + Math.round(episodeNumber) + "集";
  }
  if (ep) {
    return a + " · " + ep;
  } else {
    return a;
  }
}
/* [mega9req-20260621] R9: dmMatchInfo 鼠标悬停显示完整匹配信息 — 监听其文本变化, 把完整 textContent 镜像到 title 属性(原生 tooltip), 任何来源(自动加载/手动选集/刷新/切集跟随)更新文本都自动生效, 无需改各调用点; 文本即被 CSS ellipsis 视觉截断时 title 仍是完整内容 */
(function () {
  var _mi = document.getElementById("dmMatchInfo");
  if (!_mi) {
    return;
  }
  function _sync() {
    var t = (_mi.textContent || "").trim();
    if (t) {
      _mi.setAttribute("title", t);
    } else {
      _mi.removeAttribute("title");
    }
  }
  try {
    new MutationObserver(_sync).observe(_mi, {
      childList: true,
      characterData: true,
      subtree: true
    });
  } catch (e) {}
  _sync();
})();

/* [mega9req-20260621] R4/R8: 弹幕跨视频"串台"(UI显B渲A)根治 —— 当前播放身份键 + 用户手动选集"钉死"键。
   原理: 切到新视频/新集 → 先清渲染器(danmaku-unload)+清匹配信息+撤销钉死, 杜绝上一视频弹幕常驻;
        手动搜索选集应用成功 → 钉死当前视频, 之后自动加载分支(记忆开启/切集跟随)对同一播放身份一律让位, 不再用陈旧标题覆盖用户的手动选择。 */
var _dmCurVideoKey = "";
var _dmPinnedKey = "";
var _dmAppliedKey = ""; /* [uiglass-dmfix-20260625] 最近一次"真正成功加载弹幕"的播放身份键; 自动失败分支据此判定: 仅当当前视频从未成功加载过(新视频/新集)才熄灯, 同身份瞬时抖动不误关 */
function _kopDmVideoKey(pi) {
  if (!pi) {
    return "";
  }
  var t = pi.seriesTitle || pi.title || "";
  var ci = parseInt(pi.currentIndex, 10) || 0;
  /* [mpvfix4-Y1 20260709] 键补季维度: 原 seriesTitle|currentIndex 在"跨季切到同下标集"(S01E01→S02E01,
     季切换重建有意保号)时键不变 → 弹幕不复位/跳过设置不重载/进度不清/季缓存不刷 四个共享门消费者全盲。
     seasonNumber=在播集所属季(季浏览回灌只改 currentSeasonNumber 不动它, 56929 Object.assign 保留 →
     浏览不产生假换媒体); 无季信息源(电影/云盘)恒空串 → 键形状对其稳定, 行为与旧版逐字一致。 */
  var sn = typeof pi.seasonNumber === "number" && isFinite(pi.seasonNumber) ? pi.seasonNumber : "";
  return String(t) + "|" + sn + "|" + ci;
}
function _kopDmPinCurrent() {
  if (_dmCurVideoKey) {
    _dmPinnedKey = _dmCurVideoKey;
  }
}
function _kopDmIsPinned() {
  return !!_dmPinnedKey && _dmPinnedKey === _dmCurVideoKey;
}
function _kopDmResetState(hostDriven) {
  _dmPinnedKey = "";
  var mi = document.getElementById("dmMatchInfo");
  if (mi) {
    mi.textContent = "";
  }
  _kopDmSetCount(null); /* [dmcount 20260813] 换视频清空数量, 与上行清空匹配信息同点同刻 */
  /* [ui21-20261003 用户拍板 ⑦] 宿主驱动会话(自研侧车): 弹幕由 Rust 统一触发 / 卸载, 侧车换片自清层; 隐藏的本覆盖层
     不得再卸载 —— 卸载会推进卸载纪元, 作废 Rust 为新一集在途的加载。 */
  if (!hostDriven) {
    try {
      ipcRenderer.invoke("danmaku-unload").catch(function () {});
    } catch (e) {}
  }
  /* [uiglass-dmfix-20260625] 防"设置/搜索面板残留上一视频匹配结果": 仅当搜索面板未在前台时, 换视频即清掉弹幕搜索结果缓存(_ovlLastItems)+复位结果条为空态; 面板在前台则一律不动(不打断用户当前浏览, 避免返回键失效)。注: openOvlSearch 每次打开本也复位结果条, 此处为换片即时清理的双保险 */
  try {
    if (currentPopup !== "pSearch") {
      _ovlLastItems = null;
      var _ss = document.getElementById("ovlSearchStrip");
      if (_ss) {
        _ss.innerHTML = "<div class=\"ovl-search-empty\">输入名称开始搜索</div>";
      }
      var _st = document.getElementById("ovlSearchStatus");
      if (_st) {
        _st.className = "ovl-search-status";
        _st.textContent = "";
      }
    }
  } catch (e) {}
}

/* [7req-B5 20260711] 弹幕刷新带 stale 单次重试: Rust 侧投递因"播放身份变更/世代竞态"被丢弃时如实返回
   {success:false, stale:true}(不再假成功亮灯)。stale 属瞬态(换片/起播瞬间的在途请求撞上会话代推进),
   900ms 后重试一次即拿到稳定世代; 重试仍失败则按各调用方既有失败分支处理。
   全部弹幕加载入口(手动开关/刷新键/记忆自动开启/切集跟随; 注: episode-changed 旧监听已被批次7切除,
   现役即此四处)统一走本助手。
   [dmswitch-20260713 用户拍板·按播放身份单飞] 同一 _dmCurVideoKey 的在途刷新只发一次请求, 并发调用共享
   同一 promise —— 根治"stale 重试自增会话代 ↔ 当前集在途刷新互相作废"的连锁竞态(旧: 旧集R1 stale→900ms
   重试R3自增gen→作废当前集在途R2→R2 stale 落入自动分支熄灯路径→连带扑灭本可成功的R3 = 切集弹幕"时好时坏"
   的竞态来源)。键变化(切集)后新调用自然另起请求; 旧 promise 的各消费方均有键守卫兜底(见各调用点)。 */
var _dmRefreshInflight = null;
var _dmRefreshInflightKey = "";
function _kopDmRefreshWithRetry() {
  if (_dmRefreshInflight && _dmRefreshInflightKey === _dmCurVideoKey) {
    return _dmRefreshInflight;
  }
  _dmRefreshInflightKey = _dmCurVideoKey;
  var _base = ipcRenderer.invoke("danmaku-refresh-with-fallback").then(function (result) {
    if (result && result.stale) {
      return new Promise(function (resolve) {
        setTimeout(function () {
          ipcRenderer.invoke("danmaku-refresh-with-fallback").then(resolve).catch(function () {
            resolve({
              success: false,
              error: "弹幕重试失败"
            });
          });
        }, 900);
      });
    }
    return result;
  });
  var _wrapped = _base.then(function (r) {
    if (_dmRefreshInflight === _wrapped) {
      _dmRefreshInflight = null;
    }
    return r;
  }, function (e) {
    if (_dmRefreshInflight === _wrapped) {
      _dmRefreshInflight = null;
    }
    throw e;
  });
  _dmRefreshInflight = _wrapped;
  return _wrapped;
}
$("dmRefresh").onclick = () => {
  const btn = $("dmRefresh");
  if (btn.classList.contains("loading")) {
    return;
  }
  btn.classList.add("loading");
  const _keyAtFire = _dmCurVideoKey; /* [dmswitch-20260713] 键守卫: 点击后若切集, 旧集结果不写当前集状态/UI(对抗复核补全项) */
  _kopDmRefreshWithRetry().then(result => {
    setTimeout(() => btn.classList.remove("loading"), 1500);
    if (_dmCurVideoKey !== _keyAtFire) {
      return;
    }
    if (result && result.success) {
      S.dmOn = true;
      _dmAppliedKey = _dmCurVideoKey;
      syncDm();
      sendDmConfig();
      /* ★★★ 批次B：更新弹幕匹配标题 ★★★ */
      const mi = $("dmMatchInfo");
      if (mi) {
        mi.textContent = formatDmMatchInfo(result.animeTitle, result.episodeTitle, result.episodeNumber);
      }
      _kopDmSetCount(result.count); /* [dmcount 20260813] 刷新键: 与匹配信息同点落笔 */
    } else if (result && result.stale) {
      /* [dmbudget-20260903] stale = 播放身份瞬态, 与开关分支同语义: 静默 */
    } else {
      showOverlayToast(result && result.error ? String(result.error) : "弹幕刷新失败"); /* [dmbudget-20260903] 原为静默失败(仅 .catch 有提示) → 回传真实源错误 */
    }
  }).catch(() => {
    setTimeout(() => btn.classList.remove("loading"), 500);
    showOverlayToast("弹幕刷新失败");
  });
};
$("dmToggle").onclick = () => {
  const next = !S.dmOn;
  /* [批次3·P1-03 20260712] 开关世代: 每次点击自增并快照。开启分支的 fetch 可长达数十秒, 期间用户
     再点"关" → OFF 分支已 danmaku-unload(Rust 推进卸载纪元, 弹幕窗不会复活)。但原 ON 分支 .then
     仍会把 S.dmOn 翻回 true(UI 开关自行弹回 ON) —— 此守卫: 异步返回时若世代已变(期间又点过),
     整个尾部作废, 开关状态尊重用户最新意图。与 Rust 卸载纪元双保险(一个防窗复活, 一个防开关翻回)。 */
  window._kopDmToggleGen = (window._kopDmToggleGen || 0) + 1;
  const _dmToggleGenAtClick = window._kopDmToggleGen;
  if (next) {
    const loader = $("dmLoader");
    if (loader) {
      loader.classList.add("active");
    }
    _kopDmRefreshWithRetry().then(result => {
      if (loader) {
        loader.classList.remove("active");
      }
      if ((window._kopDmToggleGen || 0) !== _dmToggleGenAtClick) {
        /* 期间用户已再次操作开关 → 本次结果作废, 不翻转 UI、不投配置(弹幕窗复活已由 Rust 卸载纪元拦下) */
        return;
      }
      if (result && result.success) {
        S.dmOn = true;
        _dmAppliedKey = _dmCurVideoKey;
        syncDm();
        sendDmConfig();
        /* ★★★ 批次B：更新弹幕匹配标题 ★★★ */
        const mi = $("dmMatchInfo");
        if (mi) {
          mi.textContent = formatDmMatchInfo(result.animeTitle, result.episodeTitle, result.episodeNumber);
        }
        _kopDmSetCount(result.count); /* [dmcount 20260813] 手动开关 ON: 与匹配信息同点落笔(已过世代守卫) */
        /* ★★★ S5: 弹幕自动开启持久化 ★★★ [ui21-20261003 用户拍板 ⑦] 落 KOP user-config danmakuAutoLoad(两引擎同一真源) */
        ipcRenderer.invoke("danmaku-set-auto-load", true).catch(function () {});
      } else if (result && result.stale) {
        /* 播放身份已变(换片/换集)导致的作废 → 静默, 不弹失败提示(避免正常换片时误报) */
      } else {
        S.dmOn = false;
        syncDm();
        showOverlayToast(result && result.error ? String(result.error) : "弹幕加载失败"); /* [dmbudget-20260903] Rust 现回传真实源错误(超时/HTTP/无匹配), 不再一律"加载失败" */
      }
    }).catch(() => {
      if (loader) {
        loader.classList.remove("active");
      }
      if ((window._kopDmToggleGen || 0) !== _dmToggleGenAtClick) {
        return;
      }
      S.dmOn = false;
      syncDm();
      showOverlayToast("弹幕加载失败");
    });
  } else {
    S.dmOn = false;
    syncDm();
    ipcRenderer.invoke("danmaku-unload").catch(() => {});
    sendDmConfig();
    /* ★★★ S5: 弹幕自动开启持久化 ★★★ [ui21-20261003 用户拍板 ⑦] 落 KOP user-config danmakuAutoLoad */
    ipcRenderer.invoke("danmaku-set-auto-load", false).catch(function () {});
  }
};
$("sSize").addEventListener("input", () => {
  S.dmSize = +$("sSize").value;
  $("vSize").textContent = S.dmSize;
  sendDmConfig();
  try {
    localStorage.setItem("cinema_danmaku_size", String(S.dmSize));
  } catch (e) {}
});
$("sOpa").addEventListener("input", () => {
  S.dmOpa = +$("sOpa").value;
  $("vOpa").textContent = S.dmOpa + "%";
  sendDmConfig();
  try {
    localStorage.setItem("cinema_danmaku_opa", String(S.dmOpa));
  } catch (e) {}
});
$("sGap").addEventListener("input", () => {
  S.dmGap = +$("sGap").value;
  $("vGap").textContent = S.dmGap + "%";
  sendDmConfig();
  try {
    localStorage.setItem("cinema_danmaku_gap", String(S.dmGap));
  } catch (e) {}
}); /* [dmgap-20260713] */
$("sSpeed").addEventListener("input", () => {
  S.dmSpeed = +$("sSpeed").value;
  $("vSpeed").textContent = S.dmSpeed + "s";
  sendDmConfig();
  try {
    localStorage.setItem("cinema_danmaku_speed", String(S.dmSpeed));
  } catch (e) {}
});
$("sArea").addEventListener("input", () => {
  S.dmArea = +$("sArea").value;
  $("vArea").textContent = S.dmArea + "%";
  sendDmConfig();
  try {
    localStorage.setItem("cinema_danmaku_area", String(S.dmArea));
  } catch (e) {}
});
$("sDelay").addEventListener("input", () => {
  S.dmDelay = +$("sDelay").value;
  $("vDelay").textContent = S.dmDelay + "s";
  sendDmConfig();
});
$("dmFontBtn").addEventListener("click", function () {
  ipcRenderer.invoke("mpv-select-subtitle-font").then(function (result) {
    if (result && result.success && result.fontName) {
      S.dmFontFamily = result.fontName;
      $("dmFontName").textContent = result.fontName;
      localStorage.setItem("cinema_danmaku_font", result.fontName);
      sendDmConfig();
    }
  }).catch(function () {});
});
$("dmFontReset").addEventListener("click", function () {
  S.dmFontFamily = "";
  $("dmFontName").textContent = "默认";
  localStorage.removeItem("cinema_danmaku_font");
  sendDmConfig();
});
/* [mpvfix5-8 20260709] 显示范围切换: scroll↔all 二态循环; 持久化+经既有 extra 透传通道下发
   (cloud.rs DanmakuConfig #[serde(flatten)] extra 原样带出 style, Rust 零改; 渲染器 isModeAllowedByStyle 消费)。 */
$("dmStyleBtn").addEventListener("click", function () {
  S.dmStyle = S.dmStyle === "all" ? "scroll" : "all";
  $("dmStyleName").textContent = S.dmStyle === "all" ? "全部弹幕" : "滚动弹幕";
  try {
    localStorage.setItem("cinema_danmaku_style", S.dmStyle);
  } catch (e) {}
  sendDmConfig();
});

/* ★★★ 弹幕面板层级导航（显示设置子面板切换） ★★★ */
function dmShowMain() {
  var c = $("dmPanelContainer");
  if (c) {
    c.classList.remove("show-dm-settings");
  }
}
function dmShowSettings() {
  var c = $("dmPanelContainer");
  if (c) {
    c.classList.add("show-dm-settings");
  }
  _kopRefreshHotkeyHints(); /* [dmhotkeys-20260908] 进入显示设置即按当前 mpvHotkeysV1 回填「同步偏移」行快捷键提示 */
}
$("dmMenuSettings").addEventListener("click", dmShowSettings);
$("dmBackMain").addEventListener("click", dmShowMain);

/* ================================================================
   ★★★ 弹幕搜索视图逻辑（pDm内嵌视图切换） ★★★
   ================================================================ */
let _dmSearchOpen = false;

/* [闲置标注 matchfix-20260715 #4] openDmSearch 及其内嵌视图(dmSearchInput/executeDmSearch/renderDmSearchResults)
   当前零调用方 —— 入口 dmSearchBtn 已改接统一搜索海报墙 openOvlSearch('dm')(见 [B3-20260616])。
   保留防回归(元素仍在 DOM, 事件仍接线), 勿再为本视图新增入口; 弹幕手动搜索一律走 openOvlSearch。 */
function openDmSearch() {
  const pDm = $("pDm");
  if (!pDm) {
    return;
  }
  pDm.classList.add("dm-searching");
  _dmSearchOpen = true;
  const input = $("dmSearchInput");
  if (input) {
    input.value = "";
  }
  $("dmSearchResults").innerHTML = "<div class=\"dm-search-empty\">输入番剧名开始搜索</div>";
  _overlayAcquireKeyboard(input, false);
}
function closeDmSearch() {
  const pDm = $("pDm");
  if (!pDm) {
    return;
  }
  pDm.classList.remove("dm-searching");
  _dmSearchOpen = false;
  const input = $("dmSearchInput");
  if (input) {
    input.blur();
  }
  _overlayReleaseKeyboard("close-dm-search", false);
  /* ★★★ 修复：从搜索视图返回设置面板时，如果弹幕设置面板仍然打开，
     重新发送 hover(true) 恢复鼠标可点击状态，防止穿透导致 MPV 暂停 ★★★ */
  if (pDm.classList.contains("open")) {
    _requestOverlayHover(true, "dm-search-close", true);
  }
}
function executeDmSearch() {
  const keyword = ($("dmSearchInput") || {}).value;
  if (!keyword || !keyword.trim()) {
    return;
  }
  $("dmSearchResults").innerHTML = "<div class=\"dm-search-spinner\"></div>";
  /* [providerreg-20260613] 改用 danmaku-search-all: 并行多源, 返回 [{providerId,providerName,animes[]}] */
  ipcRenderer.invoke("danmaku-search-all", keyword.trim()).then(groups => {
    if (!Array.isArray(groups)) {
      groups = [];
    }
    const nonEmpty = groups.filter(g => g && g.animes && g.animes.length > 0);
    if (nonEmpty.length === 0) {
      /* [dmerr-20260702] 与 _ovlSearchDanmaku 同款补齐: 全部源失败≠无结果, 透出首个源错误免误导(本视图现无活入口, 防复接) */
      var _dmAnyOk = groups.some(function (g) {
        return g && g.success !== false;
      });
      var _dmErr = "";
      groups.forEach(function (g) {
        if (g && g.success === false && g.error && !_dmErr) {
          _dmErr = String(g.error);
        }
      });
      $("dmSearchResults").innerHTML = "<div class=\"dm-search-empty\">" + (!_dmAnyOk && _dmErr ? _escHtml("弹幕源错误: " + _dmErr) : "未找到匹配结果") + "</div>";
      return;
    }
    renderDmSearchResults(nonEmpty);
  }).catch(() => {
    $("dmSearchResults").innerHTML = "<div class=\"dm-search-empty\">搜索出错</div>";
  });
}

/* [B3-20260616] 弹幕搜索 → 统一搜索海报墙 */
$("dmSearchBtn").onclick = () => {
  openOvlSearch("dm");
};
$("dmSearchBack").onclick = () => {
  closeDmSearch();
};
$("dmSearchConfirm").onclick = () => {
  executeDmSearch();
};

/* 阻止搜索输入框按键穿透到MPV + Enter触发搜索 */
$("dmSearchInput").addEventListener("keydown", e => {
  e.stopPropagation();
  if (e.key === "Enter") {
    e.preventDefault();
    executeDmSearch();
  }
});

/* [providerreg-20260613] 三级结构: 供应商(源目录) → 番剧 → 集。入参 groups=[{providerId,providerName,animes[]}]。
   末级点集 danmaku-load-by-episode-id 逻辑字面保留, 仅外包一层可折叠的供应商分组 (默认源展开, 其余折叠)。 */
function renderDmSearchResults(groups) {
  const container = $("dmSearchResults");
  container.innerHTML = "";
  groups.forEach((group, gIdx) => {
    const grp = document.createElement("div");
    grp.className = "dm-provider-group";
    const header = document.createElement("div");
    header.className = "dm-provider-header";
    const nameEl = document.createElement("span");
    nameEl.className = "dm-provider-name";
    nameEl.textContent = group.providerName || group.providerId || "未知源";
    const countEl = document.createElement("span");
    countEl.className = "dm-provider-count";
    countEl.textContent = (group.animes ? group.animes.length : 0) + " 个结果";
    const chev = document.createElement("span");
    chev.className = "dm-provider-chevron";
    chev.innerHTML = "<svg viewBox=\"0 0 24 24\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"/></svg>";
    header.appendChild(nameEl);
    header.appendChild(countEl);
    header.appendChild(chev);
    const body = document.createElement("div");
    body.className = "dm-provider-body";
    let collapsed = gIdx !== 0; /* 默认源(首组)展开, 其余折叠 */
    if (collapsed) {
      body.style.display = "none";
      header.classList.add("dm-provider-collapsed");
    }
    header.onclick = () => {
      collapsed = !collapsed;
      body.style.display = collapsed ? "none" : "block";
      header.classList.toggle("dm-provider-collapsed", collapsed);
    };
    (group.animes || []).forEach(anime => {
      const item = document.createElement("div");
      item.className = "dm-search-item";
      const titleDiv = document.createElement("div");
      titleDiv.className = "dm-search-item-title";
      titleDiv.textContent = anime.animeTitle || "未知";
      item.appendChild(titleDiv);
      const typeDiv = document.createElement("div");
      typeDiv.className = "dm-search-item-type";
      typeDiv.textContent = anime.episodes ? anime.episodes.length + "集" : "";
      item.appendChild(typeDiv);
      /* 点击展开/收起集列表 */
      let epListEl = null;
      let expanded = false;
      item.onclick = () => {
        if (expanded) {
          if (epListEl) {
            epListEl.remove();
            epListEl = null;
          }
          expanded = false;
          return;
        }
        /* 收起同供应商组内其他已展开的 */
        body.querySelectorAll(".dm-search-episodes").forEach(el => el.remove());
        body.querySelectorAll(".dm-search-item").forEach(el => el._dmExpanded = false);
        expanded = true;
        item._dmExpanded = true;
        if (!anime.episodes || anime.episodes.length === 0) {
          showOverlayToast("此番剧无集数数据");
          return;
        }
        epListEl = document.createElement("div");
        epListEl.className = "dm-search-episodes";
        anime.episodes.forEach(ep => {
          const epBtn = document.createElement("div");
          epBtn.className = "dm-search-ep";
          epBtn.textContent = ep.episodeTitle || "集";
          epBtn.onclick = ev => {
            ev.stopPropagation();
            if (epBtn.classList.contains("loading")) {
              return;
            }
            epBtn.classList.add("loading");
            /* [providerreg-20260613] 传 group.providerId → 严格按点选的那个源加载弹幕 (缺省回落默认源) */
            ipcRenderer.invoke("danmaku-load-by-episode-id", ep.episodeId, ep.episodeTitle || "", group.providerId || "").then(res => {
              epBtn.classList.remove("loading");
              if (res && res.success) {
                S.dmOn = true;
                syncDm();
                sendDmConfig();
                _kopDmPinCurrent(); /* [mega9req-20260621] R4: 手动选集应用 → 钉死本视频, 阻止自动加载覆盖 */
                /* 更新匹配标题 */
                const mi = $("dmMatchInfo");
                if (mi) {
                  mi.textContent = formatDmMatchInfo(anime.animeTitle, ep.episodeTitle);
                }
                _kopDmSetCount(res.count); /* [dmcount 20260813] 旧内嵌搜索视图(当前零调用方, 仍保持与匹配信息同点, 防回归时不留死角) */
                /* 标记选中 (跨组唯一) */
                container.querySelectorAll(".dm-search-ep-active").forEach(el => el.classList.remove("dm-search-ep-active"));
                epBtn.classList.add("dm-search-ep-active");
                showOverlayToast("弹幕已加载 · " + (res.count || 0) + "条");
              } else {
                showOverlayToast(res && res.error ? res.error : "加载失败");
              }
            }).catch(() => {
              epBtn.classList.remove("loading");
              showOverlayToast("加载出错");
            });
          };
          epListEl.appendChild(epBtn);
        });
        item.after(epListEl);
      };
      body.appendChild(item);
    });
    grp.appendChild(header);
    grp.appendChild(body);
    container.appendChild(grp);
  });
}

/* ================================================================
   [B3-20260616] 统一搜索海报墙 — 字幕/弹幕搜索共用。外观/位置/开合 1:1 对齐剧集选项面板(.popup-ep):
   底部全宽横向条 + 同款 bounce 动画。流程: 输入名称 → 搜索 → 横向 TMDB 海报条;
   卡片右上角来源角标; 剧集卡右向箭头 → 向右弹出展开选集供选择; 电影卡直接点选加载。
   ================================================================ */
let _ovlSearchMode = "sub"; /* 'sub' | 'dm' */
let _ovlSearchSeq = 0; /* 作废在途旧搜索 / 旧海报懒加载 */
let _ovlEpFlyout = null; /* 旧向右浮层(单例, 挂 body) — 保留函数, 主路径已改内联选集视图 */
let _ovlLastItems = null; /* [D-episodefix-20260619] 缓存上次搜索结果, 供选集视图"返回"键还原初始结果列表 */
let _ovlAutoEpNo = 0; /* [batch9-20260620] 当前在播集号(>0=在播某集); 供 #6 自动展开+高亮当前集, 一次性消费 */
let _ovlAutoTitle = ""; /* [batch9-20260620] 自动带入的剧名; 仅当搜索词==此值才自动展开当前集(用户改搜别的则取消) */
let _ovlAutoSeasonNo = 0; /* [7req-R4 20260711] 在播季号(playlistInfo.seasonNumber); 字幕搜索随 payload 下发 season, 剧集精准匹配用 */
let _ovlAutoYear = 0; /* [pwid-20260715 #3] 在播内容年份(playlistInfo.parsedYear, 推送漏斗 pwParse 注入); 仅"搜的是在播内容"时随字幕 payload 下发(OS year 参数, 同名去歧义) */
let _ovlAutoTmdbId = ""; /* [pwid-20260715 #3] 在播内容 tmdbId(playlistInfo.tmdbId); 同上仅在播内容时下发 → OS tmdb_id ID级精确检索(主窗 sheet 同款先例) */

/* [7req-R4 20260711] 从搜索词尾部解析显式集数标记 → {base:去掉集数后的干净词, ep:集号(0=无), season:季号(0=无)}。
   仅识别三种显式写法: "第N集/话"、"SxxEyy"、"Eyy"(均须在词尾); 刻意不解析裸数字, 防"三体2/机动战士高达00"等
   片名尾数字被误当集号。供 ovlDoSearch 统一消费: 自动预填与用户手动输入"剧名 第N集"都能精准按集定位。 */
function _ovlParseEpQuery(kw) {
  var s = String(kw || "").trim();
  var m;
  m = s.match(/^(.*?)[\s·]*第\s*(\d{1,4})\s*[集话話]$/);
  if (m && m[1].trim()) {
    return {
      base: m[1].trim(),
      ep: parseInt(m[2], 10) || 0,
      season: 0
    };
  }
  m = s.match(/^(.*?)[\s·]*S(\d{1,2})\s*E(\d{1,4})$/i);
  if (m && m[1].trim()) {
    return {
      base: m[1].trim(),
      ep: parseInt(m[3], 10) || 0,
      season: parseInt(m[2], 10) || 0
    };
  }
  m = s.match(/^(.*?)[\s·]+E(\d{1,4})$/i);
  if (m && m[1].trim()) {
    return {
      base: m[1].trim(),
      ep: parseInt(m[2], 10) || 0,
      season: 0
    };
  }
  return {
    base: s,
    ep: 0,
    season: 0
  };
}
let _ovlLastMode = "sub"; /* 缓存上次结果的模式(sub/dm) */
let _ovlInEpView = false; /* 当前是否处于"选集视图"(剧集卡最左 + 单集向右逐集) */

function _ovlRemoveEpFlyout() {
  if (_ovlEpFlyout) {
    var c = _ovlEpFlyout._card;
    if (c) {
      c.classList.remove("ovl-pcard-expanded");
    }
    try {
      _ovlEpFlyout.remove();
    } catch (e) {}
    _ovlEpFlyout = null;
  }
}

/* [apichips-20260619] 渲染"已配置的弹幕/字幕 API 选项"芯片到搜索框下方居中条; 即使无搜索结果也显示, 让用户直观确认接口配置已生效。
   数据源 = provider_registry(设置→弹幕/字幕API 配置, Rust 全局注册表); default 接口高亮白底, 未启用接口半透明灰点。纯展示, 不参与搜索流程。 */
function _ovlRenderApiChips(mode) {
  var box = $("ovlApiChips");
  if (!box) {
    return;
  }
  box.innerHTML = "";
  var ch = mode === "dm" ? "danmaku-list-providers" : "subtitle-list-providers";
  ipcRenderer.invoke(ch).then(function (r) {
    if (_ovlSearchMode !== mode) {
      return;
    } /* 期间已切换面板 → 丢弃本次结果 */
    var list = r && Array.isArray(r.providers) ? r.providers : [];
    var def = r && r.defaultId ? String(r.defaultId) : "";
    box.innerHTML = "";
    if (!list.length) {
      return;
    }
    var head = document.createElement("span");
    head.className = "ovl-api-label";
    head.textContent = (mode === "dm" ? "弹幕接口" : "字幕接口") + " :";
    box.appendChild(head);
    list.forEach(function (p) {
      if (!p) {
        return;
      }
      var chip = document.createElement("span");
      var isDef = def && String(p.id) === def;
      chip.className = "ovl-api-chip" + (isDef ? " is-default" : "") + (p.enabled ? "" : " is-disabled");
      chip.textContent = String(p.name || p.id || "接口");
      box.appendChild(chip);
    });
  }).catch(function () {
    box.innerHTML = "";
  });
}

/* ════════════════════════════════════════════════════════════════════════════════════════════
   [ovlrail-core 20260813] 搜索【结果列表】底部居中横向滑轨 — 控制器
   行为逐字移植自 js/polaris-horizontal-scroll.js v2(= 放映厅·媒体库服务器视图·继续观看同一组件):
     常量(48/1.15/0.65/300/280/760)、拇指宽与位移映射(scrollForThumbDelta)、轴向锁滚轮判定、
     pointer capture 拖动 + window 级 move/up/cancel/blur、轨道点击跳转、
     ResizeObserver + MutationObserver 重算 —— 全部同款同值。
   为适配本覆盖层做的三处本地化(只改接线, 不改设计):
     ① 本窗只有 #ovlSearchStrip 一个滚动体 → 不做通用 enhance/destroy 生命周期, 单例常驻;
     ② 事件一律 addEventListener —— 条带的 .onscroll / .onwheel 属性归既有搜索逻辑所有
        (_ovlRenderResults 置 onwheel=null 并接管 onscroll; _ovlShowEpisodeView 另设两者),
        用属性赋值会互相覆盖, 故绝不碰属性通道;
     ③ 用户拍板 B 闸门 _railActive(): 条带内出现 .ovl-epv-card(选集视图) 时控制器整体让位 ——
        不显滑轨(CSS :has 闸门同步收回 32px 让位)、不接管滚轮 → 选集视图既有原生细滚动条与它
        自己的 onwheel 逐字不变, 也绝不会两个 handler 双重滚动。
   未移植 .polaris-hscroll-controller / -dragging / -overflow 三个类: 它们在 main.css 里的用途是
     拖动期临时关 scroll-behavior:smooth 等; 本条带无 scroll-behavior 声明(全文件仅 2793 行有一处
     overscroll-behavior, 与此无关), 搬过来即死类, 故不搬。
   纵向滚轮刻意不劫持(与参考实现同一纪律: "Vertical-dominant wheel input deliberately falls through")
     —— 竖滚轮驱动横向滚动交回 Chromium 原生路径, 其之所以此前失效, 根因是 scroll-snap-type,
     已在 .ovl-search-strip 处根除, 见该处档案。
   ════════════════════════════════════════════════════════════════════════════════════════════ */
(function () {
  var scroller = document.getElementById("ovlSearchStrip");
  if (!scroller) {
    return;
  }
  var host = scroller.parentElement; /* #pSearch > .popup-card (flex column) */
  if (!host) {
    return;
  }
  var MIN_THUMB_PX = 48;
  var AXIS_RATIO = 1.15;
  var AMBIGUOUS_RATIO = 0.65;
  var AXIS_LOCK_MS = 300;
  var LEAVE_HIDE_MS = 280;
  var SCROLL_HIDE_MS = 760;
  var rail = document.createElement("div");
  rail.className = "polaris-hrail polaris-hrail--flow";
  rail.setAttribute("aria-hidden", "true");
  rail.innerHTML = "<div class=\"polaris-hrail-track\"><div class=\"polaris-hrail-thumb\"></div></div>";
  host.appendChild(rail); /* 末位 flex 项 → 条带正下方、真实占位; 卡片内无其它动态兄弟(选集浮层 .ovl-ep-flyout 挂 document.body) */
  var track = rail.querySelector(".polaris-hrail-track");
  var thumb = rail.querySelector(".polaris-hrail-thumb");
  var hideTimer = 0;
  var frame = 0;
  var pointerInside = false;
  var railPointerInside = false;
  var dragging = false;
  var dragPointerId = null;
  var dragStartX = 0;
  var dragStartScroll = 0;
  var dragTravel = 0;
  var dragMaxScroll = 0;
  var horizontalLockUntil = 0;
  function nowMs() {
    if (window.performance && typeof window.performance.now === "function") {
      return window.performance.now();
    } else {
      return Date.now();
    }
  }
  function clampNum(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  /* 拇指位移 → 滚动位置: 纯函数, 每次 pointermove 得到唯一确定解(与参考实现逐字同式) */
  function scrollForThumbDelta(startScroll, deltaX, travel, max) {
    max = Math.max(0, Number(max) || 0);
    if (!(travel > 0) || max <= 0) {
      return clampNum(Number(startScroll) || 0, 0, max);
    }
    return clampNum((Number(startScroll) || 0) + deltaX / travel * max, 0, max);
  }
  function _railActive() {
    return !scroller.querySelector(".ovl-epv-card");
  }
  function maxScroll() {
    return Math.max(0, scroller.scrollWidth - scroller.clientWidth);
  }
  function cancelHide() {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = 0;
    }
  }
  function refreshNow() {
    frame = 0;
    if (!_railActive()) {
      rail.classList.remove("has-overflow", "is-visible");
      return;
    }
    var max = maxScroll();
    rail.classList.toggle("has-overflow", max > 1);
    if (max <= 1 || !scroller.clientWidth) {
      rail.classList.remove("is-visible");
      thumb.style.width = "";
      thumb.style.transform = "";
      return;
    }
    var trackWidth = track.clientWidth;
    if (trackWidth <= 0) {
      return;
    }
    var ratio = Math.min(1, scroller.clientWidth / Math.max(scroller.clientWidth, scroller.scrollWidth));
    var thumbWidth = Math.max(MIN_THUMB_PX, Math.round(trackWidth * ratio));
    thumbWidth = Math.min(trackWidth, thumbWidth);
    var travel = Math.max(0, trackWidth - thumbWidth);
    var progress = clampNum(scroller.scrollLeft / max, 0, 1);
    thumb.style.width = thumbWidth + "px";
    thumb.style.transform = "translate3d(" + (travel * progress).toFixed(3) + "px,0,0)";
  }
  function refresh() {
    if (!frame) {
      frame = requestAnimationFrame(refreshNow);
    }
  }
  function refreshImmediately() {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    refreshNow();
  }
  /* 拖动期不等 scroll 事件回调: 拇指与卡片必须同帧锁死, 杜绝"松手才到位" */
  function setScrollLeftImmediate(value) {
    scroller.scrollLeft = clampNum(value, 0, maxScroll());
    refreshImmediately();
  }
  function show() {
    if (!_railActive()) {
      return;
    }
    cancelHide();
    refreshImmediately();
    if (maxScroll() > 1) {
      rail.classList.add("is-visible");
    }
  }
  function hideSoon(delay) {
    if (dragging || pointerInside || railPointerInside) {
      return;
    }
    cancelHide();
    hideTimer = window.setTimeout(function () {
      hideTimer = 0;
      if (!dragging && !pointerInside && !railPointerInside) {
        rail.classList.remove("is-visible");
      }
    }, typeof delay === "number" ? delay : LEAVE_HIDE_MS);
  }
  function canMove(delta) {
    var max = maxScroll();
    if (max <= 1 || !delta) {
      return false;
    }
    if (delta < 0 && scroller.scrollLeft <= 1) {
      return false;
    }
    if (delta > 0 && scroller.scrollLeft >= max - 1) {
      return false;
    }
    return true;
  }
  /* 只认横向主导(触控板 deltaX / Shift+滚轮)并带 300ms 轴向锁; 纵向主导恒返回 0 → 交回原生路径 */
  function horizontalDelta(event) {
    var dx = Number(event.deltaX || 0);
    var dy = Number(event.deltaY || 0);
    var absX = Math.abs(dx);
    var absY = Math.abs(dy);
    var stamp = nowMs();
    if (event.shiftKey && absY > 0) {
      horizontalLockUntil = stamp + AXIS_LOCK_MS;
      return dy;
    }
    if (absX > Math.max(1, absY * AXIS_RATIO)) {
      horizontalLockUntil = stamp + AXIS_LOCK_MS;
      return dx;
    }
    if (stamp < horizontalLockUntil && absX > 0 && absX >= absY * AMBIGUOUS_RATIO) {
      return dx;
    }
    return 0;
  }
  function onWheel(event) {
    if (!_railActive()) {
      return;
    } /* 拍板 B: 选集视图交回它自己的 onwheel, 不双重滚动 */
    if (!event || event.defaultPrevented) {
      return;
    }
    var delta = horizontalDelta(event);
    if (!delta || !canMove(delta)) {
      return;
    }
    event.preventDefault();
    setScrollLeftImmediate(scroller.scrollLeft + delta);
    show();
    hideSoon(SCROLL_HIDE_MS);
  }
  function addWindowDragListeners() {
    window.addEventListener("pointermove", onThumbPointerMove, {
      capture: true,
      passive: false
    });
    window.addEventListener("pointerup", endThumbDrag, true);
    window.addEventListener("pointercancel", endThumbDrag, true);
    window.addEventListener("blur", endThumbDrag, true);
  }
  function removeWindowDragListeners() {
    window.removeEventListener("pointermove", onThumbPointerMove, true);
    window.removeEventListener("pointerup", endThumbDrag, true);
    window.removeEventListener("pointercancel", endThumbDrag, true);
    window.removeEventListener("blur", endThumbDrag, true);
  }
  function onThumbPointerDown(event) {
    if (!_railActive() || event.button !== 0 || event.isPrimary === false || maxScroll() <= 1) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    refreshImmediately();
    dragMaxScroll = maxScroll();
    dragTravel = track.clientWidth - thumb.getBoundingClientRect().width;
    if (dragTravel <= 0 || dragMaxScroll <= 1) {
      return;
    }
    dragging = true;
    dragPointerId = event.pointerId;
    dragStartX = event.clientX;
    dragStartScroll = scroller.scrollLeft;
    rail.classList.add("is-dragging", "is-visible");
    addWindowDragListeners();
    try {
      thumb.setPointerCapture(event.pointerId);
    } catch (_) {}
  }
  function onThumbPointerMove(event) {
    if (!dragging || event.pointerId !== dragPointerId) {
      return;
    }
    if (event.cancelable) {
      event.preventDefault();
    }
    var point = event;
    if (typeof event.getCoalescedEvents === "function") {
      var coalesced = event.getCoalescedEvents();
      if (coalesced && coalesced.length) {
        point = coalesced[coalesced.length - 1];
      }
    }
    setScrollLeftImmediate(scrollForThumbDelta(dragStartScroll, point.clientX - dragStartX, dragTravel, dragMaxScroll));
  }
  function endThumbDrag(event) {
    if (!dragging) {
      return;
    }
    if (event && typeof event.pointerId === "number" && event.pointerId !== dragPointerId) {
      return;
    }
    var pointerId = dragPointerId;
    dragging = false;
    dragPointerId = null;
    removeWindowDragListeners();
    rail.classList.remove("is-dragging");
    try {
      if (pointerId !== null) {
        thumb.releasePointerCapture(pointerId);
      }
    } catch (_) {}
    refreshImmediately();
    hideSoon(LEAVE_HIDE_MS);
  }
  function onLostPointerCapture(event) {
    if (dragging && event.pointerId === dragPointerId) {
      endThumbDrag(event);
    }
  }
  function onTrackPointerDown(event) {
    if (!_railActive() || event.target === thumb || event.button !== 0 || maxScroll() <= 1) {
      return;
    }
    var rect = track.getBoundingClientRect();
    var thumbWidth = thumb.getBoundingClientRect().width;
    var travel = Math.max(1, rect.width - thumbWidth);
    var offset = Math.max(0, Math.min(travel, event.clientX - rect.left - thumbWidth / 2));
    event.preventDefault();
    setScrollLeftImmediate(offset / travel * maxScroll());
    show();
  }
  scroller.addEventListener("wheel", onWheel, {
    passive: false
  });
  scroller.addEventListener("pointerenter", function () {
    pointerInside = true;
    show();
  }, {
    passive: true
  });
  scroller.addEventListener("pointerleave", function () {
    pointerInside = false;
    hideSoon(LEAVE_HIDE_MS);
  }, {
    passive: true
  });
  scroller.addEventListener("scroll", function () {
    refresh();
    if (_railActive() && maxScroll() > 1) {
      cancelHide();
      rail.classList.add("is-visible");
    }
    hideSoon(SCROLL_HIDE_MS);
  }, {
    passive: true
  });
  rail.addEventListener("pointerenter", function () {
    railPointerInside = true;
    show();
  }, {
    passive: true
  });
  rail.addEventListener("pointerleave", function () {
    railPointerInside = false;
    hideSoon(LEAVE_HIDE_MS);
  }, {
    passive: true
  });
  track.addEventListener("pointerdown", onTrackPointerDown);
  thumb.addEventListener("pointerdown", onThumbPointerDown);
  thumb.addEventListener("lostpointercapture", onLostPointerCapture);
  if (typeof ResizeObserver === "function") {
    var ro = new ResizeObserver(refresh);
    ro.observe(scroller);
    ro.observe(host);
  }
  if (typeof MutationObserver === "function") {
    /* 结果重渲/进出选集视图都靠整段替换 innerHTML → childList 即可覆盖全部内容变更时机 */
    new MutationObserver(refresh).observe(scroller, {
      childList: true,
      subtree: false
    });
  }
  requestAnimationFrame(refresh);
  /* 刻意不再对外导出 refresh: openOvlSearch / _ovlRenderResults / _ovlShowEpisodeView 三条路径
     都以整段替换 innerHTML 收尾 → 上面的 MutationObserver(childList) 已完整覆盖; 面板显隐走
     visibility/opacity 不改变几何, 无需额外补算。导出即死代码, 不留。 */
})();
function openOvlSearch(mode) {
  _ovlSearchMode = mode;
  _ovlRemoveEpFlyout();
  closeAll();
  var titleEl = $("ovlSearchTitle");
  var inp = $("ovlSearchInput");
  var statusEl = $("ovlSearchStatus");
  var strip = $("ovlSearchStrip");
  if (titleEl) {
    titleEl.textContent = mode === "dm" ? "搜索弹幕" : "搜索字幕";
  }
  _ovlRenderApiChips(mode);
  if (inp) {
    inp.value = "";
    inp.placeholder = mode === "dm" ? "输入番剧名搜索弹幕…" : "输入片名搜索字幕…";
  }
  if (statusEl) {
    statusEl.className = "ovl-search-status";
    statusEl.textContent = "";
  }
  if (strip) {
    strip.innerHTML = "<div class=\"ovl-search-empty\">输入名称开始搜索</div>";
  }
  $("pSearch").classList.add("open");
  currentPopup = "pSearch";
  _ovlAutoEpNo = 0;
  _ovlAutoTitle = "";
  _ovlAutoSeasonNo = 0;
  _ovlAutoYear = 0;
  _ovlAutoTmdbId = ""; /* [batch9-20260620] 每次打开重置自动定位态; [7req-R4] 含季号; [pwid #3] 含年份/tmdbId */
  var _hdrBack0 = $("ovlSearchBack");
  if (_hdrBack0) {
    _hdrBack0.style.display = "none";
  } /* [searchfix2-20260620] R9: 打开默认隐藏头部返回键(仅进入选集视图才显示) */
  if (typeof _suppressPassthroughClick === "function") {
    _suppressPassthroughClick(900, "open-ovl-search");
  } /* [searchfix2-20260620] R10: 抑制"打开搜索"那一下点击穿透→杜绝触发 mpv 播放/暂停 */
  _overlayAcquireKeyboard(inp, false);
  /* [batch9-20260620] #5 弹幕+字幕都自动带入当前播放影片名(原仅字幕); 带入后自动搜索, 结果回来由 _ovlRenderStrip 自动展开+高亮当前集(#6) */
  setTimeout(function () {
    if (inp && currentPopup === "pSearch") {
      _ovlPrefillTitle(inp, mode);
    }
  }, 60);
}

/* [batch9-20260620] 弹幕/字幕通用预填: 带入当前播放影片名(干净剧名作搜索词) + 记录当前集号供 #6 自动定位。
   剧名取 seriesTitle(媒体库/云盘/本地起播时统一经 mpv-set-playlist-info 写入, 不含 SxxExx); 集号取 playlist[currentIndex].episodeNumber。
   带入后自动发起一次搜索(dm 无配额顾虑; sub 用户本就为搜而来) → 结果由 _ovlRenderStrip 消费 _ovlAutoEpNo 自动展开+高亮。
   [7req-R4 20260711] 升级: 剧集时搜索框自动带入"剧名 第N集"(具体集数可见地自动输入并自动搜索) ——
   ovlDoSearch 端 _ovlParseEpQuery 会把词尾集数剥离后再打 API(dandanplay/OpenSubtitles 按剧名召回不受影响),
   集号驱动 弹幕:自动展开+高亮+滚动定位当前集 / 字幕:season+episode 参数服务端过滤+结果按集前置排序;
   电影/单视频保持纯剧名(原行为逐字不变)。 */
function _ovlPrefillTitle(inp, mode) {
  ipcRenderer.invoke("mpv-get-playlist-info").then(function (r) {
    if (!inp || inp.value) {
      return;
    }
    var t = "";
    var epNo = 0;
    var isEp = false;
    var seasonNo = 0;
    var pT = "";
    if (r && r.success && r.playlistInfo) {
      var pl = r.playlistInfo;
      var cur = pl.playlist && pl.playlist[pl.currentIndex || 0] || null;
      /* [pwid-20260715 #2] 推送漏斗注入的 pwParse 干净身份优先(仅文件名形态来源有此字段; Emby 无字段=旧行为) */
      pT = typeof pl.parsedTitle === "string" && pl.parsedTitle.trim().length >= 2 ? pl.parsedTitle.trim() : "";
      t = pT || pl.seriesTitle || cur && cur.title || "";
      isEp = !!pl.isEpisode;
      /* [pwid #2] 集号: parsedEpisode(该文件文件名显式标记=内容真相) > episodeNumber(云盘/SMB 构造存在 idx+1 位置回填, 残缺文件夹会错位) */
      if (isEp) {
        epNo = cur && (cur.parsedEpisode || cur.episodeNumber || cur.episode) || (pl.currentIndex || 0) + 1;
      }
      /* [7req-R4] 在播季号: 与 _kopDmVideoKey 同源字段(playlistInfo.seasonNumber, 恒为在播集所属季);
         [pwid #2] parsedSeason(文件夹/文件名解析)优先 —— "云盘/本地构造 seasonNumber 恒 0"的消费端根治 */
      if (isEp) {
        if (typeof pl.parsedSeason === "number" && isFinite(pl.parsedSeason) && pl.parsedSeason > 0) {
          seasonNo = pl.parsedSeason;
        } else if (typeof pl.seasonNumber === "number" && isFinite(pl.seasonNumber) && pl.seasonNumber > 0) {
          seasonNo = pl.seasonNumber;
        }
      }
      /* [pwid-20260715 #3] 年份/tmdbId 捕获(仅字幕搜索且"搜的是在播内容"时消费; dandanplay 忌年份, 弹幕路径不消费) */
      _ovlAutoYear = typeof pl.parsedYear === "number" && isFinite(pl.parsedYear) && pl.parsedYear > 1900 ? pl.parsedYear : 0;
      /* [复审加固] 排除 0/"0"(本项目惯用"无 ID"哨兵值, 如弹幕卡 tmdbId:0), 防把哨兵当真 ID 下发 */
      _ovlAutoTmdbId = pl.tmdbId !== undefined && pl.tmdbId !== null && String(pl.tmdbId).trim() && String(pl.tmdbId).trim() !== "0" ? String(pl.tmdbId).trim() : "";
    }
    t = (t || "").trim(); /* [batch9-20260620] 去首尾空格: 保证与 ovlDoSearch 的 kw(=inp.value.trim()) 完全一致, 否则 #6 自动定位被 ovlDoSearch 误清 */
    /* [R3 20260621] 自动搜索用干净剧名根治"自动搜失败/手动搜成功": seriesTitle 多为脏文件名/文件夹名(含 SxxExx/分辨率/发布组/扩展名/· 第N集等), dandanplay/OpenSubtitles 按脏名匹配大概率查空。这里清洗噪声、保留剧名+季号(季对多季匹配有用), 与用户手动输入的干净名对齐。
       [pwid-20260715 #2] parsedTitle 在场=已是 pwParse 最强解析产物 → 跳过本简化清洗链(链内 [·•].*$ 等
       规则会误伤含"·"的干净正片名); 无 parsedTitle 时链条字节级原样执行=零回归。 */
    if (!pT) {
      var _tc = t.replace(/\.(mp4|mkv|avi|mov|webm|m4v|ts|m2ts|flv|wmv|rmvb|iso)$/i, "").replace(/[\[【(（][^\]】)）]*[\]】)）]/g, " ").replace(/\bS\d{1,3}\s*E\d{1,4}\b/ig, " ").replace(/\bE\d{1,4}\b/ig, " ").replace(/第\s*\d{1,4}\s*[集话話]/g, " ").replace(/\b(2160p|1080p|720p|480p|4k|8k|hevc|h\.?26[45]|x26[45]|av1|web-?dl|web-?rip|blu-?ray|bdrip|hdtv|remux|aac|flac|ddp?5\.1|10bit|hdr10?\+?|dovi|dolby ?vision)\b/ig, " ").replace(/\bfrom\s+\S+/ig, " ").replace(/[·•].*$/, " ").replace(/[._]+/g, " ").replace(/\s{2,}/g, " ").trim();
      if (_tc) {
        t = _tc;
      } /* 清洗后非空才采用, 否则保留原标题兜底 */
    }
    if (!t) {
      return;
    }
    /* [7req-R4 20260711] 剧集 → "剧名 第N集"(具体集数自动输入, 用户可见); 电影/单视频 → 纯剧名(原行为) */
    var _epQuery = isEp && epNo > 0 ? t + " 第" + epNo + "集" : t;
    inp.value = _epQuery;
    _ovlAutoTitle = _epQuery;
    _ovlAutoEpNo = isEp && epNo > 0 ? epNo : 0; /* 电影/单集 → 0(不自动展开) */
    _ovlAutoSeasonNo = isEp && epNo > 0 ? seasonNo : 0; /* [7req-R4] 字幕 season 参数消费 */
    try {
      inp.select();
    } catch (e) {}
    ovlDoSearch(); /* 一次性自动搜索; 结果回来由 _ovlRenderStrip 自动展开+高亮当前集 */
  }).catch(function () {});
}
function closeOvlSearch() {
  try {
    _suppressPassthroughClick(600, "close-ovl-search");
  } catch (e) {} /* [R8b 20260621] 关闭瞬间抑制 passthrough(兜底): 防 X 点击移除 .open 后被 document click 转发器误判为视频区点击→MPV cycle pause */
  _ovlRemoveEpFlyout();
  _ovlInEpView = false; /* [D-episodefix-20260619] 关闭时清选集视图态 */
  var ps = $("pSearch");
  if (ps) {
    ps.classList.remove("open");
  }
  if (currentPopup === "pSearch") {
    currentPopup = null;
  }
  var inp = $("ovlSearchInput");
  if (inp) {
    inp.blur();
  }
  _overlayReleaseKeyboard("close-ovl-search", false);
}
function ovlDoSearch() {
  var inp = $("ovlSearchInput");
  var kw = inp ? (inp.value || "").trim() : "";
  if (!kw) {
    return;
  }
  /* [7req-R4 20260711] 统一解析词尾显式集数标记("第N集/话"/"SxxEyy"/"Eyy"):
     命中 → API 用 base 干净词搜索(dandanplay/OpenSubtitles 按剧名召回不受集数噪声影响),
            集号接管 _ovlAutoEpNo(弹幕: 自动展开+高亮+滚动定位; 字幕: season/episode 参数+按集前置排序)
            → 自动预填与用户手动输入"剧名 第5集"同样精准按集定位;
     未命中 → 维持 batch9 原语义(改词即取消自动定位)。 */
  var _pq = _ovlParseEpQuery(kw);
  var apiKw = kw;
  if (_pq.ep > 0) {
    apiKw = _pq.base;
    _ovlAutoEpNo = _pq.ep;
    /* [7req-R4 复审加固] 词内解析出的季号只经 _subSeason 一次性下发, 刻意不回写 _ovlAutoSeasonNo —
       该全局恒为"在播剧季号"单一语义, 防手动 SxxEyy 搜索污染后续对在播剧的重搜。 */
  } else if (kw !== _ovlAutoTitle) {
    _ovlAutoEpNo = 0; /* [batch9-20260620] 用户改搜别的词 → 取消自动定位当前集 */
  }
  var strip = $("ovlSearchStrip");
  var statusEl = $("ovlSearchStatus");
  _ovlRemoveEpFlyout();
  var seq = ++_ovlSearchSeq;
  if (strip) {
    strip.innerHTML = "<div class=\"ovl-search-spinner\"></div>";
  }
  if (statusEl) {
    statusEl.className = "ovl-search-status";
    statusEl.textContent = "正在搜索…";
  }
  if (_ovlSearchMode === "dm") {
    _ovlSearchDanmaku(apiKw, seq);
  } else {
    /* [7req-R4 20260711] 季号取值三级判定: ①词内显式 SxxEyy → 用词内季; ②搜索词与自动预填串完全一致
       (= 仍在搜当前在播剧集) → 用播放列表在播季 _ovlAutoSeasonNo; ③用户改搜了别的剧("别的剧 第5集") →
       季号归 0(绝不把上一部剧的季号错挂到新剧上, 集数过滤仍生效)。 */
    var _subSeason = _pq.season > 0 ? _pq.season : _pq.ep > 0 && kw === _ovlAutoTitle ? _ovlAutoSeasonNo : 0;
    /* [pwid-20260715 #3] 第5参=是否"搜的正是当前在播内容"(与季号②同判据): 是才附带年份/tmdbId,
       防手动改搜别的片被上一部的元数据污染(与 _ovlAutoSeasonNo 防污染语义完全同构) */
    _ovlSearchSubtitle(apiKw, seq, _pq.ep, _subSeason, kw === _ovlAutoTitle);
  }
}

/* ---- 弹幕搜索(dandanplay 多源) → items ---- */
function _ovlSearchDanmaku(kw, seq) {
  ipcRenderer.invoke("danmaku-search-all", kw).then(function (groups) {
    if (seq !== _ovlSearchSeq) {
      return;
    }
    if (!Array.isArray(groups)) {
      groups = [];
    }
    var items = [];
    var anyOk = false;
    var anyErr = "";
    /* [dmerr-20260702] 与字幕侧 _ovlSearchSubtitle 同款: 收集失败源错误, 全灭时可见化(源报错≠无结果) */
    groups.forEach(function (g) {
      if (!g) {
        return;
      }
      if (g.success === false) {
        if (g.error && !anyErr) {
          anyErr = String(g.error);
        }
        return;
      }
      anyOk = true;
      if (!g.animes) {
        return;
      }
      g.animes.forEach(function (a) {
        var eps = a.episodes || [];
        items.push({
          title: a.animeTitle || "未知",
          source: g.providerName || g.providerId || "弹弹play",
          mediaType: eps.length > 1 ? "tv" : "movie",
          tmdbId: 0,
          year: "",
          providerId: g.providerId || "",
          animeTitle: a.animeTitle || "",
          episodes: eps.map(function (ep) {
            return {
              id: ep.episodeId,
              label: ep.episodeTitle || "集"
            };
          })
        });
      });
    });
    if (!items.length && !anyOk && anyErr) {
      /* [dmerr-20260702] 全部源失败(超时/限流/鉴权)→ 红色错误态透出真因(样式 .ovl-search-status.error 已有), 不再伪装成"未找到匹配结果" */
      _ovlSearchError("弹幕源错误: " + anyErr + "(可在 设置→弹幕API 检查源配置/系统时间)", false);
      return;
    }
    _ovlRenderStrip(items, seq, "dm");
  }).catch(function () {
    if (seq === _ovlSearchSeq) {
      _ovlSearchError("搜索出错");
    }
  });
}

/* ---- 字幕搜索(OpenSubtitles, 按影片/剧集分组) → items ----
   [subapi-20260617] 修复覆盖层字幕搜索断裂(上线阻断级):
   旧实现先调 get-opensubtitles-api-key(extra.rs 只读进程 env, 全工程从无任何代码设置该 env)并硬判
   kr.success(该命令返回裸字符串无 success 字段)→ 恒判"未配置"在发起搜索前中止; 即便放行, 旧代码又
   判 result.success 且读 result.data.data, 而 opensubtitles-request 成功时返回的是 OS 原始 JSON
   {data:[...]}(无 success 字段、数据在 result.data)→ 双重失效, 覆盖层字幕搜索从来不可用。
   修复: 直接调 opensubtitles-request 不带 apiKey, 由 Rust opensubtitles_api_key() 从用户在
   设置→字幕API 管理 写入的字幕源注册表(providerreg)解析真实 key → 真正使用用户配置的 API。
   响应契约: 成功 = OS 原始 JSON {data:[...]}(无 success); 失败 = {success:false,error,status?}。
   下载/加载链 opensubtitles_download 亦从注册表取 key(忽略 payload apiKey), 故 apiKey 留空即可。 */
function _ovlSearchSubtitle(kw, seq, epNo, seasonNo, isCurrent) {
  // [subapi-multi 20260621] 多源字幕: 走 subtitle-search-all(OpenSubtitles + assrt + Shooter, 后端按协议分流),
  //   取代原"仅 OpenSubtitles 的 opensubtitles-request" → assrt/Shooter 在 设置→字幕API 配置 key/token 后也能在播放时被搜索到。
  //   Shooter 需文件 hash/路径 → 从 _cloudVideoInfo 尽力收集(拿不到则 Shooter 自动跳过, 不影响其它源)。
  //   结果为扁平字幕文件(每条=一个 movie 卡: 标题=字幕名, 来源=供应商·语言), 点击 → subtitle-download-by-protocol + mpv-import-subtitle-file。
  // [7req-R4 20260711] 剧集精准搜索: epNo/seasonNo 随 payload 下发(Rust 侧 OpenSubtitles 按官方
  //   season_number/episode_number 服务端过滤; assrt 保持剧名召回); 结果回来后按当前集显式标记前置排序。
  var info = {
    keyword: kw,
    fileName: ""
  };
  if (typeof epNo === "number" && epNo > 0) {
    info.episode = epNo;
    if (typeof seasonNo === "number" && seasonNo > 0) {
      info.season = seasonNo;
    }
  }
  /* [pwid-20260715 #3] 仅"搜的正是当前在播内容"时附带年份/tmdbId(Rust 侧仅 OpenSubtitles 协议消费:
     tmdb_id=官方参数 ID 级零歧义、主窗 sheet 同款先例; year 辅助同名去歧义; 缺省=各源行为逐字不变) */
  if (isCurrent) {
    if (_ovlAutoYear > 0) {
      info.year = _ovlAutoYear;
    }
    if (_ovlAutoTmdbId) {
      info.tmdbId = _ovlAutoTmdbId;
    }
  }
  try {
    var ci = window._cloudVideoInfo;
    if (ci) {
      if (ci.path) {
        info.fileName = String(ci.path).split(/[\\/]/).pop() || "";
        if (ci.isCloud) {
          info.sourceType = ci.cloudType || "cd2";
        }
      }
      if (ci.url) {
        info.url = ci.url;
      }
      if (ci.httpHeaders && ci.httpHeaders.length) {
        info.headers = ci.httpHeaders;
      }
    }
  } catch (_e) {}
  ipcRenderer.invoke("subtitle-search-all", info).then(function (groups) {
    if (seq !== _ovlSearchSeq) {
      return;
    }
    if (!Array.isArray(groups)) {
      groups = [];
    }
    var items = [];
    var anyOk = false;
    var anyErr = "";
    groups.forEach(function (g) {
      if (!g) {
        return;
      }
      if (g.success === false && g.error && !anyErr) {
        anyErr = String(g.error);
      }
      if (!g.success || !Array.isArray(g.subtitles)) {
        return;
      }
      anyOk = true;
      g.subtitles.forEach(function (s) {
        if (!s || !s.downloadRef) {
          return;
        }
        var langTxt = s.lang ? " · " + s.lang : "";
        items.push({
          title: s.name || "字幕",
          source: (g.providerName || g.providerId || "在线字幕") + langTxt,
          mediaType: "movie",
          year: "",
          _subProto: true,
          providerId: g.providerId || "",
          downloadRef: s.downloadRef
        });
      });
    });
    /* [7req-R4 20260711] 集数相关性前置排序(只排序不过滤, 零丢结果): 字幕名含当前集显式标记
       (SxxEyy / 第N集 / E N)的整体前置 —— assrt 等全文检索源的当前集字幕直接排到最前。 */
    if (typeof epNo === "number" && epNo > 0 && items.length > 1) {
      try {
        var _reArr = [new RegExp("S0*" + (seasonNo > 0 ? seasonNo : "\\d{1,2}") + "\\s*E0*" + epNo + "(?![0-9])", "i"), new RegExp("(?:^|[^0-9A-Za-z])E[Pp]?0*" + epNo + "(?![0-9])", "i"), new RegExp("第\\s*0*" + epNo + "\\s*[集话話]")];
        var _hit = [];
        var _miss = [];
        items.forEach(function (it) {
          var nm = String(it && it.title || "");
          var ok = false;
          for (var ri = 0; ri < _reArr.length; ri++) {
            if (_reArr[ri].test(nm)) {
              ok = true;
              break;
            }
          }
          (ok ? _hit : _miss).push(it);
        });
        items = _hit.concat(_miss);
      } catch (_rkErr) {}
    }
    if (!items.length) {
      var em = anyOk ? "未找到匹配字幕" : anyErr ? "字幕源错误: " + anyErr + "(可在 设置→字幕API 配置 key/token)" : "未配置字幕 API, 请在 设置→字幕API 给 OpenSubtitles/assrt 配置 key/token";
      _ovlSearchError(em, anyOk);
      return;
    }
    _ovlRenderStrip(items, seq, "sub");
  }).catch(function () {
    if (seq === _ovlSearchSeq) {
      _ovlSearchError("搜索请求失败");
    }
  });
}
function _ovlSearchError(msg, soft) {
  var strip = $("ovlSearchStrip");
  var statusEl = $("ovlSearchStatus");
  if (strip) {
    strip.innerHTML = "<div class=\"ovl-search-empty\">" + _escHtml(msg) + "</div>";
  }
  if (statusEl) {
    statusEl.className = soft ? "ovl-search-status" : "ovl-search-status error";
    statusEl.textContent = soft ? "" : msg;
  }
}

/* [mpvbatch-req1] 来源行图标(地球/网络源, 复用版本卡服务器图标位语义) */
var _OVL_SRC_ICON = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3.5 9h17M3.5 15h17M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18\"/></svg>";

/* ---- 渲染横向海报条 ---- */
function _ovlRenderStrip(items, seq, mode) {
  if (seq !== _ovlSearchSeq) {
    return;
  }
  _ovlLastItems = items;
  _ovlLastMode = mode;
  _ovlInEpView = false; /* [D-episodefix-20260619] 缓存结果供选集视图返回键还原 */
  var strip = $("ovlSearchStrip");
  var statusEl = $("ovlSearchStatus");
  if (!strip) {
    return;
  }
  if (!items.length) {
    _ovlSearchError("未找到匹配结果", true);
    return;
  }
  if (statusEl) {
    statusEl.className = "ovl-search-status";
    /* [srcvis 20260702] 状态行(结果区中上方)聚合展示本次命中来源 = 用户在 设置→弹幕/字幕API 配置的源名,
       一眼确认"自己配的 API 正被调用"; 字幕 source 形如 "源名 · 语言" → 取 ' · ' 前段聚合; 超 3 个缩略为 等。 */
    var _srcSeen = Object.create(null);
    var _srcList = [];
    items.forEach(function (s) {
      var b = String(s && s.source || "").split(" · ")[0];
      if (b && !_srcSeen[b]) {
        _srcSeen[b] = 1;
        _srcList.push(b);
      }
    });
    var _srcTxt = _srcList.length ? " · 来源: " + _srcList.slice(0, 3).join("、") + (_srcList.length > 3 ? " 等" : "") : "";
    statusEl.textContent = "找到 " + items.length + " 个结果" + _srcTxt;
  }
  strip.innerHTML = "";
  items.forEach(function (it) {
    var card = document.createElement("div");
    card.className = "ovl-pcard" + (it.mediaType === "tv" ? " is-tv" : "");
    var _typeLabel = it.mediaType === "tv" ? "剧集" : "电影";
    var _tagText = _typeLabel + (it.year ? " · " + it.year : "");
    card.innerHTML = "<div class=\"ovl-pcard-top\"><span class=\"ovl-pcard-tag\">" + _escHtml(_tagText) + "</span>" + (it.mediaType === "tv" ? "<div class=\"ovl-pcard-arrow\" title=\"展开选集\"><svg viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"9 6 15 12 9 18\"/></svg></div>" : "") + "</div><div class=\"ovl-pcard-title\">" + _escHtml(it.title) + "</div><div class=\"ovl-pcard-srcrow\"><span class=\"ovl-pcard-srcicon\">" + _OVL_SRC_ICON + "</span><span class=\"ovl-pcard-srcname\">" + _escHtml(it.source || "未知来源") + "</span></div>";
    /* [searchcard-20260620] 弃 TMDB 海报: 不再调 _ovlLazyPoster() */
    if (it.mediaType === "tv") {
      function openEpv(ev) {
        ev.stopPropagation();
        _ovlShowEpisodeView(it, mode);
      }
      /* [D-episodefix-20260619] 内联选集视图(剧集卡移最左 + 单集向右逐集 + 返回键), 取代旧向右浮层 */
      var arrow = card.querySelector(".ovl-pcard-arrow");
      if (arrow) {
        arrow.onclick = openEpv;
      }
      card.onclick = openEpv;
    } else {
      card.onclick = function () {
        _ovlLoadMovie(card, it, mode);
      };
    }
    strip.appendChild(card);
  });
  strip.onscroll = function () {
    _ovlRemoveEpFlyout();
  };
  strip.onwheel = null; /* [batch9-20260620] 结果列表恢复默认(无滚轮→横滚劫持): 清掉选集视图遗留的 onwheel, 防泄漏到结果列表与返回后(选集视图会各自重设 onwheel) */
  try {
    strip.style.scrollPaddingLeft = "";
  } catch (e) {} /* [searchfix2-20260620] R4: 结果列表清掉选集视图的 scroll-padding */
  try {
    strip.style.scrollSnapType = "";
  } catch (e) {} /* [R2b 20260621] 清掉选集视图写下的内联 scrollSnapType, 回落 CSS。 [ovlwheel 20260813] CSS 侧 scroll-snap-type 已删(根因见 .ovl-search-strip 处档案) → 此处回落值即 none; 本行仍必需: 它负责擦除选集视图遗留的内联值, 不可删 */
  var _hbR = $("ovlSearchBack");
  if (_hbR) {
    _hbR.style.display = "none";
  } /* [searchfix2-20260620] R9: 结果列表隐藏头部返回键(仅选集视图显示) */

  /* [batch9-20260620] #6 自动展开+高亮当前集: 若在播某集(_ovlAutoEpNo>0)且结果含剧集, 自动进入该剧选集视图并定位当前集。
     一次性消费(置0), 故"返回结果列表"及后续手动搜索不会被强制展开。 */
  if (_ovlAutoEpNo > 0 && items.length) {
    var _tv = null;
    for (var _i = 0; _i < items.length; _i++) {
      if (items[_i].mediaType === "tv" && items[_i].episodes && items[_i].episodes.length) {
        _tv = items[_i];
        break;
      }
    }
    var _targetEp = _ovlAutoEpNo;
    _ovlAutoEpNo = 0;
    if (_tv) {
      _ovlShowEpisodeView(_tv, mode, _targetEp);
    }
  }
}

/* [searchcard-20260620] 弃 TMDB 海报: _ovlLazyPoster 已删除(搜索卡不再加载任何图片) */

/* 向右展开选集浮层(单例) */
function _ovlToggleEpFlyout(card, it, mode) {
  if (_ovlEpFlyout && _ovlEpFlyout._card === card) {
    _ovlRemoveEpFlyout();
    return;
  }
  _ovlRemoveEpFlyout();
  var eps = it.episodes || [];
  if (!eps.length) {
    showOverlayToast("无可选集数");
    return;
  }
  var fly = document.createElement("div");
  fly.className = "ovl-ep-flyout";
  fly._card = card;
  fly.addEventListener("mousedown", function (e) {
    e.stopPropagation();
  });
  eps.forEach(function (ep) {
    var chip = document.createElement("div");
    chip.className = "ovl-ep-chip";
    chip.textContent = ep.label || "集";
    chip.onclick = function (e) {
      e.stopPropagation();
      if (chip.classList.contains("loading")) {
        return;
      }
      chip.classList.add("loading");
      _ovlLoadEpisode(it, ep, mode, chip, fly);
    };
    fly.appendChild(chip);
  });
  document.body.appendChild(fly);
  var rect = card.getBoundingClientRect();
  var fw = 204;
  var left = rect.right + 8;
  if (left + fw > window.innerWidth - 8) {
    left = Math.max(8, rect.left - fw - 8);
  }
  fly.style.left = left + "px";
  var fh = Math.min(eps.length * 42 + 16, 260);
  var top = rect.top;
  if (top + fh > window.innerHeight - 8) {
    top = Math.max(8, window.innerHeight - 8 - fh);
  }
  fly.style.top = top + "px";
  requestAnimationFrame(function () {
    fly.classList.add("active");
  });
  _ovlEpFlyout = fly;
  card.classList.add("ovl-pcard-expanded");
}

/* [searchcard-20260620] 弃 TMDB 海报: _ovlApplyEpBg 已删除(单集卡不再加载任何图片) */

/* [searchcard-20260620] 内联"选集视图": 剧集影视卡移到结果区最左(抬升靠前) + 单集向右逐集展开(后退层次) + 左侧返回键。
   纯信息卡, 不加载任何 TMDB 海报/剧照; 单集点击复用既有 _ovlLoadEpisode(传 fly=null, 其 clearActive 自动跳过; 兄弟高亮本函数手动清)。 */
function _ovlShowEpisodeView(it, mode, targetEpNo) {
  var strip = $("ovlSearchStrip");
  var statusEl = $("ovlSearchStatus");
  if (!strip) {
    return;
  }
  _ovlRemoveEpFlyout();
  var eps = it && it.episodes ? it.episodes : [];
  if (!eps.length) {
    showOverlayToast("无可选集数");
    return;
  }
  _ovlInEpView = true;
  var myseq = _ovlSearchSeq;
  if (statusEl) {
    statusEl.className = "ovl-search-status";
    statusEl.textContent = it.title + " · 共 " + eps.length + " 集";
  }
  strip.onscroll = null;
  /* [R2b 20260621] 选集横滚锁死根治: ①关 scroll-snap —— proximity 的平滑吸附(snap-settle)与高频同步 scrollLeft+= 对抗, 叠加 sticky 剧集卡 + scroll-padding-left:256 + 单集卡常驻 transform 的几何, 会楔死 Chromium 滚动仲裁(滚几下后向右位移被吸附抵消归零=锁死, 方向键走原生路径故仍可用); ②滚轮处理支持触控板 deltaX 并钳制到 [0,max], 杜绝越界卡死 */
  try {
    strip.style.scrollSnapType = "none";
  } catch (e) {}
  strip.onwheel = function (e) {
    var d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (!d) {
      return;
    }
    e.preventDefault();
    var _max = strip.scrollWidth - strip.clientWidth;
    strip.scrollLeft = Math.max(0, Math.min(_max, strip.scrollLeft + d));
  };
  try {
    strip.scrollLeft = 0;
  } catch (e) {}
  try {
    strip.style.scrollPaddingLeft = "";
  } catch (e) {} /* [uiglass-dmfix-20260625] 已无 sticky 剧集主卡 → 清掉选集视图左侧滚动留白, 单集卡从最左开始 */
  strip.innerHTML = "";
  /* [uiglass-dmfix-20260625] 展开选集视图: 去除左侧"剧集主卡"(及其 sticky 容器 .ovl-epv-fixed / 右缘阴影 .ovl-epv-series::after) → 只显单集卡; 返回导航改由搜索头部左上角返回键 ovlSearchBack 承担(仅此选集视图显示, 结果列表/打开时隐藏) */
  var _hdrBack = $("ovlSearchBack");
  if (_hdrBack) {
    _hdrBack.style.display = "flex";
  }

  /* 单集卡(向右逐集, 可横滚; 后退层次=略小略透下沉) — [searchcard-20260620] 弃 TMDB 海报, 纯信息卡, 无任何图片拉取 */
  var _curCard = null; /* [batch9-20260620] #6 当前在播集卡片, 渲染后横向滚动定位 */
  eps.forEach(function (ep, idx) {
    var epNo = mode === "sub" && ep._ep ? ep._ep : idx + 1;
    var c = document.createElement("div");
    c.className = "ovl-pcard ovl-epv-card";
    var _isCur = !!targetEpNo && epNo === targetEpNo; /* [batch9-20260620] 当前在播集 */
    var _epLabel = ep.label || "第 " + epNo + " 集";
    c.innerHTML = "<div class=\"ovl-pcard-top\"><div class=\"ovl-epv-epno\">" + epNo + "</div><span class=\"ovl-pcard-tag\">" + (_isCur ? "正在播放" : "单集") + "</span></div><div class=\"ovl-pcard-title\">" + _escHtml(_epLabel) + "</div><div class=\"ovl-pcard-srcrow\"><span class=\"ovl-pcard-srcicon\">" + _OVL_SRC_ICON + "</span><span class=\"ovl-pcard-srcname\">" + _escHtml(it.source || "单集") + "</span></div>";
    if (_isCur) {
      c.classList.add("ovl-epv-current");
      _curCard = c;
    }
    c.onclick = function () {
      if (c.classList.contains("loading")) {
        return;
      }
      var act = strip.querySelectorAll(".ovl-epv-card.active");
      for (var i = 0; i < act.length; i++) {
        act[i].classList.remove("active");
      }
      /* [选中态修复] 同步清除自动应用路径留下的 .ovl-epv-current(全文件唯一清除点): 手动切集时把"当前在播集"高亮也一并移走, 避免与新选中的 .active 双高亮共存(特定场景: 二次打开自动选中后手动切集) */
      var currs = strip.querySelectorAll(".ovl-epv-card.ovl-epv-current");
      for (var k = 0; k < currs.length; k++) {
        currs[k].classList.remove("ovl-epv-current");
      }
      c.classList.add("loading");
      _ovlLoadEpisode(it, ep, mode, c, null, epNo); /* [dminfo-20260713] 透传候选卡已算好的集号(6924), 信息行与卡片同源 */
    };
    strip.appendChild(c);
  });
  /* [uiglass-dmfix-20260625] 已移除 sticky 剧集主卡 + scroll-padding → 删除原末集尾部占位(原用于让末集滚过 sticky 卡), 以免末集后留大片空白 */
  /* [batch9-20260620] #6 横向滚动到当前在播集(居中) */
  if (_curCard) {
    requestAnimationFrame(function () {
      try {
        _curCard.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest"
        });
      } catch (e) {
        try {
          strip.scrollLeft = Math.max(0, _curCard.offsetLeft - strip.clientWidth / 2 + _curCard.offsetWidth / 2);
        } catch (e2) {}
      }
    });
  }
}

/* [D-episodefix-20260619] 选集视图 → 返回初始搜索结果列表(用缓存 _ovlLastItems 重渲, 不重新发起搜索/不消耗配额) */
function _ovlBackToResults() {
  _ovlInEpView = false;
  if (!_ovlLastItems) {
    var _hb = $("ovlSearchBack");
    if (_hb) {
      _hb.style.display = "none";
    }
    return;
  } /* [searchfix2-20260620] R9: 无缓存结果时也不关闭面板(只回空态), 只有 X 能关 */
  _ovlRenderStrip(_ovlLastItems, _ovlSearchSeq, _ovlLastMode);
}

/* 加载: 选集(剧集) */
function _ovlLoadEpisode(it, ep, mode, chip, fly, epNo) {
  function clearActive() {
    if (fly) {
      var cs = fly.querySelectorAll(".ovl-ep-chip");
      for (var i = 0; i < cs.length; i++) {
        cs[i].classList.remove("active");
      }
    }
  }
  if (mode === "dm") {
    ipcRenderer.invoke("danmaku-load-by-episode-id", ep.id, ep.label || "", it.providerId || "").then(function (res) {
      chip.classList.remove("loading");
      if (res && res.success) {
        S.dmOn = true;
        syncDm();
        sendDmConfig();
        _kopDmPinCurrent(); /* [mega9req-20260621] R4: 手动选集应用 → 钉死本视频 */
        var mi = $("dmMatchInfo");
        if (mi) {
          mi.textContent = formatDmMatchInfo(it.animeTitle, ep.label, epNo);
        } /* [dminfo-20260713] 候选卡同款集号兜底(电影卡路径 _ovlLoadMovie 刻意不传, 防"电影·第1集"误标) */
        _kopDmSetCount(res.count); /* [dmcount 20260813] 搜索海报墙·选集卡: 与匹配信息同点落笔 */
        clearActive();
        chip.classList.add("active");
        showOverlayToast("弹幕已加载 · " + (res.count || 0) + "条");
      } else {
        showOverlayToast(res && res.error ? res.error : "加载失败");
      }
    }).catch(function () {
      chip.classList.remove("loading");
      showOverlayToast("加载出错");
    });
  } else {
    if (!ep.id) {
      chip.classList.remove("loading");
      showOverlayToast("该集无字幕文件");
      return;
    }
    ipcRenderer.invoke("mpv-load-online-subtitle", {
      fileId: ep.id,
      apiKey: ep.apiKey
    }).then(function (r) {
      chip.classList.remove("loading");
      if (r && r.success) {
        clearActive();
        chip.classList.add("active");
        if (typeof subLoadTracks === "function") {
          subLoadTracks();
        }
        showOverlayToast("字幕已加载");
      } else {
        showOverlayToast("字幕加载失败");
      }
    }).catch(function () {
      chip.classList.remove("loading");
      showOverlayToast("字幕加载出错");
    });
  }
}

/* 加载: 电影卡直接点选 */
function _ovlLoadMovie(card, it, mode) {
  card.classList.add("ovl-pcard-loading");
  function done(ok, msg) {
    card.classList.remove("ovl-pcard-loading");
    if (ok) {
      card.classList.add("ovl-pcard-done");
    }
    showOverlayToast(msg);
  }
  if (mode === "dm") {
    var ep = it.episodes && it.episodes[0] ? it.episodes[0] : null;
    if (!ep) {
      done(false, "无弹幕数据");
      return;
    }
    ipcRenderer.invoke("danmaku-load-by-episode-id", ep.id, ep.label || "", it.providerId || "").then(function (res) {
      if (res && res.success) {
        S.dmOn = true;
        syncDm();
        sendDmConfig();
        _kopDmPinCurrent(); /* [mega9req-20260621] R4: 手动选集应用(电影卡) → 钉死本视频 */
        var mi = $("dmMatchInfo");
        if (mi) {
          mi.textContent = formatDmMatchInfo(it.animeTitle, ep.label);
        }
        _kopDmSetCount(res.count); /* [dmcount 20260813] 搜索海报墙·电影卡: 与匹配信息同点落笔 */
        done(true, "弹幕已加载 · " + (res.count || 0) + "条");
      } else {
        done(false, res && res.error ? res.error : "加载失败");
      }
    }).catch(function () {
      done(false, "加载出错");
    });
  } else {
    // [subapi-multi 20260621] 多源字幕下载+加载: 按协议下载拿本地路径 → mpv-import-subtitle-file 加载到 mpv(与主窗口 downloadAndLoadSubtitle 同链路)
    if (it._subProto) {
      if (!it.providerId || !it.downloadRef) {
        done(false, "字幕信息不完整");
        return;
      }
      ipcRenderer.invoke("subtitle-download-by-protocol", {
        providerId: it.providerId,
        downloadRef: it.downloadRef
      }).then(function (dl) {
        if (!dl || dl.success === false || !dl.path) {
          done(false, dl && dl.error ? dl.error : "字幕下载失败");
          return;
        }
        ipcRenderer.invoke("mpv-import-subtitle-file", dl.path).then(function (r) {
          if (r && r.success === false) {
            done(false, r.error || "字幕加载失败");
            return;
          }
          if (typeof subLoadTracks === "function") {
            subLoadTracks();
          }
          done(true, "字幕已加载");
        }).catch(function () {
          done(false, "字幕加载出错");
        });
      }).catch(function () {
        done(false, "字幕下载出错");
      });
      return;
    }
    if (!it.bestFileId) {
      done(false, "无字幕文件");
      return;
    }
    ipcRenderer.invoke("mpv-load-online-subtitle", {
      fileId: it.bestFileId,
      apiKey: it.apiKey
    }).then(function (r) {
      if (r && r.success) {
        if (typeof subLoadTracks === "function") {
          subLoadTracks();
        }
        done(true, "字幕已加载");
      } else {
        done(false, "字幕加载失败");
      }
    }).catch(function () {
      done(false, "字幕加载出错");
    });
  }
}

/* 输入框 + 按钮接线(键盘焦点机制与 epSearchInput / dmSearchInput 一致) */
(function () {
  var go = $("ovlSearchGo");
  var inp = $("ovlSearchInput");
  var back = $("ovlSearchBack");
  if (go) {
    go.onclick = function () {
      ovlDoSearch();
    };
  }
  if (back) {
    back.onclick = function () {
      _ovlBackToResults();
    };
  } /* [searchfix2-20260620] R9: 头部返回键=返回结果列表, 绝不关闭面板 */
  var closeBtn = $("ovlSearchClose");
  if (closeBtn) {
    closeBtn.onclick = function (e) {
      if (e) {
        e.stopPropagation();
      }
      closeOvlSearch();
    };
  } /* [batch9-20260620] 只有 X 才关闭搜索界面(R9) | [R8b 20260621] stopPropagation 防冒泡到 document passthrough→MPV cycle pause */
  if (inp) {
    inp.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Enter") {
        e.preventDefault();
        ovlDoSearch();
      }
    });
  }
})();

/* ================================================================
   Skip intro/outro panel — batch 5 (replicated from controller)
   ================================================================ */
let _ovSkipSettings = null;
let _ovSkipMediaKey = "";
let _ovSkipScope = null;
let _ovSkipPlaylistInfo = null;
let _ovSkipLoadGeneration = 0;
let _ovSkipLoadTimer = null;
let _ovSkipSaveQueue = Promise.resolve();
let _ovSkipIntroTriggered = false;
let _ovSkipOutroTriggered = false;
let _ovSkipPosition = 0;
let _ovSkipDuration = 0;
let _ovSkipProgressSeen = false;
let _ovSkipMode = "auto"; /* 'auto' | 'prompt' */

function ovSkipCleanText(value) {
  return String(value == null ? "" : value).trim().replace(/\s+/g, " ");
}
function ovSkipSeriesTitle(value) {
  let title = ovSkipCleanText(value);
  if (!title) {
    return "";
  }
  title = title.replace(/\.[^.\\/]+$/, "");
  title = title.replace(/[\s._-]*[sS]\d{1,3}[eE]\d{1,4}.*$/, "");
  title = title.replace(/[\s._-]*[eE][pP]?\d{1,4}.*$/, "");
  title = title.replace(/[\s._-]*第\d+[集话期回].*$/, "");
  return ovSkipCleanText(title);
}
function ovSkipNormalizeServerUrl(value) {
  let url = ovSkipCleanText(value).replace(/[?#].*$/, "").replace(/\/+$/, "");
  return url.toLowerCase();
}
function ovSkipParseSeasonNumber(value, allowZero) {
  const normalize = function (number) {
    const parsed = Math.trunc(number);
    if (parsed > 0) {
      return parsed;
    }
    if (allowZero === true && parsed === 0) {
      return 0;
    } else {
      return null;
    }
  };
  if (typeof value === "number" && Number.isFinite(value)) {
    return normalize(value);
  }
  const text = ovSkipCleanText(value);
  if (!text) {
    return null;
  }
  if (/^\d+$/.test(text)) {
    return normalize(parseInt(text, 10));
  }
  const match = text.match(/(?:^|[\s._\\/-])s(?:eason)?\s*0*(\d{1,3})(?:$|[\s._\\/-])/i) || text.match(/第\s*0*(\d{1,3})\s*季/i) || text.match(/season\s*0*(\d{1,3})/i);
  if (match) {
    return normalize(parseInt(match[1], 10));
  } else {
    return null;
  }
}
function ovSkipHash(value) {
  const text = String(value || "");
  let hash = 2166136261;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}
function ovSkipStableItemIdentity(item) {
  if (!item || typeof item !== "object") {
    return "";
  }
  const value = item.id || item.Id || item.embyItemId || item.contentId || item.cloudPath || item.path || item.filePath || item.url || item.videoUrl || item.title || "";
  return ovSkipCleanText(value).replace(/[?#].*$/, "").toLowerCase();
}
function ovSkipPlaylistFingerprint(info, playlist) {
  if (!Array.isArray(playlist) || !playlist.length) {
    return "";
  }
  const first = ovSkipStableItemIdentity(playlist[0]);
  const last = ovSkipStableItemIdentity(playlist[playlist.length - 1]);
  const raw = [playlist.length, first, last, ovSkipCleanText(info && (info.seasonTitle || info.parsedSeason || ""))].join("|");
  if (raw.replace(/\|/g, "")) {
    return ovSkipHash(raw);
  } else {
    return "";
  }
}
function ovBuildSkipScope(info) {
  try {
    const payload = info && typeof info === "object" ? info : {};
    const playlist = Array.isArray(payload.playlist) ? payload.playlist : Array.isArray(S.playlist) ? S.playlist : [];
    const payloadIndex = parseInt(payload.currentIndex, 10);
    const stateIndex = parseInt(S.epIdx, 10);
    const resolvedIndex = Number.isFinite(payloadIndex) ? payloadIndex : Number.isFinite(stateIndex) ? stateIndex : 0;
    const currentIndex = Math.max(0, Math.min(playlist.length ? playlist.length - 1 : 0, resolvedIndex));
    const item = playlist[currentIndex] || playlist[0] || {};
    const isEpisode = payload.isEpisode === true || S.epMode === true || playlist.length > 1;
    const serverType = ovSkipCleanText(payload.serverType || item.serverType || "").toLowerCase();
    const serverUrl = ovSkipNormalizeServerUrl(payload.serverUrl || item.serverUrl || "");
    const cloudType = ovSkipCleanText(payload.cloudType || item.cloudType || "").toLowerCase();
    const sourceNamespace = serverType || cloudType || ovSkipCleanText(payload.sourceType || item.sourceType || (Array.isArray(payload.httpHeaders) && payload.httpHeaders.length ? "cloud" : "local")).toLowerCase();
    const sourceKey = ovSkipCleanText(payload.sourceKey || payload._tmdbSourceKey || item.sourceKey || item._tmdbSourceKey || "");
    const sourceIdentity = serverUrl ? "server:" + serverUrl : sourceKey ? "source:" + ovSkipHash(sourceKey) : "-";
    const seriesId = ovSkipCleanText(payload.seriesId || item.seriesId || item.SeriesId || "");
    const seasonId = ovSkipCleanText(payload.seasonId || item.seasonId || item.SeasonId || "");
    const tmdbId = ovSkipCleanText(payload.tmdbId || item.tmdbId || "");
    const mediaType = ovSkipCleanText(payload.mediaType || item.mediaType || (isEpisode ? "tv" : "movie")).toLowerCase();
    const rawTitle = payload.seriesTitle || item.seriesTitle || payload.parsedTitle || item.parsedTitle || _epMediaTitle || payload.title || item.title || "";
    const title = ovSkipSeriesTitle(rawTitle);

    // 顶层 seasonId / seasonNumber 在媒体库链路中都只代表“正在播放的季”；季面板浏览只替换
    // playlist、currentSeasonId 与 currentSeasonNumber，所以播放季字段必须优先于浏览列表项。
    // 云盘/本地把 0 用作未知占位，只有带 seasonId 的 0 才可信；浏览季字段永不参与持久化作用域。
    const seasonCandidates = [{
      value: payload.seasonNumber,
      allowZero: !!seasonId
    }, {
      value: payload.parsedSeason,
      allowZero: false
    }, {
      value: item.parsedSeason,
      allowZero: false
    }, {
      value: item.ParentIndexNumber,
      allowZero: true
    }, {
      value: item.seasonNumber,
      allowZero: !!seasonId
    }];
    let seasonNumber = null;
    for (let index = 0; index < seasonCandidates.length; index++) {
      seasonNumber = ovSkipParseSeasonNumber(seasonCandidates[index].value, seasonCandidates[index].allowZero);
      if (seasonNumber !== null) {
        break;
      }
    }
    if (seasonNumber === null) {
      const evidence = [rawTitle, item.title, item.path, item.cloudPath, item.filePath].filter(Boolean).join(" ");
      seasonNumber = ovSkipParseSeasonNumber(evidence, true);
    }
    let seriesIdentity = "";
    if (seriesId) {
      seriesIdentity = "series:" + seriesId.toLowerCase();
    } else if (tmdbId) {
      seriesIdentity = "tmdb:" + mediaType + ":" + tmdbId.toLowerCase();
    } else if (title) {
      seriesIdentity = "title:" + title.toLowerCase();
    }
    if (!seriesIdentity) {
      return {
        key: "",
        label: "",
        seasonNumber: seasonNumber
      };
    }
    let seasonIdentity = "";
    if (seasonId) {
      seasonIdentity = "season-id:" + seasonId.toLowerCase();
    } else if (seasonNumber !== null) {
      seasonIdentity = "season-number:" + seasonNumber;
    } else if (isEpisode) {
      const fingerprint = ovSkipPlaylistFingerprint(payload, playlist);
      if (!fingerprint) {
        return {
          key: "",
          label: title,
          seasonNumber: null
        };
      }
      seasonIdentity = "playlist:" + fingerprint;
    } else {
      seasonIdentity = "standalone";
    }
    const keyParts = ["v2", sourceNamespace || "local", sourceIdentity, seriesIdentity, seasonIdentity];
    const key = keyParts.map(function (part) {
      return encodeURIComponent(part);
    }).join("|");
    let label = title || ovSkipCleanText(payload.title || item.title || "");
    if (isEpisode) {
      if (seasonNumber === 0) {
        label += " · 特别篇";
      } else if (seasonNumber !== null) {
        label += " · 第 " + seasonNumber + " 季";
      } else {
        label += " · 当前季";
      }
    }
    return {
      key: key,
      label: label,
      seasonNumber: seasonNumber
    };
  } catch (_) {
    return {
      key: "",
      label: "",
      seasonNumber: null
    };
  }
}
function ovResolveSkipScope() {
  return ovBuildSkipScope(_ovSkipPlaylistInfo || {});
}
function ovExtractMediaKey() {
  return ovResolveSkipScope().key || "";
}
function ovResetSkipUi() {
  _ovSkipSettings = null;
  _ovSkipMode = "auto";
  ovWriteTime($("ovSkipIntroHour"), $("ovSkipIntroMin"), $("ovSkipIntroSec"), 0);
  ovWriteTime($("ovSkipOutroHour"), $("ovSkipOutroMin"), $("ovSkipOutroSec"), 0);
  ovSyncSkipModeUI();
  const skipButton = $("bSkip");
  if (skipButton) {
    skipButton.classList.remove("lit");
  }
}
function ovScheduleSkipScopeLoad(scope, delay) {
  if (_ovSkipLoadTimer) {
    clearTimeout(_ovSkipLoadTimer);
  }
  const nextScope = scope || ovResolveSkipScope();
  const generation = ++_ovSkipLoadGeneration;
  _ovSkipScope = nextScope;
  _ovSkipMediaKey = nextScope.key || "";
  _ovSkipIntroTriggered = false;
  _ovSkipOutroTriggered = false;
  ovResetSkipUi();
  const display = $("skipMediaKeyDisplay");
  if (display) {
    display.textContent = nextScope.label || "";
    display.title = nextScope.label || "";
  }
  _ovSkipLoadTimer = setTimeout(function () {
    _ovSkipLoadTimer = null;
    ovLoadSkipSettings(nextScope, generation);
  }, Math.max(0, delay || 0));
}
function ovClampSegment(value, max) {
  const digits = String(value || "").replace(/\D/g, "").slice(0, 2);
  if (!digits) {
    return "";
  }
  const n = Math.min(max, parseInt(digits, 10) || 0);
  return String(n).padStart(digits.length, "0");
}
function ovReadTime(hourEl, minEl, secEl) {
  const h = parseInt(hourEl && hourEl.value || "0", 10) || 0;
  const m = parseInt(minEl && minEl.value || "0", 10) || 0;
  const s = Math.min(59, parseInt(secEl && secEl.value || "0", 10) || 0);
  return Math.max(0, h * 3600 + m * 60 + s);
}
function ovWriteTime(hourEl, minEl, secEl, seconds) {
  const total = Math.max(0, parseInt(seconds, 10) || 0);
  const h = Math.floor(total / 3600);
  const remainder = total % 3600;
  if (hourEl) {
    hourEl.value = String(h).padStart(2, "0").slice(-2);
  }
  if (minEl) {
    minEl.value = String(Math.floor(remainder / 60)).padStart(2, "0").slice(-2);
  }
  if (secEl) {
    secEl.value = String(remainder % 60).padStart(2, "0").slice(-2);
  }
}
async function ovLoadSkipSettings(scopeOverride, generationOverride) {
  if (_ovSkipLoadTimer && generationOverride == null) {
    clearTimeout(_ovSkipLoadTimer);
    _ovSkipLoadTimer = null;
  }
  const scope = scopeOverride && typeof scopeOverride === "object" ? scopeOverride : ovResolveSkipScope();
  const generation = typeof generationOverride === "number" ? generationOverride : ++_ovSkipLoadGeneration;
  if (generation !== _ovSkipLoadGeneration) {
    return;
  }
  _ovSkipScope = scope;
  _ovSkipMediaKey = scope.key || "";
  const display = $("skipMediaKeyDisplay");
  if (display) {
    display.textContent = scope.label || "";
    display.title = scope.label || "";
  }
  ovResetSkipUi();
  if (!scope.key) {
    return;
  }
  try {
    const result = await ipcRenderer.invoke("get-skip-settings");
    if (generation !== _ovSkipLoadGeneration || !_ovSkipScope || _ovSkipScope.key !== scope.key) {
      return;
    }
    if (!result || !result.success) {
      return;
    }
    const all = typeof result.data === "string" ? JSON.parse(result.data || "{}") : result.data || {};
    const raw = all && Object.prototype.hasOwnProperty.call(all, scope.key) ? all[scope.key] : null;
    if (raw && typeof raw === "object") {
      const introValue = Number(raw.intro);
      const outroValue = Number(raw.outro);
      _ovSkipSettings = {
        version: 2,
        intro: Number.isFinite(introValue) ? Math.max(0, Math.trunc(introValue)) : 0,
        outro: Number.isFinite(outroValue) ? Math.max(0, Math.trunc(outroValue)) : 0,
        mode: raw.mode === "prompt" ? "prompt" : "auto"
      };
      _ovSkipMode = _ovSkipSettings.mode;
      ovWriteTime($("ovSkipIntroHour"), $("ovSkipIntroMin"), $("ovSkipIntroSec"), _ovSkipSettings.intro);
      ovWriteTime($("ovSkipOutroHour"), $("ovSkipOutroMin"), $("ovSkipOutroSec"), _ovSkipSettings.outro);
      ovSyncSkipModeUI();
    }
  } catch (_) {
    if (generation === _ovSkipLoadGeneration && _ovSkipScope && _ovSkipScope.key === scope.key) {
      ovResetSkipUi();
    }
  }
  if (generation !== _ovSkipLoadGeneration || !_ovSkipScope || _ovSkipScope.key !== scope.key) {
    return;
  }
  const skipButton = $("bSkip");
  if (skipButton) {
    skipButton.classList.toggle("lit", !!_ovSkipSettings && (!!(_ovSkipSettings.intro > 0) || !!(_ovSkipSettings.outro > 0)));
  }
}
function ovSaveSkipSettings() {
  const scope = _ovSkipScope && _ovSkipScope.key ? _ovSkipScope : ovResolveSkipScope();
  const key = scope.key || "";
  if (!key) {
    return Promise.resolve(false);
  }
  if (_ovSkipLoadTimer) {
    clearTimeout(_ovSkipLoadTimer);
    _ovSkipLoadTimer = null;
  }
  ++_ovSkipLoadGeneration;
  const intro = ovReadTime($("ovSkipIntroHour"), $("ovSkipIntroMin"), $("ovSkipIntroSec"));
  const outro = ovReadTime($("ovSkipOutroHour"), $("ovSkipOutroMin"), $("ovSkipOutroSec"));
  const settings = {
    version: 2,
    intro: intro,
    outro: outro,
    mode: _ovSkipMode
  };
  _ovSkipSaveQueue = _ovSkipSaveQueue.catch(function () {
    return false;
  }).then(async function () {
    try {
      const result = await ipcRenderer.invoke("save-skip-settings", key, settings);
      const saved = result === true || result && result.success;
      if (saved && _ovSkipScope && _ovSkipScope.key === key) {
        _ovSkipSettings = Object.assign({}, settings);
        _ovSkipMediaKey = key;
        _ovSkipIntroTriggered = false;
        _ovSkipOutroTriggered = false;
        const skipButton = $("bSkip");
        if (skipButton) {
          skipButton.classList.toggle("lit", intro > 0 || outro > 0);
        }
      }
      return saved;
    } catch (_) {
      return false;
    }
  });
  return _ovSkipSaveQueue;
}
function ovSyncSkipModeUI() {
  var a = $("skipModeAuto");
  var p = $("skipModePrompt");
  if (a) {
    a.classList.toggle("active", _ovSkipMode === "auto");
  }
  if (p) {
    p.classList.toggle("active", _ovSkipMode === "prompt");
  }
}
$("skipModeAuto").addEventListener("click", function () {
  _ovSkipMode = "auto";
  ovSyncSkipModeUI();
  ovSaveSkipSettings();
});
$("skipModePrompt").addEventListener("click", function () {
  _ovSkipMode = "prompt";
  ovSyncSkipModeUI();
  ovSaveSkipSettings();
});
async function ovGetPrecisePlaybackTime() {
  let position = Number.isFinite(_ovSkipPosition) ? _ovSkipPosition : 0;
  let duration = Number.isFinite(_ovSkipDuration) ? _ovSkipDuration : 0;
  let positionKnown = _ovSkipProgressSeen && Number.isFinite(_ovSkipPosition);
  let durationKnown = _ovSkipProgressSeen && Number.isFinite(_ovSkipDuration) && _ovSkipDuration > 0;
  try {
    const values = await Promise.all([ipcRenderer.invoke("mpv-get-property", "time-pos"), ipcRenderer.invoke("mpv-get-property", "duration")]);
    if (typeof values[0] === "number" && Number.isFinite(values[0])) {
      position = values[0];
      positionKnown = true;
    }
    if (typeof values[1] === "number" && Number.isFinite(values[1]) && values[1] > 0) {
      duration = values[1];
      durationKnown = true;
    }
  } catch (_) {}
  return {
    position: Math.max(0, position),
    duration: Math.max(0, duration),
    positionKnown: positionKnown,
    durationKnown: durationKnown
  };
}
async function ovMarkCurrentSkipPoint(kind, button) {
  if (button) {
    button.disabled = true;
  }
  try {
    const scope = _ovSkipScope && _ovSkipScope.key ? _ovSkipScope : ovResolveSkipScope();
    if (!scope.key) {
      showOverlayToast("当前播放列表缺少可验证的季级身份，无法保存", 2600);
      return;
    }
    const scopeKey = scope.key;
    _ovSkipScope = scope;
    _ovSkipMediaKey = scope.key;
    const snapshot = await ovGetPrecisePlaybackTime();
    const liveScope = ovResolveSkipScope();
    if (!_ovSkipScope || _ovSkipScope.key !== scopeKey || liveScope.key !== scopeKey) {
      showOverlayToast("播放内容已切换，请在当前剧集重新标记", 2400);
      return;
    }
    if (!snapshot.positionKnown) {
      showOverlayToast("暂时无法读取当前播放位置", 2200);
      return;
    }
    let seconds = 0;
    if (kind === "intro") {
      seconds = Math.max(0, Math.round(snapshot.position));
      ovWriteTime($("ovSkipIntroHour"), $("ovSkipIntroMin"), $("ovSkipIntroSec"), seconds);
    } else {
      if (!snapshot.durationKnown || snapshot.position > snapshot.duration + 1) {
        showOverlayToast("暂时无法读取视频总时长，不能标记片尾", 2400);
        return;
      }
      seconds = Math.max(0, Math.round(snapshot.duration - snapshot.position));
      ovWriteTime($("ovSkipOutroHour"), $("ovSkipOutroMin"), $("ovSkipOutroSec"), seconds);
    }
    const saved = await ovSaveSkipSettings();
    const savedScope = ovResolveSkipScope();
    if (!_ovSkipScope || _ovSkipScope.key !== scopeKey || savedScope.key !== scopeKey) {
      showOverlayToast("播放内容已切换；标记已保存到切换前的季", 2400);
      return;
    }
    if (saved) {
      showOverlayToast((kind === "intro" ? "片头结束点" : "片尾起始点") + "已标记：" + _fmtTime(snapshot.position), 2200);
    } else {
      showOverlayToast("片头片尾设置保存失败", 2400);
    }
  } finally {
    if (button) {
      button.disabled = false;
    }
  }
}
const _ovMarkIntroButton = $("skipMarkIntroCurrent");
const _ovMarkOutroButton = $("skipMarkOutroCurrent");
if (_ovMarkIntroButton) {
  _ovMarkIntroButton.addEventListener("click", function () {
    ovMarkCurrentSkipPoint("intro", _ovMarkIntroButton);
  });
}
if (_ovMarkOutroButton) {
  _ovMarkOutroButton.addEventListener("click", function () {
    ovMarkCurrentSkipPoint("outro", _ovMarkOutroButton);
  });
}
function ovEnsureSkipInputFocus(input, shouldSelect) {
  if (!input) {
    return;
  }
  _overlayAcquireKeyboard(input, shouldSelect);
}
function ovBindSkipInput(input, opts) {
  if (!input) {
    return;
  }
  const prev = opts.prev || null;
  const next = opts.next || null;
  input.addEventListener("mousedown", e => {
    e.stopPropagation();
    ovEnsureSkipInputFocus(input, true);
  });
  input.addEventListener("blur", () => {
    if (!input.value) {
      input.value = "00";
    }
    ovSaveSkipSettings();
  });
  input.addEventListener("input", () => {
    const max = input.dataset.role === "sec" ? 59 : input.dataset.role === "min" ? 99 : 99;
    const cleaned = ovClampSegment(input.value, max);
    if (input.value !== cleaned) {
      input.value = cleaned;
    }
    if (cleaned.length >= 2 && next) {
      ovEnsureSkipInputFocus(next, false);
    }
  });
  input.addEventListener("keydown", e => {
    const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter", "Home", "End"];
    if (!allowed.includes(e.key) && !/^\d$/.test(e.key)) {
      e.preventDefault();
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      input.blur();
      return;
    }
    if (e.key === "Backspace" && !input.value && prev) {
      e.preventDefault();
      ovEnsureSkipInputFocus(prev, true);
    }
  });
}
ovBindSkipInput($("ovSkipIntroHour"), {
  next: $("ovSkipIntroMin")
});
ovBindSkipInput($("ovSkipIntroMin"), {
  prev: $("ovSkipIntroHour"),
  next: $("ovSkipIntroSec")
});
ovBindSkipInput($("ovSkipIntroSec"), {
  prev: $("ovSkipIntroMin")
});
ovBindSkipInput($("ovSkipOutroHour"), {
  next: $("ovSkipOutroMin")
});
ovBindSkipInput($("ovSkipOutroMin"), {
  prev: $("ovSkipOutroHour"),
  next: $("ovSkipOutroSec")
});
ovBindSkipInput($("ovSkipOutroSec"), {
  prev: $("ovSkipOutroMin")
});
function ovCheckAutoSkip(position, duration) {
  if (!_ovSkipSettings || duration <= 0) {
    return;
  }
  var isPromptMode = _ovSkipMode === "prompt";
  /* Intro skip */
  if (_ovSkipSettings.intro > 0 && !_ovSkipIntroTriggered) {
    if (position >= 0.5 && position < _ovSkipSettings.intro) {
      _ovSkipIntroTriggered = true;
      if (isPromptMode) {
        showSkipPrompt("intro", _ovSkipSettings.intro);
      } else {
        _kopCoalescedSeek(_ovSkipSettings.intro); /* [批次5-A] 统一经合并窗收口 */
        showOverlayToast("已跳过片头");
      }
    } else if (position >= _ovSkipSettings.intro) {
      _ovSkipIntroTriggered = true;
    }
  }
  /* Outro skip → next episode (5s countdown instead of instant skip) */
  if (_ovSkipSettings.outro > 0 && !_ovSkipOutroTriggered) {
    var outroStart = duration - _ovSkipSettings.outro;
    if (outroStart > 0 && position >= outroStart && position < duration - 2) {
      _ovSkipOutroTriggered = true;
      if (isPromptMode) {
        var hasNextP = S.epIdx < S.epCount - 1;
        showSkipPrompt("outro", hasNextP ? -1 : duration - 1);
        if (hasNextP) {
          $("skipPromptBtn").onclick = function () {
            hideSkipPrompt();
            _nextEpStartCountdown("outro-prompt");
          };
        }
      } else {
        var hasNext = S.epIdx < S.epCount - 1;
        if (hasNext) {
          _nextEpStartCountdown("outro-auto");
        } else {
          _kopCoalescedSeek(duration - 1); /* [批次5-A] 统一经合并窗收口 */
          showOverlayToast("已跳过片尾");
        }
      }
    }
  }
}

/* ================================================================
   进度条 — seek(点击+拖动) / 播放暂停 / 倍速。消费 mpv-progress-update(500ms);
   拖动用 setPointerCapture + window._seekDragging 锁 hover 防穿透中断(见 checkHoverState 守卫)。
   声明置于 mpv-progress-update handler 之前, 保证 handler 同步逻辑可用。
   ================================================================ */
var _progressDuration = 0;
var _progressBuffered = 0;
var _progressBufferedRanges = null; /* [批次4·缓冲条真段 20260712] mpv-progress-update.bufferedRanges 快照 */
window._seekDragging = false;
var SPEED_CYCLE = [0.5, 0.75, 1, 1.25, 1.5, 2];
var _currentSpeed = 1;
function _fmtTime(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  var h = Math.floor(sec / 3600);
  var m = Math.floor(sec % 3600 / 60);
  var s = sec % 60;
  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }
  if (h > 0) {
    return h + ":" + pad(m) + ":" + pad(s);
  }
  return m + ":" + pad(s);
}
function _progFrac(e) {
  var trk = $("progressTrack");
  if (!trk) {
    return 0;
  }
  var r = trk.getBoundingClientRect();
  if (r.width <= 0) {
    return 0;
  }
  return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
}
/* 将 Rust 的多段缓存真值和旧载荷标量统一收敛为“当前位置之后”的可见缓存段。
   已播区不再依赖覆盖顺序遮住缓存；未来离散段仍按原时间位置保留，绝不扩大最小宽度或伪造缓存量。 */
function _progVisibleBufferedRanges(ranges, buffered, pos, dur) {
  var total = Number(dur);
  if (!Number.isFinite(total) || total <= 0) {
    return [];
  }
  var current = Number(pos);
  if (!Number.isFinite(current)) {
    current = 0;
  }
  current = Math.max(0, Math.min(total, current));
  var hasRanges = Array.isArray(ranges) && ranges.length > 0;
  var source = hasRanges ? ranges : [{
    start: current,
    end: buffered
  }];
  var visible = [];
  for (var i = 0; i < source.length; i++) {
    var range = source[i] || {};
    var rawStart = Number(range.start);
    var rawEnd = Number(range.end);
    if (!Number.isFinite(rawEnd)) {
      continue;
    }
    if (!Number.isFinite(rawStart)) {
      rawStart = 0;
    }
    var start = Math.max(current, Math.max(0, Math.min(total, rawStart)));
    var end = Math.max(0, Math.min(total, rawEnd));
    if (end > start) {
      visible.push({
        start: start,
        end: end
      });
    }
  }
  return visible;
}
function _progRender(frac, pos, dur) {
  var pct = (frac * 100).toFixed(3) + "%";
  var buffer = $("progressBuffer");
  if (buffer) {
    var visibleRanges = _progVisibleBufferedRanges(_progressBufferedRanges, _progressBuffered, pos, dur);
    while (buffer.children.length > visibleRanges.length) {
      buffer.removeChild(buffer.lastChild);
    }
    while (buffer.children.length < visibleRanges.length) {
      var segment = document.createElement("div");
      segment.className = "buf-seg";
      buffer.appendChild(segment);
    }
    for (var i = 0; i < visibleRanges.length; i++) {
      var visible = visibleRanges[i];
      var segmentEl = buffer.children[i];
      segmentEl.style.left = (visible.start / dur * 100).toFixed(3) + "%";
      segmentEl.style.width = ((visible.end - visible.start) / dur * 100).toFixed(3) + "%";
    }
  }
  var fill = $("progressFill");
  if (fill) {
    fill.style.width = pct;
  }
  var hnd = $("progressHandle");
  if (hnd) {
    hnd.style.left = pct;
  }
  var tl = $("progressTimeLeft");
  if (tl) {
    tl.textContent = _fmtTime(pos);
  }
  var tr = $("progressTimeRight");
  if (tr) {
    tr.textContent = _fmtTime(dur);
  }
}
function _progTip(frac) {
  var tip = $("progressTooltip");
  if (!tip) {
    return;
  }
  tip.style.left = (frac * 100).toFixed(3) + "%";
  tip.textContent = _fmtTime(frac * _progressDuration);
}
/* [批次4·⑯ 20260712 / perf-B5 20260725 实测订正] seek 回流帧过滤窗。
   原机制: 松手 seek 后 ≤1.2s 内到达的 mpv-progress-update 常携带 seek 前旧位置(事件在途/
   解复用未落定) → 已播条先跳回旧点再跳目标 = 肉眼可见的回跳闪烁。记录目标位置+时刻,
   窗口内"远离目标(>2.5s)"的陈旧帧跳过渲染(纯视觉过滤, 自动跳过/倒计时等功能逻辑仍消费
   原始 position, 零耦合); 首个落到目标附近的帧即恢复正常渲染。

   ❗原实现把窗口写死成 1200ms, 该常数**小于真实 seek 时长**, 是"进度条倒退"的确切成因:
     本机受控实测(真实 mpv v0.41.0-259, 走产品 /video 代理, 同一 .ts):
       命中直链缓存 seek→playback-restart = 2482 / 2507 / 2982 ms;
       未命中                            = 4999 / 5552 / 5827 ms。
     即从第 1.2 秒起过滤失效, 而 seek 尚未完成 → 携带旧位置的陈旧帧恢复渲染 →
     已播条**跳回旧位置**并停留 1.3~4.6 秒, 直到 seek 真正完成才跳到目标。
     (CD2 seek 实测 0.55~2.44s, 多数落在 1.2s 窗内, 所以同一缺陷在 CD2 上几乎不可见。)
   订正: 窗口边界改用**事务真值**而非魔数 —— 见下方 _kopSeekInFlight。
   1200ms 仅保留为"用户松手 → mpv seek 事件到达"这段空隙的起始覆盖, 之后由事件真值接管。 */
var _kopSeekEchoTarget = -1;
var _kopSeekEchoAt = 0;
/* [perf-B5 20260725] seek 事务在途 —— 进度条回流帧过滤的单一事实源:
   事务未落定前, 陈旧帧一律不得渲染。
   边界取 mpv 事件真值: `seek` 事件开启 → `playback-restart`(首帧已出)关闭;
   会话结束/换媒体由下方统一复位行对称清零, 不会悬挂。 */
var _kopSeekInFlight = false;
function _kopNoteSeekEvent() {
  _kopSeekInFlight = true;
}
function _kopNoteSeekSettled() {
  _kopSeekInFlight = false;
  _kopSeekEchoTarget = -1; /* 事务落定 → 回流过滤目标同步复位, 杜绝窗口过期后的残留 */
}
/* [批次5-A 20260720] seek 合并窗(leading+trailing 混合): 单次点击零延迟直发(与改前逐帧一致);
   300ms 内的连续点击/连点风暴只保留最后目标、窗口尾沿单发一条 —— 频繁点进度条不再对上游
   形成"每击一条 Range 风暴"。全部 seek 入口(进度条/章节/跳片头尾)统一经此收口。 */
var _kopSeekSendLastAt = 0;
var _kopSeekSendTimer = null;
var _kopSeekSendPending = -1;
function _kopSeekDispatch(t) {
  _kopSeekSendLastAt = Date.now();
  ipcRenderer.invoke("mpv-seek", t).catch(function () {});
}
function _kopCoalescedSeek(t) {
  if (typeof t !== "number" || !isFinite(t) || t < 0) {
    return;
  }
  var now = Date.now();
  if (!_kopSeekSendTimer && now - _kopSeekSendLastAt >= 300) {
    _kopSeekDispatch(t); /* leading: 首击零延迟 */
    return;
  }
  _kopSeekSendPending = t; /* trailing: 风暴期只留最新目标 */
  if (_kopSeekSendTimer) {
    clearTimeout(_kopSeekSendTimer);
  }
  _kopSeekSendTimer = setTimeout(function () {
    _kopSeekSendTimer = null;
    var p = _kopSeekSendPending;
    _kopSeekSendPending = -1;
    if (p >= 0) {
      _kopSeekDispatch(p);
    }
  }, 300);
}
function _progSeek(frac) {
  if (_progressDuration <= 0) {
    return;
  }
  var _seekTgt = frac * _progressDuration;
  _kopSeekEchoTarget = _seekTgt;
  _kopSeekEchoAt = Date.now();
  _kopCoalescedSeek(_seekTgt);
}
/* ================================================================
   [iso2-B4 20260714] 章节 + 原盘标题 —— mpv-chapters-sync 驱动
   数据源: Rust 事件桥观察 chapter-list/chapter → 独立事件(不经 mpv-event 白名单, B7.1 零触碰)。
   UI: #progressChapters 刻度(pointer-events:none, 不碰既有拖动/点击) + bChap 按钮(有章节才显示)
       + pChap 弹窗(章节列表; 远程原盘会话追加"原盘标题"区, 本地 bd:// 无会话则该区隐藏)。
   复位: reset-ready 与 playlist-updated 换媒体门各挂一行 _chapReset(纯增量, 不动 H-1/H-2 原行)。
   ================================================================ */
var _chapList = []; /* [{time, title}] — mpv chapter-list 原样 */
var _chapCurrent = -1;
var _chapTicksPending = false; /* 章节先于 duration 到达 → 等 progress 处理器补渲 */
function _chapReset() {
  _chapList = [];
  _chapCurrent = -1;
  _chapTicksPending = false;
  _chapDiscMultiTitle = false; /* [disclang-20260926] 换媒体: 原盘多标题标记随章节一并复位(回拉后重判) */
  _chapDiscSyncSeq++;
  try {
    var _tk = $("progressChapters");
    if (_tk) {
      _tk.innerHTML = "";
    }
  } catch (e) {}
  try {
    var _b = $("bChap");
    if (_b) {
      _b.style.display = "none";
    }
  } catch (e) {}
  try {
    if (currentPopup === "pChap") {
      closeAll();
    }
  } catch (e) {}
}
var _chapRepullSeq = 0; /* 陈旧回拉丢弃(快速连切时旧回包不得覆盖新状态) */
function _chapRepull() {
  /* [iso2-fix2 20260714] 换媒体复位后的一次性回拉: mpv 的 chapter-list 属性变更事件在
     file-loaded 时刻即已到达(mpv-start 于 file-loaded 才 resolve, playlist 推送与换媒体门必然
     更晚)—— 复位会把先到的新章节抹掉, 且属性此后不再变化、事件不会重发 → 章节 UI 整集缺席。
     回拉当前属性值重建: 时序上永远拿到"新媒体"的列表(此刻 mpv 已在新文件上)。 */
  var seq = ++_chapRepullSeq;
  try {
    ipcRenderer.invoke("mpv-get-property", "chapter-list").then(function (list) {
      if (seq !== _chapRepullSeq) {
        return;
      }
      _chapList = Array.isArray(list) ? list : [];
      _chapRenderTicks();
      _chapSyncButton();
      if (currentPopup === "pChap") {
        _chapBuildMenu();
      }
    }).catch(function () {});
    ipcRenderer.invoke("mpv-get-property", "chapter").then(function (cur) {
      if (seq !== _chapRepullSeq) {
        return;
      }
      if (typeof cur === "number") {
        _chapCurrent = cur;
        if (currentPopup === "pChap") {
          _chapBuildMenu();
        }
      }
    }).catch(function () {});
  } catch (e) {}
}
function _chapRenderTicks() {
  var tk = $("progressChapters");
  if (!tk) {
    return;
  }
  if (!_chapList.length || !(_progressDuration > 0)) {
    tk.innerHTML = "";
    _chapTicksPending = _chapList.length > 0;
    return;
  }
  _chapTicksPending = false;
  var html = "";
  for (var i = 0; i < _chapList.length; i++) {
    var t = +(_chapList[i] || {}).time || 0;
    if (t <= 0.5 || t >= _progressDuration - 0.5) {
      continue;
    } /* 头尾刻度无意义 */
    html += "<div class=\"chap-tick\" style=\"left:" + (t / _progressDuration * 100).toFixed(3) + "%\"></div>";
  }
  tk.innerHTML = html;
}
/* [disclang-20260926 用户拍板] 原盘有多个标题时章节键同样显示: 原仅"章节 >1"才显示, 而原盘标题面板就在章节面板里 →
   当前标题只有 0-1 个章节时整张盘的标题切换入口不可达。原盘信息随每次同步现取(非原盘 → false)。 */
var _chapDiscMultiTitle = false;
var _chapDiscSyncSeq = 0;
function _chapSyncButton() {
  var b = $("bChap");
  if (!b) {
    return;
  }
  b.style.display = _chapList.length > 1 || _chapDiscMultiTitle ? "" : "none";
  var seq = ++_chapDiscSyncSeq;
  _kopDiscInfo().then(function (disc) {
    if (seq !== _chapDiscSyncSeq) {
      return;
    }
    _chapDiscMultiTitle = !!disc && !!(disc.titles.length > 1);
    b.style.display = _chapList.length > 1 || _chapDiscMultiTitle ? "" : "none";
  });
}
function _chapEsc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}
function _chapBuildMenu() {
  var list = $("chapMenuList");
  if (!list) {
    return;
  }
  var html = "";
  for (var i = 0; i < _chapList.length; i++) {
    var c = _chapList[i] || {};
    var nm = c.title && String(c.title).trim() || "章节 " + (i + 1);
    html += "<div class=\"sub-menu-item chap-item\" data-chap=\"" + i + "\"><span class=\"sub-menu-check\">" + (i === _chapCurrent ? "✓" : "") + "</span><span class=\"sub-menu-text\">" + _chapEsc(nm) + "</span><span class=\"chap-time\">" + _fmtTime(+c.time || 0) + "</span></div>";
  }
  list.innerHTML = html || "<div class=\"sub-menu-item\" style=\"opacity:.5;pointer-events:none\"><span class=\"sub-menu-text\">无章节</span></div>";
  /* 原盘标题区(仅远程原盘会话; disc-list-titles 无会话时 success:false → 区块隐藏) */
  var tSec = $("chapTitleSection");
  var tList = $("chapTitleList");
  var tSep = $("chapTitleSep");
  if (!tSec || !tList) {
    return;
  }
  ipcRenderer.invoke("disc-list-titles").then(function (r) {
    if (!r || !r.success || !Array.isArray(r.titles) || !(r.titles.length > 1)) {
      tSec.style.display = "none";
      if (tSep) {
        tSep.style.display = "none";
      }
      tList.innerHTML = "";
      return;
    }
    var token = String(r.token || "");
    var h = "";
    for (var i = 0; i < r.titles.length; i++) {
      var t = r.titles[i] || {};
      var mins = Math.round((+t.durationSecs || 0) / 60);
      /* [disclang-20260926] ✓ 标在当前在播标题(Rust 按 mpv 在播 EDL 解析 currentIndex; 原恒标主标题) */
      h += "<div class=\"sub-menu-item chap-title-item\" data-title=\"" + (parseInt(t.index, 10) || 0) + "\" data-token=\"" + _chapEsc(token) + "\"><span class=\"sub-menu-check\">" + ((parseInt(t.index, 10) || 0) === r.currentIndex ? "✓" : "") + "</span><span class=\"sub-menu-text\">" + _chapEsc(t.name || "") + "</span><span class=\"chap-time\">" + mins + "分钟 · " + (parseInt(t.chapterCount, 10) || 0) + "章</span></div>";
    }
    tList.innerHTML = h;
    tSec.style.display = "";
    if (tSep) {
      tSep.style.display = "";
    }
  }).catch(function () {
    try {
      tSec.style.display = "none";
      if (tSep) {
        tSep.style.display = "none";
      }
    } catch (e) {}
  });
}
ipcRenderer.on("mpv-chapters-sync", function (event, data) {
  if (!data) {
    return;
  }
  if (Object.prototype.hasOwnProperty.call(data, "list")) {
    _chapList = Array.isArray(data.list) ? data.list : [];
    _chapRenderTicks();
    _chapSyncButton();
    if (currentPopup === "pChap") {
      _chapBuildMenu();
    }
  }
  if (typeof data.current === "number") {
    _chapCurrent = data.current;
    if (currentPopup === "pChap") {
      _chapBuildMenu();
    }
  }
});
(function _chapWireMenu() {
  var list = $("chapMenuList");
  if (list) {
    list.addEventListener("click", function (ev) {
      var it = ev.target && ev.target.closest ? ev.target.closest(".chap-item") : null;
      if (!it) {
        return;
      }
      var idx = parseInt(it.getAttribute("data-chap"), 10);
      if (!(idx >= 0) || !(idx < _chapList.length)) {
        return;
      }
      var t = +(_chapList[idx] || {}).time || 0;
      _kopCoalescedSeek(t); /* [批次5-A] 统一经合并窗收口(连点章节只落最后一个目标) */
      closeAll();
    });
  }
  var tList = $("chapTitleList");
  if (tList) {
    tList.addEventListener("click", function (ev) {
      var it = ev.target && ev.target.closest ? ev.target.closest(".chap-title-item") : null;
      if (!it) {
        return;
      }
      var idx = parseInt(it.getAttribute("data-title"), 10);
      var token = it.getAttribute("data-token") || "";
      if (!(idx >= 0) || !token) {
        return;
      }
      closeAll();
      /* 标题切换: Rust 生成该标题的 mpv 目标([dvdcat-20260926] 蓝光 EDL / DVD 的 mpv 版 ffconcat)/章节 → 走既有
         mpv-load-file 全链路(临界区/选项复位); 章节经 opts.discChaptersFile 由 per-load ⑧ 注入。失败仅打点, 当前播放不中断。 */
      ipcRenderer.invoke("disc-select-title", token, idx).then(function (r) {
        if (!r || !r.success || !r.mpvPath) {
          throw new Error(r && r.error || "标题切换失败");
        }
        return ipcRenderer.invoke("mpv-load-file", r.mpvPath, {
          discChaptersFile: r.chaptersFile || ""
        });
      }).catch(function (e) {
        try {
          console.warn("[iso2-B4] 原盘标题切换失败:", e && (e.message || e));
        } catch (e2) {}
      });
    });
  }
})();
/* ================================================================
   [批次E·req4] 进度条缩略图 (雪碧图预生成 → hover 读盘 base64 预览)
   懒触发: 首次 hover 该媒体才后台预生成, 避免与播放争云盘带宽。
   ================================================================ */
var _spriteHeaders = []; /* 当前媒体云盘鉴权头, 由 playlist-updated 捕获 */
var _thumbCache = {}; /* cacheKey@bucket → dataURL, 避免重复查询 */
var _thumbTimer = null;
var _thumbReqSeq = 0;
var _spriteGenInFlight = null; /* 全覆盖层最多一个 {id,cacheKey,cancelRequested} 按需任务 */
var _spriteGenTaskSeq = 0;
var _thumbHoverActive = false; /* 离开进度条后，任何在途查询/生成都不得复活预览 */
var _thumbLastFrac = 0;
var _SPRITE_INTERVAL = 5; /* 缩略图采样间隔(秒), 须与后端 sprite_gen.rs DEFAULT_INTERVAL_SECONDS 一致 */
var _tpManifest = {}; /* [Trickplay] embyId → 已解析 manifest 对象; 命中即零延迟出图 */
var _tpDisabled = {}; /* [Trickplay] embyId → true: 该 item 无 trickplay/拉取失败, 回退 ffmpeg */
var _plexDisabled = {}; /* [Plex] partId → true: 无 BIF/拉取失败, 回退 ffmpeg */
function _currentSpriteKey() {
  var item = S.playlist && S.playlist[S.epIdx] || {};
  var srcUrl = item.url || item.path || "";
  var cacheKey = item.embyId || item.cloudPath || srcUrl;
  return {
    srcUrl: srcUrl,
    cacheKey: cacheKey
  };
}
function _progThumbHide() {
  /* [GPU-B11-D 2026-06-12] 竞态修复 — 原实现只 remove('show'): 离开进度条后,
     最后一次 pointermove 排队的 200ms 定时器/在途 IPC 回调仍会 add('show') 复活缩略图
     (seq 检查只防乱序, 不防"已离开")。升级三步: 清定时器 + 递增 _thumbReqSeq 作废全部
     在途回调 (sprite/plex/trickplay 三路径统一尊重 seq) + 隐藏。 */
  _thumbHoverActive = false;
  if (_thumbTimer) {
    clearTimeout(_thumbTimer);
    _thumbTimer = null;
  }
  _thumbReqSeq++;
  if (_spriteGenInFlight) {
    _spriteGenInFlight.cancelRequested = true;
  }
  /* 真取消：后端推进取消代并在 50ms 轮询内 kill 当前 FFmpeg，而非仅把预览 DOM 隐藏。 */
  ipcRenderer.invoke("cancel-sprite-generation").catch(function () {});
  var box = $("progressThumb");
  if (box) {
    box.classList.remove("show");
  }
}
/* [Trickplay] 解析 Jellyfin/Emby 的 item.Trickplay manifest → {cols,rows,interval(ms),width,height,count,tileParam,mediaSourceId} */
function _tpParseManifest(item) {
  if (!item || !item.Trickplay || typeof item.Trickplay !== "object") {
    return null;
  }
  var tp = item.Trickplay; /* { mediaSourceId: { widthStr: TrickplayInfo } } */
  var msKeys = Object.keys(tp);
  for (var i = 0; i < msKeys.length; i++) {
    var byWidth = tp[msKeys[i]];
    if (!byWidth || typeof byWidth !== "object") {
      continue;
    }
    var wKeys = Object.keys(byWidth);
    if (!wKeys.length) {
      continue;
    }
    wKeys.sort(function (a, b) {
      return (parseInt(b, 10) || 0) - (parseInt(a, 10) || 0);
    }); /* 取最大宽度=最清晰 */
    var info = byWidth[wKeys[0]];
    if (info && info.Interval > 0 && info.Width > 0 && info.Height > 0 && info.TileWidth > 0 && info.TileHeight > 0) {
      return {
        mediaSourceId: msKeys[i],
        width: info.Width,
        height: info.Height,
        cols: info.TileWidth,
        rows: info.TileHeight,
        /* TileWidth/Height = 每瓦片网格的列数/行数 */
        interval: info.Interval,
        /* 毫秒 */
        count: info.ThumbnailCount || 0,
        tileParam: parseInt(wKeys[0], 10) || info.Width
      };
    }
  }
  return null;
}
/* [Trickplay] 懒拉 item 详情解析 manifest; 成功存 _tpManifest[embyId], 失败/无则 _tpDisabled[embyId]=true 回退 ffmpeg */
function _tpFetchManifest(embyId) {
  if (!S.serverUrl || !S.token || !embyId) {
    _tpDisabled[embyId] = true;
    return;
  }
  var base = String(S.serverUrl).replace(/\/+$/, "");
  var path = S.userId ? "/Users/" + encodeURIComponent(S.userId) + "/Items/" + encodeURIComponent(embyId) : "/Items/" + encodeURIComponent(embyId);
  var url = base + path + "?Fields=Trickplay&api_key=" + encodeURIComponent(S.token);
  /* [jf12auth-20260926 用户拍板·底层根治] Jellyfin 12 只认 Authorization 头或 ApiKey(api_key / X-Emby-Token 被忽略); 覆盖层窗口
     没有连接注册表, 以本会话 serverType 判定, 经 ipc-shim 唯一构造点补 ApiKey。Emby 地址逐字不变。 */
  if (S.serverType === "jellyfin" && typeof window.pwJellyfinApiKeyUrl === "function") {
    url = window.pwJellyfinApiKeyUrl(url, S.token);
  }
  var fetchFn = window.pwServerFetch || fetch;
  /* [mpvfix4-Z3 20260709] manifest 拉取补超时(照 B6.2 AbortSignal 范式): 原裸 fetch 无超时, TCP 建连后对端
     停摆 → promise 永不 settle → _progTrickplay 的 'pending' 永久接管 = 该媒体整段只有时间气泡无图且不回退
     ffmpeg。10s 无响应 → reject → 既有 catch 置 _tpDisabled → 下次 hover 落 ffmpeg 兜底。 */
  fetchFn(url, {
    headers: {
      "X-Emby-Token": S.token
    },
    signal: AbortSignal.timeout(10000)
  }).then(function (resp) {
    if (!resp || !resp.ok) {
      throw new Error("http " + (resp && resp.status));
    }
    return resp.json();
  }).then(function (item) {
    var m = _tpParseManifest(item);
    if (m) {
      _tpManifest[embyId] = m;
    } else {
      _tpDisabled[embyId] = true;
    }
  }).catch(function () {
    _tpDisabled[embyId] = true;
  });
}
/* [Trickplay] 渲染当前时刻服务端缩略图; 返回 true=trickplay 接管(不走 ffmpeg), false=请走 ffmpeg */
function _progTrickplay(frac, embyId) {
  var box = $("progressThumb");
  if (!box) {
    return false;
  }
  if (_tpDisabled[embyId]) {
    return false;
  } /* 无 trickplay → 交给 ffmpeg */
  var m = _tpManifest[embyId];
  if (m === "pending") {
    return true;
  } /* manifest 拉取中, 接管但本次暂无图 */
  if (!m) {
    _tpManifest[embyId] = "pending";
    _tpFetchManifest(embyId);
    return true;
  } /* 首次懒拉 */
  var t = frac * _progressDuration; /* 秒 */
  var thumbIdx = Math.floor(t * 1000 / m.interval);
  if (thumbIdx < 0) {
    thumbIdx = 0;
  }
  if (m.count > 0 && thumbIdx > m.count - 1) {
    thumbIdx = m.count - 1;
  }
  var per = m.cols * m.rows;
  var tileIdx = Math.floor(thumbIdx / per);
  var inTile = thumbIdx % per;
  var col = inTile % m.cols;
  var row = Math.floor(inTile / m.cols);
  var base = String(S.serverUrl).replace(/\/+$/, "");
  var tileUrl = base + "/Videos/" + encodeURIComponent(embyId) + "/Trickplay/" + m.tileParam + "/" + tileIdx + ".jpg?api_key=" + encodeURIComponent(S.token);
  /* [jf12auth-20260926] Trickplay 控制器整类需认证, 图块由 CSS 背景直载(无法带头) → Jellyfin 同样补 ApiKey */
  if (S.serverType === "jellyfin" && typeof window.pwJellyfinApiKeyUrl === "function") {
    tileUrl = window.pwJellyfinApiKeyUrl(tileUrl, S.token);
  }
  var tile = $("progressThumbTile");
  if (tile) {
    var bw = box.clientWidth || 168;
    var bh = box.clientHeight || 94;
    tile.style.backgroundImage = "url(\"" + tileUrl.replace(/"/g, "%22") + "\")";
    tile.style.backgroundSize = m.cols * bw + "px " + m.rows * bh + "px"; /* 整张雪碧图放大 → 单格填满盒 */
    tile.style.backgroundPosition = -col * bw + "px " + -row * bh + "px";
  }
  box.classList.add("tp-mode");
  box.classList.add("show");
  return true;
}
/* [Plex 预览图] 调后端 plex-query-frame 取 BIF 单帧(整图 base64); 失败置 _plexDisabled[partId] → 下次 hover 回退 ffmpeg */
function _progPlex(frac, item) {
  var box = $("progressThumb");
  if (!box) {
    return;
  }
  var partId = item.plexPartId || "";
  var t = frac * _progressDuration;
  var ck = "plex@" + partId + "@" + Math.floor(t); /* 秒级桶缓存 */
  var img = $("progressThumbImg");
  if (_thumbCache[ck]) {
    if (img) {
      img.src = _thumbCache[ck];
    }
    box.classList.add("show");
    return;
  }
  var seq = ++_thumbReqSeq;
  if (_thumbTimer) {
    clearTimeout(_thumbTimer);
  }
  _thumbTimer = setTimeout(function () {
    ipcRenderer.invoke("plex-query-frame", {
      serverUrl: S.serverUrl,
      token: S.token,
      partId: partId,
      timeMs: Math.round(t * 1000),
      cacheKey: item.plexRatingKey || partId
    }).then(function (r) {
      if (seq !== _thumbReqSeq) {
        return;
      }
      if (r && r.found && r.base64) {
        var data = "data:image/jpeg;base64," + r.base64;
        _thumbCache[ck] = data;
        if (img) {
          img.src = data;
        }
        box.classList.add("show");
      } else {
        _plexDisabled[partId] = true; /* 无 BIF → 标记, 下次 hover 走 ffmpeg */
        box.classList.remove("show");
      }
    }).catch(function () {
      _plexDisabled[partId] = true;
      box.classList.remove("show");
    });
  }, 120);
}
function _progThumb(frac) {
  var box = $("progressThumb");
  if (!box) {
    return;
  }
  _thumbHoverActive = true;
  _thumbLastFrac = frac;
  box.style.left = (frac * 100).toFixed(3) + "%";
  if (_progressDuration <= 0) {
    box.classList.remove("show");
    return;
  }
  var k = _currentSpriteKey();
  /* [Trickplay] Emby/Jellyfin 且有 itemId → 优先服务端零延迟预览; 接管(return)则不走下面的 ffmpeg */
  var _tpItem = S.playlist && S.playlist[S.epIdx] || {};
  if ((S.serverType === "emby" || S.serverType === "jellyfin") && _tpItem.embyId && S.serverUrl && S.token) {
    if (_progTrickplay(frac, _tpItem.embyId)) {
      return;
    }
  }
  box.classList.remove("tp-mode"); /* 未走 trickplay → 确保 ffmpeg/plex 整图模式可见 */
  /* [Plex 预览图] serverType=plex 且有 partId → 服务端 BIF 取帧(整图); 失败置 _plexDisabled 后回退 ffmpeg */
  if (S.serverType === "plex" && _tpItem.plexPartId && S.serverUrl && S.token && !_plexDisabled[_tpItem.plexPartId]) {
    _progPlex(frac, _tpItem);
    return;
  }
  if (!k.cacheKey) {
    box.classList.remove("show");
    return;
  }
  var t = frac * _progressDuration;
  var bucket = Math.floor(t / _SPRITE_INTERVAL) * _SPRITE_INTERVAL; /* 与生成端间隔对齐 */
  var ck = k.cacheKey + "@" + bucket;
  var img = $("progressThumbImg");
  if (_thumbCache[ck]) {
    if (img) {
      img.src = _thumbCache[ck];
    }
    box.classList.add("show");
    return;
  }
  var seq = ++_thumbReqSeq;
  if (_thumbTimer) {
    clearTimeout(_thumbTimer);
  }
  _thumbTimer = setTimeout(function () {
    ipcRenderer.invoke("query-sprite-frame", {
      cacheKey: k.cacheKey,
      timeSeconds: t
    }).then(function (r) {
      if (seq !== _thumbReqSeq) {
        return;
      }
      if (r && r.found && r.base64) {
        var data = "data:image/jpeg;base64," + r.base64;
        _thumbCache[ck] = data;
        if (img) {
          img.src = data;
        }
        box.classList.add("show");
      } else {
        box.classList.remove("show");
        if (!k.srcUrl || _spriteGenInFlight) {
          return;
        }
        var genTask = {
          id: ++_spriteGenTaskSeq,
          cacheKey: k.cacheKey,
          bucketKey: ck,
          cancelRequested: false
        };
        _spriteGenInFlight = genTask;
        /* 缓存 miss 才请求当前时间桶；后端硬上限为目标±1 共三帧，不再生成整部影片。 */
        ipcRenderer.invoke("start-sprite-generation", {
          videoPath: k.srcUrl,
          cacheKey: k.cacheKey,
          timeSeconds: t,
          headers: _spriteHeaders || []
        }).then(function (gen) {
          if (_spriteGenInFlight === genTask) {
            _spriteGenInFlight = null;
          }
          if (!_thumbHoverActive) {
            return;
          }
          var latest = _currentSpriteKey();
          var latestTime = _thumbLastFrac * _progressDuration;
          var latestBucket = Math.floor(latestTime / _SPRITE_INTERVAL) * _SPRITE_INTERVAL;
          var latestCk = latest.cacheKey + "@" + latestBucket;
          if (gen && gen.success === true && gen.targetReady === true || genTask.cancelRequested || latest.cacheKey !== genTask.cacheKey || latestCk !== genTask.bucketKey) {
            _progThumb(_thumbLastFrac); /* 串行追上最新光标；绝不并发启动第二个 FFmpeg */
          }
        }, function () {
          if (_spriteGenInFlight === genTask) {
            _spriteGenInFlight = null;
          }
          if (_thumbHoverActive && genTask.cancelRequested) {
            _progThumb(_thumbLastFrac);
          }
        });
      }
    }).catch(function () {
      if (seq === _thumbReqSeq && _thumbHoverActive) {
        box.classList.remove("show");
      }
    });
  }, 200);
}
(function () {
  var trk = $("progressTrack");
  if (!trk) {
    return;
  }
  trk.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (typeof _suppressPassthroughClick === "function") {
      _suppressPassthroughClick(900, "progress-pointerdown");
    }
    try {
      trk.setPointerCapture(e.pointerId);
    } catch (_) {}
    trk.classList.add("dragging");
    window._seekDragging = true;
    _requestOverlayHover(true, "progress-pointerdown", true);
    var f = _progFrac(e);
    _progRender(f, f * _progressDuration, _progressDuration);
    _progTip(f);
  });
  trk.addEventListener("pointermove", function (e) {
    e.stopPropagation();
    var f = _progFrac(e);
    _progTip(f);
    _progThumb(f);
    if (window._seekDragging) {
      _progRender(f, f * _progressDuration, _progressDuration);
    }
  });
  trk.addEventListener("pointerleave", _progThumbHide);
  trk.addEventListener("pointerup", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (typeof _suppressPassthroughClick === "function") {
      _suppressPassthroughClick(1000, "progress-pointerup");
    }
    if (!window._seekDragging) {
      return;
    }
    try {
      trk.releasePointerCapture(e.pointerId);
    } catch (_) {}
    trk.classList.remove("dragging");
    window._seekDragging = false;
    _progSeek(_progFrac(e));
    showControls(); /* [vis-root 20260721] 拖动释放 → 从释放时刻重计满 3 秒(拖动豁免期间计时器不重排) */
  });
  trk.addEventListener("pointercancel", function (e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (typeof _suppressPassthroughClick === "function") {
      _suppressPassthroughClick(900, "progress-pointercancel");
    }
    var _wasSeekDrag = window._seekDragging; /* [vis-root 20260721] 仅真拖动取消时重计时 */
    trk.classList.remove("dragging");
    window._seekDragging = false;
    _progThumbHide();
    if (_wasSeekDrag) {
      showControls();
    }
  });
  /* [模式B根治·P3 20260707] 拖动进度条期间若窗口失焦/被隐藏(切到别处、mpv 关闭), pointerup/cancel 可能都不触发 →
     window._seekDragging 永久卡 true → 此后所有 mpv-progress-update 被 6759 的门挡住 = "视频在播、进度条整段不动"
     (且连带卡住 3214 的鼠标穿透判定)。此处补 blur/visibilitychange 兜底复位, 与 pointercancel 同义(仅复位, 不 seek)。 */
  function _kopSeekDragRelease() {
    if (!window._seekDragging) {
      return;
    }
    try {
      trk.classList.remove("dragging");
    } catch (_) {}
    window._seekDragging = false;
    try {
      showControls();
    } catch (_) {} /* [vis-root 20260721] 兜底释放也重计时, 防拖动豁免后计时器死锁在"永不隐藏" */
  }
  window.addEventListener("blur", _kopSeekDragRelease);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      _kopSeekDragRelease();
    }
  });
  trk.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === "function") {
      e.stopImmediatePropagation();
    }
    if (typeof _suppressPassthroughClick === "function") {
      _suppressPassthroughClick(1000, "progress-click");
    }
  }, true);
})();
/* [mpvbatch-req5] 快进/快退秒数设置面板(复刻倍速面板范式: 居中弹出 + 高亮当前档 + 点击设置 + 持久化) */
var _kopSeekStep = function () {
  var v = parseInt(localStorage.getItem("cinema_mpv_seek_step") || "10", 10);
  if (v && v > 0) {
    return v;
  } else {
    return 10;
  }
}();
function positionSeekPopup() {
  var bk = $("bSeek");
  var sk = $("pSeek");
  if (!bk || !sk) {
    return;
  }
  var r = bk.getBoundingClientRect();
  var pw = 104; // must match .popup.popup-speed width
  var cx = r.left + r.width / 2;
  sk.style.left = Math.round(cx - pw / 2) + "px";
}
function seekHighlight() {
  var opts = document.querySelectorAll("#pSeek .seek-opt");
  for (var i = 0; i < opts.length; i++) {
    var v = parseInt(opts[i].getAttribute("data-seek"), 10);
    opts[i].classList.toggle("active", v === _kopSeekStep);
  }
}
function _kopApplySeekStep() {
  var lbl = $("bSeekLabel");
  if (lbl) {
    lbl.textContent = _kopSeekStep + "\u2009s";
  }
  ipcRenderer.invoke("mpv-set-property", "user-data/kop-seek-step", _kopSeekStep).catch(function () {});
}
(function () {
  var bk = $("bSeek");
  if (bk) {
    bk.addEventListener("click", function (e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      positionSeekPopup();
      seekHighlight();
      if (currentPopup !== "pSeek") {
        openPopup("pSeek");
      }
      if (typeof _cancelHoverClose === "function") {
        _cancelHoverClose();
      }
      if (typeof _suppressPassthroughClick === "function") {
        _suppressPassthroughClick(650, "seek-click");
      }
    });
  }
  var opts = document.querySelectorAll("#pSeek .seek-opt");
  for (var i = 0; i < opts.length; i++) {
    opts[i].addEventListener("click", function (e) {
      e.stopPropagation(); // 同倍速: 阻止冒泡到全局 click 被误判为视频区点击→passthrough→暂停
      var v = parseInt(this.getAttribute("data-seek"), 10);
      if (v && v > 0) {
        _kopSeekStep = v;
        try {
          localStorage.setItem("cinema_mpv_seek_step", String(v));
        } catch (e2) {}
        _kopApplySeekStep();
      }
      seekHighlight();
      closeAll();
    });
  }
  /* 初始化: 回填上次选择到按钮标签 + 推送 mpv(user-data/kop-seek-step, kop-keys.lua 读取); 每次首帧重推, 保证新会话恢复持久化值 */
  _kopApplySeekStep();
  ipcRenderer.on("mpv-first-frame-rendered", function () {
    _kopApplySeekStep();
  });
})();
function positionSpeedPopup() {
  var bs = $("bSpeed");
  var sp = $("pSpeed");
  if (!bs || !sp) {
    return;
  }
  var r = bs.getBoundingClientRect();
  var pw = 104; // must match .popup.popup-speed width
  var cx = r.left + r.width / 2;
  sp.style.left = Math.round(cx - pw / 2) + "px";
}

/* [B2.2 20260705] 播放/暂停按钮乐观翻转 + 真实 pause 对账:
   _kopApplyPauseIcon 复用与下方 mpv-progress-update handler 内相同的两段图标 HTML(三角=暂停态显示 / 两竖杠=播放态显示);
   _kopReconcilePauseIcon 读 mpv 真实 pause 校正图标, 修"起播冻结期 progress-update 停更 → 按钮卡旧图标"。
   常态 mpv-progress-update.paused → bPlayIcon 的持续同步保持不变(它仍是真相源)。 */
function _kopApplyPauseIcon(paused) {
  var _pi = $("bPlayIcon");
  if (!_pi) {
    return;
  }
  _pi.innerHTML = paused ? "<path d=\"M8 5.14v13.72c0 .87.95 1.4 1.69.93l10.83-6.86c.69-.44.69-1.42 0-1.86L9.69 4.21c-.74-.47-1.69.06-1.69.93z\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>" : "<rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/>";
}
function _kopReconcilePauseIcon() {
  try {
    ipcRenderer.invoke("mpv-get-property", "pause").then(function (p) {
      if (typeof p === "boolean") {
        _kopApplyPauseIcon(p);
      }
    }).catch(function () {});
  } catch (e) {}
}
(function () {
  var bp = $("bPlay");
  if (bp) {
    bp.addEventListener("click", function () {
      if (typeof _suppressPassthroughClick === "function") {
        _suppressPassthroughClick(500, "play-button");
      } /* [播放图标双toggle根治] bPlay 补 _suppressPassthroughClick(与其它按钮一致): 取消视频区点击挂起的 _ptClickTimer, 杜绝"点 bPlay 后 passthrough 再 toggle 一次→双 toggle 净零→图标不变" */
      /* [B2.2 20260705] 乐观翻转: 依当前显示态即时翻转(有 rect=两竖杠=播放中→即将暂停显三角), 不等 progress-update */
      var _pi = $("bPlayIcon");
      if (_pi) {
        _kopApplyPauseIcon(!!_pi.querySelector("rect"));
      }
      /* 发出 toggle 后读真实 pause 对账(纠正乐观误判 / 停更卡顿) */
      ipcRenderer.invoke("mpv-toggle-pause").then(function () {
        _kopReconcilePauseIcon();
      }).catch(function () {});
    });
  }
  /* [B2.2 20260705] 首帧到达(起播冻结结束)时再对账一次, 保证图标与真实播放态一致 */
  ipcRenderer.on("mpv-first-frame-rendered", function () {
    _kopReconcilePauseIcon();
  });
  var bs = $("bSpeed");
  if (bs) {
    bs.addEventListener("click", function (e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (window._audioPassthroughActive === true) {
        showOverlayToast("源码直通会话固定为 1x；切换为 PCM 后请重新播放", 2600);
        if (typeof _suppressPassthroughClick === "function") {
          _suppressPassthroughClick(650, "speed-passthrough-blocked");
        }
        return;
      }
      positionSpeedPopup();
      speedHighlight();
      if (currentPopup !== "pSpeed") {
        openPopup("pSpeed");
      }
      if (typeof _cancelHoverClose === "function") {
        _cancelHoverClose();
      }
      if (typeof _suppressPassthroughClick === "function") {
        _suppressPassthroughClick(650, "speed-click");
      }
    });
  }
})();

/* [R10] 倍速面板: 高亮当前档 + 选项点击设置倍速(走与原逻辑一致的 mpv-set-property speed) */
function speedHighlight() {
  var opts = document.querySelectorAll("#pSpeed .speed-opt");
  for (var i = 0; i < opts.length; i++) {
    var v = parseFloat(opts[i].getAttribute("data-speed"));
    opts[i].classList.toggle("active", Math.abs(v - _currentSpeed) < 0.001);
  }
}
(function () {
  var opts = document.querySelectorAll("#pSpeed .speed-opt");
  for (var i = 0; i < opts.length; i++) {
    opts[i].addEventListener("click", function (e) {
      e.stopPropagation(); // [BUG1] 阻止冒泡到全局 click: closeAll 移除 .open 后该 click 会被误判为视频区点击→passthrough→暂停
      var v = parseFloat(this.getAttribute("data-speed"));
      if (window._audioPassthroughActive === true && Math.abs(v - 1) > 0.001) {
        showOverlayToast("源码直通会话固定为 1x；切换为 PCM 后请重新播放", 2600);
        closeAll();
        return;
      }
      ipcRenderer.invoke("mpv-set-property", "speed", v).then(function () {
        _currentSpeed = v;
        var lbl = $("bSpeedLabel");
        if (lbl) {
          lbl.textContent = v + " x";
        } /* [UI-b4 20260705b] × → 小写 x(去大写乘号臃肿) | [倍速间隔 20260706] 'x'→' x': 1↔x 间加与快进"10 s"同款单空格 */
        speedHighlight();
        closeAll();
      }).catch(function () {
        showOverlayToast("当前音频输出模式不支持倍速播放", 2400);
      });
    });
  }
})();

/* 起播/网络 seek 等待的只读可视化 (纯覆盖层, 不动 Rust):
   冻结期 paused-for-cache 常为 false → 既有"缓冲中…"(仅 pfc 驱动)不亮; 用 position 连续不推进判 stall,
   亮同款"缓冲中…"。_kopSyncBuffering 合并 stall 与 pfc 两个来源,
   避免与 mpv-buffering-state 的 toggle 互相打架(单一函数按二者 OR 决定 body.mpv-buffering)。 */
var _kopStalled = false;
var _kopPfcBuf = false;
var _kopStallSince = 0;
var _kopStallLastPos = -1;
function _kopSyncBuffering() {
  try {
    document.body.classList.toggle("mpv-buffering", _kopStalled || _kopPfcBuf);
  } catch (e) {}
  /* [srcretry-20261001] 缓冲图标亮起的同一时刻补上后台重试提示(代理正在重试时)。 */
  try {
    _kopSrcRetrySync();
  } catch (e) {}
}
function _kopSetStalled(v) {
  if (v !== _kopStalled) {
    _kopStalled = v;
    _kopSyncBuffering();
  }
}

/* [srcretry-20261001 用户拍板] 播放中途上游故障即时提示 —— 与弹幕失败同一提示通道(showOverlayToast · 进度条上方白色胶囊),
   中间缓冲波形与失败卡片零改动。Rust 代理在耐心重试期间推 mpv-source-retry({state: retrying|recovered|ended, reason, status},
   只归属当前播放项): 缓冲图标亮起(_kopStalled || _kopPfcBuf, 与波形同一判据)时立即提示真实原因; 持续卡住每 30 秒再提示一次
   并带已等待时长(自首次提示起算); 恢复后提示"播放源已恢复"(仅在提示过时)。只读提示, 不触碰播放、重试与缓冲样式。 */
var _kopSrcRetry = null;
var _kopSrcRetryTicker = null;
var _KOP_SRC_RETRY_TOAST_MS = 3500;
var _KOP_SRC_RETRY_REPEAT_MS = 30000;
function _kopSrcRetryText(r) {
  if (r.reason === "status" && r.status) {
    return "播放源暂时不可用（HTTP " + r.status + "）";
  }
  if (r.reason === "timeout") {
    return "播放源响应超时";
  }
  if (r.reason === "interrupted") {
    return "播放源传输中断";
  }
  if (r.reason === "read") {
    return "播放源读取失败";
  }
  return "无法连接播放源";
}
function _kopSrcRetrySync() {
  var r = _kopSrcRetry;
  if (!r || !_kopStalled && !_kopPfcBuf) {
    return;
  }
  var now = Date.now();
  if (r.shownAt && now - r.shownAt < _KOP_SRC_RETRY_REPEAT_MS) {
    return;
  }
  if (!r.waitStart) {
    r.waitStart = now;
    showOverlayToast(_kopSrcRetryText(r) + "，正在自动重试…", _KOP_SRC_RETRY_TOAST_MS);
  } else {
    showOverlayToast(_kopSrcRetryText(r) + "，正在自动重试（已等待 " + Math.round((now - r.waitStart) / 1000) + " 秒）", _KOP_SRC_RETRY_TOAST_MS);
  }
  r.shownAt = now;
}
function _kopSrcRetryClear() {
  _kopSrcRetry = null;
  if (_kopSrcRetryTicker) {
    clearInterval(_kopSrcRetryTicker);
    _kopSrcRetryTicker = null;
  }
}
ipcRenderer.on("mpv-source-retry", function (_e, d) {
  try {
    if (d && d.state === "retrying") {
      if (!_kopSrcRetry) {
        _kopSrcRetry = {
          waitStart: 0,
          shownAt: 0
        };
      }
      _kopSrcRetry.reason = d.reason;
      _kopSrcRetry.status = d.status;
      if (!_kopSrcRetryTicker) {
        _kopSrcRetryTicker = setInterval(_kopSrcRetrySync, 1000);
      }
      _kopSrcRetrySync();
    } else {
      var shown = !!_kopSrcRetry && !!_kopSrcRetry.shownAt;
      _kopSrcRetryClear();
      if (d && d.state === "recovered" && shown) {
        showOverlayToast("播放源已恢复", 2000);
      }
    }
  } catch (e) {}
});

/* ★★★ 批次5：接收进度更新，驱动自动跳过 ★★★ */
let _lastProgressDebugAt = 0;
ipcRenderer.on("mpv-progress-update", (event, data) => {
  if (!data) {
    return;
  }
  const hasSkipPosition = typeof data.position === "number" && Number.isFinite(data.position);
  const hasSkipDuration = typeof data.duration === "number" && Number.isFinite(data.duration) && data.duration > 0;
  _ovSkipProgressSeen = hasSkipPosition;
  _ovSkipPosition = hasSkipPosition ? Math.max(0, data.position) : 0;
  _ovSkipDuration = hasSkipDuration ? data.duration : 0;
  _nextEpPaused = data.paused === true;
  _nextEpBuffering = data.buffering === true;
  _nextEpSeeking = data.seeking === true;
  const now = Date.now();
  if (now - _lastProgressDebugAt >= 5000) {
    _lastProgressDebugAt = now;
  }
  if (!_nextEpPlaybackBlocked()) {
    ovCheckAutoSkip(_ovSkipPosition, _ovSkipDuration);
  }
  /* drive next-episode ring progress + natural-end countdown */
  /* 可见倒计时服从用户操作：暂停/seek/真回拉均取消并抑制本集再次自动武装；
     网络缓冲仅冻结倒计时，恢复后续计，不能把网络抖动解释成用户取消。 */
  try {
    if (_nextEpCountdownActive) {
      if (_nextEpPaused || _nextEpSeeking) {
        _nextEpCancelCountdown({
          suppressAuto: true
        });
      }
      /* [mpvfix4-X1 20260709 终审修正] 回拉阈=min(dur-8, 武装点-2): outro 倒计时武装在 dur-outro
         (可远早于 dur-8), 固定阈会在武装后首个 progress 误杀 → 只有位置真的退到武装点之前才算"用户回拉"。 */else if (_ovSkipDuration > 0 && _ovSkipPosition < Math.min(_ovSkipDuration - 8, _nextEpArmedPos - 2)) {
        _nextEpCancelCountdown({
          suppressAuto: true
        });
      }
    }
  } catch (_x1e) {}
  if (_ovSkipDuration > 0) {
    _nextEpUpdateRing(_ovSkipPosition / _ovSkipDuration);
    /* natural end-of-video: trigger 5s countdown when no outro-skip setting handles it */
    if (!_nextEpPlaybackBlocked() && !_nextEpCountdownActive && S.epMode && S.epCount > 1 && S.epIdx < S.epCount - 1 && _ovSkipPosition >= _ovSkipDuration - 5 && _ovSkipPosition < _ovSkipDuration - 0.5 && (!_ovSkipSettings || !(_ovSkipSettings.outro > 0)) && Date.now() - _nextEpLastSwitchAt > 3000) {
      _nextEpStartCountdown("natural-end");
    }
  }
  /* === 进度条 + 播放/暂停图标 + 倍速 同步(只读 UI, 不影响上方自动跳过逻辑) === */
  _progressDuration = typeof data.duration === "number" ? data.duration : 0;
  /* [iso2-B4] 章节先于 duration 到达时的补渲(单标志判空, 热路径零成本) */
  if (_chapTicksPending && _progressDuration > 0) {
    try {
      _chapRenderTicks();
    } catch (e) {}
  }
  /* [mega9req-20260621] R7: 本地视频根本无网络缓存 → 绝不显示预缓存(已缓冲)段。
     仅"远端源"(媒体库服务器 serverType 非空 / 云盘 httpHeaders 非空)才计算缓冲段; 本地(两者皆空)强制 0,
     根治"本地视频 seek 回退时误现云盘/服务器才有的预缓存进度样式"(mpv 对本地文件也报 demuxer-cache, 不应据此画缓冲条)。 */
  var _bufRemote = !!S.serverType && S.serverType !== "" || !!Array.isArray(_spriteHeaders) && !!(_spriteHeaders.length > 0);
  if (_bufRemote) {
    var _incomingBuffered = typeof data.buffered === "number" ? Math.max(0, data.buffered) : 0;
    /* 标量只承接当前缓存末端；多段真相由 bufferedRanges 承担。Rust 与前端均不再保留跨 seek 高水位。 */
    _progressBuffered = _progressDuration > 0 ? Math.min(_progressDuration, _incomingBuffered) : 0;
    _progressBufferedRanges = Array.isArray(data.bufferedRanges) && data.bufferedRanges.length > 0 ? data.bufferedRanges : null;
  } else {
    _progressBuffered = 0;
    _progressBufferedRanges = null;
  }
  if (!window._seekDragging) {
    /* [批次4·⑯ 20260712] seek 回流帧过滤(机制见 _progSeek 注释): 窗口内陈旧帧不渲染, 已播条停在松手目标。 */
    var _echoActive = _kopSeekEchoTarget >= 0 && (_kopSeekInFlight || now - _kopSeekEchoAt < 1200);
    if (_echoActive && Math.abs((data.position || 0) - _kopSeekEchoTarget) > 2.5) {
      /* 陈旧回流帧 → 跳过本次渲染 */
    } else {
      if (_echoActive) {
        _kopSeekEchoTarget = -1;
      }
      var _pf = _progressDuration > 0 ? Math.min(1, (data.position || 0) / _progressDuration) : 0;
      _progRender(_pf, data.position || 0, _progressDuration);
    }
  }
  /* Stall is presentation-only: it reports a non-paused position that has stopped
     advancing. It never mutates playback or interprets buffering as a seek failure. */
  try {
    var _nowPos = typeof data.position === "number" ? data.position : 0;
    if (data.paused) {
      _kopStallSince = 0;
      _kopSetStalled(false); /* 用户暂停 → 非 stall */
    } else if (Math.abs(_nowPos - _kopStallLastPos) >= 0.05) {
      _kopStallSince = 0;
      _kopSetStalled(false); /* 位置推进 → 播放健康 */
    } else if (_kopStallSince === 0) {
      _kopStallSince = Date.now(); /* 非暂停且位置未推进 */
    } else if (Date.now() - _kopStallSince >= 1500) {
      _kopSetStalled(true);
    }
    _kopStallLastPos = _nowPos;
  } catch (e) {}
  var _pi = $("bPlayIcon");
  if (_pi) {
    _pi.innerHTML = data.paused ? "<path d=\"M8 5.14v13.72c0 .87.95 1.4 1.69.93l10.83-6.86c.69-.44.69-1.42 0-1.86L9.69 4.21c-.74-.47-1.69.06-1.69.93z\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>" : "<rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/>";
  }
  /* [cinehero-single 20260729] Hero 播放/暂停键与真实播放态持续同步(bPlayIcon 同一真相源)。 */
  if (typeof _cineSyncPauseIcon === "function" && typeof data.paused === "boolean" && currentPopup === "pCine") {
    try {
      _cineSyncPauseIcon(data.paused);
    } catch (e) {}
  }
  /* [R8a 20260621] 播放/暂停状态翻转 → 居中闪现播放/暂停图标(覆盖空格/点击/任意来源); 首个事件仅初始化不闪, 仅真正改变才触发 */
  if (typeof data.paused === "boolean") {
    if (_lastPausedState === undefined) {
      _lastPausedState = data.paused;
    } else if (data.paused !== _lastPausedState) {
      _lastPausedState = data.paused;
      if (!_kopStalled) {
        _kopShowPlayFlash(data.paused);
      }
    }
  }
  if (typeof data.speed === "number" && data.speed > 0) {
    _currentSpeed = data.speed;
    var _sl = $("bSpeedLabel");
    if (_sl) {
      _sl.textContent = data.speed + " x";
    } /* [倍速间隔 20260706] 同上: 'x'→' x' 单空格, 对齐快进"10 s" */
  }
});

/* [批次7·死代码 20260712] 原"mpv-episode-changed → 重置 skip 标志并重载设置"死监听器已切除:
   Rust 侧唯一发射器 advance_episode_and_emit 自[切集根治 2026-06]起不再被调用(mpv.rs 有 #[allow(dead_code)]
   自认注释), 该 handler 从未执行。其全部职责已由活跃链路承接 —— skip 标志重置+重载: playlist-updated
   的 _kopMediaChanged 分支(见下方 [B12-C2] 块); 护栏时间戳: playlist-updated 集索引变更分支(批次4·P1-11)。 */

/* ================================================================
   TMDB Logo — updated via IPC from main.js
   ================================================================ */
function updateLogo(url) {
  const wrap = $("logoWrap");
  if (!url) {
    wrap.classList.remove("visible");
    return;
  }
  const img = document.createElement("img");
  img.style.maxWidth = "140px";
  img.style.maxHeight = "50px";
  img.style.width = "auto";
  img.style.height = "auto";
  img.style.objectFit = "contain";
  img.src = url;
  img.onload = () => {
    wrap.innerHTML = "";
    wrap.appendChild(img);
    wrap.classList.add("visible");
  };
  img.onerror = () => {
    wrap.classList.remove("visible");
  };
}

/* ================================================================
   Video info request — fetches from main.js via IPC
   ================================================================ */
function requestVideoInfo() {
  ipcRenderer.invoke("mpv-overlay-request-video-info").then(info => {
    if (!info) {
      return;
    }
    const s = (id, v) => {
      const el = $(id);
      if (el) {
        el.textContent = v || "--";
      }
    };
    s("infoRes", info.resolution);
    s("infoVCodec", info.videoCodec);
    s("infoACodec", info.audioCodec);
    s("infoHdr", info.hdr || "SDR");
    s("infoBitrate", info.bitrate);
    s("infoFps", info.frameRate);
    s("infoSpeedLabel", info.speedLabel || "MPV输入");
    s("infoSpeed", info.speed);
    /* [fix4batch-20260615] 字幕延迟一并显示(随信息面板 500ms 轮询自动刷新) */
    ipcRenderer.invoke("mpv-get-property", "sub-delay").then(function (d) {
      var el = $("infoSubDelay");
      if (el) {
        el.textContent = _subClampDelay(Number(d) || 0).toFixed(1) + "s";
      }
    }).catch(function () {});
  }).catch(err => {});
}

/* ================================================================
   IPC receivers — data from main.js
   ================================================================ */

/* TMDB Logo URL */
ipcRenderer.on("overlay-logo-update", (event, url) => {
  updateLogo(url);
  /* Also store for episode panel header */
  _epLogoUrl = url || "";
  if (currentPopup === "pEp") {
    updateEpPanelHeader();
  }
});

/* ★★★ 2026.05 修复(根因1):接收主进程推送的 TMDB 图床地址(代理或直连),
   后续 buildEpStrip + mpv-overlay-poster-delta 的海报兜底使用此变量,
   不再硬编码 image.tmdb.org。 ★★★ */
ipcRenderer.on("overlay-tmdb-img-base", (event, url) => {
  if (typeof url === "string" && url.length > 0) {
    /* 去除尾部斜杠以保证拼接 '/w400/xxx.jpg' 不会出现双斜杠 */
    _overlayTmdbImgBase = url.replace(/\/+$/, "");
  }
});

/* Dolby Vision badge */
ipcRenderer.on("overlay-dolby-vision", (event, isDV) => {
  if (isDV) {
    _overlayCurrentDvType = _overlayCurrentDvType && _overlayCurrentDvType !== "sdr" ? _overlayCurrentDvType : "dv";
  } else if (/^dv/i.test(String(_overlayCurrentDvType || ""))) {
    _overlayCurrentDvType = "sdr";
  }
  if (typeof syncDvButton === "function") {
    syncDvButton();
  }
});

/* Playlist / episode list updated */
ipcRenderer.on("playlist-updated", (event, playlistInfo) => {
  if (!playlistInfo) {
    return;
  }
  /* [面板提速P2 20260701] 列表数据已到 → 清除"等待中"标志(空态占位让位于真实渲染/普通空态) */
  try {
    _kopEpAwaitingSet(false);
  } catch (e) {}
  /* [mega9req-20260621] R4/R8: 播放身份(剧名|集号)变化 → 换了视频/集 → 先清渲染器+匹配信息+撤钉死, 杜绝上一视频弹幕串台到下一个 */
  var _newDmKey = _kopDmVideoKey(playlistInfo);
  var _kopMediaChanged = _newDmKey !== _dmCurVideoKey;
  /* [ui21-20261003 用户拍板 ⑦] Rust 附在广播体上: 本次播放的弹幕是否由宿主驱动(自研侧车会话 = Rust 统一触发, 本覆盖层隐藏) */
  var _dmHostDriven = playlistInfo.danmakuHostDriven === true;
  const _nextSkipScope = ovBuildSkipScope(playlistInfo);
  const _skipScopeChanged = !_ovSkipScope || _ovSkipScope.key !== _nextSkipScope.key;
  _ovSkipPlaylistInfo = playlistInfo;
  if (_kopMediaChanged) {
    _nextEpCancelCountdown();
    _nextEpSetAutoSuppressed(false);
    _dmCurVideoKey = _newDmKey;
    _ovSkipProgressSeen = false;
    _ovSkipPosition = 0;
    _ovSkipDuration = 0;
    _kopDmResetState(_dmHostDriven);
  }
  /* [进度不误清] 仅"真的换片/换集"(播放身份 seriesTitle|currentIndex 变化, 见 _kopDmVideoKey)才清零进度条;
     同一集的重复 playlist-updated(如切集后回灌 currentIndex 做高亮校正)不再把正在播放集的进度打回 0 —— 缓解"切集/回灌丢进度条"观感。
     换片/换集时下一条 mpv-progress-update 会立即写入真实 duration/position, 故清零本就只为换媒体瞬间填 0, 门控后零副作用。 */
  if (_kopMediaChanged) {
    _progressDuration = 0;
    _progressBuffered = 0;
    _progressBufferedRanges = null; /* [批次4·缓冲条真段] 换媒体清缓冲段快照(紧随的 _progRender(0,0,0) 会顺带拆掉段子节点) */
    _kopSeekEchoTarget = -1; /* [批次4·⑯] 换媒体清 seek 回流过滤窗, 新媒体首批 progress 帧立即渲染 */
    /* [mpvfix3-H2 20260709] 对称防御(H-1 的第二道网, 照本文件既有双保险风格): 换媒体瞬间把
       已播条/滑块/双时间标签也一并清零(原本只清缓冲层)。仍在 _kopMediaChanged 门内 —— 完全
       尊重上方"进度不误清"设计: 同一集的回灌推送绝不触达; 换媒体后下一条 mpv-progress-update
       立即写入真实值, 清零只为消灭"换媒体瞬间的旧值残影"。 */
    try {
      _progRender(0, 0, 0);
    } catch (e) {}
  }
  /* [iso2-B4 20260714] 换媒体清章节(与 H-2 同门不同块 —— 纯增量, 不触 H-2 原行)。
     [iso2-fix2 20260714] 复位后必须一次性回拉重建: chapter-list 属性事件在 file-loaded 时刻已
     到达(先于本推送), 属性此后不再变化 —— 只复位不回拉 = 新章节被抹掉且整集缺席(对抗审查坐实)。 */
  if (_kopMediaChanged) {
    try {
      _chapReset();
      _chapRepull();
    } catch (e) {}
  }
  S.epMode = !!playlistInfo.isEpisode;
  S.playlist = Array.isArray(playlistInfo.playlist) ? playlistInfo.playlist : [];
  S.epCount = S.playlist.length;
  /* [R2 20260701] 季选择器数据随推送直供(Rust mpv_get_seasons 恒空 stub 的替代):
     媒体身份变化先重置季缓存(覆盖层常驻, 防上一部剧的季 tab 残留); 推送带 seasons 即入仓并即时重绘。 */
  if (_kopMediaChanged) {
    _epSeasonsLoaded = false;
    _epSeasons = [];
  }
  /* [模式D根治·D4 20260707] 换片/换集 → 复位跳片头片尾触发标志 + 重载本集设置。原唯一自动重置点在死事件
     mpv-episode-changed handler 里(切集根治2026-06 重构后 Rust 已不再 emit 该事件)→ 跳过片头/片尾整个 App 运行期
     只生效一次。改挂在活跃的 playlist-updated 上, 不复活被故意杀掉的死事件, 零回归。 */
  if (_kopMediaChanged || _skipScopeChanged) {
    ovScheduleSkipScopeLoad(_nextSkipScope, 300);
  }
  /* [mpvfix4-Y4 20260709] 弹幕延迟换媒体归零: sDelay 是唯一不持久化的弹幕滑块(输入处理器无 localStorage 写),
     且渲染器 _config.delay 在 clear 时不复位、新片加载后 sendDmConfig 又把旧值压回 → A 片调的 +5s 带到 B 片。
     延迟本质是 per-源时间轴偏移 → 换媒体归零为正确语义(当集内调整照常即时生效)。 */
  if (_kopMediaChanged && S.dmDelay && !_dmHostDriven) {
    /* [ui21-20261003 用户拍板 ⑦] 宿主驱动会话不下发覆盖层配置 */
    S.dmDelay = 0;
    try {
      var _y4s = $("sDelay");
      if (_y4s) {
        _y4s.value = "0";
      }
      var _y4v = $("vDelay");
      if (_y4v) {
        _y4v.textContent = "0s";
      }
    } catch (e) {}
    try {
      sendDmConfig();
    } catch (e) {}
  }
  /* [mpvfix4-AA3 20260709] DV 徽章换媒体预置 SDR: dv-detect 的 on_load 仅"空值才置 sdr"不清旧值, 新真实值要等
     新文件 file-loaded(网络源数秒) → DV→SDR 切集窗口内杜比标/按钮残留旧状态(pre-load 唯一刷新通道
     overlay-dolby-vision 系零发射器死链, 救不了)。此处预置 sdr, 真实值到达后由既有 mpv-event 链(3591/3607)校正。 */
  if (_kopMediaChanged && typeof _overlayCurrentDvType !== "undefined" && _overlayCurrentDvType && _overlayCurrentDvType !== "sdr") {
    try {
      _overlayCurrentDvType = "sdr";
      if (typeof syncDvButton === "function") {
        syncDvButton();
      }
    } catch (e) {}
  }
  if (Array.isArray(playlistInfo.seasons) && playlistInfo.seasons.length) {
    _epSeasons = playlistInfo.seasons;
    if (typeof playlistInfo.currentSeasonNumber === "number") {
      _epCurrentSeasonNum = playlistInfo.currentSeasonNumber;
    }
    _epSeasonsLoaded = true;
    /* [B5.3 20260705] 去双重建冗余: 原此处 buildEpSeasonTabs() 与下方 buildEpStrip()→loadEpSeasons() 内的 buildEpSeasonTabs()
       对同一次 playlist-updated 重复渲染季 tab, 拓宽"点击落到被重建销毁按钮"的窗口; 保留 buildEpStrip 一处即可。 */
  }
  /* [批次E·req4] 捕获云盘鉴权头, 供 hover 缩略图预生成注入 ffmpeg -headers (Emby/本地为空数组) */
  _spriteHeaders = Array.isArray(playlistInfo.httpHeaders) ? playlistInfo.httpHeaders : [];
  if (_kopMediaChanged) {
    _progThumbHide(); /* 换媒体是硬事务边界：终止旧 URL 的 FFmpeg/查询，防跨集继续请求 */
    _thumbCache = {};
  }
  /* [批次4·P1-11 20260712] 集索引变更时刷新护栏时间戳(不只依赖 mpv-episode-changed 死链) */
  var _newEpIdx = Math.max(0, parseInt(playlistInfo.currentIndex, 10) || 0);
  if (_newEpIdx !== S.epIdx) {
    _nextEpLastSwitchAt = Date.now();
  }
  S.epIdx = _newEpIdx;
  /* [B5.1 20260705] 持久化在播季: seasonNumber 恒为在播集所属季(不随浏览季变);
     浏览季(_epCurrentSeasonNum) ≠ 在播季 时 buildEpStrip 令 _highlightIdx=-1, 该视图不误高亮同下标集。
     typeof 守卫: seasonNumber 缺失(电影/无季信息源)时不写 undefined, 否则 === 比较恒 false 会误藏高亮。 */
  if (typeof playlistInfo.seasonNumber === "number") {
    _epPlayingSeasonNum = playlistInfo.seasonNumber;
  }
  /* [切集根治 2026-06] 切集走前端正路后由 playlist-updated(而非 mpv-episode-changed)确认新集;
     清掉点击时设的乐观 pending → 高亮始终跟随真实 currentIndex(否则后续自动续播/再次切集时高亮会停在旧 pending)。 */
  S.epPendingIdx = null;
  S.rating = playlistInfo.rating || "";
  S.genres = playlistInfo.genres || "";
  /* [cinefav 20260710] 收藏联动身份 + 换媒体即刷新收藏镜像/图标(与主窗"我的收藏"同源 tmdbId) */
  S.tmdbId = playlistInfo.tmdbId || null;
  S.mediaType = playlistInfo.mediaType || "";
  try {
    if (_kopMediaChanged && typeof _kopFavRequestSync === "function") {
      _kopFavRequestSync();
    }
    if (typeof _cineApplyFavIcon === "function") {
      _cineApplyFavIcon();
    }
  } catch (e) {}
  /* [Trickplay] 接收媒体服务器身份(仅 Emby/Jellyfin 非空); 换媒体一并清 trickplay 缓存 */
  S.serverType = playlistInfo.serverType || "";
  S.serverUrl = playlistInfo.serverUrl || "";
  S.token = playlistInfo.token || "";
  S.userId = playlistInfo.userId || "";
  _tpManifest = {};
  _tpDisabled = {};
  _plexDisabled = {};
  /* [verswitch-20260901] 版本菜单随推送体入仓; pending 仅在"确认到目标版本"或"换了媒体"时清除
     (同一条目的其它回灌推送不误清, 切换在途的乐观 ✓ 不抖动)。 */
  S.versions = playlistInfo.versions && typeof playlistInfo.versions === "object" ? playlistInfo.versions : null;
  S.currentMediaSourceId = String(playlistInfo.currentMediaSourceId || "");
  if (S.verPendingId && (_kopMediaChanged || S.currentMediaSourceId === String(S.verPendingId))) {
    S.verPendingId = null;
  }
  try {
    _verSyncButton();
  } catch (e) {}
  if (currentPopup === "pVer") {
    try {
      verLoadVersions();
    } catch (e) {}
  }
  /* Extract media title for episode panel header fallback */
  _epMediaTitle = playlistInfo.title || playlistInfo.seriesTitle || "";
  /* ★★★ 批次1追加：收到新播放列表时立即清空旧LOGO，防止显示上一个视频的LOGO ★★★ */
  _epLogoUrl = playlistInfo.logoUrl || playlistInfo.logo || "";
  updateLogo(_epLogoUrl || "");
  if (currentPopup === "pEp") {
    updateEpPanelHeader();
  }
  /* ★★★ 稳定性修复：重置季缓存标志，强制下次重新拉取季列表 ★★★ */
  /* [R2 20260701 回归修复] 原为无条件 `_epSeasonsLoaded=false`,会把上方(:6809)本次推送直供的 seasons(已置 true)
     立刻打回 → 打开面板时 loadEpSeasons 走回恒空的 mpv-get-seasons 死桩 → 季 tab 被隐藏(R2 失效)。
     改为"仅当本次推送未带 seasons 才重置"(保留旧稳定性意图: 无直供数据时强制下次拉取), 直供在场则保号。 */
  if (!Array.isArray(playlistInfo.seasons) || !playlistInfo.seasons.length) {
    _epSeasonsLoaded = false;
  }
  /* ★★★ 稳定性修复：根据新的集数和当前索引重新计算范围页，防止旧值导致空白 ★★★ */
  _epCurrentRange = S.epCount > EP_RANGE_SIZE ? Math.floor(S.epIdx / EP_RANGE_SIZE) : 0;
  /* ★★★ 批次4：如果 seriesTitle 变了说明换了片源，重置季缓存 ★★★ */
  /* [R2 终验修复2 20260701] 直供在场守卫: switch-season 推送里 currentSeasonNumber=新季(上方:6811已生效),
     而 seasonNumber 保持旧季(它是弹幕季匹配消费字段, 在播集仍属旧季, 故意不动)——此处旧同步若无条件跑,
     会把季 tab 高亮打回旧季。直供(seasons+currentSeasonNumber)在场时以直供为权威跳过; 缺席时字节级保持原行为。 */
  if (typeof playlistInfo.seasonNumber === "number" && playlistInfo.seasonNumber !== _epCurrentSeasonNum && (!Array.isArray(playlistInfo.seasons) || !playlistInfo.seasons.length || typeof playlistInfo.currentSeasonNumber !== "number")) {
    _epCurrentSeasonNum = playlistInfo.seasonNumber;
  }
  _epSeasonDataFrom(playlistInfo); /* [folderseason-20260927] 刮削季视图数据随推送体入仓(见 _epSeasonView) */
  syncEpLabel();
  if (currentPopup === "pEp") {
    buildEpStrip();
  }

  /* ★★★ S5: 弹幕自动开启持久化 — 新视频时自动恢复弹幕 ★★★
     [ui21-20261003 用户拍板 ⑦] 偏好 = 广播体 danmakuAutoLoad(KOP user-config, 两引擎同一真源);
     宿主驱动会话(自研侧车)由 Rust 统一触发, 本覆盖层不再自行拉取(防双发)。 */
  if (!S.dmOn && !_dmHostDriven) {
    try {
      if (playlistInfo.danmakuAutoLoad === true) {
        /* [B7 20260703] 先清后排: playlist-updated 一次起播会触发两次, 只保留最后一次, 消除自动开启的重复并发请求 */
        if (_dmAutoOpenTimer) {
          clearTimeout(_dmAutoOpenTimer);
          _dmAutoOpenTimer = null;
        }
        _dmAutoOpenTimer = setTimeout(() => {
          _dmAutoOpenTimer = null;
          _kopAfterFileFirstFrame("autoOpen", () => {
            /* [mountfast-20261006] 首帧之后再匹配(见 _kopAfterFileFirstFrame) */
            if (S.dmOn) {
              return;
            } /* 已被其他逻辑开启，无需重复 */
            if (_kopDmIsPinned()) {
              return;
            } /* [mega9req-20260621] R4: 用户已手动为本视频选定弹幕 → 不自动覆盖 */
            const loader = $("dmLoader");
            if (loader) {
              loader.classList.add("active");
            }
            const _keyAtFire = _dmCurVideoKey; /* [dmswitch-20260713] 发起时身份快照(与 P1-03 世代守卫同范式) */
            /* [R7b 20260621] 防跨视频残留: 自动开启前先 danmaku-unload 清掉上一视频残留弹幕(渲染器 _comments 跨视频常驻, 同进程换片不发 danmaku-clear), 再按当前视频重搜。若当前视频匹配失败也不会残留上一视频弹幕。danmaku-unload 仅清渲染器, 不动 danmakuAutoLoad 记忆开关 */
            ipcRenderer.invoke("danmaku-unload").catch(() => {});
            _kopDmRefreshWithRetry().then(result => {
              if (loader) {
                loader.classList.remove("active");
              }
              if (_dmCurVideoKey !== _keyAtFire) {
                return;
              } /* [dmswitch-20260713] 旧集迟到回调绝不触碰当前集状态 */
              if (result && result.success) {
                S.dmOn = true;
                _dmAppliedKey = _dmCurVideoKey;
                syncDm();
                sendDmConfig();
                const mi = $("dmMatchInfo");
                if (mi) {
                  mi.textContent = formatDmMatchInfo(result.animeTitle, result.episodeTitle, result.episodeNumber);
                }
                _kopDmSetCount(result.count); /* [dmcount 20260813] 新视频记忆自动开启: 与匹配信息同点落笔(已过 _keyAtFire 身份守卫) */
              } else if (result && result.stale) {
                /* [dmswitch-20260713] stale=身份变更瞬态 → 静默不熄灯(对齐手动开关 6229 既有语义; 旧缺此分支,
                   stale 落入下方熄灯路径 = "切集后弹幕有时被关"的竞态来源之一) */
              } else if (_dmAppliedKey !== _dmCurVideoKey) {
                /* [uiglass-dmfix-20260625] 记忆自动开启: 新视频匹配失败 → 绝不残留"应用成功"假象, 熄灯+清渲染器(仅当本视频从未成功加载过才熄灯) */
                S.dmOn = false;
                syncDm();
                try {
                  ipcRenderer.invoke("danmaku-unload").catch(() => {});
                } catch (e) {}
              }
            }).catch(() => {
              if (loader) {
                loader.classList.remove("active");
              }
              if (_dmCurVideoKey !== _keyAtFire) {
                return;
              } /* [dmswitch-20260713] 同上键守卫 */
              if (_dmAppliedKey !== _dmCurVideoKey) {
                S.dmOn = false;
                syncDm();
                try {
                  ipcRenderer.invoke("danmaku-unload").catch(() => {});
                } catch (e) {}
              }
            });
          });
        }, 1500);
      }
    } catch (e) {}
  }
  /* ★★★ [dmfollow-20260613] 弹幕切集自动跟随:弹幕已开(S.dmOn===true)时,切集后按新集重拉并替换旧弹幕。
     防抖 500ms 应对 playlist-updated 在 mpv-start 完成与 mpv-set-playlist-info 回灌时各触发一次——只处理最后一次,
     确保 playlist_state(currentIndex/seasonNumber)已是最终值。与上方 !S.dmOn 自动开启分支互斥
     (一个管"没开就自动开",一个管"开着就跟随切")。danmaku-refresh 内部 increment_danmaku_session 令旧 loadGen 失效
     + 渲染器 danmaku-load 开头即 clearStage → 天然替换非叠加,无需单独清屏。
     不破坏:手动开关 / 搜索选集 / 手动刷新 等既有弹幕路径。 ★★★ */
  if (S.dmOn && _kopMediaChanged && !_dmHostDriven) {
    /* [B5.2 20260705] 仅"真的换了在播集"(_kopMediaChanged, 同一 playlist-updated handler 上游按播放身份计算)才跟随刷新弹幕; 切季浏览(在播集未变)不再打断弹幕 [ui21-20261003 用户拍板 ⑦] 宿主驱动会话由 Rust 跟随 */
    if (_dmFollowTimer) {
      clearTimeout(_dmFollowTimer);
      _dmFollowTimer = null;
    }
    _dmFollowTimer = setTimeout(function () {
      _dmFollowTimer = null;
      _kopAfterFileFirstFrame("follow", function () {
        /* [mountfast-20261006] 首帧之后再重拉(见 _kopAfterFileFirstFrame) */
        if (!S.dmOn) {
          return;
        } /* 防抖窗口内弹幕被手动关闭,取消本次跟随 */
        if (_kopDmIsPinned()) {
          return;
        } /* [mega9req-20260621] R4: 用户已手动为本视频选定弹幕 → 不自动跟随覆盖 */
        const loader = $("dmLoader");
        if (loader) {
          loader.classList.add("active");
        }
        var _keyAtFire = _dmCurVideoKey; /* [dmswitch-20260713] 发起时身份快照(与 P1-03 世代守卫同范式) */
        _kopDmRefreshWithRetry().then(function (result) {
          if (loader) {
            loader.classList.remove("active");
          }
          if (_dmCurVideoKey !== _keyAtFire) {
            return;
          } /* [dmswitch-20260713] 旧集迟到回调绝不触碰当前集状态 */
          if (result && result.success) {
            S.dmOn = true;
            _dmAppliedKey = _dmCurVideoKey;
            syncDm();
            sendDmConfig();
            const mi = $("dmMatchInfo");
            if (mi) {
              mi.textContent = formatDmMatchInfo(result.animeTitle, result.episodeTitle, result.episodeNumber);
            }
            _kopDmSetCount(result.count); /* [dmcount 20260813] 切集跟随: 与匹配信息同点落笔(已过 _keyAtFire 身份守卫) */
          } else if (result && result.stale) {
            /* [dmswitch-20260713] stale=身份变更瞬态 → 静默不熄灯(对齐手动开关 6229 既有语义; 旧缺此分支
               是"切集后弹幕有时被关"的直接竞态来源: 二次仍 stale 的旧集结果会把新集拍熄并连带扑灭其在途跟随) */
          } else if (_dmAppliedKey !== _dmCurVideoKey) {
            /* [uiglass-dmfix-20260625] 切集跟随: 新集匹配失败 → 不残留假成功, 熄灯+清渲染器(仅当本集从未成功加载过才熄灯, 同身份瞬时抖动不误关) */
            S.dmOn = false;
            syncDm();
            try {
              ipcRenderer.invoke("danmaku-unload").catch(function () {});
            } catch (e) {}
          }
        }).catch(function () {
          if (loader) {
            loader.classList.remove("active");
          }
          if (_dmCurVideoKey !== _keyAtFire) {
            return;
          } /* [dmswitch-20260713] 同上键守卫 */
          if (_dmAppliedKey !== _dmCurVideoKey) {
            S.dmOn = false;
            syncDm();
            try {
              ipcRenderer.invoke("danmaku-unload").catch(function () {});
            } catch (e) {}
          }
        });
      });
    }, 500);
  }
});

/* [folderseason-20260927 用户拍板·底层根治] 当前集那一季的 TMDB 集表晚到(主窗缓存未命中时后台拉取, cbFetchFolderSeasonForOverlay):
   只在本会话最近一次推送声明"需要这一季"(tmdbSeasonWant)时接收; 不改写播放列表状态。 */
ipcRenderer.on("kop-folder-season", (event, data) => {
  try {
    const want = S.tmdbSeasonWant;
    if (!data || !want || String(data.id) !== String(want.id) || Number(data.s) !== Number(want.s)) {
      return;
    }
    if (!Array.isArray(data.eps) || !data.eps.length) {
      return;
    }
    S.tmdbSeason = data;
    S.tmdbSeasonWant = null;
    syncEpLabel();
    if (currentPopup === "pEp") {
      buildEpStrip();
    }
  } catch (e) {}
});

/* ★★★ 批次④·路径C·Live Push:接收详情页推送的 TMDB stills 增量,动态补全/替换覆盖层剧集卡海报。
   - payload: { stills: [{ episodeNumber:Number, stillPath:String('/xxx.jpg') }, ...] }
   - 行为:
     1) 同步更新 S.playlist[].tmdbStillPath,使后续 buildEpStrip 重建时直接命中 TMDB;
     2) 对当前已渲染卡片:有 img → 更新 data-fallback;img 已 hide → 用 TMDB 重试加载;
        无 img(原本 emby/tmdb 都缺) → 注入新 img 并绑定 onerror=hide。
   - 一切异常静默,绝不影响主流程(原 emby→tmdb→hide 链不会被破坏)。 ★★★ */
ipcRenderer.on("mpv-overlay-poster-delta", (event, payload) => {
  try {
    if (!payload || !Array.isArray(payload.stills) || payload.stills.length === 0) {
      return;
    }
    const stillsByEpNum = new Map();
    payload.stills.forEach(s => {
      if (s && typeof s.episodeNumber === "number" && s.stillPath) {
        stillsByEpNum.set(s.episodeNumber, s.stillPath);
      }
    });
    if (stillsByEpNum.size === 0) {
      return;
    }

    /* 1) 回写 S.playlist 让后续 buildEpStrip 重建直接拿到 TMDB 路径 */
    if (Array.isArray(S.playlist)) {
      for (let idx = 0; idx < S.playlist.length; idx++) {
        const it = S.playlist[idx];
        if (!it) {
          continue;
        }
        const epNum = typeof it.episodeNumber === "number" ? it.episodeNumber : idx + 1;
        const sp = stillsByEpNum.get(epNum);
        if (sp && !it.tmdbStillPath) {
          it.tmdbStillPath = sp;
        }
      }
    }

    /* 2) 当前已渲染卡片:精准热补图 */
    if (!epStrip) {
      return;
    }
    const cards = epStrip.querySelectorAll(".ep-card[data-ep-num]");
    for (let k = 0; k < cards.length; k++) {
      const card = cards[k];
      const epNum = parseInt(card.getAttribute("data-ep-num"), 10);
      if (!Number.isFinite(epNum)) {
        continue;
      }
      const sp = stillsByEpNum.get(epNum);
      if (!sp) {
        continue;
      }
      /* ★★★ 2026.05 修复(根因1):同 buildEpStrip 一致,使用注入的 TMDB 代理地址 ★★★ */
      const tmdbUrl = _overlayTmdbImgBase + "/w400" + sp;
      const img = card.querySelector("img.ep-card-bg-img");
      if (img) {
        img.removeAttribute("data-fallback");
        img.onerror = function () {
          this.style.display = "none";
        };
        img.style.display = "";
        if (img.src !== tmdbUrl) {
          img.src = tmdbUrl;
        }
      } else {
        const bg = card.querySelector(".ep-card-bg");
        if (!bg) {
          continue;
        }
        const newImg = document.createElement("img");
        newImg.className = "ep-card-bg-img";
        newImg.setAttribute("data-ep-num", String(epNum));
        newImg.onerror = function () {
          this.style.display = "none";
        };
        newImg.src = tmdbUrl;
        bg.appendChild(newImg);
      }
    }
  } catch (_e) {}
});

/* [批次7·死代码 20260712] 原"mpv-episode-changed → 高亮校正+弹幕跟随刷新"死监听器已切除(同上, 发射器
   已死从未执行): 高亮/清 pending 由 playlist-updated 确认链承接([切集根治 2026-06] S.epIdx/S.epPendingIdx
   同步), 切集弹幕跟随由 playlist-updated 的 [dmfollow-20260613] 防抖分支承接(500ms 去重, 逻辑更完备)。 */

/* 【v5 pending/failed】切集中间态 */
/* [mountnext-20260926 用户拍板·底层根治] 慢源提示: 切集发出后 6 秒仍未打开(仍是同一待切目标)→ 提示一次"正在打开第 N 集…"。
   原先只立即显示目标集号, 慢源(挂载盘 / 冷启动)最长约 2 分钟没有任何提示。[epnumrevert-20260927 用户拍板] 集号 = 列表位置号(第几个)。
   [folderseason-20260927 用户拍板] 刮削季视图下为刮削集号(与选集按钮同一口径, 见 _epShownNum)。 */
var _epOpeningHintTimer = null;
function _epOpeningHintArm(pIdx) {
  if (_epOpeningHintTimer) {
    clearTimeout(_epOpeningHintTimer);
    _epOpeningHintTimer = null;
  }
  _epOpeningHintTimer = setTimeout(function () {
    _epOpeningHintTimer = null;
    if (S.epPendingIdx !== pIdx) {
      return;
    }
    try {
      showOverlayToast("正在打开第 " + _epShownNum(pIdx) + " 集…（来源读取较慢）", 3500);
    } catch (_e) {}
  }, 6000);
}
ipcRenderer.on("mpv-episode-switch-pending", (event, data) => {
  if (!data) {
    return;
  }
  var pIdx = parseInt(data.pendingIndex, 10);
  if (Number.isNaN(pIdx)) {
    return;
  }
  S.epPendingIdx = pIdx;
  /* [autonext-20261005 根治] 切集已在途: 这一刻之前武装、尚未到点的倒计时随之作废(只取消不抑制 —— 不是用户取消)。 */
  try {
    _nextEpCancelCountdown();
  } catch (_e) {}
  syncEpLabel();
  if (currentPopup === "pEp") {
    buildEpStrip();
  }
  try {
    if (syncNextEpBtn) {
      syncNextEpBtn();
    }
  } catch (_e) {}
  _epOpeningHintArm(pIdx);
});
ipcRenderer.on("mpv-episode-switch-failed", (event, data) => {
  if (!data) {
    return;
  }
  /* [复核加固 20260712] 陈旧失败守卫: 仅当失败的目标正是"当前等待中的切集"(attemptedIndex 与 pending 匹配)
     才执行回滚/提示。慢源失败(mpv-start 最长 20s pending)可迟到于更新的切集或成功确认(playlist-updated
     已清 pending) —— 旧失败绝不能清掉新切集的 pending、把高亮拽回旧 committed、或弹误导性红条。 */
  var _fAttempted = parseInt(data.attemptedIndex, 10);
  if (typeof S.epPendingIdx !== "number" || Number.isNaN(_fAttempted) || _fAttempted !== S.epPendingIdx) {
    return;
  }
  /* 失败回滚：清掉 pending → 高亮重新落到 committed */
  S.epPendingIdx = null;
  if (typeof data.committedIndex === "number") {
    S.epIdx = Math.max(0, data.committedIndex);
  }
  syncEpLabel();
  if (currentPopup === "pEp") {
    buildEpStrip();
  }
  try {
    if (syncNextEpBtn) {
      syncNextEpBtn();
    }
  } catch (_e) {}
  try {
    syncPlotSummary();
  } catch (_e) {}
  /* 明确失败提示 */
  try {
    ipcRenderer.send("mpv-debug-log", {
      category: "OMC-DEBUG",
      text: "overlay episode-switch-failed attempted=" + data.attemptedIndex + " committed=" + data.committedIndex + " reason=" + data.reason
    });
  } catch (_e) {}
  /* [swtoast-20260908 用户拍板] 原临时 div 红条(顶部 80px 内联样式)改走与弹幕失败提示同一通道 showOverlayToast → #overlayToast
     (.overlay-toast 白胶囊, 进度条上方居中), 文案与 3.5s 时长不变, 不新增任何样式 = 与弹幕类提示按构造逐字一致 */
  /* [mountnext-20260926 用户拍板·底层根治] 按失败阶段(08 _kopEmitEpSwitchFailed)如实提示: 只有发出加载之前失败('resolve', 旧集仍在播)
     才说"已回到第 N 集"; 已发出加载('load': loadfile replace 已卸下旧集)→ 只说目标集打不开, 加载失败卡片(mpv-load-failed)照常保留;
     确认超时已关闭播放器('closed')→ 如实说明。旧载荷无 phase 视同 'resolve'(原文案)。
     [epnumrevert-20260927 用户拍板] 集号 = 列表位置号(第几个), 与选集按钮同一口径。
     [folderseason-20260927 用户拍板] 刮削季视图下为刮削集号(同一口径, 见 _epShownNum)。 */
  var _fPhase = String(data.phase || "resolve");
  var _fMsg = _fPhase === "closed" ? "第 " + _epShownNum(_fAttempted) + " 集长时间无法打开，已关闭播放器" : _fPhase === "load" ? "第 " + _epShownNum(_fAttempted) + " 集无法打开：" + (data.reason || "未知原因") : "切集失败：" + (data.reason || "未知原因") + "，已回到第 " + _epShownNum(data.committedIndex || 0) + " 集";
  try {
    showOverlayToast(_fMsg, 3500);
  } catch (_e) {}
});
/* [verswitch-20260901] 版本切换失败回执(Rust mpv_episode_switch_notify 'version-failed'): 仅当失败的正是当前 pending
   的那个版本才回滚 ✓ 并提示(陈旧失败守卫, 与切集 failed 同纪律; 提示样式同款 = showOverlayToast 白胶囊 [swtoast-20260908])。 */
ipcRenderer.on("mpv-version-switch-failed", (event, data) => {
  if (!data) {
    return;
  }
  var _fId = String(data.mediaSourceId || "");
  if (!S.verPendingId || _fId !== String(S.verPendingId)) {
    return;
  }
  S.verPendingId = null;
  if (currentPopup === "pVer") {
    try {
      verLoadVersions();
    } catch (e) {}
  }
  /* [swtoast-20260908 用户拍板] 同切集失败: 红条改走 showOverlayToast 白胶囊, 文案与 3.5s 时长不变 */
  try {
    showOverlayToast("版本切换失败：" + (data.reason || "未知原因"), 3500);
  } catch (_e) {}
});

/* Shared state sync (PRO presets, danmaku, etc.) */
ipcRenderer.on("mpv-shared-state", (event, patch) => {
  if (!patch) {
    return;
  }
  if (patch.videoFilter !== undefined) {
    S.vPreset = patch.videoFilter;
    syncPro();
  }
  if (patch.audioPreset !== undefined) {
    S.aPreset = patch.audioPreset;
    syncPro();
  }
  if (patch.danmakuEnabled !== undefined) {
    S.dmOn = patch.danmakuEnabled;
    syncDm();
  }
  if (patch.danmakuConfig) {
    if (patch.danmakuConfig.fontSize !== undefined) {
      S.dmSize = patch.danmakuConfig.fontSize;
    }
    if (patch.danmakuConfig.opacity !== undefined) {
      S.dmOpa = patch.danmakuConfig.opacity;
    }
    if (patch.danmakuConfig.displayArea !== undefined) {
      S.dmArea = patch.danmakuConfig.displayArea;
    }
    if (patch.danmakuConfig.scrollDuration !== undefined) {
      S.dmSpeed = patch.danmakuConfig.scrollDuration;
    }
    syncDm();
  }
});

/* Controls visibility override from main.js */
ipcRenderer.on("overlay-visibility", (event, visible) => {
  if (visible) {
    /* ★★★ 首帧门控（防御性双重保护，showControls 内部也有检查）★★★ */
    if (_mpvReady) {
      showControls();
      /* [覆盖层慢起播修复 2026-06-13] 起播但首帧未到 → 武装兜底定时器, 防慢源下控件被锁死十几秒 */
    } else {
      armControlsFallback();
    }
  } else {
    /* [覆盖层慢起播修复] 覆盖层隐藏(返回/取消) → 清掉未触发的兜底, 避免在非播放态误显控件 */
    clearControlsFallback();
    if (!currentPopup) {
      if (_hideTimer) {
        clearTimeout(_hideTimer);
        _hideTimer = null;
      } /* [vis-root 20260721] 强制隐藏路径同步清计时器 */
      applyControlsVisible(false, "overlay-visibility-false");
    }
  }
});

/* [覆盖层慢起播修复 2026-06-13] Rust wire_mpv_overlay(每次起播、loadfile 之前)广播此信号 → 武装控件兜底定时器。
   这是 Tauri 下 100% 会触发的起播信号(原 overlay-visibility / 鼠标心跳仅旧 Electron main.js 发, Tauri 不触发)。
   若首帧未到则 CONTROLS_FALLBACK_MS 后自动解锁控件; 首帧真到达由下方 handler 的 clearControlsFallback() 清掉。 */
ipcRenderer.on("mpv-overlay-arm-controls", () => {
  /* [面板提速P2 20260701] 每次起播接线必发 → 标记"等待首个 playlist-updated", 驱动剧集面板空态显示"加载中…" */
  try {
    _kopEpAwaitingSet(true);
  } catch (e) {}
  /* [maxroot-20261002] 最大化态不在此假定复位: Rust 接线在发出本信号的同一时刻按 mpv 窗口实际几何下发 topbar-state.maximized
     (overlay_wiring.rs → maximize::publish_current); 主窗最大化时开播, 播放窗按工作区起窗即为最大化态。 */
  /* [起播提速·零延迟同显] 复刻旧 Electron ipc-connected 的"零延迟原生级覆盖层"(main.js:18681 立即解锁):
     wire 已把覆盖层 SetWindowPos 显示 → 此刻【立即】解锁全部控件(不再武装 2000ms 兜底定时器、不再等真首帧),
     令覆盖层全量内容随覆盖层贴上 mpv 那一刻零延迟同显。动作与 armControlsFallback 的 setTimeout 体逐字相同(2988-2990),
     仅去掉 2000ms 等待; 真首帧滤镜由 mpv-first-frame-rendered handler 照常应用(本改不碰它, 故无双触发风险)。 */
  try {
    if (!_mpvReady) {
      _mpvReady = true;
      try {
        document.body.classList.remove("mpv-nosource");
      } catch (e) {}
      showControls();
    }
  } catch (e) {}
});

/* ★★★ 首帧确认信号：main.js 通过 video-params/w 确认 MPV VO 已完成首帧渲染后发送 ★★★
   收到此信号后解除 _mpvReady 门控；★★★ 修复：自动调用 showControls() 让覆盖层立即显示，
   不再需要用户手动移动鼠标（修复 CD2 等慢首帧场景下"覆盖层不显示"的根因）★★★ */
ipcRenderer.on("mpv-first-frame-rendered", () => {
  _mpvReady = true;
  /* [覆盖层慢起播修复 2026-06-13] 真首帧已到 → 清掉兜底定时器(避免其稍后再空跑一次) */
  clearControlsFallback();
  /* [D2 2026-06-12] 首帧已到 → 解除无源态/失败提示, 回归首帧门控的正常控件显隐语义 */
  try {
    document.body.classList.remove("mpv-nosource");
    document.body.classList.remove("mpv-load-failed");
    document.body.classList.remove("mpv-load-failed-midstream");
  } catch (e) {}
  // ★ 关键修复：首帧到达时主动显示控件（依赖 _hideTimer 在 3 秒后自动隐藏）★
  try {
    showControls();
  } catch (e) {}
  // ★★★ 持久记忆应用：MPV 进程已运行（IPC 通），此时直接重新读取 localStorage 持久化值并应用 ★★★
  // 设计：每次新 MPV 进程都会触发一次此事件（_mpvOverlaysShown 在 MPV 退出时被 main.js 重置）。
  // 不依赖 S 状态（避免 init 段 IPC 异步竞态），直接 invoke get-saved → 立即 apply，绝对可靠。
  try {
    /* [prestart-20260920 用户拍板·底层根治] 原 [Pro还原 2026-06-29] "首帧回放上次音量(volSetMpv)"已移除: 音量成为建进程参数(--volume),
       药丸初值由装载期镜像对齐块与 mpv-volume-sync 维护。首帧后不再对 mpv 下发任何音量 / 字幕字体 / 填充模式 / 音效预设命令
       (它们全部在 Rust 建进程时带参, 见 commands/mpv.rs session_pref_launch_args); 视效预设按已解码流 HDR/SDR 裁决, 仍在首帧后应用。 */
    /* [批次4·P1-12 20260712] 字幕大小/颜色并入首帧重放(localStorage 为真源; sub-delay 维持会话级不复用)
       [subnative-20260926] 位置不在此重放: 位置设定 P 随联动引擎配置在同一首帧事件下发(_secApplySavedStyle → _secPushEngineCfg),
       sub-pos 生效值由 polaris-dualsub.lua 按档位裁决。背景自适应只接管颜色, 字号重放移出其门控(原门控连字号 / 位置一并跳过,
       开着背景自适应时新进程丢失保存的字号与位置)。 */
    try {
      var _subSize = parseInt(localStorage.getItem("cinema_mpv_sub_font_size"), 10);
      if (!isNaN(_subSize)) {
        ipcRenderer.invoke("mpv-set-property", "sub-font-size", _subSize).catch(function () {});
      }
      if (localStorage.getItem("cinema_mpv_sub_autobg") !== "on") {
        var _subColor = localStorage.getItem("cinema_mpv_sub_color");
        if (_subColor) {
          ipcRenderer.invoke("mpv-set-property", "sub-color", _subColor).catch(function () {});
        }
      }
    } catch (_subReplay) {}
    /* [mpvfix5-6 20260709] 无效轨修复(修正案: 只修坏态, 跨集沿用保留): 上一集手选的 aid/sid 数字号
       超出新文件同类轨道数时 mpv 无轨可选 = 下一集无声/无字幕。仅越界才复位 'auto';
       有效沿用与 sid=no(用户关字幕)一律不动; trackmem 记忆恢复在主窗同事件内独立执行不受影响。 */
    (async function _kopFixInvalidTracks() {
      try {
        var _tl = await ipcRenderer.invoke("mpv-get-property", "track-list");
        if (!Array.isArray(_tl)) {
          return;
        }
        var _na = 0;
        var _ns = 0;
        for (var _ti = 0; _ti < _tl.length; _ti++) {
          var _tt = _tl[_ti] && _tl[_ti].type;
          if (_tt === "audio") {
            _na++;
          } else if (_tt === "sub") {
            _ns++;
          }
        }
        var _aid = await ipcRenderer.invoke("mpv-get-property", "aid");
        if (typeof _aid === "number" && _aid > _na) {
          await ipcRenderer.invoke("mpv-switch-audio", "auto");
        }
        var _sid = await ipcRenderer.invoke("mpv-get-property", "sid");
        if (typeof _sid === "number" && _sid > _ns) {
          await ipcRenderer.invoke("mpv-set-property", "sid", "auto");
        }
      } catch (_e) {}
    })();
    ipcRenderer.invoke("mpv-get-saved-fit-mode").then(saved => {
      if (saved && saved.mode && (saved.mode === "stretch" || saved.mode === "cover")) {
        S.fit = saved.mode;
        try {
          syncFit();
        } catch (e) {}
        /* [prestart-20260920] 只同步 UI: 填充模式已由建进程参数(--keepaspect/--panscan/--video-zoom)从首帧起生效, 不再首帧后跳变 */
      }
    }).catch(() => {});
    ipcRenderer.invoke("mpv-get-saved-filter").then(async saved => {
      if (!saved) {
        return;
      }
      /* [批次C·req7] 真实 Pro 门控:非 Pro 不应用已存视/音效预设(防"UI 锁定但效果仍生效")。先刷新一次 Pro 状态,防首帧早于启动查询返回。 */
      if (!_overlayIsPro) {
        try {
          const _pr = await ipcRenderer.invoke("mpv-check-pro-status");
          _overlayIsPro = !!_pr && !!_pr.isPro;
        } catch (e) {}
      }
      if (saved.videoFilter && saved.videoFilter !== "off") {
        S.vPreset = saved.videoFilter;
        try {
          syncPro();
        } catch (e) {}
        if (_overlayIsPro) {
          ipcRenderer.invoke("mpv-apply-visual-preset", saved.videoFilter).catch(() => {});
        }
      }
      if (saved.audioPreset && saved.audioPreset !== "off") {
        S.aPreset = saved.audioPreset;
        try {
          syncPro();
        } catch (e) {}
        /* [prestart-20260920] 只同步 UI: af 已由建进程参数(--af, 同一 Pro 门 license_verify 与同一字典 audio_preset_af_string)
           从第一个采样起生效, 首帧后不再运行期重建音频滤镜链(= 开头卡一两下的根因) */
      }
    }).catch(() => {});
  } catch (e) {}
});

/* ★★★ 步骤A 配套：mpv-exit 时主进程发送此信号，重置 _mpvReady=false ★★★
/* Real mpv EOF is the only backend completion signal. The visible overlay owns
   the single countdown; errors and other end-file reasons never advance. */
ipcRenderer.on("mpv-playback-finished", (event, data) => {
  try {
    if (!data || data.reason !== "eof") {
      return;
    }
    if (!data.isEpisode || !data.nextItem) {
      return;
    }
    if (_nextEpCountdownActive) {
      return;
    }
    _nextEpStartCountdown("backend-eof");
  } catch (_e) {}
});

/* ================================================================
   设计目的：
   - 步骤 A 让兼容模式下 mpvOverlayWindow 在 MPV 退出时仅 hide 不销毁（保留预热）。
   - 但 _mpvReady 是窗口生命周期变量，hide 不会重置 → 残留 true 会导致下次 MPV
     启动时鼠标事件 (mousemove) 立即触发 showControls → controls 提前显示。
   - 此 handler 在 mpv-exit 时同步重置 _mpvReady=false 并隐藏控件，恢复"等首帧才能显示"的语义。 */
ipcRenderer.on("mpv-overlay-reset-ready", () => {
  _mpvReady = false;
  _overlayReleaseKeyboard("session-reset", true);
  /* 关闭/退出/崩溃收敛必发本事件 → 在此取消覆盖层自动续播倒计时:
     原 handler 漏取消 → 关闭后倒计时仍到点 invoke('mpv-overlay-switch-episode') 把 MPV 重新拉起+反复隐藏主窗。
     _nextEpCancelCountdown 幂等; 与 Rust 侧 user_just_closed 护栏双保险(此处根除触发源, 那里兜底竞态窗口)。 */
  try {
    _nextEpCancelCountdown();
  } catch (e) {}
  _nextEpPaused = false;
  _nextEpBuffering = false;
  _nextEpSeeking = false;
  _nextEpSetAutoSuppressed(false);
  ++_ovSkipLoadGeneration;
  _ovSkipProgressSeen = false;
  _ovSkipPosition = 0;
  _ovSkipDuration = 0;
  if (_ovSkipLoadTimer) {
    clearTimeout(_ovSkipLoadTimer);
    _ovSkipLoadTimer = null;
  }
  _ovSkipPlaylistInfo = null;
  _ovSkipScope = null;
  _ovSkipMediaKey = "";
  _ovSkipIntroTriggered = false;
  _ovSkipOutroTriggered = false;
  ovResetSkipUi();

  /* [模式E根治·E1 20260707] 关闭/退出彻底复位 stall 可视化状态: 防"关闭瞬间恰停在 stall=true / pfc=true"带入下段播放
     (虽下一帧位置推进会自愈, 此处一次清零杜绝 ≤500ms 残留), 并同步清掉 body.mpv-buffering。 */
  try {
    _kopStallSince = 0;
    _kopStallLastPos = -1;
    _kopStalled = false;
    _kopPfcBuf = false;
    _kopSyncBuffering();
  } catch (e) {}
  /* [srcretry-20261001] 会话收尾: 后台重试提示状态随之清零(不带入下段播放)。 */
  try {
    _kopSrcRetryClear();
  } catch (e) {}
  /* [perf-B5 20260725] 与 E1 同族对称复位: seek 事务在途真值与回流过滤目标一并清零,
     防"关闭瞬间恰停在 seek 在途"带入下段播放而永久过滤进度渲染。 */
  try {
    _kopSeekInFlight = false;
    _kopSeekEchoTarget = -1;
  } catch (e) {}
  /* [面板提速P2 20260701] 播放会话结束 → 清除"等待首个 playlist-updated"标志, 面板回归普通空态语义 */
  try {
    _kopEpAwaitingSet(false);
  } catch (e) {}
  /* [mega9req-20260621] R8/R4: 播放器关闭 → 彻底清空弹幕状态(匹配信息+渲染器+身份键+钉死), 杜绝"重开仍显上一视频信息/串台上一视频弹幕" */
  _dmCurVideoKey = "";
  _kopDmResetState();
  /* [P4 切片清残留 2026-06-26] 关闭/退出 → 彻底清空"上一视频"的显示信息(标题/LOGO/海报/剧情/剧集列表 + 媒体服务器身份),
     杜绝下次起播在新 playlist-updated 到达前, 复用常驻覆盖层显示上一个视频信息。reset-ready 由 Rust 所有关闭/退出/崩溃收敛
     路径必发(mpv.rs:832/879, mpv_ctrl.rs:1311, overlay_wiring.rs:369), 是干净的"视频已结束"边界, 此处清空 100% 安全
     (无新视频在加载, 绝不误清新信息); 全程 try 吞错, 空状态下 syncPlotSummary/syncEpLabel 已在 init(7103) 验证安全。 */
  try {
    _epMediaTitle = "";
    _epLogoUrl = "";
    S.playlist = [];
    S.epCount = 0;
    S.epIdx = 0;
    S.epMode = false;
    S.epPendingIdx = null;
    _epSeasonDataFrom(null); /* [folderseason-20260927] 会话结束清空刮削季视图数据 */
    S.rating = "";
    S.genres = "";
    S.tmdbId = null;
    S.mediaType = ""; /* [cinefav 20260710] 会话结束清收藏联动身份, 防跨会话误收藏上一部片 */
    S.serverType = "";
    S.serverUrl = "";
    S.token = "";
    S.userId = "";
    S.versions = null;
    S.currentMediaSourceId = "";
    S.verPendingId = null;
    S.verPendingAt = 0; /* [verswitch-20260901] */
    try {
      _verSyncButton();
    } catch (e) {}
    updateLogo("");
    try {
      syncEpLabel();
    } catch (e) {}
    try {
      syncPlotSummary();
    } catch (e) {}
    if (currentPopup === "pEp") {
      try {
        updateEpPanelHeader();
      } catch (e) {}
      try {
        buildEpStrip();
      } catch (e) {}
    }
  } catch (e) {}
  /* 会话结束统一关闭唯一 Hero、复位简介媒体身份与播放器级静音镜像。 */
  try {
    if (currentPopup === "pCine") {
      closeAll();
    } else if (typeof _cineOnCloseAll === "function") {
      _cineOnCloseAll();
    }
    _cineMediaKey = "";
  } catch (e) {}
  try {
    if (_overlayMuted) {
      _overlayMuted = false;
      if (typeof _kopApplyMuteUI === "function") {
        _kopApplyMuteUI();
      }
    }
  } catch (e) {}
  /* [mpvfix3-H1 20260709] 会话收尾补清进度条五件套: 本处理器原复位了其它一切显示状态, 唯独漏了
     已播条宽度/滑块位置/双时间标签(#progressFill/#progressHandle/#progressTimeLeft/Right)与
     _progressDuration/_progressBuffered —— 覆盖层 webview 常驻不销毁, 残值会在下一会话
     arm-controls 亮出控件后、首个 mpv-progress-update 到达前(慢源可达数秒)原样示人
     = "从零播放进度条却停在某个点"的根因(全文件原本零清零路径, 唯一硬清 6978 仅缓冲层)。
     此刻控件已被下方 applyControlsVisible(false) 保证隐藏(且本 try 先于其执行时条也不可见:
     reset-ready 五个 Rust 发射点全部紧跟 overlay.hide()), 清的是不可见节点, 零副作用;
     _progRender 为既有唯一渲染器(顶层同域函数), 清零值=页面出厂默认。 */
  try {
    _progressDuration = 0;
    _progressBuffered = 0;
    _progressBufferedRanges = null; /* [批次4·缓冲条真段] 会话收尾清缓冲段快照 */
    _progRender(0, 0, 0);
  } catch (e) {}
  /* [mpvfix3-H3 20260709] 拖动标志保险: 若恰在拖动中会话结束且 blur/visibilitychange 安全网
     (6623-6629 _kopSeekDragRelease)未及触发, window._seekDragging 残留 true 会让下一会话所有
     mpv-progress-update 渲染被拖动门(!window._seekDragging)永久拦截 = 进度条整段冻结。
     此处显式复位, 语义与 pointercancel/安全网完全同义(仅复位, 不 seek), 幂等零副作用。 */
  try {
    window._seekDragging = false;
    _volDragging = false; /* [vis-root 20260721] 两把拖动锁会话收尾全复位 */
    var _h3Trk = $("progressTrack");
    if (_h3Trk) {
      _h3Trk.classList.remove("dragging");
    }
  } catch (e) {}
  /* [mpvfix4-Y3 20260709] 会话收尾补清媒体信息面板(H-1 同族对称复位): 开着 pInfo 关播时 500ms 轮询
     interval 无人清 → 每秒最多 4 次 invoke 空转到下次手动关, 且面板 open 态残留进下一会话。
     toggleInfo(3359) 的开/关与外点关闭(7621)都清不到"会话结束"这条路 → 挂在 reset-ready 唯一收敛点。 */
  try {
    var _y3p = $("pInfo");
    if (_y3p) {
      _y3p.classList.remove("open");
    }
    if (typeof _videoInfoTimer !== "undefined" && _videoInfoTimer) {
      clearInterval(_videoInfoTimer);
      _videoInfoTimer = null;
    }
    if (typeof _syncInfoRow === "function") {
      _syncInfoRow();
    } /* [fsback-20260905] 设置面板「媒体信息」状态字同步 */
  } catch (e) {}
  /* [passdeg-20260905] 会话收尾复位"直通设备离线"提示闩: 下一会话仍缺席则再提示一次 */
  try {
    if (typeof window._resetAudioDegradedNotice === "function") {
      window._resetAudioDegradedNotice();
    }
  } catch (e) {}
  /* 会话结束是缩略图任务硬边界：真取消子进程并清空内存态；磁盘稀疏缓存保留供下次按需命中。 */
  try {
    _progThumbHide();
    _thumbCache = {};
  } catch (e) {}
  /* [iso2-B4 20260714] 会话收尾清章节态(刻度/按钮/面板; H-1 同族对称复位, 纯增量不触原行) */
  try {
    _chapReset();
  } catch (e) {}
  /* [pipkit 20260723] 会话终点自动解锁播放栏: 锁是"本次观看"的临时态(市面播放器同语义),
     跨会话残留会让下段播放"控件全无"難以归因。pip-simple 为偏好保留(仅 is-pip 下生效, 无残留风险);
     is-pip 由 Rust 权威 toggle-pip 事件独立驱动(硬关闭/崩溃发 false, 软关闭延续), 此处不越权触碰。 */
  try {
    if (document.body.classList.contains("ui-locked")) {
      document.body.classList.remove("ui-locked");
      if (typeof _syncLockBtn === "function") {
        _syncLockBtn();
      }
    }
  } catch (e) {}
  /* [覆盖层慢起播修复 2026-06-13] mpv 退出 → 清掉兜底定时器, 避免空闲期误显控件 */
  clearControlsFallback();
  /* [vis-root 20260721] 旧会话隐藏计时器随会话失效(防跨会话晚触发) */
  try {
    if (_hideTimer) {
      clearTimeout(_hideTimer);
      _hideTimer = null;
    }
  } catch (e) {}
  try {
    applyControlsVisible(false, "mpv-exit-reset");
  } catch (e) {}
  /* [D2 2026-06-12] 复位回无源态(下次 mpv 起播在首帧前 topbar 即在场), 清失败提示 */
  try {
    document.body.classList.add("mpv-nosource");
    document.body.classList.remove("mpv-load-failed");
    document.body.classList.remove("mpv-load-failed-midstream");
  } catch (e) {}
});

/* [D2/D4 2026-06-12] loadfile 失败(坏源/垃圾文件/网络拒绝) → 居中失败提示(纯 CSS ::after);
   ✕ 由无源态保证可点(Rust mpv.rs 失败分支 emit, 见 [D4])。
   [midresume-20261001] 载荷 phase=midstream(首帧之后的失败, Rust mpv_ctrl 标注) → 修饰类切到"播放中断"文案;
   其余(起播期 / 首帧前)仍为加载失败文案。 */
ipcRenderer.on("mpv-load-failed", (ev, d) => {
  try {
    document.body.classList.add("mpv-nosource");
    document.body.classList.add("mpv-load-failed");
    document.body.classList.toggle("mpv-load-failed-midstream", !!d && d.phase === "midstream");
  } catch (e) {}
  /* [srcretry-20261001] 失败卡片即最终结论: 停止后台重试提示。 */
  try {
    _kopSrcRetryClear();
  } catch (e) {}
});

/* [Q2 20260701] 缓冲指示: paused-for-cache(网络欠载冻结, pause 属性不变)可视化 —— 治"画面不动=按钮坏了"观感 */
ipcRenderer.on("mpv-buffering-state", (ev, d) => {
  /* [模式E根治·E1 20260707] 改经 _kopSyncBuffering 合并 stall 来源, 防与 stall 检测互相 toggle 打架(二者 OR 决定显隐)。 */
  _kopPfcBuf = !!d && !!d.buffering;
  _nextEpBuffering = _kopPfcBuf;
  /* [autonext-20261005] 缓冲只冻结倒计时(见 _nextEpStartCountdown 的计时器: _nextEpBuffering 期间不计秒), 不在此取消 ——
     原此处的取消与"缓冲只冻结倒计时，不视为用户取消"的设计自相矛盾, 慢源片尾欠载会让倒计时整轮重来。 */
  _kopSyncBuffering();
});

/* ================================================================
   Init
   ================================================================ */
/* [D2 2026-06-12] 无源态默认开启: 窗口可见而首帧未到(mpv 空闲/加载中/loadfile 失败)期间
   topbar(✕)常显可关。首帧到达(mpv-first-frame-rendered)移除; mpv 退出复位重新挂上。 */
try {
  document.body.classList.add("mpv-nosource");
} catch (e) {}
syncEpLabel();
syncPro();
syncFit();
/* [Pro还原 2026-06-29 弹幕参数持久记忆] 回填 S.dm*(下行 syncDm 刷 UI; 弹幕加载路径会 sendDmConfig 推渲染器); 末行修 Bug-2(字体只写不读) */
try {
  var _dz = localStorage.getItem("cinema_danmaku_size");
  if (_dz !== null) {
    S.dmSize = +_dz;
  }
  var _do = localStorage.getItem("cinema_danmaku_opa");
  if (_do !== null) {
    S.dmOpa = +_do;
  }
  var _dg = localStorage.getItem("cinema_danmaku_gap");
  if (_dg !== null) {
    S.dmGap = +_dg;
  } /* [dmgap-20260713] */
  var _dp = localStorage.getItem("cinema_danmaku_speed");
  if (_dp !== null) {
    S.dmSpeed = +_dp;
  }
  var _da = localStorage.getItem("cinema_danmaku_area");
  if (_da !== null) {
    S.dmArea = +_da;
  }
  var _df = localStorage.getItem("cinema_danmaku_font");
  if (_df) {
    S.dmFontFamily = _df;
  }
  var _ds = localStorage.getItem("cinema_danmaku_style");
  if (_ds === "all" || _ds === "scroll") {
    S.dmStyle = _ds;
  } /* [mpvfix5-8] */
} catch (e) {}
/* [ui21-20261003 用户拍板 ⑦] 弹幕自动开启偏好迁入 KOP user-config(danmakuAutoLoad, 两引擎同一真源): 旧 localStorage 键一次性上交后删除 */
try {
  var _dmLegacyAuto = localStorage.getItem("cinema_danmaku_auto");
  if (_dmLegacyAuto !== null) {
    ipcRenderer.invoke("danmaku-set-auto-load", _dmLegacyAuto === "1").catch(function () {});
    localStorage.removeItem("cinema_danmaku_auto");
  }
} catch (e) {}
syncDm();

/* Notify main.js that overlay is ready —— [maxroot-20261002] 移到本页 topbar-state 监听全部登记之后发出(见下方"就绪握手") */

/* Request initial data */
ipcRenderer.invoke("mpv-get-playlist-info").then(result => {
  if (result && result.success && result.playlistInfo) {
    S.epMode = !!result.playlistInfo.isEpisode;
    S.playlist = Array.isArray(result.playlistInfo.playlist) ? result.playlistInfo.playlist : [];
    S.epCount = S.playlist.length;
    S.epIdx = Math.max(0, parseInt(result.playlistInfo.currentIndex, 10) || 0);
    _ovSkipPlaylistInfo = result.playlistInfo;
    const initialSkipScope = ovBuildSkipScope(result.playlistInfo);
    if (!_ovSkipScope || _ovSkipScope.key !== initialSkipScope.key) {
      ovScheduleSkipScopeLoad(initialSkipScope, 0);
    }

    /* [Trickplay] 冷启动(覆盖层在播放中途打开)补读媒体服务器身份 */
    S.serverType = result.playlistInfo.serverType || "";
    S.serverUrl = result.playlistInfo.serverUrl || "";
    S.token = result.playlistInfo.token || "";
    S.userId = result.playlistInfo.userId || "";
    /* [cinefav 20260710] 冷启动补读收藏联动身份 */
    S.tmdbId = result.playlistInfo.tmdbId || null;
    S.mediaType = result.playlistInfo.mediaType || "";
    _epSeasonDataFrom(result.playlistInfo); /* [folderseason-20260927] 冷启动补读刮削季视图数据 */
    syncEpLabel();
  }
}).catch(err => {});
ipcRenderer.invoke("mpv-shared-state-get").then(shared => {
  if (!shared) {
    return;
  }
  /* ★★★ FIX-PRO-UI-SYNC (Anthropic, 2026-04-28) ★★★
     原代码 if (shared.videoFilter) 误把 'off' 字符串当 truthy 通过，
     会覆盖前面 mpv-get-saved-filter 已正确恢复的 'cinema' 等值，
     导致用户报告"重启后 Pro 滤镜实际生效但 UI 显示 off"现象。
     修复：明确排除 'off' 字符串。同样的修复也适用于 audioPreset。 */
  if (shared.videoFilter && shared.videoFilter !== "off") {
    S.vPreset = shared.videoFilter;
    syncPro();
  }
  if (shared.audioPreset && shared.audioPreset !== "off") {
    S.aPreset = shared.audioPreset;
    syncPro();
  }
  if (shared.danmakuEnabled !== undefined) {
    S.dmOn = shared.danmakuEnabled;
    syncDm();
  }
  if (shared.danmakuConfig) {
    if (shared.danmakuConfig.fontSize !== undefined) {
      S.dmSize = shared.danmakuConfig.fontSize;
    }
    if (shared.danmakuConfig.opacity !== undefined) {
      S.dmOpa = shared.danmakuConfig.opacity;
    }
    if (shared.danmakuConfig.displayArea !== undefined) {
      S.dmArea = shared.danmakuConfig.displayArea;
    }
    if (shared.danmakuConfig.scrollDuration !== undefined) {
      S.dmSpeed = shared.danmakuConfig.scrollDuration;
    }
    syncDm();
  }
}).catch(err => {});

// ★★★ 持久化滤镜状态恢复（仅更新 UI，真正应用到 MPV 推迟到 mpv-first-frame-rendered）★★★
// 原因：mpv-overlay 是预热的 BrowserWindow，init 执行时 MPV 进程可能还没启动，
//      此时 invoke('mpv-apply-visual-preset') 等会因 IPC 不通而失败。
//      把"应用到 MPV"放到 mpv-first-frame-rendered（每次新 MPV 进程必定触发一次）才可靠。
ipcRenderer.invoke("mpv-get-saved-filter").then(saved => {
  if (!saved) {
    return;
  }
  if (saved.videoFilter && saved.videoFilter !== "off") {
    S.vPreset = saved.videoFilter;
  }
  if (saved.audioPreset && saved.audioPreset !== "off") {
    S.aPreset = saved.audioPreset;
  }
  syncPro();
}).catch(err => {});

// ★★★ 【新增】画面比例（fit-mode）启动时恢复（仅更新 UI；应用到 MPV 同样推迟到首帧）★★★
ipcRenderer.invoke("mpv-get-saved-fit-mode").then(saved => {
  if (!saved || !saved.mode) {
    return;
  }
  if (saved.mode === "contain" || saved.mode === "stretch" || saved.mode === "cover") {
    S.fit = saved.mode;
    syncFit();
  }
}).catch(() => {});

/* ================================================================
   Topbar window controls — click handlers & state sync
   ================================================================ */
$("tbOntop").onclick = () => {
  ipcRenderer.send("topbar-toggle-ontop");
};
$("tbMin").onclick = () => {
  ipcRenderer.send("topbar-minimize");
};
$("tbMax").onclick = () => {
  /* [fsroot-20260918 用户拍板·底层根治] 全屏态下本键 = 窗口化(退出全屏)。当时 topbar-maximize-toggle 只做 IsZoomed →
     SW_MAXIMIZE/SW_RESTORE, 而 mpv 全屏时对最大化/还原一律忽略(w32_common.c update_maximized_state 在 current_fs 下直接返回)
     = 原"点窗口化没反应"的根因。改走与 bFS/双击同一属性通路(幂等 set fullscreen=false); 观察器真实翻转后自行交还前台
     并对账 PiP 跟随。_tbStFull 由下方 topbar-state 处理器按 fullscreen 属性观察维护。
     [maxroot-20261002] topbar-maximize-toggle 现为"铺满工作区 / 还原"(maximize.rs), 不再走系统最大化; 全屏态仍须先退出全屏。 */
  if (_tbStFull) {
    ipcRenderer.invoke("mpv-set-property", "fullscreen", false).catch(function () {});
    return;
  }
  /* [maxroot-20261002 用户拍板·底层根治] 小窗态下本键 = 退出小窗 —— 与全屏同一分层原则: 先退出特殊形态, 再谈最大化/还原。
     走 bPip 同一命令(mpv_toggle_pip 退出分支还原进小窗前的矩形与置顶; 进小窗前是最大化则回到最大化)。
     此前小窗态点本键会把置顶的小窗系统最大化(几何错误 + 小窗状态残留)。_tbStPip 由 toggle-pip 处理器维护。 */
  if (_tbStPip) {
    ipcRenderer.invoke("mpv-toggle-pip").catch(function () {});
    return;
  }
  ipcRenderer.send("topbar-maximize-toggle");
};
$("tbClose").onclick = () => {
  // [修复2A] 右上角 X = 彻底关闭 mpv: 改走 mpv-close(发 quit 真退出进程 + mpv_hook_stop 先解 owner 再 quit
  //   = 干净拆 owner 防连带销毁 + 隐藏 overlay/弹幕/侧栏 + 显主窗),取代原 mpv-close-soft(只 stop 回 idle 残留)。

  ipcRenderer.invoke("mpv-close").then(() => {}).catch(err => {});
};

/* [mpvfix4-AC1 20260709] topbar-state 改按字段增量合并: Rust 侧此前仅 ontop 一处发射(fullscreen/maximized
   恒 undefined → tbMax 高亮与 body.is-fullscreen 派生布局 CSS 从未生效); 本批新增 fullscreen 属性观察
   (mpv_ctrl id15, f键/双击/bFS/空白双击四路全覆盖)与 maximize 切换补发 —— 均为单字段事件, 旧处理器的
   无差别 toggle 会让局部事件清掉其它态, 故缓存三字段、只按到场字段更新。 */
let _tbStOntop = false;
let _tbStFull = false;
let _tbStMax = false;
let _tbStPip = false;
/* [ovclip-20260920 用户拍板·底层根治] 处理器体提为具名函数 _tbApplyState(逐字迁入, 唯一写入 is-fullscreen / is-maximized 的地方)。
   [maxroot-20261002] maximized 的唯一来源 = Rust plugins/mpv_window_hook/maximize.rs: 由 mpv 窗口几何派生(窗口态且恰好铺满所在屏工作区),
   窗口跟随钩子每次矩形变化按边沿下发、第 3 键切换后下发、每次起播接线与本页就绪(mpv-overlay-ready)按实际几何强制下发 —— 新会话不再需要前端复位
   (原 arm-controls 处的"复位为 false"已撤, 主窗最大化时开播的播放窗本就处于最大化态)。小窗 / 最小化期间几何不在铺满矩形上,
   maximized 为 false, 回到铺满矩形为 true; 全屏由 Rust 按 mpv 样式排除, 但从最大化进全屏而矩形不变(该屏无任务栏, 全屏矩形
   = 铺满矩形)时没有几何变化可观测, 期间保持 true —— 本函数与第 3 键一律全屏优先, 不受影响。
   fullscreen 不需要复位: mpv_ctrl fullscreen 观察首推即 emit(值 false), 新会话自然归零。
   pip 由 toggle-pip 处理器(Rust mpv_toggle_pip / 会话终点复位的权威广播)经本函数同步, 只用于第 3 键的动作与提示。 */
function _tbApplyState(st) {
  if (!st) {
    return;
  }
  if ("ontop" in st) {
    _tbStOntop = !!st.ontop;
  }
  if ("fullscreen" in st) {
    _tbStFull = !!st.fullscreen;
  }
  if ("maximized" in st) {
    _tbStMax = !!st.maximized;
  }
  if ("pip" in st) {
    _tbStPip = !!st.pip;
  }
  const ontopBtn = $("tbOntop");
  const maxBtn = $("tbMax");
  if (ontopBtn) {
    ontopBtn.classList.toggle("active", _tbStOntop);
  }
  if (maxBtn) {
    maxBtn.classList.toggle("active", _tbStFull || _tbStPip || _tbStMax);
    maxBtn.title = _tbStFull ? "退出全屏" : _tbStPip ? "退出小窗" : _tbStMax ? "还原" : "最大化"; /* [fsroot-20260918] 提示与实际动作一致 [maxroot-20261002] +小窗 */
  }
  document.body.classList.toggle("is-fullscreen", _tbStFull);
  if (typeof _fsSyncButton === "function") {
    _fsSyncButton(_tbStFull);
  } /* [fsback-20260905] 底栏全屏键图标随全屏态 */
  /* [dvroot-D2 20260814] 最大化态同样落一个 body 类: 缩放热区据此整体隐藏。
     _tbStMax 早已在本处理器里维护(用于 tbMax 高亮), 此前只是没有对应的 CSS 钩子;
     本行纯新增, 且 .is-maximized 在本次改动前全文件零引用 → 对既有样式零影响。 */
  document.body.classList.toggle("is-maximized", _tbStMax);
}
ipcRenderer.on("topbar-state", (event, st) => {
  _tbApplyState(st);
});

/* ════════════════════════════════════════════════════════════════
   [dvroot-D2 20260814 用户拍板] 播放窗口边缘 / 四角拖拽缩放
   ----------------------------------------------------------------
   命中链(全部复用既有设施, 无新增轮询/定时器):
     Rust 探针(overlay_wiring.rs, 50ms) → elementFromPoint → _isOverlayHoverInteractive
     命中 .mpv-resize-hot → mpv-overlay-hover(hover=true) → WS_EX_TRANSPARENT=false
     → 本窗口收到 pointerdown → 交给 Rust commands/window.rs mpv_window_resize_begin。
   真正的跟踪(GetCursorPos + GetAsyncKeyState + SetWindowPos)全在 Rust 原生线程里,
   前端不参与任何几何计算, 因此不存在 DPI / CSS 像素 / 窗口自身被移动 三类坐标漂移。
   覆盖层与弹幕层由既有 mpv_window_hook 自动跟随新矩形, 无需在此同步。
   ════════════════════════════════════════════════════════════════ */
(function initMpvResizeHotspots() {
  const frame = document.getElementById("mpvResizeFrame");
  if (!frame) {
    return;
  }
  window._mpvResizeDragging = false;
  function endResizeDrag() {
    if (!window._mpvResizeDragging) {
      return;
    }
    window._mpvResizeDragging = false;
    /* 松手后立刻按当前真实命中重算一次穿透态, 避免停在"强制拦截"上挡住 mpv 的点击/双击 */
    _requestOverlayHover(false, "resize-end", true);
  }
  frame.addEventListener("pointerdown", function (e) {
    if (e.button !== 0) {
      return;
    }
    const hot = e.target && e.target.closest ? e.target.closest(".mpv-resize-hot") : null;
    if (!hot) {
      return;
    }
    const edge = hot.getAttribute("data-resize-edge");
    if (!edge) {
      return;
    }
    /* 阻断默认与冒泡: 防止这次按下被下方的"单击暂停/双击全屏"链路当成播放区点击 */
    e.preventDefault();
    e.stopPropagation();
    window._mpvResizeDragging = true;
    _requestOverlayHover(true, "resize-begin", true);
    try {
      Promise.resolve(ipcRenderer.invoke("mpv-window-resize-begin", edge)).then(function (ok) {
        /* Rust 拒绝(最大化/最小化/窗口不可得)时立即解锁, 不留悬挂的拖动锁 */
        if (ok !== true) {
          endResizeDrag();
        }
      }).catch(endResizeDrag);
    } catch (_) {
      endResizeDrag();
    }
  });

  /* 结束以左键抬起为准 —— 与 Rust 跟踪线程的退出条件(GetAsyncKeyState VK_LBUTTON)同源。
     capture 阶段监听, 保证拖动中光标滑出热区/滑到别的控件上也一定收到。 */
  window.addEventListener("pointerup", endResizeDrag, true);
  window.addEventListener("pointercancel", endResizeDrag, true);
  window.addEventListener("blur", endResizeDrag, true);
})();

/* ════════════════════════════════════════════════════════════════
   [dockscale 20260721] 固定锚点 + 唯一 --dock-scale 连续缩放引擎
   替代已删除的 960/640/480/1600/2400 五档离散断点(删除理由见 CSS 第 11+12 节档案)。
   量测只读未缩放 .dock-scale 层的 offsetWidth/offsetHeight(布局值不受 transform 影响
   → 无比例反馈回路); 读取 → 纯函数求解 → 单点写 CSS 变量 → 下一帧重锚已开浮层。
   契约测试: scripts/test-dock-scale.js(切片下方 core 块直接执行)。
   ════════════════════════════════════════════════════════════════ */
/* [dockscale-core-begin] */
function computeDockScale(input) {
  /* 纯函数, 零 DOM/全局依赖。input = { viewportW, viewportH,
     left|center|right|side: {w,h} 未缩放自然尺寸(缺省按 0 = 无此簇) }。
     锚定几何(与 CSS 契约锁死): 边缘锚 24 / 簇间最小间隔 8 / 底锚 8 / 进度条 bottom:56
     (顶缘距底 82 = 56+26) / 垂直间隔 4 / 顶栏保留 64。
     曲线: W≤1366 → 1.00; 1366→1600 线性升至 1.10; ≥1600 → 1.10
     (1.10 = 垂直硬约束 (56−8−4)/40, 播放键 40px 基准永不侵入进度条)。
     k = min(曲线, 全部碰撞约束), 夹紧 [0.10, 1.10] — 0.10 为 320×180 硬底,
     恰好同时满足侧栏-进度条约束((90−82−4)/40 = 0.10)。 */
  var EDGE = 24;
  var GAP = 8;
  var DOCK_BOTTOM = 8;
  var PROGRESS_BOTTOM = 56;
  var PROGRESS_TOP_OFFSET = 82;
  var VGAP = 4;
  var TOP_RESERVE = 64;
  var MIN_SCALE = 0.1;
  var MAX_SCALE = 1.1;
  var RAMP_START = 1366;
  var RAMP_END = 1600;
  function dim(cluster, key) {
    var v = cluster ? Number(cluster[key]) : 0;
    if (isFinite(v) && v > 0) {
      return v;
    } else {
      return 0;
    }
  }
  var W = Number(input && input.viewportW);
  var H = Number(input && input.viewportH);
  if (!isFinite(W) || W <= 0 || !isFinite(H) || H <= 0) {
    return 1;
  }
  var L = dim(input.left, "w");
  var C = dim(input.center, "w");
  var R = dim(input.right, "w");
  var tallest = Math.max(dim(input.left, "h"), dim(input.center, "h"), dim(input.right, "h"));
  var SH = dim(input.side, "h");
  var k = W <= RAMP_START ? 1 : W >= RAMP_END ? MAX_SCALE : 1 + (MAX_SCALE - 1) * (W - RAMP_START) / (RAMP_END - RAMP_START);
  function cap(num, den) {
    if (den > 0) {
      var v = num / den;
      if (isFinite(v)) {
        k = Math.min(k, v);
      }
    }
  }
  var halfFree = W / 2 - EDGE - GAP;
  cap(halfFree, L + C / 2); /* 左簇右缘 + 间隔 ≤ 中簇左缘 */
  cap(halfFree, R + C / 2); /* 中簇右缘 + 间隔 ≤ 右簇左缘 */
  cap(PROGRESS_BOTTOM - DOCK_BOTTOM - VGAP, tallest); /* 底簇顶缘 + 间隔 ≤ 进度条下缘 */
  if (SH > 0) {
    cap(H / 2 - TOP_RESERVE, SH / 2); /* 侧栏顶缘让出顶栏保留区 */
    cap(H / 2 - PROGRESS_TOP_OFFSET - VGAP, SH / 2); /* 侧栏下缘 + 间隔 ≤ 进度条顶缘 */
  }
  if (!isFinite(k) || k <= 0) {
    return MIN_SCALE;
  }
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, k));
}
/* [dockscale-core-end] */

let _dockScaleCurrent = 1;
let _dockScaleRafId = 0;
function _dockScaleLayer(wrapClass) {
  var el = document.querySelector("." + wrapClass + " > .dock-scale");
  if (el) {
    return {
      w: el.offsetWidth,
      h: el.offsetHeight
    };
  } else {
    return {
      w: 0,
      h: 0
    };
  }
}
function _dockScaleRepositionPopups() {
  /* 比例落地后的下一帧: 对"已打开"的按钮锚定浮层按缩放后 getBoundingClientRect 重锚。
     实证函数清单: volPositionPill(音量药丸)/positionSeekPopup/positionSpeedPopup/positionVerPopup/positionChapPopup/positionSetPopup([ovlref-20260902] positionDecodePopup 随解码弹窗删除)。 */
  try {
    if (_volPillOpen && typeof volPositionPill === "function") {
      volPositionPill();
    }
  } catch (e) {}
  var fns = {
    pSeek: positionSeekPopup,
    pSpeed: positionSpeedPopup,
    pVer: positionVerPopup,
    pChap: positionChapPopup,
    pSet: positionSetPopup
  }; /* [dockswap/ovlset-20260902] [ovlref-20260902] -pDecode */
  for (var pid in fns) {
    try {
      var p = $(pid);
      if (p && p.classList.contains("open") && typeof fns[pid] === "function") {
        fns[pid]();
      }
    } catch (e) {}
  }
}
/* [pipkit 20260723] PiP 中央簇放大系数: 与 CSS --pip-center-boost 同源单值(启动读一次缓存;
   CSS 渲染 scale(k×boost) 与此处喂入求解器的 {w×boost,h×boost} 逐字同构 → 约束数学精确)。 */
var _pipCenterBoostCache = 0;
function _pipCenterBoostVal() {
  if (_pipCenterBoostCache > 0) {
    return _pipCenterBoostCache;
  }
  var v = NaN;
  try {
    v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--pip-center-boost"));
  } catch (e) {}
  _pipCenterBoostCache = isFinite(v) && v > 0 ? v : 1.25;
  return _pipCenterBoostCache;
}
function _dockScaleApply() {
  _dockScaleRafId = 0;
  var doc = document.documentElement;
  if (!doc) {
    return;
  }
  /* [pipkit 20260723] ① 小窗下中簇按 boost 放大后的自然尺寸参与求解(渲染侧同倍率 → 契约精确);
     ② side 约束取左右两侧栏(截图/小窗 vs 锁/精简)的高者 —— 二者同为"垂直居中"锚, 约束形式
     完全同构(H/2±k·SH/2 对 进度条顶缘/顶栏保留区), 取 max 即同时覆盖, 核心纯函数零改动;
     精简模式下被 display:none 的簇 offsetWidth/Height=0 → 对应约束自动消失。 */
  var _center = _dockScaleLayer("dock-center-wrap");
  if (document.body && document.body.classList.contains("is-pip")) {
    var _b = _pipCenterBoostVal();
    _center = {
      w: _center.w * _b,
      h: _center.h * _b
    };
  }
  var _sideR = _dockScaleLayer("dock-side-wrap");
  var _sideL = _dockScaleLayer("dock-sideleft-wrap");
  var k = computeDockScale({
    viewportW: doc.clientWidth || window.innerWidth,
    viewportH: doc.clientHeight || window.innerHeight,
    left: _dockScaleLayer("dock-ep-wrap"),
    center: _center,
    right: _dockScaleLayer("dock-wrap"),
    side: {
      w: Math.max(_sideR.w, _sideL.w),
      h: Math.max(_sideR.h, _sideL.h)
    }
  });
  k = Math.round(k * 1000) / 1000;
  if (k === _dockScaleCurrent) {
    return;
  }
  _dockScaleCurrent = k;
  doc.style.setProperty("--dock-scale", String(k));
  try {
    requestAnimationFrame(_dockScaleRepositionPopups);
  } catch (e) {
    _dockScaleRepositionPopups();
  }
}
function _dockScaleSchedule() {
  if (_dockScaleRafId) {
    return;
  }
  try {
    _dockScaleRafId = requestAnimationFrame(_dockScaleApply);
  } catch (e) {
    _dockScaleRafId = 0;
    _dockScaleApply();
  }
}
window.addEventListener("resize", _dockScaleSchedule);
try {
  if (typeof ResizeObserver === "function") {
    /* 内容变宽的统一捕网: 选集标号/下一集文案/DV·章节按钮显隐/剧情文本/字体替换 全部反映为
       未缩放层 content-box 变化(transform 不触发 RO → 无反馈回路) */
    const _dockScaleRO = new ResizeObserver(_dockScaleSchedule);
    ["dock-ep-wrap", "dock-center-wrap", "dock-wrap", "dock-side-wrap", "dock-sideleft-wrap"].forEach(function (wrapClass) {
      /* [pipkit 20260723] +左侧簇(bSimple 显隐/锁态变高) */
      var el = document.querySelector("." + wrapClass + " > .dock-scale");
      if (el) {
        _dockScaleRO.observe(el);
      }
    });
  }
} catch (e) {}
/* PolarisNavFZ/PolarisCWSC 懒加载到达会改写选集标号/剧情药丸文本宽度 */
try {
  if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === "function") {
    document.fonts.ready.then(function () {
      _dockScaleSchedule();
    });
  }
} catch (e) {}
/* ipc-shim 的 on() 每次注册独立监听(listenerUnsubMap 数组), 同频道多监听安全; Electron ipcRenderer 同 */
ipcRenderer.on("topbar-state", _dockScaleSchedule); /* 全屏/最大化边沿(is-fullscreen 类切换剧情钳制) */
ipcRenderer.on("mpv-overlay-arm-controls", _dockScaleSchedule); /* 每次起播接线兜底重算 */
_dockScaleSchedule();
console.log("[MpvOverlay] Electron production version loaded");

/* ================================================================
   Overlay-captured blank-area click arbiter

   A physical click has exactly one owner:
   - when native hit testing reaches mpv, osc-cinema.lua owns it;
   - when a transient non-passthrough overlay frame captures blank video,
     this block owns it and sends only the final semantic action.

   Never synthesize mbtn_left down/up to mpv from this path: doing so starts
   Lua's delayed single-click timer while this block starts another one. The
   second mousedown (MouseEvent.detail === 2) synchronously cancels the sole
   pending single action before fullscreen is sent. Its confirmation window is
   the Windows system double-click interval, not a hard-coded approximation.
   ================================================================ */
let _ptClickTimer = null;
let _ptPointerTrack = null;
let _ptSuppressUntil = 0;
let _ptClickGeneration = 0;
let _ptDoubleClickIntervalMs = 500;
let _ptDoubleClickIntervalReady = false;
const PT_DRAG_THRESHOLD = 6;
const PT_DRAG_SUPPRESS_MS = 900;
const _ptDoubleClickIntervalReadyPromise = ipcRenderer.invoke("overlay-double-click-interval-ms").then(function (value) {
  const ms = Number(value);
  if (Number.isFinite(ms) && ms > 0 && ms <= 5000) {
    _ptDoubleClickIntervalMs = Math.max(1, Math.round(ms));
  }
}).catch(function () {}).then(function () {
  _ptDoubleClickIntervalReady = true;
});

// If the second click crossed the native hit-test boundary, Lua/mpv owns the
// double-click and fullscreen is the authoritative completion signal. It must
// invalidate a first click that this overlay happened to capture.
let _ptLastFullscreenState = !!document.body && !!document.body.classList.contains("is-fullscreen");
ipcRenderer.on("topbar-state", function (event, state) {
  if (state && Object.prototype.hasOwnProperty.call(state, "fullscreen")) {
    const nextFullscreen = !!state.fullscreen;
    if (nextFullscreen !== _ptLastFullscreenState) {
      _ptCancelPendingSingle();
    }
    _ptLastFullscreenState = nextFullscreen;
  }
});
function _ptCancelPendingSingle() {
  ++_ptClickGeneration;
  if (_ptClickTimer) {
    clearTimeout(_ptClickTimer);
    _ptClickTimer = null;
  }
}
function _suppressPassthroughClick(ms, reason) {
  _ptSuppressUntil = Math.max(_ptSuppressUntil || 0, Date.now() + (ms || 900));
  _ptCancelPendingSingle();
}
function isOverlayInteractive(target) {
  /* [幽灵暂停根治P1 20260701] 点击瞬间已被同步重建摘下的节点(detached)一律视为交互态:
     此类点击必然来自某个真实控件(空白视频区节点不会被摘), closest 沿断链误判是本 BUG 家族共同根源, 在源头封死。 */
  if (target && target.isConnected === false) {
    return true;
  }
  return _isOverlayHoverInteractive(target); /* hover 解穿透与点击转发共用同一白名单，防动态控件漂移 */
}
ipcRenderer.on("mpv-controller-drag-start", function () {
  _suppressPassthroughClick(1200, "mpv-controller-drag-start");
});
ipcRenderer.on("mpv-controller-drag-end", function () {
  _suppressPassthroughClick(1200, "mpv-controller-drag-end");
});
document.addEventListener("mousedown", function (e) {
  if (e.button !== 0) {
    return;
  }
  if (isOverlayInteractive(e.target)) {
    _ptCancelPendingSingle();
    return;
  }
  if (currentPopup || $("pInfo") && $("pInfo").classList.contains("open")) {
    /* [searchfix2-20260620] R9: 搜索面板只由 X 关闭 —— 外部点击不关闭, 但吞掉该点击防穿透到 mpv 触发暂停(R10) */
    if (currentPopup === "pSearch") {
      _ptCancelPendingSingle();
      _ptSuppressUntil = Date.now() + 500;
      e.stopPropagation();
      e.preventDefault();
      return;
    }
    _ptCancelPendingSingle();
    closeAll();
    var _pInfo = $("pInfo");
    if (_pInfo && _pInfo.classList.contains("open")) {
      _pInfo.classList.remove("open");
      if (typeof _videoInfoTimer !== "undefined" && _videoInfoTimer) {
        clearInterval(_videoInfoTimer);
        _videoInfoTimer = null;
      }
      if (typeof _syncInfoRow === "function") {
        _syncInfoRow();
      } /* [fsback-20260905] */
    }
    _ptPointerTrack = null;
    _ptSuppressUntil = Date.now() + 500;
    e.stopPropagation();
    e.preventDefault();
    return;
  }
  const clickCount = Math.max(1, Number(e.detail) || 1);
  _ptPointerTrack = {
    x: e.clientX,
    y: e.clientY,
    moved: false,
    clickCount: clickCount,
    suppressed: Date.now() < _ptSuppressUntil
  };
  if (_ptPointerTrack.suppressed) {
    _ptCancelPendingSingle();
    return;
  }
  if (clickCount === 2) {
    // Native dblclick semantics occur on the second button-down. Cancel first,
    // then fullscreen; no single-click timer survives this statement.
    _ptCancelPendingSingle();
    _ptPointerTrack.doubleDispatched = true;
    try {
      ipcRenderer.send("overlay-passthrough-dblclick");
    } catch (ex) {}
  } else if (clickCount > 2) {
    // A third click belongs to the already-resolved multi-click sequence.
    _ptCancelPendingSingle();
    _ptPointerTrack.suppressed = true;
  }
});
document.addEventListener("mousemove", function (e) {
  if (!_ptPointerTrack || _ptPointerTrack.moved) {
    return;
  }
  if (Math.abs(e.clientX - _ptPointerTrack.x) >= PT_DRAG_THRESHOLD || Math.abs(e.clientY - _ptPointerTrack.y) >= PT_DRAG_THRESHOLD) {
    _ptPointerTrack.moved = true;
  }
});
document.addEventListener("mouseup", function (e) {
  if (e.button !== 0) {
    return;
  }
  const track = _ptPointerTrack;
  _ptPointerTrack = null;
  if (!track) {
    return;
  }
  if (isOverlayInteractive(e.target)) {
    _ptCancelPendingSingle();
    return;
  }
  if (track.moved) {
    _suppressPassthroughClick(PT_DRAG_SUPPRESS_MS, "passthrough-drag");
    return;
  }
  if (track.suppressed || track.doubleDispatched || track.clickCount !== 1 || Date.now() < _ptSuppressUntil) {
    return;
  }
  _ptCancelPendingSingle();
  const generation = _ptClickGeneration;
  const armedAt = Date.now();
  const scheduleSingleCommit = function () {
    if (generation !== _ptClickGeneration) {
      return;
    }
    const remaining = Math.max(0, _ptDoubleClickIntervalMs - (Date.now() - armedAt));
    _ptClickTimer = setTimeout(function () {
      _ptClickTimer = null;
      if (generation !== _ptClickGeneration || Date.now() < _ptSuppressUntil) {
        return;
      }
      try {
        ipcRenderer.send("overlay-passthrough-click");
      } catch (ex) {}
    }, remaining);
  };
  if (_ptDoubleClickIntervalReady) {
    scheduleSingleCommit();
  } else {
    // Do not arm against the 500ms fallback while the local Win32 query is in
    // flight: a user-configured interval can be longer. Elapsed time is
    // subtracted once the authoritative value arrives.
    _ptDoubleClickIntervalReadyPromise.then(scheduleSingleCommit);
  }
});
document.addEventListener("mouseleave", function () {
  if (_ptPointerTrack && _ptPointerTrack.moved) {
    _suppressPassthroughClick(PT_DRAG_SUPPRESS_MS, "document-mouseleave-after-drag");
  }
  _ptPointerTrack = null;
});

/* [cursorroot-20260918 用户拍板·底层根治] 原"鼠标坐标转发"(mousemove → overlay-force-mpv-mouse-update → PostMessageW(WM_MOUSEMOVE))
   已整链移除: 它把 CSS 像素坐标当作 mpv 客户区物理坐标投递(缩放下错位), 且投递时真实光标在覆盖层上 → mpv 对
   TrackMouseEvent(TME_LEAVE) 立即收到 WM_MOUSELEAVE, 反而清掉 mpv 的鼠标跟踪, 光标自动隐藏随之失效。osc-cinema.lua 的
   mouse-pos 悬停命中区已全部封门([mpvfix4-AB1] kopBottomBarHit=false), 转发无任何存活消费者。覆盖层切回穿透时由 Rust
   overlay_wiring::handoff_cursor_to_mpv 以真实鼠标移动把光标交还 mpv。 */

/* ================================================================
   Skip prompt floating button (iOS-style, bottom-right above progress bar)
   ================================================================ */
let _skipPromptTimer = null;
let _skipPromptType = null;
function showSkipPrompt(type, seekTarget) {
  const btn = $("skipPromptBtn");
  if (!btn) {
    return;
  }
  _skipPromptType = type;
  btn.textContent = type === "intro" ? "跳过片头 ›" : "跳过片尾 ›";
  btn.onclick = function () {
    hideSkipPrompt();
    _kopCoalescedSeek(seekTarget); /* [批次5-A] 统一经合并窗收口 */
    showOverlayToast(type === "intro" ? "已跳过片头" : "已跳过片尾");
  };
  btn.classList.add("show");
  if (_skipPromptTimer) {
    clearTimeout(_skipPromptTimer);
  }
  _skipPromptTimer = setTimeout(hideSkipPrompt, 6000);
}
function hideSkipPrompt() {
  const btn = $("skipPromptBtn");
  if (btn) {
    btn.classList.remove("show");
  }
  if (_skipPromptTimer) {
    clearTimeout(_skipPromptTimer);
    _skipPromptTimer = null;
  }
  _skipPromptType = null;
}

/* ════════════════════════════════════════════════════════════════
   [cinehero-single 20260729] 剧情简介唯一 Hero 视图 — 逻辑模块
   数据只读复用 S.playlist / plotCurrentIndex / plotTextOf / _epLogoUrl / _epMediaTitle
   及真实 MPV 规格；收藏继续由主窗口作为单一写者。旧紧凑卡、隐藏旧弹窗、FLIP 进度、
   面板音量/点赞/画中画及二级 Hero 状态均已退役，不保留不可达分支。
   ════════════════════════════════════════════════════════════════ */
var _cineOpening = false;
var _cineMediaKey = "";
var _overlayMuted = false;

/* 收藏：覆盖层只持只读 ID 镜像；真实增删仍交由主窗口，事件回包收敛最终状态。 */
var _kopFavIds = null;
function _kopEmitEvent(name, payload) {
  try {
    if (window.__TAURI__ && window.__TAURI__.event && typeof window.__TAURI__.event.emit === "function") {
      window.__TAURI__.event.emit(name, payload || {});
    }
  } catch (e) {}
}
function _kopFavReadLocal() {
  try {
    var raw = localStorage.getItem("cinema_favorites");
    if (raw === null) {
      return null;
    }
    var arr = JSON.parse(raw);
    if (Array.isArray(arr)) {
      return new Set(arr.map(function (f) {
        return String(f && f.tmdbId);
      }));
    }
  } catch (e) {}
  return null;
}
function _kopFavRequestSync() {
  _kopEmitEvent("kop-favorites-request", {});
  var s = _kopFavReadLocal();
  if (s) {
    _kopFavIds = s;
    _cineApplyFavIcon();
  }
}
function _kopFavIsFav() {
  return !!S.tmdbId && !!_kopFavIds && !!_kopFavIds.has(String(S.tmdbId));
}
function _cineApplyFavIcon() {
  var fav = _kopFavIsFav();
  var button = $("cineHeroAdd");
  if (!button) {
    return;
  }
  button.dataset.fav = fav ? "1" : "0";
  button.title = fav ? "取消收藏" : "加入收藏";
  button.setAttribute("aria-label", button.title);
}
function _cineToggleFav() {
  if (!S.tmdbId) {
    try {
      showOverlayToast("当前媒体暂不支持收藏");
    } catch (e) {}
    return;
  }
  var next = !_kopFavIsFav();
  if (!_kopFavIds) {
    _kopFavIds = new Set();
  }
  if (next) {
    _kopFavIds.add(String(S.tmdbId));
  } else {
    _kopFavIds.delete(String(S.tmdbId));
  }
  _cineApplyFavIcon();
  try {
    showOverlayToast(next ? "已加入我的收藏" : "已取消收藏");
  } catch (e) {}
  var item = _cineItem() || {};
  var bg = "";
  try {
    bg = plotLandscapeImageOf(item, "w780") || "";
  } catch (e) {
    bg = "";
  }
  _kopEmitEvent("kop-mpv-fav-toggle", {
    tmdbId: S.tmdbId,
    mediaType: S.mediaType || (S.epMode ? "tv" : "movie"),
    title: _epMediaTitle || item.title || item.name || "",
    logoUrl: _epLogoUrl || "",
    rating: S.rating || "",
    backdrop: bg
  });
}
ipcRenderer.on("kop-favorites-changed", function (event, data) {
  if (data && Array.isArray(data.favIds)) {
    _kopFavIds = new Set(data.favIds.map(String));
    try {
      _cineApplyFavIcon();
    } catch (e) {}
  }
});

/* 真实播放规格：分辨率、DV/HDR 与声道全部取 MPV；序号丢弃过期响应，按媒体缓存防闪。 */
var _cineSpecSeq = 0;
var _cineSpecCache = {
  key: "",
  list: null
};
function _cineSpecKey() {
  return String(S.tmdbId || _epMediaTitle || "") + "|" + (S.epIdx || 0);
}
var _CINE_DV_SVG = "<svg viewBox=\"5 .8 1046.2 391.7\" fill=\"currentColor\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"m5 102.5v101.7l22.3-.5c14.6-.4 24.4-1.1 28.7-2.1 36.1-8.5 63.8-33.4 75.3-67.7 3.9-11.6 5-21.1 4.4-36.6-.7-20-5.2-34-16.3-51.1-13-19.9-32.9-34.4-57.4-41.9-7.9-2.4-10.2-2.6-32.7-3.1l-24.3-.4zm238.6-99.9c-44.3 9.5-76.2 45.3-80.6 90.5-3 30.8 8.6 61.1 32 83.2 10.4 9.9 21.2 16.5 34.5 21.3 13.3 4.7 25.3 6.4 46.8 6.4h17.7v-203l-21.7.1c-15.2 0-23.9.5-28.7 1.5zm111.6 99.6.3 101.3h42.5c30.9 0 44.3-.4 49-1.3 21.3-4.3 40.7-14.8 55-29.9 11.9-12.4 19.4-25.5 24.7-42.8 2.5-8.4 2.7-10.3 2.7-27 .1-15.8-.2-18.9-2.2-25.9-7.2-25.1-22.1-45.8-42.4-59-9.7-6.3-17-9.7-28.8-13.4l-8.5-2.6-46.3-.4-46.2-.3zm82.5-70.1c16.5 2.2 28.3 8.1 40.4 19.9 22.7 22.3 27.9 55 13.3 83.1-7 13.3-17.6 23.4-31.9 30.4-13.2 6.5-19.7 7.5-49 7.5h-24.5v-70.3c0-38.7.3-70.7.7-71 1.1-1.1 42.5-.8 51 .4zm269.3 70.4v101.5h31v-203h-31zm57 0v101.5h30v-6c0-3.3.2-6 .5-6 .2 0 3.3 1.5 6.7 3.4 20.2 11 43.3 11.3 64.8.9 7.9-3.8 10.8-5.9 18-13.2 7.2-7.1 9.5-10.2 13.4-18.1 10.2-20.7 10.2-41.4.1-62.5-12-25.1-39.4-41.1-67-39.1-11.5.8-22.5 4.2-30.7 9.3-2.1 1.3-4.2 2.3-4.8 2.3-.7 0-1-12.5-1-37v-37h-30zm83.2-9.5c21.9 6.7 34.8 31 28 52.7-6.2 19.8-26.8 32.8-46.6 29.5-9.6-1.5-16.8-5.2-23.5-11.9-13.1-13.2-16.4-31.1-8.7-47.8 2.7-6 10.1-14.5 15.8-18.1 10-6.3 23.4-8 35-4.4zm-243.7-28.6c-25.3 4.9-46 23.2-54.2 48.1-2.3 7-2.6 9.6-2.6 21s.3 14 2.6 21c3.7 11.3 9 19.8 17.7 28.6 8.4 8.5 17 13.8 28.8 17.7 6.7 2.2 9.4 2.6 20.7 2.6s14-.4 20.7-2.6c11.9-3.9 20.4-9.2 28.8-17.7 8.7-8.9 14-17.4 17.7-28.6 2.2-6.7 2.6-9.9 2.7-20 .1-13.7-1.4-20.7-6.9-32-13.4-27.7-45.7-44-76-38.1zm25.2 28.4c11.7 3.7 20.6 11.4 26 22.9 12.1 25.3-3.8 54.8-32.1 59.5-25.8 4.3-50.3-18.3-48.3-44.7 2-27.1 28.7-45.7 54.4-37.7z\"/><path d=\"m905.9 67.2c1 2.4 13.8 31.2 28.5 64.2l26.6 59.8-7.2 16.2c-3.9 8.8-7.8 17.1-8.6 18.3-3.7 5.8-13.2 8-20.8 4.8l-3.5-1.4-1.8 4.2c-1 2.3-3.7 8.4-6 13.5-2.3 5.2-3.9 9.7-3.6 10.2.3.4 4 2.3 8.3 4.1 7 3.1 8.6 3.4 17.7 3.4 9.3 0 10.5-.2 16.7-3.3 7.6-3.7 14.9-10.4 18-16.6 2.9-5.7 79.9-177.7 80.5-179.9.5-1.6-.6-1.7-16.1-1.5l-16.7.3-18.5 41.5c-10.2 22.8-19.2 43.1-20 45l-1.5 3.5-20.1-45.3-20.1-45.2h-33.6zm-640.9 229c0 .2 8.1 21.1 17.9 46.3l17.9 46 5.9.3 5.9.3 17.8-45.3c9.8-24.9 18-45.9 18.3-46.6.4-.9-1.3-1.2-6.5-1.2-4.7 0-7.1.4-7.4 1.2-.3.7-6.5 17.6-13.8 37.5-7.3 20-13.6 36.3-13.9 36.3s-6.7-16.8-14.2-37.3l-13.6-37.2-7.2-.3c-3.9-.2-7.1-.1-7.1 0zm115.5 1c-.3.7-.4 21.5-.3 46.3l.3 45 6.3.3 6.2.3v-93.1h-6c-3.9 0-6.2.4-6.5 1.2zm77.5-.2c-9.7 1.6-17.8 7.2-21.1 14.5-2.3 5-2.4 14.3-.3 19.3 3.2 7.7 9.1 11.7 24.4 16.7 9.9 3.2 14.6 6.4 16.6 11.2 2.8 6.5-1.1 14.9-8.3 17.9-7.8 3.3-21.2.1-26.1-6.1l-1.9-2.4-4.8 4.3-4.8 4.2 4.3 3.7c12.1 10.3 34.7 11.2 46.2 1.7 5.4-4.4 8.8-12 8.8-19.4-.1-13-7.9-21.3-24.2-25.6-2.4-.7-7.1-2.5-10.4-4.1-4.8-2.2-6.6-3.7-7.9-6.5-3.2-6.7-.5-13.8 6.5-17.4 7.3-3.7 19.3-1.8 24.4 3.9l2 2.2 4.3-4.3c4.1-4 4.2-4.3 2.5-6.1-2.7-3-10.2-6.4-16.7-7.6-6.4-1.2-7-1.2-13.5-.1zm74 45.5v46.5h13v-93h-13zm89-45.5c-14.7 2.5-26.4 11.4-32.8 24.9-3.2 6.5-3.6 8.4-4 17.5-.7 16.1 3.3 27.1 13.5 36.7 14 13.2 36 16.4 54.1 7.7 22.7-10.8 31.6-39.5 19.8-63.4-8.8-17.7-29-27.1-50.6-23.4zm23.2 13.2c10 4.6 16.5 13.6 18.8 26.1 2 10.6-1.8 23.7-8.8 31-10.1 10.5-24.5 13.2-37.7 7.3-7.4-3.3-12-7.9-15.7-15.4-3.1-6.2-3.3-7.4-3.3-16.7 0-8.7.4-10.7 2.6-15.5 6.4-13.7 17.3-20.4 32-19.6 4.3.2 8.5 1.2 12.1 2.8zm69.3-13c-.3.7-.4 21.5-.3 46.3l.3 45 6.3.3 6.2.3v-37.6c0-20.7.3-37.4.8-37.1.4.2 11.5 17.1 24.7 37.5l24 37.1h15.5v-93h-12l-.2 37.2-.3 37.2-24.1-37-24.1-36.9-8.2-.3c-5.9-.2-8.3.1-8.6 1z\"/></svg>";
var _CINE_HDR_SVG = "<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M18.75 3.50098C20.5449 3.50098 22 4.95605 22 6.75098V17.2536C22 19.0485 20.5449 20.5036 18.75 20.5036H5.25C3.45507 20.5036 2 19.0485 2 17.2536V6.75098C2 4.95605 3.45507 3.50098 5.25 3.50098H18.75ZM8.37846 8.99359C8.06466 8.99359 7.80488 9.22485 7.76024 9.52623L7.75346 9.61859L7.75285 11.3866H6.27185V9.63582L6.26508 9.54346C6.22044 9.24208 5.96065 9.01082 5.64685 9.01082C5.33306 9.01082 5.07327 9.24208 5.02863 9.54346L5.02185 9.63582V14.3877L5.02863 14.4801C5.07327 14.7814 5.33306 15.0127 5.64685 15.0127C5.96065 15.0127 6.22044 14.7814 6.26508 14.4801L6.27185 14.3877V12.6366H7.75285L7.75346 14.3705L7.76024 14.4628C7.80488 14.7642 8.06466 14.9955 8.37846 14.9955C8.69226 14.9955 8.95204 14.7642 8.99669 14.4628L9.00346 14.3705V9.61859L8.99669 9.52623C8.95204 9.22485 8.69226 8.99359 8.37846 8.99359ZM17.2012 9.01611H15.6286L15.5362 9.02289C15.2681 9.06264 15.0555 9.27262 15.0119 9.53937L15.0036 9.64184L15.0092 14.3765L15.0168 14.4849L15.0399 14.5876C15.222 15.1697 16.1534 15.1366 16.2509 14.4894L16.2592 14.3758L16.2585 12.6244L17.0006 12.6241L17.8009 14.6094L17.8463 14.7004C18.0023 14.9577 18.326 15.0716 18.6142 14.9555C18.9023 14.8394 19.0566 14.5328 18.9906 14.2393L18.9602 14.1422L18.2215 12.3089C18.695 11.9836 19.0055 11.4383 19.0055 10.8205C19.0055 9.87378 18.2765 9.09736 17.3492 9.02209L17.2012 9.01611ZM11.3754 9.00644H10.6246L10.5322 9.01322C10.2643 9.0529 10.0518 9.26257 10.0079 9.52907L9.99959 9.63144V14.3731L10.0064 14.4654C10.0461 14.7333 10.2557 14.9458 10.5222 14.9897L10.6246 14.9981H11.3754L11.5414 14.9929C12.8589 14.9107 13.913 13.8566 13.9952 12.5391L14.0004 12.3731V11.6314L13.9952 11.4654C13.913 10.1479 12.8589 9.09383 11.5414 9.01161L11.3754 9.00644ZM11.3754 10.2564C12.0901 10.2564 12.6775 10.8018 12.7441 11.499L12.7504 11.6314V12.3731L12.7441 12.5055C12.6816 13.1592 12.1615 13.6793 11.5078 13.7418L11.3754 13.7481L11.249 13.7474V10.2564H11.3754ZM16.2545 10.2654L17.2012 10.2661L17.2911 10.2734C17.5545 10.3163 17.7555 10.5449 17.7555 10.8205C17.7555 11.096 17.5545 11.3246 17.2911 11.3676L17.2012 11.3749L16.2555 11.3744L16.2545 10.2654Z\" fill=\"currentColor\"/></svg>";
function _cineMkSpecBadge(txt) {
  var badge = document.createElement("span");
  badge.dataset.spec = "1";
  if (txt === "DV") {
    badge.className = "cine-badge cine-badge-mark cine-badge-dv";
    badge.title = "杜比视界";
    badge.innerHTML = _CINE_DV_SVG;
    return badge;
  }
  if (txt === "HDR10+" || txt === "HDR10" || txt === "HLG" || txt === "HDR") {
    badge.className = "cine-badge cine-badge-mark cine-badge-hdricon";
    badge.title = txt;
    badge.innerHTML = _CINE_HDR_SVG;
    return badge;
  }
  badge.className = "cine-badge";
  badge.textContent = txt;
  return badge;
}
function _cineRenderSpecBadges(metaEl, list) {
  if (!metaEl) {
    return;
  }
  try {
    metaEl.querySelectorAll(".cine-badge[data-spec=\"1\"]").forEach(function (node) {
      node.remove();
    });
  } catch (e) {}
  for (var i = 0; i < list.length; i++) {
    metaEl.appendChild(_cineMkSpecBadge(list[i]));
  }
}
function _cineApplySpecBadges(metaEl) {
  if (!metaEl) {
    return;
  }
  var key = _cineSpecKey();
  if (_cineSpecCache.key === key && Array.isArray(_cineSpecCache.list)) {
    _cineRenderSpecBadges(metaEl, _cineSpecCache.list);
  }
  var seq = ++_cineSpecSeq;
  Promise.all([ipcRenderer.invoke("mpv-overlay-request-video-info").catch(function () {
    return null;
  }), ipcRenderer.invoke("mpv-get-property", "audio-params/channel-count").catch(function () {
    return null;
  })]).then(function (values) {
    if (seq !== _cineSpecSeq || !_cineIsOpen() && !_cineOpening) {
      return;
    }
    var info = values[0] || {};
    var channels = Number(values[1]) || 0;
    var list = [];
    var width = 0;
    var height = 0;
    if (typeof info.resolution === "string") {
      var match = info.resolution.match(/(\d+)\s*[×xX]\s*(\d+)/);
      if (match) {
        width = parseInt(match[1], 10) || 0;
        height = parseInt(match[2], 10) || 0;
      }
    }
    if (width >= 7000 || height >= 4000) {
      list.push("8K");
    } else if (width >= 3300 || height >= 1800) {
      list.push("4K");
    } else if (width >= 1200 || height >= 700) {
      list.push("HD");
    }
    var dv = String(typeof _overlayCurrentDvType !== "undefined" && _overlayCurrentDvType || "sdr").toLowerCase();
    if (/^dv/.test(dv) || dv.indexOf("dolby") >= 0) {
      list.push("DV");
    } else if (dv === "hdr10plus") {
      list.push("HDR10+");
    } else if (info.hdr) {
      list.push(String(info.hdr));
    } else if (dv === "hdr10") {
      list.push("HDR10");
    } else if (dv === "hlg") {
      list.push("HLG");
    }
    if (channels >= 8) {
      list.push("7.1");
    } else if (channels === 7) {
      list.push("6.1");
    } else if (channels === 6) {
      list.push("5.1");
    }
    _cineSpecCache = {
      key: key,
      list: list
    };
    _cineRenderSpecBadges(metaEl, list);
  }).catch(function () {});
}
function _cineRefreshSpecBadges() {
  if (_cineIsOpen()) {
    try {
      _cineApplySpecBadges($("cineHeroMeta"));
    } catch (e) {}
  }
}

/* 简介默认两行；仅真实溢出时显示右下按钮，展开态保留内部滚动并可再次收起。 */
function _cineSetOvExpanded(on) {
  var overview = $("cineHeroOverview");
  var button = $("cineHeroOverviewExpand");
  if (!overview) {
    return;
  }
  on = !!on;
  overview.classList.toggle("cine-ov-expanded", on);
  if (!on) {
    try {
      overview.scrollTop = 0;
    } catch (e) {}
  }
  if (button) {
    button.classList.toggle("cine-ov-open", on);
    button.title = on ? "收起简介" : "展开简介";
    button.setAttribute("aria-label", button.title);
    button.setAttribute("aria-expanded", on ? "true" : "false");
  }
  _cineUpdateOvExpandBtn();
}
function _cineUpdateOvExpandBtn() {
  var overview = $("cineHeroOverview");
  var button = $("cineHeroOverviewExpand");
  var wrap = $("cineHeroOverviewWrap");
  if (!overview || !button || !wrap) {
    return;
  }
  var expanded = overview.classList.contains("cine-ov-expanded");
  if (!expanded) {
    wrap.classList.remove("has-expand");
    button.style.display = "none";
  }
  var overflowing = overview.scrollHeight - overview.clientHeight > 2;
  var show = expanded || overflowing;
  wrap.classList.toggle("has-expand", show);
  button.style.display = show ? "inline-flex" : "none";
}
function _cineIsOpen() {
  return currentPopup === "pCine";
}
function _cineItem() {
  var index = typeof plotCurrentIndex === "function" ? plotCurrentIndex() : S.epIdx || 0;
  return Array.isArray(S.playlist) && S.playlist[index] || null;
}
function _cineRuntimeZh(value) {
  if (value == null || value === "") {
    return "--";
  }
  var minutes = Number(value);
  if (!isFinite(minutes) || minutes <= 0) {
    if (typeof value !== "string") {
      return "--";
    }
    var match = value.match(/^\s*(?:(\d+)\s*h)?\s*(?:(\d+(?:\.\d+)?)\s*m(?:in)?)?\s*$/i);
    if (!match || !match[1] && !match[2]) {
      return value;
    }
    minutes = parseInt(match[1] || "0", 10) * 60 + Math.round(parseFloat(match[2] || "0"));
  }
  minutes = Math.round(minutes);
  if (!minutes) {
    return "--";
  }
  if (minutes >= 60) {
    var remainder = minutes % 60;
    if (remainder) {
      return Math.floor(minutes / 60) + "小时" + remainder + "分钟";
    } else {
      return Math.floor(minutes / 60) + "小时";
    }
  }
  return minutes + "分钟";
}

/* LOGO 只有在当前期望 URL 真正加载成功后才替换文字标题，杜绝旧图和破图闪现。 */
function _cineSetHeroLogo(url, title) {
  var wrap = $("cineHeroTitleWrap");
  var logo = $("cineHeroLogo");
  var titleEl = $("cineHeroTitle");
  if (titleEl) {
    titleEl.textContent = title || "--";
  }
  if (!wrap || !logo) {
    return;
  }
  var expected = String(url || "");
  wrap.classList.remove("has-logo");
  if (!expected) {
    logo.dataset.expectSrc = "";
    logo.removeAttribute("src");
    return;
  }
  logo.dataset.expectSrc = expected;
  if (logo.getAttribute("src") !== expected) {
    logo.setAttribute("src", expected);
  }
  if (logo.complete && logo.naturalWidth > 0 && logo.getAttribute("src") === expected) {
    wrap.classList.add("has-logo");
  }
}
(function _cineHeroLogoWire() {
  var logo = $("cineHeroLogo");
  var wrap = $("cineHeroTitleWrap");
  if (!logo || !wrap) {
    return;
  }
  logo.addEventListener("load", function () {
    if (logo.dataset.expectSrc && logo.getAttribute("src") === logo.dataset.expectSrc && logo.naturalWidth > 0) {
      wrap.classList.add("has-logo");
    }
  });
  logo.addEventListener("error", function () {
    if (logo.getAttribute("src") === logo.dataset.expectSrc) {
      wrap.classList.remove("has-logo");
    }
  });
})();
function _cineSyncContent() {
  if (!$("pCine") || !_cineIsOpen() && !_cineOpening) {
    return;
  }
  var index = typeof plotCurrentIndex === "function" ? plotCurrentIndex() : 0;
  var item = _cineItem();
  var title = item && (item.title || item.name) || "--";
  /* [folderseason-20260927 用户拍板] 刮削季视图下与选集按钮同一集号(见 _epShownNum 口径); 否则原取值逐字不变 */
  var _cineSv = _epSeasonView();
  var episode = _cineSv && _cineSv.numOfIdx[index] || item && (item.episodeNumber || item.episode || item.index + 1) || index + 1;
  var mediaKey = String(S.tmdbId || _epMediaTitle || "") + "|" + index;
  if (mediaKey !== _cineMediaKey) {
    _cineMediaKey = mediaKey;
    _cineSetOvExpanded(false);
  }
  _cineSetHeroLogo(_epLogoUrl || "", _epMediaTitle || title || "--");
  var eyebrow = $("cineHeroEyebrow");
  if (eyebrow) {
    eyebrow.textContent = S.epMode ? "正在播放 · 剧集" : "正在播放 · 影片";
  }
  var parts = [];
  if (S.epMode && S.epCount > 0) {
    var season = typeof _epPlayingSeasonNum === "number" && _epPlayingSeasonNum > 0 ? _epPlayingSeasonNum : 0;
    parts.push(season > 0 ? "S" + season + ", E" + episode : "E" + episode);
  }
  var year = "";
  if (item) {
    year = (item.year ? String(item.year) : "") || String(item.airDate || "").slice(0, 4);
    if (!/^\d{4}$/.test(year)) {
      year = "";
    }
  }
  if (year) {
    parts.push(year);
  }
  var runtime = _cineRuntimeZh(item && item.runtime);
  if ((!runtime || runtime === "--") && typeof _progressDuration === "number" && _progressDuration > 60) {
    runtime = _cineRuntimeZh(Math.round(_progressDuration / 60));
  }
  if (runtime && runtime !== "--") {
    parts.push(runtime);
  }
  var genres = plotCleanMetaText(item && item.genres) || plotCleanMetaText(S.genres);
  if (genres) {
    parts.push(genres.split(" / ").slice(0, 2).join(" "));
  }
  var rating = plotCleanMetaText(item && item.rating) || plotCleanMetaText(S.rating);
  if (rating) {
    parts.push("TMDB " + rating);
  }
  var meta = $("cineHeroMeta");
  if (meta) {
    meta.textContent = "";
    parts.forEach(function (value, partIndex) {
      if (partIndex) {
        var separator = document.createElement("span");
        separator.className = "cine-hero-meta-sep";
        separator.textContent = "·";
        meta.appendChild(separator);
      }
      var part = document.createElement("span");
      part.textContent = value;
      meta.appendChild(part);
    });
    try {
      _cineApplySpecBadges(meta);
    } catch (e) {}
  }
  var overview = $("cineHeroOverview");
  if (overview) {
    overview.textContent = (typeof plotTextOf === "function" ? plotTextOf(item) : "") || "暂无剧情简介";
  }
  requestAnimationFrame(function () {
    try {
      _cineUpdateOvExpandBtn();
    } catch (e) {}
  });
}
function _cineSyncPauseIcon(paused) {
  var icon = $("cineHeroPlayIcon");
  if (icon) {
    icon.innerHTML = paused ? "<path d=\"M8 5.14v13.72c0 .87.95 1.4 1.69.93l10.83-6.86c.69-.44.69-1.42 0-1.86L9.69 4.21c-.74-.47-1.69.06-1.69.93z\"></path>" : "<rect x=\"6\" y=\"4\" width=\"4.5\" height=\"16\" rx=\"1.6\"></rect><rect x=\"13.5\" y=\"4\" width=\"4.5\" height=\"16\" rx=\"1.6\"></rect>";
  }
  var text = $("cineHeroPlayText");
  if (text) {
    text.textContent = paused ? "继续播放" : "暂停";
  }
  var button = $("cineHeroPlay");
  if (button) {
    button.title = paused ? "继续播放" : "暂停";
    button.setAttribute("aria-label", button.title);
  }
}
function _cineTogglePause() {
  var icon = $("cineHeroPlayIcon");
  var wasPlaying = !!icon && !!icon.querySelector("rect");
  _cineSyncPauseIcon(wasPlaying);
  if (typeof _kopApplyPauseIcon === "function") {
    _kopApplyPauseIcon(wasPlaying);
  }
  ipcRenderer.invoke("mpv-toggle-pause").then(function () {
    if (typeof _kopReconcilePauseIcon === "function") {
      _kopReconcilePauseIcon();
    }
  }).catch(function () {});
}
function _syncOverlayMuteState() {
  try {
    ipcRenderer.invoke("mpv-get-property", "mute").then(function (muted) {
      _overlayMuted = muted === true || muted === "yes";
      if (typeof _kopApplyMuteUI === "function") {
        _kopApplyMuteUI();
      }
    }).catch(function () {});
  } catch (e) {}
}
function _cineOnCloseAll() {
  try {
    var popup = $("pCine");
    var panel = $("cineHeroPanel");
    if (popup) {
      popup.setAttribute("aria-hidden", "true");
    }
    if (panel) {
      panel.setAttribute("aria-hidden", "true");
    }
    document.body.classList.remove("cine-open");
    _cineSetOvExpanded(false);
  } catch (e) {}
}
function cineOpen() {
  if (_cineIsOpen() || !_cineItem()) {
    return;
  }
  _cineOpening = true;
  try {
    _cineSyncContent();
  } catch (e) {}
  _cineOpening = false;
  openPopup("pCine");
  if (!_cineIsOpen()) {
    return;
  }
  var popup = $("pCine");
  var panel = $("cineHeroPanel");
  if (popup) {
    popup.setAttribute("aria-hidden", "false");
  }
  if (panel) {
    panel.setAttribute("aria-hidden", "false");
  }
  document.body.classList.add("cine-open");
  try {
    var bottomPlay = $("bPlayIcon");
    _cineSyncPauseIcon(!!bottomPlay && !bottomPlay.querySelector("rect"));
    _cineApplyFavIcon();
    _kopFavRequestSync();
  } catch (e) {}
  if (typeof showControls === "function") {
    try {
      showControls();
    } catch (e) {}
  }
}
function cineClose() {
  if (!_cineIsOpen()) {
    return;
  }
  closeAll();
  if (typeof showControls === "function") {
    try {
      showControls();
    } catch (e) {}
  }
  requestAnimationFrame(function () {
    try {
      var button = $("bPlot");
      if (button) {
        button.focus();
      }
    } catch (e) {}
  });
}

/* 唯一 Hero 视图接线：播放、收藏、简介展开；面板空白点击只阻断视频区穿透。 */
(function _cineWire() {
  if (!$("pCine")) {
    return;
  }
  function stop(event, ms, tag) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
      if (typeof event.stopImmediatePropagation === "function") {
        event.stopImmediatePropagation();
      }
    }
    if (typeof _suppressPassthroughClick === "function") {
      _suppressPassthroughClick(ms || 600, tag || "cine");
    }
  }
  function on(id, handler) {
    var element = $(id);
    if (element) {
      element.addEventListener("click", function (event) {
        stop(event, 600, "cine-" + id);
        if (handler) {
          handler(event);
        }
      });
    }
  }
  on("cineHeroPlay", function () {
    _cineTogglePause();
  });
  on("cineHeroAdd", function () {
    _cineToggleFav();
  });
  on("cineHeroOverviewExpand", function () {
    var overview = $("cineHeroOverview");
    if (overview) {
      _cineSetOvExpanded(!overview.classList.contains("cine-ov-expanded"));
    }
  });
  var panel = $("cineHeroPanel");
  if (panel) {
    panel.addEventListener("click", function (event) {
      stop(event, 400, "cine-hero-panel");
    });
  }
  window.addEventListener("resize", function () {
    if (_cineIsOpen()) {
      requestAnimationFrame(function () {
        try {
          _cineUpdateOvExpandBtn();
        } catch (e) {}
      });
    }
  });
})();

/* [maxroot-20261002] 就绪握手(本内联脚本末尾 = 全部顶层监听均已注册): 本页三处 topbar-state 监听(_tbApplyState /
   _dockScaleSchedule / 全屏边沿取消待决单击)全部登记生效后才发出 mpv-overlay-ready —— Rust(commands/mpv.rs
   mpv_overlay_ready)据此按 mpv 窗口实际几何强制下发一次最大化态(覆盖层重建后的新页面晚于起播接线的下发)。Tauri 的 listen
   是异步命令、就绪命令是同步命令, 不等登记就发, 那次下发会先于监听到达而被丢弃(ipc-shim.js whenListening)。 */
ipcRenderer.whenListening("topbar-state").then(function () {
  ipcRenderer.send("mpv-overlay-ready");
});