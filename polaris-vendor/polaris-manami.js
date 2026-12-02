/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-manami.js
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x3220e8) {
  'use strict';

  if (typeof _0x3220e8 === "undefined") {
    return;
  }
  var _0x1ec943 = _0x3220e8.cb_polaris;
  if (!_0x1ec943 || typeof _0x1ec943.register !== "function") {
    return;
  }
  if (_0x1ec943.sources && _0x1ec943.sources._manamiLoaded === true) {
    return;
  }
  var _0x1a7fcd = "polaris-cache-ext";
  var _0x7c3c89 = "animeMapSnapshot";
  var _0xff9f38 = "manami-offline";
  var _0x1964bb = "https://raw.githubusercontent.com/manami-project/anime-offline-database/master/anime-offline-database-minified.json";
  var _0x2cc7c4 = 2592000000;
  var _0x3b8508 = null;
  var _0x43a0ac = null;
  var _0x5cc77e = null;
  function _0x28f1f6() {
    var _0x1ea352 = _0x3220e8.PLAYER_CONFIG && _0x3220e8.PLAYER_CONFIG.scraping && _0x3220e8.PLAYER_CONFIG.scraping.manami || {};
    return {
      enabled: _0x1ea352.enabled !== false,
      url: typeof _0x1ea352.url === "string" && _0x1ea352.url.length > 0 ? _0x1ea352.url : _0x1964bb,
      ttlMs: typeof _0x1ea352.ttlMs === "number" && _0x1ea352.ttlMs > 0 ? _0x1ea352.ttlMs : _0x2cc7c4
    };
  }
  function _0x4331c3(_0x346d89) {
    if (typeof _0x346d89 !== "string") {
      return "";
    }
    return _0x346d89.toLowerCase().replace(/[\s\-_:;,.!?'"()（）【】\[\]「」『』·]+/g, "").trim();
  }
  function _0x3b7321(_0x11913a) {
    if (typeof _0x11913a !== "string") {
      return null;
    }
    var _0x21f48a;
    _0x21f48a = _0x11913a.match(/myanimelist\.net\/anime\/(\d+)/);
    if (_0x21f48a) {
      return {
        source: "mal",
        id: parseInt(_0x21f48a[1], 10)
      };
    }
    _0x21f48a = _0x11913a.match(/anidb\.net\/a(?:nime\/)?(\d+)/);
    if (_0x21f48a) {
      return {
        source: "anidb",
        id: parseInt(_0x21f48a[1], 10)
      };
    }
    _0x21f48a = _0x11913a.match(/anilist\.co\/anime\/(\d+)/);
    if (_0x21f48a) {
      return {
        source: "anilist",
        id: parseInt(_0x21f48a[1], 10)
      };
    }
    _0x21f48a = _0x11913a.match(/kitsu\.(?:io|app)\/anime\/(\d+)/);
    if (_0x21f48a) {
      return {
        source: "kitsu",
        id: parseInt(_0x21f48a[1], 10)
      };
    }
    return null;
  }
  function _0x142b89(_0x23b251) {
    if (!Array.isArray(_0x23b251)) {
      _0x3b8508 = null;
      _0x43a0ac = null;
      return false;
    }
    _0x3b8508 = _0x23b251;
    _0x43a0ac = new Map();
    for (var _0x41d5a0 = 0; _0x41d5a0 < _0x23b251.length; _0x41d5a0++) {
      var _0xb26b3f = _0x23b251[_0x41d5a0];
      if (!_0xb26b3f) {
        continue;
      }
      var _0x166205 = _0x4331c3(_0xb26b3f.title);
      if (_0x166205 && !_0x43a0ac.has(_0x166205)) {
        _0x43a0ac.set(_0x166205, _0xb26b3f);
      }
      if (Array.isArray(_0xb26b3f.synonyms)) {
        for (var _0x4d8d32 = 0; _0x4d8d32 < _0xb26b3f.synonyms.length; _0x4d8d32++) {
          var _0x3686e3 = _0x4331c3(_0xb26b3f.synonyms[_0x4d8d32]);
          if (_0x3686e3 && !_0x43a0ac.has(_0x3686e3)) {
            _0x43a0ac.set(_0x3686e3, _0xb26b3f);
          }
        }
      }
    }
    return true;
  }
  var _0xd7d006 = 0;
  var _0x4b8a39 = 21600000;
  async function _0x5d838b() {
    if (_0x3b8508 && _0x43a0ac) {
      return true;
    }
    if (_0xd7d006 && Date.now() - _0xd7d006 < _0x4b8a39) {
      return false;
    }
    if (_0x5cc77e) {
      return _0x5cc77e;
    }
    _0x5cc77e = async function () {
      try {
        var _0xdf493f = _0x28f1f6();
        if (!_0xdf493f.enabled) {
          return false;
        }
        try {
          var _0x288deb = await _0x1ec943.idb.get(_0x1a7fcd, _0x7c3c89, _0xff9f38);
          if (_0x288deb && Array.isArray(_0x288deb.snapshot) && _0x288deb.snapshot.length > 0) {
            if (typeof _0x288deb.expireAt !== "number" || _0x288deb.expireAt >= Date.now()) {
              if (_0x142b89(_0x288deb.snapshot)) {
                console.log("[polaris-manami] loaded from IDB:", _0x288deb.snapshot.length);
                return true;
              }
            }
          }
        } catch (_0x1192e2) {}
        var _0x3a108c;
        try {
          _0x3a108c = await fetch(_0xdf493f.url, {
            cache: "no-cache"
          });
        } catch (_0x81121b) {
          return false;
        }
        if (!_0x3a108c || !_0x3a108c.ok) {
          return false;
        }
        var _0x21b1c0;
        try {
          _0x21b1c0 = await _0x3a108c.json();
        } catch (_0x38bad1) {
          return false;
        }
        var _0x412226 = Array.isArray(_0x21b1c0) ? _0x21b1c0 : _0x21b1c0 && Array.isArray(_0x21b1c0.data) ? _0x21b1c0.data : null;
        if (!_0x412226 || _0x412226.length === 0) {
          return false;
        }
        try {
          await _0x1ec943.idb.put(_0x1a7fcd, _0x7c3c89, {
            source: _0xff9f38,
            snapshot: _0x412226
          }, {
            ttlMs: _0xdf493f.ttlMs
          });
        } catch (_0x59a209) {}
        if (!_0x142b89(_0x412226)) {
          return false;
        }
        console.log("[polaris-manami] fetched:", _0x412226.length);
        return true;
      } finally {
        _0x5cc77e = null;
      }
    }().then(function (_0x362ae3) {
      if (_0x362ae3) {
        _0xd7d006 = 0;
      } else {
        _0xd7d006 = Date.now();
      }
      return _0x362ae3;
    }, function (_0xd66025) {
      _0xd7d006 = Date.now();
      throw _0xd66025;
    });
    return _0x5cc77e;
  }
  async function _0x26a354(_0x3da90e) {
    try {
      if (typeof _0x3da90e !== "string" || _0x3da90e.length === 0) {
        return null;
      }
      if (!_0x28f1f6().enabled) {
        return null;
      }
      var _0x3c333b = await _0x5d838b();
      if (!_0x3c333b || !_0x43a0ac) {
        return null;
      }
      var _0x30d563 = _0x4331c3(_0x3da90e);
      var _0xd4e862 = _0x43a0ac.get(_0x30d563);
      if (!_0xd4e862) {
        return null;
      }
      var _0x2c481e = {};
      if (Array.isArray(_0xd4e862.sources)) {
        for (var _0x6929ca = 0; _0x6929ca < _0xd4e862.sources.length; _0x6929ca++) {
          var _0x5b592c = _0x3b7321(_0xd4e862.sources[_0x6929ca]);
          if (_0x5b592c) {
            _0x2c481e[_0x5b592c.source + "_id"] = _0x5b592c.id;
          }
        }
      }
      return {
        title: _0xd4e862.title,
        synonyms: _0xd4e862.synonyms || [],
        type: _0xd4e862.type || "",
        episodes: _0xd4e862.episodes || 0,
        status: _0xd4e862.status || "",
        ids: _0x2c481e
      };
    } catch (_0x13cbed) {
      return null;
    }
  }
  _0x1ec943.sources.lookupManami = _0x26a354;
  _0x1ec943.sources.ensureManamiLoaded = _0x5d838b;
  _0x1ec943.sources._manamiLoaded = true;
  _0x1ec943.register("polaris-manami", async function () {
    if (typeof _0x1ec943.sources.lookupManami !== "function") {
      throw new Error("lookupManami missing");
    }
  });
})(typeof window !== "undefined" ? window : this);