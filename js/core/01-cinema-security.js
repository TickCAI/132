/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/core/01-cinema-security.js
 * 全局导出: eval
 * 中文文案: [Security] 时钟篡改检测已初始化, [Security] 服务器时间同步完成，偏移:, [Security] 服务器时间同步失败:, [Security] 🕐 检测到时钟篡改:, [Security] 检测到多实例运行, [Security] 检测到可疑行为:, [Security] 严重安全威胁！, [Security] localStorage写入:, [Security] 可疑的localStorage写入！, [Security] eval被调用, [Security] 🔐 前端安全模块已启动 (v, [Security] 盗版检测上报系统已初始化
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
const CinemaSecurity = (() => {
  const _0x31672f = "3.0.0";
  let _0x414cd7 = 0;
  let _0x1bd4a6 = true;
  let _0x2a7021 = Date.now();
  let _0x35e1d = 0;
  function _0x2089bb() {
    const _0xf2b423 = window.outerWidth - window.innerWidth;
    const _0x1d91cd = window.outerHeight - window.innerHeight;
    return _0xf2b423 > 160 || _0x1d91cd > 160;
  }
  function _0x2a2d59() {
    const _0x1c9a92 = performance.now();
    for (let _0xba2542 = 0; _0xba2542 < 10; _0xba2542++) {
      console.log("%c", "color: transparent");
    }
    return performance.now() - _0x1c9a92 > 50;
  }
  async function _0x2b40e2() {
    const _0xa7280 = performance.now();
    debugger;
    return performance.now() - _0xa7280 > 100;
  }
  function _0x73381e() {
    const _0xc436b = [JSON.parse, JSON.stringify, localStorage.getItem, localStorage.setItem, fetch, XMLHttpRequest];
    for (const _0x5ebe5e of _0xc436b) {
      if (_0x5ebe5e && !_0x5ebe5e.toString().includes("[native code]")) {
        return false;
      }
    }
    return true;
  }
  function _0x154bd2() {
    const _0x555107 = Date.now();
    const _0x144a42 = _0x555107 - _0x2a7021;
    if (_0x144a42 < -1000 || _0x144a42 > 3600000) {
      _0x35e1d++;
      return true;
    }
    _0x2a7021 = _0x555107;
    return false;
  }
  const _0x2609da = {
    serverTimeOffset: 0,
    lastServerSync: 0,
    syncInterval: 300000,
    async init(_0xc16d3) {
      if (_0xc16d3) {
        await this.syncServerTime(_0xc16d3);
      }
      this.startMonitoring();
      console.log("[Security] 时钟篡改检测已初始化");
    },
    async syncServerTime(_0x3d205a) {
      try {
        const _0x508c72 = Date.now();
        const _0x593ecc = await fetch(_0x3d205a + "/api/time", {
          method: "GET"
        });
        const _0xf1f720 = await _0x593ecc.json();
        const _0x3c182a = _0xf1f720.timestamp || _0xf1f720.time || Date.now();
        const _0x5b6152 = Date.now() - _0x508c72;
        this.serverTimeOffset = _0x3c182a - _0x508c72 - _0x5b6152 / 2;
        this.lastServerSync = Date.now();
        console.log("[Security] 服务器时间同步完成，偏移:", this.serverTimeOffset, "ms");
        return true;
      } catch (_0x19f50a) {
        console.log("[Security] 服务器时间同步失败:", _0x19f50a.message);
        return false;
      }
    },
    detectTampering() {
      const _0x1db0cb = {
        tampered: false,
        reasons: []
      };
      const _0x49aff8 = Date.now();
      const _0x20012a = performance.now();
      const _0x1cdd77 = performance.timeOrigin;
      const _0x395d1e = _0x1cdd77 + _0x20012a;
      const _0xe10464 = Math.abs(_0x49aff8 - _0x395d1e);
      if (_0xe10464 > 5000) {
        _0x1db0cb.tampered = true;
        _0x1db0cb.reasons.push("date_performance_drift");
      }
      const _0x2c6ff9 = Date.now();
      if (_0x2c6ff9 < _0x2a7021 - 1000) {
        _0x1db0cb.tampered = true;
        _0x1db0cb.reasons.push("time_reversal");
      }
      const _0x2c0820 = _0x2c6ff9 - _0x2a7021;
      if (_0x2c0820 > 3600000) {
        _0x1db0cb.tampered = true;
        _0x1db0cb.reasons.push("time_jump");
      }
      if (this.lastServerSync > 0) {
        const _0x432b14 = this.serverTimeOffset;
        const _0xf1894c = Date.now() - (this.lastServerSync + (Date.now() - this.lastServerSync));
        const _0xba1e29 = Math.abs(_0xf1894c - _0x432b14);
        if (_0xba1e29 > 60000) {
          _0x1db0cb.tampered = true;
          _0x1db0cb.reasons.push("server_time_drift");
        }
      }
      _0x2a7021 = _0x2c6ff9;
      if (_0x1db0cb.tampered) {
        _0x35e1d++;
        console.warn("[Security] 🕐 检测到时钟篡改:", _0x1db0cb.reasons);
        this.reportTampering(_0x1db0cb);
      }
      return _0x1db0cb;
    },
    reportTampering(_0x4d3e69) {
      if (window.electronAPI && window.electronAPI.security) {
        window.electronAPI.security.reportEvent({
          type: "clock_tampering",
          reasons: _0x4d3e69.reasons,
          timestamp: Date.now(),
          timeAnomalies: _0x35e1d
        });
      }
    },
    startMonitoring() {
      setInterval(() => {
        this.detectTampering();
      }, 300000);
      setInterval(() => {
        if (window.API_BASE) {
          this.syncServerTime(window.API_BASE);
        }
      }, 1800000);
    },
    getCorrectedTime() {
      return Date.now() + this.serverTimeOffset;
    }
  };
  function _0x1c04ad() {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {}
      if (window.performance && window.performance.now) {
        const _0x30f05b = [];
        for (let _0x3529d8 = 0; _0x3529d8 < 5; _0x3529d8++) {
          const _0xdc4399 = performance.now();
          document.body.offsetHeight;
          _0x30f05b.push(performance.now() - _0xdc4399);
        }
        const _0x5ad9b2 = _0x30f05b.reduce((_0x249501, _0x725968) => _0x249501 + _0x725968, 0) / _0x30f05b.length;
        return _0x5ad9b2 > 50;
      }
    } catch (_0xa37035) {}
    return false;
  }
  function _0x4ce9c3() {
    try {
      const _0x35404b = "cinema_instance_" + Date.now();
      const _0x443a99 = new BroadcastChannel("cinema_security");
      _0x443a99.onmessage = _0x19b7c8 => {
        if (_0x19b7c8.data.type === "instance_check") {
          console.warn("[Security] 检测到多实例运行");
          if (window.electronAPI && window.electronAPI.security) {
            window.electronAPI.security.reportEvent({
              type: "multi_instance",
              timestamp: Date.now()
            });
          }
        }
      };
      _0x443a99.postMessage({
        type: "instance_check",
        id: _0x35404b
      });
    } catch (_0x23fbcf) {}
  }
  function _0x2cb6c1() {
    const _0xf6ec89 = [window.navigator.webdriver, window.document.__selenium_unwrapped, window.document.__webdriver_evaluate, window.document.__webdriver_script_function, window.document.__webdriver_script_func, window.document.__webdriver_script_fn, window.document.$cdc_asdjflasutopfhvcZLmcfl_, window.document.$chrome_asyncScriptInfo, window._Selenium_IDE_Recorder, window._selenium, window.callSelenium, window.__nightmare, window.phantom, window.callPhantom];
    return _0xf6ec89.some(Boolean);
  }
  function _0x19afa2() {
    try {
      const _0x2fdfad = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (_0x2fdfad && _0x2fdfad.type === "proxy") {
        return true;
      }
    } catch (_0x3d6eba) {}
    return false;
  }
  async function _0x1c01ac() {
    const _0x4d0aac = {
      devtools_size: _0x2089bb(),
      console_timing: _0x2a2d59(),
      native_tampering: !_0x73381e(),
      time_anomaly: _0x154bd2(),
      webdriver: _0x2cb6c1(),
      proxy: _0x19afa2()
    };
    const _0x23b630 = Object.values(_0x4d0aac).some(Boolean);
    if (_0x23b630) {
      _0x414cd7++;
      console.warn("[Security] 检测到可疑行为:", _0x4d0aac);
      if (window.electronAPI && window.electronAPI.security) {
        window.electronAPI.security.reportEvent({
          type: "security_threat",
          threats: _0x4d0aac,
          timestamp: Date.now()
        });
      }
      if (_0x4d0aac.webdriver || _0x4d0aac.native_tampering) {
        console.error("[Security] 严重安全威胁！");
      }
    }
    return !_0x23b630;
  }
  function _0xf38341() {
    const _0x4673c4 = localStorage.setItem.bind(localStorage);
    const _0xad9118 = localStorage.getItem.bind(localStorage);
    const _0x3e915c = ["cinema_vip_v2", "cinema_device_id_hw_v1", "cinema_trial_v2"];
    localStorage.setItem = function (_0xf7fae5, _0x66f691) {
      if (_0x3e915c.includes(_0xf7fae5)) {
        console.log("[Security] localStorage写入: " + _0xf7fae5);
        const _0x4812de = new Error().stack;
        if (_0x4812de && !_0x4812de.includes("VIP") && !_0x4812de.includes("Device")) {
          console.warn("[Security] 可疑的localStorage写入！");
          if (window.electronAPI && window.electronAPI.security) {
            window.electronAPI.security.reportEvent({
              type: "suspicious_storage_write",
              key: _0xf7fae5,
              timestamp: Date.now()
            });
          }
        }
      }
      return _0x4673c4(_0xf7fae5, _0x66f691);
    };
  }
  function _0x46f59f() {
    try {
      const _0x5c69e5 = console.log;
      const _0x42b87a = console.warn;
      const _0x5c6ef0 = console.error;
      Object.defineProperty(console, "log", {
        value: _0x5c69e5,
        writable: false,
        configurable: false
      });
      Object.defineProperty(console, "warn", {
        value: _0x42b87a,
        writable: false,
        configurable: false
      });
      Object.defineProperty(console, "error", {
        value: _0x5c6ef0,
        writable: false,
        configurable: false
      });
    } catch (_0x5d0357) {}
  }
  function _0x949c6b() {
    try {
      const _0x5c9922 = window.eval;
      window.eval = function (_0x5024cd) {
        console.warn("[Security] eval被调用");
        if (window.electronAPI && window.electronAPI.security) {
          window.electronAPI.security.reportEvent({
            type: "eval_called",
            timestamp: Date.now()
          });
        }
        return _0x5c9922.call(this, _0x5024cd);
      };
    } catch (_0x25b2e2) {}
  }
  function _0xc6d749() {
    setInterval(() => {
      _0x1c01ac();
    }, 60000);
    try {
      _0xf38341();
    } catch (_0x536a3a) {}
    try {
      _0x46f59f();
    } catch (_0x1ecd86) {}
    try {
      _0x949c6b();
    } catch (_0x5b22a1) {}
    try {
      _0x4ce9c3();
    } catch (_0x1eb46f) {}
    console.log("[Security] 🔐 前端安全模块已启动 (v" + _0x31672f + ")");
  }
  const _0x5f24ad = {
    serverUrl: null,
    reportQueue: [],
    maxQueueSize: 50,
    reportInterval: 30000,
    isReporting: false,
    init(_0x140b69) {
      this.serverUrl = _0x140b69;
      this.startReportLoop();
      console.log("[Security] 盗版检测上报系统已初始化");
    },
    addReport(_0x29272c) {
      const _0x4f3d23 = {
        ..._0x29272c,
        timestamp: Date.now(),
        client_info: {
          user_agent: navigator.userAgent,
          platform: navigator.platform,
          language: navigator.language,
          screen: screen.width + "x" + screen.height,
          timezone_offset: new Date().getTimezoneOffset()
        }
      };
      this.reportQueue.push(_0x4f3d23);
      if (this.reportQueue.length >= this.maxQueueSize) {
        this.flushReports();
      }
    },
    reportDebuggerDetection(_0x1e93b8) {
      this.addReport({
        type: "debugger_detection",
        severity: "high",
        details: _0x1e93b8
      });
    },
    reportClockTampering(_0x4a4c98) {
      this.addReport({
        type: "clock_tampering",
        severity: "medium",
        reasons: _0x4a4c98
      });
    },
    reportCodeTampering(_0x212dc9) {
      this.addReport({
        type: "code_tampering",
        severity: "critical",
        details: _0x212dc9
      });
    },
    reportAnomalousBehavior(_0x3e6cf9, _0x2392c2) {
      this.addReport({
        type: "anomalous_behavior",
        behavior_type: _0x3e6cf9,
        severity: "medium",
        details: _0x2392c2
      });
    },
    reportVipTampering(_0x569ff0) {
      this.addReport({
        type: "vip_tampering",
        severity: "critical",
        details: _0x569ff0
      });
    },
    async flushReports() {
      if (this.isReporting || this.reportQueue.length === 0 || !this.serverUrl) {
        return;
      }
      this.isReporting = true;
      const _0x29da9a = [...this.reportQueue];
      this.reportQueue = [];
      try {
        let _0xb14d0d = "unknown";
        try {
          _0xb14d0d = localStorage.getItem("cinema_device_id_hw_v1") || "unknown";
        } catch (_0x49450d) {}
        const _0x5844f6 = await fetch(this.serverUrl + "/api/security/piracy/report", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            device_id: _0xb14d0d,
            reports: _0x29da9a,
            batch_timestamp: Date.now()
          })
        });
        const _0x598b9d = await _0x5844f6.json();
        if (_0x598b9d.success) {
          console.log("[Security] ✓ 已上报 " + _0x29da9a.length + " 条安全事件");
        } else {
          this.reportQueue = [..._0x29da9a, ...this.reportQueue].slice(0, this.maxQueueSize);
          console.warn("[Security] 安全事件上报失败:", _0x598b9d.error);
        }
      } catch (_0x16bc73) {
        this.reportQueue = [..._0x29da9a, ...this.reportQueue].slice(0, this.maxQueueSize);
        console.warn("[Security] 安全事件上报网络错误:", _0x16bc73.message);
      } finally {
        this.isReporting = false;
      }
    },
    startReportLoop() {
      setInterval(() => {
        this.flushReports();
      }, this.reportInterval);
    },
    async reportImmediately(_0x570e31) {
      const _0x3e0780 = {
        ..._0x570e31,
        timestamp: Date.now(),
        immediate: true
      };
      if (!this.serverUrl) {
        this.reportQueue.push(_0x3e0780);
        return;
      }
      try {
        let _0x4fe83b = "unknown";
        try {
          _0x4fe83b = localStorage.getItem("cinema_device_id_hw_v1") || "unknown";
        } catch (_0x362e02) {}
        await fetch(this.serverUrl + "/api/security/piracy/report", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            device_id: _0x4fe83b,
            reports: [_0x3e0780],
            batch_timestamp: Date.now(),
            priority: "high"
          })
        });
      } catch (_0x267e02) {
        this.reportQueue.push(_0x3e0780);
      }
    }
  };
  return {
    VERSION: _0x31672f,
    performSecurityCheck: _0x1c01ac,
    startMonitoring: _0xc6d749,
    checkWebDriver: _0x2cb6c1,
    checkTimeAnomaly: _0x154bd2,
    ClockTamperDetector: _0x2609da,
    PiracyReporter: _0x5f24ad,
    isSecure: () => _0x414cd7 === 0 && _0x1bd4a6 && _0x35e1d === 0
  };
})();
setTimeout(() => CinemaSecurity.startMonitoring(), 2000);