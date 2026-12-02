/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/core/07-bootstrap-glue.js
 * 全局导出: ipcRenderer, _isMpvPlaying, applySubtitleAutoConfig, pwShow, _mpvCloseGen, _showToast, _pwBeginMpvStartTransition, _pwMpvStartTransitionTimer, _pwEndMpvStartTransition, enterMpvModeUi, _mpvPlaying, currentVideoFilename, currentVideoTitle, _kopResolveDiscTarget
 * IPC 命令: window-start-resize-dragging, license-verify, disc-probe, take-pending-final-progress
 * DOM 锚点: #min-btn, #max-btn, #close-btn, #titlebar-pro-btn, #d-sub-s, #homeScreen, #posterWallContainer, #titleMain, #titleSub, #mpvSwitchBtn, #pwCloudBrowserPage, #cbFilesGrid
 * 中文文案: [MPV] 播放器已退出, 超过大小上限, 播放组件尚未就绪，请重试, [媒体有效性] PolarisLibrary 尚未就绪，本次播放前检查保守放行, [进度诊断] _handleMpvNormalClose 入口, [MPV关闭] 已更新云盘历史，进度:, [MPV关闭] 已更新播放历史，进度:, [MPV关闭] Emby 会话已终结, 位置:, [MPV关闭] PolarisEmbySessionLifecycle 未加载，已停止本地定时器, [MPV关闭] 清理 Emby 媒体状态失败:, [MPV关闭] 更新详情页状态失败:, [MPV关闭][E2] 已恢复起播来源页:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
