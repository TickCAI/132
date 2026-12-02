/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/liquid-glass.js
 * 全局导出: __pwLiquidGlass
 * DOM 锚点: #pwSearchOverlay
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  var _0x5a1148 = "http://www.w3.org/2000/svg";
  var _0xe23e24 = "http://www.w3.org/1999/xlink";
  var _0x3dba34 = [];
  var _0x48fb44 = null;
  var _0x3dd347 = 0;
  var _0x45360f = null;
  function _0x22d4b3() {
    try {
      return !!document.body && !!document.body.classList.contains("device-low");
    } catch (_0x2942e4) {
      return false;
    }
  }
  function _0x1fb0d1() {
    try {
      return document.documentElement.classList.contains("fx-lite");
    } catch (_0x4b0b2e) {
      return false;
    }
  }
  function _0xfeaf4() {
    if (_0x48fb44) {
      return _0x48fb44;
    }
    try {
      var _0x51449f = document.createElementNS(_0x5a1148, "svg");
      _0x51449f.setAttribute("aria-hidden", "true");
      _0x51449f.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      _0x48fb44 = document.createElementNS(_0x5a1148, "defs");
      _0x51449f.appendChild(_0x48fb44);
      document.body.appendChild(_0x51449f);
    } catch (_0x389a76) {}
    return _0x48fb44;
  }
  function _0x2ce5b7(_0x5e7f53, _0x4fd85a, _0x585dde, _0x65b0a3, _0x45c07b) {
    var _0x920f0b = Math.abs(_0x5e7f53) - (_0x585dde - _0x45c07b);
    var _0x178e44 = Math.abs(_0x4fd85a) - (_0x65b0a3 - _0x45c07b);
    return Math.min(Math.max(_0x920f0b, _0x178e44), 0) + Math.hypot(Math.max(_0x920f0b, 0), Math.max(_0x178e44, 0)) - _0x45c07b;
  }
  function _0x42151a(_0x18df69, _0x6f5564, _0x383c86, _0xff81d6) {
    var _0x6769d6 = document.createElement("canvas");
    _0x6769d6.width = _0x18df69;
    _0x6769d6.height = _0x6f5564;
    var _0x38a4c = _0x6769d6.getContext("2d");
    var _0x4456dc = _0x38a4c.createImageData(_0x18df69, _0x6f5564);
    var _0x3ce80b = _0x4456dc.data;
    var _0x14c257 = _0x18df69 / 2;
    var _0x40ed46 = _0x6f5564 / 2;
    for (var _0x470bc3 = 0; _0x470bc3 < _0x6f5564; _0x470bc3++) {
      for (var _0x43cddd = 0; _0x43cddd < _0x18df69; _0x43cddd++) {
        var _0x279312 = _0x43cddd - _0x14c257 + 0.5;
        var _0x1593e2 = _0x470bc3 - _0x40ed46 + 0.5;
        var _0x518fc5 = _0x2ce5b7(_0x279312, _0x1593e2, _0x14c257, _0x40ed46, _0x383c86);
        var _0x490b4d = _0x2ce5b7(_0x279312 + 1, _0x1593e2, _0x14c257, _0x40ed46, _0x383c86) - _0x2ce5b7(_0x279312 - 1, _0x1593e2, _0x14c257, _0x40ed46, _0x383c86);
        var _0x1ebbdc = _0x2ce5b7(_0x279312, _0x1593e2 + 1, _0x14c257, _0x40ed46, _0x383c86) - _0x2ce5b7(_0x279312, _0x1593e2 - 1, _0x14c257, _0x40ed46, _0x383c86);
        var _0x1848e1 = Math.hypot(_0x490b4d, _0x1ebbdc) || 1;
        var _0xaf9fcc = _0x518fc5 < 0 ? Math.max(0, Math.min(1, 1 + _0x518fc5 / _0xff81d6)) : 0;
        _0xaf9fcc = _0xaf9fcc * _0xaf9fcc * (3 - _0xaf9fcc * 2);
        var _0x2eb5af = (_0x470bc3 * _0x18df69 + _0x43cddd) * 4;
        _0x3ce80b[_0x2eb5af] = 128 + _0x490b4d / _0x1848e1 * _0xaf9fcc * 127;
        _0x3ce80b[_0x2eb5af + 1] = 128 + _0x1ebbdc / _0x1848e1 * _0xaf9fcc * 127;
        _0x3ce80b[_0x2eb5af + 2] = 128;
        _0x3ce80b[_0x2eb5af + 3] = 255;
      }
    }
    _0x38a4c.putImageData(_0x4456dc, 0, 0);
    return _0x6769d6.toDataURL();
  }
  function _0x39a8e(_0x73394, _0x53c424) {
    var _0x3fe769 = document.createElementNS(_0x5a1148, _0x73394);
    for (var _0x40dd86 in _0x53c424) {
      if (_0x53c424.hasOwnProperty(_0x40dd86)) {
        _0x3fe769.setAttribute(_0x40dd86, _0x53c424[_0x40dd86]);
      }
    }
    return _0x3fe769;
  }
  function _0x1b04c4(_0x58ea9d, _0x4c5f24) {
    var _0x111e87 = {
      in: "SourceGraphic",
      in2: "m",
      scale: _0x58ea9d,
      xChannelSelector: "R",
      yChannelSelector: "G"
    };
    if (_0x4c5f24) {
      _0x111e87.result = _0x4c5f24;
    }
    return _0x39a8e("feDisplacementMap", _0x111e87);
  }
  function _0x267095(_0x118365, _0x38b565, _0x465cfe, _0x2c6d7d, _0x3cdeac, _0x576b88) {
    var _0x4edf83 = _0xfeaf4();
    if (!_0x4edf83) {
      return false;
    }
    var _0x13656c = document.getElementById(_0x118365);
    if (_0x13656c) {
      while (_0x13656c.firstChild) {
        _0x13656c.removeChild(_0x13656c.firstChild);
      }
    } else {
      _0x13656c = _0x39a8e("filter", {
        id: _0x118365,
        "color-interpolation-filters": "sRGB"
      });
      _0x4edf83.appendChild(_0x13656c);
    }
    var _0xcb4311 = (_0x576b88 ? _0x3cdeac + 6 : _0x3cdeac) * 0.5;
    var _0x10014f = Math.min(90, Math.ceil(_0xcb4311 / Math.max(1, Math.min(_0x38b565, _0x465cfe)) * 100) + 8);
    _0x13656c.setAttribute("x", -_0x10014f + "%");
    _0x13656c.setAttribute("y", -_0x10014f + "%");
    _0x13656c.setAttribute("width", 100 + _0x10014f * 2 + "%");
    _0x13656c.setAttribute("height", 100 + _0x10014f * 2 + "%");
    var _0x54eb06 = _0x39a8e("feImage", {
      preserveAspectRatio: "none",
      x: "0",
      y: "0",
      width: _0x38b565,
      height: _0x465cfe,
      result: "m"
    });
    _0x54eb06.setAttribute("href", _0x2c6d7d);
    try {
      _0x54eb06.setAttributeNS(_0xe23e24, "href", _0x2c6d7d);
    } catch (_0x3edf4c) {}
    _0x13656c.appendChild(_0x54eb06);
    if (_0x576b88) {
      _0x13656c.appendChild(_0x1b04c4(_0x3cdeac + 6, "dr"));
      _0x13656c.appendChild(_0x39a8e("feColorMatrix", {
        in: "dr",
        type: "matrix",
        values: "1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0",
        result: "cr"
      }));
      _0x13656c.appendChild(_0x1b04c4(_0x3cdeac, "dg"));
      _0x13656c.appendChild(_0x39a8e("feColorMatrix", {
        in: "dg",
        type: "matrix",
        values: "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0",
        result: "cg"
      }));
      _0x13656c.appendChild(_0x1b04c4(Math.max(0, _0x3cdeac - 6), "db"));
      _0x13656c.appendChild(_0x39a8e("feColorMatrix", {
        in: "db",
        type: "matrix",
        values: "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0",
        result: "cb"
      }));
      _0x13656c.appendChild(_0x39a8e("feBlend", {
        in: "cr",
        in2: "cg",
        mode: "screen",
        result: "crg"
      }));
      _0x13656c.appendChild(_0x39a8e("feBlend", {
        in: "crg",
        in2: "cb",
        mode: "screen"
      }));
    } else {
      _0x13656c.appendChild(_0x1b04c4(_0x3cdeac));
    }
    return true;
  }
  function _0x38ce73(_0x82b8b8) {
    try {
      var _0x5cc44d = _0x82b8b8.el;
      if (!_0x5cc44d || !_0x5cc44d.isConnected) {
        return;
      }
      if (_0x1fb0d1()) {
        _0x5cc44d.style.removeProperty("--lg-bf");
        _0x82b8b8.key = null;
        return;
      }
      if (_0x22d4b3()) {
        _0x5cc44d.style.removeProperty("--lg-bf");
        _0x5cc44d.style.removeProperty("--lg-bg");
        _0x82b8b8.key = null;
        return;
      }
      var _0x16b560 = _0x5cc44d.getBoundingClientRect();
      var _0x2d4757 = Math.round(_0x16b560.width);
      var _0x39b643 = Math.round(_0x16b560.height);
      if (_0x2d4757 < 8 || _0x39b643 < 8) {
        return;
      }
      var _0x20431b = _0x82b8b8.opts.radius ?? _0x39b643 / 2;
      var _0x315f1a = Math.min(_0x2d4757, _0x39b643) * 0.6;
      var _0xaec45c = Math.round(Math.min(_0x2d4757, _0x39b643) * (_0x82b8b8.opts.chromatic ? 0.82 : 0.7));
      var _0x3bd728 = _0x82b8b8.opts.blur ?? 3;
      var _0x1cba28 = _0x2d4757 + "x" + _0x39b643 + "|" + _0x20431b + "|" + _0xaec45c + "|" + (_0x82b8b8.opts.chromatic ? 1 : 0) + "|" + _0x3bd728;
      if (_0x82b8b8.key === _0x1cba28 && _0x82b8b8.fid && document.getElementById(_0x82b8b8.fid)) {
        return;
      }
      var _0x4e92c5 = _0x42151a(_0x2d4757, _0x39b643, _0x20431b, _0x315f1a);
      var _0x276e65 = ++_0x82b8b8.gen;
      var _0x18e2cf = _0x82b8b8.id + "g" + _0x276e65;
      if (!_0x267095(_0x18e2cf, _0x2d4757, _0x39b643, _0x4e92c5, _0xaec45c, _0x82b8b8.opts.chromatic)) {
        return;
      }
      function _0x51fb6() {
        try {
          var _0x29de96 = document.getElementById(_0x18e2cf);
          if (_0x276e65 !== _0x82b8b8.gen || !_0x5cc44d.isConnected || _0x1fb0d1() || _0x22d4b3()) {
            if (_0x29de96 && _0x29de96.parentNode) {
              _0x29de96.parentNode.removeChild(_0x29de96);
            }
            return;
          }
          var _0x2b4b42 = _0x82b8b8.fid;
          _0x5cc44d.style.setProperty("--lg-bf", "url(#" + _0x18e2cf + ") blur(" + _0x3bd728 + "px) saturate(160%)");
          _0x82b8b8.fid = _0x18e2cf;
          _0x82b8b8.key = _0x1cba28;
          if (_0x82b8b8.opts.tint) {
            _0x5cc44d.style.setProperty("--lg-bg", _0x82b8b8.opts.tint);
          }
          if (_0x2b4b42 && _0x2b4b42 !== _0x18e2cf) {
            requestAnimationFrame(function () {
              requestAnimationFrame(function () {
                var _0x2a7e4e = document.getElementById(_0x2b4b42);
                if (_0x2a7e4e && _0x2a7e4e.parentNode) {
                  _0x2a7e4e.parentNode.removeChild(_0x2a7e4e);
                }
              });
            });
          }
        } catch (_0x82b67) {}
      }
      var _0x356b3c = new Image();
      _0x356b3c.src = _0x4e92c5;
      if (typeof _0x356b3c.decode === "function") {
        _0x356b3c.decode().then(_0x51fb6, _0x51fb6);
      } else {
        _0x51fb6();
      }
    } catch (_0x401ed5) {}
  }
  function _0x202d10() {
    for (var _0x3a4a83 = 0; _0x3a4a83 < _0x3dba34.length; _0x3a4a83++) {
      _0x38ce73(_0x3dba34[_0x3a4a83]);
    }
  }
  window.addEventListener("resize", function () {
    if (_0x45360f) {
      clearTimeout(_0x45360f);
    }
    _0x45360f = setTimeout(_0x202d10, 180);
  });
  document.addEventListener("polaris-fx-tier-change", function (_0x675e93) {
    if (_0x675e93 && _0x675e93.detail && _0x675e93.detail.changed === false) {
      return;
    }
    if (_0x45360f) {
      clearTimeout(_0x45360f);
    }
    _0x45360f = setTimeout(_0x202d10, 0);
  });
  var _0x752985 = null;
  var _0x224633 = [];
  var _0x38ff92 = typeof ResizeObserver !== "undefined" ? new ResizeObserver(function (_0x4ca050) {
    for (var _0x240cb7 = 0; _0x240cb7 < _0x4ca050.length; _0x240cb7++) {
      var _0x39cf10 = _0x4ca050[_0x240cb7].target && _0x4ca050[_0x240cb7].target.__lgItem;
      if (_0x39cf10 && _0x224633.indexOf(_0x39cf10) < 0) {
        _0x224633.push(_0x39cf10);
      }
    }
    if (_0x752985) {
      clearTimeout(_0x752985);
    }
    _0x752985 = setTimeout(function () {
      var _0x494021 = _0x224633;
      _0x224633 = [];
      for (var _0x307196 = 0; _0x307196 < _0x494021.length; _0x307196++) {
        _0x38ce73(_0x494021[_0x307196]);
      }
    }, 120);
  }) : null;
  window.__pwLiquidGlass = {
    register: function (_0x52d4f7, _0x1a7e1e) {
      if (!_0x52d4f7) {
        return null;
      }
      var _0x5c727c = {
        el: _0x52d4f7,
        id: "lgf" + ++_0x3dd347,
        opts: _0x1a7e1e || {},
        gen: 0,
        fid: null,
        key: null
      };
      _0x3dba34.push(_0x5c727c);
      try {
        _0x52d4f7.__lgItem = _0x5c727c;
        if (_0x38ff92) {
          _0x38ff92.observe(_0x52d4f7);
        }
      } catch (_0x1db8b4) {}
      _0x38ce73(_0x5c727c);
      return _0x5c727c;
    },
    refresh: _0x202d10,
    prune: function () {
      try {
        for (var _0x42816c = _0x3dba34.length - 1; _0x42816c >= 0; _0x42816c--) {
          var _0x554b18 = _0x3dba34[_0x42816c].el;
          if (!_0x554b18 || !_0x554b18.isConnected) {
            try {
              if (_0x38ff92 && _0x554b18) {
                _0x38ff92.unobserve(_0x554b18);
              }
            } catch (_0x3114de) {}
            try {
              var _0x3e2785 = _0x3dba34[_0x42816c].fid && document.getElementById(_0x3dba34[_0x42816c].fid);
              if (_0x3e2785 && _0x3e2785.parentNode) {
                _0x3e2785.parentNode.removeChild(_0x3e2785);
              }
            } catch (_0x4f37f6) {}
            _0x3dba34.splice(_0x42816c, 1);
          }
        }
      } catch (_0x509874) {}
    }
  };
  function _0x369f54() {
    try {
      var _0x415bdc = window.__pwLiquidGlass;
      if (!_0x415bdc) {
        return;
      }
      function _0x4840bc(_0x414746) {
        return document.querySelector(_0x414746);
      }
      var _0x432627 = _0x4840bc(".lib-nav-center");
      var _0x2d9ec9 = _0x4840bc(".window-controls");
      var _0x500917 = _0x4840bc(".pw-userbar-pill");
      var _0x5850f2 = _0x4840bc(".lib-nav-search-pill.lib-nav-search-icon-btn");
      if (_0x432627) {
        _0x415bdc.register(_0x432627, {
          chromatic: true,
          blur: 2
        });
      }
      if (_0x2d9ec9) {
        _0x415bdc.register(_0x2d9ec9, {
          chromatic: false,
          blur: 3
        });
      }
      if (_0x500917) {
        _0x415bdc.register(_0x500917, {
          chromatic: false,
          blur: 3
        });
      }
      if (_0x5850f2) {
        _0x415bdc.register(_0x5850f2, {
          chromatic: false,
          blur: 3
        });
      }
      var _0x40c511 = _0x4840bc(".pw-view-switch-btn");
      var _0x3cbf22 = _0x4840bc(".lib-nav-server-btn");
      var _0x581246 = _0x4840bc(".cb-src-dropdown-btn");
      var _0x3348f8 = _0x4840bc(".cb-src-history-btn");
      if (_0x40c511) {
        _0x415bdc.register(_0x40c511, {
          chromatic: false,
          blur: 3
        });
      }
      if (_0x3cbf22) {
        _0x415bdc.register(_0x3cbf22, {
          chromatic: false,
          blur: 3
        });
      }
      if (_0x581246) {
        _0x415bdc.register(_0x581246, {
          chromatic: false,
          blur: 3
        });
      }
      if (_0x3348f8) {
        _0x415bdc.register(_0x3348f8, {
          chromatic: false,
          blur: 3
        });
      }
    } catch (_0x4bafc9) {}
  }
  function _0x302164() {
    _0x369f54();
    setTimeout(function () {
      if (window.__pwLiquidGlass) {
        window.__pwLiquidGlass.refresh();
      }
    }, 1200);
    setTimeout(function () {
      if (window.__pwLiquidGlass) {
        window.__pwLiquidGlass.refresh();
      }
    }, 2800);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      setTimeout(_0x302164, 500);
    });
  } else {
    setTimeout(_0x302164, 500);
  }
})();
(function () {
  'use strict';

  try {
    var _0x5e3f1b = {
      pwHomePage: ["#pwHomePage", "--pw-home-hero-bg"],
      pwLibraryPage: ["#pwLibraryPage", "--pw-lib-hero-bg"],
      pwCloudBrowserPage: ["#cbOverlay", "--cb-hero-bg"]
    };
    var _0x46e885 = [".lib-nav-center", ".window-controls", ".pw-userbar-pill", ".lib-nav-search-pill.lib-nav-search-icon-btn", ".pw-view-switch-btn", ".lib-nav-server-btn", ".cb-src-dropdown-btn", ".cb-src-history-btn"];
    var _0xe3090c = null;
    var _0x2d311e = null;
    var _0x5b1081 = null;
    function _0x5b68b3(_0x5db1f3, _0x214bae, _0x441f61) {
      if (_0x5db1f3 < _0x214bae) {
        return _0x214bae;
      } else if (_0x5db1f3 > _0x441f61) {
        return _0x441f61;
      } else {
        return _0x5db1f3;
      }
    }
    function _0x3e181f(_0xf0b156, _0x324283) {
      return "linear-gradient(115deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.10) 26%, rgba(255,255,255,0.02) 44%), radial-gradient(90% 140% at 50% 125%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 58%), linear-gradient(180deg, rgba(255,255,255," + _0xf0b156 + ") 0%, rgba(255,255,255," + _0x324283 + ") 100%)";
    }
    var _0x5e4dd9 = _0x3e181f(0.2, 0.15);
    var _0x39ff1b = null;
    function _0x1c0e4e(_0x308a82) {
      for (var _0x398d85 = 0; _0x398d85 < _0x46e885.length; _0x398d85++) {
        var _0x3f7659 = document.querySelector(_0x46e885[_0x398d85]);
        if (_0x3f7659) {
          _0x3f7659.style.setProperty("--lg-bg", _0x308a82);
        }
      }
    }
    function _0x38d2bc(_0x503362, _0x330c8a) {
      var _0x343d22 = document.documentElement.style;
      if (_0x503362) {
        _0x343d22.setProperty("--pw-nav-ink", _0x503362);
        _0x343d22.setProperty("--pw-nav-ink-strong", _0x330c8a);
      } else {
        _0x343d22.removeProperty("--pw-nav-ink");
        _0x343d22.removeProperty("--pw-nav-ink-strong");
      }
    }
    function _0x4504a7() {
      _0x1c0e4e(_0x5e4dd9);
    }
    function _0x37440a() {
      try {
        var _0x352d71 = document.querySelector("#pwSearchOverlay");
        if (_0x352d71 && _0x352d71.classList.contains("active")) {
          return "";
        }
      } catch (_0x26a47c) {}
      var _0x372d56 = null;
      try {
        _0x372d56 = document.querySelector(".pw-page.active");
      } catch (_0xacef44) {}
      if (!_0x372d56) {
        return "";
      }
      var _0x260898 = _0x5e3f1b[_0x372d56.id];
      if (!_0x260898) {
        return "";
      }
      var _0x546755 = document.querySelector(_0x260898[0]);
      if (!_0x546755) {
        return "";
      }
      var _0x2b1375 = "";
      try {
        _0x2b1375 = getComputedStyle(_0x546755).getPropertyValue(_0x260898[1]).trim();
      } catch (_0x27d7a1) {}
      var _0x2c61b2 = _0x2b1375 && _0x2b1375.match(/url\((['"]?)([^'")]+)\1\)/);
      if (_0x2c61b2 && _0x2c61b2[2] && _0x2c61b2[2].indexOf("data:") !== 0) {
        return _0x2c61b2[2];
      } else {
        return "";
      }
    }
    function _0x1e5b2b(_0x2c624c, _0x3b688f) {
      _0x1c0e4e(_0x5e4dd9);
      var _0x53ea92 = _0x2c624c < 0.4 ? true : _0x2c624c > 0.48 ? false : _0x39ff1b == null ? _0x2c624c < 0.44 : _0x39ff1b;
      if (_0x53ea92 === _0x39ff1b) {
        return;
      }
      _0x39ff1b = _0x53ea92;
      _0x38d2bc(_0x53ea92 ? "rgba(255,255,255,0.96)" : "rgba(0,0,0,0.82)", _0x53ea92 ? "#ffffff" : "#000000");
      document.documentElement.classList.toggle("nv-hero-bright", !_0x53ea92);
    }
    function _0x9857b7() {
      try {
        var _0xa26916 = _0x37440a();
        if (!_0xa26916) {
          _0x4504a7();
          return;
        }
        var _0x30dd65 = new Image();
        _0x30dd65.crossOrigin = "anonymous";
        _0x30dd65.onload = function () {
          try {
            var _0x50cf6a = _0x30dd65.naturalWidth;
            var _0x36c6f4 = _0x30dd65.naturalHeight;
            if (!_0x50cf6a || !_0x36c6f4) {
              _0x4504a7();
              return;
            }
            var _0x184cd8 = window.innerWidth || 1280;
            var _0x13aa5c = window.innerHeight || 800;
            var _0x5dcbad = 96;
            var _0xb47962 = Math.max(16, Math.round(_0x13aa5c * 96 / _0x184cd8));
            if (!_0xe3090c) {
              _0xe3090c = document.createElement("canvas");
              _0x2d311e = _0xe3090c.getContext("2d", {
                willReadFrequently: true
              });
            }
            _0xe3090c.width = _0x5dcbad;
            _0xe3090c.height = _0xb47962;
            var _0x5976b2 = Math.max(_0x5dcbad / _0x50cf6a, _0xb47962 / _0x36c6f4);
            var _0x14b5fe = _0x50cf6a * _0x5976b2;
            var _0x2659db = _0x36c6f4 * _0x5976b2;
            var _0x52dd8e = (_0x5dcbad - _0x14b5fe) / 2;
            var _0x501487 = (_0xb47962 - _0x2659db) / 2;
            _0x2d311e.clearRect(0, 0, _0x5dcbad, _0xb47962);
            _0x2d311e.drawImage(_0x30dd65, _0x52dd8e, _0x501487, _0x14b5fe, _0x2659db);
            var _0x9d6b43 = Math.max(3, Math.round(_0xb47962 * 0.16));
            var _0x217950 = _0x2d311e.getImageData(0, 0, _0x5dcbad, _0x9d6b43).data;
            var _0x4a4c91 = 0;
            var _0x241e4a = 0;
            var _0x507748 = 0;
            for (var _0xd7e519 = 0; _0xd7e519 < _0x217950.length; _0xd7e519 += 4) {
              var _0x3b912f = (_0x217950[_0xd7e519] * 0.2126 + _0x217950[_0xd7e519 + 1] * 0.7152 + _0x217950[_0xd7e519 + 2] * 0.0722) / 255;
              _0x241e4a += _0x3b912f;
              _0x507748 += _0x3b912f * _0x3b912f;
              _0x4a4c91++;
            }
            if (!_0x4a4c91) {
              _0x4504a7();
              return;
            }
            var _0x2ddce8 = _0x241e4a / _0x4a4c91;
            var _0x96bdb = Math.sqrt(Math.max(0, _0x507748 / _0x4a4c91 - _0x2ddce8 * _0x2ddce8));
            var _0x147322 = _0x5b68b3(_0x96bdb / 0.26, 0, 1);
            _0x1e5b2b(_0x2ddce8, _0x147322);
          } catch (_0x538db1) {
            _0x4504a7();
          }
        };
        _0x30dd65.onerror = function () {
          _0x4504a7();
        };
        _0x30dd65.src = _0xa26916;
      } catch (_0x3043a8) {
        _0x4504a7();
      }
    }
    function _0x49c115() {
      if (_0x5b1081) {
        clearTimeout(_0x5b1081);
      }
      _0x5b1081 = setTimeout(_0x9857b7, 180);
    }
    function _0x25b8f8() {
      _0x4504a7();
      _0x9857b7();
      setTimeout(_0x9857b7, 700);
      setTimeout(_0x9857b7, 1800);
      try {
        var _0x3800de = new MutationObserver(_0x49c115);
        var _0x2aa484 = ["#pwHomePage", "#pwLibraryPage", "#pwCloudBrowserPage", "#cbOverlay", "#pwSearchOverlay"];
        for (var _0x4fdbea = 0; _0x4fdbea < _0x2aa484.length; _0x4fdbea++) {
          var _0x9439ad = document.querySelector(_0x2aa484[_0x4fdbea]);
          if (_0x9439ad) {
            _0x3800de.observe(_0x9439ad, {
              attributes: true,
              attributeFilter: ["style", "class"]
            });
          }
        }
      } catch (_0x1f8b36) {}
      window.addEventListener("resize", _0x49c115);
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        setTimeout(_0x25b8f8, 700);
      });
    } else {
      setTimeout(_0x25b8f8, 700);
    }
  } catch (_0x26e253) {}
})();