/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-library-editor.js
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x42f16b) {
  'use strict';

  if (!_0x42f16b || _0x42f16b.PolarisLibraryEditor && _0x42f16b.PolarisLibraryEditor._loaded) {
    return;
  }
  var _0x3189e3 = _0x42f16b.PolarisLibraryDB;
  var _0x2b95ea = _0x42f16b.PolarisLibrary;
  var _0x27370e = _0x42f16b.PolarisScrapeModel;
  var _0x2d5f3e = _0x42f16b.PolarisLibraryPolicy || _0x2b95ea && _0x2b95ea.policy || null;
  if (!_0x3189e3 || !_0x2b95ea || !_0x27370e) {
    throw new Error("PolarisLibraryEditor dependencies must load first");
  }
  function _0xd1d0a2(_0xcc305d) {
    if (_0xcc305d == null) {
      return "";
    } else {
      return String(_0xcc305d);
    }
  }
  function _0x4013a5() {
    return Date.now();
  }
  function _0x355246(_0x4bf5ee, _0x4afaf4) {
    return _0x27370e.normalizePath(_0x4bf5ee, _0x4afaf4);
  }
  function _0x21c191(_0x2aaa24, _0x311b37, _0x56f68e) {
    var _0x2bb3d0 = _0x355246(_0x2aaa24, _0x56f68e);
    var _0x18ba3c = _0x355246(_0x311b37, _0x56f68e);
    if (_0x56f68e === "local") {
      _0x2bb3d0 = _0x2bb3d0.toLowerCase();
      _0x18ba3c = _0x18ba3c.toLowerCase();
    }
    return _0x2bb3d0 === _0x18ba3c || _0x2bb3d0.indexOf(_0x18ba3c === "/" ? "/" : _0x18ba3c + "/") === 0;
  }
  function _0x159de0(_0x1c8890) {
    var _0x752429 = _0x1c8890 && _0x1c8890.selectedFolderPaths;
    if (!_0x752429) {
      return [];
    }
    if (Array.isArray(_0x752429)) {
      return _0x752429.map(_0xd1d0a2).filter(Boolean);
    }
    if (typeof _0x752429.values === "function") {
      try {
        return Array.from(_0x752429.values()).map(_0xd1d0a2).filter(Boolean);
      } catch (_0x5251a1) {}
    }
    return [];
  }
  function _0x23a3bb(_0x482e6d) {
    var _0xfb5c5d = _0x482e6d && _0x482e6d.selectedRoots;
    if (!Array.isArray(_0xfb5c5d)) {
      return [];
    }
    var _0x50a1cb = Object.create(null);
    return _0xfb5c5d.map(function (_0x4f2a0e) {
      var _0x421e63 = _0x4f2a0e || {};
      var _0x13ffd4 = _0xd1d0a2(_0x421e63.cloudType || _0x421e63.type).trim();
      var _0xb2800d = _0xd1d0a2(_0x421e63.path).trim();
      if (!_0xb2800d) {
        return null;
      }
      var _0x2a2a51 = _0x355246(_0xb2800d, _0x13ffd4);
      var _0x14adbd = _0x13ffd4 === "local" ? _0xd1d0a2(_0x421e63.storageRootKey || _0x421e63._diskKey || _0x421e63.diskKey || _0x421e63.sourceKey || _0x421e63.rootId).trim() : _0xd1d0a2(_0x421e63.accountSourceKey || _0x421e63.sourceKey || _0x421e63.sourceId || _0x421e63.deviceKey).trim();
      if (!_0x13ffd4 || !_0x2a2a51 || _0x13ffd4 !== "local" && !_0x14adbd) {
        return null;
      }
      var _0x379a96 = [_0x13ffd4, _0x14adbd, _0x2a2a51].join("::");
      if (_0x50a1cb[_0x379a96]) {
        return null;
      }
      _0x50a1cb[_0x379a96] = true;
      return {
        cloudType: _0x13ffd4,
        path: _0x2a2a51,
        owner: _0x14adbd,
        rootId: _0xd1d0a2(_0x421e63.rootId).trim(),
        deviceKey: _0xd1d0a2(_0x421e63.deviceKey).trim(),
        _diskKey: _0xd1d0a2(_0x421e63._diskKey || _0x421e63.diskKey).trim()
      };
    }).filter(Boolean);
  }
  function _0x4c5174(_0x2a72d6) {
    if (!_0x2a72d6) {
      return "";
    }
    if (_0x2a72d6.cloudType === "local") {
      return _0xd1d0a2(_0x2a72d6.storageRootKey || _0x2a72d6._diskKey || _0x2a72d6.diskKey || _0x2a72d6.sourceKey || _0x2a72d6.rootId).trim();
    } else {
      return _0xd1d0a2(_0x2a72d6.accountSourceKey || _0x2a72d6.sourceKey || _0x2a72d6.sourceId || _0x2a72d6.deviceKey).trim();
    }
  }
  function _0x429e14(_0x10e66e, _0x5cfd42) {
    if (!_0x5cfd42 || !_0x5cfd42.length) {
      return true;
    }
    for (var _0x1d3ce6 = 0; _0x1d3ce6 < _0x5cfd42.length; _0x1d3ce6++) {
      var _0x4eb250 = _0x5cfd42[_0x1d3ce6];
      if (!_0x4eb250 || _0x10e66e.cloudType !== _0x4eb250.cloudType) {
        continue;
      }
      var _0x499aa3 = _0x4c5174(_0x10e66e);
      if (_0x10e66e.cloudType !== "local" && (!_0x499aa3 || !_0x4eb250.owner)) {
        continue;
      }
      if (_0x499aa3 && _0x4eb250.owner && _0x499aa3 !== _0x4eb250.owner) {
        continue;
      }
      if (_0x4eb250._diskKey && _0x10e66e._diskKey && _0x4eb250._diskKey !== _0x10e66e._diskKey) {
        continue;
      }
      if (_0x4eb250.deviceKey && _0x10e66e.deviceKey && _0x4eb250.deviceKey !== _0x10e66e.deviceKey) {
        continue;
      }
      if (_0x21c191(_0x10e66e.parentPath || _0x10e66e.path, _0x4eb250.path, _0x10e66e.cloudType) || _0x21c191(_0x10e66e.path, _0x4eb250.path, _0x10e66e.cloudType)) {
        return true;
      }
    }
    return false;
  }
  function _0x251a64(_0x383a9d, _0x2ddf8f) {
    if (!_0x2ddf8f || !_0x2ddf8f.length) {
      return true;
    }
    for (var _0x35c381 = 0; _0x35c381 < _0x2ddf8f.length; _0x35c381++) {
      if (_0x21c191(_0x383a9d.parentPath || _0x383a9d.path, _0x2ddf8f[_0x35c381], _0x383a9d.cloudType) || _0x21c191(_0x383a9d.path, _0x2ddf8f[_0x35c381], _0x383a9d.cloudType)) {
        return true;
      }
    }
    return false;
  }
  function _0x36bf24(_0x3f6ce0) {
    var _0x3c8e40 = Object.assign({}, _0x3f6ce0 || {}, {
      selectedRoots: null,
      selectedFolderPaths: null
    });
    var _0x54b7cb = _0x2b95ea.roots.build(_0x3c8e40) || [];
    if (!Array.isArray(_0x54b7cb)) {
      throw new Error("invalid_library_roots");
    }
    return _0x54b7cb.filter(function (_0x25c1c0) {
      if (!_0x25c1c0 || !_0x25c1c0.rootId || !_0x25c1c0.sourceId || !_0xd1d0a2(_0x25c1c0.path).trim()) {
        return false;
      }
      if (_0x3f6ce0 && _0x3f6ce0.filter && _0x25c1c0.cloudType !== _0x3f6ce0.filter) {
        return false;
      }
      if (_0x3f6ce0 && _0x3f6ce0.filter === "local" && _0x3f6ce0.activeDisk && _0x25c1c0._diskKey && _0x25c1c0._diskKey !== _0x3f6ce0.activeDisk) {
        return false;
      }
      return true;
    });
  }
  async function _0x3ae447(_0x479110) {
    var _0x8e9824 = [];
    if (!_0x479110) {
      return _0x8e9824;
    }
    var _0x1853b7 = null;
    if (typeof _0x3189e3.pageByIndex === "function") {
      var _0x572ee8 = null;
      var _0x689adf = true;
      var _0x2c3812 = Object.create(null);
      try {
        while (_0x689adf || _0x572ee8) {
          _0x689adf = false;
          var _0x1f3500 = await _0x3189e3.pageByIndex("mediaFiles", "sourceParentFile", {
            lower: _0x572ee8 || [_0x479110, "", ""],
            lowerOpen: !!_0x572ee8,
            upper: [_0x479110, "￿", "￿"],
            upperOpen: false,
            direction: "next",
            limit: 500
          });
          (_0x1f3500 && _0x1f3500.items || []).forEach(function (_0x4aaf6b) {
            _0x8e9824.push(_0x4aaf6b);
          });
          if (!_0x1f3500 || _0x1f3500.exhausted !== false) {
            break;
          }
          _0x572ee8 = _0x1f3500.nextCursor;
          if (!_0x572ee8) {
            throw new Error("missing_source_file_cursor");
          }
          var _0x50e76a = JSON.stringify(_0x572ee8);
          if (_0x2c3812[_0x50e76a]) {
            throw new Error("stalled_source_file_cursor");
          }
          _0x2c3812[_0x50e76a] = true;
        }
        return _0x8e9824;
      } catch (_0x190797) {
        _0x1853b7 = _0x190797;
        _0x8e9824 = [];
      }
    }
    if (typeof _0x3189e3.byIndex !== "function") {
      throw _0x1853b7 || new Error("complete_source_file_enumeration_unavailable");
    }
    return _0x3189e3.byIndex("mediaFiles", "sourceId", _0x479110);
  }
  function _0x125b84(_0x1e296d, _0x187566) {
    if (!_0x1e296d || !_0x187566) {
      return null;
    }
    var _0x54dc5f = _0x187566[_0x1e296d.sourceId] || [];
    var _0x535da3 = null;
    var _0x2aa275 = -1;
    for (var _0x304f5d = 0; _0x304f5d < _0x54dc5f.length; _0x304f5d++) {
      var _0xea12d2 = _0x54dc5f[_0x304f5d];
      if (!_0xea12d2 || _0xea12d2.cloudType !== _0x1e296d.cloudType || !_0xd1d0a2(_0xea12d2.path).trim()) {
        continue;
      }
      var _0x27a06e = _0x21c191(_0x1e296d.parentPath || _0x1e296d.path, _0xea12d2.path, _0x1e296d.cloudType) || _0x21c191(_0x1e296d.path, _0xea12d2.path, _0x1e296d.cloudType);
      if (!_0x27a06e) {
        continue;
      }
      if (_0x1e296d.rootId && _0xea12d2.rootId && _0x1e296d.rootId === _0xea12d2.rootId) {
        return _0xea12d2;
      }
      var _0xabfeaa = _0x355246(_0xea12d2.path, _0x1e296d.cloudType).length;
      if (_0xabfeaa > _0x2aa275) {
        _0x535da3 = _0xea12d2;
        _0x2aa275 = _0xabfeaa;
      }
    }
    return _0x535da3;
  }
  async function _0xe3c78b(_0x3ffaaf) {
    await _0x3189e3.open();
    var _0x1bc3d5 = _0x36bf24(_0x3ffaaf);
    var _0x5b2621 = Object.create(null);
    var _0x3dcb50 = Object.create(null);
    var _0x5a88fa = Object.create(null);
    var _0x5da6f6 = [];
    _0x1bc3d5.forEach(function (_0x1cd47c) {
      _0x5b2621[_0x1cd47c.rootId] = _0x1cd47c;
      if (!_0x5a88fa[_0x1cd47c.sourceId]) {
        _0x5a88fa[_0x1cd47c.sourceId] = [];
        _0x5da6f6.push(_0x1cd47c.sourceId);
      }
      _0x5a88fa[_0x1cd47c.sourceId].push(_0x1cd47c);
    });
    var _0x284ee9 = await Promise.all(_0x5da6f6.map(_0x3ae447));
    var _0x4cf784 = Object.create(null);
    var _0x3047fe = _0x159de0(_0x3ffaaf);
    var _0x4f397c = _0x23a3bb(_0x3ffaaf);
    var _0x23d11d = [];
    var _0x40e2b8 = Object.create(null);
    var _0x5d61c8 = 0;
    _0x284ee9.forEach(function (_0x2eb904) {
      (_0x2eb904 || []).forEach(function (_0x5a1498) {
        if (!_0x5a1498 || !_0x5a1498.fileKey || _0x4cf784[_0x5a1498.fileKey]) {
          return;
        }
        if (_0x3ffaaf && _0x3ffaaf.filter && _0x5a1498.cloudType !== _0x3ffaaf.filter) {
          return;
        }
        if (_0x3ffaaf && _0x3ffaaf.filter === "local" && _0x3ffaaf.activeDisk && _0x5a1498._diskKey && _0x5a1498._diskKey !== _0x3ffaaf.activeDisk) {
          return;
        }
        var _0x26f32c = _0x125b84(_0x5a1498, _0x5a88fa);
        if (!_0x26f32c) {
          return;
        }
        var _0x1c3462 = false;
        try {
          if (_0x2b95ea.excludes && typeof _0x2b95ea.excludes.isExcluded === "function" && _0x2b95ea.excludes.isExcluded(_0x5a1498.parentPath || _0x5a1498.path, _0x5a1498.cloudType)) {
            _0x1c3462 = true;
          }
        } catch (_0x492f9d) {}
        var _0x20524b = null;
        try {
          if (_0x2d5f3e && typeof _0x2d5f3e.mediaDecision === "function") {
            _0x20524b = _0x2d5f3e.mediaDecision(_0x5a1498, {
              userExcluded: _0x1c3462,
              forceInclude: _0x5a1498.forceLibraryInclude === true
            });
          } else if (typeof _0x42f16b.__plcMediaFileVerdict === "function") {
            _0x20524b = _0x42f16b.__plcMediaFileVerdict(_0x5a1498);
          }
        } catch (_0x1ab1e1) {
          _0x20524b = null;
        }
        if (_0x1c3462 || _0x20524b && _0x20524b.ok === false) {
          _0x5d61c8++;
          return;
        }
        if (_0x4f397c.length) {
          if (!_0x429e14(_0x5a1498, _0x4f397c)) {
            return;
          }
        } else if (!_0x251a64(_0x5a1498, _0x3047fe)) {
          return;
        }
        _0x4cf784[_0x5a1498.fileKey] = true;
        _0x3dcb50[_0x5a1498.fileKey] = _0x26f32c;
        if (!_0x5b2621[_0x5a1498.rootId]) {
          _0x5b2621[_0x5a1498.rootId] = _0x26f32c;
        }
        _0x40e2b8[_0x5a1498.fileKey] = _0x20524b || {
          admission: _0x5a1498.runtimeSuspect ? "suspect" : "eligible",
          reasons: _0x5a1498.runtimeSuspect ? ["runtime_suspect"] : [],
          relevanceScore: _0x5a1498.runtimeSuspect ? 50 : 100
        };
        _0x23d11d.push(_0x5a1498);
      });
    });
    return {
      files: _0x23d11d,
      roots: _0x1bc3d5,
      rootById: _0x5b2621,
      activeRootByFileKey: _0x3dcb50,
      mediaDecisionByFileKey: _0x40e2b8,
      hardExcludedCount: _0x5d61c8
    };
  }
  function _0x4f582d(_0xe2884) {
    var _0x513aa5 = _0xd1d0a2(_0xe2884).match(/^tmdb:(movie|tv):(\d+)$/);
    if (_0x513aa5) {
      return _0x27370e.makeTypedIdentity(_0x513aa5[1], _0x513aa5[2]);
    } else {
      return null;
    }
  }
  function _0x3d9e53(_0x42deb5, _0x5352cd, _0x2f657d) {
    if (!_0x42deb5 || !_0x5352cd) {
      return false;
    }
    var _0x4d0177 = _0xd1d0a2(_0x42deb5.contentId).trim();
    if (_0x2f657d && _0x4d0177 !== _0x5352cd.contentId) {
      return false;
    }
    if (_0x4d0177 && _0x4d0177 !== _0x5352cd.contentId) {
      return false;
    }
    var _0x4e00c2 = _0xd1d0a2(_0x42deb5.provider).trim().toLowerCase();
    if (_0x4e00c2 && _0x4e00c2 !== "tmdb") {
      return false;
    }
    if (_0x42deb5.providerId != null && _0xd1d0a2(_0x42deb5.providerId).trim() && (!_0x27370e.validTmdbId(_0x42deb5.providerId) || Number(_0x42deb5.providerId) !== _0x5352cd.id)) {
      return false;
    }
    var _0x125701 = _0xd1d0a2(_0x42deb5.mediaType || _0x42deb5.type).trim();
    if (_0x125701 && _0x27370e.normalizeMediaType(_0x125701) !== _0x5352cd.type) {
      return false;
    }
    return true;
  }
  function _0x4f4ab1(_0x18159d, _0x4ca758) {
    if (_0x4ca758 && _0x4ca758.lockedByUser === true) {
      var _0x4ac650 = _0x4f582d(_0x4ca758.contentId);
      if (_0x4ac650 && _0x3d9e53(_0x4ca758, _0x4ac650, true)) {
        return _0x4ac650.contentId;
      } else {
        return "";
      }
    }
    if (!_0x18159d || _0x18159d.status !== "matched") {
      return "";
    }
    var _0x264662 = _0xd1d0a2(_0x18159d.contentId);
    var _0xcf5829 = _0x4f582d(_0x264662);
    if (!_0xcf5829 || !_0x3d9e53(_0x18159d, _0xcf5829, false)) {
      return "";
    }
    if (_0x18159d.decisionStatus === "accepted") {
      return _0x264662;
    }
    if (_0xd1d0a2(_0x18159d.reason) === "manual" && Number(_0x18159d.confidence) === 1) {
      return _0x264662;
    }
    if (_0x4ca758 && _0x4ca758.lockedByUser === true && _0xd1d0a2(_0x4ca758.contentId) === _0x264662 && _0x3d9e53(_0x4ca758, _0xcf5829, false)) {
      return _0x264662;
    }
    return "";
  }
  function _0x1a8901(_0x307a40) {
    return _0xd1d0a2(_0x307a40).trim().toLowerCase().replace(/[._\s-]+/g, " ");
  }
  function _0x30e335(_0x54a0c6) {
    var _0x2efbfc = _0xd1d0a2(_0x54a0c6).replace(/\\/g, "/").replace(/\/+$/, "");
    return _0x2efbfc.split("/").pop() || _0x2efbfc || "/";
  }
  function _0x145828(_0x158798) {
    if (_0x158798 && _0x158798.episodeSpec && typeof _0x158798.episodeSpec === "object") {
      return _0x158798.episodeSpec;
    }
    if (_0x158798 && (_0x158798.episode != null || _0x158798.season != null)) {
      return {
        schemaVersion: 1,
        kind: "episode",
        orderMode: _0x158798.episodeOrderMode || (_0x158798.season != null ? "aired" : "unknown"),
        season: _0x158798.season != null ? Number(_0x158798.season) : null,
        seasonEnd: _0x158798.seasonEnd != null ? Number(_0x158798.seasonEnd) : _0x158798.season != null ? Number(_0x158798.season) : null,
        episodes: Array.isArray(_0x158798.episodeNumbers) && _0x158798.episodeNumbers.length ? _0x158798.episodeNumbers.slice() : _0x158798.episode != null ? [Number(_0x158798.episode)] : [],
        ranges: [],
        entries: []
      };
    }
    return null;
  }
  function _0x5ddf6e(_0x2806c0, _0x5a6488) {
    var _0x5e7c96 = _0x2806c0 && _0x2806c0.episodeSpecs;
    var _0x3c478a = !!_0x5e7c96 && typeof _0x5e7c96 === "object" && !!Object.prototype.hasOwnProperty.call(_0x5e7c96, _0x5a6488.fileKey);
    var _0x1c4e59 = !!_0x5a6488 && !!_0x5a6488.episodeMappingLockedByUser;
    var _0x1aaa25 = _0x3c478a ? _0x5e7c96[_0x5a6488.fileKey] : _0x145828(_0x5a6488);
    if (_0x1aaa25 == null) {
      return {
        spec: null,
        explicit: _0x3c478a,
        locked: _0x3c478a || _0x1c4e59
      };
    }
    var _0x265ff3 = typeof _0x27370e.normalizeEpisodeSpec === "function" ? _0x27370e.normalizeEpisodeSpec(_0x1aaa25) : _0x1aaa25;
    if (!_0x265ff3) {
      throw new Error("invalid_episode_spec");
    }
    return {
      spec: _0x265ff3,
      explicit: _0x3c478a,
      locked: _0x3c478a || _0x1c4e59
    };
  }
  function _0x42951d(_0x3238ba, _0x545c32) {
    var _0xcd727c = _0x3238ba && _0x3238ba.episodeMetadata;
    if (!_0xcd727c || typeof _0xcd727c !== "object") {
      return {};
    }
    var _0x3e1f48 = Object.prototype.hasOwnProperty.call(_0xcd727c, _0x545c32.fileKey) ? _0xcd727c[_0x545c32.fileKey] : null;
    if (_0x3e1f48 && typeof _0x3e1f48 === "object") {
      return _0x3e1f48;
    } else {
      return {};
    }
  }
  function _0x144138(_0x27af5f, _0x198eed) {
    if (_0x27af5f !== "tv") {
      return "";
    }
    var _0x10bf0c = _0x198eed && _0x198eed.spec;
    if (!_0x10bf0c) {
      if (_0x198eed && _0x198eed.locked) {
        return "user_cleared";
      } else {
        return "not_detected";
      }
    }
    if (_0x198eed.locked) {
      return "user_confirmed";
    }
    if (_0x10bf0c.orderMode === "aired" && _0x10bf0c.season != null && Array.isArray(_0x10bf0c.episodes) && _0x10bf0c.episodes.length) {
      return "parsed";
    }
    return "review_required";
  }
  async function _0x3b91c4(_0x480883) {
    var _0x5ec8b1 = await _0xe3c78b(_0x480883 || {});
    var _0x126e14 = _0x5ec8b1.files;
    var _0x1a24bb = _0x126e14.map(function (_0x10e3b6) {
      return _0x10e3b6.fileKey;
    });
    var _0x5adc66 = typeof _0x3189e3.getMany === "function" ? await _0x3189e3.getMany("fileMatches", _0x1a24bb) : await Promise.all(_0x1a24bb.map(function (_0x545495) {
      return _0x3189e3.get("fileMatches", _0x545495);
    }));
    var _0x6578c2 = typeof _0x3189e3.getMany === "function" ? await _0x3189e3.getMany("userOverrides", _0x1a24bb) : await Promise.all(_0x1a24bb.map(function (_0x28dde8) {
      return _0x3189e3.get("userOverrides", _0x28dde8);
    }));
    var _0x2cf40c = _0x1a24bb.map(function (_0xc7a298) {
      return "identify::" + _0xc7a298;
    });
    var _0x19e2c2 = typeof _0x3189e3.getMany === "function" ? await _0x3189e3.getMany("identifyJobs", _0x2cf40c) : await Promise.all(_0x2cf40c.map(function (_0x47c835) {
      return _0x3189e3.get("identifyJobs", _0x47c835);
    }));
    var _0x339ed8 = [];
    var _0x14f165 = Object.create(null);
    for (var _0x443f50 = 0; _0x443f50 < _0x126e14.length; _0x443f50++) {
      var _0x3bfc2c = _0x4f4ab1(_0x5adc66[_0x443f50], _0x6578c2[_0x443f50]);
      if (_0x3bfc2c && !_0x14f165[_0x3bfc2c]) {
        _0x14f165[_0x3bfc2c] = true;
        _0x339ed8.push(_0x3bfc2c);
      }
    }
    var _0x3e83ab = typeof _0x3189e3.getMany === "function" ? await _0x3189e3.getMany("contents", _0x339ed8) : await Promise.all(_0x339ed8.map(function (_0x4f51ad) {
      return _0x3189e3.get("contents", _0x4f51ad);
    }));
    var _0x4bbdd9 = Object.create(null);
    _0x3e83ab.forEach(function (_0x2739a9, _0x1f578a) {
      var _0x3faa74 = _0x4f582d(_0x339ed8[_0x1f578a]);
      if (_0x2739a9 && _0x3d9e53(_0x2739a9, _0x3faa74, true)) {
        _0x4bbdd9[_0x339ed8[_0x1f578a]] = _0x2739a9;
      }
    });
    if (_0x42f16b.PolarisAliasStore && typeof _0x42f16b.PolarisAliasStore.ready === "function") {
      await _0x42f16b.PolarisAliasStore.ready();
    }
    var _0x224a12 = Object.create(null);
    _0x126e14.forEach(function (_0x166b63, _0x158ed8) {
      var _0x248fe0 = _0x5ec8b1.activeRootByFileKey[_0x166b63.fileKey] || _0x5ec8b1.rootById[_0x166b63.rootId] || {};
      var _0xc6eae1 = _0x355246(_0x166b63.parentPath || _0xd1d0a2(_0x166b63.path).replace(/\/+[^/]*$/, "") || "/", _0x166b63.cloudType);
      var _0x118b1a = _0x27370e.makeDirectoryKey({
        cloudType: _0x166b63.cloudType,
        sourceId: _0x166b63.sourceId,
        parentPath: _0xc6eae1
      });
      if (!_0x118b1a) {
        return;
      }
      var _0x48767b = _0x224a12[_0x118b1a];
      if (!_0x48767b) {
        _0x48767b = _0x224a12[_0x118b1a] = {
          directoryKey: _0x118b1a,
          path: _0xc6eae1,
          name: _0x30e335(_0xc6eae1),
          cloudType: _0x166b63.cloudType,
          sourceId: _0x166b63.sourceId,
          sourceKey: _0x166b63.sourceKey || _0x166b63.sourceId || "",
          rootId: _0x166b63.rootId,
          rootPath: _0x248fe0.path || "",
          sourceLabel: _0x166b63.sourceLabel || _0x248fe0.sourceLabel || _0x166b63.cloudType || "",
          _diskKey: _0x166b63._diskKey || _0x248fe0._diskKey || "",
          groups: [],
          files: [],
          fileCount: 0,
          statusRank: 99,
          statusCounts: {
            scraped: 0,
            unidentified: 0,
            needs_review: 0
          }
        };
      }
      var _0x36d958 = _0x5adc66[_0x158ed8] || null;
      var _0xd41e70 = _0x6578c2[_0x158ed8] || null;
      var _0x5aa5a1 = _0x19e2c2[_0x158ed8] || null;
      var _0x19da4f = _0x4f4ab1(_0x36d958, _0xd41e70);
      var _0x5dac12 = _0x4f582d(_0x19da4f);
      var _0x4c84b7 = _0x36d958 && _0x19da4f && _0xd1d0a2(_0x36d958.contentId) === _0x19da4f && _0x3d9e53(_0x36d958, _0x5dac12, false) ? _0x36d958 : null;
      var _0x5947fd = _0x19da4f ? _0x4bbdd9[_0x19da4f] || null : null;
      var _0x2d9ea4 = null;
      if (_0xd41e70 && _0xd41e70.episodeMappingLockedByUser === true) {
        _0x2d9ea4 = _0x145828(_0xd41e70);
      } else {
        _0x2d9ea4 = _0x145828(_0x4c84b7) || _0x145828(_0x166b63);
      }
      if (_0x2d9ea4 && typeof _0x27370e.normalizeEpisodeSpec === "function") {
        _0x2d9ea4 = _0x27370e.normalizeEpisodeSpec(_0x2d9ea4);
      }
      var _0x39df37 = _0x5ec8b1.mediaDecisionByFileKey[_0x166b63.fileKey] || {
        admission: _0x166b63.runtimeSuspect ? "suspect" : "eligible",
        reasons: _0x166b63.runtimeSuspect ? ["runtime_suspect"] : [],
        relevanceScore: _0x166b63.runtimeSuspect ? 50 : 100
      };
      var _0x4bd7c1 = _0x2d5f3e && typeof _0x2d5f3e.scrapeState === "function" ? _0x2d5f3e.scrapeState({
        accepted: !!_0x19da4f,
        file: _0x166b63,
        match: _0x36d958,
        override: _0xd41e70,
        job: _0x5aa5a1,
        mediaDecision: _0x39df37
      }) : {
        status: _0x19da4f ? "scraped" : "unidentified",
        substate: _0x19da4f ? "accepted_identity" : _0xd1d0a2(_0x36d958 && _0x36d958.status || "unmatched"),
        rank: _0x19da4f ? 0 : 2
      };
      var _0xa2fbf8 = _0x19da4f ? null : _0xd41e70 || null;
      var _0x39d7af = _0x5dac12 && _0x5dac12.type || _0x27370e.normalizeMediaType(_0x5947fd && _0x5947fd.mediaType) || _0x27370e.normalizeMediaType(_0xd41e70 && _0xd41e70.mediaType) || _0x27370e.normalizeMediaType(_0xa2fbf8 && _0xa2fbf8.searchType) || (_0x2d9ea4 ? "tv" : null);
      var _0x15d8b5 = _0xd1d0a2(_0x5947fd && (_0x5947fd.title || _0x5947fd.displayTitle) || _0xa2fbf8 && _0xa2fbf8.searchTitle || _0x166b63.parsedTitle || _0x166b63.title || _0x166b63.rawTitle || _0x166b63.name).trim();
      var _0x48d149 = _0xd1d0a2(_0x5947fd && _0x5947fd.year || _0xa2fbf8 && _0xa2fbf8.searchYear || _0x166b63.year).replace(/\D/g, "").slice(0, 4);
      var _0x50a803 = "";
      try {
        if (_0x42f16b.PolarisAliasStore && typeof _0x42f16b.PolarisAliasStore.getSync === "function") {
          _0x50a803 = _0x42f16b.PolarisAliasStore.getSync(_0x166b63.path, _0x166b63.cloudType, _0x166b63.sourceKey || _0x166b63.sourceId) || "";
        } else if (typeof _0x42f16b.cbRenameAliasGet === "function") {
          _0x50a803 = _0x42f16b.cbRenameAliasGet(_0x166b63.path, _0x166b63.cloudType, _0x166b63.sourceKey || _0x166b63.sourceId) || "";
        }
      } catch (_0x408dbc) {}
      var _0x2d37bc = {
        fileKey: _0x166b63.fileKey,
        file: _0x166b63,
        cloudType: _0x166b63.cloudType,
        sourceId: _0x166b63.sourceId,
        sourceKey: _0x166b63.sourceKey || _0x166b63.sourceId || "",
        rootId: _0x166b63.rootId,
        parentPath: _0xc6eae1,
        path: _0x166b63.path,
        realName: _0x166b63.name || _0x30e335(_0x166b63.path),
        alias: _0xd1d0a2(_0x50a803).trim(),
        parsedTitle: _0x15d8b5,
        year: _0x48d149,
        mediaType: _0x39d7af,
        typeConfidence: _0x19da4f ? 1 : _0x2d9ea4 ? 0.9 : 0.55,
        contentId: _0x19da4f,
        tmdbId: _0x5dac12 ? _0x5dac12.id : null,
        lockedByUser: !!_0xd41e70 && !!_0xd41e70.lockedByUser,
        matchStatus: _0x19da4f ? "matched" : _0xd1d0a2(_0x36d958 && _0x36d958.status || "unmatched"),
        scrapeStatus: _0x4bd7c1.status,
        scrapeSubstate: _0x4bd7c1.substate,
        statusRank: Number(_0x4bd7c1.rank || 0),
        jobStatus: _0xd1d0a2(_0x5aa5a1 && _0x5aa5a1.status),
        jobReason: _0xd1d0a2(_0x5aa5a1 && _0x5aa5a1.reason),
        jobRetryAfter: Number(_0x5aa5a1 && _0x5aa5a1.retryAfter || 0),
        mediaAdmission: _0xd1d0a2(_0x39df37.admission || "eligible"),
        mediaReasonCodes: Array.isArray(_0x39df37.reasons) ? _0x39df37.reasons.slice() : [],
        mediaRelevanceScore: Number(_0x39df37.relevanceScore || 0),
        matchReason: _0xd1d0a2(_0x4c84b7 && _0x4c84b7.reason || (_0xd41e70 && _0xd41e70.lockedByUser === true && _0x19da4f ? "manual" : _0x36d958 && _0x36d958.reason) || ""),
        decisionScore: Number(_0x4c84b7 && (_0x4c84b7.decisionScore ?? _0x4c84b7.confidence) || 0),
        episodeSpec: _0x2d9ea4,
        season: _0x2d9ea4 && _0x2d9ea4.orderMode === "aired" ? _0x2d9ea4.season : null,
        episode: _0x2d9ea4 && _0x2d9ea4.episodes && _0x2d9ea4.episodes.length ? _0x2d9ea4.episodes[0] : _0x166b63.episode,
        episodeNumbers: _0x2d9ea4 && _0x2d9ea4.episodes ? _0x2d9ea4.episodes.slice() : [],
        episodeOrderMode: _0x2d9ea4 && _0x2d9ea4.orderMode || "",
        episodeMappingStatus: _0xd1d0a2(_0x4c84b7 && _0x4c84b7.episodeMappingStatus || (_0x2d9ea4 ? "parsed" : "not_detected")),
        episodeMappingLockedByUser: !!_0xd41e70 && !!_0xd41e70.episodeMappingLockedByUser || !!_0x4c84b7 && !!_0x4c84b7.episodeMappingLockedByUser,
        episodeStill: _0xd1d0a2(_0x4c84b7 && _0x4c84b7.episodeStill || ""),
        episodeName: _0xd1d0a2(_0x4c84b7 && _0x4c84b7.episodeName || ""),
        episodeOverview: _0xd1d0a2(_0x4c84b7 && _0x4c84b7.episodeOverview || ""),
        resolution: _0x166b63.resolution || "",
        source: _0x166b63.source || "",
        videoCodec: _0x166b63.videoCodec || "",
        audioCodec: _0x166b63.audioCodec || "",
        releaseGroup: _0x166b63.releaseGroup || "",
        poster: _0x4c84b7 && (_0x4c84b7.episodeStill || _0x4c84b7.seasonPoster) || _0x5947fd && (_0x5947fd.poster || _0x5947fd.seasonPoster || _0x5947fd.episodeStill) || _0x166b63.localPosterPath || "",
        seriesPoster: _0x5947fd && _0x5947fd.poster || _0x4c84b7 && _0x4c84b7.seasonPoster || _0x5947fd && _0x5947fd.seasonPoster || _0x166b63.localPosterPath || "",
        seasonPoster: _0xd1d0a2(_0x4c84b7 && _0x4c84b7.seasonPoster || _0x5947fd && _0x5947fd.seasonPoster || ""),
        seasonArtLocked: !!_0xd41e70 && !!_0xd41e70.episodeMappingLockedByUser || !!_0x4c84b7 && !!_0x4c84b7.episodeMappingLockedByUser || _0xd1d0a2(_0x4c84b7 && _0x4c84b7.episodeMappingStatus) === "user_confirmed",
        backdrop: _0x5947fd && _0x5947fd.backdrop || _0x166b63.localBackdropPath || "",
        overview: _0x5947fd && _0x5947fd.overview || "",
        rating: _0x5947fd && _0x5947fd.rating || "",
        genres: _0x5947fd && _0x5947fd.genres || "",
        parseEvidence: Array.isArray(_0x166b63.parseEvidence) ? _0x166b63.parseEvidence.slice() : [],
        decisionCandidates: _0x4c84b7 && Array.isArray(_0x4c84b7.decisionCandidates) ? _0x4c84b7.decisionCandidates.slice() : []
      };
      _0x48767b.files.push(_0x2d37bc);
      _0x48767b.fileCount++;
      if (_0x48767b.statusCounts[_0x4bd7c1.status] == null) {
        _0x48767b.statusCounts[_0x4bd7c1.status] = 0;
      }
      _0x48767b.statusCounts[_0x4bd7c1.status]++;
      _0x48767b.statusRank = Math.min(_0x48767b.statusRank, Number(_0x4bd7c1.rank || 0));
    });
    var _0xfb432d = Object.keys(_0x224a12).map(function (_0x4c91f4) {
      var _0x4852b1 = _0x224a12[_0x4c91f4];
      var _0x4cc618 = Object.create(null);
      _0x4852b1.files.forEach(function (_0x615de4) {
        var _0x16c7e1 = _0x615de4.contentId || ["unmatched", _0x615de4.mediaType, _0x1a8901(_0x615de4.parsedTitle) || _0x615de4.fileKey, _0x615de4.year].join(":");
        var _0x272a4e = _0x4cc618[_0x16c7e1];
        if (!_0x272a4e) {
          _0x272a4e = _0x4cc618[_0x16c7e1] = {
            groupKey: _0x4852b1.directoryKey + "::" + _0x16c7e1,
            directoryKey: _0x4852b1.directoryKey,
            contentId: _0x615de4.contentId,
            mediaType: _0x615de4.mediaType,
            title: _0x615de4.parsedTitle,
            year: _0x615de4.year,
            tmdbId: _0x615de4.tmdbId,
            poster: _0x615de4.seriesPoster || _0x615de4.poster,
            seriesPoster: _0x615de4.seriesPoster || "",
            seasonPoster: "",
            selectedSeason: null,
            backdrop: _0x615de4.backdrop || "",
            overview: _0x615de4.overview,
            rating: _0x615de4.rating,
            genres: _0x615de4.genres,
            lockedByUser: _0x615de4.lockedByUser,
            matchStatus: _0x615de4.matchStatus,
            scrapeStatus: _0x615de4.scrapeStatus,
            scrapeSubstate: _0x615de4.scrapeSubstate,
            statusRank: _0x615de4.statusRank,
            rows: []
          };
        }
        _0x272a4e.rows.push(_0x615de4);
        if (!_0x272a4e.poster && (_0x615de4.seriesPoster || _0x615de4.poster)) {
          _0x272a4e.poster = _0x615de4.seriesPoster || _0x615de4.poster;
        }
        if (!_0x272a4e.seriesPoster && _0x615de4.seriesPoster) {
          _0x272a4e.seriesPoster = _0x615de4.seriesPoster;
        }
        if (!_0x272a4e.backdrop && _0x615de4.backdrop) {
          _0x272a4e.backdrop = _0x615de4.backdrop;
        }
        if (_0x615de4.lockedByUser) {
          _0x272a4e.lockedByUser = true;
        }
        if (_0x615de4.statusRank < _0x272a4e.statusRank) {
          _0x272a4e.statusRank = _0x615de4.statusRank;
          _0x272a4e.scrapeStatus = _0x615de4.scrapeStatus;
          _0x272a4e.scrapeSubstate = _0x615de4.scrapeSubstate;
        }
      });
      _0x4852b1.groups = Object.keys(_0x4cc618).map(function (_0x314b95) {
        var _0x574a9e = _0x4cc618[_0x314b95];
        _0x574a9e.rows.sort(function (_0x28b4af, _0x17425f) {
          if (_0x28b4af.statusRank !== _0x17425f.statusRank) {
            return _0x28b4af.statusRank - _0x17425f.statusRank;
          }
          var _0x31d7c2 = _0x28b4af.season == null ? 9999 : _0x28b4af.season;
          var _0x2b3653 = _0x17425f.season == null ? 9999 : _0x17425f.season;
          var _0x95bdd5 = _0x28b4af.episode == null ? 99999 : _0x28b4af.episode;
          var _0x49c18b = _0x17425f.episode == null ? 99999 : _0x17425f.episode;
          return _0x31d7c2 - _0x2b3653 || _0x95bdd5 - _0x49c18b || _0xd1d0a2(_0x28b4af.realName).localeCompare(_0xd1d0a2(_0x17425f.realName));
        });
        if (_0x574a9e.mediaType === "tv") {
          var _0x2e5370 = null;
          var _0x351c43 = null;
          var _0x36b9b4 = true;
          var _0x4470a2 = true;
          var _0xcaec37 = false;
          _0x574a9e.rows.forEach(function (_0x5f1937) {
            if (_0x5f1937.seasonArtLocked) {
              _0xcaec37 = true;
            }
            var _0x39b66e = _0xd1d0a2(_0x5f1937.seasonPoster);
            if (_0x39b66e) {
              if (_0x2e5370 === null) {
                _0x2e5370 = _0x39b66e;
              } else if (_0x2e5370 !== _0x39b66e) {
                _0x36b9b4 = false;
              }
            }
            if (_0x5f1937.season != null) {
              if (_0x351c43 === null) {
                _0x351c43 = Number(_0x5f1937.season);
              } else if (_0x351c43 !== Number(_0x5f1937.season)) {
                _0x4470a2 = false;
              }
            }
          });
          if (_0xcaec37 && _0x36b9b4 && _0x2e5370) {
            _0x574a9e.seasonPoster = _0x2e5370;
          }
          if (_0x574a9e.seasonPoster && _0x4470a2 && _0x351c43 != null) {
            _0x574a9e.selectedSeason = _0x351c43;
          }
          if (_0x574a9e.seasonPoster) {
            _0x574a9e.poster = _0x574a9e.seasonPoster;
          }
        }
        return _0x574a9e;
      }).sort(function (_0x20a8e6, _0x23b54d) {
        return _0x20a8e6.statusRank - _0x23b54d.statusRank || _0xd1d0a2(_0x20a8e6.title).localeCompare(_0xd1d0a2(_0x23b54d.title));
      });
      return _0x4852b1;
    }).sort(function (_0xfb3c39, _0x1d3bb9) {
      return _0xfb3c39.statusRank - _0x1d3bb9.statusRank || _0xd1d0a2(_0xfb3c39.sourceLabel).localeCompare(_0xd1d0a2(_0x1d3bb9.sourceLabel)) || _0xd1d0a2(_0xfb3c39.path).localeCompare(_0xd1d0a2(_0x1d3bb9.path));
    });
    return {
      schemaVersion: _0x27370e.SCHEMA_VERSION,
      directories: _0xfb432d,
      totalDirectories: _0xfb432d.length,
      totalGroups: _0xfb432d.reduce(function (_0x4ca72f, _0x231f7b) {
        return _0x4ca72f + _0x231f7b.groups.length;
      }, 0),
      totalFiles: _0x126e14.length,
      hardExcludedCount: Number(_0x5ec8b1.hardExcludedCount || 0),
      rootCount: _0x5ec8b1.roots.length,
      scope: {
        filter: _0xd1d0a2(_0x480883 && _0x480883.filter),
        activeDisk: _0xd1d0a2(_0x480883 && _0x480883.activeDisk),
        selectedFolderPaths: _0x159de0(_0x480883),
        rootsResolved: _0x5ec8b1.roots.length,
        hardExcludedCount: Number(_0x5ec8b1.hardExcludedCount || 0)
      }
    };
  }
  function _0x317b9d() {
    try {
      if (_0x42f16b.crypto && typeof _0x42f16b.crypto.randomUUID === "function") {
        return "edit::" + _0x42f16b.crypto.randomUUID();
      }
    } catch (_0x44b9f9) {}
    return "edit::" + _0x4013a5() + "::" + Math.random().toString(36).slice(2, 12);
  }
  async function _0x1be568(_0x4783dc, _0x536810) {
    if (typeof _0x3189e3.getMany === "function") {
      return _0x3189e3.getMany(_0x4783dc, _0x536810);
    }
    return Promise.all(_0x536810.map(function (_0x4242c0) {
      return _0x3189e3.get(_0x4783dc, _0x4242c0);
    }));
  }
  async function _0x1abb6c(_0x5ece8, _0x1e4668) {
    var _0x2a115c = _0x5ece8 || {};
    var _0x3ebb09 = !!_0x1e4668 && !!_0x1e4668.allowMissing;
    var _0x573787 = [];
    var _0x3f9727 = Object.create(null);
    if (Array.isArray(_0x2a115c.fileKeys) && _0x2a115c.fileKeys.length) {
      var _0x3906b3 = _0x2a115c.fileKeys.map(function (_0xe46ccd) {
        return _0xd1d0a2(_0xe46ccd).trim();
      });
      var _0x5d3cc6 = Object.create(null);
      _0x3906b3.forEach(function (_0x1e4e51) {
        if (!_0x1e4e51) {
          throw new Error("invalid_file_key");
        }
        if (_0x5d3cc6[_0x1e4e51]) {
          throw new Error("duplicate_file_in_request");
        }
        _0x5d3cc6[_0x1e4e51] = true;
      });
      var _0x2d1797 = await _0x1be568("mediaFiles", _0x3906b3);
      _0x3906b3.forEach(function (_0x43bec6, _0x15cc48) {
        var _0x128875 = _0x2d1797[_0x15cc48];
        if (!_0x128875 || _0xd1d0a2(_0x128875.fileKey) !== _0x43bec6) {
          if (!_0x3ebb09) {
            throw new Error("file_not_found");
          }
          return;
        }
        if (!_0x3f9727[_0x128875.fileKey]) {
          _0x3f9727[_0x128875.fileKey] = true;
          _0x573787.push(_0x128875);
        }
      });
    }
    var _0x531371 = [];
    if (_0x2a115c.path) {
      _0x531371.push(_0x2a115c.path);
    }
    if (Array.isArray(_0x2a115c.paths)) {
      _0x2a115c.paths.forEach(function (_0x1f934b) {
        if (_0x1f934b) {
          _0x531371.push(_0x1f934b);
        }
      });
    }
    for (var _0x67b946 = 0; _0x67b946 < _0x531371.length; _0x67b946++) {
      if (typeof _0x3189e3.byIndex !== "function") {
        throw new Error("path_lookup_unavailable");
      }
      var _0x5b84d9 = await _0x3189e3.byIndex("mediaFiles", "path", _0x531371[_0x67b946]);
      var _0x19f9e1 = false;
      _0x5b84d9.forEach(function (_0x17a8c4) {
        if (!_0x17a8c4 || !_0x17a8c4.fileKey) {
          return;
        }
        if (_0x2a115c.cloudType && _0x17a8c4.cloudType !== _0x2a115c.cloudType) {
          return;
        }
        if (_0x2a115c.sourceKey && _0xd1d0a2(_0x17a8c4.sourceKey || _0x17a8c4.sourceId) !== _0xd1d0a2(_0x2a115c.sourceKey)) {
          return;
        }
        if (_0x17a8c4.cloudType !== "local" && !_0x2a115c.sourceKey && (!Array.isArray(_0x2a115c.fileKeys) || !_0x2a115c.fileKeys.length)) {
          return;
        }
        _0x19f9e1 = true;
        if (_0x3f9727[_0x17a8c4.fileKey]) {
          return;
        }
        _0x3f9727[_0x17a8c4.fileKey] = true;
        _0x573787.push(_0x17a8c4);
      });
      if (!_0x19f9e1 && !_0x3ebb09) {
        throw new Error("file_not_found");
      }
    }
    return _0x573787;
  }
  async function _0x305754(_0x1591ab) {
    if (typeof _0x42f16b.pwGetDetails !== "function") {
      throw new Error("tmdb_details_unavailable");
    }
    var _0x374ed0 = await _0x42f16b.pwGetDetails(_0x1591ab.id, _0x1591ab.type);
    if (!_0x374ed0 || Number(_0x374ed0.id) !== Number(_0x1591ab.id)) {
      throw new Error("tmdb_identity_not_found");
    }
    return _0x374ed0;
  }
  function _0x5d2ec9(_0x15344d, _0x8fde7) {
    if (!_0x15344d) {
      return "";
    }
    if (/^https?:\/\//i.test(_0x15344d)) {
      return _0x15344d;
    }
    return (_0x42f16b.PW_IMG || "https://img.myvideoplayer.icu/image/t/p") + "/" + _0x8fde7 + _0x15344d;
  }
  function _0x2f21db(_0x195dc6) {
    var _0x58c499 = [];
    var _0xe36b50 = Object.create(null);
    (Array.isArray(_0x195dc6) ? _0x195dc6 : [_0x195dc6]).forEach(function (_0x209923) {
      var _0x48220f = _0xd1d0a2(_0x209923).trim();
      if (!_0x48220f || _0xe36b50[_0x48220f]) {
        return;
      }
      _0xe36b50[_0x48220f] = true;
      _0x58c499.push(_0x48220f);
    });
    return _0x58c499;
  }
  function _0x426b52(_0x200e67, _0x4c40cf) {
    var _0xb1bde5 = ["fileKey", "sourceId", "sourceKey", "accountSourceKey", "storageRootKey", "rootId", "cloudType", "path", "name", "parentPath", "deviceKey", "_diskKey"];
    for (var _0x2bf2b8 = 0; _0x2bf2b8 < _0xb1bde5.length; _0x2bf2b8++) {
      var _0xc3bb3 = _0xb1bde5[_0x2bf2b8];
      if (_0x200e67[_0xc3bb3] !== _0x4c40cf[_0xc3bb3]) {
        throw new Error("immutable_real_name_violation");
      }
    }
  }
  var _0x5c975f = ["mediaRevision", "updatedAt", "fileSignature", "contentId", "identityLockedByUser", "episodeMappingLockedByUser", "fileKey", "sourceId", "sourceKey", "accountSourceKey", "storageRootKey", "rootId", "cloudType", "path", "name", "parentPath", "deviceKey", "_diskKey"];
  function _0xbd52db(_0x3b70a2) {
    var _0x561f25 = Number(_0x3b70a2 && _0x3b70a2.mediaRevision);
    if (!Number.isFinite(_0x561f25) || _0x561f25 < 0) {
      _0x561f25 = 0;
    }
    return Math.floor(_0x561f25) + 1;
  }
  function _0x1ec53a(_0x491762, _0x3c37ad) {
    var _0x714b37 = {};
    (_0x3c37ad || []).forEach(function (_0x13ce15) {
      if (_0x491762 && Object.prototype.hasOwnProperty.call(_0x491762, _0x13ce15)) {
        _0x714b37[_0x13ce15] = _0x491762[_0x13ce15];
      }
    });
    return _0x714b37;
  }
  function _0x11e66e(_0x408c92, _0x5975e5, _0x1845fd, _0x409ebc) {
    var _0x3225fe = {
      store: _0x408c92,
      key: _0x5975e5,
      exists: !!_0x1845fd
    };
    if (_0x1845fd) {
      var _0x1e96ee = _0x409ebc || ["updatedAt"];
      _0x3225fe.fields = _0x1ec53a(_0x1845fd, _0x1e96ee);
      _0x3225fe.fieldPresence = {};
      _0x1e96ee.forEach(function (_0xd8c9cf) {
        _0x3225fe.fieldPresence[_0xd8c9cf] = Object.prototype.hasOwnProperty.call(_0x1845fd, _0xd8c9cf);
      });
    }
    return _0x3225fe;
  }
  function _0x30ba6b(_0x12c02f, _0x2961fb) {
    if (!_0x12c02f || !_0x2961fb || typeof _0x2961fb !== "object") {
      return false;
    }
    return Object.keys(_0x2961fb).every(function (_0x252cec) {
      return Object.prototype.hasOwnProperty.call(_0x12c02f, _0x252cec) && _0x12c02f[_0x252cec] === _0x2961fb[_0x252cec];
    });
  }
  function _0x242ca9(_0x55beaa) {
    if (!_0x55beaa) {
      return null;
    }
    var _0x548a42 = Object.assign({}, _0x55beaa);
    delete _0x548a42.season;
    delete _0x548a42.episode;
    delete _0x548a42.episodeStill;
    delete _0x548a42.episodeName;
    delete _0x548a42.episodeOverview;
    delete _0x548a42.seasonPoster;
    return _0x548a42;
  }
  function _0x28ac73(_0x4e7138) {
    return _0x11e66e("mediaFiles", _0x4e7138 && _0x4e7138.fileKey, _0x4e7138, _0x5c975f);
  }
  var _0x31daf6 = {
    path: true,
    parentPath: true
  };
  function _0x199465(_0xe6a94f, _0x47d6f6) {
    if (!_0x47d6f6 || typeof _0x47d6f6 !== "object") {
      return;
    }
    var _0x37ae8c = {
      fileKey: _0xe6a94f.fileKey,
      sourceId: _0xe6a94f.sourceId,
      sourceKey: _0xe6a94f.sourceKey || _0xe6a94f.sourceId || "",
      rootId: _0xe6a94f.rootId,
      cloudType: _0xe6a94f.cloudType,
      path: _0xe6a94f.path,
      name: _0xe6a94f.name,
      parentPath: _0xe6a94f.parentPath,
      deviceKey: _0xe6a94f.deviceKey,
      _diskKey: _0xe6a94f._diskKey
    };
    Object.keys(_0x47d6f6).forEach(function (_0x5af93f) {
      if (_0x31daf6[_0x5af93f]) {
        if (_0x355246(_0x37ae8c[_0x5af93f], _0xe6a94f.cloudType) !== _0x355246(_0x47d6f6[_0x5af93f], _0xe6a94f.cloudType)) {
          throw new Error("stale_media_identity");
        }
        return;
      }
      if (_0x37ae8c[_0x5af93f] !== _0x47d6f6[_0x5af93f]) {
        throw new Error("stale_media_identity");
      }
    });
  }
  function _0x30b166(_0x526c22, _0x27f179) {
    var _0x3f3ab9 = Object.create(null);
    _0x27f179.forEach(function (_0x579b64) {
      _0x3f3ab9[_0x579b64.fileKey] = true;
    });
    ["episodeSpecs", "episodeMetadata", "partByFile", "qualityByFile", "fileGuards"].forEach(function (_0x501420) {
      var _0x22ebf2 = _0x526c22 && _0x526c22[_0x501420];
      if (_0x22ebf2 == null) {
        return;
      }
      if (Array.isArray(_0x22ebf2) || typeof _0x22ebf2 !== "object") {
        throw new Error("invalid_" + _0x501420);
      }
      Object.keys(_0x22ebf2).forEach(function (_0x4471ff) {
        if (!_0x3f3ab9[_0x4471ff]) {
          throw new Error("unscoped_file_edit");
        }
      });
    });
    var _0x55aee8 = _0x526c22 && _0x526c22.aliases;
    if (_0x55aee8 == null) {
      return;
    }
    if (Array.isArray(_0x55aee8)) {
      var _0x427c91 = Object.create(null);
      _0x55aee8.forEach(function (_0x237d1e) {
        var _0x128533 = _0xd1d0a2(_0x237d1e && _0x237d1e.fileKey).trim();
        if (!_0x128533 || !_0x3f3ab9[_0x128533]) {
          throw new Error("unscoped_file_edit");
        }
        if (_0x427c91[_0x128533]) {
          throw new Error("duplicate_file_edit");
        }
        _0x427c91[_0x128533] = true;
      });
      return;
    }
    if (typeof _0x55aee8 !== "object") {
      throw new Error("invalid_aliases");
    }
    Object.keys(_0x55aee8).forEach(function (_0x4becee) {
      if (!_0x3f3ab9[_0x4becee]) {
        throw new Error("unscoped_file_edit");
      }
    });
  }
  function _0x1df63c(_0x23566e, _0x545cce, _0x394d18, _0x26f79f, _0x31900a) {
    var _0x31f8be = _0x23566e.aliases;
    var _0x1c7b89 = "";
    if (_0x31f8be && !Array.isArray(_0x31f8be) && typeof _0x31f8be === "object") {
      _0x1c7b89 = _0xd1d0a2(_0x31f8be[_0x545cce.fileKey]).trim();
    }
    if (Array.isArray(_0x31f8be)) {
      for (var _0xa21a97 = 0; _0xa21a97 < _0x31f8be.length; _0xa21a97++) {
        if (_0x31f8be[_0xa21a97] && _0x31f8be[_0xa21a97].fileKey === _0x545cce.fileKey) {
          _0x1c7b89 = _0xd1d0a2(_0x31f8be[_0xa21a97].alias).trim();
          break;
        }
      }
    }
    if (_0x1c7b89) {
      return _0x27370e.sanitizeAlias(_0x1c7b89);
    }
    if (_0x23566e.applyAlias === false || _0x545cce.cloudType === "dlna") {
      return "";
    }
    var _0x106ad5 = _0x27370e.composeAlias({
      identity: _0x394d18,
      type: _0x394d18.type,
      tmdbId: _0x394d18.id,
      draft: {
        title: _0x23566e.aliasTitle || _0x23566e.title,
        year: _0x23566e.year
      },
      row: {
        episodeSpec: _0x26f79f,
        season: _0x31900a && !_0x26f79f ? null : _0x545cce.season,
        episode: _0x31900a && !_0x26f79f ? null : _0x545cce.episode,
        episodeNumbers: _0x31900a && !_0x26f79f ? [] : _0x545cce.episodeNumbers,
        episodeEnd: _0x31900a && !_0x26f79f ? null : _0x545cce.episodeEnd,
        part: _0x23566e.partByFile && _0x23566e.partByFile[_0x545cce.fileKey] || _0x545cce.part || "",
        resolution: _0x545cce.resolution,
        source: _0x545cce.source,
        videoCodec: _0x545cce.videoCodec,
        audioCodec: _0x545cce.audioCodec,
        releaseGroup: _0x545cce.releaseGroup,
        quality: _0x23566e.qualityByFile && _0x23566e.qualityByFile[_0x545cce.fileKey] || []
      },
      preset: _0x23566e.rulePreset || "polaris",
      template: _0x23566e.customTemplate || "",
      requireTypedId: true
    });
    if (!_0x106ad5.ok && _0x106ad5.reason === "episode_mapping_unresolved") {
      return "";
    }
    if (!_0x106ad5.ok) {
      throw new Error(_0x106ad5.reason);
    }
    return _0x106ad5.alias;
  }
  async function _0x2a10c5(_0x1ae924) {
    try {
      var _0x3b8d31 = _0x1ae924 && Array.isArray(_0x1ae924.edits) ? _0x1ae924.edits : [];
      if (!_0x3b8d31.length) {
        return {
          ok: false,
          error: "empty_batch"
        };
      }
      await _0x3189e3.open();
      if (!_0x42f16b.PolarisAliasStore || typeof _0x42f16b.PolarisAliasStore.ready !== "function") {
        throw new Error("canonical_alias_store_unavailable");
      }
      await _0x42f16b.PolarisAliasStore.ready();
      var _0x24489e = [];
      var _0x175cee = Object.create(null);
      for (var _0x2beeaf = 0; _0x2beeaf < _0x3b8d31.length; _0x2beeaf++) {
        var _0x546145 = _0x3b8d31[_0x2beeaf] || {};
        var _0x4fd0d5 = _0x27370e.makeTypedIdentity(_0x546145.type, _0x546145.tmdbId);
        if (!_0x4fd0d5) {
          throw new Error("invalid_typed_identity");
        }
        var _0x362276 = await _0x1abb6c(_0x546145);
        if (!_0x362276.length) {
          throw new Error("file_not_found");
        }
        _0x30b166(_0x546145, _0x362276);
        _0x362276.forEach(function (_0x3ebabb) {
          if (_0x175cee[_0x3ebabb.fileKey]) {
            throw new Error("duplicate_file_in_batch");
          }
          try {
            if (typeof _0x42f16b.__plcMediaFileVerdict === "function" && !_0x42f16b.__plcMediaFileVerdict(_0x3ebabb).ok) {
              throw new Error("file_outside_media_gate");
            }
            if (_0x2b95ea.excludes && typeof _0x2b95ea.excludes.isExcluded === "function" && _0x2b95ea.excludes.isExcluded(_0x3ebabb.parentPath || _0x3ebabb.path, _0x3ebabb.cloudType)) {
              throw new Error("file_is_excluded");
            }
          } catch (_0x124ad8) {
            if (_0x124ad8 && (_0x124ad8.message === "file_outside_media_gate" || _0x124ad8.message === "file_is_excluded")) {
              throw _0x124ad8;
            }
          }
          var _0x188c45 = _0x546145.fileGuards && typeof _0x546145.fileGuards === "object" ? _0x546145.fileGuards[_0x3ebabb.fileKey] : null;
          _0x199465(_0x3ebabb, _0x188c45);
          _0x175cee[_0x3ebabb.fileKey] = true;
        });
        var _0x3e989e = await _0x305754(_0x4fd0d5);
        var _0x524d5c = _0xd1d0a2(_0x3e989e && (_0x3e989e.title || _0x3e989e.name) || _0x546145.canonicalTitle || _0x546145.title).trim();
        if (!_0x524d5c) {
          throw new Error("missing_canonical_title");
        }
        var _0x5a1363 = _0xd1d0a2(_0x3e989e && (_0x3e989e.release_date || _0x3e989e.first_air_date));
        var _0x156987 = _0xd1d0a2(_0x5a1363 || _0x546145.year).slice(0, 4);
        var _0x7a8837 = _0xd1d0a2(_0x546145.aliasTitle || _0x546145.title || _0x524d5c).trim();
        if (!_0x7a8837) {
          _0x7a8837 = _0x524d5c;
        }
        var _0x5e91aa = Object.assign({}, _0x546145, {
          title: _0x524d5c,
          canonicalTitle: _0x524d5c,
          aliasTitle: _0x7a8837,
          year: /^\d{4}$/.test(_0x156987) ? _0x156987 : "",
          releaseDate: /^\d{4}-\d{2}-\d{2}$/.test(_0x5a1363) ? _0x5a1363 : "",
          identity: _0x4fd0d5,
          files: _0x362276,
          details: _0x3e989e
        });
        _0x24489e.push(_0x5e91aa);
      }
      var _0x46a09e = [];
      _0x24489e.forEach(function (_0xa6b33b) {
        _0xa6b33b.files.forEach(function (_0xfb1fb8) {
          _0x46a09e.push(_0xfb1fb8.fileKey);
        });
      });
      var _0x2d26d4 = await _0x1be568("mediaFiles", _0x46a09e);
      var _0x377d4f = Object.create(null);
      _0x46a09e.forEach(function (_0x2ab6e7, _0x162fa6) {
        var _0x1ebbb3 = _0x2d26d4[_0x162fa6];
        if (!_0x1ebbb3 || _0xd1d0a2(_0x1ebbb3.fileKey) !== _0xd1d0a2(_0x2ab6e7)) {
          throw new Error("file_not_found");
        }
        _0x377d4f[_0x2ab6e7] = _0x1ebbb3;
      });
      _0x24489e.forEach(function (_0x786e86) {
        _0x786e86.files = _0x786e86.files.map(function (_0x358ee9) {
          var _0x109f7e = _0x377d4f[_0x358ee9.fileKey];
          var _0xc91d61 = _0x786e86.fileGuards && typeof _0x786e86.fileGuards === "object" ? _0x786e86.fileGuards[_0x358ee9.fileKey] : null;
          _0x199465(_0x109f7e, _0xc91d61);
          return _0x109f7e;
        });
      });
      var _0x4a4f20 = [];
      _0x24489e.forEach(function (_0x1f9a5d) {
        _0x1f9a5d.files.forEach(function (_0x3dda65) {
          _0x4a4f20.push(_0x3dda65);
        });
      });
      var _0x4aa049 = [];
      var _0x2f2d4e = Object.create(null);
      _0x24489e.forEach(function (_0x5563f5) {
        var _0x318db1 = _0x5563f5.identity.contentId;
        if (!_0x2f2d4e[_0x318db1]) {
          _0x2f2d4e[_0x318db1] = true;
          _0x4aa049.push(_0x318db1);
        }
      });
      var _0x4fea54 = await _0x1be568("contents", _0x4aa049);
      var _0x34507b = await _0x1be568("classifications", _0x4aa049);
      var _0x2f2a80 = Object.create(null);
      var _0x99663e = Object.create(null);
      _0x4aa049.forEach(function (_0x1794ff, _0x2e624f) {
        if (_0x4fea54[_0x2e624f]) {
          _0x2f2a80[_0x1794ff] = _0x4fea54[_0x2e624f];
        }
        if (_0x34507b[_0x2e624f]) {
          _0x99663e[_0x1794ff] = _0x34507b[_0x2e624f];
        }
      });
      var _0x141402 = _0x4aa049.map(function (_0x2de9dc, _0x6ba03a) {
        return {
          contentId: _0x2de9dc,
          hadContent: !!_0x4fea54[_0x6ba03a],
          content: _0x242ca9(_0x4fea54[_0x6ba03a]),
          hadClassification: !!_0x34507b[_0x6ba03a],
          classification: _0x34507b[_0x6ba03a] ? Object.assign({}, _0x34507b[_0x6ba03a]) : null
        };
      });
      var _0x276966 = _0x4a4f20.map(function (_0x3c5b38) {
        return _0x3c5b38.fileKey;
      });
      var _0x149eb8 = await _0x1be568("fileMatches", _0x276966);
      var _0x495948 = await _0x1be568("userOverrides", _0x276966);
      var _0x5f1bc2 = _0x4a4f20.map(function (_0x19f68a) {
        return _0x27370e.makeAliasKey(_0x19f68a.path, _0x19f68a.sourceKey || _0x19f68a.sourceId, _0x19f68a.cloudType);
      });
      var _0x9d41cc = await _0x1be568("displayAliases", _0x5f1bc2);
      var _0x4fae72 = _0x4013a5();
      var _0x1b1229 = _0x317b9d();
      var _0x3ef232 = [];
      _0x4a4f20.forEach(function (_0x20b1a2, _0x2d69b9) {
        _0x3ef232.push(_0x28ac73(_0x20b1a2));
        _0x3ef232.push(_0x11e66e("fileMatches", _0x20b1a2.fileKey, _0x149eb8[_0x2d69b9], ["updatedAt", "contentId", "status", "decisionStatus", "editBatchId"]));
        _0x3ef232.push(_0x11e66e("userOverrides", _0x20b1a2.fileKey, _0x495948[_0x2d69b9], ["updatedAt", "contentId", "lockedByUser", "editBatchId"]));
        if (_0x5f1bc2[_0x2d69b9]) {
          _0x3ef232.push(_0x11e66e("displayAliases", _0x5f1bc2[_0x2d69b9], _0x9d41cc[_0x2d69b9], ["updatedAt", "alias", "editBatchId"]));
        }
      });
      _0x4aa049.forEach(function (_0x13f986, _0x10740f) {
        _0x3ef232.push(_0x11e66e("contents", _0x13f986, _0x4fea54[_0x10740f], ["updatedAt", "contentId"]));
        _0x3ef232.push(_0x11e66e("classifications", _0x13f986, _0x34507b[_0x10740f], ["updatedAt", "contentId", "lockedByUser"]));
      });
      _0x3ef232.push(_0x11e66e("editBatches", _0x1b1229, null));
      var _0x4a3b68 = {
        contents: [],
        classifications: [],
        fileMatches: [],
        userOverrides: [],
        mediaFiles: [],
        displayAliases: [],
        editBatches: []
      };
      var _0x19eabf = {
        displayAliases: []
      };
      var _0x2e3fab = Object.create(null);
      var _0x2f4cda = [];
      var _0x5a2268 = Object.create(null);
      _0x4a4f20.forEach(function (_0x22a0ca, _0x165217) {
        _0x5a2268[_0x22a0ca.fileKey] = _0x165217;
      });
      _0x24489e.forEach(function (_0x403de7) {
        var _0x69ed3b = _0x403de7.identity;
        var _0x1e2d25 = _0x403de7.details || {};
        var _0x151f57 = _0x69ed3b.contentId;
        var _0x5a4720 = _0x2f2a80[_0x151f57] || {};
        var _0x90e09e = _0x99663e[_0x151f57] || {};
        var _0x28c519 = _0x5d2ec9(_0x403de7.poster || _0x1e2d25.poster_path || _0x5a4720.poster, "w780");
        var _0x4677bb = _0x5d2ec9(_0x403de7.backdrop || _0x1e2d25.backdrop_path || _0x5a4720.backdrop, "w1280");
        var _0x17be2b = _0x403de7.genres || (Array.isArray(_0x1e2d25.genres) ? _0x1e2d25.genres.map(function (_0x1793b8) {
          return _0x1793b8 && (_0x1793b8.name || _0x1793b8);
        }).filter(Boolean).join(" / ") : "") || _0x90e09e.genres || _0x5a4720.genres || "";
        if (!_0x2e3fab[_0x151f57]) {
          _0x2e3fab[_0x151f57] = true;
          var _0x449ad1 = Object.assign({}, _0x5a4720, {
            contentId: _0x151f57,
            provider: "tmdb",
            providerId: _0x69ed3b.id,
            mediaType: _0x69ed3b.type,
            title: _0x403de7.title,
            displayTitle: _0x403de7.title,
            year: _0x403de7.year || _0x5a4720.year || "",
            releaseDate: _0x403de7.releaseDate || _0x5a4720.releaseDate || "",
            overview: _0x403de7.overview || _0x1e2d25.overview || _0x5a4720.overview || "",
            genres: _0x17be2b,
            originalLanguage: _0x1e2d25.original_language || _0x5a4720.originalLanguage || "",
            originCountry: _0x1e2d25.origin_country || _0x5a4720.originCountry || "",
            productionCountries: _0x1e2d25.production_countries || _0x5a4720.productionCountries || [],
            rating: _0x403de7.rating || (_0x1e2d25.vote_average != null ? Number(_0x1e2d25.vote_average).toFixed(1) : "") || _0x5a4720.rating || "",
            runtime: _0x403de7.runtime || _0x1e2d25.runtime || _0x1e2d25.episode_run_time && _0x1e2d25.episode_run_time[0] || _0x5a4720.runtime || "",
            poster: _0x28c519,
            backdrop: _0x4677bb,
            updatedAt: _0x4fae72
          });
          delete _0x449ad1.season;
          delete _0x449ad1.episode;
          delete _0x449ad1.episodeStill;
          delete _0x449ad1.episodeName;
          delete _0x449ad1.episodeOverview;
          delete _0x449ad1.seasonPoster;
          _0x4a3b68.contents.push(_0x449ad1);
          var _0x8e71a2 = _0x2f21db((Array.isArray(_0x90e09e.sourceTags) ? _0x90e09e.sourceTags : []).concat(_0x403de7.files.map(function (_0x39d509) {
            return _0x39d509.cloudType;
          })));
          _0x4a3b68.classifications.push(Object.assign({}, _0x90e09e, {
            contentId: _0x151f57,
            baseType: _0x69ed3b.type,
            mediaType: _0x69ed3b.type,
            genres: _0x17be2b,
            sourceTags: _0x8e71a2,
            userTags: Array.isArray(_0x90e09e.userTags) ? _0x90e09e.userTags.slice() : [],
            confidence: 1,
            lockedByUser: true,
            updatedAt: _0x4fae72
          }));
        }
        _0x403de7.files.forEach(function (_0x584aeb) {
          var _0x5d88e3 = _0x5a2268[_0x584aeb.fileKey];
          var _0x177bc9 = _0x69ed3b.type === "tv" ? _0x5ddf6e(_0x403de7, _0x584aeb) : {
            spec: null,
            explicit: true,
            locked: true
          };
          var _0x124c29 = _0x177bc9.spec;
          var _0x459c0d = _0x42951d(_0x403de7, _0x584aeb);
          var _0x5067b5 = _0x149eb8[_0x5d88e3] || {};
          var _0x2ddd19 = !!_0x403de7.episodeMetadata && typeof _0x403de7.episodeMetadata === "object" && !!Object.prototype.hasOwnProperty.call(_0x403de7.episodeMetadata, _0x584aeb.fileKey);
          if (_0xd1d0a2(_0x5067b5.contentId) === _0x151f57) {
            _0x459c0d = _0x2ddd19 ? Object.assign({}, _0x5067b5, _0x459c0d) : _0x5067b5;
          }
          var _0x550257 = _0x1df63c(_0x403de7, _0x584aeb, _0x69ed3b, _0x124c29, _0x177bc9.locked);
          var _0x3978dd = _0x5f1bc2[_0x5d88e3];
          if (_0x550257 && !_0x3978dd) {
            throw new Error("missing_alias_identity");
          }
          _0x2f4cda.push({
            fileKey: _0x584aeb.fileKey,
            aliasKey: _0x3978dd,
            hadMediaFile: true,
            mediaFile: Object.assign({}, _0x584aeb),
            hadFileMatch: !!_0x149eb8[_0x5d88e3],
            fileMatch: _0x149eb8[_0x5d88e3] ? Object.assign({}, _0x149eb8[_0x5d88e3]) : null,
            hadUserOverride: !!_0x495948[_0x5d88e3],
            userOverride: _0x495948[_0x5d88e3] ? Object.assign({}, _0x495948[_0x5d88e3]) : null,
            hadDisplayAlias: !!_0x9d41cc[_0x5d88e3],
            displayAlias: _0x9d41cc[_0x5d88e3] ? Object.assign({}, _0x9d41cc[_0x5d88e3]) : null
          });
          _0x4a3b68.fileMatches.push({
            fileKey: _0x584aeb.fileKey,
            contentId: _0x151f57,
            status: "matched",
            confidence: 1,
            reason: "manual",
            provider: "tmdb",
            providerId: _0x69ed3b.id,
            mediaType: _0x69ed3b.type,
            decisionStatus: "accepted",
            decisionScore: 1,
            decisionMargin: 1,
            decisionCandidates: [{
              id: _0x69ed3b.id,
              type: _0x69ed3b.type,
              title: _0x403de7.title,
              year: _0x403de7.year,
              score: 1,
              family: "user-confirmed"
            }],
            decisionSource: _0xd1d0a2(_0x403de7.provenance || _0x1ae924.provenance || "directory-batch-editor-v2"),
            editBatchId: _0x1b1229,
            seriesIdentityStatus: _0x69ed3b.type === "tv" ? "confirmed" : "",
            episodeMappingStatus: _0x144138(_0x69ed3b.type, _0x177bc9),
            episodeMappingLockedByUser: _0x177bc9.locked,
            episodeSpec: _0x124c29,
            episodeStill: _0x69ed3b.type === "tv" ? _0xd1d0a2(_0x459c0d.episodeStill || _0x459c0d.still) : "",
            episodeName: _0x69ed3b.type === "tv" ? _0xd1d0a2(_0x459c0d.episodeName || _0x459c0d.name) : "",
            episodeOverview: _0x69ed3b.type === "tv" ? _0xd1d0a2(_0x459c0d.episodeOverview || _0x459c0d.overview) : "",
            seasonPoster: _0x69ed3b.type === "tv" ? _0xd1d0a2(_0x459c0d.seasonPoster || "") : "",
            updatedAt: _0x4fae72
          });
          _0x4a3b68.userOverrides.push({
            overrideKey: _0x584aeb.fileKey,
            fileKey: _0x584aeb.fileKey,
            contentId: _0x151f57,
            provider: "tmdb",
            providerId: _0x69ed3b.id,
            mediaType: _0x69ed3b.type,
            title: _0x403de7.title,
            lockedByUser: true,
            episodeSpec: _0x177bc9.locked ? _0x124c29 : null,
            episodeMappingLockedByUser: _0x177bc9.locked,
            editBatchId: _0x1b1229,
            updatedAt: _0x4fae72
          });
          var _0x2a684d = _0x177bc9.explicit && !_0x124c29;
          var _0x4e3923 = _0x124c29 && Array.isArray(_0x124c29.episodes) ? _0x124c29.episodes.slice() : [];
          var _0x588644 = Object.assign({}, _0x584aeb, {
            contentId: _0x151f57,
            identityLockedByUser: true,
            episodeMappingLockedByUser: _0x177bc9.locked,
            episodeSpec: _0x124c29,
            episodeOrderMode: _0x124c29 ? _0x124c29.orderMode : _0x2a684d ? "" : _0x584aeb.episodeOrderMode || "",
            season: _0x124c29 && _0x124c29.orderMode === "aired" ? _0x124c29.season : _0x2a684d ? null : _0x584aeb.season,
            seasonEnd: _0x124c29 && _0x124c29.orderMode === "aired" ? _0x124c29.seasonEnd : _0x2a684d ? null : _0x584aeb.seasonEnd,
            episode: _0x124c29 ? _0x4e3923.length ? _0x4e3923[0] : null : _0x2a684d ? null : _0x584aeb.episode,
            episodeEnd: _0x124c29 ? _0x4e3923.length ? _0x4e3923[_0x4e3923.length - 1] : null : _0x2a684d ? null : _0x584aeb.episodeEnd,
            episodeNumbers: _0x124c29 ? _0x4e3923 : _0x2a684d ? [] : _0x584aeb.episodeNumbers || [],
            episodeAirDate: _0x124c29 && _0x124c29.orderMode === "date" ? _0x124c29.airDate : _0x2a684d ? null : _0x584aeb.episodeAirDate,
            mediaRevision: _0xbd52db(_0x584aeb),
            updatedAt: _0x4fae72
          });
          if (_0x588644.runtimeSuspect) {
            _0x588644.runtimeSuspect = false;
          }
          _0x426b52(_0x584aeb, _0x588644);
          _0x4a3b68.mediaFiles.push(_0x588644);
          if (_0x550257) {
            _0x4a3b68.displayAliases.push({
              aliasKey: _0x3978dd,
              fileKey: _0x584aeb.fileKey,
              sourceId: _0x584aeb.sourceId,
              sourceKey: _0x584aeb.sourceKey || _0x584aeb.sourceId,
              cloudType: _0x584aeb.cloudType,
              parentPath: _0x584aeb.parentPath,
              path: _0x584aeb.path,
              alias: _0x550257,
              schemaVersion: 1,
              editBatchId: _0x1b1229,
              updatedAt: _0x4fae72
            });
          } else if ((_0x403de7.clearAlias === true || _0x403de7.applyAlias !== false) && _0x584aeb.cloudType !== "dlna" && _0x9d41cc[_0x5d88e3] && _0x3978dd) {
            _0x19eabf.displayAliases.push(_0x3978dd);
          }
        });
      });
      var _0x230d24 = _0x4a3b68.displayAliases.map(function (_0x51344c) {
        return _0x51344c.aliasKey;
      });
      var _0xb16bc9 = (_0x19eabf.displayAliases || []).slice();
      var _0x5ccebb = _0x4a3b68.mediaFiles.map(function (_0x2b33c3) {
        return {
          fileKey: _0x2b33c3.fileKey,
          fields: _0x1ec53a(_0x2b33c3, _0x5c975f)
        };
      });
      var _0x2cfabe = _0x4a3b68.contents.map(function (_0x1eb202) {
        return {
          contentId: _0x1eb202.contentId,
          fields: _0x1ec53a(_0x1eb202, ["updatedAt", "contentId", "provider", "providerId", "mediaType", "title", "poster", "backdrop"])
        };
      });
      var _0xdc13d8 = _0x4a3b68.classifications.map(function (_0xf625c9) {
        return {
          contentId: _0xf625c9.contentId,
          fields: _0x1ec53a(_0xf625c9, ["updatedAt", "contentId", "baseType", "mediaType", "lockedByUser"])
        };
      });
      _0x4a3b68.editBatches.push({
        batchId: _0x1b1229,
        kind: "directory-batch-editor-v2",
        status: "committed",
        fileKeys: _0x276966.slice(),
        snapshot: _0x2f4cda,
        contentSnapshot: _0x141402,
        committedMediaRevisions: _0x5ccebb,
        committedContentRevisions: _0x2cfabe,
        committedClassificationRevisions: _0xdc13d8,
        committedAliasKeys: _0x230d24,
        deletedAliasKeys: _0xb16bc9,
        editCount: _0x24489e.length,
        fileCount: _0x276966.length,
        createdAt: _0x4fae72,
        updatedAt: _0x4fae72
      });
      if (!_0x4a3b68.displayAliases.length) {
        delete _0x4a3b68.displayAliases;
      }
      if (!_0x19eabf.displayAliases.length) {
        delete _0x19eabf.displayAliases;
      }
      if (typeof _0x3189e3.mutateManyMulti !== "function") {
        throw new Error("atomic_batch_unavailable");
      }
      await _0x3189e3.mutateManyMulti({
        puts: _0x4a3b68,
        deletes: _0x19eabf,
        guards: _0x3ef232
      });
      if (_0x42f16b.PolarisAliasStore && typeof _0x42f16b.PolarisAliasStore.acceptCommitted === "function") {
        _0x42f16b.PolarisAliasStore.acceptCommitted(_0x4a3b68.displayAliases || [], _0x19eabf.displayAliases || []);
      }
      if (typeof _0x42f16b.cbRenameAliasInvalidate === "function") {
        _0x4a4f20.forEach(function (_0x1d3987) {
          _0x42f16b.cbRenameAliasInvalidate(_0x1d3987.path, _0x1d3987.cloudType, _0x1d3987.sourceKey || _0x1d3987.sourceId);
        });
      }
      if (typeof _0x42f16b.pwClearRematchOverride === "function") {
        _0x4a4f20.forEach(function (_0x406442) {
          _0x42f16b.pwClearRematchOverride(_0x406442.path, _0x406442.sourceKey || _0x406442.sourceId, _0x406442.cloudType);
        });
      }
      return {
        ok: true,
        batchId: _0x1b1229,
        files: _0x276966.length,
        edits: _0x24489e.length,
        contentIds: _0x24489e.map(function (_0x540439) {
          return _0x540439.identity.contentId;
        })
      };
    } catch (_0x510caa) {
      try {
        console.warn("[PolarisLibraryEditor] applyBatch failed:", _0x510caa && _0x510caa.message);
      } catch (_0x3fb861) {}
      return {
        ok: false,
        error: _0x510caa && _0x510caa.message || "unknown"
      };
    }
  }
  function _0x108c81(_0x561740) {
    var _0x6c4f53 = _0xd1d0a2(_0x561740 && _0x561740.searchTitle).trim();
    var _0x403da7 = _0xd1d0a2(_0x561740 && _0x561740.searchYear).replace(/\D/g, "").slice(0, 4);
    var _0x533e7c = _0x27370e.normalizeMediaType(_0x561740 && _0x561740.searchType) || "";
    if (!_0x6c4f53 && !_0x403da7 && !_0x533e7c) {
      return null;
    }
    return {
      searchTitle: _0x6c4f53,
      searchYear: _0x403da7,
      searchType: _0x533e7c
    };
  }
  async function _0xa7ee56(_0x343d69) {
    try {
      var _0x11b4fc = _0x343d69 || {};
      var _0x4d6e85 = Array.isArray(_0x11b4fc.entries) ? _0x11b4fc.entries : [];
      if (!_0x4d6e85.length) {
        return {
          ok: false,
          error: "empty_alias_batch"
        };
      }
      await _0x3189e3.open();
      var _0x889d7c = _0x42f16b.PolarisAliasStore;
      if (!_0x889d7c || typeof _0x889d7c.ready !== "function" || typeof _0x889d7c.normalizeRow !== "function") {
        throw new Error("canonical_alias_store_unavailable");
      }
      await _0x889d7c.ready();
      var _0x2a0e6e = _0x11b4fc.remove === true;
      var _0x31d049 = [];
      var _0x1345b4 = Object.create(null);
      for (var _0xf45915 = 0; _0xf45915 < _0x4d6e85.length; _0xf45915++) {
        var _0x512acd = _0x4d6e85[_0xf45915] || {};
        var _0x197676 = _0xd1d0a2(_0x512acd.cloudType || _0x11b4fc.cloudType).trim().toLowerCase();
        var _0x110699 = _0xd1d0a2(_0x512acd.sourceKey || _0x512acd.sourceId || _0x11b4fc.sourceKey).trim();
        var _0x4c9771 = _0xd1d0a2(_0x512acd.path).trim();
        var _0x84ef5b = _0x27370e.makeAliasKey(_0x4c9771, _0x110699, _0x197676);
        if (!_0x4c9771 || !_0x84ef5b || _0x197676 === "dlna") {
          throw new Error("missing_alias_identity");
        }
        if (_0x1345b4[_0x84ef5b]) {
          throw new Error("duplicate_alias_target");
        }
        var _0x54fbb5 = null;
        if (!_0x2a0e6e) {
          _0x54fbb5 = _0x889d7c.normalizeRow({
            aliasKey: _0x84ef5b,
            fileKey: _0x512acd.fileKey || "",
            sourceId: _0x512acd.sourceId || _0x110699,
            sourceKey: _0x110699,
            cloudType: _0x197676,
            parentPath: _0x512acd.parentPath || "",
            path: _0x4c9771,
            alias: _0x512acd.alias
          });
          if (!_0x54fbb5) {
            throw new Error("invalid_alias");
          }
        }
        _0x1345b4[_0x84ef5b] = true;
        var _0x3fe97b = await _0x1abb6c({
          fileKeys: _0x512acd.fileKey ? [_0x512acd.fileKey] : [],
          path: _0x4c9771,
          cloudType: _0x197676,
          sourceKey: _0x110699
        }, {
          allowMissing: !_0x512acd.fileKey
        });
        _0x3fe97b.forEach(function (_0x17857a) {
          try {
            if (typeof _0x42f16b.__plcMediaFileVerdict === "function" && !_0x42f16b.__plcMediaFileVerdict(_0x17857a).ok) {
              throw new Error("file_outside_media_gate");
            }
            if (_0x2b95ea.excludes && typeof _0x2b95ea.excludes.isExcluded === "function" && _0x2b95ea.excludes.isExcluded(_0x17857a.parentPath || _0x17857a.path, _0x17857a.cloudType)) {
              throw new Error("file_is_excluded");
            }
          } catch (_0x5860c1) {
            if (_0x5860c1 && (_0x5860c1.message === "file_outside_media_gate" || _0x5860c1.message === "file_is_excluded")) {
              throw _0x5860c1;
            }
          }
          _0x199465(_0x17857a, _0x512acd.fileGuard);
        });
        if (_0x54fbb5 && _0x3fe97b.length) {
          _0x54fbb5.fileKey = _0x3fe97b[0].fileKey;
          _0x54fbb5.sourceId = _0x3fe97b[0].sourceId;
          _0x54fbb5.sourceKey = _0x3fe97b[0].sourceKey || _0x3fe97b[0].sourceId;
          _0x54fbb5.parentPath = _0x3fe97b[0].parentPath;
        }
        _0x31d049.push({
          key: _0x84ef5b,
          row: _0x54fbb5,
          files: _0x3fe97b,
          cloudType: _0x197676,
          sourceKey: _0x110699,
          path: _0x4c9771,
          searchEvidence: _0x108c81(_0x512acd)
        });
      }
      if (!_0x31d049.length) {
        return {
          ok: false,
          error: "missing_alias_identity"
        };
      }
      var _0x437bcf = Object.create(null);
      _0x31d049.forEach(function (_0x4efa26) {
        _0x4efa26.files.forEach(function (_0x3a8c77) {
          if (_0x3a8c77 && _0x3a8c77.fileKey) {
            _0x437bcf[_0x3a8c77.fileKey] = _0x3a8c77;
          }
        });
      });
      var _0x1275c5 = Object.create(null);
      _0x31d049.forEach(function (_0x30204e) {
        if (!_0x30204e.searchEvidence) {
          return;
        }
        _0x30204e.files.forEach(function (_0x49ea4e) {
          if (_0x49ea4e && _0x49ea4e.fileKey) {
            _0x1275c5[_0x49ea4e.fileKey] = _0x30204e.searchEvidence;
          }
        });
      });
      var _0x3fe97b = Object.keys(_0x437bcf).map(function (_0x4a9c4f) {
        return _0x437bcf[_0x4a9c4f];
      });
      var _0x38adc6 = _0x3fe97b.map(function (_0x18a097) {
        return _0x18a097.fileKey;
      });
      var _0x23b626 = _0x38adc6.map(function (_0x5e1d6e) {
        return "identify::" + _0x5e1d6e;
      });
      var _0x2cf13c = _0x31d049.map(function (_0x2af53d) {
        return _0x2af53d.key;
      });
      var _0x2bea08 = await _0x1be568("fileMatches", _0x38adc6);
      var _0x36143a = await _0x1be568("userOverrides", _0x38adc6);
      var _0x303b75 = await _0x1be568("identifyJobs", _0x23b626);
      var _0x148a9f = await _0x1be568("displayAliases", _0x2cf13c);
      var _0xd2112f = _0x4013a5();
      var _0x57ec41 = _0x317b9d();
      var _0x59b7d1 = {
        displayAliases: [],
        mediaFiles: [],
        identifyJobs: [],
        userOverrides: [],
        editBatches: []
      };
      var _0xebe8bc = {
        displayAliases: [],
        fileMatches: []
      };
      var _0x466057 = [_0x11e66e("editBatches", _0x57ec41, null)];
      var _0x137ece = [];
      var _0x1c24c3 = [];
      var _0x43393b = [];
      _0x31d049.forEach(function (_0x1cb360, _0x3eda29) {
        _0x466057.push(_0x11e66e("displayAliases", _0x1cb360.key, _0x148a9f[_0x3eda29], ["updatedAt", "alias", "fileKey", "sourceKey", "path", "editBatchId"]));
        _0x137ece.push({
          aliasKey: _0x1cb360.key,
          hadDisplayAlias: !!_0x148a9f[_0x3eda29],
          displayAlias: _0x148a9f[_0x3eda29] ? Object.assign({}, _0x148a9f[_0x3eda29]) : null,
          path: _0x1cb360.path,
          cloudType: _0x1cb360.cloudType,
          sourceKey: _0x1cb360.sourceKey
        });
        if (_0x2a0e6e) {
          _0xebe8bc.displayAliases.push(_0x1cb360.key);
        } else {
          _0x1cb360.row.updatedAt = _0xd2112f;
          _0x1cb360.row.editBatchId = _0x57ec41;
          _0x59b7d1.displayAliases.push(_0x1cb360.row);
        }
      });
      _0x3fe97b.forEach(function (_0x1a05ef, _0x2dd6bc) {
        var _0xe179ac = _0x2bea08[_0x2dd6bc];
        var _0x56ca37 = _0x36143a[_0x2dd6bc];
        var _0xba5f8d = _0x303b75[_0x2dd6bc];
        _0x466057.push(_0x28ac73(_0x1a05ef));
        _0x466057.push(_0x11e66e("fileMatches", _0x1a05ef.fileKey, _0xe179ac, ["updatedAt", "contentId", "status", "decisionStatus", "editBatchId"]));
        _0x466057.push(_0x11e66e("userOverrides", _0x1a05ef.fileKey, _0x56ca37, ["updatedAt", "contentId", "lockedByUser", "editBatchId"]));
        _0x466057.push(_0x11e66e("identifyJobs", _0x23b626[_0x2dd6bc], _0xba5f8d, ["updatedAt", "status", "fileKey", "editBatchId"]));
        var _0x25f416 = _0x1a05ef.identityLockedByUser === true || !!_0x56ca37 && _0x56ca37.lockedByUser === true || !!_0xe179ac && _0xe179ac.reason === "manual" && Number(_0xe179ac.confidence) === 1;
        var _0x3b5c1d = {
          fileKey: _0x1a05ef.fileKey,
          mutated: !_0x25f416,
          hadMediaFile: true,
          mediaFile: Object.assign({}, _0x1a05ef),
          hadFileMatch: !!_0xe179ac,
          fileMatch: _0xe179ac ? Object.assign({}, _0xe179ac) : null,
          hadUserOverride: !!_0x56ca37,
          userOverride: _0x56ca37 ? Object.assign({}, _0x56ca37) : null,
          hadIdentifyJob: !!_0xba5f8d,
          identifyJob: _0xba5f8d ? Object.assign({}, _0xba5f8d) : null
        };
        _0x1c24c3.push(_0x3b5c1d);
        if (_0x25f416) {
          return;
        }
        var _0x41149d = Object.assign({}, _0x1a05ef, {
          contentId: "",
          identityLockedByUser: false,
          mediaRevision: _0xbd52db(_0x1a05ef),
          updatedAt: _0xd2112f
        });
        _0x426b52(_0x1a05ef, _0x41149d);
        var _0xfb5d86 = _0x2b95ea.resolver && typeof _0x2b95ea.resolver.makeQueuedJob === "function" ? _0x2b95ea.resolver.makeQueuedJob(_0x41149d, _0xba5f8d, "metadata_alias_changed", _0xd2112f) : _0x2d5f3e && typeof _0x2d5f3e.queuedIdentifyJob === "function" ? _0x2d5f3e.queuedIdentifyJob(_0x41149d, _0xba5f8d, "metadata_alias_changed", _0xd2112f) : Object.assign({}, _0xba5f8d || {}, {
          jobId: _0x23b626[_0x2dd6bc],
          fileKey: _0x1a05ef.fileKey,
          status: "queued",
          reason: "metadata_alias_changed",
          retryAfter: 0,
          contentId: "",
          startedAt: 0,
          updatedAt: _0xd2112f
        });
        _0xfb5d86.editBatchId = _0x57ec41;
        _0x59b7d1.mediaFiles.push(_0x41149d);
        _0x59b7d1.identifyJobs.push(_0xfb5d86);
        _0xebe8bc.fileMatches.push(_0x1a05ef.fileKey);
        var _0x50a233 = _0x1275c5[_0x1a05ef.fileKey];
        if (_0x50a233) {
          _0x59b7d1.userOverrides.push(Object.assign({}, _0x56ca37 || {}, {
            overrideKey: _0x1a05ef.fileKey,
            fileKey: _0x1a05ef.fileKey,
            searchTitle: _0x50a233.searchTitle,
            searchYear: _0x50a233.searchYear,
            searchType: _0x50a233.searchType,
            editBatchId: _0x57ec41,
            updatedAt: _0xd2112f
          }));
          _0x43393b.push(_0x1a05ef.fileKey);
        }
      });
      var _0x3147a0 = _0x59b7d1.mediaFiles.map(function (_0x1d62fc) {
        return {
          fileKey: _0x1d62fc.fileKey,
          fields: _0x1ec53a(_0x1d62fc, _0x5c975f)
        };
      });
      var _0xe23b60 = _0x59b7d1.identifyJobs.map(function (_0x26f162) {
        return {
          jobId: _0x26f162.jobId,
          fields: _0x1ec53a(_0x26f162, ["updatedAt", "status", "fileKey", "reason", "retryAfter", "editBatchId"])
        };
      });
      _0x59b7d1.editBatches.push({
        batchId: _0x57ec41,
        kind: "directory-alias-rematch-v1",
        status: "committed",
        fileKeys: _0x38adc6.slice(),
        snapshot: _0x1c24c3,
        aliasSnapshot: _0x137ece,
        committedMediaRevisions: _0x3147a0,
        committedJobRevisions: _0xe23b60,
        committedAliasKeys: _0x59b7d1.displayAliases.map(function (_0x78f98) {
          return _0x78f98.aliasKey;
        }),
        deletedAliasKeys: _0xebe8bc.displayAliases.slice(),
        searchEvidenceKeys: _0x43393b.slice(),
        aliasCount: _0x31d049.length,
        fileCount: _0x38adc6.length,
        createdAt: _0xd2112f,
        updatedAt: _0xd2112f
      });
      if (!_0x59b7d1.displayAliases.length) {
        delete _0x59b7d1.displayAliases;
      }
      if (!_0x59b7d1.mediaFiles.length) {
        delete _0x59b7d1.mediaFiles;
      }
      if (!_0x59b7d1.identifyJobs.length) {
        delete _0x59b7d1.identifyJobs;
      }
      if (!_0x59b7d1.userOverrides.length) {
        delete _0x59b7d1.userOverrides;
      }
      if (!_0xebe8bc.displayAliases.length) {
        delete _0xebe8bc.displayAliases;
      }
      if (!_0xebe8bc.fileMatches.length) {
        delete _0xebe8bc.fileMatches;
      }
      if (typeof _0x3189e3.mutateManyMulti !== "function") {
        throw new Error("atomic_alias_mutation_unavailable");
      }
      await _0x3189e3.mutateManyMulti({
        puts: _0x59b7d1,
        deletes: _0xebe8bc,
        guards: _0x466057
      });
      if (typeof _0x889d7c.acceptCommitted === "function") {
        _0x889d7c.acceptCommitted(_0x59b7d1.displayAliases || [], _0xebe8bc.displayAliases || []);
      }
      if (typeof _0x42f16b.cbRenameAliasInvalidate === "function") {
        _0x31d049.forEach(function (_0x10fded) {
          _0x42f16b.cbRenameAliasInvalidate(_0x10fded.path, _0x10fded.cloudType, _0x10fded.sourceKey);
        });
      }
      return {
        ok: true,
        batchId: _0x57ec41,
        aliases: _0x31d049.length,
        invalidated: _0x59b7d1.mediaFiles ? _0x59b7d1.mediaFiles.length : 0,
        queued: _0x59b7d1.identifyJobs ? _0x59b7d1.identifyJobs.length : 0
      };
    } catch (_0x42d714) {
      try {
        console.warn("[PolarisLibraryEditor] applyAliasChanges failed:", _0x42d714 && _0x42d714.message);
      } catch (_0x373fe5) {}
      return {
        ok: false,
        error: _0x42d714 && _0x42d714.message || "unknown"
      };
    }
  }
  async function _0x56413d(_0x19c253) {
    var _0x40772d = _0xd1d0a2(_0x19c253 && _0x19c253.batchId);
    if (!_0x40772d || !Array.isArray(_0x19c253.snapshot) || !Array.isArray(_0x19c253.aliasSnapshot) || !Array.isArray(_0x19c253.committedMediaRevisions) || !Array.isArray(_0x19c253.committedJobRevisions)) {
      return {
        ok: false,
        error: "batch_missing_commit_guards"
      };
    }
    var _0x43587a = _0x42f16b.PolarisAliasStore;
    if (!_0x43587a || typeof _0x43587a.ready !== "function") {
      throw new Error("canonical_alias_store_unavailable");
    }
    await _0x43587a.ready();
    var _0x1194e3 = {
      mediaFiles: [],
      fileMatches: [],
      identifyJobs: [],
      displayAliases: [],
      userOverrides: [],
      editBatches: []
    };
    var _0x26a906 = {
      fileMatches: [],
      identifyJobs: [],
      displayAliases: [],
      userOverrides: []
    };
    var _0x40edb5 = [_0x11e66e("editBatches", _0x40772d, _0x19c253, ["status", "updatedAt"])];
    var _0xead9d5 = Object.create(null);
    (Array.isArray(_0x19c253.searchEvidenceKeys) ? _0x19c253.searchEvidenceKeys : []).forEach(function (_0x4e3eec) {
      if (_0x4e3eec) {
        _0xead9d5[_0x4e3eec] = true;
      }
    });
    var _0xf4d3a0 = Object.create(null);
    _0x19c253.committedMediaRevisions.forEach(function (_0x5d239a) {
      if (_0x5d239a && _0x5d239a.fileKey) {
        _0xf4d3a0[_0x5d239a.fileKey] = _0x5d239a.fields || {};
      }
    });
    var _0x3a2bcb = Object.create(null);
    _0x19c253.committedJobRevisions.forEach(function (_0xb08eb8) {
      if (_0xb08eb8 && _0xb08eb8.jobId) {
        _0x3a2bcb[_0xb08eb8.jobId] = _0xb08eb8.fields || {};
      }
    });
    var _0x15b079 = _0x19c253.snapshot.filter(function (_0x425326) {
      return _0x425326 && _0x425326.mutated === true;
    });
    var _0x20cfec = _0x15b079.map(function (_0x382b7f) {
      return _0x382b7f.fileKey;
    });
    var _0x4911ee = _0x20cfec.map(function (_0x31d9f3) {
      return "identify::" + _0x31d9f3;
    });
    var _0x22c456 = await _0x1be568("mediaFiles", _0x20cfec);
    var _0x50907a = await _0x1be568("fileMatches", _0x20cfec);
    var _0x41507a = await _0x1be568("identifyJobs", _0x4911ee);
    _0x15b079.forEach(function (_0x18dd3c, _0x1a364b) {
      var _0x534f86 = _0x22c456[_0x1a364b];
      var _0x2384dd = _0x50907a[_0x1a364b];
      var _0x2fad4e = _0x41507a[_0x1a364b];
      var _0xfed2d4 = _0xf4d3a0[_0x18dd3c.fileKey];
      var _0x594716 = _0x3a2bcb[_0x4911ee[_0x1a364b]];
      if (!_0x534f86 || !_0xfed2d4 || !_0x30ba6b(_0x534f86, _0xfed2d4)) {
        throw new Error("batch_media_changed");
      }
      if (_0x2384dd) {
        throw new Error("batch_match_changed");
      }
      if (!_0x2fad4e || !_0x594716 || !_0x30ba6b(_0x2fad4e, _0x594716)) {
        throw new Error("batch_job_changed");
      }
      _0x40edb5.push(_0x28ac73(_0x534f86));
      _0x40edb5.push(_0x11e66e("fileMatches", _0x18dd3c.fileKey, null));
      _0x40edb5.push(_0x11e66e("identifyJobs", _0x4911ee[_0x1a364b], _0x2fad4e, ["updatedAt", "status", "fileKey", "reason", "retryAfter", "editBatchId"]));
      _0x1194e3.mediaFiles.push(Object.assign({}, _0x18dd3c.mediaFile, {
        mediaRevision: _0xbd52db(_0x534f86)
      }));
      if (_0x18dd3c.hadFileMatch && _0x18dd3c.fileMatch) {
        _0x1194e3.fileMatches.push(Object.assign({}, _0x18dd3c.fileMatch));
      } else {
        _0x26a906.fileMatches.push(_0x18dd3c.fileKey);
      }
      if (_0xead9d5[_0x18dd3c.fileKey]) {
        _0x40edb5.push({
          store: "userOverrides",
          key: _0x18dd3c.fileKey,
          exists: true,
          fields: {
            editBatchId: _0x40772d
          }
        });
        if (_0x18dd3c.hadUserOverride && _0x18dd3c.userOverride) {
          _0x1194e3.userOverrides.push(Object.assign({}, _0x18dd3c.userOverride));
        } else {
          _0x26a906.userOverrides.push(_0x18dd3c.fileKey);
        }
      }
      if (_0x18dd3c.hadIdentifyJob && _0x18dd3c.identifyJob) {
        _0x1194e3.identifyJobs.push(Object.assign({}, _0x18dd3c.identifyJob));
      } else {
        _0x26a906.identifyJobs.push(_0x4911ee[_0x1a364b]);
      }
    });
    var _0x43650d = Object.create(null);
    var _0x316228 = Object.create(null);
    (_0x19c253.committedAliasKeys || []).forEach(function (_0x53e80c) {
      _0x43650d[_0x53e80c] = true;
    });
    (_0x19c253.deletedAliasKeys || []).forEach(function (_0x4402ce) {
      _0x316228[_0x4402ce] = true;
    });
    var _0x506878 = _0x19c253.aliasSnapshot.map(function (_0x389be6) {
      return _0x389be6 && _0x389be6.aliasKey;
    }).filter(Boolean);
    var _0x40c9f0 = await _0x1be568("displayAliases", _0x506878);
    _0x19c253.aliasSnapshot.forEach(function (_0xebf973, _0x332ec6) {
      if (!_0xebf973 || !_0xebf973.aliasKey) {
        throw new Error("batch_missing_alias_snapshot");
      }
      var _0x24b047 = _0x40c9f0[_0x332ec6];
      if (_0x43650d[_0xebf973.aliasKey]) {
        if (!_0x24b047 || _0xd1d0a2(_0x24b047.editBatchId) !== _0x40772d) {
          throw new Error("batch_alias_changed");
        }
        _0x40edb5.push(_0x11e66e("displayAliases", _0xebf973.aliasKey, _0x24b047, ["updatedAt", "alias", "fileKey", "sourceKey", "path", "editBatchId"]));
      } else if (_0x316228[_0xebf973.aliasKey]) {
        if (_0x24b047) {
          throw new Error("batch_alias_changed");
        }
        _0x40edb5.push(_0x11e66e("displayAliases", _0xebf973.aliasKey, null));
      } else {
        throw new Error("batch_missing_alias_guards");
      }
      if (_0xebf973.hadDisplayAlias && _0xebf973.displayAlias) {
        _0x1194e3.displayAliases.push(Object.assign({}, _0xebf973.displayAlias));
      } else {
        _0x26a906.displayAliases.push(_0xebf973.aliasKey);
      }
    });
    _0x1194e3.editBatches.push(Object.assign({}, _0x19c253, {
      status: "undone",
      undoneAt: _0x4013a5(),
      updatedAt: _0x4013a5()
    }));
    if (!_0x1194e3.mediaFiles.length) {
      delete _0x1194e3.mediaFiles;
    }
    if (!_0x1194e3.fileMatches.length) {
      delete _0x1194e3.fileMatches;
    }
    if (!_0x1194e3.identifyJobs.length) {
      delete _0x1194e3.identifyJobs;
    }
    if (!_0x1194e3.displayAliases.length) {
      delete _0x1194e3.displayAliases;
    }
    if (!_0x1194e3.userOverrides.length) {
      delete _0x1194e3.userOverrides;
    }
    if (!_0x26a906.fileMatches.length) {
      delete _0x26a906.fileMatches;
    }
    if (!_0x26a906.identifyJobs.length) {
      delete _0x26a906.identifyJobs;
    }
    if (!_0x26a906.displayAliases.length) {
      delete _0x26a906.displayAliases;
    }
    if (!_0x26a906.userOverrides.length) {
      delete _0x26a906.userOverrides;
    }
    await _0x3189e3.mutateManyMulti({
      puts: _0x1194e3,
      deletes: _0x26a906,
      guards: _0x40edb5
    });
    if (typeof _0x43587a.acceptCommitted === "function") {
      _0x43587a.acceptCommitted(_0x1194e3.displayAliases || [], _0x26a906.displayAliases || []);
    }
    if (typeof _0x42f16b.cbRenameAliasInvalidate === "function") {
      _0x19c253.aliasSnapshot.forEach(function (_0xbbb15) {
        _0x42f16b.cbRenameAliasInvalidate(_0xbbb15.path, _0xbbb15.cloudType, _0xbbb15.sourceKey);
      });
    }
    return {
      ok: true,
      batchId: _0x40772d,
      files: _0x15b079.length,
      aliases: _0x19c253.aliasSnapshot.length
    };
  }
  async function _0x2e8926(_0x5894ac) {
    try {
      var _0x17941e = typeof _0x5894ac === "string" ? _0x5894ac : _0xd1d0a2(_0x5894ac && _0x5894ac.batchId);
      if (!_0x17941e) {
        return {
          ok: false,
          error: "invalid_batch_id"
        };
      }
      await _0x3189e3.open();
      var _0x968ac0 = await _0x3189e3.get("editBatches", _0x17941e);
      if (!_0x968ac0) {
        return {
          ok: false,
          error: "batch_not_found"
        };
      }
      if (_0x968ac0.status === "undone") {
        return {
          ok: true,
          batchId: _0x17941e,
          files: 0,
          alreadyUndone: true
        };
      }
      if (_0x968ac0.status !== "committed" || !Array.isArray(_0x968ac0.snapshot)) {
        return {
          ok: false,
          error: "batch_not_restorable"
        };
      }
      if (_0x968ac0.kind === "directory-alias-rematch-v1") {
        return await _0x56413d(_0x968ac0);
      }
      if (_0x968ac0.kind !== "directory-batch-editor-v2") {
        return {
          ok: false,
          error: "batch_not_restorable"
        };
      }
      if (!Array.isArray(_0x968ac0.committedMediaRevisions)) {
        return {
          ok: false,
          error: "batch_missing_commit_guards"
        };
      }
      if (!Array.isArray(_0x968ac0.contentSnapshot) || !Array.isArray(_0x968ac0.committedContentRevisions) || !Array.isArray(_0x968ac0.committedClassificationRevisions)) {
        return {
          ok: false,
          error: "batch_missing_content_guards"
        };
      }
      if (!_0x42f16b.PolarisAliasStore || typeof _0x42f16b.PolarisAliasStore.ready !== "function") {
        throw new Error("canonical_alias_store_unavailable");
      }
      await _0x42f16b.PolarisAliasStore.ready();
      var _0x1c5242 = {
        mediaFiles: [],
        fileMatches: [],
        userOverrides: [],
        displayAliases: [],
        contents: [],
        classifications: [],
        editBatches: []
      };
      var _0x55c9ec = {
        fileMatches: [],
        userOverrides: [],
        displayAliases: [],
        contents: [],
        classifications: []
      };
      var _0x4e700a = [_0x11e66e("editBatches", _0x17941e, _0x968ac0, ["status", "updatedAt"])];
      var _0x57a51c = Object.create(null);
      _0x968ac0.committedMediaRevisions.forEach(function (_0x26dc4f) {
        if (_0x26dc4f && _0x26dc4f.fileKey) {
          _0x57a51c[_0x26dc4f.fileKey] = _0x26dc4f.fields || {};
        }
      });
      var _0x3276bc = Object.create(null);
      var _0x181857 = Object.create(null);
      (_0x968ac0.committedAliasKeys || []).forEach(function (_0xa7ea0e) {
        _0x3276bc[_0xa7ea0e] = true;
      });
      (_0x968ac0.deletedAliasKeys || []).forEach(function (_0x258849) {
        _0x181857[_0x258849] = true;
      });
      var _0x2f4c25 = _0x968ac0.snapshot.map(function (_0xfa3a52) {
        return _0xfa3a52 && _0xfa3a52.fileKey;
      }).filter(Boolean);
      var _0x390055 = await _0x1be568("mediaFiles", _0x2f4c25);
      var _0x24bc94 = Object.create(null);
      _0x390055.forEach(function (_0x4cc655) {
        if (_0x4cc655 && _0x4cc655.fileKey) {
          _0x24bc94[_0x4cc655.fileKey] = _0x4cc655;
        }
      });
      var _0x289970 = Object.create(null);
      _0x968ac0.committedContentRevisions.forEach(function (_0x5827ac) {
        if (_0x5827ac && _0x5827ac.contentId) {
          _0x289970[_0x5827ac.contentId] = _0x5827ac.fields || {};
        }
      });
      var _0x4e8d43 = Object.create(null);
      _0x968ac0.committedClassificationRevisions.forEach(function (_0x42e629) {
        if (_0x42e629 && _0x42e629.contentId) {
          _0x4e8d43[_0x42e629.contentId] = _0x42e629.fields || {};
        }
      });
      var _0x3d8d4b = _0x968ac0.contentSnapshot.map(function (_0x1756b6) {
        return _0x1756b6 && _0x1756b6.contentId;
      }).filter(Boolean);
      var _0xdadd9 = await _0x1be568("contents", _0x3d8d4b);
      var _0xf84fb8 = await _0x1be568("classifications", _0x3d8d4b);
      _0x968ac0.contentSnapshot.forEach(function (_0x509623, _0x2725d0) {
        var _0x3fdb43 = _0x509623 && _0x509623.contentId;
        var _0x479111 = _0x289970[_0x3fdb43];
        var _0x1cb43b = _0x4e8d43[_0x3fdb43];
        if (!_0x3fdb43 || !_0x479111 || !_0x1cb43b) {
          throw new Error("batch_missing_content_guards");
        }
        var _0x37925e = _0xdadd9[_0x2725d0];
        var _0x2275fb = _0xf84fb8[_0x2725d0];
        if (!_0x30ba6b(_0x37925e, _0x479111) || !_0x30ba6b(_0x2275fb, _0x1cb43b)) {
          throw new Error("batch_content_changed");
        }
        _0x4e700a.push(_0x11e66e("contents", _0x3fdb43, _0x37925e, ["updatedAt", "contentId", "provider", "providerId", "mediaType", "title", "poster", "backdrop"]));
        _0x4e700a.push(_0x11e66e("classifications", _0x3fdb43, _0x2275fb, ["updatedAt", "contentId", "baseType", "mediaType", "lockedByUser"]));
        if (_0x509623.hadContent && _0x509623.content) {
          _0x1c5242.contents.push(Object.assign({}, _0x509623.content));
        } else {
          _0x55c9ec.contents.push(_0x3fdb43);
        }
        if (_0x509623.hadClassification && _0x509623.classification) {
          _0x1c5242.classifications.push(Object.assign({}, _0x509623.classification));
        } else {
          _0x55c9ec.classifications.push(_0x3fdb43);
        }
      });
      _0x968ac0.snapshot.forEach(function (_0x553e42) {
        var _0xe56c1d = _0x57a51c[_0x553e42.fileKey];
        if (!_0xe56c1d) {
          throw new Error("batch_missing_commit_guards");
        }
        var _0x1373c4 = _0x24bc94[_0x553e42.fileKey];
        if (!_0x30ba6b(_0x1373c4, _0xe56c1d)) {
          throw new Error("batch_media_changed");
        }
        _0x4e700a.push(_0x28ac73(_0x1373c4));
        _0x4e700a.push({
          store: "fileMatches",
          key: _0x553e42.fileKey,
          exists: true,
          fields: {
            editBatchId: _0x17941e
          }
        });
        _0x4e700a.push({
          store: "userOverrides",
          key: _0x553e42.fileKey,
          exists: true,
          fields: {
            editBatchId: _0x17941e
          }
        });
        if (_0x553e42.hadMediaFile && _0x553e42.mediaFile) {
          _0x1c5242.mediaFiles.push(Object.assign({}, _0x553e42.mediaFile, {
            mediaRevision: _0xbd52db(_0x1373c4)
          }));
        }
        if (_0x553e42.hadFileMatch && _0x553e42.fileMatch) {
          _0x1c5242.fileMatches.push(Object.assign({}, _0x553e42.fileMatch));
        } else {
          _0x55c9ec.fileMatches.push(_0x553e42.fileKey);
        }
        if (_0x553e42.hadUserOverride && _0x553e42.userOverride) {
          _0x1c5242.userOverrides.push(Object.assign({}, _0x553e42.userOverride));
        } else {
          _0x55c9ec.userOverrides.push(_0x553e42.fileKey);
        }
        if (_0x553e42.aliasKey && _0x3276bc[_0x553e42.aliasKey]) {
          _0x4e700a.push({
            store: "displayAliases",
            key: _0x553e42.aliasKey,
            exists: true,
            fields: {
              editBatchId: _0x17941e
            }
          });
          if (_0x553e42.hadDisplayAlias && _0x553e42.displayAlias) {
            _0x1c5242.displayAliases.push(Object.assign({}, _0x553e42.displayAlias));
          } else {
            _0x55c9ec.displayAliases.push(_0x553e42.aliasKey);
          }
        } else if (_0x553e42.aliasKey && _0x181857[_0x553e42.aliasKey]) {
          _0x4e700a.push({
            store: "displayAliases",
            key: _0x553e42.aliasKey,
            exists: false
          });
          if (_0x553e42.hadDisplayAlias && _0x553e42.displayAlias) {
            _0x1c5242.displayAliases.push(Object.assign({}, _0x553e42.displayAlias));
          }
        }
      });
      _0x1c5242.editBatches.push(Object.assign({}, _0x968ac0, {
        status: "undone",
        undoneAt: _0x4013a5(),
        updatedAt: _0x4013a5()
      }));
      await _0x3189e3.mutateManyMulti({
        puts: _0x1c5242,
        deletes: _0x55c9ec,
        guards: _0x4e700a
      });
      if (_0x42f16b.PolarisAliasStore && typeof _0x42f16b.PolarisAliasStore.acceptCommitted === "function") {
        _0x42f16b.PolarisAliasStore.acceptCommitted(_0x1c5242.displayAliases, _0x55c9ec.displayAliases);
      }
      if (typeof _0x42f16b.cbRenameAliasInvalidate === "function") {
        _0x968ac0.snapshot.forEach(function (_0x88c380) {
          var _0x51229d = _0x88c380.mediaFile || {};
          _0x42f16b.cbRenameAliasInvalidate(_0x51229d.path, _0x51229d.cloudType, _0x51229d.sourceKey || _0x51229d.sourceId);
        });
      }
      return {
        ok: true,
        batchId: _0x17941e,
        files: _0x968ac0.snapshot.length
      };
    } catch (_0x3ce0a6) {
      try {
        console.warn("[PolarisLibraryEditor] undoBatch failed:", _0x3ce0a6 && _0x3ce0a6.message);
      } catch (_0x1f692f) {}
      return {
        ok: false,
        error: _0x3ce0a6 && _0x3ce0a6.message || "unknown"
      };
    }
  }
  async function _0x3e2284(_0x3497ab) {
    var _0x156b3b = _0x3497ab || {};
    var _0x2ed521 = await _0x1abb6c(_0x156b3b);
    if (!_0x2ed521.length) {
      return {
        ok: false,
        error: "file_not_found"
      };
    }
    function _0x4bb75e(_0x14f58b, _0x3ad765, _0x20393d) {
      var _0x28ed1a = {};
      var _0x1b9491 = false;
      var _0x2707ec = _0x156b3b[_0x14f58b];
      if (_0x2707ec && !Array.isArray(_0x2707ec) && typeof _0x2707ec === "object") {
        _0x2ed521.forEach(function (_0x3c3ab6) {
          var _0x126d65 = Object.prototype.hasOwnProperty.call(_0x2707ec, _0x3c3ab6.fileKey);
          var _0xd7d626 = Object.prototype.hasOwnProperty.call(_0x2707ec, _0x3c3ab6.path);
          if (!_0x126d65 && !_0xd7d626) {
            return;
          }
          _0x28ed1a[_0x3c3ab6.fileKey] = _0x2707ec[_0x126d65 ? _0x3c3ab6.fileKey : _0x3c3ab6.path];
          _0x1b9491 = true;
        });
      } else if (Array.isArray(_0x2707ec)) {
        _0x2707ec.forEach(function (_0x18ed97) {
          if (!_0x18ed97 || typeof _0x18ed97 !== "object") {
            return;
          }
          var _0x351bde = _0x2ed521.find(function (_0x1038c5) {
            return _0x18ed97.fileKey && _0x1038c5.fileKey === _0x18ed97.fileKey || _0x18ed97.path && _0x1038c5.path === _0x18ed97.path;
          });
          if (!_0x351bde) {
            return;
          }
          _0x28ed1a[_0x351bde.fileKey] = Object.prototype.hasOwnProperty.call(_0x18ed97, _0x20393d) ? _0x18ed97[_0x20393d] : _0x18ed97.value;
          _0x1b9491 = true;
        });
      }
      if (Object.prototype.hasOwnProperty.call(_0x156b3b, _0x3ad765)) {
        _0x2ed521.forEach(function (_0x238853) {
          _0x28ed1a[_0x238853.fileKey] = _0x156b3b[_0x3ad765];
        });
        _0x1b9491 = true;
      }
      if (_0x1b9491) {
        return _0x28ed1a;
      } else {
        return null;
      }
    }
    var _0x44fa83 = _0x4bb75e("episodeSpecs", "episodeSpec", "episodeSpec");
    var _0x1b4982 = _0x4bb75e("aliases", "alias", "alias");
    var _0x10668c = _0x4bb75e("episodeMetadata", "episodeMetadataItem", "episodeMetadata");
    var _0x249a54 = !!_0x1b4982 || _0x156b3b.applyAlias === true;
    var _0x424dfd = await _0x2a10c5({
      provenance: _0x156b3b.provenance || "manual-identity-service-v2",
      edits: [{
        type: _0x156b3b.type,
        tmdbId: _0x156b3b.tmdbId,
        title: _0x156b3b.canonicalTitle || _0x156b3b.title,
        canonicalTitle: _0x156b3b.canonicalTitle || _0x156b3b.title,
        year: _0x156b3b.year,
        overview: _0x156b3b.overview,
        genres: _0x156b3b.genres,
        rating: _0x156b3b.rating,
        runtime: _0x156b3b.runtime,
        poster: _0x156b3b.poster,
        backdrop: _0x156b3b.backdrop,
        verifyIdentity: _0x156b3b.refreshDetails !== false,
        episodeSpecs: _0x44fa83 || undefined,
        episodeMetadata: _0x10668c || undefined,
        aliases: _0x1b4982 || undefined,
        applyAlias: _0x249a54,
        clearAlias: _0x156b3b.clearAlias !== false,
        fileKeys: _0x2ed521.map(function (_0xc43ccf) {
          return _0xc43ccf.fileKey;
        }),
        provenance: _0x156b3b.provenance || "manual-identity-service-v2"
      }]
    });
    if (_0x424dfd.ok) {
      _0x424dfd.contentId = _0x424dfd.contentIds && _0x424dfd.contentIds[0] || "";
    }
    return _0x424dfd;
  }
  var _0x21549e = {
    _loaded: true,
    queryDirectories: _0x3b91c4,
    applyBatch: _0x2a10c5,
    applyAliasChanges: _0xa7ee56,
    undoBatch: _0x2e8926,
    applyManualMatch: _0x3e2284,
    getBatch: function (_0x36747f) {
      return _0x3189e3.get("editBatches", _0x36747f);
    },
    latestRestorableBatch: async function () {
      var _0x1681f = typeof _0x3189e3.allByIndex === "function" ? await _0x3189e3.allByIndex("editBatches", "updatedAt", 12, "prev") : await _0x3189e3.all("editBatches", 12);
      return (_0x1681f || []).find(function (_0x52a562) {
        return _0x52a562 && (_0x52a562.kind === "directory-batch-editor-v2" || _0x52a562.kind === "directory-alias-rematch-v1") && _0x52a562.status === "committed" && Array.isArray(_0x52a562.committedMediaRevisions);
      }) || null;
    }
  };
  _0x42f16b.PolarisLibraryEditor = _0x21549e;
  _0x2b95ea.editor = _0x21549e;
  _0x2b95ea.directories.queryEditor = _0x3b91c4;
  _0x2b95ea.overrides.applyManualBatch = _0x2a10c5;
  _0x2b95ea.overrides.applyAliasChanges = _0xa7ee56;
  _0x2b95ea.overrides.undoManualBatch = _0x2e8926;
  _0x2b95ea.overrides.applyManualMatch = _0x3e2284;
})(typeof window !== "undefined" ? window : null);