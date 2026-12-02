/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/inline-block-19.js
 * 全局导出: __LcbPagerApply
 * 中文文案: 上一页, 下一页
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  function _0x23d8fd() {
    var _0xc0be68 = document.body.classList.contains("lib-portrait-mode");
    var _0x19170 = _0xc0be68 ? "--lcb-cols-port" : "--lcb-cols-land";
    var _0x1af356 = _0xc0be68 ? 5 : 4;
    var _0x42ddd1 = 0;
    try {
      _0x42ddd1 = parseInt(getComputedStyle(document.body).getPropertyValue(_0x19170), 10);
    } catch (_0x4902fe) {}
    if (_0x42ddd1 && _0x42ddd1 > 0) {
      return _0x42ddd1;
    } else {
      return _0x1af356;
    }
  }
  var _0x41e685 = 180;
  var _0x4c48bc = null;
  function _0x14049a(_0x157280) {
    if (!_0x157280 || !_0x157280.children || !_0x157280.style) {
      return;
    }
    var _0x6add80 = null;
    for (var _0x287ce1 = 0; _0x287ce1 < _0x157280.children.length; _0x287ce1++) {
      var _0x3c75fc = _0x157280.children[_0x287ce1];
      if (_0x3c75fc.classList && _0x3c75fc.classList.contains("lcb-card") && !_0x3c75fc.classList.contains("lcb-page-hidden")) {
        _0x6add80 = _0x3c75fc;
        break;
      }
    }
    var _0x1f1c8a = _0x6add80 && _0x6add80.querySelector ? _0x6add80.querySelector(".lcb-card-bg") : null;
    if (!_0x1f1c8a || _0x1f1c8a.offsetHeight <= 0) {
      _0x157280.style.removeProperty("--lcb-page-nav-center-y");
      return;
    }
    var _0x3a1f39 = _0x6add80.offsetTop + _0x1f1c8a.offsetTop + _0x1f1c8a.offsetHeight / 2;
    if (!Number.isFinite(_0x3a1f39) || _0x3a1f39 <= 0) {
      _0x157280.style.removeProperty("--lcb-page-nav-center-y");
      return;
    }
    _0x157280.style.setProperty("--lcb-page-nav-center-y", _0x3a1f39.toFixed(3) + "px");
  }
  function _0x2bfd26(_0xf8355e) {
    if (!_0xf8355e || typeof ResizeObserver !== "function") {
      return;
    }
    if (!_0x4c48bc) {
      _0x4c48bc = new ResizeObserver(function (_0x404ff9) {
        for (var _0x3a0ace = 0; _0x3a0ace < _0x404ff9.length; _0x3a0ace++) {
          _0x14049a(_0x404ff9[_0x3a0ace].target);
        }
      });
    }
    if (_0xf8355e.getAttribute("data-lcb-pager-observed") === "1") {
      return;
    }
    _0x4c48bc.observe(_0xf8355e);
    _0xf8355e.setAttribute("data-lcb-pager-observed", "1");
  }
  function _0x12b3cc(_0x4cc0fe) {
    if (!_0x4cc0fe) {
      return;
    }
    if (_0x4c48bc && _0x4cc0fe.getAttribute("data-lcb-pager-observed") === "1") {
      try {
        _0x4c48bc.unobserve(_0x4cc0fe);
      } catch (_0x397b4d) {}
    }
    _0x4cc0fe.removeAttribute("data-lcb-pager-observed");
    if (_0x4cc0fe.style) {
      _0x4cc0fe.style.removeProperty("--lcb-page-nav-center-y");
    }
  }
  function _0x4b7e31(_0x5e51bb) {
    if (!_0x5e51bb || !_0x5e51bb.classList || !_0x5e51bb.classList.contains("lcb-grid")) {
      return;
    }
    if (_0x5e51bb.classList.contains("lcb-expanded")) {
      _0x2ce6ef(_0x5e51bb);
      return;
    }
    var _0x5fd6f4 = Array.prototype.filter.call(_0x5e51bb.children, function (_0x40ad13) {
      return _0x40ad13.classList && _0x40ad13.classList.contains("lcb-card");
    });
    var _0x37a305 = _0x23d8fd();
    if (_0x5fd6f4.length <= _0x37a305) {
      _0x2ce6ef(_0x5e51bb);
      return;
    }
    _0x5fd6f4.forEach(function (_0x1c9f70, _0x2f6f2a) {
      _0x1c9f70.setAttribute("data-lcb-idx", String(_0x2f6f2a));
    });
    var _0x4592fe = Math.ceil(_0x5fd6f4.length / _0x37a305);
    var _0x21edd4 = parseInt(_0x5e51bb.getAttribute("data-lcb-prev-count") || "-1", 10);
    var _0x623560;
    if (_0x21edd4 !== _0x5fd6f4.length) {
      _0x623560 = 0;
    } else {
      _0x623560 = parseInt(_0x5e51bb.getAttribute("data-lcb-page") || "0", 10);
      if (isNaN(_0x623560) || _0x623560 < 0) {
        _0x623560 = 0;
      }
      if (_0x623560 >= _0x4592fe) {
        _0x623560 = _0x4592fe - 1;
      }
    }
    _0x5e51bb.setAttribute("data-lcb-prev-count", String(_0x5fd6f4.length));
    _0x5e51bb.setAttribute("data-lcb-page", String(_0x623560));
    _0x5e51bb.setAttribute("data-lcb-total-pages", String(_0x4592fe));
    _0x3ff0fa(_0x5e51bb, _0x623560, _0x5fd6f4);
    _0xe12710(_0x5e51bb);
    _0x14049a(_0x5e51bb);
    _0x2bfd26(_0x5e51bb);
    _0x57a220(_0x5e51bb);
  }
  function _0x2ce6ef(_0x41ba24) {
    var _0x282f51 = _0x41ba24.querySelectorAll(".lcb-card.lcb-page-hidden");
    for (var _0x4b1252 = 0; _0x4b1252 < _0x282f51.length; _0x4b1252++) {
      _0x282f51[_0x4b1252].classList.remove("lcb-page-hidden");
    }
    var _0x27a746 = _0x41ba24.querySelectorAll(":scope > .lcb-page-nav");
    for (var _0x1693ba = 0; _0x1693ba < _0x27a746.length; _0x1693ba++) {
      _0x27a746[_0x1693ba].parentNode.removeChild(_0x27a746[_0x1693ba]);
    }
    _0x12b3cc(_0x41ba24);
    _0x41ba24.removeAttribute("data-lcb-page");
    _0x41ba24.removeAttribute("data-lcb-total-pages");
  }
  function _0x3ff0fa(_0xb81f2e, _0x5c96da, _0x23666f) {
    var _0x3c0ba0 = _0x23666f || Array.prototype.filter.call(_0xb81f2e.children, function (_0x53435e) {
      return _0x53435e.classList && _0x53435e.classList.contains("lcb-card");
    });
    var _0x406f11 = _0x23d8fd();
    var _0x4d90f7 = _0x5c96da * _0x406f11;
    var _0x4f17eb = _0x4d90f7 + _0x406f11;
    for (var _0x15e2a1 = 0; _0x15e2a1 < _0x3c0ba0.length; _0x15e2a1++) {
      if (_0x15e2a1 >= _0x4d90f7 && _0x15e2a1 < _0x4f17eb) {
        _0x3c0ba0[_0x15e2a1].classList.remove("lcb-page-hidden");
      } else {
        _0x3c0ba0[_0x15e2a1].classList.add("lcb-page-hidden");
      }
    }
  }
  function _0xe12710(_0x24a4c4) {
    var _0x580786 = _0x24a4c4.querySelector(":scope > .lcb-page-nav.nav-left");
    var _0x37c189 = _0x24a4c4.querySelector(":scope > .lcb-page-nav.nav-right");
    if (!_0x580786) {
      _0x580786 = _0x21218a("left");
      _0x24a4c4.appendChild(_0x580786);
    }
    if (!_0x37c189) {
      _0x37c189 = _0x21218a("right");
      _0x24a4c4.appendChild(_0x37c189);
    }
  }
  function _0x21218a(_0x32862a) {
    var _0x4c86d0 = document.createElement("button");
    _0x4c86d0.type = "button";
    _0x4c86d0.className = "lcb-page-nav nav-" + _0x32862a;
    _0x4c86d0.setAttribute("aria-label", _0x32862a === "left" ? "上一页" : "下一页");
    _0x4c86d0.setAttribute("data-lcb-dir", _0x32862a);
    var _0x1da358 = _0x32862a === "left" ? "15 6 9 12 15 18" : "9 6 15 12 9 18";
    var _0x473b5e = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" xmlns=\"http://www.w3.org/2000/svg\">" + _0x1da358 + "\"/></svg>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4c86d0, _0x473b5e, "set", "I_INLINE_BOOT")) {
      _0x4c86d0.innerHTML = _0x473b5e;
    }
    return _0x4c86d0;
  }
  function _0x57a220(_0x24866a) {
    var _0x222077 = parseInt(_0x24866a.getAttribute("data-lcb-page") || "0", 10);
    var _0x5d9422 = parseInt(_0x24866a.getAttribute("data-lcb-total-pages") || "1", 10);
    var _0x454f41 = _0x24866a.querySelector(":scope > .lcb-page-nav.nav-left");
    var _0x18123f = _0x24866a.querySelector(":scope > .lcb-page-nav.nav-right");
    if (_0x5d9422 <= 1) {
      if (_0x454f41) {
        _0x454f41.classList.remove("is-enabled");
      }
      if (_0x18123f) {
        _0x18123f.classList.remove("is-enabled");
      }
      return;
    }
    if (_0x454f41) {
      _0x454f41.classList.add("is-enabled");
      if (_0x222077 <= 0) {
        _0x454f41.classList.add("is-disabled");
      } else {
        _0x454f41.classList.remove("is-disabled");
      }
    }
    if (_0x18123f) {
      _0x18123f.classList.add("is-enabled");
      if (_0x222077 >= _0x5d9422 - 1) {
        _0x18123f.classList.add("is-disabled");
      } else {
        _0x18123f.classList.remove("is-disabled");
      }
    }
  }
  function _0x33499c(_0x45e877, _0x7d0078) {
    var _0x4d12ca = parseInt(_0x45e877.getAttribute("data-lcb-total-pages") || "1", 10);
    if (_0x7d0078 < 0) {
      _0x7d0078 = 0;
    }
    if (_0x7d0078 >= _0x4d12ca) {
      _0x7d0078 = _0x4d12ca - 1;
    }
    var _0x126a26 = parseInt(_0x45e877.getAttribute("data-lcb-page") || "0", 10);
    if (_0x7d0078 === _0x126a26) {
      return;
    }
    _0x45e877.classList.add("lcb-page-transit");
    setTimeout(function () {
      _0x45e877.setAttribute("data-lcb-page", String(_0x7d0078));
      _0x3ff0fa(_0x45e877, _0x7d0078);
      _0x14049a(_0x45e877);
      _0x57a220(_0x45e877);
      _0x45e877.offsetHeight;
      _0x45e877.classList.remove("lcb-page-transit");
    }, _0x41e685);
  }
  document.addEventListener("click", function (_0x40e9cc) {
    var _0x193393 = _0x40e9cc.target.closest && _0x40e9cc.target.closest(".lcb-page-nav");
    if (!_0x193393) {
      return;
    }
    if (_0x193393.classList.contains("is-disabled")) {
      return;
    }
    var _0x41319f = _0x193393.parentNode;
    if (!_0x41319f || !_0x41319f.classList || !_0x41319f.classList.contains("lcb-grid")) {
      return;
    }
    _0x40e9cc.stopPropagation();
    _0x40e9cc.preventDefault();
    var _0x4abb3d = _0x193393.getAttribute("data-lcb-dir");
    var _0xb772cf = parseInt(_0x41319f.getAttribute("data-lcb-page") || "0", 10);
    if (_0x4abb3d === "left") {
      _0x33499c(_0x41319f, _0xb772cf - 1);
    }
    if (_0x4abb3d === "right") {
      _0x33499c(_0x41319f, _0xb772cf + 1);
    }
  }, false);
  window.__LcbPagerApply = function (_0x303034) {
    if (!_0x303034) {
      return;
    }
    try {
      if (_0x303034.classList && _0x303034.classList.contains("lcb-grid")) {
        _0x4b7e31(_0x303034);
      } else if (_0x303034.querySelectorAll) {
        var _0x524ae2 = _0x303034.querySelectorAll(".lcb-grid");
        for (var _0x4b5615 = 0; _0x4b5615 < _0x524ae2.length; _0x4b5615++) {
          _0x4b7e31(_0x524ae2[_0x4b5615]);
        }
      }
    } catch (_0x5da9c8) {
      console.warn("[LcbPager] apply error:", _0x5da9c8);
    }
  };
  function _0x411751() {
    var _0x37b3f4 = document.body.classList.contains("lib-portrait-mode");
    var _0x55e832 = new MutationObserver(function (_0x3aafc4) {
      var _0x23c027 = document.body.classList.contains("lib-portrait-mode");
      if (_0x23c027 === _0x37b3f4) {
        return;
      }
      _0x37b3f4 = _0x23c027;
      var _0x5dd30a = document.querySelectorAll(".lcb-grid");
      for (var _0x4af12a = 0; _0x4af12a < _0x5dd30a.length; _0x4af12a++) {
        _0x4b7e31(_0x5dd30a[_0x4af12a]);
      }
    });
    _0x55e832.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"]
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x411751);
  } else {
    _0x411751();
  }
})();