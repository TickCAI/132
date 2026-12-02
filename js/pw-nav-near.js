/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/pw-nav-near.js
 * DOM 锚点: #pwUserbarPill, #pwUserbarAvatar, #nvRcDots
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function initPwNavNear() {
  'use strict';

  var _0x26557b = document.documentElement;
  var _0x2fc402 = document.getElementById("pwUserbarPill");
  var _0x21ec2f = document.getElementById("pwUserbarAvatar");
  var _0x2f46e6 = document.getElementById("nvRcDots");
  if (!_0x2fc402 || !_0x21ec2f) {
    return;
  }
  var _0x22e7fb = false;
  var _0x20575f = null;
  function _0x35dba0() {
    return _0x26557b.classList.contains("rc-c");
  }
  function _0x2db1a8(_0x1b42a7) {
    if (!_0x35dba0()) {
      _0x1b42a7 = false;
    }
    if (_0x1b42a7 === _0x22e7fb) {
      return;
    }
    _0x22e7fb = _0x1b42a7;
    _0x2fc402.classList.toggle("nv-near", _0x1b42a7);
    _0x26557b.classList.toggle("nv-near-on", _0x1b42a7);
  }
  function _0x1d312d(_0x481bb0) {
    var _0x3c83a9 = 0;
    var _0x41c6e8 = 0;
    var _0x37f0b6 = _0x481bb0;
    while (_0x37f0b6) {
      _0x3c83a9 += _0x37f0b6.offsetLeft;
      _0x41c6e8 += _0x37f0b6.offsetTop;
      _0x37f0b6 = _0x37f0b6.offsetParent;
    }
    return {
      l: _0x3c83a9,
      r: _0x3c83a9 + _0x481bb0.offsetWidth,
      b: _0x41c6e8 + _0x481bb0.offsetHeight
    };
  }
  function _0x439217(_0x1eadc4, _0x575454, _0x361331) {
    if (_0x575454 > 140) {
      return false;
    }
    if (!_0x2fc402.offsetWidth || !_0x21ec2f.offsetWidth) {
      return false;
    }
    var _0x1a5dc3 = _0x1d312d(_0x2fc402);
    var _0x513664 = _0x1d312d(_0x21ec2f);
    return _0x1eadc4 >= Math.min(_0x1a5dc3.l, _0x513664.l) - _0x361331 && _0x1eadc4 <= _0x513664.r + 4 && _0x575454 <= Math.max(_0x1a5dc3.b, _0x513664.b) + _0x361331;
  }
  function _0x1f8ef2() {
    var _0x158e2a = document.activeElement;
    try {
      return !!_0x158e2a && !!_0x2fc402.contains(_0x158e2a) && !!_0x158e2a.matches(":focus-visible");
    } catch (_0x22a74e) {
      return false;
    }
  }
  function _0x2fcbdd() {
    _0x2db1a8(_0x1f8ef2() || !!_0x20575f && !!_0x439217(_0x20575f.x, _0x20575f.y, _0x22e7fb ? 22 : 16));
  }
  document.addEventListener("pointermove", function (_0x554116) {
    if (_0x554116.pointerType === "touch") {
      return;
    }
    _0x20575f = {
      x: _0x554116.clientX,
      y: _0x554116.clientY
    };
    if (_0x35dba0()) {
      _0x2fcbdd();
    }
  }, {
    passive: true
  });
  _0x26557b.addEventListener("pointerleave", function (_0x448e23) {
    if (_0x448e23.pointerType === "touch") {
      return;
    }
    _0x20575f = null;
    _0x2fcbdd();
  });
  document.addEventListener("pointerdown", function (_0x1d7d5c) {
    if (_0x1d7d5c.pointerType !== "touch") {
      return;
    }
    _0x20575f = null;
    if (_0x22e7fb && !_0x439217(_0x1d7d5c.clientX, _0x1d7d5c.clientY, 22)) {
      _0x2db1a8(false);
    }
  }, {
    passive: true,
    capture: true
  });
  if (_0x2f46e6) {
    _0x2f46e6.addEventListener("click", function (_0x3a39e6) {
      _0x3a39e6.stopPropagation();
      _0x2db1a8(true);
    });
    _0x2f46e6.addEventListener("focus", function () {
      _0x2db1a8(true);
    });
    _0x2f46e6.addEventListener("blur", function (_0x4ae8d2) {
      if (!_0x2fc402.contains(_0x4ae8d2.relatedTarget)) {
        setTimeout(_0x2fcbdd, 0);
      }
    });
  }
  _0x2fc402.addEventListener("focusin", function () {
    _0x2db1a8(true);
  });
  _0x2fc402.addEventListener("focusout", function (_0xf7da80) {
    if (!_0x2fc402.contains(_0xf7da80.relatedTarget)) {
      setTimeout(_0x2fcbdd, 0);
    }
  });
})();