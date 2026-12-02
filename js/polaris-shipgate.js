/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/polaris-shipgate.js
 * 中文文案: [shipgate] 前端自检汇总: ok=, [shipgate] 前端进入自检模式, 等待 census/smoke 结果...
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x3fe000) {
  'use strict';

  if (_0x3fe000.__POLARIS_SHIPGATE_LOADED__) {
    return;
  }
  _0x3fe000.__POLARIS_SHIPGATE_LOADED__ = true;
  var _0x42dacb = 25000;
  var _0x36adf7 = 250;
  function _0x5942c2(_0x36f3f1, _0x335a2e) {
    try {
      if (_0x3fe000.__TAURI__ && _0x3fe000.__TAURI__.core && _0x3fe000.__TAURI__.core.invoke) {
        return _0x3fe000.__TAURI__.core.invoke(_0x36f3f1, _0x335a2e);
      }
      if (_0x3fe000.ipcRenderer && _0x3fe000.ipcRenderer.invoke) {
        return _0x3fe000.ipcRenderer.invoke(_0x36f3f1, _0x335a2e);
      }
    } catch (_0x23b838) {}
    return Promise.reject(new Error("no invoke channel"));
  }
  function _0x4b8a3e(_0x6cb4e5) {
    try {
      _0x5942c2("trace_log", {
        args: [String(_0x6cb4e5)]
      }).catch(function () {});
    } catch (_0x3789e7) {}
  }
  var _0x3cabf8 = false;
  var _0x3def60 = null;
  try {
    _0x3fe000.addEventListener("polaris-frontend-smoke-test-result", function (_0x404575) {
      try {
        _0x3def60 = _0x404575 && _0x404575.detail ? _0x404575.detail : null;
      } catch (_0x39fe81) {}
    });
  } catch (_0x30bb63) {}
  function _0x3109ca() {
    try {
      if (_0x3fe000.ipcRenderer && typeof _0x3fe000.ipcRenderer.invoke === "function") {
        return true;
      }
      if (_0x3fe000.__TAURI__ && _0x3fe000.__TAURI__.core && typeof _0x3fe000.__TAURI__.core.invoke === "function") {
        return true;
      }
    } catch (_0x4dd852) {}
    return false;
  }
  function _0x5480d8(_0x33f3f2, _0x9d0658) {
    if (_0x3cabf8) {
      return;
    }
    _0x3cabf8 = true;
    var _0x7cb1ef = _0x3109ca();
    var _0x41c7e0 = false;
    var _0x469c1f = [];
    var _0x3d3594 = 0;
    var _0x5f0d41 = false;
    try {
      if (_0x33f3f2) {
        _0x41c7e0 = !!_0x33f3f2.ok;
        _0x469c1f = _0x33f3f2.failures || [];
        _0x3d3594 = _0x33f3f2.checked || 0;
        _0x5f0d41 = !!_0x33f3f2.skipped;
      }
    } catch (_0x4cd5da) {}
    var _0x2e4b87 = _0x33f3f2 ? _0x5f0d41 ? true : _0x41c7e0 : false;
    var _0x229e2d = !!_0x2e4b87 && !!_0x7cb1ef;
    var _0x45968f;
    try {
      _0x45968f = JSON.stringify({
        ok: _0x229e2d,
        ipcOk: _0x7cb1ef,
        censusOk: _0x41c7e0,
        censusSkipped: _0x5f0d41,
        censusChecked: _0x3d3594,
        censusFailures: _0x469c1f.map(function (_0x8942d6) {
          return {
            file: _0x8942d6.file,
            code: _0x8942d6.code
          };
        }),
        smoke: _0x3def60 && _0x3def60.result ? _0x3def60.result.overall : "n/a",
        waitedMs: _0x9d0658
      });
    } catch (_0x827bc0) {
      _0x45968f = "detail-serialize-failed ok=" + _0x229e2d;
    }
    _0x4b8a3e("[shipgate] 前端自检汇总: ok=" + _0x229e2d + " ipcOk=" + _0x7cb1ef + " censusOk=" + _0x41c7e0 + " failures=" + _0x469c1f.length + " waited=" + _0x9d0658 + "ms");
    try {
      _0x5942c2("shipgate_report", {
        args: [_0x229e2d, _0x45968f]
      });
    } catch (_0x30ebe2) {}
  }
  function _0x466f64() {
    var _0xd3abcb = 0;
    var _0x447f7a;
    function _0x4b847d() {
      _0xd3abcb += _0x36adf7;
      var _0x30b516 = null;
      try {
        _0x30b516 = _0x3fe000.__POLARIS_CENSUS_RESULT__;
      } catch (_0x30df60) {}
      if (_0x30b516 || _0xd3abcb >= _0x42dacb) {
        try {
          clearInterval(_0x447f7a);
        } catch (_0x5c66a2) {}
        _0x5480d8(_0x30b516, _0xd3abcb);
      }
    }
    try {
      _0x447f7a = setInterval(_0x4b847d, _0x36adf7);
    } catch (_0x4ed178) {
      try {
        setTimeout(function () {
          _0x5480d8(_0x3fe000.__POLARIS_CENSUS_RESULT__ || null, _0x42dacb);
        }, _0x42dacb);
      } catch (_0x1513da) {}
    }
  }
  function _0x507b03() {
    _0x5942c2("shipgate_mode").then(function (_0x15d473) {
      if (!_0x15d473) {
        return;
      }
      _0x3fe000.__POLARIS_SHIPGATE__ = true;
      _0x4b8a3e("[shipgate] 前端进入自检模式, 等待 census/smoke 结果...");
      _0x466f64();
    }).catch(function () {});
  }
  try {
    if (_0x3fe000.document && document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", _0x507b03, {
        once: true
      });
    } else {
      _0x507b03();
    }
  } catch (_0x509ae0) {
    try {
      _0x507b03();
    } catch (_0x391650) {}
  }
})(typeof window !== "undefined" ? window : this);