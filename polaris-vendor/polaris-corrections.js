/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-corrections.js
 * 中文文案: [polaris-corrections] cb_polaris 命名空间未就绪, [polaris-corrections] getCorrection 异常:, [polaris-corrections] putCorrection 异常:, [polaris-corrections] removeCorrection 异常:, [polaris-corrections] listRecentCorrections 异常:, [polaris-corrections] crypto.subtle.digest 不可用 — 将退化到简化 hash
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x32bf12) {
  'use strict';

  if (typeof _0x32bf12 === "undefined") {
    return;
  }
  var _0x300b44 = _0x32bf12.cb_polaris;
  if (!_0x300b44 || typeof _0x300b44.register !== "function") {
    console.warn("[polaris-corrections] cb_polaris 命名空间未就绪");
    return;
  }
  if (_0x300b44.sources && _0x300b44.sources._correctionsLoaded === true) {
    return;
  }
  var _0x2cd2ff = "polaris-scraping";
  var _0x258ddb = "userCorrections";
  function _0x4edd77() {
    var _0x543250 = _0x32bf12.PLAYER_CONFIG && _0x32bf12.PLAYER_CONFIG.scraping && _0x32bf12.PLAYER_CONFIG.scraping.userCorrections || {};
    return {
      enabled: _0x543250.enabled === true
    };
  }
  function _0x48a313(_0xf7edf6) {
    if (!_0xf7edf6) {
      return "";
    }
    var _0x33a3f6 = new Uint8Array(_0xf7edf6);
    var _0x44a018 = "";
    for (var _0xfcfde5 = 0; _0xfcfde5 < _0x33a3f6.length; _0xfcfde5++) {
      var _0x2d667e = _0x33a3f6[_0xfcfde5].toString(16);
      if (_0x2d667e.length === 1) {
        _0x2d667e = "0" + _0x2d667e;
      }
      _0x44a018 += _0x2d667e;
    }
    return _0x44a018;
  }
  async function _0x27732c(_0x2a4b54) {
    try {
      if (!_0x2a4b54 || typeof _0x2a4b54 !== "object") {
        return null;
      }
      var _0x5ade3f = typeof _0x2a4b54.filename === "string" ? _0x2a4b54.filename : "";
      var _0x313991 = typeof _0x2a4b54.filesize === "number" && isFinite(_0x2a4b54.filesize) ? _0x2a4b54.filesize : 0;
      var _0x34f641 = typeof _0x2a4b54.path === "string" ? _0x2a4b54.path : "";
      if (_0x5ade3f.length === 0) {
        return null;
      }
      var _0xb7b144 = _0x5ade3f + "" + _0x313991 + "" + _0x34f641;
      if (typeof crypto !== "undefined" && crypto.subtle && typeof crypto.subtle.digest === "function") {
        var _0x246e51 = new TextEncoder();
        var _0x3871d8 = _0x246e51.encode(_0xb7b144);
        var _0xb8362b = await crypto.subtle.digest("SHA-256", _0x3871d8);
        return _0x48a313(_0xb8362b);
      }
      var _0xf03531 = 0;
      for (var _0x182419 = 0; _0x182419 < _0xb7b144.length; _0x182419++) {
        _0xf03531 = (_0xf03531 << 5) - _0xf03531 + _0xb7b144.charCodeAt(_0x182419);
        _0xf03531 |= 0;
      }
      return "fb" + Math.abs(_0xf03531).toString(16).padStart(8, "0");
    } catch (_0x3074ff) {
      console.warn("[polaris-corrections] computeFileHash 异常:", _0x3074ff && _0x3074ff.message || _0x3074ff);
      return null;
    }
  }
  async function _0x394073(_0x49294a) {
    try {
      if (typeof _0x49294a !== "string" || _0x49294a.length === 0) {
        return null;
      }
      if (!_0x300b44.idb || typeof _0x300b44.idb.get !== "function") {
        return null;
      }
      var _0x91439c = await _0x300b44.idb.get(_0x2cd2ff, _0x258ddb, _0x49294a);
      if (!_0x91439c) {
        return null;
      }
      if (typeof _0x91439c.fileHash !== "string" || _0x91439c.fileHash !== _0x49294a) {
        return null;
      }
      return _0x91439c;
    } catch (_0x4e777b) {
      console.warn("[polaris-corrections] getCorrection 异常:", _0x4e777b && _0x4e777b.message || _0x4e777b);
      return null;
    }
  }
  async function _0xc9828c(_0x3a439d) {
    try {
      if (!_0x4edd77().enabled) {
        return false;
      }
      if (!_0x3a439d || typeof _0x3a439d !== "object") {
        return false;
      }
      if (typeof _0x3a439d.fileHash !== "string" || _0x3a439d.fileHash.length === 0) {
        return false;
      }
      if (_0x3a439d.tmdbId == null) {
        return false;
      }
      if (_0x3a439d.type !== "movie" && _0x3a439d.type !== "tv") {
        return false;
      }
      if (!_0x300b44.idb || typeof _0x300b44.idb.put !== "function") {
        return false;
      }
      var _0x59c9a1 = {
        fileHash: _0x3a439d.fileHash,
        tmdbId: _0x3a439d.tmdbId,
        type: _0x3a439d.type,
        title: typeof _0x3a439d.title === "string" ? _0x3a439d.title : "",
        year: typeof _0x3a439d.year === "string" ? _0x3a439d.year : "",
        ts: Date.now(),
        filename: typeof _0x3a439d.filename === "string" ? _0x3a439d.filename : "",
        filesize: typeof _0x3a439d.filesize === "number" ? _0x3a439d.filesize : 0,
        path: typeof _0x3a439d.path === "string" ? _0x3a439d.path : "",
        _source: typeof _0x3a439d._source === "string" ? _0x3a439d._source : "manual"
      };
      await _0x300b44.idb.put(_0x2cd2ff, _0x258ddb, _0x59c9a1);
      return true;
    } catch (_0x24a44a) {
      console.warn("[polaris-corrections] putCorrection 异常:", _0x24a44a && _0x24a44a.message || _0x24a44a);
      return false;
    }
  }
  async function _0xa04416(_0x4ca7cf) {
    try {
      if (typeof _0x4ca7cf !== "string" || _0x4ca7cf.length === 0) {
        return false;
      }
      if (!_0x300b44.idb || typeof _0x300b44.idb.delete !== "function") {
        return false;
      }
      await _0x300b44.idb.delete(_0x2cd2ff, _0x258ddb, _0x4ca7cf);
      return true;
    } catch (_0x18f9d9) {
      console.warn("[polaris-corrections] removeCorrection 异常:", _0x18f9d9 && _0x18f9d9.message || _0x18f9d9);
      return false;
    }
  }
  async function _0x438ac6(_0x489b59) {
    try {
      var _0x5e86e8 = typeof _0x489b59 === "number" && _0x489b59 > 0 ? Math.min(_0x489b59, 1000) : 50;
      if (!_0x300b44.idb || typeof _0x300b44.idb.list !== "function") {
        return [];
      }
      var _0x35a722 = await _0x300b44.idb.list(_0x2cd2ff, _0x258ddb, {
        index: "ts",
        direction: "prev",
        limit: _0x5e86e8
      });
      if (Array.isArray(_0x35a722)) {
        return _0x35a722;
      }
      return [];
    } catch (_0x20e2f7) {
      console.warn("[polaris-corrections] listRecentCorrections 异常:", _0x20e2f7 && _0x20e2f7.message || _0x20e2f7);
      return [];
    }
  }
  _0x300b44.sources.computeFileHash = _0x27732c;
  _0x300b44.sources.getCorrection = _0x394073;
  _0x300b44.sources.putCorrection = _0xc9828c;
  _0x300b44.sources.removeCorrection = _0xa04416;
  _0x300b44.sources.listRecentCorrections = _0x438ac6;
  _0x300b44.sources._correctionsLoaded = true;
  _0x300b44.register("polaris-corrections", async function () {
    if (typeof crypto === "undefined" || !crypto.subtle || typeof crypto.subtle.digest !== "function") {
      console.warn("[polaris-corrections] crypto.subtle.digest 不可用 — 将退化到简化 hash(精度降低但可工作)");
    }
  });
})(typeof window !== "undefined" ? window : this);