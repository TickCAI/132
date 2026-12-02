/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-library-policy.js
 * 中文文案: 路径为空, 不是受支持的视频后缀, 位于用户明确排除目录, 位于系统/开发工具目录, 体积为零, 易撞后缀且体积过小, 易撞后缀且体积未知, 体积过小, 已刮削, 需要确认, 未识别
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x2dc169, _0x63a9d) {
  'use strict';

  var _0xad3d9d = _0x63a9d();
  if (typeof module === "object" && module.exports) {
    module.exports = _0xad3d9d;
  }
  if (_0x2dc169) {
    _0x2dc169.PolarisLibraryPolicy = _0xad3d9d;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  'use strict';

  var _0x3b3190 = 1;
  var _0x52482f = /\.(?:3g2|3gp|amv|asf|avi|bdmv|bik|dat|divx|dv|dvr-ms|evo|f4v|flv|ifo|iso|m1v|m2p|m2t|m2ts|m2v|m4v|mk3d|mkv|mod|mov|mp2|mp4|mpe|mpeg|mpg|mpls|mts|mxf|nsv|nut|ogg|ogm|ogv|ps|qt|rec|rm|rmvb|smk|ssif|strm|tod|tp|trp|ts|vob|vro|webm|wmv|wtv|y4m)$/i;
  var _0x29d6b2 = /\.(?:ts|dat|rm|ogg|ogm|mod|tod|dv|qt|tp|trp|m2v|mpe|evo|nut|y4m|amv|smk|bik|nsv|ifo|ssif|iso)$/i;
  var _0xa2a43a = /[\\/](?:node_modules|\.git|\.svn|\.hg|\$RECYCLE\.BIN|System Volume Information|Windows|Program Files(?: \(x86\))?|ProgramData|AppData|User Data|EBWebView|__pycache__|\.vscode|\.idea)(?=[\\/])/i;
  var _0x4cfd29 = /[\\/]\.[^\\/]+[\\/]/;
  var _0x3251ba = /[\\/](?:extras?|featurettes?|behind the scenes|deleted scenes|interviews|trailers?|samples?|花絮|幕后|菜单)(?=[\\/])/i;
  var _0x20aa1d = /[\\/](?:music|音乐|ost|soundtracks?|原声带?|专辑|单曲|albums?)(?=[\\/])/i;
  var _0x2c6e3e = /[\\/](?:steamapps[\\/]downloading|\.aria2|partial|incomplete|temp(?:orary)?[ _.-]?downloads?)(?=[\\/]|$)/i;
  var _0x5ed682 = /^(?:sample|trailer|preview|menu|pv\d{0,2}|cm\d{0,2})$/i;
  var _0x218fc0 = /[-._\s](?:sample|trailer|preview)$/i;
  var _0x27b91c = /(?:^|[\s._\-\[\(【])(?:花絮|预告片?|菜单|NC(?:OP|ED)\d{0,2})(?=\d|[\s._\-\]\)】]|$)/i;
  var _0x3f5db7 = /^(?:screen[ ._-]?(?:recording|capture)|录屏|屏幕录制|obs[ ._-]?\d{4}|default_launcher_video)(?:[ ._-]|$)/i;
  var _0x434e31 = /^(?:VID|MVIMG|DJI|GOPR)[_ -]?\d{4,}/i;
  var _0x1cc373 = /^(?:[a-f0-9]{24,}|\d{16,}[a-f0-9_-]{6,})$/i;
  var _0x4530a5 = Object.freeze({
    ambiguous: true,
    invalid_authority: true,
    rejected: true
  });
  function _0xe52b37(_0x183bfc) {
    if (_0x183bfc == null) {
      return "";
    } else {
      return String(_0x183bfc);
    }
  }
  function _0x347a8c(_0x39a711) {
    return _0xe52b37(_0x39a711).trim().toLowerCase();
  }
  function _0x1dbb1e(_0x5f140c) {
    return _0xe52b37(_0x5f140c).split(/[\\/]/).filter(Boolean).pop() || _0xe52b37(_0x5f140c);
  }
  function _0x1d6a7b(_0x1daca6) {
    return _0x1dbb1e(_0x1daca6).replace(/\.[^.]+$/, "");
  }
  function _0x495c35(_0x485ad8, _0x931850) {
    return !!_0x485ad8 && Object.prototype.hasOwnProperty.call(_0x485ad8, _0x931850);
  }
  function _0x401ab7(_0x1eca75, _0x295a05) {
    var _0x4adefb = Number(_0x1eca75);
    if (Number.isFinite(_0x4adefb)) {
      return _0x4adefb;
    } else {
      return _0x295a05;
    }
  }
  function _0xd57abb(_0x44368f) {
    var _0x23fe08 = [];
    var _0x45db45 = Object.create(null);
    (_0x44368f || []).forEach(function (_0xe15fcc) {
      var _0x3ba8b1 = _0xe52b37(_0xe15fcc).trim();
      if (!_0x3ba8b1 || _0x45db45[_0x3ba8b1]) {
        return;
      }
      _0x45db45[_0x3ba8b1] = true;
      _0x23fe08.push(_0x3ba8b1);
    });
    return _0x23fe08;
  }
  function _0x1b3178(_0x5b0714) {
    var _0x30c9d7 = _0x5b0714 || {};
    var _0x26d1f2 = [_0x30c9d7.sizeBytes, _0x30c9d7.size];
    for (var _0x5c154f = 0; _0x5c154f < _0x26d1f2.length; _0x5c154f++) {
      if (_0x26d1f2[_0x5c154f] == null || _0x26d1f2[_0x5c154f] === "") {
        continue;
      }
      var _0x69a1db = Number(_0x26d1f2[_0x5c154f]);
      if (Number.isFinite(_0x69a1db) && _0x69a1db > 0) {
        return {
          bytes: _0x69a1db,
          known: true,
          explicitZero: false
        };
      }
    }
    return {
      bytes: 0,
      known: false,
      explicitZero: _0x495c35(_0x30c9d7, "sizeBytes") && Number(_0x30c9d7.sizeBytes) === 0 || _0x495c35(_0x30c9d7, "size") && _0x30c9d7.size !== "" && _0x30c9d7.size != null && Number(_0x30c9d7.size) === 0
    };
  }
  function _0x5a1275(_0xa23500, _0xbec5d6, _0x4456c0) {
    return Object.assign({
      policyVersion: _0x3b3190,
      admission: "hard_excluded",
      ok: false,
      scrapeEligible: false,
      reasonCode: _0xa23500,
      reason: _0xbec5d6,
      reasons: [_0xa23500],
      relevanceScore: 0
    }, _0x4456c0 || {});
  }
  function _0x4bcf26(_0x5823cf, _0x4c8ed5) {
    var _0x684d34 = _0x4c8ed5 || {};
    var _0x3e8106 = _0x5823cf && typeof _0x5823cf === "object" ? _0x5823cf : {
      path: _0x5823cf,
      size: _0x684d34.size,
      cloudType: _0x684d34.cloudType
    };
    var _0x7e56a2 = _0xe52b37(_0x3e8106.path || _0x3e8106.url || _0x3e8106.name).trim();
    var _0x4b4f89 = _0xe52b37(_0x3e8106.name || _0x1dbb1e(_0x7e56a2)).trim();
    var _0x5d5d0f = _0x347a8c(_0x3e8106.cloudType) === "local" || /^[A-Za-z]:[\\/]/.test(_0x7e56a2);
    var _0x1e39ff = _0x1b3178(_0x3e8106);
    var _0x2c3141 = {
      path: _0x7e56a2,
      sizeBytes: _0x1e39ff.bytes,
      sizeKnown: _0x1e39ff.known,
      isLocal: _0x5d5d0f
    };
    if (!_0x7e56a2) {
      return _0x5a1275("empty_path", "路径为空", _0x2c3141);
    }
    if (!_0x52482f.test(_0x4b4f89 || _0x7e56a2)) {
      return _0x5a1275("not_video_extension", "不是受支持的视频后缀", _0x2c3141);
    }
    if (_0x684d34.userExcluded === true) {
      return _0x5a1275("user_excluded", "位于用户明确排除目录", _0x2c3141);
    }
    if (_0xa2a43a.test(_0x7e56a2) || _0x4cfd29.test(_0x7e56a2)) {
      return _0x5a1275("system_path", "位于系统/开发工具目录", _0x2c3141);
    }
    if (/\.strm$/i.test(_0x7e56a2)) {
      return Object.assign({
        policyVersion: _0x3b3190,
        admission: "eligible",
        ok: true,
        scrapeEligible: true,
        reasonCode: "",
        reason: null,
        reasons: [],
        relevanceScore: 100
      }, _0x2c3141);
    }
    if (_0x684d34.ingestGate !== false && _0x684d34.zeroByteGate !== false && _0x5d5d0f && !_0x1e39ff.known && _0x1e39ff.explicitZero) {
      return _0x5a1275("zero_byte_local", "体积为零", Object.assign(_0x2c3141, {
        sizeKnown: true
      }));
    }
    if (_0x684d34.ingestGate !== false && _0x29d6b2.test(_0x7e56a2)) {
      var _0x254b72 = Math.max(1, _0x401ab7(_0x684d34.minRiskyBytes, 83886080));
      if (_0x1e39ff.known && _0x1e39ff.bytes < _0x254b72) {
        return _0x5a1275("risky_extension_too_small", "易撞后缀且体积过小", _0x2c3141);
      }
      if (!_0x1e39ff.known && (_0x5d5d0f || _0x684d34.cloudUnknownSizePass === false)) {
        return _0x5a1275("risky_extension_unknown_size", "易撞后缀且体积未知", _0x2c3141);
      }
    }
    if (_0x684d34.ingestGate !== false && !_0x29d6b2.test(_0x7e56a2) && _0x1e39ff.known && _0x1e39ff.bytes < Math.max(1, _0x401ab7(_0x684d34.minCommonBytes, 2097152))) {
      return _0x5a1275("video_too_small", "体积过小", _0x2c3141);
    }
    var _0x34402d = [];
    var _0xb7e8b9 = _0x1d6a7b(_0x4b4f89 || _0x7e56a2);
    var _0x39749c = Math.max(1, _0x401ab7(_0x684d34.extrasMaxBytes, 524288000));
    var _0x32689e = _0x5ed682.test(_0xb7e8b9) || _0x218fc0.test(_0xb7e8b9) || _0x27b91c.test(_0xb7e8b9);
    if (_0x684d34.extrasFilter !== false && (_0x3251ba.test(_0x7e56a2) || _0x32689e && (!_0x1e39ff.known || _0x1e39ff.bytes < _0x39749c))) {
      _0x34402d.push("extras_or_sample");
    }
    if (_0x684d34.skipMusicDirs !== false && _0x20aa1d.test(_0x7e56a2)) {
      _0x34402d.push("music_directory");
    }
    if (_0x2c6e3e.test(_0x7e56a2)) {
      _0x34402d.push("temporary_download_tree");
    }
    if (_0x3f5db7.test(_0xb7e8b9)) {
      _0x34402d.push("screen_recording");
    }
    if (_0x434e31.test(_0xb7e8b9)) {
      _0x34402d.push("camera_video");
    }
    if (_0x1cc373.test(_0xb7e8b9)) {
      _0x34402d.push("opaque_name");
    }
    if (_0x3e8106.runtimeSuspect === true) {
      _0x34402d.push("runtime_suspect");
    }
    _0x34402d = _0xd57abb(_0x34402d);
    if (_0x684d34.forceInclude === true) {
      _0x34402d = [];
    }
    return Object.assign({
      policyVersion: _0x3b3190,
      admission: _0x34402d.length ? "suspect" : "eligible",
      ok: true,
      scrapeEligible: !_0x34402d.length,
      reasonCode: _0x34402d[0] || "",
      reason: _0x34402d.length ? _0x34402d[0] : null,
      reasons: _0x34402d,
      relevanceScore: Math.max(1, 100 - _0x34402d.length * 24)
    }, _0x2c3141);
  }
  function _0x1dac1b(_0x3a186c) {
    var _0x284bd4 = _0x347a8c(_0x3a186c);
    if (_0x284bd4 === "series" || _0x284bd4 === "show" || _0x284bd4 === "tvshow") {
      _0x284bd4 = "tv";
    }
    if (_0x284bd4 === "film") {
      _0x284bd4 = "movie";
    }
    if (_0x284bd4 === "movie" || _0x284bd4 === "tv") {
      return _0x284bd4;
    } else {
      return "";
    }
  }
  function _0x20c6a0(_0x35772e) {
    var _0x2dbc2b = /^tmdb:(movie|tv):(\d+)$/.exec(_0xe52b37(_0x35772e).trim());
    return !!_0x2dbc2b && !!Number.isSafeInteger(Number(_0x2dbc2b[2])) && !!(Number(_0x2dbc2b[2]) > 0);
  }
  function _0xdf573c(_0x42f342) {
    var _0x56270b = _0x42f342 || {};
    if (_0x56270b.accepted === true) {
      return true;
    }
    var _0x34106b = _0x56270b.override || {};
    if (_0x34106b.lockedByUser === true && _0x20c6a0(_0x34106b.contentId)) {
      return true;
    }
    var _0x11a9b5 = _0x56270b.match || {};
    if (_0x11a9b5.status !== "matched" || !_0x20c6a0(_0x11a9b5.contentId)) {
      return false;
    }
    return _0x11a9b5.decisionStatus === "accepted" || _0x347a8c(_0x11a9b5.reason) === "manual" && Number(_0x11a9b5.confidence) === 1;
  }
  function _0x145787(_0x4cb936) {
    var _0x255f73 = _0x4cb936 || {};
    var _0x205dc0 = _0x255f73.match || {};
    var _0xd284ce = _0x255f73.job || {};
    var _0x5236e0 = _0x401ab7(_0x255f73.now, Date.now());
    var _0x4bd211 = _0x255f73.mediaDecision || null;
    if (_0xdf573c(_0x255f73)) {
      return {
        status: "scraped",
        label: "已刮削",
        substate: "accepted_identity",
        rank: 0
      };
    }
    var _0x57ddbc = _0x347a8c(_0x205dc0.status || _0x255f73.matchStatus);
    var _0x11a27f = _0x347a8c(_0x205dc0.decisionStatus || _0x255f73.decisionStatus);
    if (_0x255f73.gaveUp === true) {
      return {
        status: "needs_review",
        label: "需要确认",
        substate: "retry_exhausted",
        rank: 1
      };
    }
    if (_0x4530a5[_0x57ddbc] || _0x4530a5[_0x11a27f]) {
      return {
        status: "needs_review",
        label: "需要确认",
        substate: _0x57ddbc || _0x11a27f,
        rank: 1
      };
    }
    if (_0x57ddbc === "no_match" && _0x401ab7(_0x205dc0.retryAfter || _0x255f73.retryAfter, 0) > _0x5236e0) {
      return {
        status: "needs_review",
        label: "需要确认",
        substate: "no_match",
        rank: 1
      };
    }
    var _0xce5724 = _0x347a8c(_0xd284ce.status || _0x255f73.jobStatus);
    var _0x265c73 = _0x347a8c(_0xd284ce.reason || _0x255f73.jobReason) === "metadata_alias_changed";
    if (_0x4bd211 && _0x4bd211.admission === "suspect" && !_0x265c73) {
      return {
        status: "unidentified",
        label: "未识别",
        substate: "suspect",
        rank: 3
      };
    }
    if (_0xce5724 === "running") {
      return {
        status: "unidentified",
        label: "未识别",
        substate: "running",
        rank: 2
      };
    }
    if (_0xce5724 === "queued") {
      return {
        status: "unidentified",
        label: "未识别",
        substate: "queued",
        rank: 2
      };
    }
    if ((_0xce5724 === "deferred" || _0xce5724 === "error") && _0x401ab7(_0xd284ce.retryAfter || _0x255f73.retryAfter, 0) > _0x5236e0) {
      return {
        status: "unidentified",
        label: "未识别",
        substate: "retry_wait",
        rank: 2
      };
    }
    if (_0x4bd211 && _0x4bd211.admission === "suspect") {
      return {
        status: "unidentified",
        label: "未识别",
        substate: "suspect",
        rank: 3
      };
    }
    return {
      status: "unidentified",
      label: "未识别",
      substate: _0x57ddbc === "no_match" ? "retry_due" : _0xce5724 || "unmatched",
      rank: 2
    };
  }
  function _0x35bb34(_0x1aa257, _0x2ee561) {
    var _0x67f7f3 = _0x347a8c(_0x2ee561 || "all");
    return !_0x67f7f3 || _0x67f7f3 === "all" || !!_0x1aa257 && _0x1aa257.status === _0x67f7f3;
  }
  function _0x40a1c6(_0x9b9d6d) {
    if (!_0x9b9d6d) {
      return [];
    }
    if (Array.isArray(_0x9b9d6d)) {
      return _0x9b9d6d.map(_0xe52b37).filter(Boolean);
    }
    if (typeof _0x9b9d6d.values === "function") {
      try {
        return Array.from(_0x9b9d6d.values()).map(_0xe52b37).filter(Boolean);
      } catch (_0xe60ed4) {}
    }
    return [];
  }
  function _0xaa6e63(_0x57b940) {
    var _0x372a96 = Object.assign({}, _0x57b940 || {});
    if (Array.isArray(_0x57b940 && _0x57b940.stack)) {
      _0x372a96.stack = _0x57b940.stack.slice();
    }
    return _0x372a96;
  }
  function _0x58bf50(_0x1864f6) {
    var _0x411124 = _0x1864f6 || {};
    var _0x111054 = _0xd57abb(_0x40a1c6(_0x411124.selectedFolderPaths));
    var _0x52182f = _0x411124.selectedFolderPaths && !Array.isArray(_0x411124.selectedFolderPaths) && typeof _0x411124.selectedFolderPaths.values === "function" ? new Set(_0x111054) : _0x111054;
    return {
      filter: _0xe52b37(_0x411124.filter).trim(),
      activeDisk: _0xe52b37(_0x411124.activeDisk).trim(),
      cloudDrives: (Array.isArray(_0x411124.cloudDrives) ? _0x411124.cloudDrives : []).map(_0xaa6e63),
      selectedFolderPaths: _0x52182f,
      selectedFolderPathList: _0x111054.slice(),
      selectedRoots: (Array.isArray(_0x411124.selectedRoots) ? _0x411124.selectedRoots : []).map(_0xaa6e63)
    };
  }
  function _0x9aaf89(_0x5e973f, _0x5ecaed, _0x350ddf, _0x2dcf0b) {
    var _0x5e3f4d = _0x5e973f || {};
    var _0x28c53f = _0x401ab7(_0x2dcf0b, Date.now());
    return Object.assign({}, _0x5ecaed || {}, {
      jobId: "identify::" + _0xe52b37(_0x5e3f4d.fileKey),
      fileKey: _0xe52b37(_0x5e3f4d.fileKey),
      sourceId: _0xe52b37(_0x5e3f4d.sourceId),
      sourceKey: _0xe52b37(_0x5e3f4d.sourceKey || _0x5e3f4d.sourceId),
      accountSourceKey: _0xe52b37(_0x5e3f4d.accountSourceKey),
      storageRootKey: _0xe52b37(_0x5e3f4d.storageRootKey),
      rootId: _0xe52b37(_0x5e3f4d.rootId),
      cloudType: _0xe52b37(_0x5e3f4d.cloudType),
      path: _0xe52b37(_0x5e3f4d.path),
      parentPath: _0xe52b37(_0x5e3f4d.parentPath),
      status: "queued",
      reason: _0x350ddf || "metadata_alias_changed",
      retryAfter: 0,
      contentId: "",
      startedAt: 0,
      updatedAt: _0x28c53f
    });
  }
  return Object.freeze({
    POLICY_VERSION: _0x3b3190,
    VIDEO_EXT: _0x52482f,
    mediaDecision: _0x4bcf26,
    acceptedIdentity: _0xdf573c,
    scrapeState: _0x145787,
    matchesStatusFilter: _0x35bb34,
    scopeSnapshot: _0x58bf50,
    queuedIdentifyJob: _0x9aaf89,
    normalizeMediaType: _0x1dac1b,
    validContentId: _0x20c6a0
  });
});