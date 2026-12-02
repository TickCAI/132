/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-episode-binding.js
 * 中文文案: [polaris-episode-binding] cb_polaris 命名空间未就绪
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x32b7ec) {
  'use strict';

  if (typeof _0x32b7ec === "undefined") {
    return;
  }
  var _0x12cd1c = _0x32b7ec.cb_polaris;
  if (!_0x12cd1c || typeof _0x12cd1c.register !== "function") {
    console.warn("[polaris-episode-binding] cb_polaris 命名空间未就绪");
    return;
  }
  if (_0x12cd1c.episodeBinding && _0x12cd1c.episodeBinding._loaded === true) {
    return;
  }
  var _0x18da14 = null;
  function _0x40fb45(_0x426268, _0x174c20) {
    if (!_0x426268 || !_0x174c20 || _0x426268 <= 0 || _0x174c20 <= 0) {
      return {
        ok: true,
        suspicious: false,
        ratio: 1
      };
    }
    var _0x16275d = Math.min(_0x426268, _0x174c20) / Math.max(_0x426268, _0x174c20);
    return {
      ok: _0x16275d >= 0.5,
      suspicious: _0x16275d < 0.3,
      ratio: _0x16275d,
      localCount: _0x426268,
      apiCount: _0x174c20
    };
  }
  function _0x401ffb(_0x2ca765, _0x2efb63) {
    if (!Array.isArray(_0x2ca765) || !_0x2efb63) {
      return;
    }
    for (var _0x54aa0d = 0; _0x54aa0d < _0x2ca765.length; _0x54aa0d++) {
      var _0x5a1006 = _0x2ca765[_0x54aa0d];
      if (!_0x5a1006) {
        continue;
      }
      if (!_0x5a1006._polarisAvailability) {
        _0x5a1006._polarisAvailability = [];
      }
      var _0x5ad272 = false;
      for (var _0x582e6e = 0; _0x582e6e < _0x5a1006._polarisAvailability.length; _0x582e6e++) {
        if (_0x5a1006._polarisAvailability[_0x582e6e] === _0x2efb63) {
          _0x5ad272 = true;
          break;
        }
      }
      if (!_0x5ad272) {
        _0x5a1006._polarisAvailability.push(_0x2efb63);
      }
    }
  }
  function _0x2ca19e() {
    return _0x18da14;
  }
  function _0x2f0bfe(_0x43c75c) {
    _0x18da14 = _0x43c75c || null;
  }
  _0x12cd1c.episodeBinding = _0x12cd1c.episodeBinding || {};
  _0x12cd1c.episodeBinding.checkEpisodeIntegrity = _0x40fb45;
  _0x12cd1c.episodeBinding.markAvailability = _0x401ffb;
  _0x12cd1c.episodeBinding.getLastActiveSourceId = _0x2ca19e;
  _0x12cd1c.episodeBinding.setLastActiveSourceId = _0x2f0bfe;
  _0x12cd1c.episodeBinding._loaded = true;
  _0x12cd1c.register("polaris-episode-binding", async function () {
    var _0x5944da = _0x40fb45(12, 60);
    if (!_0x5944da || _0x5944da.ok !== false || _0x5944da.suspicious !== true) {
      throw new Error("checkEpisodeIntegrity self-test failed");
    }
  });
})(typeof window !== "undefined" ? window : this);