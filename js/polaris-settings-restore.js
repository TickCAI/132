/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/polaris-settings-restore.js
 * 中文文案: [settings-restore] PolarisSettings SDK 未在, ms 内就绪, 跳过启动恢复, [settings-restore] 启动恢复完成 (volume=
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x405fc4) {
  'use strict';

  if (_0x405fc4.__POLARIS_SETTINGS_RESTORE_LOADED__) {
    return;
  }
  _0x405fc4.__POLARIS_SETTINGS_RESTORE_LOADED__ = true;
  var _0x4c0b4c = 80;
  var _0x50145c = "dark";
  var _0x351fb2 = "zh-CN";
  var _0x413ca6 = 50;
  var _0x581518 = 1500;
  function _0x3f63d0(_0x3ad96c) {
    var _0xe1c0b5 = 0;
    function _0x26fa74() {
      if (_0x405fc4.PolarisSettings && typeof _0x405fc4.PolarisSettings.get === "function") {
        _0x3ad96c(_0x405fc4.PolarisSettings);
        return;
      }
      _0xe1c0b5 += _0x413ca6;
      if (_0xe1c0b5 >= _0x581518) {
        try {
          console.warn("[settings-restore] PolarisSettings SDK 未在 " + _0x581518 + "ms 内就绪, 跳过启动恢复");
        } catch (_0x494a40) {}
        return;
      }
      setTimeout(_0x26fa74, _0x413ca6);
    }
    _0x26fa74();
  }
  function _0x106914(_0x2aa859, _0x30f9cc) {
    try {
      if (_0x405fc4.__TAURI__ && _0x405fc4.__TAURI__.core && _0x405fc4.__TAURI__.core.invoke) {
        return _0x405fc4.__TAURI__.core.invoke(_0x2aa859, _0x30f9cc);
      }
      if (_0x405fc4.ipcRenderer && _0x405fc4.ipcRenderer.invoke) {
        return _0x405fc4.ipcRenderer.invoke(_0x2aa859, _0x30f9cc);
      }
    } catch (_0xfa4789) {}
    return Promise.reject(new Error("no invoke channel"));
  }
  var _0x1ef7cd = null;
  function _0x1866f7(_0x58882b) {
    if (typeof _0x58882b !== "number" || _0x58882b < 0 || _0x58882b > 200) {
      _0x58882b = _0x4c0b4c;
    }
    _0x1ef7cd = _0x58882b;
    _0x106914("mpv_set_volume", {
      args: [_0x58882b]
    }).then(function () {
      _0x1ef7cd = null;
      try {
        console.log("[settings-restore] volume=" + _0x58882b + " applied");
      } catch (_0x501ab6) {}
    }).catch(function () {});
  }
  function _0x4aa991(_0x21c95c) {
    if (typeof _0x21c95c !== "string" || !_0x21c95c) {
      _0x21c95c = _0x50145c;
    }
    try {
      document.documentElement.setAttribute("data-theme", _0x21c95c);
      document.documentElement.dataset.theme = _0x21c95c;
      _0x405fc4.__POLARIS_THEME__ = _0x21c95c;
    } catch (_0x2dfaf3) {}
  }
  function _0x1d625e(_0x593fb9) {
    if (typeof _0x593fb9 !== "string" || !_0x593fb9) {
      _0x593fb9 = _0x351fb2;
    }
    _0x405fc4.__POLARIS_LOCALE__ = _0x593fb9;
    try {
      document.documentElement.setAttribute("lang", _0x593fb9);
    } catch (_0x863e4b) {}
  }
  function _0x10f914(_0x360251) {
    var _0x16a858;
    var _0x554ea9;
    var _0x310fe7;
    try {
      _0x16a858 = _0x360251.get("volume");
    } catch (_0x14da8e) {
      _0x16a858 = undefined;
    }
    try {
      _0x554ea9 = _0x360251.get("theme");
    } catch (_0x27ccf7) {
      _0x554ea9 = undefined;
    }
    try {
      _0x310fe7 = _0x360251.get("locale");
    } catch (_0x443ee0) {
      _0x310fe7 = undefined;
    }
    _0x1866f7(typeof _0x16a858 === "number" ? _0x16a858 : _0x4c0b4c);
    _0x4aa991(typeof _0x554ea9 === "string" && _0x554ea9 ? _0x554ea9 : _0x50145c);
    _0x1d625e(typeof _0x310fe7 === "string" && _0x310fe7 ? _0x310fe7 : _0x351fb2);
    try {
      console.log("[settings-restore] 启动恢复完成 (volume=" + _0x16a858 + ", theme=" + _0x554ea9 + ", locale=" + _0x310fe7 + ")");
    } catch (_0x4af446) {}
    if (typeof _0x360251.watch === "function") {
      _0x360251.watch("volume", function (_0x5b51ef) {
        _0x1866f7(_0x5b51ef);
      });
      _0x360251.watch("theme", function (_0x551b51) {
        _0x4aa991(_0x551b51);
      });
      _0x360251.watch("locale", function (_0x389818) {
        _0x1d625e(_0x389818);
      });
    }
  }
  function _0x5110cc() {
    if (!_0x405fc4.addEventListener) {
      return;
    }
    _0x405fc4.addEventListener("mpv-ready", function () {
      if (_0x1ef7cd !== null) {
        _0x1866f7(_0x1ef7cd);
      }
    });
  }
  function _0x5e0af8() {
    _0x5110cc();
    _0x3f63d0(_0x10f914);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x5e0af8, {
      once: true
    });
  } else {
    setTimeout(_0x5e0af8, 0);
  }
  _0x405fc4.PolarisRestoreHelpers = {
    applyVolume: _0x1866f7,
    applyTheme: _0x4aa991,
    applyLocale: _0x1d625e,
    setAndPersist: function (_0x472b4c, _0x4de4d7) {
      if (_0x405fc4.PolarisSettings && _0x405fc4.PolarisSettings.set) {
        _0x405fc4.PolarisSettings.set(_0x472b4c, _0x4de4d7);
      }
      if (_0x472b4c === "volume") {
        _0x1866f7(_0x4de4d7);
      } else if (_0x472b4c === "theme") {
        _0x4aa991(_0x4de4d7);
      } else if (_0x472b4c === "locale") {
        _0x1d625e(_0x4de4d7);
      }
    }
  };
})(window);