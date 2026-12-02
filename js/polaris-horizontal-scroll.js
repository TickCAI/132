/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/polaris-horizontal-scroll.js
 * 全局导出: PolarisHorizontalScroll
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  if (window.PolarisHorizontalScroll && window.PolarisHorizontalScroll.version >= 2) {
    return;
  }
  var _0x236c1f = 48;
  var _0x42915a = 1.15;
  var _0x195bf4 = 0.65;
  var _0x4a9a7b = 300;
  var _0xcf270 = 280;
  var _0x452157 = 760;
  function _0x4b08ca() {
    if (window.performance && typeof window.performance.now === "function") {
      return window.performance.now();
    } else {
      return Date.now();
    }
  }
  function _0x7283e6(_0x50bb20) {
    return !!_0x50bb20 && _0x50bb20.nodeType === 1;
  }
  function _0x3b2ec9(_0x106618, _0x5e2723, _0x2bfa9d) {
    return Math.max(_0x5e2723, Math.min(_0x2bfa9d, _0x106618));
  }
  function _0x468dd0(_0x5c3848, _0x4a2b91, _0xc0072d, _0xc4db18) {
    _0xc4db18 = Math.max(0, Number(_0xc4db18) || 0);
    if (!(_0xc0072d > 0) || _0xc4db18 <= 0) {
      return _0x3b2ec9(Number(_0x5c3848) || 0, 0, _0xc4db18);
    }
    return _0x3b2ec9((Number(_0x5c3848) || 0) + _0x4a2b91 / _0xc0072d * _0xc4db18, 0, _0xc4db18);
  }
  function _0x486d15(_0x2f525b, _0x5e8158) {
    if (_0x7283e6(_0x5e8158) && _0x5e8158 !== _0x2f525b) {
      return _0x5e8158;
    }
    var _0x4404fd = _0x2f525b.closest && _0x2f525b.closest(".pw-track-viewport, .lib-continue-scroll-wrapper, .lib-qa-scroll-viewport, .atv-cat-arrow-rail, .lib-cloud-shortcuts, .lib-cloud-folder-bar, .lib-cloud-track-viewport, .lib-cloud-track, .lcb-sheet-cats-wrap, .pw-popsheet-row");
    if (_0x4404fd && _0x4404fd !== _0x2f525b) {
      return _0x4404fd;
    }
    return _0x2f525b.parentElement || null;
  }
  function _0x4aa747(_0x319a9b) {
    var _0x3d31d8 = document.createElement("div");
    _0x3d31d8.className = "polaris-hrail polaris-hrail--" + _0x319a9b;
    _0x3d31d8.setAttribute("aria-hidden", "true");
    _0x3d31d8.innerHTML = "<div class=\"polaris-hrail-track\"><div class=\"polaris-hrail-thumb\"></div></div>";
    return _0x3d31d8;
  }
  function _0x8dbe53(_0x435f6c, _0x3e1ace) {
    if (!_0x7283e6(_0x435f6c)) {
      return null;
    }
    _0x3e1ace = _0x3e1ace || {};
    var _0x5b4fe9 = _0x435f6c.__polarisHorizontalScroll;
    if (_0x5b4fe9) {
      _0x5b4fe9.refresh();
      return _0x5b4fe9;
    }
    var _0x3c60be = _0x486d15(_0x435f6c, _0x3e1ace.host);
    var _0x561ff8 = _0x3e1ace.rail !== false && !!_0x3c60be;
    var _0x278259 = _0x3e1ace.railLayout === "flow" ? "flow" : "overlay";
    var _0x44e34f = _0x561ff8 ? _0x4aa747(_0x278259) : null;
    var _0x5d8375 = _0x44e34f ? _0x44e34f.querySelector(".polaris-hrail-track") : null;
    var _0x47c4c0 = _0x44e34f ? _0x44e34f.querySelector(".polaris-hrail-thumb") : null;
    var _0x1eeb9f = 0;
    var _0x4c56ba = 0;
    var _0x35d751 = false;
    var _0x2a532d = false;
    var _0x5b6dae = false;
    var _0x174359 = null;
    var _0x1f9b13 = 0;
    var _0x3af13f = 0;
    var _0x426dcf = 0;
    var _0x20de47 = 0;
    var _0x421108 = 0;
    if (_0x44e34f) {
      _0x3c60be.classList.add("polaris-hrail-host", "polaris-hrail-host--" + _0x278259);
      if (_0x3e1ace.railClass) {
        _0x44e34f.classList.add(_0x3e1ace.railClass);
      }
      _0x3c60be.appendChild(_0x44e34f);
    }
    _0x435f6c.classList.add("polaris-hscroll-controller");
    _0x435f6c.dataset.polarisHorizontalScroll = "1";
    function _0xbd6ca0() {
      return Math.max(0, _0x435f6c.scrollWidth - _0x435f6c.clientWidth);
    }
    function _0x210967() {
      if (!_0x1eeb9f) {
        return;
      }
      clearTimeout(_0x1eeb9f);
      _0x1eeb9f = 0;
    }
    function _0x443d84() {
      if (!_0x44e34f) {
        return;
      }
      _0x210967();
      _0x233443();
      if (_0xbd6ca0() > 1) {
        _0x44e34f.classList.add("is-visible");
      }
    }
    function _0x596eb1(_0x54524b) {
      if (!_0x44e34f || _0x5b6dae || _0x35d751 || _0x2a532d) {
        return;
      }
      _0x210967();
      _0x1eeb9f = window.setTimeout(function () {
        _0x1eeb9f = 0;
        if (!_0x5b6dae && !_0x35d751 && !_0x2a532d) {
          _0x44e34f.classList.remove("is-visible");
        }
      }, typeof _0x54524b === "number" ? _0x54524b : _0xcf270);
    }
    function _0x378b67() {
      _0x4c56ba = 0;
      var _0x1c843b = _0xbd6ca0();
      _0x435f6c.classList.toggle("polaris-hscroll-overflow", _0x1c843b > 1);
      if (!_0x44e34f || !_0x5d8375 || !_0x47c4c0) {
        return;
      }
      _0x44e34f.classList.toggle("has-overflow", _0x1c843b > 1);
      if (_0x1c843b <= 1 || !_0x435f6c.clientWidth) {
        _0x44e34f.classList.remove("is-visible");
        _0x47c4c0.style.width = "";
        _0x47c4c0.style.transform = "";
        return;
      }
      var _0x2597e7 = _0x5d8375.clientWidth;
      if (_0x2597e7 <= 0) {
        return;
      }
      var _0x585c6a = Math.min(1, _0x435f6c.clientWidth / Math.max(_0x435f6c.clientWidth, _0x435f6c.scrollWidth));
      var _0x194363 = Math.max(_0x236c1f, Math.round(_0x2597e7 * _0x585c6a));
      _0x194363 = Math.min(_0x2597e7, _0x194363);
      var _0x4a3424 = Math.max(0, _0x2597e7 - _0x194363);
      var _0x1aeb85 = _0x3b2ec9(_0x435f6c.scrollLeft / _0x1c843b, 0, 1);
      _0x47c4c0.style.width = _0x194363 + "px";
      _0x47c4c0.style.transform = "translate3d(" + (_0x4a3424 * _0x1aeb85).toFixed(3) + "px,0,0)";
    }
    function _0x1b6a79() {
      if (_0x4c56ba) {
        return;
      }
      _0x4c56ba = requestAnimationFrame(_0x378b67);
    }
    function _0x233443() {
      if (_0x4c56ba) {
        cancelAnimationFrame(_0x4c56ba);
        _0x4c56ba = 0;
      }
      _0x378b67();
    }
    function _0x1cf7fd(_0x3f3d0a) {
      _0x435f6c.scrollLeft = _0x3b2ec9(_0x3f3d0a, 0, _0xbd6ca0());
      _0x233443();
    }
    function _0xcef81c(_0x93ee22) {
      var _0x2f9db5 = _0xbd6ca0();
      if (_0x2f9db5 <= 1 || !_0x93ee22) {
        return false;
      }
      if (_0x93ee22 < 0 && _0x435f6c.scrollLeft <= 1) {
        return false;
      }
      if (_0x93ee22 > 0 && _0x435f6c.scrollLeft >= _0x2f9db5 - 1) {
        return false;
      }
      return true;
    }
    function _0x2a90d5(_0x5de67e) {
      var _0x51d1bd = Number(_0x5de67e.deltaX || 0);
      var _0x174ecc = Number(_0x5de67e.deltaY || 0);
      var _0x404f5f = Math.abs(_0x51d1bd);
      var _0x4a7d1b = Math.abs(_0x174ecc);
      var _0x39b348 = _0x4b08ca();
      if (_0x5de67e.shiftKey && _0x4a7d1b > 0) {
        _0x421108 = _0x39b348 + _0x4a9a7b;
        return _0x174ecc;
      }
      if (_0x404f5f > Math.max(1, _0x4a7d1b * _0x42915a)) {
        _0x421108 = _0x39b348 + _0x4a9a7b;
        return _0x51d1bd;
      }
      if (_0x39b348 < _0x421108 && _0x404f5f > 0 && _0x404f5f >= _0x4a7d1b * _0x195bf4) {
        return _0x51d1bd;
      }
      return 0;
    }
    function _0x61f41d(_0x2c06d5) {
      if (!_0x2c06d5 || _0x2c06d5.defaultPrevented) {
        return;
      }
      var _0x3613b5 = _0x2a90d5(_0x2c06d5);
      if (!_0x3613b5 || !_0xcef81c(_0x3613b5)) {
        return;
      }
      _0x2c06d5.preventDefault();
      _0x1cf7fd(_0x435f6c.scrollLeft + _0x3613b5);
      _0x443d84();
      _0x596eb1(_0x452157);
    }
    function _0x35798b() {
      _0x35d751 = true;
      _0x443d84();
    }
    function _0x1fa05e() {
      _0x35d751 = false;
      _0x596eb1(_0xcf270);
    }
    function _0x12ca0b() {
      _0x443d84();
    }
    function _0x3a1cbd(_0x1c3665) {
      if (_0x3c60be && _0x1c3665.relatedTarget && _0x3c60be.contains(_0x1c3665.relatedTarget)) {
        return;
      }
      _0x596eb1(_0xcf270);
    }
    function _0x19976f() {
      _0x1b6a79();
      if (_0x44e34f && _0xbd6ca0() > 1) {
        _0x210967();
        _0x44e34f.classList.add("is-visible");
      }
      _0x596eb1(_0x452157);
    }
    function _0x2403e9() {
      window.addEventListener("pointermove", _0x57bd0c, {
        capture: true,
        passive: false
      });
      window.addEventListener("pointerup", _0x40ece4, true);
      window.addEventListener("pointercancel", _0x40ece4, true);
      window.addEventListener("blur", _0x40ece4, true);
    }
    function _0x517312() {
      window.removeEventListener("pointermove", _0x57bd0c, true);
      window.removeEventListener("pointerup", _0x40ece4, true);
      window.removeEventListener("pointercancel", _0x40ece4, true);
      window.removeEventListener("blur", _0x40ece4, true);
    }
    function _0x5f30cd(_0x285f92) {
      if (!_0x47c4c0 || _0x285f92.button !== 0 || _0x285f92.isPrimary === false || _0xbd6ca0() <= 1) {
        return;
      }
      _0x285f92.preventDefault();
      _0x285f92.stopPropagation();
      _0x233443();
      _0x20de47 = _0xbd6ca0();
      _0x426dcf = _0x5d8375.clientWidth - _0x47c4c0.getBoundingClientRect().width;
      if (_0x426dcf <= 0 || _0x20de47 <= 1) {
        return;
      }
      _0x5b6dae = true;
      _0x174359 = _0x285f92.pointerId;
      _0x1f9b13 = _0x285f92.clientX;
      _0x3af13f = _0x435f6c.scrollLeft;
      _0x44e34f.classList.add("is-dragging", "is-visible");
      _0x435f6c.classList.add("polaris-hscroll-dragging");
      _0x2403e9();
      try {
        _0x47c4c0.setPointerCapture(_0x285f92.pointerId);
      } catch (_0x465579) {}
    }
    function _0x57bd0c(_0x538808) {
      if (!_0x5b6dae || !_0x5d8375 || !_0x47c4c0 || _0x538808.pointerId !== _0x174359) {
        return;
      }
      if (_0x538808.cancelable) {
        _0x538808.preventDefault();
      }
      var _0x2f14b0 = _0x538808;
      if (typeof _0x538808.getCoalescedEvents === "function") {
        var _0x53d367 = _0x538808.getCoalescedEvents();
        if (_0x53d367 && _0x53d367.length) {
          _0x2f14b0 = _0x53d367[_0x53d367.length - 1];
        }
      }
      _0x1cf7fd(_0x468dd0(_0x3af13f, _0x2f14b0.clientX - _0x1f9b13, _0x426dcf, _0x20de47));
    }
    function _0x40ece4(_0x1b049a) {
      if (!_0x5b6dae) {
        return;
      }
      if (_0x1b049a && typeof _0x1b049a.pointerId === "number" && _0x1b049a.pointerId !== _0x174359) {
        return;
      }
      var _0x260a23 = _0x174359;
      _0x5b6dae = false;
      _0x174359 = null;
      _0x517312();
      if (_0x44e34f) {
        _0x44e34f.classList.remove("is-dragging");
      }
      _0x435f6c.classList.remove("polaris-hscroll-dragging");
      try {
        if (_0x260a23 !== null) {
          _0x47c4c0.releasePointerCapture(_0x260a23);
        }
      } catch (_0x55404c) {}
      _0x233443();
      _0x596eb1(_0xcf270);
    }
    function _0x50132e(_0x1af79c) {
      if (_0x5b6dae && _0x1af79c.pointerId === _0x174359) {
        _0x40ece4(_0x1af79c);
      }
    }
    function _0x2d363b(_0x2aa57c) {
      if (!_0x5d8375 || !_0x47c4c0 || _0x2aa57c.target === _0x47c4c0 || _0x2aa57c.button !== 0 || _0xbd6ca0() <= 1) {
        return;
      }
      var _0x548d96 = _0x5d8375.getBoundingClientRect();
      var _0x50dca9 = _0x47c4c0.getBoundingClientRect().width;
      var _0x52292c = Math.max(1, _0x548d96.width - _0x50dca9);
      var _0x304360 = Math.max(0, Math.min(_0x52292c, _0x2aa57c.clientX - _0x548d96.left - _0x50dca9 / 2));
      _0x2aa57c.preventDefault();
      _0x1cf7fd(_0x304360 / _0x52292c * _0xbd6ca0());
      _0x443d84();
    }
    function _0x289dc2() {
      _0x2a532d = true;
      _0x443d84();
    }
    function _0x4bfc42() {
      _0x2a532d = false;
      _0x596eb1(_0xcf270);
    }
    _0x435f6c.addEventListener("wheel", _0x61f41d, {
      passive: false
    });
    _0x435f6c.addEventListener("pointerenter", _0x35798b, {
      passive: true
    });
    _0x435f6c.addEventListener("pointerleave", _0x1fa05e, {
      passive: true
    });
    _0x435f6c.addEventListener("focusin", _0x12ca0b);
    _0x435f6c.addEventListener("focusout", _0x3a1cbd);
    _0x435f6c.addEventListener("scroll", _0x19976f, {
      passive: true
    });
    if (_0x44e34f && _0x5d8375 && _0x47c4c0) {
      _0x44e34f.addEventListener("pointerenter", _0x289dc2, {
        passive: true
      });
      _0x44e34f.addEventListener("pointerleave", _0x4bfc42, {
        passive: true
      });
      _0x5d8375.addEventListener("pointerdown", _0x2d363b);
      _0x47c4c0.addEventListener("pointerdown", _0x5f30cd);
      _0x47c4c0.addEventListener("lostpointercapture", _0x50132e);
    }
    var _0x39c796 = null;
    if (typeof ResizeObserver === "function") {
      _0x39c796 = new ResizeObserver(_0x1b6a79);
      _0x39c796.observe(_0x435f6c);
      if (_0x3c60be) {
        _0x39c796.observe(_0x3c60be);
      }
    }
    var _0x3b494b = null;
    if (typeof MutationObserver === "function") {
      _0x3b494b = new MutationObserver(_0x1b6a79);
      _0x3b494b.observe(_0x435f6c, {
        childList: true,
        subtree: false
      });
    }
    var _0x540aa1 = {
      refresh: _0x1b6a79,
      show: _0x443d84,
      hide: function () {
        _0x210967();
        if (_0x44e34f) {
          _0x44e34f.classList.remove("is-visible");
        }
      },
      destroy: function () {
        if (_0x5b6dae) {
          _0x40ece4();
        }
        _0x210967();
        if (_0x4c56ba) {
          cancelAnimationFrame(_0x4c56ba);
        }
        _0x435f6c.removeEventListener("wheel", _0x61f41d);
        _0x435f6c.removeEventListener("pointerenter", _0x35798b);
        _0x435f6c.removeEventListener("pointerleave", _0x1fa05e);
        _0x435f6c.removeEventListener("focusin", _0x12ca0b);
        _0x435f6c.removeEventListener("focusout", _0x3a1cbd);
        _0x435f6c.removeEventListener("scroll", _0x19976f);
        _0x517312();
        if (_0x3b494b) {
          _0x3b494b.disconnect();
        }
        if (_0x39c796) {
          _0x39c796.disconnect();
        }
        if (_0x44e34f) {
          _0x44e34f.removeEventListener("pointerenter", _0x289dc2);
          _0x44e34f.removeEventListener("pointerleave", _0x4bfc42);
          _0x5d8375.removeEventListener("pointerdown", _0x2d363b);
          _0x47c4c0.removeEventListener("pointerdown", _0x5f30cd);
          _0x47c4c0.removeEventListener("lostpointercapture", _0x50132e);
          _0x44e34f.remove();
        }
        _0x435f6c.classList.remove("polaris-hscroll-controller", "polaris-hscroll-dragging", "polaris-hscroll-overflow");
        if (_0x3c60be && !_0x3c60be.querySelector(".polaris-hrail")) {
          _0x3c60be.classList.remove("polaris-hrail-host", "polaris-hrail-host--flow", "polaris-hrail-host--overlay");
        }
        delete _0x435f6c.dataset.polarisHorizontalScroll;
        try {
          delete _0x435f6c.__polarisHorizontalScroll;
        } catch (_0x11f4a6) {
          _0x435f6c.__polarisHorizontalScroll = null;
        }
      }
    };
    _0x435f6c.__polarisHorizontalScroll = _0x540aa1;
    requestAnimationFrame(_0x1b6a79);
    return _0x540aa1;
  }
  function _0x5ea551(_0x4f8cf7) {
    var _0x223809 = _0x7283e6(_0x4f8cf7) || _0x4f8cf7 === document ? _0x4f8cf7 : document;
    if (_0x223809.dataset && _0x223809.dataset.polarisHorizontalScroll === "1" && _0x223809.__polarisHorizontalScroll) {
      _0x223809.__polarisHorizontalScroll.refresh();
    }
    _0x223809.querySelectorAll("[data-polaris-horizontal-scroll=\"1\"]").forEach(function (_0x2db9fb) {
      if (_0x2db9fb.__polarisHorizontalScroll) {
        _0x2db9fb.__polarisHorizontalScroll.refresh();
      }
    });
  }
  window.PolarisHorizontalScroll = {
    version: 2,
    enhance: _0x8dbe53,
    refreshWithin: _0x5ea551
  };
})();