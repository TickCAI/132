/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/core/04-playback-permission.js
 * 全局导出: _deviceBlocked, _blockReason, PlaybackPermissionController
 * 中文文案: [PlaybackPermission] 播放权限控制已初始化, 设备已被封禁, [PlaybackPermission] 安全检查未通过, [PlaybackPermission] 权限检查错误:, [PlaybackPermission] 服务器验证失败，降级到本地验证, [PlaybackPermission] 播放被阻止:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
const PlaybackPermissionController = (() => {
  let _0xf50a80 = {
    isAuthorized: false,
    authLevel: "none",
    deviceVerified: false,
    sessionValid: false,
    lastCheck: 0,
    checkInterval: 60000,
    failureCount: 0,
    maxFailures: 3
  };
  let _0x37fce4 = null;
  function _0x2cfaa3(_0x59a852) {
    _0x37fce4 = _0x59a852;
    console.log("[PlaybackPermission] 播放权限控制已初始化");
  }
  async function _0x22c0bc(_0x1c2751 = "normal") {
    const _0x1610c1 = Date.now();
    if (window._deviceBlocked) {
      return {
        allowed: false,
        reason: "device_blocked",
        message: window._blockReason || "设备已被封禁"
      };
    }
    if (_0xf50a80.isAuthorized && _0x1610c1 - _0xf50a80.lastCheck < _0xf50a80.checkInterval) {
      return {
        allowed: true,
        reason: "cached"
      };
    }
    try {
      const _0x20c0b6 = localStorage.getItem("cinema_device_id_hw_v1");
      if (!_0x20c0b6) {
        return {
          allowed: false,
          reason: "no_device_id"
        };
      }
      const _0x2a3ebb = localStorage.getItem("cinema_device_blocked_v1");
      if (_0x2a3ebb) {
        try {
          const _0x48946c = JSON.parse(_0x2a3ebb);
          if (_0x48946c.blocked && _0x48946c.timestamp && Date.now() - _0x48946c.timestamp < 86400000) {
            window._deviceBlocked = true;
            window._blockReason = _0x48946c.reason;
            if (typeof showBlockedScreen === "function") {
              showBlockedScreen(_0x48946c.reason);
            }
            return {
              allowed: false,
              reason: "device_blocked",
              message: _0x48946c.reason
            };
          }
        } catch (_0xd21f9d) {}
      }
      const _0x3d2456 = localStorage.getItem("cinema_vip_v2");
      let _0x2cc1c9 = null;
      if (_0x3d2456) {
        try {
          _0x2cc1c9 = JSON.parse(_0x3d2456);
        } catch (_0x1816a9) {}
      }
      if (!CinemaSecurity.isSecure()) {
        _0xf50a80.failureCount++;
        console.warn("[PlaybackPermission] 安全检查未通过");
        if (_0xf50a80.failureCount >= _0xf50a80.maxFailures) {
          return {
            allowed: false,
            reason: "security_violation"
          };
        }
      }
      if (_0x37fce4) {
        const _0x5e91b4 = await _0x433f98(_0x20c0b6, _0x2cc1c9);
        if (!_0x5e91b4.allowed) {
          return _0x5e91b4;
        }
      }
      const _0x27269f = _0x37f776(_0x2cc1c9, _0x1c2751);
      if (_0x27269f.allowed) {
        _0xf50a80.isAuthorized = true;
        _0xf50a80.lastCheck = _0x1610c1;
        _0xf50a80.failureCount = 0;
      }
      return _0x27269f;
    } catch (_0x68a555) {
      console.error("[PlaybackPermission] 权限检查错误:", _0x68a555);
      return {
        allowed: false,
        reason: "check_error",
        error: _0x68a555.message
      };
    }
  }
  function _0x37f776(_0x3abcc4, _0x341028) {
    if (_0x341028 === "free") {
      return {
        allowed: true,
        reason: "free_content",
        authLevel: "none"
      };
    }
    if (_0x3abcc4 && _0x3abcc4.isPro) {
      const _0x9d2a52 = _0x3abcc4.expireAt || _0x3abcc4.pro_expire_at;
      if (_0x9d2a52 && _0x9d2a52 > Date.now()) {
        _0xf50a80.authLevel = "premium";
        return {
          allowed: true,
          reason: "vip_active",
          authLevel: "premium"
        };
      }
    }
    const _0x28371b = localStorage.getItem("cinema_trial_v2");
    if (_0x28371b) {
      try {
        const _0x258106 = JSON.parse(_0x28371b);
        if (_0x258106.remaining > 0) {
          _0xf50a80.authLevel = "trial";
          return {
            allowed: true,
            reason: "trial_active",
            authLevel: "trial",
            remaining: _0x258106.remaining
          };
        }
      } catch (_0x44dd59) {}
    }
    if (_0x341028 === "premium") {
      return {
        allowed: false,
        reason: "vip_required",
        authLevel: "none"
      };
    }
    return {
      allowed: true,
      reason: "basic_content",
      authLevel: "basic"
    };
  }
  async function _0x433f98(_0x2497e3, _0x257b15) {
    try {
      const _0x4fc083 = {
        device_id: _0x2497e3,
        vip_info: _0x257b15 ? {
          isPro: _0x257b15.isPro,
          expireAt: _0x257b15.expireAt
        } : null
      };
      let _0x127ead = null;
      if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.secureApiCall) {
        _0x127ead = await window.electronAPI.proGuard.secureApiCall("/api/security/session/validate", "POST", _0x4fc083, null);
      } else {
        const _0x252c16 = await fetch(_0x37fce4 + "/api/security/session/validate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(_0x4fc083)
        });
        _0x127ead = await _0x252c16.json();
      }
      if (_0x127ead.success && _0x127ead.valid) {
        _0xf50a80.sessionValid = true;
        _0xf50a80.deviceVerified = true;
        return {
          allowed: true,
          reason: "server_verified"
        };
      } else {
        return {
          allowed: false,
          reason: _0x127ead.error || "server_rejected"
        };
      }
    } catch (_0x22e477) {
      console.warn("[PlaybackPermission] 服务器验证失败，降级到本地验证");
      return {
        allowed: true,
        reason: "offline_fallback"
      };
    }
  }
  function _0x333dc8(_0x434384, _0x47e166) {
    const _0x3741c6 = _0x434384.play.bind(_0x434384);
    _0x434384.play = async function () {
      const _0x4f6ca7 = await _0x22c0bc();
      if (_0x4f6ca7.allowed) {
        return _0x3741c6();
      } else {
        console.warn("[PlaybackPermission] 播放被阻止:", _0x4f6ca7.reason);
        const _0xe3270f = new CustomEvent("playback-blocked", {
          detail: _0x4f6ca7
        });
        _0x434384.dispatchEvent(_0xe3270f);
        if (_0x47e166) {
          _0x47e166(_0x4f6ca7);
        }
        return Promise.reject(new Error("Playback not permitted: " + _0x4f6ca7.reason));
      }
    };
  }
  function _0x2b9899() {
    _0xf50a80 = {
      isAuthorized: false,
      authLevel: "none",
      deviceVerified: false,
      sessionValid: false,
      lastCheck: 0,
      checkInterval: 60000,
      failureCount: 0,
      maxFailures: 3
    };
  }
  function _0x150516() {
    return {
      ..._0xf50a80
    };
  }
  return {
    init: _0x2cfaa3,
    checkPermission: _0x22c0bc,
    interceptPlayback: _0x333dc8,
    reset: _0x2b9899,
    getStatus: _0x150516
  };
})();
window.PlaybackPermissionController = PlaybackPermissionController;