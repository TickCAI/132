/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/core/03-frontend-var-protection.js
 * 中文文案: [VariableProtect] 解混淆失败, [VariableProtect] ⚠️ 尝试修改只读变量:, [VariableProtect] ⚠️ 检测到异常访问模式:, 次访问在, ms 内, [VariableProtect] ⚠️ 尝试删除属性:, [VariableProtect] ⚠️ 尝试定义属性:, [VariableProtect] ✓ 已保护全局变量:, [VariableProtect] 无法保护, [VariableProtect] 🔒 初始化前端变量保护模块 v, [VariableProtect] ⚠️ 蜜罐访问:, [VariableProtect] ⚠️ 蜜罐写入尝试:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
const FrontendVariableProtection = (() => {
  'use strict';

  const _0x5375f1 = "1.0.0";
  const _0x432409 = {
    enabled: true,
    encryptStorage: true,
    monitorAccess: true,
    freezeObjects: true,
    accessThreshold: 50,
    accessWindow: 10000,
    logVerbose: false
  };
  const _0x3be883 = {
    initialized: false,
    protectedVariables: new Map(),
    accessLog: [],
    alertCount: 0,
    encryptionKey: null
  };
  function _0x3e680a() {
    const _0x19669e = [navigator.userAgent, screen.width + "x" + screen.height, new Date().getTimezoneOffset(), navigator.language, performance.now().toString()].join("|");
    let _0x4bed25 = 0;
    for (let _0xd7ab65 = 0; _0xd7ab65 < _0x19669e.length; _0xd7ab65++) {
      const _0x32f5bd = _0x19669e.charCodeAt(_0xd7ab65);
      _0x4bed25 = (_0x4bed25 << 5) - _0x4bed25 + _0x32f5bd;
      _0x4bed25 = _0x4bed25 & _0x4bed25;
    }
    return _0x4bed25.toString(36);
  }
  function _0x5ed3c4(_0x2073a3, _0xb8dc0b) {
    const _0x122fb8 = JSON.stringify(_0x2073a3);
    let _0xb0a9aa = "";
    for (let _0x7d8d64 = 0; _0x7d8d64 < _0x122fb8.length; _0x7d8d64++) {
      const _0x129f52 = _0x122fb8.charCodeAt(_0x7d8d64) ^ _0xb8dc0b.charCodeAt(_0x7d8d64 % _0xb8dc0b.length);
      _0xb0a9aa += String.fromCharCode(_0x129f52);
    }
    return btoa(_0xb0a9aa);
  }
  function _0x377853(_0x1ca034, _0x173fe6) {
    try {
      const _0x1061f5 = atob(_0x1ca034);
      let _0x37ef81 = "";
      for (let _0x2eff1e = 0; _0x2eff1e < _0x1061f5.length; _0x2eff1e++) {
        const _0x1617a8 = _0x1061f5.charCodeAt(_0x2eff1e) ^ _0x173fe6.charCodeAt(_0x2eff1e % _0x173fe6.length);
        _0x37ef81 += String.fromCharCode(_0x1617a8);
      }
      return JSON.parse(_0x37ef81);
    } catch (_0x5d3c17) {
      console.warn("[VariableProtect] 解混淆失败");
      return null;
    }
  }
  function _0xa05bf5(_0x5892da, _0x36ae18, _0x4d1344 = {}) {
    const {
      readOnly = false,
      onAccess = null,
      onModify = null
    } = _0x4d1344;
    let _0x2ad4df = _0x432409.encryptStorage ? _0x5ed3c4(_0x36ae18, _0x3be883.encryptionKey) : _0x36ae18;
    const _0x4302fc = {
      _name: _0x5892da,
      _encrypted: _0x432409.encryptStorage,
      _readOnly: readOnly,
      _accessCount: 0,
      _modifyCount: 0,
      _createdAt: Date.now(),
      get value() {
        this._accessCount++;
        _0x5832e6(_0x5892da, "read");
        if (onAccess) {
          try {
            onAccess(_0x5892da, "read");
          } catch (_0xf919da) {}
        }
        if (this._encrypted) {
          return _0x377853(_0x2ad4df, _0x3be883.encryptionKey);
        }
        return _0x2ad4df;
      },
      set value(_0x3a5a0c) {
        if (this._readOnly) {
          console.warn("[VariableProtect] ⚠️ 尝试修改只读变量: " + _0x5892da);
          _0x5832e6(_0x5892da, "write_blocked");
          return;
        }
        this._modifyCount++;
        _0x5832e6(_0x5892da, "write");
        if (onModify) {
          try {
            onModify(_0x5892da, _0x3a5a0c, "write");
          } catch (_0x577195) {}
        }
        if (this._encrypted) {
          _0x2ad4df = _0x5ed3c4(_0x3a5a0c, _0x3be883.encryptionKey);
        } else {
          _0x2ad4df = _0x3a5a0c;
        }
      }
    };
    _0x3be883.protectedVariables.set(_0x5892da, _0x4302fc);
    return _0x4302fc;
  }
  function _0x5832e6(_0x23d4af, _0x154091) {
    const _0xda3fad = Date.now();
    _0x3be883.accessLog.push({
      variable: _0x23d4af,
      type: _0x154091,
      timestamp: _0xda3fad
    });
    if (_0x3be883.accessLog.length > 1000) {
      _0x3be883.accessLog.shift();
    }
    _0x215a5b();
  }
  function _0x215a5b() {
    const _0x267f40 = Date.now();
    const _0x5ba896 = _0x267f40 - _0x432409.accessWindow;
    const _0x4cb194 = _0x3be883.accessLog.filter(_0x2681bf => _0x2681bf.timestamp > _0x5ba896).length;
    if (_0x4cb194 > _0x432409.accessThreshold) {
      _0x3bb591(_0x4cb194);
    }
  }
  function _0x3bb591(_0x4cc292) {
    _0x3be883.alertCount++;
    console.warn("[VariableProtect] ⚠️ 检测到异常访问模式: " + _0x4cc292 + " 次访问在 " + _0x432409.accessWindow + "ms 内");
    if (window.electronAPI && window.electronAPI.send) {
      try {
        window.electronAPI.send("elite-security-event", {
          type: "abnormal_variable_access",
          accessCount: _0x4cc292,
          timestamp: Date.now()
        });
      } catch (_0x31b717) {}
    }
    const _0x292874 = Date.now();
    _0x3be883.accessLog = _0x3be883.accessLog.filter(_0xd703f5 => _0xd703f5.timestamp > _0x292874 - 5000);
  }
  function _0x58e26b(_0x69daa9, _0x2ff770) {
    if (!_0x432409.monitorAccess) {
      return _0x69daa9;
    }
    return new Proxy(_0x69daa9, {
      get(_0x57625b, _0x103fc1) {
        _0x5832e6(_0x2ff770 + "." + String(_0x103fc1), "proxy_get");
        return Reflect.get(_0x57625b, _0x103fc1);
      },
      set(_0x25af9b, _0x2a432a, _0x3df311) {
        _0x5832e6(_0x2ff770 + "." + String(_0x2a432a), "proxy_set");
        return Reflect.set(_0x25af9b, _0x2a432a, _0x3df311);
      },
      deleteProperty(_0x17d18e, _0x25db43) {
        console.warn("[VariableProtect] ⚠️ 尝试删除属性: " + _0x2ff770 + "." + String(_0x25db43));
        _0x5832e6(_0x2ff770 + "." + String(_0x25db43), "proxy_delete");
        return Reflect.deleteProperty(_0x17d18e, _0x25db43);
      },
      defineProperty(_0x593018, _0x3c5334, _0x3ffe6f) {
        console.warn("[VariableProtect] ⚠️ 尝试定义属性: " + _0x2ff770 + "." + String(_0x3c5334));
        _0x5832e6(_0x2ff770 + "." + String(_0x3c5334), "proxy_define");
        return Reflect.defineProperty(_0x593018, _0x3c5334, _0x3ffe6f);
      }
    });
  }
  function _0x4ccc25(_0x21e893, _0x212c15 = 0) {
    if (_0x212c15 > 5) {
      return _0x21e893;
    }
    if (_0x21e893 === null || typeof _0x21e893 !== "object") {
      return _0x21e893;
    }
    if (Object.isFrozen(_0x21e893)) {
      return _0x21e893;
    }
    Object.freeze(_0x21e893);
    for (const _0x253495 of Object.keys(_0x21e893)) {
      try {
        const _0x12ae1a = _0x21e893[_0x253495];
        if (_0x12ae1a !== null && typeof _0x12ae1a === "object") {
          _0x4ccc25(_0x12ae1a, _0x212c15 + 1);
        }
      } catch (_0x2e52f3) {}
    }
    return _0x21e893;
  }
  function _0x5004b2(_0x8de07b, _0x567db7 = {}) {
    const {
      readOnly = true
    } = _0x567db7;
    if (typeof window[_0x8de07b] === "undefined") {
      return false;
    }
    const _0x100cd9 = window[_0x8de07b];
    try {
      const _0x4063fb = _0xa05bf5(_0x8de07b, _0x100cd9, {
        readOnly: readOnly
      });
      Object.defineProperty(window, _0x8de07b, {
        get: function () {
          return _0x4063fb.value;
        },
        set: function (_0x45c250) {
          _0x4063fb.value = _0x45c250;
        },
        configurable: false,
        enumerable: true
      });
      if (_0x432409.logVerbose) {
        console.log("[VariableProtect] ✓ 已保护全局变量: " + _0x8de07b);
      }
      return true;
    } catch (_0xd3f092) {
      if (_0x432409.logVerbose) {
        console.log("[VariableProtect] 无法保护 " + _0x8de07b + ":", _0xd3f092.message);
      }
      return false;
    }
  }
  function _0x509cb1() {
    if (_0x3be883.initialized) {
      return;
    }
    console.log("[VariableProtect] 🔒 初始化前端变量保护模块 v" + _0x5375f1);
    _0x3be883.encryptionKey = _0x3e680a();
    if (_0x432409.enabled) {
      const _0x281a5b = [{
        name: "_proStatus",
        value: {
          active: true
        }
      }, {
        name: "_licenseInfo",
        value: {
          valid: true,
          type: "pro"
        }
      }, {
        name: "_userPremium",
        value: true
      }];
      for (const _0x44e84c of _0x281a5b) {
        try {
          const _0x1d8598 = _0xa05bf5(_0x44e84c.name, _0x44e84c.value, {
            readOnly: true
          });
          Object.defineProperty(window, _0x44e84c.name, {
            get: function () {
              console.warn("[VariableProtect] ⚠️ 蜜罐访问: " + _0x44e84c.name);
              return _0x1d8598.value;
            },
            set: function (_0x4971d8) {
              console.warn("[VariableProtect] ⚠️ 蜜罐写入尝试: " + _0x44e84c.name);
            },
            configurable: false,
            enumerable: false
          });
        } catch (_0x2e688a) {}
      }
    }
    _0x3be883.initialized = true;
    console.log("[VariableProtect] ✓ 前端变量保护模块已激活");
  }
  return {
    VERSION: _0x5375f1,
    init: _0x509cb1,
    createProtectedStorage: _0xa05bf5,
    createMonitoredProxy: _0x58e26b,
    deepFreeze: _0x4ccc25,
    protectGlobalVariable: _0x5004b2,
    getState: () => ({
      initialized: _0x3be883.initialized,
      protectedCount: _0x3be883.protectedVariables.size,
      alertCount: _0x3be883.alertCount,
      recentAccessCount: _0x3be883.accessLog.length
    })
  };
})();
FrontendVariableProtection.init();