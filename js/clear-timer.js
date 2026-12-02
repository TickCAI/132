/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/clear-timer.js
 * 全局导出: libCategoryCache
 * DOM 锚点: #posterWallContainer, #libCardGrid
 * 中文文案: [B-6] ✓ 海报墙重开,已从内存恢复卡片 DOM
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  var _0x1f1e96 = 10000;
  var _0x5096e1 = null;
  var _0x19e7ce = false;
  var _0x383f4b = null;
  var _0x538d40 = null;
  function _0x40d998() {
    try {
      return document.getElementById("posterWallContainer");
    } catch (_0x38f98d) {
      return null;
    }
  }
  function _0x4935ef() {
    try {
      return document.getElementById("libCardGrid");
    } catch (_0x499b8a) {
      return null;
    }
  }
  function _0x472089() {
    try {
      var _0x5620e9 = _0x4935ef();
      if (!_0x5620e9) {
        return;
      }
      var _0x5b8afa = _0x5620e9.innerHTML;
      if (!_0x5b8afa || _0x5b8afa.length === 0) {
        return;
      }
      if (_0x5b8afa.indexOf("lib-atv-card") === -1) {
        return;
      }
      _0x383f4b = _0x5620e9.dataset ? _0x5620e9.dataset.cacheKey : null;
      _0x538d40 = _0x5b8afa;
      try {
        if (_0x383f4b && typeof window.libCategoryCache === "object" && window.libCategoryCache && window.libCategoryCache[_0x383f4b]) {
          window.libCategoryCache[_0x383f4b].html = _0x538d40;
          window.libCategoryCache[_0x383f4b].timestamp = Date.now();
        }
      } catch (_0x536a44) {}
      if (!window.PolarisSolid || !window.PolarisSolid.routeLibGridHtml || !window.PolarisSolid.routeLibGridHtml(_0x5620e9, "", "set")) {
        _0x5620e9.innerHTML = "";
      }
      _0x19e7ce = true;
      try {
        console.log("[B-6] ✓ 海报墙离开超 10s,已清空卡片 DOM 释放 GPU 纹理");
      } catch (_0x311f1a) {}
    } catch (_0x2ad21f) {}
  }
  function _0x464ff6() {
    try {
      if (!_0x19e7ce) {
        return;
      }
      var _0x598182 = _0x4935ef();
      if (!_0x598182) {
        _0x19e7ce = false;
        _0x538d40 = null;
        _0x383f4b = null;
        return;
      }
      var _0x369945 = _0x598182.dataset ? _0x598182.dataset.cacheKey : null;
      if (_0x538d40 && !_0x598182.innerHTML && (_0x369945 == null || _0x369945 === _0x383f4b)) {
        if (!window.PolarisSolid || !window.PolarisSolid.routeLibGridHtml || !window.PolarisSolid.routeLibGridHtml(_0x598182, _0x538d40, "set")) {
          _0x598182.innerHTML = _0x538d40;
        }
        try {
          console.log("[B-6] ✓ 海报墙重开,已从内存恢复卡片 DOM");
        } catch (_0x123f53) {}
      }
      _0x19e7ce = false;
      _0x538d40 = null;
      _0x383f4b = null;
    } catch (_0x2fad8a) {}
  }
  function _0x58515a() {
    try {
      var _0x20361e = _0x40d998();
      if (!_0x20361e) {
        return;
      }
      var _0x5225d9 = _0x20361e.classList.contains("active");
      if (_0x5225d9) {
        if (_0x5096e1) {
          try {
            clearTimeout(_0x5096e1);
          } catch (_0xbe201b) {}
          _0x5096e1 = null;
        }
        if (_0x19e7ce) {
          _0x464ff6();
        }
      } else {
        if (_0x5096e1) {
          try {
            clearTimeout(_0x5096e1);
          } catch (_0x122382) {}
        }
        _0x5096e1 = setTimeout(_0x472089, _0x1f1e96);
      }
    } catch (_0x1acb23) {}
  }
  function _0x53a595() {
    try {
      var _0x15ce06 = _0x40d998();
      if (!_0x15ce06) {
        return;
      }
      _0x58515a();
      var _0x2c6bda = new MutationObserver(_0x58515a);
      _0x2c6bda.observe(_0x15ce06, {
        attributes: true,
        attributeFilter: ["class"]
      });
      document.addEventListener("visibilitychange", function () {
        try {
          if (document.hidden && _0x15ce06 && !_0x15ce06.classList.contains("active")) {
            if (_0x5096e1) {
              try {
                clearTimeout(_0x5096e1);
              } catch (_0x594630) {}
              _0x5096e1 = null;
            }
            _0x472089();
          }
        } catch (_0x17d8d6) {}
      });
    } catch (_0x581fd9) {}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x53a595, {
      once: true
    });
  } else {
    try {
      setTimeout(_0x53a595, 0);
    } catch (_0x56e952) {
      _0x53a595();
    }
  }
})();