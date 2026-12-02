/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/mpv-controller-ui.js
 * 全局导出: _pwSkipDeactivateSave, pwAddToHistory, __pwExtractTagsFromEpisodeInfo, _pwLastSaveTimestamp, pwRefreshContinueWatching, _pwMpvLastSaveTs, _cloudPlaySessionId, cbFolderSeasonShownNum, MpvController
 * IPC 命令: mpv-toggle-pause, mpv-get-property, mpv-seek, mpv-play-prev-episode, mpv-play-next-episode, mpv-play-episode-index, mpv-close, mpv-get-playlist-info
 * DOM 锚点: #mpvFloatingController, #mpvCapsuleMini, #mpvCapsuleExpanded, #mpvMiniTitle, #mpvMiniEpisode, #mpvExpandedTitle, #mpvExpandedMeta, #mpvEpisodeList, #mpvProgressFill, #mpvProgressTrack, #mpvTimeNow, #mpvTimeDuration, #mpvNextEpisodeToast, #mpvToastEpisode
 * 中文文案: [MPV控制器] 状态已激活, (剧集模式), (电影模式), [MPV控制器] ✓ 关闭时历史已保存，第, 集，进度, [MPV控制器] ⚠ 进度<=5s,本路径放弃保存,让位给 _handleMpvNormalClose 兜底, [MPV控制器] 已关闭, 视频, [B2.13 MPV 节流保存失败], 深色主题, 雾感白主题, [MPV控制器] 播放/暂停失败:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  if (typeof window === "undefined") {
    return;
  }
  let _0x1f0049 = window.ipcRenderer && typeof window.ipcRenderer.invoke === "function" ? window.ipcRenderer : null;
  if (!_0x1f0049 && window.require) {
    try {
      _0x1f0049 = window.require("electron").ipcRenderer;
    } catch (_0x24bce7) {}
  }
  if (!_0x1f0049 || typeof _0x1f0049.invoke !== "function") {
    return;
  }
  const _0x2bc41f = {
    isActive: false,
    isExpanded: false,
    isPaused: false,
    autoHide: false,
    hideTimer: null,
    hideDelay: 3000,
    isDragging: false,
    dragOffset: {
      x: 0,
      y: 0
    },
    position: {
      x: null,
      y: null
    },
    theme: "dark",
    playlistInfo: null,
    currentIndex: 0,
    isEpisode: false,
    currentTime: 0,
    duration: 0,
    volume: 100
  };
  const _0xf7ab1f = {
    controller: document.getElementById("mpvFloatingController"),
    capsuleMini: document.getElementById("mpvCapsuleMini"),
    capsuleExpanded: document.getElementById("mpvCapsuleExpanded"),
    miniTitle: document.getElementById("mpvMiniTitle"),
    miniEpisode: document.getElementById("mpvMiniEpisode"),
    expandedTitle: document.getElementById("mpvExpandedTitle"),
    expandedMeta: document.getElementById("mpvExpandedMeta"),
    episodeList: document.getElementById("mpvEpisodeList"),
    progressFill: document.getElementById("mpvProgressFill"),
    progressTrack: document.getElementById("mpvProgressTrack"),
    timeNow: document.getElementById("mpvTimeNow"),
    timeDuration: document.getElementById("mpvTimeDuration"),
    nextEpisodeToast: document.getElementById("mpvNextEpisodeToast"),
    toastEpisode: document.getElementById("mpvToastEpisode"),
    countdownCircle: document.getElementById("mpvCountdownCircle"),
    countdownNumber: document.getElementById("mpvCountdownNumber")
  };
  function _0x3b34ea(_0x1263de) {
    if (!_0x1263de || isNaN(_0x1263de)) {
      return "00:00";
    }
    const _0x3b8443 = Math.floor(_0x1263de / 60);
    const _0xb0f84a = Math.floor(_0x1263de % 60);
    return _0x3b8443.toString().padStart(2, "0") + ":" + _0xb0f84a.toString().padStart(2, "0");
  }
  function _0x2837db(_0x1e66da) {
    if (window._showToast) {
      window._showToast(_0x1e66da, "🎬");
    } else if (window.showToast) {
      window.showToast(_0x1e66da, "🎬");
    }
  }
  function _0x29dabf() {
    if (!_0x2bc41f.isActive) {
      return;
    }
    _0xf7ab1f.controller.classList.remove("hidden");
    _0x5268fa();
  }
  function _0x4763ba() {
    if (_0x2bc41f.isExpanded || _0x2bc41f.isDragging) {
      return;
    }
    _0xf7ab1f.controller.classList.add("hidden");
  }
  function _0x5268fa() {
    if (_0x2bc41f.hideTimer) {
      clearTimeout(_0x2bc41f.hideTimer);
    }
    if (_0x2bc41f.autoHide && !_0x2bc41f.isExpanded) {
      _0x2bc41f.hideTimer = setTimeout(_0x4763ba, _0x2bc41f.hideDelay);
    }
  }
  function _0x13ecbe(_0x312d93) {
    _0x2bc41f.isActive = true;
    _0x2bc41f.playlistInfo = _0x312d93;
    _0x2bc41f.currentIndex = _0x312d93.currentIndex || 0;
    _0x2bc41f.isEpisode = _0x312d93.isEpisode || false;
    console.log("[MPV控制器] 状态已激活", _0x312d93.isEpisode ? "(剧集模式)" : "(电影模式)", "playlistInfo:", _0x312d93.playlist?.length, "集");
  }
  function _0x4004ef() {
    if (!_0x2bc41f.isActive) {
      return;
    }
    _0x2bc41f.isActive = false;
    window._pwSkipDeactivateSave = false;
    if (_0x2bc41f.playlistInfo && typeof window.pwAddToHistory === "function") {
      const _0x14aca1 = _0x2bc41f.playlistInfo.playlist[_0x2bc41f.currentIndex];
      const _0x1b1d7b = _0x2bc41f.duration || 0;
      const _0x359d07 = _0x2bc41f.currentTime || 0;
      const _0x3938d6 = _0x1b1d7b > 0 ? Math.round(_0x359d07 / _0x1b1d7b * 100) : 0;
      const _0x3663e7 = _0x2bc41f.playlistInfo.seriesTitle || window._currentEpisodeInfo?.seriesTitle || "";
      try {
        console.log("[进度诊断] deactivateController 准备保存", {
          timestamp: new Date().toISOString(),
          currentTime: _0x359d07,
          duration: _0x1b1d7b,
          progress: _0x3938d6,
          currentIndex: _0x2bc41f.currentIndex,
          episodeTitle: _0x14aca1?.title,
          seriesTitle: _0x3663e7,
          mpvControllerStateSnapshot: {
            isEpisode: _0x2bc41f.isEpisode,
            currentTimeRaw: _0x2bc41f.currentTime,
            durationRaw: _0x2bc41f.duration
          }
        });
      } catch (_0x1fc8b8) {}
      if (_0x359d07 > 5) {
        var _0x405113;
        if (window._mpvVideoSource) {
          _0x405113 = window._mpvVideoSource;
        } else {
          var _0x5753dd = _0x14aca1 && _0x14aca1.url || "";
          _0x405113 = _0x5753dd && _0x5753dd.indexOf("http") === 0 ? "url" : "file";
        }
        var _0x3b6c31 = typeof window.__pwExtractTagsFromEpisodeInfo === "function" ? window.__pwExtractTagsFromEpisodeInfo({
          playlistInfo: _0x2bc41f.playlistInfo
        }, _0x14aca1) : {};
        window.pwAddToHistory(Object.assign({
          title: _0x14aca1?.title || window.currentVideoTitle || "",
          videoUrl: _0x14aca1?.url || "",
          videoSource: _0x405113,
          canResume: true,
          isEpisode: _0x2bc41f.isEpisode,
          playlistInfo: _0x2bc41f.playlistInfo,
          seriesId: window._currentEpisodeInfo?.seriesId || null,
          seasonId: window._currentEpisodeInfo?.seasonId || null,
          seriesTitle: _0x3663e7,
          episodeIndex: _0x2bc41f.currentIndex,
          totalEpisodes: _0x2bc41f.playlistInfo.playlist.length,
          currentTime: _0x359d07,
          duration: Math.round(_0x1b1d7b / 60),
          progress: _0x3938d6,
          embyServerUrl: _0x2bc41f.playlistInfo?.serverUrl || null,
          compatMode: window._currentServerCompatMode || window._currentServerFlavor || null,
          tmdbId: _0x2bc41f.playlistInfo?.tmdbId || null
        }, _0x3b6c31));
        try {
          window._pwLastSaveTimestamp = Date.now();
        } catch (_0x58b463) {}
        console.log("[MPV控制器] ✓ 关闭时历史已保存，第", _0x2bc41f.currentIndex + 1, "集，进度", _0x3938d6, "%");
        try {
          if (typeof window.pwRefreshContinueWatching === "function") {
            setTimeout(() => window.pwRefreshContinueWatching(), 300);
          }
        } catch (_0x204f61) {}
      } else {
        window._pwSkipDeactivateSave = true;
        console.log("[MPV控制器] ⚠ 进度<=5s,本路径放弃保存,让位给 _handleMpvNormalClose 兜底");
      }
    } else {
      window._pwSkipDeactivateSave = true;
    }
    _0xf7ab1f.controller.classList.remove("active");
    _0xf7ab1f.capsuleExpanded.classList.remove("show");
    _0x2bc41f.isExpanded = false;
    console.log("[MPV控制器] 已关闭");
    try {
      if (window.LibContinueWatching && window.LibContinueWatching.scheduleRefresh) {
        window.LibContinueWatching.scheduleRefresh(2000);
      }
    } catch (_0xaa2b2f) {}
  }
  function _0x240dfd() {
    const _0x119706 = _0x2bc41f.playlistInfo;
    if (!_0x119706) {
      return;
    }
    const _0x418085 = _0x119706.playlist[_0x2bc41f.currentIndex];
    const _0x54e3ff = _0x119706.playlist.length;
    const _0x5cd4e6 = _0x119706.seriesTitle || (_0x418085 ? _0x418085.title : "视频");
    _0xf7ab1f.miniTitle.textContent = _0x5cd4e6.length > 10 ? _0x5cd4e6.substring(0, 10) + "..." : _0x5cd4e6;
    _0xf7ab1f.expandedTitle.textContent = _0x119706.seriesTitle || _0x5cd4e6;
    if (_0x2bc41f.isEpisode && _0x54e3ff > 1) {
      _0xf7ab1f.miniEpisode.textContent = "E" + String(_0x2bc41f.currentIndex + 1).padStart(2, "0");
      _0xf7ab1f.miniEpisode.style.display = "";
      _0xf7ab1f.expandedMeta.textContent = "第 " + (_0x2bc41f.currentIndex + 1) + " 集 / 共 " + _0x54e3ff + " 集";
      _0xbe82bb();
    } else {
      _0xf7ab1f.miniEpisode.style.display = "none";
      _0xf7ab1f.expandedMeta.textContent = _0x418085 ? _0x418085.title : "";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xf7ab1f.episodeList, "", "set", "I_PLAYER_UI")) {
        _0xf7ab1f.episodeList.innerHTML = "";
      }
    }
  }
  function _0xbe82bb() {
    const _0x5f43a9 = _0x2bc41f.playlistInfo;
    if (!_0x5f43a9 || !_0x5f43a9.playlist) {
      return;
    }
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xf7ab1f.episodeList, "", "set", "I_PLAYER_UI")) {
      _0xf7ab1f.episodeList.innerHTML = "";
    }
    _0x5f43a9.playlist.forEach((_0x4aaab5, _0x4031e2) => {
      const _0x5088a4 = document.createElement("div");
      _0x5088a4.className = "mpv-episode-item";
      if (_0x4031e2 === _0x2bc41f.currentIndex) {
        _0x5088a4.classList.add("current");
      }
      if (_0x4031e2 < _0x2bc41f.currentIndex) {
        _0x5088a4.classList.add("played");
      }
      _0x5088a4.textContent = _0x4031e2 + 1;
      _0x5088a4.dataset.index = _0x4031e2;
      _0x5088a4.addEventListener("click", () => _0x554bba(_0x4031e2));
      _0xf7ab1f.episodeList.appendChild(_0x5088a4);
    });
    const _0x1b33c1 = _0xf7ab1f.episodeList.querySelector(".current");
    if (_0x1b33c1) {
      _0x1b33c1.scrollIntoView({
        behavior: "smooth",
        inline: "center"
      });
    }
  }
  function _0x708681(_0x27aaef, _0x4409b8, _0x19cac4) {
    _0x2bc41f.currentTime = _0x27aaef || 0;
    _0x2bc41f.duration = _0x4409b8 || 0;
    if (window._mpvEmbySync) {
      window._mpvEmbySync.lastPosition = _0x27aaef || 0;
      if (typeof _0x19cac4 === "boolean") {
        window._mpvEmbySync.isPaused = _0x19cac4;
      }
    }
    if (window._mpvPlexSync) {
      window._mpvPlexSync.lastPosition = _0x27aaef || 0;
      if (typeof _0x19cac4 === "boolean") {
        window._mpvPlexSync.isPaused = _0x19cac4;
      }
    }
  }
  function _0x1a6939(_0x8214f8, _0x15125f) {
    _0x2bc41f.currentTime = _0x8214f8 || 0;
    _0x2bc41f.duration = _0x15125f || 0;
    const _0xc2b99a = _0x15125f > 0 ? _0x8214f8 / _0x15125f * 100 : 0;
    _0xf7ab1f.progressFill.style.width = _0xc2b99a + "%";
    _0xf7ab1f.timeNow.textContent = _0x3b34ea(_0x8214f8);
    _0xf7ab1f.timeDuration.textContent = _0x3b34ea(_0x15125f);
    try {
      if (!window._pwMpvLastSaveTs) {
        window._pwMpvLastSaveTs = 0;
      }
      var _0x1154c0 = Date.now();
      if (_0x1154c0 - window._pwMpvLastSaveTs > 30000 && _0x2bc41f.playlistInfo && typeof window.pwAddToHistory === "function" && _0x15125f > 0) {
        window._pwMpvLastSaveTs = _0x1154c0;
        var _0x4c86c0 = _0x2bc41f.playlistInfo.playlist ? _0x2bc41f.playlistInfo.playlist[_0x2bc41f.currentIndex] : null;
        var _0x327258 = _0x2bc41f.playlistInfo.seriesTitle || window._currentEpisodeInfo && window._currentEpisodeInfo.seriesTitle || "";
        var _0x22dcae = Math.round(_0x8214f8 / _0x15125f * 100);
        if (!Number.isFinite(_0x22dcae)) {
          _0x22dcae = 0;
        }
        if (_0x22dcae < 0) {
          _0x22dcae = 0;
        }
        if (_0x22dcae > 100) {
          _0x22dcae = 100;
        }
        var _0x27eff0 = typeof window.__pwExtractTagsFromEpisodeInfo === "function" ? window.__pwExtractTagsFromEpisodeInfo({
          playlistInfo: _0x2bc41f.playlistInfo
        }, _0x4c86c0) : {};
        window.pwAddToHistory(Object.assign({
          title: _0x4c86c0 && _0x4c86c0.title || window.currentVideoTitle || "",
          videoUrl: _0x4c86c0 && _0x4c86c0.url || "",
          videoSource: window._mpvVideoSource || "emby-mpv",
          canResume: true,
          isEpisode: _0x2bc41f.isEpisode,
          playlistInfo: _0x2bc41f.playlistInfo,
          seriesId: window._currentEpisodeInfo && window._currentEpisodeInfo.seriesId || null,
          seasonId: window._currentEpisodeInfo && window._currentEpisodeInfo.seasonId || null,
          seriesTitle: _0x327258,
          episodeIndex: _0x2bc41f.currentIndex,
          totalEpisodes: _0x2bc41f.playlistInfo.playlist ? _0x2bc41f.playlistInfo.playlist.length : 0,
          currentTime: _0x8214f8,
          duration: Math.round(_0x15125f / 60),
          progress: _0x22dcae,
          embyServerUrl: _0x2bc41f.playlistInfo.serverUrl || null,
          compatMode: window._currentServerCompatMode || window._currentServerFlavor || null,
          tmdbId: _0x2bc41f.playlistInfo.tmdbId || null
        }, _0x27eff0));
      }
    } catch (_0x997569) {
      console.warn("[B2.13 MPV 节流保存失败]", _0x997569);
    }
  }
  function _0x1a75db() {
    _0x2bc41f.isExpanded = !_0x2bc41f.isExpanded;
    _0xf7ab1f.capsuleExpanded.classList.toggle("show", _0x2bc41f.isExpanded);
    if (_0x2bc41f.isExpanded) {
      if (_0x2bc41f.hideTimer) {
        clearTimeout(_0x2bc41f.hideTimer);
      }
    } else {
      _0x5268fa();
    }
  }
  function _0xf5b997() {
    _0x2bc41f.theme = _0x2bc41f.theme === "dark" ? "light" : "dark";
    _0xf7ab1f.controller.classList.toggle("theme-light", _0x2bc41f.theme === "light");
    _0xf7ab1f.nextEpisodeToast.classList.toggle("theme-light", _0x2bc41f.theme === "light");
    const _0x533c05 = _0xf7ab1f.controller.querySelector(".mpv-icon-sun");
    const _0xf69824 = _0xf7ab1f.controller.querySelector(".mpv-icon-moon");
    if (_0x2bc41f.theme === "dark") {
      _0x533c05.style.display = "block";
      _0xf69824.style.display = "none";
    } else {
      _0x533c05.style.display = "none";
      _0xf69824.style.display = "block";
    }
    _0x2837db(_0x2bc41f.theme === "dark" ? "深色主题" : "雾感白主题");
  }
  async function _0x5e33c5() {
    try {
      await _0x1f0049.invoke("mpv-toggle-pause");
      _0x2bc41f.isPaused = !_0x2bc41f.isPaused;
      _0x44ede9();
      try {
        const _0x34c7bd = await _0x1f0049.invoke("mpv-get-property", "pause");
        if (typeof _0x34c7bd === "boolean") {
          _0x2bc41f.isPaused = _0x34c7bd;
          _0x44ede9();
        }
      } catch (_0x5b35eb) {}
    } catch (_0x2787f4) {
      console.error("[MPV控制器] 播放/暂停失败:", _0x2787f4);
    }
  }
  function _0x44ede9() {
    const _0x4d34a7 = _0xf7ab1f.controller.querySelector(".mpv-pause-icon");
    const _0x4df250 = _0xf7ab1f.controller.querySelector(".mpv-play-icon");
    if (_0x2bc41f.isPaused) {
      _0x4d34a7.style.display = "none";
      _0x4df250.style.display = "block";
    } else {
      _0x4d34a7.style.display = "block";
      _0x4df250.style.display = "none";
    }
  }
  async function _0x359c8b() {
    try {
      await _0x1f0049.invoke("mpv-seek", -15, "relative");
    } catch (_0x1b2a8c) {}
  }
  async function _0x4c5dc6() {
    try {
      await _0x1f0049.invoke("mpv-seek", 15, "relative");
    } catch (_0x2bc376) {}
  }
  async function _0x39f98d() {
    if (!_0x2bc41f.isEpisode) {
      return;
    }
    try {
      const _0x4e5cea = await _0x1f0049.invoke("mpv-play-prev-episode");
      if (_0x4e5cea.success) {
        _0x2837db("正在切换到上一集…");
      } else {
        _0x2837db(_0x4e5cea.error || "已经是第一集");
      }
    } catch (_0x5c09e1) {
      console.error("[MPV控制器] 上一集失败:", _0x5c09e1);
    }
  }
  async function _0x53a9d7() {
    if (!_0x2bc41f.isEpisode) {
      return;
    }
    _0x2bc41f._lastAutoNextAt = Date.now();
    try {
      const _0xf63f00 = await _0x1f0049.invoke("mpv-play-next-episode");
      if (_0xf63f00.success) {
        _0x2837db("正在切换到下一集…");
      } else {
        _0x2837db(_0xf63f00.error || "已经是最后一集");
      }
    } catch (_0x58b931) {
      console.error("[MPV控制器] 下一集失败:", _0x58b931);
    }
  }
  async function _0x554bba(_0x3a43d5) {
    if (!_0x2bc41f.isEpisode) {
      return;
    }
    if (_0x3a43d5 === _0x2bc41f.currentIndex) {
      return;
    }
    try {
      const _0x802f96 = await _0x1f0049.invoke("mpv-play-episode-index", _0x3a43d5);
      if (_0x802f96.success) {
        _0x2837db("正在切换到第 " + (_0x3a43d5 + 1) + " 集…");
        if (window._currentEpisodeInfo) {
          window._currentEpisodeInfo.episodeIndex = _0x3a43d5;
        }
        if (typeof window.pwAddToHistory === "function" && _0x2bc41f.playlistInfo) {
          const _0x2df39f = _0x2bc41f.playlistInfo.playlist[_0x3a43d5];
          const _0x4b1d9d = _0x2bc41f.playlistInfo.seriesTitle || window._currentEpisodeInfo?.seriesTitle || "";
          var _0x362990 = typeof window.__pwExtractTagsFromEpisodeInfo === "function" ? window.__pwExtractTagsFromEpisodeInfo({
            playlistInfo: _0x2bc41f.playlistInfo
          }, _0x2df39f) : {};
          window.pwAddToHistory(Object.assign({
            title: _0x2df39f?.title || window.currentVideoTitle || "",
            videoUrl: _0x2df39f?.url || "",
            videoSource: window._mpvVideoSource || "emby-mpv",
            canResume: true,
            isEpisode: true,
            playlistInfo: _0x2bc41f.playlistInfo,
            seriesId: window._currentEpisodeInfo?.seriesId || null,
            seasonId: window._currentEpisodeInfo?.seasonId || null,
            seriesTitle: _0x4b1d9d,
            episodeIndex: _0x3a43d5,
            totalEpisodes: _0x2bc41f.playlistInfo.playlist.length,
            currentTime: 0,
            progress: 0,
            embyServerUrl: _0x2bc41f.playlistInfo?.serverUrl || null,
            compatMode: window._currentServerCompatMode || window._currentServerFlavor || null,
            tmdbId: _0x2bc41f.playlistInfo?.tmdbId || null
          }, _0x362990));
          console.log("[MPV控制器] ✓ 切集历史已更新，第", _0x3a43d5 + 1, "集");
        }
      } else {
        _0x2837db(_0x802f96.error || "切换失败");
      }
    } catch (_0x23028e) {
      console.error("[MPV控制器] 切换集数失败:", _0x23028e);
    }
  }
  async function _0x3dc3c4() {
    try {
      await _0x1f0049.invoke("mpv-close");
      _0x4004ef();
    } catch (_0x2568a1) {
      console.error("[MPV控制器] 关闭MPV失败:", _0x2568a1);
    }
  }
  function _0x50db68() {
    const _0x1d9a5f = _0xf7ab1f.capsuleMini;
    _0x1d9a5f.addEventListener("mousedown", _0x5d8e22 => {
      if (_0x5d8e22.target.closest(".mpv-mini-btn")) {
        return;
      }
      _0x2bc41f.isDragging = true;
      _0x1d9a5f.classList.add("dragging");
      const _0x183d91 = _0xf7ab1f.controller.getBoundingClientRect();
      _0x2bc41f.dragOffset = {
        x: _0x5d8e22.clientX - _0x183d91.left,
        y: _0x5d8e22.clientY - _0x183d91.top
      };
      _0x5d8e22.preventDefault();
    });
    document.addEventListener("mousemove", _0x16f82c => {
      if (!_0x2bc41f.isDragging) {
        return;
      }
      const _0x1f36f7 = _0x16f82c.clientX - _0x2bc41f.dragOffset.x;
      const _0x2d6b0a = _0x16f82c.clientY - _0x2bc41f.dragOffset.y;
      _0xf7ab1f.controller.style.left = _0x1f36f7 + "px";
      _0xf7ab1f.controller.style.bottom = "auto";
      _0xf7ab1f.controller.style.top = _0x2d6b0a + "px";
      _0xf7ab1f.controller.style.transform = "none";
      _0x2bc41f.position = {
        x: _0x1f36f7,
        y: _0x2d6b0a
      };
    });
    document.addEventListener("mouseup", () => {
      if (_0x2bc41f.isDragging) {
        _0x2bc41f.isDragging = false;
        _0xf7ab1f.capsuleMini.classList.remove("dragging");
        _0x5268fa();
      }
    });
  }
  function _0x544049() {
    _0xf7ab1f.controller.addEventListener("click", _0x28be12 => {
      const _0x2f9f2b = _0x28be12.target.closest("[data-action]")?.dataset.action;
      if (!_0x2f9f2b) {
        return;
      }
      switch (_0x2f9f2b) {
        case "expand":
          _0x1a75db();
          break;
        case "collapse":
          _0x1a75db();
          break;
        case "toggle-theme":
          _0xf5b997();
          break;
        case "toggle-play":
          _0x5e33c5();
          break;
        case "prev":
          _0x39f98d();
          break;
        case "next":
          _0x53a9d7();
          break;
        case "seek-back":
          _0x359c8b();
          break;
        case "seek-forward":
          _0x4c5dc6();
          break;
        case "close":
          _0x3dc3c4();
          break;
      }
    });
    _0xf7ab1f.progressTrack.addEventListener("click", async _0x352470 => {
      const _0x1053ec = _0xf7ab1f.progressTrack.getBoundingClientRect();
      const _0x2a700b = (_0x352470.clientX - _0x1053ec.left) / _0x1053ec.width;
      const _0x2212bc = _0x2a700b * _0x2bc41f.duration;
      try {
        await _0x1f0049.invoke("mpv-seek", _0x2212bc, "absolute");
      } catch (_0x5ef8b1) {}
    });
    document.addEventListener("mousemove", () => {
      if (_0x2bc41f.isActive) {
        _0x29dabf();
      }
    });
    _0xf7ab1f.controller.addEventListener("mouseenter", () => {
      if (_0x2bc41f.hideTimer) {
        clearTimeout(_0x2bc41f.hideTimer);
      }
    });
    _0xf7ab1f.controller.addEventListener("mouseleave", () => {
      _0x5268fa();
    });
    _0x50db68();
  }
  function _0x111451() {
    let _0x23487d = null;
    let _0x36dae1 = null;
    _0x1f0049.on("mpv-progress-update", (_0x480f56, _0x3dc27e) => {
      _0x708681(_0x3dc27e.position, _0x3dc27e.duration, _0x3dc27e.paused);
      if (!_0x2bc41f.isActive) {
        return;
      }
      _0x1a6939(_0x3dc27e.position, _0x3dc27e.duration);
      try {
        const _0x9af772 = _0x3dc27e.paused;
        if (_0x23487d !== null && _0x23487d !== _0x9af772) {
          if (_0x9af772) {
            if (window._aiPredictive && window._aiPredictive.recordPauseEvent) {
              window._aiPredictive.recordPauseEvent();
              console.log("[AI记录-MPV] 暂停事件已记录");
            }
          } else {
            if (window._aiPredictive && window._aiPredictive.recordPlayEvent) {
              window._aiPredictive.recordPlayEvent();
            }
            if (window._aiImplicit && window._aiImplicit.recordWatchingTime) {
              window._aiImplicit.recordWatchingTime();
            }
            console.log("[AI记录-MPV] 播放事件已记录");
          }
        }
        if (_0x36dae1 === null && !_0x9af772) {
          _0x36dae1 = Date.now();
        }
        _0x23487d = _0x9af772;
      } catch (_0x3cf46e) {
        console.warn("[AI记录-MPV] 状态记录失败:", _0x3cf46e);
      }
      _0x2bc41f.isPaused = _0x3dc27e.paused;
      _0x44ede9();
      if (_0x3dc27e.playlistInfo && _0x3dc27e.playlistInfo.playlist && _0x3dc27e.playlistInfo.playlist.length > 0) {
        if (_0x2bc41f.playlistInfo && _0x2bc41f.playlistInfo.seriesTitle && !_0x3dc27e.playlistInfo.seriesTitle) {
          _0x3dc27e.playlistInfo.seriesTitle = _0x2bc41f.playlistInfo.seriesTitle;
        }
        _0x2bc41f.playlistInfo = _0x3dc27e.playlistInfo;
        _0x2bc41f.currentIndex = _0x3dc27e.playlistInfo.currentIndex;
        _0x2bc41f.isEpisode = _0x3dc27e.playlistInfo.isEpisode;
      }
    });
    _0x1f0049.on("mpv-load-failed", (_0x654348, _0x433dc2) => {
      if (_0x433dc2 && _0x433dc2.phase === "start") {
        console.warn("[MPV控制器] 起播失败(归因由播放事务返回值承担):", _0x433dc2.error);
        return;
      }
      const _0x4a6c8c = _0x433dc2 && _0x433dc2.error ? String(_0x433dc2.error) : "视频源连接失败";
      const _0x52b489 = /^播放中断/.test(_0x4a6c8c) ? _0x4a6c8c : "播放中断: " + _0x4a6c8c;
      try {
        if (window._showToast) {
          window._showToast(_0x52b489, "⚠️");
        }
      } catch (_0x152aa2) {}
      console.warn("[MPV控制器] 播放失败:", _0x4a6c8c);
    });
    _0x1f0049.on("mpv-playback-finished", (_0x1baf2e, _0x54b500) => {
      const _0x2f2166 = _0x54b500 && _0x54b500.reason;
      if (_0x2f2166 !== "eof") {
        return;
      }
      try {
        if (window._aiImplicit && window._aiImplicit.recordCompletionRate) {
          const _0x150e20 = window.currentVideoTitle || "";
          const _0x28b4df = window._currentVideoGenre || null;
          window._aiImplicit.recordCompletionRate(_0x150e20, _0x28b4df, 100);
        }
        if (window._aiImplicit && window._aiImplicit.recordSessionLength && _0x2bc41f.duration) {
          window._aiImplicit.recordSessionLength(Math.round(_0x2bc41f.duration / 60));
        }
        _0x36dae1 = null;
        _0x23487d = null;
        console.log("[AI记录-MPV] 播放完成事件已记录");
        if (window._mpvEmbySync) {
          var _0x4b00f2 = window._mpvEmbySync;
          var _0x262aed = window.PolarisEmbySessionLifecycle;
          var _0x57a771 = null;
          try {
            var _0xffa53f = _0x54b500 && _0x54b500.playlistInfo;
            var _0x6308f4 = Number(_0x54b500 && _0x54b500.currentIndex);
            var _0xcd68c2 = _0xffa53f && Array.isArray(_0xffa53f.playlist) ? _0xffa53f.playlist[_0x6308f4] : null;
            _0x57a771 = _0xcd68c2 && (_0xcd68c2.embyId || _0xcd68c2.embyItemId) || null;
          } catch (_0x4c7795) {}
          var _0x2eaa6e = !_0x57a771 || !_0x4b00f2.itemId || String(_0x57a771) === String(_0x4b00f2.itemId);
          if (_0x2eaa6e && _0x262aed && typeof _0x262aed.stop === "function") {
            _0x262aed.stop(_0x4b00f2, {
              reason: "eof",
              detach: true
            }).then(function () {
              try {
                if (window.LibContinueWatching && window.LibContinueWatching.scheduleRefresh) {
                  window.LibContinueWatching.scheduleRefresh(2000);
                }
              } catch (_0x1f416a) {}
            });
          } else if (!_0x2eaa6e) {
            console.log("[EMBY-SESSION] 忽略陈旧 EOF：当前会话已切换到新条目");
          }
        }
      } catch (_0x36ca9c) {
        console.warn("[AI记录-MPV] 完成事件记录失败:", _0x36ca9c);
      }
    });
    _0x1f0049.on("mpv-episode-changed", (_0x4f4003, _0x5e9921) => {
      if (_0x5e9921 && _0x5e9921.playlistInfo && _0x5e9921.playlistInfo.cloudType) {
        window._cloudPlaySessionId = (window._cloudPlaySessionId || 0) + 1;
      }
      _0x2bc41f._pendingEpisodeIdx = null;
      _0x2bc41f.currentIndex = _0x5e9921.currentIndex;
      if (_0x5e9921.playlistInfo) {
        _0x2bc41f.playlistInfo = _0x5e9921.playlistInfo;
      }
      _0x240dfd();
      if (window._currentEpisodeInfo) {
        window._currentEpisodeInfo.episodeIndex = _0x5e9921.currentIndex;
        if (_0x5e9921.playlistInfo) {
          window._currentEpisodeInfo.playlistInfo = _0x5e9921.playlistInfo;
        }
      }
      if (typeof window.pwAddToHistory === "function" && _0x5e9921.playlistInfo) {
        const _0x12c85d = _0x5e9921.playlistInfo.playlist[_0x5e9921.currentIndex];
        const _0x6b629f = _0x5e9921.playlistInfo.seriesTitle || window._currentEpisodeInfo?.seriesTitle || "";
        const _0x17a665 = {
          title: _0x12c85d?.title || window.currentVideoTitle || "",
          videoSource: window._mpvVideoSource || "emby-mpv",
          videoUrl: _0x12c85d?.url || "",
          canResume: true,
          isEpisode: _0x5e9921.playlistInfo.isEpisode,
          episodeIndex: _0x5e9921.currentIndex,
          playlistInfo: _0x5e9921.playlistInfo,
          seriesId: window._currentEpisodeInfo?.seriesId || null,
          seasonId: window._currentEpisodeInfo?.seasonId || null,
          seriesTitle: _0x6b629f,
          totalEpisodes: _0x5e9921.playlistInfo.playlist.length,
          currentTime: _0x2bc41f.currentTime || 0,
          duration: Math.round((_0x2bc41f.duration || 0) / 60),
          progress: _0x2bc41f.duration > 0 ? Math.round(_0x2bc41f.currentTime / _0x2bc41f.duration * 100) : 0
        };
        if (_0x12c85d && _0x12c85d.embyItemId) {
          _0x17a665.embyItemId = _0x12c85d.embyItemId;
        }
        _0x17a665.embyServerUrl = _0x5e9921.playlistInfo.serverUrl || null;
        _0x17a665.tmdbId = _0x5e9921.playlistInfo?.tmdbId || null;
        var _0x4f92e6 = typeof window.__pwExtractTagsFromEpisodeInfo === "function" ? window.__pwExtractTagsFromEpisodeInfo({
          playlistInfo: _0x5e9921.playlistInfo
        }, _0x12c85d) : {};
        window.pwAddToHistory(Object.assign(_0x17a665, _0x4f92e6));
        console.log("[MPV控制器] ✓ 切换集数后已更新继续观看，第", _0x5e9921.currentIndex + 1, "/", _0x5e9921.playlistInfo.playlist.length, "集");
      }
    });
    async function _0x2b0644(_0x36c522) {
      let _0x3c9d46 = null;
      try {
        const _0x1dc378 = await _0x1f0049.invoke("mpv-get-playlist-info");
        _0x3c9d46 = _0x1dc378 && _0x1dc378.success && _0x1dc378.playlistInfo || null;
      } catch (_0x176ab6) {
        _0x3c9d46 = null;
      }
      return _0x36c522.map(function (_0x44ad9d) {
        if (typeof _0x44ad9d !== "number" || Number.isNaN(_0x44ad9d)) {
          return "";
        }
        try {
          if (_0x3c9d46 && typeof window.cbFolderSeasonShownNum === "function") {
            return window.cbFolderSeasonShownNum(_0x3c9d46, _0x44ad9d);
          }
        } catch (_0x2f7078) {}
        return _0x44ad9d + 1;
      });
    }
    _0x1f0049.on("mpv-episode-switch-pending", (_0x2569bd, _0x97e3aa) => {
      if (!_0x97e3aa) {
        return;
      }
      var _0x30c3b8 = parseInt(_0x97e3aa.pendingIndex, 10);
      if (Number.isNaN(_0x30c3b8)) {
        return;
      }
      _0x2bc41f._pendingEpisodeIdx = _0x30c3b8;
      _0x2b0644([_0x30c3b8]).then(function (_0x27154c) {
        try {
          _0x2837db("正在切换到第 " + _0x27154c[0] + " 集…");
        } catch (_0xfc760a) {}
      });
    });
    _0x1f0049.on("mpv-episode-switch-failed", (_0x2b74aa, _0x54ee0f) => {
      if (!_0x54ee0f) {
        return;
      }
      _0x2bc41f._pendingEpisodeIdx = null;
      var _0x3e7868 = parseInt(_0x54ee0f.attemptedIndex, 10);
      _0x2b0644([_0x3e7868, _0x54ee0f.committedIndex || 0]).then(function (_0x2736cd) {
        var _0x2367a5 = _0x2736cd[0];
        var _0x59d8f6 = _0x54ee0f.phase === "closed" ? "第 " + _0x2367a5 + " 集长时间无法打开，已关闭播放器" : _0x54ee0f.phase === "load" ? "第 " + _0x2367a5 + " 集无法打开：" + (_0x54ee0f.reason || "未知") : "切集失败：" + (_0x54ee0f.reason || "未知") + "，已回到第 " + _0x2736cd[1] + " 集";
        try {
          _0x2837db(_0x59d8f6);
        } catch (_0x4bf9e9) {}
      });
      try {
        _0x240dfd();
      } catch (_0x55f0ef) {}
    });
    _0x1f0049.on("mpv-event", (_0x461618, _0x22c6e4) => {
      if (_0x22c6e4.type === "exit") {
        _0x4004ef();
      }
    });
  }
  window.MpvController = {
    activate: _0x13ecbe,
    deactivate: _0x4004ef,
    show: _0x29dabf,
    hide: _0x4763ba,
    isActive: () => _0x2bc41f.isActive,
    getState: () => _0x2bc41f
  };
  _0x544049();
  _0x111451();
  console.log("[MPV控制器] ✓ 悬浮控制器模块已初始化");
})();