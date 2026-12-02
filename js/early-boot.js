/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/early-boot.js
 * 全局导出: __POLARIS_GPU_RENDERER__, __POLARIS_GFX_PROBE__, __polarisFxTier__, _showToast, __polarisWindowCorner__
 * IPC 命令: polaris-set-fx-tier
 * DOM 锚点: #posterWallContainer
 * 中文文案: 显卡渲染进程异常退出，完整特效可能闪烁；可在 设置→显示→界面特效 切换兼容模式, 显卡渲染进程异常退出，本次运行已自动切换为兼容特效, 自动, 完整, 兼容, 当前为软件渲染，完整特效可能闪烁或卡顿；可在 设置→显示→界面特效 切换兼容模式, 「图形兼容」已禁用 GPU 加速，界面特效已自动启用兼容模式, 检测到软件渲染，已自动启用兼容模式；安装显卡驱动后可恢复完整特效
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  try {
    document.getElementById("posterWallContainer").classList.add("active");
  } catch (_0x56f01f) {}
})();
(function () {
  var _0x518d39 = "polaris_fx_tier";
  var _0x1b3b7b = ["auto", "full", "lite"];
  var _0x169094 = "auto";
  var _0xf31775 = /swiftshader|software|llvmpipe|basic render/i;
  var _0x4f46a7 = "no-webgl";
  try {
    var _0x413b39 = document.createElement("canvas");
    var _0x2bf5d4 = _0x413b39.getContext("webgl") || _0x413b39.getContext("experimental-webgl");
    if (_0x2bf5d4) {
      var _0x39575e = _0x2bf5d4.getExtension("WEBGL_debug_renderer_info");
      _0x4f46a7 = String((_0x39575e ? _0x2bf5d4.getParameter(_0x39575e.UNMASKED_RENDERER_WEBGL) : _0x2bf5d4.getParameter(_0x2bf5d4.RENDERER)) || "") || "unknown";
    }
  } catch (_0x140260) {}
  window.__POLARIS_GPU_RENDERER__ = _0x4f46a7;
  try {
    localStorage.setItem("__polaris_gpu_renderer__", _0x4f46a7);
  } catch (_0x4f47fa) {}
  var _0x1ef999 = window.__POLARIS_GFX_PROBE__ && typeof window.__POLARIS_GFX_PROBE__ === "object" ? window.__POLARIS_GFX_PROBE__ : null;
  var _0x479ab8 = _0x1ef999 ? _0x1ef999.d3d11 : null;
  var _0x4f6bac = _0xf31775.test(_0x4f46a7);
  var _0x56dd28 = _0x1ef999 ? Number(_0x1ef999.featureLevel) || 0 : 0;
  var _0x2382ac = _0x1ef999 && _0x1ef999.gpuCompositingDisabled === true ? "gpu-disabled" : _0x479ab8 === false ? "no-d3d11" : _0x1ef999 && _0x1ef999.softwareAdapter === true ? "software-adapter" : _0x479ab8 === true && _0x56dd28 > 0 && _0x56dd28 < 40960 ? "d3d11-fl9" : _0x4f6bac ? "software-gl" : _0x4f46a7 === "no-webgl" ? "no-webgl" : "hardware";
  var _0x10c556 = _0x2382ac !== "hardware";
  function _0x4438ba() {
    try {
      var _0x3ba642 = localStorage.getItem(_0x518d39);
      if (_0x1b3b7b.indexOf(_0x3ba642) !== -1) {
        return _0x3ba642;
      } else {
        return _0x169094;
      }
    } catch (_0x29d777) {
      return _0x169094;
    }
  }
  function _0x287a22(_0x33ffda) {
    if (_0x33ffda === "full") {
      return "full";
    } else if (_0x33ffda === "lite") {
      return "lite";
    } else if (_0x10c556) {
      return "lite";
    } else {
      return "full";
    }
  }
  function _0x41a57(_0x35e56f) {
    var _0x19303c = _0x287a22(_0x35e56f);
    try {
      document.documentElement.classList.toggle("fx-lite", _0x19303c === "lite");
    } catch (_0x1ba33e) {}
    try {
      if (window.ipcRenderer && typeof window.ipcRenderer.invoke === "function") {
        window.ipcRenderer.invoke("polaris-set-fx-tier", _0x19303c).catch(function () {});
      }
    } catch (_0x16cd6f) {}
    return _0x19303c;
  }
  var _0x517942 = _0x4438ba();
  _0x41a57(_0x517942);
  var _0x2eb557 = window.__polarisFxTier__ = {
    get: _0x4438ba,
    effective: function () {
      return _0x287a22(_0x4438ba());
    },
    set: function (_0x174d6d) {
      if (_0x1b3b7b.indexOf(_0x174d6d) === -1) {
        _0x174d6d = _0x169094;
      }
      var _0x3eab4e = _0x287a22(_0x4438ba());
      try {
        localStorage.setItem(_0x518d39, _0x174d6d);
      } catch (_0xa5c4ca) {}
      var _0x5d71e2 = _0x41a57(_0x174d6d);
      try {
        document.dispatchEvent(new CustomEvent("polaris-fx-tier-change", {
          detail: {
            tier: _0x174d6d,
            effective: _0x5d71e2,
            changed: _0x3eab4e !== _0x5d71e2
          }
        }));
      } catch (_0x159cb1) {}
      return _0x5d71e2;
    },
    degrade: function (_0x35dc02) {
      if (_0x10c556) {
        return false;
      }
      var _0x21ab79 = _0x287a22(_0x4438ba());
      _0x10c556 = true;
      _0x2382ac = String(_0x35dc02 || "runtime");
      _0x2eb557.software = true;
      _0x2eb557.reason = _0x2382ac;
      var _0x35e4d3 = _0x41a57(_0x4438ba());
      try {
        document.dispatchEvent(new CustomEvent("polaris-fx-tier-change", {
          detail: {
            tier: _0x4438ba(),
            effective: _0x35e4d3,
            changed: _0x21ab79 !== _0x35e4d3
          }
        }));
      } catch (_0x381e66) {}
      try {
        var _0x152deb = _0x4438ba();
        if (_0x152deb !== "lite" && typeof window._showToast === "function") {
          window._showToast(_0x152deb === "full" ? "显卡渲染进程异常退出，完整特效可能闪烁；可在 设置→显示→界面特效 切换兼容模式" : "显卡渲染进程异常退出，本次运行已自动切换为兼容特效", "⚠️");
        }
      } catch (_0x4a68c8) {}
      return true;
    },
    software: _0x10c556,
    reason: _0x2382ac,
    renderer: _0x4f46a7,
    probe: _0x1ef999,
    TIERS: _0x1b3b7b.slice(),
    DEFAULT: _0x169094,
    LABEL: {
      auto: "自动",
      full: "完整",
      lite: "兼容"
    }
  };
  try {
    console.log("[fxtier] tier=" + _0x517942 + " effective=" + _0x287a22(_0x517942) + " reason=" + _0x2382ac + " renderer=" + _0x4f46a7 + " d3d11=" + _0x479ab8);
  } catch (_0x3bc879) {}
  try {
    var _0x7f8fd1 = window.__TAURI__ && window.__TAURI__.event;
    if (_0x7f8fd1 && typeof _0x7f8fd1.listen === "function") {
      _0x7f8fd1.listen("polaris-gpu-process-exited", function () {
        try {
          _0x2eb557.degrade("gpu-process-exited");
        } catch (_0x24d9c3) {}
      });
    }
  } catch (_0xc86f13) {}
  if (_0x10c556) {
    setTimeout(function () {
      try {
        if (typeof window._showToast !== "function") {
          return;
        }
        var _0x58bee8 = _0x4438ba();
        if (_0x58bee8 === "lite") {
          return;
        }
        window._showToast(_0x58bee8 === "full" ? "当前为软件渲染，完整特效可能闪烁或卡顿；可在 设置→显示→界面特效 切换兼容模式" : _0x2382ac === "gpu-disabled" ? "「图形兼容」已禁用 GPU 加速，界面特效已自动启用兼容模式" : "检测到软件渲染，已自动启用兼容模式；安装显卡驱动后可恢复完整特效", "⚠️");
      } catch (_0x55db45) {}
    }, 8000);
  }
})();
(function () {
  var _0x210c71 = "polaris_window_corner";
  var _0x50503f = ["css24", "system"];
  var _0x32ed85 = "css24";
  var _0x3c0531 = _0x50503f.indexOf(window.__POLARIS_WINDOW_CORNER__) !== -1 ? window.__POLARIS_WINDOW_CORNER__ : _0x32ed85;
  function _0x1d652() {
    try {
      var _0x488d6e = sessionStorage.getItem(_0x210c71);
      if (_0x50503f.indexOf(_0x488d6e) !== -1) {
        return _0x488d6e;
      }
    } catch (_0x261f74) {}
    return _0x3c0531;
  }
  function _0x5c6d44(_0x2a0b9a) {
    try {
      document.documentElement.classList.toggle("win-corner-css24", _0x2a0b9a === "css24");
    } catch (_0x4d6213) {}
  }
  _0x5c6d44(_0x1d652());
  window.__polarisWindowCorner__ = {
    get: _0x1d652,
    set: function (_0x2bef81) {
      if (_0x50503f.indexOf(_0x2bef81) === -1) {
        _0x2bef81 = _0x32ed85;
      }
      try {
        sessionStorage.setItem(_0x210c71, _0x2bef81);
      } catch (_0x29e28b) {}
      _0x5c6d44(_0x2bef81);
      return _0x2bef81;
    },
    STYLES: _0x50503f.slice(),
    DEFAULT: _0x32ed85
  };
})();