/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/core/06-security-status-ui.js
 * 全局导出: SecurityStatusUI
 * DOM 锚点: #securityStatusContainer, #securityStatusBadge, #securityStatusIcon, #securityStatusText, #qualityLimitBadge, #qualityLimitText
 * 中文文案: 安全验证通过, 检测到异常行为, 功能受限, 画质已降级, 服务已暂停, [SecurityStatusUI] DOM元素未就绪, 最高, [SecurityStatusUI] 状态更新: 级别, 播放权限受限, [SecurityStatusUI] 事件监听已启动
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
const SecurityStatusUI = (() => {
  const _0x4de1fc = {
    0: {
      class: "status-normal",
      text: "安全验证通过",
      icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z\"/></svg>",
      qualityLimit: null,
      autoHide: true,
      hideDelay: 5000
    },
    1: {
      class: "status-warning",
      text: "检测到异常行为",
      icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z\"/></svg>",
      qualityLimit: null,
      autoHide: false
    },
    2: {
      class: "status-degraded",
      text: "功能受限",
      icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z\"/></svg>",
      qualityLimit: "1080P",
      autoHide: false
    },
    3: {
      class: "status-degraded",
      text: "画质已降级",
      icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM4 12c0-4.42 3.58-8 8-8 1.85 0 3.55.63 4.9 1.69L5.69 16.9C4.63 15.55 4 13.85 4 12zm8 8c-1.85 0-3.55-.63-4.9-1.69L18.31 7.1C19.37 8.45 20 10.15 20 12c0 4.42-3.58 8-8 8z\"/></svg>",
      qualityLimit: "720P",
      autoHide: false
    },
    4: {
      class: "status-critical",
      text: "服务已暂停",
      icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z\"/></svg>",
      qualityLimit: "480P",
      autoHide: false
    }
  };
  let _0xf72cbf = null;
  let _0x12d920 = 0;
  let _0xdc0a8f = false;
  function _0x3561d6() {
    return {
      container: document.getElementById("securityStatusContainer"),
      badge: document.getElementById("securityStatusBadge"),
      icon: document.getElementById("securityStatusIcon"),
      text: document.getElementById("securityStatusText"),
      qualityBadge: document.getElementById("qualityLimitBadge"),
      qualityText: document.getElementById("qualityLimitText")
    };
  }
  function _0x559d0f(_0x347367) {
    const _0x407aa9 = _0x3561d6();
    if (!_0x407aa9.container || !_0x407aa9.badge) {
      console.warn("[SecurityStatusUI] DOM元素未就绪");
      return;
    }
    const _0x2cbf2a = _0x4de1fc[_0x347367] || _0x4de1fc[0];
    _0x12d920 = _0x347367;
    if (_0xf72cbf) {
      clearTimeout(_0xf72cbf);
      _0xf72cbf = null;
    }
    _0x407aa9.badge.className = "security-status-badge " + _0x2cbf2a.class;
    if (_0x407aa9.icon) {
      if (!window.PolarisSolid || !window.PolarisSolid.routeSecurityStatusIcon || !window.PolarisSolid.routeSecurityStatusIcon(_0x407aa9.icon, _0x2cbf2a.icon)) {
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x407aa9.icon, _0x2cbf2a.icon, "set", "I_SECURITY_UI")) {
          _0x407aa9.icon.innerHTML = _0x2cbf2a.icon;
        }
      }
    }
    if (_0x407aa9.text) {
      _0x407aa9.text.textContent = _0x2cbf2a.text;
    }
    if (_0x407aa9.qualityBadge && _0x407aa9.qualityText) {
      if (_0x2cbf2a.qualityLimit) {
        _0x407aa9.qualityText.textContent = "最高 " + _0x2cbf2a.qualityLimit;
        _0x407aa9.qualityBadge.style.display = "inline-flex";
      } else {
        _0x407aa9.qualityBadge.style.display = "none";
      }
    }
    _0x23d457();
    if (_0x2cbf2a.autoHide) {
      _0xf72cbf = setTimeout(() => {
        _0x316ac0();
      }, _0x2cbf2a.hideDelay || 5000);
    }
    console.log("[SecurityStatusUI] 状态更新: 级别" + _0x347367 + " - " + _0x2cbf2a.text);
  }
  function _0x23d457() {
    const _0x13a927 = _0x3561d6();
    if (_0x13a927.container) {
      _0x13a927.container.classList.add("visible");
      _0x13a927.container.classList.remove("hidden");
      _0xdc0a8f = true;
    }
  }
  function _0x316ac0() {
    const _0x4ca680 = _0x3561d6();
    if (_0x4ca680.container) {
      _0x4ca680.container.classList.remove("visible");
      _0xdc0a8f = false;
    }
  }
  function _0xa2c653() {
    const _0x3063af = _0x3561d6();
    if (_0x3063af.container) {
      _0x3063af.container.classList.add("hidden");
      _0x3063af.container.classList.remove("visible");
      _0xdc0a8f = false;
    }
  }
  function _0x440b20(_0x4f6f21, _0x54e9e0) {
    const _0x2755bb = _0x3561d6();
    if (!_0x2755bb.container || !_0x2755bb.badge) {
      return;
    }
    if (_0x4f6f21) {
      _0x559d0f(0);
    } else {
      _0x2755bb.badge.className = "security-status-badge status-critical";
      if (_0x2755bb.icon) {
        const _0x4de1ae = "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z\"/></svg>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeSecurityStatusIcon || !window.PolarisSolid.routeSecurityStatusIcon(_0x2755bb.icon, _0x4de1ae)) {
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2755bb.icon, _0x4de1ae, "set", "I_SECURITY_UI")) {
            _0x2755bb.icon.innerHTML = _0x4de1ae;
          }
        }
      }
      if (_0x2755bb.text) {
        _0x2755bb.text.textContent = _0x54e9e0 || "播放权限受限";
      }
      _0x23d457();
    }
  }
  function _0x107b4d() {
    window.addEventListener("degradation-level-changed", _0x45f7ac => {
      const {
        newLevel: _0x45fb99,
        restrictions: _0x545f23
      } = _0x45f7ac.detail;
      _0x559d0f(_0x45fb99);
      if (!_0x545f23.highQuality) {
        const _0x25f33f = _0x3561d6();
        if (_0x25f33f.qualityBadge) {
          _0x25f33f.qualityBadge.style.display = "inline-flex";
        }
      }
    });
    window.addEventListener("playback-permission-result", _0x39015e => {
      const {
        permitted: _0x382697,
        reason: _0x573683,
        restrictions: _0x1ad765
      } = _0x39015e.detail;
      _0x440b20(_0x382697, _0x573683);
    });
    window.addEventListener("video-play-started", () => {
      if (_0x12d920 === 0) {
        _0x559d0f(0);
      }
    });
    console.log("[SecurityStatusUI] 事件监听已启动");
  }
  function _0x540289() {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => {
        _0x107b4d();
        setTimeout(() => _0x559d0f(0), 1000);
      });
    } else {
      _0x107b4d();
      setTimeout(() => _0x559d0f(0), 1000);
    }
  }
  return {
    updateDisplay: _0x559d0f,
    show: _0x23d457,
    hide: _0x316ac0,
    hideCompletely: _0xa2c653,
    showPlaybackPermission: _0x440b20,
    init: _0x540289,
    getLevel: () => _0x12d920,
    isVisible: () => _0xdc0a8f
  };
})();
window.SecurityStatusUI = SecurityStatusUI;
SecurityStatusUI.init();
setTimeout(() => GracefulDegradation.startMonitoring(), 3000);