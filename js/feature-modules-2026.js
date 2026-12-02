/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/feature-modules-2026.js
 * 全局导出: __LcbPagerApply
 * DOM 锚点: #libOrientationBtn, #libOrientationText, #libCardGrid, #libCategoryBrowser, #libRatioBtn, #libToolsRadial, #libToolsTrigger, #libFabBacktop
 * 中文文案: 竖屏, 横屏, 3列
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  var _0x967dd7 = {
    STORAGE_KEY: "libPosterOrientation_v1",
    applyState: function (_0x189514) {
      if (_0x189514) {
        document.body.classList.add("lib-portrait-mode");
      } else {
        document.body.classList.remove("lib-portrait-mode");
      }
      this.refreshMainCardImages();
      var _0x410acd = document.getElementById("libOrientationBtn");
      var _0x590a05 = document.getElementById("libOrientationText");
      if (_0x410acd) {
        if (_0x189514) {
          _0x410acd.classList.add("is-portrait");
        } else {
          _0x410acd.classList.remove("is-portrait");
        }
      }
      if (_0x590a05) {
        _0x590a05.textContent = _0x189514 ? "竖屏" : "横屏";
      }
      try {
        _0xee111f.syncLabel();
        _0xee111f.syncSkeletonColumns();
      } catch (_0x54a47c) {}
    },
    readState: function () {
      try {
        return localStorage.getItem(this.STORAGE_KEY) === "portrait";
      } catch (_0x592ec4) {
        return false;
      }
    },
    writeState: function (_0x5cd63d) {
      try {
        localStorage.setItem(this.STORAGE_KEY, _0x5cd63d ? "portrait" : "landscape");
      } catch (_0x3f911d) {}
    },
    refreshMainCardImages: function () {
      try {
        var _0xfef10a = document.body.classList.contains("lib-portrait-mode");
        var _0x2f4bd6 = document.getElementById("libCardGrid");
        if (_0x2f4bd6) {
          var _0x484edd = _0x2f4bd6.querySelectorAll(".lib-atv-card");
          _0x484edd.forEach(function (_0x26f5a9) {
            var _0x261663 = _0x26f5a9.querySelector(".lib-atv-card-bg-img");
            if (!_0x261663) {
              return;
            }
            var _0x74f243 = _0x26f5a9.dataset.poster || "";
            var _0x1b431c = _0x26f5a9.dataset.backdrop || "";
            var _0x136c41 = _0xfef10a ? _0x74f243 || _0x1b431c : _0x1b431c || _0x74f243;
            if (!_0x136c41) {
              return;
            }
            _0x261663.dataset.bgUrl = _0x136c41;
            if (_0x261663.classList.contains("lib-lazy-loaded") || !_0x261663.classList.contains("lib-lazy-bg")) {
              _0x261663.style.backgroundImage = "url('" + _0x136c41.replace(/'/g, "\\'") + "')";
              _0x261663.style.backgroundSize = "cover";
              _0x261663.style.backgroundPosition = "center";
            }
          });
        }
        var _0x19f1e9 = document.querySelectorAll(".lcb-grid .lcb-card, .lcb-sheet-grid .lcb-card");
        _0x19f1e9.forEach(function (_0x4ac7d2) {
          var _0x2a72c0 = _0x4ac7d2.querySelector(".lcb-card-image");
          if (!_0x2a72c0) {
            return;
          }
          if (_0x2a72c0.getAttribute("data-lcb-lazy-bg") === "1") {
            return;
          }
          var _0x3a9cdb = _0x4ac7d2.dataset.poster || "";
          var _0x301fc1 = _0x4ac7d2.dataset.backdrop || "";
          var _0x415fac = _0xfef10a ? _0x3a9cdb || _0x301fc1 : _0x301fc1 || _0x3a9cdb;
          if (!_0x415fac) {
            return;
          }
          _0x2a72c0.style.backgroundImage = "url('" + _0x415fac.replace(/'/g, "\\'") + "')";
        });
      } catch (_0x6f2a50) {}
    },
    init: function () {
      var _0x4d749f = this;
      this.applyState(this.readState());
      document.addEventListener("click", function (_0x224484) {
        var _0x6196ff = _0x224484.target && (_0x224484.target.id === "libOrientationBtn" ? _0x224484.target : _0x224484.target.closest && _0x224484.target.closest("#libOrientationBtn"));
        if (!_0x6196ff) {
          return;
        }
        var _0x149132 = !document.body.classList.contains("lib-portrait-mode");
        _0x4d749f.applyState(_0x149132);
        _0x4d749f.writeState(_0x149132);
      });
    }
  };
  var _0xee111f = {
    LAND: [{
      label: "3列",
      v: "3"
    }, {
      label: "4列",
      v: "4"
    }, {
      label: "5列",
      v: "5"
    }],
    PORT: [{
      label: "4列",
      v: "4"
    }, {
      label: "5列",
      v: "5"
    }, {
      label: "6列",
      v: "6"
    }],
    DEF_LAND: "4",
    DEF_PORT: "5",
    K_LAND: "cinema_lib_cols_landscape",
    K_PORT: "cinema_lib_cols_portrait",
    _isPortrait: function () {
      return document.body.classList.contains("lib-portrait-mode");
    },
    _idx: function (_0x3bdae3, _0x3cdc6e, _0x456fe0) {
      try {
        var _0x1ef59c = localStorage.getItem(_0x3cdc6e);
        for (var _0x287e6c = 0; _0x287e6c < _0x3bdae3.length; _0x287e6c++) {
          if (_0x3bdae3[_0x287e6c].v === _0x1ef59c) {
            return _0x287e6c;
          }
        }
      } catch (_0x116de3) {}
      for (var _0x390cae = 0; _0x390cae < _0x3bdae3.length; _0x390cae++) {
        if (_0x3bdae3[_0x390cae].v === _0x456fe0) {
          return _0x390cae;
        }
      }
      return 0;
    },
    apply: function () {
      try {
        document.body.style.setProperty("--lcb-cols-land", this.LAND[this._idx(this.LAND, this.K_LAND, this.DEF_LAND)].v);
        document.body.style.setProperty("--lcb-cols-port", this.PORT[this._idx(this.PORT, this.K_PORT, this.DEF_PORT)].v);
      } catch (_0x52073a) {}
      this.syncSkeletonColumns();
      this.syncLabel();
      try {
        if (typeof window.__LcbPagerApply === "function") {
          window.__LcbPagerApply(document.getElementById("libCategoryBrowser") || document);
        }
      } catch (_0x46ce06) {}
    },
    _iconSvg: function (_0x2b9aa1) {
      _0x2b9aa1 = parseInt(_0x2b9aa1, 10) || 4;
      var _0x51c0af = 2.5;
      var _0x3dca79 = 19;
      var _0x2f3685 = "";
      for (var _0x2ce126 = 1; _0x2ce126 < _0x2b9aa1; _0x2ce126++) {
        var _0x2653bc = (_0x51c0af + _0x3dca79 * _0x2ce126 / _0x2b9aa1).toFixed(2).replace(/\.?0+$/, "");
        _0x2f3685 += "<line x1=\"" + _0x2653bc + "\" y1=\"6\" x2=\"" + _0x2653bc + "\" y2=\"18\" stroke-width=\"2\" stroke-linecap=\"butt\"></line>";
      }
      return "<svg class=\"lib-ratio-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"2.4\"></rect>" + _0x2f3685 + "</svg>";
    },
    syncSkeletonColumns: function () {
      var _0x27a36f = this._isPortrait();
      var _0x35b529 = _0x27a36f ? this.PORT : this.LAND;
      var _0x340441 = _0x27a36f ? this.K_PORT : this.K_LAND;
      var _0x4371c7 = _0x27a36f ? this.DEF_PORT : this.DEF_LAND;
      var _0x4c5e02 = parseInt(_0x35b529[this._idx(_0x35b529, _0x340441, _0x4371c7)].v, 10) || (_0x27a36f ? 5 : 4);
      document.querySelectorAll(".lcb-skeleton .lcb-sk-grid").forEach(function (_0x2494ba) {
        var _0x5bcf4f = Array.prototype.filter.call(_0x2494ba.children, function (_0x549fdf) {
          return _0x549fdf.classList && _0x549fdf.classList.contains("lcb-sk-card");
        });
        while (_0x5bcf4f.length > _0x4c5e02) {
          var _0x255806 = _0x5bcf4f.pop();
          if (_0x255806.parentNode === _0x2494ba) {
            _0x2494ba.removeChild(_0x255806);
          }
        }
        while (_0x5bcf4f.length < _0x4c5e02) {
          var _0x5ec243 = document.createElement("div");
          _0x5ec243.className = "lcb-sk-card";
          _0x2494ba.appendChild(_0x5ec243);
          _0x5bcf4f.push(_0x5ec243);
        }
      });
    },
    syncLabel: function () {
      var _0x26b5c1 = document.getElementById("libRatioBtn");
      if (!_0x26b5c1) {
        return;
      }
      var _0x2e7498 = this._isPortrait();
      var _0x58ea1b = _0x2e7498 ? this.PORT : this.LAND;
      var _0x46bf7a = _0x2e7498 ? this.K_PORT : this.K_LAND;
      var _0x22f645 = _0x2e7498 ? this.DEF_PORT : this.DEF_LAND;
      _0x26b5c1.innerHTML = this._iconSvg(_0x58ea1b[this._idx(_0x58ea1b, _0x46bf7a, _0x22f645)].v);
    },
    cycle: function () {
      var _0x3bae67 = this._isPortrait();
      var _0x27ed61 = _0x3bae67 ? this.PORT : this.LAND;
      var _0x95c205 = _0x3bae67 ? this.K_PORT : this.K_LAND;
      var _0x32cbfc = _0x3bae67 ? this.DEF_PORT : this.DEF_LAND;
      var _0x2cd4d8 = (this._idx(_0x27ed61, _0x95c205, _0x32cbfc) + 1) % _0x27ed61.length;
      try {
        localStorage.setItem(_0x95c205, _0x27ed61[_0x2cd4d8].v);
      } catch (_0x55a5ca) {}
      this.apply();
    },
    init: function () {
      var _0x32ee73 = this;
      this.apply();
      document.addEventListener("click", function (_0x2881be) {
        var _0x447529 = _0x2881be.target && (_0x2881be.target.id === "libRatioBtn" ? _0x2881be.target : _0x2881be.target.closest && _0x2881be.target.closest("#libRatioBtn"));
        if (!_0x447529) {
          return;
        }
        _0x2881be.stopPropagation();
        _0x32ee73.cycle();
      });
    }
  };
  var _0x3bf935 = {
    init: function () {
      document.addEventListener("click", function (_0x2d92e7) {
        var _0x5544de = document.getElementById("libToolsRadial");
        if (!_0x5544de) {
          return;
        }
        var _0x15cd6d = _0x2d92e7.target && (_0x2d92e7.target.id === "libToolsTrigger" ? _0x2d92e7.target : _0x2d92e7.target.closest && _0x2d92e7.target.closest("#libToolsTrigger"));
        if (_0x15cd6d) {
          _0x2d92e7.stopPropagation();
          var _0x55015c = _0x5544de.classList.toggle("is-open");
          _0x15cd6d.setAttribute("aria-expanded", _0x55015c ? "true" : "false");
          return;
        }
        if (!_0x5544de.contains(_0x2d92e7.target)) {
          _0x5544de.classList.remove("is-open");
          var _0x48bacd = document.getElementById("libToolsTrigger");
          if (_0x48bacd) {
            _0x48bacd.setAttribute("aria-expanded", "false");
          }
        }
      });
    }
  };
  var _0x37a446 = {
    SCROLL_THRESHOLD: 400,
    fabEl: null,
    scrollContainer: null,
    getScrollTop: function () {
      if (!this.scrollContainer) {
        return 0;
      }
      return this.scrollContainer.scrollTop || 0;
    },
    updateVisibility: function () {
      if (!this.fabEl) {
        return;
      }
      var _0x475602 = this.getScrollTop();
      if (_0x475602 > this.SCROLL_THRESHOLD) {
        this.fabEl.classList.add("is-visible");
      } else {
        this.fabEl.classList.remove("is-visible");
      }
    },
    scrollToTop: function () {
      if (!this.scrollContainer) {
        return;
      }
      try {
        this.scrollContainer.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      } catch (_0x2ab5eb) {
        this.scrollContainer.scrollTop = 0;
      }
    },
    init: function () {
      var _0x24db7a = this;
      var _0x20bd5d = 0;
      var _0x15aa7a = 40;
      function _0x5b622b() {
        _0x20bd5d++;
        _0x24db7a.fabEl = document.getElementById("libFabBacktop");
        _0x24db7a.scrollContainer = document.querySelector(".pw-library-page");
        if (_0x24db7a.fabEl && _0x24db7a.scrollContainer) {
          _0x24db7a.fabEl.addEventListener("click", function () {
            _0x24db7a.scrollToTop();
          });
          _0x24db7a.scrollContainer.addEventListener("scroll", function () {
            _0x24db7a.updateVisibility();
          }, {
            passive: true
          });
          _0x24db7a.updateVisibility();
        } else if (_0x20bd5d < _0x15aa7a) {
          setTimeout(_0x5b622b, 250);
        }
      }
      if (document.readyState === "complete" || document.readyState === "interactive") {
        setTimeout(_0x5b622b, 0);
      } else {
        document.addEventListener("DOMContentLoaded", _0x5b622b, {
          once: true
        });
      }
    }
  };
  try {} catch (_0xd531f5) {
    console.warn("[WallHint] init failed:", _0xd531f5);
  }
  try {
    _0xee111f.init();
  } catch (_0x3e8f2b) {
    console.warn("[Ratio] init failed:", _0x3e8f2b);
  }
  try {
    _0x967dd7.init();
  } catch (_0x2078b) {
    console.warn("[Orientation] init failed:", _0x2078b);
  }
  try {
    _0x3bf935.init();
  } catch (_0x526087) {
    console.warn("[RadialTools] init failed:", _0x526087);
  }
  try {
    _0x37a446.init();
  } catch (_0x4cc78a) {
    console.warn("[BackToTop] init failed:", _0x4cc78a);
  }
})();