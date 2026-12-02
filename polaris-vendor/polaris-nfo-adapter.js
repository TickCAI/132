/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-nfo-adapter.js
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x35e094) {
  'use strict';

  if (!_0x35e094) {
    return;
  }
  var _0x58cbc7 = _0x35e094.cb_polaris;
  if (!_0x58cbc7 || typeof _0x58cbc7.register !== "function") {
    return;
  }
  if (_0x58cbc7.sources && _0x58cbc7.sources._nfoLoaded === true) {
    return;
  }
  async function _0x515287(_0x4456e3, _0x4f4bd2, _0x61041b) {
    if (!_0x35e094.PolarisNfo || typeof _0x35e094.PolarisNfo.loadForVideo !== "function") {
      return {
        status: "unsupported",
        error: "nfo_engine_unavailable"
      };
    }
    var _0x520965 = _0x61041b || {};
    var _0x48084e = String(_0x520965.cloudType || _0x35e094.cbCurrentType || "local").toLowerCase();
    var _0x49adf7 = _0x520965.cfg || {};
    if (!_0x520965.cfg && typeof _0x35e094.cbLoadConfig === "function") {
      try {
        var _0x399dd7 = _0x35e094.cbLoadConfig() || {};
        _0x49adf7 = _0x399dd7[_0x48084e] || {};
      } catch (_0x388409) {
        _0x49adf7 = {};
      }
    }
    var _0x428c57 = _0x520965.video || {
      name: _0x4456e3 || "",
      title: _0x4456e3 || "",
      path: _0x4f4bd2 || "",
      sourceKey: _0x520965.sourceKey || "",
      nfoSignature: _0x520965.nfoSignature || ""
    };
    return _0x35e094.PolarisNfo.loadForVideo(_0x428c57, _0x48084e, _0x49adf7, {
      sourceKey: _0x520965.sourceKey || _0x428c57.sourceKey || _0x428c57._tmdbSourceKey || ""
    });
  }
  _0x58cbc7.sources.checkNfoSidecar = _0x515287;
  _0x58cbc7.sources._nfoLoaded = true;
  _0x58cbc7.register("polaris-nfo", async function () {
    if (!_0x35e094.PolarisNfo || typeof _0x35e094.PolarisNfo.loadForVideo !== "function") {
      throw new Error("PolarisNfo engine unavailable");
    }
  });
})(typeof window !== "undefined" ? window : this);