/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-library-core.js
 * IPC 命令: local-list-dir
 * 中文文案: 路径为空, 位于系统/垃圾目录, 体积为零, 易撞后缀且体积过小, 易撞后缀且体积未知, 体积过小, )) || /第\s*\d{1,4}\s*[集话話回]/.test(String(_0x5b9aef ||, 其他, [PolarisLibrary] matched 复审:, 目录读取失败, 目录读取失败，等待重试, [PolarisLibrary][scrapeM-LB] 标记状态写入失败:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x57f039) {
  'use strict';

  if (typeof _0x57f039 === "undefined") {
    return;
  }
  if (_0x57f039.PolarisLibrary && _0x57f039.PolarisLibrary._loaded) {
    return;
  }
  var _0x5de5e7 = _0x57f039.PolarisMatchPolicy;
  if (!_0x5de5e7 || typeof _0x5de5e7.isAcceptedIdentity !== "function" || typeof _0x5de5e7.isUnresolved !== "function" || typeof _0x5de5e7.toUnresolvedResult !== "function") {
    throw new Error("PolarisMatchPolicy must load before polaris-library-core.js");
  }
  var _0x558210 = _0x57f039.PolarisLibraryPolicy || null;
  var _0x246f0b = _0x57f039.PolarisLibraryDB;
  var _0x169e7c = /\.(mp4|m4v|mkv|avi|mov|webm|flv|wmv|rmvb|rm|ts|m2ts|mts|3gp|3g2|mpg|mpeg|mpe|m2v|vob|ifo|ogv|ogg|ogm|mxf|asf|divx|f4v|iso|mod|tod|dv|amv|bik|smk|nsv|y4m|nut|mk3d|ssif|trp|tp|evo|qt|dat|strm)$/i;
  try {
    _0x57f039.__PW_VIDEO_EXT_RE = _0x169e7c;
  } catch (_0x481c43) {}
  var _0x1ce929 = /\.(ts|dat|rm|ogg|ogm|mod|tod|dv|qt|tp|trp|m2v|mpe|evo|nut|y4m|amv|smk|bik|nsv|ifo|ssif|iso)$/i;
  var _0xbbab7a = /[\\/](node_modules|\.git|\.svn|\.hg|\$RECYCLE\.BIN|System Volume Information|Windows|Program Files(?: \(x86\))?|ProgramData|AppData|User Data|EBWebView|__pycache__|\.vscode|\.idea)(?=[\\/])/i;
  var _0x28e543 = /[\\/]\.[^\\/]+[\\/]/;
  var _0xbb07a3 = 83886080;
  var _0x57235a = 2097152;
  var _0xa3a3c7 = /^(sample|trailer|preview|menu|pv\d{0,2}|cm\d{0,2})$/i;
  var _0xfd58d3 = /[-._\s](sample|trailer|preview)$/i;
  var _0x3223d9 = /(?:^|[\s._\-\[\(【])(花絮|预告片?|菜单|NC(?:OP|ED)\d{0,2})(?=\d|[\s._\-\]\)】]|$)/i;
  function _0x42daa2(_0x5783a5) {
    var _0x182af4 = _0x3f6833(_0x5783a5).replace(_0x169e7c, "");
    return _0xa3a3c7.test(_0x182af4) || _0xfd58d3.test(_0x182af4) || _0x3223d9.test(_0x182af4);
  }
  var _0x1831a9 = /^(extras?|featurettes?|behind the scenes|deleted scenes|interviews|trailers?|samples?|花絮|幕后|菜单)$/i;
  var _0x5b4fd6 = /[\\/](extras?|featurettes?|behind the scenes|deleted scenes|interviews|trailers?|samples?|花絮|幕后|菜单)(?=[\\/])/i;
  var _0x3568fb = /^(特典|番外|SP|specials?)$/i;
  var _0x24c8e3 = /^(music|音乐|ost|soundtracks?|原声带?|专辑|单曲|albums?)$/i;
  function _0x2fd446() {
    try {
      var _0xdd9eb7 = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
      return _0xdd9eb7.extrasFilter !== false;
    } catch (_0x2ae44c) {
      return true;
    }
  }
  function _0x12e040() {
    try {
      var _0x1e2b4a = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
      return _0x1e2b4a.skipMusicDirs !== false;
    } catch (_0x2b4393) {
      return true;
    }
  }
  function _0x5757ff() {
    try {
      var _0x2dbcf5 = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
      var _0x261317 = Number(_0x2dbcf5.extrasMaxBytes);
      if (_0x261317 && _0x261317 > 0) {
        return _0x261317;
      } else {
        return 524288000;
      }
    } catch (_0x10b959) {
      return 524288000;
    }
  }
  function _0x39d7e6() {
    try {
      var _0x3e5f2b = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
      return _0x3e5f2b.ingestGate !== false;
    } catch (_0x4f430b) {
      return true;
    }
  }
  function _0x251246() {
    try {
      var _0x424eeb = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
      return _0x424eeb.zeroByteGate !== false;
    } catch (_0xe57919) {
      return true;
    }
  }
  function _0x3e5527() {
    try {
      var _0xec2e1f = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
      return _0xec2e1f.cloudUnknownSizePass !== false;
    } catch (_0x5a61d5) {
      return true;
    }
  }
  function _0x1f5a74(_0x3f922b) {
    if (!_0x39d7e6()) {
      return false;
    }
    var _0x46fd4a = _0x3f6833(_0x3f922b);
    return !!_0x46fd4a && (_0xbbab7a.test(_0x46fd4a) || _0x28e543.test(_0x46fd4a));
  }
  function _0x271688(_0x55a17e, _0x14b7e2, _0x2655a3) {
    if (_0x558210 && typeof _0x558210.mediaDecision === "function") {
      var _0x116821 = _0x55a17e && typeof _0x55a17e === "object" ? _0x55a17e : {
        path: _0x55a17e,
        size: _0x14b7e2,
        cloudType: _0x2655a3
      };
      var _0x1c1fcd = {};
      try {
        _0x1c1fcd = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
      } catch (_0x15ebfc) {}
      return _0x558210.mediaDecision(_0x116821, {
        ingestGate: _0x1c1fcd.ingestGate !== false,
        zeroByteGate: _0x1c1fcd.zeroByteGate !== false,
        cloudUnknownSizePass: _0x1c1fcd.cloudUnknownSizePass !== false,
        extrasFilter: _0x1c1fcd.extrasFilter !== false,
        extrasMaxBytes: Number(_0x1c1fcd.extrasMaxBytes || 524288000),
        skipMusicDirs: _0x1c1fcd.skipMusicDirs !== false,
        forceInclude: _0x116821.forceLibraryInclude === true
      });
    }
    try {
      if (!_0x39d7e6()) {
        return {
          ok: true,
          reason: null,
          path: "",
          sizeBytes: 0,
          sizeKnown: false,
          isLocal: false
        };
      }
      var _0xf01397 = _0x55a17e && typeof _0x55a17e === "object" ? _0x55a17e : {
        path: _0x55a17e,
        size: _0x14b7e2,
        cloudType: _0x2655a3
      };
      var _0x30c508 = _0x3f6833(_0xf01397.path || _0xf01397.name || _0xf01397.url || "");
      if (!_0x30c508) {
        return {
          ok: false,
          reason: "路径为空",
          path: "",
          sizeBytes: 0,
          sizeKnown: false,
          isLocal: false
        };
      }
      var _0x5548f2 = _0x4d5c6a(_0xf01397.cloudType) === "local" || /^[A-Za-z]:[\\\/]/.test(_0x30c508);
      if (_0xbbab7a.test(_0x30c508) || _0x28e543.test(_0x30c508)) {
        return {
          ok: false,
          reason: "位于系统/垃圾目录",
          path: _0x30c508,
          sizeBytes: 0,
          sizeKnown: false,
          isLocal: _0x5548f2
        };
      }
      if (/\.strm$/i.test(_0x30c508)) {
        return {
          ok: true,
          reason: null,
          path: _0x30c508,
          sizeBytes: 0,
          sizeKnown: false,
          isLocal: _0x5548f2
        };
      }
      var _0x36d2e9 = 0;
      var _0x172e0b = false;
      var _0x1d6139 = [_0xf01397.sizeBytes, _0xf01397.size];
      for (var _0x31fa8a = 0; _0x31fa8a < _0x1d6139.length; _0x31fa8a++) {
        var _0x39f4b5 = _0x1d6139[_0x31fa8a];
        if (_0x39f4b5 == null || _0x39f4b5 === "") {
          continue;
        }
        var _0x5ec6ad = Number(_0x39f4b5);
        if (Number.isFinite(_0x5ec6ad) && _0x5ec6ad > 0) {
          _0x36d2e9 = _0x5ec6ad;
          _0x172e0b = true;
          break;
        }
      }
      var _0x543a82 = Object.prototype.hasOwnProperty.call(_0xf01397, "sizeBytes") && Number(_0xf01397.sizeBytes) === 0 || Object.prototype.hasOwnProperty.call(_0xf01397, "size") && _0xf01397.size !== "" && _0xf01397.size != null && Number(_0xf01397.size) === 0;
      if (_0x251246() && _0x5548f2 && !_0x172e0b && _0x543a82) {
        return {
          ok: false,
          reason: "体积为零",
          path: _0x30c508,
          sizeBytes: 0,
          sizeKnown: true,
          isLocal: true
        };
      }
      var _0x3bacce = _0x1ce929.test(_0x30c508);
      if (_0x3bacce && _0x172e0b && _0x36d2e9 < _0xbb07a3) {
        return {
          ok: false,
          reason: "易撞后缀且体积过小",
          path: _0x30c508,
          sizeBytes: _0x36d2e9,
          sizeKnown: true,
          isLocal: _0x5548f2
        };
      }
      if (_0x3bacce && !_0x172e0b && (_0x5548f2 || !_0x3e5527())) {
        return {
          ok: false,
          reason: "易撞后缀且体积未知",
          path: _0x30c508,
          sizeBytes: 0,
          sizeKnown: false,
          isLocal: _0x5548f2
        };
      }
      if (!_0x3bacce && _0x172e0b && _0x36d2e9 < _0x57235a) {
        return {
          ok: false,
          reason: "体积过小",
          path: _0x30c508,
          sizeBytes: _0x36d2e9,
          sizeKnown: true,
          isLocal: _0x5548f2
        };
      }
      return {
        ok: true,
        reason: null,
        path: _0x30c508,
        sizeBytes: _0x36d2e9,
        sizeKnown: _0x172e0b,
        isLocal: _0x5548f2
      };
    } catch (_0x56fe1a) {
      return {
        ok: true,
        reason: null,
        path: "",
        sizeBytes: 0,
        sizeKnown: false,
        isLocal: false
      };
    }
  }
  function _0x1f6b78(_0x404ac3) {
    if (_0x558210 && typeof _0x558210.mediaDecision === "function") {
      if (!_0x404ac3) {
        return false;
      }
      var _0x23d370 = _0x271688(_0x404ac3);
      if (!_0x23d370.ok) {
        return false;
      }
      return !_0x51f537(_0x3f6833(_0x404ac3.path || _0x404ac3.name || _0x404ac3.url || ""), _0x404ac3.cloudType);
    }
    if (!_0x39d7e6()) {
      return true;
    }
    if (!_0x404ac3) {
      return false;
    }
    var _0x508d56 = _0x3f6833(_0x404ac3.path || _0x404ac3.name || _0x404ac3.url || "");
    if (!_0x508d56) {
      return false;
    }
    if (!_0x271688(_0x404ac3).ok) {
      return false;
    }
    if (_0x51f537(_0x508d56, _0x404ac3.cloudType)) {
      return false;
    }
    if (/\.strm$/i.test(_0x508d56)) {
      return true;
    }
    if (_0x2fd446()) {
      if (_0x5b4fd6.test(_0x508d56)) {
        return false;
      }
      var _0x147b10 = Number(_0x404ac3.sizeBytes ?? (_0x404ac3.size || 0));
      if (_0x42daa2(_0x195c30(_0x508d56)) && !(_0x147b10 >= _0x5757ff())) {
        return false;
      }
    }
    return true;
  }
  var _0x57c91c = /\.(flv|strm|iso|img|m2ts|vob)$/i;
  var _0x11f3d1 = [{
    maxExpectedMin: 3,
    minSec: 15
  }, {
    maxExpectedMin: 10,
    minSec: 90
  }, {
    maxExpectedMin: 30,
    minSec: 300
  }, {
    maxExpectedMin: Infinity,
    minSec: 600
  }];
  function _0x534d1f() {
    try {
      var _0x5d7575 = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.scraping || {};
      return _0x5d7575.runtimeGate !== false;
    } catch (_0x107980) {
      return true;
    }
  }
  function _0x4efed1(_0x33167c, _0x21fca6, _0x16b0b7) {
    var _0xb3342c = _0x3f6833(_0x16b0b7 || "");
    if (_0xb3342c && _0x57c91c.test(_0xb3342c)) {
      return "skip";
    }
    var _0x506f9d = Number(_0x21fca6) || 0;
    if (_0x506f9d <= 0) {
      return "junk";
    }
    var _0x1fd05f = Number(_0x33167c) || 0;
    for (var _0xffbfdd = 0; _0xffbfdd < _0x11f3d1.length; _0xffbfdd++) {
      if (_0x1fd05f <= _0x11f3d1[_0xffbfdd].maxExpectedMin) {
        if (_0x506f9d < _0x11f3d1[_0xffbfdd].minSec) {
          return "junk";
        } else {
          return "ok";
        }
      }
    }
    return "ok";
  }
  var _0x3c35dd = /\.(jpg|jpeg|png|webp)$/i;
  function _0x323f84(_0x316024) {
    return /^(?:[a-zA-Z]:[\\\/]|\\\\)/.test(_0x3f6833(_0x316024));
  }
  var _0x4ccd36 = "polaris_library_media_roots_v1";
  var _0x426d68 = ["cd2", "openlist", "webdav", "smb", "sftp", "dlna", "local"];
  var _0x1fdf64 = null;
  function _0x23d97c() {
    return Date.now();
  }
  function _0x3f6833(_0xf2911f) {
    if (_0xf2911f == null) {
      return "";
    } else {
      return String(_0xf2911f);
    }
  }
  function _0x4d5c6a(_0x251586) {
    return _0x3f6833(_0x251586).toLowerCase();
  }
  function _0x4f2e28(_0xc5a561, _0x4e0f99) {
    try {
      if (_0xc5a561) {
        return JSON.parse(_0xc5a561);
      } else {
        return _0x4e0f99;
      }
    } catch (_0x578f30) {
      return _0x4e0f99;
    }
  }
  function _0x1b1c73() {
    var _0x591fb9 = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
    var _0x42aac9 = function () {
      if (Number(_0x591fb9.identifyConcurrency) > 0) {
        return Math.max(1, Number(_0x591fb9.identifyConcurrency));
      }
      try {
        if (typeof _0x57f039 !== "undefined" && typeof _0x57f039.cbGetLocalExtremeModeProfile === "function") {
          var _0x1457a2 = _0x57f039.cbGetLocalExtremeModeProfile();
          if (_0x1457a2 && Number(_0x1457a2.tmdbConcurrency) > 0) {
            return Math.max(1, Math.min(8, Number(_0x1457a2.tmdbConcurrency)));
          }
        }
      } catch (_0x1e08de) {}
      return 6;
    }();
    return {
      enabled: _0x591fb9.enabled !== false,
      homeUseLibrary: _0x591fb9.homeUseLibrary !== false,
      fallbackToLegacy: _0x591fb9.fallbackToLegacy !== false,
      quickScanMaxDirs: Number(_0x591fb9.quickScanMaxDirs || 96),
      forceScanMaxDirs: Number(_0x591fb9.forceScanMaxDirs || 480),
      foregroundScanMaxDirs: Number(_0x591fb9.foregroundScanMaxDirs || 8),
      foregroundScanBudgetMs: Number(_0x591fb9.foregroundScanBudgetMs || 12000),
      foregroundDirectoryTimeoutMs: Number(_0x591fb9.foregroundDirectoryTimeoutMs || 10000),
      foregroundScanTargetVideos: Number(_0x591fb9.foregroundScanTargetVideos || 12),
      foregroundRetryDelayMs: Number(_0x591fb9.foregroundRetryDelayMs || 500),
      maxDepth: Math.max(1, Math.min(256, Math.floor(Number(_0x591fb9.maxDepth || 64) || 64))),
      maxChildren: Number(_0x591fb9.maxChildren || 800),
      identifyConcurrency: _0x42aac9,
      maxIdentifyPerRun: Number(_0x591fb9.maxIdentifyPerRun || 72),
      forceIdentifyPerRun: Number(_0x591fb9.forceIdentifyPerRun || 180),
      homeLimit: Number(_0x591fb9.homeLimit || 96),
      homeReadLimit: Number(_0x591fb9.homeReadLimit || 6000),
      pendingQueueReadLimit: Number(_0x591fb9.pendingQueueReadLimit || 4000),
      scanCooldownMs: Number(_0x591fb9.scanCooldownMs || 1800000),
      directoryFreshMs: Number(_0x591fb9.directoryFreshMs || _0x591fb9.scanCooldownMs || 1800000),
      cloudDirectoryFreshMs: Number(_0x591fb9.cloudDirectoryFreshMs || 21600000),
      partialBatchDelayMs: Number(_0x591fb9.partialBatchDelayMs || 260),
      maxPartialPasses: Number(_0x591fb9.maxPartialPasses || 1000),
      transientRetryMs: Number(_0x591fb9.transientRetryMs || 21600000),
      noMatchRetryMs: Number(_0x591fb9.noMatchRetryMs || 604800000),
      netRetryMs: Number(_0x591fb9.netRetryMs || 300000),
      identifyLeaseMs: Math.max(60000, Number(_0x591fb9.identifyLeaseMs || 900000)),
      errorRetryMs: Number(_0x591fb9.errorRetryMs || 600000),
      scanDirConcurrency: Number(_0x591fb9.scanDirConcurrency || 6),
      webdavDeepList: _0x591fb9.webdavDeepList !== false,
      webdavDeepListMaxEntries: Math.max(100, Math.min(100000, Math.floor(Number(_0x591fb9.webdavDeepListMaxEntries || 20000) || 20000))),
      cloudSoftRetryMs: Math.max(1000, Number(_0x591fb9.cloudSoftRetryMs || 30000)),
      parameterizedScrapeContext: _0x591fb9.parameterizedScrapeContext !== false,
      crossModuleSeasonPack: _0x591fb9.crossModuleSeasonPack !== false,
      viewportDrivenLibWall: _0x591fb9.viewportDrivenLibWall !== false,
      stableQueryOrderTieBreak: _0x591fb9.stableQueryOrderTieBreak !== false,
      folderPickerWhitelist: _0x591fb9.folderPickerWhitelist !== false
    };
  }
  function _0x2f5ffd() {
    var _0x19b414 = _0x1b1c73();
    return !!_0x19b414.enabled && !!_0x19b414.homeUseLibrary && !!_0x246f0b && !!_0x246f0b._loaded;
  }
  function _0x18a749(_0x323911) {
    if (!_0x323911) {
      return false;
    }
    if (_0x323911.cancelToken && _0x323911.cancelToken.cancelled) {
      return true;
    }
    if (typeof _0x323911.shouldCancel === "function") {
      try {
        return !!_0x323911.shouldCancel();
      } catch (_0x4370d1) {
        return false;
      }
    }
    return false;
  }
  function _0x42ac8f(_0x1991b3) {
    var _0x105c7c = _0x3f6833(_0x1991b3);
    var _0x27bf75 = 2166136261;
    for (var _0x355a72 = 0; _0x355a72 < _0x105c7c.length; _0x355a72++) {
      _0x27bf75 ^= _0x105c7c.charCodeAt(_0x355a72);
      _0x27bf75 += (_0x27bf75 << 1) + (_0x27bf75 << 4) + (_0x27bf75 << 7) + (_0x27bf75 << 8) + (_0x27bf75 << 24);
    }
    return (_0x27bf75 >>> 0).toString(36);
  }
  function _0x142657(_0x596d77, _0x5085ab) {
    var _0x185fee = _0x3f6833(_0x596d77).trim();
    if (!_0x185fee) {
      if (_0x5085ab === "dlna") {
        return "0";
      } else {
        return "/";
      }
    }
    if (_0x5085ab !== "local") {
      _0x185fee = _0x185fee.replace(/\\/g, "/").replace(/\/{2,}/g, "/");
    }
    if (_0x5085ab !== "local" && _0x185fee.charAt(0) !== "/" && _0x5085ab !== "dlna") {
      _0x185fee = "/" + _0x185fee;
    }
    return _0x185fee;
  }
  function _0x15b902(_0x49e652, _0xe1b6a6) {
    var _0x360a73 = _0x142657(_0x49e652, _0xe1b6a6);
    if (_0xe1b6a6 === "dlna") {
      return _0x360a73 === "0";
    }
    if (_0xe1b6a6 === "local") {
      return /^[A-Za-z]:[\\/]?$/.test(_0x360a73) || /^[\\/]{2}[^\\/]+[\\/][^\\/]+[\\/]?$/.test(_0x360a73);
    }
    return _0x360a73 === "/";
  }
  function _0x4ad6f7(_0x1ef4bb, _0xda0f46) {
    var _0x188e91 = _0x3f6833(_0x1ef4bb);
    if (!_0x188e91 || _0x188e91 === "/") {
      return "/";
    }
    var _0x5ed775 = Math.max(_0x188e91.lastIndexOf("/"), _0x188e91.lastIndexOf("\\"));
    if (_0xda0f46 === "local" && /^[A-Za-z]:[\\/]?$/.test(_0x188e91.slice(0, _0x5ed775 + 1))) {
      return _0x188e91.slice(0, _0x5ed775 + 1);
    }
    if (_0x5ed775 > 0) {
      return _0x188e91.slice(0, _0x5ed775);
    } else {
      return "/";
    }
  }
  function _0xf75d27(_0x2af3ca, _0x2d12e9, _0x288851) {
    var _0x4f3984 = _0x3f6833(_0x2d12e9 && (_0x2d12e9.path || _0x2d12e9.url || _0x2d12e9.objectId)).trim();
    if (_0x4f3984) {
      return _0x142657(_0x4f3984, _0x288851);
    }
    var _0x53cc34 = _0x3f6833(_0x2d12e9 && _0x2d12e9.name).trim();
    if (!_0x53cc34) {
      return "";
    }
    var _0x2e170f = _0x3f6833(_0x2af3ca).trim();
    if (_0x288851 === "local") {
      if (!_0x2e170f) {
        return _0x53cc34;
      }
      var _0x329567 = _0x2e170f.indexOf("\\") >= 0 ? "\\" : "/";
      return _0x2e170f.replace(/[\\/]$/, "") + _0x329567 + _0x53cc34;
    }
    if (_0x288851 === "dlna") {
      return _0x53cc34;
    }
    if (_0x2e170f && _0x2e170f !== "/") {
      return _0x2e170f.replace(/\/$/, "") + "/" + _0x53cc34;
    } else {
      return "/" + _0x53cc34;
    }
  }
  function _0x195c30(_0x5c2c61) {
    return _0x3f6833(_0x5c2c61).split(/[\\/]/).filter(Boolean).pop() || _0x3f6833(_0x5c2c61);
  }
  function _0xf6eff5(_0x4ea89c) {
    return _0x3f6833(_0x4ea89c).replace(_0x169e7c, "");
  }
  function _0x59ac70(_0x503b3f, _0x1bcf3b) {
    var _0x24ddbe = _0x3f6833(_0x503b3f || "cloud").trim() || "cloud";
    return _0x24ddbe + ":" + _0x42ac8f(_0x1bcf3b || _0x24ddbe);
  }
  function _0x27f653(_0xe650f7, _0x1339db, _0xf780aa, _0x4d8bd2) {
    return Object.assign({
      sourceId: _0x59ac70(_0xe650f7, _0x1339db),
      type: _0xe650f7,
      key: _0x1339db || _0xe650f7,
      label: _0xf780aa || _0xe650f7,
      enabled: true,
      updatedAt: _0x23d97c()
    }, _0x4d8bd2 || {});
  }
  function _0x366eec(_0xfb5e1a, _0x176894, _0x3903f5, _0x306649) {
    var _0x149ffa = _0x142657(_0x176894, _0xfb5e1a.type);
    var _0x30cc51 = _0x306649 || {};
    var _0x5df478 = _0x3f6833(_0xfb5e1a.key || _0xfb5e1a.sourceId || "").trim();
    var _0x13338f = _0xfb5e1a.type === "local";
    var _0x17e4ed = Object.assign({
      rootId: _0xfb5e1a.sourceId + "::" + _0x149ffa,
      sourceId: _0xfb5e1a.sourceId,
      sourceKey: _0x5df478,
      cloudType: _0xfb5e1a.type,
      path: _0x149ffa,
      sourceLabel: _0x3903f5 || _0xfb5e1a.label,
      enabled: true,
      updatedAt: _0x23d97c()
    }, _0x30cc51);
    _0x17e4ed.accountSourceKey = _0x13338f ? "" : _0x3f6833(_0x30cc51.accountSourceKey || _0x5df478).trim();
    _0x17e4ed.storageRootKey = _0x13338f ? _0x3f6833(_0x30cc51.storageRootKey || _0x30cc51._diskKey || _0x5df478 || _0x149ffa).trim() : _0x3f6833(_0x30cc51.storageRootKey || "").trim();
    return _0x17e4ed;
  }
  function _0xf4c9d5() {
    try {
      var _0x3c15e6 = _0x4f2e28(localStorage.getItem(_0x4ccd36), []);
      if (Array.isArray(_0x3c15e6)) {
        return _0x3c15e6;
      } else {
        return [];
      }
    } catch (_0x1fa94a) {
      return [];
    }
  }
  function _0x83e19a(_0x2db475) {
    try {
      localStorage.setItem(_0x4ccd36, JSON.stringify(Array.isArray(_0x2db475) ? _0x2db475 : []));
      return true;
    } catch (_0x32a6fc) {
      return false;
    }
  }
  var _0x18d1eb = "polaris_library_excluded_dirs_v1";
  var _0x5a13df = null;
  var _0x1e1189 = 0;
  function _0x55e1a7() {
    try {
      var _0x28849e = _0x4f2e28(localStorage.getItem(_0x18d1eb), []);
      if (Array.isArray(_0x28849e)) {
        return _0x28849e.filter(function (_0x3814cc) {
          return _0x3814cc && _0x3814cc.path;
        });
      } else {
        return [];
      }
    } catch (_0x45a010) {
      return [];
    }
  }
  function _0x396577(_0x1689c4) {
    try {
      localStorage.setItem(_0x18d1eb, JSON.stringify(Array.isArray(_0x1689c4) ? _0x1689c4 : []));
      _0x5a13df = null;
      return true;
    } catch (_0x1c9dc4) {
      return false;
    }
  }
  function _0x4691d4(_0x4c3d2f, _0x4db0e6) {
    return String(_0x4db0e6 || "") + "|" + _0x435ac4(_0x142657(_0x4c3d2f, _0x4db0e6 || ""), _0x4db0e6 || "");
  }
  function _0x6b181f(_0x409de3, _0x237f85) {
    var _0x2b0b9d = _0x142657(_0x409de3, _0x237f85 || "");
    if (!_0x2b0b9d) {
      return {
        ok: false,
        error: "invalid_path"
      };
    }
    var _0x233d88 = _0x55e1a7();
    var _0xf629eb = _0x4691d4(_0x2b0b9d, _0x237f85);
    for (var _0x476e6a = 0; _0x476e6a < _0x233d88.length; _0x476e6a++) {
      if (_0x4691d4(_0x233d88[_0x476e6a].path, _0x233d88[_0x476e6a].cloudType) === _0xf629eb) {
        return {
          ok: true,
          existed: true
        };
      }
    }
    _0x233d88.push({
      path: _0x2b0b9d,
      cloudType: _0x237f85 || "",
      addedAt: _0x23d97c()
    });
    if (_0x396577(_0x233d88)) {
      return {
        ok: true
      };
    } else {
      return {
        ok: false,
        error: "persist_failed"
      };
    }
  }
  function _0x6ac966(_0x325581, _0x304ae1) {
    var _0x4011b2 = _0x4691d4(_0x325581, _0x304ae1);
    var _0x5eebe5 = _0x55e1a7();
    var _0x3e88e4 = _0x5eebe5.filter(function (_0x57eb46) {
      return _0x4691d4(_0x57eb46.path, _0x57eb46.cloudType) !== _0x4011b2;
    });
    if (_0x396577(_0x3e88e4)) {
      return {
        ok: true,
        removed: _0x5eebe5.length - _0x3e88e4.length
      };
    } else {
      return {
        ok: false,
        error: "persist_failed"
      };
    }
  }
  function _0x115a03() {
    var _0x252027 = _0x23d97c();
    if (_0x5a13df && _0x252027 - _0x1e1189 < 3000) {
      return _0x5a13df;
    }
    _0x5a13df = _0x55e1a7();
    _0x1e1189 = _0x252027;
    return _0x5a13df;
  }
  function _0x51f537(_0x2aa1a2, _0x3d9a90) {
    if (!_0x2aa1a2) {
      return false;
    }
    var _0x54fbc1 = _0x115a03();
    if (!_0x54fbc1.length) {
      return false;
    }
    for (var _0x169478 = 0; _0x169478 < _0x54fbc1.length; _0x169478++) {
      var _0x4703db = _0x54fbc1[_0x169478];
      if (_0x4703db.cloudType && _0x3d9a90 && _0x4703db.cloudType !== _0x3d9a90) {
        continue;
      }
      if (_0x455fe9(_0x2aa1a2, _0x4703db.path, _0x3d9a90 || _0x4703db.cloudType)) {
        return true;
      }
    }
    return false;
  }
  function _0x450c1d(_0x23c9bf) {
    if (!_0x23c9bf) {
      return "";
    }
    var _0x3250cf = _0x3f6833(_0x23c9bf.type || _0x23c9bf.cloudType).trim();
    var _0x315708 = _0x3250cf === "local" ? _0x3f6833(_0x23c9bf.storageRootKey || _0x23c9bf._diskKey || _0x23c9bf.diskKey || _0x23c9bf.sourceKey || _0x23c9bf.path || "").trim() : _0x3f6833(_0x23c9bf.accountSourceKey || _0x23c9bf.sourceKey || _0x23c9bf.deviceKey || "").trim();
    return [_0x3250cf, _0x142657(_0x23c9bf.path || "", _0x3250cf), _0x315708].join("|");
  }
  function _0x426e9d(_0x536540) {
    if (!_0x536540) {
      return null;
    }
    var _0x4646b6 = _0x3f6833(_0x536540.type || _0x536540.cloudType).trim();
    if (_0x426d68.indexOf(_0x4646b6) < 0) {
      return null;
    }
    var _0x303182 = _0x142657(_0x536540.path || "", _0x4646b6);
    if (!_0x303182 || _0x15b902(_0x303182, _0x4646b6)) {
      return null;
    }
    var _0x13bb8e = Number(_0x536540.createdAt || 0) || _0x23d97c();
    var _0x2939f8 = _0x3f6833(_0x536540._diskKey || _0x536540.diskKey || "").trim();
    var _0x16eae9 = _0x3f6833(_0x536540.sourceKey || _0x536540.deviceKey || _0x2939f8 || _0x303182).trim();
    return {
      type: _0x4646b6,
      path: _0x303182,
      label: _0x3f6833(_0x536540.label || _0x536540.sourceLabel || _0x195c30(_0x303182) || _0x4646b6).trim() || _0x4646b6,
      sourceKey: _0x16eae9,
      accountSourceKey: _0x4646b6 === "local" ? "" : _0x3f6833(_0x536540.accountSourceKey || _0x16eae9).trim(),
      storageRootKey: _0x4646b6 === "local" ? _0x3f6833(_0x536540.storageRootKey || _0x2939f8 || _0x16eae9 || _0x303182).trim() : _0x3f6833(_0x536540.storageRootKey || "").trim(),
      libraryType: _0x536540.libraryType || "mixed",
      enabled: _0x536540.enabled !== false,
      deviceKey: _0x3f6833(_0x536540.deviceKey || "").trim(),
      _diskKey: _0x2939f8,
      stack: Array.isArray(_0x536540.stack) ? _0x536540.stack.slice(0) : undefined,
      createdAt: _0x13bb8e,
      updatedAt: _0x23d97c()
    };
  }
  function _0x71984a() {
    var _0x4e5ef0 = Object.create(null);
    return _0xf4c9d5().map(_0x426e9d).filter(function (_0x152795) {
      var _0x404acd = _0x450c1d(_0x152795);
      if (!_0x152795 || !_0x404acd || _0x4e5ef0[_0x404acd]) {
        return false;
      }
      _0x4e5ef0[_0x404acd] = true;
      return true;
    });
  }
  function _0x5e3908(_0x4c1e1a) {
    if (!_0x4c1e1a) {
      return null;
    }
    var _0x64bf81 = _0x3f6833(_0x4c1e1a.type || _0x4c1e1a.cloudType).trim();
    if (_0x426d68.indexOf(_0x64bf81) < 0) {
      return null;
    }
    var _0x3b6c06 = _0x142657(_0x4c1e1a.path || (_0x64bf81 === "dlna" ? "0" : "/"), _0x64bf81);
    if (!_0x3b6c06) {
      return null;
    }
    var _0x4c170e = _0x3f6833(_0x4c1e1a._diskKey || _0x4c1e1a.diskKey || "").trim();
    var _0x35fdd3 = _0x3f6833(_0x4c1e1a.sourceKey || _0x4c1e1a.deviceKey || _0x4c170e || _0x4c1e1a.key || _0x3b6c06 || _0x64bf81).trim();
    return {
      type: _0x64bf81,
      path: _0x3b6c06,
      label: _0x3f6833(_0x4c1e1a.label || _0x4c1e1a.sourceLabel || _0x195c30(_0x3b6c06) || _0x64bf81).trim() || _0x64bf81,
      sourceKey: _0x35fdd3,
      accountSourceKey: _0x64bf81 === "local" ? "" : _0x3f6833(_0x4c1e1a.accountSourceKey || _0x35fdd3).trim(),
      storageRootKey: _0x64bf81 === "local" ? _0x3f6833(_0x4c1e1a.storageRootKey || _0x4c170e || _0x35fdd3 || _0x3b6c06).trim() : _0x3f6833(_0x4c1e1a.storageRootKey || "").trim(),
      libraryType: _0x4c1e1a.libraryType || "mixed",
      enabled: _0x4c1e1a.enabled !== false,
      deviceKey: _0x3f6833(_0x4c1e1a.deviceKey || "").trim(),
      _diskKey: _0x4c170e,
      stack: Array.isArray(_0x4c1e1a.stack) ? _0x4c1e1a.stack.slice(0) : undefined,
      _autoRoot: true
    };
  }
  function _0x372670(_0x505d25) {
    var _0x28c098 = [];
    try {
      if (typeof _0x57f039.cbHomeGetLibraryAutoSources === "function") {
        var _0x598142 = _0x57f039.cbHomeGetLibraryAutoSources(_0x505d25 || {});
        if (Array.isArray(_0x598142)) {
          _0x28c098 = _0x28c098.concat(_0x598142);
        }
      }
    } catch (_0x49cabf) {
      console.warn("[PolarisLibrary] auto roots provider skipped:", _0x49cabf && _0x49cabf.message);
    }
    try {
      (Array.isArray(_0x505d25 && _0x505d25.cloudDrives) ? _0x505d25.cloudDrives : []).forEach(function (_0x4cf456, _0x49381e) {
        var _0x306545 = _0x4cf456 && (_0x4cf456.rootPath || _0x4cf456.path || _0x4cf456.mount || _0x4cf456.letter);
        if (!_0x306545) {
          return;
        }
        var _0x5baeab = _0x3f6833(_0x4cf456.rootPath || _0x4cf456.path || _0x4cf456.mount || _0x4cf456.letter || _0x4cf456.label || _0x49381e);
        _0x28c098.push({
          type: "local",
          path: _0x306545,
          label: _0x4cf456.name || _0x4cf456.label || _0x4cf456.volumeName || _0x4cf456.mount || _0x4cf456.letter || "Disk " + (_0x49381e + 1),
          sourceKey: _0x5baeab,
          storageRootKey: _0x5baeab,
          _diskKey: _0x5baeab,
          _autoRoot: true
        });
      });
    } catch (_0x4c23d1) {}
    return _0x28c098.map(_0x5e3908).filter(Boolean);
  }
  async function _0x57d462(_0x340c88) {
    var _0x4b531a = _0x426e9d(_0x340c88);
    if (!_0x4b531a) {
      return {
        ok: false,
        error: "invalid_root"
      };
    }
    var _0x244d98 = _0x71984a();
    var _0x558db5 = _0x450c1d(_0x4b531a);
    var _0x4bab55 = false;
    _0x244d98 = _0x244d98.map(function (_0x2180f8) {
      if (_0x450c1d(_0x2180f8) !== _0x558db5) {
        return _0x2180f8;
      }
      _0x4bab55 = true;
      return Object.assign({}, _0x2180f8, _0x4b531a, {
        createdAt: _0x2180f8.createdAt || _0x4b531a.createdAt,
        updatedAt: _0x23d97c(),
        enabled: true
      });
    });
    if (!_0x4bab55) {
      _0x244d98.push(_0x4b531a);
    }
    if (!_0x83e19a(_0x244d98)) {
      return {
        ok: false,
        error: "persist_failed"
      };
    }
    try {
      if (_0x246f0b && _0x246f0b._loaded) {
        var _0xd69ccd = _0x3291b2(_0x4b531a.type, _0x279a6c(_0x4b531a), _0x4b531a.label || _0x4b531a.type, _0x4b531a._diskKey || "");
        var _0x11edec = _0x366eec(_0xd69ccd, _0x4b531a.path, _0x4b531a.label, {
          libraryType: _0x4b531a.libraryType || "mixed",
          deviceKey: _0x4b531a.deviceKey || "",
          stack: _0x4b531a.stack,
          _diskKey: _0x4b531a._diskKey || "",
          accountSourceKey: _0x4b531a.accountSourceKey || "",
          storageRootKey: _0x4b531a.storageRootKey || ""
        });
        await _0x2601f3(_0x11edec);
      }
    } catch (_0x5a999b) {
      console.warn("[PolarisLibrary] media root saved without idb mirror:", _0x5a999b && _0x5a999b.message);
    }
    return {
      ok: true,
      root: _0x4b531a,
      replaced: _0x4bab55
    };
  }
  async function _0x94e751(_0x30df63) {
    var _0xbd0708 = _0x426e9d(_0x30df63);
    if (!_0xbd0708) {
      return {
        ok: false,
        error: "invalid_root"
      };
    }
    var _0x3b2b78 = _0x450c1d(_0xbd0708);
    var _0x4409f6 = _0x71984a();
    var _0x1e0011 = _0x4409f6.filter(function (_0xf9d3c1) {
      return _0x450c1d(_0xf9d3c1) !== _0x3b2b78;
    });
    if (!_0x83e19a(_0x1e0011)) {
      return {
        ok: false,
        error: "persist_failed"
      };
    }
    return {
      ok: true,
      removed: _0x4409f6.length - _0x1e0011.length
    };
  }
  function _0x4ee341(_0x5cc517) {
    var _0x4f28bb = _0x426e9d(_0x5cc517);
    if (!_0x4f28bb) {
      return false;
    }
    var _0x143ef2 = _0x450c1d(_0x4f28bb);
    return _0x71984a().some(function (_0x290c43) {
      return _0x450c1d(_0x290c43) === _0x143ef2;
    });
  }
  function _0x45143d(_0x130a30, _0x1ee6e0) {
    if (!_0x130a30 || !_0x1ee6e0 || !_0x1ee6e0.filter) {
      return true;
    }
    if (_0x1ee6e0.filter !== _0x130a30.cloudType) {
      return false;
    }
    if (_0x1ee6e0.filter === "local" && _0x1ee6e0.activeDisk) {
      return _0x130a30._diskKey === _0x1ee6e0.activeDisk;
    }
    return true;
  }
  function _0x4a32a8(_0x5d71a5, _0x1e070e, _0x1bbd3d, _0x3e8bf9, _0x5a12f9, _0x19dd2b) {
    if (!_0x1bbd3d || !_0x3e8bf9) {
      return;
    }
    if (_0x15b902(_0x3e8bf9, _0x1bbd3d.type) && (!_0x19dd2b || !_0x19dd2b._autoRoot)) {
      return;
    }
    var _0x4c077c = _0x366eec(_0x1bbd3d, _0x3e8bf9, _0x5a12f9, _0x19dd2b);
    var _0xb6e5ea = _0x4c077c.rootId + "::" + (_0x4c077c._diskKey || "");
    if (_0x1e070e[_0xb6e5ea]) {
      return;
    }
    _0x1e070e[_0xb6e5ea] = true;
    _0x5d71a5.push(_0x4c077c);
  }
  function _0x3291b2(_0xad5839, _0x4a5356, _0x499efe, _0x1a505f) {
    var _0x57ac18 = _0x1a505f || _0x4a5356 || _0xad5839;
    return _0x27f653(_0xad5839, _0x57ac18, _0x499efe || _0xad5839, {
      _diskKey: _0x1a505f || ""
    });
  }
  function _0x279a6c(_0x3fbe57) {
    if (!_0x3fbe57) {
      return "";
    }
    var _0x533b98 = _0x3f6833(_0x3fbe57.type || _0x3fbe57.cloudType).trim();
    if (_0x533b98 === "local") {
      return _0x3f6833(_0x3fbe57.storageRootKey || _0x3fbe57._diskKey || _0x3fbe57.diskKey || _0x3fbe57.sourceKey || _0x3fbe57.path || _0x533b98).trim();
    }
    return _0x3f6833(_0x3fbe57.accountSourceKey || _0x3fbe57.sourceKey || _0x3fbe57.deviceKey || _0x3fbe57.path || _0x533b98).trim();
  }
  function _0x1f8cc3(_0x555472) {
    var _0x26a999 = _0x5e3908(_0x555472);
    if (!_0x26a999 || _0x15b902(_0x26a999.path, _0x26a999.type)) {
      return null;
    }
    _0x26a999._selectedRoot = true;
    return _0x26a999;
  }
  function _0x10a820(_0x53b229) {
    if (!_0x53b229 || !Array.isArray(_0x53b229.selectedRoots) || !_0x53b229.selectedRoots.length) {
      return null;
    }
    var _0x526ac7 = Object.create(null);
    return _0x53b229.selectedRoots.map(_0x1f8cc3).filter(function (_0x20d431) {
      if (!_0x20d431) {
        return false;
      }
      if (!_0x45143d({
        cloudType: _0x20d431.type,
        _diskKey: _0x20d431._diskKey || _0x20d431.diskKey || ""
      }, _0x53b229)) {
        return false;
      }
      var _0x510702 = _0x450c1d(_0x20d431);
      if (!_0x510702 || _0x526ac7[_0x510702]) {
        return false;
      }
      _0x526ac7[_0x510702] = true;
      return true;
    });
  }
  function _0x36fcad(_0x36c6e4, _0x164f7d, _0x34c7a9, _0x563baa) {
    if (!_0x34c7a9 || !_0x34c7a9.type || !_0x34c7a9.path) {
      return;
    }
    var _0xd44b04 = _0x3291b2(_0x34c7a9.type, _0x279a6c(_0x34c7a9), _0x34c7a9.label || _0x34c7a9.type, _0x34c7a9._diskKey || _0x34c7a9.diskKey || "");
    _0x4a32a8(_0x36c6e4, _0x164f7d, _0xd44b04, _0x34c7a9.path, _0x34c7a9.label || _0xd44b04.label, {
      libraryType: _0x34c7a9.libraryType || "mixed",
      deviceKey: _0x34c7a9.deviceKey || "",
      stack: Array.isArray(_0x34c7a9.stack) ? _0x34c7a9.stack.slice(0) : undefined,
      _diskKey: _0x34c7a9._diskKey || _0x34c7a9.diskKey || "",
      accountSourceKey: _0x34c7a9.accountSourceKey || "",
      storageRootKey: _0x34c7a9.storageRootKey || "",
      explicitRoot: !!_0x563baa,
      selectedRoot: !!_0x563baa
    });
  }
  function _0x981a25(_0x299096) {
    var _0x5d7635 = [];
    var _0xd7ffde = Object.create(null);
    (_0x299096 || []).forEach(function (_0x34c92c) {
      _0x36fcad(_0x5d7635, _0xd7ffde, _0x34c92c, true);
    });
    return _0x5d7635;
  }
  function _0x435ac4(_0x3cba2b, _0x9ea62b) {
    var _0x1b57ff = _0x142657(_0x3cba2b, _0x9ea62b);
    if (_0x9ea62b === "local") {
      return _0x1b57ff.replace(/\\/g, "/").replace(/\/+$/, "").toLowerCase();
    }
    if (_0x9ea62b !== "dlna") {
      var _0x1754ff = _0x1b57ff.replace(/\/+$/, "");
      return _0x1754ff || (_0x1b57ff.charAt(0) === "/" ? "/" : _0x1754ff);
    }
    return _0x1b57ff;
  }
  function _0x455fe9(_0x38a8dc, _0x23b298, _0x543659) {
    var _0x256e36 = _0x435ac4(_0x38a8dc, _0x543659);
    var _0x4113e0 = _0x435ac4(_0x23b298, _0x543659);
    if (!_0x256e36 || !_0x4113e0) {
      return false;
    }
    if (_0x256e36 === _0x4113e0) {
      return true;
    }
    if (_0x543659 === "dlna") {
      return false;
    }
    if (_0x4113e0 === "/") {
      return _0x256e36.charAt(0) === "/";
    }
    return _0x256e36.indexOf(_0x4113e0 + "/") === 0;
  }
  function _0x4dc31d(_0x3687d8, _0x4717fc, _0x38ed8b) {
    if (_0x455fe9(_0x3687d8, _0x4717fc, _0x38ed8b)) {
      return true;
    }
    return _0x38ed8b !== "dlna" && _0x15b902(_0x4717fc, _0x38ed8b) && !!_0x3f6833(_0x3687d8).trim();
  }
  function _0x256d0c(_0x216cba, _0x19a0f2) {
    _0x216cba = _0x216cba || {};
    var _0x4f2193 = _0x3f6833(_0x19a0f2 || _0x216cba.cloudType || _0x216cba.type).trim();
    if (_0x4f2193 === "local") {
      return _0x3f6833(_0x216cba.storageRootKey || _0x216cba._diskKey || _0x216cba.diskKey || _0x216cba.sourceKey || "").trim();
    } else {
      return _0x3f6833(_0x216cba.accountSourceKey || _0x216cba.sourceKey || _0x216cba.deviceKey || "").trim();
    }
  }
  function _0x526960(_0x5cd340) {
    var _0x2546cd = _0x3f6833(_0x5cd340).trim().toLowerCase();
    return !!_0x2546cd && _0x2546cd !== "local";
  }
  function _0x58df48(_0x1a5511, _0x8abe76) {
    if (!_0x1a5511 || !_0x8abe76) {
      return false;
    }
    if (_0x1a5511.cloudType !== _0x8abe76.cloudType) {
      return false;
    }
    var _0x408d05 = _0x3f6833(_0x1a5511.sourceId).trim();
    var _0xe2ae7f = _0x3f6833(_0x8abe76.sourceId).trim();
    if (_0x408d05 && _0xe2ae7f && _0x408d05 !== _0xe2ae7f) {
      return false;
    }
    var _0x2f6c99 = !!_0x408d05 && !!_0xe2ae7f && _0x408d05 === _0xe2ae7f;
    var _0x2423f1 = _0x256d0c(_0x1a5511, _0x1a5511.cloudType);
    var _0x58cb61 = _0x256d0c(_0x8abe76, _0x8abe76.cloudType);
    if (_0x2423f1 && _0x58cb61 && _0x2423f1 !== _0x58cb61) {
      return false;
    }
    var _0x439ce9 = !!_0x2423f1 && !!_0x58cb61 && _0x2423f1 === _0x58cb61;
    if (_0x526960(_0x1a5511.cloudType) && !_0x2f6c99 && !_0x439ce9) {
      return false;
    }
    if (_0x8abe76._diskKey && _0x1a5511._diskKey && _0x8abe76._diskKey !== _0x1a5511._diskKey) {
      return false;
    }
    if (_0x8abe76.deviceKey && _0x1a5511.deviceKey && _0x8abe76.deviceKey !== _0x1a5511.deviceKey) {
      return false;
    }
    if (_0x1a5511.cloudType === "dlna") {
      return !!_0x1a5511.rootId && !!_0x8abe76.rootId && _0x1a5511.rootId === _0x8abe76.rootId || _0x455fe9(_0x1a5511.path, _0x8abe76.path, _0x8abe76.cloudType) || _0x455fe9(_0x1a5511.parentPath, _0x8abe76.path, _0x8abe76.cloudType);
    }
    return _0x455fe9(_0x1a5511.path, _0x8abe76.path, _0x8abe76.cloudType) || _0x455fe9(_0x1a5511.parentPath, _0x8abe76.path, _0x8abe76.cloudType);
  }
  function _0x393e38(_0x20c152, _0x13df6e) {
    if (!_0x13df6e) {
      return true;
    }
    var _0x135c31 = typeof _0x13df6e.size === "number" ? _0x13df6e.size : 0;
    if (!_0x135c31) {
      return true;
    }
    if (!_0x20c152) {
      return false;
    }
    var _0x49a3de = _0x20c152.cloudType;
    var _0x140013 = _0x13df6e.values();
    var _0x117e30 = _0x140013.next();
    while (!_0x117e30.done) {
      var _0x4fd117 = _0x117e30.value;
      if (_0x4fd117) {
        if (_0x455fe9(_0x20c152.parentPath, _0x4fd117, _0x49a3de)) {
          return true;
        }
        if (_0x455fe9(_0x20c152.path, _0x4fd117, _0x49a3de)) {
          return true;
        }
      }
      _0x117e30 = _0x140013.next();
    }
    return false;
  }
  function _0x4f5d19(_0x1e4181) {
    if (!_0x1e4181) {
      return [];
    }
    try {
      if (Array.isArray(_0x1e4181)) {
        return _0x1e4181.map(_0x3f6833).filter(Boolean);
      }
      if (typeof _0x1e4181.size === "number" && _0x1e4181.size > 0 && typeof _0x1e4181.values === "function") {
        return Array.from(_0x1e4181.values()).map(_0x3f6833).filter(Boolean);
      }
    } catch (_0x58ee3b) {}
    return [];
  }
  function _0x48d02f(_0x3fe290, _0x4d6c7c, _0xcf1030) {
    if (!_0xcf1030 || !_0xcf1030.length) {
      return true;
    }
    if (!_0x3fe290 || !_0x4d6c7c) {
      return false;
    }
    for (var _0x46459f = 0; _0x46459f < _0xcf1030.length; _0x46459f++) {
      var _0x28d653 = _0xcf1030[_0x46459f];
      if (!_0x28d653) {
        continue;
      }
      if (_0x4dc31d(_0x3fe290, _0x28d653, _0x4d6c7c.cloudType)) {
        return true;
      }
      if (_0x4dc31d(_0x28d653, _0x3fe290, _0x4d6c7c.cloudType)) {
        return true;
      }
    }
    return false;
  }
  function _0x57f110(_0x4564de, _0xf1a4e) {
    var _0x2a5e9 = _0x4f5d19(_0xf1a4e && _0xf1a4e.selectedFolderPaths);
    if (!_0x2a5e9.length) {
      return null;
    }
    if (!Array.isArray(_0x4564de) || !_0x4564de.length) {
      return [];
    }
    var _0x3e22ef = [];
    var _0x2f61b2 = Object.create(null);
    _0x2a5e9.forEach(function (_0x4cd068) {
      for (var _0x2bddf4 = 0; _0x2bddf4 < _0x4564de.length; _0x2bddf4++) {
        var _0xeda26f = _0x4564de[_0x2bddf4];
        if (!_0xeda26f || !_0xeda26f.path || !_0x45143d(_0xeda26f, _0xf1a4e)) {
          continue;
        }
        if (!_0x48d02f(_0x4cd068, _0xeda26f, [_0xeda26f.path])) {
          continue;
        }
        var _0x4dbcc1 = _0x142657(_0x4cd068, _0xeda26f.cloudType);
        var _0x391895 = Object.assign({}, _0xeda26f, {
          path: _0x4dbcc1,
          rootId: _0xeda26f.sourceId + "::" + _0x4dbcc1,
          explicitRoot: true,
          selectedRoot: true,
          selectedFolderRoot: true
        });
        var _0x10f09e = _0x391895.rootId + "::" + (_0x391895._diskKey || "");
        if (!_0x2f61b2[_0x10f09e]) {
          _0x2f61b2[_0x10f09e] = true;
          _0x3e22ef.push(_0x391895);
        }
        break;
      }
    });
    return _0x3e22ef;
  }
  function _0x4d752c(_0x116c4a) {
    var _0xbcb933 = [];
    var _0x1e58b8 = Object.create(null);
    _0x116c4a = _0x116c4a || {};
    var _0x5a3a87 = _0x10a820(_0x116c4a);
    if (_0x5a3a87) {
      return _0x981a25(_0x5a3a87);
    }
    _0x372670(_0x116c4a).forEach(function (_0x6e039c) {
      if (!_0x6e039c || _0x6e039c.enabled === false || !_0x6e039c.type || !_0x6e039c.path) {
        return;
      }
      var _0x564d13 = _0x3291b2(_0x6e039c.type, _0x279a6c(_0x6e039c), _0x6e039c.label || _0x6e039c.type, _0x6e039c._diskKey || _0x6e039c.diskKey || "");
      _0x4a32a8(_0xbcb933, _0x1e58b8, _0x564d13, _0x6e039c.path, _0x6e039c.label || _0x564d13.label, {
        libraryType: _0x6e039c.libraryType || "mixed",
        deviceKey: _0x6e039c.deviceKey || "",
        stack: Array.isArray(_0x6e039c.stack) ? _0x6e039c.stack.slice(0) : undefined,
        _diskKey: _0x6e039c._diskKey || _0x6e039c.diskKey || "",
        accountSourceKey: _0x6e039c.accountSourceKey || "",
        storageRootKey: _0x6e039c.storageRootKey || "",
        _autoRoot: true
      });
    });
    _0x71984a().forEach(function (_0x3c2838) {
      if (!_0x3c2838 || _0x3c2838.enabled === false || !_0x3c2838.type || !_0x3c2838.path) {
        return;
      }
      var _0xf8da9 = _0x3291b2(_0x3c2838.type, _0x279a6c(_0x3c2838), _0x3c2838.label || _0x3c2838.type, _0x3c2838._diskKey || _0x3c2838.diskKey || "");
      _0x4a32a8(_0xbcb933, _0x1e58b8, _0xf8da9, _0x3c2838.path, _0x3c2838.label || _0xf8da9.label, {
        libraryType: _0x3c2838.libraryType || "mixed",
        explicitRoot: true,
        _diskKey: _0x3c2838._diskKey || _0x3c2838.diskKey || "",
        accountSourceKey: _0x3c2838.accountSourceKey || "",
        storageRootKey: _0x3c2838.storageRootKey || ""
      });
    });
    try {
      var _0x2a9218 = typeof _0x57f039.cbHomeGetFolderFavorites === "function" ? _0x57f039.cbHomeGetFolderFavorites() : [];
      (Array.isArray(_0x2a9218) ? _0x2a9218 : []).forEach(function (_0x4c47d8) {
        if (!_0x4c47d8 || !_0x4c47d8.cloudType || !_0x4c47d8.path) {
          return;
        }
        var _0x412ccc = _0x3291b2(_0x4c47d8.cloudType, _0x279a6c(_0x4c47d8), "favorite", _0x4c47d8._diskKey || _0x4c47d8.diskKey || "");
        _0x4a32a8(_0xbcb933, _0x1e58b8, _0x412ccc, _0x4c47d8.path, "Favorite Folder", {
          deviceKey: _0x4c47d8.deviceKey || "",
          stack: Array.isArray(_0x4c47d8.stack) ? _0x4c47d8.stack.slice(0) : undefined,
          _diskKey: _0x4c47d8._diskKey || _0x4c47d8.diskKey || "",
          accountSourceKey: _0x4c47d8.accountSourceKey || "",
          storageRootKey: _0x4c47d8.storageRootKey || ""
        });
      });
    } catch (_0x2c9e95) {}
    var _0x55fbde = _0xbcb933.some(function (_0x2bcd79) {
      return _0x45143d(_0x2bcd79, _0x116c4a);
    });
    if (!_0x55fbde) {
      try {
        var _0x1fb0c9 = typeof _0x57f039.cbHomeGetLastLocations === "function" ? _0x57f039.cbHomeGetLastLocations() : {};
        Object.keys(_0x1fb0c9 || {}).map(function (_0xec4f29) {
          return _0x1fb0c9[_0xec4f29];
        }).filter(Boolean).sort(function (_0x52041e, _0x581d19) {
          return Number(_0x581d19.updatedAt || 0) - Number(_0x52041e.updatedAt || 0);
        }).slice(0, 12).forEach(function (_0x55aea8) {
          if (!_0x55aea8 || !_0x55aea8.cloudType || !_0x55aea8.path) {
            return;
          }
          var _0x3520a6 = _0x3291b2(_0x55aea8.cloudType, _0x279a6c(_0x55aea8), "recent", _0x55aea8._diskKey || _0x55aea8.diskKey || "");
          _0x4a32a8(_0xbcb933, _0x1e58b8, _0x3520a6, _0x55aea8.path, "Recent Folder", {
            deviceKey: _0x55aea8.deviceKey || "",
            stack: Array.isArray(_0x55aea8.stack) ? _0x55aea8.stack.slice(0) : undefined,
            _diskKey: _0x55aea8._diskKey || _0x55aea8.diskKey || "",
            accountSourceKey: _0x55aea8.accountSourceKey || "",
            storageRootKey: _0x55aea8.storageRootKey || ""
          });
        });
      } catch (_0x4ccc64) {}
    }
    if (!_0x55fbde) {
      try {
        var _0xee9a96 = _0x3f6833(_0x57f039.cbCurrentType || "").trim();
        var _0x28b799 = _0x3f6833(_0x57f039.cbCurrentPath || "").trim();
        if (_0x426d68.indexOf(_0xee9a96) >= 0 && _0x28b799) {
          var _0x57ba58 = "";
          var _0x258a2c = "";
          if (_0xee9a96 === "local") {
            var _0x3573e5 = _0x28b799.match(/^[A-Za-z]:[\\\/]?/);
            _0x258a2c = _0x3573e5 ? _0x3573e5[0].replace(/[\\\/]?$/, "\\") : _0x28b799;
          } else {
            try {
              if (typeof _0x57f039.cbGetCloudSourceKey === "function") {
                _0x57ba58 = _0x3f6833(_0x57f039.cbGetCloudSourceKey(_0xee9a96)).trim();
              }
            } catch (_0x601f40) {}
            if (!_0x57ba58) {
              _0x57ba58 = _0x28b799;
            }
          }
          var _0x57c9d0 = _0xee9a96 === "local" ? _0x258a2c : _0x57ba58;
          var _0x2784f8 = _0x3291b2(_0xee9a96, _0x57c9d0, "current", _0x258a2c);
          _0x4a32a8(_0xbcb933, _0x1e58b8, _0x2784f8, _0x28b799, "Current Folder", {
            _diskKey: _0x258a2c,
            accountSourceKey: _0x57ba58,
            storageRootKey: _0x258a2c
          });
        }
      } catch (_0x3f0be2) {}
    }
    var _0x40489b = _0xbcb933.filter(function (_0x4b58b2) {
      return _0x45143d(_0x4b58b2, _0x116c4a);
    });
    _0x40489b = _0x40489b.filter(function (_0x3764f0) {
      return !_0x51f537(_0x3764f0.path, _0x3764f0.cloudType);
    });
    return _0x57f110(_0x40489b, _0x116c4a) || _0x40489b;
  }
  function _0x2f9a67(_0x24c44e) {
    if (!_0x24c44e || !!_0x24c44e.isDir || !_0x169e7c.test(_0x24c44e.name || _0x24c44e.path || _0x24c44e.url || "")) {
      return false;
    }
    return _0x1f6b78(_0x24c44e);
  }
  function _0x253409(_0x4be36d) {
    return !!_0x4be36d && !_0x4be36d.isDir && !!_0x3c35dd.test(_0x4be36d.name || _0x4be36d.path || "");
  }
  function _0xf6bfbe(_0x43f894) {
    return !!_0x43f894 && !_0x43f894.isDir && !!/\.(nfo|xml)$/i.test(_0x43f894.name || _0x43f894.path || "");
  }
  function _0xff1ee3(_0x1f870c) {
    return _0x4d5c6a(_0x195c30(_0x1f870c).replace(/\.[^.]+$/, "")).replace(/\b(2160p|1080p|720p|480p|bluray|bdrip|webrip|web-dl|hdr|dv|x264|x265|h264|h265)\b/g, "").replace(/[._\-\s]+/g, " ").trim();
  }
  function _0x204e09(_0x75190d, _0x54fe47, _0x19ce15) {
    var _0x206972 = {
      artworks: [],
      nfos: []
    };
    (_0x75190d || []).forEach(function (_0x31b570) {
      if (!_0x31b570 || _0x31b570.isDir) {
        return;
      }
      var _0x52809f = _0x3f6833(_0x31b570.name || _0x195c30(_0x31b570.path || ""));
      var _0x581763 = _0xf75d27(_0x54fe47, _0x31b570, _0x19ce15);
      if (!_0x52809f || !_0x581763) {
        return;
      }
      if (_0x253409(_0x31b570)) {
        _0x206972.artworks.push({
          name: _0x52809f,
          path: _0x581763,
          stem: _0xff1ee3(_0x52809f),
          lower: _0x4d5c6a(_0x52809f)
        });
      } else if (_0xf6bfbe(_0x31b570)) {
        _0x206972.nfos.push({
          name: _0x52809f,
          path: _0x581763,
          stem: _0xff1ee3(_0x52809f),
          lower: _0x4d5c6a(_0x52809f),
          size: Number(_0x31b570.size || _0x31b570.sizeBytes || 0),
          modified: _0x31b570.modified ?? _0x31b570.mtime ?? "",
          etag: _0x3f6833(_0x31b570.etag || _0x31b570.eTag || "")
        });
      }
    });
    return _0x206972;
  }
  function _0xf01e68(_0x3639a8, _0x5d6faf, _0x56771d) {
    var _0x1d9dd7 = _0xff1ee3(_0x3639a8);
    var _0x28fa11 = null;
    var _0x475bdb = 0;
    (_0x5d6faf && _0x5d6faf.artworks || []).forEach(function (_0x5c4bb0) {
      var _0x5277b1 = 0;
      if (_0x5c4bb0.stem && _0x5c4bb0.stem === _0x1d9dd7) {
        _0x5277b1 += 80;
      }
      if (_0x5c4bb0.stem && _0x1d9dd7 && (_0x5c4bb0.stem.indexOf(_0x1d9dd7) >= 0 || _0x1d9dd7.indexOf(_0x5c4bb0.stem) >= 0)) {
        _0x5277b1 += 25;
      }
      if (_0x56771d === "poster" && /(poster|folder|cover|front)/i.test(_0x5c4bb0.lower)) {
        _0x5277b1 += 45;
      }
      if (_0x56771d === "backdrop" && /(fanart|backdrop|landscape|background)/i.test(_0x5c4bb0.lower)) {
        _0x5277b1 += 45;
      }
      if (!/(sample|thumb|sprite|logo|clearart)/i.test(_0x5c4bb0.lower)) {
        _0x5277b1 += 5;
      }
      if (_0x5277b1 > _0x475bdb) {
        _0x28fa11 = _0x5c4bb0;
        _0x475bdb = _0x5277b1;
      }
    });
    if (_0x475bdb >= 30) {
      return _0x28fa11;
    } else {
      return null;
    }
  }
  function _0x4c226c(_0x1b824f, _0xc1d0ba) {
    return !!_0x1b824f && !!_0x1b824f.stem && !!_0xc1d0ba && _0x1b824f.stem === _0xc1d0ba;
  }
  function _0x146a14(_0x3f766f, _0x51aa30) {
    var _0x4d0036 = _0xff1ee3(_0x3f766f);
    return (_0x51aa30 && _0x51aa30.nfos || []).filter(function (_0x30e642) {
      return _0x4c226c(_0x30e642, _0x4d0036);
    }).slice().sort(function (_0x544e82, _0x4a3a9e) {
      var _0x3b0671 = _0x4d5c6a(_0x544e82 && _0x544e82.path || "");
      var _0x16627f = _0x4d5c6a(_0x4a3a9e && _0x4a3a9e.path || "");
      if (_0x3b0671 < _0x16627f) {
        return -1;
      } else if (_0x3b0671 > _0x16627f) {
        return 1;
      } else {
        return 0;
      }
    });
  }
  function _0x1d1f6f(_0xe9c6a8) {
    if (_0xe9c6a8 == null || _0xe9c6a8 === "") {
      return "";
    }
    var _0x405da3 = Number(_0xe9c6a8);
    if (Number.isFinite(_0x405da3)) {
      return String(Math.floor(_0x405da3));
    }
    var _0x1b6bea = Date.parse(String(_0xe9c6a8));
    if (Number.isFinite(_0x1b6bea)) {
      return String(_0x1b6bea);
    } else {
      return _0x3f6833(_0xe9c6a8);
    }
  }
  function _0x364a25(_0x32df20, _0x251702) {
    return [_0x142657(_0x32df20 && _0x32df20.path || "", _0x251702), String(Math.max(0, Number(_0x32df20 && _0x32df20.size || 0))), _0x3f6833(_0x32df20 && _0x32df20.etag || ""), _0x1d1f6f(_0x32df20 && _0x32df20.modified)].join("");
  }
  function _0x158694(_0x180b6e, _0x2b5b3f) {
    var _0x2c094c = Object.create(null);
    var _0x5baeb0 = [];
    (_0x180b6e || []).forEach(function (_0x355524) {
      var _0x38a942 = _0x142657(_0x355524 && _0x355524.path || "", _0x2b5b3f);
      if (!_0x38a942 || _0x2c094c[_0x38a942]) {
        return;
      }
      _0x2c094c[_0x38a942] = true;
      _0x5baeb0.push(_0x364a25(_0x355524, _0x2b5b3f));
    });
    if (!_0x5baeb0.length) {
      return "";
    }
    _0x5baeb0.sort();
    return "nfo1:" + _0x42ac8f(_0x5baeb0.join(""));
  }
  function _0x8e0faf(_0x5b9aef, _0x1e2f03) {
    if (_0x1e2f03 && (_0x1e2f03.season != null || _0x1e2f03.episode != null)) {
      return true;
    }
    return /(?:^|[^a-z0-9])s\d{1,2}e\d{1,4}(?:[^a-z0-9]|$)/i.test(String(_0x5b9aef || "")) || /第\s*\d{1,4}\s*[集话話回]/.test(String(_0x5b9aef || "")) || /(?:^|[\\/])(?:season[ ._-]*\d{1,2}|s\d{1,2})(?:[\\/]|$)/i.test(String(_0x5b9aef || "")) || /^(?:0*\d{1,3}|e(?:p(?:isode)?)?[ ._-]*0*\d{1,4})$/i.test(_0xff1ee3(_0x5b9aef));
  }
  function _0x1677bc(_0xd42914, _0x377001, _0x4d769e, _0x83b0fb, _0x838b6d) {
    var _0x360e39 = _0x8e0faf(_0xd42914, _0x377001);
    var _0x5d3de7 = _0xff1ee3(_0xd42914);
    var _0x1f461e = [];
    var _0x4f283b = Object.create(null);
    function _0x294cc7(_0x24ed41) {
      var _0x53e5bb = _0x142657(_0x24ed41 && _0x24ed41.path || "", _0x838b6d);
      if (!_0x53e5bb || _0x4f283b[_0x53e5bb]) {
        return;
      }
      _0x4f283b[_0x53e5bb] = true;
      _0x1f461e.push(_0x24ed41);
    }
    (_0x4d769e && _0x4d769e.nfos || []).forEach(function (_0x65f3d5) {
      var _0x20881a = _0x360e39 ? _0x65f3d5.lower === "tvshow.nfo" || _0x65f3d5.lower === "season.nfo" : _0x65f3d5.lower === "movie.nfo";
      if (_0x20881a || _0x4c226c(_0x65f3d5, _0x5d3de7)) {
        _0x294cc7(_0x65f3d5);
      }
    });
    var _0x454bff = _0x158694(_0x1f461e, _0x838b6d);
    var _0x57b5a8 = _0x360e39 ? _0x3f6833(_0x83b0fb) : "";
    if (!_0x454bff && !_0x57b5a8) {
      return "";
    }
    return "nfoctx1:" + _0x42ac8f([_0x57b5a8, _0x454bff].join("|"));
  }
  function _0x25ed24(_0x31829f, _0x2bf7a7, _0x34d7b1) {
    var _0x3af577 = (_0x31829f && _0x31829f.nfos || []).filter(function (_0x1a1750) {
      return _0x1a1750.lower === "tvshow.nfo" || _0x1a1750.lower === "season.nfo" || _0x1a1750.lower === "movie.nfo";
    });
    var _0x11fe34 = _0x158694(_0x3af577, _0x34d7b1);
    var _0xce4e = _0x3f6833(_0x2bf7a7);
    if (!_0x11fe34 && !_0xce4e) {
      return "";
    }
    return "nfodir1:" + _0x42ac8f([_0xce4e, _0x11fe34].join("|"));
  }
  function _0x65da84(_0x513fdb, _0xf0ec37, _0x299400) {
    if (!/(?:^|[\\/])(?:season[ ._-]*\d{1,2}|s\d{1,2}|第\s*\d{1,2}\s*季)$/i.test(String(_0xf0ec37 || ""))) {
      return "";
    }
    var _0x37a88f = (_0x513fdb && _0x513fdb.nfos || []).filter(function (_0x10c834) {
      return _0x10c834.lower === "tvshow.nfo";
    });
    return _0x158694(_0x37a88f, _0x299400);
  }
  function _0xb2ff7e(_0xff0978) {
    var _0x5d52b6 = _0x4d5c6a(_0xff0978);
    return !_0x5d52b6 || _0x5d52b6 === "$recycle.bin" || _0x5d52b6 === "system volume information" || _0x5d52b6 === "windows" || _0x5d52b6 === "program files" || _0x5d52b6 === "program files (x86)" || _0x5d52b6 === "programdata" || _0x5d52b6 === "perflogs" || _0x5d52b6 === "recovery" || _0x5d52b6 === "config.msi" || _0x5d52b6 === "msocache" || _0x5d52b6 === "symcache" || _0x5d52b6 === "intel" || _0x5d52b6 === "drivers" || _0x5d52b6 === "appdata" || _0x5d52b6 === "node_modules" || _0x5d52b6 === ".git" || _0x5d52b6 === ".cache" || _0x5d52b6 === ".snapshot" || _0x5d52b6 === "@eadir" || _0x5d52b6 === "__macosx" || _0x5d52b6 === "lost+found" || _0x5d52b6 === "$windows.~bt" || _0x5d52b6 === "$windows.~ws" || _0x5d52b6 === "tmp" || _0x5d52b6 === "temp" || _0x5d52b6 === "logs" || _0x5d52b6 === "cache" || _0x5d52b6 === "thumbs" || _0x5d52b6 === "thumbnail" || _0x5d52b6 === "thumbnails";
  }
  function _0x30643e(_0x2299d8, _0x52cf5d) {
    var _0x3a7eec = 0;
    var _0x2a6f5e = _0x195c30(_0x2299d8);
    var _0x11314b = _0x4d5c6a(_0x2a6f5e);
    if (_0xb2ff7e(_0x2a6f5e)) {
      return -100;
    }
    if (_0x3568fb.test(String(_0x2a6f5e).trim())) {
      _0x3a7eec -= 25;
    }
    if (/movie|movies|film|films|video|videos|tv|show|shows|season|anime|animation|uhd|bluray|bdmv|remux|2160p|1080p|\u7535\u5f71|\u5f71\u7247|\u5f71\u89c6|\u5267\u96c6|\u7535\u89c6\u5267|\u52a8\u6f2b|\u756a\u5267|\u7eaa\u5f55\u7247/i.test(_0x2a6f5e)) {
      _0x3a7eec += 35;
    }
    if (/season\s*\d+|s\d{1,2}|\u7b2c\s*\d+\s*\u5b63/i.test(_0x2a6f5e)) {
      _0x3a7eec += 30;
    }
    if (/\b(19|20)\d{2}\b|\{tmdb-\d+\}|\{imdb-tt\d+\}|tt\d{7,}/i.test(_0x2a6f5e)) {
      _0x3a7eec += 35;
    }
    if (/sample|trailer|extras|\u82b1\u7d6e|\u9884\u544a/i.test(_0x2a6f5e)) {
      _0x3a7eec -= 20;
    }
    var _0x4280bb = 0;
    var _0x4f4dd6 = 0;
    var _0x5e7efe = 0;
    var _0xc97a6d = 0;
    var _0x11f10c = 0;
    var _0x1b3b23 = 0;
    (_0x52cf5d || []).forEach(function (_0x2a5913) {
      var _0x320df4 = _0x4d5c6a(_0x2a5913 && (_0x2a5913.name || _0x2a5913.path || ""));
      if (!_0x320df4) {
        return;
      }
      if (_0x2a5913.isDir) {
        if (/season\s*\d+|s\d{1,2}|\u7b2c\s*\d+\s*\u5b63/i.test(_0x320df4)) {
          _0x3a7eec += 8;
        }
        return;
      }
      if (_0x169e7c.test(_0x320df4)) {
        _0x4280bb++;
        if (Number(_0x2a5913.size || 0) > 314572800) {
          _0x4f4dd6++;
        }
        if (/s\d{1,2}e\d{1,3}|\u7b2c\s*\d+\s*\u96c6|e\d{1,3}/i.test(_0x320df4)) {
          _0x3a7eec += 10;
        }
        return;
      }
      if (/\.nfo$|\.xml$/i.test(_0x320df4)) {
        _0x5e7efe++;
      } else if (/(poster|fanart|folder|cover|landscape)\.(jpg|jpeg|png|webp)$/i.test(_0x320df4)) {
        _0xc97a6d++;
      } else if (/\.(pdf|docx?|xlsx?|pptx?|txt)$/i.test(_0x320df4)) {
        _0x11f10c++;
      } else if (/\.(zip|rar|7z|tar|gz|exe|msi|apk|ipa)$/i.test(_0x320df4)) {
        _0x1b3b23++;
      }
    });
    if (_0x4280bb) {
      _0x3a7eec += 40 + Math.min(_0x4280bb, 8) * 4;
    }
    if (_0x4f4dd6) {
      _0x3a7eec += 30;
    }
    if (_0x5e7efe) {
      _0x3a7eec += 40;
    }
    if (_0xc97a6d) {
      _0x3a7eec += 25;
    }
    if (!_0x4280bb && _0x11f10c > 8) {
      _0x3a7eec -= 40;
    }
    if (!_0x4280bb && _0x1b3b23 > 5) {
      _0x3a7eec -= 35;
    }
    if (!_0x4280bb && (_0x52cf5d || []).length > 80) {
      _0x3a7eec -= 20;
    }
    return _0x3a7eec;
  }
  async function _0x19cf03(_0x2aab92, _0x340fc2, _0x2a2a3d, _0xc0efda) {
    if (_0x2aab92.cloudType === "local" && _0x57f039.ipcRenderer && typeof _0x57f039.ipcRenderer.invoke === "function") {
      var _0x32d1ea = await _0x57f039.ipcRenderer.invoke("local-list-dir", _0x340fc2);
      if (!_0x32d1ea || !_0x32d1ea.success || !Array.isArray(_0x32d1ea.items)) {
        throw new Error(_0x32d1ea && _0x32d1ea.error || "local-list-dir failed");
      }
      if (_0x32d1ea.complete === false || Number(_0x32d1ea.skippedCount || 0) > 0) {
        var _0x5eb538 = new Error(_0x32d1ea.error || "local directory listing incomplete");
        _0x5eb538.code = "partial_listing";
        _0x5eb538.retryable = true;
        throw _0x5eb538;
      }
      return _0x32d1ea.items;
    }
    if (typeof _0x57f039.cbHomeListCloudDirectory === "function") {
      var _0x17769e = _0x3f6833(_0x2aab92.accountSourceKey || _0x2aab92.sourceKey || "").trim();
      var _0x15aeae = /^(?:cd2|openlist|webdav|smb|sftp):[0-9a-f]{8}$/i.test(_0x17769e) ? _0x17769e : "";
      var _0x1d9103 = await _0x57f039.cbHomeListCloudDirectory(_0x2aab92.cloudType, _0x340fc2, {
        ensureReady: !!_0x2a2a3d,
        forceConnect: !!_0x2a2a3d,
        libraryScan: true,
        preferRust: true,
        cloudListTimeoutMs: _0xc0efda && _0xc0efda.directoryTimeoutMs,
        sourceKey: _0x15aeae,
        deviceKey: _0x2aab92.deviceKey || "",
        stack: _0x2aab92.stack
      });
      if (!Array.isArray(_0x1d9103)) {
        throw new Error("directory list adapter returned a non-array result");
      }
      if (_0x1d9103._listingComplete === false || Number(_0x1d9103._skippedCount || 0) > 0) {
        var _0x4c012e = new Error("directory listing incomplete");
        _0x4c012e.code = "partial_listing";
        _0x4c012e.retryable = true;
        throw _0x4c012e;
      }
      return _0x1d9103;
    }
    var _0x1f248a = new Error("directory list adapter unavailable");
    _0x1f248a.code = "transport_unavailable";
    _0x1f248a.retryable = false;
    throw _0x1f248a;
  }
  function _0x4f1693(_0x2223fa, _0x30b151) {
    return _0x2223fa.sourceId + "::" + _0x142657(_0x30b151, _0x2223fa.cloudType);
  }
  function _0x453427(_0x5807cf, _0x4b9f22) {
    return _0x5807cf.sourceId + "::dir::" + _0x142657(_0x4b9f22, _0x5807cf.cloudType);
  }
  function _0x5981e8(_0x4c651c) {
    if (!_0x4c651c) {
      return "";
    }
    var _0x460023 = [_0x142657(_0x4c651c.path || "", _0x4c651c.cloudType), _0x3f6833(_0x4c651c.name || ""), _0x3f6833(_0x4c651c.ext || "")];
    if (!_0x4c651c.nfoSignature) {
      return "v3:" + _0x42ac8f(_0x460023.join("|"));
    }
    _0x460023.push(_0x3f6833(_0x4c651c.nfoSignature));
    return "v4:" + _0x42ac8f(_0x460023.join("|"));
  }
  function _0x5b0735(_0x17313a, _0x164b25, _0x5d61e2) {
    var _0x2ac9a8 = false;
    var _0x32e77b = (_0x17313a || []).map(function (_0x776f88) {
      var _0x49b2fb = _0xf75d27(_0x164b25, _0x776f88, _0x5d61e2) || _0x3f6833(_0x776f88 && _0x776f88.name);
      var _0x21afd4 = [_0x776f88 && _0x776f88.isDir ? "d" : "f", _0x142657(_0x49b2fb || "", _0x5d61e2), _0x3f6833(_0x776f88 && _0x776f88.name), _0x2f9a67(_0x776f88) ? "v" : ""];
      if (_0xf6bfbe(_0x776f88)) {
        _0x2ac9a8 = true;
        _0x21afd4.push(_0x364a25({
          path: _0x49b2fb,
          size: Number(_0x776f88 && (_0x776f88.size || _0x776f88.sizeBytes) || 0),
          modified: _0x776f88 && (_0x776f88.modified ?? _0x776f88.mtime),
          etag: _0x776f88 && (_0x776f88.etag || _0x776f88.eTag || "")
        }, _0x5d61e2));
      }
      return _0x21afd4.join("");
    }).sort();
    return (_0x2ac9a8 ? "v4:" : "v3:") + _0x42ac8f(_0x32e77b.join(""));
  }
  function _0x24ca16(_0x39777d, _0xa62a9e, _0x2be39a, _0x5ea3f9) {
    return !!_0x39777d && !!_0x39777d.signature && _0x39777d.signature === _0xa62a9e && Number(_0x39777d.childCount || 0) === Number(_0x2be39a || 0) && _0x3f6833(_0x39777d.nfoContextSignature) === _0x3f6833(_0x5ea3f9);
  }
  function _0x7b7c08(_0x491db4) {
    return !!_0x491db4 && (_0x491db4.ignoredMarkerCleanupPending === true || _0x491db4.staleSweepPending === true || _0x491db4.discCleanupPending === true);
  }
  function _0xfde34a(_0x1221bd, _0x43d31d, _0x49aa72, _0x515145) {
    if (!_0x1221bd || _0x43d31d || _0x1221bd.status !== "scanned" || _0x7b7c08(_0x1221bd)) {
      return false;
    }
    var _0x1d5710 = Number(_0x1221bd.lastScannedAt || _0x1221bd.updatedAt || 0);
    var _0x53a6fd = Number(_0x49aa72 && _0x49aa72.directoryFreshMs || 0);
    if (_0x515145 === "cd2" || _0x515145 === "openlist" || _0x515145 === "webdav") {
      var _0x26801c = Number(_0x49aa72 && _0x49aa72.cloudDirectoryFreshMs || 0);
      if (_0x26801c > 0) {
        _0x53a6fd = _0x26801c;
      }
    }
    return !!_0x1d5710 && !!(_0x23d97c() - _0x1d5710 < _0x53a6fd);
  }
  function _0x45832a(_0x580148) {
    var _0x2d3011 = _0x3f6833(_0x580148 && (_0x580148.name || _0x195c30(_0x580148.path)));
    var _0x54d4c8 = _0xf6eff5(_0x2d3011);
    var _0x7ca38a = null;
    try {
      if (typeof _0x57f039.pwParse === "function") {
        _0x7ca38a = _0x57f039.pwParse(_0x2d3011);
      }
    } catch (_0x3925a7) {
      _0x7ca38a = null;
    }
    return {
      rawTitle: _0x54d4c8,
      parsedTitle: _0x7ca38a && _0x7ca38a.title || _0x54d4c8,
      year: _0x7ca38a && _0x7ca38a.year ? String(_0x7ca38a.year) : "",
      season: _0x7ca38a && _0x7ca38a.season != null ? _0x7ca38a.season : null,
      episode: _0x7ca38a && _0x7ca38a.episode != null ? _0x7ca38a.episode : null,
      seasonEnd: _0x7ca38a && _0x7ca38a.seasonEnd != null ? _0x7ca38a.seasonEnd : null,
      episodeEnd: _0x7ca38a && _0x7ca38a.episodeEnd != null ? _0x7ca38a.episodeEnd : null,
      episodeNumbers: _0x7ca38a && Array.isArray(_0x7ca38a.episodeNumbers) ? _0x7ca38a.episodeNumbers.slice() : [],
      episodeOrderMode: _0x7ca38a && _0x7ca38a.episodeOrderMode || "",
      episodeSpec: _0x7ca38a && _0x7ca38a.episodeSpec ? _0x7ca38a.episodeSpec : null,
      parseEvidence: _0x7ca38a && Array.isArray(_0x7ca38a.parseEvidence) ? _0x7ca38a.parseEvidence.slice() : [],
      parseSchemaVersion: _0x7ca38a && Number(_0x7ca38a.parseSchemaVersion || 0) || 0
    };
  }
  async function _0x2601f3(_0x148254) {
    var _0x2fdc05 = _0x148254.sourceKey || _0x148254.sourceId || "";
    var _0x46f204 = _0x148254.cloudType === "local" ? "" : _0x148254.accountSourceKey || _0x2fdc05;
    var _0x164c5d = _0x148254.cloudType === "local" ? _0x148254.storageRootKey || _0x148254._diskKey || _0x2fdc05 || _0x148254.path || "" : _0x148254.storageRootKey || "";
    await _0x246f0b.put("sources", {
      sourceId: _0x148254.sourceId,
      sourceKey: _0x2fdc05,
      accountSourceKey: _0x46f204,
      storageRootKey: _0x164c5d,
      type: _0x148254.cloudType,
      label: _0x148254.sourceLabel || _0x148254.cloudType,
      enabled: true,
      updatedAt: _0x23d97c()
    });
    await _0x246f0b.put("mediaRoots", {
      rootId: _0x148254.rootId,
      sourceId: _0x148254.sourceId,
      sourceKey: _0x2fdc05,
      accountSourceKey: _0x46f204,
      storageRootKey: _0x164c5d,
      cloudType: _0x148254.cloudType,
      path: _0x148254.path,
      sourceLabel: _0x148254.sourceLabel,
      enabled: true,
      _diskKey: _0x148254._diskKey || "",
      updatedAt: _0x23d97c()
    });
  }
  async function _0xdceb77(_0x19eff5, _0x304903, _0x3c2f67, _0x17c259, _0x2de1a6) {
    var _0x40380 = _0xf75d27(_0x3c2f67, _0x304903, _0x19eff5.cloudType);
    if (!_0x40380) {
      return null;
    }
    var _0x3fa691 = _0x45832a(_0x304903);
    var _0x5a904a = _0xf01e68(_0x40380, _0x17c259, "poster");
    var _0x1150a0 = _0xf01e68(_0x40380, _0x17c259, "backdrop");
    var _0x48bda0 = _0x146a14(_0x40380, _0x17c259);
    var _0x57c872 = null;
    ["sizeBytes", "size"].some(function (_0x224ac0) {
      if (!Object.prototype.hasOwnProperty.call(_0x304903, _0x224ac0) || _0x304903[_0x224ac0] == null || _0x304903[_0x224ac0] === "") {
        return false;
      }
      var _0x218198 = Number(_0x304903[_0x224ac0]);
      if (!Number.isFinite(_0x218198) || _0x218198 < 0) {
        return false;
      }
      _0x57c872 = _0x218198;
      return true;
    });
    var _0x44bc29 = {
      fileKey: _0x4f1693(_0x19eff5, _0x40380),
      sourceId: _0x19eff5.sourceId,
      sourceKey: _0x19eff5.sourceKey || _0x19eff5.sourceId || "",
      accountSourceKey: _0x19eff5.cloudType === "local" ? "" : _0x19eff5.accountSourceKey || _0x19eff5.sourceKey || _0x19eff5.sourceId || "",
      storageRootKey: _0x19eff5.cloudType === "local" ? _0x19eff5.storageRootKey || _0x19eff5._diskKey || _0x19eff5.sourceKey || _0x19eff5.path || "" : _0x19eff5.storageRootKey || "",
      rootId: _0x19eff5.rootId,
      cloudType: _0x19eff5.cloudType,
      path: _0x40380,
      name: _0x3f6833(_0x304903.name || _0x195c30(_0x40380)),
      parentPath: _0x3c2f67 || _0x4ad6f7(_0x40380, _0x19eff5.cloudType),
      sizeBytes: _0x57c872,
      size: _0x304903.sizeText || (_0x57c872 ?? ""),
      mtime: _0x304903.modified || _0x304903.mtime || "",
      ext: (_0x3f6833(_0x304903.name || _0x40380).split(".").pop() || "").toLowerCase(),
      rawTitle: _0x3fa691.rawTitle,
      parsedTitle: _0x3fa691.parsedTitle,
      title: _0x3fa691.parsedTitle,
      year: _0x3fa691.year,
      season: _0x3fa691.season,
      episode: _0x3fa691.episode,
      seasonEnd: _0x3fa691.seasonEnd,
      episodeEnd: _0x3fa691.episodeEnd,
      episodeNumbers: _0x3fa691.episodeNumbers,
      episodeOrderMode: _0x3fa691.episodeOrderMode,
      episodeSpec: _0x3fa691.episodeSpec,
      parseEvidence: _0x3fa691.parseEvidence,
      parseSchemaVersion: _0x3fa691.parseSchemaVersion,
      sourceLabel: _0x19eff5.sourceLabel,
      deviceKey: _0x19eff5.deviceKey || _0x304903.deviceKey || "",
      _diskKey: _0x19eff5._diskKey || _0x304903._diskKey || "",
      localPosterPath: _0x5a904a && _0x323f84(_0x5a904a.path) ? _0x5a904a.path : "",
      localBackdropPath: _0x1150a0 && _0x323f84(_0x1150a0.path) ? _0x1150a0.path : "",
      remotePosterPath: _0x5a904a && !_0x323f84(_0x5a904a.path) ? _0x5a904a.path : "",
      remoteBackdropPath: _0x1150a0 && !_0x323f84(_0x1150a0.path) ? _0x1150a0.path : "",
      localNfoPath: _0x48bda0.length ? _0x48bda0[0].path : "",
      localNfoPaths: _0x48bda0.map(function (_0x343a09) {
        return _0x343a09.path;
      }),
      nfoSignature: _0x1677bc(_0x40380, _0x3fa691, _0x17c259, _0x2de1a6, _0x19eff5.cloudType),
      fileSignature: "",
      updatedAt: _0x23d97c()
    };
    if (_0x57c872 == null) {
      delete _0x44bc29.sizeBytes;
      if (!_0x3f6833(_0x304903.sizeText).trim()) {
        delete _0x44bc29.size;
      }
    }
    var _0x4015b8 = _0x271688(_0x44bc29);
    _0x44bc29.mediaPolicyVersion = Number(_0x4015b8.policyVersion || 0);
    _0x44bc29.mediaAdmission = _0x4015b8.admission || (_0x4015b8.ok ? "eligible" : "hard_excluded");
    _0x44bc29.mediaReasonCodes = Array.isArray(_0x4015b8.reasons) ? _0x4015b8.reasons.slice() : [];
    _0x44bc29.mediaRelevanceScore = Number(_0x4015b8.relevanceScore || 0);
    _0x44bc29.fileSignature = _0x5981e8(_0x44bc29);
    var _0x5386a4 = await _0x246f0b.get("mediaFiles", _0x44bc29.fileKey);
    if (_0x5386a4) {
      _0x44bc29 = Object.assign({}, _0x5386a4, _0x44bc29);
      delete _0x44bc29.contentId;
    }
    if (_0x5386a4 && _0x5386a4.fileSignature && _0x5386a4.fileSignature === _0x44bc29.fileSignature && Number(_0x5386a4.updatedAt) > 0) {
      _0x44bc29.updatedAt = Number(_0x5386a4.updatedAt);
    }
    var _0x306b89 = false;
    var _0x17363e = null;
    var _0x42e531 = !!_0x5386a4 && _0x3f6833(_0x5386a4.nfoSignature) !== _0x3f6833(_0x44bc29.nfoSignature);
    var _0x8899bf = !!_0x5386a4 && !!_0x5386a4.fileSignature && _0x5386a4.fileSignature !== _0x44bc29.fileSignature;
    var _0x571703 = !!_0x5386a4 && !!Object.prototype.hasOwnProperty.call(_0x5386a4, "identityLockedByUser");
    var _0x35098b = null;
    if (_0x5386a4 && (!_0x571703 || _0x8899bf || _0x42e531)) {
      _0x35098b = await _0x246f0b.get("userOverrides", _0x44bc29.fileKey);
    }
    var _0x4256aa = !!_0x5386a4 && _0x5386a4.identityLockedByUser === true || !!_0x35098b && _0x35098b.lockedByUser === true;
    var _0x41a3a9 = !!_0x5386a4 && _0x5386a4.episodeMappingLockedByUser === true || !!_0x35098b && _0x35098b.episodeMappingLockedByUser === true;
    _0x44bc29.identityLockedByUser = _0x4256aa;
    _0x44bc29.episodeMappingLockedByUser = _0x41a3a9;
    if (_0x41a3a9) {
      var _0x40a6ea = _0x35098b && Object.prototype.hasOwnProperty.call(_0x35098b, "episodeSpec") ? _0x35098b.episodeSpec : _0x5386a4 && _0x5386a4.episodeSpec;
      if (_0x40a6ea && _0x57f039.PolarisScrapeModel && typeof _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
        _0x40a6ea = _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec(_0x40a6ea);
      }
      _0x44bc29.episodeSpec = _0x40a6ea || null;
      _0x44bc29.episodeOrderMode = _0x40a6ea ? _0x40a6ea.orderMode || "" : "";
      _0x44bc29.season = _0x40a6ea && _0x40a6ea.orderMode === "aired" ? _0x40a6ea.season : null;
      _0x44bc29.seasonEnd = _0x40a6ea && _0x40a6ea.orderMode === "aired" ? _0x40a6ea.seasonEnd : null;
      var _0xf8fb01 = _0x40a6ea && Array.isArray(_0x40a6ea.episodes) ? _0x40a6ea.episodes.slice() : [];
      _0x44bc29.episode = _0xf8fb01.length ? _0xf8fb01[0] : null;
      _0x44bc29.episodeEnd = _0xf8fb01.length ? _0xf8fb01[_0xf8fb01.length - 1] : null;
      _0x44bc29.episodeNumbers = _0xf8fb01;
      _0x44bc29.episodeAirDate = _0x40a6ea && _0x40a6ea.orderMode === "date" ? _0x40a6ea.airDate : null;
    }
    var _0x337602 = false;
    if (_0x42e531 && !_0x4256aa) {
      _0x306b89 = true;
      _0x337602 = true;
      try {
        if (_0x57f039.PolarisNfo && typeof _0x57f039.PolarisNfo.invalidateForPath === "function") {
          _0x57f039.PolarisNfo.invalidateForPath(_0x44bc29.path);
        }
      } catch (_0x5e703a) {}
    }
    if (_0x5386a4 && _0x5386a4.contentId) {
      if ((!_0x8899bf || _0x4256aa) && !_0x337602) {
        _0x44bc29.contentId = _0x5386a4.contentId;
      } else {
        _0x17363e = {
          fileKey: _0x44bc29.fileKey,
          oldContentId: _0x5386a4.contentId,
          status: "stale",
          reason: _0x42e531 ? "nfo_signature_changed" : "file_signature_changed",
          provider: "local",
          fileSignature: _0x44bc29.fileSignature,
          nfoSignature: _0x44bc29.nfoSignature || "",
          updatedAt: _0x23d97c()
        };
      }
    }
    _0x44bc29.mediaRevision = _0x1c1f1e(_0x5386a4);
    if (!_0x246f0b || typeof _0x246f0b.mutateManyMulti !== "function") {
      throw new Error("atomic_library_mutation_unavailable");
    }
    var _0x15ea28 = {
      mediaFiles: [_0x44bc29]
    };
    var _0x39d3b2 = {};
    if (_0x17363e) {
      _0x15ea28.fileMatches = [_0x17363e];
    } else if (_0x306b89) {
      _0x39d3b2.fileMatches = [_0x44bc29.fileKey];
    }
    try {
      await _0x246f0b.mutateManyMulti({
        puts: _0x15ea28,
        deletes: _0x39d3b2,
        guards: [_0x6027cf(_0x5386a4, _0x44bc29.fileKey)]
      });
    } catch (_0x45ca1e) {
      if (_0x3f9170(_0x45ca1e)) {
        return (await _0x246f0b.get("mediaFiles", _0x44bc29.fileKey)) || null;
      }
      throw _0x45ca1e;
    }
    return _0x44bc29;
  }
  function _0x705274(_0x95be6d) {
    if (!_0x95be6d || _0x95be6d.provider !== "tmdb") {
      return null;
    }
    var _0x577574 = /^tmdb:(movie|tv):(\d+)$/.exec(_0x3f6833(_0x95be6d.contentId));
    if (!_0x577574 || !_0x5de5e7.validProviderId(_0x577574[2])) {
      return null;
    }
    var _0x356881 = {
      type: _0x577574[1],
      id: Number(_0x577574[2]),
      contentId: _0x3f6833(_0x95be6d.contentId)
    };
    var _0x555e87 = _0x95be6d.mediaType ?? _0x95be6d.type;
    if (_0x555e87 != null && _0x3f6833(_0x555e87).trim()) {
      var _0x505727 = _0x5de5e7.normalizeType(_0x555e87);
      if (!_0x505727 || _0x505727 !== _0x356881.type) {
        return null;
      }
    }
    if (_0x95be6d.providerId != null && (!_0x5de5e7.validProviderId(_0x95be6d.providerId) || Number(_0x95be6d.providerId) !== _0x356881.id)) {
      return null;
    }
    return _0x356881;
  }
  function _0xa86d2b(_0x7c690a) {
    if (!_0x7c690a || _0x7c690a.lockedByUser !== true) {
      return null;
    }
    var _0x4cdb24 = /^tmdb:(movie|tv):(\d+)$/.exec(_0x3f6833(_0x7c690a.contentId));
    if (!_0x4cdb24 || !_0x5de5e7.validProviderId(_0x4cdb24[2])) {
      return null;
    }
    var _0x304d00 = {
      type: _0x4cdb24[1],
      id: Number(_0x4cdb24[2]),
      contentId: _0x3f6833(_0x7c690a.contentId)
    };
    if (_0x7c690a.provider != null && _0x3f6833(_0x7c690a.provider).trim() && _0x7c690a.provider !== "tmdb") {
      return null;
    }
    if (_0x7c690a.providerId != null && (!_0x5de5e7.validProviderId(_0x7c690a.providerId) || Number(_0x7c690a.providerId) !== _0x304d00.id)) {
      return null;
    }
    var _0x510883 = _0x7c690a.mediaType ?? _0x7c690a.type;
    if (_0x510883 != null && _0x3f6833(_0x510883).trim() && _0x5de5e7.normalizeType(_0x510883) !== _0x304d00.type) {
      return null;
    }
    return _0x304d00;
  }
  function _0x294d39(_0x2f6aeb) {
    var _0x44766b = _0x705274(_0x2f6aeb);
    if (_0x44766b) {
      return _0x44766b.id;
    } else {
      return null;
    }
  }
  function _0x490a7e(_0xdf064e, _0xb38f7a) {
    if (!_0xdf064e || !_0xb38f7a || _0x3f6833(_0xdf064e.contentId) !== _0xb38f7a.contentId || _0xdf064e.provider !== "tmdb" || !_0x5de5e7.validProviderId(_0xdf064e.providerId) || Number(_0xdf064e.providerId) !== _0xb38f7a.id) {
      return false;
    }
    return _0x5de5e7.normalizeType(_0xdf064e.mediaType || _0xdf064e.type) === _0xb38f7a.type;
  }
  async function _0x3ef768(_0x18a4b3, _0x5c9785, _0x2a3226) {
    if (!_0x5c9785 || _0x5c9785.status !== "no_match" && !_0x58d96d(_0x5c9785.status)) {
      return null;
    }
    var _0xe625d2 = _0x3f6833(_0x5c9785.contentId);
    if (_0x5c9785.provider !== "local" || _0xe625d2.indexOf("local:other:") !== 0) {
      return null;
    }
    var _0x1ac69a = null;
    var _0x52f6a1 = null;
    _0x1ac69a = await _0x246f0b.get("contents", _0xe625d2);
    _0x52f6a1 = await _0x246f0b.get("classifications", _0xe625d2);
    if (!_0x1ac69a || _0x3f6833(_0x1ac69a.contentId) !== _0xe625d2 || _0x1ac69a.provider !== "local" || _0x3f6833(_0x1ac69a.providerId) !== _0x3f6833(_0x18a4b3) || _0x1ac69a.mediaType !== "other") {
      return null;
    }
    if (!_0x52f6a1 || _0x3f6833(_0x52f6a1.contentId) !== _0xe625d2 || _0x52f6a1.baseType !== "other" || _0x52f6a1.mediaType !== "other") {
      return null;
    }
    var _0x315164 = _0x2a3226;
    if (_0x315164 === undefined) {
      _0x315164 = await _0x246f0b.get("mediaFiles", _0x18a4b3);
    }
    if (!_0x315164 || _0x3f6833(_0x315164.fileKey) !== _0x3f6833(_0x18a4b3) || _0x3f6833(_0x315164.contentId) !== _0xe625d2) {
      return null;
    }
    return _0x1ac69a;
  }
  function _0x3eb069(_0x2949fc, _0x3f8cbc) {
    if (!_0x2949fc || _0x2949fc.status !== "matched" || _0x2949fc.provider !== "tmdb" || _0x294d39(_0x2949fc) == null) {
      return false;
    }
    if (_0x3f6833(_0x2949fc.reason) === "manual" && Number(_0x2949fc.confidence) === 1) {
      return true;
    }
    return !!_0x3f8cbc && _0x3f8cbc.lockedByUser === true && _0x3f6833(_0x3f8cbc.contentId) === _0x3f6833(_0x2949fc.contentId);
  }
  async function _0x2486d2(_0x4ef3b0, _0x591f80, _0x2d8cee, _0x7ca582) {
    if (!_0x591f80 || _0x591f80.status !== "matched") {
      return false;
    }
    var _0x28a9f2 = _0x705274(_0x591f80);
    if (!_0x28a9f2) {
      return false;
    }
    var _0x34e6cd = _0x7ca582;
    if (_0x34e6cd === undefined) {
      _0x34e6cd = await _0x246f0b.get("contents", _0x28a9f2.contentId);
    }
    if (!_0x490a7e(_0x34e6cd, _0x28a9f2)) {
      return false;
    }
    if (_0x591f80.decisionStatus === "accepted") {
      return true;
    }
    var _0x2aa2d7 = _0x2d8cee;
    if (_0x2aa2d7 === undefined) {
      _0x2aa2d7 = await _0x246f0b.get("userOverrides", _0x4ef3b0);
    }
    if (!_0x3eb069(_0x591f80, _0x2aa2d7)) {
      return false;
    }
    var _0x3ca539 = Object.assign({}, _0x591f80);
    var _0x3fdec6 = Object.assign({}, _0x591f80, {
      fileKey: _0x591f80.fileKey || _0x4ef3b0,
      decisionStatus: "accepted",
      decisionScore: 1,
      decisionMargin: 1,
      confidence: 1,
      reason: "manual",
      decisionSource: "legacy_manual_migration",
      updatedAt: _0x23d97c()
    });
    if (!_0x246f0b || typeof _0x246f0b.mutateManyMulti !== "function") {
      throw new Error("atomic_library_mutation_unavailable");
    }
    try {
      await _0x246f0b.mutateManyMulti({
        puts: {
          fileMatches: [_0x3fdec6]
        },
        guards: [_0x1df7b6(_0x4ef3b0, _0x3ca539)]
      });
      Object.assign(_0x591f80, _0x3fdec6);
      return true;
    } catch (_0x27f153) {
      if (!_0x3f9170(_0x27f153)) {
        throw _0x27f153;
      }
      var _0x592f58 = await _0x246f0b.get("fileMatches", _0x4ef3b0);
      if (!_0x592f58 || _0x592f58.status !== "matched" || _0x592f58.decisionStatus !== "accepted") {
        return false;
      }
      var _0x2d6d3d = _0x705274(_0x592f58);
      if (!_0x2d6d3d) {
        return false;
      }
      var _0xeff9e3 = await _0x246f0b.get("contents", _0x2d6d3d.contentId);
      return _0x490a7e(_0xeff9e3, _0x2d6d3d);
    }
  }
  function _0x3b268c(_0x5bcdfa, _0x54b612) {
    if (!_0x5bcdfa || _0x5bcdfa.status !== "matched" || _0x5bcdfa.decisionStatus !== "accepted") {
      return "";
    }
    if (_0x5bcdfa.retryAfter && Number(_0x5bcdfa.retryAfter) > _0x23d97c()) {
      return "";
    }
    if (/^tmdb:tv:\d+$/.test(_0x3f6833(_0x5bcdfa.contentId)) && _0x5bcdfa.episodeMappingStatus === "lookup_failed" && (!_0x54b612 || _0x54b612.episodeMappingLockedByUser !== true)) {
      return "episode_mapping_retry";
    }
    if (_0x5bcdfa.reviewMode === "identity" && _0x5bcdfa.reviewStatus === "transient_fail") {
      return "low_confidence_identity_review";
    }
    if (typeof _0x5bcdfa.confidence === "number" && _0x5bcdfa.confidence < 0.6 && (!_0x5bcdfa.updatedAt || _0x23d97c() - Number(_0x5bcdfa.updatedAt) > 604800000)) {
      return "low_confidence_identity_review";
    }
    return "";
  }
  function _0x116bdd(_0x55d775, _0x25ad6b) {
    return !!_0x3b268c(_0x55d775, _0x25ad6b);
  }
  async function _0x4c256a(_0x3fe0b3, _0x3628fc, _0x4f5e37) {
    var _0x40076f = _0xf75d27(_0x4f5e37, _0x3628fc, _0x3fe0b3.cloudType);
    if (!_0x40076f) {
      return null;
    }
    var _0x2b260f = _0x4f1693(_0x3fe0b3, _0x40076f);
    var _0x17d50a = await _0x246f0b.get("mediaFiles", _0x2b260f);
    if (!_0x17d50a) {
      return null;
    }
    var _0x4dee69 = Object.assign({}, _0x17d50a);
    _0x17d50a = Object.assign({}, _0x17d50a);
    var _0x78f0f3 = _0x3fe0b3.sourceKey || _0x3fe0b3.sourceId || "";
    var _0x350e21 = _0x3fe0b3.cloudType === "local" ? "" : _0x3fe0b3.accountSourceKey || _0x78f0f3;
    var _0x56332a = _0x3fe0b3.cloudType === "local" ? _0x3fe0b3.storageRootKey || _0x3fe0b3._diskKey || _0x78f0f3 || _0x3fe0b3.path || "" : _0x3fe0b3.storageRootKey || "";
    var _0x1ef6d6 = false;
    if (_0x78f0f3 && _0x17d50a.sourceKey !== _0x78f0f3) {
      _0x17d50a.sourceKey = _0x78f0f3;
      _0x1ef6d6 = true;
    }
    if (_0x17d50a.accountSourceKey !== _0x350e21) {
      _0x17d50a.accountSourceKey = _0x350e21;
      _0x1ef6d6 = true;
    }
    if (_0x17d50a.storageRootKey !== _0x56332a) {
      _0x17d50a.storageRootKey = _0x56332a;
      _0x1ef6d6 = true;
    }
    if (_0x1ef6d6) {
      _0x17d50a.mediaRevision = _0x1c1f1e(_0x4dee69);
      try {
        await _0x246f0b.mutateManyMulti({
          puts: {
            mediaFiles: [_0x17d50a]
          },
          guards: [_0x6027cf(_0x4dee69, _0x2b260f)]
        });
      } catch (_0x1eff1e) {
        if (!_0x3f9170(_0x1eff1e)) {
          throw _0x1eff1e;
        }
        _0x17d50a = await _0x246f0b.get("mediaFiles", _0x2b260f);
        if (!_0x17d50a) {
          return null;
        }
      }
    }
    var _0x3ad0d1 = await _0x246f0b.get("fileMatches", _0x2b260f);
    if (!_0x3ad0d1) {
      return _0x17d50a;
    }
    if (_0x3ad0d1.status === "matched" && _0x3ad0d1.contentId) {
      var _0x261891 = await _0x2486d2(_0x2b260f, _0x3ad0d1);
      if (!_0x261891) {
        return _0x17d50a;
      }
      var _0xdcf235 = _0x116bdd(_0x3ad0d1, _0x17d50a);
      if (!_0xdcf235) {
        return null;
      }
      return _0x17d50a;
    }
    if (_0x58d96d(_0x3ad0d1.status)) {
      if (await _0x3ef768(_0x2b260f, _0x3ad0d1, _0x17d50a)) {
        return null;
      } else {
        return _0x17d50a;
      }
    }
    if (_0x3ad0d1.status === "no_match" && _0x3ad0d1.retryAfter && Number(_0x3ad0d1.retryAfter) > _0x23d97c()) {
      if (await _0x3ef768(_0x2b260f, _0x3ad0d1, _0x17d50a)) {
        return null;
      } else {
        return _0x17d50a;
      }
    }
    if (_0x3ad0d1.status !== "stale" && _0x3ad0d1.status !== "no_match" && _0x3ad0d1.retryAfter && Number(_0x3ad0d1.retryAfter) > _0x23d97c()) {
      return null;
    }
    return _0x17d50a;
  }
  function _0x1aefad(_0x114322) {
    return !!_0x114322 && (_0x114322.matchMode === "manual" || !!_0x114322._manualOverride || !!_0x114322.userSelected || !!_0x114322.userPinned || !!_0x114322.lockedByUser);
  }
  var _0xb60ea8 = ["mediaRevision", "updatedAt", "fileSignature", "contentId", "identityLockedByUser", "episodeMappingLockedByUser", "fileKey", "sourceId", "sourceKey", "accountSourceKey", "storageRootKey", "rootId", "cloudType", "path", "name", "parentPath", "deviceKey", "_diskKey"];
  function _0x1c1f1e(_0x329cea) {
    var _0x2cdcf3 = Number(_0x329cea && _0x329cea.mediaRevision);
    if (!Number.isFinite(_0x2cdcf3) || _0x2cdcf3 < 0) {
      _0x2cdcf3 = 0;
    }
    return Math.floor(_0x2cdcf3) + 1;
  }
  function _0x11ac49(_0x201057, _0x201c4b) {
    var _0x4b4586 = {};
    (_0x201c4b || []).forEach(function (_0x58b54a) {
      if (_0x201057 && Object.prototype.hasOwnProperty.call(_0x201057, _0x58b54a)) {
        _0x4b4586[_0x58b54a] = _0x201057[_0x58b54a];
      }
    });
    return _0x4b4586;
  }
  function _0x570f08(_0x2ce0ca, _0x5f5c99, _0x530d89, _0x1a9028) {
    var _0x1cc40c = {
      store: _0x2ce0ca,
      key: _0x5f5c99,
      exists: !!_0x530d89
    };
    if (_0x530d89) {
      var _0x980c3a = _0x1a9028 || ["updatedAt"];
      _0x1cc40c.fields = _0x11ac49(_0x530d89, _0x980c3a);
      _0x1cc40c.fieldPresence = {};
      _0x980c3a.forEach(function (_0x4f1c71) {
        _0x1cc40c.fieldPresence[_0x4f1c71] = Object.prototype.hasOwnProperty.call(_0x530d89, _0x4f1c71);
      });
    }
    return _0x1cc40c;
  }
  function _0x6027cf(_0x3b7865, _0x420b95) {
    return _0x570f08("mediaFiles", _0x420b95 || _0x3b7865 && _0x3b7865.fileKey, _0x3b7865, _0xb60ea8);
  }
  function _0x54bef0(_0x51aa9b, _0x566978) {
    return _0x570f08("userOverrides", _0x51aa9b, _0x566978, ["updatedAt", "contentId", "lockedByUser", "editBatchId"]);
  }
  function _0x3f9170(_0x5b6c8f) {
    return !!_0x5b6c8f && String(_0x5b6c8f.message || _0x5b6c8f).indexOf("mutation_guard_failed:") === 0;
  }
  function _0x1df7b6(_0x462677, _0x34f846) {
    return _0x570f08("fileMatches", _0x462677, _0x34f846, ["updatedAt", "contentId", "status", "decisionStatus", "editBatchId"]);
  }
  async function _0x23465c(_0x1229da, _0x2d0773, _0x1b4f5f, _0x58af14, _0x242b20) {
    if (!_0x246f0b || typeof _0x246f0b.mutateManyMulti !== "function") {
      throw new Error("atomic_library_mutation_unavailable");
    }
    var _0x2dfbcc = [_0x54bef0(_0x1229da.fileKey, _0x2d0773)];
    if (_0x58af14 !== undefined) {
      _0x2dfbcc.push(_0x6027cf(_0x58af14, _0x1229da.fileKey));
    }
    (_0x242b20 || []).forEach(function (_0x1bc1af) {
      if (_0x1bc1af) {
        _0x2dfbcc.push(_0x1bc1af);
      }
    });
    return _0x246f0b.mutateManyMulti({
      puts: _0x1b4f5f,
      guards: _0x2dfbcc
    });
  }
  async function _0x3ca764(_0x177313, _0x84b7df, _0x179667, _0x2762ab, _0x3fc1d8) {
    if (!_0x177313 || !_0x84b7df || !_0x3fc1d8 || !_0x490a7e(_0x2762ab, _0x3fc1d8)) {
      throw new Error("invalid_locked_identity_convergence");
    }
    var _0x545bc9 = _0x705274(_0x179667);
    var _0x48f756 = !!_0x179667 && _0x179667.status === "matched" && _0x179667.decisionStatus === "accepted" && !!_0x545bc9 && _0x545bc9.contentId === _0x3fc1d8.contentId;
    var _0x239f85 = await _0x246f0b.get("classifications", _0x3fc1d8.contentId);
    var _0x512d42 = _0x5de5e7.normalizeType(_0x239f85 && (_0x239f85.mediaType || _0x239f85.baseType));
    var _0x34d254 = !!_0x239f85 && _0x3f6833(_0x239f85.contentId) === _0x3fc1d8.contentId && _0x512d42 === _0x3fc1d8.type && _0x239f85.lockedByUser === true;
    var _0x1d08ca = _0x23d97c();
    var _0x208563 = Object.prototype.hasOwnProperty.call(_0x84b7df, "episodeMappingLockedByUser");
    var _0x1513f7 = _0x3fc1d8.type === "movie" ? true : _0x208563 ? _0x84b7df.episodeMappingLockedByUser === true : _0x177313.episodeMappingLockedByUser === true;
    var _0x1d8aab = _0x3fc1d8.type === "tv" ? _0x1513f7 && Object.prototype.hasOwnProperty.call(_0x84b7df, "episodeSpec") ? _0x84b7df.episodeSpec : _0x48f756 && _0x179667.episodeSpec || _0x177313.episodeSpec || null : null;
    var _0x13f4f7 = _0x1d8aab;
    try {
      if (_0x13f4f7 && _0x57f039.PolarisScrapeModel && typeof _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
        _0x13f4f7 = _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec(_0x13f4f7);
      }
    } catch (_0x719d80) {
      _0x13f4f7 = null;
    }
    var _0x145f8e = !!_0x1d8aab && !_0x13f4f7;
    var _0x55af95 = _0x13f4f7 && Array.isArray(_0x13f4f7.episodes) ? _0x13f4f7.episodes.slice() : [];
    var _0x3f996b = JSON.stringify(_0x13f4f7 || null);
    var _0x5f4cac = _0x48f756 && _0x3f6833(_0x179667.reason) === "manual" && Number(_0x179667.confidence) === 1 && _0x179667.provider === "tmdb" && Number(_0x179667.providerId) === _0x3fc1d8.id && _0x5de5e7.normalizeType(_0x179667.mediaType) === _0x3fc1d8.type && _0x179667.episodeMappingLockedByUser === _0x1513f7 && JSON.stringify(_0x179667.episodeSpec || null) === _0x3f996b;
    var _0x55c26a = _0x3f6833(_0x177313.contentId) === _0x3fc1d8.contentId && _0x177313.identityLockedByUser === true && _0x177313.episodeMappingLockedByUser === _0x1513f7 && JSON.stringify(_0x177313.episodeSpec || null) === _0x3f996b;
    if (_0x5f4cac && _0x55c26a && _0x34d254) {
      return {
        file: _0x177313,
        match: _0x179667,
        classification: _0x239f85,
        changed: false
      };
    }
    var _0x2af8a1 = Object.assign({}, _0x48f756 ? _0x179667 : {}, {
      fileKey: _0x177313.fileKey,
      contentId: _0x3fc1d8.contentId,
      status: "matched",
      confidence: 1,
      reason: "manual",
      provider: "tmdb",
      providerId: _0x3fc1d8.id,
      mediaType: _0x3fc1d8.type,
      decisionStatus: "accepted",
      decisionScore: 1,
      decisionMargin: 1,
      decisionSource: _0x3f6833(_0x48f756 && _0x179667.decisionSource || "locked_identity_convergence"),
      seriesIdentityStatus: _0x3fc1d8.type === "tv" ? "confirmed" : "",
      episodeMappingLockedByUser: _0x1513f7,
      episodeSpec: _0x3fc1d8.type === "tv" ? _0x13f4f7 : null,
      episodeMappingStatus: _0x3fc1d8.type !== "tv" ? "" : _0x145f8e ? "review_required" : _0x1513f7 ? _0x13f4f7 ? "user_confirmed" : "user_cleared" : _0x3f6833(_0x48f756 && _0x179667.episodeMappingStatus || (_0x13f4f7 ? "parsed" : "not_detected")),
      episodeMappingReason: _0x145f8e ? "invalid_locked_episode_spec" : _0x3f6833(_0x48f756 && _0x179667.episodeMappingReason || ""),
      resolvedSeason: _0x3fc1d8.type === "tv" && _0x13f4f7 && _0x13f4f7.orderMode === "aired" && _0x13f4f7.season != null ? Number(_0x13f4f7.season) : null,
      resolvedEpisode: _0x3fc1d8.type === "tv" && _0x55af95.length ? Number(_0x55af95[0]) : null,
      episodeItems: _0x3fc1d8.type === "tv" && _0x48f756 && Array.isArray(_0x179667.episodeItems) ? _0x179667.episodeItems.slice(0, 32) : [],
      episodeStill: _0x3fc1d8.type === "tv" && _0x48f756 ? _0x3f6833(_0x179667.episodeStill || "") : "",
      episodeName: _0x3fc1d8.type === "tv" && _0x48f756 ? _0x3f6833(_0x179667.episodeName || "") : "",
      episodeOverview: _0x3fc1d8.type === "tv" && _0x48f756 ? _0x3f6833(_0x179667.episodeOverview || "") : "",
      seasonPoster: _0x3fc1d8.type === "tv" && _0x48f756 ? _0x3f6833(_0x179667.seasonPoster || "") : "",
      retryAfter: 0,
      updatedAt: _0x1d08ca
    });
    var _0x284f7f = Object.assign({}, _0x177313, {
      contentId: _0x3fc1d8.contentId,
      identityLockedByUser: true,
      episodeMappingLockedByUser: _0x1513f7,
      episodeSpec: _0x3fc1d8.type === "tv" ? _0x13f4f7 : null,
      season: _0x3fc1d8.type === "tv" && _0x13f4f7 && _0x13f4f7.orderMode === "aired" ? _0x13f4f7.season : null,
      seasonEnd: _0x3fc1d8.type === "tv" && _0x13f4f7 && _0x13f4f7.orderMode === "aired" ? _0x13f4f7.seasonEnd : null,
      episode: _0x3fc1d8.type === "tv" && _0x55af95.length ? _0x55af95[0] : null,
      episodeEnd: _0x3fc1d8.type === "tv" && _0x55af95.length ? _0x55af95[_0x55af95.length - 1] : null,
      episodeNumbers: _0x3fc1d8.type === "tv" ? _0x55af95 : [],
      episodeOrderMode: _0x3fc1d8.type === "tv" && _0x13f4f7 ? _0x13f4f7.orderMode || "" : "",
      mediaRevision: _0x1c1f1e(_0x177313),
      updatedAt: _0x1d08ca
    });
    var _0x183cf7 = _0x239f85 && Array.isArray(_0x239f85.sourceTags) ? _0x239f85.sourceTags.slice() : [];
    if (_0x177313.cloudType && _0x183cf7.indexOf(_0x177313.cloudType) < 0) {
      _0x183cf7.push(_0x177313.cloudType);
    }
    var _0x657fcf = Object.assign({}, _0x239f85 || {}, {
      contentId: _0x3fc1d8.contentId,
      baseType: _0x3fc1d8.type,
      mediaType: _0x3fc1d8.type,
      genres: _0x239f85 && _0x239f85.genres || _0x2762ab.genres || "",
      sourceTags: _0x183cf7,
      userTags: _0x239f85 && Array.isArray(_0x239f85.userTags) ? _0x239f85.userTags.slice() : [],
      confidence: 1,
      lockedByUser: true,
      updatedAt: _0x1d08ca
    });
    await _0x23465c(_0x177313, _0x84b7df, {
      mediaFiles: [_0x284f7f],
      fileMatches: [_0x2af8a1],
      classifications: [_0x657fcf]
    }, _0x177313, [_0x1df7b6(_0x177313.fileKey, _0x179667), _0x570f08("contents", _0x3fc1d8.contentId, _0x2762ab, ["updatedAt", "provider", "providerId", "mediaType"]), _0x570f08("classifications", _0x3fc1d8.contentId, _0x239f85, ["updatedAt", "baseType", "mediaType", "lockedByUser"])]);
    return {
      file: _0x284f7f,
      match: _0x2af8a1,
      classification: _0x657fcf,
      changed: true
    };
  }
  async function _0x272290(_0xcbe41a, _0x35584f) {
    if (!_0xcbe41a || !_0xcbe41a.fileKey) {
      return false;
    }
    if (!_0x246f0b || typeof _0x246f0b.mutateManyMulti !== "function") {
      throw new Error("atomic_library_mutation_unavailable");
    }
    var _0x5c1401 = _0xcbe41a.fileKey;
    var _0x14bc95 = await _0x246f0b.get("fileMatches", _0x5c1401);
    var _0x4b5ee9 = "identify::" + _0x5c1401;
    var _0x18460a = await _0x246f0b.get("identifyJobs", _0x4b5ee9);
    var _0x368cd3 = _0x35584f ? await _0x246f0b.get("userOverrides", _0x5c1401) : null;
    var _0x47a684 = [];
    var _0x93e69a = Object.create(null);
    function _0x3ba2a2(_0x2491e3, _0x2286b8) {
      _0x2491e3 = _0x3f6833(_0x2491e3).trim();
      if (!_0x2491e3 || _0x47a684.indexOf(_0x2491e3) >= 0) {
        return;
      }
      _0x47a684.push(_0x2491e3);
      if (_0x2286b8) {
        _0x93e69a[_0x2491e3] = _0x2286b8;
      }
    }
    if (_0x35584f) {
      if (typeof _0x246f0b.byIndex === "function") {
        var _0x18adc0 = await _0x246f0b.byIndex("displayAliases", "fileKey", _0x5c1401);
        (_0x18adc0 || []).forEach(function (_0x576743) {
          if (_0x576743 && _0x576743.aliasKey) {
            _0x3ba2a2(_0x576743.aliasKey, _0x576743);
          }
        });
      }
      var _0x4275eb = "";
      if (_0x57f039.PolarisAliasStore && typeof _0x57f039.PolarisAliasStore.keyFor === "function") {
        _0x4275eb = _0x57f039.PolarisAliasStore.keyFor(_0xcbe41a.path, _0xcbe41a.sourceKey || _0xcbe41a.sourceId, _0xcbe41a.cloudType) || "";
      } else if (_0x57f039.PolarisScrapeModel && typeof _0x57f039.PolarisScrapeModel.makeAliasKey === "function") {
        _0x4275eb = _0x57f039.PolarisScrapeModel.makeAliasKey(_0xcbe41a.path, _0xcbe41a.sourceKey || _0xcbe41a.sourceId, _0xcbe41a.cloudType) || "";
      }
      if (_0x4275eb) {
        _0x3ba2a2(_0x4275eb, _0x93e69a[_0x4275eb] || (await _0x246f0b.get("displayAliases", _0x4275eb)));
      }
      if (_0x47a684.length && (!_0x57f039.PolarisAliasStore || typeof _0x57f039.PolarisAliasStore.acceptCommitted !== "function")) {
        throw new Error("canonical_alias_store_unavailable");
      }
    }
    var _0x377f93 = {
      mediaFiles: [_0x5c1401],
      fileMatches: [_0x5c1401],
      identifyJobs: [_0x4b5ee9]
    };
    var _0x38e6a3 = [_0x6027cf(_0xcbe41a, _0x5c1401), _0x1df7b6(_0x5c1401, _0x14bc95), _0x570f08("identifyJobs", _0x4b5ee9, _0x18460a, ["updatedAt", "status", "fileKey"])];
    if (_0x35584f) {
      _0x377f93.userOverrides = [_0x5c1401];
      _0x38e6a3.push(_0x54bef0(_0x5c1401, _0x368cd3));
      if (_0x47a684.length) {
        _0x377f93.displayAliases = _0x47a684.slice();
      }
      _0x47a684.forEach(function (_0x5a7e3d) {
        _0x38e6a3.push(_0x570f08("displayAliases", _0x5a7e3d, _0x93e69a[_0x5a7e3d] || null, ["updatedAt", "alias", "editBatchId"]));
      });
    }
    try {
      await _0x246f0b.mutateManyMulti({
        deletes: _0x377f93,
        guards: _0x38e6a3
      });
      if (_0x47a684.length) {
        _0x57f039.PolarisAliasStore.acceptCommitted([], _0x47a684);
      }
      return true;
    } catch (_0x184ac1) {
      if (_0x3f9170(_0x184ac1)) {
        return false;
      }
      throw _0x184ac1;
    }
  }
  async function _0x2a1ca8(_0x34f317) {
    if (!_0x34f317 || !_0x34f317.fileKey) {
      return false;
    }
    try {
      await _0x246f0b.mutateManyMulti({
        deletes: {
          fileMatches: [_0x34f317.fileKey]
        },
        guards: [_0x1df7b6(_0x34f317.fileKey, _0x34f317)]
      });
      return true;
    } catch (_0x3bae6d) {
      if (_0x3f9170(_0x3bae6d)) {
        return false;
      }
      throw _0x3bae6d;
    }
  }
  async function _0x524c5f(_0x3ede3f, _0x402290, _0x42b1ef, _0x3f9703, _0x5f18fe) {
    var _0x528c1e = {};
    if (_0x3ede3f === "mediaFiles") {
      _0x3f9703 = Object.assign({}, _0x3f9703, {
        mediaRevision: _0x1c1f1e(_0x42b1ef)
      });
    }
    _0x528c1e[_0x3ede3f] = [_0x3f9703];
    try {
      await _0x246f0b.mutateManyMulti({
        puts: _0x528c1e,
        guards: [_0x570f08(_0x3ede3f, _0x402290, _0x42b1ef, _0x5f18fe || ["updatedAt"])]
      });
      return true;
    } catch (_0x1fb589) {
      if (_0x3f9170(_0x1fb589)) {
        return false;
      }
      throw _0x1fb589;
    }
  }
  async function _0x5b1f08(_0xaaf4c2) {
    if (!_0xaaf4c2 || !_0xaaf4c2.contentId) {
      return false;
    }
    var _0x2c3180 = _0xaaf4c2.contentId;
    var _0xb77e72 = await _0x246f0b.byIndex("userOverrides", "contentId", _0x2c3180);
    if ((_0xb77e72 || []).some(function (_0x21d150) {
      return _0x21d150 && _0x21d150.lockedByUser === true;
    })) {
      return false;
    }
    var _0x3c30c6 = await _0x246f0b.get("classifications", _0x2c3180);
    try {
      await _0x246f0b.mutateManyMulti({
        deletes: {
          contents: [_0x2c3180],
          classifications: [_0x2c3180]
        },
        guards: [_0x570f08("contents", _0x2c3180, _0xaaf4c2, ["updatedAt", "provider", "providerId", "poster"]), _0x570f08("classifications", _0x2c3180, _0x3c30c6, ["updatedAt", "baseType", "mediaType", "lockedByUser"])]
      });
      return true;
    } catch (_0x36380c) {
      if (_0x3f9170(_0x36380c)) {
        return false;
      }
      throw _0x36380c;
    }
  }
  async function _0x4fc6ee(_0x49a014) {
    if (!_0x49a014 || !_0x49a014.fileKey) {
      return false;
    }
    var _0x427dd3 = _0x49a014.fileKey;
    var _0x307e65 = await _0x246f0b.get("fileMatches", _0x427dd3);
    var _0x45c11f = await _0x246f0b.get("userOverrides", _0x427dd3);
    if (_0x45c11f && _0x45c11f.lockedByUser === true) {
      return false;
    }
    var _0x206acf = Object.assign({}, _0x49a014, {
      contentId: "",
      mediaRevision: _0x1c1f1e(_0x49a014)
    });
    try {
      await _0x246f0b.mutateManyMulti({
        puts: {
          mediaFiles: [_0x206acf]
        },
        deletes: {
          fileMatches: [_0x427dd3]
        },
        guards: [_0x6027cf(_0x49a014, _0x427dd3), _0x1df7b6(_0x427dd3, _0x307e65), _0x54bef0(_0x427dd3, _0x45c11f)]
      });
      return true;
    } catch (_0x296c23) {
      if (_0x3f9170(_0x296c23)) {
        return false;
      }
      throw _0x296c23;
    }
  }
  async function _0x2f3bb2(_0x56fd3e, _0x48e0b1) {
    if (!_0x56fd3e || !_0x56fd3e.fileKey) {
      return false;
    }
    var _0x4c6ea9 = _0x56fd3e.fileKey;
    var _0xbc6c4a = "identify::" + _0x4c6ea9;
    var _0x40a911 = await _0x246f0b.get("fileMatches", _0x4c6ea9);
    var _0x1d27a9 = await _0x246f0b.get("identifyJobs", _0xbc6c4a);
    var _0x21c64a = await _0x246f0b.get("userOverrides", _0x4c6ea9);
    if (!_0x48e0b1 && _0x21c64a && _0x21c64a.lockedByUser === true) {
      return "locked";
    }
    if (!_0x40a911 && !_0x1d27a9 && !_0x3f6833(_0x56fd3e.contentId) && (!_0x48e0b1 || !_0x21c64a)) {
      return "noop";
    }
    var _0x1ce71c = Object.assign({}, _0x56fd3e, {
      contentId: "",
      mediaRevision: _0x1c1f1e(_0x56fd3e)
    });
    var _0x24f43d = {
      fileMatches: [_0x4c6ea9],
      identifyJobs: [_0xbc6c4a]
    };
    var _0x56526a = [_0x6027cf(_0x56fd3e, _0x4c6ea9), _0x1df7b6(_0x4c6ea9, _0x40a911), _0x570f08("identifyJobs", _0xbc6c4a, _0x1d27a9, ["updatedAt", "status", "fileKey"])];
    if (_0x48e0b1) {
      _0x24f43d.userOverrides = [_0x4c6ea9];
      _0x56526a.push(_0x54bef0(_0x4c6ea9, _0x21c64a));
    }
    try {
      await _0x246f0b.mutateManyMulti({
        puts: {
          mediaFiles: [_0x1ce71c]
        },
        deletes: _0x24f43d,
        guards: _0x56526a
      });
      return true;
    } catch (_0x2fdd65) {
      if (_0x3f9170(_0x2fdd65)) {
        return false;
      }
      throw _0x2fdd65;
    }
  }
  function _0x2e1a47(_0x2e54dd, _0x557b5a, _0x482116, _0x2d2395, _0x244edf, _0x33acf6) {
    if (!_0x1aefad(_0x557b5a)) {
      return null;
    }
    var _0x1359ca = _0x557b5a.episodeMappingLockedByUser === true || _0x557b5a._episodeMappingExplicit === true;
    var _0x16cba4 = _0x557b5a.episodeSpec || null;
    if (_0x16cba4 && _0x57f039.PolarisScrapeModel && typeof _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
      _0x16cba4 = _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec(_0x16cba4);
    }
    return {
      overrideKey: _0x2e54dd.fileKey,
      fileKey: _0x2e54dd.fileKey,
      contentId: _0x482116,
      provider: "tmdb",
      providerId: _0x557b5a.id,
      mediaType: _0x2d2395,
      title: _0x244edf || _0x2e54dd.title || _0x2e54dd.name || "",
      lockedByUser: true,
      episodeSpec: _0x1359ca ? _0x16cba4 : null,
      episodeMappingLockedByUser: _0x1359ca,
      updatedAt: _0x33acf6 || _0x23d97c()
    };
  }
  async function _0x3fab82(_0x51af49, _0x54156a, _0x42e554, _0x17bd67, _0x1d5d66) {
    var _0x2c512e = _0x51af49 || {};
    var _0x1ecbbc = _0x54156a || {};
    var _0x4f32ae = /^tmdb:(movie|tv):(\d+)$/.exec(_0x3f6833(_0x42e554));
    var _0x4a4a06 = _0x3f6833(_0x17bd67 || _0x1ecbbc.type || _0x1ecbbc.mediaType || _0x4f32ae && _0x4f32ae[1]);
    var _0x5349f3 = Number(_0x1ecbbc.id ?? (_0x4f32ae && _0x4f32ae[2]));
    if (_0x4a4a06 !== "movie" && _0x4a4a06 !== "tv" || !_0x5de5e7.validProviderId(_0x5349f3)) {
      return {
        ok: false,
        error: "invalid_tmdb_identity"
      };
    }
    var _0x24eac7 = {
      fileKeys: _0x2c512e.fileKey ? [_0x2c512e.fileKey] : [],
      path: _0x2c512e.path || "",
      cloudType: _0x2c512e.cloudType || "",
      sourceKey: _0x2c512e.sourceKey || _0x2c512e.sourceId || "",
      type: _0x4a4a06,
      tmdbId: _0x5349f3,
      title: _0x1d5d66 || _0x1ecbbc.title || _0x2c512e.title || _0x2c512e.name || "",
      year: _0x1ecbbc.year || _0x2c512e.year || "",
      poster: _0x1ecbbc.poster || "",
      backdrop: _0x1ecbbc.backdrop || "",
      overview: _0x1ecbbc.overview || "",
      genres: _0x1ecbbc.genres || _0x1ecbbc.genre || "",
      rating: _0x1ecbbc.rating || "",
      runtime: _0x1ecbbc.runtime || "",
      clearAlias: false,
      refreshDetails: true,
      provenance: "legacy-save-manual-adapter-v2"
    };
    if (_0x1ecbbc.episodeMappingLockedByUser === true || _0x1ecbbc._episodeMappingExplicit === true) {
      _0x24eac7.episodeSpec = _0x1ecbbc.episodeSpec || null;
      _0x24eac7.episodeMetadataItem = {
        episodeStill: _0x1ecbbc.episodeStill || "",
        episodeName: _0x1ecbbc.episodeName || "",
        episodeOverview: _0x1ecbbc.episodeOverview || ""
      };
    }
    return _0x4b6015(_0x24eac7);
  }
  function _0x58d96d(_0x2486a4) {
    return _0x2486a4 === "ambiguous" || _0x2486a4 === "invalid_authority" || _0x2486a4 === "rejected";
  }
  async function _0x3da7ef(_0x370d0f, _0x4f8788, _0x18bf2e, _0x4b4860, _0x561610, _0x532a4b, _0x21081c, _0x3bad8f) {
    var _0x1ca68e = _0x18bf2e || {};
    var _0x4bde09 = _0x58d96d(_0x1ca68e.status) ? _0x1ca68e.status : "no_match";
    var _0x350f1e = _0x4f8788 || _0x1ca68e.reason || "empty_result";
    var _0x4aa104 = "local:other:" + _0x42ac8f(_0x370d0f.fileKey || _0x370d0f.path || _0x370d0f.name || _0x23d97c());
    var _0x22ebd1 = _0x370d0f.title || _0x370d0f.parsedTitle || _0xf6eff5(_0x370d0f.name || _0x195c30(_0x370d0f.path)) || _0x370d0f.name || "";
    var _0x207080 = _0x23d97c();
    var _0x37dd65 = _0x532a4b !== undefined ? _0x532a4b : await _0x246f0b.get("mediaFiles", _0x370d0f.fileKey);
    if (!_0x37dd65) {
      throw new Error("media_file_missing");
    }
    var _0xba1925 = Object.assign({}, _0x37dd65);
    var _0x90d776 = await _0x246f0b.get("contents", _0x4aa104);
    var _0xa003e1 = _0x21081c !== undefined ? _0x21081c : await _0x246f0b.get("fileMatches", _0x370d0f.fileKey);
    var _0x13ed6a = await _0x246f0b.get("classifications", _0x4aa104);
    var _0x2a8895 = Object.assign({}, _0x90d776 || {}, {
      contentId: _0x4aa104,
      provider: "local",
      providerId: _0x370d0f.fileKey,
      mediaType: "other",
      title: _0x22ebd1,
      displayTitle: _0x22ebd1,
      year: _0x370d0f.year || _0x90d776 && _0x90d776.year || "",
      overview: _0x90d776 && _0x90d776.overview || "",
      genres: "其他",
      rating: _0x90d776 && _0x90d776.rating || "",
      runtime: _0x90d776 && _0x90d776.runtime || "",
      poster: _0x90d776 && _0x90d776.poster || "",
      backdrop: _0x90d776 && _0x90d776.backdrop || "",
      season: _0x370d0f.season,
      episode: _0x370d0f.episode,
      matchStatus: _0x4bde09,
      matchReason: _0x350f1e,
      decisionScore: Number(_0x1ca68e.score || 0),
      decisionMargin: Number(_0x1ca68e.margin || 0),
      decisionCandidates: Array.isArray(_0x1ca68e.candidates) ? _0x1ca68e.candidates.slice(0, 5) : [],
      updatedAt: _0x207080
    });
    var _0x1084c7 = Object.assign({}, _0xa003e1 || {}, {
      fileKey: _0x370d0f.fileKey,
      contentId: _0x4aa104,
      status: _0x4bde09,
      reason: _0x350f1e,
      provider: "local",
      confidence: Number(_0x1ca68e.score || 0),
      decisionScore: Number(_0x1ca68e.score || 0),
      decisionMargin: Number(_0x1ca68e.margin || 0),
      decisionCandidates: Array.isArray(_0x1ca68e.candidates) ? _0x1ca68e.candidates.slice(0, 5) : [],
      decisionSource: _0x3f6833(_0x1ca68e.source || ""),
      nfoStatus: _0x3f6833(_0x1ca68e.nfoStatus || ""),
      retryAfter: _0x4bde09 === "no_match" ? _0x207080 + _0x1b1c73().noMatchRetryMs : 0,
      updatedAt: _0x207080
    });
    var _0x47a40a = _0x13ed6a && Array.isArray(_0x13ed6a.sourceTags) ? _0x13ed6a.sourceTags.slice() : [];
    if (_0x370d0f.cloudType && _0x47a40a.indexOf(_0x370d0f.cloudType) < 0) {
      _0x47a40a.push(_0x370d0f.cloudType);
    }
    var _0x1c2fe4 = Object.assign({}, _0x13ed6a || {}, {
      contentId: _0x4aa104,
      baseType: "other",
      mediaType: "other",
      genres: "其他",
      sourceTags: _0x47a40a,
      userTags: _0x13ed6a && Array.isArray(_0x13ed6a.userTags) ? _0x13ed6a.userTags.slice() : [],
      confidence: _0x13ed6a && _0x13ed6a.lockedByUser === true ? 1 : 0,
      lockedByUser: !!_0x13ed6a && _0x13ed6a.lockedByUser === true,
      updatedAt: _0x207080
    });
    var _0x15f54d = Object.assign({}, _0xba1925, {
      contentId: _0x4aa104,
      mediaRevision: _0x1c1f1e(_0x37dd65),
      updatedAt: _0x207080
    });
    var _0x3ecf9f = {
      contents: [_0x2a8895],
      fileMatches: [_0x1084c7],
      classifications: [_0x1c2fe4],
      mediaFiles: [_0x15f54d]
    };
    if (_0x561610) {
      _0x3ecf9f.identifyJobs = [_0x561610];
    }
    var _0x21d9a7 = [_0x570f08("contents", _0x4aa104, _0x90d776, ["updatedAt", "provider", "providerId", "mediaType"]), _0x1df7b6(_0x370d0f.fileKey, _0xa003e1), _0x570f08("classifications", _0x4aa104, _0x13ed6a, ["updatedAt", "baseType", "mediaType", "lockedByUser"])];
    if (_0x561610 && _0x561610.jobId) {
      _0x21d9a7.push(_0x570f08("identifyJobs", _0x561610.jobId, _0x3bad8f, ["updatedAt", "status", "fileKey"]));
    }
    await _0x23465c(_0x370d0f, _0x4b4860, _0x3ecf9f, _0x37dd65, _0x21d9a7);
    return _0x2a8895;
  }
  function _0xbdeaf3(_0x33f9db, _0x32d9c6, _0x39eb61) {
    var _0x3d0708 = Object.assign({}, _0x33f9db || {});
    var _0x462c8c = _0x32d9c6 || {};
    var _0x3944e9 = _0x39eb61 || {};
    var _0x1ef6ea = _0x462c8c.episodeSpec || _0x3944e9.episodeSpec || null;
    var _0x521f18 = _0x1ef6ea && Array.isArray(_0x1ef6ea.episodes) ? _0x1ef6ea.episodes : [];
    _0x3d0708._fileEpisodeProjection = true;
    _0x3d0708.episodeSpec = _0x1ef6ea;
    _0x3d0708.episodeMappingStatus = _0x3f6833(_0x462c8c.episodeMappingStatus || "");
    _0x3d0708.episodeMappingReason = _0x3f6833(_0x462c8c.episodeMappingReason || "");
    _0x3d0708.episodeItems = Array.isArray(_0x462c8c.episodeItems) ? _0x462c8c.episodeItems.slice() : [];
    _0x3d0708.season = _0x462c8c.resolvedSeason ?? (_0x1ef6ea && _0x1ef6ea.orderMode === "aired" && _0x1ef6ea.season != null ? _0x1ef6ea.season : _0x3944e9.season);
    _0x3d0708.episode = _0x462c8c.resolvedEpisode ?? (_0x521f18.length ? _0x521f18[0] : _0x3944e9.episode);
    _0x3d0708.episodeStill = _0x3f6833(_0x462c8c.episodeStill || "");
    _0x3d0708.episodeName = _0x3f6833(_0x462c8c.episodeName || "");
    _0x3d0708.episodeOverview = _0x3f6833(_0x462c8c.episodeOverview || "");
    _0x3d0708.seasonPoster = _0x3f6833(_0x462c8c.seasonPoster || "");
    return _0x3d0708;
  }
  function _0xec734e(_0x395951, _0x14364c, _0x372d90) {
    var _0x28dd38 = _0x395951 && _0x395951.identity;
    var _0x3e8da3 = _0x395951 && _0x395951.override;
    var _0x27a2b5 = _0x372d90 || {};
    if (!_0x28dd38) {
      return null;
    }
    return {
      contentId: _0x28dd38.contentId,
      provider: "tmdb",
      providerId: _0x28dd38.id,
      mediaType: _0x28dd38.type,
      title: _0x3f6833(_0x3e8da3 && _0x3e8da3.title || _0x14364c && (_0x14364c.title || _0x14364c.parsedTitle || _0x14364c.name) || ""),
      displayTitle: _0x3f6833(_0x3e8da3 && _0x3e8da3.title || _0x14364c && (_0x14364c.title || _0x14364c.parsedTitle || _0x14364c.name) || ""),
      matchMode: _0x395951.locked ? "manual" : "id-repair",
      lockedByUser: _0x395951.locked === true,
      identityRepairPending: true,
      reviewStatus: _0x3f6833(_0x27a2b5.reviewStatus || ""),
      reviewReason: _0x3f6833(_0x27a2b5.reviewReason || ""),
      retryAfter: Number(_0x27a2b5.retryAfter || 0),
      episodeSpec: _0x3e8da3 && _0x3e8da3.episodeMappingLockedByUser === true ? _0x3e8da3.episodeSpec || null : _0x14364c && _0x14364c.episodeSpec || _0x27a2b5.episodeSpec || null,
      episodeMappingStatus: _0x3f6833(_0x27a2b5.episodeMappingStatus || "")
    };
  }
  async function _0x2859a9(_0x3837a5, _0x616297, _0x9e745b, _0x5a208b, _0x17aa23, _0x5328b6, _0x46c521) {
    if (!_0x5328b6 || !_0x5328b6.identity || !_0x17aa23) {
      return null;
    }
    var _0x30091b = _0x5328b6.identity;
    var _0x5728ae = _0x46c521 || {};
    var _0x4244e9 = _0x3f6833(_0x5728ae.status || "transient_fail");
    var _0x203999 = _0x3f6833(_0x5728ae.reason || "identity_content_repair_unresolved");
    var _0x4be535 = _0x4244e9 === "transient_fail";
    var _0x16b2a4 = _0x23d97c();
    var _0x4ee98f = _0x16b2a4 + (_0x4be535 ? _0x1b1c73().netRetryMs : _0x1b1c73().noMatchRetryMs);
    var _0x360f0 = Object.assign({}, _0x5a208b || {}, {
      fileKey: _0x3837a5.fileKey,
      contentId: _0x30091b.contentId,
      status: "matched",
      provider: "tmdb",
      providerId: _0x30091b.id,
      mediaType: _0x30091b.type,
      confidence: _0x5328b6.locked ? 1 : Number(_0x5a208b && _0x5a208b.confidence || 1),
      reason: _0x5328b6.locked ? "manual" : _0x3f6833(_0x5a208b && _0x5a208b.reason || "verified_identity"),
      decisionStatus: "accepted",
      reviewMode: "content_repair",
      reviewStatus: _0x4244e9,
      reviewReason: _0x203999,
      repairStatus: _0x4be535 ? "deferred" : "review",
      retryAfter: _0x4ee98f,
      updatedAt: _0x16b2a4
    });
    var _0x1ca98e = {
      jobId: _0x17aa23.jobId,
      fileKey: _0x3837a5.fileKey,
      contentId: _0x30091b.contentId,
      status: _0x4be535 ? "deferred" : "review",
      reason: _0x203999,
      retryAfter: _0x4ee98f,
      updatedAt: _0x16b2a4
    };
    await _0x23465c(_0x3837a5, _0x616297, {
      fileMatches: [_0x360f0],
      identifyJobs: [_0x1ca98e]
    }, _0x9e745b, [_0x1df7b6(_0x3837a5.fileKey, _0x5a208b), _0x570f08("identifyJobs", _0x17aa23.jobId, _0x17aa23, ["updatedAt", "status", "fileKey"])]);
    return _0xec734e(_0x5328b6, _0x9e745b || _0x3837a5, _0x360f0);
  }
  async function _0x1ef84b(_0x2411f7, _0x474445, _0x4b7ec2, _0x3e0b87, _0x45c42a, _0x225620, _0xf8cef5, _0x2880e3) {
    if (!_0x3e0b87 || _0x3e0b87.status !== "matched" || _0x3e0b87.decisionStatus !== "accepted" || !_0x225620) {
      return null;
    }
    var _0x464a4e = _0xf8cef5 || {};
    var _0x529564 = _0x3f6833(_0x464a4e.status || "transient_fail");
    var _0x31d03c = _0x3f6833(_0x464a4e.reason || "review_unresolved");
    var _0x2dfb21 = _0x529564 === "transient_fail";
    var _0x647170 = _0x23d97c();
    var _0x54b1ae = _0x2dfb21 ? _0x647170 + _0x1b1c73().netRetryMs : _0x2880e3 ? 0 : _0x647170 + _0x1b1c73().noMatchRetryMs;
    var _0x1c8e5f = Object.assign({}, _0x3e0b87, {
      reviewMode: _0x2880e3 ? "episode_mapping" : "identity",
      reviewStatus: _0x529564,
      reviewReason: _0x31d03c,
      reviewUpdatedAt: _0x647170,
      retryAfter: _0x54b1ae,
      updatedAt: _0x647170
    });
    if (_0x2880e3) {
      _0x1c8e5f.episodeMappingStatus = _0x2dfb21 ? "lookup_failed" : "review_required";
      _0x1c8e5f.episodeMappingReason = _0x2dfb21 ? _0x31d03c : "accepted_identity_refresh_" + _0x31d03c;
    }
    var _0x3baf37 = {
      jobId: _0x45c42a.jobId,
      fileKey: _0x2411f7.fileKey,
      contentId: _0x3e0b87.contentId,
      status: _0x2dfb21 ? "deferred" : "review",
      reason: _0x31d03c,
      retryAfter: _0x54b1ae,
      updatedAt: _0x647170
    };
    await _0x23465c(_0x2411f7, _0x474445, {
      fileMatches: [_0x1c8e5f],
      identifyJobs: [_0x3baf37]
    }, _0x4b7ec2, [_0x1df7b6(_0x2411f7.fileKey, _0x3e0b87), _0x570f08("identifyJobs", _0x45c42a.jobId, _0x45c42a, ["updatedAt", "status", "fileKey"])]);
    return _0xbdeaf3(_0x225620, _0x1c8e5f, _0x4b7ec2 || _0x2411f7);
  }
  var _0x40feb2 = Object.create(null);
  async function _0x359ab5(_0x26fb31, _0x1be7e2, _0x1bcb77) {
    var _0x5501c3 = _0x26fb31 && _0x26fb31.fileKey;
    if (!_0x5501c3) {
      return _0x288515(_0x26fb31, _0x1be7e2, _0x1bcb77);
    }
    if (_0x40feb2[_0x5501c3]) {
      return _0x40feb2[_0x5501c3];
    }
    var _0x4e6189 = _0x288515(_0x26fb31, _0x1be7e2, _0x1bcb77);
    _0x40feb2[_0x5501c3] = _0x4e6189;
    try {
      return await _0x4e6189;
    } finally {
      delete _0x40feb2[_0x5501c3];
    }
  }
  async function _0x288515(_0x1fd6b2, _0xac8c24, _0x569d13) {
    if (!_0x1fd6b2 || !_0x1fd6b2.fileKey) {
      return null;
    }
    var _0x3d0eb1 = _0x1b1c73();
    var _0x2333c8 = "identify::" + _0x1fd6b2.fileKey;
    var _0x46a04c = await _0x246f0b.get("fileMatches", _0x1fd6b2.fileKey);
    var _0x1d24b9 = await _0x246f0b.get("mediaFiles", _0x1fd6b2.fileKey);
    if (!_0x1d24b9) {
      return null;
    }
    _0x1fd6b2 = Object.assign({}, _0x1fd6b2, _0x1d24b9);
    var _0x14c0b8 = null;
    var _0x58025d = false;
    var _0x343956 = "";
    var _0xa874a7 = false;
    var _0x128986 = null;
    var _0x337817 = null;
    var _0x511ce1 = await _0x246f0b.get("userOverrides", _0x1fd6b2.fileKey);
    if (_0x511ce1 && _0x511ce1.lockedByUser === true) {
      var _0xebcdd9 = _0xa86d2b(_0x511ce1);
      if (_0xebcdd9) {
        var _0x3cf86a = _0xebcdd9.contentId;
        var _0x1afcda = await _0x246f0b.get("contents", _0x3cf86a);
        if (_0x490a7e(_0x1afcda, _0xebcdd9)) {
          var _0xda7346 = await _0x3ca764(_0x1fd6b2, _0x511ce1, _0x46a04c, _0x1afcda, _0xebcdd9);
          return _0xbdeaf3(_0x1afcda, _0xda7346.match, _0xda7346.file);
        }
        _0x337817 = {
          identity: _0xebcdd9,
          override: _0x511ce1,
          locked: true,
          reason: "locked_identity_content_repair"
        };
        _0x128986 = {
          id: _0xebcdd9.id,
          type: _0xebcdd9.type,
          episodeSpec: _0x511ce1.episodeMappingLockedByUser === true ? _0x511ce1.episodeSpec || null : _0x1fd6b2.episodeSpec || _0x46a04c && _0x46a04c.episodeSpec || null,
          season: _0x1fd6b2.season,
          episode: _0x1fd6b2.episode
        };
        _0x1fd6b2.identityLockedByUser = true;
        if (_0x511ce1.episodeMappingLockedByUser === true) {
          _0x1fd6b2.episodeMappingLockedByUser = true;
          _0x1fd6b2.episodeSpec = _0x511ce1.episodeSpec || null;
        }
        if (!_0xac8c24 && _0x46a04c && _0x3f6833(_0x46a04c.contentId) === _0x3cf86a && _0x46a04c.retryAfter && Number(_0x46a04c.retryAfter) > _0x23d97c()) {
          return _0xec734e(_0x337817, _0x1fd6b2, _0x46a04c);
        }
      } else {
        return {
          contentId: null,
          mediaType: "other",
          matchStatus: "invalid_authority",
          matchReason: "locked_override_identity_invalid",
          lockedByUser: true
        };
      }
    }
    if (!_0x337817 && _0x46a04c && _0x46a04c.status === "matched") {
      _0x14c0b8 = _0x46a04c.contentId ? await _0x246f0b.get("contents", _0x46a04c.contentId) : null;
      _0x58025d = await _0x2486d2(_0x1fd6b2.fileKey, _0x46a04c, undefined, _0x14c0b8);
      if (!_0x58025d && _0x46a04c.decisionStatus === "accepted") {
        var _0x118a9f = _0x705274(_0x46a04c);
        if (_0x118a9f) {
          _0x337817 = {
            identity: _0x118a9f,
            override: null,
            locked: false,
            reason: "accepted_identity_content_repair"
          };
          _0x128986 = {
            id: _0x118a9f.id,
            type: _0x118a9f.type,
            episodeSpec: _0x1fd6b2.episodeSpec || _0x46a04c.episodeSpec || null,
            season: _0x1fd6b2.season ?? _0x46a04c.resolvedSeason,
            episode: _0x1fd6b2.episode ?? _0x46a04c.resolvedEpisode
          };
          if (!_0xac8c24 && _0x46a04c.retryAfter && Number(_0x46a04c.retryAfter) > _0x23d97c()) {
            return _0xec734e(_0x337817, _0x1fd6b2, _0x46a04c);
          }
        }
      }
      _0x343956 = _0x337817 ? "" : _0xac8c24 ? "forced_identity_review" : _0x3b268c(_0x46a04c, _0x1fd6b2);
      if (_0x58025d && !_0x343956) {
        if (!_0x46a04c.contentId) {
          return _0x46a04c;
        }
        if (_0x14c0b8) {
          return _0xbdeaf3(_0x14c0b8, _0x46a04c, _0x1fd6b2);
        } else {
          return _0x46a04c;
        }
      }
      _0xa874a7 = !_0x337817 && !!_0x58025d && !!_0x343956;
      if (_0xa874a7 && _0x343956 === "episode_mapping_retry") {
        var _0x557d11 = _0x705274(_0x46a04c);
        if (_0x557d11) {
          _0x128986 = {
            id: _0x557d11.id,
            type: _0x557d11.type,
            episodeSpec: _0x1fd6b2.episodeSpec || _0x46a04c.episodeSpec || null,
            season: _0x1fd6b2.season ?? _0x46a04c.resolvedSeason,
            episode: _0x1fd6b2.episode ?? _0x46a04c.resolvedEpisode
          };
        }
      }
      try {
        console.log("[PolarisLibrary] matched 复审:", _0x1fd6b2.fileKey, _0x58025d ? _0x343956 : "missing accepted commit status");
      } catch (_0x5dad6f) {}
    }
    if (_0x46a04c && !_0xac8c24 && !_0x337817) {
      if (_0x58d96d(_0x46a04c.status)) {
        var _0xbd787f = await _0x3ef768(_0x1fd6b2.fileKey, _0x46a04c, _0x1d24b9);
        if (_0xbd787f) {
          return _0xbd787f;
        }
        return await _0x3da7ef(_0x1fd6b2, _0x46a04c.reason || "stored_review_inconsistent", {
          status: _0x46a04c.status,
          reason: _0x46a04c.reason || "stored_review_inconsistent",
          score: Number(_0x46a04c.decisionScore || _0x46a04c.confidence || 0),
          margin: Number(_0x46a04c.decisionMargin || 0),
          candidates: Array.isArray(_0x46a04c.decisionCandidates) ? _0x46a04c.decisionCandidates : []
        }, _0x511ce1, null, _0x1d24b9, _0x46a04c);
      }
      if (_0x46a04c.status === "no_match") {
        if (_0x46a04c.retryAfter && Number(_0x46a04c.retryAfter) > _0x23d97c()) {
          var _0x531151 = await _0x3ef768(_0x1fd6b2.fileKey, _0x46a04c, _0x1d24b9);
          if (_0x531151) {
            return _0x531151;
          }
          return await _0x3da7ef(_0x1fd6b2, _0x46a04c.reason || "empty_result", null, _0x511ce1, null, _0x1d24b9, _0x46a04c);
        }
      } else if (_0x46a04c.retryAfter && Number(_0x46a04c.retryAfter) > _0x23d97c()) {
        return null;
      }
    }
    var _0x138fe2 = await _0x246f0b.get("identifyJobs", _0x2333c8);
    var _0x4d4510 = _0x23d97c();
    var _0x49bf2c = {
      jobId: _0x2333c8,
      fileKey: _0x1fd6b2.fileKey,
      sourceId: _0x1fd6b2.sourceId,
      status: "running",
      startedAt: _0x4d4510,
      updatedAt: _0x4d4510
    };
    await _0x23465c(_0x1fd6b2, _0x511ce1, {
      identifyJobs: [_0x49bf2c]
    }, _0x1d24b9, [_0x1df7b6(_0x1fd6b2.fileKey, _0x46a04c), _0x570f08("identifyJobs", _0x2333c8, _0x138fe2, ["updatedAt", "status", "fileKey"])]);
    async function _0x9f5a12(_0x4a3120) {
      return _0x2859a9(_0x1fd6b2, _0x511ce1, _0x1d24b9, _0x46a04c, _0x49bf2c, _0x337817, _0x4a3120);
    }
    if (typeof _0x57f039.cbGetTMDBInfo !== "function") {
      if (_0x337817) {
        return await _0x9f5a12({
          status: "transient_fail",
          reason: "cbGetTMDBInfo_unavailable"
        });
      }
      if (_0xa874a7) {
        return await _0x1ef84b(_0x1fd6b2, _0x511ce1, _0x1d24b9, _0x46a04c, _0x49bf2c, _0x14c0b8, {
          status: "transient_fail",
          reason: "cbGetTMDBInfo_unavailable"
        }, _0x343956 === "episode_mapping_retry");
      }
      await _0x23465c(_0x1fd6b2, _0x511ce1, {
        identifyJobs: [{
          jobId: _0x2333c8,
          fileKey: _0x1fd6b2.fileKey,
          status: "deferred",
          reason: "cbGetTMDBInfo_unavailable",
          retryAfter: _0x23d97c() + _0x3d0eb1.netRetryMs,
          updatedAt: _0x23d97c()
        }]
      }, _0x1d24b9, [_0x1df7b6(_0x1fd6b2.fileKey, _0x46a04c), _0x570f08("identifyJobs", _0x2333c8, _0x49bf2c, ["updatedAt", "status", "fileKey"])]);
      return null;
    }
    var _0x19774e = null;
    var _0x2c90c8 = 0;
    try {
      _0x2c90c8 = typeof _0x57f039 !== "undefined" && _0x57f039.__pwTmdbNetFail ? Number(_0x57f039.__pwTmdbNetFail) || 0 : 0;
    } catch (_0x7cab3b) {
      _0x2c90c8 = 0;
    }
    try {
      var _0xe11cae = await _0xeb65b5(_0x1fd6b2);
      var _0x13db59 = _0xe11cae.sourceKey;
      _0x19774e = await _0x57f039.cbGetTMDBInfo(_0xe11cae.name, _0x1fd6b2.path, _0xe11cae.explicitAlias === true, _0x13db59, _0x3d0eb1.parameterizedScrapeContext && _0x569d13 ? _0x569d13 : undefined, true, _0x1fd6b2.cloudType || "", _0x128986);
    } catch (_0x2349d0) {
      var _0x3e98ae = _0x23d97c() + _0x3d0eb1.netRetryMs;
      if (_0x337817) {
        return await _0x9f5a12({
          status: "transient_fail",
          reason: _0x2349d0 && _0x2349d0.message || "tmdb_error"
        });
      }
      if (_0xa874a7) {
        return await _0x1ef84b(_0x1fd6b2, _0x511ce1, _0x1d24b9, _0x46a04c, _0x49bf2c, _0x14c0b8, {
          status: "transient_fail",
          reason: _0x2349d0 && _0x2349d0.message || "tmdb_error"
        }, _0x343956 === "episode_mapping_retry");
      }
      await _0x23465c(_0x1fd6b2, _0x511ce1, {
        fileMatches: [{
          fileKey: _0x1fd6b2.fileKey,
          status: "transient_fail",
          reason: _0x2349d0 && _0x2349d0.message || "tmdb_error",
          retryAfter: _0x3e98ae,
          updatedAt: _0x23d97c()
        }],
        identifyJobs: [{
          jobId: _0x2333c8,
          fileKey: _0x1fd6b2.fileKey,
          status: "error",
          reason: _0x2349d0 && _0x2349d0.message || "tmdb_error",
          retryAfter: _0x3e98ae,
          updatedAt: _0x23d97c()
        }]
      }, _0x1d24b9, [_0x1df7b6(_0x1fd6b2.fileKey, _0x46a04c), _0x570f08("identifyJobs", _0x2333c8, _0x49bf2c, ["updatedAt", "status", "fileKey"])]);
      return null;
    }
    if (_0x19774e && _0x19774e.id != null && !_0x5de5e7.isAcceptedIdentity(_0x19774e)) {
      _0x19774e = _0x5de5e7.toUnresolvedResult({
        status: "rejected",
        reason: "identity_missing_commit_status",
        score: Number(_0x19774e._decisionScore || _0x19774e._matchScore || _0x19774e._confidence || 0),
        margin: Number(_0x19774e._decisionMargin || 0),
        candidates: Array.isArray(_0x19774e._decisionCandidates) ? _0x19774e._decisionCandidates.slice(0, 5) : []
      }, {
        _source: _0x19774e._source || "library-commit-gate"
      });
    }
    var _0x345ca9 = _0x3f6833(_0x19774e && _0x19774e._decisionStatus);
    var _0x513fe3 = _0x5de5e7.isUnresolved(_0x19774e);
    if (_0x513fe3) {
      var _0x33fac6 = _0x3f6833(_0x19774e._decisionReason || "unresolved_identity");
      var _0x4c93b0 = {
        status: _0x345ca9,
        reason: _0x33fac6,
        score: Number(_0x19774e._decisionScore || 0),
        margin: Number(_0x19774e._decisionMargin || 0),
        candidates: Array.isArray(_0x19774e._decisionCandidates) ? _0x19774e._decisionCandidates.slice(0, 5) : [],
        source: _0x19774e._source || "",
        nfoStatus: _0x19774e._nfoOutcome && _0x19774e._nfoOutcome.status || ""
      };
      if (_0x337817) {
        return await _0x9f5a12(_0x4c93b0);
      }
      if (_0xa874a7) {
        return await _0x1ef84b(_0x1fd6b2, _0x511ce1, _0x1d24b9, _0x46a04c, _0x49bf2c, _0x14c0b8, _0x4c93b0, _0x343956 === "episode_mapping_retry");
      }
      if (_0x345ca9 === "transient_fail") {
        var _0x28b21e = _0x23d97c() + _0x3d0eb1.netRetryMs;
        await _0x23465c(_0x1fd6b2, _0x511ce1, {
          fileMatches: [{
            fileKey: _0x1fd6b2.fileKey,
            status: "transient_fail",
            reason: _0x33fac6,
            provider: "local",
            decisionSource: _0x3f6833(_0x4c93b0.source),
            nfoStatus: _0x3f6833(_0x4c93b0.nfoStatus),
            retryAfter: _0x28b21e,
            updatedAt: _0x23d97c()
          }],
          identifyJobs: [{
            jobId: _0x2333c8,
            fileKey: _0x1fd6b2.fileKey,
            status: "deferred",
            reason: _0x33fac6,
            retryAfter: _0x28b21e,
            updatedAt: _0x23d97c()
          }]
        }, _0x1d24b9, [_0x1df7b6(_0x1fd6b2.fileKey, _0x46a04c), _0x570f08("identifyJobs", _0x2333c8, _0x49bf2c, ["updatedAt", "status", "fileKey"])]);
        return null;
      }
      if (_0x58d96d(_0x345ca9)) {
        var _0x5b7714 = {
          jobId: _0x2333c8,
          fileKey: _0x1fd6b2.fileKey,
          status: "review",
          reason: _0x33fac6,
          updatedAt: _0x23d97c()
        };
        var _0xbd787f = await _0x3da7ef(_0x1fd6b2, _0x33fac6, _0x4c93b0, _0x511ce1, _0x5b7714, _0x1d24b9, _0x46a04c, _0x49bf2c);
        return _0xbd787f;
      }
    }
    if (!_0x19774e || _0x19774e.id == null) {
      if (!_0x57f039.PLAYER_CONFIG || !_0x57f039.PLAYER_CONFIG.tmdb_api_key) {
        if (_0x337817) {
          return await _0x9f5a12({
            status: "transient_fail",
            reason: "tmdb_not_ready"
          });
        }
        if (_0xa874a7) {
          return await _0x1ef84b(_0x1fd6b2, _0x511ce1, _0x1d24b9, _0x46a04c, _0x49bf2c, _0x14c0b8, {
            status: "transient_fail",
            reason: "tmdb_not_ready"
          }, _0x343956 === "episode_mapping_retry");
        }
        await _0x23465c(_0x1fd6b2, _0x511ce1, {
          identifyJobs: [{
            jobId: _0x2333c8,
            fileKey: _0x1fd6b2.fileKey,
            status: "deferred",
            reason: "tmdb_not_ready",
            retryAfter: _0x23d97c() + _0x3d0eb1.netRetryMs,
            updatedAt: _0x23d97c()
          }]
        }, _0x1d24b9, [_0x1df7b6(_0x1fd6b2.fileKey, _0x46a04c), _0x570f08("identifyJobs", _0x2333c8, _0x49bf2c, ["updatedAt", "status", "fileKey"])]);
        return null;
      }
      var _0x210e7e = 0;
      try {
        _0x210e7e = typeof _0x57f039 !== "undefined" && _0x57f039.__pwTmdbNetFail ? Number(_0x57f039.__pwTmdbNetFail) || 0 : 0;
      } catch (_0x10424b) {
        _0x210e7e = _0x2c90c8;
      }
      if (_0x210e7e > _0x2c90c8) {
        var _0x2bb157 = _0x23d97c() + _0x3d0eb1.netRetryMs;
        if (_0x337817) {
          return await _0x9f5a12({
            status: "transient_fail",
            reason: "tmdb_transient"
          });
        }
        if (_0xa874a7) {
          return await _0x1ef84b(_0x1fd6b2, _0x511ce1, _0x1d24b9, _0x46a04c, _0x49bf2c, _0x14c0b8, {
            status: "transient_fail",
            reason: "tmdb_transient"
          }, _0x343956 === "episode_mapping_retry");
        }
        await _0x23465c(_0x1fd6b2, _0x511ce1, {
          fileMatches: [{
            fileKey: _0x1fd6b2.fileKey,
            status: "transient_fail",
            reason: "tmdb_transient",
            retryAfter: _0x2bb157,
            updatedAt: _0x23d97c()
          }],
          identifyJobs: [{
            jobId: _0x2333c8,
            fileKey: _0x1fd6b2.fileKey,
            status: "deferred",
            reason: "tmdb_transient",
            retryAfter: _0x2bb157,
            updatedAt: _0x23d97c()
          }]
        }, _0x1d24b9, [_0x1df7b6(_0x1fd6b2.fileKey, _0x46a04c), _0x570f08("identifyJobs", _0x2333c8, _0x49bf2c, ["updatedAt", "status", "fileKey"])]);
        return null;
      }
      if (_0x337817) {
        return await _0x9f5a12({
          status: "no_match",
          reason: "empty_result"
        });
      }
      if (_0xa874a7) {
        return await _0x1ef84b(_0x1fd6b2, _0x511ce1, _0x1d24b9, _0x46a04c, _0x49bf2c, _0x14c0b8, {
          status: "no_match",
          reason: "empty_result"
        }, _0x343956 === "episode_mapping_retry");
      }
      var _0x548c35 = {
        jobId: _0x2333c8,
        fileKey: _0x1fd6b2.fileKey,
        status: "done",
        reason: "no_match",
        retryAfter: _0x23d97c() + _0x3d0eb1.noMatchRetryMs,
        updatedAt: _0x23d97c()
      };
      var _0x5a7ae1 = await _0x3da7ef(_0x1fd6b2, "empty_result", null, _0x511ce1, _0x548c35, _0x1d24b9, _0x46a04c, _0x49bf2c);
      return _0x5a7ae1;
    }
    var _0x503632 = _0x5de5e7.normalizeType(_0x19774e.type || _0x19774e.mediaType);
    if (_0x128986 && (Number(_0x19774e.id) !== Number(_0x128986.id) || _0x503632 !== _0x5de5e7.normalizeType(_0x128986.type))) {
      if (_0x337817) {
        return await _0x9f5a12({
          status: "invalid_authority",
          reason: "accepted_identity_refresh_mismatch"
        });
      }
      return await _0x1ef84b(_0x1fd6b2, _0x511ce1, _0x1d24b9, _0x46a04c, _0x49bf2c, _0x14c0b8, {
        status: "invalid_authority",
        reason: "accepted_identity_refresh_mismatch"
      }, true);
    }
    if (!_0x503632) {
      if (_0x337817) {
        return await _0x9f5a12({
          status: "transient_fail",
          reason: "accepted_identity_type_invalid"
        });
      }
      if (_0xa874a7) {
        return await _0x1ef84b(_0x1fd6b2, _0x511ce1, _0x1d24b9, _0x46a04c, _0x49bf2c, _0x14c0b8, {
          status: "transient_fail",
          reason: "accepted_identity_type_invalid"
        }, _0x343956 === "episode_mapping_retry");
      }
      var _0x48399d = _0x23d97c() + _0x3d0eb1.netRetryMs;
      await _0x23465c(_0x1fd6b2, _0x511ce1, {
        fileMatches: [{
          fileKey: _0x1fd6b2.fileKey,
          status: "transient_fail",
          reason: "accepted_identity_type_invalid",
          retryAfter: _0x48399d,
          updatedAt: _0x23d97c()
        }],
        identifyJobs: [{
          jobId: _0x2333c8,
          fileKey: _0x1fd6b2.fileKey,
          status: "error",
          reason: "accepted_identity_type_invalid",
          retryAfter: _0x48399d,
          updatedAt: _0x23d97c()
        }]
      }, _0x1d24b9, [_0x1df7b6(_0x1fd6b2.fileKey, _0x46a04c), _0x570f08("identifyJobs", _0x2333c8, _0x49bf2c, ["updatedAt", "status", "fileKey"])]);
      return null;
    }
    var _0x30b4c6 = "tmdb:" + _0x503632 + ":" + Number(_0x19774e.id);
    var _0x155e1f = _0x23d97c();
    var _0x214c92 = _0x1d24b9;
    var _0x2c95bb = await _0x246f0b.get("contents", _0x30b4c6);
    var _0x2235c9 = await _0x246f0b.get("classifications", _0x30b4c6);
    var _0x11367b = _0x2c95bb || {};
    var _0x539e10 = _0x2235c9 || {};
    var _0x20f4eb = _0x19774e.seriesTitle || _0x19774e.title || _0x1fd6b2.title || _0x11367b.title || "";
    var _0x26a6a2 = _0x19774e.poster || _0x19774e._bangumiPosterUrl || _0x11367b.poster || "";
    var _0x6897cc = Object.assign({}, _0x11367b, {
      contentId: _0x30b4c6,
      provider: "tmdb",
      providerId: _0x19774e.id,
      mediaType: _0x503632,
      title: _0x20f4eb,
      displayTitle: _0x20f4eb,
      year: _0x19774e.year || _0x1fd6b2.year || _0x11367b.year || "",
      overview: _0x19774e.overview || _0x11367b.overview || _0x19774e.episodeOverview || "",
      genres: _0x19774e.genres || _0x19774e.genre || _0x11367b.genres || "",
      originalLanguage: _0x19774e.originalLanguage || _0x19774e.original_language || _0x11367b.originalLanguage || "",
      originCountry: _0x19774e.originCountry || _0x19774e.origin_country || _0x11367b.originCountry || "",
      productionCountries: _0x19774e.productionCountries || _0x19774e.production_countries || _0x11367b.productionCountries || [],
      rating: _0x19774e.rating || _0x11367b.rating || "",
      runtime: _0x19774e.runtime || _0x11367b.runtime || "",
      poster: _0x26a6a2,
      backdrop: _0x19774e.backdrop || _0x11367b.backdrop || "",
      localPosterPath: _0x1fd6b2.localPosterPath || _0x11367b.localPosterPath || "",
      localBackdropPath: _0x1fd6b2.localBackdropPath || _0x11367b.localBackdropPath || "",
      updatedAt: _0x155e1f
    });
    delete _0x6897cc.season;
    delete _0x6897cc.episode;
    delete _0x6897cc.episodeStill;
    delete _0x6897cc.episodeName;
    delete _0x6897cc.episodeOverview;
    delete _0x6897cc.seasonPoster;
    var _0x524542 = _0x19774e.episodeSpec || _0x1fd6b2.episodeSpec || null;
    var _0x19596f = _0x524542;
    try {
      if (_0x19596f && _0x57f039.PolarisScrapeModel && typeof _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
        _0x19596f = _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec(_0x19596f);
      }
    } catch (_0x24b723) {
      _0x19596f = null;
    }
    var _0x543dcb = !!_0x524542 && !_0x19596f;
    var _0x285214 = _0x503632 === "tv" ? _0x3f6833(_0x19774e.episodeMappingStatus || (_0x19596f ? "parsed" : "not_detected")) : "";
    var _0x359d1a = _0x503632 === "tv" ? _0x3f6833(_0x19774e.episodeMappingReason || "") : "";
    if (_0x503632 === "tv" && _0x543dcb) {
      _0x285214 = "review_required";
      _0x359d1a = "invalid_episode_spec";
    }
    var _0x52b700 = Array.isArray(_0x19774e.episodeItems) ? _0x19774e.episodeItems.slice(0, 32).map(function (_0x2b9933) {
      return {
        season: _0x2b9933 && _0x2b9933.season != null ? Number(_0x2b9933.season) : null,
        episode: _0x2b9933 && _0x2b9933.episode != null ? Number(_0x2b9933.episode) : null,
        originalAbsoluteEpisode: _0x2b9933 && _0x2b9933.originalAbsoluteEpisode != null ? Number(_0x2b9933.originalAbsoluteEpisode) : null,
        name: _0x3f6833(_0x2b9933 && _0x2b9933.name || ""),
        overview: _0x3f6833(_0x2b9933 && _0x2b9933.overview || ""),
        still: _0x3f6833(_0x2b9933 && _0x2b9933.still || "")
      };
    }).filter(function (_0x339d45) {
      return Number.isFinite(_0x339d45.episode);
    }) : [];
    var _0x158b9c = {
      fileKey: _0x1fd6b2.fileKey,
      contentId: _0x30b4c6,
      status: "matched",
      confidence: _0x337817 && _0x337817.locked ? 1 : typeof _0x19774e._decisionScore === "number" ? _0x19774e._decisionScore : typeof _0x19774e._matchScore === "number" ? _0x19774e._matchScore : typeof _0x19774e._confidence === "number" ? _0x19774e._confidence : typeof _0x19774e._aiConfidence === "number" ? _0x19774e._aiConfidence : _0x19774e.matchMode === "manual" ? 1 : 0.9,
      reason: _0x337817 && _0x337817.locked || _0x1aefad(_0x19774e) ? "manual" : _0x19774e._decisionReason || _0x19774e.matchMode || "verified_identity",
      provider: "tmdb",
      providerId: Number(_0x19774e.id),
      mediaType: _0x503632,
      decisionStatus: "accepted",
      decisionScore: Number(_0x19774e._decisionScore ?? (_0x19774e._matchScore || _0x19774e._confidence || 0)),
      decisionMargin: Number(_0x19774e._decisionMargin || 0),
      decisionCandidates: Array.isArray(_0x19774e._decisionCandidates) ? _0x19774e._decisionCandidates.slice(0, 5) : [],
      decisionSource: _0x3f6833(_0x19774e._source || _0x19774e._candidateSource || ""),
      nfoStatus: _0x3f6833(_0x19774e._nfoOutcome && _0x19774e._nfoOutcome.status || ""),
      seriesIdentityStatus: _0x503632 === "tv" ? _0x3f6833(_0x19774e.seriesIdentityStatus || "confirmed") : "",
      episodeMappingStatus: _0x285214,
      episodeMappingReason: _0x359d1a,
      episodeSpec: _0x503632 === "tv" ? _0x19596f : null,
      episodeItems: _0x503632 === "tv" && !_0x543dcb ? _0x52b700 : [],
      resolvedSeason: _0x503632 === "tv" && !_0x543dcb && _0x19774e.season != null ? Number(_0x19774e.season) : null,
      resolvedEpisode: _0x503632 === "tv" && !_0x543dcb && _0x19774e.episode != null ? Number(_0x19774e.episode) : null,
      episodeStill: _0x19774e.episodeStill || "",
      episodeName: _0x19774e.episodeName || "",
      episodeOverview: _0x19774e.episodeOverview || "",
      seasonPoster: _0x19774e.seasonPoster || "",
      retryAfter: _0x503632 === "tv" && _0x285214 === "lookup_failed" ? _0x155e1f + _0x3d0eb1.netRetryMs : 0,
      updatedAt: _0x155e1f
    };
    var _0x18ca08 = Array.isArray(_0x539e10.sourceTags) ? _0x539e10.sourceTags.slice() : [];
    if (_0x1fd6b2.cloudType && _0x18ca08.indexOf(_0x1fd6b2.cloudType) < 0) {
      _0x18ca08.push(_0x1fd6b2.cloudType);
    }
    var _0x11ac2a = typeof _0x19774e._matchScore === "number" ? _0x19774e._matchScore : typeof _0x19774e._confidence === "number" ? _0x19774e._confidence : typeof _0x19774e._aiConfidence === "number" ? _0x19774e._aiConfidence : 0.9;
    var _0x1352da = Object.assign({}, _0x539e10, {
      contentId: _0x30b4c6,
      baseType: _0x503632 === "tv" ? "tv" : "movie",
      mediaType: _0x503632,
      genres: _0x19774e.genres || _0x19774e.genre || _0x539e10.genres || "",
      sourceTags: _0x18ca08,
      userTags: Array.isArray(_0x539e10.userTags) ? _0x539e10.userTags.slice() : [],
      confidence: _0x539e10.lockedByUser === true || _0x337817 && _0x337817.locked ? 1 : _0x11ac2a,
      lockedByUser: _0x539e10.lockedByUser === true || !!_0x337817 && !!_0x337817.locked || _0x1aefad(_0x19774e),
      updatedAt: _0x155e1f
    });
    var _0x2fd358 = [];
    var _0x4c3cfb = [];
    async function _0x33bdc7(_0xd03485) {
      var _0x1bf7fd = await _0x246f0b.get("artworks", _0xd03485.artworkKey);
      _0x2fd358.push(Object.assign({}, _0x1bf7fd || {}, _0xd03485, {
        updatedAt: _0x155e1f
      }));
      _0x4c3cfb.push(_0x570f08("artworks", _0xd03485.artworkKey, _0x1bf7fd, ["updatedAt", "remoteUrl", "localPath", "status"]));
    }
    if (_0x26a6a2) {
      await _0x33bdc7({
        artworkKey: _0x30b4c6 + "::poster::zh-CN",
        contentId: _0x30b4c6,
        type: "poster",
        lang: "zh-CN",
        remoteUrl: _0x26a6a2,
        status: "ready"
      });
    }
    if (_0x19774e.backdrop) {
      await _0x33bdc7({
        artworkKey: _0x30b4c6 + "::backdrop::zh-CN",
        contentId: _0x30b4c6,
        type: "backdrop",
        lang: "zh-CN",
        remoteUrl: _0x19774e.backdrop,
        status: "ready"
      });
    }
    if (_0x1fd6b2.localPosterPath) {
      await _0x33bdc7({
        artworkKey: _0x30b4c6 + "::poster::local::" + _0x42ac8f(_0x1fd6b2.localPosterPath),
        contentId: _0x30b4c6,
        type: "poster",
        lang: "local",
        localPath: _0x1fd6b2.localPosterPath,
        status: "ready"
      });
    }
    if (_0x1fd6b2.localBackdropPath) {
      await _0x33bdc7({
        artworkKey: _0x30b4c6 + "::backdrop::local::" + _0x42ac8f(_0x1fd6b2.localBackdropPath),
        contentId: _0x30b4c6,
        type: "backdrop",
        lang: "local",
        localPath: _0x1fd6b2.localBackdropPath,
        status: "ready"
      });
    }
    _0x1fd6b2.contentId = _0x30b4c6;
    _0x1fd6b2.mediaRevision = _0x1c1f1e(_0x214c92);
    _0x1fd6b2.identityLockedByUser = _0x1fd6b2.identityLockedByUser === true || !!_0x337817 && !!_0x337817.locked || _0x1aefad(_0x19774e);
    if (!Object.prototype.hasOwnProperty.call(_0x1fd6b2, "episodeMappingLockedByUser")) {
      _0x1fd6b2.episodeMappingLockedByUser = false;
    }
    try {
      if (_0x534d1f() && Number(_0x1fd6b2.probedDurationSec) > 0 && (_0x503632 === "movie" || _0x503632 === "tv")) {
        var _0x3e23fc = _0x4efed1(Number(_0x6897cc.runtime) || 0, Number(_0x1fd6b2.probedDurationSec), _0x1fd6b2.path || _0x1fd6b2.name);
        if (_0x3e23fc === "junk") {
          _0x1fd6b2.runtimeSuspect = true;
        } else if (_0x3e23fc === "ok" && _0x1fd6b2.runtimeSuspect) {
          _0x1fd6b2.runtimeSuspect = false;
        }
      }
    } catch (_0x1aa45f) {}
    var _0x3cdbaa = {
      contents: [_0x6897cc],
      fileMatches: [_0x158b9c],
      classifications: [_0x1352da],
      mediaFiles: [_0x1fd6b2],
      identifyJobs: [{
        jobId: _0x2333c8,
        fileKey: _0x1fd6b2.fileKey,
        contentId: _0x30b4c6,
        status: "done",
        updatedAt: _0x155e1f
      }]
    };
    if (_0x2fd358.length) {
      _0x3cdbaa.artworks = _0x2fd358;
    }
    var _0x41a993 = _0x2e1a47(_0x1fd6b2, _0x19774e, _0x30b4c6, _0x503632, _0x6897cc.title, _0x155e1f);
    if (_0x41a993) {
      _0x3cdbaa.userOverrides = [_0x41a993];
    }
    await _0x23465c(_0x1fd6b2, _0x511ce1, _0x3cdbaa, _0x214c92, [_0x570f08("contents", _0x30b4c6, _0x2c95bb, ["updatedAt", "provider", "providerId", "mediaType"]), _0x1df7b6(_0x1fd6b2.fileKey, _0x46a04c), _0x570f08("classifications", _0x30b4c6, _0x2235c9, ["updatedAt", "baseType", "mediaType", "lockedByUser"]), _0x570f08("identifyJobs", _0x2333c8, _0x49bf2c, ["updatedAt", "status", "fileKey"])].concat(_0x4c3cfb));
    return _0xbdeaf3(_0x6897cc, _0x158b9c, _0x1fd6b2);
  }
  async function _0xeb65b5(_0x43dd61) {
    _0x43dd61 = _0x43dd61 || {};
    var _0x18685c = String(_0x43dd61.cloudType === "local" ? _0x43dd61.storageRootKey || _0x43dd61._diskKey || _0x43dd61.sourceKey || _0x43dd61.sourceId || "" : _0x43dd61.accountSourceKey || _0x43dd61.sourceKey || _0x43dd61.sourceId || "").trim();
    var _0x3d6ab9 = _0x3f6833(_0x43dd61.name || _0x43dd61.title || _0x195c30(_0x43dd61.path) || "");
    var _0x81f88f = "";
    var _0x3ce0b8 = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
    if (_0x3ce0b8.renameAliasIdentify !== false) {
      if (_0x57f039.PolarisAliasStore && typeof _0x57f039.PolarisAliasStore.getSync === "function") {
        if (typeof _0x57f039.PolarisAliasStore.ready !== "function") {
          throw new Error("canonical_alias_store_not_ready_capable");
        }
        await _0x57f039.PolarisAliasStore.ready();
        _0x81f88f = _0x3f6833(_0x57f039.PolarisAliasStore.getSync(_0x43dd61.path, _0x43dd61.cloudType, _0x18685c)).trim();
      } else if (typeof _0x57f039.cbRenameAliasGet === "function") {
        _0x81f88f = _0x3f6833(_0x57f039.cbRenameAliasGet(_0x43dd61.path, _0x43dd61.cloudType, _0x18685c)).trim();
      }
    }
    return {
      name: _0x81f88f || _0x3d6ab9,
      realName: _0x3d6ab9,
      alias: _0x81f88f,
      explicitAlias: !!_0x81f88f,
      sourceKey: _0x18685c
    };
  }
  function _0x55d5cd(_0x1e9563) {
    if (!_0x1e9563) {
      return "";
    }
    var _0x9cc432 = _0x1e9563.cloudType === "local" ? _0x1e9563.storageRootKey || _0x1e9563._diskKey || _0x1e9563.sourceKey || _0x1e9563.sourceId || "" : _0x1e9563.accountSourceKey || _0x1e9563.sourceKey || _0x1e9563.sourceId || "";
    return [String(_0x1e9563.cloudType || ""), String(_0x9cc432), String(_0x1e9563.parentPath || ""), String(_0x1e9563._diskKey || ""), String(_0x1e9563.deviceKey || "")].join("|");
  }
  async function _0x302736(_0xff7359, _0x3bedc2) {
    var _0x81de2b = Object.create(null);
    if (!_0x3bedc2.parameterizedScrapeContext) {
      return _0x81de2b;
    }
    if (!Array.isArray(_0xff7359) || !_0xff7359.length) {
      return _0x81de2b;
    }
    for (var _0x2bf445 = 0; _0x2bf445 < _0xff7359.length; _0x2bf445++) {
      var _0x3c9684 = _0xff7359[_0x2bf445];
      if (!_0x3c9684 || !_0x3c9684.fileKey) {
        continue;
      }
      var _0x332caf = _0x55d5cd(_0x3c9684);
      if (!_0x81de2b[_0x332caf]) {
        _0x81de2b[_0x332caf] = {
          cloudType: _0x3c9684.cloudType,
          sourceKey: _0x3c9684.sourceKey || _0x3c9684.sourceId || "",
          accountSourceKey: _0x3c9684.accountSourceKey || "",
          storageRootKey: _0x3c9684.storageRootKey || "",
          currentPath: _0x3c9684.parentPath,
          _diskKey: _0x3c9684._diskKey || "",
          deviceKey: _0x3c9684.deviceKey || "",
          siblingVideos: [],
          _files: []
        };
      }
      _0x81de2b[_0x332caf]._files.push(_0x3c9684);
    }
    var _0x3be8cc = Object.keys(_0x81de2b);
    for (var _0x367bd0 = 0; _0x367bd0 < _0x3be8cc.length; _0x367bd0++) {
      var _0x4d8784 = _0x81de2b[_0x3be8cc[_0x367bd0]];
      if (_0x526960(_0x4d8784.cloudType) && !_0x3f6833(_0x4d8784.accountSourceKey || _0x4d8784.sourceKey || "").trim()) {
        throw new Error("sibling_source_identity_missing");
      }
      var _0x1af243 = await _0x5c83b6(_0x4d8784.currentPath, _0x4d8784.cloudType, {
        sourceKey: _0x4d8784.sourceKey,
        accountSourceKey: _0x4d8784.accountSourceKey,
        storageRootKey: _0x4d8784.storageRootKey,
        _diskKey: _0x4d8784._diskKey,
        forScrapeContext: true,
        throwOnReadError: true
      });
      if (_0x1af243.length) {
        _0x4d8784.siblingVideos = _0x1af243;
        _0x4d8784.siblingContextComplete = true;
      } else {
        _0x4d8784.siblingVideos = await Promise.all(_0x4d8784._files.map(async function (_0x28434a) {
          var _0x218c50 = await _0xeb65b5(_0x28434a);
          var _0x443d2b = null;
          try {
            if (typeof _0x57f039.pwParse === "function") {
              _0x443d2b = _0x57f039.pwParse(_0x218c50.name);
            }
          } catch (_0x17c1cc) {
            _0x443d2b = null;
          }
          return {
            name: _0x218c50.name,
            _realName: _0x28434a.name || "",
            _scrapeName: _0x218c50.name,
            _userAliasApplied: _0x218c50.explicitAlias === true,
            path: _0x28434a.path || "",
            sourceKey: _0x28434a.sourceKey || _0x28434a.sourceId || "",
            _tmdbSourceKey: _0x28434a.sourceKey || _0x28434a.sourceId || "",
            accountSourceKey: _0x28434a.accountSourceKey || "",
            storageRootKey: _0x28434a.storageRootKey || "",
            title: _0x443d2b && _0x443d2b.title || _0x28434a.parsedTitle || _0x28434a.title || "",
            year: _0x443d2b && _0x443d2b.year ? String(_0x443d2b.year) : _0x28434a.year || "",
            size: _0x28434a.size || "",
            sizeBytes: Number(_0x28434a.sizeBytes || 0),
            _parsedTitle: _0x443d2b && _0x443d2b.title || _0x28434a.parsedTitle || _0x28434a.title || "",
            _parsedSeason: _0x443d2b && _0x443d2b.season != null ? _0x443d2b.season : _0x28434a.season ?? null,
            _parsedEpisode: _0x443d2b && _0x443d2b.episode != null ? _0x443d2b.episode : _0x28434a.episode ?? null,
            _parsedIsTV: !!_0x443d2b && !!_0x443d2b.isTV,
            _identityEvidence: []
          };
        }));
        _0x4d8784.siblingContextComplete = true;
      }
      try {
        if (_0x57f039.cb_polaris && _0x57f039.cb_polaris.scoring && typeof _0x57f039.cb_polaris.scoring.markAnomalies === "function") {
          _0x57f039.cb_polaris.scoring.markAnomalies(_0x4d8784.siblingVideos);
        }
      } catch (_0x3a0dd5) {
        console.warn("[PolarisLibrary] markAnomalies skipped:", _0x3a0dd5 && _0x3a0dd5.message);
      }
      if (_0x3bedc2.crossModuleSeasonPack && typeof _0x57f039.cbPrepareSeasonPackContext === "function") {
        try {
          await _0x57f039.cbPrepareSeasonPackContext(_0x4d8784.siblingVideos, {
            cloudType: _0x4d8784.cloudType,
            sourceKey: _0x4d8784.sourceKey,
            currentPath: _0x4d8784.currentPath
          });
        } catch (_0x156fc8) {
          console.warn("[PolarisLibrary] season pack context skipped:", _0x156fc8 && _0x156fc8.message);
        }
      }
    }
    return _0x81de2b;
  }
  async function _0x5ac566(_0x58be29, _0x1956a4) {
    var _0x455dc2 = Array.isArray(_0x1956a4) ? _0x1956a4.slice() : [];
    if (!_0x455dc2.length) {
      return [];
    }
    if (_0x246f0b && typeof _0x246f0b.getMany === "function") {
      return _0x246f0b.getMany(_0x58be29, _0x455dc2);
    }
    return Promise.all(_0x455dc2.map(function (_0x3ec47f) {
      return _0x246f0b.get(_0x58be29, _0x3ec47f);
    }));
  }
  function _0x1f3022(_0x54cf9f, _0x4bc013) {
    if (!_0x54cf9f) {
      return 0;
    }
    if (_0x54cf9f.status === "running") {
      var _0x23034b = Number(_0x54cf9f.updatedAt || _0x54cf9f.startedAt || 0);
      if (_0x23034b > 0) {
        return _0x23034b + Number(_0x4bc013.identifyLeaseMs || 900000);
      } else {
        return 0;
      }
    }
    if (_0x54cf9f.status === "deferred" || _0x54cf9f.status === "error") {
      var _0xd0ea34 = Number(_0x54cf9f.retryAfter || 0);
      if (Number.isFinite(_0xd0ea34) && _0xd0ea34 > 0) {
        return _0xd0ea34;
      } else {
        return 0;
      }
    }
    return 0;
  }
  function _0x394092(_0xc49a2a, _0x1025e4, _0x2a9436) {
    if (_0x558210 && typeof _0x558210.queuedIdentifyJob === "function") {
      return _0x558210.queuedIdentifyJob(_0xc49a2a, _0x1025e4, _0x2a9436, _0x23d97c());
    }
    var _0x50a5d2 = _0x23d97c();
    return Object.assign({}, _0x1025e4 || {}, {
      jobId: "identify::" + _0xc49a2a.fileKey,
      fileKey: _0xc49a2a.fileKey,
      sourceId: _0xc49a2a.sourceId || "",
      sourceKey: _0xc49a2a.sourceKey || _0xc49a2a.sourceId || "",
      accountSourceKey: _0xc49a2a.accountSourceKey || "",
      storageRootKey: _0xc49a2a.storageRootKey || "",
      rootId: _0xc49a2a.rootId || "",
      cloudType: _0xc49a2a.cloudType || "",
      path: _0xc49a2a.path || "",
      parentPath: _0xc49a2a.parentPath || "",
      status: "queued",
      reason: _0x2a9436 || "identify_budget_queue",
      retryAfter: 0,
      contentId: "",
      startedAt: 0,
      updatedAt: _0x50a5d2
    });
  }
  async function _0x34f522(_0x1e6d25, _0x5bc9dd, _0x41a249) {
    var _0x16066c = Array.isArray(_0x1e6d25) ? _0x1e6d25 : [];
    if (!_0x16066c.length) {
      return {
        ready: [],
        futureCount: 0,
        nextRetryAt: 0
      };
    }
    if (!_0x246f0b || typeof _0x246f0b.mutateManyMulti !== "function") {
      throw new Error("atomic_identify_queue_unavailable");
    }
    var _0x21c22d = await _0x5ac566("identifyJobs", _0x16066c.map(function (_0x5c9a42) {
      return "identify::" + _0x5c9a42.file.fileKey;
    }));
    var _0x1c5c24 = _0x23d97c();
    var _0x545a7a = [];
    for (var _0x57107c = 0; _0x57107c < _0x16066c.length; _0x57107c++) {
      var _0x359254 = _0x16066c[_0x57107c];
      var _0x4e668e = _0x21c22d[_0x57107c] || null;
      _0x359254._queueJob = _0x4e668e;
      _0x359254._queueDisposition = "ready";
      var _0x1fb62f = _0x1f3022(_0x4e668e, _0x5bc9dd);
      if (!_0x41a249 && _0x1fb62f > _0x1c5c24) {
        _0x359254._queueDisposition = "future";
        _0x359254._queueRetryAt = _0x1fb62f;
        continue;
      }
      if (_0x4e668e && _0x4e668e.status === "queued" && _0x4e668e.fileKey === _0x359254.file.fileKey) {
        continue;
      }
      _0x545a7a.push({
        item: _0x359254,
        priorJob: _0x4e668e,
        row: _0x394092(_0x359254.file, _0x4e668e, "identify_budget_queue")
      });
    }
    for (var _0x46436d = 0; _0x46436d < _0x545a7a.length; _0x46436d += 64) {
      var _0x22f27d = _0x545a7a.slice(_0x46436d, _0x46436d + 64);
      try {
        await _0x246f0b.mutateManyMulti({
          puts: {
            identifyJobs: _0x22f27d.map(function (_0xba66fb) {
              return _0xba66fb.row;
            })
          },
          guards: _0x22f27d.reduce(function (_0x308f7f, _0x4270e6) {
            _0x308f7f.push(_0x6027cf(_0x4270e6.item.file, _0x4270e6.item.file.fileKey));
            _0x308f7f.push(_0x570f08("identifyJobs", _0x4270e6.row.jobId, _0x4270e6.priorJob, ["updatedAt", "status", "fileKey"]));
            return _0x308f7f;
          }, [])
        });
      } catch (_0x405dca) {
        if (!_0x3f9170(_0x405dca)) {
          throw _0x405dca;
        }
        for (var _0x5c9c0d = 0; _0x5c9c0d < _0x22f27d.length; _0x5c9c0d++) {
          var _0x464a3c = _0x22f27d[_0x5c9c0d];
          var _0x2c563f = await _0x246f0b.get("mediaFiles", _0x464a3c.item.file.fileKey);
          if (!_0x2c563f) {
            _0x464a3c.item._queueDisposition = "drop";
            continue;
          }
          _0x464a3c.item.file = _0x2c563f;
          var _0x3fda7d = await _0x246f0b.get("identifyJobs", _0x464a3c.row.jobId);
          var _0x3882fb = _0x1f3022(_0x3fda7d, _0x5bc9dd);
          if (!_0x41a249 && _0x3882fb > _0x23d97c()) {
            _0x464a3c.item._queueDisposition = "future";
            _0x464a3c.item._queueRetryAt = _0x3882fb;
            continue;
          }
          if (_0x3fda7d && _0x3fda7d.status === "queued" && _0x3fda7d.fileKey === _0x2c563f.fileKey) {
            continue;
          }
          var _0x29f1df = _0x394092(_0x2c563f, _0x3fda7d, "identify_budget_queue");
          await _0x246f0b.mutateManyMulti({
            puts: {
              identifyJobs: [_0x29f1df]
            },
            guards: [_0x6027cf(_0x2c563f, _0x2c563f.fileKey), _0x570f08("identifyJobs", _0x29f1df.jobId, _0x3fda7d, ["updatedAt", "status", "fileKey"])]
          });
        }
      }
    }
    var _0xaf174a = [];
    var _0x40c379 = 0;
    var _0x14f173 = 0;
    _0x16066c.forEach(function (_0x56beca) {
      if (_0x56beca._queueDisposition === "ready") {
        _0xaf174a.push(_0x56beca);
      } else if (_0x56beca._queueDisposition === "future") {
        _0x40c379++;
        var _0x2cd513 = Number(_0x56beca._queueRetryAt || 0);
        if (_0x2cd513 > 0 && (!_0x14f173 || _0x2cd513 < _0x14f173)) {
          _0x14f173 = _0x2cd513;
        }
      }
      delete _0x56beca._queueJob;
      delete _0x56beca._queueDisposition;
      delete _0x56beca._queueRetryAt;
    });
    return {
      ready: _0xaf174a,
      futureCount: _0x40c379,
      nextRetryAt: _0x14f173
    };
  }
  async function _0x3f062c(_0x58550f, _0x36abcc, _0x45e565) {
    if (!_0x58550f || !_0x58550f.fileKey) {
      return;
    }
    var _0x3824e9 = "identify::" + _0x58550f.fileKey;
    var _0x42c4f6 = await _0x246f0b.get("identifyJobs", _0x3824e9);
    if (_0x42c4f6 && _0x42c4f6.status !== "queued" && _0x42c4f6.status !== "running") {
      return;
    }
    var _0xe13ef1 = await _0x246f0b.get("mediaFiles", _0x58550f.fileKey);
    if (!_0xe13ef1) {
      return;
    }
    var _0x27a4f6 = _0x23d97c();
    var _0x789a14 = Object.assign({}, _0x42c4f6 || {}, {
      jobId: _0x3824e9,
      fileKey: _0x58550f.fileKey,
      sourceId: _0xe13ef1.sourceId || "",
      rootId: _0xe13ef1.rootId || "",
      status: "error",
      reason: _0x3f6833(_0x36abcc && _0x36abcc.message || _0x36abcc || "identify_failed").slice(0, 500),
      retryAfter: _0x27a4f6 + Number(_0x45e565.netRetryMs || 300000),
      updatedAt: _0x27a4f6
    });
    try {
      await _0x246f0b.mutateManyMulti({
        puts: {
          identifyJobs: [_0x789a14]
        },
        guards: [_0x6027cf(_0xe13ef1, _0xe13ef1.fileKey), _0x570f08("identifyJobs", _0x3824e9, _0x42c4f6, ["updatedAt", "status", "fileKey"])]
      });
    } catch (_0x28536e) {
      if (!_0x3f9170(_0x28536e)) {
        throw _0x28536e;
      }
      var _0x348425 = await _0x246f0b.get("identifyJobs", _0x3824e9);
      if (_0x348425 && _0x348425.status !== "queued" && _0x348425.status !== "running") {
        return;
      }
      throw _0x28536e;
    }
  }
  async function _0x5b4703(_0x57099e, _0x15817a, _0x58d68f) {
    _0x15817a = _0x15817a || {};
    if (!_0x246f0b || typeof _0x246f0b.byIndex !== "function") {
      throw new Error("identify_queue_index_unavailable");
    }
    var _0x1a508f = ["queued", "deferred", "error", "running"];
    var _0x59c0e5 = Object.create(null);
    for (var _0x561ecb = 0; _0x561ecb < _0x1a508f.length; _0x561ecb++) {
      var _0x4746da = await _0x246f0b.byIndex("identifyJobs", "status", _0x1a508f[_0x561ecb]);
      for (var _0x28baed = 0; _0x28baed < (_0x4746da || []).length; _0x28baed++) {
        var _0x11407c = _0x4746da[_0x28baed];
        if (_0x11407c && _0x11407c.jobId && _0x11407c.fileKey) {
          _0x59c0e5[_0x11407c.jobId] = _0x11407c;
        }
      }
    }
    var _0x1e5465 = Object.keys(_0x59c0e5).map(function (_0x4996b9) {
      return _0x59c0e5[_0x4996b9];
    });
    if (!_0x1e5465.length) {
      return {
        files: [],
        futureCount: 0,
        nextRetryAt: 0
      };
    }
    var _0x47302b = await _0x5ac566("mediaFiles", _0x1e5465.map(function (_0x777c6c) {
      return _0x777c6c.fileKey;
    }));
    var _0x31e254 = _0x23d97c();
    var _0x1f0ea6 = [];
    var _0x1b8153 = 0;
    var _0x1bee7e = 0;
    for (var _0x5b1e4d = 0; _0x5b1e4d < _0x1e5465.length; _0x5b1e4d++) {
      var _0x27fc57 = _0x47302b[_0x5b1e4d];
      if (!_0x27fc57 || !_0x27fc57.fileKey) {
        continue;
      }
      var _0x2e6057 = (_0x57099e || []).some(function (_0x282440) {
        return _0x58df48(_0x27fc57, _0x282440);
      });
      if (!_0x2e6057) {
        continue;
      }
      if (!_0x393e38(_0x27fc57, _0x15817a.selectedFolderPaths)) {
        continue;
      }
      if (_0x51f537(_0x27fc57.path || _0x27fc57.parentPath, _0x27fc57.cloudType)) {
        continue;
      }
      var _0x2f5604 = _0x271688(_0x27fc57);
      if (_0x2f5604.scrapeEligible === false && _0x3f6833(_0x1e5465[_0x5b1e4d] && _0x1e5465[_0x5b1e4d].reason) !== "metadata_alias_changed") {
        continue;
      }
      var _0x55e54e = _0x1f3022(_0x1e5465[_0x5b1e4d], _0x58d68f);
      if (_0x55e54e > _0x31e254) {
        _0x1b8153++;
        if (!_0x1bee7e || _0x55e54e < _0x1bee7e) {
          _0x1bee7e = _0x55e54e;
        }
      } else {
        _0x1f0ea6.push({
          file: _0x27fc57,
          updatedAt: Number(_0x1e5465[_0x5b1e4d].updatedAt || 0)
        });
      }
    }
    _0x1f0ea6.sort(function (_0x4f9bcb, _0x1f2d1b) {
      return _0x4f9bcb.updatedAt - _0x1f2d1b.updatedAt;
    });
    return {
      files: _0x1f0ea6.map(function (_0xa9fd78) {
        return _0xa9fd78.file;
      }),
      futureCount: _0x1b8153,
      nextRetryAt: _0x1bee7e
    };
  }
  async function _0x47a0ff(_0x30dece, _0x28a000, _0x2e058c) {
    _0x2e058c = _0x2e058c || {};
    var _0x39e485 = _0x1b1c73();
    var _0x3ace4b = _0x28a000 ? _0x39e485.forceIdentifyPerRun : _0x39e485.maxIdentifyPerRun;
    var _0x2a0c5a = [];
    var _0x5b73e9 = Array.isArray(_0x30dece) ? _0x30dece : [];
    if (_0x39e485.folderPickerWhitelist && _0x2e058c.selectedFolderPaths && typeof _0x2e058c.selectedFolderPaths.size === "number" && _0x2e058c.selectedFolderPaths.size > 0) {
      _0x5b73e9 = _0x5b73e9.filter(function (_0x5b51c3) {
        return _0x393e38(_0x5b51c3, _0x2e058c.selectedFolderPaths);
      });
    }
    var _0x395964 = Object.create(null);
    _0x5b73e9 = _0x5b73e9.filter(function (_0x169284) {
      if (!_0x169284 || !_0x169284.fileKey || _0x395964[_0x169284.fileKey]) {
        return false;
      }
      _0x395964[_0x169284.fileKey] = true;
      return true;
    });
    for (var _0xe8ad0c = 0; _0xe8ad0c < _0x5b73e9.length; _0xe8ad0c++) {
      var _0x448d4c = _0x5b73e9[_0xe8ad0c];
      if (!_0x448d4c || !_0x448d4c.fileKey) {
        continue;
      }
      var _0x419f7c = await _0x246f0b.get("fileMatches", _0x448d4c.fileKey);
      var _0x3784c7 = false;
      var _0x837454 = false;
      if (_0x419f7c && _0x419f7c.status === "matched" && _0x419f7c.contentId) {
        _0x3784c7 = await _0x2486d2(_0x448d4c.fileKey, _0x419f7c);
        _0x837454 = _0x3784c7 && _0x116bdd(_0x419f7c, _0x448d4c);
      }
      if (!_0x28a000) {
        if (_0x3784c7 && !_0x837454) {
          continue;
        }
        if (_0x419f7c && _0x58d96d(_0x419f7c.status) && (await _0x3ef768(_0x448d4c.fileKey, _0x419f7c, _0x448d4c))) {
          continue;
        }
        if (_0x419f7c && _0x419f7c.status === "no_match" && _0x419f7c.retryAfter && Number(_0x419f7c.retryAfter) > _0x23d97c() && (await _0x3ef768(_0x448d4c.fileKey, _0x419f7c, _0x448d4c))) {
          continue;
        }
        if (_0x419f7c && _0x419f7c.status !== "no_match" && _0x419f7c.status !== "stale" && _0x419f7c.retryAfter && Number(_0x419f7c.retryAfter) > _0x23d97c()) {
          continue;
        }
      }
      var _0x354167 = 60;
      if (!_0x419f7c) {
        _0x354167 = 100;
      } else if (_0x419f7c.status === "matched" && !_0x3784c7) {
        _0x354167 = 100;
      } else if (_0x419f7c.status === "no_match" && !_0x419f7c.contentId) {
        _0x354167 = 95;
      } else if (_0x419f7c.status === "transient_fail") {
        _0x354167 = 45;
      } else if (_0x419f7c.status === "matched") {
        _0x354167 = 20;
      } else if (_0x419f7c.status === "no_match") {
        _0x354167 = 30;
      }
      _0x2a0c5a.push({
        file: _0x448d4c,
        existing: _0x419f7c || null,
        priority: _0x354167,
        order: _0xe8ad0c
      });
    }
    _0x2a0c5a.sort(function (_0x3d8c23, _0x576df3) {
      if (_0x576df3.priority !== _0x3d8c23.priority) {
        return _0x576df3.priority - _0x3d8c23.priority;
      }
      return _0x3d8c23.order - _0x576df3.order;
    });
    var _0x296868 = await _0x34f522(_0x2a0c5a, _0x39e485, _0x28a000);
    var _0x59bf51 = _0x296868.ready;
    var _0x5ae052 = _0x59bf51.slice(0, _0x3ace4b).map(function (_0x1aa2be) {
      return _0x1aa2be.file;
    });
    var _0x2bc77e = await _0x302736(_0x5b73e9, _0x39e485);
    var _0x5c8ddf = {
      matched: 0,
      noMatch: 0,
      failed: 0,
      futureIdentify: _0x296868.futureCount,
      nextRetryAt: _0x296868.nextRetryAt
    };
    for (var _0x1a4a42 = 0; _0x1a4a42 < _0x5ae052.length; _0x1a4a42 += _0x39e485.identifyConcurrency) {
      if (_0x18a749(_0x2e058c)) {
        _0x5c8ddf.cancelled = true;
        _0x5c8ddf.pendingIdentify = Math.max(0, _0x59bf51.length - _0x1a4a42) + _0x296868.futureCount;
        return _0x5c8ddf;
      }
      var _0x1ea626 = await Promise.all(_0x5ae052.slice(_0x1a4a42, _0x1a4a42 + _0x39e485.identifyConcurrency).map(function (_0x34ff40) {
        var _0x4733e6 = _0x2bc77e[_0x55d5cd(_0x34ff40)] || null;
        return _0x359ab5(_0x34ff40, _0x28a000, _0x4733e6).then(function (_0x3dd611) {
          return {
            value: _0x3dd611,
            error: null
          };
        }).catch(async function (_0x5b7454) {
          console.warn("[PolarisLibrary] identify skipped:", _0x34ff40 && _0x34ff40.path, _0x5b7454 && _0x5b7454.message);
          await _0x3f062c(_0x34ff40, _0x5b7454, _0x39e485);
          return {
            value: null,
            error: _0x5b7454
          };
        });
      }));
      _0x1ea626.forEach(function (_0x36bcc5) {
        var _0x1b9e9c = _0x36bcc5 && _0x36bcc5.value;
        if (!_0x1b9e9c) {
          _0x5c8ddf.failed++;
        } else if (_0x1b9e9c.mediaType === "other") {
          _0x5c8ddf.noMatch++;
        } else {
          _0x5c8ddf.matched++;
        }
      });
      if (typeof _0x2e058c.onProgress === "function") {
        try {
          _0x2e058c.onProgress(Object.assign({}, _0x5c8ddf, {
            pendingIdentify: Math.max(0, _0x59bf51.length - Math.min(_0x59bf51.length, _0x1a4a42 + _0x39e485.identifyConcurrency)) + _0x296868.futureCount
          }));
        } catch (_0xabc49c) {}
      }
    }
    _0x5c8ddf.pendingIdentify = Math.max(0, _0x59bf51.length - _0x5ae052.length) + _0x296868.futureCount;
    return _0x5c8ddf;
  }
  function _0x4cf13b(_0x1a1a78, _0x4be054, _0x1a1d48) {
    var _0x4071b0 = _0x3f6833(_0x1a1a78 && _0x1a1a78.message || _0x1a1a78 || "目录读取失败").trim() || "目录读取失败";
    if (_0x4071b0.length > 600) {
      _0x4071b0 = _0x4071b0.slice(0, 600);
    }
    var _0x11b5be = Number(_0x1a1a78 && _0x1a1a78.status);
    return {
      code: _0x3f6833(_0x1a1a78 && _0x1a1a78.code || "directory_read_failed") || "directory_read_failed",
      kind: _0x3f6833(_0x1a1a78 && _0x1a1a78.kind || "cloud_source") || "cloud_source",
      message: _0x4071b0,
      status: Number.isFinite(_0x11b5be) && _0x11b5be > 0 ? _0x11b5be : 0,
      retryable: !_0x1a1a78 || _0x1a1a78.retryable !== false,
      sourceType: _0x3f6833(_0x1a1a78 && _0x1a1a78.sourceType || _0x4be054 && _0x4be054.cloudType || ""),
      sourceLabel: _0x3f6833(_0x4be054 && (_0x4be054.sourceLabel || _0x4be054.cloudType) || ""),
      path: _0x3f6833(_0x1a1d48 || _0x4be054 && _0x4be054.path || "/"),
      at: _0x23d97c()
    };
  }
  function _0x35d25a(_0x335992, _0x28cc07) {
    _0x28cc07 = _0x28cc07 || {};
    if (_0x335992 === "cancelled") {
      return "cancelled";
    }
    if (_0x335992 === "error") {
      if (Number(_0x28cc07.successfulDirs || 0) > 0 || Number(_0x28cc07.foundVideos || 0) > 0) {
        return "partial_error";
      } else {
        return "source_error";
      }
    }
    if (Number(_0x28cc07.failedDirs || 0) > 0) {
      if (Number(_0x28cc07.successfulDirs || 0) > 0 || Number(_0x28cc07.foundVideos || 0) > 0) {
        return "partial_error";
      } else {
        return "source_error";
      }
    }
    if (_0x335992 === "partial" || _0x335992 === "waiting_retry") {
      return "partial";
    }
    if (Number(_0x28cc07.foundVideos || 0) > 0) {
      return "ok";
    } else {
      return "ok_empty";
    }
  }
  async function _0x2b2a73(_0x5c3836) {
    if (!_0x246f0b || typeof _0x246f0b.pageByIndex !== "function" && typeof _0x246f0b.byIndex !== "function") {
      return null;
    }
    var _0xcb867 = Object.create(null);
    try {
      for (var _0x13dbef = 0; _0x13dbef < (_0x5c3836 || []).length; _0x13dbef++) {
        var _0x4f16ef = _0x5c3836[_0x13dbef];
        var _0x21f80 = _0x3f6833(_0x4f16ef && _0x4f16ef.sourceId).trim();
        var _0x2c090a = _0x142657(_0x4f16ef && _0x4f16ef.path || "/", _0x4f16ef && _0x4f16ef.cloudType);
        var _0x50552d = [_0x21f80, _0x4f16ef && _0x4f16ef.cloudType || "", _0x2c090a].join("::");
        if (!_0x21f80 || _0xcb867[_0x50552d]) {
          continue;
        }
        _0xcb867[_0x50552d] = true;
        if (typeof _0x246f0b.pageByIndex === "function") {
          var _0x357dda = _0x2c090a === "/" ? "/￿" : _0x2c090a + "/￿";
          var _0x4d3cf2 = null;
          var _0x5a8182 = true;
          var _0xfb5723 = Object.create(null);
          while (_0x5a8182 || _0x4d3cf2) {
            _0x5a8182 = false;
            var _0x17ca53 = await _0x246f0b.pageByIndex("mediaFiles", "sourceParentFile", {
              lower: _0x4d3cf2 || [_0x21f80, _0x2c090a, ""],
              lowerOpen: !!_0x4d3cf2,
              upper: [_0x21f80, _0x357dda, "￿"],
              upperOpen: false,
              direction: "next",
              limit: 128
            });
            if ((_0x17ca53 && _0x17ca53.items || []).some(function (_0x7f9a12) {
              return _0x7f9a12 && _0x7f9a12.sourceId === _0x21f80 && _0x7f9a12.cloudType === _0x4f16ef.cloudType && (_0x455fe9(_0x7f9a12.parentPath || _0x7f9a12.path, _0x2c090a, _0x4f16ef.cloudType) || _0x455fe9(_0x7f9a12.path, _0x2c090a, _0x4f16ef.cloudType));
            })) {
              return true;
            }
            if (!_0x17ca53 || _0x17ca53.exhausted !== false) {
              break;
            }
            _0x4d3cf2 = _0x17ca53.nextCursor;
            if (!_0x4d3cf2) {
              throw new Error("missing_persisted_media_cursor");
            }
            var _0x45c0ea = JSON.stringify(_0x4d3cf2);
            if (_0xfb5723[_0x45c0ea]) {
              throw new Error("stalled_persisted_media_cursor");
            }
            _0xfb5723[_0x45c0ea] = true;
          }
        } else {
          var _0x3db1c1 = await _0x246f0b.byIndex("mediaFiles", "sourceId", _0x21f80);
          if ((_0x3db1c1 || []).some(function (_0x466354) {
            return _0x466354 && _0x466354.cloudType === _0x4f16ef.cloudType && (_0x455fe9(_0x466354.parentPath || _0x466354.path, _0x2c090a, _0x4f16ef.cloudType) || _0x455fe9(_0x466354.path, _0x2c090a, _0x4f16ef.cloudType));
          })) {
            return true;
          }
        }
      }
      return false;
    } catch (_0x13aef4) {
      return null;
    }
  }
  async function _0x5d7531(_0x1cae9b, _0x21d4d5, _0x2ed857) {
    _0x2ed857 = _0x2ed857 || {};
    var _0x2e637d = _0x1b1c73();
    var _0x1c9ea5 = _0x2ed857.forceIdentify == null ? !!_0x21d4d5 : !!_0x2ed857.forceIdentify;
    var _0x28cf4a = _0x2ed857.foreground === true;
    var _0x115ffd = _0x28cf4a ? 1 : Math.max(1, Number(_0x2ed857.scanBudgetMultiplier) || 1);
    var _0x2d7197 = _0x28cf4a ? Math.max(1, Math.floor(Number(_0x2e637d.foregroundScanMaxDirs) || 8)) : Math.max(1, Math.floor((_0x21d4d5 ? _0x2e637d.forceScanMaxDirs : _0x2e637d.quickScanMaxDirs) * _0x115ffd));
    var _0x35b72f = Math.max(1000, Number(_0x2e637d.foregroundScanBudgetMs) || 12000);
    var _0x1e47b7 = Math.max(1, Number(_0x2e637d.foregroundScanTargetVideos) || 12);
    var _0x50ada1 = _0x28cf4a ? Math.max(1000, Math.min(600000, Number(_0x2e637d.foregroundDirectoryTimeoutMs) || 10000)) : 0;
    var _0x429b32 = _0x23d97c();
    var _0x1a8d1f = false;
    var _0x44da41 = "";
    function _0x17eefe() {
      if (!_0x50ada1) {
        return undefined;
      }
      var _0x4cbad4 = _0x35b72f - (_0x23d97c() - _0x429b32);
      return Math.max(1000, Math.min(_0x50ada1, Math.floor(_0x4cbad4)));
    }
    var _0x13c7e6 = _0x2e637d.maxChildren;
    var _0x152c3d = [];
    var _0x3b69e8 = _0x4f5d19(_0x2ed857.selectedFolderPaths);
    var _0x4ebfee = _0x2ed857.sessionVisited instanceof Set ? _0x2ed857.sessionVisited : null;
    var _0x1942d0 = _0x2ed857.sessionAttempted instanceof Set ? _0x2ed857.sessionAttempted : null;
    var _0x470b0f = 0;
    var _0x29d342 = 0;
    var _0x45de2b = 0;
    var _0x5200a2 = [];
    var _0x3fdcdc = 0;
    var _0xcc42bd = 0;
    var _0x395306 = 0;
    var _0x149071 = 0;
    var _0x3beca8 = 0;
    var _0x3d050d = {
      matched: 0,
      noMatch: 0,
      failed: 0,
      pendingIdentify: 0
    };
    var _0xede559 = "scan::" + _0x42ac8f((_0x1cae9b || []).map(function (_0x30c8a6) {
      return [_0x30c8a6.rootId, _0x30c8a6.path, _0x30c8a6.deviceKey || "", _0x30c8a6._diskKey || ""].join("|");
    }).join("||") + "::" + (_0x21d4d5 ? "force" : "quick"));
    _0x1fdf64 = {
      jobId: _0xede559,
      status: "running",
      rootCount: (_0x1cae9b || []).length,
      scannedDirs: 0,
      foundDirs: 0,
      foundVideos: 0,
      pendingDirs: 0,
      futureRetryDirs: 0,
      nextRetryAt: 0,
      pendingIdentify: 0,
      matched: 0,
      noMatch: 0,
      failed: 0,
      successfulDirs: 0,
      failedDirs: 0,
      sourceErrors: [],
      foreground: _0x28cf4a,
      startedAt: _0x23d97c(),
      updatedAt: _0x23d97c()
    };
    async function _0x4e1d9d(_0xc8271f) {
      _0x1fdf64 = Object.assign({}, _0x1fdf64 || {}, _0xc8271f || {}, {
        jobId: _0xede559,
        updatedAt: _0x23d97c()
      });
      await _0x246f0b.put("scanJobs", _0x1fdf64);
    }
    async function _0xb5bf3c() {
      var _0x122ef4 = {
        scannedDirs: _0x470b0f,
        foundDirs: _0x3fdcdc,
        foundFiles: _0x152c3d.length,
        foundVideos: _0x152c3d.length,
        pendingDirs: _0xcc42bd,
        futureRetryDirs: _0x395306,
        nextRetryAt: _0x3beca8,
        successfulDirs: _0x29d342,
        failedDirs: _0x45de2b,
        sourceErrors: _0x5200a2.slice(0, 24),
        pendingIdentify: _0x3d050d.pendingIdentify || _0x152c3d.length,
        matched: _0x3d050d.matched || 0,
        noMatch: _0x3d050d.noMatch || 0,
        failed: _0x3d050d.failed || 0,
        status: "cancelled",
        outcome: "cancelled",
        authoritativeEmpty: false,
        yieldReason: _0x44da41
      };
      await _0x4e1d9d(Object.assign({
        status: "cancelled"
      }, _0x122ef4));
      return _0x122ef4;
    }
    async function _0x30522c(_0x177b47) {
      var _0x36eec6 = [];
      var _0x5122ff = Math.max(200, Number(_0x2e637d.pendingQueueReadLimit || 4000));
      var _0x31088a = _0x3b69e8.length ? undefined : _0x5122ff;
      try {
        if (typeof _0x246f0b.byIndex !== "function") {
          throw new Error("directory_queue_index_unavailable");
        }
        _0x36eec6 = await _0x246f0b.byIndex("directories", "rootStatus", [_0x177b47.rootId, "pending"], _0x31088a);
        var _0x45f4f7 = await _0x246f0b.byIndex("directories", "rootStatus", [_0x177b47.rootId, "error"], _0x31088a);
        if (_0x45f4f7 && _0x45f4f7.length) {
          _0x36eec6 = (_0x36eec6 || []).concat(_0x45f4f7);
        }
      } catch (_0x29bae8) {
        if (typeof _0x246f0b.byIndex !== "function") {
          throw _0x29bae8;
        }
        _0x36eec6 = await _0x246f0b.byIndex("directories", "rootId", _0x177b47.rootId, _0x31088a);
      }
      var _0x2bb6b0 = _0x23d97c();
      var _0x1eafa0 = 0;
      var _0x27bb78 = 0;
      var _0x5b2a00 = [];
      var _0xd9f91e = (_0x36eec6 || []).filter(function (_0x55e347) {
        if (!_0x55e347 || !_0x55e347.path) {
          return false;
        }
        if (!_0x48d02f(_0x55e347.path, _0x177b47, _0x3b69e8)) {
          return false;
        }
        if (_0x51f537(_0x55e347.path, _0x177b47.cloudType)) {
          return false;
        }
        if (_0x55e347.status === "pending") {
          return true;
        }
        if (_0x55e347.status === "error") {
          var _0x48f7fd = _0x453427(_0x177b47, _0x55e347.path);
          var _0x4b69e4 = !!_0x1942d0 && !!_0x1942d0.has(_0x48f7fd);
          if (_0x21d4d5 && !_0x4b69e4) {
            return true;
          }
          var _0x44383f = Number(_0x55e347.retryAfter);
          if (!Number.isFinite(_0x44383f) || _0x44383f <= 0) {
            return true;
          }
          if (_0x44383f <= _0x2bb6b0) {
            return true;
          }
          _0x1eafa0++;
          if (!_0x27bb78 || _0x44383f < _0x27bb78) {
            _0x27bb78 = _0x44383f;
          }
          if (_0x5b2a00.length < 24) {
            _0x5b2a00.push(_0x4cf13b({
              message: _0x55e347.error || "目录读取失败，等待重试",
              code: _0x55e347.errorCode || "directory_read_failed",
              status: _0x55e347.errorStatus || 0,
              retryable: _0x55e347.retryable !== false
            }, _0x177b47, _0x55e347.path));
          }
        }
        return false;
      }).sort(function (_0x14c4c8, _0x37ef4b) {
        var _0x2d85db = Number(_0x14c4c8.priority || 1);
        var _0x363c04 = Number(_0x37ef4b.priority || 1);
        if (_0x363c04 !== _0x2d85db) {
          return _0x363c04 - _0x2d85db;
        }
        return Number(_0x14c4c8.updatedAt || 0) - Number(_0x37ef4b.updatedAt || 0);
      }).map(function (_0x46b92d) {
        return {
          path: _0x46b92d.path,
          depth: Number(_0x46b92d.depth || 0),
          priority: Number(_0x46b92d.priority || 1),
          inheritedNfoSignature: _0x3f6833(_0x46b92d.inheritedNfoSignature),
          root: _0x177b47
        };
      });
      _0xd9f91e._futureErrorCount = _0x1eafa0;
      _0xd9f91e._nextRetryAt = _0x27bb78;
      _0xd9f91e._futureErrors = _0x5b2a00;
      return _0xd9f91e;
    }
    await _0x4e1d9d(_0x1fdf64);
    try {
      for (var _0x59aefb = 0; _0x59aefb < _0x1cae9b.length && _0x470b0f < _0x2d7197; _0x59aefb++) {
        if (_0x18a749(_0x2ed857)) {
          return await _0xb5bf3c();
        }
        var _0x2e7b07 = _0x1cae9b[_0x59aefb];
        await _0x2601f3(_0x2e7b07);
        var _0x913005 = Object.create(null);
        var _0x108f63 = [];
        function _0x3dc0a9(_0x28d239) {
          if (!_0x28d239 || !_0x28d239.path) {
            return;
          }
          if (!_0x48d02f(_0x28d239.path, _0x2e7b07, _0x3b69e8)) {
            return;
          }
          if (_0x51f537(_0x28d239.path, _0x2e7b07.cloudType)) {
            return;
          }
          var _0x270a80 = _0x142657(_0x28d239.path, _0x2e7b07.cloudType);
          var _0x1efe65 = _0x913005[_0x270a80];
          if (_0x1efe65) {
            var _0x2b30ba = _0x3f6833(_0x28d239.inheritedNfoSignature);
            if (_0x2b30ba !== _0x3f6833(_0x1efe65.inheritedNfoSignature)) {
              _0x28d239.path = _0x270a80;
              _0x28d239.inheritedNfoSignature = _0x2b30ba;
              if (_0x1efe65._dequeued) {
                _0x913005[_0x270a80] = _0x28d239;
                _0x108f63.push(_0x28d239);
              } else {
                _0x1efe65.inheritedNfoSignature = _0x2b30ba;
              }
            }
            return;
          }
          _0x28d239.path = _0x270a80;
          _0x28d239.inheritedNfoSignature = _0x3f6833(_0x28d239.inheritedNfoSignature);
          _0x913005[_0x270a80] = _0x28d239;
          _0x108f63.push(_0x28d239);
        }
        var _0x82b523 = false;
        try {
          var _0x39b544 = await _0x246f0b.get("directories", _0x453427(_0x2e7b07, _0x2e7b07.path));
          if (_0x39b544 && _0x39b544.status === "error" && Number(_0x39b544.retryAfter || 0) > _0x23d97c()) {
            var _0x1b5ba5 = !!_0x1942d0 && !!_0x1942d0.has(_0x453427(_0x2e7b07, _0x2e7b07.path));
            _0x82b523 = !_0x21d4d5 || _0x1b5ba5;
          }
        } catch (_0x43dca2) {}
        if (!_0x82b523) {
          _0x3dc0a9({
            path: _0x2e7b07.path,
            depth: 0,
            priority: 100,
            inheritedNfoSignature: "",
            root: _0x2e7b07
          });
        }
        var _0x3ac300 = await _0x30522c(_0x2e7b07);
        var _0x5f3a9b = Number(_0x3ac300._futureErrorCount || 0);
        _0x395306 += _0x5f3a9b;
        _0x45de2b += _0x5f3a9b;
        var _0x90e3f1 = Array.isArray(_0x3ac300._futureErrors) ? _0x3ac300._futureErrors : [];
        for (var _0x155070 = 0; _0x155070 < _0x90e3f1.length && _0x5200a2.length < 24; _0x155070++) {
          _0x5200a2.push(_0x90e3f1[_0x155070]);
        }
        if (Number(_0x3ac300._nextRetryAt || 0) > 0 && (!_0x3beca8 || Number(_0x3ac300._nextRetryAt) < _0x3beca8)) {
          _0x3beca8 = Number(_0x3ac300._nextRetryAt);
        }
        if (!_0x3b69e8.length && _0x3ac300.length >= Math.max(200, Number(_0x2e637d.pendingQueueReadLimit || 4000))) {
          _0xcc42bd += 1;
        }
        _0x3ac300.forEach(_0x3dc0a9);
        var _0x3973eb = 1;
        try {
          var _0x20cca6 = _0x2e7b07.cloudType === "cd2" || _0x2e7b07.cloudType === "openlist" || _0x2e7b07.cloudType === "webdav";
          var _0x570b76 = Number((_0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {}).scanDirConcurrency);
          var _0x3f4857 = 6;
          if (Number.isFinite(_0x570b76) && _0x570b76 >= 1) {
            _0x3f4857 = Math.floor(_0x570b76);
          } else {
            try {
              var _0x365e9d = typeof _0x57f039.cbGetLocalExtremeModeProfile === "function" ? _0x57f039.cbGetLocalExtremeModeProfile() : null;
              var _0x53593a = _0x365e9d && _0x365e9d.mode;
              if (_0x53593a === "ultra") {
                _0x3f4857 = 6;
              } else if (_0x53593a === "performance") {
                _0x3f4857 = 2;
              }
            } catch (_0x56c1dc) {
              _0x3f4857 = 6;
            }
          }
          _0x3973eb = _0x20cca6 ? Math.max(1, Math.min(6, _0x3f4857)) : 1;
        } catch (_0x2172a9) {
          _0x3973eb = 1;
        }
        async function _0x278285(_0x563fdf) {
          if (!_0x48d02f(_0x563fdf.path, _0x2e7b07, _0x3b69e8)) {
            return;
          }
          var _0x2acb87 = _0x453427(_0x2e7b07, _0x563fdf.path);
          var _0x5af38c = null;
          try {
            _0x5af38c = await _0x246f0b.get("directories", _0x2acb87);
          } catch (_0x58af5b) {
            _0x5af38c = null;
          }
          var _0x3dc399 = _0x3f6833(_0x563fdf.inheritedNfoSignature);
          var _0x2b731e = !!_0x5af38c && _0x3f6833(_0x5af38c.inheritedNfoSignature) !== _0x3dc399;
          var _0x188ce0 = !!_0x4ebfee && !!_0x4ebfee.has(_0x2acb87) && !!_0x5af38c && _0x5af38c.status === "scanned" && !_0x7b7c08(_0x5af38c);
          if (!_0x2b731e && (_0x188ce0 || _0xfde34a(_0x5af38c, _0x21d4d5, _0x2e637d, _0x2e7b07.cloudType))) {
            await _0x4e1d9d({
              status: "running",
              scannedDirs: _0x470b0f,
              foundDirs: _0x3fdcdc,
              foundVideos: _0x152c3d.length,
              pendingDirs: _0x108f63.length,
              currentPath: _0x563fdf.path,
              currentSource: _0x2e7b07.sourceLabel || _0x2e7b07.cloudType,
              skippedFresh: true
            });
            return;
          }
          if (_0x1942d0) {
            _0x1942d0.add(_0x2acb87);
          }
          _0x470b0f++;
          await _0x4e1d9d({
            status: "running",
            scannedDirs: _0x470b0f,
            foundDirs: _0x3fdcdc,
            foundVideos: _0x152c3d.length,
            pendingDirs: _0x108f63.length,
            currentPath: _0x563fdf.path,
            currentSource: _0x2e7b07.sourceLabel || _0x2e7b07.cloudType
          });
          var _0x33929b = [];
          try {
            _0x33929b = await _0x19cf03(_0x2e7b07, _0x563fdf.path, _0x21d4d5, {
              directoryTimeoutMs: _0x17eefe()
            });
          } catch (_0x1133df) {
            var _0x23f038 = _0x4cf13b(_0x1133df, _0x2e7b07, _0x563fdf.path);
            _0x45de2b++;
            if (_0x5200a2.length < 24) {
              _0x5200a2.push(_0x23f038);
            }
            var _0x289c4d = Math.max(1000, Number(_0x2e637d.cloudSoftRetryMs) || 30000);
            var _0x459a5f = _0x23f038.retryable && (_0x23f038.code === "timeout" || _0x23f038.code === "rate_limited" || _0x23f038.status === 429 || _0x23f038.status === 408 || _0x23f038.status === 504);
            var _0x3fdc39 = _0x28cf4a && _0x23f038.retryable ? Math.max(100, Number(_0x2e637d.foregroundRetryDelayMs) || 500) : _0x459a5f ? _0x289c4d : Math.max(1000, Number(_0x2e637d.errorRetryMs) || 600000);
            var _0x20b86 = _0x23d97c() + _0x3fdc39;
            await _0x246f0b.put("directories", {
              dirKey: _0x2acb87,
              sourceId: _0x2e7b07.sourceId,
              rootId: _0x2e7b07.rootId,
              path: _0x563fdf.path,
              status: "error",
              error: _0x23f038.message,
              errorCode: _0x23f038.code,
              errorStatus: _0x23f038.status,
              retryable: _0x23f038.retryable,
              retryAfter: _0x20b86,
              inheritedNfoSignature: _0x3dc399,
              nfoContextSignature: _0x5af38c ? _0x3f6833(_0x5af38c.nfoContextSignature) : "",
              childCount: _0x5af38c ? _0x5af38c.childCount : undefined,
              signature: _0x5af38c ? _0x5af38c.signature : undefined,
              lastScannedAt: _0x5af38c ? _0x5af38c.lastScannedAt : undefined,
              lastCheckedAt: _0x23d97c(),
              updatedAt: _0x23d97c()
            });
            _0x395306++;
            if (!_0x3beca8 || _0x20b86 < _0x3beca8) {
              _0x3beca8 = _0x20b86;
            }
            await _0x4e1d9d({
              status: "running",
              scannedDirs: _0x470b0f,
              successfulDirs: _0x29d342,
              failedDirs: _0x45de2b,
              sourceErrors: _0x5200a2.slice(0, 24),
              foundDirs: _0x3fdcdc,
              foundVideos: _0x152c3d.length,
              pendingDirs: _0x108f63.length,
              futureRetryDirs: _0x395306,
              nextRetryAt: _0x3beca8,
              currentPath: _0x563fdf.path,
              currentSource: _0x2e7b07.sourceLabel || _0x2e7b07.cloudType
            });
            return;
          }
          if (_0x18a749(_0x2ed857)) {
            return "CANCELLED";
          }
          _0x29d342++;
          _0x33929b = _0x33929b || [];
          var _0x5791ba = false;
          try {
            var _0x58b52e = true;
            try {
              var _0x15837b = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
              _0x58b52e = _0x15837b.ignoreMarkerFiles !== false;
            } catch (_0x2170e9) {
              _0x58b52e = true;
            }
            if (_0x58b52e) {
              var _0x1db4b6 = false;
              for (var _0x25cd06 = 0; _0x25cd06 < _0x33929b.length; _0x25cd06++) {
                var _0x9434c = _0x33929b[_0x25cd06];
                if (!_0x9434c || _0x9434c.isDir) {
                  continue;
                }
                var _0xa65238 = _0x4d5c6a(_0x3f6833(_0x9434c.name || "")).trim();
                if (_0xa65238 === ".polarisignore" || _0xa65238 === ".nomedia") {
                  _0x1db4b6 = true;
                  break;
                }
              }
              if (_0x1db4b6) {
                _0x5791ba = true;
                var _0x1f804e = !_0x5af38c || _0x5af38c.ignoredMarkerCleanupComplete !== true;
                var _0x3c0789 = {
                  dirKey: _0x2acb87,
                  sourceId: _0x2e7b07.sourceId,
                  rootId: _0x2e7b07.rootId,
                  path: _0x563fdf.path,
                  status: _0x1f804e ? "pending" : "scanned",
                  ignoredMarker: true,
                  score: -100,
                  depth: _0x563fdf.depth || 0,
                  priority: 1,
                  childCount: _0x33929b.length,
                  ignoredMarkerCleanupPending: _0x1f804e,
                  ignoredMarkerCleanupComplete: !_0x1f804e,
                  lastScannedAt: _0x23d97c(),
                  lastCheckedAt: _0x23d97c(),
                  updatedAt: _0x23d97c()
                };
                var _0x80ae49 = false;
                try {
                  await _0x246f0b.put("directories", _0x3c0789);
                  _0x80ae49 = true;
                } catch (_0x8370f) {
                  _0x1f804e = true;
                  try {
                    console.warn("[PolarisLibrary][scrapeM-LB] 标记状态写入失败:", _0x8370f && _0x8370f.message);
                  } catch (_0x3e9fec) {}
                }
                if (_0x4ebfee) {
                  _0x4ebfee.add(_0x2acb87);
                }
                if (_0x1f804e) {
                  var _0x3bc510 = true;
                  var _0x3489af = 0;
                  try {
                    var _0x9a629b = await _0x246f0b.all("mediaFiles");
                    for (var _0x141466 = 0; _0x141466 < (_0x9a629b || []).length; _0x141466++) {
                      var _0xf3a1c6 = _0x9a629b[_0x141466];
                      if (!_0xf3a1c6 || !_0xf3a1c6.fileKey) {
                        continue;
                      }
                      if ((_0xf3a1c6.cloudType || "") !== _0x2e7b07.cloudType) {
                        continue;
                      }
                      if (_0xf3a1c6.sourceId !== _0x2e7b07.sourceId) {
                        continue;
                      }
                      if (!_0x455fe9(_0xf3a1c6.parentPath || _0xf3a1c6.path, _0x563fdf.path, _0x2e7b07.cloudType)) {
                        continue;
                      }
                      try {
                        if (!(await _0x272290(_0xf3a1c6, false))) {
                          _0x3bc510 = false;
                          continue;
                        }
                      } catch (_0x5c1f8b) {
                        _0x3bc510 = false;
                        continue;
                      }
                      _0x3489af++;
                    }
                  } catch (_0x5c2f8a) {
                    _0x3bc510 = false;
                  }
                  if (_0x3bc510) {
                    _0x3c0789.status = "scanned";
                    _0x3c0789.ignoredMarkerCleanupPending = false;
                    _0x3c0789.ignoredMarkerCleanupComplete = true;
                    _0x3c0789.updatedAt = _0x23d97c();
                    try {
                      await _0x246f0b.put("directories", _0x3c0789);
                      _0x80ae49 = true;
                    } catch (_0x3e44b4) {
                      _0x3bc510 = false;
                      _0x3c0789.status = "pending";
                      _0x3c0789.ignoredMarkerCleanupPending = true;
                      _0x3c0789.ignoredMarkerCleanupComplete = false;
                    }
                  }
                  if (_0x3489af > 0) {
                    try {
                      console.log("[PolarisLibrary][scrapeM-LB] 标记文件命中,清存量:", _0x563fdf.path, "×", _0x3489af);
                    } catch (_0x5096b1) {}
                  }
                  if (!_0x3bc510) {
                    try {
                      console.warn("[PolarisLibrary][scrapeM-LB] 标记清理未完成，保留 pending 供下轮重试:", _0x563fdf.path);
                    } catch (_0x24bbdd) {}
                  }
                }
                if (!_0x80ae49) {
                  throw new Error("ignore_marker_state_not_persisted");
                }
                try {
                  await _0x4e1d9d({
                    status: "running",
                    scannedDirs: _0x470b0f,
                    foundDirs: _0x3fdcdc,
                    foundVideos: _0x152c3d.length,
                    pendingDirs: _0x108f63.length,
                    currentPath: _0x563fdf.path,
                    currentSource: _0x2e7b07.sourceLabel || _0x2e7b07.cloudType,
                    ignoredMarker: true,
                    ignoredMarkerCleanupPending: _0x3c0789.ignoredMarkerCleanupComplete !== true
                  });
                } catch (_0x301a46) {}
                return;
              }
            }
          } catch (_0x6dd9b) {
            if (_0x5791ba) {
              throw _0x6dd9b;
            }
            try {
              console.warn("[PolarisLibrary][scrapeM-LB] 标记检测跳过:", _0x6dd9b && _0x6dd9b.message);
            } catch (_0x142068) {}
          }
          var _0x2af0a8 = _0x33929b.slice(0, _0x13c7e6);
          var _0x2eb4f5 = _0x204e09(_0x33929b, _0x563fdf.path, _0x2e7b07.cloudType);
          var _0x1f2d68 = _0x25ed24(_0x2eb4f5, _0x3dc399, _0x2e7b07.cloudType);
          var _0x54fe2c = _0x30643e(_0x563fdf.path, _0x2af0a8);
          var _0x1bdc90 = _0x5b0735(_0x33929b, _0x563fdf.path, _0x2e7b07.cloudType);
          var _0x1a4b15 = false;
          var _0x1dee6b = false;
          try {
            var _0x4effb1 = true;
            try {
              var _0xa760ac = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
              _0x4effb1 = _0xa760ac.discFolderAggregate !== false;
            } catch (_0x1880c7) {
              _0x4effb1 = true;
            }
            var _0x3435e9 = null;
            var _0x2b29a1 = null;
            var _0x46aa9f = false;
            var _0x399768 = false;
            if (_0x4effb1) {
              for (var _0x5d67f5 = 0; _0x5d67f5 < _0x33929b.length; _0x5d67f5++) {
                var _0xa70180 = _0x33929b[_0x5d67f5];
                if (!_0xa70180) {
                  continue;
                }
                var _0x26719c = _0x4d5c6a(_0x3f6833(_0xa70180.name || "")).trim();
                if (_0xa70180.isDir && _0x26719c === "bdmv") {
                  _0x3435e9 = _0xa70180;
                } else if (_0xa70180.isDir && _0x26719c === "video_ts") {
                  _0x2b29a1 = _0xa70180;
                  _0x399768 = false;
                } else if (!_0xa70180.isDir && _0x26719c === "index.bdmv") {
                  _0x46aa9f = true;
                } else if (!_0xa70180.isDir && _0x26719c === "video_ts.ifo" && !_0x2b29a1) {
                  _0x2b29a1 = null;
                  _0x399768 = true;
                }
              }
            }
            if (_0x4effb1 && (_0x3435e9 || _0x2b29a1 || _0x46aa9f || _0x399768)) {
              _0x1dee6b = true;
              _0x1a4b15 = true;
              var _0x1e0064 = _0x3435e9 || _0x46aa9f ? "bdmv" : "dvd";
              var _0x42f94e = {
                dirKey: _0x2acb87,
                sourceId: _0x2e7b07.sourceId,
                rootId: _0x2e7b07.rootId,
                path: _0x563fdf.path,
                status: "pending",
                score: 100,
                depth: _0x563fdf.depth || 0,
                priority: _0x563fdf.priority || 100,
                childCount: _0x33929b.length,
                signature: _0x1bdc90,
                discFolder: _0x1e0064,
                discCleanupPending: true,
                inheritedNfoSignature: _0x3dc399,
                nfoContextSignature: _0x1f2d68,
                lastScannedAt: _0x23d97c(),
                lastCheckedAt: _0x23d97c(),
                updatedAt: _0x23d97c()
              };
              await _0x246f0b.put("directories", _0x42f94e);
              if (_0x4ebfee) {
                _0x4ebfee.add(_0x2acb87);
              }
              var _0x1875b9 = [];
              var _0x4f52da = _0x1e0064 === "bdmv" ? /\.m2ts$/i : /\.vob$/i;
              var _0x2c76f8 = _0x563fdf.path;
              if (_0x3435e9) {
                var _0x19ce09 = _0xf75d27(_0x563fdf.path, _0x3435e9, _0x2e7b07.cloudType);
                var _0x2bd002 = _0xf75d27(_0x19ce09, {
                  name: "STREAM",
                  isDir: true
                }, _0x2e7b07.cloudType);
                _0x1875b9 = await _0x19cf03(_0x2e7b07, _0x2bd002, _0x21d4d5, {
                  directoryTimeoutMs: _0x17eefe()
                });
                _0x1875b9._dirPath = _0x2bd002;
              } else if (_0x46aa9f) {
                var _0x157982 = _0xf75d27(_0x563fdf.path, {
                  name: "STREAM",
                  isDir: true
                }, _0x2e7b07.cloudType);
                _0x1875b9 = await _0x19cf03(_0x2e7b07, _0x157982, _0x21d4d5, {
                  directoryTimeoutMs: _0x17eefe()
                });
                _0x1875b9._dirPath = _0x157982;
                _0x2c76f8 = _0x4ad6f7(_0x563fdf.path, _0x2e7b07.cloudType);
              } else if (_0x2b29a1) {
                var _0x4d8425 = _0xf75d27(_0x563fdf.path, _0x2b29a1, _0x2e7b07.cloudType);
                _0x1875b9 = await _0x19cf03(_0x2e7b07, _0x4d8425, _0x21d4d5, {
                  directoryTimeoutMs: _0x17eefe()
                });
                _0x1875b9._dirPath = _0x4d8425;
              } else {
                _0x1875b9 = _0x33929b;
                _0x1875b9._dirPath = _0x563fdf.path;
              }
              _0x1875b9 = _0x1875b9 || [];
              var _0x1bc437 = null;
              for (var _0x468d50 = 0; _0x468d50 < _0x1875b9.length; _0x468d50++) {
                var _0x5075be = _0x1875b9[_0x468d50];
                if (!_0x5075be || _0x5075be.isDir || !_0x4f52da.test(_0x3f6833(_0x5075be.name || ""))) {
                  continue;
                }
                if (!_0x1bc437 || Number(_0x5075be.size || _0x5075be.sizeBytes || 0) > Number(_0x1bc437.size || _0x1bc437.sizeBytes || 0)) {
                  _0x1bc437 = _0x5075be;
                }
              }
              var _0x2e334b = "";
              if (_0x1bc437) {
                var _0x3971e9 = _0xf75d27(_0x1875b9._dirPath, _0x1bc437, _0x2e7b07.cloudType);
                var _0x1cd315 = _0x195c30(_0x2c76f8);
                var _0x4de796 = _0x1e0064 === "bdmv" ? ".m2ts" : ".vob";
                var _0x57d8e6 = {
                  name: _0x1cd315 + _0x4de796,
                  path: _0x3971e9,
                  size: Object.prototype.hasOwnProperty.call(_0x1bc437, "sizeBytes") ? _0x1bc437.sizeBytes : _0x1bc437.size,
                  isDir: false
                };
                var _0x28ffef = await _0xdceb77(_0x2e7b07, _0x57d8e6, _0x563fdf.path, _0x2eb4f5, _0x3dc399);
                var _0x41f8d5 = _0x4f1693(_0x2e7b07, _0x3971e9);
                if (!_0x28ffef || _0x28ffef.fileKey !== _0x41f8d5) {
                  throw new Error("disc_aggregate_media_not_persisted");
                }
                _0x2e334b = _0x28ffef.fileKey;
                _0x152c3d.push(_0x28ffef);
                try {
                  console.log("[PolarisLibrary][scrapeM-A4] 原盘聚合:", _0x1cd315, "→", _0x3971e9);
                } catch (_0x2905fd) {}
              }
              if (!_0x246f0b || typeof _0x246f0b.byIndex !== "function") {
                throw new Error("disc_cleanup_index_unavailable");
              }
              var _0x40d880 = Object.create(null);
              var _0x252fa6 = [_0x563fdf.path];
              if (_0x142657(_0x1875b9._dirPath, _0x2e7b07.cloudType) !== _0x142657(_0x563fdf.path, _0x2e7b07.cloudType)) {
                _0x252fa6.push(_0x1875b9._dirPath);
              }
              for (var _0x1984da = 0; _0x1984da < _0x252fa6.length; _0x1984da++) {
                var _0x31d73b = await _0x246f0b.byIndex("mediaFiles", "parentPath", _0x252fa6[_0x1984da]);
                for (var _0x5959cd = 0; _0x5959cd < (_0x31d73b || []).length; _0x5959cd++) {
                  var _0x4bb210 = _0x31d73b[_0x5959cd];
                  if (_0x4bb210 && _0x4bb210.fileKey) {
                    _0x40d880[_0x4bb210.fileKey] = _0x4bb210;
                  }
                }
              }
              var _0x40d091 = true;
              var _0x51d5f3 = Object.keys(_0x40d880);
              for (var _0x3f833b = 0; _0x3f833b < _0x51d5f3.length; _0x3f833b++) {
                var _0x5a21b4 = _0x40d880[_0x51d5f3[_0x3f833b]];
                if (!_0x5a21b4 || _0x5a21b4.fileKey === _0x2e334b) {
                  continue;
                }
                if (_0x5a21b4.sourceId !== _0x2e7b07.sourceId || (_0x5a21b4.cloudType || "") !== _0x2e7b07.cloudType) {
                  continue;
                }
                try {
                  if (!(await _0x272290(_0x5a21b4, false))) {
                    _0x40d091 = false;
                  }
                } catch (_0x4edf31) {
                  _0x40d091 = false;
                }
              }
              if (_0x40d091) {
                _0x42f94e.status = "scanned";
                _0x42f94e.discCleanupPending = false;
                _0x42f94e.discAggregateFileKey = _0x2e334b;
                _0x42f94e.updatedAt = _0x23d97c();
                try {
                  await _0x246f0b.put("directories", _0x42f94e);
                } catch (_0x209cbe) {
                  _0x40d091 = false;
                }
              }
              if (!_0x40d091) {
                _0xcc42bd += 1;
                try {
                  console.warn("[PolarisLibrary][scrapeM-A4] 原盘清理未完成，保留 pending:", _0x563fdf.path);
                } catch (_0x1f78be) {}
              }
              await _0x4e1d9d({
                status: "running",
                scannedDirs: _0x470b0f,
                foundDirs: _0x3fdcdc,
                foundVideos: _0x152c3d.length,
                pendingDirs: _0x108f63.length + (_0x40d091 ? 0 : 1),
                currentPath: _0x563fdf.path,
                currentSource: _0x2e7b07.sourceLabel || _0x2e7b07.cloudType,
                discFolder: true,
                discCleanupPending: !_0x40d091
              });
            }
          } catch (_0x46deb2) {
            if (_0x1dee6b) {
              throw _0x46deb2;
            }
            _0x1a4b15 = false;
            try {
              console.warn("[PolarisLibrary][scrapeM-A4] 原盘检测跳过:", _0x46deb2 && _0x46deb2.message);
            } catch (_0x2d4a57) {}
          }
          if (_0x1a4b15) {
            return;
          }
          var _0x14f3ea = _0x24ca16(_0x5af38c, _0x1bdc90, _0x33929b.length, _0x1f2d68);
          var _0x256956 = true;
          try {
            var _0x331965 = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
            _0x256956 = _0x331965.staleRowSweep !== false;
          } catch (_0x1be9f6) {
            _0x256956 = true;
          }
          var _0x53fcdd = _0x256956 && (!_0x14f3ea || !!_0x5af38c && _0x5af38c.staleSweepPending === true);
          var _0x3ddc35 = {
            dirKey: _0x2acb87,
            sourceId: _0x2e7b07.sourceId,
            rootId: _0x2e7b07.rootId,
            path: _0x563fdf.path,
            status: _0x53fcdd ? "pending" : "scanned",
            score: _0x54fe2c,
            depth: _0x563fdf.depth || 0,
            priority: _0x563fdf.priority || _0x54fe2c || 1,
            childCount: _0x33929b.length,
            signature: _0x1bdc90,
            inheritedNfoSignature: _0x3dc399,
            nfoContextSignature: _0x1f2d68,
            staleSweepPending: _0x53fcdd,
            lastScannedAt: _0x23d97c(),
            lastCheckedAt: _0x23d97c(),
            updatedAt: _0x23d97c()
          };
          await _0x246f0b.put("directories", _0x3ddc35);
          if (_0x4ebfee) {
            _0x4ebfee.add(_0x2acb87);
          }
          var _0x5ed10a = false;
          for (var _0x15a560 = 0; _0x15a560 < _0x33929b.length; _0x15a560++) {
            if (_0x15a560 % 80 === 0 && _0x18a749(_0x2ed857)) {
              return "CANCELLED";
            }
            var _0x1160da = _0x33929b[_0x15a560];
            if (!_0x1160da) {
              continue;
            }
            if (_0x1160da.isDir) {
              if (_0x2e7b07.cloudType === "local" && (_0x1160da.isReparse === true || _0x1160da.isSymlink === true)) {
                continue;
              }
              var _0x38546d = _0xf75d27(_0x563fdf.path, _0x1160da, _0x2e7b07.cloudType);
              if (!_0x38546d || _0xb2ff7e(_0x1160da.name || _0x38546d)) {
                continue;
              }
              if (_0x563fdf.depth >= _0x2e637d.maxDepth) {
                if (!_0x5ed10a) {
                  _0x5ed10a = true;
                  _0x45de2b++;
                  if (_0x5200a2.length < 24) {
                    _0x5200a2.push({
                      code: "max_depth_reached",
                      message: "目录递归深度达到安全上限 " + _0x2e637d.maxDepth + ": " + _0x563fdf.path,
                      retryable: false,
                      sourceType: _0x2e7b07.cloudType,
                      sourceId: _0x2e7b07.sourceId,
                      path: _0x563fdf.path,
                      status: 0
                    });
                  }
                }
                continue;
              }
              if (!_0x48d02f(_0x38546d, _0x2e7b07, _0x3b69e8)) {
                continue;
              }
              if (_0x1f5a74(_0x38546d + "/")) {
                continue;
              }
              var _0x102533 = _0x30643e(_0x38546d, []);
              var _0x570e99 = Math.max(1, Math.max(0, _0x54fe2c) + _0x102533);
              var _0x4a5604 = _0x453427(_0x2e7b07, _0x38546d);
              var _0x359252 = null;
              try {
                _0x359252 = await _0x246f0b.get("directories", _0x4a5604);
              } catch (_0x3e7c69) {
                _0x359252 = null;
              }
              var _0x404802 = _0x65da84(_0x2eb4f5, _0x38546d, _0x2e7b07.cloudType);
              var _0x1c0247 = !!_0x359252 && _0x3f6833(_0x359252.inheritedNfoSignature) !== _0x3f6833(_0x404802);
              var _0x5130ca = !!_0x4ebfee && !!_0x4ebfee.has(_0x4a5604) && !!_0x359252 && _0x359252.status === "scanned" && !_0x7b7c08(_0x359252);
              var _0x4796d4 = !_0x1c0247 && (_0x5130ca || _0xfde34a(_0x359252, _0x21d4d5, _0x2e637d, _0x2e7b07.cloudType));
              if (!_0x359252 || _0x359252.status !== "scanned" || !_0x4796d4) {
                if (!_0x359252) {
                  _0x3fdcdc++;
                }
                if (!_0x359252 || _0x359252.status !== "pending" || _0x1c0247) {
                  await _0x246f0b.put("directories", {
                    dirKey: _0x4a5604,
                    sourceId: _0x2e7b07.sourceId,
                    rootId: _0x2e7b07.rootId,
                    path: _0x142657(_0x38546d, _0x2e7b07.cloudType),
                    status: "pending",
                    score: _0x102533,
                    depth: _0x563fdf.depth + 1,
                    priority: _0x570e99,
                    inheritedNfoSignature: _0x404802,
                    nfoContextSignature: _0x359252 ? _0x359252.nfoContextSignature : undefined,
                    childCount: _0x359252 ? _0x359252.childCount : undefined,
                    signature: _0x359252 ? _0x359252.signature : undefined,
                    lastScannedAt: _0x359252 ? _0x359252.lastScannedAt : undefined,
                    lastCheckedAt: _0x23d97c(),
                    updatedAt: _0x23d97c()
                  });
                }
                _0x3dc0a9({
                  path: _0x38546d,
                  depth: _0x563fdf.depth + 1,
                  priority: _0x570e99,
                  inheritedNfoSignature: _0x404802,
                  root: _0x2e7b07
                });
              }
            } else if (_0x2f9a67(_0x1160da)) {
              var _0x3a89c3 = _0xf75d27(_0x563fdf.path, _0x1160da, _0x2e7b07.cloudType);
              if (!_0x48d02f(_0x3a89c3, _0x2e7b07, _0x3b69e8)) {
                continue;
              }
              var _0x229ff1 = _0x14f3ea ? await _0x4c256a(_0x2e7b07, _0x1160da, _0x563fdf.path) : await _0xdceb77(_0x2e7b07, _0x1160da, _0x563fdf.path, _0x2eb4f5, _0x3dc399);
              if (_0x229ff1) {
                var _0x36db0a = _0x271688(_0x229ff1);
                if (_0x36db0a.scrapeEligible !== false) {
                  _0x152c3d.push(_0x229ff1);
                }
              }
            }
          }
          if (_0x53fcdd) {
            var _0xf29a24 = true;
            try {
              if (_0x256956 && _0x246f0b && typeof _0x246f0b.byIndex === "function") {
                var _0x10aa0d = Object.create(null);
                for (var _0x20a709 = 0; _0x20a709 < _0x33929b.length; _0x20a709++) {
                  var _0x12d161 = _0x33929b[_0x20a709];
                  if (!_0x12d161 || _0x12d161.isDir) {
                    continue;
                  }
                  var _0x1252cf = _0xf75d27(_0x563fdf.path, _0x12d161, _0x2e7b07.cloudType);
                  if (_0x1252cf) {
                    _0x10aa0d[_0x142657(_0x1252cf, _0x2e7b07.cloudType)] = 1;
                  }
                }
                var _0x1fafc5 = await _0x246f0b.byIndex("mediaFiles", "parentPath", _0x563fdf.path);
                var _0x4806a7 = 0;
                for (var _0x5ea5bd = 0; _0x5ea5bd < (_0x1fafc5 || []).length; _0x5ea5bd++) {
                  var _0xca04b5 = _0x1fafc5[_0x5ea5bd];
                  if (!_0xca04b5 || !_0xca04b5.fileKey) {
                    continue;
                  }
                  if (_0xca04b5.sourceId !== _0x2e7b07.sourceId) {
                    continue;
                  }
                  if ((_0xca04b5.cloudType || "") !== _0x2e7b07.cloudType) {
                    continue;
                  }
                  if (_0x10aa0d[_0x142657(_0xca04b5.path || "", _0x2e7b07.cloudType)]) {
                    continue;
                  }
                  try {
                    if (!(await _0x272290(_0xca04b5, false))) {
                      _0xf29a24 = false;
                      continue;
                    }
                  } catch (_0x1a2c9a) {
                    _0xf29a24 = false;
                    continue;
                  }
                  _0x4806a7++;
                }
                if (_0x4806a7 > 0) {
                  try {
                    console.log("[PolarisLibrary][cwallfix-U2清理] 目录差集清除失效行:", _0x563fdf.path, "×", _0x4806a7);
                  } catch (_0x1368e8) {}
                }
              } else {
                _0xf29a24 = false;
              }
            } catch (_0x4f0682) {
              _0xf29a24 = false;
              try {
                console.warn("[PolarisLibrary][cwallfix-U2清理] 跳过:", _0x4f0682 && _0x4f0682.message);
              } catch (_0xfed06a) {}
            }
            if (_0xf29a24) {
              _0x3ddc35.status = "scanned";
              _0x3ddc35.staleSweepPending = false;
              _0x3ddc35.updatedAt = _0x23d97c();
              try {
                await _0x246f0b.put("directories", _0x3ddc35);
              } catch (_0x54f774) {
                try {
                  console.warn("[PolarisLibrary][cwallfix-U2清理] 完成状态写入失败:", _0x54f774 && _0x54f774.message);
                } catch (_0x24f832) {}
              }
            }
          }
        }
        while (_0x108f63.length && _0x470b0f < _0x2d7197) {
          if (_0x18a749(_0x2ed857)) {
            return await _0xb5bf3c();
          }
          if (_0x28cf4a && _0x470b0f > 0 && _0x23d97c() - _0x429b32 >= _0x35b72f) {
            _0x1a8d1f = true;
            _0x44da41 = "time_budget";
            break;
          }
          _0x108f63.sort(function (_0x476991, _0x161bb9) {
            return _0x161bb9.priority - _0x476991.priority;
          });
          var _0x4bbcb6 = [];
          var _0x2156e5 = Math.min(_0x3973eb, Math.max(1, _0x2d7197 - _0x470b0f), _0x108f63.length);
          while (_0x4bbcb6.length < _0x2156e5 && _0x108f63.length) {
            var _0x47be43 = _0x108f63.shift();
            if (_0x47be43) {
              _0x47be43._dequeued = true;
            }
            _0x4bbcb6.push(_0x47be43);
          }
          if (_0x4bbcb6.length <= 1) {
            var _0x3fe90a = await _0x278285(_0x4bbcb6[0]);
            if (_0x3fe90a === "CANCELLED") {
              return await _0xb5bf3c();
            }
          } else {
            var _0x2be235 = await Promise.all(_0x4bbcb6.map(function (_0xa40c31) {
              return _0x278285(_0xa40c31);
            }));
            for (var _0x8b9843 = 0; _0x8b9843 < _0x2be235.length; _0x8b9843++) {
              if (_0x2be235[_0x8b9843] === "CANCELLED") {
                return await _0xb5bf3c();
              }
            }
          }
          await _0x4e1d9d({
            status: "running",
            scannedDirs: _0x470b0f,
            successfulDirs: _0x29d342,
            failedDirs: _0x45de2b,
            sourceErrors: _0x5200a2.slice(0, 24),
            foundDirs: _0x3fdcdc,
            foundVideos: _0x152c3d.length,
            pendingDirs: _0x108f63.length,
            futureRetryDirs: _0x395306,
            nextRetryAt: _0x3beca8
          });
          if (_0x28cf4a) {
            if (_0x152c3d.length >= _0x1e47b7) {
              _0x1a8d1f = true;
              _0x44da41 = "first_result";
            } else if (_0x23d97c() - _0x429b32 >= _0x35b72f) {
              _0x1a8d1f = true;
              _0x44da41 = "time_budget";
            } else if (_0x470b0f >= _0x2d7197 && (_0x108f63.length > 0 || _0x59aefb < _0x1cae9b.length - 1)) {
              _0x1a8d1f = true;
              _0x44da41 = "dir_budget";
            }
            if (_0x1a8d1f) {
              break;
            }
          }
        }
        _0xcc42bd += _0x108f63.length;
        if (_0x1a8d1f) {
          break;
        }
      }
      if (!_0x2ed857.skipIdentify) {
        var _0x415544 = await _0x5b4703(_0x1cae9b, _0x2ed857, _0x2e637d);
        var _0x597ab8 = Object.create(null);
        _0x152c3d.forEach(function (_0x5d3314) {
          if (_0x5d3314 && _0x5d3314.fileKey) {
            _0x597ab8[_0x5d3314.fileKey] = true;
          }
        });
        (_0x415544.files || []).forEach(function (_0x547c59) {
          if (_0x547c59 && _0x547c59.fileKey && !_0x597ab8[_0x547c59.fileKey]) {
            _0x597ab8[_0x547c59.fileKey] = true;
            _0x152c3d.push(_0x547c59);
          }
        });
        _0x3d050d = await _0x47a0ff(_0x152c3d, _0x1c9ea5, {
          cancelToken: _0x2ed857.cancelToken,
          shouldCancel: _0x2ed857.shouldCancel,
          selectedFolderPaths: _0x2ed857.selectedFolderPaths,
          onProgress: function (_0x5e7687) {
            _0x4e1d9d({
              status: "identifying",
              scannedDirs: _0x470b0f,
              foundDirs: _0x3fdcdc,
              foundVideos: _0x152c3d.length,
              pendingIdentify: _0x5e7687.pendingIdentify,
              matched: _0x5e7687.matched,
              noMatch: _0x5e7687.noMatch,
              failed: _0x5e7687.failed
            }).catch(function (_0x376ef4) {});
          }
        });
        if (_0x3d050d && _0x3d050d.cancelled) {
          return await _0xb5bf3c();
        }
        var _0x25d040 = await _0x5b4703(_0x1cae9b, _0x2ed857, _0x2e637d);
        _0x149071 = Number(_0x25d040.futureCount || 0);
        _0x3d050d.pendingIdentify = Number((_0x25d040.files || []).length) + _0x149071;
        _0x3d050d.futureIdentify = _0x149071;
        var _0x180e3e = Number(_0x25d040.nextRetryAt || 0);
        if (_0x180e3e > 0 && (!_0x3beca8 || _0x180e3e < _0x3beca8)) {
          _0x3beca8 = _0x180e3e;
        }
      } else {
        _0x3d050d = {
          matched: 0,
          noMatch: 0,
          failed: 0,
          pendingIdentify: _0x152c3d.length
        };
      }
      var _0x1024b2 = !_0x2ed857.skipIdentify ? Math.max(0, Number(_0x3d050d.pendingIdentify || 0) - _0x149071) : 0;
      var _0x3862ec = _0xcc42bd > 0 || _0x1024b2 > 0 || _0x1a8d1f || _0x470b0f >= _0x2d7197 && _0x59aefb < _0x1cae9b.length;
      var _0x453b62 = _0x5200a2.some(function (_0x173cb7) {
        return _0x173cb7 && _0x173cb7.retryable !== false;
      });
      var _0x548b2a = !_0x3862ec && _0x45de2b > 0 && !_0x453b62;
      var _0xc25b0b = _0x3862ec ? "partial" : _0x548b2a ? "error" : _0x395306 > 0 || _0x149071 > 0 ? "waiting_retry" : "done";
      var _0xbcbaba = {
        successfulDirs: _0x29d342,
        failedDirs: _0x45de2b,
        foundVideos: _0x152c3d.length
      };
      var _0x58d2cf = _0x35d25a(_0xc25b0b, _0xbcbaba);
      var _0x348eae = null;
      if (_0xc25b0b === "done" && _0x29d342 > 0 && _0x45de2b === 0 && _0xcc42bd === 0 && _0x395306 === 0 && _0x3d050d.pendingIdentify === 0) {
        _0x348eae = await _0x2b2a73(_0x1cae9b);
        if (_0x348eae === true && _0x58d2cf === "ok_empty") {
          _0x58d2cf = "ok";
        }
      }
      var _0x318b1c = _0xc25b0b === "done" && _0x58d2cf === "ok_empty" && _0x29d342 > 0 && _0x45de2b === 0 && _0xcc42bd === 0 && _0x395306 === 0 && _0x3d050d.pendingIdentify === 0 && _0x348eae === false;
      var _0x2da9e0 = {
        status: _0xc25b0b,
        outcome: _0x58d2cf,
        authoritativeEmpty: _0x318b1c,
        persistedMediaPresent: _0x348eae,
        foreground: _0x28cf4a,
        yieldReason: _0x44da41,
        scannedDirs: _0x470b0f,
        successfulDirs: _0x29d342,
        failedDirs: _0x45de2b,
        sourceErrors: _0x5200a2.slice(0, 24),
        foundDirs: _0x3fdcdc,
        foundFiles: _0x152c3d.length,
        foundVideos: _0x152c3d.length,
        pendingDirs: _0xcc42bd,
        futureRetryDirs: _0x395306,
        futureIdentifyJobs: _0x149071,
        nextRetryAt: _0x3beca8,
        pendingIdentify: _0x3d050d.pendingIdentify,
        matched: _0x3d050d.matched,
        noMatch: _0x3d050d.noMatch,
        failed: _0x3d050d.failed
      };
      await _0x4e1d9d(Object.assign({
        status: _0xc25b0b
      }, _0x2da9e0));
      return _0x2da9e0;
    } catch (_0x12e934) {
      var _0x3e2b60 = _0x4cf13b(_0x12e934, null, "");
      _0x45de2b++;
      if (_0x5200a2.length < 24) {
        _0x5200a2.push(_0x3e2b60);
      }
      await _0x4e1d9d({
        jobId: _0xede559,
        status: "error",
        outcome: "source_error",
        authoritativeEmpty: false,
        error: _0x12e934 && _0x12e934.message,
        scannedDirs: _0x470b0f,
        successfulDirs: _0x29d342,
        failedDirs: _0x45de2b,
        sourceErrors: _0x5200a2.slice(0, 24),
        foundDirs: _0x3fdcdc,
        foundFiles: _0x152c3d.length,
        foundVideos: _0x152c3d.length,
        pendingIdentify: _0x3d050d.pendingIdentify || _0x152c3d.length,
        matched: _0x3d050d.matched || 0,
        noMatch: _0x3d050d.noMatch || 0,
        failed: _0x3d050d.failed || 0,
        retryAfter: _0x23d97c() + _0x2e637d.transientRetryMs,
        updatedAt: _0x23d97c()
      });
      throw _0x12e934;
    }
  }
  function _0x50c942(_0x17f644) {
    if (Array.isArray(_0x17f644)) {
      return _0x17f644.filter(Boolean);
    }
    return _0x3f6833(_0x17f644).split(/[\/,\uFF0C|\u00B7]/).map(function (_0x511f30) {
      return _0x511f30.trim();
    }).filter(Boolean);
  }
  async function _0x314d4e(_0x512768) {
    _0x512768 = _0x512768 || {};
    var _0x24b03d = _0x1b1c73();
    if (_0x246f0b && typeof _0x246f0b.open === "function") {
      await _0x246f0b.open();
    }
    var _0x522df3 = Math.max(Number(_0x512768.limit || _0x24b03d.homeLimit), Number(_0x24b03d.homeReadLimit || 6000));
    var _0xedd3ef = _0x512768._pageMeta || null;
    var _0x3d1542 = _0x512768._pageMode === true && !!_0x512768.filter && typeof _0x246f0b.pageByIndex === "function";
    var _0x256e0c = Array.isArray(_0x512768.contentIds) ? _0x512768.contentIds.map(_0x3f6833).filter(Boolean) : null;
    var _0x25d583 = !!_0x256e0c && !!_0x256e0c.length && typeof _0x246f0b.byIndex === "function";
    var _0x3797e1 = [];
    if (_0x25d583) {
      var _0x305940 = Object.create(null);
      for (var _0x41d743 = 0; _0x41d743 < _0x256e0c.length; _0x41d743++) {
        var _0x20a977 = await _0x246f0b.byIndex("mediaFiles", "contentId", _0x256e0c[_0x41d743]);
        (_0x20a977 || []).forEach(function (_0x13c94a) {
          if (!_0x13c94a || !_0x13c94a.fileKey || _0x305940[_0x13c94a.fileKey]) {
            return;
          }
          _0x305940[_0x13c94a.fileKey] = true;
          _0x3797e1.push(_0x13c94a);
        });
      }
      if (_0xedd3ef) {
        _0xedd3ef.nextCursor = null;
        _0xedd3ef.exhausted = true;
        _0xedd3ef.scanned = _0x3797e1.length;
      }
    } else if (_0x3d1542) {
      var _0x16fbac = Math.max(1, Math.min(2000, Math.floor(Number(_0x512768.pageSize || _0x512768.limit || _0x24b03d.homeLimit) || 240)));
      var _0x257b5b = Array.isArray(_0x512768.afterCursor) && _0x512768.afterCursor.length === 3 && _0x512768.afterCursor[0] === _0x512768.filter ? _0x512768.afterCursor : null;
      var _0x4718ad = await _0x246f0b.pageByIndex("mediaFiles", "cloudUpdatedFile", {
        lower: [_0x512768.filter, 0, ""],
        upper: _0x257b5b || [_0x512768.filter, Number.MAX_SAFE_INTEGER, "￿"],
        upperOpen: !!_0x257b5b,
        direction: "prev",
        limit: _0x16fbac
      });
      _0x3797e1 = _0x4718ad && _0x4718ad.items || [];
      if (_0xedd3ef) {
        _0xedd3ef.nextCursor = _0x4718ad && _0x4718ad.nextCursor || null;
        _0xedd3ef.exhausted = !_0x4718ad || _0x4718ad.exhausted !== false;
        _0xedd3ef.scanned = _0x3797e1.length;
      }
    } else {
      _0x3797e1 = typeof _0x246f0b.allByIndex === "function" ? await _0x246f0b.allByIndex("mediaFiles", "updatedAt", _0x522df3, "prev") : await _0x246f0b.all("mediaFiles", _0x522df3);
      if (_0xedd3ef) {
        _0xedd3ef.nextCursor = null;
        _0xedd3ef.exhausted = true;
        _0xedd3ef.scanned = _0x3797e1.length;
      }
    }
    if (!_0x3d1542) {
      _0x3797e1.sort(function (_0x284d87, _0x49834f) {
        var _0x10302a = Number(_0x49834f.updatedAt || 0) - Number(_0x284d87.updatedAt || 0);
        if (_0x10302a !== 0) {
          return _0x10302a;
        }
        if (_0x24b03d.stableQueryOrderTieBreak === false) {
          return 0;
        }
        var _0x5c031a = _0x284d87 && _0x284d87.path || "";
        var _0x1f906b = _0x49834f && _0x49834f.path || "";
        if (_0x5c031a < _0x1f906b) {
          return -1;
        }
        if (_0x5c031a > _0x1f906b) {
          return 1;
        }
        return 0;
      });
    }
    var _0x44bca8 = _0x10a820(_0x512768);
    var _0x2033d7 = _0x44bca8 ? _0x981a25(_0x44bca8) : null;
    var _0xdd950d = _0x512768.includePendingTail === true;
    var _0x4b84cb = Number(_0x512768.limit || _0x24b03d.homeLimit) || 48;
    var _0x23e0f5 = Math.max(240, _0x4b84cb * 2);
    var _0x5bdaf8 = Math.max(1500, _0x4b84cb * 6);
    var _0x12d47b = 0;
    var _0x49cb74 = [];
    var _0xc4386c = [];
    var _0x242a6a = [];
    var _0x4e4408 = [];
    var _0x64adb5 = Object.create(null);
    var _0x5c6ab7 = null;
    var _0x23b5b2 = null;
    if (_0x512768.filter && _0x512768.filter !== "local") {
      try {
        var _0x11a503 = typeof _0x57f039 !== "undefined" && _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
        if (_0x11a503.cloudAccountScopedQuery !== false) {
          var _0x40e976 = _0x4d752c(_0x512768) || [];
          var _0x3a3dd6 = Object.create(null);
          var _0x1783a5 = 0;
          for (var _0x598f5f = 0; _0x598f5f < _0x40e976.length; _0x598f5f++) {
            var _0x24de48 = _0x40e976[_0x598f5f];
            if (_0x24de48 && _0x24de48.cloudType === _0x512768.filter && _0x24de48.sourceId) {
              _0x3a3dd6[_0x24de48.sourceId] = 1;
              _0x1783a5++;
            }
          }
          _0x5c6ab7 = _0x3a3dd6;
          _0x23b5b2 = _0x40e976.filter(function (_0x228ca6) {
            return _0x228ca6 && _0x228ca6.cloudType === _0x512768.filter && _0x228ca6.sourceId;
          });
        }
      } catch (_0x381487) {
        _0x5c6ab7 = Object.create(null);
        _0x23b5b2 = [];
      }
    }
    function _0x5cb747(_0x249bb6) {
      if (!_0x23b5b2 || !_0x23b5b2.length) {
        return true;
      }
      for (var _0x227f6e = 0; _0x227f6e < _0x23b5b2.length; _0x227f6e++) {
        var _0x372660 = _0x23b5b2[_0x227f6e];
        if (!_0x372660 || _0x249bb6.sourceId && _0x372660.sourceId !== _0x249bb6.sourceId) {
          continue;
        }
        if (_0x58df48(_0x249bb6, _0x372660)) {
          return true;
        }
      }
      return false;
    }
    var _0x372178 = true;
    try {
      var _0x520f53 = typeof _0x57f039 !== "undefined" && _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
      _0x372178 = _0x520f53.parallelHomeQuery !== false;
    } catch (_0x1a9531) {}
    var _0x52d43f = null;
    var _0x1f97f8 = null;
    var _0x4c88af = null;
    var _0xb5ff67 = null;
    var _0x1ab3a7 = null;
    if (_0x372178) {
      try {
        var _0x571be4 = [];
        var _0xe4f15 = _0xdd950d ? _0x5bdaf8 : Math.max(_0x4b84cb * 3, _0x4b84cb + 64);
        for (var _0xe14b76 = 0; _0xe14b76 < _0x3797e1.length && _0x571be4.length < _0xe4f15; _0xe14b76++) {
          var _0x5f0cc9 = _0x3797e1[_0xe14b76];
          if (!_0x5f0cc9 || _0x512768.filter && _0x5f0cc9.cloudType !== _0x512768.filter) {
            continue;
          }
          if (_0x5c6ab7 && (!_0x5c6ab7[_0x5f0cc9.sourceId] || !_0x5cb747(_0x5f0cc9))) {
            continue;
          }
          if (_0x512768.filter === "local" && _0x512768.activeDisk && _0x5f0cc9._diskKey !== _0x512768.activeDisk) {
            continue;
          }
          if (_0x51f537(_0x5f0cc9.parentPath || _0x5f0cc9.path, _0x5f0cc9.cloudType)) {
            continue;
          }
          if (!_0x271688(_0x5f0cc9).ok) {
            continue;
          }
          if (_0x2033d7 && !_0x2033d7.some(function (_0x291891) {
            return _0x58df48(_0x5f0cc9, _0x291891);
          })) {
            continue;
          }
          if (_0x24b03d.folderPickerWhitelist && _0x512768.selectedFolderPaths && typeof _0x512768.selectedFolderPaths.size === "number" && _0x512768.selectedFolderPaths.size > 0 && !_0x393e38(_0x5f0cc9, _0x512768.selectedFolderPaths)) {
            continue;
          }
          _0x571be4.push(_0x5f0cc9);
        }
        var _0x32de2a = 32;
        _0x52d43f = Object.create(null);
        _0x1f97f8 = Object.create(null);
        _0x4c88af = Object.create(null);
        for (var _0x16b556 = 0; _0x16b556 < _0x571be4.length; _0x16b556 += _0x32de2a) {
          var _0xf813e7 = _0x571be4.slice(_0x16b556, _0x16b556 + _0x32de2a);
          var _0x18cb2a = await Promise.all(_0xf813e7.map(function (_0x43b24d) {
            return Promise.all([_0x246f0b.get("fileMatches", _0x43b24d.fileKey), _0x246f0b.get("userOverrides", _0x43b24d.fileKey), _0x246f0b.get("identifyJobs", "identify::" + _0x43b24d.fileKey)]);
          }));
          for (var _0x2f06e2 = 0; _0x2f06e2 < _0xf813e7.length; _0x2f06e2++) {
            _0x52d43f[_0xf813e7[_0x2f06e2].fileKey] = _0x18cb2a[_0x2f06e2][0] || null;
            _0x1f97f8[_0xf813e7[_0x2f06e2].fileKey] = _0x18cb2a[_0x2f06e2][1] || null;
            _0x4c88af[_0xf813e7[_0x2f06e2].fileKey] = _0x18cb2a[_0x2f06e2][2] || null;
          }
        }
        var _0x3213dc = [];
        var _0x509cdc = Object.create(null);
        Object.keys(_0x52d43f).forEach(function (_0x2b23c3) {
          var _0x6d6b2a = _0x52d43f[_0x2b23c3];
          if (_0x6d6b2a && _0x6d6b2a.contentId && !_0x509cdc[_0x6d6b2a.contentId]) {
            _0x509cdc[_0x6d6b2a.contentId] = 1;
            _0x3213dc.push(_0x6d6b2a.contentId);
          }
        });
        Object.keys(_0x1f97f8).forEach(function (_0x24e150) {
          var _0x48b08c = _0xa86d2b(_0x1f97f8[_0x24e150]);
          if (_0x48b08c && !_0x509cdc[_0x48b08c.contentId]) {
            _0x509cdc[_0x48b08c.contentId] = 1;
            _0x3213dc.push(_0x48b08c.contentId);
          }
        });
        _0xb5ff67 = Object.create(null);
        _0x1ab3a7 = Object.create(null);
        for (var _0x4da8be = 0; _0x4da8be < _0x3213dc.length; _0x4da8be += _0x32de2a) {
          var _0x4f7974 = _0x3213dc.slice(_0x4da8be, _0x4da8be + _0x32de2a);
          var _0x51045a = await Promise.all(_0x4f7974.map(function (_0x1128e0) {
            return Promise.all([_0x246f0b.get("contents", _0x1128e0), _0x246f0b.get("classifications", _0x1128e0)]);
          }));
          for (var _0x3b20cf = 0; _0x3b20cf < _0x4f7974.length; _0x3b20cf++) {
            _0xb5ff67[_0x4f7974[_0x3b20cf]] = _0x51045a[_0x3b20cf][0] || null;
            _0x1ab3a7[_0x4f7974[_0x3b20cf]] = _0x51045a[_0x3b20cf][1] || null;
          }
        }
      } catch (_0x2768b0) {
        _0x52d43f = _0x1f97f8 = _0x4c88af = _0xb5ff67 = _0x1ab3a7 = null;
      }
    }
    for (var _0x56f983 = 0; _0x56f983 < _0x3797e1.length; _0x56f983++) {
      if (_0xdd950d) {
        if (_0x49cb74.length >= _0x4b84cb && _0xc4386c.length >= _0x23e0f5 && _0x242a6a.length >= _0x23e0f5) {
          break;
        }
      } else if (_0x4e4408.length >= _0x4b84cb) {
        break;
      }
      var _0x49bd9c = _0x3797e1[_0x56f983];
      if (!_0x49bd9c || _0x512768.filter && _0x49bd9c.cloudType !== _0x512768.filter) {
        continue;
      }
      if (_0x5c6ab7 && (!_0x5c6ab7[_0x49bd9c.sourceId] || !_0x5cb747(_0x49bd9c))) {
        continue;
      }
      if (_0x512768.filter === "local" && _0x512768.activeDisk && _0x49bd9c._diskKey !== _0x512768.activeDisk) {
        continue;
      }
      if (_0x51f537(_0x49bd9c.parentPath || _0x49bd9c.path, _0x49bd9c.cloudType)) {
        continue;
      }
      if (!_0x271688(_0x49bd9c).ok) {
        continue;
      }
      if (_0x2033d7 && !_0x2033d7.some(function (_0x2a142c) {
        return _0x58df48(_0x49bd9c, _0x2a142c);
      })) {
        continue;
      }
      if (_0x24b03d.folderPickerWhitelist && _0x512768.selectedFolderPaths && typeof _0x512768.selectedFolderPaths.size === "number" && _0x512768.selectedFolderPaths.size > 0 && !_0x393e38(_0x49bd9c, _0x512768.selectedFolderPaths)) {
        continue;
      }
      if (_0xdd950d) {
        if (_0x12d47b >= _0x5bdaf8) {
          break;
        }
        _0x12d47b++;
      }
      var _0x1ef57f = _0x52d43f && _0x49bd9c.fileKey in _0x52d43f ? _0x52d43f[_0x49bd9c.fileKey] : await _0x246f0b.get("fileMatches", _0x49bd9c.fileKey);
      var _0x41282a = _0x1f97f8 && _0x49bd9c.fileKey in _0x1f97f8 ? _0x1f97f8[_0x49bd9c.fileKey] : await _0x246f0b.get("userOverrides", _0x49bd9c.fileKey);
      var _0x401394 = _0x4c88af && _0x49bd9c.fileKey in _0x4c88af ? _0x4c88af[_0x49bd9c.fileKey] : await _0x246f0b.get("identifyJobs", "identify::" + _0x49bd9c.fileKey);
      var _0x5dc4d7 = null;
      var _0x37ba52 = false;
      var _0x13ff86 = !!_0x41282a && _0x41282a.lockedByUser === true;
      var _0x34943e = _0x13ff86 ? _0xa86d2b(_0x41282a) : null;
      if (_0x13ff86) {
        var _0x4a605a = _0x34943e ? _0xb5ff67 && _0x34943e.contentId in _0xb5ff67 ? _0xb5ff67[_0x34943e.contentId] : await _0x246f0b.get("contents", _0x34943e.contentId) : null;
        if (_0x34943e && _0x490a7e(_0x4a605a, _0x34943e)) {
          var _0x2c83b9 = _0x705274(_0x1ef57f);
          var _0x295fd4 = !!_0x2c83b9 && _0x2c83b9.contentId === _0x34943e.contentId;
          var _0x2cb755 = Object.prototype.hasOwnProperty.call(_0x41282a, "episodeMappingLockedByUser");
          var _0x50cac4 = _0x34943e.type === "movie" ? true : _0x2cb755 ? _0x41282a.episodeMappingLockedByUser === true : _0x49bd9c.episodeMappingLockedByUser === true;
          var _0x18d186 = _0x34943e.type === "tv" ? _0x50cac4 && Object.prototype.hasOwnProperty.call(_0x41282a, "episodeSpec") ? _0x41282a.episodeSpec : _0x295fd4 && _0x1ef57f.episodeSpec || _0x49bd9c.episodeSpec || null : null;
          var _0xfecf22 = _0x18d186;
          try {
            if (_0xfecf22 && _0x57f039.PolarisScrapeModel && typeof _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
              _0xfecf22 = _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec(_0xfecf22);
            }
          } catch (_0x123c1e) {
            _0xfecf22 = null;
          }
          var _0xfe4c40 = !!_0x18d186 && !_0xfecf22;
          var _0x330883 = _0xfecf22 && Array.isArray(_0xfecf22.episodes) ? _0xfecf22.episodes : [];
          _0x1ef57f = Object.assign({}, _0x295fd4 ? _0x1ef57f : {}, {
            fileKey: _0x49bd9c.fileKey,
            contentId: _0x34943e.contentId,
            status: "matched",
            confidence: 1,
            reason: "manual",
            provider: "tmdb",
            providerId: _0x34943e.id,
            mediaType: _0x34943e.type,
            decisionStatus: "accepted",
            decisionScore: 1,
            decisionMargin: 1,
            seriesIdentityStatus: _0x34943e.type === "tv" ? "confirmed" : "",
            episodeMappingLockedByUser: _0x50cac4,
            episodeSpec: _0xfecf22,
            episodeMappingStatus: _0x34943e.type !== "tv" ? "" : _0xfe4c40 ? "review_required" : _0x50cac4 ? _0xfecf22 ? "user_confirmed" : "user_cleared" : _0x3f6833(_0x295fd4 && _0x1ef57f.episodeMappingStatus || (_0xfecf22 ? "parsed" : "not_detected")),
            episodeMappingReason: _0xfe4c40 ? "invalid_locked_episode_spec" : _0x3f6833(_0x295fd4 && _0x1ef57f.episodeMappingReason || ""),
            resolvedSeason: _0x34943e.type === "tv" && _0xfecf22 && _0xfecf22.orderMode === "aired" ? _0xfecf22.season : null,
            resolvedEpisode: _0x34943e.type === "tv" && _0x330883.length ? _0x330883[0] : null,
            episodeItems: _0x34943e.type === "tv" && _0x295fd4 && Array.isArray(_0x1ef57f.episodeItems) ? _0x1ef57f.episodeItems.slice() : [],
            episodeStill: _0x34943e.type === "tv" && _0x295fd4 ? _0x3f6833(_0x1ef57f.episodeStill || "") : "",
            episodeName: _0x34943e.type === "tv" && _0x295fd4 ? _0x3f6833(_0x1ef57f.episodeName || "") : "",
            episodeOverview: _0x34943e.type === "tv" && _0x295fd4 ? _0x3f6833(_0x1ef57f.episodeOverview || "") : "",
            seasonPoster: _0x34943e.type === "tv" && _0x295fd4 ? _0x3f6833(_0x1ef57f.seasonPoster || "") : ""
          });
          _0x5dc4d7 = _0x4a605a;
          _0x37ba52 = true;
        } else {
          _0x1ef57f = {
            fileKey: _0x49bd9c.fileKey,
            contentId: "",
            status: _0x34943e ? "transient_fail" : "invalid_authority",
            reason: _0x34943e ? "locked_identity_content_missing" : "locked_override_identity_invalid",
            decisionStatus: _0x34943e ? "transient_fail" : "invalid_authority",
            retryAfter: Number(_0x1ef57f && _0x1ef57f.retryAfter || 0),
            updatedAt: Number(_0x1ef57f && _0x1ef57f.updatedAt || 0)
          };
          _0x5dc4d7 = null;
          _0x37ba52 = true;
        }
      } else if (_0x1ef57f && _0x1ef57f.status === "matched") {
        if (_0x1ef57f.contentId) {
          _0x5dc4d7 = _0xb5ff67 && _0x1ef57f.contentId in _0xb5ff67 ? _0xb5ff67[_0x1ef57f.contentId] : await _0x246f0b.get("contents", _0x1ef57f.contentId);
          _0x37ba52 = true;
        }
        var _0x28d6a0 = await _0x2486d2(_0x49bd9c.fileKey, _0x1ef57f, _0x41282a, _0x5dc4d7);
        if (!_0x28d6a0) {
          _0x1ef57f = Object.assign({}, _0x1ef57f, {
            contentId: "",
            status: "stale",
            reason: "identity_missing_commit_status"
          });
          _0x5dc4d7 = null;
          _0x37ba52 = true;
        }
      }
      if (!_0x37ba52) {
        _0x5dc4d7 = _0x1ef57f && _0x1ef57f.contentId ? _0xb5ff67 && _0x1ef57f.contentId in _0xb5ff67 ? _0xb5ff67[_0x1ef57f.contentId] : await _0x246f0b.get("contents", _0x1ef57f.contentId) : null;
      }
      var _0xa46cc9 = _0x271688(_0x49bd9c);
      var _0x453517 = !!_0x5dc4d7 && _0x5dc4d7.mediaType !== "other";
      var _0x166432 = _0x558210 && typeof _0x558210.scrapeState === "function" ? _0x558210.scrapeState({
        accepted: _0x453517,
        file: _0x49bd9c,
        match: _0x1ef57f,
        override: _0x41282a,
        job: _0x401394,
        mediaDecision: _0xa46cc9
      }) : {
        status: _0x453517 ? "scraped" : _0x58d96d(_0x1ef57f && _0x1ef57f.status) ? "needs_review" : "unidentified",
        substate: _0x453517 ? "accepted_identity" : _0x3f6833(_0x1ef57f && _0x1ef57f.status || "unmatched"),
        rank: _0x453517 ? 0 : _0x58d96d(_0x1ef57f && _0x1ef57f.status) ? 1 : 2
      };
      if (_0xa46cc9.admission === "suspect" && _0x166432.status !== "scraped") {
        continue;
      }
      var _0x234411 = _0x49bd9c.cloudType === "local" || !_0x49bd9c.cloudType && /^[a-zA-Z]:[\/\\]/.test(String(_0x49bd9c.path || "")) ? "L" : "C";
      var _0xee9371 = _0x5dc4d7 ? _0x5dc4d7.contentId + "@" + _0x234411 : _0x49bd9c.fileKey;
      if (_0x64adb5[_0xee9371]) {
        _0x64adb5[_0xee9371].sourceCount++;
        _0x64adb5[_0xee9371]._libraryFiles.push(_0x49bd9c);
        if (_0x1ef57f && _0x1ef57f.episodeMappingLockedByUser === true && _0x3f6833(_0x1ef57f.seasonPoster)) {
          var _0x10d19b = _0x64adb5[_0xee9371];
          if (_0x10d19b.episodeMappingLockedByUser !== true || !_0x3f6833(_0x10d19b.seasonPoster)) {
            _0x10d19b.seasonPoster = _0x3f6833(_0x1ef57f.seasonPoster);
            _0x10d19b.episodeMappingLockedByUser = true;
            if (_0x3f6833(_0x1ef57f.episodeMappingStatus)) {
              _0x10d19b.episodeMappingStatus = _0x3f6833(_0x1ef57f.episodeMappingStatus);
            }
          }
        }
        continue;
      }
      var _0xd0d671 = _0x5dc4d7 ? _0x1ab3a7 && _0x5dc4d7.contentId in _0x1ab3a7 ? _0x1ab3a7[_0x5dc4d7.contentId] : await _0x246f0b.get("classifications", _0x5dc4d7.contentId) : null;
      if (_0xd0d671) {
        var _0x2d982f = _0x5de5e7.normalizeType(_0xd0d671.mediaType || _0xd0d671.baseType);
        var _0x521405 = _0x5de5e7.normalizeType(_0x5dc4d7 && _0x5dc4d7.mediaType);
        if (_0x3f6833(_0xd0d671.contentId) !== _0x3f6833(_0x5dc4d7 && _0x5dc4d7.contentId) || _0x2d982f && _0x521405 && _0x2d982f !== _0x521405) {
          _0xd0d671 = null;
        }
      }
      var _0x42afbd = _0xd0d671 && _0xd0d671.mediaType || _0x5dc4d7 && _0x5dc4d7.mediaType || "other";
      var _0x307325 = {
        _libraryItem: true,
        _libraryFiles: [_0x49bd9c],
        fileKey: _0x49bd9c.fileKey,
        rootId: _0x49bd9c.rootId,
        sourceKey: _0x49bd9c.sourceKey || _0x49bd9c.sourceId || "",
        accountSourceKey: _0x49bd9c.cloudType === "local" ? "" : _0x49bd9c.accountSourceKey || _0x49bd9c.sourceKey || _0x49bd9c.sourceId || "",
        storageRootKey: _0x49bd9c.cloudType === "local" ? _0x49bd9c.storageRootKey || _0x49bd9c._diskKey || _0x49bd9c.sourceKey || _0x49bd9c.rootId || "" : _0x49bd9c.storageRootKey || "",
        contentId: _0x5dc4d7 && _0x5dc4d7.contentId,
        provider: _0x5dc4d7 && _0x5dc4d7.provider,
        providerId: _0x5dc4d7 && _0x5dc4d7.providerId,
        id: _0x5dc4d7 && _0x5dc4d7.providerId,
        sourceCount: 1,
        name: _0x49bd9c.name,
        title: _0x5dc4d7 && (_0x5dc4d7.title || _0x5dc4d7.displayTitle) || _0x49bd9c.title || _0x49bd9c.parsedTitle || _0x49bd9c.name,
        year: _0x5dc4d7 && _0x5dc4d7.year || _0x49bd9c.year || "",
        releaseDate: _0x5dc4d7 && _0x5dc4d7.releaseDate || "",
        sizeBytes: Number(_0x49bd9c.sizeBytes || 0),
        size: _0x49bd9c.size || "",
        path: _0x49bd9c.path,
        parentPath: _0x49bd9c.parentPath,
        cloudType: _0x49bd9c.cloudType,
        sourceLabel: _0x49bd9c.sourceLabel || "Library",
        _diskKey: _0x49bd9c._diskKey || "",
        deviceKey: _0x49bd9c.deviceKey || "",
        poster: _0x5dc4d7 && _0x5dc4d7.poster || _0x1ef57f && (_0x1ef57f.seasonPoster || _0x1ef57f.episodeStill) || _0x5dc4d7 && (_0x5dc4d7.seasonPoster || _0x5dc4d7.episodeStill) || "",
        backdrop: _0x5dc4d7 && _0x5dc4d7.backdrop || "",
        genre: _0xd0d671 ? _0xd0d671.genres : _0x5dc4d7 && _0x5dc4d7.genres || "",
        genres: _0x50c942(_0xd0d671 ? _0xd0d671.genres : _0x5dc4d7 && _0x5dc4d7.genres),
        originalLanguage: _0x5dc4d7 && _0x5dc4d7.originalLanguage || "",
        originCountry: _0x5dc4d7 && _0x5dc4d7.originCountry || "",
        productionCountries: _0x5dc4d7 && _0x5dc4d7.productionCountries || [],
        rating: _0x5dc4d7 && _0x5dc4d7.rating || "",
        desc: _0x5dc4d7 && _0x5dc4d7.overview || "",
        type: _0x42afbd,
        mediaType: _0x42afbd,
        season: _0x1ef57f && _0x1ef57f.resolvedSeason != null ? _0x1ef57f.resolvedSeason : _0x49bd9c.season,
        episode: _0x1ef57f && _0x1ef57f.resolvedEpisode != null ? _0x1ef57f.resolvedEpisode : _0x49bd9c.episode,
        episodeSpec: _0x1ef57f && _0x1ef57f.episodeSpec || _0x49bd9c.episodeSpec || null,
        episodeMappingStatus: _0x1ef57f && _0x1ef57f.episodeMappingStatus || "",
        episodeMappingReason: _0x1ef57f && _0x1ef57f.episodeMappingReason || "",
        episodeMappingLockedByUser: !!_0x1ef57f && _0x1ef57f.episodeMappingLockedByUser === true,
        episodeItems: _0x1ef57f && Array.isArray(_0x1ef57f.episodeItems) ? _0x1ef57f.episodeItems.slice() : [],
        episodeStill: _0x1ef57f && _0x1ef57f.episodeStill || _0x5dc4d7 && _0x5dc4d7.episodeStill || "",
        episodeName: _0x1ef57f && _0x1ef57f.episodeName || "",
        episodeOverview: _0x1ef57f && _0x1ef57f.episodeOverview || "",
        seasonPoster: _0x1ef57f && _0x1ef57f.seasonPoster || _0x5dc4d7 && _0x5dc4d7.seasonPoster || "",
        localPosterPath: _0x5dc4d7 && _0x5dc4d7.localPosterPath || _0x49bd9c.localPosterPath || "",
        localBackdropPath: _0x5dc4d7 && _0x5dc4d7.localBackdropPath || _0x49bd9c.localBackdropPath || "",
        remotePosterPath: _0x49bd9c.remotePosterPath || "",
        remoteBackdropPath: _0x49bd9c.remoteBackdropPath || "",
        tmdbLoaded: _0x453517,
        scrapeStatus: _0x166432.status,
        scrapeSubstate: _0x166432.substate,
        scrapeStatusRank: Number(_0x166432.rank || 0),
        mediaAdmission: _0xa46cc9.admission || "eligible",
        mediaReasonCodes: Array.isArray(_0xa46cc9.reasons) ? _0xa46cc9.reasons.slice() : [],
        mediaRelevanceScore: Number(_0xa46cc9.relevanceScore || 0),
        identifyJobStatus: _0x3f6833(_0x401394 && _0x401394.status),
        identifyJobReason: _0x3f6833(_0x401394 && _0x401394.reason),
        identifyJobRetryAfter: Number(_0x401394 && _0x401394.retryAfter || 0),
        matchMode: _0x41282a && _0x41282a.lockedByUser ? "manual" : _0x1ef57f && _0x1ef57f.reason,
        matchStatus: _0x1ef57f && _0x1ef57f.status || "",
        matchReason: _0x1ef57f && _0x1ef57f.reason || "",
        matchScore: Number(_0x1ef57f && (_0x1ef57f.decisionScore ?? _0x1ef57f.confidence) || 0),
        matchMargin: Number(_0x1ef57f && _0x1ef57f.decisionMargin || 0),
        matchCandidates: _0x1ef57f && Array.isArray(_0x1ef57f.decisionCandidates) ? _0x1ef57f.decisionCandidates.slice(0, 5) : [],
        _decisionStatus: _0x1ef57f && _0x1ef57f.decisionStatus || "",
        _decisionReason: _0x1ef57f && _0x1ef57f.reason || "",
        _decisionScore: Number(_0x1ef57f && (_0x1ef57f.decisionScore ?? _0x1ef57f.confidence) || 0),
        _decisionMargin: Number(_0x1ef57f && _0x1ef57f.decisionMargin || 0),
        _decisionCandidates: _0x1ef57f && Array.isArray(_0x1ef57f.decisionCandidates) ? _0x1ef57f.decisionCandidates.slice(0, 5) : [],
        matchRetryAfter: Number(_0x1ef57f && _0x1ef57f.retryAfter || 0),
        scrapeDecisionResolved: !!_0x1ef57f && (_0x1ef57f.status === "matched" || _0x1ef57f.status === "no_match" || !!_0x58d96d(_0x1ef57f.status)),
        lockedByUser: !!_0x41282a && !!_0x41282a.lockedByUser
      };
      _0x64adb5[_0xee9371] = _0x307325;
      if (_0xdd950d) {
        if (_0x307325.scrapeStatus === "scraped") {
          if (_0x49cb74.length < _0x4b84cb) {
            _0x49cb74.push(_0x307325);
          }
        } else if (_0x307325.scrapeStatus === "needs_review") {
          if (_0xc4386c.length < _0x23e0f5) {
            _0xc4386c.push(_0x307325);
          }
        } else if (_0x242a6a.length < _0x23e0f5) {
          _0x242a6a.push(_0x307325);
        }
      } else {
        _0x4e4408.push(_0x307325);
      }
    }
    if (_0xdd950d && _0x242a6a.length > 1) {
      _0x242a6a.reverse();
    }
    var _0x59aea7 = _0xdd950d ? _0x49cb74.concat(_0xc4386c, _0x242a6a) : _0x4e4408;
    if (_0xedd3ef) {
      _0xedd3ef.returned = _0x59aea7.length;
    }
    return _0x59aea7;
  }
  async function _0x34e378(_0xe506d0) {
    var _0x37084a = Object.assign({}, _0xe506d0 || {});
    var _0x513dd1 = {};
    var _0xc28d02 = Math.max(1, Math.min(2000, Math.floor(Number(_0x37084a.pageSize || _0x37084a.limit) || 240)));
    _0x37084a._pageMode = true;
    _0x37084a._pageMeta = _0x513dd1;
    _0x37084a.pageSize = _0xc28d02;
    _0x37084a.limit = _0xc28d02;
    var _0x2e1f7c = await _0x314d4e(_0x37084a);
    return {
      items: _0x2e1f7c,
      nextCursor: _0x513dd1.nextCursor || null,
      exhausted: _0x513dd1.exhausted !== false,
      scanned: Number(_0x513dd1.scanned || 0),
      returned: Number(_0x513dd1.returned || 0)
    };
  }
  function _0x25b9b8(_0x461155) {
    var _0x59fd30 = _0x3f6833(_0x461155 && _0x461155.releaseDate).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(_0x59fd30)) {
      return _0x59fd30;
    }
    var _0x33db2f = _0x3f6833(_0x461155 && _0x461155.year).replace(/\D/g, "").slice(0, 4);
    if (/^\d{4}$/.test(_0x33db2f)) {
      return _0x33db2f + "-00-00";
    } else {
      return "";
    }
  }
  async function _0x5aaace(_0x3d0518) {
    _0x3d0518 = _0x3d0518 || {};
    var _0x544008 = Math.max(1, Math.floor(Number(_0x3d0518.limit) || 4));
    if (!_0x246f0b || typeof _0x246f0b.all !== "function" || typeof _0x246f0b.byIndex !== "function") {
      return [];
    }
    await _0x246f0b.open();
    var _0x3ca354 = await _0x246f0b.all("contents");
    if (!Array.isArray(_0x3ca354) || !_0x3ca354.length) {
      return [];
    }
    var _0x5c28e7 = _0x3ca354.filter(function (_0x5a57ca) {
      if (!_0x5a57ca || !_0x5a57ca.contentId) {
        return false;
      }
      var _0x4b2c7d = _0x5de5e7.normalizeType(_0x5a57ca.mediaType);
      if (_0x4b2c7d !== "movie" && _0x4b2c7d !== "tv") {
        return false;
      }
      return !!_0x25b9b8(_0x5a57ca);
    }).sort(function (_0x413b64, _0x362b12) {
      var _0x1fed9d = _0x25b9b8(_0x413b64);
      var _0xb6d0ee = _0x25b9b8(_0x362b12);
      if (_0x1fed9d === _0xb6d0ee) {
        if (_0x3f6833(_0x413b64.contentId) < _0x3f6833(_0x362b12.contentId)) {
          return -1;
        } else {
          return 1;
        }
      }
      if (_0x1fed9d < _0xb6d0ee) {
        return 1;
      } else {
        return -1;
      }
    });
    if (!_0x5c28e7.length) {
      return [];
    }
    var _0x3344e7 = [];
    var _0x57233e = Object.create(null);
    var _0x43af48 = Math.max(_0x544008 * 2, 8);
    for (var _0x5032da = 0; _0x5032da < _0x5c28e7.length && _0x3344e7.length < _0x544008; _0x5032da += _0x43af48) {
      var _0x31cd81 = [];
      for (var _0x3e0333 = _0x5032da; _0x3e0333 < _0x5c28e7.length && _0x31cd81.length < _0x43af48; _0x3e0333++) {
        _0x31cd81.push(_0x5c28e7[_0x3e0333].contentId);
      }
      if (!_0x31cd81.length) {
        break;
      }
      var _0x2ddc21 = await _0x314d4e(Object.assign({}, _0x3d0518, {
        contentIds: _0x31cd81,
        limit: _0x31cd81.length * 4,
        includePendingTail: false
      }));
      var _0x4f5164 = Object.create(null);
      (_0x2ddc21 || []).forEach(function (_0x1900ee) {
        if (_0x1900ee && _0x1900ee.contentId && !_0x4f5164[_0x1900ee.contentId]) {
          _0x4f5164[_0x1900ee.contentId] = _0x1900ee;
        }
      });
      for (var _0x4f832e = 0; _0x4f832e < _0x31cd81.length && _0x3344e7.length < _0x544008; _0x4f832e++) {
        var _0x12f3ab = _0x4f5164[_0x31cd81[_0x4f832e]];
        if (_0x12f3ab && !_0x57233e[_0x31cd81[_0x4f832e]]) {
          _0x57233e[_0x31cd81[_0x4f832e]] = true;
          _0x3344e7.push(_0x12f3ab);
        }
      }
    }
    return _0x3344e7;
  }
  async function _0x5ec9de(_0x4cb38c) {
    _0x4cb38c = _0x4cb38c || {};
    var _0x5a6fd3 = await _0x314d4e(Object.assign({}, _0x4cb38c, {
      limit: _0x4cb38c.limit || _0x1b1c73().homeLimit
    }));
    return _0x5a6fd3.filter(function (_0x2a5c19) {
      if (!_0x2a5c19) {
        return false;
      }
      if (_0x4cb38c.mediaType && (_0x2a5c19.mediaType || _0x2a5c19.type) !== _0x4cb38c.mediaType) {
        return false;
      }
      if (_0x4cb38c.cloudType && _0x2a5c19.cloudType !== _0x4cb38c.cloudType) {
        return false;
      }
      if (_0x4cb38c.year && String(_0x2a5c19.year || "") !== String(_0x4cb38c.year)) {
        return false;
      }
      if (_0x4cb38c.genre) {
        var _0x507fd6 = _0x4d5c6a(_0x4cb38c.genre);
        var _0x52ea03 = _0x50c942(_0x2a5c19.genres || _0x2a5c19.genre).map(_0x4d5c6a);
        if (_0x52ea03.indexOf(_0x507fd6) < 0) {
          return false;
        }
      }
      return true;
    });
  }
  function _0x17a062(_0x197b67, _0x3c88e2) {
    if (!_0x197b67 || !_0x197b67.path || !_0x197b67.cloudType || !Array.isArray(_0x3c88e2)) {
      return null;
    }
    for (var _0x296929 = 0; _0x296929 < _0x3c88e2.length; _0x296929++) {
      var _0x3191dd = _0x3c88e2[_0x296929];
      if (!_0x3191dd || _0x3191dd.cloudType !== _0x197b67.cloudType) {
        continue;
      }
      var _0x3a73e3 = _0x3f6833(_0x197b67.accountSourceKey || _0x197b67._tmdbSourceKey || _0x197b67.sourceKey || "").trim();
      var _0x142c85 = _0x3f6833(_0x3191dd.accountSourceKey || _0x3191dd.sourceKey || "").trim();
      if (_0x197b67.cloudType !== "local" && (!_0x3a73e3 || !_0x142c85 || _0x142c85 !== _0x3a73e3)) {
        continue;
      }
      var _0x46eb7c = _0x3f6833(_0x197b67.storageRootKey || _0x197b67._diskKey || (_0x197b67.cloudType === "local" ? _0x197b67.sourceKey : "") || "").trim();
      var _0x252040 = _0x3f6833(_0x3191dd.storageRootKey || _0x3191dd._diskKey || (_0x3191dd.cloudType === "local" ? _0x3191dd.sourceKey : "") || "").trim();
      if (_0x197b67.cloudType === "local" && _0x46eb7c && _0x252040 && _0x46eb7c !== _0x252040) {
        continue;
      }
      if (_0x197b67._diskKey && _0x3191dd._diskKey && _0x197b67._diskKey !== _0x3191dd._diskKey) {
        continue;
      }
      if (_0x197b67.deviceKey && _0x3191dd.deviceKey && _0x197b67.deviceKey !== _0x3191dd.deviceKey) {
        continue;
      }
      if (_0x455fe9(_0x197b67.path, _0x3191dd.path, _0x3191dd.cloudType)) {
        return _0x3191dd;
      }
    }
    return null;
  }
  async function _0x31fea2(_0x5c7630, _0xa077d2) {
    var _0x1d0b3c = Array.isArray(_0x5c7630) ? _0x5c7630 : [];
    if (!_0x1d0b3c.length) {
      return {
        rows: [],
        skipped: 0
      };
    }
    await _0x246f0b.open();
    var _0x2794f7 = _0x4d752c(_0xa077d2 || {});
    var _0x45cd2e = [];
    var _0x5173b4 = 0;
    var _0x16e0ab = Object.create(null);
    for (var _0x2bcc45 = 0; _0x2bcc45 < _0x1d0b3c.length; _0x2bcc45++) {
      var _0x12a716 = _0x1d0b3c[_0x2bcc45];
      var _0x1fe9cb = _0x17a062(_0x12a716, _0x2794f7);
      if (!_0x1fe9cb) {
        _0x5173b4++;
        continue;
      }
      var _0x1bb51a = _0x195c30(_0x12a716.path) || _0x3f6833(_0x12a716.realName || _0x12a716.name);
      var _0x16ede1 = {
        name: _0x1bb51a,
        path: _0x12a716.path,
        sizeText: _0x3f6833(_0x12a716.sizeText || ""),
        modified: _0x12a716.modified || _0x12a716.mtime || "",
        isDir: false,
        deviceKey: _0x12a716.deviceKey || "",
        _diskKey: _0x12a716._diskKey || ""
      };
      var _0x3b845b = Object.prototype.hasOwnProperty.call(_0x12a716, "sizeBytes") && _0x12a716.sizeBytes != null && _0x12a716.sizeBytes !== "";
      var _0x173246 = Object.prototype.hasOwnProperty.call(_0x12a716, "size") && _0x12a716.size != null && _0x12a716.size !== "";
      if (_0x3b845b || _0x173246) {
        _0x16ede1.size = _0x3b845b ? _0x12a716.sizeBytes : _0x12a716.size;
      }
      if (!_0x2f9a67(_0x16ede1)) {
        _0x5173b4++;
        continue;
      }
      var _0x3fe9a9 = _0x4f1693(_0x1fe9cb, _0x12a716.path);
      if (_0x16e0ab[_0x3fe9a9]) {
        continue;
      }
      _0x16e0ab[_0x3fe9a9] = true;
      var _0x44b897 = await _0x246f0b.get("mediaFiles", _0x3fe9a9);
      if (!_0x44b897) {
        await _0x2601f3(_0x1fe9cb);
        _0x44b897 = await _0xdceb77(_0x1fe9cb, _0x16ede1, _0x4ad6f7(_0x12a716.path, _0x1fe9cb.cloudType), {
          artworks: [],
          nfos: []
        }, "");
      }
      if (_0x44b897) {
        _0x45cd2e.push(_0x44b897);
      } else {
        _0x5173b4++;
      }
    }
    return {
      rows: _0x45cd2e,
      skipped: _0x5173b4,
      roots: _0x2794f7
    };
  }
  async function _0x19a771(_0x11bb0d, _0x2508fa) {
    if (!Array.isArray(_0x11bb0d) || !_0x11bb0d.length) {
      return {
        seeded: 0,
        skipped: 0
      };
    }
    if (!Array.isArray(_0x2508fa) || !_0x2508fa.length) {
      return {
        seeded: 0,
        skipped: _0x11bb0d.length
      };
    }
    if (!_0x246f0b || typeof _0x246f0b.mutateManyMulti !== "function") {
      return {
        seeded: 0,
        skipped: _0x11bb0d.length,
        reason: "atomic_library_mutation_unavailable"
      };
    }
    var _0x309258 = 0;
    var _0x387d6e = 0;
    for (var _0x111a12 = 0; _0x111a12 < _0x11bb0d.length; _0x111a12++) {
      var _0x4cd602 = _0x11bb0d[_0x111a12];
      if (!_0x4cd602 || !_0x4cd602.path || !_0x4cd602.cloudType || _0x4cd602.tmdbLoaded !== true || !_0x5de5e7.validProviderId(_0x4cd602.id) || !_0x5de5e7.isAcceptedIdentity(_0x4cd602)) {
        _0x387d6e++;
        continue;
      }
      var _0x35b38c = _0x17a062(_0x4cd602, _0x2508fa);
      if (!_0x35b38c) {
        _0x387d6e++;
        continue;
      }
      try {
        var _0x59a1ad = _0x4f1693(_0x35b38c, _0x4cd602.path);
        var _0x3c1c60 = await _0x246f0b.get("fileMatches", _0x59a1ad);
        if (_0x3c1c60 && _0x3c1c60.status === "matched" && _0x3c1c60.contentId && (await _0x2486d2(_0x59a1ad, _0x3c1c60))) {
          _0x387d6e++;
          continue;
        }
        var _0xdacd55 = await _0x246f0b.get("userOverrides", _0x59a1ad);
        if (_0xdacd55 && _0xdacd55.lockedByUser === true) {
          _0x387d6e++;
          continue;
        }
        var _0x2dc612 = await _0x246f0b.get("mediaFiles", _0x59a1ad);
        var _0x1d6ebe = _0x195c30(_0x4cd602.path) || _0x4cd602.realName || _0x4cd602.name || "";
        var _0x48a6ab = _0x1d6ebe;
        try {
          if (typeof _0x57f039.pwNormalizeScrapeFilename === "function") {
            _0x48a6ab = _0x57f039.pwNormalizeScrapeFilename(_0x1d6ebe);
          }
        } catch (_0x3532f1) {
          _0x48a6ab = _0x1d6ebe;
        }
        var _0x12c692 = null;
        try {
          if (_0x57f039.PolarisScrapeModel && typeof _0x57f039.PolarisScrapeModel.mergeParsedEvidence === "function") {
            _0x12c692 = _0x57f039.PolarisScrapeModel.mergeParsedEvidence(_0x48a6ab, _0x4cd602, _0x195c30(_0x4ad6f7(_0x4cd602.path, _0x35b38c.cloudType)));
          }
        } catch (_0x439be5) {
          _0x12c692 = null;
        }
        _0x12c692 = _0x12c692 || _0x4cd602;
        var _0x4b09f6 = _0x12c692.title || _0x4cd602._parsedTitle || _0x4cd602.title || _0xf6eff5(_0x1d6ebe);
        var _0x4a862f = Array.isArray(_0x12c692.episodeNumbers) ? _0x12c692.episodeNumbers.slice() : _0x4cd602.episode != null ? [Number(_0x4cd602.episode)] : [];
        var _0x153b7f = _0x12c692.season ?? _0x4cd602.season ?? _0x4cd602._parsedSeason ?? null;
        var _0x5dca30 = _0x4a862f.length ? _0x4a862f[0] : _0x4cd602.episode ?? _0x4cd602._parsedEpisode ?? null;
        var _0x500141 = _0x12c692.episodeSpec || _0x4cd602.episodeSpec || null;
        if (_0x500141 && _0x57f039.PolarisScrapeModel && typeof _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
          _0x500141 = _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec(_0x500141);
        }
        var _0x37d242 = _0x5de5e7.normalizeType(_0x4cd602.type || _0x4cd602.mediaType);
        if (!_0x37d242) {
          _0x387d6e++;
          continue;
        }
        var _0x536e2f = "tmdb:" + _0x37d242 + ":" + Number(_0x4cd602.id);
        var _0x384afb = _0x23d97c();
        var _0x50fe8c = _0x1aefad(_0x4cd602);
        var _0x5c2818 = _0x50fe8c && (_0x4cd602.episodeMappingLockedByUser === true || _0x4cd602._episodeMappingExplicit === true);
        var _0x3112a6 = _0x37d242 === "tv" ? _0x4cd602.seriesPoster || (_0x4cd602.poster && _0x4cd602.poster !== _0x4cd602.episodeStill && _0x4cd602.poster !== _0x4cd602.seasonPoster ? _0x4cd602.poster : "") || "" : _0x4cd602.poster || _0x4cd602.seriesPoster || "";
        var _0x561a83 = await _0x246f0b.get("contents", _0x536e2f);
        var _0x22fbb2 = await _0x246f0b.get("classifications", _0x536e2f);
        var _0x8dc852 = _0x536e2f + "::poster::zh-CN";
        var _0x4bd5de = _0x536e2f + "::backdrop::zh-CN";
        var _0x4ff6a1 = _0x3112a6 ? await _0x246f0b.get("artworks", _0x8dc852) : null;
        var _0x5c5cdc = _0x4cd602.backdrop ? await _0x246f0b.get("artworks", _0x4bd5de) : null;
        var _0x25ba4d = null;
        ["sizeBytes", "size"].some(function (_0x5433ef) {
          if (!Object.prototype.hasOwnProperty.call(_0x4cd602, _0x5433ef) || _0x4cd602[_0x5433ef] == null || _0x4cd602[_0x5433ef] === "") {
            return false;
          }
          var _0x284c74 = Number(_0x4cd602[_0x5433ef]);
          if (!Number.isFinite(_0x284c74) || _0x284c74 < 0) {
            return false;
          }
          _0x25ba4d = _0x284c74;
          return true;
        });
        if (_0x25ba4d == null && _0x2dc612 && Object.prototype.hasOwnProperty.call(_0x2dc612, "sizeBytes")) {
          var _0x13b653 = Number(_0x2dc612.sizeBytes);
          if (Number.isFinite(_0x13b653) && _0x13b653 >= 0) {
            _0x25ba4d = _0x13b653;
          }
        }
        await _0x2601f3(_0x35b38c);
        var _0x150803 = Object.assign({}, _0x2dc612 || {}, {
          fileKey: _0x59a1ad,
          sourceId: _0x35b38c.sourceId,
          sourceKey: _0x35b38c.sourceKey || _0x35b38c.sourceId || "",
          accountSourceKey: _0x35b38c.cloudType === "local" ? "" : _0x35b38c.accountSourceKey || _0x35b38c.sourceKey || _0x35b38c.sourceId || "",
          storageRootKey: _0x35b38c.cloudType === "local" ? _0x35b38c.storageRootKey || _0x35b38c._diskKey || _0x35b38c.sourceKey || _0x35b38c.path || "" : _0x35b38c.storageRootKey || "",
          rootId: _0x35b38c.rootId,
          cloudType: _0x35b38c.cloudType,
          path: _0x4cd602.path,
          name: _0x1d6ebe,
          parentPath: _0x4ad6f7(_0x4cd602.path, _0x35b38c.cloudType),
          sizeBytes: _0x25ba4d,
          size: _0x3f6833(_0x4cd602.size != null && _0x4cd602.size !== "" ? _0x4cd602.size : _0x2dc612 && _0x2dc612.size || ""),
          mtime: _0x3f6833(_0x4cd602.mtime || _0x2dc612 && _0x2dc612.mtime || ""),
          ext: (_0x3f6833(_0x1d6ebe).split(".").pop() || "").toLowerCase(),
          rawTitle: _0xf6eff5(_0x1d6ebe),
          parsedTitle: _0x4b09f6,
          title: _0x4b09f6,
          year: _0x3f6833(_0x4cd602.year || _0x2dc612 && _0x2dc612.year || ""),
          season: _0x12c692.episodeOrderMode === "aired" || !_0x12c692.episodeOrderMode ? _0x153b7f : null,
          seasonEnd: _0x12c692.seasonEnd ?? _0x153b7f,
          episode: _0x5dca30,
          episodeEnd: _0x4a862f.length ? _0x4a862f[_0x4a862f.length - 1] : _0x5dca30,
          episodeNumbers: _0x4a862f,
          episodeOrderMode: _0x12c692.episodeOrderMode || (_0x153b7f != null ? "aired" : ""),
          episodeAirDate: _0x12c692.episodeAirDate || "",
          episodeSpec: _0x500141,
          sourceLabel: _0x35b38c.sourceLabel,
          deviceKey: _0x35b38c.deviceKey || "",
          _diskKey: _0x35b38c._diskKey || "",
          localPosterPath: _0x2dc612 && _0x2dc612.localPosterPath || "",
          localBackdropPath: _0x2dc612 && _0x2dc612.localBackdropPath || "",
          localNfoPath: _0x2dc612 && _0x2dc612.localNfoPath || "",
          contentId: _0x536e2f,
          identityLockedByUser: !!_0x2dc612 && _0x2dc612.identityLockedByUser === true || _0x50fe8c,
          episodeMappingLockedByUser: !!_0x2dc612 && _0x2dc612.episodeMappingLockedByUser === true || _0x5c2818,
          updatedAt: _0x384afb
        });
        if (_0x25ba4d == null) {
          delete _0x150803.sizeBytes;
        }
        _0x150803.fileSignature = _0x5981e8(_0x150803);
        _0x150803.mediaRevision = _0x1c1f1e(_0x2dc612);
        var _0x2c5d73 = _0x4cd602.seriesTitle || _0x4cd602.title || _0x4b09f6;
        var _0x43a372 = Object.assign({}, _0x561a83 || {}, {
          contentId: _0x536e2f,
          provider: "tmdb",
          providerId: Number(_0x4cd602.id),
          mediaType: _0x37d242,
          title: _0x2c5d73,
          displayTitle: _0x2c5d73,
          year: _0x3f6833(_0x4cd602.year || _0x561a83 && _0x561a83.year || ""),
          overview: _0x4cd602.desc || _0x4cd602.overview || _0x561a83 && _0x561a83.overview || "",
          genres: _0x4cd602.genre || _0x4cd602.genres || _0x561a83 && _0x561a83.genres || "",
          rating: _0x4cd602.rating && _0x4cd602.rating !== "--" ? _0x3f6833(_0x4cd602.rating) : _0x3f6833(_0x561a83 && _0x561a83.rating || ""),
          runtime: _0x4cd602.runtime || _0x561a83 && _0x561a83.runtime || "",
          poster: _0x3112a6 || _0x561a83 && _0x561a83.poster || "",
          backdrop: _0x4cd602.backdrop || _0x561a83 && _0x561a83.backdrop || "",
          updatedAt: _0x384afb
        });
        delete _0x43a372.season;
        delete _0x43a372.episode;
        delete _0x43a372.episodeStill;
        delete _0x43a372.episodeName;
        delete _0x43a372.episodeOverview;
        delete _0x43a372.seasonPoster;
        var _0xf7577c = Number(_0x4cd602._decisionScore ?? (_0x50fe8c ? 1 : _0x4cd602._matchScore ?? 0.9));
        var _0x5eb513 = Object.assign({}, _0x3c1c60 || {}, {
          fileKey: _0x59a1ad,
          contentId: _0x536e2f,
          status: "matched",
          confidence: _0xf7577c,
          reason: _0x50fe8c ? "manual" : _0x4cd602._decisionReason || _0x4cd602.matchMode || "verified_identity",
          provider: "tmdb",
          providerId: Number(_0x4cd602.id),
          mediaType: _0x37d242,
          decisionStatus: "accepted",
          decisionScore: _0xf7577c,
          decisionMargin: Number(_0x4cd602._decisionMargin || 0),
          decisionCandidates: Array.isArray(_0x4cd602._decisionCandidates) ? _0x4cd602._decisionCandidates.slice(0, 5) : [],
          decisionSource: _0x3f6833(_0x4cd602._source || _0x4cd602._candidateSource || "browser_seed"),
          seriesIdentityStatus: _0x37d242 === "tv" ? "confirmed" : "",
          episodeMappingStatus: _0x37d242 !== "tv" ? "" : _0x3f6833(_0x4cd602.episodeMappingStatus || (_0x5c2818 ? _0x500141 ? "user_confirmed" : "user_cleared" : _0x500141 && _0x500141.orderMode === "aired" ? "parsed" : "review_required")),
          episodeMappingReason: _0x37d242 === "tv" ? _0x3f6833(_0x4cd602.episodeMappingReason || "") : "",
          episodeMappingLockedByUser: _0x5c2818,
          episodeSpec: _0x500141,
          episodeItems: _0x37d242 === "tv" && Array.isArray(_0x4cd602.episodeItems) ? _0x4cd602.episodeItems.slice(0, 32) : [],
          resolvedSeason: _0x37d242 === "tv" && _0x4cd602.season != null ? Number(_0x4cd602.season) : null,
          resolvedEpisode: _0x37d242 === "tv" && _0x4cd602.episode != null ? Number(_0x4cd602.episode) : null,
          episodeStill: _0x4cd602.episodeStill || "",
          episodeName: _0x4cd602.episodeName || "",
          episodeOverview: _0x4cd602.episodeOverview || "",
          seasonPoster: _0x37d242 === "tv" ? _0x3f6833(_0x4cd602.seasonPoster || "") : "",
          updatedAt: _0x384afb
        });
        var _0x3adcf9 = _0x22fbb2 && Array.isArray(_0x22fbb2.sourceTags) ? _0x22fbb2.sourceTags.slice() : [];
        if (_0x35b38c.cloudType && _0x3adcf9.indexOf(_0x35b38c.cloudType) < 0) {
          _0x3adcf9.push(_0x35b38c.cloudType);
        }
        var _0x28a46e = Object.assign({}, _0x22fbb2 || {}, {
          contentId: _0x536e2f,
          baseType: _0x37d242 === "tv" ? "tv" : "movie",
          mediaType: _0x37d242,
          genres: _0x4cd602.genre || _0x4cd602.genres || _0x22fbb2 && _0x22fbb2.genres || "",
          sourceTags: _0x3adcf9,
          userTags: _0x22fbb2 && Array.isArray(_0x22fbb2.userTags) ? _0x22fbb2.userTags.slice() : [],
          confidence: _0x22fbb2 && _0x22fbb2.lockedByUser === true ? 1 : _0xf7577c,
          lockedByUser: !!_0x22fbb2 && _0x22fbb2.lockedByUser === true || _0x50fe8c,
          updatedAt: _0x384afb
        });
        var _0x5ef358 = {
          mediaFiles: [_0x150803],
          contents: [_0x43a372],
          fileMatches: [_0x5eb513],
          classifications: [_0x28a46e]
        };
        if (_0x50fe8c) {
          var _0x53fa36 = _0x2e1a47(_0x150803, Object.assign({}, _0x4cd602, {
            id: Number(_0x4cd602.id),
            type: _0x37d242,
            matchMode: "manual",
            episodeSpec: _0x500141,
            episodeMappingLockedByUser: _0x5c2818
          }), _0x536e2f, _0x37d242, _0x2c5d73, _0x384afb);
          _0x5ef358.userOverrides = [Object.assign({}, _0xdacd55 || {}, _0x53fa36)];
        }
        var _0x1246ce = [];
        if (_0x3112a6) {
          _0x1246ce.push(Object.assign({}, _0x4ff6a1 || {}, {
            artworkKey: _0x8dc852,
            contentId: _0x536e2f,
            type: "poster",
            lang: "zh-CN",
            remoteUrl: _0x3112a6,
            status: "ready",
            updatedAt: _0x384afb
          }));
        }
        if (_0x4cd602.backdrop) {
          _0x1246ce.push(Object.assign({}, _0x5c5cdc || {}, {
            artworkKey: _0x4bd5de,
            contentId: _0x536e2f,
            type: "backdrop",
            lang: "zh-CN",
            remoteUrl: _0x4cd602.backdrop,
            status: "ready",
            updatedAt: _0x384afb
          }));
        }
        if (_0x1246ce.length) {
          _0x5ef358.artworks = _0x1246ce;
        }
        var _0x236caf = [_0x6027cf(_0x2dc612, _0x59a1ad), _0x54bef0(_0x59a1ad, _0xdacd55), _0x1df7b6(_0x59a1ad, _0x3c1c60), _0x570f08("contents", _0x536e2f, _0x561a83, ["updatedAt", "provider", "providerId", "mediaType"]), _0x570f08("classifications", _0x536e2f, _0x22fbb2, ["updatedAt", "baseType", "mediaType", "lockedByUser"])];
        if (_0x3112a6) {
          _0x236caf.push(_0x570f08("artworks", _0x8dc852, _0x4ff6a1, ["updatedAt", "remoteUrl", "localPath"]));
        }
        if (_0x4cd602.backdrop) {
          _0x236caf.push(_0x570f08("artworks", _0x4bd5de, _0x5c5cdc, ["updatedAt", "remoteUrl", "localPath"]));
        }
        await _0x246f0b.mutateManyMulti({
          puts: _0x5ef358,
          guards: _0x236caf
        });
        _0x309258++;
      } catch (_0x436ec3) {
        _0x387d6e++;
        if (!_0x3f9170(_0x436ec3)) {
          console.warn("[PolarisLibrary] seed item failed:", _0x4cd602 && _0x4cd602.path, _0x436ec3 && _0x436ec3.message);
        }
      }
    }
    if (_0x309258 > 0) {
      console.log("[PolarisLibrary] seedFromCurrentScraped: 原子种子化", _0x309258, "条,跳过", _0x387d6e, "条");
    }
    return {
      seeded: _0x309258,
      skipped: _0x387d6e
    };
  }
  var _0x2fc8ea = new Set();
  function _0x49e418(_0x154c10, _0xbf9b88) {
    var _0x1d3ec7 = _0xbf9b88.cancelToken || _0xbf9b88.sessionVisited || {};
    if (_0x2fc8ea.has(_0x1d3ec7)) {
      return;
    }
    _0x2fc8ea.add(_0x1d3ec7);
    (async function () {
      try {
        var _0x293882 = _0x1b1c73();
        var _0x45fb2e = Math.max(1, Number(_0x293882.maxPartialPasses || 1000));
        var _0x3f5c43 = Math.max(0, Number(_0x293882.partialBatchDelayMs || 260));
        var _0x4d9d94 = 1;
        function _0x2b3aa2() {
          if (_0xbf9b88.cancelToken && _0xbf9b88.cancelToken.cancelled) {
            return true;
          }
          if (typeof _0xbf9b88.shouldCancel === "function") {
            try {
              return !!_0xbf9b88.shouldCancel();
            } catch (_0x1a0731) {}
          }
          return false;
        }
        async function _0x54521() {
          while (!_0x2b3aa2()) {
            var _0x43e787 = _0x1fdf64 && _0x1fdf64.status || "";
            if (_0x43e787 !== "waiting_retry") {
              return true;
            }
            var _0x4e73a6 = Number(_0x1fdf64 && _0x1fdf64.nextRetryAt || 0);
            if (!Number.isFinite(_0x4e73a6) || _0x4e73a6 <= 0) {
              return false;
            }
            var _0x3e1dcc = Math.max(0, _0x4e73a6 - _0x23d97c());
            if (_0x3e1dcc <= 0) {
              return true;
            }
            await new Promise(function (_0x2cd4b1) {
              setTimeout(_0x2cd4b1, Math.min(1000, _0x3e1dcc));
            });
          }
          return false;
        }
        while (_0x4d9d94 < _0x45fb2e) {
          if (_0x2b3aa2()) {
            break;
          }
          var _0x3ef1ce = _0x1fdf64 && _0x1fdf64.status || "";
          if (_0x3ef1ce === "partial") {
            await new Promise(function (_0x2bfc51) {
              setTimeout(_0x2bfc51, _0x3f5c43);
            });
          } else if (_0x3ef1ce === "waiting_retry") {
            if (!(await _0x54521())) {
              break;
            }
            if ((_0x1fdf64 && _0x1fdf64.status || "") !== "waiting_retry") {
              continue;
            }
          } else {
            break;
          }
          if (_0x2b3aa2()) {
            break;
          }
          await _0x5d7531(_0x154c10, !!_0xbf9b88.forceScan, {
            cancelToken: _0xbf9b88.cancelToken || null,
            shouldCancel: _0xbf9b88.shouldCancel,
            forceIdentify: _0xbf9b88.forceIdentify,
            skipIdentify: _0xbf9b88.skipIdentify,
            selectedFolderPaths: _0xbf9b88.selectedFolderPaths || null,
            scanBudgetMultiplier: Number(_0xbf9b88.scanBudgetMultiplier) || 1,
            sessionVisited: _0xbf9b88.sessionVisited,
            sessionAttempted: _0xbf9b88.sessionAttempted,
            foreground: false
          });
          _0x4d9d94++;
        }
      } catch (_0x2926e0) {
        console.warn("[PolarisLibrary] 后台续扫中止:", _0x2926e0 && _0x2926e0.message);
      } finally {
        _0x2fc8ea.delete(_0x1d3ec7);
      }
    })();
  }
  async function _0x5f3957(_0x3e1be2) {
    _0x3e1be2 = _0x3e1be2 || {};
    if (!_0x2f5ffd()) {
      return {
        used: false,
        items: []
      };
    }
    await _0x246f0b.open();
    var _0x4cdd52 = _0x4d752c(_0x3e1be2);
    if (Array.isArray(_0x3e1be2.currentScraped) && _0x3e1be2.currentScraped.length && _0x4cdd52.length) {
      try {
        await _0x19a771(_0x3e1be2.currentScraped, _0x4cdd52);
      } catch (_0x23aac2) {
        console.warn("[PolarisLibrary] seedFromCurrentScraped skipped:", _0x23aac2 && _0x23aac2.message);
      }
    }
    var _0x318b79 = null;
    if (!_0x4cdd52.length) {
      var _0x3ff848 = _0x3f6833(_0x3e1be2.filter || "cloud");
      var _0xf83a45 = {
        code: "not_configured",
        kind: "cloud_source",
        message: _0x3ff848 + " 未配置有效媒体库来源",
        status: 0,
        retryable: false,
        sourceType: _0x3ff848,
        sourceLabel: _0x3ff848,
        path: "/",
        at: _0x23d97c()
      };
      _0x318b79 = {
        status: "error",
        outcome: "source_error",
        authoritativeEmpty: false,
        scannedDirs: 0,
        successfulDirs: 0,
        failedDirs: 1,
        foundDirs: 0,
        foundFiles: 0,
        foundVideos: 0,
        pendingDirs: 0,
        futureRetryDirs: 0,
        pendingIdentify: 0,
        sourceErrors: [_0xf83a45]
      };
      _0x1fdf64 = Object.assign({
        jobId: "scan::not-configured::" + _0x3ff848,
        rootCount: 0,
        startedAt: _0x23d97c(),
        updatedAt: _0x23d97c()
      }, _0x318b79);
    } else {
      try {
        var _0x49e83d = !!_0x3e1be2.force || !!_0x3e1be2.forceScan || !!_0x3e1be2.scanForce;
        var _0x534138 = _0x3e1be2.forceIdentify == null ? !!_0x3e1be2.force : !!_0x3e1be2.forceIdentify;
        var _0x92c2a6 = new Set();
        var _0x3c1a2a = new Set();
        _0x318b79 = await _0x5d7531(_0x4cdd52, _0x49e83d, {
          cancelToken: _0x3e1be2.cancelToken || null,
          shouldCancel: _0x3e1be2.shouldCancel,
          forceIdentify: _0x534138,
          skipIdentify: !!_0x3e1be2.skipIdentify,
          selectedFolderPaths: _0x3e1be2.selectedFolderPaths || null,
          scanBudgetMultiplier: Number(_0x3e1be2.scanBudgetMultiplier) || 1,
          sessionVisited: _0x92c2a6,
          sessionAttempted: _0x3c1a2a,
          foreground: _0x3e1be2.foregroundScan !== false
        });
        var _0x5b1234 = _0x1fdf64 && _0x1fdf64.status || "";
        if ((_0x5b1234 === "partial" || _0x5b1234 === "waiting_retry") && (!_0x3e1be2.cancelToken || !_0x3e1be2.cancelToken.cancelled)) {
          _0x49e418(_0x4cdd52, {
            cancelToken: _0x3e1be2.cancelToken || null,
            shouldCancel: _0x3e1be2.shouldCancel,
            forceIdentify: _0x534138,
            skipIdentify: !!_0x3e1be2.skipIdentify,
            selectedFolderPaths: _0x3e1be2.selectedFolderPaths || null,
            scanBudgetMultiplier: Number(_0x3e1be2.scanBudgetMultiplier) || 1,
            sessionVisited: _0x92c2a6,
            sessionAttempted: _0x3c1a2a,
            forceScan: _0x49e83d
          });
        }
      } catch (_0x476e17) {
        console.warn("[PolarisLibrary] scan failed, legacy fallback may continue:", _0x476e17 && _0x476e17.message);
        var _0x80fbff = _0x4cf13b(_0x476e17, _0x4cdd52[0], _0x4cdd52[0] && _0x4cdd52[0].path);
        _0x318b79 = Object.assign({}, _0x1fdf64 || {}, {
          status: "error",
          outcome: "source_error",
          authoritativeEmpty: false,
          sourceErrors: _0x1fdf64 && Array.isArray(_0x1fdf64.sourceErrors) && _0x1fdf64.sourceErrors.length ? _0x1fdf64.sourceErrors : [_0x80fbff]
        });
      }
    }
    var _0x411d1d = await _0x314d4e(_0x3e1be2);
    if (_0x318b79 && _0x318b79.authoritativeEmpty === true && _0x411d1d.length > 0) {
      _0x318b79.authoritativeEmpty = false;
      if (_0x318b79.outcome === "ok_empty") {
        _0x318b79.outcome = "ok";
      }
    }
    return {
      used: _0x411d1d.length > 0,
      items: _0x411d1d,
      roots: _0x4cdd52.length,
      scan: _0x318b79,
      progress: _0x1fdf64
    };
  }
  async function _0x52548a() {
    if (!_0x2f5ffd()) {
      return _0x1fdf64 || null;
    }
    await _0x246f0b.open();
    if (_0x1fdf64) {
      return _0x1fdf64;
    }
    try {
      var _0x5735f2 = typeof _0x246f0b.allByIndex === "function" ? await _0x246f0b.allByIndex("scanJobs", "updatedAt", 1, "prev") : [];
      _0x1fdf64 = _0x5735f2 && _0x5735f2.length ? _0x5735f2[0] : null;
    } catch (_0xd9df54) {
      _0x1fdf64 = null;
    }
    return _0x1fdf64;
  }
  async function _0x272f75(_0x318a42) {
    _0x318a42 = _0x318a42 || {};
    if (!_0x246f0b || typeof _0x246f0b.open !== "function") {
      throw new Error("directory_database_unavailable");
    }
    await _0x246f0b.open();
    var _0x5bb861 = Math.max(1, Number(_0x318a42.limit || 600));
    var _0x32b990 = _0x318a42.status || "scanned";
    var _0xebd454 = _0x4d752c(_0x318a42 || {});
    if (!Array.isArray(_0xebd454)) {
      throw new Error("directory_root_scope_invalid");
    }
    var _0x11f0a0 = _0xebd454.filter(function (_0x4d18bd) {
      if (!_0x4d18bd) {
        return false;
      }
      if (_0x318a42.filter && _0x4d18bd.cloudType !== _0x318a42.filter) {
        return false;
      }
      if (_0x318a42.filter === "local" && _0x318a42.activeDisk && _0x4d18bd._diskKey && _0x4d18bd._diskKey !== _0x318a42.activeDisk) {
        return false;
      }
      return true;
    });
    if (!_0x11f0a0.length) {
      return [];
    }
    var _0x1cba2e = Object.create(null);
    _0x11f0a0.forEach(function (_0x5381fa) {
      if (_0x5381fa && _0x5381fa.rootId) {
        _0x1cba2e[_0x5381fa.rootId] = _0x5381fa;
      }
    });
    var _0x4277db = [];
    if (typeof _0x246f0b.byIndex === "function") {
      for (var _0x52ac91 = 0; _0x52ac91 < _0x11f0a0.length; _0x52ac91++) {
        var _0x3ad6ea = _0x11f0a0[_0x52ac91].rootId;
        if (!_0x3ad6ea) {
          continue;
        }
        var _0x369bbd = await _0x246f0b.byIndex("directories", "rootStatus", [_0x3ad6ea, _0x32b990], _0x5bb861);
        if (Array.isArray(_0x369bbd)) {
          _0x4277db = _0x4277db.concat(_0x369bbd);
        }
        if (_0x4277db.length >= _0x5bb861) {
          break;
        }
      }
    } else if (typeof _0x246f0b.allByIndex === "function") {
      _0x4277db = await _0x246f0b.allByIndex("directories", "updatedAt", _0x5bb861, "prev");
    } else if (typeof _0x246f0b.all === "function") {
      _0x4277db = await _0x246f0b.all("directories", _0x5bb861);
    } else {
      throw new Error("directory_database_reader_unavailable");
    }
    return (_0x4277db || []).filter(function (_0x1819bd) {
      if (!_0x1819bd || !_0x1819bd.path) {
        return false;
      }
      if (_0x1819bd.status !== _0x32b990) {
        return false;
      }
      if (!_0x1819bd.rootId || !_0x1cba2e[_0x1819bd.rootId]) {
        return false;
      }
      return true;
    }).map(function (_0xd6d518) {
      var _0x1f9a45 = _0x1cba2e[_0xd6d518.rootId] || {};
      return {
        path: _0xd6d518.path,
        sourceId: _0xd6d518.sourceId,
        rootId: _0xd6d518.rootId,
        cloudType: _0x1f9a45.cloudType || _0x318a42.filter || "",
        sourceKey: _0x1f9a45.sourceKey || _0x1f9a45.sourceId || "",
        accountSourceKey: _0x1f9a45.accountSourceKey || "",
        storageRootKey: _0x1f9a45.storageRootKey || "",
        rootPath: _0x1f9a45.path || "",
        sourceLabel: _0x1f9a45.sourceLabel || "",
        _diskKey: _0x1f9a45._diskKey || "",
        deviceKey: _0x1f9a45.deviceKey || "",
        stack: Array.isArray(_0x1f9a45.stack) ? _0x1f9a45.stack.slice(0) : undefined,
        score: Number(_0xd6d518.score || 0),
        depth: Number(_0xd6d518.depth || 0),
        childCount: Number(_0xd6d518.childCount || 0),
        lastScannedAt: Number(_0xd6d518.lastScannedAt || _0xd6d518.updatedAt || 0),
        status: _0xd6d518.status
      };
    });
  }
  function _0x43130f(_0x92a801, _0x1e1f50) {
    var _0x528bb5 = _0x3f6833(_0x92a801).replace(/\\/g, "/").replace(/\/{2,}/g, "/");
    if (_0x528bb5.length > 1) {
      _0x528bb5 = _0x528bb5.replace(/\/+$/, "");
    }
    if (_0x1e1f50 === "local") {
      return _0x528bb5.toLowerCase();
    } else {
      return _0x528bb5;
    }
  }
  function _0x5396dd(_0x7d18f3, _0x399de4) {
    var _0x537d09 = _0x7d18f3 || {};
    var _0x3e7e27 = _0x3f6833(_0x399de4 || _0x537d09.cloudType || _0x537d09.type);
    if (_0x3e7e27 === "local") {
      return _0x3f6833(_0x537d09.storageRootKey || _0x537d09._diskKey || _0x537d09.diskKey || _0x537d09.sourceKey || _0x537d09.rootId);
    } else {
      return _0x3f6833(_0x537d09.accountSourceKey || _0x537d09.sourceKey || _0x537d09.sourceId || _0x537d09.deviceKey);
    }
  }
  function _0x4d1778(_0x5ea10a, _0x4f1de2, _0x37c4fc, _0x5ead1d) {
    return [_0x3f6833(_0x4f1de2 || ""), _0x3f6833(_0x37c4fc || ""), _0x3f6833(_0x5ead1d || ""), _0x43130f(_0x5ea10a, _0x4f1de2 || "")].join("::");
  }
  async function _0x3a6bbb(_0x521d15) {
    var _0x4844dc = [];
    try {
      if (typeof _0x246f0b.allByIndex === "function") {
        _0x4844dc = await _0x246f0b.allByIndex("mediaFiles", "updatedAt", _0x521d15 || 8000, "prev");
      } else if (typeof _0x246f0b.all === "function") {
        _0x4844dc = await _0x246f0b.all("mediaFiles", _0x521d15 || 8000);
      }
    } catch (_0x4037f9) {
      _0x4844dc = [];
    }
    if (Array.isArray(_0x4844dc)) {
      return _0x4844dc;
    } else {
      return [];
    }
  }
  var _0x337c89 = null;
  async function _0x5c83b6(_0x5aa276, _0x41a0e9, _0x167bae) {
    try {
      _0x167bae = _0x167bae || {};
      if (!_0x5aa276) {
        return [];
      }
      if (!_0x246f0b || typeof _0x246f0b.open !== "function") {
        if (_0x167bae.throwOnReadError) {
          throw new Error("sibling_database_unavailable");
        }
        return [];
      }
      var _0x14ea9a = _0x41a0e9 === "local" ? "" : _0x3f6833(_0x167bae.accountSourceKey || _0x167bae.sourceKey || _0x167bae._tmdbSourceKey || "").trim();
      var _0x1b49cb = _0x41a0e9 === "local" ? _0x3f6833(_0x167bae.storageRootKey || _0x167bae._diskKey || _0x167bae.sourceKey || _0x167bae._tmdbSourceKey || "").trim() : "";
      if (_0x526960(_0x41a0e9) && !_0x14ea9a) {
        return [];
      }
      await _0x246f0b.open();
      var _0x4262d1 = null;
      try {
        if (typeof _0x246f0b.byIndex === "function") {
          var _0x4f5ee1 = await _0x246f0b.byIndex("mediaFiles", "parentPath", _0x5aa276);
          if (Array.isArray(_0x4f5ee1)) {
            _0x4262d1 = _0x4f5ee1;
          }
        }
      } catch (_0x4a134d) {
        _0x4262d1 = null;
      }
      if (!_0x4262d1) {
        if (!_0x337c89) {
          _0x337c89 = (typeof _0x246f0b.all === "function" ? _0x246f0b.all("mediaFiles") : _0x3a6bbb(8000)).then(function (_0x335d4d) {
            _0x337c89 = null;
            return _0x335d4d;
          }, function (_0x1e03b2) {
            _0x337c89 = null;
            throw _0x1e03b2;
          });
        }
        _0x4262d1 = await _0x337c89;
      }
      var _0x3b7943 = [];
      for (var _0x3182ac = 0; _0x3182ac < _0x4262d1.length; _0x3182ac++) {
        var _0x10df07 = _0x4262d1[_0x3182ac];
        if (!_0x10df07 || !_0x10df07.name) {
          continue;
        }
        if (_0x10df07.parentPath !== _0x5aa276) {
          continue;
        }
        if ((_0x10df07.cloudType || "") !== _0x41a0e9) {
          continue;
        }
        var _0x188d0a = _0x41a0e9 === "local" ? "" : _0x3f6833(_0x10df07.accountSourceKey || _0x10df07.sourceKey || _0x10df07.sourceId || "").trim();
        var _0x4a14d4 = _0x41a0e9 === "local" ? _0x3f6833(_0x10df07.storageRootKey || _0x10df07._diskKey || _0x10df07.sourceKey || _0x10df07.rootId || "").trim() : "";
        if (_0x14ea9a && _0x188d0a !== _0x14ea9a) {
          continue;
        }
        if (_0x1b49cb && _0x4a14d4 !== _0x1b49cb) {
          continue;
        }
        var _0x4346ea = _0x167bae.forScrapeContext ? await _0xeb65b5(_0x10df07) : {
          name: _0x10df07.name || "",
          realName: _0x10df07.name || "",
          alias: "",
          explicitAlias: false
        };
        var _0x466a6a = _0x4346ea.name || _0x10df07.name || "";
        var _0x2c6476 = null;
        try {
          if (typeof _0x57f039.pwParse === "function") {
            _0x2c6476 = _0x57f039.pwParse(_0x466a6a);
          }
        } catch (_0x4ca30e) {
          _0x2c6476 = null;
        }
        var _0x27d244 = {
          name: _0x167bae.forScrapeContext ? _0x466a6a : _0x10df07.name || "",
          _realName: _0x10df07.name || "",
          _scrapeName: _0x466a6a,
          _userAliasApplied: _0x4346ea.explicitAlias === true,
          path: _0x10df07.path || "",
          sourceKey: _0x10df07.sourceKey || _0x10df07.sourceId || "",
          _tmdbSourceKey: _0x10df07.sourceKey || _0x10df07.sourceId || "",
          accountSourceKey: _0x188d0a,
          storageRootKey: _0x4a14d4,
          _diskKey: _0x10df07._diskKey || "",
          size: _0x10df07.size || "",
          sizeBytes: Number(_0x10df07.sizeBytes || 0),
          title: _0x2c6476 && _0x2c6476.title || _0x10df07.title || _0x10df07.name || "",
          year: _0x2c6476 && _0x2c6476.year ? String(_0x2c6476.year) : _0x10df07.year || "",
          _parsedTitle: _0x2c6476 && _0x2c6476.title || _0x10df07.title || "",
          _parsedSeason: _0x2c6476 && _0x2c6476.season != null ? _0x2c6476.season : _0x10df07.season ?? null,
          _parsedEpisode: _0x2c6476 && _0x2c6476.episode != null ? _0x2c6476.episode : _0x10df07.episode ?? null,
          _parsedIsTV: !!_0x2c6476 && !!_0x2c6476.isTV,
          _identityEvidence: []
        };
        if (_0x167bae.withPoster && _0x10df07.fileKey) {
          try {
            var _0x188074 = await _0x246f0b.get("fileMatches", _0x10df07.fileKey);
            if (_0x188074 && _0x188074.contentId && (await _0x2486d2(_0x10df07.fileKey, _0x188074))) {
              var _0x24db4c = await _0x246f0b.get("contents", _0x188074.contentId);
              if (_0x24db4c) {
                _0x27d244.contentId = _0x188074.contentId;
                _0x27d244.poster = _0x188074.episodeStill || _0x188074.seasonPoster || _0x24db4c.poster || _0x24db4c.seasonPoster || _0x24db4c.episodeStill || "";
                _0x27d244.title = _0x24db4c.title || _0x24db4c.displayTitle || _0x27d244.title;
                _0x27d244.year = _0x24db4c.year || _0x27d244.year;
                _0x27d244.mediaType = _0x24db4c.mediaType || "";
                if (_0x167bae.withPoster && !_0x167bae.forScrapeContext && _0x188074.episodeMappingLockedByUser === true && _0x188074.episodeSpec) {
                  var _0x1140ea = _0x188074.episodeSpec;
                  try {
                    if (_0x57f039.PolarisScrapeModel && typeof _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec === "function") {
                      _0x1140ea = _0x57f039.PolarisScrapeModel.normalizeEpisodeSpec(_0x1140ea) || _0x1140ea;
                    }
                  } catch (_0x204e85) {}
                  if (_0x1140ea && _0x1140ea.orderMode === "aired" && _0x1140ea.season != null) {
                    _0x27d244._parsedSeason = _0x1140ea.season;
                    _0x27d244.season = _0x1140ea.season;
                  }
                  if (_0x1140ea && Array.isArray(_0x1140ea.episodes) && _0x1140ea.episodes.length) {
                    _0x27d244._parsedEpisode = _0x1140ea.episodes[0];
                    _0x27d244.episode = _0x1140ea.episodes[0];
                  }
                }
              }
            }
          } catch (_0x4adae6) {}
        }
        _0x3b7943.push(_0x27d244);
      }
      return _0x3b7943;
    } catch (_0x107737) {
      if (_0x167bae && _0x167bae.throwOnReadError) {
        throw _0x107737;
      }
      console.warn("[PolarisLibrary] querySiblingPool skipped:", _0x107737 && _0x107737.message);
      return [];
    }
  }
  async function _0x133d2e(_0x1ba1f4) {
    try {
      if (!_0x246f0b || typeof _0x246f0b.open !== "function") {
        return {};
      }
      await _0x246f0b.open();
      var _0x2a0971 = Array.isArray(_0x1ba1f4) ? _0x1ba1f4 : [];
      var _0x37d97e = [];
      var _0x1bbbc0 = Object.create(null);
      _0x2a0971.forEach(function (_0x4778ae) {
        var _0x4037ce = _0x4778ae && (_0x4778ae.path || _0x4778ae.folderPath);
        if (!_0x4037ce) {
          return;
        }
        var _0x672e84 = _0x4778ae.cloudType || _0x4778ae.type || "";
        var _0x3c9577 = _0x4778ae._diskKey || _0x4778ae.diskKey || "";
        var _0x408711 = _0x5396dd(_0x4778ae, _0x672e84);
        var _0x53b10a = _0x142657(_0x4037ce, _0x672e84 || "");
        var _0x3a6f9f = _0x4d1778(_0x53b10a, _0x672e84, _0x408711, _0x3c9577);
        if (_0x1bbbc0[_0x3a6f9f] == null) {
          _0x37d97e.push({
            path: _0x53b10a,
            rawPath: _0x4037ce,
            cloudType: _0x672e84,
            ownerIdentity: _0x408711,
            _diskKey: _0x3c9577,
            key: _0x3a6f9f
          });
          _0x1bbbc0[_0x3a6f9f] = 0;
          _0x1bbbc0[_0x4037ce] = 0;
        }
      });
      if (!_0x37d97e.length) {
        return _0x1bbbc0;
      }
      var _0x553422 = typeof _0x246f0b.all === "function" ? await _0x246f0b.all("mediaFiles") : await _0x3a6bbb(8000);
      for (var _0x423a4f = 0; _0x423a4f < _0x553422.length; _0x423a4f++) {
        var _0x2c7dd6 = _0x553422[_0x423a4f];
        if (!_0x2c7dd6 || !_0x2c7dd6.path) {
          continue;
        }
        if (!_0x169e7c.test(_0x2c7dd6.name || _0x2c7dd6.path || "")) {
          continue;
        }
        if (!_0x1f6b78(_0x2c7dd6)) {
          continue;
        }
        for (var _0x21e7dd = 0; _0x21e7dd < _0x37d97e.length; _0x21e7dd++) {
          var _0x49bd3d = _0x37d97e[_0x21e7dd];
          if (_0x49bd3d.cloudType && _0x2c7dd6.cloudType !== _0x49bd3d.cloudType) {
            continue;
          }
          if (_0x49bd3d.ownerIdentity && _0x5396dd(_0x2c7dd6, _0x2c7dd6.cloudType) !== _0x49bd3d.ownerIdentity) {
            continue;
          }
          if (_0x49bd3d._diskKey && _0x2c7dd6._diskKey && _0x2c7dd6._diskKey !== _0x49bd3d._diskKey) {
            continue;
          }
          if (_0x455fe9(_0x2c7dd6.parentPath || "", _0x49bd3d.path, _0x49bd3d.cloudType) || _0x455fe9(_0x2c7dd6.path || "", _0x49bd3d.path, _0x49bd3d.cloudType)) {
            _0x1bbbc0[_0x49bd3d.key]++;
            _0x1bbbc0[_0x49bd3d.rawPath] = _0x1bbbc0[_0x49bd3d.key];
          }
        }
      }
      return _0x1bbbc0;
    } catch (_0x46f4dc) {
      console.warn("[PolarisLibrary] countVideosBatchUnderPaths skipped:", _0x46f4dc && _0x46f4dc.message);
      return {};
    }
  }
  async function _0xa7f1a7(_0x4837d7, _0x477c1c, _0x3a2199) {
    try {
      if (!_0x4837d7) {
        return 0;
      }
      var _0x14d2d8 = {
        path: _0x4837d7,
        cloudType: _0x477c1c || "",
        _diskKey: _0x3a2199 || ""
      };
      var _0x2c92af = await _0x133d2e([_0x14d2d8]);
      var _0x1cc00c = _0x4d1778(_0x4837d7, _0x477c1c || "", _0x5396dd(_0x14d2d8, _0x477c1c || ""), _0x3a2199 || "");
      return Number(_0x2c92af && (_0x2c92af[_0x1cc00c] ?? _0x2c92af[_0x4837d7]) || 0);
    } catch (_0xbf0713) {
      console.warn("[PolarisLibrary] countVideosUnderPath skipped:", _0xbf0713 && _0xbf0713.message);
      return 0;
    }
  }
  async function _0x12c0c8(_0xc8655f) {
    var _0x382f52 = {
      ok: false,
      cleared: 0,
      conflicts: 0,
      errors: [],
      error: ""
    };
    if (!_0x246f0b || typeof _0x246f0b.open !== "function" || typeof _0x246f0b.byIndex !== "function" || typeof _0x246f0b.mutateManyMulti !== "function") {
      _0x382f52.error = "maintenance_db_unavailable";
      return _0x382f52;
    }
    try {
      await _0x246f0b.open();
      var _0x669067 = _0xc8655f ? ["transient_fail"] : ["no_match", "transient_fail", "ambiguous", "invalid_authority", "rejected"];
      for (var _0x154de2 = 0; _0x154de2 < _0x669067.length; _0x154de2++) {
        var _0xff0478 = null;
        try {
          _0xff0478 = await _0x246f0b.byIndex("fileMatches", "status", _0x669067[_0x154de2]);
        } catch (_0x4b7c90) {
          _0x382f52.errors.push({
            status: _0x669067[_0x154de2],
            operation: "read",
            error: _0x4b7c90 && _0x4b7c90.message || String(_0x4b7c90)
          });
          continue;
        }
        if (!Array.isArray(_0xff0478)) {
          continue;
        }
        for (var _0x593c66 = 0; _0x593c66 < _0xff0478.length; _0x593c66++) {
          var _0x3dfca2 = _0xff0478[_0x593c66];
          if (!_0x3dfca2 || !_0x3dfca2.fileKey) {
            continue;
          }
          try {
            if (await _0x2a1ca8(_0x3dfca2)) {
              _0x382f52.cleared++;
              continue;
            }
            var _0xfaa1c = await _0x246f0b.get("fileMatches", _0x3dfca2.fileKey);
            if (_0xfaa1c && _0xfaa1c.status === _0x669067[_0x154de2]) {
              _0x382f52.conflicts++;
              _0x382f52.errors.push({
                fileKey: _0x3dfca2.fileKey,
                status: _0x669067[_0x154de2],
                operation: "delete",
                error: "concurrent_match_conflict"
              });
            }
          } catch (_0x3efe04) {
            _0x382f52.errors.push({
              fileKey: _0x3dfca2.fileKey,
              status: _0x669067[_0x154de2],
              operation: "delete",
              error: _0x3efe04 && _0x3efe04.message || String(_0x3efe04)
            });
          }
        }
      }
      _0x382f52.ok = _0x382f52.errors.length === 0 && _0x382f52.conflicts === 0;
      if (!_0x382f52.ok) {
        _0x382f52.error = "failed_match_cleanup_incomplete";
      }
      return _0x382f52;
    } catch (_0x3a4fb7) {
      console.warn("[PolarisLibrary] clearFailedMatches skipped:", _0x3a4fb7 && _0x3a4fb7.message);
      _0x382f52.error = _0x3a4fb7 && _0x3a4fb7.message || "failed_match_cleanup_failed";
      _0x382f52.errors.push({
        operation: "open",
        error: _0x382f52.error
      });
      return _0x382f52;
    }
  }
  async function _0x4b6015(_0x4ec1d4) {
    var _0x133df4 = _0x57f039.PolarisLibraryEditor;
    if (!_0x133df4 || typeof _0x133df4.applyManualMatch !== "function") {
      return {
        ok: false,
        error: "manual_identity_service_unavailable"
      };
    }
    return _0x133df4.applyManualMatch(_0x4ec1d4 || {});
  }
  async function _0x3ca3d0(_0x565cd9) {
    var _0x377df4 = _0x57f039.PolarisLibraryEditor;
    var _0x1fcfd6 = typeof _0x565cd9 === "string" ? _0x565cd9 : _0x3f6833(_0x565cd9 && _0x565cd9.batchId);
    if (!_0x377df4 || typeof _0x377df4.undoBatch !== "function") {
      return {
        ok: false,
        error: "manual_identity_service_unavailable"
      };
    }
    if (!_0x1fcfd6) {
      return {
        ok: false,
        error: "legacy_batch_restore_removed"
      };
    }
    return _0x377df4.undoBatch(_0x1fcfd6);
  }
  async function _0x3e4b02() {
    if (!_0x246f0b || typeof _0x246f0b.all !== "function" || typeof _0x246f0b.mutateManyMulti !== "function") {
      return {
        ok: false,
        removed: 0,
        error: "maintenance_db_unavailable"
      };
    }
    try {
      if (typeof _0x246f0b.open === "function") {
        await _0x246f0b.open();
      }
    } catch (_0x50cfac) {
      return {
        ok: false,
        removed: 0,
        error: _0x50cfac && _0x50cfac.message || "maintenance_db_open_failed"
      };
    }
    var _0x4f5679 = [];
    try {
      _0x4f5679 = await _0x246f0b.all("mediaFiles");
    } catch (_0x542c76) {
      return {
        ok: false,
        removed: 0,
        error: _0x542c76 && _0x542c76.message || "maintenance_media_enumeration_failed"
      };
    }
    var _0x325863 = 0;
    var _0x572324 = 0;
    var _0x1698d8 = 0;
    var _0x45f30c = 0;
    var _0x226dbf = 0;
    for (var _0x44c707 = 0; _0x44c707 < _0x4f5679.length; _0x44c707++) {
      var _0x5151d1 = _0x4f5679[_0x44c707];
      if (!_0x5151d1 || !_0x5151d1.fileKey) {
        continue;
      }
      if (_0x5151d1.localPosterPath && !_0x323f84(_0x5151d1.localPosterPath) || _0x5151d1.localBackdropPath && !_0x323f84(_0x5151d1.localBackdropPath)) {
        var _0x4d56ad = Object.assign({}, _0x5151d1);
        var _0x2e69a3 = Object.assign({}, _0x5151d1);
        if (_0x2e69a3.localPosterPath && !_0x323f84(_0x2e69a3.localPosterPath)) {
          _0x2e69a3.localPosterPath = "";
        }
        if (_0x2e69a3.localBackdropPath && !_0x323f84(_0x2e69a3.localBackdropPath)) {
          _0x2e69a3.localBackdropPath = "";
        }
        try {
          if (await _0x524c5f("mediaFiles", _0x5151d1.fileKey, _0x4d56ad, _0x2e69a3, _0xb60ea8)) {
            _0x5151d1 = _0x2e69a3;
            _0x1698d8++;
          } else {
            _0x5151d1 = await _0x246f0b.get("mediaFiles", _0x5151d1.fileKey);
            if (!_0x5151d1) {
              continue;
            }
          }
        } catch (_0x850857) {
          _0x572324++;
          continue;
        }
      }
      var _0x575861 = _0x51f537(_0x5151d1.parentPath || _0x5151d1.path, _0x5151d1.cloudType);
      var _0x38dcbb = _0x271688(_0x5151d1);
      if (_0x575861) {
        _0x38dcbb = Object.assign({}, _0x38dcbb, {
          policyVersion: _0x558210 ? _0x558210.POLICY_VERSION : Number(_0x38dcbb.policyVersion || 0),
          admission: "hard_excluded",
          ok: false,
          scrapeEligible: false,
          reasonCode: "user_excluded",
          reason: "位于用户明确排除目录",
          reasons: ["user_excluded"],
          relevanceScore: 0
        });
      }
      var _0x21914f = Array.isArray(_0x38dcbb.reasons) ? _0x38dcbb.reasons.slice() : [];
      var _0x35f89d = Number(_0x5151d1.mediaPolicyVersion || 0) !== Number(_0x38dcbb.policyVersion || 0) || _0x3f6833(_0x5151d1.mediaAdmission) !== _0x3f6833(_0x38dcbb.admission || (_0x38dcbb.ok ? "eligible" : "hard_excluded")) || JSON.stringify(Array.isArray(_0x5151d1.mediaReasonCodes) ? _0x5151d1.mediaReasonCodes : []) !== JSON.stringify(_0x21914f) || Number(_0x5151d1.mediaRelevanceScore || 0) !== Number(_0x38dcbb.relevanceScore || 0);
      if (_0x35f89d) {
        var _0x200908 = Object.assign({}, _0x5151d1);
        var _0xf1a20 = Object.assign({}, _0x5151d1, {
          mediaPolicyVersion: Number(_0x38dcbb.policyVersion || 0),
          mediaAdmission: _0x38dcbb.admission || (_0x38dcbb.ok ? "eligible" : "hard_excluded"),
          mediaReasonCodes: _0x21914f,
          mediaRelevanceScore: Number(_0x38dcbb.relevanceScore || 0)
        });
        try {
          if (await _0x524c5f("mediaFiles", _0x5151d1.fileKey, _0x200908, _0xf1a20, _0xb60ea8)) {
            _0x5151d1 = _0xf1a20;
            _0x45f30c++;
          } else {
            continue;
          }
        } catch (_0x2355ca) {
          _0x572324++;
          continue;
        }
      }
      if (_0x38dcbb.ok && !_0x575861) {
        continue;
      }
      try {
        var _0x1b2412 = await _0x246f0b.get("userOverrides", _0x5151d1.fileKey);
        if (_0xa86d2b(_0x1b2412)) {
          _0x226dbf++;
          continue;
        }
      } catch (_0x31ed93) {
        _0x572324++;
        continue;
      }
      try {
        if (!(await _0x272290(_0x5151d1, true))) {
          continue;
        }
      } catch (_0x175164) {
        _0x572324++;
        continue;
      }
      _0x325863++;
    }
    try {
      if (_0x325863 > 0) {
        console.log("[PolarisLibrary][C2] purgeJunkFiles 清除垃圾媒体行:", _0x325863);
      }
    } catch (_0x3e293f) {}
    var _0x471c80 = 0;
    try {
      var _0x2a66b8 = await _0x246f0b.all("contents");
      for (var _0x2dede7 = 0; _0x2dede7 < (_0x2a66b8 || []).length; _0x2dede7++) {
        var _0x1136aa = _0x2a66b8[_0x2dede7];
        if (!_0x1136aa || !_0x1136aa.contentId) {
          continue;
        }
        if (_0x1136aa.localPosterPath && !_0x323f84(_0x1136aa.localPosterPath) || _0x1136aa.localBackdropPath && !_0x323f84(_0x1136aa.localBackdropPath)) {
          var _0x401cb0 = Object.assign({}, _0x1136aa);
          var _0x2d417e = Object.assign({}, _0x1136aa);
          if (_0x2d417e.localPosterPath && !_0x323f84(_0x2d417e.localPosterPath)) {
            _0x2d417e.localPosterPath = "";
          }
          if (_0x2d417e.localBackdropPath && !_0x323f84(_0x2d417e.localBackdropPath)) {
            _0x2d417e.localBackdropPath = "";
          }
          try {
            if (await _0x524c5f("contents", _0x1136aa.contentId, _0x401cb0, _0x2d417e, ["updatedAt", "provider", "providerId", "mediaType", "localPosterPath", "localBackdropPath"])) {
              _0x1136aa = _0x2d417e;
              _0x1698d8++;
            } else {
              _0x1136aa = await _0x246f0b.get("contents", _0x1136aa.contentId);
              if (!_0x1136aa) {
                continue;
              }
            }
          } catch (_0x5c7bb6) {
            _0x572324++;
            continue;
          }
        }
        if (_0x1136aa.provider === "tmdb" && String(_0x1136aa.poster || "").indexOf("doubanio.") >= 0) {
          try {
            if (!(await _0x5b1f08(_0x1136aa))) {
              continue;
            }
          } catch (_0x13e8a3) {
            _0x572324++;
            continue;
          }
          _0x471c80++;
        }
      }
      if (_0x471c80 > 0) {
        var _0x83ef53 = await _0x246f0b.all("mediaFiles");
        for (var _0x441da0 = 0; _0x441da0 < (_0x83ef53 || []).length; _0x441da0++) {
          var _0xa28918 = _0x83ef53[_0x441da0];
          if (!_0xa28918 || !_0xa28918.fileKey || !_0xa28918.contentId) {
            continue;
          }
          if (String(_0xa28918.contentId).indexOf("tmdb:") !== 0) {
            continue;
          }
          var _0x3b92d9 = null;
          try {
            _0x3b92d9 = await _0x246f0b.get("contents", _0xa28918.contentId);
          } catch (_0x592e9f) {
            _0x3b92d9 = null;
          }
          if (!_0x3b92d9) {
            try {
              await _0x4fc6ee(_0xa28918);
            } catch (_0x563c01) {
              _0x572324++;
            }
          }
        }
        try {
          console.log("[PolarisLibrary][scrapeM-A1] 豆瓣污染内容行清除:", _0x471c80);
        } catch (_0x502744) {}
      }
    } catch (_0x3ad0f7) {
      _0x572324++;
    }
    try {
      if (_0x1698d8 > 0) {
        console.log("[PolarisLibrary][cwall-B1] 云端侧车路径字段清洗:", _0x1698d8);
      }
    } catch (_0x404fb2) {}
    try {
      if (_0x45f30c > 0) {
        console.log("[PolarisLibrary][policy] 存量媒体策略字段更新:", _0x45f30c);
      }
    } catch (_0xe627a0) {}
    return {
      ok: _0x572324 === 0,
      partial: _0x572324 > 0,
      errors: _0x572324,
      removed: _0x325863,
      doubanPurged: _0x471c80,
      artPathCleaned: _0x1698d8,
      policyUpdated: _0x45f30c,
      lockedHardRowsPreserved: _0x226dbf
    };
  }
  async function _0x119a47(_0x11fef0, _0x41390e) {
    var _0x80cd0f = _0x3f6833(_0x11fef0).trim();
    if (!_0x80cd0f || _0x80cd0f === "local") {
      return {
        ok: true,
        removed: 0,
        skipped: "not_remote"
      };
    }
    try {
      var _0x1f051f = _0x57f039.PLAYER_CONFIG && _0x57f039.PLAYER_CONFIG.libraryCore || {};
      if (_0x1f051f.cloudAccountScopedQuery === false) {
        return {
          ok: true,
          removed: 0,
          skipped: "flag_off"
        };
      }
    } catch (_0x1f9bdf) {}
    if (!_0x246f0b || typeof _0x246f0b.mutateManyMulti !== "function") {
      return {
        ok: false,
        removed: 0,
        error: "maintenance_db_unavailable"
      };
    }
    try {
      if (typeof _0x246f0b.open === "function") {
        await _0x246f0b.open();
      }
    } catch (_0x1ea20a) {
      return {
        ok: false,
        removed: 0,
        error: _0x1ea20a && _0x1ea20a.message || "maintenance_db_open_failed"
      };
    }
    var _0x2f7570 = Object.create(null);
    var _0x216c73 = 0;
    try {
      var _0xac4d6c = _0x4d752c(Object.assign({
        filter: _0x80cd0f
      }, _0x41390e || {})) || [];
      for (var _0x2af52a = 0; _0x2af52a < _0xac4d6c.length; _0x2af52a++) {
        var _0x59673f = _0xac4d6c[_0x2af52a];
        if (_0x59673f && _0x59673f.cloudType === _0x80cd0f && _0x59673f.sourceId) {
          _0x2f7570[_0x59673f.sourceId] = 1;
          _0x216c73++;
        }
      }
    } catch (_0x2595f6) {
      return {
        ok: false,
        removed: 0,
        error: "roots_failed"
      };
    }
    if (!_0x216c73) {
      return {
        ok: true,
        removed: 0,
        skipped: "no_active_roots"
      };
    }
    var _0x235531 = [];
    try {
      if (typeof _0x246f0b.pageByIndex === "function") {
        var _0x5f025f = [_0x80cd0f, Number.MAX_SAFE_INTEGER, "￿"];
        var _0x3723a3 = null;
        var _0x40e6ba = Object.create(null);
        do {
          _0x3723a3 = await _0x246f0b.pageByIndex("mediaFiles", "cloudUpdatedFile", {
            lower: [_0x80cd0f, 0, ""],
            upper: _0x5f025f,
            upperOpen: !!_0x3723a3,
            direction: "prev",
            limit: 2000
          });
          (_0x3723a3 && _0x3723a3.items || []).forEach(function (_0x122e73) {
            _0x235531.push(_0x122e73);
          });
          _0x5f025f = _0x3723a3 && _0x3723a3.nextCursor;
          if (_0x3723a3 && _0x3723a3.exhausted === false && _0x5f025f) {
            var _0x2cd798 = JSON.stringify(_0x5f025f);
            if (_0x40e6ba[_0x2cd798]) {
              throw new Error("stalled_media_cursor");
            }
            _0x40e6ba[_0x2cd798] = true;
          }
        } while (_0x3723a3 && _0x3723a3.exhausted === false && _0x5f025f);
      } else {
        var _0x5ae26b = await _0x246f0b.all("mediaFiles");
        _0x235531 = (_0x5ae26b || []).filter(function (_0x5e7a37) {
          return _0x5e7a37 && _0x5e7a37.cloudType === _0x80cd0f;
        });
      }
    } catch (_0x5a7b14) {
      try {
        var _0x54dcbf = await _0x246f0b.all("mediaFiles");
        _0x235531 = (_0x54dcbf || []).filter(function (_0x24ea77) {
          return _0x24ea77 && _0x24ea77.cloudType === _0x80cd0f;
        });
      } catch (_0x26e315) {
        return {
          ok: false,
          removed: 0,
          error: "enum_failed"
        };
      }
    }
    var _0x116d16 = 0;
    var _0x2c7abd = 0;
    for (var _0x588f92 = 0; _0x588f92 < _0x235531.length; _0x588f92++) {
      var _0x32c78f = _0x235531[_0x588f92];
      if (!_0x32c78f || !_0x32c78f.fileKey) {
        continue;
      }
      if ((_0x32c78f.cloudType || "") !== _0x80cd0f) {
        continue;
      }
      if (_0x2f7570[_0x32c78f.sourceId]) {
        continue;
      }
      if (_0x32c78f.sourceOrphaned === true) {
        continue;
      }
      var _0x4833cc = Object.assign({}, _0x32c78f, {
        sourceOrphaned: true,
        sourceOrphanedAt: _0x23d97c()
      });
      try {
        if (!(await _0x524c5f("mediaFiles", _0x32c78f.fileKey, _0x32c78f, _0x4833cc, _0xb60ea8))) {
          continue;
        }
      } catch (_0x40e664) {
        _0x2c7abd++;
        continue;
      }
      _0x116d16++;
    }
    try {
      if (_0x116d16 > 0) {
        console.log("[PolarisLibrary][cwallfix-U5→persistroot] purgeForeignSourceRows(" + _0x80cd0f + ") 隔离非活动账户行(不删除):", _0x116d16);
      }
    } catch (_0x1b85d5) {}
    return {
      ok: _0x2c7abd === 0,
      partial: _0x2c7abd > 0,
      errors: _0x2c7abd,
      removed: _0x116d16
    };
  }
  async function _0x19fad7(_0x424f2b) {
    var _0x5cd8cf = _0x424f2b || {};
    var _0x1b6cfc = _0x3f6833(_0x5cd8cf.cloudType).trim();
    var _0x58c093 = {
      ok: false,
      reset: 0,
      skippedLocked: 0,
      noop: 0,
      conflicts: 0,
      errors: 0,
      scanned: 0,
      error: ""
    };
    if (!_0x1b6cfc) {
      _0x58c093.error = "cloud_type_required";
      return _0x58c093;
    }
    if (!_0x246f0b || typeof _0x246f0b.mutateManyMulti !== "function") {
      _0x58c093.error = "maintenance_db_unavailable";
      return _0x58c093;
    }
    try {
      if (typeof _0x246f0b.open === "function") {
        await _0x246f0b.open();
      }
    } catch (_0x2ebd8e) {
      _0x58c093.error = _0x2ebd8e && _0x2ebd8e.message || "maintenance_db_open_failed";
      return _0x58c093;
    }
    var _0x1c3186 = _0x1b6cfc === "local" ? _0x3f6833(_0x5cd8cf.diskKey).trim() : "";
    var _0x217bb7 = null;
    if (_0x1b6cfc !== "local") {
      _0x217bb7 = Object.create(null);
      var _0x27a2cb = 0;
      try {
        var _0x246df0 = _0x4d752c({
          filter: _0x1b6cfc
        }) || [];
        for (var _0xc29150 = 0; _0xc29150 < _0x246df0.length; _0xc29150++) {
          var _0x32a5a7 = _0x246df0[_0xc29150];
          if (_0x32a5a7 && _0x32a5a7.cloudType === _0x1b6cfc && _0x32a5a7.sourceId) {
            _0x217bb7[_0x32a5a7.sourceId] = 1;
            _0x27a2cb++;
          }
        }
      } catch (_0x5a4e38) {
        _0x58c093.error = "roots_failed";
        return _0x58c093;
      }
      if (!_0x27a2cb) {
        _0x58c093.error = "no_active_roots";
        return _0x58c093;
      }
    }
    var _0x44b6ae = [];
    try {
      if (typeof _0x246f0b.pageByIndex === "function") {
        var _0x1360c0 = [_0x1b6cfc, Number.MAX_SAFE_INTEGER, "￿"];
        var _0x27466c = null;
        var _0x1435ff = Object.create(null);
        do {
          _0x27466c = await _0x246f0b.pageByIndex("mediaFiles", "cloudUpdatedFile", {
            lower: [_0x1b6cfc, 0, ""],
            upper: _0x1360c0,
            upperOpen: !!_0x27466c,
            direction: "prev",
            limit: 2000
          });
          (_0x27466c && _0x27466c.items || []).forEach(function (_0x24d842) {
            _0x44b6ae.push(_0x24d842);
          });
          _0x1360c0 = _0x27466c && _0x27466c.nextCursor;
          if (_0x27466c && _0x27466c.exhausted === false && _0x1360c0) {
            var _0x280208 = JSON.stringify(_0x1360c0);
            if (_0x1435ff[_0x280208]) {
              throw new Error("stalled_media_cursor");
            }
            _0x1435ff[_0x280208] = true;
          }
        } while (_0x27466c && _0x27466c.exhausted === false && _0x1360c0);
      } else {
        var _0x2c2eb6 = await _0x246f0b.all("mediaFiles");
        _0x44b6ae = (_0x2c2eb6 || []).filter(function (_0x3a17c8) {
          return _0x3a17c8 && _0x3a17c8.cloudType === _0x1b6cfc;
        });
      }
    } catch (_0x211fb9) {
      try {
        var _0x43c444 = await _0x246f0b.all("mediaFiles");
        _0x44b6ae = (_0x43c444 || []).filter(function (_0x175230) {
          return _0x175230 && _0x175230.cloudType === _0x1b6cfc;
        });
      } catch (_0xcc048b) {
        _0x58c093.error = "enum_failed";
        return _0x58c093;
      }
    }
    for (var _0x35ac5a = 0; _0x35ac5a < _0x44b6ae.length; _0x35ac5a++) {
      var _0x3c8a5b = _0x44b6ae[_0x35ac5a];
      if (!_0x3c8a5b || !_0x3c8a5b.fileKey) {
        continue;
      }
      if ((_0x3c8a5b.cloudType || "") !== _0x1b6cfc) {
        continue;
      }
      if (_0x1b6cfc === "local") {
        if (_0x1c3186 && _0x3f6833(_0x3c8a5b._diskKey || _0x3c8a5b.storageRootKey).trim() !== _0x1c3186) {
          continue;
        }
      } else if (!_0x217bb7[_0x3c8a5b.sourceId]) {
        continue;
      }
      _0x58c093.scanned++;
      try {
        var _0x2a96e6 = await _0x2f3bb2(_0x3c8a5b, _0x5cd8cf.includeManual === true);
        if (_0x2a96e6 === true) {
          _0x58c093.reset++;
        } else if (_0x2a96e6 === "locked") {
          _0x58c093.skippedLocked++;
        } else if (_0x2a96e6 === "noop") {
          _0x58c093.noop++;
        } else {
          _0x58c093.conflicts++;
        }
      } catch (_0x46052f) {
        _0x58c093.errors++;
      }
    }
    _0x58c093.ok = _0x58c093.errors === 0;
    if (!_0x58c093.ok) {
      _0x58c093.error = "reset_incomplete";
    }
    try {
      console.log("[PolarisLibrary][scrapebtn] resetIdentitiesForScope(" + _0x1b6cfc + (_0x1c3186 ? "/" + _0x1c3186 : "") + "): 复位 " + _0x58c093.reset + " 行, 保留手动 " + _0x58c093.skippedLocked + ", 零产物跳过 " + _0x58c093.noop + ", 冲突 " + _0x58c093.conflicts + ", 错误 " + _0x58c093.errors);
    } catch (_0x45ba3e) {}
    return _0x58c093;
  }
  async function _0x1c2672(_0x79ddc8, _0x223cb7, _0x1585d4, _0x22450a) {
    try {
      if (!_0x534d1f()) {
        return {
          ok: false,
          reason: "disabled"
        };
      }
      var _0xabb77d = Number(_0x1585d4) || 0;
      if (!(_0xabb77d > 0)) {
        return {
          ok: false,
          reason: "no_duration"
        };
      }
      var _0x2e54e2 = _0x3f6833(_0x79ddc8 || "");
      if (!_0x2e54e2) {
        return {
          ok: false,
          reason: "no_path"
        };
      }
      var _0x350048 = _0x3f6833(_0x22450a || "");
      var _0x5574f1 = !!_0x223cb7 && _0x223cb7 !== "local";
      if (_0x5574f1 && !_0x350048) {
        return {
          ok: false,
          reason: "no_source"
        };
      }
      if (_0x57c91c.test(_0x2e54e2)) {
        return {
          ok: true,
          verdict: "skip"
        };
      }
      if (!_0x246f0b || typeof _0x246f0b.open !== "function") {
        return {
          ok: false,
          reason: "db_unavailable"
        };
      }
      await _0x246f0b.open();
      var _0x58b7d8 = [];
      var _0x4c70f6 = Object.create(null);
      var _0x1bcba1 = false;
      var _0x4d0d4c = [_0x2e54e2];
      try {
        var _0x237b98 = _0x142657(_0x2e54e2, _0x223cb7 || "");
        if (_0x237b98 && _0x4d0d4c.indexOf(_0x237b98) < 0) {
          _0x4d0d4c.push(_0x237b98);
        }
      } catch (_0x147452) {}
      for (var _0x7cdc2b = 0; _0x7cdc2b < _0x4d0d4c.length; _0x7cdc2b++) {
        try {
          var _0x52f771 = await _0x246f0b.byIndex("mediaFiles", "path", _0x4d0d4c[_0x7cdc2b]);
          _0x1bcba1 = true;
          (_0x52f771 || []).forEach(function (_0x31e9e3) {
            if (!_0x31e9e3 || !_0x31e9e3.fileKey || _0x4c70f6[_0x31e9e3.fileKey]) {
              return;
            }
            if (_0x223cb7 && _0x31e9e3.cloudType && _0x31e9e3.cloudType !== _0x223cb7) {
              return;
            }
            if (_0x5574f1 && _0x3f6833(_0x31e9e3.sourceKey || "") !== _0x350048) {
              return;
            }
            _0x4c70f6[_0x31e9e3.fileKey] = true;
            _0x58b7d8.push(_0x31e9e3);
          });
        } catch (_0xc499f7) {}
      }
      if (!_0x58b7d8.length) {
        try {
          var _0x303a5f = typeof _0x246f0b.all === "function" ? await _0x246f0b.all("mediaFiles") : await _0x3a6bbb(8000);
          (_0x303a5f || []).forEach(function (_0x241281) {
            if (!_0x241281 || !_0x241281.fileKey || _0x4c70f6[_0x241281.fileKey]) {
              return;
            }
            if (_0x4d0d4c.indexOf(_0x241281.path) < 0) {
              return;
            }
            if (_0x223cb7 && _0x241281.cloudType && _0x241281.cloudType !== _0x223cb7) {
              return;
            }
            if (_0x5574f1 && _0x3f6833(_0x241281.sourceKey || "") !== _0x350048) {
              return;
            }
            _0x4c70f6[_0x241281.fileKey] = true;
            _0x58b7d8.push(_0x241281);
          });
        } catch (_0x178be5) {
          if (!_0x1bcba1) {
            return {
              ok: false,
              files: 0,
              reason: "media_lookup_failed"
            };
          }
        }
      }
      if (!_0x58b7d8.length) {
        return {
          ok: true,
          files: 0
        };
      }
      var _0x3bde16 = 0;
      var _0x5c9c66 = 0;
      var _0x30fb02 = 0;
      var _0x219c01 = 0;
      for (var _0x5a568a = 0; _0x5a568a < _0x58b7d8.length; _0x5a568a++) {
        var _0x16f6d5 = _0x58b7d8[_0x5a568a];
        var _0x1c6ba9 = Object.assign({}, _0x16f6d5);
        var _0x376a91 = Object.assign({}, _0x16f6d5, {
          probedDurationSec: _0xabb77d
        });
        var _0x3d1ceb = false;
        try {
          var _0x57f12b = await _0x246f0b.get("fileMatches", _0x16f6d5.fileKey);
          if (_0x57f12b && _0x57f12b.status === "matched" && _0x57f12b.contentId && String(_0x57f12b.contentId).indexOf("tmdb:") === 0 && (await _0x2486d2(_0x16f6d5.fileKey, _0x57f12b))) {
            var _0x4c94f6 = await _0x246f0b.get("contents", _0x57f12b.contentId);
            if (_0x4c94f6 && (_0x4c94f6.mediaType === "movie" || _0x4c94f6.mediaType === "tv")) {
              var _0x5dad8c = _0x4efed1(Number(_0x4c94f6.runtime) || 0, _0xabb77d, _0x16f6d5.path || _0x16f6d5.name);
              if (_0x5dad8c === "junk") {
                _0x376a91.runtimeSuspect = true;
                _0x3d1ceb = true;
              } else if (_0x5dad8c === "ok" && _0x376a91.runtimeSuspect) {
                _0x376a91.runtimeSuspect = false;
              }
            }
          }
        } catch (_0x462244) {
          _0x30fb02++;
        }
        try {
          if (await _0x524c5f("mediaFiles", _0x16f6d5.fileKey, _0x1c6ba9, _0x376a91, _0xb60ea8)) {
            _0x5c9c66++;
            if (_0x3d1ceb) {
              _0x3bde16++;
            }
          } else {
            _0x219c01++;
          }
        } catch (_0x272fee) {
          _0x30fb02++;
        }
      }
      if (_0x3bde16 > 0) {
        try {
          console.log("[PolarisLibrary][scrapeM-LA] 时长判垃圾隐藏:", _0x2e54e2, "实测", Math.round(_0xabb77d), "s → runtimeSuspect ×", _0x3bde16);
        } catch (_0x55218c) {}
      }
      return {
        ok: _0x30fb02 === 0 && _0x219c01 === 0,
        partial: _0x30fb02 > 0 || _0x219c01 > 0,
        files: _0x58b7d8.length,
        updated: _0x5c9c66,
        junk: _0x3bde16,
        errors: _0x30fb02,
        conflicts: _0x219c01
      };
    } catch (_0x19b039) {
      try {
        console.warn("[PolarisLibrary][scrapeM-LA] 回写跳过:", _0x19b039 && _0x19b039.message);
      } catch (_0x110551) {}
      return {
        ok: false,
        reason: _0x19b039 && _0x19b039.message || "unknown"
      };
    }
  }
  function _0x22ff52(_0x56c610, _0x124919, _0x4b2621) {
    var _0x30cebb = _0x271688(_0x56c610, _0x124919, _0x4b2621);
    if (_0x30cebb.ok) {
      return null;
    } else {
      return _0x30cebb.reason;
    }
  }
  try {
    _0x57f039.__plcMediaFileVerdict = _0x271688;
  } catch (_0x35a606) {}
  try {
    _0x57f039.__plcCloudJunkVerdict = _0x22ff52;
  } catch (_0x4584ac) {}
  _0x57f039.PolarisLibrary = {
    _loaded: true,
    isEnabled: _0x2f5ffd,
    policy: _0x558210,
    config: _0x1b1c73,
    roots: {
      build: _0x4d752c,
      scope: function (_0x226911) {
        if (_0x558210 && typeof _0x558210.scopeSnapshot === "function") {
          return _0x558210.scopeSnapshot(_0x226911 || {});
        } else {
          return Object.assign({}, _0x226911 || {});
        }
      },
      readUserRoots: _0xf4c9d5,
      list: _0x71984a,
      add: _0x57d462,
      remove: _0x94e751,
      has: _0x4ee341
    },
    excludes: {
      list: _0x55e1a7,
      add: _0x6b181f,
      remove: _0x6ac966,
      isExcluded: _0x51f537
    },
    scanner: {
      scanRoots: _0x5d7531,
      scoreDirectory: _0x30643e
    },
    ingest: {
      ensureCurrentMediaRows: _0x31fea2,
      decide: _0x271688
    },
    progress: {
      latest: _0x52548a
    },
    resolver: {
      identifyFile: _0x359ab5,
      makeQueuedJob: _0x394092,
      getSiblingPool: _0x5c83b6
    },
    home: {
      syncAndQuery: _0x5f3957,
      query: _0x314d4e,
      queryPage: _0x34e378
    },
    catalog: {
      query: _0x5ec9de,
      topByReleaseDate: _0x5aaace
    },
    identity: {
      isCommittedMatch: _0x2486d2
    },
    overrides: {
      saveManual: _0x3fab82,
      applyManualMatch: _0x4b6015,
      restoreBatchAliasMatch: _0x3ca3d0
    },
    runtime: {
      report: _0x1c2672,
      verdict: _0x4efed1
    },
    maintenance: {
      clearFailedMatches: _0x12c0c8,
      purgeJunkFiles: _0x3e4b02,
      purgeForeignSourceRows: _0x119a47,
      resetIdentitiesForScope: _0x19fad7
    },
    directories: {
      list: _0x272f75,
      countVideos: _0xa7f1a7,
      countVideosBatch: _0x133d2e
    }
  };
})(window);