/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/polaris-module-census.js
 * 中文文案: [census] (trace-log invoke 失败), [census] 自检遍历异常 (非致命):, [census] 模块自检通过:, 个关键模块导出齐全。
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x9a17a3) {
  'use strict';

  if (_0x9a17a3.__POLARIS_MODULE_CENSUS_LOADED__) {
    return;
  }
  _0x9a17a3.__POLARIS_MODULE_CENSUS_LOADED__ = true;
  var _0x19c4bd = 2500;
  function _0x59edba(_0x15c3f3, _0x4fe45d) {
    try {
      if (_0x9a17a3.__TAURI__ && _0x9a17a3.__TAURI__.core && _0x9a17a3.__TAURI__.core.invoke) {
        return _0x9a17a3.__TAURI__.core.invoke(_0x15c3f3, _0x4fe45d);
      }
      if (_0x9a17a3.ipcRenderer && _0x9a17a3.ipcRenderer.invoke) {
        return _0x9a17a3.ipcRenderer.invoke(_0x15c3f3, _0x4fe45d);
      }
    } catch (_0x4a1e3c) {}
    return Promise.reject(new Error("no invoke channel"));
  }
  function _0x291b8a(_0x1ad407) {
    try {
      _0x59edba("trace_log", {
        args: [String(_0x1ad407)]
      }).catch(function () {
        try {
          console.log("[census] (trace-log invoke 失败) " + _0x1ad407);
        } catch (_0x39c149) {}
      });
    } catch (_0x4c4f75) {
      try {
        console.log("[census] (trace-log throw) " + _0x1ad407);
      } catch (_0x3669a0) {}
    }
  }
  function _0x9920aa(_0x43f27f) {
    var _0x5dbe69 = 5381;
    for (var _0x12eeb9 = 0; _0x12eeb9 < _0x43f27f.length; _0x12eeb9++) {
      _0x5dbe69 = (_0x5dbe69 << 5) + _0x5dbe69 + _0x43f27f.charCodeAt(_0x12eeb9) >>> 0;
    }
    return "POL-JS-" + ("0000" + _0x5dbe69.toString(36).toUpperCase()).slice(-4);
  }
  function _0x32f643(_0x15e917) {
    try {
      if (Object.prototype.hasOwnProperty.call(_0x9a17a3, _0x15e917)) {
        return typeof _0x9a17a3[_0x15e917] === "undefined";
      }
      var _0xe9c739 = (0, eval)("typeof " + _0x15e917);
      return _0xe9c739 === "undefined";
    } catch (_0x17a461) {
      return false;
    }
  }
  function _0x1f8d41(_0x2c0733) {
    try {
      if (!_0x9a17a3.document || !document.body) {
        return;
      }
      var _0x3c02b3 = document.createElement("div");
      _0x3c02b3.setAttribute("data-polaris-census-toast", "1");
      _0x3c02b3.style.cssText = ["position:fixed", "left:50%", "bottom:30px", "transform:translateX(-50%)", "z-index:2147483647", "max-width:min(600px,92vw)", "box-sizing:border-box", "background:rgba(22,16,16,0.94)", "color:#ffdada", "font:13px/1.65 system-ui,-apple-system,Segoe UI,\"Microsoft YaHei\",sans-serif", "padding:14px 18px", "border-radius:14px", "box-shadow:0 10px 44px rgba(0,0,0,0.55)", "border:1px solid rgba(255,96,96,0.38)", "-webkit-backdrop-filter:blur(10px)", "backdrop-filter:blur(10px)", "white-space:pre-wrap", "cursor:pointer", "user-select:text"].join(";");
      _0x3c02b3.textContent = _0x2c0733;
      _0x3c02b3.addEventListener("click", function () {
        try {
          _0x3c02b3.remove();
        } catch (_0x56e7c9) {}
      });
      document.body.appendChild(_0x3c02b3);
      setTimeout(function () {
        try {
          _0x3c02b3.style.transition = "opacity .6s";
          _0x3c02b3.style.opacity = "0";
          setTimeout(function () {
            try {
              _0x3c02b3.remove();
            } catch (_0x18ea6a) {}
          }, 700);
        } catch (_0x4acc42) {}
      }, 14000);
    } catch (_0x3a3b2c) {}
  }
  function _0xbb8c8e() {
    var _0x28954a = null;
    try {
      _0x28954a = _0x9a17a3.__POLARIS_CENSUS__;
    } catch (_0x26bb94) {
      _0x28954a = null;
    }
    if (!_0x28954a || !_0x28954a.modules || typeof _0x28954a.modules !== "object") {
      try {
        _0x9a17a3.__POLARIS_CENSUS_RESULT__ = {
          ok: true,
          skipped: true,
          failures: [],
          checked: 0
        };
      } catch (_0x3c90f9) {}
      return;
    }
    var _0xc07b9b = [];
    var _0x514b20 = 0;
    try {
      var _0x2faa94 = _0x28954a.modules;
      for (var _0x2c40b8 in _0x2faa94) {
        if (!Object.prototype.hasOwnProperty.call(_0x2faa94, _0x2c40b8)) {
          continue;
        }
        var _0x5b73bb = _0x2faa94[_0x2c40b8];
        if (!Array.isArray(_0x5b73bb) || !_0x5b73bb.length) {
          continue;
        }
        _0x514b20++;
        var _0x4403f3 = true;
        var _0x5505f5 = [];
        for (var _0x43e521 = 0; _0x43e521 < _0x5b73bb.length; _0x43e521++) {
          if (_0x32f643(_0x5b73bb[_0x43e521])) {
            _0x5505f5.push(_0x5b73bb[_0x43e521]);
          } else {
            _0x4403f3 = false;
          }
        }
        if (_0x4403f3) {
          _0xc07b9b.push({
            file: _0x2c40b8,
            code: _0x9920aa(_0x2c40b8),
            missing: _0x5505f5
          });
        }
      }
    } catch (_0x192dbf) {
      _0x291b8a("[census] 自检遍历异常 (非致命): " + (_0x192dbf && _0x192dbf.message || _0x192dbf));
    }
    var _0x5c87de = {
      ok: _0xc07b9b.length === 0,
      skipped: false,
      failures: _0xc07b9b,
      checked: _0x514b20,
      ts: Date.now()
    };
    try {
      _0x9a17a3.__POLARIS_CENSUS_RESULT__ = _0x5c87de;
    } catch (_0x31e6c6) {}
    if (_0xc07b9b.length === 0) {
      _0x291b8a("[census] 模块自检通过: " + _0x514b20 + " 个关键模块导出齐全。");
    } else {
      var _0x13f96c = _0xc07b9b.map(function (_0x5fa69d) {
        return _0x5fa69d.code + " (" + _0x5fa69d.file + ")";
      }).join(", ");
      _0x291b8a("[census] ⛔ 模块自检发现 " + _0xc07b9b.length + "/" + _0x514b20 + " 个模块导出全缺失: " + _0x13f96c);
      _0xc07b9b.forEach(function (_0x393400) {
        _0x291b8a("[census]    ✗ " + _0x393400.code + " " + _0x393400.file + " — 缺失导出: " + _0x393400.missing.join(", "));
      });
      var _0x3e99c = "⚠️ Polaris 检测到部分组件未能正常加载\n" + _0xc07b9b.map(function (_0x109081) {
        return "   " + _0x109081.code + "  " + _0x109081.file;
      }).join("\n") + "\n如遇功能异常, 请把上面的代码反馈给我们以便快速定位。(点此关闭)";
      _0x1f8d41(_0x3e99c);
    }
    try {
      if (_0x9a17a3.dispatchEvent && _0x9a17a3.CustomEvent) {
        _0x9a17a3.dispatchEvent(new CustomEvent("polaris-module-census-result", {
          detail: _0x5c87de
        }));
      }
    } catch (_0xd447e3) {}
  }
  function _0x222214() {
    setTimeout(function () {
      try {
        _0xbb8c8e();
      } catch (_0x32b394) {}
    }, _0x19c4bd);
  }
  try {
    if (_0x9a17a3.document && document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", _0x222214, {
        once: true
      });
    } else {
      _0x222214();
    }
  } catch (_0x5f4de5) {
    try {
      _0x222214();
    } catch (_0x1cb1a4) {}
  }
})(typeof window !== "undefined" ? window : this);