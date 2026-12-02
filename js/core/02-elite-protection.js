/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/core/02-elite-protection.js
 * 中文文案: [EliteFrontend] ⚠️ 检测到 eval 被劫持, [EliteFrontend] ⚠️ eval 可能被替换, [EliteFrontend] ⚠️ 检测到 Function 被劫持, [EliteFrontend] ⚠️ Function 可能被替换, [EliteFrontend] ⚠️ 检测到, 被修改, [EliteFrontend] ⚠️ 检测到安全威胁:, [EliteFrontend] 🚨 安全威胁次数过多！, [EliteFrontend] ⚠️ 检测到窗口大小异常变化, [EliteFrontend] ✓ 前端安全监控已启动, [EliteFrontend] 🛡️ 初始化前端多层反调试模块 v, [EliteFrontend] ✓ 前端多层反调试模块已激活
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
const EliteFrontendProtection = (() => {
  'use strict';

  const _0x2f7a27 = "1.0.0";
  const _0x278613 = {
    enabled: true,
    checkInterval: 30000,
    devToolsSizeThreshold: 160,
    timingThreshold: 100,
    maxWarnings: 3,
    notifyMainProcess: true
  };
  const _0x4362aa = {
    initialized: false,
    warningCount: 0,
    devToolsOpen: false,
    lastCheckTime: 0
  };
  const _0x22ebec = {
    eval: window.eval,
    Function: window.Function,
    setTimeout: window.setTimeout,
    setInterval: window.setInterval
  };
  function _0x3cc0d8() {
    const _0x5bc79b = window.outerWidth - window.innerWidth > _0x278613.devToolsSizeThreshold;
    const _0x4d71a0 = window.outerHeight - window.innerHeight > _0x278613.devToolsSizeThreshold;
    return _0x5bc79b || _0x4d71a0;
  }
  function _0x3ab38a() {
    const _0x6727e = performance.now();
    const _0x5d83f8 = {
      get toString() {
        _0x4362aa.devToolsOpen = true;
        return "";
      }
    };
    console.log("%c", _0x5d83f8);
    console.clear();
    const _0x3fb134 = performance.now();
    if (_0x3fb134 - _0x6727e > 50) {
      return true;
    }
    return _0x4362aa.devToolsOpen;
  }
  function _0x24b5d2() {
    try {
      if (window.Firebug && window.Firebug.chrome && window.Firebug.chrome.isInitialized) {
        return true;
      }
      const _0x5e8a92 = new Image();
      Object.defineProperty(_0x5e8a92, "id", {
        get: function () {
          _0x4362aa.devToolsOpen = true;
          return "devtools-detector";
        }
      });
      console.log(_0x5e8a92);
      console.clear();
      return _0x4362aa.devToolsOpen;
    } catch (_0x2f18e2) {
      return false;
    }
  }
  function _0x273ea4() {
    try {
      if (window.eval !== _0x22ebec.eval) {
        console.warn("[EliteFrontend] ⚠️ 检测到 eval 被劫持");
        return true;
      }
      const _0x2badee = window.eval.toString();
      if (!_0x2badee.includes("[native code]")) {
        console.warn("[EliteFrontend] ⚠️ eval 可能被替换");
        return true;
      }
    } catch (_0x1c8f2c) {}
    return false;
  }
  function _0x113163() {
    try {
      if (window.Function !== _0x22ebec.Function) {
        console.warn("[EliteFrontend] ⚠️ 检测到 Function 被劫持");
        return true;
      }
      const _0x3c33b3 = window.Function.toString();
      if (!_0x3c33b3.includes("[native code]")) {
        console.warn("[EliteFrontend] ⚠️ Function 可能被替换");
        return true;
      }
    } catch (_0x416b07) {}
    return false;
  }
  function _0x560b80(_0x448184) {
    if (typeof _0x448184 !== "function") {
      return null;
    }
    try {
      const _0x1eab3c = _0x448184.toString();
      let _0x342c92 = 0;
      for (let _0x55bf96 = 0; _0x55bf96 < _0x1eab3c.length; _0x55bf96++) {
        const _0x8b9429 = _0x1eab3c.charCodeAt(_0x55bf96);
        _0x342c92 = (_0x342c92 << 5) - _0x342c92 + _0x8b9429;
        _0x342c92 = _0x342c92 & _0x342c92;
      }
      return _0x342c92.toString(16);
    } catch (_0x34212c) {
      return null;
    }
  }
  const _0x2b8347 = new Map();
  function _0x3cf1f4() {
    const _0x2d1b40 = [["JSON.parse", JSON.parse], ["JSON.stringify", JSON.stringify], ["Array.prototype.push", Array.prototype.push], ["Object.keys", Object.keys]];
    for (const [_0x41d855, _0xf2af4f] of _0x2d1b40) {
      const _0x19a4a9 = _0x560b80(_0xf2af4f);
      if (_0x19a4a9) {
        _0x2b8347.set(_0x41d855, _0x19a4a9);
      }
    }
  }
  function _0x3e96a1() {
    const _0x36caab = [];
    const _0x1b5113 = [["JSON.parse", JSON.parse], ["JSON.stringify", JSON.stringify], ["Array.prototype.push", Array.prototype.push], ["Object.keys", Object.keys]];
    for (const [_0x2baa56, _0x3b0519] of _0x1b5113) {
      const _0x591328 = _0x560b80(_0x3b0519);
      const _0x14c94c = _0x2b8347.get(_0x2baa56);
      if (_0x14c94c && _0x591328 !== _0x14c94c) {
        _0x36caab.push(_0x2baa56);
        console.warn("[EliteFrontend] ⚠️ 检测到 " + _0x2baa56 + " 被修改");
      }
    }
    if (_0x36caab.length > 0) {
      return _0x36caab;
    } else {
      return null;
    }
  }
  function _0x3ed3ed() {
    const _0x4a80a4 = {
      timestamp: Date.now(),
      devToolsSize: _0x3cc0d8(),
      devToolsElement: _0x24b5d2(),
      evalHijack: _0x273ea4(),
      functionHijack: _0x113163(),
      criticalFunctionsModified: _0x3e96a1()
    };
    const _0x1fdc97 = _0x4a80a4.devToolsSize || _0x4a80a4.devToolsElement || _0x4a80a4.evalHijack || _0x4a80a4.functionHijack || _0x4a80a4.criticalFunctionsModified;
    if (_0x1fdc97) {
      _0x2f3a36(_0x4a80a4);
    }
    _0x4362aa.lastCheckTime = Date.now();
    return _0x4a80a4;
  }
  function _0x2f3a36(_0x435a0b) {
    _0x4362aa.warningCount++;
    console.warn("[EliteFrontend] ⚠️ 检测到安全威胁:", _0x435a0b);
    if (_0x278613.notifyMainProcess && window.electronAPI && window.electronAPI.send) {
      try {
        window.electronAPI.send("elite-frontend-threat", {
          type: "frontend_threat_detected",
          results: _0x435a0b,
          warningCount: _0x4362aa.warningCount,
          timestamp: Date.now()
        });
      } catch (_0x4f7077) {}
    }
    if (_0x4362aa.warningCount >= _0x278613.maxWarnings) {
      console.error("[EliteFrontend] 🚨 安全威胁次数过多！");
    }
  }
  function _0x250d4c() {
    if (!_0x278613.enabled) {
      return;
    }
    _0x3ed3ed();
    setInterval(function () {
      _0x3ed3ed();
    }, _0x278613.checkInterval);
    window.addEventListener("resize", function () {
      setTimeout(function () {
        const _0x48d2a6 = _0x3cc0d8();
        if (_0x48d2a6 && !_0x4362aa.devToolsOpen) {
          console.warn("[EliteFrontend] ⚠️ 检测到窗口大小异常变化");
          _0x4362aa.devToolsOpen = true;
          _0x2f3a36({
            devToolsResize: true,
            timestamp: Date.now()
          });
        }
      }, 500);
    });
    console.log("[EliteFrontend] ✓ 前端安全监控已启动");
  }
  function _0x5125eb() {
    if (_0x4362aa.initialized) {
      return;
    }
    console.log("[EliteFrontend] 🛡️ 初始化前端多层反调试模块 v" + _0x2f7a27);
    _0x3cf1f4();
    _0x4362aa.initialized = true;
    console.log("[EliteFrontend] ✓ 前端多层反调试模块已激活");
  }
  return {
    VERSION: _0x2f7a27,
    init: _0x5125eb,
    startMonitoring: _0x250d4c,
    performFullCheck: _0x3ed3ed,
    getState: () => ({
      ..._0x4362aa
    }),
    isSecure: () => _0x4362aa.warningCount === 0
  };
})();
EliteFrontendProtection.init();
setTimeout(() => EliteFrontendProtection.startMonitoring(), 3000);