const electron = (() => {
  try {
    if (typeof window !== "undefined" && window.require) {
      return window.require("electron");
    }
    if (typeof require !== "undefined") {
      return require("electron");
    }
    return null;
  } catch (_0x3808d0) {
    return null;
  }
})();
const ipcRenderer = electron ? electron.ipcRenderer : null;
window.ipcRenderer = ipcRenderer;
window._isMpvPlaying = false;
const minBtn = document.getElementById("min-btn");
const maxBtn = document.getElementById("max-btn");
const closeBtn = document.getElementById("close-btn");
const titlebarProBtn = document.getElementById("titlebar-pro-btn");
function traceLog(_0x20fafb) {
  try {
    if (window.ipcRenderer && window.ipcRenderer.send) {
      window.ipcRenderer.send("trace-log", "[index] " + _0x20fafb);
    } else if (typeof ipcRenderer !== "undefined" && ipcRenderer.send) {
      ipcRenderer.send("trace-log", "[index] " + _0x20fafb);
    }
  } catch (_0x448df5) {}
}
window.applySubtitleAutoConfig = function () {
  let _0x24dc30 = document.getElementById("d-sub-s");
  if (!_0x24dc30) {
    _0x24dc30 = document.createElement("style");
    _0x24dc30.id = "d-sub-s";
    document.head.appendChild(_0x24dc30);
  }
  const _0x4df5cf = "\n        ::cue {\n            background: transparent !important;\n            color: #ffffff !important;\n            /* 更紧实、高级的阴影 */\n            text-shadow: 0 1px 3px rgba(0,0,0,0.85) !important;\n            font-family: \"SF Pro Display\", \"SF Pro Text\", -apple-system, BlinkMacSystemFont, system-ui, sans-serif !important;\n            font-weight: 750 !important;\n            letter-spacing: 0.5px !important;\n            font-size: 3.2vh !important;\n            line-height: 1.3 !important;\n            padding: 2px 8px !important;\n            pointer-events: none !important;\n        }\n        video::-webkit-media-text-track-display {\n            position: absolute !important;\n            top: auto !important;\n            bottom: 8% !important;\n            left: 0 !important;\n            right: 0 !important;\n            margin: 0 auto !important;\n            width: 100% !important;\n            text-align: center !important;\n            transform: none !important;\n        }\n    ";
  if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x24dc30, _0x4df5cf, "set", "I_BOOTSTRAP_GLUE")) {
    _0x24dc30.innerHTML = _0x4df5cf;
  }
};
const iconMax = maxBtn.querySelector(".icon-max");
const iconRestore = maxBtn.querySelector(".icon-restore");
minBtn.addEventListener("click", () => ipcRenderer.send("window-min"));
maxBtn.addEventListener("click", () => ipcRenderer.send("window-max"));
closeBtn.addEventListener("click", () => {
  traceLog("titlebar closeBtn clicked -> send window-close");
  ipcRenderer.send("window-close");
});
(function bindWindowResizeHandles() {
  const _0x3f85f3 = document.querySelectorAll(".resize-handle[data-direction]");
  if (!_0x3f85f3.length) {
    return;
  }
  _0x3f85f3.forEach(_0x1cdb9f => {
    _0x1cdb9f.addEventListener("pointerdown", _0x33f474 => {
      if (_0x33f474.button !== 0) {
        return;
      }
      const _0xe152b7 = _0x1cdb9f.getAttribute("data-direction");
      if (!_0xe152b7) {
        return;
      }
      _0x33f474.preventDefault();
      _0x33f474.stopPropagation();
      ipcRenderer.invoke("window-start-resize-dragging", _0xe152b7);
    });
  });
})();
ipcRenderer.on("window-maximized", () => {
  iconMax.style.display = "none";
  iconRestore.style.display = "block";
  try {
    document.body.classList.add("window-maximized");
    document.documentElement.classList.add("window-maximized");
  } catch (_0x58d9d7) {}
});
ipcRenderer.on("window-unmaximized", () => {
  iconMax.style.display = "block";
  iconRestore.style.display = "none";
  try {
    document.body.classList.remove("window-maximized");
    document.documentElement.classList.remove("window-maximized");
  } catch (_0x238054) {}
});
ipcRenderer.on("main-window-shown", () => {
  if (window._isMpvPlaying) {
    var _0xac18df = document.getElementById("homeScreen");
    var _0x373314 = document.getElementById("posterWallContainer");
    var _0x41c079 = _0x373314 && _0x373314.classList.contains("active") || _0xac18df && !_0xac18df.classList.contains("hidden");
    if (!_0x41c079) {
      if (typeof window.pwShow === "function") {
        window.pwShow();
      } else if (_0x373314) {
        _0x373314.classList.add("active");
        document.body.classList.add("poster-wall-active");
      }
    }
    var _0x3786f6 = removedBuiltinPlayback;
    if (_0x3786f6) {
      _0x3786f6.style.display = "none";
      if (!_0x3786f6.paused) {
        _0x3786f6.pause();
      }
    }
  }
});
ipcRenderer.on("mpv-event", (_0x2397c6, _0x29d69b) => {
  if (_0x29d69b && _0x29d69b.type === "exit") {
    traceLog("recv mpv-event exit");
    console.log("[MPV] 播放器已退出");
    window._isMpvPlaying = false;
    window._mpvCloseGen = (window._mpvCloseGen || 0) + 1;
    if (window.DynamicIsland && window.DynamicIsland.updateState) {
      window.DynamicIsland.updateState(false);
    }
  }
});
ipcRenderer.on("mpv-event", (_0x5697c7, _0x3d9f9c) => {
  if (!_0x3d9f9c || _0x3d9f9c.type !== "subtitle-skipped") {
    return;
  }
  const _0x265e01 = _0x3d9f9c.data || {};
  const _0x2cc1c9 = {
    oversize: "超过大小上限" + (_0x265e01.sizeMB ? "(" + _0x265e01.sizeMB + "MB)" : ""),
    stall: "下载停滞",
    timeout: "下载超时",
    network: "网络错误",
    "http-status": "服务器拒绝",
    "invalid-payload": "内容不是字幕",
    empty: "内容为空",
    io: "本地写入失败",
    encoding: "压缩格式不支持或解压失败"
  };
  const _0x48fc28 = _0x265e01.title || _0x265e01.language || (_0x265e01.extension ? "." + _0x265e01.extension : "外挂字幕");
  const _0x28b4da = "外挂字幕未加载: " + _0x48fc28 + "(" + (_0x2cc1c9[_0x265e01.reason] || _0x265e01.reason || "未知原因") + ")";
  console.warn("[MPV字幕]", _0x28b4da);
  try {
    if (typeof window._showToast === "function") {
      window._showToast(_0x28b4da, "⚠️");
    }
  } catch (_0x2e2420) {}
});
window._pwBeginMpvStartTransition = function () {
  try {
    if (document.body) {
      document.body.classList.add("pw-mpv-starting");
    }
  } catch (_0x7a17e3) {}
  try {
    if (window._pwMpvStartTransitionTimer) {
      clearTimeout(window._pwMpvStartTransitionTimer);
    }
    window._pwMpvStartTransitionTimer = setTimeout(function () {
      try {
        if (document.body) {
          document.body.classList.remove("pw-mpv-starting");
        }
      } catch (_0x45e461) {}
      window._pwMpvStartTransitionTimer = null;
    }, 12000);
  } catch (_0x20e580) {}
};
window._pwEndMpvStartTransition = function () {
  try {
    if (window._pwMpvStartTransitionTimer) {
      clearTimeout(window._pwMpvStartTransitionTimer);
      window._pwMpvStartTransitionTimer = null;
    }
  } catch (_0x20b68e) {}
  try {
    if (document.body) {
      document.body.classList.remove("pw-mpv-starting");
    }
  } catch (_0x184562) {}
};
window.enterMpvModeUi = function (_0x7150f5) {
  try {
    window._pwEndMpvStartTransition();
  } catch (_0x3ab8b8) {}
  var _0x17faf2 = document.getElementById("homeScreen");
  if (_0x17faf2) {
    _0x17faf2.classList.add("hidden");
  }
  var _0x49b35b = document.getElementById("posterWallContainer");
  if (_0x49b35b) {
    _0x49b35b.classList.remove("active");
  }
  if (window._trailerPause) {
    window._trailerPause();
  }
  var _0x3237e6 = removedBuiltinPlayback;
  if (_0x3237e6) {
    if (!_0x3237e6.paused) {
      _0x3237e6.pause();
    }
    _0x3237e6.removeAttribute("src");
    _0x3237e6.load();
    _0x3237e6.style.display = "none";
  }
  window._isMpvPlaying = true;
  window._mpvPlaying = true;
  if (_0x7150f5) {
    var _0x169a45 = document.getElementById("titleMain");
    var _0x1495e4 = document.getElementById("titleSub");
    if (_0x169a45) {
      _0x169a45.textContent = _0x7150f5;
    }
    if (_0x1495e4) {
      _0x1495e4.textContent = "MPV Player";
    }
    window.currentVideoFilename = _0x7150f5;
    window.currentVideoTitle = _0x7150f5;
  }
  var _0x4d7d83 = document.getElementById("mpvSwitchBtn");
  if (_0x4d7d83) {
    _0x4d7d83.classList.add("active");
  }
};
window._kopResolveDiscTarget = async function (_0x239aa5) {
  var _0x467c22 = {
    url: _0x239aa5,
    discOpts: null
  };
  try {
    if (!_0x239aa5 || typeof _0x239aa5 !== "string") {
      return _0x467c22;
    }
    if (!/\.iso$/i.test(_0x239aa5) || /^https?:/i.test(_0x239aa5)) {
      return _0x467c22;
    }
    var _0x364bb4 = window.PolarisMountBinding;
    var _0x35499b = null;
    try {
      _0x35499b = _0x364bb4 && typeof _0x364bb4.resolveLocalPath === "function" ? _0x364bb4.resolveLocalPath(_0x239aa5) : null;
    } catch (_0x1f63d2) {
      _0x35499b = null;
    }
    if (_0x35499b) {
      var _0x59da69 = false;
      try {
        if (typeof window.polarisSyncMpvProStatus === "function") {
          await window.polarisSyncMpvProStatus("mpv_pro_effects");
        }
        _0x59da69 = (await window.ipcRenderer.invoke("license-verify")) === true;
      } catch (_0x28e4bb) {
        _0x59da69 = false;
      }
      if (_0x59da69) {
        _0x467c22.discOpts = {
          discImage: "iso"
        };
        return _0x467c22;
      }
    }
    var _0xd63230 = "unknown";
    try {
      var _0x48f744 = await window.ipcRenderer.invoke("disc-probe", _0x239aa5);
      _0xd63230 = _0x48f744 && _0x48f744.kind || "unknown";
    } catch (_0x3d7f19) {}
    if (_0xd63230 === "dvd") {
      _0x467c22.url = "dvd://";
      _0x467c22.discOpts = {
        dvdIso: _0x239aa5
      };
    } else {
      _0x467c22.url = "bd://longest";
      _0x467c22.discOpts = {
        blurayIso: _0x239aa5
      };
    }
  } catch (_0x3769ee) {}
  return _0x467c22;
};
window.__polarisHandleFileOpen = async function (_0x4462d7) {
  if (!_0x4462d7 || typeof _0x4462d7 !== "string") {
    return;
  }
  if (!window.ipcRenderer || typeof window.ipcRenderer.invoke !== "function") {
    return;
  }
  var _0x1d7660 = _0x4462d7.replace(/\\/g, "/").split("/").filter(Boolean).pop() || _0x4462d7;
  for (var _0x42e514 = 0; _0x42e514 < 150 && typeof window.cbDirectPlay !== "function"; _0x42e514++) {
    await new Promise(function (_0x2b9484) {
      setTimeout(_0x2b9484, 200);
    });
  }
  if (typeof window.cbDirectPlay !== "function") {
    if (window._showToast) {
      window._showToast("播放组件尚未就绪，请重试", "⚠️");
    }
    return;
  }
  window.cbDirectPlay({
    path: _0x4462d7,
    name: _0x1d7660,
    cloudType: "local",
    _osFileOpen: true
  });
};
window._pwRecordMpvLaunchOrigin = function () {
  try {
    var _0x136019 = document.querySelector("#posterWallContainer .pw-page.active");
    var _0x4b4c15 = _0x136019 ? _0x136019.id : null;
    var _0x3de142 = {
      pwHomePage: "home",
      pwTVShowsPage: "tvshows",
      pwLibraryPage: "library",
      pwMyContentPage: "mycontent",
      pwCloudBrowserPage: "cloudbrowser"
    };
    window._mpvLaunchOrigin = _0x4b4c15 ? {
      pageId: _0x4b4c15,
      pageKey: _0x3de142[_0x4b4c15] || null,
      ts: Date.now()
    } : null;
  } catch (_0x32022a) {
    window._mpvLaunchOrigin = null;
  }
};
window._pwCloudJunkVerdict = function (_0x570b59, _0x5f3e19, _0x273ed2) {
  try {
    if (typeof window.__plcCloudJunkVerdict === "function") {
      return window.__plcCloudJunkVerdict(_0x570b59, _0x5f3e19, _0x273ed2);
    }
    if (!window.__plcVerdictNotReadyWarned) {
      window.__plcVerdictNotReadyWarned = true;
      console.warn("[媒体有效性] PolarisLibrary 尚未就绪，本次播放前检查保守放行");
    }
  } catch (_0x35551c) {}
  return null;
};
window._pwCloseTopPanels = function (_0x434aee) {
  try {
    if (_0x434aee !== "ai" && typeof window.closeAiAssistant === "function") {
      window.closeAiAssistant();
    }
  } catch (_0x79249) {}
  try {
    if (_0x434aee !== "notif" && window.CinemaNotification && typeof window.CinemaNotification.close === "function") {
      window.CinemaNotification.close();
    }
  } catch (_0x5f3734) {}
  try {
    if (_0x434aee !== "tracking" && window.PolarisTracking && typeof window.PolarisTracking._closePopover === "function") {
      window.PolarisTracking._closePopover();
    }
  } catch (_0x1a802d) {}
  try {
    if (_0x434aee !== "settings" && typeof window.closeSettingsPanel === "function") {
      window.closeSettingsPanel();
    }
  } catch (_0xe0f5) {}
  try {
    window._pwCloseAnchoredMenus(_0x434aee);
  } catch (_0x2c8b69) {}
};
window._pwCloseAnchoredMenus = function (_0x5ba35a) {
  try {
    if (_0x5ba35a !== "libnav" && typeof window.libNavServerCloseDropdown === "function") {
      window.libNavServerCloseDropdown();
    }
  } catch (_0x26284a) {}
  try {
    if (_0x5ba35a !== "viewswitch" && typeof window.pwViewSwitchCloseMenu === "function") {
      window.pwViewSwitchCloseMenu();
    }
  } catch (_0xbf0861) {}
  try {
    if (_0x5ba35a !== "userbar" && typeof window.pwUserbarCloseDropdown === "function") {
      window.pwUserbarCloseDropdown();
    }
  } catch (_0x206c00) {}
  try {
    if (_0x5ba35a !== "cwfilter" && typeof window.pwContinueFilterCloseMenu === "function") {
      window.pwContinueFilterCloseMenu();
    }
  } catch (_0x387e6a) {}
  try {
    if (_0x5ba35a !== "detailver" && typeof window.pwDetailServerCloseDropdown === "function") {
      window.pwDetailServerCloseDropdown();
    }
  } catch (_0x3f21b7) {}
  try {
    if (_0x5ba35a !== "seasonsel" && typeof window.pwSeasonMenuClose === "function") {
      window.pwSeasonMenuClose();
    }
  } catch (_0x13402a) {}
};
function _handleMpvNormalClose(_0x248ec6) {
  traceLog("_handleMpvNormalClose start");
  window._mpvPlaying = false;
  window._isMpvPlaying = false;
  window._mpvCloseGen = (window._mpvCloseGen || 0) + 1;
  const _0x318c94 = window.MpvController && typeof window.MpvController.isActive === "function" && window.MpvController.isActive();
  try {
    console.log("[进度诊断] _handleMpvNormalClose 入口", {
      timestamp: new Date().toISOString(),
      _controllerWasActive: _0x318c94,
      receivedData: _0x248ec6,
      currentTime: _0x248ec6 ? _0x248ec6.currentTime : "N/A",
      duration: _0x248ec6 ? _0x248ec6.duration : "N/A",
      videoPath: window._mpvVideoPath,
      isCloud: !!window._cloudVideoInfo && !!window._cloudVideoInfo.isCloud,
      currentEpisodeInfo: window._currentEpisodeInfo,
      mpvVideoSource: window._mpvVideoSource
    });
  } catch (_0x42f3b0) {}
  if (window.MpvController && typeof window.MpvController.deactivate === "function") {
    window.MpvController.deactivate();
  }
  const _0x184e1a = document.getElementById("mpvSwitchBtn") || removedBuiltinControl;
  if (_0x184e1a) {
    _0x184e1a.classList.remove("active");
  }
  const _0x1a003f = window._mpvVideoPath;
  var _0x10f8c4 = window.MpvController && typeof window.MpvController.getState === "function" ? window.MpvController.getState() : null;
  var _0x49c8fe = _0x10f8c4 && typeof _0x10f8c4.currentTime === "number" ? _0x10f8c4.currentTime : 0;
  var _0x133c7e = _0x10f8c4 && typeof _0x10f8c4.duration === "number" ? _0x10f8c4.duration : 0;
  var _0x4e590c = _0x248ec6 && _0x248ec6.duration > 0 ? _0x248ec6.duration : _0x133c7e > 0 ? _0x133c7e : 0;
  var _0x3d9102 = _0x248ec6 && typeof _0x248ec6.currentTime === "number" && _0x248ec6.currentTime > 0 ? _0x248ec6.currentTime : window._mpvEmbySync && typeof window._mpvEmbySync.lastPosition === "number" && window._mpvEmbySync.lastPosition > 0 ? window._mpvEmbySync.lastPosition : window._mpvPlexSync && typeof window._mpvPlexSync.lastPosition === "number" && window._mpvPlexSync.lastPosition > 0 ? window._mpvPlexSync.lastPosition : _0x49c8fe > 0 ? _0x49c8fe : 0;
  try {
    var _0x4ae38e = !!window._cloudVideoInfo && !!window._cloudVideoInfo.isCloud;
    var _0x9f028 = _0x4ae38e && window._cloudVideoInfo.path ? window._cloudVideoInfo.path : _0x1a003f;
    var _0x1d9c07 = _0x4ae38e ? window._cloudVideoInfo.cloudType || "" : "local";
    var _0x15caca = _0x4ae38e ? window._cloudVideoInfo.sourceKey || window._cloudVideoInfo._tmdbSourceKey || "" : "";
    if (_0x9f028 && _0x4e590c > 0 && window.PolarisLibrary && window.PolarisLibrary.runtime && typeof window.PolarisLibrary.runtime.report === "function") {
      window.PolarisLibrary.runtime.report(_0x9f028, _0x1d9c07, _0x4e590c, _0x15caca).catch(function () {});
    }
  } catch (_0x37ab30) {}
  if (_0x1a003f && _0x3d9102 > 5) {
    const _0x13088f = _0x4e590c > 0 ? Math.round(_0x3d9102 / _0x4e590c * 100) : 0;
    const _0x5e295c = Math.round(_0x4e590c / 60);
    const _0x7b02c0 = document.getElementById("titleMain") || removedBuiltinControl;
    const _0x47c369 = window.currentVideoFilename || window.currentVideoTitle || (_0x7b02c0 ? _0x7b02c0.textContent : "") || "Unknown";
    const _0x1c29aa = window._cloudVideoInfo && window._cloudVideoInfo.isCloud;
    if (_0x1c29aa && window._cloudVideoInfo.path) {
      if (typeof window.pwAddToCloudHistory === "function") {
        const _0x3a98ea = window._cloudFolderPlaylist?.currentIndex;
        const _0x55e077 = window._cloudFolderPlaylist?.folderPath || "";
        var _0x241005 = window._currentEpisodeInfo || {};
        var _0x191638 = _0x241005.playlistInfo || {};
        var _0x2d0cd8 = Array.isArray(_0x191638.playlist) && _0x191638.playlist.some(function (_0x3f1b0f) {
          return !!_0x3f1b0f && (String(_0x3f1b0f.cloudPath || "") === String(window._cloudVideoInfo.path) || !!_0x3f1b0f.pointerUrl && String(_0x3f1b0f.pointerUrl) === String(window._cloudVideoInfo.path));
        }) ? _0x191638 : {};
        window.pwAddToCloudHistory({
          title: _0x47c369,
          cloudPath: window._cloudVideoInfo.path,
          cloudType: window._cloudVideoInfo.cloudType || "cd2",
          sourceKey: window._cloudVideoInfo.sourceKey || window._cloudVideoInfo._tmdbSourceKey || _0x2d0cd8.sourceKey || "",
          videoUrl: _0x1a003f,
          progress: _0x13088f,
          duration: _0x5e295c,
          currentTime: _0x3d9102,
          cloudFolderIndex: _0x3a98ea,
          cloudFolderPath: _0x55e077,
          updatedAt: Date.now()
        });
        console.log("[MPV关闭] 已更新云盘历史，进度:", _0x13088f + "%", _0x3a98ea !== undefined ? "文件夹索引:" + _0x3a98ea : "");
        try {
          window._pwLastSaveTimestamp = Date.now();
        } catch (_0xdeae4c) {}
        try {
          sessionStorage.setItem("_needsResumeRefresh", "1");
        } catch (_0x2ab3e6) {}
        try {
          if (window.LibContinueWatching && window.LibContinueWatching.scheduleRefresh) {
            window.LibContinueWatching.scheduleRefresh(1500);
          }
        } catch (_0x2807ea) {}
        try {
          if (typeof window.pwRefreshContinueWatching === "function") {
            setTimeout(() => window.pwRefreshContinueWatching(), 300);
          }
        } catch (_0x579e66) {}
      }
    } else if (!_0x318c94 || window._pwSkipDeactivateSave) {
      if (typeof window.pwAddToHistory === "function") {
        let _0x1d9a15 = "file";
        if (window._mpvVideoSource) {
          _0x1d9a15 = window._mpvVideoSource;
        } else if (_0x1a003f.startsWith("http")) {
          if (window._playerState && window._playerState.currentId) {
            const _0x4e5515 = window._playerState.playlist.find(_0x434bbf => _0x434bbf.id === window._playerState.currentId);
            if (_0x4e5515 && _0x4e5515.source) {
              _0x1d9a15 = _0x4e5515.source;
            }
          }
          if (_0x1d9a15 === "file") {
            _0x1d9a15 = "url";
          }
        }
        var _0x4a9636 = typeof window.__pwExtractTagsFromEpisodeInfo === "function" ? window.__pwExtractTagsFromEpisodeInfo(window._currentEpisodeInfo, window._currentEpisodeInfo && window._currentEpisodeInfo.playlistInfo && window._currentEpisodeInfo.playlistInfo.playlist && window._currentEpisodeInfo.playlistInfo.playlist[window._currentEpisodeInfo.playlistInfo.currentIndex || 0]) : {};
        window.pwAddToHistory(Object.assign({
          title: _0x47c369,
          progress: _0x13088f,
          duration: _0x5e295c,
          currentTime: _0x3d9102,
          videoUrl: _0x1a003f,
          videoSource: _0x1d9a15,
          canResume: true,
          updatedAt: Date.now(),
          isEpisode: window._currentEpisodeInfo?.isEpisode || false,
          playlistInfo: window._currentEpisodeInfo?.playlistInfo || null,
          seriesId: window._currentEpisodeInfo?.seriesId || null,
          seasonId: window._currentEpisodeInfo?.seasonId || null,
          seriesTitle: window._currentEpisodeInfo?.seriesTitle || "",
          episodeIndex: window._currentEpisodeInfo?.episodeIndex,
          totalEpisodes: window._currentEpisodeInfo?.totalEpisodes || 0,
          embyServerUrl: window._currentEpisodeInfo?.playlistInfo?.serverUrl || null,
          compatMode: window._currentServerCompatMode || window._currentServerFlavor || null,
          tmdbId: window._currentEpisodeInfo?.playlistInfo?.tmdbId || null
        }, _0x4a9636));
        console.log("[MPV关闭] 已更新播放历史，进度:", _0x13088f + "%", "时长:", _0x5e295c + "分钟");
        try {
          window._pwLastSaveTimestamp = Date.now();
        } catch (_0x50eb24) {}
        if (typeof pwRefreshContinueWatching === "function") {
          setTimeout(() => pwRefreshContinueWatching(), 300);
        }
      }
    }
  }
  const _0x370052 = window._mpvEmbySync;
  if (_0x370052 && _0x370052.serverUrl && _0x370052.accessToken && _0x370052.itemId) {
    if (_0x3d9102 > 0) {
      _0x370052.lastPosition = _0x3d9102;
    }
    const _0x1966de = window.PolarisEmbySessionLifecycle;
    if (_0x1966de && typeof _0x1966de.stop === "function") {
      _0x1966de.stop(_0x370052, {
        reason: "normal-close",
        detach: true
      }).then(function (_0x35afd3) {
        try {
          console.log("[MPV关闭] Emby 会话已终结, 位置:", Math.round(_0x370052.lastPosition || 0), "秒", _0x35afd3 && _0x35afd3.ok ? "" : "（待重试）");
          if (window.LibContinueWatching && window.LibContinueWatching.scheduleRefresh) {
            window.LibContinueWatching.scheduleRefresh(2000);
          }
        } catch (_0x1e59a0) {}
      });
    } else {
      try {
        if (_0x370052.timer) {
          clearInterval(_0x370052.timer);
        }
      } catch (_0x14ed2e) {}
      window._mpvEmbySync = null;
      console.error("[MPV关闭] PolarisEmbySessionLifecycle 未加载，已停止本地定时器");
    }
  }
  try {
    if (typeof window._clearEmbyMediaStreams === "function") {
      window._clearEmbyMediaStreams(_0x370052 && _0x370052.itemId, _0x370052 && _0x370052.serverUrl);
    }
  } catch (_0x12d907) {
    console.warn("[MPV关闭] 清理 Emby 媒体状态失败:", _0x12d907);
  }
  if (_0x3d9102 > 0) {
    try {
      var _0x557bc5 = Math.floor(_0x3d9102 * 10000000);
      if (typeof episodesSectionState !== "undefined") {
        if (episodesSectionState.mediaType === "movie" && episodesSectionState.movieUserData) {
          episodesSectionState.movieUserData.PlaybackPositionTicks = _0x557bc5;
        } else if (episodesSectionState.lastWatchedEpisodeId && episodesSectionState.allEpisodes) {
          var _0x2eb45f = episodesSectionState.allEpisodes.find(function (_0x4c1c4a) {
            return _0x4c1c4a.Id === episodesSectionState.lastWatchedEpisodeId;
          });
          if (_0x2eb45f && _0x2eb45f.UserData) {
            _0x2eb45f.UserData.PlaybackPositionTicks = _0x557bc5;
          }
        }
        if (typeof updateSmartPlayButton === "function") {
          updateSmartPlayButton();
        }
      }
    } catch (_0x112d21) {
      console.warn("[MPV关闭] 更新详情页状态失败:", _0x112d21);
    }
  }
  window._isVideoClearing = true;
  const _0x5d9a22 = removedBuiltinPlayback;
  if (_0x5d9a22) {
    _0x5d9a22.pause();
    _0x5d9a22.removeAttribute("src");
    _0x5d9a22.load();
    window._currentVideoPath = null;
  }
  if (typeof stopProgressLoop === "function") {
    stopProgressLoop();
  }
  const _0xaf7e39 = document.getElementById("titleMain") || removedBuiltinControl;
  const _0x8313df = document.getElementById("titleSub") || removedBuiltinControl;
  if (_0xaf7e39) {
    _0xaf7e39.textContent = "AusHD Player";
  }
  if (_0x8313df) {
    _0x8313df.textContent = "";
  }
  window.currentVideoFilename = null;
  window.currentVideoTitle = null;
  const _0x4ccd2c = window._mpvLaunchOrigin || null;
  window._mpvLaunchOrigin = null;
  if (_0x4ccd2c && _0x4ccd2c.pageKey && _0x4ccd2c.pageId !== "pwCloudBrowserPage" && typeof window.pwSwitchPage === "function") {
    const _0x8a9f50 = document.getElementById("posterWallContainer");
    if (_0x8a9f50) {
      _0x8a9f50.classList.add("active");
    }
    document.body.classList.add("poster-wall-active");
    try {
      window.pwSwitchPage(_0x4ccd2c.pageKey);
      console.log("[MPV关闭][E2] 已恢复起播来源页:", _0x4ccd2c.pageKey);
    } catch (_0x77c8bf) {
      console.warn("[MPV关闭][E2] 来源页恢复异常(保持当前页):", _0x77c8bf);
    }
  } else if (window._cloudVideoInfo && window._cloudVideoInfo.isCloud) {
    const _0x430e5a = document.getElementById("posterWallContainer");
    if (_0x430e5a) {
      _0x430e5a.classList.add("active");
    }
    document.body.classList.add("poster-wall-active");
    const _0x2c2231 = document.getElementById("pwCloudBrowserPage");
    if (_0x2c2231) {
      document.querySelectorAll("#posterWallContainer .pw-page").forEach(function (_0x5a60d8) {
        _0x5a60d8.classList.remove("active");
      });
      _0x2c2231.classList.add("active");
    }
    try {
      const _0x43ffc2 = window._cloudVideoInfo._lastBrowseSnapshot;
      if (_0x43ffc2 && _0x43ffc2.cloudType && _0x43ffc2.path && typeof window.cbNavigateToFolder === "function") {
        setTimeout(function () {
          try {
            if (typeof window.cbIsShowingDirectory === "function" && window.cbIsShowingDirectory(_0x43ffc2.cloudType, _0x43ffc2.path)) {
              try {
                var _0x54c04a = typeof _0x43ffc2.scrollTop === "number" ? _0x43ffc2.scrollTop : 0;
                if (_0x54c04a > 0) {
                  requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                      try {
                        var _0x15f83e = document.getElementById("cbFilesGrid");
                        if (_0x15f83e) {
                          _0x15f83e.scrollTop = _0x54c04a;
                        }
                      } catch (_0xf0dce7) {}
                    });
                  });
                }
              } catch (_0x1f9072) {}
              console.log("[MPV关闭][cbNoReload] 云盘目录未变且已在屏, 跳过重载(缓存直显)");
              return;
            }
            window.cbNavigateToFolder({
              cloudType: _0x43ffc2.cloudType,
              path: _0x43ffc2.path
            }).then(function () {
              try {
                var _0x4155f9 = _0x43ffc2 && typeof _0x43ffc2.scrollTop === "number" ? _0x43ffc2.scrollTop : 0;
                if (_0x4155f9 > 0) {
                  requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                      try {
                        var _0x3f3e9e = document.getElementById("cbFilesGrid");
                        if (_0x3f3e9e) {
                          _0x3f3e9e.scrollTop = _0x4155f9;
                        }
                      } catch (_0x128608) {}
                    });
                  });
                }
              } catch (_0x38fb58) {}
            }).catch(function (_0x3fd1a7) {
              console.warn("[MPV关闭] 云盘路径恢复失败(降级保留当前云盘页):", _0x3fd1a7);
            });
          } catch (_0x522df5) {
            console.warn("[MPV关闭] 云盘路径恢复异常:", _0x522df5);
          }
        }, 60);
      }
    } catch (_0x4927e0) {
      console.warn("[MPV关闭] 读取云盘浏览快照异常:", _0x4927e0);
    }
  } else if (typeof window.pwShow === "function") {
    window.pwShow();
  } else {
    const _0x1af0d1 = document.getElementById("homeScreen");
    if (_0x1af0d1) {
      _0x1af0d1.classList.remove("hidden");
    }
    if ((!window.V10Home || window.V10Home.currentView === "home") && window._trailerResume) {
      window._trailerResumeTimerId = setTimeout(function () {
        window._trailerResumeTimerId = null;
        window._trailerResume();
      }, 200);
    }
  }
  if (window.DynamicIsland && window.DynamicIsland.updateState) {
    window.DynamicIsland.updateState(false, "", "", "");
  }
  console.log("[MPV关闭] 视频已彻底关闭，已返回海报墙");
  window._mpvVideoPath = null;
  window._cloudVideoInfo = null;
  window._cloudFolderPlaylist = null;
  try {
    if (typeof window._kopPrefetchEndSession === "function") {
      Promise.resolve(window._kopPrefetchEndSession()).catch(function () {});
    }
  } catch (_0x509012) {}
  try {
    if (window._plexProgressSync && typeof window._plexProgressSync.stop === "function") {
      window._plexProgressSync.stop();
    }
  } catch (_0x38e720) {}
  window._mpvPlexSync = null;
  try {
    if (window.UIChromeController) {
      window.UIChromeController.update();
    }
  } catch (_0x5143d0) {}
}
ipcRenderer.on("mpv-closed-normal", (_0xf12696, _0x346c85) => {
  console.log("[MPV] 收到普通关闭事件，执行收尾:", _0x346c85);
  _handleMpvNormalClose(_0x346c85);
});
(function _req2PeriodicCloudProgressSaver() {
  'use strict';

  if (window.__pwCloudProgressSaverInstalled) {
    return;
  }
  window.__pwCloudProgressSaverInstalled = true;
  var _0x13601d = 10000;
  var _0x1d797d = "";
  setInterval(function _0x3152b5() {
    try {
      var _0x23f3e0 = window._cloudVideoInfo;
      if (!_0x23f3e0 || _0x23f3e0.isCloud !== true || !_0x23f3e0.path) {
        return;
      }
      if (typeof window.pwAddToCloudHistory !== "function") {
        return;
      }
      var _0x58c1c2 = window.MpvController && typeof window.MpvController.getState === "function" ? window.MpvController.getState() : null;
      if (!_0x58c1c2) {
        return;
      }
      if (_0x58c1c2.isActive === false) {
        return;
      }
      var _0x2682dd = typeof _0x58c1c2.currentTime === "number" ? _0x58c1c2.currentTime : 0;
      var _0x593400 = typeof _0x58c1c2.duration === "number" ? _0x58c1c2.duration : 0;
      if (!(_0x2682dd > 5)) {
        return;
      }
      var _0x13b5f4 = _0x23f3e0.sourceKey || _0x23f3e0._tmdbSourceKey || "";
      var _0x390ee6 = (_0x23f3e0.cloudType || "") + "|" + _0x13b5f4 + "|" + _0x23f3e0.path + "@" + Math.round(_0x2682dd);
      if (_0x390ee6 === _0x1d797d) {
        return;
      }
      _0x1d797d = _0x390ee6;
      var _0x22d353 = _0x593400 > 0 ? Math.round(_0x2682dd / _0x593400 * 100) : 0;
      var _0x26dc11 = _0x593400 > 0 ? Math.round(_0x593400 / 60) : 0;
      window.pwAddToCloudHistory({
        title: window.currentVideoFilename || window.currentVideoTitle || _0x23f3e0.name || "Unknown",
        cloudPath: _0x23f3e0.path,
        cloudType: _0x23f3e0.cloudType || "cd2",
        sourceKey: _0x13b5f4,
        videoUrl: window._mpvVideoPath || _0x23f3e0.path,
        progress: _0x22d353,
        duration: _0x26dc11,
        currentTime: _0x2682dd,
        cloudFolderIndex: window._cloudFolderPlaylist && window._cloudFolderPlaylist.currentIndex,
        cloudFolderPath: window._cloudFolderPlaylist && window._cloudFolderPlaylist.folderPath || "",
        updatedAt: Date.now()
      });
    } catch (_0x4903ca) {}
  }, _0x13601d);
})();
(function _kopPendingFinalProgressMerge() {
  try {
    if (!window.ipcRenderer || typeof window.ipcRenderer.invoke !== "function") {
      return;
    }
    if (!window.pwIsLoggedIn || !window.pwIsLoggedIn()) {
      function _0xa6fd18() {
        if (!window.pwIsLoggedIn || !window.pwIsLoggedIn()) {
          return;
        }
        window.removeEventListener("cinema-account-changed", _0xa6fd18);
        _kopPendingFinalProgressMerge();
      }
      window.addEventListener("cinema-account-changed", _0xa6fd18);
      return;
    }
    window.ipcRenderer.invoke("take-pending-final-progress").then(function (_0x12b775) {
      try {
        if (!_0x12b775 || !_0x12b775.success || !_0x12b775.data) {
          return;
        }
        var _0x37d3e2 = _0x12b775.data;
        var _0x60546a = Number(_0x37d3e2.currentTime) || 0;
        if (_0x60546a <= 5) {
          return;
        }
        var _0x43fcd8 = Number(_0x37d3e2.duration) || 0;
        var _0x29f8b9 = _0x43fcd8 > 0 ? Math.min(100, Math.round(_0x60546a / _0x43fcd8 * 100)) : 0;
        var _0x2a73e4 = Math.round(_0x43fcd8 / 60);
        var _0x2362ca = _0x37d3e2.entry || {};
        var _0x529215 = _0x37d3e2.top || {};
        if (_0x2362ca.cloudPath && typeof window.pwAddToCloudHistory === "function") {
          window.pwAddToCloudHistory({
            cloudPath: _0x2362ca.cloudPath,
            cloudType: _0x529215.cloudType || _0x2362ca.cloudType || (/^[a-zA-Z]:[\\/]/.test(String(_0x2362ca.cloudPath)) ? "local" : ""),
            sourceKey: _0x529215.sourceKey || _0x2362ca.sourceKey || "",
            title: _0x529215.seriesTitle || _0x529215.title || _0x2362ca.title || "",
            seriesTitle: _0x529215.seriesTitle || "",
            currentTime: _0x60546a,
            duration: _0x2a73e4,
            progress: _0x29f8b9,
            isEpisode: !!_0x529215.isEpisode,
            episodeIndex: typeof _0x529215.currentIndex === "number" ? _0x529215.currentIndex : undefined,
            updatedAt: Date.now()
          });
          console.log("[mpvfix5-14] 托盘退出补报已合并(云盘书签):", Math.round(_0x60546a) + "s");
        } else if ((_0x2362ca.embyId || _0x2362ca.embyItemId) && typeof window.pwAddToHistory === "function") {
          window.pwAddToHistory({
            embyItemId: String(_0x2362ca.embyId || _0x2362ca.embyItemId),
            title: _0x529215.title || _0x2362ca.title || "",
            seriesTitle: _0x529215.seriesTitle || "",
            isEpisode: !!_0x529215.isEpisode,
            episodeIndex: typeof _0x529215.currentIndex === "number" ? _0x529215.currentIndex : undefined,
            currentTime: _0x60546a,
            duration: _0x2a73e4,
            progress: _0x29f8b9,
            videoSource: "emby-mpv",
            embyServerUrl: _0x529215.serverUrl || "",
            canResume: true,
            updatedAt: Date.now()
          });
          console.log("[mpvfix5-14] 托盘退出补报已合并(影视库书签):", Math.round(_0x60546a) + "s");
        }
      } catch (_0xf1b2fb) {}
    }).catch(function () {});
  } catch (_0x4ffd8a) {}
})();