/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/core/08-cloud-feature.js
 * 全局导出: API_BASE, __pwBuildMpvEpisodeThumbUrl, PLAYER_CONFIG, _playerConfigReady, _playerConfigLoaded, _polarisKeyRetryStarted, polarisReloadRechargePlans, polarisRerenderRechargePlans, _deviceBlocked, _blockReason, _firstLaunchVerifyStarted, _isTemporaryBlock, _retryVerification, checkBlacklist
 * IPC 命令: tmdb_set_budget, mpv-set-tmdb-config, get-app-version, proxy-get-url, proxy-preheat, proxy-cancel-url, proxy-clear-url, proxy-cache-status, proxy-get-stats, proxy-clear-all, cache-set-proxy-enabled, cache-get-settings, mpv-get-property, get-video-audio-tracks
 * DOM 锚点: #vipAlertBackdrop, #vipAlertText, #vipAlertTitle, #vipAlertIcon, #vipAlertBtn, #vipRechargeOptions, #v10-plan-error, #v10-carousel-track, #device-blocked-overlay, #license-overlay, #license-status-dot, #license-status-text, #license-title, #license-message
 * 中文文案: 激活成功, 提示, [配置] ✓ PLAYER_CONFIG已加载, tmdb_api_key:, 已配置, 未配置, [配置] 获取播放器配置失败（超时或网络错误），使用默认值, [配置] ✓ 套餐价格已加载, 共, 个套餐, [配置] 获取套餐价格失败, 一次付清 · 无续费, 约 ¥, /月
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  const _0x4f493a = function () {
    return false;
  };
  try {
    Object.defineProperty(window, "polarisIsDetailPreloadEnabled", {
      value: _0x4f493a,
      writable: false,
      configurable: false
    });
  } catch (_0x3352a4) {}
  try {
    localStorage.setItem("cinema_detail_preload_enabled", "0");
    localStorage.setItem("cinema_detail_preload_migr_v2", "1");
  } catch (_0x25ac46) {}
  document.addEventListener("keydown", _0x11fdef => {
    if (_0x11fdef.key === "F12" || _0x11fdef.ctrlKey && _0x11fdef.shiftKey && (_0x11fdef.key === "I" || _0x11fdef.key === "J" || _0x11fdef.key === "C")) {
      _0x11fdef.preventDefault();
      _0x11fdef.stopPropagation();
    }
  }, true);
  function _0x3c91e2(_0x1f9448, _0x19f2fc = "error") {
    const _0x46432b = document.getElementById("vipAlertBackdrop");
    const _0x37d7aa = document.getElementById("vipAlertText");
    const _0x1c7898 = document.getElementById("vipAlertTitle");
    const _0x5bec35 = document.getElementById("vipAlertIcon");
    const _0x485752 = document.getElementById("vipAlertBtn");
    if (_0x46432b && _0x37d7aa && _0x5bec35) {
      _0x37d7aa.textContent = _0x1f9448;
      _0x5bec35.className = "vip-modal-icon";
      _0x485752.className = "vip-modal-btn";
      if (_0x19f2fc === "success") {
        _0x5bec35.classList.add("success");
        const _0x43c909 = "<svg viewBox=\"0 0 24 24\"><path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z\"/></svg>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeVipModalIconSuccess || !window.PolarisSolid.routeVipModalIconSuccess(_0x5bec35)) {
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5bec35, _0x43c909, "set", "I_CLOUD_FEATURE")) {
            _0x5bec35.innerHTML = _0x43c909;
          }
        }
        _0x1c7898.textContent = "激活成功";
        _0x485752.classList.add("gold");
      } else {
        _0x5bec35.classList.add("error");
        const _0x51243e = "<svg viewBox=\"0 0 24 24\"><path d=\"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z\"/></svg>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeVipModalIconError || !window.PolarisSolid.routeVipModalIconError(_0x5bec35)) {
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5bec35, _0x51243e, "set", "I_CLOUD_FEATURE")) {
            _0x5bec35.innerHTML = _0x51243e;
          }
        }
        _0x1c7898.textContent = "提示";
      }
      _0x46432b.classList.add("show");
    }
  }
  const _0x2aac7d = "https://myvideoplayer.icu";
  window.API_BASE = _0x2aac7d;
  window.__pwBuildMpvEpisodeThumbUrl = window.__pwBuildMpvEpisodeThumbUrl || function (_0x44cd65, _0x3385d8, _0x23aef6, _0x27dd4a, _0x2b8122) {
    try {
      _0x23aef6 = _0x23aef6 || {};
      var _0x489e31 = Number(_0x2b8122) > 0 ? Math.round(Number(_0x2b8122)) : 400;
      var _0x22ec37 = {
        url: _0x44cd65,
        accessToken: _0x3385d8
      };
      function _0x27958f(_0xa180fe) {
        if (window.__emosImgTagSuffix) {
          return window.__emosImgTagSuffix(_0x22ec37, _0xa180fe || "");
        } else if (_0xa180fe) {
          return "&tag=" + encodeURIComponent(_0xa180fe);
        } else {
          return "";
        }
      }
      var _0x4a8e89 = window._pxImgUrl || function (_0x4afa16) {
        return _0x4afa16;
      };
      if (!_0x44cd65 || !_0x3385d8) {
        return "";
      }
      if (_0x23aef6.Id && _0x23aef6.ImageTags && _0x23aef6.ImageTags.Primary) {
        return _0x4a8e89(_0x44cd65 + "/Items/" + _0x23aef6.Id + "/Images/Primary?maxWidth=" + _0x489e31 + "&api_key=" + _0x3385d8 + _0x27958f(_0x23aef6.ImageTags.Primary));
      }
      if (_0x23aef6.Id && _0x23aef6.ImageTags && _0x23aef6.ImageTags.Thumb) {
        return _0x4a8e89(_0x44cd65 + "/Items/" + _0x23aef6.Id + "/Images/Thumb?maxWidth=" + _0x489e31 + "&api_key=" + _0x3385d8 + _0x27958f(_0x23aef6.ImageTags.Thumb));
      }
      var _0x4e5902 = _0x23aef6.SeriesId || _0x27dd4a || "";
      if (_0x4e5902 && _0x23aef6.SeriesThumbImageTag) {
        return _0x4a8e89(_0x44cd65 + "/Items/" + _0x4e5902 + "/Images/Thumb?maxWidth=" + _0x489e31 + "&api_key=" + _0x3385d8 + _0x27958f(_0x23aef6.SeriesThumbImageTag));
      }
      if (_0x4e5902 && _0x23aef6.ParentBackdropImageTags && _0x23aef6.ParentBackdropImageTags.length) {
        return _0x4a8e89(_0x44cd65 + "/Items/" + _0x4e5902 + "/Images/Backdrop?maxWidth=" + _0x489e31 + "&api_key=" + _0x3385d8 + _0x27958f(_0x23aef6.ParentBackdropImageTags[0]));
      }
      if (_0x23aef6.Id && _0x23aef6.BackdropImageTags && _0x23aef6.BackdropImageTags.length) {
        return _0x4a8e89(_0x44cd65 + "/Items/" + _0x23aef6.Id + "/Images/Backdrop?maxWidth=" + _0x489e31 + "&api_key=" + _0x3385d8 + _0x27958f(_0x23aef6.BackdropImageTags[0]));
      }
      if (_0x4e5902 && _0x23aef6.SeriesPrimaryImageTag) {
        return _0x4a8e89(_0x44cd65 + "/Items/" + _0x4e5902 + "/Images/Primary?maxWidth=" + _0x489e31 + "&api_key=" + _0x3385d8 + _0x27958f(_0x23aef6.SeriesPrimaryImageTag));
      }
      if (_0x4e5902) {
        return _0x4a8e89(_0x44cd65 + "/Items/" + _0x4e5902 + "/Images/Primary?maxWidth=" + _0x489e31 + "&api_key=" + _0x3385d8);
      }
      if (_0x23aef6.Id) {
        return _0x4a8e89(_0x44cd65 + "/Items/" + _0x23aef6.Id + "/Images/Primary?maxWidth=" + _0x489e31 + "&api_key=" + _0x3385d8);
      }
    } catch (_0x3ee92) {}
    return "";
  };
  let _0x156bf0 = {
    payment_links: [],
    recharge_plans: [],
    notice_config: null,
    feature_toggles: {},
    hero_movies: [],
    hot_recommendations: [],
    hot_keywords: [],
    tmdb_api_key: function () {
      try {
        return localStorage.getItem("polaris_tmdb_api_key_v1") || "";
      } catch (_0x2aa2a7) {
        return "";
      }
    }(),
    libraryCore: {
      enabled: true,
      homeUseLibrary: true,
      fallbackToLegacy: true,
      quickScanMaxDirs: 96,
      forceScanMaxDirs: 480,
      maxDepth: 64,
      maxChildren: 800,
      identifyConcurrency: 0,
      maxIdentifyPerRun: 72,
      forceIdentifyPerRun: 180,
      homeLimit: 96,
      homeReadLimit: 6000,
      pendingQueueReadLimit: 4000,
      directoryFreshMs: 1800000,
      partialBatchDelayMs: 260,
      maxPartialPasses: 1000,
      netRetryMs: 300000,
      parameterizedScrapeContext: true,
      crossModuleSeasonPack: true,
      viewportDrivenLibWall: true,
      stableGroupingOnIdentify: true,
      stableQueryOrderTieBreak: true,
      folderPickerEnabled: true,
      folderPickerWhitelist: true,
      webdavDeepList: true,
      webdavDeepListMaxEntries: 20000,
      cloudSoftRetryMs: 30000
    }
  };
  window.PLAYER_CONFIG = _0x156bf0;
  window.PLAYER_CONFIG.scraping = window.PLAYER_CONFIG.scraping || {
    enabled: true,
    debug: false,
    nfo: {
      enabled: true
    },
    anitomy: {
      enabled: true
    },
    wordsMatcher: {
      enabled: true,
      subscribeUrls: [],
      cacheTtlMs: 604800000
    },
    bangumi: {
      enabled: true,
      endpoint: "https://api.bgm.tv",
      userAgent: "PolarisPlayer/1.0 (https://myvideoplayer.icu)",
      rateLimitMs: 1100,
      cacheTtlMs: 604800000
    },
    cascade: {
      enabled: false,
      accept: 0.85,
      reject: 0.4,
      shortQueryPenalty: false
    },
    aiArbiter: {
      enabled: true,
      timeoutMs: 9000,
      proOnly: true,
      minConfidence: 0.85,
      maxCandidates: 8,
      jsonMode: true,
      cacheTtlMs: 2592000000,
      negativeCacheTtlMs: 43200000,
      promptVersion: 2
    },
    tmdbDetails: {
      ttlMs: 604800000
    },
    tmdbBudget: {
      rps: 15,
      burst: 30,
      maxInFlight: 8,
      cooldown429Ms: 3000
    },
    neighbor: {
      enabled: true,
      majorityRatio: 0.6,
      strongRatio: 0.8,
      minVideosForMajority: 3
    },
    cjkDice: {
      enabled: true
    },
    popularity: {
      enabled: false,
      tieBreaker: true
    },
    sequelDisambig: {
      enabled: true
    },
    originalLang: {
      enabled: true
    },
    animeMap: {
      enabled: true,
      fribbUrl: "https://raw.githubusercontent.com/Fribb/anime-lists/master/anime-list-mini.json",
      fribbFallbackUrl: "https://cdn.jsdelivr.net/gh/Fribb/anime-lists@master/anime-list-mini.json",
      cacheTtlMs: 2592000000
    },
    manami: {
      enabled: true,
      timeoutMs: 1200,
      ttlMs: 2592000000
    },
    anidbTitles: {
      enabled: true,
      timeoutMs: 1200
    },
    xem: {
      enabled: true,
      timeoutMs: 900,
      ttlMs: 604800000
    },
    animeResolver: {
      enabled: true,
      timeoutMs: 1200,
      maxCandidates: 6,
      aggressive: false
    },
    qualityTags: {
      enabled: true
    },
    userCorrections: {
      enabled: true
    },
    syncRest: {
      enabled: true,
      mode: "rest",
      endpoint: ""
    },
    fieldMerge: {
      enabled: true
    },
    manualIdentify: {
      enabled: true
    },
    episodeDebug: {
      enabled: true,
      hotkey: "ctrl+shift+m"
    }
  };
  try {
    if (window.__TAURI__ && window.__TAURI__.core && typeof window.__TAURI__.core.invoke === "function") {
      const _0x3cb08f = window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.tmdbBudget || {};
      window.__TAURI__.core.invoke("tmdb_set_budget", {
        rps: Number(_0x3cb08f.rps) > 0 ? Number(_0x3cb08f.rps) : 15,
        burst: Number(_0x3cb08f.burst) > 0 ? Number(_0x3cb08f.burst) : 30,
        maxInflight: Number(_0x3cb08f.maxInFlight) > 0 ? Number(_0x3cb08f.maxInFlight) : 8,
        cooldownMs: Number(_0x3cb08f.cooldown429Ms) > 0 ? Number(_0x3cb08f.cooldown429Ms) : 3000
      }).catch(function () {});
    }
  } catch (_0x27406e) {}
  let _0x37fcd9 = null;
  const _0x7fcb86 = new Promise(_0x13f991 => {
    _0x37fcd9 = _0x13f991;
  });
  window._playerConfigReady = _0x7fcb86;
  window._playerConfigLoaded = false;
  setTimeout(function _0xf225d8() {
    if (window._playerConfigLoaded) {
      return;
    }
    try {
      if (!_0x156bf0 || !_0x156bf0.tmdb_api_key) {
        var _0x381b86 = "";
        try {
          _0x381b86 = localStorage.getItem("polaris_tmdb_api_key_v1") || "";
        } catch (_0xff07d) {}
        if (_0x381b86) {
          _0x156bf0.tmdb_api_key = _0x381b86;
          window.PLAYER_CONFIG = _0x156bf0;
        }
      }
    } catch (_0x22ec9c) {}
    if (_0x37fcd9) {
      _0x37fcd9();
    }
  }, 8000);
  async function _0x2accc1() {
    try {
      const _0x2d67e8 = await _0x5d1242(_0x2aac7d + "/api/settings/player_config", {
        cache: "no-store",
        headers: {
          Accept: "application/json, text/plain, */*"
        }
      }, {
        timeoutMs: 5000,
        retries: 2,
        retryDelayMs: 600,
        backoffFactor: 1.8
      });
      if (_0x2d67e8.ok) {
        const _0x5372a7 = await _0x2d67e8.json();
        if (_0x5372a7) {
          _0x156bf0 = {
            ..._0x156bf0,
            ..._0x5372a7
          };
          window.PLAYER_CONFIG = _0x156bf0;
          try {
            if (_0x156bf0.tmdb_api_key) {
              localStorage.setItem("polaris_tmdb_api_key_v1", String(_0x156bf0.tmdb_api_key));
            }
          } catch (_0xd5aca0) {}
          console.log("[配置] ✓ PLAYER_CONFIG已加载, tmdb_api_key:", _0x156bf0.tmdb_api_key ? "已配置" : "未配置");
          _0x545bac();
        }
      }
    } catch (_0x3e308c) {
      console.log("[配置] 获取播放器配置失败（超时或网络错误），使用默认值");
    }
    await _0x4ccd4e();
    window._playerConfigLoaded = true;
    if (window.ipcRenderer) {
      window.ipcRenderer.invoke("mpv-set-tmdb-config", {
        apiKey: _0x156bf0 && _0x156bf0.tmdb_api_key || "",
        apiBase: window.TMDB_CONFIG ? window.TMDB_CONFIG.proxy.api : "https://tmdb.myvideoplayer.icu/api/3",
        imgBase: window.TMDB_CONFIG ? window.TMDB_CONFIG.proxy.img : "https://img.myvideoplayer.icu/image/t/p"
      });
    }
    if (_0x37fcd9) {
      _0x37fcd9();
    }
    try {
      if ((!_0x156bf0 || !_0x156bf0.tmdb_api_key) && !window._polarisKeyRetryStarted) {
        window._polarisKeyRetryStarted = true;
        var _0x4f04cd = 0;
        var _0x33ebaa = 10;
        var _0x4df40a = 15000;
        var _0x6788a8 = null;
        async function _0x2e1742() {
          if (_0x156bf0 && _0x156bf0.tmdb_api_key) {
            return true;
          }
          try {
            var _0x359a3b = await _0x5d1242(_0x2aac7d + "/api/settings/player_config", {
              cache: "no-store",
              headers: {
                Accept: "application/json, text/plain, */*"
              }
            }, {
              timeoutMs: 5000,
              retries: 1,
              retryDelayMs: 600,
              backoffFactor: 1.8
            });
            if (_0x359a3b && _0x359a3b.ok) {
              var _0x17ae9e = await _0x359a3b.json();
              if (_0x17ae9e && _0x17ae9e.tmdb_api_key) {
                _0x156bf0 = {
                  ..._0x156bf0,
                  ..._0x17ae9e
                };
                window.PLAYER_CONFIG = _0x156bf0;
                try {
                  localStorage.setItem("polaris_tmdb_api_key_v1", String(_0x17ae9e.tmdb_api_key));
                } catch (_0x576781) {}
                try {
                  window.dispatchEvent(new CustomEvent("polaris-tmdb-key-ready"));
                } catch (_0xde10a2) {}
                if (_0x6788a8) {
                  try {
                    window.removeEventListener("online", _0x6788a8);
                  } catch (_0x57ee4e) {}
                  _0x6788a8 = null;
                }
                return true;
              }
            }
          } catch (_0x114b2c) {}
          return false;
        }
        async function _0x30a2fd() {
          if (await _0x2e1742()) {
            return;
          }
          _0x4f04cd++;
          if (_0x4f04cd < _0x33ebaa) {
            setTimeout(_0x30a2fd, _0x4df40a);
          }
        }
        _0x6788a8 = function () {
          _0x2e1742();
        };
        try {
          window.addEventListener("online", _0x6788a8);
        } catch (_0x587927) {}
        setTimeout(_0x30a2fd, _0x4df40a);
      }
    } catch (_0xfe846b) {}
  }
  setTimeout(function () {
    try {
      if (!window._playerConfigLoaded) {
        _0x2accc1();
      }
    } catch (_0x4120c6) {}
  }, 0);
  function _0x545bac() {
    const _0x3b0c5e = document.getElementById("vipRechargeOptions");
    if (!_0x3b0c5e || !_0x156bf0.payment_links || _0x156bf0.payment_links.length === 0) {
      return;
    }
    const _0x2e7e60 = _0x156bf0.payment_links.map(_0x491105 => {
      const _0x30545b = _0x491105.highlight;
      const _0x153a77 = _0x30545b ? "text-decoration:none; justify-content:center; background:rgba(212,175,55,0.15); color:#F1D78A; font-weight:700;" : "text-decoration:none; justify-content:center; background:rgba(255,255,255,0.05);";
      return "<a href=\"" + _0x491105.url + "\" target=\"_blank\" class=\"ios-sheet-item vip-recharge-link\" style=\"" + _0x153a77 + "\">" + _0x491105.label + "</a>";
    }).join("");
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3b0c5e, _0x2e7e60, "set", "I_CLOUD_FEATURE")) {
      _0x3b0c5e.innerHTML = _0x2e7e60;
    }
    _0x1bbb27();
  }
  function _0x1bbb27() {
    document.querySelectorAll("#vipRechargeOptions a.vip-recharge-link").forEach(_0x4c5557 => {
      _0x4c5557.onclick = null;
      _0x4c5557.addEventListener("click", _0x4cbdc8);
    });
  }
  function _0x4cbdc8(_0x414eee) {
    _0x414eee.preventDefault();
    _0x414eee.stopPropagation();
    const _0x5c4a01 = this.getAttribute("href");
    if (_0x5c4a01) {
      if (window.electronAPI && window.electronAPI.openExternal) {
        window.electronAPI.openExternal(_0x5c4a01);
      } else if (window.require) {
        try {
          const {
            shell: _0x9f3fa3
          } = window.require("electron");
          _0x9f3fa3.openExternal(_0x5c4a01);
        } catch (_0x22e69b) {
          window.open(_0x5c4a01, "_blank");
        }
      } else {
        window.open(_0x5c4a01, "_blank");
      }
    }
  }
  async function _0x4ccd4e() {
    try {
      let _0x2d8c75 = await _0x5d1242("https://specific-gorilla-d3eiqjgc686773e.service.tcloudbase.com/api/api/settings/recharge_plans", {
        cache: "no-store",
        headers: {
          Accept: "application/json, text/plain, */*"
        }
      }, {
        timeoutMs: 5000,
        retries: 2,
        retryDelayMs: 600,
        backoffFactor: 1.8
      });
      if (!_0x2d8c75 || !_0x2d8c75.ok) {
        _0x2d8c75 = await _0x5d1242("https://myvideoplayer.icu/api/settings/recharge_plans", {
          cache: "no-store",
          headers: {
            Accept: "application/json, text/plain, */*"
          }
        }, {
          timeoutMs: 5000,
          retries: 2,
          retryDelayMs: 600,
          backoffFactor: 1.8
        });
      }
      if (_0x2d8c75.ok) {
        const _0x10d07f = await _0x2d8c75.json();
        if (_0x10d07f && _0x10d07f.success && Array.isArray(_0x10d07f.plans) && _0x10d07f.plans.length) {
          _0x156bf0.recharge_plans = _0x10d07f.plans;
          window.PLAYER_CONFIG = _0x156bf0;
          console.log("[配置] ✓ 套餐价格已加载, 共", _0x10d07f.plans.length, "个套餐");
          _0xa9b5a8();
          return true;
        }
      }
    } catch (_0x52923b) {
      console.log("[配置] 获取套餐价格失败");
    }
    _0xa9b5a8();
    return false;
  }
  window.polarisReloadRechargePlans = _0x4ccd4e;
  window.polarisRerenderRechargePlans = _0xa9b5a8;
  function _0xa9b5a8() {
    const _0x387178 = _0x156bf0.recharge_plans;
    const _0x6a1cb0 = document.getElementById("v10-plan-error");
    if (!_0x387178 || !Array.isArray(_0x387178) || _0x387178.length === 0) {
      if (_0x6a1cb0) {
        _0x6a1cb0.hidden = false;
      }
      if (window.CinemaV10 && typeof window.CinemaV10._updatePlanCta === "function") {
        window.CinemaV10._updatePlanCta();
      }
      return;
    }
    if (_0x6a1cb0) {
      _0x6a1cb0.hidden = true;
    }
    const _0x84583f = {
      month: 0,
      quarter: 1,
      year: 2,
      lifetime: 3
    };
    const _0x427e65 = document.getElementById("v10-carousel-track") || document.querySelector("#v10-recharge-store-view .v10-plan-carousel");
    if (!_0x427e65) {
      return;
    }
    const _0x2113e3 = _0x427e65.querySelectorAll(".v10-plan-card");
    _0x387178.forEach(function (_0x41ba63) {
      const _0x13a8bb = _0x84583f[_0x41ba63.plan_type];
      if (_0x13a8bb !== undefined && _0x2113e3[_0x13a8bb]) {
        const _0x10ef2f = _0x2113e3[_0x13a8bb].querySelector(".v10-plan-name");
        const _0x56ecb0 = _0x2113e3[_0x13a8bb].querySelector(".v10-plan-price");
        const _0xa98ae2 = _0x2113e3[_0x13a8bb].querySelector(".v10-plan-duration");
        if (_0x10ef2f && _0x41ba63.name) {
          if (_0x41ba63.plan_type === "lifetime") {
            if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x10ef2f, _0x41ba63.name, "set", "I_CLOUD_FEATURE")) {
              _0x10ef2f.innerHTML = _0x41ba63.name;
            }
          } else {
            _0x10ef2f.textContent = _0x41ba63.name;
          }
        }
        if (_0x56ecb0 && _0x41ba63.price) {
          var _0x219607 = String(_0x41ba63.price).trim();
          if (_0x219607 && !/^[¥￥$€£]/.test(_0x219607)) {
            _0x219607 = "¥" + _0x219607;
          }
          _0x56ecb0.textContent = _0x219607;
        }
        if (_0xa98ae2 && _0x41ba63.duration) {
          _0xa98ae2.textContent = _0x41ba63.duration;
        }
      }
    });
    function _0x556cbf(_0xfc4eba) {
      var _0x415e5d = String(_0xfc4eba == null ? "" : _0xfc4eba).replace(/[^\d.]/g, "");
      var _0x2a63d6 = parseFloat(_0x415e5d);
      if (isFinite(_0x2a63d6) && _0x2a63d6 > 0) {
        return _0x2a63d6;
      } else {
        return 0;
      }
    }
    var _0x4cecf1 = [];
    _0x387178.forEach(function (_0x2a1cc8) {
      var _0x563ecf = _0x84583f[_0x2a1cc8.plan_type];
      if (_0x563ecf === undefined || !_0x2113e3[_0x563ecf]) {
        return;
      }
      var _0x2e3863 = _0x556cbf(_0x2a1cc8.price);
      var _0x515247 = _0x556cbf(_0x2a1cc8.days);
      var _0x2d7a50 = _0x2113e3[_0x563ecf].querySelector(".v10-plan-unit");
      if (!_0x2e3863) {
        return;
      }
      var _0x125ef5 = _0x2a1cc8.plan_type === "lifetime";
      if (_0x2d7a50) {
        if (_0x125ef5) {
          _0x2d7a50.textContent = "一次付清 · 无续费";
        } else if (_0x515247 >= 28) {
          var _0x15a4aa = _0x2e3863 / (_0x515247 / 30);
          _0x2d7a50.textContent = "约 ¥" + Math.round(_0x15a4aa * 10) / 10 + "/月";
          _0x4cecf1.push({
            idx: _0x563ecf,
            monthly: _0x15a4aa
          });
        } else {
          _0x2d7a50.textContent = "";
        }
      }
    });
    for (var _0x42d96c = 0; _0x42d96c < _0x2113e3.length; _0x42d96c++) {
      var _0x26b1f1 = _0x2113e3[_0x42d96c].querySelector(".v10-plan-badge");
      if (_0x26b1f1) {
        _0x26b1f1.hidden = true;
        _0x26b1f1.textContent = "";
      }
    }
    if (_0x4cecf1.length > 1) {
      var _0x1f288d = _0x4cecf1.reduce(function (_0x3dad65, _0x294bb7) {
        if (_0x294bb7.monthly < _0x3dad65.monthly) {
          return _0x294bb7;
        } else {
          return _0x3dad65;
        }
      });
      var _0x5e2b7a = _0x2113e3[_0x1f288d.idx] && _0x2113e3[_0x1f288d.idx].querySelector(".v10-plan-badge");
      if (_0x5e2b7a) {
        _0x5e2b7a.textContent = "最超值";
        _0x5e2b7a.hidden = false;
      }
    }
    var _0x5b5137 = _0x84583f.lifetime;
    var _0x21da1d = _0x2113e3[_0x5b5137];
    if (_0x21da1d) {
      var _0x143bef = _0x21da1d.querySelector(".v10-plan-badge");
      var _0x5ba284 = !!(_0x21da1d.querySelector(".v10-plan-price") || {}).textContent;
      if (_0x143bef && _0x5ba284) {
        _0x143bef.textContent = "买断";
        _0x143bef.hidden = false;
      }
    }
    var _0x31d2ea = 0;
    for (var _0x5b568f = 0; _0x5b568f < _0x2113e3.length; _0x5b568f++) {
      var _0x2c6b43 = _0x2113e3[_0x5b568f].querySelector(".v10-plan-price");
      var _0x838db7 = !!_0x2c6b43 && !!String(_0x2c6b43.textContent || "").trim();
      _0x2113e3[_0x5b568f].style.display = _0x838db7 ? "" : "none";
      if (_0x838db7) {
        _0x31d2ea++;
      }
    }
    if (_0x6a1cb0) {
      _0x6a1cb0.hidden = _0x31d2ea > 0;
    }
    try {
      if (window.CinemaV10 && typeof window.CinemaV10._applyUpgradeMorph === "function") {
        window.CinemaV10._applyUpgradeMorph();
      }
      if (window.CinemaV10 && typeof window.CinemaV10._updatePlanCta === "function") {
        window.CinemaV10._updatePlanCta();
      }
    } catch (_0x8c88f3) {}
    console.log("[CinemaV10] ✓ 套餐价格已从后台同步更新, 可售档位", _0x31d2ea);
  }
  window._deviceBlocked = false;
  window._blockReason = "";
  const _0x234c8b = "cinema_device_blocked_v1";
  let _0x21673a = null;
  let _0x39a314 = 0;
  const _0x384836 = 10;
  const _0x39a846 = 3000;
  let _0xda0c5f = null;
  function _0x397b75() {
    try {
      if (_0xda0c5f) {
        clearInterval(_0xda0c5f);
        _0xda0c5f = null;
      }
      const _0x477521 = _0x2aac7d.startsWith("https") ? "wss:" : "ws:";
      const _0x19770c = _0x2aac7d.replace(/^https?:\/\//, "").replace(/\/+$/, "");
      const _0x118b68 = _0x477521 + "//" + _0x19770c + "/ws/realtime";
      console.log("[WebSocket] 正在连接实时推送服务:", _0x118b68);
      _0x21673a = new WebSocket(_0x118b68);
      _0x21673a.onopen = async () => {
        console.log("[WebSocket] ✓ 实时推送连接已建立");
        _0x39a314 = 0;
        try {
          const _0x1e9ba6 = await _0x1546b3.getId();
          const _0x394326 = window.currentUserId || localStorage.getItem("cinema_user_id") || null;
          _0x21673a.send(JSON.stringify({
            type: "register",
            device_id: _0x1e9ba6,
            user_id: _0x394326
          }));
          console.log("[WebSocket] 设备已注册:", _0x1e9ba6.substring(0, 16) + "...");
        } catch (_0x4fb101) {
          console.warn("[WebSocket] 设备注册失败:", _0x4fb101);
        }
      };
      _0x21673a.onmessage = _0x3f00e4 => {
        try {
          const _0x57690b = JSON.parse(_0x3f00e4.data);
          console.log("[WebSocket] 收到消息:", _0x57690b.type);
          if (_0x57690b.type === "blocked") {
            console.error("[WebSocket] 🔴 收到实时封禁通知:", _0x57690b.reason);
            try {
              localStorage.setItem(_0x234c8b, JSON.stringify({
                blocked: true,
                reason: _0x57690b.reason || "您的设备已被封禁",
                timestamp: Date.now()
              }));
            } catch (_0x2cc1aa) {}
            _0x5783c1(_0x57690b.reason || "您的设备已被封禁");
          }
          if (_0x57690b.type === "session_kicked") {
            console.warn("[WebSocket] 会话已被下线:", _0x57690b.reason);
            try {
              if (typeof CinemaV10 !== "undefined" && typeof CinemaV10.clearSession === "function") {
                CinemaV10.clearSession();
              }
            } catch (_0x382fa0) {}
            try {
              if (window.PolarisDeviceManager && typeof window.PolarisDeviceManager.close === "function") {
                window.PolarisDeviceManager.close();
              }
            } catch (_0x4a5905) {}
            if (typeof _0x2f55c8 === "function") {
              _0x2f55c8(_0x57690b.reason || "该设备的登录已失效，请重新登录", "📱");
            }
          }
          if (_0x57690b.type === "unblocked") {
            console.log("[WebSocket] 🟢 收到实时解封通知");
            window._deviceBlocked = false;
            window._blockReason = "";
            try {
              localStorage.removeItem(_0x234c8b);
            } catch (_0x2c715e) {}
            const _0x308d0a = document.getElementById("device-blocked-overlay");
            if (_0x308d0a) {
              _0x308d0a.remove();
            }
            document.body.style.overflow = "";
            document.body.style.pointerEvents = "";
            if (typeof _0x2f55c8 === "function") {
              _0x2f55c8("您的设备封禁已解除，可以正常使用了", "✅");
            }
            setTimeout(() => {
              window.location.reload();
            }, 2000);
          }
          if (_0x57690b.type === "pong") {}
          if (_0x57690b.type === "voice_ready") {
            if (window.VoiceDanmaku && window.VoiceDanmaku.onVoiceReady) {
              window.VoiceDanmaku.onVoiceReady(_0x57690b);
            }
          }
          if (_0x57690b.type === "voice_result") {
            if (window.VoiceDanmaku && window.VoiceDanmaku.onVoiceResult) {
              window.VoiceDanmaku.onVoiceResult(_0x57690b);
            }
          }
          if (_0x57690b.type === "voice_error") {
            if (window.VoiceDanmaku && window.VoiceDanmaku.onVoiceError) {
              window.VoiceDanmaku.onVoiceError(_0x57690b);
            }
          }
        } catch (_0x19f250) {
          console.warn("[WebSocket] 消息解析错误:", _0x19f250);
        }
      };
      _0x21673a.onclose = _0x4a3d4f => {
        console.log("[WebSocket] 连接已关闭:", _0x4a3d4f.code, _0x4a3d4f.reason);
        _0x21673a = null;
        if (!window._deviceBlocked && _0x39a314 < _0x384836) {
          _0x39a314++;
          console.log("[WebSocket] " + _0x39a846 / 1000 + "秒后尝试重连... (" + _0x39a314 + "/" + _0x384836 + ")");
          setTimeout(_0x397b75, _0x39a846);
        }
      };
      _0x21673a.onerror = _0x989b7d => {
        console.error("[WebSocket] 连接错误:", _0x989b7d);
      };
      _0xda0c5f = setInterval(() => {
        if (_0x21673a && _0x21673a.readyState === WebSocket.OPEN) {
          _0x21673a.send(JSON.stringify({
            type: "ping",
            timestamp: Date.now()
          }));
        }
      }, 25000);
    } catch (_0x3ed4bc) {
      console.error("[WebSocket] 初始化失败:", _0x3ed4bc);
    }
  }
  async function _0xd0c0cc(_0x26a960) {
    const _0x43c859 = _0x234c8b;
    const _0x4bf4a1 = "cinema_device_verified_v1";
    const _0x112976 = 300000;
    try {
      let _0x38c7c9 = null;
      let _0x33c0f0 = false;
      try {
        const _0x8e2645 = new AbortController();
        const _0x202f00 = setTimeout(() => _0x8e2645.abort(), 8000);
        const _0x22b7cc = await fetch(_0x2aac7d + "/api/check_blacklist", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            device_id: _0x26a960
          }),
          signal: _0x8e2645.signal
        });
        clearTimeout(_0x202f00);
        if (_0x22b7cc.ok) {
          _0x38c7c9 = await _0x22b7cc.json();
          _0x33c0f0 = true;
        }
      } catch (_0x5565b6) {
        console.warn("[Blacklist] 网络请求失败:", _0x5565b6.message);
        _0x33c0f0 = false;
      }
      if (_0x33c0f0 && _0x38c7c9 !== null) {
        if (_0x38c7c9.blocked) {
          try {
            localStorage.setItem(_0x43c859, JSON.stringify({
              blocked: true,
              reason: _0x38c7c9.reason || "您的设备已被封禁",
              timestamp: Date.now()
            }));
            localStorage.removeItem(_0x4bf4a1);
          } catch (_0x27cc54) {}
          console.error("[Blacklist] ⛔ 服务器确认设备已被封禁:", _0x38c7c9.reason);
          return {
            blocked: true,
            reason: _0x38c7c9.reason || "您的设备已被封禁"
          };
        } else {
          try {
            localStorage.removeItem(_0x43c859);
            localStorage.setItem(_0x4bf4a1, JSON.stringify({
              verified: true,
              timestamp: Date.now()
            }));
          } catch (_0x2c3310) {}
          window._deviceBlocked = false;
          window._blockReason = "";
          const _0x43c2ce = document.getElementById("device-blocked-overlay");
          if (_0x43c2ce) {
            _0x43c2ce.remove();
            document.body.style.overflow = "";
            document.body.style.pointerEvents = "";
            console.log("[Blacklist] ✅ 设备已解封，恢复正常使用");
          }
          return {
            blocked: false
          };
        }
      }
      console.warn("[Blacklist] 网络不可用，执行本地安全策略...");
      const _0x4995e7 = localStorage.getItem(_0x43c859);
      if (_0x4995e7) {
        try {
          const _0x39b416 = JSON.parse(_0x4995e7);
          if (_0x39b416.blocked) {
            console.error("[Blacklist] ⛔ 本地存在封禁记录，保持封禁状态");
            return {
              blocked: true,
              reason: _0x39b416.reason || "您的设备已被封禁（离线模式）"
            };
          }
        } catch (_0x810990) {}
      }
      const _0x414a57 = localStorage.getItem(_0x4bf4a1);
      if (_0x414a57) {
        try {
          const _0x487d3c = JSON.parse(_0x414a57);
          const _0xa8effa = Date.now() - (_0x487d3c.timestamp || 0);
          if (_0x487d3c.verified && _0xa8effa < _0x112976) {
            console.log("[Blacklist] ✅ 存在有效验证缓存（" + Math.round(_0xa8effa / 1000) + "秒前），允许离线使用");
            return {
              blocked: false
            };
          } else {
            console.warn("[Blacklist] 验证缓存已过期（" + Math.round(_0xa8effa / 1000) + "秒），需要重新验证");
          }
        } catch (_0x2d0b90) {}
      }
      const _0x3d46b9 = !localStorage.getItem(_0x43c859) && !localStorage.getItem(_0x4bf4a1);
      if (_0x3d46b9) {
        console.warn("[Blacklist] ⚠️ 首次启动且网络不可用，允许临时使用");
        if (!window._firstLaunchVerifyStarted) {
          window._firstLaunchVerifyStarted = true;
          const _0x2c749f = () => {
            const _0x3b27cd = async () => {
              try {
                console.log("[Blacklist] 🔄 后台尝试验证设备...");
                const _0x45ad50 = await _0xd0c0cc(_0x26a960);
                if (!_0x45ad50.blocked && !_0x45ad50.offline_block && !_0x45ad50.firstLaunchGrace) {
                  console.log("[Blacklist] ✅ 后台验证成功，设备已通过验证");
                } else if (_0x45ad50.blocked && !_0x45ad50.offline_block && !_0x45ad50.firstLaunchGrace) {
                  console.error("[Blacklist] ⛔ 后台验证发现设备被封禁");
                  _0x5783c1(_0x45ad50.reason);
                } else {
                  setTimeout(_0x3b27cd, 30000);
                }
              } catch (_0x110d1d) {
                console.warn("[Blacklist] 后台验证出错，30秒后重试:", _0x110d1d.message);
                setTimeout(_0x3b27cd, 30000);
              }
            };
            setTimeout(_0x3b27cd, 10000);
          };
          _0x2c749f();
        }
        return {
          blocked: false,
          firstLaunchGrace: true
        };
      }
      console.warn("[Blacklist] ⚠️ 无法在线验证设备状态，进入离线容错模式");
      return {
        blocked: false,
        reason: "网络不可用，已进入离线容错模式，将自动重试验证",
        offline_block: true,
        verification_deferred: true
      };
    } catch (_0x3c3f3) {
      console.error("[Blacklist] 检查过程发生错误:", _0x3c3f3);
      return {
        blocked: false,
        reason: "设备验证过程出现异常，已进入离线容错模式",
        error_block: true,
        verification_deferred: true
      };
    }
  }
  function _0x5783c1(_0x80e655, _0x21601f = {}) {
    if (document.getElementById("device-blocked-overlay")) {
      return;
    }
    const _0x536529 = _0x21601f.offline_block || _0x80e655.includes("无法连接服务器");
    const _0x5932e3 = _0x21601f.error_block || _0x80e655.includes("验证过程出错");
    const _0x4f6cfb = _0x536529 || _0x5932e3;
    window._deviceBlocked = true;
    window._blockReason = _0x80e655;
    window._isTemporaryBlock = _0x4f6cfb;
    const _0x8a5995 = _0x4f6cfb ? "#FF9500" : "#ff3b30";
    const _0x6ab1fa = _0x4f6cfb ? "#CC7700" : "#8b0000";
    const _0x2e26bd = _0x4f6cfb ? "wifi-off" : "ban";
    const _0x3bf301 = _0x4f6cfb ? "网络验证失败" : "设备已被封禁";
    const _0x3e21da = document.createElement("div");
    _0x3e21da.id = "device-blocked-overlay";
    _0x3e21da.style.cssText = "\n      position: fixed !important;\n      top: 0 !important;\n      left: 0 !important;\n      width: 100vw !important;\n      height: 100vh !important;\n      background-color: #050505 !important;\n      z-index: 2147483647 !important;\n      display: flex !important;\n      align-items: center !important;\n      justify-content: center !important;\n      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;\n      user-select: none !important;\n      -webkit-user-select: none !important;\n      pointer-events: all !important;\n      overflow: hidden !important;\n    ";
    const _0x1eb217 = localStorage.getItem("cinema_device_id_hw_v1") || "UNKNOWN";
    const _0x29fb66 = _0x1eb217.replace(/-/g, "").substring(0, 8).toUpperCase().replace(/(.{2})/g, "$1-").slice(0, -1);
    const _0xf1a64c = new Date();
    const _0x199ffc = _0xf1a64c.getFullYear() + "-" + String(_0xf1a64c.getMonth() + 1).padStart(2, "0") + "-" + String(_0xf1a64c.getDate()).padStart(2, "0") + " " + String(_0xf1a64c.getHours()).padStart(2, "0") + ":" + String(_0xf1a64c.getMinutes()).padStart(2, "0");
    const _0x4a5677 = "\n      <style>\n        #device-blocked-overlay * { box-sizing: border-box !important; }\n        /* ── 环境光（右上角微弱辉光）── */\n        #device-blocked-overlay .pt-ambient-light {\n          position: absolute; top: -20%; right: -10%;\n          width: 800px; height: 800px;\n          background: radial-gradient(circle, " + (_0x4f6cfb ? "rgba(255,149,0,0.08)" : "rgba(255,59,48,0.08)") + " 0%, transparent 70%);\n          pointer-events: none;\n        }\n        /* ── 背景装饰性禁止符号 ── */\n        #device-blocked-overlay .pt-bg-symbol {\n          position: absolute; bottom: -100px; right: -50px;\n          color: rgba(255,255,255,0.02);\n          transform: rotate(-15deg);\n          pointer-events: none;\n        }\n        #device-blocked-overlay .pt-bg-symbol svg { width: 900px; height: 900px; }\n        /* ── 内容层 ── */\n        #device-blocked-overlay .pt-content-layer {\n          position: relative; z-index: 10;\n          width: 100%; height: 100%;\n          padding: 8vh 7vw !important;\n          display: flex !important; flex-direction: column !important; justify-content: center !important;\n        }\n        /* ── 状态标签 ── */\n        #device-blocked-overlay .pt-status-badge {\n          display: inline-flex !important; align-items: center !important;\n          gap: 12px !important; margin-bottom: 40px !important;\n        }\n        #device-blocked-overlay .pt-status-dot {\n          width: 8px !important; height: 8px !important;\n          background: " + _0x8a5995 + " !important; border-radius: 50% !important;\n          box-shadow: 0 0 10px " + _0x8a5995 + "80 !important;\n        }\n        #device-blocked-overlay .pt-status-text {\n          font-family: 'JetBrains Mono', 'SF Mono', Monaco, 'Cascadia Code', 'Consolas', monospace !important;\n          font-size: 14px !important; color: " + _0x8a5995 + " !important;\n          letter-spacing: 2px !important; text-transform: uppercase !important;\n        }\n        /* ── 巨型标题 ── */\n        #device-blocked-overlay .pt-title {\n          font-size: clamp(48px, 6.5vw, 96px) !important;\n          font-weight: 800 !important; line-height: 0.95 !important;\n          color: #FFFFFF !important; letter-spacing: -3px !important;\n          margin-bottom: 40px !important; max-width: 900px !important;\n          padding: 0 !important;\n        }\n        /* ── 说明文案 ── */\n        #device-blocked-overlay .pt-description {\n          font-size: clamp(16px, 1.6vw, 24px) !important;\n          line-height: 1.5 !important; color: #98989D !important;\n          max-width: 720px !important; margin-bottom: 80px !important;\n          font-weight: 400 !important; padding: 0 !important;\n        }\n        /* ── 终端数据栏 ── */\n        #device-blocked-overlay .pt-tech-bar {\n          display: flex !important; align-items: flex-start !important;\n          gap: 80px !important; padding-top: 40px !important;\n          border-top: 1px solid #3A3A3C !important; max-width: 800px !important;\n        }\n        #device-blocked-overlay .pt-tech-group {\n          display: flex !important; flex-direction: column !important; gap: 8px !important;\n        }\n        #device-blocked-overlay .pt-tech-label {\n          font-size: 12px !important; text-transform: uppercase !important;\n          letter-spacing: 1px !important; color: #3A3A3C !important; font-weight: 600 !important;\n        }\n        #device-blocked-overlay .pt-tech-value {\n          font-family: 'JetBrains Mono', 'SF Mono', Monaco, 'Cascadia Code', 'Consolas', monospace !important;\n          font-size: 16px !important; color: #FFFFFF !important;\n        }\n        #device-blocked-overlay .pt-tech-value.red { color: " + _0x8a5995 + " !important; }\n        /* ── 底部操作区 ── */\n        #device-blocked-overlay .pt-action-dock {\n          position: absolute !important; bottom: 8vh !important; right: 7vw !important;\n          display: flex !important; gap: 24px !important;\n        }\n        #device-blocked-overlay .pt-btn {\n          height: 64px !important; padding: 0 40px !important;\n          border-radius: 12px !important; font-size: 18px !important; font-weight: 600 !important;\n          cursor: pointer !important; border: none !important; transition: background 0.2s !important;\n          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;\n        }\n        #device-blocked-overlay .pt-btn-primary {\n          background: #FFFFFF !important; color: #000000 !important;\n        }\n        #device-blocked-overlay .pt-btn-primary:hover { background: #E5E5E5 !important; }\n        #device-blocked-overlay .pt-btn-primary:disabled { opacity: 0.5 !important; cursor: not-allowed !important; }\n        #device-blocked-overlay .pt-btn-ghost {\n          background: rgba(255,255,255,0.1) !important; color: #FFFFFF !important;\n          backdrop-filter: blur(20px) !important;\n        }\n        #device-blocked-overlay .pt-btn-ghost:hover { background: rgba(255,255,255,0.2) !important; }\n      </style>\n\n      <!-- 环境层：完全静态，无动画 -->\n      <div class=\"pt-ambient-light\"></div>\n      <div class=\"pt-bg-symbol\">\n        <svg viewBox=\"0 0 24 24\" fill=\"currentColor\">\n          <path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-2.02.75-3.87 2-5.28l11.28 11.28C15.87 19.25 14.02 20 12 20zM17.28 7.72L6 19a7.96 7.96 0 0 1-1.28-4c0-4.41 3.59-8 8-8 2.02 0 3.87.75 5.28 2h-.01z\"/>\n        </svg>\n      </div>\n\n      <!-- 内容层 -->\n      <div class=\"pt-content-layer\">\n        <div class=\"pt-status-badge\">\n          <div class=\"pt-status-dot\"></div>\n          <div class=\"pt-status-text\">" + (_0x4f6cfb ? "Network Verification Failed" : "System Lockdown Active") + "</div>\n        </div>\n\n        <div class=\"pt-title\">\n          " + (_0x4f6cfb ? "Connection<br>Required." : "Service Access<br>Terminated.") + "\n        </div>\n\n        <div class=\"pt-description\">\n          " + (_0x80e655 || (_0x4f6cfb ? "无法连接到 AusHD 验证服务器。请检查您的网络连接后重试。" : "AusHD 安全协议已拦截此次会话。由于检测到不可逆的客户端修改或违规操作，您的设备指纹已被加入黑名单。")) + "\n        </div>\n\n        <div class=\"pt-tech-bar\">\n          <div class=\"pt-tech-group\">\n            <span class=\"pt-tech-label\">Error Reference</span>\n            <span class=\"pt-tech-value red\">" + (_0x4f6cfb ? "0xN01_NET_FAIL" : "0xE01_FATAL_BAN") + "</span>\n          </div>\n          <div class=\"pt-tech-group\">\n            <span class=\"pt-tech-label\">Client ID</span>\n            <span class=\"pt-tech-value\">" + _0x29fb66 + "</span>\n          </div>\n          <div class=\"pt-tech-group\">\n            <span class=\"pt-tech-label\">Timestamp</span>\n            <span class=\"pt-tech-value\">" + _0x199ffc + "</span>\n          </div>\n        </div>\n      </div>\n\n      <!-- 操作区 -->\n      <div class=\"pt-action-dock\">\n        <button class=\"pt-btn pt-btn-ghost\">联系支持</button>\n        " + (_0x4f6cfb ? "<button class=\"pt-btn pt-btn-primary retry-btn\" onclick=\"window._retryVerification()\">重新验证</button>" : "<button class=\"pt-btn pt-btn-primary\" onclick=\"window.close()\">退出程序</button>") + "\n      </div>\n    ";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3e21da, _0x4a5677, "set", "I_CLOUD_FEATURE")) {
      _0x3e21da.innerHTML = _0x4a5677;
    }
    document.body.appendChild(_0x3e21da);
    window._retryVerification = async function () {
      const _0x12dc8d = _0x3e21da.querySelector(".retry-btn");
      if (_0x12dc8d) {
        _0x12dc8d.disabled = true;
        _0x12dc8d.textContent = "验证中...";
      }
      try {
        const _0x2a9897 = await _0x1546b3.getId();
        const _0x2a3647 = await _0xd0c0cc(_0x2a9897);
        if (!_0x2a3647.blocked) {
          _0x3e21da.remove();
          document.body.style.overflow = "";
          document.body.style.pointerEvents = "";
          window._deviceBlocked = false;
          window._blockReason = "";
          if (typeof _0x2f55c8 === "function") {
            _0x2f55c8("网络验证成功，欢迎使用！", "✅");
          }
        } else if (_0x2a3647.offline_block || _0x2a3647.error_block) {
          if (_0x12dc8d) {
            _0x12dc8d.disabled = false;
            _0x12dc8d.textContent = "🔄 重新验证";
          }
          if (typeof _0x2f55c8 === "function") {
            _0x2f55c8("网络仍不可用，请检查连接", "⚠️");
          }
        } else {
          _0x3e21da.remove();
          _0x5783c1(_0x2a3647.reason, {
            offline_block: _0x2a3647.offline_block,
            error_block: _0x2a3647.error_block
          });
        }
      } catch (_0x5e2861) {
        if (_0x12dc8d) {
          _0x12dc8d.disabled = false;
          _0x12dc8d.textContent = "🔄 重新验证";
        }
      }
    };
    document.body.style.overflow = "hidden";
    if (!_0x4f6cfb) {
      document.body.style.pointerEvents = "none";
    }
    _0x3e21da.style.pointerEvents = "all";
    if (!_0x4f6cfb) {
      const _0x5dc396 = _0x4cb098 => {
        _0x4cb098.preventDefault();
        _0x4cb098.stopPropagation();
        return false;
      };
      document.addEventListener("keydown", _0x5dc396, true);
      document.addEventListener("keyup", _0x5dc396, true);
      document.addEventListener("keypress", _0x5dc396, true);
      document.addEventListener("contextmenu", _0x1bc67c => {
        _0x1bc67c.preventDefault();
        return false;
      }, true);
    }
    try {
      document.querySelectorAll("video, audio").forEach(_0x398f28 => {
        _0x398f28.pause();
        _0x398f28.src = "";
        _0x398f28.load();
      });
    } catch (_0x4c7b92) {}
    const _0x45b9bf = () => {
      const _0x247289 = document.getElementById("device-blocked-overlay");
      if (!_0x247289 && window._deviceBlocked) {
        console.warn("[Blacklist] 封禁界面被移除，正在恢复...");
        _0x5783c1(window._blockReason || "您的设备已被封禁", {
          offline_block: window._isTemporaryBlock
        });
      }
    };
    const _0x1cc7d6 = new MutationObserver(_0x18e941 => {
      _0x45b9bf();
    });
    _0x1cc7d6.observe(document.body, {
      childList: true,
      subtree: true
    });
    console.error("[BLOCKED] " + (_0x4f6cfb ? "⚠️ 网络验证失败" : "⛔ 设备已被封禁") + "，无法使用播放器");
  }
  async function _0xf131db() {
    try {
      const _0x2a0d28 = await _0x1546b3.getId();
      const _0x347033 = await _0xd0c0cc(_0x2a0d28);
      if (_0x347033.blocked) {
        _0x5783c1(_0x347033.reason, {
          offline_block: _0x347033.offline_block,
          error_block: _0x347033.error_block
        });
        if (!_0x347033.offline_block && !_0x347033.error_block) {
          try {
            localStorage.removeItem("cinema_vip_v2");
            localStorage.removeItem("cinema_trial_v2");
            localStorage.removeItem("cinema_session_v1");
            sessionStorage.clear();
          } catch (_0x104df2) {}
        }
        return true;
      }
    } catch (_0x5c57dc) {
      console.warn("[Blacklist] enforceBlacklistCheck失败:", _0x5c57dc);
    }
    return false;
  }
  window.checkBlacklist = _0xd0c0cc;
  window.showBlockedScreen = _0x5783c1;
  window.enforceBlacklistCheck = _0xf131db;
  window.initRealtimeWebSocket = _0x397b75;
  const _0x453e87 = {
    getElements() {
      return {
        overlay: document.getElementById("license-overlay"),
        statusDot: document.getElementById("license-status-dot"),
        statusText: document.getElementById("license-status-text"),
        title: document.getElementById("license-title"),
        message: document.getElementById("license-message"),
        details: document.getElementById("license-details"),
        deviceId: document.getElementById("license-device-id"),
        banTime: document.getElementById("license-ban-time"),
        banReason: document.getElementById("license-ban-reason"),
        countdown: document.getElementById("license-countdown"),
        countdownValue: document.getElementById("license-countdown-value"),
        retryBtn: document.getElementById("license-retry-btn"),
        contactBtn: document.getElementById("license-contact-btn"),
        offlineBanner: document.getElementById("license-offline-banner"),
        offlineDays: document.getElementById("license-offline-days")
      };
    },
    _formatClientId(_0x4827cd) {
      const _0xe1314a = (_0x4827cd || "").replace(/-/g, "").substring(0, 8).toUpperCase();
      return _0xe1314a.replace(/(.{2})/g, "$1-").slice(0, -1) || "UNKNOWN";
    },
    _formatTimestamp(_0x4bb9af) {
      const _0x5f114a = _0x4bb9af || new Date();
      return _0x5f114a.getFullYear() + "-" + String(_0x5f114a.getMonth() + 1).padStart(2, "0") + "-" + String(_0x5f114a.getDate()).padStart(2, "0") + " " + String(_0x5f114a.getHours()).padStart(2, "0") + ":" + String(_0x5f114a.getMinutes()).padStart(2, "0");
    },
    showBanned(_0x59e14d = {}) {
      const _0x190428 = this.getElements();
      if (!_0x190428.overlay) {
        return;
      }
      _0x190428.overlay.className = "license-overlay";
      _0x190428.statusText.textContent = "System Lockdown Active";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x190428.title, "Service Access<br>Terminated.", "set", "I_CLOUD_FEATURE")) {
        _0x190428.title.innerHTML = "Service Access<br>Terminated.";
      }
      _0x190428.message.textContent = _0x59e14d.reason || "AusHD 安全协议已拦截此次会话。由于检测到不可逆的客户端修改或违规操作，您的设备指纹已被加入黑名单。";
      _0x190428.details.style.display = "flex";
      const _0x4540cd = _0x59e14d.deviceId || localStorage.getItem("cinema_device_id_hw_v1") || "";
      _0x190428.deviceId.textContent = this._formatClientId(_0x4540cd);
      _0x190428.banTime.textContent = _0x59e14d.banTime || this._formatTimestamp();
      _0x190428.banReason.textContent = "0xE01_FATAL_BAN";
      _0x190428.countdown.style.display = "none";
      _0x190428.retryBtn.style.display = "none";
      _0x190428.contactBtn.style.display = "inline-flex";
      _0x190428.overlay.classList.add("active");
      document.body.style.overflow = "hidden";
      document.body.style.pointerEvents = "none";
      _0x190428.overlay.style.pointerEvents = "all";
      console.error("[License] ⛔ 设备已被封禁");
    },
    showExpired(_0x27dbfb = {}) {
      const _0x437033 = this.getElements();
      if (!_0x437033.overlay) {
        return;
      }
      _0x437033.overlay.className = "license-overlay lic-warning";
      _0x437033.statusText.textContent = "License Expired";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x437033.title, "License<br>Expired.", "set", "I_CLOUD_FEATURE")) {
        _0x437033.title.innerHTML = "License<br>Expired.";
      }
      _0x437033.message.textContent = "您的许可证已过期，请联系管理员续期或重新激活。";
      _0x437033.details.style.display = "flex";
      _0x437033.deviceId.textContent = this._formatClientId(_0x27dbfb.deviceId || localStorage.getItem("cinema_device_id_hw_v1") || "");
      _0x437033.banTime.textContent = _0x27dbfb.expiredAt ? this._formatTimestamp(new Date(_0x27dbfb.expiredAt)) : this._formatTimestamp();
      _0x437033.banReason.textContent = "0xL01_LICENSE_EXP";
      _0x437033.countdown.style.display = "flex";
      this.startCountdown(300, () => {
        if (typeof window.close === "function") {
          window.close();
        }
      });
      _0x437033.retryBtn.style.display = "inline-flex";
      _0x437033.retryBtn.textContent = "重新验证";
      _0x437033.contactBtn.style.display = "inline-flex";
      _0x437033.overlay.classList.add("active");
      console.warn("[License] ⚠️ 许可证已过期");
    },
    showOffline(_0xbd3873 = {}) {
      const _0x990728 = this.getElements();
      if (!_0x990728.offlineBanner) {
        return;
      }
      const _0x4c0b9b = _0xbd3873.daysRemaining || 30;
      _0x990728.offlineDays.textContent = "剩余 " + _0x4c0b9b + " 天";
      _0x990728.offlineBanner.classList.add("active");
      console.warn("[License] ⚠️ 离线模式，剩余 " + _0x4c0b9b + " 天");
    },
    hideOffline() {
      const _0x1e9a26 = this.getElements();
      if (_0x1e9a26.offlineBanner) {
        _0x1e9a26.offlineBanner.classList.remove("active");
      }
    },
    showActivation(_0x1caeda = {}) {
      const _0x5e809e = this.getElements();
      if (!_0x5e809e.overlay) {
        return;
      }
      _0x5e809e.overlay.className = "license-overlay lic-info";
      _0x5e809e.statusText.textContent = "Activation Required";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5e809e.title, "Activation<br>Required.", "set", "I_CLOUD_FEATURE")) {
        _0x5e809e.title.innerHTML = "Activation<br>Required.";
      }
      _0x5e809e.message.textContent = "首次使用需要连接网络激活许可证，请确保网络连接正常。";
      _0x5e809e.details.style.display = "none";
      _0x5e809e.countdown.style.display = "none";
      _0x5e809e.retryBtn.style.display = "inline-flex";
      _0x5e809e.retryBtn.textContent = "激活许可证";
      _0x5e809e.contactBtn.style.display = "none";
      _0x5e809e.overlay.classList.add("active");
      console.log("[License] 📋 等待激活");
    },
    hide() {
      const _0x19cc8c = this.getElements();
      if (!_0x19cc8c.overlay) {
        return;
      }
      _0x19cc8c.overlay.classList.remove("active");
      _0x19cc8c.overlay.className = "license-overlay";
      document.body.style.overflow = "";
      document.body.style.pointerEvents = "";
      if (this._countdownTimer) {
        clearInterval(this._countdownTimer);
        this._countdownTimer = null;
      }
      console.log("[License] ✅ 许可证验证通过");
    },
    _countdownTimer: null,
    startCountdown(_0x296501, _0x4b913d) {
      const _0x1a75d2 = this.getElements();
      let _0x21c73a = _0x296501;
      const _0x21f770 = () => {
        const _0x3ff4dc = Math.floor(_0x21c73a / 60);
        const _0x2bdb80 = _0x21c73a % 60;
        _0x1a75d2.countdownValue.textContent = _0x3ff4dc.toString().padStart(2, "0") + ":" + _0x2bdb80.toString().padStart(2, "0");
      };
      _0x21f770();
      this._countdownTimer = setInterval(() => {
        _0x21c73a--;
        _0x21f770();
        if (_0x21c73a <= 0) {
          clearInterval(this._countdownTimer);
          if (_0x4b913d) {
            _0x4b913d();
          }
        }
      }, 1000);
    }
  };
  const _0xa3e071 = {
    initialized: false,
    status: null,
    async init() {
      if (this.initialized) {
        return;
      }
      console.log("[LicenseManager] 正在初始化...");
      if (window.electronAPI && window.electronAPI.license) {
        window.electronAPI.license.onSuspended(_0x5072a8 => {
          console.error("[LicenseManager] 收到封禁通知:", _0x5072a8);
          _0x453e87.showBanned({
            reason: _0x5072a8.reason || "您的设备已被封禁",
            deviceId: _0x5072a8.deviceId
          });
        });
        window.electronAPI.license.onRestored(() => {
          console.log("[LicenseManager] 收到解封通知");
          _0x453e87.hide();
        });
        window.electronAPI.license.onStatusChanged(_0x145ae0 => {
          console.log("[LicenseManager] 许可证状态变更:", _0x145ae0);
          this.status = _0x145ae0;
        });
      }
      this.initialized = true;
      console.log("[LicenseManager] ✓ 初始化完成");
    },
    async check(_0x2395cb = {}) {
      const _0x3d9172 = _0x2395cb.forceOnline || false;
      try {
        if (window.electronAPI && window.electronAPI.license) {
          const _0x29a102 = await window.electronAPI.license.verify({
            forceOnline: _0x3d9172
          });
          if (_0x29a102 && _0x29a102.success) {
            const _0x31a0b1 = _0x29a102.result;
            if (_0x31a0b1.suspended) {
              _0x453e87.showBanned({
                reason: _0x31a0b1.message || _0x31a0b1.suspendReason,
                deviceId: _0x31a0b1.deviceId
              });
              return {
                blocked: true,
                reason: _0x31a0b1.message
              };
            }
            if (!_0x31a0b1.valid) {
              if (_0x31a0b1.expired) {
                _0x453e87.showExpired({
                  deviceId: _0x31a0b1.deviceId,
                  expiredAt: _0x31a0b1.expiresAt
                });
                return {
                  blocked: true,
                  reason: "许可证已过期"
                };
              }
              if (_0x31a0b1.needsActivation) {
                _0x453e87.showActivation();
                return {
                  blocked: true,
                  reason: "需要激活"
                };
              }
            }
            if (_0x31a0b1.offline && _0x31a0b1.offlineDaysRemaining !== undefined) {
              if (_0x31a0b1.offlineDaysRemaining <= 7) {
                _0x453e87.showOffline({
                  daysRemaining: _0x31a0b1.offlineDaysRemaining
                });
              }
            } else {
              _0x453e87.hideOffline();
            }
            _0x453e87.hide();
            return {
              blocked: false
            };
          }
        }
        const _0x37bfd8 = await _0x1546b3.getId();
        const _0x4ac604 = await _0xd0c0cc(_0x37bfd8);
        if (_0x4ac604.blocked) {
          if (_0x4ac604.offline_block) {
            _0x453e87.showOffline({
              daysRemaining: 0
            });
          } else {
            _0x453e87.showBanned({
              reason: _0x4ac604.reason,
              deviceId: _0x37bfd8
            });
          }
        } else {
          _0x453e87.hide();
          _0x453e87.hideOffline();
        }
        return _0x4ac604;
      } catch (_0x3d7ae7) {
        console.error("[LicenseManager] 检查失败:", _0x3d7ae7);
        try {
          const _0x4e6103 = await _0x1546b3.getId();
          return await _0xd0c0cc(_0x4e6103);
        } catch (_0x152a22) {
          return {
            blocked: false
          };
        }
      }
    },
    async forceOnlineCheck() {
      const _0x4e1504 = document.getElementById("license-retry-btn");
      if (_0x4e1504) {
        _0x4e1504.disabled = true;
        _0x4e1504.textContent = "验证中...";
      }
      try {
        const _0x5cd323 = await this.check({
          forceOnline: true
        });
        if (!_0x5cd323.blocked) {
          _0x453e87.hide();
          if (typeof _0x2f55c8 === "function") {
            _0x2f55c8("许可证验证成功！", "✅");
          }
        }
      } catch (_0x55cc4d) {
        console.error("[LicenseManager] 在线检查失败:", _0x55cc4d);
      } finally {
        if (_0x4e1504) {
          _0x4e1504.disabled = false;
          _0x4e1504.textContent = "重新验证";
        }
      }
    }
  };
  window.LicenseUI = _0x453e87;
  window.LicenseManager = _0xa3e071;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      _0xa3e071.init();
    });
  } else {
    _0xa3e071.init();
  }
  function _0x46e2f5(_0x1d5376) {
    if (!_0x1d5376 || !_0x1d5376.content) {
      return;
    }
    const _0x498018 = {
      default: "",
      warning: "⚠️ ",
      success: "✅ ",
      info: "ℹ️ "
    };
    let _0x32407a = (_0x498018[_0x1d5376.style] || "") + _0x1d5376.content;
    if (_0x1d5376.type === "link" || _0x1d5376.type === "rich") {
      if (_0x1d5376.link_text && _0x1d5376.link_url) {
        const _0x44209b = document.createElement("div");
        _0x44209b.className = "pw-notice-bar";
        const _0x57fe85 = _0x32407a + " <a href=\"" + _0x1d5376.link_url + "\" target=\"_blank\" style=\"color:#5AC8FA;text-decoration:underline;margin-left:8px;\">" + _0x1d5376.link_text + "</a>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x44209b, _0x57fe85, "set", "I_CLOUD_FEATURE")) {
          _0x44209b.innerHTML = _0x57fe85;
        }
        document.body.appendChild(_0x44209b);
        setTimeout(() => _0x44209b.classList.add("show"), 10);
        setTimeout(() => {
          _0x44209b.classList.remove("show");
          setTimeout(() => _0x44209b.remove(), 300);
        }, 6000);
        return;
      }
    }
    _0x2f55c8("🔔 " + _0x32407a, "");
  }
  async function _0x29a336(_0x23a9d4, _0x5c605a = {}, _0x459ee0 = 10000) {
    if (typeof window.__polarisFetch === "function") {
      try {
        const _0x967bc8 = await window.__polarisFetch(_0x23a9d4, _0x5c605a, _0x459ee0);
        if (_0x967bc8) {
          return _0x967bc8;
        }
      } catch (_0x2c9d57) {}
    }
    const _0x12d495 = Number(_0x459ee0);
    if (!Number.isFinite(_0x12d495) || _0x12d495 <= 0) {
      return await fetch(_0x23a9d4, {
        ..._0x5c605a
      });
    }
    const _0x22fe95 = new AbortController();
    const _0x38b7a2 = setTimeout(() => _0x22fe95.abort("timeout"), _0x12d495);
    try {
      const _0x508a61 = await fetch(_0x23a9d4, {
        ..._0x5c605a,
        signal: _0x22fe95.signal
      });
      return _0x508a61;
    } finally {
      clearTimeout(_0x38b7a2);
    }
  }
  window.fetchWithTimeout = _0x29a336;
  async function _0x5d1242(_0x177469, _0x1a2b90 = {}, _0x208824 = {}) {
    const {
      timeoutMs = 10000,
      retries = 0,
      retryDelayMs = 250,
      backoffFactor = 1.8,
      retryOnStatuses = [408, 425, 429, 500, 502, 503, 504]
    } = _0x208824 || {};
    const _0x18dfc4 = Math.max(1, retries + 1);
    let _0x47750e = null;
    for (let _0xd80ee7 = 1; _0xd80ee7 <= _0x18dfc4; _0xd80ee7++) {
      try {
        const _0x3e683f = await _0x29a336(_0x177469, _0x1a2b90, timeoutMs);
        if (retryOnStatuses.includes(_0x3e683f.status) && _0xd80ee7 < _0x18dfc4) {
          const _0x3ff620 = Math.round(retryDelayMs * Math.pow(backoffFactor, _0xd80ee7 - 1));
          await new Promise(_0x206e18 => setTimeout(_0x206e18, _0x3ff620));
          continue;
        }
        return _0x3e683f;
      } catch (_0x410dfd) {
        _0x47750e = _0x410dfd;
        if (_0xd80ee7 >= _0x18dfc4) {
          throw _0x410dfd;
        }
        const _0x357a1a = Math.round(retryDelayMs * Math.pow(backoffFactor, _0xd80ee7 - 1));
        await new Promise(_0xa4c0b5 => setTimeout(_0xa4c0b5, _0x357a1a));
      }
    }
    throw _0x47750e || new Error("request_failed");
  }
  window.fetchWithPolicy = _0x5d1242;
  async function _0x33bf30(_0x4dc99b) {
    const _0x48cefb = (_0x4dc99b.headers.get("content-type") || "").toLowerCase();
    if (_0x48cefb.includes("application/json")) {
      return await _0x4dc99b.json();
    }
    const _0x3d5716 = await _0x4dc99b.text();
    if (!_0x3d5716) {
      return {};
    }
    try {
      return JSON.parse(_0x3d5716);
    } catch {
      return {
        _raw: _0x3d5716
      };
    }
  }
  const _0x1546b3 = (() => {
    const _0x3a41d4 = "cinema_device_id_hw_v1";
    function _0x91bd7f() {
      return new Promise(_0x3d8018 => {
        try {
          const _0x5baf5e = window.require("child_process");
          const _0x2a109e = window.require("os");
          const _0x4d3cf0 = _0x2a109e.platform();
          let _0x493d39 = "";
          if (_0x4d3cf0 === "win32") {
            _0x493d39 = "wmic csproduct get uuid";
          } else if (_0x4d3cf0 === "darwin") {
            _0x493d39 = "ioreg -rd1 -c IOPlatformExpertDevice | grep IOPlatformUUID";
          } else if (_0x4d3cf0 === "linux") {
            _0x493d39 = "cat /var/lib/dbus/machine-id";
          }
          if (_0x493d39) {
            _0x5baf5e.exec(_0x493d39, (_0x597da5, _0x49022a) => {
              if (_0x597da5 || !_0x49022a) {
                _0x3d8018(null);
              } else {
                _0x3d8018(_0x49022a.trim());
              }
            });
          } else {
            _0x3d8018(null);
          }
        } catch (_0x3ab1ad) {
          console.warn("Native HW UUID failed:", _0x3ab1ad);
          _0x3d8018(null);
        }
      });
    }
    function _0x36ef57(_0x3f189c) {
      const _0x1d09b2 = window.require ? window.require("crypto") : null;
      if (_0x1d09b2) {
        const _0x19054a = _0x1d09b2.createHash("sha256").update(_0x3f189c).digest("hex");
        return _0x19054a.substring(0, 12).toUpperCase();
      } else {
        let _0x1f0da7 = 0;
        for (let _0x303279 = 0; _0x303279 < _0x3f189c.length; _0x303279++) {
          const _0x167d88 = _0x3f189c.charCodeAt(_0x303279);
          _0x1f0da7 = (_0x1f0da7 << 5) - _0x1f0da7 + _0x167d88;
          _0x1f0da7 = _0x1f0da7 & _0x1f0da7;
        }
        let _0x24bd43 = Math.abs(_0x1f0da7).toString(16).toUpperCase();
        while (_0x24bd43.length < 12) {
          _0x24bd43 += _0x24bd43;
        }
        return _0x24bd43.substring(0, 12);
      }
    }
    function _0x1e784b() {
      const _0x18ab74 = navigator || {};
      const _0x28b141 = screen || {};
      return [_0x18ab74.userAgent || "", _0x18ab74.language || "", _0x28b141.width + "x" + _0x28b141.height, _0x28b141.colorDepth || "", _0x18ab74.hardwareConcurrency || "", new Date().getTimezoneOffset()].join("|");
    }
    async function _0x5dc576() {
      let _0x54a1e8 = localStorage.getItem(_0x3a41d4);
      if (_0x54a1e8 && _0x54a1e8.length === 12) {
        return _0x54a1e8;
      }
      const _0x2bb7c6 = await _0x91bd7f();
      const _0x1a14a4 = _0x1e784b();
      const _0x5ad4a8 = (_0x2bb7c6 || "NO_HW_UUID") + "||" + _0x1a14a4;
      _0x54a1e8 = _0x36ef57(_0x5ad4a8);
      localStorage.setItem(_0x3a41d4, _0x54a1e8);
      return _0x54a1e8;
    }
    let _0x15e88f = null;
    let _0x231181 = false;
    function _0x952a8c(_0x1e9292) {
      _0x15e88f = _0x1e9292;
    }
    async function _0x3cc4cf() {
      const _0x1a4a3a = {
        device_id: await _0x5dc576(),
        timestamp: Date.now(),
        browser: {
          user_agent: navigator.userAgent,
          language: navigator.language,
          languages: navigator.languages ? [...navigator.languages] : [],
          platform: navigator.platform,
          vendor: navigator.vendor,
          cookie_enabled: navigator.cookieEnabled,
          do_not_track: navigator.doNotTrack,
          hardware_concurrency: navigator.hardwareConcurrency,
          max_touch_points: navigator.maxTouchPoints || 0
        },
        screen: {
          width: screen.width,
          height: screen.height,
          avail_width: screen.availWidth,
          avail_height: screen.availHeight,
          color_depth: screen.colorDepth,
          pixel_depth: screen.pixelDepth,
          device_pixel_ratio: window.devicePixelRatio || 1
        },
        timezone: {
          offset: new Date().getTimezoneOffset(),
          name: Intl.DateTimeFormat().resolvedOptions().timeZone
        },
        webgl: _0xff91e2(),
        canvas: _0x41221a(),
        audio: await _0x468cb7(),
        plugins: _0x1e89fd(),
        fonts_hash: _0x248dd7()
      };
      return _0x1a4a3a;
    }
    function _0xff91e2() {
      try {
        const _0x2bbd50 = document.createElement("canvas");
        const _0x4458b5 = _0x2bbd50.getContext("webgl") || _0x2bbd50.getContext("experimental-webgl");
        if (!_0x4458b5) {
          return null;
        }
        const _0x69c88a = _0x4458b5.getExtension("WEBGL_debug_renderer_info");
        return {
          vendor: _0x69c88a ? _0x4458b5.getParameter(_0x69c88a.UNMASKED_VENDOR_WEBGL) : _0x4458b5.getParameter(_0x4458b5.VENDOR),
          renderer: _0x69c88a ? _0x4458b5.getParameter(_0x69c88a.UNMASKED_RENDERER_WEBGL) : _0x4458b5.getParameter(_0x4458b5.RENDERER),
          version: _0x4458b5.getParameter(_0x4458b5.VERSION),
          shading_language_version: _0x4458b5.getParameter(_0x4458b5.SHADING_LANGUAGE_VERSION)
        };
      } catch (_0x2e06bc) {
        return null;
      }
    }
    function _0x41221a() {
      try {
        const _0x5f2f7c = document.createElement("canvas");
        _0x5f2f7c.width = 200;
        _0x5f2f7c.height = 50;
        const _0x43319d = _0x5f2f7c.getContext("2d");
        _0x43319d.textBaseline = "top";
        _0x43319d.font = "14px Arial";
        _0x43319d.fillStyle = "#f60";
        _0x43319d.fillRect(125, 1, 62, 20);
        _0x43319d.fillStyle = "#069";
        _0x43319d.fillText("CinemaPlayer", 2, 15);
        _0x43319d.fillStyle = "rgba(102, 204, 0, 0.7)";
        _0x43319d.fillText("Fingerprint", 4, 17);
        const _0x224037 = _0x5f2f7c.toDataURL();
        let _0x368cfc = 0;
        for (let _0x4b84f8 = 0; _0x4b84f8 < _0x224037.length; _0x4b84f8++) {
          _0x368cfc = (_0x368cfc << 5) - _0x368cfc + _0x224037.charCodeAt(_0x4b84f8);
          _0x368cfc = _0x368cfc & _0x368cfc;
        }
        return Math.abs(_0x368cfc).toString(16);
      } catch (_0x55dcf5) {
        return null;
      }
    }
    async function _0x468cb7() {
      try {
        const _0x265ffa = new (window.AudioContext || window.webkitAudioContext)();
        const _0x5c446f = _0x265ffa.createOscillator();
        const _0x50c135 = _0x265ffa.createAnalyser();
        const _0x52f131 = _0x265ffa.createGain();
        const _0x59b6bf = _0x265ffa.createScriptProcessor(4096, 1, 1);
        _0x52f131.gain.value = 0;
        _0x5c446f.type = "triangle";
        _0x5c446f.frequency.value = 10000;
        _0x5c446f.connect(_0x50c135);
        _0x50c135.connect(_0x59b6bf);
        _0x59b6bf.connect(_0x52f131);
        _0x52f131.connect(_0x265ffa.destination);
        _0x5c446f.start(0);
        return new Promise(_0x1554dc => {
          _0x59b6bf.onaudioprocess = _0x5469f6 => {
            const _0x13d9af = _0x5469f6.inputBuffer.getChannelData(0);
            let _0x379c61 = 0;
            for (let _0x29020a = 0; _0x29020a < _0x13d9af.length; _0x29020a++) {
              _0x379c61 += Math.abs(_0x13d9af[_0x29020a]);
            }
            _0x5c446f.disconnect();
            _0x59b6bf.disconnect();
            _0x265ffa.close();
            _0x1554dc(_0x379c61.toString(16).substring(0, 16));
          };
          setTimeout(() => _0x1554dc(null), 500);
        });
      } catch (_0x37a1d0) {
        return null;
      }
    }
    function _0x1e89fd() {
      try {
        const _0x2c5cf0 = [];
        for (let _0xab5bd9 = 0; _0xab5bd9 < navigator.plugins.length && _0xab5bd9 < 10; _0xab5bd9++) {
          _0x2c5cf0.push(navigator.plugins[_0xab5bd9].name);
        }
        return _0x2c5cf0;
      } catch (_0x48cc4e) {
        return [];
      }
    }
    function _0x248dd7() {
      try {
        const _0x65d5ba = "mmmmmmmmmmlli";
        const _0x28eb35 = "72px";
        const _0x520970 = ["monospace", "sans-serif", "serif"];
        const _0x1a0e40 = ["Arial", "Courier New", "Georgia", "Times New Roman", "Verdana"];
        const _0x1313aa = document.createElement("span");
        _0x1313aa.style.position = "absolute";
        _0x1313aa.style.left = "-9999px";
        _0x1313aa.style.fontSize = _0x28eb35;
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1313aa, _0x65d5ba, "set", "I_CLOUD_FEATURE")) {
          _0x1313aa.innerHTML = _0x65d5ba;
        }
        document.body.appendChild(_0x1313aa);
        const _0x54cf03 = {};
        for (const _0x4f5f1d of _0x520970) {
          _0x1313aa.style.fontFamily = _0x4f5f1d;
          _0x54cf03[_0x4f5f1d] = _0x1313aa.offsetWidth;
        }
        const _0x1ec9c2 = [];
        for (const _0x192c37 of _0x1a0e40) {
          for (const _0x57b763 of _0x520970) {
            _0x1313aa.style.fontFamily = "\"" + _0x192c37 + "\", " + _0x57b763;
            if (_0x1313aa.offsetWidth !== _0x54cf03[_0x57b763]) {
              _0x1ec9c2.push(_0x192c37);
              break;
            }
          }
        }
        document.body.removeChild(_0x1313aa);
        let _0x12b307 = 0;
        const _0x2c9581 = _0x1ec9c2.join(",");
        for (let _0x25262c = 0; _0x25262c < _0x2c9581.length; _0x25262c++) {
          _0x12b307 = (_0x12b307 << 5) - _0x12b307 + _0x2c9581.charCodeAt(_0x25262c);
          _0x12b307 = _0x12b307 & _0x12b307;
        }
        return Math.abs(_0x12b307).toString(16);
      } catch (_0x247807) {
        return null;
      }
    }
    async function _0x44ce41() {
      if (!_0x15e88f || _0x231181) {
        return {
          success: false,
          reason: "already_reported_or_no_server"
        };
      }
      try {
        const _0x25a2f6 = await _0x3cc4cf();
        const _0x37ae17 = {
          device_id: _0x25a2f6.device_id,
          device_info: _0x25a2f6
        };
        let _0x4826e7 = null;
        if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.secureApiCall) {
          _0x4826e7 = await window.electronAPI.proGuard.secureApiCall("/api/security/fingerprint/register", "POST", _0x37ae17, null);
        } else {
          const _0x1ff819 = await fetch(_0x15e88f + "/api/security/fingerprint/register", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(_0x37ae17)
          });
          _0x4826e7 = await _0x1ff819.json();
        }
        if (_0x4826e7.success) {
          _0x231181 = true;
          console.log("[Device] ✓ 设备指纹已上报");
          return {
            success: true,
            trust_score: _0x4826e7.trust_score
          };
        } else {
          console.warn("[Device] 指纹上报失败:", _0x4826e7.error);
          return {
            success: false,
            error: _0x4826e7.error
          };
        }
      } catch (_0x21b92b) {
        console.error("[Device] 指纹上报错误:", _0x21b92b);
        return {
          success: false,
          error: _0x21b92b.message
        };
      }
    }
    async function _0x2bbb81() {
      if (!_0x15e88f) {
        return {
          success: false,
          reason: "no_server"
        };
      }
      try {
        const _0x498b41 = await _0x3cc4cf();
        const _0x14f593 = {
          device_id: _0x498b41.device_id,
          device_info: _0x498b41
        };
        if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.secureApiCall) {
          return await window.electronAPI.proGuard.secureApiCall("/api/security/fingerprint/verify", "POST", _0x14f593, null);
        }
        const _0x28509e = await fetch(_0x15e88f + "/api/security/fingerprint/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(_0x14f593)
        });
        return await _0x28509e.json();
      } catch (_0x4a99f2) {
        return {
          success: false,
          error: _0x4a99f2.message
        };
      }
    }
    return {
      getId: _0x5dc576,
      initServer: _0x952a8c,
      collectFullFingerprint: _0x3cc4cf,
      reportFingerprint: _0x44ce41,
      verifyFingerprint: _0x2bbb81
    };
  })();
  const _0x2d2b0f = (() => {
    let _0x48b3bd = null;
    const _0x1897ac = 30000;
    function _0x52a3d4() {
      try {
        const _0x241aa4 = window.require ? window.require("os") : null;
        if (_0x241aa4) {
          const _0x1386e5 = _0x241aa4.platform();
          if (_0x1386e5 === "win32") {
            return "Windows";
          }
          if (_0x1386e5 === "darwin") {
            return "macOS";
          }
          if (_0x1386e5 === "linux") {
            return "Linux";
          }
          return _0x1386e5;
        }
      } catch (_0x696298) {}
      const _0x35d2e6 = navigator.userAgent || "";
      if (/Windows/i.test(_0x35d2e6)) {
        return "Windows";
      }
      if (/Mac/i.test(_0x35d2e6)) {
        return "macOS";
      }
      if (/Linux/i.test(_0x35d2e6)) {
        return "Linux";
      }
      if (/Android/i.test(_0x35d2e6)) {
        return "Android";
      }
      if (/iPhone|iPad|iPod/i.test(_0x35d2e6)) {
        return "iOS";
      }
      return "Unknown";
    }
    async function _0x124906() {
      if (window.CINEMA_VERSION && window.CINEMA_VERSION !== "v1.0.0") {
        return window.CINEMA_VERSION.replace(/^v/i, "");
      }
      try {
        if (window.ipcRenderer && window.ipcRenderer.invoke) {
          const _0x855056 = await window.ipcRenderer.invoke("get-app-version");
          if (_0x855056) {
            return _0x855056.replace(/^v/i, "");
          }
        }
      } catch (_0x1c80bb) {}
      try {
        const _0x53d799 = window.require ? window.require("@electron/remote") : null;
        if (_0x53d799 && _0x53d799.app) {
          return _0x53d799.app.getVersion();
        }
      } catch (_0x459d88) {}
      return "1.0.0";
    }
    async function _0x5e7039() {
      if (window._deviceBlocked) {
        _0x5973d1();
        return;
      }
      try {
        const _0x25481b = await _0x1546b3.getId();
        const _0x222047 = typeof _0x127dd9 !== "undefined" ? _0x127dd9.load() : null;
        let _0x2b17ba = null;
        if (_0x222047) {
          const _0x4bf836 = _0x127dd9.daysLeft(_0x222047.expireAtMs, _0x222047.isPermanent);
          if (_0x222047.isPermanent) {
            _0x2b17ba = "永久VIP";
          } else if (_0x4bf836 > 0) {
            _0x2b17ba = "限时VIP";
          }
        }
        let _0x4abc73 = null;
        let _0x1e3314 = false;
        if (typeof CinemaV10 !== "undefined" && CinemaV10.state) {
          if (CinemaV10.state.isLoggedIn && CinemaV10.state.currentUser) {
            _0x4abc73 = CinemaV10.state.currentUser.id;
            _0x1e3314 = CinemaV10.isPro();
            if (_0x1e3314 && !_0x2b17ba) {
              _0x2b17ba = CinemaV10.state.currentUser.pro_expire_at === -1 || CinemaV10.state.currentUser.pro_expire_at >= 4102444800000 ? "永久VIP" : "限时VIP";
            }
          }
        }
        const _0xf135f = await fetch(_0x2aac7d + "/api/heartbeat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            device_id: _0x25481b,
            platform: _0x52a3d4(),
            app_version: await _0x124906(),
            vip_type: _0x2b17ba,
            user_id: _0x4abc73
          })
        });
        if (_0xf135f.ok) {
          try {
            const _0xe9c965 = await _0xf135f.json();
            if (_0xe9c965 && _0xe9c965.blocked) {
              console.warn("[Heartbeat] 服务器返回封禁状态:", _0xe9c965.reason);
              _0x5783c1(_0xe9c965.reason || "您的设备已被封禁");
              _0x5973d1();
              return;
            }
          } catch (_0x3c00b5) {}
        }
      } catch (_0x23be95) {}
    }
    function _0x172094() {
      if (_0x48b3bd) {
        return;
      }
      _0x5e7039();
      _0x48b3bd = setInterval(_0x5e7039, _0x1897ac);
    }
    function _0x5973d1() {
      if (_0x48b3bd) {
        clearInterval(_0x48b3bd);
        _0x48b3bd = null;
      }
    }
    return {
      start: _0x172094,
      stop: _0x5973d1,
      send: _0x5e7039
    };
  })();
  const _0x1120b7 = (() => {
    const _0x32741a = {
      token: null,
      userId: null,
      deviceId: null,
      isActive: false,
      lastHeartbeat: null,
      kickedOut: false,
      kickReason: null,
      concurrent: {
        currentCount: 0,
        maxAllowed: 3
      },
      location: {
        lastIp: null,
        lastCity: null,
        anomalyDetected: false
      }
    };
    const _0x247937 = 60000;
    const _0x39aeaf = 10000;
    const _0xe18fb4 = 3;
    let _0x36c6cf = null;
    let _0x298091 = 0;
    let _0x49a0b3 = null;
    async function _0x2c92af(_0xb9c6cc, _0x142c61, _0x1564ae) {
      _0x32741a.token = _0xb9c6cc;
      _0x32741a.userId = _0x142c61;
      _0x49a0b3 = _0x1564ae || window.API_BASE || "";
      try {
        _0x32741a.deviceId = await _0x1546b3.getId();
      } catch (_0x3f6730) {
        _0x32741a.deviceId = "unknown_" + Date.now();
      }
      _0x32741a.isActive = true;
      _0x32741a.kickedOut = false;
      _0x32741a.kickReason = null;
      console.log("[SessionSync] 会话初始化:", {
        userId: _0x142c61,
        deviceId: _0x32741a.deviceId
      });
      _0x1b5ad4();
      _0x148428();
      return true;
    }
    function _0x1b5ad4() {
      if (_0x36c6cf) {
        clearInterval(_0x36c6cf);
      }
      _0x263bbf();
      _0x36c6cf = setInterval(_0x263bbf, _0x247937);
      console.log("[SessionSync] 心跳已启动，间隔:", _0x247937 + "ms");
    }
    function _0x3bd855() {
      if (_0x36c6cf) {
        clearInterval(_0x36c6cf);
        _0x36c6cf = null;
      }
      console.log("[SessionSync] 心跳已停止");
    }
    async function _0x263bbf() {
      if (!_0x32741a.isActive || !_0x32741a.token) {
        return;
      }
      try {
        const _0x1cae17 = {
          device_id: _0x32741a.deviceId,
          user_id: _0x32741a.userId,
          session_token: _0x32741a.token,
          timestamp: Date.now()
        };
        let _0x1a169d = null;
        if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.secureApiCall) {
          _0x1a169d = await Promise.race([window.electronAPI.proGuard.secureApiCall("/api/security/session/heartbeat", "POST", _0x1cae17, _0x32741a.token), new Promise((_0x3408bd, _0x1af48b) => setTimeout(() => _0x1af48b(new Error("Heartbeat timeout")), _0x39aeaf))]);
        } else {
          const _0x1bfe6e = await Promise.race([fetch(_0x49a0b3 + "/api/security/session/heartbeat", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + _0x32741a.token
            },
            body: JSON.stringify(_0x1cae17)
          }), new Promise((_0x457b4f, _0x24092d) => setTimeout(() => _0x24092d(new Error("Heartbeat timeout")), _0x39aeaf))]);
          _0x1a169d = _0x1bfe6e.ok ? await _0x1bfe6e.json() : {
            success: false,
            error: "HTTP_" + _0x1bfe6e.status
          };
        }
        if (_0x1a169d && _0x1a169d.success) {
          _0x298091 = 0;
          _0x32741a.lastHeartbeat = Date.now();
          _0x3841a6(_0x1a169d);
        } else if (_0x1a169d && (_0x1a169d.error === "SESSION_EXPIRED" || _0x1a169d.error === "SIGNATURE_REQUIRED" || _0x1a169d.error === "SIGNATURE_VERIFICATION_FAILED")) {
          _0x650688("expired");
        } else {
          _0x298091++;
        }
      } catch (_0x27e956) {
        _0x298091++;
        console.warn("[SessionSync] 心跳发送失败:", _0x27e956.message);
        if (_0x298091 >= _0xe18fb4) {
          console.error("[SessionSync] 心跳连续失败，可能网络异常");
          window.dispatchEvent(new CustomEvent("session-heartbeat-failed", {
            detail: {
              missedCount: _0x298091
            }
          }));
        }
      }
    }
    function _0x3841a6(_0x2ea658) {
      if (_0x2ea658.concurrent) {
        _0x32741a.concurrent.currentCount = _0x2ea658.concurrent.current || 0;
        _0x32741a.concurrent.maxAllowed = _0x2ea658.concurrent.max || 3;
        if (_0x32741a.concurrent.currentCount >= _0x32741a.concurrent.maxAllowed - 1) {
          _0x41cee7();
        }
      }
      if (_0x2ea658.location) {
        if (_0x2ea658.location.anomaly) {
          _0x32741a.location.anomalyDetected = true;
          _0x1c98e6(_0x2ea658.location);
        }
        _0x32741a.location.lastIp = _0x2ea658.location.ip;
        _0x32741a.location.lastCity = _0x2ea658.location.city;
      }
      if (_0x2ea658.forceLogout) {
        _0x650688(_0x2ea658.reason || "force_logout");
      }
      window.dispatchEvent(new CustomEvent("session-sync-success", {
        detail: {
          concurrent: _0x32741a.concurrent,
          location: _0x32741a.location
        }
      }));
    }
    function _0x650688(_0x1ed05b) {
      _0x32741a.isActive = false;
      _0x32741a.kickedOut = true;
      _0x32741a.kickReason = _0x1ed05b;
      _0x3bd855();
      const _0x13daf5 = {
        kicked: "您的账号已在其他设备登录",
        expired: "登录已过期，请重新登录",
        force_logout: "您已被管理员强制下线",
        concurrent_limit: "设备数量已达上限",
        location_anomaly: "检测到异常登录位置",
        security_threat: "检测到安全威胁，会话已终止"
      };
      const _0x551083 = _0x13daf5[_0x1ed05b] || "会话已失效";
      console.warn("[SessionSync] 会话失效:", _0x1ed05b);
      window.dispatchEvent(new CustomEvent("session-invalid", {
        detail: {
          reason: _0x1ed05b,
          message: _0x551083
        }
      }));
      _0x51824a(_0x551083, _0x1ed05b);
    }
    function _0x51824a(_0x2756d9, _0x1c62ac) {
      if (typeof _0x2f55c8 === "function") {
        _0x2f55c8(_0x2756d9, "⚠️");
      }
      if (typeof CinemaV10 !== "undefined" && CinemaV10.logout) {
        setTimeout(() => {
          CinemaV10.logout(true);
        }, 2000);
      }
      if (window.SecurityStatusUI) {
        window.SecurityStatusUI.updateDisplay(4);
      }
    }
    function _0x41cee7() {
      const {
        currentCount: _0x20c23a,
        maxAllowed: _0x2cf324
      } = _0x32741a.concurrent;
      if (typeof _0x2f55c8 === "function") {
        _0x2f55c8("设备数量: " + _0x20c23a + "/" + _0x2cf324 + "，即将达到上限", "📱");
      }
    }
    function _0x1c98e6(_0x384b11) {
      if (typeof _0x2f55c8 === "function") {
        _0x2f55c8("检测到异常登录位置: " + (_0x384b11.city || "未知"), "🌍");
      }
    }
    function _0x148428() {
      if (!window.ipcRenderer) {
        return;
      }
      window.ipcRenderer.on("session-kicked", (_0x31bf84, _0x4b0d0d) => {
        console.log("[SessionSync] 收到踢出通知:", _0x4b0d0d);
        _0x650688(_0x4b0d0d.reason || "kicked");
      });
      window.ipcRenderer.on("session-validate-request", async _0x2f6576 => {
        const _0x22bf2e = _0x32741a.isActive && !_0x32741a.kickedOut;
        window.ipcRenderer.send("session-validate-response", {
          valid: _0x22bf2e,
          userId: _0x32741a.userId,
          deviceId: _0x32741a.deviceId
        });
      });
      window.ipcRenderer.on("session-refresh-required", async _0x5a3d23 => {
        console.log("[SessionSync] 收到会话刷新请求");
        await _0x263bbf();
      });
      console.log("[SessionSync] IPC监听器已注册");
    }
    function _0x2501ae() {
      return {
        ..._0x32741a,
        missedHeartbeats: _0x298091,
        heartbeatInterval: _0x247937
      };
    }
    async function _0x4ca8e3() {
      await _0x263bbf();
      return _0x2501ae();
    }
    function _0x23bbd9() {
      _0x3bd855();
      _0x32741a.token = null;
      _0x32741a.userId = null;
      _0x32741a.isActive = false;
      _0x32741a.kickedOut = false;
      _0x32741a.kickReason = null;
      _0x298091 = 0;
      console.log("[SessionSync] 会话已清理");
    }
    return {
      initSession: _0x2c92af,
      startHeartbeat: _0x1b5ad4,
      stopHeartbeat: _0x3bd855,
      sendHeartbeat: _0x263bbf,
      getStatus: _0x2501ae,
      refresh: _0x4ca8e3,
      clear: _0x23bbd9,
      isActive: () => _0x32741a.isActive,
      isKickedOut: () => _0x32741a.kickedOut,
      getKickReason: () => _0x32741a.kickReason
    };
  })();
  window.SessionSyncManager = _0x1120b7;
  window.addEventListener("user-logged-in", async _0x25f117 => {
    const {
      token: _0x5cf30d,
      userId: _0xc85d15,
      serverUrl: _0x1209d2
    } = _0x25f117.detail || {};
    if (_0x5cf30d && _0xc85d15) {
      await _0x1120b7.initSession(_0x5cf30d, _0xc85d15, _0x1209d2);
    }
  });
  window.addEventListener("user-logged-out", () => {
    _0x1120b7.clear();
  });
  const _0x28ca10 = window.removedBuiltinPlayback = {
    get paused() {
      return true;
    },
    set paused(_0x8d7693) {},
    get duration() {
      return 0;
    },
    set duration(_0x3f0d7d) {},
    get currentTime() {
      return 0;
    },
    set currentTime(_0x4832c9) {},
    get volume() {
      return 1;
    },
    set volume(_0x28014a) {},
    get muted() {
      return false;
    },
    set muted(_0x21e9b1) {},
    get playbackRate() {
      return 1;
    },
    set playbackRate(_0x9382c0) {},
    get src() {
      return "";
    },
    set src(_0x2bbf05) {},
    get currentSrc() {
      return "";
    },
    set currentSrc(_0x574c09) {},
    get readyState() {
      return 0;
    },
    set readyState(_0x35527a) {},
    buffered: {
      length: 0,
      end() {
        return 0;
      }
    },
    textTracks: [],
    classList: {
      add() {},
      remove() {},
      toggle() {
        return false;
      },
      contains() {
        return false;
      }
    },
    style: {},
    addEventListener() {},
    removeEventListener() {},
    pause() {},
    play() {
      return Promise.resolve();
    },
    load() {},
    setAttribute() {},
    removeAttribute() {},
    appendChild() {},
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    }
  };
  var _0xbb06ec = window.removedBuiltinControl = Object.freeze({
    style: {},
    dataset: {},
    options: [],
    parentElement: null,
    offsetWidth: 0,
    offsetHeight: 0,
    classList: {
      add() {},
      remove() {},
      toggle() {
        return false;
      },
      contains() {
        return false;
      }
    },
    get value() {
      return "1";
    },
    set value(_0x402442) {},
    get textContent() {
      return "";
    },
    set textContent(_0x162a7c) {},
    get innerHTML() {
      return "";
    },
    set innerHTML(_0x45f5db) {},
    get className() {
      return "";
    },
    set className(_0x3e501e) {},
    get onclick() {
      return null;
    },
    set onclick(_0x59bab9) {},
    get oninput() {
      return null;
    },
    set oninput(_0x1320b3) {},
    addEventListener() {},
    removeEventListener() {},
    setAttribute() {},
    removeAttribute() {},
    appendChild() {},
    click() {},
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
    getBoundingClientRect() {
      return {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        width: 0,
        height: 0
      };
    }
  });
  const _0xb01958 = _0x28ca10;
  const _0x217ca0 = document.getElementById("stage");
  const _0x53fd40 = document.getElementById("overlay") || _0xbb06ec;
  const _0x1447c1 = document.getElementById("playBtn") || _0xbb06ec;
  const _0x746b11 = document.getElementById("playIcon") || _0xbb06ec;
  const _0x558702 = document.getElementById("prevBtn") || _0xbb06ec;
  const _0x55bf26 = document.getElementById("nextBtn") || _0xbb06ec;
  const _0x3f26f2 = document.getElementById("mpvSwitchBtn") || _0xbb06ec;
  const _0x19a062 = document.getElementById("volContainer") || _0xbb06ec;
  const _0x50e731 = document.getElementById("volPop") || _0xbb06ec;
  const _0x5e39fa = document.getElementById("muteBtn") || _0xbb06ec;
  const _0x5e495b = document.getElementById("volIcon") || _0xbb06ec;
  const _0x73ca0b = document.getElementById("vol") || _0xbb06ec;
  const _0x15b96d = document.getElementById("pipBtn") || _0xbb06ec;
  const _0x21c35d = document.getElementById("proBtn") || _0xbb06ec;
  const _0x31a71a = document.getElementById("qualityBtn") || _0xbb06ec;
  const _0x257b14 = document.getElementById("qualityIcon") || _0xbb06ec;
  const _0x30f016 = document.getElementById("qualitySheet");
  const _0x315a8d = document.getElementById("qualitySheetList");
  const _0x3aa6c0 = document.getElementById("qualitySheetClose");
  const _0x38d9cc = document.getElementById("qualityResetBtn");
  const _0x44d5c1 = document.getElementById("proModeSheet");
  const _0x7e1c5d = document.getElementById("proModeSheetList");
  const _0xcdb6ba = document.getElementById("settingsBtn") || _0xbb06ec;
  const _0x2dc9cf = document.getElementById("settingsPanel");
  const _0x320ec5 = document.getElementById("closeSettingsBtn");
  const _0x292268 = document.getElementById("libraryBtn") || _0xbb06ec;
  const _0xabc4be = document.getElementById("danmakuBtn") || _0xbb06ec;
  const _0x4c59cb = document.getElementById("subtitleSheet");
  const _0x268438 = document.getElementById("subtitleSheetList");
  const _0x5c16c2 = document.getElementById("subtitleSheetClose");
  const _0x40544d = document.getElementById("mountSubtitleBtn");
  const _0x3e834d = document.getElementById("subtitleSheetHint");
  const _0x207170 = document.getElementById("speedProxy") || _0xbb06ec;
  const _0x1197c8 = document.getElementById("speedSelect") || _0xbb06ec;
  const _0x41ae7f = document.getElementById("speedSheet");
  const _0x584e38 = document.getElementById("speedSheetList");
  const _0x2bab62 = document.getElementById("speedSheetClose");
  const _0x144821 = document.getElementById("speedSheetHint");
  const _0x3d699f = document.getElementById("speedResetBtn");
  const _0xde3e18 = document.getElementById("settingsOptionSheet");
  const _0x4b331b = document.getElementById("settingsOptionList");
  const _0x520ae3 = document.getElementById("settingsOptionClose");
  const _0x301d9a = document.getElementById("settingsOptionTitle");
  const _0x50f1b7 = document.getElementById("settingsOptionHint");
  const _0x17ca9f = document.getElementById("settingsGroupDisplay");
  const _0x14cb3f = document.getElementById("settingsGroupQuality");
  const _0x411d7a = document.getElementById("settingsGroupAdvanced");
  const _0xfd034f = document.getElementById("displayGroupTitle");
  const _0x24cb21 = document.getElementById("qualityGroupTitle");
  const _0x295883 = document.getElementById("advancedGroupTitle");
  const _0x24adbd = document.getElementById("displayGroupClose");
  const _0x349b5e = document.getElementById("qualityGroupClose");
  const _0x555f8f = document.getElementById("advancedGroupClose");
  const _0x371e62 = document.getElementById("displaySubPanel");
  const _0x4e181e = document.getElementById("qualitySubPanel");
  const _0x5516b2 = document.getElementById("advancedSubPanel");
  const _0x277c73 = document.getElementById("displaySubList");
  const _0x2d5a12 = document.getElementById("qualitySubList");
  const _0x131e19 = document.getElementById("advancedSubList");
  const _0x5c999d = document.getElementById("settingUserType");
  const _0x1bc939 = document.getElementById("settingAuthCode");
  const _0x324ea5 = document.getElementById("settingAppVersion");
  const _0x336776 = document.getElementById("vipSheet");
  const _0x3fa726 = document.getElementById("vipClose");
  const _0x1b6e1e = document.getElementById("vipHint");
  const _0x5714d3 = document.getElementById("vipDays");
  const _0x2e9d24 = document.getElementById("vipExpireAt");
  const _0x1ea1e4 = document.getElementById("vipDeviceId");
  const _0x4d7f68 = document.getElementById("vipCopyDeviceBtn");
  const _0x165739 = document.getElementById("vipCodeInput");
  const _0x4f7ada = document.getElementById("vipApplyBtn");
  const _0x58612a = document.getElementById("vipTrialBtn");
  const _0x15d685 = document.getElementById("vipRechargeBtn");
  const _0x103feb = document.getElementById("vipRechargeOptions");
  const _0x51141d = document.getElementById("vipMsg");
  const _0x21d9ef = document.getElementById("vipNonPermanentArea");
  const _0xce946d = document.getElementById("vipPermanentArea");
  const _0x26b43f = null;
  const _0x1bc34a = null;
  const _0x365885 = null;
  const _0x508058 = null;
  const _0x2d4715 = null;
  const _0x175bb9 = null;
  const _0x20f673 = document.getElementById("settingCacheRow");
  const _0x2fd445 = document.getElementById("settingCacheVal");
  const _0x1d5386 = document.getElementById("settingGpuRow");
  const _0x50a15d = document.getElementById("settingGpuVal");
  let _0x48a059 = "auto";
  const _0xd426bb = document.getElementById("settingFxRow");
  const _0x77ef67 = document.getElementById("settingFxVal");
  function _0x2a9a92(_0x3a744b) {
    const _0x3139df = {
      auto: "自动",
      full: "完整",
      lite: "兼容"
    };
    if (_0x3a744b === "auto" && window.__polarisFxTier__ && window.__polarisFxTier__.effective() === "lite") {
      return "自动·兼容";
    }
    return _0x3139df[_0x3a744b] || "自动";
  }
  const _0x8b44a8 = document.getElementById("settingCornerRow");
  const _0x58641e = document.getElementById("settingCornerVal");
  function _0x56da8a(_0x5148f2) {
    if (_0x5148f2 === "system") {
      return "系统默认";
    } else {
      return "24px";
    }
  }
  const _0x3cf360 = document.getElementById("settingProxyCacheRow");
  const _0xb8fe5a = document.getElementById("settingProxyCacheVal");
  const _0xf1809f = document.getElementById("settingAutostartRow");
  const _0x225d74 = document.getElementById("settingAutostartVal");
  const _0xc525ae = document.getElementById("settingMpvCacheRow");
  const _0x2e0a34 = document.getElementById("settingMpvCacheVal");
  const _0x3ec6f1 = document.getElementById("settingDetailPreloadRow");
  const _0x240b34 = document.getElementById("settingDetailPreloadVal");
  const _0x4e4804 = document.getElementById("settingDanmakuApiRow");
  const _0x35ebfe = document.getElementById("settingSubtitleApiRow");
  const _0x351c91 = document.getElementById("settingDanmakuApiVal");
  const _0x450cba = document.getElementById("settingCheckUpdateRow");
  const _0x1d58cc = document.getElementById("settingFeedbackRow");
  const _0x6f7ec8 = document.getElementById("settingResetOnboardingRow");
  const _0x36bb10 = document.getElementById("settingStartupPageRow");
  const _0xd1e1db = document.getElementById("settingStartupPageVal");
  const _0x345596 = [{
    id: "posterwall",
    label: "首页",
    sub: "海报墙首页"
  }, {
    id: "library",
    label: "放映厅",
    sub: "媒体库与本地海报墙"
  }, {
    id: "cloudbrowser",
    label: "云盘",
    sub: "云盘浏览器"
  }];
  function _0x53e9cb(_0x1acc5e) {
    if (_0x345596.some(function (_0x7c99b5) {
      return _0x7c99b5.id === _0x1acc5e;
    })) {
      return _0x1acc5e;
    } else {
      return "posterwall";
    }
  }
  function _0x89e7f(_0xdcb3f7) {
    var _0x98eea = _0x53e9cb(_0xdcb3f7);
    var _0x45729f = _0x345596.find(function (_0xddbfc0) {
      return _0xddbfc0.id === _0x98eea;
    });
    if (_0x45729f) {
      return _0x45729f.label;
    } else {
      return "首页";
    }
  }
  const _0x8d4aeb = document.getElementById("timeNow") || _0xbb06ec;
  const _0x3f4363 = document.getElementById("timeDur") || _0xbb06ec;
  const _0x76f670 = document.getElementById("progressWrap") || _0xbb06ec;
  const _0x25d919 = document.getElementById("progressFill") || _0xbb06ec;
  const _0xe2c9e = document.getElementById("bufferBar") || _0xbb06ec;
  const _0x5a7c6c = document.getElementById("seekTooltip") || _0xbb06ec;
  const _0x19234d = document.getElementById("titleMain") || _0xbb06ec;
  const _0x3c0ff6 = document.getElementById("titleSub") || _0xbb06ec;
  const _0x408c9 = document.getElementById("topBadgeContainer");
  try {
    const _0x33f1d0 = document.getElementById("custom-title-bar");
    if (_0x33f1d0 && _0x408c9 && _0x408c9.parentElement !== _0x33f1d0) {
      _0x33f1d0.appendChild(_0x408c9);
    }
  } catch (_0x1ef003) {
    console.warn("标题栏初始化失败:", _0x1ef003.message);
  }
  const _0x455897 = document.getElementById("hdrBadgeDisplay");
  const _0x3bc1e5 = document.getElementById("boostFx");
  const _0x4d85cb = document.getElementById("libraryDrawer");
  const _0x4eb2df = document.getElementById("closeDrawerBtn");
  const _0x134677 = document.getElementById("openFolderBtn");
  const _0x28429a = document.getElementById("openFilesBtn");
  const _0x38662b = document.getElementById("folderInput");
  const _0x2c4219 = document.getElementById("filesInput");
  const _0x5cbac8 = document.getElementById("subInput");
  const _0x3cc55b = document.getElementById("dropZone");
  const _0x2f5434 = document.getElementById("playlistContainer");
  const _0x489e71 = document.getElementById("plEmpty");
  const _0x18c0f5 = document.getElementById("plCount");
  const _0x5799ca = document.getElementById("clearBtn");
  const _0x5a587f = document.getElementById("toggleResume");
  const _0x3ee681 = document.getElementById("plCountText");
  const _0x57cecc = document.getElementById("pasteLinkBtn");
  const _0x32efee = document.getElementById("urlPanel");
  const _0x35396a = document.getElementById("urlInput");
  const _0x541604 = document.getElementById("addUrlBtn");
  const _0x38fedb = document.querySelectorAll(".nav-item");
  const _0x374251 = document.querySelectorAll(".panel");
  const _0x13d95c = document.getElementById("openCloudBtn");
  const _0x2fba0f = document.querySelectorAll(".cloud-tab");
  const _0x12f624 = document.getElementById("cloudServer");
  const _0xfc552c = document.getElementById("cloudUser");
  const _0x26d900 = document.getElementById("cloudPass");
  const _0x4f26ee = document.getElementById("cloudTestBtn");
  const _0x1477e6 = document.getElementById("cloudConnectBtn");
  const _0x5c92e8 = document.getElementById("cloudConfigSection");
  const _0x4491c6 = document.getElementById("cloudBrowserSection");
  const _0x5d90c8 = document.getElementById("cloudConnectionName");
  const _0x436fe9 = document.getElementById("disconnectCloudBtn");
  const _0x567c84 = document.getElementById("cloudBreadcrumb");
  const _0x6f017d = document.getElementById("cloudBackBtn");
  const _0x5111be = document.getElementById("cloudRefreshBtn");
  const _0x3db634 = document.getElementById("cloudFileCount");
  const _0x4db5fb = document.getElementById("cloudFileList");
  const _0x4c5f9b = document.getElementById("toastContainer");
  const _0x5a374a = null;
  const _0x5777db = null;
  const _0x282961 = null;
  const _0x579d87 = null;
  const _0x1086cc = null;
  const _0x48c2b5 = null;
  const _0x12dac5 = null;
  const _0x2296be = null;
  const _0x4fcbed = document.getElementById("videoStatsPanel");
  const _0x3f9243 = document.getElementById("statResolution");
  const _0x74847e = document.getElementById("statViewport");
  const _0x3e55e7 = document.getElementById("statFrameRate");
  const _0x66b1c2 = document.getElementById("statBitrate");
  const _0xdfbef6 = document.getElementById("statCurrentTime");
  const _0x402a24 = document.getElementById("statBufferHealth");
  const _0x5d3257 = document.getElementById("statFramesDropped");
  const _0x763b71 = document.getElementById("statVideoCodec");
  const _0xd47d04 = document.getElementById("statAudioCodec");
  const _0x3fd71d = document.getElementById("statNetState");
  const _0x3fe0e5 = document.getElementById("statColorSpace");
  const _0x5a3a69 = null;
  const _0xeab294 = null;
  const _0x3abcb2 = null;
  const _0x18dbae = document.getElementById("settingOverlayModeRow");
  const _0x197d1b = document.getElementById("settingOverlayModeVal");
  const _0x5cb852 = document.getElementById("settingMpvQualityRow");
  const _0x5278aa = document.getElementById("settingMpvQualityVal");
  const _0x4259ac = document.getElementById("settingMpvFullscreenRow");
  const _0x5bc499 = document.getElementById("settingMpvFullscreenVal");
  const _0x40807e = document.getElementById("settingPolarisDolbyVisionRow");
  const _0x293abb = document.getElementById("settingPolarisDolbyVisionVal");
  const _0x130e6e = document.getElementById("settingPlayerEngineRow");
  const _0x3dcce3 = document.getElementById("settingPlayerEngineVal");
  const _0x27c5bb = document.getElementById("settingMpvLaunchModeRow");
  const _0x185039 = document.getElementById("settingMpvLaunchModeVal");
  const _0x6a4848 = document.getElementById("settingUIModeRow");
  const _0x40084a = document.getElementById("settingUIModeVal");
  let _0x421bbc = 0;
  const _0x5b256d = {
    playlist: [],
    currentId: null
  };
  window._playerState = _0x5b256d;
  window._currentEpisodeInfo = null;
  let _0x153bb6 = null;
  let _0x2f7fb6 = null;
  let _0x173a19 = false;
  let _0x2e14ed = true;
  let _0xb3922c = false;
  let _0x219772 = false;
  let _0x24a96b = null;
  let _0x3b971e = false;
  let _0x1fbcb3 = 0;
  const _0xdf971a = {};
  const _0xbd53d8 = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: "base"
  });
  let _0x5ebd7c = false;
  let _0x1d2b8b = null;
  let _0x40eae0 = null;
  let _0x22cc46 = 1;
  let _0x4db4d1 = false;
  let _0x8ed70 = "off";
  let _0x503480 = false;
  let _0x337cc3 = false;
  let _0x195ba3 = false;
  let _0xddba53 = false;
  let _0x1bcb92 = "native";
  let _0x282431 = 0;
  let _0x1c1178 = false;
  let _0x5ce789 = null;
  let _0x4c5146 = false;
  let _0x516a42 = false;
  const _0x14a18f = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z\"/></svg>";
  function _0x34ff01(_0x26a591, _0x50af85) {
    if (!_0x26a591) {
      return null;
    }
    if (_0x26a591 instanceof Element) {
      return _0x26a591.closest(_0x50af85);
    }
    if (_0x26a591 && _0x26a591.parentElement) {
      return _0x26a591.parentElement.closest(_0x50af85);
    }
    return null;
  }
  function _0x344842(_0xc2e5d7, _0x3e9e40, _0x44016d) {
    return Math.max(_0x3e9e40, Math.min(_0x44016d, _0xc2e5d7));
  }
  function _0x11d4e8(_0x521668) {
    if (!isFinite(_0x521668) || _0x521668 < 0) {
      return "0:00";
    }
    const _0x31a5f0 = Math.floor(_0x521668 / 3600);
    const _0x43ab62 = Math.floor(_0x521668 % 3600 / 60);
    const _0x479a21 = Math.floor(_0x521668 % 60);
    if (_0x31a5f0 > 0) {
      return _0x31a5f0 + ":" + _0x43ab62.toString().padStart(2, "0") + ":" + _0x479a21.toString().padStart(2, "0");
    } else {
      return _0x43ab62 + ":" + _0x479a21.toString().padStart(2, "0");
    }
  }
  function _0xb63167(_0x3ed141) {
    if (!isFinite(_0x3ed141) || _0x3ed141 < 0) {
      return "00:00:00";
    }
    const _0x49d91b = Math.floor(_0x3ed141 / 3600);
    const _0x3f2df3 = Math.floor(_0x3ed141 % 3600 / 60);
    const _0x5cd085 = Math.floor(_0x3ed141 % 60);
    return _0x49d91b.toString().padStart(2, "0") + ":" + _0x3f2df3.toString().padStart(2, "0") + ":" + _0x5cd085.toString().padStart(2, "0");
  }
  function _0x2f55c8(_0x1313e1, _0x1b6cbd = "") {
    const _0x488476 = document.createElement("div");
    _0x488476.className = "toast";
    _0x488476.style.cssText = "position:fixed;top:80px;left:50%;transform:translateX(-50%);z-index:2147483647;";
    const _0x13f0b3 = "<span>" + _0x1313e1 + "</span>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x488476, _0x13f0b3, "set", "I_CLOUD_FEATURE")) {
      _0x488476.innerHTML = _0x13f0b3;
    }
    document.body.appendChild(_0x488476);
    setTimeout(() => {
      _0x488476.classList.add("out");
      setTimeout(() => _0x488476.remove(), 300);
    }, 2500);
  }
  function _0x44bb92(_0x12a9ca, _0x20190f) {
    return new Promise(_0x38d67d => {
      const _0x4fbe30 = document.getElementById("cosDialogOverlay");
      const _0x119cd6 = document.getElementById("cosDialogTitle");
      const _0x204e27 = document.getElementById("cosDialogInput");
      const _0x32b6b6 = document.getElementById("cosDialogMessage");
      const _0x58d406 = document.getElementById("cosDialogOk");
      const _0x434a73 = document.getElementById("cosDialogCancel");
      if (!_0x4fbe30) {
        _0x38d67d(null);
        return;
      }
      _0x119cd6.textContent = _0x12a9ca || "";
      _0x204e27.value = _0x20190f || "";
      _0x204e27.style.display = "block";
      _0x32b6b6.style.display = "none";
      _0x4fbe30.classList.add("active");
      _0x204e27.focus();
      function _0x4b6194() {
        _0x4fbe30.classList.remove("active");
        _0x58d406.onclick = null;
        _0x434a73.onclick = null;
        _0x204e27.onkeydown = null;
      }
      _0x58d406.onclick = () => {
        const _0x9b9f57 = _0x204e27.value;
        _0x4b6194();
        _0x38d67d(_0x9b9f57);
      };
      _0x434a73.onclick = () => {
        _0x4b6194();
        _0x38d67d(null);
      };
      _0x204e27.onkeydown = _0x4f68dd => {
        if (_0x4f68dd.key === "Enter") {
          _0x4f68dd.preventDefault();
          _0x58d406.click();
        } else if (_0x4f68dd.key === "Escape") {
          _0x434a73.click();
        }
      };
    });
  }
  function _0x46c314(_0x3daca8) {
    return new Promise(_0x164e7d => {
      const _0x332e8e = document.getElementById("cosDialogOverlay");
      const _0x3cb31f = document.getElementById("cosDialogTitle");
      const _0x24ed59 = document.getElementById("cosDialogInput");
      const _0x1f892f = document.getElementById("cosDialogMessage");
      const _0x4a6d1c = document.getElementById("cosDialogOk");
      const _0x136282 = document.getElementById("cosDialogCancel");
      if (!_0x332e8e) {
        _0x164e7d();
        return;
      }
      _0x3cb31f.textContent = "提示";
      _0x1f892f.textContent = _0x3daca8 || "";
      _0x1f892f.style.display = "block";
      _0x24ed59.style.display = "none";
      _0x136282.style.display = "none";
      _0x332e8e.classList.add("active");
      function _0x129a1c() {
        _0x332e8e.classList.remove("active");
        _0x4a6d1c.onclick = null;
        _0x136282.style.display = "";
      }
      _0x4a6d1c.onclick = () => {
        _0x129a1c();
        _0x164e7d();
      };
    });
  }
  function _0x1650fb(_0x48e5c8) {
    return new Promise(_0x1444e4 => {
      const _0x591f6f = document.getElementById("cosDialogOverlay");
      const _0x351582 = document.getElementById("cosDialogTitle");
      const _0x9d51f5 = document.getElementById("cosDialogInput");
      const _0x21023a = document.getElementById("cosDialogMessage");
      const _0x5b90c4 = document.getElementById("cosDialogOk");
      const _0x198f31 = document.getElementById("cosDialogCancel");
      if (!_0x591f6f) {
        _0x1444e4(false);
        return;
      }
      _0x351582.textContent = "确认";
      _0x21023a.textContent = _0x48e5c8 || "";
      _0x21023a.style.display = "block";
      _0x9d51f5.style.display = "none";
      _0x198f31.style.display = "";
      _0x591f6f.classList.add("active");
      function _0x5d7f67() {
        _0x591f6f.classList.remove("active");
        _0x5b90c4.onclick = null;
        _0x198f31.onclick = null;
      }
      _0x5b90c4.onclick = () => {
        _0x5d7f67();
        _0x1444e4(true);
      };
      _0x198f31.onclick = () => {
        _0x5d7f67();
        _0x1444e4(false);
      };
    });
  }
  try {
    window.cosDialogConfirm = _0x1650fb;
  } catch (_0x3cbc67) {}
  try {
    window.cosDialogRoutePrompt = _0x2d2116;
    window.cosDialogAlert = _0x46c314;
  } catch (_0x46b19f) {}
  function _0x2d2116(_0x4c12e4, _0x58e04e) {
    return new Promise(_0x2afddb => {
      const _0x341e5f = document.getElementById("cosDialogOverlay");
      const _0x15e724 = document.getElementById("cosDialogTitle");
      const _0x3e9023 = document.getElementById("cosDialogInput");
      const _0x423d95 = document.getElementById("cosDialogRouteRow");
      const _0x145d9b = document.getElementById("cosDialogRouteProto");
      const _0x3d7489 = document.getElementById("cosDialogProtoLabel");
      const _0x1f377e = document.getElementById("cosDialogProtoDropdown");
      const _0x251761 = document.getElementById("cosDialogRouteAddr");
      const _0x41aaeb = document.getElementById("cosDialogRoutePort");
      const _0x4ad3bb = document.getElementById("cosDialogMessage");
      const _0x10a789 = document.getElementById("cosDialogOk");
      const _0xeb4dab = document.getElementById("cosDialogCancel");
      if (!_0x341e5f) {
        _0x2afddb(null);
        return;
      }
      _0x15e724.textContent = _0x4c12e4 || "";
      _0x3e9023.style.display = "none";
      _0x4ad3bb.style.display = "none";
      _0x423d95.style.display = "flex";
      var _0x2d4441 = _0x58e04e && _0x58e04e.defaultProto || "https://";
      _0x145d9b.dataset.value = _0x2d4441;
      _0x3d7489.textContent = _0x2d4441;
      _0x1f377e.querySelectorAll(".cos-dialog-proto-dropdown-item").forEach(function (_0x2ad10b) {
        _0x2ad10b.classList.toggle("active", _0x2ad10b.dataset.proto === _0x2d4441);
      });
      _0x251761.value = "";
      if (_0x41aaeb) {
        _0x41aaeb.value = "";
      }
      _0x341e5f.classList.add("active");
      _0x251761.focus();
      function _0x5cb2c1(_0x4b8cd4) {
        _0x4b8cd4.stopPropagation();
        _0x1f377e.classList.toggle("show");
      }
      function _0xf5ba76(_0x256738) {
        var _0x5f1213 = _0x256738.target.closest(".cos-dialog-proto-dropdown-item");
        if (!_0x5f1213) {
          return;
        }
        var _0x121654 = _0x5f1213.dataset.proto;
        _0x145d9b.dataset.value = _0x121654;
        _0x3d7489.textContent = _0x121654;
        _0x1f377e.querySelectorAll(".cos-dialog-proto-dropdown-item").forEach(function (_0x19b5b6) {
          _0x19b5b6.classList.toggle("active", _0x19b5b6.dataset.proto === _0x121654);
        });
        _0x1f377e.classList.remove("show");
      }
      function _0x46f512(_0x25dd4c) {
        if (!_0x145d9b.contains(_0x25dd4c.target)) {
          _0x1f377e.classList.remove("show");
        }
      }
      _0x145d9b.addEventListener("click", _0x5cb2c1);
      _0x1f377e.addEventListener("click", _0xf5ba76);
      document.addEventListener("click", _0x46f512, true);
      function _0x3e0321() {
        _0x341e5f.classList.remove("active");
        _0x423d95.style.display = "none";
        _0x3e9023.style.display = "block";
        _0x10a789.onclick = null;
        _0xeb4dab.onclick = null;
        _0x251761.onkeydown = null;
        if (_0x41aaeb) {
          _0x41aaeb.onkeydown = null;
        }
        _0x145d9b.removeEventListener("click", _0x5cb2c1);
        _0x1f377e.removeEventListener("click", _0xf5ba76);
        document.removeEventListener("click", _0x46f512, true);
        _0x1f377e.classList.remove("show");
      }
      _0x10a789.onclick = () => {
        const _0x2d986e = _0x251761.value.trim();
        const _0x4ee63f = _0x41aaeb ? _0x41aaeb.value.trim() : "";
        let _0xbb0aee = "";
        if (_0x2d986e) {
          _0xbb0aee = _0x145d9b.dataset.value + _0x2d986e;
          if (_0x4ee63f && _0x2d986e.indexOf(":") === -1) {
            _0xbb0aee += ":" + _0x4ee63f;
          }
        }
        _0x3e0321();
        _0x2afddb(_0xbb0aee || null);
      };
      _0xeb4dab.onclick = () => {
        _0x3e0321();
        _0x2afddb(null);
      };
      _0x251761.onkeydown = _0x188ca0 => {
        if (_0x188ca0.key === "Enter") {
          _0x188ca0.preventDefault();
          _0x10a789.click();
        } else if (_0x188ca0.key === "Escape") {
          _0xeb4dab.click();
        }
      };
      if (_0x41aaeb) {
        _0x41aaeb.onkeydown = _0x52b6cf => {
          if (_0x52b6cf.key === "Enter") {
            _0x52b6cf.preventDefault();
            _0x10a789.click();
          } else if (_0x52b6cf.key === "Escape") {
            _0xeb4dab.click();
          }
        };
      }
    });
  }
  function _0x19d808(_0x193326, _0x457599) {
    if (!_0x193326) {
      return;
    }
    _0x193326.onclick = _0x248057 => {
      _0x248057.stopPropagation();
      _0x457599();
    };
  }
  function _0x27c3fc() {
    _0x217ca0.classList.toggle("playing", !_0xb01958.paused);
  }
  function _0x31f01a(_0x3d317e) {
    return String(_0x3d317e).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
  }
  function _0x2f4d8f() {
    try {
      _0x38662b.value = "";
    } catch {}
    try {
      _0x2c4219.value = "";
    } catch {}
    try {
      _0x5cbac8.value = "";
    } catch {}
  }
  async function _0x33e945(_0x8a408a) {
    try {
      if (!_0x8a408a) {
        return false;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(_0x8a408a);
        return true;
      }
      const _0x1fca0d = document.createElement("textarea");
      _0x1fca0d.value = _0x8a408a;
      _0x1fca0d.style.position = "fixed";
      _0x1fca0d.style.left = "-9999px";
      document.body.appendChild(_0x1fca0d);
      _0x1fca0d.focus();
      _0x1fca0d.select();
      const _0x16cbdb = document.execCommand("copy");
      _0x1fca0d.remove();
      return _0x16cbdb;
    } catch {
      return false;
    }
  }
  async function _0x5e6ebf() {
    const _0x437405 = (_0x1ea1e4 && _0x1ea1e4.textContent || "").trim();
    if (!_0x437405 || _0x437405 === "--") {
      _0x2f55c8("暂无设备ID", "⚠");
      return;
    }
    const _0x528d1b = await _0x33e945(_0x437405);
    _0x2f55c8(_0x528d1b ? "设备ID已复制" : "复制失败", _0x528d1b ? "📋" : "⚠");
  }
  if (_0x4d7f68) {
    _0x4d7f68.addEventListener("click", _0x2f8a8b => {
      _0x2f8a8b.stopPropagation();
      _0x5e6ebf();
    });
  }
  if (_0x2296be) {
    _0x2296be.addEventListener("click", async _0x485dd7 => {
      _0x485dd7.stopPropagation();
      const _0x1fb2a8 = (_0x12dac5 && _0x12dac5.textContent || "").trim();
      if (!_0x1fb2a8 || _0x1fb2a8 === "--") {
        _0x2f55c8("暂无设备ID", "⚠");
        return;
      }
      const _0x4126aa = await _0x33e945(_0x1fb2a8);
      _0x2f55c8(_0x4126aa ? "设备ID已复制" : "复制失败", _0x4126aa ? "📋" : "⚠");
    });
  }
  let _0x25d3e5 = null;
  let _0x161ee6 = 0;
  function _0x55c967(_0x122aa5 = false) {
    if (_0x3b971e) {
      return;
    }
    const _0x46c533 = performance.now();
    if (!_0x122aa5 && _0x46c533 - _0x161ee6 < 80) {
      return;
    }
    _0x161ee6 = _0x46c533;
    const _0x12f929 = window._getVideoElement ? window._getVideoElement() : _0xb01958;
    if (_0x12f929.duration && isFinite(_0x12f929.duration)) {
      _0x3f4363.textContent = _0x11d4e8(_0x12f929.duration);
      const _0x5ea517 = _0x344842(_0x12f929.currentTime / _0x12f929.duration, 0, 1) * 100;
      _0x25d919.style.width = _0x5ea517 + "%";
      _0x8d4aeb.textContent = _0x11d4e8(_0x12f929.currentTime);
      if (_0x2e14ed && _0x5b256d.currentId) {
        _0xdf971a[_0x5b256d.currentId] = _0x12f929.currentTime;
      }
    } else {
      _0x25d919.style.width = "0%";
      _0x8d4aeb.textContent = _0x11d4e8(_0x12f929.currentTime || 0);
    }
  }
  function _0x32909f() {
    if (_0x25d3e5) {
      return;
    }
    const _0x51ce92 = () => {
      const _0x27d842 = window._getVideoElement ? window._getVideoElement() : _0xb01958;
      if (_0x27d842 && _0x27d842.paused && !_0x3b971e) {
        _0x25d3e5 = null;
        return;
      }
      _0x55c967();
      _0x25d3e5 = requestAnimationFrame(_0x51ce92);
    };
    _0x25d3e5 = requestAnimationFrame(_0x51ce92);
  }
  function _0x79a94() {
    if (_0x25d3e5) {
      cancelAnimationFrame(_0x25d3e5);
      _0x25d3e5 = null;
    }
  }
  const _0x2fd164 = {
    warmFromUrl() {}
  };
  const _0x4210bb = {
    type: "SDR",
    analyze() {},
    applyFixer() {}
  };
  const _0x5574ad = {
    enabled: true,
    proxyPort: 19527,
    isElectron() {
      return typeof ipcRenderer !== "undefined";
    },
    shouldProxy(_0x13454d) {
      if (!this.enabled || !this.isElectron()) {
        return false;
      }
      if (!_0x13454d || typeof _0x13454d !== "string") {
        return false;
      }
      if (_0x13454d.startsWith("file://") || _0x13454d.startsWith("blob:")) {
        return false;
      }
      if (/\.(m3u8|mpd)(\?|$)/i.test(_0x13454d)) {
        return false;
      }
      if (/^https?:\/\//i.test(_0x13454d)) {
        if (/\.(mp4|mkv|avi|mov|webm|flv|wmv|m4v|ts|m2ts|mpg|mpeg)(\?|$)/i.test(_0x13454d)) {
          return true;
        }
        const _0x1e9249 = ["emby", "jellyfin", "plex", "alist", "clouddrive", "cd2", "115.com", "115cdn", "anxia.com", "aliyundrive", "alipan", "baidupcs", "baiduyun", "quark", "webdav", "dav", "nas", "synology", "qnap"];
        const _0x3311d4 = _0x13454d.toLowerCase();
        for (const _0x5ec80e of _0x1e9249) {
          if (_0x3311d4.includes(_0x5ec80e)) {
            return true;
          }
        }
        if (/\/Videos\/[^/]+\/stream\b/i.test(_0x13454d)) {
          return true;
        }
      }
      return false;
    },
    async getProxyUrl(_0x2547f1) {
      if (!this.isElectron()) {
        return _0x2547f1;
      }
      try {
        const _0x438b07 = await ipcRenderer.invoke("proxy-get-url", _0x2547f1);
        return _0x438b07 || _0x2547f1;
      } catch (_0x5cda5c) {
        console.error("[VideoProxy] 获取代理URL失败:", _0x5cda5c);
        return _0x2547f1;
      }
    },
    async preheat(_0x1b103b, _0x2781bf) {
      if (!this.isElectron() || !this.shouldProxy(_0x1b103b)) {
        return;
      }
      try {
        let _0x3cc5ad;
        if (_0x2781bf && typeof _0x2781bf === "object") {
          _0x3cc5ad = await ipcRenderer.invoke("proxy-preheat", _0x1b103b, _0x2781bf);
        } else {
          _0x3cc5ad = await ipcRenderer.invoke("proxy-preheat", _0x1b103b);
        }
        if (_0x3cc5ad && _0x3cc5ad.success) {
          console.log("[VideoProxy] 预热完成:", _0x1b103b.slice(-40), _0x3cc5ad.cachedBytes || 0, "/", _0x3cc5ad.requestedBytes || 0);
        } else {
          console.warn("[VideoProxy] 预热未完成:", _0x3cc5ad && _0x3cc5ad.reason || "unknown", _0x1b103b.slice(-40));
        }
      } catch (_0x2c1ec0) {
        console.error("[VideoProxy] 预热失败:", _0x2c1ec0);
      }
    },
    _lastDetailPreheatUrl: null,
    _detailPreheatUrls: [],
    _detailPreheatDebounceTimer: null,
    async preheatDetail(_0x3cb91a) {
      if (!_0x4f493a()) {
        return;
      }
      if (!_0x3cb91a || typeof _0x3cb91a !== "string") {
        return;
      }
      if (!this.isElectron() || !this.shouldProxy(_0x3cb91a)) {
        return;
      }
      if (this._lastDetailPreheatUrl === _0x3cb91a) {
        return;
      }
      if (this._lastDetailPreheatUrl) {
        try {
          ipcRenderer.invoke("proxy-cancel-url", this._lastDetailPreheatUrl);
        } catch (_0x492530) {}
      }
      this._lastDetailPreheatUrl = _0x3cb91a;
      if (!Array.isArray(this._detailPreheatUrls)) {
        this._detailPreheatUrls = [];
      }
      if (this._detailPreheatUrls.indexOf(_0x3cb91a) === -1) {
        this._detailPreheatUrls.push(_0x3cb91a);
      }
      if (this._detailPreheatDebounceTimer) {
        clearTimeout(this._detailPreheatDebounceTimer);
        this._detailPreheatDebounceTimer = null;
      }
      const _0x4be8f4 = this;
      const _0xe8812e = _0x3cb91a;
      this._detailPreheatDebounceTimer = setTimeout(async () => {
        _0x4be8f4._detailPreheatDebounceTimer = null;
        if (_0x4be8f4._lastDetailPreheatUrl !== _0xe8812e) {
          return;
        }
        try {
          const _0x5b22c9 = await ipcRenderer.invoke("proxy-preheat", _0xe8812e, {
            maxBytes: 20971520,
            cancellable: true,
            purpose: "detail-preload"
          });
          if (_0x5b22c9 && _0x5b22c9.success) {
            console.log("[详情·视频预热] ✓ 前 20MB 已预热:", _0xe8812e.slice(-40), _0x5b22c9.cachedBytes || 0, "/", _0x5b22c9.requestedBytes || 0);
          } else {
            console.warn("[详情·视频预热] 未完成:", _0x5b22c9 && _0x5b22c9.reason || "unknown", _0xe8812e.slice(-40));
          }
        } catch (_0x323850) {
          console.warn("[详情·视频预热] 失败:", _0x323850 && _0x323850.message);
        }
      }, 300);
    },
    clearAllDetailPreheat() {
      try {
        if (this._detailPreheatDebounceTimer) {
          clearTimeout(this._detailPreheatDebounceTimer);
          this._detailPreheatDebounceTimer = null;
        }
        var _0x4fa357 = Array.isArray(this._detailPreheatUrls) ? this._detailPreheatUrls : [];
        var _0x3568a8 = "";
        try {
          _0x3568a8 = typeof window !== "undefined" && window._mpvVideoPath ? String(window._mpvVideoPath) : "";
        } catch (_0x358b1a) {}
        var _0x229f45 = [];
        for (var _0xb41827 = 0; _0xb41827 < _0x4fa357.length; _0xb41827++) {
          if (_0x3568a8 && _0x4fa357[_0xb41827] === _0x3568a8) {
            _0x229f45.push(_0x4fa357[_0xb41827]);
            continue;
          }
          try {
            ipcRenderer.invoke("proxy-clear-url", _0x4fa357[_0xb41827]);
          } catch (_0x557efd) {}
        }
        this._detailPreheatUrls = _0x229f45;
        this._lastDetailPreheatUrl = null;
        try {
          if (typeof window._pwStopPreheatBarPolling === "function") {
            window._pwStopPreheatBarPolling();
          }
        } catch (_0x5be086) {}
        try {
          if (window._b4NextEpPreheatUrl) {
            ipcRenderer.invoke("proxy-clear-url", window._b4NextEpPreheatUrl);
            window._b4NextEpPreheatUrl = null;
          }
        } catch (_0x527ab3) {}
      } catch (_0x49ac8b) {}
    },
    async getCacheStatus(_0x743980) {
      if (!this.isElectron()) {
        return null;
      }
      try {
        return await ipcRenderer.invoke("proxy-cache-status", _0x743980);
      } catch (_0x3033c7) {
        return null;
      }
    },
    async getStats() {
      if (!this.isElectron()) {
        return null;
      }
      try {
        return await ipcRenderer.invoke("proxy-get-stats");
      } catch (_0x720796) {
        return null;
      }
    },
    async clearUrl(_0x882ec2) {
      if (!this.isElectron()) {
        return false;
      }
      try {
        return await ipcRenderer.invoke("proxy-clear-url", _0x882ec2);
      } catch (_0x4813f5) {
        return false;
      }
    },
    async clearAll() {
      if (!this.isElectron()) {
        return false;
      }
      try {
        const _0x507361 = await ipcRenderer.invoke("proxy-clear-all");
        if (_0x507361) {
          _0x2f55c8("遗留视频代理缓存已清除", "🗑️");
        }
        return _0x507361;
      } catch (_0x8f57bf) {
        return false;
      }
    },
    async toggle() {
      this.enabled = !this.enabled;
      if (this.isElectron()) {
        try {
          await ipcRenderer.invoke("cache-set-proxy-enabled", this.enabled);
        } catch (_0x16c7b2) {}
      }
      localStorage.setItem("cinema_proxy_cache_enabled", this.enabled ? "1" : "0");
      _0x2f55c8(this.enabled ? "图片缓存加速已开启" : "图片缓存加速已关闭", "🚀");
      return this.enabled;
    },
    async init() {
      const _0x56d561 = localStorage.getItem("cinema_proxy_cache_enabled");
      if (_0x56d561 !== null) {
        this.enabled = _0x56d561 === "1";
      }
      if (this.isElectron()) {
        try {
          const _0x451823 = await ipcRenderer.invoke("cache-get-settings");
          if (_0x451823 && typeof _0x451823.proxyCacheEnabled === "boolean") {
            this.enabled = _0x451823.proxyCacheEnabled;
          }
        } catch (_0x10fd42) {}
      }
      console.log("[VideoProxy] 初始化完成, 启用状态:", this.enabled);
    }
  };
  window.VideoProxyCache = _0x5574ad;
  function _0x1b5fba() {
    if (_0x5b256d.playlist.length <= 1) {
      return null;
    }
    const _0x25ff24 = _0x5b256d.playlist.findIndex(_0x3d4e07 => _0x3d4e07.id === _0x5b256d.currentId);
    if (_0x25ff24 === -1) {
      return null;
    }
    const _0x485fac = (_0x25ff24 + 1) % _0x5b256d.playlist.length;
    const _0x5e84b9 = _0x5b256d.playlist[_0x485fac];
    if (_0x5e84b9) {
      return _0x5e84b9.url;
    } else {
      return null;
    }
  }
  function _0xaa41e5(_0x3ac9d7, _0x35be7f, _0x197ab3) {
    if (!_0x3ac9d7 || !_0x35be7f) {
      return;
    }
    const _0xadfa27 = _0x197ab3?.gap ?? 12;
    const _0x2b44dc = _0x197ab3?.pad ?? 12;
    const _0x1e8042 = _0x35be7f.getBoundingClientRect();
    const _0x34efe8 = _0x3ac9d7.offsetWidth || (_0x197ab3?.fallbackW ?? 240);
    const _0x3e5c56 = _0x3ac9d7.offsetHeight || (_0x197ab3?.fallbackH ?? 220);
    let _0x15ba3c;
    if (_0x197ab3?.align === "right") {
      _0x15ba3c = _0x1e8042.right - _0x34efe8;
    } else if (_0x197ab3?.align === "left") {
      _0x15ba3c = _0x1e8042.left;
    } else {
      _0x15ba3c = _0x1e8042.left + _0x1e8042.width / 2 - _0x34efe8 / 2;
    }
    _0x15ba3c = _0x344842(_0x15ba3c, _0x2b44dc, window.innerWidth - _0x34efe8 - _0x2b44dc);
    let _0x2ba4e9 = window.innerHeight - _0x1e8042.top + _0xadfa27;
    _0x2ba4e9 = _0x344842(_0x2ba4e9, _0x2b44dc, window.innerHeight - _0x3e5c56 - _0x2b44dc);
    _0x3ac9d7.style.left = _0x15ba3c + "px";
    _0x3ac9d7.style.bottom = _0x2ba4e9 + "px";
  }
  function _0x24f1ac() {
    if (_0x219772) {
      _0xaa41e5(_0x2dc9cf, _0xcdb6ba, {
        align: "right",
        fallbackW: 240,
        fallbackH: 280,
        gap: 58,
        pad: 12
      });
    }
  }
  function _0x21bce8() {
    if (_0x503480) {
      _0xaa41e5(_0x4c59cb, _0xabc4be, {
        align: "center",
        fallbackW: 240,
        fallbackH: 240,
        gap: 58,
        pad: 12
      });
    }
  }
  function _0x1ebadd() {
    if (_0x337cc3) {
      _0xaa41e5(_0x41ae7f, _0x207170, {
        align: "center",
        fallbackW: 210,
        fallbackH: 220,
        gap: 58,
        pad: 12
      });
    }
  }
  function _0x50c884() {
    if (_0x195ba3) {
      _0xaa41e5(_0x30f016, _0x31a71a, {
        align: "center",
        fallbackW: 210,
        fallbackH: 220,
        gap: 58,
        pad: 12
      });
    }
  }
  function _0x370d1a() {
    if (_0xddba53) {
      _0xaa41e5(_0x44d5c1, _0x21c35d, {
        align: "center",
        fallbackW: 280,
        fallbackH: 320,
        gap: 58,
        pad: 12
      });
    }
  }
  function _0x329292(_0x344b00) {
    if (!_0x21c35d) {
      return;
    }
    const _0x6b4a46 = _0x21c35d.querySelector(".pro-img-style");
    if (!_0x6b4a46) {
      return;
    }
    const _0x2b8508 = {
      off: "PRO",
      enhance: "PRO",
      hdr: "HDR+",
      pro: "PRO"
    };
    if (_0x344b00 === "off" || !_0x344b00) {
      _0x6b4a46.textContent = "PRO";
      _0x6b4a46.className = "pro-img-style";
    } else {
      _0x6b4a46.textContent = _0x2b8508[_0x344b00] || "PRO";
      _0x6b4a46.className = "pro-img-style filter-active-icon";
    }
  }
  function _0x36ac96() {
    if (!_0x7e1c5d) {
      return;
    }
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x7e1c5d, "", "set", "I_CLOUD_FEATURE")) {
      _0x7e1c5d.innerHTML = "";
    }
    let _0x1382b4 = false;
    if (typeof window.ProGuard !== "undefined" && window.ProGuard.isInitialized && window.ProGuard.isInitialized()) {
      const _0x149614 = window.ProGuard.getCachedProStatus();
      if (_0x149614 && _0x149614.verified) {
        _0x1382b4 = _0x149614.isPro;
        if (_0x149614.needsRefresh && window.ProGuard.refreshProStatus) {
          window.ProGuard.refreshProStatus().catch(() => {});
        }
      } else {
        if (typeof CinemaV10 !== "undefined" && CinemaV10.isPro && CinemaV10.isPro()) {
          _0x1382b4 = true;
        }
        if (!_0x1382b4) {
          const _0x488f49 = _0x127dd9.load();
          const _0x25335f = _0x127dd9.daysLeft(_0x488f49.expireAtMs, _0x488f49.isPermanent);
          _0x1382b4 = _0x25335f === Infinity || _0x25335f > 0;
        }
        if (window.ProGuard.refreshProStatus) {
          window.ProGuard.refreshProStatus().catch(() => {});
        }
      }
    } else {
      if (typeof CinemaV10 !== "undefined" && CinemaV10.isPro && CinemaV10.isPro()) {
        _0x1382b4 = true;
      }
      if (!_0x1382b4) {
        const _0x42c696 = _0x127dd9.load();
        const _0x3b36df = _0x127dd9.daysLeft(_0x42c696.expireAtMs, _0x42c696.isPermanent);
        _0x1382b4 = _0x3b36df === Infinity || _0x3b36df > 0;
      }
    }
    const _0x437d99 = typeof _0x4210bb !== "undefined" ? _0x4210bb.type : "SDR";
    const _0x31246d = _0x437d99 === "HDR" || _0x437d99 === "DOLBY";
    const _0x475968 = _0x437d99 === "DOLBY";
    const _0x2607f6 = "<svg viewBox=\"0 0 24 24\"><path d=\"M2 5v14h4.5c3.04 0 5.5-3.13 5.5-7s-2.46-7-5.5-7H2zm4.5 2c1.93 0 3.5 2.24 3.5 5s-1.57 5-3.5 5H4V7h2.5zM22 5h-4.5C14.46 5 12 8.13 12 12s2.46 7 5.5 7H22V5zm-4.5 12c-1.93 0-3.5-2.24-3.5-5s1.57-5 3.5-5H20v10h-2.5z\"/></svg>";
    {
      for (const _0x3536cf of _0x10cfb1) {
        if (_0x3536cf.id === "off") {
          continue;
        }
        const _0x40cd97 = document.createElement("div");
        const _0x177e3d = !_0x1382b4 && _0x3536cf.id !== "off";
        const _0x6ee7e7 = _0x3536cf.id === "hdr" && _0x31246d;
        _0x40cd97.className = "pro-mode-item" + (_0x221fdd === _0x3536cf.id ? " active" : "") + (_0x177e3d ? " locked" : "") + (_0x6ee7e7 ? " disabled" : "");
        let _0x441b67 = "icon-" + _0x3536cf.icon;
        let _0x180b9a = "";
        const _0x225f23 = {
          off: "",
          enhance: "PRO",
          vivid: "🎨",
          cinema: "🎬",
          soft: "👁",
          hdr: "HDR",
          denoise: "🔇",
          deband: "🌈",
          detail: "🔍",
          pro: "PRO",
          dolby: _0x2607f6
        };
        _0x180b9a = _0x225f23[_0x3536cf.icon] || "";
        const _0x27956a = "";
        if (_0x6ee7e7) {
          const _0x24d765 = "\n            <div class=\"pro-mode-icon " + _0x441b67 + "\" style=\"opacity: 0.4;\">" + _0x180b9a + "</div>\n            <div class=\"pro-mode-info\">\n              <div class=\"pro-mode-name\" style=\"opacity: 0.5;\">" + _0x31f01a(_0x3536cf.label) + "</div>\n              <div class=\"pro-mode-desc\" style=\"opacity: 0.5; color: #ff9500;\">HDR视频正在播放中</div>\n            </div>\n          ";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x40cd97, _0x24d765, "set", "I_CLOUD_FEATURE")) {
            _0x40cd97.innerHTML = _0x24d765;
          }
        } else {
          const _0x147381 = _0x3536cf.id === "enhance" && _0x475968;
          const _0x818798 = _0x147381 ? "杜比视界内容启用此滤镜可能导致颜色异常" : _0x177e3d ? "PRO专属" : _0x31f01a(_0x3536cf.sub);
          const _0x1bd494 = "\n            <div class=\"pro-mode-icon " + _0x441b67 + "\">" + _0x180b9a + "</div>\n            <div class=\"pro-mode-info\">\n              <div class=\"pro-mode-name\">" + _0x27956a + _0x31f01a(_0x3536cf.label) + "</div>\n              <div class=\"pro-mode-desc\"" + (_0x147381 ? " style=\"color: #ff9500;\"" : "") + ">" + _0x818798 + "</div>\n            </div>\n          ";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x40cd97, _0x1bd494, "set", "I_CLOUD_FEATURE")) {
            _0x40cd97.innerHTML = _0x1bd494;
          }
        }
        _0x40cd97.addEventListener("click", async _0x2654ed => {
          _0x2654ed.stopPropagation();
          if (_0x6ee7e7) {
            _0x2f55c8("⚠️ HDR视频正在播放中，HDR+视界不可用", "🎬");
            return;
          }
          if (_0x177e3d) {
            _0x2f55c8("此功能为PRO用户专属");
            _0x26424e();
            return;
          }
          _0x26424e();
          _0x221fdd = _0x3536cf.id;
          localStorage.setItem("cinema_filter", _0x3536cf.id);
          _0x329292(_0x3536cf.id);
          if (_0x3536cf.id !== "off") {
            if (!_0x173a19) {
              _0x173a19 = true;
              await _0x41d506(true);
            }
          }
        });
        _0x7e1c5d.appendChild(_0x40cd97);
      }
      const _0x35521e = _0x10cfb1.find(_0x4a7004 => _0x4a7004.id === "off");
      if (_0x35521e) {
        const _0x2d1a1f = document.createElement("div");
        _0x2d1a1f.className = "pro-mode-item item-off" + (_0x221fdd === "off" ? " active" : "");
        const _0x59d4af = "\n          <div class=\"pro-mode-icon icon-off\"></div>\n          <div class=\"pro-mode-info\">\n            <div class=\"pro-mode-name\">" + _0x31f01a(_0x35521e.label) + "</div>\n          </div>\n        ";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2d1a1f, _0x59d4af, "set", "I_CLOUD_FEATURE")) {
          _0x2d1a1f.innerHTML = _0x59d4af;
        }
        _0x2d1a1f.addEventListener("click", async _0x248571 => {
          _0x248571.stopPropagation();
          _0x26424e();
          _0x221fdd = "off";
          localStorage.setItem("cinema_filter", "off");
          _0x329292("off");
          if (_0x173a19) {
            _0x173a19 = false;
            await _0x41d506(false);
          }
        });
        _0x7e1c5d.appendChild(_0x2d1a1f);
      }
    }
  }
  function _0x2cbf22() {
    _0x537faf("proMode");
    _0x36ac96();
    _0x44d5c1.classList.add("open");
    _0x44d5c1.setAttribute("aria-hidden", "false");
    _0xddba53 = true;
    _0x21c35d.classList.add("active");
    requestAnimationFrame(_0x370d1a);
  }
  function _0x26424e() {
    if (!_0x44d5c1) {
      return;
    }
    _0x44d5c1.classList.remove("open");
    _0x44d5c1.setAttribute("aria-hidden", "true");
    _0xddba53 = false;
    _0x21c35d.classList.remove("active");
  }
  function _0x11a4b7() {
    if (_0xddba53) {
      _0x26424e();
    } else {
      _0x2cbf22();
    }
  }
  function _0x42d150(_0x216589) {
    if (!_0x1c1178 || !_0xde3e18 || !_0x216589) {
      return;
    }
    _0xde3e18.offsetHeight;
    _0x2dc9cf.offsetHeight;
    const _0x2d3f28 = _0xde3e18.offsetHeight || 260;
    const _0x182685 = _0xde3e18.offsetWidth || 260;
    const _0x4b88b2 = _0x2dc9cf.getBoundingClientRect();
    const _0x5cc0d8 = _0x216589.getBoundingClientRect();
    const _0x1e140b = 12;
    const _0x12921f = 12;
    const _0x317515 = document.fullscreenElement || document.webkitFullscreenElement;
    let _0x47906b;
    let _0x30a563;
    let _0x4022ec = 0;
    let _0x3aebc3 = 0;
    if (_0x317515) {
      const _0x48e828 = _0x317515.getBoundingClientRect();
      _0x47906b = _0x48e828.width;
      _0x30a563 = _0x48e828.height;
      _0x4022ec = _0x48e828.left;
      _0x3aebc3 = _0x48e828.top;
    } else {
      _0x47906b = window.innerWidth;
      _0x30a563 = window.innerHeight;
    }
    const _0x8b387d = _0x4b88b2.left - _0x4022ec;
    const _0x34f0d4 = _0x4b88b2.top - _0x3aebc3;
    const _0xc3aa93 = _0x5cc0d8.top - _0x3aebc3;
    const _0x2c4c4e = _0xc3aa93 + _0x5cc0d8.height / 2;
    const _0x1d8cc7 = _0x8b387d;
    if (_0x1d8cc7 > _0x182685 + _0x12921f) {
      const _0x2631b = Math.max(_0x1e140b, _0x8b387d - _0x182685 - _0x12921f);
      let _0x58a354 = _0x2c4c4e - _0x2d3f28 / 2;
      _0x58a354 = Math.max(_0x1e140b, Math.min(_0x58a354, _0x30a563 - _0x2d3f28 - _0x1e140b));
      _0xde3e18.style.left = _0x2631b + "px";
      _0xde3e18.style.right = "auto";
      _0xde3e18.style.bottom = "auto";
      _0xde3e18.style.top = _0x58a354 + "px";
    } else {
      const _0x4d9395 = _0x5cc0d8.left - _0x4022ec;
      let _0x416d18 = _0x4d9395 + _0x5cc0d8.width / 2 - _0x182685 / 2;
      _0x416d18 = Math.max(_0x1e140b, Math.min(_0x416d18, _0x47906b - _0x182685 - _0x1e140b));
      const _0xbc27ab = _0x30a563 - _0xc3aa93 + _0x12921f;
      const _0x19bd0d = Math.max(_0x1e140b, Math.min(_0xbc27ab, _0x30a563 - _0x2d3f28 - _0x1e140b));
      _0xde3e18.style.left = _0x416d18 + "px";
      _0xde3e18.style.right = "auto";
      _0xde3e18.style.top = "auto";
      _0xde3e18.style.bottom = _0x19bd0d + "px";
    }
  }
  function _0x44a5cd(_0x1aa2c6) {
    if (!_0x4c5146 || !_0x336776) {
      return;
    }
    const _0x580871 = 12;
    const _0x44b0c5 = 12;
    const _0x4846a7 = _0x336776.offsetWidth || 260;
    const _0x38068c = _0x336776.offsetHeight || 320;
    if (_0x1aa2c6 && _0x1aa2c6.id === "titlebar-pro-btn") {
      const _0x555d2d = _0x1aa2c6.getBoundingClientRect();
      let _0x1ab699 = _0x555d2d.right - _0x4846a7;
      let _0x19c322 = _0x555d2d.bottom + _0x580871;
      if (_0x1ab699 < _0x44b0c5) {
        _0x1ab699 = _0x44b0c5;
      }
      if (_0x1ab699 + _0x4846a7 > window.innerWidth - _0x44b0c5) {
        _0x1ab699 = window.innerWidth - _0x4846a7 - _0x44b0c5;
      }
      if (_0x19c322 + _0x38068c > window.innerHeight - _0x44b0c5) {
        _0x19c322 = window.innerHeight - _0x38068c - _0x44b0c5;
      }
      _0x336776.style.left = _0x1ab699 + "px";
      _0x336776.style.top = _0x19c322 + "px";
      _0x336776.style.bottom = "auto";
      return;
    }
    const _0x1972b0 = _0x2dc9cf.getBoundingClientRect();
    let _0x1ac160 = _0x1972b0.left - _0x4846a7 - _0x580871;
    if (_0x1ac160 < _0x44b0c5) {
      _0x1ac160 = _0x1972b0.right + _0x580871;
    }
    if (_0x1ac160 + _0x4846a7 > window.innerWidth - _0x44b0c5) {
      _0x1ac160 = (window.innerWidth - _0x4846a7) / 2;
    }
    let _0xbfc2a2 = _0x1972b0.top + (_0x1972b0.height - _0x38068c) / 2;
    _0xbfc2a2 = Math.max(_0x44b0c5, Math.min(_0xbfc2a2, window.innerHeight - _0x38068c - _0x44b0c5));
    _0x336776.style.left = _0x1ac160 + "px";
    _0x336776.style.top = _0xbfc2a2 + "px";
    _0x336776.style.bottom = "auto";
  }
  function _0xda76a1() {
    const _0x249122 = () => {
      requestAnimationFrame(() => {
        _0x24f1ac();
        _0x21bce8();
        _0x1ebadd();
        _0x50c884();
        _0x370d1a();
        if (_0x1c1178) {
          const _0x18c326 = {
            overlayMode: _0x18dbae,
            cache: _0x20f673,
            uiMode: _0x6a4848,
            startupPage: _0x36bb10,
            gpu: _0x1d5386,
            mpvQuality: _0x5cb852,
            mpvFullscreen: _0x4259ac,
            polarisDolbyVision: _0x40807e,
            mpvCache: _0xc525ae,
            danmakuApi: _0x4e4804,
            subtitleApi: _0x35ebfe,
            playerEngine: _0x130e6e
          };
          const _0x47f2f0 = _0x18c326[_0x5ce789] || _0x5cb852 || _0xc525ae;
          _0x42d150(_0x47f2f0);
        }
        if (_0x4c5146) {
          _0x44a5cd(window._vipSheetAnchor || _0x5c999d);
        }
      });
    };
    _0x249122();
    setTimeout(_0x249122, 100);
    setTimeout(_0x249122, 300);
  }
  function _0x32f592() {
    _0x219772 = false;
    _0x2dc9cf.classList.remove("visible");
    if (_0xcdb6ba) {
      _0xcdb6ba.classList.remove("active");
    }
    var _0x24fb90 = document.getElementById("settingsPanelOverlay");
    if (_0x24fb90) {
      _0x24fb90.classList.remove("visible");
    }
    try {
      _0x2dc9cf.style.zIndex = "";
      _0x2dc9cf.style.left = "";
      _0x2dc9cf.style.top = "";
      _0x2dc9cf.style.bottom = "";
      _0x2dc9cf.style.right = "";
      if (_0x24fb90) {
        _0x24fb90.style.zIndex = "";
      }
    } catch (_0x5ce3db) {}
  }
  window.closeSettingsPanel = _0x32f592;
  function _0x1d37a3() {
    if (!_0x19a062) {
      return;
    }
    _0x19a062.classList.remove("open");
    _0x5ebd7c = false;
    if (_0x50e731) {
      _0x50e731.setAttribute("aria-hidden", "true");
    }
    clearTimeout(_0x1d2b8b);
    _0x1d2b8b = null;
  }
  function _0x21e910() {
    _0x4c59cb.classList.remove("open");
    _0x4c59cb.setAttribute("aria-hidden", "true");
    _0x503480 = false;
    if (_0xabc4be) {
      _0xabc4be.classList.remove("active");
    }
  }
  window.closeSubtitleSheet = _0x21e910;
  function _0xb2b5e7() {
    _0x41ae7f.classList.remove("open");
    _0x41ae7f.setAttribute("aria-hidden", "true");
    _0x337cc3 = false;
    if (_0x207170) {
      _0x207170.classList.remove("active");
    }
  }
  function _0x44373a() {
    _0x30f016.classList.remove("open");
    _0x30f016.setAttribute("aria-hidden", "true");
    _0x195ba3 = false;
    if (_0x31a71a) {
      _0x31a71a.classList.remove("active");
    }
  }
  function _0x927254() {
    _0xde3e18.classList.remove("open");
    _0xde3e18.setAttribute("aria-hidden", "true");
    _0x1c1178 = false;
    _0x5ce789 = null;
    _0x5a84a9();
  }
  function _0x2064bc() {
    if (!_0x336776) {
      _0x4c5146 = false;
      return;
    }
    _0x336776.classList.remove("open");
    _0x336776.setAttribute("aria-hidden", "true");
    _0x4c5146 = false;
    if (_0x26b43f) {
      _0x26b43f.style.display = "none";
    }
    if (_0x103feb) {
      _0x103feb.style.display = "none";
    }
    if (_0x165739) {
      _0x165739.value = "";
    }
    const _0x53ee03 = _0x127dd9.load();
    const _0x2d776e = _0x127dd9.daysLeft(_0x53ee03.expireAtMs, _0x53ee03.isPermanent);
    const _0x39a837 = !!_0x53ee03.isPermanent;
    if (_0x21d9ef) {
      _0x21d9ef.style.display = _0x39a837 ? "none" : "block";
    }
    if (_0xce946d) {
      _0xce946d.style.display = _0x39a837 ? "block" : "none";
    }
  }
  function _0x537faf(_0x5bfb87) {
    const _0x1f6655 = _0x5bfb87 === "settings" || _0x5bfb87 === "settings+settingsOption";
    const _0xdec34b = _0x5bfb87 === "settingsOption" || _0x5bfb87 === "settings+settingsOption";
    if (_0x5bfb87 !== "vol") {
      _0x1d37a3();
    }
    if (_0x5bfb87 !== "subtitle") {
      _0x21e910();
    }
    if (_0x5bfb87 !== "speed") {
      _0xb2b5e7();
    }
    if (_0x5bfb87 !== "quality") {
      _0x44373a();
    }
    if (_0x5bfb87 !== "proMode") {
      _0x26424e();
    }
    if (!_0xdec34b) {
      _0x927254();
    }
    if (_0x5bfb87 !== "vip") {
      _0x2064bc();
    }
    if (!_0x1f6655) {
      _0x32f592();
    }
  }
  let _0x566fe5 = false;
  function _0x1b6a9a() {
    return;
  }
  function _0x8d2224() {
    return;
  }
  function _0x54c091() {
    return;
  }
  function _0x42e3d7() {
    return;
  }
  function _0x2254e8() {
    if (!document.fullscreenElement) {
      (_0x217ca0 && _0x217ca0.requestFullscreen ? _0x217ca0.requestFullscreen() : document.body.requestFullscreen()).catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }
  function _0x28c35e() {
    return;
  }
  document.addEventListener("fullscreenchange", _0xda76a1);
  window.addEventListener("resize", _0xda76a1);
  function _0x28c35e() {
    const _0x1d2a63 = _0xb01958.paused ? "M8 5v14l11-7z" : "M6 19h4V5H6v14zm8-14v14h4V5h-4z";
    const _0x30b681 = "<path d=\"" + _0x1d2a63 + "\"/>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x746b11, _0x30b681, "set", "I_CLOUD_FEATURE")) {
      _0x746b11.innerHTML = _0x30b681;
    }
    if (_0xb01958.paused) {
      _0x53fd40.classList.add("visible");
      _0x217ca0.classList.remove("hide-cursor");
    }
  }
  async function _0x42de32() {
    return;
  }
  let _0x423688 = false;
  _0xb01958.onplay = () => {
    _0x28c35e();
    _0x32909f();
    _0x153bb6 = setTimeout(_0x54c091, 3000);
    _0x423688 = false;
    try {
      if (window.UIChromeController) {
        window.UIChromeController.update();
      }
    } catch (_0x22d738) {}
    try {
      if (window._aiPredictive && window._aiPredictive.recordPlayEvent) {
        window._aiPredictive.recordPlayEvent();
      }
      if (window._aiImplicit && window._aiImplicit.recordWatchingTime) {
        window._aiImplicit.recordWatchingTime();
      }
    } catch (_0x2da4da) {
      console.warn("[AI记录] 播放事件记录失败:", _0x2da4da);
    }
    try {
      if (window.PlaybackStateAwareness) {
        window.PlaybackStateAwareness.onPlay();
      }
      if (window.ProactiveCareSystem) {
        window.ProactiveCareSystem.startSessionTracking();
      }
      if (window.MultiDeviceSync && window.currentVideoTitle) {
        window.MultiDeviceSync.savePlaybackProgress(window.currentVideoTitle, {
          currentTime: _0xb01958.currentTime,
          duration: _0xb01958.duration,
          percentage: _0xb01958.duration ? Math.round(_0xb01958.currentTime / _0xb01958.duration * 100) : 0
        });
      }
    } catch (_0x5b5b85) {
      console.warn("[21子系统] 播放事件记录失败:", _0x5b5b85);
    }
  };
  _0xb01958.onpause = () => {
    _0x28c35e();
    _0x1b6a9a();
    _0x42de32();
    try {
      if (window.UIChromeController) {
        window.UIChromeController.update();
      }
    } catch (_0x469412) {}
    try {
      if (window._aiPredictive && window._aiPredictive.recordPauseEvent) {
        window._aiPredictive.recordPauseEvent();
      }
    } catch (_0x5be054) {
      console.warn("[AI记录] 暂停事件记录失败:", _0x5be054);
    }
    try {
      if (window.PlaybackStateAwareness) {
        window.PlaybackStateAwareness.onPause();
      }
      if (window.MultiDeviceSync && window.currentVideoTitle) {
        window.MultiDeviceSync.savePlaybackProgress(window.currentVideoTitle, {
          currentTime: _0xb01958.currentTime,
          duration: _0xb01958.duration,
          percentage: _0xb01958.duration ? Math.round(_0xb01958.currentTime / _0xb01958.duration * 100) : 0
        });
      }
    } catch (_0x2b9abf) {
      console.warn("[21子系统] 暂停事件记录失败:", _0x2b9abf);
    }
  };
  _0xb01958.ontimeupdate = () => {
    _0x55c967(true);
    if (!_0x423688 && _0xb01958.duration && _0xb01958.currentTime / _0xb01958.duration > 0.5) {
      _0x423688 = true;
      const _0x4cf569 = _0x1b5fba();
      if (_0x4cf569) {
        console.log("[预加载] 播放超过50%，预加载下一集");
        _0x4cf569;
      }
    }
    var _0x36372e = Date.now();
    if (!window._lastSaveTs) {
      window._lastSaveTs = 0;
    }
    if (_0x36372e - window._lastSaveTs > 30000) {
      window._lastSaveTs = _0x36372e;
      try {
        _0x42de32();
      } catch (_0x4a4efd) {
        console.warn("[B2.7 节流保存失败]", _0x4a4efd);
      }
    }
  };
  _0xb01958.onseeked = () => {
    _0x55c967(true);
    try {
      if (window._aiPredictive && window._aiPredictive.recordSeekEvent) {
        window._aiPredictive.recordSeekEvent(_0xb01958.currentTime, _0xb01958.duration);
      }
    } catch (_0x48377d) {
      console.warn("[AI记录] 拖动事件记录失败:", _0x48377d);
    }
    try {
      if (window.PlaybackStateAwareness) {
        window.PlaybackStateAwareness.onSeeked(_0xb01958.currentTime);
      }
      if (window.SpoilerProtectionSystem && _0xb01958.duration) {
        const _0x519148 = Math.round(_0xb01958.currentTime / _0xb01958.duration * 100);
        window.SpoilerProtectionSystem.updateProgress(_0x519148);
      }
    } catch (_0x2e6120) {
      console.warn("[21子系统] 拖动事件记录失败:", _0x2e6120);
    }
  };
  _0xb01958.onloadedmetadata = async () => {
    _0x55c967(true);
    await _0x40cc79();
    _0x565d15();
    _0x5221a7();
  };
  _0xb01958.onloadeddata = () => {
    _0x55c967(true);
    _0x565d15();
  };
  _0xb01958.oncanplay = () => {
    _0x55c967(true);
    _0x565d15();
  };
  _0xb01958.onprogress = () => {
    if (_0xb01958.buffered.length > 0 && _0xb01958.duration) {
      _0xe2c9e.style.width = _0xb01958.buffered.end(_0xb01958.buffered.length - 1) / _0xb01958.duration * 100 + "%";
    }
    _0x55c967(false);
  };
  _0xb01958.onended = () => {
    try {
      if (_0xb01958 && _0xb01958.duration && _0xb01958.duration > 0) {
        var _0x30a495 = _0xb01958.currentTime;
        try {
          _0x42de32();
          if (typeof window.pwAddToHistory === "function") {
            var _0x501fae = typeof pwGetWatchHistory === "function" ? pwGetWatchHistory() : [];
            if (_0x501fae && _0x501fae.length > 0) {
              var _0x7448de = _0x501fae[0];
              if (_0x7448de && _0x7448de.title) {
                window.pwAddToHistory(Object.assign({}, _0x7448de, {
                  progress: 100,
                  canResume: false,
                  currentTime: _0xb01958.duration,
                  updatedAt: Date.now()
                }));
              }
            }
          }
        } catch (_0x4cfd1f) {
          console.warn("[B2.8 onended 完成保存失败]", _0x4cfd1f);
        }
      }
    } catch (_0x1460d8) {
      console.warn("[B2.8 onended] 异常", _0x1460d8);
    }
    try {
      if (window._aiImplicit && window._aiImplicit.recordCompletionRate) {
        const _0x30b8f9 = window.currentVideoTitle || "";
        const _0x21391d = window._currentVideoGenre || null;
        window._aiImplicit.recordCompletionRate(_0x30b8f9, _0x21391d, 100);
      }
      if (window._aiImplicit && window._aiImplicit.recordSessionLength && _0xb01958.duration) {
        window._aiImplicit.recordSessionLength(Math.round(_0xb01958.duration / 60));
      }
      if (window._aiPredictive && window._aiPredictive.resetPredictiveState) {
        window._aiPredictive.resetPredictiveState();
      }
    } catch (_0xd3a73e) {
      console.warn("[AI记录] 完成事件记录失败:", _0xd3a73e);
    }
    try {
      if (window.PlaybackStateAwareness) {
        window.PlaybackStateAwareness.onEnded();
      }
      if (window.UserProfileSystem && window.currentVideoTitle) {
        window.UserProfileSystem.learnFromWatching({
          title: window.currentVideoTitle,
          genres: window._currentVideoGenre ? [window._currentVideoGenre] : [],
          runtime: _0xb01958.duration ? Math.round(_0xb01958.duration / 60) : 0
        }, {
          duration: _0xb01958.duration ? Math.round(_0xb01958.duration / 60) : 0,
          completed: true,
          rating: null,
          interactions: {}
        });
      }
      if (window.CrossSessionMemory && window.currentVideoTitle) {
        window.CrossSessionMemory.recordMilestone("completed", window.currentVideoTitle);
      }
      if (window.SmartSceneResponse) {
        const _0xab2970 = window.SmartSceneResponse.getWatchingReport();
        console.log("[21子系统] 观影报告:", _0xab2970);
      }
    } catch (_0x26a4af) {
      console.warn("[21子系统] 完成事件记录失败:", _0x26a4af);
    }
    _0x4131cf();
  };
  _0xb01958.onerror = () => {
    if (window._isVideoClearing) {
      window._isVideoClearing = false;
      return;
    }
    _0x2f55c8("播放失败", "❌");
  };
  function _0x22e7fa() {
    return window._currentVideoPath || window._currentStreamUrl || "";
  }
  function _0x2ac962() {
    if (window._embyHeaders) {
      return window._embyHeaders;
    }
    if (window._cloudHeaders) {
      return window._cloudHeaders;
    }
    return [];
  }
  function _0x2b96a1(_0x46ed2b) {
    return Math.round(_0x46ed2b * 2) / 2;
  }
  function _0xc0c8bd() {
    if (frameCache.size > FRAME_CACHE_MAX) {
      const _0x40173e = Array.from(frameCache.entries());
      const _0x65957f = frameCache.size - Math.floor(FRAME_CACHE_MAX * 0.7);
      for (let _0x52f149 = 0; _0x52f149 < _0x65957f; _0x52f149++) {
        frameCache.delete(_0x40173e[_0x52f149][0]);
      }
    }
  }
  function _0x5f4c00() {
    return;
  }
  function _0x329aaf() {
    return;
  }
  function _0x342e0e() {
    return;
  }
  function _0x2584ff() {
    return;
  }
  function _0x16b97b() {
    return;
  }
  function _0x37cf7a() {
    const _0x1780ee = _0xb01958.videoWidth || 0;
    const _0x57d674 = _0xb01958.videoHeight || 0;
    if (!_0x1780ee || !_0x57d674) {
      return 0;
    }
    const _0x207c05 = Math.min(_0x1780ee, _0x57d674);
    if (_0x207c05 >= 2000) {
      return 2160;
    }
    if (_0x207c05 >= 1080) {
      return 1080;
    }
    if (_0x207c05 >= 720) {
      return 720;
    }
    return 0;
  }
  function _0x32ccb9(_0x13c13d) {
    if (_0x13c13d === "native") {
      return "原生";
    }
    if (_0x13c13d === "4k") {
      return "4K";
    }
    if (_0x13c13d === "1080") {
      return "1080P";
    }
    if (_0x13c13d === "720") {
      return "720P";
    }
    return "原生";
  }
  function _0x4511b1() {
    _0x282431 = _0x37cf7a();
    if (_0x1bcb92 === "4k" && _0x282431 < 2160) {
      _0x1bcb92 = _0x282431 >= 1080 ? "1080" : _0x282431 >= 720 ? "720" : "native";
    }
    if (_0x1bcb92 === "1080" && _0x282431 < 1080) {
      _0x1bcb92 = _0x282431 >= 720 ? "720" : "native";
    }
    if (_0x1bcb92 === "720" && _0x282431 < 720) {
      _0x1bcb92 = "native";
    }
    _0x9d79c();
    if (_0x195ba3) {
      _0x21fdab();
      requestAnimationFrame(_0x50c884);
    }
  }
  let _0x55f7a7 = null;
  function _0x565d15() {
    clearTimeout(_0x55f7a7);
    const _0x26139c = [0, 120, 300, 700, 1200];
    let _0x21d7ef = 0;
    const _0x183bf3 = () => {
      _0x4511b1();
      _0x21d7ef++;
      if (_0x21d7ef < _0x26139c.length) {
        _0x55f7a7 = setTimeout(_0x183bf3, _0x26139c[_0x21d7ef]);
      }
    };
    _0x183bf3();
  }
  function _0x9d79c() {
    _0x257b14.textContent = _0x32ccb9(_0x1bcb92);
  }
  function _0x2fd46b() {
    const _0x14457c = _0xb01958.videoWidth || 0;
    const _0x2c6404 = _0xb01958.videoHeight || 0;
    const _0x99283 = _0x14457c && _0x2c6404 ? _0x14457c + "×" + _0x2c6404 : "未识别";
    const _0x5952b6 = [];
    _0x5952b6.push({
      id: "native",
      label: "原生",
      sub: _0x99283
    });
    if (_0x282431 >= 2160) {
      _0x5952b6.push({
        id: "4k",
        label: "4K",
        sub: "≤ 当前上限"
      });
    }
    if (_0x282431 >= 1080) {
      _0x5952b6.push({
        id: "1080",
        label: "1080P",
        sub: "≤ 当前上限"
      });
    }
    if (_0x282431 >= 720) {
      _0x5952b6.push({
        id: "720",
        label: "720P",
        sub: "≤ 当前上限"
      });
    }
    return _0x5952b6;
  }
  let _0x4c3592 = "quality";
  window._audioTracksInfo = null;
  window._currentAudioTrackIndex = 0;
  window._audioTracksCache = new Map();
  function _0x8929d0() {
    const _0x29b1f4 = _0x28ca10;
    if (window._currentVideoPath) {
      return window._currentVideoPath;
    }
    if (window._currentStreamUrl) {
      return window._currentStreamUrl;
    }
    if (_0x29b1f4 && _0x29b1f4.src) {
      return _0x29b1f4.src;
    }
    return null;
  }
  function _0x5dc8c8() {
    window._audioTracksCache.clear();
    window._audioTracksInfo = null;
    window._currentAudioTrackIndex = 0;
    console.log("[音轨] 缓存已清除");
  }
  window.clearAudioTracksCache = _0x5dc8c8;
  async function _0x1be33f() {
    const _0x427597 = _0x28ca10;
    const _0x4c1055 = _0x8929d0();
    if (_0x4c1055 && !window._isMpvPlaying && window._audioTracksCache.has(_0x4c1055)) {
      const _0x2ea843 = window._audioTracksCache.get(_0x4c1055);
      console.log("[音轨] 使用缓存数据，共", _0x2ea843.tracks?.length || 0, "个音轨");
      return _0x2ea843;
    }
    if (window._isMpvPlaying && window.ipcRenderer && typeof window.ipcRenderer.invoke === "function") {
      try {
        console.log("[音轨] 通过MPV track-list获取音轨信息...");
        const _0x1bcebc = await window.ipcRenderer.invoke("mpv-get-property", "track-list");
        const _0x2e1e8e = Array.isArray(_0x1bcebc) ? _0x1bcebc : _0x1bcebc && Array.isArray(_0x1bcebc.value) ? _0x1bcebc.value : [];
        const _0x376043 = _0x2e1e8e.filter(_0x20a95d => _0x20a95d && String(_0x20a95d.type || "").toLowerCase() === "audio");
        if (_0x376043.length > 0) {
          const _0x45ed52 = {
            source: "mpv",
            tracks: _0x376043.map((_0xc29251, _0x39facc) => ({
              index: _0x39facc,
              streamIndex: _0xc29251.id,
              language: _0xc29251.lang || _0xc29251.language || "und",
              displayTitle: _0xc29251.title || _0xc29251.lang || _0xc29251.language || "音轨 " + (_0x39facc + 1),
              codec: _0xc29251.codec || _0xc29251.codecName || null,
              channels: _0xc29251["audio-channels"] || _0xc29251.channels || null,
              isDefault: !!_0xc29251.selected,
              isChinese: _0x40ad2e(_0xc29251.lang || _0xc29251.language || _0xc29251.title || "")
            }))
          };
          if (_0x4c1055) {
            window._audioTracksCache.set(_0x4c1055, _0x45ed52);
          }
          return _0x45ed52;
        }
      } catch (_0x1a98af) {
        console.warn("[音轨] MPV track-list获取失败:", _0x1a98af);
      }
    }
    const _0x2a43d = typeof window._getEmbyPlaybackMediaState === "function" ? window._getEmbyPlaybackMediaState() : null;
    const _0x4ae330 = _0x2a43d && Array.isArray(_0x2a43d.mediaStreams) ? _0x2a43d.mediaStreams : typeof window._embyMediaStreams === "function" ? window._embyMediaStreams() : null;
    if (_0x4ae330 && _0x4ae330.length > 0) {
      const _0x55ce42 = _0x4ae330.filter(_0xc57a74 => _0xc57a74.Type === "Audio");
      if (_0x55ce42.length > 0) {
        console.log("[音轨] 使用EMBY媒体信息，共", _0x55ce42.length, "个音轨");
        const _0x25e2e9 = {
          source: "emby",
          tracks: _0x55ce42.map((_0x376563, _0x8f5ac9) => ({
            index: _0x8f5ac9,
            streamIndex: _0x376563.Index,
            language: _0x376563.Language || "und",
            displayTitle: _0x376563.DisplayTitle || _0x376563.Language || "音轨 " + (_0x8f5ac9 + 1),
            codec: _0x376563.Codec,
            channels: _0x376563.Channels,
            isDefault: _0x376563.IsDefault || false,
            isChinese: _0x40ad2e(_0x376563.Language || _0x376563.DisplayTitle || "")
          }))
        };
        if (_0x4c1055) {
          window._audioTracksCache.set(_0x4c1055, _0x25e2e9);
        }
        return _0x25e2e9;
      }
    }
    let _0x1e5f1d = null;
    if (window._currentVideoPath) {
      _0x1e5f1d = window._currentVideoPath;
    } else if (window._currentStreamUrl) {
      _0x1e5f1d = window._currentStreamUrl;
    } else if (_0x427597 && _0x427597.src) {
      _0x1e5f1d = _0x427597.src;
    }
    if (_0x1e5f1d && window.ipcRenderer) {
      try {
        console.log("[音轨] 通过FFprobe获取音轨信息...");
        const _0xbfde89 = await window.ipcRenderer.invoke("get-video-audio-tracks", _0x1e5f1d);
        if (_0xbfde89 && _0xbfde89.success && _0xbfde89.tracks && _0xbfde89.tracks.length > 0) {
          console.log("[音轨] FFprobe获取成功，共", _0xbfde89.tracks.length, "个音轨");
          const _0xc1b059 = {
            source: "ffprobe",
            tracks: _0xbfde89.tracks.map(_0x12c95f => ({
              ..._0x12c95f,
              isChinese: _0x40ad2e(_0x12c95f.language || _0x12c95f.title || _0x12c95f.displayTitle || "")
            }))
          };
          if (_0x4c1055) {
            window._audioTracksCache.set(_0x4c1055, _0xc1b059);
          }
          return _0xc1b059;
        } else {
          console.warn("[音轨] FFprobe未获取到音轨:", _0xbfde89?.error);
        }
      } catch (_0x31ecf2) {
        console.error("[音轨] FFprobe获取失败:", _0x31ecf2);
      }
    }
    return null;
  }
  function _0x40ad2e(_0x2facf8) {
    if (!_0x2facf8) {
      return false;
    }
    const _0xf91b2b = _0x2facf8.toLowerCase();
    return _0xf91b2b.includes("chi") || _0xf91b2b.includes("chs") || _0xf91b2b.includes("cht") || _0xf91b2b.includes("chinese") || _0xf91b2b.includes("中文") || _0xf91b2b.includes("国语") || _0xf91b2b.includes("普通话") || _0xf91b2b.includes("mandarin") || _0xf91b2b.includes("cantonese") || _0xf91b2b.includes("粤语") || _0xf91b2b === "zh" || _0xf91b2b === "zho";
  }
  async function _0x15cc20(_0x256410, _0x1d025d, _0x539a69) {
    try {
      if (_0x256410 === "mpv") {
        const _0x99835f = _0x539a69 !== undefined && _0x539a69 !== null ? _0x539a69 : _0x1d025d;
        if (window.ipcRenderer && typeof window.ipcRenderer.invoke === "function") {
          const _0xca2c9b = await window.ipcRenderer.invoke("mpv-switch-audio", _0x99835f);
          if (!_0xca2c9b || _0xca2c9b.success !== true) {
            return;
          }
          _0x2f55c8("已切换音轨", "🔊");
          window._currentAudioTrackIndex = _0x1d025d;
          try {
            if (window._polarisTrackMemory_saveAid) {
              window._polarisTrackMemory_saveAid(_0x99835f);
            }
          } catch (_0x3e70f3) {}
        }
        return;
      }
      if (window._isMpvPlaying) {
        const _0x16567b = await _0x1be33f();
        if (_0x16567b && _0x16567b.source === "mpv" && _0x16567b.tracks && _0x16567b.tracks[_0x1d025d]) {
          const _0x5af145 = _0x16567b.tracks[_0x1d025d];
          await _0x15cc20("mpv", _0x5af145.index, _0x5af145.streamIndex);
          return;
        }
      }
      window._selectedAudioTrackIndex = _0x1d025d;
      window._currentAudioTrackIndex = _0x1d025d;
      _0x2f55c8("内置播放器已移除，请使用MPV音轨列表", "⚠️");
    } catch (_0x227d9d) {
      console.error("[音轨切换] 失败:", _0x227d9d);
      _0x2f55c8("音轨切换失败", "❌");
    }
  }
  async function _0x4e89e5() {
    try {
      const _0x460a4e = await _0x1be33f();
      if (!_0x460a4e || !_0x460a4e.tracks || _0x460a4e.tracks.length <= 1) {
        console.log("[音轨] 无多音轨，跳过自动选择");
        return;
      }
      let _0x228af9 = _0x460a4e.tracks.find(_0x223400 => _0x223400.isChinese && !_0x223400.isDefault);
      if (!_0x228af9) {
        _0x228af9 = _0x460a4e.tracks.find(_0x253e46 => _0x253e46.isChinese);
      }
      if (_0x228af9 && !_0x228af9.isDefault) {
        console.log("[音轨] 发现中文音轨，自动切换:", _0x228af9.displayTitle);
        await _0x15cc20(_0x460a4e.source, _0x228af9.index, _0x228af9.streamIndex);
      } else if (_0x228af9) {
        console.log("[音轨] 中文音轨已是默认");
        window._currentAudioTrackIndex = _0x228af9.index;
      } else {
        console.log("[音轨] 未发现中文音轨");
      }
    } catch (_0x3d255c) {
      console.warn("[音轨] 自动选择失败:", _0x3d255c);
    }
  }
  window.getVideoAudioTracks = _0x1be33f;
  window.switchAudioTrack = _0x15cc20;
  window.autoSelectChineseAudio = _0x4e89e5;
  console.log("[音轨系统] ✓ 通用音轨系统已加载");
  function _0x21fdab() {
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x315a8d, "", "set", "I_CLOUD_FEATURE")) {
      _0x315a8d.innerHTML = "";
    }
    const _0x125949 = document.getElementById("qualityTabBtn");
    const _0x249cbf = document.getElementById("audioTabBtn");
    if (_0x125949 && _0x249cbf) {
      _0x125949.classList.toggle("active", _0x4c3592 === "quality");
      _0x249cbf.classList.toggle("active", _0x4c3592 === "audio");
    }
    const _0x3a8669 = document.getElementById("qualityResetBtn");
    if (_0x3a8669) {
      _0x3a8669.style.display = _0x4c3592 === "quality" ? "block" : "none";
    }
    if (_0x4c3592 === "quality") {
      const _0x20f00c = _0x2fd46b();
      for (const _0x530185 of _0x20f00c) {
        const _0x2a7ade = document.createElement("button");
        _0x2a7ade.type = "button";
        _0x2a7ade.className = "ios-sheet-item" + (_0x530185.id === _0x1bcb92 ? " active" : "");
        const _0x44ced2 = "<span class=\"ios-item-label\">" + _0x31f01a(_0x530185.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x530185.sub || "") + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2a7ade, _0x44ced2, "set", "I_CLOUD_FEATURE")) {
          _0x2a7ade.innerHTML = _0x44ced2;
        }
        _0x2a7ade.addEventListener("click", _0x1204f3 => {
          _0x1204f3.stopPropagation();
          _0x1bcb92 = _0x530185.id;
          _0x9d79c();
          _0x2f55c8("清晰度: " + _0x32ccb9(_0x1bcb92), "🎞️");
          _0x44373a();
        });
        _0x315a8d.appendChild(_0x2a7ade);
      }
    } else if (_0x4c3592 === "audio") {
      const _0x5ed184 = "\n        <div style=\"padding:24px 20px;display:flex;justify-content:center;align-items:flex-end;gap:4px;height:40px;\">\n          <span style=\"width:4px;height:8px;background:rgba(255,255,255,0.9);border-radius:2px;animation:audioLoadingWave 0.6s ease-in-out infinite;animation-delay:0s;\"></span>\n          <span style=\"width:4px;height:16px;background:rgba(255,255,255,0.9);border-radius:2px;animation:audioLoadingWave 0.6s ease-in-out infinite;animation-delay:0.1s;\"></span>\n          <span style=\"width:4px;height:12px;background:rgba(255,255,255,0.9);border-radius:2px;animation:audioLoadingWave 0.6s ease-in-out infinite;animation-delay:0.2s;\"></span>\n          <span style=\"width:4px;height:6px;background:rgba(255,255,255,0.9);border-radius:2px;animation:audioLoadingWave 0.6s ease-in-out infinite;animation-delay:0.3s;\"></span>\n        </div>\n        <style>\n          @keyframes audioLoadingWave {\n            0%, 100% { transform: scaleY(1); opacity: 0.5; }\n            50% { transform: scaleY(2); opacity: 1; }\n          }\n        </style>\n      ";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x315a8d, _0x5ed184, "set", "I_CLOUD_FEATURE")) {
        _0x315a8d.innerHTML = _0x5ed184;
      }
      (async () => {
        const _0x218979 = await _0x1be33f();
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x315a8d, "", "set", "I_CLOUD_FEATURE")) {
          _0x315a8d.innerHTML = "";
        }
        if (_0x218979 && _0x218979.tracks && _0x218979.tracks.length > 0) {
          window._audioTracksInfo = _0x218979;
          let _0x2acff7 = -1;
          const _0x20bd8c = _0x218979.tracks.findIndex(_0x210d3d => _0x210d3d.isChinese);
          if (_0x20bd8c >= 0) {
            _0x2acff7 = _0x20bd8c;
          } else {
            const _0x5e5a90 = _0x218979.tracks.findIndex(_0x5008d8 => _0x5008d8.isDefault);
            if (_0x5e5a90 >= 0) {
              _0x2acff7 = _0x5e5a90;
            } else {
              _0x2acff7 = 0;
            }
          }
          if (typeof window._currentAudioTrackIndex === "number" && window._currentAudioTrackIndex >= 0) {
            _0x2acff7 = window._currentAudioTrackIndex;
          }
          _0x218979.tracks.forEach((_0x28b190, _0x4e6b75) => {
            const _0x4459f9 = document.createElement("button");
            _0x4459f9.type = "button";
            const _0x2ca074 = _0x4e6b75 === _0x2acff7;
            _0x4459f9.className = "ios-sheet-item" + (_0x2ca074 ? " active" : "");
            const _0x29493c = _0x28b190.isChinese ? "<span style=\"color:#4ade80;margin-left:6px;font-size:10px;background:rgba(74,222,128,0.15);padding:2px 6px;border-radius:4px;\">中文</span>" : "";
            const _0x34790f = [];
            if (_0x28b190.codec) {
              _0x34790f.push(_0x28b190.codec.toUpperCase());
            }
            if (_0x28b190.channels) {
              _0x34790f.push(_0x28b190.channels + "ch");
            }
            if (_0x28b190.sampleRate) {
              _0x34790f.push(Math.round(_0x28b190.sampleRate / 1000) + "kHz");
            }
            const _0x1bafeb = _0x34790f.join(" · ");
            const _0x5be6b3 = "\n              <span class=\"ios-item-label\">\n                " + _0x31f01a(_0x28b190.displayTitle) + _0x29493c + "\n                <span class=\"ios-item-sub\">" + _0x31f01a(_0x1bafeb) + "</span>\n              </span>\n              <span class=\"ios-check\">" + _0x14a18f + "</span>\n            ";
            if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4459f9, _0x5be6b3, "set", "I_CLOUD_FEATURE")) {
              _0x4459f9.innerHTML = _0x5be6b3;
            }
            _0x4459f9.addEventListener("click", async _0x1aacfc => {
              _0x1aacfc.stopPropagation();
              await _0x15cc20(_0x218979.source, _0x28b190.index, _0x28b190.streamIndex);
              _0x315a8d.querySelectorAll(".ios-sheet-item").forEach(_0x4fb38b => _0x4fb38b.classList.remove("active"));
              _0x4459f9.classList.add("active");
            });
            _0x315a8d.appendChild(_0x4459f9);
          });
        } else {
          const _0x79fce1 = document.createElement("div");
          _0x79fce1.style.cssText = "padding:30px 20px;text-align:center;color:rgba(255,255,255,0.4);";
          const _0x2ed908 = "\n            <div style=\"font-size:32px;margin-bottom:12px;opacity:0.5;\">🎵</div>\n            <div style=\"font-size:13px;margin-bottom:6px;\">当前视频无多音轨</div>\n            <div style=\"font-size:11px;color:rgba(255,255,255,0.25);\">或音轨信息获取失败</div>\n          ";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x79fce1, _0x2ed908, "set", "I_CLOUD_FEATURE")) {
            _0x79fce1.innerHTML = _0x2ed908;
          }
          _0x315a8d.appendChild(_0x79fce1);
        }
        requestAnimationFrame(_0x50c884);
      })();
    }
    _0x9d79c();
  }
  function _0x530ec5(_0x475e3f) {
    _0x4c3592 = _0x475e3f;
    _0x21fdab();
    requestAnimationFrame(_0x50c884);
  }
  function _0x2bc71f() {
    const _0x1aaf5a = document.getElementById("qualityTabBtn");
    const _0x5af8e0 = document.getElementById("audioTabBtn");
    if (_0x1aaf5a) {
      _0x1aaf5a.addEventListener("click", _0x5c2307 => {
        _0x5c2307.stopPropagation();
        _0x530ec5("quality");
      });
    }
    if (_0x5af8e0) {
      _0x5af8e0.addEventListener("click", _0x549067 => {
        _0x549067.stopPropagation();
        _0x530ec5("audio");
      });
    }
  }
  setTimeout(_0x2bc71f, 100);
  function _0x25ea70() {
    _0x537faf("quality");
    _0x4c3592 = "quality";
    _0x21fdab();
    _0x30f016.classList.add("open");
    _0x30f016.setAttribute("aria-hidden", "false");
    _0x195ba3 = true;
    _0x31a71a.classList.add("active");
    requestAnimationFrame(_0x50c884);
  }
  function _0x245439() {
    if (_0x195ba3) {
      _0x44373a();
    } else {
      _0x25ea70();
    }
  }
  function _0x5b8037() {
    const _0x47b7b3 = _0xb01958.textTracks && _0xb01958.textTracks.length > 0;
    _0x3e834d.textContent = _0x8ed70 === "off" ? _0x47b7b3 ? "CC" : "OFF" : "ON";
  }
  function _0x194566() {
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x268438, "", "set", "I_CLOUD_FEATURE")) {
      _0x268438.innerHTML = "";
    }
    const _0x352d82 = _0xb01958.textTracks || [];
    const _0x779b87 = document.createElement("button");
    _0x779b87.type = "button";
    _0x779b87.className = "ios-sheet-item" + (_0x8ed70 === "off" ? " active" : "");
    const _0xf6f33a = "<span class=\"ios-item-label\">关闭 <span class=\"ios-item-sub\">不显示字幕</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x779b87, _0xf6f33a, "set", "I_CLOUD_FEATURE")) {
      _0x779b87.innerHTML = _0xf6f33a;
    }
    _0x779b87.addEventListener("click", _0x255072 => {
      _0x255072.stopPropagation();
      _0x584510("off");
      if (window._loadEmbySubtitle) {
        window._loadEmbySubtitle(-1);
      }
      _0x21e910();
    });
    _0x268438.appendChild(_0x779b87);
    for (let _0x5379e1 = 0; _0x5379e1 < _0x352d82.length; _0x5379e1++) {
      const _0x29204e = _0x352d82[_0x5379e1];
      if (_0x29204e.mode === "disabled") {
        if (!_0x29204e.cues || _0x29204e.cues.length === 0) {
          continue;
        }
        if (_0x8ed70 === "off") {
          continue;
        }
      }
      const _0x11166c = _0x29204e.label || (_0x29204e.language ? "" + _0x29204e.language : "字幕 " + (_0x5379e1 + 1));
      const _0x4ed2f7 = _0x29204e.kind || "subtitles";
      const _0x591673 = _0x29204e.mode === "showing" ? "显示中" : "已加载";
      const _0x2a0fe2 = document.createElement("button");
      _0x2a0fe2.type = "button";
      _0x2a0fe2.className = "ios-sheet-item" + (_0x8ed70 === "__tt_" + _0x5379e1 ? " active" : "");
      const _0x1a234b = "<span class=\"ios-item-label\">" + _0x31f01a(_0x11166c) + " <span class=\"ios-item-sub\">" + _0x4ed2f7 + " · " + _0x591673 + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2a0fe2, _0x1a234b, "set", "I_CLOUD_FEATURE")) {
        _0x2a0fe2.innerHTML = _0x1a234b;
      }
      _0x2a0fe2.addEventListener("click", (_0x549d8f => _0x427b41 => {
        _0x427b41.stopPropagation();
        _0x584510("__tt_" + _0x549d8f);
        _0x21e910();
      })(_0x5379e1));
      _0x268438.appendChild(_0x2a0fe2);
    }
    const _0x2c2a83 = window._embeddedSubtitles || [];
    const _0x22d98b = window._currentVideoPath;
    const _0x5dd22c = _0xb01958.src || "";
    const _0x549970 = _0x22d98b ? _0x22d98b.split("/").pop().split("\\").pop() : "";
    const _0x581237 = _0x22d98b && _0x549970 && (_0x5dd22c.includes(encodeURIComponent(_0x549970)) || _0x5dd22c.includes(_0x22d98b) || _0x5dd22c.split("?")[0] === _0x22d98b.split("?")[0]);
    if (_0x2c2a83.length > 0 && _0x22d98b && _0x581237) {
      const _0x1ae114 = Array.from(_0x352d82).map(_0xc9bb75 => _0xc9bb75.label);
      const _0x524483 = _0x2c2a83.filter(_0x79d262 => !_0x1ae114.includes(_0x79d262.label));
      if (_0x524483.length > 0) {
        const _0x155001 = document.createElement("div");
        _0x155001.className = "subtitle-divider";
        const _0x2d88d2 = "<span>── 可提取的内嵌字幕 ──</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x155001, _0x2d88d2, "set", "I_CLOUD_FEATURE")) {
          _0x155001.innerHTML = _0x2d88d2;
        }
        _0x155001.style.cssText = "text-align:center;color:rgba(255,255,255,0.4);font-size:11px;padding:8px 0;";
        _0x268438.appendChild(_0x155001);
        for (const _0x5ab623 of _0x524483) {
          const _0x2ee423 = document.createElement("button");
          _0x2ee423.type = "button";
          _0x2ee423.className = "ios-sheet-item";
          const _0x3b1e29 = _0x5ab623.isTextBased ? "文本字幕" : "图形字幕";
          const _0x15516f = _0x5ab623.language !== "und" ? _0x5ab623.language : "";
          const _0x1abbe6 = [_0x15516f, _0x3b1e29].filter(Boolean).join(" · ");
          const _0x54112d = "<span class=\"ios-item-label\">" + _0x31f01a(_0x5ab623.label) + " <span class=\"ios-item-sub\">" + _0x1abbe6 + "</span></span><span class=\"ios-check\">⬇️</span>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2ee423, _0x54112d, "set", "I_CLOUD_FEATURE")) {
            _0x2ee423.innerHTML = _0x54112d;
          }
          if (_0x5ab623.isTextBased) {
            _0x2ee423.addEventListener("click", ((_0x13eaf3, _0x3bb702) => async _0x3be02a => {
              _0x3be02a.stopPropagation();
              _0x21e910();
              await _0x531fad.loadExtractedSubtitle(_0x3bb702, _0x13eaf3);
              setTimeout(() => _0x20eebf(), 300);
            })(_0x5ab623, _0x22d98b));
          } else {
            _0x2ee423.style.opacity = "0.5";
            _0x2ee423.addEventListener("click", _0x216fbf => {
              _0x216fbf.stopPropagation();
              _0x2f55c8("图形字幕暂不支持提取", "⚠️");
            });
          }
          _0x268438.appendChild(_0x2ee423);
        }
      }
    }
    console.log("[EMBY字幕] ▶ 字幕面板渲染: 检查 window._embyMediaStreams...");
    const _0x55d456 = typeof window._getEmbyPlaybackMediaState === "function" ? window._getEmbyPlaybackMediaState() : null;
    const _0x2d5271 = _0x55d456 && Array.isArray(_0x55d456.mediaStreams) ? _0x55d456.mediaStreams : typeof window._embyMediaStreams === "function" ? window._embyMediaStreams() : null;
    console.log("[EMBY字幕]   原子媒体状态: " + (_0x55d456 ? "已提交" : "未提交"));
    console.log("[EMBY字幕]   embyStreams 结果: " + (_0x2d5271 ? "数组长度=" + _0x2d5271.length : "null/undefined"));
    if (_0x2d5271 && _0x2d5271.length > 0) {
      const _0x39ab80 = _0x2d5271.filter(_0x372d4e => _0x372d4e.Type === "Subtitle");
      console.log("[EMBY字幕]   字幕流数量: " + _0x39ab80.length);
      if (_0x39ab80.length > 0) {
        const _0x109efc = document.createElement("div");
        _0x109efc.className = "subtitle-divider";
        const _0x3e8d82 = "<span>── EMBY服务器字幕 ──</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x109efc, _0x3e8d82, "set", "I_CLOUD_FEATURE")) {
          _0x109efc.innerHTML = _0x3e8d82;
        }
        _0x109efc.style.cssText = "text-align:center;color:rgba(255,255,255,0.4);font-size:11px;padding:8px 0;";
        _0x268438.appendChild(_0x109efc);
        for (const _0x3d661d of _0x39ab80) {
          const _0x1e3c9a = document.createElement("button");
          _0x1e3c9a.type = "button";
          _0x1e3c9a.className = "ios-sheet-item";
          const _0xc44c49 = _0x3d661d.DisplayTitle || _0x3d661d.Language || "字幕 " + _0x3d661d.Index;
          const _0x4fdb79 = _0x3d661d.Codec ? _0x3d661d.Codec.toUpperCase() : "";
          const _0x480c11 = _0x3d661d.IsExternal ? "外挂" : "内嵌";
          const _0x40ab74 = [_0x4fdb79, _0x480c11].filter(Boolean).join(" · ");
          const _0x2d3bc7 = "<span class=\"ios-item-label\">" + _0x31f01a(_0xc44c49) + " <span class=\"ios-item-sub\">" + _0x40ab74 + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1e3c9a, _0x2d3bc7, "set", "I_CLOUD_FEATURE")) {
            _0x1e3c9a.innerHTML = _0x2d3bc7;
          }
          _0x1e3c9a.addEventListener("click", (_0x29094f => async _0x51bce8 => {
            _0x51bce8.stopPropagation();
            _0x21e910();
            if (window._loadEmbySubtitle) {
              const _0xab31b = _0x55d456 && _0x55d456.item ? _0x55d456.item.id : null;
              const _0x4a6eba = await window._loadEmbySubtitle(_0x29094f, _0xab31b);
              if (!_0x4a6eba) {
                return;
              }
            }
            _0x8ed70 = "__emby_" + _0x29094f;
            try {
              if (window._polarisTrackMemory_saveSid) {
                window._polarisTrackMemory_saveSid("__emby_" + _0x29094f);
              }
            } catch (_0x44afb9) {}
            _0x5b8037();
          })(_0x3d661d.Index));
          _0x268438.appendChild(_0x1e3c9a);
        }
        console.log("[EMBY字幕] ✓ 字幕面板已渲染 " + _0x39ab80.length + " 个EMBY字幕选项");
      }
    } else {
      console.log("[EMBY字幕]   ⚠️ 无EMBY字幕可显示（embyStreams为空或null）");
    }
    if (window._cloudVideoInfo && window._cloudVideoInfo.isCloud && window._cloudSubtitleStreams && window._cloudSubtitleStreams.length > 0) {
      const _0x52c383 = document.createElement("div");
      _0x52c383.className = "subtitle-divider";
      const _0xb91c11 = "<span>── 云盘视频内嵌字幕 ──</span>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x52c383, _0xb91c11, "set", "I_CLOUD_FEATURE")) {
        _0x52c383.innerHTML = _0xb91c11;
      }
      _0x52c383.style.cssText = "text-align:center;color:rgba(255,255,255,0.4);font-size:11px;padding:8px 0;";
      _0x268438.appendChild(_0x52c383);
      for (const _0x4474d5 of window._cloudSubtitleStreams) {
        const _0x3b58f0 = document.createElement("button");
        _0x3b58f0.type = "button";
        _0x3b58f0.className = "ios-sheet-item";
        const _0x3a620e = _0x4474d5.tags?.title || _0x4474d5.tags?.language || "字幕 " + _0x4474d5.index;
        const _0x587690 = _0x4474d5.codec_name ? _0x4474d5.codec_name.toUpperCase() : "";
        const _0x21795d = _0x587690 || "内嵌";
        const _0x23f072 = "<span class=\"ios-item-label\">" + _0x31f01a(_0x3a620e) + " <span class=\"ios-item-sub\">" + _0x21795d + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3b58f0, _0x23f072, "set", "I_CLOUD_FEATURE")) {
          _0x3b58f0.innerHTML = _0x23f072;
        }
        _0x3b58f0.addEventListener("click", (_0x59cd0e => async _0x21e607 => {
          _0x21e607.stopPropagation();
          _0x21e910();
          await _0x214be2(_0x59cd0e);
          _0x8ed70 = "__cloud_" + _0x59cd0e;
          try {
            if (window._polarisTrackMemory_saveSid) {
              window._polarisTrackMemory_saveSid("__cloud_" + _0x59cd0e);
            }
          } catch (_0x41ffc1) {}
          _0x5b8037();
        })(_0x4474d5.subtitleIndex));
        _0x268438.appendChild(_0x3b58f0);
      }
    }
    if (typeof _0x477507 === "function") {
      _0x477507();
    }
    _0x5b8037();
  }
  function _0x20eebf() {
    _0x537faf("subtitle");
    _0x194566();
    _0x4c59cb.classList.add("open");
    _0x4c59cb.setAttribute("aria-hidden", "false");
    _0x503480 = true;
    _0xabc4be.classList.add("active");
    requestAnimationFrame(_0x21bce8);
  }
  function _0x3d04d3() {
    if (_0x503480) {
      _0x21e910();
    } else {
      _0x20eebf();
    }
  }
  function _0x584510(_0x2a4aae) {
    _0x8ed70 = _0x2a4aae;
    const _0x208b12 = _0xb01958.textTracks || [];
    for (let _0xbf7468 = 0; _0xbf7468 < _0x208b12.length; _0xbf7468++) {
      if (_0x2a4aae === "off") {
        _0x208b12[_0xbf7468].mode = "hidden";
      } else if (_0x2a4aae.startsWith("__tt_")) {
        const _0x58ac75 = parseInt(_0x2a4aae.replace("__tt_", ""), 10);
        _0x208b12[_0xbf7468].mode = _0xbf7468 === _0x58ac75 ? "showing" : "hidden";
      } else {
        _0x208b12[_0xbf7468].mode = _0x208b12[_0xbf7468].label === _0x2a4aae ? "showing" : "hidden";
      }
    }
    const _0x880535 = _0x2a4aae !== "off";
    _0xabc4be.classList.toggle("has-sub", _0x880535 || _0x208b12.length > 0);
    _0x5b8037();
  }
  function _0x175c61() {
    console.log("[EMBY字幕] ▶ resetSubtitleState 被调用");
    window._subtitleResetGen = (window._subtitleResetGen || 0) + 1;
    console.log("[字幕防护] 代际计数器递增至: " + window._subtitleResetGen);
    _0x8ed70 = "off";
    _0xabc4be.classList.remove("has-sub");
    window._embeddedSubtitles = [];
    window._currentVideoPath = null;
    if (typeof window._clearEmbyMediaStreams === "function") {
      window._clearEmbyMediaStreams();
    }
    window._cloudSubtitleStreams = [];
    window._cloudVideoInfo = null;
    if (typeof _0x1ca13c !== "undefined") {
      _0x1ca13c = [];
    }
    _0x5b8037();
    const _0x5178e2 = document.getElementById("subtitleOverlay");
    if (_0x5178e2) {
      console.log("[resetSubtitleState] 清除subtitleOverlay, 当前内容长度=" + _0x5178e2.textContent.length);
      _0x5178e2.textContent = "";
      _0x5178e2.classList.remove("active");
    }
    const _0x46a0d6 = _0xb01958.querySelectorAll("track").length;
    _0xb01958.querySelectorAll("track").forEach(function (_0x4fdacc) {
      if (_0x4fdacc.src && _0x4fdacc.src.startsWith("blob:")) {
        try {
          URL.revokeObjectURL(_0x4fdacc.src);
        } catch (_0x22122c) {}
      }
      _0x4fdacc.remove();
    });
    const _0x401530 = _0xb01958.textTracks || [];
    for (let _0x25e1e8 = 0; _0x25e1e8 < _0x401530.length; _0x25e1e8++) {
      _0x401530[_0x25e1e8].mode = "disabled";
    }
    console.log("[EMBY字幕] ✓ resetSubtitleState 完成, 清除了" + _0x46a0d6 + "个track");
    if (_0x503480) {
      _0x194566();
    }
  }
  window.resetSubtitleState = _0x175c61;
  async function _0x40cc79() {
    const _0x1f20d0 = window._subtitleResetGen || 0;
    const _0x4e77f1 = performance.now();
    const _0x272607 = 1500;
    const _0x510a81 = 120;
    let _0x46813f = -1;
    while (performance.now() - _0x4e77f1 < _0x272607) {
      if ((window._subtitleResetGen || 0) !== _0x1f20d0) {
        console.log("[discoverEmbeddedTextTracks] ⚠️ 轮询中视频已切换(代际" + _0x1f20d0 + "→" + window._subtitleResetGen + ")，中止");
        return;
      }
      const _0x4c537b = _0xb01958.textTracks || [];
      const _0x54ca70 = _0x4c537b.length;
      if (_0x54ca70 !== _0x46813f) {
        _0x46813f = _0x54ca70;
        await new Promise(_0x8ed195 => setTimeout(_0x8ed195, _0x510a81));
        continue;
      }
      break;
    }
    if ((window._subtitleResetGen || 0) !== _0x1f20d0) {
      console.log("[discoverEmbeddedTextTracks] ⚠️ 视频已切换(代际" + _0x1f20d0 + "→" + window._subtitleResetGen + ")，丢弃结果");
      return;
    }
    const _0x56399f = _0xb01958.textTracks || [];
    let _0x3ec0b0 = 0;
    for (let _0x47ef15 = 0; _0x47ef15 < _0x56399f.length; _0x47ef15++) {
      if (_0x56399f[_0x47ef15].mode !== "disabled") {
        _0x3ec0b0++;
      }
    }
    if (_0x3ec0b0 > 0) {
      _0xabc4be.classList.add("has-sub");
      _0x584510("__tt_0");
      if (_0x503480) {
        _0x194566();
        requestAnimationFrame(_0x21bce8);
      }
    } else if (_0x56399f.length > 0) {
      console.log("[discoverEmbeddedTextTracks] 发现" + _0x56399f.length + "个轨道但全部disabled，不激活（疑似残留）");
    } else {
      _0xabc4be.classList.remove("has-sub");
    }
    _0x5b8037();
  }
  function _0x37f2b2(_0x1b52c1) {
    const _0x59129d = Array.from(_0x1197c8.options).find(_0x4f81f2 => _0x4f81f2.value === String(_0x1b52c1));
    if (_0x59129d) {
      return _0x59129d.textContent;
    } else {
      return String(_0x1b52c1) + "x";
    }
  }
  function _0x3914f4() {
    const _0xc96946 = _0x1197c8.value || "1";
    _0x207170.textContent = _0x37f2b2(_0xc96946);
    _0x144821.textContent = _0x37f2b2(_0xc96946);
  }
  function _0x1787bb(_0x5757ce, _0x1c8e71 = false) {
    const _0x1b9397 = String(_0x5757ce);
    _0x1197c8.value = _0x1b9397;
    const _0x16e01f = window._getVideoElement ? window._getVideoElement() : _0xb01958;
    _0x16e01f.playbackRate = parseFloat(_0x1b9397);
    _0x3914f4();
    if (!_0x1c8e71) {
      _0x2f55c8("速度: " + _0x37f2b2(_0x1b9397), "⚡");
    }
  }
  window.applySpeed = _0x1787bb;
  function _0x1b2bce() {
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x584e38, "", "set", "I_CLOUD_FEATURE")) {
      _0x584e38.innerHTML = "";
    }
    const _0x55611f = Array.from(_0x1197c8.options).map(_0x113547 => ({
      value: _0x113547.value,
      label: _0x113547.textContent,
      sub: _0x113547.value === "1" ? "默认" : ""
    }));
    const _0x417c47 = _0x1197c8.value || "1";
    for (const _0x5e4fcc of _0x55611f) {
      const _0x387ec9 = document.createElement("button");
      _0x387ec9.type = "button";
      _0x387ec9.className = "ios-sheet-item" + (_0x5e4fcc.value === _0x417c47 ? " active" : "");
      const _0x309392 = "<span class=\"ios-item-label\">" + _0x31f01a(_0x5e4fcc.label) + " " + (_0x5e4fcc.sub ? "<span class=\"ios-item-sub\">" + _0x31f01a(_0x5e4fcc.sub) + "</span>" : "") + "</span><span class=\"ios-check\">" + _0x14a18f + "</span>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x387ec9, _0x309392, "set", "I_CLOUD_FEATURE")) {
        _0x387ec9.innerHTML = _0x309392;
      }
      _0x387ec9.addEventListener("click", _0x11fb0f => {
        _0x11fb0f.stopPropagation();
        _0x1787bb(_0x5e4fcc.value);
        _0xb2b5e7();
      });
      _0x584e38.appendChild(_0x387ec9);
    }
    _0x144821.textContent = _0x37f2b2(_0x417c47);
  }
  function _0x5b057c() {
    _0x537faf("speed");
    _0x1b2bce();
    _0x41ae7f.classList.add("open");
    _0x41ae7f.setAttribute("aria-hidden", "false");
    _0x337cc3 = true;
    _0x207170.classList.add("active");
    requestAnimationFrame(_0x1ebadd);
  }
  function _0x2a2a2d() {
    if (_0x337cc3) {
      _0xb2b5e7();
    } else {
      _0x5b057c();
    }
  }
  function _0x4910a3(_0x2c81cd) {
    if (["fit", "style"].includes(_0x2c81cd)) {
      return {
        group: _0x17ca9f,
        subList: _0x277c73,
        titleEl: _0xfd034f,
        originalTitle: "显示"
      };
    }
    if (["qualityMode", "scaler", "filter"].includes(_0x2c81cd)) {
      return {
        group: _0x14cb3f,
        subList: _0x2d5a12,
        titleEl: _0x24cb21,
        originalTitle: "画质"
      };
    }
    if (["codec", "renderer", "cache", "overlayMode", "mpvQuality", "mpvFullscreen", "polarisDolbyVision", "mpvLaunchMode", "mpvCache", "uiMode", "startupPage", "gpu", "fx", "corner", "danmakuApi", "subtitleApi", "precache", "playerEngine"].includes(_0x2c81cd)) {
      return {
        group: _0x411d7a,
        subList: _0x131e19,
        titleEl: _0x295883,
        originalTitle: "高级"
      };
    }
    return null;
  }
  function _0x4e4cd8(_0x82fc8) {
    const _0x5d0fce = {
      fit: "画面",
      style: "风格",
      qualityMode: "画质模式",
      scaler: "放大算法",
      filter: "滤镜",
      codec: "编码",
      renderer: "渲染",
      cache: "缓存",
      overlayMode: "覆盖层",
      mpvQuality: "MPV画质",
      mpvFullscreen: "MPV全屏",
      polarisDolbyVision: "杜比视界",
      mpvLaunchMode: "MPV启动",
      mpvCache: "MPV缓存",
      playerEngine: "播放器引擎",
      uiMode: "性能模式",
      startupPage: "启动页",
      gpu: "图形加速",
      fx: "界面特效",
      corner: "窗口圆角",
      danmakuApi: "弹幕 API 源",
      subtitleApi: "字幕 API 源",
      precache: "预缓存"
    };
    return _0x5d0fce[_0x82fc8] || "设置";
  }
  function _0x5a84a9() {
    [_0x17ca9f, _0x14cb3f, _0x411d7a].forEach(_0x5aedf3 => {
      if (_0x5aedf3) {
        _0x5aedf3.classList.remove("expanded");
      }
    });
    document.querySelectorAll(".settings-row-simple.active-option, .cs-card-header-select.active-option").forEach(_0x3c3ae7 => {
      _0x3c3ae7.classList.remove("active-option");
    });
    document.querySelectorAll(".settings-sub-list.has-cache-settings").forEach(_0x274ff2 => {
      _0x274ff2.classList.remove("has-cache-settings");
    });
    if (_0xfd034f) {
      _0xfd034f.textContent = "显示";
    }
    if (_0x24cb21) {
      _0x24cb21.textContent = "画质";
    }
    if (_0x295883) {
      _0x295883.textContent = "高级";
    }
  }
  function _0x3a2864(_0x2d9cf5) {
    _0x537faf("settings+settingsOption");
    _0x219772 = true;
    _0x2dc9cf.classList.add("visible");
    _0xcdb6ba.classList.add("active");
    var _0x14137c = document.getElementById("settingsPanelOverlay");
    if (_0x14137c) {
      _0x14137c.classList.add("visible");
    }
    _0x5ce789 = _0x2d9cf5;
    _0x1c1178 = true;
    _0x5a84a9();
    const _0x3fbedc = _0x4910a3(_0x2d9cf5);
    if (_0x3fbedc) {
      _0x3fbedc.group.classList.add("expanded");
      const _0x305997 = _0x4e4cd8(_0x2d9cf5);
      _0x3fbedc.titleEl.textContent = _0x305997;
      _0x2fdc8d(_0x2d9cf5);
    }
  }
  function _0x49ad9f(_0x13f070) {
    if (_0x1c1178 && _0x5ce789 === _0x13f070) {
      _0x927254();
      return;
    }
    _0x3a2864(_0x13f070);
  }
  function _0x2fdc8d(_0x49ab74) {
    try {
      if (window._apiMgrUnmountInline) {
        window._apiMgrUnmountInline();
      }
    } catch (_0x37aa5c) {}
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4b331b, "", "set", "I_CLOUD_FEATURE")) {
      _0x4b331b.innerHTML = "";
    }
    const _0x16930b = _0x4910a3(_0x49ab74);
    const _0x38b237 = _0x16930b ? _0x16930b.subList : null;
    if (_0x38b237) {
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x38b237, "", "set", "I_CLOUD_FEATURE")) {
        _0x38b237.innerHTML = "";
      }
    }
    function _0x5cf714(_0x1ed4c3) {
      _0x4b331b.appendChild(_0x1ed4c3);
      if (_0x38b237) {
        const _0x5940a6 = _0x1ed4c3.cloneNode(true);
        _0x5940a6.addEventListener("click", _0x1ed4c3.onclick || function (_0x5d8f8) {
          _0x1ed4c3.click();
        });
        _0x38b237.appendChild(_0x5940a6);
      }
    }
    function _0x3699ca(_0x2725d1, _0x28bf22, _0x18bd9b, _0x49d907, _0xaf78fb = false) {
      const _0x35139e = document.createElement("button");
      _0x35139e.type = "button";
      _0x35139e.className = "settings-sub-item" + (_0x18bd9b ? " active" : "") + (_0xaf78fb ? " locked" : "");
      let _0x2e062a;
      if (_0xaf78fb) {
        _0x2e062a = "<span class=\"sub-label\"><span class=\"lock-icon\">🔒</span> " + _0x31f01a(_0x2725d1) + " <span class=\"sub-desc\">PRO专属</span></span><span class=\"sub-check\">" + _0x14a18f + "</span>";
      } else {
        _0x2e062a = "<span class=\"sub-label\">" + _0x31f01a(_0x2725d1) + " " + (_0x28bf22 ? "<span class=\"sub-desc\">" + _0x31f01a(_0x28bf22) + "</span>" : "") + "</span><span class=\"sub-check\">" + _0x14a18f + "</span>";
      }
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x35139e, _0x2e062a, "set", "I_CLOUD_FEATURE")) {
        _0x35139e.innerHTML = _0x2e062a;
      }
      _0x35139e.onclick = _0x49d907;
      return _0x35139e;
    }
    if (_0x49ab74 === "fit") {
      _0x301d9a.textContent = "画面";
      _0x50f1b7.textContent = _0x3abcb2 ? _0x3abcb2.textContent || "" : "";
      const _0x1e50ca = [{
        value: 0,
        label: "包含",
        sub: "完整显示"
      }, {
        value: 1,
        label: "覆盖",
        sub: "沉浸填满"
      }, {
        value: 2,
        label: "拉伸",
        sub: "强制铺满"
      }];
      for (const _0x229bdf of _0x1e50ca) {
        const _0x2492a6 = _0x430d92 => {
          _0x430d92.stopPropagation();
          _0x2584ff(_0x229bdf.value);
          _0x927254();
          requestAnimationFrame(_0x24f1ac);
        };
        const _0x3465ef = document.createElement("button");
        _0x3465ef.type = "button";
        _0x3465ef.className = "ios-sheet-item" + (_0x1fbcb3 === _0x229bdf.value ? " active" : "");
        const _0x39cd2d = "<span class=\"ios-item-label\">" + _0x31f01a(_0x229bdf.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x229bdf.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3465ef, _0x39cd2d, "set", "I_CLOUD_FEATURE")) {
          _0x3465ef.innerHTML = _0x39cd2d;
        }
        _0x3465ef.addEventListener("click", _0x2492a6);
        _0x4b331b.appendChild(_0x3465ef);
        if (_0x38b237) {
          const _0x1c3916 = _0x3699ca(_0x229bdf.label, _0x229bdf.sub, _0x1fbcb3 === _0x229bdf.value, _0x2492a6);
          _0x38b237.appendChild(_0x1c3916);
        }
      }
      return;
    }
    if (_0x49ab74 === "cache") {
      const _0x73f1bb = ["cinemaV10Session", "cinema_custom_avatar", "cinemaOS_login_state_v5", "cinemaOS_login_state_v6", "cinemaOS_multi_servers_v1", "embyCredentials", "embyCredentials_legacy", "jellyfinCredentials", "mediaLibServerStates", "cinema_vip_v2", "cinema_trial_v2", "cinema_session_v1", "cinema_license_cache", "cinema_security_v2", "cinema_device_id_hw_v1", "cinema_device_id", "cinema_device_blocked_v1", "cinema_device_verified_v1", "cinema_user_id", "device_fingerprint", "polaris_device_id", "cinema_emby_device_id", "cinema_detail_preload_enabled", "cinema_detail_preload_migr_v2", "ai_device_id", "cinema_last_server_verify", "proguard_cache", "cinema_cd2_config", "cinema_cloud_config", "cinema_cloud_configs", "cb_smb_config", "cb_sftp_config", "cinema_cloud_browser_config", "cinema_cloud_favorites", "cinema_cloud_folder_favorites_v1", "cinema_cloud_last_location_v1", "cinema_cloud_last_active_source_v1", "polaris_library_media_roots_v1", "cinema_cloud_section_collapse_v1", "closeWindowBehavior", "cinema_startup_page", "libContinueServerChoice", "mpvHotkeysV1", "cinema_watch_history", "pw_cloud_history", "cinema_watch_deleted_keys", "cinema_watch_ledger_v2", "polaris_library_excluded_dirs_v1", "cinemaOS_cb_display_overrides_v1", "polaris_track_list_v1", "polaris_track_lib_status_v1", "polaris_track_last_played_v1", "polaris_idb_heartbeat_v1"];
      _0x301d9a.textContent = "缓存设置";
      _0x50f1b7.textContent = "管理缓存";
      let _0x3447a4 = parseInt(localStorage.getItem("cinema_cache_days") || "7");
      let _0x73c4be = localStorage.getItem("cinema_cache_path_display") || "默认位置";
      let _0x44ae26 = "";
      (async () => {
        if (typeof ipcRenderer !== "undefined") {
          try {
            const _0x12f449 = await ipcRenderer.invoke("cache-get-settings");
            if (_0x12f449) {
              _0x3447a4 = _0x12f449.cacheDays;
              _0x73c4be = _0x12f449.cachePath;
              localStorage.setItem("cinema_cache_days", _0x3447a4.toString());
              localStorage.setItem("cinema_cache_path_display", _0x73c4be);
              document.querySelectorAll(".cache-path-input").forEach(_0x289dc6 => {
                _0x289dc6.value = _0x73c4be;
              });
              document.querySelectorAll(".cache-days-input").forEach(_0x3e2d19 => {
                _0x3e2d19.value = _0x3447a4;
              });
              document.querySelectorAll(".cache-stats-value").forEach(_0x165631 => {
                _0x165631.textContent = _0x12f449.totalSizeMb + "MB";
              });
              document.querySelectorAll(".cache-stats-detail").forEach(_0x4ab783 => {
                _0x4ab783.textContent = _0x12f449.fileCount + "个文件";
              });
            }
          } catch (_0x318105) {
            console.error("[Cache] 获取设置失败:", _0x318105);
          }
        }
      })();
      const _0x212de8 = document.createElement("div");
      _0x212de8.className = "cache-settings-container";
      const _0x40a58e = "\n        <div class=\"cache-setting-group\">\n          <div class=\"cache-setting-label\">\n            <span class=\"cache-label-icon\">📁</span>\n            <span class=\"cache-label-text\">缓存位置</span>\n          </div>\n          <div class=\"cache-setting-input-row\">\n            <input type=\"text\" id=\"cachePathInput\" class=\"cache-path-input\" value=\"" + _0x31f01a(_0x73c4be) + "\" placeholder=\"点击右侧选择路径\" readonly>\n            <button type=\"button\" id=\"cacheOpenFolderBtn\" class=\"cache-path-btn\" title=\"打开缓存目录\">\n              <svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h6l2 2h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2zM5 6v12h14V8h-6.17l-2-2H5z\"/></svg>\n            </button>\n            <button type=\"button\" id=\"cachePathSelectBtn\" class=\"cache-path-btn primary\" title=\"选择文件夹\">\n              <svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z\"/></svg>\n            </button>\n          </div>\n        </div>\n        \n        <div class=\"cache-setting-group\">\n          <div class=\"cache-setting-label\">\n            <span class=\"cache-label-text\">缓存管理</span>\n          </div>\n          <div class=\"cache-days-input-row\">\n            <span class=\"cache-days-label\">保留天数</span>\n            <input type=\"number\" id=\"cacheDaysInput\" class=\"cache-days-input\" value=\"" + _0x3447a4 + "\" min=\"0\" max=\"365\" placeholder=\"7\">\n            <span class=\"cache-days-unit\">天</span>\n            <span class=\"cache-days-hint\">0 = 永久</span>\n          </div>\n          <div class=\"cache-stats-clear-row\">\n            <div class=\"cache-stats-info\">\n              <span class=\"cache-stats-value\">加载中...</span>\n              <span class=\"cache-stats-detail\">统计缓存占用</span>\n            </div>\n            <button type=\"button\" id=\"cacheClearBtn\" class=\"cache-clear-btn\">清理缓存</button>\n          </div>\n        </div>\n      ";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x212de8, _0x40a58e, "set", "I_CLOUD_FEATURE")) {
        _0x212de8.innerHTML = _0x40a58e;
      }
      _0x4b331b.appendChild(_0x212de8);
      if (_0x38b237) {
        const _0xdfa037 = _0x212de8.cloneNode(true);
        _0x38b237.appendChild(_0xdfa037);
        _0x38b237.classList.add("has-cache-settings");
        _0x449843(_0xdfa037);
      }
      _0x449843(_0x212de8);
      function _0x449843(_0x40e943) {
        const _0x3d150a = _0x40e943.querySelector("#cacheDaysInput") || _0x40e943.querySelector(".cache-days-input");
        if (_0x3d150a) {
          _0x3d150a.addEventListener("change", async _0x36b55a => {
            _0x36b55a.stopPropagation();
            let _0x353d01 = parseInt(_0x3d150a.value) || 0;
            if (_0x353d01 < 0) {
              _0x353d01 = 0;
            }
            if (_0x353d01 > 365) {
              _0x353d01 = 365;
            }
            _0x3d150a.value = _0x353d01;
            localStorage.setItem("cinema_cache_days", _0x353d01.toString());
            if (typeof ipcRenderer !== "undefined") {
              try {
                await ipcRenderer.invoke("cache-set-days", _0x353d01);
              } catch (_0x276734) {
                console.error("[Cache] 设置天数失败:", _0x276734);
              }
            }
            if (typeof updateTmdbCacheExpire === "function") {
              updateTmdbCacheExpire(_0x353d01);
            }
            document.querySelectorAll(".cache-days-input").forEach(_0x705c12 => {
              _0x705c12.value = _0x353d01;
            });
            _0x2f55c8(_0x353d01 === 0 ? "缓存设为永久保留" : "缓存保留" + _0x353d01 + "天", "📅");
          });
          _0x3d150a.addEventListener("click", _0x3851c8 => _0x3851c8.stopPropagation());
        }
        const _0x51baff = _0x40e943.querySelector("#cacheClearBtn") || _0x40e943.querySelector(".cache-clear-btn");
        if (_0x51baff) {
          _0x51baff.addEventListener("click", async _0x3a444b => {
            _0x3a444b.stopPropagation();
            let _0x4fdb62 = null;
            if (typeof ipcRenderer !== "undefined") {
              try {
                _0x4fdb62 = await ipcRenderer.invoke("cache-get-stats");
              } catch (_0x2f1a6c) {}
            }
            let _0xd5bc2b = 0;
            let _0x3de9b1 = 0;
            const _0x4dd1b7 = {
              tmdb: {
                label: "海报 / 影视信息",
                count: 0,
                keys: []
              },
              history: {
                label: "播放历史 / 继续观看",
                count: 0,
                keys: []
              },
              favorites: {
                label: "收藏 / 偏好",
                count: 0,
                keys: []
              },
              playerSettings: {
                label: "播放器设置",
                count: 0,
                keys: []
              },
              ai: {
                label: "AI 系统缓存",
                count: 0,
                keys: []
              },
              other: {
                label: "其他缓存",
                count: 0,
                keys: []
              }
            };
            try {
              for (let _0x5eb34b = 0; _0x5eb34b < localStorage.length; _0x5eb34b++) {
                const _0x3e2753 = localStorage.key(_0x5eb34b);
                if (!_0x3e2753) {
                  continue;
                }
                if (_0x73f1bb.includes(_0x3e2753)) {
                  _0x3de9b1++;
                  continue;
                }
                _0xd5bc2b++;
                if (["pw_tmdb_cache", "pw_home_cache", "polaris_blurhash_v1", "cinema_tmdb_key", "emby_title_mapping_cache"].includes(_0x3e2753)) {
                  _0x4dd1b7.tmdb.count++;
                  _0x4dd1b7.tmdb.keys.push(_0x3e2753);
                } else if (["cinema_watch_history", "pw_history", "pw_cloud_history", "pw_continueWatching", "cinema_play_history"].includes(_0x3e2753)) {
                  _0x4dd1b7.history.count++;
                  _0x4dd1b7.history.keys.push(_0x3e2753);
                } else if (["cinema_favorites", "libLastVisitedCategory"].includes(_0x3e2753)) {
                  _0x4dd1b7.favorites.count++;
                  _0x4dd1b7.favorites.keys.push(_0x3e2753);
                } else if (["cinema_renderer", "cinema_quality_mode", "cinema_scaler", "cinema_chroma", "cinema_filter", "cinema_player_style", "cinema_audio_preset", "cinema_ui_mode", "opensubtitles_api_key", "cinema_proxy_cache_enabled", "cinema_cache_days", "cinema_cache_path_display", "v10HomeTheme", "cinema_skip_settings", "ai_assistant_avatar"].includes(_0x3e2753)) {
                  _0x4dd1b7.playerSettings.count++;
                  _0x4dd1b7.playerSettings.keys.push(_0x3e2753);
                } else if (_0x3e2753.startsWith("ai_") || _0x3e2753 === "aiIntroMarks") {
                  _0x4dd1b7.ai.count++;
                  _0x4dd1b7.ai.keys.push(_0x3e2753);
                } else {
                  _0x4dd1b7.other.count++;
                  _0x4dd1b7.other.keys.push(_0x3e2753);
                }
              }
            } catch (_0x405e3f) {}
            let _0x490a87 = "";
            for (const _0x2db43b of Object.values(_0x4dd1b7)) {
              if (_0x2db43b.count > 0) {
                _0x490a87 += "\n                  <div class=\"atv-cache-dialog-stat-row\">\n                    <span class=\"atv-cache-dialog-stat-label\">" + _0x2db43b.label + "</span>\n                    <span class=\"atv-cache-dialog-stat-value\">" + _0x2db43b.count + " 项</span>\n                  </div>";
              }
            }
            const _0x3f1314 = document.createElement("div");
            _0x3f1314.className = "atv-cache-dialog-overlay";
            const _0x2a2204 = "\n              <div class=\"atv-cache-dialog\" style=\"max-height:85vh;overflow-y:auto;\">\n                <div class=\"atv-cache-dialog-title\">清理缓存</div>\n                <div class=\"atv-cache-dialog-message\">将清除文件缓存与本地数据缓存，<strong style=\"color:#1d1d1f;\">登录信息不受影响</strong></div>\n                \n                <div class=\"atv-cache-dialog-stats\">\n                  <div class=\"atv-cache-dialog-stat-row\" style=\"padding-bottom:10px;margin-bottom:6px;border-bottom:2px solid rgba(0,0,0,0.08);\">\n                    <span class=\"atv-cache-dialog-stat-label\" style=\"font-weight:600;\">文件缓存</span>\n                    <span class=\"atv-cache-dialog-stat-value highlight\">" + (_0x4fdb62 ? _0x4fdb62.total.sizeMB + " MB" : "计算中...") + "</span>\n                  </div>\n                  <div class=\"atv-cache-dialog-stat-row\">\n                    <span class=\"atv-cache-dialog-stat-label\">\u3000通用缓存</span>\n                    <span class=\"atv-cache-dialog-stat-value\">" + (_0x4fdb62 ? _0x4fdb62.general.count + " 个文件" : "-") + "</span>\n                  </div>\n                  <div class=\"atv-cache-dialog-stat-row\">\n                    <span class=\"atv-cache-dialog-stat-label\">\u3000视频缓存</span>\n                    <span class=\"atv-cache-dialog-stat-value\">" + (_0x4fdb62 ? _0x4fdb62.video.count + " 个视频 (" + _0x4fdb62.video.chunks + " 个分块)" : "-") + "</span>\n                  </div>\n                  <div class=\"atv-cache-dialog-stat-row\">\n                    <span class=\"atv-cache-dialog-stat-label\">\u3000海报缓存</span>\n                    <span class=\"atv-cache-dialog-stat-value\">" + (_0x4fdb62 ? _0x4fdb62.tmdb.count + " 个文件" : "-") + "</span>\n                  </div>\n                  <div class=\"atv-cache-dialog-stat-row\">\n                    <span class=\"atv-cache-dialog-stat-label\">\u3000图片缓存</span>\n                    <span class=\"atv-cache-dialog-stat-value\">" + (_0x4fdb62 && _0x4fdb62.images ? _0x4fdb62.images.count + " 张 (" + (_0x4fdb62.images.size / 1048576).toFixed(1) + " MB)" : "-") + "</span>\n                  </div>\n                </div>\n\n                <div class=\"atv-cache-dialog-stats\" style=\"margin-top:12px;\">\n                  <div class=\"atv-cache-dialog-stat-row\" style=\"padding-bottom:10px;margin-bottom:6px;border-bottom:2px solid rgba(0,0,0,0.08);\">\n                    <span class=\"atv-cache-dialog-stat-label\" style=\"font-weight:600;\">本地数据缓存</span>\n                    <span class=\"atv-cache-dialog-stat-value highlight\">" + _0xd5bc2b + " 项</span>\n                  </div>\n                  " + _0x490a87 + "\n                </div>\n\n                <div style=\"margin-top:10px;font-size:12px;opacity:.6;line-height:1.5;\">刮削库、手动匹配、追剧记录与登录信息不会被清除</div>\n\n                <div class=\"atv-cache-dialog-actions\">\n                  <button class=\"atv-cache-dialog-btn atv-cache-dialog-btn-cancel\">取消</button>\n                  <button class=\"atv-cache-dialog-btn atv-cache-dialog-btn-confirm\">确认清理</button>\n                </div>\n              </div>\n            ";
            if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3f1314, _0x2a2204, "set", "I_CLOUD_FEATURE")) {
              _0x3f1314.innerHTML = _0x2a2204;
            }
            document.body.appendChild(_0x3f1314);
            requestAnimationFrame(() => {
              _0x3f1314.classList.add("visible");
            });
            const _0x2fe3d2 = () => {
              _0x3f1314.classList.remove("visible");
              setTimeout(() => _0x3f1314.remove(), 300);
            };
            _0x3f1314.addEventListener("click", _0x5c0b86 => {
              if (_0x5c0b86.target === _0x3f1314) {
                _0x2fe3d2();
              }
            });
            _0x3f1314.querySelector(".atv-cache-dialog-btn-cancel").addEventListener("click", _0x2fe3d2);
            _0x3f1314.querySelector(".atv-cache-dialog-btn-confirm").addEventListener("click", async () => {
              _0x2fe3d2();
              try {
                let _0x3b205e = 0;
                if (typeof clearAllTmdbCache === "function") {
                  await clearAllTmdbCache();
                  _0x3b205e++;
                }
                if (typeof ipcRenderer !== "undefined") {
                  if (typeof window.lcbClearZhLogoCache === "function") {
                    window.lcbClearZhLogoCache();
                  }
                  if (typeof window.pwCacheExclusive === "function") {
                    await window.pwCacheExclusive(function () {
                      return ipcRenderer.invoke("cache-clear", {
                        includeChromium: true
                      });
                    });
                  } else {
                    await ipcRenderer.invoke("cache-clear", {
                      includeChromium: true
                    });
                  }
                  _0x3b205e++;
                }
                if (typeof ipcRenderer !== "undefined") {
                  await ipcRenderer.invoke("proxy-clear-all");
                  _0x3b205e++;
                }
                if (typeof ThumbnailManager !== "undefined" && ThumbnailManager.clearCache) {
                  await ThumbnailManager.clearCache();
                  _0x3b205e++;
                }
                try {
                  const _0x394d12 = [];
                  for (let _0x57deab = 0; _0x57deab < localStorage.length; _0x57deab++) {
                    const _0x31736b = localStorage.key(_0x57deab);
                    if (_0x31736b && !_0x73f1bb.includes(_0x31736b)) {
                      _0x394d12.push(_0x31736b);
                    }
                  }
                  for (const _0x394f40 of _0x394d12) {
                    try {
                      localStorage.removeItem(_0x394f40);
                    } catch (_0x42d9c4) {}
                  }
                  console.log("[Cache] ✓ 已清除", _0x394d12.length, "个 localStorage 项，保留", _0x73f1bb.length, "个登录相关项");
                } catch (_0x5ec7a5) {
                  console.error("[Cache] localStorage 选择性清除失败:", _0x5ec7a5);
                }
                try {
                  const _0x1098cc = ["polaris-library", "polaris-scraping", "polaris-sync"];
                  if (typeof indexedDB !== "undefined" && indexedDB.databases) {
                    const _0x1fd830 = await indexedDB.databases();
                    if (Array.isArray(_0x1fd830)) {
                      for (const _0x3b7317 of _0x1fd830) {
                        if (_0x3b7317 && _0x3b7317.name && !_0x1098cc.includes(_0x3b7317.name)) {
                          await new Promise(_0x353323 => {
                            const _0x49f461 = indexedDB.deleteDatabase(_0x3b7317.name);
                            _0x49f461.onsuccess = () => _0x353323();
                            _0x49f461.onerror = () => _0x353323();
                            _0x49f461.onblocked = () => _0x353323();
                          });
                        }
                      }
                    }
                  }
                } catch (_0x29ed00) {}
                document.querySelectorAll(".cache-stats-value").forEach(_0x1b7678 => {
                  _0x1b7678.textContent = "0MB";
                });
                document.querySelectorAll(".cache-stats-detail").forEach(_0x444e20 => {
                  _0x444e20.textContent = "0个文件";
                });
                _0x2f55c8("缓存已清理（登录信息与刮削库已保留）", "🗑️");
              } catch (_0x36bf98) {
                console.error("清理缓存失败:", _0x36bf98);
                _0x2f55c8("清理缓存失败", "❌");
              }
            });
          });
        }
        const _0x16434d = _0x40e943.querySelector("#cacheOpenFolderBtn") || _0x40e943.querySelector(".cache-path-btn:not(.primary)");
        if (_0x16434d) {
          _0x16434d.addEventListener("click", async _0x2da096 => {
            _0x2da096.stopPropagation();
            try {
              if (typeof ipcRenderer !== "undefined") {
                const _0x42124b = await ipcRenderer.invoke("cache-get-path");
                var _0x4c6366 = window.electronAPI && window.electronAPI.shell || null;
                if (_0x42124b && _0x4c6366 && typeof _0x4c6366.openPath === "function") {
                  _0x4c6366.openPath(_0x42124b);
                  _0x2f55c8("正在打开缓存目录...", "📂");
                } else if (_0x42124b) {
                  _0x2f55c8("缓存目录: " + _0x42124b, "📂");
                }
              } else {
                _0x2f55c8("浏览器环境使用localStorage存储", "💾");
              }
            } catch (_0x45a236) {
              _0x2f55c8("无法打开缓存目录", "❌");
            }
          });
        }
        const _0x5de8d6 = _0x40e943.querySelector("#cachePathSelectBtn") || _0x40e943.querySelector(".cache-path-btn.primary");
        const _0x571aba = _0x40e943.querySelector("#cachePathInput") || _0x40e943.querySelector(".cache-path-input");
        if (_0x5de8d6 && _0x571aba) {
          _0x5de8d6.addEventListener("click", async _0x38c303 => {
            _0x38c303.stopPropagation();
            if (typeof ipcRenderer !== "undefined") {
              try {
                const _0x1ca600 = await ipcRenderer.invoke("cache-select-folder");
                if (_0x1ca600 && _0x1ca600.success === false) {
                  if (_0x1ca600.error) {
                    _0x2f55c8(_0x1ca600.error, "❌");
                  }
                  return;
                }
                if (_0x1ca600 && _0x1ca600.success && _0x1ca600.path) {
                  document.querySelectorAll(".cache-path-input").forEach(_0x514ee7 => {
                    _0x514ee7.value = _0x1ca600.path;
                  });
                  localStorage.setItem("cinema_cache_path_display", _0x1ca600.path);
                  try {
                    const _0x37c259 = await ipcRenderer.invoke("cache-get-settings");
                    if (_0x37c259) {
                      document.querySelectorAll(".cache-stats-value").forEach(_0xd12efd => {
                        _0xd12efd.textContent = _0x37c259.totalSizeMb + "MB";
                      });
                      document.querySelectorAll(".cache-stats-detail").forEach(_0x54b624 => {
                        _0x54b624.textContent = _0x37c259.fileCount + "个文件";
                      });
                    }
                  } catch (_0x954adf) {}
                  if (typeof _0x1ca600.failureCount === "number" && _0x1ca600.failureCount > 0) {
                    _0x2f55c8("缓存目录已更改，但有 " + _0x1ca600.failureCount + " 个文件未能迁移", "⚠️");
                  } else if (_0x1ca600.migrated && typeof _0x1ca600.migratedCount === "number") {
                    const _0x5a3218 = _0x1ca600.migratedSize ? (_0x1ca600.migratedSize / 1024 / 1024).toFixed(1) : "0";
                    _0x2f55c8("缓存目录已更改（已迁移 " + _0x1ca600.migratedCount + " 个文件 / " + _0x5a3218 + "MB）", "✅");
                  } else {
                    _0x2f55c8("缓存目录已更改", "✅");
                  }
                  if (_0x1ca600.needRestart) {
                    _0x53517c();
                  }
                }
              } catch (_0x2086cc) {
                console.error("[Cache] 选择文件夹失败:", _0x2086cc);
                _0x2f55c8("选择文件夹失败", "❌");
              }
            } else {
              _0x2f55c8("浏览器环境不支持自定义路径", "⚠️");
            }
          });
        }
      }
      function _0x53517c() {
        try {
          const _0x27bf4a = document.getElementById("_cacheRestartOverlay");
          if (_0x27bf4a) {
            _0x27bf4a.remove();
          }
          const _0x43ea08 = document.createElement("div");
          _0x43ea08.id = "_cacheRestartOverlay";
          _0x43ea08.className = "atv-cache-dialog-overlay";
          const _0x16b85e = "\n            <div class=\"atv-cache-dialog\">\n              <div class=\"atv-cache-dialog-title\">需要重启应用</div>\n              <div class=\"atv-cache-dialog-message\">\n                缓存目录已更换，需重启应用才能让<strong style=\"color:#1d1d1f;\">本地存储 / 登录态 / 浏览历史</strong>跟随新位置。\n                <br><br>是否立即重启？\n              </div>\n              <div class=\"atv-cache-dialog-actions\">\n                <button class=\"atv-cache-dialog-btn atv-cache-dialog-btn-cancel\">稍后重启</button>\n                <button class=\"atv-cache-dialog-btn atv-cache-dialog-btn-confirm\">立即重启</button>\n              </div>\n            </div>\n          ";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x43ea08, _0x16b85e, "set", "I_CLOUD_FEATURE")) {
            _0x43ea08.innerHTML = _0x16b85e;
          }
          document.body.appendChild(_0x43ea08);
          requestAnimationFrame(() => _0x43ea08.classList.add("visible"));
          const _0x2e5aa4 = () => {
            _0x43ea08.classList.remove("visible");
            setTimeout(() => _0x43ea08.remove(), 300);
          };
          _0x43ea08.addEventListener("click", _0x4359fb => {
            if (_0x4359fb.target === _0x43ea08) {
              _0x2e5aa4();
            }
          });
          _0x43ea08.querySelector(".atv-cache-dialog-btn-cancel").addEventListener("click", _0x2e5aa4);
          _0x43ea08.querySelector(".atv-cache-dialog-btn-confirm").addEventListener("click", async () => {
            _0x2e5aa4();
            try {
              if (typeof ipcRenderer !== "undefined") {
                await ipcRenderer.invoke("app-relaunch");
              }
            } catch (_0x5e1519) {
              console.error("[Cache] 重启失败:", _0x5e1519);
              _0x2f55c8("重启失败，请手动重启应用", "❌");
            }
          });
        } catch (_0x11abf5) {
          console.error("[Cache] 显示重启对话框失败:", _0x11abf5);
        }
      }
      return;
    }
    if (_0x49ab74 === "mpvCache") {
      _0x301d9a.textContent = "MPV预缓存";
      _0x50f1b7.textContent = "容量限制与暂停续缓策略";
      const _0x485489 = 50;
      const _0x2a711c = 15360;
      const _0x4a0c4b = 300;
      const _0x4c57e4 = _0x33e479 => {
        const _0x4d7e10 = parseInt(_0x33e479);
        if (!Number.isFinite(_0x4d7e10) || _0x4d7e10 <= 0) {
          return "默认";
        }
        if (_0x4d7e10 >= 1024) {
          return (_0x4d7e10 / 1024).toFixed(_0x4d7e10 % 1024 === 0 ? 0 : 1) + "GiB";
        } else {
          return _0x4d7e10 + "MiB";
        }
      };
      const _0x22ccdd = window._polarisMpvCachePolicy || null;
      if (!_0x22ccdd) {
        _0x50f1b7.textContent = "正在读取播放器权威设置…";
        return;
      }
      let _0x231e76 = !!_0x22ccdd.limitEnabled;
      let _0x2f84fc = Number(_0x22ccdd.maxMiB);
      let _0x529c94 = !!_0x22ccdd.cacheWhilePaused;
      if (isNaN(_0x2f84fc) || _0x2f84fc < _0x485489 || _0x2f84fc > _0x2a711c) {
        _0x2f84fc = _0x4a0c4b;
      }
      let _0x3ed81b = {
        enabled: _0x231e76,
        mb: _0x2f84fc,
        pauseContinue: _0x529c94
      };
      let _0x2b3083 = 0;
      let _0x320708 = Promise.resolve();
      const _0x36bedd = () => (_0x231e76 ? _0x4c57e4(_0x2f84fc) : "完整媒体") + (_0x529c94 ? " · 续缓" : "") + (_0x22ccdd.runtime && _0x22ccdd.runtime.diskClamped ? " · 受磁盘限制" : "");
      const _0x2eac3f = document.createElement("div");
      _0x2eac3f.className = "mpv-cache-settings-container" + (_0x231e76 ? "" : " disabled");
      const _0xf45bc2 = "\n        <div class=\"mpv-cache-row\">\n          <span class=\"mpv-cache-row-label\">启用自定义容量上限</span>\n          <label class=\"ios-switch\">\n            <input type=\"checkbox\" class=\"mpv-cache-enable-input\" " + (_0x231e76 ? "checked" : "") + ">\n            <span class=\"ios-switch-slider\"></span>\n          </label>\n        </div>\n        <div class=\"mpv-cache-row-hint\">关闭：首帧后连续预缓存完整当前媒体<br>开启：使用所选 MPV 包缓存预算；磁盘模式按包元数据计量，并非下载文件的精确字节配额。两种模式均使用 30 秒内存启播档，不会创建额外下载请求</div>\n\n        <div class=\"mpv-cache-row\" style=\"flex-direction:column;align-items:stretch;gap:6px;\">\n          <div style=\"display:flex;justify-content:space-between;align-items:center;\">\n            <span class=\"mpv-cache-row-label\">MPV 缓存预算</span>\n            <span class=\"mpv-cache-unit\">50 MiB – 15 GiB</span><!-- [mibfix 20260702] 与 Rust 实发单位对齐(mpv.rs 下发 \"{}MiB\"), 原标 MB 偏差约4.9% -->\n\n          </div>\n          <div class=\"mpv-cache-slider-row\">\n            <input type=\"range\" class=\"mpv-cache-slider mpv-cache-mb-slider\" min=\"" + _0x485489 + "\" max=\"" + _0x2a711c + "\" step=\"50\" value=\"" + _0x2f84fc + "\" " + (_0x231e76 ? "" : "disabled") + ">\n            <input type=\"number\" class=\"mpv-cache-input mpv-cache-mb-input\" min=\"" + _0x485489 + "\" max=\"" + _0x2a711c + "\" value=\"" + _0x2f84fc + "\" " + (_0x231e76 ? "" : "disabled") + ">\n            <span class=\"mpv-cache-unit\">MiB</span>\n          </div>\n        </div>\n\n        <div class=\"mpv-cache-policy-divider\"></div>\n        <div class=\"mpv-cache-row mpv-cache-pause-independent\">\n          <span class=\"mpv-cache-row-label\">暂停时继续缓冲</span>\n          <label class=\"ios-switch\">\n            <input type=\"checkbox\" class=\"mpv-cache-pause-input\" " + (_0x529c94 ? "checked" : "") + ">\n            <span class=\"ios-switch-slider\"></span>\n          </label>\n        </div>\n        <div class=\"mpv-cache-row-hint mpv-cache-pause-independent\">仅网络源生效；开启后暂停期间继续沿同一媒体请求读取，直到完整当前媒体或所选预算；关闭后暂停收敛为 30 秒读前窗，恢复播放后继续原缓存目标</div>\n      ";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2eac3f, _0xf45bc2, "set", "I_CLOUD_FEATURE")) {
        _0x2eac3f.innerHTML = _0xf45bc2;
      }
      _0x4b331b.appendChild(_0x2eac3f);
      let _0xcb907b = null;
      if (_0x38b237) {
        _0xcb907b = _0x2eac3f.cloneNode(true);
        _0x38b237.appendChild(_0xcb907b);
      }
      function _0x1a3d2d(_0x32c52d) {
        const _0x88a48e = _0x32c52d.querySelector(".mpv-cache-enable-input");
        const _0x128076 = _0x32c52d.querySelector(".mpv-cache-mb-slider");
        const _0x81a7e2 = _0x32c52d.querySelector(".mpv-cache-mb-input");
        const _0x4ffa00 = _0x32c52d.querySelector(".mpv-cache-pause-input");
        function _0x13329d() {
          [_0x2eac3f, _0xcb907b].forEach(_0x15477d => {
            if (!_0x15477d) {
              return;
            }
            _0x15477d.classList.toggle("disabled", !_0x231e76);
            const _0x14a42a = _0x15477d.querySelector(".mpv-cache-enable-input");
            const _0x2fe8af = _0x15477d.querySelector(".mpv-cache-mb-slider");
            const _0x1b3d1c = _0x15477d.querySelector(".mpv-cache-mb-input");
            const _0x3ea8cf = _0x15477d.querySelector(".mpv-cache-pause-input");
            if (_0x14a42a && _0x14a42a.checked !== _0x231e76) {
              _0x14a42a.checked = _0x231e76;
            }
            if (_0x3ea8cf && _0x3ea8cf.checked !== _0x529c94) {
              _0x3ea8cf.checked = _0x529c94;
            }
            [_0x2fe8af, _0x1b3d1c].forEach(_0x580011 => {
              if (_0x580011) {
                _0x580011.disabled = !_0x231e76;
              }
            });
            if (_0x2fe8af && +_0x2fe8af.value !== _0x2f84fc) {
              _0x2fe8af.value = _0x2f84fc;
            }
            if (_0x1b3d1c && +_0x1b3d1c.value !== _0x2f84fc) {
              _0x1b3d1c.value = _0x2f84fc;
            }
          });
        }
        async function _0x2a4f1d() {
          const _0x2dcbd1 = ++_0x2b3083;
          window._polarisMpvCacheMutationGen = (window._polarisMpvCacheMutationGen || 0) + 1;
          const _0x9c96f4 = {
            limitEnabled: !!_0x231e76,
            maxMiB: _0x57dde7(_0x2f84fc),
            cacheWhilePaused: !!_0x529c94
          };
          try {
            if (typeof ipcRenderer === "undefined" || typeof ipcRenderer.invoke !== "function") {
              throw new Error("MPV cache policy IPC unavailable");
            }
            const _0x26cd22 = _0x320708.then(() => ipcRenderer.invoke("mpv-save-cache-policy", _0x9c96f4), () => ipcRenderer.invoke("mpv-save-cache-policy", _0x9c96f4));
            _0x320708 = _0x26cd22.catch(() => undefined);
            const _0x397d15 = await _0x26cd22;
            if (_0x2dcbd1 !== _0x2b3083) {
              return false;
            }
            if (!_0x397d15 || typeof _0x397d15.limitEnabled !== "boolean" || !Number.isInteger(Number(_0x397d15.maxMiB)) || typeof _0x397d15.cacheWhilePaused !== "boolean") {
              throw new Error("MPV cache policy response invalid");
            }
            _0x231e76 = _0x397d15.limitEnabled;
            _0x2f84fc = _0x57dde7(_0x397d15.maxMiB);
            _0x529c94 = _0x397d15.cacheWhilePaused;
            _0x3ed81b = {
              enabled: _0x231e76,
              mb: _0x2f84fc,
              pauseContinue: _0x529c94
            };
            window._polarisMpvCachePolicy = _0x397d15;
            localStorage.setItem("cinema_mpv_cache_limit_enabled", _0x231e76 ? "1" : "0");
            localStorage.setItem("cinema_mpv_cache_max_mb", String(_0x2f84fc));
            localStorage.setItem("cinema_mpv_cache_while_paused", _0x529c94 ? "1" : "0");
            _0x13329d();
            if (_0x2e0a34) {
              _0x2e0a34.textContent = _0x36bedd();
            }
            try {
              window.dispatchEvent(new CustomEvent("polaris-mpv-cache-policy-changed", {
                detail: _0x397d15
              }));
            } catch (_0x3d3cbb) {}
            return _0x397d15;
          } catch (_0x1c2c91) {
            if (_0x2dcbd1 !== _0x2b3083) {
              return false;
            }
            _0x231e76 = _0x3ed81b.enabled;
            _0x2f84fc = _0x3ed81b.mb;
            _0x529c94 = _0x3ed81b.pauseContinue;
            _0x13329d();
            if (_0x2e0a34) {
              _0x2e0a34.textContent = _0x36bedd();
            }
            console.error("[MPV Cache] 保存原子策略失败:", _0x1c2c91);
            if (typeof _0x2f55c8 === "function") {
              _0x2f55c8("MPV缓存设置保存失败，已恢复原设置", "❌");
            }
            return null;
          }
        }
        function _0x25f1e6(_0x1e20d1, _0x1fdaaa, _0x27e5a1) {
          const _0x36f93a = _0x1e20d1 && _0x1e20d1.runtimeApply;
          if (!_0x36f93a || _0x36f93a.state === "no-active-network-media") {
            return "设置已保存，下次网络播放生效";
          }
          if (_0x36f93a.state === "deferred-until-first-frame") {
            return _0x27e5a1 || "设置已保存，将在当前媒体首帧后生效";
          }
          if (_0x36f93a.applied === true) {
            return _0x1fdaaa || "设置已应用到当前媒体";
          }
          if (_0x36f93a.state === "apply-failed") {
            return "设置已保存，但当前会话应用失败；下次播放将使用新设置";
          }
          return "设置已保存";
        }
        function _0x57dde7(_0x27aa83) {
          _0x27aa83 = parseInt(_0x27aa83);
          if (isNaN(_0x27aa83)) {
            _0x27aa83 = _0x4a0c4b;
          }
          return Math.max(_0x485489, Math.min(_0x2a711c, _0x27aa83));
        }
        if (_0x88a48e) {
          _0x88a48e.addEventListener("change", async _0x551730 => {
            _0x551730.stopPropagation();
            _0x231e76 = !!_0x88a48e.checked;
            _0x13329d();
            const _0xfb8683 = _0x231e76;
            const _0x582638 = await _0x2a4f1d();
            if (_0x582638 && typeof _0x2f55c8 === "function") {
              _0x2f55c8(_0x25f1e6(_0x582638, _0xfb8683 ? "自定义容量已应用到当前媒体" : "完整媒体缓存已应用到当前媒体", _0xfb8683 ? "自定义容量将在当前媒体首帧后生效" : "完整媒体缓存将在当前媒体首帧后生效"), _0xfb8683 ? "🛡️" : "♾️");
            }
          });
          _0x88a48e.addEventListener("click", _0x1db48d => _0x1db48d.stopPropagation());
        }
        if (_0x4ffa00) {
          _0x4ffa00.addEventListener("change", async _0x57fc68 => {
            _0x57fc68.stopPropagation();
            _0x529c94 = !!_0x4ffa00.checked;
            _0x13329d();
            const _0x4ce91b = _0x529c94;
            const _0x459e45 = await _0x2a4f1d();
            if (_0x459e45 && typeof _0x2f55c8 === "function") {
              _0x2f55c8(_0x25f1e6(_0x459e45, _0x4ce91b ? "暂停续缓已应用到当前媒体" : "暂停续缓已关闭，当前媒体已恢复常态预读", _0x4ce91b ? "暂停续缓将在当前媒体首帧后生效" : "暂停策略将在当前媒体首帧后生效"), _0x4ce91b ? "▶" : "Ⅱ");
            }
          });
          _0x4ffa00.addEventListener("click", _0x35d52f => _0x35d52f.stopPropagation());
        }
        if (_0x128076) {
          _0x128076.addEventListener("input", _0x23a124 => {
            _0x23a124.stopPropagation();
            _0x2f84fc = _0x57dde7(_0x128076.value);
            _0x13329d();
          });
          _0x128076.addEventListener("change", async _0x4a6160 => {
            _0x4a6160.stopPropagation();
            _0x2f84fc = _0x57dde7(_0x128076.value);
            _0x13329d();
            await _0x2a4f1d();
          });
          _0x128076.addEventListener("click", _0x3eb501 => _0x3eb501.stopPropagation());
        }
        if (_0x81a7e2) {
          _0x81a7e2.addEventListener("change", async _0x387177 => {
            _0x387177.stopPropagation();
            _0x2f84fc = _0x57dde7(_0x81a7e2.value);
            _0x13329d();
            await _0x2a4f1d();
          });
          _0x81a7e2.addEventListener("click", _0x49cd4c => _0x49cd4c.stopPropagation());
        }
      }
      _0x1a3d2d(_0x2eac3f);
      if (_0xcb907b) {
        _0x1a3d2d(_0xcb907b);
      }
      _0x2eac3f.addEventListener("click", _0x28de11 => _0x28de11.stopPropagation());
      if (_0xcb907b) {
        _0xcb907b.addEventListener("click", _0xb2c7aa => _0xb2c7aa.stopPropagation());
      }
      return;
    }
    if (_0x49ab74 === "overlayMode") {
      _0x301d9a.textContent = "覆盖层模式";
      _0x50f1b7.textContent = _0x197d1b.textContent || "";
      const _0x13c837 = [{
        id: 0,
        label: "兼容模式",
        sub: "最广泛兼容 · 不受显卡驱动更新影响"
      }, {
        id: 1,
        label: "子窗口模式",
        sub: "零延迟原生跟随 · 部分显卡驱动可能不兼容"
      }];
      for (const _0x58186b of _0x13c837) {
        const _0x2aab02 = _0x58186b.id === _0x421bbc;
        const _0x49ad44 = _0x3101f2 => {
          _0x3101f2.stopPropagation();
          ipcRenderer.invoke("set-overlay-render-mode", _0x58186b.id).then(_0x4769ad => {
            if (_0x4769ad && _0x4769ad.success) {
              _0x421bbc = _0x58186b.id;
              _0x197d1b.textContent = _0x58186b.id === 1 ? "子窗口" : "兼容";
              _0x927254();
              _0x2f55c8("覆盖层模式已切换，重启播放器后生效");
            }
          });
        };
        const _0x2c037e = document.createElement("button");
        _0x2c037e.type = "button";
        _0x2c037e.className = "ios-sheet-item" + (_0x2aab02 ? " active" : "");
        const _0xb2becd = "<span class=\"ios-item-label\">" + _0x31f01a(_0x58186b.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x58186b.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2c037e, _0xb2becd, "set", "I_CLOUD_FEATURE")) {
          _0x2c037e.innerHTML = _0xb2becd;
        }
        _0x2c037e.addEventListener("click", _0x49ad44);
        _0x4b331b.appendChild(_0x2c037e);
        if (_0x38b237) {
          const _0x31539b = _0x3699ca(_0x58186b.label, _0x58186b.sub, _0x2aab02, _0x49ad44);
          _0x38b237.appendChild(_0x31539b);
        }
      }
      return;
    }
    if (_0x49ab74 === "playerEngine") {
      _0x301d9a.textContent = "播放器引擎";
      _0x50f1b7.textContent = _0x3dcce3 && _0x3dcce3.textContent || "";
      try {
        if (_0x130e6e) {
          _0x130e6e.classList.add("active-option");
        }
      } catch (_0x578b38) {}
      const _0x34c4d8 = !!window._polarisEngineGate && window._polarisEngineGate.pro === true;
      const _0x50ab1c = !!window._polarisEngineGate && window._polarisEngineGate.rolloutOpen === true;
      const _0x29f166 = [{
        id: "mpv",
        label: "MPV 播放器",
        sub: "当前内核 · 稳定推荐",
        disabled: false
      }, {
        id: "polaris",
        label: "AusHD 播放器",
        sub: "自研内核 · 测试版",
        pro: true,
        disabled: !_0x34c4d8 || !_0x50ab1c
      }];
      const _0x4d8d63 = localStorage.getItem("cinema_player_engine") || "mpv";
      for (const _0x27c3bc of _0x29f166) {
        const _0x5b1158 = !_0x27c3bc.disabled && _0x27c3bc.id === _0x4d8d63;
        const _0x745f91 = _0x9ac1a6 => {
          _0x9ac1a6.stopPropagation();
          if (_0x27c3bc.disabled) {
            return;
          }
          const _0x2160f9 = localStorage.getItem("cinema_player_engine") || "mpv";
          localStorage.setItem("cinema_player_engine", _0x27c3bc.id);
          if (_0x3dcce3) {
            _0x3dcce3.textContent = _0x27c3bc.label;
          }
          _0x5b4d2a(_0x27c3bc.id);
          _0x927254();
          if (typeof ipcRenderer !== "undefined") {
            ipcRenderer.invoke("mpv-set-player-engine", _0x27c3bc.id).then(() => {
              if (_0x27c3bc.id === _0x2160f9) {
                return;
              }
              _0x2f55c8("播放器引擎已切换为 " + _0x27c3bc.label + "，下次播放生效", "🎬");
            }).catch(_0x586a4a => {
              localStorage.setItem("cinema_player_engine", _0x2160f9);
              const _0x265c33 = _0x2160f9 === "polaris" ? "AusHD 播放器" : "MPV 播放器";
              if (_0x3dcce3) {
                _0x3dcce3.textContent = _0x265c33;
              }
              _0x5b4d2a(_0x2160f9);
              if (typeof window.polarisHandleProGate === "function" && window.polarisHandleProGate(_0x586a4a)) {
                return;
              }
              _0x2f55c8("切换失败，已保持 " + _0x265c33 + "：" + (_0x586a4a && _0x586a4a.message ? _0x586a4a.message : _0x586a4a), "⚠️");
            });
          }
        };
        const _0x4dacd6 = document.createElement("button");
        _0x4dacd6.type = "button";
        _0x4dacd6.className = "ios-sheet-item" + (_0x5b1158 ? " active" : "") + (_0x27c3bc.disabled ? " is-disabled" : "");
        if (_0x27c3bc.disabled) {
          _0x4dacd6.disabled = true;
          _0x4dacd6.setAttribute("aria-disabled", "true");
          _0x4dacd6.title = _0x50ab1c ? "PRO 专属" : "测试通道暂未开放";
        }
        const _0x59cfb7 = _0x27c3bc.pro ? "<span class=\"ios-item-probadge\">PRO</span>" : "";
        const _0x2f09ce = "<span class=\"ios-item-label\">" + _0x31f01a(_0x27c3bc.label) + _0x59cfb7 + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x27c3bc.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4dacd6, _0x2f09ce, "set", "I_CLOUD_FEATURE")) {
          _0x4dacd6.innerHTML = _0x2f09ce;
        }
        _0x4dacd6.addEventListener("click", _0x745f91);
        _0x4b331b.appendChild(_0x4dacd6);
        if (_0x38b237) {
          const _0x5e4c17 = _0x3699ca(_0x27c3bc.label, _0x27c3bc.sub, _0x5b1158, _0x745f91);
          if (_0x27c3bc.pro) {
            try {
              const _0x32816c = _0x5e4c17.querySelector(".sub-label");
              const _0x1db576 = _0x32816c ? _0x32816c.firstChild : null;
              if (_0x32816c && _0x1db576) {
                const _0x445c7f = document.createElement("span");
                _0x32816c.insertBefore(_0x445c7f, _0x1db576);
                _0x445c7f.appendChild(_0x1db576);
                const _0x1ec429 = document.createElement("span");
                _0x1ec429.className = "ios-item-probadge";
                _0x1ec429.textContent = "PRO";
                _0x445c7f.appendChild(_0x1ec429);
              }
            } catch (_0x4f1af6) {}
          }
          if (_0x27c3bc.disabled) {
            _0x5e4c17.classList.add("is-disabled");
            _0x5e4c17.disabled = true;
            _0x5e4c17.setAttribute("aria-disabled", "true");
            _0x5e4c17.title = _0x50ab1c ? "PRO 专属" : "测试通道暂未开放";
          }
          _0x38b237.appendChild(_0x5e4c17);
        }
      }
      return;
    }
    if (_0x49ab74 === "mpvQuality") {
      _0x301d9a.textContent = "MPV 画质模式";
      _0x50f1b7.textContent = _0x5278aa.textContent || "";
      const _0x41db86 = localStorage.getItem("cinema_mpv_quality_mode") || "ultra";
      const _0x420542 = [{
        id: "ultra",
        label: "极致画质",
        sub: "EWA Lanczos + HDR · 高端GPU推荐"
      }, {
        id: "balanced",
        label: "均衡模式",
        sub: "Lanczos缩放 · 中端GPU推荐"
      }, {
        id: "smooth",
        label: "流畅模式",
        sub: "双线性缩放 · 低配/集显推荐 · 风扇不转"
      }];
      for (const _0xe88a53 of _0x420542) {
        const _0x4651fb = _0xe88a53.id === _0x41db86;
        const _0x365a9d = _0x411907 => {
          _0x411907.stopPropagation();
          localStorage.setItem("cinema_mpv_quality_mode", _0xe88a53.id);
          if (typeof ipcRenderer !== "undefined") {
            ipcRenderer.invoke("mpv-set-scale-profile", _0xe88a53.id).catch(() => {});
          }
          _0x5278aa.textContent = _0xe88a53.label.replace("模式", "").replace("画质", "");
          _0x927254();
          _0x2f55c8("MPV画质已切换为 " + _0xe88a53.label + "，下次播放生效", "🎬");
        };
        const _0x1e8902 = document.createElement("button");
        _0x1e8902.type = "button";
        _0x1e8902.className = "ios-sheet-item" + (_0x4651fb ? " active" : "");
        const _0x33ebf8 = "<span class=\"ios-item-label\">" + _0x31f01a(_0xe88a53.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0xe88a53.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1e8902, _0x33ebf8, "set", "I_CLOUD_FEATURE")) {
          _0x1e8902.innerHTML = _0x33ebf8;
        }
        _0x1e8902.addEventListener("click", _0x365a9d);
        _0x4b331b.appendChild(_0x1e8902);
        if (_0x38b237) {
          const _0x4d2691 = _0x3699ca(_0xe88a53.label, _0xe88a53.sub, _0x4651fb, _0x365a9d);
          _0x38b237.appendChild(_0x4d2691);
        }
      }
      return;
    }
    if (_0x49ab74 === "mpvFullscreen") {
      _0x301d9a.textContent = "MPV 全屏";
      _0x50f1b7.textContent = _0x5bc499 ? _0x5bc499.textContent || "" : "";
      const _0x38f0b9 = localStorage.getItem("cinema_mpv_fullscreen_mode") === "auto" ? "auto" : "default";
      const _0x591e31 = [{
        id: "default",
        label: "默认比例",
        sub: "按主窗口尺寸以窗口形态起播"
      }, {
        id: "auto",
        label: "自动全屏",
        sub: "每次调用 MPV 播放器都直接全屏播放"
      }];
      const _0x15bc70 = _0x3dd63e => _0x3dd63e === "auto" ? "自动全屏" : "默认比例";
      for (const _0x1757c7 of _0x591e31) {
        const _0x5441ce = _0x1757c7.id === _0x38f0b9;
        const _0x555724 = _0x4ecd87 => {
          _0x4ecd87.stopPropagation();
          const _0x969e0b = localStorage.getItem("cinema_mpv_fullscreen_mode") === "auto" ? "auto" : "default";
          localStorage.setItem("cinema_mpv_fullscreen_mode", _0x1757c7.id);
          if (_0x5bc499) {
            _0x5bc499.textContent = _0x1757c7.label;
          }
          _0x927254();
          if (typeof ipcRenderer !== "undefined") {
            ipcRenderer.invoke("mpv-set-fullscreen-mode", _0x1757c7.id).then(() => {
              if (_0x1757c7.id === _0x969e0b) {
                return;
              }
              _0x2f55c8("MPV 全屏已切换为 " + _0x1757c7.label + "，下次播放生效", "🎬");
            }).catch(_0x34100a => {
              localStorage.setItem("cinema_mpv_fullscreen_mode", _0x969e0b);
              if (_0x5bc499) {
                _0x5bc499.textContent = _0x15bc70(_0x969e0b);
              }
              _0x2f55c8("切换失败，已保持 " + _0x15bc70(_0x969e0b) + "：" + (_0x34100a && _0x34100a.message ? _0x34100a.message : _0x34100a), "⚠️");
            });
          }
        };
        const _0x1319ce = document.createElement("button");
        _0x1319ce.type = "button";
        _0x1319ce.className = "ios-sheet-item" + (_0x5441ce ? " active" : "");
        const _0x5ee60b = "<span class=\"ios-item-label\">" + _0x31f01a(_0x1757c7.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x1757c7.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1319ce, _0x5ee60b, "set", "I_CLOUD_FEATURE")) {
          _0x1319ce.innerHTML = _0x5ee60b;
        }
        _0x1319ce.addEventListener("click", _0x555724);
        _0x4b331b.appendChild(_0x1319ce);
        if (_0x38b237) {
          const _0x3c78da = _0x3699ca(_0x1757c7.label, _0x1757c7.sub, _0x5441ce, _0x555724);
          _0x38b237.appendChild(_0x3c78da);
        }
      }
      return;
    }
    if (_0x49ab74 === "polarisDolbyVision") {
      _0x301d9a.textContent = "杜比视界";
      _0x50f1b7.textContent = _0x293abb ? _0x293abb.textContent || "" : "";
      const _0x3c7040 = localStorage.getItem("cinema_polaris_dv_route") === "prefer-native" ? "prefer-native" : "auto";
      const _0x39855b = [{
        id: "auto",
        label: "自动",
        sub: "播放器按每帧 RPU 转成 HDR10，任何 HDR 显示器都正确"
      }, {
        id: "prefer-native",
        label: "优先原生",
        sub: "能正确显示时交给 Windows / Dolby 输出，否则仍由播放器转换"
      }];
      const _0x39f39f = _0x132734 => _0x132734 === "prefer-native" ? "优先原生" : "自动";
      for (const _0x4219f5 of _0x39855b) {
        const _0x2fcd12 = _0x4219f5.id === _0x3c7040;
        const _0x5465af = _0x4feb30 => {
          _0x4feb30.stopPropagation();
          const _0x342afd = localStorage.getItem("cinema_polaris_dv_route") === "prefer-native" ? "prefer-native" : "auto";
          localStorage.setItem("cinema_polaris_dv_route", _0x4219f5.id);
          if (_0x293abb) {
            _0x293abb.textContent = _0x4219f5.label;
          }
          _0x927254();
          if (typeof ipcRenderer !== "undefined") {
            ipcRenderer.invoke("polaris-set-dolby-vision-route", _0x4219f5.id).then(() => {
              if (_0x4219f5.id === _0x342afd) {
                return;
              }
              _0x2f55c8("杜比视界已切换为 " + _0x4219f5.label + "，下次播放生效", "🎬");
            }).catch(_0x243bdf => {
              localStorage.setItem("cinema_polaris_dv_route", _0x342afd);
              if (_0x293abb) {
                _0x293abb.textContent = _0x39f39f(_0x342afd);
              }
              _0x2f55c8("切换失败，已保持 " + _0x39f39f(_0x342afd) + "：" + (_0x243bdf && _0x243bdf.message ? _0x243bdf.message : _0x243bdf), "⚠️");
            });
          }
        };
        const _0x302eff = document.createElement("button");
        _0x302eff.type = "button";
        _0x302eff.className = "ios-sheet-item" + (_0x2fcd12 ? " active" : "");
        const _0x232fd7 = "<span class=\"ios-item-label\">" + _0x31f01a(_0x4219f5.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x4219f5.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x302eff, _0x232fd7, "set", "I_CLOUD_FEATURE")) {
          _0x302eff.innerHTML = _0x232fd7;
        }
        _0x302eff.addEventListener("click", _0x5465af);
        _0x4b331b.appendChild(_0x302eff);
        if (_0x38b237) {
          const _0x4e96c0 = _0x3699ca(_0x4219f5.label, _0x4219f5.sub, _0x2fcd12, _0x5465af);
          _0x38b237.appendChild(_0x4e96c0);
        }
      }
      return;
    }
    if (_0x49ab74 === "mpvLaunchMode") {
      _0x301d9a.textContent = "MPV 启动策略";
      _0x50f1b7.textContent = _0x185039 ? _0x185039.textContent || "" : "";
      const _0x488ac8 = localStorage.getItem("cinema_mpv_launch_mode") || "load_first";
      const _0x32ea0b = [{
        id: "load_first",
        label: "加载后打开",
        sub: "保持当前稳定逻辑，加载准备完成后打开MPV"
      }, {
        id: "open_first",
        label: "先打开播放器",
        sub: "先显示MPV窗口，再继续加载视频与字幕"
      }];
      for (const _0x2c1dc4 of _0x32ea0b) {
        const _0xb73c1e = _0x2c1dc4.id === _0x488ac8;
        const _0xb4eb4 = _0x4889f8 => {
          _0x4889f8.stopPropagation();
          localStorage.setItem("cinema_mpv_launch_mode", _0x2c1dc4.id);
          if (_0x185039) {
            _0x185039.textContent = _0x2c1dc4.label;
          }
          _0x927254();
          _0x2f55c8("MPV启动策略已切换为 " + _0x2c1dc4.label, "🎬");
        };
        const _0xfc53 = document.createElement("button");
        _0xfc53.type = "button";
        _0xfc53.className = "ios-sheet-item" + (_0xb73c1e ? " active" : "");
        const _0x36b293 = "<span class=\"ios-item-label\">" + _0x31f01a(_0x2c1dc4.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x2c1dc4.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xfc53, _0x36b293, "set", "I_CLOUD_FEATURE")) {
          _0xfc53.innerHTML = _0x36b293;
        }
        _0xfc53.addEventListener("click", _0xb4eb4);
        _0x4b331b.appendChild(_0xfc53);
        if (_0x38b237) {
          const _0x5480f9 = _0x3699ca(_0x2c1dc4.label, _0x2c1dc4.sub, _0xb73c1e, _0xb4eb4);
          _0x38b237.appendChild(_0x5480f9);
        }
      }
      return;
    }
    if (_0x49ab74 === "filter") {
      _0x301d9a.textContent = "视频滤镜";
      _0x50f1b7.textContent = "";
      let _0x100c70 = false;
      if (typeof CinemaV10 !== "undefined" && CinemaV10.isPro && CinemaV10.isPro()) {
        _0x100c70 = true;
      }
      if (!_0x100c70) {
        const _0x5b64d1 = _0x127dd9.load();
        const _0x875bc5 = _0x127dd9.daysLeft(_0x5b64d1.expireAtMs, _0x5b64d1.isPermanent);
        _0x100c70 = _0x875bc5 === Infinity || _0x875bc5 > 0;
      }
      for (const _0x5e3dd3 of _0x10cfb1) {
        const _0x167c9a = !_0x100c70 && _0x5e3dd3.id !== "off";
        const _0x5f1d50 = _0x889083 => {
          _0x889083.stopPropagation();
          _0x2f55c8("此功能为PRO用户专属");
          _0x927254();
        };
        const _0x3a2090 = async _0x5decbd => {
          _0x5decbd.stopPropagation();
          if (_0x5e3dd3.id !== "off") {
            try {
              const _0x552664 = await _0x127dd9.isProActiveSecure("filter_" + _0x5e3dd3.id);
              if (!_0x552664) {
                const _0x42291f = await _0x127dd9.isProActive();
                if (!_0x42291f) {
                  _0x2f55c8("此功能为PRO用户专属");
                  _0x927254();
                  return;
                }
              }
            } catch (_0x12b60b) {
              console.log("[Security] 功能验证异常，允许本地验证");
            }
          }
          _0x221fdd = _0x5e3dd3.id;
          localStorage.setItem("cinema_filter", _0x5e3dd3.id);
          _0x329292(_0x5e3dd3.id);
          _0x927254();
          requestAnimationFrame(_0x24f1ac);
          if (_0x5e3dd3.id !== "off") {
            if (!_0x173a19) {
              _0x173a19 = true;
              await _0x41d506(true);
            }
          } else if (_0x173a19) {
            _0x173a19 = false;
            await _0x41d506(false);
          }
        };
        const _0x34d4f6 = _0x167c9a ? _0x5f1d50 : _0x3a2090;
        const _0x44ada0 = document.createElement("button");
        _0x44ada0.type = "button";
        _0x44ada0.className = "ios-sheet-item" + (_0x221fdd === _0x5e3dd3.id ? " active" : "") + (_0x167c9a ? " locked" : "");
        let _0x5de78b;
        if (_0x167c9a) {
          _0x5de78b = "<span class=\"ios-item-label\"><span class=\"lock-icon\">🔒</span> " + _0x31f01a(_0x5e3dd3.label) + " <span class=\"ios-item-sub\">PRO专属</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        } else {
          _0x5de78b = "<span class=\"ios-item-label\">" + _0x31f01a(_0x5e3dd3.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x5e3dd3.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        }
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x44ada0, _0x5de78b, "set", "I_CLOUD_FEATURE")) {
          _0x44ada0.innerHTML = _0x5de78b;
        }
        _0x44ada0.addEventListener("click", _0x34d4f6);
        _0x4b331b.appendChild(_0x44ada0);
        if (_0x38b237) {
          const _0x43a8b2 = _0x3699ca(_0x5e3dd3.label, _0x167c9a ? "PRO专属" : _0x5e3dd3.sub, _0x221fdd === _0x5e3dd3.id, _0x34d4f6, _0x167c9a);
          _0x38b237.appendChild(_0x43a8b2);
        }
      }
      return;
    }
    if (_0x49ab74 === "startupPage") {
      _0x301d9a.textContent = "启动页";
      const _0xefcf5b = _0x53e9cb(localStorage.getItem("cinema_startup_page"));
      _0x50f1b7.textContent = _0x89e7f(_0xefcf5b);
      _0x345596.forEach(function (_0x3edaf5) {
        const _0x107ee2 = _0x3edaf5.id === _0xefcf5b;
        const _0x2a585f = function (_0x2cb976) {
          _0x2cb976.stopPropagation();
          localStorage.setItem("cinema_startup_page", _0x3edaf5.id);
          if (_0xd1e1db) {
            _0xd1e1db.textContent = _0x3edaf5.label;
          }
          _0x927254();
          requestAnimationFrame(_0x24f1ac);
        };
        const _0x322ac9 = document.createElement("button");
        _0x322ac9.type = "button";
        _0x322ac9.className = "ios-sheet-item" + (_0x107ee2 ? " active" : "");
        const _0x37a63d = "<span class=\"ios-item-label\">" + _0x31f01a(_0x3edaf5.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x3edaf5.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x322ac9, _0x37a63d, "set", "I_CLOUD_FEATURE")) {
          _0x322ac9.innerHTML = _0x37a63d;
        }
        _0x322ac9.addEventListener("click", _0x2a585f);
        _0x4b331b.appendChild(_0x322ac9);
        if (_0x38b237) {
          const _0x5d4150 = _0x3699ca(_0x3edaf5.label, _0x3edaf5.sub, _0x107ee2, _0x2a585f);
          _0x38b237.appendChild(_0x5d4150);
        }
      });
      return;
    }
    if (_0x49ab74 === "uiMode") {
      _0x301d9a.textContent = "性能模式";
      const _0x3b47fa = ["ultra", "balanced", "performance"];
      const _0x1ac2aa = function () {
        try {
          return localStorage.getItem("cinema_ui_mode");
        } catch (_0x4d5b40) {
          return null;
        }
      }();
      const _0x65fef3 = _0x3b47fa.indexOf(_0x1ac2aa) !== -1 ? _0x1ac2aa : "balanced";
      const _0x3e2d37 = {
        ultra: "旗舰",
        balanced: "极致",
        performance: "性能"
      };
      _0x50f1b7.textContent = _0x3e2d37[_0x65fef3] || "极致";
      const _0x3ee308 = [{
        id: "ultra",
        label: "旗舰模式",
        sub: "最高规格 · 常驻合成加速 · 适合高性能设备"
      }, {
        id: "balanced",
        label: "极致模式",
        sub: "推荐默认 · 完整装饰动画 · 逻辑层优化"
      }, {
        id: "performance",
        label: "性能模式",
        sub: "最低占用 · 关闭全部非必要动画 · 适合低配置"
      }];
      for (const _0x3f4527 of _0x3ee308) {
        const _0x548a82 = _0x65fef3 === _0x3f4527.id;
        const _0x4602a0 = _0x49c009 => {
          _0x49c009.stopPropagation();
          try {
            if (window.__polarisUIMode__ && typeof window.__polarisUIMode__.set === "function") {
              window.__polarisUIMode__.set(_0x3f4527.id);
            }
          } catch (_0x48789b) {}
          if (_0x40084a) {
            _0x40084a.textContent = _0x3e2d37[_0x3f4527.id] || _0x3f4527.label;
          }
          _0x2f55c8("性能模式：" + _0x3f4527.label, "⚡");
          _0x927254();
          requestAnimationFrame(_0x24f1ac);
        };
        const _0xe9ef7d = document.createElement("button");
        _0xe9ef7d.type = "button";
        _0xe9ef7d.className = "ios-sheet-item" + (_0x548a82 ? " active" : "");
        const _0x1e4aa9 = "<span class=\"ios-item-label\">" + _0x31f01a(_0x3f4527.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x3f4527.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xe9ef7d, _0x1e4aa9, "set", "I_CLOUD_FEATURE")) {
          _0xe9ef7d.innerHTML = _0x1e4aa9;
        }
        _0xe9ef7d.addEventListener("click", _0x4602a0);
        _0x4b331b.appendChild(_0xe9ef7d);
        if (_0x38b237) {
          const _0x51048f = _0x3699ca(_0x3f4527.label, _0x3f4527.sub, _0x548a82, _0x4602a0);
          _0x38b237.appendChild(_0x51048f);
        }
      }
      return;
    }
    if (_0x49ab74 === "precache") {
      _0x301d9a.textContent = "预缓存";
      const _0x41c5dd = typeof window._pwWarmStartEnabled === "function" ? window._pwWarmStartEnabled() : function () {
        try {
          return localStorage.getItem("cinema_warm_start_enabled") !== "0";
        } catch (_0x58f9d1) {
          return true;
        }
      }();
      const _0x116fe2 = _0x4dc78e();
      _0x50f1b7.textContent = (_0x41c5dd ? "暖启动:ON" : "暖启动:OFF") + " · " + (_0x116fe2 ? "下集:ON" : "下集:OFF");
      {
        const _0x59abdb = _0x41c5dd;
        const _0x53233c = _0x47dd38 => {
          _0x47dd38.stopPropagation();
          const _0x3071ca = function () {
            try {
              return localStorage.getItem("cinema_warm_start_enabled") !== "0";
            } catch (_0x3d2672) {
              return true;
            }
          }();
          const _0x23d048 = !_0x3071ca;
          try {
            localStorage.setItem("cinema_warm_start_enabled", _0x23d048 ? "1" : "0");
          } catch (_0x59675d) {}
          _0x2f55c8(_0x23d048 ? "智能暖启动已开启" : "智能暖启动已关闭", _0x23d048 ? "⚡" : "💤");
          _0x927254();
          requestAnimationFrame(_0x24f1ac);
        };
        const _0xac122a = document.createElement("button");
        _0xac122a.type = "button";
        _0xac122a.className = "ios-sheet-item" + (_0x59abdb ? " active" : "");
        const _0x382393 = "<span class=\"ios-item-label\">智能暖启动 <span class=\"ios-item-sub\">浏览时预热片头与索引 · 起播/切集更快</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xac122a, _0x382393, "set", "I_CLOUD_FEATURE")) {
          _0xac122a.innerHTML = _0x382393;
        }
        _0xac122a.addEventListener("click", _0x53233c);
        _0x4b331b.appendChild(_0xac122a);
        if (_0x38b237) {
          const _0x57fa39 = _0x3699ca("智能暖启动", "浏览时预热片头与索引", _0x59abdb, _0x53233c);
          _0x38b237.appendChild(_0x57fa39);
        }
      }
      {
        const _0xbb73e4 = _0x116fe2;
        const _0x2d1148 = _0x38cd77 => {
          _0x38cd77.stopPropagation();
          const _0x32b3ff = _0x4dc78e();
          const _0x401c48 = !_0x32b3ff;
          try {
            localStorage.setItem("cinema_next_ep_prefetch_enabled", _0x401c48 ? "1" : "0");
          } catch (_0x1cb59b) {}
          if (!_0x401c48 && window._kopPrefetchClear) {
            Promise.resolve(window._kopPrefetchClear()).catch(function () {});
          }
          if (_0x240b34) {
            _0x240b34.textContent = _0x401c48 ? "ON" : "OFF";
          }
          _0x2f55c8(_0x401c48 ? "下集预缓存已开启" : "下集预缓存已关闭", _0x401c48 ? "⚡" : "💤");
          _0x927254();
          requestAnimationFrame(_0x24f1ac);
        };
        const _0xa60715 = document.createElement("button");
        _0xa60715.type = "button";
        _0xa60715.className = "ios-sheet-item" + (_0xbb73e4 ? " active" : "");
        const _0x395b8b = "<span class=\"ios-item-label\">下集预缓存 <span class=\"ios-item-sub\">播放时自动预取下一集 · 连播/切集更快</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xa60715, _0x395b8b, "set", "I_CLOUD_FEATURE")) {
          _0xa60715.innerHTML = _0x395b8b;
        }
        _0xa60715.addEventListener("click", _0x2d1148);
        _0x4b331b.appendChild(_0xa60715);
        if (_0x38b237) {
          const _0x55d622 = _0x3699ca("下集预缓存", "播放时自动预取下一集", _0xbb73e4, _0x2d1148);
          _0x38b237.appendChild(_0x55d622);
        }
      }
      return;
    }
    if (_0x49ab74 === "gpu") {
      _0x301d9a.textContent = "图形兼容";
      const _0x4e9899 = {
        auto: "自动",
        enabled: "开启",
        disabled: "关闭"
      };
      const _0x14cf18 = _0x48a059;
      _0x50f1b7.textContent = _0x4e9899[_0x14cf18] || "自动";
      function _0x1523de() {
        try {
          const _0x3a4a93 = document.getElementById("_gpuRestartOverlay");
          if (_0x3a4a93) {
            _0x3a4a93.remove();
          }
          const _0x44db87 = document.createElement("div");
          _0x44db87.id = "_gpuRestartOverlay";
          _0x44db87.className = "atv-cache-dialog-overlay";
          const _0x57b0e4 = "\n            <div class=\"atv-cache-dialog\">\n              <div class=\"atv-cache-dialog-title\">需要重启应用</div>\n              <div class=\"atv-cache-dialog-message\">\n                图形兼容设置已更改，需重启应用才能让<strong style=\"color:#1d1d1f;\">图形加速</strong>切换生效。\n                <br><br>是否立即重启？\n              </div>\n              <div class=\"atv-cache-dialog-actions\">\n                <button class=\"atv-cache-dialog-btn atv-cache-dialog-btn-cancel\">稍后重启</button>\n                <button class=\"atv-cache-dialog-btn atv-cache-dialog-btn-confirm\">立即重启</button>\n              </div>\n            </div>\n          ";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x44db87, _0x57b0e4, "set", "I_CLOUD_FEATURE")) {
            _0x44db87.innerHTML = _0x57b0e4;
          }
          document.body.appendChild(_0x44db87);
          requestAnimationFrame(() => _0x44db87.classList.add("visible"));
          const _0x25b495 = () => {
            _0x44db87.classList.remove("visible");
            setTimeout(() => _0x44db87.remove(), 300);
          };
          _0x44db87.addEventListener("click", _0x5abc25 => {
            if (_0x5abc25.target === _0x44db87) {
              _0x25b495();
            }
          });
          _0x44db87.querySelector(".atv-cache-dialog-btn-cancel").addEventListener("click", _0x25b495);
          _0x44db87.querySelector(".atv-cache-dialog-btn-confirm").addEventListener("click", async () => {
            _0x25b495();
            try {
              if (typeof ipcRenderer !== "undefined") {
                await ipcRenderer.invoke("app-relaunch");
              }
            } catch (_0x130a1c) {
              console.error("[GPU] 重启失败:", _0x130a1c);
              _0x2f55c8("重启失败，请手动重启应用", "❌");
            }
          });
        } catch (_0x27e33d) {
          console.error("[GPU] 显示重启对话框失败:", _0x27e33d);
        }
      }
      const _0x48b72d = [{
        id: "auto",
        label: "自动",
        sub: "由系统决定（默认）"
      }, {
        id: "enabled",
        label: "开启",
        sub: "强制开启硬件加速"
      }, {
        id: "disabled",
        label: "关闭",
        sub: "仅在驱动异常花屏时使用，否则更易闪烁"
      }];
      for (const _0x20dda2 of _0x48b72d) {
        const _0x2bc132 = _0x14cf18 === _0x20dda2.id;
        const _0xe2c146 = async _0xc6b6a8 => {
          _0xc6b6a8.stopPropagation();
          try {
            const _0x456479 = await ipcRenderer.invoke("gpu-set-preference", _0x20dda2.id);
            if (_0x456479 && _0x456479.success) {
              _0x48a059 = _0x20dda2.id;
              if (_0x50a15d) {
                _0x50a15d.textContent = _0x4e9899[_0x20dda2.id] || _0x20dda2.label;
              }
              _0x927254();
              requestAnimationFrame(_0x24f1ac);
              if (_0x456479.needRestart) {
                _0x1523de();
              } else {
                _0x2f55c8("图形兼容：" + _0x20dda2.label, "🎨");
              }
            } else {
              _0x2f55c8("设置失败：" + (_0x456479 && _0x456479.error || "未知错误"), "❌");
            }
          } catch (_0xa80a33) {
            _0x2f55c8("设置失败", "❌");
          }
        };
        const _0x41614b = document.createElement("button");
        _0x41614b.type = "button";
        _0x41614b.className = "ios-sheet-item" + (_0x2bc132 ? " active" : "");
        const _0x173851 = "<span class=\"ios-item-label\">" + _0x31f01a(_0x20dda2.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x20dda2.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x41614b, _0x173851, "set", "I_CLOUD_FEATURE")) {
          _0x41614b.innerHTML = _0x173851;
        }
        _0x41614b.addEventListener("click", _0xe2c146);
        _0x4b331b.appendChild(_0x41614b);
        if (_0x38b237) {
          const _0x526d43 = _0x3699ca(_0x20dda2.label, _0x20dda2.sub, _0x2bc132, _0xe2c146);
          _0x38b237.appendChild(_0x526d43);
        }
      }
      return;
    }
    if (_0x49ab74 === "fx") {
      _0x301d9a.textContent = "界面特效";
      const _0x5c1891 = window.__polarisFxTier__ || null;
      const _0x295cb7 = _0x5c1891 ? _0x5c1891.get() : "auto";
      const _0x4a09a7 = _0x5c1891 && _0x5c1891.probe && _0x5c1891.probe.adapter ? String(_0x5c1891.probe.adapter) : "";
      const _0x4ae776 = {
        "gpu-disabled": "图形兼容已禁用 GPU 加速",
        "no-d3d11": "无法创建 D3D11 设备",
        "software-adapter": "未安装显卡驱动(基本显示适配器)",
        "d3d11-fl9": "显卡仅 DX9 级功能",
        "software-gl": "WebView2 软件光栅",
        "no-webgl": "WebView2 未启用 GPU 加速",
        "gpu-process-exited": "GPU 进程异常退出"
      };
      const _0x431de0 = _0x5c1891 && _0x5c1891.software ? _0x4ae776[_0x5c1891.reason] || String(_0x5c1891.reason || "") : "";
      const _0x368838 = !_0x5c1891 ? "检测：未知" : _0x5c1891.software ? "检测：软件渲染（" + _0x431de0 + (_0x4a09a7 ? " · " + _0x4a09a7 : "") + "）→ 自动启用兼容" : "检测：硬件加速" + (_0x4a09a7 ? "（" + _0x4a09a7 + "）" : "");
      _0x50f1b7.textContent = _0x2a9a92(_0x295cb7);
      const _0x108ca4 = [{
        id: "auto",
        label: "自动",
        sub: "推荐 · 按显卡实际渲染方式选择 · " + _0x368838
      }, {
        id: "full",
        label: "完整特效",
        sub: "毛玻璃与折射特效全开 · 需要硬件加速"
      }, {
        id: "lite",
        label: "兼容模式",
        sub: "关闭毛玻璃等高负载特效 · 软件渲染或老显卡使用 · 若显示驱动缺失或过旧，请安装显卡厂商最新驱动后切回自动"
      }];
      for (const _0x34a032 of _0x108ca4) {
        const _0x3fa6f3 = _0x295cb7 === _0x34a032.id;
        const _0x25bdf6 = _0x20ca2c => {
          _0x20ca2c.stopPropagation();
          let _0x2ef294 = _0x34a032.id === "auto" ? "full" : _0x34a032.id;
          try {
            if (_0x5c1891 && typeof _0x5c1891.set === "function") {
              _0x2ef294 = _0x5c1891.set(_0x34a032.id);
            }
          } catch (_0x4e272f) {}
          if (_0x77ef67) {
            _0x77ef67.textContent = _0x2a9a92(_0x34a032.id);
          }
          if (_0x34a032.id === "full" && _0x5c1891 && _0x5c1891.software) {
            _0x2f55c8("界面特效：完整特效（当前为软件渲染：" + _0x431de0 + "，可能出现闪烁或白块；建议选择 自动）", "⚠️");
          } else {
            _0x2f55c8("界面特效：" + _0x34a032.label + (_0x34a032.id === "auto" ? _0x2ef294 === "lite" ? "（检测到软件渲染，已启用兼容）" : "（完整特效）" : ""), "🎨");
          }
          _0x927254();
          requestAnimationFrame(_0x24f1ac);
        };
        const _0x1e6d33 = document.createElement("button");
        _0x1e6d33.type = "button";
        _0x1e6d33.className = "ios-sheet-item" + (_0x3fa6f3 ? " active" : "");
        const _0x289edb = "<span class=\"ios-item-label\">" + _0x31f01a(_0x34a032.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x34a032.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1e6d33, _0x289edb, "set", "I_CLOUD_FEATURE")) {
          _0x1e6d33.innerHTML = _0x289edb;
        }
        _0x1e6d33.addEventListener("click", _0x25bdf6);
        _0x4b331b.appendChild(_0x1e6d33);
        if (_0x38b237) {
          const _0x226ed9 = _0x3699ca(_0x34a032.label, _0x34a032.sub, _0x3fa6f3, _0x25bdf6);
          _0x38b237.appendChild(_0x226ed9);
        }
      }
      return;
    }
    if (_0x49ab74 === "corner") {
      _0x301d9a.textContent = "窗口圆角";
      const _0x24b068 = window.__polarisWindowCorner__ || null;
      const _0x3daa4c = _0x24b068 ? _0x24b068.get() : "css24";
      _0x50f1b7.textContent = _0x56da8a(_0x3daa4c);
      const _0x44e30d = [{
        id: "css24",
        label: "24px",
        sub: "默认 · 播放器原版圆角外观"
      }, {
        id: "system",
        label: "系统默认",
        sub: "Win11 系统圆角（8px）· Win10 为直角 · 出现闪屏时选择"
      }];
      for (const _0x2d44e0 of _0x44e30d) {
        const _0xa69f8d = _0x3daa4c === _0x2d44e0.id;
        const _0x5257ad = async _0x5d6e12 => {
          _0x5d6e12.stopPropagation();
          const _0x4f24b3 = _0x24b068 ? _0x24b068.get() : "css24";
          if (_0x2d44e0.id === "css24" && _0x24b068) {
            _0x24b068.set("css24");
          }
          try {
            const _0x36a511 = await ipcRenderer.invoke("window-set-corner-style", _0x2d44e0.id);
            if (_0x36a511 && _0x36a511.success) {
              if (_0x2d44e0.id === "system" && _0x24b068) {
                _0x24b068.set("system");
              }
              if (_0x58641e) {
                _0x58641e.textContent = _0x56da8a(_0x2d44e0.id);
              }
              _0x927254();
              requestAnimationFrame(_0x24f1ac);
              _0x2f55c8("窗口圆角：" + _0x2d44e0.label, "🎨");
            } else {
              if (_0x24b068) {
                _0x24b068.set(_0x4f24b3);
              }
              _0x2f55c8("设置失败：" + (_0x36a511 && _0x36a511.error || "未知错误"), "❌");
            }
          } catch (_0x30a520) {
            if (_0x24b068) {
              _0x24b068.set(_0x4f24b3);
            }
            _0x2f55c8("设置失败", "❌");
          }
        };
        const _0x2d559d = document.createElement("button");
        _0x2d559d.type = "button";
        _0x2d559d.className = "ios-sheet-item" + (_0xa69f8d ? " active" : "");
        const _0x2037cf = "<span class=\"ios-item-label\">" + _0x31f01a(_0x2d44e0.label) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x2d44e0.sub) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2d559d, _0x2037cf, "set", "I_CLOUD_FEATURE")) {
          _0x2d559d.innerHTML = _0x2037cf;
        }
        _0x2d559d.addEventListener("click", _0x5257ad);
        _0x4b331b.appendChild(_0x2d559d);
        if (_0x38b237) {
          const _0x12c44a = _0x3699ca(_0x2d44e0.label, _0x2d44e0.sub, _0xa69f8d, _0x5257ad);
          _0x38b237.appendChild(_0x12c44a);
        }
      }
      return;
    }
    if (_0x49ab74 === "danmakuApi" || _0x49ab74 === "subtitleApi") {
      var _0x16baf1 = _0x49ab74 === "danmakuApi" ? "danmaku" : "subtitle";
      _0x301d9a.textContent = _0x49ab74 === "danmakuApi" ? "弹幕 API 源" : "字幕 API 源";
      if (_0x50f1b7) {
        _0x50f1b7.textContent = "";
      }
      if (_0x38b237) {
        if (_0x16baf1 === "danmaku") {
          var _0x33ee33 = document.createElement("div");
          _0x33ee33.className = "api-mgr-item";
          var _0x1a6cf0 = document.createElement("div");
          _0x1a6cf0.className = "api-mgr-item-info";
          var _0x246ec7 = document.createElement("span");
          _0x246ec7.className = "api-mgr-item-name";
          _0x246ec7.textContent = "联合加载";
          var _0x414acc = document.createElement("span");
          _0x414acc.className = "api-mgr-item-url";
          _0x414acc.textContent = "合并所有启用源的弹幕(自动去重)";
          _0x1a6cf0.appendChild(_0x246ec7);
          _0x1a6cf0.appendChild(_0x414acc);
          var _0x1e10d2 = document.createElement("div");
          _0x1e10d2.className = "api-mgr-toggle";
          _0x1e10d2.title = "加载中…";
          _0x33ee33.appendChild(_0x1a6cf0);
          _0x33ee33.appendChild(_0x1e10d2);
          _0x38b237.appendChild(_0x33ee33);
          var _0x41c4ca = window.ipcRenderer || window.electronAPI || null;
          if (_0x41c4ca && typeof _0x41c4ca.invoke === "function") {
            _0x41c4ca.invoke("danmaku-get-union-mode").then(function (_0x3d7365) {
              var _0x506f3b = !!_0x3d7365 && !!_0x3d7365.enabled;
              _0x1e10d2.className = "api-mgr-toggle" + (_0x506f3b ? " active" : "");
              _0x1e10d2.title = _0x506f3b ? "点击关闭" : "点击开启";
            }).catch(function () {
              _0x1e10d2.title = "读取失败";
            });
            _0x1e10d2.onclick = function () {
              var _0x351727 = !_0x1e10d2.classList.contains("active");
              _0x41c4ca.invoke("danmaku-set-union-mode", _0x351727).then(function (_0x190173) {
                if (_0x190173 && _0x190173.ok === false) {
                  _0x2f55c8("保存失败", "⚠️");
                  return;
                }
                _0x1e10d2.className = "api-mgr-toggle" + (_0x351727 ? " active" : "");
                _0x1e10d2.title = _0x351727 ? "点击关闭" : "点击开启";
                _0x2f55c8(_0x351727 ? "联合加载已开启" : "联合加载已关闭", "");
              }).catch(function () {
                _0x2f55c8("保存失败", "⚠️");
              });
            };
          }
        }
        var _0x1170aa = document.createElement("button");
        _0x1170aa.type = "button";
        _0x1170aa.className = "api-mgr-add-btn";
        _0x1170aa.style.cssText = "margin:6px 0 8px;";
        _0x1170aa.innerHTML = "<svg viewBox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"/><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>添加";
        _0x38b237.appendChild(_0x1170aa);
        var _0x15dad2 = document.createElement("div");
        _0x15dad2.className = "api-mgr-inline-slot";
        _0x38b237.appendChild(_0x15dad2);
        _0x1170aa.onclick = function () {
          if (window._apiMgrToggleInline) {
            window._apiMgrToggleInline(_0x16baf1, _0x15dad2, _0x1170aa);
          }
        };
        var _0x3b960a = document.createElement("div");
        _0x3b960a.className = "api-mgr-list";
        _0x38b237.appendChild(_0x3b960a);
        if (window._apiMgrLoadInto) {
          window._apiMgrLoadInto(_0x16baf1, _0x3b960a);
        }
      }
      return;
    }
  }
  _0x520ae3.addEventListener("click", _0x319480 => {
    _0x319480.stopPropagation();
    _0x927254();
    requestAnimationFrame(_0x24f1ac);
  });
  if (_0x24adbd) {
    _0x24adbd.addEventListener("click", _0xce229b => {
      _0xce229b.stopPropagation();
      _0x927254();
    });
  }
  if (_0x349b5e) {
    _0x349b5e.addEventListener("click", _0x26da31 => {
      _0x26da31.stopPropagation();
      _0x927254();
    });
  }
  if (_0x555f8f) {
    _0x555f8f.addEventListener("click", _0x3fa1f2 => {
      _0x3fa1f2.stopPropagation();
      _0x927254();
    });
  }
  const _0x127dd9 = (() => {
    const _0x5a4c43 = "cinema_vip_v2";
    const _0x168248 = "cinema_trial_v2";
    const _0x1c8a8f = "cinema_security_v2";
    let _0xf0631f = 1;
    let _0x11de2d = 1;
    let _0x328878 = true;
    let _0x1b1cdb = {
      lastServerVerify: 0,
      serverVerifyInterval: 300000,
      offlineGracePeriod: 7200000,
      lastFeatureVerify: {},
      featureCredentials: {},
      fingerprint: null,
      token: null,
      tokenExpires: 0
    };
    try {
      const _0x2cc8a3 = localStorage.getItem("cinema_last_server_verify");
      if (_0x2cc8a3) {
        _0x1b1cdb.lastServerVerify = parseInt(_0x2cc8a3) || 0;
      }
    } catch (_0x4334c6) {}
    function _0x2b78aa(_0x3aa40d, _0x403d44, _0x3b73b2) {
      const _0x32ac06 = typeof _0x3aa40d === "string" ? _0x3aa40d : JSON.stringify(_0x3aa40d);
      const _0xb61dfc = _0x32ac06 + "|" + _0x403d44 + "|" + _0x3b73b2;
      let _0x5b0335 = 0;
      for (let _0x3673d1 = 0; _0x3673d1 < _0xb61dfc.length; _0x3673d1++) {
        const _0x545ef8 = _0xb61dfc.charCodeAt(_0x3673d1);
        _0x5b0335 = (_0x5b0335 << 5) - _0x5b0335 + _0x545ef8;
        _0x5b0335 = _0x5b0335 & _0x5b0335;
      }
      const _0x4fc057 = Math.abs(_0x5b0335).toString(16);
      let _0x3c1f4e = _0x4fc057;
      for (let _0x5c7b78 = 0; _0x3c1f4e.length < 64; _0x5c7b78++) {
        _0x3c1f4e += Math.abs(_0x5b0335 * (_0x5c7b78 + 2)).toString(16);
      }
      return _0x3c1f4e.substring(0, 64);
    }
    async function _0x4c3a2f() {
      if (_0x1b1cdb.token && Date.now() < _0x1b1cdb.tokenExpires) {
        return _0x1b1cdb.token;
      }
      try {
        const _0x198a3f = await _0x1546b3.getId();
        const _0x5aa635 = _0x1b1cdb.fingerprint || _0x198a3f;
        const _0x43a7b9 = await _0x29a336(_0x2aac7d + "/api/security/token", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            device_id: _0x198a3f,
            fingerprint: _0x5aa635,
            app_version: (window.CINEMA_VERSION || "v1.0.0").replace(/^v/i, "")
          })
        }, 5000);
        const _0x3ca115 = await _0x33bf30(_0x43a7b9);
        if (_0x3ca115 && _0x3ca115.success && _0x3ca115.token) {
          _0x1b1cdb.token = _0x3ca115.token;
          _0x1b1cdb.tokenExpires = Date.now() + (_0x3ca115.expires_in || 3600) * 1000;
          return _0x3ca115.token;
        }
      } catch (_0x56858b) {
        console.log("[Security] 获取令牌失败:", _0x56858b.message);
      }
      return null;
    }
    async function _0x72c9a3(_0x1c6032 = "general") {
      try {
        const _0x5b217f = await _0x1546b3.getId();
        const _0x167389 = await _0x4c3a2f();
        const _0xe91d65 = {
          device_id: _0x5b217f,
          feature_id: _0x1c6032,
          token: _0x167389
        };
        let _0x180350 = null;
        if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.secureApiCall) {
          _0x180350 = await window.electronAPI.proGuard.secureApiCall("/api/security/verify_feature", "POST", _0xe91d65, null);
        } else {
          const _0x2714da = await _0x29a336(_0x2aac7d + "/api/security/verify_feature", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(_0xe91d65)
          }, 5000);
          _0x180350 = await _0x33bf30(_0x2714da);
        }
        if (_0x180350 && _0x180350.success && _0x180350.allowed) {
          _0x1b1cdb.lastServerVerify = Date.now();
          _0x1b1cdb.lastFeatureVerify[_0x1c6032] = Date.now();
          _0x1b1cdb.featureCredentials[_0x1c6032] = _0x180350.credential;
          if (_0x180350.proToken) {
            try {
              (function (_0x3073a9) {
                var _0x1a0d68 = _0x3073a9.split(".")[0].replace(/-/g, "+").replace(/_/g, "/");
                while (_0x1a0d68.length % 4) {
                  _0x1a0d68 += "=";
                }
                if (/^[0-9a-f]{64}$/i.test(JSON.parse(atob(_0x1a0d68)).deviceFingerprint || "")) {
                  window.__polarisProToken = _0x3073a9;
                  localStorage.setItem("cinema_protoken_v1", _0x3073a9);
                }
              })(String(_0x180350.proToken));
            } catch (_0x387eb4) {}
          }
          try {
            localStorage.setItem("cinema_last_server_verify", Date.now().toString());
          } catch (_0x58aaeb) {}
          return {
            success: true,
            verified: true
          };
        }
        return {
          success: true,
          verified: false,
          reason: _0x180350?.reason || "not_allowed"
        };
      } catch (_0x35dad2) {
        const _0x5c78a1 = _0x1b1cdb.lastServerVerify || parseInt(localStorage.getItem("cinema_last_server_verify") || "0");
        if (Date.now() - _0x5c78a1 < _0x1b1cdb.serverVerifyInterval) {
          return {
            success: false,
            verified: true,
            offline: true,
            reason: "cache_valid"
          };
        }
        if (Date.now() - _0x5c78a1 < _0x1b1cdb.offlineGracePeriod) {
          console.log("[Security] 服务器不可用，使用离线宽限期");
          return {
            success: false,
            verified: true,
            offline: true,
            reason: "grace_period"
          };
        }
        return {
          success: false,
          verified: false,
          offline: true,
          reason: "grace_period_expired"
        };
      }
    }
    function _0x4bb603() {
      try {
        const _0x595704 = localStorage.getItem(_0x5a4c43);
        if (!_0x595704) {
          return true;
        }
        const _0x216535 = JSON.parse(_0x595704);
        if (typeof _0x216535 !== "object") {
          return false;
        }
        if (_0x216535.isPermanent === true) {
          const _0x19896a = _0x1b1cdb.lastServerVerify || parseInt(localStorage.getItem("cinema_last_server_verify") || "0");
          if (_0x19896a === 0) {
            console.log("[Security] 可疑的永久VIP（从未验证）");
            return false;
          }
          if (Date.now() - _0x19896a < _0x1b1cdb.offlineGracePeriod) {
            return true;
          }
          console.log("[Security] 永久VIP离线宽限期已过，需要重新验证");
          return false;
        }
        return true;
      } catch (_0x42c57f) {
        return false;
      }
    }
    async function _0x5be725(_0x562352 = "general") {
      if (!_0x4bb603()) {
        console.log("[Security] 本地数据完整性检查失败");
        _0x58336d({
          code: "",
          expireAtMs: 0,
          deviceId: "",
          isPermanent: false
        });
        return false;
      }
      const _0x405dcc = _0x1462e7();
      const _0x2d71e6 = _0x353522(_0x405dcc.expireAtMs, _0x405dcc.isPermanent);
      if (_0x2d71e6 <= 0 && _0x2d71e6 !== Infinity) {
        return false;
      }
      if (_0x405dcc.isPermanent) {
        const _0x26a1b5 = _0x1b1cdb.lastFeatureVerify[_0x562352] || _0x1b1cdb.lastServerVerify || 0;
        if (Date.now() - _0x26a1b5 < _0x1b1cdb.serverVerifyInterval) {
          return true;
        }
        const _0xf17158 = _0x72c9a3(_0x562352);
        const _0x327184 = await Promise.race([_0xf17158.catch(function () {
          return {
            __failed: true
          };
        }), new Promise(function (_0x4fca5f) {
          setTimeout(function () {
            _0x4fca5f({
              __timeout: true
            });
          }, 2000);
        })]);
        if (_0x327184 && (_0x327184.__timeout || _0x327184.__failed)) {
          _0xf17158.then(function (_0xa8261a) {
            if (_0xa8261a && _0xa8261a.success && !_0xa8261a.verified) {
              console.log("[Security] 永久VIP服务器验证失败(后台检测), 降级为非Pro:", _0xa8261a.reason);
              _0x58336d({
                code: "",
                expireAtMs: 0,
                deviceId: "",
                isPermanent: false
              });
            }
          }).catch(function () {});
          return true;
        }
        const _0x1c7121 = _0x327184;
        if (_0x1c7121.success && _0x1c7121.verified) {
          return true;
        }
        if (!_0x1c7121.success && _0x1c7121.verified && _0x1c7121.offline) {
          console.log("[Security] 永久VIP离线模式:", _0x1c7121.reason);
          return true;
        }
        if (_0x1c7121.success && !_0x1c7121.verified) {
          console.log("[Security] 永久VIP服务器验证失败:", _0x1c7121.reason);
          return false;
        }
        if (!_0x1c7121.success && !_0x1c7121.verified) {
          console.log("[Security] 永久VIP离线宽限期已过，请联网验证");
          if (typeof _0x2f55c8 === "function") {
            _0x2f55c8("请连接网络以验证会员状态");
          }
          const _0x6a52a6 = _0x1b1cdb.lastServerVerify || parseInt(localStorage.getItem("cinema_last_server_verify") || "0");
          if (Date.now() - _0x6a52a6 > _0x1b1cdb.offlineGracePeriod) {
            _0x72c9a3(_0x562352).then(_0x5bd13b => {
              if (_0x5bd13b.success && !_0x5bd13b.verified) {
                if (typeof _0x2f55c8 === "function") {
                  _0x2f55c8("会员状态异常，请联系客服");
                }
                _0x58336d({
                  code: "",
                  expireAtMs: 0,
                  deviceId: "",
                  isPermanent: false
                });
              }
            }).catch(() => {});
          }
          return true;
        }
        return true;
      }
      const _0x16287e = _0x1b1cdb.lastFeatureVerify[_0x562352] || 0;
      if (Date.now() - _0x16287e > _0x1b1cdb.serverVerifyInterval) {
        _0x72c9a3(_0x562352).catch(() => {});
      }
      return true;
    }
    async function _0x1763e0() {
      try {
        const _0x3eecca = await _0x29a336(_0x2aac7d + "/api/settings/trial", {
          method: "GET",
          headers: {
            Accept: "application/json"
          },
          cache: "no-store"
        }, 5000);
        const _0x3e5b69 = await _0x33bf30(_0x3eecca);
        if (_0x3e5b69) {
          _0xf0631f = parseInt(_0x3e5b69.trial_days) || 1;
          _0x11de2d = parseInt(_0x3e5b69.trial_max_per_device) || 1;
          _0x328878 = _0x3e5b69.trial_enabled !== false;
          const _0x33c92b = document.getElementById("vipTrialBtn");
          if (_0x33c92b) {
            if (_0x328878) {
              _0x33c92b.textContent = "试用 " + _0xf0631f + " 天";
              _0x33c92b.style.display = "";
            } else {
              _0x33c92b.style.display = "none";
            }
          }
        }
      } catch (_0x34f99d) {
        console.log("获取试用配置失败，使用默认值");
      }
    }
    function _0x514425(_0x2c500) {
      try {
        const _0x1b49a9 = JSON.stringify(_0x2c500);
        const _0x20b308 = btoa(unescape(encodeURIComponent(_0x1b49a9)));
        return _0x20b308.split("").reverse().join("");
      } catch (_0x291eca) {
        return JSON.stringify(_0x2c500);
      }
    }
    function _0x4ff27d(_0x3fa23f) {
      try {
        const _0x4516b4 = _0x3fa23f.split("").reverse().join("");
        const _0x3a2356 = decodeURIComponent(escape(atob(_0x4516b4)));
        return JSON.parse(_0x3a2356);
      } catch (_0x244bde) {
        try {
          return JSON.parse(_0x3fa23f);
        } catch (_0x1b05e7) {
          return null;
        }
      }
    }
    function _0x1462e7() {
      try {
        const _0x2e012a = localStorage.getItem(_0x5a4c43);
        const _0x62e53f = _0x2e012a ? _0x4ff27d(_0x2e012a) : null;
        if (!_0x62e53f || typeof _0x62e53f !== "object") {
          return {
            code: "",
            expireAtMs: 0,
            deviceId: "",
            isPermanent: false
          };
        }
        return {
          code: String(_0x62e53f.code || ""),
          expireAtMs: Number(_0x62e53f.expireAtMs || 0),
          deviceId: String(_0x62e53f.deviceId || ""),
          isPermanent: !!_0x62e53f.isPermanent
        };
      } catch {
        return {
          code: "",
          expireAtMs: 0,
          deviceId: "",
          isPermanent: false
        };
      }
    }
    function _0x58336d(_0x18413c) {
      try {
        const _0x1f0b00 = _0x514425(_0x18413c);
        localStorage.setItem(_0x5a4c43, _0x1f0b00);
      } catch {}
      try {
        var _0x3a5c5c = _0x18413c && !_0x18413c.isPermanent && (!_0x18413c.expireAtMs || !(Number(_0x18413c.expireAtMs) > Date.now()));
        var _0xd9d018 = typeof CinemaV10 !== "undefined" && CinemaV10.state && CinemaV10.state.isLoggedIn && CinemaV10.state.currentUser && CinemaV10.state.currentUser.is_pro;
        var _0x11e75f = false;
        try {
          var _0xfdb0e2 = localStorage.getItem("cinemaV10Session");
          if (_0xfdb0e2) {
            var _0x2ce1fb = JSON.parse(_0xfdb0e2);
            var _0x258d80 = null;
            if (_0x2ce1fb && _0x2ce1fb.signature && _0x2ce1fb.data && _0x2ce1fb.data.token) {
              _0x258d80 = _0x2ce1fb.data;
            } else if (_0x2ce1fb && _0x2ce1fb.token) {
              _0x258d80 = _0x2ce1fb;
            } else if (_0x2ce1fb && _0x2ce1fb.data && _0x2ce1fb.data.data && _0x2ce1fb.data.data.token) {
              _0x258d80 = _0x2ce1fb.data.data;
            }
            _0x11e75f = !!_0x258d80 && !!_0x258d80.user && !!_0x258d80.user.is_pro;
          }
        } catch (_0x1b2ce0) {}
        if (_0x3a5c5c && !_0xd9d018 && !_0x11e75f) {
          try {
            window.__polarisProToken = null;
            localStorage.removeItem("cinema_protoken_v1");
            window.__polarisLastMpvProStatus = null;
          } catch (_0x2a86e5) {}
          var _0x4ee0aa = typeof _0x5a297c === "function" ? _0x5a297c() : typeof window !== "undefined" ? window.ipcRenderer : null;
          if (_0x4ee0aa && _0x4ee0aa.invoke) {
            _0x4ee0aa.invoke("license-clear").catch(function () {});
          }
        }
      } catch (_0x5e2b11) {}
    }
    function _0x12a905(_0x4caf41) {
      if (_0x4caf41 === "PERMANENT") {
        return true;
      }
      const _0x2c4134 = Number(_0x4caf41);
      if (Number.isFinite(_0x2c4134) && _0x2c4134 >= 4102444800000) {
        return true;
      }
      return false;
    }
    function _0x353522(_0x330f7a, _0xa37b0a = false) {
      if (_0xa37b0a) {
        return Infinity;
      }
      if (!_0x330f7a) {
        return 0;
      }
      const _0x56647d = _0x330f7a - Date.now();
      return Math.max(0, Math.ceil(_0x56647d / 86400000));
    }
    function _0x519632(_0x530e97, _0x515ab2 = false) {
      if (_0x515ab2) {
        return "永久";
      }
      if (!_0x530e97) {
        return "--";
      }
      const _0x43513e = new Date(_0x530e97);
      const _0x2c2818 = _0xbca246 => String(_0xbca246).padStart(2, "0");
      return _0x43513e.getFullYear() + "-" + _0x2c2818(_0x43513e.getMonth() + 1) + "-" + _0x2c2818(_0x43513e.getDate()) + " " + _0x2c2818(_0x43513e.getHours()) + ":" + _0x2c2818(_0x43513e.getMinutes());
    }
    function _0xd70c85(_0x223afe, _0x3c10b8 = false) {
      const _0x359d0e = (_0x223afe || "").trim();
      if (_0x3c10b8) {
        return "PERMANENT";
      }
      if (!_0x359d0e) {
        return "****-****-PRO";
      }
      if (_0x359d0e.length <= 6) {
        return "****" + _0x359d0e.slice(-2);
      }
      return "****-" + _0x359d0e.slice(-8);
    }
    async function _0x50a1ab() {
      const _0x1219b0 = await _0x1546b3.getId();
      const _0x3585ce = await _0xd0c0cc(_0x1219b0);
      if (_0x3585ce.blocked) {
        _0x5783c1(_0x3585ce.reason);
        _0x58336d({
          code: "",
          expireAtMs: 0,
          deviceId: "",
          isPermanent: false
        });
        try {
          localStorage.removeItem("cinema_session_v1");
          sessionStorage.clear();
        } catch (_0x241947) {}
        return;
      }
      const _0x4f2b03 = _0x1462e7();
      if (!_0x4f2b03.code || _0x4f2b03.code === "TRIAL") {
        return;
      }
      try {
        const _0x2565d5 = await _0x29a336(_0x2aac7d + "/api/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            code: _0x4f2b03.code,
            deviceId: await _0x1546b3.getId(),
            isManual: false
          })
        }, 5000);
        const _0x38b96e = await _0x33bf30(_0x2565d5);
        if (_0x38b96e && _0x38b96e.blocked) {
          _0x58336d({
            code: "",
            expireAtMs: 0,
            deviceId: "",
            isPermanent: false
          });
          _0x2f55c8(_0x38b96e.msg || "设备已被封禁", "🚫");
          return;
        }
        if (_0x38b96e && !_0x38b96e.success) {
          _0x58336d({
            code: "",
            expireAtMs: 0,
            deviceId: "",
            isPermanent: false
          });
          _0x2f55c8("授权已失效或解绑", "⚠️");
        } else if (_0x38b96e && _0x38b96e.success) {
          const _0x4798aa = !!_0x38b96e.isPerm;
          const _0x531114 = _0x4798aa ? 0 : _0x38b96e.deadline;
          _0x58336d({
            code: _0x4f2b03.code,
            expireAtMs: _0x531114,
            deviceId: _0x4f2b03.deviceId,
            isPermanent: _0x4798aa
          });
        }
      } catch {}
    }
    async function _0x4996b5(_0x52c778) {
      const _0x2c11b7 = (_0x52c778 || "").trim();
      if (!_0x2c11b7) {
        return {
          ok: false,
          msg: "请输入激活码"
        };
      }
      const _0xc7d8be = await _0x1546b3.getId();
      try {
        const _0x292df8 = await _0x29a336(_0x2aac7d + "/api/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json, text/plain, */*"
          },
          body: JSON.stringify({
            code: _0x2c11b7,
            deviceId: _0xc7d8be,
            isManual: true
          }),
          cache: "no-store"
        }, 12000);
        const _0x267855 = await _0x33bf30(_0x292df8);
        if (!_0x292df8.ok) {
          const _0x87d8ef = _0x267855 && (_0x267855.error || _0x267855.message || _0x267855.msg) ? _0x267855.error || _0x267855.message || _0x267855.msg : _0x267855 && _0x267855._raw ? _0x267855._raw : "";
          return {
            ok: false,
            msg: _0x87d8ef ? "服务器错误(" + _0x292df8.status + ")：" + _0x87d8ef : "服务器错误(" + _0x292df8.status + ")"
          };
        }
        if (_0x267855 && _0x267855.success) {
          const _0x24b750 = !!_0x267855.isPerm;
          const _0xbba919 = _0x24b750 ? 0 : _0x267855.deadline;
          let _0x596cd6 = _0xbba919;
          _0x58336d({
            code: _0x2c11b7,
            expireAtMs: _0x596cd6,
            deviceId: _0xc7d8be,
            isPermanent: _0x24b750
          });
          return {
            ok: true,
            msg: _0x24b750 ? "已升级为永久 PRO" : "激活/续费成功！"
          };
        } else {
          return {
            ok: false,
            msg: _0x267855 && _0x267855.msg ? _0x267855.msg : "激活码无效"
          };
        }
      } catch (_0x444b2f) {
        return {
          ok: false,
          msg: "连接服务器失败"
        };
      }
    }
    async function _0x4759f5() {
      try {
        const _0x54789a = await _0x5d1242(_0x2aac7d + "/api/settings/status", {
          method: "GET",
          headers: {
            Accept: "application/json, text/plain, */*"
          },
          cache: "no-store"
        }, {
          timeoutMs: 5000,
          retries: 2,
          retryDelayMs: 600,
          backoffFactor: 1.8
        });
        const _0x259e9b = await _0x33bf30(_0x54789a);
        if (_0x54789a.ok && _0x259e9b) {
          return true;
        }
        console.warn("[Status] settings/status 返回异常:", _0x54789a.status);
      } catch (_0x2a7ad2) {
        console.warn("[Status] settings/status 请求失败:", _0x2a7ad2 && _0x2a7ad2.message ? _0x2a7ad2.message : _0x2a7ad2);
      }
      return false;
    }
    async function _0x3d32f2() {
      try {
        const _0x29678c = localStorage.getItem(_0x168248);
        const _0x42b436 = _0x29678c ? JSON.parse(_0x29678c) : {
          usedDeviceIds: {}
        };
        if (!_0x42b436 || typeof _0x42b436 !== "object") {
          return {
            usedDeviceIds: {}
          };
        }
        if (!_0x42b436.usedDeviceIds || typeof _0x42b436.usedDeviceIds !== "object") {
          _0x42b436.usedDeviceIds = {};
        }
        return _0x42b436;
      } catch {
        return {
          usedDeviceIds: {}
        };
      }
    }
    async function _0xd87020(_0x2e6242) {
      try {
        localStorage.setItem(_0x168248, JSON.stringify(_0x2e6242));
      } catch {}
    }
    async function _0x494df1() {
      if (!_0x328878) {
        return {
          ok: false,
          msg: "试用功能已关闭"
        };
      }
      const _0x5387b1 = await _0x1546b3.getId();
      try {
        const _0x12e906 = await _0x29a336(_0x2aac7d + "/api/trial/request", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            device_id: _0x5387b1
          })
        }, 5000);
        const _0x8813ce = await _0x33bf30(_0x12e906);
        if (_0x8813ce && _0x8813ce.success) {
          const _0x11c3d1 = _0x1462e7();
          const _0x427863 = _0x8813ce.expire_at || Date.now() + _0xf0631f * 24 * 3600 * 1000;
          _0x58336d({
            code: "TRIAL",
            expireAtMs: _0x427863,
            deviceId: _0x5387b1,
            isPermanent: false
          });
          const _0x3d516c = await _0x3d32f2();
          _0x3d516c.usedDeviceIds[_0x5387b1] = Number(_0x3d516c.usedDeviceIds[_0x5387b1] || 0) + 1;
          _0x3d516c.lastUsedAtMs = Date.now();
          await _0xd87020(_0x3d516c);
          return {
            ok: true,
            msg: _0x8813ce.msg || "试用已开启（+" + _0xf0631f + "天）"
          };
        } else {
          return {
            ok: false,
            msg: _0x8813ce.msg || "试用申请失败"
          };
        }
      } catch (_0x376fdb) {
        console.log("[Trial] 服务器连接失败:", _0x376fdb.message);
        return {
          ok: false,
          msg: "无法连接服务器，请检查网络后重试"
        };
      }
    }
    async function _0x4395ed() {
      const _0x52b57c = _0x1462e7();
      const _0x7f01ab = await _0x1546b3.getId();
      const _0x499177 = _0x353522(_0x52b57c.expireAtMs, _0x52b57c.isPermanent);
      _0x1bc939.textContent = _0xd70c85(_0x52b57c.code, _0x52b57c.isPermanent);
      let _0x9047f = _0x499177 === Infinity || _0x499177 > 0;
      let _0x465e7c = _0x52b57c.code === "TRIAL" && _0x499177 > 0;
      let _0x33f625 = null;
      let _0x4496e0 = false;
      if (typeof CinemaV10 !== "undefined" && CinemaV10.state && CinemaV10.state.isLoggedIn) {
        _0x33f625 = CinemaV10.state.currentUser;
        _0x4496e0 = CinemaV10.isPro();
        if (_0x4496e0) {
          _0x9047f = true;
          _0x465e7c = false;
        }
      } else {
        try {
          const _0x4206ff = localStorage.getItem("cinemaV10Session");
          if (_0x4206ff) {
            const _0x316829 = JSON.parse(_0x4206ff);
            const _0x31edbc = _0x316829.data && _0x316829.data.user ? _0x316829.data.user : _0x316829.user;
            if (_0x31edbc) {
              _0x33f625 = _0x31edbc;
              if (_0x31edbc.is_pro) {
                if (_0x31edbc.pro_expire_at === -1 || _0x31edbc.pro_expire_at && _0x31edbc.pro_expire_at > Date.now()) {
                  _0x4496e0 = true;
                  _0x9047f = true;
                  _0x465e7c = false;
                }
              }
            }
          }
        } catch (_0x105b9a) {}
      }
      _0x5c999d.classList.remove("user-pro", "user-trial", "user-normal");
      if (_0x9047f) {
        if (_0x33f625 && _0x4496e0) {
          _0x5c999d.textContent = _0x33f625.username + " · PRO";
        } else {
          _0x5c999d.textContent = "PRO 用户";
        }
        _0x5c999d.classList.add("user-pro");
      } else if (_0x465e7c) {
        _0x5c999d.textContent = "试用用户";
        _0x5c999d.classList.add("user-trial");
      } else {
        if (_0x33f625) {
          _0x5c999d.textContent = _0x33f625.username;
        } else {
          _0x5c999d.textContent = "普通用户";
        }
        _0x5c999d.classList.add("user-normal");
      }
      try {
        var _0xeda4dd = document.getElementById("settingPanelUser");
        if (_0xeda4dd) {
          if (_0x33f625 && _0x33f625.username) {
            _0xeda4dd.textContent = _0x33f625.username;
          } else if (_0x9047f) {
            _0xeda4dd.textContent = "PRO 用户";
          } else if (_0x465e7c) {
            _0xeda4dd.textContent = "试用用户";
          } else {
            _0xeda4dd.textContent = "用户";
          }
        }
      } catch (_0x2e95e8) {}
      let _0xb3c91a = _0x499177;
      let _0x125d7e = _0x52b57c.isPermanent;
      if (_0x4496e0 && _0x33f625) {
        if (_0x33f625.pro_expire_at === -1 || _0x33f625.pro_expire_at >= 4102444800000) {
          _0x125d7e = true;
          _0xb3c91a = Infinity;
        } else if (_0x33f625.pro_expire_at) {
          const _0x14015a = Math.max(0, Math.ceil((_0x33f625.pro_expire_at - Date.now()) / 86400000));
          _0xb3c91a = Math.max(_0xb3c91a, _0x14015a);
        }
      }
      if (_0x1b6e1e) {
        _0x1b6e1e.textContent = _0xb3c91a === Infinity ? "永久" : _0xb3c91a > 0 ? "剩余 " + _0xb3c91a + " 天" : "已到期";
      }
      if (_0x5714d3) {
        _0x5714d3.textContent = _0xb3c91a === Infinity ? "∞" : String(_0xb3c91a);
      }
      if (_0x2e9d24) {
        _0x2e9d24.textContent = _0x519632(_0x4496e0 && _0x33f625 ? _0x33f625.pro_expire_at : _0x52b57c.expireAtMs, _0x125d7e);
      }
      if (_0x1ea1e4) {
        _0x1ea1e4.textContent = _0x7f01ab;
      }
      if (_0x21d9ef && _0xce946d) {
        const _0x2af60d = !!_0x125d7e;
        _0x21d9ef.style.display = _0x2af60d ? "none" : "block";
        _0xce946d.style.display = _0x2af60d ? "block" : "none";
      }
      if (_0x4f7ada) {
        const _0x1766f7 = !_0x125d7e && _0xb3c91a > 0;
        _0x4f7ada.textContent = _0x1766f7 ? "续费" : "激活";
      }
    }
    async function _0x508c72() {
      if (typeof CinemaV10 !== "undefined" && CinemaV10.isPro && CinemaV10.isPro()) {
        return true;
      }
      const _0x221dd0 = _0x1462e7();
      const _0x7cf568 = _0x353522(_0x221dd0.expireAtMs, _0x221dd0.isPermanent);
      return _0x7cf568 === Infinity || _0x7cf568 > 0;
    }
    function _0x59e20a() {
      try {
        const _0x2be3ca = _0x1462e7();
        if (_0x2be3ca && _0x2be3ca.isPermanent) {
          _0x72c9a3("mpv_pro_effects").then(function (_0x4e756e) {
            if (_0x4e756e && _0x4e756e.success && !_0x4e756e.verified) {
              _0x58336d({
                code: "",
                expireAtMs: 0,
                deviceId: "",
                isPermanent: false
              });
            }
          }).catch(function () {});
        }
      } catch (_0xc5c4ac) {}
    }
    try {
      setTimeout(_0x59e20a, 1200);
      setInterval(_0x59e20a, 240000);
    } catch (_0x1f47ea) {}
    return {
      load: _0x1462e7,
      applyCode: _0x4996b5,
      addTrial: _0x494df1,
      daysLeft: _0x353522,
      refreshUI: _0x4395ed,
      isProActive: _0x508c72,
      isProActiveSecure: _0x5be725,
      verifyFeatureWithServer: _0x72c9a3,
      verifyLocalDataIntegrity: _0x4bb603,
      getSecurityToken: _0x4c3a2f,
      checkServerStatus: _0x4759f5,
      startupCheck: _0x50a1ab,
      fetchTrialConfig: _0x1763e0
    };
  })();
  (function () {
    if (window.__polarisStartupBootstrapDone) {
      return;
    }
    window.__polarisStartupBootstrapDone = true;
    async function _0x531d64() {
      try {
        if (typeof _0x127dd9 !== "undefined" && _0x127dd9 && _0x127dd9.startupCheck) {
          await _0x127dd9.startupCheck();
        }
      } catch (_0x39dcb7) {}
      try {
        if (typeof _0x127dd9 !== "undefined" && _0x127dd9 && _0x127dd9.refreshUI) {
          await _0x127dd9.refreshUI();
        }
      } catch (_0x1bdb60) {}
      try {
        if (typeof _0x2d2b0f !== "undefined" && _0x2d2b0f && _0x2d2b0f.start) {
          _0x2d2b0f.start();
        }
      } catch (_0x1e0706) {}
      try {
        setTimeout(function () {
          try {
            if (typeof _0x397b75 === "function") {
              _0x397b75();
            }
          } catch (_0xf56d86) {}
        }, 2000);
      } catch (_0x460660) {}
      try {
        setInterval(async function () {
          if (window._deviceBlocked) {
            return;
          }
          try {
            var _0x42846f = await _0x1546b3.getId();
            var _0xb8ea8 = await _0xd0c0cc(_0x42846f);
            if (_0xb8ea8 && _0xb8ea8.blocked) {
              _0x5783c1(_0xb8ea8.reason, {
                offline_block: _0xb8ea8.offline_block,
                error_block: _0xb8ea8.error_block
              });
            }
          } catch (_0x4e1810) {}
        }, 30000);
      } catch (_0x2ee93d) {}
    }
    try {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () {
          _0x531d64();
        }, {
          once: true
        });
      } else {
        _0x531d64();
      }
    } catch (_0x23a6e6) {
      try {
        _0x531d64();
      } catch (_0x442b65) {}
    }
  })();
  function _0x5a297c() {
    if (window.ipcRenderer && typeof window.ipcRenderer.invoke === "function") {
      return window.ipcRenderer;
    }
    try {
      if (typeof require === "function") {
        const _0x376002 = require("electron");
        if (_0x376002 && _0x376002.ipcRenderer && typeof _0x376002.ipcRenderer.invoke === "function") {
          return _0x376002.ipcRenderer;
        }
      }
    } catch (_0x4343e8) {}
    return null;
  }
  let _0x4f0eb9 = null;
  let _0x2c439c = 0;
  function _0x21c43f(_0x4e92be, _0x246af0, _0x2253da, _0x298f4a) {
    return Object.assign({
      isPro: !!_0x4e92be,
      active: !!_0x4e92be,
      valid: !!_0x4e92be,
      verified: !!_0x246af0,
      source: _0x2253da || "runtime-secure",
      type: _0x4e92be ? "pro" : "free",
      featureId: "mpv_pro_effects",
      checkedAt: Date.now(),
      licenseToken: typeof window !== "undefined" && window.__polarisProToken ? window.__polarisProToken : typeof localStorage !== "undefined" && localStorage.getItem("cinema_protoken_v1") || null
    }, _0x298f4a || {});
  }
  function _0x2ba491(_0xe827d) {
    try {
      if (typeof CinemaV10 === "undefined" || !CinemaV10 || !CinemaV10.state || !CinemaV10.state.isLoggedIn || !CinemaV10.state.currentUser) {
        return null;
      }
      const _0x3dddaa = CinemaV10.state.currentUser;
      const _0x19a22b = _0x3dddaa.pro_expire_at === -1 ? -1 : Number(_0x3dddaa.pro_expire_at || 0);
      const _0x56f326 = !!_0x3dddaa.is_pro && (_0x19a22b === -1 || !!(_0x19a22b > Date.now()));
      return _0x21c43f(_0x56f326, true, "cinema-v10", {
        type: _0x56f326 ? _0x19a22b === -1 ? "permanent" : "pro" : "free",
        expiresAt: _0x19a22b || null,
        userId: _0x3dddaa.id || _0x3dddaa.user_id || null,
        featureId: _0xe827d || "mpv_pro_effects"
      });
    } catch (_0xbbb475) {
      return null;
    }
  }
  window.polarisResolveSecureProStatus = async function (_0xf7c12c) {
    const _0x279b8a = _0xf7c12c || "mpv_pro_effects";
    try {
      if (window.ProGuard && window.ProGuard.isInitialized && window.ProGuard.isInitialized() && window.ProGuard.getCachedProStatus) {
        let _0x4c7966 = window.ProGuard.getCachedProStatus();
        if ((!_0x4c7966 || !_0x4c7966.verified || _0x4c7966 && _0x4c7966.needsRefresh) && window.ProGuard.refreshProStatus) {
          window.ProGuard.refreshProStatus().catch(() => {});
        }
        if (_0x4c7966 && _0x4c7966.verified) {
          return _0x21c43f(!!_0x4c7966.isPro, true, "proguard", {
            type: _0x4c7966.type || (_0x4c7966.isPro ? "pro" : "free"),
            expiresAt: _0x4c7966.expiresAt || _0x4c7966.expireAt || null,
            fingerprint: _0x4c7966.fingerprint || _0x4c7966.deviceFingerprint || null,
            featureId: _0x279b8a
          });
        }
      }
    } catch (_0x44e2e7) {}
    const _0x1f3afd = _0x2ba491(_0x279b8a);
    if (_0x1f3afd) {
      return _0x1f3afd;
    }
    try {
      if (_0x127dd9 && typeof _0x127dd9.isProActiveSecure === "function") {
        try {
          Promise.resolve(_0x127dd9.isProActiveSecure(_0x279b8a)).catch(function () {});
        } catch (_0x18e38e) {}
        const _0x50d4c2 = _0x127dd9.load ? _0x127dd9.load() : {};
        const _0x75c04b = !!_0x50d4c2 && (!!_0x50d4c2.isPermanent || !!_0x50d4c2.expireAtMs && !!(Number(_0x50d4c2.expireAtMs) > Date.now()));
        return _0x21c43f(_0x75c04b, false, "vip-secure", {
          type: _0x75c04b ? _0x50d4c2 && _0x50d4c2.isPermanent ? "permanent" : "pro" : "free",
          expiresAt: _0x50d4c2 ? _0x50d4c2.expireAtMs : null,
          fingerprint: _0x50d4c2 ? _0x50d4c2.fingerprint : null,
          featureId: _0x279b8a
        });
      }
    } catch (_0x31f2d4) {}
    try {
      if (_0x127dd9 && typeof _0x127dd9.isProActive === "function") {
        const _0x1d3e05 = await _0x127dd9.isProActive();
        return _0x21c43f(!!_0x1d3e05, false, "local-vip", {
          featureId: _0x279b8a
        });
      }
    } catch (_0x2fcf91) {}
    return _0x21c43f(false, false, "runtime-secure", {
      featureId: _0x279b8a
    });
  };
  window.polarisSyncMpvProStatus = async function (_0x1e025c) {
    const _0x2fdd3e = await window.polarisResolveSecureProStatus(_0x1e025c || "mpv_pro_effects");
    const _0x2edcd3 = _0x5a297c();
    if (_0x2edcd3 && _0x2edcd3.invoke) {
      try {
        await _0x2edcd3.invoke("polaris-set-pro-status", _0x2fdd3e);
      } catch (_0x4bee16) {
        try {
          await _0x2edcd3.invoke("license-set-runtime-status", _0x2fdd3e);
        } catch (_0x1f5e77) {}
      }
    }
    return _0x2fdd3e;
  };
  window.polarisPrepareMpvLaunch = async function (_0x238119) {
    try {
      _0x1e0577();
    } catch (_0x2343fe) {}
    const _0x24645d = Date.now();
    if (_0x4f0eb9) {
      return await _0x4f0eb9;
    }
    if (window.__polarisLastMpvProStatus && window.__polarisLastMpvProStatus.verified && _0x24645d - _0x2c439c < 1500) {
      try {
        const _0x27823a = _0x5a297c();
        if (_0x27823a && _0x27823a.invoke) {
          try {
            await _0x27823a.invoke("polaris-set-pro-status", window.__polarisLastMpvProStatus);
          } catch (_0x35461a) {
            try {
              await _0x27823a.invoke("license-set-runtime-status", window.__polarisLastMpvProStatus);
            } catch (_0x557f61) {}
          }
        }
      } catch (_0x1c24ff) {}
      return window.__polarisLastMpvProStatus;
    }
    _0x4f0eb9 = (async () => {
      let _0x59e96b = null;
      if (window.polarisSyncMpvProStatus) {
        _0x59e96b = await window.polarisSyncMpvProStatus(_0x238119 || "mpv_pro_effects");
      }
      window.__polarisLastMpvProStatus = _0x59e96b || null;
      _0x2c439c = Date.now();
      return _0x59e96b;
    })();
    try {
      return await _0x4f0eb9;
    } finally {
      _0x4f0eb9 = null;
    }
  };
  function _0x2bcdbf() {
    try {
      if (_0x156bf0 && _0x156bf0.tmdb_api_key) {
        return String(_0x156bf0.tmdb_api_key);
      }
    } catch (_0x55adbb) {}
    try {
      if (window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key) {
        return String(window.PLAYER_CONFIG.tmdb_api_key);
      }
    } catch (_0x52f93a) {}
    try {
      return localStorage.getItem("polaris_tmdb_api_key_v1") || "";
    } catch (_0x235d88) {}
    return "";
  }
  function _0x1e0577() {
    try {
      var _0x30cf33 = _0x5a297c();
      if (!_0x30cf33 || !_0x30cf33.invoke) {
        return;
      }
      _0x30cf33.invoke("mpv-set-tmdb-config", {
        apiKey: _0x2bcdbf() || "",
        apiBase: _0x5f31d8(),
        imgBase: window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.img ? window.TMDB_CONFIG.proxy.img : "https://img.myvideoplayer.icu/image/t/p"
      }).catch(function () {});
    } catch (_0x2aa0fb) {}
  }
  try {
    window.addEventListener("polaris-tmdb-key-ready", function () {
      try {
        _0x1e0577();
      } catch (_0x369cf8) {}
    });
  } catch (_0x479fd9) {}
  function _0x5f31d8() {
    try {
      if (window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.api) {
        return String(window.TMDB_CONFIG.proxy.api).replace(/\/+$/, "");
      }
    } catch (_0x39a495) {}
    return "https://tmdb.myvideoplayer.icu/api/3";
  }
  function _0x37535c(_0x9db1b4, _0x3fb215) {
    if (!_0x9db1b4) {
      return "";
    }
    const _0x37e24e = String(_0x9db1b4);
    if (/^https?:\/\//i.test(_0x37e24e)) {
      if (typeof window.__polarisNormalizeTmdbImg === "function") {
        return window.__polarisNormalizeTmdbImg(_0x37e24e);
      } else {
        return _0x37e24e;
      }
    }
    let _0x5af8d0 = "";
    if (typeof window.tmdbImageUrl === "function") {
      _0x5af8d0 = window.tmdbImageUrl(_0x37e24e, _0x3fb215 || "w300");
    } else {
      let _0x195be2 = "https://img.myvideoplayer.icu/image/t/p";
      try {
        if (window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.img) {
          _0x195be2 = window.TMDB_CONFIG.proxy.img;
        }
      } catch (_0x5e06c1) {}
      _0x5af8d0 = String(_0x195be2).replace(/\/+$/, "") + "/" + (_0x3fb215 || "w300") + (_0x37e24e.charAt(0) === "/" ? _0x37e24e : "/" + _0x37e24e);
    }
    if (typeof window.__polarisNormalizeTmdbImg === "function") {
      return window.__polarisNormalizeTmdbImg(_0x5af8d0);
    } else {
      return _0x5af8d0;
    }
  }
  async function _0x4b9685(_0x1b0261) {
    if (typeof window.tmdbSmartFetch === "function") {
      const _0x332d4f = await window.tmdbSmartFetch(_0x1b0261, {
        cache: "no-store"
      });
      return await _0x332d4f.json();
    }
    const _0xb66e56 = window.fetchWithTimeout || _0x29a336 || fetch;
    const _0x49a291 = await _0xb66e56(_0x1b0261, {
      cache: "no-store"
    }, 8000);
    if (!_0x49a291 || !_0x49a291.ok) {
      return null;
    }
    return await _0x49a291.json();
  }
  function _0x271b6b(_0x57f536) {
    return String(_0x57f536 || "").replace(/\.[a-z0-9]{2,5}$/i, "").replace(/\[[^\]]+\]|\([^\)]*(?:1080p|2160p|4k|hdr|dv|web-?dl|bluray|x265|hevc|aac|ddp|atmos)[^\)]*\)/ig, " ").replace(/[\s._-]*[sS]\d{1,2}[\s._-]*[eE]\d{1,3}.*$/g, "").replace(/[\s._-]*(?:第\s*)?\d{1,4}\s*(?:集|话|話|期).*$/g, "").replace(/\b(?:1080p|2160p|720p|4k|hdr10?|dv|dolby|vision|web-?dl|bluray|x26[45]|hevc|avc|aac|ddp|atmos)\b/ig, " ").replace(/[._]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function _0x514761(_0xbba43a) {
    if (!Array.isArray(_0xbba43a) || _0xbba43a.length === 0) {
      return "";
    }
    const _0xf1a9db = _0xbba43a.slice().sort((_0x6afdff, _0x5b8da1) => {
      const _0x498713 = _0x1f3235 => _0x1f3235 && _0x1f3235.iso_639_1 === "zh" ? 3 : _0x1f3235 && _0x1f3235.iso_639_1 === "en" ? 2 : !_0x1f3235 || !_0x1f3235.iso_639_1 ? 1 : 0;
      return _0x498713(_0x5b8da1) - _0x498713(_0x6afdff) || Number(_0x5b8da1.vote_average || 0) - Number(_0x6afdff.vote_average || 0) || Number(_0x5b8da1.vote_count || 0) - Number(_0x6afdff.vote_count || 0);
    });
    return _0x37535c(_0xf1a9db[0].file_path, "w300");
  }
  async function _0x1ef903(_0x567aba, _0x38ad13, _0x3f2be6) {
    if (!_0x38ad13 || !_0x3f2be6) {
      return "";
    }
    const _0x13e5fd = _0x567aba === "movie" ? "movie" : "tv";
    const _0x40e2aa = _0x5f31d8() + "/" + _0x13e5fd + "/" + encodeURIComponent(_0x38ad13) + "/images?api_key=" + encodeURIComponent(_0x3f2be6) + "&include_image_language=zh,en,null";
    const _0x85da39 = await _0x4b9685(_0x40e2aa);
    return _0x514761(_0x85da39 && _0x85da39.logos);
  }
  const _0x478dcc = new Map();
  window.polarisResolveTmdbLogoUrl = async function (_0xc40821) {
    try {
      if (!_0xc40821) {
        return "";
      }
      if (_0xc40821.logoUrl || _0xc40821.logo) {
        return _0x37535c(_0xc40821.logoUrl || _0xc40821.logo, "w300");
      }
      const _0x4aa567 = _0xc40821.mediaType === "movie" || _0xc40821.type === "movie" ? "movie" : "tv";
      const _0x209b1a = _0x4aa567 + "|" + String(_0xc40821.tmdbId || _0xc40821.tmdb_id || _0xc40821.seriesTmdbId || _0xc40821.movieTmdbId || "") + "|" + String(_0xc40821.seriesTitle || _0xc40821.title || "");
      const _0x410ccf = _0x478dcc.get(_0x209b1a);
      if (_0x410ccf && (_0x410ccf.url || Date.now() - _0x410ccf.ts < 120000)) {
        return _0x410ccf.url;
      }
      const _0xd78210 = await async function () {
        const _0x413952 = _0x2bcdbf();
        if (!_0x413952) {
          return "";
        }
        const _0x47e2fe = _0x4aa567;
        const _0x5883d2 = _0xc40821.tmdbId || _0xc40821.tmdb_id || _0xc40821.seriesTmdbId || _0xc40821.movieTmdbId;
        const _0xaa3c17 = await _0x1ef903(_0x47e2fe, _0x5883d2, _0x413952);
        if (_0xaa3c17) {
          return _0xaa3c17;
        }
        const _0x5ec583 = _0xc40821.seriesTitle || _0xc40821.title || _0xc40821.playlist && _0xc40821.playlist[_0xc40821.currentIndex || 0] && _0xc40821.playlist[_0xc40821.currentIndex || 0].seriesTitle || _0xc40821.playlist && _0xc40821.playlist[_0xc40821.currentIndex || 0] && _0xc40821.playlist[_0xc40821.currentIndex || 0].title || "";
        const _0x4891de = _0x271b6b(_0x5ec583);
        if (!_0x4891de) {
          return "";
        }
        const _0x546068 = _0x47e2fe === "movie" ? "movie" : "tv";
        const _0x67aa3e = _0x5f31d8() + "/search/" + _0x546068 + "?api_key=" + encodeURIComponent(_0x413952) + "&query=" + encodeURIComponent(_0x4891de) + "&include_adult=false&language=zh-CN";
        const _0x57df8b = await _0x4b9685(_0x67aa3e);
        const _0x25a06a = _0x57df8b && Array.isArray(_0x57df8b.results) ? _0x57df8b.results[0] : null;
        if (!_0x25a06a || !_0x25a06a.id) {
          return "";
        }
        return await _0x1ef903(_0x546068, _0x25a06a.id, _0x413952);
      }();
      _0x478dcc.set(_0x209b1a, {
        url: _0xd78210 || "",
        ts: Date.now()
      });
      return _0xd78210 || "";
    } catch (_0x5242f0) {
      return "";
    }
  };
  window.polarisApplyPlaylistLogo = async function (_0x411ddb) {
    if (!_0x411ddb) {
      return _0x411ddb;
    }
    try {
      const _0xcda81d = !!_0x411ddb.logoUrl;
      const _0x28a4b1 = await window.polarisResolveTmdbLogoUrl(_0x411ddb);
      _0x411ddb.logoUrl = _0x28a4b1 || "";
      if (_0x28a4b1) {
        _0x411ddb.logo = _0x28a4b1;
      }
      const _0x404b33 = _0x5a297c();
      if (_0x404b33 && _0x404b33.invoke) {
        try {
          await _0x404b33.invoke("mpv-prepare-logo", _0x28a4b1 || "", _0x411ddb.logoImageTag || _0x411ddb.tmdbId || _0x411ddb.seriesId || _0x411ddb.seriesTitle || "");
        } catch (_0xfc0519) {}
      }
      try {
        window.dispatchEvent(new CustomEvent("controller-logo-update", {
          detail: _0x28a4b1 || ""
        }));
      } catch (_0xb5a159) {}
      if (_0x28a4b1 && !_0xcda81d && !_0x411ddb.__logoRepushed) {
        _0x411ddb.__logoRepushed = true;
        try {
          const _0x3a3312 = _0x5a297c();
          if (_0x3a3312 && _0x3a3312.invoke) {
            const _0x543732 = await _0x3a3312.invoke("mpv-get-playlist-info");
            const _0xb86472 = _0x543732 && _0x543732.success && _0x543732.playlistInfo;
            const _0x408388 = function (_0x158f02) {
              if (!_0x158f02) {
                return "";
              }
              const _0x452bb0 = Array.isArray(_0x158f02.playlist) && _0x158f02.playlist[parseInt(_0x158f02.currentIndex, 10) || 0] || null;
              return String(_0x158f02.seriesTitle || _0x158f02.title || "") + "|" + (typeof _0x158f02.seasonNumber === "number" ? _0x158f02.seasonNumber : "") + "|" + (parseInt(_0x158f02.currentIndex, 10) || 0) + "|" + (_0x158f02.playlist && _0x158f02.playlist.length || 0) + "|" + String(_0x158f02.currentMediaSourceId || "") + "|" + String(_0x452bb0 && _0x452bb0.url || "");
            };
            if (_0xb86472 && _0x408388(_0xb86472) === _0x408388(_0x411ddb)) {
              const _0x3536c5 = window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x411ddb) : _0x411ddb;
              const _0x1d2469 = window.__polarisRawMpvInvoke || _0x3a3312.invoke.bind(_0x3a3312);
              await _0x1d2469("mpv-set-playlist-info", _0x3536c5);
            }
          }
        } catch (_0x115287) {}
      }
    } catch (_0x956ea2) {
      _0x411ddb.logoUrl = _0x411ddb.logoUrl || "";
    }
    return _0x411ddb;
  };
  window.polarisPushMpvPlaylistInfo = async function (_0x337c5d) {
    if (!_0x337c5d) {
      return null;
    }
    if (window.polarisApplyPlaylistLogo) {
      try {
        window.polarisApplyPlaylistLogo(_0x337c5d).catch(function () {});
      } catch (_0x3eb03e) {}
    }
    const _0xdf0ad2 = window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x337c5d) : _0x337c5d;
    const _0x5f5b93 = _0x5a297c();
    if (!_0x5f5b93 || !_0x5f5b93.invoke) {
      return null;
    }
    const _0x3e9a64 = window.__polarisRawMpvInvoke || _0x5f5b93.invoke.bind(_0x5f5b93);
    return await _0x3e9a64("mpv-set-playlist-info", _0xdf0ad2);
  };
  function _0x4dc78e() {
    try {
      return localStorage.getItem("cinema_next_ep_prefetch_enabled") === "1";
    } catch (_0x7391b1) {
      return false;
    }
  }
  window._kopNextEpisodePrefetchEnabled = _0x4dc78e;
  var _0x151df0 = 15;
  var _0x38f80e = 6000;
  var _0x2c67d8 = 8000;
  var _0x3ee551 = 0;
  var _0x4b72cc = [];
  var _0x3c551a = "";
  function _0x360a7e(_0x100d93) {
    return !!_0x100d93 && (!!_0x100d93.candidate || !!_0x100d93.url || !!_0x100d93.arming || !!_0x100d93.playSessionId);
  }
  function _0x315d56(_0x54b945) {
    var _0x41fdc2 = _0x4b72cc.indexOf(_0x54b945);
    if (_0x41fdc2 >= 0) {
      _0x4b72cc.splice(_0x41fdc2, 1);
    }
  }
  function _0x5cbccc(_0x33f8c7) {
    var _0x595b76 = String(_0x33f8c7 || "");
    if (!_0x595b76) {
      return null;
    }
    var _0x3f462c = window._kopPrefetch;
    if (_0x3f462c && !_0x3f462c.adopted && String(_0x3f462c.url || "") === _0x595b76) {
      return _0x3f462c;
    }
    for (var _0x18f946 = _0x4b72cc.length - 1; _0x18f946 >= 0; _0x18f946--) {
      var _0x53a93c = _0x4b72cc[_0x18f946];
      if (_0x53a93c && !_0x53a93c.adopted && String(_0x53a93c.url || "") === _0x595b76) {
        return _0x53a93c;
      }
    }
    return null;
  }
  function _0x527c65(_0x1e5ad5) {
    if (!_0x1e5ad5 || typeof _0x1e5ad5 !== "object") {
      return "";
    }
    if (_0x1e5ad5.embyId) {
      return "emby:" + String(_0x1e5ad5.embyId);
    }
    if (_0x1e5ad5.plexRatingKey) {
      return "plex:" + String(_0x1e5ad5.plexRatingKey);
    }
    if (_0x1e5ad5.cloudPath) {
      return "path:" + String(_0x1e5ad5.cloudPath);
    }
    if (_0x1e5ad5.url) {
      return "url:" + String(_0x1e5ad5.url);
    } else {
      return "";
    }
  }
  function _0x41c9ce(_0x10b802, _0x4f9248) {
    return typeof _0x10b802 === "string" && /^[a-zA-Z]:[\\/]/.test(_0x10b802) && !!_0x4f9248 && String(_0x4f9248.cloudType || "").toLowerCase() === "local";
  }
  function _0x48e283(_0x49444a) {
    return {
      generation: _0x49444a,
      candidate: null,
      url: null,
      sourceUrl: null,
      index: -1,
      playlistIndex: -1,
      leaseId: null,
      entry: null,
      context: null,
      currentUrl: "",
      currentKey: "",
      arming: false,
      armPromise: null,
      ready: Promise.resolve(),
      playSessionId: null,
      mediaSourceId: null,
      itemId: null,
      clearing: false,
      adopted: false,
      adopting: false,
      budgetTimer: null,
      abortController: null
    };
  }
  var _0x272f27 = Promise.resolve();
  function _0xdb7682(_0x11dde4) {
    function _0x378f6d() {
      try {
        return window.ipcRenderer.invoke("mpv-command", "set_property", "prefetch-playlist", !!_0x11dde4).catch(function () {});
      } catch (_0x1a28b8) {
        return Promise.resolve();
      }
    }
    _0x272f27 = _0x272f27.then(_0x378f6d, _0x378f6d);
    return _0x272f27;
  }
  function _0x54be35(_0xcda1a4, _0x7ad0c9) {
    try {
      if (!_0xcda1a4 || !_0xcda1a4.playSessionId || !_0xcda1a4.context) {
        return Promise.resolve();
      }
      var _0x221bc4 = window.PolarisEmbySessionLifecycle;
      if (!_0x221bc4 || typeof _0x221bc4.releasePrepared !== "function") {
        return Promise.resolve();
      }
      var _0x3a8f74 = _0x221bc4.releasePrepared({
        itemId: _0xcda1a4.itemId || _0xcda1a4.entry && _0xcda1a4.entry.embyId || "",
        mediaSourceId: _0xcda1a4.mediaSourceId || _0xcda1a4.itemId || "",
        playSessionId: _0xcda1a4.playSessionId,
        serverUrl: _0xcda1a4.context.serverUrl || "",
        accessToken: _0xcda1a4.context.token || _0xcda1a4.context.accessToken || ""
      }, _0x7ad0c9 || "prefetch-discarded");
      _0xcda1a4.playSessionId = null;
      return Promise.resolve(_0x3a8f74).catch(function () {});
    } catch (_0x2b69ca) {
      return Promise.resolve();
    }
  }
  window._kopPrefetch = _0x48e283(_0x3ee551);
  window._kopPrefetchClear = function (_0x4dc823) {
    _0x4dc823 = _0x4dc823 || {};
    var _0x3614e1 = window._kopPrefetch || _0x48e283(_0x3ee551);
    var _0xe2cb17 = ++_0x3ee551;
    if (_0x3614e1.budgetTimer) {
      clearTimeout(_0x3614e1.budgetTimer);
      _0x3614e1.budgetTimer = null;
    }
    _0x3614e1.clearing = true;
    try {
      if (_0x3614e1.abortController) {
        _0x3614e1.abortController.abort();
        _0x3614e1.abortController = null;
      }
    } catch (_0x5b2d3a) {}
    if (_0x360a7e(_0x3614e1) && _0x4b72cc.indexOf(_0x3614e1) < 0) {
      _0x4b72cc.push(_0x3614e1);
    }
    var _0x43addf = _0x48e283(_0xe2cb17);
    window._kopPrefetch = _0x43addf;
    var _0x2d37df = async function () {
      try {
        if (_0x360a7e(_0x3614e1)) {
          await _0xdb7682(false);
        }
        try {
          if (_0x3614e1.ready) {
            await _0x3614e1.ready;
          }
        } catch (_0x55276a) {}
        try {
          if (_0x3614e1.armPromise) {
            await _0x3614e1.armPromise;
          }
        } catch (_0x417b60) {}
        if (_0x3614e1.adopted) {
          return {
            adopted: true
          };
        }
        if (_0x3614e1.url) {
          var _0x4f15ee = "";
          try {
            _0x4f15ee = await window.ipcRenderer.invoke("mpv-get-property", "path");
          } catch (_0x47af62) {}
          if (String(_0x4f15ee || "") === String(_0x3614e1.url)) {
            if (typeof window._kopQueueNativePrefetchPath === "function") {
              var _0x1c3b5e = await window._kopQueueNativePrefetchPath(_0x4f15ee, _0x3614e1, {
                reuseSwitchLock: _0x4dc823.reuseSwitchLock === true
              });
              return {
                adopted: _0x1c3b5e === true
              };
            }
            return {
              adopted: false,
              current: true
            };
          }
          var _0x4ddd5e = false;
          try {
            await window.ipcRenderer.invoke("mpv-remove-appended-media", _0x3614e1.playlistIndex, _0x3614e1.leaseId || null);
            _0x4ddd5e = true;
          } catch (_0x48777e) {}
          if (!_0x4ddd5e) {
            if (_0x3614e1.adopted) {
              return {
                adopted: true
              };
            }
            var _0x2f20c9 = "";
            try {
              _0x2f20c9 = await window.ipcRenderer.invoke("mpv-get-property", "path");
            } catch (_0xf8648c) {}
            if (String(_0x2f20c9 || "") === String(_0x3614e1.url)) {
              if (typeof window._kopQueueNativePrefetchPath === "function") {
                var _0x12e6b4 = await window._kopQueueNativePrefetchPath(_0x2f20c9, _0x3614e1, {
                  reuseSwitchLock: _0x4dc823.reuseSwitchLock === true
                });
                return {
                  adopted: _0x12e6b4 === true
                };
              }
              return {
                adopted: false,
                current: true
              };
            }
          }
        }
        _0x54be35(_0x3614e1, "prefetch-cleared");
        return {
          adopted: false
        };
      } finally {
        _0x3614e1.clearing = false;
        if (!_0x3614e1.adopting) {
          _0x315d56(_0x3614e1);
        }
      }
    }();
    _0x43addf.ready = _0x2d37df.catch(function () {});
    return _0x2d37df;
  };
  window._kopPrefetchConsume = function (_0x3bbd85) {
    var _0x3e2f73 = _0x3bbd85 || window._kopPrefetch || _0x48e283(_0x3ee551);
    if (_0x3e2f73.budgetTimer) {
      clearTimeout(_0x3e2f73.budgetTimer);
      _0x3e2f73.budgetTimer = null;
    }
    _0x3e2f73.adopted = true;
    if (window._kopPrefetch === _0x3e2f73) {
      window._kopPrefetch = _0x48e283(++_0x3ee551);
    }
    _0x315d56(_0x3e2f73);
    _0xdb7682(false);
    return _0x3e2f73;
  };
  window._kopPrefetchAppendNext = function (_0x19df69, _0x286dda, _0x5bae1f, _0x2151e8, _0x5314b9) {
    var _0x26ac4b = window._kopPrefetchClear();
    try {
      if (!_0x4dc78e()) {
        return;
      }
      var _0x34bb3b = _0x527c65(_0x5314b9 && Array.isArray(_0x5314b9.playlist) ? _0x5314b9.playlist[_0x286dda - 1] : null);
      if (_0x34bb3b && _0x34bb3b === _0x3c551a) {
        return;
      }
      if (!_0x19df69 || typeof _0x19df69 !== "string" || !/^https?:/i.test(_0x19df69) && !_0x41c9ce(_0x19df69, _0x5314b9)) {
        return;
      }
      if (_0x2151e8 && (_0x2b9d2a(_0x2151e8) || _0x2151e8.plexStrmPointerUrl || _0x2151e8.plexStrmPointerName)) {
        return;
      }
      if (/\.strm($|\?)/i.test(_0x19df69) || /\.iso($|\?)/i.test(_0x19df69)) {
        return;
      }
      if (_0x5bae1f && /\.iso($|\?)/i.test(_0x5bae1f)) {
        return;
      }
      if (window._kopDiscActive) {
        return;
      }
      if (_0x5bae1f && /^https?:/i.test(_0x5bae1f)) {
        try {
          if (new URL(_0x19df69).origin !== new URL(_0x5bae1f).origin) {
            return;
          }
        } catch (_0x1f1270) {
          return;
        }
      }
      var _0x535950 = _0x3ee551;
      window._kopPrefetch = {
        generation: _0x535950,
        candidate: {
          url: _0x19df69,
          index: _0x286dda,
          entry: _0x2151e8 || null
        },
        url: null,
        sourceUrl: null,
        index: typeof _0x286dda === "number" ? _0x286dda : -1,
        playlistIndex: -1,
        leaseId: null,
        entry: _0x2151e8 || null,
        context: _0x5314b9 || null,
        currentUrl: _0x5bae1f || "",
        currentKey: _0x34bb3b,
        arming: false,
        armPromise: null,
        ready: Promise.resolve(_0x26ac4b).catch(function () {}),
        playSessionId: null,
        mediaSourceId: null,
        itemId: _0x2151e8 && _0x2151e8.embyId ? String(_0x2151e8.embyId) : null,
        clearing: false,
        adopted: false,
        adopting: false,
        budgetTimer: null,
        abortController: null,
        scheduledAt: Date.now()
      };
    } catch (_0x1f4a1a) {}
  };
  async function _0x156647(_0x50a95b, _0x3d0934, _0x5683ca, _0x450d95) {
    try {
      var _0x2f3ac1 = _0x50a95b && _0x50a95b.embyId ? String(_0x50a95b.embyId) : "";
      if (!_0x2f3ac1) {
        return [];
      }
      if (!_0x3d0934 || !_0x3d0934.serverUrl || !_0x5683ca || !window.EmbyCompat || typeof window.EmbyCompat.fetchItem !== "function") {
        return [];
      }
      var _0x3f40a2 = await window.EmbyCompat.fetchItem({
        url: _0x3d0934.serverUrl,
        accessToken: _0x5683ca,
        userId: _0x3d0934.userId || null,
        type: _0x3d0934.serverType || "emby"
      }, _0x2f3ac1, {
        Fields: "MediaSources"
      }, {
        signal: _0x450d95
      });
      if (_0x3f40a2 && String(_0x3f40a2.Id || "") === _0x2f3ac1 && Array.isArray(_0x3f40a2.MediaSources)) {
        return _0x3f40a2.MediaSources;
      } else {
        return [];
      }
    } catch (_0x2e44f6) {
      return [];
    }
  }
  window._kopPrefetchArm = function () {
    var _0x1afa68 = window._kopPrefetch;
    if (!_0x1afa68 || !_0x1afa68.candidate || _0x1afa68.url || _0x1afa68.arming) {
      return Promise.resolve(false);
    }
    _0x1afa68.arming = true;
    var _0x3043cd = _0x1afa68.generation;
    _0x1afa68.armPromise = async function () {
      await _0x1afa68.ready;
      if (window._kopPrefetch !== _0x1afa68 || _0x3ee551 !== _0x3043cd) {
        return false;
      }
      if (!_0x4dc78e()) {
        return false;
      }
      var _0x47cc05 = null;
      try {
        var _0x4e018e = await window.ipcRenderer.invoke("mpv-get-playlist-info");
        _0x47cc05 = _0x4e018e && _0x4e018e.success && _0x4e018e.playlistInfo || null;
      } catch (_0x1456b2) {
        _0x47cc05 = null;
      }
      if (window._kopPrefetch !== _0x1afa68 || _0x3ee551 !== _0x3043cd) {
        return false;
      }
      var _0x255ae4 = _0x47cc05 && Array.isArray(_0x47cc05.playlist) ? _0x47cc05.playlist : null;
      var _0x162ea5 = _0x47cc05 ? parseInt(_0x47cc05.currentIndex, 10) : NaN;
      var _0x32f106 = _0x527c65(_0x1afa68.entry);
      if (!_0x255ae4 || _0x162ea5 !== _0x1afa68.index - 1 || !_0x1afa68.currentKey || !_0x32f106 || _0x527c65(_0x255ae4[_0x162ea5]) !== _0x1afa68.currentKey || _0x527c65(_0x255ae4[_0x1afa68.index]) !== _0x32f106) {
        _0x1afa68.candidate = null;
        return false;
      }
      try {
        var _0x4adfa4 = /[?&]play[-_]?session[-_]?id=/i;
        var _0x42c3c5 = String(window._currentServerFlavor || window._currentServerCompatMode || "").toLowerCase();
        var _0x7e53db = String(_0x1afa68.candidate && _0x1afa68.candidate.url || "");
        if (_0x1afa68.currentUrl && _0x4adfa4.test(_0x1afa68.currentUrl) || /emos|emya/.test(_0x42c3c5) && /\/Videos\/[^/]+\/stream(\?|$)/i.test(_0x7e53db)) {
          _0x1afa68.candidate = null;
          return false;
        }
      } catch (_0x2992ed) {}
      var _0x353d70 = _0x1afa68.candidate.url;
      var _0x97ce98 = null;
      var _0x2f94d3 = _0x1afa68.entry || {};
      var _0xeb558b = _0x1afa68.context || {};
      var _0x5cad72 = _0xeb558b.token || _0xeb558b.accessToken || "";
      if (_0x2f94d3.embyId) {
        if (!_0xeb558b.serverUrl || !_0x5cad72 || !window.EmbyCompat || typeof window.EmbyCompat.resolvePlayback !== "function") {
          _0x1afa68.candidate = null;
          return false;
        }
        var _0x2ef3b7 = null;
        var _0x1a5ba9 = null;
        try {
          if (typeof AbortController !== "undefined") {
            _0x2ef3b7 = new AbortController();
            _0x1afa68.abortController = _0x2ef3b7;
            _0x1a5ba9 = setTimeout(function () {
              try {
                _0x2ef3b7.abort();
              } catch (_0x4000bc) {}
            }, _0x38f80e);
          }
        } catch (_0x741c26) {}
        try {
          _0x97ce98 = await window.EmbyCompat.resolvePlayback({
            url: _0xeb558b.serverUrl,
            accessToken: _0x5cad72
          }, _0x2f94d3.embyId, {
            signal: _0x2ef3b7 ? _0x2ef3b7.signal : typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(_0x38f80e) : undefined,
            versionIdentity: _0xeb558b && _0xeb558b.versionIdentity || undefined
          });
          _0x1afa68.playSessionId = _0x97ce98 && _0x97ce98.playSessionId || null;
          _0x1afa68.mediaSourceId = _0x97ce98 && _0x97ce98.mediaSourceId || String(_0x2f94d3.embyId);
          _0x1afa68.itemId = String(_0x2f94d3.embyId);
          _0x1afa68.mediaSources = await _0x156647(_0x2f94d3, _0xeb558b, _0x5cad72, _0x2ef3b7 ? _0x2ef3b7.signal : undefined);
        } catch (_0x1996b5) {
          _0x97ce98 = null;
        }
        if (_0x1a5ba9) {
          clearTimeout(_0x1a5ba9);
          _0x1a5ba9 = null;
        }
        if (_0x1afa68.abortController === _0x2ef3b7) {
          _0x1afa68.abortController = null;
        }
        if (!_0x97ce98 || !_0x97ce98.streamUrl) {
          _0x1afa68.candidate = null;
          await _0x54be35(_0x1afa68, "prefetch-resolve-failed");
          return false;
        }
        _0x353d70 = _0x97ce98.streamUrl;
      }
      var _0x527b38 = false;
      if (!_0x2f94d3.embyId && _0x2f94d3.cloudPath && (_0xeb558b.cloudType === "openlist" || _0xeb558b.cloudType === "cd2" || _0xeb558b.cloudType === "webdav") && !_0x2b9d2a(_0x2f94d3)) {
        var _0x1bae1f = null;
        try {
          _0x1bae1f = _0x50aee5(_0xeb558b, _0x2f94d3);
        } catch (_0x24ff0a) {
          _0x1bae1f = null;
        }
        if (!_0x1bae1f || !_0x1bae1f.cfg || !_0x1bae1f.cfg.url || typeof window.cloudResolvePlayableUrlResilient !== "function") {
          _0x1afa68.candidate = null;
          return false;
        }
        try {
          if (new URL(String(_0x353d70)).origin !== new URL(String(_0x1bae1f.cfg.url)).origin) {
            _0x1afa68.candidate = null;
            return false;
          }
        } catch (_0x447ad9) {
          _0x1afa68.candidate = null;
          return false;
        }
        try {
          var _0x4dc4f1 = await window.cloudResolvePlayableUrlResilient(_0x1bae1f.cloudType, _0x1bae1f.cfg, String(_0x2f94d3.cloudPath), {
            timeoutMs: _0x38f80e
          });
          _0x353d70 = _0x4dc4f1 && typeof _0x4dc4f1.url === "string" ? _0x4dc4f1.url : "";
        } catch (_0x59f958) {
          _0x353d70 = "";
        }
        if (!_0x353d70) {
          _0x1afa68.candidate = null;
          await _0x54be35(_0x1afa68, "prefetch-resolve-failed");
          return false;
        }
        _0x527b38 = true;
      }
      var _0x7da6a5 = !_0x2f94d3.embyId && _0x41c9ce(_0x353d70, _0xeb558b);
      var _0x4acd40 = _0x7da6a5 ? _0x353d70 : "";
      if (_0x7da6a5) {
        var _0x2c60ae = await _0x12b93a(_0x353d70);
        if (_0x2c60ae && (_0x2c60ae.error || _0x2c60ae.httpHeaders.length)) {
          _0x1afa68.candidate = null;
          return false;
        }
        if (_0x2c60ae) {
          _0x353d70 = _0x2c60ae.url;
        }
      }
      if (window._kopPrefetch !== _0x1afa68 || _0x3ee551 !== _0x3043cd) {
        return false;
      }
      var _0x460c74 = !_0x353d70 || !/^https?:/i.test(_0x353d70) && !_0x7da6a5;
      try {
        var _0x3859a0 = /[?&]play[-_]?session[-_]?id=/i;
        _0x460c74 = _0x460c74 || !!_0x97ce98 && !!_0x97ce98.isSessionUrl || _0x3859a0.test(_0x353d70) || _0x1afa68.currentUrl && _0x3859a0.test(_0x1afa68.currentUrl) && /\/Videos\/[^/]+\/stream(\?|$)/i.test(_0x353d70);
      } catch (_0x33ce4c) {
        _0x460c74 = true;
      }
      try {
        var _0x2fcded = String(window._currentServerFlavor || window._currentServerCompatMode || "").toLowerCase();
        if (/emos|emya/.test(_0x2fcded) && /\/Videos\/[^/]+\/stream(\?|$)/i.test(_0x353d70)) {
          _0x460c74 = true;
        }
      } catch (_0x340a3d) {}
      if (!_0x527b38 && _0x1afa68.currentUrl && /^https?:/i.test(_0x1afa68.currentUrl)) {
        try {
          if (new URL(_0x353d70).origin !== new URL(_0x1afa68.currentUrl).origin) {
            _0x460c74 = true;
          }
        } catch (_0x5e9936) {
          _0x460c74 = true;
        }
      }
      if (_0x460c74) {
        _0x1afa68.candidate = null;
        await _0x54be35(_0x1afa68, "prefetch-blocked");
        return false;
      }
      var _0xfcf83e;
      try {
        var _0x5b0baf = _0x97ce98 && _0x97ce98.mediaTransport ? {
          mediaTransport: _0x97ce98.mediaTransport,
          httpHeaders: _0x5cad72 ? await window.__pwEmbyMpvHeaders(_0x5cad72) : undefined
        } : {};
        _0xfcf83e = await window.ipcRenderer.invoke("mpv-append-media", _0x353d70, _0x5b0baf);
      } catch (_0x464935) {
        _0xfcf83e = {
          success: false
        };
      }
      if (_0xfcf83e && _0xfcf83e.success === false) {
        _0x1afa68.candidate = null;
        await _0x54be35(_0x1afa68, "prefetch-append-failed");
        return false;
      }
      _0x1afa68.url = _0xfcf83e && _0xfcf83e.playUrl || _0x353d70;
      _0x1afa68.sourceUrl = _0x4acd40 || _0x353d70;
      _0x1afa68.playlistIndex = _0xfcf83e && typeof _0xfcf83e.playlistIndex === "number" ? _0xfcf83e.playlistIndex : -1;
      _0x1afa68.leaseId = _0xfcf83e && _0xfcf83e.leaseId || null;
      _0x1afa68.index = typeof _0x1afa68.candidate.index === "number" ? _0x1afa68.candidate.index : -1;
      if (window._kopPrefetch !== _0x1afa68 || _0x3ee551 !== _0x3043cd) {
        return false;
      }
      await _0xdb7682(true);
      if (window._kopPrefetch !== _0x1afa68 || _0x3ee551 !== _0x3043cd) {
        await _0xdb7682(false);
        return false;
      }
      _0x1afa68.budgetTimer = setTimeout(function () {
        if (window._kopPrefetch === _0x1afa68) {
          _0x1afa68.budgetTimer = null;
          _0xdb7682(false);
        }
      }, _0x2c67d8);
      return true;
    }().catch(function () {
      return false;
    }).finally(function () {
      _0x1afa68.arming = false;
    });
    return _0x1afa68.armPromise;
  };
  if (window.ipcRenderer && typeof window.ipcRenderer.on === "function") {
    window.ipcRenderer.on("mpv-progress-update", function (_0x3dbff4, _0x3950e0) {
      try {
        var _0x77227b = window._kopPrefetch;
        if (!_0x77227b || !_0x77227b.candidate || _0x77227b.url || _0x77227b.arming) {
          return;
        }
        var _0x1b0c0c = Number(_0x3950e0 && _0x3950e0.position);
        var _0x332dd0 = Number(_0x3950e0 && _0x3950e0.duration);
        if (!isFinite(_0x1b0c0c) || !isFinite(_0x332dd0) || _0x332dd0 < 30 || _0x1b0c0c < 5) {
          return;
        }
        if (_0x3950e0 && _0x3950e0.paused === true) {
          return;
        }
        if (Date.now() - Number(_0x77227b.scheduledAt || 0) < 2000) {
          return;
        }
        var _0x2d453b = _0x332dd0 - _0x1b0c0c;
        if (_0x2d453b >= 0 && _0x2d453b <= _0x151df0) {
          window._kopPrefetchArm();
        }
      } catch (_0x3a2548) {}
    });
  }
  window._kopPrefetchRebuild = function (_0xf56efa, _0x488afa) {
    try {
      var _0x268097 = _0xf56efa && _0xf56efa.playlist;
      if (!Array.isArray(_0x268097) || _0x488afa == null || _0x488afa < 0 || _0x488afa >= _0x268097.length - 1) {
        window._kopPrefetchClear();
        return;
      }
      var _0x21f0f7 = _0x268097[_0x488afa + 1] || {};
      var _0x46e464 = _0x268097[_0x488afa] || {};
      window._kopPrefetchAppendNext(_0x21f0f7.url || "", _0x488afa + 1, _0x46e464.url || "", _0x21f0f7, _0xf56efa || null);
    } catch (_0x48bc9b) {}
  };
  window._kopPrefetchEndSession = function () {
    _0x3c551a = "";
    return window._kopPrefetchClear();
  };
  if (window.ipcRenderer && typeof window.ipcRenderer.on === "function") {
    window.ipcRenderer.on("kop-next-ep-auto-suppressed", function (_0x334491, _0x7f129f) {
      try {
        if (!_0x7f129f || _0x7f129f.suppressed !== true) {
          _0x3c551a = "";
          return;
        }
        var _0x45df42 = _0x527c65(_0x7f129f.entry);
        if (!_0x45df42) {
          return;
        }
        _0x3c551a = _0x45df42;
        var _0x36bad3 = window._kopPrefetch;
        if (_0x36bad3 && _0x36bad3.currentKey === _0x45df42 && _0x360a7e(_0x36bad3)) {
          Promise.resolve(window._kopPrefetchClear()).catch(function () {});
        }
      } catch (_0x497059) {}
    });
  }
  const _0x4f9f00 = {
    installed: false,
    installing: null,
    unlisteners: [],
    terminal: new Map(),
    waiters: new Map()
  };
  const _0x25fee2 = 100000;
  function _0x3822be(_0x11b66a) {
    const _0x41b55d = Number(_0x11b66a);
    if (Number.isSafeInteger(_0x41b55d) && _0x41b55d > 0) {
      return _0x41b55d;
    } else {
      return 0;
    }
  }
  function _0x2f63f2(_0x1b1f94) {
    const _0xcfe963 = _0x3822be(_0x1b1f94 && _0x1b1f94.loadSeq);
    const _0x204777 = _0x1b1f94 && typeof _0x1b1f94.state === "string" ? _0x1b1f94.state : "";
    if (!_0xcfe963 || !/^(confirmed|failed|closed|superseded)$/.test(_0x204777)) {
      return false;
    }
    const _0x53114e = {
      loadSeq: _0xcfe963,
      state: _0x204777,
      reason: _0x1b1f94 && _0x1b1f94.reason ? String(_0x1b1f94.reason) : "",
      error: _0x1b1f94 && _0x1b1f94.error ? String(_0x1b1f94.error) : "",
      at: Date.now()
    };
    _0x4f9f00.terminal.set(_0xcfe963, _0x53114e);
    while (_0x4f9f00.terminal.size > 64) {
      const _0x390a4a = _0x4f9f00.terminal.keys().next();
      if (_0x390a4a.done) {
        break;
      }
      _0x4f9f00.terminal.delete(_0x390a4a.value);
    }
    setTimeout(function () {
      if (_0x4f9f00.terminal.get(_0xcfe963) === _0x53114e) {
        _0x4f9f00.terminal.delete(_0xcfe963);
      }
    }, 180000);
    const _0x4581a6 = _0x4f9f00.waiters.get(_0xcfe963) || [];
    _0x4f9f00.waiters.delete(_0xcfe963);
    _0x4581a6.forEach(function (_0x2bfd1c) {
      try {
        clearTimeout(_0x2bfd1c.timer);
      } catch (_0x5bfefc) {}
      try {
        _0x2bfd1c.resolve(_0x53114e);
      } catch (_0x3691e4) {}
    });
    return true;
  }
  function _0x4b3d08(_0x3010e0, _0x13433d, _0x37be24) {
    Array.from(_0x4f9f00.waiters.keys()).forEach(function (_0x474fcb) {
      _0x2f63f2({
        loadSeq: _0x474fcb,
        state: _0x3010e0,
        reason: _0x13433d || _0x3010e0,
        error: _0x37be24 || ""
      });
    });
  }
  function _0x199291(_0x34c0dc) {
    if (_0x4f9f00.installed) {
      return Promise.resolve(true);
    }
    if (_0x4f9f00.installing) {
      return _0x4f9f00.installing;
    }
    const _0x1180c7 = {
      "mpv-load-state": function (_0x23bb21) {
        _0x2f63f2(_0x23bb21 || {});
      },
      "mpv-load-failed": function (_0x4b4d14) {
        const _0x1d5314 = _0x4b4d14 || {};
        try {
          if (typeof window.polarisHandleProGate === "function") {
            window.polarisHandleProGate(_0x1d5314.error);
          }
        } catch (_0xdbeb2f) {}
        if (!_0x2f63f2({
          loadSeq: _0x1d5314.loadSeq,
          state: "failed",
          reason: "source-error",
          error: _0x1d5314.error || "媒体源加载失败"
        })) {
          _0x4b3d08("failed", "source-error", _0x1d5314.error || "媒体源加载失败");
        }
      },
      "mpv-closed-normal": function () {
        _0x4b3d08("closed", "closed-during-load", "播放器已关闭");
      },
      "mpv-event": function (_0x225d4) {
        if (_0x225d4 && _0x225d4.type === "exit") {
          _0x4b3d08("closed", "closed-during-load", "播放器进程已退出");
        }
      }
    };
    const _0x71e263 = Object.keys(_0x1180c7);
    const _0x3914c3 = window.__TAURI__ && window.__TAURI__.event && typeof window.__TAURI__.event.listen === "function" ? window.__TAURI__.event.listen.bind(window.__TAURI__.event) : null;
    const _0x1facf9 = !!window.__TAURI__ || !!window.__TAURI_INTERNALS__;
    if (_0x3914c3) {
      _0x4f9f00.installing = Promise.allSettled(_0x71e263.map(function (_0x135606) {
        return _0x3914c3(_0x135606, function (_0x1a3d42) {
          try {
            _0x1180c7[_0x135606](_0x1a3d42 && _0x1a3d42.payload);
          } catch (_0x816bec) {}
        });
      })).then(function (_0xc6ef94) {
        const _0x889572 = _0xc6ef94.every(function (_0x1f2590) {
          return _0x1f2590.status === "fulfilled";
        });
        if (!_0x889572) {
          _0xc6ef94.forEach(function (_0x454c64) {
            if (_0x454c64.status === "fulfilled" && typeof _0x454c64.value === "function") {
              try {
                _0x454c64.value();
              } catch (_0x183ae6) {}
            }
          });
          _0x4f9f00.installing = null;
          return false;
        }
        _0x4f9f00.unlisteners = _0xc6ef94.map(function (_0x45b71a) {
          return _0x45b71a.value;
        });
        _0x4f9f00.installed = true;
        return true;
      }).catch(function () {
        _0x4f9f00.installing = null;
        return false;
      });
      return _0x4f9f00.installing;
    }
    if (_0x1facf9) {
      return Promise.resolve(false);
    }
    try {
      if (!_0x34c0dc || typeof _0x34c0dc.on !== "function") {
        return Promise.resolve(false);
      }
      _0x71e263.forEach(function (_0x4a640e) {
        _0x34c0dc.on(_0x4a640e, function (_0x5e314b, _0x11f953) {
          _0x1180c7[_0x4a640e](_0x11f953);
        });
      });
      _0x4f9f00.installed = true;
      _0x4f9f00.installing = Promise.resolve(true);
      return _0x4f9f00.installing;
    } catch (_0x1bd53b) {
      _0x4f9f00.installed = false;
      _0x4f9f00.installing = null;
      return Promise.resolve(false);
    }
  }
  function _0x318f8d(_0xd948bd, _0x2c3406) {
    const _0xd4fd57 = _0x3822be(_0xd948bd);
    if (!_0xd4fd57) {
      return Promise.resolve({
        state: "failed",
        reason: "invalid-load-seq",
        error: "MPV 加载序号无效"
      });
    }
    const _0x1922a0 = _0x4f9f00.terminal.get(_0xd4fd57);
    if (_0x1922a0) {
      return Promise.resolve(_0x1922a0);
    }
    return new Promise(function (_0x10da5f) {
      const _0x310d12 = {
        resolve: _0x10da5f,
        timer: null
      };
      const _0x17b20a = _0x4f9f00.waiters.get(_0xd4fd57) || [];
      _0x17b20a.push(_0x310d12);
      _0x4f9f00.waiters.set(_0xd4fd57, _0x17b20a);
      _0x310d12.timer = setTimeout(function () {
        const _0xbb75c0 = _0x4f9f00.waiters.get(_0xd4fd57) || [];
        const _0x161bec = _0xbb75c0.filter(function (_0x2ab38d) {
          return _0x2ab38d !== _0x310d12;
        });
        if (_0x161bec.length) {
          _0x4f9f00.waiters.set(_0xd4fd57, _0x161bec);
        } else {
          _0x4f9f00.waiters.delete(_0xd4fd57);
        }
        _0x10da5f({
          loadSeq: _0xd4fd57,
          state: "failed",
          reason: "load-confirmation-timeout",
          error: "MPV 长时间未确认媒体已加载"
        });
      }, _0x2c3406);
    });
  }
  async function _0x41d245(_0x3e46b7, _0x24b9fd, _0x36a88b) {
    if (!_0x24b9fd || _0x24b9fd.success !== true) {
      return _0x24b9fd;
    }
    if (!_0x24b9fd.loadState) {
      return _0x24b9fd;
    }
    if (_0x24b9fd.loadState === "confirmed" || _0x24b9fd.confirmed === true) {
      return _0x24b9fd;
    }
    if (_0x24b9fd.loadState !== "pending") {
      return Object.assign({}, _0x24b9fd, {
        success: false,
        reason: "invalid-load-state",
        error: "MPV 返回了无效加载状态"
      });
    }
    if (!_0x36a88b) {
      return Object.assign({}, _0x24b9fd, {
        success: false,
        reason: "load-event-bridge-unavailable",
        error: "MPV 加载确认事件桥不可用"
      });
    }
    const _0x3fdc10 = await _0x318f8d(_0x24b9fd.loadSeq, _0x25fee2);
    if (_0x3fdc10 && _0x3fdc10.state === "confirmed") {
      return Object.assign({}, _0x24b9fd, {
        success: true,
        loadState: "confirmed",
        confirmed: true
      });
    }
    const _0x1d0dfd = !!_0x3fdc10 && _0x3fdc10.reason === "load-confirmation-timeout";
    if (_0x1d0dfd) {
      try {
        await Promise.race([_0x3e46b7("mpv-close"), new Promise(function (_0x277e72) {
          setTimeout(_0x277e72, 5000);
        })]);
      } catch (_0x4fd729) {}
    }
    return Object.assign({}, _0x24b9fd, {
      success: false,
      loadState: _0x3fdc10 && _0x3fdc10.state ? _0x3fdc10.state : "failed",
      confirmed: false,
      reason: _0x3fdc10 && _0x3fdc10.reason ? _0x3fdc10.reason : "load-failed",
      error: _0x1d0dfd ? "长时间无法打开，已关闭播放器" : _0x3fdc10 && _0x3fdc10.error ? _0x3fdc10.error : "MPV 未能确认媒体已加载"
    });
  }
  function _0x5ee156(_0x195305) {
    try {
      var _0x56467e = String(_0x195305 || "").trim();
      var _0x589273 = _0x56467e;
      if (/^https?:\/\//i.test(_0x56467e)) {
        _0x589273 = decodeURIComponent(new URL(_0x56467e).pathname);
      }
      return /\.strm$/i.test(_0x589273.replace(/[?#].*$/, ""));
    } catch (_0x304d94) {
      return false;
    }
  }
  async function _0x12b93a(_0x75bc23) {
    if (typeof _0x75bc23 !== "string" || !_0x75bc23) {
      return null;
    }
    const _0x31bb6b = window.PolarisMountBinding;
    if (!_0x31bb6b || typeof _0x31bb6b.resolveLocalPath !== "function") {
      return null;
    }
    let _0x293de9 = null;
    try {
      _0x293de9 = _0x31bb6b.resolveLocalPath(_0x75bc23);
    } catch (_0x2de5bb) {
      _0x293de9 = null;
    }
    if (!_0x293de9 || !_0x293de9.cloudType || !_0x293de9.remotePath || !_0x293de9.cfg) {
      return null;
    }
    if (typeof window.cloudResolvePlayableUrlResilient !== "function") {
      return {
        error: "挂载盘加速解析器尚未就绪"
      };
    }
    try {
      const _0x953b41 = await window.cloudResolvePlayableUrlResilient(_0x293de9.cloudType, _0x293de9.cfg, _0x293de9.remotePath, {
        authToken: null,
        allowLogin: true,
        mode: "quickThenDeep"
      });
      const _0x338ee5 = _0x953b41 && typeof _0x953b41.url === "string" ? _0x953b41.url : "";
      if (!_0x338ee5) {
        return {
          error: "挂载盘加速未取得播放地址(" + _0x293de9.cloudType + " " + _0x293de9.remotePath + ")"
        };
      }
      const _0x3eb4c4 = _0x953b41 && Array.isArray(_0x953b41.httpHeaders) ? _0x953b41.httpHeaders.filter(function (_0x1ffc9a) {
        return typeof _0x1ffc9a === "string" && _0x1ffc9a.includes(":");
      }) : [];
      try {
        console.log("[挂载盘加速] " + _0x75bc23 + " → " + _0x293de9.cloudType + " " + _0x293de9.remotePath);
      } catch (_0x4186db) {}
      return {
        url: _0x338ee5,
        httpHeaders: _0x3eb4c4
      };
    } catch (_0x57862d) {
      return {
        error: "挂载盘加速解析失败: " + (_0x57862d && _0x57862d.message || String(_0x57862d))
      };
    }
  }
  function _0x4b8d30(_0x27230f) {
    const _0x19e2e2 = String(_0x27230f || "");
    let _0x490697 = _0x19e2e2.slice(_0x19e2e2.lastIndexOf("\\") + 1);
    _0x490697 = _0x490697.slice(_0x490697.lastIndexOf(":") + 1);
    _0x490697 = _0x490697.slice(_0x490697.lastIndexOf("/") + 1);
    const _0x52cfba = _0x490697.lastIndexOf(".");
    const _0x105ab0 = /^\.*/.exec(_0x490697)[0].length;
    const _0x5df9a3 = _0x52cfba >= _0x105ab0 && _0x52cfba < _0x490697.length - 1 ? _0x19e2e2.slice(0, _0x19e2e2.length - _0x490697.length + _0x52cfba) : "";
    const _0x124aad = (_0x5df9a3 || _0x19e2e2).replace(/^[ \f\n\r\t\v]+|[ \f\n\r\t\v]+$/g, "");
    if (_0x124aad.length < 2) {
      return "";
    }
    const _0x555c77 = function (_0x2c45c1) {
      return _0x2c45c1 >= "a" && _0x2c45c1 <= "z" || _0x2c45c1 >= "A" && _0x2c45c1 <= "Z";
    };
    let _0x1c3196 = _0x124aad.length - 1;
    let _0x1cdee0 = 0;
    let _0x43e26a = 0;
    let _0x3bc913 = ".";
    if (_0x124aad[_0x1c3196] === ")") {
      _0x3bc913 = "(";
      _0x1c3196--;
    }
    if (_0x124aad[_0x1c3196] === "]") {
      _0x3bc913 = "[";
      _0x1c3196--;
    }
    while (true) {
      while (_0x1c3196 >= 0 && _0x555c77(_0x124aad[_0x1c3196])) {
        _0x1cdee0++;
        _0x1c3196--;
      }
      if (_0x1c3196 >= 0 && _0x1cdee0 >= 2 && _0x124aad[_0x1c3196] === _0x3bc913 && /^(sdh|hi|cc|forced|default)$/i.test(_0x124aad.slice(_0x1c3196 + 1, _0x1c3196 + 1 + _0x1cdee0))) {
        _0x1cdee0 = 0;
        _0x1c3196 -= _0x3bc913 !== "." ? 2 : 1;
        continue;
      }
      if (_0x1cdee0 < _0x43e26a + 1 || _0x1cdee0 > _0x43e26a + 8) {
        return "";
      }
      if (_0x1c3196 >= 0 && _0x124aad[_0x1c3196] === "-") {
        _0x1cdee0++;
        _0x1c3196--;
        _0x43e26a = _0x1cdee0;
      } else {
        break;
      }
    }
    if (_0x1cdee0 < _0x43e26a + 2 || _0x1cdee0 > _0x43e26a + 3 || _0x1c3196 <= 0 || _0x124aad[_0x1c3196] !== _0x3bc913) {
      return "";
    }
    return _0x124aad.slice(_0x1c3196 + 1, _0x1c3196 + 1 + _0x1cdee0);
  }
  async function _0x3e3061(_0x5db2c3) {
    const _0x4f3f44 = typeof _0x5db2c3.subtitleFile === "string" ? _0x5db2c3.subtitleFile : "";
    const _0x161a9d = Array.isArray(_0x5db2c3.subtitleInfos) ? _0x5db2c3.subtitleInfos : [];
    const _0x3fff50 = function (_0x567e21) {
      if (_0x567e21 && typeof _0x567e21.url === "string") {
        return _0x567e21.url;
      } else {
        return "";
      }
    };
    const _0x5b82a3 = function (_0x45c33f) {
      const _0x1d30f4 = /\.([^.\\/:]+)$/.exec(_0x45c33f);
      if (_0x1d30f4) {
        return _0x1d30f4[1].toLowerCase();
      } else {
        return "";
      }
    };
    const _0x3a0bd5 = function (_0x6d362b) {
      return _0x6d362b.replace(/\.[^.\\/:]+$/, "").toLowerCase();
    };
    const _0x1601df = [_0x4f3f44].concat(_0x161a9d.map(_0x3fff50)).filter(Boolean);
    const _0x1b6cd5 = new Set(_0x1601df.filter(function (_0x3c8fea) {
      return _0x5b82a3(_0x3c8fea) === "idx";
    }).map(_0x3a0bd5));
    const _0x476066 = new Map();
    const _0x3e5771 = _0x1601df.filter(function (_0x1643e1, _0x3c093f) {
      const _0x263c59 = _0x5b82a3(_0x1643e1);
      return _0x1601df.indexOf(_0x1643e1) === _0x3c093f && _0x263c59 !== "idx" && (_0x263c59 !== "sub" || !_0x1b6cd5.has(_0x3a0bd5(_0x1643e1)));
    });
    const _0x4abd83 = await Promise.all(_0x3e5771.map(function (_0x1ec599) {
      return _0x12b93a(_0x1ec599);
    }));
    _0x3e5771.forEach(function (_0x3aa659, _0x42318c) {
      const _0x540538 = _0x4abd83[_0x42318c];
      if (!_0x540538) {
        return;
      }
      if (_0x540538.error) {
        try {
          console.warn("[挂载盘加速] 字幕不注入: " + _0x540538.error);
        } catch (_0x2240b7) {}
      }
      _0x476066.set(_0x3aa659, _0x540538.error ? "" : _0x540538.url);
    });
    if (!_0x476066.size) {
      return _0x5db2c3;
    }
    const _0x4958be = function (_0x9ae634, _0x3b3446) {
      return Object.assign({}, _0x3b3446, {
        url: _0x476066.get(_0x9ae634),
        codec: _0x5b82a3(_0x9ae634),
        language: _0x4b8d30(_0x9ae634)
      });
    };
    const _0x5ab19c = Object.assign({}, _0x5db2c3);
    const _0xc168c7 = [];
    if (_0x476066.has(_0x4f3f44)) {
      delete _0x5ab19c.subtitleFile;
      if (_0x476066.get(_0x4f3f44)) {
        _0x5ab19c.subtitleFile = _0x476066.get(_0x4f3f44);
        _0xc168c7.push(_0x4958be(_0x4f3f44, {
          displayTitle: _0x4f3f44.slice(Math.max(_0x4f3f44.lastIndexOf("\\"), _0x4f3f44.lastIndexOf("/")) + 1)
        }));
      }
    }
    for (const _0x222b63 of _0x161a9d) {
      const _0x2a949a = _0x3fff50(_0x222b63);
      if (!_0x476066.has(_0x2a949a)) {
        _0xc168c7.push(_0x222b63);
      } else if (_0x476066.get(_0x2a949a) && _0x2a949a !== _0x4f3f44) {
        _0xc168c7.push(_0x4958be(_0x2a949a, _0x222b63));
      }
    }
    _0x5ab19c.subtitleInfos = _0xc168c7;
    return _0x5ab19c;
  }
  window.polarisInstallMpvIpcGuard = function () {
    const _0x2d36de = _0x5a297c();
    if (!_0x2d36de || typeof _0x2d36de.invoke !== "function" || _0x2d36de.__polarisMpvIpcGuardInstalled) {
      return false;
    }
    const _0x4f97a1 = _0x2d36de.invoke.bind(_0x2d36de);
    const _0x2cc596 = _0x199291(_0x2d36de);
    _0x2d36de.__polarisMpvIpcGuardInstalled = true;
    window.__polarisRawMpvInvoke = _0x4f97a1;
    _0x2d36de.invoke = async function (_0x24e874, ..._0x3fec8b) {
      if (_0x24e874 === "mpv-start") {
        if (_0x5ee156(_0x3fec8b && _0x3fec8b[0])) {
          return {
            success: false,
            reason: "unresolved-strm",
            error: "STRM 指针尚未经过统一解析器"
          };
        }
        const _0x393977 = await _0x12b93a(_0x3fec8b && _0x3fec8b[0]);
        if (_0x393977) {
          if (_0x393977.error) {
            return {
              success: false,
              reason: "mount-binding-resolve-failed",
              error: _0x393977.error
            };
          }
          _0x3fec8b[0] = _0x393977.url;
          const _0x51e233 = Object.assign({}, _0x3fec8b[1] && typeof _0x3fec8b[1] === "object" && !Array.isArray(_0x3fec8b[1]) ? _0x3fec8b[1] : {});
          if (_0x393977.httpHeaders.length && (!Array.isArray(_0x51e233.httpHeaders) || !_0x51e233.httpHeaders.length)) {
            _0x51e233.httpHeaders = _0x393977.httpHeaders.slice();
          }
          _0x3fec8b[1] = await _0x3e3061(_0x51e233);
        }
        _0x4b3d08("superseded", "superseded", "已被更新的播放请求顶替");
        try {
          window.__kopMpvStartIntentAt = Date.now();
        } catch (_0x38b13d) {}
        try {
          var _0x3010ce = _0x3fec8b && _0x3fec8b[1];
          window._kopDiscActive = !!_0x3010ce && (_0x3010ce.discImage === "iso" || !!_0x3010ce.blurayIso || !!_0x3010ce.dvdIso);
        } catch (_0x218633) {}
        try {
          if (window.polarisPrepareMpvLaunch) {
            await window.polarisPrepareMpvLaunch("mpv_pro_effects");
          }
        } catch (_0x7161bb) {}
        const _0x1e6b92 = await _0x2cc596;
        const _0x3d255a = await _0x4f97a1(_0x24e874, ..._0x3fec8b);
        return await _0x41d245(_0x4f97a1, _0x3d255a, _0x1e6b92);
      }
      if (_0x24e874 === "mpv-load-file") {
        if (_0x5ee156(_0x3fec8b && _0x3fec8b[0])) {
          return {
            success: false,
            reason: "unresolved-strm",
            error: "STRM 指针尚未经过统一解析器"
          };
        }
        _0x4b3d08("superseded", "superseded", "已被更新的播放请求顶替");
        try {
          window.__kopMpvStartIntentAt = Date.now();
        } catch (_0x39e24e) {}
        const _0x3065f5 = await _0x2cc596;
        const _0x25a4fb = await _0x4f97a1(_0x24e874, ..._0x3fec8b);
        return await _0x41d245(_0x4f97a1, _0x25a4fb, _0x3065f5);
      }
      if (_0x24e874 === "mpv-command" && String(_0x3fec8b && _0x3fec8b[0] || "").toLowerCase() === "loadfile" && _0x5ee156(_0x3fec8b && _0x3fec8b[1])) {
        return {
          success: false,
          reason: "unresolved-strm",
          error: "STRM 指针尚未经过统一解析器"
        };
      }
      if (_0x24e874 === "mpv-inject-subtitles" && _0x3fec8b && _0x3fec8b[0] && typeof _0x3fec8b[0] === "object" && !Array.isArray(_0x3fec8b[0])) {
        _0x3fec8b[0] = await _0x3e3061(_0x3fec8b[0]);
      }
      if (_0x24e874 === "mpv-set-playlist-info" && !window.__polarisMpvPlaylistGuardBusy) {
        const _0x8730b7 = _0x3fec8b && _0x3fec8b[0];
        if (_0x8730b7 && typeof _0x8730b7 === "object") {
          window.__polarisMpvPlaylistGuardBusy = true;
          try {
            if (window.polarisApplyPlaylistLogo) {
              try {
                window.polarisApplyPlaylistLogo(_0x8730b7).catch(function () {});
              } catch (_0x5028c2) {}
            }
            _0x3fec8b[0] = window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x8730b7) : _0x8730b7;
          } catch (_0x4d6712) {} finally {
            window.__polarisMpvPlaylistGuardBusy = false;
          }
        }
      }
      return await _0x4f97a1(_0x24e874, ..._0x3fec8b);
    };
    return true;
  };
  window.polarisInstallMpvIpcGuard();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => window.polarisInstallMpvIpcGuard(), {
      once: true
    });
  }
  const _0x249019 = (() => {
    const _0x1ac1f7 = {
      verified: false,
      licenseType: null,
      expireAt: null,
      lastVerified: null,
      serverSignature: null,
      offlineValid: false
    };
    const _0x2bd84a = {
      warningDays: [30, 14, 7, 3, 1],
      criticalDays: 3,
      lastReminder: 0,
      reminderInterval: 86400000
    };
    const _0x57937c = {
      PERMANENT: "permanent",
      SUBSCRIPTION: "subscription",
      TRIAL: "trial",
      NONE: "none"
    };
    async function _0x84678c() {
      try {
        const _0x5225b3 = await _0x1546b3.getId();
        const _0x352e4d = Date.now();
        if (window.electronAPI && window.electronAPI.license && window.electronAPI.license.verify) {
          const _0x335b80 = await window.electronAPI.license.verify({
            forceOnline: true
          });
          const _0x653d43 = _0x335b80 && _0x335b80.success ? _0x335b80.result : null;
          if (_0x653d43 && _0x653d43.valid) {
            _0x1ac1f7.verified = true;
            _0x1ac1f7.licenseType = _0x653d43.type || _0x57937c.SUBSCRIPTION;
            _0x1ac1f7.expireAt = _0x653d43.expireAt;
            _0x1ac1f7.lastVerified = Date.now();
            _0x1ac1f7.serverSignature = _0x653d43.signature;
            _0x1ac1f7.offlineValid = true;
            _0x40d5f0();
            return {
              success: true,
              license: _0x1ac1f7
            };
          }
        }
        const _0xaccf25 = {
          device_id: _0x5225b3,
          timestamp: _0x352e4d,
          client_version: window.CINEMA_VERSION || "v1.0.0"
        };
        let _0x2aa97f = null;
        if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.secureApiCall) {
          _0x2aa97f = await window.electronAPI.proGuard.secureApiCall("/api/license/verify", "POST", _0xaccf25, null);
        } else {
          const _0x24bef4 = await fetch(_0x2aac7d + "/api/license/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(_0xaccf25)
          });
          _0x2aa97f = _0x24bef4.ok ? await _0x24bef4.json() : null;
        }
        if (_0x2aa97f && _0x2aa97f.valid) {
          _0x1ac1f7.verified = true;
          _0x1ac1f7.licenseType = _0x2aa97f.license_type || _0x57937c.SUBSCRIPTION;
          _0x1ac1f7.expireAt = _0x2aa97f.expire_at;
          _0x1ac1f7.lastVerified = Date.now();
          _0x1ac1f7.serverSignature = _0x2aa97f.signature;
          _0x55e3ce();
          _0x40d5f0();
          return {
            success: true,
            license: _0x1ac1f7
          };
        }
        return {
          success: false,
          reason: "verification_failed"
        };
      } catch (_0x296098) {
        console.warn("[LicenseAdapter] 服务器验证失败:", _0x296098.message);
        const _0x5ee578 = _0x38b5e2();
        if (_0x5ee578 && _0x5ee578.offlineValid) {
          const _0x5692ab = 604800000;
          if (Date.now() - _0x5ee578.lastVerified < _0x5692ab) {
            Object.assign(_0x1ac1f7, _0x5ee578);
            return {
              success: true,
              license: _0x1ac1f7,
              offline: true
            };
          }
        }
        return {
          success: false,
          reason: "network_error",
          offline: true
        };
      }
    }
    function _0x55e3ce() {
      try {
        localStorage.setItem("cinema_license_cache", JSON.stringify({
          ..._0x1ac1f7,
          cachedAt: Date.now()
        }));
      } catch (_0x515236) {}
    }
    function _0x38b5e2() {
      try {
        const _0x11db20 = localStorage.getItem("cinema_license_cache");
        if (_0x11db20) {
          return JSON.parse(_0x11db20);
        } else {
          return null;
        }
      } catch (_0x39b649) {
        return null;
      }
    }
    function _0x40d5f0() {
      if (_0x1ac1f7.licenseType === _0x57937c.PERMANENT) {
        return;
      }
      if (!_0x1ac1f7.expireAt) {
        return;
      }
      const _0x1d7148 = Date.now();
      const _0x226283 = _0x1ac1f7.expireAt;
      const _0xa90b2 = Math.ceil((_0x226283 - _0x1d7148) / 86400000);
      if (_0xa90b2 <= 0) {
        _0x2b66e0("expired", 0);
        return;
      }
      const _0x2e0421 = _0x2bd84a.warningDays.includes(_0xa90b2);
      if (_0x2e0421 && _0x1d7148 - _0x2bd84a.lastReminder > _0x2bd84a.reminderInterval) {
        _0x2bd84a.lastReminder = _0x1d7148;
        if (_0xa90b2 <= _0x2bd84a.criticalDays) {
          _0x2b66e0("critical", _0xa90b2);
        } else {
          _0x2b66e0("warning", _0xa90b2);
        }
      }
    }
    function _0x2b66e0(_0x3104e7, _0xb4495c) {
      const _0x3097e7 = {
        expired: {
          title: "会员已到期",
          text: "您的会员服务已到期，部分功能将受到限制。",
          icon: "⏰",
          action: "立即续费"
        },
        critical: {
          title: "会员即将到期",
          text: "您的会员服务将在 " + _0xb4495c + " 天后到期，请及时续费以免影响使用。",
          icon: "⚠️",
          action: "立即续费"
        },
        warning: {
          title: "会员到期提醒",
          text: "您的会员服务将在 " + _0xb4495c + " 天后到期。",
          icon: "📅",
          action: "续费"
        }
      };
      const _0x3e6e8d = _0x3097e7[_0x3104e7] || _0x3097e7.warning;
      if (typeof _0x2f55c8 === "function") {
        _0x2f55c8(_0x3e6e8d.title + ": " + _0x3e6e8d.text, _0x3e6e8d.icon);
      }
      window.dispatchEvent(new CustomEvent("license-expiration-reminder", {
        detail: {
          type: _0x3104e7,
          daysRemaining: _0xb4495c,
          expireAt: _0x1ac1f7.expireAt,
          ..._0x3e6e8d
        }
      }));
      if (window.SecurityStatusUI && _0x3104e7 === "expired") {
        window.SecurityStatusUI.showPlaybackPermission(false, "会员已到期");
      }
      console.log("[LicenseAdapter] 到期提醒: " + _0x3104e7 + ", 剩余" + _0xb4495c + "天");
    }
    function _0x4a9326() {
      if (_0x1ac1f7.licenseType === _0x57937c.PERMANENT) {
        return Infinity;
      }
      if (!_0x1ac1f7.expireAt) {
        return 0;
      }
      const _0x429a9d = _0x1ac1f7.expireAt - Date.now();
      return Math.max(0, Math.ceil(_0x429a9d / 86400000));
    }
    function _0x3ce73() {
      return {
        ..._0x1ac1f7,
        daysRemaining: _0x4a9326(),
        isValid: _0x1ac1f7.verified && (_0x1ac1f7.licenseType === _0x57937c.PERMANENT || _0x4a9326() > 0)
      };
    }
    async function _0x531899() {
      const _0x3764be = _0x38b5e2();
      if (_0x3764be) {
        Object.assign(_0x1ac1f7, _0x3764be);
      }
      _0x84678c().then(_0x31e041 => {
        if (_0x31e041.success) {
          console.log("[LicenseAdapter] 许可证验证成功:", _0x31e041.license.licenseType);
        } else {
          console.warn("[LicenseAdapter] 许可证验证失败:", _0x31e041.reason);
        }
      });
      setInterval(() => {
        _0x40d5f0();
      }, 3600000);
      console.log("[LicenseAdapter] 初始化完成");
    }
    return {
      verifyLicenseWithServer: _0x84678c,
      checkExpirationReminder: _0x40d5f0,
      getDaysRemaining: _0x4a9326,
      getStatus: _0x3ce73,
      init: _0x531899,
      LICENSE_TYPES: _0x57937c
    };
  })();
  window.LicenseAdapter = _0x249019;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => _0x249019.init());
  } else {
    _0x249019.init();
  }
  window.addEventListener("license-expiration-reminder", _0x1ae7ab => {
    const {
      type: _0x2509a7,
      daysRemaining: _0x5b6b91,
      expireAt: _0x344a92
    } = _0x1ae7ab.detail;
    if (typeof _0x127dd9 !== "undefined" && _0x127dd9.refreshUI) {
      _0x127dd9.refreshUI();
    }
    if (_0x2509a7 === "expired") {
      const _0x52c984 = document.getElementById("settingUserType");
      if (_0x52c984 && typeof _0x5d859a === "function") {
        setTimeout(() => _0x5d859a(_0x52c984), 3000);
      }
    }
  });
  async function _0x5d859a(_0xb49895) {
    if (!_0x336776) {
      return;
    }
    _0x537faf("vip");
    if (_0x26b43f) {
      _0x26b43f.style.display = "none";
    }
    if (_0x103feb) {
      _0x103feb.style.display = "none";
    }
    if (_0x165739) {
      _0x165739.value = "";
    }
    await _0x127dd9.refreshUI();
    if (_0x51141d) {
      _0x51141d.textContent = "";
    }
    _0x336776.classList.add("open");
    _0x336776.setAttribute("aria-hidden", "false");
    _0x4c5146 = true;
    window._vipSheetAnchor = _0xb49895 || _0x5c999d;
    requestAnimationFrame(() => _0x44a5cd(window._vipSheetAnchor));
  }
  const _0x37102c = null;
  const _0x465325 = null;
  const _0x3f802f = null;
  const _0x1004ce = null;
  const _0x227a95 = null;
  const _0x372d6b = null;
  const _0x5076b7 = null;
  const _0x42ec5c = null;
  const _0x51dc33 = null;
  const _0x37fa4a = null;
  if (titlebarProBtn) {
    titlebarProBtn.addEventListener("click", async _0x6d16f1 => {
      _0x6d16f1.stopPropagation();
      if (typeof CinemaV10 !== "undefined" && CinemaV10.toggleLogin) {
        CinemaV10.toggleLogin();
      } else {
        _0x5d859a(titlebarProBtn);
      }
    });
  }
  _0x3aa6c0.addEventListener("click", _0x47ae60 => {
    _0x47ae60.stopPropagation();
    _0x44373a();
  });
  _0x38d9cc.addEventListener("click", _0x1d7b0a => {
    _0x1d7b0a.stopPropagation();
    _0x1bcb92 = "native";
    _0x9d79c();
    _0x2f55c8("清晰度: 原生", "🎞️");
    _0x44373a();
  });
  _0x5c16c2.addEventListener("click", _0x33a527 => {
    _0x33a527.stopPropagation();
    _0x21e910();
  });
  _0x40544d.addEventListener("click", _0x56d7c1 => {
    _0x56d7c1.stopPropagation();
    _0x21e910();
    try {
      _0x5cbac8.click();
    } catch {}
  });
  const _0x19b92d = document.getElementById("onlineSubtitleBtn");
  const _0x1800cd = document.getElementById("onlineSubtitleInputBox");
  const _0x1b470c = document.getElementById("openSubtitlesApiKey");
  const _0x41293d = document.getElementById("openSubtitlesConfirmBtn");
  const _0x776aef = document.getElementById("openSubtitlesStatus");
  const _0x410ed1 = "opensubtitles_api_key";
  let _0x48ffdc = localStorage.getItem(_0x410ed1) || "";
  function _0x700e0b(_0x2265a6) {
    try {
      var _0xf8eba1 = window.ipcRenderer || window.electronAPI || null;
      if (!_0xf8eba1 || !_0xf8eba1.invoke || !_0x2265a6) {
        return;
      }
      _0xf8eba1.invoke("subtitle-list-providers").then(function (_0x47b69e) {
        var _0x2a545e = _0x47b69e && (_0x47b69e.providers || _0x47b69e.list || _0x47b69e) || [];
        if (!Array.isArray(_0x2a545e)) {
          return;
        }
        var _0x3f3038 = _0x2a545e.find(function (_0x24f57c) {
          return _0x24f57c && (_0x24f57c.protocol === "opensubtitles" || _0x24f57c.id === "builtin-opensubtitles");
        });
        if (!_0x3f3038) {
          return;
        }
        if (_0x3f3038.auth && _0x3f3038.auth.key === _0x2265a6 && _0x3f3038.enabled === true) {
          return;
        }
        var _0x51435f = Object.assign({}, _0x3f3038, {
          enabled: true,
          auth: Object.assign({}, _0x3f3038.auth || {}, {
            type: _0x3f3038.auth && _0x3f3038.auth.type || "apikey",
            key: _0x2265a6
          })
        });
        _0xf8eba1.invoke("subtitle-upsert-provider", _0x51435f).catch(function () {});
      }).catch(function () {});
    } catch (_0xce739b) {}
  }
  if (_0x48ffdc) {
    _0x700e0b(_0x48ffdc);
  }
  function _0x28835a() {
    if (_0x48ffdc) {
      _0x19b92d.textContent = "搜索在线字幕";
    } else {
      _0x19b92d.textContent = "在线字幕搜索";
    }
  }
  _0x28835a();
  if (_0x19b92d) {
    _0x19b92d.addEventListener("click", async _0x1fbd7e => {
      _0x1fbd7e.stopPropagation();
      if (_0x48ffdc) {
        await _0x5a7958();
      } else {
        _0x1800cd.style.display = "block";
        _0x19b92d.style.display = "none";
        _0x1b470c.focus();
      }
    });
  }
  if (_0x41293d) {
    _0x41293d.addEventListener("click", async _0x21f8bb => {
      _0x21f8bb.stopPropagation();
      const _0x222239 = _0x1b470c.value.trim();
      if (!_0x222239) {
        _0x776aef.textContent = "请输入API Key";
        _0x776aef.style.color = "#ff6b6b";
        return;
      }
      _0x776aef.textContent = "验证中...";
      _0x776aef.style.color = "rgba(255,255,255,0.5)";
      const _0xaee2ba = await _0x44fd80(_0x222239);
      if (_0xaee2ba.valid) {
        _0x48ffdc = _0x222239;
        localStorage.setItem(_0x410ed1, _0x222239);
        _0x700e0b(_0x222239);
        _0x776aef.textContent = "✓ API Key验证成功";
        _0x776aef.style.color = "#38ef7d";
        setTimeout(async () => {
          _0x1800cd.style.display = "none";
          _0x19b92d.style.display = "block";
          _0x28835a();
          await _0x5a7958();
        }, 1000);
      } else {
        const _0x4b2b0c = _0xaee2ba.error || "验证失败";
        _0x776aef.textContent = "✗ " + _0x4b2b0c;
        _0x776aef.style.color = "#ff6b6b";
        console.error("[OpenSubtitles] API验证失败:", _0xaee2ba);
      }
    });
  }
  async function _0x44fd80(_0x3410ce) {
    try {
      if (window.require) {
        const {
          ipcRenderer: _0x33b130
        } = window.require("electron");
        const _0x37f9e7 = await _0x33b130.invoke("opensubtitles-request", {
          method: "GET",
          endpoint: "/infos/languages",
          apiKey: _0x3410ce
        });
        console.log("[OpenSubtitles] API验证结果:", _0x37f9e7);
        if (_0x37f9e7.success) {
          return {
            valid: true
          };
        } else {
          const _0x5e540f = _0x37f9e7.data?.message || _0x37f9e7.error || "HTTP " + _0x37f9e7.status;
          return {
            valid: false,
            error: _0x5e540f,
            status: _0x37f9e7.status
          };
        }
      } else {
        const _0x553dfa = await fetch("https://api.opensubtitles.com/api/v1/infos/languages", {
          method: "GET",
          headers: {
            "Api-Key": _0x3410ce,
            "Content-Type": "application/json"
          }
        });
        if (_0x553dfa.ok) {
          return {
            valid: true
          };
        } else {
          return {
            valid: false,
            error: "HTTP " + _0x553dfa.status,
            status: _0x553dfa.status
          };
        }
      }
    } catch (_0x3d60a4) {
      console.error("[OpenSubtitles] 验证失败:", _0x3d60a4);
      return {
        valid: false,
        error: _0x3d60a4.message || "网络错误"
      };
    }
  }
  let _0x1ca13c = [];
  async function _0x5a7958() {
    const _0x16f631 = window.currentVideoTitle || window.currentVideoFilename || "";
    const _0x22970b = window._currentTmdbId || null;
    const _0x5b0716 = window._currentImdbId || null;
    if (!_0x16f631 && !_0x22970b && !_0x5b0716) {
      _0x2f55c8("无法识别当前视频", "⚠️");
      return;
    }
    _0x2f55c8("正在搜索字幕...", "🔍");
    try {
      let _0x5e2972 = "";
      let _0x513511 = null;
      let _0x256333 = null;
      if (typeof pwParse === "function" && _0x16f631) {
        const _0x5dae1d = pwParse(_0x16f631);
        console.log("[OpenSubtitles] 解析结果:", _0x5dae1d);
        _0x5e2972 = _0x5dae1d.title || _0x5dae1d.titleEn || "";
        _0x513511 = _0x5dae1d.season;
        _0x256333 = _0x5dae1d.episode;
        if (_0x5dae1d.year && _0x5e2972) {
          _0x5e2972 = _0x5e2972 + " " + _0x5dae1d.year;
        }
      }
      if (!_0x5e2972 || _0x5e2972.trim().length === 0) {
        _0x5e2972 = _0x16f631.replace(/\.(mkv|mp4|avi|rmvb|wmv|flv|mov|ts|m2ts|webm)$/i, "").replace(/^\s+|\s+$/g, "");
        if (!_0x5e2972) {
          _0x5e2972 = _0x16f631;
        }
      }
      console.log("[OpenSubtitles] 最终搜索词:", _0x5e2972);
      let _0x3bcd11 = "/subtitles?languages=zh";
      let _0x16d66c = false;
      if (_0x22970b) {
        _0x3bcd11 += "&tmdb_id=" + _0x22970b;
        _0x16d66c = true;
      } else if (_0x5b0716) {
        _0x3bcd11 += "&imdb_id=" + _0x5b0716.replace("tt", "");
        _0x16d66c = true;
      } else if (_0x5e2972 && _0x5e2972.length > 0) {
        _0x3bcd11 += "&query=" + encodeURIComponent(_0x5e2972);
        _0x16d66c = true;
      }
      if (!_0x16d66c) {
        _0x2f55c8("无法识别视频名称，请尝试其他视频", "⚠️");
        return;
      }
      if (_0x513511 !== null) {
        _0x3bcd11 += "&season_number=" + _0x513511;
      }
      if (_0x256333 !== null) {
        _0x3bcd11 += "&episode_number=" + _0x256333;
      }
      console.log("[OpenSubtitles] 搜索:", _0x3bcd11);
      var _0x2ffc43 = function () {
        var _0xc2e2e3 = {
          keyword: _0x5e2972,
          fileName: window.currentVideoFilename || _0x16f631 || ""
        };
        try {
          var _0x1e885b = window._cloudVideoInfo;
          if (_0x1e885b && _0x1e885b.isCloud && _0x1e885b.path) {
            _0xc2e2e3.sourceType = _0x1e885b.cloudType || "cd2";
            if (_0x1e885b.url) {
              _0xc2e2e3.url = _0x1e885b.url;
            }
            if (_0x1e885b.httpHeaders && _0x1e885b.httpHeaders.length) {
              _0xc2e2e3.headers = _0x1e885b.httpHeaders;
            }
            if (!_0xc2e2e3.fileName) {
              _0xc2e2e3.fileName = String(_0x1e885b.path).split("/").pop() || "";
            }
          }
        } catch (_0x57de97) {}
        return _0xc2e2e3;
      }();
      var _0x48a7b1 = [];
      try {
        _0x48a7b1 = await window.ipcRenderer.invoke("subtitle-search-all", _0x2ffc43);
      } catch (_0x3c8bcb) {
        _0x48a7b1 = [];
      }
      if (!Array.isArray(_0x48a7b1)) {
        _0x48a7b1 = [];
      }
      var _0x37125f = [];
      _0x48a7b1.forEach(function (_0x3e9de4) {
        if (!_0x3e9de4 || !_0x3e9de4.success || !Array.isArray(_0x3e9de4.subtitles)) {
          return;
        }
        _0x3e9de4.subtitles.forEach(function (_0x8dc43f) {
          _0x37125f.push({
            _providerId: _0x3e9de4.providerId,
            _providerName: _0x3e9de4.providerName,
            _protocol: _0x3e9de4.protocol,
            name: _0x8dc43f.name || "",
            lang: _0x8dc43f.lang || "",
            downloadRef: _0x8dc43f.downloadRef || "",
            ext: _0x8dc43f.ext || "srt"
          });
        });
      });
      if (_0x37125f.length === 0) {
        _0x2f55c8("未找到匹配字幕(检查各字幕源是否已填 token/key)", "😔");
        return;
      }
      _0x1ca13c = _0x37125f;
      let _0x541154 = "找到 " + _0x37125f.length + " 条字幕，请选择";
      if (window._openSubtitlesRateLimit && window._openSubtitlesRateLimit.downloadRemaining) {
        const _0x45b86b = window._openSubtitlesRateLimit.downloadRemaining;
        _0x541154 += " (今日剩余" + _0x45b86b + "次)";
      }
      _0x2f55c8(_0x541154, "✓");
      _0x194566();
      requestAnimationFrame(_0x21bce8);
    } catch (_0x2eef33) {
      console.error("[OpenSubtitles] 搜索失败:", _0x2eef33);
      let _0x22365e = _0x2eef33.message || "未知错误";
      if (_0x22365e.includes("fetch") || _0x22365e.includes("network") || _0x22365e.includes("ENOTFOUND")) {
        _0x22365e = "网络连接失败，请检查网络";
      }
      _0x2f55c8("字幕搜索失败: " + _0x22365e, "❌");
    }
  }
  function _0x477507() {
    if (!_0x1ca13c || _0x1ca13c.length === 0) {
      return;
    }
    const _0x3aac3a = document.getElementById("subtitleSheetList");
    if (!_0x3aac3a) {
      return;
    }
    var _0x583744 = null;
    _0x1ca13c.forEach(function (_0x41f71b) {
      var _0x44b366 = _0x41f71b._providerName || _0x41f71b._providerId || "在线字幕";
      if (_0x44b366 !== _0x583744) {
        _0x583744 = _0x44b366;
        var _0x467937 = document.createElement("div");
        _0x467937.className = "subtitle-divider";
        _0x467937.style.cssText = "text-align:center;color:rgba(255,255,255,0.4);font-size:11px;padding:8px 0;";
        var _0x361a49 = "<span>── " + _0x31f01a(_0x44b366) + " ──</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x467937, _0x361a49, "set", "I_CLOUD_FEATURE")) {
          _0x467937.innerHTML = _0x361a49;
        }
        _0x3aac3a.appendChild(_0x467937);
      }
      var _0x36211d = document.createElement("button");
      _0x36211d.type = "button";
      _0x36211d.className = "ios-sheet-item";
      var _0x2b2e22 = _0x41f71b.name || "未知";
      var _0x308b72 = _0x2b2e22.length > 30 ? _0x2b2e22.substring(0, 30) + "..." : _0x2b2e22;
      var _0x3d989f = (_0x41f71b.lang || "") + " · " + String(_0x41f71b.ext || "srt").toUpperCase();
      var _0x2171a3 = "<span class=\"ios-item-label\">" + _0x31f01a(_0x308b72) + " <span class=\"ios-item-sub\">" + _0x31f01a(_0x3d989f) + "</span></span><span class=\"ios-check\">" + _0x14a18f + "</span>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x36211d, _0x2171a3, "set", "I_CLOUD_FEATURE")) {
        _0x36211d.innerHTML = _0x2171a3;
      }
      _0x36211d.addEventListener("click", function (_0x64ffd4) {
        return async function (_0x146d83) {
          _0x146d83.stopPropagation();
          await _0x23d9e8(_0x64ffd4);
        };
      }(_0x41f71b));
      _0x3aac3a.appendChild(_0x36211d);
    });
  }
  async function _0x23d9e8(_0x1dc585) {
    try {
      var _0x36d136 = _0x1dc585 && _0x1dc585._providerId || "";
      var _0x403bd1 = _0x1dc585 && _0x1dc585.downloadRef || "";
      if (!_0x36d136 || !_0x403bd1) {
        _0x2f55c8("字幕信息不完整", "❌");
        return;
      }
      _0x2f55c8("正在下载字幕...", "⏳");
      var _0x54434b = null;
      try {
        _0x54434b = await window.ipcRenderer.invoke("subtitle-download-by-protocol", {
          providerId: _0x36d136,
          downloadRef: _0x403bd1
        });
      } catch (_0x4d9ad7) {
        throw new Error(_0x4d9ad7 && _0x4d9ad7.message || String(_0x4d9ad7));
      }
      if (!_0x54434b || !_0x54434b.success || !_0x54434b.path) {
        throw new Error(_0x54434b && _0x54434b.error || "下载失败");
      }
      var _0x47186f = await window.ipcRenderer.invoke("mpv-import-subtitle-file", _0x54434b.path);
      if (_0x47186f && _0x47186f.success === false) {
        throw new Error(_0x47186f.error || "加载到播放器失败");
      }
      _0x2f55c8("✓ 字幕已加载", "📝");
      try {
        _0x21e910();
      } catch (_0x35f2cc) {}
    } catch (_0x54c017) {
      console.error("[字幕] 下载/加载失败:", _0x54c017);
      var _0x138a5c = _0x54c017 && _0x54c017.message || "未知错误";
      if (_0x138a5c.indexOf("rar") >= 0) {
        _0x138a5c = "此字幕为 rar 压缩包,暂不支持自动解压,请手动下载";
      } else if (_0x138a5c.indexOf("network") >= 0 || _0x138a5c.indexOf("ENOTFOUND") >= 0) {
        _0x138a5c = "网络连接失败";
      } else if (_0x138a5c.indexOf("token") >= 0 || _0x138a5c.indexOf("Key") >= 0) {
        _0x138a5c = "该字幕源未配置 token/key";
      }
      _0x2f55c8("字幕加载失败: " + _0x138a5c, "❌");
    }
  }
  function _0x461284(_0x50c06d) {
    let _0x39af7f = "WEBVTT\n\n";
    let _0x3a3719 = _0x50c06d.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2").replace(/^\s*\d+\s*\n/gm, "").replace(/\n{3,}/g, "\n\n").replace(/^\n+/, "").trim();
    _0x39af7f += _0x3a3719 + "\n";
    return _0x39af7f;
  }
  _0x207170.addEventListener("click", _0x249fa3 => {
    _0x249fa3.stopPropagation();
    _0x2a2a2d();
  });
  _0x2bab62.addEventListener("click", _0x6291c4 => {
    _0x6291c4.stopPropagation();
    _0xb2b5e7();
  });
  _0x3d699f.addEventListener("click", _0x472b70 => {
    _0x472b70.stopPropagation();
    _0x1787bb("1");
    _0xb2b5e7();
  });
  document.addEventListener("click", _0x1474fc => {
    if (_0x503480 && !_0x34ff01(_0x1474fc.target, "#subtitleSheet") && !_0x34ff01(_0x1474fc.target, "#danmakuBtn")) {
      _0x21e910();
    }
    if (_0x337cc3 && !_0x34ff01(_0x1474fc.target, "#speedSheet") && !_0x34ff01(_0x1474fc.target, "#speedProxy")) {
      _0xb2b5e7();
    }
    if (_0x195ba3 && !_0x34ff01(_0x1474fc.target, "#qualitySheet") && !_0x34ff01(_0x1474fc.target, "#qualityBtn")) {
      _0x44373a();
    }
    if (_0xddba53 && !_0x34ff01(_0x1474fc.target, "#proModeSheet") && !_0x34ff01(_0x1474fc.target, "#proBtn")) {
      _0x26424e();
    }
    if (_0x4c5146 && !_0x34ff01(_0x1474fc.target, "#vipSheet") && !_0x34ff01(_0x1474fc.target, "#settingUserType")) {
      _0x2064bc();
    }
  });
  _0x5e39fa.addEventListener("click", _0x92afdb => {
    _0x92afdb.stopPropagation();
    if (_0x40eae0) {
      clearTimeout(_0x40eae0);
      _0x40eae0 = null;
      return;
    }
    _0x40eae0 = setTimeout(() => {
      _0x5f4c00();
      _0x40eae0 = null;
    }, 220);
  });
  _0x5e39fa.addEventListener("dblclick", _0x32b32d => {
    _0x32b32d.stopPropagation();
    if (_0x40eae0) {
      clearTimeout(_0x40eae0);
      _0x40eae0 = null;
    }
    _0x329aaf();
    if (_0x5ebd7c) {
      openVolPopup(3000);
    }
  });
  document.addEventListener("click", _0x6786aa => {
    if (_0x5ebd7c && !_0x34ff01(_0x6786aa.target, "#volContainer")) {
      _0x1d37a3();
    }
  });
  _0x73ca0b.onclick = _0x29549b => _0x29549b.stopPropagation();
  _0x73ca0b.oninput = _0x536e95 => {
    _0x536e95.stopPropagation();
    const _0x106f63 = parseFloat(_0x73ca0b.value);
    if (_0x106f63 > 0) {
      _0x22cc46 = _0x106f63;
    }
    const _0x41287a = window._getVideoElement ? window._getVideoElement() : _0xb01958;
    _0x41287a.muted = false;
    _0x41287a.volume = _0x106f63;
    openVolPopup(3500);
  };
  _0x50e731.addEventListener("mouseenter", () => {
    clearTimeout(_0x1d2b8b);
    _0x1d2b8b = null;
  });
  _0x50e731.addEventListener("mouseleave", () => {
    if (_0x5ebd7c) {
      _0x1d2b8b = setTimeout(() => {
        if (!_0xb01958.paused) {
          _0x1d37a3();
        }
      }, 1500);
    }
  });
  _0x73ca0b.addEventListener("mousedown", () => {
    _0x50e731.classList.add("dragging");
    clearTimeout(_0x1d2b8b);
    _0x1d2b8b = null;
  });
  document.addEventListener("mouseup", () => {
    if (_0x50e731.classList.contains("dragging")) {
      _0x50e731.classList.remove("dragging");
      if (_0x5ebd7c) {
        _0x1d2b8b = setTimeout(() => {
          if (!_0xb01958.paused) {
            _0x1d37a3();
          }
        }, 2000);
      }
    }
  });
  async function _0x41d506(_0x2095f0) {
    if (_0x41d506._busy) {
      return;
    }
    _0x41d506._busy = true;
    try {
      const _0x38fdd0 = !_0xb01958.paused;
      if (_0x38fdd0) {
        try {
          _0xb01958.pause();
        } catch {}
      }
      _0x173a19 = !!_0x2095f0;
      _0xb01958.classList.toggle("pro-mode-active", _0x173a19);
      _0x217ca0.classList.toggle("pro-container-active", _0x173a19);
      _0x3bc1e5.classList.toggle("active", _0x173a19);
      _0x21c35d.classList.toggle("active", _0x173a19);
      if (_0x173a19) {
        _0x408c9.style.display = "flex";
        _0x4210bb.applyFixer();
        if (_0x221fdd && _0x221fdd !== "off") {}
      } else {
        _0x408c9.style.display = "none";
        _0x4210bb.applyFixer();
        const _0x3adec1 = ["filter-pro", "filter-enhance", "filter-vivid", "filter-cinema", "filter-soft", "filter-hdr", "filter-denoise", "filter-deband", "filter-detail"];
        _0x3adec1.forEach(_0x33f4f1 => _0xb01958.classList.remove(_0x33f4f1));
        _0x221fdd = "off";
        localStorage.setItem("cinema_filter", "off");
        _0x329292("off");
      }
      if (_0x173a19) {
        if (!_0xb01958.src && !_0xb01958.currentSrc) {
          _0x2f55c8("请先加载视频", "⚠️");
          _0x173a19 = false;
          _0xb01958.classList.remove("pro-mode-active");
          _0x217ca0.classList.remove("pro-container-active");
          _0x3bc1e5.classList.remove("active");
          _0x21c35d.classList.remove("active");
          _0x408c9.style.display = "none";
          return;
        }
        _0x2f55c8("PRO Mode ON (画质增强)", "⭐");
      } else {
        _0x2f55c8("PRO Mode OFF", "⭐");
      }
    } finally {
      _0x41d506._busy = false;
    }
  }
  _0x41d506._busy = false;
  _0x19d808(_0x320ec5, () => {
    _0x927254();
    _0x2064bc();
    _0x32f592();
  });
  _0x19d808(_0x18dbae, () => {
    _0x49ad9f("overlayMode");
  });
  _0x19d808(_0x5cb852, () => {
    _0x49ad9f("mpvQuality");
  });
  _0x19d808(_0x4259ac, () => {
    _0x49ad9f("mpvFullscreen");
  });
  _0x19d808(_0x40807e, () => {
    _0x49ad9f("polarisDolbyVision");
  });
  window._polarisEngineGate = window._polarisEngineGate || {
    pro: false,
    rolloutOpen: false
  };
  async function _0x113744() {
    try {
      if (typeof ipcRenderer === "undefined" || typeof ipcRenderer.invoke !== "function") {
        return window._polarisEngineGate;
      }
      const _0x570fe2 = await ipcRenderer.invoke("mpv-get-player-engine-gate");
      if (_0x570fe2 && typeof _0x570fe2.pro === "boolean") {
        window._polarisEngineGate = {
          pro: _0x570fe2.pro,
          rolloutOpen: _0x570fe2.rolloutOpen === true
        };
      }
    } catch (_0x5dac4b) {}
    return window._polarisEngineGate;
  }
  _0x19d808(_0x130e6e, async () => {
    await _0x113744();
    _0x49ad9f("playerEngine");
  });
  function _0x5b4d2a(_0x468e19) {
    try {
      const _0xb4a2e9 = _0x468e19 === "polaris";
      const _0x2b4273 = _0x5cb852 ? _0x5cb852.closest(".cs-row") : null;
      const _0x4f0409 = document.getElementById("settingMpvHotkeysRow");
      const _0x305df4 = _0x4f0409 ? _0x4f0409.closest(".cs-row") : null;
      const _0x573634 = _0x18dbae ? _0x18dbae.closest(".cs-row") : null;
      if (_0x2b4273) {
        _0x2b4273.style.display = _0xb4a2e9 ? "none" : "";
      }
      if (_0x305df4) {
        _0x305df4.style.display = _0xb4a2e9 ? "none" : "";
      }
      if (_0x573634) {
        _0x573634.style.display = _0xb4a2e9 ? "none" : "";
      }
      const _0x41b901 = document.getElementById("settingPolarisDolbyVisionRowWrap");
      if (_0x41b901) {
        _0x41b901.style.display = _0xb4a2e9 ? "" : "none";
        _0x41b901.classList.toggle("cs-row-last", _0xb4a2e9);
      }
    } catch (_0x477fb5) {}
  }
  const _0x47e246 = (window.polarisSyncMpvProStatus ? window.polarisSyncMpvProStatus("mpv_pro_effects") : Promise.resolve(null)).catch(() => null);
  (function _0x3e4e61() {
    try {
      const _0x5e7903 = localStorage.getItem("cinema_player_engine") === "polaris" ? "polaris" : "mpv";
      localStorage.setItem("cinema_player_engine", _0x5e7903);
      if (_0x3dcce3) {
        _0x3dcce3.textContent = _0x5e7903 === "polaris" ? "AusHD 播放器" : "MPV 播放器";
      }
      _0x5b4d2a(_0x5e7903);
      if (typeof ipcRenderer !== "undefined") {
        _0x47e246.then(() => ipcRenderer.invoke("mpv-set-player-engine", _0x5e7903)).catch(() => {
          if (_0x5e7903 === "mpv") {
            return;
          }
          localStorage.setItem("cinema_player_engine", "mpv");
          if (_0x3dcce3) {
            _0x3dcce3.textContent = "MPV 播放器";
          }
          _0x5b4d2a("mpv");
        });
      }
      _0x47e246.then(() => _0x113744());
    } catch (_0x3f431f) {}
  })();
  _0x19d808(_0x27c5bb, () => {
    _0x49ad9f("mpvLaunchMode");
  });
  _0x19d808(_0x6a4848, () => {
    _0x49ad9f("uiMode");
  });
  (function _0x34060f() {
    const _0x3ed91e = localStorage.getItem("cinema_mpv_quality_mode") || "ultra";
    const _0x4d2037 = {
      ultra: "极致",
      balanced: "均衡",
      smooth: "流畅"
    };
    if (_0x5278aa) {
      _0x5278aa.textContent = _0x4d2037[_0x3ed91e] || "极致";
    }
    try {
      if (typeof ipcRenderer !== "undefined") {
        ipcRenderer.invoke("mpv-set-scale-profile", _0x3ed91e).catch(() => {});
      }
    } catch (_0x44feeb) {}
  })();
  (function _0x1593f9() {
    const _0x2df768 = localStorage.getItem("cinema_mpv_launch_mode") || "load_first";
    const _0x50421b = {
      load_first: "加载后打开",
      open_first: "先打开播放器"
    };
    if (_0x185039) {
      _0x185039.textContent = _0x50421b[_0x2df768] || "加载后打开";
    }
  })();
  (function _0x43f4a3() {
    const _0x448a04 = localStorage.getItem("cinema_mpv_fullscreen_mode") === "auto" ? "auto" : "default";
    localStorage.setItem("cinema_mpv_fullscreen_mode", _0x448a04);
    if (_0x5bc499) {
      _0x5bc499.textContent = _0x448a04 === "auto" ? "自动全屏" : "默认比例";
    }
    try {
      if (typeof ipcRenderer !== "undefined") {
        ipcRenderer.invoke("mpv-set-fullscreen-mode", _0x448a04).catch(() => {
          if (_0x448a04 === "default") {
            return;
          }
          localStorage.setItem("cinema_mpv_fullscreen_mode", "default");
          if (_0x5bc499) {
            _0x5bc499.textContent = "默认比例";
          }
        });
      }
    } catch (_0x3001a7) {}
  })();
  (function _0x1a0cbb() {
    const _0x2a53be = localStorage.getItem("cinema_polaris_dv_route") === "prefer-native" ? "prefer-native" : "auto";
    localStorage.setItem("cinema_polaris_dv_route", _0x2a53be);
    if (_0x293abb) {
      _0x293abb.textContent = _0x2a53be === "prefer-native" ? "优先原生" : "自动";
    }
    try {
      if (typeof ipcRenderer !== "undefined") {
        ipcRenderer.invoke("polaris-set-dolby-vision-route", _0x2a53be).catch(() => {
          if (_0x2a53be === "auto") {
            return;
          }
          localStorage.setItem("cinema_polaris_dv_route", "auto");
          if (_0x293abb) {
            _0x293abb.textContent = "自动";
          }
        });
      }
    } catch (_0x5b9739) {}
  })();
  (function _0x486feb() {
    try {
      const _0x572c8e = ["ultra", "balanced", "performance"];
      const _0x1fd9bd = function () {
        try {
          return localStorage.getItem("cinema_ui_mode");
        } catch (_0x54dbf5) {
          return null;
        }
      }();
      const _0x14d106 = _0x572c8e.indexOf(_0x1fd9bd) !== -1 ? _0x1fd9bd : "balanced";
      const _0x366584 = {
        ultra: "旗舰",
        balanced: "极致",
        performance: "性能"
      };
      if (_0x40084a) {
        _0x40084a.textContent = _0x366584[_0x14d106] || "极致";
      }
    } catch (_0x34f45c) {
      if (_0x40084a) {
        _0x40084a.textContent = "极致";
      }
    }
  })();
  (async () => {
    try {
      const _0x36355b = await ipcRenderer.invoke("get-overlay-render-mode");
      if (_0x36355b && typeof _0x36355b.mode === "number") {
        _0x421bbc = _0x36355b.mode;
        if (_0x197d1b) {
          _0x197d1b.textContent = _0x421bbc === 1 ? "子窗口" : "兼容";
        }
      }
    } catch (_0x3cd273) {}
  })();
  _0x19d808(_0x20f673, () => {
    _0x49ad9f("cache");
  });
  _0x19d808(_0x1d5386, () => {
    _0x49ad9f("gpu");
  });
  _0x19d808(_0xd426bb, () => {
    _0x49ad9f("fx");
  });
  if (_0x77ef67) {
    _0x77ef67.textContent = _0x2a9a92(window.__polarisFxTier__ ? window.__polarisFxTier__.get() : "auto");
  }
  _0x19d808(_0x8b44a8, () => {
    _0x49ad9f("corner");
  });
  if (_0x58641e) {
    _0x58641e.textContent = _0x56da8a(window.__polarisWindowCorner__ ? window.__polarisWindowCorner__.get() : "css24");
  }
  (async () => {
    try {
      const _0x188ab2 = await ipcRenderer.invoke("gpu-get-state");
      const _0x405acf = {
        auto: "自动",
        enabled: "开启",
        disabled: "关闭"
      };
      if (_0x188ab2 && _0x188ab2.preference && _0x405acf[_0x188ab2.preference]) {
        _0x48a059 = _0x188ab2.preference;
        if (_0x50a15d) {
          _0x50a15d.textContent = _0x405acf[_0x188ab2.preference];
        }
      }
    } catch (_0x9e413a) {}
  })();
  _0x19d808(_0xc525ae, async () => {
    const _0x29a801 = await (window._polarisMpvCachePolicyReady || Promise.resolve(null));
    if (!_0x29a801) {
      if (typeof _0x2f55c8 === "function") {
        _0x2f55c8("无法读取 MPV 预缓存权威设置，请稍后重试", "⚠️");
      }
      return;
    }
    _0x49ad9f("mpvCache");
  });
  _0x19d808(_0x3cf360, async () => {
    await _0x5574ad.toggle();
    _0xb8fe5a.textContent = _0x5574ad.enabled ? "ON" : "OFF";
  });
  (async () => {
    await _0x5574ad.init();
    if (_0xb8fe5a) {
      _0xb8fe5a.textContent = _0x5574ad.enabled ? "ON" : "OFF";
    }
  })();
  function _0x3800b1(_0x16a0d0) {
    if (!_0x225d74) {
      return;
    }
    _0x225d74.textContent = _0x16a0d0 && _0x16a0d0.supported === false ? "不可用" : _0x16a0d0 && _0x16a0d0.enabled ? "ON" : "OFF";
  }
  window.__pwRefreshAutostartUi = function () {
    if (typeof ipcRenderer === "undefined" || !_0x225d74) {
      return Promise.resolve(null);
    }
    return ipcRenderer.invoke("autostart-get").then(function (_0x1a7c2f) {
      _0x3800b1(_0x1a7c2f);
      return _0x1a7c2f;
    }).catch(function () {
      return null;
    });
  };
  _0x19d808(_0xf1809f, async () => {
    const _0x3e377a = await window.__pwRefreshAutostartUi();
    if (!_0x3e377a) {
      _0x2f55c8("开机自启状态读取失败，请稍后重试", "⚠️");
      return;
    }
    if (_0x3e377a.supported === false) {
      _0x2f55c8("当前安装方式不支持开机自启", "⚠️");
      return;
    }
    const _0x56f8c0 = !_0x3e377a.enabled;
    try {
      const _0x31afd7 = await ipcRenderer.invoke("autostart-set", _0x56f8c0);
      _0x3800b1(_0x31afd7);
      if (_0x31afd7 && _0x31afd7.enabled === _0x56f8c0) {
        _0x2f55c8(_0x56f8c0 ? "已开启开机自启" : "已关闭开机自启", "✅");
      } else if (_0x31afd7 && _0x31afd7.state === "disabledByUser") {
        _0x2f55c8("开机自启已在 Windows「启动应用」中被关闭，请到 设置→应用→启动 中重新打开", "⚠️");
      } else if (_0x31afd7 && (_0x31afd7.state === "disabledByPolicy" || _0x31afd7.state === "enabledByPolicy")) {
        _0x2f55c8("开机自启由系统策略管理，无法在此更改", "⚠️");
      } else {
        _0x2f55c8("开机自启设置未生效", "⚠️");
      }
    } catch (_0xb6522) {
      await window.__pwRefreshAutostartUi();
      _0x2f55c8("开机自启设置失败：" + (_0xb6522 && _0xb6522.message ? _0xb6522.message : _0xb6522), "⚠️");
    }
  });
  window.__pwRefreshAutostartUi();
  let _0x4fddc2 = null;
  if (_0x3cf360) {
    _0x3cf360.addEventListener("mousedown", () => {
      _0x4fddc2 = setTimeout(async () => {
        const _0x4468b5 = await _0x5574ad.getStats();
        if (_0x4468b5) {
          const _0x3d59e3 = "清除遗留视频代理缓存？(" + _0x4468b5.totalSizeMB + "MB · " + _0x4468b5.videoCount + "个视频 · " + _0x4468b5.chunkCount + "个分块；当前版本播放不经代理, 此缓存不再增长)";
          if (typeof window._clShowConfirmDialog === "function") {
            window._clShowConfirmDialog(_0x3d59e3, async () => {
              await _0x5574ad.clearAll();
            });
          } else if (confirm(_0x3d59e3)) {
            await _0x5574ad.clearAll();
          }
        }
      }, 1500);
    });
    _0x3cf360.addEventListener("mouseup", () => clearTimeout(_0x4fddc2));
    _0x3cf360.addEventListener("mouseleave", () => clearTimeout(_0x4fddc2));
  }
  _0x19d808(_0x3ec6f1, function () {
    _0x49ad9f("precache");
  });
  if (_0x240b34) {
    const _0x950c3c = _0x4dc78e();
    _0x240b34.textContent = _0x950c3c ? "ON" : "OFF";
  }
  (function _0xc1502() {
    let _0x1caa97 = false;
    try {
      if (typeof ipcRenderer !== "undefined" && typeof ipcRenderer.on === "function") {
        ipcRenderer.on("mpv-cache-disk-clamped", function (_0x2c38bc, _0x35d48e) {
          if (_0x1caa97) {
            return;
          }
          _0x1caa97 = true;
          const _0x132336 = (Number(_0x35d48e && _0x35d48e.freeMiB) / 1024).toFixed(1);
          if (typeof window._showToast === "function") {
            window._showToast("缓存所在磁盘仅剩 " + _0x132336 + " GiB，本次预缓存已按可用空间封顶；可在设置中更换缓存目录", "ℹ️");
          }
        });
      }
    } catch (_0x28f794) {}
    const _0x36a9bf = _0x5baa48 => {
      const _0x1da345 = !!_0x5baa48.limitEnabled;
      const _0x234572 = !!_0x5baa48.cacheWhilePaused;
      const _0x4860e2 = Number(_0x5baa48.maxMiB);
      const _0x115a06 = Number.isInteger(_0x4860e2) && _0x4860e2 >= 50 && _0x4860e2 <= 15360 ? _0x4860e2 : 300;
      const _0x52a5f9 = _0x1da345 ? _0x115a06 >= 1024 ? (_0x115a06 / 1024).toFixed(_0x115a06 % 1024 === 0 ? 0 : 1) + "GiB" : _0x115a06 + "MiB" : "完整媒体";
      const _0x453522 = !!_0x5baa48.runtime && !!_0x5baa48.runtime.diskClamped;
      if (_0x2e0a34) {
        _0x2e0a34.textContent = _0x52a5f9 + (_0x234572 ? " · 续缓" : "") + (_0x453522 ? " · 受磁盘限制" : "");
      }
      return {
        limitEnabled: _0x1da345,
        maxMiB: _0x115a06,
        cacheWhilePaused: _0x234572
      };
    };
    if (_0x2e0a34) {
      _0x2e0a34.textContent = "正在读取…";
    }
    window._polarisMpvCachePolicyReady = (async () => {
      const _0x265978 = window._polarisMpvCacheMutationGen || 0;
      try {
        if (typeof ipcRenderer === "undefined" || typeof ipcRenderer.invoke !== "function") {
          throw new Error("MPV cache policy IPC unavailable");
        }
        const _0x4dac63 = await ipcRenderer.invoke("mpv-get-cache-policy");
        if (!_0x4dac63 || typeof _0x4dac63.limitEnabled !== "boolean" || !Number.isInteger(Number(_0x4dac63.maxMiB)) || typeof _0x4dac63.cacheWhilePaused !== "boolean") {
          throw new Error("MPV cache policy response invalid");
        }
        if ((window._polarisMpvCacheMutationGen || 0) !== _0x265978 && window._polarisMpvCachePolicy) {
          return window._polarisMpvCachePolicy;
        }
        const _0x17a678 = _0x36a9bf(_0x4dac63);
        const _0x3a8ed3 = Object.assign({}, _0x4dac63, _0x17a678);
        window._polarisMpvCachePolicy = _0x3a8ed3;
        localStorage.setItem("cinema_mpv_cache_limit_enabled", _0x17a678.limitEnabled ? "1" : "0");
        localStorage.setItem("cinema_mpv_cache_max_mb", String(_0x17a678.maxMiB));
        localStorage.setItem("cinema_mpv_cache_while_paused", _0x17a678.cacheWhilePaused ? "1" : "0");
        try {
          window.dispatchEvent(new CustomEvent("polaris-mpv-cache-policy-changed", {
            detail: _0x3a8ed3
          }));
        } catch (_0x3042b5) {}
        return _0x3a8ed3;
      } catch (_0x286d7a) {
        window._polarisMpvCachePolicy = null;
        if (_0x2e0a34) {
          _0x2e0a34.textContent = "读取失败";
        }
        console.error("[MPV Cache] 读取权威策略失败:", _0x286d7a);
        return null;
      }
    })();
  })();
  _0x19d808(_0x4e4804, function () {
    _0x49ad9f("danmakuApi");
  });
  if (_0x35ebfe) {
    _0x19d808(_0x35ebfe, function () {
      _0x49ad9f("subtitleApi");
    });
  }
  (function _0x599853() {
    var _0x349c27 = window.ipcRenderer || window.electronAPI || null;
    if (!_0x349c27 || typeof _0x349c27.invoke !== "function") {
      return;
    }
    function _0x3812f2(_0x109b3e) {
      return document.getElementById(_0x109b3e);
    }
    var _0x2de580 = "<svg viewBox=\"0 0 24 24\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"18 15 12 9 6 15\"/></svg>";
    var _0x39af25 = "<svg viewBox=\"0 0 24 24\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"/></svg>";
    var _0x1f0e91 = "<svg viewBox=\"0 0 24 24\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"3 6 5 6 21 6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2\"/></svg>";
    var _0x8c1efc = "<svg viewBox=\"0 0 24 24\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"8\" cy=\"15\" r=\"4.5\"/><line x1=\"11.2\" y1=\"11.8\" x2=\"20\" y2=\"3\"/><line x1=\"17\" y1=\"6\" x2=\"20.5\" y2=\"9.5\"/></svg>";
    var _0x3dac1b = null;
    var _0x42fed5 = null;
    function _0x5c6bdb(_0x35e75d, _0x34a18b) {
      return new Promise(function (_0x3f5e31) {
        var _0x4bb635 = document.createElement("div");
        _0x4bb635.className = "ios-alert-overlay";
        var _0x4e89dd = document.createElement("div");
        _0x4e89dd.className = "ios-alert-card";
        var _0x10410a = document.createElement("div");
        _0x10410a.className = "ios-alert-title";
        _0x10410a.textContent = _0x35e75d || "你确定吗?";
        var _0x1cc56a = document.createElement("div");
        _0x1cc56a.className = "ios-alert-msg";
        _0x1cc56a.textContent = _0x34a18b || "";
        var _0x5f453b = document.createElement("div");
        _0x5f453b.className = "ios-alert-btns";
        var _0x200bd4 = document.createElement("button");
        _0x200bd4.type = "button";
        _0x200bd4.className = "ios-alert-btn ios-alert-cancel";
        _0x200bd4.textContent = "取消";
        var _0xa3e506 = document.createElement("button");
        _0xa3e506.type = "button";
        _0xa3e506.className = "ios-alert-btn ios-alert-ok";
        _0xa3e506.textContent = "好";
        var _0x3f6966 = false;
        function _0xaac688(_0x18156b) {
          if (_0x3f6966) {
            return;
          }
          _0x3f6966 = true;
          try {
            _0x4bb635.classList.remove("show");
          } catch (_0x1ff373) {}
          ;
          setTimeout(function () {
            try {
              _0x4bb635.remove();
            } catch (_0xedff07) {}
          }, 200);
          _0x3f5e31(_0x18156b);
        }
        _0x200bd4.onclick = function (_0x1c6947) {
          if (_0x1c6947) {
            _0x1c6947.stopPropagation();
          }
          _0xaac688(false);
        };
        _0xa3e506.onclick = function (_0x7231a0) {
          if (_0x7231a0) {
            _0x7231a0.stopPropagation();
          }
          _0xaac688(true);
        };
        _0x4bb635.addEventListener("click", function (_0x169559) {
          if (_0x169559.target === _0x4bb635) {
            _0xaac688(false);
          }
        });
        _0x5f453b.appendChild(_0x200bd4);
        _0x5f453b.appendChild(_0xa3e506);
        _0x4e89dd.appendChild(_0x10410a);
        if (_0x34a18b) {
          _0x4e89dd.appendChild(_0x1cc56a);
        }
        _0x4e89dd.appendChild(_0x5f453b);
        _0x4bb635.appendChild(_0x4e89dd);
        document.body.appendChild(_0x4bb635);
        requestAnimationFrame(function () {
          _0x4bb635.classList.add("show");
        });
      });
    }
    function _0x2e0683(_0x9c4b64, _0x38341e, _0x400b73, _0x2eabd4) {
      if (!_0x9c4b64) {
        return;
      }
      _0x9c4b64.innerHTML = "";
      if (!_0x38341e || !_0x38341e.length) {
        _0x9c4b64.innerHTML = "<div class=\"api-mgr-empty\">暂无数据源,点击\"添加\"接入</div>";
        return;
      }
      _0x38341e = _0x38341e.slice().sort(function (_0x13f94e, _0x3e2fef) {
        return (_0x13f94e.priority || 0) - (_0x3e2fef.priority || 0);
      });
      _0x38341e.forEach(function (_0x23450f, _0x2a9e9f) {
        var _0x158816 = document.createElement("div");
        _0x158816.className = "api-mgr-item";
        var _0x5c9ba7 = document.createElement("div");
        _0x5c9ba7.className = "api-mgr-item-info";
        var _0x1372a6 = document.createElement("span");
        _0x1372a6.className = "api-mgr-item-name";
        _0x1372a6.textContent = _0x23450f.name || "未命名";
        var _0x5f9361 = _0x2eabd4 === "danmaku" && _0x23450f.id === "builtin-netlify";
        var _0x5eb713 = document.createElement("span");
        _0x5eb713.className = "api-mgr-item-url";
        _0x5eb713.textContent = _0x5f9361 ? "官方内置源 · 地址受保护" : _0x23450f.baseUrl || "";
        _0x5c9ba7.appendChild(_0x1372a6);
        _0x5c9ba7.appendChild(_0x5eb713);
        var _0xd68087 = document.createElement("div");
        _0xd68087.className = "api-mgr-item-controls";
        var _0xdf5740 = document.createElement("button");
        _0xdf5740.type = "button";
        _0xdf5740.className = "api-mgr-default-btn" + (_0x23450f.id === _0x400b73 ? " api-mgr-default-active" : "");
        _0xdf5740.textContent = "默认";
        _0xdf5740.onclick = function () {
          _0x349c27.invoke(_0x2eabd4 === "danmaku" ? "danmaku-set-default" : "subtitle-set-default", _0x23450f.id).then(_0x295da4).catch(function () {
            _0x2f55c8("操作失败", "⚠️");
          });
        };
        var _0x1caac6 = document.createElement("div");
        _0x1caac6.className = "api-mgr-toggle" + (_0x23450f.enabled !== false ? " active" : "");
        _0x1caac6.title = _0x23450f.enabled !== false ? "点击停用" : "点击启用";
        var _0x23d713 = _0x23450f.auth && _0x23450f.auth.type || "none";
        var _0x3e890c = (_0x23d713 === "apikey" || _0x23d713 === "token") && (!_0x23450f.auth || !_0x23450f.auth.key && !_0x23450f.auth.jwt) && _0x23450f.enabled === false;
        if (_0x3e890c) {
          _0x1caac6.className += " api-mgr-toggle-locked";
          _0x1caac6.title = "未配置 API 凭据, 无法开启 — 点击展开配置";
        }
        _0x1caac6.onclick = function () {
          if (_0x3e890c) {
            if (_0x37bf00 && typeof _0x37bf00.onclick === "function") {
              _0x37bf00.onclick();
            }
            return;
          }
          var _0x4c5afb = Object.assign({}, _0x23450f, {
            enabled: _0x23450f.enabled === false
          });
          _0x349c27.invoke(_0x2eabd4 === "danmaku" ? "danmaku-upsert-provider" : "subtitle-upsert-provider", _0x4c5afb).then(_0x295da4).catch(function () {
            _0x2f55c8("操作失败", "⚠️");
          });
        };
        var _0x1db189 = document.createElement("button");
        _0x1db189.type = "button";
        _0x1db189.className = "api-mgr-order-btn";
        _0x1db189.title = "上移";
        _0x1db189.innerHTML = _0x2de580;
        if (_0x2a9e9f === 0) {
          _0x1db189.disabled = true;
        }
        _0x1db189.onclick = function () {
          _0x5b138d(_0x2eabd4, _0x38341e, _0x2a9e9f, _0x2a9e9f - 1);
        };
        var _0x447bfa = document.createElement("button");
        _0x447bfa.type = "button";
        _0x447bfa.className = "api-mgr-order-btn";
        _0x447bfa.title = "下移";
        _0x447bfa.innerHTML = _0x39af25;
        if (_0x2a9e9f === _0x38341e.length - 1) {
          _0x447bfa.disabled = true;
        }
        _0x447bfa.onclick = function () {
          _0x5b138d(_0x2eabd4, _0x38341e, _0x2a9e9f, _0x2a9e9f + 1);
        };
        var _0x354dae = document.createElement("button");
        _0x354dae.type = "button";
        _0x354dae.className = "api-mgr-delete-btn";
        _0x354dae.title = "删除";
        _0x354dae.innerHTML = _0x1f0e91;
        _0x354dae.onclick = function () {
          _0x5c6bdb("你确定吗?", "确定删除数据源\"" + (_0x23450f.name || "") + "\"?删除后将无法恢复。").then(function (_0x1d2c6f) {
            if (!_0x1d2c6f) {
              return;
            }
            _0x349c27.invoke(_0x2eabd4 === "danmaku" ? "danmaku-delete-provider" : "subtitle-delete-provider", _0x23450f.id).then(function () {
              _0x295da4();
              _0x2f55c8("已删除", "");
            }).catch(function () {
              _0x2f55c8("删除失败", "⚠️");
            });
          });
        };
        var _0x1584cb = _0x23450f.auth && _0x23450f.auth.type || "none";
        var _0x37bf00 = null;
        if (_0x1584cb === "apikey" || _0x1584cb === "token") {
          _0x37bf00 = document.createElement("button");
          _0x37bf00.type = "button";
          _0x37bf00.className = "api-mgr-order-btn api-mgr-key-btn" + (_0x23450f.auth && _0x23450f.auth.key ? " api-mgr-key-set" : "");
          _0x37bf00.title = "配置 API " + (_0x1584cb === "token" ? "Token" : "Key") + (_0x23450f.auth && _0x23450f.auth.key ? "(已配置)" : "(未配置)");
          _0x37bf00.innerHTML = _0x8c1efc;
          _0x37bf00.onclick = function () {
            if (_0x158816.querySelector(".api-mgr-key-edit")) {
              try {
                _0x158816.querySelector(".api-mgr-key-edit").remove();
              } catch (_0x2413da) {}
              ;
              return;
            }
            var _0x275c15 = document.createElement("div");
            _0x275c15.className = "api-mgr-key-edit";
            var _0x25884e = document.createElement("input");
            _0x25884e.type = "text";
            _0x25884e.className = "api-mgr-key-input";
            _0x25884e.spellcheck = false;
            _0x25884e.autocomplete = "off";
            _0x25884e.placeholder = _0x1584cb === "token" ? "输入 Token 后保存" : "输入 API Key 后保存";
            _0x25884e.value = _0x23450f.auth && _0x23450f.auth.key || "";
            var _0x1f0aa6 = document.createElement("button");
            _0x1f0aa6.type = "button";
            _0x1f0aa6.className = "api-mgr-key-save";
            _0x1f0aa6.textContent = "保存";
            var _0x5d93a1 = document.createElement("button");
            _0x5d93a1.type = "button";
            _0x5d93a1.className = "api-mgr-key-cancel";
            _0x5d93a1.textContent = "取消";
            _0x1f0aa6.onclick = function () {
              var _0x4a78cd = (_0x25884e.value || "").trim();
              var _0x10fd15 = Object.assign({}, _0x23450f, {
                auth: Object.assign({}, _0x23450f.auth || {}, {
                  type: _0x1584cb,
                  key: _0x4a78cd
                })
              });
              _0x349c27.invoke(_0x2eabd4 === "danmaku" ? "danmaku-upsert-provider" : "subtitle-upsert-provider", _0x10fd15).then(function () {
                if (!_0x4a78cd) {
                  _0x295da4();
                  _0x2f55c8("已清空", "");
                  return;
                }
                _0x2f55c8("已保存, 正在验证…", "⏳");
                var _0xa5a4ff = _0x2eabd4 === "danmaku" ? "danmaku-search-all" : "subtitle-search-all";
                var _0x2922db = _0x2eabd4 === "danmaku" ? "测试" : {
                  keyword: "test",
                  fileName: ""
                };
                _0x349c27.invoke(_0xa5a4ff, _0x2922db).then(function (_0x2c9d17) {
                  var _0x29b030 = true;
                  var _0x3422d5 = "";
                  if (Array.isArray(_0x2c9d17)) {
                    var _0x44aad4 = _0x2c9d17.filter(function (_0x14aa6a) {
                      return _0x14aa6a && _0x14aa6a.providerId === _0x23450f.id;
                    })[0];
                    if (_0x44aad4) {
                      _0x29b030 = _0x44aad4.success !== false;
                      if (!_0x29b030) {
                        _0x3422d5 = String(_0x44aad4.error || "");
                      }
                    }
                  }
                  _0x295da4();
                  if (_0x29b030) {
                    _0x2f55c8("✓ " + (_0x1584cb === "token" ? "Token" : "API Key") + " 有效, 已生效", "✅");
                  } else {
                    _0x2f55c8("⚠️ " + (_0x1584cb === "token" ? "Token" : "Key") + " 可能无效: " + (_0x3422d5 || "搜索返回鉴权错误"), "⚠️");
                  }
                }).catch(function () {
                  _0x295da4();
                  _0x2f55c8("已保存(自动验证请求失败, 可在播放器手动搜索测试)", "⚠️");
                });
              }).catch(function () {
                _0x2f55c8("保存失败", "⚠️");
              });
            };
            _0x5d93a1.onclick = function () {
              try {
                _0x275c15.remove();
              } catch (_0x4ddd4b) {}
            };
            _0x25884e.addEventListener("keydown", function (_0x4d0d84) {
              _0x4d0d84.stopPropagation();
              if (_0x4d0d84.key === "Enter") {
                _0x1f0aa6.onclick();
              } else if (_0x4d0d84.key === "Escape") {
                _0x5d93a1.onclick();
              }
            });
            _0x275c15.appendChild(_0x25884e);
            _0x275c15.appendChild(_0x1f0aa6);
            _0x275c15.appendChild(_0x5d93a1);
            _0x158816.appendChild(_0x275c15);
            setTimeout(function () {
              try {
                _0x25884e.focus();
              } catch (_0x55c0f1) {}
            }, 50);
          };
        }
        var _0x368a97 = null;
        if (_0x2eabd4 === "subtitle" && _0x23450f.protocol === "opensubtitles") {
          var _0x5afb35 = !!_0x23450f.auth && !!_0x23450f.auth.jwt;
          var _0x4737d7 = _0x23450f.auth && _0x23450f.auth.jwtUser || "";
          _0x368a97 = document.createElement("button");
          _0x368a97.type = "button";
          _0x368a97.className = "api-mgr-default-btn" + (_0x5afb35 ? " api-mgr-default-active" : "");
          _0x368a97.textContent = _0x5afb35 ? "已登录" : "登录";
          _0x368a97.title = _0x5afb35 ? "OpenSubtitles 账号: " + _0x4737d7 + "(点击退出)" : "登录 OpenSubtitles 账号提升每日下载配额";
          _0x368a97.onclick = function () {
            if (_0x5afb35) {
              _0x5c6bdb("退出登录?", "退出 OpenSubtitles 账号\"" + _0x4737d7 + "\"后, 下载额度回到匿名档(每IP每日5条)。").then(function (_0x5308aa) {
                if (!_0x5308aa) {
                  return;
                }
                _0x349c27.invoke("subtitle-os-logout").then(function () {
                  _0x295da4();
                  _0x2f55c8("已退出 OpenSubtitles 登录", "");
                }).catch(function () {
                  _0x2f55c8("退出失败", "⚠️");
                });
              });
              return;
            }
            if (_0x158816.querySelector(".api-mgr-key-edit")) {
              try {
                _0x158816.querySelector(".api-mgr-key-edit").remove();
              } catch (_0x17f4b2) {}
              ;
              return;
            }
            var _0x70c0ac = document.createElement("div");
            _0x70c0ac.className = "api-mgr-key-edit";
            var _0x3d5f52 = document.createElement("input");
            _0x3d5f52.type = "text";
            _0x3d5f52.className = "api-mgr-key-input";
            _0x3d5f52.spellcheck = false;
            _0x3d5f52.autocomplete = "off";
            _0x3d5f52.placeholder = "OpenSubtitles 用户名";
            var _0x1a366b = document.createElement("input");
            _0x1a366b.type = "password";
            _0x1a366b.className = "api-mgr-key-input";
            _0x1a366b.placeholder = "密码(仅本次登录用, 不保存)";
            var _0x472323 = document.createElement("button");
            _0x472323.type = "button";
            _0x472323.className = "api-mgr-key-save";
            _0x472323.textContent = "登录";
            var _0x5a88c0 = document.createElement("button");
            _0x5a88c0.type = "button";
            _0x5a88c0.className = "api-mgr-key-cancel";
            _0x5a88c0.textContent = "取消";
            _0x472323.onclick = function () {
              var _0xa6b713 = (_0x3d5f52.value || "").trim();
              var _0x25f03a = _0x1a366b.value || "";
              if (!_0xa6b713 || !_0x25f03a) {
                _0x2f55c8("请输入用户名与密码", "⚠️");
                return;
              }
              _0x472323.disabled = true;
              _0x472323.textContent = "登录中…";
              _0x349c27.invoke("subtitle-os-login", {
                username: _0xa6b713,
                password: _0x25f03a
              }).then(function (_0xe70fcb) {
                _0x472323.disabled = false;
                _0x472323.textContent = "登录";
                if (_0xe70fcb && _0xe70fcb.success) {
                  _0x295da4();
                  _0x2f55c8("✓ 已登录 OpenSubtitles: " + (_0xe70fcb.user || _0xa6b713) + (_0xe70fcb.allowedDownloads ? " · 每日下载 " + _0xe70fcb.allowedDownloads + " 条" : ""), "✅");
                } else {
                  _0x2f55c8("登录失败: " + (_0xe70fcb && _0xe70fcb.error || "未知错误"), "⚠️");
                }
              }).catch(function (_0x2ef0a0) {
                _0x472323.disabled = false;
                _0x472323.textContent = "登录";
                _0x2f55c8("登录失败: " + (_0x2ef0a0 && _0x2ef0a0.message || _0x2ef0a0), "⚠️");
              });
            };
            _0x5a88c0.onclick = function () {
              try {
                _0x70c0ac.remove();
              } catch (_0x5cb3b1) {}
            };
            [_0x3d5f52, _0x1a366b].forEach(function (_0x5e4a15) {
              _0x5e4a15.addEventListener("keydown", function (_0x3ff94b) {
                _0x3ff94b.stopPropagation();
                if (_0x3ff94b.key === "Enter") {
                  _0x472323.onclick();
                } else if (_0x3ff94b.key === "Escape") {
                  _0x5a88c0.onclick();
                }
              });
            });
            _0x70c0ac.appendChild(_0x3d5f52);
            _0x70c0ac.appendChild(_0x1a366b);
            _0x70c0ac.appendChild(_0x472323);
            _0x70c0ac.appendChild(_0x5a88c0);
            _0x158816.appendChild(_0x70c0ac);
            setTimeout(function () {
              try {
                _0x3d5f52.focus();
              } catch (_0x4235e1) {}
            }, 50);
          };
        }
        _0xd68087.appendChild(_0xdf5740);
        _0xd68087.appendChild(_0x1caac6);
        if (_0x37bf00) {
          _0xd68087.appendChild(_0x37bf00);
        }
        if (_0x368a97) {
          _0xd68087.appendChild(_0x368a97);
        }
        _0xd68087.appendChild(_0x1db189);
        _0xd68087.appendChild(_0x447bfa);
        if (!_0x5f9361) {
          _0xd68087.appendChild(_0x354dae);
        }
        _0x158816.appendChild(_0x5c9ba7);
        _0x158816.appendChild(_0xd68087);
        _0x9c4b64.appendChild(_0x158816);
      });
    }
    function _0x295da4() {
      if (!_0x3dac1b) {
        return;
      }
      var _0x1f4732 = _0x3dac1b;
      var _0x527ecd = _0x42fed5;
      _0x349c27.invoke(_0x527ecd === "danmaku" ? "danmaku-list-providers" : "subtitle-list-providers").then(function (_0x9d0d6f) {
        if (!_0x9d0d6f) {
          return;
        }
        _0x2e0683(_0x1f4732, _0x9d0d6f.providers || [], _0x9d0d6f.defaultId || "", _0x527ecd);
      }).catch(function () {
        if (_0x1f4732) {
          _0x1f4732.innerHTML = "<div class=\"api-mgr-empty\">加载失败</div>";
        }
      });
    }
    function _0x5b138d(_0x5ee1f6, _0x365ffc, _0x4238f7, _0xf16eb0) {
      var _0x591fa7 = _0x365ffc.map(function (_0x55747c) {
        return _0x55747c.id;
      });
      var _0x404cf1 = _0x591fa7[_0x4238f7];
      _0x591fa7[_0x4238f7] = _0x591fa7[_0xf16eb0];
      _0x591fa7[_0xf16eb0] = _0x404cf1;
      _0x349c27.invoke(_0x5ee1f6 === "danmaku" ? "danmaku-reorder-priority" : "subtitle-reorder-priority", _0x591fa7).then(_0x295da4).catch(function () {
        _0x2f55c8("排序失败", "⚠️");
      });
    }
    var _0x5b3a78 = "danmaku";
    var _0x311e59 = false;
    function _0x4e74fc(_0x32c528) {
      _0x5b3a78 = _0x32c528;
      if (_0x3812f2("apiMgrModalTitle")) {
        _0x3812f2("apiMgrModalTitle").textContent = _0x32c528 === "danmaku" ? "添加弹幕 API 源" : "添加字幕 API 源";
      }
      ["apiMgrName", "apiMgrUrl", "apiMgrAppId", "apiMgrAppSecret", "apiMgrApiKey"].forEach(function (_0x582011) {
        var _0x2e89db = _0x3812f2(_0x582011);
        if (_0x2e89db) {
          _0x2e89db.value = "";
        }
      });
      var _0x16ff34 = _0x3812f2("apiMgrHint");
      if (_0x16ff34) {
        _0x16ff34.textContent = "";
        _0x16ff34.className = "api-mgr-hint";
      }
      if (_0x3812f2("apiMgrAdv")) {
        _0x3812f2("apiMgrAdv").classList.remove("show");
      }
      if (_0x3812f2("apiMgrAdvToggle")) {
        _0x3812f2("apiMgrAdvToggle").textContent = "▸ 高级 (dandanplay 签名鉴权)";
        _0x3812f2("apiMgrAdvToggle").style.display = _0x32c528 === "danmaku" ? "" : "none";
      }
      if (_0x3812f2("apiMgrKeyField")) {
        _0x3812f2("apiMgrKeyField").style.display = _0x32c528 === "subtitle" ? "" : "none";
      }
      _0x3b81a2(_0x32c528);
    }
    var _0x20cef7 = null;
    var _0x1f5c42 = false;
    function _0x4cf4a4() {
      if (_0x20cef7 && document.body.contains(_0x20cef7)) {
        return _0x20cef7;
      }
      var _0x429bec = document.createElement("div");
      _0x429bec.className = "api-mgr-dd-list";
      _0x429bec.id = "apiMgrProtocolList";
      _0x429bec.style.display = "none";
      _0x429bec.onclick = function (_0x6ea2e5) {
        _0x6ea2e5.stopPropagation();
      };
      document.body.appendChild(_0x429bec);
      _0x20cef7 = _0x429bec;
      return _0x429bec;
    }
    function _0x497150() {
      var _0xc99b12 = _0x3812f2("apiMgrProtocolBox");
      if (_0xc99b12) {
        _0xc99b12.classList.remove("open");
      }
      if (_0x20cef7) {
        _0x20cef7.style.display = "none";
      }
    }
    function _0x1fd100() {
      var _0x15759a = _0x3812f2("apiMgrProtocolBox");
      var _0x1f8804 = _0x20cef7;
      if (!_0x15759a || !_0x1f8804) {
        return;
      }
      var _0x233670 = _0x15759a.getBoundingClientRect();
      _0x1f8804.style.position = "fixed";
      _0x1f8804.style.left = _0x233670.left + "px";
      _0x1f8804.style.top = _0x233670.bottom + 6 + "px";
      _0x1f8804.style.width = _0x233670.width + "px";
      _0x1f8804.style.display = "block";
      _0x15759a.classList.add("open");
    }
    function _0x3b81a2(_0x462097) {
      var _0x4369c5 = _0x3812f2("apiMgrProtocol");
      var _0x51b7c5 = _0x3812f2("apiMgrProtocolBox");
      var _0x5a1f61 = _0x3812f2("apiMgrProtocolLabel");
      if (!_0x4369c5 || !_0x51b7c5 || !_0x5a1f61) {
        return;
      }
      var _0x4913a0 = _0x4cf4a4();
      var _0x1f919e = _0x462097 === "danmaku" ? [["dandanplay-v2", "弹弹Play (DanDanPlay · AppId+Secret 签名)"], ["custom-http", "自定义 HTTP 弹幕源 (兼容 DanDanPlay 式接口)"]] : [["opensubtitles", "OpenSubtitles (API Key)"], ["assrt", "assrt 射手 (Token)"], ["shooter", "Shooter 射手 (按文件, 免 key)"]];
      function _0x66ef1a(_0x3476bc, _0xacedbe) {
        _0x4369c5.value = _0x3476bc;
        _0x5a1f61.textContent = _0xacedbe;
        Array.prototype.forEach.call(_0x4913a0.children, function (_0x5a0696) {
          _0x5a0696.classList.toggle("selected", _0x5a0696.getAttribute("data-value") === _0x3476bc);
        });
        _0x4e20ea();
      }
      _0x4913a0.innerHTML = _0x1f919e.map(function (_0x2de820) {
        return "<div class=\"api-mgr-dd-opt\" data-value=\"" + _0x2de820[0] + "\"></div>";
      }).join("");
      Array.prototype.forEach.call(_0x4913a0.children, function (_0x16f600, _0xae6853) {
        _0x16f600.textContent = _0x1f919e[_0xae6853][1];
        _0x16f600.onclick = function (_0x4576e7) {
          _0x4576e7.stopPropagation();
          _0x66ef1a(_0x1f919e[_0xae6853][0], _0x1f919e[_0xae6853][1]);
          _0x497150();
        };
      });
      _0x66ef1a(_0x1f919e[0][0], _0x1f919e[0][1]);
      _0x51b7c5.onclick = function (_0x1b5fd0) {
        _0x1b5fd0.stopPropagation();
        if (_0x20cef7 && _0x20cef7.style.display !== "none") {
          _0x497150();
        } else {
          _0x1fd100();
        }
      };
      if (!_0x1f5c42) {
        _0x1f5c42 = true;
        document.addEventListener("click", _0x497150);
        document.addEventListener("keydown", function (_0x1f7be2) {
          if (_0x1f7be2.key === "Escape") {
            _0x497150();
          }
        });
        window.addEventListener("resize", _0x497150);
        window.addEventListener("scroll", _0x497150, true);
      }
    }
    function _0x4e20ea() {
      var _0x2f8dcb = _0x3812f2("apiMgrProtocol");
      var _0x41d5f4 = _0x2f8dcb ? _0x2f8dcb.value : "custom-http";
      var _0x3c7f6f = _0x41d5f4 === "opensubtitles" || _0x41d5f4 === "assrt" || _0x41d5f4 === "custom-http";
      var _0x5365a8 = _0x41d5f4 === "dandanplay-v2";
      if (_0x3812f2("apiMgrKeyField")) {
        _0x3812f2("apiMgrKeyField").style.display = _0x3c7f6f ? "" : "none";
      }
      if (_0x3812f2("apiMgrKeyLabel")) {
        _0x3812f2("apiMgrKeyLabel").textContent = _0x41d5f4 === "assrt" ? "API Token" : "API Key";
      }
      if (_0x3812f2("apiMgrAdvToggle")) {
        _0x3812f2("apiMgrAdvToggle").style.display = _0x5365a8 ? "" : "none";
      }
      if (!_0x5365a8 && _0x3812f2("apiMgrAdv")) {
        _0x3812f2("apiMgrAdv").classList.remove("show");
      }
    }
    function _0x2caa5b(_0x242bd4, _0x4534c4) {
      var _0xe8ec69 = _0x4534c4 && _0x4534c4.protocol;
      if (_0xe8ec69 === "shooter" || _0xe8ec69 === "custom-http" || !_0xe8ec69) {
        return Promise.resolve({
          skip: true
        });
      }
      var _0x1ea949 = _0x242bd4 === "danmaku" ? "danmaku-search-all" : "subtitle-search-all";
      var _0x392abd = _0x242bd4 === "danmaku" ? "测试" : {
        keyword: "test",
        fileName: ""
      };
      return _0x349c27.invoke(_0x1ea949, _0x392abd).then(function (_0x107077) {
        if (!Array.isArray(_0x107077)) {
          return {
            ok: true,
            msg: "无返回(无法判定)"
          };
        }
        var _0x2c9d13 = _0x107077.filter(function (_0x3f89d6) {
          return _0x3f89d6 && _0x3f89d6.providerId === _0x4534c4.id;
        })[0];
        if (!_0x2c9d13) {
          return {
            ok: true,
            msg: "无该源返回组(无法判定)"
          };
        }
        if (_0x2c9d13.success === false) {
          return {
            ok: false,
            msg: String(_0x2c9d13.error || "鉴权失败")
          };
        }
        return {
          ok: true
        };
      }).catch(function (_0x45b8b3) {
        return {
          ok: true,
          msg: "验证请求失败: " + (_0x45b8b3 && _0x45b8b3.message || _0x45b8b3)
        };
      });
    }
    var _0x46e0d1 = null;
    var _0x22f365 = null;
    var _0xaa8fa7 = null;
    function _0x5b6e7d() {
      if (!_0x46e0d1) {
        var _0xa8f5a2 = _0x3812f2("apiMgrModalOverlay");
        _0x46e0d1 = _0xa8f5a2 ? _0xa8f5a2.querySelector(".api-mgr-modal") : null;
      }
      return _0x46e0d1;
    }
    function _0x12c85a() {
      var _0x442607 = _0x5b6e7d();
      var _0x398963 = _0x3812f2("apiMgrModalOverlay");
      if (_0x442607 && _0x398963 && _0x442607.parentNode !== _0x398963) {
        _0x398963.appendChild(_0x442607);
      }
    }
    function _0x5ebca1(_0x4a4713, _0x4fbbe6, _0x5cc5d8) {
      _0x12c85a();
      var _0x5233cb = _0x5b6e7d();
      if (!_0x5233cb || !_0x4fbbe6) {
        return;
      }
      _0x4fbbe6.appendChild(_0x5233cb);
      _0x22f365 = _0x4fbbe6;
      _0xaa8fa7 = _0x5cc5d8;
      _0x4e74fc(_0x4a4713);
      _0x4fbbe6.classList.add("expanded");
      if (_0x5cc5d8) {
        _0x5cc5d8.classList.add("api-mgr-add-active");
      }
      setTimeout(function () {
        try {
          _0x3812f2("apiMgrName").focus();
        } catch (_0x19c276) {}
      }, 80);
    }
    function _0xef6196() {
      if (_0x22f365) {
        _0x22f365.classList.remove("expanded");
      }
      if (_0xaa8fa7) {
        _0xaa8fa7.classList.remove("api-mgr-add-active");
      }
      _0x12c85a();
      _0x22f365 = null;
      _0xaa8fa7 = null;
    }
    function _0x5a8076(_0x33a2f6, _0x3f9225, _0x5ba486) {
      if (_0x22f365 === _0x3f9225 && _0x3f9225.classList.contains("expanded")) {
        _0xef6196();
      } else {
        _0x5ebca1(_0x33a2f6, _0x3f9225, _0x5ba486);
      }
    }
    function _0x4fa1bc() {
      if (_0x311e59) {
        return;
      }
      var _0x3e5212 = (_0x3812f2("apiMgrName").value || "").trim();
      var _0x11a11e = (_0x3812f2("apiMgrUrl").value || "").trim();
      var _0x150e26 = _0x3812f2("apiMgrHint");
      if (!_0x3e5212) {
        _0x150e26.textContent = "请填写名称";
        _0x150e26.className = "api-mgr-hint api-mgr-hint-fail";
        _0x3812f2("apiMgrName").focus();
        return;
      }
      if (!/^https?:\/\/.+/.test(_0x11a11e)) {
        _0x150e26.textContent = "地址需以 http:// 或 https:// 开头";
        _0x150e26.className = "api-mgr-hint api-mgr-hint-fail";
        _0x3812f2("apiMgrUrl").focus();
        return;
      }
      var _0xb47c1d = _0x3812f2("apiMgrProtocol") && _0x3812f2("apiMgrProtocol").value || "custom-http";
      var _0x4fe59f = {
        type: "none"
      };
      if (_0xb47c1d === "dandanplay-v2") {
        var _0x3ba5d0 = (_0x3812f2("apiMgrAppId").value || "").trim();
        var _0x3b10d2 = (_0x3812f2("apiMgrAppSecret").value || "").trim();
        if (_0x3ba5d0 && _0x3b10d2) {
          _0x4fe59f = {
            type: "appid-secret",
            appId: _0x3ba5d0,
            appSecret: _0x3b10d2
          };
        }
      } else if (_0xb47c1d === "opensubtitles") {
        var _0xcdb223 = (_0x3812f2("apiMgrApiKey").value || "").trim();
        if (_0xcdb223) {
          _0x4fe59f = {
            type: "apikey",
            key: _0xcdb223
          };
        }
      } else if (_0xb47c1d === "assrt") {
        var _0xae21fe = (_0x3812f2("apiMgrApiKey").value || "").trim();
        if (_0xae21fe) {
          _0x4fe59f = {
            type: "token",
            key: _0xae21fe
          };
        }
      } else if (_0xb47c1d === "shooter") {
        _0x4fe59f = {
          type: "none"
        };
      } else if (_0x5b3a78 === "danmaku") {
        var _0x21c5e7 = (_0x3812f2("apiMgrAppId").value || "").trim();
        var _0x18ffb8 = (_0x3812f2("apiMgrAppSecret").value || "").trim();
        if (_0x21c5e7 && _0x18ffb8) {
          _0x4fe59f = {
            type: "appid-secret",
            appId: _0x21c5e7,
            appSecret: _0x18ffb8
          };
        }
      } else {
        var _0x23443a = (_0x3812f2("apiMgrApiKey").value || "").trim();
        if (_0x23443a) {
          _0x4fe59f = {
            type: "apikey",
            key: _0x23443a
          };
        }
      }
      var _0x3a0cd2 = {
        id: "custom_" + Date.now(),
        name: _0x3e5212,
        protocol: _0xb47c1d,
        baseUrl: _0x11a11e,
        auth: _0x4fe59f,
        enabled: true,
        priority: 999
      };
      _0x311e59 = true;
      _0x3812f2("apiMgrOk").disabled = true;
      _0x150e26.textContent = "正在接入…";
      _0x150e26.className = "api-mgr-hint";
      _0x349c27.invoke(_0x5b3a78 === "danmaku" ? "danmaku-upsert-provider" : "subtitle-upsert-provider", _0x3a0cd2).then(function (_0x4dca0b) {
        _0x311e59 = false;
        _0x3812f2("apiMgrOk").disabled = false;
        if (_0x4dca0b && _0x4dca0b.ok === false) {
          _0x150e26.textContent = _0x4dca0b.error || "接入失败";
          _0x150e26.className = "api-mgr-hint api-mgr-hint-fail";
          return;
        }
        if (_0x5b3a78 === "danmaku") {
          _0x349c27.invoke("danmaku-set-default", _0x3a0cd2.id).catch(function () {});
        }
        _0x150e26.textContent = "接入成功, 正在验证…";
        _0x150e26.className = "api-mgr-hint api-mgr-hint-ok";
        _0x2caa5b(_0x5b3a78, _0x3a0cd2).then(function (_0x27630e) {
          var _0x39c297 = _0x5b3a78 === "danmaku" ? "并设为默认" : "";
          if (_0x27630e.skip) {
            _0x2f55c8(_0x3e5212 + " 已接入" + _0x39c297, "");
          } else if (_0x27630e.ok) {
            _0x2f55c8(_0x3e5212 + " 已接入" + _0x39c297 + " ✓ 鉴权通过", "");
          } else {
            _0x2f55c8(_0x3e5212 + " 已接入" + _0x39c297 + ", ⚠️ 鉴权可能无效: " + (_0x27630e.msg || "未通过"), "");
          }
          setTimeout(function () {
            _0xef6196();
            _0x295da4();
          }, 400);
        });
      }).catch(function (_0x486c4f) {
        _0x311e59 = false;
        _0x3812f2("apiMgrOk").disabled = false;
        _0x150e26.textContent = "接入失败: " + (_0x486c4f && _0x486c4f.message || _0x486c4f);
        _0x150e26.className = "api-mgr-hint api-mgr-hint-fail";
      });
    }
    var _0xd990b3 = _0x3812f2("apiMgrCancel");
    if (_0xd990b3) {
      _0xd990b3.onclick = _0xef6196;
    }
    var _0x298d4c = _0x3812f2("apiMgrOk");
    if (_0x298d4c) {
      _0x298d4c.onclick = _0x4fa1bc;
    }
    var _0x3c0c12 = _0x3812f2("apiMgrAdvToggle");
    if (_0x3c0c12) {
      _0x3c0c12.onclick = function () {
        var _0x1c6a81 = _0x3812f2("apiMgrAdv");
        _0x1c6a81.classList.toggle("show");
        _0x3c0c12.textContent = (_0x1c6a81.classList.contains("show") ? "▾" : "▸") + " 高级 (dandanplay 签名鉴权)";
      };
    }
    var _0x172447 = _0x3812f2("apiMgrModalOverlay");
    if (_0x172447) {
      _0x172447.addEventListener("click", function (_0x1f1136) {
        if (_0x1f1136.target === _0x172447) {
          _0xef6196();
        }
      });
    }
    window._apiMgrOpenModal = _0x4e74fc;
    window._apiMgrToggleInline = _0x5a8076;
    window._apiMgrUnmountInline = function () {
      try {
        _0xef6196();
      } catch (_0x1f6fef) {}
    };
    window._apiMgrLoadInto = function (_0x196c4a, _0x3be5fd) {
      _0x42fed5 = _0x196c4a;
      _0x3dac1b = _0x3be5fd;
      _0x295da4();
    };
  })();
  (async () => {
    try {
      const _0x115693 = window.electronAPI || (typeof require !== "undefined" ? require("electron").ipcRenderer : null);
      if (!_0x115693) {
        return;
      }
      const _0x824655 = await _0x115693.invoke("get-danmaku-api-url");
      if (_0x351c91) {
        _0x351c91.textContent = _0x824655 && _0x824655.trim() ? "自定义" : "默认";
      }
    } catch (_0x2e46d0) {}
  })();
  _0x19d808(_0x450cba, () => {
    manualCheckUpdate();
  });
  _0x19d808(_0x1d58cc, () => {
    openFeedbackDialog();
  });
  _0x19d808(_0x6f7ec8, () => {
    try {
      if (typeof window.cinemaResetOnboarding === "function") {
        try {
          if (typeof _0x32f592 === "function") {
            _0x32f592();
          }
        } catch (_0x493848) {}
        setTimeout(function () {
          window.cinemaResetOnboarding();
        }, 250);
      } else if (window._showToast) {
        window._showToast("引导模块未就绪，请稍后再试", "⚠️");
      }
    } catch (_0x2d1c6d) {
      console.warn("[ResetOnboarding] 触发失败:", _0x2d1c6d && _0x2d1c6d.message);
      if (window._showToast) {
        window._showToast("重置引导失败：" + (_0x2d1c6d && _0x2d1c6d.message || "未知错误"), "⚠️");
      }
    }
  });
  (function _0x3f3fd6() {
    if (!window.__csSpaInited__) {
      window.__csSpaInited__ = true;
    } else {
      return;
    }
    const _0x56e1b2 = document.getElementById("settingsPanel");
    if (!_0x56e1b2) {
      return;
    }
    let _0x2aaab0 = null;
    function _0x4969b3(_0xd6c438) {
      try {
        _0x565d61(false);
      } catch (_0x42ef57) {}
      if (typeof _0x927254 === "function") {
        try {
          _0x927254();
        } catch (_0x33081b) {}
      }
      _0x2aaab0 = null;
      _0x56e1b2.querySelectorAll(".cs-sidebar-nav-item").forEach(_0x15517c => {
        _0x15517c.classList.toggle("active", _0x15517c.dataset.tab === _0xd6c438);
      });
      _0x56e1b2.querySelectorAll(".cs-tab-panel").forEach(_0x3b507d => {
        _0x3b507d.classList.toggle("active", _0x3b507d.dataset.panel === _0xd6c438);
      });
      if (_0xd6c438 === "about") {
        _0x3621a5();
      }
      if (_0xd6c438 === "advanced" && typeof window.__pwRefreshAutostartUi === "function") {
        window.__pwRefreshAutostartUi();
      }
    }
    _0x56e1b2.querySelectorAll(".cs-sidebar-nav-item").forEach(_0xfcb335 => {
      _0xfcb335.addEventListener("click", _0x2336af => {
        _0x2336af.stopPropagation();
        _0x4969b3(_0xfcb335.dataset.tab);
      });
    });
    function _0x182ff5() {
      const _0x35f5fa = {
        settingsGroupDisplay: "displaySubPanelHost",
        settingsGroupQuality: "qualitySubPanelHost",
        settingsGroupAdvanced: "advancedSubPanelHost"
      };
      Object.entries(_0x35f5fa).forEach(([_0x15e067, _0x4f97fb]) => {
        const _0xe7b4ee = document.getElementById(_0x15e067);
        const _0x5b29d6 = document.getElementById(_0x4f97fb);
        if (!_0xe7b4ee || !_0x5b29d6) {
          return;
        }
        const _0x10dc73 = _0xe7b4ee.classList.contains("expanded");
        _0x5b29d6.classList.toggle("expanded", _0x10dc73);
      });
      if (!_0x2aaab0) {
        return;
      }
      const _0x40a5ec = _0x56e1b2.querySelector("#settingsGroupDisplay.expanded, #settingsGroupQuality.expanded, #settingsGroupAdvanced.expanded");
      if (!_0x40a5ec) {
        return;
      }
      const _0x339f1c = _0x35f5fa[_0x40a5ec.id];
      const _0x370d1d = document.getElementById(_0x339f1c);
      if (!_0x370d1d) {
        return;
      }
      _0x370d1d.style.display = "flex";
      _0x370d1d.style.opacity = "1";
      _0x370d1d.style.transform = "scale(1) translateY(0)";
      _0x370d1d.style.pointerEvents = "auto";
      const _0x20ba97 = _0x2aaab0.getBoundingClientRect();
      const _0x42c814 = _0x56e1b2.getBoundingClientRect();
      const _0x35cc0b = 280;
      const _0xa06d10 = _0x20ba97.bottom - _0x42c814.top + 4;
      let _0x35be7a = _0x2aaab0.classList.contains("cs-card-header-select") ? _0x20ba97.left - _0x42c814.left : _0x20ba97.right - _0x42c814.left - _0x35cc0b;
      if (_0x35be7a < 16) {
        _0x35be7a = 16;
      }
      const _0x35b146 = _0x42c814.height - 100;
      _0x370d1d.style.position = "absolute";
      _0x370d1d.style.top = _0xa06d10 + "px";
      _0x370d1d.style.left = _0x35be7a + "px";
      _0x370d1d.style.width = _0x35cc0b + "px";
      _0x370d1d.style.maxHeight = _0x42c814.height - _0xa06d10 - 16 + "px";
    }
    function _0x222a20() {
      ["displaySubPanelHost", "qualitySubPanelHost", "advancedSubPanelHost"].forEach(_0x3e835e => {
        const _0x404bd5 = document.getElementById(_0x3e835e);
        if (!_0x404bd5) {
          return;
        }
        _0x404bd5.style.display = "none";
        _0x404bd5.style.opacity = "0";
        _0x404bd5.style.pointerEvents = "none";
      });
    }
    _0x222a20();
    const _0x39903b = ["settingsGroupDisplay", "settingsGroupQuality", "settingsGroupAdvanced"];
    _0x39903b.forEach(_0x328c02 => {
      const _0x3e85b4 = document.getElementById(_0x328c02);
      if (!_0x3e85b4) {
        return;
      }
      const _0x5cade9 = new MutationObserver(_0x5e92c7 => {
        for (const _0x318470 of _0x5e92c7) {
          if (_0x318470.attributeName === "class") {
            if (_0x3e85b4.classList.contains("expanded")) {
              requestAnimationFrame(() => {
                _0x182ff5();
                _0x56e1b2.querySelectorAll(".cs-active-trigger").forEach(_0x1dc48f => _0x1dc48f.classList.remove("cs-active-trigger"));
                if (_0x2aaab0) {
                  _0x2aaab0.classList.add("cs-active-trigger");
                }
              });
            } else {
              _0x222a20();
              _0x56e1b2.querySelectorAll(".cs-active-trigger").forEach(_0x597692 => _0x597692.classList.remove("cs-active-trigger"));
            }
          }
        }
      });
      _0x5cade9.observe(_0x3e85b4, {
        attributes: true,
        attributeFilter: ["class"]
      });
    });
    _0x56e1b2.querySelectorAll(".settings-row-simple").forEach(_0x492088 => {
      _0x492088.addEventListener("click", () => {
        _0x2aaab0 = _0x492088;
      }, true);
    });
    const _0x12ea6d = _0x56e1b2.querySelector("#settingPlayerEngineRow");
    if (_0x12ea6d) {
      _0x12ea6d.addEventListener("click", () => {
        _0x2aaab0 = _0x12ea6d;
      }, true);
    }
    const _0x4cb260 = _0x56e1b2.querySelector(".cs-body");
    if (_0x4cb260) {
      _0x4cb260.addEventListener("click", _0x38e3ff => {
        if (!_0x38e3ff.target.closest(".settings-row-simple") && !_0x38e3ff.target.closest(".settings-sub-panel") && !_0x38e3ff.target.closest(".cs-sidebar-nav-item") && !_0x38e3ff.target.closest(".cs-copy-btn") && !_0x38e3ff.target.closest("[data-doc]") && !_0x38e3ff.target.closest("#aboutDocBackBtn")) {
          if (typeof _0x927254 === "function") {
            try {
              _0x927254();
            } catch (_0x3ef376) {}
          }
        }
      });
    }
    _0x56e1b2.querySelectorAll(".cs-copy-btn").forEach(_0x5379a4 => {
      _0x5379a4.addEventListener("click", _0x49d2ec => {
        _0x49d2ec.stopPropagation();
        const _0x30cc81 = _0x5379a4.dataset.copy;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(_0x30cc81).then(() => {
            try {
              _0x2f55c8("已复制：" + _0x30cc81, "📋");
            } catch (_0x1ade92) {}
          }, () => _0x307def(_0x30cc81));
        } else {
          _0x307def(_0x30cc81);
        }
      });
    });
    function _0x307def(_0x37133c) {
      const _0x24b890 = document.createElement("textarea");
      _0x24b890.value = _0x37133c;
      document.body.appendChild(_0x24b890);
      _0x24b890.select();
      try {
        document.execCommand("copy");
        try {
          _0x2f55c8("已复制：" + _0x37133c, "📋");
        } catch (_0x146b0b) {}
      } catch (_0xd09ec) {
        try {
          _0x2f55c8("复制失败", "⚠️");
        } catch (_0x5e77ed) {}
      }
      _0x24b890.remove();
    }
    function _0x2a0e42(_0x1ac88f) {
      try {
        var _0x18fbf5 = typeof AGREEMENT_CONTENT !== "undefined" ? AGREEMENT_CONTENT : typeof window !== "undefined" && window.AGREEMENT_CONTENT ? window.AGREEMENT_CONTENT : null;
        if (!_0x18fbf5) {
          return null;
        }
        var _0x325f17 = _0x1ac88f === "terms" ? "agreement" : _0x1ac88f === "privacy" ? "privacy" : null;
        if (!_0x325f17 || !_0x18fbf5[_0x325f17]) {
          return null;
        }
        return _0x18fbf5[_0x325f17];
      } catch (_0x432834) {
        return null;
      }
    }
    _0x56e1b2.querySelectorAll("[data-doc]").forEach(_0x43f0b7 => {
      _0x43f0b7.addEventListener("click", _0x1f9c8b => {
        _0x1f9c8b.stopPropagation();
        const _0x153e62 = _0x43f0b7.dataset.doc;
        const _0x4c5cd3 = _0x2a0e42(_0x153e62);
        if (!_0x4c5cd3) {
          return;
        }
        const _0x3008f3 = document.getElementById("aboutDocTitle");
        const _0x5c8600 = document.getElementById("aboutDocContent");
        if (_0x3008f3) {
          _0x3008f3.textContent = _0x4c5cd3.title || "";
        }
        if (_0x5c8600) {
          var _0x15b510 = _0x4c5cd3.meta ? "<div class=\"doc-meta\">" + _0x4c5cd3.meta + "</div>" : "";
          var _0xf7c37 = _0x15b510 + (_0x4c5cd3.html || "");
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5c8600, _0xf7c37, "set", "I_CLOUD_FEATURE")) {
            _0x5c8600.innerHTML = _0xf7c37;
          }
          _0x5c8600.scrollTop = 0;
        }
        const _0x55f1ba = document.getElementById("aboutMainView");
        const _0x3994d5 = document.getElementById("aboutDocView");
        if (_0x55f1ba) {
          _0x55f1ba.style.display = "none";
        }
        if (_0x3994d5) {
          _0x3994d5.style.display = "block";
        }
      });
    });
    const _0x38ea07 = document.getElementById("aboutDocBackBtn");
    if (_0x38ea07) {
      _0x38ea07.addEventListener("click", _0x3621a5);
    }
    function _0x3621a5() {
      const _0x3f30aa = document.getElementById("aboutMainView");
      const _0x1a659c = document.getElementById("aboutDocView");
      if (_0x3f30aa) {
        _0x3f30aa.style.display = "block";
      }
      if (_0x1a659c) {
        _0x1a659c.style.display = "none";
      }
    }
    var _0x2401a1 = {
      at: 0,
      data: null
    };
    var _0x1a1b3d = "display";
    var _0x2bda82 = false;
    function _0xafc772() {
      var _0x22347a = document.getElementById("csVetWallBtn");
      if (!_0x22347a) {
        return;
      }
      var _0x5a98bc = _0x2401a1.data;
      var _0x4d86cd = !!_0x5a98bc && _0x5a98bc.visible === true && !!Array.isArray(_0x5a98bc.veterans) && !!_0x5a98bc.veterans.length;
      _0x22347a.style.display = _0x4d86cd ? "" : "none";
    }
    async function _0x5804f9(_0x3a93a6) {
      if (!_0x3a93a6 || _0x3a93a6.success !== true) {
        return null;
      }
      if (_0x3a93a6.visible !== true) {
        return {
          visible: false
        };
      }
      if (!Array.isArray(_0x3a93a6.veterans) || !_0x3a93a6.veterans.length) {
        return {
          visible: false
        };
      }
      try {
        var _0x4e89f6 = await window.ipcRenderer.invoke("verify-wall-signature", {
          count: _0x3a93a6.count,
          updated_at: _0x3a93a6.updated_at,
          veterans: _0x3a93a6.veterans,
          sig: _0x3a93a6.sig
        });
        if (_0x4e89f6 !== true) {
          console.warn("[VetWall] 名单签名验证失败, 拒绝展示");
          return {
            visible: false
          };
        }
      } catch (_0x3a6638) {
        return {
          visible: false
        };
      }
      return _0x3a93a6;
    }
    async function _0xcb1e99() {
      try {
        if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.secureApiCall) {
          var _0x5f0f60 = await window.electronAPI.proGuard.secureApiCall("/api/veterans/wall", "GET", null, null);
          if (_0x5f0f60 && _0x5f0f60.success === true) {
            return await _0x5804f9(_0x5f0f60);
          }
        }
      } catch (_0x119261) {}
      try {
        var _0x26f2d6 = typeof window.API_BASE === "string" && window.API_BASE ? window.API_BASE : "https://myvideoplayer.icu";
        var _0x414fff = await fetch(_0x26f2d6 + "/api/veterans/wall", {
          method: "GET",
          headers: {
            Accept: "application/json"
          },
          cache: "no-store"
        });
        var _0xe18ca5 = await _0x414fff.json();
        if (_0xe18ca5 && _0xe18ca5.success === true) {
          return await _0x5804f9(_0xe18ca5);
        }
      } catch (_0x56ebfb) {}
      return null;
    }
    function _0x463455(_0xce4d12) {
      var _0x4ba9f4 = document.getElementById("csVetWallBtn");
      if (!_0x4ba9f4) {
        return;
      }
      var _0xab2b99 = Date.now();
      if (!_0xce4d12 && _0x2401a1.data && _0xab2b99 - _0x2401a1.at < 60000) {
        _0xafc772();
        return;
      }
      if (_0x2bda82) {
        return;
      }
      _0x2bda82 = true;
      _0xcb1e99().then(function (_0x4bb710) {
        _0x2bda82 = false;
        if (_0x4bb710) {
          _0x2401a1 = {
            at: Date.now(),
            data: _0x4bb710
          };
        }
        _0xafc772();
        try {
          if (_0x56e1b2.classList.contains("cs-veteran-open")) {
            _0xf92c93();
          }
        } catch (_0x559f6e) {}
      }).catch(function () {
        _0x2bda82 = false;
      });
    }
    function _0xf92c93() {
      var _0x5d3ccb = document.getElementById("csVetWallGrid");
      var _0x19306e = document.getElementById("csVetWallCount");
      if (!_0x5d3ccb) {
        return;
      }
      _0x5d3ccb.textContent = "";
      var _0x24335c = _0x2401a1.data;
      if (!_0x24335c || _0x24335c.visible !== true || !Array.isArray(_0x24335c.veterans)) {
        return;
      }
      if (_0x19306e) {
        _0x19306e.textContent = String(_0x24335c.count || _0x24335c.veterans.length) + " 位";
      }
      _0x24335c.veterans.forEach(function (_0xcc9857) {
        var _0x4588eb = String(_0xcc9857 && _0xcc9857.n || "").slice(0, 24);
        if (!_0x4588eb) {
          return;
        }
        if (_0x4588eb.indexOf("✱") < 0 && _0x4588eb.indexOf("*") < 0) {
          _0x4588eb = _0x4588eb.charAt(0) + "✱✱✱";
        }
        var _0x48178f = document.createElement("span");
        _0x48178f.className = "cs-vet-chip";
        _0x48178f.textContent = _0x4588eb;
        if (_0xcc9857 && _0xcc9857.s) {
          _0x48178f.title = "入列 " + String(_0xcc9857.s);
        }
        _0x5d3ccb.appendChild(_0x48178f);
      });
    }
    function _0x2e5229() {
      var _0x8caa6e = _0x2401a1.data;
      if (!_0x8caa6e || _0x8caa6e.visible !== true) {
        return;
      }
      try {
        var _0x486085 = _0x56e1b2.querySelector(".cs-sidebar-nav-item.active");
        _0x1a1b3d = _0x486085 && _0x486085.dataset && _0x486085.dataset.tab || "display";
      } catch (_0x77ed9b) {
        _0x1a1b3d = "display";
      }
      if (typeof _0x927254 === "function") {
        try {
          _0x927254();
        } catch (_0x34ef5b) {}
      }
      try {
        _0x3bc637();
      } catch (_0x252db2) {}
      _0x56e1b2.classList.add("cs-veteran-open");
      _0xf92c93();
      _0x463455(true);
    }
    function _0x565d61(_0x2a6143) {
      if (!_0x56e1b2.classList.contains("cs-veteran-open")) {
        return;
      }
      _0x56e1b2.classList.remove("cs-veteran-open");
      if (_0x2a6143) {
        _0x4969b3(_0x1a1b3d);
      }
    }
    (function () {
      var _0x4d9d9e = document.getElementById("csVetWallBtn");
      if (_0x4d9d9e) {
        _0x4d9d9e.addEventListener("click", function (_0x182e06) {
          _0x182e06.stopPropagation();
          _0x2e5229();
        });
      }
      var _0x5e5043 = document.getElementById("csVetWallBackBtn");
      if (_0x5e5043) {
        _0x5e5043.addEventListener("click", function (_0xff19b4) {
          _0xff19b4.stopPropagation();
          _0x565d61(true);
        });
      }
    })();
    document.addEventListener("keydown", _0xffa68f => {
      if (_0xffa68f.key === "Escape" && _0x56e1b2.classList.contains("visible")) {
        if (typeof _0x927254 === "function") {
          try {
            _0x927254();
          } catch (_0x2dc6bd) {}
        }
      }
    });
    function _0x54c48a(_0x340d22) {
      if (!_0x340d22 || _0x340d22._csInited) {
        return;
      }
      _0x340d22._csInited = true;
      const _0x4539dc = _0x340d22.dataset.csDdFor;
      const _0x2ca2c8 = _0x340d22.parentElement && _0x340d22.parentElement.querySelector("select#" + _0x4539dc) || _0x340d22.parentElement && _0x340d22.parentElement.querySelector("select") || (_0x4539dc ? document.getElementById(_0x4539dc) : null);
      const _0x8277e8 = _0x2ca2c8;
      if (!_0x8277e8) {
        return;
      }
      const _0x377d98 = _0x340d22.querySelector(".cs-dd-trigger");
      const _0x109ca3 = _0x340d22.querySelector(".cs-dd-label");
      const _0x790a1c = _0x340d22.querySelector(".cs-dd-menu");
      const _0xf0c74a = _0x340d22.querySelectorAll(".cs-dd-item");
      if (!_0x377d98 || !_0x109ca3 || !_0x790a1c) {
        return;
      }
      function _0x56ed17() {
        const _0xa627da = _0x8277e8.value;
        let _0x9c8e92 = null;
        _0xf0c74a.forEach(_0x5499f7 => {
          const _0x209464 = _0x5499f7.dataset.value === _0xa627da;
          _0x5499f7.classList.toggle("is-selected", _0x209464);
          if (_0x209464) {
            _0x9c8e92 = _0x5499f7;
          }
        });
        if (_0x9c8e92) {
          _0x109ca3.textContent = _0x9c8e92.textContent;
        } else {
          const _0x4ff60e = _0x8277e8.options[_0x8277e8.selectedIndex];
          if (_0x4ff60e) {
            _0x109ca3.textContent = _0x4ff60e.textContent;
          }
        }
      }
      function _0x399bf6() {
        document.querySelectorAll(".cs-dd.open").forEach(_0x162ee2 => {
          if (_0x162ee2 !== _0x340d22) {
            _0x162ee2.classList.remove("open");
          }
        });
        _0x340d22.classList.add("open");
        _0x377d98.setAttribute("aria-expanded", "true");
        _0x790a1c.setAttribute("aria-hidden", "false");
      }
      function _0x3d45fe() {
        _0x340d22.classList.remove("open");
        _0x377d98.setAttribute("aria-expanded", "false");
        _0x790a1c.setAttribute("aria-hidden", "true");
      }
      _0x377d98.addEventListener("click", _0x37215f => {
        _0x37215f.stopPropagation();
        if (_0x340d22.classList.contains("open")) {
          _0x3d45fe();
        } else {
          _0x399bf6();
        }
      });
      _0xf0c74a.forEach(_0x4bb50c => {
        _0x4bb50c.addEventListener("click", _0x5ddeb8 => {
          _0x5ddeb8.stopPropagation();
          const _0x46e84c = _0x4bb50c.dataset.value;
          if (_0x8277e8.value !== _0x46e84c) {
            _0x8277e8.value = _0x46e84c;
            try {
              _0x8277e8.dispatchEvent(new Event("change", {
                bubbles: true
              }));
            } catch (_0x58a074) {
              const _0x999358 = document.createEvent("HTMLEvents");
              _0x999358.initEvent("change", true, false);
              _0x8277e8.dispatchEvent(_0x999358);
            }
          }
          _0x56ed17();
          _0x3d45fe();
        });
      });
      try {
        if (!_0x8277e8._csValueHooked) {
          let _0x40cad7 = null;
          let _0xe247f5 = Object.getPrototypeOf(_0x8277e8);
          while (_0xe247f5 && _0xe247f5 !== Object.prototype) {
            const _0x8b3357 = Object.getOwnPropertyDescriptor(_0xe247f5, "value");
            if (_0x8b3357 && (_0x8b3357.get || _0x8b3357.set)) {
              _0x40cad7 = _0x8b3357;
              break;
            }
            _0xe247f5 = Object.getPrototypeOf(_0xe247f5);
          }
          if (_0x40cad7 && _0x40cad7.set) {
            Object.defineProperty(_0x8277e8, "value", {
              configurable: true,
              get: function () {
                if (_0x40cad7.get) {
                  return _0x40cad7.get.call(this);
                } else {
                  return undefined;
                }
              },
              set: function (_0x4d783e) {
                _0x40cad7.set.call(this, _0x4d783e);
                setTimeout(_0x56ed17, 0);
              }
            });
            _0x8277e8._csValueHooked = true;
          }
        }
      } catch (_0x1f348d) {}
      _0x56ed17();
    }
    document.addEventListener("click", _0x4f687d => {
      if (!document.querySelector(".cs-dd.open")) {
        return;
      }
      if (!_0x4f687d.target.closest(".cs-dd")) {
        document.querySelectorAll(".cs-dd.open").forEach(_0x8651ef => _0x8651ef.classList.remove("open"));
      }
    });
    document.querySelectorAll(".cs-dd").forEach(_0x54c48a);
    const _0x530c21 = new MutationObserver(_0x5100d8 => {
      _0x5100d8.forEach(_0x3248d8 => {
        _0x3248d8.addedNodes.forEach(_0x33d067 => {
          if (_0x33d067.nodeType !== 1) {
            return;
          }
          if (_0x33d067.classList && _0x33d067.classList.contains("cs-dd")) {
            _0x54c48a(_0x33d067);
          }
          if (_0x33d067.querySelectorAll) {
            _0x33d067.querySelectorAll(".cs-dd").forEach(_0x54c48a);
          }
        });
      });
    });
    _0x530c21.observe(_0x56e1b2, {
      childList: true,
      subtree: true
    });
    var _0x164b81 = document.getElementById("settingsOptionList");
    if (_0x164b81) {
      _0x530c21.observe(_0x164b81, {
        childList: true,
        subtree: true
      });
    }
    function _0x3bc637() {
      document.querySelectorAll(".cs-dd.open").forEach(_0x5366a7 => _0x5366a7.classList.remove("open"));
    }
    const _0x27e8b7 = new MutationObserver(() => {
      if (!_0x56e1b2.classList.contains("visible")) {
        _0x222a20();
        _0x56e1b2.querySelectorAll(".cs-active-trigger").forEach(_0x3d61a3 => _0x3d61a3.classList.remove("cs-active-trigger"));
        _0x2aaab0 = null;
        _0x3bc637();
        try {
          _0x565d61(false);
        } catch (_0x557af2) {}
      } else {
        try {
          _0x463455(false);
        } catch (_0x5264c8) {}
        try {
          var _0x4ecadd = document.getElementById("settingPanelUser");
          var _0x373a30 = document.getElementById("settingPanelAvatar");
          if (_0x4ecadd || _0x373a30) {
            var _0xd22367 = null;
            if (typeof CinemaV10 !== "undefined" && CinemaV10.state && CinemaV10.state.isLoggedIn) {
              _0xd22367 = CinemaV10.state.currentUser;
            } else {
              try {
                var _0x1b689e = localStorage.getItem("cinemaV10Session");
                if (_0x1b689e) {
                  var _0x40db0c = JSON.parse(_0x1b689e);
                  _0xd22367 = _0x40db0c && _0x40db0c.data && _0x40db0c.data.user ? _0x40db0c.data.user : _0x40db0c && _0x40db0c.user || null;
                }
              } catch (_0x5799b9) {}
            }
            if (_0x4ecadd && _0xd22367 && _0xd22367.username) {
              _0x4ecadd.textContent = _0xd22367.username;
            }
            if (_0x373a30) {
              var _0x7103f4 = "";
              try {
                if (_0xd22367 && _0xd22367.avatar_url) {
                  _0x7103f4 = _0xd22367.avatar_url;
                } else if (typeof CinemaV10 !== "undefined" && CinemaV10.state && CinemaV10.state.currentAvatarUrl) {
                  _0x7103f4 = CinemaV10.state.currentAvatarUrl;
                }
              } catch (_0x439891) {}
              if (_0x7103f4) {
                _0x373a30.style.backgroundImage = "url('" + _0x7103f4 + "')";
                _0x373a30.style.backgroundSize = "cover";
                _0x373a30.style.backgroundPosition = "center";
                var _0x484b80 = _0x373a30.querySelector("svg");
                if (_0x484b80) {
                  _0x484b80.style.display = "none";
                }
              } else {
                _0x373a30.style.backgroundImage = "";
                var _0x41d995 = _0x373a30.querySelector("svg");
                if (_0x41d995) {
                  _0x41d995.style.display = "";
                }
              }
            }
            try {
              var _0x139738 = document.querySelector(".cs-topbar-left .cs-pro-gold");
              if (_0x139738) {
                var _0x543196 = false;
                var _0x1dabd1 = false;
                if (_0xd22367 && _0xd22367.is_pro) {
                  if (_0xd22367.pro_expire_at === -1 || _0xd22367.pro_expire_at && _0xd22367.pro_expire_at > Date.now()) {
                    _0x543196 = true;
                  }
                  _0x1dabd1 = _0x543196 && !!_0xd22367.is_veteran;
                }
                if (_0x543196) {
                  if (_0x1dabd1) {
                    _0x139738.classList.add("is-veteran");
                    _0x139738.innerHTML = "<span class=\"molu-zh\">元老</span><span class=\"molu-en\">Pro</span>";
                  } else {
                    _0x139738.classList.remove("is-veteran");
                    _0x139738.textContent = "Pro";
                  }
                  _0x139738.style.display = "";
                } else {
                  _0x139738.classList.remove("is-veteran");
                  _0x139738.style.display = "none";
                }
              }
            } catch (_0x4d3a1c) {}
          }
        } catch (_0x885fef) {}
        try {
          var _0x34e667 = document.getElementById("aboutVersionDetail");
          if (_0x34e667) {
            var _0x53f280 = false;
            var _0x514605 = false;
            try {
              if (typeof CinemaV10 !== "undefined" && CinemaV10.state && CinemaV10.state.currentUser && CinemaV10.state.currentUser.is_pro) {
                if (CinemaV10.state.currentUser.pro_expire_at === -1 || CinemaV10.state.currentUser.pro_expire_at && CinemaV10.state.currentUser.pro_expire_at > Date.now()) {
                  _0x53f280 = true;
                }
                _0x514605 = _0x53f280 && !!CinemaV10.state.currentUser.is_veteran;
              }
            } catch (_0x58da22) {}
            var _0x51da40 = "";
            try {
              var _0x1d64ff = document.getElementById("aboutVeteranBadge");
              if (_0x1d64ff) {
                _0x1d64ff.style.display = "none";
              }
            } catch (_0x542a62) {}
            function _0x5f0f12(_0x4add29) {
              var _0x2d99dc = String(_0x4add29 || "1.0.0").replace(/^v/i, "");
              _0x34e667.textContent = "v " + _0x2d99dc + _0x51da40;
            }
            if (typeof window !== "undefined" && window.ipcRenderer && window.ipcRenderer.invoke) {
              window.ipcRenderer.invoke("get-app-version").then(function (_0x369752) {
                _0x5f0f12(_0x369752 || window.CINEMA_VERSION || "1.0.0");
              }).catch(function () {
                _0x5f0f12(window.CINEMA_VERSION || "1.0.0");
              });
            } else {
              _0x5f0f12(window.CINEMA_VERSION || "1.0.0");
            }
          }
        } catch (_0x33633f) {}
      }
    });
    _0x27e8b7.observe(_0x56e1b2, {
      attributes: true,
      attributeFilter: ["class"]
    });
  })();
  (function _0x48b82a() {
    if (!_0x36bb10 || !_0xd1e1db) {
      return;
    }
    var _0x4fd8f4 = _0x53e9cb(localStorage.getItem("cinema_startup_page"));
    if (localStorage.getItem("cinema_startup_page") !== _0x4fd8f4) {
      localStorage.setItem("cinema_startup_page", _0x4fd8f4);
    }
    _0xd1e1db.textContent = _0x89e7f(_0x4fd8f4);
    _0x19d808(_0x36bb10, function () {
      _0x49ad9f("startupPage");
    });
  })();
  let _0x88b6 = localStorage.getItem("cinema_renderer") || "native";
  if (_0x88b6 === "ffmpeg" || _0x88b6 === "webcodecs") {
    _0x88b6 = "native";
    localStorage.setItem("cinema_renderer", "native");
  }
  const _0x10cfb1 = [{
    id: "off",
    label: "关闭",
    sub: "不使用滤镜",
    icon: "off"
  }, {
    id: "enhance",
    label: "PRO Z视界",
    sub: "综合优化画面",
    icon: "enhance"
  }, {
    id: "hdr",
    label: "HDR+视界",
    sub: "SDR→HDR效果模拟",
    icon: "hdr"
  }];
  let _0x221fdd = localStorage.getItem("cinema_filter") || "off";
  const _0x531fad = (() => {
    let _0x5f0918 = false;
    let _0x57c139 = null;
    function _0x37cc4a() {
      try {
        if (window.require) {
          const _0x582a13 = window.require("electron");
          _0x57c139 = _0x582a13.ipcRenderer;
          _0x5f0918 = true;
          console.log("[FFmpeg] Electron环境检测成功");
        }
      } catch (_0x19bea1) {
        _0x5f0918 = false;
      }
    }
    async function _0x3cd324() {
      if (!_0x5f0918 || !_0x57c139) {
        return false;
      }
      try {
        const _0x24f9f8 = await _0x57c139.invoke("ffmpeg-check");
        if (_0x24f9f8 && _0x24f9f8.available) {
          if (_0x24f9f8.bestEncoder) {
            console.log("[FFmpeg] 最佳编码器:", _0x24f9f8.bestEncoder.encoder, "(" + _0x24f9f8.bestEncoder.type + ")");
          }
          return _0x24f9f8;
        }
        return false;
      } catch {
        return false;
      }
    }
    async function _0xa274b1(_0x3f0915) {
      if (!_0x5f0918 || !_0x57c139) {
        return null;
      }
      try {
        return await _0x57c139.invoke("ffmpeg-probe", _0x3f0915);
      } catch {
        return null;
      }
    }
    async function _0x33a5fc(_0x4c0128) {
      if (!_0x5f0918 || !_0x57c139) {
        return [];
      }
      const _0x455e8c = ("subtitles_list_" + _0x4c0128).replace(/[\/\\:?&=]/g, "_");
      try {
        if (typeof CinemaCache !== "undefined" && CinemaCache.read) {
          const _0x13f611 = await CinemaCache.read(CinemaCache.FILES.SUBTITLE_CACHE, _0x455e8c);
          if (_0x13f611 && _0x13f611.subtitles) {
            console.log("[Subtitle] ✓ 从缓存加载字幕列表:", _0x13f611.subtitles.length, "条");
            return _0x13f611.subtitles;
          }
        }
      } catch (_0x5abfc8) {}
      try {
        const _0x4dd8f5 = await _0x57c139.invoke("ffmpeg-get-subtitles", _0x4c0128);
        if (_0x4dd8f5.success) {
          console.log("[Subtitle] 检测到 " + _0x4dd8f5.count + " 条内嵌字幕");
          try {
            if (typeof CinemaCache !== "undefined" && CinemaCache.write) {
              await CinemaCache.write(CinemaCache.FILES.SUBTITLE_CACHE, {
                subtitles: _0x4dd8f5.subtitles,
                timestamp: Date.now()
              }, _0x455e8c);
              console.log("[Subtitle] ✓ 字幕列表已缓存");
            }
          } catch (_0x4f7437) {}
          return _0x4dd8f5.subtitles;
        }
        return [];
      } catch (_0x430543) {
        console.error("[Subtitle] 获取字幕列表失败:", _0x430543);
        return [];
      }
    }
    async function _0x428f06(_0xce838d, _0x55e8b9) {
      if (!_0x5f0918 || !_0x57c139) {
        return null;
      }
      const _0x5c485b = (_0xce838d + "_stream" + _0x55e8b9).replace(/[\/\\:]/g, "_");
      try {
        if (typeof CinemaCache !== "undefined" && CinemaCache.read) {
          const _0x5af5c2 = await CinemaCache.read(CinemaCache.FILES.SUBTITLE_CACHE, _0x5c485b);
          if (_0x5af5c2 && _0x5af5c2.content) {
            console.log("[Subtitle] ✓ 从缓存加载字幕:", _0x5c485b);
            _0x2f55c8("字幕已从缓存加载", "⚡");
            return _0x5af5c2;
          }
        }
      } catch (_0x42af72) {
        console.warn("[Subtitle] 读取缓存失败:", _0x42af72);
      }
      try {
        const _0x1d8885 = _0xce838d && (_0xce838d.startsWith("http://") || _0xce838d.startsWith("https://"));
        let _0x2fef9d;
        if (_0x1d8885) {
          console.log("[Subtitle] 检测到HTTP URL，使用云端字幕提取通道");
          const _0x2e5316 = await _0x57c139.invoke("extract-cloud-subtitle", _0xce838d, _0x55e8b9, []);
          if (_0x2e5316) {
            _0x2fef9d = {
              success: true,
              content: _0x2e5316
            };
          } else {
            _0x2fef9d = {
              success: false,
              error: "extract-cloud-subtitle返回空"
            };
          }
        } else {
          _0x2fef9d = await _0x57c139.invoke("ffmpeg-extract-subtitle", {
            inputPath: _0xce838d,
            subtitleIndex: _0x55e8b9
          });
        }
        if (_0x2fef9d.success) {
          console.log("[Subtitle] 字幕提取成功:", _0x2fef9d.outputPath);
          try {
            if (typeof CinemaCache !== "undefined" && CinemaCache.write && _0x2fef9d.content) {
              await CinemaCache.write(CinemaCache.FILES.SUBTITLE_CACHE, {
                content: _0x2fef9d.content,
                outputPath: _0x2fef9d.outputPath,
                filePath: _0xce838d,
                streamIndex: _0x55e8b9,
                timestamp: Date.now()
              }, _0x5c485b);
              console.log("[Subtitle] ✓ 字幕已缓存:", _0x5c485b);
            }
          } catch (_0x2415bb) {
            console.warn("[Subtitle] 写入缓存失败:", _0x2415bb);
          }
          return _0x2fef9d;
        } else {
          console.error("[Subtitle] 字幕提取失败:", _0x2fef9d.error);
          return null;
        }
      } catch (_0x1659a6) {
        console.error("[Subtitle] 字幕提取异常:", _0x1659a6);
        return null;
      }
    }
    function _0x5c720b(_0x441714, _0x47b52 = "local") {
      if (!_0x441714 || _0x441714.length === 0) {
        return null;
      }
      const _0x16f4d0 = ["简体", "简中", "simplified", "chs", "sc", "zh-hans", "zh-cn", "chinese simplified", "simplified chinese", "普通话", "国语", "mandarin"];
      const _0x33e07d = ["繁体", "繁中", "traditional", "cht", "tc", "zh-hant", "zh-tw", "chinese traditional", "traditional chinese"];
      const _0x293486 = ["chinese", "chi", "zho", "中文", "华语"];
      const _0x2f8224 = ["pgssub", "dvdsub", "dvd_subtitle", "hdmv_pgs", "pgs"];
      function _0x2c273e(_0x5747bc) {
        if (_0x47b52 === "emby") {
          return [_0x5747bc.DisplayTitle || "", _0x5747bc.Title || "", _0x5747bc.Language || "", _0x5747bc.Codec || ""].join(" ").toLowerCase();
        } else {
          return [_0x5747bc.label || "", _0x5747bc.language || "", _0x5747bc.title || "", _0x5747bc.codec || ""].join(" ").toLowerCase();
        }
      }
      function _0xc256bb(_0x405724, _0x18c24c) {
        return _0x18c24c.some(_0x49864b => _0x405724.includes(_0x49864b.toLowerCase()));
      }
      let _0x3661a7 = _0x441714;
      if (_0x47b52 === "local") {
        _0x3661a7 = _0x441714.filter(_0x175b3e => _0x175b3e.isTextBased !== false);
      } else if (_0x47b52 === "emby") {
        _0x3661a7 = _0x441714.filter(_0x19edc7 => {
          const _0x975b09 = (_0x19edc7.Codec || "").toLowerCase();
          return !_0x2f8224.includes(_0x975b09);
        });
      }
      if (_0x3661a7.length === 0) {
        _0x3661a7 = _0x441714;
      }
      for (const _0x403cda of _0x3661a7) {
        const _0x149652 = _0x2c273e(_0x403cda);
        if (_0xc256bb(_0x149652, _0x16f4d0) && !_0xc256bb(_0x149652, _0x33e07d)) {
          console.log("[字幕选择] ✓ 找到简体中文字幕:", _0x149652);
          return _0x403cda;
        }
      }
      for (const _0x1a1925 of _0x3661a7) {
        const _0x59c0b3 = _0x2c273e(_0x1a1925);
        if (_0xc256bb(_0x59c0b3, _0x33e07d)) {
          console.log("[字幕选择] ✓ 找到繁体中文字幕:", _0x59c0b3);
          return _0x1a1925;
        }
      }
      for (const _0x5755a4 of _0x3661a7) {
        const _0x47a06d = _0x2c273e(_0x5755a4);
        if (_0xc256bb(_0x47a06d, _0x293486)) {
          console.log("[字幕选择] ✓ 找到中文字幕:", _0x47a06d);
          return _0x5755a4;
        }
      }
      if (_0x3661a7.length > 0) {
        console.log("[字幕选择] ✓ 使用第一个字幕:", _0x2c273e(_0x3661a7[0]));
        return _0x3661a7[0];
      }
      console.log("[字幕选择] 使用默认第一个字幕");
      return _0x441714[0];
    }
    async function _0x41a53c(_0x55f175) {
      if (!_0x5f0918 || !_0x57c139) {
        return;
      }
      const _0x2f62ce = window._subtitleResetGen || 0;
      const _0x14a506 = await _0x33a5fc(_0x55f175);
      if ((window._subtitleResetGen || 0) !== _0x2f62ce) {
        console.log("[Subtitle] ⚠️ 视频已切换(代际" + _0x2f62ce + "→" + window._subtitleResetGen + ")，丢弃旧字幕检测结果");
        return;
      }
      if (_0x14a506.length === 0) {
        console.log("[Subtitle] 未检测到内嵌字幕");
        return;
      }
      console.log("[Subtitle] 发现 " + _0x14a506.length + " 条内嵌字幕:", _0x14a506);
      _0x2f55c8("检测到 " + _0x14a506.length + " 条内嵌字幕", "📝");
      window._embeddedSubtitles = _0x14a506;
      window._currentVideoPath = _0x55f175;
      const _0x3e29f4 = _0x5c720b(_0x14a506, "local");
      if (_0x3e29f4 && _0x3e29f4.isTextBased !== false) {
        await _0x440d1b(_0x55f175, _0x3e29f4);
        if ((window._subtitleResetGen || 0) !== _0x2f62ce) {
          console.log("[Subtitle] ⚠️ 字幕提取期间视频已切换(代际" + _0x2f62ce + "→" + window._subtitleResetGen + ")，丢弃结果");
          return;
        }
      }
      const _0x552248 = document.getElementById("danmakuBtn") || _0xbb06ec;
      if (_0x552248) {
        _0x552248.classList.add("has-sub");
      }
    }
    async function _0x440d1b(_0x377110, _0x22050e) {
      if (!_0x22050e.isTextBased) {
        _0x2f55c8("该字幕为图形字幕，暂不支持提取", "⚠️");
        return false;
      }
      _0x2f55c8("正在提取字幕: " + _0x22050e.label, "⏳");
      const _0x1b38b4 = _0x377110 && (_0x377110.startsWith("http://") || _0x377110.startsWith("https://"));
      const _0x4adf36 = _0x1b38b4 ? _0x22050e.trackIndex !== undefined ? _0x22050e.trackIndex : _0x22050e.streamIndex : _0x22050e.streamIndex;
      const _0x291f60 = await _0x428f06(_0x377110, _0x4adf36);
      if (!_0x291f60 || !_0x291f60.content) {
        _0x2f55c8("字幕提取失败", "❌");
        return false;
      }
      try {
        const _0x3a8913 = new Blob([_0x291f60.content], {
          type: "text/vtt"
        });
        const _0x412d8b = URL.createObjectURL(_0x3a8913);
        const _0x3f5f02 = document.createElement("track");
        _0x3f5f02.kind = "subtitles";
        _0x3f5f02.label = _0x22050e.label;
        _0x3f5f02.srclang = _0x22050e.language || "und";
        _0x3f5f02.src = _0x412d8b;
        _0x3f5f02.default = true;
        const _0x1bb95e = _0xb01958.querySelectorAll("track[data-embedded=\"true\"]");
        _0x1bb95e.forEach(_0x5bac9e => {
          if (_0x5bac9e.src.startsWith("blob:")) {
            URL.revokeObjectURL(_0x5bac9e.src);
          }
          _0x5bac9e.remove();
        });
        _0x3f5f02.setAttribute("data-embedded", "true");
        _0xb01958.appendChild(_0x3f5f02);
        const _0xe70dc2 = window._subtitleResetGen || 0;
        setTimeout(() => {
          if ((window._subtitleResetGen || 0) !== _0xe70dc2) {
            console.log("[loadExtractedSubtitle] ⚠️ setTimeout触发时视频已切换(代际" + _0xe70dc2 + "→" + window._subtitleResetGen + ")，丢弃");
            return;
          }
          const _0xe10cac = _0xb01958.textTracks;
          if (_0xe10cac.length > 0) {
            const _0x3674cd = _0xe10cac.length - 1;
            for (let _0x1b646f = 0; _0x1b646f < _0xe10cac.length; _0x1b646f++) {
              _0xe10cac[_0x1b646f].mode = _0x1b646f === _0x3674cd ? "showing" : "hidden";
            }
            if (typeof _0x584510 === "function") {
              _0x584510("__tt_" + _0x3674cd);
            }
            _0x2f55c8("字幕已加载: " + _0x22050e.label, "✅");
            if (typeof _0x194566 === "function" && _0x503480) {
              _0x194566();
            }
          }
        }, 100);
        return true;
      } catch (_0x12e7fb) {
        console.error("[Subtitle] 加载字幕失败:", _0x12e7fb);
        _0x2f55c8("字幕加载失败", "❌");
        return false;
      }
    }
    async function _0x2ae89b(_0x3b276c) {
      if (!_0x5f0918) {
        return false;
      }
      const _0x2a5799 = await _0x3cd324();
      if (!_0x2a5799) {
        console.log("[FFmpeg] FFmpeg不可用");
        return false;
      }
      const _0x112e42 = await _0xa274b1(_0x3b276c);
      if (!_0x112e42 || !_0x112e42.video) {
        return false;
      }
      if (_0x112e42.video.dolbyVision && _0x112e42.video.dolbyVision.detected) {
        console.log("[FFmpeg] 检测到杜比视界视频:", _0x112e42.video.dolbyVision);
        return true;
      }
      return false;
    }
    function _0x2bf256(_0x19f504) {
      if (!_0x19f504) {
        return false;
      }
      const _0x45eb02 = _0x19f504.toLowerCase();
      return /(\.|_|-)(dv|dovi|dolby\.?vision|dolbyvision)(\.|_|-|$)/i.test(_0x45eb02) || /\.dv\./i.test(_0x45eb02) || /dovi/i.test(_0x45eb02);
    }
    async function _0x252c7e() {
      let _0x65697b = null;
      if (_0x5b256d && _0x5b256d.currentId) {
        const _0x44bfd5 = _0x5b256d.playlist.find(_0x1a57f3 => _0x1a57f3.id === _0x5b256d.currentId);
        if (_0x44bfd5) {
          if (_0x44bfd5.filePath) {
            _0x65697b = _0x44bfd5.filePath;
          } else if (_0x44bfd5.file && _0x44bfd5.file.path) {
            _0x65697b = _0x44bfd5.file.path;
          }
        }
      }
      const _0x140cea = _0xb01958.src || _0xb01958.currentSrc;
      if (!_0x65697b && _0x140cea && _0x140cea.startsWith("file:///")) {
        _0x65697b = decodeURIComponent(_0x140cea.replace("file:///", ""));
      }
      return _0x65697b;
    }
    _0x37cc4a();
    return {
      checkFFmpeg: _0x3cd324,
      getVideoInfo: _0xa274b1,
      detectAndHandleDolbyVision: _0x2ae89b,
      getEmbeddedSubtitles: _0x33a5fc,
      extractSubtitle: _0x428f06,
      autoLoadEmbeddedSubtitles: _0x41a53c,
      loadExtractedSubtitle: _0x440d1b,
      get isAvailable() {
        return _0x5f0918;
      }
    };
  })();
  window._autoLoadEmbeddedSubtitles = _0x531fad.autoLoadEmbeddedSubtitles;
  window._FFmpegTranscoderAvailable = _0x531fad.isAvailable;
  function _0x3c8922(_0x18e3df) {
    if (!Array.isArray(_0x18e3df) || _0x18e3df.length === 0) {
      return null;
    }
    const _0x3a7ea1 = ["简体", "简中", "簡體", "簡中", "简日", "简英", "簡日", "簡英", "simplified", "chs", "sc", "zh-hans", "zh-cn", "普通话", "国语"];
    const _0xd8917e = ["繁体", "繁體", "繁中", "繁日", "繁英", "traditional", "cht", "tc", "zh-hant", "zh-tw"];
    const _0xb74d6b = ["chinese", "chi", "zho", "zh", "中文", "华语", "華語", "中日", "中英"];
    const _0x48b337 = ["pgssub", "dvdsub", "dvd_subtitle", "hdmv_pgs", "hdmv_pgs_subtitle", "pgs", "vobsub", "sup"];
    const _0x1237fb = function (_0x20a1eb) {
      return [_0x20a1eb.DisplayTitle || _0x20a1eb.displayTitle || "", _0x20a1eb.Title || _0x20a1eb.title || "", _0x20a1eb.Language || _0x20a1eb.language || "", _0x20a1eb.Codec || _0x20a1eb.codec || ""].join(" ").toLowerCase();
    };
    const _0x5dc263 = ["jp", "jpn", "ja", "en", "eng"];
    const _0x3ef374 = function (_0x5401e7, _0x27e9e9) {
      return _0x5401e7 === _0x27e9e9 || _0x5401e7.startsWith(_0x27e9e9) && _0x5dc263.includes(_0x5401e7.slice(_0x27e9e9.length)) || _0x5401e7.endsWith(_0x27e9e9) && _0x5dc263.includes(_0x5401e7.slice(0, _0x5401e7.length - _0x27e9e9.length));
    };
    const _0x5279f9 = function (_0x42a42c, _0x386a63) {
      const _0x48faab = _0x42a42c.split(/[^a-z0-9]+/).filter(Boolean);
      return _0x386a63.some(function (_0x2fe19f) {
        const _0x46b50e = _0x2fe19f.toLowerCase();
        if (!/^[a-z0-9]{1,3}$/.test(_0x46b50e)) {
          return _0x42a42c.includes(_0x46b50e);
        }
        return _0x48faab.some(function (_0x41e113) {
          return _0x3ef374(_0x41e113, _0x46b50e);
        });
      });
    };
    const _0x2d5eae = function (_0x26df4f) {
      for (const _0x21aecc of _0x26df4f) {
        const _0x31c49c = _0x1237fb(_0x21aecc);
        if (_0x5279f9(_0x31c49c, _0x3a7ea1) && !_0x5279f9(_0x31c49c, _0xd8917e)) {
          return _0x21aecc;
        }
      }
      for (const _0x4c7897 of _0x26df4f) {
        if (_0x5279f9(_0x1237fb(_0x4c7897), _0xd8917e)) {
          return _0x4c7897;
        }
      }
      for (const _0x1742fa of _0x26df4f) {
        if (_0x5279f9(_0x1237fb(_0x1742fa), _0xb74d6b)) {
          return _0x1742fa;
        }
      }
      return null;
    };
    const _0x14f897 = function (_0x510100) {
      return _0x48b337.includes(String(_0x510100.Codec || _0x510100.codec || "").toLowerCase());
    };
    const _0x56c3e6 = _0x18e3df.filter(function (_0x10f5ec) {
      return !_0x14f897(_0x10f5ec);
    });
    return _0x2d5eae(_0x56c3e6) || _0x2d5eae(_0x18e3df.filter(_0x14f897)) || _0x56c3e6[0] || _0x18e3df[0] || null;
  }
  window._selectBestSubtitle = _0x3c8922;
  window._pwSubExts = new Set(["ass", "idx", "lrc", "mks", "pgs", "rt", "sbv", "scc", "smi", "srt", "srv3", "ssa", "sub", "sup", "utf", "utf-8", "utf8", "vtt", "ytt"]);
  window._pwBuildSidecarSubtitleInfos = function (_0x23cee4, _0x6dad9, _0x3031f0) {
    const _0x4423e3 = Array.isArray(_0x6dad9) ? _0x6dad9 : [];
    const _0x377b26 = _0x23cee4 && _0x23cee4.name || "";
    const _0x5979b4 = _0x377b26.replace(/\.[^.]+$/, "").toLowerCase();
    if (!_0x5979b4) {
      return [];
    }
    const _0x43bf70 = typeof _0x3031f0 === "function" ? _0x3031f0 : function (_0x55b04c) {
      return _0x55b04c.path;
    };
    const _0x2caa8d = _0x4423e3.filter(function (_0x1be0bd) {
      if (!_0x1be0bd || _0x1be0bd.isDir || !_0x1be0bd.name) {
        return false;
      }
      const _0x27defd = (_0x1be0bd.name.split(".").pop() || "").toLowerCase();
      if (!window._pwSubExts.has(_0x27defd)) {
        return false;
      }
      const _0x428fc7 = _0x1be0bd.name.replace(/\.[^.]+$/, "").toLowerCase();
      return _0x428fc7 === _0x5979b4 || _0x428fc7.startsWith(_0x5979b4 + ".") || _0x5979b4.startsWith(_0x428fc7 + ".");
    }).map(function (_0x56f763, _0x321a6e) {
      const _0x188289 = (_0x56f763.name.split(".").pop() || "").toLowerCase();
      return {
        url: _0x43bf70(_0x56f763),
        name: _0x56f763.name,
        displayTitle: _0x56f763.name,
        codec: _0x188289,
        index: _0x321a6e,
        cloudPath: _0x56f763.path,
        language: _0x4b8d30(_0x56f763.path || _0x56f763.name)
      };
    });
    const _0x59b134 = function (_0x2fc43d) {
      return String(_0x2fc43d.cloudPath || _0x2fc43d.name || "").replace(/\.[^.\\/]+$/, "").toLowerCase();
    };
    _0x2caa8d.forEach(function (_0x1dd312) {
      if (_0x1dd312.codec !== "idx") {
        return;
      }
      const _0x1e9ea0 = _0x59b134(_0x1dd312);
      const _0x12344f = _0x2caa8d.find(function (_0x1a56e0) {
        return _0x1a56e0.codec === "sub" && _0x59b134(_0x1a56e0) === _0x1e9ea0;
      });
      if (_0x12344f) {
        _0x1dd312.vobsubPair = _0x1e9ea0;
        _0x12344f.vobsubPair = _0x1e9ea0;
      }
    });
    const _0x3e2898 = _0x3c8922(_0x2caa8d.map(function (_0x269b9f) {
      const _0x194d45 = _0x269b9f.name.replace(/\.[^.]+$/, "").toLowerCase();
      return {
        info: _0x269b9f,
        displayTitle: _0x194d45.startsWith(_0x5979b4 + ".") ? _0x194d45.slice(_0x5979b4.length + 1) : "",
        language: _0x269b9f.language,
        codec: _0x269b9f.codec
      };
    }));
    const _0x1fcf47 = _0x3e2898 ? _0x3e2898.info : null;
    if (_0x1fcf47) {
      return [_0x1fcf47].concat(_0x2caa8d.filter(function (_0x25e866) {
        return _0x25e866 !== _0x1fcf47;
      }));
    } else {
      return _0x2caa8d;
    }
  };
  window.EmbyMsidPreloader = function () {
    'use strict';

    const _0x3d7484 = new Set();
    async function _0x5687b6(_0xce1091, _0x472ebf, _0x57ad93) {
      if (!_0x4f493a()) {
        return;
      }
      if (!_0xce1091 || !_0x472ebf || !_0x472ebf.url || !_0x472ebf.accessToken) {
        return;
      }
      if (!window.ipcRenderer || typeof window.ipcRenderer.invoke !== "function") {
        return;
      }
      const _0x3de517 = _0x57ad93 != null && _0x57ad93 !== "" ? String(_0x57ad93) : "";
      let _0x2863e1 = _0x472ebf.url + "/Videos/" + _0xce1091 + "/stream?MediaSourceId=" + (_0x3de517 || _0xce1091) + "&Static=true&api_key=" + _0x472ebf.accessToken;
      try {
        if (window.EmbyCompat && typeof window.EmbyCompat.resolvePlayback === "function") {
          const _0x27437f = await window.EmbyCompat.resolvePlayback({
            url: _0x472ebf.url,
            accessToken: _0x472ebf.accessToken
          }, _0xce1091, _0x3de517 ? {
            mediaSourceId: _0x3de517
          } : undefined);
          if (_0x27437f && _0x27437f.streamUrl && !_0x27437f.isSessionUrl) {
            _0x2863e1 = _0x27437f.streamUrl;
          }
        }
      } catch (_0x471f29) {}
      try {
        window.__pwPreheatUrlByItem = window.__pwPreheatUrlByItem || {};
        window.__pwPreheatUrlByItem[String(_0xce1091) + "|" + _0x3de517] = _0x2863e1;
      } catch (_0x10fb38) {}
      if (_0x3d7484.has(_0x2863e1)) {
        return;
      }
      _0x3d7484.add(_0x2863e1);
      try {
        await window.ipcRenderer.invoke("emby-msid:preheat-url", _0x2863e1);
        if (typeof _0x5574ad !== "undefined" && _0x5574ad.preheatDetail) {
          _0x5574ad.preheatDetail(_0x2863e1);
        }
      } catch (_0x515530) {} finally {
        _0x3d7484.delete(_0x2863e1);
      }
    }
    return {
      preheat: _0x5687b6
    };
  }();
  console.log("[MediaSourceId 预热引擎] ✓ 已初始化");
  window._cloudSubtitleStreams = [];
  async function _0x15839a(_0x44b6b0, _0x4b3125 = []) {
    window._cloudSubtitleStreams = [];
    if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
      return [];
    }
    try {
      console.log("[CloudSubtitle] 开始分析云盘视频字幕...");
      const _0x21dc46 = await window.ipcRenderer.invoke("get-cloud-video-info", _0x44b6b0, _0x4b3125);
      if (!_0x21dc46 || !_0x21dc46.info || !_0x21dc46.info.streams) {
        console.log("[CloudSubtitle] 未获取到视频流信息");
        return [];
      }
      const _0x429e8d = _0x21dc46.info.streams.filter(_0x48666b => _0x48666b.codec_type === "subtitle").map((_0x482eb8, _0x111182) => ({
        ..._0x482eb8,
        subtitleIndex: _0x111182
      }));
      if (_0x429e8d.length > 0) {
        console.log("[CloudSubtitle] ✓ 检测到", _0x429e8d.length, "条内嵌字幕");
        window._cloudSubtitleStreams = _0x429e8d;
        _0x2f55c8("检测到 " + _0x429e8d.length + " 条云盘内嵌字幕", "📝");
      } else {
        console.log("[CloudSubtitle] 未检测到内嵌字幕");
      }
      return _0x429e8d;
    } catch (_0x2b8e1e) {
      console.error("[CloudSubtitle] 检测失败:", _0x2b8e1e);
      return [];
    }
  }
  async function _0x214be2(_0x11eb05) {
    if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
      _0x2f55c8("字幕加载不可用", "❌");
      return;
    }
    const _0x30bdb1 = window._currentVideoPath;
    const _0xf88425 = window._cloudAuthHeaders || [];
    if (!_0x30bdb1) {
      _0x2f55c8("无法获取视频地址", "❌");
      return;
    }
    try {
      const _0x270bf1 = _0x30bdb1.replace(/[\/\\:?#&=]/g, "_").slice(-80);
      const _0xd9339b = "cloud_" + _0x270bf1 + "_stream" + _0x11eb05;
      let _0x5053b7 = null;
      let _0x3442de = false;
      if (typeof CinemaCache !== "undefined") {
        try {
          const _0x344e54 = await CinemaCache.read(CinemaCache.FILES.SUBTITLE_CACHE, _0xd9339b);
          if (_0x344e54 && _0x344e54.subtitlePath) {
            _0x5053b7 = _0x344e54.subtitlePath;
            _0x3442de = true;
            console.log("[CloudSubtitle] ✓ 字幕磁盘缓存命中:", _0xd9339b);
          }
        } catch (_0x10792a) {
          console.warn("[CloudSubtitle] 缓存读取失败:", _0x10792a);
        }
      }
      if (!_0x5053b7) {
        _0x2f55c8("正在提取字幕...", "⏳");
        const _0xad90dd = await window.ipcRenderer.invoke("extract-cloud-subtitle", _0x30bdb1, _0x11eb05, _0xf88425);
        _0x5053b7 = _0xad90dd && _0xad90dd.success && _0xad90dd.path ? _0xad90dd.path : null;
        if (!_0x5053b7) {
          _0x2f55c8("字幕提取失败", "❌");
          return;
        }
        console.log("[CloudSubtitle] ✓ 字幕已提取:", _0x5053b7);
        if (typeof CinemaCache !== "undefined") {
          try {
            const _0x247074 = window._cloudSubtitleStreams ? window._cloudSubtitleStreams[_0x11eb05] : null;
            await CinemaCache.write(CinemaCache.FILES.SUBTITLE_CACHE, {
              subtitlePath: _0x5053b7,
              subtitleInfo: _0x247074,
              subtitleIndex: _0x11eb05,
              videoUrl: _0x30bdb1,
              savedAt: Date.now()
            }, _0xd9339b);
            console.log("[CloudSubtitle] ✓ 字幕路径已写入磁盘缓存:", _0xd9339b);
          } catch (_0x56ae67) {
            console.warn("[CloudSubtitle] 缓存写入失败:", _0x56ae67);
          }
        }
      }
      if (window._currentVideoPath !== _0x30bdb1) {
        console.log("[CloudSubtitle] 提取期间已切换/关闭视频, 丢弃旧结果");
        return;
      }
      const _0x2624bd = await window.ipcRenderer.invoke("mpv-import-subtitle-file", _0x5053b7);
      if (_0x2624bd && _0x2624bd.success) {
        if (typeof _0x8ed70 !== "undefined") {
          _0x8ed70 = "cloud_" + _0x11eb05;
        }
        const _0x2125f6 = document.getElementById("danmakuBtn") || _0xbb06ec;
        if (_0x2125f6) {
          _0x2125f6.classList.add("has-sub");
        }
        if (_0x3442de) {
          _0x2f55c8("✓ 云盘字幕已加载（缓存）", "⚡");
        } else {
          _0x2f55c8("✓ 云盘字幕已加载", "📝");
        }
      } else {
        _0x2f55c8("字幕加载失败: " + (_0x2624bd && _0x2624bd.error || "未知错误"), "❌");
      }
    } catch (_0x2a905b) {
      console.error("[CloudSubtitle] 加载失败:", _0x2a905b);
      _0x2f55c8("字幕加载失败: " + _0x2a905b.message, "❌");
    }
  }
  window.detectCloudSubtitles = _0x15839a;
  window.loadCloudSubtitle = _0x214be2;
  const _0x2d54e3 = (() => {
    let _0x1ab149 = null;
    let _0x3d302b = null;
    let _0x4a856e = null;
    let _0x40f2f8 = null;
    let _0x4a3a41 = false;
    let _0x4f2ea5 = false;
    let _0xdb3bff = null;
    let _0x3e8158 = null;
    let _0x2bd03a = [];
    const _0xa77eee = "https://cdn.jsdelivr.net/npm/libass-wasm@4.1.0/dist/js/subtitles-octopus.js";
    function _0x1f5469(_0x73596b) {
      if (!_0x73596b) {
        return false;
      }
      const _0x426150 = _0x73596b.toLowerCase().split(".").pop();
      return _0x426150 === "ass" || _0x426150 === "ssa";
    }
    async function _0x11765a() {
      if (_0x4a3a41) {
        return true;
      }
      try {
        _0x2f55c8("正在加载ASS字幕引擎...", "⏳");
        await new Promise((_0x670daf, _0x12d772) => {
          const _0x2005a7 = document.createElement("script");
          _0x2005a7.src = _0xa77eee;
          _0x2005a7.onload = _0x670daf;
          _0x2005a7.onerror = () => _0x12d772(new Error("libass-wasm加载失败"));
          document.head.appendChild(_0x2005a7);
        });
        _0x4a3a41 = true;
        console.log("[LibassRenderer] libass-wasm加载成功");
        return true;
      } catch (_0x42f416) {
        console.error("[LibassRenderer] 加载失败:", _0x42f416);
        _0x2f55c8("ASS字幕引擎加载失败", "❌");
        return false;
      }
    }
    async function _0x43859e(_0xba85b9, _0x1aa373) {
      if (!_0xba85b9 || !_0x1aa373) {
        return false;
      }
      if (!_0x4a3a41) {
        const _0x469415 = await _0x11765a();
        if (!_0x469415) {
          return false;
        }
      }
      if (typeof SubtitlesOctopus === "undefined") {
        console.error("[LibassRenderer] SubtitlesOctopus未定义");
        return false;
      }
      try {
        _0xeff271();
        _0x4a856e = document.getElementById("assSubtitleCanvas");
        if (!_0x4a856e) {
          console.error("[LibassRenderer] Canvas元素不存在");
          return false;
        }
        const _0x4fa870 = new Blob([_0xba85b9], {
          type: "text/plain"
        });
        const _0x160735 = URL.createObjectURL(_0x4fa870);
        _0x3d302b = new SubtitlesOctopus({
          video: _0x1aa373,
          subUrl: _0x160735,
          fonts: _0x2bd03a,
          workerUrl: "https://cdn.jsdelivr.net/npm/libass-wasm@4.1.0/dist/js/subtitles-octopus-worker.js",
          legacyWorkerUrl: "https://cdn.jsdelivr.net/npm/libass-wasm@4.1.0/dist/js/subtitles-octopus-worker-legacy.js",
          onReady: () => {
            console.log("[LibassRenderer] 渲染器就绪");
            _0x4f2ea5 = true;
            _0x4a856e.classList.add("active");
            _0x217ca0.classList.add("ass-subtitle-active");
            URL.revokeObjectURL(_0x160735);
          },
          onError: _0x15bd5d => {
            console.error("[LibassRenderer] 渲染错误:", _0x15bd5d);
            _0x2f55c8("ASS字幕渲染出错", "⚠️");
          }
        });
        _0xdb3bff = _0xba85b9;
        _0x2f55c8("ASS特效字幕已启用", "✨");
        return true;
      } catch (_0x222f60) {
        console.error("[LibassRenderer] 初始化失败:", _0x222f60);
        _0x2f55c8("ASS字幕初始化失败，回退普通模式", "⚠️");
        return false;
      }
    }
    function _0xeff271() {
      if (_0x3d302b) {
        try {
          _0x3d302b.dispose();
        } catch (_0xd36b32) {
          console.warn("[LibassRenderer] 销毁时出错:", _0xd36b32);
        }
        _0x3d302b = null;
      }
      _0x4f2ea5 = false;
      _0xdb3bff = null;
      if (_0x4a856e) {
        _0x4a856e.classList.remove("active");
      }
      const _0x53b0c5 = document.getElementById("stage");
      if (_0x53b0c5) {
        _0x53b0c5.classList.remove("ass-subtitle-active");
      }
      if (_0x3e8158) {
        cancelAnimationFrame(_0x3e8158);
        _0x3e8158 = null;
      }
    }
    function _0x49e650(_0x4f6084) {
      if (_0x4f6084 && !_0x2bd03a.includes(_0x4f6084)) {
        _0x2bd03a.push(_0x4f6084);
      }
    }
    function _0x1e374a() {
      return _0x4f2ea5;
    }
    return {
      isASSFile: _0x1f5469,
      init: _0x43859e,
      destroy: _0xeff271,
      addFont: _0x49e650,
      get isActive() {
        return _0x4f2ea5;
      },
      get isLoaded() {
        return _0x4a3a41;
      }
    };
  })();
  const _0x44251f = (() => {
    let _0x3726da = null;
    let _0x29d81f = false;
    let _0x148b93 = false;
    let _0x4474f0 = 0;
    const _0x58b0fe = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm/ffmpeg-core.js";
    const _0x4d4c44 = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm/ffmpeg-core.wasm";
    function _0x57eb26() {
      return typeof WebAssembly !== "undefined" && typeof SharedArrayBuffer !== "undefined";
    }
    async function _0x1db013() {
      if (_0x29d81f) {
        return true;
      }
      if (_0x148b93) {
        while (_0x148b93) {
          await new Promise(_0x147fe4 => setTimeout(_0x147fe4, 100));
        }
        return _0x29d81f;
      }
      if (!_0x57eb26()) {
        _0x2f55c8("当前浏览器不支持ffmpeg.wasm", "⚠️");
        return false;
      }
      _0x148b93 = true;
      _0x2f55c8("正在加载FFmpeg引擎(约25MB)...", "⏳");
      try {
        const {
          FFmpeg: _0x2921cd
        } = await import("https://unpkg.com/@ffmpeg/ffmpeg@0.12.10/dist/esm/index.js");
        _0x3726da = new _0x2921cd();
        _0x3726da.on("progress", ({
          progress: _0xae8585
        }) => {
          _0x4474f0 = _0xae8585;
        });
        _0x3726da.on("log", ({
          message: _0x2c18d3
        }) => {
          console.log("[FFmpegWasm]", _0x2c18d3);
        });
        await _0x3726da.load({
          coreURL: _0x58b0fe,
          wasmURL: _0x4d4c44
        });
        _0x29d81f = true;
        _0x148b93 = false;
        _0x2f55c8("FFmpeg引擎加载完成", "✅");
        console.log("[FFmpegWasm] 加载成功");
        return true;
      } catch (_0x59ae54) {
        console.error("[FFmpegWasm] 加载失败:", _0x59ae54);
        _0x148b93 = false;
        _0x2f55c8("FFmpeg引擎加载失败", "❌");
        return false;
      }
    }
    async function _0x2210d3(_0x5091b3, _0x131fc2, _0x3070c7 = 0) {
      if (!_0x29d81f) {
        const _0x56b7e3 = await _0x1db013();
        if (!_0x56b7e3) {
          return null;
        }
      }
      try {
        _0x2f55c8("正在提取字幕...", "⏳");
        await _0x3726da.writeFile(_0x131fc2, _0x5091b3);
        const _0x52abc7 = "output.vtt";
        await _0x3726da.exec(["-i", _0x131fc2, "-map", "0:s:" + _0x3070c7, "-f", "webvtt", _0x52abc7]);
        const _0x25d2a8 = await _0x3726da.readFile(_0x52abc7);
        await _0x3726da.deleteFile(_0x131fc2);
        await _0x3726da.deleteFile(_0x52abc7);
        _0x2f55c8("字幕提取成功", "✅");
        return new TextDecoder().decode(_0x25d2a8);
      } catch (_0x30cf6f) {
        console.error("[FFmpegWasm] 字幕提取失败:", _0x30cf6f);
        _0x2f55c8("字幕提取失败", "❌");
        return null;
      }
    }
    async function _0x4af176(_0x5deb79, _0x280a88, _0x29a7f2 = 0, _0x320f77 = "mp3") {
      if (!_0x29d81f) {
        const _0x5b86dc = await _0x1db013();
        if (!_0x5b86dc) {
          return null;
        }
      }
      try {
        _0x2f55c8("正在提取音轨...", "⏳");
        await _0x3726da.writeFile(_0x280a88, _0x5deb79);
        const _0xec112c = "output." + _0x320f77;
        await _0x3726da.exec(["-i", _0x280a88, "-map", "0:a:" + _0x29a7f2, "-q:a", "2", _0xec112c]);
        const _0x3791ef = await _0x3726da.readFile(_0xec112c);
        await _0x3726da.deleteFile(_0x280a88);
        await _0x3726da.deleteFile(_0xec112c);
        _0x2f55c8("音轨提取成功", "✅");
        return _0x3791ef;
      } catch (_0x39cc30) {
        console.error("[FFmpegWasm] 音轨提取失败:", _0x39cc30);
        _0x2f55c8("音轨提取失败", "❌");
        return null;
      }
    }
    async function _0x3bc50c(_0x59df42, _0xf822b, _0x121c04 = "mp4") {
      if (!_0x29d81f) {
        const _0x23608a = await _0x1db013();
        if (!_0x23608a) {
          return null;
        }
      }
      try {
        _0x2f55c8("正在转换格式...", "⏳");
        await _0x3726da.writeFile(_0xf822b, _0x59df42);
        const _0x33343a = "output." + _0x121c04;
        const _0x2cf446 = ["-i", _0xf822b];
        if (_0x121c04 === "mp4") {
          _0x2cf446.push("-c:v", "libx264", "-preset", "fast", "-crf", "23");
          _0x2cf446.push("-c:a", "aac", "-b:a", "128k");
        } else if (_0x121c04 === "webm") {
          _0x2cf446.push("-c:v", "libvpx", "-crf", "30", "-b:v", "0");
          _0x2cf446.push("-c:a", "libvorbis");
        }
        _0x2cf446.push(_0x33343a);
        await _0x3726da.exec(_0x2cf446);
        const _0x49c4b3 = await _0x3726da.readFile(_0x33343a);
        await _0x3726da.deleteFile(_0xf822b);
        await _0x3726da.deleteFile(_0x33343a);
        _0x2f55c8("格式转换成功", "✅");
        return _0x49c4b3;
      } catch (_0x4895e0) {
        console.error("[FFmpegWasm] 格式转换失败:", _0x4895e0);
        _0x2f55c8("格式转换失败", "❌");
        return null;
      }
    }
    async function _0x5f240a(_0x445bdc, _0x23ae7a) {
      if (!_0x29d81f) {
        const _0x50679c = await _0x1db013();
        if (!_0x50679c) {
          return null;
        }
      }
      try {
        await _0x3726da.writeFile(_0x23ae7a, _0x445bdc);
        let _0x249aef = "";
        _0x3726da.on("log", ({
          message: _0x2bf2c7
        }) => {
          _0x249aef += _0x2bf2c7 + "\n";
        });
        await _0x3726da.exec(["-i", _0x23ae7a, "-hide_banner"]);
        await _0x3726da.deleteFile(_0x23ae7a);
        return _0x249aef;
      } catch (_0x2bb19a) {
        return null;
      }
    }
    function _0xb1beef() {
      if (_0x3726da) {
        _0x3726da.terminate();
        _0x3726da = null;
      }
      _0x29d81f = false;
      _0x148b93 = false;
      _0x4474f0 = 0;
    }
    return {
      isSupported: _0x57eb26,
      load: _0x1db013,
      extractSubtitle: _0x2210d3,
      extractAudio: _0x4af176,
      convert: _0x3bc50c,
      getInfo: _0x5f240a,
      unload: _0xb1beef,
      get isLoaded() {
        return _0x29d81f;
      },
      get isLoading() {
        return _0x148b93;
      },
      get loadProgress() {
        return _0x4474f0;
      }
    };
  })();
  const _0x267f5d = [{
    id: "ios-v1",
    label: "iOS毛玻璃",
    sub: "极简风格"
  }, {
    id: "classic",
    label: "传统经典",
    sub: "纯黑背景"
  }, {
    id: "transparent",
    label: "透明",
    sub: "极致透明"
  }, {
    id: "ios-dark",
    label: "深色玻璃",
    sub: "iOS风格"
  }, {
    id: "ios-light",
    label: "浅色雾白",
    sub: "iOS风格"
  }, {
    id: "ios-blue",
    label: "蓝调",
    sub: "清新淡雅"
  }, {
    id: "ios-minimal",
    label: "极简黑",
    sub: "获奖设计"
  }, {
    id: "ios-aurora",
    label: "极光",
    sub: "获奖设计"
  }, {
    id: "ios-noir",
    label: "纯黑",
    sub: "获奖设计"
  }, {
    id: "ios-sunset",
    label: "暮色",
    sub: "获奖设计"
  }, {
    id: "ios-ocean",
    label: "深海",
    sub: "获奖设计"
  }];
  let _0x1de4b0 = localStorage.getItem("cinema_player_style") || "ios-v1";
  function _0x1b7894(_0x449ebe) {
    const _0x394021 = document.querySelector(".app-container");
    const _0x2e6a83 = document.getElementById("homeScreen");
    const _0x41b354 = _0x28ca10;
    if (!_0x394021) {
      return;
    }
    _0x267f5d.forEach(_0x1e355b => _0x394021.classList.remove("style-" + _0x1e355b.id));
    _0x394021.classList.add("style-" + _0x449ebe);
    _0x1de4b0 = _0x449ebe;
    localStorage.setItem("cinema_player_style", _0x449ebe);
    const _0xe4afa9 = ["ios-v1"];
    const _0x43e8ae = _0x41b354 ? _0x41b354.currentSrc || "" : "";
    const _0x5b9def = _0x43e8ae !== "" && _0x41b354.readyState >= 1;
    if (_0x2e6a83) {
      if (_0x5b9def) {
        _0x2e6a83.classList.add("hidden");
      } else if (_0xe4afa9.includes(_0x449ebe)) {
        _0x2e6a83.classList.remove("hidden");
      } else {
        _0x2e6a83.classList.add("hidden");
      }
    }
    const _0x5bd1a2 = _0x267f5d.find(_0x38bf75 => _0x38bf75.id === _0x449ebe);
    if (_0x3abcb2) {
      _0x3abcb2.textContent = _0x5bd1a2 ? _0x5bd1a2.label : "iOS毛玻璃";
    }
  }
  function _0x3497e0() {
    const _0x1f9791 = document.getElementById("homeScreen");
    const _0x50152e = _0x28ca10;
    if (!_0x1f9791) {
      return;
    }
    const _0x5c462d = ["ios-v1"];
    const _0x5c56cd = _0x50152e ? _0x50152e.currentSrc || "" : "";
    const _0x1a38d7 = _0x5c56cd !== "" && _0x50152e.readyState >= 1;
    if (_0x1a38d7) {
      _0x1f9791.classList.add("hidden");
    } else if (_0x5c462d.includes(_0x1de4b0)) {
      _0x1f9791.classList.remove("hidden");
    }
  }
  function _0x4d1c6f() {
    _0x1b7894(_0x1de4b0);
  }
  let _0x581061 = false;
  function _0x5c6992(_0x218689) {
    const _0x4da702 = document.querySelector(".app-container");
    if (_0x4da702) {
      if (_0x218689 && _0x1de4b0 !== "classic") {
        _0x4da702.classList.add("dragging-state");
      } else {
        _0x4da702.classList.remove("dragging-state");
      }
    }
    if (document.body) {
      document.body.classList.toggle("dragging-state", !!_0x218689);
    }
  }
  const _0x1e7c1c = document.querySelector(".drag-region");
  if (_0x1e7c1c) {
    _0x1e7c1c.addEventListener("mousedown", () => {
      _0x581061 = true;
      _0x5c6992(true);
    });
  }
  document.addEventListener("mouseup", () => {
    if (_0x581061) {
      _0x581061 = false;
      _0x5c6992(false);
    }
  });
  window.addEventListener("blur", () => {
    if (_0x581061) {
      _0x581061 = false;
      _0x5c6992(false);
    }
  });
  if (_0x3fa726) {
    _0x3fa726.addEventListener("click", _0x11c402 => {
      _0x11c402.stopPropagation();
      _0x2064bc();
    });
  }
  if (_0x4f7ada) {
    _0x4f7ada.addEventListener("click", async _0x59f8e4 => {
      _0x59f8e4.stopPropagation();
      const _0x5563e5 = (_0x165739 && _0x165739.value || "").trim();
      if (!_0x5563e5) {
        _0x3c91e2("请输入激活码", "error");
        return;
      }
      const _0x37dbad = _0x127dd9.load();
      if (_0x37dbad && _0x37dbad.code && _0x37dbad.code === _0x5563e5) {
        const _0x4a9613 = _0x127dd9.daysLeft(_0x37dbad.expireAtMs, _0x37dbad.isPermanent);
        if (_0x4a9613 === Infinity || _0x4a9613 > 0) {
          _0x3c91e2("该激活码已在使用中，无需重复激活", "error");
          return;
        }
      }
      const _0x9b4ab8 = await _0x127dd9.applyCode(_0x5563e5);
      if (_0x51141d) {
        _0x51141d.textContent = "";
      }
      let _0x1e87ff = "";
      let _0x1d5653 = "error";
      if (_0x9b4ab8.ok) {
        _0x1e87ff = "尊贵的 PRO 会员，极致视听已解锁";
        _0x1d5653 = "success";
      } else {
        const _0x4bbb8a = (_0x9b4ab8.msg || "").toLowerCase();
        if (_0x4bbb8a.includes("bound") || _0x4bbb8a.includes("device") || _0x4bbb8a.includes("other")) {
          _0x1e87ff = "激活失败：该激活码已绑定其他设备";
        } else if (_0x4bbb8a.includes("used") || _0x4bbb8a.includes("active") || _0x4bbb8a.includes("current")) {
          _0x1e87ff = "激活失败：该激活码正在使用中";
        } else {
          _0x1e87ff = "激活码无效，请检查输入";
        }
      }
      _0x3c91e2(_0x1e87ff, _0x1d5653);
      await _0x127dd9.refreshUI();
      if (_0x9b4ab8.ok) {
        if (_0x579d87) {
          _0x579d87.style.display = "none";
        }
        if (_0x165739) {
          _0x165739.value = "";
        }
      }
    });
  }
  function _0x34e0dd(_0x257f43) {
    if (!_0x26b43f || !_0x21d9ef) {
      return;
    }
    _0x21d9ef.style.display = "none";
    if (_0xce946d) {
      _0xce946d.style.display = "none";
    }
    _0x26b43f.style.display = "block";
    if (_0x257f43) {
      const _0x4bdfe6 = _0x127dd9.daysLeft(_0x257f43.expireAtMs, _0x257f43.isPermanent);
      if (_0x1bc34a) {
        _0x1bc34a.textContent = _0x257f43.isPermanent ? "永久 PRO" : "PRO 会员";
      }
      if (_0x365885) {
        _0x365885.textContent = _0x4bdfe6 === Infinity ? "∞" : String(_0x4bdfe6);
      }
      if (_0x508058) {
        _0x508058.textContent = _0x257f43.isPermanent ? "永久" : _0x257f43.expireAtMs ? new Date(_0x257f43.expireAtMs).toLocaleDateString() : "--";
      }
      if (_0x2d4715) {
        _0x2d4715.style.display = _0x257f43.isPermanent ? "none" : "block";
      }
    }
  }
  if (_0x175bb9) {
    _0x175bb9.addEventListener("click", _0x6ac607 => {
      _0x6ac607.stopPropagation();
      _0x2064bc();
    });
  }
  if (_0x2d4715) {
    _0x2d4715.addEventListener("click", _0x4ed9cc => {
      _0x4ed9cc.stopPropagation();
      if (_0x26b43f) {
        _0x26b43f.style.display = "none";
      }
      if (_0x21d9ef) {
        _0x21d9ef.style.display = "block";
      }
      if (_0x103feb) {
        _0x103feb.style.display = "flex";
      }
      if (_0x165739) {
        _0x165739.value = "";
      }
      requestAnimationFrame(() => _0x44a5cd(window._vipSheetAnchor || _0x5c999d));
    });
  }
  if (_0x58612a) {
    _0x58612a.addEventListener("click", async _0x21a19d => {
      _0x21a19d.stopPropagation();
      const _0x5cd69a = await _0x127dd9.addTrial();
      if (_0x51141d) {
        _0x51141d.textContent = _0x5cd69a.msg;
        _0x51141d.style.color = _0x5cd69a.ok ? "rgba(50,215,75,0.9)" : "rgba(255,69,58,0.95)";
      }
      await _0x127dd9.refreshUI();
      _0x2f55c8(_0x5cd69a.ok ? "试用已开启" : "试用失败", _0x5cd69a.ok ? "🗓️" : "⚠️");
    });
  }
  if (_0x15d685) {
    _0x15d685.addEventListener("click", _0x40acb9 => {
      _0x40acb9.stopPropagation();
      if (!_0x103feb) {
        return;
      }
      if (_0x103feb.style.display === "none") {
        _0x103feb.style.display = "flex";
        requestAnimationFrame(() => _0x44a5cd(window._vipSheetAnchor || _0x5c999d));
      } else {
        _0x103feb.style.display = "none";
        requestAnimationFrame(() => _0x44a5cd(window._vipSheetAnchor || _0x5c999d));
      }
    });
  }
  _0x1bbb27();
  function _0x44921e() {
    if (_0x24a96b) {
      clearInterval(_0x24a96b);
    }
    _0x5221a7();
    _0x24a96b = setInterval(_0x5221a7, 500);
  }
  function _0x54b168() {
    if (_0x24a96b) {
      clearInterval(_0x24a96b);
      _0x24a96b = null;
    }
  }
  let _0x56bee0 = 0;
  let _0x2ce356 = 0;
  function _0x5221a7() {
    if (!_0xb3922c) {
      return;
    }
    const _0x5e2947 = _0xb01958.videoWidth;
    const _0x16edf2 = _0xb01958.videoHeight;
    _0x3f9243.textContent = _0x5e2947 && _0x16edf2 ? _0x5e2947 + "×" + _0x16edf2 : "--";
    const _0x1d9ca7 = _0xb01958.getBoundingClientRect();
    const _0x200c5e = Math.round(_0x1d9ca7.width);
    const _0x2e8a01 = Math.round(_0x1d9ca7.height);
    if (_0x74847e) {
      _0x74847e.textContent = _0x200c5e + "×" + _0x2e8a01;
    }
    _0xdfbef6.textContent = _0xb63167(_0xb01958.currentTime) + (_0xb01958.duration ? " / " + _0xb63167(_0xb01958.duration) : "");
    if (_0xb01958.getVideoPlaybackQuality) {
      const _0x32d82d = _0xb01958.getVideoPlaybackQuality();
      const _0x26955c = performance.now();
      if (_0x2ce356 > 0) {
        const _0x181a50 = _0x26955c - _0x2ce356;
        const _0x46b20e = _0x32d82d.totalVideoFrames - _0x56bee0;
        if (_0x181a50 > 0) {
          const _0x224178 = Math.round(_0x46b20e / _0x181a50 * 1000);
          _0x3e55e7.textContent = _0x224178 >= 0 && _0x224178 < 240 ? "" + _0x224178 : "--";
        }
      }
      _0x56bee0 = _0x32d82d.totalVideoFrames;
      _0x2ce356 = _0x26955c;
      _0x5d3257.textContent = _0x32d82d.droppedVideoFrames.toLocaleString();
    } else {
      _0x3e55e7.textContent = "--";
      _0x5d3257.textContent = "--";
    }
    if (_0x5e2947 && _0x16edf2 && !_0xb01958.paused) {
      const _0xe79d26 = _0x5e2947 * _0x16edf2;
      const _0xeaef90 = Math.round(_0xe79d26 * 30 * 0.07 / 1000);
      _0x66b1c2.textContent = "~" + _0xeaef90 + " Kbps";
    } else {
      _0x66b1c2.textContent = "--";
    }
    const _0x155f96 = ["空闲", "闲置", "加载中", "无源"];
    const _0xbba20d = ["无数据", "元数据", "当前数据", "未来数据", "足够数据"];
    _0x3fd71d.textContent = (_0x155f96[_0xb01958.networkState] || "未知") + " / " + (_0xbba20d[_0xb01958.readyState] || "未知");
    if (_0xb01958.buffered.length > 0 && _0xb01958.duration) {
      const _0x3a84bb = _0xb01958.buffered.end(_0xb01958.buffered.length - 1);
      const _0x5cb5ef = _0x3a84bb - _0xb01958.currentTime;
      if (_0x5cb5ef > 30) {
        _0x402a24.textContent = "+" + _0x5cb5ef.toFixed(1) + "s (优)";
        _0x402a24.className = "stat-value ok";
      } else if (_0x5cb5ef > 10) {
        _0x402a24.textContent = "+" + _0x5cb5ef.toFixed(1) + "s (良)";
        _0x402a24.className = "stat-value ok";
      } else if (_0x5cb5ef > 0) {
        _0x402a24.textContent = "+" + _0x5cb5ef.toFixed(1) + "s (低)";
        _0x402a24.className = "stat-value warn";
      } else {
        _0x402a24.textContent = "缓冲中...";
        _0x402a24.className = "stat-value bad";
      }
    } else {
      _0x402a24.textContent = "--";
      _0x402a24.className = "stat-value";
    }
    if (_0x5a3a69) {
      _0x5a3a69.textContent = "MPV";
    }
    _0x3fe0e5.textContent = "sRGB (8-bit)";
    _0xb21b6f();
  }
  function _0xb21b6f() {
    const _0x5eec12 = _0xb01958.currentSrc || "";
    const _0x5c2eaf = _0x5eec12.split(".").pop()?.toLowerCase().split("?")[0];
    const _0x5a969a = {
      mp4: "H.264/AVC",
      webm: "VP9",
      mkv: "H.265",
      avi: "MPEG-4",
      mov: "ProRes",
      m4v: "H.264",
      ogv: "Theora",
      m3u8: "HLS",
      mpd: "DASH"
    };
    const _0x3ef645 = {
      mp4: "AAC",
      webm: "Opus",
      mkv: "AC3",
      avi: "MP3",
      mov: "AAC",
      m4v: "AAC",
      ogv: "Vorbis",
      m3u8: "TS",
      mpd: "DASH"
    };
    _0x763b71.textContent = _0x5a969a[_0x5c2eaf] || (_0x5c2eaf ? _0x5c2eaf.toUpperCase() : "--");
    _0xd47d04.textContent = _0x3ef645[_0x5c2eaf] || (_0x5c2eaf ? "AAC" : "--");
  }
  _0x5cbac8.onchange = _0x3fd6e5 => {
    if (_0x3fd6e5.target.files.length > 0) {
      _0x25e644(_0x3fd6e5.target.files[0]);
    }
  };
  function _0x331f8f() {
    if (window.crypto && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return String(Date.now()) + Math.random();
  }
  function _0x443321() {}
  window._renderPlaylist = _0x443321;
  function _0x517094(_0xa00203) {
    if (!_0xa00203) {
      return "";
    }
    const _0x5ba98a = ["B", "KB", "MB", "GB", "TB"];
    let _0x2e9f97 = 0;
    while (_0xa00203 >= 1024 && _0x2e9f97 < _0x5ba98a.length - 1) {
      _0xa00203 /= 1024;
      _0x2e9f97++;
    }
    return _0xa00203.toFixed(_0x2e9f97 > 0 ? 1 : 0) + " " + _0x5ba98a[_0x2e9f97];
  }
  function _0x54af49(_0x548a80) {
    if (!_0x548a80 || !isFinite(_0x548a80)) {
      return "";
    }
    const _0x234052 = Math.floor(_0x548a80 / 3600);
    const _0x2aeb59 = Math.floor(_0x548a80 % 3600 / 60);
    const _0x4a8f72 = Math.floor(_0x548a80 % 60);
    if (_0x234052 > 0) {
      return _0x234052 + ":" + _0x2aeb59.toString().padStart(2, "0") + ":" + _0x4a8f72.toString().padStart(2, "0");
    }
    return _0x2aeb59 + ":" + _0x4a8f72.toString().padStart(2, "0");
  }
  let _0x419236 = 0;
  function _0x20f2c3() {}
  let _0x2ad948 = 0;
  let _0x1fcd11 = false;
  function _0x4245d6(_0xf42178) {
    const _0x34bdcd = _0x2f5434.querySelectorAll(".play-card");
    if (_0xf42178 < 0 || _0xf42178 >= _0x34bdcd.length) {
      return;
    }
    const _0x4bb374 = _0x34bdcd[_0xf42178];
    if (!_0x4bb374) {
      return;
    }
    _0x1fcd11 = true;
    _0x2ad948 = _0xf42178;
    const _0x299cb6 = _0x2f5434.clientHeight;
    const _0x54a91a = _0x4bb374.offsetTop;
    const _0x1fb7c0 = _0x4bb374.offsetHeight;
    let _0x56a8b9 = _0x54a91a - _0x299cb6 / 2 + _0x1fb7c0 / 2;
    if (_0x56a8b9 < 0) {
      _0x56a8b9 = 0;
    }
    const _0x172664 = _0x2f5434.scrollTop;
    const _0x351d32 = _0x56a8b9 - _0x172664;
    const _0x103b31 = 200;
    let _0x2be03c = null;
    function _0x1da9af(_0x358f88) {
      return 1 - Math.pow(1 - _0x358f88, 3);
    }
    function _0x215868(_0x561dda) {
      if (!_0x2be03c) {
        _0x2be03c = _0x561dda;
      }
      const _0x58f6b3 = _0x561dda - _0x2be03c;
      const _0x213bb6 = Math.min(_0x58f6b3 / _0x103b31, 1);
      const _0x3002d7 = _0x1da9af(_0x213bb6);
      _0x2f5434.scrollTop = _0x172664 + _0x351d32 * _0x3002d7;
      if (_0x213bb6 < 1) {
        requestAnimationFrame(_0x215868);
      } else {
        _0x1fcd11 = false;
        _0x20f2c3();
      }
    }
    requestAnimationFrame(_0x215868);
  }
  if (_0x2f5434) {
    _0x2f5434.addEventListener("wheel", _0x51d065 => {
      _0x51d065.preventDefault();
      _0x51d065.stopPropagation();
      if (_0x1fcd11) {
        return;
      }
      const _0xac6c04 = _0x2f5434.querySelectorAll(".play-card");
      if (_0xac6c04.length === 0) {
        return;
      }
      if (_0x51d065.deltaY > 0) {
        if (_0x2ad948 < _0xac6c04.length - 1) {
          _0x4245d6(_0x2ad948 + 1);
        }
      } else if (_0x51d065.deltaY < 0) {
        if (_0x2ad948 > 0) {
          _0x4245d6(_0x2ad948 - 1);
        }
      }
    }, {
      passive: false
    });
  }
  if (_0x2f5434) {
    _0x2f5434.addEventListener("scroll", () => {
      if (!_0x1fcd11) {
        requestAnimationFrame(_0x20f2c3);
      }
    }, {
      passive: true
    });
  }
  async function _0x55441b(_0x387f76) {
    if (!_0x387f76) {
      return false;
    }
    if (window._deviceBlocked) {
      console.warn("[playItem] 设备已被封禁，阻止播放");
      if (typeof _0x5783c1 === "function" && !document.getElementById("device-blocked-overlay")) {
        _0x5783c1(window._blockReason || "您的设备已被封禁");
      }
      return false;
    }
    if (_0x387f76.source === "cloud" && typeof _0x387f76.cloudFolderIndex === "number" && window._cloudFolderPlaylist) {
      window._cloudFolderPlaylist.currentIndex = _0x387f76.cloudFolderIndex;
      console.log("[playItem] 更新云盘播放列表索引:", _0x387f76.cloudFolderIndex);
    }
    _0x21e910();
    _0xb2b5e7();
    _0x44373a();
    _0x927254();
    if (typeof _0x2d54e3 !== "undefined") {
      _0x2d54e3.destroy();
    }
    if (_0xb01958 && _0xb01958.style.display === "none") {
      _0xb01958.style.display = "";
    }
    if (_0x387f76.url && _0x387f76.source === "url") {
      _0x2fd164.warmFromUrl(_0x387f76.url);
    }
    console.log("[playItem] ★ 开始清理字幕状态");
    console.log("[playItem] 清理前: track元素=" + _0xb01958.querySelectorAll("track").length + ", textTracks=" + (_0xb01958.textTracks ? _0xb01958.textTracks.length : 0));
    if (_0xb01958.textTracks) {
      for (let _0x4a8114 = 0; _0x4a8114 < _0xb01958.textTracks.length; _0x4a8114++) {
        _0xb01958.textTracks[_0x4a8114].mode = "disabled";
      }
    }
    _0xb01958.querySelectorAll("track").forEach(_0x109e01 => {
      if (_0x109e01.src && _0x109e01.src.startsWith("blob:")) {
        try {
          URL.revokeObjectURL(_0x109e01.src);
        } catch {}
      }
      _0x109e01.remove();
    });
    _0x175c61();
    const _0x47fee6 = document.getElementById("subtitleOverlay");
    if (_0x47fee6) {
      _0x47fee6.textContent = "";
      _0x47fee6.classList.remove("active");
    }
    console.log("[playItem] subtitleOverlay清理后: 内容长度=" + (_0x47fee6 ? _0x47fee6.textContent.length : "N/A"));
    if (typeof disableSubtitleSync === "function") {
      try {
        disableSubtitleSync();
      } catch (_0xf2c028) {}
    }
    console.log("[playItem] 清理后: track元素=" + _0xb01958.querySelectorAll("track").length + ", textTracks=" + (_0xb01958.textTracks ? _0xb01958.textTracks.length : 0));
    if (_0xb01958.textTracks) {
      for (let _0x5e16d7 = 0; _0x5e16d7 < _0xb01958.textTracks.length; _0x5e16d7++) {
        _0xb01958.textTracks[_0x5e16d7].mode = "disabled";
      }
    }
    window._cloudSubtitleStreams = [];
    window._cloudVideoInfo = null;
    window._subtitleResetGen = (window._subtitleResetGen || 0) + 1;
    window._embeddedSubtitles = [];
    window._currentVideoPath = null;
    if (_0xb01958.textTracks) {
      for (let _0x2f2b50 = 0; _0x2f2b50 < _0xb01958.textTracks.length; _0x2f2b50++) {
        _0xb01958.textTracks[_0x2f2b50].mode = "disabled";
      }
    }
    _0xb01958.classList.remove("webgl-active");
    _0x4210bb.analyze(_0x387f76.name);
    window.currentVideoPath = _0x387f76.cloudPath || _0x387f76.filePath || _0x387f76.url || "";
    if (_0x387f76.source === "url") {
      _0x3c0ff6.textContent = "Web Stream";
      let _0x46c54b = null;
      if (typeof window !== "undefined" && (window.ipcRenderer && typeof window.ipcRenderer.invoke === "function" || window.require)) {
        try {
          const _0x422e89 = window.ipcRenderer && typeof window.ipcRenderer.invoke === "function" ? window.ipcRenderer : window.require("electron").ipcRenderer;
          const _0x4aa9b5 = await window._mpvGetInfoSafe();
          if (window._selectedEngineCanAttemptStart(_0x4aa9b5)) {
            try {
              if (window.polarisPrepareMpvLaunch) {
                await window.polarisPrepareMpvLaunch("mpv_pro_effects");
              }
            } catch (_0x29c732) {}
            const _0x5cf18c = await _0x422e89.invoke("mpv-start", _0x387f76.url, {
              title: _0x387f76.name
            });
            _0x46c54b = _0x5cf18c || null;
            if (_0x5cf18c && _0x5cf18c.success) {
              window.enterMpvModeUi(_0x387f76.name);
              if (window.DynamicIsland && window.DynamicIsland.updateState) {
                window.DynamicIsland.updateState(true, _0x387f76.name, "MPV Player", _0x387f76.name);
              }
              try {
                if (window.MpvController && typeof window.MpvController.activate === "function") {
                  window._mpvVideoSource = "file";
                  window.MpvController.activate({
                    playlist: [{
                      url: _0x387f76.url,
                      title: _0x387f76.name,
                      index: 0
                    }],
                    currentIndex: 0,
                    isEpisode: false,
                    seriesTitle: _0x387f76.name,
                    seasonNumber: 0,
                    logoUrl: ""
                  });
                }
              } catch (_0x5c7c4b) {
                console.warn("[MPV] playItem URL activate 失败(非致命):", _0x5c7c4b);
              }
              return true;
            }
          }
        } catch (_0x26b2e6) {
          console.warn("[playItem] URL MPV 启动出错:", _0x26b2e6 && _0x26b2e6.message);
        }
      }
      _0x2f55c8("MPV不可用，无法播放该链接", "⚠️");
      return _0x46c54b || false;
    } else {
      _0x3c0ff6.textContent = "Local File";
      if (_0xb01958.src && _0xb01958.src.startsWith("blob:")) {
        try {
          URL.revokeObjectURL(_0xb01958.src);
        } catch {}
      }
      let _0x38b26b = null;
      if (_0x387f76.file && _0x387f76.file.path) {
        _0x38b26b = _0x387f76.file.path;
      } else if (_0x387f76.filePath) {
        _0x38b26b = _0x387f76.filePath;
      } else if (_0x387f76.url && !_0x387f76.url.startsWith("blob:") && !_0x387f76.url.startsWith("http")) {
        let _0x2b0bf7 = _0x387f76.url;
        try {
          _0x2b0bf7 = decodeURIComponent(_0x2b0bf7);
        } catch (_0x462313) {}
        if (_0x2b0bf7.startsWith("file:///")) {
          _0x38b26b = _0x2b0bf7.replace("file:///", "");
        } else if (_0x2b0bf7.startsWith("file://")) {
          _0x38b26b = _0x2b0bf7.replace("file://", "");
        }
        if (_0x38b26b && /^\/[A-Za-z]:/.test(_0x38b26b)) {
          _0x38b26b = _0x38b26b.substring(1);
        }
      }
      if (!_0x38b26b && _0x387f76.url && _0x387f76.url.startsWith("http")) {
        _0x38b26b = _0x387f76.url;
      }
      console.log("[playItem] 文件路径:", _0x38b26b);
      if (_0x38b26b) {
        window._currentVideoPath = _0x38b26b;
        window._cloudVideoInfo = null;
        window._cloudAuthHeaders = null;
      }
      if (_0x38b26b && typeof window !== "undefined" && (window.ipcRenderer && typeof window.ipcRenderer.invoke === "function" || window.require)) {
        try {
          const _0x24cbbf = window.ipcRenderer && typeof window.ipcRenderer.invoke === "function" ? window.ipcRenderer : window.require("electron").ipcRenderer;
          const _0x4b9fde = await window._mpvGetInfoSafe();
          if (window._selectedEngineCanAttemptStart(_0x4b9fde)) {
            const _0x19fa07 = true;
            if (_0x19fa07) {
              console.log("[playItem] ★ 不支持的格式 → 使用MPV播放");
              _0x2f55c8("使用MPV播放", "🎬");
              try {
                if (window.polarisPrepareMpvLaunch) {
                  await window.polarisPrepareMpvLaunch("mpv_pro_effects");
                }
              } catch (_0x47d557) {}
              const _0x2fba17 = await _0x24cbbf.invoke("mpv-start", _0x38b26b, {
                title: _0x387f76.name
              });
              if (_0x2fba17 && _0x2fba17.success) {
                window.enterMpvModeUi(_0x387f76.name);
                if (window.DynamicIsland && window.DynamicIsland.updateState) {
                  window.DynamicIsland.updateState(true, _0x387f76.name, "MPV Player", _0x387f76.name);
                }
                try {
                  if (window.MpvController && typeof window.MpvController.activate === "function") {
                    window._mpvVideoSource = "file";
                    window.MpvController.activate({
                      playlist: [{
                        url: _0x38b26b,
                        title: _0x387f76.name,
                        index: 0
                      }],
                      currentIndex: 0,
                      isEpisode: false,
                      seriesTitle: _0x387f76.name,
                      seasonNumber: 0,
                      logoUrl: ""
                    });
                  }
                } catch (_0x1ca27b) {
                  console.warn("[MPV] playItem activate 失败(非致命):", _0x1ca27b);
                }
                return true;
              } else {
                console.warn("[playItem] MPV启动失败，已禁止回退内置播放器");
                _0x2f55c8("MPV启动失败，请检查MPV配置", "⚠️");
                return _0x2fba17 || false;
              }
            }
          } else {
            _0x2f55c8("MPV不可用，请先配置MPV播放器", "⚠️");
            return false;
          }
        } catch (_0x41c420) {
          console.warn("[playItem] MPV检测出错，已禁止回退内置播放器:", _0x41c420.message);
          _0x2f55c8("MPV检测失败，请检查MPV配置", "⚠️");
          return false;
        }
      }
      _0x2f55c8("MPV不可用，无法启动播放", "⚠️");
      return false;
    }
  }
  function _0x2482af(_0x119702, _0x581208, _0x204c17) {
    try {
      if (!_0x119702) {
        return;
      }
      var _0x2b9ee6 = String(_0x119702.name || _0x119702.title || "") || String(_0x119702.cloudPath || "").split("/").pop() || "";
      var _0x5d3645 = _0x204c17 || _0x119702.url || "";
      if (_0x5d3645) {
        window._mpvVideoPath = _0x5d3645;
      }
      if (_0x2b9ee6) {
        window.currentVideoFilename = _0x2b9ee6;
        window.currentVideoTitle = _0x119702.title || _0x2b9ee6;
      }
      if (window._currentEpisodeInfo && typeof _0x581208 === "number") {
        window._currentEpisodeInfo.episodeIndex = _0x581208;
      }
      var _0x991398 = window._cloudVideoInfo;
      if (_0x991398 && _0x991398.isCloud === true && _0x119702.cloudPath) {
        _0x991398.path = String(_0x119702.cloudPath);
        if (_0x2b9ee6) {
          _0x991398.name = _0x2b9ee6;
        }
      }
      var _0x84936c = window._cloudFolderPlaylist;
      if (_0x84936c && Array.isArray(_0x84936c.files) && typeof _0x581208 === "number" && _0x84936c.files[_0x581208] && (!_0x119702.cloudPath || String(_0x84936c.files[_0x581208].path || "") === String(_0x119702.cloudPath))) {
        _0x84936c.currentIndex = _0x581208;
      }
    } catch (_0x368afc) {}
  }
  window._kopRefreshPlayingIdentity = _0x2482af;
  function _0x2f40dd(_0x52cd21, _0x2f4995) {
    try {
      if (!_0x52cd21 || !Array.isArray(_0x52cd21.playlist)) {
        return _0x52cd21;
      }
      var _0x591174 = _0x52cd21.playlist[_0x2f4995];
      if (!_0x591174 || !_0x591174.cloudPath) {
        return _0x52cd21;
      }
      var _0x37ebd9 = window._cbScrapedVideos;
      if (!Array.isArray(_0x37ebd9) || !_0x37ebd9.length) {
        return _0x52cd21;
      }
      var _0x2aeb20 = String(_0x52cd21._tmdbSourceKey || _0x52cd21.sourceKey || "");
      var _0x2ebbbb = null;
      for (var _0x3243b2 = 0; _0x3243b2 < _0x37ebd9.length; _0x3243b2++) {
        var _0x291f5b = _0x37ebd9[_0x3243b2];
        if (_0x291f5b && _0x291f5b.path === _0x591174.cloudPath && (!_0x2aeb20 || String(_0x291f5b._tmdbSourceKey || _0x291f5b.sourceKey || "") === _0x2aeb20)) {
          _0x2ebbbb = _0x291f5b;
          break;
        }
      }
      if (!_0x2ebbbb || !_0x2ebbbb.id) {
        return _0x52cd21;
      }
      var _0x2ed386 = String(_0x2ebbbb.id);
      if (String(_0x52cd21.tmdbId || "") === _0x2ed386) {
        return _0x52cd21;
      }
      _0x52cd21.tmdbId = _0x2ebbbb.id;
      if (_0x2ebbbb.type === "movie" || _0x2ebbbb.type === "tv") {
        _0x52cd21.mediaType = _0x2ebbbb.type;
      }
      _0x52cd21.title = _0x2ebbbb.title || _0x591174.title || _0x52cd21.title;
      _0x52cd21.logoUrl = "";
      _0x52cd21.logo = "";
      delete _0x52cd21.__logoRepushed;
    } catch (_0x5e9e0f) {}
    return _0x52cd21;
  }
  function _0xb98430(_0x4b2eac, _0x84a406) {
    try {
      if (!_0x4b2eac || !Array.isArray(_0x4b2eac.playlist) || String(_0x4b2eac.serverType || "").toLowerCase() !== "plex") {
        return _0x4b2eac;
      }
      var _0x26a402 = _0x4b2eac.playlist[_0x84a406];
      if (!_0x26a402 || !Array.isArray(_0x26a402.plexVersions) || typeof window.pwPlexVersionsForEntry !== "function") {
        return _0x4b2eac;
      }
      var _0x7bae13 = window.pwPlexVersionsForEntry(_0x26a402, _0x4b2eac.serverUrl || "");
      if (_0x7bae13) {
        _0x4b2eac.versions = _0x7bae13;
        _0x4b2eac.currentMediaSourceId = String(_0x26a402.plexMediaId || "");
      }
    } catch (_0x14b3c0) {}
    return _0x4b2eac;
  }
  async function _0x5f04ab() {
    try {
      const _0x37a404 = await window.ipcRenderer.invoke("mpv-get-playlist-info");
      const _0x5cc990 = _0x37a404 && _0x37a404.success && _0x37a404.playlistInfo || null;
      const _0x13a153 = _0x5cc990 && Array.isArray(_0x5cc990.playlist) ? _0x5cc990.playlist : null;
      if (!_0x13a153 || !_0x13a153.length) {
        return null;
      }
      let _0x22f0cf = parseInt(_0x5cc990.currentIndex, 10);
      if (!isFinite(_0x22f0cf) || _0x22f0cf < 0) {
        _0x22f0cf = 0;
      }
      if (_0x22f0cf >= _0x13a153.length) {
        _0x22f0cf = _0x13a153.length - 1;
      }
      const _0x44c2b8 = _0x13a153[_0x22f0cf] || null;
      let _0x5cc43d = "other";
      if (_0x44c2b8 && _0x44c2b8.embyId) {
        _0x5cc43d = "emby";
      } else if (_0x44c2b8 && _0x44c2b8.cloudPath && window._cloudFolderPlaylist && String(window._cloudFolderPlaylist.cloudType || "") === String(_0x5cc990.cloudType || "") && Array.isArray(window._cloudFolderPlaylist.files) && window._cloudFolderPlaylist.files[_0x22f0cf] && String(window._cloudFolderPlaylist.files[_0x22f0cf].path || "") === String(_0x44c2b8.cloudPath)) {
        _0x5cc43d = "cloud";
      }
      return {
        pi: _0x5cc990,
        list: _0x13a153,
        idx: _0x22f0cf,
        cur: _0x44c2b8,
        kind: _0x5cc43d
      };
    } catch (_0x231619) {
      return null;
    }
  }
  function _0x294c41(_0x206c52) {
    const _0x2150fa = _0x206c52 && _0x206c52.pi || {};
    return {
      serverUrl: String(_0x2150fa.serverUrl || "").replace(/\/+$/, ""),
      accessToken: String(_0x2150fa.token || _0x2150fa.accessToken || ""),
      userId: _0x2150fa.userId || window._embyUserId || window.embyUserId || null,
      serverType: _0x2150fa.serverType || window._currentServerType || "emby"
    };
  }
  async function _0x41cd62(_0x240071, _0x477435, _0x39766b) {
    const _0xf7d37a = _0x240071 && _0x240071.list && _0x240071.list[_0x477435];
    const _0x3ddf74 = _0xf7d37a && _0xf7d37a.embyId ? String(_0xf7d37a.embyId) : "";
    if (!_0x3ddf74) {
      return null;
    }
    const _0x229188 = Array.isArray(_0x39766b) ? _0x39766b.find(function (_0x5baf10) {
      return _0x5baf10 && String(_0x5baf10.Id || "") === _0x3ddf74;
    }) : null;
    if (_0x229188) {
      return _0x229188;
    }
    const _0x5a31ff = _0x294c41(_0x240071);
    if (!_0x5a31ff.serverUrl || !_0x5a31ff.accessToken || !window.EmbyCompat || typeof window.EmbyCompat.fetchItem !== "function") {
      return null;
    }
    const _0x34d3b4 = typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined;
    const _0x52aefa = await window.EmbyCompat.fetchItem({
      url: _0x5a31ff.serverUrl,
      accessToken: _0x5a31ff.accessToken,
      userId: _0x5a31ff.userId,
      type: _0x5a31ff.serverType
    }, _0x3ddf74, {
      Fields: "SeriesId,SeasonId,SeriesName,ParentIndexNumber,IndexNumber,Type,ProviderIds,CommunityRating,Genres,Overview,PremiereDate,RunTimeTicks,MediaStreams,MediaSources"
    }, {
      signal: _0x34d3b4
    });
    if (_0x52aefa && String(_0x52aefa.Id || "") === _0x3ddf74) {
      return _0x52aefa;
    } else {
      return null;
    }
  }
  async function _0x4319e4(_0xfbb4e1, _0x553f30, _0x830a33) {
    const _0x342a3c = _0xfbb4e1 && typeof _0xfbb4e1.idx === "number" ? _0xfbb4e1.idx : -1;
    const _0x189069 = _0xfbb4e1 && _0xfbb4e1.list && _0xfbb4e1.list[_0x553f30];
    const _0x146a38 = _0x189069 && _0x189069.embyId ? String(_0x189069.embyId) : "";
    if (!window._playEmbyEpisode) {
      _0x27dc87(_0x553f30, "Emby 播放接口不可用", "resolve");
      return false;
    }
    try {
      if (typeof window._kopCommitPrefetchedTarget === "function" && (await window._kopCommitPrefetchedTarget(_0x553f30))) {
        return true;
      }
    } catch (_0x1c338b) {}
    try {
      if (window._kopPrefetchClear) {
        await Promise.race([window._kopPrefetchClear({
          reuseSwitchLock: window._kopEpSwitchRouteOwnsLock === true
        }), new Promise(function (_0x3d9102) {
          setTimeout(_0x3d9102, 1200);
        })]);
      }
    } catch (_0x1a1eda) {}
    let _0x1810d8 = null;
    try {
      _0x1810d8 = await _0x41cd62(_0xfbb4e1, _0x553f30, _0x830a33);
    } catch (_0x2ad4b4) {}
    if (!_0x1810d8) {
      _0x27dc87(_0x553f30, "无法从当前媒体库精确定位目标集", "resolve");
      return false;
    }
    const _0x5db82d = _0x294c41(_0xfbb4e1);
    try {
      const _0x268a04 = {
        serverUrl: _0x5db82d.serverUrl,
        accessToken: _0x5db82d.accessToken,
        serverType: _0x5db82d.serverType,
        versionIdentity: _0xfbb4e1.pi && _0xfbb4e1.pi.versionIdentity || null,
        episodeSwitchIntent: Object.freeze({
          targetIndex: _0x553f30,
          targetItemId: _0x146a38,
          serverUrl: _0x5db82d.serverUrl,
          seriesId: _0xfbb4e1.pi && _0xfbb4e1.pi.seriesId || null,
          seasonId: _0xfbb4e1.pi && _0xfbb4e1.pi.seasonId || null,
          playlistLength: _0xfbb4e1.list.length
        })
      };
      const _0x2fa178 = await window._playEmbyEpisode(_0x1810d8, _0x268a04);
      if (_0x2fa178 === false) {
        if (window._currentEpisodeInfo && window._currentEpisodeInfo.episodeIndex === _0x553f30 && _0x342a3c >= 0) {
          window._currentEpisodeInfo.episodeIndex = _0x342a3c;
        }
        _0x27dc87(_0x553f30, "Emby 切集失败", _0x1b55e6(_0x268a04));
      }
      return _0x2fa178;
    } catch (_0x555d45) {
      _0x27dc87(_0x553f30, "Emby 切集异常");
      return false;
    }
  }
  async function _0x1ab447(_0x4c5015) {
    const _0x907c36 = String(_0x4c5015 && _0x4c5015.mediaSourceId || "");
    const _0x5cd0e5 = String(_0x4c5015 && _0x4c5015.itemId || "");
    if (!_0x907c36 || !_0x5cd0e5) {
      return false;
    }
    const _0x276a9a = await _0x5f04ab();
    if (_0x276a9a && _0x276a9a.pi && String(_0x276a9a.pi.serverType || "").toLowerCase() === "plex" && _0x276a9a.cur && _0x276a9a.cur.plexRatingKey) {
      return await _0x21eecf(_0x4c5015, _0x276a9a);
    }
    if (!_0x276a9a || _0x276a9a.kind !== "emby" || !_0x276a9a.cur || String(_0x276a9a.cur.embyId || "") !== _0x5cd0e5) {
      _0x5e0bb9(_0x907c36, _0x276a9a && _0x276a9a.kind && _0x276a9a.kind !== "emby" ? "当前媒体来源不支持版本切换" : "当前播放条目已变化");
      return false;
    }
    const _0x41fe43 = _0x276a9a.pi && _0x276a9a.pi.versions;
    const _0xc9a5bd = _0x41fe43 && String(_0x41fe43.itemId || "") === _0x5cd0e5 && Array.isArray(_0x41fe43.list) ? _0x41fe43.list.find(function (_0x13eb8c) {
      return _0x13eb8c && String(_0x13eb8c.id) === _0x907c36;
    }) : null;
    if (!_0xc9a5bd) {
      _0x5e0bb9(_0x907c36, "目标版本不在当前条目的版本列表中");
      return false;
    }
    if (String(_0x276a9a.pi.currentMediaSourceId || "") === _0x907c36) {
      return true;
    }
    if (!window._playEmbyEpisode || typeof window._playEmbyWithMpv !== "function") {
      _0x5e0bb9(_0x907c36, "Emby 播放接口不可用");
      return false;
    }
    try {
      if (window._kopPrefetchClear) {
        await Promise.race([window._kopPrefetchClear({
          reuseSwitchLock: window._kopEpSwitchRouteOwnsLock === true
        }), new Promise(function (_0x32d691) {
          setTimeout(_0x32d691, 1200);
        })]);
      }
    } catch (_0x3dac98) {}
    let _0x22cabd = null;
    try {
      _0x22cabd = await _0x41cd62(_0x276a9a, _0x276a9a.idx, window._embySeriesEpisodes ? window._embySeriesEpisodes() : null);
    } catch (_0xe74716) {}
    if (!_0x22cabd) {
      _0x5e0bb9(_0x907c36, "无法从当前媒体库精确定位当前条目");
      return false;
    }
    const _0x3cb0f3 = _0x294c41(_0x276a9a);
    const _0x4ab326 = typeof window.pwBuildVersionIdentityFromMediaSource === "function" ? window.pwBuildVersionIdentityFromMediaSource(_0xc9a5bd, {
      serverUrl: _0x3cb0f3.serverUrl,
      seriesId: _0x276a9a.pi && _0x276a9a.pi.seriesId || "",
      itemId: _0x5cd0e5
    }) : null;
    const _0x318d05 = _0x4c5015 && typeof _0x4c5015.position === "number" && isFinite(_0x4c5015.position) && _0x4c5015.position > 0 ? _0x4c5015.position : 0;
    const _0x4ced40 = Object.freeze({
      targetIndex: _0x276a9a.idx,
      targetItemId: _0x5cd0e5,
      serverUrl: _0x3cb0f3.serverUrl,
      seriesId: _0x276a9a.pi && _0x276a9a.pi.seriesId || null,
      seasonId: _0x276a9a.pi && _0x276a9a.pi.seasonId || null,
      playlistLength: _0x276a9a.list.length
    });
    let _0x4fdc98;
    try {
      if (String(_0x22cabd.Type || "") === "Episode") {
        _0x4fdc98 = await window._playEmbyEpisode(_0x22cabd, {
          serverUrl: _0x3cb0f3.serverUrl,
          accessToken: _0x3cb0f3.accessToken,
          serverType: _0x3cb0f3.serverType,
          mediaSourceId: _0x907c36,
          versionIdentity: _0x4ab326 || undefined,
          playbackVersions: _0x41fe43,
          startTime: _0x318d05 || undefined,
          episodeSwitchIntent: _0x4ced40
        });
      } else {
        _0x4fdc98 = await window._playEmbyWithMpv(_0x5cd0e5, _0x22cabd.Name || _0x276a9a.cur.title || "", null, {
          serverUrl: _0x3cb0f3.serverUrl,
          accessToken: _0x3cb0f3.accessToken,
          serverType: _0x3cb0f3.serverType,
          mediaSourceId: _0x907c36,
          versionIdentity: _0x4ab326 || undefined,
          playbackVersions: _0x41fe43,
          startTime: _0x318d05 || undefined,
          tmdbId: _0x276a9a.pi && _0x276a9a.pi.tmdbId || undefined,
          mediaType: _0x276a9a.pi && _0x276a9a.pi.mediaType || "movie",
          rating: _0x276a9a.pi && _0x276a9a.pi.rating || "",
          genres: _0x276a9a.pi && _0x276a9a.pi.genres || "",
          logoUrl: _0x276a9a.pi && _0x276a9a.pi.logoUrl || "",
          episodeSwitchIntent: _0x4ced40
        });
      }
    } catch (_0x38e60a) {
      _0x5e0bb9(_0x907c36, "版本切换异常");
      return false;
    }
    const _0x13116a = _0x4fdc98 === false || _0x4fdc98 && typeof _0x4fdc98 === "object" && _0x4fdc98.success === false && !_0x238d16(_0x4fdc98);
    if (_0x13116a) {
      _0x5e0bb9(_0x907c36, _0x4fdc98 && typeof _0x4fdc98 === "object" && (_0x4fdc98.error || _0x4fdc98.reason) || "版本切换失败");
      return false;
    }
    return _0x4fdc98;
  }
  async function _0x5e0bb9(_0x8d9c0d, _0x5dd006) {
    try {
      await window.ipcRenderer.invoke("mpv-episode-switch-notify", "version-failed", {
        mediaSourceId: String(_0x8d9c0d || ""),
        reason: _0x5dd006 || "版本切换失败"
      });
    } catch (_0x1dd2a1) {}
  }
  async function _0x21eecf(_0xaa5cf5, _0x27f0e1) {
    const _0x51cfd7 = String(_0xaa5cf5 && _0xaa5cf5.mediaSourceId || "");
    const _0x5c8653 = String(_0xaa5cf5 && _0xaa5cf5.itemId || "");
    if (!_0x27f0e1 || !_0x27f0e1.cur || String(_0x27f0e1.cur.plexRatingKey || "") !== _0x5c8653) {
      _0x5e0bb9(_0x51cfd7, "当前播放条目已变化");
      return false;
    }
    const _0x33d900 = _0x27f0e1.pi.versions;
    const _0x57a6d7 = _0x33d900 && String(_0x33d900.itemId || "") === _0x5c8653 && Array.isArray(_0x33d900.list) ? _0x33d900.list.find(function (_0x41fc6d) {
      return _0x41fc6d && String(_0x41fc6d.id) === _0x51cfd7;
    }) : null;
    if (!_0x57a6d7) {
      _0x5e0bb9(_0x51cfd7, "目标版本不在当前条目的版本列表中");
      return false;
    }
    if (String(_0x27f0e1.pi.currentMediaSourceId || _0x27f0e1.cur.plexMediaId || "") === _0x51cfd7) {
      return true;
    }
    if (typeof window.pwRepointPlexPlaylistToVersion !== "function") {
      _0x5e0bb9(_0x51cfd7, "Plex 版本组件尚未就绪");
      return false;
    }
    const _0x559e62 = window.pwRepointPlexPlaylistToVersion(_0x27f0e1.pi, _0x27f0e1.idx, _0x51cfd7);
    if (!_0x559e62) {
      _0x5e0bb9(_0x51cfd7, "当前条目缺少该版本的播放数据");
      return false;
    }
    const _0x3c2a03 = _0x559e62.playlist[_0x27f0e1.idx];
    const _0x300e92 = window._kopSwitchGen = (window._kopSwitchGen || 0) + 1;
    try {
      if (window._kopPrefetchClear) {
        await Promise.race([window._kopPrefetchClear({
          reuseSwitchLock: window._kopEpSwitchRouteOwnsLock === true
        }), new Promise(function (_0x1f8653) {
          setTimeout(_0x1f8653, 1200);
        })]);
      }
    } catch (_0x1cc346) {}
    const _0x504c48 = _0xaa5cf5 && typeof _0xaa5cf5.position === "number" && isFinite(_0xaa5cf5.position) && _0xaa5cf5.position > 0 ? _0xaa5cf5.position : 0;
    const _0x45fb67 = {
      title: _0x3c2a03.title || _0x3c2a03.name || ""
    };
    if (_0x504c48) {
      _0x45fb67.startTime = _0x504c48;
    }
    if (_0x3c2a03.subtitleFile) {
      _0x45fb67.subtitleFile = _0x3c2a03.subtitleFile;
    }
    if (Array.isArray(_0x3c2a03.subtitleInfos) && _0x3c2a03.subtitleInfos.length) {
      _0x45fb67.subtitleInfos = _0x3c2a03.subtitleInfos.slice();
    }
    let _0x92dfa0 = _0x3c2a03.url;
    let _0x1269ca = "";
    try {
      const _0x3d888c = await _0x53cb0d(_0x559e62, _0x3c2a03);
      if (_0x3d888c && _0x3d888c.target) {
        _0x92dfa0 = _0x3d888c.target.playUrl;
        _0x1269ca = String(_0x3c2a03.plexStrmPointerUrl || _0x3c2a03.url || "");
        if (Array.isArray(_0x3d888c.target.httpHeaders) && _0x3d888c.target.httpHeaders.length) {
          _0x45fb67.httpHeaders = _0x3d888c.target.httpHeaders.slice();
        }
        if (_0x3d888c.target.mediaKind === "disc") {
          _0x45fb67.discImage = "iso";
        }
      }
    } catch (_0x5694de) {
      _0x5e0bb9(_0x51cfd7, _0x5694de && _0x5694de.message || "版本地址不可播放");
      return false;
    }
    if (!_0x92dfa0) {
      _0x5e0bb9(_0x51cfd7, "版本地址缺失");
      return false;
    }
    try {
      if (window.polarisPrepareMpvLaunch) {
        await window.polarisPrepareMpvLaunch("mpv_pro_effects");
      }
    } catch (_0x22ca8b) {}
    let _0x1d78ea = null;
    try {
      _0x1d78ea = await window.ipcRenderer.invoke("mpv-start", _0x92dfa0, _0x45fb67);
    } catch (_0x25633b) {
      _0x5e0bb9(_0x51cfd7, "版本切换异常");
      return false;
    }
    if (_0x169b5a(_0x1d78ea)) {
      _0x5e0bb9(_0x51cfd7, _0x1d78ea && (_0x1d78ea.error || _0x1d78ea.message) || "版本切换失败");
      return false;
    }
    if (!_0x1d78ea || _0x1d78ea.success !== true) {
      return _0x1d78ea;
    }
    if (_0x300e92 !== window._kopSwitchGen) {
      return _0x1d78ea;
    }
    try {
      if (window.polarisPushMpvPlaylistInfo) {
        await window.polarisPushMpvPlaylistInfo(_0x559e62);
      } else {
        await window.ipcRenderer.invoke("mpv-set-playlist-info", _0x559e62);
      }
      if (window._currentEpisodeInfo && window._currentEpisodeInfo.playlistInfo) {
        window._currentEpisodeInfo.playlistInfo = _0x559e62;
      }
      window._currentVideoPath = _0x92dfa0;
      _0x2482af(_0x3c2a03, _0x27f0e1.idx, _0x1269ca || _0x92dfa0);
      if (window._kopPrefetchRebuild) {
        window._kopPrefetchRebuild(_0x559e62, _0x27f0e1.idx);
      }
    } catch (_0xbfad86) {}
    return _0x1d78ea;
  }
  async function _0x1afe1e(_0xf76dfc, _0x58a299, _0x445084) {
    if (!_0xf76dfc || !window._playEmbyEpisode) {
      _0x27dc87(_0x58a299, "Emby 播放接口不可用", "resolve");
      return false;
    }
    try {
      if (typeof window._kopCommitPrefetchedTarget === "function" && (await window._kopCommitPrefetchedTarget(_0x58a299))) {
        return true;
      }
    } catch (_0x20e146) {}
    try {
      if (window._kopPrefetchClear) {
        await Promise.race([window._kopPrefetchClear({
          reuseSwitchLock: window._kopEpSwitchRouteOwnsLock === true
        }), new Promise(function (_0x194ca2) {
          setTimeout(_0x194ca2, 1200);
        })]);
      }
    } catch (_0x4d2e97) {}
    try {
      const _0x17d75a = {
        episodeSwitchIntent: Object.freeze({
          targetIndex: _0x58a299,
          targetItemId: String(_0xf76dfc.Id || ""),
          serverUrl: "",
          seriesId: _0xf76dfc.SeriesId || null,
          seasonId: _0xf76dfc.SeasonId || null,
          playlistLength: null
        })
      };
      const _0x37d30c = await window._playEmbyEpisode(_0xf76dfc, _0x17d75a);
      if (_0x37d30c === false) {
        if (window._currentEpisodeInfo && window._currentEpisodeInfo.episodeIndex === _0x58a299 && typeof _0x445084 === "number") {
          window._currentEpisodeInfo.episodeIndex = _0x445084;
        }
        _0x27dc87(_0x58a299, "Emby 切集失败", _0x1b55e6(_0x17d75a));
      }
      return _0x37d30c;
    } catch (_0x5dc758) {
      _0x27dc87(_0x58a299, "Emby 切集异常");
      return false;
    }
  }
  function _0x2092e3(_0x5187c1, _0xe8c4f9) {
    const _0x41850c = window._cloudFolderPlaylist;
    const _0x44e96e = String(_0x5187c1 && _0x5187c1.pi && (_0x5187c1.pi.sourceKey || _0x5187c1.pi._tmdbSourceKey) || "");
    const _0x15f3cf = String(_0x41850c && (_0x41850c.sourceKey || _0x41850c._tmdbSourceKey) || "");
    if ((_0x44e96e || _0x15f3cf) && (!_0x44e96e || !_0x15f3cf || _0x44e96e !== _0x15f3cf)) {
      return false;
    }
    return !!_0x41850c && !!Array.isArray(_0x41850c.files) && !!(_0x41850c.files.length > 1) && !!(_0xe8c4f9 < _0x41850c.files.length) && !!_0x41850c.files[_0xe8c4f9] && !!_0x5187c1.list[_0xe8c4f9] && String(_0x41850c.files[_0xe8c4f9].path || "") === String(_0x5187c1.list[_0xe8c4f9].cloudPath || "");
  }
  function _0x37f6ed(_0x35e805, _0x5bd7b5) {
    return !!_0x5b256d.playlist.length && _0x5b256d.playlist.length === _0x35e805.list.length && !!_0x5b256d.playlist[_0x5bd7b5] && !!_0x35e805.list[_0x5bd7b5] && String(_0x5b256d.playlist[_0x5bd7b5].url || "") === String(_0x35e805.list[_0x5bd7b5].url || "");
  }
  function _0x50aee5(_0x56dbe2, _0x2c90ae) {
    const _0xba5656 = window._cloudFolderPlaylist || null;
    const _0x4c81ea = String(_0x56dbe2 && _0x56dbe2.cloudType || "").trim().toLowerCase();
    const _0x31d64a = String(_0x2c90ae && _0x2c90ae.cloudType || "").trim().toLowerCase();
    const _0x3b0397 = String(_0xba5656 && _0xba5656.cloudType || "").trim().toLowerCase();
    const _0x4b1fed = [_0x4c81ea, _0x31d64a];
    if (!_0x4c81ea && !_0x31d64a) {
      _0x4b1fed.push(_0x3b0397);
    }
    const _0x3b4087 = Array.from(new Set(_0x4b1fed.filter(Boolean)));
    if (_0x3b4087.length > 1) {
      throw new Error("播放列表协议身份冲突，请重新打开该视频");
    }
    const _0x119b45 = _0x3b4087[0] || _0x3b0397;
    const _0x12d262 = ["local", "cd2", "openlist", "webdav", "smb", "sftp", "dlna"].includes(_0x119b45);
    if (!_0x12d262) {
      return Object.freeze({
        cloudType: _0x119b45,
        cfg: null,
        sourceKey: "",
        accountSourceKey: "",
        storageRootKey: ""
      });
    }
    const _0x424873 = function (_0x1a6ad0) {
      _0x1a6ad0 = _0x1a6ad0 || {};
      return String(_0x119b45 === "local" ? _0x1a6ad0.storageRootKey || _0x1a6ad0._diskKey || _0x1a6ad0.sourceKey || _0x1a6ad0._tmdbSourceKey || "" : _0x1a6ad0.accountSourceKey || _0x1a6ad0.sourceKey || _0x1a6ad0._tmdbSourceKey || "").trim();
    };
    const _0x520621 = _0x424873(_0x56dbe2);
    const _0x25e54b = _0x424873(_0x2c90ae);
    const _0x795741 = _0x3b0397 === _0x119b45 ? _0x424873(_0xba5656) : "";
    const _0x4938a1 = Array.from(new Set([_0x520621, _0x25e54b, _0x795741].filter(Boolean)));
    if (_0x4938a1.length > 1) {
      throw new Error("播放列表来源身份冲突，请重新打开该视频");
    }
    const _0x3350b9 = _0x4938a1[0] || "";
    let _0x4c1bc8 = null;
    try {
      _0x4c1bc8 = typeof window.cbLoadConfig === "function" ? window.cbLoadConfig() : null;
      if ((!_0x4c1bc8 || !_0x4c1bc8[_0x119b45]) && typeof window.cloudLoadConfig === "function") {
        _0x4c1bc8 = window.cloudLoadConfig();
      }
    } catch (_0x5d3e57) {
      _0x4c1bc8 = null;
    }
    const _0x37fbb5 = _0x4c1bc8 && _0x4c1bc8[_0x119b45] || {};
    if ((_0x119b45 === "cd2" || _0x119b45 === "openlist" || _0x119b45 === "webdav") && !_0x37fbb5.url) {
      throw new Error("当前云盘配置不可用");
    }
    if (_0x119b45 === "smb" && !_0x37fbb5.ip) {
      throw new Error("当前 SMB 配置不可用");
    }
    if (_0x119b45 === "sftp" && !_0x37fbb5.host) {
      throw new Error("当前 SFTP 配置不可用");
    }
    let _0x143c5d = "";
    try {
      _0x143c5d = String(typeof window.cbGetCloudSourceKey === "function" ? window.cbGetCloudSourceKey(_0x119b45, _0x37fbb5, null) : "");
    } catch (_0x4a285a) {}
    const _0x32afe7 = _0x119b45 === "cd2" || _0x119b45 === "openlist" || _0x119b45 === "webdav" || _0x119b45 === "smb" || _0x119b45 === "sftp";
    if (_0x32afe7 && !_0x3350b9) {
      throw new Error("旧播放列表缺少来源身份，请重新打开该视频");
    }
    if (_0x119b45 !== "local" && _0x3350b9 && (!_0x143c5d || _0x143c5d !== _0x3350b9)) {
      throw new Error("播放列表属于另一来源配置，请切回对应账户");
    }
    const _0x52076f = Object.freeze(Object.assign({}, _0x37fbb5));
    return Object.freeze({
      cloudType: _0x119b45,
      cfg: _0x52076f,
      sourceKey: _0x3350b9,
      accountSourceKey: _0x119b45 === "local" ? "" : _0x3350b9,
      storageRootKey: _0x119b45 === "local" ? _0x3350b9 : ""
    });
  }
  async function _0x10e9c2(_0x4fc8ce, _0x3f7c96, _0x2b494b) {
    _0x2b494b = _0x2b494b || _0x50aee5(_0x4fc8ce, _0x3f7c96);
    const _0x508b72 = _0x2b494b.cloudType;
    const _0x286631 = _0x3f7c96 && _0x3f7c96.cloudPath ? String(_0x3f7c96.cloudPath) : "";
    if (_0x508b72 !== "openlist" && _0x508b72 !== "cd2" && _0x508b72 !== "webdav" || !_0x286631 || /\.strm$/i.test(_0x286631)) {
      return null;
    }
    const _0x51185d = _0x2b494b.cfg;
    return await _0x4e39ac(_0x508b72, _0x51185d, _0x286631, {
      timeoutMs: 15000
    });
  }
  function _0x2b9d2a(_0x12da4a) {
    if (!_0x12da4a || !window.PolarisStrm) {
      return false;
    }
    return window.PolarisStrm.isPointer(_0x12da4a.cloudPath || _0x12da4a.pointerPath || "") || window.PolarisStrm.isPointer(_0x12da4a.pointerUrl || _0x12da4a.url || "");
  }
  async function _0x5c80f4(_0x5de9a3, _0x5753b6, _0x467df9) {
    if (!_0x2b9d2a(_0x5753b6)) {
      return null;
    }
    if (!window.PolarisStrm || typeof window.PolarisStrm.resolve !== "function") {
      throw new Error("STRM 统一解析器尚未就绪");
    }
    _0x467df9 = _0x467df9 || _0x50aee5(_0x5de9a3, _0x5753b6);
    const _0x3a91f6 = String(_0x5753b6 && (_0x5753b6.cloudPath || _0x5753b6.pointerPath) || "");
    const _0x4a0c5c = String(_0x5753b6 && (_0x5753b6.pointerUrl || (_0x467df9.cloudType === "dlna" ? _0x5753b6.url : "")) || "");
    return await window.PolarisStrm.resolve({
      pointerPath: _0x3a91f6,
      pointerUrl: _0x4a0c5c,
      sourceType: _0x467df9.cloudType,
      cfg: _0x467df9.cfg || {},
      sourceKey: _0x467df9.sourceKey || ""
    });
  }
  async function _0x53cb0d(_0x48ab93, _0x4cc90a) {
    if (!_0x4cc90a || !_0x4cc90a.plexStrmPointerUrl && !_0x4cc90a.plexStrmPointerName) {
      return null;
    }
    if (String(_0x48ab93 && _0x48ab93.serverType || "").toLowerCase() !== "plex" || !_0x48ab93.serverUrl) {
      throw new Error("Plex STRM 播放列表缺少服务器身份");
    }
    if (typeof window._plexResolveConfiguredStrmPart !== "function") {
      throw new Error("Plex STRM 解析组件尚未就绪");
    }
    const _0xca2c99 = await window._plexResolveConfiguredStrmPart(_0x4cc90a, _0x48ab93.serverUrl);
    if (!_0xca2c99 || !_0xca2c99.target || !_0xca2c99.target.playUrl) {
      throw new Error("Plex STRM 未生成可播放目标");
    }
    return _0xca2c99;
  }
  async function _0x3fe72a(_0x54fe05, _0x554e7b, _0x5d4f19) {
    const _0x128b41 = Array.isArray(_0x54fe05) ? _0x54fe05 : [];
    if (!_0x128b41.length || !_0x554e7b || !_0x554e7b.cfg || !_0x554e7b.cfg.url) {
      return _0x128b41;
    }
    if (!window.PolarisStrm || typeof window.PolarisStrm.proxySourceUrl !== "function") {
      return [];
    }
    let _0x5309c9 = Array.isArray(_0x5d4f19) ? _0x5d4f19.slice() : [];
    if (!_0x5309c9.length && _0x554e7b.cfg.username && _0x554e7b.cfg.password) {
      const _0x47003b = btoa(unescape(encodeURIComponent(_0x554e7b.cfg.username + ":" + _0x554e7b.cfg.password)));
      _0x5309c9 = ["Authorization: Basic " + _0x47003b];
    }
    if (!_0x5309c9.length) {
      return _0x128b41;
    }
    const _0x2b2cc4 = [];
    for (const _0x2dd65b of _0x128b41) {
      if (!_0x2dd65b || !_0x2dd65b.url) {
        continue;
      }
      try {
        const _0x173075 = await window.PolarisStrm.proxySourceUrl(_0x2dd65b.url, _0x5309c9, _0x554e7b.cfg.url);
        _0x2b2cc4.push(Object.assign({}, _0x2dd65b, {
          url: _0x173075,
          sourceUrl: _0x2dd65b.url
        }));
      } catch (_0x2ef3a7) {}
    }
    return _0x2b2cc4;
  }
  async function _0x42e174(_0xac13e5, _0x538a51) {
    const _0x4976ab = window._kopSwitchGen = (window._kopSwitchGen || 0) + 1;
    let _0x13b941 = false;
    try {
      let _0x63cc2b = _0x538a51 || null;
      if (!_0x63cc2b) {
        const _0x567fc3 = await window.ipcRenderer.invoke("mpv-get-playlist-info");
        _0x63cc2b = _0x567fc3 && _0x567fc3.success && _0x567fc3.playlistInfo || null;
      }
      const _0x135b2c = _0x63cc2b && _0x63cc2b.playlist;
      const _0x4f203e = _0x135b2c && _0x135b2c[_0xac13e5] ? _0x135b2c[_0xac13e5] : null;
      if (_0x4f203e && _0x4f203e.embyId) {
        let _0x436f7d = parseInt(_0x63cc2b && _0x63cc2b.currentIndex, 10);
        if (!isFinite(_0x436f7d) || _0x436f7d < 0 || _0x436f7d >= _0x135b2c.length) {
          _0x436f7d = 0;
        }
        return await _0x4319e4({
          pi: _0x63cc2b,
          list: _0x135b2c,
          idx: _0x436f7d,
          cur: _0x135b2c[_0x436f7d] || null,
          kind: "emby"
        }, _0xac13e5, window._embySeriesEpisodes ? window._embySeriesEpisodes() : null);
      }
      if (_0x4f203e && _0x4f203e.url) {
        let _0x4f9145 = null;
        try {
          _0x4f9145 = _0x50aee5(_0x63cc2b, _0x4f203e);
        } catch (_0x195939) {
          _0x27dc87(_0xac13e5, _0x195939 && _0x195939.message || "云盘来源不匹配", "resolve");
          return;
        }
        const _0x281f28 = {
          title: _0x4f203e.title || _0x4f203e.name || ""
        };
        if (_0x4f203e.subtitleFile) {
          _0x281f28.subtitleFile = _0x4f203e.subtitleFile;
        }
        if (Array.isArray(_0x4f203e.subtitleInfos) && _0x4f203e.subtitleInfos.length) {
          _0x281f28.subtitleInfos = _0x4f203e.subtitleInfos.slice();
        }
        if (_0x281f28.subtitleFile || _0x281f28.subtitleInfos) {
          _0x281f28.subAuto = "no";
        }
        const _0x175168 = Array.isArray(_0x4f203e.httpHeaders) && _0x4f203e.httpHeaders.length ? _0x4f203e.httpHeaders : _0x63cc2b && Array.isArray(_0x63cc2b.httpHeaders) && _0x63cc2b.httpHeaders.length ? _0x63cc2b.httpHeaders : null;
        if (_0x175168) {
          _0x281f28.httpHeaders = _0x175168.slice();
        }
        let _0x40ca75 = _0x4f203e.url;
        let _0x3e9f91 = "";
        let _0x1bc027 = null;
        try {
          _0x1bc027 = await _0x53cb0d(_0x63cc2b, _0x4f203e);
          if (!_0x1bc027) {
            _0x1bc027 = await _0x5c80f4(_0x63cc2b, _0x4f203e, _0x4f9145);
          }
          if (_0x1bc027 && _0x1bc027.target) {
            _0x40ca75 = _0x1bc027.target.playUrl;
            _0x3e9f91 = String(_0x4f203e.plexStrmPointerUrl || _0x4f203e.cloudPath || _0x4f203e.pointerUrl || _0x4f203e.url || "");
            if (Array.isArray(_0x1bc027.target.httpHeaders) && _0x1bc027.target.httpHeaders.length) {
              _0x281f28.httpHeaders = _0x1bc027.target.httpHeaders.slice();
            } else {
              delete _0x281f28.httpHeaders;
            }
          } else {
            const _0x1a2837 = await _0x10e9c2(_0x63cc2b, _0x4f203e, _0x4f9145);
            if (_0x1a2837 && _0x1a2837.url) {
              _0x40ca75 = _0x1a2837.url;
              _0x3e9f91 = _0x1a2837.sourceUrl || _0x4f203e.url;
              if (_0x1a2837.authResolved === true) {
                if (Array.isArray(_0x1a2837.httpHeaders) && _0x1a2837.httpHeaders.length) {
                  _0x281f28.httpHeaders = _0x1a2837.httpHeaders.slice();
                } else {
                  delete _0x281f28.httpHeaders;
                }
              }
            }
          }
        } catch (_0x16a4e7) {
          _0x27dc87(_0xac13e5, _0x16a4e7 && _0x16a4e7.message || "切集地址不可播放", "resolve");
          return;
        }
        if (/\.iso(\?|$)/i.test(String(_0x4f203e.cloudPath || "")) || _0x1bc027 && _0x1bc027.target && _0x1bc027.target.mediaKind === "disc") {
          _0x281f28.discImage = "iso";
        }
        if (/\.iso$/i.test(_0x40ca75) && !/^https?:/i.test(_0x40ca75)) {
          if (typeof window._kopResolveDiscTarget === "function") {
            const _0x1c0720 = await window._kopResolveDiscTarget(_0x40ca75);
            if (_0x1c0720.discOpts) {
              Object.assign(_0x281f28, _0x1c0720.discOpts);
            }
            _0x40ca75 = _0x1c0720.url;
          } else {
            _0x281f28.blurayIso = _0x40ca75;
            _0x40ca75 = "bd://longest";
          }
        }
        try {
          if (window.polarisPrepareMpvLaunch) {
            await window.polarisPrepareMpvLaunch("mpv_pro_effects");
          }
        } catch (_0x45e79e) {}
        let _0x8e78d2 = null;
        let _0x3a182e = false;
        if (window._kopPrefetch && window._kopPrefetch.url && _0x40ca75 === (window._kopPrefetch.sourceUrl || window._kopPrefetch.url)) {
          try {
            var _0x5b8c47 = window._kopPrefetch;
            _0x13b941 = true;
            await window.ipcRenderer.invoke("mpv-command", "playlist-next", "weak");
            var _0x5898bc = await window.ipcRenderer.invoke("mpv-finalize-prefetch-handoff", _0x5b8c47.url);
            if (!_0x5898bc || _0x5898bc.success !== true) {
              throw new Error("prefetched handoff was not committed");
            }
            var _0x3aef81 = window._kopPrefetchConsume ? window._kopPrefetchConsume(_0x5b8c47) : _0x5b8c47;
            try {
              await window.ipcRenderer.invoke("mpv-command", "set_property", "start", "none");
            } catch (_0x4c006c) {}
            try {
              await window.ipcRenderer.invoke("mpv-command", "set_property", "sub-delay", 0);
            } catch (_0x4729eb) {}
            _0x3a182e = true;
            _0x8e78d2 = {
              success: true,
              _kopViaPrefetch: true
            };
          } catch (_0x4bde51) {
            var _0x5223f6 = null;
            try {
              if (window._kopPrefetchClear) {
                _0x5223f6 = await window._kopPrefetchClear({
                  reuseSwitchLock: window._kopEpSwitchRouteOwnsLock === true
                });
              }
            } catch (_0x5c9065) {}
            _0x8e78d2 = _0x5223f6 && _0x5223f6.adopted === true ? {
              success: true,
              _kopViaPrefetch: true
            } : null;
          }
        }
        if (!_0x8e78d2) {
          _0x13b941 = true;
          _0x8e78d2 = await window.ipcRenderer.invoke("mpv-start", _0x40ca75, _0x281f28);
        }
        if (_0x169b5a(_0x8e78d2)) {
          _0x27dc87(_0xac13e5, _0x8e78d2 && (_0x8e78d2.error || _0x8e78d2.message) || "切集失败", _0x290af4(_0x8e78d2));
          return;
        }
        if (_0x238d16(_0x8e78d2)) {
          return;
        }
        if (_0x3a182e && _0x281f28.subtitleFile) {
          _0x67e24c({
            subtitleFile: _0x281f28.subtitleFile,
            subtitleInfos: Array.isArray(_0x281f28.subtitleInfos) ? _0x281f28.subtitleInfos.slice() : []
          }, _0x3aef81 && _0x3aef81.url || _0x5b8c47.url || "");
        }
        try {
          if (_0x4976ab === window._kopSwitchGen) {
            const _0x27dd6a = _0x2f40dd(Object.assign({}, _0x63cc2b, {
              currentIndex: _0xac13e5
            }), _0xac13e5);
            _0xb98430(_0x27dd6a, _0xac13e5);
            if (window.polarisPushMpvPlaylistInfo) {
              await window.polarisPushMpvPlaylistInfo(_0x27dd6a);
            } else {
              await window.ipcRenderer.invoke("mpv-set-playlist-info", _0x27dd6a);
            }
            _0x2482af(_0x4f203e, _0xac13e5, _0x3e9f91 || _0x40ca75);
            if (window._kopPrefetchRebuild) {
              window._kopPrefetchRebuild(_0x63cc2b, _0xac13e5);
            }
            try {
              if (_0x4f203e.plexRatingKey && window._mpvPlexSync && window._mpvPlexSync.accessToken && String(window._mpvPlexSync.ratingKey || "") !== String(_0x4f203e.plexRatingKey)) {
                if (window._plexProgressSync && typeof window._plexProgressSync.start === "function") {
                  window._plexProgressSync.start(String(_0x4f203e.plexRatingKey), window._mpvPlexSync.serverUrl, window._mpvPlexSync.accessToken);
                }
                window._mpvPlexSync.ratingKey = String(_0x4f203e.plexRatingKey);
                window._mpvPlexSync.lastPosition = 0;
                window._mpvPlexSync.isPaused = false;
              }
            } catch (_0x15222b) {}
          }
        } catch (_0x24f3be) {}
      } else {
        _0x27dc87(_0xac13e5, "无法定位目标集", "resolve");
      }
    } catch (_0x48c2a4) {
      _0x27dc87(_0xac13e5, _0x48c2a4 && _0x48c2a4.message || "切集异常", _0x13b941 ? "load" : "resolve");
    }
  }
  async function _0x3a06e1() {
    const _0x32cf9a = await _0x5f04ab();
    if (_0x32cf9a) {
      const _0x3476d5 = _0x32cf9a.idx - 1;
      if (_0x32cf9a.kind === "emby") {
        if (_0x3476d5 < 0) {
          if (window._showToast) {
            window._showToast("已经是第一集", "⚠️");
          }
          return;
        }
        const _0x5069e8 = window._embySeriesEpisodes ? window._embySeriesEpisodes() : null;
        await _0x4319e4(_0x32cf9a, _0x3476d5, _0x5069e8);
        return;
      }
      if (_0x32cf9a.kind === "cloud") {
        if (_0x3476d5 < 0) {
          if (window._showToast) {
            window._showToast("已经是第一个", "⚠️");
          }
          return;
        }
        const _0x18791a = _0x5b256d.playlist.find(_0x31ce1d => _0x31ce1d.id === _0x5b256d.currentId);
        if (_0x2092e3(_0x32cf9a, _0x3476d5) && _0x18791a && _0x18791a.source === "cloud" && typeof _0x18791a.cloudFolderIndex === "number") {
          const _0x4f2c99 = window._cloudFolderPlaylist.files[_0x3476d5];
          await _0x340ea9(_0x18791a, _0x4f2c99, _0x3476d5);
          return;
        }
        await _0x42e174(_0x3476d5, _0x32cf9a.pi);
        return;
      }
      const _0x2f589a = (_0x32cf9a.idx - 1 + _0x32cf9a.list.length) % _0x32cf9a.list.length;
      if (_0x37f6ed(_0x32cf9a, _0x2f589a)) {
        const _0x41838d = _0x5b256d.playlist[_0x2f589a];
        _0x5b256d.currentId = _0x41838d.id;
        await _0x5db89e(_0x41838d, _0x2f589a);
        _0x443321();
        return;
      }
      if (_0x3476d5 < 0) {
        if (window._showToast) {
          window._showToast("已经是第一集", "⚠️");
        }
        return;
      }
      await _0x42e174(_0x3476d5, _0x32cf9a.pi);
      return;
    }
    if (_0x5b256d.playlist.length === 0) {
      return;
    }
    const _0x142e78 = _0x5b256d.playlist.find(_0x3177c2 => _0x3177c2.id === _0x5b256d.currentId);
    if (_0x142e78 && _0x142e78.source === "emby" && typeof _0x142e78.embyEpisodeIndex === "number") {
      const _0x3fbdae = window._embySeriesEpisodes ? window._embySeriesEpisodes() : null;
      if (_0x3fbdae && _0x3fbdae.length > 1) {
        const _0xb9c02a = _0x142e78.embyEpisodeIndex - 1;
        if (_0xb9c02a >= 0 && _0x3fbdae[_0xb9c02a]) {
          await _0x1afe1e(_0x3fbdae[_0xb9c02a], _0xb9c02a, _0x142e78.embyEpisodeIndex);
          return;
        } else {
          if (window._showToast) {
            window._showToast("已经是第一集", "⚠️");
          }
          return;
        }
      }
    }
    if (_0x142e78 && _0x142e78.source === "cloud" && typeof _0x142e78.cloudFolderIndex === "number") {
      const _0x1762f9 = window._cloudFolderPlaylist?.files;
      if (_0x1762f9 && _0x1762f9.length > 1) {
        const _0x5cd98f = _0x142e78.cloudFolderIndex - 1;
        if (_0x5cd98f >= 0) {
          const _0x17a0e9 = _0x1762f9[_0x5cd98f];
          await _0x340ea9(_0x142e78, _0x17a0e9, _0x5cd98f);
          return;
        } else {
          if (window._showToast) {
            window._showToast("已经是第一个", "⚠️");
          }
          return;
        }
      }
    }
    const _0x1bf63c = _0x5b256d.playlist.findIndex(_0x144cae => _0x144cae.id === _0x5b256d.currentId);
    const _0x35a0c1 = _0x5b256d.playlist[(_0x1bf63c - 1 + _0x5b256d.playlist.length) % _0x5b256d.playlist.length];
    _0x5b256d.currentId = _0x35a0c1.id;
    await _0x5db89e(_0x35a0c1, (_0x1bf63c - 1 + _0x5b256d.playlist.length) % _0x5b256d.playlist.length);
    _0x443321();
  }
  async function _0x4131cf() {
    const _0x3dcbca = await _0x5f04ab();
    if (_0x3dcbca) {
      const _0x5f2b8f = _0x3dcbca.idx + 1;
      if (_0x3dcbca.kind === "emby") {
        if (_0x5f2b8f >= _0x3dcbca.list.length) {
          if (window._showToast) {
            window._showToast("已经是最后一集", "⚠️");
          }
          return;
        }
        const _0x2e10e5 = window._embySeriesEpisodes ? window._embySeriesEpisodes() : null;
        await _0x4319e4(_0x3dcbca, _0x5f2b8f, _0x2e10e5);
        return;
      }
      if (_0x3dcbca.kind === "cloud") {
        if (_0x5f2b8f >= _0x3dcbca.list.length) {
          if (window._showToast) {
            window._showToast("已经是最后一个", "⚠️");
          }
          return;
        }
        const _0x37e9b5 = _0x5b256d.playlist.find(_0x3eab19 => _0x3eab19.id === _0x5b256d.currentId);
        if (_0x2092e3(_0x3dcbca, _0x5f2b8f) && _0x37e9b5 && _0x37e9b5.source === "cloud" && typeof _0x37e9b5.cloudFolderIndex === "number") {
          const _0x1804a7 = window._cloudFolderPlaylist.files[_0x5f2b8f];
          const _0xa460c7 = await _0x340ea9(_0x37e9b5, _0x1804a7, _0x5f2b8f);
          if (_0xa460c7 && window._currentEpisodeInfo) {
            window._currentEpisodeInfo.episodeIndex = _0x5f2b8f;
          }
          return;
        }
        await _0x42e174(_0x5f2b8f, _0x3dcbca.pi);
        return;
      }
      const _0x4ad717 = (_0x3dcbca.idx + 1) % _0x3dcbca.list.length;
      if (_0x37f6ed(_0x3dcbca, _0x4ad717)) {
        const _0x229e7f = _0x5b256d.playlist[_0x4ad717];
        _0x5b256d.currentId = _0x229e7f.id;
        await _0x5db89e(_0x229e7f, _0x4ad717);
        _0x443321();
        if (window._currentEpisodeInfo) {
          window._currentEpisodeInfo.episodeIndex = _0x4ad717;
        }
        return;
      }
      if (_0x5f2b8f >= _0x3dcbca.list.length) {
        if (window._showToast) {
          window._showToast("已经是最后一集", "⚠️");
        }
        return;
      }
      await _0x42e174(_0x5f2b8f, _0x3dcbca.pi);
      return;
    }
    if (_0x5b256d.playlist.length === 0) {
      return;
    }
    const _0x251cb5 = _0x5b256d.playlist.find(_0x3e3b3c => _0x3e3b3c.id === _0x5b256d.currentId);
    if (_0x251cb5 && _0x251cb5.source === "emby" && typeof _0x251cb5.embyEpisodeIndex === "number") {
      const _0x2171b1 = window._embySeriesEpisodes ? window._embySeriesEpisodes() : null;
      if (_0x2171b1 && _0x2171b1.length > 1) {
        const _0x44be3d = _0x251cb5.embyEpisodeIndex + 1;
        if (_0x44be3d < _0x2171b1.length && _0x2171b1[_0x44be3d]) {
          await _0x1afe1e(_0x2171b1[_0x44be3d], _0x44be3d, _0x251cb5.embyEpisodeIndex);
          return;
        } else {
          if (window._showToast) {
            window._showToast("已经是最后一集", "⚠️");
          }
          return;
        }
      }
    }
    if (_0x251cb5 && _0x251cb5.source === "cloud" && typeof _0x251cb5.cloudFolderIndex === "number") {
      const _0x2de12a = window._cloudFolderPlaylist?.files;
      if (_0x2de12a && _0x2de12a.length > 1) {
        const _0x47a293 = _0x251cb5.cloudFolderIndex + 1;
        if (_0x47a293 < _0x2de12a.length) {
          const _0x271c40 = _0x2de12a[_0x47a293];
          const _0x5ebc7e = await _0x340ea9(_0x251cb5, _0x271c40, _0x47a293);
          if (_0x5ebc7e && window._currentEpisodeInfo) {
            window._currentEpisodeInfo.episodeIndex = _0x47a293;
          }
          return;
        } else {
          if (window._showToast) {
            window._showToast("已经是最后一个", "⚠️");
          }
          return;
        }
      }
    }
    const _0x2e8438 = _0x5b256d.playlist.findIndex(_0x5f59c9 => _0x5f59c9.id === _0x5b256d.currentId);
    const _0x4b93e2 = _0x5b256d.playlist[(_0x2e8438 + 1) % _0x5b256d.playlist.length];
    _0x5b256d.currentId = _0x4b93e2.id;
    await _0x5db89e(_0x4b93e2, (_0x2e8438 + 1) % _0x5b256d.playlist.length);
    _0x443321();
    if (window._currentEpisodeInfo) {
      window._currentEpisodeInfo.episodeIndex = (_0x2e8438 + 1) % _0x5b256d.playlist.length;
    }
  }
  async function _0x5db89e(_0x1f0f06, _0x480248) {
    const _0x4dfc77 = window._kopSwitchGen = (window._kopSwitchGen || 0) + 1;
    let _0x32613a = null;
    try {
      const _0xbbe447 = await window.ipcRenderer.invoke("mpv-get-playlist-info");
      _0x32613a = _0xbbe447 && _0xbbe447.success && _0xbbe447.playlistInfo ? _0xbbe447.playlistInfo : null;
    } catch (_0x5a6d3f) {}
    let _0x373020 = false;
    try {
      _0x373020 = await _0x55441b(_0x1f0f06);
    } catch (_0x31b667) {
      _0x373020 = false;
    }
    if (_0x169b5a(_0x373020 === true ? {
      success: true
    } : _0x373020)) {
      _0x27dc87(_0x480248, _0x373020 && (_0x373020.error || _0x373020.message) || "切集失败", _0x290af4(_0x373020));
      return;
    }
    if (_0x238d16(_0x373020)) {
      return;
    }
    try {
      if (_0x32613a && typeof _0x480248 === "number" && _0x4dfc77 === window._kopSwitchGen) {
        _0x2482af(_0x1f0f06, _0x480248, _0x1f0f06 && _0x1f0f06.url || "");
        const _0x6ef3c7 = Object.assign({}, _0x32613a, {
          currentIndex: _0x480248
        });
        if (window.polarisPushMpvPlaylistInfo) {
          await window.polarisPushMpvPlaylistInfo(_0x6ef3c7);
        } else {
          await window.ipcRenderer.invoke("mpv-set-playlist-info", _0x6ef3c7);
        }
      }
    } catch (_0x576b11) {}
  }
  async function _0x64a829(_0x5b9613, _0x369716, _0x5648a4) {
    const _0x195ad9 = window._kopSwitchGen = (window._kopSwitchGen || 0) + 1;
    let _0x56b0b9 = null;
    try {
      const _0x43d87e = await window.ipcRenderer.invoke("mpv-get-playlist-info");
      _0x56b0b9 = _0x43d87e && _0x43d87e.success && _0x43d87e.playlistInfo ? _0x43d87e.playlistInfo : null;
    } catch (_0x24bc95) {}
    const _0x4f58b0 = _0x56b0b9 && Array.isArray(_0x56b0b9.playlist) && _0x56b0b9.playlist[_0x369716] ? _0x56b0b9.playlist[_0x369716] : null;
    let _0x53a5b3 = null;
    try {
      _0x53a5b3 = _0x50aee5(_0x56b0b9, _0x4f58b0 || _0x5648a4 || _0x5b9613);
    } catch (_0x47c613) {
      _0x27dc87(_0x369716, _0x47c613 && _0x47c613.message || "云盘来源不匹配", "resolve");
      return false;
    }
    const _0x407a9e = window._cloudFolderPlaylist || null;
    const _0x19d253 = String(_0x407a9e && _0x407a9e.folderPath || "");
    const _0x2a0486 = String(_0x4f58b0 && _0x4f58b0.cloudPath || _0x5648a4 && _0x5648a4.path || _0x5b9613 && _0x5b9613.cloudPath || "");
    const _0x3b5f35 = String(_0x4f58b0 && (_0x4f58b0.title || _0x4f58b0.name) || _0x5648a4 && _0x5648a4.name || _0x5b9613 && _0x5b9613.name || "");
    let _0x33a6eb = _0x4f58b0 && _0x4f58b0.url ? _0x4f58b0.url : _0x53a5b3.cfg && _0x53a5b3.cfg.url && _0x2a0486 ? _0x53a5b3.cfg.url + _0x593d8c(_0x2a0486) : _0x5b9613 && _0x5b9613.url || "";
    let _0x3277f3 = "";
    let _0x4897f9 = null;
    let _0x1baec0 = null;
    try {
      _0x1baec0 = await _0x5c80f4(_0x56b0b9, _0x4f58b0 || _0x5648a4 || _0x5b9613, _0x53a5b3);
      if (_0x1baec0 && _0x1baec0.target) {
        _0x33a6eb = _0x1baec0.target.playUrl;
        _0x3277f3 = String(_0x2a0486 || (_0x4f58b0 && _0x4f58b0.pointerUrl ? _0x4f58b0.pointerUrl : "") || (_0x4f58b0 && _0x4f58b0.url ? _0x4f58b0.url : ""));
      } else {
        _0x4897f9 = await _0x10e9c2(_0x56b0b9, _0x4f58b0 || _0x5648a4 || _0x5b9613, _0x53a5b3);
        if (_0x4897f9 && _0x4897f9.url) {
          _0x33a6eb = _0x4897f9.url;
          _0x3277f3 = _0x4897f9.sourceUrl || (_0x4f58b0 && _0x4f58b0.url ? _0x4f58b0.url : "");
        }
      }
    } catch (_0x5bb4ae) {
      _0x27dc87(_0x369716, _0x5bb4ae && _0x5bb4ae.message || "切集地址不可播放", "resolve");
      return false;
    }
    if (!_0x33a6eb) {
      _0x27dc87(_0x369716, "无法解析播放地址", "resolve");
      return false;
    }
    try {
      window._cloudPlaySessionId = (window._cloudPlaySessionId || 0) + 1;
    } catch (_0x4446e3) {}
    const _0x3300a0 = {
      title: _0x3b5f35
    };
    let _0x44cb32 = _0x4f58b0 && Array.isArray(_0x4f58b0.httpHeaders) && _0x4f58b0.httpHeaders.length ? _0x4f58b0.httpHeaders : _0x56b0b9 && Array.isArray(_0x56b0b9.httpHeaders) && _0x56b0b9.httpHeaders.length ? _0x56b0b9.httpHeaders : null;
    if (!_0x44cb32) {
      try {
        const _0x2f8856 = _0x53a5b3.cfg;
        if (_0x2f8856 && _0x2f8856.username && _0x2f8856.password) {
          _0x44cb32 = ["Authorization: Basic " + btoa(unescape(encodeURIComponent(_0x2f8856.username + ":" + _0x2f8856.password)))];
        }
      } catch (_0x169f1d) {}
    }
    if (_0x44cb32) {
      _0x3300a0.httpHeaders = _0x44cb32.slice();
    }
    if (_0x4897f9 && _0x4897f9.authResolved === true) {
      if (Array.isArray(_0x4897f9.httpHeaders) && _0x4897f9.httpHeaders.length) {
        _0x3300a0.httpHeaders = _0x4897f9.httpHeaders.slice();
      } else {
        delete _0x3300a0.httpHeaders;
      }
    }
    if (_0x1baec0 && _0x1baec0.target) {
      if (Array.isArray(_0x1baec0.target.httpHeaders) && _0x1baec0.target.httpHeaders.length) {
        _0x3300a0.httpHeaders = _0x1baec0.target.httpHeaders.slice();
      } else {
        delete _0x3300a0.httpHeaders;
      }
    }
    if (/\.iso(\?|$)/i.test(_0x2a0486) || _0x1baec0 && _0x1baec0.target && _0x1baec0.target.mediaKind === "disc") {
      _0x3300a0.discImage = "iso";
    }
    if (/\.iso$/i.test(_0x33a6eb) && !/^https?:/i.test(_0x33a6eb)) {
      if (typeof window._kopResolveDiscTarget === "function") {
        const _0x261afa = await window._kopResolveDiscTarget(_0x33a6eb);
        if (_0x261afa.discOpts) {
          Object.assign(_0x3300a0, _0x261afa.discOpts);
        }
        _0x33a6eb = _0x261afa.url;
      } else {
        _0x3300a0.blurayIso = _0x33a6eb;
        _0x33a6eb = "bd://longest";
      }
    }
    let _0x33a7ab = _0x4f58b0 && Array.isArray(_0x4f58b0.cloudSubtitleInfos) ? _0x4f58b0.cloudSubtitleInfos : [];
    if ((_0x1baec0 || _0x4897f9) && _0x33a7ab.length) {
      _0x33a7ab = await _0x3fe72a(_0x33a7ab, _0x53a5b3, _0x56b0b9 && Array.isArray(_0x56b0b9.httpHeaders) ? _0x56b0b9.httpHeaders : []);
    }
    if (_0x33a7ab.length) {
      _0x3300a0.subAuto = "no";
      _0x3300a0.subtitleFile = _0x33a7ab[0].url || "";
      _0x3300a0.subtitleInfos = _0x33a7ab.slice();
    }
    try {
      if (window.polarisPrepareMpvLaunch) {
        await window.polarisPrepareMpvLaunch("mpv_pro_effects");
      }
    } catch (_0x951b5e) {}
    let _0x26c41a = null;
    let _0xb9ec4e = _0x33a6eb;
    let _0x222993 = false;
    if (window._kopPrefetch && window._kopPrefetch.url && _0x33a6eb === (window._kopPrefetch.sourceUrl || window._kopPrefetch.url)) {
      try {
        const _0x582307 = window._kopPrefetch;
        await window.ipcRenderer.invoke("mpv-command", "playlist-next", "weak");
        const _0x1281b9 = await window.ipcRenderer.invoke("mpv-finalize-prefetch-handoff", _0x582307.url);
        if (!_0x1281b9 || _0x1281b9.success !== true) {
          throw new Error("prefetched handoff was not committed");
        }
        const _0x146b80 = window._kopPrefetchConsume ? window._kopPrefetchConsume(_0x582307) : _0x582307;
        _0xb9ec4e = _0x146b80 && _0x146b80.url || _0x33a6eb;
        try {
          await window.ipcRenderer.invoke("mpv-command", "set_property", "start", "none");
        } catch (_0x23fc20) {}
        try {
          await window.ipcRenderer.invoke("mpv-command", "set_property", "sub-delay", 0);
        } catch (_0x5b7537) {}
        _0x222993 = true;
        _0x26c41a = {
          success: true,
          _kopViaPrefetch: true
        };
      } catch (_0x3dfb0a) {
        let _0x4b5978 = null;
        try {
          if (window._kopPrefetchClear) {
            _0x4b5978 = await window._kopPrefetchClear({
              reuseSwitchLock: window._kopEpSwitchRouteOwnsLock === true
            });
          }
        } catch (_0x55181f) {}
        _0x26c41a = _0x4b5978 && _0x4b5978.adopted === true ? {
          success: true,
          _kopViaPrefetch: true
        } : null;
      }
    }
    try {
      if (!_0x26c41a) {
        _0x26c41a = await window.ipcRenderer.invoke("mpv-start", _0x33a6eb, _0x3300a0);
      }
    } catch (_0x16df3b) {
      _0x26c41a = null;
    }
    if (_0x169b5a(_0x26c41a)) {
      _0x27dc87(_0x369716, _0x26c41a && (_0x26c41a.error || _0x26c41a.message) || "云盘切集失败", _0x290af4(_0x26c41a));
      return false;
    }
    if (_0x238d16(_0x26c41a)) {
      return false;
    }
    if (_0x26c41a && _0x26c41a._kopViaPrefetch && _0x222993 && _0x33a7ab.length) {
      _0x67e24c({
        subtitleFile: _0x33a7ab[0].url || "",
        subtitleInfos: _0x33a7ab.slice()
      }, _0xb9ec4e || _0x33a6eb || "");
    }
    try {
      if (_0x56b0b9 && typeof _0x369716 === "number" && _0x195ad9 === window._kopSwitchGen) {
        const _0x32fcb2 = _0x2f40dd(Object.assign({}, _0x56b0b9, {
          currentIndex: _0x369716
        }), _0x369716);
        if (window.polarisPushMpvPlaylistInfo) {
          await window.polarisPushMpvPlaylistInfo(_0x32fcb2);
        } else {
          await window.ipcRenderer.invoke("mpv-set-playlist-info", _0x32fcb2);
        }
        if (window._kopPrefetchRebuild) {
          window._kopPrefetchRebuild(_0x56b0b9, _0x369716);
        }
      }
    } catch (_0x45587b) {}
    try {
      if (_0x195ad9 === window._kopSwitchGen && _0x26c41a && _0x26c41a.success) {
        _0x2482af({
          cloudPath: _0x2a0486,
          title: _0x3b5f35,
          name: _0x5648a4 && _0x5648a4.name || _0x3b5f35,
          url: _0x3277f3 || _0x33a6eb
        }, _0x369716, _0x3277f3 || _0x33a6eb);
      }
    } catch (_0x5870fb) {}
    try {
      if (_0x195ad9 === window._kopSwitchGen && _0x26c41a && _0x26c41a.success && window.pwAddToCloudHistory) {
        window.pwAddToCloudHistory({
          title: _0x3b5f35,
          cloudPath: _0x2a0486,
          cloudType: _0x53a5b3.cloudType,
          sourceKey: _0x53a5b3.sourceKey,
          accountSourceKey: _0x53a5b3.accountSourceKey || "",
          storageRootKey: _0x53a5b3.storageRootKey || "",
          videoUrl: _0x3277f3 || _0x33a6eb,
          progress: 0,
          duration: 0,
          currentTime: 0,
          cloudFolderIndex: _0x369716,
          cloudFolderPath: _0x19d253,
          updatedAt: Date.now()
        });
      }
    } catch (_0x308b46) {}
    if (_0x195ad9 !== window._kopSwitchGen) {
      return false;
    }
    return {
      success: true,
      url: _0x3277f3 || _0x33a6eb,
      playUrl: _0x33a6eb,
      cloudPath: _0x2a0486,
      title: _0x3b5f35
    };
  }
  async function _0x340ea9(_0x12039e, _0x38bbe1, _0x34ef62) {
    const _0x48a2cc = window._cloudFolderPlaylist || null;
    const _0xdb3852 = await _0x64a829(_0x12039e, _0x34ef62, _0x38bbe1);
    if (!_0xdb3852 || _0xdb3852.success !== true) {
      return false;
    }
    if (!_0x12039e || !Array.isArray(_0x5b256d.playlist) || _0x5b256d.playlist.indexOf(_0x12039e) < 0) {
      return false;
    }
    _0x12039e.name = _0xdb3852.title || _0x38bbe1 && _0x38bbe1.name || _0x12039e.name;
    _0x12039e.url = _0xdb3852.url || _0x12039e.url;
    _0x12039e.cloudPath = _0xdb3852.cloudPath || _0x38bbe1 && _0x38bbe1.path || _0x12039e.cloudPath;
    _0x12039e.cloudFolderIndex = _0x34ef62;
    if (_0x48a2cc && window._cloudFolderPlaylist === _0x48a2cc) {
      _0x48a2cc.currentIndex = _0x34ef62;
    }
    _0x443321();
    return true;
  }
  async function _0x1b688b(_0x11f5e2) {
    if (typeof _0x11f5e2 !== "number" || _0x11f5e2 < 0) {
      return;
    }
    window._kopSwitchGen = (window._kopSwitchGen || 0) + 1;
    const _0x2b3d67 = await _0x5f04ab();
    if (_0x2b3d67) {
      if (_0x2b3d67.kind === "emby") {
        const _0x57d6af = window._embySeriesEpisodes ? window._embySeriesEpisodes() : null;
        await _0x4319e4(_0x2b3d67, _0x11f5e2, _0x57d6af);
        return;
      }
      if (_0x2b3d67.kind === "cloud") {
        const _0x270d57 = _0x5b256d.playlist.find(_0x7393b6 => _0x7393b6.id === _0x5b256d.currentId);
        if (_0x2092e3(_0x2b3d67, _0x11f5e2) && _0x270d57 && _0x270d57.source === "cloud" && typeof _0x270d57.cloudFolderIndex === "number") {
          const _0x47d92a = window._cloudFolderPlaylist.files[_0x11f5e2];
          const _0x35e4a3 = await _0x340ea9(_0x270d57, _0x47d92a, _0x11f5e2);
          if (_0x35e4a3 && window._currentEpisodeInfo) {
            window._currentEpisodeInfo.episodeIndex = _0x11f5e2;
          }
          return;
        }
        if (_0x2b3d67.list[_0x11f5e2] && _0x2b3d67.list[_0x11f5e2].url) {
          await _0x42e174(_0x11f5e2, _0x2b3d67.pi);
          return;
        }
        _0x27dc87(_0x11f5e2, "无法定位目标集", "resolve");
        return;
      }
      if (_0x37f6ed(_0x2b3d67, _0x11f5e2)) {
        _0x5b256d.currentId = _0x5b256d.playlist[_0x11f5e2].id;
        await _0x5db89e(_0x5b256d.playlist[_0x11f5e2], _0x11f5e2);
        _0x443321();
        return;
      }
      await _0x42e174(_0x11f5e2, _0x2b3d67.pi);
      return;
    }
    const _0x753c9 = _0x5b256d.playlist.find(_0x2d5b95 => _0x2d5b95.id === _0x5b256d.currentId);
    if (!_0x753c9) {
      await _0x42e174(_0x11f5e2, null);
      return;
    }
    if (_0x753c9.source === "emby" && typeof _0x753c9.embyEpisodeIndex === "number") {
      const _0x5d7741 = window._embySeriesEpisodes ? window._embySeriesEpisodes() : null;
      if (_0x5d7741 && _0x5d7741.length > 1) {
        if (_0x11f5e2 < _0x5d7741.length && _0x5d7741[_0x11f5e2]) {
          await _0x1afe1e(_0x5d7741[_0x11f5e2], _0x11f5e2, _0x753c9.embyEpisodeIndex);
        } else {
          if (window._showToast) {
            window._showToast("无法定位该集", "⚠️");
          }
          _0x27dc87(_0x11f5e2, "无法定位该集", "resolve");
        }
      } else {
        _0x27dc87(_0x11f5e2, "剧集列表不可用", "resolve");
      }
      return;
    }
    if (_0x753c9.source === "cloud" && typeof _0x753c9.cloudFolderIndex === "number") {
      const _0x6907ff = window._cloudFolderPlaylist && window._cloudFolderPlaylist.files;
      if (_0x6907ff && _0x6907ff.length > 1 && _0x11f5e2 < _0x6907ff.length && _0x6907ff[_0x11f5e2]) {
        const _0x46f500 = _0x6907ff[_0x11f5e2];
        const _0x2d5593 = await _0x340ea9(_0x753c9, _0x46f500, _0x11f5e2);
        if (_0x2d5593 && window._currentEpisodeInfo) {
          window._currentEpisodeInfo.episodeIndex = _0x11f5e2;
        }
      }
      return;
    }
    if (_0x5b256d.playlist[_0x11f5e2]) {
      _0x5b256d.currentId = _0x5b256d.playlist[_0x11f5e2].id;
      await _0x5db89e(_0x5b256d.playlist[_0x11f5e2], _0x11f5e2);
      _0x443321();
    }
  }
  function _0x238d16(_0x57bd88) {
    if (!_0x57bd88) {
      return false;
    }
    if (_0x57bd88.silent === true) {
      return true;
    }
    var _0x56095a = String(_0x57bd88.reason || "");
    return _0x56095a === "superseded" || _0x56095a === "stale-superseded" || _0x56095a === "closed-during-load";
  }
  function _0x169b5a(_0x152fff) {
    if (!_0x152fff) {
      return true;
    }
    if (_0x152fff.success === true || _0x152fff.success === undefined && _0x152fff._kopViaPrefetch) {
      return false;
    }
    if (_0x152fff.success !== false) {
      return false;
    }
    return !_0x238d16(_0x152fff);
  }
  async function _0x21bbf3() {
    try {
      if (window._currentEpisodeInfo && typeof window._currentEpisodeInfo.episodeIndex === "number") {
        return window._currentEpisodeInfo.episodeIndex;
      }
    } catch (_0x4ada2e) {}
    try {
      var _0x52dc82 = await window.ipcRenderer.invoke("mpv-get-playlist-info");
      var _0x5af31f = _0x52dc82 && _0x52dc82.success && _0x52dc82.playlistInfo;
      if (_0x5af31f && typeof _0x5af31f.currentIndex === "number") {
        return _0x5af31f.currentIndex;
      }
    } catch (_0x4a2c3f) {}
    return 0;
  }
  function _0x276edf(_0x50b32a) {
    try {
      window.ipcRenderer.invoke("mpv-episode-switch-notify", "pending", {
        pendingIndex: _0x50b32a
      });
    } catch (_0x42673e) {}
  }
  function _0x290af4(_0x7e4ac0) {
    if (_0x7e4ac0 && _0x7e4ac0.reason === "load-confirmation-timeout") {
      return "closed";
    } else {
      return "load";
    }
  }
  function _0x1b55e6(_0x48ea64) {
    if (_0x48ea64._failLoadIssued === false) {
      return "resolve";
    } else {
      return _0x290af4({
        reason: _0x48ea64._failReason
      });
    }
  }
  async function _0x27dc87(_0x2ff419, _0x2af0b6, _0x6c7a8e) {
    try {
      var _0x22aae8 = await _0x21bbf3();
      window.ipcRenderer.invoke("mpv-episode-switch-notify", "failed", {
        attemptedIndex: _0x2ff419,
        committedIndex: _0x22aae8,
        reason: _0x2af0b6 || "播放失败",
        phase: _0x6c7a8e === "resolve" || _0x6c7a8e === "closed" ? _0x6c7a8e : "load"
      });
    } catch (_0xd5650f) {}
  }
  function _0x67e24c(_0x4dafbf, _0x1e1e95) {
    if (!_0x4dafbf) {
      return;
    }
    (async function () {
      try {
        for (var _0x3c66ce = 0; _0x3c66ce < 20; _0x3c66ce++) {
          var _0x47a1e9 = "";
          try {
            _0x47a1e9 = await window.ipcRenderer.invoke("mpv-get-property", "path");
          } catch (_0x17fa73) {}
          if (String(_0x47a1e9 || "") === String(_0x1e1e95 || "")) {
            break;
          }
          await new Promise(function (_0x3058ea) {
            setTimeout(_0x3058ea, 100);
          });
        }
        await new Promise(function (_0x12dad1) {
          setTimeout(_0x12dad1, 300);
        });
        var _0x27a85b = "";
        try {
          _0x27a85b = await window.ipcRenderer.invoke("mpv-get-property", "path");
        } catch (_0x60006) {}
        if (String(_0x27a85b || "") !== String(_0x1e1e95 || "")) {
          return;
        }
        await window.ipcRenderer.invoke("mpv-inject-subtitles", _0x4dafbf);
      } catch (_0x41ae9e) {}
    })();
  }
  if (window.ipcRenderer && typeof window.ipcRenderer.on === "function") {
    var _0x1ec3e6 = false;
    var _0x56e5e3 = null;
    var _0x3bbfd = [];
    window._kopEpSwitchRouteOwnsLock = false;
    function _0x58b515() {
      _0x1ec3e6 = false;
      window._kopEpSwitchRouteOwnsLock = false;
      var _0x2ac789 = _0x3bbfd.splice(0, _0x3bbfd.length);
      _0x2ac789.forEach(function (_0x355be8) {
        try {
          _0x355be8();
        } catch (_0x1afaa1) {}
      });
      if (_0x56e5e3) {
        var _0x373083 = _0x56e5e3;
        _0x56e5e3 = null;
        _0x5deb0c(_0x373083);
      }
    }
    async function _0x18f35f() {
      while (_0x1ec3e6) {
        await new Promise(function (_0x187c8f) {
          _0x3bbfd.push(_0x187c8f);
        });
      }
    }
    async function _0x5a5f31(_0x11edcb) {
      var _0x458ac6 = "";
      try {
        _0x458ac6 = await window.ipcRenderer.invoke("mpv-get-property", "path");
      } catch (_0x464598) {
        return false;
      }
      return String(_0x458ac6 || "") === String(_0x11edcb || "");
    }
    async function _0x2db00a(_0x50a8f1) {
      var _0x3021bc = window._kopPrefetch;
      if (!_0x360a7e(_0x3021bc)) {
        return true;
      }
      if (_0x3021bc.url) {
        var _0xa7900a = "";
        try {
          _0xa7900a = await window.ipcRenderer.invoke("mpv-get-property", "path");
        } catch (_0x43c5d5) {}
        if (String(_0xa7900a || "") === String(_0x3021bc.url)) {
          var _0x52765c = _0x3021bc.index;
          var _0xe15068 = await window._kopQueueNativePrefetchPath(_0xa7900a, _0x3021bc, {
            reuseSwitchLock: true
          });
          if (_0xe15068 === true) {
            return _0x50a8f1 !== _0x52765c;
          }
          return true;
        }
        if (typeof _0x50a8f1 === "number" && isFinite(_0x50a8f1) && _0x50a8f1 === _0x3021bc.index) {
          return true;
        }
      }
      var _0x3b7679 = await Promise.race([window._kopPrefetchClear({
        reuseSwitchLock: true
      }), new Promise(function (_0x155e29) {
        setTimeout(function () {
          _0x155e29(null);
        }, 1200);
      })]);
      return !_0x3b7679 || _0x3b7679.adopted !== true;
    }
    window._kopCommitPrefetchedTarget = async function (_0x498341) {
      var _0x1beaee = window._kopPrefetch;
      if (!_0x1beaee || !_0x1beaee.url || _0x1beaee.adopted || _0x498341 !== _0x1beaee.index) {
        return false;
      }
      var _0x162483 = window._kopEpSwitchRouteOwnsLock === true;
      var _0x428348 = false;
      if (!_0x162483) {
        await _0x18f35f();
        _0x1ec3e6 = true;
        _0x428348 = true;
      }
      try {
        if (window._kopPrefetch !== _0x1beaee || _0x1beaee.adopted || _0x498341 !== _0x1beaee.index) {
          return false;
        }
        var _0x27df0b = "";
        try {
          _0x27df0b = await window.ipcRenderer.invoke("mpv-get-property", "path");
        } catch (_0x1540a7) {}
        if (String(_0x27df0b || "") !== String(_0x1beaee.url)) {
          try {
            await window.ipcRenderer.invoke("mpv-command", "playlist-next", "weak");
            _0x27df0b = await window.ipcRenderer.invoke("mpv-get-property", "path");
          } catch (_0x518d84) {
            return false;
          }
        }
        if (String(_0x27df0b || "") !== String(_0x1beaee.url)) {
          return false;
        }
        return await window._kopQueueNativePrefetchPath(_0x27df0b, _0x1beaee, {
          reuseSwitchLock: true
        });
      } finally {
        if (_0x428348) {
          _0x58b515();
        }
      }
    };
    function _0xd4a19e(_0x3c4d87) {
      if (_0x3c4d87 && _0x3c4d87.version) {
        return _0x1ab447(_0x3c4d87.version);
      }
      if (_0x3c4d87.delta === 1) {
        return _0x4131cf();
      } else if (_0x3c4d87.delta === -1) {
        return _0x3a06e1();
      } else if (typeof _0x3c4d87.index === "number") {
        return _0x1b688b(_0x3c4d87.index);
      }
    }
    function _0x5deb0c(_0x8c2183) {
      try {
        if (!_0x8c2183) {
          return;
        }
        if (window._isMpvPlaying === false) {
          return;
        }
        if (_0x1ec3e6) {
          _0x56e5e3 = _0x8c2183;
          return;
        }
        _0x1ec3e6 = true;
        (async function () {
          try {
            var _0x1cc415 = _0x8c2183;
            while (_0x1cc415) {
              if (window._isMpvPlaying === false) {
                break;
              }
              var _0x3c7c6d = window._currentEpisodeInfo && typeof window._currentEpisodeInfo.episodeIndex === "number" ? window._currentEpisodeInfo.episodeIndex : NaN;
              var _0x2787a7 = typeof _0x1cc415.index === "number" ? _0x1cc415.index : typeof _0x1cc415.delta === "number" && isFinite(_0x3c7c6d) ? _0x3c7c6d + _0x1cc415.delta : NaN;
              if (typeof _0x2787a7 === "number" && isFinite(_0x2787a7)) {
                _0x276edf(_0x2787a7);
              }
              window._kopEpSwitchRouteOwnsLock = true;
              try {
                var _0x198617 = await _0x2db00a(_0x2787a7);
                if (_0x198617) {
                  await Promise.resolve(_0xd4a19e(_0x1cc415));
                }
              } catch (_0x2c1411) {
                try {
                  console.warn("[pw-switch-episode] 路由失败:", _0x2c1411);
                } catch (_0x236c67) {}
              } finally {
                window._kopEpSwitchRouteOwnsLock = false;
              }
              _0x1cc415 = _0x56e5e3;
              _0x56e5e3 = null;
            }
          } finally {
            _0x58b515();
          }
        })();
      } catch (_0x1e0e36) {
        try {
          console.warn("[pw-switch-episode] 处理失败:", _0x1e0e36);
        } catch (_0x1de6e8) {}
        _0x58b515();
      }
    }
    window.ipcRenderer.on("pw-switch-episode", function (_0x3a70f9, _0x471b15) {
      _0x5deb0c(_0x471b15);
    });
    window.ipcRenderer.on("pw-switch-version", function (_0x3b4c87, _0xbc4612) {
      if (!_0xbc4612 || !_0xbc4612.mediaSourceId || !_0xbc4612.itemId) {
        return;
      }
      _0x5deb0c({
        version: {
          mediaSourceId: String(_0xbc4612.mediaSourceId),
          itemId: String(_0xbc4612.itemId),
          position: typeof _0xbc4612.position === "number" && isFinite(_0xbc4612.position) && _0xbc4612.position > 0 ? _0xbc4612.position : 0
        }
      });
    });
    window._kopQueueNativePrefetchPath = async function (_0x20df4b, _0x260477, _0x2d2dec) {
      _0x2d2dec = _0x2d2dec || {};
      if (!_0x20df4b || typeof _0x20df4b !== "string") {
        return false;
      }
      var _0x4dd4ef = _0x260477 || _0x5cbccc(_0x20df4b);
      if (!_0x4dd4ef || String(_0x4dd4ef.url || "") !== String(_0x20df4b)) {
        return false;
      }
      if (_0x4dd4ef.adopted) {
        return true;
      }
      var _0xe2f88b = false;
      if (_0x2d2dec.reuseSwitchLock !== true) {
        await _0x18f35f();
        _0x1ec3e6 = true;
        _0xe2f88b = true;
      }
      try {
        if (_0x4dd4ef.adopted) {
          return true;
        }
        if (!(await _0x5a5f31(_0x20df4b))) {
          return false;
        }
        if (!_0x260477) {
          _0x4dd4ef = _0x5cbccc(_0x20df4b);
        }
        if (!_0x4dd4ef || String(_0x4dd4ef.url || "") !== String(_0x20df4b)) {
          return false;
        }
        if (_0x4dd4ef.adopted) {
          return true;
        }
        if (_0x4dd4ef.adopting && _0x4dd4ef.adoptionPromise) {
          return await _0x4dd4ef.adoptionPromise;
        }
        _0x4dd4ef.adopting = true;
        _0x4dd4ef.adoptionPromise = async function () {
          try {
            try {
              var _0x50b736 = await window.ipcRenderer.invoke("mpv-finalize-prefetch-handoff", _0x4dd4ef.url);
              if (!_0x50b736 || _0x50b736.success !== true) {
                return false;
              }
              if (_0x4dd4ef.adopted) {
                return true;
              }
            } catch (_0x44b4ad) {
              try {
                console.warn("[prefetch-adopt] 原生播放列表交接收口失败:", _0x44b4ad);
              } catch (_0x48bde8) {}
              return false;
            }
            var _0x311163 = window._kopPrefetchConsume ? window._kopPrefetchConsume(_0x4dd4ef) : _0x4dd4ef;
            var _0xc66b4 = _0x311163.index;
            var _0x1c193d = null;
            try {
              var _0x31dfdb = _0x311163.entry || {};
              var _0x130b9f = _0x311163.context || {};
              var _0x1fff2d = window.PolarisEmbySessionLifecycle;
              var _0x5e583c = _0x130b9f.serverUrl || "";
              var _0x2fad1f = _0x130b9f.token || _0x130b9f.accessToken || "";
              if (_0x31dfdb.embyId && _0x1fff2d && _0x5e583c && _0x2fad1f) {
                var _0x190930 = _0x1fff2d.stopCurrent("native-prefetch-adopt");
                Promise.resolve(_0x190930).catch(function () {});
                _0x1c193d = _0x1fff2d.activate({
                  itemId: String(_0x31dfdb.embyId),
                  mediaSourceId: _0x311163.mediaSourceId ? String(_0x311163.mediaSourceId) : String(_0x31dfdb.embyId),
                  playSessionId: _0x311163.playSessionId ? String(_0x311163.playSessionId) : null,
                  serverUrl: _0x5e583c,
                  accessToken: _0x2fad1f,
                  lastPosition: 0,
                  isPaused: false
                });
                window._mpvEmbySync = _0x1c193d;
                if (window.LibContinueWatching && window.LibContinueWatching.notifyPlaybackStart) {
                  window.LibContinueWatching.notifyPlaybackStart(String(_0x31dfdb.embyId), _0x5e583c, _0x2fad1f);
                }
              }
            } catch (_0x43c21d) {
              try {
                console.warn("[prefetch-adopt] 会话身份轮换失败:", _0x43c21d);
              } catch (_0x272d6f) {}
            }
            async function _0xb51a7a() {
              if (await _0x5a5f31(_0x311163.url)) {
                return true;
              }
              try {
                if (_0x1c193d && _0x1fff2d && typeof _0x1fff2d.stop === "function") {
                  await _0x1fff2d.stop(_0x1c193d, {
                    reason: "native-prefetch-adoption-superseded",
                    attempts: 1
                  });
                }
              } catch (_0xfcc262) {}
              return false;
            }
            try {
              await window.ipcRenderer.invoke("mpv-command", "set_property", "start", "none");
            } catch (_0x22382e) {}
            if (!(await _0xb51a7a())) {
              return false;
            }
            try {
              await window.ipcRenderer.invoke("mpv-command", "set_property", "sub-delay", 0);
            } catch (_0x43fda1) {}
            if (!(await _0xb51a7a())) {
              return false;
            }
            var _0x41145 = await window.ipcRenderer.invoke("mpv-get-playlist-info");
            if (!(await _0xb51a7a())) {
              return false;
            }
            var _0x3a5d1d = _0x41145 && _0x41145.success && _0x41145.playlistInfo;
            if (_0x3a5d1d && Array.isArray(_0x3a5d1d.playlist) && _0xc66b4 >= 0 && _0x3a5d1d.playlist[_0xc66b4]) {
              var _0x410961 = _0x2f40dd(Object.assign({}, _0x3a5d1d, {
                currentIndex: _0xc66b4
              }), _0xc66b4);
              try {
                if (typeof window.pwBuildPlaybackVersions === "function") {
                  _0x410961.versions = window.pwBuildPlaybackVersions(_0x311163.mediaSources || [], _0x311163.mediaSourceId || _0x311163.itemId, {
                    itemId: _0x311163.itemId,
                    serverUrl: _0x311163.context && _0x311163.context.serverUrl || _0x3a5d1d.serverUrl || ""
                  });
                  _0x410961.currentMediaSourceId = String(_0x311163.mediaSourceId || _0x311163.itemId || "");
                }
              } catch (_0x2020fa) {}
              _0xb98430(_0x410961, _0xc66b4);
              if (window.polarisPushMpvPlaylistInfo) {
                await window.polarisPushMpvPlaylistInfo(_0x410961);
              } else {
                await window.ipcRenderer.invoke("mpv-set-playlist-info", _0x410961);
              }
              if (!(await _0xb51a7a())) {
                return false;
              }
              _0x2482af(_0x3a5d1d.playlist[_0xc66b4], _0xc66b4, _0x311163 && _0x311163.sourceUrl || _0x3a5d1d.playlist[_0xc66b4].url || "");
              try {
                var _0x35e723 = _0x3a5d1d.playlist[_0xc66b4];
                var _0x483290 = window._mpvPlexSync;
                if (_0x35e723 && _0x35e723.plexRatingKey && _0x483290 && _0x483290.accessToken && String(_0x483290.ratingKey || "") !== String(_0x35e723.plexRatingKey)) {
                  if (window._plexProgressSync && typeof window._plexProgressSync.start === "function") {
                    window._plexProgressSync.start(String(_0x35e723.plexRatingKey), _0x483290.serverUrl, _0x483290.accessToken);
                  }
                  _0x483290.ratingKey = String(_0x35e723.plexRatingKey);
                  _0x483290.lastPosition = 0;
                  _0x483290.isPaused = false;
                }
              } catch (_0xc60885) {}
              try {
                var _0x2ce27e = _0x3a5d1d.playlist[_0xc66b4];
                if (_0x2ce27e && (Array.isArray(_0x2ce27e.cloudSubtitleInfos) && _0x2ce27e.cloudSubtitleInfos.length || _0x2ce27e.subtitleFile || _0x2ce27e.embyId)) {
                  (function (_0x48c3f7, _0x846c03) {
                    (async function _0x2a0a63() {
                      try {
                        var _0x2e380b = null;
                        if (Array.isArray(_0x48c3f7.cloudSubtitleInfos) && _0x48c3f7.cloudSubtitleInfos.length) {
                          var _0x3c7cee = await _0x3fe72a(_0x48c3f7.cloudSubtitleInfos, _0x50aee5(_0x846c03, _0x48c3f7), Array.isArray(_0x846c03.httpHeaders) ? _0x846c03.httpHeaders : []);
                          if (_0x3c7cee.length) {
                            _0x2e380b = {
                              subtitleFile: _0x3c7cee[0].url || "",
                              subtitleInfos: _0x3c7cee.slice()
                            };
                          }
                        } else if (_0x48c3f7.subtitleFile) {
                          _0x2e380b = {
                            subtitleFile: _0x48c3f7.subtitleFile,
                            subtitleInfos: Array.isArray(_0x48c3f7.subtitleInfos) ? _0x48c3f7.subtitleInfos.slice() : []
                          };
                        } else if (_0x48c3f7.embyId && _0x846c03.serverUrl && _0x846c03.token && (_0x846c03.serverType === "emby" || _0x846c03.serverType === "jellyfin")) {
                          var _0x46cf4a = String(_0x846c03.serverUrl).replace(/\/+$/, "");
                          var _0x6be48c = String(_0x48c3f7.embyId);
                          var _0x2cfc30 = _0x46cf4a + (_0x846c03.userId ? "/Users/" + encodeURIComponent(_0x846c03.userId) + "/Items/" + encodeURIComponent(_0x6be48c) : "/Items/" + encodeURIComponent(_0x6be48c)) + "?Fields=MediaStreams,MediaSources&api_key=" + encodeURIComponent(_0x846c03.token);
                          var _0x524562 = await (window.pwServerFetch || fetch)(_0x2cfc30, {
                            headers: {
                              "X-Emby-Token": _0x846c03.token
                            },
                            signal: AbortSignal.timeout(15000)
                          });
                          if (!_0x524562 || !_0x524562.ok) {
                            return;
                          }
                          var _0x358c81 = await _0x524562.json();
                          var _0x8ef7a8 = _0x358c81.MediaSources && _0x358c81.MediaSources[0] && _0x358c81.MediaSources[0].Id || _0x6be48c;
                          var _0x403cdf = (_0x358c81.MediaStreams || _0x358c81.MediaSources && _0x358c81.MediaSources[0] && _0x358c81.MediaSources[0].MediaStreams || []).filter(function (_0xe3d0cc) {
                            return _0xe3d0cc && _0xe3d0cc.Type === "Subtitle";
                          });
                          var _0x594654 = _0x403cdf.filter(function (_0x40dd0a) {
                            return _0x40dd0a && (_0x40dd0a.IsExternal === true || _0x40dd0a.DeliveryMethod === "External");
                          });
                          if (!_0x594654.length) {
                            return;
                          }
                          var _0x1ed68d = {
                            url: _0x46cf4a,
                            accessToken: _0x846c03.token
                          };
                          var _0x444842 = _0x594654.map(function (_0x263263) {
                            return window.EmbyCompat.buildSubtitleDescriptor(_0x1ed68d, _0x6be48c, _0x8ef7a8, _0x263263);
                          }).filter(function (_0x102f96) {
                            return _0x102f96 && _0x102f96.url;
                          });
                          if (!_0x444842.length) {
                            return;
                          }
                          _0x2e380b = {
                            subtitleFile: _0x3c8922(_0x444842).url,
                            subtitleInfos: _0x444842
                          };
                        }
                        if (!_0x2e380b) {
                          return;
                        }
                        var _0x129d75 = "";
                        try {
                          _0x129d75 = await window.ipcRenderer.invoke("mpv-get-property", "path");
                        } catch (_0xcb1c2e) {}
                        var _0x162fe2 = _0x311163 && _0x311163.url || _0x48c3f7.url || "";
                        if (String(_0x129d75 || "") !== String(_0x162fe2)) {
                          return;
                        }
                        await window.ipcRenderer.invoke("mpv-inject-subtitles", _0x2e380b);
                      } catch (_0x15332f) {}
                    })();
                  })(_0x2ce27e, _0x3a5d1d);
                }
              } catch (_0x8d630e) {}
              if (window._kopPrefetchRebuild) {
                window._kopPrefetchRebuild(_0x3a5d1d, _0xc66b4);
              }
            }
            if (_0x56e5e3 && typeof _0x56e5e3.index === "number" && _0x56e5e3.index === _0xc66b4) {
              _0x56e5e3 = null;
            }
            return true;
          } catch (_0x5c160e) {
            return _0x4dd4ef.adopted === true;
          }
        }();
        try {
          return await _0x4dd4ef.adoptionPromise;
        } finally {
          _0x4dd4ef.adopting = false;
          _0x4dd4ef.adoptionPromise = null;
          _0x315d56(_0x4dd4ef);
        }
      } finally {
        if (_0xe2f88b) {
          _0x58b515();
        }
      }
    };
    window.ipcRenderer.on("mpv-path-changed", function (_0x480e5e, _0x762bd6) {
      var _0x1b5c18 = _0x762bd6 && _0x762bd6.path;
      if (!_0x1b5c18 || typeof _0x1b5c18 !== "string") {
        return;
      }
      window._kopQueueNativePrefetchPath(_0x1b5c18);
    });
    var _0x274d7a = "";
    function _0x5e047d(_0x52c72f) {
      if (_0x52c72f && typeof _0x52c72f === "object") {
        return _0x52c72f.value ?? _0x52c72f.data ?? null;
      } else {
        return _0x52c72f;
      }
    }
    function _0x3bc357(_0xc51a28) {
      try {
        if (!window.ipcRenderer || typeof window.ipcRenderer.invoke !== "function") {
          return Promise.resolve(null);
        }
        return window.ipcRenderer.invoke("mpv-get-property", _0xc51a28).then(_0x5e047d).catch(function () {
          return null;
        });
      } catch (_0x1abb77) {
        return Promise.resolve(null);
      }
    }
    function _0x10ae9e(_0x51c9b6, _0x1f1ea4, _0x1980e8) {
      var _0x35de32 = {
        "4K": 1,
        "1080P": 1,
        "720P": 1
      };
      var _0x41e9b7 = {
        HEVC: 1,
        AV1: 1,
        H264: 1
      };
      var _0x1a8c02 = Array.isArray(_0x51c9b6) ? _0x51c9b6 : [];
      var _0xa4abe2 = [];
      function _0x147097(_0x5ddd58) {
        if (_0x5ddd58 && _0xa4abe2.indexOf(_0x5ddd58) < 0) {
          _0xa4abe2.push(_0x5ddd58);
        }
      }
      _0x147097(_0x1f1ea4 || _0x1a8c02.filter(function (_0x386199) {
        return _0x35de32[_0x386199];
      })[0] || "");
      _0x1a8c02.forEach(function (_0x515bbd) {
        if (!_0x35de32[_0x515bbd] && !_0x41e9b7[_0x515bbd]) {
          _0x147097(_0x515bbd);
        }
      });
      _0x147097(_0x1980e8 || _0x1a8c02.filter(function (_0x30563d) {
        return _0x41e9b7[_0x30563d];
      })[0] || "");
      return _0xa4abe2;
    }
    (function () {
      var _0x523021 = "polaris_track_memory";
      var _0x2d65ec = 200;
      function _0x8214d2() {
        try {
          return JSON.parse(localStorage.getItem(_0x523021) || "{}") || {};
        } catch (_0x5134c7) {
          return {};
        }
      }
      function _0x149a36(_0x2444ac) {
        try {
          var _0x554e80 = Object.keys(_0x2444ac);
          if (_0x554e80.length > _0x2d65ec) {
            _0x554e80.sort(function (_0x543b7c, _0x1c3d7b) {
              return (_0x2444ac[_0x1c3d7b].updatedAt || 0) - (_0x2444ac[_0x543b7c].updatedAt || 0);
            });
            var _0x5c2f85 = {};
            for (var _0x3224d0 = 0; _0x3224d0 < _0x2d65ec; _0x3224d0++) {
              _0x5c2f85[_0x554e80[_0x3224d0]] = _0x2444ac[_0x554e80[_0x3224d0]];
            }
            _0x2444ac = _0x5c2f85;
          }
          localStorage.setItem(_0x523021, JSON.stringify(_0x2444ac));
        } catch (_0x42e09e) {}
      }
      function _0xf011a6() {
        var _0x32a68a = window._cloudVideoInfo;
        if (_0x32a68a && _0x32a68a.isCloud && _0x32a68a.path) {
          return "cloud:" + _0x32a68a.path;
        }
        var _0x1fdab2 = window._mpvEmbySync;
        if (_0x1fdab2 && _0x1fdab2.itemId) {
          return "emby:" + _0x1fdab2.itemId;
        }
        return null;
      }
      async function _0x4d195b() {
        try {
          var _0x4abf47 = await window.ipcRenderer.invoke("disc-list-titles");
          if (_0x4abf47 && _0x4abf47.success && typeof _0x4abf47.currentIndex === "number") {
            return _0x4abf47.currentIndex;
          } else {
            return null;
          }
        } catch (_0x146e63) {
          return null;
        }
      }
      async function _0x2d6683() {
        var _0x196d50 = _0xf011a6();
        if (!_0x196d50) {
          return null;
        }
        var _0x381dcc = await _0x4d195b();
        if (_0x381dcc === null) {
          return {
            key: _0x196d50,
            disc: false
          };
        } else {
          return {
            key: _0x196d50 + "#title" + _0x381dcc,
            disc: true
          };
        }
      }
      async function _0x3d16b4() {
        var _0x40c0be = await window.ipcRenderer.invoke("mpv-get-property", "track-list");
        if (Array.isArray(_0x40c0be)) {
          return _0x40c0be;
        } else if (_0x40c0be && Array.isArray(_0x40c0be.value)) {
          return _0x40c0be.value;
        } else {
          return [];
        }
      }
      async function _0x3b5fc9(_0x3e619d, _0x1003eb, _0x30a73b) {
        var _0x2f25ba = await _0x2d6683();
        if (!_0x2f25ba) {
          return;
        }
        var _0xbfe848 = _0x2f25ba.disc && _0x30a73b ? await _0x30a73b() : null;
        var _0x2a1bee = _0x8214d2();
        if (!_0x2a1bee[_0x2f25ba.key]) {
          _0x2a1bee[_0x2f25ba.key] = {};
        }
        _0x2a1bee[_0x2f25ba.key][_0x3e619d] = _0x1003eb;
        if (_0xbfe848) {
          Object.assign(_0x2a1bee[_0x2f25ba.key], _0xbfe848);
        }
        _0x2a1bee[_0x2f25ba.key].updatedAt = Date.now();
        _0x149a36(_0x2a1bee);
      }
      window._polarisTrackMemory_saveAid = function (_0x1be04b) {
        _0x3b5fc9("audioTrackId", _0x1be04b, async function () {
          var _0x3734d6 = null;
          try {
            _0x3734d6 = (await _0x3d16b4()).filter(function (_0x39e803) {
              return String(_0x39e803.type || "").toLowerCase() === "audio" && _0x39e803.id === _0x1be04b;
            })[0] || null;
          } catch (_0x763142) {}
          if (_0x3734d6 && _0x3734d6["src-id"] !== undefined && _0x3734d6["src-id"] !== null) {
            return {
              audioSrcId: _0x3734d6["src-id"],
              audioCodec: String(_0x3734d6.codec || "")
            };
          } else {
            return {
              audioSrcId: null,
              audioCodec: ""
            };
          }
        }).catch(function () {});
      };
      window._polarisTrackMemory_saveSid = function (_0x106d7a) {
        _0x3b5fc9("subTrackId", _0x106d7a).catch(function () {});
      };
      window.ipcRenderer.on("mpv-first-frame-rendered", async function () {
        try {
          var _0x49f16f = await _0x2d6683();
          if (!_0x49f16f) {
            return;
          }
          var _0x45fba3 = _0x8214d2()[_0x49f16f.key];
          if (!_0x45fba3) {
            return;
          }
          if (_0x45fba3.audioTrackId !== undefined && _0x45fba3.audioTrackId !== null) {
            try {
              var _0x4b8096 = await _0x3d16b4();
              var _0x145520 = null;
              if (_0x49f16f.disc && _0x45fba3.audioSrcId !== undefined && _0x45fba3.audioSrcId !== null) {
                var _0x12803f = _0x4b8096.filter(function (_0x3fb155) {
                  return String(_0x3fb155.type || "").toLowerCase() === "audio" && _0x3fb155["src-id"] === _0x45fba3.audioSrcId && String(_0x3fb155.codec || "") === String(_0x45fba3.audioCodec || "");
                })[0];
                _0x145520 = _0x12803f ? _0x12803f.id : null;
              } else if (_0x4b8096.some(function (_0x374551) {
                return String(_0x374551.type || "").toLowerCase() === "audio" && _0x374551.id === _0x45fba3.audioTrackId;
              })) {
                _0x145520 = _0x45fba3.audioTrackId;
              }
              if (_0x145520 !== null) {
                await window.ipcRenderer.invoke("mpv-switch-audio", _0x145520);
              }
            } catch (_0x98179) {}
          }
          if (_0x45fba3.subTrackId) {
            try {
              if (_0x45fba3.subTrackId === "off") {
                await window.ipcRenderer.invoke("mpv-set-property", "sid", "no");
              } else {
                var _0x2eb86f = /^__cloud_(\d+)$/.exec(_0x45fba3.subTrackId);
                var _0x4968c1 = /^__emby_(\d+)$/.exec(_0x45fba3.subTrackId);
                if (_0x2eb86f && typeof _0x214be2 === "function") {
                  _0x214be2(parseInt(_0x2eb86f[1], 10));
                } else if (_0x4968c1 && window._loadEmbySubtitle) {
                  var _0x6e9fb4 = window._mpvEmbySync && window._mpvEmbySync.itemId || null;
                  window._loadEmbySubtitle(parseInt(_0x4968c1[1], 10), _0x6e9fb4);
                }
              }
            } catch (_0x358df8) {}
          }
        } catch (_0x207009) {}
      });
    })();
    window.ipcRenderer.on("mpv-first-frame-rendered", function () {
      try {
        var _0x582364 = window._cloudVideoInfo;
        if (!_0x582364 || !_0x582364.isCloud || !_0x582364.path) {
          return;
        }
        var _0xc4ba18 = _0x582364.path;
        function _0x120232(_0x553170) {
          var _0x1cc02b = String(_0x553170 && (_0x553170._tmdbSourceKey || _0x553170.sourceKey) || "");
          if (_0x1cc02b) {
            return _0x1cc02b;
          }
          var _0x4199e5 = window._cbScrapedVideos;
          if (!Array.isArray(_0x4199e5) || !_0x553170 || !_0x553170.path) {
            return "";
          }
          for (var _0x3e5f05 = 0; _0x3e5f05 < _0x4199e5.length; _0x3e5f05++) {
            if (_0x4199e5[_0x3e5f05] && _0x4199e5[_0x3e5f05].path === _0x553170.path && _0x4199e5[_0x3e5f05]._tmdbSourceKey) {
              return String(_0x4199e5[_0x3e5f05]._tmdbSourceKey);
            }
          }
          return "";
        }
        var _0x37f910 = _0x120232(_0x582364);
        var _0x4c3c80 = String(_0x582364.cloudType || "cd2") + "::" + _0x37f910 + "::" + _0xc4ba18;
        if (_0x4c3c80 === _0x274d7a) {
          return;
        }
        _0x274d7a = _0x4c3c80;
        Promise.all([_0x3bc357("width"), _0x3bc357("height"), _0x3bc357("video-codec")]).then(function (_0x3546fd) {
          try {
            var _0x190a39 = window._cloudVideoInfo;
            if (!_0x190a39 || _0x190a39.path !== _0xc4ba18) {
              return;
            }
            var _0x2e8933 = _0x120232(_0x190a39);
            var _0xe61f63 = String(_0x190a39.cloudType || "cd2") + "::" + _0x2e8933 + "::" + _0x190a39.path;
            if (_0xe61f63 !== _0x4c3c80) {
              return;
            }
            var _0x4f5c68 = Number(_0x3546fd[0]) || 0;
            var _0x1db205 = Number(_0x3546fd[1]) || 0;
            var _0x22ca98 = String(_0x3546fd[2] == null ? "" : _0x3546fd[2]).toLowerCase();
            var _0x46fb8f = "";
            if (_0x4f5c68 >= 3840 || _0x1db205 >= 2160) {
              _0x46fb8f = "4K";
            } else if (_0x4f5c68 >= 1920 || _0x1db205 >= 1080) {
              _0x46fb8f = "1080P";
            } else if (_0x4f5c68 >= 1280 || _0x1db205 >= 720) {
              _0x46fb8f = "720P";
            }
            var _0x30f643 = "";
            if (_0x22ca98.indexOf("hevc") >= 0 || _0x22ca98.indexOf("265") >= 0) {
              _0x30f643 = "HEVC";
            } else if (_0x22ca98.indexOf("av1") >= 0 || _0x22ca98.indexOf("av01") >= 0) {
              _0x30f643 = "AV1";
            } else if (_0x22ca98.indexOf("264") >= 0 || _0x22ca98.indexOf("avc") >= 0) {
              _0x30f643 = "H264";
            }
            if (!_0x46fb8f && !_0x30f643) {
              return;
            }
            var _0x408579 = window._cbScrapedVideos;
            if (!Array.isArray(_0x408579)) {
              return;
            }
            var _0x133c4a = null;
            for (var _0x997f5c = 0; _0x997f5c < _0x408579.length; _0x997f5c++) {
              if (!_0x408579[_0x997f5c] || _0x408579[_0x997f5c].path !== _0xc4ba18) {
                continue;
              }
              if (_0x37f910 && String(_0x408579[_0x997f5c]._tmdbSourceKey || "") !== _0x37f910) {
                continue;
              }
              _0x133c4a = _0x408579[_0x997f5c];
              break;
            }
            if (!_0x133c4a) {
              return;
            }
            var _0x34d071 = _0x10ae9e(_0x133c4a.badges, _0x46fb8f, _0x30f643);
            _0x133c4a.badges = _0x34d071;
            if (typeof window.cbUpdateVideoCard === "function") {
              try {
                window.cbUpdateVideoCard(_0x133c4a);
              } catch (_0x4f8657) {}
            }
            try {
              if (window.UnifiedCache && window.UnifiedCache.tmdb) {
                if (typeof window.cbTmdbPersistentKey !== "function") {
                  return;
                }
                var _0x2f17ee = window.cbTmdbPersistentKey(_0xc4ba18, _0x190a39.cloudType || "cd2", _0x37f910 || _0x133c4a._tmdbSourceKey || undefined);
                var _0x290a10 = window.UnifiedCache.tmdb.get(_0x2f17ee) || {};
                _0x290a10.mpvVerifiedBadges = _0x34d071;
                window.UnifiedCache.tmdb.set(_0x2f17ee, _0x290a10);
              }
            } catch (_0x5db029) {}
          } catch (_0x4b65bc) {}
        });
      } catch (_0x55f5b2) {}
    });
  }
  function _0x170c41(_0x1c4ba9) {
    let _0x45dc27 = (_0x1c4ba9 || "").trim();
    if (!_0x45dc27) {
      return "";
    }
    if (!/^https?:\/\//i.test(_0x45dc27)) {
      _0x45dc27 = "https://" + _0x45dc27;
    }
    return _0x45dc27;
  }
  function _0x1d8a33(_0x1c52c5) {
    return /\.(mp4|webm|mkv|avi|mov|m4v|ogv|mp3|m4a|aac|wav|flac|opus|m3u8|mpd|ts)(\?|#|$)/i.test(_0x1c52c5);
  }
  function _0x58463e(_0x58fa76) {
    try {
      const _0x239cfa = new URL(_0x58fa76);
      const _0x333a48 = (_0x239cfa.pathname.split("/").filter(Boolean).pop() || "").trim();
      if (_0x333a48) {
        return decodeURIComponent(_0x333a48);
      }
      return _0x239cfa.host;
    } catch {
      return "Web Stream";
    }
  }
  function _0x51fc29(_0x2e2e61, _0x5693cf) {
    try {
      return new URL(_0x2e2e61, _0x5693cf).href;
    } catch {
      return _0x2e2e61;
    }
  }
  function _0x153f25(_0x274d1a) {
    const _0x2ed9f7 = codecPreference;
    if (_0x2ed9f7 === "AUTO") {
      return 0;
    }
    const _0x5cea28 = _0x274d1a.toLowerCase();
    const _0x57789d = _0x5cea28.split("?")[0].split("#")[0].split(".").pop();
    const _0x434b74 = {
      HLS: ["m3u8"],
      DASH: ["mpd"],
      H264: ["mp4", "m4v", "mov"],
      H265: ["mp4", "m4v", "mov"],
      AV1: ["mp4", "webm"],
      VP9: ["webm"],
      VP8: ["webm"],
      AAC: ["m4a", "mp4"],
      OPUS: ["webm", "ogg"],
      VORBIS: ["ogg"],
      MP3: ["mp3"],
      FLAC: ["flac"],
      THEORA: ["ogv", "ogg"]
    };
    const _0x39b43a = _0x434b74[_0x2ed9f7] || [];
    if (_0x39b43a.includes(_0x57789d)) {
      return -10;
    } else {
      return 0;
    }
  }
  function _0x1e3608(_0x1233c7, _0x2cb410) {
    try {
      const _0x4da5be = new DOMParser().parseFromString(_0x1233c7, "text/html");
      const _0x5c5305 = [];
      const _0x53240e = _0x4da5be.querySelector("meta[property=\"og:video\"], meta[property=\"og:video:url\"], meta[property=\"og:audio\"], meta[property=\"og:audio:url\"]");
      if (_0x53240e && _0x53240e.getAttribute("content")) {
        _0x5c5305.push(_0x53240e.getAttribute("content"));
      }
      _0x4da5be.querySelectorAll("video source, audio source, video, audio").forEach(_0x525ec6 => {
        const _0x277def = _0x525ec6.getAttribute("src");
        if (_0x277def) {
          _0x5c5305.push(_0x277def);
        }
      });
      const _0x2672ce = /(https?:\/\/[^\s"'<>]+?\.(m3u8|mp4|webm|mkv|mov|m4v|ogv|mp3|m4a|aac|wav|flac|opus|mpd))(?:\?[^\s"'<>]*)?/ig;
      let _0xa84ad1;
      while ((_0xa84ad1 = _0x2672ce.exec(_0x1233c7)) !== null) {
        _0x5c5305.push(_0xa84ad1[1]);
      }
      const _0x4bed28 = Array.from(new Set(_0x5c5305.filter(Boolean).map(_0x464288 => _0x51fc29(_0x464288, _0x2cb410))));
      _0x4bed28.sort((_0x29e944, _0x3253b4) => _0x153f25(_0x29e944) - _0x153f25(_0x3253b4));
      return _0x4bed28[0] || null;
    } catch {
      return null;
    }
  }
  async function _0x4a8f41(_0x23a10a) {
    const _0x4e1896 = _0x170c41(_0x23a10a);
    if (!_0x4e1896) {
      return {
        mediaUrl: "",
        title: ""
      };
    }
    if (_0x1d8a33(_0x4e1896)) {
      return {
        mediaUrl: _0x4e1896,
        title: _0x58463e(_0x4e1896),
        hint: "direct"
      };
    }
    try {
      const _0x87a8cb = await fetch(_0x4e1896, {
        method: "HEAD",
        mode: "cors",
        redirect: "follow"
      });
      const _0x1b38ad = (_0x87a8cb.headers.get("content-type") || "").toLowerCase();
      const _0x34ed03 = _0x87a8cb.url || _0x4e1896;
      if (_0x1b38ad.includes("video/") || _0x1b38ad.includes("audio/") || _0x1b38ad.includes("application/vnd.apple.mpegurl") || _0x1b38ad.includes("application/x-mpegurl") || _0x1b38ad.includes("application/dash+xml")) {
        return {
          mediaUrl: _0x34ed03,
          title: _0x58463e(_0x34ed03),
          hint: "head"
        };
      }
    } catch {}
    try {
      const _0x29a05f = await fetch(_0x4e1896, {
        method: "GET",
        mode: "cors",
        redirect: "follow"
      });
      const _0x1cf7ee = (_0x29a05f.headers.get("content-type") || "").toLowerCase();
      const _0xab6473 = _0x29a05f.url || _0x4e1896;
      if (_0x1cf7ee.includes("text/html")) {
        const _0x8d3bc0 = await _0x29a05f.text();
        const _0x546ab5 = _0x1e3608(_0x8d3bc0, _0xab6473);
        if (_0x546ab5) {
          return {
            mediaUrl: _0x546ab5,
            title: _0x58463e(_0x546ab5),
            hint: "parsed"
          };
        }
        return {
          mediaUrl: _0xab6473,
          title: _0x58463e(_0xab6473),
          hint: "html_fallback"
        };
      }
      return {
        mediaUrl: _0xab6473,
        title: _0x58463e(_0xab6473),
        hint: "get"
      };
    } catch {
      return {
        mediaUrl: _0x4e1896,
        title: _0x58463e(_0x4e1896),
        hint: "opaque_fallback"
      };
    }
  }
  window.pwResumePlay = async function (_0x59fca9, _0x430ad1, _0x40e6ff, _0x51ea9e, _0x10b016) {
    const _0x1efef5 = String(_0x51ea9e || "").toLowerCase();
    const _0x1aa986 = _0x10b016 && typeof _0x10b016 === "object" ? _0x10b016 : {};
    const _0x53a896 = String(_0x430ad1 || "").trim() || "视频";
    const _0x2be472 = Number(_0x40e6ff);
    const _0x3e5e51 = Number.isFinite(_0x2be472) ? Math.max(0, _0x2be472) : 0;
    if (!_0x59fca9) {
      return {
        success: false,
        reason: "missing-video-url"
      };
    }
    const _0x479a80 = _0x1efef5 === "emby" || _0x1efef5 === "emby-mpv" || _0x1efef5.includes("emby-mpv");
    if (_0x479a80) {
      if (typeof window._resumeEmbyWithMpv !== "function") {
        if (window._showToast) {
          window._showToast("媒体库播放模块尚未就绪，请稍后重试", "⚠️");
        }
        return {
          success: false,
          reason: "canonical-resume-api-unavailable"
        };
      }
      const _0x56c448 = await window._resumeEmbyWithMpv(_0x59fca9, _0x53a896, _0x3e5e51, _0x1aa986);
      if (!_0x56c448 || !_0x56c448.success) {
        const _0x216940 = _0x56c448 && _0x56c448.reason;
        if (_0x216940 !== "superseded" && _0x216940 !== "stale-superseded" && window._showToast) {
          window._showToast("续播失败：无法在目标服务器确认该内容", "⚠️");
        }
      }
      return _0x56c448;
    }
    const _0x1f6465 = _0x1efef5 === "cloud" || _0x1efef5 === "cloud-mpv" || _0x1efef5.includes("cloud-mpv");
    if (_0x1f6465) {
      const _0x240a22 = String(_0x1aa986.cloudPath || "");
      const _0x24f29c = String(_0x1aa986.cloudType || "").trim().toLowerCase();
      const _0x1757ae = String(_0x1aa986.sourceKey || _0x1aa986._tmdbSourceKey || "").trim();
      const _0x54b934 = String(_0x1aa986.accountSourceKey || (_0x24f29c && _0x24f29c !== "local" ? _0x1757ae : "") || "").trim();
      const _0x26f7db = String(_0x1aa986.storageRootKey || _0x1aa986._diskKey || (_0x24f29c === "local" ? _0x1757ae : "") || "").trim();
      let _0x8a087b = [];
      try {
        const _0x3faec1 = localStorage.getItem("cinema_watch_history");
        const _0x48edf4 = _0x3faec1 ? JSON.parse(_0x3faec1) : [];
        if (Array.isArray(_0x48edf4)) {
          _0x8a087b.push(..._0x48edf4);
        }
      } catch (_0x52cec7) {}
      try {
        if (typeof window.pwGetCloudHistory === "function") {
          const _0x3cdb43 = window.pwGetCloudHistory();
          if (Array.isArray(_0x3cdb43)) {
            _0x8a087b.push(..._0x3cdb43);
          }
        }
      } catch (_0x18e6a7) {}
      const _0x3cb7eb = function (_0x159fff, _0x48ab1a) {
        const _0x5f2543 = String(_0x48ab1a || _0x159fff && _0x159fff.cloudType || "").trim().toLowerCase();
        if (_0x5f2543) {
          return _0x5f2543;
        }
        const _0x5e66ff = String(_0x159fff && (_0x159fff.cloudPath || _0x159fff.path) || "");
        if (/^[a-zA-Z]:[\\/]/.test(_0x5e66ff)) {
          return "local";
        } else {
          return "";
        }
      };
      const _0x58be51 = function (_0x2ba30f, _0x3da085) {
        _0x2ba30f = _0x2ba30f || {};
        const _0x459d8b = _0x3cb7eb(_0x2ba30f, _0x3da085);
        if (_0x459d8b === "local") {
          return "";
        }
        const _0x7ac1b3 = String(_0x2ba30f.accountSourceKey || "").trim();
        if (_0x7ac1b3) {
          return _0x7ac1b3;
        }
        if (!_0x459d8b) {
          return "";
        }
        return String(_0x2ba30f.sourceKey || _0x2ba30f._tmdbSourceKey || "").trim();
      };
      const _0x36696b = function (_0x1ac2e3, _0x484ce0) {
        _0x1ac2e3 = _0x1ac2e3 || {};
        const _0x226eeb = _0x3cb7eb(_0x1ac2e3, _0x484ce0);
        if (_0x226eeb !== "local") {
          return "";
        }
        return String(_0x1ac2e3.storageRootKey || _0x1ac2e3._diskKey || _0x1ac2e3.sourceKey || _0x1ac2e3._tmdbSourceKey || "").trim();
      };
      const _0x5a011d = function (_0x3273d0, _0x370271) {
        const _0x508724 = _0x3cb7eb(_0x3273d0, _0x370271);
        if (_0x508724 === "local") {
          return _0x36696b(_0x3273d0, _0x508724);
        } else {
          return _0x58be51(_0x3273d0, _0x508724);
        }
      };
      const _0x52c33e = function (_0x40c4b4) {
        const _0x4748e0 = _0x3cb7eb(_0x40c4b4);
        if (_0x24f29c && _0x4748e0 && _0x4748e0 !== _0x24f29c) {
          return false;
        }
        const _0x4957d4 = _0x4748e0 || _0x24f29c;
        if (_0x54b934) {
          if (_0x4957d4 === "local" || _0x58be51(_0x40c4b4, _0x4957d4) !== _0x54b934) {
            return false;
          }
        }
        if (_0x26f7db) {
          if (_0x4957d4 !== "local" || _0x36696b(_0x40c4b4, _0x4957d4) !== _0x26f7db) {
            return false;
          }
        }
        if (!_0x54b934 && !_0x26f7db && _0x1757ae) {
          if (!_0x4957d4 || _0x5a011d(_0x40c4b4, _0x4957d4) !== _0x1757ae) {
            return false;
          }
        }
        return true;
      };
      const _0x7f3296 = function (_0x19a4a7) {
        if (!_0x19a4a7 || typeof _0x19a4a7 !== "object") {
          return false;
        }
        const _0x422471 = String(_0x19a4a7.videoSource || _0x19a4a7.source || "").toLowerCase();
        return !!_0x19a4a7.cloudPath || _0x422471 === "cloud" || _0x422471 === "cloud-mpv" || _0x422471.includes("cloud-mpv");
      };
      let _0x14b7fd = _0x8a087b.filter(_0x7f3296);
      if (_0x240a22) {
        _0x14b7fd = _0x14b7fd.filter(function (_0x164290) {
          if (String(_0x164290.cloudPath || "") !== _0x240a22) {
            return false;
          }
          return _0x52c33e(_0x164290);
        });
      } else {
        _0x14b7fd = _0x14b7fd.filter(function (_0x29bf1c) {
          if (String(_0x29bf1c.videoUrl || "") !== String(_0x59fca9)) {
            return false;
          }
          return _0x52c33e(_0x29bf1c);
        });
      }
      const _0x2d7283 = new Map();
      _0x14b7fd.forEach(function (_0x505aa1) {
        const _0x5d3bd5 = _0x3cb7eb(_0x505aa1, _0x24f29c);
        const _0x363336 = _0x5d3bd5 === "local" ? ["local", "", "", typeof window.pwNormalizeLocalMediaPath === "function" ? window.pwNormalizeLocalMediaPath(_0x505aa1.cloudPath || _0x505aa1.videoUrl || "") : String(_0x505aa1.cloudPath || _0x505aa1.videoUrl || "")].join("\0") : [_0x5d3bd5, _0x58be51(_0x505aa1, _0x5d3bd5), _0x36696b(_0x505aa1, _0x5d3bd5), String(_0x505aa1.cloudPath || _0x505aa1.videoUrl || "")].join("\0");
        const _0x3ba49a = _0x2d7283.get(_0x363336);
        if (!_0x3ba49a || Number(_0x505aa1.updatedAt || 0) > Number(_0x3ba49a.updatedAt || 0)) {
          _0x2d7283.set(_0x363336, _0x505aa1);
        }
      });
      const _0x4959ae = Array.from(_0x2d7283.values()).sort(function (_0x309679, _0xc1dd23) {
        return Number(_0xc1dd23.updatedAt || 0) - Number(_0x309679.updatedAt || 0);
      });
      if (_0x4959ae.length > 1) {
        if (window._showToast) {
          window._showToast("该云盘记录存在多个来源身份，请从对应云盘账户重新进入", "⚠️");
        }
        return {
          success: false,
          reason: "ambiguous-cloud-source"
        };
      }
      const _0x123d85 = _0x4959ae[0] || null;
      const _0x4913cb = _0x240a22 || String(_0x123d85 && _0x123d85.cloudPath || "");
      const _0x484941 = _0x24f29c || _0x3cb7eb(_0x123d85);
      const _0x2e766e = _0x484941 && _0x484941 !== "local" ? String(_0x54b934 || _0x58be51(_0x123d85, _0x484941) || "") : "";
      const _0x469556 = _0x484941 === "local" ? String(_0x26f7db || _0x36696b(_0x123d85, _0x484941) || "") : "";
      const _0x3ccd10 = !!_0x484941 && _0x484941 !== "local";
      if (_0x3ccd10 && !_0x2e766e) {
        if (window._showToast) {
          window._showToast("旧云盘记录缺少账户来源身份，请从对应云盘重新播放一次", "⚠️");
        }
        return {
          success: false,
          reason: "incomplete-cloud-identity"
        };
      }
      const _0x51c122 = _0x484941 === "local" ? _0x469556 : _0x2e766e;
      const _0x1e9d19 = _0x484941 === "local" || _0x484941 === "smb" || _0x484941 === "sftp" || _0x484941 === "dlna";
      if (_0x4913cb && _0x1e9d19) {
        if (typeof window.cbDirectPlay !== "function") {
          if (window._showToast) {
            window._showToast("播放组件尚未就绪，请稍后重试", "⚠️");
          }
          return {
            success: false,
            reason: "direct-play-unavailable"
          };
        }
        const _0x21d94e = window.cbDirectPlay({
          path: _0x4913cb,
          name: _0x53a896,
          cloudType: _0x484941,
          startTime: _0x3e5e51,
          sourceKey: _0x51c122,
          accountSourceKey: _0x2e766e,
          storageRootKey: _0x469556,
          dlnaUrl: _0x484941 === "dlna" ? String(_0x123d85 && _0x123d85.videoUrl || _0x59fca9 || "") : undefined,
          _tmdbId: _0x1aa986.tmdbId || _0x123d85 && _0x123d85.tmdbId || undefined,
          _contentId: _0x1aa986.contentId || _0x123d85 && _0x123d85.contentId || undefined,
          _mediaType: _0x1aa986.mediaType || _0x123d85 && _0x123d85.mediaType || undefined
        }) !== false;
        if (_0x21d94e) {
          return {
            accepted: true,
            mode: "direct-local-path"
          };
        } else {
          return {
            success: false,
            reason: "direct-play-rejected"
          };
        }
      }
      if (_0x4913cb && _0x484941 && typeof _0x43f3a2 === "function") {
        const _0x58d952 = {
          cloudType: _0x484941,
          startTime: _0x3e5e51,
          sourceKey: _0x51c122,
          _tmdbSourceKey: _0x51c122,
          accountSourceKey: _0x2e766e,
          storageRootKey: _0x469556,
          _tmdbId: _0x1aa986.tmdbId || _0x123d85 && _0x123d85.tmdbId || undefined,
          _contentId: _0x1aa986.contentId || _0x123d85 && _0x123d85.contentId || undefined,
          _mediaType: _0x1aa986.mediaType || _0x123d85 && _0x123d85.mediaType || undefined
        };
        await _0x43f3a2(_0x4913cb, _0x53a896, _0x58d952);
        return {
          accepted: true,
          mode: "canonical-cloud-path"
        };
      }
      const _0x155e80 = !!window.PolarisStrm && typeof window.PolarisStrm.isPointer === "function" && !!window.PolarisStrm.isPointer(String(_0x123d85 && (_0x123d85.cloudPath || _0x123d85.videoUrl) || _0x59fca9));
      const _0x5dcc74 = _0x484941 === "openlist" || _0x484941 === "cd2" || _0x484941 === "webdav";
      if ((_0x5dcc74 || _0x155e80) && !_0x1aa986.directUrl) {
        if (window._showToast) {
          window._showToast("云盘来源身份不完整，无法安全刷新播放地址", "⚠️");
        }
        return {
          success: false,
          reason: "incomplete-cloud-identity"
        };
      }
    }
    let _0x59fb8b = String(_0x59fca9);
    if (_0x59fb8b.startsWith("file://")) {
      try {
        _0x59fb8b = decodeURIComponent(_0x59fb8b);
      } catch (_0xb3743f) {}
      _0x59fb8b = _0x59fb8b.replace(/^file:\/\/\/?/, "");
      if (/^\/[A-Za-z]:/.test(_0x59fb8b)) {
        _0x59fb8b = _0x59fb8b.slice(1);
      }
    }
    const _0x19d968 = window.ipcRenderer && typeof window.ipcRenderer.invoke === "function" ? window.ipcRenderer : window.require ? window.require("electron").ipcRenderer : null;
    if (!_0x19d968 || typeof _0x19d968.invoke !== "function") {
      if (window._showToast) {
        window._showToast("MPV播放接口不可用", "⚠️");
      }
      return {
        success: false,
        reason: "mpv-ipc-unavailable"
      };
    }
    try {
      const _0x48200d = await window._mpvGetInfoSafe();
      if (!window._selectedEngineCanAttemptStart(_0x48200d)) {
        if (window._showToast) {
          window._showToast("MPV不可用，请先配置MPV播放器", "⚠️");
        }
        return {
          success: false,
          reason: "mpv-unavailable"
        };
      }
      if (typeof _0x2d54e3 !== "undefined") {
        _0x2d54e3.destroy();
      }
      if (typeof _0x175c61 === "function") {
        _0x175c61();
      }
      if (typeof disableSubtitleSync === "function") {
        try {
          disableSubtitleSync();
        } catch (_0xfd4be9) {}
      }
      const _0x5d72f2 = document.getElementById("subtitleOverlay");
      if (_0x5d72f2) {
        _0x5d72f2.textContent = "";
        _0x5d72f2.classList.remove("active");
      }
      if (window._isMpvPlaying && window.MpvController && typeof window.MpvController.isActive === "function" && window.MpvController.isActive()) {
        window.MpvController.deactivate();
      }
      try {
        const _0x1598f1 = window.PolarisEmbySessionLifecycle;
        if (_0x1598f1 && typeof _0x1598f1.stopCurrent === "function") {
          Promise.resolve(_0x1598f1.stopCurrent("direct-resume-handoff")).catch(function () {});
        }
      } catch (_0x3f2bd9) {}
      const _0x1763e4 = {
        title: _0x53a896
      };
      if (_0x3e5e51 > 0) {
        _0x1763e4.startTime = _0x3e5e51;
      }
      const _0x1d0f1c = Array.isArray(_0x1aa986.httpHeaders) ? _0x1aa986.httpHeaders.filter(function (_0xb3b9df) {
        return typeof _0xb3b9df === "string" && _0xb3b9df.includes(":");
      }) : [];
      if (_0x1d0f1c.length) {
        _0x1763e4.httpHeaders = _0x1d0f1c.slice();
      }
      try {
        if (window.polarisPrepareMpvLaunch) {
          await window.polarisPrepareMpvLaunch("mpv_pro_effects");
        }
      } catch (_0x578065) {}
      window._mpvPlayGen = (window._mpvPlayGen || 0) + 1;
      const _0x2835ed = window._mpvPlayGen;
      const _0x3d294d = window._mpvCloseGen || 0;
      const _0x31ca4e = await _0x19d968.invoke("mpv-start", _0x59fb8b, _0x1763e4);
      if ((window._mpvPlayGen || 0) !== _0x2835ed || (window._mpvCloseGen || 0) !== _0x3d294d || _0x31ca4e && _0x31ca4e.reason === "superseded") {
        return {
          success: false,
          reason: "stale-superseded"
        };
      }
      if (!_0x31ca4e || !_0x31ca4e.success) {
        if (window._showToast) {
          window._showToast("MPV启动失败", "⚠️");
        }
        return _0x31ca4e || {
          success: false,
          reason: "mpv-start-failed"
        };
      }
      const _0x4c9bd1 = {
        playlist: [{
          url: _0x59fb8b,
          title: _0x53a896,
          index: 0
        }],
        currentIndex: 0,
        isEpisode: false,
        seriesTitle: _0x53a896,
        seasonNumber: 0,
        logoUrl: ""
      };
      window.currentVideoFilename = _0x53a896;
      window.currentVideoTitle = _0x53a896;
      window.currentVideoPath = _0x59fb8b;
      window._currentVideoPath = _0x59fb8b;
      window._mpvVideoPath = _0x59fb8b;
      window._isMpvPlaying = true;
      window._mpvVideoSource = _0x1f6465 ? "cloud-mpv" : "file";
      window._cloudAuthHeaders = _0x1d0f1c.length ? _0x1d0f1c.slice() : null;
      window._cloudVideoInfo = null;
      window._cloudFolderPlaylist = null;
      window._currentEpisodeInfo = {
        isEpisode: false,
        playlistInfo: _0x4c9bd1,
        seriesTitle: _0x53a896,
        episodeIndex: 0,
        totalEpisodes: 1
      };
      if (window.polarisPushMpvPlaylistInfo) {
        await window.polarisPushMpvPlaylistInfo(_0x4c9bd1);
      } else {
        await _0x19d968.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x4c9bd1) : _0x4c9bd1);
      }
      if (window.MpvController && typeof window.MpvController.activate === "function") {
        window.MpvController.activate(_0x4c9bd1);
      }
      if (window.DynamicIsland && window.DynamicIsland.updateState) {
        window.DynamicIsland.updateState(true, _0x53a896, "MPV Player", _0x53a896);
      }
      if (window.enterMpvModeUi) {
        window.enterMpvModeUi(_0x53a896);
      }
      if (window._showToast) {
        window._showToast("继续播放: " + _0x53a896, "▶️");
      }
      return {
        success: true,
        mode: "direct-mpv"
      };
    } catch (_0x46a7e6) {
      console.warn("[pwResumePlay] MPV续播异常:", _0x46a7e6);
      if (window._showToast) {
        window._showToast("MPV续播失败", "⚠️");
      }
      return {
        success: false,
        reason: "mpv-resume-error",
        error: String(_0x46a7e6 && _0x46a7e6.message || _0x46a7e6)
      };
    }
  };
  const _0x39c816 = {
    convert(_0x314169, _0x4900c0) {
      _0x4900c0 = _0x4900c0.toLowerCase();
      if (_0x4900c0 === "srt") {
        return this.srtToVtt(_0x314169);
      }
      if (_0x4900c0 === "ass" || _0x4900c0 === "ssa") {
        return this.assToVtt(_0x314169);
      }
      if (_0x4900c0 === "ttml" || _0x4900c0 === "xml") {
        return this.ttmlToVtt(_0x314169);
      }
      return null;
    },
    srtToVtt(_0x591e7a) {
      return "WEBVTT\n\n" + _0x591e7a.replace(/(\d{2}):(\d{2}):(\d{2}),(\d{3})/g, "$1:$2:$3.$4").replace(/^\d+\s*$/gm, "");
    },
    assToVtt(_0x1ce10f) {
      let _0x47e837 = "WEBVTT\n\n";
      const _0x5cb116 = _0x1ce10f.split("\n");
      let _0x4bd87b = [];
      for (const _0x415989 of _0x5cb116) {
        if (_0x415989.startsWith("Format:") && _0x415989.includes("Start")) {
          _0x4bd87b = _0x415989.replace("Format:", "").split(",").map(_0x13b59a => _0x13b59a.trim().toLowerCase());
        }
        if (_0x415989.startsWith("Dialogue:")) {
          const _0x5917a7 = _0x415989.replace("Dialogue:", "").split(",");
          if (_0x5917a7.length > _0x4bd87b.length) {
            const _0x44557a = _0x5917a7.slice(0, _0x4bd87b.length - 1);
            _0x44557a.push(_0x5917a7.slice(_0x4bd87b.length - 1).join(","));
            const [_0x789e2b, _0x41849f, _0x3fd179] = ["start", "end", "text"].map(_0x8d870d => _0x4bd87b.indexOf(_0x8d870d));
            if (_0x789e2b > -1 && _0x41849f > -1 && _0x3fd179 > -1) {
              const _0x45af01 = this.fixASSTime(_0x44557a[_0x789e2b].trim());
              const _0x211480 = this.fixASSTime(_0x44557a[_0x41849f].trim());
              const _0x416321 = this.stripASS(_0x44557a[_0x3fd179].replace(/\\N/gi, "\n"));
              _0x47e837 += _0x45af01 + " --> " + _0x211480 + "\n" + _0x416321 + "\n\n";
            }
          }
        }
      }
      return _0x47e837;
    },
    fixASSTime(_0x3774cd) {
      const _0x3f157d = _0x3774cd.split(":");
      if (_0x3f157d.length === 3) {
        const [_0x3352a0, _0x323d30, _0x5eeb0c] = _0x3f157d;
        return _0x3352a0.padStart(2, "0") + ":" + _0x323d30.padStart(2, "0") + ":" + _0x5eeb0c.replace(",", ".").padStart(6, "0");
      }
      return _0x3774cd;
    },
    stripASS(_0x51c01d) {
      return _0x51c01d.replace(/\{[^}]*\}/g, "").trim();
    },
    ttmlToVtt(_0x391953) {
      let _0x396221 = "WEBVTT\n\n";
      let _0x1e679c;
      const _0x40b453 = /<p\s+begin="([^"]+)"\s+end="([^"]+)"[^>]*>(.*?)<\/p>/g;
      while ((_0x1e679c = _0x40b453.exec(_0x391953)) !== null) {
        _0x396221 += _0x1e679c[1] + " --> " + _0x1e679c[2] + "\n" + _0x1e679c[3].replace(/<br\s*\/?>/gi, "\n") + "\n\n";
      }
      return _0x396221;
    }
  };
  function _0x25e644(_0x1823e2) {
    const _0x106caa = new FileReader();
    const _0x973b96 = _0x1823e2.name.split(".").pop().toLowerCase();
    _0x106caa.onload = async () => {
      try {
        if ((_0x973b96 === "ass" || _0x973b96 === "ssa") && _0x2d54e3) {
          const _0x1a0ea7 = _0x106caa.result;
          const _0x452cad = await _0x2d54e3.init(_0x1a0ea7, _0xb01958);
          if (_0x452cad) {
            _0xabc4be.classList.add("has-sub");
            if (_0x503480) {
              _0x194566();
              requestAnimationFrame(_0x21bce8);
            }
            return;
          }
          console.log("[Subtitle] LibassRenderer不可用，回退VTT模式");
        }
        const _0x3a7dfa = _0x973b96 === "vtt" ? _0x106caa.result : _0x39c816.convert(_0x106caa.result, _0x973b96);
        if (!_0x3a7dfa) {
          _0x2f55c8("格式不支持", "❌");
          return;
        }
        _0xb01958.querySelectorAll("track").forEach(_0x5f3ba3 => {
          if (_0x5f3ba3.src && _0x5f3ba3.src.startsWith("blob:")) {
            try {
              URL.revokeObjectURL(_0x5f3ba3.src);
            } catch {}
          }
        });
        const _0x4a4649 = new Blob([_0x3a7dfa], {
          type: "text/vtt"
        });
        const _0x4bb101 = document.createElement("track");
        _0x4bb101.kind = "subtitles";
        _0x4bb101.label = _0x1823e2.name;
        _0x4bb101.src = URL.createObjectURL(_0x4a4649);
        _0x4bb101.default = true;
        _0xb01958.appendChild(_0x4bb101);
        setTimeout(() => {
          const _0xb394ab = _0xb01958.textTracks || [];
          if (_0xb394ab.length > 0) {
            _0x584510("__tt_" + (_0xb394ab.length - 1));
          } else {
            _0x584510(_0x1823e2.name);
          }
          _0xabc4be.classList.add("has-sub");
          _0x2f55c8("字幕已加载", "📝");
          if (_0x503480) {
            _0x194566();
            requestAnimationFrame(_0x21bce8);
          }
        }, 50);
      } catch {
        _0x2f55c8("字幕解析失败", "❌");
      }
    };
    if (_0x973b96.match(/(idx|sub)/i)) {
      _0x106caa.readAsArrayBuffer(_0x1823e2);
      _0x2f55c8("不支持位图字幕", "🚫");
    } else {
      _0x106caa.readAsText(_0x1823e2);
    }
  }
  if (_0x5799ca) {
    _0x5799ca.onclick = _0x34de4e => {
      _0x34de4e.stopPropagation();
      _0x2f4d8f();
      if (typeof _0x2d54e3 !== "undefined") {
        _0x2d54e3.destroy();
      }
      _0x5b256d.playlist = [];
      _0x5b256d.currentId = null;
      _0x19234d.textContent = "AusHD Player";
      _0x3c0ff6.textContent = "Ready";
      _0x443321();
      _0x54b168();
      if (typeof disableSubtitleSync === "function") {
        try {
          disableSubtitleSync();
        } catch (_0x3f7e7d) {}
      }
      _0x175c61();
      _0xb2b5e7();
      _0x44373a();
      _0x927254();
      const _0x258045 = document.getElementById("homeScreen");
      if (_0x258045) {
        _0x258045.classList.remove("hidden");
      }
      _0x2f55c8("已清空列表", "🧹");
    };
  }
  const _0x227d7c = "cinema_cloud_config";
  let _0xe91c25 = "openlist";
  function _0x277151() {
    try {
      return typeof CloudStorageCrypto !== "undefined" && CloudStorageCrypto && typeof CloudStorageCrypto.encrypt === "function" && typeof CloudStorageCrypto.decrypt === "function";
    } catch (_0x4c8312) {
      return false;
    }
  }
  function _0xe39089() {
    function _0x4d4648(_0x21ebe2) {
      try {
        if (!_0x21ebe2 || typeof _0x21ebe2 !== "object") {
          return _0x21ebe2;
        }
        const _0x3ef4f8 = _0x21ebe2.openlist;
        if (_0x3ef4f8 && typeof _0x3ef4f8 === "object" && _0x3ef4f8.url) {
          _0x3ef4f8.mode = "webdav";
          let _0x15d53d = String(_0x3ef4f8.url || "").replace(/\/+$/, "");
          if (_0x15d53d && !/\/dav$/i.test(_0x15d53d)) {
            _0x15d53d = _0x15d53d + "/dav";
          }
          _0x3ef4f8.url = _0x15d53d;
        }
      } catch (_0x2c2772) {}
      return _0x21ebe2;
    }
    function _0x976061(_0x1b381c) {
      if (!_0x1b381c || typeof _0x1b381c !== "object") {
        return null;
      }
      const _0xab0f4 = String(_0x1b381c.baseUrl || _0x1b381c.url || "").trim();
      if (!_0xab0f4) {
        return null;
      }
      const _0x29cb7f = Object.assign({}, _0x1b381c, {
        url: _0xab0f4,
        username: _0x1b381c.username || "",
        password: _0x1b381c.password || "",
        rootPath: _0x1b381c.rootPath || "/"
      });
      return _0x29cb7f;
    }
    function _0x443ef7(_0x554d6d) {
      const _0x571ff1 = _0x554d6d && typeof _0x554d6d === "object" ? Object.assign({}, _0x554d6d) : {};
      ["openlist", "webdav", "cd2"].forEach(function (_0x3f26c4) {
        const _0x116fb2 = _0x976061(_0x571ff1[_0x3f26c4]);
        if (_0x116fb2) {
          _0x571ff1[_0x3f26c4] = _0x116fb2;
        }
      });
      try {
        const _0x29358a = JSON.parse(localStorage.getItem("cinema_cloud_configs") || "{}");
        ["openlist", "webdav"].forEach(function (_0x59016e) {
          const _0x12cf72 = _0x976061(_0x29358a && _0x29358a[_0x59016e]);
          if (_0x12cf72) {
            _0x571ff1[_0x59016e] = Object.assign({}, _0x571ff1[_0x59016e] || {}, _0x12cf72);
          }
        });
        const _0x280eea = _0x976061(_0x29358a && _0x29358a.cd2);
        if (_0x280eea && !_0x976061(_0x571ff1.cd2)) {
          _0x571ff1.cd2 = _0x280eea;
        }
      } catch (_0x81f8) {}
      try {
        const _0x2eab4d = JSON.parse(localStorage.getItem("cinema_cd2_config") || "{}");
        if (_0x2eab4d && _0x2eab4d.type !== "openlist") {
          const _0x29f219 = _0x976061(_0x2eab4d);
          if (_0x29f219) {
            _0x571ff1.cd2 = Object.assign({}, _0x571ff1.cd2 || {}, _0x29f219);
          }
        }
      } catch (_0x5291b2) {}
      if (!_0x571ff1.openlist) {
        _0x571ff1.openlist = {};
      }
      if (!_0x571ff1.cd2) {
        _0x571ff1.cd2 = {};
      }
      if (!_0x571ff1.webdav) {
        _0x571ff1.webdav = {};
      }
      return _0x571ff1;
    }
    let _0x4c9d44 = {};
    try {
      const _0x46e64f = localStorage.getItem(_0x227d7c);
      if (_0x46e64f) {
        try {
          const _0x12a5d6 = JSON.parse(_0x46e64f);
          if (_0x12a5d6 && typeof _0x12a5d6 === "object") {
            _0x4c9d44 = _0x12a5d6;
          }
        } catch (_0x285152) {}
        if ((!_0x4c9d44 || !Object.keys(_0x4c9d44).length) && _0x277151()) {
          try {
            const _0x218ae8 = CloudStorageCrypto.decrypt(_0x46e64f);
            if (_0x218ae8 && typeof _0x218ae8 === "object") {
              _0x4c9d44 = _0x218ae8;
            }
          } catch (_0xebc351) {}
        }
      }
    } catch (_0x16d326) {}
    return _0x4d4648(_0x443ef7(_0x4c9d44));
  }
  function _0x1af267(_0x6bf035) {
    try {
      let _0x1c7efc = false;
      if (_0x277151()) {
        try {
          const _0x1b3c12 = CloudStorageCrypto.encrypt(_0x6bf035);
          if (_0x1b3c12) {
            localStorage.setItem(_0x227d7c, _0x1b3c12);
            _0x1c7efc = true;
          }
        } catch (_0x1ac18a) {}
      }
      if (!_0x1c7efc) {
        localStorage.setItem(_0x227d7c, JSON.stringify(_0x6bf035 || {}));
      }
    } catch (_0x3370e6) {
      console.warn("[cloudSaveConfig] 保存失败:", _0x3370e6 && _0x3370e6.message);
    }
    try {
      window.dispatchEvent(new CustomEvent("polaris-cloud-config-changed", {
        detail: {
          source: "cloudSaveConfig",
          timestamp: Date.now()
        }
      }));
    } catch (_0x1ad050) {}
  }
  window.__openlistEnsureBasicAuthOnPlaylistInfo = function (_0x485910) {
    try {
      const _0x3596a6 = String(_0x485910 && _0x485910.cloudType || "");
      if (!_0x485910 || _0x3596a6 !== "openlist" && _0x3596a6 !== "cd2" && _0x3596a6 !== "webdav") {
        return _0x485910;
      }
      const _0x22707a = typeof _0xe39089 === "function" ? _0xe39089() : null;
      const _0x18fcc3 = _0x22707a && _0x22707a[_0x3596a6];
      if (!_0x18fcc3 || !_0x18fcc3.username || !_0x18fcc3.password) {
        return _0x485910;
      }
      let _0x44976b = Array.isArray(_0x485910.httpHeaders) ? _0x485910.httpHeaders.slice() : [];
      const _0x580177 = function () {
        _0x44976b = _0x44976b.filter(_0x3b580e => typeof _0x3b580e !== "string" || !/^Authorization\s*:/i.test(_0x3b580e));
        _0x485910.httpHeaders = _0x44976b;
      };
      const _0x10b0dd = String(_0x485910.sourceKey || "");
      if (!_0x10b0dd) {
        _0x580177();
        return _0x485910;
      }
      if (typeof window.cbGetCloudSourceKey === "function") {
        const _0x319de5 = String(window.cbGetCloudSourceKey(_0x3596a6, _0x18fcc3, null) || "");
        if (!_0x319de5 || _0x319de5 !== _0x10b0dd) {
          _0x580177();
          return _0x485910;
        }
      }
      let _0x5a12c2 = "";
      try {
        _0x5a12c2 = new URL(_0x18fcc3.url).origin;
      } catch (_0x317267) {
        _0x580177();
        return _0x485910;
      }
      const _0x32b2d9 = Array.isArray(_0x485910.playlist) && _0x485910.playlist.some(function (_0x3e37a9) {
        const _0x59ae77 = _0x3e37a9 && _0x3e37a9.url ? String(_0x3e37a9.url) : "";
        if (!/^https?:\/\//i.test(_0x59ae77)) {
          return false;
        }
        try {
          return new URL(_0x59ae77).origin !== _0x5a12c2;
        } catch (_0x4e1758) {
          return true;
        }
      });
      if (_0x32b2d9) {
        _0x580177();
        return _0x485910;
      }
      const _0x48988e = btoa(unescape(encodeURIComponent(_0x18fcc3.username + ":" + _0x18fcc3.password)));
      const _0x37193d = "Authorization: Basic " + _0x48988e;
      const _0x44c2b1 = _0x44976b.some(_0x5bf6b2 => typeof _0x5bf6b2 === "string" && /^Authorization\s*:/i.test(_0x5bf6b2));
      if (!_0x44c2b1) {
        _0x44976b.unshift(_0x37193d);
      }
      _0x485910.httpHeaders = _0x44976b;
    } catch (_0x55a575) {}
    return _0x485910;
  };
  function _0x593d8c(_0x5938f8) {
    if (!_0x5938f8 || typeof _0x5938f8 !== "string") {
      if (_0x5938f8 == null) {
        return "";
      } else {
        return _0x5938f8;
      }
    }
    if (_0x5938f8 === "/") {
      return "/";
    }
    return _0x5938f8.split("/").map(function (_0x10ff28) {
      if (_0x10ff28) {
        return encodeURIComponent(_0x10ff28).replace(/%2F/gi, "/");
      } else {
        return "";
      }
    }).join("/");
  }
  function _0xb69480(_0x8e7d86, _0x5605cb) {
    const _0x4570ec = (_0x8e7d86 || "").replace(/\/+$/, "");
    const _0x369806 = (_0x5605cb || "").startsWith("/") ? _0x5605cb || "" : "/" + (_0x5605cb || "");
    return _0x4570ec + _0x593d8c(_0x369806);
  }
  async function _0x42bb3f(_0x13745b, _0x4e418e = {}, _0x1c0105 = {}) {
    const _0xc17617 = _0x1c0105.timeoutMs || 8000;
    const _0x119a43 = _0x1c0105.retries !== undefined ? _0x1c0105.retries : 1;
    const _0x3e57fc = _0x1c0105.retryDelayMs || 300;
    const _0x5dc71d = await _0x5d1242(_0x13745b, _0x4e418e, {
      timeoutMs: _0xc17617,
      retries: _0x119a43,
      retryDelayMs: _0x3e57fc
    });
    const _0x3f5259 = typeof _0x33bf30 === "function" ? await _0x33bf30(_0x5dc71d) : await _0x5dc71d.json();
    if (!_0x5dc71d.ok) {
      const _0x533172 = _0x3f5259 && (_0x3f5259.message || _0x3f5259.error) || "HTTP " + _0x5dc71d.status;
      const _0x861529 = new Error(_0x533172);
      _0x861529.httpStatus = _0x5dc71d.status;
      throw _0x861529;
    }
    return _0x3f5259;
  }
  async function _0x13fa4c(_0x2a71d1, _0x14c10d, _0x13c3c9, _0x597933 = {}) {
    if (!_0x14c10d || !_0x14c10d.url) {
      throw new Error("云盘未配置");
    }
    if (_0x2a71d1 === "openlist") {
      _0x14c10d.mode = "webdav";
    }
    const _0x186806 = (_0x13c3c9 || "").startsWith("/") ? _0x13c3c9 || "" : "/" + (_0x13c3c9 || "");
    if (!_0x186806 || _0x186806 === "/") {
      throw new Error("云盘路径无效");
    }
    const _0x2cc5ab = _0x597933.timeoutMs || 5000;
    const _0x218bc8 = _0x597933.retries !== undefined ? _0x597933.retries : 1;
    const _0x159d50 = _0x597933.retryDelayMs || 300;
    const _0x55096d = _0xb69480(_0x14c10d.url, _0x186806);
    const _0x531ffd = [];
    if (_0x14c10d.username && _0x14c10d.password) {
      const _0x3f014e = btoa(unescape(encodeURIComponent(_0x14c10d.username + ":" + _0x14c10d.password)));
      _0x531ffd.push("Authorization: Basic " + _0x3f014e);
    }
    return {
      url: _0x55096d,
      httpHeaders: _0x531ffd,
      authToken: null
    };
  }
  const _0x3b3480 = {
    quick: {
      timeoutMs: 2500,
      retries: 0,
      retryDelayMs: 200
    },
    deep: {
      timeoutMs: 20000,
      retries: 4,
      retryDelayMs: 800
    },
    lazySwitch: {
      timeoutMs: 15000,
      retries: 3,
      retryDelayMs: 600
    },
    ultraSlow: {
      timeoutMs: 180000,
      retries: 2,
      retryDelayMs: 1500
    }
  };
  function _0x5e067b(_0x4f59b1) {
    return _0x4f59b1 === "openlist" || _0x4f59b1 === "cd2" || _0x4f59b1 === "webdav";
  }
  function _0x4ad4d6(_0x1bf01d) {
    if (_0x1bf01d === "cd2") {
      return "CloudDrive2";
    } else if (_0x1bf01d === "webdav") {
      return "WebDAV";
    } else {
      return "OpenList";
    }
  }
  async function _0x4e39ac(_0x3c0562, _0x4b0d75, _0x211829, _0x1d5c08 = {}) {
    if (_0x5e067b(_0x3c0562)) {
      const _0x225683 = _0x4ad4d6(_0x3c0562);
      if (!_0x4b0d75 || !_0x4b0d75.url) {
        throw new Error(_0x225683 + " 未配置");
      }
      const _0x3afa4f = (_0x211829 || "").startsWith("/") ? _0x211829 || "" : "/" + (_0x211829 || "");
      if (!_0x3afa4f || _0x3afa4f === "/") {
        throw new Error("云盘路径无效");
      }
      const _0x187158 = String(_0x4b0d75.url || "").replace(/\/+$/, "");
      const _0x4ff9b8 = _0x187158 + _0x593d8c(_0x3afa4f);
      const _0x492d1b = [];
      if (_0x4b0d75.username && _0x4b0d75.password) {
        const _0x1b759f = btoa(unescape(encodeURIComponent(_0x4b0d75.username + ":" + _0x4b0d75.password)));
        _0x492d1b.push("Authorization: Basic " + _0x1b759f);
      } else if (_0x3c0562 === "openlist") {
        throw new Error("OpenList 缺少账号密码（Basic Auth）");
      }
      const _0x2e9ae7 = !!window.__TAURI__ || !!window.__TAURI_INTERNALS__;
      const _0xea2cc0 = window.ipcRenderer && typeof window.ipcRenderer.invoke === "function" ? window.ipcRenderer : null;
      if (!_0x2e9ae7) {
        return {
          url: _0x4ff9b8,
          httpHeaders: _0x492d1b.slice(),
          sourceHttpHeaders: _0x492d1b.slice(),
          authToken: null,
          authResolved: true,
          phase: _0x3c0562 + "-webdav-legacy"
        };
      }
      if (!_0xea2cc0) {
        throw new Error(_0x225683 + " 播放组件尚未就绪，请重启播放器后重试");
      }
      let _0xfd98d4;
      try {
        _0xfd98d4 = await _0xea2cc0.invoke("proxy-prepare-video", _0x4ff9b8, _0x492d1b);
      } catch (_0x4983a6) {
        throw new Error(_0x225683 + " 稳定播放代理调用失败，请重启或更新播放器");
      }
      if (!_0xfd98d4 || _0xfd98d4.ready !== true) {
        const _0x248369 = String(_0xfd98d4 && _0xfd98d4.reason || "accept-loop-unreachable");
        const _0x77887 = {
          "missing-url": _0x225683 + " 播放地址为空，请重新选择文件",
          "invalid-source-url": _0x225683 + " 播放地址无效，请检查服务器配置",
          "invalid-headers": _0x225683 + " 认证信息无效，请重新登录",
          "bind-failed": _0x225683 + " 本地播放代理端口绑定失败，请检查安全软件或端口占用",
          "accept-loop-unreachable": _0x225683 + " 本地播放代理无法响应，请重启播放器后重试"
        };
        throw new Error(_0x77887[_0x248369] || _0x225683 + " 稳定播放代理准备失败：" + _0x248369);
      }
      const _0x574752 = String(_0xfd98d4.proxyUrl || "");
      try {
        const _0x57da86 = new URL(_0x574752);
        const _0x1ff46f = Number(_0xfd98d4.port);
        if (_0x57da86.protocol !== "http:" || _0x57da86.hostname !== "127.0.0.1" || _0x57da86.pathname !== "/video" || _0x57da86.searchParams.get("url") !== _0x4ff9b8 || !Number.isInteger(_0x1ff46f) || _0x1ff46f < 1 || _0x1ff46f > 65535 || _0x57da86.port !== String(_0x1ff46f)) {
          throw new Error("invalid prepared proxy");
        }
      } catch (_0x558236) {
        throw new Error(_0x225683 + " 稳定播放代理返回了无效地址，请重启或更新播放器");
      }
      return {
        url: _0x574752,
        sourceUrl: _0x4ff9b8,
        httpHeaders: [],
        sourceHttpHeaders: _0x492d1b.slice(),
        authToken: null,
        authResolved: true,
        phase: _0x3c0562 + "-proxied"
      };
    }
    throw new Error("不支持的云盘协议: " + String(_0x3c0562 || "未知"));
  }
  async function _0x21c9e3(_0x25b390, _0x3fed1d, _0x30e348, _0x33ed70 = {}) {
    if (!_0x3fed1d || !_0x3fed1d.url) {
      throw new Error("云盘未配置");
    }
    if (_0x25b390 === "openlist") {
      _0x3fed1d.mode = "webdav";
    }
    const _0x15b438 = (_0x30e348 || "").startsWith("/") ? _0x30e348 || "" : "/" + (_0x30e348 || "");
    const _0x1788d3 = _0x33ed70.timeoutMs || 8000;
    const _0x3795d7 = _0x33ed70.retries !== undefined ? _0x33ed70.retries : 1;
    const _0xaf1c74 = _0x33ed70.retryDelayMs || 300;
    const _0xccbaf6 = _0x33ed70.perPage || 500;
    const _0x22ce89 = _0x15b438 === "/" ? _0x3fed1d.url + "/" : _0x3fed1d.url + _0x593d8c(_0x15b438) + "/";
    const _0x563ed2 = function () {
      return new Promise((_0x2b7df1, _0xc7278e) => {
        const _0x19b7f3 = new XMLHttpRequest();
        if (_0x33ed70 && _0x33ed70.authToken) {
          _0x19b7f3.open("PROPFIND", _0x22ce89, true);
          _0x19b7f3.setRequestHeader("Authorization", _0x33ed70.authToken);
        } else {
          _0x19b7f3.open("PROPFIND", _0x22ce89, true, _0x3fed1d.username || undefined, _0x3fed1d.password || undefined);
        }
        _0x19b7f3.setRequestHeader("Depth", "1");
        _0x19b7f3.withCredentials = true;
        _0x19b7f3.timeout = _0x1788d3;
        _0x19b7f3.onreadystatechange = function () {
          if (_0x19b7f3.readyState === 4) {
            try {
              if (typeof window.cbWebdavNoteStatus === "function") {
                window.cbWebdavNoteStatus(_0x22ce89, _0x19b7f3.status);
              }
            } catch (_0x12669a) {}
            if (_0x19b7f3.status === 200 || _0x19b7f3.status === 207) {
              _0x2b7df1(_0x19b7f3.responseText);
            } else {
              const _0x45de81 = new Error("请求失败: " + _0x19b7f3.status);
              _0x45de81.httpStatus = _0x19b7f3.status;
              if (_0x19b7f3.status === 0) {
                _0x45de81.networkError = true;
              }
              _0xc7278e(_0x45de81);
            }
          }
        };
        _0x19b7f3.onerror = function () {
          const _0x3343e8 = new Error("网络错误");
          _0x3343e8.networkError = true;
          _0xc7278e(_0x3343e8);
        };
        _0x19b7f3.ontimeout = function () {
          const _0x45c3a5 = new Error("超时");
          _0x45c3a5.timeout = true;
          _0xc7278e(_0x45c3a5);
        };
        _0x19b7f3.send();
      }).catch(async function (_0x4bca09) {
        if (!_0x4bca09 || !_0x4bca09.networkError && !_0x4bca09.timeout) {
          throw _0x4bca09;
        }
        if (_0x33ed70 && _0x33ed70.authToken) {
          throw _0x4bca09;
        }
        if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
          throw _0x4bca09;
        }
        let _0x1f4bf8 = null;
        try {
          _0x1f4bf8 = await window.ipcRenderer.invoke("webdav-propfind", {
            url: _0x22ce89,
            username: _0x3fed1d.username || "",
            password: _0x3fed1d.password || "",
            depth: "1"
          });
        } catch (_0x3923b9) {
          throw _0x4bca09;
        }
        if (_0x1f4bf8 && _0x1f4bf8.success) {
          try {
            if (typeof window.cbWebdavNoteStatus === "function") {
              window.cbWebdavNoteStatus(_0x22ce89, _0x1f4bf8.status);
            }
          } catch (_0x4c8e70) {}
          if (_0x1f4bf8.status === 200 || _0x1f4bf8.status === 207) {
            return _0x1f4bf8.body || "";
          }
          const _0x3584c3 = new Error("请求失败: " + _0x1f4bf8.status);
          _0x3584c3.httpStatus = _0x1f4bf8.status;
          throw _0x3584c3;
        }
        throw _0x4bca09;
      });
    };
    const _0x337fbc = function (_0x42698a) {
      if (!_0x42698a) {
        return false;
      }
      if (_0x42698a.networkError || _0x42698a.timeout) {
        return true;
      }
      const _0x200fa7 = _0x42698a.httpStatus;
      if (typeof _0x200fa7 === "number") {
        if (_0x200fa7 === 429) {
          return _0x25b390 !== "openlist";
        }
        if (_0x200fa7 >= 500 && _0x200fa7 < 600) {
          return true;
        }
        return false;
      }
      return true;
    };
    let _0x43a6e1 = null;
    let _0x4bc9a5 = null;
    const _0x174881 = Math.max(1, (_0x3795d7 | 0) + 1);
    for (let _0x47759e = 0; _0x47759e < _0x174881; _0x47759e++) {
      try {
        _0x43a6e1 = await _0x563ed2();
        if (_0x47759e > 0) {
          console.log("[M-07] cloudListFolderFiles 第 " + (_0x47759e + 1) + " 次尝试成功");
        }
        break;
      } catch (_0x17a958) {
        _0x4bc9a5 = _0x17a958;
        if (_0x47759e >= _0x174881 - 1) {
          break;
        }
        if (!_0x337fbc(_0x17a958)) {
          break;
        }
        console.warn("[M-07] cloudListFolderFiles 第 " + (_0x47759e + 1) + " 次尝试失败 (" + (_0x17a958 && _0x17a958.message || "unknown") + ")，等待 " + _0xaf1c74 + "ms 后重试");
        await new Promise(function (_0x388893) {
          setTimeout(_0x388893, _0xaf1c74);
        });
      }
    }
    if (_0x43a6e1 === null) {
      throw _0x4bc9a5 || new Error("PROPFIND 请求失败");
    }
    return _0x1ca9d(_0x43a6e1, _0x15b438).map(_0x214798 => ({
      name: _0x214798.name,
      isDir: !!_0x214798.isDir,
      size: _0x214798.size || 0,
      path: _0x214798.path
    }));
  }
  function _0x1e2a68(_0x47fd98) {
    const _0x49cdb8 = ["mp4", "mkv", "avi", "mov", "webm", "m4v", "ts", "flv", "wmv", "rmvb", "m3u8", "mpd", "m2ts", "iso", "strm"];
    const _0x1d26c1 = Array.isArray(_0x47fd98) ? _0x47fd98 : [];
    return _0x1d26c1.filter(_0x5a3ce9 => {
      if (!_0x5a3ce9 || _0x5a3ce9.isDir || !_0x5a3ce9.name) {
        return false;
      }
      const _0x3d04e3 = (_0x5a3ce9.name.split(".").pop() || "").toLowerCase();
      return _0x49cdb8.includes(_0x3d04e3);
    });
  }
  window.cloudResolvePlayableUrl = _0x13fa4c;
  window.cloudResolvePlayableUrlResilient = _0x4e39ac;
  window.cloudListFolderFiles = _0x21c9e3;
  window.cloudFilterVideoFiles = _0x1e2a68;
  window.cloudResolveLazyUrlForMain = async function (_0x33ac43, _0x3bd54b) {
    try {
      const _0x2d0301 = (_0x33ac43 || "").startsWith("/") ? _0x33ac43 || "" : "/" + (_0x33ac43 || "");
      if (!_0x2d0301 || _0x2d0301 === "/") {
        return null;
      }
      const _0x4f4c20 = _0x3bd54b || window._cloudFolderPlaylist && window._cloudFolderPlaylist.cloudType || _0xe91c25 || "openlist";
      const _0x2889e9 = _0xe39089();
      const _0x588357 = _0x2889e9 ? _0x2889e9[_0x4f4c20] : null;
      if (!_0x588357 || !_0x588357.url) {
        return null;
      }
      const _0x3b4649 = typeof _0x4e39ac === "function" ? _0x4e39ac : _0x13fa4c;
      const _0x154a48 = await _0x3b4649(_0x4f4c20, _0x588357, _0x2d0301, {
        authToken: window.cloudAuthToken || null,
        allowLogin: true,
        mode: "lazySwitch"
      });
      if (_0x154a48 && _0x154a48.authToken) {
        window.cloudAuthToken = _0x154a48.authToken;
      }
      if (_0x154a48 && _0x154a48.url) {
        return _0x154a48.url;
      } else {
        return null;
      }
    } catch (_0x43adb8) {
      console.warn("[CloudDrive] 主进程懒加载解析失败:", _0x43adb8.message);
      return null;
    }
  };
  const _0x5e8ac4 = {
    SMB_KEY: "cb_smb_config",
    SFTP_KEY: "cb_sftp_config",
    _cryptoAvailable: function () {
      try {
        return typeof CloudStorageCrypto !== "undefined" && CloudStorageCrypto && typeof CloudStorageCrypto.encrypt === "function" && typeof CloudStorageCrypto.decrypt === "function";
      } catch (_0x418726) {
        return false;
      }
    },
    _save: function (_0x30ad9f, _0x249b5f) {
      if (this._cryptoAvailable()) {
        try {
          const _0x27a960 = CloudStorageCrypto.encrypt(_0x249b5f);
          if (_0x27a960) {
            localStorage.setItem(_0x30ad9f, _0x27a960);
            return true;
          }
        } catch (_0x213398) {
          console.warn("[NASConfig] 加密写入失败,回退明文:", _0x213398 && _0x213398.message);
        }
      }
      try {
        localStorage.setItem(_0x30ad9f, JSON.stringify(_0x249b5f || {}));
        return true;
      } catch (_0x36e063) {
        console.error("[NASConfig] 保存失败(明文兜底也失败):", _0x36e063);
        return false;
      }
    },
    _load: function (_0x40eb4a) {
      try {
        const _0x4e6f1b = localStorage.getItem(_0x40eb4a);
        if (!_0x4e6f1b) {
          return {};
        }
        try {
          const _0x17cad3 = JSON.parse(_0x4e6f1b);
          if (_0x17cad3 && typeof _0x17cad3 === "object") {
            return _0x17cad3;
          }
        } catch (_0x2068c7) {}
        if (this._cryptoAvailable()) {
          try {
            const _0xfc52ef = CloudStorageCrypto.decrypt(_0x4e6f1b);
            if (_0xfc52ef) {
              return _0xfc52ef;
            }
          } catch (_0x18a41a) {}
        }
        return {};
      } catch (_0x4748b4) {
        console.error("[NASConfig] 读取失败:", _0x4748b4);
        return {};
      }
    },
    saveSMB: function (_0x541a62) {
      return this._save(this.SMB_KEY, _0x541a62);
    },
    loadSMB: function () {
      return this._load(this.SMB_KEY);
    },
    saveSFTP: function (_0xc05e47) {
      return this._save(this.SFTP_KEY, _0xc05e47);
    },
    loadSFTP: function () {
      return this._load(this.SFTP_KEY);
    },
    remove: function (_0x705cd4) {
      try {
        const _0x59015a = _0x705cd4 === "smb" ? this.SMB_KEY : this.SFTP_KEY;
        localStorage.removeItem(_0x59015a);
        return true;
      } catch (_0x401a59) {
        console.error("[NASConfig] 删除配置失败:", _0x401a59);
        return false;
      }
    }
  };
  window.NASConfigCrypto = _0x5e8ac4;
  function _0x1ca9d(_0xa831a4, _0x339243) {
    const _0x354b16 = [];
    try {
      const _0x4f6911 = new DOMParser();
      const _0x5a3b4c = _0x4f6911.parseFromString(_0xa831a4, "text/xml");
      let _0x5d075f = _0x5a3b4c.querySelectorAll("response");
      if (_0x5d075f.length === 0) {
        _0x5d075f = _0x5a3b4c.querySelectorAll("D\\:response");
      }
      if (_0x5d075f.length === 0) {
        _0x5d075f = _0x5a3b4c.querySelectorAll("d\\:response");
      }
      if (_0x5d075f.length === 0) {
        _0x5d075f = _0x5a3b4c.getElementsByTagNameNS("*", "response");
      }
      const _0x1c86c1 = _0x518a05 => {
        try {
          return decodeURIComponent(_0x518a05);
        } catch (_0x197585) {
          return String(_0x518a05 || "");
        }
      };
      const _0x102014 = [];
      _0x5d075f.forEach(_0x539164 => {
        try {
          let _0x4231e7 = _0x539164.querySelector("href") || _0x539164.querySelector("D\\:href") || _0x539164.querySelector("d\\:href");
          if (!_0x4231e7) {
            _0x4231e7 = _0x539164.getElementsByTagNameNS("*", "href")[0];
          }
          if (!_0x4231e7) {
            return;
          }
          const _0x139e68 = _0x1c86c1(_0x4231e7.textContent || "");
          const _0x1b5274 = _0x139e68.replace(/^[a-zA-Z][a-zA-Z0-9+.\-]*:\/\/[^\/]*/, "").replace(/\/+$/, "");
          if (!_0x1b5274) {
            return;
          }
          _0x102014.push({
            resp: _0x539164,
            href: _0x139e68,
            norm: _0x1b5274
          });
        } catch (_0x4c41e) {}
      });
      let _0xd19fcc = null;
      if (_0x102014.length === 1) {
        _0xd19fcc = _0x102014[0].norm;
      } else if (_0x102014.length > 1) {
        let _0x375faa = _0x102014[0];
        for (let _0x23d030 = 1; _0x23d030 < _0x102014.length; _0x23d030++) {
          if (_0x102014[_0x23d030].norm.length < _0x375faa.norm.length) {
            _0x375faa = _0x102014[_0x23d030];
          }
        }
        const _0x59b658 = _0x375faa.norm + "/";
        if (_0x102014.every(_0x412f75 => _0x412f75.norm === _0x375faa.norm || _0x412f75.norm.indexOf(_0x59b658) === 0)) {
          _0xd19fcc = _0x375faa.norm;
        }
      }
      _0x102014.forEach(_0x36e3be => {
        try {
          if (_0xd19fcc !== null && _0x36e3be.norm === _0xd19fcc) {
            return;
          }
          const _0x3fbe48 = _0x36e3be.resp;
          const _0x5341d0 = _0x36e3be.href;
          const _0x507556 = _0x36e3be.norm.split("/").pop();
          if (!_0x507556) {
            return;
          }
          const _0x1eba67 = _0x3fbe48.querySelector("collection, D\\:collection, d\\:collection") !== null || _0x3fbe48.getElementsByTagNameNS("*", "collection").length > 0 || _0x5341d0.endsWith("/");
          let _0x8b2547 = 0;
          let _0x14ec79 = _0x3fbe48.querySelector("getcontentlength") || _0x3fbe48.querySelector("D\\:getcontentlength");
          if (!_0x14ec79) {
            _0x14ec79 = _0x3fbe48.getElementsByTagNameNS("*", "getcontentlength")[0];
          }
          if (_0x14ec79) {
            _0x8b2547 = parseInt(_0x14ec79.textContent || "0", 10);
          }
          const _0x550891 = _0x339243 === "/" ? "/" + _0x507556 : _0x339243 + "/" + _0x507556;
          _0x354b16.push({
            name: _0x507556,
            isDir: _0x1eba67,
            size: _0x8b2547,
            path: _0x550891
          });
        } catch (_0xf6b3e6) {}
      });
    } catch (_0x8cd524) {
      console.error("[Cloud] XML解析错误:", _0x8cd524);
    }
    return _0x354b16;
  }
  window.cloudParseWebDAVXml = _0x1ca9d;
  function _0xbd9578(_0x2e23d1) {
    if (!_0x2e23d1) {
      return {
        needsMpv: false,
        reason: ""
      };
    }
    const _0x787da6 = _0x2e23d1.toLowerCase();
    const _0x305772 = [{
      pattern: /\.hevc\.|h\.?265|x265/i,
      name: "HEVC/H.265"
    }, {
      pattern: /\.dv\.|dovi|dolby\.?vision|dvhe|dvh1/i,
      name: "杜比视界"
    }, {
      pattern: /hdr10\+?|hdr\./i,
      name: "HDR"
    }, {
      pattern: /remux/i,
      name: "REMUX无损"
    }, {
      pattern: /10bit|10-bit/i,
      name: "10bit编码"
    }];
    const _0x57d456 = [{
      pattern: /truehd|true\.?hd/i,
      name: "Dolby TrueHD"
    }, {
      pattern: /dts-?hd|dts\.?hd|dtshd/i,
      name: "DTS-HD MA"
    }, {
      pattern: /dts-?x|dtsx|dts:x/i,
      name: "DTS:X"
    }, {
      pattern: /atmos|dolby\.?atmos/i,
      name: "Dolby Atmos"
    }, {
      pattern: /\.eac3\.|\.ec3\.|dd\+|ddplus|e-ac-?3/i,
      name: "EAC3/DD+"
    }];
    const _0x4aa6e = [{
      pattern: /\.mkv$/i,
      name: "MKV容器"
    }, {
      pattern: /\.ts$/i,
      name: "TS容器"
    }];
    for (const {
      pattern: _0x496e4f,
      name: _0xc678d3
    } of _0x305772) {
      if (_0x496e4f.test(_0x787da6)) {
        return {
          needsMpv: true,
          reason: "视频编码: " + _0xc678d3
        };
      }
    }
    for (const {
      pattern: _0x5252d0,
      name: _0x4403bd
    } of _0x57d456) {
      if (_0x5252d0.test(_0x787da6)) {
        return {
          needsMpv: true,
          reason: "音频编码: " + _0x4403bd
        };
      }
    }
    for (const {
      pattern: _0x4ce373,
      name: _0x219879
    } of _0x4aa6e) {
      if (_0x4ce373.test(_0x787da6)) {
        return {
          needsMpv: true,
          reason: "容器格式: " + _0x219879
        };
      }
    }
    return {
      needsMpv: false,
      reason: ""
    };
  }
  async function _0x43f3a2(_0x3871b8, _0x4e75ea, _0x5d1b50 = {}) {
    const _0xcd61ea = _0x5d1b50.cloudType || _0xe91c25;
    const _0x3cb298 = _0x5d1b50.cfg || _0xe39089()[_0xcd61ea];
    const _0x437ea3 = _0xcd61ea === "local";
    const _0x51f827 = String(_0x5d1b50._tmdbSourceKey || _0x5d1b50.sourceKey || "");
    const _0x225919 = String(_0x5d1b50.accountSourceKey || (!_0x437ea3 ? _0x51f827 : "") || "");
    const _0x5f1ebd = String(_0x5d1b50.storageRootKey || _0x5d1b50._diskKey || (_0x437ea3 ? _0x51f827 : "") || "");
    const _0x2a79ef = (_0x437ea3 ? _0x5f1ebd : _0x225919) || String(typeof window.cbGetCloudSourceKey === "function" && _0x3cb298 ? window.cbGetCloudSourceKey(_0xcd61ea, _0x3cb298, null) : "");
    const _0x4416c3 = _0x437ea3 ? "" : _0x225919 || _0x2a79ef;
    const _0x1a6a34 = function () {
      try {
        return {
          cloudType: _0xcd61ea || null,
          path: window.cbCurrentPath || null
        };
      } catch (_0x43a20f) {
        return {
          cloudType: _0xcd61ea || null,
          path: null
        };
      }
    }();
    const _0x47d885 = function (_0x139810, _0x3cd581) {
      if (!Array.isArray(_0x139810) || !_0x2a79ef) {
        return null;
      }
      return _0x139810.find(function (_0x461eae) {
        return _0x461eae && _0x461eae.path === _0x3cd581 && String(_0x461eae._tmdbSourceKey || _0x461eae.sourceKey || "") === _0x2a79ef;
      }) || null;
    };
    let _0x268ce8 = Object.prototype.hasOwnProperty.call(_0x5d1b50, "authToken") ? _0x5d1b50.authToken : window.cloudAuthToken;
    const _0x5d0e6a = Number.isFinite(_0x5d1b50.startTime) ? Math.max(0, _0x5d1b50.startTime) : _0x5d1b50.startTime === undefined && typeof window.pwLookupFileResume === "function" ? window.pwLookupFileResume({
      cloudType: _0xcd61ea,
      path: _0x3871b8,
      sourceKey: _0x2a79ef,
      accountSourceKey: _0x4416c3,
      storageRootKey: _0x5f1ebd
    }) : 0;
    if (!_0x3cb298 || !_0x3cb298.url) {
      window._showToast("请先连接云盘", "⚠️");
      return;
    }
    const _0x3614ca = String(typeof window.cbGetCloudSourceKey === "function" ? window.cbGetCloudSourceKey(_0xcd61ea, _0x3cb298, null) : "");
    if (!_0x437ea3 && _0x225919 && (!_0x3614ca || _0x225919 !== _0x3614ca)) {
      window._showToast("该资源属于另一云盘配置，请切回对应账户后播放", "⚠️");
      return;
    }
    try {
      if (typeof window._pwRecordMpvLaunchOrigin === "function") {
        window._pwRecordMpvLaunchOrigin();
      }
    } catch (_0x46676c) {}
    window._showToast("获取播放地址...", "⏳");
    try {
      const _0x5070f8 = _0x3871b8.substring(0, _0x3871b8.lastIndexOf("/")) || "/";
      const _0x55db17 = _0x3871b8.split("/").pop();
      const _0x51c4dd = _0x4e75ea || window.cbCurrentHero && window.cbCurrentHero.title || _0x55db17 || "Cloud Video";
      let _0x550ea0 = [{
        name: _0x55db17,
        path: _0x3871b8
      }];
      let _0x1b4dd6 = 0;
      let _0x20efd2 = null;
      let _0x593037 = false;
      let _0x4a556d = false;
      if (window.ipcRenderer && window.ipcRenderer.invoke) {
        try {
          _0x20efd2 = await window._mpvGetInfoSafe();
          _0x593037 = window._selectedEngineCanAttemptStart(_0x20efd2);
        } catch (_0x1fcaad) {
          console.warn("[CloudDrive] MPV检测出错:", _0x1fcaad.message);
          _0x593037 = false;
        }
      }
      if (_0x593037) {
        let _0x509761 = "load_first";
        if (_0x509761 === "open_first") {
          try {
            const _0x5c47d2 = await window.ipcRenderer.invoke("mpv-open-loading", {
              title: _0x51c4dd
            });
            if (_0x5c47d2 && _0x5c47d2.success) {
              _0x4a556d = true;
              console.log("[CloudPlay]", JSON.stringify({
                event: "prewarm-start"
              }));
            }
          } catch (_0x139d29) {
            console.warn("[CloudDrive] MPV预热失败，继续常规流程:", _0x139d29.message);
          }
        }
      }
      const _0x51db37 = !!window.PolarisStrm && !!window.PolarisStrm.isPointer(_0x3871b8);
      let _0xd7bd7c = _0x5d1b50.strmResolution || null;
      let _0x116f79 = null;
      let _0x30c46c = "";
      const _0x3d5908 = Date.now();
      try {
        if (_0x51db37) {
          if (!_0xd7bd7c) {
            if (!window.PolarisStrm || typeof window.PolarisStrm.resolve !== "function") {
              throw new Error("STRM 统一解析器尚未就绪");
            }
            _0xd7bd7c = await window.PolarisStrm.resolve({
              pointerPath: _0x3871b8,
              sourceType: _0xcd61ea,
              cfg: _0x3cb298,
              sourceKey: _0x2a79ef
            });
          }
          if (!_0xd7bd7c || !_0xd7bd7c.target || !_0xd7bd7c.target.playUrl) {
            throw new Error("STRM 未返回有效播放地址");
          }
          const _0x3c6a3 = [];
          if (_0x268ce8) {
            _0x3c6a3.push("Authorization: " + _0x268ce8);
          } else if (_0x3cb298 && _0x3cb298.username && _0x3cb298.password) {
            const _0x5eebd5 = btoa(unescape(encodeURIComponent(_0x3cb298.username + ":" + _0x3cb298.password)));
            _0x3c6a3.push("Authorization: Basic " + _0x5eebd5);
          }
          _0x116f79 = {
            url: _0xd7bd7c.target.playUrl,
            sourceUrl: _0x3871b8,
            httpHeaders: Array.isArray(_0xd7bd7c.target.httpHeaders) ? _0xd7bd7c.target.httpHeaders.slice() : [],
            sourceHttpHeaders: _0x3c6a3,
            authResolved: true,
            phase: "strm-unified"
          };
        } else {
          const _0x3b80d8 = typeof _0x4e39ac === "function" ? _0x4e39ac : _0x13fa4c;
          _0x116f79 = _0x3b80d8 ? await _0x3b80d8(_0xcd61ea, _0x3cb298, _0x3871b8, {
            authToken: _0x268ce8 || null,
            allowLogin: true,
            mode: "quickThenDeep"
          }) : null;
        }
        console.log("[CloudPlay]", JSON.stringify({
          event: "resolve-done",
          elapsed: Date.now() - _0x3d5908,
          phase: _0x116f79 && _0x116f79.phase ? _0x116f79.phase : ""
        }));
      } catch (_0x24512e) {
        _0x30c46c = _0x24512e && _0x24512e.message ? String(_0x24512e.message) : _0x51db37 ? "STRM 未返回可播放地址" : "无法获取播放地址";
        console.warn("[CloudDrive] 解析播放地址失败:", _0x24512e.message);
        console.log("[CloudPlay]", JSON.stringify({
          event: "resolve-done",
          elapsed: Date.now() - _0x3d5908,
          phase: "failed",
          error: _0x24512e && _0x24512e.message ? _0x24512e.message : ""
        }));
      }
      let _0x4d1244 = _0x116f79 && _0x116f79.url ? _0x116f79.url : "";
      let _0x3e597a = _0x116f79 && _0x116f79.sourceUrl ? _0x116f79.sourceUrl : _0x4d1244;
      if (!_0x4d1244) {
        if (_0x4a556d && window.ipcRenderer && window.ipcRenderer.invoke) {
          try {
            await window.ipcRenderer.invoke("mpv-close");
          } catch (_0x210908) {}
        }
        window._showToast(_0x30c46c || "无法获取播放地址", "❌");
        return;
      }
      if (_0x116f79 && _0x116f79.authToken) {
        _0x268ce8 = _0x116f79.authToken;
        window.cloudAuthToken = _0x116f79.authToken;
      }
      const _0xfeff90 = window._cloudPlaySessionId = (window._cloudPlaySessionId || 0) + 1;
      const _0x55fdd3 = function (_0x5306d3) {
        const _0x4903f7 = (_0x5306d3 || "").startsWith("/") ? _0x5306d3 : "/" + (_0x5306d3 || "");
        return _0x3cb298.url + _0x593d8c(_0x4903f7);
      };
      const _0x56a224 = function (_0x2697cc, _0x4796f7) {
        return window._pwBuildSidecarSubtitleInfos({
          name: _0x2697cc && _0x2697cc.name || _0x55db17 || "",
          path: _0x2697cc && _0x2697cc.path
        }, _0x4796f7, function (_0x2dad6b) {
          return _0x55fdd3(_0x2dad6b.path);
        });
      };
      const _0x5a83d5 = function (_0x113f7a, _0x576139) {
        return (Array.isArray(_0x113f7a) ? _0x113f7a : []).map(function (_0x1fd5ed) {
          if (!_0x1fd5ed) {
            return _0x1fd5ed;
          }
          _0x1fd5ed.cloudSubtitleInfos = _0x56a224(_0x1fd5ed, _0x576139);
          return _0x1fd5ed;
        });
      };
      const _0x3e51c4 = async function (_0x3ea310) {
        const _0x430c71 = Array.isArray(_0x3ea310) ? _0x3ea310 : [];
        if (!_0x430c71.length || !playlistHttpHeaders.length) {
          return _0x430c71;
        }
        if (!_0x3cb298 || !_0x3cb298.url || !window.PolarisStrm || typeof window.PolarisStrm.proxySourceUrl !== "function") {
          return [];
        }
        const _0x16f47e = [];
        for (const _0x7c37c4 of _0x430c71) {
          if (!_0x7c37c4 || !_0x7c37c4.url) {
            continue;
          }
          try {
            const _0x8dc263 = await window.PolarisStrm.proxySourceUrl(_0x7c37c4.url, playlistHttpHeaders, _0x3cb298.url);
            _0x16f47e.push(Object.assign({}, _0x7c37c4, {
              url: _0x8dc263,
              sourceUrl: _0x7c37c4.url
            }));
          } catch (_0x478900) {}
        }
        return _0x16f47e;
      };
      const _0x1fdc70 = async function (_0x25f734) {
        if (!window._isMpvPlaying) {
          return;
        }
        if (window._cloudPlaySessionId !== _0xfeff90) {
          return;
        }
        const _0x2fdeb8 = await _0x3e51c4(_0x56a224({
          name: _0x55db17,
          path: _0x3871b8
        }, _0x25f734));
        if (!_0x2fdeb8.length) {
          return;
        }
        if (window._cloudPlaySessionId !== _0xfeff90) {
          return;
        }
        console.log("[CloudDrive] 发现", _0x2fdeb8.length, "个匹配字幕文件");
        try {
          await window.ipcRenderer.invoke("mpv-inject-subtitles", {
            subtitleFile: _0x2fdeb8[0].url,
            subtitleInfos: _0x2fdeb8
          });
        } catch (_0x318c95) {
          console.warn("[CloudDrive] 同目录字幕注入失败:", _0x318c95 && _0x318c95.message || _0x318c95);
        }
      };
      const _0x27d047 = (async () => {
        try {
          const _0xf3e43c = typeof _0x21c9e3 === "function" ? await _0x21c9e3(_0xcd61ea, _0x3cb298, _0x5070f8, {
            authToken: _0x268ce8 || null,
            timeoutMs: 45000,
            retries: 1,
            perPage: 500
          }) : [];
          let _0xf466b7 = typeof _0x1e2a68 === "function" ? _0x1e2a68(_0xf3e43c) : _0xf3e43c;
          _0xf466b7.sort((_0x408a66, _0x410c66) => _0x408a66.name.localeCompare(_0x410c66.name, "zh-CN", {
            numeric: true
          }));
          if (_0xf466b7.length === 0) {
            return {
              files: _0x5a83d5([{
                name: _0x55db17,
                path: _0x3871b8
              }], _0xf3e43c),
              index: 0,
              allFiles: _0xf3e43c
            };
          }
          _0xf466b7 = _0x5a83d5(_0xf466b7, _0xf3e43c);
          let _0x17d72c = _0xf466b7.findIndex(_0x270156 => _0x270156.path === _0x3871b8 || _0x270156.name === _0x55db17);
          if (_0x17d72c < 0) {
            _0x17d72c = 0;
          }
          return {
            files: _0xf466b7,
            index: _0x17d72c,
            allFiles: _0xf3e43c
          };
        } catch (_0x616eb8) {
          console.warn("[CloudDrive] 获取文件夹列表失败，只播放当前文件:", _0x616eb8.message);
          return {
            files: [{
              name: _0x55db17,
              path: _0x3871b8
            }],
            index: 0,
            allFiles: []
          };
        }
      })();
      try {
        var _0x4727b1 = window._cbScrapedVideos;
        if (Array.isArray(_0x4727b1) && _0x4727b1.length > 0 && Array.isArray(_0x550ea0)) {
          _0x550ea0.forEach(function (_0x48d28b) {
            if (!_0x48d28b || !_0x48d28b.path) {
              return;
            }
            var _0x1641eb = _0x47d885(_0x4727b1, _0x48d28b.path);
            if (_0x1641eb) {
              if (_0x1641eb.poster && !_0x48d28b.poster) {
                _0x48d28b.poster = _0x1641eb.poster;
              }
              if (_0x1641eb.episodeStill && !_0x48d28b.episodeStill) {
                _0x48d28b.episodeStill = _0x1641eb.episodeStill;
              }
              if (_0x1641eb.seasonPoster && !_0x48d28b.seasonPoster) {
                _0x48d28b.seasonPoster = _0x1641eb.seasonPoster;
              }
              if ((_0x1641eb.episodeOverview || _0x1641eb.overview || _0x1641eb.desc) && !_0x48d28b.episodeOverview) {
                _0x48d28b.episodeOverview = _0x1641eb.episodeOverview || _0x1641eb.overview || _0x1641eb.desc || "";
              }
              if ((_0x1641eb.airDate || _0x1641eb.releaseDate || _0x1641eb.firstAirDate) && !_0x48d28b.airDate) {
                _0x48d28b.airDate = _0x1641eb.airDate || _0x1641eb.releaseDate || _0x1641eb.firstAirDate || "";
              }
              if ((_0x1641eb.runtime || _0x1641eb.durationMinutes) && !_0x48d28b.runtime) {
                _0x48d28b.runtime = _0x1641eb.runtime || _0x1641eb.durationMinutes || 0;
              }
              if ((_0x1641eb.episodeNumber || _0x1641eb.episode) && !_0x48d28b.episodeNumber) {
                _0x48d28b.episodeNumber = _0x1641eb.episodeNumber || _0x1641eb.episode;
              }
            }
          });
        }
      } catch (_0x4cb890) {}
      window._cloudFolderPlaylist = {
        folderPath: _0x5070f8,
        files: _0x550ea0,
        currentIndex: _0x1b4dd6,
        cloudType: _0xcd61ea,
        sourceKey: _0x2a79ef,
        accountSourceKey: _0x4416c3,
        storageRootKey: _0x5f1ebd
      };
      const _0x552bd3 = {
        id: "cloud_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9),
        name: _0x51c4dd,
        url: _0x3e597a,
        source: "cloud",
        cloudPath: _0x3871b8,
        cloudType: _0xcd61ea,
        sourceKey: _0x2a79ef,
        _tmdbSourceKey: _0x2a79ef,
        accountSourceKey: _0x4416c3,
        storageRootKey: _0x5f1ebd,
        cloudFolderIndex: _0x1b4dd6,
        subFile: null,
        hasSub: false
      };
      const _0x4ea0e1 = _0x4e75ea || _0x3871b8.split("/").pop() || "";
      const {
        needsMpv: _0x381e21,
        reason: _0x5e9775
      } = _0xbd9578(_0x4ea0e1);
      const _0x39d25b = _0x381e21 ? _0x5e9775 : "云盘视频优先MPV";
      if (window.ipcRenderer && window.ipcRenderer.invoke && _0x593037) {
        try {
          console.log("[CloudDrive] ★ 云盘视频使用MPV播放:", _0x39d25b);
          window._showToast("使用MPV播放 (" + _0x39d25b + ")", "🎬");
          const _0x322c54 = Array.isArray(_0x116f79 && _0x116f79.httpHeaders) ? [..._0x116f79.httpHeaders] : [];
          if (_0x322c54.length === 0 && (!_0x116f79 || _0x116f79.authResolved !== true)) {
            if (_0x268ce8) {
              _0x322c54.push("Authorization: " + _0x268ce8);
            } else if (_0x3cb298 && _0x3cb298.username && _0x3cb298.password) {
              const _0x5131a7 = btoa(unescape(encodeURIComponent(_0x3cb298.username + ":" + _0x3cb298.password)));
              _0x322c54.push("Authorization: Basic " + _0x5131a7);
              console.log("[CloudDrive] WebDAV模式，使用Basic Auth");
            }
          }
          if (_0x322c54.length > 0 && _0x3cb298 && _0x3cb298.url) {
            try {
              if (new URL(_0x4d1244).origin !== new URL(_0x3cb298.url).origin) {
                _0x322c54.length = 0;
              }
            } catch (_0x351e52) {}
          }
          const _0x1011dd = Array.isArray(_0x116f79 && _0x116f79.sourceHttpHeaders) ? [..._0x116f79.sourceHttpHeaders] : [..._0x322c54];
          const _0xcde2a6 = {
            title: _0x552bd3.name,
            httpHeaders: _0x322c54
          };
          if (_0x5d0e6a > 0) {
            _0xcde2a6.startTime = _0x5d0e6a;
          }
          if (/\.iso(\?|$)/i.test(_0x3871b8) || _0xd7bd7c && _0xd7bd7c.target && _0xd7bd7c.target.mediaKind === "disc") {
            _0xcde2a6.discImage = "iso";
          }
          if (_0x4a556d) {
            try {
              await window.ipcRenderer.invoke("mpv-close");
            } catch (_0xaca787) {}
          }
          const _0x144dee = Date.now();
          try {
            if (window.polarisPrepareMpvLaunch) {
              await window.polarisPrepareMpvLaunch("mpv_pro_effects");
            }
          } catch (_0x2fc20b) {}
          if (window._isMpvPlaying && window.MpvController && typeof window.MpvController.isActive === "function" && window.MpvController.isActive()) {
            window.MpvController.deactivate();
          }
          try {
            const _0x3b4798 = window.PolarisEmbySessionLifecycle;
            if (_0x3b4798 && typeof _0x3b4798.stopCurrent === "function") {
              Promise.resolve(_0x3b4798.stopCurrent("cloud-play-handoff")).catch(function () {});
            }
          } catch (_0x2cb475) {}
          window._mpvPlayGen = (window._mpvPlayGen || 0) + 1;
          const _0xc0e11b = window._mpvPlayGen;
          const _0x20fbee = window._mpvCloseGen || 0;
          const _0x305a2b = await window.ipcRenderer.invoke("mpv-start", _0x4d1244, _0xcde2a6);
          if ((window._mpvPlayGen || 0) !== _0xc0e11b || (window._mpvCloseGen || 0) !== _0x20fbee || _0x305a2b && _0x305a2b.reason === "superseded") {
            console.warn("[CloudDrive] ⚠ 陈旧 mpv-start 结果(期间已发起新播放/已关闭), 已拦截尾部");
            return;
          }
          if (_0x305a2b && _0x305a2b.success) {
            console.log("[CloudPlay]", JSON.stringify({
              event: "playback-start",
              totalElapsed: Date.now() - _0x3d5908
            }));
            window._playerState.playlist.push(_0x552bd3);
            window._playerState.currentId = _0x552bd3.id;
            window._renderPlaylist();
            window.currentVideoFilename = _0x552bd3.name;
            window.currentVideoTitle = _0x552bd3.name;
            window._isMpvPlaying = true;
            if (window.DynamicIsland && window.DynamicIsland.updateState) {
              window.DynamicIsland.updateState(true, _0x552bd3.name, "MPV Player", _0x552bd3.name);
            }
            if (window.pwAddToCloudHistory) {
              window.pwAddToCloudHistory({
                title: _0x552bd3.name,
                cloudPath: _0x3871b8,
                cloudType: _0xcd61ea,
                sourceKey: _0x2a79ef,
                accountSourceKey: _0x4416c3,
                storageRootKey: _0x5f1ebd,
                videoUrl: _0x3e597a,
                progress: 0,
                duration: 0,
                currentTime: 0,
                cloudFolderIndex: _0x1b4dd6,
                cloudFolderPath: _0x5070f8,
                updatedAt: Date.now()
              });
            }
            const _0x40ff9f = document.querySelector(".nav-item[data-panel=\"playlist\"]");
            if (_0x40ff9f) {
              _0x40ff9f.click();
            }
            window._mpvVideoPath = _0x3e597a;
            window._cloudAuthHeaders = _0x1011dd.length > 0 ? _0x1011dd.slice() : null;
            window._cloudVideoInfo = {
              path: _0x3871b8,
              name: _0x4e75ea || _0x3871b8.split("/").pop() || "Cloud Video",
              cloudType: _0xcd61ea,
              sourceKey: _0x2a79ef,
              _tmdbSourceKey: _0x2a79ef,
              accountSourceKey: _0x4416c3,
              storageRootKey: _0x5f1ebd,
              isCloud: true,
              _lastBrowseSnapshot: _0x1a6a34
            };
            const _0x23f2f7 = _0x550ea0.map((_0x315e5f, _0x2ed48d) => ({
              url: _0x51db37 && _0x315e5f.path === _0x3871b8 ? _0x4d1244 : _0x3cb298.url + _0x593d8c(_0x315e5f.path),
              title: _0x315e5f.name,
              index: _0x2ed48d,
              cloudPath: _0x315e5f.path,
              sourceKey: _0x2a79ef,
              _tmdbSourceKey: _0x2a79ef,
              accountSourceKey: _0x4416c3,
              storageRootKey: _0x5f1ebd,
              cloudSubtitleInfos: Array.isArray(_0x315e5f.cloudSubtitleInfos) ? _0x315e5f.cloudSubtitleInfos : [],
              poster: _0x315e5f.poster || _0x315e5f.thumbUrl || _0x315e5f.thumb || "",
              episodeStill: _0x315e5f.episodeStill || null,
              backdrop: _0x315e5f.backdrop || null,
              seasonPoster: _0x315e5f.seasonPoster || null,
              tmdbStillPath: _0x315e5f.tmdbStillPath || null,
              overview: _0x315e5f.episodeOverview || _0x315e5f.overview || _0x315e5f.desc || "",
              airDate: _0x315e5f.airDate || _0x315e5f.releaseDate || _0x315e5f.firstAirDate || "",
              runtime: Number(_0x315e5f.runtime || _0x315e5f.durationMinutes || 0) || 0,
              episodeNumber: _0x315e5f.episodeNumber || _0x315e5f.episode || _0x2ed48d + 1
            }));
            const _0x1882fb = {
              playlist: _0x23f2f7,
              currentIndex: _0x1b4dd6,
              isEpisode: _0x23f2f7.length > 1,
              seriesTitle: _0x23f2f7.length > 1 ? _0x5070f8.split("/").filter(_0x57b5c9 => _0x57b5c9).pop() || "云盘视频" : _0x552bd3.name,
              seasonNumber: 0,
              httpHeaders: _0x1011dd,
              logoUrl: "",
              cloudType: _0xcd61ea,
              sourceKey: _0x2a79ef,
              accountSourceKey: _0x4416c3,
              storageRootKey: _0x5f1ebd,
              tmdbId: _0x5d1b50._tmdbId || undefined,
              contentId: _0x5d1b50._contentId || undefined,
              mediaType: _0x5d1b50._mediaType || undefined
            };
            window._currentEpisodeInfo = {
              isEpisode: _0x1882fb.isEpisode,
              playlistInfo: _0x1882fb,
              seriesTitle: _0x1882fb.seriesTitle,
              episodeIndex: _0x1b4dd6,
              totalEpisodes: Math.max(1, _0x23f2f7.length)
            };
            window._mpvVideoSource = _0x5d1b50._libraryWall ? "lib-cloud-mpv" : "cloud-mpv";
            try {
              if (window.__openlistEnsureBasicAuthOnPlaylistInfo) {
                window.__openlistEnsureBasicAuthOnPlaylistInfo(_0x1882fb);
              }
            } catch (_0x2a43ed) {}
            if (window.polarisPushMpvPlaylistInfo) {
              await window.polarisPushMpvPlaylistInfo(_0x1882fb);
            } else {
              await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x1882fb) : _0x1882fb);
            }
            _0x27d047.then(async _0xa1247 => {
              try {
                if (window._cloudPlaySessionId !== _0xfeff90) {
                  return;
                }
                await _0x1fdc70(_0xa1247 && _0xa1247.allFiles);
                if (window._cloudPlaySessionId !== _0xfeff90) {
                  return;
                }
                if (!_0xa1247 || !Array.isArray(_0xa1247.files) || _0xa1247.files.length <= 1) {
                  return;
                }
                _0x550ea0 = _0xa1247.files;
                _0x1b4dd6 = typeof _0xa1247.index === "number" ? _0xa1247.index : 0;
                try {
                  var _0x4e369b = window._cbScrapedVideos;
                  if (Array.isArray(_0x4e369b) && _0x4e369b.length > 0 && Array.isArray(_0x550ea0)) {
                    _0x550ea0.forEach(function (_0x29010d) {
                      if (!_0x29010d || !_0x29010d.path) {
                        return;
                      }
                      var _0x411491 = _0x47d885(_0x4e369b, _0x29010d.path);
                      if (_0x411491) {
                        if (_0x411491.poster && !_0x29010d.poster) {
                          _0x29010d.poster = _0x411491.poster;
                        }
                        if (_0x411491.episodeStill && !_0x29010d.episodeStill) {
                          _0x29010d.episodeStill = _0x411491.episodeStill;
                        }
                        if (_0x411491.seasonPoster && !_0x29010d.seasonPoster) {
                          _0x29010d.seasonPoster = _0x411491.seasonPoster;
                        }
                        if ((_0x411491.episodeOverview || _0x411491.overview || _0x411491.desc) && !_0x29010d.episodeOverview) {
                          _0x29010d.episodeOverview = _0x411491.episodeOverview || _0x411491.overview || _0x411491.desc || "";
                        }
                        if ((_0x411491.airDate || _0x411491.releaseDate || _0x411491.firstAirDate) && !_0x29010d.airDate) {
                          _0x29010d.airDate = _0x411491.airDate || _0x411491.releaseDate || _0x411491.firstAirDate || "";
                        }
                        if ((_0x411491.runtime || _0x411491.durationMinutes) && !_0x29010d.runtime) {
                          _0x29010d.runtime = _0x411491.runtime || _0x411491.durationMinutes || 0;
                        }
                        if ((_0x411491.episodeNumber || _0x411491.episode) && !_0x29010d.episodeNumber) {
                          _0x29010d.episodeNumber = _0x411491.episodeNumber || _0x411491.episode;
                        }
                      }
                    });
                  }
                } catch (_0x1f6c16) {}
                window._cloudFolderPlaylist = {
                  folderPath: _0x5070f8,
                  files: _0x550ea0,
                  currentIndex: _0x1b4dd6,
                  cloudType: _0xcd61ea,
                  sourceKey: _0x2a79ef,
                  accountSourceKey: _0x4416c3,
                  storageRootKey: _0x5f1ebd
                };
                const _0x2f4ef9 = _0x550ea0.map((_0x50e7a7, _0x49570c) => ({
                  url: _0x51db37 && _0x50e7a7.path === _0x3871b8 ? _0x4d1244 : _0x3cb298.url + _0x593d8c(_0x50e7a7.path),
                  title: _0x50e7a7.name,
                  index: _0x49570c,
                  cloudPath: _0x50e7a7.path,
                  sourceKey: _0x2a79ef,
                  _tmdbSourceKey: _0x2a79ef,
                  accountSourceKey: _0x4416c3,
                  storageRootKey: _0x5f1ebd,
                  cloudSubtitleInfos: Array.isArray(_0x50e7a7.cloudSubtitleInfos) ? _0x50e7a7.cloudSubtitleInfos : [],
                  poster: _0x50e7a7.poster || _0x50e7a7.thumbUrl || _0x50e7a7.thumb || "",
                  episodeStill: _0x50e7a7.episodeStill || null,
                  backdrop: _0x50e7a7.backdrop || null,
                  seasonPoster: _0x50e7a7.seasonPoster || null,
                  tmdbStillPath: _0x50e7a7.tmdbStillPath || null,
                  overview: _0x50e7a7.episodeOverview || _0x50e7a7.overview || _0x50e7a7.desc || "",
                  airDate: _0x50e7a7.airDate || _0x50e7a7.releaseDate || _0x50e7a7.firstAirDate || "",
                  runtime: Number(_0x50e7a7.runtime || _0x50e7a7.durationMinutes || 0) || 0,
                  episodeNumber: _0x50e7a7.episodeNumber || _0x50e7a7.episode || _0x49570c + 1
                }));
                const _0x104fad = /S\d{1,2}E\d{1,2}|第\d+[集话話期]|\bEP\d{1,4}\b|[\[\(【]\s*\d{1,4}\s*[\]\)】]/i;
                const _0x389b2c = _0x550ea0.filter(_0x44e971 => _0x104fad.test(_0x44e971.name)).length;
                const _0x2cbed5 = _0x550ea0.length >= 2;
                const _0x891fd6 = {
                  playlist: _0x2f4ef9,
                  currentIndex: _0x1b4dd6,
                  isEpisode: _0x2cbed5,
                  seriesTitle: _0x5070f8.split("/").filter(_0x420ef2 => _0x420ef2).pop() || "云盘视频",
                  seasonNumber: 0,
                  httpHeaders: _0x1011dd,
                  logoUrl: "",
                  cloudType: _0xcd61ea,
                  sourceKey: _0x2a79ef,
                  accountSourceKey: _0x4416c3,
                  storageRootKey: _0x5f1ebd,
                  tmdbId: _0x5d1b50._tmdbId || undefined,
                  contentId: _0x5d1b50._contentId || undefined,
                  mediaType: _0x5d1b50._mediaType || undefined
                };
                window._currentEpisodeInfo = {
                  isEpisode: _0x2cbed5,
                  playlistInfo: _0x891fd6,
                  seriesTitle: _0x891fd6.seriesTitle,
                  episodeIndex: _0x1b4dd6,
                  totalEpisodes: _0x2f4ef9.length
                };
                window._mpvVideoSource = _0x5d1b50._libraryWall ? "lib-cloud-mpv" : "cloud-mpv";
                try {
                  if (window.__openlistEnsureBasicAuthOnPlaylistInfo) {
                    window.__openlistEnsureBasicAuthOnPlaylistInfo(_0x891fd6);
                  }
                } catch (_0xf19b55) {}
                if (window.polarisPushMpvPlaylistInfo) {
                  await window.polarisPushMpvPlaylistInfo(_0x891fd6);
                } else {
                  await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x891fd6) : _0x891fd6);
                }
                console.log("[CloudDrive] MPV后台补齐播放列表:", _0x2f4ef9.length, "个文件");
                try {
                  if (window._kopPrefetchRebuild) {
                    window._kopPrefetchRebuild(_0x891fd6, _0x1b4dd6);
                  }
                } catch (_0x538596) {}
                (async function _0xc21cf5() {
                  try {
                    if (!_0x5d1b50._tmdbId || typeof window._pwAssignEpisodeStillsViaTmdb !== "function" || !Array.isArray(_0x550ea0)) {
                      return;
                    }
                    await window._pwAssignEpisodeStillsViaTmdb(_0x550ea0, _0x5d1b50._tmdbId);
                    if (window._cloudPlaySessionId !== _0xfeff90) {
                      return;
                    }
                    if (!window._cloudFolderPlaylist || window._cloudFolderPlaylist.folderPath !== _0x5070f8 || window._cloudFolderPlaylist.sourceKey !== _0x2a79ef) {
                      return;
                    }
                    if (!_0x550ea0.some(function (_0x22616a) {
                      return _0x22616a && _0x22616a.episodeStill;
                    })) {
                      return;
                    }
                    const _0x959da5 = _0x550ea0.map((_0x3d72c7, _0x7d74fb) => ({
                      url: _0x51db37 && _0x3d72c7.path === _0x3871b8 ? _0x4d1244 : _0x3cb298.url + _0x593d8c(_0x3d72c7.path),
                      title: _0x3d72c7.name,
                      index: _0x7d74fb,
                      cloudPath: _0x3d72c7.path,
                      sourceKey: _0x2a79ef,
                      _tmdbSourceKey: _0x2a79ef,
                      cloudSubtitleInfos: Array.isArray(_0x3d72c7.cloudSubtitleInfos) ? _0x3d72c7.cloudSubtitleInfos : [],
                      poster: _0x3d72c7.poster || _0x3d72c7.thumbUrl || _0x3d72c7.thumb || "",
                      episodeStill: _0x3d72c7.episodeStill || null,
                      backdrop: _0x3d72c7.backdrop || null,
                      seasonPoster: _0x3d72c7.seasonPoster || null,
                      tmdbStillPath: _0x3d72c7.tmdbStillPath || null,
                      overview: _0x3d72c7.episodeOverview || _0x3d72c7.overview || _0x3d72c7.desc || "",
                      airDate: _0x3d72c7.airDate || _0x3d72c7.releaseDate || _0x3d72c7.firstAirDate || "",
                      runtime: Number(_0x3d72c7.runtime || _0x3d72c7.durationMinutes || 0) || 0,
                      episodeNumber: _0x3d72c7.episodeNumber || _0x3d72c7.episode || _0x7d74fb + 1
                    }));
                    const _0x5f599d = {
                      ..._0x891fd6,
                      playlist: _0x959da5
                    };
                    if (window._cloudFolderPlaylist && typeof window._cloudFolderPlaylist.currentIndex === "number") {
                      _0x5f599d.currentIndex = window._cloudFolderPlaylist.currentIndex;
                    }
                    if (window.polarisPushMpvPlaylistInfo) {
                      await window.polarisPushMpvPlaylistInfo(_0x5f599d);
                    } else {
                      await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x5f599d) : _0x5f599d);
                    }
                    console.log("[CloudDrive] TMDB 剧照已后台补齐并重推");
                  } catch (_0x233848) {}
                })();
                (async function _0x1827ca() {
                  try {
                    if (!_0x550ea0 || _0x550ea0.length <= 1) {
                      return;
                    }
                    if (typeof fetchTMDBPoster !== "function" || typeof getTmdbApiKey !== "function") {
                      return;
                    }
                    const _0x4c4173 = getTmdbApiKey();
                    if (!_0x4c4173) {
                      return;
                    }
                    const _0x3921a0 = _0x5070f8;
                    const _0x1f68fa = _0x3cb298;
                    const _0x2184af = function () {
                      return window._cloudPlaySessionId === _0xfeff90 && window._cloudFolderPlaylist && window._cloudFolderPlaylist.folderPath === _0x3921a0 && window._cloudFolderPlaylist.sourceKey === _0x2a79ef;
                    };
                    let _0x2f72de = 0;
                    const _0xa22d78 = 3;
                    let _0x25e8cb = Date.now();
                    for (let _0x4b78f9 = 0; _0x4b78f9 < _0x550ea0.length; _0x4b78f9++) {
                      if (!_0x2184af()) {
                        console.log("[CloudDrive] TMDB 补齐已过期（用户切换视频），停止");
                        return;
                      }
                      const _0x2eace3 = _0x550ea0[_0x4b78f9];
                      if (!_0x2eace3 || _0x2eace3.poster) {
                        continue;
                      }
                      try {
                        const _0x50f4bc = typeof parseMediaName === "function" ? parseMediaName(_0x2eace3.name, _0x2eace3.path) : null;
                        if (!_0x50f4bc) {
                          continue;
                        }
                        const _0x22dc1c = await fetchTMDBPoster(_0x50f4bc);
                        if (!_0x2184af()) {
                          return;
                        }
                        if (_0x22dc1c) {
                          if (window._cloudFolderPlaylist.files && window._cloudFolderPlaylist.files[_0x4b78f9]) {
                            window._cloudFolderPlaylist.files[_0x4b78f9].poster = _0x22dc1c;
                          }
                          _0x2f72de++;
                        }
                      } catch (_0x49da70) {}
                      if (_0x2f72de > 0 && (_0x2f72de % _0xa22d78 === 0 || Date.now() - _0x25e8cb > 1500)) {
                        if (!_0x2184af()) {
                          return;
                        }
                        _0x25e8cb = Date.now();
                        const _0x118862 = _0x550ea0.map((_0x51abb7, _0x3f8a03) => ({
                          url: _0x51db37 && _0x51abb7.path === _0x3871b8 ? _0x4d1244 : _0x1f68fa.url + _0x593d8c(_0x51abb7.path),
                          title: _0x51abb7.name,
                          index: _0x3f8a03,
                          cloudPath: _0x51abb7.path,
                          sourceKey: _0x2a79ef,
                          _tmdbSourceKey: _0x2a79ef,
                          cloudSubtitleInfos: Array.isArray(_0x51abb7.cloudSubtitleInfos) ? _0x51abb7.cloudSubtitleInfos : [],
                          poster: _0x51abb7.poster || "",
                          episodeStill: _0x51abb7.episodeStill || null,
                          backdrop: _0x51abb7.backdrop || null,
                          seasonPoster: _0x51abb7.seasonPoster || null,
                          tmdbStillPath: _0x51abb7.tmdbStillPath || null,
                          overview: _0x51abb7.episodeOverview || _0x51abb7.overview || _0x51abb7.desc || "",
                          airDate: _0x51abb7.airDate || _0x51abb7.releaseDate || _0x51abb7.firstAirDate || "",
                          runtime: Number(_0x51abb7.runtime || _0x51abb7.durationMinutes || 0) || 0,
                          episodeNumber: _0x51abb7.episodeNumber || _0x51abb7.episode || _0x3f8a03 + 1
                        }));
                        const _0x57b41f = {
                          ..._0x891fd6,
                          playlist: _0x118862
                        };
                        if (window._cloudFolderPlaylist && typeof window._cloudFolderPlaylist.currentIndex === "number") {
                          _0x57b41f.currentIndex = window._cloudFolderPlaylist.currentIndex;
                        }
                        try {
                          _0x57b41f.logoUrl = _0x57b41f.logoUrl || _0x891fd6.logoUrl || "";
                          if (window.polarisPushMpvPlaylistInfo) {
                            await window.polarisPushMpvPlaylistInfo(_0x57b41f);
                          } else {
                            await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x57b41f) : _0x57b41f);
                          }
                          console.log("[CloudDrive] TMDB 海报已补齐并重推:", _0x2f72de, "/", _0x550ea0.length);
                        } catch (_0x2471ea) {}
                      }
                    }
                    if (_0x2f72de > 0 && _0x2184af() && Date.now() - _0x25e8cb > 200) {
                      const _0x272699 = _0x550ea0.map((_0x5619e6, _0x16819b) => ({
                        url: _0x51db37 && _0x5619e6.path === _0x3871b8 ? _0x4d1244 : _0x1f68fa.url + _0x593d8c(_0x5619e6.path),
                        title: _0x5619e6.name,
                        index: _0x16819b,
                        cloudPath: _0x5619e6.path,
                        sourceKey: _0x2a79ef,
                        _tmdbSourceKey: _0x2a79ef,
                        cloudSubtitleInfos: Array.isArray(_0x5619e6.cloudSubtitleInfos) ? _0x5619e6.cloudSubtitleInfos : [],
                        poster: _0x5619e6.poster || "",
                        episodeStill: _0x5619e6.episodeStill || null,
                        backdrop: _0x5619e6.backdrop || null,
                        seasonPoster: _0x5619e6.seasonPoster || null,
                        tmdbStillPath: _0x5619e6.tmdbStillPath || null,
                        overview: _0x5619e6.episodeOverview || _0x5619e6.overview || _0x5619e6.desc || "",
                        airDate: _0x5619e6.airDate || _0x5619e6.releaseDate || _0x5619e6.firstAirDate || "",
                        runtime: Number(_0x5619e6.runtime || _0x5619e6.durationMinutes || 0) || 0,
                        episodeNumber: _0x5619e6.episodeNumber || _0x5619e6.episode || _0x16819b + 1
                      }));
                      const _0x23eba7 = {
                        ..._0x891fd6,
                        playlist: _0x272699
                      };
                      if (window._cloudFolderPlaylist && typeof window._cloudFolderPlaylist.currentIndex === "number") {
                        _0x23eba7.currentIndex = window._cloudFolderPlaylist.currentIndex;
                      }
                      try {
                        _0x23eba7.logoUrl = _0x23eba7.logoUrl || _0x891fd6.logoUrl || "";
                        if (window.polarisPushMpvPlaylistInfo) {
                          await window.polarisPushMpvPlaylistInfo(_0x23eba7);
                        } else {
                          await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x23eba7) : _0x23eba7);
                        }
                        console.log("[CloudDrive] TMDB 海报最终推送完成，共补齐:", _0x2f72de);
                      } catch (_0x484fa1) {}
                    }
                  } catch (_0x1c8db5) {
                    console.warn("[CloudDrive] TMDB 海报补齐异常:", _0x1c8db5.message);
                  }
                })();
              } catch (_0x44c675) {
                console.warn("[CloudDrive] MPV后台补齐播放列表失败:", _0x44c675.message);
              }
            }).catch(() => {});
            if (window.enterMpvModeUi) {
              window.enterMpvModeUi(_0x552bd3.name);
            }
            try {
              if (window.MpvController && typeof window.MpvController.activate === "function") {
                window.MpvController.activate(_0x1882fb);
              }
            } catch (_0x593d52) {
              console.warn("[MPV] CloudDrive activate 失败(非致命):", _0x593d52);
            }
            return;
          } else {
            console.warn("[CloudDrive] MPV启动失败");
            console.log("[CloudPlay]", JSON.stringify({
              event: "mpv-load-failed",
              elapsed: Date.now() - _0x144dee,
              error: _0x305a2b && _0x305a2b.error ? _0x305a2b.error : ""
            }));
            if (_0x4a556d) {
              try {
                await window.ipcRenderer.invoke("mpv-close");
              } catch (_0x5ebf4b) {}
            }
            window._showToast("MPV启动失败", "⚠️");
            return;
          }
        } catch (_0x1c7e0d) {
          console.warn("[CloudDrive] MPV检测出错:", _0x1c7e0d.message);
          if (_0x4a556d) {
            try {
              await window.ipcRenderer.invoke("mpv-close");
            } catch (_0x361492) {}
          }
          return;
        }
      }
      if (!_0x593037) {
        if (_0x4a556d && window.ipcRenderer && window.ipcRenderer.invoke) {
          try {
            await window.ipcRenderer.invoke("mpv-close");
          } catch (_0x139890) {}
        }
        window._showToast("MPV不可用，请先配置MPV播放器", "⚠️");
        return;
      }
      try {
        const _0x24950e = await _0x27d047;
        if (window._cloudPlaySessionId !== _0xfeff90) {
          return;
        }
        if (_0x24950e && Array.isArray(_0x24950e.files) && _0x24950e.files.length > 0) {
          _0x550ea0 = _0x24950e.files;
          _0x1b4dd6 = typeof _0x24950e.index === "number" ? _0x24950e.index : 0;
          try {
            var _0x4727b1 = window._cbScrapedVideos;
            if (Array.isArray(_0x4727b1) && _0x4727b1.length > 0 && Array.isArray(_0x550ea0)) {
              _0x550ea0.forEach(function (_0x5672a6) {
                if (!_0x5672a6 || !_0x5672a6.path) {
                  return;
                }
                var _0x5b344f = _0x47d885(_0x4727b1, _0x5672a6.path);
                if (_0x5b344f) {
                  if (_0x5b344f.poster && !_0x5672a6.poster) {
                    _0x5672a6.poster = _0x5b344f.poster;
                  }
                  if (_0x5b344f.episodeStill && !_0x5672a6.episodeStill) {
                    _0x5672a6.episodeStill = _0x5b344f.episodeStill;
                  }
                  if (_0x5b344f.seasonPoster && !_0x5672a6.seasonPoster) {
                    _0x5672a6.seasonPoster = _0x5b344f.seasonPoster;
                  }
                  if ((_0x5b344f.episodeOverview || _0x5b344f.overview || _0x5b344f.desc) && !_0x5672a6.episodeOverview) {
                    _0x5672a6.episodeOverview = _0x5b344f.episodeOverview || _0x5b344f.overview || _0x5b344f.desc || "";
                  }
                  if ((_0x5b344f.airDate || _0x5b344f.releaseDate || _0x5b344f.firstAirDate) && !_0x5672a6.airDate) {
                    _0x5672a6.airDate = _0x5b344f.airDate || _0x5b344f.releaseDate || _0x5b344f.firstAirDate || "";
                  }
                  if ((_0x5b344f.runtime || _0x5b344f.durationMinutes) && !_0x5672a6.runtime) {
                    _0x5672a6.runtime = _0x5b344f.runtime || _0x5b344f.durationMinutes || 0;
                  }
                  if ((_0x5b344f.episodeNumber || _0x5b344f.episode) && !_0x5672a6.episodeNumber) {
                    _0x5672a6.episodeNumber = _0x5b344f.episodeNumber || _0x5b344f.episode;
                  }
                }
              });
            }
          } catch (_0x258a17) {}
          window._cloudFolderPlaylist = {
            folderPath: _0x5070f8,
            files: _0x550ea0,
            currentIndex: _0x1b4dd6,
            cloudType: _0xcd61ea,
            sourceKey: _0x2a79ef,
            accountSourceKey: _0x4416c3,
            storageRootKey: _0x5f1ebd
          };
        }
      } catch (_0x11199d) {}
      window._currentVideoPath = _0x4d1244;
      window._cloudVideoInfo = {
        path: _0x3871b8,
        name: _0x4e75ea || _0x3871b8.split("/").pop() || "Cloud Video",
        cloudType: _0xcd61ea,
        sourceKey: _0x2a79ef,
        _tmdbSourceKey: _0x2a79ef,
        accountSourceKey: _0x4416c3,
        storageRootKey: _0x5f1ebd,
        isCloud: true,
        _lastBrowseSnapshot: _0x1a6a34
      };
      let _0x39e7c3 = _0x116f79 && Array.isArray(_0x116f79.httpHeaders) ? [..._0x116f79.httpHeaders] : [];
      if (_0x39e7c3.length === 0 && (!_0x116f79 || _0x116f79.authResolved !== true)) {
        if (_0x268ce8) {
          _0x39e7c3 = ["Authorization: " + _0x268ce8];
        } else if (_0x3cb298 && _0x3cb298.username && _0x3cb298.password) {
          const _0x237fdf = btoa(unescape(encodeURIComponent(_0x3cb298.username + ":" + _0x3cb298.password)));
          _0x39e7c3 = ["Authorization: Basic " + _0x237fdf];
        }
      }
      if (_0x39e7c3.length > 0 && _0x3cb298 && _0x3cb298.url) {
        try {
          if (new URL(_0x4d1244).origin !== new URL(_0x3cb298.url).origin) {
            _0x39e7c3.length = 0;
          }
        } catch (_0x11817f) {
          _0x39e7c3.length = 0;
        }
      }
      window._cloudAuthHeaders = _0x39e7c3.length > 0 ? _0x39e7c3 : null;
      if (typeof window.detectCloudSubtitles === "function") {
        const _0x58c644 = window._cloudAuthHeaders ? window._cloudAuthHeaders.map(_0x211e20 => {
          const [_0x184135, ..._0x3457e1] = _0x211e20.split(": ");
          return {
            name: _0x184135,
            value: _0x3457e1.join(": ")
          };
        }) : [];
        setTimeout(() => {
          window.detectCloudSubtitles(_0x4d1244, _0x58c644).catch(() => {});
        }, 1000);
      }
      window._playerState.playlist = window._playerState.playlist.filter(_0x23f76c => _0x23f76c.source !== "cloud");
      const _0x2db74c = {
        id: "cloud_" + Date.now() + "_" + _0x1b4dd6 + "_" + Math.random().toString(36).substr(2, 5),
        name: _0x51c4dd,
        url: _0x4d1244,
        source: "cloud",
        cloudPath: _0x550ea0[_0x1b4dd6].path,
        cloudType: _0xcd61ea,
        sourceKey: _0x2a79ef,
        _tmdbSourceKey: _0x2a79ef,
        cloudFolderIndex: _0x1b4dd6,
        subFile: null,
        hasSub: false
      };
      window._playerState.playlist.push(_0x2db74c);
      window._playerState.currentId = _0x2db74c.id;
      window._renderPlaylist();
      if (typeof window._playItem === "function") {
        window._playItem(_0x2db74c);
      } else {
        window._showToast("MPV不可用，无法播放云盘视频", "⚠️");
        return;
      }
      if (_0x5d0e6a > 0 && _0xb01958) {
        const _0x5e8950 = () => {
          try {
            _0xb01958.currentTime = _0x5d0e6a;
          } catch (_0x345d9d) {}
        };
        if (_0xb01958.readyState >= 1) {
          _0x5e8950();
        } else {
          _0xb01958.addEventListener("loadedmetadata", _0x5e8950, {
            once: true
          });
        }
      }
      window._showToast("正在播放 (" + (_0x1b4dd6 + 1) + "/" + _0x550ea0.length + ")", "▶️");
      const _0x26b356 = document.querySelector(".nav-item[data-panel=\"playlist\"]");
      if (_0x26b356) {
        _0x26b356.click();
      }
    } catch (_0x39ab7c) {
      window._showToast("播放失败: " + (_0x39ab7c.message || "未知错误"), "❌");
    }
  }
  window.cloudPlayFile = _0x43f3a2;
  window.cloudLoadConfig = _0xe39089;
  window.cloudSaveConfig = _0x1af267;
  try {
    var _0xe9d3cd = JSON.parse(localStorage.getItem("cinema_cd2_config") || "{}");
    if (_0xe9d3cd && _0xe9d3cd.type === "cd2" && _0xe9d3cd.baseUrl) {
      _0xe91c25 = "cd2";
    }
  } catch (_0x526923) {}
  const _0x155d61 = !!window._playerState;
  const _0x26f92e = !!window._renderPlaylist;
  const _0x32840a = !!window._playItem;
  console.log("[CloudDrive] 云盘功能已初始化, state:", _0x155d61, "render:", _0x26f92e, "play:", _0x32840a);
  if (!_0x155d61 || !_0x26f92e) {
    setTimeout(() => {
      if (window._showToast) {
        window._showToast("云盘模块加载异常，请刷新页面", "⚠️");
      }
    }, 1000);
  }
})();