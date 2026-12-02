/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/onboarding-guide.js
 * 全局导出: cinemaResetOnboarding, _showToast
 * DOM 锚点: #onboardingStepIndicator, #onboardingTitle, #onboardingBackBtn, #onboardingNextBtn, #onboardingDoneBtn, #onboardingOverlay, #onboardingSkipBtn, #homeScreen, #agreementOverlay
 * 中文文案: 第, 步 / 共, 步, 欢迎使用 Polaris Player, 影视库配置, 云盘浏览器配置, 新手指引, 引导已重置
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  var _0x62e919 = "cinemaOS_onboarding_completed_v1";
  var _0x35033c = 3;
  var _0x2dc966 = 1;
  function _0x236abe() {
    try {
      return localStorage.getItem(_0x62e919) === "1";
    } catch (_0x33bcd5) {
      return false;
    }
  }
  function _0x297c27() {
    try {
      localStorage.setItem(_0x62e919, "1");
    } catch (_0x367362) {}
  }
  function _0x38ed34(_0x2c1318) {
    if (_0x2c1318 < 1) {
      _0x2c1318 = 1;
    }
    if (_0x2c1318 > _0x35033c) {
      _0x2c1318 = _0x35033c;
    }
    _0x2dc966 = _0x2c1318;
    var _0x1c7c89 = document.querySelectorAll("#onboardingOverlay .ob-page");
    for (var _0x3d7f3f = 0; _0x3d7f3f < _0x1c7c89.length; _0x3d7f3f++) {
      _0x1c7c89[_0x3d7f3f].classList.toggle("active", String(_0x2c1318) === _0x1c7c89[_0x3d7f3f].getAttribute("data-ob-page"));
    }
    var _0x1499f0 = document.querySelectorAll("#onboardingOverlay .ob-side-step");
    for (var _0x2e0787 = 0; _0x2e0787 < _0x1499f0.length; _0x2e0787++) {
      var _0x5a8fd8 = parseInt(_0x1499f0[_0x2e0787].getAttribute("data-ob-step"), 10);
      _0x1499f0[_0x2e0787].classList.toggle("active", _0x5a8fd8 === _0x2c1318);
      _0x1499f0[_0x2e0787].classList.toggle("done", _0x5a8fd8 < _0x2c1318);
    }
    var _0x27542c = document.getElementById("onboardingStepIndicator");
    if (_0x27542c) {
      _0x27542c.textContent = "第 " + _0x2c1318 + " 步 / 共 " + _0x35033c + " 步";
    }
    var _0x3b1cc3 = document.getElementById("onboardingTitle");
    if (_0x3b1cc3) {
      var _0x41ff2b = {
        1: "欢迎使用 Polaris Player",
        2: "影视库配置",
        3: "云盘浏览器配置"
      };
      _0x3b1cc3.textContent = _0x41ff2b[_0x2c1318] || "新手指引";
    }
    var _0xb98d31 = document.getElementById("onboardingBackBtn");
    var _0x46c18c = document.getElementById("onboardingNextBtn");
    var _0x494a12 = document.getElementById("onboardingDoneBtn");
    if (_0xb98d31) {
      _0xb98d31.style.display = _0x2c1318 > 1 ? "inline-block" : "none";
    }
    if (_0x46c18c) {
      _0x46c18c.style.display = _0x2c1318 < _0x35033c ? "inline-block" : "none";
    }
    if (_0x494a12) {
      _0x494a12.style.display = _0x2c1318 === _0x35033c ? "inline-block" : "none";
    }
    var _0x129b27 = document.querySelector("#onboardingOverlay .ob-content");
    if (_0x129b27) {
      _0x129b27.scrollTop = 0;
    }
  }
  function _0x1e4776() {
    var _0x5ad1d1 = document.getElementById("onboardingOverlay");
    if (!_0x5ad1d1) {
      return;
    }
    _0x38ed34(1);
    try {
      _0x5ad1d1.style.cssText = "position:fixed!important;top:0!important;right:0!important;bottom:0!important;left:0!important;z-index:2147483646!important;display:flex!important;align-items:center!important;justify-content:center!important;background:rgba(0,0,0,0.55)!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important;";
    } catch (_0xe39a71) {}
    _0x5ad1d1.classList.add("visible");
    _0x5ad1d1.setAttribute("aria-hidden", "false");
    try {
      document.body.style.overflow = "hidden";
    } catch (_0x59291a) {}
  }
  function _0x44c7f2() {
    var _0x1d79f5 = document.getElementById("onboardingOverlay");
    if (!_0x1d79f5) {
      return;
    }
    try {
      _0x1d79f5.style.cssText = "";
    } catch (_0x4373e5) {}
    _0x1d79f5.classList.remove("visible");
    _0x1d79f5.setAttribute("aria-hidden", "true");
    _0x297c27();
    try {
      document.body.style.overflow = "";
    } catch (_0x209911) {}
  }
  function _0x13e5ce() {
    var _0x37acc0 = document.getElementById("onboardingOverlay");
    if (!_0x37acc0 || _0x37acc0.__obBound) {
      return;
    }
    _0x37acc0.__obBound = true;
    var _0xfa1bef = document.getElementById("onboardingBackBtn");
    var _0x137a3f = document.getElementById("onboardingNextBtn");
    var _0x5cecb3 = document.getElementById("onboardingSkipBtn");
    var _0x253134 = document.getElementById("onboardingDoneBtn");
    if (_0xfa1bef) {
      _0xfa1bef.addEventListener("click", function () {
        _0x38ed34(_0x2dc966 - 1);
      });
    }
    if (_0x137a3f) {
      _0x137a3f.addEventListener("click", function () {
        _0x38ed34(_0x2dc966 + 1);
      });
    }
    if (_0x5cecb3) {
      _0x5cecb3.addEventListener("click", function () {
        _0x44c7f2();
      });
    }
    if (_0x253134) {
      _0x253134.addEventListener("click", function () {
        _0x44c7f2();
      });
    }
    var _0x1c664b = document.querySelectorAll("#onboardingOverlay .ob-side-step");
    for (var _0x4bd138 = 0; _0x4bd138 < _0x1c664b.length; _0x4bd138++) {
      _0x1c664b[_0x4bd138].addEventListener("click", function () {
        var _0x19a782 = parseInt(this.getAttribute("data-ob-step"), 10);
        if (!isNaN(_0x19a782)) {
          _0x38ed34(_0x19a782);
        }
      });
    }
    document.addEventListener("keydown", function (_0x312597) {
      if (_0x312597.key === "Escape" && _0x37acc0.classList.contains("visible")) {
        _0x44c7f2();
      }
    });
  }
  function _0xc31cb1() {
    _0x13e5ce();
    if (_0x236abe()) {
      return;
    }
    setTimeout(function () {
      try {
        var _0x239d3e = document.getElementById("homeScreen");
        if (_0x239d3e && _0x239d3e.classList.contains("hidden")) {
          setTimeout(_0xc31cb1, 3000);
          return;
        }
        var _0xfcf894 = document.querySelector(".license-overlay");
        if (_0xfcf894 && getComputedStyle(_0xfcf894).visibility === "visible") {
          return;
        }
        var _0x502925 = document.getElementById("agreementOverlay");
        if (_0x502925 && _0x502925.classList.contains("active")) {
          setTimeout(_0xc31cb1, 1500);
          return;
        }
      } catch (_0x4a4b50) {}
      if (_0x236abe()) {
        return;
      }
      _0x1e4776();
    }, 1200);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0xc31cb1, {
      once: true
    });
  } else {
    setTimeout(_0xc31cb1, 0);
  }
  window.cinemaResetOnboarding = function () {
    try {
      try {
        localStorage.removeItem(_0x62e919);
      } catch (_0x1913b7) {}
      _0x13e5ce();
      _0x1e4776();
      if (typeof window._showToast === "function") {
        window._showToast("引导已重置", "✓");
      }
    } catch (_0x4e5b04) {
      console.warn("[Onboarding] cinemaResetOnboarding 异常:", _0x4e5b04 && _0x4e5b04.message);
      if (typeof window._showToast === "function") {
        window._showToast("引导重置失败：" + (_0x4e5b04 && _0x4e5b04.message || "未知错误"), "⚠️");
      }
    }
  };
})();