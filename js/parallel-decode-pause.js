/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/parallel-decode-pause.js
 * 中文文案: [项2] document.hidden,已暂停 PrefetchSystem 的两个 observer, [项2] document.visible,已恢复 PrefetchSystem 的两个 observer
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  var _0x401386 = false;
  function _0x3f4304() {
    try {
      return window.PrefetchSystem || null;
    } catch (_0xd03f1) {
      return null;
    }
  }
  function _0x4939ed() {
    try {
      var _0x2a5f70 = _0x3f4304();
      if (!_0x2a5f70) {
        return;
      }
      try {
        if (_0x2a5f70.observer && typeof _0x2a5f70.observer.disconnect === "function") {
          _0x2a5f70.observer.disconnect();
        }
      } catch (_0x33c6d7) {}
      try {
        if (_0x2a5f70.mutationObserver && typeof _0x2a5f70.mutationObserver.disconnect === "function") {
          _0x2a5f70.mutationObserver.disconnect();
        }
      } catch (_0xb51c91) {}
      _0x401386 = true;
      try {
        console.log("[项2] document.hidden,已暂停 PrefetchSystem 的两个 observer");
      } catch (_0x1ed71f) {}
    } catch (_0x3a2071) {}
  }
  function _0x52b357() {
    try {
      if (!_0x401386) {
        return;
      }
      var _0xb7a83f = _0x3f4304();
      if (!_0xb7a83f) {
        _0x401386 = false;
        return;
      }
      try {
        if (typeof _0xb7a83f.setupIntersectionObserver === "function") {
          _0xb7a83f.setupIntersectionObserver();
        }
      } catch (_0x1a6468) {}
      _0x401386 = false;
      try {
        console.log("[项2] document.visible,已恢复 PrefetchSystem 的两个 observer");
      } catch (_0x3686cd) {}
    } catch (_0x86dfd0) {}
  }
  function _0x2a2720() {
    try {
      if (document.hidden) {
        _0x4939ed();
      } else {
        _0x52b357();
      }
    } catch (_0x2d1040) {}
  }
  function _0x293a38() {
    try {
      document.addEventListener("visibilitychange", _0x2a2720);
      try {
        if (document.hidden) {
          _0x4939ed();
        }
      } catch (_0x5cf399) {}
    } catch (_0x32f4ba) {}
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x293a38, {
      once: true
    });
  } else {
    try {
      setTimeout(_0x293a38, 0);
    } catch (_0x2d6646) {
      _0x293a38();
    }
  }
})();