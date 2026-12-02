/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-anime-map.js
 * IPC 命令: read_bundled_anime_map
 * 中文文案: [polaris-anime-map] cb_polaris 命名空间未就绪, [polaris-anime-map] 从 IDB 缓存加载, 条 anime 映射, [polaris-anime-map] 主源失败, 尝试 jsDelivr 镜像, [polaris-anime-map] 网络全失败, 使用本地内置兜底:, [polaris-anime-map] Fribb 全部来源(主/镜像/本地)均失败, [polaris-anime-map] Fribb 加载完成,共, [polaris-anime-map] lookupByMalId 异常:, [polaris-anime-map] lookupByAniDbId 异常:, [polaris-anime-map] lookupByImdbId 异常:, [polaris-anime-map] lookupByAnyId 异常:, animeMap.fribbUrl 必须是 http(s) URL
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x19c61e) {
  'use strict';

  if (typeof _0x19c61e === "undefined") {
    return;
  }
  var _0x5c8b86 = _0x19c61e.cb_polaris;
  if (!_0x5c8b86 || typeof _0x5c8b86.register !== "function") {
    console.warn("[polaris-anime-map] cb_polaris 命名空间未就绪");
    return;
  }
  if (_0x5c8b86.sources && _0x5c8b86.sources._animeMapLoaded === true) {
    return;
  }
  var _0x418d9f = "polaris-cache-ext";
  var _0x77127a = "animeMapSnapshot";
  var _0x3de57a = "fribb-mini";
  var _0x41a977 = 2592000000;
  var _0x8e8320 = "https://raw.githubusercontent.com/Fribb/anime-lists/master/anime-list-mini.json";
  var _0x5b1580 = null;
  var _0x1ee8a1 = null;
  var _0x14af9a = null;
  var _0x2e6cde = null;
  var _0x4bb876 = null;
  var _0x2109bd = null;
  function _0x92eb1f() {
    var _0x21ee33 = _0x19c61e.PLAYER_CONFIG && _0x19c61e.PLAYER_CONFIG.scraping && _0x19c61e.PLAYER_CONFIG.scraping.animeMap || {};
    return {
      enabled: _0x21ee33.enabled === true,
      fribbUrl: typeof _0x21ee33.fribbUrl === "string" && _0x21ee33.fribbUrl.length > 0 ? _0x21ee33.fribbUrl : _0x8e8320,
      fribbFallbackUrl: typeof _0x21ee33.fribbFallbackUrl === "string" && _0x21ee33.fribbFallbackUrl.length > 0 ? _0x21ee33.fribbFallbackUrl : "https://cdn.jsdelivr.net/gh/Fribb/anime-lists@master/anime-list-mini.json",
      cacheTtlMs: typeof _0x21ee33.cacheTtlMs === "number" && _0x21ee33.cacheTtlMs > 0 ? _0x21ee33.cacheTtlMs : _0x41a977
    };
  }
  function _0x3ae1db(_0x13e2a8) {
    if (typeof _0x13e2a8 !== "string") {
      return null;
    }
    var _0x4533ef = _0x13e2a8.toLowerCase().match(/tt0*(\d{1,9})/);
    if (!_0x4533ef) {
      return null;
    }
    return "tt" + _0x4533ef[1];
  }
  function _0x2386df(_0xc746ae) {
    if (!Array.isArray(_0xc746ae)) {
      _0x5b1580 = null;
      _0x1ee8a1 = null;
      _0x14af9a = null;
      _0x2e6cde = null;
      _0x4bb876 = null;
      return false;
    }
    _0x5b1580 = _0xc746ae;
    _0x1ee8a1 = new Map();
    _0x14af9a = new Map();
    _0x2e6cde = new Map();
    _0x4bb876 = new Map();
    for (var _0x2da640 = 0; _0x2da640 < _0xc746ae.length; _0x2da640++) {
      var _0x1af1c0 = _0xc746ae[_0x2da640];
      if (!_0x1af1c0 || typeof _0x1af1c0 !== "object") {
        continue;
      }
      if (_0x1af1c0.mal_id != null) {
        var _0x35ab91 = parseInt(_0x1af1c0.mal_id, 10);
        if (isFinite(_0x35ab91)) {
          _0x1ee8a1.set(_0x35ab91, _0x1af1c0);
        }
      }
      if (_0x1af1c0.anidb_id != null) {
        var _0x1d48c0 = parseInt(_0x1af1c0.anidb_id, 10);
        if (isFinite(_0x1d48c0)) {
          _0x14af9a.set(_0x1d48c0, _0x1af1c0);
        }
      }
      if (_0x1af1c0.anilist_id != null) {
        var _0x2bf0d2 = parseInt(_0x1af1c0.anilist_id, 10);
        if (isFinite(_0x2bf0d2)) {
          _0x2e6cde.set(_0x2bf0d2, _0x1af1c0);
        }
      }
      if (typeof _0x1af1c0.imdb_id === "string" && _0x1af1c0.imdb_id.length > 0) {
        var _0x36f780 = _0x3ae1db(_0x1af1c0.imdb_id);
        if (_0x36f780) {
          _0x4bb876.set(_0x36f780, _0x1af1c0);
        }
      }
    }
    return true;
  }
  async function _0x4806e4() {
    if (_0x5b1580 && _0x1ee8a1) {
      return true;
    }
    if (_0x2109bd) {
      return _0x2109bd;
    }
    _0x2109bd = async function () {
      try {
        var _0x84fe34 = _0x92eb1f();
        if (!_0x84fe34.enabled) {
          return false;
        }
        try {
          var _0x3e92f8 = await _0x5c8b86.idb.get(_0x418d9f, _0x77127a, _0x3de57a);
          if (_0x3e92f8 && Array.isArray(_0x3e92f8.snapshot) && _0x3e92f8.snapshot.length > 0) {
            var _0x1fe543 = typeof _0x3e92f8.expireAt !== "number" || _0x3e92f8.expireAt >= Date.now();
            if (_0x1fe543) {
              if (_0x2386df(_0x3e92f8.snapshot)) {
                console.log("[polaris-anime-map] 从 IDB 缓存加载", _0x3e92f8.snapshot.length, "条 anime 映射");
                return true;
              }
            }
          }
        } catch (_0x3f4b2c) {}
        var _0x143507 = null;
        async function _0x4fbf88(_0x27186e) {
          if (typeof _0x27186e !== "string" || !_0x27186e) {
            return null;
          }
          try {
            var _0x4ebeae = null;
            try {
              _0x4ebeae = await fetch(_0x27186e, {
                cache: "no-cache"
              });
            } catch (_0x3ada41) {
              return null;
            }
            if (!_0x4ebeae || !_0x4ebeae.ok) {
              return null;
            }
            var _0x137fb8 = await _0x4ebeae.json();
            if (Array.isArray(_0x137fb8) && _0x137fb8.length > 0) {
              return _0x137fb8;
            } else {
              return null;
            }
          } catch (_0x5c33f9) {
            return null;
          }
        }
        _0x143507 = await _0x4fbf88(_0x84fe34.fribbUrl);
        if (!_0x143507 && _0x84fe34.fribbFallbackUrl && _0x84fe34.fribbFallbackUrl !== _0x84fe34.fribbUrl) {
          console.warn("[polaris-anime-map] 主源失败, 尝试 jsDelivr 镜像");
          _0x143507 = await _0x4fbf88(_0x84fe34.fribbFallbackUrl);
        }
        if (!_0x143507) {
          try {
            if (typeof _0x19c61e !== "undefined" && _0x19c61e.__TAURI__ && _0x19c61e.__TAURI__.core && typeof _0x19c61e.__TAURI__.core.invoke === "function") {
              var _0x588e3d = await _0x19c61e.__TAURI__.core.invoke("read_bundled_anime_map");
              if (Array.isArray(_0x588e3d) && _0x588e3d.length > 0) {
                console.log("[polaris-anime-map] 网络全失败, 使用本地内置兜底:", _0x588e3d.length, "条");
                _0x143507 = _0x588e3d;
              }
            }
          } catch (_0x14b902) {}
        }
        if (!Array.isArray(_0x143507) || _0x143507.length === 0) {
          console.warn("[polaris-anime-map] Fribb 全部来源(主/镜像/本地)均失败");
          return false;
        }
        try {
          await _0x5c8b86.idb.put(_0x418d9f, _0x77127a, {
            source: _0x3de57a,
            snapshot: _0x143507
          }, {
            ttlMs: _0x84fe34.cacheTtlMs
          });
        } catch (_0x59b491) {}
        if (!_0x2386df(_0x143507)) {
          return false;
        }
        console.log("[polaris-anime-map] Fribb 加载完成,共", _0x143507.length, "条");
        return true;
      } finally {
        _0x2109bd = null;
      }
    }();
    return _0x2109bd;
  }
  async function _0x5c0e81(_0x4edf13) {
    try {
      var _0x559207 = parseInt(_0x4edf13, 10);
      if (!isFinite(_0x559207)) {
        return null;
      }
      if (!_0x92eb1f().enabled) {
        return null;
      }
      var _0x53671e = await _0x4806e4();
      if (!_0x53671e || !_0x1ee8a1) {
        return null;
      }
      return _0x1ee8a1.get(_0x559207) || null;
    } catch (_0x18485d) {
      console.warn("[polaris-anime-map] lookupByMalId 异常:", _0x18485d && _0x18485d.message || _0x18485d);
      return null;
    }
  }
  async function _0x5f0f03(_0x1af2c6) {
    try {
      var _0x14bc8a = parseInt(_0x1af2c6, 10);
      if (!isFinite(_0x14bc8a)) {
        return null;
      }
      if (!_0x92eb1f().enabled) {
        return null;
      }
      var _0x2d8067 = await _0x4806e4();
      if (!_0x2d8067 || !_0x14af9a) {
        return null;
      }
      return _0x14af9a.get(_0x14bc8a) || null;
    } catch (_0x5db479) {
      console.warn("[polaris-anime-map] lookupByAniDbId 异常:", _0x5db479 && _0x5db479.message || _0x5db479);
      return null;
    }
  }
  async function _0x28ad4e(_0x4276ca) {
    try {
      var _0x35ebbb = _0x3ae1db(_0x4276ca);
      if (!_0x35ebbb) {
        return null;
      }
      if (!_0x92eb1f().enabled) {
        return null;
      }
      var _0x2f37ee = await _0x4806e4();
      if (!_0x2f37ee || !_0x4bb876) {
        return null;
      }
      return _0x4bb876.get(_0x35ebbb) || null;
    } catch (_0x60dcf3) {
      console.warn("[polaris-anime-map] lookupByImdbId 异常:", _0x60dcf3 && _0x60dcf3.message || _0x60dcf3);
      return null;
    }
  }
  async function _0x2cc854(_0x14bfc0) {
    try {
      if (!_0x14bfc0 || typeof _0x14bfc0 !== "object") {
        return null;
      }
      if (!_0x92eb1f().enabled) {
        return null;
      }
      var _0x1584ed = await _0x4806e4();
      if (!_0x1584ed) {
        return null;
      }
      if (_0x14bfc0.imdb_id) {
        var _0x332f33 = _0x3ae1db(_0x14bfc0.imdb_id);
        if (_0x332f33 && _0x4bb876 && _0x4bb876.has(_0x332f33)) {
          return _0x4bb876.get(_0x332f33);
        }
      }
      if (_0x14bfc0.mal_id != null) {
        var _0x239640 = parseInt(_0x14bfc0.mal_id, 10);
        if (isFinite(_0x239640) && _0x1ee8a1 && _0x1ee8a1.has(_0x239640)) {
          return _0x1ee8a1.get(_0x239640);
        }
      }
      if (_0x14bfc0.anidb_id != null) {
        var _0x289c57 = parseInt(_0x14bfc0.anidb_id, 10);
        if (isFinite(_0x289c57) && _0x14af9a && _0x14af9a.has(_0x289c57)) {
          return _0x14af9a.get(_0x289c57);
        }
      }
      if (_0x14bfc0.anilist_id != null) {
        var _0x42f6bc = parseInt(_0x14bfc0.anilist_id, 10);
        if (isFinite(_0x42f6bc) && _0x2e6cde && _0x2e6cde.has(_0x42f6bc)) {
          return _0x2e6cde.get(_0x42f6bc);
        }
      }
      return null;
    } catch (_0x276151) {
      console.warn("[polaris-anime-map] lookupByAnyId 异常:", _0x276151 && _0x276151.message || _0x276151);
      return null;
    }
  }
  function _0x540812() {
    return {
      loaded: _0x5b1580 != null,
      rows: _0x5b1580 ? _0x5b1580.length : 0,
      byMal: _0x1ee8a1 ? _0x1ee8a1.size : 0,
      byAniDb: _0x14af9a ? _0x14af9a.size : 0,
      byAnilist: _0x2e6cde ? _0x2e6cde.size : 0,
      byImdb: _0x4bb876 ? _0x4bb876.size : 0
    };
  }
  _0x5c8b86.sources.lookupAnimeByMalId = _0x5c0e81;
  _0x5c8b86.sources.lookupAnimeByAniDbId = _0x5f0f03;
  _0x5c8b86.sources.lookupAnimeByImdbId = _0x28ad4e;
  _0x5c8b86.sources.lookupAnimeByAnyId = _0x2cc854;
  _0x5c8b86.sources.ensureAnimeMapLoaded = _0x4806e4;
  _0x5c8b86.sources.normalizeImdbId = _0x3ae1db;
  _0x5c8b86.sources._animeMapStats = _0x540812;
  _0x5c8b86.sources._animeMapLoaded = true;
  _0x5c8b86.register("polaris-anime-map", async function () {
    var _0x562b65 = _0x92eb1f();
    if (typeof _0x562b65.fribbUrl !== "string" || _0x562b65.fribbUrl.indexOf("http") !== 0) {
      throw new Error("animeMap.fribbUrl 必须是 http(s) URL");
    }
    if (typeof _0x562b65.cacheTtlMs !== "number" || _0x562b65.cacheTtlMs < 1000) {
      throw new Error("animeMap.cacheTtlMs 必须 >= 1000(毫秒)");
    }
  });
})(typeof window !== "undefined" ? window : this);