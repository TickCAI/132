/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/polaris-frontend-smoke-test.js
 * 中文文案: [smoke] (trace-log invoke 失败), [smoke] frontend smoke test 启动 (P7.FE.3+4), parse 异常:, [smoke] polaris_self_test 返回 (, ms) 解析异常:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x6e0ac6) {
  'use strict';

  if (_0x6e0ac6.__POLARIS_FE_SMOKE_TEST_LOADED__) {
    return;
  }
  _0x6e0ac6.__POLARIS_FE_SMOKE_TEST_LOADED__ = true;
  var _0x5dda3d = 1500;
  function _0x1a8682(_0xd0c5a2, _0x2e972a) {
    try {
      if (_0x6e0ac6.__TAURI__ && _0x6e0ac6.__TAURI__.core && _0x6e0ac6.__TAURI__.core.invoke) {
        return _0x6e0ac6.__TAURI__.core.invoke(_0xd0c5a2, _0x2e972a);
      }
      if (_0x6e0ac6.ipcRenderer && _0x6e0ac6.ipcRenderer.invoke) {
        return _0x6e0ac6.ipcRenderer.invoke(_0xd0c5a2, _0x2e972a);
      }
    } catch (_0x44cc80) {}
    return Promise.reject(new Error("no invoke channel"));
  }
  function _0x5e60e8(_0x1dcf02) {
    try {
      _0x1a8682("trace_log", {
        args: [String(_0x1dcf02)]
      }).catch(function () {
        try {
          console.log("[smoke] (trace-log invoke 失败) " + _0x1dcf02);
        } catch (_0x816de8) {}
      });
    } catch (_0x59e253) {
      try {
        console.log("[smoke] (trace-log throw) " + _0x1dcf02);
      } catch (_0x3001b0) {}
    }
  }
  function _0x2d3066() {
    _0x5e60e8("[smoke] frontend smoke test 启动 (P7.FE.3+4)");
    var _0x1c384d = Date.now();
    _0x1a8682("polaris_self_test", {}).then(function (_0x21cb4d) {
      var _0x832796 = Date.now() - _0x1c384d;
      var _0x4bced9;
      try {
        var _0x12cb3b = _0x21cb4d && _0x21cb4d.steps ? _0x21cb4d.steps : [];
        var _0x769ff9 = _0x12cb3b.length;
        var _0x114f50 = _0x21cb4d && typeof _0x21cb4d.passed === "number" ? _0x21cb4d.passed : -1;
        var _0x43cb09 = _0x21cb4d && typeof _0x21cb4d.failed === "number" ? _0x21cb4d.failed : -1;
        _0x4bced9 = "[smoke] polaris_self_test OK in " + _0x832796 + "ms, steps=" + _0x769ff9 + ", passed=" + _0x114f50 + ", failed=" + _0x43cb09 + ", overall=" + (_0x21cb4d && _0x21cb4d.overall);
        _0x12cb3b.forEach(function (_0x13404a, _0x310e76) {
          try {
            var _0x5e61f0 = _0x13404a && (_0x13404a.status || (_0x13404a.passed === false ? "fail" : _0x13404a.passed === true ? "pass" : "unknown"));
            if (_0x5e61f0 === "fail" || _0x13404a.passed === false || _0x13404a.error) {
              var _0x9cdafa = _0x13404a.name || _0x13404a.step || "step" + _0x310e76;
              var _0x2f9970 = _0x13404a.error || _0x13404a.message || "(no error msg)";
              var _0x36991b = _0x13404a.durationMs || _0x13404a.elapsedMs || _0x13404a.duration_ms || "?";
              _0x5e60e8("[smoke] FAIL #" + _0x310e76 + " \"" + _0x9cdafa + "\" (" + _0x36991b + "ms): " + _0x2f9970);
            }
          } catch (_0x81336d) {
            _0x5e60e8("[smoke] step #" + _0x310e76 + " parse 异常: " + _0x81336d);
          }
        });
      } catch (_0x3ba0e3) {
        _0x4bced9 = "[smoke] polaris_self_test 返回 (" + _0x832796 + "ms) 解析异常: " + _0x3ba0e3;
      }
      _0x5e60e8(_0x4bced9);
      try {
        if (_0x6e0ac6.dispatchEvent) {
          _0x6e0ac6.dispatchEvent(new CustomEvent("polaris-frontend-smoke-test-result", {
            detail: {
              result: _0x21cb4d,
              elapsedMs: _0x832796
            }
          }));
        }
      } catch (_0x2b6d5e) {}
    }).catch(function (_0xcef50e) {
      var _0x12859a = Date.now() - _0x1c384d;
      _0x5e60e8("[smoke] polaris_self_test FAILED in " + _0x12859a + "ms: " + (_0xcef50e && _0xcef50e.message || _0xcef50e));
    });
  }
  function _0x4d94dd() {
    setTimeout(_0x2d3066, _0x5dda3d);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x4d94dd, {
      once: true
    });
  } else {
    _0x4d94dd();
  }
})(window);