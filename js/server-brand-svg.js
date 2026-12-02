/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/server-brand-svg.js
 * 全局导出: svgForServerType, cd2GetAllConfigs, _bGetIcon, pwSwitchPage, pwNavigateTo, cd2ShowConfigDialog, _showToast, libHideCloudCategoryArea, _pwCloseAnchoredMenus, libNavServerCloseDropdown, showMediaLibLogin
 * DOM 锚点: #libNavServerBtn, #libNavServerDropdown, #libNavServerAvatar, #libNavServerName, #libNavServerDot, #libNavServerList, #lnsLogoutConfirmOverlay, #lnsSrvDetailOverlay, #cosOnlineIconOverlay, #libNavUrlToggle, #lnsLogoutCancelBtn, #lnsLogoutOkBtn, #lnsLogoutConfirmDesc
 * 中文文案: CD2 挂载云盘聚合, AList 兼容目录, 标准 WebDAV 协议, 本地磁盘, 本机文件系统, 切换媒体库服务器（, 台媒体库登录已过期，点开可重新登录）, 切换媒体库服务器, 未连接, 云盘, 服务器, [libNavServer] 云盘驱动失败,回退:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
window.svgForServerType = function svgForServerType(_0x50e54b) {
  var _0x35e9ac = String(_0x50e54b || "emby").toLowerCase();
  if (_0x35e9ac === "jellyfin") {
    return "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 .002C8.826.002-1.398 18.537.16 21.666c1.56 3.129 22.14 3.094 23.682 0C25.384 18.573 15.177 0 12 0zm7.76 18.949c-1.008 2.028-14.493 2.05-15.514 0C3.224 16.9 9.92 4.755 12.003 4.755c2.081 0 8.77 12.166 7.759 14.196zM12 9.198c-1.054 0-4.446 6.15-3.93 7.189.518 1.04 7.348 1.027 7.86 0 .511-1.027-2.874-7.19-3.93-7.19z\"/></svg>";
  }
  if (_0x35e9ac === "plex") {
    return "<svg viewBox=\"0 0 32 32\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M15.527 0h-9.287l10.239 16-10.239 16h9.287l10.233-16-10.233-16z\"/></svg>";
  }
  return "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M11.041 0c-.007 0-1.456 1.43-3.219 3.176L4.615 6.352l.512.513.512.512-2.819 2.791L0 12.961l1.83 1.848c1.006 1.016 2.438 2.46 3.182 3.209l1.351 1.359.508-.496c.28-.273.515-.498.524-.498.008 0 1.266 1.264 2.794 2.808L12.97 24l.187-.182c.23-.225 5.007-4.95 5.717-5.656l.52-.516-.502-.513c-.276-.282-.5-.52-.496-.53.003-.009 1.264-1.26 2.802-2.783 1.538-1.522 2.8-2.776 2.803-2.785.005-.012-3.617-3.684-6.107-6.193L17.65 4.6l-.505.505c-.279.278-.517.501-.53.497-.013-.005-1.27-1.267-2.793-2.805A449.655 449.655 0 0011.041 0zM9.223 7.367c.091.038 7.951 4.608 7.957 4.627.003.013-1.781 1.056-3.965 2.32a999.898 999.898 0 01-3.996 2.307c-.019.006-.026-1.266-.026-4.629 0-3.7.007-4.634.03-4.625Z\"/></svg>";
};
(function initLibNavServerBtn() {
  'use strict';

  var _0x24d09f = document.getElementById("libNavServerBtn");
  var _0x7d1b29 = document.getElementById("libNavServerDropdown");
  if (!_0x24d09f || !_0x7d1b29) {
    return;
  }
  var _0x5ae866 = document.getElementById("libNavServerAvatar");
  var _0x474623 = document.getElementById("libNavServerName");
  var _0x2ddcfa = document.getElementById("libNavServerDot");
  var _0x1b0007 = document.getElementById("libNavServerList");
  function _0x1d7003() {
    try {
      if (typeof getConnectedServersWithCache === "function") {
        return getConnectedServersWithCache() || [];
      }
    } catch (_0x36290a) {}
    return [];
  }
  function _0x200a6b() {
    try {
      var _0x32c4a5 = window.LibContinueWatching;
      if (_0x32c4a5 && Array.isArray(_0x32c4a5._CLOUD_PROTOCOLS) && _0x32c4a5._CLOUD_PROTOCOLS.length) {
        return _0x32c4a5._CLOUD_PROTOCOLS.slice(0);
      }
    } catch (_0x42768b) {}
    return ["cd2", "openlist", "webdav"];
  }
  function _0x348e8c() {
    var _0x4a937c = [{
      type: "cd2",
      name: "CloudDrive2",
      sub: "CD2 挂载云盘聚合",
      icon: "fa-cloud"
    }, {
      type: "openlist",
      name: "OpenList",
      sub: "AList 兼容目录",
      icon: "fa-list-ul"
    }, {
      type: "webdav",
      name: "WebDAV",
      sub: "标准 WebDAV 协议",
      icon: "fa-globe"
    }, {
      type: "local",
      name: "本地磁盘",
      sub: "本机文件系统",
      icon: "fa-hdd"
    }];
    var _0x172211 = _0x200a6b();
    _0x4a937c = _0x4a937c.filter(function (_0x143296) {
      return _0x143296.type === "local" || _0x172211.indexOf(_0x143296.type) >= 0;
    });
    var _0x1c8cbf = {};
    try {
      if (typeof window.cd2GetAllConfigs === "function") {
        _0x1c8cbf = window.cd2GetAllConfigs() || {};
      } else {
        _0x1c8cbf = JSON.parse(localStorage.getItem("cinema_cloud_configs") || "{}") || {};
      }
    } catch (_0x75cd45) {
      _0x1c8cbf = {};
    }
    var _0x54983b = [];
    for (var _0x30ad65 = 0; _0x30ad65 < _0x4a937c.length; _0x30ad65++) {
      var _0x30eb66 = _0x4a937c[_0x30ad65];
      if (_0x30eb66.type === "local") {
        _0x54983b.push(_0x30eb66);
        continue;
      }
      var _0x2a70df = _0x1c8cbf[_0x30eb66.type] || {};
      if (!!_0x2a70df && !!_0x2a70df.baseUrl) {
        _0x54983b.push(_0x30eb66);
      }
    }
    return _0x54983b;
  }
  function _0x45820f() {
    try {
      if (typeof EmbyConnectionManager !== "undefined" && typeof EmbyConnectionManager.getServerUrl === "function") {
        var _0x3c190f = EmbyConnectionManager.getServerUrl();
        if (_0x3c190f) {
          return window.pwCanonicalServerKey(_0x3c190f);
        }
      }
    } catch (_0x5ca208) {}
    return "";
  }
  function _0x4ca784() {
    var _0x1f36cd = "";
    try {
      _0x1f36cd = localStorage.getItem("libContinueServerChoice") || "";
    } catch (_0x181e16) {}
    return _0x1f36cd;
  }
  function _0x4d176f(_0x208504) {
    if (typeof window.svgForServerType === "function") {
      return window.svgForServerType(_0x208504);
    } else {
      return "";
    }
  }
  function _0x25a0b7(_0x2adc84) {
    try {
      if (typeof CinemaOSLogin !== "undefined" && typeof CinemaOSLogin.getServerCustomIcon === "function") {
        return CinemaOSLogin.getServerCustomIcon(_0x2adc84) || "";
      }
      if (typeof window._bGetIcon === "function") {
        return window._bGetIcon(_0x2adc84) || "";
      }
    } catch (_0x95b205) {}
    return "";
  }
  function _0xe0c85(_0x223227) {
    try {
      if (typeof CinemaOSLogin !== "undefined" && typeof CinemaOSLogin.getCloudCustomAvatar === "function") {
        return CinemaOSLogin.getCloudCustomAvatar(_0x223227) || "";
      }
    } catch (_0x83a043) {}
    return "";
  }
  function _0x16783b() {
    var _0x3a4678 = _0x1d7003();
    var _0x200a3c = _0x246e68().length;
    _0x24d09f.classList.toggle("has-auth-expired", _0x200a3c > 0);
    _0x24d09f.title = _0x200a3c > 0 ? "切换媒体库服务器（" + _0x200a3c + " 台媒体库登录已过期，点开可重新登录）" : "切换媒体库服务器";
    var _0x4f64a5 = typeof _0x348e8c === "function" ? _0x348e8c() || [] : [];
    if (!_0x3a4678.length && !_0x4f64a5.length) {
      _0x24d09f.classList.add("is-empty");
      if (_0x474623) {
        _0x474623.textContent = "未连接";
      }
      if (_0x5ae866) {
        _0x5ae866.classList.remove("has-image");
        _0x5ae866.style.backgroundImage = "";
        var _0x5b7e87 = _0x4d176f("emby");
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5ae866, _0x5b7e87, "set", "I_SERVER_BRANDS")) {
          _0x5ae866.innerHTML = _0x5b7e87;
        }
      }
      return;
    }
    _0x24d09f.classList.remove("is-empty");
    var _0x1ad350 = _0x4ca784();
    if (_0x1ad350 && _0x1ad350.indexOf("cloud:") === 0 && _0x4f64a5.length) {
      var _0xcc8114 = _0x1ad350.substring(6).split("|")[0];
      var _0x5d9e7e = null;
      for (var _0x1cc116 = 0; _0x1cc116 < _0x4f64a5.length; _0x1cc116++) {
        if (_0x4f64a5[_0x1cc116].type === _0xcc8114) {
          _0x5d9e7e = _0x4f64a5[_0x1cc116];
          break;
        }
      }
      if (_0x5d9e7e) {
        if (_0x474623) {
          _0x474623.textContent = _0x5d9e7e.name || "云盘";
        }
        if (_0x5ae866) {
          _0x5ae866.classList.remove("has-image");
          _0x5ae866.style.backgroundImage = "";
          var _0x528475 = _0x4d176f(_0x5d9e7e.type) || _0x4d176f("cloud") || "";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5ae866, _0x528475, "set", "I_SERVER_BRANDS")) {
            _0x5ae866.innerHTML = _0x528475;
          }
        }
        return;
      }
    }
    if (!_0x3a4678.length && _0x4f64a5.length) {
      var _0x5cb501 = _0x4ca784();
      var _0x5390ee = null;
      if (_0x5cb501 && _0x5cb501.indexOf("cloud:") === 0) {
        var _0x5dd7ad = _0x5cb501.substring(6).split("|")[0];
        for (var _0x494a5d = 0; _0x494a5d < _0x4f64a5.length; _0x494a5d++) {
          if (_0x4f64a5[_0x494a5d].type === _0x5dd7ad) {
            _0x5390ee = _0x4f64a5[_0x494a5d];
            break;
          }
        }
      }
      if (!_0x5390ee) {
        _0x5390ee = _0x4f64a5[0];
      }
      if (_0x474623) {
        _0x474623.textContent = _0x5390ee.name || "云盘";
      }
      if (_0x5ae866) {
        _0x5ae866.classList.remove("has-image");
        _0x5ae866.style.backgroundImage = "";
        var _0x16f1cc = _0x4d176f(_0x5390ee.type) || _0x4d176f("cloud") || "";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5ae866, _0x16f1cc, "set", "I_SERVER_BRANDS")) {
          _0x5ae866.innerHTML = _0x16f1cc;
        }
      }
      return;
    }
    var _0x33da93 = _0x4ca784();
    var _0x37715f = null;
    if (_0x33da93 && _0x33da93.indexOf("url:") === 0) {
      var _0x47070a = window.pwCanonicalServerKey(_0x33da93.substring(4));
      for (var _0x50068c = 0; _0x50068c < _0x3a4678.length; _0x50068c++) {
        if (window.pwCanonicalServerKey(_0x3a4678[_0x50068c].url) === _0x47070a) {
          _0x37715f = _0x3a4678[_0x50068c];
          break;
        }
      }
    }
    if (!_0x37715f) {
      var _0x51d9af = _0x45820f();
      if (_0x51d9af) {
        for (var _0x121a94 = 0; _0x121a94 < _0x3a4678.length; _0x121a94++) {
          if (window.pwCanonicalServerKey(_0x3a4678[_0x121a94].url) === _0x51d9af) {
            _0x37715f = _0x3a4678[_0x121a94];
            break;
          }
        }
      }
    }
    if (!_0x37715f) {
      for (var _0x5ae753 = 0; _0x5ae753 < _0x3a4678.length; _0x5ae753++) {
        if (_0x3a4678[_0x5ae753].isPrimary) {
          _0x37715f = _0x3a4678[_0x5ae753];
          break;
        }
      }
    }
    if (!_0x37715f) {
      _0x37715f = _0x3a4678[0];
    }
    if (_0x474623) {
      _0x474623.textContent = _0x37715f.name || "服务器";
    }
    if (_0x5ae866) {
      var _0x113e6d = _0x25a0b7(_0x37715f.url);
      var _0x4fc361 = _0x4d176f(_0x37715f.type);
      if (_0x113e6d) {
        _0x5ae866.classList.add("has-image");
        _0x5ae866.style.backgroundImage = "url('" + _0x113e6d.replace(/'/g, "\\'") + "')";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5ae866, _0x4fc361, "set", "I_SERVER_BRANDS")) {
          _0x5ae866.innerHTML = _0x4fc361;
        }
      } else {
        _0x5ae866.classList.remove("has-image");
        _0x5ae866.style.backgroundImage = "";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5ae866, _0x4fc361, "set", "I_SERVER_BRANDS")) {
          _0x5ae866.innerHTML = _0x4fc361;
        }
      }
    }
  }
  function _0x8b09bb(_0x127739, _0x1fe2a5) {
    var _0x1e6297 = window.LibContinueWatching;
    var _0x256a25 = _0x1fe2a5 ? "cloud:local|" + _0x1fe2a5 : "cloud:" + _0x127739;
    if (_0x1e6297 && typeof _0x1e6297.enterCloudLibraryView === "function") {
      try {
        _0x1e6297.enterCloudLibraryView(_0x256a25);
        try {
          _0x16783b();
        } catch (_0x2733d9) {}
        return;
      } catch (_0x7fc788) {
        try {
          console.warn("[libNavServer] 云盘驱动失败,回退:", _0x7fc788);
        } catch (_0x55a340) {}
      }
    }
    try {
      if (typeof window.pwSwitchPage === "function") {
        window.pwSwitchPage("cloudbrowser");
      } else if (typeof window.pwNavigateTo === "function") {
        window.pwNavigateTo("cloudbrowser");
      }
    } catch (_0x5d8a64) {}
  }
  function _0x4f7036() {
    var _0x3de276 = {};
    var _0x2cbbdf = {};
    try {
      _0x2cbbdf = typeof window.cd2GetAllConfigs === "function" ? window.cd2GetAllConfigs() || {} : JSON.parse(localStorage.getItem("cinema_cloud_configs") || "{}") || {};
    } catch (_0x30960a) {}
    _0x200a6b().forEach(function (_0x53ffc1) {
      var _0x584e61 = _0x2cbbdf[_0x53ffc1] || {};
      _0x3de276[_0x53ffc1] = !!_0x584e61 && !!_0x584e61.baseUrl;
    });
    return _0x3de276;
  }
  function _0x1fa969() {
    try {
      var _0x4aab32 = window.LibContinueWatching;
      if (_0x4aab32 && typeof _0x4aab32.getConnectedServers === "function") {
        return (_0x4aab32.getConnectedServers() || []).filter(function (_0x3f40af) {
          return _0x3f40af && _0x3f40af._cloud && _0x3f40af._cloudType === "local";
        });
      }
    } catch (_0x4f1d3a) {}
    return [];
  }
  var _0x2f0b75 = null;
  var _0x10ffba = null;
  var _0x2fd23f = null;
  var _0x2500e2 = null;
  function _0x115940() {
    if (_0x2f0b75) {
      return _0x2f0b75;
    }
    _0x2f0b75 = document.createElement("div");
    _0x2f0b75.className = "lib-nav-server-flyout";
    _0x2f0b75.setAttribute("role", "menu");
    document.body.appendChild(_0x2f0b75);
    _0x2f0b75.addEventListener("click", function (_0x816fa4) {
      _0x816fa4.stopPropagation();
    });
    return _0x2f0b75;
  }
  function _0x1b373f() {
    try {
      var _0x1488e2 = window.PolarisMediaRequestCoordinator;
      if (_0x1488e2 && typeof _0x1488e2.cancelScope === "function") {
        _0x1488e2.cancelScope("server-stats");
      }
    } catch (_0x250251) {}
    if (_0x2f0b75 && _0x2f0b75.classList.contains("is-open")) {
      _0x2f0b75.classList.remove("is-open");
      _0x2f0b75.classList.add("is-closing");
      if (_0x2fd23f) {
        clearTimeout(_0x2fd23f);
      }
      _0x2fd23f = setTimeout(function () {
        if (_0x2f0b75) {
          _0x2f0b75.classList.remove("is-closing");
        }
        _0x2fd23f = null;
      }, 200);
    } else if (_0x2f0b75) {
      _0x2f0b75.classList.remove("is-open");
    }
    _0x10ffba = null;
    try {
      if (_0x1b0007) {
        _0x1b0007.querySelectorAll(".lib-nav-cat-row.is-expanded").forEach(function (_0xc9a2ec) {
          _0xc9a2ec.classList.remove("is-expanded");
        });
      }
    } catch (_0x33dbc5) {}
  }
  function _0x405947() {
    return "<svg class=\"lib-nav-server-item-check\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"20 6 9 17 4 12\"/></svg>";
  }
  function _0x3e35bd(_0x2b1127) {
    try {
      _0x2b1127 = String(_0x2b1127 || "");
      var _0x53a950 = _0x2b1127.match(/^(https?:\/\/)?([\s\S]*)$/i);
      var _0x4fa823 = _0x53a950[1] || "";
      var _0x5b8fe5 = _0x53a950[2] || "";
      var _0x4487bb = _0x5b8fe5.match(/^([^:\/]*)([\s\S]*)$/);
      var _0x38501d = _0x4487bb[1] || "";
      var _0xc5e67d = _0x4487bb[2] || "";
      var _0xec427b;
      if (_0x38501d.indexOf(".") >= 0) {
        _0xec427b = _0x38501d.split(".")[0] + ".xxx.xxx";
      } else if (_0x38501d.length > 2) {
        _0xec427b = _0x38501d.slice(0, 2) + "xxx";
      } else {
        _0xec427b = "xxx";
      }
      return _0x4fa823 + _0xec427b + _0xc5e67d;
    } catch (_0x1ff143) {
      return "xxx";
    }
  }
  function _0x5cf004(_0x15b219) {
    try {
      return Number(_0x15b219).toLocaleString("en-US");
    } catch (_0x2cb5e1) {
      return String(_0x15b219);
    }
  }
  function _0x5c235c(_0x25d650) {
    var _0xaf920d = window.pwServerStats && window.pwServerStats.get ? window.pwServerStats.get(_0x25d650) : null;
    if (_0xaf920d) {
      return "电影 " + _0x5cf004(_0xaf920d.m) + " · 剧集 " + _0x5cf004(_0xaf920d.s);
    }
    return "电影 — · 剧集 —";
  }
  function _0x5eb9e7(_0x228ad8) {
    if (!_0x2f0b75 || _0x10ffba !== "media") {
      return;
    }
    var _0x2dd354 = String(_0x228ad8 || "").replace(/\/+$/, "").trim();
    if (!_0x2dd354 || !window.pwServerStats) {
      return;
    }
    var _0x1758a5 = window.pwCanonicalServerKey(_0x2dd354);
    var _0x3ab5ca = _0x1d7003();
    var _0x275afa = _0x3ab5ca.find(function (_0x275170) {
      return window.pwCanonicalServerKey(_0x275170 && _0x275170.url) === _0x1758a5;
    });
    if (!_0x275afa) {
      return;
    }
    if (window.pwServerStats.isFresh(window.pwServerStats.get(_0x2dd354))) {
      return;
    }
    window.pwServerStats.refresh(_0x275afa).then(function (_0x5b690f) {
      if (!_0x5b690f) {
        return;
      }
      try {
        if (_0x2f0b75 && _0x10ffba === "media") {
          var _0x16e0a7 = _0x2f0b75.querySelectorAll(".lns-srv-count");
          for (var _0x7fd1a9 = 0; _0x7fd1a9 < _0x16e0a7.length; _0x7fd1a9++) {
            if (window.pwCanonicalServerKey(_0x16e0a7[_0x7fd1a9].getAttribute("data-cnt-url")) !== _0x1758a5) {
              continue;
            }
            _0x16e0a7[_0x7fd1a9].textContent = "电影 " + _0x5cf004(_0x5b690f.m) + " · 剧集 " + _0x5cf004(_0x5b690f.s);
            break;
          }
        }
      } catch (_0x44d231) {}
    }).catch(function () {});
  }
  function _0x246e68() {
    try {
      var _0x47aa49 = window.EmbyConnectionManager;
      var _0x3d839d = _0x47aa49 && typeof _0x47aa49.getRegisteredConnections === "function" ? _0x47aa49.getRegisteredConnections() : [];
      return _0x3d839d.filter(function (_0xff06e3) {
        return _0xff06e3 && _0xff06e3.tokenExpired;
      });
    } catch (_0x49201b) {
      return [];
    }
  }
  var _0x1556db = {};
  function _0x5e95e0() {
    return "<span class=\"lns-srv-reload-wave\" aria-hidden=\"true\"><span class=\"wave-bar\"></span><span class=\"wave-bar\"></span><span class=\"wave-bar\"></span><span class=\"wave-bar\"></span></span>";
  }
  function _0x102f10() {
    var _0x581e4d = "";
    var _0x7a356c = _0x246e68();
    for (var _0x49d935 = 0; _0x49d935 < _0x7a356c.length; _0x49d935++) {
      var _0x4eaf7e = _0x7a356c[_0x49d935];
      var _0x1d8a27 = String(_0x4eaf7e.serverUrl || "").replace(/\/+$/, "").trim();
      var _0x1482a9 = _0x4eaf7e.serverType || "emby";
      var _0x267b76 = _0x4eaf7e.serverInfo && _0x4eaf7e.serverInfo.name || "服务器";
      var _0x5ac2b2 = _0x25a0b7(_0x1d8a27);
      var _0x441d48 = _0x5ac2b2 ? "<span class=\"lib-nav-server-item-avatar has-image\" style=\"background-image:url('" + _0x5ac2b2.replace(/'/g, "\\'") + "')\">" + _0x4d176f(_0x1482a9) + "</span>" : "<span class=\"lib-nav-server-item-avatar\">" + _0x4d176f(_0x1482a9) + "</span>";
      var _0x16ec4f = !!_0x1556db[window.pwCanonicalServerKey(_0x1d8a27)];
      var _0x9c52b4 = _0x1d8a27.replace(/"/g, "&quot;");
      _0x581e4d += "<div class=\"lib-nav-server-item lns-srv-card is-auth-expired\" role=\"button\" tabindex=\"0\" data-libnav-addserver=\"1\" title=\"登录已过期，点击重新登录\"><div class=\"lns-srv-expired-head\">" + _0x441d48 + "<div class=\"lib-nav-server-item-meta\"><div class=\"lib-nav-server-item-name\">" + _0x514fdf(_0x267b76) + "</div><div class=\"lns-srv-count\">登录已过期</div></div></div><div class=\"lns-srv-expired-actions\"><button type=\"button\" class=\"v10-redeem-popup-btn ghost\" title=\"退出登录\" data-lns-expired-logout=\"" + _0x9c52b4 + "\" data-lns-expired-name=\"" + _0x514fdf(_0x267b76) + "\">退出登录</button><button type=\"button\" class=\"v10-redeem-popup-btn primary" + (_0x16ec4f ? " loading" : "") + "\" title=\"重新检测该服务器是否已恢复可用\" data-lns-expired-reload=\"" + _0x9c52b4 + "\" data-lns-expired-name=\"" + _0x514fdf(_0x267b76) + "\"" + (_0x16ec4f ? " disabled" : "") + ">" + (_0x16ec4f ? _0x5e95e0() : "重新加载") + "</button></div></div>";
    }
    return _0x581e4d;
  }
  function _0x9fe6be(_0x2846c6, _0x5888c2, _0x4a79e8) {
    if (_0x2846c6 === "forbidden") {
      return "「" + _0x5888c2 + "」拒绝访问（HTTP 403），请确认账号状态后再试";
    }
    if (_0x2846c6 === "timeout" || _0x2846c6 === "network_error") {
      return "无法连接「" + _0x5888c2 + "」，请检查网络后重试";
    }
    if (_0x2846c6 === "server_error") {
      return "「" + _0x5888c2 + "」响应异常" + (_0x4a79e8 ? "（HTTP " + _0x4a79e8 + "）" : "") + "，请稍后重试";
    }
    if (_0x2846c6 === "not_registered") {
      return "未找到「" + _0x5888c2 + "」的登录记录";
    }
    return "「" + _0x5888c2 + "」的登录仍未恢复：服务器拒绝了当前凭据，请重新登录";
  }
  function _0x3e5e67() {
    try {
      if (_0x7d1b29.classList.contains("is-open")) {
        _0xe93a34();
      }
    } catch (_0x5c148f) {}
    try {
      if (_0x2f0b75 && _0x2f0b75.classList.contains("is-open") && _0x10ffba === "media") {
        _0x2f0b75.innerHTML = _0x5df518("media");
        _0x57a544();
        try {
          if (_0x1b0007) {
            var _0x4582cc = _0x1b0007.querySelector(".lib-nav-cat-row[data-cat=\"media\"]");
            if (_0x4582cc) {
              _0x4582cc.classList.add("is-expanded");
            }
          }
        } catch (_0x277041) {}
      }
    } catch (_0x1c2f19) {}
    try {
      _0x16783b();
    } catch (_0x4d90c9) {}
  }
  function _0x100e34(_0xcaf7e5, _0x51bc69) {
    var _0x3ac274 = window.pwCanonicalServerKey(_0xcaf7e5);
    if (!_0x3ac274 || _0x1556db[_0x3ac274]) {
      return;
    }
    if (typeof window.pwReloadExpiredServer !== "function") {
      try {
        if (window._showToast) {
          window._showToast("重新加载暂不可用，请重新登录", "⚠️");
        }
      } catch (_0x242389) {}
      return;
    }
    _0x1556db[_0x3ac274] = true;
    _0x3e5e67();
    Promise.resolve().then(function () {
      return window.pwReloadExpiredServer(_0xcaf7e5);
    }).then(function (_0x480b36) {
      delete _0x1556db[_0x3ac274];
      var _0x21a937 = !!_0x480b36 && !!_0x480b36.ok;
      try {
        if (window._showToast) {
          window._showToast(_0x21a937 ? "已恢复登录 " + _0x51bc69 : _0x9fe6be(_0x480b36 && _0x480b36.reason, _0x51bc69, _0x480b36 && _0x480b36.statusCode), _0x21a937 ? "✅" : "⚠️");
        }
      } catch (_0x49652e) {}
      _0x3e5e67();
    }).catch(function (_0x40064b) {
      delete _0x1556db[_0x3ac274];
      try {
        console.warn("[libNavServer] 重新加载异常:", _0x40064b);
      } catch (_0x3d97ad) {}
      try {
        if (window._showToast) {
          window._showToast("重新加载失败，请重试", "⚠️");
        }
      } catch (_0x499a0c) {}
      _0x3e5e67();
    });
  }
  function _0x28b725() {
    return "<div class=\"lib-nav-server-item lns-srv-add\" role=\"button\" tabindex=\"0\" data-libnav-addserver=\"form\" title=\"添加媒体库服务器\" aria-label=\"添加媒体库服务器\"><span class=\"lns-srv-add-icon\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><rect x=\"10.1\" y=\"4\" width=\"3.8\" height=\"16\" rx=\"1.9\"/><rect x=\"4\" y=\"10.1\" width=\"16\" height=\"3.8\" rx=\"1.9\"/></svg></span><div class=\"lib-nav-server-item-name\">添加媒体库服务器</div></div>";
  }
  function _0x5df518(_0x4d163f) {
    var _0x462ac = _0x4ca784();
    var _0x3bdc1a = "";
    var _0x5f09fd = !_0x7d1b29 || !_0x7d1b29.classList.contains("url-hidden");
    if (_0x4d163f === "media") {
      var _0x4a239f = _0x1d7003();
      var _0x400668 = _0x102f10();
      if (!_0x4a239f.length) {
        return (_0x400668 || "<div class=\"lib-nav-flyout-empty\" data-libnav-addserver=\"1\" role=\"button\" tabindex=\"0\" style=\"cursor:pointer;\" title=\"点击连接媒体库服务器\">未登录媒体库服务器<br>点击此处连接 Emby / Jellyfin / Plex</div>") + _0x28b725();
      }
      try {
        if (window.LibNavServerLastSeen && window.LibNavServerLastSeen.syncFromResumeItems) {
          window.LibNavServerLastSeen.syncFromResumeItems();
        }
      } catch (_0x3830ad) {}
      for (var _0x514082 = 0; _0x514082 < _0x4a239f.length; _0x514082++) {
        var _0x18a989 = _0x4a239f[_0x514082];
        var _0x59082e = String(_0x18a989.url || "").replace(/\/+$/, "").trim();
        var _0x5638f7 = _0x462ac.indexOf("url:") === 0 && window.pwCanonicalServerKey(_0x462ac.substring(4)) === window.pwCanonicalServerKey(_0x59082e);
        var _0x52edf0 = _0x25a0b7(_0x59082e);
        var _0x291055 = _0x52edf0 ? "<span class=\"lib-nav-server-item-avatar has-image\" style=\"background-image:url('" + _0x52edf0.replace(/'/g, "\\'") + "')\">" + _0x4d176f(_0x18a989.type) + "</span>" : "<span class=\"lib-nav-server-item-avatar\">" + _0x4d176f(_0x18a989.type) + "</span>";
        var _0x471cf4 = "";
        try {
          var _0x389bd5 = window.LibNavServerLastSeen && window.LibNavServerLastSeen.get ? window.LibNavServerLastSeen.get(_0x59082e) : null;
          if (_0x389bd5 && window.LibNavServerLastSeen.formatRelative) {
            _0x471cf4 = "<span class=\"lns-srv-ago\">" + _0x514fdf(window.LibNavServerLastSeen.formatRelative(_0x389bd5)) + "</span>";
          }
        } catch (_0x40db18) {
          _0x471cf4 = "";
        }
        _0x3bdc1a += "<div class=\"lib-nav-server-item lib-nav-flyout-item lns-srv-card" + (_0x5638f7 ? " is-current" : "") + "\" role=\"menuitem\" tabindex=\"0\" data-server-type=\"" + (_0x18a989.type || "emby") + "\" data-fly-server-url=\"" + _0x59082e.replace(/"/g, "&quot;") + "\">" + _0x471cf4 + _0x291055 + "<div class=\"lib-nav-server-item-name\">" + _0x514fdf(_0x18a989.name || "服务器") + "</div><div class=\"lns-srv-count\" data-cnt-url=\"" + _0x59082e.replace(/"/g, "&quot;") + "\">" + _0x5c235c(_0x59082e) + "</div><button type=\"button\" class=\"lib-nav-flyout-logout\" title=\"退出登录\" data-fly-logout-url=\"" + _0x59082e.replace(/"/g, "&quot;") + "\" data-fly-logout-name=\"" + _0x514fdf(_0x18a989.name || "服务器") + "\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"></line><line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"></line></svg></button><button type=\"button\" class=\"lns-srv-expand\" title=\"展开\" aria-label=\"展开服务器详情\" data-lns-expand-url=\"" + _0x59082e.replace(/"/g, "&quot;") + "\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.2 5.5H5.5v4.7\"></path><path d=\"M5.5 5.5l5.4 5.4\"></path><path d=\"M13.8 18.5h4.7v-4.7\"></path><path d=\"M18.5 18.5l-5.4-5.4\"></path></svg></button></div>";
      }
      return _0x3bdc1a + _0x400668 + _0x28b725();
    }
    if (_0x4d163f === "cloud") {
      var _0x380973 = _0x200a6b();
      var _0x18eb4c = [{
        t: "cd2",
        n: "CloudDrive2"
      }, {
        t: "openlist",
        n: "OpenList"
      }, {
        t: "webdav",
        n: "WebDAV"
      }].filter(function (_0x2ca40b) {
        return _0x380973.indexOf(_0x2ca40b.t) >= 0;
      });
      var _0x3a55b9 = _0x4f7036();
      var _0x59abdb = {};
      try {
        _0x59abdb = typeof window.cd2GetAllConfigs === "function" ? window.cd2GetAllConfigs() || {} : JSON.parse(localStorage.getItem("cinema_cloud_configs") || "{}") || {};
      } catch (_0x15e05d) {}
      for (var _0x45a848 = 0; _0x45a848 < _0x18eb4c.length; _0x45a848++) {
        var _0x2e30fe = _0x18eb4c[_0x45a848];
        var _0x48061e = !!_0x3a55b9[_0x2e30fe.t];
        var _0x27992f = _0x462ac === "cloud:" + _0x2e30fe.t;
        var _0x7f023b = _0x48061e && _0x59abdb[_0x2e30fe.t] && _0x59abdb[_0x2e30fe.t].baseUrl ? String(_0x59abdb[_0x2e30fe.t].baseUrl).replace(/\/+$/, "") : "";
        var _0x350552 = _0x48061e ? "<span class=\"lib-nav-server-item-sub-type\">已配置</span>" + (_0x7f023b ? "<span class=\"lib-nav-server-item-sub-sep\"> · </span><span class=\"lib-nav-server-item-sub-url\">" + _0x514fdf(_0x5f09fd ? _0x7f023b : _0x3e35bd(_0x7f023b)) + "</span>" : "") : "<span class=\"lib-nav-server-item-sub-type\">未配置</span>";
        _0x3bdc1a += "<div class=\"lib-nav-server-item lib-nav-flyout-item" + (_0x48061e ? "" : " is-unconfigured") + (_0x27992f ? " is-current" : "") + "\" role=\"menuitem\" tabindex=\"0\" data-fly-cloud-type=\"" + _0x2e30fe.t + "\" data-fly-configured=\"" + (_0x48061e ? "1" : "0") + "\"><div class=\"lib-nav-server-item-meta\"><div class=\"lib-nav-server-item-name\">" + _0x514fdf(_0x2e30fe.n) + "</div><div class=\"lib-nav-server-item-sub\">" + _0x350552 + "</div></div>" + (_0x27992f ? _0x405947() : "") + "</div>";
      }
      return _0x3bdc1a;
    }
    if (_0x4d163f === "local") {
      var _0x254fb3 = _0x1fa969();
      if (!_0x254fb3.length) {
        return "<div class=\"lib-nav-flyout-empty\">正在读取本地磁盘…<br>若一直为空请重开此菜单</div>";
      }
      for (var _0x31fbde = 0; _0x31fbde < _0x254fb3.length; _0x31fbde++) {
        var _0x160aad = _0x254fb3[_0x31fbde];
        var _0x28beea = _0x160aad && _0x160aad._cloudDiskKey || "";
        var _0x12507b = _0x160aad && _0x160aad.name || "磁盘 " + (_0x31fbde + 1);
        var _0x109b9f = _0x462ac === "cloud:local|" + _0x28beea;
        _0x3bdc1a += "<div class=\"lib-nav-server-item lib-nav-flyout-item" + (_0x109b9f ? " is-current" : "") + "\" role=\"menuitem\" tabindex=\"0\" data-fly-local-disk=\"" + String(_0x28beea).replace(/"/g, "&quot;") + "\"><div class=\"lib-nav-server-item-meta\"><div class=\"lib-nav-server-item-name\">" + _0x514fdf(String(_0x12507b)) + "</div></div>" + (_0x109b9f ? _0x405947() : "") + "</div>";
      }
      return _0x3bdc1a;
    }
    return "";
  }
  function _0x579ed3(_0x5e1e87, _0x3aa9d3) {
    var _0x43364e = document.getElementById("lnsLogoutConfirmOverlay");
    if (!_0x43364e) {
      _0x43364e = document.createElement("div");
      _0x43364e.id = "lnsLogoutConfirmOverlay";
      _0x43364e.className = "v10-redeem-popup-overlay";
      _0x43364e.style.zIndex = "100002";
      _0x43364e.innerHTML = "<div class=\"v10-redeem-popup-card\"><div class=\"v10-redeem-popup-title\">退出登录</div><div class=\"v10-redeem-popup-desc\" id=\"lnsLogoutConfirmDesc\"></div><div class=\"v10-redeem-popup-actions\"><button type=\"button\" class=\"v10-redeem-popup-btn ghost\" id=\"lnsLogoutCancelBtn\">取消</button><button type=\"button\" class=\"v10-redeem-popup-btn primary\" id=\"lnsLogoutOkBtn\">确认</button></div></div>";
      document.body.appendChild(_0x43364e);
      _0x43364e.addEventListener("click", function (_0x2cb2cf) {
        _0x2cb2cf.stopPropagation();
        if (_0x2cb2cf.target === _0x43364e) {
          _0x43364e.classList.remove("active");
        }
      });
      var _0x202b4e = _0x43364e.querySelector("#lnsLogoutCancelBtn");
      if (_0x202b4e) {
        _0x202b4e.addEventListener("click", function () {
          _0x43364e.classList.remove("active");
        });
      }
      var _0x214570 = _0x43364e.querySelector("#lnsLogoutOkBtn");
      if (_0x214570) {
        _0x214570.addEventListener("click", function () {
          var _0x472a2c = _0x43364e.getAttribute("data-logout-url") || "";
          var _0x1150f9 = _0x43364e.getAttribute("data-logout-name") || "服务器";
          _0x43364e.classList.remove("active");
          var _0x4887ae = false;
          try {
            if (window.CinemaOSLogin && typeof window.CinemaOSLogin.logoutServerByUrl === "function") {
              _0x4887ae = window.CinemaOSLogin.logoutServerByUrl(_0x472a2c);
            }
          } catch (_0x5aab64) {
            try {
              console.warn("[libNavServer] 退出登录异常:", _0x5aab64);
            } catch (_0x58b075) {}
          }
          try {
            if (window._showToast) {
              window._showToast(_0x4887ae ? "已退出登录 " + _0x1150f9 : "退出失败: 未找到该服务器", _0x4887ae ? "✅" : "⚠️");
            }
          } catch (_0x146830) {}
          try {
            if (_0x2f0b75 && _0x2f0b75.classList.contains("is-open") && _0x10ffba === "media") {
              _0x2f0b75.innerHTML = _0x5df518("media");
              _0x57a544();
            }
          } catch (_0x3f44f2) {}
          try {
            _0xe93a34();
          } catch (_0x3896e8) {}
          try {
            _0x16783b();
          } catch (_0x1f66a1) {}
        });
      }
    }
    _0x43364e.setAttribute("data-logout-url", _0x5e1e87 || "");
    _0x43364e.setAttribute("data-logout-name", _0x3aa9d3 || "服务器");
    var _0x26022e = _0x43364e.querySelector("#lnsLogoutConfirmDesc");
    if (_0x26022e) {
      _0x26022e.textContent = "确认退出登录 “" + (_0x3aa9d3 || "服务器") + "” 吗？确认后将从客户端全局移除该服务器的登录状态。";
    }
    _0x43364e.classList.add("active");
  }
  var _0xde29c3 = false;
  function _0x44584a() {
    var _0x5cba68 = document.getElementById("lnsSrvDetailOverlay");
    if (_0x5cba68) {
      _0x5cba68.classList.remove("active");
    }
  }
  function _0xe461a3(_0x1a073e) {
    var _0x393ed2 = String(_0x1a073e || "").replace(/\/+$/, "").trim();
    if (!_0x393ed2) {
      return;
    }
    var _0x25d47c = _0x1d7003();
    var _0x1d10c5 = null;
    for (var _0x4bf541 = 0; _0x4bf541 < _0x25d47c.length; _0x4bf541++) {
      if (String(_0x25d47c[_0x4bf541].url || "").replace(/\/+$/, "").trim() === _0x393ed2) {
        _0x1d10c5 = _0x25d47c[_0x4bf541];
        break;
      }
    }
    if (!_0x1d10c5) {
      return;
    }
    var _0x7309a9 = document.getElementById("lnsSrvDetailOverlay");
    if (!_0x7309a9) {
      _0x7309a9 = document.createElement("div");
      _0x7309a9.id = "lnsSrvDetailOverlay";
      _0x7309a9.className = "v10-redeem-popup-overlay";
      _0x7309a9.style.zIndex = "100002";
      document.body.appendChild(_0x7309a9);
      _0x7309a9.addEventListener("click", function (_0x272393) {
        _0x272393.stopPropagation();
        if (_0x272393.target === _0x7309a9) {
          _0x44584a();
        }
      });
      if (!_0xde29c3) {
        _0xde29c3 = true;
        document.addEventListener("keydown", function (_0x41080f) {
          if (_0x41080f.key === "Escape") {
            var _0x12a224 = document.getElementById("lnsSrvDetailOverlay");
            if (!_0x12a224 || !_0x12a224.classList.contains("active")) {
              return;
            }
            var _0x36368e = document.getElementById("cosOnlineIconOverlay");
            if (_0x36368e && _0x36368e.classList.contains("active")) {
              _0x41080f.stopPropagation();
              try {
                if (window.CinemaOSLogin && typeof window.CinemaOSLogin.closeOnlineIconPicker === "function") {
                  window.CinemaOSLogin.closeOnlineIconPicker();
                }
              } catch (_0x5a62f8) {}
              return;
            }
            if (_0x41080f.target && _0x41080f.target.classList && _0x41080f.target.classList.contains("lns-srv-detail-name-input")) {
              return;
            }
            _0x41080f.stopPropagation();
            _0x44584a();
          }
        }, true);
      }
    }
    var _0x1b419c = _0x25a0b7(_0x393ed2);
    var _0x42df2e = _0x1b419c ? "<span class=\"lns-srv-detail-avatar has-image\" style=\"background-image:url('" + _0x1b419c.replace(/'/g, "\\'") + "')\">" + _0x4d176f(_0x1d10c5.type) + "</span>" : "<span class=\"lns-srv-detail-avatar\">" + _0x4d176f(_0x1d10c5.type) + "</span>";
    var _0x435443 = !_0x7d1b29 || !_0x7d1b29.classList.contains("url-hidden");
    var _0x29e544 = _0x435443 ? _0x393ed2 : _0x3e35bd(_0x393ed2);
    var _0x1e7f52 = window.pwServerStats && window.pwServerStats.get ? window.pwServerStats.get(_0x393ed2) : null;
    var _0x2e3b96 = !!_0x1e7f52 && !!window.pwServerStats.isFresh(_0x1e7f52);
    var _0x2ed064 = _0x2e3b96 ? "电影 " + _0x5cf004(_0x1e7f52.m) + " · 剧集 " + _0x5cf004(_0x1e7f52.s) : "统计加载中…";
    var _0x39b94c = "";
    try {
      var _0x384b3c = window.LibNavServerLastSeen && window.LibNavServerLastSeen.get ? window.LibNavServerLastSeen.get(_0x393ed2) : null;
      if (_0x384b3c && window.LibNavServerLastSeen.formatRelative) {
        _0x39b94c = "最近播放 " + window.LibNavServerLastSeen.formatRelative(_0x384b3c);
      }
    } catch (_0x4ee8aa) {
      _0x39b94c = "";
    }
    _0x7309a9.setAttribute("data-lns-detail-url", _0x393ed2);
    _0x7309a9.innerHTML = "<div class=\"lns-srv-detail-card\"><button type=\"button\" class=\"lns-srv-detail-back\" title=\"返回\" aria-label=\"返回\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"14.5 5 8 12 14.5 19\"></polyline></svg></button><div class=\"lns-srv-detail-head\"><button type=\"button\" class=\"lns-srv-detail-avatar-btn\" title=\"更换服务器图标\" aria-label=\"更换服务器图标\" data-lns-detail-avatar=\"1\">" + _0x42df2e + "<span class=\"lns-srv-detail-avatar-overlay\" aria-hidden=\"true\"><i class=\"fa-solid fa-camera\"></i></span></button><div class=\"lns-srv-detail-name-wrap\"><div class=\"lns-srv-detail-name\">" + _0x514fdf(_0x1d10c5.name || "服务器") + "</div><input type=\"text\" class=\"lns-srv-detail-name-input\" maxlength=\"12\" style=\"display:none;\" aria-label=\"服务器名称\"><div class=\"cos-edit-name-btn cos-edit-name-btn-small visible\" role=\"button\" tabindex=\"0\" title=\"编辑服务器名称\" data-lns-detail-rename=\"1\"><i class=\"fa-solid fa-pen\"></i></div></div><div class=\"lns-srv-detail-type\">" + _0x514fdf(String(_0x1d10c5.type || "emby").toUpperCase()) + "</div></div><div class=\"lns-srv-detail-rows\"><div class=\"lns-srv-detail-row\"><span class=\"lns-srv-detail-label\">地址</span><span class=\"lns-srv-detail-value\">" + _0x514fdf(_0x29e544) + "</span></div><div class=\"lns-srv-detail-row\"><span class=\"lns-srv-detail-label\">媒体</span><span class=\"lns-srv-detail-value\" data-lns-detail-stats=\"1\">" + _0x2ed064 + "</span></div>" + (_0x39b94c ? "<div class=\"lns-srv-detail-row\"><span class=\"lns-srv-detail-label\">动态</span><span class=\"lns-srv-detail-value\">" + _0x514fdf(_0x39b94c) + "</span></div>" : "") + "</div><div class=\"lns-srv-detail-actions\"><button type=\"button\" class=\"v10-redeem-popup-btn ghost\" data-lns-detail-logout=\"1\">退出登录</button><button type=\"button\" class=\"v10-redeem-popup-btn primary\" data-lns-detail-use=\"1\">设为当前源</button></div></div>";
    var _0x1c7ade = _0x7309a9.querySelector(".lns-srv-detail-back");
    if (_0x1c7ade) {
      _0x1c7ade.addEventListener("click", function (_0x227ebd) {
        _0x227ebd.stopPropagation();
        _0x44584a();
      });
    }
    var _0x25c7f8 = _0x7309a9.querySelector("[data-lns-detail-avatar]");
    if (_0x25c7f8) {
      _0x25c7f8.addEventListener("click", function (_0x5256dd) {
        _0x5256dd.stopPropagation();
        try {
          if (window.CinemaOSLogin && typeof window.CinemaOSLogin.openOnlineIconPicker === "function") {
            window.CinemaOSLogin.openOnlineIconPicker({
              serverUrl: _0x393ed2,
              zIndex: 100003
            });
          }
        } catch (_0x3a92f5) {
          try {
            console.warn("[libNavServer] 打开在线图标库异常:", _0x3a92f5);
          } catch (_0x16ca73) {}
        }
      });
    }
    var _0x2d7913 = _0x7309a9.querySelector("[data-lns-detail-rename]");
    if (_0x2d7913) {
      _0x2d7913.addEventListener("click", function (_0x7da78d) {
        _0x7da78d.stopPropagation();
        _0x98eff4(_0x7309a9, _0x393ed2);
      });
      _0x2d7913.addEventListener("keydown", function (_0x1c19c3) {
        if (_0x1c19c3.key === "Enter" || _0x1c19c3.key === " ") {
          _0x1c19c3.preventDefault();
          _0x1c19c3.stopPropagation();
          _0x98eff4(_0x7309a9, _0x393ed2);
        }
      });
    }
    var _0x311e3f = _0x7309a9.querySelector("[data-lns-detail-use]");
    if (_0x311e3f) {
      _0x311e3f.addEventListener("click", function (_0x1fd253) {
        _0x1fd253.stopPropagation();
        _0x44584a();
        _0x1b373f();
        _0x3d8b93();
        _0x1fad3d(_0x393ed2);
      });
    }
    var _0x223fe6 = _0x7309a9.querySelector("[data-lns-detail-logout]");
    if (_0x223fe6) {
      _0x223fe6.addEventListener("click", function (_0x77f363) {
        _0x77f363.stopPropagation();
        _0x44584a();
        _0x579ed3(_0x393ed2, _0x1d10c5.name || "服务器");
      });
    }
    _0x7309a9.classList.add("active");
    if (!_0x2e3b96 && window.pwServerStats) {
      try {
        window.pwServerStats.refresh(_0x1d10c5).then(function (_0xdd92d0) {
          if (!_0xdd92d0) {
            return;
          }
          var _0x4b4412 = _0x7309a9.querySelector("[data-lns-detail-stats]");
          if (_0x4b4412 && _0x7309a9.classList.contains("active")) {
            _0x4b4412.textContent = "电影 " + _0x5cf004(_0xdd92d0.m) + " · 剧集 " + _0x5cf004(_0xdd92d0.s);
          }
        }).catch(function () {});
      } catch (_0x37dc89) {}
    }
  }
  function _0x98eff4(_0x15bc5d, _0x126280) {
    var _0x4109c1 = _0x15bc5d.querySelector(".lns-srv-detail-name");
    var _0x5c16c6 = _0x15bc5d.querySelector(".lns-srv-detail-name-input");
    if (!_0x4109c1 || !_0x5c16c6) {
      return;
    }
    _0x5c16c6.value = _0x4109c1.textContent;
    _0x4109c1.style.display = "none";
    _0x5c16c6.style.display = "";
    _0x5c16c6.focus();
    _0x5c16c6.select();
    _0x5c16c6.onblur = function () {
      _0x272e5a(_0x15bc5d, _0x126280);
    };
    _0x5c16c6.onkeydown = function (_0x396e22) {
      if (_0x396e22.key === "Enter") {
        _0x396e22.preventDefault();
        _0x396e22.stopPropagation();
        _0x5c16c6.blur();
      }
      if (_0x396e22.key === "Escape") {
        _0x396e22.preventDefault();
        _0x396e22.stopPropagation();
        _0x5c16c6.value = _0x4109c1.textContent;
        _0x5c16c6.blur();
      }
    };
  }
  function _0x272e5a(_0x21fb9c, _0x32b93d) {
    var _0x18e572 = _0x21fb9c.querySelector(".lns-srv-detail-name");
    var _0x5742af = _0x21fb9c.querySelector(".lns-srv-detail-name-input");
    if (!_0x18e572 || !_0x5742af) {
      return;
    }
    var _0x2961c8 = String(_0x5742af.value || "").trim();
    _0x5742af.onblur = null;
    _0x5742af.onkeydown = null;
    _0x5742af.style.display = "none";
    _0x18e572.style.display = "";
    if (!_0x2961c8 || _0x2961c8 === _0x18e572.textContent) {
      return;
    }
    var _0x3fc9e9 = false;
    try {
      if (window.CinemaOSLogin && typeof window.CinemaOSLogin.renameServerByUrl === "function") {
        _0x3fc9e9 = !!window.CinemaOSLogin.renameServerByUrl(_0x32b93d, _0x2961c8);
      }
    } catch (_0x155802) {
      try {
        console.warn("[libNavServer] 重命名异常:", _0x155802);
      } catch (_0x4d402b) {}
    }
    if (!_0x3fc9e9) {
      try {
        if (window._showToast) {
          window._showToast("重命名失败: 未找到该服务器", "⚠️");
        }
      } catch (_0x335b40) {}
      return;
    }
    _0x18e572.textContent = _0x2961c8;
    try {
      _0x16783b();
    } catch (_0x3dae15) {}
    try {
      if (_0x7d1b29.classList.contains("is-open")) {
        _0xe93a34();
      }
    } catch (_0x4e8a22) {}
    try {
      if (_0x2f0b75 && _0x2f0b75.classList.contains("is-open") && _0x10ffba === "media") {
        _0x2f0b75.innerHTML = _0x5df518("media");
        _0x57a544();
        try {
          if (_0x1b0007) {
            var _0x1052bd = _0x1b0007.querySelector(".lib-nav-cat-row[data-cat=\"media\"]");
            if (_0x1052bd) {
              _0x1052bd.classList.add("is-expanded");
            }
          }
        } catch (_0x3fca6c) {}
      }
    } catch (_0x5bb73d) {}
    _0x51cf62(_0x32b93d);
  }
  function _0x51cf62(_0x318d6c) {
    try {
      var _0x5e2cd6 = document.getElementById("lnsSrvDetailOverlay");
      if (!_0x5e2cd6 || !_0x5e2cd6.classList.contains("active")) {
        return;
      }
      var _0x2f4e82 = _0x5e2cd6.getAttribute("data-lns-detail-url") || "";
      if (!_0x2f4e82 || !_0x318d6c || window.pwCanonicalServerKey(_0x2f4e82) !== window.pwCanonicalServerKey(_0x318d6c)) {
        return;
      }
      _0xe461a3(_0x2f4e82);
    } catch (_0x5aef09) {}
  }
  function _0x57a544() {
    if (!_0x2f0b75) {
      return;
    }
    _0x2f0b75.querySelectorAll(".lib-nav-flyout-logout").forEach(function (_0xaa28d9) {
      _0xaa28d9.addEventListener("click", function (_0x5ccdbc) {
        _0x5ccdbc.stopPropagation();
        _0x5ccdbc.preventDefault();
        _0x579ed3(_0xaa28d9.getAttribute("data-fly-logout-url") || "", _0xaa28d9.getAttribute("data-fly-logout-name") || "服务器");
      });
    });
    _0x2f0b75.querySelectorAll(".lns-srv-expand").forEach(function (_0x4d7ba7) {
      _0x4d7ba7.addEventListener("click", function (_0x323476) {
        _0x323476.stopPropagation();
        _0x323476.preventDefault();
        _0xe461a3(_0x4d7ba7.getAttribute("data-lns-expand-url") || "");
      });
    });
    _0x2f0b75.querySelectorAll("[data-lns-expired-logout]").forEach(function (_0x435e58) {
      _0x435e58.addEventListener("click", function (_0x7bd5a0) {
        _0x7bd5a0.stopPropagation();
        _0x7bd5a0.preventDefault();
        _0x579ed3(_0x435e58.getAttribute("data-lns-expired-logout") || "", _0x435e58.getAttribute("data-lns-expired-name") || "服务器");
      });
    });
    _0x2f0b75.querySelectorAll("[data-lns-expired-reload]").forEach(function (_0x123771) {
      _0x123771.addEventListener("click", function (_0x2959f7) {
        _0x2959f7.stopPropagation();
        _0x2959f7.preventDefault();
        _0x100e34(_0x123771.getAttribute("data-lns-expired-reload") || "", _0x123771.getAttribute("data-lns-expired-name") || "服务器");
      });
    });
    _0x2f0b75.querySelectorAll(".lib-nav-flyout-item").forEach(function (_0x1c1359) {
      if (_0x1c1359.classList.contains("lns-srv-card")) {
        function _0x33afae() {
          _0x5eb9e7(_0x1c1359.getAttribute("data-fly-server-url") || "");
        }
        _0x1c1359.addEventListener("pointerenter", _0x33afae, {
          once: true
        });
        _0x1c1359.addEventListener("focus", _0x33afae, {
          once: true
        });
      }
      _0x1c1359.addEventListener("click", function (_0x40971a) {
        _0x40971a.stopPropagation();
        var _0x35388d = _0x40971a.currentTarget;
        if (_0x40971a.target && _0x40971a.target.closest && _0x40971a.target.closest(".lib-nav-flyout-logout, .lns-srv-expand")) {
          return;
        }
        var _0x413a9b = _0x35388d.getAttribute("data-fly-server-url");
        var _0x11bcaf = _0x35388d.getAttribute("data-fly-cloud-type");
        var _0x5e0b2d = _0x35388d.getAttribute("data-fly-local-disk");
        if (_0x413a9b != null) {
          _0x1b373f();
          _0x3d8b93();
          _0x1fad3d(_0x413a9b);
          return;
        }
        if (_0x11bcaf != null) {
          if (_0x35388d.getAttribute("data-fly-configured") === "0") {
            _0x1b373f();
            _0x3d8b93();
            if (typeof window.cd2ShowConfigDialog === "function") {
              window.cd2ShowConfigDialog(_0x11bcaf);
            }
            return;
          }
          _0x1b373f();
          _0x3d8b93();
          _0x8b09bb(_0x11bcaf, null);
          return;
        }
        if (_0x5e0b2d != null) {
          _0x1b373f();
          _0x3d8b93();
          _0x8b09bb("local", _0x5e0b2d);
          return;
        }
      });
    });
  }
  function _0x5dbcae(_0x36124a) {
    if (!_0x2f0b75) {
      return;
    }
    try {
      var _0x383b10 = _0x7d1b29.getBoundingClientRect();
      var _0x589b7a = _0x36124a.getBoundingClientRect();
      _0x2f0b75.style.position = "fixed";
      _0x2f0b75.style.left = Math.round(_0x383b10.right + 8) + "px";
      _0x2f0b75.style.top = Math.round(_0x589b7a.top) + "px";
      _0x2f0b75.style.zIndex = "100001";
    } catch (_0x32e8e2) {}
  }
  function _0x7c731b(_0x17252c, _0x5b9bb5) {
    var _0x134cfe = _0x115940();
    if (_0x10ffba === _0x17252c && _0x134cfe.classList.contains("is-open")) {
      _0x1b373f();
      return;
    }
    if (_0x2fd23f) {
      clearTimeout(_0x2fd23f);
      _0x2fd23f = null;
    }
    _0x134cfe.classList.remove("is-closing");
    _0x10ffba = _0x17252c;
    _0x134cfe.classList.toggle("is-cat-media", _0x17252c === "media");
    try {
      if (_0x1b0007) {
        _0x1b0007.querySelectorAll(".lib-nav-cat-row").forEach(function (_0x5a2725) {
          _0x5a2725.classList.toggle("is-expanded", _0x5a2725.getAttribute("data-cat") === _0x17252c);
        });
      }
    } catch (_0x2937f7) {}
    if (_0x17252c === "local" && !_0x1fa969().length) {
      try {
        var _0x2ffe45 = window.LibContinueWatching;
        if (_0x2ffe45 && typeof _0x2ffe45._lcwLoadCloudDrives === "function") {
          _0x2ffe45._lcwLoadCloudDrives();
        }
      } catch (_0x283a46) {}
      setTimeout(function () {
        if (_0x10ffba === "local" && _0x2f0b75 && _0x2f0b75.classList.contains("is-open")) {
          _0x2f0b75.innerHTML = _0x5df518("local");
          _0x57a544();
        }
      }, 700);
    }
    _0x134cfe.innerHTML = _0x5df518(_0x17252c);
    _0x57a544();
    _0x5dbcae(_0x5b9bb5);
    _0x134cfe.classList.add("is-open");
  }
  function _0x550d4a(_0x3cbd60, _0x882340, _0x1c1585) {
    return "<div class=\"lib-nav-server-item lib-nav-cat-row\" role=\"menuitem\" tabindex=\"0\" data-cat=\"" + _0x3cbd60 + "\"><div class=\"lib-nav-server-item-meta\"><div class=\"lib-nav-server-item-name\">" + _0x514fdf(_0x882340) + "</div><div class=\"lib-nav-server-item-sub\"><span class=\"lib-nav-server-item-sub-type\">" + _0x514fdf(_0x1c1585) + "</span></div></div><svg class=\"lib-nav-server-item-chev-right\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"9 6 15 12 9 18\"/></svg></div>";
  }
  window.addEventListener("lcw:resume-items-updated", function () {
    try {
      if (_0x2f0b75 && _0x10ffba === "media" && _0x2f0b75.classList.contains("is-open")) {
        _0x2f0b75.innerHTML = _0x5df518("media");
        _0x57a544();
      }
    } catch (_0x54708f) {}
  });
  function _0xe93a34() {
    if (!_0x1b0007) {
      return;
    }
    var _0x359d4c = _0x1d7003();
    var _0x2ca7ca = _0x4ca784();
    var _0x357cf8 = _0x45820f();
    try {
      if (window.LibNavServerLastSeen && window.LibNavServerLastSeen.syncFromResumeItems) {
        window.LibNavServerLastSeen.syncFromResumeItems();
      }
    } catch (_0x290034) {}
    var _0x5f13a1 = _0x348e8c();
    var _0x414f07 = _0x5f13a1.length > 0;
    var _0x23c242 = _0x246e68().length;
    var _0x49de8c = _0x550d4a("media", "媒体库", (_0x359d4c.length ? _0x359d4c.length + " 个已连接" : "未登录") + (_0x23c242 ? " · " + _0x23c242 + " 个登录已过期" : "")) + _0x550d4a("cloud", "云盘协议", "CD2 / OpenList / WebDAV") + _0x550d4a("local", "本地磁盘", "本机文件系统") + "<div class=\"lib-nav-cloud-support-note\" style=\"font-size:10px;line-height:1.5;color:rgba(0,0,0,0.45);padding:8px 12px 2px;border-top:1px solid rgba(0,0,0,0.08);margin-top:4px;\">云盘协议当前仅支持 CloudDrive2 / OpenList / WebDAV / 本地磁盘</div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1b0007, _0x49de8c, "set", "I_SERVER_BRANDS")) {
      _0x1b0007.innerHTML = _0x49de8c;
    }
    var _0x51233c = _0x1b0007.querySelectorAll(".lib-nav-cat-row");
    for (var _0x58e268 = 0; _0x58e268 < _0x51233c.length; _0x58e268++) {
      _0x51233c[_0x58e268].addEventListener("click", function (_0x34ee41) {
        _0x34ee41.stopPropagation();
        _0x7c731b(_0x34ee41.currentTarget.getAttribute("data-cat"), _0x34ee41.currentTarget);
      });
    }
    return;
    if (!_0x359d4c.length && !_0x414f07) {
      var _0xb54d6d = "<div data-libnav-addserver=\"1\" role=\"button\" tabindex=\"0\" style=\"padding:14px 12px;color:rgba(255,255,255,0.5);font-size:12px;text-align:center;line-height:1.6;cursor:pointer;\" title=\"点击连接媒体库服务器\">尚未连接任何服务器<br/>点击此处连接 Emby / Jellyfin / Plex</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1b0007, _0xb54d6d, "set", "I_SERVER_BRANDS")) {
        _0x1b0007.innerHTML = _0xb54d6d;
      }
      return;
    }
    var _0x1bcd16 = !_0x7d1b29.classList.contains("url-hidden");
    var _0x37cca6 = "";
    for (var _0x495af8 = 0; _0x495af8 < _0x359d4c.length; _0x495af8++) {
      var _0x4d06f4 = _0x359d4c[_0x495af8];
      var _0x220dc5 = String(_0x4d06f4.url || "").replace(/\/+$/, "").trim();
      var _0x519943 = (_0x4d06f4.type || "emby").toLowerCase();
      var _0xca05e1 = false;
      if (_0x2ca7ca && _0x2ca7ca.indexOf("url:") === 0) {
        _0xca05e1 = window.pwCanonicalServerKey(_0x2ca7ca.substring(4)) === window.pwCanonicalServerKey(_0x220dc5);
      } else if (_0x357cf8) {
        _0xca05e1 = window.pwCanonicalServerKey(_0x220dc5) === _0x357cf8;
      } else if (_0x4d06f4.isPrimary) {
        _0xca05e1 = true;
      }
      var _0x405952 = _0x25a0b7(_0x4d06f4.url);
      var _0x4581a5;
      if (_0x405952) {
        _0x4581a5 = "<span class=\"lib-nav-server-item-avatar has-image\" style=\"background-image:url('" + _0x405952.replace(/'/g, "\\'") + "')\">" + _0x4d176f(_0x519943) + "</span>";
      } else {
        _0x4581a5 = "<span class=\"lib-nav-server-item-avatar\">" + _0x4d176f(_0x519943) + "</span>";
      }
      var _0x2e3aa7 = _0x519943.toUpperCase();
      var _0x2bef34;
      if (_0x1bcd16) {
        _0x2bef34 = "<span class=\"lib-nav-server-item-sub-type\">" + _0x514fdf(_0x2e3aa7) + "</span><span class=\"lib-nav-server-item-sub-sep\"> · </span><span class=\"lib-nav-server-item-sub-url\">" + _0x514fdf(_0x220dc5 || "") + "</span>";
      } else {
        var _0x5ed791 = window.LibNavServerLastSeen && window.LibNavServerLastSeen.get(_0x220dc5) || null;
        var _0x2067cf = window.LibNavServerLastSeen && window.LibNavServerLastSeen.formatRelative(_0x5ed791) || "从未观看";
        var _0x36d315 = window.LibNavServerLastSeen && window.LibNavServerLastSeen.isRecentlyActive(_0x5ed791);
        var _0x47301b = _0x36d315 ? "<span class=\"lib-nav-server-item-sub-dot-active\" aria-hidden=\"true\"></span>" : "<span class=\"lib-nav-server-item-sub-sep\"> · </span>";
        _0x2bef34 = "<span class=\"lib-nav-server-item-sub-type\">" + _0x514fdf(_0x2e3aa7) + "</span>" + _0x47301b + "<span class=\"lib-nav-server-item-sub-time\">" + _0x514fdf(_0x2067cf) + "</span>";
      }
      var _0xbd0faa = "<svg class=\"lib-nav-server-item-check\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg><svg class=\"lib-nav-server-item-chev-right\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"9 6 15 12 9 18\"/></svg>";
      _0x37cca6 += "<div class=\"lib-nav-server-item" + (_0xca05e1 ? " is-current" : "") + "\" role=\"menuitem\" tabindex=\"0\" data-server-url=\"" + _0x220dc5.replace(/"/g, "&quot;") + "\" data-server-index=\"" + _0x495af8 + "\" data-server-type=\"" + _0x514fdf(_0x519943) + "\">" + _0x4581a5 + "<div class=\"lib-nav-server-item-meta\"><div class=\"lib-nav-server-item-name\">" + _0x514fdf(_0x4d06f4.name || "服务器") + "</div><div class=\"lib-nav-server-item-sub\">" + _0x2bef34 + "</div></div>" + _0xbd0faa + "</div>";
    }
    if (_0x414f07) {
      if (_0x359d4c.length) {
        _0x37cca6 += "<div class=\"lib-nav-cloud-section-divider\" style=\"height:1px;background:rgba(255,255,255,0.08);margin:6px 8px 4px;\"></div><div class=\"lib-nav-cloud-section-label\" style=\"font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:rgba(255,255,255,0.42);font-weight:700;padding:6px 12px 4px;\">云盘协议</div>";
      }
      for (var _0x2ef110 = 0; _0x2ef110 < _0x5f13a1.length; _0x2ef110++) {
        var _0x3827ba = _0x5f13a1[_0x2ef110];
        var _0x48c4b9 = _0xe0c85(_0x3827ba.type);
        var _0x3d0984 = _0x48c4b9 ? "<span class=\"lib-nav-server-item-avatar has-image lib-nav-cloud-avatar\" data-cloud-avatar-url=\"" + _0x514fdf(_0x48c4b9) + "\"><i class=\"fa-solid " + _0x3827ba.icon + "\" style=\"font-size:14px;color:rgba(255,255,255,0.82);\"></i></span>" : "<span class=\"lib-nav-server-item-avatar\"><i class=\"fa-solid " + _0x3827ba.icon + "\" style=\"font-size:14px;color:rgba(255,255,255,0.82);\"></i></span>";
        _0x37cca6 += "<div class=\"lib-nav-server-item lib-nav-cloud-item\" role=\"menuitem\" tabindex=\"0\" data-cloud-type=\"" + _0x514fdf(_0x3827ba.type) + "\">" + _0x3d0984 + "<div class=\"lib-nav-server-item-meta\"><div class=\"lib-nav-server-item-name\">" + _0x514fdf(_0x3827ba.name) + "</div><div class=\"lib-nav-server-item-sub\"><span class=\"lib-nav-server-item-sub-type\">" + _0x514fdf(_0x3827ba.sub) + "</span></div></div><svg class=\"lib-nav-server-item-chev-right\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"9 6 15 12 9 18\"/></svg></div>";
      }
    }
    _0x37cca6 += "<div class=\"lib-nav-cloud-support-note\" style=\"font-size:10px;line-height:1.5;color:rgba(255,255,255,0.4);padding:8px 12px 2px;border-top:1px solid rgba(255,255,255,0.06);margin-top:4px;\">云盘协议当前仅支持 CloudDrive2 / OpenList / WebDAV / 本地磁盘</div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1b0007, _0x37cca6, "set", "I_SERVER_BRANDS")) {
      _0x1b0007.innerHTML = _0x37cca6;
    }
    var _0xcb4417 = _0x1b0007.querySelectorAll(".lib-nav-cloud-avatar[data-cloud-avatar-url]");
    for (var _0xe91154 = 0; _0xe91154 < _0xcb4417.length; _0xe91154++) {
      var _0x10d40b = _0xcb4417[_0xe91154].getAttribute("data-cloud-avatar-url") || "";
      _0xcb4417[_0xe91154].style.backgroundImage = _0x10d40b ? "url(\"" + _0x10d40b.replace(/\\/g, "\\\\").replace(/"/g, "\\\"") + "\")" : "";
    }
    var _0x16e625 = _0x1b0007.querySelectorAll(".lib-nav-server-item:not(.lib-nav-cloud-item)");
    for (var _0x481513 = 0; _0x481513 < _0x16e625.length; _0x481513++) {
      _0x16e625[_0x481513].addEventListener("click", _0x1e8a50);
    }
    var _0x4e4310 = _0x1b0007.querySelectorAll(".lib-nav-cloud-item");
    for (var _0x20760a = 0; _0x20760a < _0x4e4310.length; _0x20760a++) {
      _0x4e4310[_0x20760a].addEventListener("click", function (_0x2e7916) {
        _0x2e7916.stopPropagation();
        var _0x349cb4 = _0x2e7916.currentTarget && _0x2e7916.currentTarget.getAttribute("data-cloud-type") || "";
        _0x3d8b93();
        var _0x56c778 = window.LibContinueWatching;
        var _0x12af81 = "cloud:" + _0x349cb4;
        if (_0x56c778 && typeof _0x56c778.enterCloudLibraryView === "function") {
          try {
            _0x56c778.enterCloudLibraryView(_0x12af81);
            try {
              _0x16783b();
            } catch (_0x513ae9) {}
            return;
          } catch (_0x50de95) {
            try {
              console.warn("[libNavServer] 云盘驱动失败, 回退跳转云盘页:", _0x50de95);
            } catch (_0x112e69) {}
          }
        }
        try {
          if (typeof window.pwSwitchPage === "function") {
            window.pwSwitchPage("cloudbrowser");
          } else if (typeof window.pwNavigateTo === "function") {
            window.pwNavigateTo("cloudbrowser");
          }
        } catch (_0x410d15) {
          try {
            console.warn("[libNavServer] 云盘跳转失败:", _0x410d15);
          } catch (_0x2b57aa) {}
        }
      });
    }
  }
  function _0x514fdf(_0x4a36ad) {
    return String(_0x4a36ad == null ? "" : _0x4a36ad).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function _0x1e8a50(_0x10764f) {
    _0x10764f.stopPropagation();
    var _0x38ace9 = _0x10764f.currentTarget;
    var _0x3325e0 = _0x38ace9.getAttribute("data-server-url");
    if (!_0x3325e0) {
      return;
    }
    _0x1fad3d(_0x3325e0);
    _0x3d8b93();
  }
  function _0x1fad3d(_0x24a27b) {
    var _0x4ef266 = String(_0x24a27b).replace(/\/+$/, "").trim();
    var _0x6668d0 = _0x1d7003();
    var _0x5ebb08 = null;
    for (var _0x29b8e1 = 0; _0x29b8e1 < _0x6668d0.length; _0x29b8e1++) {
      if (String(_0x6668d0[_0x29b8e1].url || "").replace(/\/+$/, "").trim() === _0x4ef266) {
        _0x5ebb08 = _0x6668d0[_0x29b8e1];
        break;
      }
    }
    try {
      if (!_0x5ebb08 || typeof window.libSwitchActiveServer !== "function") {
        throw new Error("媒体库服务器切换事务尚未就绪");
      }
      Promise.resolve(window.libSwitchActiveServer(_0x5ebb08, {
        source: "libNavServerBtn",
        persistChoice: true
      })).then(function (_0x300ad0) {
        if (_0x300ad0 && _0x300ad0.success === false && _0x300ad0.reason !== "superseded") {
          throw new Error(_0x300ad0.reason || "服务器切换失败");
        }
      }).catch(function (_0x585601) {
        try {
          console.error("[libNavServer] 服务器切换失败:", _0x585601);
        } catch (_0x3f17a5) {}
        try {
          if (typeof window._showToast === "function") {
            window._showToast("媒体库服务器切换失败，请重试", "⚠️");
          }
        } catch (_0x40e72a) {}
      });
    } catch (_0x4fc420) {
      try {
        console.error("[libNavServer] 无法启动服务器切换事务:", _0x4fc420);
      } catch (_0x4eb497) {}
      try {
        if (typeof window._showToast === "function") {
          window._showToast(!_0x5ebb08 ? "该服务器当前不可用(可能登录已过期), 请重新登录后再试" : "媒体库服务器切换失败，请重试", "⚠️");
        }
      } catch (_0x3ad1cc) {}
    }
    try {
      var _0x4e3a1b = window.LibContinueWatching;
      if (_0x4e3a1b && typeof _0x4e3a1b.filterByServer === "function" && typeof _0x4e3a1b.getConnectedServers === "function") {
        var _0x5098f1 = _0x4e3a1b._libCloudActive === true;
        _0x4e3a1b._libCloudActive = false;
        _0x4e3a1b._libCloudActiveType = null;
        _0x4e3a1b._libCloudActiveDisk = null;
        try {
          if (typeof window.libHideCloudCategoryArea === "function") {
            window.libHideCloudCategoryArea();
          }
        } catch (_0x5907c8) {}
        var _0x3339d5 = _0x4e3a1b.getConnectedServers() || [];
        var _0x380aca = false;
        for (var _0x5c8669 = 0; _0x5c8669 < _0x3339d5.length; _0x5c8669++) {
          var _0x3b7c7f = _0x3339d5[_0x5c8669];
          if (_0x3b7c7f && !_0x3b7c7f._cloud && String(_0x3b7c7f.url || "").replace(/\/+$/, "").trim() === _0x4ef266) {
            _0x380aca = true;
            break;
          }
        }
        if (_0x380aca && _0x5098f1) {
          _0x4e3a1b.filterByServer("url:" + _0x4ef266);
        }
      }
    } catch (_0x3a1a76) {
      try {
        console.warn("[libNavServer] 续播卡片对称过滤失败:", _0x3a1a76);
      } catch (_0x31f6d7) {}
    }
    _0x16783b();
  }
  function _0x204eae() {
    try {
      if (_0x7d1b29.parentNode !== document.body) {
        document.body.appendChild(_0x7d1b29);
      }
      var _0x383646 = _0x24d09f.getBoundingClientRect();
      _0x7d1b29.style.position = "fixed";
      _0x7d1b29.style.top = Math.round(_0x383646.bottom + 8) + "px";
      _0x7d1b29.style.left = Math.round(_0x383646.left) + "px";
      _0x7d1b29.style.right = "auto";
      _0x7d1b29.style.zIndex = "100000";
    } catch (_0x504aeb) {}
  }
  function _0x23c288() {
    try {
      if (typeof window._pwCloseAnchoredMenus === "function") {
        window._pwCloseAnchoredMenus("libnav");
      }
    } catch (_0x43ca39) {}
    if (_0x2500e2) {
      clearTimeout(_0x2500e2);
      _0x2500e2 = null;
    }
    _0x7d1b29.classList.remove("is-closing");
    _0xe93a34();
    _0x204eae();
    _0x7d1b29.classList.add("is-open");
    _0x24d09f.setAttribute("aria-expanded", "true");
  }
  function _0x3d8b93() {
    if (_0x7d1b29.classList.contains("is-open")) {
      _0x7d1b29.classList.remove("is-open");
      _0x7d1b29.classList.add("is-closing");
      if (_0x2500e2) {
        clearTimeout(_0x2500e2);
      }
      _0x2500e2 = setTimeout(function () {
        _0x7d1b29.classList.remove("is-closing");
        _0x2500e2 = null;
      }, 200);
    } else {
      _0x7d1b29.classList.remove("is-open");
    }
    _0x24d09f.setAttribute("aria-expanded", "false");
    try {
      _0x1b373f();
    } catch (_0x5bb8d7) {}
  }
  try {
    window.libNavServerCloseDropdown = _0x3d8b93;
  } catch (_0x19d77b) {}
  function _0x461caa(_0x394dc9) {
    if (_0x394dc9) {
      _0x394dc9.stopPropagation();
      _0x394dc9.preventDefault();
    }
    if (_0x7d1b29.classList.contains("is-open")) {
      _0x3d8b93();
    } else {
      _0x23c288();
    }
  }
  document.addEventListener("click", function (_0x2aa249) {
    if (!_0x7d1b29.classList.contains("is-open")) {
      return;
    }
    if (_0x2aa249.target.closest("#libNavServerDropdown")) {
      return;
    }
    if (_0x2aa249.target.closest("#libNavServerBtn")) {
      return;
    }
    _0x3d8b93();
  });
  document.addEventListener("keydown", function (_0x3c0f2d) {
    if (_0x3c0f2d.key === "Escape" && _0x7d1b29.classList.contains("is-open")) {
      _0x3d8b93();
    }
  });
  _0x24d09f.addEventListener("click", _0x461caa);
  document.addEventListener("click", function (_0x58a044) {
    var _0xcd12d6 = _0x58a044.target && _0x58a044.target.closest && _0x58a044.target.closest("[data-libnav-addserver]");
    if (!_0xcd12d6) {
      return;
    }
    if (_0x58a044.target.closest(".lns-srv-expired-actions")) {
      return;
    }
    _0x58a044.stopPropagation();
    try {
      if (typeof _0x3d8b93 === "function") {
        _0x3d8b93();
      }
    } catch (_0x1a22b2) {}
    try {
      if (_0xcd12d6.getAttribute("data-libnav-addserver") === "form" && typeof CinemaOSLogin !== "undefined" && typeof CinemaOSLogin.openAddServerForm === "function") {
        CinemaOSLogin.openAddServerForm();
      } else if (typeof window.showMediaLibLogin === "function") {
        window.showMediaLibLogin();
      } else if (typeof CinemaOSLogin !== "undefined" && typeof CinemaOSLogin.show === "function") {
        CinemaOSLogin.show();
      }
    } catch (_0x506af3) {
      console.warn("[uiA8-6] 空态添加服务器入口失败:", _0x506af3);
    }
  }, true);
  var _0x7fa139 = document.getElementById("libNavUrlToggle");
  var _0xc153a9 = "libNavUrlVisible";
  function _0x3ffac8(_0x3db21a) {
    if (!_0x7d1b29) {
      return;
    }
    if (_0x3db21a) {
      _0x7d1b29.classList.remove("url-hidden");
    } else {
      _0x7d1b29.classList.add("url-hidden");
    }
    if (_0x7fa139) {
      _0x7fa139.setAttribute("aria-pressed", _0x3db21a ? "true" : "false");
      var _0x1b7e3c = _0x3db21a ? "服务器地址：已显示" : "服务器地址：已隐藏";
      _0x7fa139.setAttribute("title", _0x1b7e3c);
      _0x7fa139.setAttribute("aria-label", _0x1b7e3c);
      var _0x20faff = _0x7fa139.querySelector(".lib-nav-url-toggle-label");
      if (_0x20faff) {
        _0x20faff.textContent = "地址";
      }
    }
  }
  var _0x2c3ed8 = false;
  try {
    _0x2c3ed8 = localStorage.getItem(_0xc153a9) === "true";
  } catch (_0x1dabfd) {}
  _0x3ffac8(_0x2c3ed8);
  if (_0x7fa139) {
    _0x7fa139.addEventListener("click", function (_0x1dc458) {
      _0x1dc458.stopPropagation();
      var _0x565a88 = _0x7d1b29.classList.contains("url-hidden");
      var _0x518fc8 = _0x565a88;
      _0x3ffac8(_0x518fc8);
      try {
        localStorage.setItem(_0xc153a9, _0x518fc8 ? "true" : "false");
      } catch (_0x1f2550) {}
      if (_0x7d1b29.classList.contains("is-open")) {
        _0xe93a34();
      }
      if (_0x2f0b75 && _0x2f0b75.classList.contains("is-open") && _0x10ffba) {
        _0x2f0b75.innerHTML = _0x5df518(_0x10ffba);
        _0x57a544();
        try {
          if (_0x1b0007) {
            var _0x1083b6 = _0x1b0007.querySelector(".lib-nav-cat-row[data-cat=\"" + _0x10ffba + "\"]");
            if (_0x1083b6) {
              _0x1083b6.classList.add("is-expanded");
            }
          }
        } catch (_0x1a7cc1) {}
      }
    });
  }
  window.addEventListener("emby-connection-changed", function (_0x296a3c) {
    _0x16783b();
    if (_0x7d1b29.classList.contains("is-open")) {
      _0xe93a34();
    }
  });
  window.addEventListener("serverAdded", function (_0x40b3f) {
    _0x16783b();
    if (_0x7d1b29.classList.contains("is-open")) {
      _0xe93a34();
    }
  });
  window.addEventListener("serverIconChanged", function (_0x6dfa8c) {
    _0x16783b();
    if (_0x7d1b29.classList.contains("is-open")) {
      _0xe93a34();
    }
    if (_0x2f0b75 && _0x2f0b75.classList.contains("is-open") && _0x10ffba === "media") {
      _0x2f0b75.innerHTML = _0x5df518("media");
      _0x57a544();
      try {
        if (_0x1b0007) {
          var _0x122053 = _0x1b0007.querySelector(".lib-nav-cat-row[data-cat=\"media\"]");
          if (_0x122053) {
            _0x122053.classList.add("is-expanded");
          }
        }
      } catch (_0x5293ae) {}
    }
    try {
      _0x51cf62(_0x6dfa8c && _0x6dfa8c.detail && _0x6dfa8c.detail.serverUrl || "");
    } catch (_0x20c260) {}
  });
  window.addEventListener("cloudAvatarChanged", function (_0x381630) {
    if (_0x7d1b29.classList.contains("is-open")) {
      _0xe93a34();
    }
  });
  window.addEventListener("storage", function (_0x3a3abd) {
    if (_0x3a3abd.key === "libContinueServerChoice") {
      _0x16783b();
    }
    if (_0x3a3abd.key === "cinema_cloud_avatars_v1" && _0x7d1b29.classList.contains("is-open")) {
      _0xe93a34();
    }
  });
  function _0x47d00a() {
    _0x16783b();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x47d00a);
  } else {
    setTimeout(_0x47d00a, 100);
  }
  window.addEventListener("lib-page-shown", _0x16783b);
})();