/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/cloud-browser-v12.js
 * 全局导出: cbCurrentHero, _cbLastHeroPathByDir, cbGetCloudSourceKey, cbTmdbPersistentKey, cbHomeIsSelectedScanRoot, pwHomeCloudSelectionChanged, cd2ClearConfigSilent, _clShowConfirmDialog, cd2ShowConfigDialog, cd2GetWebdavAccounts, cd2GetSmbAccounts, cd2SetActiveWebdavAccount, cd2SetActiveSmbAccount, cd2RemoveWebdavAccount
 * IPC 命令: cloud-folder-favorites-write, nas-smb-list, nas-sftp-list, local-list-dir, cloud-folder-favorites-read, local-list-drives, nas-smb-connect, nas-sftp-connect, ffmpeg-probe, opensubtitles-compute-moviehash, opensubtitles-request, webdav-propfind, nas-dlna-browse, nas-sftp-get-play-url
 * DOM 锚点: #cbHeroBg, #cbHeroImgA, #cbHeroImgB, #cbHeroLogo, #cbHeroTitle, #cbHeroYear, #cbHeroGenre, #cbHeroDuration, #cbHeroSize, #cbHeroRating, #cbHeroDesc, #cbHeroBadges, #cbFilesGrid, #cbHeroFavoriteBtn
 * 中文文案: [cbLoadConfig] SMB配置读取失败:, [cbLoadConfig] SFTP配置读取失败:, 已取消收藏文件夹, 已收藏文件夹, 请进入具体影视文件夹后再设为媒体库, 媒体库模块尚未就绪, 媒体库目录保存失败, 已更新媒体库目录:, 已加入媒体库目录:, DLNA目录校验失败, 目录校验失败, 本地目录校验失败
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function initCloudBrowser() {
  'use strict';

  const _0x177080 = window.PolarisMatchPolicy;
  if (!_0x177080 || typeof _0x177080.decideSearch !== "function" || typeof _0x177080.decideAuthority !== "function" || typeof _0x177080.attachAccepted !== "function" || typeof _0x177080.toUnresolvedResult !== "function" || typeof _0x177080.isAcceptedIdentity !== "function" || typeof _0x177080.isUnresolved !== "function" || typeof _0x177080.chooseUnresolved !== "function") {
    throw new Error("PolarisMatchPolicy must load before cloud-browser-v12.js");
  }
  function _0x185d75(_0x354f3c) {
    if (!_0x354f3c || typeof _0x354f3c !== "string") {
      if (_0x354f3c == null) {
        return "";
      } else {
        return _0x354f3c;
      }
    }
    if (_0x354f3c === "/") {
      return "/";
    }
    return _0x354f3c.split("/").map(function (_0x1fff1e) {
      if (_0x1fff1e) {
        return encodeURIComponent(_0x1fff1e).replace(/%2F/gi, "/");
      } else {
        return "";
      }
    }).join("/");
  }
  const _0x9928a1 = "cinema_cloud_browser_config";
  const _0x262531 = "cinema_cloud_favorites";
  const _0x505f86 = "cinema_cloud_folder_favorites_v1";
  const _0x498b7b = "cinema_cloud_last_location_v1";
  const _0x2250ac = "cinema_cloud_last_active_source_v1";
  const _0x8f4be4 = "cinema_cloud_search_history_v1";
  let _0x99b214 = "cd2";
  let _0x50de36 = "/";
  let _0x5168c2 = false;
  let _0x3e8644 = {
    smb: "",
    sftp: ""
  };
  let _0x43fb43 = {
    cd2: false,
    openlist: false
  };
  let _0x518fa6 = null;
  let _0xd873e8 = {
    cd2: null,
    openlist: null
  };
  let _0xe7cbbb = ["/"];
  let _0x5cedbb = "all";
  let _0x152363 = "";
  let _0x14a606 = "name";
  try {
    const _0x130117 = localStorage.getItem("cb_sort_mode");
    if (_0x130117 === "time" || _0x130117 === "size" || _0x130117 === "type" || _0x130117 === "name") {
      _0x14a606 = _0x130117;
    }
  } catch (_0x272e5b) {}
  const _0x1c4fde = Object.freeze({
    name: 1,
    time: 1,
    size: 1,
    type: 1
  });
  let _0x186df3 = Object.assign({}, _0x1c4fde);
  try {
    const _0x1abd7c = JSON.parse(localStorage.getItem("cb_sort_dir") || "null");
    if (_0x1abd7c && typeof _0x1abd7c === "object") {
      ["name", "time", "size", "type"].forEach(function (_0x515faf) {
        if (_0x1abd7c[_0x515faf] === 1 || _0x1abd7c[_0x515faf] === -1) {
          _0x186df3[_0x515faf] = _0x1abd7c[_0x515faf];
        }
      });
    }
  } catch (_0x1c700e) {}
  let _0x5c2d38 = false;
  let _0x52763a = 0;
  let _0x5c0d89 = 0;
  let _0xd9cc08 = "";
  let _0x54895f = 0;
  let _0x25913f = null;
  let _0x209f42 = [];
  let _0x4788cc = false;
  let _0x748d34 = null;
  const _0x5ae5f3 = 8;
  const _0x3f5bd9 = 3000;
  const _0x41d531 = 200;
  let _0x24668c = [];
  let _0x4bcd67 = [];
  let _0x4b4521 = [];
  const _0x21d245 = new Map();
  const _0x121b2a = new Map();
  const _0x489e1c = new Map();
  let _0x1e47c2 = [];
  let _0x195d28 = null;
  let _0x381058 = ["0"];
  window.cbCurrentHero = null;
  const _0x54fd07 = new Map();
  const _0x4bed1d = new Map();
  const _0x3fc6d0 = "cb_season_";
  const _0x528ef3 = new Map();
  function _0x55b373() {
    if (window.CB_EP_DEBUG) {
      try {
        console.log.apply(console, ["[CB-Ep]"].concat(Array.prototype.slice.call(arguments)));
      } catch (_0x92b7dc) {}
    }
  }
  function _0x39e940() {
    try {
      function _0x51ad14(_0x878bd) {
        try {
          const _0x1ccb42 = JSON.parse(localStorage.getItem(_0x878bd) || "{}");
          if (_0x1ccb42 && typeof _0x1ccb42 === "object" && !Array.isArray(_0x1ccb42)) {
            return _0x1ccb42;
          } else {
            return {};
          }
        } catch (_0x7ea4ed) {
          return {};
        }
      }
      const _0x386dfe = _0x51ad14("cinema_cd2_config");
      const _0x546e65 = _0x51ad14("cinema_cloud_configs");
      const _0x182d6e = _0x51ad14("cinema_cloud_config");
      let _0x131bfd = {};
      let _0x3b4f6f = {};
      try {
        _0x131bfd = NASConfigCrypto.loadSMB();
      } catch (_0x50ce2b) {
        console.warn("[cbLoadConfig] SMB配置读取失败:", _0x50ce2b.message);
      }
      try {
        _0x3b4f6f = NASConfigCrypto.loadSFTP();
      } catch (_0x4be057) {
        console.warn("[cbLoadConfig] SFTP配置读取失败:", _0x4be057.message);
      }
      try {
        if (!_0x131bfd || !_0x131bfd.ip && !Array.isArray(_0x131bfd.accounts)) {
          _0x131bfd = JSON.parse(localStorage.getItem("cb_smb_config") || "{}") || {};
        }
      } catch (_0x56d6c5) {}
      try {
        if (!_0x3b4f6f || !_0x3b4f6f.host) {
          _0x3b4f6f = JSON.parse(localStorage.getItem("cb_sftp_config") || "{}") || {};
        }
      } catch (_0x4b6de1) {}
      function _0x24c159(_0x27472d, _0x2daac1) {
        if (!_0x27472d || typeof _0x27472d !== "object") {
          return {};
        }
        const _0x375665 = String(_0x27472d.url || _0x27472d.baseUrl || "").trim();
        if (!_0x375665) {
          return {};
        }
        const _0x3688d3 = Object.assign({}, _0x27472d, {
          url: _0x375665,
          username: _0x27472d.username || "",
          password: _0x27472d.password || "",
          rootPath: _0x27472d.rootPath || "/"
        });
        if (!_0x3688d3.mode && _0x2daac1) {
          _0x3688d3.mode = _0x2daac1;
        }
        return _0x3688d3;
      }
      function _0x1c2324(_0x4bc649, _0x3791fb) {
        for (let _0x11ded4 = 0; _0x11ded4 < _0x4bc649.length; _0x11ded4++) {
          const _0x54c543 = _0x24c159(_0x4bc649[_0x11ded4], _0x3791fb);
          if (_0x54c543.url) {
            return _0x54c543;
          }
        }
        return {};
      }
      const _0x29519e = _0x1c2324([_0x386dfe && _0x386dfe.type !== "openlist" ? _0x386dfe : null, _0x546e65.cd2, _0x182d6e.cd2], "");
      const _0xf37aa9 = _0x1c2324([_0x546e65.openlist, _0x182d6e.openlist], "webdav");
      const _0x1e6318 = _0x1c2324([_0x546e65.webdav, _0x182d6e.webdav], "webdav");
      return {
        cd2: _0x29519e,
        openlist: _0xf37aa9,
        webdav: _0x1e6318,
        smb: _0x131bfd,
        sftp: _0x3b4f6f,
        dlna: {
          discovered: _0x1e47c2.length > 0
        }
      };
    } catch {
      return {
        cd2: {},
        openlist: {},
        webdav: {},
        smb: {},
        sftp: {},
        dlna: {}
      };
    }
  }
  function _0x59e452() {
    try {
      return JSON.parse(localStorage.getItem(_0x262531) || "[]");
    } catch {
      return [];
    }
  }
  function _0x3b9c66(_0x13f1df) {
    try {
      localStorage.setItem(_0x262531, JSON.stringify(_0x13f1df));
    } catch {}
  }
  function _0x1b4a25(_0x225864, _0x4a29d6) {
    try {
      return JSON.parse(_0x225864);
    } catch (_0x530703) {
      return _0x4a29d6;
    }
  }
  function _0x5850ac(_0x53deb4) {
    if (_0x53deb4 === null || _0x53deb4 === undefined) {
      return "/";
    }
    var _0x34d1a4 = String(_0x53deb4).trim();
    if (!_0x34d1a4) {
      return "/";
    }
    _0x34d1a4 = _0x34d1a4.replace(/\\/g, "/");
    _0x34d1a4 = _0x34d1a4.replace(/\/+/g, "/");
    if (_0x34d1a4 !== "/" && !_0x34d1a4.startsWith("/")) {
      _0x34d1a4 = "/" + _0x34d1a4;
    }
    if (_0x34d1a4.length > 1) {
      _0x34d1a4 = _0x34d1a4.replace(/\/+$/g, "");
    }
    return _0x34d1a4 || "/";
  }
  function _0x73fc6(_0x15803e) {
    var _0x241d9f = _0x5850ac(_0x15803e);
    if (_0x241d9f === "/") {
      return "/";
    }
    var _0x2a3b38 = _0x241d9f.lastIndexOf("/");
    if (_0x2a3b38 <= 0) {
      return "/";
    }
    return _0x241d9f.slice(0, _0x2a3b38) || "/";
  }
  function _0x1fdaed(_0x1aed53, _0x3df252) {
    if (_0x3df252 === "dlna") {
      return String(_0x1aed53 || "0");
    }
    if (_0x3df252 === "smb") {
      return String(_0x1aed53 || "");
    }
    if (_0x3df252 === "local") {
      return String(_0x1aed53 || "");
    }
    return _0x5850ac(_0x1aed53);
  }
  function _0x380020(_0x223674, _0x779d14, _0x50d31b) {
    try {
      const _0xb39d85 = _0x223674 || _0x99b214 || "cd2";
      const _0xe0c348 = _0x1fdaed(_0x779d14 || _0x50de36 || "/", _0xb39d85);
      let _0x35175c = _0x50d31b || "default";
      if (_0xb39d85 === "dlna" && _0x195d28 && _0x195d28.controlUrl) {
        if (!_0x50d31b) {
          _0x35175c = _0x195d28.controlUrl;
        }
      } else if (!_0x50d31b) {
        const _0x22e436 = _0x39e940()[_0xb39d85] || {};
        _0x35175c = _0x57e021(_0xb39d85, _0x22e436, null);
      }
      return _0xb39d85 + "::" + _0x35175c + "::" + _0xe0c348;
    } catch (_0x497616) {
      return String(_0x223674 || _0x99b214 || "cd2") + "::" + String(_0x779d14 || _0x50de36 || "/");
    }
  }
  function _0x423c50(_0xa0000, _0x36c63f) {
    _0x3100ac();
    _0x5c0d89++;
    _0xd9cc08 = _0x380020(_0xa0000, _0x36c63f);
    window.cbCurrentHero = null;
    try {
      const _0x5532d0 = document.getElementById("cbHeroBg");
      const _0x4e9ca3 = document.getElementById("cbHeroImgA");
      const _0x187c3e = document.getElementById("cbHeroImgB");
      if (_0x5532d0) {
        _0x5532d0.style.backgroundImage = "";
      }
      if (_0x4e9ca3) {
        _0x4e9ca3.classList.remove("is-active");
        _0x4e9ca3.removeAttribute("src");
      }
      if (_0x187c3e) {
        _0x187c3e.classList.remove("is-active");
        _0x187c3e.removeAttribute("src");
      }
      try {
        _0x4a4b48();
      } catch (_0x135237) {}
      const _0x6f7a0e = document.getElementById("cbHeroLogo");
      if (_0x6f7a0e) {
        _0x6f7a0e.classList.remove("active");
        _0x6f7a0e.style.display = "none";
        _0x6f7a0e.removeAttribute("src");
      }
      const _0x1f8fa6 = document.getElementById("cbHeroTitle");
      const _0x3f27b2 = document.getElementById("cbHeroYear");
      const _0x1b035a = document.getElementById("cbHeroGenre");
      const _0x296b2e = document.getElementById("cbHeroDuration");
      const _0x212593 = document.getElementById("cbHeroSize");
      const _0x557445 = document.getElementById("cbHeroRating");
      const _0x17ac07 = document.getElementById("cbHeroDesc");
      const _0x40dd58 = document.getElementById("cbHeroBadges");
      if (_0x1f8fa6) {
        _0x1f8fa6.textContent = "";
      }
      if (_0x3f27b2) {
        _0x3f27b2.textContent = "";
      }
      if (_0x1b035a) {
        _0x1b035a.textContent = "";
      }
      if (_0x296b2e) {
        _0x296b2e.textContent = "";
      }
      if (_0x212593) {
        _0x212593.textContent = "";
      }
      if (_0x557445) {
        _0x557445.textContent = "--";
      }
      if (_0x17ac07) {
        _0x17ac07.textContent = "";
      }
      if (_0x40dd58) {
        if (!window.PolarisSolid || !window.PolarisSolid.routeCbHeroBadgesClear || !window.PolarisSolid.routeCbHeroBadgesClear(_0x40dd58)) {
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x40dd58, "", "set", "I_CLOUD_BROWSER")) {
            _0x40dd58.innerHTML = "";
          }
        }
      }
    } catch (_0x340ac6) {}
  }
  function _0xa4533c(_0x5733a2, _0x166554) {
    return _0x5733a2 === _0x5c0d89 && _0x166554 === _0xd9cc08;
  }
  function _0x4d146b(_0x10fa7c) {
    window._cbLastHeroPathByDir = window._cbLastHeroPathByDir || {};
    var _0x29265f = window.cbCurrentHero && _0x24668c.indexOf(window.cbCurrentHero) >= 0 ? window.cbCurrentHero : null;
    var _0xdc098c = null;
    if (!_0x29265f) {
      try {
        var _0x3b9181 = window._cbLastHeroPathByDir[_0xd9cc08];
        if (_0x3b9181) {
          _0xdc098c = _0x24668c.find(function (_0x3bcc16) {
            return _0x3bcc16 && _0x3bcc16.path === _0x3b9181;
          }) || null;
        }
      } catch (_0x5dcb45) {}
    }
    var _0x38db90 = _0x29265f || _0xdc098c || (_0x24668c.length > 0 ? _0x24668c[0] : null);
    if (!_0x38db90) {
      _0x4e3a6f();
      return;
    }
    if (_0x10fa7c || !_0x29265f || window.cbCurrentHero !== _0x38db90) {
      var _0xe398f9 = false;
      try {
        _0xe398f9 = !!window._cbHeroClickedByDir && !!window._cbHeroClickedByDir[_0xd9cc08];
      } catch (_0x111388) {}
      _0x11e623(_0x38db90, {
        seriesLevel: !_0xe398f9
      });
    }
  }
  function _0x5238c7(_0x65cbbc, _0x5b5904) {
    if (_0x5b5904 === "dlna") {
      return "";
    }
    if (_0x5b5904 === "smb") {
      var _0x4ebe4c = String(_0x65cbbc || "");
      var _0x152e96 = Math.max(_0x4ebe4c.lastIndexOf("/"), _0x4ebe4c.lastIndexOf("\\"));
      if (_0x152e96 <= 0) {
        return _0x4ebe4c;
      }
      return _0x4ebe4c.slice(0, _0x152e96);
    }
    if (_0x5b5904 === "local") {
      var _0x33ede8 = String(_0x65cbbc || "");
      if (/^[A-Za-z]:[\\/]?$/.test(_0x33ede8)) {
        return _0x33ede8;
      }
      var _0x22465b = Math.max(_0x33ede8.lastIndexOf("/"), _0x33ede8.lastIndexOf("\\"));
      if (_0x22465b <= 0) {
        return _0x33ede8;
      }
      var _0x334360 = _0x33ede8.slice(0, _0x22465b);
      if (/^[A-Za-z]:$/.test(_0x334360)) {
        _0x334360 += "\\";
      }
      return _0x334360;
    }
    return _0x73fc6(_0x65cbbc);
  }
  function _0x55ffb2(_0x1d78bf, _0x1b63bc) {
    if (_0x1b63bc === "dlna") {
      return null;
    }
    var _0x4e029a = _0x1fdaed(_0x1d78bf, _0x1b63bc);
    var _0xc163c4 = [_0x4e029a];
    var _0x587f8d = _0x4e029a;
    var _0x7578db = 50;
    while (_0x7578db-- > 0) {
      var _0x2a20ce = _0x5238c7(_0x587f8d, _0x1b63bc);
      if (_0x2a20ce === _0x587f8d || _0x2a20ce === null || _0x2a20ce === undefined) {
        break;
      }
      _0xc163c4.unshift(_0x2a20ce);
      _0x587f8d = _0x2a20ce;
    }
    if (_0xc163c4.length >= 2 && _0xc163c4[0] === _0xc163c4[1]) {
      _0xc163c4.shift();
    }
    return _0xc163c4;
  }
  function _0x55a0bd(_0x17210d) {
    var _0x3d461f = String(_0x17210d || "");
    var _0x10d8b5 = 2166136261;
    for (var _0x678970 = 0; _0x678970 < _0x3d461f.length; _0x678970++) {
      _0x10d8b5 ^= _0x3d461f.charCodeAt(_0x678970);
      _0x10d8b5 += (_0x10d8b5 << 1) + (_0x10d8b5 << 4) + (_0x10d8b5 << 7) + (_0x10d8b5 << 8) + (_0x10d8b5 << 24);
    }
    return ("00000000" + (_0x10d8b5 >>> 0).toString(16)).slice(-8);
  }
  function _0x57e021(_0x5c511a, _0x5b4c1c, _0x1198d4) {
    var _0x325ae9 = _0x5c511a || _0x99b214 || "cd2";
    var _0x1d8d0f = _0x5b4c1c || _0x39e940()[_0x325ae9] || {};
    var _0x3ba8de = [_0x325ae9];
    if (_0x325ae9 === "smb") {
      _0x3ba8de.push(_0x1d8d0f.ip || "", _0x1d8d0f.share || "", _0x1d8d0f.username || "");
    } else if (_0x325ae9 === "sftp") {
      _0x3ba8de.push(_0x1d8d0f.host || "", _0x1d8d0f.port || "", _0x1d8d0f.username || "");
    } else if (_0x325ae9 === "dlna") {
      _0x3ba8de.push(_0x1198d4 && _0x1198d4.controlUrl || _0x195d28 && _0x195d28.controlUrl || "");
    } else if (_0x325ae9 === "local") {
      _0x3ba8de.push("local-filesystem");
    } else {
      _0x3ba8de.push(_0x1d8d0f.url || "", _0x1d8d0f.username || "");
    }
    return _0x325ae9 + ":" + _0x55a0bd(_0x3ba8de.join("|").toLowerCase());
  }
  function _0x52232e(_0x195138) {
    return /^(?:cd2|openlist|webdav|smb|sftp):[0-9a-f]{8}$/i.test(String(_0x195138 || "").trim());
  }
  function _0x3c2eda(_0x19a796, _0x51a693, _0x2db4ca, _0x4b1487) {
    var _0x387282 = _0x51a693 || _0x57e021(_0x2db4ca || _0x99b214 || "cd2", _0x4b1487 || null);
    return String(_0x387282) + "::" + String(_0x19a796 || "");
  }
  function _0x56cde7(_0x58005c, _0x21737f, _0x5dfb00, _0xf47e0e) {
    return "cb_v2::" + _0x3c2eda(_0x58005c, _0x5dfb00, _0x21737f, _0xf47e0e);
  }
  try {
    window.cbGetCloudSourceKey = _0x57e021;
    window.cbTmdbPersistentKey = _0x56cde7;
  } catch (_0x4040f2) {}
  function _0x3c7cb0(_0x277f73) {
    if (!_0x277f73 || typeof _0x277f73 !== "object") {
      return null;
    }
    var _0x3df440 = _0x277f73.cloudType || _0x277f73.type || "cd2";
    var _0x564fc3 = _0x1fdaed(_0x3df440 === "dlna" ? _0x277f73.path || _0x277f73.objectId || "0" : _0x277f73.path || "/", _0x3df440);
    var _0x48d7ea = _0x277f73.sourceKey || _0x57e021(_0x3df440, null, _0x277f73);
    var _0x3fae97 = String(_0x564fc3 || "").split(/[\\/]/);
    var _0x4e1afc = String(_0x277f73.name || _0x277f73.title || (_0x564fc3 === "/" ? "根目录" : _0x3fae97[_0x3fae97.length - 1]) || "未命名文件夹");
    var _0x17c2e4 = _0x277f73.parentPath !== undefined && _0x277f73.parentPath !== null && _0x277f73.parentPath !== "" ? _0x277f73.parentPath : _0x5238c7(_0x564fc3, _0x3df440);
    return {
      id: _0x277f73.id || _0x3df440 + ":" + _0x48d7ea + ":" + _0x564fc3,
      cloudType: _0x3df440,
      sourceKey: _0x48d7ea,
      name: _0x4e1afc,
      path: _0x564fc3,
      parentPath: _0x3df440 === "dlna" ? String(_0x277f73.parentPath || "") : _0x1fdaed(_0x17c2e4, _0x3df440),
      deviceKey: _0x277f73.deviceKey || _0x277f73.controlUrl || "",
      stack: Array.isArray(_0x277f73.stack) ? _0x277f73.stack.slice(0) : undefined,
      addedAt: Number(_0x277f73.addedAt) || Date.now(),
      lastVerifiedAt: Number(_0x277f73.lastVerifiedAt) || 0
    };
  }
  function _0xe3e6f7(_0x45c527) {
    var _0x375ce4 = _0x45c527 && _0x45c527.cloudType || _0x99b214 || "cd2";
    var _0x2a2f98 = _0x1fdaed(_0x375ce4 === "dlna" ? _0x45c527 && (_0x45c527.objectId || _0x45c527.path) || _0x381058[_0x381058.length - 1] || "0" : _0x45c527 && _0x45c527.path, _0x375ce4);
    var _0x2153f3 = _0x57e021(_0x375ce4, null, _0x375ce4 === "dlna" ? {
      controlUrl: _0x195d28 && _0x195d28.controlUrl
    } : null);
    var _0x3e8581 = String(_0x2a2f98 || "").split(/[\\/]/);
    var _0x48450a = String(_0x45c527 && (_0x45c527.name || _0x45c527.title) || (_0x2a2f98 === "/" ? "根目录" : _0x3e8581[_0x3e8581.length - 1]) || "未命名文件夹");
    return _0x3c7cb0({
      cloudType: _0x375ce4,
      sourceKey: _0x2153f3,
      name: _0x48450a,
      path: _0x2a2f98,
      parentPath: _0x375ce4 === "dlna" ? "" : _0x5238c7(_0x2a2f98, _0x375ce4),
      deviceKey: _0x375ce4 === "dlna" && _0x195d28 ? _0x195d28.controlUrl : "",
      stack: _0x375ce4 === "dlna" ? _0x381058.slice(0) : undefined,
      addedAt: Date.now(),
      lastVerifiedAt: 0
    });
  }
  function _0xcc6c16() {
    var _0x116970 = _0x1b4a25(localStorage.getItem(_0x505f86) || "[]", []);
    if (!Array.isArray(_0x116970)) {
      return [];
    }
    var _0x3b2c92 = _0x116970.map(_0x3c7cb0).filter(Boolean);
    var _0x590ff4 = false;
    try {
      for (var _0x33c7fb = 0; _0x33c7fb < _0x3b2c92.length; _0x33c7fb++) {
        var _0x845364 = _0x3b2c92[_0x33c7fb];
        if (!_0x845364 || !_0x845364.path) {
          continue;
        }
        if (_0x845364.cloudType === "dlna" || _0x845364.cloudType === "smb" || _0x845364.cloudType === "local") {
          continue;
        }
        if (_0x845364.path === "/" || !_0x845364.parentPath) {
          continue;
        }
        var _0x1e51ff = _0x5238c7(_0x845364.path, _0x845364.cloudType);
        var _0x147489 = _0x5238c7(_0x1e51ff, _0x845364.cloudType);
        if (_0x845364.parentPath === _0x147489 && _0x147489 !== _0x1e51ff) {
          _0x845364.parentPath = _0x1e51ff;
          _0x590ff4 = true;
        }
      }
      if (_0x590ff4) {
        try {
          localStorage.setItem(_0x505f86, JSON.stringify(_0x3b2c92));
        } catch (_0x298465) {}
      }
    } catch (_0x54582d) {}
    return _0x3b2c92;
  }
  function _0x339ef3(_0x38c1b2) {
    var _0x2ab5ed = Array.isArray(_0x38c1b2) ? _0x38c1b2.map(_0x3c7cb0).filter(Boolean) : [];
    try {
      localStorage.setItem(_0x505f86, JSON.stringify(_0x2ab5ed));
    } catch (_0xc6d021) {}
    try {
      if (window.ipcRenderer && window.ipcRenderer.invoke) {
        window.ipcRenderer.invoke("cloud-folder-favorites-write", _0x2ab5ed).catch(function () {});
      }
    } catch (_0x4cdf46) {}
    return _0x2ab5ed;
  }
  function _0x2853ee(_0xcb1b15) {
    var _0x4f70c7 = _0xe3e6f7(_0xcb1b15);
    var _0x8cd36e = _0xcc6c16();
    return _0x8cd36e.some(function (_0x2e1668) {
      return _0x2e1668.id === _0x4f70c7.id;
    });
  }
  function _0x86845d(_0x1a49b9) {
    var _0x51d6c7 = _0xe3e6f7(_0x1a49b9);
    var _0x4f7ae6 = _0xcc6c16();
    var _0x3e8408 = _0x4f7ae6.findIndex(function (_0x5587e6) {
      return _0x5587e6.id === _0x51d6c7.id;
    });
    if (_0x3e8408 >= 0) {
      _0x4f7ae6.splice(_0x3e8408, 1);
      if (window._showToast) {
        window._showToast("已取消收藏文件夹", "");
      }
    } else {
      _0x4f7ae6.unshift(_0x51d6c7);
      if (window._showToast) {
        window._showToast("已收藏文件夹", "");
      }
    }
    _0x339ef3(_0x4f7ae6);
    _0x2386e2();
    return _0x3e8408 < 0;
  }
  function _0x23974b(_0x46dd32, _0x34caf4) {
    var _0x1ec787 = _0x34caf4 || _0x99b214 || "cd2";
    var _0x86a5b6 = _0x1fdaed(_0x46dd32 || (_0x1ec787 === "dlna" ? "0" : "/"), _0x1ec787);
    if (_0x1ec787 === "dlna") {
      return _0x86a5b6 === "0";
    }
    if (_0x1ec787 === "local") {
      return /^[A-Za-z]:[\\/]?$/.test(_0x86a5b6) || /^[\\/]{2}[^\\/]+[\\/][^\\/]+[\\/]?$/.test(_0x86a5b6);
    }
    return _0x86a5b6 === "/";
  }
  function _0x2e7af2(_0x1f75e8) {
    var _0x155cde = _0x1f75e8 && (_0x1f75e8.cloudType || _0x1f75e8.type) || _0x99b214 || "cd2";
    var _0x41f289 = _0x155cde === "dlna" ? _0x1f75e8 && (_0x1f75e8.objectId || _0x1f75e8.path) || _0x50de36 || "0" : _0x1f75e8 && _0x1f75e8.path || _0x50de36 || "/";
    var _0x4fd274 = _0x1fdaed(_0x41f289, _0x155cde);
    var _0x63eb70 = _0x39e940()[_0x155cde] || {};
    var _0x22320f = _0x155cde === "dlna" ? {
      controlUrl: _0x1f75e8 && _0x1f75e8.deviceKey || _0x195d28 && _0x195d28.controlUrl || ""
    } : null;
    var _0x3af293 = _0x1f75e8 && _0x1f75e8.sourceKey || _0x57e021(_0x155cde, _0x63eb70, _0x22320f);
    var _0x5f15d1 = String(_0x4fd274 || "").split(/[\\/]/).filter(Boolean);
    var _0x3ae436 = String(_0x1f75e8 && (_0x1f75e8.name || _0x1f75e8.title) || _0x5f15d1[_0x5f15d1.length - 1] || _0x4fd274 || _0x155cde);
    var _0x3e1021 = "";
    if (_0x155cde === "local") {
      var _0x4c1f73 = String(_0x4fd274 || "").match(/^[A-Za-z]:[\\/]?/);
      _0x3e1021 = _0x4c1f73 ? _0x4c1f73[0].replace(/[\\/]?$/, "\\") : "";
    }
    return {
      type: _0x155cde,
      cloudType: _0x155cde,
      path: _0x4fd274,
      label: _0x3ae436,
      sourceKey: _0x3af293,
      deviceKey: _0x155cde === "dlna" ? _0x22320f && _0x22320f.controlUrl : _0x1f75e8 && _0x1f75e8.deviceKey || "",
      stack: _0x155cde === "dlna" ? Array.isArray(_0x1f75e8 && _0x1f75e8.stack) ? _0x1f75e8.stack.slice(0) : _0x381058.slice(0) : undefined,
      _diskKey: _0x1f75e8 && (_0x1f75e8._diskKey || _0x1f75e8.diskKey) || _0x3e1021
    };
  }
  function _0x4d9bb0(_0x3a10a7) {
    try {
      var _0xb539d8 = _0x2e7af2(_0x3a10a7);
      if (typeof window.cbHomeIsSelectedScanRoot === "function" && window.cbHomeIsSelectedScanRoot(_0xb539d8)) {
        return true;
      }
      return !!window.PolarisLibrary && !!window.PolarisLibrary.roots && typeof window.PolarisLibrary.roots.has === "function" && !!window.PolarisLibrary.roots.has(_0xb539d8);
    } catch (_0x5df9f9) {
      return false;
    }
  }
  async function _0x21aef5(_0xe67055) {
    var _0x2601c0 = _0x2e7af2(_0xe67055);
    if (_0x23974b(_0x2601c0.path, _0x2601c0.type)) {
      if (window._showToast) {
        window._showToast("请进入具体影视文件夹后再设为媒体库", "⚠️");
      }
      return false;
    }
    if (!window.PolarisLibrary || !window.PolarisLibrary.roots || typeof window.PolarisLibrary.roots.add !== "function") {
      if (window._showToast) {
        window._showToast("媒体库模块尚未就绪", "⚠️");
      }
      return false;
    }
    var _0x360dd5 = await window.PolarisLibrary.roots.add(_0x2601c0);
    if (_0x360dd5 && _0x360dd5.ok && typeof window.pwHomeCloudSelectionChanged === "function") {
      try {
        window.pwHomeCloudSelectionChanged(_0x2601c0);
      } catch (_0x21da4b) {}
    }
    if (!_0x360dd5 || !_0x360dd5.ok) {
      if (window._showToast) {
        window._showToast("媒体库目录保存失败", "⚠️");
      }
      return false;
    }
    if (window._showToast) {
      window._showToast((_0x360dd5.replaced ? "已更新媒体库目录: " : "已加入媒体库目录: ") + _0x2601c0.label, "✓");
    }
    return true;
  }
  function _0xb4e7f3(_0x4c8b2a) {
    var _0xf1fb53 = _0xcc6c16();
    var _0x561dbd = _0xf1fb53.filter(function (_0x18455f) {
      return _0x18455f.id !== _0x4c8b2a;
    });
    _0x339ef3(_0x561dbd);
    _0x2386e2();
    _0x194f3e();
    return _0x561dbd.length !== _0xf1fb53.length;
  }
  function _0x194f3e() {
    try {
      var _0x1b8c5a = document.getElementById("cbFilesGrid");
      if (!_0x1b8c5a || !Array.isArray(_0x4bcd67)) {
        return;
      }
      _0x1b8c5a.querySelectorAll(".cb-folder-card").forEach(function (_0x16cd3e) {
        var _0x59da09 = Number(_0x16cd3e.dataset.index);
        var _0x5be50c = Number.isInteger(_0x59da09) ? _0x4bcd67[_0x59da09] : _0x4bcd67.find(function (_0x2811d2) {
          return _0x2811d2.path === _0x16cd3e.dataset.path;
        });
        if (!_0x5be50c) {
          return;
        }
        var _0x1d3d93 = _0x16cd3e.querySelector(".cb-folder-fav-btn");
        if (!_0x1d3d93) {
          return;
        }
        var _0x3ae91c = _0x2853ee(_0x5be50c);
        _0x1d3d93.classList.toggle("active", _0x3ae91c);
        _0x1d3d93.dataset.fav = _0x3ae91c ? "1" : "0";
        _0x1d3d93.setAttribute("aria-pressed", _0x3ae91c ? "true" : "false");
        _0x1d3d93.setAttribute("aria-label", _0x3ae91c ? "取消收藏文件夹" : "收藏文件夹");
        _0x1d3d93.title = _0x3ae91c ? "取消收藏文件夹" : "收藏文件夹";
      });
    } catch (_0x1e423b) {}
  }
  function _0x19e0db(_0x11e7b8, _0x234f5c) {
    var _0x541c5d = String(_0x11e7b8 || "");
    if (!_0x541c5d) {
      return "";
    }
    if (_0x234f5c === "dlna") {
      return _0x541c5d;
    }
    _0x541c5d = _0x541c5d.replace(/[\\/]+$/g, "");
    var _0x3a7afc = _0x541c5d.split(/[\\/]/);
    return _0x3a7afc[_0x3a7afc.length - 1] || _0x541c5d;
  }
  function _0x190426(_0x97babe, _0xc2ae8c, _0x3a3b66) {
    var _0x13b3e1 = String(_0xc2ae8c || "").replace(/^[\\/]+|[\\/]+$/g, "");
    if (_0x3a3b66 === "smb") {
      var _0x4ffeb7 = String(_0x97babe || "");
      if (!_0x4ffeb7 || _0x4ffeb7 === "/") {
        return _0x13b3e1;
      }
      var _0x4f4699 = _0x4ffeb7.indexOf("\\") >= 0 ? "\\" : "/";
      return _0x4ffeb7.replace(/[\\/]+$/g, "") + _0x4f4699 + _0x13b3e1;
    }
    if (_0x3a3b66 === "dlna") {
      return _0x13b3e1 || "0";
    }
    var _0x40798d = _0x5850ac(_0x97babe || "/");
    if (_0x40798d === "/") {
      return "/" + _0x13b3e1;
    } else {
      return _0x40798d + "/" + _0x13b3e1;
    }
  }
  function _0x553f58(_0x5c39aa) {
    var _0x50ee91 = String(_0x5c39aa || "").toLowerCase();
    return _0x50ee91.indexOf("401") !== -1 || _0x50ee91.indexOf("认证") !== -1 || _0x50ee91.indexOf("unauthorized") !== -1 || _0x50ee91.indexOf("forbidden") !== -1 || _0x50ee91.indexOf("403") !== -1 || _0x50ee91.indexOf("登录") !== -1;
  }
  function _0x4e5fd1(_0x4729bb) {
    var _0x4c86ec = String(_0x4729bb || "").toLowerCase();
    return _0x4c86ec.indexOf("404") !== -1 || _0x4c86ec.indexOf("不存在") !== -1 || _0x4c86ec.indexOf("not found") !== -1 || _0x4c86ec.indexOf("no such") !== -1;
  }
  async function _0x3d8965(_0x1c17e1, _0x2ae882, _0x46b13e, _0x4e20c5) {
    var _0x4b331d = _0x1c17e1 || _0x99b214 || "cd2";
    var _0x67d9 = _0x39e940()[_0x4b331d] || {};
    var _0x2a8d23 = _0x1fdaed(_0x2ae882, _0x4b331d);
    if ((_0x4b331d === "cd2" || _0x4b331d === "openlist" || _0x4b331d === "webdav") && !_0x67d9.url) {
      return {
        ok: false,
        reason: "not-configured"
      };
    }
    if (_0x4b331d === "smb" && (!_0x67d9 || !_0x67d9.ip)) {
      return {
        ok: false,
        reason: "not-configured"
      };
    }
    if (_0x4b331d === "sftp" && (!_0x67d9 || !_0x67d9.host)) {
      return {
        ok: false,
        reason: "not-configured"
      };
    }
    if (_0x4b331d !== "dlna" && _0x46b13e) {
      var _0x1202b8 = _0x57e021(_0x4b331d, _0x67d9, null);
      if (_0x1202b8 !== _0x46b13e) {
        return {
          ok: false,
          reason: "not-configured"
        };
      }
    }
    if (_0x4b331d === "dlna") {
      var _0x187c36 = _0x4e20c5 && (_0x4e20c5.deviceKey || _0x4e20c5.controlUrl) || "";
      if (!_0x1e47c2.length) {
        await _0x1419b4();
      }
      var _0x4cc15e = _0x1e47c2.find(function (_0x144f7b) {
        return _0x144f7b && _0x144f7b.controlUrl === _0x187c36;
      }) || _0x195d28;
      if (!_0x4cc15e || _0x187c36 && _0x4cc15e.controlUrl !== _0x187c36) {
        return {
          ok: false,
          reason: "not-configured"
        };
      }
      try {
        var _0x45a185 = await _0x1b056a(_0x4cc15e.controlUrl, String(_0x2a8d23 || "0"));
        if (_0x45a185 && _0x45a185.success) {
          return {
            ok: true
          };
        }
        var _0xc1afb1 = _0x45a185 && _0x45a185.error || "";
        if (_0x4e5fd1(_0xc1afb1)) {
          return {
            ok: false,
            reason: "missing"
          };
        }
        return {
          ok: false,
          reason: "error",
          message: _0xc1afb1 || "DLNA目录校验失败"
        };
      } catch (_0x5541b6) {
        if (_0x4e5fd1(_0x5541b6 && _0x5541b6.message)) {
          return {
            ok: false,
            reason: "missing"
          };
        }
        return {
          ok: false,
          reason: "error",
          message: _0x5541b6 && _0x5541b6.message || "DLNA目录校验失败"
        };
      }
    }
    if (_0x4b331d === "smb" || _0x4b331d === "sftp") {
      if (_0x2a8d23 === "/" || _0x2a8d23 === "") {
        return {
          ok: true
        };
      }
      var _0x3f63ea = _0x5238c7(_0x2a8d23, _0x4b331d);
      var _0x43ae88 = _0x19e0db(_0x2a8d23, _0x4b331d);
      try {
        var _0x32f101 = _0x4b331d === "smb" ? await window.ipcRenderer.invoke("nas-smb-list", _0x3f63ea === "/" ? null : _0x3f63ea) : await window.ipcRenderer.invoke("nas-sftp-list", _0x3f63ea || "/");
        if (!_0x32f101 || !_0x32f101.success) {
          var _0x3072f8 = _0x32f101 && _0x32f101.error || "";
          if (_0x553f58(_0x3072f8)) {
            return {
              ok: false,
              reason: "auth",
              message: _0x3072f8
            };
          }
          if (_0x4e5fd1(_0x3072f8)) {
            return {
              ok: false,
              reason: "missing",
              message: _0x3072f8
            };
          }
          return {
            ok: false,
            reason: "error",
            message: _0x3072f8 || "目录校验失败"
          };
        }
        var _0x5c74a4 = Array.isArray(_0x32f101.items) ? _0x32f101.items : [];
        var _0x2f3fc8 = _0x5c74a4.some(function (_0x336d48) {
          if (!_0x336d48 || !_0x336d48.isDir) {
            return false;
          }
          return _0x336d48.name === _0x43ae88 || _0x1fdaed(_0x336d48.path, _0x4b331d) === _0x2a8d23;
        });
        if (_0x2f3fc8) {
          return {
            ok: true
          };
        } else {
          return {
            ok: false,
            reason: "missing"
          };
        }
      } catch (_0x192db7) {
        if (_0x553f58(_0x192db7 && _0x192db7.message)) {
          return {
            ok: false,
            reason: "auth",
            message: _0x192db7.message
          };
        }
        if (_0x4e5fd1(_0x192db7 && _0x192db7.message)) {
          return {
            ok: false,
            reason: "missing",
            message: _0x192db7.message
          };
        }
        return {
          ok: false,
          reason: "error",
          message: _0x192db7 && _0x192db7.message || "目录校验失败"
        };
      }
    }
    if (_0x4b331d === "local") {
      if (/^[A-Za-z]:[\\/]?$/.test(_0x2a8d23) || _0x2a8d23 === "" || _0x2a8d23 === "/") {
        return {
          ok: true
        };
      }
      try {
        var _0x3742b8 = await window.ipcRenderer.invoke("local-list-dir", _0x2a8d23);
        if (_0x3742b8 && _0x3742b8.success) {
          return {
            ok: true
          };
        }
        var _0x4a1f4d = _0x3742b8 && _0x3742b8.error || "";
        if (_0x4e5fd1(_0x4a1f4d)) {
          return {
            ok: false,
            reason: "missing"
          };
        }
        return {
          ok: false,
          reason: "error",
          message: _0x4a1f4d || "本地目录校验失败"
        };
      } catch (_0x452ee0) {
        if (_0x4e5fd1(_0x452ee0 && _0x452ee0.message)) {
          return {
            ok: false,
            reason: "missing"
          };
        }
        return {
          ok: false,
          reason: "error",
          message: _0x452ee0 && _0x452ee0.message || "本地目录校验失败"
        };
      }
    }
    try {
      var _0x3c15ec = String(_0x67d9.url || "").replace(/\/+$/g, "");
      var _0x1e658d = _0x2a8d23 === "/" ? _0x3c15ec + "/" : _0x3c15ec + _0x185d75(_0x2a8d23) + "/";
      var _0x2e3e86 = await _0x2277c8(_0x1e658d, _0x67d9.username, _0x67d9.password, "0", 10000);
      if (_0x2e3e86.status === 200 || _0x2e3e86.status === 207) {} else {
        throw _0x136b35(_0x2e3e86.status, _0x4b331d, _0x2a8d23);
      }
      return {
        ok: true
      };
    } catch (_0x1ff23b) {
      if (_0x1ff23b && (_0x1ff23b.code === "auth" || _0x1ff23b.code === "forbidden")) {
        return {
          ok: false,
          reason: "auth",
          message: _0x1ff23b.message
        };
      }
      if (_0x1ff23b && _0x1ff23b.code === "not_found") {
        return {
          ok: false,
          reason: "missing",
          message: _0x1ff23b.message
        };
      }
      if (_0x553f58(_0x1ff23b && _0x1ff23b.message)) {
        return {
          ok: false,
          reason: "auth",
          message: _0x1ff23b.message
        };
      }
      if (_0x4e5fd1(_0x1ff23b && _0x1ff23b.message)) {
        return {
          ok: false,
          reason: "missing",
          message: _0x1ff23b.message
        };
      }
      return {
        ok: false,
        reason: "error",
        message: _0x1ff23b && _0x1ff23b.message || "目录校验失败"
      };
    }
  }
  async function _0x5e2be4(_0x588c79) {
    var _0x5a80d4 = _0x3c7cb0(_0x588c79);
    if (!_0x5a80d4) {
      return {
        ok: false,
        reason: "missing"
      };
    }
    if (_0x5a80d4.cloudType !== "dlna" && _0x5a80d4.sourceKey) {
      var _0x1b5970 = _0x39e940()[_0x5a80d4.cloudType] || {};
      if (_0x57e021(_0x5a80d4.cloudType, _0x1b5970, null) !== _0x5a80d4.sourceKey) {
        return {
          ok: false,
          reason: "not-configured"
        };
      }
    }
    var _0x1c0e7f = await _0x590561(_0x5a80d4.cloudType, {
      deviceKey: _0x5a80d4.deviceKey,
      device: _0x5a80d4.device,
      forceConnect: true
    });
    if (!_0x1c0e7f) {
      return {
        ok: false,
        reason: "not-configured"
      };
    }
    return _0x3d8965(_0x5a80d4.cloudType, _0x5a80d4.path, _0x5a80d4.sourceKey, _0x5a80d4);
  }
  function _0x43bff(_0x4a97f7, _0x585619) {
    var _0x56e3b6 = _0x3c7cb0(_0x4a97f7);
    if (!_0x56e3b6) {
      return;
    }
    if (_0xb4e7f3(_0x56e3b6.id) && window._showToast) {
      window._showToast(_0x585619 || "收藏文件夹已不存在，已自动移除", "");
    }
  }
  function _0x1b8046() {
    if (!_0x99b214 || _0x99b214 === "dlna") {
      return;
    }
    var _0x5231ac = _0xcc6c16();
    if (!_0x5231ac.length || !Array.isArray(_0x4bcd67)) {
      return;
    }
    var _0x52d55f = _0x39e940()[_0x99b214] || {};
    var _0xa28a5a = _0x57e021(_0x99b214, _0x52d55f, null);
    var _0xd8b59f = _0x1fdaed(_0x50de36 || "/", _0x99b214);
    var _0x51b6a4 = new Set(_0x4bcd67.map(function (_0x20853e) {
      return _0x1fdaed(_0x20853e.path, _0x99b214);
    }));
    var _0x482c0c = false;
    var _0x396f4e = _0x5231ac.filter(function (_0x2c2014) {
      if (!_0x2c2014 || _0x2c2014.cloudType !== _0x99b214 || _0x2c2014.sourceKey !== _0xa28a5a) {
        return true;
      }
      var _0x1df313 = _0x1fdaed(_0x2c2014.parentPath || _0x5238c7(_0x2c2014.path, _0x2c2014.cloudType), _0x2c2014.cloudType);
      var _0x51bec7 = _0x1fdaed(_0x2c2014.path, _0x2c2014.cloudType);
      if (_0x1df313 === _0xd8b59f && !_0x51b6a4.has(_0x51bec7)) {
        _0x482c0c = true;
        return false;
      }
      return true;
    });
    if (_0x482c0c) {
      _0x339ef3(_0x396f4e);
      _0x2386e2();
      if (window._showToast) {
        window._showToast("已清理失效收藏文件夹", "");
      }
    }
  }
  function _0x538acb(_0x5b286c, _0x23773c, _0x1b07a5) {
    var _0x2968af = _0x1b07a5 || _0x99b214;
    if (!_0x2968af || _0x2968af === "dlna") {
      return 0;
    }
    var _0x1e1f8a = _0x39e940()[_0x2968af] || {};
    var _0x11d4b6 = _0x57e021(_0x2968af, _0x1e1f8a, null);
    var _0x1ec4de = _0x1fdaed(_0x5b286c, _0x2968af);
    var _0x319062 = _0x5238c7(_0x1ec4de, _0x2968af);
    var _0x1cc292 = _0x1fdaed(_0x190426(_0x319062, _0x23773c, _0x2968af), _0x2968af);
    var _0x34c62c = _0xcc6c16();
    var _0xcce3b1 = 0;
    var _0x5365ed = _0x34c62c.map(function (_0x58063a) {
      if (!_0x58063a || _0x58063a.cloudType !== _0x2968af || _0x58063a.sourceKey !== _0x11d4b6) {
        return _0x58063a;
      }
      var _0x37d5de = _0x1fdaed(_0x58063a.path, _0x2968af);
      var _0x112f7d = null;
      if (_0x37d5de === _0x1ec4de) {
        _0x112f7d = _0x1cc292;
      } else {
        var _0x1d8b74 = _0x2968af === "smb" && _0x1ec4de.indexOf("\\") >= 0 ? "\\" : "/";
        var _0x3cc750 = _0x1ec4de.replace(/[\\/]+$/g, "") + _0x1d8b74;
        if (_0x37d5de.indexOf(_0x3cc750) === 0) {
          _0x112f7d = _0x1cc292.replace(/[\\/]+$/g, "") + _0x1d8b74 + _0x37d5de.slice(_0x3cc750.length);
        }
      }
      if (!_0x112f7d) {
        return _0x58063a;
      }
      _0xcce3b1++;
      var _0x3e878f = _0x3c7cb0(Object.assign({}, _0x58063a, {
        path: _0x112f7d,
        name: _0x37d5de === _0x1ec4de ? String(_0x23773c || _0x58063a.name || "") : _0x19e0db(_0x112f7d, _0x2968af),
        parentPath: _0x5238c7(_0x112f7d, _0x2968af),
        id: _0x2968af + ":" + _0x11d4b6 + ":" + _0x1fdaed(_0x112f7d, _0x2968af),
        lastVerifiedAt: 0
      }));
      return _0x3e878f || _0x58063a;
    });
    if (_0xcce3b1) {
      _0x339ef3(_0x5365ed);
      _0x2386e2();
    }
    return _0xcce3b1;
  }
  async function _0xa8835() {
    try {
      if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
        return;
      }
      var _0x5a170f = await window.ipcRenderer.invoke("cloud-folder-favorites-read");
      if (!_0x5a170f || !_0x5a170f.success || !Array.isArray(_0x5a170f.favorites)) {
        return;
      }
      var _0x4f5668 = _0xcc6c16();
      if (!_0x4f5668.length && _0x5a170f.favorites.length) {
        _0x339ef3(_0x5a170f.favorites);
        _0x2386e2();
      } else if (_0x4f5668.length && !_0x5a170f.favorites.length) {
        window.ipcRenderer.invoke("cloud-folder-favorites-write", _0x4f5668).catch(function () {});
      }
    } catch (_0x5b485e) {}
  }
  function _0xbde514() {
    var _0x17c190 = _0x1b4a25(localStorage.getItem(_0x498b7b) || "{}", {});
    if (_0x17c190 && typeof _0x17c190 === "object" && !Array.isArray(_0x17c190)) {
      return _0x17c190;
    } else {
      return {};
    }
  }
  function _0x4bb786(_0x15aa51) {
    try {
      localStorage.setItem(_0x498b7b, JSON.stringify(_0x15aa51 || {}));
    } catch (_0x16d92c) {}
  }
  function _0x5a61fb(_0x5ad11a, _0x1be911) {
    return String(_0x5ad11a || _0x99b214 || "cd2") + "::" + String(_0x1be911 || "default");
  }
  function _0x5c5816(_0x4a3ff2, _0x123299, _0x446ada) {
    if (!_0x4a3ff2 || !_0x123299 || !_0x446ada) {
      return;
    }
    var _0x5c7e85 = _0xbde514();
    _0x5c7e85[_0x5a61fb(_0x4a3ff2, _0x123299)] = Object.assign({}, _0x446ada, {
      cloudType: _0x4a3ff2,
      sourceKey: _0x123299,
      updatedAt: Date.now()
    });
    _0x4bb786(_0x5c7e85);
  }
  function _0x198c67(_0x16ad94, _0x45c274) {
    if (!_0x16ad94 || !_0x45c274) {
      return null;
    }
    var _0x241d98 = _0xbde514();
    var _0x356ea1 = _0x241d98[_0x5a61fb(_0x16ad94, _0x45c274)];
    if (_0x356ea1 && typeof _0x356ea1 === "object") {
      return _0x356ea1;
    } else {
      return null;
    }
  }
  function _0x1ce134(_0x445058, _0x459037) {
    if (!_0x445058 || !_0x459037) {
      return;
    }
    var _0x125a06 = _0xbde514();
    delete _0x125a06[_0x5a61fb(_0x445058, _0x459037)];
    _0x4bb786(_0x125a06);
  }
  function _0x2984bc(_0x3a4acd) {
    if (!_0x3a4acd) {
      return;
    }
    var _0x26ae25 = _0xbde514();
    var _0x283e05 = false;
    Object.keys(_0x26ae25).forEach(function (_0x5423fd) {
      var _0x43ef2b = _0x26ae25[_0x5423fd];
      if (_0x5423fd.indexOf(String(_0x3a4acd) + "::") === 0 || _0x43ef2b && _0x43ef2b.cloudType === _0x3a4acd) {
        delete _0x26ae25[_0x5423fd];
        _0x283e05 = true;
      }
    });
    if (_0x283e05) {
      _0x4bb786(_0x26ae25);
    }
  }
  function _0x378f00(_0x436345, _0x12cbe3) {
    if (_0x436345 === "smb" || _0x436345 === "sftp") {
      _0x3e8644[_0x436345] = "";
    }
    if (!_0x12cbe3) {
      _0x2984bc(_0x436345);
    }
    try {
      if ((_0x436345 === "webdav" || _0x436345 === "smb") && _0x99b214 === _0x436345 && typeof _0x2a7322 === "function") {
        _0x2a7322();
      }
    } catch (_0x44debc) {}
    try {
      if (_0x436345 === "cd2" || _0x436345 === "openlist" || _0x436345 === "webdav" || _0x436345 === "smb" || _0x436345 === "sftp") {
        setTimeout(function () {
          try {
            if (window.PolarisLibrary && window.PolarisLibrary.maintenance && typeof window.PolarisLibrary.maintenance.purgeForeignSourceRows === "function") {
              var _0x2060a6 = window.PolarisLibrary.maintenance.purgeForeignSourceRows(_0x436345);
              if (_0x2060a6 && typeof _0x2060a6.catch === "function") {
                _0x2060a6.catch(function () {});
              }
            }
          } catch (_0x3d335c) {}
        }, 800);
      }
    } catch (_0x6363c4) {}
  }
  function _0x1c78ff(_0x179bf7) {
    var _0x5d04d2 = _0x39e940();
    var _0x341e9c = _0x5d04d2[_0x99b214] || {};
    var _0x321b85 = _0x99b214 === "dlna" ? {
      controlUrl: _0x195d28 && _0x195d28.controlUrl
    } : null;
    var _0x2afdd9 = _0x57e021(_0x99b214, _0x341e9c, _0x321b85);
    var _0x3a1e79 = _0x99b214 === "dlna" ? String(_0x179bf7 || _0x50de36 || "0") : _0x1fdaed(_0x50de36 || _0x179bf7 || "/", _0x99b214);
    var _0x32c25a = {
      path: _0x3a1e79,
      parentPath: _0x99b214 === "dlna" ? "" : _0x5238c7(_0x3a1e79, _0x99b214)
    };
    if (_0x99b214 === "dlna") {
      _0x32c25a.deviceKey = _0x195d28 && _0x195d28.controlUrl ? _0x195d28.controlUrl : "";
      _0x32c25a.stack = _0x381058.slice(0);
    } else {
      _0x32c25a.pathHistory = _0xe7cbbb.slice(0);
    }
    _0x5c5816(_0x99b214, _0x2afdd9, _0x32c25a);
  }
  function _0x3c36db() {
    try {
      var _0x50036f = _0x1b4a25(localStorage.getItem(_0x2250ac) || "{}", {});
      if (!_0x50036f || typeof _0x50036f !== "object" || Number(_0x50036f.version || 0) !== 1) {
        return null;
      }
      var _0x129017 = String(_0x50036f.cloudType || "");
      if (["cd2", "openlist", "webdav", "smb", "sftp", "dlna", "local"].indexOf(_0x129017) < 0) {
        return null;
      }
      return _0x50036f;
    } catch (_0x477a8b) {
      return null;
    }
  }
  function _0x1fbb96() {
    try {
      var _0x327a87 = _0x39e940();
      var _0x317c44 = _0x327a87[_0x99b214] || {};
      var _0x21f781 = _0x99b214 === "dlna" ? {
        controlUrl: _0x195d28 && _0x195d28.controlUrl
      } : null;
      var _0x2d666c = _0x57e021(_0x99b214, _0x317c44, _0x21f781);
      var _0x4f815c = {
        version: 1,
        cloudType: _0x99b214,
        sourceKey: _0x2d666c,
        path: _0x1fdaed(_0x50de36 || (_0x99b214 === "dlna" ? "0" : "/"), _0x99b214),
        deviceKey: _0x99b214 === "dlna" && _0x195d28 ? _0x195d28.controlUrl || "" : "",
        updatedAt: Date.now()
      };
      localStorage.setItem(_0x2250ac, JSON.stringify(_0x4f815c));
    } catch (_0x3d1d5a) {}
  }
  function _0x5e90d1(_0x367ff0, _0x5a4dd1) {
    if (_0x367ff0 === "smb") {
      return !!_0x5a4dd1 && !!_0x5a4dd1.ip;
    }
    if (_0x367ff0 === "sftp") {
      return !!_0x5a4dd1 && !!_0x5a4dd1.host;
    }
    if (_0x367ff0 === "local" || _0x367ff0 === "dlna") {
      return true;
    }
    return !!_0x5a4dd1 && !!_0x5a4dd1.url;
  }
  function _0x346414(_0xffdb4a, _0x23fcb3) {
    var _0x4da54f = ["cd2", "openlist", "webdav", "smb", "sftp"];
    for (var _0x302dfb = 0; _0x302dfb < _0x4da54f.length; _0x302dfb++) {
      var _0x157ef2 = _0x4da54f[_0x302dfb];
      if (_0x157ef2 !== _0x23fcb3 && _0x5e90d1(_0x157ef2, _0xffdb4a && _0xffdb4a[_0x157ef2] || {})) {
        return _0x157ef2;
      }
    }
    return "";
  }
  async function _0x2a606f(_0x314a00) {
    var _0x342719 = _0x3c36db();
    if (!_0x342719) {
      return false;
    }
    var _0x7de67b = _0x342719.cloudType;
    var _0xccaea3 = _0x314a00 && _0x314a00[_0x7de67b] || {};
    if (_0x7de67b === "local") {
      if (!_0x342719.path || !window.ipcRenderer || typeof window.ipcRenderer.invoke !== "function") {
        return false;
      }
      try {
        var _0x5b8bcc = await window.ipcRenderer.invoke("local-list-drives");
        var _0xee225b = Array.isArray(_0x5b8bcc) ? _0x5b8bcc : _0x5b8bcc && Array.isArray(_0x5b8bcc.drives) ? _0x5b8bcc.drives : [];
        var _0x1b62e3 = String(_0x342719.path || "").replace(/\//g, "\\").toLowerCase();
        var _0x38cf33 = _0xee225b.some(function (_0x4bda28) {
          var _0x149df7 = String(_0x4bda28 && (_0x4bda28.rootPath || _0x4bda28.path || _0x4bda28.mount || _0x4bda28.letter) || "").replace(/\//g, "\\").toLowerCase();
          return !!_0x149df7 && (_0x1b62e3 === _0x149df7.replace(/[\\]+$/g, "") || _0x1b62e3.indexOf(_0x149df7.replace(/[\\]+$/g, "") + "\\") === 0);
        });
        if (!_0x38cf33) {
          return false;
        }
        _0x99b214 = "local";
        _0x50de36 = _0x1fdaed(_0x342719.path, "local");
        return true;
      } catch (_0x37e8dc) {
        return false;
      }
    }
    if (_0x7de67b === "dlna") {
      try {
        if (!_0x1e47c2.length) {
          await _0x1419b4();
        }
        var _0x3b35d9 = _0x1e47c2.find(function (_0x4b8c2b) {
          return _0x4b8c2b && _0x4b8c2b.controlUrl === _0x342719.deviceKey;
        });
        if (!_0x3b35d9) {
          return false;
        }
        _0x195d28 = _0x3b35d9;
        _0x99b214 = "dlna";
        return true;
      } catch (_0x33c8dd) {
        return false;
      }
    }
    if (!_0x5e90d1(_0x7de67b, _0xccaea3)) {
      return false;
    }
    var _0x3f74d4 = _0x57e021(_0x7de67b, _0xccaea3, null);
    if (!_0x342719.sourceKey || _0x342719.sourceKey !== _0x3f74d4) {
      return false;
    }
    _0x99b214 = _0x7de67b;
    return true;
  }
  function _0x15127f(_0x391acd) {
    var _0x56cab4 = _0x391acd || _0x99b214 || "cd2";
    var _0x38b8e5 = _0x39e940();
    var _0x7b47da = _0x38b8e5[_0x56cab4] || {};
    if (_0x56cab4 === "dlna") {
      var _0x57ae1a = _0xbde514();
      var _0x59d640 = Array.isArray(_0x1e47c2) ? _0x1e47c2 : [];
      var _0x72ab81 = _0x195d28 && _0x195d28.controlUrl ? String(_0x195d28.controlUrl) : "";
      if (_0x72ab81) {
        for (var _0x27ff88 in _0x57ae1a) {
          if (!Object.prototype.hasOwnProperty.call(_0x57ae1a, _0x27ff88)) {
            continue;
          }
          var _0x5db98a = _0x57ae1a[_0x27ff88];
          if (!_0x5db98a || _0x5db98a.cloudType !== "dlna" || _0x5db98a.deviceKey !== _0x72ab81) {
            continue;
          }
          return {
            path: String(_0x5db98a.path || "0"),
            stack: Array.isArray(_0x5db98a.stack) && _0x5db98a.stack.length ? _0x5db98a.stack.slice(0) : ["0"],
            deviceKey: _0x72ab81,
            device: _0x195d28
          };
        }
      }
      for (var _0x2c1b7d in _0x57ae1a) {
        if (!Object.prototype.hasOwnProperty.call(_0x57ae1a, _0x2c1b7d)) {
          continue;
        }
        var _0x13870f = _0x57ae1a[_0x2c1b7d];
        if (!_0x13870f || _0x13870f.cloudType !== "dlna" || !_0x13870f.deviceKey) {
          continue;
        }
        var _0xb05b2e = _0x59d640.find(function (_0xd250fa) {
          return _0xd250fa && _0xd250fa.controlUrl === _0x13870f.deviceKey;
        });
        if (_0xb05b2e) {
          return {
            path: String(_0x13870f.path || "0"),
            stack: Array.isArray(_0x13870f.stack) && _0x13870f.stack.length ? _0x13870f.stack.slice(0) : ["0"],
            deviceKey: _0x13870f.deviceKey,
            device: _0xb05b2e
          };
        }
      }
      return {
        path: "0",
        stack: ["0"]
      };
    }
    var _0x2666d5 = _0x57e021(_0x56cab4, _0x7b47da, null);
    var _0x2269d6 = _0x198c67(_0x56cab4, _0x2666d5);
    if (_0x2269d6 && _0x2269d6.path) {
      var _0x39ecd5 = _0x1fdaed(_0x2269d6.path, _0x56cab4);
      var _0x1cbe21 = null;
      if (Array.isArray(_0x2269d6.pathHistory) && _0x2269d6.pathHistory.length) {
        _0x1cbe21 = _0x2269d6.pathHistory.slice(0);
      } else {
        _0x1cbe21 = _0x55ffb2(_0x39ecd5, _0x56cab4);
      }
      return {
        path: _0x39ecd5,
        sourceKey: _0x2666d5,
        historyOverride: _0x1cbe21
      };
    }
    return {
      path: "/",
      sourceKey: _0x2666d5,
      historyOverride: ["/"]
    };
  }
  function _0x30ac33(_0x10f67e) {
    const _0x556cc1 = _0x59e452();
    return _0x556cc1.some(_0x3b8b91 => _0x3b8b91.path === _0x10f67e);
  }
  function _0x3a33cc(_0x22aee6) {
    const _0x3a78f2 = _0x59e452();
    const _0x231b38 = _0x3a78f2.findIndex(_0x4a71e4 => _0x4a71e4.path === _0x22aee6.path);
    const _0x53cf8f = "cloud:" + _0x22aee6.path;
    if (_0x231b38 >= 0) {
      _0x3a78f2.splice(_0x231b38, 1);
      try {
        var _0x14af44 = JSON.parse(localStorage.getItem("cinema_favorites") || "[]");
        _0x14af44 = _0x14af44.filter(function (_0x30cd49) {
          return String(_0x30cd49.tmdbId) !== String(_0x53cf8f);
        });
        localStorage.setItem("cinema_favorites", JSON.stringify(_0x14af44));
      } catch (_0x25b302) {}
      if (window._showToast) {
        window._showToast("已取消收藏", "💔");
      }
    } else {
      _0x3a78f2.push({
        path: _0x22aee6.path,
        title: _0x22aee6.title,
        poster: _0x22aee6.poster,
        addedAt: Date.now()
      });
      try {
        var _0x14af44 = JSON.parse(localStorage.getItem("cinema_favorites") || "[]");
        if (!_0x14af44.find(function (_0x30275b) {
          return String(_0x30275b.tmdbId) === String(_0x53cf8f);
        })) {
          _0x14af44.unshift({
            title: _0x22aee6.title || "",
            year: _0x22aee6.year || "",
            rating: _0x22aee6.rating || "--",
            poster: _0x22aee6.poster || "",
            tmdbId: _0x53cf8f,
            mediaType: "cloud",
            cloudPath: _0x22aee6.path,
            addedAt: Date.now()
          });
          localStorage.setItem("cinema_favorites", JSON.stringify(_0x14af44.slice(0, 50)));
        }
      } catch (_0x185cba) {}
      if (window._showToast) {
        window._showToast("已添加收藏", "❤️");
      }
    }
    _0x3b9c66(_0x3a78f2);
    _0x1e79ac();
  }
  function _0x1e79ac() {
    const _0x37aead = document.getElementById("cbHeroFavoriteBtn");
    if (!_0x37aead || !window.cbCurrentHero) {
      return;
    }
    const _0x545d1e = _0x30ac33(window.cbCurrentHero.path);
    _0x37aead.setAttribute("data-fav", _0x545d1e ? "1" : "0");
    _0x37aead.classList.toggle("favorited", _0x545d1e);
  }
  function _0x440f9a(_0x505162) {
    return String(_0x505162 == null ? "" : _0x505162).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function _0x2386e2() {
    const _0x18b549 = document.getElementById("cbFolderFavoritesList");
    const _0x3982b0 = document.getElementById("cbFolderFavoritesCount");
    if (!_0x18b549) {
      return;
    }
    const _0x5ec2b4 = _0xcc6c16();
    if (_0x3982b0) {
      _0x3982b0.textContent = String(_0x5ec2b4.length);
    }
    if (!_0x5ec2b4.length) {
      var _0x35f40c = "<div class=\"cb-folder-favorites-empty\">暂无收藏文件夹</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x18b549, _0x35f40c, "set", "I_CLOUD_BROWSER")) {
        _0x18b549.innerHTML = _0x35f40c;
      }
      return;
    }
    const _0x3c288c = _0x5ec2b4.map(function (_0x350228) {
      const _0x819cbb = _0x350228.cloudType ? _0x350228.cloudType.toUpperCase() : "";
      return "<div class=\"cb-folder-favorite-item\" data-fav-id=\"" + _0x440f9a(_0x350228.id) + "\"><div class=\"cb-folder-favorite-main\"><div class=\"cb-folder-favorite-name\" title=\"" + _0x440f9a(_0x350228.name) + "\">" + _0x440f9a(_0x350228.name) + "</div><div class=\"cb-folder-favorite-path\" title=\"" + _0x440f9a(_0x350228.path) + "\">" + _0x440f9a(_0x819cbb + " · " + _0x350228.path) + "</div></div><button class=\"cb-folder-favorite-remove\" data-fav-id=\"" + _0x440f9a(_0x350228.id) + "\" title=\"移除收藏\">×</button></div>";
    }).join("");
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x18b549, _0x3c288c, "set", "I_CLOUD_BROWSER")) {
      _0x18b549.innerHTML = _0x3c288c;
    }
    _0x18b549.querySelectorAll(".cb-folder-favorite-remove").forEach(function (_0x468c52) {
      _0x468c52.addEventListener("click", function (_0x378171) {
        _0x378171.preventDefault();
        _0x378171.stopPropagation();
        const _0x4e98cb = _0x468c52.getAttribute("data-fav-id");
        if (_0x4e98cb && _0xb4e7f3(_0x4e98cb) && window._showToast) {
          window._showToast("已移除收藏文件夹", "");
        }
      });
    });
    _0x18b549.querySelectorAll(".cb-folder-favorite-item").forEach(function (_0x397a49) {
      _0x397a49.addEventListener("click", async function (_0x45fd17) {
        if (_0x45fd17.target.closest(".cb-folder-favorite-remove")) {
          return;
        }
        _0x45fd17.preventDefault();
        _0x45fd17.stopPropagation();
        const _0x28faf1 = _0x397a49.getAttribute("data-fav-id");
        const _0x7061b8 = _0xcc6c16().find(function (_0x2c38db) {
          return _0x2c38db.id === _0x28faf1;
        });
        if (!_0x7061b8) {
          return;
        }
        const _0xebd476 = await _0x5e2be4(_0x7061b8);
        if (!_0xebd476 || !_0xebd476.ok) {
          if (_0xebd476 && _0xebd476.reason === "missing") {
            _0x43bff(_0x7061b8);
          } else if (_0xebd476 && _0xebd476.reason === "auth") {
            _0x1cc017(_0x7061b8.cloudType);
            if (window._showToast) {
              window._showToast("云盘认证失效，请重新登录", "");
            }
          } else if (_0xebd476 && _0xebd476.reason === "not-configured") {
            if (window._showToast) {
              window._showToast("该收藏所属来源未登录，请先完成登录配置", "🔒");
            }
            _0x1cc017(_0x7061b8.cloudType);
          } else if (window._showToast) {
            window._showToast(_0xebd476 && _0xebd476.message || "收藏文件夹暂时无法访问", "");
          }
          return;
        }
        _0xa02f33({
          cloudType: _0x7061b8.cloudType,
          path: _0x7061b8.path,
          sourceKey: _0x7061b8.sourceKey,
          deviceKey: _0x7061b8.deviceKey,
          dlnaStack: _0x7061b8.stack,
          historyOverride: _0x55ffb2(_0x7061b8.path, _0x7061b8.cloudType),
          replaceHistory: true
        });
      });
    });
  }
  function _0x11ec97() {
    const _0x336bdc = document.getElementById("cbCloudDrive2");
    const _0x407686 = document.getElementById("cbOpenList");
    const _0x114c7c = _0x39e940();
    if (_0x336bdc) {
      const _0x424704 = _0x336bdc.querySelector(".cb-cloud-status");
      const _0x32d5fc = !!_0x43fb43.cd2;
      if (_0x424704) {
        if (_0x114c7c.cd2 && _0x114c7c.cd2.url) {
          _0x424704.textContent = _0x32d5fc ? "● 已连接" : "○ 已配置";
          _0x424704.classList.toggle("online", _0x32d5fc);
        } else {
          _0x424704.textContent = "未配置";
          _0x424704.classList.remove("online");
        }
      }
      const _0x3b1cf8 = _0x336bdc.querySelector(".cb-status-dot");
      if (_0x3b1cf8) {
        _0x3b1cf8.className = "cb-status-dot " + (_0x114c7c.cd2 && _0x114c7c.cd2.url ? _0x32d5fc ? "green" : "gray" : "gray");
      }
      _0x336bdc.classList.toggle("active", _0x99b214 === "cd2");
    }
    if (_0x407686) {
      const _0x42b0c2 = _0x407686.querySelector(".cb-cloud-status");
      const _0x3e1bc9 = !!_0x43fb43.openlist;
      if (_0x42b0c2) {
        if (_0x114c7c.openlist && _0x114c7c.openlist.url) {
          _0x42b0c2.textContent = _0x3e1bc9 ? "● 已连接" : "○ 已配置";
          _0x42b0c2.classList.toggle("online", _0x3e1bc9);
        } else {
          _0x42b0c2.textContent = "未配置";
          _0x42b0c2.classList.remove("online");
        }
      }
      const _0x95c90e = _0x407686.querySelector(".cb-status-dot");
      if (_0x95c90e) {
        _0x95c90e.className = "cb-status-dot " + (_0x114c7c.openlist && _0x114c7c.openlist.url ? _0x3e1bc9 ? "green" : "gray" : "gray");
      }
      _0x407686.classList.toggle("active", _0x99b214 === "openlist");
    }
    const _0x3d4571 = document.getElementById("cbSmbItem");
    if (_0x3d4571) {
      const _0x42efbe = document.getElementById("cbSmbStatus");
      if (_0x42efbe) {
        if (_0x114c7c.smb && _0x114c7c.smb.ip) {
          _0x42efbe.textContent = _0x99b214 === "smb" && _0x5168c2 ? "● 已连接" : "○ 已配置";
          _0x42efbe.classList.toggle("online", _0x99b214 === "smb" && _0x5168c2);
        } else {
          _0x42efbe.textContent = "未配置";
          _0x42efbe.classList.remove("online");
        }
      }
      _0x3d4571.classList.toggle("active", _0x99b214 === "smb");
    }
    const _0x5ba6f6 = document.getElementById("cbSftpItem");
    if (_0x5ba6f6) {
      const _0x32984c = document.getElementById("cbSftpStatus");
      if (_0x32984c) {
        if (_0x114c7c.sftp && _0x114c7c.sftp.host) {
          _0x32984c.textContent = _0x99b214 === "sftp" && _0x5168c2 ? "● 已连接" : "○ 已配置";
          _0x32984c.classList.toggle("online", _0x99b214 === "sftp" && _0x5168c2);
        } else {
          _0x32984c.textContent = "未配置";
          _0x32984c.classList.remove("online");
        }
      }
      _0x5ba6f6.classList.toggle("active", _0x99b214 === "sftp");
    }
    const _0x1c467f = document.getElementById("cbWebdavItem");
    if (_0x1c467f) {
      const _0xb489b3 = document.getElementById("cbWebdavStatus");
      if (_0xb489b3) {
        if (_0x114c7c.webdav && _0x114c7c.webdav.url) {
          _0xb489b3.textContent = _0x99b214 === "webdav" && _0x5168c2 ? "● 已连接" : "○ 已配置";
          _0xb489b3.classList.toggle("online", _0x99b214 === "webdav" && _0x5168c2);
        } else {
          _0xb489b3.textContent = "未配置";
          _0xb489b3.classList.remove("online");
        }
      }
      _0x1c467f.classList.toggle("active", _0x99b214 === "webdav");
    }
    const _0x958b64 = document.getElementById("cbDlnaItem");
    if (_0x958b64) {
      const _0x1ea287 = document.getElementById("cbDlnaStatus");
      if (_0x1ea287) {
        if (_0x1e47c2.length > 0) {
          _0x1ea287.textContent = _0x99b214 === "dlna" && _0x5168c2 ? "● 已连接" : _0x1e47c2.length + " 个设备";
          _0x1ea287.classList.toggle("online", _0x99b214 === "dlna" && _0x5168c2);
        } else {
          _0x1ea287.textContent = "点击扫描";
          _0x1ea287.classList.remove("online");
        }
      }
      _0x958b64.classList.toggle("active", _0x99b214 === "dlna");
    }
    try {
      var _0x5b574a = document.querySelector("#cbSrcDropdownBtn .cb-src-label");
      if (_0x5b574a) {
        var _0x1e2b7b = {
          cd2: "CloudDrive2",
          openlist: "OpenList",
          webdav: "WebDAV",
          smb: "NAS（SMB）",
          sftp: "SFTP",
          dlna: "DLNA",
          local: "本地磁盘"
        };
        _0x5b574a.textContent = _0x1e2b7b[_0x99b214] || "云盘来源";
      }
    } catch (_0x58ed1d) {}
    try {
      [{
        id: "cbCD2SettingsBtn",
        on: !!_0x114c7c.cd2 && !!_0x114c7c.cd2.url
      }, {
        id: "cbOpenListSettingsBtn",
        on: !!_0x114c7c.openlist && !!_0x114c7c.openlist.url
      }, {
        id: "cbWebdavSettingsBtn",
        on: !!_0x114c7c.webdav && !!_0x114c7c.webdav.url
      }, {
        id: "cbSmbSettingsBtn",
        on: !!_0x114c7c.smb && !!_0x114c7c.smb.ip
      }, {
        id: "cbSftpSettingsBtn",
        on: !!_0x114c7c.sftp && !!_0x114c7c.sftp.host
      }].forEach(function (_0x248b8d) {
        var _0x56074c = document.getElementById(_0x248b8d.id);
        if (!_0x56074c) {
          return;
        }
        _0x56074c.textContent = _0x248b8d.on ? "退出" : "登陆";
        _0x56074c.title = _0x248b8d.on ? "退出并清除该来源的登录配置" : "登陆";
        _0x56074c.classList.toggle("is-logout", _0x248b8d.on);
      });
    } catch (_0x1ad6cb) {}
  }
  function _0x38a057(_0x3d3619) {
    var _0x2eac9a = {
      cd2: "CloudDrive2",
      openlist: "OpenList",
      webdav: "WebDAV",
      smb: "NAS（SMB）",
      sftp: "SFTP"
    };
    var _0x4ea28d = _0x2eac9a[_0x3d3619] || String(_0x3d3619 || "");
    function _0x3e748e() {
      if (_0x3d3619 === "smb" || _0x3d3619 === "sftp") {
        try {
          if (window.NASConfigCrypto && window.NASConfigCrypto.remove) {
            window.NASConfigCrypto.remove(_0x3d3619);
          }
        } catch (_0x196a0b) {}
        try {
          _0x2984bc(_0x3d3619);
        } catch (_0x209bb1) {}
      } else if (typeof window.cd2ClearConfigSilent === "function") {
        try {
          window.cd2ClearConfigSilent(_0x3d3619);
        } catch (_0x140890) {}
      }
      try {
        if (typeof _0x43fb43[_0x3d3619] !== "undefined") {
          _0x43fb43[_0x3d3619] = false;
        }
      } catch (_0x294c11) {}
      try {
        if (typeof _0xd873e8[_0x3d3619] !== "undefined") {
          _0xd873e8[_0x3d3619] = null;
        }
      } catch (_0x4b1c45) {}
      if (_0x3d3619 === "smb" || _0x3d3619 === "sftp") {
        _0x3e8644[_0x3d3619] = "";
      }
      if (_0x99b214 === _0x3d3619) {
        _0x5168c2 = false;
        try {
          _0x3009af();
        } catch (_0x1b4bfe) {}
      }
      _0x11ec97();
      if (window._showToast) {
        window._showToast("已退出 " + _0x4ea28d + "，登录配置已清除", "");
      }
    }
    if (typeof window._clShowConfirmDialog === "function") {
      window._clShowConfirmDialog("确定退出 " + _0x4ea28d + " 并清除其登录配置吗？", _0x3e748e);
    } else {
      _0x3e748e();
    }
  }
  function _0x1cc017(_0x3b3a78) {
    var _0x4807b4 = _0x3b3a78 || _0x99b214 || "cd2";
    if (_0x4807b4 === "dlna") {
      _0x1419b4();
      return;
    }
    if (typeof window.cd2ShowConfigDialog === "function") {
      window.cd2ShowConfigDialog(_0x4807b4);
    } else if (typeof cd2ShowConfigDialog === "function") {
      cd2ShowConfigDialog(_0x4807b4);
    } else if (_0x4807b4 === "smb") {
      _0x382393();
    } else if (_0x4807b4 === "sftp") {
      _0x54cd75();
    }
  }
  async function _0x590561(_0x110d65, _0x126709) {
    var _0x3f7e0b = _0x126709 && _0x126709.sourceConfigSnapshot && typeof _0x126709.sourceConfigSnapshot === "object" ? _0x126709.sourceConfigSnapshot : _0x39e940()[_0x110d65] || {};
    if (_0x110d65 === "dlna") {
      if (!_0x1e47c2.length) {
        await _0x1419b4();
      }
      var _0x6e5d32 = null;
      if (_0x126709 && _0x126709.deviceKey) {
        _0x6e5d32 = _0x1e47c2.find(function (_0x4ab84b) {
          return _0x4ab84b && _0x4ab84b.controlUrl === _0x126709.deviceKey;
        }) || null;
      }
      if (!_0x6e5d32 && _0x126709 && _0x126709.device) {
        _0x6e5d32 = _0x126709.device;
      }
      if (!_0x6e5d32) {
        _0x6e5d32 = _0x195d28;
      }
      if (!_0x6e5d32) {
        _0x3009af();
        return false;
      }
      _0x195d28 = _0x6e5d32;
      _0x5168c2 = true;
      return true;
    }
    if (_0x110d65 === "smb") {
      if (!_0x3f7e0b || !_0x3f7e0b.ip) {
        _0x3009af();
        _0x1cc017("smb");
        return false;
      }
      var _0x2fa02b = _0x57e021("smb", _0x3f7e0b);
      if (_0x126709 && _0x126709.forceConnect || _0x3e8644.smb !== _0x2fa02b) {
        try {
          if (window._showToast) {
            window._showToast("正在连接NAS...", "🔌");
          }
          var _0x39bde3 = await window.ipcRenderer.invoke("nas-smb-connect", _0x3f7e0b);
          if (!_0x39bde3 || !_0x39bde3.success) {
            throw new Error(_0x39bde3 && _0x39bde3.error || "NAS连接失败");
          }
          _0x3e8644.smb = _0x2fa02b;
          if (window._showToast) {
            window._showToast("NAS连接成功", "✅");
          }
        } catch (_0xbede1c) {
          _0x3e8644.smb = "";
          _0x5950b5("NAS连接失败: " + (_0xbede1c.message || ""));
          return false;
        }
      }
      return true;
    }
    if (_0x110d65 === "sftp") {
      if (!_0x3f7e0b || !_0x3f7e0b.host) {
        _0x3009af();
        _0x1cc017("sftp");
        return false;
      }
      var _0x3d1763 = _0x57e021("sftp", _0x3f7e0b);
      if (_0x126709 && _0x126709.forceConnect || _0x3e8644.sftp !== _0x3d1763) {
        try {
          if (window._showToast) {
            window._showToast("正在连接SFTP...", "🔌");
          }
          var _0x265d03 = await window.ipcRenderer.invoke("nas-sftp-connect", _0x3f7e0b);
          if (!_0x265d03 || !_0x265d03.success) {
            throw new Error(_0x265d03 && _0x265d03.error || "SFTP连接失败");
          }
          _0x3e8644.sftp = _0x3d1763;
          if (window._showToast) {
            window._showToast("SFTP连接成功", "✅");
          }
        } catch (_0x3f830f) {
          _0x3e8644.sftp = "";
          _0x5950b5("SFTP连接失败: " + (_0x3f830f.message || ""));
          return false;
        }
      }
      return true;
    }
    if (_0x110d65 === "local") {
      return true;
    }
    if (!_0x3f7e0b || !_0x3f7e0b.url) {
      _0x3009af();
      _0x1cc017(_0x110d65);
      return false;
    }
    return true;
  }
  function _0x36217b(_0x1880c1, _0x418403, _0x25e8f6) {
    var _0x10ecdf = _0x25e8f6 || {};
    if (_0x1880c1 !== "dlna" && _0x1880c1 !== _0x99b214 && !Array.isArray(_0x10ecdf.historyOverride) && !_0x10ecdf.replaceHistory && typeof _0x55ffb2 === "function") {
      try {
        var _0x253b72 = _0x55ffb2(_0x418403, _0x1880c1);
        if (Array.isArray(_0x253b72) && _0x253b72.length) {
          _0x10ecdf = Object.assign({}, _0x10ecdf, {
            historyOverride: _0x253b72,
            replaceHistory: true
          });
        } else {
          _0x10ecdf = Object.assign({}, _0x10ecdf, {
            replaceHistory: true
          });
        }
      } catch (_0x1a5567) {
        _0x10ecdf = Object.assign({}, _0x10ecdf, {
          replaceHistory: true
        });
      }
    }
    if (_0x1880c1 === "dlna") {
      if (Array.isArray(_0x10ecdf.dlnaStack) && _0x10ecdf.dlnaStack.length) {
        _0x381058 = _0x10ecdf.dlnaStack.slice(0);
      } else if (Array.isArray(_0x10ecdf.stackOverride) && _0x10ecdf.stackOverride.length) {
        _0x381058 = _0x10ecdf.stackOverride.slice(0);
      } else if (_0x10ecdf.replaceHistory) {
        _0x381058 = [String(_0x418403 || "0")];
      } else {
        var _0x396bc2 = _0x381058[_0x381058.length - 1];
        if (String(_0x396bc2) !== String(_0x418403)) {
          _0x381058.push(String(_0x418403 || "0"));
        }
      }
    } else if (Array.isArray(_0x10ecdf.historyOverride) && _0x10ecdf.historyOverride.length) {
      _0xe7cbbb = _0x10ecdf.historyOverride.slice(0);
    } else if (_0x10ecdf.replaceHistory) {
      _0xe7cbbb = [_0x418403 || "/"];
    } else {
      var _0x2c15a2 = _0xe7cbbb[_0xe7cbbb.length - 1];
      if (_0x2c15a2 !== _0x418403) {
        _0xe7cbbb.push(_0x418403 || "/");
      }
    }
  }
  function _0x19dcf2(_0x341a14) {
    if (!_0x341a14) {
      return;
    }
    var _0xbfe383 = _0x341a14.closest ? _0x341a14.closest(".cb-files-grid") : null;
    if (!_0xbfe383) {
      return;
    }
    try {
      var _0x25c9bf = _0xbfe383.getBoundingClientRect();
      var _0x1d11b3 = _0x341a14.getBoundingClientRect();
      var _0x4c0e1e = _0xbfe383.scrollTop + (_0x1d11b3.top - _0x25c9bf.top) - (_0xbfe383.clientHeight - _0x1d11b3.height) / 2;
      var _0x2b3319 = Math.max(0, _0xbfe383.scrollHeight - _0xbfe383.clientHeight);
      _0x4c0e1e = Math.max(0, Math.min(_0x2b3319, _0x4c0e1e));
      if (_0xbfe383.scrollTo) {
        _0xbfe383.scrollTo({
          top: _0x4c0e1e,
          behavior: "smooth"
        });
      } else {
        _0xbfe383.scrollTop = _0x4c0e1e;
      }
    } catch (_0x306b98) {
      try {
        _0xbfe383.scrollTop = _0x341a14.offsetTop;
      } catch (_0x53bf34) {}
    }
    try {
      if (document.scrollingElement) {
        document.scrollingElement.scrollTop = 0;
      }
      if (document.documentElement) {
        document.documentElement.scrollTop = 0;
      }
      if (document.body) {
        document.body.scrollTop = 0;
      }
    } catch (_0x534ba0) {}
  }
  async function _0xa02f33(_0x1da889) {
    if (_0x431de1()) {
      _0x4726cc(false);
    }
    var _0x46d62b = typeof _0x1da889 === "string" ? {
      path: _0x1da889
    } : _0x1da889 || {};
    var _0x532ae9 = _0x46d62b.cloudType || _0x99b214 || "cd2";
    var _0x430692 = _0x532ae9 === "dlna" ? String(_0x46d62b.path || "0") : _0x1fdaed(_0x46d62b.path || "/", _0x532ae9);
    var _0x38892a = _0x99b214;
    var _0x3699e5 = await _0x590561(_0x532ae9, _0x46d62b);
    if (!_0x3699e5) {
      return false;
    }
    if (_0x38892a !== _0x532ae9) {
      if (_0xd873e8 && typeof _0xd873e8[_0x532ae9] !== "undefined") {
        _0x518fa6 = _0xd873e8[_0x532ae9];
      }
      document.querySelectorAll(".cb-folder-tree .cb-folder-item.active").forEach(function (_0x55fc17) {
        _0x55fc17.classList.remove("active");
      });
    }
    _0x36217b(_0x532ae9, _0x430692, _0x46d62b);
    _0x99b214 = _0x532ae9;
    _0x50de36 = _0x430692;
    var _0x1bd31a = await _0x3f9da0(_0x430692);
    if (!_0x1bd31a) {
      return false;
    }
    _0x11ec97();
    if (_0x46d62b.highlightPath) {
      setTimeout(function () {
        try {
          var _0x2f33d9 = ".cb-video-card[data-path=\"" + CSS.escape(_0x46d62b.highlightPath) + "\"]";
          var _0x288008 = document.querySelector(_0x2f33d9);
          if (_0x288008) {
            _0x288008.classList.add("cb-ep-flash");
            _0x19dcf2(_0x288008);
            setTimeout(function () {
              _0x288008.classList.remove("cb-ep-flash");
            }, 1400);
          }
        } catch (_0x4ddedf) {}
      }, 120);
    }
    return true;
  }
  async function _0x2a7322() {
    if (_0x99b214 === "local") {
      return;
    }
    const _0x570e58 = _0x99b214 === "smb" ? "cbSmbFolderTree" : _0x99b214 === "sftp" ? "cbSftpFolderTree" : _0x99b214 === "dlna" ? "cbDlnaFolderTree" : _0x99b214 === "webdav" ? "cbWebdavFolderTree" : _0x99b214 === "openlist" ? "cbOpenListFolderTree" : "cbFolderTree";
    const _0x3b3989 = document.getElementById(_0x570e58);
    if (!_0x3b3989) {
      return;
    }
    const _0x2400aa = _0x39e940();
    const _0x214e5c = _0x2400aa[_0x99b214];
    if (_0x99b214 === "dlna") {
      if (_0x1e47c2.length === 0) {
        var _0x3d66e3 = "<div style=\"padding: 20px; text-align: center; color: rgba(255,255,255,0.4); font-size: 12px;\">未发现设备，请点击扫描</div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3b3989, _0x3d66e3, "set", "I_CLOUD_BROWSER")) {
          _0x3b3989.innerHTML = _0x3d66e3;
        }
        return;
      }
      var _0x5e9fb4 = "";
      _0x1e47c2.forEach(function (_0x3e2332, _0x565cd2) {
        var _0xd4186b = _0x195d28 && _0x195d28.controlUrl === _0x3e2332.controlUrl;
        _0x5e9fb4 += "<div class=\"cb-folder-item" + (_0xd4186b ? " active" : "") + "\" data-dlna-index=\"" + _0x565cd2 + "\" style=\"" + (_0xd4186b ? "background:rgba(255,255,255,0.08);" : "") + "\"><span class=\"cb-folder-item-arrow\">›</span><span class=\"cb-folder-item-icon\">📁</span><span class=\"cb-folder-item-name\" style=\"font-size:12px;\">" + _0x3e2332.name + "</span></div>";
      });
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3b3989, _0x5e9fb4, "set", "I_CLOUD_BROWSER")) {
        _0x3b3989.innerHTML = _0x5e9fb4;
      }
      _0x3b3989.querySelectorAll(".cb-folder-item").forEach(function (_0xa71966) {
        _0xa71966.addEventListener("click", function (_0x1e056e) {
          _0x1e056e.stopPropagation();
          var _0x54bf18 = parseInt(_0xa71966.dataset.dlnaIndex);
          var _0x48f41a = _0x1e47c2[_0x54bf18];
          if (_0x48f41a) {
            _0xa02f33({
              cloudType: "dlna",
              path: "0",
              deviceKey: _0x48f41a.controlUrl,
              device: _0x48f41a,
              dlnaStack: ["0"],
              replaceHistory: true
            });
            _0x2a7322();
          }
        });
      });
      return;
    }
    const _0x5e411d = _0x99b214 === "smb" ? _0x214e5c && _0x214e5c.ip : _0x99b214 === "sftp" ? _0x214e5c && _0x214e5c.host : _0x214e5c && _0x214e5c.url;
    if (!_0x5e411d) {
      var _0xd18acb = "<div style=\"padding: 20px; text-align: center; color: rgba(255,255,255,0.4); font-size: 12px;\">请先配置连接</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3b3989, _0xd18acb, "set", "I_CLOUD_BROWSER")) {
        _0x3b3989.innerHTML = _0xd18acb;
      }
      return;
    }
    var _0x5dfaa9 = "<div style=\"padding: 20px; text-align: center; color: rgba(255,255,255,0.4); font-size: 12px;\">加载目录...</div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3b3989, _0x5dfaa9, "set", "I_CLOUD_BROWSER")) {
      _0x3b3989.innerHTML = _0x5dfaa9;
    }
    try {
      let _0x4f1873 = [];
      if (_0x99b214 === "smb") {
        const _0x364285 = await window.ipcRenderer.invoke("nas-smb-list", null);
        if (_0x364285.success && _0x364285.items) {
          _0x4f1873 = _0x364285.items.filter(_0x4751a6 => _0x4751a6.isDir).map(_0xbd317c => ({
            name: _0xbd317c.name,
            path: _0xbd317c.path
          }));
        }
      } else if (_0x99b214 === "sftp") {
        const _0x2e1dcf = await window.ipcRenderer.invoke("nas-sftp-list", "/");
        if (_0x2e1dcf.success && _0x2e1dcf.items) {
          _0x4f1873 = _0x2e1dcf.items.filter(_0x17b94e => _0x17b94e.isDir).map(_0xfb7dc => ({
            name: _0xfb7dc.name,
            path: _0xfb7dc.path
          }));
        }
      } else if (_0x99b214 === "openlist") {
        const _0x6b66e0 = await _0x2277c8(_0x214e5c.url + "/", _0x214e5c.username, _0x214e5c.password, "1", 15000);
        if (_0x6b66e0.status !== 200 && _0x6b66e0.status !== 207) {
          throw new Error("请求失败");
        }
        const _0x36ee75 = _0x583723(_0x6b66e0.text, "/", {
          requestUrl: _0x214e5c.url + "/"
        });
        _0x4f1873 = _0x36ee75.filter(_0x151c7b => _0x151c7b.isDir).map(_0x3b6824 => ({
          name: _0x3b6824.name,
          path: _0x3b6824.path
        }));
      } else {
        const _0x5de6f2 = await _0x2277c8(_0x214e5c.url + "/", _0x214e5c.username, _0x214e5c.password, "1", 15000);
        if (_0x5de6f2.status !== 200 && _0x5de6f2.status !== 207) {
          throw new Error("请求失败");
        }
        const _0x1d8cb1 = _0x583723(_0x5de6f2.text, "/", {
          requestUrl: _0x214e5c.url + "/"
        });
        _0x4f1873 = _0x1d8cb1.filter(_0x46761d => _0x46761d.isDir).map(_0x3d4df0 => ({
          name: _0x3d4df0.name,
          path: _0x3d4df0.path
        }));
      }
      if (_0x4f1873.length === 0) {
        var _0x16b55d = "<div style=\"padding: 20px; text-align: center; color: rgba(255,255,255,0.4); font-size: 12px;\">暂无文件夹</div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3b3989, _0x16b55d, "set", "I_CLOUD_BROWSER")) {
          _0x3b3989.innerHTML = _0x16b55d;
        }
        return;
      }
      let _0x78d4c = "";
      _0x4f1873.forEach(_0x5b2237 => {
        _0x78d4c += "\n            <div class=\"cb-folder-item\" data-path=\"" + _0x5b2237.path + "\">\n              <span class=\"cb-folder-item-arrow\">›</span>\n              <span class=\"cb-folder-item-icon\">📁</span>\n              <span class=\"cb-folder-item-name\">" + _0x5b2237.name + "</span>\n            </div>\n          ";
      });
      const _0x36e73b = typeof _0x554e85 === "function" ? _0x554e85(_0x99b214) : "";
      var _0x553ad6 = _0x36e73b + _0x78d4c;
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3b3989, _0x553ad6, "set", "I_CLOUD_BROWSER")) {
        _0x3b3989.innerHTML = _0x553ad6;
      }
      _0x5308f2();
    } catch (_0x48a69d) {
      console.error("[CloudBrowser] 加载文件夹树失败:", _0x48a69d);
      var _0x519407 = "<div style=\"padding: 20px; text-align: center; color: rgba(255,69,58,0.6); font-size: 12px;\">加载失败</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3b3989, _0x519407, "set", "I_CLOUD_BROWSER")) {
        _0x3b3989.innerHTML = _0x519407;
      }
    }
  }
  function _0x554e85(_0x23caac) {
    if (_0x23caac !== "webdav" && _0x23caac !== "smb") {
      return "";
    }
    var _0x205123;
    try {
      if (_0x23caac === "webdav" && typeof window.cd2GetWebdavAccounts === "function") {
        _0x205123 = window.cd2GetWebdavAccounts();
      } else if (_0x23caac === "smb" && typeof window.cd2GetSmbAccounts === "function") {
        _0x205123 = window.cd2GetSmbAccounts();
      }
    } catch (_0x277d1b) {
      _0x205123 = null;
    }
    if (!_0x205123 || !Array.isArray(_0x205123.accounts) || !_0x205123.accounts.length) {
      return "";
    }
    function _0x10cc81(_0x408a94) {
      return String(_0x408a94 || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    var _0x33cec9 = "<div class=\"cb-account-section\">";
    _0x33cec9 += "<div class=\"cb-account-section-header\">";
    _0x33cec9 += "<span class=\"cb-account-section-title\">已连接账户</span>";
    _0x33cec9 += "<button class=\"cb-account-add-btn\" id=\"cbAccountAddBtn\" type=\"button\" title=\"新增账户\">+</button>";
    _0x33cec9 += "</div>";
    _0x33cec9 += "<div class=\"cb-account-list-wrapper\">";
    _0x205123.accounts.forEach(function (_0x2c9d92) {
      var _0x9ab0b;
      if (_0x23caac === "webdav") {
        var _0x2ecf5a = "";
        try {
          _0x2ecf5a = (_0x2c9d92.baseUrl || "").replace(/^https?:\/\//i, "").replace(/[\/:].*$/, "");
        } catch (_0x1021ae) {
          _0x2ecf5a = _0x2c9d92.baseUrl || "";
        }
        _0x9ab0b = (_0x2c9d92.username || "匿名") + "@" + (_0x2ecf5a || "?");
      } else {
        _0x9ab0b = (_0x2c9d92.username || "匿名") + "@" + (_0x2c9d92.ip || "?");
      }
      var _0x44dca2 = _0x10cc81(_0x9ab0b);
      var _0x2918c9 = _0x10cc81(_0x2c9d92.id);
      var _0x2bd955 = _0x2c9d92.id === _0x205123.activeId;
      _0x33cec9 += "<div class=\"cb-account-item" + (_0x2bd955 ? " active" : "") + "\" data-acc-id=\"" + _0x2918c9 + "\" title=\"" + _0x44dca2 + "\">";
      if (_0x2bd955) {
        _0x33cec9 += "<span class=\"cb-account-item-status\"></span>";
      } else {
        _0x33cec9 += "<span class=\"cb-account-item-status\" style=\"background:rgba(255,255,255,0.18);\"></span>";
      }
      _0x33cec9 += "<span class=\"cb-account-item-name\">" + _0x44dca2 + "</span>";
      _0x33cec9 += "<span class=\"cb-account-item-remove\" data-remove-id=\"" + _0x2918c9 + "\" title=\"移除账户\">×</span>";
      _0x33cec9 += "</div>";
    });
    _0x33cec9 += "</div></div>";
    return _0x33cec9;
  }
  function _0x5308f2() {
    const _0x52c904 = _0x99b214;
    const _0x4deaa9 = _0x52c904 === "smb" ? "cbSmbFolderTree" : _0x52c904 === "sftp" ? "cbSftpFolderTree" : _0x52c904 === "dlna" ? "cbDlnaFolderTree" : _0x52c904 === "webdav" ? "cbWebdavFolderTree" : _0x52c904 === "openlist" ? "cbOpenListFolderTree" : "cbFolderTree";
    const _0x28f196 = document.getElementById(_0x4deaa9);
    if (!_0x28f196) {
      return;
    }
    _0x28f196.querySelectorAll(".cb-folder-item").forEach(_0x19f9b0 => {
      _0x19f9b0.addEventListener("click", _0x1c5e38 => {
        _0x1c5e38.stopPropagation();
        const _0x519475 = _0x19f9b0.dataset.path;
        if (!_0x519475) {
          return;
        }
        var _0x1545f0 = typeof _0x55ffb2 === "function" ? _0x55ffb2(_0x519475, _0x52c904) : null;
        _0xa02f33({
          cloudType: _0x52c904,
          path: _0x519475,
          historyOverride: Array.isArray(_0x1545f0) && _0x1545f0.length ? _0x1545f0 : [_0x519475],
          replaceHistory: true
        });
        _0x28f196.querySelectorAll(".cb-folder-item").forEach(_0x66d7e4 => _0x66d7e4.classList.remove("active"));
        _0x19f9b0.classList.add("active");
      });
    });
    if (_0x52c904 === "webdav" || _0x52c904 === "smb") {
      _0x28f196.querySelectorAll(".cb-account-item").forEach(function (_0x4d6d8e) {
        _0x4d6d8e.addEventListener("click", function (_0x20a7f0) {
          if (_0x20a7f0.target && _0x20a7f0.target.classList && _0x20a7f0.target.classList.contains("cb-account-item-remove")) {
            return;
          }
          _0x20a7f0.stopPropagation();
          var _0x3123fd = _0x4d6d8e.getAttribute("data-acc-id");
          if (!_0x3123fd) {
            return;
          }
          if (_0x4d6d8e.classList.contains("active")) {
            return;
          }
          var _0x22d74a = false;
          try {
            if (_0x52c904 === "webdav" && typeof window.cd2SetActiveWebdavAccount === "function") {
              _0x22d74a = window.cd2SetActiveWebdavAccount(_0x3123fd);
            } else if (_0x52c904 === "smb" && typeof window.cd2SetActiveSmbAccount === "function") {
              _0x22d74a = window.cd2SetActiveSmbAccount(_0x3123fd);
            }
          } catch (_0x54936e) {
            _0x22d74a = false;
          }
          if (_0x22d74a) {
            try {
              if (typeof _0xa02f33 === "function") {
                var _0xc36c07 = typeof _0x15127f === "function" ? _0x15127f(_0x52c904) : null;
                _0xa02f33({
                  cloudType: _0x52c904,
                  path: _0xc36c07 && _0xc36c07.path ? _0xc36c07.path : "/",
                  historyOverride: _0xc36c07 && _0xc36c07.historyOverride,
                  replaceHistory: true,
                  forceConnect: true
                });
              }
            } catch (_0xd53ae4) {}
            if (window._showToast) {
              window._showToast("已切换账户", "✅");
            }
          }
        });
      });
      _0x28f196.querySelectorAll(".cb-account-item-remove").forEach(function (_0x40c459) {
        _0x40c459.addEventListener("click", function (_0x2a737f) {
          _0x2a737f.stopPropagation();
          var _0x488a2e = _0x40c459.getAttribute("data-remove-id");
          if (!_0x488a2e) {
            return;
          }
          function _0x49304c() {
            var _0x1686ec = false;
            try {
              if (_0x52c904 === "webdav" && typeof window.cd2RemoveWebdavAccount === "function") {
                _0x1686ec = window.cd2RemoveWebdavAccount(_0x488a2e);
              } else if (_0x52c904 === "smb" && typeof window.cd2RemoveSmbAccount === "function") {
                _0x1686ec = window.cd2RemoveSmbAccount(_0x488a2e);
              }
            } catch (_0x57f828) {
              _0x1686ec = false;
            }
            if (_0x1686ec) {
              if (window._showToast) {
                window._showToast("已移除账户", "✅");
              }
              try {
                if (typeof _0x2a7322 === "function") {
                  _0x2a7322();
                }
                if (typeof _0x11ec97 === "function") {
                  _0x11ec97();
                }
              } catch (_0x49da36) {}
            }
          }
          if (typeof _clShowConfirmDialog === "function") {
            _clShowConfirmDialog("确定要移除此账户吗?\n该账户的连接信息将被永久删除。", _0x49304c);
          } else if (typeof window._clShowConfirmDialog === "function") {
            window._clShowConfirmDialog("确定要移除此账户吗?\n该账户的连接信息将被永久删除。", _0x49304c);
          } else if (window.confirm && window.confirm("确定要移除此账户吗?")) {
            _0x49304c();
          }
        });
      });
      var _0x3328fe = _0x28f196.querySelector("#cbAccountAddBtn");
      if (_0x3328fe) {
        _0x3328fe.addEventListener("click", function (_0x17c9ad) {
          _0x17c9ad.stopPropagation();
          if (typeof window.cd2CheckAccountQuota === "function") {
            var _0x47c964 = window.cd2CheckAccountQuota(_0x52c904, null);
            if (!_0x47c964.ok) {
              if (window._showToast) {
                window._showToast(_0x47c964.message, "🔒");
              }
              return;
            }
          }
          if (window.CinemaOSLogin && typeof window.CinemaOSLogin.openCloudModal === "function") {
            window.CinemaOSLogin.openCloudModal(_0x52c904, {
              forceForm: true,
              blank: true
            });
            if (window._showToast) {
              window._showToast("请填写新账户信息", "➕");
            }
          } else if (typeof window.cd2ShowConfigDialog === "function") {
            window.cd2ShowConfigDialog(_0x52c904);
            if (_0x52c904 === "webdav" && typeof window.cd2EditConfigNew === "function") {
              window.cd2EditConfigNew("webdav");
              ["pwWebdavUrl", "pwWebdavUser", "pwWebdavPass"].forEach(function (_0x2c496d) {
                var _0x2a94ad = document.getElementById(_0x2c496d);
                if (_0x2a94ad) {
                  _0x2a94ad.value = "";
                }
              });
            } else if (_0x52c904 === "smb" && typeof window.cd2EditLocalConfig === "function") {
              window.cd2EditLocalConfig("smb");
              ["pwSmbIp", "pwSmbShare", "pwSmbUser", "pwSmbPass"].forEach(function (_0x1b5aab) {
                var _0x387ca5 = document.getElementById(_0x1b5aab);
                if (_0x387ca5) {
                  _0x387ca5.value = "";
                }
              });
            }
            if (window._showToast) {
              window._showToast("请填写新账户信息", "➕");
            }
          }
        });
      }
    }
  }
  function _0xad7a1b(_0x2b5bf0) {
    if (!_0x2b5bf0 || _0x2b5bf0 === 0) {
      return "";
    }
    const _0x2bdea1 = ["B", "KB", "MB", "GB", "TB"];
    let _0xbf7fe0 = 0;
    while (_0x2b5bf0 >= 1024 && _0xbf7fe0 < _0x2bdea1.length - 1) {
      _0x2b5bf0 /= 1024;
      _0xbf7fe0++;
    }
    return _0x2b5bf0.toFixed(_0xbf7fe0 > 0 ? 1 : 0) + " " + _0x2bdea1[_0xbf7fe0];
  }
  function _0xf330a5(_0x4936ab, _0x1ba496, _0x46a6f2) {
    var _0x8c63fa = String(_0x4936ab || "").toLowerCase();
    var _0x1d040a = [];
    if (/(?:^|[^a-z0-9])(?:2160p|4k|uhd)(?:[^a-z0-9]|$)/.test(_0x8c63fa)) {
      _0x1d040a.push("4K");
    } else if (/(?:^|[^a-z0-9])(?:1080p|fhd)(?:[^a-z0-9]|$)/.test(_0x8c63fa)) {
      _0x1d040a.push("1080P");
    } else if (/(?:^|[^a-z0-9])720p(?:[^a-z0-9]|$)/.test(_0x8c63fa)) {
      _0x1d040a.push("720P");
    }
    var _0x265b23 = /(?:^|[^a-z0-9])(?:dv|dovi)(?:[^a-z0-9]|$)/.test(_0x8c63fa) || /dolby[\s.\-_]?vision/.test(_0x8c63fa);
    var _0x407ba0 = /(?:^|[^a-z0-9])(?:hdr10\+|hdr10plus)(?:[^a-z0-9]|$)/.test(_0x8c63fa);
    var _0x4c5a69 = /(?:^|[^a-z0-9])hdr10(?:[^a-z0-9+]|$)/.test(_0x8c63fa);
    var _0x5f49cd = /(?:^|[^a-z0-9])hdr(?:[^a-z0-9+]|$)/.test(_0x8c63fa);
    var _0x431b7a = /(?:^|[^a-z0-9])bt[.\-_]?2020(?:[^a-z0-9]|$)/.test(_0x8c63fa);
    var _0x121cef = /(?:^|[^a-z0-9])hlg(?:[^a-z0-9]|$)/.test(_0x8c63fa);
    var _0x162abe = /hdr[\s.\-_]?vivid/.test(_0x8c63fa);
    var _0x284ab2 = /(?:^|[^a-z0-9])sdr(?:[^a-z0-9]|$)/.test(_0x8c63fa);
    var _0x24d36e = /(?:^|[^a-z0-9])10[\s.\-_]?bit(?:[^a-z0-9]|$)/.test(_0x8c63fa);
    var _0x1a3737 = "";
    if (_0x265b23) {
      var _0x168d63 = _0x8c63fa.match(/(?:^|[^a-z0-9])p(5|7|8(?:\.1)?)(?:[^a-z0-9]|$)/);
      if (_0x168d63) {
        _0x1a3737 = " P" + _0x168d63[1].toUpperCase();
      }
    }
    if (_0x265b23) {
      _0x1d040a.push("DOLBY" + _0x1a3737);
    }
    if (_0x407ba0) {
      _0x1d040a.push("HDR10+");
    } else if (_0x4c5a69) {
      _0x1d040a.push("HDR10");
    } else if (_0x5f49cd) {
      _0x1d040a.push("HDR");
    }
    if (_0x121cef && _0x1d040a.indexOf("HDR") < 0 && _0x1d040a.indexOf("HDR10") < 0 && _0x1d040a.indexOf("HDR10+") < 0) {
      _0x1d040a.push("HLG");
    }
    if (_0x162abe && _0x1d040a.indexOf("HDR") < 0 && _0x1d040a.indexOf("HDR10") < 0 && _0x1d040a.indexOf("HDR10+") < 0) {
      _0x1d040a.push("HDRVivid");
    }
    if (_0x24d36e && _0x1d040a.indexOf("HDR") < 0 && _0x1d040a.indexOf("HDR10") < 0 && _0x1d040a.indexOf("HDR10+") < 0 && !_0x265b23 && !_0x162abe) {
      _0x1d040a.push("10BIT");
    }
    if (_0x284ab2 && _0x1d040a.indexOf("HDR") < 0 && _0x1d040a.indexOf("HDR10") < 0 && _0x1d040a.indexOf("HDR10+") < 0 && !_0x265b23 && !_0x121cef && !_0x162abe) {
      _0x1d040a.push("SDR");
    }
    if (/(?:^|[^a-z0-9])(?:atmos|truehd)(?:[^a-z0-9]|$)/.test(_0x8c63fa)) {
      _0x1d040a.push("ATMOS");
    } else if (/(?:^|[^a-z0-9])(?:dts-?hd|dtsx|dts:?x|dts-?ma)(?:[^a-z0-9]|$)/.test(_0x8c63fa)) {
      _0x1d040a.push("DTS-HD");
    } else if (/(?:^|[^a-z0-9])dts(?:[^a-z0-9]|$)/.test(_0x8c63fa)) {
      _0x1d040a.push("DTS");
    }
    if (/(?:^|[^a-z0-9])(?:hevc|h\.?265|x265)(?:[^a-z0-9]|$)/.test(_0x8c63fa)) {
      _0x1d040a.push("HEVC");
    } else if (/(?:^|[^a-z0-9])av1(?:[^a-z0-9]|$)/.test(_0x8c63fa)) {
      _0x1d040a.push("AV1");
    } else if (/(?:^|[^a-z0-9])(?:h\.?264|x264|avc)(?:[^a-z0-9]|$)/.test(_0x8c63fa)) {
      _0x1d040a.push("H264");
    }
    var _0x4eaffb = String(_0x4936ab || "");
    if (_0x1d040a.indexOf("4K") < 0 && /(?:^|[^a-zA-Z0-9])4K(?:[^a-zA-Z0-9]|$)|超高清/.test(_0x4eaffb)) {
      _0x1d040a.push("4K");
    }
    if (!_0x265b23 && /杜比视界|杜比視界/.test(_0x4eaffb)) {
      _0x1d040a.push("DOLBY");
    }
    if (_0x1d040a.indexOf("ATMOS") < 0 && /杜比全景声|全景聲|(?:^|[^a-zA-Z0-9])Atmos(?:[^a-zA-Z0-9]|$)/i.test(_0x4eaffb)) {
      _0x1d040a.push("ATMOS");
    }
    if (_0x1d040a.indexOf("HDR") < 0 && _0x1d040a.indexOf("HDR10") < 0 && _0x1d040a.indexOf("HDR10+") < 0 && /高动态范围|高動態範圍/.test(_0x4eaffb)) {
      _0x1d040a.push("HDR");
    }
    if (/(?:^|[^A-Za-z0-9])CC(?:[^A-Za-z0-9]|$)/.test(_0x4eaffb)) {
      _0x1d040a.push("CC");
    }
    if (/(?:^|[^A-Za-z0-9])SDH(?:[^A-Za-z0-9]|$)/.test(_0x4eaffb)) {
      _0x1d040a.push("SDH");
    }
    if (/(?:^|[^A-Za-z0-9])AD(?:[^A-Za-z0-9]|$)/.test(_0x4eaffb)) {
      _0x1d040a.push("AD");
    }
    var _0x378d20 = {};
    var _0x182e0b = [];
    for (var _0x3978c5 = 0; _0x3978c5 < _0x1d040a.length; _0x3978c5++) {
      if (!_0x378d20[_0x1d040a[_0x3978c5]]) {
        _0x378d20[_0x1d040a[_0x3978c5]] = true;
        _0x182e0b.push(_0x1d040a[_0x3978c5]);
      }
    }
    return _0x182e0b;
  }
  var _0x16c349 = "<svg viewBox=\"5 .8 1046.2 391.7\" fill=\"currentColor\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"m5 102.5v101.7l22.3-.5c14.6-.4 24.4-1.1 28.7-2.1 36.1-8.5 63.8-33.4 75.3-67.7 3.9-11.6 5-21.1 4.4-36.6-.7-20-5.2-34-16.3-51.1-13-19.9-32.9-34.4-57.4-41.9-7.9-2.4-10.2-2.6-32.7-3.1l-24.3-.4zm238.6-99.9c-44.3 9.5-76.2 45.3-80.6 90.5-3 30.8 8.6 61.1 32 83.2 10.4 9.9 21.2 16.5 34.5 21.3 13.3 4.7 25.3 6.4 46.8 6.4h17.7v-203l-21.7.1c-15.2 0-23.9.5-28.7 1.5zm111.6 99.6.3 101.3h42.5c30.9 0 44.3-.4 49-1.3 21.3-4.3 40.7-14.8 55-29.9 11.9-12.4 19.4-25.5 24.7-42.8 2.5-8.4 2.7-10.3 2.7-27 .1-15.8-.2-18.9-2.2-25.9-7.2-25.1-22.1-45.8-42.4-59-9.7-6.3-17-9.7-28.8-13.4l-8.5-2.6-46.3-.4-46.2-.3zm82.5-70.1c16.5 2.2 28.3 8.1 40.4 19.9 22.7 22.3 27.9 55 13.3 83.1-7 13.3-17.6 23.4-31.9 30.4-13.2 6.5-19.7 7.5-49 7.5h-24.5v-70.3c0-38.7.3-70.7.7-71 1.1-1.1 42.5-.8 51 .4zm269.3 70.4v101.5h31v-203h-31zm57 0v101.5h30v-6c0-3.3.2-6 .5-6 .2 0 3.3 1.5 6.7 3.4 20.2 11 43.3 11.3 64.8.9 7.9-3.8 10.8-5.9 18-13.2 7.2-7.1 9.5-10.2 13.4-18.1 10.2-20.7 10.2-41.4.1-62.5-12-25.1-39.4-41.1-67-39.1-11.5.8-22.5 4.2-30.7 9.3-2.1 1.3-4.2 2.3-4.8 2.3-.7 0-1-12.5-1-37v-37h-30zm83.2-9.5c21.9 6.7 34.8 31 28 52.7-6.2 19.8-26.8 32.8-46.6 29.5-9.6-1.5-16.8-5.2-23.5-11.9-13.1-13.2-16.4-31.1-8.7-47.8 2.7-6 10.1-14.5 15.8-18.1 10-6.3 23.4-8 35-4.4zm-243.7-28.6c-25.3 4.9-46 23.2-54.2 48.1-2.3 7-2.6 9.6-2.6 21s.3 14 2.6 21c3.7 11.3 9 19.8 17.7 28.6 8.4 8.5 17 13.8 28.8 17.7 6.7 2.2 9.4 2.6 20.7 2.6s14-.4 20.7-2.6c11.9-3.9 20.4-9.2 28.8-17.7 8.7-8.9 14-17.4 17.7-28.6 2.2-6.7 2.6-9.9 2.7-20 .1-13.7-1.4-20.7-6.9-32-13.4-27.7-45.7-44-76-38.1zm25.2 28.4c11.7 3.7 20.6 11.4 26 22.9 12.1 25.3-3.8 54.8-32.1 59.5-25.8 4.3-50.3-18.3-48.3-44.7 2-27.1 28.7-45.7 54.4-37.7z\"/><path d=\"m905.9 67.2c1 2.4 13.8 31.2 28.5 64.2l26.6 59.8-7.2 16.2c-3.9 8.8-7.8 17.1-8.6 18.3-3.7 5.8-13.2 8-20.8 4.8l-3.5-1.4-1.8 4.2c-1 2.3-3.7 8.4-6 13.5-2.3 5.2-3.9 9.7-3.6 10.2.3.4 4 2.3 8.3 4.1 7 3.1 8.6 3.4 17.7 3.4 9.3 0 10.5-.2 16.7-3.3 7.6-3.7 14.9-10.4 18-16.6 2.9-5.7 79.9-177.7 80.5-179.9.5-1.6-.6-1.7-16.1-1.5l-16.7.3-18.5 41.5c-10.2 22.8-19.2 43.1-20 45l-1.5 3.5-20.1-45.3-20.1-45.2h-33.6zm-640.9 229c0 .2 8.1 21.1 17.9 46.3l17.9 46 5.9.3 5.9.3 17.8-45.3c9.8-24.9 18-45.9 18.3-46.6.4-.9-1.3-1.2-6.5-1.2-4.7 0-7.1.4-7.4 1.2-.3.7-6.5 17.6-13.8 37.5-7.3 20-13.6 36.3-13.9 36.3s-6.7-16.8-14.2-37.3l-13.6-37.2-7.2-.3c-3.9-.2-7.1-.1-7.1 0zm115.5 1c-.3.7-.4 21.5-.3 46.3l.3 45 6.3.3 6.2.3v-93.1h-6c-3.9 0-6.2.4-6.5 1.2zm77.5-.2c-9.7 1.6-17.8 7.2-21.1 14.5-2.3 5-2.4 14.3-.3 19.3 3.2 7.7 9.1 11.7 24.4 16.7 9.9 3.2 14.6 6.4 16.6 11.2 2.8 6.5-1.1 14.9-8.3 17.9-7.8 3.3-21.2.1-26.1-6.1l-1.9-2.4-4.8 4.3-4.8 4.2 4.3 3.7c12.1 10.3 34.7 11.2 46.2 1.7 5.4-4.4 8.8-12 8.8-19.4-.1-13-7.9-21.3-24.2-25.6-2.4-.7-7.1-2.5-10.4-4.1-4.8-2.2-6.6-3.7-7.9-6.5-3.2-6.7-.5-13.8 6.5-17.4 7.3-3.7 19.3-1.8 24.4 3.9l2 2.2 4.3-4.3c4.1-4 4.2-4.3 2.5-6.1-2.7-3-10.2-6.4-16.7-7.6-6.4-1.2-7-1.2-13.5-.1zm74 45.5v46.5h13v-93h-13zm89-45.5c-14.7 2.5-26.4 11.4-32.8 24.9-3.2 6.5-3.6 8.4-4 17.5-.7 16.1 3.3 27.1 13.5 36.7 14 13.2 36 16.4 54.1 7.7 22.7-10.8 31.6-39.5 19.8-63.4-8.8-17.7-29-27.1-50.6-23.4zm23.2 13.2c10 4.6 16.5 13.6 18.8 26.1 2 10.6-1.8 23.7-8.8 31-10.1 10.5-24.5 13.2-37.7 7.3-7.4-3.3-12-7.9-15.7-15.4-3.1-6.2-3.3-7.4-3.3-16.7 0-8.7.4-10.7 2.6-15.5 6.4-13.7 17.3-20.4 32-19.6 4.3.2 8.5 1.2 12.1 2.8zm69.3-13c-.3.7-.4 21.5-.3 46.3l.3 45 6.3.3 6.2.3v-37.6c0-20.7.3-37.4.8-37.1.4.2 11.5 17.1 24.7 37.5l24 37.1h15.5v-93h-12l-.2 37.2-.3 37.2-24.1-37-24.1-36.9-8.2-.3c-5.9-.2-8.3.1-8.6 1z\"/></svg>";
  var _0x1d8a7b = "<svg viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M18.75 3.50098C20.5449 3.50098 22 4.95605 22 6.75098V17.2536C22 19.0485 20.5449 20.5036 18.75 20.5036H5.25C3.45507 20.5036 2 19.0485 2 17.2536V6.75098C2 4.95605 3.45507 3.50098 5.25 3.50098H18.75ZM8.37846 8.99359C8.06466 8.99359 7.80488 9.22485 7.76024 9.52623L7.75346 9.61859L7.75285 11.3866H6.27185V9.63582L6.26508 9.54346C6.22044 9.24208 5.96065 9.01082 5.64685 9.01082C5.33306 9.01082 5.07327 9.24208 5.02863 9.54346L5.02185 9.63582V14.3877L5.02863 14.4801C5.07327 14.7814 5.33306 15.0127 5.64685 15.0127C5.96065 15.0127 6.22044 14.7814 6.26508 14.4801L6.27185 14.3877V12.6366H7.75285L7.75346 14.3705L7.76024 14.4628C7.80488 14.7642 8.06466 14.9955 8.37846 14.9955C8.69226 14.9955 8.95204 14.7642 8.99669 14.4628L9.00346 14.3705V9.61859L8.99669 9.52623C8.95204 9.22485 8.69226 8.99359 8.37846 8.99359ZM17.2012 9.01611H15.6286L15.5362 9.02289C15.2681 9.06264 15.0555 9.27262 15.0119 9.53937L15.0036 9.64184L15.0092 14.3765L15.0168 14.4849L15.0399 14.5876C15.222 15.1697 16.1534 15.1366 16.2509 14.4894L16.2592 14.3758L16.2585 12.6244L17.0006 12.6241L17.8009 14.6094L17.8463 14.7004C18.0023 14.9577 18.326 15.0716 18.6142 14.9555C18.9023 14.8394 19.0566 14.5328 18.9906 14.2393L18.9602 14.1422L18.2215 12.3089C18.695 11.9836 19.0055 11.4383 19.0055 10.8205C19.0055 9.87378 18.2765 9.09736 17.3492 9.02209L17.2012 9.01611ZM11.3754 9.00644H10.6246L10.5322 9.01322C10.2643 9.0529 10.0518 9.26257 10.0079 9.52907L9.99959 9.63144V14.3731L10.0064 14.4654C10.0461 14.7333 10.2557 14.9458 10.5222 14.9897L10.6246 14.9981H11.3754L11.5414 14.9929C12.8589 14.9107 13.913 13.8566 13.9952 12.5391L14.0004 12.3731V11.6314L13.9952 11.4654C13.913 10.1479 12.8589 9.09383 11.5414 9.01161L11.3754 9.00644ZM11.3754 10.2564C12.0901 10.2564 12.6775 10.8018 12.7441 11.499L12.7504 11.6314V12.3731L12.7441 12.5055C12.6816 13.1592 12.1615 13.6793 11.5078 13.7418L11.3754 13.7481L11.249 13.7474V10.2564H11.3754ZM16.2545 10.2654L17.2012 10.2661L17.2911 10.2734C17.5545 10.3163 17.7555 10.5449 17.7555 10.8205C17.7555 11.096 17.5545 11.3246 17.2911 11.3676L17.2012 11.3749L16.2555 11.3744L16.2545 10.2654Z\" fill=\"currentColor\"/></svg>";
  function _0x44a655(_0x4afb67) {
    if (/^(4K|1080P|720P)$/.test(_0x4afb67)) {
      return {
        cls: "quality cb-badge-res",
        html: _0x4afb67
      };
    }
    if (String(_0x4afb67).indexOf("DOLBY") === 0) {
      return {
        cls: "hdr cb-badge-mark cb-badge-dv",
        html: _0x16c349,
        title: "杜比视界" + String(_0x4afb67).slice(5)
      };
    }
    if (["HDR", "HDR10", "HDR10+", "HLG", "HDRVivid"].indexOf(_0x4afb67) >= 0) {
      return {
        cls: "hdr cb-badge-mark cb-badge-hdricon",
        html: _0x1d8a7b,
        title: _0x4afb67
      };
    }
    if (_0x4afb67 === "ATMOS") {
      return {
        cls: "hdr cb-badge-mark cb-badge-atmos",
        html: "<span class=\"cb-atmos-l\">DOLBY</span><span class=\"cb-atmos-l\">ATMOS</span>",
        title: "杜比全景声"
      };
    }
    if (/^(CC|SDH|AD)$/.test(_0x4afb67)) {
      return {
        cls: "cb-badge-access",
        html: _0x4afb67
      };
    }
    if (/^(HEVC|AV1|H264|DTS|DTS-HD|10BIT|SDR)$/.test(_0x4afb67)) {
      return {
        cls: "cb-badge-access",
        html: _0x4afb67
      };
    }
    return null;
  }
  function _0x3f9c6e(_0x2df5b1) {
    var _0x10c1a5 = _0x44a655(_0x2df5b1);
    if (_0x10c1a5) {
      return {
        html: "<span class=\"cb-hero-badge " + _0x10c1a5.cls + "\"" + (_0x10c1a5.title ? " title=\"" + _0x10c1a5.title + "\"" : "") + ">" + _0x10c1a5.html + "</span>",
        data: {
          label: _0x2df5b1,
          type: _0x10c1a5.cls,
          html: _0x10c1a5.html,
          title: _0x10c1a5.title || ""
        }
      };
    }
    return null;
  }
  var _0x545b56 = {};
  var _0x51de71 = {
    path: "",
    until: 0
  };
  var _0x49c9df = 400;
  function _0x49bbb3(_0x32f349, _0x55f37b) {
    if (!_0x32f349 || !_0x55f37b) {
      return;
    }
    var _0x28bc37 = "";
    var _0x5d61de = [];
    var _0x126cf0 = {};
    _0x55f37b.forEach(function (_0x37e0c2) {
      var _0x4c33bb = String(_0x37e0c2 == null ? "" : _0x37e0c2).trim().toUpperCase();
      if (!_0x4c33bb || _0x126cf0[_0x4c33bb]) {
        return;
      }
      _0x126cf0[_0x4c33bb] = 1;
      var _0x301b92 = _0x3f9c6e(_0x37e0c2);
      if (_0x301b92) {
        _0x28bc37 += _0x301b92.html;
        _0x5d61de.push(_0x301b92.data);
        return;
      }
      var _0x40e234 = ["HDR", "HDR10", "HDR10+", "DOLBY", "ATMOS", "DTS", "DTS-HD", "HLG", "HDRVivid"].indexOf(_0x37e0c2) >= 0 || _0x37e0c2.indexOf("DOLBY") === 0 ? "hdr" : "quality";
      _0x28bc37 += "<span class=\"cb-hero-badge " + _0x40e234 + "\">" + _0x37e0c2 + "</span>";
      _0x5d61de.push({
        label: _0x37e0c2,
        type: _0x40e234
      });
    });
    if (!window.PolarisSolid || !window.PolarisSolid.routeCbHeroBadges || !window.PolarisSolid.routeCbHeroBadges(_0x32f349, _0x5d61de)) {
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x32f349, _0x28bc37, "set", "I_CLOUD_BROWSER")) {
        _0x32f349.innerHTML = _0x28bc37;
      }
    }
  }
  function _0x5a626c(_0x5c257f, _0x1fbdcd) {
    var _0x43206e = _0x1fbdcd || _0x5c257f && _0x5c257f.cloudType || _0x99b214 || "";
    var _0x3b5cc7 = String(_0x5c257f && (_0x5c257f._tmdbSourceKey || _0x5c257f.sourceKey) || _0x57e021(_0x43206e));
    return String(_0x43206e) + "|" + _0x3b5cc7 + "|" + String(_0x5c257f && _0x5c257f.path || "");
  }
  async function _0x4d7487(_0x4e0c54, _0x1a94c6) {
    try {
      if (!_0x4e0c54 || !_0x4e0c54.path || !_0x1a94c6) {
        return;
      }
      if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
        return;
      }
      var _0x126448 = _0x4e0c54.cloudType || _0x99b214 || "";
      var _0x76cee7 = _0x5a626c(_0x4e0c54, _0x126448);
      var _0x11d91c = _0x545b56[_0x76cee7];
      if (_0x11d91c && _0x11d91c.fail) {
        if (Date.now() - _0x11d91c.ts < 600000) {
          return;
        }
        _0x11d91c = null;
        delete _0x545b56[_0x76cee7];
      }
      if (!_0x11d91c) {
        await new Promise(function (_0x11088d) {
          setTimeout(_0x11088d, _0x49c9df);
        });
        _0x11d91c = _0x545b56[_0x76cee7] || null;
        if (_0x11d91c && _0x11d91c.fail) {
          return;
        }
      }
      if (!_0x11d91c) {
        if (String(_0x4e0c54.path) === _0x51de71.path && Date.now() < _0x51de71.until) {
          return;
        }
        if (!window.cbCurrentHero || _0x5a626c(window.cbCurrentHero, _0x99b214 || "") !== _0x76cee7) {
          return;
        }
        var _0x15fd18 = null;
        var _0x2b5e1a = [];
        if (_0x126448 === "local" || _0x126448 === "smb") {
          _0x15fd18 = _0x4e0c54.path;
        } else if (_0x126448 === "cd2" || _0x126448 === "openlist" || _0x126448 === "webdav") {
          try {
            var _0x4e4b3b = typeof _0x39e940 === "function" ? _0x39e940()[_0x126448] || {} : {};
            var _0x5f1bf5 = String(_0x4e0c54._tmdbSourceKey || _0x4e0c54.sourceKey || "");
            if (_0x5f1bf5 && _0x57e021(_0x126448, _0x4e4b3b, null) !== _0x5f1bf5) {
              return;
            }
            if (typeof cloudResolvePlayableUrl === "function") {
              var _0x41416a = await cloudResolvePlayableUrl(_0x126448, _0x4e4b3b, _0x4e0c54.path, {
                allowLogin: false
              });
              if (_0x41416a && _0x41416a.url) {
                _0x15fd18 = _0x41416a.url;
                if (Array.isArray(_0x41416a.httpHeaders)) {
                  _0x41416a.httpHeaders.forEach(function (_0x54fdad) {
                    var _0x348ed8 = String(_0x54fdad == null ? "" : _0x54fdad);
                    var _0x42a57d = _0x348ed8.indexOf(":");
                    if (_0x42a57d > 0) {
                      _0x2b5e1a.push({
                        name: _0x348ed8.slice(0, _0x42a57d).trim(),
                        value: _0x348ed8.slice(_0x42a57d + 1).trim()
                      });
                    }
                  });
                }
              }
            }
          } catch (_0x11513c) {}
        }
        if (!_0x15fd18) {
          _0x545b56[_0x76cee7] = {
            fail: true,
            ts: Date.now()
          };
          return;
        }
        var _0xfdd1c5 = await window.ipcRenderer.invoke("ffmpeg-probe", _0x15fd18, _0x2b5e1a);
        if (!_0xfdd1c5 || !_0xfdd1c5.video || !_0xfdd1c5.video.width && !_0xfdd1c5.video.height) {
          _0x545b56[_0x76cee7] = {
            fail: true,
            ts: Date.now()
          };
          return;
        }
        _0x11d91c = {
          v: _0xfdd1c5.video,
          a: _0xfdd1c5.audio || null,
          acc: _0xfdd1c5.accessibility || null
        };
        _0x545b56[_0x76cee7] = _0x11d91c;
      }
      if (!window.cbCurrentHero || _0x5a626c(window.cbCurrentHero, _0x99b214 || "") !== _0x76cee7) {
        return;
      }
      var _0x52e807 = _0x11d91c.v;
      var _0x48b24b = _0x11d91c.a;
      var _0x23054b = parseInt(_0x52e807.width, 10) || 0;
      var _0x493c4b = parseInt(_0x52e807.height, 10) || 0;
      if (!_0x23054b && !_0x493c4b) {
        return;
      }
      var _0x11b5f0 = _0x23054b >= 3840 || _0x493c4b >= 2160 ? "4K" : _0x23054b >= 1920 || _0x493c4b >= 1080 ? "1080P" : _0x23054b >= 1280 || _0x493c4b >= 720 ? "720P" : "";
      var _0x4055f9 = "";
      var _0x9fe4f3 = String(_0x52e807.hdrType || "").toLowerCase();
      if (_0x9fe4f3.indexOf("dolby") >= 0 || _0x9fe4f3.indexOf("dovi") >= 0) {
        _0x4055f9 = "DOLBY";
      } else if (_0x9fe4f3.indexOf("hdr10plus") >= 0) {
        _0x4055f9 = "HDR10+";
      } else if (_0x9fe4f3.indexOf("hdr10") >= 0) {
        _0x4055f9 = "HDR10";
      } else if (_0x9fe4f3.indexOf("hlg") >= 0) {
        _0x4055f9 = "HLG";
      } else if (_0x52e807.hdr === true) {
        _0x4055f9 = "HDR";
      }
      if (_0x4055f9 === "DOLBY") {
        var _0x589812 = /^Profile(\d)$/.exec(String(_0x52e807.dvProfile || ""));
        if (_0x589812) {
          _0x4055f9 = "DOLBY P" + _0x589812[1];
        }
      }
      var _0x4e856f = "";
      var _0x1425eb = String(_0x52e807.codec || "").toLowerCase();
      if (_0x1425eb.indexOf("hevc") >= 0 || _0x1425eb.indexOf("265") >= 0) {
        _0x4e856f = "HEVC";
      } else if (_0x1425eb === "av1" || _0x1425eb.indexOf("av01") >= 0) {
        _0x4e856f = "AV1";
      } else if (_0x1425eb.indexOf("264") >= 0 || _0x1425eb.indexOf("avc") >= 0) {
        _0x4e856f = "H264";
      }
      var _0x4b281e = "";
      var _0x1f60bf = !!_0x48b24b && !!_0x48b24b.codec;
      if (_0x1f60bf) {
        var _0x5dc562 = String(_0x48b24b.profile || "").toLowerCase();
        var _0x2cbe61 = String(_0x48b24b.codec || "").toLowerCase();
        if (_0x5dc562.indexOf("atmos") >= 0) {
          _0x4b281e = "ATMOS";
        } else if (_0x2cbe61 === "dts") {
          _0x4b281e = _0x5dc562.indexOf("dts-hd") >= 0 ? "DTS-HD" : "DTS";
        }
      }
      var _0x473c24 = (parseInt(_0x52e807.bitDepth, 10) || 0) >= 10 || String(_0x52e807.profile || "").toLowerCase().indexOf("10") >= 0 || /10[lb]e/.test(String(_0x52e807.pixFmt || "").toLowerCase());
      var _0x25f6bb = ["4K", "1080P", "720P"];
      var _0xfc5531 = ["HDR", "HDR10", "HDR10+", "HLG", "HDRVivid", "10BIT", "SDR"];
      var _0x5b2da2 = ["HEVC", "AV1", "H264"];
      var _0x5bad21 = ["ATMOS", "DTS-HD", "DTS"];
      var _0x3f84af = (_0x4e0c54.badges || []).filter(function (_0x480267) {
        if (_0x25f6bb.indexOf(_0x480267) >= 0) {
          return false;
        }
        if (_0xfc5531.indexOf(_0x480267) >= 0 || _0x480267.indexOf("DOLBY") === 0) {
          return false;
        }
        if (_0x4e856f && _0x5b2da2.indexOf(_0x480267) >= 0) {
          return false;
        }
        if (_0x1f60bf && _0x5bad21.indexOf(_0x480267) >= 0) {
          return false;
        }
        return true;
      });
      var _0x1f757e = [];
      if (_0x11b5f0) {
        _0x1f757e.push(_0x11b5f0);
      }
      if (_0x4055f9) {
        _0x1f757e.push(_0x4055f9);
      }
      if (!_0x4055f9 && _0x473c24) {
        _0x1f757e.push("10BIT");
      }
      if (!_0x4055f9) {
        _0x1f757e.push("SDR");
      }
      if (_0x4b281e) {
        _0x1f757e.push(_0x4b281e);
      }
      if (_0x4e856f) {
        _0x1f757e.push(_0x4e856f);
      }
      _0x3f84af.forEach(function (_0x3cf89d) {
        if (_0x1f757e.indexOf(_0x3cf89d) < 0) {
          _0x1f757e.push(_0x3cf89d);
        }
      });
      var _0x5024cd = _0x11d91c.acc;
      if (_0x5024cd && _0x5024cd.sdh && _0x1f757e.indexOf("SDH") < 0) {
        _0x1f757e.push("SDH");
      }
      if (_0x5024cd && _0x5024cd.ad && _0x1f757e.indexOf("AD") < 0) {
        _0x1f757e.push("AD");
      }
      _0x4e0c54.badges = _0x1f757e;
      _0x49bbb3(_0x1a94c6, _0x1f757e);
      try {
        if (window.UnifiedCache && window.UnifiedCache.tmdb) {
          var _0x59775c = _0x56cde7(_0x4e0c54.path, _0x99b214, _0x4e0c54._tmdbSourceKey);
          var _0x151584 = window.UnifiedCache.tmdb.get(_0x59775c) || {};
          _0x151584.mpvVerifiedBadges = _0x1f757e.slice();
          window.UnifiedCache.tmdb.set(_0x59775c, _0x151584);
        }
      } catch (_0x2d570e) {}
      try {
        if (typeof _0x128cf8 === "function") {
          _0x128cf8(_0x4e0c54);
        }
      } catch (_0x48c081) {}
    } catch (_0x4e3cfa) {}
  }
  function _0x11c3b9(_0x50269c) {
    if (Array.isArray(_0x50269c)) {
      return _0x50269c.length > 0;
    }
    return !!String(_0x50269c == null ? "" : _0x50269c).trim();
  }
  function _0x233c31(_0x2981ef) {
    if (!_0x2981ef) {
      return false;
    }
    if (_0x11c3b9(_0x2981ef.originalLanguage) || _0x11c3b9(_0x2981ef.original_language) || _0x11c3b9(_0x2981ef.originCountry) || _0x11c3b9(_0x2981ef.origin_country)) {
      return true;
    }
    if (Array.isArray(_0x2981ef.productionCountries) && _0x2981ef.productionCountries.length) {
      return true;
    }
    if (Array.isArray(_0x2981ef.production_countries) && _0x2981ef.production_countries.length) {
      return true;
    }
    return false;
  }
  async function _0x8400bd(_0x59b387) {
    try {
      if (!_0x59b387 || !_0x59b387.id || typeof window.pwGetDetails !== "function") {
        return _0x59b387;
      }
      if (_0x233c31(_0x59b387)) {
        return _0x59b387;
      }
      var _0x182f26 = String(_0x59b387.type || _0x59b387.mediaType || "").toLowerCase();
      if (_0x182f26 === "series" || _0x182f26 === "show" || _0x182f26 === "tvshow") {
        _0x182f26 = "tv";
      }
      if (_0x182f26 !== "tv" && _0x182f26 !== "movie") {
        return _0x59b387;
      }
      var _0x35faca = await window.pwGetDetails(_0x59b387.id, _0x182f26);
      if (!_0x35faca || Number(_0x35faca.id) !== Number(_0x59b387.id)) {
        return _0x59b387;
      }
      _0x59b387.originalLanguage = _0x35faca.original_language || "";
      _0x59b387.originCountry = _0x35faca.origin_country || "";
      _0x59b387.productionCountries = Array.isArray(_0x35faca.production_countries) ? _0x35faca.production_countries.map(function (_0x527091) {
        return _0x527091 && (_0x527091.iso_3166_1 || _0x527091.name || _0x527091);
      }).filter(Boolean) : [];
    } catch (_0x475adc) {}
    return _0x59b387;
  }
  function _0x16b082() {
    var _0x2aa9bc = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.cascade || {};
    return {
      accept: typeof _0x2aa9bc.accept === "number" ? _0x2aa9bc.accept : 0.85,
      reject: typeof _0x2aa9bc.reject === "number" ? _0x2aa9bc.reject : 0.4,
      ambiguityMargin: 0.05,
      exactNoYearMargin: 0.1,
      maxCandidates: 5
    };
  }
  function _0x1528a0(_0x2939bb) {
    return _0x177080.isAcceptedIdentity(_0x2939bb);
  }
  function _0x16e476(_0x5c2a35) {
    return _0x177080.isUnresolved(_0x5c2a35);
  }
  function _0x24fa85(_0x71f18b, _0x226c72) {
    if (!_0x71f18b || _0x71f18b.id == null) {
      return _0x71f18b;
    }
    return _0x177080.attachAccepted(_0x71f18b, _0x226c72 || {
      reason: "verified_identity",
      score: Number(_0x71f18b._matchScore || _0x71f18b._confidence || 1)
    });
  }
  function _0x2414ce(_0x1d7fac, _0x4dc4a0) {
    return _0x177080.toUnresolvedResult(_0x1d7fac, _0x4dc4a0);
  }
  function _0x5dff0c(_0x2f8dd3) {
    return _0x177080.chooseUnresolved(_0x2f8dd3);
  }
  function _0x3f8796(_0x116024, _0x1f3349) {
    if (!_0x116024 || _0x116024.id == null) {
      return _0x116024;
    }
    _0x116024.userPinned = true;
    return _0x24fa85(_0x116024, {
      status: "accepted",
      reason: _0x1f3349 || "manual_user_selection",
      score: 1,
      margin: 1,
      candidates: [{
        id: _0x116024.id,
        type: _0x116024.type || _0x116024.mediaType || "",
        title: _0x116024.title || "",
        year: _0x116024.year || "",
        score: 1,
        family: "manual"
      }]
    });
  }
  function _0x3ee2d5(_0x22f542) {
    if (!_0x22f542 || _0x22f542.id == null || _0x22f542._decisionStatus) {
      return _0x22f542;
    }
    if (_0x22f542.userPinned === true || _0x22f542.matchMode === "manual") {
      return _0x3f8796(_0x22f542, "legacy_manual_cache_migrated");
    }
    return _0x22f542;
  }
  function _0x7456d4(_0x39efb7) {
    var _0x366a6a = !!_0x39efb7 && _0x39efb7.id != null && !_0x39efb7._decisionStatus && (_0x39efb7.userPinned === true || _0x39efb7.matchMode === "manual");
    var _0x52d96e = _0x3ee2d5(_0x39efb7);
    var _0x3371fb = _0x1528a0(_0x52d96e);
    return {
      value: _0x52d96e,
      accepted: _0x3371fb,
      migrated: _0x366a6a && _0x3371fb
    };
  }
  function _0x112659(_0x127fa0) {
    var _0x3587a9 = String(_0x127fa0 || "").toLowerCase();
    if (_0x3587a9.indexOf("nfo") >= 0) {
      return "nfo";
    }
    if (_0x3587a9.indexOf("folder") >= 0 || _0x3587a9.indexOf("neighbor") >= 0) {
      return "folder";
    }
    if (_0x3587a9.indexOf("file") >= 0 || _0x3587a9.indexOf("subtitle") >= 0 || _0x3587a9.indexOf("sequel") >= 0) {
      return "filename";
    }
    if (_0x3587a9.indexOf("douban") >= 0) {
      return "douban";
    }
    if (_0x3587a9.indexOf("english") >= 0) {
      return "english";
    }
    if (_0x3587a9.indexOf("ai") >= 0) {
      return "ai";
    }
    return _0x3587a9 || "search";
  }
  function _0x423edc(_0x5d9868) {
    var _0x483b3b = _0x112659(_0x5d9868);
    if (_0x483b3b === "nfo") {
      return "nfo-sidecar";
    }
    if (_0x483b3b === "folder" || _0x483b3b === "filename" || _0x483b3b === "english" || _0x483b3b === "ai") {
      return "filesystem-name-context";
    }
    if (_0x483b3b === "douban") {
      return "title-discovery";
    }
    return _0x483b3b || "search";
  }
  function _0x5536ef(_0x24f7f0, _0x368d36) {
    if (!_0x24f7f0 || !_0x368d36 || _0x368d36.status !== "found") {
      return _0x24f7f0;
    }
    var _0x586d68 = _0x368d36.metadata || {};
    var _0x2bbd8e = String(_0x24f7f0.type || _0x368d36.mediaType || "").toLowerCase();
    if (_0x2bbd8e === "series" || _0x2bbd8e === "show" || _0x2bbd8e === "tvshow") {
      _0x2bbd8e = "tv";
    }
    if (_0x2bbd8e !== "tv" && _0x2bbd8e !== "movie") {
      return _0x24f7f0;
    }
    if (_0x2bbd8e === "tv") {
      if (_0x586d68.seriesTitle) {
        _0x24f7f0.seriesTitle = _0x586d68.seriesTitle;
      }
      if (_0x586d68.episodeName) {
        _0x24f7f0.episodeName = _0x586d68.episodeName;
      }
      if (_0x586d68.episodeOverview) {
        _0x24f7f0.episodeOverview = _0x586d68.episodeOverview;
      }
      if (_0x586d68.seriesTitle && !_0x24f7f0.title) {
        _0x24f7f0.title = _0x586d68.seriesTitle;
      }
    } else if (_0x586d68.title) {
      _0x24f7f0.title = _0x586d68.title;
    }
    if (_0x586d68.year) {
      _0x24f7f0.year = _0x586d68.year;
    }
    if (_0x586d68.desc) {
      _0x24f7f0.overview = _0x586d68.desc;
    }
    if (_0x586d68.rating) {
      _0x24f7f0.rating = _0x586d68.rating;
    }
    if (_0x586d68.poster) {
      _0x24f7f0.poster = _0x586d68.poster;
    }
    if (_0x586d68.backdrop) {
      _0x24f7f0.backdrop = _0x586d68.backdrop;
    }
    if (_0x586d68.genre) {
      _0x24f7f0.genres = _0x586d68.genre;
    }
    if (_0x586d68.runtime) {
      _0x24f7f0.runtime = _0x586d68.runtime;
    }
    if (_0x586d68.season != null) {
      _0x24f7f0.season = _0x586d68.season;
    }
    if (_0x586d68.episode != null) {
      _0x24f7f0.episode = _0x586d68.episode;
    }
    if (Array.isArray(_0x586d68.nfoBadges) && _0x586d68.nfoBadges.length) {
      _0x24f7f0.nfoBadges = _0x586d68.nfoBadges.slice();
    }
    _0x24f7f0.matchMode = "nfo";
    _0x24f7f0._source = "nfo-sidecar";
    _0x24f7f0._nfoPaths = (_0x368d36.hits || []).map(function (_0x1f6937) {
      return _0x1f6937.path;
    }).filter(Boolean);
    return _0x24f7f0;
  }
  async function _0x5692db(_0x52322e, _0x41e809, _0x414425, _0x4a7af1, _0x28dfc8, _0x4507ea, _0x3cfcbf, _0x353909) {
    const _0x4916b0 = _0x3cfcbf || _0x99b214 || "cd2";
    const _0x4bce5b = _0x4a7af1 || _0x57e021(_0x4916b0);
    const _0x4a03ef = _0x28dfc8 || {};
    if (!_0x4a03ef.cloudType) {
      _0x4a03ef.cloudType = _0x4916b0;
    }
    if (!_0x4a03ef.sourceKey) {
      _0x4a03ef.sourceKey = _0x4bce5b;
    }
    const _0x583321 = _0x3c2eda(_0x41e809, _0x4bce5b);
    const _0x522003 = _0x56cde7(_0x41e809, null, _0x4bce5b);
    if (_0x353909) {
      const _0x11c25c = _0x177080.normalizeType(_0x353909.type || _0x353909.mediaType);
      if (!_0x177080.validProviderId(_0x353909.id) || !_0x11c25c) {
        return _0x2414ce({
          status: "invalid_authority",
          reason: "accepted_identity_hint_invalid",
          score: 0,
          candidates: []
        }, {
          _source: "accepted-library-identity-refresh"
        });
      }
      if (typeof window.pwGetDetails !== "function") {
        return _0x2414ce({
          status: "transient_fail",
          reason: "tmdb_details_dependency_unavailable",
          score: 0,
          candidates: []
        }, {
          _source: "accepted-library-identity-refresh"
        });
      }
      try {
        const _0x3af6a1 = _0x4a03ef && Array.isArray(_0x4a03ef.siblingVideos) ? _0x4a03ef.siblingVideos : [];
        const _0x332194 = _0x3af6a1.find(function (_0x1f8dac) {
          return _0x1f8dac && _0x1f8dac.path === _0x41e809;
        }) || _0x353909;
        const _0x298a9e = await _0x36c1f4("tmdb", Number(_0x353909.id), _0x11c25c, window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p", "accepted-library-identity-refresh", _0x332194);
        if (_0x1528a0(_0x298a9e) && Number(_0x298a9e.id) === Number(_0x353909.id) && _0x298a9e.type === _0x11c25c) {
          return _0x298a9e;
        }
        if (_0x16e476(_0x298a9e)) {
          return _0x298a9e;
        }
        return _0x2414ce({
          status: "transient_fail",
          reason: "accepted_identity_refresh_missing",
          score: 0,
          candidates: []
        }, {
          _source: "accepted-library-identity-refresh"
        });
      } catch (_0x18abfd) {
        return _0x2414ce({
          status: "transient_fail",
          reason: "accepted_identity_refresh_error",
          score: 0,
          candidates: []
        }, {
          _source: "accepted-library-identity-refresh",
          _error: _0x18abfd && _0x18abfd.message || String(_0x18abfd)
        });
      }
    }
    if (window.UnifiedCache && window.UnifiedCache.tmdb) {
      let _0x2d9028 = window.UnifiedCache.tmdb.get(_0x522003);
      let _0x52c646 = false;
      if (!_0x2d9028 && _0x4916b0 === "local") {
        try {
          const _0x10c044 = window.UnifiedCache.tmdb.get("cb_" + _0x41e809);
          if (_0x10c044) {
            _0x2d9028 = _0x10c044;
            _0x52c646 = true;
          }
        } catch (_0xe116be) {}
      }
      const _0x1bbcc8 = _0x7456d4(_0x2d9028);
      _0x2d9028 = _0x1bbcc8.value;
      if (_0x1bbcc8.migrated || _0x52c646 && _0x1bbcc8.accepted) {
        try {
          window.UnifiedCache.tmdb.set(_0x522003, _0x2d9028);
        } catch (_0x483c6c) {}
      }
      if (_0x1bbcc8.accepted) {
        const _0x342d46 = _0x233c31(_0x2d9028);
        const _0xe60301 = await _0x8400bd(_0x2d9028);
        if (!_0x342d46 && _0x233c31(_0xe60301)) {
          try {
            window.UnifiedCache.tmdb.set(_0x522003, _0xe60301);
          } catch (_0x8772) {}
        }
        _0x54fd07.set(_0x583321, _0xe60301);
        console.log("[CloudBrowser] ✓ 命中全局缓存:", _0x52322e);
        return _0xe60301;
      }
    }
    if (_0x54fd07.has(_0x583321)) {
      let _0x4688cb = _0x54fd07.get(_0x583321);
      const _0x210272 = _0x7456d4(_0x4688cb);
      _0x4688cb = _0x210272.value;
      if (_0x210272.migrated) {
        _0x54fd07.set(_0x583321, _0x4688cb);
      }
      if (_0x4688cb && _0x4688cb.__neg === true) {
        if (Date.now() < _0x4688cb.until) {
          if (_0x4688cb.transient === true) {
            try {
              window.__pwTmdbNetFail = (Number(window.__pwTmdbNetFail) || 0) + 1;
            } catch (_0x48b35e) {}
          }
          return null;
        }
        _0x54fd07.delete(_0x583321);
      } else if (_0x210272.accepted) {
        const _0x471f0f = await _0x8400bd(_0x4688cb);
        _0x54fd07.set(_0x583321, _0x471f0f);
        return _0x471f0f;
      } else {
        _0x54fd07.delete(_0x583321);
      }
    }
    if (_0x4bed1d.has(_0x583321)) {
      return _0x4bed1d.get(_0x583321);
    }
    const _0xf9778 = (async () => {
      const _0x9ff4dc = Number(window.__pwTmdbNetFail) || 0;
      if (typeof window.pwParse !== "function" || typeof window.pwSearchMovie !== "function") {
        console.warn("[CloudBrowser] TMDB API函数未挂载到全局");
        return _0x2414ce({
          status: "transient_fail",
          reason: "scrape_dependencies_unavailable",
          score: 0,
          candidates: []
        }, {
          _source: "scrape-runtime"
        });
      }
      let _0x4baacf = await _0x186768(_0x52322e, _0x41e809, _0x414425, _0x4a03ef);
      if (_0x1528a0(_0x4baacf)) {
        _0x4baacf = await _0x8400bd(_0x4baacf);
        if (window.UnifiedCache && window.UnifiedCache.tmdb && !_0x4507ea) {
          try {
            const _0x410291 = window.UnifiedCache.tmdb.get(_0x522003);
            if (_0x410291 && Array.isArray(_0x410291.mpvVerifiedBadges) && _0x410291.mpvVerifiedBadges.length && !_0x4baacf.mpvVerifiedBadges) {
              _0x4baacf.mpvVerifiedBadges = _0x410291.mpvVerifiedBadges.slice();
            }
          } catch (_0x19d6d0) {}
          window.UnifiedCache.tmdb.set(_0x522003, _0x4baacf);
          console.log("[CloudBrowser] ✓ 已存入全局缓存:", _0x52322e);
        }
        if (!_0x4507ea) {
          _0x54fd07.set(_0x583321, _0x4baacf);
        }
        return _0x4baacf;
      }
      if (_0x16e476(_0x4baacf)) {
        return _0x4baacf;
      }
      if (!_0x4507ea && window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key) {
        _0x54fd07.set(_0x583321, {
          __neg: true,
          until: Date.now() + 120000,
          transient: (Number(window.__pwTmdbNetFail) || 0) > _0x9ff4dc
        });
      }
      return null;
    })();
    _0x4bed1d.set(_0x583321, _0xf9778);
    try {
      return await _0xf9778;
    } catch (_0x3246f1) {
      console.warn("[CloudBrowser] TMDB获取失败:", _0x3246f1);
      return _0x2414ce({
        status: "transient_fail",
        reason: "scrape_pipeline_error",
        score: 0,
        candidates: []
      }, {
        _source: "scrape-runtime",
        _error: _0x3246f1 && _0x3246f1.message || String(_0x3246f1)
      });
    } finally {
      _0x4bed1d.delete(_0x583321);
    }
  }
  window.cbGetTMDBInfo = _0x5692db;
  const _0x2bad2e = 12;
  const _0x4a27c5 = 20;
  function _0x1bf31f() {
    try {
      const _0x2a7bea = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.aiArbiter || {};
      return {
        enabled: _0x2a7bea.enabled !== false,
        proOnly: _0x2a7bea.proOnly !== false,
        minConfidence: typeof _0x2a7bea.minConfidence === "number" && _0x2a7bea.minConfidence > 0 ? _0x2a7bea.minConfidence : 0.85,
        maxCandidates: typeof _0x2a7bea.maxCandidates === "number" && _0x2a7bea.maxCandidates > 0 ? Math.min(12, _0x2a7bea.maxCandidates) : 8
      };
    } catch (_0x15b9fd) {
      return {
        enabled: true,
        proOnly: true,
        minConfidence: 0.85,
        maxCandidates: 8
      };
    }
  }
  function _0x1bfcf4() {
    try {
      const _0x7b8ec5 = _0x1bf31f();
      if (_0x7b8ec5.enabled === false) {
        return false;
      }
      if (_0x7b8ec5.proOnly !== true) {
        return true;
      }
      if (typeof window.__checkProStatus === "function" && window.__checkProStatus()) {
        return true;
      }
      if (typeof window.CinemaV10 !== "undefined" && window.CinemaV10 && typeof window.CinemaV10.isPro === "function" && window.CinemaV10.isPro()) {
        return true;
      }
      return false;
    } catch (_0x42f985) {
      return false;
    }
  }
  try {
    window.cbCanUseScrapeAI = _0x1bfcf4;
  } catch (_0x1aeaf8) {}
  function _0x5293a2(_0x3b3882, _0x131b74) {
    try {
      if (!_0x3b3882 || !_0x1528a0(_0x3b3882)) {
        return -1;
      }
      let _0x59b89c = -1;
      if (typeof _0x3b3882._matchScore === "number") {
        _0x59b89c = _0x3b3882._matchScore;
      } else if (typeof _0x3b3882._confidence === "number") {
        _0x59b89c = _0x3b3882._confidence;
      } else if (typeof _0x3b3882._aiConfidence === "number") {
        _0x59b89c = _0x3b3882._aiConfidence;
      } else {
        _0x59b89c = 0.5;
      }
      const _0x4ec884 = String(_0x131b74 && _0x131b74.source || _0x3b3882._candidateSource || "").toLowerCase();
      let _0x4957d2 = 0;
      if (_0x4ec884.indexOf("neighbor") >= 0) {
        _0x4957d2 = 0;
      } else if (_0x4ec884.indexOf("folder_cn") >= 0) {
        _0x4957d2 = 0.05;
      } else if (_0x4ec884.indexOf("folder_fulltext") >= 0) {
        _0x4957d2 = 0;
      } else if (_0x4ec884.indexOf("folder_en") >= 0 || _0x4ec884.indexOf("folder_kr") >= 0 || _0x4ec884.indexOf("folder_jp") >= 0) {
        _0x4957d2 = 0.03;
      } else if (_0x4ec884.indexOf("file_cn") >= 0 || _0x4ec884.indexOf("file_en") >= 0) {
        _0x4957d2 = 0.01;
      } else if (_0x4ec884.indexOf("subtitle_stripped") >= 0) {
        _0x4957d2 = -0.02;
      }
      if (_0x131b74 && _0x131b74._folderPlausible === false && _0x4ec884.indexOf("folder") >= 0 && _0x4957d2 > 0) {
        _0x4957d2 = 0;
      }
      return _0x59b89c + _0x4957d2;
    } catch (_0x137706) {
      return -1;
    }
  }
  function _0x4b2808() {
    let _0x257752 = "ultra";
    try {
      const _0xa7b36b = localStorage.getItem("cinema_ui_mode");
      if (_0xa7b36b === "performance") {
        _0x257752 = "performance";
      } else if (_0xa7b36b === "ultra" || _0xa7b36b === "balanced") {
        _0x257752 = "ultra";
      }
    } catch (_0x2b113a) {}
    const _0x85eb01 = {
      ultra: {
        mode: "ultra",
        worker: true,
        seasonPack: true,
        contentHash: true,
        hashPerDirectory: 10,
        seasonPackMinVideos: 3,
        continuityRatio: 0.55,
        tmdbConcurrency: 8,
        viewportBatchLimit: 18,
        viewportDebounceMs: 100,
        viewportRootMargin: "520px 0px",
        preloadConcurrency: 6,
        preloadMax: 1000,
        preloadAhead: 24
      },
      balanced: {
        mode: "balanced",
        worker: true,
        seasonPack: true,
        contentHash: true,
        hashPerDirectory: 6,
        seasonPackMinVideos: 3,
        continuityRatio: 0.6,
        tmdbConcurrency: 6,
        viewportBatchLimit: 14,
        viewportDebounceMs: 130,
        viewportRootMargin: "380px 0px",
        preloadConcurrency: 4,
        preloadMax: 700,
        preloadAhead: 16
      },
      performance: {
        mode: "performance",
        worker: true,
        seasonPack: true,
        contentHash: true,
        hashPerDirectory: 2,
        seasonPackMinVideos: 5,
        continuityRatio: 0.7,
        tmdbConcurrency: 3,
        viewportBatchLimit: 8,
        viewportDebounceMs: 220,
        viewportRootMargin: "220px 0px",
        preloadConcurrency: 2,
        preloadMax: 300,
        preloadAhead: 8
      }
    };
    return _0x85eb01[_0x257752] || _0x85eb01.balanced;
  }
  try {
    window.cbGetLocalExtremeModeProfile = _0x4b2808;
  } catch (_0xd4e8e1) {}
  var _0x58ae46 = new Map();
  var _0x5b2adc = null;
  var _0x2332f6 = new Map();
  var _0x1116ef = "";
  function _0x40237b() {
    return document.getElementById("cbFilesGrid");
  }
  function _0x412f05(_0x30d5fc, _0x320bef) {
    return String(_0x30d5fc || "").replace(/\\/g, "/").replace(/\/+$/, "") === String(_0x320bef || "").replace(/\\/g, "/").replace(/\/+$/, "");
  }
  var _0x6477e5 = {
    1: {
      l: [50],
      r: [0]
    },
    2: {
      l: [38, 62],
      r: [-7, 7]
    },
    3: {
      l: [28, 50, 72],
      r: [-12, 0, 12]
    },
    4: {
      l: [22, 41, 59, 78],
      r: [-15, -5, 5, 15]
    },
    5: {
      l: [16, 33, 50, 67, 84],
      r: [-16, -8, 0, 8, 16]
    }
  };
  function _0x13f1da(_0x54ba5a, _0x24a8db) {
    var _0x1c5f8c = new Map();
    try {
      var _0x1f94e2 = window.UnifiedCache && window.UnifiedCache.tmdb;
      if (!_0x1f94e2 || typeof _0x1f94e2.keysByPrefix !== "function" || typeof _0x1f94e2.get !== "function") {
        return _0x1c5f8c;
      }
      var _0x2ea169 = _0x24a8db || _0x99b214 || "cd2";
      var _0x47ac42 = _0x39e940()[_0x2ea169] || {};
      var _0x2b90b6 = _0x57e021(_0x2ea169, _0x47ac42, _0x2ea169 === "dlna" ? _0x195d28 : null);
      var _0xf4b154 = "cb_v2::" + _0x2b90b6 + "::";
      var _0x1c33c6 = _0x1f94e2.keysByPrefix(_0xf4b154, 20000) || [];
      if (_0x2ea169 === "local") {
        var _0x3902e8 = _0x1f94e2.keysByPrefix("cb_", 20000) || [];
        var _0x32481c = Object.create(null);
        _0x1c33c6.forEach(function (_0x1ed139) {
          _0x32481c[String(_0x1ed139)] = true;
        });
        _0x3902e8.forEach(function (_0x23dc69) {
          _0x23dc69 = String(_0x23dc69);
          if (_0x23dc69.indexOf("cb_v2::") === 0 || _0x32481c[_0x23dc69]) {
            return;
          }
          _0x32481c[_0x23dc69] = true;
          _0x1c33c6.push(_0x23dc69);
        });
      }
      if (!_0x1c33c6.length) {
        return _0x1c5f8c;
      }
      var _0x2dbf27 = new Map();
      _0x54ba5a.forEach(function (_0x1dfacd) {
        var _0x1527e9 = String(_0x1dfacd || "").replace(/\\/g, "/").replace(/\/+$/, "");
        if (_0x1527e9 && !_0x2dbf27.has(_0x1527e9)) {
          _0x2dbf27.set(_0x1527e9, {
            raw: _0x1dfacd,
            ids: Object.create(null),
            items: []
          });
        }
      });
      if (!_0x2dbf27.size) {
        return _0x1c5f8c;
      }
      for (var _0x20574d = 0; _0x20574d < _0x1c33c6.length; _0x20574d++) {
        var _0x5853ba = String(_0x1c33c6[_0x20574d]);
        var _0x524a10 = "";
        if (_0x5853ba.indexOf(_0xf4b154) === 0) {
          _0x524a10 = _0x5853ba.slice(_0xf4b154.length);
        } else if (_0x2ea169 === "local" && _0x5853ba.indexOf("cb_") === 0 && _0x5853ba.indexOf("cb_v2::") !== 0) {
          _0x524a10 = _0x5853ba.slice(3);
          var _0x2bfdf0 = _0x2b90b6 + "::";
          if (_0x524a10.indexOf(_0x2bfdf0) === 0) {
            _0x524a10 = _0x524a10.slice(_0x2bfdf0.length);
          }
        } else {
          continue;
        }
        var _0x49a17a = [_0x524a10];
        for (var _0x3c36e = 0; _0x3c36e < _0x49a17a.length; _0x3c36e++) {
          var _0x231a77 = String(_0x49a17a[_0x3c36e]).replace(/\\/g, "/");
          var _0x48729b = _0x231a77.lastIndexOf("/");
          if (_0x48729b <= 0) {
            continue;
          }
          var _0x284ac7 = _0x231a77.slice(0, _0x48729b).replace(/\/+$/, "");
          var _0x56785d = _0x2dbf27.get(_0x284ac7);
          if (!_0x56785d || _0x56785d.items.length >= 5) {
            continue;
          }
          var _0x29bb78 = null;
          try {
            _0x29bb78 = _0x1f94e2.get(_0x5853ba);
          } catch (_0x4d29c0) {
            _0x29bb78 = null;
          }
          var _0x4fbefd = _0x7456d4(_0x29bb78);
          _0x29bb78 = _0x4fbefd.value;
          if (_0x4fbefd.migrated && typeof _0x1f94e2.set === "function") {
            try {
              _0x1f94e2.set(_0x5853ba, _0x29bb78);
            } catch (_0x425a55) {}
          }
          if (!_0x4fbefd.accepted) {
            continue;
          }
          var _0x1837d7 = _0x29bb78 && (_0x29bb78.poster || _0x29bb78.seasonPoster || _0x29bb78._bangumiPosterUrl || "");
          if (!_0x1837d7) {
            continue;
          }
          var _0x2d2639 = String(_0x29bb78.type || _0x29bb78.mediaType || "") + ":" + String(_0x29bb78.id ?? _0x1837d7);
          if (_0x56785d.ids[_0x2d2639]) {
            continue;
          }
          _0x56785d.ids[_0x2d2639] = 1;
          _0x56785d.items.push({
            u: String(_0x1837d7).replace("/w780", "/w185"),
            p: String(_0x49a17a[_0x3c36e])
          });
          break;
        }
      }
      _0x2dbf27.forEach(function (_0x5128f9) {
        if (_0x5128f9.items.length) {
          _0x1c5f8c.set(_0x5128f9.raw, _0x5128f9.items);
        }
      });
    } catch (_0x49a072) {}
    return _0x1c5f8c;
  }
  function _0x18bf38(_0x2c9555, _0x31bb4e, _0x5e8534) {
    var _0x145c91 = _0x2c9555 || _0x99b214 || "cd2";
    var _0x377ff3 = _0x5e8534 || _0x57e021(_0x145c91, _0x39e940()[_0x145c91] || {}, _0x145c91 === "dlna" ? _0x195d28 : null);
    return String(_0x145c91) + "|" + String(_0x377ff3) + "|" + String(_0x31bb4e || "");
  }
  function _0xdf1a78(_0x1c3b8d, _0x54bd39, _0x263ea0) {
    if (!_0x1c3b8d) {
      return false;
    }
    var _0x39485f = _0x54bd39 || _0x99b214 || "cd2";
    if (String(_0x1c3b8d.cloudType || "") !== String(_0x39485f)) {
      return false;
    }
    var _0x12a159 = _0x263ea0 || _0x57e021(_0x39485f, _0x39e940()[_0x39485f] || {}, _0x39485f === "dlna" ? _0x195d28 : null);
    var _0x31fba0 = String(_0x1c3b8d.sourceKey || "").trim();
    if (_0x31fba0) {
      return _0x31fba0 === String(_0x12a159 || "");
    }
    return _0x39485f === "local";
  }
  function _0x59d7d1(_0x215fb7, _0x173b40) {
    try {
      if (!_0x215fb7) {
        return;
      }
      var _0x5ab2dd = Array.isArray(_0x173b40) ? _0x173b40.slice(0, 5) : [];
      var _0x57a68f = _0x5ab2dd.length;
      _0x215fb7.setAttribute("data-fp", _0x57a68f ? "ready" : "empty");
      _0x215fb7.setAttribute("data-n", String(_0x57a68f));
      if (!_0x57a68f) {
        _0x215fb7.innerHTML = "";
        return;
      }
      var _0x483c4d = _0x6477e5[_0x57a68f] || _0x6477e5[5];
      var _0x2d2df3 = Math.floor((_0x57a68f - 1) / 2);
      var _0x2cb64c = "";
      for (var _0x19c1a3 = 0; _0x19c1a3 < _0x57a68f; _0x19c1a3++) {
        var _0x4c8a3c = _0x5ab2dd[_0x19c1a3] || {};
        var _0x5dea2e = 2 + (_0x2d2df3 - Math.abs(_0x19c1a3 - _0x2d2df3));
        _0x2cb64c += "<img class=\"cb-fp-img\" decoding=\"async\" draggable=\"false\" alt=\"\" style=\"--fpl:" + _0x483c4d.l[_0x19c1a3] + "%;--fpr:" + _0x483c4d.r[_0x19c1a3] + "deg;--fpz:" + _0x5dea2e + ";\" data-tp=\"" + _0x440f9a(String(_0x4c8a3c.p || "")) + "\" src=\"" + _0x440f9a(String(_0x4c8a3c.u || "")) + "\">";
      }
      _0x215fb7.innerHTML = _0x2cb64c;
      _0x215fb7.querySelectorAll("img.cb-fp-img").forEach(function (_0x297ec0) {
        function _0x1b47fb() {
          try {
            if (!_0x297ec0.isConnected) {
              return;
            }
            var _0x3ecef3 = [];
            _0x215fb7.querySelectorAll("img.cb-fp-img").forEach(function (_0x5db11d) {
              if (_0x5db11d !== _0x297ec0) {
                _0x3ecef3.push({
                  u: _0x5db11d.getAttribute("src") || "",
                  p: _0x5db11d.getAttribute("data-tp") || ""
                });
              }
            });
            _0x59d7d1(_0x215fb7, _0x3ecef3);
          } catch (_0x3edf51) {}
        }
        _0x297ec0.onerror = _0x1b47fb;
        _0x297ec0.onload = function () {
          try {
            if (_0x297ec0.naturalWidth >= _0x297ec0.naturalHeight) {
              _0x1b47fb();
            }
          } catch (_0x22934a) {}
        };
        try {
          if (_0x297ec0.complete && _0x297ec0.naturalWidth > 0 && _0x297ec0.naturalWidth >= _0x297ec0.naturalHeight) {
            _0x1b47fb();
          }
        } catch (_0x5d2e51) {}
      });
    } catch (_0x2965b1) {}
  }
  async function _0x120684(_0x25d396) {
    try {
      if (!_0x25d396) {
        return;
      }
      var _0x45c535 = _0x25d396.querySelectorAll(".cb-folder-card .cb-folder-posters[data-fp=\"pending\"]");
      if (!_0x45c535.length) {
        return;
      }
      var _0x1debec = window.PolarisLibraryDB;
      if (!_0x1debec || typeof _0x1debec.open !== "function") {
        return;
      }
      await _0x1debec.open();
      var _0x3b590e = _0x99b214 || "";
      var _0x59266f = _0x57e021(_0x3b590e, _0x39e940()[_0x3b590e] || {}, _0x3b590e === "dlna" ? _0x195d28 : null);
      var _0x4cd866 = [];
      _0x45c535.forEach(function (_0x565acb) {
        var _0x2c409f = _0x565acb.closest(".cb-folder-card");
        if (_0x2c409f && _0x2c409f.dataset.path) {
          _0x4cd866.push({
            el: _0x565acb,
            path: _0x2c409f.dataset.path
          });
        }
      });
      if (!_0x4cd866.length) {
        return;
      }
      var _0x343af8 = Date.now();
      var _0x3df865 = [];
      _0x4cd866.forEach(function (_0x43c25e) {
        var _0x23d3fb = _0x58ae46.get(_0x18bf38(_0x3b590e, _0x43c25e.path, _0x59266f));
        if (_0x23d3fb && _0x343af8 - _0x23d3fb.t < 300000 && Array.isArray(_0x23d3fb.items)) {
          _0x59d7d1(_0x43c25e.el, _0x23d3fb.items);
        } else {
          _0x3df865.push(_0x43c25e);
        }
      });
      if (!_0x3df865.length) {
        return;
      }
      var _0x123b4a = [];
      for (var _0x1197e6 = 0; _0x1197e6 < _0x3df865.length; _0x1197e6++) {
        var _0x45aee9 = _0x3df865[_0x1197e6];
        if (!_0x45aee9.el.isConnected) {
          continue;
        }
        var _0x21a228 = String(_0x45aee9.path || "");
        var _0xf39977 = [_0x21a228];
        var _0x459ed6 = _0x21a228.replace(/\//g, "\\");
        if (_0xf39977.indexOf(_0x459ed6) < 0) {
          _0xf39977.push(_0x459ed6);
        }
        var _0x568864 = _0x21a228.replace(/\\/g, "/");
        if (_0xf39977.indexOf(_0x568864) < 0) {
          _0xf39977.push(_0x568864);
        }
        var _0x5a61eb = [];
        for (var _0x433dfe = 0; _0x433dfe < _0xf39977.length && !_0x5a61eb.length; _0x433dfe++) {
          try {
            if (typeof _0x1debec.byIndex === "function") {
              _0x5a61eb = (await _0x1debec.byIndex("mediaFiles", "parentPath", _0xf39977[_0x433dfe], 200)) || [];
            }
          } catch (_0x114a3c) {
            _0x5a61eb = [];
          }
        }
        var _0x292cb7 = [];
        var _0x5724c5 = Object.create(null);
        for (var _0x2ac0d4 = 0; _0x2ac0d4 < _0x5a61eb.length && _0x292cb7.length < 5; _0x2ac0d4++) {
          var _0x3988a2 = _0x5a61eb[_0x2ac0d4];
          if (!_0xdf1a78(_0x3988a2, _0x3b590e, _0x59266f) || !_0x3988a2.fileKey) {
            continue;
          }
          if (_0x3988a2.runtimeSuspect === true) {
            continue;
          }
          var _0x3b3d90 = null;
          try {
            _0x3b3d90 = await _0x1debec.get("fileMatches", _0x3988a2.fileKey);
          } catch (_0x4018da) {
            _0x3b3d90 = null;
          }
          var _0x3561d0 = window.PolarisLibrary && window.PolarisLibrary.identity;
          if (!_0x3b3d90 || !_0x3561d0 || typeof _0x3561d0.isCommittedMatch !== "function") {
            continue;
          }
          var _0x217761 = false;
          try {
            _0x217761 = await _0x3561d0.isCommittedMatch(_0x3988a2.fileKey, _0x3b3d90);
          } catch (_0x44bfc6) {
            _0x217761 = false;
          }
          if (!_0x217761) {
            continue;
          }
          var _0x25e1bc = String(_0x3b3d90.contentId || "");
          if (_0x25e1bc.indexOf("tmdb:") !== 0) {
            continue;
          }
          if (_0x5724c5[_0x25e1bc]) {
            continue;
          }
          _0x5724c5[_0x25e1bc] = 1;
          var _0x16edc5 = null;
          try {
            _0x16edc5 = await _0x1debec.get("contents", _0x25e1bc);
          } catch (_0x17f15c) {
            _0x16edc5 = null;
          }
          var _0x278d21 = _0x16edc5 && (_0x16edc5.poster || _0x16edc5.seasonPoster || "");
          if (!_0x278d21) {
            continue;
          }
          _0x292cb7.push({
            u: String(_0x278d21).replace("/w780", "/w185"),
            p: String(_0x3988a2.path || "")
          });
        }
        try {
          console.log("[uiA8-1 目录海报] ", _0x21a228, "直属行:", _0x5a61eb.length, "→ 海报:", _0x292cb7.length);
        } catch (_0x4dd35e) {}
        if (_0x292cb7.length) {
          _0x58ae46.set(_0x18bf38(_0x3b590e, _0x45aee9.path, _0x59266f), {
            t: _0x343af8,
            items: _0x292cb7
          });
          _0x59d7d1(_0x45aee9.el, _0x292cb7);
        } else {
          _0x123b4a.push(_0x45aee9);
        }
      }
      if (_0x123b4a.length) {
        var _0x4b3e8d = _0x13f1da(_0x123b4a.map(function (_0x63fff6) {
          return _0x63fff6.path;
        }), _0x3b590e);
        _0x123b4a.forEach(function (_0x1d1850) {
          if (!_0x1d1850.el.isConnected) {
            return;
          }
          var _0x270c7c = _0x4b3e8d.get(_0x1d1850.path) || [];
          try {
            console.log("[uiA8-2 目录海报·回退] ", _0x1d1850.path, "→ 海报:", _0x270c7c.length);
          } catch (_0x287890) {}
          _0x58ae46.set(_0x18bf38(_0x3b590e, _0x1d1850.path, _0x59266f), {
            t: _0x343af8,
            items: _0x270c7c
          });
          _0x59d7d1(_0x1d1850.el, _0x270c7c);
        });
      }
      if (_0x58ae46.size > 300) {
        _0x58ae46.clear();
      }
    } catch (_0x5c6029) {
      try {
        console.warn("[uiA8-1 目录海报] 填充异常:", _0x5c6029 && _0x5c6029.message);
      } catch (_0xfe2341) {}
    }
  }
  function _0x58db16(_0x4ee436) {
    try {
      if (Array.isArray(_0x24668c)) {
        return _0x24668c.find(function (_0x2a0ab9) {
          return _0x2a0ab9 && _0x2a0ab9.path === _0x4ee436;
        });
      } else {
        return null;
      }
    } catch (_0x439a64) {
      return null;
    }
  }
  function _0x15afa7(_0x1fd4a2) {
    return String(_0x1fd4a2 || "").replace(/\[[^\]]*\]/g, " ").replace(/【[^】]*】/g, " ").replace(/\([^)]*(?:1080p|2160p|720p|BluRay|WEB-DL|x264|x265|HEVC|AVC|HDR|DV|杜比|中字|字幕)[^)]*\)/ig, " ").replace(/\b(S\d{1,2}E\d{1,3}|EP?\d{1,3}|\d{3,4}p|WEB[- ]?DL|BluRay|BDRip|HDR|DV|HEVC|AVC|x26[45])\b/ig, " ").replace(/[._-]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function _0x37df2b(_0x42f48d) {
    const _0x3e3874 = new Map();
    _0x42f48d.filter(function (_0xe34751) {
      return _0xe34751 !== null && _0xe34751 !== undefined && _0xe34751 !== "";
    }).forEach(function (_0x5417e3) {
      const _0x4665cd = String(_0x5417e3);
      _0x3e3874.set(_0x4665cd, (_0x3e3874.get(_0x4665cd) || 0) + 1);
    });
    let _0x1af6da = null;
    let _0x11b7f0 = 0;
    _0x3e3874.forEach(function (_0x5ec746, _0xadc9f0) {
      if (_0x5ec746 > _0x11b7f0) {
        _0x1af6da = _0xadc9f0;
        _0x11b7f0 = _0x5ec746;
      }
    });
    if (_0x1af6da === null) {
      return null;
    } else {
      return _0x1af6da;
    }
  }
  function _0x39448f(_0x25ea3b) {
    const _0x555d58 = String(_0x25ea3b || "");
    let _0x11353b = _0x555d58.match(/\bS(\d{1,2})\b/i) || _0x555d58.match(/Season\s*(\d{1,2})/i);
    if (_0x11353b) {
      return parseInt(_0x11353b[1], 10);
    }
    _0x11353b = _0x555d58.match(/第\s*([一二三四五六七八九十\d]{1,3})\s*季/);
    if (!_0x11353b) {
      return null;
    }
    const _0x447c62 = _0x11353b[1];
    if (/\d+/.test(_0x447c62)) {
      return parseInt(_0x447c62, 10);
    }
    const _0x173771 = {
      一: 1,
      二: 2,
      三: 3,
      四: 4,
      五: 5,
      六: 6,
      七: 7,
      八: 8,
      九: 9,
      十: 10
    };
    if (_0x447c62 === "十") {
      return 10;
    }
    if (_0x447c62.indexOf("十") >= 0) {
      const _0x22237c = _0x447c62.split("十");
      const _0x1f3a7e = _0x22237c[0] ? _0x173771[_0x22237c[0]] || 1 : 1;
      const _0x16cbd3 = _0x22237c[1] ? _0x173771[_0x22237c[1]] || 0 : 0;
      return _0x1f3a7e * 10 + _0x16cbd3;
    }
    return _0x173771[_0x447c62] || null;
  }
  function _0x30fd86(_0xb48d2d) {
    const _0x481a8f = Array.from(new Set(_0xb48d2d.filter(function (_0x519d4a) {
      return Number.isFinite(_0x519d4a) && _0x519d4a > 0;
    }))).sort(function (_0xd84ce2, _0x1795bc) {
      return _0xd84ce2 - _0x1795bc;
    });
    if (_0x481a8f.length <= 1) {
      return _0x481a8f.length;
    }
    let _0x26ae30 = 1;
    let _0x1d57a1 = 1;
    for (let _0x3f2079 = 1; _0x3f2079 < _0x481a8f.length; _0x3f2079++) {
      if (_0x481a8f[_0x3f2079] === _0x481a8f[_0x3f2079 - 1] + 1) {
        _0x1d57a1++;
      } else {
        _0x1d57a1 = 1;
      }
      if (_0x1d57a1 > _0x26ae30) {
        _0x26ae30 = _0x1d57a1;
      }
    }
    return _0x26ae30 / _0x481a8f.length;
  }
  function _0x49c37d(_0x269273, _0x2bd22d) {
    const _0x222d3a = _0x4b2808();
    if (!_0x222d3a.seasonPack || !Array.isArray(_0x269273)) {
      return null;
    }
    var _0x26d60d = _0x222d3a.seasonPackMinVideos;
    if (_0x2bd22d && (_0x2bd22d.seasonNumberFromPath != null || _0x2bd22d.seasonFolderName) && _0x26d60d > 2) {
      _0x26d60d = 2;
    }
    if (_0x269273.length < _0x26d60d) {
      return null;
    }
    let _0xb18e39 = _0x269273.map(function (_0x463bcb) {
      const _0x268a4a = Number(_0x463bcb._parsedEpisode ?? _0x463bcb.episode);
      const _0x36b618 = Number(_0x463bcb._parsedSeason ?? _0x463bcb.season);
      return {
        video: _0x463bcb,
        episode: Number.isFinite(_0x268a4a) && _0x268a4a > 0 ? _0x268a4a : null,
        season: Number.isFinite(_0x36b618) && _0x36b618 > 0 ? _0x36b618 : null,
        title: _0x15afa7(_0x463bcb._parsedTitle || _0x463bcb.title || _0x463bcb.name || ""),
        episodeSignal: !!_0x463bcb._parsedIsTV || !!/\bS\d{1,2}\s*E\d{1,4}\b/i.test(_0x463bcb.name || "") || !!/\b\d{1,2}x\d{2,4}\b/i.test(_0x463bcb.name || "") || !!/[.\s_\-\]\)】）〕》」』]E[Pp]?\d{1,4}(?:[.\s_\-\[\(【（〔《「『]|$)/i.test(_0x463bcb.name || "") || !!/第\s*[一二两三四五六七八九十〇零\d]{1,4}\s*[集话話期回]/.test(_0x463bcb.name || "") || !!/\s+-\s+\d{2,4}(?:\s+|$|\[)/.test(_0x463bcb.name || "")
      };
    }).filter(function (_0x8858e5) {
      return _0x8858e5.episode != null;
    });
    if (_0xb18e39.length < _0x26d60d) {
      return null;
    }
    const _0x5759b5 = new Map();
    _0xb18e39.forEach(function (_0x9dd453) {
      const _0x44041c = String(_0x9dd453.title || "").toLowerCase();
      if (!_0x44041c) {
        return;
      }
      if (!_0x5759b5.has(_0x44041c)) {
        _0x5759b5.set(_0x44041c, []);
      }
      _0x5759b5.get(_0x44041c).push(_0x9dd453);
    });
    if (_0x5759b5.size > 1) {
      let _0x449d60 = null;
      let _0x225e50 = 0;
      let _0x46e6cd = false;
      _0x5759b5.forEach(function (_0x276876) {
        if (_0x276876.length > _0x225e50) {
          _0x449d60 = _0x276876;
          _0x225e50 = _0x276876.length;
          _0x46e6cd = false;
        } else if (_0x276876.length === _0x225e50) {
          _0x46e6cd = true;
        }
      });
      if (!_0x449d60 || _0x46e6cd || _0x225e50 < _0x26d60d || _0x225e50 / _0xb18e39.length < 0.6) {
        return null;
      }
      _0xb18e39 = _0x449d60;
    }
    const _0x106455 = _0xb18e39.filter(function (_0x2da4e8) {
      return _0x2da4e8.episodeSignal === true;
    }).length;
    if (_0x106455 < Math.min(_0x26d60d, _0xb18e39.length)) {
      return null;
    }
    const _0x44f3a3 = _0x30fd86(_0xb18e39.map(function (_0x59be30) {
      return _0x59be30.episode;
    }));
    const _0x76b1cd = _0x44f3a3 < _0x222d3a.continuityRatio;
    if (_0x76b1cd) {
      var _0x27ffee = String(_0x2bd22d && _0x2bd22d.currentPath || _0x50de36 || "").replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
      var _0x1522a0 = typeof window.pwParse === "function" && _0x27ffee ? window.pwParse(_0x27ffee) : null;
      var _0x34e5b5 = _0x15afa7(_0x1522a0 && _0x1522a0.title || _0x27ffee);
      var _0x5890bf = _0x37df2b(_0xb18e39.map(function (_0x37276c) {
        return _0x37276c.title;
      }));
      var _0x949c91 = _0x34e5b5 && _0x34e5b5.length >= 2 && _0x5890bf && (_0x34e5b5 === _0x5890bf || _0x34e5b5.indexOf(_0x5890bf) >= 0 || _0x5890bf.indexOf(_0x34e5b5) >= 0);
      if (!_0x949c91 || !(_0x44f3a3 >= 0.2)) {
        return null;
      }
    }
    const _0x155e72 = _0x2bd22d && _0x2bd22d.currentPath || _0x50de36 || "";
    const _0x2f276b = _0x2bd22d && _0x2bd22d.cloudType || _0x99b214 || "cloud";
    const _0x42cd5e = String(_0x155e72).replace(/\\/g, "/").split("/").filter(Boolean).pop() || "";
    const _0x480db6 = typeof window.pwParse === "function" && _0x42cd5e ? window.pwParse(_0x42cd5e) : null;
    const _0x4dc8e2 = _0x15afa7(_0x480db6 && _0x480db6.title || _0x42cd5e);
    const _0x3d8fc6 = _0x37df2b(_0xb18e39.map(function (_0xe68197) {
      return _0xe68197.title;
    }));
    let _0x40371e = _0x4dc8e2 || _0x3d8fc6;
    if (!_0x40371e || _0x40371e.length < 2) {
      _0x40371e = _0x3d8fc6 || _0x4dc8e2;
    }
    _0x40371e = _0x15afa7(_0x40371e).replace(/\bS\d{1,2}\b/ig, "").replace(/\bSeason\s*\d{1,2}\b/ig, "").replace(/第\s*[一二三四五六七八九十\d]{1,3}\s*季/g, "").trim();
    if (!_0x40371e || _0x40371e.length < 2) {
      return null;
    }
    const _0x6f19db = _0x37df2b(_0xb18e39.map(function (_0x310168) {
      return _0x310168.season;
    }));
    const _0x208068 = _0x39448f(_0x42cd5e) || _0x39448f(_0x40371e);
    const _0x5b9595 = parseInt(_0x6f19db || _0x208068 || 1, 10) || 1;
    const _0x34ed97 = [_0x2f276b, _0x155e72 || "/", _0x40371e.toLowerCase(), "S" + _0x5b9595].join("::");
    return {
      key: _0x34ed97,
      seriesTitle: _0x40371e,
      season: _0x5b9595,
      continuity: _0x44f3a3,
      lenient: _0x76b1cd,
      videos: _0xb18e39.map(function (_0x549af6) {
        return _0x549af6.video;
      }),
      episodeByPath: _0xb18e39.reduce(function (_0x2adeaa, _0x4f89fb) {
        _0x2adeaa[_0x4f89fb.video.path] = _0x4f89fb.episode;
        return _0x2adeaa;
      }, {}),
      createdAt: Date.now(),
      identity: null,
      failed: false
    };
  }
  function _0x383347(_0x2e7de8, _0x350466) {
    const _0xf7264c = _0x4b2808();
    if (!_0xf7264c.worker || typeof Worker === "undefined" || typeof Blob === "undefined" || typeof URL === "undefined") {
      return Promise.resolve(_0x49c37d(_0x2e7de8, _0x350466));
    }
    return new Promise(function (_0x3c1760) {
      let _0x17fa8c = false;
      let _0x32bb4b = null;
      let _0x4bf996 = null;
      const _0x3231a8 = function (_0x2fbb20) {
        if (_0x17fa8c) {
          return;
        }
        _0x17fa8c = true;
        try {
          if (_0x32bb4b) {
            _0x32bb4b.terminate();
          }
        } catch (_0x545a5f) {}
        try {
          if (_0x4bf996) {
            URL.revokeObjectURL(_0x4bf996);
          }
        } catch (_0x21d5b7) {}
        _0x3c1760(_0x2fbb20 || null);
      };
      const _0x3774fb = setTimeout(function () {
        _0x3231a8(_0x49c37d(_0x2e7de8, _0x350466));
      }, _0xf7264c.mode === "performance" ? 650 : 1000);
      try {
        const _0x413986 = "self.onmessage=function(e){try{var p=e.data.profile||{};var vs=e.data.videos||[];function n(s){return String(s||'').replace(/\\[[^\\]]*\\]/g,' ').replace(/【[^】]*】/g,' ').replace(/\\b(S\\d{1,2}E\\d{1,3}|EP?\\d{1,3}|\\d{3,4}p|WEB[- ]?DL|BluRay|BDRip|HDR|DV|HEVC|AVC|x26[45])\\b/ig,' ').replace(/[._-]+/g,' ').replace(/\\s+/g,' ').trim()}function maj(a){var m={};var b=null,c=0;a.forEach(function(x){if(x==null||x==='')return;var k=String(x);m[k]=(m[k]||0)+1;if(m[k]>c){b=k;c=m[k]}});return b}var u=vs.map(function(v){var ep=Number(v.episode);return{path:v.path,episode:isFinite(ep)&&ep>0?ep:null,season:Number(v.season)||null,title:n(v.title||v.name)}}).filter(function(x){return x.episode!=null});if(u.length<(p.seasonPackMinVideos||3)){self.postMessage({ok:false});return}var list=Array.from(new Set(u.map(function(x){return x.episode}))).sort(function(a,b){return a-b});var best=1,cur=1;for(var i=1;i<list.length;i++){if(list[i]===list[i-1]+1)cur++;else cur=1;if(cur>best)best=cur}var ratio=list.length?best/list.length:0;if(ratio<(p.continuityRatio||0.6)){self.postMessage({ok:false});return}self.postMessage({ok:true,majorityTitle:maj(u.map(function(x){return x.title})),season:maj(u.map(function(x){return x.season})),continuity:ratio,episodeByPath:u.reduce(function(a,x){a[x.path]=x.episode;return a},{})})}catch(err){self.postMessage({ok:false,error:String(err&&err.message||err)})}}";
        const _0x100250 = new Blob([_0x413986], {
          type: "application/javascript"
        });
        _0x4bf996 = URL.createObjectURL(_0x100250);
        _0x32bb4b = new Worker(_0x4bf996);
        _0x32bb4b.onmessage = function (_0x56d313) {
          clearTimeout(_0x3774fb);
          const _0x566d43 = _0x56d313.data || {};
          if (!_0x566d43.ok) {
            return _0x3231a8(_0x49c37d(_0x2e7de8, _0x350466));
          }
          const _0x19c43f = _0x49c37d(_0x2e7de8, _0x350466);
          if (_0x19c43f) {
            _0x19c43f._workerContinuity = _0x566d43.continuity;
          }
          _0x3231a8(_0x19c43f);
        };
        _0x32bb4b.onerror = function () {
          clearTimeout(_0x3774fb);
          _0x3231a8(_0x49c37d(_0x2e7de8, _0x350466));
        };
        _0x32bb4b.postMessage({
          profile: _0xf7264c,
          videos: _0x2e7de8.map(function (_0x290fc1) {
            return {
              path: _0x290fc1.path,
              name: _0x290fc1.name,
              title: _0x290fc1._parsedTitle || _0x290fc1.title,
              season: _0x290fc1._parsedSeason || _0x290fc1.season,
              episode: _0x290fc1._parsedEpisode || _0x290fc1.episode
            };
          })
        });
      } catch (_0x57040b) {
        clearTimeout(_0x3774fb);
        _0x3231a8(_0x49c37d(_0x2e7de8, _0x350466));
      }
    });
  }
  async function _0x3f9838(_0x24ba15, _0x4aed13) {
    try {
      if (!_0x4aed13) {
        _0x21d245.clear();
        _0x121b2a.clear();
        _0x489e1c.clear();
      }
      const _0x32cae0 = await _0x383347(_0x24ba15, _0x4aed13);
      if (!_0x32cae0 || !_0x32cae0.key) {
        return null;
      }
      if (!_0x4aed13) {
        _0x21d245.set(_0x32cae0.key, _0x32cae0);
      }
      _0x32cae0.videos.forEach(function (_0x206d46) {
        const _0x144301 = _0x32cae0.episodeByPath[_0x206d46.path];
        _0x206d46._seasonPackKey = _0x32cae0.key;
        _0x206d46._seasonPackCtx = _0x32cae0;
        _0x206d46._dirSeriesTitle = _0x32cae0.seriesTitle;
        _0x206d46._dirSeason = _0x32cae0.season;
        _0x206d46._dirEpisode = _0x144301;
        _0x206d46._identityEvidence = _0x206d46._identityEvidence || [];
        _0x206d46._identityEvidence.push({
          source: "season-pack",
          confidence: 0.94,
          title: _0x32cae0.seriesTitle,
          season: _0x32cae0.season,
          episode: _0x144301
        });
      });
      console.log("[CloudBrowser] ✓ 目录级整季识别:", _0x32cae0.seriesTitle, "S" + _0x32cae0.season, "视频数:", _0x32cae0.videos.length, "连续率:", _0x32cae0.continuity.toFixed(2), "模式:", _0x4b2808().mode);
      return _0x32cae0;
    } catch (_0x3912e9) {
      return null;
    }
  }
  try {
    window.cbPrepareSeasonPackContext = _0x3f9838;
  } catch (_0x471fc2) {}
  async function _0x52e28c(_0x2c3fa2, _0x4f057e) {
    if (!_0x2c3fa2 || _0x2c3fa2.failed) {
      return null;
    }
    if (_0x2c3fa2.identity) {
      return _0x2c3fa2.identity;
    }
    if (_0x121b2a.has(_0x2c3fa2.key)) {
      return _0x121b2a.get(_0x2c3fa2.key);
    }
    const _0x3dd0db = async function () {
      try {
        const _0xfc4b0 = _0x2c3fa2.videos.find(function (_0x369f91) {
          return _0x2c3fa2.episodeByPath[_0x369f91.path] != null;
        }) || _0x2c3fa2.videos[0];
        const _0x2fa223 = {
          title: _0x2c3fa2.seriesTitle,
          year: _0xfc4b0 && _0xfc4b0.year ? _0xfc4b0.year : null,
          type: "tv",
          isTV: true,
          strictTV: true,
          season: _0x2c3fa2.season,
          episode: _0xfc4b0 ? _0x2c3fa2.episodeByPath[_0xfc4b0.path] || _0xfc4b0._parsedEpisode || 1 : 1,
          source: "season-pack",
          fileName: _0xfc4b0 && _0xfc4b0.name,
          filePath: _0xfc4b0 && _0xfc4b0.path
        };
        const _0x38c0d1 = await _0x49e30c(_0x2fa223, _0x4f057e);
        if (_0x1528a0(_0x38c0d1) && _0x38c0d1.type === "tv") {
          var _0x46f9e9 = typeof _0x38c0d1._matchScore === "number" && _0x38c0d1._matchScore > 0 ? Math.min(_0x38c0d1._matchScore, 0.98) : 0.94;
          _0x2c3fa2.identity = {
            id: _0x38c0d1.id,
            tmdbId: _0x38c0d1.id,
            title: _0x38c0d1.title || _0x2c3fa2.seriesTitle,
            year: _0x38c0d1.year || "",
            overview: _0x38c0d1.overview || "",
            rating: _0x38c0d1.rating || "--",
            poster: _0x38c0d1.seriesPoster || _0x38c0d1.poster || null,
            backdrop: _0x38c0d1.backdrop || null,
            type: "tv",
            genres: _0x38c0d1.genres || "",
            runtime: _0x38c0d1.runtime || 0,
            imdbId: _0x38c0d1.imdbId,
            tvdbId: _0x38c0d1.tvdbId,
            wikidataId: _0x38c0d1.wikidataId,
            malId: _0x38c0d1.malId,
            aniDbId: _0x38c0d1.aniDbId,
            aniListId: _0x38c0d1.aniListId,
            kitsuId: _0x38c0d1.kitsuId,
            _source: "season-pack",
            _confidence: _0x46f9e9,
            _matchScore: _0x46f9e9,
            matchMode: "auto",
            _decisionStatus: _0x38c0d1._decisionStatus,
            _decisionReason: _0x38c0d1._decisionReason,
            _decisionScore: _0x38c0d1._decisionScore,
            _decisionMargin: _0x38c0d1._decisionMargin,
            _decisionCandidates: _0x38c0d1._decisionCandidates
          };
          return _0x2c3fa2.identity;
        }
        _0x2c3fa2.failed = true;
        return null;
      } catch (_0x15fd97) {
        _0x2c3fa2.failed = true;
        return null;
      } finally {
        _0x121b2a.delete(_0x2c3fa2.key);
      }
    }();
    _0x121b2a.set(_0x2c3fa2.key, _0x3dd0db);
    return _0x3dd0db;
  }
  async function _0x1ed825(_0x2c5b08, _0x5aa6a8, _0x33352d) {
    const _0x10b876 = await _0x52e28c(_0x2c5b08, _0x33352d);
    if (!_0x10b876 || !_0x5aa6a8) {
      return null;
    }
    const _0x60e7d2 = _0x5aa6a8._dirEpisode || _0x5aa6a8._parsedEpisode || null;
    const _0x25703f = Object.assign({}, _0x10b876);
    _0x25703f.season = _0x5aa6a8._dirSeason || _0x2c5b08.season;
    _0x25703f.episode = _0x60e7d2;
    _0x25703f._source = "season-pack";
    _0x25703f._confidence = Number(_0x25703f._confidence || _0x25703f._matchScore || 0);
    _0x25703f._matchScore = Number(_0x25703f._matchScore || _0x25703f._confidence || 0);
    let _0x247ef4 = _0x5aa6a8._episodeSpec || _0x5aa6a8._parsedEpisodeSpec || _0x5aa6a8.episodeSpec || null;
    if (!_0x247ef4 && _0x60e7d2 != null) {
      _0x247ef4 = {
        schemaVersion: 2,
        kind: "episode",
        orderMode: "aired",
        season: Number(_0x25703f.season),
        seasonEnd: Number(_0x25703f.season),
        episodes: [Number(_0x60e7d2)],
        entries: [{
          season: Number(_0x25703f.season),
          episode: Number(_0x60e7d2)
        }],
        ranges: [],
        isMulti: false,
        isSpecial: Number(_0x25703f.season) === 0,
        confidence: 0.9,
        evidence: [{
          source: "season-pack",
          rule: "directory_episode"
        }]
      };
    }
    if (_0x247ef4 && window.PolarisScrapeModel && typeof window.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
      _0x247ef4 = window.PolarisScrapeModel.normalizeEpisodeSpec(_0x247ef4);
    }
    _0x25703f.episodeSpec = _0x247ef4;
    try {
      if (_0x60e7d2 != null && typeof _0x516d80 === "function") {
        const _0x41c277 = await _0x516d80(_0x25703f.id, _0x25703f.season);
        if (_0x41c277 && _0x41c277.__failed === true) {
          _0x25703f.episodeMappingStatus = _0x41c277.transient === true ? "lookup_failed" : "not_found";
          _0x25703f.episodeMappingReason = _0x41c277.transient === true ? "season_metadata_transient" : "season_not_found";
          return _0x25703f;
        }
        if (_0x41c277 && _0x41c277.episodes) {
          const _0x537c48 = _0x41c277.episodes.find(function (_0x5a9da1) {
            return _0x5a9da1 && Number(_0x5a9da1.episode_number) === Number(_0x60e7d2);
          });
          if (_0x537c48) {
            if (_0x537c48.still_path) {
              _0x25703f.episodeStill = _0x33352d + "/w300" + _0x537c48.still_path;
            }
            _0x25703f.episodeName = _0x537c48.name || "";
            _0x25703f.episodeOverview = _0x537c48.overview || "";
            if (_0x537c48.overview) {
              _0x25703f.overview = _0x537c48.overview;
            }
            _0x25703f.episodeItems = [{
              season: Number(_0x25703f.season),
              episode: Number(_0x60e7d2),
              originalAbsoluteEpisode: null,
              name: _0x537c48.name || "",
              overview: _0x537c48.overview || "",
              still: _0x537c48.still_path ? _0x33352d + "/w300" + _0x537c48.still_path : null
            }];
            _0x25703f.episodeMappingStatus = "mapped";
          } else {
            _0x25703f.episodeMappingStatus = "not_found";
            _0x25703f.episodeMappingReason = "episode_not_found";
          }
          if (_0x41c277.seasonPoster) {
            _0x25703f.seasonPoster = _0x33352d + "/w500" + _0x41c277.seasonPoster;
          }
        } else {
          _0x25703f.episodeMappingStatus = "lookup_failed";
          _0x25703f.episodeMappingReason = "season_metadata_missing";
        }
      } else {
        _0x25703f.episodeMappingStatus = _0x60e7d2 == null ? "not_detected" : "review_required";
      }
    } catch (_0x46414d) {
      _0x25703f.episodeMappingStatus = "lookup_failed";
      _0x25703f.episodeMappingReason = "season_metadata_error";
    }
    return _0x25703f;
  }
  async function _0xd2db79(_0x20fe43, _0x59a419, _0xec1453, _0x3ad8b9) {
    try {
      const _0x25a853 = _0x3ad8b9 && Array.isArray(_0x3ad8b9.siblingVideos) ? _0x3ad8b9.siblingVideos.find(function (_0x2589e5) {
        return _0x2589e5 && _0x2589e5.path === _0x59a419;
      }) : _0x58db16(_0x59a419);
      if (!_0x25a853 || !_0x25a853._seasonPackKey) {
        return null;
      }
      const _0x41a48c = _0x25a853._seasonPackCtx || _0x21d245.get(_0x25a853._seasonPackKey);
      if (!_0x41a48c) {
        return null;
      }
      const _0x49c53b = await _0x1ed825(_0x41a48c, _0x25a853, _0xec1453);
      if (_0x49c53b && _0x49c53b.id) {
        console.log("[CloudBrowser] ✓ 目录级整季身份命中:", _0x41a48c.seriesTitle, "S" + _0x41a48c.season, "E" + (_0x25a853._dirEpisode || _0x25a853._parsedEpisode || "?"));
        return _0x49c53b;
      }
    } catch (_0x5b24bf) {}
    return null;
  }
  function _0x5eecc8() {
    try {
      return localStorage.getItem("opensubtitles_api_key") || window.PLAYER_CONFIG && window.PLAYER_CONFIG.opensubtitles_api_key || "";
    } catch (_0x4391e8) {
      return "";
    }
  }
  function _0x52adbc(_0x5c5291, _0x25daa5) {
    if (!_0x5c5291 || !_0x5c5291.path || !_0x5c5291.sizeBytes) {
      return null;
    }
    const _0x333ad5 = String(_0x25daa5 && _0x25daa5.cloudType || _0x99b214 || "").toLowerCase();
    if (_0x333ad5 === "local" || _0x333ad5 === "smb" || _0x333ad5 === "sftp") {
      return {
        sourceType: _0x333ad5,
        filePath: _0x5c5291.path,
        fileSize: _0x5c5291.sizeBytes
      };
    }
    if (_0x333ad5 === "cd2" || _0x333ad5 === "openlist" || _0x333ad5 === "webdav") {
      const _0x356946 = _0x39e940()[_0x333ad5] || {};
      if (!_0x356946.url || typeof _0x185d75 !== "function") {
        return null;
      }
      const _0x35ad40 = String(_0x25daa5 && _0x25daa5.sourceKey || _0x5c5291._tmdbSourceKey || _0x5c5291.sourceKey || "");
      let _0x407751 = "";
      try {
        _0x407751 = String(_0x57e021(_0x333ad5, _0x356946, _0x5c5291) || "");
      } catch (_0x486126) {}
      if (!_0x35ad40 || !_0x407751 || _0x35ad40 !== _0x407751) {
        return null;
      }
      const _0x3265cb = [];
      if (_0x356946.username || _0x356946.password) {
        try {
          _0x3265cb.push("Authorization: Basic " + btoa(unescape(encodeURIComponent((_0x356946.username || "") + ":" + (_0x356946.password || "")))));
        } catch (_0x5e1dac) {}
      }
      return {
        sourceType: _0x333ad5,
        url: _0x356946.url + _0x185d75(_0x5c5291.path),
        fileSize: _0x5c5291.sizeBytes,
        headers: _0x3265cb
      };
    }
    return null;
  }
  function _0x569726(_0x406bf4) {
    const _0x20e4cb = [];
    const _0x6992f9 = Object.create(null);
    try {
      const _0x15781a = _0x406bf4 && _0x406bf4.data;
      const _0x10fbc0 = Array.isArray(_0x15781a) ? _0x15781a : _0x15781a && Array.isArray(_0x15781a.data) ? _0x15781a.data : [];
      for (const _0x357d4a of _0x10fbc0) {
        const _0x38ce68 = _0x357d4a && _0x357d4a.attributes || {};
        const _0x1e4362 = _0x38ce68.feature_details || _0x38ce68.featureDetails || _0x38ce68.movie || {};
        const _0x12fa71 = String(_0x1e4362.feature_type || _0x1e4362.featureType || _0x1e4362.type || _0x38ce68.feature_type || _0x38ce68.featureType || _0x38ce68.type || "").toLowerCase();
        const _0x5613f5 = _0x12fa71.includes("episode") || _0x12fa71.includes("tv") || _0x12fa71.includes("series") ? "tv" : _0x12fa71.includes("movie") || _0x12fa71.includes("film") ? "movie" : null;
        const _0x555ceb = _0x1e4362.tmdb_id || _0x1e4362.tmdbId || _0x38ce68.tmdb_id || _0x38ce68.tmdbId;
        const _0x38b6cd = /^\d+$/.test(String(_0x555ceb == null ? "" : _0x555ceb).trim()) ? Number(_0x555ceb) : null;
        let _0xfc1597 = _0x1e4362.imdb_id || _0x1e4362.imdbId || _0x38ce68.imdb_id || _0x38ce68.imdbId;
        if (_0xfc1597 && /^\d+$/.test(String(_0xfc1597))) {
          _0xfc1597 = "tt" + String(_0xfc1597).padStart(7, "0");
        }
        function _0x7293b5(_0x509ca4, _0x4cbd45) {
          if (!_0x4cbd45) {
            return;
          }
          const _0x118ac9 = _0x509ca4 + ":" + String(_0x4cbd45).toLowerCase() + ":" + String(_0x5613f5 || "");
          if (_0x6992f9[_0x118ac9]) {
            return;
          }
          _0x6992f9[_0x118ac9] = true;
          _0x20e4cb.push({
            provider: _0x509ca4,
            id: _0x4cbd45,
            preferType: _0x5613f5,
            title: _0x1e4362.title || _0x38ce68.movie_name || "",
            year: _0x1e4362.year || _0x38ce68.year || null
          });
        }
        if (Number.isSafeInteger(_0x38b6cd) && _0x38b6cd > 0) {
          _0x7293b5("tmdb", _0x38b6cd);
        }
        if (_0xfc1597 && /^tt\d+$/i.test(String(_0xfc1597))) {
          _0x7293b5("imdb", String(_0xfc1597));
        }
      }
    } catch (_0x470f17) {}
    return _0x20e4cb;
  }
  async function _0x6d5786(_0x443fb9, _0x427a63, _0x38134f) {
    try {
      if (!_0x443fb9) {
        return null;
      }
      var _0x41c532 = _0x427a63 === "tvdb_id" ? "tvdb_id" : "imdb_id";
      if (_0x41c532 === "imdb_id" && !/^tt\d+/i.test(String(_0x443fb9))) {
        return null;
      }
      if (_0x41c532 === "tvdb_id" && !/^\d+$/.test(String(_0x443fb9))) {
        return null;
      }
      const _0x3afba3 = typeof getPwApiKey === "function" ? getPwApiKey() : window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key;
      if (!_0x3afba3) {
        return null;
      }
      const _0x2bf54b = window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.api || "https://tmdb.myvideoplayer.icu/api/3";
      const _0x2be76c = _0x2bf54b + "/find/" + encodeURIComponent(_0x443fb9) + "?api_key=" + _0x3afba3 + "&language=zh-CN&external_source=" + _0x41c532;
      const _0x562b23 = await window.tmdbSmartFetch(_0x2be76c);
      if (!_0x562b23 || !_0x562b23.ok) {
        if (!_0x562b23 || _0x562b23.status === 401 || _0x562b23.status === 403 || _0x562b23.status === 408 || _0x562b23.status === 425 || _0x562b23.status === 429 || _0x562b23.status >= 500) {
          try {
            window.__pwTmdbNetFail = (Number(window.__pwTmdbNetFail) || 0) + 1;
          } catch (_0x76ad24) {}
        }
        return null;
      }
      const _0x27945f = await _0x562b23.json();
      const _0x38931f = _0x27945f && _0x27945f.tv_results && _0x27945f.tv_results[0];
      const _0x182ce2 = _0x27945f && _0x27945f.movie_results && _0x27945f.movie_results[0];
      const _0x198951 = _0x27945f && _0x27945f.tv_episode_results && _0x27945f.tv_episode_results[0];
      const _0x50730f = _0x198951 && _0x198951.show_id ? {
        id: _0x198951.show_id,
        type: "tv"
      } : null;
      const _0x4051a4 = [];
      const _0x37a8e9 = Object.create(null);
      function _0x1b0c41(_0x19c4e3) {
        if (!_0x19c4e3 || !_0x19c4e3.id) {
          return;
        }
        const _0x511593 = String(_0x19c4e3.type) + ":" + String(_0x19c4e3.id);
        if (_0x37a8e9[_0x511593]) {
          return;
        }
        _0x37a8e9[_0x511593] = true;
        _0x4051a4.push({
          id: _0x19c4e3.id,
          type: _0x19c4e3.type
        });
      }
      _0x1b0c41(_0x38931f && {
        id: _0x38931f.id,
        type: "tv"
      });
      _0x1b0c41(_0x50730f);
      _0x1b0c41(_0x182ce2 && {
        id: _0x182ce2.id,
        type: "movie"
      });
      const _0x5d523f = _0x38134f === "tv" || _0x38134f === "movie" ? _0x4051a4.filter(function (_0x25c079) {
        return _0x25c079.type === _0x38134f;
      }) : _0x4051a4;
      if (_0x5d523f.length === 1) {
        return _0x5d523f[0];
      }
      if (_0x5d523f.length > 1) {
        return {
          ambiguous: true,
          candidates: _0x5d523f
        };
      }
    } catch (_0x5693a0) {
      try {
        window.__pwTmdbNetFail = (Number(window.__pwTmdbNetFail) || 0) + 1;
      } catch (_0x220837) {}
    }
    return null;
  }
  try {
    if (typeof window !== "undefined") {
      window.cbFindTmdbByExternalId = _0x6d5786;
    }
  } catch (_0x497a4f) {}
  async function _0x1d1473(_0x4f9e84, _0x237202, _0x2589a1, _0x1c49d4, _0xb57327, _0xbe34fa) {
    try {
      if (!_0x4f9e84 || typeof window.pwGetDetails !== "function") {
        return null;
      }
      let _0x4c7912 = String(_0x237202 || "").toLowerCase();
      if (_0x4c7912 === "series" || _0x4c7912 === "show" || _0x4c7912 === "tvshow") {
        _0x4c7912 = "tv";
      }
      if (_0x4c7912 !== "tv" && _0x4c7912 !== "movie") {
        return null;
      }
      let _0x4124fe = await window.pwGetDetails(_0x4f9e84, _0x4c7912);
      if (!_0x4124fe || Number(_0x4124fe.id) !== Number(_0x4f9e84)) {
        return null;
      }
      const _0x2da9b1 = _0x4124fe.release_date || _0x4124fe.first_air_date || "";
      const _0x110da4 = Number(_0xb57327 || 0.9);
      const _0x1989b0 = {
        id: _0x4124fe.id,
        tmdbId: _0x4124fe.id,
        title: _0x4124fe.title || _0x4124fe.name,
        year: _0x2da9b1 ? _0x2da9b1.substring(0, 4) : "",
        overview: _0x4124fe.overview || "",
        rating: _0x4124fe.vote_average ? _0x4124fe.vote_average.toFixed(1) : "--",
        poster: _0x4124fe.poster_path ? _0x2589a1 + "/w780" + _0x4124fe.poster_path : null,
        backdrop: _0x4124fe.backdrop_path ? _0x2589a1 + "/w1280" + _0x4124fe.backdrop_path : null,
        type: _0x4c7912,
        genres: (_0x4124fe.genres || []).map(function (_0x2be0d3) {
          return _0x2be0d3.name;
        }).join(" / "),
        runtime: _0x4124fe.runtime || _0x4124fe.episode_run_time && _0x4124fe.episode_run_time[0] || 0,
        matchMode: "auto",
        _source: _0x1c49d4 || "provider-authority",
        _confidence: _0x110da4,
        _matchScore: _0x110da4
      };
      const _0x56852f = _0x4124fe.external_ids || {};
      if (_0x4124fe.imdb_id || _0x56852f.imdb_id) {
        _0x1989b0.imdbId = _0x4124fe.imdb_id || _0x56852f.imdb_id;
      }
      if (_0x4124fe.tvdb_id != null || _0x56852f.tvdb_id != null) {
        _0x1989b0.tvdbId = _0x4124fe.tvdb_id ?? _0x56852f.tvdb_id;
      }
      if (_0x4124fe.wikidata_id || _0x56852f.wikidata_id) {
        _0x1989b0.wikidataId = _0x4124fe.wikidata_id || _0x56852f.wikidata_id;
      }
      if (_0x4c7912 === "tv") {
        _0x1989b0.seriesIdentityStatus = "confirmed";
        if (_0xbe34fa) {
          const _0x368523 = {
            season: _0xbe34fa._dirSeason ?? _0xbe34fa._parsedSeason ?? _0xbe34fa.season ?? null,
            episode: _0xbe34fa._dirEpisode ?? _0xbe34fa._parsedEpisode ?? _0xbe34fa.episode ?? null,
            episodeSpec: _0xbe34fa._episodeSpec || _0xbe34fa._parsedEpisodeSpec || _0xbe34fa.episodeSpec || null,
            episodeOrderMode: _0xbe34fa._episodeOrderMode || _0xbe34fa.episodeOrderMode || null
          };
          await _0x91803c(_0x1989b0, _0x368523, _0x2589a1);
        } else {
          _0x1989b0.episodeMappingStatus = "not_detected";
        }
      }
      return _0x1989b0;
    } catch (_0x1113aa) {
      const _0x35475b = new Error("tmdb_identity_details_error");
      _0x35475b.cause = _0x1113aa;
      throw _0x35475b;
    }
  }
  async function _0x36c1f4(_0x2c3558, _0x4b3b0e, _0x43877b, _0x288861, _0x12ee27, _0x35bd55) {
    const _0x45534e = {
      provider: _0x2c3558,
      id: _0x4b3b0e,
      preferType: _0x43877b || null
    };
    const _0xa69e69 = Number(window.__pwTmdbNetFail || 0);
    let _0xce20b9 = null;
    let _0x289808 = false;
    try {
      if (_0x2c3558 === "tmdb") {
        if (_0x43877b === "movie" || _0x43877b === "tv") {
          _0xce20b9 = await _0x1d1473(_0x4b3b0e, _0x43877b, _0x288861, _0x12ee27, 1, _0x35bd55);
        } else {
          const _0x20299b = (await Promise.all([_0x1d1473(_0x4b3b0e, "movie", _0x288861, _0x12ee27, 1, _0x35bd55), _0x1d1473(_0x4b3b0e, "tv", _0x288861, _0x12ee27, 1, _0x35bd55)])).filter(function (_0x27ee7d) {
            return _0x27ee7d && _0x27ee7d.id;
          });
          if (_0x20299b.length > 1) {
            return _0x2414ce({
              status: "ambiguous",
              reason: "provider_type_ambiguous",
              score: 1,
              margin: 0,
              candidates: _0x20299b.map(function (_0x1a7e19) {
                return {
                  id: _0x1a7e19.id,
                  type: _0x1a7e19.type,
                  title: _0x1a7e19.title,
                  year: _0x1a7e19.year,
                  score: 1,
                  family: _0x12ee27 || "authority"
                };
              })
            }, {
              _authority: _0x45534e,
              _source: _0x12ee27 || "provider-authority"
            });
          }
          _0xce20b9 = _0x20299b[0] || null;
        }
      } else {
        const _0x2ee930 = _0x2c3558 === "tvdb" ? "tvdb_id" : "imdb_id";
        const _0xf3296f = await _0x6d5786(_0x4b3b0e, _0x2ee930, _0x43877b || null);
        if (_0xf3296f && _0xf3296f.ambiguous) {
          return _0x2414ce({
            status: "ambiguous",
            reason: "external_provider_ambiguous",
            score: 1,
            margin: 0,
            candidates: (_0xf3296f.candidates || []).map(function (_0xf95eb) {
              return {
                id: _0xf95eb.id,
                type: _0xf95eb.type,
                score: 1,
                family: _0x12ee27 || _0x2c3558
              };
            })
          }, {
            _authority: _0x45534e,
            _source: _0x12ee27 || "provider-authority"
          });
        }
        if (_0xf3296f && _0xf3296f.id) {
          _0xce20b9 = await _0x1d1473(_0xf3296f.id, _0xf3296f.type, _0x288861, _0x12ee27, 1, _0x35bd55);
        }
      }
    } catch (_0x9361e1) {
      _0x289808 = true;
    }
    const _0x5f351c = _0x177080.decideAuthority({
      declared: true,
      resolved: _0xce20b9 && _0xce20b9.id ? {
        id: _0xce20b9.id,
        type: _0xce20b9.type,
        title: _0xce20b9.title,
        year: _0xce20b9.year,
        source: _0x12ee27
      } : null,
      transient: _0x289808 || Number(window.__pwTmdbNetFail || 0) > _0xa69e69,
      authority: _0x45534e
    });
    if (_0x5f351c.status === "accepted" && _0xce20b9 && _0xce20b9.id) {
      return _0x24fa85(_0xce20b9, _0x5f351c);
    }
    return _0x2414ce(_0x5f351c, {
      _authority: _0x45534e,
      _source: _0x12ee27 || "provider-authority"
    });
  }
  async function _0x46dd5c(_0x175163, _0x5ba972, _0x4ed388, _0x2bd2c9) {
    let _0x4e4f33 = null;
    try {
      const _0x4ab6c9 = _0x4b2808();
      if (!_0x4ab6c9.contentHash) {
        return null;
      }
      const _0x491fe7 = _0x5eecc8();
      if (!_0x491fe7) {
        return null;
      }
      _0x4e4f33 = _0x2bd2c9 && Array.isArray(_0x2bd2c9.siblingVideos) ? _0x2bd2c9.siblingVideos.find(function (_0x37304a) {
        return _0x37304a && _0x37304a.path === _0x5ba972;
      }) : _0x58db16(_0x5ba972);
      if (!_0x4e4f33 || _0x4e4f33._openSubtitlesHashChecked) {
        return _0x4e4f33 && _0x4e4f33._openSubtitlesIdentity || null;
      }
      const _0x16424f = _0x2bd2c9 && _0x2bd2c9.cloudType || _0x99b214;
      const _0x573962 = _0x2bd2c9 && _0x2bd2c9.currentPath || _0x50de36 || "/";
      const _0x448d31 = _0x380020(_0x16424f, _0x573962, _0x2bd2c9 && _0x2bd2c9.sourceKey);
      const _0x4de3f1 = _0x2bd2c9 && (_0x2bd2c9._hashProbeCounts ||= new Map()) || _0x489e1c;
      const _0x577862 = _0x4de3f1.get(_0x448d31) || 0;
      if (_0x577862 >= _0x4ab6c9.hashPerDirectory) {
        return null;
      }
      const _0x490a15 = _0x52adbc(_0x4e4f33, _0x2bd2c9);
      if (!_0x490a15 || !window.ipcRenderer || typeof window.ipcRenderer.invoke !== "function") {
        return null;
      }
      if (_0x490a15.sourceType === "openlist" && _0x51161c(_0x490a15.url)) {
        return _0x2414ce({
          status: "transient_fail",
          reason: "opensubtitles_hash_transport_failed",
          score: 0,
          candidates: []
        }, {
          _source: "opensubtitles-hash",
          _optionalTransportFailure: true
        });
      }
      _0x4de3f1.set(_0x448d31, _0x577862 + 1);
      _0x4e4f33._openSubtitlesHashChecked = true;
      const _0x363b3b = await window.ipcRenderer.invoke("opensubtitles-compute-moviehash", _0x490a15);
      if (!_0x363b3b || !_0x363b3b.success || !_0x363b3b.moviehash) {
        _0x4e4f33._openSubtitlesHashChecked = false;
        return _0x2414ce({
          status: "transient_fail",
          reason: "opensubtitles_hash_transport_failed",
          score: 0,
          candidates: []
        }, {
          _source: "opensubtitles-hash",
          _optionalTransportFailure: true
        });
      }
      _0x4e4f33._openSubtitlesMovieHash = _0x363b3b.moviehash;
      const _0x4be34e = "/subtitles?moviehash=" + encodeURIComponent(_0x363b3b.moviehash) + "&moviebytesize=" + encodeURIComponent(_0x363b3b.moviebytesize);
      const _0x31cf69 = await window.ipcRenderer.invoke("opensubtitles-request", {
        method: "GET",
        endpoint: _0x4be34e,
        apiKey: _0x491fe7
      });
      if (!_0x31cf69 || _0x31cf69.success === false) {
        _0x4e4f33._openSubtitlesHashChecked = false;
        return _0x2414ce({
          status: "transient_fail",
          reason: "opensubtitles_request_transport_failed",
          score: 0,
          candidates: []
        }, {
          _source: "opensubtitles-hash",
          _optionalTransportFailure: true
        });
      }
      const _0x51dfec = _0x569726(_0x31cf69);
      if (!_0x51dfec.length) {
        return null;
      }
      const _0x19c6dc = await Promise.all(_0x51dfec.map(function (_0x309bae) {
        return _0x36c1f4(_0x309bae.provider, _0x309bae.id, _0x309bae.preferType || null, _0x4ed388, "opensubtitles-hash", _0x4e4f33);
      }));
      const _0x18cbbe = _0x5dff0c(_0x19c6dc);
      if (_0x18cbbe) {
        _0x18cbbe._source = "opensubtitles-hash";
        _0x18cbbe._authorities = _0x51dfec;
        _0x4e4f33._openSubtitlesIdentity = _0x18cbbe;
        if (_0x18cbbe._decisionStatus === "transient_fail") {
          _0x4e4f33._openSubtitlesHashChecked = false;
        }
        return _0x18cbbe;
      }
      const _0x58b7d5 = _0x19c6dc.filter(_0x1528a0);
      const _0x46cacf = new Map();
      _0x58b7d5.forEach(function (_0x6f19f7) {
        _0x46cacf.set(String(_0x6f19f7.type) + ":" + String(_0x6f19f7.id), _0x6f19f7);
      });
      if (_0x58b7d5.length !== _0x19c6dc.length || _0x46cacf.size !== 1) {
        const _0x51e78a = _0x2414ce({
          status: "invalid_authority",
          reason: "opensubtitles_provider_conflict",
          score: 0,
          candidates: _0x58b7d5.map(function (_0x34cf25) {
            return {
              id: _0x34cf25.id,
              type: _0x34cf25.type,
              title: _0x34cf25.title,
              year: _0x34cf25.year,
              score: 1,
              family: "opensubtitles-hash"
            };
          })
        }, {
          _source: "opensubtitles-hash",
          _authorities: _0x51dfec
        });
        _0x4e4f33._openSubtitlesIdentity = _0x51e78a;
        return _0x51e78a;
      }
      const _0xd3e989 = Array.from(_0x46cacf.values())[0];
      _0xd3e989.matchMode = "content-hash";
      _0xd3e989._source = "opensubtitles-hash";
      _0xd3e989._confidence = 0.95;
      _0xd3e989._matchScore = 0.95;
      const _0x1ce8b8 = _0x24fa85(_0xd3e989, {
        status: "accepted",
        reason: _0x51dfec.length > 1 ? "opensubtitles_hash_authority_consensus" : "opensubtitles_hash_authority_verified",
        score: 0.95,
        margin: 1,
        candidates: [{
          id: _0xd3e989.id,
          type: _0xd3e989.type,
          title: _0xd3e989.title,
          year: _0xd3e989.year,
          score: 0.95,
          family: "opensubtitles-hash"
        }]
      });
      _0x4e4f33._openSubtitlesIdentity = _0x1ce8b8;
      console.log("[CloudBrowser] ✓ OpenSubtitles 内容哈希身份命中:", _0x175163, "→ TMDB", _0x1ce8b8.id);
      return _0x1ce8b8;
    } catch (_0xdeb83f) {
      if (_0x4e4f33) {
        _0x4e4f33._openSubtitlesHashChecked = false;
      }
      return _0x2414ce({
        status: "transient_fail",
        reason: "opensubtitles_transport_error",
        score: 0,
        candidates: []
      }, {
        _source: "opensubtitles-hash",
        _optionalTransportFailure: true,
        _error: _0xdeb83f && _0xdeb83f.message || String(_0xdeb83f)
      });
    }
    return null;
  }
  function _0x415fcd(_0xdf9f37, _0x1c18c6) {
    if (!_0x1528a0(_0xdf9f37)) {
      return false;
    }
    const _0x3db1b2 = Number(_0xdf9f37._confidence || _0xdf9f37._matchScore || _0xdf9f37._decisionScore || 0);
    return _0x3db1b2 >= (_0x1c18c6 || 0.92);
  }
  async function _0xb98169(_0x32b0bd, _0x58f716, _0x30ccc2, _0xd6f1c9) {
    try {
      if (!_0x32b0bd || !_0x58f716) {
        return null;
      }
      if (!window.PLAYER_CONFIG || !window.PLAYER_CONFIG.scraping || !window.PLAYER_CONFIG.scraping.nfo || window.PLAYER_CONFIG.scraping.nfo.enabled !== true) {
        return null;
      }
      if (!window.PolarisNfo || typeof window.PolarisNfo.loadForVideo !== "function") {
        return null;
      }
      const _0x5b29eb = _0xd6f1c9 && _0xd6f1c9.cloudType || _0x99b214;
      if (typeof _0x5b29eb !== "string" || !_0x5b29eb || _0x5b29eb === "dlna") {
        return null;
      }
      let _0x4f12cd = {
        name: _0x32b0bd,
        title: _0x32b0bd,
        path: _0x58f716
      };
      const _0x586e71 = _0xd6f1c9 && Array.isArray(_0xd6f1c9.siblingVideos) ? _0xd6f1c9.siblingVideos : typeof _0x24668c !== "undefined" && Array.isArray(_0x24668c) ? _0x24668c : [];
      if (_0x586e71.length) {
        const _0x1bc297 = _0x586e71.find(function (_0x43579d) {
          return _0x43579d && _0x43579d.path === _0x58f716;
        });
        if (_0x1bc297) {
          _0x4f12cd = _0x1bc297;
        }
      }
      const _0x54ffb7 = typeof _0x39e940 === "function" ? _0x39e940() : {};
      const _0x45dcd4 = _0x54ffb7 && _0x54ffb7[_0x5b29eb] || {};
      const _0x3f9348 = _0xd6f1c9 && (_0xd6f1c9.accountSourceKey || _0xd6f1c9.sourceKey) || _0x4f12cd.accountSourceKey || _0x4f12cd.sourceKey || _0x4f12cd._tmdbSourceKey || "";
      const _0x34f742 = _0x52232e(_0x3f9348) ? String(_0x3f9348).trim() : "";
      const _0x4d8e70 = Object.freeze(Object.assign({}, _0x45dcd4));
      if (_0x34f742 && _0x57e021(_0x5b29eb, _0x4d8e70) !== _0x34f742) {
        return {
          _nfoEvidence: true,
          _nfoOutcome: {
            status: "network_error",
            error: "source_changed"
          }
        };
      }
      if (_0x34f742 && (_0x5b29eb === "smb" || _0x5b29eb === "sftp")) {
        const _0x2547b1 = await _0x590561(_0x5b29eb, {
          sourceConfigSnapshot: _0x4d8e70
        });
        if (!_0x2547b1 || _0x3e8644[_0x5b29eb] !== _0x34f742) {
          return {
            _nfoEvidence: true,
            _nfoOutcome: {
              status: "network_error",
              error: "source_changed"
            }
          };
        }
      }
      const _0xc73af5 = await window.PolarisNfo.loadForVideo(_0x4f12cd, _0x5b29eb, _0x4d8e70, {
        sourceKey: _0x3f9348
      });
      if (_0x34f742) {
        const _0x48861d = ((typeof _0x39e940 === "function" ? _0x39e940() : {}) || {})[_0x5b29eb] || {};
        if (_0x57e021(_0x5b29eb, _0x48861d) !== _0x34f742 || (_0x5b29eb === "smb" || _0x5b29eb === "sftp") && _0x3e8644[_0x5b29eb] !== _0x34f742) {
          return {
            _nfoEvidence: true,
            _nfoOutcome: {
              status: "network_error",
              error: "source_changed"
            }
          };
        }
      }
      if (!_0xc73af5 || _0xc73af5.status !== "found") {
        return {
          _nfoEvidence: true,
          _nfoOutcome: _0xc73af5 || {
            status: "read_error",
            error: "empty_nfo_outcome"
          }
        };
      }
      const _0x5053e2 = _0xc73af5.identity || {};
      if (_0x5053e2.invalid) {
        return _0x2414ce({
          status: "invalid_authority",
          reason: "nfo_invalid_provider_declaration",
          score: 0,
          margin: 0,
          candidates: []
        }, {
          _source: "nfo-sidecar",
          _nfoOutcome: _0xc73af5,
          _authority: _0x5053e2.invalidAuthorities || null
        });
      }
      if (_0x5053e2.conflict) {
        return _0x2414ce({
          status: "invalid_authority",
          reason: "nfo_provider_conflict",
          score: 0,
          margin: 0,
          candidates: []
        }, {
          _source: "nfo-sidecar",
          _nfoOutcome: _0xc73af5,
          _authority: _0x5053e2.conflicts || null
        });
      }
      const _0xb37bac = [];
      if (_0x5053e2.tmdbId != null) {
        _0xb37bac.push({
          provider: "tmdb",
          id: _0x5053e2.tmdbId
        });
      }
      if (_0x5053e2.imdbId) {
        _0xb37bac.push({
          provider: "imdb",
          id: _0x5053e2.imdbId
        });
      }
      if (_0x5053e2.tvdbId != null) {
        _0xb37bac.push({
          provider: "tvdb",
          id: _0x5053e2.tvdbId
        });
      }
      if (!_0xb37bac.length) {
        return {
          _nfoEvidence: true,
          _nfoOutcome: _0xc73af5
        };
      }
      const _0x5d1cce = [];
      const _0x130ffc = [];
      for (let _0x96fb15 = 0; _0x96fb15 < _0xb37bac.length; _0x96fb15++) {
        const _0x19a736 = _0xb37bac[_0x96fb15];
        const _0x508b88 = await _0x36c1f4(_0x19a736.provider, _0x19a736.id, _0xc73af5.mediaType || null, _0x30ccc2, "nfo-" + _0x19a736.provider, _0x4f12cd);
        if (_0x1528a0(_0x508b88)) {
          _0x5d1cce.push(_0x508b88);
        } else if (_0x16e476(_0x508b88)) {
          _0x130ffc.push(_0x508b88);
        }
      }
      if (_0x130ffc.length) {
        const _0x3776a9 = _0x5dff0c(_0x130ffc) || _0x130ffc[0];
        _0x3776a9._source = "nfo-sidecar";
        _0x3776a9._nfoOutcome = _0xc73af5;
        return _0x3776a9;
      }
      if (!_0x5d1cce.length) {
        return _0x2414ce({
          status: "invalid_authority",
          reason: "nfo_provider_unresolved",
          score: 0,
          candidates: []
        }, {
          _source: "nfo-sidecar",
          _nfoOutcome: _0xc73af5
        });
      }
      const _0x436320 = _0x5d1cce.map(function (_0x4930f1) {
        return String(_0x4930f1.type) + ":" + String(_0x4930f1.id);
      });
      const _0x2e9bb3 = _0x436320[0];
      if (_0x436320.some(function (_0x2e56d7) {
        return _0x2e56d7 !== _0x2e9bb3;
      })) {
        return _0x2414ce({
          status: "invalid_authority",
          reason: "nfo_cross_provider_conflict",
          score: 0,
          margin: 0,
          candidates: _0x5d1cce.map(function (_0x975749) {
            return {
              id: _0x975749.id,
              type: _0x975749.type,
              title: _0x975749.title,
              year: _0x975749.year,
              score: 1,
              family: _0x975749._source || "nfo"
            };
          })
        }, {
          _source: "nfo-sidecar",
          _nfoOutcome: _0xc73af5
        });
      }
      const _0x3540a2 = _0x5536ef(_0x5d1cce[0], _0xc73af5);
      _0x3540a2._confidence = 1;
      _0x3540a2._matchScore = 1;
      _0x3540a2._nfoOutcome = _0xc73af5;
      return _0x24fa85(_0x3540a2, {
        status: "accepted",
        reason: _0x5d1cce.length > 1 ? "nfo_cross_provider_consensus" : "nfo_verified_authority",
        score: 1,
        margin: 1,
        candidates: _0x5d1cce.map(function (_0x4211a6) {
          return {
            id: _0x4211a6.id,
            type: _0x4211a6.type,
            title: _0x4211a6.title,
            year: _0x4211a6.year,
            score: 1,
            family: _0x4211a6._source || "nfo"
          };
        })
      });
    } catch (_0x2166a0) {
      return {
        _nfoEvidence: true,
        _nfoOutcome: {
          status: "read_error",
          error: _0x2166a0 && _0x2166a0.message || String(_0x2166a0)
        }
      };
    }
  }
  function _0x10da4f() {
    const _0x579213 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.animeResolver || {};
    return {
      enabled: _0x579213.enabled !== false,
      timeoutMs: typeof _0x579213.timeoutMs === "number" && _0x579213.timeoutMs > 0 ? _0x579213.timeoutMs : 1200,
      maxCandidates: typeof _0x579213.maxCandidates === "number" && _0x579213.maxCandidates > 0 ? _0x579213.maxCandidates : 6,
      aggressive: _0x579213.aggressive === true
    };
  }
  function _0x4ae9f4(_0x4aab63, _0x4acb0b, _0x4fc1b2) {
    return new Promise(function (_0x486e75) {
      let _0x1fea20 = false;
      const _0x2ce0cf = setTimeout(function () {
        if (_0x1fea20) {
          return;
        }
        _0x1fea20 = true;
        _0x486e75(_0x4fc1b2);
      }, Math.max(100, _0x4acb0b || 1200));
      Promise.resolve(_0x4aab63).then(function (_0x437cd5) {
        if (_0x1fea20) {
          return;
        }
        _0x1fea20 = true;
        clearTimeout(_0x2ce0cf);
        _0x486e75(_0x437cd5);
      }).catch(function () {
        if (_0x1fea20) {
          return;
        }
        _0x1fea20 = true;
        clearTimeout(_0x2ce0cf);
        _0x486e75(_0x4fc1b2);
      });
    });
  }
  function _0x271b57(_0x52b9b5, _0x5f4d96, _0x1275df) {
    try {
      const _0x5723da = _0x10da4f();
      if (!_0x5723da.enabled) {
        return false;
      }
      if (_0x5723da.aggressive) {
        return true;
      }
      const _0x2e059a = [_0x5f4d96, _0x1275df].concat((Array.isArray(_0x52b9b5) ? _0x52b9b5 : []).map(function (_0x14155e) {
        return _0x14155e && _0x14155e.title;
      })).filter(Boolean).join(" ");
      if (!_0x2e059a) {
        return false;
      }
      if (/[\u3040-\u30ff]/.test(_0x2e059a)) {
        return true;
      }
      return /(动漫|動畫|动画|番剧|番劇|新番|字幕组|字幕組|OVA|OAD|ONA|NCOP|NCED|Baha|ANi|VCB-Studio|Lilith-Raws|LoliHouse|Nekomoe|Sakurato|SubsPlease|喵萌|桜都|漫猫|漫貓|生肉|熟肉)/i.test(_0x2e059a);
    } catch (_0x9222fa) {
      return false;
    }
  }
  function _0x2e6862(_0x570ded) {
    if (!_0x570ded || typeof _0x570ded !== "object") {
      return null;
    }
    const _0x48059d = _0x570ded.themoviedb_id ?? _0x570ded.tmdb_id ?? _0x570ded.tmdbId;
    if (!/^\d+$/.test(String(_0x48059d == null ? "" : _0x48059d).trim())) {
      return null;
    }
    const _0x4e3234 = Number(_0x48059d);
    if (Number.isSafeInteger(_0x4e3234) && _0x4e3234 > 0) {
      return _0x4e3234;
    } else {
      return null;
    }
  }
  function _0x5ade55(_0x244fc3, _0x613739) {
    const _0x2fb01a = String(_0x244fc3 && _0x244fc3.type || "").toLowerCase();
    if (_0x2fb01a.indexOf("movie") >= 0 || _0x2fb01a.indexOf("film") >= 0) {
      return "movie";
    }
    if (_0x2fb01a.indexOf("tv") >= 0 || _0x2fb01a.indexOf("series") >= 0 || _0x2fb01a.indexOf("show") >= 0) {
      return "tv";
    }
    if (_0x613739 && (_0x613739.type === "movie" || _0x613739.type === "tv")) {
      return _0x613739.type;
    }
    if (_0x613739 && _0x613739.strictTV === true) {
      return "tv";
    }
    return null;
  }
  async function _0x45dd3c(_0x1482ec, _0x3be14e, _0x3371c2, _0x499257) {
    try {
      const _0x4910a0 = _0x2e6862(_0x1482ec);
      if (!_0x4910a0) {
        return null;
      }
      const _0x2cff2d = _0x5ade55(_0x1482ec, _0x3be14e);
      const _0x5f1870 = await _0x36c1f4("tmdb", _0x4910a0, _0x2cff2d, _0x3371c2, _0x499257 || "anime-map", null);
      if (!_0x1528a0(_0x5f1870)) {
        return _0x5f1870;
      }
      const _0x3c548a = _0x5f1870.type;
      const _0x55fae2 = _0x3c548a === "tv" ? {
        id: _0x5f1870.id,
        name: _0x5f1870.title,
        original_name: _0x5f1870.originalTitle || "",
        first_air_date: _0x5f1870.year ? String(_0x5f1870.year) + "-01-01" : ""
      } : {
        id: _0x5f1870.id,
        title: _0x5f1870.title,
        original_title: _0x5f1870.originalTitle || "",
        release_date: _0x5f1870.year ? String(_0x5f1870.year) + "-01-01" : ""
      };
      const _0x5914e6 = _0x55cf8c(_0x3be14e && _0x3be14e.title || "", _0x3be14e && _0x3be14e.year, _0x55fae2, _0x3c548a);
      let _0x3ba443 = _0x5914e6.score;
      if ((!_0x3be14e || !_0x3be14e.year) && _0x5914e6.exactMatch >= 0.99) {
        _0x3ba443 = Math.max(_0x3ba443, 0.95);
      }
      const _0x2b4494 = _0x177080.decideSearch({
        queryYear: _0x3be14e && _0x3be14e.year,
        candidates: [{
          id: _0x5f1870.id,
          type: _0x3c548a,
          title: _0x5f1870.title,
          year: _0x5f1870.year,
          score: _0x3ba443,
          family: _0x499257 || "anime-map",
          detail: _0x5914e6
        }],
        thresholds: _0x16b082()
      });
      if (_0x2b4494.status !== "accepted") {
        return _0x2414ce(_0x2b4494, {
          _candidateTitle: _0x3be14e && _0x3be14e.title,
          _candidateSource: _0x3be14e && _0x3be14e.source,
          _source: _0x499257 || "anime-map"
        });
      }
      _0x5f1870.matchMode = "anime-id";
      _0x5f1870._source = _0x499257 || "anime-map";
      _0x5f1870._confidence = Number(_0x2b4494.score || _0x3ba443);
      _0x5f1870._matchScore = _0x5f1870._confidence;
      if (_0x3be14e && _0x3be14e.season != null) {
        _0x5f1870.season = _0x3be14e.season;
      }
      if (_0x3be14e && _0x3be14e.episode != null) {
        _0x5f1870.episode = _0x3be14e.episode;
      }
      if (window.cb_polaris && window.cb_polaris.merge && typeof window.cb_polaris.merge.mergeAnimeMapRow === "function") {
        _0x5f1870 = window.cb_polaris.merge.mergeAnimeMapRow(_0x5f1870, _0x1482ec) || _0x5f1870;
      }
      await _0x91803c(_0x5f1870, _0x3be14e, _0x3371c2);
      return _0x24fa85(_0x5f1870, _0x2b4494);
    } catch (_0x5183b9) {
      return null;
    }
  }
  async function _0x2c3494(_0x25533e, _0x4b0bd8, _0x4fe7f8, _0x3c85a5) {
    try {
      if (!_0x271b57(_0x25533e, _0x4b0bd8, _0x4fe7f8)) {
        return null;
      }
      const _0x558e6f = window.cb_polaris && window.cb_polaris.sources;
      if (!_0x558e6f) {
        return null;
      }
      const _0x25e1cf = _0x10da4f();
      const _0x2556f0 = (Array.isArray(_0x25533e) ? _0x25533e : []).filter(function (_0x24fa64) {
        return _0x24fa64 && _0x24fa64.title;
      }).slice(0, _0x25e1cf.maxCandidates);
      const _0x4428af = [];
      const _0x44726a = [];
      for (const _0x54dc81 of _0x2556f0) {
        const _0x54ce8a = _0x54dc81.title;
        if (typeof _0x558e6f.lookupManami === "function" && typeof _0x558e6f.lookupAnimeByAnyId === "function") {
          const _0x3bbab0 = await _0x4ae9f4(_0x558e6f.lookupManami(_0x54ce8a), _0x25e1cf.timeoutMs, null);
          if (_0x3bbab0 && _0x3bbab0.ids) {
            const _0x37c075 = await _0x4ae9f4(_0x558e6f.lookupAnimeByAnyId(_0x3bbab0.ids), _0x25e1cf.timeoutMs, null);
            const _0x4862ad = await _0x45dd3c(_0x37c075, _0x54dc81, _0x3c85a5, "manami-anime-map");
            if (_0x415fcd(_0x4862ad, 0.9)) {
              return _0x4862ad;
            }
            if (_0x16e476(_0x4862ad)) {
              _0x4428af.push(_0x4862ad);
            }
          }
        }
        if (typeof _0x558e6f.lookupByAlias === "function" && typeof _0x558e6f.lookupAnimeByAniDbId === "function") {
          const _0x521bf2 = await _0x4ae9f4(_0x558e6f.lookupByAlias(_0x54ce8a), _0x25e1cf.timeoutMs, null);
          if (_0x521bf2 && _0x521bf2.anidbId) {
            const _0x7e81f = await _0x4ae9f4(_0x558e6f.lookupAnimeByAniDbId(_0x521bf2.anidbId), _0x25e1cf.timeoutMs, null);
            const _0x11fc90 = await _0x45dd3c(_0x7e81f, _0x54dc81, _0x3c85a5, "anidb-alias-anime-map");
            if (_0x415fcd(_0x11fc90, 0.9)) {
              return _0x11fc90;
            }
            if (_0x16e476(_0x11fc90)) {
              _0x4428af.push(_0x11fc90);
            }
          }
        }
        if (typeof _0x558e6f.lookupXem === "function") {
          const _0x2c81b3 = await _0x4ae9f4(_0x558e6f.lookupXem(_0x54ce8a), _0x25e1cf.timeoutMs, null);
          const _0x34789d = _0x2c81b3 && Array.isArray(_0x2c81b3.names) ? _0x2c81b3.names.slice(0, 3) : [];
          for (const _0x55eb43 of _0x34789d) {
            if (!_0x55eb43 || String(_0x55eb43).toLowerCase() === String(_0x54ce8a).toLowerCase()) {
              continue;
            }
            const _0x586bff = await _0x4ae9f4(_0x49e30c({
              title: _0x55eb43,
              year: _0x54dc81.year,
              isTV: true,
              strictTV: true,
              season: _0x54dc81.season,
              episode: _0x54dc81.episode,
              source: "xem-name",
              fileName: _0x54dc81.fileName,
              filePath: _0x54dc81.filePath
            }, _0x3c85a5), _0x25e1cf.timeoutMs, null);
            if (_0x415fcd(_0x586bff, 0.9)) {
              return _0x586bff;
            }
            if (_0x16e476(_0x586bff)) {
              _0x44726a.push(_0x586bff);
            }
          }
        }
      }
      return _0x5dff0c(_0x4428af) || _0x5dff0c(_0x44726a);
    } catch (_0x21cd32) {
      return null;
    }
  }
  function _0x375b7a(_0x3e527d, _0x1fd7d8) {
    var _0x37ccaf = [];
    var _0x3bf0f4 = [];
    var _0x19d59a = Object.create(null);
    var _0x1ec15d = Object.create(null);
    function _0x44d818(_0x5c024f, _0xd62897, _0x49488f, _0x3a7842) {
      var _0xe9d346 = [_0x5c024f || "", _0xd62897 || "", _0x49488f || "", _0x3a7842 || ""].join("|");
      if (_0x1ec15d[_0xe9d346]) {
        return;
      }
      _0x1ec15d[_0xe9d346] = true;
      _0x3bf0f4.push({
        provider: _0x5c024f || null,
        raw: _0xd62897 || "",
        location: _0x49488f,
        reason: _0x3a7842
      });
    }
    function _0x3b1126(_0x345e5b, _0x312856, _0x3234b8, _0x27a99d) {
      var _0x445a18 = null;
      if (_0x345e5b === "imdb") {
        if (/^tt\d{6,10}$/i.test(_0x312856)) {
          _0x445a18 = String(_0x312856).toLowerCase();
        }
      } else if (/^\d{1,10}$/.test(_0x312856)) {
        var _0x283192 = parseInt(_0x312856, 10);
        if (_0x283192 > 0) {
          _0x445a18 = _0x283192;
        }
      }
      if (_0x445a18 == null) {
        _0x44d818(_0x345e5b, _0x27a99d, _0x3234b8, "invalid_provider_id");
        return;
      }
      var _0x539016 = _0x345e5b + ":" + String(_0x445a18);
      if (_0x19d59a[_0x539016]) {
        return;
      }
      _0x19d59a[_0x539016] = true;
      _0x37ccaf.push({
        kind: _0x345e5b,
        id: _0x445a18,
        location: _0x3234b8,
        raw: _0x27a99d
      });
    }
    function _0x314248(_0x56214b, _0x6ebe41, _0x3b3391) {
      if (!_0x56214b) {
        return;
      }
      var _0x5abb47 = String(_0x56214b);
      var _0x5e593c = [];
      [{
        re: /\{([^}]*)\}/g
      }, {
        re: /\[([^\]]*)\]/g
      }, {
        re: /\(([^)]*)\)/g
      }].forEach(function (_0x198a53) {
        var _0x2ebfd3;
        while (_0x2ebfd3 = _0x198a53.re.exec(_0x5abb47)) {
          _0x5e593c.push({
            start: _0x2ebfd3.index,
            end: _0x198a53.re.lastIndex
          });
          var _0x59a5f6 = String(_0x2ebfd3[1] || "");
          var _0x1586f6 = _0x59a5f6.match(/^\s*(tmdb|imdb|tvdb)(?:id)?\b([\s\S]*)$/i);
          if (!_0x1586f6) {
            continue;
          }
          var _0x5e0ff7 = _0x1586f6[1].toLowerCase();
          var _0x2a00f9 = String(_0x1586f6[2] || "").match(/^\s*[-=:]\s*([\s\S]*)$/);
          if (!_0x2a00f9) {
            _0x44d818(_0x5e0ff7, _0x2ebfd3[0], _0x3b3391, "missing_provider_separator");
            continue;
          }
          _0x3b1126(_0x5e0ff7, String(_0x2a00f9[1] || "").trim(), _0x3b3391, _0x2ebfd3[0]);
        }
      });
      var _0x280270 = /[\{\[\(]\s*(tmdb|imdb|tvdb)(?:id)?\b/gi;
      var _0x5446a9;
      while (_0x5446a9 = _0x280270.exec(_0x5abb47)) {
        var _0x3b28c1 = _0x5e593c.some(function (_0x31dc29) {
          return _0x5446a9.index >= _0x31dc29.start && _0x5446a9.index < _0x31dc29.end;
        });
        if (!_0x3b28c1) {
          _0x44d818(_0x5446a9[1].toLowerCase(), _0x5abb47.slice(_0x5446a9.index), _0x3b3391, "unterminated_provider_tag");
        }
      }
      if (_0x6ebe41) {
        var _0xe557f = /\btt\d{7,10}\b/gi;
        var _0x172bc4;
        while (_0x172bc4 = _0xe557f.exec(_0x5abb47)) {
          _0x3b1126("imdb", _0x172bc4[0].toLowerCase(), _0x3b3391, _0x172bc4[0]);
        }
      }
    }
    _0x314248(_0x3e527d, true, "filename");
    var _0x36fbfe = _0x47d220(_0x1fd7d8);
    var _0x28893f = [{
      value: _0x36fbfe.parentFolderName,
      location: "parent_folder"
    }, {
      value: _0x36fbfe.seasonFolderName,
      location: "season_folder"
    }, {
      value: _0x36fbfe.seriesFolderName,
      location: "series_folder"
    }];
    var _0x18478b = Object.create(null);
    _0x28893f.forEach(function (_0x1b2ce7) {
      var _0x441f35 = String(_0x1b2ce7.value || "").trim();
      if (!_0x441f35 || _0x441f35 === _0x3e527d) {
        return;
      }
      var _0x59ae75 = _0x441f35.toLowerCase();
      if (_0x18478b[_0x59ae75]) {
        return;
      }
      _0x18478b[_0x59ae75] = true;
      _0x314248(_0x441f35, false, _0x1b2ce7.location);
    });
    return {
      declarations: _0x37ccaf,
      invalid: _0x3bf0f4
    };
  }
  async function _0x186768(_0x520ad2, _0x926678, _0x5d0487, _0x278363) {
    const _0x13737c = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
    const _0x442b50 = _0x278363 && Array.isArray(_0x278363.siblingVideos) ? _0x278363.siblingVideos : typeof _0x24668c !== "undefined" && Array.isArray(_0x24668c) ? _0x24668c : [];
    let _0xd3be11 = null;
    let _0x8ca7ca = null;
    try {
      var _0x266543 = true;
      try {
        var _0x38b51d = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping || {};
        _0x266543 = _0x38b51d.filenameIdTag !== false;
      } catch (_0x44cbcc) {}
      if (_0x266543) {
        var _0x26e324 = _0x375b7a(_0x520ad2, _0x926678);
        if (_0x26e324.invalid.length) {
          return _0x2414ce({
            status: "invalid_authority",
            reason: "filename_provider_tag_invalid",
            score: 0,
            margin: 0,
            candidates: []
          }, {
            _source: "filename-idtag",
            _authority: _0x26e324.invalid
          });
        }
        if (_0x26e324.declarations.length) {
          var _0x15165a = null;
          try {
            if (typeof window.pwParse === "function") {
              _0x15165a = window.pwParse(_0x520ad2 || "");
            }
          } catch (_0xbbc37b) {}
          try {
            if (window.PolarisScrapeModel && typeof window.PolarisScrapeModel.mergeParsedEvidence === "function") {
              _0x15165a = window.PolarisScrapeModel.mergeParsedEvidence(_0x520ad2 || "", _0x15165a, null);
            }
          } catch (_0x30276d) {}
          var _0x49823c = _0x442b50.find(function (_0x4a954d) {
            return _0x4a954d && _0x4a954d.path === _0x926678;
          }) || {
            name: _0x520ad2 || "",
            title: _0x520ad2 || "",
            path: _0x926678 || "",
            _parsedSeason: _0x15165a && _0x15165a.season != null ? _0x15165a.season : null,
            _parsedEpisode: _0x15165a && _0x15165a.episode != null ? _0x15165a.episode : null
          };
          var _0x3c289c = _0x49823c._parsedSeason != null || _0x49823c._parsedEpisode != null || _0x49823c._dirSeason != null || _0x49823c._dirEpisode != null || !!_0x49823c._episodeSpec || !!_0x49823c._parsedEpisodeSpec || !!_0x49823c.episodeSpec || !!_0x15165a && (_0x15165a.season != null || _0x15165a.episode != null || !!_0x15165a.isTV);
          var _0x32bcf3 = [];
          var _0x367c75 = [];
          for (var _0x12262e = 0; _0x12262e < _0x26e324.declarations.length; _0x12262e++) {
            var _0x21c721 = _0x26e324.declarations[_0x12262e];
            var _0x564593 = await _0x36c1f4(_0x21c721.kind, _0x21c721.id, _0x3c289c ? "tv" : null, _0x13737c, "filename-" + _0x21c721.kind + "-tag", _0x49823c);
            if (_0x1528a0(_0x564593)) {
              _0x32bcf3.push(_0x564593);
            } else if (_0x16e476(_0x564593)) {
              _0x367c75.push(_0x564593);
            }
          }
          if (_0x367c75.length) {
            return _0x5dff0c(_0x367c75) || _0x367c75[0];
          }
          if (!_0x32bcf3.length) {
            return _0x2414ce({
              status: "invalid_authority",
              reason: "filename_provider_unresolved",
              score: 0,
              candidates: []
            }, {
              _source: "filename-idtag",
              _authority: _0x26e324.declarations
            });
          }
          var _0x4a1f82 = _0x32bcf3.map(function (_0x5bb3d9) {
            return String(_0x5bb3d9.type) + ":" + String(_0x5bb3d9.id);
          });
          if (_0x4a1f82.some(function (_0x1f6a12) {
            return _0x1f6a12 !== _0x4a1f82[0];
          })) {
            return _0x2414ce({
              status: "invalid_authority",
              reason: "filename_cross_provider_conflict",
              score: 0,
              margin: 0,
              candidates: _0x32bcf3.map(function (_0x120a9d) {
                return {
                  id: _0x120a9d.id,
                  type: _0x120a9d.type,
                  title: _0x120a9d.title,
                  year: _0x120a9d.year,
                  score: 1,
                  family: _0x120a9d._source || "filename-idtag"
                };
              })
            }, {
              _source: "filename-idtag",
              _authority: _0x26e324.declarations
            });
          }
          var _0x32a6a8 = _0x32bcf3[0];
          console.log("[CloudBrowser] ✓ 文件名 provider 标签验证命中:", _0x520ad2, "→ TMDB", _0x32a6a8.id);
          return _0x24fa85(_0x32a6a8, {
            status: "accepted",
            reason: _0x32bcf3.length > 1 ? "filename_provider_consensus" : "filename_provider_verified",
            score: 1,
            margin: 1,
            candidates: _0x32bcf3.map(function (_0x381af2) {
              return {
                id: _0x381af2.id,
                type: _0x381af2.type,
                title: _0x381af2.title,
                year: _0x381af2.year,
                score: 1,
                family: _0x381af2._source || "filename-idtag"
              };
            })
          });
        }
      }
    } catch (_0x373e7d) {
      return _0x2414ce({
        status: "transient_fail",
        reason: "filename_authority_resolution_error",
        score: 0,
        candidates: []
      }, {
        _source: "filename-idtag",
        _error: _0x373e7d && _0x373e7d.message || String(_0x373e7d)
      });
    }
    try {
      if (window.cb_polaris && window.cb_polaris.ui && typeof window.cb_polaris.ui.lookupCorrectionByMeta === "function" && window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.userCorrections && window.PLAYER_CONFIG.scraping.userCorrections.enabled === true) {
        var _0x2843cc = await window.cb_polaris.ui.lookupCorrectionByMeta({
          filename: _0x520ad2 || "",
          path: _0x926678 || ""
        });
        if (_0x2843cc && _0x2843cc.tmdbId && _0x2843cc.type) {
          var _0x4cb17a = _0x442b50.find(function (_0x91f4a3) {
            return _0x91f4a3 && _0x91f4a3.path === _0x926678;
          }) || null;
          var _0x15d3a7 = await _0x36c1f4("tmdb", _0x2843cc.tmdbId, _0x2843cc.type, _0x13737c, "user-correction", _0x4cb17a);
          if (_0x1528a0(_0x15d3a7)) {
            return _0x15d3a7;
          }
          if (_0x16e476(_0x15d3a7)) {
            return _0x15d3a7;
          }
        }
      }
    } catch (_0x49ff84) {
      return _0x2414ce({
        status: "transient_fail",
        reason: "user_correction_resolution_error",
        score: 0,
        candidates: []
      }, {
        _source: "user-correction",
        _error: _0x49ff84 && _0x49ff84.message || String(_0x49ff84)
      });
    }
    try {
      var _0x274017 = window.cb_polaris && window.cb_polaris.scoring && window.cb_polaris.scoring._tmdbAnchors || [];
      if (_0x274017.length && window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.wordsMatcher && window.PLAYER_CONFIG.scraping.wordsMatcher.enabled === true) {
        var _0x1b59aa = [];
        for (var _0x4bde41 = 0; _0x4bde41 < _0x274017.length && _0x1b59aa.length < 3; _0x4bde41++) {
          var _0x35ba9c = _0x274017[_0x4bde41];
          if (!_0x35ba9c || !_0x35ba9c.pattern || !_0x35ba9c.tmdbId) {
            continue;
          }
          if (String(_0x520ad2 || "").indexOf(_0x35ba9c.pattern) >= 0 || String(_0x926678 || "").indexOf(_0x35ba9c.pattern) >= 0) {
            _0x1b59aa.push(_0x35ba9c);
          }
        }
        if (_0x1b59aa.length) {
          var _0x4c122f = _0x442b50.find(function (_0x32577d) {
            return _0x32577d && _0x32577d.path === _0x926678;
          }) || null;
          var _0x53c492 = [];
          for (var _0xd8c3ed = 0; _0xd8c3ed < _0x1b59aa.length; _0xd8c3ed++) {
            var _0x239ffa = await _0x36c1f4("tmdb", _0x1b59aa[_0xd8c3ed].tmdbId, _0x177080.normalizeType(_0x1b59aa[_0xd8c3ed].type), _0x13737c, "words-anchor", _0x4c122f);
            if (_0x1528a0(_0x239ffa)) {
              _0x53c492.push(_0x239ffa);
            } else if (_0x16e476(_0x239ffa)) {
              return _0x239ffa;
            }
          }
          if (_0x53c492.length) {
            var _0x1f42dc = _0x53c492.map(function (_0x11a277) {
              return String(_0x11a277.type) + ":" + String(_0x11a277.id);
            });
            if (_0x1f42dc.some(function (_0x24c837) {
              return _0x24c837 !== _0x1f42dc[0];
            })) {
              return _0x2414ce({
                status: "invalid_authority",
                reason: "words_anchor_conflict",
                score: 0,
                margin: 0,
                candidates: _0x53c492.map(function (_0x43020d) {
                  return {
                    id: _0x43020d.id,
                    type: _0x43020d.type,
                    title: _0x43020d.title,
                    year: _0x43020d.year,
                    score: 1,
                    family: "words-anchor"
                  };
                })
              }, {
                _source: "words-anchor"
              });
            }
            console.log("[CloudBrowser] ✓ 识别词 TMDB 锚定命中:", _0x1b59aa[0].pattern, "→", _0x53c492[0].id);
            return _0x53c492[0];
          }
        }
      }
    } catch (_0xf01537) {
      console.warn("[CloudBrowser] 识别词锚定解析异常(忽略):", _0xf01537 && _0xf01537.message || _0xf01537);
    }
    const _0x5e95f2 = await _0xb98169(_0x520ad2, _0x926678, _0x13737c, _0x278363);
    if (_0x1528a0(_0x5e95f2)) {
      return _0x5e95f2;
    }
    if (_0x16e476(_0x5e95f2)) {
      return _0x5e95f2;
    }
    if (_0x5e95f2 && _0x5e95f2._nfoEvidence) {
      _0xd3be11 = _0x5e95f2._nfoOutcome || null;
    }
    try {
      const _0x3022fa = await _0x46dd5c(_0x520ad2, _0x926678, _0x13737c, _0x278363);
      if (_0x415fcd(_0x3022fa, 0.94)) {
        return _0x3022fa;
      }
      if (_0x16e476(_0x3022fa)) {
        if (_0x3022fa._decisionStatus === "transient_fail" && _0x3022fa._optionalTransportFailure === true) {
          _0x8ca7ca = _0x3022fa;
        } else {
          return _0x3022fa;
        }
      }
    } catch (_0x3b528d) {
      _0x8ca7ca = _0x2414ce({
        status: "transient_fail",
        reason: "opensubtitles_transport_error",
        score: 0,
        candidates: []
      }, {
        _source: "opensubtitles-hash",
        _optionalTransportFailure: true,
        _error: _0x3b528d && _0x3b528d.message || String(_0x3b528d)
      });
    }
    if (!_0x5d0487) {
      try {
        const _0x55ffe3 = await _0xd2db79(_0x520ad2, _0x926678, _0x13737c, _0x278363);
        if (_0x415fcd(_0x55ffe3, 0.9)) {
          return _0x55ffe3;
        }
      } catch (_0x587976) {}
    }
    let _0xbb7df = null;
    let _0x2b210c = _0x520ad2;
    try {
      if (typeof window.pwNormalizeScrapeFilename === "function") {
        _0x2b210c = window.pwNormalizeScrapeFilename(_0x520ad2);
      }
    } catch (_0x3df6cd) {
      _0x2b210c = _0x520ad2;
    }
    try {
      if (window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.anitomy && window.PLAYER_CONFIG.scraping.anitomy.enabled === true && window.cb_polaris && window.cb_polaris.sources && typeof window.cb_polaris.sources.routeFilename === "function") {
        _0xbb7df = await window.cb_polaris.sources.routeFilename(_0x2b210c, _0x926678);
        if (_0xbb7df) {
          console.log("[CloudBrowser] ✓ Anitomy 命中:", _0xbb7df.title, "/ S" + _0xbb7df.season + "E" + _0xbb7df.episode);
        }
      }
    } catch (_0x344d5f) {
      console.warn("[CloudBrowser] Anitomy 异常,fall through 到 pwParse:", _0x344d5f && _0x344d5f.message || _0x344d5f);
      _0xbb7df = null;
    }
    const _0x22960f = window.pwParse(_0x520ad2);
    let _0x28c67e = _0x22960f;
    try {
      if (window.PolarisScrapeModel && typeof window.PolarisScrapeModel.mergeParsedEvidence === "function") {
        _0x28c67e = window.PolarisScrapeModel.mergeParsedEvidence(_0x2b210c, _0x22960f, _0xbb7df);
      } else if (_0xbb7df) {
        _0x28c67e = Object.assign({}, _0x22960f || {}, _0xbb7df);
      }
    } catch (_0x4ef6d3) {
      _0x28c67e = _0x22960f || _0xbb7df;
    }
    const _0x24c634 = _0x47d220(_0x926678);
    let _0xb7176a = _0x5d0487 ? null : _0x24c634.seriesFolderName || _0x546d1f(_0x926678);
    try {
      if (_0xb7176a && window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.wordsMatcher && window.PLAYER_CONFIG.scraping.wordsMatcher.enabled === true && window.cb_polaris && window.cb_polaris.scoring && typeof window.cb_polaris.scoring.stripNoiseBrackets === "function") {
        const _0x4252e0 = window.cb_polaris.scoring.stripNoiseBrackets(_0xb7176a);
        if (_0x4252e0 && typeof _0x4252e0 === "string" && _0x4252e0.trim().length >= 2 && _0x4252e0 !== _0xb7176a) {
          console.log("[CloudBrowser] ✓ Polaris 父文件夹清洁:", _0xb7176a, "→", _0x4252e0.trim());
          _0xb7176a = _0x4252e0.trim();
        }
      }
    } catch (_0x52a8bd) {
      console.warn("[CloudBrowser] Polaris 父文件夹清洁异常,fall through:", _0x52a8bd && _0x52a8bd.message || _0x52a8bd);
    }
    try {
      if (_0xb7176a && typeof _0xb7176a === "string") {
        const _0x2526d6 = _0xb7176a.replace(/^\s*[\[【(（]\s*(韩剧|美剧|日剧|国剧|英剧|泰剧|台剧|港剧|陆剧|华语|电视剧|动漫|动画|番剧|综艺|纪录片)\s*[\]】)）]\s*/i, "").trim();
        if (_0x2526d6 && _0x2526d6.length >= 2 && _0x2526d6 !== _0xb7176a) {
          _0xb7176a = _0x2526d6;
        }
      }
    } catch (_0x1c1165) {}
    const _0x594869 = _0xb7176a ? window.pwParse(_0xb7176a) : null;
    const _0x15eac5 = _0xb7176a ? _0x102a38(_0xb7176a) : false;
    const _0xfc4c41 = _0xb7176a ? _0x33e15f(_0xb7176a) : null;
    const _0xb504db = _0xb7176a ? _0x392c4d(_0xb7176a) : false;
    const _0x1921b6 = [];
    let _0x146632 = null;
    try {
      if (!_0x5d0487 && _0x442b50.length >= 3) {
        var _0x1da025 = null;
        for (var _0x13a6b6 = 0; _0x13a6b6 < _0x442b50.length; _0x13a6b6++) {
          if (_0x442b50[_0x13a6b6] && _0x442b50[_0x13a6b6].path === _0x926678) {
            _0x1da025 = _0x442b50[_0x13a6b6];
            break;
          }
        }
        if (_0x1da025 && _0x1da025._polarisAnomaly === true && typeof _0x1da025._polarisMajorityTitle === "string" && _0x1da025._polarisMajorityTitle.length >= 2) {
          _0x146632 = _0x1da025._polarisMajorityTitle;
          console.log("[CloudBrowser] Polaris neighbor: anomaly -> majority", _0x146632);
        }
      }
    } catch (_0x560d6a) {}
    var _0xc6d536 = null;
    var _0x1a2460 = !!_0x24c634 && (_0x24c634.seasonNumberFromPath != null || !!_0x24c634.seasonFolderName) || !!_0x594869 && !!_0x594869.isTV || _0xfc4c41 != null || !!_0xb504db;
    if (_0x28c67e.episode == null && _0x520ad2 && (_0x594869 && _0x594869.isTV || _0x1a2460)) {
      var _0x367eae = _0x520ad2.replace(/^.*[\\\/]/, "").replace(window.__PW_VIDEO_EXT_RE || /\.(mp4|mkv|avi|mov|webm|flv|wmv|m4v|ts|m2ts|rmvb|iso)$/i, "").trim();
      var _0x54f3e3 = _0x367eae.match(/^0*(\d{1,3})$/);
      if (!_0x54f3e3) {
        _0x54f3e3 = _0x367eae.match(/^0*(\d{1,3})[.\s_-]+(?!\d)\S/);
      }
      if (_0x54f3e3) {
        var _0x5dc3c5 = parseInt(_0x54f3e3[1], 10);
        if (_0x5dc3c5 >= 1 && _0x5dc3c5 <= 999) {
          _0xc6d536 = _0x5dc3c5;
        }
      }
    }
    let _0x3891ca = _0x28c67e.episode ?? _0xc6d536;
    const _0x5032c7 = _0x28c67e.season ?? _0x24c634.seasonNumberFromPath ?? (_0x594869 && _0x594869.season != null ? _0x594869.season : _0xfc4c41 ?? null);
    let _0x3ae634 = _0x28c67e && _0x28c67e.episodeSpec ? JSON.parse(JSON.stringify(_0x28c67e.episodeSpec)) : null;
    if (!_0x3ae634 && _0x3891ca != null) {
      const _0x31e8d6 = Array.isArray(_0x28c67e && _0x28c67e.episodeNumbers) && _0x28c67e.episodeNumbers.length ? _0x28c67e.episodeNumbers.map(Number).filter(Number.isFinite) : [Number(_0x3891ca)];
      _0x3ae634 = {
        schemaVersion: 2,
        kind: "episode",
        orderMode: _0x5032c7 != null ? "aired" : "unknown",
        season: _0x5032c7 != null ? Number(_0x5032c7) : null,
        seasonEnd: _0x5032c7 != null ? Number(_0x5032c7) : null,
        episodes: _0x31e8d6,
        entries: _0x31e8d6.map(function (_0x20e8f6) {
          return {
            season: _0x5032c7 != null ? Number(_0x5032c7) : null,
            episode: _0x20e8f6
          };
        }),
        ranges: [],
        airDate: null,
        isMulti: _0x31e8d6.length > 1,
        isSpecial: Number(_0x5032c7) === 0,
        confidence: _0xc6d536 != null ? 0.72 : 0.82,
        evidence: [{
          source: _0xc6d536 != null ? "numeric-file-in-tv-folder" : "legacy-parser",
          rule: "episode_context"
        }]
      };
    } else if (_0x3ae634 && _0x3ae634.orderMode === "unknown" && _0x5032c7 != null) {
      _0x3ae634.orderMode = "aired";
      _0x3ae634.season = Number(_0x5032c7);
      _0x3ae634.seasonEnd = Number(_0x5032c7);
      (_0x3ae634.entries || []).forEach(function (_0x21cc9b) {
        _0x21cc9b.season = Number(_0x5032c7);
      });
      _0x3ae634.evidence = (_0x3ae634.evidence || []).concat([{
        source: "season-directory",
        rule: "explicit_season_context",
        value: Number(_0x5032c7),
        confidence: 0.94
      }]);
    }
    try {
      const _0x463ee6 = window.cb_polaris && window.cb_polaris.scoring && window.cb_polaris.scoring._offsetRules || [];
      if (_0x463ee6.length && _0x3891ca != null && window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.wordsMatcher && window.PLAYER_CONFIG.scraping.wordsMatcher.enabled === true) {
        const _0x35b377 = String(_0x520ad2 || "");
        for (let _0x2032cd = 0; _0x2032cd < _0x463ee6.length; _0x2032cd++) {
          const _0x3f5333 = _0x463ee6[_0x2032cd];
          if (!_0x3f5333 || typeof _0x3f5333.calc !== "function") {
            continue;
          }
          if (_0x3f5333.before && _0x35b377.indexOf(_0x3f5333.before) < 0) {
            continue;
          }
          if (_0x3f5333.after && _0x35b377.indexOf(_0x3f5333.after) < 0) {
            continue;
          }
          const _0x54112e = function (_0x2249d1) {
            const _0x348d7d = Number(_0x3f5333.calc(Number(_0x2249d1)));
            if (Number.isInteger(_0x348d7d) && _0x348d7d >= 0 && _0x348d7d <= 9999) {
              return _0x348d7d;
            } else {
              return null;
            }
          };
          const _0x162639 = _0x54112e(_0x3891ca);
          if (_0x162639 == null) {
            break;
          }
          let _0x3a33c4 = null;
          if (_0x3ae634) {
            _0x3a33c4 = JSON.parse(JSON.stringify(_0x3ae634));
            let _0x4a270c = true;
            _0x3a33c4.episodes = (_0x3a33c4.episodes || []).map(function (_0x557074) {
              const _0x1dfa39 = _0x54112e(_0x557074);
              if (_0x1dfa39 == null) {
                _0x4a270c = false;
              }
              return _0x1dfa39;
            });
            (_0x3a33c4.entries || []).forEach(function (_0x30d0e0) {
              const _0x1e2159 = _0x54112e(_0x30d0e0.episode);
              if (_0x1e2159 == null) {
                _0x4a270c = false;
              } else {
                _0x30d0e0.episode = _0x1e2159;
              }
            });
            (_0x3a33c4.ranges || []).forEach(function (_0x3c0d81) {
              const _0xe43296 = _0x54112e(_0x3c0d81.episodeStart);
              const _0x5be1a1 = _0x54112e(_0x3c0d81.episodeEnd);
              if (_0xe43296 == null || _0x5be1a1 == null) {
                _0x4a270c = false;
              } else {
                _0x3c0d81.episodeStart = _0xe43296;
                _0x3c0d81.episodeEnd = _0x5be1a1;
              }
            });
            if (!_0x4a270c) {
              break;
            }
          }
          console.log("[CloudBrowser] ✓ 识别词集偏移:", _0x3891ca, "→", _0x162639);
          _0x3891ca = _0x162639;
          if (_0x3a33c4) {
            _0x3ae634 = _0x3a33c4;
          }
          break;
        }
      }
    } catch (_0x28645c) {}
    const _0x3ad6d3 = !!_0x28c67e && !!_0x28c67e.isTV || !!_0x594869 && !!_0x594869.isTV || !!_0x1a2460 || _0x3891ca != null;
    const _0x4878c6 = !!_0x28c67e && _0x28c67e.episode != null || _0xc6d536 != null || !!_0x24c634 && (_0x24c634.seasonNumberFromPath != null || !!_0x24c634.seasonFolderName) || _0xfc4c41 != null || !!_0xb504db;
    var _0x3d4205 = null;
    if (_0x146632) {
      var _0x24186f = _0x28c67e && _0x28c67e.title ? String(_0x28c67e.title).trim() : "";
      var _0x2f49e3 = _0x28c67e && _0x28c67e.titleEn ? String(_0x28c67e.titleEn).trim() : "";
      var _0x3d57d9 = /^0*\d{1,3}$/.test(_0x24186f);
      var _0x27f5af = /^第\s*[一二两三四五六七八九十〇零\d]{1,4}\s*[集话話期回]$/.test(_0x24186f);
      var _0x20519e = !!(_0x24186f.length >= 2) && !_0x3d57d9 && !_0x27f5af || !!(_0x2f49e3.length >= 2) && !/^0*\d{1,3}$/.test(_0x2f49e3);
      var _0x4d40fd = 0;
      try {
        _0x4d40fd = Number(_0x1da025 && _0x1da025._polarisMajorityRatio) || 0;
      } catch (_0x273642) {
        _0x4d40fd = 0;
      }
      if (!_0x20519e || _0x4d40fd >= 0.8) {
        _0x3d4205 = {
          title: _0x146632,
          year: _0x594869 && _0x594869.year || null,
          isTV: true,
          source: "neighbor_majority",
          season: _0x5032c7,
          episode: _0x3891ca
        };
      } else {
        console.log("[CloudBrowser] [scrapefix2-⑤] 跳过邻居 majority 注入(自身标题可用且占比 " + _0x4d40fd.toFixed(2) + " < 0.8):", _0x146632);
      }
    }
    try {
      var _0xeaee5 = [_0xb7176a, _0x520ad2].filter(Boolean);
      for (var _0xde9ec4 = 0; _0xde9ec4 < _0xeaee5.length; _0xde9ec4++) {
        var _0x4ad4fa = _0xeaee5[_0xde9ec4].match(/[\uac00-\ud7af]{2,}/g);
        if (_0x4ad4fa) {
          for (var _0x2861e9 = 0; _0x2861e9 < _0x4ad4fa.length && _0x2861e9 < 2; _0x2861e9++) {
            if (_0x4ad4fa[_0x2861e9].length >= 2 && !_0x1921b6.some(function (_0xb78dd) {
              return _0xb78dd.title === _0x4ad4fa[_0x2861e9];
            })) {
              _0x1921b6.push({
                title: _0x4ad4fa[_0x2861e9],
                year: _0x594869 && _0x594869.year || null,
                isTV: _0x3ad6d3,
                source: "folder_kr",
                season: _0x5032c7,
                episode: _0x3891ca
              });
            }
          }
        }
        var _0x24cf11 = _0xeaee5[_0xde9ec4].match(/[\u3040-\u30ff\u3400-\u4dbf]{2,}/g);
        if (_0x24cf11) {
          for (var _0xc22324 = 0; _0xc22324 < _0x24cf11.length && _0xc22324 < 2; _0xc22324++) {
            if (_0x24cf11[_0xc22324].length >= 2 && !_0x1921b6.some(function (_0x366a69) {
              return _0x366a69.title === _0x24cf11[_0xc22324];
            })) {
              _0x1921b6.push({
                title: _0x24cf11[_0xc22324],
                year: _0x594869 && _0x594869.year || null,
                isTV: _0x3ad6d3,
                source: "folder_jp",
                season: _0x5032c7,
                episode: _0x3891ca
              });
            }
          }
        }
      }
    } catch (_0x48cb62) {}
    try {
      if (_0xb7176a && typeof _0xb7176a === "string" && _0xb7176a.length >= 2) {
        var _0x15b602 = _0xb7176a;
        if (window.cb_polaris && window.cb_polaris.scoring && typeof window.cb_polaris.scoring.stripNoiseBrackets === "function") {
          _0x15b602 = window.cb_polaris.scoring.stripNoiseBrackets(_0xb7176a).trim();
        }
        _0x15b602 = _0x15b602.replace(window.__PW_VIDEO_EXT_RE || /\.(mp4|mkv|avi|mov|ts|m2ts|rmvb|iso)$/i, "").replace(/[\[\]【】()（）]/g, " ").replace(/\s+/g, " ").trim();
        if (_0x15b602.length >= 2 && !_0x1921b6.some(function (_0x308845) {
          return _0x308845.title === _0x15b602;
        })) {
          _0x1921b6.push({
            title: _0x15b602,
            year: _0x594869 && _0x594869.year || null,
            isTV: _0x3ad6d3,
            source: "folder_fulltext",
            season: _0x5032c7,
            episode: _0x3891ca
          });
        }
      }
    } catch (_0x12c72d) {}
    if (_0x594869 && _0x594869.title && _0x594869.title.length >= 2) {
      _0x1921b6.push({
        title: _0x594869.title,
        year: _0x594869.year,
        isTV: _0x3ad6d3,
        source: "folder_cn",
        season: _0x5032c7,
        episode: _0x3891ca
      });
    }
    if (_0x594869 && _0x594869.titleEn && _0x594869.titleEn.length >= 2) {
      _0x1921b6.push({
        title: _0x594869.titleEn,
        year: _0x594869.year,
        isTV: _0x3ad6d3,
        source: "folder_en",
        season: _0x5032c7,
        episode: _0x3891ca
      });
    }
    if (_0xb7176a) {
      const _0x3b3bd1 = _0x3931ac(_0xb7176a);
      if (_0x3b3bd1 && _0x3b3bd1.length >= 2 && !_0x1921b6.some(_0x4b7b9d => _0x4b7b9d.title === _0x3b3bd1)) {
        _0x1921b6.push({
          title: _0x3b3bd1,
          year: _0x594869 && _0x594869.year,
          isTV: _0x3ad6d3,
          source: "folder_cn_extract",
          season: _0x5032c7,
          episode: _0x3891ca
        });
      }
    }
    const _0x308463 = _0x28c67e.title && /^0*\d{1,3}$/.test(String(_0x28c67e.title).trim());
    const _0x5d08d0 = _0x28c67e.title && /^第\s*[一二两三四五六七八九十〇零\d]{1,4}\s*[集话話期回]$/.test(String(_0x28c67e.title).trim());
    const _0x133e23 = _0x308463 || _0x5d08d0;
    if (_0x28c67e.title && _0x28c67e.title.length >= 2 && !_0x133e23) {
      _0x1921b6.push({
        title: _0x28c67e.title,
        year: _0x28c67e.year,
        isTV: _0x28c67e.isTV || _0x3ad6d3,
        source: "file_cn",
        season: _0x5032c7,
        episode: _0x3891ca
      });
    }
    const _0x5815c9 = _0x28c67e.titleEn && /^0*\d{1,3}$/.test(String(_0x28c67e.titleEn).trim());
    if (_0x28c67e.titleEn && _0x28c67e.titleEn.length >= 2 && !_0x5815c9) {
      _0x1921b6.push({
        title: _0x28c67e.titleEn,
        year: _0x28c67e.year,
        isTV: _0x28c67e.isTV || _0x3ad6d3,
        source: "file_en",
        season: _0x5032c7,
        episode: _0x3891ca
      });
    }
    try {
      if (_0x28c67e && Array.isArray(_0x28c67e.titleCandidates)) {
        for (const _0x569963 of _0x28c67e.titleCandidates) {
          if (!_0x569963 || _0x569963.source !== "anitomy") {
            continue;
          }
          const _0x35e8f3 = String(_0x569963.value || "").trim();
          if (_0x35e8f3.length >= 2 && !/^0*\d{1,3}$/.test(_0x35e8f3) && !_0x1921b6.some(function (_0x3cb8e2) {
            return _0x3cb8e2.title === _0x35e8f3;
          })) {
            _0x1921b6.push({
              title: _0x35e8f3,
              year: _0x28c67e.year,
              isTV: _0x28c67e.isTV || _0x3ad6d3,
              source: "file_anitomy",
              season: _0x5032c7,
              episode: _0x3891ca
            });
          }
        }
      }
    } catch (_0x4dc935) {}
    try {
      if (_0x594869 && _0x594869.title && _0x5032c7 != null && _0x5032c7 > 1) {
        var _0x4ace7f = ["第二季", "第三季", "第四季", "第五季", "第六季", "第七季", "第八季", "第九季", "第十季"];
        var _0x3ea981 = _0x5032c7 >= 2 && _0x5032c7 <= 10 ? _0x4ace7f[_0x5032c7 - 2] : "第" + _0x5032c7 + "季";
        var _0x20256d = _0x594869.title + " " + _0x3ea981;
        if (!_0x1921b6.some(function (_0x490b30) {
          return _0x490b30.title === _0x20256d;
        })) {
          _0x1921b6.push({
            title: _0x20256d,
            year: _0x594869.year,
            isTV: true,
            source: "folder_season_combo",
            season: _0x5032c7,
            episode: _0x3891ca
          });
        }
        var _0x11587e = _0x594869.title + " S" + (_0x5032c7 < 10 ? "0" : "") + _0x5032c7;
        if (!_0x1921b6.some(function (_0x1af9be) {
          return _0x1af9be.title === _0x11587e;
        })) {
          _0x1921b6.push({
            title: _0x11587e,
            year: _0x594869.year,
            isTV: true,
            source: "folder_season_combo_s",
            season: _0x5032c7,
            episode: _0x3891ca
          });
        }
      }
    } catch (_0x60c520) {}
    const _0x51401f = [_0xb7176a, _0x520ad2].filter(Boolean);
    for (const _0x10a8e2 of _0x51401f) {
      const _0x4049aa = _0x10a8e2.match(/([\u4e00-\u9fff]{2,})(\d{1,2})(?!\d)/) || _0x10a8e2.match(/([\u4e00-\u9fff]{2,})(第[一二三四五六七八九十\d]+[季部])/);
      if (_0x4049aa) {
        const _0x531082 = _0x4049aa[1] + _0x4049aa[2];
        const _0x1c156e = _0x4049aa[1];
        if (!_0x1921b6.some(_0x1b8673 => _0x1b8673.title === _0x531082) && _0x1921b6.some(_0x5f301a => _0x5f301a.title === _0x1c156e)) {
          const _0x39bdad = _0x1921b6.find(_0x4e230a => _0x4e230a.title === _0x1c156e);
          _0x1921b6.push({
            title: _0x531082,
            year: _0x39bdad ? _0x39bdad.year : null,
            isTV: _0x3ad6d3,
            source: "sequel_variant",
            season: _0x5032c7,
            episode: _0x3891ca
          });
        }
      }
    }
    const _0x136fb7 = /[：:—\-–·]/;
    const _0x1b1e42 = _0x1921b6.map(_0x490eb4 => _0x490eb4.title);
    for (const _0xc08338 of [..._0x1921b6]) {
      if (_0xc08338.title && _0x136fb7.test(_0xc08338.title)) {
        const _0x21b7cd = _0xc08338.title.split(_0x136fb7)[0].trim();
        if (_0x21b7cd.length >= 2 && !_0x1b1e42.includes(_0x21b7cd)) {
          _0x1921b6.push({
            title: _0x21b7cd,
            year: _0xc08338.year,
            isTV: _0xc08338.isTV,
            source: "subtitle_stripped",
            season: _0x5032c7,
            episode: _0x3891ca
          });
          _0x1b1e42.push(_0x21b7cd);
        }
      }
    }
    if (_0x3d4205 && !_0x1921b6.some(function (_0x436e7a) {
      return _0x436e7a && _0x436e7a.title === _0x3d4205.title;
    })) {
      _0x1921b6.push(_0x3d4205);
    }
    _0x1921b6.forEach(function (_0x2512dc) {
      if (!_0x2512dc) {
        return;
      }
      _0x2512dc.fileName = _0x520ad2 || "";
      _0x2512dc.filePath = _0x926678 || "";
      if (String(_0x2512dc.source || "").indexOf("folder") === 0) {
        _0x2512dc._folderPlausible = _0x15eac5;
      }
      if (_0x2512dc.isTV && _0x2512dc.strictTV == null) {
        _0x2512dc.strictTV = _0x4878c6;
      }
      if (_0x2512dc.isTV && _0x2512dc.season == null && _0x5032c7 != null) {
        _0x2512dc.season = _0x5032c7;
      }
      if (_0x2512dc.isTV && _0x2512dc.episode == null && _0x3891ca != null) {
        _0x2512dc.episode = _0x3891ca;
      }
      if (_0x2512dc.isTV && !_0x2512dc.episodeSpec && _0x3ae634) {
        _0x2512dc.episodeSpec = JSON.parse(JSON.stringify(_0x3ae634));
      }
      if (_0x2512dc.isTV && _0x2512dc.episodeSpec) {
        _0x2512dc.episodeOrderMode = _0x2512dc.episodeSpec.orderMode || null;
        _0x2512dc.episodeEnd = Array.isArray(_0x2512dc.episodeSpec.episodes) && _0x2512dc.episodeSpec.episodes.length ? _0x2512dc.episodeSpec.episodes[_0x2512dc.episodeSpec.episodes.length - 1] : _0x2512dc.episode;
      }
    });
    try {
      if (_0xd3be11 && _0xd3be11.status === "found") {
        var _0x5ef48a = _0xd3be11.metadata || {};
        var _0x51014d = String(_0x5ef48a.seriesTitle || _0x5ef48a.title || "").trim();
        if (_0x51014d.length >= 2) {
          _0x1921b6.unshift({
            title: _0x51014d,
            year: _0x5ef48a.year || null,
            isTV: _0xd3be11.mediaType === "tv",
            strictTV: _0xd3be11.mediaType === "tv",
            source: "nfo_metadata",
            season: _0x5ef48a.season ?? _0x5032c7,
            episode: _0x5ef48a.episode ?? _0x3891ca,
            episodeSpec: _0x3ae634 ? JSON.parse(JSON.stringify(_0x3ae634)) : null,
            episodeOrderMode: _0x3ae634 && _0x3ae634.orderMode || null,
            _nfoOutcome: _0xd3be11
          });
        }
      }
    } catch (_0x166b02) {}
    const _0x4bbca1 = _0x252b08(_0x1921b6);
    var _0x28eb12 = _0x4bbca1;
    try {
      var _0x2c6d6b = 12;
      var _0x24e15d = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && Number(window.PLAYER_CONFIG.scraping.candidateCap);
      if (_0x24e15d === 0) {
        _0x2c6d6b = 0;
      } else if (_0x24e15d > 0) {
        _0x2c6d6b = _0x24e15d;
      }
      if (_0x2c6d6b > 0 && _0x4bbca1.length > _0x2c6d6b) {
        var _0x5b93d6 = {
          folder: 0,
          file: 0,
          lang: 0,
          other: 0
        };
        var _0x2ba302 = {
          folder: 5,
          file: 4,
          lang: 3,
          other: 4
        };
        _0x28eb12 = [];
        for (var _0x1ccc80 = 0; _0x1ccc80 < _0x4bbca1.length && _0x28eb12.length < _0x2c6d6b; _0x1ccc80++) {
          var _0x3d7288 = _0x4bbca1[_0x1ccc80];
          var _0x123076 = String(_0x3d7288 && _0x3d7288.source || "");
          var _0x500e45 = _0x123076 === "folder_kr" || _0x123076 === "folder_jp" ? "lang" : _0x123076.indexOf("folder") === 0 ? "folder" : _0x123076.indexOf("file_") === 0 ? "file" : "other";
          if (_0x5b93d6[_0x500e45] >= _0x2ba302[_0x500e45]) {
            continue;
          }
          _0x5b93d6[_0x500e45]++;
          _0x28eb12.push(_0x3d7288);
        }
        if (_0x28eb12.length < _0x4bbca1.length) {
          console.log("[CloudBrowser] [scrapeM-C1] 候选截断:", _0x4bbca1.length, "→", _0x28eb12.length);
        }
      }
    } catch (_0x1b9f54) {
      _0x28eb12 = _0x4bbca1;
    }
    const _0xe2ae5c = _0x28eb12;
    console.log("[CloudBrowser] 搜索候选:", _0xe2ae5c.map(_0x3f8a09 => _0x3f8a09.title + "(" + _0x3f8a09.source + ")").join(", "));
    const _0x499d48 = await _0x2c3494(_0xe2ae5c, _0x520ad2, _0x926678, _0x13737c);
    if (_0x415fcd(_0x499d48, 0.9)) {
      return _0x499d48;
    }
    if (_0x16e476(_0x499d48) && String(_0x499d48._source || "").indexOf("anime-map") >= 0) {
      return _0x499d48;
    }
    const _0x103bda = [];
    const _0x345d88 = [];
    const _0x506010 = [];
    const _0x14fdda = 2;
    for (let _0x113ece = 0; _0x113ece < _0xe2ae5c.length; _0x113ece += _0x14fdda) {
      const _0x332e40 = _0xe2ae5c.slice(_0x113ece, _0x113ece + _0x14fdda);
      const _0x3eb57f = await Promise.all(_0x332e40.map(function (_0x194f91) {
        return Promise.resolve(_0x49e30c(_0x194f91, _0x13737c, _0x442b50)).catch(function (_0x53f5f6) {
          return _0x2414ce({
            status: "transient_fail",
            reason: "tmdb_candidate_evaluation_error",
            score: 0,
            candidates: []
          }, {
            _candidateTitle: _0x194f91 && _0x194f91.title,
            _candidateSource: _0x194f91 && _0x194f91.source,
            _source: "tmdb-search",
            _error: _0x53f5f6 && _0x53f5f6.message || String(_0x53f5f6)
          });
        });
      }));
      for (let _0x2c1ccc = 0; _0x2c1ccc < _0x332e40.length; _0x2c1ccc++) {
        const _0x20a46f = _0x3eb57f[_0x2c1ccc];
        if (_0x1528a0(_0x20a46f)) {
          const _0x4eb14a = {
            info: _0x20a46f,
            candidate: _0x332e40[_0x2c1ccc]
          };
          _0x103bda.push(_0x4eb14a);
          _0x506010.push(_0x4eb14a);
        } else if (_0x16e476(_0x20a46f)) {
          _0x345d88.push(_0x20a46f);
          _0x506010.push({
            info: _0x20a46f,
            candidate: _0x332e40[_0x2c1ccc]
          });
        }
      }
    }
    const _0x411c9b = _0x345d88.find(function (_0xe30325) {
      return _0xe30325 && _0xe30325._decisionStatus === "transient_fail";
    });
    if (_0x411c9b) {
      return _0x411c9b;
    }
    if (!_0x103bda.length) {
      for (let _0x10971f = 0; _0x10971f < _0xe2ae5c.length; _0x10971f++) {
        const _0x45c35a = await _0x283145(_0xe2ae5c[_0x10971f], _0x13737c, _0x442b50);
        if (_0x1528a0(_0x45c35a)) {
          const _0x4213ac = {
            info: _0x45c35a,
            candidate: _0xe2ae5c[_0x10971f]
          };
          _0x103bda.push(_0x4213ac);
          _0x506010.push(_0x4213ac);
        } else if (_0x16e476(_0x45c35a)) {
          _0x345d88.push(_0x45c35a);
          _0x506010.push({
            info: _0x45c35a,
            candidate: _0xe2ae5c[_0x10971f]
          });
        }
      }
    }
    try {
      if (!_0x103bda.length && window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.bangumi && window.PLAYER_CONFIG.scraping.bangumi.enabled === true && window.cb_polaris && window.cb_polaris.sources && typeof window.cb_polaris.sources.searchBangumi === "function" && _0x271b57(_0xe2ae5c, _0x520ad2, _0x926678)) {
        const _0x4d0199 = _0x442b50.find(function (_0x1b32c8) {
          return _0x1b32c8 && _0x1b32c8.path === _0x926678;
        }) || null;
        for (let _0x416e92 = 0; _0x416e92 < _0xe2ae5c.length && _0x416e92 < 2; _0x416e92++) {
          const _0x31a8ba = _0xe2ae5c[_0x416e92];
          if (!_0x31a8ba || !_0x31a8ba.title) {
            continue;
          }
          const _0x2c7d2c = await _0x4ae9f4(window.cb_polaris.sources.searchBangumi(_0x31a8ba.title, _0x31a8ba.year || null), 4000, null);
          if (!_0x2c7d2c) {
            continue;
          }
          let _0x3d0cfb = null;
          if (typeof window.cb_polaris.sources.bridgeBangumiToTMDB === "function") {
            _0x3d0cfb = await _0x4ae9f4(window.cb_polaris.sources.bridgeBangumiToTMDB(_0x2c7d2c), 6000, null);
          }
          if (_0x3d0cfb && _0x3d0cfb.id) {
            const _0x133a98 = await _0x36c1f4("tmdb", _0x3d0cfb.id, _0x3d0cfb.type || null, _0x13737c, "bangumi-imdb-bridge", _0x4d0199);
            if (_0x1528a0(_0x133a98)) {
              const _0x4da5ee = {
                info: _0x133a98,
                candidate: _0x31a8ba
              };
              _0x103bda.push(_0x4da5ee);
              _0x506010.push(_0x4da5ee);
              console.log("[CloudBrowser] ✓ Bangumi IMDb 桥命中:", _0x2c7d2c.name_cn || _0x2c7d2c.name, "→ TMDB", _0x133a98.id);
              break;
            }
          }
          const _0x3aa8d8 = [_0x2c7d2c.name_cn, _0x2c7d2c.name].map(function (_0x30c8f3) {
            return String(_0x30c8f3 || "").trim();
          }).filter(function (_0x1f0981, _0x386e2e, _0x44fb00) {
            return _0x1f0981.length >= 2 && _0x44fb00.indexOf(_0x1f0981) === _0x386e2e;
          });
          let _0x5d8539 = false;
          for (const _0x5ad998 of _0x3aa8d8) {
            if (_0xe2ae5c.some(function (_0x52b5bf) {
              return _0x52b5bf && _0x52b5bf.title === _0x5ad998;
            })) {
              continue;
            }
            const _0x332c3e = await _0x49e30c({
              title: _0x5ad998,
              year: (_0x2c7d2c.air_date || "").substring(0, 4) || _0x31a8ba.year || null,
              isTV: true,
              strictTV: _0x31a8ba.strictTV === true,
              source: "bangumi_title",
              season: _0x31a8ba.season ?? _0x5032c7,
              episode: _0x31a8ba.episode ?? _0x3891ca,
              fileName: _0x520ad2 || "",
              filePath: _0x926678 || ""
            }, _0x13737c, _0x442b50);
            if (_0x1528a0(_0x332c3e)) {
              const _0x289861 = {
                info: _0x332c3e,
                candidate: {
                  title: _0x5ad998,
                  source: "bangumi_title",
                  year: _0x31a8ba.year
                }
              };
              _0x103bda.push(_0x289861);
              _0x506010.push(_0x289861);
              _0x5d8539 = true;
            } else if (_0x16e476(_0x332c3e) && _0x332c3e._decisionStatus !== "transient_fail") {
              _0x506010.push({
                info: _0x332c3e,
                candidate: {
                  title: _0x5ad998,
                  source: "bangumi_title",
                  year: _0x31a8ba.year
                }
              });
              _0x5d8539 = true;
            }
          }
          if (_0x5d8539) {
            break;
          }
        }
      }
    } catch (_0x253de8) {
      console.warn("[CloudBrowser] Bangumi 补源异常(忽略):", _0x253de8 && _0x253de8.message || _0x253de8);
    }
    const _0x2ae9e3 = [];
    let _0x383d54 = "";
    let _0x9617fe = null;
    for (let _0xf42181 = 0; _0xf42181 < 2; _0xf42181++) {
      if (_0x506010.length) {
        const _0x5c5103 = [];
        _0x506010.forEach(function (_0x5db398) {
          const _0x266c78 = _0x5db398.info || {};
          const _0x3b0e80 = _0x5db398.candidate || {};
          const _0x582a8a = _0x3b0e80.source || _0x266c78._candidateSource || _0x266c78._source || "search";
          const _0x30ebf8 = Array.isArray(_0x266c78._decisionCandidates) ? _0x266c78._decisionCandidates : [];
          _0x30ebf8.forEach(function (_0xbbeef) {
            if (!_0xbbeef || _0xbbeef.id == null || _0xbbeef.type !== "movie" && _0xbbeef.type !== "tv") {
              return;
            }
            _0x5c5103.push({
              id: _0xbbeef.id,
              type: _0xbbeef.type,
              title: _0xbbeef.title || "",
              year: _0xbbeef.year || "",
              score: Number(_0xbbeef.score || 0),
              family: _0xbbeef.family || _0x112659(_0x582a8a),
              dependencyId: _0xbbeef.dependencyId || _0x423edc(_0x582a8a),
              detail: {
                exactMatch: Number(_0xbbeef.exactMatch || 0),
                yearScore: Number(_0xbbeef.yearScore || 0),
                nameSimilarity: Number(_0xbbeef.nameSimilarity || 0)
              }
            });
          });
          if (_0x1528a0(_0x266c78) && !_0x30ebf8.some(function (_0x3d7032) {
            return Number(_0x3d7032.id) === Number(_0x266c78.id) && String(_0x3d7032.type || "") === String(_0x266c78.type || "");
          })) {
            const _0x183728 = _0x112659(_0x582a8a);
            _0x5c5103.push({
              id: _0x266c78.id,
              type: _0x266c78.type,
              title: _0x266c78.title || "",
              year: _0x266c78.year || "",
              score: Math.max(0, Math.min(1, _0x5293a2(_0x266c78, _0x3b0e80))),
              family: _0x183728,
              dependencyId: _0x183728 === "nfo" ? "nfo-sidecar" : _0x183728 === "douban" ? "title-discovery" : "title:" + String(_0x3b0e80.title || "").toLowerCase().replace(/[\s·：:!?！？、\-_.]+/g, ""),
              detail: {}
            });
          }
        });
        for (let _0x3f9365 = 0; _0x3f9365 < _0x2ae9e3.length; _0x3f9365++) {
          _0x5c5103.push(_0x2ae9e3[_0x3f9365]);
        }
        const _0x2d4b17 = Array.from(new Set(_0x506010.map(function (_0x284bcb) {
          if (_0x284bcb.candidate && _0x284bcb.candidate.year != null) {
            return String(_0x284bcb.candidate.year).trim();
          } else {
            return "";
          }
        }).filter(Boolean)));
        const _0x45ea77 = _0x177080.decideSearch({
          queryYear: _0x2d4b17.length === 1 ? _0x2d4b17[0] : null,
          candidates: _0x5c5103,
          thresholds: _0x16b082()
        });
        if (_0x45ea77.status === "accepted" && _0x45ea77.best) {
          const _0x1cf345 = _0x103bda.find(function (_0x531f3f) {
            return Number(_0x531f3f.info.id) === Number(_0x45ea77.best.id) && String(_0x531f3f.info.type || "") === String(_0x45ea77.best.type || "");
          });
          if (_0x1cf345) {
            const _0x36835f = _0x5536ef(_0x1cf345.info, _0xd3be11);
            _0x36835f._matchScore = Number(_0x45ea77.score || _0x36835f._matchScore || 1);
            _0x36835f._confidence = _0x36835f._matchScore;
            if (_0x383d54 && _0x383d54 === String(_0x45ea77.best.type) + ":" + String(_0x45ea77.best.id)) {
              _0x36835f.matchMode = "ai-arbiter";
              _0x36835f._source = "ai-arbiter";
            }
            return _0x24fa85(_0x36835f, _0x45ea77);
          }
          const _0x4a9d84 = _0x506010.find(function (_0x411a8d) {
            return Array.isArray(_0x411a8d.info && _0x411a8d.info._decisionCandidates) && _0x411a8d.info._decisionCandidates.some(function (_0x38d6c2) {
              return Number(_0x38d6c2.id) === Number(_0x45ea77.best.id) && String(_0x38d6c2.type || "") === String(_0x45ea77.best.type || "");
            });
          });
          if (_0x4a9d84) {
            const _0x27f568 = _0x4a9d84.candidate || {};
            const _0x55b38b = await _0x36c1f4("tmdb", _0x45ea77.best.id, _0x45ea77.best.type, _0x13737c, "global-search-consensus", _0x27f568);
            if (_0x1528a0(_0x55b38b)) {
              await _0x91803c(_0x55b38b, _0x27f568, _0x13737c);
              await _0x2cede9(_0x55b38b, null, _0x27f568);
              const _0x57a7a8 = _0x5536ef(_0x55b38b, _0xd3be11);
              _0x57a7a8._matchScore = Number(_0x45ea77.score || 1);
              _0x57a7a8._confidence = _0x57a7a8._matchScore;
              _0x57a7a8._candidateTitle = _0x27f568.title || "";
              _0x57a7a8._candidateSource = _0x27f568.source || "";
              _0x57a7a8._source = "global-search-consensus";
              if (_0x383d54 && _0x383d54 === String(_0x45ea77.best.type) + ":" + String(_0x45ea77.best.id)) {
                _0x57a7a8.matchMode = "ai-arbiter";
                _0x57a7a8._source = "ai-arbiter";
              }
              return _0x24fa85(_0x57a7a8, _0x45ea77);
            }
            if (_0x16e476(_0x55b38b)) {
              return _0x55b38b;
            }
            return _0x2414ce({
              status: "transient_fail",
              reason: "global_consensus_resolution_missing",
              score: Number(_0x45ea77.score || 0),
              candidates: _0x45ea77.candidates || []
            }, {
              _source: "global-search-consensus"
            });
          }
          return _0x2414ce({
            status: "transient_fail",
            reason: "global_consensus_candidate_missing",
            score: Number(_0x45ea77.score || 0),
            candidates: _0x45ea77.candidates || []
          }, {
            _source: "global-search-consensus"
          });
        }
        if (_0x5c5103.length) {
          if (_0xf42181 === 0) {
            const _0x4dcbc8 = await _0xcad9b8({
              filename: _0x520ad2,
              path: _0x926678,
              folderName: _0xb7176a,
              parsedFile: _0x28c67e,
              effectiveSeason: _0x5032c7,
              effectiveEpisode: _0x3891ca,
              strictTv: _0x4878c6,
              neighborPool: _0x442b50,
              PW_IMG_URL: _0x13737c,
              discoveryRecords: _0x506010,
              acceptedRecords: _0x103bda,
              unresolvedRecords: _0x345d88
            });
            _0x9617fe = _0x4dcbc8 && _0x4dcbc8.verdict || _0x9617fe;
            if (_0x4dcbc8 && _0x4dcbc8.evidence) {
              _0x2ae9e3.push(_0x4dcbc8.evidence);
              _0x383d54 = String(_0x4dcbc8.evidence.type) + ":" + String(_0x4dcbc8.evidence.id);
              continue;
            }
            if (_0x4dcbc8 && _0x4dcbc8.addedRecords) {
              continue;
            }
          }
          return _0x2414ce(_0x45ea77, {
            _source: "global-identity-consensus",
            _nfoOutcome: _0xd3be11 || null,
            _aiVerdict: _0x9617fe
          });
        }
      }
      if (_0xf42181 === 0 && !_0x506010.length) {
        const _0x2c804d = await _0xcad9b8({
          filename: _0x520ad2,
          path: _0x926678,
          folderName: _0xb7176a,
          parsedFile: _0x28c67e,
          effectiveSeason: _0x5032c7,
          effectiveEpisode: _0x3891ca,
          strictTv: _0x4878c6,
          neighborPool: _0x442b50,
          PW_IMG_URL: _0x13737c,
          discoveryRecords: _0x506010,
          acceptedRecords: _0x103bda,
          unresolvedRecords: _0x345d88
        });
        _0x9617fe = _0x2c804d && _0x2c804d.verdict || _0x9617fe;
        if (_0x2c804d && _0x2c804d.addedRecords) {
          continue;
        }
      }
      break;
    }
    if (_0xd3be11) {
      const _0x196e3b = _0xd3be11.status;
      if (_0x196e3b === "network_error" || _0x196e3b === "auth_error" || _0x196e3b === "read_error" || _0x196e3b === "too_large" || _0x196e3b === "decode_error") {
        _0x345d88.push(_0x2414ce({
          status: "transient_fail",
          reason: "nfo_" + _0x196e3b,
          score: 0,
          candidates: []
        }, {
          _source: "nfo-sidecar",
          _nfoOutcome: _0xd3be11
        }));
      } else if (_0x196e3b === "parse_error") {
        _0x345d88.push(_0x2414ce({
          status: "invalid_authority",
          reason: "nfo_parse_error",
          score: 0,
          candidates: []
        }, {
          _source: "nfo-sidecar",
          _nfoOutcome: _0xd3be11
        }));
      }
    }
    if (_0x8ca7ca) {
      _0x345d88.push(_0x8ca7ca);
    }
    const _0x1a90eb = _0x345d88.find(function (_0x2c1b16) {
      return _0x2c1b16 && _0x2c1b16._decisionStatus === "transient_fail";
    });
    if (_0x1a90eb) {
      return _0x1a90eb;
    }
    const _0x14ca0f = _0x5dff0c(_0x345d88);
    if (_0x14ca0f) {
      if (!_0x14ca0f._nfoOutcome && _0xd3be11) {
        _0x14ca0f._nfoOutcome = _0xd3be11;
      }
      return _0x14ca0f;
    }
    console.log("[CloudBrowser] ✗ 所有搜索策略均失败");
    return null;
  }
  async function _0xcad9b8(_0x790342) {
    try {
      if (!_0x1bfcf4()) {
        return null;
      }
      const _0x20b7a2 = window.cb_polaris && window.cb_polaris.scoring;
      if (!_0x20b7a2) {
        return null;
      }
      const _0x9f41b2 = _0x1bf31f();
      const _0x38a7ed = _0x16b082();
      const _0x5f8301 = new Map();
      const _0x494bc3 = [];
      (_0x790342.acceptedRecords || []).forEach(function (_0x43be9c) {
        _0x494bc3.push(_0x43be9c);
      });
      (_0x790342.discoveryRecords || []).forEach(function (_0x341167) {
        _0x494bc3.push(_0x341167);
      });
      _0x494bc3.forEach(function (_0x154ca5) {
        const _0x38176a = _0x154ca5 && _0x154ca5.info && _0x154ca5.info._scoredPool;
        if (!Array.isArray(_0x38176a)) {
          return;
        }
        _0x38176a.forEach(function (_0x213d40) {
          if (!_0x213d40 || _0x213d40.id == null) {
            return;
          }
          const _0x2e4b9f = String(_0x213d40.type) + ":" + String(_0x213d40.id);
          const _0x1a0426 = _0x5f8301.get(_0x2e4b9f);
          if (!_0x1a0426 || Number(_0x213d40.score || 0) > Number(_0x1a0426.score || 0)) {
            _0x5f8301.set(_0x2e4b9f, _0x213d40);
          }
        });
      });
      const _0x3d985c = Array.from(_0x5f8301.values()).sort(function (_0x44e5ed, _0x404679) {
        return Number(_0x404679.score || 0) - Number(_0x44e5ed.score || 0);
      }).slice(0, _0x9f41b2.maxCandidates);
      const _0x2d52f6 = (_0x790342.neighborPool || []).slice(0, 8).map(function (_0x5e43ca) {
        return _0x5e43ca && _0x5e43ca.name || "";
      }).filter(Boolean);
      const _0x1e5d75 = {
        title: _0x790342.parsedFile && _0x790342.parsedFile.title || "",
        titleEn: _0x790342.parsedFile && _0x790342.parsedFile.titleEn || "",
        year: _0x790342.parsedFile && _0x790342.parsedFile.year || null,
        isTV: !!_0x790342.parsedFile && !!_0x790342.parsedFile.isTV || _0x790342.strictTv === true,
        season: _0x790342.effectiveSeason ?? null,
        episode: _0x790342.effectiveEpisode ?? null
      };
      const _0x3db4d6 = {
        filename: _0x790342.filename || "",
        folder: _0x790342.folderName || "",
        siblings: _0x2d52f6,
        parsed: _0x1e5d75,
        pool: _0x3d985c
      };
      const _0x2ac68d = _0x3d985c.length ? typeof _0x20b7a2.aiRerankFile === "function" ? await _0x20b7a2.aiRerankFile(_0x3db4d6) : null : typeof _0x20b7a2.aiSuggestFile === "function" ? await _0x20b7a2.aiSuggestFile(_0x3db4d6) : null;
      if (!_0x2ac68d) {
        return null;
      }
      if (_0x2ac68d.verdict === "select" && _0x2ac68d.selectedId != null) {
        const _0x5ca815 = String(_0x2ac68d.selectedType || "") + ":" + String(_0x2ac68d.selectedId);
        const _0x475255 = _0x5f8301.get(_0x5ca815) || _0x5f8301.get("movie:" + String(_0x2ac68d.selectedId)) || _0x5f8301.get("tv:" + String(_0x2ac68d.selectedId));
        const _0x517600 = Number(_0x2ac68d.confidence || 0);
        if (_0x475255 && _0x517600 >= Number(_0x9f41b2.minConfidence || 0.85) && Number(_0x475255.score || 0) >= Number(_0x38a7ed.reject || 0.4)) {
          const _0x2ff66b = Number(_0x1e5d75.year);
          const _0x2b3839 = Number(_0x475255.year);
          const _0xf4ec99 = Number.isFinite(_0x2ff66b) && _0x2ff66b > 0 && Number.isFinite(_0x2b3839) && _0x2b3839 > 0 && Math.abs(_0x2ff66b - _0x2b3839) > 2;
          const _0xacf8ee = _0x790342.strictTv === true && _0x475255.type === "movie";
          if (!_0xf4ec99 && !_0xacf8ee) {
            let _0x249537 = 0;
            _0x5f8301.forEach(function (_0x1de269) {
              if (Number(_0x1de269.score || 0) > _0x249537) {
                _0x249537 = Number(_0x1de269.score || 0);
              }
            });
            console.log("[CloudBrowser] ✓ AI 仲裁选择:", _0x475255.type + ":" + _0x475255.id, "confidence:", _0x517600, "-", String(_0x2ac68d.reason || "").slice(0, 80));
            return {
              verdict: _0x2ac68d,
              evidence: {
                id: Number(_0x475255.id),
                type: _0x475255.type,
                title: _0x475255.title || "",
                year: _0x475255.year || "",
                score: Math.min(0.95, Math.max(_0x517600, _0x249537 + Number(_0x38a7ed.ambiguityMargin || 0.05))),
                family: "ai",
                dependencyId: "llm-verdict",
                detail: {}
              }
            };
          }
          console.log("[CloudBrowser] AI 仲裁选择被硬冲突否决:", _0x5ca815, _0xf4ec99 ? "year" : "type");
        }
        return {
          verdict: _0x2ac68d
        };
      }
      if (_0x2ac68d.verdict === "suggest" && _0x2ac68d.suggest) {
        const _0x223df3 = _0x2ac68d.suggest;
        const _0x36f6aa = [];
        [_0x223df3.title_zh, _0x223df3.title_original, _0x223df3.title_en].forEach(function (_0x5906a2) {
          const _0x165ba5 = String(_0x5906a2 || "").trim();
          if (_0x165ba5.length >= 2 && _0x36f6aa.indexOf(_0x165ba5) < 0) {
            _0x36f6aa.push(_0x165ba5);
          }
        });
        const _0xec01e6 = _0x223df3.type === "movie" ? "movie" : _0x223df3.type === "tv" ? "tv" : null;
        let _0x5f096b = false;
        for (let _0x1707d8 = 0; _0x1707d8 < _0x36f6aa.length && _0x1707d8 < 3; _0x1707d8++) {
          const _0x577c21 = {
            title: _0x36f6aa[_0x1707d8],
            year: _0x223df3.year != null && /^\d{4}$/.test(String(_0x223df3.year)) ? String(_0x223df3.year) : _0x1e5d75.year || null,
            isTV: _0xec01e6 ? _0xec01e6 === "tv" : _0x1e5d75.isTV,
            strictTV: _0xec01e6 === "tv" ? true : _0x790342.strictTv === true,
            source: "ai_parse",
            season: _0x223df3.season ?? _0x1e5d75.season,
            episode: _0x223df3.episode ?? _0x1e5d75.episode,
            fileName: _0x790342.filename || "",
            filePath: _0x790342.path || ""
          };
          let _0xe92aa9 = null;
          try {
            _0xe92aa9 = await _0x49e30c(_0x577c21, _0x790342.PW_IMG_URL, _0x790342.neighborPool || []);
          } catch (_0x2bb63b) {
            _0xe92aa9 = null;
          }
          if (_0x1528a0(_0xe92aa9)) {
            const _0x147e6b = {
              info: _0xe92aa9,
              candidate: _0x577c21
            };
            _0x790342.acceptedRecords.push(_0x147e6b);
            _0x790342.discoveryRecords.push(_0x147e6b);
            _0x5f096b = true;
          } else if (_0x16e476(_0xe92aa9)) {
            if (_0xe92aa9._decisionStatus !== "transient_fail") {
              _0x790342.discoveryRecords.push({
                info: _0xe92aa9,
                candidate: _0x577c21
              });
              _0x5f096b = true;
            }
          }
        }
        if (_0x5f096b) {
          console.log("[CloudBrowser] ✓ AI 建议标题并入候选池:", _0x36f6aa.join(" / "));
          return {
            verdict: _0x2ac68d,
            addedRecords: true
          };
        }
        return {
          verdict: _0x2ac68d
        };
      }
      return {
        verdict: _0x2ac68d
      };
    } catch (_0x157940) {
      console.warn("[CloudBrowser] AI 仲裁编排异常(忽略, 走本地路径):", _0x157940 && _0x157940.message || _0x157940);
      return null;
    }
  }
  function _0x157624(_0x358743) {
    const _0x3714a4 = String(_0x358743 || "").trim();
    if (/^\d+$/.test(_0x3714a4)) {
      return parseInt(_0x3714a4, 10);
    }
    const _0x4d9b7e = {
      零: 0,
      〇: 0,
      一: 1,
      二: 2,
      两: 2,
      三: 3,
      四: 4,
      五: 5,
      六: 6,
      七: 7,
      八: 8,
      九: 9
    };
    if (_0x3714a4 === "十") {
      return 10;
    }
    const _0x2a806c = _0x3714a4.indexOf("十");
    if (_0x2a806c >= 0) {
      const _0xcb7dd4 = _0x3714a4.slice(0, _0x2a806c);
      const _0x13e71c = _0x3714a4.slice(_0x2a806c + 1);
      const _0x3e5d97 = _0xcb7dd4 ? _0x4d9b7e[_0xcb7dd4] || 0 : 1;
      const _0x34cca8 = _0x13e71c ? _0x4d9b7e[_0x13e71c] || 0 : 0;
      const _0x342900 = _0x3e5d97 * 10 + _0x34cca8;
      if (_0x342900 > 0) {
        return _0x342900;
      } else {
        return null;
      }
    }
    if (_0x3714a4.length === 1 && _0x4d9b7e[_0x3714a4] != null) {
      return _0x4d9b7e[_0x3714a4];
    }
    return null;
  }
  function _0x132ce3(_0x2ef553) {
    const _0x473f0d = String(_0x2ef553 || "").replace(/\{\s*(?:tmdb|imdb|tvdb)(?:id)?\b\s*[-=:]\s*[^}]+\}|\[\s*(?:tmdb|imdb|tvdb)(?:id)?\b\s*[-=:]\s*[^\]]+\]|\(\s*(?:tmdb|imdb|tvdb)(?:id)?\b\s*[-=:]\s*[^)]+\)/gi, " ").trim();
    if (!_0x473f0d) {
      return null;
    }
    let _0x33cb21 = _0x473f0d.match(/^(?:s|season|series)[\s._-]*(\d{1,2})$/i);
    if (_0x33cb21) {
      return parseInt(_0x33cb21[1], 10);
    }
    _0x33cb21 = _0x473f0d.match(/^第\s*([一二两三四五六七八九十〇零\d]{1,3})\s*季$/);
    if (_0x33cb21) {
      return _0x157624(_0x33cb21[1]);
    }
    _0x33cb21 = _0x473f0d.match(/^([一二两三四五六七八九十〇零\d]{1,3})\s*(?:季|st season|nd season|rd season|th season)$/i);
    if (_0x33cb21) {
      return _0x157624(_0x33cb21[1]);
    }
    _0x33cb21 = _0x473f0d.match(/^(?:season|s)\s*(\d{1,2})(?:\s*[-_].*)?$/i);
    if (_0x33cb21) {
      return parseInt(_0x33cb21[1], 10);
    }
    return null;
  }
  function _0x33e15f(_0x2b2e18) {
    const _0x579272 = String(_0x2b2e18 || "").trim();
    if (!_0x579272) {
      return null;
    }
    let _0xc959b6 = _0x579272.match(/第\s*([一二两三四五六七八九十〇零\d]{1,3})\s*季/);
    if (_0xc959b6) {
      return _0x157624(_0xc959b6[1]);
    }
    _0xc959b6 = _0x579272.match(/(?:^|[^A-Za-z0-9])(?:s|season|series)[\s._-]*(\d{1,2})(?=$|[^A-Za-z0-9])/i);
    if (_0xc959b6) {
      return parseInt(_0xc959b6[1], 10);
    }
    return null;
  }
  function _0x392c4d(_0x4410ad) {
    const _0x29ee3d = String(_0x4410ad || "").trim();
    if (!_0x29ee3d) {
      return false;
    }
    let _0x330514 = _0x29ee3d.match(/(?:全|共)\s*([一二两三四五六七八九十〇零\d]{1,4})\s*[集话話期回]/);
    if (!_0x330514) {
      return false;
    }
    const _0x507b5b = _0x157624(_0x330514[1]);
    return _0x507b5b != null && _0x507b5b >= 2 && _0x507b5b <= 9999;
  }
  function _0x47d220(_0x202916) {
    const _0x2744f0 = {
      parentFolderName: null,
      seriesFolderName: null,
      seasonFolderName: null,
      seasonNumberFromPath: null,
      folderCandidates: []
    };
    if (!_0x202916) {
      return _0x2744f0;
    }
    const _0xfbed42 = String(_0x202916).replace(/[\\\/]+$/, "");
    const _0x330969 = _0xfbed42.split(/[\\\/]/).filter(function (_0x4436b0) {
      return _0x4436b0;
    });
    const _0x3d5e2f = ["bdmv", "stream", "video_ts", "backup", "extras", "subs", "subtitles", "certificate", "bonus", "featurettes", "samples", "sample"];
    for (let _0xc66c38 = _0x330969.length - 2; _0xc66c38 >= 0; _0xc66c38--) {
      const _0x558e54 = _0x330969[_0xc66c38];
      const _0x24de29 = String(_0x558e54 || "").toLowerCase();
      if (!_0x558e54 || _0x3d5e2f.includes(_0x24de29)) {
        continue;
      }
      if (!_0x2744f0.parentFolderName) {
        _0x2744f0.parentFolderName = _0x558e54;
      }
      const _0x74f4dd = _0x132ce3(_0x558e54);
      if (_0x74f4dd != null && _0x74f4dd >= 0 && _0x74f4dd <= 99) {
        if (_0x2744f0.seasonNumberFromPath == null) {
          _0x2744f0.seasonNumberFromPath = _0x74f4dd;
          _0x2744f0.seasonFolderName = _0x558e54;
        }
        continue;
      }
      if (!_0x2744f0.seriesFolderName) {
        _0x2744f0.seriesFolderName = _0x558e54;
      }
      _0x2744f0.folderCandidates.push(_0x558e54);
    }
    if (!_0x2744f0.seriesFolderName) {
      _0x2744f0.seriesFolderName = _0x2744f0.parentFolderName;
    }
    return _0x2744f0;
  }
  function _0x546d1f(_0x1d236c) {
    return _0x47d220(_0x1d236c).seriesFolderName || null;
  }
  function _0x3931ac(_0x12d720) {
    if (!_0x12d720) {
      return null;
    }
    let _0x266594 = _0x12d720.replace(/[\[\]【】()（）]/g, " ");
    _0x266594 = _0x266594.replace(/\b(4K|1080p|720p|2160p|HDR|DV|WEB-DL|BluRay|HEVC|H\.?265|x264|x265|DTS|AAC|Atmos)\b/gi, " ");
    _0x266594 = _0x266594.replace(/\.(mp4|mkv|avi|mov|ts|m2ts)$/i, "");
    const _0xb3dcc0 = _0x266594.match(/[\u4e00-\u9fff]{2,}(?:\d{1,2}(?!\d))?/g);
    if (_0xb3dcc0) {
      const _0x5b0dee = _0xb3dcc0.filter(_0x832159 => !["中字", "双字", "字幕", "国语", "粤语", "简体", "繁体", "内嵌", "内封", "双语", "韩英双语", "中英双语", "国粤双语", "杜比视界", "杜比全景声", "全景声"].includes(_0x832159) && !/^第[一二三四五六七八九十〇零\d]+[季部期]$/.test(_0x832159));
      if (_0x5b0dee.length > 0) {
        return _0x5b0dee.sort((_0x43929f, _0x548849) => _0x548849.length - _0x43929f.length)[0];
      }
    }
    return null;
  }
  function _0x102a38(_0x26ab1f) {
    try {
      var _0x59d1d7 = String(_0x26ab1f || "").trim();
      if (!_0x59d1d7) {
        return false;
      }
      var _0x4327e1 = _0x59d1d7.replace(/[\[\]【】()（）._\-\s]+/g, "");
      if (_0x4327e1.length < 2) {
        return false;
      }
      if (/[぀-ヿ㐀-䶿一-鿿가-힯]{2,}/.test(_0x59d1d7)) {
        return true;
      }
      if (/(?:19|20)\d{2}/.test(_0x59d1d7) || /(?:^|[^a-z])s\d{1,2}(?:[^a-z]|$)/i.test(_0x59d1d7) || /season/i.test(_0x59d1d7) || /第\s*[一二两三四五六七八九十〇零\d]+\s*[季集部]/.test(_0x59d1d7)) {
        return true;
      }
      if (/\s/.test(_0x59d1d7) && _0x59d1d7.split(/\s+/).filter(function (_0x562708) {
        return _0x562708.length > 0;
      }).length >= 2) {
        return true;
      }
      var _0xd53df3 = _0x59d1d7.toLowerCase().replace(/[^a-z]/g, "");
      if (_0xd53df3.length >= 2) {
        var _0x59e4a3 = (_0xd53df3.match(/[aeiou]/g) || []).length;
        if (_0x59e4a3 / _0xd53df3.length >= 0.15) {
          return true;
        }
        return false;
      }
      return false;
    } catch (_0x154958) {
      return true;
    }
  }
  function _0x3442ae(_0xa7525f, _0x573266) {
    if (_0xa7525f === _0x573266) {
      return 1;
    }
    if (!_0xa7525f || !_0x573266) {
      return 0;
    }
    const _0x54addc = _0xa7525f.length;
    const _0x3e5743 = _0x573266.length;
    if (_0x54addc === 0 || _0x3e5743 === 0) {
      return 0;
    }
    const _0x4c9403 = Math.floor(Math.max(_0x54addc, _0x3e5743) / 2) - 1;
    if (_0x4c9403 < 0) {
      if (_0xa7525f[0] === _0x573266[0]) {
        return 1;
      } else {
        return 0;
      }
    }
    const _0x146ea2 = new Array(_0x54addc).fill(false);
    const _0x3bceac = new Array(_0x3e5743).fill(false);
    let _0x218abb = 0;
    let _0x514ff3 = 0;
    for (let _0x13b30e = 0; _0x13b30e < _0x54addc; _0x13b30e++) {
      const _0x21cbab = Math.max(0, _0x13b30e - _0x4c9403);
      const _0x5e1c59 = Math.min(_0x13b30e + _0x4c9403 + 1, _0x3e5743);
      for (let _0x4ce3d5 = _0x21cbab; _0x4ce3d5 < _0x5e1c59; _0x4ce3d5++) {
        if (_0x3bceac[_0x4ce3d5] || _0xa7525f[_0x13b30e] !== _0x573266[_0x4ce3d5]) {
          continue;
        }
        _0x146ea2[_0x13b30e] = true;
        _0x3bceac[_0x4ce3d5] = true;
        _0x218abb++;
        break;
      }
    }
    if (_0x218abb === 0) {
      return 0;
    }
    let _0x3db332 = 0;
    for (let _0x465301 = 0; _0x465301 < _0x54addc; _0x465301++) {
      if (!_0x146ea2[_0x465301]) {
        continue;
      }
      while (!_0x3bceac[_0x3db332]) {
        _0x3db332++;
      }
      if (_0xa7525f[_0x465301] !== _0x573266[_0x3db332]) {
        _0x514ff3++;
      }
      _0x3db332++;
    }
    const _0x5329e7 = (_0x218abb / _0x54addc + _0x218abb / _0x3e5743 + (_0x218abb - _0x514ff3 / 2) / _0x218abb) / 3;
    let _0x361b2d = 0;
    for (let _0x3bd09b = 0; _0x3bd09b < Math.min(4, _0x54addc, _0x3e5743); _0x3bd09b++) {
      if (_0xa7525f[_0x3bd09b] === _0x573266[_0x3bd09b]) {
        _0x361b2d++;
      } else {
        break;
      }
    }
    return _0x5329e7 + _0x361b2d * 0.1 * (1 - _0x5329e7);
  }
  function _0x4076f2(_0x115498) {
    if (!_0x115498 || typeof _0x115498 !== "string") {
      return null;
    }
    var _0xec705e = {
      一: 1,
      二: 2,
      三: 3,
      四: 4,
      五: 5,
      六: 6,
      七: 7,
      八: 8,
      九: 9,
      十: 10
    };
    var _0x131927 = _0x115498.match(/第([0-9]+|[一二三四五六七八九十]+)[部季篇期集]/);
    if (_0x131927) {
      var _0x461f55 = _0xec705e[_0x131927[1]];
      if (_0x461f55 != null) {
        return _0x461f55;
      }
      var _0x5a585d = parseInt(_0x131927[1], 10);
      if (isNaN(_0x5a585d)) {
        return null;
      } else {
        return _0x5a585d;
      }
    }
    var _0x5e7f3b = _0x115498.match(/([0-9]{1,2})$/);
    if (_0x5e7f3b) {
      var _0x940446 = parseInt(_0x5e7f3b[1], 10);
      if (isNaN(_0x940446)) {
        return null;
      } else {
        return _0x940446;
      }
    }
    return null;
  }
  function _0x13d06c(_0x167bec, _0x4743e3, _0x253bf0) {
    try {
      var _0x247d40 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.sequelDisambig;
      if (!_0x247d40 || _0x247d40.enabled !== true) {
        return 0;
      }
      var _0x47f510 = _0x4076f2(_0x167bec);
      var _0xb4ebe5 = _0x4076f2(_0x4743e3);
      var _0x62c5bc = _0x4076f2(_0x253bf0);
      var _0x274f69 = _0xb4ebe5 != null && _0xb4ebe5 === _0x47f510 ? _0xb4ebe5 : _0x62c5bc != null && _0x62c5bc === _0x47f510 ? _0x62c5bc : _0xb4ebe5 ?? _0x62c5bc;
      if (_0x47f510 != null && _0x274f69 != null) {
        if (_0x47f510 === _0x274f69) {
          return 0.1;
        } else {
          return -0.15;
        }
      }
      if (_0x47f510 != null && _0x274f69 == null) {
        return -0.12;
      }
      if (_0x47f510 == null && _0x274f69 != null) {
        return -0.08;
      }
      return 0;
    } catch (_0x402423) {
      return 0;
    }
  }
  function _0x4d778f(_0x17bd3b, _0x85526b) {
    try {
      var _0x948727 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.originalLang;
      if (!_0x948727 || _0x948727.enabled !== true) {
        return 0;
      }
      if (!_0x17bd3b || !/[一-鿿]/.test(_0x17bd3b)) {
        return 0;
      }
      var _0x1ad6c3 = _0x85526b && _0x85526b.original_language;
      if (_0x1ad6c3 === "zh" || _0x1ad6c3 === "cn") {
        return 0.05;
      } else {
        return 0;
      }
    } catch (_0x103c42) {
      return 0;
    }
  }
  function _0x3ba136(_0x3b03e9) {
    try {
      var _0x121059 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.popularity;
      if (!_0x121059 || _0x121059.tieBreaker !== true) {
        return 0;
      }
      var _0x43d0c6 = _0x3b03e9 && typeof _0x3b03e9.vote_count === "number" ? _0x3b03e9.vote_count : 0;
      if (_0x43d0c6 > 0) {
        return Math.min(0.05, Math.log10(1 + _0x43d0c6) * 0.0125);
      }
      var _0x46106d = _0x3b03e9 && typeof _0x3b03e9.popularity === "number" ? _0x3b03e9.popularity : 0;
      if (_0x46106d <= 0) {
        return 0;
      }
      return Math.min(0.02, Math.log10(1 + _0x46106d) * 0.01);
    } catch (_0x557d6a) {
      return 0;
    }
  }
  function _0x55cf8c(_0x4d77f3, _0x2973b8, _0x298e5e, _0x150d48) {
    const _0xb855fc = _0x150d48 === "movie" ? _0x298e5e.title || "" : _0x298e5e.name || "";
    const _0xbd228d = _0x150d48 === "movie" ? _0x298e5e.original_title || "" : _0x298e5e.original_name || "";
    const _0x2ccf10 = _0x150d48 === "movie" ? _0x298e5e.release_date : _0x298e5e.first_air_date;
    const _0x5d2477 = _0x2ccf10 ? parseInt(_0x2ccf10.substring(0, 4)) : 0;
    const _0x1d758f = window.cb_polaris && window.cb_polaris.scoring && typeof window.cb_polaris.scoring.toSimplified === "function" ? window.cb_polaris.scoring.toSimplified : function (_0x42efe4) {
      return _0x42efe4;
    };
    const _0x4a1321 = _0x1d758f(_0x4d77f3.toLowerCase().replace(/[\s·：:!?！？、\-_.]+/g, ""));
    const _0x1be3a6 = _0x1d758f(_0xb855fc.toLowerCase().replace(/[\s·：:!?！？、\-_.]+/g, ""));
    const _0x1990a6 = _0x1d758f(_0xbd228d.toLowerCase().replace(/[\s·：:!?！？、\-_.]+/g, ""));
    let _0x235b46;
    try {
      if (window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.cjkDice && window.PLAYER_CONFIG.scraping.cjkDice.enabled === true && window.cb_polaris && window.cb_polaris.scoring && typeof window.cb_polaris.scoring.smartSimilarity === "function") {
        _0x235b46 = Math.max(window.cb_polaris.scoring.smartSimilarity(_0x4a1321, _0x1be3a6), window.cb_polaris.scoring.smartSimilarity(_0x4a1321, _0x1990a6));
      } else {
        _0x235b46 = Math.max(_0x3442ae(_0x4a1321, _0x1be3a6), _0x3442ae(_0x4a1321, _0x1990a6));
      }
    } catch (_0x5060ad) {
      _0x235b46 = Math.max(_0x3442ae(_0x4a1321, _0x1be3a6), _0x3442ae(_0x4a1321, _0x1990a6));
    }
    let _0x1a7821 = 0;
    if (_0x4a1321 === _0x1be3a6 || _0x4a1321 === _0x1990a6) {
      _0x1a7821 = 1;
    } else {
      var _0x366ba3 = 0;
      if (_0x1be3a6.length && (_0x1be3a6.includes(_0x4a1321) || _0x4a1321.includes(_0x1be3a6))) {
        _0x366ba3 = Math.max(_0x366ba3, Math.min(_0x4a1321.length, _0x1be3a6.length) / Math.max(_0x4a1321.length, _0x1be3a6.length));
      }
      if (_0x1990a6.length && (_0x1990a6.includes(_0x4a1321) || _0x4a1321.includes(_0x1990a6))) {
        _0x366ba3 = Math.max(_0x366ba3, Math.min(_0x4a1321.length, _0x1990a6.length) / Math.max(_0x4a1321.length, _0x1990a6.length));
      }
      if (_0x366ba3 > 0) {
        _0x1a7821 = _0x366ba3 * 0.8;
      }
    }
    let _0x392a72 = 0.5;
    if (_0x2973b8 && _0x5d2477) {
      const _0x366845 = Math.abs(_0x2973b8 - _0x5d2477);
      if (_0x150d48 === "tv") {
        _0x392a72 = _0x366845 === 0 ? 1 : _0x2973b8 >= _0x5d2477 ? 0.7 : _0x366845 === 1 ? 0.5 : _0x235b46 >= 0.95 ? 0.35 : 0.2;
      } else {
        _0x392a72 = _0x366845 === 0 ? 1 : _0x366845 === 1 ? 0.85 : _0x366845 === 2 ? 0.5 : 0.1;
      }
    } else if (!_0x2973b8) {
      _0x392a72 = 0.5;
    }
    let _0x189ee2 = 0;
    const _0x565851 = _0x4a1321.split("");
    for (const _0x1699f5 of _0x1be3a6) {
      if (_0x189ee2 < _0x565851.length && _0x1699f5 === _0x565851[_0x189ee2]) {
        _0x189ee2++;
      }
    }
    const _0x4a003f = _0x565851.length > 0 ? _0x189ee2 / _0x565851.length : 0;
    let _0x1b82b1 = 1;
    try {
      if (window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.popularity && window.PLAYER_CONFIG.scraping.popularity.enabled === true && _0x298e5e && typeof _0x298e5e.popularity === "number") {
        var _0x2bc71d = _0x298e5e.popularity;
        if (_0x2bc71d < 1) {
          _0x1b82b1 = 0.4;
        } else if (_0x2bc71d < 5) {
          _0x1b82b1 = 0.7;
        } else if (_0x2bc71d < 20) {
          _0x1b82b1 = 0.9;
        }
      }
    } catch (_0x18d9bf) {
      _0x1b82b1 = 1;
    }
    let _0x5ed633 = 1;
    try {
      const _0x49fd21 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.cascade || {};
      const _0x2ae611 = _0x49fd21.shortQueryPenalty !== false;
      if (_0x2ae611 && _0x1a7821 < 1) {
        const _0x1efda7 = (_0x4a1321.match(/[\u4e00-\u9fff]/g) || []).length;
        if (_0x1efda7 > 0 && _0x1efda7 <= 3 && _0x235b46 < 0.9) {
          const _0x19dc6c = /(第[一二三四五六七八九十0-9]+(?:季|部|篇|期)|S\d{1,2}|Season\s*\d|II|III|IV|V|VI|VII|VIII|IX|X|2nd|3rd|\d+$)/i;
          const _0x2d34fd = _0x19dc6c.test(_0x1be3a6) || _0x19dc6c.test(_0x1990a6);
          if (!_0x2d34fd) {
            if (_0x1efda7 <= 2) {
              _0x5ed633 = 0.8;
            } else if (_0x1efda7 === 3) {
              _0x5ed633 = 0.92;
            }
          }
        }
      }
    } catch (_0x50e65d) {
      _0x5ed633 = 1;
    }
    const _0xa4022d = !!_0x2973b8 && !!_0x5d2477;
    const _0x4f0fe9 = _0xa4022d ? (_0x235b46 * 1 + _0x1a7821 * 1 + _0x392a72 * 2 + _0x4a003f * 1) / 5 * _0x5ed633 * _0x1b82b1 : !_0x2973b8 ? (_0x235b46 * 1 + _0x1a7821 * 1 + _0x4a003f * 1) / 3 * 0.9 * _0x5ed633 * _0x1b82b1 : (_0x235b46 * 1 + _0x1a7821 * 1 + 1 + _0x4a003f * 1) / 5 * _0x5ed633 * _0x1b82b1;
    var _0x36ca80 = 0;
    try {
      _0x36ca80 += _0x13d06c(_0x4a1321, _0x1be3a6, _0x1990a6);
    } catch (_0x5ead89) {}
    try {
      _0x36ca80 += _0x4d778f(_0x4d77f3, _0x298e5e);
    } catch (_0x189029) {}
    try {
      _0x36ca80 += _0x3ba136(_0x298e5e);
    } catch (_0x49fbfa) {}
    return {
      score: _0x4f0fe9 + _0x36ca80,
      nameSimilarity: _0x235b46,
      exactMatch: _0x1a7821,
      yearScore: _0x392a72,
      seqScore: _0x4a003f,
      shortQueryPenalty: _0x5ed633
    };
  }
  async function _0x2336a7(_0x4ccf72, _0x1e92dc, _0x303c4a, _0x167e7d) {
    try {
      const _0x2594cd = window.TMDB_CONFIG ? window.TMDB_CONFIG.proxy.api : "https://tmdb.myvideoplayer.icu/api/3";
      const _0x5d2415 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key || "";
      if (!_0x5d2415) {
        return [];
      }
      const _0x5ab3f0 = String(_0x1e92dc) + "|" + String(_0x4ccf72) + "|" + String(_0x303c4a || "");
      try {
        if (!window._cbTitleSearchCache) {
          window._cbTitleSearchCache = new Map();
        }
        const _0x1183dd = window._cbTitleSearchCache.get(_0x5ab3f0);
        if (_0x1183dd && Date.now() - _0x1183dd.t < 1800000 && Array.isArray(_0x1183dd.r) && _0x1183dd.r.length) {
          return _0x1183dd.r.slice(0, _0x167e7d || 5);
        }
        if (_0x1183dd && _0x1183dd.neg === true && Date.now() - _0x1183dd.t < 300000) {
          return [];
        }
      } catch (_0x4ead5c) {}
      const _0x3f7187 = new URLSearchParams({
        api_key: _0x5d2415,
        query: _0x4ccf72,
        language: "zh-CN"
      });
      if (_0x303c4a && _0x1e92dc === "movie") {
        _0x3f7187.append("year", _0x303c4a);
      }
      if (_0x303c4a && _0x1e92dc === "tv") {
        _0x3f7187.append("first_air_date_year", _0x303c4a);
      }
      const _0x3373c4 = _0x1e92dc === "movie" ? "search/movie" : "search/tv";
      const _0x46681b = await window.tmdbSmartFetch(_0x2594cd + "/" + _0x3373c4 + "?" + _0x3f7187);
      if (!_0x46681b.ok) {
        try {
          window.__pwTmdbNetFail = (Number(window.__pwTmdbNetFail) || 0) + 1;
        } catch (_0x2c2b3e) {}
        return [];
      }
      const _0x1e4f09 = await _0x46681b.json();
      var _0x227ccf = !_0x1e4f09.results || !(_0x1e4f09.results.length > 0);
      if (_0x1e4f09.results && _0x1e4f09.results.length > 0) {
        let _0x116cc2 = _0x1e4f09.results;
        try {
          window._cbTitleSearchCache.set(_0x5ab3f0, {
            t: Date.now(),
            r: _0x116cc2.slice(0, 20)
          });
          if (window._cbTitleSearchCache.size > 500) {
            window._cbTitleSearchCache.clear();
          }
        } catch (_0x2aed45) {}
        return _0x116cc2.slice(0, _0x167e7d || 5);
      }
      try {
        var _0x438ff3 = new URLSearchParams({
          api_key: _0x5d2415,
          query: _0x4ccf72
        });
        if (_0x303c4a && _0x1e92dc === "movie") {
          _0x438ff3.append("year", _0x303c4a);
        }
        if (_0x303c4a && _0x1e92dc === "tv") {
          _0x438ff3.append("first_air_date_year", _0x303c4a);
        }
        var _0x1292bd = await window.tmdbSmartFetch(_0x2594cd + "/" + _0x3373c4 + "?" + _0x438ff3);
        if (_0x1292bd && _0x1292bd.ok) {
          var _0x14de14 = await _0x1292bd.json();
          if (_0x14de14.results && _0x14de14.results.length > 0) {
            try {
              window._cbTitleSearchCache.set(_0x5ab3f0, {
                t: Date.now(),
                r: _0x14de14.results.slice(0, 20)
              });
              if (window._cbTitleSearchCache.size > 500) {
                window._cbTitleSearchCache.clear();
              }
            } catch (_0x3f558d) {}
            return _0x14de14.results.slice(0, _0x167e7d || 5);
          }
        }
      } catch (_0x37d738) {}
      try {
        if (_0x227ccf) {
          window._cbTitleSearchCache.set(_0x5ab3f0, {
            t: Date.now(),
            r: [],
            neg: true
          });
          if (window._cbTitleSearchCache.size > 500) {
            window._cbTitleSearchCache.clear();
          }
        }
      } catch (_0x171f1d) {}
      return [];
    } catch (_0x15e90f) {
      console.warn("[CloudBrowser] cbSearchTMDBMulti错误:", _0x15e90f);
      try {
        window.__pwTmdbNetFail = (Number(window.__pwTmdbNetFail) || 0) + 1;
      } catch (_0x42d3f6) {}
      return [];
    }
  }
  try {
    window.cbSearchTMDBMulti = _0x2336a7;
  } catch (_0x26d285) {}
  async function _0x516d80(_0x403cfa, _0x40b179) {
    if (!_0x403cfa || _0x40b179 == null) {
      return null;
    }
    const _0x47aa6d = _0x3fc6d0 + _0x403cfa + "_" + _0x40b179;
    if (window.UnifiedCache && window.UnifiedCache.tmdb) {
      const _0x171850 = window.UnifiedCache.tmdb.get(_0x47aa6d);
      if (_0x171850 && _0x171850.__failed && _0x171850.until && _0x171850.until > Date.now()) {
        _0x55b373("season skipped (failed cache active)", _0x403cfa, _0x40b179);
        if (!Object.prototype.hasOwnProperty.call(_0x171850, "transient")) {
          return Object.assign({}, _0x171850, {
            transient: !/^4xx\s+404$/i.test(String(_0x171850.reason || ""))
          });
        }
        return _0x171850;
      }
      if (_0x171850 && _0x171850.episodes) {
        _0x55b373("season hit cache", _0x403cfa, _0x40b179);
        return _0x171850;
      }
    }
    const _0xd452b7 = _0x403cfa + "_" + _0x40b179;
    if (_0x528ef3.has(_0xd452b7)) {
      return _0x528ef3.get(_0xd452b7);
    }
    const _0x501fe1 = (async () => {
      var _0x6aca2e = null;
      var _0x4f5d8f = false;
      for (var _0x4eb005 = 0; _0x4eb005 < 2; _0x4eb005++) {
        if (_0x4eb005 > 0) {
          await new Promise(function (_0x247176) {
            setTimeout(_0x247176, 500 + _0x4eb005 * 1000);
          });
        }
        try {
          let _0x4821e4 = "";
          if (typeof getTmdbApiKey === "function") {
            _0x4821e4 = getTmdbApiKey();
          } else if (window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key) {
            _0x4821e4 = window.PLAYER_CONFIG.tmdb_api_key;
          }
          if (!_0x4821e4) {
            try {
              if (window.UnifiedCache && window.UnifiedCache.tmdb) {
                window.UnifiedCache.tmdb.set(_0x47aa6d, {
                  __failed: true,
                  transient: true,
                  until: Date.now() + 60000,
                  reason: "no_api_key"
                });
              }
            } catch (_0x206e3f) {}
            return {
              __failed: true,
              transient: true,
              until: Date.now() + 60000,
              reason: "no_api_key"
            };
          }
          const _0x2652d4 = window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.api || "https://tmdb.myvideoplayer.icu/api/3";
          const _0x5e0490 = _0x2652d4 + "/tv/" + _0x403cfa + "/season/" + _0x40b179 + "?api_key=" + _0x4821e4 + "&language=zh-CN";
          const _0x366cbe = window.tmdbSmartFetch || fetch;
          const _0x1eb5c6 = await _0x366cbe(_0x5e0490, {
            signal: AbortSignal.timeout(6000)
          });
          if (!_0x1eb5c6) {
            _0x6aca2e = new Error("no response");
            _0x4f5d8f = true;
            continue;
          }
          if (!_0x1eb5c6.ok) {
            if (_0x1eb5c6.status === 401 || _0x1eb5c6.status === 403 || _0x1eb5c6.status === 408 || _0x1eb5c6.status === 425 || _0x1eb5c6.status === 429 || _0x1eb5c6.status >= 500) {
              _0x4f5d8f = true;
            }
            if (_0x1eb5c6.status >= 400 && _0x1eb5c6.status < 500) {
              _0x6aca2e = new Error("4xx " + _0x1eb5c6.status);
              break;
            }
            _0x6aca2e = new Error("http " + _0x1eb5c6.status);
            continue;
          }
          const _0x38ec69 = await _0x1eb5c6.json();
          if (!_0x38ec69.episodes || !Array.isArray(_0x38ec69.episodes)) {
            _0x6aca2e = new Error("invalid season payload");
            _0x4f5d8f = true;
            break;
          }
          const _0x2a9a26 = _0x38ec69.episodes.map(function (_0x5880cf) {
            return {
              episode_number: _0x5880cf.episode_number,
              still_path: _0x5880cf.still_path || null,
              name: _0x5880cf.name || "",
              overview: _0x5880cf.overview || "",
              air_date: _0x5880cf.air_date || "",
              runtime: _0x5880cf.runtime || 0
            };
          });
          const _0x1b5dd9 = _0x38ec69.poster_path || null;
          const _0x453bbf = {
            episodes: _0x2a9a26,
            seasonPoster: _0x1b5dd9
          };
          if (window.UnifiedCache && window.UnifiedCache.tmdb) {
            window.UnifiedCache.tmdb.set(_0x47aa6d, _0x453bbf);
          }
          _0x55b373("season fetched", _0x403cfa, _0x40b179, "episodes:", _0x2a9a26.length);
          return _0x453bbf;
        } catch (_0x28607a) {
          _0x6aca2e = _0x28607a;
          _0x4f5d8f = true;
          if (_0x28607a && (_0x28607a.name === "TimeoutError" || _0x28607a.name === "AbortError" || _0x28607a.message.indexOf("network") >= 0)) {
            continue;
          }
          break;
        }
      }
      var _0x2bb9aa = {
        __failed: true,
        transient: _0x4f5d8f,
        until: Date.now() + 60000,
        reason: _0x6aca2e ? String(_0x6aca2e.message || _0x6aca2e) : "unknown"
      };
      try {
        if (window.UnifiedCache && window.UnifiedCache.tmdb) {
          window.UnifiedCache.tmdb.set(_0x47aa6d, _0x2bb9aa);
        }
      } catch (_0x46e98f) {}
      console.warn("[CloudBrowser] cbEpFetchSeasonData 失败(已写入 60s 失败缓存):", _0x6aca2e ? _0x6aca2e.message : "unknown");
      return _0x2bb9aa;
    })().finally(function () {
      _0x528ef3.delete(_0xd452b7);
    });
    _0x528ef3.set(_0xd452b7, _0x501fe1);
    return _0x501fe1;
  }
  try {
    window.cbEpFetchSeasonData = _0x516d80;
  } catch (_0x12a0ab) {}
  async function _0x7dccc0(_0x15e732, _0x24e08c) {
    try {
      if (!Array.isArray(_0x15e732) || !_0x15e732.length) {
        return;
      }
      var _0x13edf7 = String(_0x24e08c || "").replace(/^tmdb:[^:]+:/i, "");
      if (!/^\d+$/.test(_0x13edf7)) {
        return;
      }
      if (typeof _0x516d80 !== "function") {
        return;
      }
      var _0x38f9fd = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
      var _0x5b1ec4 = {};
      for (var _0x283057 = 0; _0x283057 < _0x15e732.length; _0x283057++) {
        var _0x5d569a = _0x15e732[_0x283057];
        if (!_0x5d569a || _0x5d569a.episodeStill) {
          continue;
        }
        var _0x2fe108 = typeof window.pwParse === "function" ? window.pwParse(_0x5d569a.name || "") : null;
        var _0x3fc0c6 = _0x2fe108 && _0x2fe108.episode != null ? _0x2fe108.episode : null;
        if (_0x3fc0c6 == null) {
          continue;
        }
        var _0x29d6f1 = _0x2fe108 && _0x2fe108.season != null ? _0x2fe108.season : 1;
        var _0x5cbf4b = _0x5b1ec4[_0x29d6f1];
        if (_0x5cbf4b === undefined) {
          try {
            _0x5cbf4b = await _0x516d80(_0x13edf7, _0x29d6f1);
          } catch (_0x3e58d6) {
            _0x5cbf4b = null;
          }
          _0x5b1ec4[_0x29d6f1] = _0x5cbf4b || null;
        }
        if (_0x5cbf4b && Array.isArray(_0x5cbf4b.episodes)) {
          var _0x41bedf = _0x5cbf4b.episodes.find(function (_0x19a495) {
            return _0x19a495 && _0x19a495.episode_number === _0x3fc0c6;
          });
          if (_0x41bedf && _0x41bedf.still_path) {
            _0x5d569a.episodeStill = _0x38f9fd + "/w300" + _0x41bedf.still_path;
          }
        }
      }
    } catch (_0x25efc7) {}
  }
  try {
    window._pwAssignEpisodeStillsViaTmdb = _0x7dccc0;
  } catch (_0x423ac3) {}
  function _0x115f25(_0x3ad3db, _0x5ddf50, _0x1f1f88) {
    try {
      if (!window.UnifiedCache || !window.UnifiedCache.tmdb) {
        return null;
      }
      var _0x365a6a = window.UnifiedCache.tmdb.get(_0x56cde7(_0x3ad3db, _0x5ddf50, _0x1f1f88));
      if (!_0x365a6a) {
        return null;
      }
      var _0x27edab = _0x7456d4(_0x365a6a);
      if (_0x27edab.accepted && _0x27edab.value && _0x27edab.value.id != null) {
        return _0x27edab.value;
      } else {
        return null;
      }
    } catch (_0x1f4e3a) {
      return null;
    }
  }
  function _0x1d924f(_0x535845) {
    if (!_0x535845 || String(_0x535845.type || "").toLowerCase() !== "tv") {
      return null;
    }
    var _0x506b8f = Number(_0x535845.season);
    var _0x169f02 = Number(_0x535845.episode);
    if (!Number.isInteger(_0x506b8f) || _0x506b8f < 0 || !Number.isInteger(_0x169f02) || _0x169f02 < 1) {
      return null;
    }
    var _0x5c94b0 = {
      id: String(_0x535845.id),
      s: _0x506b8f,
      e: _0x169f02
    };
    var _0x1c84a2 = [_0x169f02];
    (Array.isArray(_0x535845.episodeItems) ? _0x535845.episodeItems : []).forEach(function (_0x41b0e9) {
      var _0x585088 = Number(_0x41b0e9 && _0x41b0e9.season);
      var _0x36ac74 = Number(_0x41b0e9 && _0x41b0e9.episode);
      if (_0x585088 === _0x506b8f && Number.isInteger(_0x36ac74) && _0x36ac74 >= 1 && _0x1c84a2.indexOf(_0x36ac74) < 0) {
        _0x1c84a2.push(_0x36ac74);
      }
    });
    if (_0x1c84a2.length > 1) {
      _0x5c94b0.c = _0x1c84a2.sort(function (_0x130369, _0xe0a940) {
        return _0x130369 - _0xe0a940;
      });
    }
    return _0x5c94b0;
  }
  function _0x2a5105(_0x1691a0, _0x4de7e4, _0x5c4f93) {
    try {
      if (!_0x1691a0 || !_0x5c4f93 || !window.UnifiedCache || !window.UnifiedCache.tmdb) {
        return {
          state: "absent"
        };
      }
      var _0x13c792 = window.UnifiedCache.tmdb.get(_0x56cde7(String(_0x1691a0), _0x4de7e4, _0x5c4f93));
      if (!_0x13c792) {
        return {
          state: "absent"
        };
      }
      var _0x36bce3 = _0x7456d4(_0x13c792);
      var _0xe338b6 = _0x36bce3 && _0x36bce3.accepted ? _0x36bce3.value : null;
      var _0x2575bf = _0xe338b6 ? Number(_0xe338b6.id) : NaN;
      var _0x397f99 = _0xe338b6 ? String(_0xe338b6.type || "").toLowerCase() : "";
      if (!_0xe338b6 || !Number.isInteger(_0x2575bf) || _0x2575bf < 1 || _0x397f99 !== "movie" && _0x397f99 !== "tv") {
        return {
          state: "other"
        };
      }
      var _0x4ce4fd = _0x1d924f(_0xe338b6);
      return {
        state: "accepted",
        identity: {
          v: 1,
          src: "browser-accepted",
          ns: String(_0x5c4f93),
          path: String(_0x1691a0),
          contentId: "tmdb:" + _0x397f99 + ":" + _0x2575bf,
          mediaType: _0x397f99,
          title: String(_0xe338b6.title || _0xe338b6.name || ""),
          year: String(_0xe338b6.year || ""),
          poster: String(_0xe338b6.poster || _0xe338b6._bangumiPosterUrl || ""),
          backdrop: String(_0xe338b6.backdrop || ""),
          season: _0x4ce4fd ? _0x4ce4fd.s : null,
          episode: _0x4ce4fd ? _0x4ce4fd.e : null,
          cover: _0x4ce4fd && _0x4ce4fd.c ? _0x4ce4fd.c.slice() : null,
          episodeName: _0x4ce4fd ? String(_0xe338b6.episodeName || "") : "",
          at: Date.now()
        }
      };
    } catch (_0x28ab09) {
      return {
        state: "absent"
      };
    }
  }
  try {
    window.cbAcceptedIdentityOf = _0x2a5105;
  } catch (_0x3e5778) {}
  function _0x1597fc(_0x45bf8c, _0x4cffa5, _0x46b749) {
    var _0x1a3a0e = Object.create(null);
    var _0x5f1509 = [];
    (Array.isArray(_0x46b749 && _0x46b749.episodes) ? _0x46b749.episodes : []).forEach(function (_0x75a37e) {
      var _0x243afb = Number(_0x75a37e && _0x75a37e.episode_number);
      if (!Number.isInteger(_0x243afb) || _0x243afb < 1 || _0x1a3a0e[_0x243afb]) {
        return;
      }
      _0x1a3a0e[_0x243afb] = true;
      _0x5f1509.push({
        n: _0x243afb,
        name: String(_0x75a37e && _0x75a37e.name || ""),
        still: _0x75a37e && _0x75a37e.still_path ? String(_0x75a37e.still_path) : ""
      });
    });
    _0x5f1509.sort(function (_0x4207fb, _0x56f1c6) {
      return _0x4207fb.n - _0x56f1c6.n;
    });
    return {
      id: String(_0x45bf8c),
      s: Number(_0x4cffa5),
      eps: _0x5f1509
    };
  }
  var _0x4eff9a = Object.create(null);
  var _0x2b39ac = null;
  function _0x33f4a1(_0x22d1ae, _0x4cb82c) {
    var _0x568d1e = _0x22d1ae + "_" + _0x4cb82c;
    if (_0x4eff9a[_0x568d1e]) {
      return;
    }
    _0x4eff9a[_0x568d1e] = true;
    Promise.resolve().then(function () {
      return _0x516d80(_0x22d1ae, _0x4cb82c);
    }).then(function (_0x177f69) {
      if (!_0x177f69 || _0x177f69.__failed === true) {
        return;
      }
      var _0x400b34 = _0x1597fc(_0x22d1ae, _0x4cb82c, _0x177f69);
      if (!_0x400b34.eps.length) {
        return;
      }
      if (window.__TAURI__ && window.__TAURI__.event && typeof window.__TAURI__.event.emit === "function") {
        _0x2b39ac = _0x400b34;
        window.__TAURI__.event.emit("kop-folder-season", _0x400b34);
      }
    }).catch(function () {}).then(function () {
      delete _0x4eff9a[_0x568d1e];
    });
  }
  function _0x472fb8(_0x4611b6) {
    if (!_0x4611b6 || typeof _0x4611b6 !== "object" || !Array.isArray(_0x4611b6.playlist)) {
      return _0x4611b6;
    }
    var _0x41dff0 = String(_0x4611b6.cloudType || "").toLowerCase();
    if (!_0x41dff0 || _0x4611b6.serverType || _0x4611b6.seriesId) {
      return _0x4611b6;
    }
    var _0x2d4f1d = _0x4611b6.playlist;
    delete _0x4611b6.tmdbSeason;
    delete _0x4611b6.tmdbSeasonWant;
    delete _0x4611b6.scrapeComplete;
    if (!_0x2d4f1d.length || _0x2d4f1d.length > 500) {
      return _0x4611b6;
    }
    var _0x3773d1 = _0x41dff0 === "local" ? _0x57e021("local", null, null) : String(_0x4611b6._tmdbSourceKey || _0x4611b6.accountSourceKey || _0x4611b6.sourceKey || "");
    var _0x275a5d = !!_0x3773d1;
    for (var _0x497ec8 = 0; _0x497ec8 < _0x2d4f1d.length; _0x497ec8++) {
      var _0x5ca9f9 = _0x2d4f1d[_0x497ec8];
      if (!_0x5ca9f9 || typeof _0x5ca9f9 !== "object") {
        _0x275a5d = false;
        continue;
      }
      var _0x5bb4e3 = _0x3773d1 && _0x5ca9f9.cloudPath ? _0x115f25(String(_0x5ca9f9.cloudPath), _0x41dff0, _0x3773d1) : null;
      var _0x72a6da = _0x1d924f(_0x5bb4e3);
      if (_0x72a6da) {
        _0x5ca9f9.scrapeTv = _0x72a6da;
      } else {
        delete _0x5ca9f9.scrapeTv;
      }
      if (!_0x5bb4e3) {
        _0x275a5d = false;
      }
    }
    _0x4611b6.scrapeComplete = _0x275a5d && _0x2d4f1d.length >= 2 && _0x4611b6.folderPartial !== true;
    var _0xc7633d = _0x2d4f1d[parseInt(_0x4611b6.currentIndex, 10) || 0];
    var _0x1859fb = _0xc7633d && _0xc7633d.scrapeTv;
    if (!_0x1859fb) {
      return _0x4611b6;
    }
    for (_0x497ec8 = 0; _0x497ec8 < _0x2d4f1d.length; _0x497ec8++) {
      var _0x312978 = _0x2d4f1d[_0x497ec8] && _0x2d4f1d[_0x497ec8].scrapeTv;
      if (_0x312978 && _0x312978.id === _0x1859fb.id && _0x312978.s >= 1 && _0x312978.s !== _0x1859fb.s) {
        return _0x4611b6;
      }
    }
    var _0x511496 = null;
    try {
      _0x511496 = window.UnifiedCache && window.UnifiedCache.tmdb ? window.UnifiedCache.tmdb.get(_0x3fc6d0 + _0x1859fb.id + "_" + _0x1859fb.s) : null;
    } catch (_0x117e31) {
      _0x511496 = null;
    }
    var _0x50cf98 = _0x511496 && _0x511496.__failed !== true ? _0x1597fc(_0x1859fb.id, _0x1859fb.s, _0x511496) : null;
    if (_0x50cf98 && _0x50cf98.eps.length) {
      _0x4611b6.tmdbSeason = _0x50cf98;
    } else {
      _0x4611b6.tmdbSeasonWant = {
        id: _0x1859fb.id,
        s: _0x1859fb.s
      };
      _0x2b39ac = null;
      _0x33f4a1(_0x1859fb.id, _0x1859fb.s);
    }
    return _0x4611b6;
  }
  try {
    window.cbAnnotateFolderSeason = _0x472fb8;
  } catch (_0x5cb88b) {}
  function _0xf722e9(_0x49a534, _0xef1235) {
    var _0x11234e = _0xef1235 + 1;
    var _0x26c6e7 = _0x49a534 && Array.isArray(_0x49a534.playlist) ? _0x49a534.playlist : null;
    if (!_0x26c6e7 || !_0x26c6e7.length) {
      return _0x11234e;
    }
    var _0x31cf94 = _0x49a534.tmdbSeason && Array.isArray(_0x49a534.tmdbSeason.eps) && _0x49a534.tmdbSeason.eps.length ? _0x49a534.tmdbSeason : null;
    var _0x384efc = _0x49a534.tmdbSeasonWant;
    var _0x7eb47 = _0x2b39ac;
    if (!_0x31cf94 && _0x384efc && _0x7eb47 && String(_0x7eb47.id) === String(_0x384efc.id) && Number(_0x7eb47.s) === Number(_0x384efc.s)) {
      _0x31cf94 = _0x7eb47;
    }
    if (!_0x31cf94) {
      return _0x11234e;
    }
    function _0xbd3bd5(_0x5d63aa) {
      return !!_0x5d63aa && String(_0x5d63aa.id) === String(_0x31cf94.id) && Number(_0x5d63aa.s) === Number(_0x31cf94.s);
    }
    var _0x1fd74d = _0x26c6e7[parseInt(_0x49a534.currentIndex, 10) || 0];
    if (!_0xbd3bd5(_0x1fd74d && _0x1fd74d.scrapeTv)) {
      return _0x11234e;
    }
    var _0x5cba65 = _0x26c6e7[_0xef1235] && _0x26c6e7[_0xef1235].scrapeTv;
    if (!_0xbd3bd5(_0x5cba65)) {
      return _0x11234e;
    }
    var _0x1d9bcb = (Array.isArray(_0x5cba65.c) && _0x5cba65.c.length > 1 ? _0x5cba65.c : [_0x5cba65.e]).map(Number).filter(function (_0x5f1d96) {
      return Number.isInteger(_0x5f1d96) && _0x5f1d96 >= 1;
    });
    if (!_0x1d9bcb.length) {
      return _0x11234e;
    }
    var _0x37346f = Math.min.apply(null, _0x1d9bcb);
    var _0x314f42 = Math.max.apply(null, _0x1d9bcb);
    if (_0x37346f === _0x314f42) {
      return String(_0x37346f);
    } else {
      return _0x37346f + "-" + _0x314f42;
    }
  }
  try {
    window.cbFolderSeasonShownNum = _0xf722e9;
  } catch (_0xd7fb85) {}
  async function _0x5860dc(_0x1d6ad2, _0x50b9b3, _0x79fbb7, _0x531f27) {
    if (!_0x1d6ad2 || _0x50b9b3 == null || _0x79fbb7 == null) {
      return null;
    }
    const _0x2879b5 = _0x531f27 || "w300";
    const _0x323a05 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
    try {
      const _0x2ccaa3 = await _0x516d80(_0x1d6ad2, _0x50b9b3);
      if (!_0x2ccaa3 || !_0x2ccaa3.episodes) {
        return null;
      }
      const _0x4eb9b6 = _0x2ccaa3.episodes.find(function (_0x572d62) {
        return _0x572d62.episode_number === _0x79fbb7;
      });
      if (_0x4eb9b6 && _0x4eb9b6.still_path) {
        return _0x323a05 + "/" + _0x2879b5 + _0x4eb9b6.still_path;
      }
      return null;
    } catch (_0x19a4f7) {
      return null;
    }
  }
  function _0x40b210(_0x55bc93, _0x51c186, _0x4ee312) {
    try {
      const _0xeabcb6 = document.createElement("div");
      _0xeabcb6.className = "toast";
      _0xeabcb6.style.cssText = "position:fixed;top:80px;left:50%;transform:translateX(-50%);z-index:2147483647;";
      const _0x9070d8 = _0x51c186 ? "<span>" + _0x51c186 + "</span>" : "";
      const _0x1ce920 = String(_0x55bc93 || "");
      const _0x27b80e = String(_0x4ee312 && _0x4ee312.label || "查看");
      var _0x5b7c97 = _0x9070d8 + "<span>" + _0x1ce920 + "</span><button class=\"toast-action\">" + _0x27b80e + "</button>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xeabcb6, _0x5b7c97, "set", "I_CLOUD_BROWSER")) {
        _0xeabcb6.innerHTML = _0x5b7c97;
      }
      document.body.appendChild(_0xeabcb6);
      const _0xbf546e = _0xeabcb6.querySelector(".toast-action");
      if (_0xbf546e) {
        _0xbf546e.addEventListener("click", function (_0x17184b) {
          _0x17184b.stopPropagation();
          try {
            if (_0x4ee312 && typeof _0x4ee312.onClick === "function") {
              _0x4ee312.onClick();
            }
          } catch (_0x3cfb4c) {
            console.error("[CB-Ep] toast action error", _0x3cfb4c);
          }
          _0xeabcb6.classList.add("out");
          setTimeout(function () {
            if (_0xeabcb6.parentNode) {
              _0xeabcb6.remove();
            }
          }, 300);
        });
      }
      const _0x37a437 = _0x4ee312 && _0x4ee312.autoHideMs || 6000;
      setTimeout(function () {
        if (document.body.contains(_0xeabcb6)) {
          _0xeabcb6.classList.add("out");
          setTimeout(function () {
            if (_0xeabcb6.parentNode) {
              _0xeabcb6.remove();
            }
          }, 300);
        }
      }, _0x37a437);
      return _0xeabcb6;
    } catch (_0x3c5de3) {
      console.error("[CB-Ep] _cbShowToastWithAction error", _0x3c5de3);
      return null;
    }
  }
  function _0x3d45d5(_0x293a29) {
    const _0x1de0f0 = _0x293a29 && _0x293a29.total || 0;
    const _0x154bab = _0x293a29 && _0x293a29.resolvedCount || 0;
    const _0x5e0504 = _0x293a29 && _0x293a29.unresolvedPaths || [];
    if (_0x5e0504.length === 0) {
      if (window._showToast) {
        window._showToast("已匹配 " + _0x1de0f0 + " 集", "✅");
      }
      return;
    }
    _0x40b210("已匹配 " + _0x154bab + "/" + _0x1de0f0 + " 集," + _0x5e0504.length + " 集未识别", "⚠️", {
      label: "查看",
      onClick: function () {
        _0x3fdfbd(_0x5e0504);
      }
    });
  }
  function _0x3fdfbd(_0x361cd5) {
    if (!_0x361cd5 || _0x361cd5.length === 0) {
      return;
    }
    try {
      const _0x497727 = _0x361cd5.map(function (_0x1a9e58) {
        try {
          return document.querySelector(".cb-video-card[data-path=\"" + CSS.escape(_0x1a9e58) + "\"]");
        } catch (_0x29ae49) {
          return null;
        }
      }).filter(Boolean);
      if (_0x497727.length === 0) {
        return;
      }
      _0x497727[0].scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
      setTimeout(function () {
        _0x497727.forEach(function (_0x4b2a09) {
          _0x4b2a09.classList.add("cb-ep-flash");
          setTimeout(function () {
            _0x4b2a09.classList.remove("cb-ep-flash");
          }, 3000);
        });
      }, 400);
    } catch (_0x21bf86) {
      console.warn("[CB-Ep] highlight unresolved failed", _0x21bf86);
    }
  }
  const _0xb6883e = 0.7;
  let _0x32f5b2 = null;
  let _0x5359d5 = null;
  let _0x121d53 = null;
  let _0x47616c = null;
  function _0x512b8c(_0x334510, _0x581fef) {
    try {
      const _0x158e59 = _0x334510 && _0x334510.episode != null && _0x581fef && _0x581fef.episode_number === _0x334510.episode ? 1 : 0;
      let _0x1bc657 = 0;
      if (_0x581fef && _0x581fef.name && _0x334510 && _0x334510.name) {
        const _0x183fc1 = String(_0x334510.name).replace(/\.[^.]+$/, "").toLowerCase();
        const _0xb694ff = String(_0x581fef.name).toLowerCase();
        try {
          _0x1bc657 = _0x3442ae(_0x183fc1, _0xb694ff);
        } catch (_0x356243) {
          _0x1bc657 = 0;
        }
      }
      let _0x3e3f14 = 0;
      if (_0x334510 && _0x334510.year && _0x581fef && _0x581fef.air_date) {
        const _0x156a69 = parseInt(String(_0x581fef.air_date).substring(0, 4), 10);
        const _0x118a8f = parseInt(String(_0x334510.year), 10);
        if (!isNaN(_0x156a69) && !isNaN(_0x118a8f) && Math.abs(_0x156a69 - _0x118a8f) <= 1) {
          _0x3e3f14 = 1;
        }
      }
      return _0x158e59 * 0.5 + _0x1bc657 * 0.3 + _0x3e3f14 * 0.2;
    } catch (_0x1f1211) {
      return 0;
    }
  }
  function _0x347dd4(_0x499d74) {
    if (!_0x32f5b2 || !_0x499d74) {
      return;
    }
    if (_0x32f5b2.parentElement !== document.body) {
      document.body.appendChild(_0x32f5b2);
    }
    const _0x14cd77 = _0x499d74.getBoundingClientRect();
    const _0x40c26e = 440;
    const _0x2af357 = 540;
    let _0x1b8e41 = _0x14cd77.left;
    if (_0x1b8e41 + _0x40c26e > window.innerWidth - 16) {
      _0x1b8e41 = Math.max(16, window.innerWidth - _0x40c26e - 16);
    }
    let _0x20b68f = _0x14cd77.bottom + 6;
    if (_0x20b68f + _0x2af357 > window.innerHeight - 16) {
      _0x20b68f = Math.max(16, _0x14cd77.top - _0x2af357 - 6);
    }
    _0x32f5b2.style.left = _0x1b8e41 + "px";
    _0x32f5b2.style.top = _0x20b68f + "px";
  }
  function _0x4d5e45() {
    if (_0x32f5b2) {
      _0x32f5b2.classList.remove("active");
    }
    if (_0x121d53) {
      document.removeEventListener("click", _0x121d53, true);
      _0x121d53 = null;
    }
    if (_0x47616c) {
      document.removeEventListener("keydown", _0x47616c);
      _0x47616c = null;
    }
    _0x5359d5 = null;
  }
  function _0xf683f9() {
    if (_0x32f5b2) {
      return _0x32f5b2;
    }
    const _0x3b3647 = document.createElement("div");
    _0x3b3647.id = "cbEpPickerPanel";
    _0x3b3647.className = "cb-ep-picker-panel";
    const _0x3b5b9f = "<div class=\"cb-ep-picker-header\"><div class=\"cb-ep-picker-header-title\" data-role=\"title\">选择集数</div><button class=\"cb-ep-picker-header-close\" type=\"button\" title=\"关闭\">×</button></div><div class=\"cb-ep-picker-season-tabs\" data-role=\"tabs\"></div><div class=\"cb-ep-picker-list\" data-role=\"list\"><div class=\"cb-ep-picker-loading\">加载中…</div></div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3b3647, _0x3b5b9f, "set", "I_CLOUD_BROWSER")) {
      _0x3b3647.innerHTML = _0x3b5b9f;
    }
    _0x3b3647.querySelector(".cb-ep-picker-header-close").addEventListener("click", function (_0x57e105) {
      _0x57e105.stopPropagation();
      _0x4d5e45();
    });
    _0x32f5b2 = _0x3b3647;
    return _0x3b3647;
  }
  async function _0x3dc7cf() {
    if (!_0x32f5b2 || !_0x5359d5) {
      return;
    }
    const _0x20d66b = _0x32f5b2.querySelector("[data-role=\"list\"]");
    if (!_0x20d66b) {
      return;
    }
    var _0x48c940 = "<div class=\"cb-ep-picker-loading\">加载中…</div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x20d66b, _0x48c940, "set", "I_CLOUD_BROWSER")) {
      _0x20d66b.innerHTML = _0x48c940;
    }
    const _0x49f570 = _0x5359d5;
    const _0x324571 = await _0x516d80(_0x49f570.tvId, _0x49f570.currentSeason);
    if (!_0x32f5b2 || !_0x32f5b2.classList.contains("active") || !_0x5359d5 || _0x5359d5 !== _0x49f570) {
      return;
    }
    if (!_0x324571 || !_0x324571.episodes || _0x324571.episodes.length === 0) {
      var _0x1718f7 = "<div class=\"cb-ep-picker-loading\">未找到此季集数据</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x20d66b, _0x1718f7, "set", "I_CLOUD_BROWSER")) {
        _0x20d66b.innerHTML = _0x1718f7;
      }
      return;
    }
    const _0x57b8f6 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
    let _0x4b4d69 = -1;
    let _0x3813fd = null;
    _0x324571.episodes.forEach(function (_0x330d1e) {
      const _0x1949b2 = _0x512b8c(_0x49f570.video, _0x330d1e);
      if (_0x1949b2 > _0x4b4d69) {
        _0x4b4d69 = _0x1949b2;
        _0x3813fd = _0x330d1e.episode_number;
      }
    });
    const _0x52071c = _0x4b4d69 >= _0xb6883e && _0x3813fd != null;
    let _0x5af87e = "";
    _0x324571.episodes.forEach(function (_0x2ef369) {
      const _0x1813f6 = _0x52071c && _0x2ef369.episode_number === _0x3813fd;
      const _0x198e61 = _0x2ef369.still_path ? _0x57b8f6 + "/w185" + _0x2ef369.still_path : "";
      const _0xc34550 = _0x198e61 ? "<img class=\"cb-ep-picker-thumb\" src=\"" + _0x198e61 + "\" alt=\"\" onerror=\"this.style.visibility='hidden'\">" : "<div class=\"cb-ep-picker-thumb\"></div>";
      const _0xab379f = (_0x2ef369.name || "").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      const _0x28baea = String(_0x49f570.currentSeason).padStart(2, "0");
      const _0x42239c = String(_0x2ef369.episode_number).padStart(2, "0");
      _0x5af87e += "<div class=\"cb-ep-picker-item" + (_0x1813f6 ? " auto-match" : "") + "\" data-ep=\"" + _0x2ef369.episode_number + "\">" + _0xc34550 + "<div class=\"cb-ep-picker-info\"><div class=\"cb-ep-picker-ep-num\">S" + _0x28baea + "E" + _0x42239c + "</div><div class=\"cb-ep-picker-ep-title\">" + (_0xab379f || "（无集名）") + "</div></div></div>";
    });
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x20d66b, _0x5af87e, "set", "I_CLOUD_BROWSER")) {
      _0x20d66b.innerHTML = _0x5af87e;
    }
    _0x20d66b.querySelectorAll(".cb-ep-picker-item").forEach(function (_0x562345) {
      _0x562345.addEventListener("click", async function (_0x5a7aac) {
        _0x5a7aac.stopPropagation();
        const _0x9ae231 = parseInt(_0x562345.getAttribute("data-ep"), 10);
        if (isNaN(_0x9ae231)) {
          return;
        }
        const _0xce879b = _0x324571.episodes.find(function (_0x5c0842) {
          return _0x5c0842.episode_number === _0x9ae231;
        });
        if (!_0xce879b) {
          return;
        }
        if (_0x562345.dataset.applying === "1") {
          return;
        }
        _0x562345.dataset.applying = "1";
        const _0x1cd6fa = await _0x1d1287(_0x49f570.video, {
          tvId: _0x49f570.tvId,
          tvName: _0x49f570.seriesName,
          year: _0x49f570.year,
          overview: _0x49f570.overview,
          season: _0x49f570.currentSeason,
          ep: _0x9ae231,
          epData: _0xce879b,
          seriesPoster: _0x49f570.seriesPoster,
          seriesBackdrop: _0x49f570.seriesBackdrop,
          genres: _0x49f570.genres,
          rating: _0x49f570.rating,
          runtime: _0x49f570.runtime
        });
        delete _0x562345.dataset.applying;
        if (_0x1cd6fa) {
          _0x4d5e45();
        }
      });
    });
    if (_0x52071c) {
      const _0x137930 = _0x20d66b.querySelector(".cb-ep-picker-item.auto-match");
      if (_0x137930) {
        requestAnimationFrame(function () {
          try {
            _0x137930.scrollIntoView({
              block: "center",
              behavior: "instant"
            });
          } catch (_0x3f5360) {
            _0x137930.scrollIntoView({
              block: "center"
            });
          }
        });
      }
    } else {
      _0x20d66b.scrollTop = 0;
    }
  }
  function _0x108509() {
    if (!_0x32f5b2 || !_0x5359d5) {
      return;
    }
    const _0x9f64e9 = _0x32f5b2.querySelector("[data-role=\"tabs\"]");
    if (!_0x9f64e9) {
      return;
    }
    const _0x1ee684 = _0x5359d5.seasons || [];
    if (_0x1ee684.length === 0) {
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x9f64e9, "", "set", "I_CLOUD_BROWSER")) {
        _0x9f64e9.innerHTML = "";
      }
      return;
    }
    let _0x5af062 = "";
    _0x1ee684.forEach(function (_0x344c8d) {
      const _0x3404a1 = _0x344c8d.season_number === _0x5359d5.currentSeason;
      const _0x3fc25b = "第" + _0x344c8d.season_number + "季";
      _0x5af062 += "<button type=\"button\" class=\"cb-ep-picker-season-tab" + (_0x3404a1 ? " active" : "") + "\" data-sn=\"" + _0x344c8d.season_number + "\">" + _0x3fc25b + "</button>";
    });
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x9f64e9, _0x5af062, "set", "I_CLOUD_BROWSER")) {
      _0x9f64e9.innerHTML = _0x5af062;
    }
    _0x9f64e9.querySelectorAll(".cb-ep-picker-season-tab").forEach(function (_0x55e551) {
      _0x55e551.addEventListener("click", function (_0x3f1e61) {
        _0x3f1e61.stopPropagation();
        const _0x3a98b5 = parseInt(_0x55e551.getAttribute("data-sn"), 10);
        if (isNaN(_0x3a98b5) || !_0x5359d5) {
          return;
        }
        if (_0x5359d5.currentSeason === _0x3a98b5) {
          return;
        }
        _0x5359d5.currentSeason = _0x3a98b5;
        _0x9f64e9.querySelectorAll(".cb-ep-picker-season-tab").forEach(function (_0x10ddd1) {
          _0x10ddd1.classList.toggle("active", parseInt(_0x10ddd1.getAttribute("data-sn"), 10) === _0x3a98b5);
        });
        _0x3dc7cf();
      });
    });
  }
  async function _0x43b7f2(_0x376712, _0x1c2b11) {
    if (!_0x376712) {
      return;
    }
    if (_0x376712.type !== "tv") {
      if (window._showToast) {
        window._showToast("仅剧集支持集数选择", "ℹ️");
      }
      return;
    }
    _0x4d5e45();
    const _0x8506e1 = _0xf683f9();
    const _0x41e103 = _0x8506e1.querySelector("[data-role=\"title\"]");
    const _0x2fec22 = _0x8506e1.querySelector("[data-role=\"tabs\"]");
    const _0x1807ae = _0x8506e1.querySelector("[data-role=\"list\"]");
    if (_0x41e103) {
      _0x41e103.textContent = "正在搜索…";
    }
    if (_0x2fec22) {
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2fec22, "", "set", "I_CLOUD_BROWSER")) {
        _0x2fec22.innerHTML = "";
      }
    }
    if (_0x1807ae) {
      var _0x5eddb2 = "<div class=\"cb-ep-picker-loading\">搜索中…</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1807ae, _0x5eddb2, "set", "I_CLOUD_BROWSER")) {
        _0x1807ae.innerHTML = _0x5eddb2;
      }
    }
    _0x8506e1.classList.add("active");
    _0x347dd4(_0x1c2b11);
    _0x121d53 = function (_0x43535f) {
      if (!_0x32f5b2) {
        return;
      }
      if (_0x32f5b2.contains(_0x43535f.target)) {
        return;
      }
      if (_0x1c2b11 && _0x1c2b11.contains && _0x1c2b11.contains(_0x43535f.target)) {
        return;
      }
      _0x4d5e45();
    };
    setTimeout(function () {
      if (_0x121d53) {
        document.addEventListener("click", _0x121d53, true);
      }
    }, 0);
    _0x47616c = function (_0x124c3d) {
      if (_0x124c3d.key === "Escape") {
        _0x4d5e45();
      }
    };
    document.addEventListener("keydown", _0x47616c);
    try {
      let _0x494586 = _0x376712.id ?? null;
      let _0x5a87ee = _0x376712.title || _0x376712.name || "";
      let _0x590ddc = _0x376712.seriesPoster || _0x376712.poster || null;
      let _0x5c43e0 = _0x376712.backdrop || null;
      let _0x52abcb = null;
      if (_0x494586 == null) {
        const _0x1b2505 = _0x376712.title && String(_0x376712.title).length >= 2 ? _0x376712.title : _0x376712.name;
        if (!_0x1b2505 || String(_0x1b2505).length < 2) {
          if (_0x41e103) {
            _0x41e103.textContent = "无法搜索:缺少关键词";
          }
          if (_0x1807ae) {
            var _0x47dc2c = "<div class=\"cb-ep-picker-loading\">请先通过\"重命名\"修正文件名后重试</div>";
            if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1807ae, _0x47dc2c, "set", "I_CLOUD_BROWSER")) {
              _0x1807ae.innerHTML = _0x47dc2c;
            }
          }
          return;
        }
        const _0x2023b1 = await _0x2336a7(_0x1b2505, "tv", null, 5);
        if (!_0x2023b1 || _0x2023b1.length === 0) {
          if (_0x41e103) {
            _0x41e103.textContent = "未找到剧集";
          }
          if (_0x1807ae) {
            var _0xdcb6f2 = "<div class=\"cb-ep-picker-loading\">请先通过\"重命名\"修正文件名后重试</div>";
            if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1807ae, _0xdcb6f2, "set", "I_CLOUD_BROWSER")) {
              _0x1807ae.innerHTML = _0xdcb6f2;
            }
          }
          return;
        }
        _0x494586 = _0x2023b1[0].id;
        _0x5a87ee = _0x2023b1[0].name || _0x5a87ee;
      }
      try {
        _0x52abcb = await window.pwGetDetails(_0x494586, "tv");
      } catch (_0x17b48e) {}
      if (!_0x52abcb || !_0x52abcb.id) {
        if (_0x41e103) {
          _0x41e103.textContent = _0x5a87ee || "剧集";
        }
        if (_0x1807ae) {
          var _0x215e96 = "<div class=\"cb-ep-picker-loading\">获取季信息失败,请稍后重试</div>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1807ae, _0x215e96, "set", "I_CLOUD_BROWSER")) {
            _0x1807ae.innerHTML = _0x215e96;
          }
        }
        return;
      }
      const _0x6aeea5 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
      if (!_0x590ddc && _0x52abcb.poster_path) {
        _0x590ddc = _0x6aeea5 + "/w780" + _0x52abcb.poster_path;
      }
      if (!_0x5c43e0 && _0x52abcb.backdrop_path) {
        _0x5c43e0 = _0x6aeea5 + "/w1280" + _0x52abcb.backdrop_path;
      }
      _0x5a87ee = _0x52abcb.name || _0x5a87ee;
      const _0x27542b = (_0x52abcb.seasons || []).filter(function (_0x18682e) {
        return _0x18682e.season_number != null && _0x18682e.season_number >= 1;
      });
      const _0x10d5a7 = _0x27542b.length > 0 ? _0x27542b : _0x52abcb.seasons || [];
      let _0xd1b8c5 = null;
      if (_0x376712.season != null && _0x10d5a7.some(function (_0x4ac247) {
        return _0x4ac247.season_number === _0x376712.season;
      })) {
        _0xd1b8c5 = _0x376712.season;
      } else if (_0x10d5a7.length > 0) {
        _0xd1b8c5 = _0x10d5a7[0].season_number;
      }
      if (_0xd1b8c5 == null) {
        if (_0x41e103) {
          _0x41e103.textContent = _0x5a87ee;
        }
        if (_0x1807ae) {
          var _0x4d8fdf = "<div class=\"cb-ep-picker-loading\">此剧无可用季数据</div>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1807ae, _0x4d8fdf, "set", "I_CLOUD_BROWSER")) {
            _0x1807ae.innerHTML = _0x4d8fdf;
          }
        }
        return;
      }
      _0x5359d5 = {
        video: _0x376712,
        tvId: _0x494586,
        seriesName: _0x5a87ee,
        seriesPoster: _0x590ddc,
        seriesBackdrop: _0x5c43e0,
        seasons: _0x10d5a7,
        currentSeason: _0xd1b8c5,
        genres: (_0x52abcb.genres || []).map(function (_0x60b3f3) {
          return _0x60b3f3.name;
        }).join(" / "),
        rating: _0x52abcb.vote_average ? _0x52abcb.vote_average.toFixed(1) : null,
        runtime: _0x52abcb.runtime || _0x52abcb.episode_run_time && _0x52abcb.episode_run_time[0] || 0,
        year: String(_0x52abcb.first_air_date || "").substring(0, 4),
        overview: _0x52abcb.overview || ""
      };
      if (_0x41e103) {
        _0x41e103.textContent = _0x5a87ee;
      }
      _0x108509();
      _0x3dc7cf();
    } catch (_0x2a79bb) {
      console.warn("[CB-Ep] open picker error", _0x2a79bb);
      if (_0x41e103) {
        _0x41e103.textContent = "加载失败";
      }
      if (_0x1807ae) {
        var _0x721b3 = "<div class=\"cb-ep-picker-loading\">" + (_0x2a79bb && _0x2a79bb.message ? _0x2a79bb.message : "未知错误") + "</div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1807ae, _0x721b3, "set", "I_CLOUD_BROWSER")) {
          _0x1807ae.innerHTML = _0x721b3;
        }
      }
    }
  }
  async function _0x1d1287(_0x1740fb, _0x4c09c0) {
    if (!_0x1740fb || !_0x4c09c0) {
      return false;
    }
    try {
      const _0x4017f4 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
      const _0x327c27 = _0x4c09c0.epData && _0x4c09c0.epData.still_path ? _0x4017f4 + "/w300" + _0x4c09c0.epData.still_path : null;
      const _0x412abe = _0x354d3e(_0x4c09c0.season, _0x4c09c0.ep);
      if (!_0x412abe) {
        throw new Error("invalid_episode_spec");
      }
      const _0x3b15bf = _0x4c09c0.epData && _0x4c09c0.epData.name || "";
      const _0x2cfc6 = _0x4c09c0.epData && _0x4c09c0.epData.overview || "";
      await _0x4f86b2({
        videos: [_0x1740fb],
        cloudType: _0x99b214,
        type: "tv",
        tmdbId: _0x4c09c0.tvId,
        title: _0x4c09c0.tvName || _0x1740fb.title || "",
        year: _0x4c09c0.year || _0x1740fb.year || "",
        overview: _0x4c09c0.overview || "",
        genres: _0x4c09c0.genres || "",
        rating: _0x4c09c0.rating || "",
        runtime: _0x4c09c0.runtime || "",
        poster: _0x4c09c0.seriesPoster || "",
        backdrop: _0x4c09c0.seriesBackdrop || "",
        episodeSpecs: [{
          path: _0x1740fb.path,
          sourceKey: _0x1740fb._tmdbSourceKey || "",
          episodeSpec: _0x412abe
        }],
        episodeMetadata: [{
          path: _0x1740fb.path,
          sourceKey: _0x1740fb._tmdbSourceKey || "",
          episodeMetadata: {
            episodeStill: _0x327c27 || "",
            episodeName: _0x3b15bf,
            episodeOverview: _0x2cfc6
          }
        }],
        provenance: "cloud-browser-manual-episode-v2"
      });
      _0x1740fb.id = _0x4c09c0.tvId;
      _0x1740fb.type = "tv";
      _0x1740fb.title = _0x4c09c0.tvName || _0x1740fb.title;
      _0x1740fb.year = _0x4c09c0.year || _0x1740fb.year;
      _0x1740fb.season = _0x4c09c0.season;
      _0x1740fb.episode = _0x4c09c0.ep;
      _0x1740fb.episodeSpec = _0x412abe;
      _0x1740fb.episodeMappingLockedByUser = true;
      _0x1740fb._episodeMappingExplicit = true;
      _0x1740fb.episodeName = _0x3b15bf;
      _0x1740fb.episodeOverview = _0x2cfc6;
      _0x1740fb.episodeStill = _0x327c27;
      _0x1740fb.seriesPoster = _0x4c09c0.seriesPoster || _0x1740fb.seriesPoster || null;
      _0x1740fb.poster = _0x327c27 || _0x1740fb.seriesPoster || _0x1740fb.poster;
      _0x1740fb.backdrop = _0x4c09c0.seriesBackdrop || _0x1740fb.backdrop;
      if (_0x4c09c0.epData && _0x4c09c0.epData.overview) {
        _0x1740fb.desc = _0x4c09c0.epData.overview;
      }
      if (_0x4c09c0.genres) {
        _0x1740fb.genre = _0x4c09c0.genres;
      }
      if (_0x4c09c0.rating) {
        _0x1740fb.rating = _0x4c09c0.rating;
      }
      _0x1740fb.matchMode = "manual";
      _0x3f8796(_0x1740fb, "manual_episode_selection");
      _0x1740fb.tmdbLoaded = true;
      delete _0x1740fb._cbEpUnresolved;
      if (_0x4c09c0.runtime) {
        const _0x484c61 = Math.floor(_0x4c09c0.runtime / 60);
        const _0x29da82 = _0x4c09c0.runtime % 60;
        _0x1740fb.duration = _0x484c61 > 0 ? _0x484c61 + "h " + _0x29da82 + "m" : _0x29da82 + "m";
        _0x1740fb.durationStr = _0x484c61 + ":" + String(_0x29da82).padStart(2, "0") + ":00";
      }
      const _0x522c3d = {
        id: _0x4c09c0.tvId,
        type: "tv",
        title: _0x1740fb.title,
        year: _0x4c09c0.year || _0x1740fb.year,
        poster: _0x4c09c0.seriesPoster,
        backdrop: _0x4c09c0.seriesBackdrop,
        season: _0x4c09c0.season,
        episode: _0x4c09c0.ep,
        episodeSpec: _0x412abe,
        episodeMappingLockedByUser: true,
        _episodeMappingExplicit: true,
        episodeStill: _0x327c27,
        episodeName: _0x1740fb.episodeName,
        episodeOverview: _0x1740fb.episodeOverview,
        seasonPoster: null,
        seriesPoster: _0x4c09c0.seriesPoster,
        matchMode: "manual",
        userPinned: true,
        overview: _0x4c09c0.overview || "",
        rating: _0x1740fb.rating || "--",
        genres: _0x1740fb.genre || "",
        runtime: _0x4c09c0.runtime || 0
      };
      _0x43d073(_0x1740fb, _0x522c3d, "manual_episode_selection");
      try {
        _0x128cf8(_0x1740fb);
      } catch (_0x5a90f8) {}
      if (window.cbCurrentHero && window.cbCurrentHero.path === _0x1740fb.path) {
        try {
          _0x11e623(_0x1740fb);
        } catch (_0x2322e0) {}
      }
      try {
        const _0x24fb50 = document.querySelector(".cb-video-card[data-path=\"" + CSS.escape(_0x1740fb.path) + "\"]");
        if (_0x24fb50) {
          const _0x51323a = _0x24fb50.querySelector(".cb-ep-unresolved-badge");
          if (_0x51323a) {
            _0x51323a.remove();
          }
        }
      } catch (_0x114f4a) {}
      if (window._showToast) {
        const _0xde0bef = String(_0x4c09c0.season).padStart(2, "0");
        const _0x2f4910 = String(_0x4c09c0.ep).padStart(2, "0");
        const _0x4b7920 = _0x1740fb.episodeName ? " · " + _0x1740fb.episodeName : "";
        window._showToast("已设为 S" + _0xde0bef + "E" + _0x2f4910 + _0x4b7920, "✅");
      }
      return true;
    } catch (_0x278788) {
      console.error("[CB-Ep] cbEpApplyToCard error", _0x278788);
      if (window._showToast) {
        window._showToast("集数保存失败，请重试", "❌");
      }
      return false;
    }
  }
  function _0x252b08(_0x3cbb72) {
    const _0x18dc1c = new Map();
    const _0xafe6a7 = [];
    (_0x3cbb72 || []).forEach(function (_0x470925) {
      if (!_0x470925 || !_0x470925.title) {
        return;
      }
      const _0xe67da = String(_0x470925.title).toLowerCase().replace(/[\s·：:!?！？、\-_.]+/g, "");
      if (!_0xe67da) {
        return;
      }
      const _0x2ce30f = [_0xe67da, _0x470925.year || "", _0x470925.strictTV === true ? "strict-tv" : "soft"].join("|");
      const _0x782e76 = _0x18dc1c.get(_0x2ce30f);
      if (_0x782e76) {
        _0x782e76._evidenceSources = _0x782e76._evidenceSources || [_0x782e76.source || "search"];
        if (_0x782e76._evidenceSources.indexOf(_0x470925.source || "search") < 0) {
          _0x782e76._evidenceSources.push(_0x470925.source || "search");
        }
        if (!_0x782e76._nfoOutcome && _0x470925._nfoOutcome) {
          _0x782e76._nfoOutcome = _0x470925._nfoOutcome;
        }
        if (_0x470925.isTV) {
          _0x782e76.isTV = true;
        }
        if (_0x782e76.season == null && _0x470925.season != null) {
          _0x782e76.season = _0x470925.season;
        }
        if (_0x782e76.episode == null && _0x470925.episode != null) {
          _0x782e76.episode = _0x470925.episode;
        }
        if (!_0x782e76.episodeSpec && _0x470925.episodeSpec) {
          _0x782e76.episodeSpec = JSON.parse(JSON.stringify(_0x470925.episodeSpec));
        }
        return;
      }
      _0x470925._evidenceSources = [_0x470925.source || "search"];
      _0x18dc1c.set(_0x2ce30f, _0x470925);
      _0xafe6a7.push(_0x470925);
    });
    return _0xafe6a7;
  }
  function _0x587dde(_0x2facdf, _0x329b31) {
    if (_0x329b31 === "tv") {
      return _0x2facdf && (_0x2facdf.name || _0x2facdf.original_name) || "";
    } else {
      return _0x2facdf && (_0x2facdf.title || _0x2facdf.original_title) || "";
    }
  }
  function _0x1a1c59(_0xffdcfd, _0xca62f9) {
    var _0x98439d = _0xca62f9 === "tv" ? _0xffdcfd && _0xffdcfd.first_air_date : _0xffdcfd && _0xffdcfd.release_date;
    if (_0x98439d) {
      return String(_0x98439d).substring(0, 4);
    } else {
      return "";
    }
  }
  function _0x23d03a(_0x39a595, _0x311ae3) {
    if (!_0x311ae3 || !_0x39a595) {
      return 0;
    }
    const _0x27f5b0 = function (_0x3342dc) {
      var _0x2f3030 = String(_0x3342dc || "").toLowerCase().replace(/[\s·：:!?！？、\-_.]+/g, "");
      try {
        if (window.cb_polaris && window.cb_polaris.scoring && typeof window.cb_polaris.scoring.toSimplified === "function") {
          _0x2f3030 = window.cb_polaris.scoring.toSimplified(_0x2f3030);
        }
      } catch (_0x6cb80c) {}
      return _0x2f3030;
    };
    const _0x2343e0 = _0x27f5b0(_0x39a595);
    if (!_0x2343e0) {
      return 0;
    }
    const _0x31f577 = [_0x311ae3.title, _0x311ae3.name, _0x311ae3.original_title, _0x311ae3.original_name];
    const _0x207624 = _0x311ae3.alternative_titles;
    const _0x44e898 = _0x207624 && (_0x207624.titles || _0x207624.results) || [];
    _0x44e898.forEach(function (_0x5bf4e4) {
      if (_0x5bf4e4 && _0x5bf4e4.title) {
        _0x31f577.push(_0x5bf4e4.title);
      }
    });
    const _0xb52da = _0x311ae3.translations && (_0x311ae3.translations.translations || _0x311ae3.translations.results) || [];
    _0xb52da.forEach(function (_0x4b242a) {
      const _0x5430fe = _0x4b242a && _0x4b242a.data;
      if (!_0x5430fe) {
        return;
      }
      if (_0x5430fe.title) {
        _0x31f577.push(_0x5430fe.title);
      }
      if (_0x5430fe.name) {
        _0x31f577.push(_0x5430fe.name);
      }
    });
    let _0x2b3b06 = 0;
    _0x31f577.forEach(function (_0x4641c2) {
      const _0x2414a2 = _0x27f5b0(_0x4641c2);
      if (!_0x2414a2) {
        return;
      }
      if (_0x2414a2 === _0x2343e0) {
        _0x2b3b06 = Math.max(_0x2b3b06, 1);
      } else if (_0x2414a2.indexOf(_0x2343e0) >= 0 || _0x2343e0.indexOf(_0x2414a2) >= 0) {
        _0x2b3b06 = Math.max(_0x2b3b06, Math.min(_0x2414a2.length, _0x2343e0.length) / Math.max(_0x2414a2.length, _0x2343e0.length) * 0.85);
      }
      _0x2b3b06 = Math.max(_0x2b3b06, _0x3442ae(_0x2343e0, _0x2414a2));
    });
    return _0x2b3b06;
  }
  async function _0x91803c(_0x4d85ea, _0x3ebbd2, _0x9b8a1b) {
    if (!_0x4d85ea || _0x4d85ea.type !== "tv") {
      return _0x4d85ea;
    }
    _0x4d85ea.seriesIdentityStatus = "confirmed";
    const _0x52976b = _0x3ebbd2 || {};
    let _0x8665bf = _0x52976b.episodeSpec ? JSON.parse(JSON.stringify(_0x52976b.episodeSpec)) : null;
    if (!_0x8665bf && _0x52976b.episode != null) {
      const _0x48792d = _0x52976b.season != null ? Number(_0x52976b.season) : null;
      const _0x41668b = Number(_0x52976b.episode);
      _0x8665bf = {
        schemaVersion: 2,
        kind: "episode",
        orderMode: _0x52976b.episodeOrderMode || (_0x48792d != null ? "aired" : "unknown"),
        season: _0x48792d,
        seasonEnd: _0x48792d,
        episodes: Number.isFinite(_0x41668b) ? [_0x41668b] : [],
        entries: Number.isFinite(_0x41668b) ? [{
          season: _0x48792d,
          episode: _0x41668b
        }] : [],
        ranges: [],
        airDate: null,
        isMulti: false,
        isSpecial: _0x48792d === 0,
        confidence: 0.8,
        evidence: [{
          source: "legacy-candidate",
          rule: "scalar_episode"
        }]
      };
    }
    const _0x70f964 = !!_0x8665bf;
    if (_0x8665bf && window.PolarisScrapeModel && typeof window.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
      _0x8665bf = window.PolarisScrapeModel.normalizeEpisodeSpec(_0x8665bf);
    }
    if (!_0x8665bf) {
      _0x4d85ea.episodeMappingStatus = _0x70f964 ? "review_required" : "not_detected";
      if (_0x70f964) {
        _0x4d85ea.episodeMappingReason = "invalid_episode_spec";
      }
      return _0x4d85ea;
    }
    _0x4d85ea.episodeSpec = _0x8665bf;
    _0x4d85ea.episodeOrderMode = _0x8665bf.orderMode || "unknown";
    const _0x3bb4dd = Array.isArray(_0x8665bf.episodes) ? _0x8665bf.episodes.map(Number).filter(Number.isFinite) : [];
    if (_0x8665bf.season != null) {
      _0x4d85ea.season = Number(_0x8665bf.season);
    }
    if (_0x3bb4dd.length) {
      _0x4d85ea.episode = _0x3bb4dd[0];
      _0x4d85ea.episodeEnd = _0x3bb4dd[_0x3bb4dd.length - 1];
    }
    if (_0x8665bf.orderMode === "date") {
      _0x4d85ea.episodeAirDate = _0x8665bf.airDate || null;
      try {
        if (typeof window.pwGetDetails === "function" && _0x4d85ea.id != null && _0x8665bf.airDate) {
          const _0x3cf3e9 = await window.pwGetDetails(_0x4d85ea.id, "tv");
          const _0x15f760 = _0x3cf3e9 && Array.isArray(_0x3cf3e9.seasons) ? _0x3cf3e9.seasons : [];
          const _0x5a5ad1 = String(_0x8665bf.airDate).slice(0, 4);
          const _0x284ec6 = _0x15f760.filter(function (_0x4306f7) {
            const _0xc10ae2 = Number(_0x4306f7 && _0x4306f7.season_number);
            if (!Number.isFinite(_0xc10ae2) || _0xc10ae2 < 0) {
              return false;
            }
            const _0x2d7e7a = String(_0x4306f7 && _0x4306f7.air_date || "").slice(0, 4);
            return _0x2d7e7a === _0x5a5ad1 || _0x2d7e7a === String(Number(_0x5a5ad1) - 1);
          }).slice(0, 3);
          for (let _0xe3fb3c = 0; _0xe3fb3c < _0x284ec6.length; _0xe3fb3c++) {
            const _0x4b959a = Number(_0x284ec6[_0xe3fb3c].season_number);
            const _0x90711b = await _0x516d80(_0x4d85ea.id, _0x4b959a);
            if (_0x90711b && _0x90711b.__failed === true) {
              if (_0x90711b.transient === true) {
                _0x4d85ea.episodeMappingStatus = "lookup_failed";
                _0x4d85ea.episodeMappingReason = "season_metadata_transient";
                return _0x4d85ea;
              }
              continue;
            }
            const _0x2af11e = _0x90711b && Array.isArray(_0x90711b.episodes) ? _0x90711b.episodes : [];
            const _0x9d4ac5 = _0x2af11e.find(function (_0x52e76d) {
              return _0x52e76d && String(_0x52e76d.air_date || "") === String(_0x8665bf.airDate);
            });
            if (_0x9d4ac5) {
              _0x4d85ea.season = _0x4b959a;
              _0x4d85ea.episode = Number(_0x9d4ac5.episode_number);
              _0x4d85ea.episodeName = _0x9d4ac5.name || "";
              _0x4d85ea.episodeOverview = _0x9d4ac5.overview || "";
              if (_0x9d4ac5.still_path) {
                _0x4d85ea.episodeStill = _0x9b8a1b + "/w300" + _0x9d4ac5.still_path;
              }
              _0x4d85ea.episodeItems = [{
                season: _0x4b959a,
                episode: Number(_0x9d4ac5.episode_number),
                originalAbsoluteEpisode: null,
                name: _0x9d4ac5.name || "",
                overview: _0x9d4ac5.overview || "",
                still: _0x9d4ac5.still_path ? _0x9b8a1b + "/w300" + _0x9d4ac5.still_path : null
              }];
              _0x4d85ea.episodeMappingStatus = "mapped";
              _0x4d85ea.episodeMappingReason = "air_date_matched";
              return _0x4d85ea;
            }
          }
        }
      } catch (_0x25bcba) {}
      _0x4d85ea.episodeMappingStatus = "review_required";
      return _0x4d85ea;
    }
    if (!_0x3bb4dd.length) {
      _0x4d85ea.episodeMappingStatus = "not_detected";
      return _0x4d85ea;
    }
    const _0x9e1913 = 32;
    const _0x5a5775 = Array.isArray(_0x8665bf.ranges) ? _0x8665bf.ranges : [];
    const _0x27642b = Array.isArray(_0x8665bf.entries) && _0x8665bf.entries.length ? _0x8665bf.entries.map(function (_0x4afacc) {
      return {
        season: _0x4afacc.season,
        episode: Number(_0x4afacc.episode)
      };
    }) : _0x3bb4dd.map(function (_0x1cae7e) {
      return {
        season: _0x8665bf.season,
        episode: Number(_0x1cae7e)
      };
    });
    let _0x26290c = [];
    let _0x11c134 = 0;
    let _0x49e835 = 0;
    let _0x5a5dd1 = false;
    let _0x58e9ad = [];
    let _0x28e677 = [];
    let _0xda6412 = Object.create(null);
    function _0x2e623c(_0x18849f, _0xf7e06a) {
      const _0x56c887 = Number(_0x18849f.season) > Number(_0xf7e06a.seasonStart) || Number(_0x18849f.season) === Number(_0xf7e06a.seasonStart) && Number(_0x18849f.episode) >= Number(_0xf7e06a.episodeStart);
      const _0x54dd91 = Number(_0x18849f.season) < Number(_0xf7e06a.seasonEnd) || Number(_0x18849f.season) === Number(_0xf7e06a.seasonEnd) && Number(_0x18849f.episode) <= Number(_0xf7e06a.episodeEnd);
      return _0x56c887 && _0x54dd91;
    }
    function _0x25a19b(_0x3319fa) {
      const _0x585ae0 = Object.create(null);
      const _0x3a7572 = [];
      (_0x3319fa || []).forEach(function (_0x2c492c) {
        if (!_0x2c492c || !Number.isFinite(Number(_0x2c492c.episode))) {
          return;
        }
        const _0x3e4088 = _0x2c492c.season == null ? null : Number(_0x2c492c.season);
        if (_0x2c492c.season != null && !Number.isFinite(_0x3e4088)) {
          return;
        }
        const _0x2d3f35 = String(_0x3e4088 == null ? "" : _0x3e4088) + ":" + String(Number(_0x2c492c.episode));
        if (_0x585ae0[_0x2d3f35]) {
          return;
        }
        _0x585ae0[_0x2d3f35] = true;
        _0x3a7572.push(Object.assign({}, _0x2c492c, {
          season: _0x3e4088,
          episode: Number(_0x2c492c.episode)
        }));
      });
      return _0x3a7572;
    }
    async function _0x30b446(_0x1fef26) {
      const _0x2a4c6f = Array.from(new Set((_0x1fef26 || []).map(Number).filter(Number.isFinite)));
      _0x58e9ad = await Promise.all(_0x2a4c6f.map(async function (_0x4b9f73) {
        return {
          season: _0x4b9f73,
          data: await _0x516d80(_0x4d85ea.id, _0x4b9f73)
        };
      }));
      _0x28e677 = _0x58e9ad.filter(function (_0x84fd3d) {
        return _0x84fd3d && _0x84fd3d.data && _0x84fd3d.data.__failed === true;
      });
      _0xda6412 = Object.create(null);
      _0x58e9ad.forEach(function (_0x1c3892) {
        _0xda6412[_0x1c3892.season] = _0x1c3892.data;
      });
    }
    function _0x584792() {
      const _0x5b8903 = _0x28e677.find(function (_0x21e25a) {
        return _0x21e25a && _0x21e25a.data && _0x21e25a.data.transient === true;
      });
      if (!_0x5b8903) {
        return false;
      }
      _0x4d85ea.episodeMappingStatus = "lookup_failed";
      _0x4d85ea.episodeMappingReason = "season_metadata_transient";
      _0x4d85ea.episodeMappingFailure = {
        season: _0x5b8903.season,
        reason: String(_0x5b8903.data.reason || "season_lookup_failed")
      };
      return true;
    }
    if (_0x8665bf.orderMode === "absolute") {
      const _0x1f2dab = Object.create(null);
      const _0x3317e0 = [];
      function _0x341595(_0x3a2807) {
        const _0x483c36 = Number(_0x3a2807);
        if (!Number.isInteger(_0x483c36) || _0x483c36 < 0 || _0x1f2dab[_0x483c36]) {
          return;
        }
        _0x1f2dab[_0x483c36] = true;
        _0x3317e0.push(_0x483c36);
      }
      _0x5a5775.forEach(function (_0x4cc6cb) {
        const _0x208d33 = Number(_0x4cc6cb.episodeStart);
        const _0xfe7985 = Number(_0x4cc6cb.episodeEnd);
        for (let _0x1a79ef = _0x208d33; _0x1a79ef <= _0xfe7985 && _0x3317e0.length <= _0x9e1913; _0x1a79ef++) {
          _0x341595(_0x1a79ef);
        }
      });
      _0x27642b.forEach(function (_0x4b95ec) {
        _0x341595(_0x4b95ec.episode);
      });
      _0x3317e0.sort(function (_0x13f2b7, _0x924df4) {
        return _0x13f2b7 - _0x924df4;
      });
      if (_0x3317e0.length > _0x9e1913) {
        _0x4d85ea.episodeMappingStatus = "review_required";
        _0x4d85ea.episodeMappingReason = "episode_range_too_large";
        return _0x4d85ea;
      }
      _0x11c134 = _0x3317e0.length;
      let _0x5047dd = [];
      const _0x4eb13b = [];
      if (_0x4d85ea.tvdbId != null && window.cb_polaris && window.cb_polaris.sources && typeof window.cb_polaris.sources.xemRemapAbsoluteEpisode === "function") {
        const _0x11dd83 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.xem || {};
        if (_0x11dd83.enabled !== false) {
          _0x5047dd = await Promise.all(_0x3317e0.map(async function (_0x11f2a8) {
            try {
              const _0x3fde17 = await window.cb_polaris.sources.xemRemapAbsoluteEpisode(_0x4d85ea.tvdbId, _0x11f2a8);
              if (_0x3fde17 && _0x3fde17.__failed === true) {
                _0x4eb13b.push({
                  absoluteEpisode: Number(_0x11f2a8),
                  transient: _0x3fde17.transient === true,
                  reason: String(_0x3fde17.reason || "xem_mapping_failed")
                });
                return null;
              }
              if (!_0x3fde17 || _0x3fde17.season == null || _0x3fde17.episode == null) {
                return null;
              }
              return {
                season: Number(_0x3fde17.season),
                episode: Number(_0x3fde17.episode),
                originalAbsoluteEpisode: Number(_0x11f2a8)
              };
            } catch (_0xb375c6) {
              _0x4eb13b.push({
                absoluteEpisode: Number(_0x11f2a8),
                transient: true,
                reason: "xem_mapping_exception"
              });
              return null;
            }
          }));
        }
      }
      const _0x4e9010 = _0x4eb13b.find(function (_0x1a7803) {
        return _0x1a7803 && _0x1a7803.transient === true;
      });
      if (_0x4e9010) {
        _0x4d85ea.episodeMappingStatus = "lookup_failed";
        _0x4d85ea.episodeMappingReason = "absolute_mapping_transient";
        _0x4d85ea.episodeMappingFailure = _0x4e9010;
        return _0x4d85ea;
      }
      _0x26290c = _0x25a19b(_0x5047dd);
      if (!_0x26290c.length && _0x3317e0.length) {
        try {
          if (typeof window.pwGetDetails === "function" && _0x4d85ea.id != null) {
            const _0x68954a = await window.pwGetDetails(_0x4d85ea.id, "tv");
            const _0x3c3fc6 = (_0x68954a && Array.isArray(_0x68954a.seasons) ? _0x68954a.seasons : []).filter(function (_0x1e6239) {
              return Number.isFinite(Number(_0x1e6239 && _0x1e6239.season_number)) && Number(_0x1e6239.season_number) > 0 && Number(_0x1e6239.episode_count) > 0;
            }).sort(function (_0x5be17c, _0x11bc5e) {
              return Number(_0x5be17c.season_number) - Number(_0x11bc5e.season_number);
            });
            if (_0x3c3fc6.length) {
              let _0x55d8aa = 0;
              _0x3c3fc6.forEach(function (_0x4dfe27) {
                _0x55d8aa = Math.max(_0x55d8aa, Number(_0x4dfe27.episode_count) || 0);
              });
              const _0x31efd5 = Number(_0x3317e0[0]);
              if (_0x3c3fc6.length === 1 || _0x31efd5 > _0x55d8aa) {
                const _0x34a1f1 = [];
                _0x3317e0.forEach(function (_0x277711) {
                  let _0x3103c4 = 0;
                  for (let _0x3979cc = 0; _0x3979cc < _0x3c3fc6.length; _0x3979cc++) {
                    const _0x3bc625 = Number(_0x3c3fc6[_0x3979cc].episode_count) || 0;
                    if (_0x277711 > _0x3103c4 && _0x277711 <= _0x3103c4 + _0x3bc625) {
                      _0x34a1f1.push({
                        season: Number(_0x3c3fc6[_0x3979cc].season_number),
                        episode: _0x277711 - _0x3103c4,
                        originalAbsoluteEpisode: Number(_0x277711)
                      });
                      return;
                    }
                    _0x3103c4 += _0x3bc625;
                  }
                });
                if (_0x34a1f1.length) {
                  _0x26290c = _0x25a19b(_0x34a1f1);
                }
              }
            }
          }
        } catch (_0x54e9f7) {}
      }
      _0x49e835 = Math.max(0, _0x11c134 - _0x26290c.length);
      if (!_0x26290c.length) {
        _0x4d85ea.episodeMappingStatus = "review_required";
        _0x4d85ea.episodeMappingReason = "absolute_mapping_unresolved";
        return _0x4d85ea;
      }
      _0x4d85ea.mappedFromAbsoluteEpisodes = _0x26290c.map(function (_0x1ce9b0) {
        return _0x1ce9b0.originalAbsoluteEpisode;
      });
      _0x4d85ea.mappedFromAbsoluteEpisode = _0x4d85ea.mappedFromAbsoluteEpisodes[0];
      _0x4d85ea.season = Number(_0x26290c[0].season);
      _0x4d85ea.episode = Number(_0x26290c[0].episode);
      await _0x30b446(_0x26290c.map(function (_0x52ef14) {
        return _0x52ef14.season;
      }));
      if (_0x584792()) {
        return _0x4d85ea;
      }
    } else if (_0x8665bf.orderMode === "aired") {
      if (_0x27642b.some(function (_0x2fe3e0) {
        return _0x2fe3e0.season == null;
      })) {
        _0x4d85ea.episodeMappingStatus = "review_required";
        return _0x4d85ea;
      }
      const _0x1767d5 = new Set(_0x27642b.map(function (_0x3b2113) {
        return Number(_0x3b2113.season);
      }));
      _0x5a5775.forEach(function (_0x5d184f) {
        for (let _0x16f57c = Number(_0x5d184f.seasonStart); _0x16f57c <= Number(_0x5d184f.seasonEnd) && _0x1767d5.size <= _0x9e1913; _0x16f57c++) {
          _0x1767d5.add(_0x16f57c);
        }
      });
      const _0xe6e698 = Array.from(_0x1767d5);
      if (_0xe6e698.length > _0x9e1913) {
        _0x4d85ea.episodeMappingStatus = "review_required";
        _0x4d85ea.episodeMappingReason = "episode_range_too_large";
        return _0x4d85ea;
      }
      await _0x30b446(_0xe6e698);
      if (_0x584792()) {
        return _0x4d85ea;
      }
      let _0x5d8cf5 = _0x27642b.filter(function (_0x328690) {
        return !_0x5a5775.some(function (_0x574e41) {
          return _0x2e623c(_0x328690, _0x574e41);
        });
      });
      _0x5a5775.forEach(function (_0x33e4c3) {
        let _0x128ac9 = false;
        let _0x25fbbc = false;
        for (let _0xc8a05f = Number(_0x33e4c3.seasonStart); _0xc8a05f <= Number(_0x33e4c3.seasonEnd); _0xc8a05f++) {
          const _0x3627ad = _0xda6412[_0xc8a05f];
          if (!_0x3627ad || !Array.isArray(_0x3627ad.episodes)) {
            _0x5a5dd1 = true;
            continue;
          }
          _0x3627ad.episodes.forEach(function (_0x517d0c) {
            const _0x4c05bd = Number(_0x517d0c && _0x517d0c.episode_number);
            if (!Number.isFinite(_0x4c05bd)) {
              return;
            }
            if (_0xc8a05f === Number(_0x33e4c3.seasonStart) && _0x4c05bd < Number(_0x33e4c3.episodeStart)) {
              return;
            }
            if (_0xc8a05f === Number(_0x33e4c3.seasonEnd) && _0x4c05bd > Number(_0x33e4c3.episodeEnd)) {
              return;
            }
            if (_0xc8a05f === Number(_0x33e4c3.seasonStart) && _0x4c05bd === Number(_0x33e4c3.episodeStart)) {
              _0x128ac9 = true;
            }
            if (_0xc8a05f === Number(_0x33e4c3.seasonEnd) && _0x4c05bd === Number(_0x33e4c3.episodeEnd)) {
              _0x25fbbc = true;
            }
            _0x5d8cf5.push({
              season: _0xc8a05f,
              episode: _0x4c05bd
            });
          });
        }
        if (!_0x128ac9 || !_0x25fbbc) {
          _0x5a5dd1 = true;
        }
      });
      _0x26290c = _0x25a19b(_0x5d8cf5).sort(function (_0x2c034d, _0x52ff52) {
        if (_0x2c034d.season === _0x52ff52.season) {
          return _0x2c034d.episode - _0x52ff52.episode;
        } else {
          return _0x2c034d.season - _0x52ff52.season;
        }
      });
      if (_0x26290c.length > _0x9e1913) {
        _0x4d85ea.episodeMappingStatus = "review_required";
        _0x4d85ea.episodeMappingReason = "episode_range_too_large";
        return _0x4d85ea;
      }
      _0x11c134 = _0x26290c.length;
      if (!_0x26290c.length) {
        _0x4d85ea.episodeMappingStatus = _0x5a5dd1 ? "review_required" : "not_found";
        if (_0x5a5dd1) {
          _0x4d85ea.episodeMappingReason = "episode_range_expansion_incomplete";
        }
        return _0x4d85ea;
      }
    } else {
      _0x4d85ea.episodeMappingStatus = "review_required";
      return _0x4d85ea;
    }
    try {
      const _0x312977 = [];
      _0x26290c.forEach(function (_0x2405d1) {
        const _0x3c2d1b = _0xda6412[Number(_0x2405d1.season)];
        if (!_0x3c2d1b || !Array.isArray(_0x3c2d1b.episodes)) {
          return;
        }
        const _0x5ccce8 = _0x3c2d1b.episodes.find(function (_0x4f4fbb) {
          return Number(_0x4f4fbb.episode_number) === Number(_0x2405d1.episode);
        });
        if (!_0x5ccce8) {
          return;
        }
        _0x312977.push({
          season: Number(_0x2405d1.season),
          episode: Number(_0x2405d1.episode),
          originalAbsoluteEpisode: _0x2405d1.originalAbsoluteEpisode != null ? Number(_0x2405d1.originalAbsoluteEpisode) : null,
          name: _0x5ccce8.name || "",
          overview: _0x5ccce8.overview || "",
          still: _0x5ccce8.still_path ? _0x9b8a1b + "/w300" + _0x5ccce8.still_path : null
        });
      });
      _0x4d85ea.episodeItems = _0x312977;
      if (_0x312977.length) {
        const _0x172403 = _0x312977[0];
        if (_0x172403.still) {
          _0x4d85ea.episodeStill = _0x172403.still;
        }
        _0x4d85ea.episodeName = _0x172403.name;
        _0x4d85ea.episodeOverview = _0x172403.overview;
      }
      if (!_0x4d85ea.episodeStill && _0x58e9ad.length && _0x58e9ad[0].data && _0x58e9ad[0].data.seasonPoster) {
        _0x4d85ea.seasonPoster = _0x9b8a1b + "/w500" + _0x58e9ad[0].data.seasonPoster;
      }
      const _0x5800e3 = _0x49e835 > 0 || _0x5a5dd1;
      _0x4d85ea.episodeMappingStatus = _0x312977.length === _0x11c134 && !_0x5800e3 ? "mapped" : _0x312977.length ? "partially_mapped" : _0x5800e3 ? "review_required" : "not_found";
      if (_0x49e835) {
        _0x4d85ea.episodeMappingReason = "absolute_mapping_incomplete";
      } else if (_0x5a5dd1) {
        _0x4d85ea.episodeMappingReason = "episode_range_expansion_incomplete";
      }
    } catch (_0x19cbc4) {
      _0x4d85ea.episodeMappingStatus = "lookup_failed";
    }
    return _0x4d85ea;
  }
  async function _0x2cede9(_0x4fee18, _0x25666f, _0x3f2a81) {
    try {
      if (!window.PLAYER_CONFIG || !window.PLAYER_CONFIG.scraping || !window.PLAYER_CONFIG.scraping.fieldMerge || window.PLAYER_CONFIG.scraping.fieldMerge.enabled !== true || !window.cb_polaris || !window.cb_polaris.merge || typeof window.cb_polaris.merge.mergeAll !== "function") {
        return _0x4fee18;
      }
      var _0x5395cc = {};
      if (_0x25666f && (_0x25666f.imdb_id || _0x25666f.malId || _0x25666f.aniDbId || _0x25666f.aniListId) && window.cb_polaris.sources && typeof window.cb_polaris.sources.lookupAnimeByAnyId === "function") {
        try {
          var _0x2a07bb = await window.cb_polaris.sources.lookupAnimeByAnyId({
            imdb_id: _0x25666f.imdb_id || null,
            mal_id: _0x25666f.malId || null,
            anidb_id: _0x25666f.aniDbId || null,
            anilist_id: _0x25666f.aniListId || null
          });
          if (_0x2a07bb) {
            _0x5395cc.animeMap = _0x2a07bb;
          }
        } catch (_0x462734) {}
      }
      try {
        if (window.cb_polaris.quality && typeof window.cb_polaris.quality.parseExtendedTags === "function") {
          var _0x38ca58 = _0x3f2a81 && (_0x3f2a81.filePath || _0x3f2a81.fileName || _0x3f2a81.title) || "";
          var _0x284884 = _0x38ca58 ? window.cb_polaris.quality.parseExtendedTags(_0x38ca58) : null;
          if (_0x284884 && Object.keys(_0x284884).length) {
            _0x5395cc.qualityTags = _0x284884;
          }
        }
      } catch (_0x3b9532) {}
      if (Object.keys(_0x5395cc).length) {
        var _0x54608a = window.cb_polaris.merge.mergeAll(_0x4fee18, _0x5395cc);
        if (_0x54608a && typeof _0x54608a === "object") {
          Object.assign(_0x4fee18, _0x54608a);
        }
      }
    } catch (_0xbc8830) {}
    return _0x4fee18;
  }
  async function _0x49e30c(_0x5a9854, _0x378538, _0x490639) {
    const _0xd139df = Number(window.__pwTmdbNetFail || 0);
    const _0x1b2b8d = Array.isArray(_0x490639) ? _0x490639 : typeof _0x24668c !== "undefined" && Array.isArray(_0x24668c) ? _0x24668c : [];
    try {
      const _0x253073 = [];
      const _0x14c12c = _0x5a9854.strictTV === true ? "tv" : _0x5a9854.isTV ? "tv" : "movie";
      const _0x2b1cc3 = _0x14c12c === "tv" ? "movie" : "tv";
      async function _0x1b290a(_0x586248) {
        const _0x59fd48 = [];
        const _0xadf900 = Object.create(null);
        function _0x33bfb3(_0x57651a) {
          (_0x57651a || []).forEach(function (_0x422033) {
            const _0x354192 = _0x422033 && Number(_0x422033.id);
            if (!Number.isInteger(_0x354192) || _0x354192 <= 0 || _0xadf900[_0x354192]) {
              return;
            }
            _0xadf900[_0x354192] = true;
            _0x59fd48.push(_0x422033);
          });
        }
        if (_0x5a9854.year) {
          _0x33bfb3(await _0x2336a7(_0x5a9854.title, _0x586248, _0x5a9854.year, _0x4a27c5));
        }
        _0x33bfb3(await _0x2336a7(_0x5a9854.title, _0x586248, null, _0x4a27c5));
        return _0x59fd48;
      }
      const _0x42993a = Number(window.__pwTmdbNetFail || 0);
      const _0x547571 = await Promise.all([_0x1b290a(_0x14c12c), _0x5a9854.strictTV === true ? Promise.resolve([]) : _0x1b290a(_0x2b1cc3)]);
      if (Number(window.__pwTmdbNetFail || 0) > _0x42993a) {
        return _0x2414ce({
          status: "transient_fail",
          reason: "tmdb_candidate_pool_incomplete",
          score: 0,
          candidates: []
        }, {
          _candidateTitle: _0x5a9854.title,
          _candidateSource: _0x5a9854.source,
          _source: "tmdb-search"
        });
      }
      const _0x1eb916 = _0x547571[0];
      const _0x13f091 = _0x547571[1];
      _0x1eb916.forEach(function (_0x387062) {
        _0x253073.push({
          result: _0x387062,
          type: _0x14c12c
        });
      });
      _0x13f091.forEach(function (_0x1c0b3d) {
        _0x253073.push({
          result: _0x1c0b3d,
          type: _0x2b1cc3
        });
      });
      const _0xfcb386 = Object.create(null);
      let _0x233ac5 = _0x253073.filter(function (_0x50b25d) {
        const _0x5a6d5f = _0x50b25d.type + ":" + String(_0x50b25d.result && _0x50b25d.result.id || "");
        if (!_0x50b25d.result || !_0x50b25d.result.id || _0xfcb386[_0x5a6d5f]) {
          return false;
        }
        _0xfcb386[_0x5a6d5f] = true;
        return true;
      }).map(function (_0xca667e) {
        const _0x17bd8e = _0x55cf8c(_0x5a9854.title, _0x5a9854.year, _0xca667e.result, _0xca667e.type);
        return {
          id: _0xca667e.result.id,
          type: _0xca667e.type,
          result: _0xca667e.result,
          title: _0x587dde(_0xca667e.result, _0xca667e.type),
          year: _0x1a1c59(_0xca667e.result, _0xca667e.type),
          score: _0x17bd8e.score,
          detail: _0x17bd8e,
          family: _0x112659(_0x5a9854.source),
          details: null
        };
      }).sort(function (_0x42ae81, _0x3bf792) {
        return _0x3bf792.score - _0x42ae81.score;
      });
      if (!_0x233ac5.length) {
        return null;
      }
      const _0x3b4f85 = _0x233ac5.slice(0, Math.min(5, _0x233ac5.length));
      const _0x3fae00 = new Set(_0x3b4f85.map(function (_0x3f752f) {
        return _0x3f752f.type + ":" + String(_0x3f752f.id);
      }));
      const _0x48af52 = Number(window.__pwTmdbNetFail || 0);
      let _0xf19fe6 = false;
      await Promise.all(_0x3b4f85.map(async function (_0x36f9ee) {
        try {
          const _0x292a6b = await window.pwGetDetails(_0x36f9ee.id, _0x36f9ee.type);
          _0x36f9ee.details = _0x292a6b && Number(_0x292a6b.id) === Number(_0x36f9ee.id) ? _0x292a6b : null;
        } catch (_0x42fece) {
          _0xf19fe6 = true;
          _0x36f9ee.details = null;
        }
        if (_0x36f9ee.score < _0x16b082().accept && _0x36f9ee.details) {
          const _0x24cbc1 = _0x23d03a(_0x5a9854.title, _0x36f9ee.details);
          if (_0x24cbc1 >= 0.75) {
            _0x36f9ee.score = Math.max(_0x36f9ee.score, _0x24cbc1);
          }
        }
      }));
      if (_0xf19fe6 || Number(window.__pwTmdbNetFail || 0) > _0x48af52) {
        return _0x2414ce({
          status: "transient_fail",
          reason: "tmdb_candidate_details_incomplete",
          score: 0,
          candidates: []
        }, {
          _candidateTitle: _0x5a9854.title,
          _candidateSource: _0x5a9854.source,
          _source: "tmdb-search"
        });
      }
      _0x233ac5 = _0x233ac5.filter(function (_0x229e04) {
        return !_0x3fae00.has(_0x229e04.type + ":" + String(_0x229e04.id)) || !!_0x229e04.details;
      });
      if (!_0x233ac5.length) {
        return _0x2414ce({
          status: "rejected",
          reason: "tmdb_detail_verification_failed",
          score: 0,
          candidates: []
        }, {
          _candidateTitle: _0x5a9854.title,
          _candidateSource: _0x5a9854.source,
          _source: "tmdb-search"
        });
      }
      try {
        var _0x5e2d04 = String(_0x5a9854.title || "").toLowerCase().replace(/[\s·：:!?！？、\-_.]+/g, "");
        var _0x11a5e7 = 0;
        if (_0x5e2d04) {
          for (var _0x389b84 = 0; _0x389b84 < _0x1b2b8d.length && _0x389b84 < 400; _0x389b84++) {
            var _0x39840b = _0x1b2b8d[_0x389b84];
            var _0x3d422b = String(_0x39840b && (_0x39840b._parsedTitle || _0x39840b.title) || "").toLowerCase().replace(/[\s·：:!?！？、\-_.]+/g, "");
            if (!_0x3d422b || _0x3d422b !== _0x5e2d04) {
              continue;
            }
            var _0x29f8a6 = Number(_0x39840b && (_0x39840b._parsedEpisode ?? _0x39840b.episode));
            if (Number.isFinite(_0x29f8a6) && _0x29f8a6 > _0x11a5e7 && _0x29f8a6 < 10000) {
              _0x11a5e7 = _0x29f8a6;
            }
          }
        }
        var _0x6d944 = null;
        if (_0x5a9854.filePath) {
          for (var _0x32f869 = 0; _0x32f869 < _0x1b2b8d.length; _0x32f869++) {
            if (_0x1b2b8d[_0x32f869] && _0x1b2b8d[_0x32f869].path === _0x5a9854.filePath) {
              _0x6d944 = _0x1b2b8d[_0x32f869];
              break;
            }
          }
        }
        var _0x1911c5 = /动漫|動漫|动画|動畫|番剧|番劇|anime/i.test(String(_0x5a9854.filePath || ""));
        var _0x29edc0 = Number(_0x5a9854.episode);
        var _0xc4333 = Number(_0x5a9854.season);
        for (var _0x49e4e5 = 0; _0x49e4e5 < _0x233ac5.length; _0x49e4e5++) {
          var _0x5ccc79 = _0x233ac5[_0x49e4e5];
          var _0x58e502 = _0x5ccc79.details;
          if (!_0x58e502) {
            continue;
          }
          if (_0x5ccc79.type === "tv") {
            var _0x1d841d = Number(_0x58e502.number_of_episodes);
            var _0xdf42b3 = Number(_0x58e502.number_of_seasons);
            if (Number.isFinite(_0x1d841d) && _0x1d841d > 0) {
              if (Number.isFinite(_0x29edc0) && _0x29edc0 > _0x1d841d) {
                _0x5ccc79.score -= 0.2;
              } else if (_0x11a5e7 > _0x1d841d) {
                _0x5ccc79.score -= 0.12;
              }
            }
            if (Number.isFinite(_0xdf42b3) && _0xdf42b3 > 0 && Number.isFinite(_0xc4333) && _0xc4333 > _0xdf42b3) {
              _0x5ccc79.score -= 0.15;
            }
          }
          var _0x4544c4 = Array.isArray(_0x58e502.genres) ? _0x58e502.genres : [];
          if (_0x1911c5 && _0x4544c4.length) {
            var _0x574fbf = false;
            for (var _0x5be1ee = 0; _0x5be1ee < _0x4544c4.length; _0x5be1ee++) {
              if (Number(_0x4544c4[_0x5be1ee] && _0x4544c4[_0x5be1ee].id) === 16) {
                _0x574fbf = true;
                break;
              }
            }
            _0x5ccc79.score += _0x574fbf ? 0.05 : -0.03;
          }
          if (_0x5ccc79.type === "movie" && _0x6d944) {
            var _0x1d3d47 = Number(_0x58e502.runtime);
            var _0x48c0d4 = Number(_0x6d944.probedDurationSec);
            if (Number.isFinite(_0x1d3d47) && _0x1d3d47 > 0 && Number.isFinite(_0x48c0d4) && _0x48c0d4 > 60) {
              var _0x25b35d = Math.abs(_0x48c0d4 / 60 - _0x1d3d47) / _0x1d3d47;
              if (_0x25b35d <= 0.1) {
                _0x5ccc79.score += 0.08;
              } else if (_0x25b35d > 0.35) {
                _0x5ccc79.score -= 0.15;
              }
            }
          }
          if (_0x5ccc79.score < 0) {
            _0x5ccc79.score = 0;
          }
          if (_0x5ccc79.score > 1) {
            _0x5ccc79.score = 1;
          }
        }
      } catch (_0x43b411) {}
      _0x233ac5.sort(function (_0x536332, _0x20ac43) {
        return _0x20ac43.score - _0x536332.score;
      });
      if (!_0x5a9854.year && _0x233ac5[0].detail.exactMatch >= 0.99 && (!_0x233ac5[1] || _0x233ac5[0].score - _0x233ac5[1].score > _0x16b082().exactNoYearMargin)) {
        _0x233ac5[0].score = Math.max(_0x233ac5[0].score, 0.95);
      }
      function _0x1ede90() {
        const _0x2cff18 = Array.isArray(_0x5a9854._evidenceSources) && _0x5a9854._evidenceSources.length ? _0x5a9854._evidenceSources : [_0x5a9854.source || "search"];
        const _0x20bdc4 = [];
        _0x233ac5.forEach(function (_0x2585e4) {
          _0x2cff18.forEach(function (_0xf24911) {
            const _0x2157df = _0x112659(_0xf24911);
            _0x20bdc4.push({
              id: _0x2585e4.id,
              type: _0x2585e4.type,
              title: _0x2585e4.title,
              year: _0x2585e4.year,
              score: _0x2585e4.score,
              family: _0x2157df,
              dependencyId: _0x2157df === "nfo" ? "nfo-sidecar" : _0x2157df === "douban" ? "title-discovery" : "title:" + String(_0x5a9854.title || "").toLowerCase().replace(/[\s·：:!?！？、\-_.]+/g, ""),
              detail: _0x2585e4.detail
            });
          });
        });
        return _0x20bdc4;
      }
      function _0x4cfcdf() {
        return _0x233ac5.slice(0, 8).map(function (_0xcbd5e2) {
          var _0x5ea944 = _0xcbd5e2.result || {};
          var _0x2a5776 = _0xcbd5e2.details || {};
          return {
            id: _0xcbd5e2.id,
            type: _0xcbd5e2.type,
            score: Number(_0xcbd5e2.score || 0),
            title: _0xcbd5e2.title,
            year: _0xcbd5e2.year,
            original_title: _0x5ea944.original_title || _0x5ea944.original_name || "",
            original_language: _0x5ea944.original_language || _0x2a5776.original_language || "",
            overview: String(_0x5ea944.overview || _0x2a5776.overview || "").slice(0, 120),
            genre_ids: Array.isArray(_0x5ea944.genre_ids) ? _0x5ea944.genre_ids : Array.isArray(_0x2a5776.genres) ? _0x2a5776.genres.map(function (_0x2ad11c) {
              return _0x2ad11c && _0x2ad11c.id;
            }) : [],
            vote_count: Number(_0x5ea944.vote_count || _0x2a5776.vote_count || 0),
            popularity: Number(_0x5ea944.popularity || 0),
            number_of_episodes: _0x2a5776.number_of_episodes != null ? Number(_0x2a5776.number_of_episodes) : null,
            number_of_seasons: _0x2a5776.number_of_seasons != null ? Number(_0x2a5776.number_of_seasons) : null,
            origin_country: Array.isArray(_0x2a5776.origin_country) ? _0x2a5776.origin_country : []
          };
        });
      }
      let _0x4876de = _0x177080.decideSearch({
        queryYear: _0x5a9854.year,
        candidates: _0x1ede90(),
        thresholds: _0x16b082()
      });
      if (_0x4876de.status !== "accepted" || !_0x4876de.best) {
        return _0x2414ce(_0x4876de, {
          _candidateTitle: _0x5a9854.title,
          _candidateSource: _0x5a9854.source,
          _source: "tmdb-search",
          _scoredPool: _0x4cfcdf()
        });
      }
      const _0x18df99 = _0x233ac5.find(function (_0x3ba000) {
        return Number(_0x3ba000.id) === Number(_0x4876de.best.id) && _0x3ba000.type === _0x4876de.best.type;
      });
      if (!_0x18df99) {
        return _0x2414ce({
          status: "ambiguous",
          reason: "accepted_candidate_missing",
          score: 0,
          candidates: _0x1ede90()
        }, {
          _candidateTitle: _0x5a9854.title,
          _candidateSource: _0x5a9854.source,
          _source: "tmdb-search"
        });
      }
      let _0x4224b6 = _0x18df99.details;
      let _0x21d502 = false;
      if (!_0x4224b6) {
        try {
          _0x4224b6 = await window.pwGetDetails(_0x18df99.id, _0x18df99.type);
        } catch (_0x34a48d) {
          _0x21d502 = true;
          _0x4224b6 = null;
        }
      }
      if (!_0x4224b6 || Number(_0x4224b6.id) !== Number(_0x18df99.id)) {
        const _0x2de8ab = _0x21d502 || Number(window.__pwTmdbNetFail || 0) > _0xd139df;
        return _0x2414ce({
          status: _0x2de8ab ? "transient_fail" : "rejected",
          reason: _0x2de8ab ? "tmdb_detail_verification_transient" : "tmdb_detail_verification_failed",
          score: Number(_0x4876de.score || _0x18df99.score || 0),
          candidates: _0x1ede90()
        }, {
          _candidateTitle: _0x5a9854.title,
          _candidateSource: _0x5a9854.source,
          _source: "tmdb-search"
        });
      }
      const _0x32e56b = _0x4224b6;
      const _0x3a5478 = _0x32e56b && _0x32e56b.external_ids || {};
      const _0x570b98 = {
        id: _0x18df99.id,
        tmdbId: _0x18df99.id,
        title: _0x32e56b.title || _0x32e56b.name || _0x18df99.title,
        year: String(_0x32e56b.release_date || _0x32e56b.first_air_date || _0x18df99.year || "").substring(0, 4),
        overview: _0x32e56b.overview || "",
        rating: _0x32e56b.vote_average ? Number(_0x32e56b.vote_average).toFixed(1) : "--",
        poster: _0x32e56b.poster_path ? _0x378538 + "/w780" + _0x32e56b.poster_path : null,
        backdrop: _0x32e56b.backdrop_path ? _0x378538 + "/w1280" + _0x32e56b.backdrop_path : null,
        type: _0x18df99.type,
        genres: (_0x32e56b.genres || []).map(function (_0x5ed815) {
          return _0x5ed815 && _0x5ed815.name || _0x5ed815;
        }).filter(Boolean).join(" / "),
        runtime: _0x32e56b.runtime || _0x32e56b.episode_run_time && _0x32e56b.episode_run_time[0] || 0,
        matchMode: _0x4876de.reason === "independent_consensus" && _0x4876de.candidates.some(function (_0x5a02e1) {
          return _0x5a02e1.family === "ai";
        }) ? "ai-arbiter" : "auto",
        _matchScore: Number(_0x4876de.score || _0x18df99.score),
        _confidence: Number(_0x4876de.score || _0x18df99.score),
        _candidateTitle: _0x5a9854.title,
        _candidateSource: _0x5a9854.source,
        _source: "tmdb-search",
        _scoredPool: _0x4cfcdf()
      };
      if (_0x32e56b.imdb_id || _0x3a5478.imdb_id) {
        _0x570b98.imdbId = _0x32e56b.imdb_id || _0x3a5478.imdb_id;
      }
      if (_0x32e56b.tvdb_id != null || _0x3a5478.tvdb_id != null) {
        _0x570b98.tvdbId = _0x32e56b.tvdb_id ?? _0x3a5478.tvdb_id;
      }
      if (_0x32e56b.wikidata_id || _0x3a5478.wikidata_id) {
        _0x570b98.wikidataId = _0x32e56b.wikidata_id || _0x3a5478.wikidata_id;
      }
      await _0x91803c(_0x570b98, _0x5a9854, _0x378538);
      await _0x2cede9(_0x570b98, _0x4224b6, _0x5a9854);
      return _0x24fa85(_0x570b98, _0x4876de);
    } catch (_0x15f538) {
      const _0x53f24a = Number(window.__pwTmdbNetFail || 0) > _0xd139df;
      if (_0x53f24a) {
        return _0x2414ce({
          status: "transient_fail",
          reason: "tmdb_search_transient",
          score: 0,
          candidates: []
        }, {
          _candidateTitle: _0x5a9854 && _0x5a9854.title,
          _candidateSource: _0x5a9854 && _0x5a9854.source,
          _source: "tmdb-search"
        });
      }
      console.warn("[CloudBrowser] TMDB candidate evaluation failed:", _0x15f538 && _0x15f538.message || _0x15f538);
      return _0x2414ce({
        status: "transient_fail",
        reason: "tmdb_candidate_evaluation_error",
        score: 0,
        candidates: []
      }, {
        _candidateTitle: _0x5a9854 && _0x5a9854.title,
        _candidateSource: _0x5a9854 && _0x5a9854.source,
        _source: "tmdb-search",
        _error: _0x15f538 && _0x15f538.message || String(_0x15f538)
      });
    }
  }
  async function _0x283145(_0x10451d, _0x4c1e82, _0x3cdaaf) {
    try {
      const _0x2b062d = "https://movie.douban.com/j/subject_suggest?q=" + encodeURIComponent(_0x10451d.title);
      const _0x881fb5 = {
        method: "GET",
        headers: {
          Accept: "application/json"
        }
      };
      let _0x3ff976 = null;
      if (typeof window.__polarisFetch === "function") {
        try {
          _0x3ff976 = await window.__polarisFetch(_0x2b062d, _0x881fb5, 8000);
        } catch (_0x2f5497) {}
      }
      if (!_0x3ff976) {
        _0x3ff976 = await fetch(_0x2b062d, _0x881fb5).catch(function () {
          return null;
        });
      }
      if (!_0x3ff976 || !_0x3ff976.ok) {
        return null;
      }
      const _0x4348de = await _0x3ff976.json();
      const _0x38362a = (Array.isArray(_0x4348de) ? _0x4348de : []).filter(function (_0x434400) {
        return _0x434400 && (_0x434400.type === "movie" || _0x434400.type === "tv") && _0x434400.id && _0x434400.title;
      }).slice(0, 5).map(function (_0x387ae4) {
        const _0x534dd3 = _0x387ae4.type === "tv" ? "tv" : "movie";
        const _0x2ae326 = _0x534dd3 === "tv" ? {
          id: Number(_0x387ae4.id),
          name: _0x387ae4.title,
          original_name: _0x387ae4.title,
          first_air_date: _0x387ae4.year ? String(_0x387ae4.year) + "-01-01" : ""
        } : {
          id: Number(_0x387ae4.id),
          title: _0x387ae4.title,
          original_title: _0x387ae4.title,
          release_date: _0x387ae4.year ? String(_0x387ae4.year) + "-01-01" : ""
        };
        const _0x306f74 = _0x55cf8c(_0x10451d.title, _0x10451d.year, _0x2ae326, _0x534dd3);
        return {
          item: _0x387ae4,
          type: _0x534dd3,
          id: Number(_0x387ae4.id),
          title: _0x387ae4.title,
          year: _0x387ae4.year || "",
          score: _0x306f74.score,
          detail: _0x306f74,
          family: "douban"
        };
      }).filter(function (_0x32a772) {
        return Number.isFinite(_0x32a772.id) && _0x32a772.id > 0;
      }).sort(function (_0xb32fa6, _0x1f2dce) {
        return _0x1f2dce.score - _0xb32fa6.score;
      });
      if (!_0x38362a.length) {
        return null;
      }
      if (!_0x10451d.year && _0x38362a[0].detail.exactMatch >= 0.99 && (!_0x38362a[1] || _0x38362a[0].score - _0x38362a[1].score > _0x16b082().exactNoYearMargin)) {
        _0x38362a[0].score = Math.max(_0x38362a[0].score, 0.95);
      }
      const _0x8d8875 = _0x177080.decideSearch({
        queryYear: _0x10451d.year,
        candidates: _0x38362a,
        thresholds: _0x16b082()
      });
      if (_0x8d8875.status !== "accepted" || !_0x8d8875.best) {
        return _0x2414ce(_0x8d8875, {
          _candidateTitle: _0x10451d.title,
          _candidateSource: _0x10451d.source,
          _source: "douban-discovery"
        });
      }
      const _0x320f34 = _0x38362a.find(function (_0xc59e49) {
        return _0xc59e49.id === Number(_0x8d8875.best.id);
      });
      if (!_0x320f34) {
        return null;
      }
      const _0x30c77c = await _0x49e30c({
        title: _0x320f34.item.title,
        year: _0x320f34.item.year || _0x10451d.year || null,
        isTV: _0x320f34.type === "tv",
        strictTV: _0x320f34.type === "tv",
        source: "douban",
        season: _0x10451d.season ?? null,
        episode: _0x10451d.episode ?? null,
        episodeSpec: _0x10451d.episodeSpec ? JSON.parse(JSON.stringify(_0x10451d.episodeSpec)) : null,
        episodeOrderMode: _0x10451d.episodeOrderMode || null,
        fileName: _0x10451d.fileName || "",
        filePath: _0x10451d.filePath || ""
      }, _0x4c1e82, _0x3cdaaf);
      if (_0x1528a0(_0x30c77c)) {
        _0x30c77c._matchScore = Math.min(Number(_0x30c77c._matchScore || 1), Number(_0x8d8875.score || 1));
        _0x30c77c._confidence = _0x30c77c._matchScore;
        _0x30c77c._source = "douban-to-tmdb";
        return _0x24fa85(_0x30c77c, {
          status: "accepted",
          reason: "douban_title_verified_tmdb",
          score: _0x30c77c._matchScore,
          margin: Number(_0x8d8875.margin || 0),
          candidates: _0x30c77c._decisionCandidates || []
        });
      }
      return _0x30c77c;
    } catch (_0x26a8cf) {
      return null;
    }
  }
  function _0x552713(_0xa4f8e9, _0x111bc3, _0xa5dc38) {
    var _0x2933e3 = new Error(_0x111bc3 || "云盘来源读取失败");
    _0x2933e3.name = "CloudSourceError";
    _0x2933e3.code = _0xa4f8e9 || "cloud_source_error";
    _0x2933e3.kind = "cloud_source";
    var _0x28f468 = _0xa5dc38 && typeof _0xa5dc38 === "object" ? _0xa5dc38 : {};
    Object.keys(_0x28f468).forEach(function (_0x376f81) {
      if (_0x28f468[_0x376f81] !== undefined) {
        _0x2933e3[_0x376f81] = _0x28f468[_0x376f81];
      }
    });
    if (typeof _0x2933e3.retryable !== "boolean") {
      _0x2933e3.retryable = ["auth", "forbidden", "not_configured", "source_changed", "transport_unavailable"].indexOf(_0x2933e3.code) < 0;
    }
    return _0x2933e3;
  }
  function _0x3ef9d3(_0x323c6f, _0xb36d77) {
    var _0x4d774d = _0x323c6f && _0x323c6f.message ? _0x323c6f.message : String(_0x323c6f || "");
    var _0x1c020d = _0x4d774d.toLowerCase();
    var _0xce105d = _0x323c6f && _0x323c6f.code ? String(_0x323c6f.code).toLowerCase() : "";
    var _0x57b235 = "network";
    var _0x458c04 = "WebDAV 网络连接失败";
    if (_0x4d774d === "__timeout__" || _0xce105d === "etimedout" || _0x1c020d.indexOf("timeout") >= 0 || _0x1c020d.indexOf("超时") >= 0) {
      _0x57b235 = "timeout";
      _0x458c04 = "WebDAV 请求超时";
    } else if (_0xce105d === "enotfound" || _0xce105d === "eai_again" || _0x1c020d.indexOf("dns") >= 0 || _0x1c020d.indexOf("name or service not known") >= 0) {
      _0x57b235 = "dns";
      _0x458c04 = "WebDAV 域名解析失败";
    } else if (_0x1c020d.indexOf("certificate") >= 0 || _0x1c020d.indexOf("tls") >= 0 || _0x1c020d.indexOf("ssl") >= 0) {
      _0x57b235 = "tls";
      _0x458c04 = "WebDAV TLS/证书握手失败";
    } else if (_0xce105d === "econnrefused" || _0x1c020d.indexOf("connection refused") >= 0 || _0x1c020d.indexOf("actively refused") >= 0) {
      _0x57b235 = "connection_refused";
      _0x458c04 = "WebDAV 服务拒绝连接";
    } else if (_0xce105d === "econnreset" || _0x1c020d.indexOf("connection reset") >= 0 || _0x1c020d.indexOf("socket hang up") >= 0) {
      _0x57b235 = "connection_reset";
      _0x458c04 = "WebDAV 连接被服务端中断";
    } else if (_0x1c020d.indexOf("ipc") >= 0 && _0x1c020d.indexOf("不可用") >= 0) {
      _0x57b235 = "transport_unavailable";
      _0x458c04 = "播放器缺少 WebDAV 原生传输通道";
    }
    if (_0x4d774d && _0x4d774d !== "__net__" && _0x4d774d !== "__timeout__") {
      _0x458c04 += ": " + _0x4d774d;
    }
    return _0x552713(_0x57b235, _0x458c04, Object.assign({
      transport: _0xb36d77 && _0xb36d77.transport || "",
      retryable: _0x57b235 !== "transport_unavailable"
    }, _0xb36d77 || {}));
  }
  var _0x2e2701 = "OpenList 已临时锁定本机 IP 的访问（HTTP 429）：同一 IP 连续 5 次密码错误就会触发（网页端输错也算），锁定期间的每次访问都会让 5 分钟重新计时。请先核对用户名和密码，停止访问 5 分钟后再试，或重启 OpenList 立即解除";
  var _0x6333ef = 330000;
  var _0x14e472 = Object.create(null);
  function _0x9c4303(_0x566839) {
    var _0x5df92b = "";
    try {
      _0x5df92b = String(((_0x39e940() || {}).openlist || {}).url || "").replace(/\/+$/, "");
    } catch (_0x295e8a) {
      _0x5df92b = "";
    }
    if (!_0x5df92b) {
      return "";
    }
    var _0x2fb849 = String(_0x566839 || "");
    if (_0x2fb849 === _0x5df92b || _0x2fb849.indexOf(_0x5df92b + "/") === 0) {
      return _0x5df92b;
    } else {
      return "";
    }
  }
  function _0x195ab3(_0x1fa7f9, _0x1cb1e3) {
    var _0x249a05 = _0x9c4303(_0x1fa7f9);
    var _0x32dbf1 = Number(_0x1cb1e3 || 0);
    if (!_0x249a05 || !(_0x32dbf1 > 0)) {
      return;
    }
    if (_0x32dbf1 === 429) {
      _0x14e472[_0x249a05] = {
        kind: "locked",
        until: Date.now() + _0x6333ef
      };
    } else if (_0x32dbf1 === 401) {
      _0x14e472[_0x249a05] = {
        kind: "rejected",
        until: 0
      };
    } else {
      delete _0x14e472[_0x249a05];
    }
  }
  function _0x51161c(_0x2a46eb) {
    var _0x32f159 = _0x9c4303(_0x2a46eb);
    var _0x2e2b6d = _0x32f159 ? _0x14e472[_0x32f159] : null;
    if (!_0x2e2b6d) {
      return null;
    }
    if (_0x2e2b6d.kind === "locked" && _0x2e2b6d.until <= Date.now()) {
      delete _0x14e472[_0x32f159];
      return null;
    }
    return _0x2e2b6d;
  }
  try {
    window.cbOpenListLockMessage = _0x2e2701;
    window.cbWebdavNoteStatus = _0x195ab3;
    window.cbWebdavAuthHold = _0x51161c;
    window.cbWebdavClearAuthHolds = function () {
      _0x14e472 = Object.create(null);
    };
  } catch (_0x3d33e6) {}
  function _0x136b35(_0x7ef931, _0x4e1e04, _0x559020) {
    var _0x35b01a = String(_0x4e1e04 || "webdav").toLowerCase();
    var _0x2485f9 = _0x35b01a === "openlist" ? "OpenList" : _0x35b01a === "cd2" ? "CloudDrive2" : "WebDAV";
    var _0x4a2133 = Number(_0x7ef931 || 0);
    var _0x3322fa = "http_error";
    var _0x56e66c = _0x2485f9 + " 目录请求失败（HTTP " + _0x4a2133 + "）";
    var _0x534188 = false;
    if (_0x4a2133 === 401) {
      _0x3322fa = "auth";
      _0x56e66c = _0x2485f9 + " 认证失败（HTTP 401），请检查账号和密码";
    } else if (_0x4a2133 === 403) {
      _0x3322fa = "forbidden";
      _0x56e66c = _0x2485f9 + " 拒绝访问该目录（HTTP 403），请检查目录权限";
    } else if (_0x4a2133 === 404) {
      _0x3322fa = "not_found";
      _0x534188 = _0x35b01a === "openlist";
      _0x56e66c = _0x35b01a === "openlist" ? "OpenList 无法列出该目录（HTTP 404）；若目录在网页端存在，请检查 OpenList 上游存储和代理/DNS 连通性" : _0x2485f9 + " 目录不存在或服务端不支持当前 PROPFIND 路径（HTTP 404）";
    } else if (_0x4a2133 === 408 || _0x4a2133 === 504) {
      _0x3322fa = "timeout";
      _0x534188 = true;
      _0x56e66c = _0x2485f9 + " 目录请求超时（HTTP " + _0x4a2133 + "）";
    } else if (_0x4a2133 === 429 && _0x35b01a === "openlist") {
      _0x3322fa = "auth_locked";
      _0x534188 = true;
      _0x56e66c = _0x2e2701;
    } else if (_0x4a2133 === 429) {
      _0x3322fa = "rate_limited";
      _0x534188 = true;
      _0x56e66c = _0x2485f9 + " 请求过于频繁（HTTP 429），播放器稍后会继续扫描";
    } else if (_0x4a2133 >= 500) {
      _0x3322fa = "server_error";
      _0x534188 = true;
      _0x56e66c = _0x2485f9 + " 服务端暂时不可用（HTTP " + _0x4a2133 + "）";
    }
    return _0x552713(_0x3322fa, _0x56e66c, {
      sourceType: _0x35b01a,
      path: _0x559020 || "/",
      status: _0x4a2133,
      retryable: _0x534188
    });
  }
  async function _0x2277c8(_0x2d1c30, _0x4bbda0, _0x48d0ab, _0x2b3793, _0x2152b1, _0xe9e13c) {
    var _0xca797b = _0xe9e13c || {};
    var _0x416800 = Math.max(1000, Number(_0x2152b1) || 15000);
    var _0x1bafb5 = Date.now();
    var _0x2d739c = "";
    try {
      _0x2d739c = new URL(_0x2d1c30).origin;
    } catch (_0x55d19b) {
      _0x2d739c = String(_0x2d1c30).split("/").slice(0, 3).join("/");
    }
    if (!window.__cbWebdavTransportByOrigin) {
      window.__cbWebdavTransportByOrigin = Object.create(null);
    }
    if (!window.__cbWebdavForceRust) {
      window.__cbWebdavForceRust = Object.create(null);
    }
    var _0x350bc0 = window.__cbWebdavTransportByOrigin[_0x2d739c] || (window.__cbWebdavForceRust[_0x2d739c] ? "rust" : "");
    var _0x41758b = _0xca797b.preferRust === true || _0x350bc0 === "rust";
    function _0x5eebf5() {
      return Math.max(0, _0x416800 - (Date.now() - _0x1bafb5));
    }
    async function _0x248af6(_0x49156a, _0x28c2ed) {
      if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
        throw _0x3ef9d3(new Error("IPC 不可用"), {
          transport: "rust"
        });
      }
      var _0x135910 = Math.max(250, Math.floor(Number(_0x49156a) || 0));
      var _0x3b0937;
      try {
        _0x3b0937 = await window.ipcRenderer.invoke("webdav-propfind", {
          url: _0x2d1c30,
          username: _0x4bbda0 || "",
          password: _0x48d0ab || "",
          depth: String(_0x2b3793),
          timeoutMs: _0x135910
        });
      } catch (_0x228ebc) {
        throw _0x3ef9d3(_0x228ebc || _0x28c2ed, {
          transport: "rust"
        });
      }
      if (_0x3b0937 && _0x3b0937.success) {
        window.__cbWebdavTransportByOrigin[_0x2d739c] = "rust";
        window.__cbWebdavForceRust[_0x2d739c] = true;
        _0x195ab3(_0x2d1c30, _0x3b0937.status);
        return {
          status: typeof _0x3b0937.status === "number" ? _0x3b0937.status : 0,
          text: _0x3b0937.body || "",
          transport: "rust"
        };
      }
      var _0x40ad77 = new Error(_0x3b0937 && _0x3b0937.error || _0x28c2ed && _0x28c2ed.message || "WebDAV 请求失败");
      if (_0x3b0937 && _0x3b0937.code) {
        _0x40ad77.code = _0x3b0937.code;
      }
      throw _0x3ef9d3(_0x40ad77, {
        transport: "rust"
      });
    }
    if (_0x41758b) {
      return _0x248af6(_0x5eebf5());
    }
    try {
      var _0x25f538 = _0x350bc0 !== "xhr";
      var _0x5c8dd6 = Math.max(500, Number(_0xca797b.xhrProbeTimeoutMs) || 2500);
      var _0x4cab88 = Math.max(250, Math.min(_0x5eebf5(), _0x25f538 ? _0x5c8dd6 : _0x5eebf5()));
      var _0xc3a3c0 = await new Promise(function (_0x38554f, _0x3fa80c) {
        var _0x478590 = false;
        var _0x4d3255 = new XMLHttpRequest();
        function _0x2b64aa(_0x329dc6, _0x1affda) {
          if (_0x478590) {
            return;
          }
          _0x478590 = true;
          _0x329dc6(_0x1affda);
        }
        _0x4d3255.open("PROPFIND", _0x2d1c30, true, _0x4bbda0 || undefined, _0x48d0ab || undefined);
        try {
          _0x4d3255.setRequestHeader("Depth", String(_0x2b3793));
        } catch (_0x231512) {}
        _0x4d3255.withCredentials = true;
        _0x4d3255.timeout = _0x4cab88;
        _0x4d3255.onreadystatechange = function () {
          if (_0x4d3255.readyState !== 4) {
            return;
          }
          if (_0x4d3255.status === 0) {
            _0x2b64aa(_0x3fa80c, new Error("__net__"));
            return;
          }
          _0x2b64aa(_0x38554f, {
            status: _0x4d3255.status,
            text: _0x4d3255.responseText,
            transport: "xhr"
          });
        };
        _0x4d3255.onerror = function () {
          _0x2b64aa(_0x3fa80c, new Error("__net__"));
        };
        _0x4d3255.ontimeout = function () {
          _0x2b64aa(_0x3fa80c, new Error("__timeout__"));
        };
        _0x4d3255.send();
      });
      window.__cbWebdavTransportByOrigin[_0x2d739c] = "xhr";
      _0x195ab3(_0x2d1c30, _0xc3a3c0.status);
      return _0xc3a3c0;
    } catch (_0x4c3851) {
      if (_0x4c3851 && (_0x4c3851.message === "__net__" || _0x4c3851.message === "__timeout__")) {
        window.__cbWebdavTransportByOrigin[_0x2d739c] = "rust";
        window.__cbWebdavForceRust[_0x2d739c] = true;
      }
      var _0x474f34 = _0x5eebf5();
      if (_0x474f34 < 250) {
        throw _0x3ef9d3(_0x4c3851, {
          transport: "xhr"
        });
      }
      return _0x248af6(_0x474f34, _0x4c3851);
    }
  }
  function _0x59f711(_0x18c3ce, _0x2271ee) {
    var _0x15da58 = _0x2271ee || {};
    var _0x407273 = [];
    try {
      var _0x325e31 = new DOMParser();
      var _0x583929 = _0x325e31.parseFromString(_0x18c3ce, "text/xml");
      var _0x1b4296 = _0x583929.querySelector && _0x583929.querySelector("parsererror");
      if (_0x1b4296) {
        throw new Error("DLNA SOAP XML 无法解析");
      }
      var _0x10ca9c = _0x583929.getElementsByTagName("Result")[0] || (_0x583929.getElementsByTagNameNS ? _0x583929.getElementsByTagNameNS("*", "Result")[0] : null);
      var _0x1c5727 = _0x10ca9c ? _0x10ca9c.textContent : "";
      if (!_0x10ca9c || !_0x1c5727) {
        throw new Error("DLNA 响应缺少 Result/DIDL-Lite");
      }
      var _0x25e19e = _0x583929.getElementsByTagName("NumberReturned")[0] || (_0x583929.getElementsByTagNameNS ? _0x583929.getElementsByTagNameNS("*", "NumberReturned")[0] : null);
      var _0x1bb1e6 = _0x583929.getElementsByTagName("TotalMatches")[0] || (_0x583929.getElementsByTagNameNS ? _0x583929.getElementsByTagNameNS("*", "TotalMatches")[0] : null);
      var _0xe93782 = _0x25e19e ? parseInt(_0x25e19e.textContent || "", 10) : NaN;
      var _0xbe3908 = _0x1bb1e6 ? parseInt(_0x1bb1e6.textContent || "", 10) : NaN;
      var _0x223565 = _0x325e31.parseFromString(_0x1c5727, "text/xml");
      var _0x183436 = _0x223565.querySelector && _0x223565.querySelector("parsererror");
      if (_0x183436) {
        throw new Error("DLNA DIDL-Lite 无法解析");
      }
      var _0x90e6d5 = _0x223565.getElementsByTagNameNS("*", "container");
      for (var _0x8642ba = 0; _0x8642ba < _0x90e6d5.length; _0x8642ba++) {
        var _0x41b9a1 = _0x90e6d5[_0x8642ba];
        var _0x31b1c6 = _0x41b9a1.getElementsByTagNameNS("*", "title")[0];
        _0x407273.push({
          id: _0x41b9a1.getAttribute("id") || "",
          title: _0x31b1c6 && _0x31b1c6.textContent || "未命名文件夹",
          isDir: true,
          size: 0,
          url: ""
        });
      }
      var _0x56aef7 = _0x223565.getElementsByTagNameNS("*", "item");
      for (var _0x1d2ec9 = 0; _0x1d2ec9 < _0x56aef7.length; _0x1d2ec9++) {
        var _0x516a06 = _0x56aef7[_0x1d2ec9];
        var _0x58179e = _0x516a06.getElementsByTagNameNS("*", "title")[0];
        var _0x49a814 = _0x516a06.getElementsByTagNameNS("*", "res");
        var _0x35f481 = "";
        var _0x2ecee1 = 0;
        for (var _0x192194 = 0; _0x192194 < _0x49a814.length; _0x192194++) {
          var _0x238ac6 = (_0x49a814[_0x192194].textContent || "").trim();
          if (_0x238ac6.indexOf("http") === 0) {
            _0x35f481 = _0x238ac6;
            var _0x1fe0fa = parseInt(_0x49a814[_0x192194].getAttribute("size") || "0", 10);
            if (isFinite(_0x1fe0fa) && _0x1fe0fa > 0) {
              _0x2ecee1 = _0x1fe0fa;
            }
            break;
          }
        }
        _0x407273.push({
          id: _0x516a06.getAttribute("id") || "",
          title: _0x58179e && _0x58179e.textContent || "未命名",
          isDir: false,
          size: _0x2ecee1,
          url: _0x35f481
        });
      }
      if (_0x15da58.requireComplete === true) {
        if (!Number.isInteger(_0xe93782) || _0xe93782 < 0) {
          throw new Error("DLNA 响应缺少有效 NumberReturned");
        }
        if (_0x407273.length !== _0xe93782) {
          throw new Error("DLNA DIDL 条目数与 NumberReturned 不一致");
        }
        if (Number.isInteger(_0xbe3908) && _0xbe3908 >= 0 && _0xe93782 !== _0xbe3908) {
          throw new Error("DLNA 响应仍是未合并的部分分页");
        }
        if (!Number.isInteger(_0xbe3908) && _0xe93782 > 0) {
          throw new Error("DLNA 非空响应缺少可验证的 TotalMatches");
        }
      }
    } catch (_0x1891f8) {
      console.warn("[CloudBrowser-DLNA] DIDL 解析失败:", _0x1891f8 && _0x1891f8.message);
      if (_0x15da58.requireComplete === true) {
        throw _0x552713("invalid_response", _0x1891f8 && _0x1891f8.message || "DLNA 响应解析失败", {
          sourceType: "dlna",
          path: _0x15da58.path || "0",
          retryable: true
        });
      }
    }
    return _0x407273;
  }
  async function _0x1b056a(_0xaec44, _0x2956da, _0xf10234) {
    var _0x644df2 = await window.ipcRenderer.invoke("nas-dlna-browse", _0xaec44, _0x2956da);
    if (_0x644df2 && _0x644df2.success && !Array.isArray(_0x644df2.items) && typeof _0x644df2.xml === "string") {
      return {
        success: true,
        items: _0x59f711(_0x644df2.xml, _0xf10234)
      };
    }
    return _0x644df2;
  }
  function _0x583723(_0x3ae70e, _0x499d22, _0xf9218f) {
    const _0x131a5b = _0xf9218f || {};
    const _0x5b6dd9 = [];
    try {
      const _0x359e3b = new DOMParser();
      const _0x19937e = _0x359e3b.parseFromString(_0x3ae70e, "text/xml");
      const _0x1f641f = _0x19937e.querySelector && _0x19937e.querySelector("parsererror") || _0x19937e.getElementsByTagName && _0x19937e.getElementsByTagName("parsererror")[0];
      if (_0x1f641f) {
        throw new Error("WebDAV XML 无法解析");
      }
      let _0x2f34d7 = _0x19937e.querySelectorAll("response");
      if (_0x2f34d7.length === 0) {
        _0x2f34d7 = _0x19937e.querySelectorAll("D\\:response");
      }
      if (_0x2f34d7.length === 0) {
        _0x2f34d7 = _0x19937e.querySelectorAll("d\\:response");
      }
      if (_0x2f34d7.length === 0) {
        _0x2f34d7 = _0x19937e.getElementsByTagNameNS("*", "response");
      }
      if (!_0x2f34d7 || _0x2f34d7.length === 0) {
        throw new Error("WebDAV 响应缺少 response 条目");
      }
      const _0x28c630 = _0x55e1df => {
        try {
          return decodeURIComponent(_0x55e1df);
        } catch (_0x35d039) {
          return String(_0x55e1df || "");
        }
      };
      let _0x96ca3 = true;
      try {
        const _0x5ca65f = window.PLAYER_CONFIG && window.PLAYER_CONFIG.libraryCore || {};
        _0x96ca3 = _0x5ca65f.cloudPathFromHref !== false;
      } catch (_0x154299) {
        _0x96ca3 = true;
      }
      const _0x512894 = [];
      let _0x4cd685 = 0;
      _0x2f34d7.forEach(_0x59d277 => {
        try {
          let _0x1a6fc5 = _0x59d277.querySelector("href") || _0x59d277.querySelector("D\\:href") || _0x59d277.querySelector("d\\:href");
          if (!_0x1a6fc5) {
            _0x1a6fc5 = _0x59d277.getElementsByTagNameNS("*", "href")[0];
          }
          if (!_0x1a6fc5) {
            _0x4cd685 += 1;
            return;
          }
          const _0x346406 = _0x1a6fc5.textContent || "";
          let _0x491212 = true;
          try {
            decodeURIComponent(_0x346406);
          } catch (_0x427dd3) {
            _0x491212 = false;
          }
          if (!_0x491212) {
            _0x4cd685 += 1;
          }
          const _0x430194 = _0x28c630(_0x346406);
          const _0x4b0b54 = _0x430194.replace(/^[a-zA-Z][a-zA-Z0-9+.\-]*:\/\/[^\/]*/, "");
          const _0x190130 = _0x4b0b54 === "/" ? "/" : _0x4b0b54.replace(/\/+$/, "");
          if (!_0x190130) {
            _0x4cd685 += 1;
            return;
          }
          _0x512894.push({
            resp: _0x59d277,
            href: _0x430194,
            norm: _0x190130,
            decodeOk: _0x491212
          });
        } catch (_0x58414e) {
          _0x4cd685 += 1;
        }
      });
      let _0x2cdb1e = "";
      try {
        if (_0x131a5b.requestUrl) {
          const _0xcc252 = _0x28c630(new URL(_0x131a5b.requestUrl).pathname || "");
          _0x2cdb1e = _0xcc252 === "/" ? "/" : _0xcc252.replace(/\/+$/, "");
        }
      } catch (_0x268aae) {
        _0x2cdb1e = "";
      }
      let _0xf8cbe9 = null;
      const _0x5e1f0b = _0x2cdb1e ? _0x512894.find(_0x25ee3a => _0x25ee3a.norm === _0x2cdb1e) : null;
      if (_0x5e1f0b) {
        _0xf8cbe9 = _0x5e1f0b.norm;
      } else if (_0x512894.length > 1) {
        let _0x5bd1aa = _0x512894[0];
        for (let _0x48c7d0 = 1; _0x48c7d0 < _0x512894.length; _0x48c7d0++) {
          if (_0x512894[_0x48c7d0].norm.length < _0x5bd1aa.norm.length) {
            _0x5bd1aa = _0x512894[_0x48c7d0];
          }
        }
        const _0x55b6ba = _0x5bd1aa.norm === "/" ? "/" : _0x5bd1aa.norm + "/";
        if (_0x512894.every(_0x9f350b => _0x9f350b.norm === _0x5bd1aa.norm || _0x9f350b.norm.indexOf(_0x55b6ba) === 0)) {
          _0xf8cbe9 = _0x5bd1aa.norm;
        }
      }
      _0x512894.forEach(_0x5b9865 => {
        try {
          if (_0xf8cbe9 !== null && _0x5b9865.norm === _0xf8cbe9) {
            return;
          }
          const _0x52e73b = _0x5b9865.resp;
          const _0x53400f = _0x5b9865.href;
          let _0x54cd9d = _0x52e73b.querySelector("displayname") || _0x52e73b.querySelector("D\\:displayname") || _0x52e73b.querySelector("d\\:displayname");
          if (!_0x54cd9d) {
            _0x54cd9d = _0x52e73b.getElementsByTagNameNS("*", "displayname")[0];
          }
          let _0x1dd408 = _0x54cd9d && _0x54cd9d.textContent ? _0x54cd9d.textContent.trim() : "";
          if (!_0x1dd408) {
            _0x1dd408 = _0x5b9865.norm.split("/").pop();
          }
          if (!_0x1dd408) {
            _0x4cd685 += 1;
            return;
          }
          const _0xb137c0 = _0x52e73b.querySelector("collection, D\\:collection, d\\:collection") !== null || _0x52e73b.getElementsByTagNameNS("*", "collection").length > 0 || _0x53400f.endsWith("/");
          let _0x18e075 = 0;
          let _0x1d6cfa = _0x52e73b.querySelector("getcontentlength") || _0x52e73b.querySelector("D\\:getcontentlength");
          if (!_0x1d6cfa) {
            _0x1d6cfa = _0x52e73b.getElementsByTagNameNS("*", "getcontentlength")[0];
          }
          if (_0x1d6cfa) {
            _0x18e075 = parseInt(_0x1d6cfa.textContent || "0", 10);
          }
          let _0x22c060 = "";
          let _0x5a24f5 = _0x52e73b.querySelector("getlastmodified") || _0x52e73b.querySelector("D\\:getlastmodified") || _0x52e73b.querySelector("d\\:getlastmodified");
          if (!_0x5a24f5) {
            _0x5a24f5 = _0x52e73b.getElementsByTagNameNS("*", "getlastmodified")[0];
          }
          if (_0x5a24f5) {
            _0x22c060 = (_0x5a24f5.textContent || "").trim();
          }
          let _0x561bdb = "";
          let _0x56d59f = _0x52e73b.querySelector("getetag") || _0x52e73b.querySelector("D\\:getetag") || _0x52e73b.querySelector("d\\:getetag");
          if (!_0x56d59f) {
            _0x56d59f = _0x52e73b.getElementsByTagNameNS("*", "getetag")[0];
          }
          if (_0x56d59f) {
            _0x561bdb = (_0x56d59f.textContent || "").trim();
          }
          let _0x3dbf34 = "";
          if (_0x96ca3 && _0x5b9865.decodeOk !== false) {
            const _0x74af61 = _0xf8cbe9 === "/" ? "/" : _0xf8cbe9 + "/";
            if (_0xf8cbe9 !== null && _0x5b9865.norm.indexOf(_0x74af61) === 0) {
              _0x3dbf34 = _0x5b9865.norm.slice(_0x74af61.length);
            } else if (_0xf8cbe9 === null) {
              _0x3dbf34 = _0x5b9865.norm.split("/").pop() || "";
            }
          }
          const _0xa9454c = _0x3dbf34 || _0x1dd408;
          const _0x44918f = _0x499d22 === "/" ? "/" + _0xa9454c : _0x499d22 + "/" + _0xa9454c;
          _0x5b6dd9.push({
            name: _0x1dd408,
            isDir: _0xb137c0,
            size: _0x18e075,
            path: _0x44918f,
            modified: _0x22c060,
            etag: _0x561bdb
          });
        } catch (_0x484a2f) {
          _0x4cd685 += 1;
        }
      });
      if (_0x131a5b.requireComplete === true && _0x4cd685 > 0) {
        throw _0x552713("partial_listing", "WebDAV 目录含无法可靠解析的条目", {
          sourceType: _0x131a5b.sourceType || "webdav",
          path: _0x499d22 || "/",
          skippedCount: _0x4cd685,
          retryable: true
        });
      }
    } catch (_0x218389) {
      console.error("[CloudBrowser] XML解析错误:", _0x218389);
      if (_0x131a5b.requireComplete === true) {
        if (_0x218389 && _0x218389.name === "CloudSourceError") {
          throw _0x218389;
        }
        throw _0x552713("invalid_response", _0x218389 && _0x218389.message || "WebDAV XML 解析失败", {
          sourceType: _0x131a5b.sourceType || "webdav",
          path: _0x499d22 || "/",
          retryable: true
        });
      }
    }
    return _0x5b6dd9;
  }
  function _0x431de1() {
    const _0x4b3fc6 = document.getElementById("cbCloudSearchPopover");
    return !!_0x4b3fc6 && !!_0x4b3fc6.classList.contains("open");
  }
  function _0x4ba325() {
    const _0x3b3951 = document.getElementById("cbCloudSearchWrap");
    const _0x20cedd = document.getElementById("cbCloudSearchPopover");
    const _0x47a805 = document.getElementById("cbCloudSearchInput");
    if (!_0x3b3951 || !_0x20cedd || !_0x47a805) {
      return;
    }
    _0x20cedd.classList.add("open");
    _0x3b3951.classList.add("open");
    setTimeout(function () {
      _0x47a805.focus();
      _0x47a805.select();
    }, 30);
    _0x316eab();
    _0x1c5edc({
      folders: [],
      videos: []
    }, {
      idle: true
    });
  }
  function _0x2a0e32() {
    const _0x1c9b87 = document.getElementById("cbCloudSearchWrap");
    const _0x52929f = document.getElementById("cbCloudSearchPopover");
    const _0x49909c = document.getElementById("cbCloudSearchInput");
    if (_0x52929f) {
      _0x52929f.classList.remove("open");
    }
    if (_0x1c9b87) {
      _0x1c9b87.classList.remove("open");
    }
    if (_0x49909c) {
      _0x49909c.value = "";
    }
    _0x4726cc(true);
    _0x748d34 = null;
  }
  function _0x4726cc(_0x29557b) {
    _0x54895f++;
    _0x4788cc = false;
    if (_0x25913f) {
      clearTimeout(_0x25913f);
      _0x25913f = null;
    }
    if (_0x29557b) {
      _0x209f42 = [];
      const _0x48f4b0 = document.getElementById("cbCloudSearchResults");
      if (_0x48f4b0) {
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x48f4b0, "", "set", "I_CLOUD_BROWSER")) {
          _0x48f4b0.innerHTML = "";
        }
      }
    }
  }
  function _0x21b3cc() {
    const _0x41e183 = document.getElementById("cbCloudSearchInput");
    const _0x506302 = _0x41e183 ? _0x41e183.value.trim() : "";
    if (_0x25913f) {
      clearTimeout(_0x25913f);
    }
    _0x25913f = setTimeout(function () {
      _0x5a095c(_0x506302);
    }, 260);
  }
  function _0x3c41bf(_0x19b7b6) {
    var _0x213800 = {
      cd2: "CloudDrive2",
      openlist: "OpenList",
      webdav: "WebDAV",
      smb: "SMB",
      sftp: "SFTP",
      dlna: "DLNA"
    };
    return _0x213800[_0x19b7b6] || String(_0x19b7b6 || "云盘");
  }
  function _0x504391() {
    var _0x2a7070 = _0x1b4a25(localStorage.getItem(_0x8f4be4) || "[]", []);
    if (!Array.isArray(_0x2a7070)) {
      return [];
    }
    return _0x2a7070.map(function (_0x32349b) {
      if (!_0x32349b || typeof _0x32349b !== "object") {
        return null;
      }
      var _0x19cc76 = _0x32349b.cloudType || "cd2";
      var _0x15957b = _0x19cc76 === "dlna" ? String(_0x32349b.path || "0") : _0x1fdaed(_0x32349b.path || "/", _0x19cc76);
      var _0xd7d8bd = String(_0x32349b.query || "").trim();
      if (!_0xd7d8bd) {
        return null;
      }
      return {
        id: _0x32349b.id || _0x19cc76 + ":" + _0x55a0bd(_0xd7d8bd + "|" + _0x15957b + "|" + (_0x32349b.deviceKey || "")),
        query: _0xd7d8bd,
        cloudType: _0x19cc76,
        path: _0x15957b,
        deviceKey: _0x32349b.deviceKey || "",
        dlnaStack: Array.isArray(_0x32349b.dlnaStack) ? _0x32349b.dlnaStack.slice(0) : undefined,
        createdAt: Number(_0x32349b.createdAt) || Date.now()
      };
    }).filter(Boolean).slice(0, 20);
  }
  function _0x58281c(_0x50b4c7) {
    var _0x203156 = Array.isArray(_0x50b4c7) ? _0x50b4c7.slice(0, 20) : [];
    try {
      localStorage.setItem(_0x8f4be4, JSON.stringify(_0x203156));
    } catch (_0x930026) {}
    return _0x203156;
  }
  function _0x382f37(_0xd32b67, _0x4c1384, _0x121cd5, _0x25ce88, _0x209db5) {
    var _0x10fde8 = String(_0xd32b67 || "").trim();
    if (!_0x10fde8) {
      return;
    }
    var _0x31d2a5 = _0x209db5 || _0x99b214 || "cd2";
    var _0x16e56e = _0x31d2a5 === "dlna" ? String(_0x4c1384 || _0x50de36 || "0") : _0x1fdaed(_0x4c1384 || _0x50de36 || "/", _0x31d2a5);
    var _0x4840bb = _0x25ce88 || (_0x31d2a5 === "dlna" && _0x195d28 ? _0x195d28.controlUrl : "");
    var _0x2445e6 = Array.isArray(_0x121cd5) ? _0x121cd5.slice(0) : _0x31d2a5 === "dlna" ? _0x381058.slice(0) : undefined;
    var _0xa418bc = _0x31d2a5 + ":" + _0x55a0bd(_0x10fde8 + "|" + _0x16e56e + "|" + _0x4840bb);
    var _0x407df0 = _0x504391().filter(function (_0x5f0cd3) {
      return _0x5f0cd3.id !== _0xa418bc;
    });
    _0x407df0.unshift({
      id: _0xa418bc,
      query: _0x10fde8,
      cloudType: _0x31d2a5,
      path: _0x16e56e,
      deviceKey: _0x4840bb,
      dlnaStack: _0x2445e6,
      createdAt: Date.now()
    });
    _0x58281c(_0x407df0);
    _0x316eab();
  }
  function _0x49c6ee(_0x10abc5) {
    var _0x478820 = _0x504391().filter(function (_0x50da93) {
      return _0x50da93.id !== _0x10abc5;
    });
    _0x58281c(_0x478820);
    _0x316eab();
  }
  function _0x316eab() {
    var _0x1d76a0 = document.getElementById("cbCloudSearchHistory");
    if (!_0x1d76a0) {
      return;
    }
    var _0x324bf3 = _0x504391();
    if (!_0x324bf3.length) {
      _0x1d76a0.classList.remove("has-items");
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1d76a0, "", "set", "I_CLOUD_BROWSER")) {
        _0x1d76a0.innerHTML = "";
      }
      return;
    }
    _0x1d76a0.classList.add("has-items");
    const _0x265e04 = _0x324bf3.map(function (_0xc18f39) {
      var _0x36be6f = _0x3c41bf(_0xc18f39.cloudType);
      var _0x522b68 = _0xc18f39.path === "/" || _0xc18f39.path === "0" ? _0x36be6f : _0x36be6f + " · " + _0xc18f39.path;
      return "<button type=\"button\" class=\"cb-cloud-search-history-chip\" data-history-id=\"" + _0x440f9a(_0xc18f39.id) + "\" title=\"" + _0x440f9a(_0xc18f39.query + " · " + _0x522b68) + "\"><span class=\"cb-cloud-search-history-main\"><span class=\"cb-cloud-search-history-query\">" + _0x440f9a(_0xc18f39.query) + "</span><span class=\"cb-cloud-search-history-path\">" + _0x440f9a(_0x522b68) + "</span></span><span class=\"cb-cloud-search-history-remove\" data-history-remove=\"" + _0x440f9a(_0xc18f39.id) + "\" title=\"删除\">×</span></button>";
    }).join("");
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1d76a0, _0x265e04, "set", "I_CLOUD_BROWSER")) {
      _0x1d76a0.innerHTML = _0x265e04;
    }
    _0x1d76a0.querySelectorAll(".cb-cloud-search-history-chip").forEach(function (_0x2cd360) {
      _0x2cd360.addEventListener("click", function (_0x2ed803) {
        var _0x56be72 = _0x2ed803.target.closest ? _0x2ed803.target.closest(".cb-cloud-search-history-remove") : null;
        if (_0x56be72) {
          _0x2ed803.preventDefault();
          _0x2ed803.stopPropagation();
          _0x49c6ee(_0x56be72.getAttribute("data-history-remove"));
          return;
        }
        var _0xad19b8 = _0x2cd360.getAttribute("data-history-id");
        var _0x25c6ac = _0x504391().find(function (_0x25fb03) {
          return _0x25fb03.id === _0xad19b8;
        });
        if (!_0x25c6ac) {
          return;
        }
        _0x2a0e32();
        var _0x41c8d2 = null;
        if (_0x25c6ac.cloudType !== "dlna" && typeof _0x55ffb2 === "function") {
          try {
            _0x41c8d2 = _0x55ffb2(_0x25c6ac.path, _0x25c6ac.cloudType);
          } catch (_0x4eb81b) {}
        }
        _0xa02f33({
          cloudType: _0x25c6ac.cloudType,
          path: _0x25c6ac.path,
          deviceKey: _0x25c6ac.deviceKey,
          dlnaStack: _0x25c6ac.dlnaStack,
          historyOverride: _0x41c8d2,
          replaceHistory: !!_0x41c8d2
        });
      });
    });
  }
  function _0x236b46() {
    var _0x2dc85c = document.getElementById("cbCloudSearchHistory");
    if (!_0x2dc85c || _0x2dc85c.__cbHistoryWheelBound) {
      return;
    }
    _0x2dc85c.__cbHistoryWheelBound = true;
    if (window.PolarisHorizontalScroll) {
      window.PolarisHorizontalScroll.enhance(_0x2dc85c, {
        host: _0x2dc85c.parentElement,
        rail: false
      });
    }
  }
  function _0x588414(_0x4a4b7a) {
    return String(_0x4a4b7a || "").toLowerCase().trim();
  }
  function _0x104538(_0x1ec640, _0x17d8d1) {
    const _0x5f1d19 = _0x588414(_0x17d8d1);
    if (!_0x5f1d19) {
      return false;
    }
    return _0x588414(_0x1ec640).indexOf(_0x5f1d19) !== -1;
  }
  function _0x1bf0fa(_0x2e0924) {
    const _0x4340e1 = String(_0x2e0924 || "").split(".").pop().toLowerCase();
    return Array.isArray(_0x28cfcf) && _0x28cfcf.indexOf(_0x4340e1) !== -1;
  }
  function _0x3e6b32(_0x1295cd, _0xa7a860, _0x3f2182) {
    if (!_0xa7a860 || !_0xa7a860.name || !_0x104538(_0xa7a860.name, _0x3f2182)) {
      return;
    }
    if (_0xa7a860.type === "folder") {
      if (_0x1295cd.folders.length < _0x41d531) {
        _0x1295cd.folders.push(_0xa7a860);
      }
    } else if (_0xa7a860.type === "video") {
      if (_0x1295cd.videos.length < _0x41d531) {
        _0x1295cd.videos.push(_0xa7a860);
      }
    }
  }
  function _0x1ac7b9(_0xed9384) {
    return _0xed9384.folders.length + _0xed9384.videos.length < _0x41d531;
  }
  function _0xf890ea(_0x243144) {
    if (!_0x243144) {
      return;
    }
    var _0x105cca = _0x748d34;
    if (_0x105cca && _0x105cca.query) {
      var _0x42442e = _0x243144.type === "folder" ? _0x243144.path : _0x243144.parentPath || "/";
      var _0x2461f9 = _0x243144.type === "folder" ? _0x243144.stack : _0x243144.parentStack;
      _0x382f37(_0x105cca.query, _0x42442e, _0x2461f9, _0x105cca.deviceKey, _0x105cca.type || _0x99b214);
    }
    _0x2a0e32();
    if (_0x243144.type === "folder") {
      var _0x4cc5e6 = null;
      if (_0x243144.cloudType !== "dlna" && typeof _0x55ffb2 === "function") {
        try {
          _0x4cc5e6 = _0x55ffb2(_0x243144.path, _0x243144.cloudType);
        } catch (_0x284f8a) {}
      }
      _0xa02f33({
        cloudType: _0x243144.cloudType,
        path: _0x243144.path,
        deviceKey: _0x243144.deviceKey,
        dlnaStack: _0x243144.stack,
        historyOverride: _0x4cc5e6,
        replaceHistory: !!_0x4cc5e6
      });
    } else {
      var _0x5b3fbc = _0x243144.parentPath || "/";
      var _0x220234 = null;
      if (_0x243144.cloudType !== "dlna" && typeof _0x55ffb2 === "function") {
        try {
          _0x220234 = _0x55ffb2(_0x5b3fbc, _0x243144.cloudType);
        } catch (_0x3b7201) {}
      }
      _0xa02f33({
        cloudType: _0x243144.cloudType,
        path: _0x5b3fbc,
        deviceKey: _0x243144.deviceKey,
        dlnaStack: _0x243144.parentStack,
        highlightPath: _0x243144.path,
        historyOverride: _0x220234,
        replaceHistory: !!_0x220234
      });
    }
  }
  function _0x4d9da2(_0x2e6433) {
    if (!_0x2e6433 || _0x2e6433._cbCloudFileSearchBound) {
      return;
    }
    _0x2e6433._cbCloudFileSearchBound = true;
    _0x2e6433.addEventListener("click", function (_0x32ad8a) {
      const _0x24708b = _0x32ad8a.target && _0x32ad8a.target.closest ? _0x32ad8a.target.closest(".cb-cloud-search-result") : null;
      if (!_0x24708b || !_0x2e6433.contains(_0x24708b)) {
        return;
      }
      _0x32ad8a.preventDefault();
      _0x32ad8a.stopPropagation();
      const _0x27e34c = parseInt(_0x24708b.getAttribute("data-search-index"), 10);
      const _0x19e3c7 = _0x209f42[_0x27e34c];
      if (_0x19e3c7) {
        _0xf890ea(_0x19e3c7);
      }
    });
  }
  function _0x1c5edc(_0x20e10c, _0x9d5a3f) {
    const _0x445849 = document.getElementById("cbCloudSearchResults");
    if (!_0x445849) {
      return;
    }
    _0x4d9da2(_0x445849);
    const _0x44805d = _0x20e10c || {
      folders: [],
      videos: []
    };
    const _0x277b3b = _0x9d5a3f || {};
    _0x209f42 = [];
    let _0x378776 = "";
    if (_0x277b3b.idle) {
      var _0x5c1ee0 = "<div class=\"cb-cloud-search-empty\">输入关键词搜索当前目录</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x445849, _0x5c1ee0, "set", "I_CLOUD_BROWSER")) {
        _0x445849.innerHTML = _0x5c1ee0;
      }
      return;
    }
    if (_0x277b3b.error) {
      var _0x1125a5 = "<div class=\"cb-cloud-search-empty error\">" + _0x440f9a(_0x277b3b.error) + "</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x445849, _0x1125a5, "set", "I_CLOUD_BROWSER")) {
        _0x445849.innerHTML = _0x1125a5;
      }
      return;
    }
    if (_0x277b3b.loading) {
      var _0x3115a8 = _0x277b3b.skippedDirs && _0x277b3b.skippedDirs > 0 ? " · " + _0x277b3b.skippedDirs + " 项因权限受限被跳过" : "";
      _0x378776 += "<div class=\"cb-cloud-search-status\">正在搜索" + (_0x277b3b.scanned ? " · 已扫描 " + _0x277b3b.scanned + " 项" : "") + _0x3115a8 + "</div>";
    } else if (_0x277b3b.skippedDirs && _0x277b3b.skippedDirs > 0) {
      _0x378776 += "<div class=\"cb-cloud-search-status\">已扫描 " + (_0x277b3b.scanned || 0) + " 项 · " + _0x277b3b.skippedDirs + " 项因权限受限被跳过</div>";
    }
    function _0x28c286(_0x286eb5, _0x544e88) {
      if (!_0x544e88 || !_0x544e88.length) {
        return "";
      }
      let _0x377971 = "<div class=\"cb-cloud-search-section\"><div class=\"cb-cloud-search-section-title\">" + _0x286eb5 + "</div>";
      _0x544e88.forEach(function (_0x887b95) {
        const _0x5993b7 = _0x209f42.length;
        _0x209f42.push(_0x887b95);
        _0x377971 += "<button type=\"button\" class=\"cb-cloud-search-result\" data-search-index=\"" + _0x5993b7 + "\"><span class=\"cb-cloud-search-result-main\"><span class=\"cb-cloud-search-result-name\" title=\"" + _0x440f9a(_0x887b95.name) + "\">" + _0x440f9a(_0x887b95.name) + "</span><span class=\"cb-cloud-search-result-path\" title=\"" + _0x440f9a(_0x887b95.path || "") + "\">" + _0x440f9a(_0x887b95.path || "") + "</span></span></button>";
      });
      _0x377971 += "</div>";
      return _0x377971;
    }
    _0x378776 += _0x28c286("文件夹", _0x44805d.folders);
    _0x378776 += _0x28c286("视频文件", _0x44805d.videos);
    const _0xb881ac = _0x44805d.folders && _0x44805d.folders.length > 0 || _0x44805d.videos && _0x44805d.videos.length > 0;
    if (!_0xb881ac) {
      _0x378776 += _0x277b3b.loading ? "" : "<div class=\"cb-cloud-search-empty\">未找到匹配结果</div>";
    }
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x445849, _0x378776, "set", "I_CLOUD_BROWSER")) {
      _0x445849.innerHTML = _0x378776;
    }
  }
  function _0x29c31f(_0x23bc0a, _0x7a067a, _0x2f8647, _0x49717e, _0xcfbf8) {
    if (!_0x23bc0a || !_0x23bc0a.success || !Array.isArray(_0x23bc0a.items)) {
      throw new Error(_0x23bc0a && _0x23bc0a.error || _0xcfbf8 || "目录读取失败");
    }
    const _0x471542 = Math.max(0, Number(_0x23bc0a.skippedCount) || 0);
    const _0x40bba8 = _0x23bc0a.complete !== false && _0x471542 === 0;
    if (_0x49717e && _0x49717e.libraryScan === true && !_0x40bba8) {
      throw _0x552713("partial_listing", _0x23bc0a && _0x23bc0a.error || String(_0x7a067a || "cloud") + " 目录只返回了部分条目", {
        sourceType: _0x7a067a || "cloud",
        path: _0x2f8647 || "/",
        skippedCount: _0x471542,
        retryable: true
      });
    }
    try {
      _0x23bc0a.items._listingComplete = _0x40bba8;
      _0x23bc0a.items._skippedCount = _0x471542;
    } catch (_0x2aedee) {}
    return _0x23bc0a.items;
  }
  function _0x4f16c0(_0x41572d, _0x295544, _0x2a884c, _0x1b88e6) {
    const _0x4fc928 = _0x1b88e6 || {};
    const _0x53ccc5 = Number(_0x4fc928.cloudListTimeoutMs);
    if (_0x4fc928.libraryScan !== true || !Number.isFinite(_0x53ccc5) || _0x53ccc5 < 1000) {
      return Promise.resolve(_0x41572d);
    }
    return new Promise(function (_0x1c7d37, _0x22c833) {
      let _0x4a0d6d = false;
      const _0x2c7c08 = setTimeout(function () {
        if (_0x4a0d6d) {
          return;
        }
        _0x4a0d6d = true;
        _0x22c833(_0x552713("timeout", String(_0x295544 || "cloud") + " 目录读取超时", {
          sourceType: _0x295544 || "cloud",
          path: _0x2a884c || "/",
          retryable: true
        }));
      }, Math.min(600000, Math.floor(_0x53ccc5)));
      Promise.resolve(_0x41572d).then(function (_0x7e9675) {
        if (_0x4a0d6d) {
          return;
        }
        _0x4a0d6d = true;
        clearTimeout(_0x2c7c08);
        _0x1c7d37(_0x7e9675);
      }, function (_0x39c0f7) {
        if (_0x4a0d6d) {
          return;
        }
        _0x4a0d6d = true;
        clearTimeout(_0x2c7c08);
        _0x22c833(_0x39c0f7);
      });
    });
  }
  async function _0x1b23b5(_0x8d7633, _0xf1a115, _0x3c2b5b) {
    const _0x1e8ca2 = _0x3c2b5b || {};
    const _0x2c8f9d = _0x1e8ca2.sourceConfigSnapshot && typeof _0x1e8ca2.sourceConfigSnapshot === "object" ? _0x1e8ca2.sourceConfigSnapshot : _0x39e940()[_0x8d7633] || {};
    if (_0x8d7633 === "dlna") {
      if (!_0x195d28) {
        throw _0x552713("not_ready", "DLNA 设备不可用（未发现或未选择设备）", {
          sourceType: "dlna",
          path: _0xf1a115 || "0",
          retryable: true
        });
      }
      if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
        throw _0x552713("transport_unavailable", "播放器缺少 DLNA 原生传输通道", {
          sourceType: "dlna",
          path: _0xf1a115 || "0",
          retryable: false
        });
      }
      const _0x1303a2 = await _0x4f16c0(_0x1b056a(_0x195d28.controlUrl, String(_0xf1a115 || "0"), {
        requireComplete: _0x1e8ca2.libraryScan === true,
        path: _0xf1a115 || "0"
      }), "dlna", _0xf1a115 || "0", _0x1e8ca2);
      if (!_0x1303a2 || !_0x1303a2.success || !Array.isArray(_0x1303a2.items)) {
        throw new Error(_0x1303a2 && _0x1303a2.error || "DLNA浏览失败");
      }
      return _0x1303a2.items.map(function (_0x23d4e8) {
        return {
          name: _0x23d4e8.title || _0x23d4e8.name || "",
          isDir: !!_0x23d4e8.isDir,
          size: _0x23d4e8.size || 0,
          path: _0x23d4e8.isDir ? String(_0x23d4e8.id || "0") : String(_0x23d4e8.url || _0x23d4e8.id || ""),
          objectId: String(_0x23d4e8.id || ""),
          url: _0x23d4e8.url || ""
        };
      });
    }
    if (_0x8d7633 === "smb") {
      if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
        throw _0x552713("transport_unavailable", "播放器缺少 SMB 原生传输通道", {
          sourceType: "smb",
          path: _0xf1a115 || "/",
          retryable: false
        });
      }
      const _0xd2ad25 = await _0x4f16c0(window.ipcRenderer.invoke("nas-smb-list", _0xf1a115 === "/" ? null : _0xf1a115), "smb", _0xf1a115, _0x1e8ca2);
      return _0x29c31f(_0xd2ad25, "smb", _0xf1a115, _0x1e8ca2, "SMB读取失败");
    }
    if (_0x8d7633 === "sftp") {
      if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
        throw _0x552713("transport_unavailable", "播放器缺少 SFTP 原生传输通道", {
          sourceType: "sftp",
          path: _0xf1a115 || "/",
          retryable: false
        });
      }
      const _0x63298f = await _0x4f16c0(window.ipcRenderer.invoke("nas-sftp-list", _0xf1a115 || "/"), "sftp", _0xf1a115, _0x1e8ca2);
      return _0x29c31f(_0x63298f, "sftp", _0xf1a115, _0x1e8ca2, "SFTP读取失败");
    }
    if (_0x8d7633 === "local") {
      if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
        throw _0x552713("transport_unavailable", "播放器缺少本地目录原生传输通道", {
          sourceType: "local",
          path: _0xf1a115 || "/",
          retryable: false
        });
      }
      const _0x575c6d = await _0x4f16c0(window.ipcRenderer.invoke("local-list-dir", _0xf1a115), "local", _0xf1a115, _0x1e8ca2);
      return _0x29c31f(_0x575c6d, "local", _0xf1a115, _0x1e8ca2, "本地目录读取失败");
    }
    if (!_0x2c8f9d || !_0x2c8f9d.url) {
      throw _0x552713("not_configured", String(_0x8d7633 || "webdav") + " 未配置有效服务地址", {
        sourceType: _0x8d7633 || "webdav",
        path: _0xf1a115 || "/",
        retryable: false
      });
    }
    const _0x1c90b7 = String(_0x2c8f9d.url || "").replace(/\/+$/g, "");
    const _0x5c45e5 = _0xf1a115 === "/" ? _0x1c90b7 + "/" : _0x1c90b7 + _0x185d75(_0xf1a115) + "/";
    let _0x39f026 = 45000;
    try {
      const _0x59aa9a = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping || {};
      const _0x2e3cd6 = Number(_0x59aa9a.cloudListTimeoutMs);
      if (Number.isFinite(_0x2e3cd6) && _0x2e3cd6 >= 5000) {
        _0x39f026 = Math.min(600000, Math.floor(_0x2e3cd6));
      }
    } catch (_0x4b501d) {
      _0x39f026 = 45000;
    }
    const _0x476e69 = Number(_0x1e8ca2.cloudListTimeoutMs);
    if (Number.isFinite(_0x476e69) && _0x476e69 >= 1000) {
      _0x39f026 = Math.max(1000, Math.min(600000, Math.floor(_0x476e69)));
    }
    const _0x394bf2 = await _0x2277c8(_0x5c45e5, _0x2c8f9d.username, _0x2c8f9d.password, "1", _0x39f026, {
      preferRust: _0x1e8ca2.preferRust === true || _0x1e8ca2.libraryScan === true,
      xhrProbeTimeoutMs: _0x1e8ca2.xhrProbeTimeoutMs
    });
    if (_0x394bf2.status !== 200 && _0x394bf2.status !== 207) {
      throw _0x136b35(_0x394bf2.status, _0x8d7633, _0xf1a115);
    }
    return _0x583723(_0x394bf2.text, _0xf1a115 || "/", {
      requireComplete: _0x1e8ca2.libraryScan === true,
      sourceType: _0x8d7633 || "webdav",
      requestUrl: _0x5c45e5
    });
  }
  async function _0x5a095c(_0x322365) {
    const _0x2ae2fa = String(_0x322365 || "").trim();
    const _0x342bb3 = ++_0x54895f;
    const _0x16093f = _0x99b214;
    if (!_0x2ae2fa) {
      _0x4788cc = false;
      _0x748d34 = null;
      _0x1c5edc({
        folders: [],
        videos: []
      }, {
        idle: true
      });
      return;
    }
    const _0x2d5bd9 = await _0x590561(_0x16093f, {
      forceConnect: false
    });
    if (_0x342bb3 !== _0x54895f) {
      return;
    }
    if (!_0x2d5bd9) {
      _0x1c5edc({
        folders: [],
        videos: []
      }, {
        error: "请先完成当前云盘连接"
      });
      return;
    }
    _0x4788cc = true;
    const _0x3cc000 = {
      folders: [],
      videos: []
    };
    let _0x3336dc = 0;
    let _0x5b2f94 = 0;
    const _0x55235e = _0x16093f === "dlna" ? String(_0x50de36 || "0") : _0x1fdaed(_0x50de36 || "/", _0x16093f);
    const _0x50a0b9 = _0x16093f === "dlna" ? _0x381058.slice(0) : null;
    const _0x41d8ad = _0x16093f === "dlna" && _0x195d28 ? _0x195d28.controlUrl : "";
    _0x748d34 = {
      query: _0x2ae2fa,
      rootPath: _0x55235e,
      rootStack: _0x50a0b9,
      deviceKey: _0x41d8ad,
      type: _0x16093f
    };
    const _0x6000ff = [{
      path: _0x55235e,
      depth: 0,
      stack: _0x50a0b9
    }];
    let _0x1234e3 = 0;
    let _0x45257f = Date.now();
    const _0x327efd = function (_0x571f61) {
      const _0x3069fc = Date.now();
      if (!_0x571f61 && _0x3069fc - _0x45257f < 160) {
        return;
      }
      _0x45257f = _0x3069fc;
      _0x1c5edc(_0x3cc000, {
        loading: true,
        scanned: _0x3336dc,
        skippedDirs: _0x5b2f94
      });
    };
    _0x1c5edc(_0x3cc000, {
      loading: true,
      scanned: 0
    });
    try {
      while (_0x1234e3 < _0x6000ff.length && _0x342bb3 === _0x54895f && _0x3336dc < _0x3f5bd9 && _0x1ac7b9(_0x3cc000)) {
        const _0x1ad419 = _0x6000ff[_0x1234e3++];
        if (_0x1234e3 > 256 && _0x1234e3 * 2 > _0x6000ff.length) {
          _0x6000ff.splice(0, _0x1234e3);
          _0x1234e3 = 0;
        }
        const _0x398dd3 = await _0x1b23b5(_0x16093f, _0x1ad419.path);
        if (_0x342bb3 !== _0x54895f) {
          return;
        }
        if (_0x398dd3 && typeof _0x398dd3._skippedCount === "number" && _0x398dd3._skippedCount > 0) {
          _0x5b2f94 += _0x398dd3._skippedCount;
        }
        for (const _0x2ff37a of _0x398dd3) {
          if (_0x342bb3 !== _0x54895f) {
            return;
          }
          _0x3336dc++;
          const _0x332d85 = !!_0x2ff37a.isDir;
          const _0x5e1a2d = _0x16093f === "dlna" ? _0x332d85 ? String(_0x2ff37a.objectId || _0x2ff37a.path || "0") : String(_0x2ff37a.path || _0x2ff37a.url || "") : _0x1fdaed(_0x2ff37a.path, _0x16093f);
          const _0x36e42c = _0x2ff37a.name || "";
          if (_0x332d85) {
            const _0x4afc9f = _0x16093f === "dlna" ? Array.isArray(_0x1ad419.stack) && _0x1ad419.stack.length ? _0x1ad419.stack.concat([_0x5e1a2d]) : [_0x5e1a2d] : undefined;
            _0x3e6b32(_0x3cc000, {
              type: "folder",
              name: _0x36e42c,
              path: _0x5e1a2d,
              parentPath: _0x1ad419.path,
              cloudType: _0x16093f,
              deviceKey: _0x41d8ad,
              stack: _0x4afc9f
            }, _0x2ae2fa);
            if (_0x1ad419.depth < _0x5ae5f3) {
              _0x6000ff.push({
                path: _0x5e1a2d,
                depth: _0x1ad419.depth + 1,
                stack: _0x4afc9f
              });
            }
          } else if (_0x1bf0fa(_0x36e42c)) {
            _0x3e6b32(_0x3cc000, {
              type: "video",
              name: _0x36e42c,
              path: _0x5e1a2d,
              parentPath: _0x1ad419.path,
              cloudType: _0x16093f,
              size: _0x2ff37a.size || 0,
              deviceKey: _0x41d8ad,
              parentStack: _0x16093f === "dlna" ? Array.isArray(_0x1ad419.stack) && _0x1ad419.stack.length ? _0x1ad419.stack.slice(0) : ["0"] : undefined
            }, _0x2ae2fa);
          }
          if (_0x3336dc % 30 === 0) {
            _0x327efd(false);
          }
          if (_0x3336dc >= _0x3f5bd9 || !_0x1ac7b9(_0x3cc000)) {
            break;
          }
        }
      }
      if (_0x342bb3 !== _0x54895f) {
        return;
      }
      _0x4788cc = false;
      _0x1c5edc(_0x3cc000, {
        loading: false,
        scanned: _0x3336dc,
        skippedDirs: _0x5b2f94
      });
    } catch (_0x96a1b7) {
      if (_0x342bb3 !== _0x54895f) {
        return;
      }
      _0x4788cc = false;
      _0x1c5edc(_0x3cc000, {
        error: _0x96a1b7 && _0x96a1b7.message ? _0x96a1b7.message : "搜索失败"
      });
    }
  }
  async function _0x3f9da0(_0x598d99) {
    try {
      var _0x598877 = _0x40237b();
      if (_0x598877 && _0x1116ef) {
        _0x2332f6.set(_0x1116ef, _0x598877.scrollTop || 0);
        if (_0x2332f6.size > 200) {
          var _0x2a7e75 = _0x2332f6.keys().next().value;
          _0x2332f6.delete(_0x2a7e75);
        }
      }
    } catch (_0x180424) {}
    const _0x29615d = _0x39e940();
    const _0x48e42a = _0x29615d[_0x99b214];
    try {
      var _0x5c27bb = document.getElementById("cbUploadBtn");
      if (_0x5c27bb) {
        _0x5c27bb.style.display = "none";
      }
    } catch (_0x4a393a) {}
    const _0x9535e7 = _0x99b214 === "dlna" ? _0x195d28 !== null : _0x99b214 === "smb" ? _0x48e42a && _0x48e42a.ip : _0x99b214 === "sftp" ? _0x48e42a && _0x48e42a.host : _0x99b214 === "local" ? !!_0x598d99 : _0x48e42a && _0x48e42a.url;
    if (!_0x9535e7) {
      _0x3009af();
      return false;
    }
    const _0x25ff69 = ++_0x52763a;
    _0x5c2d38 = true;
    _0x50de36 = _0x598d99;
    _0x423c50(_0x99b214, _0x598d99);
    _0x74e926();
    let _0x3baf48 = false;
    try {
      let _0xb21536 = [];
      if (_0x99b214 === "dlna") {
        const _0x31535b = await _0x1b056a(_0x195d28.controlUrl, _0x598d99);
        if (_0x25ff69 !== _0x52763a) {
          _0x5c2d38 = false;
          return;
        }
        if (_0x31535b.success && _0x31535b.items) {
          _0xb21536 = _0x31535b.items.map(function (_0x5258ab) {
            return {
              name: _0x5258ab.title,
              isDir: _0x5258ab.isDir,
              size: _0x5258ab.size || 0,
              path: _0x5258ab.isDir ? _0x5258ab.id : _0x5258ab.url || _0x5258ab.id,
              modified: "",
              dlnaObjectId: _0x5258ab.id,
              dlnaUrl: _0x5258ab.url || ""
            };
          });
        } else {
          throw new Error(_0x31535b.error || "DLNA浏览失败");
        }
      } else if (_0x99b214 === "smb") {
        const _0x505533 = await window.ipcRenderer.invoke("nas-smb-list", _0x598d99 === "/" ? null : _0x598d99);
        if (_0x25ff69 !== _0x52763a) {
          _0x5c2d38 = false;
          return;
        }
        if (_0x505533.success && _0x505533.items) {
          _0xb21536 = _0x505533.items;
          if (_0x505533.currentPath) {
            _0x50de36 = _0x505533.currentPath;
          }
          if (_0x598d99 === "/" && _0x505533.rootPath) {
            _0x50de36 = _0x505533.rootPath;
          }
        } else {
          throw new Error(_0x505533.error || "SMB读取失败");
        }
      } else if (_0x99b214 === "local") {
        const _0x5c6cda = await window.ipcRenderer.invoke("local-list-dir", _0x598d99);
        if (_0x25ff69 !== _0x52763a) {
          _0x5c2d38 = false;
          return;
        }
        if (_0x5c6cda && _0x5c6cda.success && Array.isArray(_0x5c6cda.items)) {
          _0xb21536 = _0x5c6cda.items;
          if (_0x5c6cda.currentPath) {
            _0x50de36 = _0x5c6cda.currentPath;
          }
        } else {
          throw new Error(_0x5c6cda && _0x5c6cda.error || "本地目录读取失败");
        }
      } else if (_0x99b214 === "sftp") {
        const _0x459873 = await window.ipcRenderer.invoke("nas-sftp-list", _0x598d99);
        if (_0x25ff69 !== _0x52763a) {
          _0x5c2d38 = false;
          return;
        }
        if (_0x459873.success && _0x459873.items) {
          _0xb21536 = _0x459873.items;
        } else {
          throw new Error(_0x459873.error || "SFTP读取失败");
        }
      } else if (_0x99b214 === "openlist") {
        const _0x4f909f = _0x598d99 === "/" ? _0x48e42a.url + "/" : _0x48e42a.url + _0x185d75(_0x598d99) + "/";
        const _0x2cd2d0 = await _0x2277c8(_0x4f909f, _0x48e42a.username, _0x48e42a.password, "1", 45000);
        if (_0x2cd2d0.status === 401) {
          throw new Error("认证失败");
        }
        if (_0x2cd2d0.status === 429) {
          throw _0x136b35(429, "openlist", _0x598d99);
        }
        if (_0x2cd2d0.status !== 200 && _0x2cd2d0.status !== 207) {
          throw new Error("请求失败: " + _0x2cd2d0.status);
        }
        if (_0x25ff69 !== _0x52763a) {
          _0x5c2d38 = false;
          return;
        }
        _0xb21536 = _0x583723(_0x2cd2d0.text, _0x598d99, {
          requestUrl: _0x4f909f
        });
      } else {
        const _0x3c44f9 = _0x598d99 === "/" ? _0x48e42a.url + "/" : _0x48e42a.url + _0x185d75(_0x598d99) + "/";
        const _0x2293f6 = await _0x2277c8(_0x3c44f9, _0x48e42a.username, _0x48e42a.password, "1", 45000);
        if (_0x2293f6.status === 401) {
          throw new Error("认证失败");
        }
        if (_0x2293f6.status !== 200 && _0x2293f6.status !== 207) {
          throw new Error("请求失败: " + _0x2293f6.status);
        }
        if (_0x25ff69 !== _0x52763a) {
          _0x5c2d38 = false;
          return;
        }
        _0xb21536 = _0x583723(_0x2293f6.text, _0x598d99, {
          requestUrl: _0x3c44f9
        });
      }
      if (_0x25ff69 !== _0x52763a) {
        _0x5c2d38 = false;
        return;
      }
      _0xb21536.sort((_0x44edf6, _0x4951f8) => {
        if (_0x44edf6.isDir && !_0x4951f8.isDir) {
          return -1;
        }
        if (!_0x44edf6.isDir && _0x4951f8.isDir) {
          return 1;
        }
        return _0x44edf6.name.localeCompare(_0x4951f8.name, "zh-CN", {
          numeric: true
        });
      });
      _0x5168c2 = true;
      if (_0x99b214 && typeof _0x43fb43[_0x99b214] !== "undefined") {
        _0x43fb43[_0x99b214] = true;
      }
      if (_0x99b214 && typeof _0xd873e8[_0x99b214] !== "undefined" && _0x518fa6) {
        _0xd873e8[_0x99b214] = _0x518fa6;
      }
      _0x4b4521 = _0xb21536;
      await _0x576199(_0xb21536);
      if (_0x25ff69 !== _0x52763a) {
        _0x5c2d38 = false;
        return;
      }
      _0x4d146b(true);
      _0x1b8046();
      _0x1c78ff(_0x99b214 === "dlna" ? _0x598d99 : _0x50de36);
      _0x1fbb96();
      _0x3baf48 = true;
      _0x14cadb(_0x598d99);
      _0x11ec97();
    } catch (_0xe33c23) {
      if (_0x25ff69 !== _0x52763a) {
        _0x5c2d38 = false;
        return;
      }
      console.error("[CloudBrowser] 加载目录失败:", _0xe33c23);
      var _0x4c7aae = "";
      try {
        _0x4c7aae = String(_0xe33c23 && _0xe33c23.stack || "").split("\n").slice(0, 2).join(" ⇐ ").replace(/\s+/g, " ").slice(0, 220);
      } catch (_0x5b968f) {}
      try {
        if (window._debugLog) {
          window._debugLog("[CloudBrowser][charAt诊断] " + (_0xe33c23 && _0xe33c23.message || _0xe33c23) + " @ " + _0x4c7aae);
        }
      } catch (_0x24a2a5) {}
      var _0x375846 = _0x4c7aae.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      _0x5950b5((_0xe33c23.message || "加载失败") + (_0x375846 ? " @ " + _0x375846 : ""));
    }
    _0x5c2d38 = false;
    return _0x3baf48;
  }
  const _0x28cfcf = ["mp4", "m4v", "mkv", "avi", "mov", "webm", "flv", "wmv", "rmvb", "rm", "ts", "m2ts", "mts", "3gp", "3g2", "mpg", "mpeg", "mpe", "vob", "ifo", "ogv", "ogg", "mxf", "asf", "divx", "f4v", "iso", "m3u8", "mpd", "strm"];
  function _0x4d69cf(_0x25842e) {
    if (_0x25842e == null) {
      return "";
    }
    if (typeof _0x25842e === "number" && _0x99b214 === "sftp") {
      return _0x25842e * 1000;
    }
    return _0x25842e;
  }
  async function _0x576199(_0xbd0329) {
    _0x24668c = [];
    try {
      window._cbScrapedVideos = _0x24668c;
    } catch (_0x1f193d) {}
    _0x4bcd67 = [];
    const _0x176141 = _0x51eb67();
    const _0x54a44a = _0x39e940()[_0x99b214] || {};
    const _0x5de65a = _0x57e021(_0x99b214, _0x54a44a, _0x99b214 === "dlna" ? {
      controlUrl: _0x195d28 && _0x195d28.controlUrl
    } : null);
    for (const _0x474066 of _0xbd0329) {
      if (_0x474066.isDir) {
        const _0x13c58a = _0x99b214 === "dlna" ? String(_0x474066.dlnaObjectId || _0x474066.path || "0") : _0x1fdaed(_0x474066.path, _0x99b214);
        _0x4bcd67.push({
          name: _0x474066.name,
          path: _0x13c58a,
          count: 0,
          modified: _0x4d69cf(_0x474066.modified),
          cloudType: _0x99b214,
          sourceKey: _0x5de65a,
          parentPath: _0x99b214 === "dlna" ? String(_0x50de36 || "0") : _0x5238c7(_0x13c58a, _0x99b214),
          deviceKey: _0x99b214 === "dlna" && _0x195d28 ? _0x195d28.controlUrl : "",
          objectId: _0x99b214 === "dlna" ? String(_0x474066.dlnaObjectId || _0x474066.path || "0") : undefined,
          stack: _0x99b214 === "dlna" ? _0x381058.concat([String(_0x474066.dlnaObjectId || _0x474066.path || "0")]) : undefined
        });
      } else {
        const _0x20b5b0 = (_0x474066.name.split(".").pop() || "").toLowerCase();
        if (_0x28cfcf.includes(_0x20b5b0)) {
          const _0x498fee = _0x474066.path;
          const _0x17705c = _0x169114(_0x176141, _0x498fee, _0x5de65a, _0x99b214);
          const _0x4b7f6e = _0x17705c || _0x474066.name;
          const _0x1a0f2e = typeof pwParse === "function" ? pwParse(_0x4b7f6e) : {
            title: _0x4b7f6e,
            year: null
          };
          const _0x52b41a = typeof _0x546d1f === "function" ? _0x546d1f(_0x474066.path) : null;
          const _0xf1564f = _0xf330a5(_0x474066.name, _0x474066.path, _0x52b41a);
          _0x24668c.push({
            name: _0x17705c || _0x474066.name,
            title: _0x1a0f2e.title || _0x474066.name,
            year: _0x1a0f2e.year ? String(_0x1a0f2e.year) : "",
            path: _0x474066.path,
            _tmdbSourceKey: _0x5de65a,
            size: _0xad7a1b(_0x474066.size),
            sizeBytes: _0x474066.size,
            modified: _0x4d69cf(_0x474066.modified),
            badges: _0xf1564f,
            poster: null,
            backdrop: null,
            genre: "",
            duration: "",
            durationStr: "",
            rating: "--",
            desc: "",
            tmdbLoaded: false,
            scrapeDecisionResolved: false,
            matchStatus: "",
            matchReason: "",
            matchCandidates: [],
            id: null,
            type: null,
            season: null,
            episode: null,
            episodeStill: null,
            episodeName: "",
            episodeOverview: "",
            seasonPoster: null,
            seriesPoster: null,
            matchMode: null,
            _parsedTitle: _0x1a0f2e.title || _0x474066.name,
            _parsedSeason: _0x1a0f2e.season ?? null,
            _parsedEpisode: _0x1a0f2e.episode ?? null,
            _parsedIsTV: !!_0x1a0f2e.isTV,
            _identityEvidence: []
          });
          try {
            if (window.UnifiedCache && window.UnifiedCache.tmdb) {
              const _0x4e5e59 = _0x24668c[_0x24668c.length - 1];
              const _0x4c032f = _0x56cde7(_0x474066.path, _0x99b214, _0x4e5e59 && _0x4e5e59._tmdbSourceKey);
              let _0x3a293b = window.UnifiedCache.tmdb.get(_0x4c032f);
              const _0x1b3269 = _0x7456d4(_0x3a293b);
              _0x3a293b = _0x1b3269.value;
              if (_0x1b3269.migrated) {
                window.UnifiedCache.tmdb.set(_0x4c032f, _0x3a293b);
              }
              if (_0x3a293b && Array.isArray(_0x3a293b.mpvVerifiedBadges) && _0x3a293b.mpvVerifiedBadges.length) {
                try {
                  const _0x472d6b = _0x24668c[_0x24668c.length - 1];
                  if (_0x472d6b) {
                    _0x472d6b.badges = _0x3a293b.mpvVerifiedBadges.slice();
                  }
                } catch (_0xa0be4a) {}
              }
              if (_0x1b3269.accepted) {
                const _0x3864e3 = _0x24668c[_0x24668c.length - 1];
                _0x3864e3.id = _0x3a293b.id ?? null;
                _0x3864e3.type = _0x3a293b.type || null;
                if (_0x3a293b.episode != null) {
                  _0x3864e3.title = _0x3a293b.episode + ". " + (_0x3a293b.episodeName || "第" + _0x3a293b.episode + "集");
                } else if (_0x3a293b.title) {
                  _0x3864e3.title = _0x3a293b.title;
                }
                if (_0x3a293b.year) {
                  _0x3864e3.year = _0x3a293b.year;
                }
                _0x3864e3.season = _0x3a293b.season ?? null;
                _0x3864e3.episode = _0x3a293b.episode ?? null;
                _0x3864e3.episodeStill = _0x3a293b.episodeStill || null;
                _0x3864e3.episodeName = _0x3a293b.episodeName || "";
                _0x3864e3.episodeOverview = _0x3a293b.episodeOverview || "";
                _0x3864e3.seasonPoster = _0x3a293b.seasonPoster || null;
                _0x3864e3.seriesPoster = _0x3a293b.seriesPoster || _0x3a293b.poster || null;
                _0x3864e3.poster = _0x3a293b.episodeStill || _0x3a293b.seasonPoster || _0x3a293b.poster || null;
                _0x3864e3.backdrop = _0x3a293b.backdrop || null;
                _0x3864e3.genre = _0x3a293b.genres || "";
                _0x3864e3.rating = _0x3a293b.rating || "--";
                _0x3864e3.desc = _0x3a293b.episodeOverview || _0x3a293b.overview || "";
                _0x3864e3.matchMode = _0x3a293b.matchMode || "auto";
                _0x24fa85(_0x3864e3, {
                  status: "accepted",
                  reason: _0x3a293b._decisionReason || "cached_verified_identity",
                  score: Number(_0x3a293b._decisionScore || 0),
                  margin: Number(_0x3a293b._decisionMargin || 0),
                  candidates: Array.isArray(_0x3a293b._decisionCandidates) ? _0x3a293b._decisionCandidates : []
                });
                _0x3864e3.tmdbLoaded = true;
                if (_0x3a293b.runtime) {
                  const _0x12858b = Math.floor(_0x3a293b.runtime / 60);
                  const _0x2008ed = _0x3a293b.runtime % 60;
                  _0x3864e3.duration = _0x12858b > 0 ? _0x12858b + "h " + _0x2008ed + "m" : _0x2008ed + "m";
                  _0x3864e3.durationStr = _0x12858b + ":" + String(_0x2008ed).padStart(2, "0") + ":00";
                }
                try {
                  if (_0x3864e3.type === "tv" && _0x3864e3.id != null && _0x3864e3.season != null && _0x3864e3.episode != null && (!_0x3864e3.episodeStill || !_0x3864e3.seasonPoster)) {
                    const _0x141640 = (typeof _0x3fc6d0 !== "undefined" ? _0x3fc6d0 : "cb_season_") + _0x3864e3.id + "_" + _0x3864e3.season;
                    const _0x3e2798 = window.UnifiedCache.tmdb.get(_0x141640);
                    if (_0x3e2798 && _0x3e2798.episodes && Array.isArray(_0x3e2798.episodes)) {
                      const _0x461115 = _0x3e2798.episodes.find(function (_0x435c06) {
                        return _0x435c06.episode_number === _0x3864e3.episode;
                      });
                      if (_0x461115 && _0x461115.still_path && !_0x3864e3.episodeStill) {
                        _0x3864e3.episodeStill = window.tmdbImageUrl(_0x461115.still_path, "w300");
                        if (!_0x3864e3.poster || _0x3864e3.poster === _0x3864e3.seasonPoster) {
                          _0x3864e3.poster = _0x3864e3.episodeStill;
                        }
                      }
                      if (_0x3e2798.seasonPoster && !_0x3864e3.seasonPoster) {
                        _0x3864e3.seasonPoster = window.tmdbImageUrl(_0x3e2798.seasonPoster, "w500");
                      }
                    }
                  }
                } catch (_0x57078f) {}
              }
            }
          } catch (_0xd9fb9) {}
        }
      }
    }
    await _0x3f9838(_0x24668c);
    try {
      if (window.cb_polaris && window.cb_polaris.scoring && typeof window.cb_polaris.scoring.markAnomalies === "function") {
        window.cb_polaris.scoring.markAnomalies(_0x24668c);
      }
    } catch (_0x276d1c) {}
    _0x21a62a();
  }
  const _0x2c7a0f = 6;
  let _0x516a28 = [];
  let _0x226fe5 = false;
  const _0xe16cf4 = new Set();
  const _0x20c871 = [];
  const _0x46f710 = new Set();
  let _0x16c232 = 0;
  let _0x1ff9b7 = null;
  function _0x3531e6(_0x2f5038, _0x1cf1d6) {
    try {
      if (typeof _0x2f5038 !== "string" || !/^https?:\/\//i.test(_0x2f5038)) {
        return;
      }
      if (_0xe16cf4.has(_0x2f5038)) {
        return;
      }
      const _0x17706e = _0x4b2808();
      _0xe16cf4.add(_0x2f5038);
      while (_0xe16cf4.size > _0x17706e.preloadMax) {
        const _0x59772f = _0xe16cf4.values().next().value;
        if (!_0x59772f) {
          break;
        }
        _0xe16cf4.delete(_0x59772f);
      }
      _0x20c871.push({
        url: _0x2f5038,
        priority: _0x1cf1d6 || 5,
        ts: Date.now()
      });
      _0x20c871.sort(function (_0x20e492, _0x2514ec) {
        return _0x20e492.priority - _0x2514ec.priority || _0x20e492.ts - _0x2514ec.ts;
      });
      if (!_0x1ff9b7) {
        _0x1ff9b7 = setTimeout(function () {
          _0x1ff9b7 = null;
          _0xaccc49();
        }, 0);
      }
    } catch (_0x2a3539) {}
  }
  function _0xaccc49() {
    try {
      const _0x95d2ae = _0x4b2808();
      const _0x230f51 = Math.max(1, _0x95d2ae.preloadConcurrency || 3);
      while (_0x16c232 < _0x230f51 && _0x20c871.length > 0) {
        const _0x7ac0e7 = _0x20c871.shift();
        if (!_0x7ac0e7 || !_0xe16cf4.has(_0x7ac0e7.url)) {
          continue;
        }
        _0x16c232++;
        const _0x3e36ae = new Image();
        _0x46f710.add(_0x3e36ae);
        _0x3e36ae.decoding = "async";
        _0x3e36ae.loading = "eager";
        const _0x299264 = function () {
          _0x46f710.delete(_0x3e36ae);
          _0x16c232 = Math.max(0, _0x16c232 - 1);
          if (_0x20c871.length > 0) {
            _0xaccc49();
          }
        };
        _0x3e36ae.onload = _0x299264;
        _0x3e36ae.onerror = _0x299264;
        _0x3e36ae.src = _0x7ac0e7.url;
      }
    } catch (_0x222aad) {
      _0x16c232 = 0;
    }
  }
  function _0x9623cf() {
    try {
      const _0x4e9ae0 = Array.from(arguments).filter(function (_0x224e6e) {
        return typeof _0x224e6e === "string" && /^https?:\/\//i.test(_0x224e6e);
      });
      _0x4e9ae0.forEach(function (_0x5c1011, _0xd75889) {
        _0x3531e6(_0x5c1011, _0xd75889 + 1);
      });
    } catch (_0x53b9c9) {}
  }
  function _0x4bbaab(_0x34debd) {
    try {
      if (!_0x34debd) {
        return _0x34debd;
      }
      var _0xcb8013 = String(_0x34debd);
      var _0x3a3753 = _0xcb8013.match(/^(https?:\/\/127\.0\.0\.1:\d+\/tmdbimg\/)w(?:300|500|780)(\/[^?#]+)$/i);
      if (_0x3a3753) {
        return _0x3a3753[1] + "original" + _0x3a3753[2];
      }
      _0x3a3753 = _0xcb8013.match(/^(https?:\/\/[^/]+\/(?:image\/)?t\/p\/)w(?:300|500|780)(\/[^?#]+)$/i);
      if (_0x3a3753) {
        return _0x3a3753[1] + "original" + _0x3a3753[2];
      }
      return _0xcb8013;
    } catch (_0x6b9237) {
      return _0x34debd;
    }
  }
  function _0x1a8bde(_0x270d5f) {
    try {
      const _0x54735e = _0x4b2808();
      const _0x4b7e13 = Array.isArray(_0x270d5f) ? _0x270d5f.slice(0, _0x54735e.preloadAhead || 12) : [];
      _0x4b7e13.forEach(function (_0x516af9, _0x4bf1e7) {
        if (!_0x516af9) {
          return;
        }
        const _0x5c5673 = _0x4bf1e7 < 4 ? 1 : _0x4bf1e7 < 12 ? 2 : 3;
        _0x3531e6(_0x4bbaab(_0x516af9.episodeStill || _0x516af9.seasonPoster || _0x516af9.poster), _0x5c5673);
        _0x3531e6(_0x516af9.backdrop, _0x5c5673 + 1);
      });
    } catch (_0x37a575) {}
  }
  function _0x4af27e() {
    if (document.getElementById("cb-ai-indicator-style")) {
      return;
    }
    try {
      var _0x239cd3 = document.createElement("style");
      _0x239cd3.id = "cb-ai-indicator-style";
      _0x239cd3.textContent = ".cb-video-card.cb-ai-scraping{position:relative;}.cb-video-card.cb-ai-scraping::after{content:\"AI 刮削中\";position:absolute;top:6px;left:6px;z-index:6;font-size:11px;line-height:1;padding:3px 7px;border-radius:5px;color:#fff;background:rgba(20,20,22,.6);letter-spacing:.5px;pointer-events:none;animation:cbAiPulse 1.5s ease-in-out infinite;}@keyframes cbAiPulse{0%,100%{opacity:.4}50%{opacity:.95}}";
      document.head.appendChild(_0x239cd3);
    } catch (_0x46bb29) {}
  }
  async function _0x582b5b(_0x382fc5 = null) {
    const _0x6d2b8 = _0x4b2808();
    const _0x2a7dc1 = _0x382fc5 || _0x24668c;
    const _0x207e34 = (_0x2a7dc1 || []).filter(function (_0x5dafbc) {
      return _0x5dafbc && _0x5dafbc.tmdbLoaded !== true && _0x5dafbc.scrapeDecisionResolved !== true && (!_0x5dafbc._scrapeRetryAt || Number(_0x5dafbc._scrapeRetryAt) <= Date.now());
    }).slice(0, _0x382fc5 ? _0x2a7dc1.length : _0x6d2b8.viewportBatchLimit || 12);
    const _0x4a5f34 = _0x5c0d89;
    const _0x4956c7 = _0xd9cc08;
    const _0x46b481 = _0x57e021(_0x99b214 || "cd2");
    if (!_0x207e34.length) {
      return;
    }
    const _0x969f3b = typeof _0x1bfcf4 === "function" && _0x1bfcf4();
    if (_0x969f3b) {
      _0x4af27e();
    }
    const _0x41f64e = Math.max(1, _0x6d2b8.tmdbConcurrency || _0x2c7a0f);
    for (let _0x4d2a5d = 0; _0x4d2a5d < _0x207e34.length; _0x4d2a5d += _0x41f64e) {
      const _0x417381 = _0x207e34.slice(_0x4d2a5d, _0x4d2a5d + _0x41f64e);
      await Promise.all(_0x417381.map(async function (_0x44d72d) {
        let _0x4ddfb9 = null;
        try {
          if (!_0xa4533c(_0x4a5f34, _0x4956c7) || _0x24668c.indexOf(_0x44d72d) < 0) {
            return;
          }
          if (_0x969f3b) {
            try {
              _0x4ddfb9 = document.querySelector(".cb-video-card[data-path=\"" + CSS.escape(_0x44d72d.path) + "\"]");
              if (_0x4ddfb9) {
                _0x4ddfb9.classList.add("cb-ai-scraping");
              }
            } catch (_0x52f9bc) {}
          }
          const _0x81f9ba = await _0x5692db(_0x44d72d.name, _0x44d72d.path, _0x44d72d._skipFolderSearch, _0x44d72d._tmdbSourceKey || _0x46b481);
          if (!_0xa4533c(_0x4a5f34, _0x4956c7) || _0x24668c.indexOf(_0x44d72d) < 0) {
            return;
          }
          if (_0x1528a0(_0x81f9ba)) {
            const _0x365edc = _0x81f9ba.poster || _0x81f9ba._bangumiPosterUrl || null;
            _0x44d72d.title = _0x81f9ba.episode != null ? _0x81f9ba.episode + ". " + (_0x81f9ba.episodeName || "第" + _0x81f9ba.episode + "集") : _0x81f9ba.title || _0x44d72d.title;
            _0x44d72d.year = _0x81f9ba.year || _0x44d72d.year;
            _0x44d72d.poster = _0x365edc || _0x44d72d.poster;
            _0x44d72d.backdrop = _0x81f9ba.backdrop || null;
            _0x44d72d.genre = _0x81f9ba.genres || "";
            _0x44d72d.rating = _0x81f9ba.rating || "--";
            _0x44d72d.desc = _0x81f9ba.episodeOverview || _0x81f9ba.overview || "";
            _0x44d72d.id = _0x81f9ba.id;
            _0x44d72d.type = _0x81f9ba.type;
            if (_0x81f9ba.logo) {
              _0x44d72d.logo = _0x81f9ba.logo;
            }
            if (_0x81f9ba.imdbId) {
              _0x44d72d.imdbId = _0x81f9ba.imdbId;
            }
            if (_0x81f9ba.tvdbId != null) {
              _0x44d72d.tvdbId = _0x81f9ba.tvdbId;
            }
            if (_0x81f9ba.wikidataId) {
              _0x44d72d.wikidataId = _0x81f9ba.wikidataId;
            }
            if (_0x81f9ba.malId != null) {
              _0x44d72d.malId = _0x81f9ba.malId;
            }
            if (_0x81f9ba.aniDbId != null) {
              _0x44d72d.aniDbId = _0x81f9ba.aniDbId;
            }
            if (_0x81f9ba.aniListId != null) {
              _0x44d72d.aniListId = _0x81f9ba.aniListId;
            }
            if (_0x81f9ba.kitsuId != null) {
              _0x44d72d.kitsuId = _0x81f9ba.kitsuId;
            }
            _0x44d72d.season = _0x81f9ba.season ?? null;
            _0x44d72d.episode = _0x81f9ba.episode ?? null;
            _0x44d72d.episodeStill = _0x81f9ba.episodeStill || null;
            _0x44d72d.episodeName = _0x81f9ba.episodeName || "";
            _0x44d72d.episodeOverview = _0x81f9ba.episodeOverview || "";
            _0x44d72d.seasonPoster = _0x81f9ba.seasonPoster || null;
            _0x44d72d.seriesPoster = _0x365edc || null;
            _0x44d72d.matchMode = _0x81f9ba.matchMode || "auto";
            _0x24fa85(_0x44d72d, {
              status: "accepted",
              reason: _0x81f9ba._decisionReason || "verified_identity",
              score: Number(_0x81f9ba._decisionScore || 0),
              margin: Number(_0x81f9ba._decisionMargin || 0),
              candidates: Array.isArray(_0x81f9ba._decisionCandidates) ? _0x81f9ba._decisionCandidates : []
            });
            if (_0x81f9ba.episodeStill) {
              _0x44d72d.poster = _0x81f9ba.episodeStill;
            } else if (_0x81f9ba.seasonPoster) {
              _0x44d72d.poster = _0x81f9ba.seasonPoster;
            }
            if (Array.isArray(_0x81f9ba.nfoBadges) && _0x81f9ba.nfoBadges.length) {
              const _0x1f46dc = _0x81f9ba.nfoBadges.concat(Array.isArray(_0x44d72d.badges) ? _0x44d72d.badges : []);
              _0x44d72d.badges = _0x1f46dc.filter(function (_0x5c7d1d, _0x456db2) {
                return _0x5c7d1d && _0x1f46dc.indexOf(_0x5c7d1d) === _0x456db2;
              });
            }
            if (_0x81f9ba.runtime) {
              const _0x1f726d = Math.floor(_0x81f9ba.runtime / 60);
              const _0x19535f = _0x81f9ba.runtime % 60;
              _0x44d72d.duration = _0x1f726d > 0 ? _0x1f726d + "h " + _0x19535f + "m" : _0x19535f + "m";
              _0x44d72d.durationStr = _0x1f726d + ":" + String(_0x19535f).padStart(2, "0") + ":00";
            }
            _0x44d72d.tmdbLoaded = true;
            _0x44d72d.scrapeDecisionResolved = true;
            _0x44d72d.matchStatus = "accepted";
            _0x44d72d.matchReason = _0x81f9ba._decisionReason || "verified_identity";
            _0x44d72d.matchCandidates = _0x81f9ba._decisionCandidates || [];
            delete _0x44d72d._scrapeRetryAt;
            _0x9623cf(_0x4bbaab(_0x44d72d.episodeStill), _0x4bbaab(_0x44d72d.seasonPoster), _0x4bbaab(_0x44d72d.seriesPoster), _0x4bbaab(_0x44d72d.poster), _0x44d72d.backdrop);
            try {
              _0x58ae46.delete(_0x18bf38(_0x99b214 || "", String(_0x44d72d.path || "").replace(/[\\/][^\\/]*$/, ""), _0x44d72d._tmdbSourceKey || _0x46b481));
            } catch (_0x5a2ff3) {}
          } else if (_0x16e476(_0x81f9ba)) {
            _0x44d72d.tmdbLoaded = false;
            _0x44d72d.matchStatus = _0x81f9ba._decisionStatus || "ambiguous";
            _0x44d72d.matchReason = _0x81f9ba._decisionReason || "unresolved_identity";
            _0x44d72d.matchCandidates = _0x81f9ba._decisionCandidates || [];
            _0x44d72d.scrapeDecisionResolved = _0x44d72d.matchStatus !== "transient_fail";
            if (!_0x44d72d.scrapeDecisionResolved) {
              _0x44d72d._scrapeRetryAt = Date.now() + 60000;
            }
          } else {
            _0x44d72d.tmdbLoaded = false;
            _0x44d72d.scrapeDecisionResolved = false;
            _0x44d72d._scrapeRetryAt = Date.now() + 60000;
          }
          delete _0x44d72d._skipFolderSearch;
          _0x128cf8(_0x44d72d);
          if (window.cbCurrentHero && window.cbCurrentHero.path === _0x44d72d.path && _0xa4533c(_0x4a5f34, _0x4956c7)) {
            _0x11e623(_0x44d72d);
          }
        } catch (_0xbb3b81) {
          if (_0xa4533c(_0x4a5f34, _0x4956c7) && _0x24668c.indexOf(_0x44d72d) >= 0) {
            _0x44d72d.tmdbLoaded = false;
            _0x44d72d.scrapeDecisionResolved = false;
            _0x44d72d.matchStatus = "transient_fail";
            _0x44d72d.matchReason = _0xbb3b81 && _0xbb3b81.message || "tmdb_load_error";
            _0x44d72d._scrapeRetryAt = Date.now() + 60000;
          }
          console.warn("[CloudBrowser] TMDB加载失败:", _0x44d72d.name, _0xbb3b81);
        } finally {
          if (_0x4ddfb9) {
            _0x4ddfb9.classList.remove("cb-ai-scraping");
          }
        }
      }));
    }
    if (_0xa4533c(_0x4a5f34, _0x4956c7)) {
      _0x4d146b(false);
    }
  }
  function _0x426ca7(_0x481eca) {
    const _0x39ca83 = Array.isArray(_0x481eca && _0x481eca.badges) ? _0x481eca.badges : [];
    const _0x3d0949 = [];
    const _0x5ca18a = new Set();
    _0x39ca83.forEach(_0xb507f3 => {
      const _0x206840 = String(_0xb507f3 || "").trim();
      if (!_0x206840) {
        return;
      }
      if (/^(CC|SDH|AD)$/.test(_0x206840)) {
        return;
      }
      const _0x16e4e6 = _0x206840.toLowerCase();
      if (_0x5ca18a.has(_0x16e4e6)) {
        return;
      }
      _0x5ca18a.add(_0x16e4e6);
      _0x3d0949.push(_0x206840);
    });
    return _0x3d0949.join(" ");
  }
  function _0x2e7640(_0x1f22a6) {
    const _0x41484a = [];
    if (_0x1f22a6 && _0x1f22a6.year) {
      _0x41484a.push(String(_0x1f22a6.year));
    }
    if (_0x1f22a6 && _0x1f22a6.size) {
      _0x41484a.push(String(_0x1f22a6.size));
    }
    const _0x34fde3 = _0x426ca7(_0x1f22a6);
    if (_0x34fde3) {
      _0x41484a.push(_0x34fde3);
    }
    return _0x41484a.join(" · ");
  }
  function _0x3522aa(_0x589d7f) {
    const _0x12059a = String(_0x589d7f == null ? "" : _0x589d7f).trim();
    if (!_0x12059a) {
      return "";
    }
    return _0x12059a.replace(/\.(mp4|mkv|avi|mov|webm|m4v|ts|flv|wmv|rmvb|m2ts|iso)$/i, "");
  }
  function _0x1a2ff2(_0x245453) {
    if (!_0x245453) {
      return "";
    }
    const _0x13880e = _0x245453._parsedSeason ?? _0x245453.season;
    const _0x28e562 = _0x245453._parsedEpisode ?? _0x245453.episode;
    if (_0x28e562 == null) {
      return "";
    }
    if (_0x13880e != null) {
      return "S" + String(_0x13880e).padStart(2, "0") + "E" + String(_0x28e562).padStart(2, "0");
    }
    return "EP" + String(_0x28e562).padStart(2, "0");
  }
  function _0x581bc7(_0x846fa4) {
    if (!_0x846fa4 || !_0x846fa4.tmdbLoaded || !_0x846fa4.title) {
      return false;
    }
    return _0x846fa4.id != null || !!_0x846fa4.type || !!_0x846fa4.matchMode || !!_0x846fa4.poster || !!_0x846fa4.backdrop || !!_0x846fa4.episodeStill || !!_0x846fa4.seasonPoster || !!_0x846fa4.seriesPoster || !!_0x846fa4.genre || !!_0x846fa4.rating && _0x846fa4.rating !== "--" || !!_0x846fa4.desc || !!_0x846fa4.episodeName || !!_0x846fa4.episodeOverview;
  }
  function _0x2dbb74(_0x53a478) {
    if (!_0x53a478) {
      return "";
    }
    if (_0x581bc7(_0x53a478)) {
      var _0x1768fc = _0x53a478._parsedSeason ?? _0x53a478.season;
      var _0x4a12d6 = _0x53a478._parsedEpisode ?? _0x53a478.episode;
      if (_0x4a12d6 != null) {
        var _0x5d0a21 = "S" + String(_0x1768fc ?? 1).padStart(2, "0") + "E" + String(_0x4a12d6).padStart(2, "0");
        var _0x271509 = _0x53a478.episodeName || "";
        if (_0x271509) {
          return _0x5d0a21 + " · " + _0x271509;
        } else {
          return _0x5d0a21;
        }
      }
      return String(_0x53a478.title);
    }
    return _0x3522aa(_0x53a478.name || _0x53a478.title || "");
  }
  function _0x213060(_0x175751) {
    if (!_0x175751) {
      return "";
    }
    return String(_0x175751.name || _0x2dbb74(_0x175751) || _0x175751.title || "");
  }
  function _0x1dc5e0(_0x373a30, _0x356c46) {
    var _0x251d8b = String(_0x373a30 || "");
    var _0x28167f = _0x356c46 || 34;
    if (_0x251d8b.length <= _0x28167f) {
      return _0x251d8b;
    }
    var _0x5e0c81 = Math.ceil((_0x28167f - 1) * 0.58);
    var _0x208d8f = _0x28167f - 1 - _0x5e0c81;
    return _0x251d8b.slice(0, _0x5e0c81) + "…" + _0x251d8b.slice(_0x251d8b.length - _0x208d8f);
  }
  function _0x1e624d(_0x640b07) {
    const _0x20995d = [];
    const _0x5b8b4e = _0x640b07 && !_0x581bc7(_0x640b07) ? _0x1a2ff2(_0x640b07) : "";
    if (_0x5b8b4e) {
      _0x20995d.push(_0x5b8b4e);
    }
    const _0x2ab9d7 = _0x2e7640(_0x640b07);
    if (_0x2ab9d7) {
      _0x20995d.push(_0x2ab9d7);
    }
    return _0x20995d.join(" | ");
  }
  function _0x4ebe1a(_0x2f0983, _0x135970, _0x4132ec) {
    const _0x491da1 = Array.isArray(_0x2f0983) ? _0x2f0983.slice() : [];
    const _0x467ac3 = Math.max(1, Math.min(_0x135970 || 1, _0x491da1.length || 1));
    let _0x1fc274 = 0;
    async function _0x4dcf40() {
      while (_0x1fc274 < _0x491da1.length) {
        const _0x97f1ef = _0x1fc274++;
        await _0x4132ec(_0x491da1[_0x97f1ef], _0x97f1ef);
      }
    }
    const _0x5cfb3f = [];
    for (let _0x45408f = 0; _0x45408f < _0x467ac3; _0x45408f++) {
      _0x5cfb3f.push(_0x4dcf40());
    }
    return Promise.all(_0x5cfb3f);
  }
  function _0x47fa6d(_0x1070f2, _0x3c5ca5) {
    const _0x152154 = Array.isArray(_0x1070f2) ? _0x1070f2 : [];
    const _0x6ec601 = [];
    const _0x2b9fd3 = new Set();
    _0x152154.forEach(function (_0x535e4e) {
      if (!_0x535e4e || !_0x535e4e.path || _0x2b9fd3.has(_0x535e4e.path)) {
        return;
      }
      _0x2b9fd3.add(_0x535e4e.path);
      _0x6ec601.push(_0x535e4e);
    });
    if (!_0x6ec601.length) {
      return Promise.resolve();
    }
    const _0x572971 = Math.max(1, _0x3c5ca5 || 16);
    let _0x5631fe = 0;
    return new Promise(function (_0x1f44e1) {
      const _0x4a337a = window.requestAnimationFrame || function (_0x2f16bd) {
        return setTimeout(_0x2f16bd, 16);
      };
      const _0x18c57e = function () {
        const _0x3e38c2 = Math.min(_0x5631fe + _0x572971, _0x6ec601.length);
        for (; _0x5631fe < _0x3e38c2; _0x5631fe++) {
          try {
            _0x128cf8(_0x6ec601[_0x5631fe]);
          } catch (_0x2d1b6c) {}
        }
        if (_0x5631fe < _0x6ec601.length) {
          _0x4a337a(_0x18c57e);
        } else {
          _0x1f44e1();
        }
      };
      _0x4a337a(_0x18c57e);
    });
  }
  function _0x128cf8(_0x4ea2b7) {
    if (!_0x4ea2b7) {
      return;
    }
    try {
      if (typeof _0x24668c !== "undefined" && Array.isArray(_0x24668c) && _0x24668c.indexOf(_0x4ea2b7) < 0) {
        return;
      }
    } catch (_0x1759e0) {}
    const _0x295eb7 = document.querySelector(".cb-video-card[data-path=\"" + CSS.escape(_0x4ea2b7.path) + "\"]");
    if (!_0x295eb7) {
      return;
    }
    const _0x478f36 = _0x295eb7.querySelector(".cb-card-thumb");
    let _0x2eb365 = _0x295eb7.querySelector(".cb-card-thumb img:not(.cb-title-logo)");
    const _0x10314a = _0x295eb7.querySelector(".cb-card-title");
    const _0xf566d = _0x295eb7.querySelector(".cb-card-meta");
    const _0x12b4ff = _0x2dbb74(_0x4ea2b7);
    const _0x41929a = _0x213060(_0x4ea2b7);
    const _0xb91f6c = _0x4bbaab(_0x4ea2b7.episodeStill || _0x4ea2b7.seasonPoster || _0x4ea2b7.poster);
    if (_0xb91f6c) {
      if (_0x2eb365) {
        _0x2eb365.src = _0xb91f6c;
        _0x2eb365.removeAttribute("data-src");
        _0x2eb365.classList.remove("pw-lazy");
        _0x2eb365.classList.add("pw-lazy-loaded");
        _0x2eb365.style.display = "";
        _0x2eb365.onerror = () => {
          _0x2eb365.style.display = "none";
        };
      } else if (_0x478f36) {
        _0x2eb365 = document.createElement("img");
        try {
          _0x2eb365.decoding = "async";
        } catch (_0x466b10) {}
        _0x2eb365.src = _0xb91f6c;
        _0x2eb365.alt = _0x12b4ff;
        _0x2eb365.classList.add("pw-lazy-loaded");
        _0x2eb365.onerror = () => {
          _0x2eb365.style.display = "none";
        };
        _0x478f36.insertBefore(_0x2eb365, _0x478f36.firstChild);
        _0x478f36.style.background = "";
      }
    }
    try {
      if (_0x478f36 && (_0xb91f6c || _0x4ea2b7.tmdbLoaded || _0x4ea2b7.scrapeDecisionResolved)) {
        _0x478f36.classList.remove("cb-thumb-loading");
      }
    } catch (_0x3e4d0a) {}
    if (_0x10314a) {
      _0x10314a.textContent = _0x12b4ff;
      _0x10314a.title = _0x41929a;
    }
    if (_0xf566d) {
      _0xf566d.textContent = _0x1e624d(_0x4ea2b7);
    }
    try {
      const _0x2ae639 = _0x295eb7.querySelector(".cb-card-info");
      let _0x6ede3d = _0x295eb7.querySelector(".cb-card-filename");
      const _0x4dd4ed = String(_0x4ea2b7.name || "");
      const _0x530736 = _0x581bc7(_0x4ea2b7) && _0x4dd4ed && _0x4dd4ed !== _0x12b4ff;
      if (_0x530736) {
        if (!_0x6ede3d && _0x2ae639 && _0xf566d) {
          _0x6ede3d = document.createElement("div");
          _0x6ede3d.className = "cb-card-filename";
          _0xf566d.insertAdjacentElement("afterend", _0x6ede3d);
        }
        if (_0x6ede3d) {
          _0x6ede3d.textContent = _0x1dc5e0(_0x4dd4ed, 34);
          _0x6ede3d.title = _0x4dd4ed;
        }
      } else if (_0x6ede3d) {
        _0x6ede3d.remove();
      }
    } catch (_0xefd0d0) {}
    try {
      const _0x3abc3d = _0x295eb7.querySelector(".cb-ep-picker-btn");
      if (_0x3abc3d) {
        _0x3abc3d.style.display = _0x4ea2b7.type === "tv" ? "flex" : "none";
      }
    } catch (_0x24f161) {}
    try {
      if (_0x478f36) {
        let _0x5ab914 = _0x478f36.querySelector(".cb-ep-unresolved-badge");
        if (_0x4ea2b7._cbEpUnresolved) {
          if (!_0x5ab914) {
            _0x5ab914 = document.createElement("div");
            _0x5ab914.className = "cb-ep-unresolved-badge";
            _0x5ab914.title = "集号未识别,点蓝色箭头手动指定";
            _0x5ab914.textContent = "!";
            _0x478f36.appendChild(_0x5ab914);
          }
        } else if (_0x5ab914) {
          _0x5ab914.remove();
        }
      }
    } catch (_0x1a1f5c) {}
    try {
      if (_0x478f36) {
        let _0x446f4c = _0x478f36.querySelector(".cb-title-logo");
        if (_0x581bc7(_0x4ea2b7) && typeof _0x4ea2b7.logo === "string" && _0x4ea2b7.logo) {
          if (!_0x446f4c) {
            _0x446f4c = document.createElement("img");
            _0x446f4c.className = "cb-title-logo";
            _0x446f4c.alt = "";
            _0x446f4c.draggable = false;
            _0x446f4c.onerror = function () {
              this.style.display = "none";
            };
            _0x478f36.appendChild(_0x446f4c);
          }
          if (_0x446f4c.getAttribute("src") !== _0x4ea2b7.logo) {
            _0x446f4c.style.display = "";
            _0x446f4c.src = _0x4ea2b7.logo;
          }
        } else {
          if (_0x446f4c) {
            _0x446f4c.remove();
          }
          if (_0x581bc7(_0x4ea2b7) && typeof _0x4ea2b7.logo === "undefined") {
            _0x2a9806(_0x4ea2b7);
          }
        }
      }
    } catch (_0x1462b8) {}
  }
  const _0x1110f6 = new Map();
  let _0x371d21 = 0;
  const _0x10c0c9 = [];
  function _0x2a9806(_0x165155) {
    if (!_0x165155 || typeof _0x165155.logo !== "undefined") {
      return;
    }
    if (!_0x1528a0(_0x165155)) {
      return;
    }
    const _0x3a5a65 = _0x165155.id != null && _0x165155.id !== "" ? _0x165155.id : _0x165155.tmdbId || "";
    if (!_0x3a5a65 || typeof _0x4be649 !== "function") {
      return;
    }
    _0x165155.logo = null;
    const _0x436837 = _0x177080.normalizeType(_0x165155.type || _0x165155.mediaType);
    if (!_0x436837) {
      return;
    }
    const _0x2c94b2 = _0x436837 + ":" + String(_0x3a5a65);
    let _0x31a454 = _0x1110f6.get(_0x2c94b2);
    if (!_0x31a454) {
      _0x31a454 = async function () {
        while (_0x371d21 >= 4) {
          await new Promise(function (_0x5c957c) {
            _0x10c0c9.push(_0x5c957c);
          });
        }
        _0x371d21++;
        try {
          return await _0x4be649(_0x3a5a65, _0x436837);
        } finally {
          _0x371d21--;
          const _0x3aeda2 = _0x10c0c9.shift();
          if (_0x3aeda2) {
            _0x3aeda2();
          }
        }
      }();
      _0x1110f6.set(_0x2c94b2, _0x31a454);
      _0x31a454.then(function () {
        _0x1110f6.delete(_0x2c94b2);
      }, function () {
        _0x1110f6.delete(_0x2c94b2);
      });
    }
    const _0x53e77d = _0x165155.path;
    const _0x5163a5 = _0x56cde7(_0x53e77d, _0x99b214, _0x165155._tmdbSourceKey);
    _0x31a454.then(function (_0x2bb859) {
      if (!_0x2bb859) {
        return;
      }
      _0x165155.logo = _0x2bb859;
      try {
        if (window.UnifiedCache && window.UnifiedCache.tmdb && _0x53e77d) {
          const _0x92900b = window.UnifiedCache.tmdb.get(_0x5163a5);
          if (_0x1528a0(_0x92900b)) {
            _0x92900b.logo = _0x2bb859;
            window.UnifiedCache.tmdb.set(_0x5163a5, _0x92900b);
          }
        }
      } catch (_0x11df5d) {}
      try {
        _0x128cf8(_0x165155);
      } catch (_0x422600) {}
    }).catch(function () {});
  }
  function _0x353015(_0x4f9919) {
    const _0x259ff6 = _0x4f9919 && _0x4f9919.modified;
    if (_0x259ff6 == null || _0x259ff6 === "") {
      return 0;
    }
    const _0x4acb1d = typeof _0x259ff6 === "number" ? _0x259ff6 : /^\d+$/.test(String(_0x259ff6)) ? Number(_0x259ff6) : Date.parse(_0x259ff6);
    if (!Number.isFinite(_0x4acb1d) || _0x4acb1d <= 0) {
      return 0;
    }
    return _0x4acb1d;
  }
  function _0x3d3a96(_0x2eb493, _0x1b238a) {
    return String(_0x2eb493.name || "").localeCompare(String(_0x1b238a.name || ""), "zh-CN", {
      numeric: true
    });
  }
  function _0x354f96(_0x4179f5) {
    let _0x1c818a = String(_0x4179f5 && _0x4179f5.path || "");
    if (/^https?:\/\//i.test(_0x1c818a)) {
      _0x1c818a = _0x1c818a.split("?")[0].split("#")[0];
    }
    const _0x272bce = _0x1c818a.split(/[\\/]/).pop() || "";
    const _0x5de098 = _0x272bce.lastIndexOf(".");
    if (_0x5de098 > 0) {
      return _0x272bce.slice(_0x5de098 + 1).toLowerCase();
    } else {
      return "";
    }
  }
  function _0x28b3d7(_0x3d83a0, _0x25fad8, _0x2b9549) {
    const _0x63fc39 = _0x186df3[_0x14a606] || _0x1c4fde[_0x14a606] || 1;
    if (_0x14a606 === "time") {
      const _0x4fb49f = _0x353015(_0x25fad8) - _0x353015(_0x3d83a0);
      if (_0x4fb49f) {
        return _0x4fb49f * _0x63fc39;
      }
    } else if (_0x14a606 === "size") {
      const _0x5a62dc = (Number(_0x25fad8.sizeBytes) || 0) - (Number(_0x3d83a0.sizeBytes) || 0);
      if (_0x5a62dc) {
        return _0x5a62dc * _0x63fc39;
      }
    } else if (_0x14a606 === "type") {
      const _0x478026 = _0x2b9549 ? "" : _0x354f96(_0x3d83a0);
      const _0x43075f = _0x2b9549 ? "" : _0x354f96(_0x25fad8);
      if (_0x478026 !== _0x43075f) {
        return (_0x478026 < _0x43075f ? -1 : 1) * _0x63fc39;
      }
    } else if (_0x14a606 === "name" && _0x63fc39 === -1) {
      return -_0x3d3a96(_0x3d83a0, _0x25fad8);
    }
    return _0x3d3a96(_0x3d83a0, _0x25fad8);
  }
  function _0x21a62a() {
    const _0x33cb01 = document.getElementById("cbFilesGrid");
    if (!_0x33cb01) {
      return;
    }
    let _0x2d7caa = [..._0x24668c];
    let _0x28687f = [..._0x4bcd67];
    const _0x3e8051 = new Map();
    _0x24668c.forEach(function (_0x5374d8, _0x208f9c) {
      _0x3e8051.set(_0x5374d8, _0x208f9c);
    });
    const _0x1fa545 = new Map();
    _0x4bcd67.forEach(function (_0x56cab5, _0x424093) {
      _0x1fa545.set(_0x56cab5, _0x424093);
    });
    if (_0x152363) {
      const _0x614536 = _0x152363.toLowerCase();
      _0x2d7caa = _0x2d7caa.filter(_0x57b8c9 => _0x57b8c9.title.toLowerCase().includes(_0x614536) || _0x57b8c9.name.toLowerCase().includes(_0x614536));
      _0x28687f = _0x28687f.filter(_0x19e4b9 => _0x19e4b9.name.toLowerCase().includes(_0x614536));
    }
    _0x2d7caa.sort(function (_0x2fbe28, _0x5873aa) {
      return _0x28b3d7(_0x2fbe28, _0x5873aa, false);
    });
    _0x28687f.sort(function (_0x546364, _0x18e1be) {
      return _0x28b3d7(_0x546364, _0x18e1be, true);
    });
    if (_0x5cedbb === "folders") {
      _0x2d7caa = [];
    } else if (_0x5cedbb === "recommend") {
      _0x2d7caa = _0x2d7caa.slice(0, 12);
      _0x28687f = _0x28687f.slice(0, 4);
    }
    let _0x56b8aa = "";
    _0x2d7caa.forEach(_0x1fceb2 => {
      const _0x368c93 = _0x2dbb74(_0x1fceb2);
      const _0x5eaf69 = _0x213060(_0x1fceb2);
      const _0x41f03a = _0x1e624d(_0x1fceb2);
      const _0x62c9f0 = _0x3e8051.has(_0x1fceb2) ? _0x3e8051.get(_0x1fceb2) : _0x24668c.indexOf(_0x1fceb2);
      const _0x19c971 = _0x4bbaab(_0x1fceb2.episodeStill || _0x1fceb2.seasonPoster || _0x1fceb2.poster);
      const _0x2b15e3 = _0x19c971 ? "" : "background: linear-gradient(135deg, #1a1a2e, #16213e);";
      const _0x3fba7a = !_0x19c971 && !_0x1fceb2.tmdbLoaded && !_0x1fceb2.scrapeDecisionResolved ? " cb-thumb-loading" : "";
      const _0x10a2be = _0x19c971 ? "<img class=\"pw-lazy\" data-src=\"" + _0x440f9a(_0x19c971) + "\" alt=\"" + _0x440f9a(_0x368c93) + "\" onerror=\"this.style.display='none'\">" : "";
      const _0x5a6c83 = _0x99b214 !== "dlna" ? "<button class=\"cb-rename-btn\" title=\"重命名\"><svg viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"currentColor\"><path d=\"M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z\"/></svg></button>" : "";
      const _0x2f0c94 = "<button class=\"cb-ep-picker-btn\" title=\"选择集数\"" + (_0x1fceb2.type === "tv" ? " style=\"display:flex\"" : "") + "><svg viewBox=\"0 0 24 24\"><path d=\"M5.5 6.5 L18.5 6.5 L12 17.5 Z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg></button>";
      const _0x31f7ca = _0x1fceb2._cbEpUnresolved ? "<div class=\"cb-ep-unresolved-badge\" title=\"集号未识别,点蓝色箭头手动指定\">!</div>" : "";
      const _0x4542f8 = _0x581bc7(_0x1fceb2) && typeof _0x1fceb2.logo === "string" && _0x1fceb2.logo ? "<img class=\"cb-title-logo\" alt=\"\" draggable=\"false\" src=\"" + _0x440f9a(_0x1fceb2.logo) + "\" onerror=\"this.style.display='none'\">" : "";
      const _0x10d942 = String(_0x1fceb2.name || "");
      const _0x1ebb07 = _0x581bc7(_0x1fceb2) && _0x10d942 && _0x10d942 !== _0x368c93 ? "<div class=\"cb-card-filename\" title=\"" + _0x440f9a(_0x10d942) + "\">" + _0x440f9a(_0x1dc5e0(_0x10d942, 34)) + "</div>" : "";
      _0x56b8aa += "\n          <div class=\"cb-grid-card cb-video-card\" data-path=\"" + _0x440f9a(_0x1fceb2.path) + "\" data-name=\"" + _0x440f9a(_0x1fceb2.name || _0x1fceb2.title) + "\" data-index=\"" + _0x62c9f0 + "\">\n            <div class=\"cb-card-thumb" + _0x3fba7a + "\" style=\"" + _0x2b15e3 + "\">\n              " + _0x10a2be + "\n              <div class=\"cb-video-play\"></div>\n              " + (_0x1fceb2.durationStr ? "<span class=\"cb-video-duration\">" + _0x1fceb2.durationStr + "</span>" : "") + "\n              " + _0x31f7ca + "\n              " + _0x4542f8 + "\n            </div>\n            <div class=\"cb-card-info\">\n              <div class=\"cb-card-title\" title=\"" + _0x440f9a(_0x5eaf69) + "\">" + _0x440f9a(_0x368c93) + "</div>\n              <div class=\"cb-card-meta\">" + _0x440f9a(_0x41f03a) + "</div>\n              " + _0x1ebb07 + "\n              " + _0x2f0c94 + "\n              " + _0x5a6c83 + "\n            </div>\n          </div>\n        ";
    });
    _0x28687f.forEach(_0x4fdbbd => {
      const _0x55b867 = _0x1fa545.has(_0x4fdbbd) ? _0x1fa545.get(_0x4fdbbd) : _0x4bcd67.indexOf(_0x4fdbbd);
      const _0x38e9f4 = _0x99b214 !== "dlna" ? "<button class=\"cb-rename-btn\" title=\"重命名\"><svg viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"currentColor\"><path d=\"M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z\"/></svg></button>" : "";
      const _0x31dcab = _0x2853ee(_0x4fdbbd);
      const _0x313832 = _0x31dcab ? "取消收藏文件夹" : "收藏文件夹";
      const _0xf69011 = "<button type=\"button\" class=\"cb-folder-fav-btn" + (_0x31dcab ? " active" : "") + "\" data-fav=\"" + (_0x31dcab ? "1" : "0") + "\" aria-pressed=\"" + (_0x31dcab ? "true" : "false") + "\" aria-label=\"" + _0x313832 + "\" title=\"" + _0x313832 + "\"><svg class=\"cb-folder-fav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"></line><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"></line></svg></button>";
      _0x56b8aa += "\n          <div class=\"cb-grid-card cb-folder-card\" data-path=\"" + _0x440f9a(_0x4fdbbd.path) + "\" data-name=\"" + _0x440f9a(_0x4fdbbd.name) + "\" data-index=\"" + _0x55b867 + "\">\n            <div class=\"cb-card-thumb\">\n              " + _0xf69011 + "\n              <!-- [cb-mf-20260723 用户最终拍板] 黄色媒体文件夹 500×420 设计空间按 19/42 等比缩放:\n                   材质、1~5 张真实目录海报、S 曲线前袋与 hover 交互统一; 目录导航/收藏/重命名原链不动。 -->\n              <span class=\"cb-media-folder\" data-active=\"\" aria-hidden=\"true\">\n                <span class=\"cb-mf-visual\">\n                  <span class=\"cb-mf-back\"></span>\n\n                  <span class=\"cb-folder-posters cb-mf-poster-targets\" data-fp=\"pending\"></span>\n\n                  <span class=\"cb-mf-pocket\">\n                    <span class=\"cb-mf-pocket-topline\"></span>\n                    <span class=\"cb-mf-pocket-left-glow\"></span>\n                    <span class=\"cb-mf-pocket-right-shade\"></span>\n                  </span>\n                </span>\n              </span>\n            </div>\n            <div class=\"cb-card-info\">\n              <div class=\"cb-card-title\" title=\"" + _0x440f9a(_0x4fdbbd.name) + "\">" + _0x440f9a(_0x4fdbbd.name) + "</div>\n              " + _0x38e9f4 + "\n            </div>\n          </div>\n        ";
    });
    if (_0x56b8aa === "") {
      _0x56b8aa = "<div style=\"grid-column: 1/-1; text-align: center; padding: 60px 20px; color: rgba(255,255,255,0.4);\">暂无内容</div>";
    }
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x33cb01, _0x56b8aa, "set", "I_CLOUD_BROWSER")) {
      _0x33cb01.innerHTML = _0x56b8aa;
    }
    try {
      _0x33cb01.classList.toggle("cb-folders-only", _0x2d7caa.length === 0 && _0x28687f.length > 0);
    } catch (_0x6a6677) {}
    try {
      _0x120684(_0x33cb01);
    } catch (_0x5e5323) {}
    try {
      var _0x5bd7bc = _0x380020(_0x99b214 || "", _0x50de36 || "");
      var _0x10a596 = _0x5bd7bc !== _0x1116ef;
      _0x1116ef = _0x5bd7bc;
      if (_0x10a596) {
        var _0x377484 = _0x5b2adc;
        _0x5b2adc = null;
        var _0x1810ac = _0x40237b();
        var _0xf965c1 = !!_0x377484 && !!_0x377484.target && !!(Date.now() - _0x377484.at < 30000) && !!_0x412f05(_0x377484.dir, _0x50de36);
        if (_0xf965c1) {
          requestAnimationFrame(function () {
            try {
              var _0x368d31 = null;
              try {
                _0x368d31 = _0x33cb01.querySelector(".cb-video-card[data-path=\"" + CSS.escape(_0x377484.target) + "\"]");
              } catch (_0x1b6312) {
                _0x368d31 = null;
              }
              if (!_0x368d31) {
                var _0x30a4fe = _0x33cb01.querySelectorAll(".cb-video-card");
                for (var _0x26896d = 0; _0x26896d < _0x30a4fe.length; _0x26896d++) {
                  if (_0x412f05(_0x30a4fe[_0x26896d].dataset.path, _0x377484.target)) {
                    _0x368d31 = _0x30a4fe[_0x26896d];
                    break;
                  }
                }
              }
              if (_0x368d31) {
                _0x19dcf2(_0x368d31);
                setTimeout(function () {
                  try {
                    _0x368d31.classList.add("cb-ep-flash");
                    setTimeout(function () {
                      try {
                        _0x368d31.classList.remove("cb-ep-flash");
                      } catch (_0x791e60) {}
                    }, 1400);
                  } catch (_0x3eec65) {}
                }, 320);
              } else if (_0x1810ac && _0x2332f6.has(_0x5bd7bc)) {
                _0x1810ac.scrollTop = _0x2332f6.get(_0x5bd7bc) || 0;
              }
            } catch (_0x47d714) {}
          });
        } else if (_0x1810ac && _0x2332f6.has(_0x5bd7bc)) {
          requestAnimationFrame(function () {
            try {
              _0x1810ac.scrollTop = _0x2332f6.get(_0x5bd7bc) || 0;
            } catch (_0x511d0d) {}
          });
        }
      }
    } catch (_0x376d06) {}
    _0x33cb01.querySelectorAll(".cb-video-card").forEach(_0x1064b0 => {
      const _0x2584e2 = _0x1064b0.dataset.path;
      const _0x20f9a1 = _0x24668c.find(_0x1e8371 => _0x1e8371.path === _0x2584e2);
      _0x1064b0.addEventListener("click", _0x11f6ea => {
        if (_0x11f6ea.target.closest(".cb-video-play")) {
          return;
        }
        if (_0x11f6ea.target.closest(".cb-rename-btn")) {
          return;
        }
        if (_0x11f6ea.target.closest(".cb-ep-picker-btn")) {
          return;
        }
        if (_0x4a0344) {
          _0x484c1d(_0x1064b0);
          return;
        }
        if (_0x20f9a1) {
          try {
            window._cbHeroClickedByDir = window._cbHeroClickedByDir || {};
            window._cbHeroClickedByDir[_0xd9cc08] = true;
          } catch (_0x2eb7fa) {}
          _0x11e623(_0x20f9a1, {
            seriesLevel: false
          });
        }
      });
      _0x1064b0.addEventListener("dblclick", _0x243cf8 => {
        _0x243cf8.preventDefault();
        _0x243cf8.stopPropagation();
        if (_0x20f9a1) {
          _0x6e200f(_0x20f9a1);
        }
      });
      const _0x2eb467 = _0x1064b0.querySelector(".cb-video-play");
      if (_0x2eb467) {
        _0x2eb467.addEventListener("click", _0x4659d8 => {
          _0x4659d8.preventDefault();
          _0x4659d8.stopPropagation();
          if (_0x20f9a1) {
            _0x6e200f(_0x20f9a1);
          }
        });
      }
    });
    _0x33cb01.querySelectorAll(".cb-folder-card").forEach(_0x17fb84 => {
      const _0x560908 = _0x17fb84.querySelector(".cb-media-folder");
      const _0x579a38 = _0x560908 && _0x560908.querySelector(".cb-mf-visual");
      if (_0x560908 && _0x579a38) {
        let _0x545846 = 0;
        let _0x54f0f7 = null;
        const _0x4b5e52 = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
        _0x17fb84.addEventListener("pointerover", _0x3c52b3 => {
          if (_0x3c52b3.pointerType === "touch") {
            return;
          }
          const _0x1eb93a = _0x3c52b3.target.closest && _0x3c52b3.target.closest(".cb-mf-poster-targets .cb-fp-img");
          if (_0x1eb93a && _0x1eb93a.parentElement) {
            const _0x28731c = Array.prototype.indexOf.call(_0x1eb93a.parentElement.children, _0x1eb93a);
            _0x560908.dataset.active = _0x28731c >= 0 && _0x28731c < 5 ? String(_0x28731c + 1) : "";
          }
        });
        _0x17fb84.addEventListener("pointermove", _0x326810 => {
          if (_0x4b5e52 && _0x4b5e52.matches || _0x326810.pointerType === "touch") {
            return;
          }
          _0x54f0f7 = _0x326810;
          if (_0x545846) {
            return;
          }
          _0x545846 = requestAnimationFrame(() => {
            _0x545846 = 0;
            const _0x4bf8ae = _0x560908.getBoundingClientRect();
            if (!_0x4bf8ae.width || !_0x4bf8ae.height || !_0x54f0f7) {
              return;
            }
            const _0x49003b = Math.min(1, Math.max(-1, (_0x54f0f7.clientX - _0x4bf8ae.left) / _0x4bf8ae.width * 2 - 1));
            const _0x549928 = Math.min(1, Math.max(-1, (_0x54f0f7.clientY - _0x4bf8ae.top) / _0x4bf8ae.height * 2 - 1));
            _0x579a38.style.setProperty("--mf-tilt-x", (-_0x549928 * 1.8).toFixed(2) + "deg");
            _0x579a38.style.setProperty("--mf-tilt-y", (_0x49003b * 2.4).toFixed(2) + "deg");
          });
        });
        _0x17fb84.addEventListener("pointerleave", _0x2945f0 => {
          if (_0x545846) {
            cancelAnimationFrame(_0x545846);
            _0x545846 = 0;
          }
          _0x579a38.style.setProperty("--mf-tilt-x", "0deg");
          _0x579a38.style.setProperty("--mf-tilt-y", "0deg");
          if (_0x2945f0.pointerType !== "touch") {
            _0x560908.dataset.active = "";
          }
        });
      }
      _0x17fb84.addEventListener("click", _0x162ee3 => {
        if (_0x162ee3.target.closest(".cb-rename-btn")) {
          return;
        }
        if (_0x162ee3.target.closest(".cb-folder-fav-btn")) {
          return;
        }
        if (_0x162ee3.target.closest(".cb-ep-picker-btn")) {
          return;
        }
        _0x162ee3.stopPropagation();
        try {
          var _0xafc356 = _0x162ee3.target.closest && _0x162ee3.target.closest(".cb-fp-img");
          if (_0xafc356 && _0xafc356.getAttribute("data-tp")) {
            _0x5b2adc = {
              dir: _0x17fb84.dataset.path || "",
              target: _0xafc356.getAttribute("data-tp"),
              at: Date.now()
            };
          } else {
            _0x5b2adc = null;
          }
        } catch (_0x279645) {
          _0x5b2adc = null;
        }
        const _0x3bc211 = Number(_0x17fb84.dataset.index);
        const _0x30dac5 = Number.isInteger(_0x3bc211) ? _0x4bcd67[_0x3bc211] : null;
        const _0x3e712c = _0x30dac5 ? _0x30dac5.path : _0x17fb84.dataset.path;
        _0xa02f33({
          cloudType: _0x99b214,
          path: _0x3e712c,
          dlnaStack: _0x30dac5 && _0x30dac5.stack,
          deviceKey: _0x30dac5 && _0x30dac5.deviceKey
        });
      });
    });
    _0x33cb01.querySelectorAll(".cb-folder-fav-btn").forEach(_0x1dff81 => {
      _0x1dff81.addEventListener("click", _0x10d59a => {
        _0x10d59a.preventDefault();
        _0x10d59a.stopPropagation();
        const _0x11201d = _0x1dff81.closest(".cb-folder-card");
        if (!_0x11201d) {
          return;
        }
        const _0x5f3270 = Number(_0x11201d.dataset.index);
        const _0x51984f = Number.isInteger(_0x5f3270) ? _0x4bcd67[_0x5f3270] : _0x4bcd67.find(_0x4666fb => _0x4666fb.path === _0x11201d.dataset.path);
        if (!_0x51984f) {
          return;
        }
        _0x86845d(_0x51984f);
        _0x2386e2();
        _0x21a62a();
      });
    });
    _0x33cb01.querySelectorAll(".cb-rename-btn").forEach(_0x171198 => {
      _0x171198.addEventListener("click", _0x6ed496 => {
        _0x6ed496.preventDefault();
        _0x6ed496.stopPropagation();
        const _0x134b79 = _0x171198.closest(".cb-grid-card");
        if (!_0x134b79) {
          return;
        }
        const _0x454f64 = _0x134b79.dataset.path;
        const _0x53bcb2 = _0x134b79.dataset.name;
        const _0xdf61c5 = _0x134b79.classList.contains("cb-folder-card");
        _0x2138e6(_0x134b79, _0x454f64, _0x53bcb2, _0xdf61c5);
      });
    });
    _0x33cb01.querySelectorAll(".cb-ep-picker-btn").forEach(_0x36f56d => {
      _0x36f56d.addEventListener("click", _0x195059 => {
        _0x195059.preventDefault();
        _0x195059.stopPropagation();
        const _0x241f84 = _0x36f56d.closest(".cb-grid-card");
        if (!_0x241f84) {
          return;
        }
        const _0x2c2736 = _0x241f84.dataset.path;
        const _0x5457b4 = _0x24668c.find(_0x226ccb => _0x226ccb.path === _0x2c2736);
        if (_0x5457b4) {
          _0x43b7f2(_0x5457b4, _0x36f56d);
        }
      });
    });
    const _0x22e748 = document.getElementById("cbDirectoryCount");
    if (_0x22e748) {
      const _0xfad87f = _0x2d7caa.length + _0x28687f.length;
      _0x22e748.textContent = _0xfad87f + " 项";
    }
    if (window.pwLazyLoadObserver && window.pwLazyLoadObserver.observe) {
      window.pwLazyLoadObserver.observe(_0x33cb01);
      console.log("[CloudBrowser] ✓ 已启动图片懒加载");
    }
    _0x52d58f(_0x33cb01);
    _0x1a8bde(_0x2d7caa.filter(function (_0x3f208c) {
      return _0x3f208c && (_0x3f208c.episodeStill || _0x3f208c.seasonPoster || _0x3f208c.poster);
    }));
  }
  function _0x2138e6(_0x34d162, _0x1b0dae, _0x1b24b2, _0x154d3e) {
    if (document.querySelector(".cb-rename-input")) {
      return;
    }
    const _0x1f698b = _0x34d162.querySelector(".cb-card-title");
    if (!_0x1f698b) {
      return;
    }
    const _0x543800 = _0x1f698b.textContent;
    let _0x309116 = _0x543800;
    try {
      var _0x417d6b = typeof _0x51eb67 === "function" ? _0x51eb67() || {} : {};
      var _0x208597 = _0x24668c.find(function (_0x4b36ff) {
        return _0x4b36ff && _0x4b36ff.path === _0x1b0dae;
      }) || null;
      var _0x4d43fa = _0x208597 && _0x208597._tmdbSourceKey || _0x57e021(_0x99b214 || "cd2");
      var _0x455da7 = _0x169114(_0x417d6b, _0x1b0dae, _0x4d43fa, _0x99b214);
      if (_0x455da7) {
        _0x309116 = _0x455da7;
      }
    } catch (_0x740bfa) {}
    const _0x2da75f = document.createElement("input");
    _0x2da75f.type = "text";
    _0x2da75f.className = "cb-rename-input";
    _0x2da75f.value = _0x309116;
    _0x2da75f.title = "编辑显示名称（仅本地，不修改云盘文件）";
    _0x2da75f.placeholder = "仅修改显示名（不动云盘文件）";
    if (window._showToast) {
      window._showToast("编辑显示名称（仅本地，不修改云盘文件）", "✏️");
    }
    const _0x4eab3b = !_0x154d3e ? _0x2da75f.value.lastIndexOf(".") : -1;
    _0x1f698b.style.display = "none";
    _0x1f698b.parentNode.insertBefore(_0x2da75f, _0x1f698b.nextSibling);
    _0x2da75f.focus();
    if (_0x4eab3b > 0) {
      _0x2da75f.setSelectionRange(0, _0x4eab3b);
    } else {
      _0x2da75f.select();
    }
    let _0xac732a = false;
    function _0x5a32d2() {
      if (_0xac732a) {
        return;
      }
      _0xac732a = true;
      const _0x37b04f = _0x2da75f.value.trim();
      _0x2da75f.remove();
      _0x1f698b.style.display = "";
      if (!_0x37b04f || _0x37b04f === _0x309116) {
        return;
      }
      if (/[\/\\]/.test(_0x37b04f)) {
        if (window._showToast) {
          window._showToast("文件名不能包含 / 或 \\", "⚠️");
        }
        return;
      }
      _0x27c75d(_0x1b0dae, _0x309116, _0x37b04f, _0x154d3e);
    }
    _0x2da75f.addEventListener("keydown", _0x9d8c45 => {
      if (_0x9d8c45.key === "Enter") {
        _0x9d8c45.preventDefault();
        _0x5a32d2();
      }
      if (_0x9d8c45.key === "Escape") {
        _0x9d8c45.preventDefault();
        _0xac732a = true;
        _0x2da75f.remove();
        _0x1f698b.style.display = "";
      }
    });
    _0x2da75f.addEventListener("blur", () => {
      setTimeout(_0x5a32d2, 100);
    });
  }
  async function _0x27c75d(_0x5c97dc, _0x354322, _0x46af6c, _0x15a64f) {
    try {
      if (!_0x5c97dc) {
        if (window._showToast) {
          window._showToast("未找到路径，无法重命名", "❌");
        }
        return;
      }
      const _0x2c6e36 = _0x99b214 || "cd2";
      const _0x6c3518 = _0x57e021(_0x2c6e36);
      const _0x3bd92e = !_0x46af6c || !_0x46af6c.trim() || _0x46af6c.trim() === (_0x354322 || "").trim();
      if (_0x3bd92e) {
        await _0x566d4b([{
          path: _0x5c97dc,
          sourceKey: _0x6c3518
        }], _0x2c6e36, _0x6c3518);
      } else {
        await _0x33dd93([{
          path: _0x5c97dc,
          cloudType: _0x2c6e36,
          sourceId: _0x6c3518,
          sourceKey: _0x6c3518,
          alias: _0x46af6c.trim()
        }], _0x2c6e36, _0x6c3518);
      }
      if (window._showToast) {
        window._showToast(_0x3bd92e ? "已恢复原显示名称" : "显示名称已更新（仅播放器内，真实文件未改）", "✅");
      }
      try {
        var _0x448aab = _0x57e021(_0x99b214 || "cd2");
        var _0xa6800b = _0x3c2eda(_0x5c97dc, _0x448aab);
        if (typeof _0x54fd07 !== "undefined" && _0x54fd07 && _0x54fd07.delete) {
          _0x54fd07.delete(_0xa6800b);
        }
        if (typeof _0x4bed1d !== "undefined" && _0x4bed1d && _0x4bed1d.delete) {
          _0x4bed1d.delete(_0xa6800b);
        }
        if (window.UnifiedCache && window.UnifiedCache.tmdb && typeof window.UnifiedCache.tmdb.delete === "function") {
          window.UnifiedCache.tmdb.delete(_0x56cde7(_0x5c97dc, _0x99b214, _0x448aab));
          if (_0x99b214 === "local") {
            window.UnifiedCache.tmdb.delete("cb_" + _0x5c97dc);
          }
        }
      } catch (_0xfb31ab) {}
      _0x3f9da0(_0x50de36);
    } catch (_0x48e432) {
      console.error("[CloudBrowser] 更新显示别名失败:", _0x48e432);
      if (window._showToast) {
        window._showToast("更新显示名称失败: " + (_0x48e432.message || "未知错误"), "❌");
      }
    }
  }
  const _0x52ed69 = "cinemaOS_cb_display_overrides_v1";
  let _0x4a0344 = false;
  let _0x516160 = new Set();
  function _0x51eb67() {
    try {
      return JSON.parse(localStorage.getItem(_0x52ed69)) || {};
    } catch (_0x24f575) {
      return {};
    }
  }
  function _0x3a2a8d(_0x4908e8, _0x1ed8aa, _0x583091) {
    var _0x2a2e0b = _0x1ed8aa || _0x57e021(_0x583091 || _0x99b214 || "cd2");
    return "v2::" + String(_0x2a2e0b) + "::" + String(_0x4908e8 || "");
  }
  function _0x169114(_0x399824, _0x27f665, _0x57076b, _0x1419fc) {
    var _0x2bec23 = _0x399824 && typeof _0x399824 === "object" ? _0x399824 : {};
    var _0x1d2ed7 = _0x3a2a8d(_0x27f665, _0x57076b, _0x1419fc);
    if (Object.prototype.hasOwnProperty.call(_0x2bec23, _0x1d2ed7)) {
      return _0x2bec23[_0x1d2ed7];
    }
    if (_0x1419fc === "local" && Object.prototype.hasOwnProperty.call(_0x2bec23, _0x27f665)) {
      return _0x2bec23[_0x27f665];
    }
    return undefined;
  }
  function _0x3bc6c7(_0x192aba, _0x575621) {
    try {
      var _0x4794de = String(_0x575621 || "").trim();
      if (_0x4794de) {
        return _0x4794de;
      }
      var _0x354479 = _0x192aba || _0x99b214 || "cd2";
      return _0x57e021(_0x354479, _0x39e940()[_0x354479] || {});
    } catch (_0x2bfb4d) {
      return "";
    }
  }
  var _0x3a00af = {
    at: 0,
    map: null
  };
  window.cbRenameAliasGet = function (_0x24a8f5, _0x2b957c, _0x1d5f3f) {
    try {
      if (!_0x24a8f5 || _0x2b957c === "dlna") {
        return "";
      }
      var _0x1c694f = _0x2b957c || _0x99b214 || "cd2";
      var _0x8bfe8c = _0x3bc6c7(_0x1c694f, _0x1d5f3f);
      if (window.PolarisAliasStore && typeof window.PolarisAliasStore.getSync === "function") {
        var _0xd0ae96 = window.PolarisAliasStore.getSync(_0x24a8f5, _0x1c694f, _0x8bfe8c);
        if (_0xd0ae96) {
          return _0xd0ae96;
        }
      }
      var _0x34d20d = Date.now();
      if (!_0x3a00af.map || _0x34d20d - _0x3a00af.at > 3000) {
        _0x3a00af = {
          at: _0x34d20d,
          map: _0x51eb67()
        };
      }
      var _0x206292 = _0x169114(_0x3a00af.map, _0x24a8f5, _0x8bfe8c, _0x1c694f);
      if (typeof _0x206292 === "string" && _0x206292.trim()) {
        return _0x206292.trim();
      } else {
        return "";
      }
    } catch (_0xf656c5) {
      return "";
    }
  };
  function _0x5351bf(_0x53223a, _0xb86b00, _0x1fd74e) {
    try {
      var _0x4dc16b = _0x3c2eda(_0x53223a, _0x1fd74e);
      if (typeof _0x54fd07 !== "undefined" && _0x54fd07 && _0x54fd07.delete) {
        _0x54fd07.delete(_0x4dc16b);
      }
      if (typeof _0x4bed1d !== "undefined" && _0x4bed1d && _0x4bed1d.delete) {
        _0x4bed1d.delete(_0x4dc16b);
      }
      if (window.UnifiedCache && window.UnifiedCache.tmdb && typeof window.UnifiedCache.tmdb.delete === "function") {
        window.UnifiedCache.tmdb.delete(_0x56cde7(_0x53223a, _0xb86b00, _0x1fd74e));
        if (_0xb86b00 === "local") {
          window.UnifiedCache.tmdb.delete("cb_" + _0x53223a);
        }
      }
    } catch (_0x590020) {}
  }
  window.cbRenameAliasInvalidate = function (_0x589496, _0x3ea917, _0x5dba6c) {
    var _0x3d8587 = _0x3ea917 || _0x99b214 || "cd2";
    var _0x2538a5 = _0x3bc6c7(_0x3d8587, _0x5dba6c);
    _0x3a00af = {
      at: 0,
      map: null
    };
    _0x5351bf(_0x589496, _0x3d8587, _0x2538a5);
  };
  async function _0x33dd93(_0x3ee972, _0x280ba3, _0x48971e) {
    var _0x5ae856 = Array.isArray(_0x3ee972) ? _0x3ee972 : [];
    if (!_0x5ae856.length || _0x280ba3 === "dlna") {
      return 0;
    }
    var _0x2c6c58 = _0x280ba3 || _0x99b214 || "cd2";
    if (!window.PolarisLibraryEditor || typeof window.PolarisLibraryEditor.applyAliasChanges !== "function") {
      throw new Error("canonical_alias_transaction_service_unavailable");
    }
    var _0x8d3d0c = _0x3bc6c7(_0x2c6c58, _0x48971e);
    var _0x1a082a = [];
    var _0x478888 = Object.create(null);
    _0x5ae856.forEach(function (_0x16e2c6) {
      if (!_0x16e2c6 || !_0x16e2c6.path || !_0x16e2c6.alias || !String(_0x16e2c6.alias).trim()) {
        throw new Error("invalid_alias_entry");
      }
      var _0xbc2525 = _0x3bc6c7(_0x2c6c58, _0x16e2c6.sourceKey || _0x8d3d0c);
      if (!_0xbc2525) {
        throw new Error("missing_alias_identity");
      }
      var _0x31308a = _0xbc2525 + "::" + String(_0x16e2c6.path);
      if (_0x478888[_0x31308a]) {
        throw new Error("duplicate_alias_target");
      }
      _0x478888[_0x31308a] = true;
      _0x1a082a.push({
        path: _0x16e2c6.path,
        parentPath: _0x16e2c6.parentPath || "",
        cloudType: _0x2c6c58,
        sourceId: _0xbc2525,
        sourceKey: _0xbc2525,
        alias: String(_0x16e2c6.alias).trim()
      });
    });
    if (!_0x1a082a.length) {
      throw new Error("missing_alias_identity");
    }
    var _0x7a62f7 = 0;
    var _0xe05cf4 = window.PolarisLibraryEditor;
    if (!_0xe05cf4 || typeof _0xe05cf4.applyAliasChanges !== "function") {
      throw new Error("canonical_alias_transaction_service_unavailable");
    }
    var _0x320718 = await _0xe05cf4.applyAliasChanges({
      entries: _0x1a082a,
      remove: false
    });
    if (!_0x320718 || !_0x320718.ok) {
      throw new Error(_0x320718 && _0x320718.error || "canonical_alias_transaction_failed");
    }
    _0x7a62f7 = Number(_0x320718.aliases || 0);
    _0x3a00af = {
      at: 0,
      map: null
    };
    _0x1a082a.forEach(function (_0xcb560) {
      _0x5351bf(_0xcb560.path, _0x2c6c58, _0xcb560.sourceKey);
    });
    return _0x7a62f7;
  }
  async function _0x566d4b(_0x53b787, _0x4dee6d, _0x5ada20) {
    var _0xc1450e = Array.isArray(_0x53b787) ? _0x53b787 : [];
    if (!_0xc1450e.length || _0x4dee6d === "dlna") {
      return 0;
    }
    var _0x46de40 = _0x4dee6d || _0x99b214 || "cd2";
    if (!window.PolarisLibraryEditor || typeof window.PolarisLibraryEditor.applyAliasChanges !== "function") {
      throw new Error("canonical_alias_transaction_service_unavailable");
    }
    var _0x2baae8 = _0x3bc6c7(_0x46de40, _0x5ada20);
    var _0x11b75b = Object.create(null);
    var _0x28b7a0 = _0xc1450e.map(function (_0x2c2653) {
      var _0x796bbb = _0x2c2653 && typeof _0x2c2653 === "object" ? _0x2c2653.path : _0x2c2653;
      var _0x4d272b = _0x3bc6c7(_0x46de40, _0x2c2653 && typeof _0x2c2653 === "object" ? _0x2c2653.sourceKey || _0x2baae8 : _0x2baae8);
      if (!_0x796bbb || !_0x4d272b) {
        throw new Error("missing_alias_identity");
      }
      var _0x4314bb = _0x4d272b + "::" + String(_0x796bbb);
      if (_0x11b75b[_0x4314bb]) {
        throw new Error("duplicate_alias_target");
      }
      _0x11b75b[_0x4314bb] = true;
      return {
        path: _0x796bbb,
        cloudType: _0x46de40,
        sourceKey: _0x4d272b
      };
    });
    var _0x43c3fd = 0;
    var _0x4e73e4 = window.PolarisLibraryEditor;
    if (!_0x4e73e4 || typeof _0x4e73e4.applyAliasChanges !== "function") {
      throw new Error("canonical_alias_transaction_service_unavailable");
    }
    var _0x43ee63 = await _0x4e73e4.applyAliasChanges({
      entries: _0x28b7a0,
      remove: true
    });
    if (!_0x43ee63 || !_0x43ee63.ok) {
      throw new Error(_0x43ee63 && _0x43ee63.error || "canonical_alias_transaction_failed");
    }
    _0x43c3fd = Number(_0x43ee63.aliases || 0);
    _0x3a00af = {
      at: 0,
      map: null
    };
    _0x28b7a0.forEach(function (_0x40900f) {
      _0x5351bf(_0x40900f.path, _0x46de40, _0x40900f.sourceKey);
    });
    return _0x43c3fd;
  }
  function _0x354d3e(_0x1f097d, _0x11d900) {
    var _0x5c19c2 = Number(_0x1f097d);
    var _0x4d9c62 = Number(_0x11d900);
    if (!Number.isInteger(_0x5c19c2) || _0x5c19c2 < 0 || !Number.isInteger(_0x4d9c62) || _0x4d9c62 < 1) {
      return null;
    }
    var _0x42400f = {
      schemaVersion: 2,
      kind: "episode",
      orderMode: "aired",
      season: _0x5c19c2,
      seasonEnd: _0x5c19c2,
      episodes: [_0x4d9c62],
      entries: [{
        season: _0x5c19c2,
        episode: _0x4d9c62
      }],
      ranges: [],
      airDate: null,
      isMulti: false,
      isSpecial: _0x5c19c2 === 0,
      confidence: 1,
      evidence: [{
        source: "user",
        rule: "manual_episode_selection"
      }]
    };
    if (window.PolarisScrapeModel && typeof window.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
      return window.PolarisScrapeModel.normalizeEpisodeSpec(_0x42400f);
    }
    return _0x42400f;
  }
  function _0x4f684a(_0x23a515, _0x12509a, _0x3bec4a) {
    var _0xf5c0fd = Array.isArray(_0x23a515) ? _0x23a515 : [];
    for (var _0x4d1a1a = 0; _0x4d1a1a < _0xf5c0fd.length; _0x4d1a1a++) {
      var _0x116d19 = _0xf5c0fd[_0x4d1a1a];
      if (!_0x116d19 || _0x116d19.path !== _0x12509a.path) {
        continue;
      }
      var _0x5a73d1 = String(_0x116d19.sourceKey || "").trim();
      var _0x338f95 = String(_0x12509a.sourceKey || _0x12509a.sourceId || "").trim();
      if (_0x5a73d1 && _0x338f95 && _0x5a73d1 !== _0x338f95) {
        continue;
      }
      if (Object.prototype.hasOwnProperty.call(_0x116d19, _0x3bec4a)) {
        return _0x116d19[_0x3bec4a];
      } else {
        return _0x116d19.value;
      }
    }
    return undefined;
  }
  function _0x52672c(_0x5e9521, _0x4fc451, _0x53f368) {
    if (_0x5e9521 == null) {
      return;
    }
    if (!Array.isArray(_0x5e9521)) {
      throw new Error("invalid_" + _0x53f368);
    }
    var _0x5458b9 = Object.create(null);
    _0x5e9521.forEach(function (_0x165bbb) {
      if (!_0x165bbb || !_0x165bbb.path) {
        throw new Error("invalid_" + _0x53f368 + "_entry");
      }
      var _0x4ee3b0 = String(_0x165bbb.sourceKey || "").trim();
      var _0x50a6ea = _0x4fc451.filter(function (_0x1c44b0) {
        if (!_0x1c44b0 || String(_0x1c44b0.path) !== String(_0x165bbb.path)) {
          return false;
        }
        var _0x482ec7 = String(_0x1c44b0.sourceKey || _0x1c44b0._tmdbSourceKey || "").trim();
        return !_0x4ee3b0 || !_0x482ec7 || _0x4ee3b0 === _0x482ec7;
      });
      if (_0x50a6ea.length !== 1) {
        throw new Error("unscoped_file_edit");
      }
      var _0x23ba1a = String(_0x50a6ea[0].sourceKey || _0x50a6ea[0]._tmdbSourceKey || "").trim();
      var _0x437911 = _0x23ba1a + "::" + String(_0x165bbb.path);
      if (_0x5458b9[_0x437911]) {
        throw new Error("duplicate_file_edit");
      }
      _0x5458b9[_0x437911] = true;
    });
  }
  async function _0x4f86b2(_0x8afce9) {
    var _0xbc18c3 = _0x8afce9 || {};
    var _0x2a01f3 = Array.isArray(_0xbc18c3.videos) ? _0xbc18c3.videos.slice() : [];
    var _0x48af09 = String(_0xbc18c3.type || "").toLowerCase();
    var _0x272d4a = Number(_0xbc18c3.tmdbId);
    var _0x313a95 = String(_0xbc18c3.cloudType || _0x99b214 || "").trim();
    if (!_0x2a01f3.length) {
      throw new Error("empty_manual_selection");
    }
    if (_0x2a01f3.some(function (_0x367180) {
      return !_0x367180 || !_0x367180.path;
    })) {
      throw new Error("invalid_manual_selection");
    }
    if (_0x48af09 !== "movie" && _0x48af09 !== "tv" || !Number.isSafeInteger(_0x272d4a) || _0x272d4a <= 0) {
      throw new Error("invalid_typed_identity");
    }
    if (!window.PolarisLibrary || !window.PolarisLibrary.ingest || typeof window.PolarisLibrary.ingest.ensureCurrentMediaRows !== "function" || !window.PolarisLibrary.overrides || typeof window.PolarisLibrary.overrides.applyManualMatch !== "function") {
      throw new Error("manual_identity_service_unavailable");
    }
    var _0x2af574 = _0x2a01f3.map(function (_0x4e9cfe) {
      var _0x8de717 = _0x3bc6c7(_0x313a95, _0x4e9cfe._tmdbSourceKey || _0x4e9cfe.accountSourceKey || _0x4e9cfe.storageRootKey || _0x4e9cfe.sourceKey || "");
      return Object.assign({}, _0x4e9cfe, {
        cloudType: _0x313a95,
        sourceKey: _0x8de717,
        _tmdbSourceKey: _0x8de717,
        accountSourceKey: _0x313a95 === "local" ? "" : _0x8de717,
        storageRootKey: _0x313a95 === "local" ? String(_0x4e9cfe.storageRootKey || _0x4e9cfe._diskKey || _0x8de717 || "").trim() : ""
      });
    });
    var _0xd2df54 = Object.create(null);
    _0x2af574.forEach(function (_0x7beff1) {
      var _0x4edab7 = String(_0x7beff1.sourceKey || _0x7beff1._tmdbSourceKey || "") + "::" + String(_0x7beff1.path);
      if (_0xd2df54[_0x4edab7]) {
        throw new Error("duplicate_file_in_request");
      }
      _0xd2df54[_0x4edab7] = true;
    });
    _0x52672c(_0xbc18c3.aliases, _0x2af574, "aliases");
    _0x52672c(_0xbc18c3.episodeSpecs, _0x2af574, "episode_specs");
    _0x52672c(_0xbc18c3.episodeMetadata, _0x2af574, "episode_metadata");
    var _0x3a638c = await window.PolarisLibrary.ingest.ensureCurrentMediaRows(_0x2af574, {
      filter: _0x313a95,
      activeDisk: _0x2af574[0] && _0x2af574[0]._diskKey || ""
    });
    var _0x516f17 = _0x3a638c && Array.isArray(_0x3a638c.rows) ? _0x3a638c.rows : [];
    if (_0x516f17.length && _0x516f17.length !== _0x2af574.length) {
      throw new Error("partial_library_scope");
    }
    var _0x3666d6 = Array.isArray(_0xbc18c3.aliases) ? _0xbc18c3.aliases : [];
    if (_0x516f17.length) {
      var _0x48edf5 = {};
      var _0x3c9579 = {};
      var _0x5aa0e8 = {};
      _0x516f17.forEach(function (_0xb548d5) {
        var _0x34fb8d = _0x4f684a(_0x3666d6, _0xb548d5, "alias");
        var _0x2a8aed = _0x4f684a(_0xbc18c3.episodeSpecs, _0xb548d5, "episodeSpec");
        var _0x3ce490 = _0x4f684a(_0xbc18c3.episodeMetadata, _0xb548d5, "episodeMetadata");
        if (_0x34fb8d !== undefined) {
          _0x48edf5[_0xb548d5.fileKey] = _0x34fb8d;
        }
        if (_0x2a8aed !== undefined) {
          _0x3c9579[_0xb548d5.fileKey] = _0x2a8aed;
        }
        if (_0x3ce490 !== undefined) {
          _0x5aa0e8[_0xb548d5.fileKey] = _0x3ce490;
        }
      });
      var _0x28298c = await window.PolarisLibrary.overrides.applyManualMatch({
        fileKeys: _0x516f17.map(function (_0xd7b9e2) {
          return _0xd7b9e2.fileKey;
        }),
        cloudType: _0x313a95,
        type: _0x48af09,
        tmdbId: _0x272d4a,
        canonicalTitle: _0xbc18c3.title || "",
        title: _0xbc18c3.title || "",
        year: _0xbc18c3.year || "",
        overview: _0xbc18c3.overview || "",
        genres: _0xbc18c3.genres || "",
        rating: _0xbc18c3.rating || "",
        runtime: _0xbc18c3.runtime || "",
        poster: _0xbc18c3.poster || "",
        backdrop: _0xbc18c3.backdrop || "",
        aliases: Object.keys(_0x48edf5).length ? _0x48edf5 : undefined,
        episodeSpecs: Object.keys(_0x3c9579).length ? _0x3c9579 : undefined,
        episodeMetadata: Object.keys(_0x5aa0e8).length ? _0x5aa0e8 : undefined,
        clearAlias: false,
        provenance: _0xbc18c3.provenance || "cloud-browser-manual-v2"
      });
      if (!_0x28298c || !_0x28298c.ok) {
        throw new Error(_0x28298c && _0x28298c.error || "manual_identity_commit_failed");
      }
      try {
        if (window.LibCloudPosterWall && typeof window.LibCloudPosterWall.invalidateCacheFor === "function") {
          window.LibCloudPosterWall.invalidateCacheFor(_0x313a95);
        }
      } catch (_0x2868a7) {}
      return {
        ok: true,
        libraryCommitted: true,
        files: _0x516f17.length,
        batchId: _0x28298c.batchId || ""
      };
    }
    if (_0x3666d6.length) {
      await _0x33dd93(_0x3666d6, _0x313a95);
    }
    return {
      ok: true,
      libraryCommitted: false,
      files: _0x2a01f3.length
    };
  }
  function _0x43d073(_0x369b24, _0x42c1b0, _0x25f839) {
    if (!_0x369b24 || !_0x369b24.path || !_0x42c1b0) {
      return false;
    }
    _0x42c1b0.matchMode = "manual";
    _0x42c1b0.userPinned = true;
    const _0x2d5a19 = _0x3f8796(_0x42c1b0, _0x25f839 || "manual_user_selection");
    if (!_0x1528a0(_0x2d5a19)) {
      console.warn("[CloudBrowser] 拒绝写入未通过统一身份策略的手动缓存");
      return false;
    }
    if (window.UnifiedCache && window.UnifiedCache.tmdb) {
      window.UnifiedCache.tmdb.set(_0x56cde7(_0x369b24.path, _0x99b214, _0x369b24._tmdbSourceKey), _0x2d5a19);
    }
    _0x54fd07.set(_0x3c2eda(_0x369b24.path, _0x369b24._tmdbSourceKey), _0x2d5a19);
    return true;
  }
  window.cbRenameAliasSetMany = async function (_0x3e8c9c, _0x4fc3d8, _0x30d7da) {
    try {
      return await _0x33dd93(_0x3e8c9c, _0x4fc3d8, _0x30d7da);
    } catch (_0x54f186) {
      return 0;
    }
  };
  window.cbRenameAliasRemoveMany = async function (_0x1a6781, _0x5ada70, _0x3c2d9d) {
    try {
      return await _0x566d4b(_0x1a6781, _0x5ada70, _0x3c2d9d);
    } catch (_0x465377) {
      return 0;
    }
  };
  function _0x1a621a() {
    _0x4a0344 = true;
    _0x516160.clear();
    const _0x3cba0d = document.getElementById("cbFilesGrid");
    const _0x56626e = document.getElementById("cbBatchBar");
    const _0x1440d9 = document.getElementById("cbBatchEditBtn");
    const _0x3b7a2c = document.getElementById("cbBatchInput");
    if (_0x3cba0d) {
      _0x3cba0d.classList.add("cb-batch-mode");
    }
    if (_0x56626e) {
      _0x56626e.classList.add("active");
    }
    if (_0x1440d9) {
      _0x1440d9.classList.add("active");
    }
    if (_0x3b7a2c) {
      _0x3b7a2c.value = "";
      _0x3b7a2c.focus();
    }
    _0x52ab17();
  }
  function _0x6ab5ed() {
    _0x4a0344 = false;
    _0x516160.clear();
    const _0x116215 = document.getElementById("cbFilesGrid");
    const _0x110332 = document.getElementById("cbBatchBar");
    const _0xacbc7d = document.getElementById("cbBatchEditBtn");
    if (_0x116215) {
      _0x116215.classList.remove("cb-batch-mode");
      _0x116215.querySelectorAll(".cb-selected").forEach(_0x345e33 => _0x345e33.classList.remove("cb-selected"));
    }
    if (_0x110332) {
      _0x110332.classList.remove("active");
    }
    if (_0xacbc7d) {
      _0xacbc7d.classList.remove("active");
    }
  }
  function _0x484c1d(_0x50418b) {
    const _0x359c0d = _0x50418b.dataset.path;
    if (!_0x359c0d) {
      return;
    }
    if (_0x516160.has(_0x359c0d)) {
      _0x516160.delete(_0x359c0d);
      _0x50418b.classList.remove("cb-selected");
    } else {
      _0x516160.add(_0x359c0d);
      _0x50418b.classList.add("cb-selected");
    }
    _0x52ab17();
  }
  function _0x52ab17() {
    const _0x5ce958 = document.getElementById("cbBatchCount");
    if (_0x5ce958) {
      _0x5ce958.textContent = "已选 " + _0x516160.size + " 项";
    }
  }
  function _0x58985b() {
    const _0x8c6c58 = document.getElementById("cbFilesGrid");
    if (!_0x8c6c58) {
      return;
    }
    const _0x8562fe = _0x516160.size === _0x24668c.length && _0x24668c.length > 0;
    if (_0x8562fe) {
      _0x516160.clear();
      _0x8c6c58.querySelectorAll(".cb-video-card.cb-selected").forEach(_0x3a5c28 => _0x3a5c28.classList.remove("cb-selected"));
    } else {
      _0x24668c.forEach(_0x19ab4b => _0x516160.add(_0x19ab4b.path));
      _0x8c6c58.querySelectorAll(".cb-video-card").forEach(_0x2056df => _0x2056df.classList.add("cb-selected"));
    }
    _0x52ab17();
    const _0x3baab9 = document.getElementById("cbBatchSelAll");
    if (_0x3baab9) {
      _0x3baab9.textContent = _0x516160.size === _0x24668c.length ? "取消全选" : "全选";
    }
  }
  let _0x58305b = null;
  let _0x3d9ceb = null;
  function _0x3e9e05() {
    const _0x569893 = document.querySelector(".cb-batch-input-wrap");
    const _0x3b418d = document.getElementById("cbBatchDropdown");
    if (!_0x569893 || !_0x3b418d) {
      return;
    }
    if (_0x3b418d.parentElement !== document.body) {
      document.body.appendChild(_0x3b418d);
    }
    const _0x5510d4 = _0x569893.getBoundingClientRect();
    _0x3b418d.style.left = _0x5510d4.left + "px";
    _0x3b418d.style.top = _0x5510d4.bottom + 6 + "px";
    _0x3b418d.style.width = Math.max(_0x5510d4.width, 320) + "px";
  }
  function _0x1c46bc(_0x587355) {
    const _0x50666c = document.getElementById("cbBatchDropdown");
    if (!_0x50666c) {
      return;
    }
    if (!_0x587355 || _0x587355.length < 2) {
      _0x50666c.classList.remove("active");
      _0x3d9ceb = null;
      return;
    }
    var _0x19cdb1 = "<div class=\"cb-batch-dropdown-loading\">搜索中…</div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x50666c, _0x19cdb1, "set", "I_CLOUD_BROWSER")) {
      _0x50666c.innerHTML = _0x19cdb1;
    }
    _0x50666c.classList.add("active");
    _0x3e9e05();
    Promise.all([_0x2336a7(_0x587355, "movie", null, 5).catch(() => []), _0x2336a7(_0x587355, "tv", null, 5).catch(() => [])]).then(([_0x32404e, _0x517477]) => {
      const _0x546742 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
      const _0x40318e = [];
      _0x32404e.forEach(_0x57e3be => _0x40318e.push({
        ..._0x57e3be,
        _type: "movie",
        _title: _0x57e3be.title,
        _date: _0x57e3be.release_date
      }));
      _0x517477.forEach(_0x51007a => _0x40318e.push({
        ..._0x51007a,
        _type: "tv",
        _title: _0x51007a.name,
        _date: _0x51007a.first_air_date
      }));
      _0x40318e.sort((_0x1eb079, _0x1f09ed) => (_0x1f09ed.popularity || 0) - (_0x1eb079.popularity || 0));
      const _0x3813f0 = _0x40318e.slice(0, 8);
      if (_0x3813f0.length === 0) {
        var _0x1f7292 = "<div class=\"cb-batch-dropdown-loading\">无匹配结果</div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x50666c, _0x1f7292, "set", "I_CLOUD_BROWSER")) {
          _0x50666c.innerHTML = _0x1f7292;
        }
        return;
      }
      const _0x5c0052 = _0x3813f0.map((_0x1447c7, _0x382ac8) => {
        const _0x5d176e = _0x1447c7.poster_path ? _0x546742 + "/w92" + _0x1447c7.poster_path : "";
        const _0x440b37 = (_0x1447c7._date || "").substring(0, 4);
        const _0x4091dc = _0x1447c7._type === "movie" ? "电影" : "剧集";
        const _0x11f33a = _0x1447c7.vote_average ? _0x1447c7.vote_average.toFixed(1) : "";
        return "<div class=\"cb-batch-dropdown-item\" data-idx=\"" + _0x382ac8 + "\" data-type=\"" + _0x1447c7._type + "\">\n            " + (_0x5d176e ? "<img class=\"cb-batch-dropdown-poster\" src=\"" + _0x5d176e + "\" alt=\"\" onerror=\"this.style.display='none'\">" : "<div class=\"cb-batch-dropdown-poster\"></div>") + "\n            <div class=\"cb-batch-dropdown-info\">\n              <div class=\"cb-batch-dropdown-title\">" + (_0x1447c7._title || "") + "</div>\n              <div class=\"cb-batch-dropdown-meta\">" + _0x440b37 + (_0x11f33a ? " · ⭐" + _0x11f33a : "") + "</div>\n            </div>\n            <span class=\"cb-batch-dropdown-type\">" + _0x4091dc + "</span>\n            " + (_0x1447c7._type === "tv" ? "<button class=\"cb-batch-dd-expand\" title=\"选择季/集 批量映射\" type=\"button\"><svg viewBox=\"0 0 24 24\" width=\"13\" height=\"13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"9 6 15 12 9 18\"></polyline></svg></button>" : "") + "\n          </div>";
      }).join("");
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x50666c, _0x5c0052, "set", "I_CLOUD_BROWSER")) {
        _0x50666c.innerHTML = _0x5c0052;
      }
      _0x50666c.querySelectorAll(".cb-batch-dropdown-item").forEach((_0x1d99f8, _0x385868) => {
        _0x1d99f8.addEventListener("click", _0x1df3dd => {
          _0x1df3dd.stopPropagation();
          const _0x4a448c = _0x3813f0[_0x385868];
          if (_0x1df3dd.target.closest(".cb-batch-dd-expand")) {
            const _0x54f18b = {
              id: _0x4a448c.id,
              type: "tv",
              title: _0x4a448c._title,
              year: (_0x4a448c._date || "").substring(0, 4),
              _date: _0x4a448c._date,
              poster_path: _0x4a448c.poster_path,
              backdrop_path: _0x4a448c.backdrop_path,
              overview: _0x4a448c.overview || "",
              vote_average: _0x4a448c.vote_average,
              popularity: _0x4a448c.popularity
            };
            _0x241a71(_0x54f18b);
            return;
          }
          _0x3d9ceb = {
            id: _0x4a448c.id,
            type: _0x4a448c._type,
            title: _0x4a448c._title,
            year: (_0x4a448c._date || "").substring(0, 4),
            poster_path: _0x4a448c.poster_path,
            backdrop_path: _0x4a448c.backdrop_path,
            overview: _0x4a448c.overview || "",
            vote_average: _0x4a448c.vote_average,
            genres: [],
            popularity: _0x4a448c.popularity
          };
          const _0x189f94 = document.getElementById("cbBatchInput");
          if (_0x189f94) {
            _0x189f94.value = _0x4a448c._title;
          }
          _0x50666c.querySelectorAll(".cb-batch-dropdown-item").forEach(_0x4ba1f5 => _0x4ba1f5.classList.remove("selected"));
          _0x1d99f8.classList.add("selected");
          _0x50666c.classList.remove("active");
          _0x143df0();
        });
      });
    });
  }
  function _0x4f37e1() {
    const _0xd4a453 = document.getElementById("cbBatchDropdown");
    if (_0xd4a453) {
      _0xd4a453.classList.remove("active");
    }
  }
  async function _0x143df0() {
    _0x4f37e1();
    const _0x16bb46 = document.getElementById("cbBatchInput");
    const _0x479292 = _0x16bb46 ? _0x16bb46.value.trim() : "";
    if (!_0x479292) {
      if (window._showToast) {
        window._showToast("请输入显示名称", "⚠️");
      }
      return;
    }
    if (_0x516160.size === 0) {
      if (window._showToast) {
        window._showToast("请先选择视频文件", "⚠️");
      }
      return;
    }
    const _0x14bdbf = [..._0x516160];
    const _0x3766a3 = new Map();
    _0x24668c.forEach(function (_0xd5e4cc) {
      if (_0xd5e4cc && _0xd5e4cc.path) {
        _0x3766a3.set(_0xd5e4cc.path, _0xd5e4cc);
      }
    });
    const _0x3db490 = _0x3d9ceb;
    _0x3d9ceb = null;
    const _0x36659c = _0x14bdbf.map(function (_0x52ea05) {
      return _0x3766a3.get(_0x52ea05);
    }).filter(Boolean);
    if (_0x36659c.length !== _0x14bdbf.length) {
      if (window._showToast) {
        window._showToast("部分选中文件已失效，请重新选择", "⚠️");
      }
      return;
    }
    const _0x319e06 = _0x36659c.map(function (_0x7932b) {
      return {
        path: _0x7932b.path,
        sourceKey: _0x7932b._tmdbSourceKey || "",
        alias: _0x479292
      };
    });
    if (_0x3db490) {
      if (_0x3db490.type === "tv") {
        const _0x10620d = await _0xcee564(_0x14bdbf, _0x3db490, _0x479292);
        if (_0x10620d) {
          _0x6ab5ed();
        }
        return;
      }
      if (window._showToast) {
        window._showToast("正在获取影视详情…", "🔍");
      }
      let _0x411a02 = null;
      try {
        if (typeof window.pwGetDetails === "function") {
          _0x411a02 = await window.pwGetDetails(_0x3db490.id, _0x3db490.type);
        }
      } catch (_0x50a76b) {
        console.warn("[CloudBrowser] 获取TMDB详情失败:", _0x50a76b);
      }
      if (!_0x411a02 || Number(_0x411a02.id) !== Number(_0x3db490.id)) {
        if (window._showToast) {
          window._showToast("TMDB 详情校验失败，请稍后重试", "❌");
        }
        return;
      }
      const _0x23caa6 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
      const _0xf674f5 = {
        id: _0x411a02.id,
        title: _0x411a02.title || _0x411a02.name || _0x3db490.title,
        year: (_0x411a02.release_date || _0x411a02.first_air_date || "").substring(0, 4) || _0x3db490.year,
        overview: _0x411a02.overview || "",
        rating: _0x411a02.vote_average ? _0x411a02.vote_average.toFixed(1) : "--",
        poster: _0x411a02.poster_path ? _0x23caa6 + "/w780" + _0x411a02.poster_path : null,
        backdrop: _0x411a02.backdrop_path ? _0x23caa6 + "/w1280" + _0x411a02.backdrop_path : null,
        type: _0x3db490.type,
        genres: (_0x411a02.genres || []).map(_0x3a6f16 => _0x3a6f16.name).join(" / "),
        runtime: _0x411a02.runtime || _0x411a02.episode_run_time && _0x411a02.episode_run_time[0] || 0
      };
      _0x3f8796(_0xf674f5, "manual_batch_tmdb_selection");
      try {
        await _0x4f86b2({
          videos: _0x36659c,
          cloudType: _0x99b214,
          type: _0xf674f5.type,
          tmdbId: _0xf674f5.id,
          title: _0xf674f5.title,
          year: _0xf674f5.year,
          overview: _0xf674f5.overview,
          genres: _0xf674f5.genres,
          rating: _0xf674f5.rating,
          runtime: _0xf674f5.runtime,
          poster: _0xf674f5.poster || "",
          backdrop: _0xf674f5.backdrop || "",
          aliases: _0x319e06,
          provenance: "cloud-browser-manual-movie-batch-v2"
        });
      } catch (_0x20b6c0) {
        console.warn("[CloudBrowser] 批量人工匹配提交失败:", _0x20b6c0 && _0x20b6c0.message);
        if (window._showToast) {
          window._showToast("保存失败，未应用任何修改", "❌");
        }
        return;
      }
      const _0x46e518 = [];
      _0x14bdbf.forEach(_0x9157c9 => {
        const _0x54b9e7 = _0x3766a3.get(_0x9157c9);
        if (!_0x54b9e7) {
          return;
        }
        _0x54b9e7.name = _0x479292;
        _0x54b9e7.id = _0xf674f5.id ?? _0x54b9e7.id;
        _0x54b9e7.type = _0xf674f5.type || _0x54b9e7.type;
        _0x54b9e7.title = _0xf674f5.title;
        _0x54b9e7.year = _0xf674f5.year;
        _0x54b9e7.poster = _0xf674f5.poster;
        _0x54b9e7.backdrop = _0xf674f5.backdrop;
        _0x54b9e7.genre = _0xf674f5.genres;
        _0x54b9e7.rating = _0xf674f5.rating;
        _0x54b9e7.desc = _0xf674f5.overview;
        _0x54b9e7.matchMode = "manual";
        _0x3f8796(_0x54b9e7, "manual_batch_tmdb_selection");
        if (_0xf674f5.runtime) {
          const _0x191496 = Math.floor(_0xf674f5.runtime / 60);
          const _0x10b4ba = _0xf674f5.runtime % 60;
          _0x54b9e7.duration = _0x191496 > 0 ? _0x191496 + "h " + _0x10b4ba + "m" : _0x10b4ba + "m";
        }
        _0x54b9e7.tmdbLoaded = true;
        _0x43d073(_0x54b9e7, Object.assign({}, _0xf674f5), "manual_batch_tmdb_selection");
        _0x46e518.push(_0x54b9e7);
      });
      await _0x47fa6d(_0x46e518);
      _0x6ab5ed();
      if (window._showToast) {
        window._showToast("已匹配：" + _0xf674f5.title + " (" + _0xf674f5.year + ")", "✅");
      }
    } else {
      try {
        await _0x33dd93(_0x319e06, _0x99b214);
      } catch (_0x2b2b2c) {
        console.warn("[CloudBrowser] 批量别名提交失败:", _0x2b2b2c && _0x2b2b2c.message);
        if (window._showToast) {
          window._showToast("显示名称保存失败，未应用修改", "❌");
        }
        return;
      }
      const _0x238c32 = [];
      _0x14bdbf.forEach(_0x3fc369 => {
        const _0x551356 = _0x3766a3.get(_0x3fc369);
        if (!_0x551356) {
          return;
        }
        _0x551356.name = _0x479292;
        const _0x17b363 = typeof pwParse === "function" ? pwParse(_0x479292) : {
          title: _0x479292,
          year: null
        };
        _0x551356.title = _0x17b363.title || _0x479292;
        _0x551356.year = _0x17b363.year ? String(_0x17b363.year) : _0x551356.year;
        _0x551356.tmdbLoaded = false;
        _0x551356._skipFolderSearch = true;
        _0x238c32.push(_0x551356);
      });
      _0x6ab5ed();
      if (_0x238c32.length > 0) {
        await _0x47fa6d(_0x238c32);
        if (window._showToast) {
          window._showToast("正在重新匹配TMDB…", "🔍");
        }
        await _0x582b5b(_0x238c32);
        if (window._showToast) {
          window._showToast("匹配完成", "✅");
        }
      }
    }
  }
  async function _0xcee564(_0x2c8568, _0x533787, _0xef632a) {
    const _0x30ad05 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
    if (_0x2c8568.length > 10 && window._showToast) {
      window._showToast("正在匹配 " + _0x2c8568.length + " 集...", "🔍");
    }
    let _0x5131fc = null;
    try {
      if (typeof window.pwGetDetails === "function") {
        _0x5131fc = await window.pwGetDetails(_0x533787.id, "tv");
      }
    } catch (_0x73249b) {
      console.warn("[CB-Ep 批量] pwGetDetails failed", _0x73249b);
    }
    if (!_0x5131fc || Number(_0x5131fc.id) !== Number(_0x533787.id)) {
      if (window._showToast) {
        window._showToast("TMDB 剧集详情校验失败，请稍后重试", "❌");
      }
      return false;
    }
    const _0x23b376 = _0x5131fc.poster_path || _0x533787.poster_path || null;
    const _0x1b466f = _0x5131fc.backdrop_path || _0x533787.backdrop_path || null;
    const _0x2aa729 = _0x23b376 ? _0x30ad05 + "/w780" + _0x23b376 : null;
    const _0x4293da = _0x1b466f ? _0x30ad05 + "/w1280" + _0x1b466f : null;
    const _0x4fc0ea = _0x5131fc.name || _0x5131fc.title || _0x533787.title || _0xef632a || "";
    const _0x3ab69a = String(_0x5131fc.first_air_date || _0x5131fc.release_date || _0x533787._date || _0x533787.year || "").substring(0, 4);
    const _0x2bbb1b = _0x5131fc.genres ? _0x5131fc.genres.map(function (_0x216aff) {
      return _0x216aff.name;
    }).join(" / ") : "";
    const _0x32b624 = _0x5131fc.vote_average ? _0x5131fc.vote_average.toFixed(1) : "--";
    const _0x277850 = _0x5131fc.overview || "";
    const _0x566b87 = _0x5131fc.runtime || _0x5131fc.episode_run_time && _0x5131fc.episode_run_time[0] || 0;
    const _0x18fa0a = String(_0xef632a || _0x4fc0ea || "").replace(/\s*[Ss]\d{1,2}[Ee]\d{1,4}(?:[Ee-]\d{1,4})*\s*$/, "").trim() || _0x4fc0ea;
    const _0x393351 = _0x5131fc.tvdb_id || _0x5131fc.external_ids && _0x5131fc.external_ids.tvdb_id || _0x533787.tvdbId || null;
    const _0x4da0aa = new Map();
    _0x24668c.forEach(function (_0x12dd48) {
      if (_0x12dd48 && _0x12dd48.path) {
        _0x4da0aa.set(_0x12dd48.path, _0x12dd48);
      }
    });
    const _0x552097 = [];
    for (const _0x2e0fa0 of _0x2c8568) {
      const _0x3d6524 = _0x4da0aa.get(_0x2e0fa0);
      if (!_0x3d6524) {
        continue;
      }
      const _0x59a1f7 = _0x3d6524.realName || String(_0x3d6524.path || "").split(/[\\/]/).pop() || _0x3d6524.name || "";
      let _0x1c0b33 = null;
      try {
        _0x1c0b33 = typeof window.pwParse === "function" ? window.pwParse(_0x59a1f7) : null;
      } catch (_0x23b420) {}
      const _0xca2f4b = _0x3d6524.episodeMappingLockedByUser === true || _0x3d6524.matchMode === "manual" && _0x3d6524.season != null && _0x3d6524.episode != null;
      let _0x4929e4 = _0xca2f4b ? _0x3d6524.episodeSpec || _0x354d3e(_0x3d6524.season, _0x3d6524.episode) : _0x1c0b33 && _0x1c0b33.episodeSpec || _0x3d6524.episodeSpec || null;
      if (!_0x4929e4 && _0x1c0b33 && _0x1c0b33.season != null && _0x1c0b33.episode != null) {
        _0x4929e4 = _0x354d3e(_0x1c0b33.season, _0x1c0b33.episode);
      }
      if (_0x4929e4 && window.PolarisScrapeModel && typeof window.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
        _0x4929e4 = window.PolarisScrapeModel.normalizeEpisodeSpec(_0x4929e4);
      }
      const _0x2832e1 = {
        id: Number(_0x533787.id),
        type: "tv",
        tvdbId: _0x393351,
        episodeMappingStatus: _0x4929e4 ? "review_required" : "not_detected"
      };
      _0x552097.push({
        path: _0x2e0fa0,
        video: _0x3d6524,
        episodeSpec: _0x4929e4,
        mappingLocked: _0xca2f4b,
        probe: _0x2832e1
      });
    }
    if (_0x552097.length !== _0x2c8568.length) {
      if (window._showToast) {
        window._showToast("部分选中文件已失效，请重新选择", "⚠️");
      }
      return false;
    }
    await _0x4ebe1a(_0x552097, 3, async function (_0x49f02e) {
      if (!_0x49f02e.episodeSpec) {
        return;
      }
      try {
        await _0x91803c(_0x49f02e.probe, {
          episodeSpec: _0x49f02e.episodeSpec
        }, _0x30ad05);
      } catch (_0x31519b) {
        _0x49f02e.probe.episodeMappingStatus = "lookup_failed";
      }
    });
    const _0x1699d7 = [];
    const _0x2e9c5f = [];
    const _0x449998 = [];
    _0x552097.forEach(function (_0x24a71c) {
      const _0x48c7c4 = _0x24a71c.episodeSpec;
      let _0x312a20 = "";
      try {
        if (_0x48c7c4 && window.PolarisScrapeModel && typeof window.PolarisScrapeModel.episodeCode === "function") {
          _0x312a20 = window.PolarisScrapeModel.episodeCode(_0x48c7c4);
        }
      } catch (_0x4f8c4c) {
        _0x312a20 = "";
      }
      const _0x5a7785 = _0x312a20 ? _0x18fa0a + " " + _0x312a20 : _0x18fa0a;
      _0x24a71c.alias = _0x5a7785;
      _0x24a71c.displayTitle = _0x312a20 ? _0x4fc0ea + " " + _0x312a20 : _0x4fc0ea;
      _0x1699d7.push({
        path: _0x24a71c.path,
        sourceKey: _0x24a71c.video._tmdbSourceKey || "",
        alias: _0x5a7785
      });
      if (_0x24a71c.mappingLocked) {
        _0x449998.push({
          path: _0x24a71c.path,
          sourceKey: _0x24a71c.video._tmdbSourceKey || "",
          episodeSpec: _0x24a71c.episodeSpec
        });
      }
      if (_0x24a71c.probe.episodeStill || _0x24a71c.probe.episodeName || _0x24a71c.probe.episodeOverview) {
        _0x2e9c5f.push({
          path: _0x24a71c.path,
          sourceKey: _0x24a71c.video._tmdbSourceKey || "",
          episodeMetadata: {
            episodeStill: _0x24a71c.probe.episodeStill || "",
            episodeName: _0x24a71c.probe.episodeName || "",
            episodeOverview: _0x24a71c.probe.episodeOverview || ""
          }
        });
      }
    });
    try {
      await _0x4f86b2({
        videos: _0x552097.map(function (_0x2337f4) {
          return _0x2337f4.video;
        }),
        cloudType: _0x99b214,
        type: "tv",
        tmdbId: _0x533787.id,
        title: _0x4fc0ea,
        year: _0x3ab69a,
        overview: _0x277850,
        genres: _0x2bbb1b,
        rating: _0x32b624,
        runtime: _0x566b87,
        poster: _0x2aa729 || "",
        backdrop: _0x4293da || "",
        aliases: _0x1699d7,
        episodeSpecs: _0x449998,
        episodeMetadata: _0x2e9c5f,
        provenance: "cloud-browser-manual-series-batch-v2"
      });
    } catch (_0x4c0532) {
      console.warn("[CB-Ep 批量] 规范事务提交失败:", _0x4c0532 && _0x4c0532.message);
      if (window._showToast) {
        window._showToast("保存失败，未应用任何修改", "❌");
      }
      return false;
    }
    const _0x5e870c = [];
    const _0x317d45 = [];
    let _0x1928ab = 0;
    _0x552097.forEach(function (_0x3501c5) {
      const _0x1c5aab = _0x3501c5.video;
      const _0x3c73f1 = _0x3501c5.probe;
      const _0x400641 = _0x3501c5.episodeSpec;
      const _0x75dcff = _0x400641 && Array.isArray(_0x400641.episodes) ? _0x400641.episodes.slice() : [];
      const _0x507661 = _0x3c73f1.episodeMappingStatus === "mapped";
      _0x1c5aab.name = _0x3501c5.alias;
      _0x1c5aab.id = Number(_0x533787.id);
      _0x1c5aab.type = "tv";
      _0x1c5aab.title = _0x3501c5.displayTitle;
      _0x1c5aab.year = _0x3ab69a || _0x1c5aab.year;
      _0x1c5aab.episodeSpec = _0x400641;
      _0x1c5aab.episodeOrderMode = _0x400641 && _0x400641.orderMode || "";
      _0x1c5aab.season = _0x3c73f1.season ?? (_0x400641 && _0x400641.season != null ? _0x400641.season : null);
      _0x1c5aab.episode = _0x3c73f1.episode ?? (_0x75dcff.length ? _0x75dcff[0] : null);
      _0x1c5aab.episodeEnd = _0x75dcff.length ? _0x75dcff[_0x75dcff.length - 1] : _0x1c5aab.episode;
      _0x1c5aab.episodeNumbers = _0x75dcff;
      _0x1c5aab.episodeMappingStatus = _0x3501c5.mappingLocked ? _0x400641 ? "user_confirmed" : "user_cleared" : _0x3c73f1.episodeMappingStatus || (_0x400641 ? "review_required" : "not_detected");
      _0x1c5aab.episodeMappingLockedByUser = _0x3501c5.mappingLocked;
      _0x1c5aab._episodeMappingExplicit = _0x3501c5.mappingLocked;
      _0x1c5aab.episodeName = _0x3c73f1.episodeName || "";
      _0x1c5aab.episodeOverview = _0x3c73f1.episodeOverview || "";
      _0x1c5aab.episodeStill = _0x3c73f1.episodeStill || null;
      _0x1c5aab.episodeItems = Array.isArray(_0x3c73f1.episodeItems) ? _0x3c73f1.episodeItems.slice() : [];
      _0x1c5aab.seasonPoster = _0x3c73f1.seasonPoster || null;
      _0x1c5aab.seriesPoster = _0x2aa729;
      _0x1c5aab.poster = _0x1c5aab.episodeStill || _0x1c5aab.seasonPoster || _0x2aa729 || _0x1c5aab.poster;
      _0x1c5aab.backdrop = _0x4293da || _0x1c5aab.backdrop;
      _0x1c5aab.genre = _0x2bbb1b;
      _0x1c5aab.rating = _0x32b624;
      _0x1c5aab.desc = _0x1c5aab.episodeOverview || _0x277850 || "";
      _0x1c5aab.matchMode = "manual";
      _0x3f8796(_0x1c5aab, "manual_series_batch_selection");
      _0x1c5aab.tmdbLoaded = true;
      if (_0x566b87) {
        const _0x1a4682 = Math.floor(_0x566b87 / 60);
        const _0x2fe7ec = _0x566b87 % 60;
        _0x1c5aab.duration = _0x1a4682 > 0 ? _0x1a4682 + "h " + _0x2fe7ec + "m" : _0x2fe7ec + "m";
        _0x1c5aab.durationStr = _0x1a4682 + ":" + String(_0x2fe7ec).padStart(2, "0") + ":00";
      }
      if (_0x507661) {
        delete _0x1c5aab._cbEpUnresolved;
        _0x1928ab++;
      } else {
        _0x1c5aab._cbEpUnresolved = true;
        _0x317d45.push(_0x1c5aab.path);
      }
      const _0x5721ac = {
        id: Number(_0x533787.id),
        type: "tv",
        title: _0x3501c5.displayTitle,
        year: _0x3ab69a,
        poster: _0x2aa729,
        backdrop: _0x4293da,
        season: _0x1c5aab.season,
        episode: _0x1c5aab.episode,
        episodeEnd: _0x1c5aab.episodeEnd,
        episodeSpec: _0x400641,
        episodeOrderMode: _0x1c5aab.episodeOrderMode,
        episodeMappingStatus: _0x1c5aab.episodeMappingStatus,
        episodeMappingLockedByUser: _0x3501c5.mappingLocked,
        _episodeMappingExplicit: _0x3501c5.mappingLocked,
        episodeStill: _0x1c5aab.episodeStill,
        episodeName: _0x1c5aab.episodeName,
        episodeOverview: _0x1c5aab.episodeOverview,
        episodeItems: _0x1c5aab.episodeItems,
        seasonPoster: _0x1c5aab.seasonPoster,
        seriesPoster: _0x2aa729,
        overview: _0x277850,
        rating: _0x32b624,
        genres: _0x2bbb1b,
        runtime: _0x566b87
      };
      _0x43d073(_0x1c5aab, _0x5721ac, "manual_series_batch_selection");
      _0x5e870c.push(_0x1c5aab);
      if (window.cbCurrentHero && window.cbCurrentHero.path === _0x1c5aab.path) {
        try {
          _0x11e623(_0x1c5aab);
        } catch (_0x13ecd7) {}
      }
    });
    await _0x47fa6d(_0x5e870c);
    _0x3d45d5({
      total: _0x2c8568.length,
      resolvedCount: _0x1928ab,
      unresolvedPaths: _0x317d45
    });
    return true;
  }
  function _0x4bfd9a(_0x117ee7, _0x1b1872) {
    const _0x2f2c31 = /(\d+)|(\D+)/g;
    const _0x1bd7e9 = String(_0x117ee7).match(_0x2f2c31) || [];
    const _0x2da3d3 = String(_0x1b1872).match(_0x2f2c31) || [];
    const _0x16c38e = Math.min(_0x1bd7e9.length, _0x2da3d3.length);
    for (let _0x353e2d = 0; _0x353e2d < _0x16c38e; _0x353e2d++) {
      const _0x3ac87b = _0x1bd7e9[_0x353e2d];
      const _0x28860 = _0x2da3d3[_0x353e2d];
      const _0x1dfaca = /^\d+$/.test(_0x3ac87b);
      const _0x468759 = /^\d+$/.test(_0x28860);
      if (_0x1dfaca && _0x468759) {
        const _0x50d711 = parseInt(_0x3ac87b, 10);
        const _0x44a6d4 = parseInt(_0x28860, 10);
        if (_0x50d711 !== _0x44a6d4) {
          return _0x50d711 - _0x44a6d4;
        }
      } else {
        const _0xea54be = _0x3ac87b.localeCompare(_0x28860, "zh-Hans-CN", {
          sensitivity: "base"
        });
        if (_0xea54be !== 0) {
          return _0xea54be;
        }
      }
    }
    return _0x1bd7e9.length - _0x2da3d3.length;
  }
  let _0x88c562 = null;
  async function _0x241a71(_0x5dfdf4) {
    const _0x4a5695 = document.getElementById("cbBatchDropdown");
    if (!_0x4a5695) {
      return;
    }
    _0x4a5695.classList.add("active");
    if (typeof _0x3e9e05 === "function") {
      try {
        _0x3e9e05();
      } catch (_0x1ff951) {}
    }
    _0x88c562 = {
      pickedTv: _0x5dfdf4,
      details: null,
      level: "seasons",
      seasonNumber: null,
      selectedEps: new Set(),
      anchorEp: null
    };
    const _0xea8372 = "<div class=\"cb-batch-dd-level2\"><div class=\"cb-batch-dd-breadcrumb\"><span class=\"cb-batch-dd-crumb current\">" + (_0x5dfdf4.title || "剧集") + "</span><button class=\"cb-batch-dd-crumb-close\" type=\"button\" title=\"关闭\">×</button></div><div class=\"cb-batch-dd-scroll\"><div class=\"cb-batch-dropdown-loading\">加载中…</div></div></div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4a5695, _0xea8372, "set", "I_CLOUD_BROWSER")) {
      _0x4a5695.innerHTML = _0xea8372;
    }
    const _0x2d018a = _0x4a5695.querySelector(".cb-batch-dd-crumb-close");
    if (_0x2d018a) {
      _0x2d018a.addEventListener("click", function (_0xc845fc) {
        _0xc845fc.stopPropagation();
        _0x2259fe();
      });
    }
    let _0x41e379 = null;
    try {
      if (typeof window.pwGetDetails === "function") {
        _0x41e379 = await window.pwGetDetails(_0x5dfdf4.id, "tv");
      }
    } catch (_0x22c1d8) {
      console.warn("[CB-Ep 批量5] pwGetDetails failed", _0x22c1d8);
    }
    if (!_0x88c562 || _0x88c562.pickedTv !== _0x5dfdf4) {
      return;
    }
    if (!_0x4a5695.classList.contains("active")) {
      return;
    }
    if (!_0x41e379 || !_0x41e379.id) {
      const _0x392469 = _0x4a5695.querySelector(".cb-batch-dd-scroll");
      if (_0x392469) {
        var _0x3abf27 = "<div class=\"cb-batch-dropdown-loading\">获取季信息失败,请稍后重试</div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x392469, _0x3abf27, "set", "I_CLOUD_BROWSER")) {
          _0x392469.innerHTML = _0x3abf27;
        }
      }
      return;
    }
    _0x88c562.details = _0x41e379;
    _0xee6123();
  }
  function _0xee6123() {
    const _0x36a91e = document.getElementById("cbBatchDropdown");
    if (!_0x36a91e || !_0x88c562 || !_0x88c562.details) {
      return;
    }
    const _0x40f4a6 = _0x88c562;
    _0x40f4a6.level = "seasons";
    _0x40f4a6.selectedEps = new Set();
    _0x40f4a6.anchorEp = null;
    const _0x20a3b0 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
    const _0x21ee66 = _0x40f4a6.details.seasons || [];
    const _0x127cae = _0x21ee66.filter(function (_0x4398e2) {
      return _0x4398e2.season_number != null && _0x4398e2.season_number >= 1;
    });
    const _0x58e402 = _0x127cae.length > 0 ? _0x127cae : _0x21ee66;
    let _0x275147 = "<div class=\"cb-batch-dd-level2\">";
    _0x275147 += "<div class=\"cb-batch-dd-breadcrumb\">";
    _0x275147 += "<span class=\"cb-batch-dd-crumb current\">" + (_0x40f4a6.pickedTv.title || "剧集") + "</span>";
    _0x275147 += "<button class=\"cb-batch-dd-crumb-close\" type=\"button\" title=\"关闭\">×</button>";
    _0x275147 += "</div>";
    _0x275147 += "<div class=\"cb-batch-dd-hint\">选择季以进入集列表</div>";
    _0x275147 += "<div class=\"cb-batch-dd-scroll\">";
    if (_0x58e402.length === 0) {
      _0x275147 += "<div class=\"cb-batch-dropdown-loading\">此剧无可用季</div>";
    } else {
      _0x58e402.forEach(function (_0xbe8276) {
        const _0x40c54c = _0xbe8276.poster_path ? _0x20a3b0 + "/w92" + _0xbe8276.poster_path : "";
        const _0x2c7bd4 = _0x40c54c ? "<img class=\"cb-batch-dd-season-poster\" src=\"" + _0x40c54c + "\" alt=\"\" onerror=\"this.style.visibility='hidden'\">" : "<div class=\"cb-batch-dd-season-poster\"></div>";
        const _0xc76fdf = (_0xbe8276.name || "第" + _0xbe8276.season_number + "季").replace(/</g, "&lt;");
        const _0x59db8b = _0xbe8276.episode_count || 0;
        _0x275147 += "<button type=\"button\" class=\"cb-batch-dd-season-item\" data-sn=\"" + _0xbe8276.season_number + "\">" + _0x2c7bd4 + "<div class=\"cb-batch-dd-season-info\"><div class=\"cb-batch-dd-season-name\">" + _0xc76fdf + "</div><div class=\"cb-batch-dd-season-meta\">第" + _0xbe8276.season_number + "季 · " + _0x59db8b + "集</div></div><span class=\"cb-batch-dd-season-arrow\">›</span></button>";
      });
    }
    _0x275147 += "</div>";
    _0x275147 += "</div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x36a91e, _0x275147, "set", "I_CLOUD_BROWSER")) {
      _0x36a91e.innerHTML = _0x275147;
    }
    const _0x2b614e = _0x36a91e.querySelector(".cb-batch-dd-crumb-close");
    if (_0x2b614e) {
      _0x2b614e.addEventListener("click", function (_0x4f7259) {
        _0x4f7259.stopPropagation();
        _0x2259fe();
      });
    }
    _0x36a91e.querySelectorAll(".cb-batch-dd-season-item").forEach(function (_0x5298bf) {
      _0x5298bf.addEventListener("click", function (_0x2e289b) {
        _0x2e289b.stopPropagation();
        const _0x4e31ff = parseInt(_0x5298bf.getAttribute("data-sn"), 10);
        if (isNaN(_0x4e31ff) || !_0x88c562) {
          return;
        }
        _0x88c562.seasonNumber = _0x4e31ff;
        _0x4714c();
      });
    });
  }
  async function _0x4714c() {
    const _0x4f2d6b = document.getElementById("cbBatchDropdown");
    if (!_0x4f2d6b || !_0x88c562) {
      return;
    }
    const _0x3e64f0 = _0x88c562;
    _0x3e64f0.level = "episodes";
    _0x3e64f0.selectedEps = new Set();
    _0x3e64f0.anchorEp = null;
    const _0x150fe5 = _0x3e64f0.pickedTv.title || "剧集";
    const _0x2f50ea = _0x3e64f0.seasonNumber;
    const _0x1a3431 = "<div class=\"cb-batch-dd-level2\"><div class=\"cb-batch-dd-breadcrumb\"><button class=\"cb-batch-dd-crumb\" type=\"button\" data-action=\"back-to-seasons\">← " + _0x150fe5 + "</button><span class=\"cb-batch-dd-crumb-sep\">›</span><span class=\"cb-batch-dd-crumb current\">第" + _0x2f50ea + "季</span><button class=\"cb-batch-dd-crumb-close\" type=\"button\" title=\"关闭\">×</button></div><div class=\"cb-batch-dd-hint\">单击选择 / Shift+单击 范围多选</div><div class=\"cb-batch-dd-scroll\"><div class=\"cb-batch-dropdown-loading\">加载中…</div></div><div class=\"cb-batch-dd-footer\"><div class=\"cb-batch-dd-summary\" data-role=\"summary\">已选 0 集 · 0 个文件</div><button class=\"cb-batch-dd-apply-btn\" type=\"button\" disabled>应用</button></div></div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4f2d6b, _0x1a3431, "set", "I_CLOUD_BROWSER")) {
      _0x4f2d6b.innerHTML = _0x1a3431;
    }
    const _0x3a90aa = _0x4f2d6b.querySelector("[data-action=\"back-to-seasons\"]");
    if (_0x3a90aa) {
      _0x3a90aa.addEventListener("click", function (_0xcdc060) {
        _0xcdc060.stopPropagation();
        _0xee6123();
      });
    }
    const _0x721a40 = _0x4f2d6b.querySelector(".cb-batch-dd-crumb-close");
    if (_0x721a40) {
      _0x721a40.addEventListener("click", function (_0xdb86dc) {
        _0xdb86dc.stopPropagation();
        _0x2259fe();
      });
    }
    const _0x55692d = await _0x516d80(_0x3e64f0.pickedTv.id, _0x2f50ea);
    if (!_0x88c562 || _0x88c562 !== _0x3e64f0 || _0x88c562.seasonNumber !== _0x2f50ea) {
      return;
    }
    const _0x2f7d58 = _0x4f2d6b.querySelector(".cb-batch-dd-scroll");
    if (!_0x2f7d58) {
      return;
    }
    if (!_0x55692d || !_0x55692d.episodes || _0x55692d.episodes.length === 0) {
      var _0x5e91c3 = "<div class=\"cb-batch-dropdown-loading\">未找到此季集数据</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2f7d58, _0x5e91c3, "set", "I_CLOUD_BROWSER")) {
        _0x2f7d58.innerHTML = _0x5e91c3;
      }
      return;
    }
    const _0x42c757 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
    const _0x216657 = _0x55692d.episodes.slice().sort(function (_0x3c18d8, _0x3f6dde) {
      return (_0x3c18d8.episode_number || 0) - (_0x3f6dde.episode_number || 0);
    });
    let _0x93e5b8 = "";
    _0x216657.forEach(function (_0x570592) {
      const _0x457a7a = _0x570592.still_path ? _0x42c757 + "/w185" + _0x570592.still_path : "";
      const _0x47bcad = _0x457a7a ? "<img class=\"cb-batch-dd-ep-thumb\" src=\"" + _0x457a7a + "\" alt=\"\" onerror=\"this.style.visibility='hidden'\">" : "<div class=\"cb-batch-dd-ep-thumb\"></div>";
      const _0x5e7718 = (_0x570592.name || "").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      const _0x1d0070 = String(_0x2f50ea).padStart(2, "0");
      const _0x5822bb = String(_0x570592.episode_number).padStart(2, "0");
      _0x93e5b8 += "<div class=\"cb-batch-dd-ep-item\" data-ep=\"" + _0x570592.episode_number + "\">" + _0x47bcad + "<div class=\"cb-batch-dd-ep-info\"><div class=\"cb-batch-dd-ep-num\">S" + _0x1d0070 + "E" + _0x5822bb + "</div><div class=\"cb-batch-dd-ep-title\">" + (_0x5e7718 || "（无集名）") + "</div></div><div class=\"cb-batch-dd-ep-check\">✓</div></div>";
    });
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2f7d58, _0x93e5b8, "set", "I_CLOUD_BROWSER")) {
      _0x2f7d58.innerHTML = _0x93e5b8;
    }
    const _0x4cc207 = function () {
      const _0x4c8630 = _0x4f2d6b.querySelector("[data-role=\"summary\"]");
      const _0x39e072 = _0x4f2d6b.querySelector(".cb-batch-dd-apply-btn");
      if (!_0x4c8630 || !_0x39e072) {
        return;
      }
      const _0x34a395 = _0x88c562 ? _0x88c562.selectedEps.size : 0;
      const _0x5be2d9 = _0x516160 ? _0x516160.size : 0;
      _0x4c8630.textContent = "已选 " + _0x34a395 + " 集 · " + _0x5be2d9 + " 个文件";
      _0x39e072.disabled = !(_0x34a395 > 0) || !(_0x5be2d9 > 0);
    };
    _0x4cc207();
    _0x2f7d58.querySelectorAll(".cb-batch-dd-ep-item").forEach(function (_0x1794cf) {
      _0x1794cf.addEventListener("click", function (_0x3c8620) {
        _0x3c8620.stopPropagation();
        if (!_0x88c562) {
          return;
        }
        const _0x441da8 = parseInt(_0x1794cf.getAttribute("data-ep"), 10);
        if (isNaN(_0x441da8)) {
          return;
        }
        const _0x384d55 = _0x88c562;
        if (_0x3c8620.shiftKey && _0x384d55.anchorEp != null) {
          const _0x56b890 = Math.min(_0x384d55.anchorEp, _0x441da8);
          const _0x2d2ecb = Math.max(_0x384d55.anchorEp, _0x441da8);
          _0x216657.forEach(function (_0x35ac18) {
            if (_0x35ac18.episode_number >= _0x56b890 && _0x35ac18.episode_number <= _0x2d2ecb) {
              _0x384d55.selectedEps.add(_0x35ac18.episode_number);
            }
          });
        } else {
          if (_0x384d55.selectedEps.has(_0x441da8)) {
            _0x384d55.selectedEps.delete(_0x441da8);
          } else {
            _0x384d55.selectedEps.add(_0x441da8);
          }
          _0x384d55.anchorEp = _0x441da8;
        }
        _0x2f7d58.querySelectorAll(".cb-batch-dd-ep-item").forEach(function (_0x2f5df9) {
          const _0x3b6758 = parseInt(_0x2f5df9.getAttribute("data-ep"), 10);
          _0x2f5df9.classList.toggle("selected", _0x384d55.selectedEps.has(_0x3b6758));
        });
        _0x4cc207();
      });
    });
    const _0x1353a6 = _0x4f2d6b.querySelector(".cb-batch-dd-apply-btn");
    if (_0x1353a6) {
      _0x1353a6.addEventListener("click", async function (_0x2046cb) {
        _0x2046cb.stopPropagation();
        if (!_0x88c562) {
          return;
        }
        const _0x5e003e = _0x88c562;
        if (_0x5e003e.selectedEps.size === 0) {
          return;
        }
        if (!_0x516160 || _0x516160.size === 0) {
          return;
        }
        const _0x27ec60 = Array.from(_0x5e003e.selectedEps).sort(function (_0x23bb0d, _0x5bf16c) {
          return _0x23bb0d - _0x5bf16c;
        });
        const _0x1a75e2 = Array.from(_0x516160).sort(function (_0x253870, _0xb68332) {
          const _0x34b6cc = _0x24668c.find(function (_0x47d5ad) {
            return _0x47d5ad.path === _0x253870;
          });
          const _0x48dbfd = _0x24668c.find(function (_0x400816) {
            return _0x400816.path === _0xb68332;
          });
          const _0x3f65e3 = _0x34b6cc && _0x34b6cc.name ? _0x34b6cc.name : _0x253870;
          const _0x53c95b = _0x48dbfd && _0x48dbfd.name ? _0x48dbfd.name : _0xb68332;
          return _0x4bfd9a(_0x3f65e3, _0x53c95b);
        });
        const _0x32e0e6 = Math.min(_0x27ec60.length, _0x1a75e2.length);
        _0x1353a6.disabled = true;
        const _0x291222 = await _0x5419e8({
          paths: _0x1a75e2.slice(0, _0x32e0e6),
          eps: _0x27ec60.slice(0, _0x32e0e6),
          allPaths: _0x1a75e2,
          seasonData: _0x55692d,
          seasonNumber: _0x2f50ea,
          pickedTv: _0x5e003e.pickedTv,
          details: _0x5e003e.details
        });
        if (!_0x291222 && _0x88c562) {
          _0x1353a6.disabled = false;
        }
      });
    }
  }
  async function _0x5419e8(_0x16a810) {
    const _0x23eb9f = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
    const _0x5bc124 = _0x16a810.pickedTv;
    const _0x25c238 = _0x16a810.details;
    const _0x4dd81e = _0x16a810.seasonData;
    const _0x227d54 = Number(_0x16a810.seasonNumber);
    if (!_0x25c238 || Number(_0x25c238.id) !== Number(_0x5bc124.id) || !_0x4dd81e || !Array.isArray(_0x4dd81e.episodes)) {
      if (window._showToast) {
        window._showToast("剧集数据校验失败，请重新选择", "❌");
      }
      return false;
    }
    const _0x200fcb = _0x25c238.poster_path || _0x5bc124.poster_path || null;
    const _0x5974ee = _0x25c238.backdrop_path || _0x5bc124.backdrop_path || null;
    const _0x21873a = _0x200fcb ? _0x23eb9f + "/w780" + _0x200fcb : null;
    const _0x5dd5ea = _0x5974ee ? _0x23eb9f + "/w1280" + _0x5974ee : null;
    const _0x52bd6c = _0x25c238.name || _0x25c238.title || _0x5bc124.title || "";
    const _0x460d51 = String(_0x25c238.first_air_date || _0x25c238.release_date || _0x5bc124._date || _0x5bc124.year || "").substring(0, 4);
    const _0x2e752c = _0x25c238.genres ? _0x25c238.genres.map(function (_0x71fddd) {
      return _0x71fddd.name;
    }).join(" / ") : "";
    const _0x465b9d = _0x25c238.vote_average ? _0x25c238.vote_average.toFixed(1) : "--";
    const _0x28f356 = _0x25c238.overview || "";
    const _0x459c50 = _0x25c238.runtime || _0x25c238.episode_run_time && _0x25c238.episode_run_time[0] || 0;
    const _0x536446 = new Map();
    _0x24668c.forEach(function (_0x4e4c8f) {
      if (_0x4e4c8f && _0x4e4c8f.path) {
        _0x536446.set(_0x4e4c8f.path, _0x4e4c8f);
      }
    });
    const _0x2c033b = [];
    for (let _0x4ffb92 = 0; _0x4ffb92 < _0x16a810.paths.length; _0x4ffb92++) {
      const _0x5c9255 = _0x16a810.paths[_0x4ffb92];
      const _0x3bbcb7 = Number(_0x16a810.eps[_0x4ffb92]);
      const _0x225f0c = _0x536446.get(_0x5c9255);
      const _0x1eba54 = _0x354d3e(_0x227d54, _0x3bbcb7);
      if (!_0x225f0c || !_0x1eba54) {
        if (window._showToast) {
          window._showToast("部分映射项已失效，请重新选择", "⚠️");
        }
        return false;
      }
      const _0x5cd884 = _0x4dd81e.episodes.find(function (_0x477946) {
        return Number(_0x477946.episode_number) === _0x3bbcb7;
      }) || null;
      const _0x2fc19a = _0x5cd884 && _0x5cd884.still_path ? _0x23eb9f + "/w300" + _0x5cd884.still_path : null;
      const _0x10bd5d = window.PolarisScrapeModel && typeof window.PolarisScrapeModel.episodeCode === "function" ? window.PolarisScrapeModel.episodeCode(_0x1eba54) : "S" + String(_0x227d54).padStart(2, "0") + "E" + String(_0x3bbcb7).padStart(2, "0");
      _0x2c033b.push({
        path: _0x5c9255,
        video: _0x225f0c,
        episode: _0x3bbcb7,
        episodeSpec: _0x1eba54,
        epData: _0x5cd884,
        stillUrl: _0x2fc19a,
        alias: _0x52bd6c + " " + _0x10bd5d,
        displayTitle: _0x52bd6c + " " + _0x10bd5d
      });
    }
    const _0x3a2043 = _0x2c033b.map(function (_0xbe894f) {
      return {
        path: _0xbe894f.path,
        sourceKey: _0xbe894f.video._tmdbSourceKey || "",
        alias: _0xbe894f.alias
      };
    });
    const _0x43a3b7 = _0x2c033b.map(function (_0x1878ec) {
      return {
        path: _0x1878ec.path,
        sourceKey: _0x1878ec.video._tmdbSourceKey || "",
        episodeSpec: _0x1878ec.episodeSpec
      };
    });
    const _0x26ca58 = _0x2c033b.map(function (_0x156708) {
      return {
        path: _0x156708.path,
        sourceKey: _0x156708.video._tmdbSourceKey || "",
        episodeMetadata: {
          episodeStill: _0x156708.stillUrl || "",
          episodeName: _0x156708.epData && _0x156708.epData.name || "",
          episodeOverview: _0x156708.epData && _0x156708.epData.overview || ""
        }
      };
    });
    try {
      await _0x4f86b2({
        videos: _0x2c033b.map(function (_0x1b5bd8) {
          return _0x1b5bd8.video;
        }),
        cloudType: _0x99b214,
        type: "tv",
        tmdbId: _0x5bc124.id,
        title: _0x52bd6c,
        year: _0x460d51,
        overview: _0x28f356,
        genres: _0x2e752c,
        rating: _0x465b9d,
        runtime: _0x459c50,
        poster: _0x21873a || "",
        backdrop: _0x5dd5ea || "",
        aliases: _0x3a2043,
        episodeSpecs: _0x43a3b7,
        episodeMetadata: _0x26ca58,
        provenance: "cloud-browser-manual-episode-range-v2"
      });
    } catch (_0x5a011d) {
      console.warn("[CB-Ep 范围] 规范事务提交失败:", _0x5a011d && _0x5a011d.message);
      if (window._showToast) {
        window._showToast("保存失败，未应用任何修改", "❌");
      }
      return false;
    }
    let _0x625157 = 0;
    const _0x2a3e11 = [];
    const _0x58bcc3 = [];
    _0x2c033b.forEach(function (_0x2f6b70) {
      const _0x2f32e8 = _0x2f6b70.video;
      const _0x21823b = _0x2f6b70.epData;
      _0x2f32e8.name = _0x2f6b70.alias;
      _0x2f32e8.id = Number(_0x5bc124.id);
      _0x2f32e8.type = "tv";
      _0x2f32e8.title = _0x2f6b70.displayTitle;
      _0x2f32e8.year = _0x460d51 || _0x2f32e8.year;
      _0x2f32e8.season = _0x227d54;
      _0x2f32e8.episode = _0x2f6b70.episode;
      _0x2f32e8.episodeEnd = _0x2f6b70.episode;
      _0x2f32e8.episodeNumbers = [_0x2f6b70.episode];
      _0x2f32e8.episodeSpec = _0x2f6b70.episodeSpec;
      _0x2f32e8.episodeOrderMode = "aired";
      _0x2f32e8.episodeMappingStatus = _0x21823b ? "user_confirmed" : "review_required";
      _0x2f32e8.episodeMappingLockedByUser = true;
      _0x2f32e8._episodeMappingExplicit = true;
      _0x2f32e8.episodeName = _0x21823b && _0x21823b.name || "";
      _0x2f32e8.episodeOverview = _0x21823b && _0x21823b.overview || "";
      _0x2f32e8.episodeStill = _0x2f6b70.stillUrl;
      _0x2f32e8.seasonPoster = null;
      _0x2f32e8.seriesPoster = _0x21873a;
      _0x2f32e8.poster = _0x2f6b70.stillUrl || _0x21873a || _0x2f32e8.poster;
      _0x2f32e8.backdrop = _0x5dd5ea || _0x2f32e8.backdrop;
      _0x2f32e8.genre = _0x2e752c;
      _0x2f32e8.rating = _0x465b9d;
      _0x2f32e8.desc = _0x2f32e8.episodeOverview || _0x28f356 || "";
      _0x2f32e8.matchMode = "manual";
      _0x3f8796(_0x2f32e8, "manual_episode_range_selection");
      _0x2f32e8.tmdbLoaded = true;
      if (_0x459c50) {
        const _0x572bd4 = Math.floor(_0x459c50 / 60);
        const _0x531de7 = _0x459c50 % 60;
        _0x2f32e8.duration = _0x572bd4 > 0 ? _0x572bd4 + "h " + _0x531de7 + "m" : _0x531de7 + "m";
        _0x2f32e8.durationStr = _0x572bd4 + ":" + String(_0x531de7).padStart(2, "0") + ":00";
      }
      if (_0x21823b) {
        delete _0x2f32e8._cbEpUnresolved;
        _0x625157++;
      } else {
        _0x2f32e8._cbEpUnresolved = true;
        _0x2a3e11.push(_0x2f6b70.path);
      }
      _0x43d073(_0x2f32e8, {
        id: Number(_0x5bc124.id),
        type: "tv",
        title: _0x2f6b70.displayTitle,
        year: _0x460d51,
        poster: _0x21873a,
        backdrop: _0x5dd5ea,
        season: _0x227d54,
        episode: _0x2f6b70.episode,
        episodeEnd: _0x2f6b70.episode,
        episodeSpec: _0x2f6b70.episodeSpec,
        episodeOrderMode: "aired",
        episodeMappingStatus: _0x2f32e8.episodeMappingStatus,
        episodeMappingLockedByUser: true,
        _episodeMappingExplicit: true,
        episodeStill: _0x2f6b70.stillUrl,
        episodeName: _0x2f32e8.episodeName,
        episodeOverview: _0x2f32e8.episodeOverview,
        seasonPoster: null,
        seriesPoster: _0x21873a,
        overview: _0x28f356,
        rating: _0x465b9d,
        genres: _0x2e752c,
        runtime: _0x459c50
      }, "manual_episode_range_selection");
      _0x58bcc3.push(_0x2f32e8);
      if (window.cbCurrentHero && window.cbCurrentHero.path === _0x2f6b70.path) {
        try {
          _0x11e623(_0x2f32e8);
        } catch (_0x16efd0) {}
      }
    });
    await _0x47fa6d(_0x58bcc3);
    _0x2259fe();
    _0x4f37e1();
    try {
      _0x6ab5ed();
    } catch (_0xd6906d) {}
    const _0xe076e0 = Math.max(0, (_0x16a810.allPaths ? _0x16a810.allPaths.length : 0) - _0x16a810.paths.length);
    const _0x2531ca = _0x16a810.paths.length;
    if (_0x2a3e11.length === 0 && _0xe076e0 === 0) {
      if (window._showToast) {
        window._showToast("已映射 " + _0x2531ca + " 集", "✅");
      }
    } else if (_0xe076e0 > 0) {
      if (window._showToast) {
        window._showToast("已映射 " + _0x625157 + "/" + _0x2531ca + " 集，另 " + _0xe076e0 + " 个文件未映射", "ℹ️");
      }
    } else {
      _0x3d45d5({
        total: _0x2531ca,
        resolvedCount: _0x625157,
        unresolvedPaths: _0x2a3e11
      });
    }
    return true;
  }
  function _0x2259fe() {
    _0x88c562 = null;
    const _0x4050ec = document.getElementById("cbBatchDropdown");
    if (_0x4050ec) {
      _0x4050ec.classList.remove("active");
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4050ec, "", "set", "I_CLOUD_BROWSER")) {
        _0x4050ec.innerHTML = "";
      }
    }
  }
  let _0xc240e3 = null;
  let _0x249702 = new Set();
  let _0x6d9d3e = null;
  function _0x52d58f(_0x272e39) {
    const _0x359a3f = _0x4b2808();
    if (_0xc240e3) {
      _0xc240e3.disconnect();
    }
    _0x249702.clear();
    _0xc240e3 = new IntersectionObserver(_0x26407e => {
      _0x26407e.forEach(_0x355c19 => {
        if (_0x355c19.isIntersecting) {
          const _0x4f2169 = _0x355c19.target;
          const _0x4c7505 = _0x4f2169.dataset.path;
          const _0x6cc921 = _0x24668c.find(_0x308ccf => _0x308ccf.path === _0x4c7505);
          if (_0x6cc921 && !_0x6cc921.tmdbLoaded && _0x6cc921.scrapeDecisionResolved !== true && (!_0x6cc921._scrapeRetryAt || Number(_0x6cc921._scrapeRetryAt) <= Date.now()) && _0x6cc921.matchMode !== "manual") {
            _0x249702.add(_0x6cc921);
            if (_0x6d9d3e) {
              clearTimeout(_0x6d9d3e);
            }
            _0x6d9d3e = setTimeout(() => {
              const _0x2ecea2 = Array.from(_0x249702);
              _0x249702.clear();
              if (_0x2ecea2.length > 0) {
                console.log("[CloudBrowser] 视口触发加载 " + _0x2ecea2.length + " 个视频的TMDB信息");
                _0x582b5b(_0x2ecea2);
              }
            }, _0x359a3f.viewportDebounceMs || 150);
          }
          _0xc240e3.unobserve(_0x4f2169);
        }
      });
    }, {
      root: null,
      rootMargin: _0x359a3f.viewportRootMargin || "300px 0px",
      threshold: [0, 0.01]
    });
    _0x272e39.querySelectorAll(".cb-video-card").forEach(_0x1fe478 => {
      _0xc240e3.observe(_0x1fe478);
    });
    console.log("[CloudBrowser] ✓ 已启动视口感知TMDB加载");
  }
  function _0x11e623(_0x1edcee, _0x34e38d) {
    if (!_0x1edcee) {
      return;
    }
    try {
      if (typeof _0x24668c !== "undefined" && Array.isArray(_0x24668c) && _0x24668c.indexOf(_0x1edcee) < 0) {
        return;
      }
    } catch (_0x30abb5) {}
    _0x3100ac();
    var _0x19855f = _0x34e38d && typeof _0x34e38d.seriesLevel === "boolean" ? _0x34e38d.seriesLevel : null;
    var _0x289519 = _0x19855f !== null ? _0x19855f : window._cbHeroSeriesLevel === true && !!window.cbCurrentHero && window.cbCurrentHero.path === _0x1edcee.path;
    window._cbHeroSeriesLevel = _0x289519;
    const _0x475b8d = _0x5c0d89;
    const _0x3089a2 = _0xd9cc08;
    const _0x416788 = _0x1edcee.path;
    const _0x125a83 = function () {
      try {
        return _0xa4533c(_0x475b8d, _0x3089a2) && window.cbCurrentHero && window.cbCurrentHero.path === _0x416788 && _0x24668c.indexOf(_0x1edcee) >= 0;
      } catch (_0x1cf2fd) {
        return false;
      }
    };
    window.cbCurrentHero = _0x1edcee;
    try {
      window._cbLastHeroPathByDir = window._cbLastHeroPathByDir || {};
      if (_0x1edcee.path) {
        window._cbLastHeroPathByDir[_0xd9cc08] = _0x1edcee.path;
      }
    } catch (_0x4ede63) {}
    const _0x41b944 = _0x1edcee.id != null && _0x1edcee.id !== "" ? _0x1edcee.id : _0x1edcee.tmdbId || _0x1edcee.tmdbID || _0x1edcee.tmdb_id || "";
    const _0x2ae241 = _0x1528a0(_0x1edcee);
    const _0x3cd6a3 = _0x2ae241 ? _0x41b944 : "";
    const _0x5224aa = _0x2ae241 ? _0x177080.normalizeType(_0x1edcee.type || _0x1edcee.mediaType) : "";
    let _0x35be4c = _0x1edcee.type || _0x1edcee.mediaType || _0x1edcee.tmdbMediaType || _0x1edcee.contentType || "";
    _0x35be4c = String(_0x35be4c || "").toLowerCase();
    if (!_0x35be4c && (_0x1edcee.season != null || _0x1edcee.episode != null)) {
      _0x35be4c = "tv";
    }
    if (_0x35be4c === "series" || _0x35be4c === "show" || _0x35be4c === "tvshow") {
      _0x35be4c = "tv";
    }
    if (_0x35be4c !== "tv") {
      _0x35be4c = "movie";
    }
    const _0x3a54a1 = document.getElementById("cbHeroBg");
    const _0x7bbee9 = document.getElementById("cbHeroTitle");
    const _0x3c986e = document.getElementById("cbHeroYear");
    const _0x45e840 = document.getElementById("cbHeroGenre");
    const _0x3709f4 = document.getElementById("cbHeroDuration");
    const _0xd81dd1 = document.getElementById("cbHeroSize");
    const _0x42fc86 = document.getElementById("cbHeroRating");
    const _0x2e3960 = document.getElementById("cbHeroDesc");
    const _0x2c40df = document.getElementById("cbHeroBadges");
    var _0x1ff6eb = false;
    try {
      const _0x19ed7a = document.getElementById("cbHeroLogo");
      if (_0x19ed7a) {
        if (_0x1edcee && _0x1edcee.logo) {
          _0x19ed7a.src = _0x1edcee.logo;
          _0x19ed7a.classList.add("active");
          _0x19ed7a.style.display = "";
        } else {
          _0x19ed7a.classList.remove("active");
          _0x19ed7a.style.display = "none";
          _0x19ed7a.removeAttribute("src");
          if (_0x1edcee && _0x3cd6a3 && _0x5224aa && typeof _0x1edcee.logo === "undefined" && typeof _0x4be649 === "function") {
            _0x1edcee.logo = null;
            const _0x494d46 = _0x1edcee.path;
            const _0x460e4f = _0x56cde7(_0x494d46, _0x99b214, _0x1edcee._tmdbSourceKey);
            const _0x18d329 = _0x475b8d;
            const _0xc964e5 = _0x3089a2;
            _0x4be649(_0x3cd6a3, _0x5224aa).then(function (_0x38afee) {
              if (!_0x38afee) {
                return;
              }
              if (!_0xa4533c(_0x18d329, _0xc964e5) || !window.cbCurrentHero || window.cbCurrentHero.path !== _0x494d46 || _0x24668c.indexOf(_0x1edcee) < 0) {
                return;
              }
              _0x1edcee.logo = _0x38afee;
              try {
                if (window.UnifiedCache && window.UnifiedCache.tmdb && _0x494d46) {
                  const _0x2a7a47 = window.UnifiedCache.tmdb.get(_0x460e4f);
                  if (_0x1528a0(_0x2a7a47)) {
                    _0x2a7a47.logo = _0x38afee;
                    window.UnifiedCache.tmdb.set(_0x460e4f, _0x2a7a47);
                  }
                }
              } catch (_0x532968) {}
              if (_0xa4533c(_0x18d329, _0xc964e5) && window.cbCurrentHero && window.cbCurrentHero.path === _0x494d46) {
                const _0x3ed386 = document.getElementById("cbHeroLogo");
                if (_0x3ed386) {
                  _0x3ed386.src = _0x38afee;
                  _0x3ed386.classList.add("active");
                  _0x3ed386.style.display = "";
                }
              }
              try {
                _0x128cf8(_0x1edcee);
              } catch (_0x2dd0ac) {}
            }).catch(function () {});
          }
        }
      }
    } catch (_0x36dba) {}
    if (_0x3a54a1) {
      var _0x2572a1 = !_0x289519 && _0x1edcee.episodeStill && _0x1edcee.season != null && _0x1edcee.episode != null;
      var _0x374c93 = _0x2572a1 ? _0x1edcee.episodeStill : _0x1edcee.backdrop || _0x1edcee.seriesPoster || _0x1edcee.poster || "";
      var _0x2b2f46 = _0x2572a1 ? _0x1edcee.episodeStillHd || "" : _0x1edcee._cbHeroOrig && _0x1edcee._cbHeroOrig.base === _0x374c93 && _0x1edcee._cbHeroOrig.url || "";
      var _0x2f1a3f = _0x2b2f46 || _0x374c93;
      _0x144e6d(_0x2f1a3f, _0x3c5613(_0x374c93, "w300"));
      var _0x423712 = document.getElementById("cbHeroImgA");
      var _0x4b1d90 = document.getElementById("cbHeroImgB");
      if (_0x2f1a3f && _0x423712 && _0x4b1d90) {
        var _0x5926d6 = _0x423712.classList.contains("is-active") ? _0x4b1d90 : _0x423712;
        var _0x51da9a = _0x5926d6 === _0x423712 ? _0x4b1d90 : _0x423712;
        _0x1ff6eb = _0x51da9a.classList.contains("is-active") && _0x51da9a.getAttribute("src") === _0x2f1a3f;
        var _0x1418b1;
        if (_0x1ff6eb) {
          _0x5926d6 = _0x51da9a;
          _0x1418b1 = Promise.resolve(true);
        } else {
          _0x5926d6.src = _0x2f1a3f;
          var _0x38f508;
          _0x1418b1 = new Promise(function (_0x2aa5b1) {
            _0x38f508 = _0x2aa5b1;
          });
          function _0x510150() {
            var _0x40ac99 = _0x125a83();
            if (_0x40ac99) {
              _0x5926d6.classList.add("is-active");
              _0x51da9a.classList.remove("is-active");
            }
            _0x38f508(_0x40ac99);
          }
          if (_0x5926d6.decode) {
            _0x5926d6.decode().then(_0x510150).catch(_0x510150);
          } else {
            _0x5926d6.onload = function () {
              _0x5926d6.onload = null;
              _0x510150();
            };
          }
        }
        if (!_0x2b2f46 && _0x374c93) {
          var _0x4ea80c = "";
          try {
            _0x4ea80c = _0x3c5613(_0x374c93, "original");
          } catch (_0x3443a5) {
            _0x4ea80c = "";
          }
          if (_0x4ea80c && _0x4ea80c !== _0x374c93) {
            var _0x2070bc = _0x5926d6;
            function _0x46e671(_0x212e88) {
              _0x1418b1.then(function (_0x1ae3b8) {
                if (!_0x1ae3b8 || !_0x125a83() || !_0x2070bc.classList.contains("is-active")) {
                  return;
                }
                _0x2070bc.src = _0x212e88;
                try {
                  _0x144e6d(_0x212e88, _0x3c5613(_0x374c93, "w300"));
                } catch (_0x246fc1) {}
                try {
                  if (_0x2572a1) {
                    _0x1edcee.episodeStillHd = _0x212e88;
                  } else {
                    _0x1edcee._cbHeroOrig = {
                      base: _0x374c93,
                      url: _0x212e88
                    };
                  }
                } catch (_0x1ee95e) {}
              });
            }
            function _0x3a46cb(_0x2e192f) {
              var _0xf7caaa = new Image();
              _0xf7caaa.onload = function () {
                var _0x5cd200 = false;
                try {
                  _0x5cd200 = !!_0x2572a1 && !!(_0xf7caaa.naturalWidth > 0) && !!(_0xf7caaa.naturalWidth < 1280) && !!_0x1edcee && !!_0x1edcee.backdrop;
                } catch (_0xd2e6d0) {
                  _0x5cd200 = false;
                }
                if (!_0x5cd200) {
                  _0x46e671(_0x4ea80c);
                  return;
                }
                var _0x2dba6d = "";
                try {
                  _0x2dba6d = _0x3c5613(String(_0x1edcee.backdrop || ""), "original");
                } catch (_0x55597a) {
                  _0x2dba6d = "";
                }
                if (!_0x2dba6d || _0x2dba6d === _0x4ea80c) {
                  _0x46e671(_0x4ea80c);
                  return;
                }
                var _0x296332 = new Image();
                _0x296332.onload = function () {
                  _0x46e671(_0x2dba6d);
                };
                _0x296332.onerror = function () {
                  _0x46e671(_0x4ea80c);
                };
                _0x296332.src = _0x2dba6d;
              };
              _0xf7caaa.onerror = function () {
                if (_0x2e192f < 1 && _0x125a83()) {
                  setTimeout(function () {
                    _0x3a46cb(_0x2e192f + 1);
                  }, 800);
                }
              };
              _0xf7caaa.src = _0x4ea80c;
            }
            _0x3a46cb(0);
          }
        }
        _0x3a54a1.style.backgroundImage = "";
      } else {
        _0x3a54a1.style.backgroundImage = "";
        if (_0x2f1a3f) {
          if (_0x423712) {
            _0x423712.classList.remove("is-active");
            _0x423712.removeAttribute("src");
          }
          if (_0x4b1d90) {
            _0x4b1d90.classList.remove("is-active");
            _0x4b1d90.removeAttribute("src");
          }
        } else {
          _0x4a4b48();
        }
      }
    }
    if (!_0x1ff6eb) {
      _0x38f81a();
    }
    if (_0x7bbee9) {
      if (!_0x289519 && _0x35be4c === "tv" && _0x1edcee.season != null && _0x1edcee.episode != null) {
        const _0x422411 = String(_0x1edcee.season).padStart(2, "0");
        const _0x3d88d9 = String(_0x1edcee.episode).padStart(2, "0");
        const _0x3d3a4e = _0x1edcee.episodeName ? " · " + _0x1edcee.episodeName : "";
        _0x7bbee9.textContent = (_0x1edcee.title || _0x1edcee.name) + " S" + _0x422411 + "E" + _0x3d88d9 + _0x3d3a4e;
      } else {
        _0x7bbee9.textContent = _0x1edcee.title || _0x1edcee.name;
      }
    }
    if (_0x3c986e) {
      _0x3c986e.textContent = _0x1edcee.year || "";
    }
    if (_0x45e840) {
      _0x45e840.textContent = _0x1edcee.genre || "";
    }
    if (_0x3709f4) {
      _0x3709f4.textContent = _0x1edcee.duration || "";
    }
    if (_0xd81dd1) {
      _0xd81dd1.textContent = _0x1edcee.size || "";
    }
    if (_0x42fc86) {
      _0x42fc86.textContent = _0x1edcee.rating || "--";
    }
    if (_0x2e3960) {
      _0x2e3960.textContent = _0x1edcee.desc || "暂无简介";
    }
    if (_0x2c40df && _0x1edcee.badges) {
      let _0x726563 = "";
      const _0x36bc04 = [];
      var _0x41747f = {};
      _0x1edcee.badges.forEach(_0x54d565 => {
        var _0x554e7b = String(_0x54d565 == null ? "" : _0x54d565).trim().toUpperCase();
        if (!_0x554e7b || _0x41747f[_0x554e7b]) {
          return;
        }
        _0x41747f[_0x554e7b] = 1;
        const _0x5801a3 = _0x3f9c6e(_0x54d565);
        if (_0x5801a3) {
          _0x726563 += _0x5801a3.html;
          _0x36bc04.push(_0x5801a3.data);
          return;
        }
        let _0x4ab81c = "quality";
        if (["HDR", "HDR10+", "DOLBY", "ATMOS", "DTS"].includes(_0x54d565)) {
          _0x4ab81c = "hdr";
        }
        _0x726563 += "<span class=\"cb-hero-badge " + _0x4ab81c + "\">" + _0x54d565 + "</span>";
        _0x36bc04.push({
          label: _0x54d565,
          type: _0x4ab81c
        });
      });
      if (!window.PolarisSolid || !window.PolarisSolid.routeCbHeroBadges || !window.PolarisSolid.routeCbHeroBadges(_0x2c40df, _0x36bc04)) {
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2c40df, _0x726563, "set", "I_CLOUD_BROWSER")) {
          _0x2c40df.innerHTML = _0x726563;
        }
      }
      try {
        _0x4d7487(_0x1edcee, _0x2c40df);
      } catch (_0x33fd7e) {}
    }
    try {
      const _0x4d7a01 = _0x3cd6a3 ? _0x5224aa + ":" + String(_0x3cd6a3) : "";
      if (_0x4d7a01 && typeof window.fetchMovieDetails === "function" && _0x1edcee._heroDetailEnrichedKey !== _0x4d7a01 && _0x1edcee._heroDetailEnrichingKey !== _0x4d7a01) {
        _0x1edcee._heroDetailEnrichingKey = _0x4d7a01;
        const _0x20aee0 = _0x1edcee.path;
        const _0x29d2a0 = _0x475b8d;
        const _0x167e65 = _0x3089a2;
        let _0x4ff8dc = null;
        try {
          const _0xd53b1 = typeof AbortController !== "undefined" ? new AbortController() : null;
          _0x4ff8dc = _0xd53b1 ? _0xd53b1.signal : null;
        } catch (_0x5544b5) {}
        window.fetchMovieDetails(_0x3cd6a3, _0x5224aa, _0x4ff8dc).then(function (_0x2faeea) {
          if (!_0x2faeea || Number(_0x2faeea.id) !== Number(_0x3cd6a3)) {
            if (_0x1edcee && _0x1edcee._heroDetailEnrichingKey === _0x4d7a01) {
              _0x1edcee._heroDetailEnrichingKey = "";
            }
            return;
          }
          if (!_0xa4533c(_0x29d2a0, _0x167e65) || !window.cbCurrentHero || window.cbCurrentHero.path !== _0x20aee0 || _0x24668c.indexOf(_0x1edcee) < 0) {
            if (_0x1edcee && _0x1edcee._heroDetailEnrichingKey === _0x4d7a01) {
              _0x1edcee._heroDetailEnrichingKey = "";
            }
            return;
          }
          _0x1edcee._heroDetailEnrichedKey = _0x4d7a01;
          _0x1edcee._heroDetailEnrichingKey = "";
          _0x1edcee.id = _0x3cd6a3;
          _0x1edcee.tmdbId = _0x3cd6a3;
          _0x1edcee.type = _0x5224aa;
          _0x1edcee.mediaType = _0x5224aa;
          _0x1edcee.title = _0x2faeea.title || _0x1edcee.title || _0x1edcee.name;
          _0x1edcee.year = _0x2faeea.year || _0x1edcee.year;
          _0x1edcee.genre = _0x2faeea.genres || _0x1edcee.genre;
          _0x1edcee.rating = _0x2faeea.rating || _0x1edcee.rating;
          if (_0x2faeea.overview && !_0x1edcee.episodeOverview) {
            _0x1edcee.desc = _0x2faeea.overview;
          }
          _0x1edcee.poster = _0x2faeea.poster || _0x1edcee.poster;
          _0x1edcee.backdrop = _0x2faeea.backdrop || _0x1edcee.backdrop;
          if (_0x2faeea.logo) {
            _0x1edcee.logo = _0x2faeea.logo;
          }
          if (_0x2faeea.runtime && !_0x1edcee.duration) {
            const _0xd2ac81 = Number(_0x2faeea.runtime) || 0;
            if (_0xd2ac81 > 0) {
              const _0x23f40c = Math.floor(_0xd2ac81 / 60);
              const _0x58414f = _0xd2ac81 % 60;
              _0x1edcee.duration = _0x23f40c > 0 ? _0x23f40c + "h " + _0x58414f + "m" : _0x58414f + "m";
            }
          }
          _0x11e623(_0x1edcee);
        }).catch(function (_0x9a9d6a) {
          if (_0x1edcee && _0x1edcee._heroDetailEnrichingKey === _0x4d7a01) {
            _0x1edcee._heroDetailEnrichingKey = "";
          }
          console.warn("[CloudBrowser] hero detail enrich failed:", _0x9a9d6a);
        });
      }
    } catch (_0x151c89) {}
    _0x1e79ac();
  }
  let _0x8d98c1 = null;
  let _0x2912bf = null;
  let _0x38a9eb = null;
  let _0x1e0d88 = false;
  function _0x319718() {
    const _0x207b85 = document.getElementById("cbHeroRematchPanel");
    return !!_0x207b85 && !!_0x207b85.classList.contains("open");
  }
  function _0x38fc4e() {
    const _0x5ab401 = document.getElementById("cbHeroRematchPanel");
    if (_0x5ab401) {
      _0x5ab401.classList.remove("open");
    }
    if (_0x2912bf) {
      document.removeEventListener("click", _0x2912bf, true);
      _0x2912bf = null;
    }
    if (_0x38a9eb) {
      document.removeEventListener("keydown", _0x38a9eb);
      _0x38a9eb = null;
    }
    if (_0x8d98c1) {
      clearTimeout(_0x8d98c1);
      _0x8d98c1 = null;
    }
  }
  function _0x2e82bf() {
    const _0x407c5c = document.getElementById("cbHeroRematchPanel");
    if (!_0x407c5c) {
      return null;
    }
    if (!_0x407c5c.querySelector(".cb-hero-rematch-search")) {
      const _0x3207d7 = window.cbCurrentHero && (window.cbCurrentHero.title || window.cbCurrentHero.name) || "";
      const _0x48b39b = String(_0x3207d7).replace(/"/g, "&quot;");
      const _0x56ec02 = "<div class=\"cb-hero-rematch-search\"><div class=\"cb-hero-rematch-search-wrap\"><input type=\"text\" class=\"cb-hero-rematch-input\" id=\"cbHeroRematchInput\" placeholder=\"输入关键词搜索 TMDB 影视\" value=\"" + _0x48b39b + "\" autocomplete=\"off\" spellcheck=\"false\"><button type=\"button\" class=\"cb-hero-rematch-search-btn\" id=\"cbHeroRematchSearchBtn\" title=\"搜索\" aria-label=\"搜索\"><svg viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\"/></svg></button></div></div><div class=\"cb-hero-rematch-list\" id=\"cbHeroRematchList\"><div class=\"cb-hero-rematch-loading\">正在搜索...</div></div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x407c5c, _0x56ec02, "set", "I_CLOUD_BROWSER")) {
        _0x407c5c.innerHTML = _0x56ec02;
      }
      const _0x4d6518 = _0x407c5c.querySelector("#cbHeroRematchInput");
      if (_0x4d6518) {
        _0x4d6518.addEventListener("input", function () {
          if (_0x8d98c1) {
            clearTimeout(_0x8d98c1);
          }
          const _0x3034e5 = _0x4d6518.value.trim();
          _0x8d98c1 = setTimeout(function () {
            _0x2c51ea(_0x3034e5);
          }, 300);
        });
        _0x4d6518.addEventListener("keydown", function (_0x16a0cc) {
          if (_0x16a0cc.key === "Enter") {
            _0x16a0cc.preventDefault();
            if (_0x8d98c1) {
              clearTimeout(_0x8d98c1);
              _0x8d98c1 = null;
            }
            _0x2c51ea(_0x4d6518.value.trim());
          }
        });
        setTimeout(function () {
          try {
            _0x4d6518.focus();
            _0x4d6518.select();
          } catch (_0x58d5ac) {}
        }, 0);
      }
      const _0x1babfb = _0x407c5c.querySelector("#cbHeroRematchSearchBtn");
      if (_0x1babfb && _0x4d6518) {
        _0x1babfb.addEventListener("click", function (_0x419132) {
          _0x419132.preventDefault();
          _0x419132.stopPropagation();
          if (_0x8d98c1) {
            clearTimeout(_0x8d98c1);
            _0x8d98c1 = null;
          }
          _0x2c51ea(_0x4d6518.value.trim());
        });
      }
    }
    return _0x407c5c;
  }
  function _0x31fd50(_0x426313) {
    return (_0x426313 && Array.isArray(_0x426313.seasons) ? _0x426313.seasons : []).filter(function (_0x346dc7) {
      return _0x346dc7 && Number(_0x346dc7.season_number) > 0;
    });
  }
  async function _0x2c51ea(_0xeecc35) {
    const _0x4b6e7a = document.getElementById("cbHeroRematchPanel");
    if (!_0x4b6e7a || !_0x4b6e7a.classList.contains("open")) {
      return;
    }
    const _0x35e6f0 = _0x4b6e7a.querySelector("#cbHeroRematchList");
    if (!_0x35e6f0) {
      return;
    }
    const _0x53f5b0 = String(_0xeecc35 || "").trim();
    if (_0x53f5b0.length < 1) {
      var _0x220bc9 = "<div class=\"cb-hero-rematch-loading\">请输入关键词</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x35e6f0, _0x220bc9, "set", "I_CLOUD_BROWSER")) {
        _0x35e6f0.innerHTML = _0x220bc9;
      }
      return;
    }
    var _0x28d127 = "<div class=\"cb-hero-rematch-loading\">搜索中...</div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x35e6f0, _0x28d127, "set", "I_CLOUD_BROWSER")) {
      _0x35e6f0.innerHTML = _0x28d127;
    }
    let _0x1c0042 = [];
    try {
      const [_0x4ccce6, _0x2dd672] = await Promise.all([typeof _0x2336a7 === "function" ? _0x2336a7(_0x53f5b0, "movie", null, 5).catch(function () {
        return [];
      }) : Promise.resolve([]), typeof _0x2336a7 === "function" ? _0x2336a7(_0x53f5b0, "tv", null, 5).catch(function () {
        return [];
      }) : Promise.resolve([])]);
      (_0x4ccce6 || []).forEach(function (_0x57471a) {
        _0x57471a._type = "movie";
        _0x57471a._title = _0x57471a.title || _0x57471a.name;
        _0x57471a._date = _0x57471a.release_date;
      });
      (_0x2dd672 || []).forEach(function (_0x5841e8) {
        _0x5841e8._type = "tv";
        _0x5841e8._title = _0x5841e8.name || _0x5841e8.title;
        _0x5841e8._date = _0x5841e8.first_air_date;
      });
      _0x1c0042 = (_0x4ccce6 || []).concat(_0x2dd672 || []);
      _0x1c0042.sort(function (_0x550089, _0x3ae3de) {
        return (_0x3ae3de.popularity || 0) - (_0x550089.popularity || 0);
      });
    } catch (_0x642523) {
      console.warn("[CB-Hero 编辑] 搜索异常", _0x642523);
    }
    if (!_0x4b6e7a.classList.contains("open")) {
      return;
    }
    if (!_0x1c0042 || _0x1c0042.length === 0) {
      var _0x2b9055 = "<div class=\"cb-hero-rematch-loading\">未找到相关结果</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x35e6f0, _0x2b9055, "set", "I_CLOUD_BROWSER")) {
        _0x35e6f0.innerHTML = _0x2b9055;
      }
      return;
    }
    try {
      await Promise.all(_0x1c0042.map(function (_0xbcc08e) {
        if (!_0xbcc08e || _0xbcc08e._type !== "tv" || Array.isArray(_0xbcc08e.seasons) && _0xbcc08e.seasons.length) {
          return Promise.resolve();
        }
        if (typeof window.pwGetDetails !== "function") {
          return Promise.resolve();
        }
        return window.pwGetDetails(_0xbcc08e.id, "tv").then(function (_0x5d4e92) {
          if (!_0x5d4e92) {
            return;
          }
          _0xbcc08e.seasons = _0x5d4e92.seasons;
          _0xbcc08e.number_of_seasons = _0x5d4e92.number_of_seasons;
          if (_0x5d4e92.poster_path && !_0xbcc08e.poster_path) {
            _0xbcc08e.poster_path = _0x5d4e92.poster_path;
          }
        }).catch(function () {});
      }));
    } catch (_0x4d24ea) {}
    if (!_0x4b6e7a.classList.contains("open")) {
      return;
    }
    const _0x5115c0 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
    let _0x9fe678 = "";
    _0x1c0042.slice(0, 10).forEach(function (_0x3c5eb4, _0x26989b) {
      const _0x4f7d08 = _0x3c5eb4.poster_path ? _0x5115c0 + "/w92" + _0x3c5eb4.poster_path : "";
      const _0x2f679e = (_0x3c5eb4._date || "").substring(0, 4);
      const _0x40f8ac = _0x3c5eb4.vote_average ? _0x3c5eb4.vote_average.toFixed(1) : "";
      const _0x1b8d6f = _0x3c5eb4._type === "movie" ? "电影" : "剧集";
      const _0x5c010c = String(_0x3c5eb4._title || "").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      const _0x15b4dc = _0x4f7d08 ? "<img class=\"cb-hero-rematch-item-poster\" src=\"" + _0x4f7d08 + "\" alt=\"\" onerror=\"this.style.visibility='hidden'\">" : "<div class=\"cb-hero-rematch-item-poster\"></div>";
      const _0x5c5b77 = _0x3c5eb4._type === "tv" ? _0x31fd50(_0x3c5eb4) : [];
      const _0x145f92 = _0x5c5b77.length > 1;
      _0x9fe678 += "<div class=\"cb-hero-rematch-block\"><div class=\"cb-hero-rematch-item\" data-idx=\"" + _0x26989b + "\">" + _0x15b4dc + "<div class=\"cb-hero-rematch-item-info\"><div class=\"cb-hero-rematch-item-title\">" + (_0x5c010c || "(无标题)") + "</div><div class=\"cb-hero-rematch-item-meta\">" + (_0x2f679e || "未知年份") + (_0x40f8ac ? " · ⭐" + _0x40f8ac : "") + "</div></div><span class=\"cb-hero-rematch-item-type\">" + _0x1b8d6f + "</span>" + (_0x145f92 ? "<button type=\"button\" class=\"cb-hero-rematch-chevron\" data-idx=\"" + _0x26989b + "\" title=\"展开季列表\" aria-label=\"展开季列表\"><svg viewBox=\"0 0 24 24\"><polyline points=\"9 6 15 12 9 18\"></polyline></svg></button>" : "") + "</div>";
      if (_0x145f92) {
        _0x9fe678 += "<div class=\"cb-hero-rematch-seasons\" data-idx=\"" + _0x26989b + "\" hidden>";
        _0x5c5b77.forEach(function (_0x597db6) {
          const _0x5f298e = _0x597db6.poster_path ? _0x5115c0 + "/w92" + _0x597db6.poster_path : "";
          const _0x4342b2 = String(_0x597db6.name || "第" + _0x597db6.season_number + "季").replace(/</g, "&lt;").replace(/>/g, "&gt;");
          const _0x5ebb0e = _0x597db6.episode_count || 0;
          _0x9fe678 += "<button type=\"button\" class=\"cb-hero-rematch-season\" data-idx=\"" + _0x26989b + "\" data-sn=\"" + _0x597db6.season_number + "\">" + (_0x5f298e ? "<img class=\"cb-hero-rematch-season-poster\" src=\"" + _0x5f298e + "\" alt=\"\" onerror=\"this.style.visibility='hidden'\">" : "<div class=\"cb-hero-rematch-season-poster\"></div>") + "<div class=\"cb-hero-rematch-item-info\"><div class=\"cb-hero-rematch-item-title\">" + _0x4342b2 + "</div><div class=\"cb-hero-rematch-item-meta\">第" + _0x597db6.season_number + "季" + (_0x5ebb0e ? " · " + _0x5ebb0e + "集" : "") + "</div></div></button>";
        });
        _0x9fe678 += "</div>";
      }
      _0x9fe678 += "</div>";
    });
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x35e6f0, _0x9fe678, "set", "I_CLOUD_BROWSER")) {
      _0x35e6f0.innerHTML = _0x9fe678;
    }
    _0x35e6f0.querySelectorAll(".cb-hero-rematch-item").forEach(function (_0x14c371) {
      _0x14c371.addEventListener("click", function (_0xa96744) {
        if (_0xa96744.target.closest(".cb-hero-rematch-chevron")) {
          return;
        }
        _0xa96744.stopPropagation();
        const _0x5400db = parseInt(_0x14c371.getAttribute("data-idx"), 10);
        const _0x15bad8 = _0x1c0042[_0x5400db];
        if (!_0x15bad8) {
          return;
        }
        _0x2b65e5(_0x15bad8, null);
      });
    });
    _0x35e6f0.querySelectorAll(".cb-hero-rematch-chevron").forEach(function (_0x378199) {
      _0x378199.addEventListener("click", function (_0x1570e4) {
        _0x1570e4.preventDefault();
        _0x1570e4.stopPropagation();
        const _0x31d6f6 = _0x378199.getAttribute("data-idx");
        const _0x400491 = _0x35e6f0.querySelector(".cb-hero-rematch-seasons[data-idx=\"" + _0x31d6f6 + "\"]");
        if (!_0x400491) {
          return;
        }
        const _0x78808d = _0x400491.hasAttribute("hidden");
        _0x35e6f0.querySelectorAll(".cb-hero-rematch-seasons").forEach(function (_0x13d36d) {
          if (_0x13d36d !== _0x400491) {
            _0x13d36d.setAttribute("hidden", "");
          }
        });
        _0x35e6f0.querySelectorAll(".cb-hero-rematch-chevron.is-open").forEach(function (_0x3e5d7d) {
          if (_0x3e5d7d !== _0x378199) {
            _0x3e5d7d.classList.remove("is-open");
          }
        });
        if (_0x78808d) {
          _0x400491.removeAttribute("hidden");
        } else {
          _0x400491.setAttribute("hidden", "");
        }
        _0x378199.classList.toggle("is-open", _0x78808d);
      });
    });
    _0x35e6f0.querySelectorAll(".cb-hero-rematch-season").forEach(function (_0x5ae8f9) {
      _0x5ae8f9.addEventListener("click", function (_0xeabfc9) {
        _0xeabfc9.preventDefault();
        _0xeabfc9.stopPropagation();
        const _0x4d6f67 = parseInt(_0x5ae8f9.getAttribute("data-idx"), 10);
        const _0x2b9fb2 = parseInt(_0x5ae8f9.getAttribute("data-sn"), 10);
        const _0x3b015e = _0x1c0042[_0x4d6f67];
        if (!_0x3b015e) {
          return;
        }
        const _0x1dcb4f = _0x31fd50(_0x3b015e).find(function (_0x1a5d43) {
          return Number(_0x1a5d43.season_number) === _0x2b9fb2;
        });
        _0x2b65e5(_0x3b015e, _0x1dcb4f || {
          season_number: _0x2b9fb2
        });
      });
    });
  }
  const _0x1a7dec = new Map();
  async function _0x4be649(_0x191da4, _0x38b9a1) {
    try {
      if (!_0x191da4) {
        return "";
      }
      _0x38b9a1 = _0x38b9a1 === "tv" ? "tv" : "movie";
      const _0x30d192 = _0x38b9a1 + ":" + String(_0x191da4);
      if (_0x1a7dec.has(_0x30d192)) {
        return _0x1a7dec.get(_0x30d192);
      }
      const _0x4794c3 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key || "";
      if (!_0x4794c3) {
        return "";
      }
      const _0x24ceb2 = window.TMDB_CONFIG || {};
      const _0x1eb2c5 = _0x24ceb2.proxy && _0x24ceb2.proxy.api || "https://tmdb.myvideoplayer.icu/api/3";
      const _0x51c0e9 = _0x24ceb2.proxy && _0x24ceb2.proxy.img || "https://img.myvideoplayer.icu/image/t/p";
      const _0x79c08d = _0x1eb2c5 + "/" + _0x38b9a1 + "/" + encodeURIComponent(_0x191da4) + "/images?api_key=" + encodeURIComponent(_0x4794c3) + "&include_image_language=zh,en,null";
      if (typeof window.tmdbSmartFetchWithTimeout !== "function") {
        _0x1a7dec.set(_0x30d192, "");
        return "";
      }
      const _0xa6fcc6 = await window.tmdbSmartFetchWithTimeout(_0x79c08d, {}, 20000);
      if (!_0xa6fcc6 || !_0xa6fcc6.ok) {
        _0x1a7dec.set(_0x30d192, "");
        return "";
      }
      const _0x39a2ad = await _0xa6fcc6.json();
      const _0x2df008 = _0x39a2ad && _0x39a2ad.logos || [];
      if (!_0x2df008.length) {
        _0x1a7dec.set(_0x30d192, "");
        return "";
      }
      const _0xcbe07b = _0x2df008.find(function (_0x10f319) {
        return _0x10f319 && _0x10f319.iso_639_1 === "zh";
      }) || _0x2df008.find(function (_0x3807e5) {
        return _0x3807e5 && _0x3807e5.iso_639_1 === "en";
      }) || _0x2df008[0];
      const _0x3e0044 = _0xcbe07b && _0xcbe07b.file_path ? _0x51c0e9 + "/w500" + _0xcbe07b.file_path : "";
      _0x1a7dec.set(_0x30d192, _0x3e0044);
      return _0x3e0044;
    } catch (_0x19b4c4) {
      return "";
    }
  }
  async function _0x2b65e5(_0x2acbe8, _0xe7dbf8) {
    const _0x19ef72 = window.cbCurrentHero;
    if (!_0x19ef72) {
      _0x38fc4e();
      return;
    }
    const _0x49f297 = window.PW_IMG || "https://img.myvideoplayer.icu/image/t/p";
    const _0x5d6bc8 = _0x2acbe8._type === "tv" ? "tv" : "movie";
    const _0x52b100 = _0xe7dbf8 && Number(_0xe7dbf8.season_number);
    const _0x55fff9 = _0x5d6bc8 === "tv" && Number.isFinite(_0x52b100) && _0x52b100 > 0;
    const _0x4b6c3a = document.getElementById("cbHeroRematchList");
    if (_0x4b6c3a) {
      var _0x3aded9 = "<div class=\"cb-hero-rematch-loading\">应用中...</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4b6c3a, _0x3aded9, "set", "I_CLOUD_BROWSER")) {
        _0x4b6c3a.innerHTML = _0x3aded9;
      }
    }
    let _0xf8e996 = "";
    let _0x4bce2a = null;
    try {
      const _0x33cdca = [];
      _0x33cdca.push(_0x4be649(_0x2acbe8.id, _0x5d6bc8).catch(function () {
        return "";
      }));
      _0x33cdca.push(typeof window.pwGetDetails === "function" ? window.pwGetDetails(_0x2acbe8.id, _0x5d6bc8).catch(function () {
        return null;
      }) : Promise.resolve(null));
      const _0x3ab86c = await Promise.all(_0x33cdca);
      _0xf8e996 = _0x3ab86c[0] || "";
      _0x4bce2a = _0x3ab86c[1] || null;
    } catch (_0x2c7bbc) {
      console.warn("[CB-Hero 编辑] apply fetch failed", _0x2c7bbc);
    }
    if (!_0x4bce2a || Number(_0x4bce2a.id) !== Number(_0x2acbe8.id)) {
      if (_0x4b6c3a) {
        _0x4b6c3a.textContent = "TMDB 详情校验失败，请稍后重试";
      }
      if (window._showToast) {
        window._showToast("TMDB 详情校验失败，未应用修改", "❌");
      }
      return;
    }
    const _0x4ca22e = _0x4bce2a.poster_path || null;
    const _0x30a602 = _0x4bce2a.backdrop_path || null;
    const _0x48da58 = _0x4ca22e ? _0x49f297 + "/w780" + _0x4ca22e : null;
    const _0x56cbf8 = _0x30a602 ? _0x49f297 + "/w1280" + _0x30a602 : null;
    const _0x5b172d = _0x4bce2a.title || _0x4bce2a.name || _0x2acbe8._title || _0x19ef72.title;
    const _0x244f54 = String(_0x4bce2a.release_date || _0x4bce2a.first_air_date || "").substring(0, 4) || _0x19ef72.year;
    const _0x3e331f = _0x4bce2a.vote_average != null ? Number(_0x4bce2a.vote_average).toFixed(1) : _0x19ef72.rating;
    const _0x12e1c6 = _0x4bce2a.overview || "";
    const _0x1c7edd = _0x4bce2a.genres ? _0x4bce2a.genres.map(function (_0x4a0d84) {
      return _0x4a0d84.name;
    }).join(" / ") : "";
    const _0x1d62a7 = _0x4bce2a.runtime || _0x4bce2a.episode_run_time && _0x4bce2a.episode_run_time[0] || 0;
    const _0x2b4ef4 = _0x19ef72.type === "tv" ? "tv" : "movie";
    const _0x5edcfa = _0x2b4ef4 !== _0x5d6bc8 || Number(_0x19ef72.id) !== Number(_0x2acbe8.id);
    let _0x3e7f70 = null;
    let _0x2f8044 = [];
    let _0x1df368 = null;
    if (_0x5d6bc8 === "tv" && (_0x5edcfa || _0x55fff9)) {
      let _0x59f5a2 = _0x19ef72.episodeSpec || null;
      if (!_0x59f5a2 && _0x19ef72.season != null && _0x19ef72.episode != null) {
        _0x59f5a2 = _0x354d3e(_0x19ef72.season, _0x19ef72.episode);
      }
      if (_0x55fff9 && _0x19ef72.episode != null) {
        _0x1df368 = _0x354d3e(_0x52b100, _0x19ef72.episode);
        if (_0x1df368) {
          _0x59f5a2 = _0x1df368;
        }
      }
      if (_0x59f5a2) {
        _0x3e7f70 = {
          id: Number(_0x2acbe8.id),
          type: "tv",
          tvdbId: _0x4bce2a.tvdb_id || _0x4bce2a.external_ids && _0x4bce2a.external_ids.tvdb_id || null
        };
        try {
          await _0x91803c(_0x3e7f70, {
            episodeSpec: _0x59f5a2
          }, _0x49f297);
        } catch (_0x3879b7) {
          _0x3e7f70.episodeMappingStatus = "lookup_failed";
        }
        if (_0x55fff9 && _0xe7dbf8 && _0xe7dbf8.poster_path && !_0x3e7f70.seasonPoster) {
          _0x3e7f70.seasonPoster = _0x49f297 + "/w500" + _0xe7dbf8.poster_path;
        }
        if (_0x3e7f70.episodeStill || _0x3e7f70.episodeName || _0x3e7f70.episodeOverview) {
          _0x2f8044 = [{
            path: _0x19ef72.path,
            sourceKey: _0x19ef72._tmdbSourceKey || "",
            episodeMetadata: {
              episodeStill: _0x3e7f70.episodeStill || "",
              episodeName: _0x3e7f70.episodeName || "",
              episodeOverview: _0x3e7f70.episodeOverview || ""
            }
          }];
        }
      } else if (_0x55fff9 && _0xe7dbf8 && _0xe7dbf8.poster_path) {
        _0x3e7f70 = {
          seasonPoster: _0x49f297 + "/w500" + _0xe7dbf8.poster_path
        };
      }
    }
    try {
      await _0x4f86b2({
        videos: [_0x19ef72],
        cloudType: _0x99b214,
        type: _0x5d6bc8,
        tmdbId: _0x2acbe8.id,
        title: _0x5b172d,
        year: _0x244f54,
        overview: _0x12e1c6,
        genres: _0x1c7edd,
        rating: _0x3e331f,
        runtime: _0x1d62a7,
        poster: _0x48da58 || "",
        backdrop: _0x56cbf8 || "",
        episodeMetadata: _0x2f8044,
        episodeSpecs: _0x1df368 ? [{
          path: _0x19ef72.path,
          sourceKey: _0x19ef72._tmdbSourceKey || "",
          episodeSpec: _0x1df368
        }] : undefined,
        provenance: "cloud-browser-manual-hero-v2"
      });
    } catch (_0x347851) {
      console.warn("[CB-Hero 编辑] 规范事务提交失败:", _0x347851 && _0x347851.message);
      if (_0x4b6c3a) {
        _0x4b6c3a.textContent = "保存失败，请重试";
      }
      if (window._showToast) {
        window._showToast("保存失败，未应用任何修改", "❌");
      }
      return;
    }
    _0x19ef72.id = _0x2acbe8.id;
    _0x19ef72.type = _0x5d6bc8;
    _0x19ef72.title = _0x5b172d;
    _0x19ef72.year = _0x244f54;
    _0x19ef72.poster = _0x48da58 || _0x19ef72.poster;
    _0x19ef72.backdrop = _0x56cbf8 || _0x19ef72.backdrop;
    _0x19ef72.seriesPoster = _0x5d6bc8 === "tv" ? _0x48da58 || _0x19ef72.seriesPoster : null;
    _0x19ef72.logo = _0xf8e996 || "";
    _0x19ef72.rating = _0x3e331f || _0x19ef72.rating;
    _0x19ef72.desc = _0x12e1c6 || _0x19ef72.desc;
    _0x19ef72.genre = _0x1c7edd || _0x19ef72.genre;
    if (_0x1d62a7) {
      const _0x327f23 = Math.floor(_0x1d62a7 / 60);
      const _0x565cee = _0x1d62a7 % 60;
      _0x19ef72.duration = _0x327f23 > 0 ? _0x327f23 + "h " + _0x565cee + "m" : _0x565cee + "m";
      _0x19ef72.durationStr = _0x327f23 + ":" + String(_0x565cee).padStart(2, "0") + ":00";
    }
    _0x19ef72.matchMode = "manual";
    if (_0x5d6bc8 === "movie") {
      _0x19ef72.season = null;
      _0x19ef72.episode = null;
      _0x19ef72.episodeEnd = null;
      _0x19ef72.episodeNumbers = [];
      _0x19ef72.episodeSpec = null;
      _0x19ef72.episodeOrderMode = "";
      _0x19ef72.episodeMappingStatus = "";
      _0x19ef72.episodeMappingLockedByUser = false;
      _0x19ef72._episodeMappingExplicit = false;
      _0x19ef72.episodeStill = null;
      _0x19ef72.episodeName = "";
      _0x19ef72.episodeOverview = "";
      _0x19ef72.episodeItems = [];
      _0x19ef72.seasonPoster = null;
      delete _0x19ef72._cbEpUnresolved;
    } else if (_0x5edcfa || _0x55fff9) {
      _0x19ef72.episodeStill = _0x3e7f70 && _0x3e7f70.episodeStill || _0x19ef72.episodeStill || null;
      _0x19ef72.episodeName = _0x3e7f70 && _0x3e7f70.episodeName || _0x19ef72.episodeName || "";
      _0x19ef72.episodeOverview = _0x3e7f70 && _0x3e7f70.episodeOverview || _0x19ef72.episodeOverview || "";
      _0x19ef72.episodeItems = _0x3e7f70 && Array.isArray(_0x3e7f70.episodeItems) ? _0x3e7f70.episodeItems.slice() : _0x19ef72.episodeItems || [];
      _0x19ef72.seasonPoster = _0x3e7f70 && _0x3e7f70.seasonPoster || (_0x55fff9 && _0xe7dbf8 && _0xe7dbf8.poster_path ? _0x49f297 + "/w500" + _0xe7dbf8.poster_path : _0x19ef72.seasonPoster);
      if (_0x1df368) {
        _0x19ef72.episodeSpec = _0x1df368;
        _0x19ef72.season = _0x52b100;
        _0x19ef72.episodeOrderMode = "aired";
        _0x19ef72.episodeMappingLockedByUser = true;
        _0x19ef72._episodeMappingExplicit = true;
      }
      _0x19ef72.episodeMappingStatus = _0x3e7f70 && _0x3e7f70.episodeMappingStatus || (_0x19ef72.episodeSpec ? "review_required" : "not_detected");
      if (_0x3e7f70 && _0x3e7f70.season != null) {
        _0x19ef72.season = _0x3e7f70.season;
      }
      if (_0x3e7f70 && _0x3e7f70.episode != null) {
        _0x19ef72.episode = _0x3e7f70.episode;
      }
      if (_0x55fff9) {
        _0x19ef72.season = _0x52b100;
      }
      if (_0x19ef72.episodeMappingStatus === "mapped") {
        delete _0x19ef72._cbEpUnresolved;
      } else {
        _0x19ef72._cbEpUnresolved = true;
      }
    }
    if (_0x5d6bc8 === "tv" && _0x19ef72.episodeStill) {
      _0x19ef72.poster = _0x19ef72.episodeStill;
    }
    _0x3f8796(_0x19ef72, "manual_hero_tmdb_selection");
    _0x19ef72.tmdbLoaded = true;
    try {
      if (_0x19ef72.path) {
        const _0x24c64d = {
          id: _0x2acbe8.id,
          type: _0x5d6bc8,
          title: _0x5b172d,
          year: _0x244f54,
          poster: _0x48da58,
          backdrop: _0x56cbf8,
          seriesPoster: _0x5d6bc8 === "tv" ? _0x48da58 : null,
          logo: _0xf8e996 || "",
          season: _0x19ef72.season ?? null,
          episode: _0x19ef72.episode ?? null,
          episodeEnd: _0x19ef72.episodeEnd ?? null,
          episodeSpec: _0x19ef72.episodeSpec || null,
          episodeOrderMode: _0x19ef72.episodeOrderMode || "",
          episodeMappingStatus: _0x19ef72.episodeMappingStatus || "",
          episodeMappingLockedByUser: _0x19ef72.episodeMappingLockedByUser === true,
          _episodeMappingExplicit: _0x19ef72._episodeMappingExplicit === true,
          episodeStill: _0x19ef72.episodeStill || null,
          episodeName: _0x19ef72.episodeName || "",
          episodeOverview: _0x19ef72.episodeOverview || "",
          seasonPoster: _0x19ef72.seasonPoster || null,
          matchMode: "manual",
          userPinned: true,
          overview: _0x12e1c6,
          rating: _0x3e331f || "--",
          genres: _0x1c7edd,
          runtime: _0x1d62a7
        };
        _0x43d073(_0x19ef72, _0x24c64d, "manual_hero_tmdb_selection");
      }
    } catch (_0x101d83) {}
    try {
      _0x11e623(_0x19ef72);
    } catch (_0x58225f) {}
    try {
      _0x128cf8(_0x19ef72);
    } catch (_0x1e9748) {}
    _0x38fc4e();
    if (window._showToast) {
      window._showToast("已应用:" + (_0x5b172d || ""), "✅");
    }
  }
  function _0x40bf52() {
    const _0x3f2de8 = document.getElementById("cbHeroRematchBtn");
    const _0x57db8f = document.getElementById("cbHeroRematchPanel");
    if (!_0x3f2de8 || !_0x57db8f) {
      return;
    }
    const _0x13f50d = _0x3f2de8.getBoundingClientRect();
    const _0x14991b = 360;
    let _0x3201c5 = _0x13f50d.left;
    if (_0x3201c5 + _0x14991b > window.innerWidth - 16) {
      _0x3201c5 = Math.max(16, window.innerWidth - _0x14991b - 16);
    }
    if (_0x3201c5 < 16) {
      _0x3201c5 = 16;
    }
    const _0x39478c = 420;
    let _0x13544e = _0x13f50d.bottom + 10;
    if (_0x13544e + _0x39478c > window.innerHeight - 16) {
      const _0x4f0c74 = _0x13f50d.top - _0x39478c - 10;
      if (_0x4f0c74 >= 16) {
        _0x13544e = _0x4f0c74;
      }
    }
    _0x57db8f.style.left = _0x3201c5 + "px";
    _0x57db8f.style.top = _0x13544e + "px";
    _0x57db8f.style.right = "auto";
  }
  window.cbHeroRematchToggle = function () {
    const _0x2c1dad = document.getElementById("cbHeroRematchPanel");
    if (!_0x2c1dad) {
      return;
    }
    const _0x561db7 = window.cbCurrentHero;
    if (!_0x561db7) {
      if (window._showToast) {
        window._showToast("请先选择一个视频", "ℹ️");
      }
      return;
    }
    if (_0x2c1dad.classList.contains("open")) {
      _0x38fc4e();
      return;
    }
    if (_0x2c1dad.parentElement !== document.body) {
      document.body.appendChild(_0x2c1dad);
    }
    _0x2e82bf();
    const _0x2f77df = _0x2c1dad.querySelector("#cbHeroRematchInput");
    if (_0x2f77df) {
      let _0x5d82c0 = "";
      try {
        if (_0x561db7 && _0x561db7.name && typeof window.pwParse === "function") {
          const _0x2835e2 = window.pwParse(_0x561db7.name);
          _0x5d82c0 = String(_0x2835e2 && (_0x2835e2.title || _0x2835e2.titleEn) || "").trim();
        }
      } catch (_0x3452db) {}
      if (!_0x5d82c0) {
        _0x5d82c0 = _0x561db7 && (_0x561db7.title || _0x561db7.name) || "";
      }
      _0x2f77df.value = _0x5d82c0;
    }
    _0x2c1dad.classList.add("open");
    _0x40bf52();
    const _0x34a9e0 = _0x2f77df ? _0x2f77df.value.trim() : _0x561db7.title || _0x561db7.name || "";
    _0x2c51ea(_0x34a9e0);
    setTimeout(function () {
      try {
        if (_0x2f77df) {
          _0x2f77df.focus();
          _0x2f77df.select();
        }
      } catch (_0x28f637) {}
    }, 0);
    _0x2912bf = function (_0x582ffd) {
      if (!_0x2c1dad.classList.contains("open")) {
        return;
      }
      const _0x38e7a7 = document.getElementById("cbHeroRematchBtn");
      if (_0x2c1dad.contains(_0x582ffd.target)) {
        return;
      }
      if (_0x38e7a7 && _0x38e7a7.contains(_0x582ffd.target)) {
        return;
      }
      _0x38fc4e();
    };
    setTimeout(function () {
      if (_0x2912bf) {
        document.addEventListener("click", _0x2912bf, true);
      }
    }, 0);
    _0x38a9eb = function (_0x34f70f) {
      if (_0x34f70f.key === "Escape") {
        _0x38fc4e();
      }
    };
    document.addEventListener("keydown", _0x38a9eb);
  };
  function _0x14cadb(_0x446c8b) {
    const _0x138525 = document.getElementById("cbDirectoryPath");
    const _0x117076 = document.getElementById("cbBackBtn");
    if (_0x117076) {
      _0x117076.style.display = _0xe7cbbb.length > 1 ? "flex" : "none";
    }
    if (!_0x138525) {
      return;
    }
    if (_0x99b214 === "dlna") {
      const _0x314283 = String(_0x446c8b || "").split(/[\/\\]/).filter(Boolean);
      if (_0x314283.length === 0) {
        _0x138525.textContent = "📁 根目录";
      } else {
        _0x138525.textContent = "📁 " + _0x314283[_0x314283.length - 1];
      }
      return;
    }
    let _0x220700 = Array.isArray(_0xe7cbbb) && _0xe7cbbb.length > 1 ? _0xe7cbbb.slice(0) : typeof _0x55ffb2 === "function" ? _0x55ffb2(_0x446c8b, _0x99b214) || [_0x446c8b] : [_0x446c8b];
    if (!_0x220700 || !_0x220700.length) {
      _0x220700 = [_0x446c8b || "/"];
    }
    if (_0x220700[_0x220700.length - 1] !== _0x446c8b) {
      _0x220700.push(_0x446c8b);
    }
    function _0x5c66ec(_0x356146, _0x4a193f, _0x3e5d16) {
      const _0x1ee6e1 = String(_0x356146 || "");
      if (_0x4a193f === 0) {
        if (_0x99b214 === "smb") {
          const _0x4456c1 = _0x1ee6e1.split(/[\/\\]/).filter(Boolean);
          if (_0x4456c1.length) {
            return _0x4456c1[0];
          } else {
            return "根目录";
          }
        }
        return "根目录";
      }
      const _0x1210fd = _0x1ee6e1.split(/[\/\\]/).filter(Boolean);
      if (_0x1210fd.length) {
        return _0x1210fd[_0x1210fd.length - 1];
      } else {
        return "/";
      }
    }
    const _0xa9a69 = function (_0x4f51a8) {
      return String(_0x4f51a8 || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    };
    const _0x583cd2 = [];
    _0x583cd2.push("<span class=\"cb-bc-icon\" style=\"margin-right:4px;flex-shrink:0;\">📁</span>");
    const _0x5b42e2 = [];
    for (let _0x14fd7a = 0; _0x14fd7a < _0x220700.length; _0x14fd7a++) {
      const _0x49e72d = _0x14fd7a === _0x220700.length - 1;
      const _0x5af14e = _0x5c66ec(_0x220700[_0x14fd7a], _0x14fd7a, _0x220700.length);
      _0x583cd2.push("<span class=\"cb-bc-chip" + (_0x49e72d ? " cb-bc-current" : "") + "\" data-bc-idx=\"" + _0x14fd7a + "\" title=\"" + _0xa9a69(_0x220700[_0x14fd7a]) + "\">" + _0xa9a69(_0x5af14e) + "</span>");
      if (!_0x49e72d) {
        _0x583cd2.push("<span class=\"cb-bc-sep\">›</span>");
      }
      _0x5b42e2.push({
        idx: _0x14fd7a,
        label: _0x5af14e,
        title: _0x220700[_0x14fd7a] || "",
        isCurrent: _0x49e72d
      });
    }
    const _0x5a2645 = _0x583cd2.join("");
    if (!window.PolarisSolid || !window.PolarisSolid.routeBreadcrumbHeader || !window.PolarisSolid.routeBreadcrumbHeader(_0x138525, _0x5b42e2)) {
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x138525, _0x5a2645, "set", "I_CLOUD_BROWSER")) {
        _0x138525.innerHTML = _0x5a2645;
      }
    }
    _0x138525.querySelectorAll(".cb-bc-chip:not(.cb-bc-current)").forEach(function (_0x4dcc51) {
      _0x4dcc51.addEventListener("click", function (_0x47876e) {
        _0x47876e.preventDefault();
        _0x47876e.stopPropagation();
        const _0x298468 = parseInt(_0x4dcc51.getAttribute("data-bc-idx"), 10);
        if (isNaN(_0x298468) || _0x298468 < 0 || _0x298468 >= _0x220700.length) {
          return;
        }
        const _0xea25f3 = _0x220700[_0x298468];
        const _0x50216a = _0x220700.slice(0, _0x298468 + 1);
        if (typeof _0xa02f33 === "function") {
          _0xa02f33({
            cloudType: _0x99b214,
            path: _0xea25f3,
            historyOverride: _0x50216a,
            replaceHistory: true
          });
        }
      });
    });
  }
  function _0x74e926() {
    const _0x26ac9a = document.getElementById("cbFilesGrid");
    if (_0x26ac9a) {
      var _0x1f1a24 = "<div style=\"grid-column: 1/-1; text-align: center; padding: 80px 20px; color: rgba(255,255,255,0.5);\">加载中...</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x26ac9a, _0x1f1a24, "set", "I_CLOUD_BROWSER")) {
        _0x26ac9a.innerHTML = _0x1f1a24;
      }
    }
  }
  function _0x5950b5(_0x16011a) {
    const _0x159805 = document.getElementById("cbFilesGrid");
    if (_0x159805) {
      var _0x1d04be = "<div style=\"grid-column: 1/-1; text-align: center; padding: 80px 20px; color: rgba(255,69,58,0.8);\">加载失败: " + _0x16011a + "</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x159805, _0x1d04be, "set", "I_CLOUD_BROWSER")) {
        _0x159805.innerHTML = _0x1d04be;
      }
    }
  }
  function _0x3009af() {
    const _0x582215 = document.getElementById("cbFilesGrid");
    if (_0x582215) {
      const _0x1fd4da = "\n          <div style=\"grid-column: 1/-1; text-align: center; padding: 80px 20px;\">\n            <div style=\"color: rgba(255,255,255,0.6); font-size: 16px; margin-bottom: 12px;\">未连接云盘</div>\n            <div style=\"color: rgba(255,255,255,0.35); font-size: 14px;\">请先在设置中配置云盘连接</div>\n            <button id=\"cbGoToSettings\" style=\"margin-top: 20px; padding: 11px 28px; min-height: 50px; background: #f2f2f2; border: none; border-radius: 9999px; color: #000; font-size: clamp(16px, 0.95vw, 20px); font-weight: 700; cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,0.28), 0 1px 3px rgba(0,0,0,0.16);\">前往登陆</button>\n          </div>\n        ";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x582215, _0x1fd4da, "set", "I_CLOUD_BROWSER")) {
        _0x582215.innerHTML = _0x1fd4da;
      }
      const _0x5797cc = document.getElementById("cbGoToSettings");
      if (_0x5797cc) {
        _0x5797cc.addEventListener("click", _0x50fa07);
      }
    }
    const _0x3e006a = document.getElementById("cbHeroBg");
    if (_0x3e006a) {
      _0x3e006a.style.backgroundImage = "none";
      _0x3e006a.style.backgroundColor = "#000";
      var _0x229fae = document.getElementById("cbHeroImgA");
      var _0x461b66 = document.getElementById("cbHeroImgB");
      if (_0x229fae) {
        _0x229fae.classList.remove("is-active");
        _0x229fae.removeAttribute("src");
      }
      if (_0x461b66) {
        _0x461b66.classList.remove("is-active");
        _0x461b66.removeAttribute("src");
      }
    }
    const _0x9afe1f = document.getElementById("cbHeroTitle");
    const _0x57265f = document.getElementById("cbHeroYear");
    const _0xe4cd25 = document.getElementById("cbHeroGenre");
    const _0x1d0a6d = document.getElementById("cbHeroDuration");
    const _0x23e811 = document.getElementById("cbHeroSize");
    const _0x2443f6 = document.getElementById("cbHeroRating");
    const _0x2dda16 = document.getElementById("cbHeroDesc");
    const _0xc56954 = document.getElementById("cbHeroBadges");
    if (_0x9afe1f) {
      _0x9afe1f.textContent = "";
    }
    if (_0x57265f) {
      _0x57265f.textContent = "";
    }
    if (_0xe4cd25) {
      _0xe4cd25.textContent = "";
    }
    if (_0x1d0a6d) {
      _0x1d0a6d.textContent = "";
    }
    if (_0x23e811) {
      _0x23e811.textContent = "";
    }
    if (_0x2443f6) {
      _0x2443f6.textContent = "--";
    }
    if (_0x2dda16) {
      _0x2dda16.textContent = "";
    }
    if (_0xc56954) {
      if (!window.PolarisSolid || !window.PolarisSolid.routeCbHeroBadgesClear || !window.PolarisSolid.routeCbHeroBadgesClear(_0xc56954)) {
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xc56954, "", "set", "I_CLOUD_BROWSER")) {
          _0xc56954.innerHTML = "";
        }
      }
    }
    window.cbCurrentHero = null;
    _0x4e3a6f();
  }
  var _0x2f486f = null;
  var _0x421933 = null;
  var _0x41c109 = 0;
  var _0x285717 = false;
  function _0x3c5613(_0x3674e3, _0x1d818b) {
    var _0x433400 = String(_0x3674e3 || "");
    if (!_0x433400) {
      return _0x433400;
    }
    return _0x433400.replace(/\/(original|w1920|w1280|w780|w500|w342|w300|w185)(\/)/, "/" + _0x1d818b + "$2");
  }
  var _0x2fc1ef = null;
  function _0x1d8c35(_0x545ecd) {
    try {
      if (!_0x545ecd) {
        return _0x545ecd;
      }
      if (!document.body || !document.body.classList.contains("cb-noblur")) {
        return _0x545ecd;
      }
      return _0x3c5613(String(_0x545ecd), "original");
    } catch (_0x37b4ff) {
      return _0x545ecd;
    }
  }
  function _0x144e6d(_0x3115e7, _0x987c88) {
    try {
      _0x2fc1ef = {
        url: _0x3115e7,
        blurUrl: _0x987c88
      };
      var _0x2ce0ed = _0x1d8c35(_0x3115e7);
      var _0x35675c = document.getElementById("cbOverlay");
      if (_0x35675c) {
        _0x35675c.style.setProperty("--cb-hero-bg", _0x2ce0ed ? "url('" + String(_0x2ce0ed).replace(/'/g, "\\'") + "')" : "none");
      }
      var _0x1fe526 = document.getElementById("cbHeroBlurBg");
      var _0x1447c8 = _0x987c88 || _0x3115e7;
      if (_0x1fe526) {
        _0x1fe526.style.backgroundImage = _0x1447c8 ? "url('" + String(_0x1447c8).replace(/'/g, "\\'") + "')" : "none";
      }
    } catch (_0x5af89f) {}
  }
  function _0x37be55() {
    try {
      if (_0x2fc1ef) {
        _0x144e6d(_0x2fc1ef.url, _0x2fc1ef.blurUrl);
      }
    } catch (_0x3380cd) {}
  }
  function _0x38f81a() {
    try {
      var _0x1f402a = document.querySelector("#pwCloudBrowserPage .cb-hero-info");
      if (!_0x1f402a) {
        return;
      }
      if (!_0x38f81a._armed) {
        _0x38f81a._armed = true;
        return;
      }
      _0x1f402a.classList.remove("pw-hero-copy-cycle");
      _0x1f402a.offsetWidth;
      _0x1f402a.classList.add("pw-hero-copy-cycle");
      if (_0x38f81a._t) {
        clearTimeout(_0x38f81a._t);
      }
      _0x38f81a._t = setTimeout(function () {
        try {
          _0x1f402a.classList.remove("pw-hero-copy-cycle");
        } catch (_0x2a08fb) {}
      }, 1150);
    } catch (_0x3c5cdc) {}
  }
  function _0x4a4b48() {
    try {
      var _0x25411b = document.getElementById("cbHeroImgA");
      var _0x282d48 = document.getElementById("cbHeroImgB");
      var _0x25f79a = document.getElementById("cbHeroBg");
      var _0x52c152 = _0x5c0d89;
      var _0x263e6d = window.cbCurrentHero;
      function _0x1b9e9c(_0x47d191) {
        if (!_0x47d191) {
          return false;
        }
        if (_0x25f79a) {
          _0x25f79a.style.backgroundImage = "";
        }
        var _0x2c6890 = _0x25411b && _0x25411b.classList.contains("is-active") ? _0x25411b : _0x282d48 && _0x282d48.classList.contains("is-active") ? _0x282d48 : _0x25411b;
        if (_0x2c6890) {
          _0x2c6890.src = _0x47d191;
          _0x2c6890.classList.add("is-active");
        }
        _0x144e6d(_0x3c5613(_0x47d191, "w780"), _0x3c5613(_0x47d191, "w300"));
        return true;
      }
      function _0x517083(_0x104e97) {
        if (!Array.isArray(_0x104e97) || !_0x104e97.length) {
          return "";
        }
        var _0x287355 = _0x104e97[0] || {};
        return _0x287355.backdrop || _0x287355.poster || "";
      }
      if (_0x2f486f && _0x2f486f.length) {
        if (_0x1b9e9c(_0x517083(_0x2f486f))) {
          return;
        }
      }
      if (typeof window.pwGetTmdbHeroData === "function") {
        window.pwGetTmdbHeroData().then(function (_0x499860) {
          if (_0x5c0d89 !== _0x52c152 || window.cbCurrentHero !== _0x263e6d) {
            return;
          }
          if (!_0x2f486f || !_0x2f486f.length) {
            _0x2f486f = _0x499860;
          }
          _0x1b9e9c(_0x517083(_0x499860));
        }).catch(function () {});
      }
    } catch (_0x5d6af6) {}
  }
  function _0x2baa5d(_0x47f30f) {
    if (!_0x47f30f) {
      return;
    }
    var _0xf26ae5 = _0x47f30f.backdrop || _0x47f30f.poster || "";
    var _0x4ec302 = document.getElementById("cbHeroBg");
    var _0x32e589 = document.getElementById("cbHeroImgA");
    var _0x1c241a = document.getElementById("cbHeroImgB");
    if (_0x4ec302) {
      _0x4ec302.style.backgroundImage = "";
      _0x4ec302.style.backgroundColor = "";
    }
    var _0x4765bc = false;
    if (_0xf26ae5 && _0x32e589 && _0x1c241a) {
      var _0x32801e = _0x32e589.classList.contains("is-active") ? _0x1c241a : _0x32e589;
      var _0x51a81e = _0x32801e === _0x32e589 ? _0x1c241a : _0x32e589;
      _0x4765bc = _0x51a81e.classList.contains("is-active") && _0x51a81e.getAttribute("src") === _0xf26ae5;
      if (!_0x4765bc) {
        _0x32801e.src = _0xf26ae5;
        function _0x12b85c() {
          if (!_0x285717) {
            return;
          }
          _0x32801e.classList.add("is-active");
          _0x51a81e.classList.remove("is-active");
        }
        if (_0x32801e.decode) {
          _0x32801e.decode().then(_0x12b85c).catch(_0x12b85c);
        } else {
          _0x32801e.onload = function () {
            _0x32801e.onload = null;
            _0x12b85c();
          };
        }
      }
    }
    _0x144e6d(_0x3c5613(_0xf26ae5, "w780"), _0x3c5613(_0xf26ae5, "w300"));
    if (!_0x4765bc) {
      _0x38f81a();
    }
    function _0x404074(_0x4c4a84, _0x14d677) {
      var _0x4b416f = document.getElementById(_0x4c4a84);
      if (_0x4b416f) {
        _0x4b416f.textContent = _0x14d677 == null ? "" : _0x14d677;
      }
    }
    _0x404074("cbHeroTitle", _0x47f30f.title);
    _0x404074("cbHeroYear", _0x47f30f.year);
    _0x404074("cbHeroGenre", _0x47f30f.genres && _0x47f30f.genres.length ? _0x47f30f.genres.slice(0, 3).join(" / ") : "");
    _0x404074("cbHeroDuration", "");
    _0x404074("cbHeroSize", "");
    _0x404074("cbHeroRating", _0x47f30f.rating || "--");
    _0x404074("cbHeroDesc", _0x47f30f.overview || "暂无简介");
    try {
      var _0x7d475a = document.getElementById("cbHeroLogo");
      if (_0x7d475a) {
        if (_0x47f30f.logo) {
          _0x7d475a.src = _0x47f30f.logo;
          _0x7d475a.classList.add("active");
          _0x7d475a.style.display = "";
        } else {
          _0x7d475a.classList.remove("active");
          _0x7d475a.style.display = "none";
          _0x7d475a.removeAttribute("src");
        }
      }
    } catch (_0x518655) {}
    try {
      var _0x7268d = document.getElementById("cbHeroBadges");
      if (_0x7268d && (!window.PolarisSolid || !window.PolarisSolid.routeCbHeroBadgesClear || !window.PolarisSolid.routeCbHeroBadgesClear(_0x7268d))) {
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x7268d, "", "set", "I_CLOUD_BROWSER")) {
          _0x7268d.innerHTML = "";
        }
      }
    } catch (_0x399ed2) {}
  }
  function _0x3100ac() {
    _0x285717 = false;
    if (_0x421933) {
      clearInterval(_0x421933);
      _0x421933 = null;
    }
  }
  function _0x4e3a6f() {
    if (window.cbCurrentHero) {
      return;
    }
    if (_0x285717) {
      if (_0x2f486f && _0x2f486f.length) {
        _0x2baa5d(_0x2f486f[_0x41c109] || _0x2f486f[0]);
      }
      return;
    }
    _0x285717 = true;
    function _0x24dd9a(_0x3d66bc) {
      if (!_0x285717) {
        return;
      }
      if (window.cbCurrentHero) {
        _0x3100ac();
        return;
      }
      if (!Array.isArray(_0x3d66bc) || _0x3d66bc.length === 0) {
        _0x285717 = false;
        return;
      }
      _0x2f486f = _0x3d66bc;
      _0x41c109 = 0;
      _0x2baa5d(_0x3d66bc[0]);
      if (_0x421933) {
        clearInterval(_0x421933);
        _0x421933 = null;
      }
      if (_0x3d66bc.length > 1) {
        _0x421933 = setInterval(function () {
          if (!_0x285717 || window.cbCurrentHero) {
            _0x3100ac();
            return;
          }
          var _0x27a7a8 = document.getElementById("pwCloudBrowserPage");
          if (_0x27a7a8 && _0x27a7a8.offsetWidth === 0 && _0x27a7a8.offsetHeight === 0) {
            return;
          }
          _0x41c109 = (_0x41c109 + 1) % _0x2f486f.length;
          _0x2baa5d(_0x2f486f[_0x41c109]);
        }, 7000);
      }
    }
    if (_0x2f486f && _0x2f486f.length) {
      _0x24dd9a(_0x2f486f);
    } else if (typeof window.pwGetTmdbHeroData === "function") {
      window.pwGetTmdbHeroData().then(_0x24dd9a).catch(function () {
        _0x285717 = false;
      });
    } else {
      _0x285717 = false;
    }
  }
  function _0x4d6357() {
    var _0x3f9af8 = document.getElementById("cbOverlay");
    if (!_0x3f9af8) {
      return;
    }
    var _0x2d0967 = document.getElementById("cbContentScroll");
    var _0x2e0ced = _0x3f9af8.querySelector(".cb-allview-scrim");
    var _0x3b1d9a = _0x3f9af8.querySelector(".cb-allview-close");
    if (_0x2e0ced) {
      _0x2e0ced.classList.remove("active");
    }
    if (_0x2d0967) {
      _0x2d0967.classList.remove("cb-allview-active");
    }
    setTimeout(function () {
      _0x3f9af8.classList.remove("cb-allview-open");
      if (_0x2e0ced) {
        try {
          _0x2e0ced.remove();
        } catch (_0x45f3e1) {}
      }
      if (_0x3b1d9a) {
        try {
          _0x3b1d9a.remove();
        } catch (_0x4f584e) {}
      }
    }, 400);
  }
  function _0xc73350() {
    var _0x2ae242 = document.getElementById("cbOverlay");
    var _0x5c7389 = document.getElementById("cbContentScroll");
    var _0xee2137 = _0x2ae242 && _0x2ae242.querySelector(".cb-main-area");
    if (!_0x2ae242 || !_0x5c7389 || !_0xee2137) {
      return;
    }
    if (_0x2ae242.classList.contains("cb-allview-open")) {
      _0x4d6357();
      return;
    }
    var _0x3ef09a = document.createElement("div");
    _0x3ef09a.className = "cb-allview-scrim";
    _0x3ef09a.addEventListener("click", _0x4d6357);
    _0xee2137.insertBefore(_0x3ef09a, _0x5c7389);
    if (!_0x5c7389.querySelector(".cb-allview-close")) {
      var _0x3a82b3 = document.createElement("button");
      _0x3a82b3.type = "button";
      _0x3a82b3.className = "cb-allview-close";
      _0x3a82b3.title = "收起";
      _0x3a82b3.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg>";
      _0x3a82b3.addEventListener("click", function (_0x32bc79) {
        _0x32bc79.stopPropagation();
        _0x4d6357();
      });
      _0x5c7389.appendChild(_0x3a82b3);
    }
    _0x2ae242.classList.add("cb-allview-open");
    requestAnimationFrame(function () {
      _0x3ef09a.classList.add("active");
      _0x5c7389.classList.add("cb-allview-active");
    });
  }
  function _0x20f0c0() {
    try {
      if (typeof window._pwCloseAnchoredMenus === "function") {
        window._pwCloseAnchoredMenus("none");
      }
    } catch (_0x5075e4) {}
    const _0x53b7fa = function (_0x32c5ce) {
      const _0x258e59 = {};
      return _0x32c5ce.filter(function (_0x1f7470) {
        if (!_0x1f7470 || String(_0x1f7470.cloudType || "").trim().toLowerCase() !== "local" || typeof window.pwNormalizeLocalMediaPath !== "function") {
          return true;
        }
        const _0xa72ace = window.pwNormalizeLocalMediaPath(_0x1f7470.cloudPath || "");
        if (!_0xa72ace) {
          return true;
        }
        if (_0x258e59[_0xa72ace]) {
          return false;
        }
        _0x258e59[_0xa72ace] = true;
        return true;
      });
    }(window.pwGetCloudHistory ? window.pwGetCloudHistory() : []);
    let _0x35d20c = "all";
    let _0x1b11f9 = true;
    let _0x3743bf = 0;
    function _0x24c398(_0x48f4f9) {
      return String(_0x48f4f9 == null ? "" : _0x48f4f9).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    function _0x4c3ae1(_0x215c83, _0x2690c5) {
      try {
        return new URL(_0x215c83).origin === new URL(_0x2690c5).origin;
      } catch (_0x5cfb88) {
        return false;
      }
    }
    function _0x37c3ae(_0x5028d4, _0x1f5620, _0x2868a9) {
      const _0x31e74d = String(_0x5028d4 || "").toLowerCase();
      if (_0x31e74d === "local") {
        return true;
      }
      const _0x589733 = String(_0x2868a9 || "");
      const _0x4064cd = _0x31e74d === "cd2" || _0x31e74d === "openlist" || _0x31e74d === "webdav";
      if (!_0x589733) {
        if (!_0x4064cd) {
          return true;
        }
        if (window._showToast) {
          window._showToast("旧云盘记录缺少来源身份，请从对应云盘重新播放一次", "⚠️");
        }
        return false;
      }
      let _0x3fd8ee = "";
      try {
        _0x3fd8ee = String(_0x57e021(_0x31e74d, _0x1f5620 || null, null) || "");
      } catch (_0x397ec5) {}
      if (!_0x3fd8ee || _0x3fd8ee !== _0x589733) {
        if (window._showToast) {
          window._showToast("该记录属于另一云盘配置，请切回对应账户后播放", "⚠️");
        }
        return false;
      }
      return true;
    }
    function _0x412b2b(_0x509632) {
      const _0x4f441e = [];
      const _0x4b0ee3 = _0x509632.toUpperCase();
      if (_0x4b0ee3.includes("2160P") || _0x4b0ee3.includes("4K") || _0x4b0ee3.includes("UHD")) {
        _0x4f441e.push({
          text: "4K",
          type: "quality"
        });
      } else if (_0x4b0ee3.includes("1080P") || _0x4b0ee3.includes("FHD")) {
        _0x4f441e.push({
          text: "1080p",
          type: "quality"
        });
      } else if (_0x4b0ee3.includes("720P") || _0x4b0ee3.includes("HD")) {
        _0x4f441e.push({
          text: "720p",
          type: "quality"
        });
      }
      if (_0x4b0ee3.includes("HDR10+") || _0x4b0ee3.includes("HDR10PLUS")) {
        _0x4f441e.push({
          text: "HDR10+",
          type: "hdr"
        });
      } else if (_0x4b0ee3.includes("HDR")) {
        _0x4f441e.push({
          text: "HDR",
          type: "hdr"
        });
      }
      if (_0x4b0ee3.includes("DOLBY") || _0x4b0ee3.includes("DV") || _0x4b0ee3.includes("VISION")) {
        _0x4f441e.push({
          text: "DV",
          type: "hdr"
        });
      }
      if (_0x4b0ee3.includes("ATMOS")) {
        _0x4f441e.push({
          text: "ATMOS",
          type: "audio"
        });
      }
      return _0x4f441e;
    }
    function _0x1e00aa(_0x271ef4) {
      const _0x243284 = _0x271ef4.match(/S(\d{1,2})E(\d{1,2})/i);
      if (_0x243284) {
        return "S" + _0x243284[1].padStart(2, "0") + "E" + _0x243284[2].padStart(2, "0");
      }
      const _0x16b885 = _0x271ef4.match(/EP?(\d{1,3})/i);
      if (_0x16b885) {
        return "第" + _0x16b885[1] + "集";
      }
      return null;
    }
    function _0x417977(_0xd0f8ae) {
      const _0x12f0d3 = _0xd0f8ae.toUpperCase();
      if (/S\d{1,2}E\d{1,2}/i.test(_0xd0f8ae)) {
        return true;
      }
      if (/EP?\d{1,3}/i.test(_0xd0f8ae) && !/^EP\d+$/i.test(_0xd0f8ae)) {
        return true;
      }
      if (/第\d+[集话期]/i.test(_0xd0f8ae)) {
        return true;
      }
      if (/\[?\d{1,3}\]?\.?(mkv|mp4|avi)/i.test(_0xd0f8ae)) {
        return true;
      }
      return false;
    }
    function _0x52df68(_0x4900f6) {
      const _0x12cb0a = new Date();
      const _0x1dbc0f = new Date(_0x12cb0a.getFullYear(), _0x12cb0a.getMonth(), _0x12cb0a.getDate()).getTime();
      const _0x513760 = _0x1dbc0f - 86400000;
      const _0x3b4e52 = _0x1dbc0f - 604800000;
      const _0x11322c = {
        today: [],
        yesterday: [],
        week: [],
        earlier: []
      };
      _0x4900f6.forEach(function (_0x3b111f) {
        const _0x489f29 = _0x3b111f.updatedAt || Date.now();
        if (_0x489f29 >= _0x1dbc0f) {
          _0x11322c.today.push(_0x3b111f);
        } else if (_0x489f29 >= _0x513760) {
          _0x11322c.yesterday.push(_0x3b111f);
        } else if (_0x489f29 >= _0x3b4e52) {
          _0x11322c.week.push(_0x3b111f);
        } else {
          _0x11322c.earlier.push(_0x3b111f);
        }
      });
      return _0x11322c;
    }
    function _0x39200b(_0x4869a2) {
      if (!_0x4869a2) {
        return null;
      }
      const _0x75b20b = _0x4869a2.split("/").filter(Boolean);
      if (_0x75b20b.length >= 2) {
        return _0x75b20b[_0x75b20b.length - 2];
      }
      return null;
    }
    function _0x40125c(_0x2ec8f9, _0x28a0db) {
      if (_0x2ec8f9 >= 95) {
        return "已看完";
      }
      if (!_0x28a0db || _0x28a0db <= 0) {
        return "";
      }
      const _0xec1dbd = Math.round((100 - _0x2ec8f9) / 100 * _0x28a0db);
      if (_0xec1dbd >= 60) {
        const _0xb3f820 = Math.floor(_0xec1dbd / 60);
        const _0x459eab = _0xec1dbd % 60;
        return "剩余 " + _0xb3f820 + "h " + _0x459eab + "m";
      }
      return "剩余 " + _0xec1dbd + "m";
    }
    function _0x395294(_0xb0ac2f) {
      const _0x5129de = ["rgba(200, 100, 50, 0.3)", "rgba(200, 50, 50, 0.3)", "rgba(100, 100, 140, 0.3)", "rgba(50, 100, 200, 0.3)", "rgba(30, 150, 180, 0.3)", "rgba(80, 120, 180, 0.3)", "rgba(150, 80, 150, 0.3)", "rgba(100, 150, 80, 0.3)"];
      return _0x5129de[_0xb0ac2f % _0x5129de.length];
    }
    function _0xbaea12(_0x483b6a, _0x38ffd8) {
      const _0x4e3d29 = _0x483b6a.progress || 0;
      const _0x913409 = _0x483b6a.cloudPath ? _0x483b6a.cloudPath.split(/[\\/]/).pop() : _0x483b6a.title;
      const _0x108594 = _0x913409.replace(/\.(mp4|mkv|avi|mov|webm|flv|wmv|m4v|ts|m2ts|rmvb|iso)$/i, "");
      const _0x45d5bb = _0x412b2b(_0x913409);
      const _0x2500ba = _0x1e00aa(_0x913409);
      const _0x4f2339 = _0x417977(_0x913409);
      const _0x3e9c06 = _0x40125c(_0x4e3d29, _0x483b6a.duration);
      const _0x456a02 = _0x395294(_0x38ffd8);
      let _0x22131f = "";
      let _0x229dc9 = "";
      if (_0x45d5bb.length > 0) {
        _0x22131f = _0x45d5bb[0].text;
      }
      if (_0x45d5bb.length > 1) {
        _0x229dc9 = _0x45d5bb[1].text;
      }
      let _0xc3404c = _0x4f2339 ? "剧集" : "电影";
      if (_0x2500ba) {
        _0xc3404c = _0x2500ba;
      }
      const _0x4273d2 = _0x38ffd8 === 0 ? " active" : "";
      return "<div class=\"cbh-card" + _0x4273d2 + "\" data-index=\"" + _0x38ffd8 + "\" data-cloud-path=\"" + _0x24c398(_0x483b6a.cloudPath || "") + "\" data-cloud-type=\"" + _0x24c398(_0x483b6a.cloudType || "cd2") + "\" data-cloud-source-key=\"" + _0x24c398(_0x483b6a.sourceKey || _0x483b6a._tmdbSourceKey || "") + "\" data-account-source-key=\"" + _0x24c398(_0x483b6a.accountSourceKey || ((_0x483b6a.cloudType || "cd2") !== "local" ? _0x483b6a.sourceKey || _0x483b6a._tmdbSourceKey || "" : "")) + "\" data-storage-root-key=\"" + _0x24c398(_0x483b6a.storageRootKey || _0x483b6a._diskKey || ((_0x483b6a.cloudType || "cd2") === "local" ? _0x483b6a.sourceKey || _0x483b6a._tmdbSourceKey || "" : "")) + "\" data-video-url=\"" + (_0x483b6a.videoUrl || "") + "\" data-current-time=\"" + (_0x483b6a.currentTime || 0) + "\" data-folder-index=\"" + (typeof _0x483b6a.cloudFolderIndex === "number" && _0x483b6a.cloudFolderIndex >= 0 ? _0x483b6a.cloudFolderIndex : "") + "\" data-folder-path=\"" + _0x24c398(_0x483b6a.cloudFolderPath || "") + "\" data-is-tv=\"" + (_0x4f2339 ? "1" : "0") + "\" data-filename=\"" + _0x913409 + "\" data-title=\"" + _0x108594 + "\" data-saved-title=\"" + (_0x483b6a.title || _0x108594).replace(/"/g, "&quot;") + "\" data-genre=\"" + _0xc3404c + "\" data-progress=\"" + _0x4e3d29 + "\" data-remaining=\"" + _0x3e9c06 + "\" data-color=\"" + _0x456a02 + "\" data-badge1=\"" + _0x22131f + "\" data-badge2=\"" + _0x229dc9 + "\"><button class=\"cbh-card-delete\" data-cloud-path=\"" + (_0x483b6a.cloudPath || "") + "\" title=\"删除\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"><path d=\"M18 6L6 18M6 6l12 12\"/></svg></button><div class=\"cbh-card-thumb\"><img class=\"cbh-card-poster\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 68'%3E%3Crect fill='%23333' width='48' height='68'/%3E%3C/svg%3E\" alt=\"\"></div><div class=\"cbh-card-info\"><div class=\"cbh-card-title\">" + _0x108594 + "</div><div class=\"cbh-card-meta\"><span>" + _0xc3404c + "</span><span>" + _0x4e3d29 + "%</span></div></div><div class=\"cbh-card-dot\"></div></div>";
    }
    function _0x19cfca(_0x40ef3f, _0xd9471b) {
      let _0x2465bf = _0x40ef3f;
      if (_0xd9471b === "tv") {
        _0x2465bf = _0x40ef3f.filter(function (_0x28cfb9) {
          const _0x45a190 = _0x28cfb9.cloudPath ? _0x28cfb9.cloudPath.split(/[\\/]/).pop() : "";
          return _0x417977(_0x45a190);
        });
      } else if (_0xd9471b === "movie") {
        _0x2465bf = _0x40ef3f.filter(function (_0x47f818) {
          const _0x51804e = _0x47f818.cloudPath ? _0x47f818.cloudPath.split(/[\\/]/).pop() : "";
          return !_0x417977(_0x51804e);
        });
      }
      if (_0x2465bf.length === 0) {
        return "<div class=\"cbh-empty-list\">暂无记录</div>";
      }
      let _0x77176b = "";
      _0x2465bf.forEach(function (_0x51aaa6, _0x5342fe) {
        _0x77176b += _0xbaea12(_0x51aaa6, _0x5342fe);
      });
      return _0x77176b;
    }
    function _0x481cd2(_0xf7f249) {
      let _0x4e3fd8 = 0;
      let _0x28706d = 0;
      _0xf7f249.forEach(function (_0x405e18) {
        if (_0x405e18.duration) {
          _0x4e3fd8 += _0x405e18.duration / 60;
        }
        if (_0x405e18.progress >= 95) {
          _0x28706d++;
        }
      });
      return {
        total: _0xf7f249.length,
        hours: Math.round(_0x4e3fd8),
        completed: _0x28706d
      };
    }
    const _0x544bc7 = _0x53b7fa.length > 0 ? _0x53b7fa[0] : null;
    let _0x1d524c = "暂无记录";
    let _0x4d805d = "";
    let _0x273ad4 = "";
    let _0x32d868 = 0;
    let _0x1b62f2 = "";
    let _0x39e70b = "";
    let _0x32d1ed = "rgba(100, 100, 100, 0.3)";
    if (_0x544bc7) {
      const _0x4479a1 = _0x544bc7.cloudPath ? _0x544bc7.cloudPath.split("/").pop() : _0x544bc7.title;
      _0x1d524c = _0x4479a1.replace(/\.(mp4|mkv|avi|mov|webm|flv|wmv|m4v|ts|m2ts|rmvb|iso)$/i, "");
      const _0x4b9d38 = _0x412b2b(_0x4479a1);
      const _0xcc5fed = _0x1e00aa(_0x4479a1);
      const _0x5b8e9c = _0x417977(_0x4479a1);
      _0x4d805d = _0x5b8e9c ? "剧集" : "电影";
      if (_0xcc5fed) {
        _0x4d805d = _0xcc5fed;
      }
      _0x32d868 = _0x544bc7.progress || 0;
      _0x273ad4 = _0x40125c(_0x32d868, _0x544bc7.duration);
      if (_0x4b9d38.length > 0) {
        _0x1b62f2 = _0x4b9d38[0].text;
      }
      if (_0x4b9d38.length > 1) {
        _0x39e70b = _0x4b9d38[1].text;
      }
      _0x32d1ed = _0x395294(0);
    }
    const _0x1f7947 = _0x481cd2(_0x53b7fa);
    const _0x4d0053 = _0x52df68(_0x53b7fa);
    const _0x2acece = document.createElement("div");
    _0x2acece.className = "cbh-overlay";
    const _0x57b3b7 = "<div class=\"cbh-particles hidden\" id=\"cbhParticles\"></div><div class=\"cbh-container\"><div class=\"cbh-nav\"><div class=\"cbh-nav-left\"><button class=\"cbh-back-btn cbh-close\" title=\"返回云盘\" aria-label=\"返回云盘\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 18l-6-6 6-6\"/></svg></button><div class=\"cbh-brand\">My Cloud Drive</div></div><div class=\"cbh-nav-drag\" data-tauri-drag-region></div><div class=\"cbh-nav-right\"><button class=\"cbh-filter-btn active\" data-filter=\"all\">全部</button><button class=\"cbh-filter-btn\" data-filter=\"movie\">电影</button><button class=\"cbh-filter-btn\" data-filter=\"tv\">剧集</button></div></div><div class=\"cbh-stage\"><div class=\"cbh-timeline\"><div class=\"cbh-time-node active\" data-group=\"today\">今天<span class=\"cbh-time-count\">" + _0x4d0053.today.length + "</span></div><div class=\"cbh-time-node\" data-group=\"yesterday\">昨天<span class=\"cbh-time-count\">" + _0x4d0053.yesterday.length + "</span></div><div class=\"cbh-time-node\" data-group=\"week\">本周<span class=\"cbh-time-count\">" + _0x4d0053.week.length + "</span></div><div class=\"cbh-time-node\" data-group=\"earlier\">更早<span class=\"cbh-time-count\">" + _0x4d0053.earlier.length + "</span></div></div><div class=\"cbh-hero\"><div class=\"cbh-poster-wrapper\" id=\"cbhPosterWrapper\"><div class=\"cbh-poster-card\"><div class=\"cbh-poster-sheen\" id=\"cbhSheen\"></div><img class=\"cbh-poster-img\" id=\"cbhPosterImg\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 340 510'%3E%3Crect fill='%231a1a1a' width='340' height='510'/%3E%3C/svg%3E\" alt=\"海报\"><div class=\"cbh-poster-gradient\"></div><div class=\"cbh-poster-badges\"><span class=\"cbh-badge quality\" id=\"cbhBadge1\"" + (_0x1b62f2 ? "" : " style=\"display:none\"") + ">" + _0x1b62f2 + "</span><span class=\"cbh-badge hdr\" id=\"cbhBadge2\"" + (_0x39e70b ? "" : " style=\"display:none\"") + ">" + _0x39e70b + "</span></div><div class=\"cbh-poster-progress\"><div class=\"cbh-poster-progress-fill\" id=\"cbhProgressFill\" style=\"width:" + _0x32d868 + "%\"></div></div></div></div><div class=\"cbh-hero-meta\"><div class=\"cbh-hero-title\" id=\"cbhTitle\">" + _0x1d524c + "</div><div class=\"cbh-hero-info\"><span class=\"cbh-hero-tag\" id=\"cbhTagBadge\">" + (_0x1b62f2 ? _0x1b62f2 + (_0x39e70b ? " " + _0x39e70b : "") : "标清") + "</span><span id=\"cbhGenre\">" + _0x4d805d + "</span><span id=\"cbhRemaining\">" + _0x273ad4 + "</span></div><div class=\"cbh-hero-actions\"><button class=\"cbh-btn-play\" id=\"cbhPlayBtn\">继续播放</button><button class=\"cbh-btn-restart\" id=\"cbhRestartBtn\">从头开始</button></div></div></div><div class=\"cbh-list-col\"><div class=\"cbh-list-header\">继续观看</div><div class=\"cbh-list cbh-content\" id=\"cbhList\">" + _0x19cfca(_0x53b7fa, "all") + "</div></div></div><div class=\"cbh-footer\"><div class=\"cbh-stats\"><div class=\"cbh-stat\"><div class=\"cbh-stat-value cbh-count-value\">" + _0x1f7947.total + "</div><div class=\"cbh-stat-label\">播放记录</div></div><div class=\"cbh-stat\"><div class=\"cbh-stat-value\">" + _0x1f7947.hours + "</div><div class=\"cbh-stat-label\">累计小时</div></div><div class=\"cbh-stat\"><div class=\"cbh-stat-value\">" + _0x1f7947.completed + "</div><div class=\"cbh-stat-label\">已看完</div></div></div><div class=\"cbh-footer-actions\"><button class=\"cbh-clear-btn\">清空历史</button></div></div></div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2acece, _0x57b3b7, "set", "I_CLOUD_BROWSER")) {
      _0x2acece.innerHTML = _0x57b3b7;
    }
    const _0x13f96f = document.createElement("style");
    _0x13f96f.id = "cbh-cinema-style";
    _0x13f96f.textContent = ".cbh-overlay{position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(6,6,9,0.5);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);z-index:99999;display:flex;align-items:center;justify-content:center;animation:cbhFadeIn 0.4s ease;font-family:\"Inter\",-apple-system,\"Noto Sans SC\",sans-serif;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.15);pointer-events:none}@keyframes cbhFadeIn{from{opacity:0}to{opacity:1}}.cbh-particles{position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden;transition:opacity 0.5s}.cbh-particles.hidden{opacity:0}.cbh-particle{position:absolute;background:#fff;border-radius:50%;opacity:0.3;animation:cbhFloat 10s infinite linear}@keyframes cbhFloat{0%{transform:translateY(100vh) translateX(0);opacity:0}50%{opacity:0.5}100%{transform:translateY(-100px) translateX(20px);opacity:0}}.cbh-overlay::after{content:\"\";position:fixed;inset:0;background-image:url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\");opacity:0.04;pointer-events:none;z-index:5}.cbh-container{width:100%;height:100%;max-width:100vw;max-height:100vh;position:relative;z-index:10;display:flex;flex-direction:column;transform-style:preserve-3d;pointer-events:auto}.cbh-nav{padding:clamp(44px,6vh,72px) clamp(24px,4vw,56px) clamp(20px,3vh,36px);display:flex;justify-content:space-between;align-items:center;position:relative;z-index:100;pointer-events:auto;-webkit-app-region:no-drag}.cbh-nav-left{display:flex;align-items:center;gap:20px;position:relative;z-index:10;pointer-events:auto}.cbh-nav-drag{flex:1;height:100%;min-height:40px;-webkit-app-region:drag;pointer-events:auto}.cbh-back-btn{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,0.4);border:0.5px solid rgba(255,255,255,0.18);backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);color:#fff;font-size:18px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.35);transition:background 0.2s;position:relative;z-index:10;pointer-events:auto}.cbh-back-btn:hover{background:rgba(0,0,0,0.55)}.cbh-back-btn svg{width:20px;height:20px;pointer-events:none}.cbh-brand{font-size:13px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:rgba(255,255,255,0.35)}.cbh-nav-right{display:flex;align-items:center;gap:10px;position:relative;z-index:10;pointer-events:auto}.cbh-filter-btn{padding:10px 18px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.06);border-radius:24px;color:rgba(255,255,255,0.55);font-size:13px;font-weight:500;cursor:pointer;transition:all 0.25s;position:relative;z-index:10;pointer-events:auto}.cbh-filter-btn:hover{background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.95)}.cbh-filter-btn.active{background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.15);color:#fff;font-weight:600}.cbh-stage{flex:1;display:flex;padding:0 clamp(24px,4vw,56px);gap:clamp(24px,3vw,50px);align-items:center;position:relative;z-index:1;overflow:hidden;pointer-events:auto}.cbh-timeline{width:clamp(100px,10vw,160px);display:flex;flex-direction:column;gap:28px;flex-shrink:0}.cbh-time-node{font-size:15px;color:rgba(255,255,255,0.55);font-weight:500;cursor:pointer;transition:all 0.3s;position:relative;padding:10px 16px 10px 24px;border-radius:10px;display:flex;align-items:center;justify-content:space-between}.cbh-time-node::before{content:\"\";position:absolute;left:8px;top:50%;width:4px;height:4px;background:rgba(255,255,255,0.55);border-radius:50%;transform:translateY(-50%);transition:all 0.3s}.cbh-time-node:hover{color:rgba(255,255,255,0.95)}.cbh-time-node.active{color:#fff;font-weight:700;background:rgba(255,255,255,0.08);transform:translateX(5px)}.cbh-time-node.active::before{background:#fff;box-shadow:0 0 10px rgba(255,255,255,0.8)}.cbh-time-count{font-size:12px;opacity:0.5;margin-left:8px}.cbh-hero{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;perspective:1200px}.cbh-poster-wrapper{position:relative;transform-style:preserve-3d;transition:transform 0.1s ease-out}.cbh-poster-wrapper.no-3d{transition:transform 0.5s cubic-bezier(0.16,1,0.3,1);transform:none!important}.cbh-poster-card{width:clamp(240px,22vw,400px);aspect-ratio:2/3;border-radius:20px;position:relative;overflow:hidden;background:#1a1a1a;cursor:pointer;transform-style:preserve-3d;transition:transform 0.5s cubic-bezier(0.16,1,0.3,1),box-shadow 0.5s;box-shadow:0 25px 20px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08) inset}.cbh-poster-card:hover{transform:scale(1.04) translateY(-12px) rotateX(3deg);box-shadow:0 45px 24px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.15) inset}.cbh-poster-wrapper.no-3d .cbh-poster-card:hover{transform:scale(1.04) translateY(-12px)}.cbh-poster-sheen{position:absolute;inset:0;background:linear-gradient(125deg,rgba(255,255,255,0) 0%,rgba(255,255,255,0) 40%,rgba(255,255,255,0.25) 47%,rgba(255,255,255,0) 54%,rgba(255,255,255,0) 100%);z-index:5;opacity:0;transition:opacity 0.3s;pointer-events:none;mix-blend-mode:overlay}.cbh-poster-img{width:100%;height:100%;object-fit:cover;transition:opacity 0.4s,transform 0.6s}.cbh-poster-card:hover .cbh-poster-img{transform:scale(1.05)}.cbh-poster-gradient{position:absolute;bottom:0;left:0;right:0;height:180px;background:linear-gradient(to top,rgba(0,0,0,0.95) 0%,rgba(0,0,0,0.5) 50%,transparent 100%);pointer-events:none}.cbh-poster-badges{position:absolute;top:16px;left:16px;display:flex;gap:8px}.cbh-badge{padding:5px 10px;background:rgba(0,0,0,0.6);backdrop-filter:blur(10px);border-radius:6px;font-size:10px;font-weight:700;letter-spacing:0.5px;color:#fff}.cbh-badge.quality{background:rgba(0,0,0,0.6)}.cbh-badge.hdr{background:rgba(0,0,0,0.6);color:#fff}.cbh-poster-progress{position:absolute;bottom:0;left:0;right:0;height:4px;background:rgba(255,255,255,0.15)}.cbh-poster-progress-fill{height:100%;background:#fff;box-shadow:0 0 12px rgba(255,255,255,0.6);transition:width 0.6s cubic-bezier(0.16,1,0.3,1)}.cbh-hero-meta{margin-top:32px;text-align:center;max-width:400px}.cbh-hero-title{font-size:28px;font-weight:800;letter-spacing:-0.5px;margin-bottom:12px;text-shadow:0 8px 30px rgba(0,0,0,0.5);transition:opacity 0.3s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:400px;color:#fff}.cbh-hero-info{display:flex;align-items:center;justify-content:center;gap:16px;font-size:13px;color:rgba(255,255,255,0.55);margin-bottom:28px}.cbh-hero-tag{padding:4px 10px;border:1px solid rgba(255,255,255,0.25);border-radius:6px;font-size:10px;font-weight:700;color:#fff}.cbh-hero-actions{display:flex;justify-content:center;gap:14px}.cbh-btn-play,.cbh-btn-restart{display:flex;align-items:center;justify-content:center;padding:9px 28px;border-radius:9999px;font-size:14px;font-weight:600;cursor:pointer;border:none;box-shadow:0 4px 14px rgba(0,0,0,0.28),0 1px 3px rgba(0,0,0,0.16);transition:all 0.3s cubic-bezier(0.16,1,0.3,1)}.cbh-btn-play{background:#fff;color:#000}.cbh-btn-play:hover{transform:scale(1.05);box-shadow:0 10px 20px rgba(255,255,255,0.2)}.cbh-btn-restart{background:rgba(255,255,255,0.1);color:#fff;backdrop-filter:blur(10px)}.cbh-btn-restart:hover{background:rgba(255,255,255,0.18);border-color:rgba(255,255,255,0.2)}.cbh-list-col{width:clamp(280px,25vw,480px);display:flex;flex-direction:column;flex-shrink:0}.cbh-list-header{font-size:18px;font-weight:600;margin-bottom:20px;padding-left:16px;color:rgba(255,255,255,0.95)}.cbh-list{display:flex;flex-direction:column;gap:4px;overflow-y:auto;flex:1;max-height:520px;scrollbar-width:none;-ms-overflow-style:none}.cbh-list::-webkit-scrollbar{display:none}.cbh-empty-list{padding:40px;text-align:center;color:rgba(255,255,255,0.35);font-size:14px}.cbh-card{display:flex;align-items:center;gap:16px;padding:14px 16px;border-radius:12px;cursor:pointer;transition:all 0.25s ease-out;background:transparent;border:1px solid transparent;position:relative;flex-shrink:0}.cbh-card:hover:not(.active){background:rgba(255,255,255,0.03)}.cbh-card.active{background:rgba(255,255,255,0.14);backdrop-filter:blur(20px);border-color:rgba(255,255,255,0.08);transform:scale(1.02);box-shadow:0 10px 20px rgba(0,0,0,0.2)}.cbh-card-delete{position:absolute;top:8px;right:8px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,0.6);backdrop-filter:blur(10px);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;opacity:0;transform:scale(0.8);transition:all 0.25s cubic-bezier(0.34,1.56,0.64,1);color:rgba(255,255,255,0.55);z-index:10}.cbh-card:hover .cbh-card-delete{opacity:1;transform:scale(1)}.cbh-card-delete:hover{background:rgba(255,69,58,0.9);color:#fff;transform:scale(1.15)}.cbh-card-delete svg{width:12px;height:12px}.cbh-card-thumb{width:48px;height:68px;border-radius:6px;overflow:hidden;background:#333;flex-shrink:0;box-shadow:0 4px 10px rgba(0,0,0,0.3)}.cbh-card-poster{width:100%;height:100%;object-fit:cover;opacity:0.7;transition:opacity 0.3s}.cbh-card.active .cbh-card-poster{opacity:1}.cbh-card-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.cbh-card-title{font-size:14px;font-weight:500;color:rgba(255,255,255,0.55);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:all 0.3s}.cbh-card.active .cbh-card-title{color:#fff;font-weight:700;font-size:15px}.cbh-card-meta{display:flex;justify-content:space-between;font-size:12px;color:rgba(255,255,255,0.35)}.cbh-card.active .cbh-card-meta{color:rgba(255,255,255,0.6)}.cbh-card-dot{width:6px;height:6px;border-radius:50%;background:transparent;flex-shrink:0;transition:all 0.3s}.cbh-card.active .cbh-card-dot{background:#FFD700;box-shadow:0 0 10px rgba(255,215,0,0.6)}.cbh-footer{padding:clamp(16px,2vh,24px) clamp(24px,4vw,56px) clamp(20px,3vh,36px);display:flex;justify-content:space-between;align-items:center;position:relative;z-index:100;pointer-events:auto}.cbh-stats{display:flex;gap:48px;position:relative;z-index:10;pointer-events:auto}.cbh-stat{text-align:center}.cbh-stat-value{font-size:26px;font-weight:700;color:rgba(255,255,255,0.95);letter-spacing:-1px}.cbh-stat-label{font-size:11px;color:rgba(255,255,255,0.35);font-weight:500;margin-top:4px;text-transform:uppercase;letter-spacing:0.5px}.cbh-footer-actions{display:flex;gap:12px;position:relative;z-index:10;pointer-events:auto}.cbh-vfx-btn{display:flex;align-items:center;gap:8px;padding:12px 22px;border-radius:12px;font-size:13px;font-weight:600;cursor:pointer;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);color:rgba(255,255,255,0.5);transition:all 0.35s cubic-bezier(0.16,1,0.3,1);position:relative;z-index:10;pointer-events:auto}.cbh-vfx-btn.active{background:#fff;border:1px solid #fff;color:#000;box-shadow:0 8px 18px rgba(0,0,0,0.15)}.cbh-vfx-btn:hover{transform:scale(1.02);background:rgba(255,255,255,0.15);border-color:rgba(255,255,255,0.25);color:rgba(255,255,255,0.8)}.cbh-vfx-btn.active:hover{background:#fff;border-color:#fff;color:#000;box-shadow:0 12px 22px rgba(0,0,0,0.2)}.cbh-clear-btn{display:flex;align-items:center;justify-content:center;padding:9px 28px;border-radius:9999px;font-size:14px;font-weight:600;cursor:pointer;background:#fff;border:none;color:#000;box-shadow:0 4px 14px rgba(0,0,0,0.28),0 1px 3px rgba(0,0,0,0.16);transition:all 0.25s;position:relative;z-index:10;pointer-events:auto}.cbh-clear-btn:hover{background:#fff;transform:scale(1.03)}.cbh-time-node{animation:cbhSlideLeft 0.5s cubic-bezier(0.16,1,0.3,1) both}.cbh-time-node:nth-child(1){animation-delay:0.05s}.cbh-time-node:nth-child(2){animation-delay:0.1s}.cbh-time-node:nth-child(3){animation-delay:0.15s}.cbh-time-node:nth-child(4){animation-delay:0.2s}@keyframes cbhSlideLeft{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:translateX(0)}}.cbh-card{animation:cbhSlideRight 0.5s cubic-bezier(0.16,1,0.3,1) both}.cbh-card:nth-child(1){animation-delay:0.1s}.cbh-card:nth-child(2){animation-delay:0.15s}.cbh-card:nth-child(3){animation-delay:0.2s}.cbh-card:nth-child(4){animation-delay:0.25s}@keyframes cbhSlideRight{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}.cbh-poster-card{animation:cbhHeroFloat 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s both}@keyframes cbhHeroFloat{from{opacity:0;transform:translateY(50px) scale(0.95)}to{opacity:1;transform:translateY(0) scale(1)}}@media screen and (max-width:1200px){.cbh-container{width:100%}.cbh-nav{padding:44px 32px 24px}.cbh-stage{padding:0 32px;gap:30px}.cbh-timeline{width:120px}.cbh-poster-card{width:280px;height:420px}.cbh-list-col{width:340px}.cbh-footer{padding:20px 32px 28px}.cbh-hero-title{font-size:24px;max-width:320px}.cbh-hero-meta{max-width:320px}}@media screen and (max-width:1000px){.cbh-nav{padding:40px 24px 20px}.cbh-stage{padding:0 24px;gap:24px}.cbh-timeline{display:none}.cbh-poster-card{width:240px;height:360px}.cbh-list-col{width:300px}.cbh-footer{padding:16px 24px 24px}.cbh-stats{gap:32px}.cbh-stat-value{font-size:22px}.cbh-hero-title{font-size:22px;max-width:280px}.cbh-hero-meta{margin-top:24px;max-width:280px}.cbh-hero-info{gap:12px;font-size:12px}.cbh-btn-play,.cbh-btn-restart{padding:9px 24px;font-size:13px}}@media screen and (max-width:800px){.cbh-nav{flex-direction:column;gap:16px;align-items:flex-start}.cbh-nav-right{width:100%;justify-content:flex-start}.cbh-stage{flex-direction:column;padding:0 20px;gap:20px;overflow-y:auto}.cbh-hero{flex:none;width:100%}.cbh-poster-card{width:200px;height:300px}.cbh-list-col{width:100%;max-height:none}.cbh-list{max-height:280px}.cbh-footer{flex-direction:column;gap:20px;padding:16px 20px 20px}.cbh-stats{width:100%;justify-content:space-around}.cbh-footer-actions{width:100%;justify-content:center}.cbh-hero-title{font-size:20px;max-width:240px}.cbh-hero-meta{margin-top:20px;max-width:240px}.cbh-hero-actions{flex-direction:column;gap:10px}.cbh-btn-play,.cbh-btn-restart{width:100%;justify-content:center}}@media screen and (max-width:600px){.cbh-nav{padding:32px 16px 16px}.cbh-back-btn{padding:0}.cbh-filter-btn{padding:8px 14px;font-size:12px}.cbh-stage{padding:0 16px}.cbh-poster-card{width:160px;height:240px;border-radius:14px}.cbh-poster-badges{top:10px;left:10px;gap:5px}.cbh-badge{padding:4px 8px;font-size:9px}.cbh-hero-title{font-size:18px;max-width:200px}.cbh-hero-meta{margin-top:16px;max-width:200px}.cbh-hero-info{flex-wrap:wrap;gap:8px}.cbh-card{padding:10px 12px;gap:12px}.cbh-card-thumb{width:40px;height:56px}.cbh-card-title{font-size:13px}.cbh-footer{padding:12px 16px 16px}.cbh-stat-value{font-size:20px}.cbh-stat-label{font-size:10px}.cbh-vfx-btn,.cbh-clear-btn{padding:10px 16px;font-size:12px}}@media screen and (max-height:700px){.cbh-nav{padding:28px 24px 16px}.cbh-stage{padding:0 24px}.cbh-poster-card{width:200px;height:300px}.cbh-hero-meta{margin-top:16px}.cbh-list{max-height:300px}.cbh-footer{padding:12px 24px 16px}}";
    document.head.appendChild(_0x13f96f);
    document.body.appendChild(_0x2acece);
    const _0x20dd71 = _0x2acece.querySelector("#cbhPosterWrapper");
    const _0x33fbd1 = _0x2acece.querySelector("#cbhSheen");
    const _0x48d5e6 = _0x2acece.querySelector("#cbhAmbient");
    function _0x1ad0eb(_0x2bd0ac) {
      if (!_0x1b11f9) {
        return;
      }
      const _0xc3bdcc = window.innerWidth / 2;
      const _0x4d6093 = window.innerHeight / 2;
      const _0x109e6e = (_0x2bd0ac.clientX - _0xc3bdcc) / _0xc3bdcc;
      const _0x412219 = (_0x2bd0ac.clientY - _0x4d6093) / _0x4d6093;
      const _0x543ec8 = _0x109e6e * 12;
      const _0x4a1769 = -_0x412219 * 12;
      _0x20dd71.style.transform = "rotateX(" + _0x4a1769 + "deg) rotateY(" + _0x543ec8 + "deg)";
      _0x33fbd1.style.opacity = Math.min(Math.abs(_0x109e6e) + Math.abs(_0x412219), 0.5);
      _0x33fbd1.style.backgroundPosition = 50 + _0x109e6e * 50 + "% " + (50 + _0x412219 * 50) + "%";
    }
    const _0x3f241c = _0x2acece.querySelector("#cbhPosterImg");
    const _0x56c401 = _0x2acece.querySelector("#cbhTitle");
    const _0x229f36 = _0x2acece.querySelector("#cbhGenre");
    const _0x17af93 = _0x2acece.querySelector("#cbhRemaining");
    const _0x4c49b9 = _0x2acece.querySelector("#cbhBadge1");
    const _0xfed241 = _0x2acece.querySelector("#cbhBadge2");
    const _0x568226 = _0x2acece.querySelector("#cbhTagBadge");
    const _0x4aa547 = _0x2acece.querySelector("#cbhProgressFill");
    function _0x5614b1(_0x6c049f) {
      const _0x1b85b8 = _0x6c049f.dataset;
      _0x3f241c.style.opacity = "0";
      _0x56c401.style.opacity = "0";
      setTimeout(function () {
        const _0x4f643e = _0x6c049f.querySelector(".cbh-card-poster");
        if (_0x4f643e && _0x4f643e.src && !_0x4f643e.src.includes("data:image")) {
          _0x3f241c.src = _0x4f643e.src.replace("/w200/", "/w500/");
        }
        _0x56c401.textContent = _0x1b85b8.title;
        _0x229f36.textContent = _0x1b85b8.genre;
        _0x17af93.textContent = _0x1b85b8.remaining;
        _0x4aa547.style.width = _0x1b85b8.progress + "%";
        if (_0x1b85b8.badge1) {
          _0x4c49b9.textContent = _0x1b85b8.badge1;
          _0x4c49b9.style.display = "";
        } else {
          _0x4c49b9.style.display = "none";
        }
        if (_0x1b85b8.badge2) {
          _0xfed241.textContent = _0x1b85b8.badge2;
          _0xfed241.style.display = "";
        } else {
          _0xfed241.style.display = "none";
        }
        _0x568226.textContent = _0x1b85b8.badge1 ? _0x1b85b8.badge1 + (_0x1b85b8.badge2 ? " " + _0x1b85b8.badge2 : "") : "标清";
        _0x3f241c.style.opacity = "1";
        _0x56c401.style.opacity = "1";
        if (_0x48d5e6) {
          _0x48d5e6.style.background = "radial-gradient(circle, " + _0x1b85b8.color + " 0%, rgba(0,0,0,0) 70%)";
        }
      }, 200);
    }
    function _0x29941e() {
      _0x2acece.querySelectorAll(".cbh-card").forEach(function (_0x1a613c) {
        _0x1a613c.addEventListener("click", function (_0x5a0995) {
          if (_0x5a0995.target.closest(".cbh-card-delete")) {
            return;
          }
          _0x2acece.querySelectorAll(".cbh-card").forEach(function (_0xef3d54) {
            _0xef3d54.classList.remove("active");
          });
          _0x1a613c.classList.add("active");
          _0x3743bf = parseInt(_0x1a613c.dataset.index) || 0;
          _0x5614b1(_0x1a613c);
        });
      });
    }
    _0x29941e();
    function _0xc4d4fc(_0x2f416e, _0x35459a) {
      return async function () {
        const _0x2217ca = _0x2f416e.dataset.cloudPath;
        const _0x50e45e = _0x2f416e.dataset.cloudType || "cd2";
        const _0x341bf3 = _0x2f416e.dataset.cloudSourceKey || "";
        const _0x40040f = _0x2f416e.dataset.accountSourceKey || (_0x50e45e !== "local" ? _0x341bf3 : "");
        const _0xf2150a = _0x2f416e.dataset.storageRootKey || (_0x50e45e === "local" ? _0x341bf3 : "");
        const _0x2e0887 = _0x35459a ? 0 : parseFloat(_0x2f416e.dataset.currentTime) || 0;
        const _0x2d2aeb = function () {
          try {
            const _0x53df1a = document.getElementById("cbFilesGrid");
            return {
              cloudType: _0x50e45e || null,
              path: _0x50de36 || null,
              scrollTop: _0x53df1a ? _0x53df1a.scrollTop : 0
            };
          } catch (_0x24b5dc) {
            return {
              cloudType: _0x50e45e || null,
              path: null,
              scrollTop: 0
            };
          }
        }();
        if (!_0x2217ca) {
          if (window._showToast) {
            window._showToast("路径无效", "⚠️");
          }
          return;
        }
        _0x2acece.remove();
        _0x13f96f.remove();
        document.removeEventListener("mousemove", _0x1ad0eb);
        if (_0x2217ca && window.PolarisStrm && window.PolarisStrm.isPointer(_0x2217ca)) {
          let _0x3aa384 = null;
          try {
            _0x3aa384 = typeof _0x39e940 === "function" ? _0x39e940()[_0x50e45e] || null : null;
          } catch (_0x27ce4e) {}
          if (!_0x37c3ae(_0x50e45e, _0x3aa384, _0x40040f)) {
            return;
          }
          _0x6e200f({
            path: _0x2217ca,
            name: _0x2f416e.dataset.savedTitle || _0x2217ca.split(/[\\/]/).pop() || "Video",
            cloudType: _0x50e45e,
            sourceKey: _0x341bf3,
            accountSourceKey: _0x40040f,
            storageRootKey: _0xf2150a,
            startTime: _0x2e0887,
            dlnaUrl: _0x2f416e.dataset.videoUrl || "",
            _historyBrowseSnapshot: _0x2d2aeb
          });
          return;
        }
        if (["local", "smb", "sftp", "dlna"].includes(_0x50e45e)) {
          if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
            if (window._showToast) {
              window._showToast("MPV播放引擎不可用", "⚠️");
            }
            return;
          }
          let _0x4ae8ee = null;
          try {
            _0x4ae8ee = typeof _0x39e940 === "function" ? _0x39e940()[_0x50e45e] || null : null;
          } catch (_0x293cbb) {}
          if (!_0x37c3ae(_0x50e45e, _0x4ae8ee, _0x40040f)) {
            return;
          }
          const _0x5a1883 = _0x50e45e === "local" ? _0x57e021("local", _0x4ae8ee) : _0x341bf3;
          const _0x12f6df = _0x2217ca.split(/[\\/]/).pop() || _0x2f416e.dataset.savedTitle || "Video";
          const _0x4c82fa = _0x2f416e.dataset.savedTitle || _0x12f6df;
          if (window._showToast) {
            window._showToast("正在播放: " + _0x12f6df, "▶️");
          }
          try {
            let _0x297720 = _0x2217ca;
            if (_0x50e45e === "sftp") {
              const _0x567f12 = await window.ipcRenderer.invoke("nas-sftp-get-play-url", _0x2217ca);
              if (_0x567f12 && _0x567f12.success && _0x567f12.url) {
                _0x297720 = _0x567f12.url;
              } else {
                if (window._showToast) {
                  window._showToast("获取 SFTP 播放地址失败", "⚠️");
                }
                return;
              }
            } else if (_0x50e45e === "dlna") {
              _0x297720 = _0x2f416e.dataset.videoUrl || _0x2217ca;
            }
            const _0x222c52 = {};
            if (_0x2e0887 > 0) {
              _0x222c52.startTime = _0x2e0887;
            }
            let _0x25c9bd = [{
              name: _0x12f6df,
              path: _0x2217ca
            }];
            let _0xf45cab = 0;
            let _0x4e4bd3 = _0x4c82fa;
            let _0x17ce5b = [];
            if (_0x50e45e === "local") {
              const _0x7d8e91 = _0x2217ca.lastIndexOf("\\") >= 0 ? "\\" : "/";
              const _0x5e6f34 = _0x2217ca.substring(0, _0x2217ca.lastIndexOf(_0x7d8e91));
              try {
                const _0x2c2e19 = /\.(mp4|mkv|avi|mov|m4v|wmv|flv|webm|ts|m2ts|mts|mpg|mpeg|3gp|rmvb|rm|vob|divx|asf|f4v|iso|m4p|ogv|ogm|drc|qt|amv|svi|3g2|m3u8|mpd)$/i;
                const _0xa6a06a = await window.ipcRenderer.invoke("local-list-dir", _0x5e6f34);
                if (_0xa6a06a && _0xa6a06a.success && Array.isArray(_0xa6a06a.items)) {
                  _0x17ce5b = _0xa6a06a.items;
                  const _0x1b8557 = _0xa6a06a.items.filter(function (_0x3a4172) {
                    return !_0x3a4172.isDir && _0x2c2e19.test(_0x3a4172.name);
                  }).sort(function (_0x423d99, _0x58a3f2) {
                    return _0x423d99.name.localeCompare(_0x58a3f2.name, "zh-CN", {
                      numeric: true
                    });
                  });
                  if (_0x1b8557.length > 0) {
                    _0x25c9bd = _0x1b8557;
                    _0xf45cab = _0x1b8557.findIndex(function (_0x3a659e) {
                      return _0x3a659e.path === _0x2217ca;
                    });
                    if (_0xf45cab < 0) {
                      const _0x5a5193 = parseInt(_0x2f416e.dataset.folderIndex, 10);
                      if (isFinite(_0x5a5193) && _0x5a5193 >= 0 && _0x5a5193 < _0x1b8557.length) {
                        _0xf45cab = _0x5a5193;
                      }
                    }
                    if (_0xf45cab < 0) {
                      _0xf45cab = 0;
                    }
                  }
                }
              } catch (_0x4071c7) {
                console.warn("[云盘历史-本地] 同目录扫描失败:", _0x4071c7);
              }
              if (_0x25c9bd.length > 1) {
                _0x4e4bd3 = _0x5e6f34.split(/[\\/]/).filter(Boolean).pop() || "本地视频";
              }
              const _0x554bf0 = typeof window._pwBuildSidecarSubtitleInfos === "function" ? window._pwBuildSidecarSubtitleInfos({
                name: _0x12f6df,
                path: _0x2217ca
              }, _0x17ce5b) : [];
              if (_0x554bf0.length > 0) {
                _0x222c52.subAuto = "no";
                _0x222c52.subtitleFile = _0x554bf0[0].url;
                if (_0x554bf0.length > 1) {
                  _0x222c52.subtitleInfos = _0x554bf0.slice(1);
                }
              }
            }
            if (typeof window._kopResolveDiscTarget === "function" && /\.iso$/i.test(String(_0x297720 || "")) && !/^https?:/i.test(String(_0x297720 || ""))) {
              try {
                const _0x18bdc8 = await window._kopResolveDiscTarget(_0x297720);
                if (_0x18bdc8 && _0x18bdc8.url) {
                  if (_0x18bdc8.discOpts) {
                    Object.assign(_0x222c52, _0x18bdc8.discOpts);
                  }
                  _0x297720 = _0x18bdc8.url;
                }
              } catch (_0x28dff3) {}
            }
            const _0x52417f = await window.ipcRenderer.invoke("mpv-start", _0x297720, _0x222c52);
            if (_0x52417f && _0x52417f.success) {
              window.enterMpvModeUi(_0x4c82fa);
              window._currentVideoPath = _0x297720;
              window._mpvVideoPath = _0x297720;
              window._cloudVideoInfo = {
                path: _0x2217ca,
                name: _0x12f6df,
                cloudType: _0x50e45e,
                sourceKey: _0x341bf3,
                _tmdbSourceKey: _0x5a1883,
                accountSourceKey: _0x40040f,
                storageRootKey: _0xf2150a,
                isCloud: true,
                _lastBrowseSnapshot: _0x2d2aeb
              };
              window._cloudAuthHeaders = null;
              const _0x5951f5 = Array.isArray(window._cbScrapedVideos) ? window._cbScrapedVideos : [];
              const _0xf3e9b7 = _0x25c9bd.map(function (_0x1f4f07, _0x17cdd7) {
                const _0x3887bb = _0x5951f5.find(function (_0x36fb41) {
                  return _0x36fb41 && _0x36fb41.path === _0x1f4f07.path;
                }) || null;
                const _0xdfa9c5 = typeof window._pwBuildSidecarSubtitleInfos === "function" ? window._pwBuildSidecarSubtitleInfos({
                  name: _0x1f4f07.name,
                  path: _0x1f4f07.path
                }, _0x17ce5b) : [];
                return {
                  url: _0x17cdd7 === _0xf45cab ? _0x297720 : _0x1f4f07.path,
                  title: _0x1f4f07.name,
                  index: _0x17cdd7,
                  cloudPath: _0x1f4f07.path,
                  subtitleFile: _0xdfa9c5.length ? _0xdfa9c5[0].url : undefined,
                  subtitleInfos: _0xdfa9c5.length > 1 ? _0xdfa9c5.slice(1) : undefined,
                  sourceKey: _0x341bf3,
                  accountSourceKey: _0x40040f,
                  storageRootKey: _0xf2150a,
                  poster: _0x3887bb && _0x3887bb.poster || _0x1f4f07.poster || null,
                  episodeStill: _0x3887bb && _0x3887bb.episodeStill || _0x1f4f07.episodeStill || null,
                  backdrop: _0x3887bb && _0x3887bb.backdrop || _0x1f4f07.backdrop || null,
                  overview: _0x3887bb && (_0x3887bb.episodeOverview || _0x3887bb.overview || _0x3887bb.desc) || "",
                  episodeNumber: _0x3887bb && (_0x3887bb.episodeNumber || _0x3887bb.episode) || _0x1f4f07.episodeNumber || _0x17cdd7 + 1
                };
              });
              const _0x11c446 = {
                playlist: _0xf3e9b7,
                currentIndex: _0xf45cab,
                isEpisode: _0xf3e9b7.length > 1,
                seriesTitle: _0x4e4bd3,
                seasonNumber: 0,
                httpHeaders: [],
                logoUrl: "",
                cloudType: _0x50e45e,
                sourceKey: _0x341bf3,
                _tmdbSourceKey: _0x5a1883,
                accountSourceKey: _0x40040f,
                storageRootKey: _0xf2150a
              };
              window._currentEpisodeInfo = {
                isEpisode: _0x11c446.isEpisode,
                playlistInfo: _0x11c446,
                seriesTitle: _0x11c446.seriesTitle,
                episodeIndex: _0xf45cab,
                totalEpisodes: Math.max(1, _0xf3e9b7.length)
              };
              window._mpvVideoSource = _0x50e45e === "local" ? "local-mpv" : "cloud-mpv";
              try {
                await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x11c446) : _0x11c446);
              } catch (_0x432628) {}
              if (window.MpvController && typeof window.MpvController.activate === "function") {
                window.MpvController.activate(_0x11c446);
              }
              if (window._showToast) {
                window._showToast("使用MPV播放: " + _0x12f6df, "🎬");
              }
            } else {
              const _0x4519dc = _0x52417f && _0x52417f.error || "未知错误";
              if (window._showToast) {
                window._showToast(typeof _0xc80c00 === "function" ? _0xc80c00(_0x4519dc, "CloudHistory-Local") : "播放失败: " + _0x4519dc, "⚠️");
              }
            }
          } catch (_0x46df2a) {
            console.error("[云盘历史-本地] 播放失败:", _0x46df2a);
            if (window._showToast) {
              window._showToast("播放失败", "❌");
            }
          }
          return;
        }
        if (window._showToast) {
          window._showToast("正在获取播放地址...", "⏳");
        }
        try {
          let _0x368f62 = null;
          let _0x10fe39 = null;
          if (_0x50e45e === "cd2") {
            const _0x38fe20 = JSON.parse(localStorage.getItem("cinema_cd2_config") || "{}");
            if (_0x38fe20.type === "cd2" && _0x38fe20.baseUrl) {
              _0x368f62 = {
                url: _0x38fe20.baseUrl,
                username: _0x38fe20.username || "",
                password: _0x38fe20.password || ""
              };
            }
          } else {
            const _0x17d348 = window.cloudLoadConfig ? window.cloudLoadConfig() : null;
            if (_0x17d348) {
              _0x368f62 = _0x17d348[_0x50e45e];
            }
            if (window.cloudAuthToken) {
              _0x10fe39 = window.cloudAuthToken;
            }
          }
          if (!_0x368f62 || !_0x368f62.url) {
            if (window._showToast) {
              window._showToast("云盘未配置", "⚠️");
            }
            return;
          }
          if (!_0x37c3ae(_0x50e45e, _0x368f62, _0x40040f)) {
            return;
          }
          const _0x2914c3 = _0x2217ca.substring(0, _0x2217ca.lastIndexOf("/")) || "/";
          const _0x4f1c84 = _0x2217ca.split("/").pop();
          let _0x103370 = [];
          try {
            const _0x47b3b6 = typeof window.cloudListFolderFiles === "function" ? await window.cloudListFolderFiles(_0x50e45e, _0x368f62, _0x2914c3, {
              authToken: _0x10fe39 || null,
              timeoutMs: 5000,
              retries: 1,
              perPage: 500
            }) : [];
            _0x103370 = typeof window.cloudFilterVideoFiles === "function" ? window.cloudFilterVideoFiles(_0x47b3b6) : _0x47b3b6.filter(function (_0x1771ec) {
              const _0x58f311 = (_0x1771ec.name.split(".").pop() || "").toLowerCase();
              return ["mp4", "mkv", "avi", "mov", "webm", "m4v", "ts", "flv", "wmv", "rmvb", "m3u8", "mpd"].includes(_0x58f311);
            });
            _0x103370.sort(function (_0xd9f0de, _0x54f1b8) {
              return _0xd9f0de.name.localeCompare(_0x54f1b8.name, "zh-CN", {
                numeric: true
              });
            });
          } catch (_0x3a0345) {
            console.warn("[云盘历史] 获取文件夹列表失败:", _0x3a0345.message);
            _0x103370 = [{
              name: _0x4f1c84,
              path: _0x2217ca
            }];
          }
          if (_0x103370.length === 0) {
            _0x103370 = [{
              name: _0x4f1c84,
              path: _0x2217ca
            }];
          }
          let _0x56f468 = _0x103370.findIndex(function (_0x30b7c1) {
            return _0x30b7c1.path === _0x2217ca || _0x30b7c1.name === _0x4f1c84;
          });
          if (_0x56f468 < 0) {
            const _0x4c8313 = parseInt(_0x2f416e.dataset.folderIndex, 10);
            if (isFinite(_0x4c8313) && _0x4c8313 >= 0 && _0x4c8313 < _0x103370.length && String(_0x2f416e.dataset.folderPath || "") === String(_0x2914c3 || "")) {
              _0x56f468 = _0x4c8313;
            }
          }
          if (_0x56f468 < 0) {
            _0x56f468 = 0;
          }
          try {
            var _0x2ea054 = window._cbScrapedVideos;
            if (Array.isArray(_0x2ea054) && _0x2ea054.length > 0 && Array.isArray(_0x103370)) {
              _0x103370.forEach(function (_0x42e357) {
                if (!_0x42e357 || !_0x42e357.path) {
                  return;
                }
                var _0x32cbb2 = _0x2ea054.find(function (_0x280114) {
                  return _0x280114 && _0x280114.path === _0x42e357.path && String(_0x280114._tmdbSourceKey || _0x280114.sourceKey || "") === String(_0x341bf3 || "");
                });
                if (_0x32cbb2) {
                  if (_0x32cbb2.poster && !_0x42e357.poster) {
                    _0x42e357.poster = _0x32cbb2.poster;
                  }
                  if (_0x32cbb2.episodeStill && !_0x42e357.episodeStill) {
                    _0x42e357.episodeStill = _0x32cbb2.episodeStill;
                  }
                  if (_0x32cbb2.seasonPoster && !_0x42e357.seasonPoster) {
                    _0x42e357.seasonPoster = _0x32cbb2.seasonPoster;
                  }
                  if ((_0x32cbb2.episodeOverview || _0x32cbb2.overview || _0x32cbb2.desc) && !_0x42e357.episodeOverview) {
                    _0x42e357.episodeOverview = _0x32cbb2.episodeOverview || _0x32cbb2.overview || _0x32cbb2.desc || "";
                  }
                  if ((_0x32cbb2.airDate || _0x32cbb2.releaseDate || _0x32cbb2.firstAirDate) && !_0x42e357.airDate) {
                    _0x42e357.airDate = _0x32cbb2.airDate || _0x32cbb2.releaseDate || _0x32cbb2.firstAirDate || "";
                  }
                  if ((_0x32cbb2.runtime || _0x32cbb2.durationMinutes) && !_0x42e357.runtime) {
                    _0x42e357.runtime = _0x32cbb2.runtime || _0x32cbb2.durationMinutes || 0;
                  }
                  if ((_0x32cbb2.episodeNumber || _0x32cbb2.episode) && !_0x42e357.episodeNumber) {
                    _0x42e357.episodeNumber = _0x32cbb2.episodeNumber || _0x32cbb2.episode;
                  }
                }
              });
            }
          } catch (_0x2fd39d) {}
          window._cloudFolderPlaylist = {
            folderPath: _0x2914c3,
            files: _0x103370,
            currentIndex: _0x56f468,
            cloudType: _0x50e45e,
            sourceKey: _0x341bf3
          };
          const _0x2e04b7 = typeof window.cloudResolvePlayableUrlResilient === "function" ? window.cloudResolvePlayableUrlResilient : window.cloudResolvePlayableUrl;
          const _0x2baa88 = _0x2e04b7 ? await _0x2e04b7(_0x50e45e, _0x368f62, _0x2217ca, {
            authToken: _0x10fe39 || null,
            allowLogin: true,
            mode: "quickThenDeep"
          }) : null;
          const _0x5d3bcc = _0x2baa88 && _0x2baa88.url ? _0x2baa88.url : "";
          const _0x34cbe7 = _0x2baa88 && _0x2baa88.sourceUrl ? _0x2baa88.sourceUrl : _0x5d3bcc;
          if (_0x2baa88 && _0x2baa88.authToken) {
            _0x10fe39 = _0x2baa88.authToken;
            window.cloudAuthToken = _0x2baa88.authToken;
          }
          if (!_0x5d3bcc) {
            throw new Error("无法获取播放地址");
          }
          const _0x1c7282 = _0x2217ca.split("/").pop();
          const _0x96cdc7 = _0x1c7282.split(".").pop().toLowerCase();
          const _0x5d4ca5 = ["mp4", "mkv", "avi", "mov", "webm", "m4v", "ts", "m2ts", "flv", "wmv", "rmvb", "iso", "m3u8", "mpd"];
          const _0x4c9652 = _0x5d4ca5.includes(_0x96cdc7);
          if (_0x4c9652 && window.ipcRenderer && typeof window.ipcRenderer.invoke === "function") {
            try {
              const _0xff7249 = window.ipcRenderer;
              const _0x47c52a = await window._mpvGetInfoSafe();
              if (window._selectedEngineCanAttemptStart(_0x47c52a)) {
                const _0x59430c = _0x2f416e.dataset.savedTitle || _0x1c7282;
                const _0x493bd1 = {
                  title: _0x59430c
                };
                if (_0x2baa88 && Array.isArray(_0x2baa88.httpHeaders) && _0x2baa88.httpHeaders.length > 0) {
                  _0x493bd1.httpHeaders = [..._0x2baa88.httpHeaders];
                } else if (_0x368f62.username && _0x368f62.password && _0x4c3ae1(_0x5d3bcc, _0x368f62.url)) {
                  const _0x49586e = btoa(unescape(encodeURIComponent(_0x368f62.username + ":" + _0x368f62.password)));
                  _0x493bd1.httpHeaders = ["Authorization: Basic " + _0x49586e];
                }
                const _0x1c5394 = _0x2baa88 && Array.isArray(_0x2baa88.sourceHttpHeaders) ? [..._0x2baa88.sourceHttpHeaders] : _0x493bd1.httpHeaders ? [..._0x493bd1.httpHeaders] : [];
                if (_0x2e0887 > 0) {
                  _0x493bd1.startTime = _0x2e0887;
                }
                if (/\.iso(\?|$)/i.test(String(_0x2217ca || ""))) {
                  _0x493bd1.discImage = "iso";
                }
                const _0x153a6e = await _0xff7249.invoke("mpv-start", _0x5d3bcc, _0x493bd1);
                if (_0x153a6e && _0x153a6e.success) {
                  window.enterMpvModeUi(_0x2f416e.dataset.savedTitle || _0x1c7282);
                  window._currentVideoPath = _0x34cbe7;
                  window._mpvVideoPath = _0x34cbe7;
                  window._cloudVideoInfo = {
                    path: _0x2217ca,
                    name: _0x1c7282,
                    cloudType: _0x50e45e,
                    sourceKey: _0x341bf3,
                    _tmdbSourceKey: _0x341bf3,
                    isCloud: true,
                    _lastBrowseSnapshot: _0x2d2aeb
                  };
                  window._cloudAuthHeaders = _0x1c5394.length > 0 ? _0x1c5394.slice() : null;
                  if (_0x103370.length > 1) {
                    const _0x3fd649 = _0x103370.map(function (_0x29f2f9, _0x4df7e0) {
                      return {
                        title: _0x29f2f9.name,
                        url: _0x368f62.url + _0x185d75(_0x29f2f9.path),
                        cloudPath: _0x29f2f9.path,
                        sourceKey: _0x341bf3,
                        _tmdbSourceKey: _0x341bf3,
                        index: _0x4df7e0,
                        poster: _0x29f2f9.poster || null,
                        episodeStill: _0x29f2f9.episodeStill || null,
                        seasonPoster: _0x29f2f9.seasonPoster || null,
                        backdrop: _0x29f2f9.backdrop || null,
                        tmdbStillPath: _0x29f2f9.tmdbStillPath || null,
                        overview: _0x29f2f9.episodeOverview || _0x29f2f9.overview || _0x29f2f9.desc || "",
                        airDate: _0x29f2f9.airDate || _0x29f2f9.releaseDate || _0x29f2f9.firstAirDate || "",
                        runtime: Number(_0x29f2f9.runtime || _0x29f2f9.durationMinutes || 0) || 0,
                        episodeNumber: _0x29f2f9.episodeNumber || _0x29f2f9.episode || _0x4df7e0 + 1
                      };
                    });
                    const _0x4d2f44 = {
                      playlist: _0x3fd649,
                      currentIndex: _0x56f468,
                      type: "cloud",
                      cloudType: _0x50e45e,
                      sourceKey: _0x341bf3,
                      httpHeaders: _0x1c5394,
                      isEpisode: true,
                      seriesTitle: _0x2914c3.split("/").pop() || "云盘视频",
                      logoUrl: ""
                    };
                    window._mpvPlaylistInfo = _0x4d2f44;
                    window._currentEpisodeInfo = {
                      isEpisode: true,
                      playlistInfo: _0x4d2f44,
                      seriesTitle: _0x4d2f44.seriesTitle,
                      episodeIndex: _0x56f468,
                      totalEpisodes: _0x3fd649.length
                    };
                    window._mpvVideoSource = "cloud-mpv";
                    try {
                      try {
                        if (window.__openlistEnsureBasicAuthOnPlaylistInfo) {
                          window.__openlistEnsureBasicAuthOnPlaylistInfo(_0x4d2f44);
                        }
                      } catch (_0xb7f04c) {}
                      await _0xff7249.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x4d2f44) : _0x4d2f44);
                      if (window._debugLog) {
                        window._debugLog("[云盘历史] ✓ mpv-set-playlist-info 已调用");
                      }
                    } catch (_0x4a671e) {
                      console.warn("[云盘历史] mpv-set-playlist-info 调用失败:", _0x4a671e.message);
                    }
                    if (window.MpvController && typeof window.MpvController.activate === "function") {
                      window.MpvController.activate(_0x4d2f44);
                      if (window._debugLog) {
                        window._debugLog("[云盘历史] ✓ MpvController.activate 已调用");
                      }
                    }
                    console.log("[云盘历史] ★ 已设置MPV播放列表，共", _0x103370.length, "个文件，当前第", _0x56f468 + 1, "个");
                  } else {
                    const _0x1df754 = _0x2f416e.dataset.savedTitle || _0x1c7282;
                    const _0x1a7064 = Array.isArray(_0x103370) && _0x103370[_0x56f468] ? _0x103370[_0x56f468] : null;
                    const _0x5175bc = {
                      playlist: [{
                        url: _0x34cbe7,
                        title: _0x1df754,
                        index: 0,
                        cloudPath: _0x2217ca,
                        poster: _0x1a7064 && _0x1a7064.poster || null,
                        backdrop: _0x1a7064 && _0x1a7064.backdrop || null,
                        tmdbStillPath: _0x1a7064 && _0x1a7064.tmdbStillPath || null,
                        overview: "",
                        airDate: "",
                        runtime: 0,
                        episodeNumber: 1
                      }],
                      currentIndex: 0,
                      isEpisode: false,
                      seriesTitle: _0x1df754,
                      seasonNumber: 0,
                      httpHeaders: _0x1c5394,
                      logoUrl: "",
                      cloudType: _0x50e45e,
                      sourceKey: _0x341bf3
                    };
                    window._mpvPlaylistInfo = _0x5175bc;
                    window._currentEpisodeInfo = {
                      isEpisode: false,
                      playlistInfo: _0x5175bc,
                      seriesTitle: _0x1df754,
                      episodeIndex: 0,
                      totalEpisodes: 1
                    };
                    window._mpvVideoSource = "cloud-mpv";
                    try {
                      try {
                        if (window.__openlistEnsureBasicAuthOnPlaylistInfo) {
                          window.__openlistEnsureBasicAuthOnPlaylistInfo(_0x5175bc);
                        }
                      } catch (_0x51e97f) {}
                      await _0xff7249.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x5175bc) : _0x5175bc);
                    } catch (_0x481817) {
                      console.warn("[云盘历史] 单视频 mpv-set-playlist-info 调用失败:", _0x481817.message);
                    }
                    if (window.MpvController && typeof window.MpvController.activate === "function") {
                      window.MpvController.activate(_0x5175bc);
                    }
                  }
                  if (window._showToast) {
                    window._showToast("使用MPV播放: " + _0x1c7282, "🎬");
                  }
                  return;
                }
              }
            } catch (_0x4b5488) {
              console.warn("[云盘历史] MPV播放失败:", _0x4b5488);
            }
          }
          if (typeof window.cloudPlayFile === "function") {
            await window.cloudPlayFile(_0x2217ca, _0x2f416e.dataset.savedTitle || _0x1c7282, {
              cloudType: _0x50e45e,
              cfg: _0x368f62,
              authToken: _0x10fe39 || null,
              startTime: _0x2e0887,
              sourceKey: _0x341bf3,
              _tmdbSourceKey: _0x341bf3
            });
            return;
          }
          if (window._showToast) {
            window._showToast("MPV不可用，且未找到内置回退入口", "⚠️");
          }
        } catch (_0x5a7846) {
          console.error("[云盘历史] 播放失败:", _0x5a7846);
          if (window._showToast) {
            window._showToast("播放失败", "❌");
          }
        }
      };
    }
    const _0x56b22d = _0x2acece.querySelector("#cbhPlayBtn");
    const _0x1bd093 = _0x2acece.querySelector("#cbhRestartBtn");
    _0x56b22d.addEventListener("click", function () {
      const _0x15642a = _0x2acece.querySelector(".cbh-card.active");
      if (_0x15642a) {
        _0xc4d4fc(_0x15642a, false)();
      } else if (_0x53b7fa.length > 0) {
        const _0x44abf = _0x2acece.querySelector(".cbh-card");
        if (_0x44abf) {
          _0xc4d4fc(_0x44abf, false)();
        }
      }
    });
    _0x1bd093.addEventListener("click", function () {
      const _0x520c94 = _0x2acece.querySelector(".cbh-card.active");
      if (_0x520c94) {
        _0xc4d4fc(_0x520c94, true)();
      } else if (_0x53b7fa.length > 0) {
        const _0x17374a = _0x2acece.querySelector(".cbh-card");
        if (_0x17374a) {
          _0xc4d4fc(_0x17374a, true)();
        }
      }
    });
    function _0x108104(_0x329f4a) {
      _0x35d20c = _0x329f4a;
      const _0x3debd2 = _0x2acece.querySelector("#cbhList");
      const _0x2e447f = _0x19cfca(_0x53b7fa, _0x329f4a);
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3debd2, _0x2e447f, "set", "I_CLOUD_BROWSER")) {
        _0x3debd2.innerHTML = _0x2e447f;
      }
      _0x29941e();
      _0xa591ef();
      setTimeout(_0x66f671, 0);
      _0x2acece.querySelectorAll(".cbh-filter-btn").forEach(function (_0x3d43e3) {
        _0x3d43e3.classList.toggle("active", _0x3d43e3.dataset.filter === _0x329f4a);
      });
      const _0x398abc = _0x2acece.querySelectorAll(".cbh-card");
      const _0x336bb4 = _0x2acece.querySelector(".cbh-count-value");
      if (_0x336bb4) {
        _0x336bb4.textContent = _0x398abc.length;
      }
      if (_0x398abc.length > 0) {
        _0x398abc[0].classList.add("active");
        _0x5614b1(_0x398abc[0]);
      }
    }
    _0x2acece.querySelectorAll(".cbh-filter-btn").forEach(function (_0x4d1ad4) {
      _0x4d1ad4.addEventListener("click", function () {
        _0x108104(_0x4d1ad4.dataset.filter);
      });
    });
    _0x2acece.querySelectorAll(".cbh-time-node").forEach(function (_0x118cb3) {
      _0x118cb3.addEventListener("click", function () {
        _0x2acece.querySelectorAll(".cbh-time-node").forEach(function (_0xef3a4f) {
          _0xef3a4f.classList.remove("active");
        });
        _0x118cb3.classList.add("active");
      });
    });
    function _0xa591ef() {
      _0x2acece.querySelectorAll(".cbh-card-delete").forEach(function (_0x2fe8e2) {
        _0x2fe8e2.addEventListener("click", function (_0x34569b) {
          _0x34569b.stopPropagation();
          const _0x3f523a = _0x2fe8e2.closest(".cbh-card");
          const _0x106a08 = _0x3f523a && _0x3f523a.dataset.cloudPath || _0x2fe8e2.dataset.cloudPath;
          const _0x24ff98 = _0x3f523a && _0x3f523a.dataset.cloudType || "";
          const _0x2ff978 = _0x3f523a && _0x3f523a.dataset.cloudSourceKey || "";
          if (_0x106a08 && window.pwDeleteCloudHistoryItem) {
            window.pwDeleteCloudHistoryItem(_0x106a08, _0x24ff98, _0x2ff978);
            _0x3f523a.style.transform = "translateX(100px)";
            _0x3f523a.style.opacity = "0";
            setTimeout(function () {
              _0x3f523a.remove();
              const _0x22022c = _0x2acece.querySelectorAll(".cbh-card").length;
              const _0x43b5aa = _0x2acece.querySelector(".cbh-count-value");
              if (_0x43b5aa) {
                _0x43b5aa.textContent = _0x22022c;
              }
              if (_0x22022c === 0) {
                var _0x342ad2 = _0x2acece.querySelector("#cbhList");
                var _0x52d9c8 = "<div class=\"cbh-empty-list\">暂无记录</div>";
                if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x342ad2, _0x52d9c8, "set", "I_CLOUD_BROWSER")) {
                  _0x342ad2.innerHTML = _0x52d9c8;
                }
                _0x3f241c.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 340 510'%3E%3Crect fill='%231a1a1a' width='340' height='510'/%3E%3C/svg%3E";
                _0x56c401.textContent = "暂无记录";
                _0x229f36.textContent = "";
                _0x17af93.textContent = "";
                _0x4c49b9.style.display = "none";
                _0xfed241.style.display = "none";
                _0x4aa547.style.width = "0%";
              } else {
                const _0xba2d0b = _0x2acece.querySelector(".cbh-card");
                if (_0xba2d0b) {
                  _0xba2d0b.classList.add("active");
                  _0x5614b1(_0xba2d0b);
                }
              }
            }, 300);
          }
        });
      });
    }
    _0xa591ef();
    const _0x5ab7ca = _0x2acece.querySelector(".cbh-clear-btn");
    if (_0x5ab7ca) {
      _0x5ab7ca.addEventListener("click", function () {
        if (window.pwClearCloudHistory) {
          window.pwClearCloudHistory();
          var _0x191e69 = _0x2acece.querySelector("#cbhList");
          var _0x5d0e15 = "<div class=\"cbh-empty-list\">暂无记录</div>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x191e69, _0x5d0e15, "set", "I_CLOUD_BROWSER")) {
            _0x191e69.innerHTML = _0x5d0e15;
          }
          const _0x476a32 = _0x2acece.querySelector(".cbh-count-value");
          if (_0x476a32) {
            _0x476a32.textContent = "0";
          }
          _0x3f241c.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 340 510'%3E%3Crect fill='%231a1a1a' width='340' height='510'/%3E%3C/svg%3E";
          _0x56c401.textContent = "暂无记录";
          _0x229f36.textContent = "";
          _0x17af93.textContent = "";
          _0x4c49b9.style.display = "none";
          _0xfed241.style.display = "none";
          _0x4aa547.style.width = "0%";
        }
      });
    }
    _0x2acece.querySelectorAll(".cbh-close").forEach(function (_0x502995) {
      _0x502995.addEventListener("click", function () {
        _0x2acece.remove();
        _0x13f96f.remove();
        document.removeEventListener("mousemove", _0x1ad0eb);
      });
    });
    _0x2acece.addEventListener("click", function (_0x15da66) {
      if (_0x15da66.target === _0x2acece) {
        _0x2acece.remove();
        _0x13f96f.remove();
        document.removeEventListener("mousemove", _0x1ad0eb);
      }
    });
    function _0x30ec8e(_0x3ccf72) {
      if (_0x3ccf72.key === "Escape") {
        _0x2acece.remove();
        _0x13f96f.remove();
        document.removeEventListener("mousemove", _0x1ad0eb);
        document.removeEventListener("keydown", _0x30ec8e);
      }
    }
    document.addEventListener("keydown", _0x30ec8e);
    async function _0x66f671() {
      const _0x50b542 = _0x2acece.querySelectorAll(".cbh-card");
      for (const _0x524b43 of _0x50b542) {
        try {
          const _0x26a982 = _0x524b43.dataset.cloudPath;
          const _0x3eaf18 = _0x524b43.dataset.cloudType || "cd2";
          const _0x589584 = _0x3eaf18 === "local" ? _0x57e021("local", null, null) : _0x524b43.dataset.cloudSourceKey || "";
          const _0x1471c8 = _0x524b43.dataset.filename || _0x26a982.split("/").pop();
          if (!_0x1471c8 || !_0x26a982 || !_0x589584) {
            continue;
          }
          if (typeof window.cbGetTMDBInfo === "function") {
            const _0x353f44 = await window.cbGetTMDBInfo(_0x1471c8, _0x26a982, false, _0x589584, undefined, false, _0x3eaf18);
            if (_0x353f44 && _0x353f44.poster) {
              const _0x1866ae = _0x524b43.querySelector(".cbh-card-poster");
              if (_0x1866ae) {
                _0x1866ae.src = _0x353f44.poster.replace("/w500/", "/w200/");
              }
              if (_0x524b43.classList.contains("active")) {
                _0x3f241c.src = _0x353f44.poster;
              }
            }
          }
        } catch (_0x6f4a43) {
          console.warn("[云盘历史] TMDB加载失败:", _0x6f4a43);
        }
      }
    }
    setTimeout(_0x66f671, 100);
  }
  function _0x50fa07() {
    if (typeof window.cd2ShowConfigDialog === "function") {
      window.cd2ShowConfigDialog();
    } else if (typeof cd2ShowConfigDialog === "function") {
      cd2ShowConfigDialog();
    }
  }
  function _0x2f5187() {
    const _0x13bb50 = window.cbCurrentHero;
    if (!_0x13bb50) {
      if (window._showToast) {
        window._showToast("请先选择视频", "⚠️");
      }
      return;
    }
    _0x6e200f(_0x13bb50);
  }
  function _0xc80c00(_0x497838, _0x568584) {
    var _0x4ddd4a = "";
    if (_0x497838 == null) {
      _0x4ddd4a = "";
    } else if (typeof _0x497838 === "string") {
      _0x4ddd4a = _0x497838;
    } else if (_0x497838 && _0x497838.message) {
      _0x4ddd4a = String(_0x497838.message);
    } else {
      try {
        _0x4ddd4a = String(_0x497838);
      } catch (_0x116ac7) {
        _0x4ddd4a = "";
      }
    }
    var _0x5d713d = _0x4ddd4a.toLowerCase();
    if (_0x5d713d.indexOf("superseded") >= 0 || _0x5d713d.indexOf("closed during load") >= 0) {
      return "";
    }
    if (_0x4ddd4a.indexOf("MPV未安装") >= 0) {
      return "MPV 播放器未安装。请前往设置 → MPV 配置 → 安装 MPV 后再播放";
    }
    if (_0x4ddd4a.indexOf("MPV未连接") >= 0) {
      return "MPV 进程未启动，请稍候重试";
    }
    if (_0x4ddd4a.indexOf("无法连接到MPV") >= 0) {
      return "MPV IPC 通道连接失败，请重启播放器后重试";
    }
    if (_0x4ddd4a.indexOf("IPC连接已关闭") >= 0) {
      return "MPV 已意外关闭，请重新发起播放";
    }
    if (_0x4ddd4a.indexOf("MPV已关闭") >= 0) {
      return "MPV 已意外关闭，请重新发起播放";
    }
    if (_0x4ddd4a.indexOf("命令超时") >= 0) {
      return "MPV 响应超时，可能正在加载大文件，请稍候";
    }
    if (_0x4ddd4a.indexOf("无效的MPV路径") >= 0) {
      return "MPV 路径无效，请前往设置重新选择 MPV 程序";
    }
    if (_0x4ddd4a.indexOf("MPV播放引擎不可用") >= 0) {
      return "MPV 播放引擎未就绪，请重启播放器";
    }
    if (_0x5d713d.indexOf("econnrefused") >= 0) {
      return "无法连接到媒体服务器（连接被拒绝），请检查服务器是否在线";
    }
    if (_0x5d713d.indexOf("ehostunreach") >= 0) {
      return "网络无法到达服务器，请检查网络连接";
    }
    if (_0x5d713d.indexOf("enetunreach") >= 0) {
      return "网络无法到达服务器，请检查网络连接";
    }
    if (_0x5d713d.indexOf("etimedout") >= 0) {
      return "连接服务器超时，请检查网络或服务器状态";
    }
    if (_0x5d713d.indexOf("timed out") >= 0 || _0x5d713d.indexOf("timeout") >= 0) {
      return "读取媒体源超时（上游响应超过时限），请稍后重试";
    }
    if (_0x5d713d.indexOf("econnreset") >= 0) {
      return "与服务器的连接被中断，请重试";
    }
    if (_0x5d713d.indexOf("enotfound") >= 0 || _0x5d713d.indexOf("getaddrinfo") >= 0) {
      return "找不到服务器地址，请检查服务器域名/IP 是否正确";
    }
    if (_0x5d713d.indexOf("eaddrnotavail") >= 0) {
      return "服务器地址不可用，请检查配置";
    }
    if (_0x4ddd4a.indexOf("网络错误") >= 0) {
      return "网络异常，请检查网络连接";
    }
    if (_0x4ddd4a.indexOf("请求超时") >= 0) {
      return "请求服务器超时，请检查网络";
    }
    if (_0x4ddd4a.indexOf("401") >= 0 || _0x5d713d.indexOf("unauthorized") >= 0) {
      return "服务器拒绝访问：认证失败，请重新登录";
    }
    if (_0x4ddd4a.indexOf("403") >= 0 || _0x5d713d.indexOf("forbidden") >= 0) {
      return "服务器拒绝访问：当前用户无权限访问此文件";
    }
    if (_0x4ddd4a.indexOf("404") >= 0 || _0x5d713d.indexOf("not found") >= 0) {
      return "视频文件不存在或已被删除";
    }
    if (_0x4ddd4a.indexOf("500") >= 0 || _0x5d713d.indexOf("internal server error") >= 0) {
      return "媒体服务器内部错误，请联系管理员";
    }
    if (_0x4ddd4a.indexOf("502") >= 0 || _0x4ddd4a.indexOf("503") >= 0 || _0x4ddd4a.indexOf("504") >= 0) {
      return "媒体服务器暂不可用，请稍后重试";
    }
    if (_0x4ddd4a.indexOf("白名单") >= 0 || _0x5d713d.indexOf("whitelist") >= 0) {
      return "源已被服务器白名单限制访问";
    }
    if (_0x4ddd4a.indexOf("MOVE失败") >= 0) {
      return "操作失败：服务器拒绝该操作";
    }
    if (_0x4ddd4a.indexOf("目标已存在") >= 0) {
      return "操作失败：目标名称已存在";
    }
    if (_0x4ddd4a.indexOf("未找到配置") >= 0) {
      return "云盘未配置，请先完成连接配置";
    }
    if (!_0x4ddd4a) {
      return "播放失败：未知错误";
    }
    return "播放失败：" + _0x4ddd4a;
  }
  async function _0x59157d(_0x4a2a2b, _0x3670a3, _0x284acf, _0x534826) {
    if (!window.PolarisStrm || typeof window.PolarisStrm.resolve !== "function") {
      throw new Error("STRM 统一解析器尚未就绪");
    }
    _0x534826 = _0x534826 || {};
    return await window.PolarisStrm.resolve({
      pointerPath: _0x4a2a2b,
      pointerUrl: _0x534826.pointerUrl || _0x534826.resourceUrl || "",
      sourceType: _0x3670a3,
      cfg: _0x284acf || {},
      sourceKey: _0x534826.sourceKey || ""
    });
  }
  async function _0x14c6c5(_0x4898ea, _0x30c133, _0x1c7e15, _0x322ec6) {
    try {
      var _0x18d742 = await _0x59157d(_0x4898ea, _0x30c133, _0x1c7e15, _0x322ec6);
      if (_0x18d742 && _0x18d742.target) {
        return _0x18d742.target.playUrl;
      } else {
        return "";
      }
    } catch (_0x3ce9b8) {
      console.warn("[STRM] 统一解析失败:", _0x3ce9b8 && _0x3ce9b8.code || "STRM_FAILED", _0x3ce9b8 && _0x3ce9b8.message || "未知错误");
      return "";
    }
  }
  function _0x4719a4(_0x311d1a, _0x47dc12, _0x442ae8) {
    try {
      var _0x2d4ef7 = String(_0x311d1a || "").replace(/\\/g, "/");
      if (_0x2d4ef7.indexOf("//") !== 0) {
        return "";
      }
      var _0x36db88 = _0x2d4ef7.slice(2).split("/").filter(Boolean);
      if (_0x36db88.length < 2) {
        return "";
      }
      var _0x24a285 = _0x36db88.slice(1);
      if (_0x24a285.length && String(_0x24a285[0]).toLowerCase() === "davwwwroot") {
        _0x24a285 = _0x24a285.slice(1);
      }
      if (String(_0x47dc12 || "").toLowerCase() === "openlist") {
        var _0x31e787 = _0x442ae8 && typeof _0x442ae8.configFor === "function" ? _0x442ae8.configFor("openlist") : null;
        var _0x1489ea = !!_0x31e787 && !!/\/dav$/i.test(String(_0x31e787.url || "").replace(/\/+$/, ""));
        if (_0x1489ea && _0x24a285.length && String(_0x24a285[0]).toLowerCase() === "dav") {
          _0x24a285 = _0x24a285.slice(1);
        }
      }
      if (_0x24a285.length) {
        return "/" + _0x24a285.join("/");
      } else {
        return "";
      }
    } catch (_0x5c8b58) {
      return "";
    }
  }
  async function _0x53d32c(_0x1f47d2, _0x5d68c0) {
    var _0x2ab9b0 = window.PolarisMountBinding;
    var _0x13c5cd = _0x2ab9b0 && typeof _0x2ab9b0.configFor === "function" ? _0x2ab9b0.configFor(_0x1f47d2) : null;
    if (!_0x13c5cd || !_0x13c5cd.url) {
      return {
        ok: false,
        status: 0,
        message: "云盘账号未配置"
      };
    }
    if (!window.ipcRenderer || typeof window.ipcRenderer.invoke !== "function") {
      return {
        ok: false,
        status: 0,
        message: "IPC 不可用"
      };
    }
    var _0x21dace = _0x2ab9b0 && typeof _0x2ab9b0.normalizeRemoteRoot === "function" ? _0x2ab9b0.normalizeRemoteRoot(_0x5d68c0) : String(_0x5d68c0 || "");
    var _0x4e4e39 = _0x21dace ? _0x21dace.split("/").map(function (_0x37b5f7) {
      if (_0x37b5f7) {
        return encodeURIComponent(_0x37b5f7);
      } else {
        return "";
      }
    }).join("/") : "";
    var _0x2eaf36 = String(_0x13c5cd.url).replace(/\/+$/, "") + _0x4e4e39 + "/";
    var _0x5d7128 = null;
    try {
      _0x5d7128 = await window.ipcRenderer.invoke("webdav-propfind", {
        url: _0x2eaf36,
        username: _0x13c5cd.username || "",
        password: _0x13c5cd.password || "",
        depth: "0",
        timeoutMs: 15000
      });
    } catch (_0x4b5e2f) {
      return {
        ok: false,
        status: 0,
        message: _0x4b5e2f && _0x4b5e2f.message || "请求失败"
      };
    }
    var _0x1f5785 = _0x5d7128 && typeof _0x5d7128.status === "number" ? _0x5d7128.status : 0;
    if (_0x5d7128 && _0x5d7128.success) {
      _0x195ab3(_0x2eaf36, _0x1f5785);
    }
    if (_0x5d7128 && _0x5d7128.success && (_0x1f5785 === 200 || _0x1f5785 === 207)) {
      return {
        ok: true,
        status: _0x1f5785,
        message: ""
      };
    }
    var _0x3fa219 = _0x1f5785 === 401 ? "认证失败（HTTP 401）" : _0x1f5785 === 429 && _0x1f47d2 === "openlist" ? _0x2e2701 : _0x1f5785 === 404 ? "远端根目录不存在（HTTP 404）" : _0x1f5785 ? "HTTP " + _0x1f5785 : _0x5d7128 && _0x5d7128.error || "无法连接";
    return {
      ok: false,
      status: _0x1f5785,
      message: _0x3fa219
    };
  }
  var _0x4bd2a3 = null;
  var _0x15e60d = Object.create(null);
  async function _0x1472e4(_0x2388fd, _0x1cd5a3, _0x295943, _0x541c7b) {
    var _0xb17ba1 = window.PolarisMountBinding;
    if (!_0xb17ba1 || !_0x2388fd) {
      return false;
    }
    var _0x1e8b69 = _0x15e60d[_0x2388fd] = (_0x15e60d[_0x2388fd] || 0) + 1;
    function _0x469833() {
      return _0x15e60d[_0x2388fd] !== _0x1e8b69;
    }
    if (!_0x1cd5a3) {
      if (_0x4bd2a3 && _0x4bd2a3.letter === _0x2388fd) {
        _0x4bd2a3.finish(false);
      }
      _0xb17ba1.setEnabled(_0x2388fd, false);
      if (window._showToast) {
        window._showToast(_0x2388fd + " 已关闭云盘加速", "ℹ️");
      }
      return true;
    }
    var _0x214d70 = _0xb17ba1.get(_0x2388fd);
    if (_0x214d70 && _0x214d70.cloudType) {
      _0xb17ba1.setEnabled(_0x2388fd, true);
      if (window._showToast) {
        window._showToast(_0x2388fd + " 已开启云盘加速 · " + _0x214d70.cloudType + " " + (_0x214d70.remoteRoot || "/"), "✅");
      }
      return true;
    }
    var _0x480b97 = null;
    try {
      var _0x897be5 = await _0xb17ba1.fetchCd2DriveMap();
      if (_0x897be5 && Object.prototype.hasOwnProperty.call(_0x897be5, _0x2388fd)) {
        _0x480b97 = _0x897be5[_0x2388fd];
        var _0x35e129 = await _0x53d32c("cd2", _0x480b97);
        if (_0x469833()) {
          return false;
        }
        if (_0x35e129.ok) {
          _0xb17ba1.set(_0x2388fd, {
            cloudType: "cd2",
            remoteRoot: _0x480b97,
            enabled: true,
            source: "cd2-api"
          });
          if (window._showToast) {
            window._showToast(_0x2388fd + " 已自动绑定 CloudDrive2 · " + (_0x480b97 || "/"), "✅");
          }
          return true;
        }
        if (window._showToast) {
          window._showToast("CloudDrive2 挂载表给出的根目录在 WebDAV 下不可达（" + _0x35e129.message + "），请手动确认远端根目录", "⚠️");
        }
      }
    } catch (_0x53217f) {
      console.log("[挂载盘加速] 自动预填不可用, 转手动绑定:", _0x53217f && _0x53217f.message);
    }
    if (_0x469833()) {
      return false;
    }
    return await _0x1db87e(_0x2388fd, _0x295943, _0x541c7b, _0x480b97);
  }
  function _0x1db87e(_0x19a37a, _0x10131b, _0x462bf2, _0x5680ac) {
    return new Promise(function (_0x473fd8) {
      var _0x2c21c6 = window.PolarisMountBinding;
      var _0xa1d7a7 = _0x10131b && _0x10131b.parentNode ? _0x10131b : null;
      if (!_0xa1d7a7) {
        _0x473fd8(false);
        return;
      }
      if (_0x4bd2a3) {
        _0x4bd2a3.finish(false);
      }
      var _0x58e5c7 = ["cd2", "openlist", "webdav"].filter(function (_0x4c22c0) {
        return !!_0x2c21c6.configFor(_0x4c22c0);
      });
      if (!_0x58e5c7.length) {
        if (window._showToast) {
          window._showToast("请先在设置里配置云盘账号，再开启加速", "⚠️");
        }
        _0x473fd8(false);
        return;
      }
      var _0x51a361 = _0x5680ac != null && String(_0x5680ac) !== "" ? String(_0x5680ac) : _0x4719a4(_0x462bf2, _0x58e5c7[0], _0x2c21c6);
      var _0x204b83 = _0x51a361;
      var _0x33d87b = document.createElement("div");
      _0x33d87b.id = "cbDriveBindPanel";
      _0x33d87b.className = "cb-drive-bind-panel";
      _0x33d87b.innerHTML = "<div class=\"cb-drive-bind-title\">" + _0x19a37a + " 绑定到云盘</div><div class=\"cb-drive-bind-row\"><span class=\"cb-drive-bind-label\">云盘账号</span><select class=\"cb-drive-bind-select\">" + _0x58e5c7.map(function (_0x546ddf) {
        return "<option value=\"" + _0x546ddf + "\">" + _0x546ddf.toUpperCase() + "</option>";
      }).join("") + "</select></div><div class=\"cb-drive-bind-row\"><span class=\"cb-drive-bind-label\">远端根目录</span><input class=\"cb-drive-bind-input\" type=\"text\" placeholder=\"/\" value=\"" + String(_0x51a361).replace(/"/g, "&quot;") + "\"></div><div class=\"cb-drive-bind-hint\">这块盘的根，对应云盘上的哪个目录。填 / 表示对应云盘根目录。</div><div class=\"cb-drive-bind-actions\"><button type=\"button\" class=\"cb-drive-bind-btn cb-drive-bind-cancel\">取消</button><button type=\"button\" class=\"cb-drive-bind-btn cb-drive-bind-ok\">确定</button></div>";
      _0x33d87b.addEventListener("click", function (_0x44216b) {
        _0x44216b.stopPropagation();
      });
      _0xa1d7a7.parentNode.insertBefore(_0x33d87b, _0xa1d7a7.nextSibling);
      var _0x41bd87 = false;
      function _0x5d4326(_0x545515) {
        if (_0x41bd87) {
          return;
        }
        _0x41bd87 = true;
        if (_0x4bd2a3 && _0x4bd2a3.finish === _0x5d4326) {
          _0x4bd2a3 = null;
        }
        try {
          _0x33d87b.remove();
        } catch (_0x51cb40) {}
        _0x473fd8(_0x545515);
      }
      _0x4bd2a3 = {
        letter: _0x19a37a,
        finish: _0x5d4326
      };
      _0x33d87b.querySelector(".cb-drive-bind-select").addEventListener("change", function () {
        var _0x21ae2f = _0x33d87b.querySelector(".cb-drive-bind-input");
        if (!_0x21ae2f || _0x21ae2f.value !== _0x204b83) {
          return;
        }
        _0x204b83 = _0x4719a4(_0x462bf2, this.value, _0x2c21c6);
        _0x21ae2f.value = _0x204b83;
      });
      _0x33d87b.querySelector(".cb-drive-bind-cancel").addEventListener("click", function () {
        _0x5d4326(false);
      });
      _0x33d87b.querySelector(".cb-drive-bind-ok").addEventListener("click", async function () {
        var _0x4f8381 = this;
        var _0x5078bd = _0x33d87b.querySelector(".cb-drive-bind-select").value;
        var _0x53b55d = _0x33d87b.querySelector(".cb-drive-bind-input").value;
        _0x4f8381.disabled = true;
        var _0x5b71f2 = await _0x53d32c(_0x5078bd, _0x53b55d);
        _0x4f8381.disabled = false;
        if (_0x41bd87) {
          return;
        }
        if (!_0x5b71f2.ok) {
          if (window._showToast) {
            window._showToast("远端根目录校验未通过：" + _0x5b71f2.message + "，未保存绑定", "⚠️");
          }
          return;
        }
        var _0x23f4f5 = _0x2c21c6.set(_0x19a37a, {
          cloudType: _0x5078bd,
          remoteRoot: _0x53b55d,
          enabled: true,
          source: "manual"
        });
        if (!_0x23f4f5) {
          if (window._showToast) {
            window._showToast("绑定信息无效，请检查云盘账号", "⚠️");
          }
          _0x5d4326(false);
          return;
        }
        if (window._showToast) {
          window._showToast(_0x19a37a + " 已开启云盘加速 · " + _0x5078bd + " " + (_0x23f4f5.remoteRoot || "/"), "✅");
        }
        _0x5d4326(true);
      });
    });
  }
  function _0x6e200f(_0x3e9201) {
    if (!_0x3e9201 || !_0x3e9201.path) {
      if (window._showToast) {
        window._showToast("无法播放: 缺少视频路径", "⚠️");
      }
      return false;
    }
    _0x51de71 = {
      path: String(_0x3e9201.path),
      until: Date.now() + 15000
    };
    const _0x246d44 = String(_0x3e9201.cloudType || _0x3e9201._cloudType || _0x99b214 || "").toLowerCase();
    const _0x571ff3 = function () {
      try {
        return typeof _0x39e940 === "function" && _0x39e940()[_0x246d44] || null;
      } catch (_0x4dc83c) {
        return null;
      }
    }();
    const _0x5c51ee = _0x246d44 === "local";
    const _0xcbebfc = String(_0x3e9201.accountSourceKey || (!_0x5c51ee ? _0x3e9201._tmdbSourceKey || _0x3e9201.sourceKey || "" : ""));
    const _0x38b7e2 = _0x5c51ee && /^[a-zA-Z]:[\\/]/.test(String(_0x3e9201.path || "")) ? String(_0x3e9201.path).charAt(0).toUpperCase() + ":\\" : "";
    const _0x2e53c6 = String(_0x3e9201.storageRootKey || _0x3e9201._diskKey || (_0x5c51ee ? _0x38b7e2 || _0x3e9201.sourceKey || _0x3e9201._tmdbSourceKey || "" : ""));
    let _0x31a11d = "";
    try {
      _0x31a11d = String(_0x57e021(_0x246d44, _0x571ff3, _0x3e9201) || "");
    } catch (_0x418220) {}
    if (!_0x5c51ee && _0xcbebfc && (!_0x31a11d || _0xcbebfc !== _0x31a11d)) {
      if (window._showToast) {
        window._showToast("该视频属于另一云盘配置，请切回对应账户后播放", "⚠️");
      }
      return false;
    }
    const _0x43faf4 = _0x5c51ee ? "" : _0xcbebfc || _0x31a11d;
    const _0x14b7e7 = _0x5c51ee ? _0x2e53c6 || _0x31a11d : _0x43faf4;
    const _0x3e9a8e = _0x5c51ee ? _0x31a11d || _0x14b7e7 : _0x14b7e7;
    const _0x32ac19 = function () {
      if (_0x3e9201._historyBrowseSnapshot && _0x3e9201._historyBrowseSnapshot.path) {
        return _0x3e9201._historyBrowseSnapshot.path;
      }
      try {
        return (typeof _0x50de36 !== "undefined" ? _0x50de36 : window.cbCurrentPath) || null;
      } catch (_0x32caf4) {
        return null;
      }
    }();
    if (_0x3e9201.startTime === undefined && typeof window.pwLookupFileResume === "function") {
      const _0x4a8b39 = window.pwLookupFileResume({
        cloudType: _0x246d44,
        path: _0x3e9201.path,
        sourceKey: _0x14b7e7,
        accountSourceKey: _0x43faf4,
        storageRootKey: _0x2e53c6
      });
      if (_0x4a8b39 > 0) {
        _0x3e9201 = Object.assign({}, _0x3e9201, {
          startTime: _0x4a8b39
        });
      }
    }
    const _0x32b772 = typeof _0x3e9201.startTime === "number" && _0x3e9201.startTime > 5 ? " · 从 " + function (_0x14b1f1) {
      _0x14b1f1 = Math.floor(_0x14b1f1);
      const _0xa985a3 = Math.floor(_0x14b1f1 / 3600);
      const _0x2d4ee3 = Math.floor(_0x14b1f1 % 3600 / 60);
      const _0x426ced = _0x14b1f1 % 60;
      return (_0xa985a3 > 0 ? _0xa985a3 + ":" + String(_0x2d4ee3).padStart(2, "0") : String(_0x2d4ee3)) + ":" + String(_0x426ced).padStart(2, "0");
    }(_0x3e9201.startTime) + " 继续" : "";
    try {
      if (typeof window._pwRecordMpvLaunchOrigin === "function") {
        window._pwRecordMpvLaunchOrigin();
      }
    } catch (_0x3631a2) {}
    try {
      window._cloudVideoInfo = null;
    } catch (_0x59c28d) {}
    try {
      window._cloudAuthHeaders = null;
    } catch (_0x191a71) {}
    try {
      window._cloudFolderPlaylist = null;
    } catch (_0x454c0c) {}
    function _0x5087ae(_0x499cee, _0xb577f6, _0x41ba69, _0xaf809e) {
      var _0x2eb21a = _0x14b7e7;
      try {
        window._cloudVideoInfo = {
          path: _0x3e9201.path,
          name: _0xb577f6 || (_0x3e9201.path || "").split(/[\/\\]/).pop() || "Video",
          cloudType: _0x499cee,
          sourceKey: _0x2eb21a,
          _tmdbSourceKey: _0x3e9a8e,
          accountSourceKey: _0x43faf4,
          storageRootKey: _0x2e53c6,
          isCloud: true,
          _lastBrowseSnapshot: {
            cloudType: _0x499cee || _0x246d44 || null,
            path: _0x32ac19
          }
        };
      } catch (_0x4632df) {}
      try {
        if (window.pwAddToCloudHistory) {
          window.pwAddToCloudHistory(Object.assign({
            title: _0xb577f6,
            cloudPath: _0x3e9201.path,
            cloudType: _0x499cee,
            sourceKey: _0x2eb21a,
            accountSourceKey: _0x43faf4,
            storageRootKey: _0x2e53c6,
            videoUrl: _0x41ba69 || _0x3e9201.path,
            progress: 0,
            duration: 0,
            currentTime: 0,
            updatedAt: Date.now()
          }, _0xaf809e || {}));
        }
      } catch (_0x29c20b) {}
      try {
        if (_0x3e9201._libraryWall) {
          window._mpvVideoSource = "lib-cloud-mpv";
        }
      } catch (_0x559010) {}
    }
    if (window.PolarisStrm && window.PolarisStrm.isPointer(_0x3e9201.path) && !_0x3e9201._strmResolved) {
      if (window._showToast) {
        window._showToast("正在解析 STRM...", "🎬");
      }
      _0x59157d(_0x3e9201.path, _0x246d44, _0x571ff3, {
        pointerUrl: _0x3e9201.dlnaUrl || _0x3e9201.url || "",
        sourceKey: _0x14b7e7
      }).then(function (_0x131c1e) {
        _0x6e200f(Object.assign({}, _0x3e9201, {
          _strmResolved: _0x131c1e,
          _strmPlayUrl: _0x131c1e.target.playUrl,
          _strmHttpHeaders: Array.isArray(_0x131c1e.target.httpHeaders) ? _0x131c1e.target.httpHeaders.slice() : [],
          _strmPointerUrl: _0x3e9201.dlnaUrl || _0x3e9201.url || ""
        }));
      }).catch(function (_0x275f74) {
        var _0x50a6b9 = window.PolarisStrm.toUserMessage(_0x275f74);
        console.warn("[CloudBrowser-STRM] 解析失败:", _0x275f74 && _0x275f74.code || "STRM_FAILED", _0x50a6b9);
        if (window._showToast) {
          window._showToast(_0x50a6b9, "⚠️");
        }
      });
      return true;
    }
    const _0x3a06a8 = _0x3e9201._strmResolved || null;
    const _0x5e3562 = _0x3a06a8 && _0x3a06a8.target && _0x3a06a8.target.playUrl || _0x3e9201.path;
    const _0x4777ed = _0x3a06a8 && _0x3a06a8.target && Array.isArray(_0x3a06a8.target.httpHeaders) ? _0x3a06a8.target.httpHeaders.slice() : [];
    if (_0x246d44 === "smb") {
      const _0x5a6cc5 = _0x3e9201.name || _0x3e9201.title || _0x3e9201.path.split(/[\/\\]/).pop();
      if (window._showToast) {
        window._showToast("正在播放: " + _0x5a6cc5 + _0x32b772, "▶️");
      }
      if (window.ipcRenderer && window.ipcRenderer.invoke) {
        (async () => {
          let _0x53e0c2 = [];
          try {
            const _0x38ab1f = _0x3e9201.path.substring(0, _0x3e9201.path.lastIndexOf("\\"));
            const _0x5ba49a = await window.ipcRenderer.invoke("nas-smb-list", _0x38ab1f);
            if (_0x5ba49a && _0x5ba49a.success && Array.isArray(_0x5ba49a.items) && typeof window._pwBuildSidecarSubtitleInfos === "function") {
              _0x53e0c2 = window._pwBuildSidecarSubtitleInfos({
                name: _0x5a6cc5,
                path: _0x3e9201.path
              }, _0x5ba49a.items);
            }
          } catch (_0x429b1a) {
            console.warn("[CloudBrowser-SMB] 同目录字幕扫描失败:", _0x429b1a);
          }
          if (_0x53e0c2.length > 0) {
            console.log("[CloudBrowser-SMB] 同目录字幕匹配:", _0x53e0c2.length, "条");
          }
          const _0x2d9fb5 = _0x53e0c2.length > 0 ? {
            subAuto: "no",
            subtitleFile: _0x53e0c2[0].url,
            subtitleInfos: _0x53e0c2.slice(1)
          } : {};
          if (_0x4777ed.length) {
            _0x2d9fb5.httpHeaders = _0x4777ed.slice();
          }
          var _0x214602 = typeof window._kopResolveDiscTarget === "function" ? await window._kopResolveDiscTarget(_0x5e3562 || "") : /\.iso$/i.test(_0x5e3562 || "") ? {
            url: "bd://longest",
            discOpts: {
              blurayIso: _0x5e3562
            }
          } : {
            url: _0x5e3562,
            discOpts: null
          };
          if (_0x214602.discOpts) {
            Object.assign(_0x2d9fb5, _0x214602.discOpts);
          }
          if (typeof _0x3e9201.startTime === "number" && _0x3e9201.startTime > 0) {
            _0x2d9fb5.startTime = _0x3e9201.startTime;
          }
          window.ipcRenderer.invoke("mpv-start", _0x214602.url, _0x2d9fb5).then(function (_0x619bad) {
            if (_0x619bad && _0x619bad.success) {
              window.enterMpvModeUi(_0x5a6cc5);
              window._mpvVideoPath = _0x3e9201.path;
              if (_0x3a06a8) {
                window._currentVideoPath = _0x5e3562;
                window._cloudAuthHeaders = _0x4777ed.length ? _0x4777ed.slice() : null;
              }
              try {
                if (window.MpvController && typeof window.MpvController.activate === "function") {
                  window._mpvVideoSource = "cloud-mpv";
                  window.MpvController.activate({
                    playlist: [{
                      url: _0x5e3562,
                      title: _0x5a6cc5,
                      index: 0,
                      cloudPath: _0x3e9201.path,
                      sourceKey: _0x14b7e7
                    }],
                    currentIndex: 0,
                    isEpisode: false,
                    seriesTitle: _0x5a6cc5,
                    seasonNumber: 0,
                    logoUrl: "",
                    cloudType: "smb",
                    sourceKey: _0x14b7e7,
                    _tmdbSourceKey: _0x14b7e7,
                    tmdbId: _0x3e9201._tmdbId || undefined
                  });
                }
              } catch (_0x5956a2) {
                console.warn("[MPV] SMB activate 失败(非致命):", _0x5956a2);
              }
              _0x5087ae("smb", _0x5a6cc5, _0x3e9201.path);
              (async function () {
                try {
                  var _0x499e1e = _0x3e9201.path.substring(0, _0x3e9201.path.lastIndexOf("\\"));
                  var _0x1e8bfc = await window.ipcRenderer.invoke("nas-smb-list", _0x499e1e);
                  if (!_0x1e8bfc || !_0x1e8bfc.success || !Array.isArray(_0x1e8bfc.items)) {
                    return;
                  }
                  var _0xa6993d = _0x1e8bfc.items.filter(function (_0x3dd143) {
                    return _0x3dd143 && !_0x3dd143.isDir && /\.(mp4|mkv|avi|mov|wmv|flv|webm|m4v|ts|m2ts|mts|rmvb|mpg|mpeg|3gp|iso|m3u8|mpd|strm)$/i.test(_0x3dd143.name || "");
                  }).sort(function (_0x5d9142, _0x211a0e) {
                    return String(_0x5d9142.name).localeCompare(String(_0x211a0e.name), "zh-CN", {
                      numeric: true
                    });
                  });
                  if (_0xa6993d.length < 2) {
                    return;
                  }
                  var _0xa6afcb = _0xa6993d.findIndex(function (_0x14bdd2) {
                    return _0x14bdd2.path === _0x3e9201.path;
                  });
                  if (_0xa6afcb < 0) {
                    _0xa6afcb = 0;
                  }
                  var _0x2a012e = _0xa6993d.map(function (_0x529ca7, _0x2ca342) {
                    return {
                      url: _0x529ca7.path === _0x3e9201.path ? _0x5e3562 : _0x529ca7.path,
                      title: _0x529ca7.name,
                      index: _0x2ca342,
                      cloudPath: _0x529ca7.path,
                      sourceKey: _0x14b7e7,
                      episodeNumber: _0x2ca342 + 1
                    };
                  });
                  var _0x546efd = {
                    playlist: _0x2a012e,
                    currentIndex: _0xa6afcb,
                    isEpisode: true,
                    seriesTitle: _0x499e1e.split(/[\\/]/).filter(Boolean).pop() || "SMB",
                    seasonNumber: 0,
                    httpHeaders: [],
                    logoUrl: "",
                    cloudType: "smb",
                    sourceKey: _0x14b7e7,
                    _tmdbSourceKey: _0x14b7e7,
                    tmdbId: _0x3e9201._tmdbId || undefined
                  };
                  window._currentEpisodeInfo = {
                    isEpisode: true,
                    playlistInfo: _0x546efd,
                    seriesTitle: _0x546efd.seriesTitle,
                    episodeIndex: _0xa6afcb,
                    totalEpisodes: _0x2a012e.length
                  };
                  await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x546efd) : _0x546efd);
                } catch (_0x5bf454) {}
              })();
            } else {
              var _0x1e77e4 = _0x619bad && _0x619bad.error || "未知错误";
              console.error("[CloudBrowser-SMB] MPV启动失败:", _0x1e77e4);
              if (window._showToast) {
                window._showToast(_0xc80c00(_0x1e77e4, "CloudBrowser-SMB"), "⚠️");
              }
              try {
                var _0x359d5e = document.getElementById("posterWallContainer");
                if (_0x359d5e) {
                  _0x359d5e.classList.add("active");
                }
                document.body.classList.add("poster-wall-active");
                var _0x21a7df = document.getElementById("pwCloudBrowserPage");
                if (_0x21a7df) {
                  document.querySelectorAll("#posterWallContainer .pw-page").forEach(function (_0xc9563f) {
                    _0xc9563f.classList.remove("active");
                  });
                  _0x21a7df.classList.add("active");
                }
              } catch (_0x5db81e) {
                console.warn("[CloudBrowser-SMB] UI恢复异常:", _0x5db81e);
              }
            }
          }).catch(function (_0x5aaab0) {
            console.error("[CloudBrowser-SMB] MPV播放失败:", _0x5aaab0);
            if (window._showToast) {
              window._showToast(_0xc80c00(_0x5aaab0 && (_0x5aaab0.message || _0x5aaab0) || "未知错误", "CloudBrowser-SMB"), "⚠️");
            }
          });
        })();
      } else if (window._showToast) {
        window._showToast(_0xc80c00("MPV播放引擎不可用"), "⚠️");
      }
      return !!window.ipcRenderer && !!window.ipcRenderer.invoke;
    }
    if (_0x246d44 === "local") {
      const _0x5a56e9 = _0x3e9201.name || _0x3e9201.title || _0x3e9201.path.split(/[\/\\]/).pop();
      if (window._showToast) {
        window._showToast("正在播放: " + _0x5a56e9 + _0x32b772, "▶️");
      }
      if (window.ipcRenderer && window.ipcRenderer.invoke) {
        const _0x395644 = /\.(mp4|mkv|avi|mov|m4v|wmv|flv|webm|ts|m2ts|mts|mpg|mpeg|3gp|rmvb|rm|vob|divx|asf|f4v|iso|m4p|ogv|ogm|drc|qt|amv|svi|3g2|m3u8|mpd|strm)$/i;
        const _0x272f28 = _0x3e9201.path.lastIndexOf("\\") >= 0 ? "\\" : "/";
        const _0x511de0 = _0x3e9201.path.substring(0, _0x3e9201.path.lastIndexOf(_0x272f28));
        let _0xc30948 = [{
          name: _0x5a56e9,
          path: _0x3e9201.path
        }];
        let _0x1e5a71 = 0;
        let _0x39c97b = [];
        (async () => {
          try {
            const _0x448fd2 = await window.ipcRenderer.invoke("local-list-dir", _0x511de0);
            if (_0x448fd2 && _0x448fd2.success && Array.isArray(_0x448fd2.items)) {
              _0x39c97b = _0x448fd2.items;
              const _0x1bf6d6 = _0x448fd2.items.filter(_0x2c049f => !_0x2c049f.isDir && _0x395644.test(_0x2c049f.name)).sort((_0x5c750d, _0x1e76f1) => _0x5c750d.name.localeCompare(_0x1e76f1.name, "zh-CN", {
                numeric: true
              }));
              if (_0x1bf6d6.length > 0) {
                _0xc30948 = _0x1bf6d6;
                _0x1e5a71 = _0x1bf6d6.findIndex(_0x23991c => _0x23991c.path === _0x3e9201.path);
                if (_0x1e5a71 < 0) {
                  _0x1e5a71 = 0;
                }
              }
            }
          } catch (_0x5943f4) {
            console.warn("[CloudBrowser-Local] 同目录扫描失败:", _0x5943f4);
          }
          const _0x411471 = typeof window._pwBuildSidecarSubtitleInfos === "function" ? window._pwBuildSidecarSubtitleInfos({
            name: _0x5a56e9,
            path: _0x3e9201.path
          }, _0x39c97b) : [];
          if (_0x411471.length > 0) {
            console.log("[CloudBrowser-Local] 同目录字幕匹配:", _0x411471.length, "条");
          }
          const _0x43ef0b = _0x411471.length > 0 ? {
            subAuto: "no",
            subtitleFile: _0x411471[0].url,
            subtitleInfos: _0x411471.slice(1)
          } : {};
          if (_0x4777ed.length) {
            _0x43ef0b.httpHeaders = _0x4777ed.slice();
          }
          if (typeof _0x3e9201.startTime === "number" && _0x3e9201.startTime > 0) {
            _0x43ef0b.startTime = _0x3e9201.startTime;
          }
          var _0x548fa2 = typeof window._kopResolveDiscTarget === "function" ? await window._kopResolveDiscTarget(_0x5e3562 || "") : /\.iso$/i.test(_0x5e3562 || "") ? {
            url: "bd://longest",
            discOpts: {
              blurayIso: _0x5e3562
            }
          } : {
            url: _0x5e3562,
            discOpts: null
          };
          if (_0x548fa2.discOpts) {
            Object.assign(_0x43ef0b, _0x548fa2.discOpts);
          }
          window.ipcRenderer.invoke("mpv-start", _0x548fa2.url, _0x43ef0b).then(async function (_0x536d88) {
            if (_0x536d88 && _0x536d88.success) {
              window.enterMpvModeUi(_0x5a56e9);
              window._mpvVideoPath = _0x3e9201.path;
              if (_0x3a06a8) {
                window._currentVideoPath = _0x5e3562;
                window._cloudAuthHeaders = _0x4777ed.length ? _0x4777ed.slice() : null;
              }
              try {
                const _0xc22279 = Array.isArray(window._cbScrapedVideos) ? window._cbScrapedVideos : [];
                const _0x21fb10 = function () {
                  return _0xc30948.map((_0x8dcbc6, _0x15f8a2) => {
                    const _0x562468 = _0xc22279.find(_0x17de71 => _0x17de71 && _0x17de71.path === _0x8dcbc6.path) || null;
                    const _0x1f973d = typeof window._pwBuildSidecarSubtitleInfos === "function" ? window._pwBuildSidecarSubtitleInfos({
                      name: _0x8dcbc6.name,
                      path: _0x8dcbc6.path
                    }, _0x39c97b) : [];
                    return {
                      url: _0x8dcbc6.path === _0x3e9201.path ? _0x5e3562 : _0x8dcbc6.path,
                      title: _0x8dcbc6.name,
                      index: _0x15f8a2,
                      cloudPath: _0x8dcbc6.path,
                      subtitleFile: _0x1f973d.length ? _0x1f973d[0].url : undefined,
                      subtitleInfos: _0x1f973d.length > 1 ? _0x1f973d.slice(1) : undefined,
                      sourceKey: _0x14b7e7,
                      accountSourceKey: "",
                      storageRootKey: _0x2e53c6,
                      poster: _0x562468 && _0x562468.poster || _0x8dcbc6.poster || null,
                      episodeStill: _0x562468 && _0x562468.episodeStill || _0x8dcbc6.episodeStill || null,
                      seasonPoster: _0x562468 && _0x562468.seasonPoster || _0x8dcbc6.seasonPoster || null,
                      seriesPoster: _0x562468 && _0x562468.seriesPoster || _0x8dcbc6.seriesPoster || null,
                      backdrop: _0x562468 && _0x562468.backdrop || _0x8dcbc6.backdrop || null,
                      tmdbStillPath: _0x562468 && _0x562468.tmdbStillPath || _0x8dcbc6.tmdbStillPath || null,
                      overview: _0x562468 && (_0x562468.episodeOverview || _0x562468.overview || _0x562468.desc) || _0x8dcbc6.episodeOverview || _0x8dcbc6.overview || _0x8dcbc6.desc || "",
                      airDate: _0x562468 && (_0x562468.airDate || _0x562468.releaseDate || _0x562468.firstAirDate) || _0x8dcbc6.airDate || _0x8dcbc6.releaseDate || _0x8dcbc6.firstAirDate || "",
                      runtime: Number(_0x562468 && (_0x562468.runtime || _0x562468.durationMinutes || 0) || _0x8dcbc6.runtime || _0x8dcbc6.durationMinutes || 0) || 0,
                      episodeNumber: _0x562468 && (_0x562468.episodeNumber || _0x562468.episode) || _0x8dcbc6.episodeNumber || _0x8dcbc6.episode || _0x15f8a2 + 1
                    };
                  });
                };
                const _0x4f5799 = _0x21fb10();
                const _0x5aee8e = {
                  playlist: _0x4f5799,
                  currentIndex: _0x1e5a71,
                  isEpisode: _0x4f5799.length > 1,
                  seriesTitle: _0x4f5799.length > 1 ? _0x511de0.split(/[\\/]/).filter(Boolean).pop() || "本地视频" : _0x5a56e9,
                  seasonNumber: 0,
                  httpHeaders: [],
                  logoUrl: "",
                  cloudType: "local",
                  sourceKey: _0x14b7e7,
                  _tmdbSourceKey: _0x3e9a8e,
                  accountSourceKey: "",
                  storageRootKey: _0x2e53c6,
                  tmdbId: _0x3e9201._tmdbId || _0x3e9201.id || undefined,
                  contentId: _0x3e9201._contentId || undefined,
                  mediaType: _0x3e9201._mediaType || _0x3e9201.type || undefined
                };
                window._currentEpisodeInfo = {
                  isEpisode: _0x5aee8e.isEpisode,
                  playlistInfo: _0x5aee8e,
                  seriesTitle: _0x5aee8e.seriesTitle,
                  episodeIndex: _0x1e5a71,
                  totalEpisodes: Math.max(1, _0x4f5799.length)
                };
                window._mpvVideoSource = "local-mpv";
                await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x5aee8e) : _0x5aee8e);
                if (window._kopPrefetchRebuild) {
                  window._kopPrefetchRebuild(_0x5aee8e, _0x1e5a71);
                }
                if (window.MpvController && typeof window.MpvController.activate === "function") {
                  window.MpvController.activate(_0x5aee8e);
                }
                _0x5087ae("local", _0x5a56e9, _0x3e9201.path);
                (async function _0x5607c2() {
                  try {
                    var _0x5924bf = _0x3e9201._tmdbId || _0x3e9201.id || "";
                    if (!_0x5924bf || typeof window._pwAssignEpisodeStillsViaTmdb !== "function" || !Array.isArray(_0xc30948)) {
                      return;
                    }
                    await window._pwAssignEpisodeStillsViaTmdb(_0xc30948, _0x5924bf);
                    if (!window._currentEpisodeInfo || window._currentEpisodeInfo.playlistInfo !== _0x5aee8e) {
                      return;
                    }
                    if (!_0xc30948.some(function (_0xfb70f) {
                      return _0xfb70f && _0xfb70f.episodeStill;
                    })) {
                      return;
                    }
                    var _0x37549a = _0x5aee8e.currentIndex;
                    try {
                      var _0x11607c = await window.ipcRenderer.invoke("mpv-get-playlist-info");
                      var _0x447a17 = _0x11607c && _0x11607c.success && _0x11607c.playlistInfo;
                      if (_0x447a17 && typeof _0x447a17.currentIndex === "number" && Array.isArray(_0x447a17.playlist) && _0x447a17.playlist.length === _0x5aee8e.playlist.length) {
                        _0x37549a = _0x447a17.currentIndex;
                      }
                    } catch (_0x56dfe4) {}
                    _0x5aee8e.playlist = _0x21fb10();
                    _0x5aee8e.currentIndex = _0x37549a;
                    await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x5aee8e) : _0x5aee8e);
                  } catch (_0x16a1e2) {}
                })();
              } catch (_0x424614) {
                console.warn("[CloudBrowser-Local] 播放列表构建失败:", _0x424614);
              }
            } else {
              var _0x239b78 = _0x536d88 && _0x536d88.error || "未知错误";
              console.error("[CloudBrowser-Local] MPV启动失败:", _0x239b78);
              if (window._showToast) {
                window._showToast(_0xc80c00(_0x239b78, "CloudBrowser-Local"), "⚠️");
              }
              try {
                var _0x3460eb = document.getElementById("posterWallContainer");
                if (_0x3460eb) {
                  _0x3460eb.classList.add("active");
                }
                document.body.classList.add("poster-wall-active");
                var _0x16b652 = document.getElementById("pwCloudBrowserPage");
                if (_0x16b652) {
                  document.querySelectorAll("#posterWallContainer .pw-page").forEach(function (_0x3ff20d) {
                    _0x3ff20d.classList.remove("active");
                  });
                  _0x16b652.classList.add("active");
                }
              } catch (_0x16423f) {
                console.warn("[CloudBrowser-Local] UI恢复异常:", _0x16423f);
              }
            }
          }).catch(function (_0x4b49fe) {
            console.error("[CloudBrowser-Local] MPV播放失败:", _0x4b49fe);
            if (window._showToast) {
              window._showToast(_0xc80c00(_0x4b49fe && (_0x4b49fe.message || _0x4b49fe) || "未知错误", "CloudBrowser-Local"), "⚠️");
            }
          });
        })();
      } else if (window._showToast) {
        window._showToast(_0xc80c00("MPV播放引擎不可用"), "⚠️");
      }
      return !!window.ipcRenderer && !!window.ipcRenderer.invoke;
    }
    if (_0x246d44 === "sftp") {
      const _0x274fbc = _0x3e9201.name || _0x3e9201.title || _0x3e9201.path.split(/[\/\\]/).pop();
      const _0x445b28 = async function (_0x21d587, _0x4cc571, _0x341948) {
        const _0x1b0e49 = typeof window._pwBuildSidecarSubtitleInfos === "function" ? window._pwBuildSidecarSubtitleInfos({
          name: _0x21d587,
          path: _0x4cc571
        }, _0x341948) : [];
        const _0x54f257 = [];
        for (const _0x1f547c of _0x1b0e49) {
          try {
            const _0x37d65e = await window.ipcRenderer.invoke("nas-sftp-get-play-url", _0x1f547c.cloudPath);
            if (_0x37d65e && _0x37d65e.success && _0x37d65e.url) {
              _0x54f257.push({
                url: _0x37d65e.url,
                codec: _0x1f547c.codec,
                displayTitle: _0x1f547c.displayTitle,
                language: _0x1f547c.language,
                vobsubPair: _0x1f547c.vobsubPair
              });
            }
          } catch (_0x2f679b) {}
        }
        return _0x54f257;
      };
      if (window._showToast) {
        window._showToast("正在播放: " + _0x274fbc + _0x32b772, "▶️");
      }
      if (window.ipcRenderer && window.ipcRenderer.invoke) {
        const _0x3728e4 = _0x3a06a8 ? Promise.resolve({
          success: true,
          url: _0x5e3562
        }) : window.ipcRenderer.invoke("nas-sftp-get-play-url", _0x3e9201.path);
        _0x3728e4.then(async function (_0x311060) {
          if (_0x311060.success && _0x311060.url) {
            let _0x36b8dc = {};
            try {
              const _0xe00091 = _0x3e9201.path.substring(0, _0x3e9201.path.lastIndexOf("/")) || "/";
              const _0x5ac009 = await window.ipcRenderer.invoke("nas-sftp-list", _0xe00091);
              if (_0x5ac009 && _0x5ac009.success && Array.isArray(_0x5ac009.items)) {
                const _0x4472ab = await _0x445b28(_0x274fbc, _0x3e9201.path, _0x5ac009.items);
                if (_0x4472ab.length > 0) {
                  console.log("[CloudBrowser-SFTP] 同目录字幕匹配:", _0x4472ab.length, "条");
                  _0x36b8dc = {
                    subAuto: "no",
                    subtitleFile: _0x4472ab[0].url,
                    subtitleInfos: _0x4472ab.slice()
                  };
                }
              }
            } catch (_0x26da04) {
              console.warn("[CloudBrowser-SFTP] 同目录字幕扫描失败:", _0x26da04);
            }
            if (typeof _0x3e9201.startTime === "number" && _0x3e9201.startTime > 0) {
              _0x36b8dc.startTime = _0x3e9201.startTime;
            }
            if (_0x4777ed.length) {
              _0x36b8dc.httpHeaders = _0x4777ed.slice();
            }
            window.ipcRenderer.invoke("mpv-start", _0x311060.url, _0x36b8dc).then(function (_0x125aa9) {
              if (_0x125aa9 && _0x125aa9.success) {
                window.enterMpvModeUi(_0x274fbc);
                window._mpvVideoPath = _0x3e9201.path;
                if (_0x3a06a8) {
                  window._currentVideoPath = _0x5e3562;
                  window._cloudAuthHeaders = _0x4777ed.length ? _0x4777ed.slice() : null;
                }
                try {
                  if (window.MpvController && typeof window.MpvController.activate === "function") {
                    window._mpvVideoSource = "cloud-mpv";
                    window.MpvController.activate({
                      playlist: [{
                        url: _0x311060.url,
                        title: _0x274fbc,
                        index: 0,
                        cloudPath: _0x3e9201.path,
                        sourceKey: _0x14b7e7
                      }],
                      currentIndex: 0,
                      isEpisode: false,
                      seriesTitle: _0x274fbc,
                      seasonNumber: 0,
                      logoUrl: "",
                      cloudType: "sftp",
                      sourceKey: _0x14b7e7,
                      _tmdbSourceKey: _0x14b7e7,
                      tmdbId: _0x3e9201._tmdbId || undefined
                    });
                  }
                } catch (_0x4bddcf) {
                  console.warn("[MPV] SFTP activate 失败(非致命):", _0x4bddcf);
                }
                _0x5087ae("sftp", _0x274fbc, _0x3e9201.path);
                (async function () {
                  try {
                    var _0x4ee6c1 = _0x3e9201.path.substring(0, _0x3e9201.path.lastIndexOf("/")) || "/";
                    var _0x203713 = await window.ipcRenderer.invoke("nas-sftp-list", _0x4ee6c1);
                    if (!_0x203713 || !_0x203713.success || !Array.isArray(_0x203713.items)) {
                      return;
                    }
                    var _0x653701 = _0x203713.items.filter(function (_0x53fc22) {
                      return _0x53fc22 && !_0x53fc22.isDir && /\.(mp4|mkv|avi|mov|wmv|flv|webm|m4v|ts|m2ts|mts|rmvb|mpg|mpeg|3gp|iso|m3u8|mpd|strm)$/i.test(_0x53fc22.name || "");
                    }).sort(function (_0x56162f, _0x316a17) {
                      return String(_0x56162f.name).localeCompare(String(_0x316a17.name), "zh-CN", {
                        numeric: true
                      });
                    });
                    if (_0x653701.length < 2) {
                      return;
                    }
                    var _0x14fafa = _0x653701.length;
                    if (_0x653701.length > 200) {
                      _0x653701 = _0x653701.slice(0, 200);
                    }
                    var _0x2113d5 = [];
                    for (var _0x22eac2 = 0; _0x22eac2 < _0x653701.length; _0x22eac2++) {
                      var _0x2769c5 = _0x653701[_0x22eac2];
                      var _0x118624 = "";
                      if (_0x2769c5.path === _0x3e9201.path) {
                        _0x118624 = _0x311060.url;
                      } else if (/\.strm$/i.test(_0x2769c5.name || _0x2769c5.path || "")) {
                        _0x118624 = _0x2769c5.path;
                      } else {
                        try {
                          var _0x18323b = await window.ipcRenderer.invoke("nas-sftp-get-play-url", _0x2769c5.path);
                          if (_0x18323b && _0x18323b.success && _0x18323b.url) {
                            _0x118624 = _0x18323b.url;
                          }
                        } catch (_0x1613f6) {}
                      }
                      if (_0x118624) {
                        var _0x32969e = await _0x445b28(_0x2769c5.name, _0x2769c5.path, _0x203713.items);
                        _0x2113d5.push({
                          url: _0x118624,
                          title: _0x2769c5.name,
                          index: _0x2113d5.length,
                          cloudPath: _0x2769c5.path,
                          subtitleFile: _0x32969e.length ? _0x32969e[0].url : undefined,
                          subtitleInfos: _0x32969e.length ? _0x32969e.slice() : undefined,
                          sourceKey: _0x14b7e7,
                          episodeNumber: _0x2113d5.length + 1
                        });
                      }
                    }
                    if (_0x2113d5.length < 2) {
                      return;
                    }
                    var _0x500e59 = _0x2113d5.findIndex(function (_0x3f4966) {
                      return _0x3f4966.cloudPath === _0x3e9201.path;
                    });
                    if (_0x500e59 < 0) {
                      _0x500e59 = 0;
                    }
                    var _0x1e707c = {
                      playlist: _0x2113d5,
                      currentIndex: _0x500e59,
                      isEpisode: true,
                      seriesTitle: _0x4ee6c1.split("/").filter(Boolean).pop() || "SFTP",
                      seasonNumber: 0,
                      httpHeaders: [],
                      logoUrl: "",
                      cloudType: "sftp",
                      sourceKey: _0x14b7e7,
                      _tmdbSourceKey: _0x14b7e7,
                      tmdbId: _0x3e9201._tmdbId || undefined,
                      folderPartial: _0x2113d5.length < _0x14fafa
                    };
                    window._currentEpisodeInfo = {
                      isEpisode: true,
                      playlistInfo: _0x1e707c,
                      seriesTitle: _0x1e707c.seriesTitle,
                      episodeIndex: _0x500e59,
                      totalEpisodes: _0x2113d5.length
                    };
                    await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x1e707c) : _0x1e707c);
                    if (window._kopPrefetchRebuild) {
                      window._kopPrefetchRebuild(_0x1e707c, _0x500e59);
                    }
                  } catch (_0x323dc6) {}
                })();
              }
            }).catch(function (_0x388fb7) {
              console.error("[CloudBrowser-SFTP] MPV播放失败:", _0x388fb7);
              if (window._showToast) {
                window._showToast(_0xc80c00(_0x388fb7 && (_0x388fb7.message || _0x388fb7) || "未知错误", "CloudBrowser-SFTP"), "⚠️");
              }
            });
          } else if (window._showToast) {
            window._showToast("获取 SFTP 播放地址失败，请检查 SFTP 配置", "⚠️");
          }
        }).catch(function (_0x5338d0) {
          console.error("[CloudBrowser-SFTP] 获取播放地址失败:", _0x5338d0);
          if (window._showToast) {
            window._showToast(_0xc80c00(_0x5338d0 && (_0x5338d0.message || _0x5338d0) || "未知错误", "CloudBrowser-SFTP"), "⚠️");
          }
        });
      } else if (window._showToast) {
        window._showToast(_0xc80c00("MPV播放引擎不可用"), "⚠️");
      }
      return !!window.ipcRenderer && !!window.ipcRenderer.invoke;
    }
    if (_0x246d44 === "dlna") {
      var _0x1d8e54 = _0x3e9201._strmPointerUrl || _0x3e9201.dlnaUrl || _0x3e9201.path;
      var _0x39150d = _0x3a06a8 ? _0x5e3562 : _0x1d8e54;
      if (!_0x39150d || _0x39150d.length < 5) {
        if (window._showToast) {
          window._showToast("该DLNA资源无可用播放地址", "⚠️");
        }
        return false;
      }
      var _0x2fc7e3 = _0x3e9201.name || _0x3e9201.title || "DLNA视频";
      if (window._showToast) {
        window._showToast("正在播放: " + _0x2fc7e3 + _0x32b772, "▶️");
      }
      if (window.ipcRenderer && window.ipcRenderer.invoke) {
        var _0x2cdccd = typeof _0x3e9201.startTime === "number" && _0x3e9201.startTime > 0 ? {
          startTime: _0x3e9201.startTime
        } : {};
        if (_0x4777ed.length) {
          _0x2cdccd.httpHeaders = _0x4777ed.slice();
        }
        window.ipcRenderer.invoke("mpv-start", _0x39150d, _0x2cdccd).then(function (_0x1e32d7) {
          if (_0x1e32d7 && _0x1e32d7.success) {
            window.enterMpvModeUi(_0x2fc7e3);
            window._mpvVideoPath = _0x3e9201.path;
            if (_0x3a06a8) {
              window._currentVideoPath = _0x39150d;
              window._cloudAuthHeaders = _0x4777ed.length ? _0x4777ed.slice() : null;
            }
            try {
              if (window.MpvController && typeof window.MpvController.activate === "function") {
                window._mpvVideoSource = "dlna";
                window.MpvController.activate({
                  playlist: [{
                    url: _0x39150d,
                    title: _0x2fc7e3,
                    index: 0,
                    cloudPath: _0x3e9201.path,
                    sourceKey: _0x14b7e7
                  }],
                  currentIndex: 0,
                  isEpisode: false,
                  seriesTitle: _0x2fc7e3,
                  seasonNumber: 0,
                  logoUrl: "",
                  cloudType: "dlna",
                  sourceKey: _0x14b7e7,
                  _tmdbSourceKey: _0x14b7e7,
                  tmdbId: _0x3e9201._tmdbId || undefined
                });
              }
            } catch (_0xeb3526) {
              console.warn("[MPV] DLNA activate 失败(非致命):", _0xeb3526);
            }
            _0x5087ae("dlna", _0x2fc7e3, _0x1d8e54);
            (async function () {
              try {
                if (typeof _0x195d28 === "undefined" || !_0x195d28 || !_0x195d28.controlUrl) {
                  return;
                }
                if (typeof _0x50de36 === "undefined" || !_0x50de36) {
                  return;
                }
                if (typeof _0x1b056a !== "function") {
                  return;
                }
                var _0x55aff4 = await _0x1b056a(_0x195d28.controlUrl, _0x50de36);
                if (!_0x55aff4 || !_0x55aff4.success || !Array.isArray(_0x55aff4.items)) {
                  return;
                }
                var _0x39eb8a = _0x55aff4.items.filter(function (_0x236611) {
                  return _0x236611 && !_0x236611.isDir && _0x236611.url;
                });
                var _0x10fcc2 = _0x39eb8a.findIndex(function (_0x3a253e) {
                  return _0x3a253e.url === _0x1d8e54;
                });
                if (_0x10fcc2 < 0 || _0x39eb8a.length < 2) {
                  return;
                }
                var _0x1bba9d = _0x39eb8a.map(function (_0x349fdb, _0x377597) {
                  return {
                    url: _0x377597 === _0x10fcc2 ? _0x39150d : _0x349fdb.url,
                    pointerUrl: _0x349fdb.url,
                    cloudPath: String(_0x349fdb.id || _0x349fdb.url),
                    title: _0x349fdb.title,
                    index: _0x377597,
                    sourceKey: _0x14b7e7,
                    episodeNumber: _0x377597 + 1
                  };
                });
                var _0x1dc705 = {
                  playlist: _0x1bba9d,
                  currentIndex: _0x10fcc2,
                  isEpisode: true,
                  seriesTitle: _0x195d28.name || "DLNA",
                  seasonNumber: 0,
                  httpHeaders: [],
                  logoUrl: "",
                  cloudType: "dlna",
                  sourceKey: _0x14b7e7,
                  _tmdbSourceKey: _0x14b7e7
                };
                window._currentEpisodeInfo = {
                  isEpisode: true,
                  playlistInfo: _0x1dc705,
                  seriesTitle: _0x1dc705.seriesTitle,
                  episodeIndex: _0x10fcc2,
                  totalEpisodes: _0x1bba9d.length
                };
                await window.ipcRenderer.invoke("mpv-set-playlist-info", window.__pwPrepPlaylistInfoForMpv ? window.__pwPrepPlaylistInfoForMpv(_0x1dc705) : _0x1dc705);
                if (window._kopPrefetchRebuild) {
                  window._kopPrefetchRebuild(_0x1dc705, _0x10fcc2);
                }
              } catch (_0x1bb34d) {}
            })();
          }
        }).catch(function (_0x1e8147) {
          console.error("[CloudBrowser-DLNA] MPV播放失败:", _0x1e8147);
          if (window._showToast) {
            window._showToast("播放失败: " + (_0x1e8147.message || "未知错误"), "⚠️");
          }
        });
      } else if (window._showToast) {
        window._showToast("MPV播放引擎不可用", "⚠️");
      }
      return !!window.ipcRenderer && !!window.ipcRenderer.invoke;
    }
    if (typeof window.cloudPlayFile === "function") {
      window.cloudPlayFile(_0x3e9201.path, _0x3e9201.title || _0x3e9201.name, {
        cloudType: _0x246d44,
        cfg: _0x571ff3,
        sourceKey: _0x14b7e7,
        _tmdbSourceKey: _0x14b7e7,
        accountSourceKey: _0x43faf4,
        storageRootKey: _0x2e53c6,
        _tmdbId: _0x3e9201._tmdbId || _0x3e9201.id || undefined,
        _mediaType: _0x3e9201.type || undefined,
        startTime: _0x3e9201.startTime,
        strmResolution: _0x3a06a8
      });
      return true;
    } else {
      console.warn("[CloudBrowser] window.cloudPlayFile 函数不可用");
      if (window._showToast) {
        window._showToast("播放功能不可用", "⚠️");
      }
      return false;
    }
  }
  function _0x382393() {
    var _0x500cfe = {};
    try {
      _0x500cfe = NASConfigCrypto.loadSMB();
    } catch (_0x476bfa) {}
    var _0x5578f6 = document.createElement("div");
    _0x5578f6.id = "cbSmbConfigOverlay";
    _0x5578f6.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);backdrop-filter:blur(12px);z-index:99999;display:flex;align-items:center;justify-content:center;";
    const _0x1660d9 = "<div style=\"background:rgba(30,30,30,0.95);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:32px;width:420px;max-width:90vw;color:#fff;\"><div style=\"font-size:18px;font-weight:600;margin-bottom:24px;\">🖥️ NAS（SMB）连接配置</div><div style=\"margin-bottom:16px;\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">NAS IP 地址</label><input id=\"cbSmbIp\" type=\"text\" placeholder=\"192.168.1.100\" value=\"" + (_0x500cfe.ip || "") + "\" style=\"width:100%;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;outline:none;\"></div><div style=\"margin-bottom:16px;\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">共享文件夹名</label><div style=\"display:flex;gap:8px;align-items:center;\"><input id=\"cbSmbShare\" type=\"text\" placeholder=\"video\" value=\"" + (_0x500cfe.share || "") + "\" style=\"flex:1;min-width:0;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;outline:none;\"><button id=\"cbSmbEnumBtn\" type=\"button\" style=\"flex:none;padding:10px 12px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.16);border-radius:8px;color:#fff;font-size:13px;cursor:pointer;white-space:nowrap;\">枚举</button></div><div id=\"cbSmbShareList\" style=\"margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;\"></div></div><div style=\"margin-bottom:16px;\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">用户名（可选）</label><input id=\"cbSmbUser\" type=\"text\" placeholder=\"admin\" value=\"" + (_0x500cfe.username || "") + "\" style=\"width:100%;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;outline:none;\"></div><div style=\"margin-bottom:24px;\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">密码（可选）</label><input id=\"cbSmbPass\" type=\"password\" placeholder=\"密码\" value=\"" + (_0x500cfe.password || "") + "\" style=\"width:100%;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;outline:none;\"></div><div id=\"cbSmbTestResult\" style=\"margin-bottom:16px;font-size:13px;min-height:20px;\"></div><div style=\"display:flex;gap:10px;\"><button id=\"cbSmbTestBtn\" style=\"flex:1;padding:10px;background:rgba(59,130,246,0.3);border:1px solid rgba(59,130,246,0.4);border-radius:8px;color:#fff;font-size:14px;cursor:pointer;\">测试连接</button><button id=\"cbSmbSaveBtn\" style=\"flex:1;padding:10px;background:#fff;border:none;border-radius:8px;color:#000;font-size:14px;font-weight:600;cursor:pointer;\">保存</button><button id=\"cbSmbCancelBtn\" style=\"flex:1;padding:10px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;cursor:pointer;\">取消</button></div></div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5578f6, _0x1660d9, "set", "I_CLOUD_BROWSER")) {
      _0x5578f6.innerHTML = _0x1660d9;
    }
    document.body.appendChild(_0x5578f6);
    function _0x346249() {
      var _0x40f1f3 = document.getElementById("cbSmbConfigOverlay");
      if (_0x40f1f3) {
        _0x40f1f3.remove();
      }
    }
    function _0x48d7bb() {
      return {
        ip: (document.getElementById("cbSmbIp").value || "").trim(),
        share: (document.getElementById("cbSmbShare").value || "").trim(),
        username: (document.getElementById("cbSmbUser").value || "").trim(),
        password: document.getElementById("cbSmbPass").value || ""
      };
    }
    document.getElementById("cbSmbTestBtn").addEventListener("click", async function () {
      var _0x594eba = _0x48d7bb();
      if (!_0x594eba.ip || !_0x594eba.share) {
        var _0x612843 = document.getElementById("cbSmbTestResult");
        var _0x402e82 = "<span style=\"color:#ff6b6b;\">请填写IP地址和共享文件夹名</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x612843, _0x402e82, "set", "I_CLOUD_BROWSER")) {
          _0x612843.innerHTML = _0x402e82;
        }
        return;
      }
      var _0x3fff72 = "<span style=\"color:rgba(255,255,255,0.5);\">正在连接...</span>";
      var _0x48c382 = document.getElementById("cbSmbTestResult");
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x48c382, _0x3fff72, "set", "I_CLOUD_BROWSER")) {
        _0x48c382.innerHTML = _0x3fff72;
      }
      try {
        var _0x374d32 = await window.ipcRenderer.invoke("nas-smb-connect", _0x594eba);
        if (_0x374d32.success) {
          _0x3e8644.smb = _0x57e021("smb", _0x594eba);
          var _0x8db37b = "<span style=\"color:#4ade80;\">✓ 连接成功！路径：" + _0x374d32.uncPath + "</span>";
          var _0x364d42 = document.getElementById("cbSmbTestResult");
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x364d42, _0x8db37b, "set", "I_CLOUD_BROWSER")) {
            _0x364d42.innerHTML = _0x8db37b;
          }
        } else {
          var _0x25fea4 = "<span style=\"color:#ff6b6b;\">✗ " + (_0x374d32.error || "连接失败") + "</span>";
          var _0x5491be = document.getElementById("cbSmbTestResult");
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5491be, _0x25fea4, "set", "I_CLOUD_BROWSER")) {
            _0x5491be.innerHTML = _0x25fea4;
          }
        }
      } catch (_0x12749b) {
        var _0x1998cf = "<span style=\"color:#ff6b6b;\">✗ " + (_0x12749b.message || "连接异常") + "</span>";
        var _0xbf88a8 = document.getElementById("cbSmbTestResult");
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xbf88a8, _0x1998cf, "set", "I_CLOUD_BROWSER")) {
          _0xbf88a8.innerHTML = _0x1998cf;
        }
      }
    });
    document.getElementById("cbSmbEnumBtn").addEventListener("click", async function () {
      var _0x39f39d = (document.getElementById("cbSmbIp").value || "").trim();
      var _0x33d363 = document.getElementById("cbSmbShareList");
      var _0x215886 = document.getElementById("cbSmbTestResult");
      if (!_0x39f39d) {
        if (_0x215886) {
          _0x215886.innerHTML = "<span style=\"color:#ff6b6b;\">请先填写 NAS IP 地址</span>";
        }
        return;
      }
      if (_0x33d363) {
        _0x33d363.innerHTML = "<span style=\"color:rgba(255,255,255,0.5);\">正在枚举共享...</span>";
      }
      try {
        var _0x1a7be3 = await window.ipcRenderer.invoke("nas-smb-list-shares", {
          ip: _0x39f39d
        });
        if (_0x1a7be3 && _0x1a7be3.success && Array.isArray(_0x1a7be3.shares) && _0x1a7be3.shares.length > 0) {
          if (_0x33d363) {
            _0x33d363.innerHTML = "";
            _0x1a7be3.shares.forEach(function (_0x28a205) {
              var _0x1139f5 = document.createElement("button");
              _0x1139f5.type = "button";
              _0x1139f5.textContent = _0x28a205;
              _0x1139f5.style.cssText = "padding:6px 10px;background:rgba(59,130,246,0.25);border:1px solid rgba(59,130,246,0.4);border-radius:6px;color:#fff;font-size:13px;cursor:pointer;";
              _0x1139f5.addEventListener("click", function () {
                var _0x1204b9 = document.getElementById("cbSmbShare");
                if (_0x1204b9) {
                  _0x1204b9.value = _0x28a205;
                }
              });
              _0x33d363.appendChild(_0x1139f5);
            });
          }
        } else {
          var _0x4e950a = _0x1a7be3 && _0x1a7be3.error ? _0x1a7be3.error : "未发现共享（该 NAS 可能需先认证, 或不支持枚举）";
          if (_0x33d363) {
            _0x33d363.innerHTML = "<span style=\"color:#ff6b6b;\">" + _0x4e950a + "</span>";
          }
        }
      } catch (_0x19827e) {
        if (_0x33d363) {
          _0x33d363.innerHTML = "<span style=\"color:#ff6b6b;\">枚举失败: " + (_0x19827e && (_0x19827e.message || _0x19827e) || "未知错误") + "</span>";
        }
      }
    });
    document.getElementById("cbSmbSaveBtn").addEventListener("click", function () {
      var _0x365da0 = _0x48d7bb();
      if (!_0x365da0.ip || !_0x365da0.share) {
        var _0x521da7 = document.getElementById("cbSmbTestResult");
        var _0x30980b = "<span style=\"color:#ff6b6b;\">请填写IP地址和共享文件夹名</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x521da7, _0x30980b, "set", "I_CLOUD_BROWSER")) {
          _0x521da7.innerHTML = _0x30980b;
        }
        return;
      }
      var _0x5e8a16 = false;
      try {
        _0x5e8a16 = NASConfigCrypto.saveSMB(_0x365da0);
      } catch (_0x4ff79c) {
        _0x5e8a16 = false;
      }
      if (!_0x5e8a16) {
        if (window._showToast) {
          window._showToast("SMB 配置保存失败:本地存储写入异常", "❌");
        }
        return;
      }
      _0x378f00("smb");
      _0x11ec97();
      if (window._showToast) {
        window._showToast("NAS（SMB）配置已保存", "✅");
      }
      _0x346249();
    });
    document.getElementById("cbSmbCancelBtn").addEventListener("click", _0x346249);
    _0x5578f6.addEventListener("click", function (_0x5a0290) {
      if (_0x5a0290.target === _0x5578f6) {
        _0x346249();
      }
    });
  }
  function _0x54cd75() {
    var _0x2ff208 = {};
    try {
      _0x2ff208 = NASConfigCrypto.loadSFTP();
    } catch (_0x29f3f8) {}
    var _0x1bffa0 = document.createElement("div");
    _0x1bffa0.id = "cbSftpConfigOverlay";
    _0x1bffa0.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);backdrop-filter:blur(12px);z-index:99999;display:flex;align-items:center;justify-content:center;";
    const _0x2bfa3b = "<div style=\"background:rgba(30,30,30,0.95);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:32px;width:420px;max-width:90vw;color:#fff;\"><div style=\"font-size:18px;font-weight:600;margin-bottom:24px;\">🔒 SFTP 连接配置</div><div style=\"margin-bottom:16px;\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">主机地址</label><input id=\"cbSftpHost\" type=\"text\" placeholder=\"192.168.1.100\" value=\"" + (_0x2ff208.host || "") + "\" style=\"width:100%;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;outline:none;\"></div><div style=\"margin-bottom:16px;\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">端口</label><input id=\"cbSftpPort\" type=\"number\" placeholder=\"22\" value=\"" + (_0x2ff208.port || 22) + "\" style=\"width:100%;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;outline:none;\"></div><div style=\"margin-bottom:16px;\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">用户名</label><input id=\"cbSftpUser\" type=\"text\" placeholder=\"admin\" value=\"" + (_0x2ff208.username || "") + "\" style=\"width:100%;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;outline:none;\"></div><div style=\"margin-bottom:16px;\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">认证方式</label><select id=\"cbSftpAuthMethod\" style=\"width:100%;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;outline:none;cursor:pointer;\"><option value=\"password\"" + (_0x2ff208.authMethod === "privateKey" ? "" : " selected") + ">密码</option><option value=\"privateKey\"" + (_0x2ff208.authMethod === "privateKey" ? " selected" : "") + ">公钥（私钥文件）</option></select></div><div id=\"cbSftpPassRow\" style=\"margin-bottom:24px;display:" + (_0x2ff208.authMethod === "privateKey" ? "none" : "block") + ";\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">密码</label><input id=\"cbSftpPass\" type=\"password\" placeholder=\"密码\" value=\"" + (_0x2ff208.password || "") + "\" style=\"width:100%;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;outline:none;\"></div><div id=\"cbSftpKeyRow\" style=\"margin-bottom:16px;display:" + (_0x2ff208.authMethod === "privateKey" ? "block" : "none") + ";\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">私钥文件</label><div style=\"display:flex;gap:8px;\"><input id=\"cbSftpKeyPath\" type=\"text\" readonly placeholder=\"点击右侧浏览选择...\" value=\"" + (_0x2ff208.privateKey || "").replace(/"/g, "&quot;") + "\" style=\"flex:1;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:rgba(255,255,255,0.85);font-size:13px;outline:none;\"><button id=\"cbSftpKeyBrowseBtn\" style=\"padding:10px 14px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.15);border-radius:8px;color:#fff;font-size:13px;cursor:pointer;white-space:nowrap;\">浏览...</button></div><div style=\"font-size:11px;color:rgba(255,255,255,0.4);margin-top:6px;\">支持 OpenSSH（id_rsa / id_ed25519 / id_ecdsa）/ PEM / PuTTY (.ppk)</div></div><div id=\"cbSftpPassphraseRow\" style=\"margin-bottom:24px;display:" + (_0x2ff208.authMethod === "privateKey" ? "block" : "none") + ";\"><label style=\"display:block;font-size:13px;color:rgba(255,255,255,0.6);margin-bottom:6px;\">密钥短语 <span style=\"color:rgba(255,255,255,0.35);font-weight:normal;\">（可选,仅加密私钥需要）</span></label><input id=\"cbSftpPassphrase\" type=\"password\" placeholder=\"如私钥未加密则留空\" value=\"" + (_0x2ff208.passphrase || "") + "\" style=\"width:100%;box-sizing:border-box;padding:10px 14px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;outline:none;\"></div><div id=\"cbSftpTestResult\" style=\"margin-bottom:16px;font-size:13px;min-height:20px;\"></div><div style=\"display:flex;gap:10px;\"><button id=\"cbSftpTestBtn\" style=\"flex:1;padding:10px;background:rgba(16,185,129,0.3);border:1px solid rgba(16,185,129,0.4);border-radius:8px;color:#fff;font-size:14px;cursor:pointer;\">测试连接</button><button id=\"cbSftpSaveBtn\" style=\"flex:1;padding:10px;background:#fff;border:none;border-radius:8px;color:#000;font-size:14px;font-weight:600;cursor:pointer;\">保存</button><button id=\"cbSftpCancelBtn\" style=\"flex:1;padding:10px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:14px;cursor:pointer;\">取消</button></div></div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1bffa0, _0x2bfa3b, "set", "I_CLOUD_BROWSER")) {
      _0x1bffa0.innerHTML = _0x2bfa3b;
    }
    document.body.appendChild(_0x1bffa0);
    function _0x4f33c3() {
      var _0x1f7660 = document.getElementById("cbSftpConfigOverlay");
      if (_0x1f7660) {
        _0x1f7660.remove();
      }
    }
    var _0x2621d7 = document.getElementById("cbSftpAuthMethod");
    if (_0x2621d7) {
      _0x2621d7.addEventListener("change", function () {
        var _0x12b88c = this.value === "privateKey";
        var _0x104e2c = document.getElementById("cbSftpPassRow");
        var _0xa8f453 = document.getElementById("cbSftpKeyRow");
        var _0x3f732a = document.getElementById("cbSftpPassphraseRow");
        if (_0x104e2c) {
          _0x104e2c.style.display = _0x12b88c ? "none" : "block";
        }
        if (_0xa8f453) {
          _0xa8f453.style.display = _0x12b88c ? "block" : "none";
        }
        if (_0x3f732a) {
          _0x3f732a.style.display = _0x12b88c ? "block" : "none";
        }
      });
    }
    var _0x1162df = document.getElementById("cbSftpKeyBrowseBtn");
    if (_0x1162df) {
      _0x1162df.addEventListener("click", async function () {
        try {
          var _0x4e26e9 = await window.ipcRenderer.invoke("select-sftp-private-key");
          if (_0x4e26e9 && _0x4e26e9.success && _0x4e26e9.path) {
            var _0x1f52de = document.getElementById("cbSftpKeyPath");
            if (_0x1f52de) {
              _0x1f52de.value = _0x4e26e9.path;
            }
          } else if (_0x4e26e9 && _0x4e26e9.error) {
            var _0x1e19cb = document.getElementById("cbSftpTestResult");
            if (_0x1e19cb) {
              var _0x2acd83 = "<span style=\"color:#ff6b6b;\">✗ " + _0x4e26e9.error + "</span>";
              if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1e19cb, _0x2acd83, "set", "I_CLOUD_BROWSER")) {
                _0x1e19cb.innerHTML = _0x2acd83;
              }
            }
          }
        } catch (_0x2ba3b8) {
          console.warn("[M-13] 选择私钥文件异常:", _0x2ba3b8 && _0x2ba3b8.message);
        }
      });
    }
    function _0x48f2df() {
      var _0x1fe9ec = "password";
      var _0x59a811 = "";
      var _0x517b2c = "";
      try {
        var _0x40a48f = document.getElementById("cbSftpAuthMethod");
        if (_0x40a48f && _0x40a48f.value === "privateKey") {
          _0x1fe9ec = "privateKey";
        }
        var _0x422236 = document.getElementById("cbSftpKeyPath");
        if (_0x422236) {
          _0x59a811 = (_0x422236.value || "").trim();
        }
        var _0x348b3a = document.getElementById("cbSftpPassphrase");
        if (_0x348b3a) {
          _0x517b2c = _0x348b3a.value || "";
        }
      } catch (_0x559e17) {}
      return {
        host: (document.getElementById("cbSftpHost").value || "").trim(),
        port: parseInt(document.getElementById("cbSftpPort").value) || 22,
        username: (document.getElementById("cbSftpUser").value || "").trim(),
        password: document.getElementById("cbSftpPass").value || "",
        authMethod: _0x1fe9ec,
        privateKey: _0x59a811,
        passphrase: _0x517b2c
      };
    }
    document.getElementById("cbSftpTestBtn").addEventListener("click", async function () {
      var _0x2bc917 = _0x48f2df();
      if (!_0x2bc917.host || !_0x2bc917.username) {
        var _0x29b26e = document.getElementById("cbSftpTestResult");
        var _0x435ce5 = "<span style=\"color:#ff6b6b;\">请填写主机地址和用户名</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x29b26e, _0x435ce5, "set", "I_CLOUD_BROWSER")) {
          _0x29b26e.innerHTML = _0x435ce5;
        }
        return;
      }
      var _0x1ed9e8 = "<span style=\"color:rgba(255,255,255,0.5);\">正在连接...</span>";
      var _0x438fa2 = document.getElementById("cbSftpTestResult");
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x438fa2, _0x1ed9e8, "set", "I_CLOUD_BROWSER")) {
        _0x438fa2.innerHTML = _0x1ed9e8;
      }
      try {
        var _0x59f814 = await window.ipcRenderer.invoke("nas-sftp-connect", _0x2bc917);
        if (_0x59f814.success) {
          _0x3e8644.sftp = _0x57e021("sftp", _0x2bc917);
          var _0x38eeb8 = "<span style=\"color:#4ade80;\">✓ 连接成功！</span>";
          var _0x605427 = document.getElementById("cbSftpTestResult");
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x605427, _0x38eeb8, "set", "I_CLOUD_BROWSER")) {
            _0x605427.innerHTML = _0x38eeb8;
          }
        } else {
          var _0x5eeda2 = "<span style=\"color:#ff6b6b;\">✗ " + (_0x59f814.error || "连接失败") + "</span>";
          var _0x4da2c3 = document.getElementById("cbSftpTestResult");
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4da2c3, _0x5eeda2, "set", "I_CLOUD_BROWSER")) {
            _0x4da2c3.innerHTML = _0x5eeda2;
          }
        }
      } catch (_0x40a1b3) {
        var _0x24ae12 = "<span style=\"color:#ff6b6b;\">✗ " + (_0x40a1b3.message || "连接异常") + "</span>";
        var _0x5abb29 = document.getElementById("cbSftpTestResult");
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5abb29, _0x24ae12, "set", "I_CLOUD_BROWSER")) {
          _0x5abb29.innerHTML = _0x24ae12;
        }
      }
    });
    document.getElementById("cbSftpSaveBtn").addEventListener("click", function () {
      var _0x4ce1bb = _0x48f2df();
      if (!_0x4ce1bb.host || !_0x4ce1bb.username) {
        var _0x5deb6d = document.getElementById("cbSftpTestResult");
        var _0x2e48c3 = "<span style=\"color:#ff6b6b;\">请填写主机地址和用户名</span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5deb6d, _0x2e48c3, "set", "I_CLOUD_BROWSER")) {
          _0x5deb6d.innerHTML = _0x2e48c3;
        }
        return;
      }
      var _0x3e96c3 = false;
      try {
        _0x3e96c3 = NASConfigCrypto.saveSFTP(_0x4ce1bb);
      } catch (_0x5d31d9) {
        _0x3e96c3 = false;
      }
      if (!_0x3e96c3) {
        if (window._showToast) {
          window._showToast("SFTP 配置保存失败:本地存储写入异常", "❌");
        }
        return;
      }
      _0x378f00("sftp");
      _0x11ec97();
      if (window._showToast) {
        window._showToast("SFTP 配置已保存", "✅");
      }
      _0x4f33c3();
    });
    document.getElementById("cbSftpCancelBtn").addEventListener("click", _0x4f33c3);
    _0x1bffa0.addEventListener("click", function (_0x408bb2) {
      if (_0x408bb2.target === _0x1bffa0) {
        _0x4f33c3();
      }
    });
  }
  async function _0x1419b4() {
    var _0xd2d052 = document.getElementById("cbDlnaStatus");
    var _0x27f412 = document.getElementById("cbDlnaFolderTree");
    if (_0xd2d052) {
      _0xd2d052.textContent = "扫描中...";
      _0xd2d052.classList.remove("online");
    }
    if (_0x27f412) {
      var _0x41254c = "<div style=\"padding: 20px; text-align: center; color: rgba(255,255,255,0.4); font-size: 12px;\">正在扫描局域网DLNA设备（约4秒）...</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x27f412, _0x41254c, "set", "I_CLOUD_BROWSER")) {
        _0x27f412.innerHTML = _0x41254c;
      }
    }
    if (window._showToast) {
      window._showToast("正在扫描DLNA设备...", "📡");
    }
    try {
      var _0x29506e = await window.ipcRenderer.invoke("nas-dlna-discover");
      if (_0x29506e.success && _0x29506e.devices && _0x29506e.devices.length > 0) {
        _0x1e47c2 = _0x29506e.devices;
        _0x5168c2 = true;
        if (window._showToast) {
          window._showToast("发现 " + _0x1e47c2.length + " 个DLNA设备", "✅");
        }
        if (_0x99b214 === "dlna") {
          _0x2a7322();
        }
      } else {
        _0x1e47c2 = [];
        _0x5168c2 = false;
        if (window._showToast) {
          window._showToast("未发现DLNA设备：请确认与设备同一网段，且防火墙放行 SSDP(UDP 1900)", "⚠️");
        }
        if (_0x27f412) {
          var _0x23fa1e = "<div style=\"padding: 20px; text-align: center; color: rgba(255,255,255,0.4); font-size: 12px;\">未发现设备：请确认与设备同一网段，且防火墙放行 SSDP(UDP 1900)，然后点击侧边栏重新扫描</div>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x27f412, _0x23fa1e, "set", "I_CLOUD_BROWSER")) {
            _0x27f412.innerHTML = _0x23fa1e;
          }
        }
      }
    } catch (_0x1ad75b) {
      _0x1e47c2 = [];
      _0x5168c2 = false;
      console.error("[DLNA] 设备发现异常:", _0x1ad75b);
      if (window._showToast) {
        window._showToast("DLNA扫描失败: " + (_0x1ad75b.message || ""), "❌");
      }
      if (_0x27f412) {
        var _0x2d9dce = "<div style=\"padding: 20px; text-align: center; color: rgba(255,69,58,0.8); font-size: 12px;\">扫描失败: " + (_0x1ad75b.message || "未知错误") + "</div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x27f412, _0x2d9dce, "set", "I_CLOUD_BROWSER")) {
          _0x27f412.innerHTML = _0x2d9dce;
        }
      }
    }
    _0x11ec97();
  }
  function _0x309e48() {
    if (typeof window.pwShowPage === "function") {
      window.pwShowPage("cloudbrowser");
    }
  }
  async function _0x48b7c1() {
    _0x3498e9();
    const _0x19350c = document.getElementById("cbOverlay");
    if (_0x19350c) {
      try {
        document.body.classList.remove("cb-hero-collapsed");
      } catch (_0x500dd2) {}
      const _0x3b69d7 = document.getElementById("cbHeroToggleBtn");
      if (_0x3b69d7 && !_0x3b69d7.__cbHeroToggleBound) {
        _0x3b69d7.__cbHeroToggleBound = true;
        _0x3b69d7.title = "全部展开";
        _0x3b69d7.addEventListener("click", function (_0x28697a) {
          _0x28697a.preventDefault();
          _0x28697a.stopPropagation();
          _0xc73350();
        });
      }
      try {
        const _0x4418f3 = document.getElementById("cbLocalDiskSection");
        if (_0x4418f3 && !_0x4418f3.__cbLocalRendered) {
          _0x4418f3.__cbLocalRendered = true;
          if (window.ipcRenderer && window.ipcRenderer.invoke) {
            window.ipcRenderer.invoke("local-list-drives").then(function (_0x607258) {
              if (!_0x607258 || !_0x607258.success || !Array.isArray(_0x607258.drives) || !_0x607258.drives.length) {
                _0x4418f3.style.display = "none";
                return;
              }
              _0x4418f3.style.display = "";
              const _0x1b1cd2 = document.getElementById("cbLocalDrivesList");
              if (!_0x1b1cd2) {
                return;
              }
              const _0x318c67 = function (_0x39ea78) {
                return String(_0x39ea78 || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
              };
              const _0x25d894 = function (_0x131282) {
                if (!_0x131282 || _0x131282 <= 0) {
                  return "";
                }
                if (_0x131282 < 1048576) {
                  return (_0x131282 / 1024).toFixed(1) + " KB";
                }
                if (_0x131282 < 1073741824) {
                  return (_0x131282 / 1048576).toFixed(1) + " MB";
                }
                if (_0x131282 < 1099511627776) {
                  return (_0x131282 / 1073741824).toFixed(1) + " GB";
                }
                return (_0x131282 / 1099511627776).toFixed(2) + " TB";
              };
              const _0x3156c3 = function (_0x521898) {
                return _0x521898 === "mount_virtual" || _0x521898 === "network";
              };
              const _0x19b08e = window.PolarisMountBinding && typeof window.PolarisMountBinding.get === "function" ? window.PolarisMountBinding : null;
              try {
                if (_0x19b08e && typeof _0x19b08e.setEnabled === "function") {
                  const _0x4c2e06 = {};
                  _0x607258.drives.forEach(function (_0x29049b) {
                    _0x4c2e06[String(_0x29049b.letter || "")] = String(_0x29049b.kind || "");
                  });
                  _0x19b08e.list().forEach(function (_0x117642) {
                    if (!_0x117642.enabled) {
                      return;
                    }
                    const _0x8bea3e = _0x4c2e06[_0x117642.letter];
                    if (_0x8bea3e !== undefined && !_0x3156c3(_0x8bea3e)) {
                      _0x19b08e.setEnabled(_0x117642.letter, false);
                      console.warn("[挂载盘加速] " + _0x117642.letter + " 当前判定为 " + (_0x8bea3e || "unknown") + " (非挂载盘), 已停用其加速");
                    }
                  });
                }
              } catch (_0x1eb86e) {
                console.warn("[挂载盘加速] 绑定自愈失败:", _0x1eb86e && _0x1eb86e.message);
              }
              const _0x4924d4 = _0x607258.drives.map(function (_0x4c07e9) {
                const _0x4dfeca = _0x25d894(_0x4c07e9.free);
                const _0x14831a = _0x25d894(_0x4c07e9.total);
                const _0x3c5c92 = _0x4dfeca && _0x14831a ? _0x4dfeca + " / " + _0x14831a : _0x4c07e9.rootPath || "";
                const _0x12bd48 = String(_0x4c07e9.kind || "");
                const _0x8af1da = String(_0x4c07e9.letter || "");
                const _0x3355c9 = _0x3156c3(_0x12bd48);
                const _0x1ba67a = _0x3355c9 ? _0x12bd48 + (_0x4c07e9.mountFamily ? " · " + _0x4c07e9.mountFamily : "") + (_0x4c07e9.uncPath ? " · " + _0x4c07e9.uncPath : "") : "";
                const _0x16df2a = _0x3355c9 ? "<span class=\"cb-drive-kind-badge\" title=\"" + _0x318c67(_0x1ba67a) + "\">云盘挂载</span>" : "";
                let _0x3a9f79 = null;
                try {
                  _0x3a9f79 = _0x19b08e ? _0x19b08e.get(_0x8af1da) : null;
                } catch (_0x120e79) {
                  _0x3a9f79 = null;
                }
                const _0x34cc9f = !!_0x3a9f79 && !!_0x3a9f79.enabled;
                const _0x1d1eae = _0x12bd48 === "network" && String(_0x4c07e9.mountFamily || "") === "webdav" ? "<div class=\"cb-cloud-status\">映射盘直读受 Windows WebClient 约 50 MB 单文件上限，大文件请开启云盘加速</div>" : "";
                const _0x203f82 = _0x3355c9 ? "<label class=\"ios-switch cb-drive-accel-switch\" title=\"开启后该盘改走云盘协议起播（经本机代理；mpv 网络缓存档，首帧后整片预缓存）\"><input type=\"checkbox\" class=\"cb-drive-accel-input\"" + (_0x34cc9f ? " checked" : "") + "><span class=\"ios-switch-slider\"></span></label>" : "";
                return "<div class=\"cb-cloud-item cb-local-drive-item\" data-local-root=\"" + _0x318c67(_0x4c07e9.rootPath) + "\" data-drive-letter=\"" + _0x318c67(_0x8af1da) + "\" data-drive-kind=\"" + _0x318c67(_0x12bd48) + "\" data-mount-unc=\"" + _0x318c67(_0x4c07e9.uncPath || "") + "\" data-mount-family=\"" + _0x318c67(_0x4c07e9.mountFamily || "") + "\"><div class=\"cb-cloud-info\"><div class=\"cb-cloud-name\">" + _0x318c67(_0x4c07e9.label || _0x4c07e9.letter) + _0x16df2a + "</div><div class=\"cb-cloud-status\">" + _0x318c67(_0x3c5c92) + "</div>" + _0x1d1eae + "</div><div class=\"cb-cloud-right\">" + _0x203f82 + "<span class=\"cb-cloud-arrow\">›</span></div></div>";
              }).join("");
              _0x1b1cd2.innerHTML = _0x4924d4;
              _0x1b1cd2.querySelectorAll(".cb-drive-accel-switch").forEach(function (_0x5118c1) {
                _0x5118c1.addEventListener("click", function (_0x26b5de) {
                  _0x26b5de.stopPropagation();
                });
                const _0x5539f0 = _0x5118c1.querySelector(".cb-drive-accel-input");
                if (!_0x5539f0) {
                  return;
                }
                let _0x5526cd = 0;
                _0x5539f0.addEventListener("change", async function (_0xc9686d) {
                  _0xc9686d.stopPropagation();
                  const _0x580f6d = _0x5118c1.closest(".cb-local-drive-item");
                  const _0x19fbde = _0x580f6d ? _0x580f6d.getAttribute("data-drive-letter") : "";
                  const _0x147356 = _0x580f6d ? _0x580f6d.getAttribute("data-mount-unc") : "";
                  const _0x398a66 = _0x5539f0.checked;
                  const _0x2d66b1 = ++_0x5526cd;
                  const _0x12ff6a = await _0x1472e4(_0x19fbde, _0x398a66, _0x580f6d, _0x147356);
                  if (_0x2d66b1 !== _0x5526cd) {
                    return;
                  }
                  if (!_0x12ff6a) {
                    _0x5539f0.checked = !_0x398a66;
                  }
                });
              });
              _0x1b1cd2.querySelectorAll(".cb-local-drive-item").forEach(function (_0x590ab9) {
                _0x590ab9.addEventListener("click", async function () {
                  const _0x284100 = _0x590ab9.getAttribute("data-local-root");
                  if (!_0x284100) {
                    return;
                  }
                  _0x99b214 = "local";
                  if (typeof _0xa02f33 === "function") {
                    await _0xa02f33({
                      cloudType: "local",
                      path: _0x284100,
                      historyOverride: [_0x284100],
                      replaceHistory: true,
                      forceConnect: true
                    });
                  }
                  if (typeof _0x2a7322 === "function") {
                    _0x2a7322();
                  }
                  if (typeof _0x11ec97 === "function") {
                    _0x11ec97();
                  }
                });
              });
            }).catch(function (_0x581055) {
              _0x4418f3.style.display = "none";
            });
          } else {
            _0x4418f3.style.display = "none";
          }
        }
      } catch (_0x26e53f) {
        console.warn("[Task 7] 本地磁盘渲染异常:", _0x26e53f);
      }
      const _0x25fee9 = _0x39e940();
      const _0x32e55f = _0x3c36db();
      const _0x168803 = await _0x2a606f(_0x25fee9);
      if (_0x32e55f && !_0x168803 && _0x99b214 === _0x32e55f.cloudType) {
        _0x99b214 = "cd2";
      }
      const _0x406d4b = _0x25fee9[_0x99b214];
      const _0xd3a0ba = _0x99b214 === "dlna" ? _0x195d28 !== null : _0x99b214 === "smb" ? _0x406d4b && _0x406d4b.ip : _0x99b214 === "sftp" ? _0x406d4b && _0x406d4b.host : _0x99b214 === "local" ? true : _0x406d4b && _0x406d4b.url;
      if (_0xd3a0ba) {
        const _0xe5ce3a = _0x15127f(_0x99b214);
        await _0xa02f33({
          cloudType: _0x99b214,
          path: _0xe5ce3a.path || _0x50de36 || (_0x99b214 === "dlna" ? "0" : "/"),
          deviceKey: _0xe5ce3a.deviceKey,
          device: _0xe5ce3a.device,
          dlnaStack: _0xe5ce3a.stack,
          historyOverride: _0xe5ce3a.historyOverride,
          replaceHistory: true,
          forceConnect: _0x99b214 === "smb" || _0x99b214 === "sftp"
        });
        _0x2a7322();
      } else {
        const _0x5ae8f1 = _0x346414(_0x25fee9, _0x99b214);
        if (_0x5ae8f1) {
          _0x99b214 = _0x5ae8f1;
          const _0x3ff9d8 = _0x15127f(_0x5ae8f1);
          await _0xa02f33({
            cloudType: _0x5ae8f1,
            path: _0x3ff9d8.path || "/",
            historyOverride: _0x3ff9d8.historyOverride,
            replaceHistory: true,
            forceConnect: _0x5ae8f1 === "smb" || _0x5ae8f1 === "sftp"
          });
          _0x2a7322();
        } else {
          _0x3009af();
        }
      }
      _0x11ec97();
    }
  }
  function _0x302a51() {
    _0x2a0e32();
    if (typeof window.pwShowPage === "function") {
      window.pwShowPage("home");
    }
  }
  function _0x190bbe() {
    const _0x4681b5 = document.getElementById("cbOverlay");
    if (_0x4681b5) {
      _0x4681b5.classList.toggle("cb-sidebar-open");
    }
  }
  function _0x5950c4(_0x242606) {
    try {
      if (window.CinemaOSLogin && typeof window.CinemaOSLogin.getCloudCustomAvatar === "function") {
        return window.CinemaOSLogin.getCloudCustomAvatar(_0x242606) || "";
      }
    } catch (_0x2c7dfd) {}
    return "";
  }
  function _0x3498e9() {
    var _0x1417b8 = [{
      type: "cd2",
      id: "cbCloudDrive2"
    }, {
      type: "openlist",
      id: "cbOpenList"
    }, {
      type: "webdav",
      id: "cbWebdavItem"
    }, {
      type: "smb",
      id: "cbSmbItem"
    }, {
      type: "sftp",
      id: "cbSftpItem"
    }];
    _0x1417b8.forEach(function (_0x3e1ebe) {
      var _0x4196c3 = document.getElementById(_0x3e1ebe.id);
      if (!_0x4196c3) {
        return;
      }
      var _0x2e1794 = _0x4196c3.querySelector(".cb-cloud-icon");
      if (!_0x2e1794) {
        return;
      }
      if (typeof _0x2e1794.__cbCloudAvatarFallback === "undefined") {
        _0x2e1794.__cbCloudAvatarFallback = _0x2e1794.innerHTML;
      }
      var _0x57b609 = _0x5950c4(_0x3e1ebe.type);
      if (_0x57b609) {
        _0x2e1794.classList.add("has-cloud-avatar");
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2e1794, "", "set", "I_CLOUD_BROWSER")) {
          _0x2e1794.innerHTML = "";
        }
        var _0x34df3b = document.createElement("img");
        _0x34df3b.className = "cb-cloud-avatar-img";
        _0x34df3b.alt = "";
        _0x34df3b.src = _0x57b609;
        _0x34df3b.onerror = function () {
          _0x2e1794.classList.remove("has-cloud-avatar");
          var _0x3d9895 = _0x2e1794.__cbCloudAvatarFallback || "";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2e1794, _0x3d9895, "set", "I_CLOUD_BROWSER")) {
            _0x2e1794.innerHTML = _0x3d9895;
          }
        };
        _0x2e1794.appendChild(_0x34df3b);
      } else {
        _0x2e1794.classList.remove("has-cloud-avatar");
        if (typeof _0x2e1794.__cbCloudAvatarFallback === "string") {
          var _0x2a2871 = _0x2e1794.__cbCloudAvatarFallback;
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2e1794, _0x2a2871, "set", "I_CLOUD_BROWSER")) {
            _0x2e1794.innerHTML = _0x2a2871;
          }
        }
      }
    });
  }
  var _0x3798de = false;
  function _0x1115cc() {
    if (_0x3798de) {
      return;
    }
    _0x3798de = true;
    window.addEventListener("cloudAvatarChanged", _0x3498e9);
    window.addEventListener("storage", function (_0x182386) {
      if (_0x182386 && _0x182386.key === "cinema_cloud_avatars_v1") {
        _0x3498e9();
      }
    });
  }
  function _0x19443f() {
    _0x1115cc();
    _0x3498e9();
    const _0x35d5e6 = document.getElementById("cbSidebarToggle");
    if (_0x35d5e6) {
      _0x35d5e6.addEventListener("click", _0x190bbe);
    }
    const _0x2be719 = document.getElementById("cbHeroPlayBtn");
    if (_0x2be719) {
      _0x2be719.addEventListener("click", _0x2f5187);
    }
    const _0x21034a = document.getElementById("cbHeroFavoriteBtn");
    if (_0x21034a) {
      _0x21034a.addEventListener("click", () => {
        if (window.cbCurrentHero) {
          _0x3a33cc(window.cbCurrentHero);
        }
      });
    }
    const _0x3b872e = document.getElementById("cbHeroRematchBtn");
    if (_0x3b872e) {
      _0x3b872e.addEventListener("click", _0xbc8033 => {
        _0xbc8033.stopPropagation();
        if (typeof window.cbHeroRematchToggle === "function") {
          window.cbHeroRematchToggle();
        }
      });
    }
    _0x2386e2();
    _0xa8835();
    (function () {
      var _0x5020d9 = "cinema_cloud_section_collapse_v1";
      var _0x441c3f = ["cbCloudServiceSection", "cbLocalNetworkSection", "cbLocalDiskSection"];
      var _0x18a9ba = {};
      try {
        _0x18a9ba = JSON.parse(localStorage.getItem(_0x5020d9) || "{}");
      } catch (_0xeb0bf9) {}
      _0x441c3f.forEach(function (_0x5c6b65) {
        var _0x3b0d57 = document.getElementById(_0x5c6b65);
        if (!_0x3b0d57) {
          return;
        }
        var _0xf970e2 = _0x3b0d57.querySelector(".cb-section-label");
        if (!_0xf970e2) {
          return;
        }
        if (_0xf970e2.__cbSectionToggleBound) {
          return;
        }
        _0xf970e2.__cbSectionToggleBound = true;
        if (_0x18a9ba[_0x5c6b65] === true) {
          _0x3b0d57.classList.add("collapsed");
        }
        _0xf970e2.addEventListener("click", function (_0x1f1d8b) {
          _0x1f1d8b.stopPropagation();
          _0x3b0d57.classList.toggle("collapsed");
          try {
            var _0x1937a0 = {};
            try {
              _0x1937a0 = JSON.parse(localStorage.getItem(_0x5020d9) || "{}");
            } catch (_0x3b6400) {}
            _0x1937a0[_0x5c6b65] = _0x3b0d57.classList.contains("collapsed");
            localStorage.setItem(_0x5020d9, JSON.stringify(_0x1937a0));
          } catch (_0x1cfec5) {}
        });
      });
    })();
    (function () {
      var _0x21761b = "cinema_cloud_fav_collapse_v1";
      var _0x3ff012 = document.getElementById("cbFolderFavoritesSection");
      var _0x50f702 = document.getElementById("cbFolderFavoritesToggle");
      if (!_0x3ff012 || !_0x50f702) {
        return;
      }
      if (_0x50f702.__cbFavToggleBound) {
        return;
      }
      _0x50f702.__cbFavToggleBound = true;
      try {
        if (localStorage.getItem(_0x21761b) === "1") {
          _0x3ff012.classList.add("collapsed");
        }
      } catch (_0x1e016e) {}
      _0x50f702.addEventListener("click", function (_0x1628fd) {
        _0x1628fd.stopPropagation();
        _0x3ff012.classList.toggle("collapsed");
        try {
          localStorage.setItem(_0x21761b, _0x3ff012.classList.contains("collapsed") ? "1" : "0");
        } catch (_0x233f0d) {}
      });
    })();
    if (!window.__cbHistoryDelegated) {
      window.__cbHistoryDelegated = true;
      document.addEventListener("click", function (_0x338d63) {
        var _0x23134e = _0x338d63.target && _0x338d63.target.closest && _0x338d63.target.closest("#cbHistoryBtn");
        if (_0x23134e) {
          _0x338d63.preventDefault();
          if (typeof _0x20f0c0 === "function") {
            _0x20f0c0();
          }
        }
      });
    }
    if (!window.__cbMdMainrowsBound) {
      window.__cbMdMainrowsBound = true;
      function _0x32d183() {
        document.querySelectorAll(".cb-md-mainrow.cb-md-active").forEach(function (_0x184742) {
          _0x184742.classList.remove("cb-md-active");
        });
        document.querySelectorAll(".cb-md-flyopen").forEach(function (_0xe7f673) {
          _0xe7f673.classList.remove("cb-md-flyopen");
        });
      }
      function _0x31404e(_0x109151) {
        var _0x1671a3 = document.getElementById("cbOverlay");
        var _0x233068 = document.querySelector(".cb-page-container .cb-sidebar");
        if (!_0x1671a3 || !_0x233068 || !_0x109151) {
          return;
        }
        if (_0x109151.parentNode !== _0x1671a3) {
          _0x1671a3.appendChild(_0x109151);
        }
        var _0xe962fd = _0x233068.getBoundingClientRect();
        var _0xe65614 = _0x1671a3.getBoundingClientRect();
        _0x109151.style.left = _0xe962fd.right - _0xe65614.left + 8 + "px";
        _0x109151.style.top = _0xe962fd.top - _0xe65614.top + "px";
      }
      document.addEventListener("click", function (_0x26ded0) {
        var _0x23171e = _0x26ded0.target;
        if (!_0x23171e || !_0x23171e.closest) {
          return;
        }
        var _0x431605 = document.getElementById("cbOverlay");
        if (_0x431605 && _0x431605.classList.contains("cb-sidebar-open") && !_0x23171e.closest(".cb-sidebar") && !_0x23171e.closest(".cb-src-cluster") && !_0x23171e.closest(".cb-cloud-section, #cbFolderFavoritesSection")) {
          _0x32d183();
          _0x431605.classList.remove("cb-sidebar-open");
          return;
        }
        var _0x2c6f17 = _0x23171e.closest(".cb-md-mainrow");
        if (_0x2c6f17) {
          var _0xcfcd1c = _0x2c6f17.getAttribute("data-cb-cat");
          var _0xcea06f = _0xcfcd1c && document.getElementById(_0xcfcd1c);
          var _0x31d439 = _0xcea06f && _0xcea06f.classList.contains("cb-md-flyopen");
          _0x32d183();
          if (_0xcea06f && !_0x31d439) {
            _0x31404e(_0xcea06f);
            _0xcea06f.classList.add("cb-md-flyopen");
            _0x2c6f17.classList.add("cb-md-active");
          }
          return;
        }
        var _0x31ccbc = _0x23171e.closest(".cb-cloud-section.cb-md-flyopen, #cbFolderFavoritesSection.cb-md-flyopen");
        if (_0x31ccbc) {
          var _0x3727d9 = _0x23171e.closest(".cb-cloud-item") || _0x23171e.closest("#cbFolderFavoritesList") && !_0x23171e.closest(".cb-folder-favorites-empty");
          if (_0x3727d9 && !_0x23171e.closest(".cb-cloud-settings-btn")) {
            setTimeout(_0x32d183, 0);
          }
          return;
        }
        if (!_0x23171e.closest(".cb-md-mainlist")) {
          _0x32d183();
        }
      });
    }
    document.querySelectorAll(".cb-nav-tab").forEach(_0x9fa453 => {
      _0x9fa453.addEventListener("click", () => {
        document.querySelectorAll(".cb-nav-tab").forEach(_0x460cbc => _0x460cbc.classList.remove("active"));
        _0x9fa453.classList.add("active");
        _0x5cedbb = _0x9fa453.dataset.tab || "recommend";
        _0x21a62a();
      });
    });
    const _0x49cfc3 = document.getElementById("cbCloudDrive2");
    if (_0x49cfc3) {
      _0x49cfc3.addEventListener("click", () => {
        _0x49cfc3.classList.toggle("expanded");
        if (_0x99b214 !== "cd2") {
          _0x99b214 = "cd2";
          const _0x19488a = _0x39e940();
          if (_0x19488a.cd2 && _0x19488a.cd2.url) {
            const _0x1ae3a0 = _0x15127f("cd2");
            _0xa02f33({
              cloudType: "cd2",
              path: _0x1ae3a0.path || "/",
              historyOverride: _0x1ae3a0.historyOverride,
              replaceHistory: true
            });
            _0x2a7322();
          }
          _0x11ec97();
        } else if (_0x49cfc3.classList.contains("expanded")) {
          _0x2a7322();
        }
      });
    }
    const _0x58cd10 = document.getElementById("cbOpenList");
    if (_0x58cd10) {
      _0x58cd10.addEventListener("click", () => {
        _0x58cd10.classList.toggle("expanded");
        if (_0x99b214 !== "openlist") {
          _0x99b214 = "openlist";
          const _0x31864d = _0x39e940();
          if (_0x31864d.openlist && _0x31864d.openlist.url) {
            const _0x5a02d5 = _0x15127f("openlist");
            _0xa02f33({
              cloudType: "openlist",
              path: _0x5a02d5.path || "/",
              historyOverride: _0x5a02d5.historyOverride,
              replaceHistory: true
            });
            _0x2a7322();
          } else {
            _0x3009af();
          }
          _0x11ec97();
        } else if (_0x58cd10.classList.contains("expanded")) {
          _0x2a7322();
        }
      });
    }
    const _0x4ff36b = document.getElementById("cbCD2SettingsBtn");
    if (_0x4ff36b) {
      _0x4ff36b.addEventListener("click", _0x3b4106 => {
        _0x3b4106.stopPropagation();
        const _0xd4a868 = _0x39e940();
        if (_0xd4a868.cd2 && _0xd4a868.cd2.url) {
          _0x38a057("cd2");
          return;
        }
        if (typeof window.cd2ShowConfigDialog === "function") {
          window.cd2ShowConfigDialog("cd2");
        } else if (typeof cd2ShowConfigDialog === "function") {
          cd2ShowConfigDialog("cd2");
        }
      });
    }
    const _0x2df9ef = document.getElementById("cbOpenListSettingsBtn");
    if (_0x2df9ef) {
      _0x2df9ef.addEventListener("click", _0x34ab15 => {
        _0x34ab15.stopPropagation();
        const _0x2d680d = _0x39e940();
        if (_0x2d680d.openlist && _0x2d680d.openlist.url) {
          _0x38a057("openlist");
          return;
        }
        if (typeof window.cd2ShowConfigDialog === "function") {
          window.cd2ShowConfigDialog("openlist");
        } else if (typeof cd2ShowConfigDialog === "function") {
          cd2ShowConfigDialog("openlist");
        }
      });
    }
    const _0x4acb29 = document.getElementById("cbWebdavItem");
    if (_0x4acb29) {
      _0x4acb29.addEventListener("click", () => {
        _0x4acb29.classList.toggle("expanded");
        if (_0x99b214 !== "webdav") {
          _0x99b214 = "webdav";
          const _0x4e8dbd = _0x39e940();
          if (_0x4e8dbd.webdav && _0x4e8dbd.webdav.url) {
            const _0xb68bfb = _0x15127f("webdav");
            _0xa02f33({
              cloudType: "webdav",
              path: _0xb68bfb.path || "/",
              historyOverride: _0xb68bfb.historyOverride,
              replaceHistory: true
            });
            _0x2a7322();
          } else {
            _0x3009af();
          }
          _0x11ec97();
        } else if (_0x4acb29.classList.contains("expanded")) {
          _0x2a7322();
        }
      });
    }
    const _0x3d6c03 = document.getElementById("cbWebdavSettingsBtn");
    if (_0x3d6c03) {
      _0x3d6c03.addEventListener("click", _0x2cf85a => {
        _0x2cf85a.stopPropagation();
        const _0x55e6d7 = _0x39e940();
        if (_0x55e6d7.webdav && _0x55e6d7.webdav.url) {
          _0x38a057("webdav");
          return;
        }
        if (typeof window.cd2ShowConfigDialog === "function") {
          window.cd2ShowConfigDialog("webdav");
        } else if (typeof cd2ShowConfigDialog === "function") {
          cd2ShowConfigDialog("webdav");
        }
      });
    }
    const _0x2b9271 = document.getElementById("cbSmbItem");
    if (_0x2b9271) {
      _0x2b9271.addEventListener("click", async () => {
        if (_0x99b214 !== "smb") {
          _0x99b214 = "smb";
          const _0x1c0877 = _0x39e940();
          if (_0x1c0877.smb && _0x1c0877.smb.ip) {
            const _0xe5402c = _0x15127f("smb");
            await _0xa02f33({
              cloudType: "smb",
              path: _0xe5402c.path || "/",
              historyOverride: _0xe5402c.historyOverride,
              replaceHistory: true,
              forceConnect: true
            });
            _0x2a7322();
          } else {
            _0x3009af();
          }
          _0x11ec97();
        } else {
          _0x2b9271.classList.toggle("expanded");
          if (_0x2b9271.classList.contains("expanded")) {
            _0x2a7322();
          }
        }
      });
    }
    const _0x3042f8 = document.getElementById("cbSmbSettingsBtn");
    if (_0x3042f8) {
      _0x3042f8.addEventListener("click", _0x548f9c => {
        _0x548f9c.stopPropagation();
        const _0x5ab3ba = _0x39e940();
        if (_0x5ab3ba.smb && _0x5ab3ba.smb.ip) {
          _0x38a057("smb");
          return;
        }
        if (typeof cd2ShowConfigDialog === "function") {
          cd2ShowConfigDialog("smb");
        } else {
          _0x382393();
        }
      });
    }
    const _0x49e674 = document.getElementById("cbSftpItem");
    if (_0x49e674) {
      _0x49e674.addEventListener("click", async () => {
        if (_0x99b214 !== "sftp") {
          _0x99b214 = "sftp";
          const _0x29948a = _0x39e940();
          if (_0x29948a.sftp && _0x29948a.sftp.host) {
            const _0xab9fb1 = _0x15127f("sftp");
            await _0xa02f33({
              cloudType: "sftp",
              path: _0xab9fb1.path || "/",
              historyOverride: _0xab9fb1.historyOverride,
              replaceHistory: true,
              forceConnect: true
            });
            _0x2a7322();
          } else {
            _0x3009af();
          }
          _0x11ec97();
        } else {
          _0x49e674.classList.toggle("expanded");
          if (_0x49e674.classList.contains("expanded")) {
            _0x2a7322();
          }
        }
      });
    }
    const _0x421622 = document.getElementById("cbSftpSettingsBtn");
    if (_0x421622) {
      _0x421622.addEventListener("click", _0x21a273 => {
        _0x21a273.stopPropagation();
        const _0x12c070 = _0x39e940();
        if (_0x12c070.sftp && _0x12c070.sftp.host) {
          _0x38a057("sftp");
          return;
        }
        if (typeof cd2ShowConfigDialog === "function") {
          cd2ShowConfigDialog("sftp");
        } else {
          _0x54cd75();
        }
      });
    }
    const _0x255734 = document.getElementById("cbDlnaItem");
    if (_0x255734) {
      _0x255734.addEventListener("click", async () => {
        if (_0x99b214 !== "dlna") {
          _0x99b214 = "dlna";
          const _0x4c9358 = _0x15127f("dlna");
          _0x50de36 = _0x4c9358.path || "0";
          _0x381058 = _0x4c9358.stack || ["0"];
          _0x195d28 = _0x4c9358.device || null;
          _0x11ec97();
          if (_0x1e47c2.length === 0) {
            await _0x1419b4();
          } else if (_0x195d28) {
            _0xa02f33({
              cloudType: "dlna",
              path: _0x50de36,
              device: _0x195d28,
              deviceKey: _0x195d28.controlUrl,
              dlnaStack: _0x381058,
              replaceHistory: true
            });
            _0x2a7322();
          } else {
            _0x2a7322();
          }
        } else {
          _0x255734.classList.toggle("expanded");
          if (_0x255734.classList.contains("expanded")) {
            _0x2a7322();
          }
        }
      });
    }
    const _0x16fb9e = document.getElementById("cbDlnaRefreshBtn");
    if (_0x16fb9e) {
      _0x16fb9e.addEventListener("click", _0x69516d => {
        _0x69516d.stopPropagation();
        _0x1e47c2 = [];
        _0x195d28 = null;
        _0x1419b4();
      });
    }
    const _0x41ce10 = document.getElementById("cbBackBtn");
    if (_0x41ce10) {
      _0x41ce10.addEventListener("click", _0x4126e9 => {
        _0x4126e9.stopPropagation();
        if (_0x99b214 === "dlna") {
          if (_0x381058.length > 1) {
            _0x381058.pop();
            var _0x4e0e4a = _0x381058[_0x381058.length - 1] || "0";
            _0xa02f33({
              cloudType: "dlna",
              path: _0x4e0e4a,
              dlnaStack: _0x381058.slice(0),
              replaceHistory: true
            });
          }
        } else if (_0xe7cbbb.length > 1) {
          _0xe7cbbb.pop();
          const _0x49c319 = _0xe7cbbb[_0xe7cbbb.length - 1] || "/";
          _0xa02f33({
            cloudType: _0x99b214,
            path: _0x49c319,
            historyOverride: _0xe7cbbb.slice(0),
            replaceHistory: true
          });
        }
      });
    }
    const _0x2a9469 = document.getElementById("cbCloudSearchBtn");
    const _0xb9bef = document.getElementById("cbCloudSearchInput");
    const _0x4c6fc5 = document.getElementById("cbCloudSearchWrap");
    _0x236b46();
    _0x316eab();
    if (_0x2a9469) {
      _0x2a9469.addEventListener("click", _0x14751b => {
        _0x14751b.preventDefault();
        _0x14751b.stopPropagation();
        if (_0x431de1()) {
          _0x2a0e32();
        } else {
          _0x4ba325();
        }
      });
    }
    if (_0xb9bef) {
      _0xb9bef.addEventListener("input", _0x4b8815 => {
        _0x4b8815.stopPropagation();
        _0x21b3cc();
      });
      _0xb9bef.addEventListener("keydown", _0x2320b4 => {
        _0x2320b4.stopPropagation();
        if (_0x2320b4.key === "Escape") {
          _0x2a0e32();
          _0x2320b4.preventDefault();
        }
      });
    }
    document.addEventListener("click", _0x543297 => {
      if (!_0x431de1()) {
        return;
      }
      if (_0x4c6fc5 && _0x4c6fc5.contains(_0x543297.target)) {
        return;
      }
      _0x2a0e32();
    });
    const _0x4cc4e1 = document.getElementById("cbSortBtn");
    const _0x14f3b6 = document.getElementById("cbSortWrap");
    const _0x30f615 = document.getElementById("cbSortDropdown");
    const _0x2bf696 = function () {
      if (!_0x30f615) {
        return;
      }
      _0x30f615.querySelectorAll(".cb-sort-option").forEach(function (_0x2d272d) {
        const _0xb700f8 = _0x2d272d.dataset.sort === _0x14a606;
        _0x2d272d.classList.toggle("selected", _0xb700f8);
        const _0x4c23d6 = _0x2d272d.querySelector(".cb-sort-arrow");
        if (_0x4c23d6) {
          const _0x413f2e = _0x186df3[_0x2d272d.dataset.sort] || _0x1c4fde[_0x2d272d.dataset.sort] || 1;
          _0x4c23d6.textContent = _0xb700f8 ? _0x413f2e === 1 ? "↓" : "↑" : "";
        }
      });
    };
    if (_0x4cc4e1 && _0x30f615) {
      _0x2bf696();
      _0x4cc4e1.addEventListener("click", _0x25b10e => {
        _0x25b10e.preventDefault();
        _0x25b10e.stopPropagation();
        const _0x214dbe = !_0x30f615.classList.contains("open");
        if (_0x214dbe) {
          try {
            _0x2a0e32();
          } catch (_0x4d1ae2) {}
          _0x2bf696();
        }
        _0x30f615.classList.toggle("open", _0x214dbe);
      });
      _0x30f615.addEventListener("click", _0x3e980c => {
        const _0x20a9ca = _0x3e980c.target.closest(".cb-sort-option");
        _0x3e980c.stopPropagation();
        if (!_0x20a9ca) {
          return;
        }
        const _0x242b83 = _0x20a9ca.dataset.sort;
        if (_0x242b83 === "time" || _0x242b83 === "size" || _0x242b83 === "type" || _0x242b83 === "name") {
          if (_0x242b83 === _0x14a606) {
            _0x186df3[_0x242b83] = -(_0x186df3[_0x242b83] || _0x1c4fde[_0x242b83] || 1);
          } else {
            _0x14a606 = _0x242b83;
            try {
              localStorage.setItem("cb_sort_mode", _0x242b83);
            } catch (_0x589b7c) {}
          }
          try {
            localStorage.setItem("cb_sort_dir", JSON.stringify(_0x186df3));
          } catch (_0x3f09eb) {}
          _0x2bf696();
          _0x21a62a();
        }
        _0x30f615.classList.remove("open");
      });
      document.addEventListener("click", _0x1efc88 => {
        if (!_0x30f615.classList.contains("open")) {
          return;
        }
        if (_0x14f3b6 && _0x14f3b6.contains(_0x1efc88.target)) {
          return;
        }
        _0x30f615.classList.remove("open");
      }, true);
    }
    const _0x2b318a = document.getElementById("cbBlurToggleBtn");
    const _0x58ef60 = "cb_blur_off";
    const _0x4a0a7f = function (_0x558b99) {
      try {
        document.body.classList.toggle("cb-noblur", !!_0x558b99);
      } catch (_0x17ec10) {}
      try {
        if (typeof _0x37be55 === "function") {
          _0x37be55();
        }
      } catch (_0x491485) {}
      if (_0x2b318a) {
        _0x2b318a.title = _0x558b99 ? "显示模糊背景" : "隐藏模糊背景";
        _0x2b318a.setAttribute("aria-pressed", _0x558b99 ? "true" : "false");
      }
    };
    let _0x2b2c07 = false;
    try {
      _0x2b2c07 = localStorage.getItem(_0x58ef60) === "1";
    } catch (_0xdd2b20) {}
    _0x4a0a7f(_0x2b2c07);
    if (_0x2b318a) {
      _0x2b318a.addEventListener("click", _0xc3a6c7 => {
        _0xc3a6c7.preventDefault();
        _0xc3a6c7.stopPropagation();
        _0x2b2c07 = !_0x2b2c07;
        try {
          localStorage.setItem(_0x58ef60, _0x2b2c07 ? "1" : "0");
        } catch (_0x38a6d8) {}
        _0x4a0a7f(_0x2b2c07);
      });
    }
    const _0x538e47 = document.getElementById("cbRefreshBtn");
    if (_0x538e47) {
      _0x538e47.addEventListener("click", _0x5537ad => {
        _0x5537ad.stopPropagation();
        if (_0x5168c2) {
          _0x3f9da0(_0x50de36);
          if (window._showToast) {
            window._showToast("已刷新", "🔄");
          }
        }
      });
    }
    var _0x1f89c9 = null;
    function _0xe5a785() {
      _0x1f89c9 = null;
      var _0x42339b = document.getElementById("cbUploadBtn");
      if (_0x42339b) {
        _0x42339b.title = "上传文件到当前目录";
        _0x42339b.style.color = "";
      }
    }
    const _0x467d7c = document.getElementById("cbUploadBtn");
    if (_0x467d7c) {
      _0x467d7c.addEventListener("click", async _0x5e4d65 => {
        _0x5e4d65.stopPropagation();
        if (!_0x5168c2 || _0x99b214 !== "smb" && _0x99b214 !== "sftp") {
          return;
        }
        if (_0x1f89c9) {
          try {
            window.ipcRenderer.invoke("nas-upload-cancel", _0x1f89c9);
          } catch (_0x5da83b) {}
          _0xe5a785();
          if (window._showToast) {
            window._showToast("已取消上传", "🚫");
          }
          return;
        }
        try {
          var _0x5b1479 = await window.ipcRenderer.invoke("nas-upload-pick-file");
          var _0x247205 = _0x5b1479 && _0x5b1479.success && _0x5b1479.path ? _0x5b1479.path : "";
          if (!_0x247205 || typeof _0x247205 !== "string") {
            return;
          }
          var _0x3a1663 = _0x99b214 === "sftp" ? _0x50de36 || "/" : _0x50de36 || "";
          if (!_0x3a1663 || _0x99b214 === "smb" && !/^\\\\/.test(_0x3a1663) || _0x99b214 === "sftp" && _0x3a1663.charAt(0) !== "/") {
            if (window._showToast) {
              window._showToast("请先进入目标目录", "⚠️");
            }
            return;
          }
          var _0x45c7ea = await window.ipcRenderer.invoke("nas-upload-file", {
            sourcePath: _0x247205,
            targetPath: _0x3a1663
          });
          if (_0x45c7ea && _0x45c7ea.success) {
            _0x1f89c9 = _0x45c7ea.uploadId || null;
            if (_0x1f89c9) {
              _0x467d7c.title = "取消上传";
              _0x467d7c.style.color = "#ff6b6b";
            }
            if (window._showToast) {
              window._showToast("开始上传: " + _0x247205.split(/[\\/]/).pop(), "⬆️");
            }
          } else if (window._showToast) {
            window._showToast("上传启动失败: " + (_0x45c7ea && _0x45c7ea.error || "未知"), "⚠️");
          }
        } catch (_0x3fc52a) {
          if (window._showToast) {
            window._showToast("上传失败: " + (_0x3fc52a && _0x3fc52a.message || _0x3fc52a), "⚠️");
          }
        }
      });
    }
    if (window.ipcRenderer && typeof window.ipcRenderer.on === "function" && !window.__cbUploadProgBound) {
      window.__cbUploadProgBound = true;
      var _0x2dc958 = -1;
      window.ipcRenderer.on("nas-upload-progress-update", function (_0x27097f, _0x397ff8) {
        try {
          if (!_0x397ff8) {
            return;
          }
          if ((_0x397ff8.status === "completed" || _0x397ff8.status === "failed" || _0x397ff8.status === "cancelled") && _0x1f89c9 && _0x397ff8.taskId === _0x1f89c9) {
            _0xe5a785();
          }
          if (_0x397ff8.status === "completed") {
            if (window._showToast) {
              window._showToast("上传完成", "✅");
            }
            _0x2dc958 = -1;
            if (_0x5168c2) {
              _0x3f9da0(_0x50de36);
            }
            return;
          }
          if (_0x397ff8.status === "failed") {
            if (window._showToast) {
              window._showToast("上传失败", "⚠️");
            }
            _0x2dc958 = -1;
            return;
          }
          if (_0x397ff8.status === "cancelled") {
            _0x2dc958 = -1;
            return;
          }
          var _0x19a8de = Math.floor((_0x397ff8.progress || 0) * 100);
          if (_0x19a8de !== _0x2dc958 && _0x19a8de % 10 === 0) {
            _0x2dc958 = _0x19a8de;
            if (window._showToast) {
              window._showToast("上传中 " + _0x19a8de + "%", "⬆️");
            }
          }
        } catch (_0x330a0d) {}
      });
    }
    const _0x53e729 = document.getElementById("cbBatchEditBtn");
    if (_0x53e729) {
      _0x53e729.addEventListener("click", _0x311a36 => {
        _0x311a36.stopPropagation();
        if (_0x4a0344) {
          _0x6ab5ed();
        } else {
          _0x1a621a();
        }
      });
    }
    const _0x46f831 = document.getElementById("cbBatchConfirm");
    if (_0x46f831) {
      _0x46f831.addEventListener("click", _0x43282d => {
        _0x43282d.stopPropagation();
        _0x143df0();
      });
    }
    const _0x21df45 = document.getElementById("cbBatchInput");
    if (_0x21df45) {
      _0x21df45.addEventListener("input", () => {
        _0x3d9ceb = null;
        if (_0x58305b) {
          clearTimeout(_0x58305b);
        }
        _0x58305b = setTimeout(() => {
          _0x1c46bc(_0x21df45.value.trim());
        }, 400);
      });
    }
    document.addEventListener("click", _0x429a51 => {
      const _0x3b3a2e = document.getElementById("cbBatchDropdown");
      const _0xfd49de = document.querySelector(".cb-batch-input-wrap");
      if (_0x3b3a2e && _0x3b3a2e.classList.contains("active") && _0xfd49de && !_0xfd49de.contains(_0x429a51.target) && !_0x3b3a2e.contains(_0x429a51.target)) {
        _0x3b3a2e.classList.remove("active");
      }
    });
    const _0xc5f061 = document.getElementById("cbBatchCancelBtn");
    if (_0xc5f061) {
      _0xc5f061.addEventListener("click", _0x2e01b8 => {
        _0x2e01b8.stopPropagation();
        _0x4f37e1();
        _0x3d9ceb = null;
        _0x6ab5ed();
      });
    }
    const _0x547ca3 = document.getElementById("cbBatchSelAll");
    if (_0x547ca3) {
      _0x547ca3.addEventListener("click", _0x57a2e5 => {
        _0x57a2e5.stopPropagation();
        _0x58985b();
      });
    }
    document.addEventListener("keydown", _0x412bac => {
      if (_0x412bac.key === "Escape") {
        if (_0x431de1()) {
          _0x2a0e32();
          _0x412bac.preventDefault();
          return;
        }
        const _0x505023 = document.getElementById("cbOverlay");
        if (_0x505023 && _0x505023.classList.contains("active")) {
          _0x302a51();
          _0x412bac.preventDefault();
        }
      }
    });
    document.querySelectorAll(".pw-nav-item-top[data-page=\"cloudbrowser\"], .pw-nav-item-alt[data-page=\"cloudbrowser\"]").forEach(_0x9f65c => {
      _0x9f65c.addEventListener("click", () => {
        _0x309e48();
      });
    });
    window.cbOpen = _0x309e48;
    window.cbClose = _0x302a51;
    window.cbLoadConfig = _0x39e940;
    window.cbDirectPlay = _0x6e200f;
    window.cbResolveStrmTarget = _0x59157d;
    window.cbReadStrmTarget = _0x14c6c5;
    window.cbInitPage = _0x48b7c1;
    window.cbEnhancedSearch = _0x186768;
    window.cbUpdateConnectionStatus = _0x11ec97;
    window.cbUpdateVideoCard = _0x128cf8;
    window.cbSetConnectionState = function (_0x173d92, _0x389f25, _0x1482b4) {
      if (typeof _0x173d92 === "boolean") {
        _0x5168c2 = _0x173d92;
      }
      if (_0x389f25 !== undefined && _0x389f25 !== null) {
        if (_0x389f25 !== _0x99b214) {
          const _0x35320c = _0x15127f(_0x389f25);
          if (_0x389f25 === "dlna") {
            _0x50de36 = _0x35320c.path || "0";
            _0x381058 = _0x35320c.stack || ["0"];
            if (_0x35320c.device) {
              _0x195d28 = _0x35320c.device;
            }
          } else {
            _0x50de36 = _0x35320c.path || "/";
            _0xe7cbbb = Array.isArray(_0x35320c.historyOverride) && _0x35320c.historyOverride.length ? _0x35320c.historyOverride.slice(0) : [_0x50de36];
          }
        }
        _0x99b214 = _0x389f25;
        if (typeof _0x173d92 === "boolean" && typeof _0x43fb43[_0x389f25] !== "undefined") {
          _0x43fb43[_0x389f25] = _0x173d92;
        }
      }
      if (_0x1482b4 !== undefined) {
        _0x518fa6 = _0x1482b4;
        if (_0x389f25 && typeof _0xd873e8[_0x389f25] !== "undefined") {
          _0xd873e8[_0x389f25] = _0x1482b4;
        }
      }
      _0x11ec97();
    };
    window.cbCloudBrowserClearLastLocations = _0x2984bc;
    window.cbCloudBrowserNotifyConfigChanged = _0x378f00;
    window.cbIsShowingDirectory = function (_0x2713f8, _0x2d9c1c) {
      try {
        if (!_0x2713f8 || _0x99b214 !== _0x2713f8) {
          return false;
        }
        if (_0x1fdaed(_0x2d9c1c, _0x2713f8) !== _0x1fdaed(_0x50de36, _0x2713f8)) {
          return false;
        }
        var _0x2c2688 = document.getElementById("cbFilesGrid");
        return !!_0x2c2688 && !!(_0x2c2688.children.length > 0);
      } catch (_0x5d1433) {
        return false;
      }
    };
    console.log("[CloudBrowser] 云盘浏览器 V12 初始化完成");
  }
  try {
    var _0x58d672 = Object.create(null);
    var _0x11a353 = Object.create(null);
    var _0x274d6d = Object.create(null);
    function _0x3d2559() {
      try {
        var _0x2fac58 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.libraryCore || {};
        return _0x2fac58.webdavDeepList !== false;
      } catch (_0x1865c8) {
        return true;
      }
    }
    function _0x196520() {
      try {
        var _0x2dbc7c = Number((window.PLAYER_CONFIG && window.PLAYER_CONFIG.libraryCore || {}).webdavDeepListMaxEntries);
        if (Number.isFinite(_0x2dbc7c) && _0x2dbc7c >= 100) {
          return Math.min(100000, Math.floor(_0x2dbc7c));
        }
      } catch (_0x1cfaf6) {}
      return 20000;
    }
    function _0x1ae4ae(_0x1c8b16, _0x28ff65) {
      var _0x5b5f15 = "";
      try {
        _0x5b5f15 = new URL(String(_0x28ff65 && _0x28ff65.url || "")).origin;
      } catch (_0x28bab2) {
        _0x5b5f15 = String(_0x28ff65 && _0x28ff65.url || "").split("/").slice(0, 3).join("/");
      }
      return String(_0x1c8b16 || "webdav") + "|" + _0x5b5f15 + "|" + String(_0x28ff65 && _0x28ff65.username || "");
    }
    function _0x2ebb4a(_0xbd884c) {
      var _0x46ee6e = String(_0xbd884c || "/").replace(/\/+$/, "");
      return _0x46ee6e || "/";
    }
    function _0x2451ef(_0x4d4e2a) {
      var _0x308940 = _0x2ebb4a(_0x4d4e2a);
      if (_0x308940 === "/") {
        return null;
      }
      var _0x5be7fd = _0x308940.lastIndexOf("/");
      if (_0x5be7fd <= 0) {
        return "/";
      } else {
        return _0x308940.slice(0, _0x5be7fd);
      }
    }
    function _0x39429b(_0x446c51, _0x2803fc) {
      _0x446c51 = _0x2ebb4a(_0x446c51);
      _0x2803fc = _0x2ebb4a(_0x2803fc);
      if (_0x2803fc === "/") {
        if (_0x446c51 === "/") {
          return "";
        } else {
          return _0x446c51.replace(/^\//, "");
        }
      }
      if (_0x446c51 === _0x2803fc) {
        return "";
      }
      if (_0x446c51.indexOf(_0x2803fc + "/") === 0) {
        return _0x446c51.slice(_0x2803fc.length + 1);
      }
      return null;
    }
    function _0x319915(_0x3586dd, _0x5e1043) {
      var _0x51b2b8 = Object.create(null);
      var _0x11998d = Object.create(null);
      function _0x2019cf(_0x2005f2, _0x24b104) {
        _0x2005f2 = _0x2ebb4a(_0x2005f2);
        if (!_0x51b2b8[_0x2005f2]) {
          _0x51b2b8[_0x2005f2] = [];
        }
        var _0x106e24 = _0x51b2b8[_0x2005f2];
        for (var _0x239507 = 0; _0x239507 < _0x106e24.length; _0x239507++) {
          if (_0x106e24[_0x239507].path === _0x24b104.path) {
            if (_0x106e24[_0x239507]._synthesized && !_0x24b104._synthesized) {
              _0x106e24[_0x239507] = _0x24b104;
            }
            return;
          }
        }
        _0x106e24.push(_0x24b104);
      }
      function _0x467f1e(_0x2ea9b7, _0x575816) {
        _0x2ea9b7 = _0x2ebb4a(_0x2ea9b7);
        _0x575816 = _0x2ebb4a(_0x575816);
        if (_0x2ea9b7 === _0x575816) {
          return;
        }
        if (_0x575816 !== "/" && _0x2ea9b7 !== _0x575816 && _0x2ea9b7.indexOf(_0x575816 + "/") !== 0) {
          return;
        }
        if (_0x11998d[_0x2ea9b7]) {
          return;
        }
        _0x11998d[_0x2ea9b7] = true;
        var _0x26b1f1 = _0x2451ef(_0x2ea9b7);
        if (!_0x26b1f1) {
          return;
        }
        _0x467f1e(_0x26b1f1, _0x575816);
        _0x2019cf(_0x26b1f1, {
          name: _0x2ea9b7.slice(_0x2ea9b7.lastIndexOf("/") + 1),
          isDir: true,
          size: 0,
          path: _0x2ea9b7,
          modified: "",
          etag: "",
          _synthesized: true
        });
      }
      (_0x3586dd || []).forEach(function (_0x5df714) {
        if (!_0x5df714 || !_0x5df714.path) {
          return;
        }
        var _0x7d6e3d = _0x2ebb4a(_0x5df714.path);
        var _0x1b9029 = _0x2451ef(_0x7d6e3d);
        if (!_0x1b9029) {
          return;
        }
        _0x467f1e(_0x1b9029, _0x5e1043);
        if (_0x5df714.isDir) {
          _0x11998d[_0x7d6e3d] = true;
        }
        _0x2019cf(_0x1b9029, _0x5df714);
      });
      return _0x51b2b8;
    }
    async function _0x4f280e(_0x449020, _0x14e4ed, _0x393684, _0x1f41f1) {
      if (!_0x3d2559()) {
        return null;
      }
      if (!_0x393684 || !_0x393684.url) {
        return null;
      }
      if (_0x449020 !== "cd2" && _0x449020 !== "openlist" && _0x449020 !== "webdav") {
        return null;
      }
      var _0x5d8d62 = _0x1ae4ae(_0x449020, _0x393684);
      var _0x471020 = _0x2ebb4a(_0x14e4ed || "/");
      if (_0x1f41f1 && _0x1f41f1.forceConnect) {
        delete _0x58d672[_0x5d8d62];
        var _0x519a98 = _0x11a353[_0x5d8d62];
        if (_0x519a98 === "propfind_failed" || _0x519a98 === "timeout" || _0x519a98 === "too_many_entries" || _0x519a98 === "parse_failed") {
          delete _0x11a353[_0x5d8d62];
        }
      }
      if (_0x11a353[_0x5d8d62]) {
        return null;
      }
      var _0x4a4b30 = _0x58d672[_0x5d8d62];
      if (_0x4a4b30 && _0x4a4b30.byParent) {
        var _0x5a6983 = _0x39429b(_0x471020, _0x4a4b30.rootPath);
        if (_0x5a6983 == null) {
          return null;
        }
        var _0x157b90 = (_0x4a4b30.byParent[_0x471020] || []).slice();
        try {
          _0x157b90._listingComplete = true;
          _0x157b90._fromDeepList = true;
        } catch (_0x3b0cd8) {}
        return _0x157b90;
      }
      if (_0x274d6d[_0x5d8d62]) {
        try {
          await _0x274d6d[_0x5d8d62];
        } catch (_0x122f89) {
          if (_0x122f89 && (_0x122f89.code === "auth" || _0x122f89.code === "auth_locked")) {
            throw _0x122f89;
          }
        }
        _0x4a4b30 = _0x58d672[_0x5d8d62];
        if (_0x4a4b30 && _0x4a4b30.byParent && _0x39429b(_0x471020, _0x4a4b30.rootPath) != null) {
          var _0x2dd0fc = (_0x4a4b30.byParent[_0x471020] || []).slice();
          try {
            _0x2dd0fc._listingComplete = true;
            _0x2dd0fc._fromDeepList = true;
          } catch (_0x1d6696) {}
          return _0x2dd0fc;
        }
        return null;
      }
      var _0xafb8c6 = async function () {
        var _0x456fc7 = Number(_0x1f41f1 && _0x1f41f1.cloudListTimeoutMs);
        if (!Number.isFinite(_0x456fc7) || _0x456fc7 < 1000) {
          _0x456fc7 = 45000;
          try {
            var _0x4dc650 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping || {};
            var _0x5d7535 = Number(_0x4dc650.cloudListTimeoutMs);
            if (Number.isFinite(_0x5d7535) && _0x5d7535 >= 5000) {
              _0x456fc7 = Math.min(600000, Math.floor(_0x5d7535));
            }
          } catch (_0xf21bed) {
            _0x456fc7 = 45000;
          }
        }
        _0x456fc7 = Math.min(600000, Math.max(120000, Math.floor(_0x456fc7)));
        var _0x4f6c7a = String(_0x393684.url || "").replace(/\/+$/g, "");
        var _0x5cea0d = _0x471020 === "/" ? _0x4f6c7a + "/" : _0x4f6c7a + _0x185d75(_0x471020) + "/";
        var _0x1845fd;
        try {
          _0x1845fd = await _0x2277c8(_0x5cea0d, _0x393684.username, _0x393684.password, "infinity", _0x456fc7, {
            preferRust: true
          });
        } catch (_0x2a8080) {
          _0x11a353[_0x5d8d62] = _0x2a8080 && _0x2a8080.code === "timeout" ? "timeout" : "propfind_failed";
          return null;
        }
        var _0x25d286 = Number(_0x1845fd && _0x1845fd.status || 0);
        if (_0x449020 === "openlist" && (_0x25d286 === 401 || _0x25d286 === 429)) {
          throw _0x136b35(_0x25d286, _0x449020, _0x471020);
        }
        if (_0x25d286 === 400 || _0x25d286 === 403 || _0x25d286 === 405 || _0x25d286 === 409 || _0x25d286 === 501) {
          _0x11a353[_0x5d8d62] = "http_" + _0x25d286;
          return null;
        }
        if (_0x25d286 !== 200 && _0x25d286 !== 207) {
          _0x11a353[_0x5d8d62] = "http_" + _0x25d286;
          return null;
        }
        var _0x505abe;
        try {
          _0x505abe = _0x583723(_0x1845fd.text, _0x471020, {
            requireComplete: true,
            sourceType: _0x449020,
            requestUrl: _0x5cea0d
          });
        } catch (_0x3dab0d) {
          _0x11a353[_0x5d8d62] = "parse_failed";
          return null;
        }
        if (!Array.isArray(_0x505abe)) {
          _0x11a353[_0x5d8d62] = "parse_failed";
          return null;
        }
        if (_0x505abe.length > _0x196520()) {
          _0x11a353[_0x5d8d62] = "too_many_entries";
          return null;
        }
        var _0x4b6635 = _0x505abe.some(function (_0x266a46) {
          var _0x57f8ed = _0x39429b(_0x266a46 && _0x266a46.path, _0x471020);
          return !!_0x57f8ed && !!(_0x57f8ed.indexOf("/") >= 0);
        });
        if (!_0x4b6635) {
          _0x11a353[_0x5d8d62] = "depth1-only";
          try {
            _0x505abe._listingComplete = true;
            _0x505abe._fromDeepList = false;
          } catch (_0x183243) {}
          return _0x505abe;
        }
        _0x58d672[_0x5d8d62] = {
          rootPath: _0x471020,
          byParent: _0x319915(_0x505abe, _0x471020),
          fetchedAt: Date.now()
        };
        var _0x320f08 = (_0x58d672[_0x5d8d62].byParent[_0x471020] || []).slice();
        try {
          _0x320f08._listingComplete = true;
          _0x320f08._fromDeepList = true;
        } catch (_0x2388bd) {}
        return _0x320f08;
      }().finally(function () {
        delete _0x274d6d[_0x5d8d62];
      });
      _0x274d6d[_0x5d8d62] = _0xafb8c6;
      return _0xafb8c6;
    }
    window.cbHomeGetLibraryAutoSources = function (_0x51359e) {
      var _0x1323b3 = _0x51359e || {};
      var _0xfd0461 = _0x39e940();
      var _0x5f36d7 = {
        cd2: "CloudDrive2",
        openlist: "OpenList",
        webdav: "WebDAV"
      };
      var _0x4bcf74 = [];
      ["cd2", "openlist", "webdav"].forEach(function (_0x5f5cbc) {
        if (_0x1323b3.filter && _0x1323b3.filter !== _0x5f5cbc) {
          return;
        }
        var _0x116602 = _0xfd0461[_0x5f5cbc] || {};
        if (!_0x116602.url) {
          return;
        }
        var _0x50081d = _0x1fdaed(_0x116602.rootPath || "/", _0x5f5cbc);
        _0x4bcf74.push({
          type: _0x5f5cbc,
          cloudType: _0x5f5cbc,
          path: _0x50081d,
          label: _0x5f36d7[_0x5f5cbc],
          sourceKey: _0x57e021(_0x5f5cbc, _0x116602),
          enabled: true,
          _autoRoot: true
        });
      });
      return _0x4bcf74;
    };
    window.cbHomeListCloudDirectory = async function (_0x353665, _0x46bbea, _0x2e4c4c) {
      var _0x3c13cc = _0x2e4c4c || {};
      var _0xe3e717 = _0x353665 || _0x99b214 || "cd2";
      var _0x120ed1 = _0x39e940();
      var _0x3e3ea1 = _0x120ed1[_0xe3e717] || {};
      var _0x1b55b7 = _0xe3e717 === "cd2" || _0xe3e717 === "openlist" || _0xe3e717 === "webdav";
      var _0x54ed2f = _0x1b55b7 || _0xe3e717 === "smb" || _0xe3e717 === "sftp";
      if (_0xe3e717 === "dlna") {
        if (_0x3c13cc.ensureReady && !_0x1e47c2.length) {
          await _0x1419b4();
        }
        var _0x47ac88 = null;
        if (_0x3c13cc.deviceKey) {
          _0x47ac88 = _0x1e47c2.find(function (_0x3165be) {
            return _0x3165be && _0x3165be.controlUrl === _0x3c13cc.deviceKey;
          }) || null;
        }
        if (!_0x47ac88 && _0x3c13cc.device) {
          _0x47ac88 = _0x3c13cc.device;
        }
        if (!_0x47ac88) {
          _0x47ac88 = _0x195d28;
        }
        if (!_0x47ac88) {
          throw new Error("DLNA 设备不可用(未发现/未选择设备)");
        }
        if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
          throw new Error("IPC 不可用");
        }
        var _0x21c256 = await _0x4f16c0(_0x1b056a(_0x47ac88.controlUrl, String(_0x46bbea || "0"), {
          requireComplete: _0x3c13cc.libraryScan === true,
          path: _0x46bbea || "0"
        }), "dlna", _0x46bbea || "0", _0x3c13cc);
        if (!_0x21c256 || !_0x21c256.success || !Array.isArray(_0x21c256.items)) {
          throw new Error(_0x21c256 && _0x21c256.error || "DLNA 浏览失败");
        }
        return _0x21c256.items.map(function (_0x2aca0e) {
          return {
            name: _0x2aca0e.title || _0x2aca0e.name || "",
            isDir: !!_0x2aca0e.isDir,
            size: _0x2aca0e.size || 0,
            path: _0x2aca0e.isDir ? String(_0x2aca0e.id || "0") : String(_0x2aca0e.url || _0x2aca0e.id || ""),
            objectId: String(_0x2aca0e.id || ""),
            url: _0x2aca0e.url || "",
            deviceKey: _0x47ac88.controlUrl
          };
        });
      }
      if (_0x1b55b7 && !_0x3e3ea1.url) {
        throw _0x552713("not_configured", _0xe3e717 + " 未配置有效服务地址", {
          sourceType: _0xe3e717,
          path: _0x46bbea || "/",
          retryable: false
        });
      }
      if (_0xe3e717 === "smb" && (!_0x3e3ea1 || !_0x3e3ea1.ip)) {
        throw _0x552713("not_configured", "SMB 未配置", {
          sourceType: _0xe3e717,
          retryable: false
        });
      }
      if (_0xe3e717 === "sftp" && (!_0x3e3ea1 || !_0x3e3ea1.host)) {
        throw _0x552713("not_configured", "SFTP 未配置", {
          sourceType: _0xe3e717,
          retryable: false
        });
      }
      var _0x266c21 = null;
      var _0x324d2a = String(_0x3c13cc.sourceKey || "").trim();
      var _0x5affac = _0x52232e(_0x324d2a) ? _0x324d2a : "";
      if (_0x54ed2f) {
        var _0x38a9c4 = _0x57e021(_0xe3e717, _0x3e3ea1);
        if (_0x5affac && _0x5affac !== _0x38a9c4) {
          throw _0x552713("source_changed", _0xe3e717 + " 云盘来源已变化，请重新开始扫描", {
            sourceType: _0xe3e717,
            path: _0x46bbea || "/",
            retryable: false
          });
        }
        _0x266c21 = Object.freeze(Object.assign({}, _0x3e3ea1));
      }
      var _0x5ca68a = (_0xe3e717 === "smb" || _0xe3e717 === "sftp") && !!_0x5affac;
      if (_0x3c13cc.ensureReady || _0x5ca68a) {
        var _0x2d9795 = await _0x590561(_0xe3e717, {
          forceConnect: !!_0x3c13cc.forceConnect,
          sourceConfigSnapshot: _0x266c21
        });
        if (!_0x2d9795) {
          throw _0x552713("not_ready", _0xe3e717 + " 连接未就绪", {
            sourceType: _0xe3e717,
            path: _0x46bbea || "/",
            retryable: true
          });
        }
      }
      if (_0x54ed2f && _0x5affac) {
        var _0x2372f2 = _0x39e940()[_0xe3e717] || {};
        if (_0x57e021(_0xe3e717, _0x2372f2) !== _0x5affac || (_0xe3e717 === "smb" || _0xe3e717 === "sftp") && _0x3e8644[_0xe3e717] !== _0x5affac) {
          throw _0x552713("source_changed", _0xe3e717 + " 云盘来源已变化，请重新开始扫描", {
            sourceType: _0xe3e717,
            path: _0x46bbea || "/",
            retryable: false
          });
        }
      }
      if (_0xe3e717 === "openlist" && _0x3c13cc.libraryScan === true && typeof _0x51161c === "function") {
        var _0x3b37aa = _0x51161c((_0x266c21 || _0x3e3ea1).url);
        if (_0x3b37aa) {
          throw _0x136b35(_0x3b37aa.kind === "locked" ? 429 : 401, "openlist", _0x46bbea || "/");
        }
      }
      var _0x5478ca = _0x1fdaed(_0x46bbea || "/", _0xe3e717);
      var _0x5e2cf7 = _0x266c21 ? Object.assign({}, _0x3c13cc, {
        sourceConfigSnapshot: _0x266c21
      }) : _0x3c13cc;
      var _0x4b97b7 = null;
      if (_0x3c13cc.libraryScan === true && _0x1b55b7 && typeof _0x4f280e === "function") {
        try {
          _0x4b97b7 = await _0x4f280e(_0xe3e717, _0x5478ca, _0x266c21 || _0x3e3ea1, _0x5e2cf7);
        } catch (_0x4ec767) {
          if (_0x4ec767 && (_0x4ec767.code === "auth" || _0x4ec767.code === "auth_locked")) {
            throw _0x4ec767;
          }
          _0x4b97b7 = null;
        }
      }
      if (!Array.isArray(_0x4b97b7)) {
        _0x4b97b7 = await _0x1b23b5(_0xe3e717, _0x5478ca, _0x5e2cf7);
      }
      if (_0x54ed2f && _0x5affac) {
        var _0x5d90d6 = _0x39e940()[_0xe3e717] || {};
        if (_0x57e021(_0xe3e717, _0x5d90d6) !== _0x5affac || (_0xe3e717 === "smb" || _0xe3e717 === "sftp") && _0x3e8644[_0xe3e717] !== _0x5affac) {
          throw _0x552713("source_changed", _0xe3e717 + " 云盘来源已变化，请重新开始扫描", {
            sourceType: _0xe3e717,
            path: _0x5478ca,
            retryable: false
          });
        }
      }
      return _0x4b97b7;
    };
    window.cbHomeGetFolderFavorites = function () {
      return _0xcc6c16().slice(0);
    };
    window.__cbCloudSidecarImgUrl = function (_0x567fd8, _0x3b9c10) {
      try {
        var _0x42298a = String(_0x567fd8 || "");
        if (_0x42298a !== "cd2" && _0x42298a !== "openlist" && _0x42298a !== "webdav") {
          return "";
        }
        var _0x3a129e = String(_0x3b9c10 || "");
        if (!_0x3a129e || _0x3a129e.charAt(0) !== "/") {
          return "";
        }
        var _0x5728bd = window._polarisImgProxy && typeof window._polarisImgProxy.getPort === "function" ? window._polarisImgProxy.getPort() : null;
        if (!_0x5728bd) {
          return "";
        }
        var _0x10f69c = _0x39e940()[_0x42298a] || {};
        var _0x4181d2 = String(_0x10f69c.url || "").replace(/\/+$/, "");
        if (!_0x4181d2) {
          return "";
        }
        var _0x3477d3 = "/cloudimg?url=" + encodeURIComponent(_0x4181d2 + _0x185d75(_0x3a129e));
        if (_0x10f69c.username) {
          _0x3477d3 += "&u=" + encodeURIComponent(_0x10f69c.username) + "&p=" + encodeURIComponent(_0x10f69c.password || "");
        }
        return "http://127.0.0.1:" + _0x5728bd + _0x3477d3;
      } catch (_0xcdc2ce) {
        return "";
      }
    };
    window.cbHomeGetLastLocations = function () {
      return _0xbde514();
    };
    window.cbDirectPlayLibraryItem = function (_0x171594) {
      if (!_0x171594 || !_0x171594.path) {
        return false;
      }
      var _0x2cd65c = _0x171594.cloudType || _0x99b214 || "cd2";
      _0x99b214 = _0x2cd65c;
      if (_0x171594.parentPath) {
        _0x50de36 = _0x171594.parentPath;
      }
      var _0x4eb90c = Object.assign({}, _0x171594);
      if (_0x2cd65c === "dlna" && !_0x4eb90c.dlnaUrl) {
        _0x4eb90c.dlnaUrl = _0x4eb90c.url || _0x4eb90c.path;
      }
      return _0x6e200f(_0x4eb90c) !== false;
    };
    window.cbGuessMountRemoteRoot = _0x4719a4;
    window.cbNavigateToFolder = _0xa02f33;
    Object.defineProperty(window, "cbCurrentType", {
      get: function () {
        return _0x99b214;
      },
      configurable: true
    });
    Object.defineProperty(window, "cbCurrentPath", {
      get: function () {
        return _0x50de36;
      },
      configurable: true
    });
  } catch (_0x1b4d32) {
    console.warn("[CloudBrowser] 路径恢复挂载失败(降级:不影响主流程):", _0x1b4d32);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x19443f);
  } else {
    _0x19443f();
  }
})();
(function () {
  'use strict';

  const _0x4a18e0 = window.API_BASE || "https://myvideoplayer.icu";
  let _0x218d21 = "v1.0.0";
  const _0x133acb = async function () {
    try {
      if (window.ipcRenderer && window.ipcRenderer.invoke) {
        return (await window.ipcRenderer.invoke("app-is-store-build")) === true;
      }
    } catch (_0x1cc910) {}
    return false;
  }();
  _0x133acb.then(function (_0x55e7b3) {
    if (!_0x55e7b3) {
      return;
    }
    const _0x1f7706 = document.getElementById("settingCheckUpdateRow");
    if (_0x1f7706) {
      _0x1f7706.style.display = "none";
    }
  });
  async function _0x5e47fb() {
    try {
      if (window.ipcRenderer && window.ipcRenderer.invoke) {
        const _0x1ae83d = await window.ipcRenderer.invoke("get-app-version");
        if (_0x1ae83d) {
          _0x218d21 = _0x1ae83d.startsWith("v") ? _0x1ae83d : "v" + _0x1ae83d;
          console.log("[Update] 本地版本:", _0x218d21);
        }
      }
    } catch (_0x13ab0) {
      console.log("[Update] 无法获取本地版本号:", _0x13ab0.message);
    }
    window.CINEMA_VERSION = _0x218d21;
    const _0x5aea8e = document.getElementById("settingAppVersion");
    if (_0x5aea8e) {
      _0x5aea8e.textContent = _0x218d21;
    }
  }
  _0x5e47fb();
  async function _0x2869c9() {
    if (await _0x133acb) {
      return;
    }
    try {
      const _0x57df33 = await fetch(_0x4a18e0 + "/api/version/latest", {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },
        cache: "no-store"
      });
      if (_0x57df33.ok) {
        const _0x3a2c56 = await _0x57df33.json();
        if (_0x3a2c56.success && _0x3a2c56.version) {
          const _0x46b499 = _0x3a2c56.version.startsWith("v") ? _0x3a2c56.version : "v" + _0x3a2c56.version;
          const _0x3b3d71 = document.getElementById("settingCheckUpdateVal");
          if (_0x3b3d71) {
            _0x3b3d71.textContent = "最新 " + _0x46b499;
          }
        }
      }
    } catch (_0x46243b) {
      console.log("[Update] 获取服务器版本失败:", _0x46243b.message);
    }
  }
  setTimeout(_0x2869c9, 1000);
  window.CINEMA_VERSION = _0x218d21;
  let _0x4b80d2 = null;
  let _0x414d30 = false;
  let _0x34970f = null;
  function _0x52c65b(_0x386eab, _0x21fc78) {
    const _0x4b4053 = _0x454e76 => _0x454e76.replace(/^v/i, "").split(".").map(_0x2df09d => parseInt(_0x2df09d, 10) || 0);
    const _0x30a68f = _0x4b4053(_0x386eab);
    const _0x2d3cb3 = _0x4b4053(_0x21fc78);
    for (let _0x1b2092 = 0; _0x1b2092 < Math.max(_0x30a68f.length, _0x2d3cb3.length); _0x1b2092++) {
      const _0x416d4b = (_0x30a68f[_0x1b2092] || 0) - (_0x2d3cb3[_0x1b2092] || 0);
      if (_0x416d4b !== 0) {
        return _0x416d4b;
      }
    }
    return 0;
  }
  async function _0x210001() {
    if (await _0x133acb) {
      return;
    }
    try {
      let _0x3af893 = "v1.0.0";
      if (window.ipcRenderer && window.ipcRenderer.invoke) {
        try {
          const _0x3ee6aa = await window.ipcRenderer.invoke("get-app-version");
          if (_0x3ee6aa) {
            _0x3af893 = _0x3ee6aa.startsWith("v") ? _0x3ee6aa : "v" + _0x3ee6aa;
          }
        } catch (_0x3df7cb) {}
      }
      console.log("[Update] 本地版本:", _0x3af893);
      const _0x441331 = await fetch(_0x4a18e0 + "/api/version/latest", {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },
        cache: "no-store"
      });
      if (!_0x441331.ok) {
        console.log("[Update] 服务器响应异常:", _0x441331.status);
        return;
      }
      const _0x2fa1a4 = await _0x441331.json();
      if (!_0x2fa1a4.success || !_0x2fa1a4.version) {
        console.log("[Update] 暂无版本信息");
        return;
      }
      if (_0x52c65b(_0x2fa1a4.version, _0x3af893) > 0) {
        console.log("[Update] 发现新版本:", _0x2fa1a4.version, "本地版本:", _0x3af893);
        _0x4b80d2 = _0x2fa1a4;
        _0x18719d(_0x2fa1a4);
      } else {
        console.log("[Update] 当前已是最新版本:", _0x3af893);
      }
    } catch (_0x4301e2) {
      console.log("[Update] 检查更新失败:", _0x4301e2.message);
    }
  }
  function _0x18719d(_0x2e257d) {
    const _0x3c061a = document.getElementById("updateOverlay");
    const _0x231269 = document.getElementById("updateDialog");
    if (!_0x3c061a || !_0x231269) {
      console.warn("[Update] 更新弹窗元素不存在");
      return;
    }
    _0x414d30 = false;
    _0x34970f = null;
    const _0x156d8c = document.getElementById("updateVersionNum");
    if (_0x156d8c) {
      _0x156d8c.textContent = _0x2e257d.version;
    }
    const _0x3afe6f = document.getElementById("updateDate");
    if (_0x3afe6f && _0x2e257d.publish_time) {
      const _0x2bb424 = new Date(_0x2e257d.publish_time);
      _0x3afe6f.textContent = "更新时间：" + _0x2bb424.toLocaleDateString("zh-CN");
    }
    const _0x35e70d = document.getElementById("updateChangelog");
    if (_0x35e70d && _0x2e257d.changelog) {
      const _0x1ab2cf = _0x2e257d.changelog.split("\n").filter(_0x3c560c => _0x3c560c.trim());
      const _0x373592 = _0x1ab2cf.map(_0x58f990 => _0x58f990.replace(/^[•\-\*]\s*/, "").trim());
      const _0x3b17e3 = _0x373592.map(_0xd8bd91 => {
        return "<div class=\"update-item\">\n            <div class=\"update-dot\"></div>\n            <div class=\"update-text\">" + _0xd8bd91 + "</div>\n          </div>";
      }).join("");
      if (!window.PolarisSolid || !window.PolarisSolid.routeChangelogList || !window.PolarisSolid.routeChangelogList(_0x35e70d, _0x373592)) {
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x35e70d, _0x3b17e3, "set", "I_CLOUD_BROWSER")) {
          _0x35e70d.innerHTML = _0x3b17e3;
        }
      }
    }
    if (_0x2e257d.force_update) {
      _0x231269.classList.add("force-update");
      if (_0x2e257d.min_version && _0x52c65b(_0x218d21, _0x2e257d.min_version) < 0) {
        console.log("[Update] 当前版本低于最低要求，必须更新");
      }
    } else {
      _0x231269.classList.remove("force-update");
    }
    const _0x222127 = document.getElementById("updateProgress");
    const _0x387ffb = document.getElementById("updateBtnPrimary");
    if (_0x222127) {
      _0x222127.classList.remove("active");
    }
    if (_0x387ffb) {
      _0x387ffb.textContent = "立即更新";
      _0x387ffb.disabled = false;
    }
    _0x3c061a.classList.add("active");
  }
  window.closeUpdateDialog = function () {
    const _0x30eca2 = document.getElementById("updateOverlay");
    const _0x331408 = document.getElementById("updateDialog");
    if (_0x331408 && _0x331408.classList.contains("force-update")) {
      if (window._showToast) {
        window._showToast("此版本必须更新后才能使用", "⚠️");
      }
      return;
    }
    if (_0x30eca2) {
      _0x30eca2.classList.remove("active");
    }
  };
  console.log("[Update] 尝试注册进度监听器...");
  console.log("[Update] window.electronAPI:", typeof window.electronAPI);
  console.log("[Update] window.ipcRenderer:", typeof window.ipcRenderer);
  function _0x1a243e(_0x3e8853) {
    console.log("[Update Progress] 收到进度:", _0x3e8853);
    const _0x15e4f2 = document.getElementById("updateProgressFill");
    const _0x4b5ff9 = document.getElementById("updateProgressValue");
    const _0x11cdbc = _0x3e8853 && typeof _0x3e8853.percent === "number" ? _0x3e8853.percent : 0;
    const _0x3e8d95 = _0x3e8853 && _0x3e8853.downloaded ? _0x3e8853.downloaded : 0;
    const _0x250de4 = _0x3e8853 && _0x3e8853.total ? _0x3e8853.total : 0;
    if (_0x15e4f2) {
      _0x15e4f2.style.width = _0x11cdbc + "%";
    }
    if (_0x4b5ff9) {
      const _0x5bbe94 = (_0x3e8d95 / 1024 / 1024).toFixed(1);
      if (_0x250de4 > 0) {
        const _0x5b19c8 = (_0x250de4 / 1024 / 1024).toFixed(1);
        _0x4b5ff9.textContent = _0x5bbe94 + "/" + _0x5b19c8 + " MB (" + _0x11cdbc + "%)";
      } else {
        _0x4b5ff9.textContent = _0x5bbe94 + " MB (" + _0x11cdbc + "%)";
      }
    }
  }
  if (window.electronAPI && window.electronAPI.onUpdateProgress) {
    console.log("[Update] 使用 electronAPI.onUpdateProgress");
    window.electronAPI.onUpdateProgress(_0x1a243e);
  } else if (window.ipcRenderer && window.ipcRenderer.on) {
    console.log("[Update] 使用 window.ipcRenderer.on");
    window.ipcRenderer.on("update-download-progress", _0x1a243e);
  } else if (typeof require !== "undefined") {
    try {
      const {
        ipcRenderer: _0x5b0d56
      } = require("electron");
      console.log("[Update] 使用 require(\"electron\").ipcRenderer");
      _0x5b0d56.on("update-download-progress", (_0x7d6461, _0x1afb56) => {
        _0x1a243e(_0x1afb56);
      });
    } catch (_0x46c2ea) {
      console.error("[Update] require 失败:", _0x46c2ea);
    }
  } else {
    console.log("[Update] 警告: 无法注册进度监听器");
  }
  window.doUpdate = async function () {
    if (await _0x133acb) {
      return;
    }
    if (!_0x4b80d2) {
      return;
    }
    if (_0x414d30) {
      return;
    }
    const _0x37c1bd = document.getElementById("updateProgress");
    const _0x2c72c8 = document.getElementById("updateProgressFill");
    const _0x33d909 = document.getElementById("updateProgressValue");
    const _0x5ddeaa = document.getElementById("updateBtnPrimary");
    const _0x493638 = window.ipcRenderer && window.ipcRenderer.invoke;
    if (!_0x493638) {
      if (_0x4b80d2.download_url) {
        window.open(_0x4b80d2.download_url, "_blank");
      }
      return;
    }
    if (_0x4b80d2.download_url) {
      _0x414d30 = true;
      if (_0x37c1bd) {
        _0x37c1bd.classList.add("active");
      }
      if (_0x2c72c8) {
        _0x2c72c8.style.width = "0%";
      }
      if (_0x33d909) {
        _0x33d909.textContent = "0%";
      }
      if (_0x5ddeaa) {
        _0x5ddeaa.textContent = "下载中...";
        _0x5ddeaa.disabled = true;
      }
      const _0x1bc8d6 = function (_0x41668a) {
        const _0x41f112 = _0x41668a && typeof _0x41668a.percent === "number" ? _0x41668a.percent : 0;
        const _0xa70fc3 = _0x41668a && _0x41668a.downloaded ? _0x41668a.downloaded : 0;
        const _0x293b67 = _0x41668a && _0x41668a.total ? _0x41668a.total : 0;
        if (_0x2c72c8) {
          _0x2c72c8.style.width = _0x41f112 + "%";
        }
        if (_0x33d909) {
          const _0x405510 = (_0xa70fc3 / 1024 / 1024).toFixed(1);
          if (_0x293b67 > 0) {
            const _0x3446d8 = (_0x293b67 / 1024 / 1024).toFixed(1);
            _0x33d909.textContent = _0x405510 + "/" + _0x3446d8 + " MB (" + _0x41f112 + "%)";
          } else {
            _0x33d909.textContent = _0x405510 + " MB (" + _0x41f112 + "%)";
          }
        }
      };
      if (window.electronAPI && window.electronAPI.onUpdateProgress) {
        window.electronAPI.onUpdateProgress(_0x1bc8d6);
      } else if (window.ipcRenderer && window.ipcRenderer.on) {
        window.ipcRenderer.on("update-download-progress", _0x1bc8d6);
      }
      try {
        let _0x47cc16 = _0x4b80d2.download_url;
        if (_0x47cc16.startsWith("/")) {
          _0x47cc16 = _0x4a18e0 + _0x47cc16;
        }
        console.log("[Update] 开始下载:", _0x47cc16);
        const _0x2e4b1c = await window.ipcRenderer.invoke("download-update", _0x47cc16);
        if (_0x2e4b1c && _0x2e4b1c.success) {
          _0x34970f = _0x2e4b1c.filePath;
          if (_0x2c72c8) {
            _0x2c72c8.style.width = "100%";
          }
          if (_0x33d909) {
            _0x33d909.textContent = "100%";
          }
          if (_0x5ddeaa) {
            _0x5ddeaa.textContent = "安装中...";
          }
          console.log("[Update] 下载完成，开始安装:", _0x34970f);
          setTimeout(async () => {
            try {
              const _0x23a135 = await window.ipcRenderer.invoke("install-update", _0x34970f);
              if (!_0x23a135 || !_0x23a135.success) {
                console.log("[Update] 静默安装失败，尝试手动运行");
                if (window._showToast) {
                  window._showToast("正在打开安装程序...", "📦");
                }
                await window.ipcRenderer.invoke("run-installer", _0x34970f);
              }
            } catch (_0x551749) {
              console.error("[Update] 安装失败:", _0x551749);
              if (_0x5ddeaa) {
                _0x5ddeaa.textContent = "安装失败，点击重试";
                _0x5ddeaa.disabled = false;
              }
              _0x414d30 = false;
            }
          }, 1000);
        } else {
          throw new Error(_0x2e4b1c && _0x2e4b1c.error || "下载失败");
        }
      } catch (_0xad44be) {
        console.error("[Update] 下载失败:", _0xad44be);
        _0x414d30 = false;
        if (_0x2c72c8) {
          _0x2c72c8.style.background = "#FF453A";
        }
        if (_0x33d909) {
          _0x33d909.textContent = "下载失败";
        }
        if (_0x5ddeaa) {
          _0x5ddeaa.textContent = "重试下载";
          _0x5ddeaa.disabled = false;
        }
        if (window._showToast) {
          window._showToast("下载失败: " + _0xad44be.message, "❌");
        }
      }
    } else if (window._showToast) {
      window._showToast("请前往官网下载最新版本", "📥");
    }
  };
  setTimeout(() => {
    _0x210001();
  }, 2000);
  window.checkForUpdate = _0x210001;
  window.manualCheckUpdate = async function () {
    if (await _0x133acb) {
      if (window._showToast) {
        window._showToast("商店版由 Microsoft Store 托管更新", "ℹ️");
      }
      return;
    }
    if (window._showToast) {
      window._showToast("正在检查更新...", "🔄");
    }
    let _0x4041b6 = "v1.0.0";
    if (window.ipcRenderer && window.ipcRenderer.invoke) {
      try {
        const _0x41c56a = await window.ipcRenderer.invoke("get-app-version");
        if (_0x41c56a) {
          _0x4041b6 = _0x41c56a.startsWith("v") ? _0x41c56a : "v" + _0x41c56a;
        }
      } catch (_0x3ae746) {}
    }
    try {
      const _0x30fc21 = await fetch(_0x4a18e0 + "/api/version/latest", {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },
        cache: "no-store"
      });
      if (!_0x30fc21.ok) {
        if (window._showToast) {
          window._showToast("检查更新失败，请稍后重试", "❌");
        }
        return;
      }
      const _0x4138f0 = await _0x30fc21.json();
      if (!_0x4138f0.success || !_0x4138f0.version) {
        if (window._showToast) {
          window._showToast("暂无版本信息", "ℹ️");
        }
        return;
      }
      if (_0x52c65b(_0x4138f0.version, _0x4041b6) > 0) {
        _0x4b80d2 = _0x4138f0;
        _0x18719d(_0x4138f0);
      } else if (window._showToast) {
        window._showToast("当前已是最新版本 " + _0x218d21, "✅");
      }
    } catch (_0x3ba373) {
      console.error("[Update] 手动检查更新失败:", _0x3ba373);
      if (window._showToast) {
        window._showToast("检查更新失败: " + _0x3ba373.message, "❌");
      }
    }
  };
  console.log("[Update] 版本更新检测模块已加载");
})();
window.CinemaNotification = function () {
  'use strict';

  const _0x524df2 = window.API_BASE || "https://myvideoplayer.icu";
  function _0x48b19a(_0xc71ce2, _0x4f1b3d) {
    if (typeof window.__polarisFetch === "function") {
      return window.__polarisFetch(_0xc71ce2, _0x4f1b3d, 8000).then(function (_0xfcb4d8) {
        return _0xfcb4d8 || fetch(_0xc71ce2, _0x4f1b3d);
      });
    }
    return fetch(_0xc71ce2, _0x4f1b3d);
  }
  function _0xf81554(_0xa0af38) {
    const _0x3425cd = document.createElement("div");
    _0x3425cd.textContent = _0xa0af38;
    return _0x3425cd.innerHTML;
  }
  function _0x585b32(_0x6cfe83) {
    try {
      var _0x4a6719 = new Date(_0x6cfe83);
      var _0x5a6622 = Date.now() - _0x4a6719.getTime();
      if (_0x5a6622 < 60000) {
        return "刚刚";
      }
      if (_0x5a6622 < 3600000) {
        return Math.floor(_0x5a6622 / 60000) + "分钟前";
      }
      if (_0x5a6622 < 86400000) {
        return Math.floor(_0x5a6622 / 3600000) + "小时前";
      }
      if (_0x5a6622 < 604800000) {
        return Math.floor(_0x5a6622 / 86400000) + "天前";
      }
      return _0x4a6719.toLocaleDateString();
    } catch (_0x324370) {
      return "";
    }
  }
  function _0x226e19() {
    const _0x3b3d2f = document.getElementById("v10NotifOverlay");
    if (!_0x3b3d2f) {
      return;
    }
    if (_0x3b3d2f.classList.contains("open")) {
      _0x3249fa();
      return;
    }
    try {
      if (typeof window._pwCloseTopPanels === "function") {
        window._pwCloseTopPanels("notif");
      }
    } catch (_0x5bb295) {}
    _0x3b3d2f.classList.add("open");
    _0x28c1b1();
    _0x2ae1d4();
    const _0x26cc5b = document.getElementById("v10NotifDot");
    if (_0x26cc5b) {
      _0x26cc5b.style.display = "none";
    }
    localStorage.setItem("cinema_notif_last_seen", String(Date.now()));
    try {
      var _0x2297d7 = window._cachedNoticeConfig;
      if (_0x2297d7 && _0x2297d7.content) {
        localStorage.setItem("cinema_notif_last_notice", _0x2297d7.content);
      }
    } catch (_0x219cb5) {}
  }
  function _0x3249fa() {
    const _0x381f8d = document.getElementById("v10NotifOverlay");
    if (_0x381f8d) {
      _0x381f8d.classList.remove("open");
    }
  }
  function _0x275610(_0xcf76ae) {
    var _0x127ceb = document.getElementById("v10NotifSegSlider");
    var _0x4d06f8 = document.querySelectorAll(".v10-notif-segment-btn");
    var _0x5b9501 = _0xcf76ae === "feedbacks" ? 1 : 0;
    if (_0x127ceb) {
      _0x127ceb.style.transform = "translateX(" + _0x5b9501 * 100 + "%)";
    }
    _0x4d06f8.forEach(function (_0xdde437, _0x4c8d17) {
      _0xdde437.classList.toggle("active", _0x4c8d17 === _0x5b9501);
    });
    var _0x41d5dd = document.querySelectorAll(".v10-notif-panel");
    _0x41d5dd.forEach(function (_0x2386a8) {
      _0x2386a8.classList.remove("active");
    });
    var _0xf1cbe4 = document.getElementById(_0xcf76ae === "feedbacks" ? "v10NotifFeedbacks" : "v10NotifAnnouncements");
    if (_0xf1cbe4) {
      _0xf1cbe4.style.animation = "none";
      _0xf1cbe4.offsetHeight;
      _0xf1cbe4.style.animation = null;
      _0xf1cbe4.classList.add("active");
    }
  }
  function _0x28c1b1() {
    var _0x280b28 = document.getElementById("v10NotifAnnouncements");
    if (!_0x280b28) {
      return;
    }
    var _0x51df89 = "<div style=\"text-align:center;padding:40px 0;color:rgba(255,255,255,.3);font-size:13px;\">加载中...</div>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x280b28, _0x51df89, "set", "I_CLOUD_BROWSER")) {
      _0x280b28.innerHTML = _0x51df89;
    }
    try {
      _0x48b19a(_0x524df2 + "/api/notices/public", {
        cache: "no-store"
      }).then(function (_0x5e8028) {
        return _0x5e8028.json();
      }).then(function (_0x46927e) {
        var _0x108df0 = _0x46927e && (_0x46927e.list || _0x46927e.notices);
        if (!_0x108df0 || _0x108df0.length === 0) {
          var _0x2bb34b = "<div style=\"text-align:center;padding:40px 0;color:rgba(255,255,255,.3);font-size:13px;\">暂无公告</div>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x280b28, _0x2bb34b, "set", "I_CLOUD_BROWSER")) {
            _0x280b28.innerHTML = _0x2bb34b;
          }
          return;
        }
        window._cachedNotices = _0x108df0;
        try {
          localStorage.setItem("cinema_notif_last_notice_id", String(_0x108df0[0].id));
        } catch (_0x20b291) {}
        var _0x22aff5 = {
          info: "系统通知",
          warning: "服务预警",
          success: "系统升级",
          update: "版本更新",
          event: "活动公告"
        };
        var _0x3a961e = "";
        _0x108df0.forEach(function (_0x3fb491) {
          var _0x35ade9 = _0x22aff5[_0x3fb491.type] || "系统公告";
          var _0x1b38e9 = _0x585b32(_0x3fb491.created_at);
          _0x3a961e += "<div class=\"v10-notif-card v10-notif-card-announcement\" onclick=\"toggleAnnouncementCard(this)\">";
          _0x3a961e += "<div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;\">";
          _0x3a961e += "<span class=\"v10-notif-card-type\">" + _0xf81554(_0x35ade9) + "</span>";
          _0x3a961e += "<span class=\"v10-notif-card-time\">" + _0xf81554(_0x1b38e9) + "</span>";
          _0x3a961e += "</div>";
          if (_0x3fb491.title) {
            _0x3a961e += "<div class=\"v10-notif-card-title\">" + _0xf81554(_0x3fb491.title) + "</div>";
          }
          _0x3a961e += "<div class=\"v10-notif-card-body\">" + _0xf81554(_0x3fb491.content || "") + "</div>";
          _0x3a961e += "<div class=\"v10-notif-card-collapse-btn\" onclick=\"event.stopPropagation();collapseAnnouncementCard(this.parentElement)\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><polyline points=\"18 15 12 9 6 15\"></polyline></svg></div>";
          _0x3a961e += "</div>";
        });
        _0x3a961e += "<div style=\"text-align:center;padding:16px 0;\"><span style=\"font-size:11px;color:rgba(255,255,255,0.3);font-weight:500;text-transform:uppercase;letter-spacing:2px;\">到底了</span></div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x280b28, _0x3a961e, "set", "I_CLOUD_BROWSER")) {
          _0x280b28.innerHTML = _0x3a961e;
        }
      }).catch(function () {
        _0x4d91ff(_0x280b28);
      });
    } catch (_0x52c422) {
      var _0x53fedb = "<div style=\"text-align:center;padding:40px 0;color:rgba(255,255,255,.3);font-size:13px;\">暂无公告</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x280b28, _0x53fedb, "set", "I_CLOUD_BROWSER")) {
        _0x280b28.innerHTML = _0x53fedb;
      }
    }
  }
  function _0x4d91ff(_0x3133d8) {
    _0x48b19a(_0x524df2 + "/api/settings/status", {
      cache: "no-store"
    }).then(function (_0x13f347) {
      return _0x13f347.json();
    }).then(function (_0x171cfa) {
      if (_0x171cfa && _0x171cfa.notice_config && _0x171cfa.notice_config.content) {
        window._cachedNoticeConfig = _0x171cfa.notice_config;
        var _0x187ff4 = _0x171cfa.notice_config;
        var _0x2ec89d = "<div class=\"v10-notif-card v10-notif-card-announcement\" onclick=\"toggleAnnouncementCard(this)\">";
        _0x2ec89d += "<div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;\">";
        _0x2ec89d += "<span class=\"v10-notif-card-type\">系统公告</span>";
        _0x2ec89d += "<span class=\"v10-notif-card-time\">最新</span>";
        _0x2ec89d += "</div>";
        if (_0x187ff4.title) {
          _0x2ec89d += "<div class=\"v10-notif-card-title\">" + _0xf81554(_0x187ff4.title) + "</div>";
        }
        _0x2ec89d += "<div class=\"v10-notif-card-body\">" + _0xf81554(_0x187ff4.content) + "</div>";
        _0x2ec89d += "<div class=\"v10-notif-card-collapse-btn\" onclick=\"event.stopPropagation();collapseAnnouncementCard(this.parentElement)\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><polyline points=\"18 15 12 9 6 15\"></polyline></svg></div>";
        _0x2ec89d += "</div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3133d8, _0x2ec89d, "set", "I_CLOUD_BROWSER")) {
          _0x3133d8.innerHTML = _0x2ec89d;
        }
      } else {
        var _0x402f0d = "<div style=\"text-align:center;padding:40px 0;color:rgba(255,255,255,.3);font-size:13px;\">暂无公告</div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3133d8, _0x402f0d, "set", "I_CLOUD_BROWSER")) {
          _0x3133d8.innerHTML = _0x402f0d;
        }
      }
    }).catch(function () {
      var _0x7a96f2 = "<div style=\"text-align:center;padding:40px 0;color:rgba(255,255,255,.3);font-size:13px;\">暂无公告</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3133d8, _0x7a96f2, "set", "I_CLOUD_BROWSER")) {
        _0x3133d8.innerHTML = _0x7a96f2;
      }
    });
  }
  function _0x490958(_0x212aaa) {
    _0x212aaa.classList.toggle("expanded");
  }
  window.toggleAnnouncementCard = _0x490958;
  function _0x9dd391(_0x24d09a) {
    _0x24d09a.classList.remove("expanded");
  }
  window.collapseAnnouncementCard = _0x9dd391;
  function _0x2ae1d4() {
    var _0x182057 = document.getElementById("v10NotifFeedbacks");
    if (!_0x182057) {
      return;
    }
    var _0x370853 = "";
    try {
      _0x370853 = localStorage.getItem("cinema_device_id_hw_v1") || "";
    } catch (_0x1e665e) {}
    if (!_0x370853 || _0x370853.length < 5) {
      var _0x379cf2 = "<div style=\"text-align:center;padding:40px 0;color:rgba(255,255,255,.3);font-size:13px;\">暂无反馈记录</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x182057, _0x379cf2, "set", "I_CLOUD_BROWSER")) {
        _0x182057.innerHTML = _0x379cf2;
      }
      return;
    }
    fetch(_0x524df2 + "/api/feedback/my?deviceId=" + encodeURIComponent(_0x370853)).then(function (_0x3a1853) {
      return _0x3a1853.json();
    }).then(function (_0x1e15c2) {
      if (!_0x1e15c2 || !_0x1e15c2.success || !_0x1e15c2.feedbacks || _0x1e15c2.feedbacks.length === 0) {
        var _0x43b531 = "<div style=\"text-align:center;padding:40px 0;color:rgba(255,255,255,.3);font-size:13px;\">暂无反馈记录</div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x182057, _0x43b531, "set", "I_CLOUD_BROWSER")) {
          _0x182057.innerHTML = _0x43b531;
        }
        return;
      }
      var _0x2b9c30 = "";
      _0x1e15c2.feedbacks.forEach(function (_0x241abb) {
        var _0x4037fb = !!_0x241abb.admin_reply;
        _0x2b9c30 += "<div class=\"v10-notif-card v10-notif-card-feedback\">";
        _0x2b9c30 += "<div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;padding-bottom:12px;border-bottom:0.5px solid rgba(255,255,255,0.05);\">";
        _0x2b9c30 += "<div style=\"display:flex;align-items:center;gap:10px;\">";
        _0x2b9c30 += "<span style=\"width:8px;height:8px;border-radius:50%;background:" + (_0x4037fb ? "#32d74b" : "#ff9f0a") + ";box-shadow:0 0 8px " + (_0x4037fb ? "rgba(50,215,75,0.6)" : "rgba(255,159,10,0.6)") + ";\"></span>";
        _0x2b9c30 += "<span style=\"font-size:13px;font-weight:600;color:rgba(255,255,255,0.7);\">反馈 #" + (_0x241abb.id || "") + "</span>";
        _0x2b9c30 += "</div>";
        _0x2b9c30 += "<span class=\"v10-notif-card-status " + (_0x4037fb ? "resolved" : "pending") + "\">" + (_0x4037fb ? "已回复" : "处理中") + "</span>";
        _0x2b9c30 += "</div>";
        _0x2b9c30 += "<div style=\"margin-bottom:16px;flex:1;\">";
        _0x2b9c30 += "<div style=\"font-size:12px;color:rgba(255,255,255,0.4);font-weight:500;margin-bottom:6px;display:flex;align-items:center;gap:4px;\">";
        _0x2b9c30 += "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"width:14px;height:14px;\" viewBox=\"0 0 20 20\" fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z\" clip-rule=\"evenodd\" /></svg>";
        _0x2b9c30 += "您的反馈</div>";
        _0x2b9c30 += "<p style=\"font-size:14px;color:rgba(255,255,255,0.95);line-height:1.5;font-weight:500;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;\">" + _0xf81554(_0x241abb.content) + "</p>";
        _0x2b9c30 += "</div>";
        if (_0x241abb.admin_reply) {
          _0x2b9c30 += "<div class=\"v10-notif-reply-box\">";
          _0x2b9c30 += "<div style=\"display:flex;align-items:center;gap:8px;margin-bottom:8px;\">";
          _0x2b9c30 += "<span style=\"font-size:13px;font-weight:600;color:#0a84ff;\">开发者回复</span>";
          _0x2b9c30 += "<span style=\"font-size:11px;color:rgba(255,255,255,0.4);margin-left:auto;\">" + (_0x241abb.reply_time ? new Date(_0x241abb.reply_time).toLocaleString() : "") + "</span>";
          _0x2b9c30 += "</div>";
          _0x2b9c30 += "<p style=\"font-size:13px;color:rgba(255,255,255,0.75);line-height:1.5;\">" + _0xf81554(_0x241abb.admin_reply) + "</p>";
          _0x2b9c30 += "</div>";
        } else {
          _0x2b9c30 += "<div class=\"v10-notif-reply-box\" style=\"text-align:center;\">";
          _0x2b9c30 += "<span style=\"font-size:13px;color:rgba(255,255,255,0.4);\">等待开发者回复...</span>";
          _0x2b9c30 += "</div>";
        }
        _0x2b9c30 += "</div>";
      });
      _0x2b9c30 += "<div style=\"text-align:center;padding:8px 0;\"><span style=\"font-size:11px;color:rgba(255,255,255,0.3);font-weight:500;text-transform:uppercase;letter-spacing:2px;\">到底了</span></div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x182057, _0x2b9c30, "set", "I_CLOUD_BROWSER")) {
        _0x182057.innerHTML = _0x2b9c30;
      }
    }).catch(function () {
      var _0x27dfa2 = "<div style=\"text-align:center;padding:40px 0;color:rgba(255,255,255,.3);font-size:13px;\">加载失败</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x182057, _0x27dfa2, "set", "I_CLOUD_BROWSER")) {
        _0x182057.innerHTML = _0x27dfa2;
      }
    });
  }
  function _0x53fea9() {
    var _0x16eee2 = document.getElementById("v10NotifDot");
    var _0x39325f = false;
    var _0x3a05cc = false;
    var _0x2c14ff = parseInt(localStorage.getItem("cinema_notif_last_seen") || "0");
    function _0x2fce24() {
      if (_0x16eee2) {
        _0x16eee2.style.display = _0x39325f || _0x3a05cc ? "block" : "none";
      }
    }
    try {
      _0x48b19a(_0x524df2 + "/api/notices/public", {
        cache: "no-store"
      }).then(function (_0x4c1425) {
        return _0x4c1425.json();
      }).then(function (_0x1317cc) {
        var _0x2eea85 = _0x1317cc && (_0x1317cc.list || _0x1317cc.notices);
        if (_0x2eea85 && _0x2eea85.length > 0) {
          var _0x40fbad = _0x2eea85[0].id;
          var _0x3a0790 = parseInt(localStorage.getItem("cinema_notif_last_notice_id") || "0");
          if (_0x40fbad > _0x3a0790) {
            _0x3a05cc = true;
          }
        }
        _0x2fce24();
      }).catch(function () {
        _0x48b19a(_0x524df2 + "/api/settings/status", {
          cache: "no-store"
        }).then(function (_0x1c45b4) {
          return _0x1c45b4.json();
        }).then(function (_0x3df37e) {
          if (_0x3df37e && _0x3df37e.notice_config && _0x3df37e.notice_config.content) {
            var _0x14ad7e = localStorage.getItem("cinema_notif_last_notice") || "";
            if (_0x3df37e.notice_config.content !== _0x14ad7e) {
              _0x3a05cc = true;
            }
          }
          _0x2fce24();
        }).catch(function () {
          _0x2fce24();
        });
      });
    } catch (_0x260f4e) {
      _0x2fce24();
    }
    var _0x4baa1d = "";
    try {
      _0x4baa1d = localStorage.getItem("cinema_device_id_hw_v1") || "";
    } catch (_0x32e9c8) {}
    if (!_0x4baa1d || _0x4baa1d.length < 5) {
      return;
    }
    try {
      fetch(_0x524df2 + "/api/feedback/my?deviceId=" + encodeURIComponent(_0x4baa1d)).then(function (_0x58a4aa) {
        return _0x58a4aa.json();
      }).then(function (_0xe1b577) {
        if (_0xe1b577 && _0xe1b577.success && _0xe1b577.feedbacks) {
          _0x39325f = _0xe1b577.feedbacks.some(function (_0x556d5d) {
            return _0x556d5d.reply_time && _0x556d5d.reply_time > _0x2c14ff;
          });
        }
        _0x2fce24();
      }).catch(function () {
        _0x2fce24();
      });
    } catch (_0x3e6dd2) {
      _0x2fce24();
    }
  }
  setTimeout(_0x53fea9, 5000);
  return {
    toggle: _0x226e19,
    close: _0x3249fa,
    switchTab: _0x275610,
    checkUnread: _0x53fea9
  };
}();
(function () {
  'use strict';

  const _0xbd4adb = window.API_BASE || "https://myvideoplayer.icu";
  const _0x3a5987 = window.CINEMA_VERSION || "1.0.0";
  window.openFeedbackDialog = function () {
    const _0x58a175 = document.getElementById("updateOverlay");
    const _0x17f56b = document.getElementById("feedbackDialog");
    const _0x3c2e41 = document.getElementById("updateDialog");
    const _0x553085 = document.getElementById("feedbackVersionNum");
    const _0x3eaf96 = document.getElementById("feedbackContent");
    const _0x689839 = document.getElementById("feedbackCharCount");
    if (!_0x58a175 || !_0x17f56b) {
      return;
    }
    if (_0x3c2e41) {
      _0x3c2e41.style.display = "none";
    }
    _0x17f56b.style.display = "block";
    if (_0x553085) {
      const _0x40fa5c = window.CINEMA_VERSION || "1.0.0";
      const _0x8fde84 = _0x40fa5c.startsWith("v") ? _0x40fa5c : "v" + _0x40fa5c;
      _0x553085.textContent = _0x8fde84;
    }
    if (_0x3eaf96) {
      _0x3eaf96.value = "";
    }
    if (_0x689839) {
      _0x689839.textContent = "0/500";
    }
    _0x58a175.classList.add("active");
    if (_0x3eaf96 && _0x689839) {
      _0x3eaf96.oninput = function () {
        const _0x424fec = this.value.length;
        _0x689839.textContent = _0x424fec + "/500";
        _0x689839.style.color = _0x424fec > 500 ? "#ff453a" : "#9ca3af";
      };
    }
    const _0x4b0944 = document.getElementById("feedbackSubmitBtn");
    const _0x45616d = document.getElementById("feedbackCancelBtn");
    const _0x5f1b3a = document.getElementById("feedbackCloseBtn");
    if (_0x4b0944 && !_0x4b0944._bound) {
      _0x4b0944._bound = true;
      _0x4b0944.onclick = function (_0x448284) {
        _0x448284.preventDefault();
        window.submitFeedback();
      };
    }
    if (_0x45616d && !_0x45616d._bound) {
      _0x45616d._bound = true;
      _0x45616d.onclick = function (_0x3f7da7) {
        _0x3f7da7.preventDefault();
        window.closeFeedbackDialog();
      };
    }
    if (_0x5f1b3a && !_0x5f1b3a._bound) {
      _0x5f1b3a._bound = true;
      _0x5f1b3a.onclick = function (_0x25ec73) {
        _0x25ec73.preventDefault();
        window.closeFeedbackDialog();
      };
    }
  };
  window.closeFeedbackDialog = function () {
    const _0x435b07 = document.getElementById("updateOverlay");
    const _0x259e77 = document.getElementById("feedbackDialog");
    const _0x59b5e4 = document.getElementById("updateDialog");
    if (_0x435b07) {
      _0x435b07.classList.remove("active");
    }
    setTimeout(() => {
      if (_0x259e77) {
        _0x259e77.style.display = "none";
      }
      if (_0x59b5e4) {
        _0x59b5e4.style.display = "block";
      }
    }, 300);
  };
  window.submitFeedback = async function () {
    console.log("[Feedback] submitFeedback 被调用");
    const _0x3f8218 = document.getElementById("feedbackContent");
    const _0x5366b3 = document.getElementById("feedbackSubmitBtn");
    const _0x25735f = _0x315baa => {
      window._showToast(_0x315baa);
    };
    if (!_0x3f8218 || !_0x3f8218.value.trim()) {
      _0x25735f("请输入反馈内容");
      return;
    }
    const _0x3ab2b2 = _0x3f8218.value.trim();
    if (_0x3ab2b2.length < 5) {
      _0x25735f("反馈内容至少5个字符");
      return;
    }
    if (_0x3ab2b2.length > 500) {
      _0x25735f("反馈内容不能超过500字");
      return;
    }
    if (_0x5366b3) {
      _0x5366b3.disabled = true;
      _0x5366b3.textContent = "提交中...";
    }
    try {
      const _0x5f5c4a = {
        platform: navigator.platform || "Unknown",
        userAgent: navigator.userAgent,
        language: navigator.language,
        screenWidth: screen.width,
        screenHeight: screen.height,
        devicePixelRatio: window.devicePixelRatio || 1
      };
      let _0x3d50eb = localStorage.getItem("cinema_device_id_hw_v1") || "";
      let _0x14551c = null;
      let _0x139a3c = "";
      if (typeof CinemaV10 !== "undefined" && CinemaV10.state && CinemaV10.state.isLoggedIn && CinemaV10.state.currentUser) {
        _0x14551c = CinemaV10.state.currentUser.id || null;
        _0x139a3c = CinemaV10.state.currentUser.username || "";
      }
      console.log("[Feedback] 正在提交到:", _0xbd4adb + "/api/feedback");
      const _0x42828f = await fetch(_0xbd4adb + "/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          content: _0x3ab2b2,
          version: window.CINEMA_VERSION || "1.0.0",
          deviceId: _0x3d50eb,
          deviceInfo: _0x5f5c4a,
          userId: _0x14551c,
          username: _0x139a3c,
          timestamp: Date.now()
        })
      });
      const _0x5684b2 = await _0x42828f.json();
      console.log("[Feedback] 服务器响应:", _0x5684b2);
      if (_0x5684b2.success) {
        _0x25735f("反馈提交成功，感谢您的反馈！");
        window.closeFeedbackDialog();
      } else {
        throw new Error(_0x5684b2.error || "提交失败");
      }
    } catch (_0x569d50) {
      console.error("[Feedback] 提交失败:", _0x569d50);
      _0x25735f("提交失败: " + _0x569d50.message);
    } finally {
      if (_0x5366b3) {
        _0x5366b3.disabled = false;
        _0x5366b3.textContent = "提交反馈";
      }
    }
  };
  console.log("[Feedback] BUG反馈模块已加载");
})();
(function () {
  const _0x29f0c9 = () => {
    if (window._aiHotkeyHandler) {
      document.removeEventListener("keydown", window._aiHotkeyHandler, true);
    }
    window._aiHotkeyHandler = _0xe7601e => {
      if (_0xe7601e.ctrlKey && _0xe7601e.shiftKey && (_0xe7601e.key === "A" || _0xe7601e.key === "a")) {
        _0xe7601e.preventDefault();
        _0xe7601e.stopPropagation();
        if (typeof window.toggleAiAssistant === "function") {
          window.toggleAiAssistant();
          console.log("[快捷键] Ctrl+Shift+A 已触发");
        } else {
          console.warn("[快捷键] toggleAiAssistant 函数不存在");
        }
      }
    };
    document.addEventListener("keydown", window._aiHotkeyHandler, {
      capture: true
    });
    console.log("[快捷键] Ctrl+Shift+A 已注册（终极保险版）");
  };
  if (document.readyState === "complete") {
    _0x29f0c9();
  } else {
    window.addEventListener("load", _0x29f0c9);
  }
  setTimeout(_0x29f0c9, 2000);
})();
;
(function () {
  'use strict';

  const _0x37b8df = {
    enabled: true,
    focusPrediction: {
      enabled: true,
      mouseTrackInterval: 100,
      predictionRadius: 2
    },
    prefetch: {
      enabled: true,
      maxConcurrent: 6,
      preloadMargin: 500,
      priorityLevels: {
        P0: 0,
        P1: 100,
        P2: 300,
        P3: 500,
        P4: 1000
      }
    },
    gpuFusion: {
      enabled: true,
      fusionDuration: 300,
      useGPUAcceleration: true
    },
    decoder: {
      enabled: true,
      decodeTimeout: 5000,
      retryCount: 2
    },
    visualContinuity: {
      enabled: true,
      skeletonDuration: 200,
      transitionEasing: "cubic-bezier(0.4, 0, 0.2, 1)"
    },
    memoryManager: {
      enabled: true,
      maxCachedImages: 100,
      bufferZoneSize: 10,
      cleanupInterval: 30000
    },
    parallelDecode: {
      enabled: false,
      useWebWorker: false,
      useImageBitmap: false,
      workerPoolSize: 0,
      taskTimeout: 8000,
      autoFallback: true,
      bitmapAutoClose: true
    },
    cssContainment: {
      enabled: true,
      useContentVisibility: true,
      useContainStrict: true,
      intrinsicHeight: 180
    },
    aiBehavior: {
      enabled: true,
      observeAIChat: true,
      triggerPreloadOnIntent: true
    },
    aiPredict: {
      enabled: true,
      callInterval: 30000,
      maxCallsPerHour: 10,
      minConfidence: 0.6,
      predictCount: 5
    },
    aiEmotion: {
      enabled: true,
      emotionPreloadMap: {
        开心: ["喜剧", "动画"],
        难过: ["治愈", "温情", "家庭"],
        无聊: ["动作", "冒险", "科幻"],
        紧张: ["悬疑", "惊悚"],
        浪漫: ["爱情", "浪漫"]
      },
      preloadOnEmotion: true
    },
    aiProtection: {
      enabled: true,
      globalCallLimit: 20,
      callCount: 0,
      lastResetTime: Date.now()
    },
    debug: false
  };
  const _0x1ed2c0 = {
    log: (..._0x11dba7) => {
      if (_0x37b8df.debug) {
        console.log("[Fusion Core]", ..._0x11dba7);
      }
    },
    warn: (..._0x457173) => {
      console.warn("[Fusion Core]", ..._0x457173);
    },
    throttle: (_0x78594b, _0x5c0d60) => {
      let _0x1ff5f8 = 0;
      return (..._0x206ada) => {
        const _0x97d204 = Date.now();
        if (_0x97d204 - _0x1ff5f8 >= _0x5c0d60) {
          _0x1ff5f8 = _0x97d204;
          _0x78594b(..._0x206ada);
        }
      };
    },
    debounce: (_0x1cece6, _0xbd2170) => {
      let _0x2df63f = null;
      return (..._0x365982) => {
        clearTimeout(_0x2df63f);
        _0x2df63f = setTimeout(() => _0x1cece6(..._0x365982), _0xbd2170);
      };
    },
    isInViewport: (_0x46bfde, _0x2b770e = 0) => {
      const _0x535df3 = _0x46bfde.getBoundingClientRect();
      return _0x535df3.bottom >= -_0x2b770e && _0x535df3.right >= -_0x2b770e && _0x535df3.top <= (window.innerHeight || document.documentElement.clientHeight) + _0x2b770e && _0x535df3.left <= (window.innerWidth || document.documentElement.clientWidth) + _0x2b770e;
    },
    getDistanceToViewport: _0x2e282c => {
      const _0xfe9114 = _0x2e282c.getBoundingClientRect();
      const _0x401953 = window.innerHeight || document.documentElement.clientHeight;
      if (_0xfe9114.top >= 0 && _0xfe9114.bottom <= _0x401953) {
        return 0;
      }
      if (_0xfe9114.bottom < 0) {
        return Math.abs(_0xfe9114.bottom);
      }
      if (_0xfe9114.top > _0x401953) {
        return _0xfe9114.top - _0x401953;
      }
      return 0;
    }
  };
  const _0x3641f8 = {
    currentFocusCard: null,
    predictedCards: new Set(),
    mousePosition: {
      x: 0,
      y: 0
    },
    mouseVelocity: {
      x: 0,
      y: 0
    },
    lastMousePosition: {
      x: 0,
      y: 0
    },
    lastMouseTime: 0,
    init() {
      if (!_0x37b8df.focusPrediction.enabled) {
        return;
      }
      document.addEventListener("mousemove", _0x1ed2c0.throttle(_0x5b0f05 => {
        this.updateMousePosition(_0x5b0f05);
        this.predictFocus();
      }, _0x37b8df.focusPrediction.mouseTrackInterval));
      document.addEventListener("mouseover", _0x1ec085 => {
        const _0x5d0076 = _0x1ec085.target.closest(".lib-atv-card");
        if (_0x5d0076) {
          this.setFocusCard(_0x5d0076);
        }
      });
      _0x1ed2c0.log("Layer 1: 焦点预测引擎已启动");
    },
    updateMousePosition(_0x5683ff) {
      const _0x35ad10 = Date.now();
      const _0x3d8fa0 = _0x35ad10 - this.lastMouseTime || 1;
      this.mouseVelocity = {
        x: (_0x5683ff.clientX - this.lastMousePosition.x) / _0x3d8fa0,
        y: (_0x5683ff.clientY - this.lastMousePosition.y) / _0x3d8fa0
      };
      this.lastMousePosition = {
        x: this.mousePosition.x,
        y: this.mousePosition.y
      };
      this.mousePosition = {
        x: _0x5683ff.clientX,
        y: _0x5683ff.clientY
      };
      this.lastMouseTime = _0x35ad10;
    },
    setFocusCard(_0x3f91da) {
      if (this.currentFocusCard === _0x3f91da) {
        return;
      }
      this.currentFocusCard = _0x3f91da;
      this.predictedCards.clear();
      const _0x14517b = Array.from(document.querySelectorAll(".lib-atv-card"));
      const _0x4dfcb3 = _0x14517b.indexOf(_0x3f91da);
      if (_0x4dfcb3 === -1) {
        return;
      }
      const _0xa229ca = 3;
      const _0x4bb423 = [_0x4dfcb3 - 1, _0x4dfcb3 + 1, _0x4dfcb3 - _0xa229ca, _0x4dfcb3 + _0xa229ca, _0x4dfcb3 - _0xa229ca - 1, _0x4dfcb3 - _0xa229ca + 1, _0x4dfcb3 + _0xa229ca - 1, _0x4dfcb3 + _0xa229ca + 1];
      _0x4bb423.forEach(_0x1ad14b => {
        if (_0x1ad14b >= 0 && _0x1ad14b < _0x14517b.length) {
          this.predictedCards.add(_0x14517b[_0x1ad14b]);
        }
      });
      _0x1c7ec7.onFocusChange(_0x3f91da, this.predictedCards);
    },
    predictFocus() {
      if (Math.abs(this.mouseVelocity.x) < 0.1 && Math.abs(this.mouseVelocity.y) < 0.1) {
        return;
      }
      const _0x34255d = this.mousePosition.x + this.mouseVelocity.x * 200;
      const _0x1f3bde = this.mousePosition.y + this.mouseVelocity.y * 200;
      const _0x3dc0f3 = document.elementFromPoint(_0x34255d, _0x1f3bde);
      if (_0x3dc0f3) {
        const _0x4b5bbf = _0x3dc0f3.closest(".lib-atv-card");
        if (_0x4b5bbf && _0x4b5bbf !== this.currentFocusCard) {
          _0x1c7ec7.onPredictedFocus(_0x4b5bbf);
        }
      }
    }
  };
  const _0x1c7ec7 = {
    queue: [],
    loading: new Set(),
    loaded: new Map(),
    activeLoads: 0,
    observer: null,
    mutationObserver: null,
    init() {
      if (!_0x37b8df.prefetch.enabled) {
        return;
      }
      this.setupIntersectionObserver();
      this.processQueue();
      _0x1ed2c0.log("Layer 2: 智能预取系统已启动");
    },
    setupIntersectionObserver() {
      const _0x464801 = _0x37b8df.prefetch.preloadMargin;
      this.observer = new IntersectionObserver(_0x3078d1 => {
        _0x3078d1.forEach(_0x45031e => {
          const _0x5bd1fe = _0x45031e.target;
          if (_0x45031e.isIntersecting) {
            this.addToQueue(_0x5bd1fe, "P2");
          }
        });
      }, {
        rootMargin: _0x464801 + "px",
        threshold: 0
      });
      document.querySelectorAll(".lib-atv-card").forEach(_0x473aa4 => {
        this.observer.observe(_0x473aa4);
      });
      this.setupMutationObserver();
    },
    setupMutationObserver() {
      const _0x2f1dc0 = document.getElementById("libCardGrid");
      if (!_0x2f1dc0) {
        return;
      }
      this.mutationObserver = new MutationObserver(_0x4d2e0e => {
        _0x4d2e0e.forEach(_0x1d43d2 => {
          _0x1d43d2.addedNodes.forEach(_0x405bc1 => {
            if (_0x405bc1.nodeType === 1) {
              if (_0x405bc1.classList && _0x405bc1.classList.contains("lib-atv-card")) {
                const _0x2ee13e = _0x405bc1.querySelector(".lib-atv-card-bg-img");
                if (_0x2ee13e && !_0x2ee13e.classList.contains("lib-lazy-loaded")) {
                  this.observer.observe(_0x405bc1);
                  this.addToQueue(_0x405bc1, "P1");
                }
              }
              if (_0x405bc1.querySelectorAll) {
                _0x405bc1.querySelectorAll(".lib-atv-card").forEach(_0x5451ee => {
                  const _0x2367a5 = _0x5451ee.querySelector(".lib-atv-card-bg-img");
                  if (_0x2367a5 && !_0x2367a5.classList.contains("lib-lazy-loaded")) {
                    this.observer.observe(_0x5451ee);
                    this.addToQueue(_0x5451ee, "P1");
                  }
                });
              }
            }
          });
        });
      });
      this.mutationObserver.observe(_0x2f1dc0, {
        childList: true,
        subtree: true
      });
    },
    onFocusChange(_0x203600, _0x10c623) {
      this.addToQueue(_0x203600, "P0");
      _0x10c623.forEach(_0x4a7c56 => {
        this.addToQueue(_0x4a7c56, "P1");
      });
    },
    onPredictedFocus(_0x1415f8) {
      this.addToQueue(_0x1415f8, "P1");
    },
    addToQueue(_0x3beaf4, _0x2bd1b1 = "P3") {
      const _0xb2170a = _0x3beaf4.dataset.poster;
      const _0x5ced51 = _0x3beaf4.dataset.backdrop;
      const _0x5cb9b3 = _0x32bce0 => _0x32bce0 && (_0x32bce0.includes("image.tmdb.org") || _0x32bce0.includes("img.myvideoplayer.icu/image") || _0x32bce0.includes("/Items/"));
      [_0xb2170a, _0x5ced51].forEach(_0x2c1143 => {
        if (_0x5cb9b3(_0x2c1143) && !this.loading.has(_0x2c1143) && !this.loaded.has(_0x2c1143)) {
          const _0x2e4250 = _0x37b8df.prefetch.priorityLevels[_0x2bd1b1] || 500;
          if (!this.queue.find(_0x209ed4 => _0x209ed4.url === _0x2c1143)) {
            this.queue.push({
              url: _0x2c1143,
              priority: _0x2bd1b1,
              delay: _0x2e4250,
              card: _0x3beaf4,
              addedAt: Date.now()
            });
          }
        }
      });
      this.processQueue();
    },
    async processQueue() {
      if (this.activeLoads >= _0x37b8df.prefetch.maxConcurrent) {
        return;
      }
      this.queue.sort((_0x34f855, _0x52d4d8) => {
        const _0x35d265 = {
          P0: 0,
          P1: 1,
          P2: 2,
          P3: 3,
          P4: 4
        };
        return (_0x35d265[_0x34f855.priority] || 5) - (_0x35d265[_0x52d4d8.priority] || 5);
      });
      const _0x1180f0 = this.queue.shift();
      if (!_0x1180f0) {
        return;
      }
      const _0x2cc0b4 = Date.now() - _0x1180f0.addedAt;
      if (_0x2cc0b4 < _0x1180f0.delay) {
        this.queue.unshift(_0x1180f0);
        setTimeout(() => this.processQueue(), _0x1180f0.delay - _0x2cc0b4);
        return;
      }
      this.activeLoads++;
      this.loading.add(_0x1180f0.url);
      try {
        const _0x5318f8 = await this.preloadImageEnhanced(_0x1180f0.url);
        this.loaded.set(_0x1180f0.url, _0x5318f8.image || _0x5318f8.bitmap || _0x5318f8);
        _0x5269c2.decode(_0x5318f8.image || _0x5318f8, _0x1180f0.card, _0x5318f8.bitmap);
      } catch (_0x35a4ab) {} finally {
        this.activeLoads--;
        this.loading.delete(_0x1180f0.url);
        if (this.queue.length > 0) {
          this.processQueue();
        }
      }
    },
    async preloadImageEnhanced(_0x4c346d) {
      if (_0x37b8df.parallelDecode && _0x37b8df.parallelDecode.enabled && typeof _0x4a207d !== "undefined" && _0x4a207d.supported) {
        try {
          const _0x27da81 = await _0x4a207d.decode(_0x4c346d);
          if (_0x27da81.success) {
            const _0x213a52 = new Image();
            _0x213a52.crossOrigin = "anonymous";
            await new Promise((_0x2f53f5, _0x5315fe) => {
              _0x213a52.onload = _0x2f53f5;
              _0x213a52.onerror = _0x5315fe;
              _0x213a52.src = _0x4c346d;
            });
            return {
              image: _0x213a52,
              bitmap: _0x27da81.bitmap,
              fromParallel: true
            };
          }
        } catch (_0x442e07) {
          _0x1ed2c0.log("Layer 7: 并行解码失败，降级到传统方式", _0x442e07.message);
        }
      }
      const _0x5a9844 = await this.preloadImage(_0x4c346d);
      return {
        image: _0x5a9844,
        fromParallel: false
      };
    },
    preloadImage(_0x6ff58e) {
      return new Promise((_0x2d1f81, _0x318d3f) => {
        const _0x21e18a = new Image();
        _0x21e18a.crossOrigin = "anonymous";
        _0x21e18a.onload = () => _0x2d1f81(_0x21e18a);
        _0x21e18a.onerror = () => _0x318d3f(new Error("Failed to load"));
        _0x21e18a.src = _0x6ff58e;
      });
    },
    isPreloaded(_0x2167b0) {
      return this.loaded.has(_0x2167b0);
    },
    getPreloadedImage(_0x356666) {
      return this.loaded.get(_0x356666);
    }
  };
  const _0xe07208 = {
    fusionStyles: null,
    styleObserver: null,
    cardObserver: null,
    init() {
      if (!_0x37b8df.gpuFusion.enabled) {
        return;
      }
      this.injectStyles();
      this.interceptTMDBReplacement();
      _0x1ed2c0.log("Layer 3: GPU融合渲染层已启动");
    },
    injectStyles() {
      const _0x25c0df = document.createElement("style");
      _0x25c0df.id = "polaris-fusion-styles";
      _0x25c0df.textContent = "\n          .lib-atv-card-bg-img {\n            backface-visibility: hidden;\n          }\n          \n          .lib-atv-card-bg-img.fusion-layer {\n            position: absolute;\n            inset: 0;\n            opacity: 0;\n            transition: opacity " + _0x37b8df.gpuFusion.fusionDuration + "ms " + _0x37b8df.visualContinuity.transitionEasing + ";\n            z-index: 1;\n            pointer-events: none;\n          }\n          \n          .lib-atv-card-bg-img.fusion-layer.fusion-complete {\n            opacity: 1;\n          }\n          \n          /* Layer 11: CSS Containment 渲染隔离 - 世界顶级性能优化 */\n          .lib-atv-card {\n            contain: layout style paint;\n            content-visibility: auto;\n            contain-intrinsic-size: auto 180px;\n          }\n          \n          /* 不在视口的卡片跳过渲染计算 */\n          .lib-card-grid {\n            contain: layout style;\n          }\n          \n          /* [megafix 20260617 R2/R3] 删常驻 will-change:transform + translateZ(0)(原 .lib-atv-card-bg 每卡常驻 GPU 合成层):\n             逐卡常驻合成层 = GPU 内存元凶(覆盖影视库所有用户, kop-pwperf 已记)。\n             海报放大动画仍生效(浏览器在 transform 过渡期按需提层), 仅去掉\"常驻预提层\"。.lib-atv-card 的 contain/content-visibility 隔离保留。 */\n          /* [gpufuse-20260615] 影视库刮削期临时撤掉每卡常驻 GPU 合成层 + 杀残留淡入,刮完(class 移除)自动恢复 */\n          body.pw-lib-scraping .lib-atv-card-bg-img,\n          body.pw-lib-scraping .lib-atv-card-bg { will-change: auto !important; }\n          body.pw-lib-scraping .lib-atv-card-bg-img.fusion-layer { transition: none !important; }\n        ";
      document.head.appendChild(_0x25c0df);
      this.fusionStyles = _0x25c0df;
    },
    interceptTMDBReplacement() {
      const _0x4897c6 = document.getElementById("libCardGrid");
      if (!_0x4897c6) {
        return;
      }
      this.styleObserver = new MutationObserver(_0x253e89 => {
        _0x253e89.forEach(_0x1284bb => {
          if (_0x1284bb.type === "attributes" && _0x1284bb.attributeName === "style") {
            const _0x4c5ab9 = _0x1284bb.target;
            if (_0x4c5ab9.classList.contains("lib-atv-card-bg-img") && !_0x4c5ab9.classList.contains("fusion-layer")) {
              this.startFusion(_0x4c5ab9);
            }
          }
        });
      });
      this.observeCardBackgrounds(_0x4897c6);
      this.cardObserver = new MutationObserver(_0x5dd372 => {
        _0x5dd372.forEach(_0x31c7d1 => {
          _0x31c7d1.addedNodes.forEach(_0x86f0ab => {
            if (_0x86f0ab.nodeType === 1) {
              const _0x1174e4 = _0x86f0ab.querySelectorAll ? _0x86f0ab.querySelectorAll(".lib-atv-card-bg-img") : [];
              _0x1174e4.forEach(_0x56112f => {
                this.styleObserver.observe(_0x56112f, {
                  attributes: true,
                  attributeFilter: ["style"]
                });
              });
            }
          });
        });
      });
      this.cardObserver.observe(_0x4897c6, {
        childList: true,
        subtree: true
      });
    },
    observeCardBackgrounds(_0x5a963d) {
      _0x5a963d.querySelectorAll(".lib-atv-card-bg-img").forEach(_0x25dfb8 => {
        if (!_0x25dfb8.classList.contains("fusion-layer")) {
          this.styleObserver.observe(_0x25dfb8, {
            attributes: true,
            attributeFilter: ["style"]
          });
        }
      });
    },
    startFusion(_0x1f7541) {
      const _0x26f9d1 = _0x1f7541.closest(".lib-atv-card");
      if (!_0x26f9d1) {
        return;
      }
      const _0x451315 = _0x1f7541.style.backgroundImage;
      const _0x45541f = _0x451315.match(/url\(['"]?([^'"]+)['"]?\)/);
      if (!_0x45541f) {
        return;
      }
      const _0x1499ab = _0x45541f[1];
      if (!_0x1499ab.includes("image.tmdb.org") && !_0x1499ab.includes("img.myvideoplayer.icu/image")) {
        return;
      }
      if (_0x26f9d1.dataset.fusionUrl === _0x1499ab) {
        return;
      }
      _0x26f9d1.dataset.fusionUrl = _0x1499ab;
      this.performFusion(_0x26f9d1, _0x1f7541, _0x1499ab);
    },
    performFusion(_0x2b17df, _0x3bc1bd, _0x11b99d) {
      if (document.body.classList.contains("pw-lib-scraping")) {
        _0x3bc1bd.style.backgroundImage = "url('" + _0x11b99d + "')";
        try {
          _0x411ee6.onFusionComplete(_0x2b17df);
        } catch (_0x4af903) {}
        return;
      }
      const _0x55c8e7 = document.createElement("div");
      _0x55c8e7.className = "lib-atv-card-bg-img fusion-layer";
      _0x55c8e7.style.backgroundImage = "url('" + _0x11b99d + "')";
      _0x55c8e7.style.backgroundSize = "cover";
      _0x55c8e7.style.backgroundPosition = "center";
      const _0x14bb0b = _0x3bc1bd.parentElement;
      _0x14bb0b.appendChild(_0x55c8e7);
      _0x55c8e7.offsetHeight;
      requestAnimationFrame(() => {
        _0x55c8e7.classList.add("fusion-complete");
        setTimeout(() => {
          _0x3bc1bd.style.backgroundImage = "url('" + _0x11b99d + "')";
          _0x55c8e7.remove();
          _0x411ee6.onFusionComplete(_0x2b17df);
        }, _0x37b8df.gpuFusion.fusionDuration + 50);
      });
    }
  };
  const _0x5269c2 = {
    decoded: new Map(),
    decoding: new Map(),
    bitmapDecoded: new Map(),
    init() {
      if (!_0x37b8df.decoder.enabled) {
        return;
      }
      this.imageBitmapSupported = typeof createImageBitmap === "function";
      _0x1ed2c0.log("Layer 4: 硬件加速解码器已启动", {
        imageBitmapSupported: this.imageBitmapSupported
      });
    },
    async decode(_0x16bf4d, _0x24d1f9, _0x33a391 = null) {
      const _0x41e06e = _0x16bf4d.src || _0x16bf4d;
      if (_0x33a391) {
        this.bitmapDecoded.set(_0x41e06e, _0x33a391);
        this.decoded.set(_0x41e06e, _0x16bf4d);
        _0x1ed2c0.log("Layer 4: 使用预解码的ImageBitmap", _0x41e06e.substring(0, 50));
        return _0x16bf4d;
      }
      if (this.decoded.has(_0x41e06e)) {
        return this.decoded.get(_0x41e06e);
      }
      if (this.decoding.has(_0x41e06e)) {
        return this.decoding.get(_0x41e06e);
      }
      const _0x102aec = this.performDecode(_0x16bf4d, _0x41e06e);
      this.decoding.set(_0x41e06e, _0x102aec);
      try {
        await _0x102aec;
        this.decoded.set(_0x41e06e, _0x16bf4d);
        return _0x16bf4d;
      } catch (_0xe3f91a) {
        throw _0xe3f91a;
      } finally {
        this.decoding.delete(_0x41e06e);
      }
    },
    async performDecode(_0x555011, _0x2ea8b9) {
      if (this.imageBitmapSupported && _0x37b8df.parallelDecode && _0x37b8df.parallelDecode.useImageBitmap) {
        try {
          const _0x339276 = await createImageBitmap(_0x555011);
          this.bitmapDecoded.set(_0x2ea8b9, _0x339276);
          _0x1ed2c0.log("Layer 4: ImageBitmap解码成功", _0x2ea8b9.substring(0, 50));
          return _0x555011;
        } catch (_0x20676f) {
          _0x1ed2c0.log("Layer 4: ImageBitmap失败，使用传统解码");
        }
      }
      if (typeof _0x555011.decode !== "function") {
        return _0x555011;
      }
      const _0x1796ee = _0x37b8df.decoder.decodeTimeout;
      return Promise.race([_0x555011.decode(), new Promise((_0x4da1e5, _0x1f3b4a) => {
        setTimeout(() => _0x1f3b4a(new Error("Decode timeout")), _0x1796ee);
      })]);
    },
    isDecoded(_0x2531c1) {
      return this.decoded.has(_0x2531c1);
    },
    getBitmap(_0x307ac1) {
      return this.bitmapDecoded.get(_0x307ac1);
    },
    releaseBitmap(_0xafbd57) {
      const _0x17bd33 = this.bitmapDecoded.get(_0xafbd57);
      if (_0x17bd33) {
        try {
          _0x17bd33.close();
        } catch (_0x554957) {}
        this.bitmapDecoded.delete(_0xafbd57);
      }
    },
    clearAll() {
      for (const [_0x517337, _0x2c8f6a] of this.bitmapDecoded) {
        try {
          _0x2c8f6a.close();
        } catch (_0x82f11a) {}
      }
      this.bitmapDecoded.clear();
      this.decoded.clear();
      this.decoding.clear();
    }
  };
  const _0x4fc63a = {
    init() {
      if (!_0x37b8df.visualContinuity.enabled) {
        return;
      }
      this.setupScrollListener();
      _0x1ed2c0.log("Layer 5: 视觉连续性控制器已启动");
    },
    setupScrollListener() {
      const _0x3b9150 = document.querySelector(".pw-library-page");
      if (!_0x3b9150) {
        return;
      }
      _0x3b9150.addEventListener("scroll", _0x1ed2c0.throttle(() => {
        this.checkVisibleCards();
      }, 100), {
        passive: true
      });
    },
    checkVisibleCards() {
      document.querySelectorAll(".lib-atv-card").forEach(_0x52a4b6 => {
        if (_0x1ed2c0.isInViewport(_0x52a4b6)) {
          this.ensureCardState(_0x52a4b6);
        }
      });
    },
    ensureCardState(_0x362b39) {
      if (!_0x362b39.dataset.fusionState) {
        const _0x166bbb = _0x362b39.dataset.poster;
        if (_0x166bbb && (_0x166bbb.includes("image.tmdb.org") || _0x166bbb.includes("img.myvideoplayer.icu/image"))) {
          _0x1c7ec7.addToQueue(_0x362b39, "P2");
        }
      }
    }
  };
  const _0x411ee6 = {
    fusedCards: new Set(),
    scrollDirection: "down",
    lastScrollTop: 0,
    init() {
      if (!_0x37b8df.memoryManager.enabled) {
        return;
      }
      this.setupScrollDirectionTracker();
      setInterval(() => this.cleanup(), _0x37b8df.memoryManager.cleanupInterval);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          this.releaseNonVisibleResources();
        }
      });
      _0x1ed2c0.log("Layer 6: 智能内存管理器已启动");
    },
    setupScrollDirectionTracker() {
      const _0x177c12 = document.querySelector(".pw-library-page");
      if (!_0x177c12) {
        return;
      }
      _0x177c12.addEventListener("scroll", _0x1ed2c0.throttle(() => {
        const _0x43393d = _0x177c12.scrollTop;
        this.scrollDirection = _0x43393d > this.lastScrollTop ? "down" : "up";
        this.lastScrollTop = _0x43393d;
      }, 100), {
        passive: true
      });
    },
    onFusionComplete(_0x35e9c6) {
      this.fusedCards.add(_0x35e9c6);
    },
    cleanup() {
      const _0x54ea48 = _0x37b8df.memoryManager.maxCachedImages;
      if (_0x1c7ec7.loaded.size > _0x54ea48) {
        const _0x229c04 = new Set();
        document.querySelectorAll(".lib-atv-card").forEach(_0x12ac7d => {
          if (_0x1ed2c0.isInViewport(_0x12ac7d, 500)) {
            _0x229c04.add(_0x12ac7d.dataset.poster);
            _0x229c04.add(_0x12ac7d.dataset.backdrop);
          }
        });
        for (const [_0x32e97f] of _0x1c7ec7.loaded) {
          if (!_0x229c04.has(_0x32e97f)) {
            _0x1c7ec7.loaded.delete(_0x32e97f);
            _0x5269c2.decoded.delete(_0x32e97f);
            _0x5269c2.releaseBitmap(_0x32e97f);
            if (typeof _0x4a207d !== "undefined") {
              _0x4a207d.releaseBitmap(_0x32e97f);
            }
            if (_0x1c7ec7.loaded.size <= _0x54ea48 * 0.7) {
              break;
            }
          }
        }
      }
      if (typeof _0x4a207d !== "undefined") {
        _0x4a207d.trimCache(_0x54ea48);
      }
      try {
        const _0x33618c = this.fusedCards;
        if (_0x33618c && typeof _0x33618c.forEach === "function" && _0x33618c.size > 0) {
          const _0x16ee03 = [];
          _0x33618c.forEach(function (_0x32a1e3) {
            try {
              if (!_0x32a1e3 || _0x32a1e3.isConnected === false) {
                _0x16ee03.push(_0x32a1e3);
              }
            } catch (_0x5e4b36) {}
          });
          for (let _0x40fac0 = 0; _0x40fac0 < _0x16ee03.length; _0x40fac0++) {
            try {
              _0x33618c.delete(_0x16ee03[_0x40fac0]);
            } catch (_0x4a409f) {}
          }
        }
      } catch (_0x3aff6b) {}
      try {
        const _0x55a0a7 = new Set();
        try {
          const _0x596f04 = document.querySelectorAll(".lib-atv-card");
          for (let _0xb89759 = 0; _0xb89759 < _0x596f04.length; _0xb89759++) {
            const _0x73bf37 = _0x596f04[_0xb89759].dataset;
            if (_0x73bf37) {
              if (_0x73bf37.poster) {
                _0x55a0a7.add(_0x73bf37.poster);
              }
              if (_0x73bf37.backdrop) {
                _0x55a0a7.add(_0x73bf37.backdrop);
              }
            }
          }
        } catch (_0x34e5fc) {}
        try {
          if (typeof _0x1c7ec7 !== "undefined" && _0x1c7ec7.loaded && typeof _0x1c7ec7.loaded.forEach === "function") {
            const _0x3d8a21 = [];
            _0x1c7ec7.loaded.forEach(function (_0x553b84, _0x39ad49) {
              if (_0x39ad49 && !_0x55a0a7.has(_0x39ad49)) {
                _0x3d8a21.push(_0x39ad49);
              }
            });
            for (let _0x5c2372 = 0; _0x5c2372 < _0x3d8a21.length; _0x5c2372++) {
              const _0x335714 = _0x3d8a21[_0x5c2372];
              try {
                _0x1c7ec7.loaded.delete(_0x335714);
              } catch (_0x382dab) {}
              try {
                if (typeof _0x5269c2 !== "undefined" && _0x5269c2.decoded && typeof _0x5269c2.decoded.delete === "function") {
                  _0x5269c2.decoded.delete(_0x335714);
                }
              } catch (_0x4c3b5d) {}
              try {
                if (typeof _0x5269c2 !== "undefined" && typeof _0x5269c2.releaseBitmap === "function") {
                  _0x5269c2.releaseBitmap(_0x335714);
                }
              } catch (_0xd8f6e2) {}
              try {
                if (typeof _0x4a207d !== "undefined" && typeof _0x4a207d.releaseBitmap === "function") {
                  _0x4a207d.releaseBitmap(_0x335714);
                }
              } catch (_0x4f8650) {}
            }
          }
        } catch (_0x5e5adf) {}
        try {
          if (typeof _0x4a207d !== "undefined" && _0x4a207d.bitmapCache && typeof _0x4a207d.bitmapCache.forEach === "function") {
            const _0x512fab = [];
            _0x4a207d.bitmapCache.forEach(function (_0x44a7e4, _0x5ef16c) {
              if (_0x5ef16c && !_0x55a0a7.has(_0x5ef16c)) {
                _0x512fab.push(_0x5ef16c);
              }
            });
            for (let _0x5366c4 = 0; _0x5366c4 < _0x512fab.length; _0x5366c4++) {
              try {
                _0x4a207d.releaseBitmap(_0x512fab[_0x5366c4]);
              } catch (_0x259823) {}
              try {
                if (typeof _0x5269c2 !== "undefined" && typeof _0x5269c2.releaseBitmap === "function") {
                  _0x5269c2.releaseBitmap(_0x512fab[_0x5366c4]);
                }
              } catch (_0x301503) {}
            }
          }
        } catch (_0x2293f4) {}
        try {
          if (typeof _0x5269c2 !== "undefined" && _0x5269c2.decoded && typeof _0x5269c2.decoded.forEach === "function") {
            const _0x4ea527 = [];
            _0x5269c2.decoded.forEach(function (_0x19a760, _0x27f699) {
              if (_0x27f699 && !_0x55a0a7.has(_0x27f699)) {
                _0x4ea527.push(_0x27f699);
              }
            });
            for (let _0x3e3619 = 0; _0x3e3619 < _0x4ea527.length; _0x3e3619++) {
              try {
                _0x5269c2.decoded.delete(_0x4ea527[_0x3e3619]);
              } catch (_0x65f89c) {}
              try {
                if (typeof _0x5269c2.releaseBitmap === "function") {
                  _0x5269c2.releaseBitmap(_0x4ea527[_0x3e3619]);
                }
              } catch (_0x2b2447) {}
            }
          }
        } catch (_0x3ddf69) {}
      } catch (_0x15aeaf) {}
    },
    releaseNonVisibleResources() {
      const _0x18e3d1 = new Set();
      document.querySelectorAll(".lib-atv-card").forEach(_0x2de239 => {
        if (_0x1ed2c0.isInViewport(_0x2de239, 200)) {
          _0x18e3d1.add(_0x2de239.dataset.poster);
          _0x18e3d1.add(_0x2de239.dataset.backdrop);
        }
      });
      let _0xeb296a = 0;
      if (typeof _0x4a207d !== "undefined") {
        for (const [_0x36e1a9] of _0x4a207d.bitmapCache) {
          if (!_0x18e3d1.has(_0x36e1a9)) {
            _0x4a207d.releaseBitmap(_0x36e1a9);
            _0x5269c2.releaseBitmap(_0x36e1a9);
            _0xeb296a++;
          }
        }
      }
      if (_0xeb296a > 0) {
        _0x1ed2c0.log("Layer 6: 页面隐藏，释放了", _0xeb296a, "个不可见资源");
      }
    }
  };
  const _0x4a207d = {
    supported: false,
    workerPool: [],
    taskQueue: [],
    taskCallbacks: new Map(),
    taskIdCounter: 0,
    bitmapCache: new Map(),
    bitmapRegistry: null,
    workerScript: "\n        // 并行解码Worker - 在独立线程中执行网络下载和图片解码\n        self.onmessage = async function(e) {\n          const { id, url, useImageBitmap } = e.data;\n          \n          try {\n            // 步骤1: 在Worker线程中fetch图片（不阻塞主线程）\n            const response = await fetch(url, { \n              mode: 'cors',\n              credentials: 'omit',\n              cache: 'force-cache'  // 优先使用缓存\n            });\n            \n            if (!response.ok) {\n              throw new Error('HTTP ' + response.status);\n            }\n            \n            const blob = await response.blob();\n            \n            // 步骤2: 使用ImageBitmap解码（如果支持）\n            if (useImageBitmap && typeof createImageBitmap === 'function') {\n              try {\n                const bitmap = await createImageBitmap(blob, {\n                  premultiplyAlpha: 'premultiply',\n                  colorSpaceConversion: 'default'\n                });\n                \n                // 通过Transferable传输，实现零拷贝\n                self.postMessage({ \n                  id: id, \n                  success: true, \n                  hasBitmap: true,\n                  bitmap: bitmap,\n                  blobSize: blob.size\n                }, [bitmap]);\n                \n              } catch (bitmapError) {\n                // ImageBitmap失败，降级返回blob信息\n                self.postMessage({ \n                  id: id, \n                  success: true, \n                  hasBitmap: false,\n                  blobSize: blob.size\n                });\n              }\n            } else {\n              // 不使用ImageBitmap，只做预取（让HTTP缓存生效）\n              self.postMessage({ \n                id: id, \n                success: true, \n                hasBitmap: false,\n                blobSize: blob.size\n              });\n            }\n            \n          } catch (error) {\n            self.postMessage({ \n              id: id, \n              success: false, \n              error: error.message || 'Unknown error'\n            });\n          }\n        };\n      ",
    init() {
      if (!_0x37b8df.parallelDecode.enabled) {
        _0x1ed2c0.log("Layer 7: 并行解码引擎已禁用");
        return;
      }
      this.checkSupport();
      if (!this.supported && !_0x37b8df.parallelDecode.autoFallback) {
        _0x1ed2c0.warn("Layer 7: 浏览器不支持Web Worker或ImageBitmap，且未启用自动降级");
        return;
      }
      if (this.supported && _0x37b8df.parallelDecode.useWebWorker) {
        this.initWorkerPool();
      }
      if (typeof FinalizationRegistry !== "undefined" && _0x37b8df.parallelDecode.bitmapAutoClose) {
        this.bitmapRegistry = new FinalizationRegistry(_0x199b28 => {
          _0x1ed2c0.log("Layer 7: ImageBitmap被GC回收:", _0x199b28);
        });
      }
      _0x1ed2c0.log("Layer 7: 并行解码引擎已启动", {
        webWorker: this.supported && _0x37b8df.parallelDecode.useWebWorker,
        imageBitmap: _0x37b8df.parallelDecode.useImageBitmap,
        workerPoolSize: this.workerPool.length,
        autoFallback: _0x37b8df.parallelDecode.autoFallback
      });
    },
    checkSupport() {
      const _0x357b1f = typeof Worker !== "undefined";
      const _0x4c6f99 = typeof createImageBitmap === "function";
      const _0x41d95c = typeof URL !== "undefined" && typeof URL.createObjectURL === "function";
      this.supported = _0x357b1f && _0x41d95c;
      _0x1ed2c0.log("Layer 7: 浏览器能力检测", {
        Worker: _0x357b1f,
        ImageBitmap: _0x4c6f99,
        BlobURL: _0x41d95c,
        supported: this.supported
      });
    },
    initWorkerPool() {
      const _0x1e1cec = _0x37b8df.parallelDecode.workerPoolSize;
      try {
        const _0x576247 = new Blob([this.workerScript], {
          type: "application/javascript"
        });
        const _0x39d278 = URL.createObjectURL(_0x576247);
        for (let _0x4f4909 = 0; _0x4f4909 < _0x1e1cec; _0x4f4909++) {
          const _0x123d47 = new Worker(_0x39d278);
          _0x123d47.onmessage = _0x57b000 => this.handleWorkerMessage(_0x57b000, _0x4f4909);
          _0x123d47.onerror = _0x1824be => this.handleWorkerError(_0x1824be, _0x4f4909);
          this.workerPool.push({
            worker: _0x123d47,
            busy: false,
            taskCount: 0
          });
        }
        URL.revokeObjectURL(_0x39d278);
        _0x1ed2c0.log("Layer 7: Worker池已创建，大小:", _0x1e1cec);
      } catch (_0xdcf8b6) {
        _0x1ed2c0.warn("Layer 7: Worker池创建失败，将使用降级模式", _0xdcf8b6);
        this.supported = false;
      }
    },
    handleWorkerMessage(_0x2f0e61, _0x33c434) {
      const {
        id: _0x5e50c5,
        success: _0x14e78a,
        hasBitmap: _0x333393,
        bitmap: _0x18d633,
        blobSize: _0x198ecf,
        error: _0x16c4e8
      } = _0x2f0e61.data;
      if (this.workerPool[_0x33c434]) {
        this.workerPool[_0x33c434].busy = false;
      }
      const _0x23054c = this.taskCallbacks.get(_0x5e50c5);
      if (!_0x23054c) {
        return;
      }
      this.taskCallbacks.delete(_0x5e50c5);
      if (_0x14e78a) {
        if (_0x333393 && _0x18d633) {
          this.bitmapCache.set(_0x23054c.url, _0x18d633);
          if (this.bitmapRegistry) {
            this.bitmapRegistry.register(_0x18d633, _0x23054c.url);
          }
        }
        _0x23054c.resolve({
          success: true,
          url: _0x23054c.url,
          hasBitmap: _0x333393,
          bitmap: _0x18d633,
          blobSize: _0x198ecf,
          fromWorker: true
        });
      } else {
        _0x23054c.reject(new Error(_0x16c4e8 || "Worker task failed"));
      }
      this.processQueue();
    },
    handleWorkerError(_0x3272cc, _0x186f9b) {
      _0x1ed2c0.warn("Layer 7: Worker错误", {
        workerIndex: _0x186f9b,
        error: _0x3272cc.message
      });
      if (this.workerPool[_0x186f9b]) {
        this.workerPool[_0x186f9b].busy = false;
      }
      this.processQueue();
    },
    getIdleWorker() {
      for (let _0x27f3c2 = 0; _0x27f3c2 < this.workerPool.length; _0x27f3c2++) {
        if (!this.workerPool[_0x27f3c2].busy) {
          return _0x27f3c2;
        }
      }
      return -1;
    },
    async decode(_0x32e2bc) {
      if (this.bitmapCache.has(_0x32e2bc)) {
        return {
          success: true,
          url: _0x32e2bc,
          hasBitmap: true,
          bitmap: this.bitmapCache.get(_0x32e2bc),
          fromCache: true
        };
      }
      if (!this.supported || !_0x37b8df.parallelDecode.useWebWorker) {
        return this.fallbackDecode(_0x32e2bc);
      }
      return new Promise((_0x15fc1e, _0x3c63d3) => {
        const _0x1b8392 = ++this.taskIdCounter;
        const _0x128e8b = _0x37b8df.parallelDecode.taskTimeout;
        const _0x2f97a7 = setTimeout(() => {
          this.taskCallbacks.delete(_0x1b8392);
          _0x1ed2c0.warn("Layer 7: 任务超时", _0x32e2bc);
          this.fallbackDecode(_0x32e2bc).then(_0x15fc1e).catch(_0x3c63d3);
        }, _0x128e8b);
        this.taskCallbacks.set(_0x1b8392, {
          resolve: _0x25816c => {
            clearTimeout(_0x2f97a7);
            _0x15fc1e(_0x25816c);
          },
          reject: _0x356ac6 => {
            clearTimeout(_0x2f97a7);
            if (_0x37b8df.parallelDecode.autoFallback) {
              this.fallbackDecode(_0x32e2bc).then(_0x15fc1e).catch(_0x3c63d3);
            } else {
              _0x3c63d3(_0x356ac6);
            }
          },
          url: _0x32e2bc
        });
        this.taskQueue.push({
          id: _0x1b8392,
          url: _0x32e2bc,
          useImageBitmap: _0x37b8df.parallelDecode.useImageBitmap
        });
        this.processQueue();
      });
    },
    processQueue() {
      if (this.taskQueue.length === 0) {
        return;
      }
      const _0x320d71 = this.getIdleWorker();
      if (_0x320d71 === -1) {
        return;
      }
      const _0x58ce60 = this.taskQueue.shift();
      const _0x3098ea = this.workerPool[_0x320d71];
      _0x3098ea.busy = true;
      _0x3098ea.taskCount++;
      _0x3098ea.worker.postMessage({
        id: _0x58ce60.id,
        url: _0x58ce60.url,
        useImageBitmap: _0x58ce60.useImageBitmap
      });
    },
    async fallbackDecode(_0x2e6630) {
      return new Promise((_0x1c60cb, _0x4d8992) => {
        const _0x370d16 = new Image();
        _0x370d16.crossOrigin = "anonymous";
        _0x370d16.onload = async () => {
          if (_0x37b8df.parallelDecode.useImageBitmap && typeof createImageBitmap === "function") {
            try {
              const _0x13777d = await createImageBitmap(_0x370d16);
              this.bitmapCache.set(_0x2e6630, _0x13777d);
              _0x1c60cb({
                success: true,
                url: _0x2e6630,
                hasBitmap: true,
                bitmap: _0x13777d,
                fromFallback: true
              });
              return;
            } catch (_0x5273bc) {}
          }
          _0x1c60cb({
            success: true,
            url: _0x2e6630,
            hasBitmap: false,
            image: _0x370d16,
            fromFallback: true
          });
        };
        _0x370d16.onerror = () => {
          _0x4d8992(new Error("Image load failed: " + _0x2e6630));
        };
        _0x370d16.src = _0x2e6630;
      });
    },
    releaseBitmap(_0x4a8167) {
      const _0x55af00 = this.bitmapCache.get(_0x4a8167);
      if (_0x55af00) {
        try {
          _0x55af00.close();
        } catch (_0x5b0d6a) {}
        this.bitmapCache.delete(_0x4a8167);
        _0x1ed2c0.log("Layer 7: 已释放ImageBitmap", _0x4a8167);
      }
    },
    releaseAllBitmaps() {
      let _0x5953c0 = 0;
      for (const [_0x13ea63, _0xa4ade1] of this.bitmapCache) {
        try {
          _0xa4ade1.close();
          _0x5953c0++;
        } catch (_0xaea8ea) {}
      }
      this.bitmapCache.clear();
      _0x1ed2c0.log("Layer 7: 已释放所有ImageBitmap，数量:", _0x5953c0);
    },
    trimCache(_0x40701f) {
      if (this.bitmapCache.size <= _0x40701f) {
        return;
      }
      const _0x485f2e = this.bitmapCache.size - _0x40701f;
      let _0x514364 = 0;
      for (const [_0x4df047, _0x249a27] of this.bitmapCache) {
        if (_0x514364 >= _0x485f2e) {
          break;
        }
        try {
          _0x249a27.close();
        } catch (_0x1dbd19) {}
        this.bitmapCache.delete(_0x4df047);
        _0x514364++;
      }
      _0x1ed2c0.log("Layer 7: 缓存清理完成，移除:", _0x514364);
    },
    destroy() {
      this.releaseAllBitmaps();
      for (const _0x30b6cc of this.workerPool) {
        try {
          _0x30b6cc.worker.terminate();
        } catch (_0x3f33cd) {}
      }
      this.workerPool = [];
      this.taskQueue = [];
      this.taskCallbacks.clear();
      _0x1ed2c0.log("Layer 7: 并行解码引擎已销毁");
    },
    getStats() {
      return {
        supported: this.supported,
        workerCount: this.workerPool.length,
        busyWorkers: this.workerPool.filter(_0xf55237 => _0xf55237.busy).length,
        queuedTasks: this.taskQueue.length,
        cachedBitmaps: this.bitmapCache.size,
        totalTasksProcessed: this.workerPool.reduce((_0x29b7c4, _0x3bfc4a) => _0x29b7c4 + _0x3bfc4a.taskCount, 0)
      };
    }
  };
  const _0x14dd3f = {
    init() {
      if (!_0x37b8df.cssContainment.enabled) {
        return;
      }
      this.optimizeExistingCards();
      this.setupDynamicContainment();
      _0x1ed2c0.log("Layer 11: CSS Containment渲染隔离已启动");
    },
    optimizeExistingCards() {
      document.querySelectorAll(".lib-atv-card").forEach(_0x5ae6ca => {
        if (_0x37b8df.cssContainment.useContentVisibility) {
          _0x5ae6ca.style.contentVisibility = "auto";
          _0x5ae6ca.style.containIntrinsicSize = "auto " + _0x37b8df.cssContainment.intrinsicHeight + "px";
        }
      });
    },
    setupDynamicContainment() {
      const _0x15849c = document.getElementById("libCardGrid");
      if (!_0x15849c) {
        return;
      }
      const _0x536a13 = new MutationObserver(_0x4ae28d => {
        _0x4ae28d.forEach(_0x18d8a3 => {
          _0x18d8a3.addedNodes.forEach(_0x16ed53 => {
            if (_0x16ed53.nodeType === 1 && _0x16ed53.classList && _0x16ed53.classList.contains("lib-atv-card")) {
              if (_0x37b8df.cssContainment.useContentVisibility) {
                _0x16ed53.style.contentVisibility = "auto";
                _0x16ed53.style.containIntrinsicSize = "auto " + _0x37b8df.cssContainment.intrinsicHeight + "px";
              }
            }
          });
        });
      });
      _0x536a13.observe(_0x15849c, {
        childList: true,
        subtree: true
      });
    }
  };
  const _0x57cda3 = {
    lastIntent: null,
    intentHistory: [],
    init() {
      if (!_0x37b8df.aiBehavior.enabled) {
        return;
      }
      this.observeAIChat();
      this.hookIntoIntentSystem();
      _0x1ed2c0.log("Layer 13: AI行为理解引擎已启动");
    },
    observeAIChat() {
      const _0x19be3f = () => {
        const _0x183445 = document.querySelector(".ai-chat-area, #aiChatArea, [class*=\"ai-chat\"]");
        if (!_0x183445) {
          setTimeout(_0x19be3f, 2000);
          return;
        }
        const _0x52bad1 = new MutationObserver(_0x500330 => {
          _0x500330.forEach(_0x36b358 => {
            _0x36b358.addedNodes.forEach(_0x8af9db => {
              if (_0x8af9db.nodeType === 1) {
                const _0x14b0e5 = _0x8af9db.querySelector ? _0x8af9db.querySelector(".user-message, [class*=\"user\"]") : null;
                if (_0x14b0e5 || _0x8af9db.classList && _0x8af9db.classList.contains("user-message")) {
                  const _0x60101f = _0x8af9db.textContent || "";
                  this.analyzeUserMessage(_0x60101f);
                }
              }
            });
          });
        });
        _0x52bad1.observe(_0x183445, {
          childList: true,
          subtree: true
        });
      };
      _0x19be3f();
    },
    hookIntoIntentSystem() {
      if (window.DeepSemanticIntentEngine) {
        const _0x21e028 = window.DeepSemanticIntentEngine.analyzeIntent;
        if (_0x21e028) {
          window.DeepSemanticIntentEngine.analyzeIntent = (..._0xb6ad88) => {
            const _0xc4e31a = _0x21e028.apply(window.DeepSemanticIntentEngine, _0xb6ad88);
            this.onIntentDetected(_0xc4e31a);
            return _0xc4e31a;
          };
        }
      }
      setInterval(() => {
        if (window._lastAIIntent && window._lastAIIntent !== this.lastIntent) {
          this.onIntentDetected(window._lastAIIntent);
          this.lastIntent = window._lastAIIntent;
        }
      }, 500);
    },
    analyzeUserMessage(_0x272b81) {
      if (!_0x272b81 || _0x272b81.length < 2) {
        return;
      }
      _0x1ed2c0.log("AI行为引擎 - 分析用户消息:", _0x272b81.substring(0, 50));
      const _0x829b0b = this.detectSimpleIntents(_0x272b81);
      if (_0x829b0b.length > 0) {
        _0x829b0b.forEach(_0x45b736 => this.onIntentDetected(_0x45b736));
      }
    },
    detectSimpleIntents(_0xff1d57) {
      const _0x1815ed = [];
      if (/播放|看|打开|放/.test(_0xff1d57)) {
        _0x1815ed.push({
          type: "play",
          confidence: 0.8
        });
      }
      if (/推荐|有什么|好看|建议/.test(_0xff1d57)) {
        _0x1815ed.push({
          type: "recommend",
          confidence: 0.8
        });
        const _0x3a8839 = _0xff1d57.match(/(科幻|动作|喜剧|爱情|恐怖|悬疑|动画|战争|历史|纪录)/);
        if (_0x3a8839) {
          _0x1815ed.push({
            type: "genre",
            value: _0x3a8839[1],
            confidence: 0.9
          });
        }
      }
      if (/搜索|找|查|有没有/.test(_0xff1d57)) {
        _0x1815ed.push({
          type: "search",
          confidence: 0.8
        });
      }
      if (/国语电影|外语电影|探索频道|动画电影|国语剧集|欧美剧集|日韩剧集|动漫|短剧|综艺|电影|剧集/.test(_0xff1d57)) {
        const _0x3250d3 = _0xff1d57.match(/(国语电影|外语电影|探索频道|动画电影|国语剧集|欧美剧集|日韩剧集|动漫|短剧|综艺|电影|剧集)/);
        if (_0x3250d3) {
          _0x1815ed.push({
            type: "category",
            value: _0x3250d3[1],
            confidence: 0.85
          });
        }
      }
      return _0x1815ed;
    },
    onIntentDetected(_0x240b42) {
      if (!_0x240b42) {
        return;
      }
      _0x1ed2c0.log("AI行为引擎 - 检测到意图:", _0x240b42);
      this.intentHistory.push({
        intent: _0x240b42,
        timestamp: Date.now()
      });
      if (this.intentHistory.length > 50) {
        this.intentHistory = this.intentHistory.slice(-50);
      }
      if (_0x37b8df.aiBehavior.triggerPreloadOnIntent) {
        this.triggerPreloadForIntent(_0x240b42);
      }
      _0x2c94ba.onIntentDetected(_0x240b42);
      _0x457dcc.onIntentDetected(_0x240b42);
    },
    triggerPreloadForIntent(_0x34cf34) {
      if (_0x34cf34.type === "genre" && _0x34cf34.value) {
        _0x1ed2c0.log("根据类型意图预加载:", _0x34cf34.value);
        this.preloadGenreContent(_0x34cf34.value);
      }
      if (_0x34cf34.type === "category" && _0x34cf34.value) {
        _0x1ed2c0.log("根据分类意图预加载:", _0x34cf34.value);
        this.preloadCategoryContent(_0x34cf34.value);
      }
    },
    preloadGenreContent(_0x256e5e) {
      document.querySelectorAll(".lib-atv-card").forEach(_0x2b3970 => {
        const _0x2bbb73 = _0x2b3970.dataset.genres || "";
        if (_0x2bbb73.includes(_0x256e5e)) {
          _0x1c7ec7.addToQueue(_0x2b3970, "P0");
        }
      });
    },
    preloadCategoryContent(_0x58a613) {
      const _0x564f26 = {
        国语电影: "cn_movies",
        外语电影: "foreign_movies",
        探索频道: "explore",
        动画电影: "anime_movies",
        国语剧集: "cn_tvshows",
        欧美剧集: "western_tv",
        日韩剧集: "jpkr_tv",
        动漫: "anime",
        短剧: "short_drama",
        综艺: "variety",
        电影: "cn_movies",
        剧集: "cn_tvshows"
      };
      const _0x5780c0 = _0x564f26[_0x58a613];
      if (_0x5780c0 && typeof libPreloadData === "function") {
        _0x1ed2c0.log("触发分类预加载:", _0x5780c0);
      }
    },
    getRecentIntents(_0x14e973 = 5) {
      return this.intentHistory.slice(-_0x14e973);
    }
  };
  const _0x2c94ba = {
    lastPrediction: null,
    lastPredictTime: 0,
    callCount: 0,
    predictedItems: [],
    init() {
      if (!_0x37b8df.aiPredict.enabled) {
        return;
      }
      this.schedulePrediction();
      _0x1ed2c0.log("Layer 14: AI个性化预测引擎已启动");
    },
    schedulePrediction() {
      const _0x534e3d = () => {
        if (document.visibilityState === "visible") {
          this.tryPredict();
        }
        setTimeout(() => {
          if (window.requestIdleCallback) {
            requestIdleCallback(_0x534e3d, {
              timeout: 5000
            });
          } else {
            _0x534e3d();
          }
        }, _0x37b8df.aiPredict.callInterval);
      };
      setTimeout(_0x534e3d, 10000);
    },
    async tryPredict() {
      if (!this.canCallAI()) {
        _0x1ed2c0.log("AI预测 - 达到调用限制，跳过");
        return;
      }
      const _0x197488 = Date.now();
      if (_0x197488 - this.lastPredictTime < _0x37b8df.aiPredict.callInterval) {
        return;
      }
      const _0x28cfcd = this.collectUserData();
      if (!_0x28cfcd) {
        return;
      }
      this.lastPredictTime = _0x197488;
      try {
        const _0x2995d9 = await this.callAIPredict(_0x28cfcd);
        if (_0x2995d9) {
          this.onPredictionReceived(_0x2995d9);
        }
      } catch (_0x3ec86d) {
        _0x1ed2c0.warn("AI预测失败:", _0x3ec86d);
      }
    },
    canCallAI() {
      const _0xe576bb = _0x37b8df.aiProtection;
      if (Date.now() - _0xe576bb.lastResetTime > 3600000) {
        _0xe576bb.callCount = 0;
        _0xe576bb.lastResetTime = Date.now();
      }
      return _0xe576bb.callCount < _0xe576bb.globalCallLimit;
    },
    incrementCallCount() {
      _0x37b8df.aiProtection.callCount++;
    },
    collectUserData() {
      const _0x10af7b = {
        currentCategory: window.libCurrentCategory || "movies",
        recentIntents: _0x57cda3.getRecentIntents(5),
        currentTime: new Date().toLocaleTimeString(),
        dayOfWeek: new Date().toLocaleDateString("zh-CN", {
          weekday: "long"
        }),
        visibleCards: [],
        browsingHistory: []
      };
      document.querySelectorAll(".lib-atv-card").forEach((_0x4f5013, _0x3149df) => {
        if (_0x3149df < 20 && _0x1ed2c0.isInViewport(_0x4f5013, 200)) {
          _0x10af7b.visibleCards.push({
            title: _0x4f5013.dataset.title,
            genres: _0x4f5013.dataset.genres,
            rating: _0x4f5013.dataset.rating
          });
        }
      });
      if (window.UserProfileManager && window.UserProfileManager.getProfile) {
        const _0x365d84 = window.UserProfileManager.getProfile();
        if (_0x365d84) {
          _0x10af7b.favoriteGenres = _0x365d84.preferences && _0x365d84.preferences.favoriteGenres || [];
          _0x10af7b.watchHistory = _0x365d84.watchHistory && _0x365d84.watchHistory.slice(-10) || [];
        }
      }
      return _0x10af7b;
    },
    async callAIPredict(_0x464abd) {
      const _0xc3cae2 = "https://myvideoplayer.icu/api/ai/chat";
      if (typeof window.cbCanUseScrapeAI === "function" && !window.cbCanUseScrapeAI()) {
        return this.localPredict(_0x464abd);
      }
      this.incrementCallCount();
      const _0x53894e = "你是一个影片推荐预测专家。根据以下用户数据，预测用户接下来最可能想看的影片类型和特征。\n\n用户数据：\n- 当前分类：" + _0x464abd.currentCategory + "\n- 当前时间：" + _0x464abd.currentTime + "（" + _0x464abd.dayOfWeek + "）\n- 最近意图：" + JSON.stringify(_0x464abd.recentIntents.map(_0x57c3c9 => _0x57c3c9.intent)) + "\n- 当前浏览：" + _0x464abd.visibleCards.slice(0, 5).map(_0x54e5df => _0x54e5df.title + "(" + _0x54e5df.genres + ")").join(", ") + "\n\n请直接返回JSON格式（不要markdown）：\n{\"predictedGenres\": [\"类型1\", \"类型2\"], \"confidence\": 0.8, \"reason\": \"简短原因\"}";
      try {
        const _0x41fe91 = typeof CinemaV10 !== "undefined" && CinemaV10.state ? CinemaV10.state.sessionToken : null;
        const _0x2ac68b = localStorage.getItem("cinema_device_id_hw_v1") || "";
        const _0x1cdc9a = typeof getAiFortressHeaders === "function" ? await getAiFortressHeaders(_0x41fe91, _0x2ac68b) : {};
        const _0xa73668 = window.__TAURI__ && window.__TAURI__.core && typeof window.__TAURI__.core.invoke === "function" ? window.__TAURI__.core.invoke : null;
        let _0x315fda = null;
        if (_0xa73668) {
          const _0x35803d = await _0xa73668("ai_chat_non_stream", {
            userToken: _0x41fe91 || "",
            deviceId: _0x2ac68b,
            signature: _0x1cdc9a["x-signature"] || "",
            timestamp: _0x1cdc9a["x-timestamp"] || "",
            nonce: _0x1cdc9a["x-nonce"] || "",
            bodyStr: JSON.stringify({
              messages: [{
                role: "user",
                content: _0x53894e
              }]
            })
          });
          if (!_0x35803d || _0x35803d.success !== true || !_0x35803d.data) {
            throw new Error("API请求失败");
          }
          _0x315fda = _0x35803d.data;
        } else {
          const _0x390225 = await fetch(_0xc3cae2, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-user-token": _0x41fe91 || "",
              "x-device-id": _0x2ac68b,
              ..._0x1cdc9a
            },
            body: JSON.stringify({
              messages: [{
                role: "user",
                content: _0x53894e
              }]
            })
          });
          if (!_0x390225.ok) {
            throw new Error("API请求失败");
          }
          _0x315fda = await _0x390225.json();
        }
        const _0x32de8d = _0x315fda.choices && _0x315fda.choices[0] && _0x315fda.choices[0].message && _0x315fda.choices[0].message.content || "";
        const _0x5bf799 = _0x32de8d.match(/\{[\s\S]*\}/);
        if (_0x5bf799) {
          return JSON.parse(_0x5bf799[0]);
        }
      } catch (_0x168660) {
        _0x1ed2c0.warn("AI API调用失败，使用本地预测:", _0x168660);
        return this.localPredict(_0x464abd);
      }
      return null;
    },
    localPredict(_0x3f0d3b) {
      const _0x371c43 = {
        predictedGenres: [],
        confidence: 0.6,
        reason: "基于浏览历史的本地预测"
      };
      const _0x13a51b = _0x3f0d3b.recentIntents || [];
      _0x13a51b.forEach(_0x11b246 => {
        if ((_0x11b246.intent && _0x11b246.intent.type) === "genre" && _0x11b246.intent && _0x11b246.intent.value) {
          if (!_0x371c43.predictedGenres.includes(_0x11b246.intent.value)) {
            _0x371c43.predictedGenres.push(_0x11b246.intent.value);
          }
        }
      });
      const _0x2684ca = {};
      (_0x3f0d3b.visibleCards || []).forEach(_0x51f6c8 => {
        const _0x1d8406 = (_0x51f6c8.genres || "").split(/[\/\s]/);
        _0x1d8406.forEach(_0x365304 => {
          if (_0x365304) {
            _0x2684ca[_0x365304] = (_0x2684ca[_0x365304] || 0) + 1;
          }
        });
      });
      const _0x5d7ab3 = Object.entries(_0x2684ca).sort((_0x33b063, _0x83a5e2) => _0x83a5e2[1] - _0x33b063[1]).slice(0, 3).map(([_0x2fd0b0]) => _0x2fd0b0);
      _0x5d7ab3.forEach(_0x55e38e => {
        if (!_0x371c43.predictedGenres.includes(_0x55e38e)) {
          _0x371c43.predictedGenres.push(_0x55e38e);
        }
      });
      return _0x371c43;
    },
    onPredictionReceived(_0x350213) {
      _0x1ed2c0.log("AI预测结果:", _0x350213);
      this.lastPrediction = _0x350213;
      if (_0x350213.confidence < _0x37b8df.aiPredict.minConfidence) {
        _0x1ed2c0.log("预测置信度不足，跳过预加载");
        return;
      }
      this.preloadPredictedContent(_0x350213);
    },
    preloadPredictedContent(_0x150441) {
      const _0xdd5d92 = _0x150441.predictedGenres || [];
      if (_0xdd5d92.length === 0) {
        return;
      }
      _0x1ed2c0.log("根据AI预测预加载类型:", _0xdd5d92);
      let _0x217ee0 = 0;
      const _0x868e42 = 10;
      document.querySelectorAll(".lib-atv-card").forEach(_0x4899c9 => {
        if (_0x217ee0 >= _0x868e42) {
          return;
        }
        const _0x382689 = _0x4899c9.dataset.genres || "";
        const _0x53e599 = _0xdd5d92.some(_0x11ce27 => _0x382689.includes(_0x11ce27));
        if (_0x53e599) {
          _0x1c7ec7.addToQueue(_0x4899c9, "P1");
          _0x217ee0++;
        }
      });
      _0x1ed2c0.log("AI预测预加载: " + _0x217ee0 + "张卡片");
    },
    onIntentDetected(_0x58b5c1) {
      if (_0x58b5c1.type === "genre") {
        _0x57cda3.preloadGenreContent(_0x58b5c1.value);
      }
    }
  };
  const _0x457dcc = {
    currentEmotion: null,
    emotionHistory: [],
    init() {
      if (!_0x37b8df.aiEmotion.enabled) {
        return;
      }
      this.hookIntoEmotionSystem();
      this.observeUserInput();
      _0x1ed2c0.log("Layer 15: AI情感感知优化已启动");
    },
    hookIntoEmotionSystem() {
      if (window.UserProfileManager) {
        setInterval(() => {
          this.checkEmotionState();
        }, 5000);
      }
    },
    checkEmotionState() {
      if (window.UserProfileManager && window.UserProfileManager.profile) {
        const _0xab2455 = window.UserProfileManager.profile;
        const _0xc80295 = _0xab2455.emotionalPatterns && _0xab2455.emotionalPatterns.moodHistory || [];
        if (_0xc80295.length > 0) {
          const _0x4df5ca = _0xc80295[_0xc80295.length - 1];
          if (_0x4df5ca && _0x4df5ca.emotion !== this.currentEmotion) {
            this.onEmotionDetected(_0x4df5ca.emotion);
          }
        }
      }
    },
    observeUserInput() {
      document.addEventListener("keydown", _0x14969c => {
        if (_0x14969c.key === "Enter") {
          setTimeout(() => {
            const _0x567830 = document.querySelector(".ai-input, [class*=\"ai-input\"], textarea");
            if (_0x567830 && _0x567830.value) {
              this.analyzeEmotionFromText(_0x567830.value);
            }
          }, 100);
        }
      });
    },
    analyzeEmotionFromText(_0x501194) {
      if (!_0x501194 || _0x501194.length < 2) {
        return;
      }
      const _0x5e1036 = {
        开心: /开心|高兴|快乐|哈哈|嘻嘻|好棒|太好了|兴奋/,
        难过: /难过|伤心|悲伤|哭|郁闷|不开心|心情不好|丧/,
        无聊: /无聊|没意思|没劲|闷|烦/,
        紧张: /紧张|刺激|害怕|恐怖|惊悚/,
        浪漫: /浪漫|甜蜜|爱情|恋爱|心动/,
        放松: /放松|轻松|休闲|解压|治愈/,
        热血: /热血|激动|燃|爽|震撼/
      };
      for (const [_0x38e9c5, _0x3fed53] of Object.entries(_0x5e1036)) {
        if (_0x3fed53.test(_0x501194)) {
          this.onEmotionDetected(_0x38e9c5);
          return;
        }
      }
    },
    onEmotionDetected(_0x2556be) {
      if (!_0x2556be || _0x2556be === this.currentEmotion) {
        return;
      }
      _0x1ed2c0.log("AI情感引擎 - 检测到情感:", _0x2556be);
      this.currentEmotion = _0x2556be;
      this.emotionHistory.push({
        emotion: _0x2556be,
        timestamp: Date.now()
      });
      if (this.emotionHistory.length > 20) {
        this.emotionHistory = this.emotionHistory.slice(-20);
      }
      if (_0x37b8df.aiEmotion.preloadOnEmotion) {
        this.triggerEmotionBasedPreload(_0x2556be);
      }
    },
    triggerEmotionBasedPreload(_0x29ec21) {
      const _0x1a7546 = _0x37b8df.aiEmotion.emotionPreloadMap;
      const _0x28491a = _0x1a7546[_0x29ec21];
      if (!_0x28491a || _0x28491a.length === 0) {
        const _0x5e516c = {
          开心: ["喜剧", "动画"],
          难过: ["治愈", "温情", "家庭"],
          无聊: ["动作", "冒险", "科幻"],
          紧张: ["悬疑", "惊悚", "恐怖"],
          浪漫: ["爱情", "浪漫"],
          放松: ["纪录", "自然", "音乐"],
          热血: ["动作", "战争", "运动"]
        };
        const _0x1e120b = _0x5e516c[_0x29ec21] || [];
        this.preloadGenres(_0x1e120b);
      } else {
        this.preloadGenres(_0x28491a);
      }
    },
    preloadGenres(_0x1952eb) {
      if (!_0x1952eb || _0x1952eb.length === 0) {
        return;
      }
      _0x1ed2c0.log("AI情感引擎 - 预加载类型:", _0x1952eb);
      let _0x1aeebc = 0;
      const _0x22abc6 = 8;
      document.querySelectorAll(".lib-atv-card").forEach(_0x347e0d => {
        if (_0x1aeebc >= _0x22abc6) {
          return;
        }
        const _0xc1d349 = _0x347e0d.dataset.genres || "";
        const _0x593d63 = _0x1952eb.some(_0x21c882 => _0xc1d349.includes(_0x21c882));
        if (_0x593d63) {
          _0x1c7ec7.addToQueue(_0x347e0d, "P1");
          _0x1aeebc++;
        }
      });
      _0x1ed2c0.log("AI情感预加载: " + _0x1aeebc + "张卡片");
    },
    onIntentDetected(_0x4f4000) {
      if (_0x4f4000.emotion) {
        this.onEmotionDetected(_0x4f4000.emotion);
      }
    },
    getCurrentEmotion() {
      return this.currentEmotion;
    }
  };
  const _0x814bdd = {
    version: "3.0.0",
    initialized: false,
    init() {
      if (this.initialized) {
        return;
      }
      if (!_0x37b8df.enabled) {
        return;
      }
      console.log("%c POLARIS FUSION CORE v3.5 ", "background: linear-gradient(90deg, #667eea 0%, #764ba2 50%, #06b6d4 100%); color: white; font-size: 14px; font-weight: bold; padding: 8px 16px; border-radius: 4px;");
      console.log("%c 北极星融合核心引擎 - AI驱动 + 并行解码 世界顶级优化方案 ", "color: #764ba2; font-size: 11px;");
      console.log("%c 融合层: v1.0基础层 + v3.5并行解码层 + v2.5扩展层 + v3.0 AI融合层 ", "color: #06b6d4; font-size: 10px;");
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => this.startup());
      } else {
        this.startup();
      }
    },
    startup() {
      const _0x19d46e = document.getElementById("libCardGrid");
      if (!_0x19d46e) {
        this.waitForLibrary();
        return;
      }
      this.initAllLayers();
    },
    waitForLibrary() {
      const _0x1d0640 = new MutationObserver((_0x228fa4, _0x594417) => {
        const _0x497ae8 = document.getElementById("libCardGrid");
        if (_0x497ae8) {
          _0x594417.disconnect();
          this.initAllLayers();
        }
      });
      _0x1d0640.observe(document.body, {
        childList: true,
        subtree: true
      });
    },
    initAllLayers() {
      _0x3641f8.init();
      _0x1c7ec7.init();
      _0xe07208.init();
      _0x5269c2.init();
      _0x4fc63a.init();
      _0x411ee6.init();
      _0x4a207d.init();
      _0x14dd3f.init();
      this.initialized = true;
      console.log("%c ✓ Fusion Core 初始化完成 ", "color: #4CAF50; font-weight: bold;");
      console.log("%c v1.0 基础层 ", "color: #667eea;");
      console.log("  Layer 1: 焦点预测引擎 ✓");
      console.log("  Layer 2: 智能预取系统 ✓");
      console.log("  Layer 3: GPU融合渲染层 ✓");
      console.log("  Layer 4: 硬件加速解码器 ✓");
      console.log("  Layer 5: 视觉连续性控制器 ✓");
      console.log("  Layer 6: 智能内存管理器 ✓");
      console.log("%c v3.5 并行解码层 ", "color: #06b6d4;");
      console.log("  Layer 7: 并行解码引擎 (Web Worker + ImageBitmap)", _0x4a207d.supported ? "✓" : "⚠️ 降级模式");
      console.log("%c v2.5 扩展层 ", "color: #f59e0b;");
      console.log("  Layer 11: CSS Containment渲染隔离 ✓");
      console.log("%c v3.0 AI融合层 ", "color: #ec4899;");
      console.log("  Layer 13: AI行为理解引擎 ✓");
      console.log("  Layer 14: AI个性化预测引擎 ✓");
      console.log("  Layer 15: AI情感感知优化 ✓");
    },
    enable() {
      _0x37b8df.enabled = true;
      if (!this.initialized) {
        this.init();
      }
    },
    disable() {
      _0x37b8df.enabled = false;
    },
    setDebug(_0x47e0c6) {
      _0x37b8df.debug = _0x47e0c6;
    },
    getStats() {
      return {
        preloaded: _0x1c7ec7.loaded.size,
        decoded: _0x5269c2.decoded.size,
        queued: _0x1c7ec7.queue.length,
        fused: _0x411ee6.fusedCards.size,
        parallelDecode: _0x4a207d.getStats(),
        bitmapCached: _0x5269c2.bitmapDecoded ? _0x5269c2.bitmapDecoded.size : 0,
        aiIntentsDetected: _0x57cda3.intentHistory.length,
        aiEmotionsCaptured: _0x457dcc.emotionHistory.length,
        aiPredictions: _0x2c94ba.lastPrediction ? 1 : 0,
        aiCallsRemaining: _0x37b8df.aiProtection.globalCallLimit - _0x37b8df.aiProtection.callCount,
        currentEmotion: _0x457dcc.getCurrentEmotion(),
        lastPrediction: _0x2c94ba.lastPrediction
      };
    },
    getParallelDecodeStats() {
      return _0x4a207d.getStats();
    },
    disableLayer(_0x3ffc24) {
      if (_0x37b8df[_0x3ffc24]) {
        _0x37b8df[_0x3ffc24].enabled = false;
        console.log("[Fusion Core] 已禁用: " + _0x3ffc24);
      }
    },
    enableLayer(_0x2da981) {
      if (_0x37b8df[_0x2da981]) {
        _0x37b8df[_0x2da981].enabled = true;
        console.log("[Fusion Core] 已启用: " + _0x2da981);
      }
    },
    getAIPrediction() {
      return _0x2c94ba.lastPrediction;
    },
    async triggerAIPredict() {
      await _0x2c94ba.tryPredict();
      return _0x2c94ba.lastPrediction;
    }
  };
  window.PolarisFusionCore = _0x814bdd;
  try {
    window.PrefetchSystem = _0x1c7ec7;
  } catch (_0x324f0c) {}
  try {
    window.HardwareDecoder = _0x5269c2;
  } catch (_0x5856f7) {}
  try {
    window.ParallelDecodeEngine = _0x4a207d;
  } catch (_0x5ed443) {}
  try {
    var _0x2e4f3a = false;
    function _0x290d63() {
      if (_0x2e4f3a) {
        return;
      }
      _0x2e4f3a = true;
      _0x814bdd.init();
    }
    var _0x49b33e = new MutationObserver(function () {
      if (document.getElementById("libCardGrid") || document.querySelector(".pw-library-page")) {
        _0x49b33e.disconnect();
        _0x290d63();
      }
    });
    _0x49b33e.observe(document.body, {
      childList: true,
      subtree: true
    });
    if (document.getElementById("libCardGrid") || document.querySelector(".pw-library-page")) {
      _0x290d63();
    }
  } catch (_0x37213a) {
    _0x814bdd.init();
  }
})();