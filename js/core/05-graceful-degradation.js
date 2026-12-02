/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/core/05-graceful-degradation.js
 * 全局导出: GracefulDegradation
 * 中文文案: [Degradation] 记录威胁:, )，当前级别:, [Degradation] 降级级别变化:, 检测到异常行为，请确保您的使用符合服务条款。, 由于检测到可疑活动，部分功能已被限制。, 检测到严重异常行为，大部分功能已被限制。请联系客服。, 由于严重违规行为，服务已被暂停。请联系客服解除限制。, [Degradation] 警告:, [Degradation] 所有功能已被阻止, [Degradation] 尝试重置降级状态..., [Degradation] 异常行为监控已启动
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
const GracefulDegradation = (() => {
  const _0xa1065f = {
    level: 0,
    reasons: [],
    timestamp: Date.now(),
    actionsTaken: []
  };
  const _0x15cf8b = {
    threatThresholds: {
      warning: 1,
      restriction: 3,
      severe: 5,
      disable: 10
    },
    restrictions: {
      0: {
        playback: true,
        download: true,
        highQuality: true,
        offline: true
      },
      1: {
        playback: true,
        download: true,
        highQuality: true,
        offline: true,
        showWarning: true
      },
      2: {
        playback: true,
        download: false,
        highQuality: true,
        offline: false,
        showWarning: true,
        logActivity: true
      },
      3: {
        playback: true,
        download: false,
        highQuality: false,
        offline: false,
        showWarning: true,
        logActivity: true,
        requireVerification: true
      },
      4: {
        playback: false,
        download: false,
        highQuality: false,
        offline: false,
        showWarning: true,
        logActivity: true,
        requireVerification: true,
        blockAll: true
      }
    }
  };
  let _0x26d00e = 0;
  function _0x3d46b7(_0x1bfef8, _0x6566ee = "medium") {
    const _0x64f0c9 = {
      low: 0.5,
      medium: 1,
      high: 2,
      critical: 3
    };
    _0x26d00e += _0x64f0c9[_0x6566ee] || 1;
    _0xa1065f.reasons.push({
      type: _0x1bfef8,
      severity: _0x6566ee,
      timestamp: Date.now()
    });
    if (_0xa1065f.reasons.length > 50) {
      _0xa1065f.reasons = _0xa1065f.reasons.slice(-50);
    }
    _0x529f99();
    console.log("[Degradation] 记录威胁: " + _0x1bfef8 + " (" + _0x6566ee + ")，当前级别: " + _0xa1065f.level);
  }
  function _0x529f99() {
    const _0x58fa6b = _0x15cf8b.threatThresholds;
    if (_0x26d00e >= _0x58fa6b.disable) {
      _0x59b57a(4);
    } else if (_0x26d00e >= _0x58fa6b.severe) {
      _0x59b57a(3);
    } else if (_0x26d00e >= _0x58fa6b.restriction) {
      _0x59b57a(2);
    } else if (_0x26d00e >= _0x58fa6b.warning) {
      _0x59b57a(1);
    } else {
      _0x59b57a(0);
    }
  }
  function _0x59b57a(_0x37ec7e) {
    if (_0xa1065f.level !== _0x37ec7e) {
      const _0x1b0575 = _0xa1065f.level;
      _0xa1065f.level = _0x37ec7e;
      _0xa1065f.timestamp = Date.now();
      console.log("[Degradation] 降级级别变化: " + _0x1b0575 + " -> " + _0x37ec7e);
      _0x46583b(_0x37ec7e);
      window.dispatchEvent(new CustomEvent("degradation-level-changed", {
        detail: {
          oldLevel: _0x1b0575,
          newLevel: _0x37ec7e,
          restrictions: _0x50d1d1()
        }
      }));
    }
  }
  function _0x46583b(_0x1cf5e4) {
    const _0x405779 = _0x15cf8b.restrictions[_0x1cf5e4];
    if (_0x405779.showWarning && _0x1cf5e4 > 0) {
      _0x412a3a(_0x1cf5e4);
    }
    if (_0x405779.blockAll) {
      _0xf4dc01();
    }
    _0xa1065f.actionsTaken.push({
      action: "apply_restrictions",
      level: _0x1cf5e4,
      timestamp: Date.now()
    });
  }
  function _0x412a3a(_0x1f49b4) {
    const _0x512580 = {
      1: "检测到异常行为，请确保您的使用符合服务条款。",
      2: "由于检测到可疑活动，部分功能已被限制。",
      3: "检测到严重异常行为，大部分功能已被限制。请联系客服。",
      4: "由于严重违规行为，服务已被暂停。请联系客服解除限制。"
    };
    const _0xc7ed29 = _0x512580[_0x1f49b4] || _0x512580[1];
    if (typeof showToast === "function") {
      showToast(_0xc7ed29, "⚠️");
    }
    console.warn("[Degradation] 警告:", _0xc7ed29);
  }
  function _0xf4dc01() {
    console.error("[Degradation] 所有功能已被阻止");
    const _0x2f7db5 = removedBuiltinPlayback;
    if (_0x2f7db5) {
      _0x2f7db5.pause();
      _0x2f7db5.src = "";
    }
    if (window.CinemaSecurity && window.CinemaSecurity.PiracyReporter) {
      window.CinemaSecurity.PiracyReporter.reportImmediately({
        type: "full_block",
        reasons: _0xa1065f.reasons.slice(-10),
        threat_count: _0x26d00e
      });
    }
  }
  function _0x50d1d1() {
    return _0x15cf8b.restrictions[_0xa1065f.level] || _0x15cf8b.restrictions[0];
  }
  function _0x39a259(_0x3b2738) {
    const _0x1e7ac4 = _0x50d1d1();
    return _0x1e7ac4[_0x3b2738] !== false;
  }
  async function _0xd77ca3(_0x3e836b) {
    console.log("[Degradation] 尝试重置降级状态...");
    _0x26d00e = 0;
    _0xa1065f.level = 0;
    _0xa1065f.reasons = [];
    _0xa1065f.actionsTaken = [];
    _0xa1065f.timestamp = Date.now();
    return {
      success: true
    };
  }
  function _0x20cbea() {
    return {
      level: _0xa1065f.level,
      threatCount: _0x26d00e,
      reasons: _0xa1065f.reasons.slice(-10),
      restrictions: _0x50d1d1(),
      timestamp: _0xa1065f.timestamp
    };
  }
  function _0x172aa3() {
    setInterval(() => {
      if (window.CinemaSecurity && !window.CinemaSecurity.isSecure()) {
        _0x3d46b7("security_check_failed", "medium");
      }
    }, 300000);
    if (window.CinemaSecurity && window.CinemaSecurity.ClockTamperDetector) {
      const _0x3897f0 = window.CinemaSecurity.ClockTamperDetector;
      const _0x505fd4 = _0x3897f0.detectTampering.bind(_0x3897f0);
      _0x3897f0.detectTampering = function () {
        const _0x117931 = _0x505fd4();
        if (_0x117931.tampered) {
          _0x3d46b7("clock_tampering", "high");
        }
        return _0x117931;
      };
    }
    console.log("[Degradation] 异常行为监控已启动");
  }
  return {
    recordThreat: _0x3d46b7,
    setLevel: _0x59b57a,
    getCurrentRestrictions: _0x50d1d1,
    isFeatureAvailable: _0x39a259,
    reset: _0xd77ca3,
    getStatus: _0x20cbea,
    startMonitoring: _0x172aa3
  };
})();
window.GracefulDegradation = GracefulDegradation;