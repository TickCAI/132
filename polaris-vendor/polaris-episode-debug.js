/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-episode-debug.js
 * DOM 锚点: #polaris-episode-debug-styles
 * 中文文案: [polaris-episode-debug] cb_polaris 命名空间未就绪, (未知), 🔄 刷新, 📤 下载 .txt, >(日志已清空)</div>, ① cbVideos 全字段表(共 N 项)— 关键看 episode / season / episodeStill , ② pwParse 解析诊断(对每个 video.name 实时调用 window.pwParse,看集号能否解析出来), ③ 实时日志捕获([CloudBrowser] / [Polaris] / [CB-EP] 关键字过滤,最多保留, 条), [polaris-episode-debug] rerender 异常:, 📁 路径: <b>, </b>  •  类型: <b>
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x592a47) {
  'use strict';

  if (typeof _0x592a47 === "undefined") {
    return;
  }
  var _0x2a412d = _0x592a47.cb_polaris;
  if (!_0x2a412d || typeof _0x2a412d.register !== "function") {
    console.warn("[polaris-episode-debug] cb_polaris 命名空间未就绪");
    return;
  }
  if (_0x2a412d.ui && _0x2a412d.ui._episodeDebugLoaded === true) {
    return;
  }
  function _0xb66ef2() {
    var _0x5c4eb7 = _0x592a47.PLAYER_CONFIG && _0x592a47.PLAYER_CONFIG.scraping && _0x592a47.PLAYER_CONFIG.scraping.episodeDebug || {};
    return {
      enabled: _0x5c4eb7.enabled === true,
      hotkey: _0x5c4eb7.hotkey || "ctrl+shift+m"
    };
  }
  var _0x5daf3f = null;
  var _0x5ee2db = [];
  var _0x202d76 = false;
  var _0x489197 = null;
  var _0x2a31f3 = null;
  var _0x384968 = null;
  var _0x5a3ffc = false;
  var _0x45afd2 = 500;
  var _0x28a7ff = /\[(CloudBrowser|Polaris|CB-EP|polaris-|cb_polaris)/i;
  var _0x9cc11f = 500;
  function _0x4d1a4a(_0x388299) {
    if (_0x388299 == null) {
      return "";
    }
    return String(_0x388299).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function _0x566964(_0x49b60d) {
    if (_0x49b60d < 10) {
      return "0" + _0x49b60d;
    } else {
      return "" + _0x49b60d;
    }
  }
  function _0x74c3b0(_0x282122) {
    if (_0x282122 < 10) {
      return "00" + _0x282122;
    } else if (_0x282122 < 100) {
      return "0" + _0x282122;
    } else {
      return "" + _0x282122;
    }
  }
  function _0x7e54c8(_0x4a520d) {
    _0x4a520d = _0x4a520d || new Date();
    return _0x566964(_0x4a520d.getHours()) + ":" + _0x566964(_0x4a520d.getMinutes()) + ":" + _0x566964(_0x4a520d.getSeconds()) + "." + _0x74c3b0(_0x4a520d.getMilliseconds());
  }
  function _0x3205fc(_0x304712) {
    _0x304712 = _0x304712 || new Date();
    return _0x304712.getFullYear() + "-" + _0x566964(_0x304712.getMonth() + 1) + "-" + _0x566964(_0x304712.getDate()) + " " + _0x566964(_0x304712.getHours()) + ":" + _0x566964(_0x304712.getMinutes()) + ":" + _0x566964(_0x304712.getSeconds());
  }
  function _0x4ec62d(_0x1eafc1, _0x57fe29) {
    try {
      var _0x3f987d = [];
      return JSON.stringify(_0x1eafc1, function (_0x4a8eef, _0x19101a) {
        if (typeof _0x19101a === "object" && _0x19101a !== null) {
          if (_0x3f987d.indexOf(_0x19101a) !== -1) {
            return "[Circular]";
          }
          _0x3f987d.push(_0x19101a);
        }
        if (typeof _0x19101a === "function") {
          return "[Function]";
        }
        if (typeof _0x19101a === "undefined") {
          return undefined;
        }
        return _0x19101a;
      }, _0x57fe29 || 2);
    } catch (_0x3b7ca1) {
      return "[unstringifiable: " + (_0x3b7ca1 && _0x3b7ca1.message || _0x3b7ca1) + "]";
    }
  }
  function _0xe3d49a(_0x368c55, _0x35b6ee) {
    if (!_0x368c55) {
      return "";
    }
    var _0x177556 = String(_0x368c55);
    if (_0x177556.length <= _0x35b6ee) {
      return _0x177556;
    }
    return _0x177556.substring(0, _0x35b6ee - 3) + "...";
  }
  function _0x21e290(_0xa8bdc5, _0x2d038f) {
    try {
      var _0x4cbe7e = _0xa8bdc5();
      return _0x4cbe7e ?? _0x2d038f;
    } catch (_0x415bc2) {
      return _0x2d038f;
    }
  }
  function _0x4f2e98() {
    return _0x21e290(function () {
      return _0x592a47.cbVideos;
    }, []) || [];
  }
  function _0x359c8a() {
    return _0x21e290(function () {
      return _0x592a47.cbFolders;
    }, []) || [];
  }
  function _0x25bc5b() {
    var _0x3ec466 = _0x21e290(function () {
      return _0x592a47.cbCurrentPath;
    }, null);
    if (_0x3ec466) {
      return String(_0x3ec466);
    }
    _0x3ec466 = _0x21e290(function () {
      return _0x592a47.cbState && _0x592a47.cbState.currentPath;
    }, null);
    if (_0x3ec466) {
      return String(_0x3ec466);
    }
    try {
      var _0xbcf0bc = document.querySelector(".cb-breadcrumb, .cb-path-bar");
      if (_0xbcf0bc) {
        return _0xbcf0bc.textContent.trim().replace(/\s+/g, " ");
      }
    } catch (_0x412411) {}
    return "(未知,可能未在云盘浏览器视图)";
  }
  function _0x347320() {
    return _0x21e290(function () {
      return _0x592a47.cbCurrentType;
    }, "(未知)");
  }
  function _0x55a5fd() {
    var _0x588b81 = _0x21e290(function () {
      return _0x592a47.PLAYER_CONFIG && _0x592a47.PLAYER_CONFIG.scraping;
    }, null);
    if (!_0x588b81 || typeof _0x588b81 !== "object") {
      return null;
    }
    var _0x5abda3 = {};
    Object.keys(_0x588b81).forEach(function (_0x24ef80) {
      var _0x4e956b = _0x588b81[_0x24ef80];
      if (_0x4e956b && typeof _0x4e956b === "object" && "enabled" in _0x4e956b) {
        _0x5abda3[_0x24ef80] = _0x4e956b.enabled === true;
      } else {
        _0x5abda3[_0x24ef80] = _0x4e956b;
      }
    });
    return _0x5abda3;
  }
  function _0x3bd53d() {
    if (_0x202d76) {
      return;
    }
    if (!_0x592a47.console || typeof _0x592a47.console.log !== "function") {
      return;
    }
    try {
      var _0x11d804 = Object.getOwnPropertyDescriptor(_0x592a47.console, "log");
      if (_0x11d804 && _0x11d804.writable === false && _0x11d804.configurable === false) {
        _0x5a3ffc = true;
        if (_0x384968) {
          try {
            clearInterval(_0x384968);
          } catch (_0x30ab2c) {}
          _0x384968 = null;
        }
        return;
      }
    } catch (_0x7fdc16) {}
    _0x489197 = {
      log: _0x592a47.console.log,
      warn: _0x592a47.console.warn,
      error: _0x592a47.console.error,
      info: _0x592a47.console.info
    };
    function _0x3df114(_0x5242ab, _0x21c247) {
      function _0x2773b5() {
        try {
          _0x21c247.apply(_0x592a47.console, arguments);
        } catch (_0x367606) {}
        try {
          var _0x502eb3 = [];
          for (var _0x84f4e = 0; _0x84f4e < arguments.length; _0x84f4e++) {
            var _0x597d39 = arguments[_0x84f4e];
            if (_0x597d39 == null) {
              _0x502eb3.push(String(_0x597d39));
            } else if (typeof _0x597d39 === "string") {
              _0x502eb3.push(_0x597d39);
            } else if (typeof _0x597d39 === "object") {
              try {
                _0x502eb3.push(_0x4ec62d(_0x597d39, 0));
              } catch (_0x515fb4) {
                _0x502eb3.push("[object]");
              }
            } else {
              _0x502eb3.push(String(_0x597d39));
            }
          }
          var _0xb40469 = _0x502eb3.join(" ");
          if (_0x28a7ff.test(_0xb40469)) {
            _0x5ee2db.push({
              t: new Date(),
              level: _0x5242ab,
              msg: _0xb40469
            });
            if (_0x5ee2db.length > _0x45afd2) {
              _0x5ee2db.splice(0, _0x5ee2db.length - _0x45afd2);
            }
            if (_0x5daf3f) {
              try {
                _0x1e4a17(_0x5ee2db[_0x5ee2db.length - 1]);
              } catch (_0x34c973) {}
            }
          }
        } catch (_0x149b00) {}
      }
      _0x2773b5.__polaris_ed_wrap__ = true;
      return _0x2773b5;
    }
    try {
      _0x592a47.console.log = _0x3df114("log", _0x489197.log);
      _0x592a47.console.warn = _0x3df114("warn", _0x489197.warn);
      _0x592a47.console.error = _0x3df114("error", _0x489197.error);
      _0x592a47.console.info = _0x3df114("info", _0x489197.info);
      _0x202d76 = true;
    } catch (_0x4e0950) {
      _0x5a3ffc = true;
      _0x202d76 = false;
      _0x489197 = null;
      if (_0x384968) {
        try {
          clearInterval(_0x384968);
        } catch (_0x5dfeb) {}
        _0x384968 = null;
      }
      return;
    }
    if (_0x384968) {
      try {
        clearInterval(_0x384968);
      } catch (_0x3625f1) {}
      _0x384968 = null;
    }
    _0x384968 = setInterval(function () {
      try {
        var _0x27bc24 = _0x592a47.console;
        if (!_0x27bc24) {
          return;
        }
        var _0x36bf12 = !_0x27bc24.log || _0x27bc24.log.__polaris_ed_wrap__ !== true || !_0x27bc24.warn || _0x27bc24.warn.__polaris_ed_wrap__ !== true || !_0x27bc24.error || _0x27bc24.error.__polaris_ed_wrap__ !== true || !_0x27bc24.info || _0x27bc24.info.__polaris_ed_wrap__ !== true;
        if (_0x36bf12) {
          _0x202d76 = false;
          _0x489197 = null;
          _0x3bd53d();
        }
      } catch (_0x1f3530) {}
    }, _0x9cc11f);
  }
  function _0x3c24a1() {
    if (_0x384968) {
      try {
        clearInterval(_0x384968);
      } catch (_0x1dfd1c) {}
      _0x384968 = null;
    }
    if (!_0x202d76 || !_0x489197) {
      return;
    }
    try {
      var _0x4c5944 = Object.getOwnPropertyDescriptor(_0x592a47.console, "log");
      if (_0x4c5944 && _0x4c5944.writable === false && _0x4c5944.configurable === false) {
        _0x489197 = null;
        _0x202d76 = false;
        return;
      }
    } catch (_0x1c91b1) {}
    try {
      _0x592a47.console.log = _0x489197.log;
      _0x592a47.console.warn = _0x489197.warn;
      _0x592a47.console.error = _0x489197.error;
      _0x592a47.console.info = _0x489197.info;
    } catch (_0x122299) {}
    _0x489197 = null;
    _0x202d76 = false;
  }
  function _0xd84694() {
    if (document.getElementById("polaris-episode-debug-styles")) {
      return;
    }
    var _0x2499e2 = ["#polaris-episode-debug-root{", "  position:fixed;top:60px;right:20px;width:780px;max-width:calc(100vw - 40px);", "  height:calc(100vh - 100px);max-height:840px;", "  background:rgba(20,22,28,0.97);color:#e6e8ec;", "  border:1px solid rgba(110,140,200,0.35);border-radius:10px;", "  box-shadow:0 18px 60px rgba(0,0,0,0.55);", "  font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,sans-serif;", "  font-size:12px;line-height:1.5;", "  z-index:2147483646;display:flex;flex-direction:column;", "  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);", "}", "#polaris-episode-debug-root .ped-header{", "  flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;", "  padding:10px 14px;background:linear-gradient(180deg,rgba(45,55,75,0.85),rgba(30,38,52,0.85));", "  border-bottom:1px solid rgba(110,140,200,0.25);border-radius:10px 10px 0 0;", "  cursor:move;user-select:none;", "}", "#polaris-episode-debug-root .ped-title{font-size:13px;font-weight:600;color:#9cc4ff;}", "#polaris-episode-debug-root .ped-close{", "  background:transparent;border:none;color:#cfd3da;font-size:18px;line-height:1;", "  cursor:pointer;padding:0 6px;border-radius:4px;", "}", "#polaris-episode-debug-root .ped-close:hover{background:rgba(220,80,80,0.25);color:#ff8888;}", "#polaris-episode-debug-root .ped-toolbar{", "  flex:0 0 auto;display:flex;gap:8px;flex-wrap:wrap;", "  padding:10px 14px;background:rgba(28,32,40,0.6);", "  border-bottom:1px solid rgba(110,140,200,0.15);", "}", "#polaris-episode-debug-root .ped-btn{", "  background:rgba(70,110,180,0.2);color:#cfe1ff;border:1px solid rgba(110,140,200,0.35);", "  padding:5px 12px;border-radius:5px;font-size:12px;cursor:pointer;", "  transition:background 0.15s;", "}", "#polaris-episode-debug-root .ped-btn:hover{background:rgba(90,140,210,0.35);}", "#polaris-episode-debug-root .ped-btn.primary{", "  background:rgba(60,150,80,0.25);border-color:rgba(120,200,140,0.45);color:#bff0c8;", "}", "#polaris-episode-debug-root .ped-btn.primary:hover{background:rgba(80,180,100,0.4);}", "#polaris-episode-debug-root .ped-btn.danger{", "  background:rgba(180,80,80,0.2);border-color:rgba(220,120,120,0.4);color:#ffc8c8;", "}", "#polaris-episode-debug-root .ped-status{", "  flex:0 0 auto;padding:8px 14px;background:rgba(28,32,40,0.5);", "  border-bottom:1px solid rgba(110,140,200,0.15);", "  font-size:11px;color:#a8b0bc;", "}", "#polaris-episode-debug-root .ped-status .ped-pill{", "  display:inline-block;margin-right:8px;padding:1px 7px;", "  background:rgba(70,110,180,0.25);border-radius:8px;color:#cfe1ff;", "}", "#polaris-episode-debug-root .ped-status .ped-pill.off{", "  background:rgba(120,80,80,0.25);color:#ffb0b0;", "}", "#polaris-episode-debug-root .ped-body{", "  flex:1 1 auto;overflow-y:auto;padding:0;", "}", "#polaris-episode-debug-root .ped-body::-webkit-scrollbar{width:8px;}", "#polaris-episode-debug-root .ped-body::-webkit-scrollbar-thumb{", "  background:rgba(110,140,200,0.3);border-radius:4px;", "}", "#polaris-episode-debug-root .ped-section{", "  border-bottom:1px solid rgba(110,140,200,0.15);", "}", "#polaris-episode-debug-root .ped-section-title{", "  padding:8px 14px;background:rgba(40,50,70,0.45);", "  font-size:12px;font-weight:600;color:#9cc4ff;", "  position:sticky;top:0;z-index:1;", "}", "#polaris-episode-debug-root .ped-section-body{padding:10px 14px;}", "#polaris-episode-debug-root table.ped-table{", "  width:100%;border-collapse:collapse;font-family:Menlo,Consolas,\"Courier New\",monospace;", "  font-size:11px;", "}", "#polaris-episode-debug-root table.ped-table th,", "#polaris-episode-debug-root table.ped-table td{", "  border:1px solid rgba(110,140,200,0.18);padding:4px 6px;", "  text-align:left;vertical-align:top;word-break:break-all;", "}", "#polaris-episode-debug-root table.ped-table th{", "  background:rgba(45,60,90,0.55);color:#cfe1ff;font-weight:600;", "  position:sticky;top:30px;z-index:1;", "}", "#polaris-episode-debug-root table.ped-table tr:nth-child(even){", "  background:rgba(40,46,58,0.35);", "}", "#polaris-episode-debug-root .ped-yes{color:#7fcf90;font-weight:600;}", "#polaris-episode-debug-root .ped-no{color:#e88080;font-weight:600;}", "#polaris-episode-debug-root .ped-null{color:#888;font-style:italic;}", "#polaris-episode-debug-root .ped-ep-row{", "  font-family:Menlo,Consolas,\"Courier New\",monospace;font-size:11px;", "  padding:6px 8px;margin:4px 0;background:rgba(40,46,58,0.4);border-radius:4px;", "  word-break:break-all;border-left:3px solid rgba(110,140,200,0.5);", "}", "#polaris-episode-debug-root .ped-log-list{", "  max-height:300px;overflow-y:auto;font-family:Menlo,Consolas,\"Courier New\",monospace;", "  font-size:11px;background:rgba(15,18,24,0.6);border-radius:5px;padding:6px;", "}", "#polaris-episode-debug-root .ped-log-row{", "  padding:2px 4px;border-bottom:1px dotted rgba(110,140,200,0.1);", "  white-space:pre-wrap;word-break:break-all;", "}", "#polaris-episode-debug-root .ped-log-row.lvl-warn{color:#ffd086;}", "#polaris-episode-debug-root .ped-log-row.lvl-error{color:#ff9090;}", "#polaris-episode-debug-root .ped-log-row .ped-log-time{color:#7d8ba0;margin-right:6px;}", "#polaris-episode-debug-root .ped-empty{", "  padding:14px;text-align:center;color:#7d8ba0;font-style:italic;", "}"].join("");
    var _0x3c7360 = document.createElement("style");
    _0x3c7360.id = "polaris-episode-debug-styles";
    _0x3c7360.type = "text/css";
    _0x3c7360.appendChild(document.createTextNode(_0x2499e2));
    (document.head || document.documentElement).appendChild(_0x3c7360);
  }
  function _0xe08124() {
    if (_0x5daf3f) {
      return _0x5daf3f;
    }
    _0xd84694();
    var _0x1fdab7 = document.createElement("div");
    _0x1fdab7.id = "polaris-episode-debug-root";
    _0x1fdab7.setAttribute("role", "dialog");
    _0x1fdab7.setAttribute("aria-label", "Polaris Episode Debug Panel");
    var _0x4d5608 = document.createElement("div");
    _0x4d5608.className = "ped-header";
    var _0x23bb64 = document.createElement("div");
    _0x23bb64.className = "ped-title";
    _0x23bb64.textContent = "📊 Polaris Episode Debug Panel  (Ctrl+Shift+M)";
    var _0x5b813a = document.createElement("button");
    _0x5b813a.className = "ped-close";
    _0x5b813a.type = "button";
    _0x5b813a.textContent = "×";
    _0x5b813a.title = "关闭(Esc 也可)";
    _0x5b813a.addEventListener("click", function (_0x263d05) {
      _0x263d05.stopPropagation();
      _0x3bc1b6();
    });
    _0x4d5608.appendChild(_0x23bb64);
    _0x4d5608.appendChild(_0x5b813a);
    _0x4d5608.addEventListener("mousedown", _0x5a1b7c);
    var _0x2b699f = document.createElement("div");
    _0x2b699f.className = "ped-toolbar";
    var _0x1ebd81 = _0x2ea8d6("🔄 刷新", "", function () {
      _0x178d37();
    });
    var _0x56c680 = _0x2ea8d6("📋 复制全部数据", "primary", function () {
      _0x3ec5d8(_0x56c680);
    });
    var _0xcbe69b = _0x2ea8d6("📤 下载 .txt", "", function () {
      _0x52ce30();
    });
    var _0x168a3a = _0x2ea8d6("🗑️ 清空日志", "danger", function () {
      _0x5ee2db.length = 0;
      var _0x56bfa8 = _0x1fdab7.querySelector(".ped-log-list");
      if (_0x56bfa8) {
        _0x56bfa8.innerHTML = "<div class=\"ped-empty\">(日志已清空)</div>";
      }
    });
    _0x2b699f.appendChild(_0x1ebd81);
    _0x2b699f.appendChild(_0x56c680);
    _0x2b699f.appendChild(_0xcbe69b);
    _0x2b699f.appendChild(_0x168a3a);
    var _0x23904a = document.createElement("div");
    _0x23904a.className = "ped-status";
    var _0x148022 = document.createElement("div");
    _0x148022.className = "ped-body";
    var _0x545011 = _0x2e96c8("① cbVideos 全字段表(共 N 项)— 关键看 episode / season / episodeStill 是否为 null");
    _0x148022.appendChild(_0x545011.section);
    var _0x4ede02 = _0x2e96c8("② pwParse 解析诊断(对每个 video.name 实时调用 window.pwParse,看集号能否解析出来)");
    _0x148022.appendChild(_0x4ede02.section);
    var _0xc976dc = _0x2e96c8("③ 实时日志捕获([CloudBrowser] / [Polaris] / [CB-EP] 关键字过滤,最多保留 " + _0x45afd2 + " 条)");
    _0x148022.appendChild(_0xc976dc.section);
    _0x1fdab7.appendChild(_0x4d5608);
    _0x1fdab7.appendChild(_0x2b699f);
    _0x1fdab7.appendChild(_0x23904a);
    _0x1fdab7.appendChild(_0x148022);
    document.addEventListener("mousemove", _0x56d991, false);
    document.addEventListener("mouseup", _0x4cd2da, false);
    document.body.appendChild(_0x1fdab7);
    _0x5daf3f = _0x1fdab7;
    _0x178d37();
    return _0x1fdab7;
  }
  function _0x3bd30b() {
    if (!_0x5daf3f) {
      return;
    }
    try {
      document.removeEventListener("mousemove", _0x56d991, false);
      document.removeEventListener("mouseup", _0x4cd2da, false);
      if (_0x5daf3f.parentNode) {
        _0x5daf3f.parentNode.removeChild(_0x5daf3f);
      }
    } catch (_0x3f1d6e) {}
    _0x5daf3f = null;
    _0x2a31f3 = null;
  }
  function _0x2ea8d6(_0x5038a8, _0x25c0b2, _0x274758) {
    var _0x51f1c7 = document.createElement("button");
    _0x51f1c7.type = "button";
    _0x51f1c7.className = "ped-btn" + (_0x25c0b2 ? " " + _0x25c0b2 : "");
    _0x51f1c7.textContent = _0x5038a8;
    _0x51f1c7.addEventListener("click", function (_0x270736) {
      _0x270736.stopPropagation();
      try {
        _0x274758();
      } catch (_0x10e879) {}
    });
    return _0x51f1c7;
  }
  function _0x2e96c8(_0x31099a) {
    var _0x181001 = document.createElement("div");
    _0x181001.className = "ped-section";
    var _0x186d3f = document.createElement("div");
    _0x186d3f.className = "ped-section-title";
    _0x186d3f.textContent = _0x31099a;
    var _0x35944d = document.createElement("div");
    _0x35944d.className = "ped-section-body";
    _0x181001.appendChild(_0x186d3f);
    _0x181001.appendChild(_0x35944d);
    return {
      section: _0x181001,
      title: _0x186d3f,
      body: _0x35944d
    };
  }
  function _0x178d37() {
    if (!_0x5daf3f) {
      return;
    }
    try {
      _0x18d88a();
      _0x5266b1();
      _0x46f53a();
      _0x2a9496();
    } catch (_0x453d21) {
      console.warn("[polaris-episode-debug] rerender 异常:", _0x453d21 && _0x453d21.message);
    }
  }
  function _0x18d88a() {
    if (!_0x5daf3f) {
      return;
    }
    var _0x4bd707 = _0x5daf3f.querySelector(".ped-status");
    if (!_0x4bd707) {
      return;
    }
    _0x4bd707.innerHTML = "";
    var _0x5ea21b = _0x25bc5b();
    var _0x384921 = _0x347320();
    var _0x40c8a2 = _0x4f2e98();
    var _0x5a22d1 = _0x359c8a();
    var _0x46e559 = _0x55a5fd();
    var _0x14a847 = document.createElement("div");
    _0x14a847.innerHTML = "📁 路径: <b>" + _0x4d1a4a(_0x5ea21b) + "</b>  •  类型: <b>" + _0x4d1a4a(_0x384921) + "</b>  •  视频: <b>" + _0x40c8a2.length + "</b> 项  •  文件夹: <b>" + _0x5a22d1.length + "</b> 项";
    _0x4bd707.appendChild(_0x14a847);
    if (_0x46e559) {
      var _0x3bf549 = document.createElement("div");
      _0x3bf549.style.marginTop = "4px";
      var _0x577ebe = ["nfo", "anitomy", "wordsMatcher", "bangumi", "cascade", "cjkDice", "animeMap", "qualityTags", "userCorrections", "syncRest", "fieldMerge", "manualIdentify", "episodeDebug"];
      var _0x2680be = "";
      _0x577ebe.forEach(function (_0x55c8ef) {
        if (_0x55c8ef in _0x46e559) {
          var _0x5d0cb3 = _0x46e559[_0x55c8ef] === true;
          _0x2680be += "<span class=\"ped-pill" + (_0x5d0cb3 ? "" : " off") + "\">" + _0x4d1a4a(_0x55c8ef) + ": " + (_0x5d0cb3 ? "✓" : "✗") + "</span>";
        }
      });
      _0x3bf549.innerHTML = "⚙️ Polaris flags: " + _0x2680be;
      _0x4bd707.appendChild(_0x3bf549);
    } else {
      var _0x3e7f11 = document.createElement("div");
      _0x3e7f11.style.marginTop = "4px";
      _0x3e7f11.innerHTML = "⚠️ <span class=\"ped-no\">PLAYER_CONFIG.scraping 不可读</span>";
      _0x4bd707.appendChild(_0x3e7f11);
    }
  }
  function _0x14ad2b(_0x52d17a, _0x145720) {
    if (_0x52d17a == null) {
      return "<span class=\"ped-null\">null</span>";
    }
    if (_0x145720 === "bool") {
      if (_0x52d17a) {
        return "<span class=\"ped-yes\">✓</span>";
      } else {
        return "<span class=\"ped-no\">✗</span>";
      }
    }
    if (_0x145720 === "urlExist") {
      if (_0x52d17a) {
        return "<span class=\"ped-yes\">✓</span>";
      } else {
        return "<span class=\"ped-no\">✗</span>";
      }
    }
    return _0x4d1a4a(String(_0x52d17a));
  }
  function _0x5266b1() {
    if (!_0x5daf3f) {
      return;
    }
    var _0x2d8255 = _0x5daf3f.querySelectorAll(".ped-section");
    if (!_0x2d8255 || _0x2d8255.length < 1) {
      return;
    }
    var _0x1913be = _0x2d8255[0];
    var _0x59f263 = _0x1913be.querySelector(".ped-section-title");
    var _0x9c1f8a = _0x1913be.querySelector(".ped-section-body");
    if (!_0x9c1f8a) {
      return;
    }
    var _0x173308 = _0x4f2e98();
    if (_0x59f263) {
      _0x59f263.textContent = "① cbVideos 全字段表(共 " + _0x173308.length + " 项)— 关键看 episode / season / episodeStill 是否为 null";
    }
    _0x9c1f8a.innerHTML = "";
    if (_0x173308.length === 0) {
      var _0x1b1e05 = document.createElement("div");
      _0x1b1e05.className = "ped-empty";
      _0x1b1e05.textContent = "当前 cbVideos 为空(未在云盘浏览器视图,或目录还没有视频文件)";
      _0x9c1f8a.appendChild(_0x1b1e05);
      return;
    }
    var _0x537f0d = document.createElement("table");
    _0x537f0d.className = "ped-table";
    var _0x53d3eb = ["idx", "name", "title", "episode", "season", "epStill", "sPoster", "poster", "tmdbId", "type", "unrslvd"];
    var _0x557563 = "<tr>";
    _0x53d3eb.forEach(function (_0x59aa10) {
      _0x557563 += "<th>" + _0x4d1a4a(_0x59aa10) + "</th>";
    });
    _0x557563 += "</tr>";
    var _0x303d25 = "";
    for (var _0x107b0d = 0; _0x107b0d < _0x173308.length; _0x107b0d++) {
      var _0x13a5a2 = _0x173308[_0x107b0d] || {};
      _0x303d25 += "<tr><td>" + _0x107b0d + "</td><td>" + _0x14ad2b(_0x13a5a2.name) + "</td><td>" + _0x14ad2b(_0x13a5a2.title) + "</td><td>" + _0x14ad2b(_0x13a5a2.episode) + "</td><td>" + _0x14ad2b(_0x13a5a2.season) + "</td><td>" + _0x14ad2b(_0x13a5a2.episodeStill, "urlExist") + "</td><td>" + _0x14ad2b(_0x13a5a2.seasonPoster, "urlExist") + "</td><td>" + _0x14ad2b(_0x13a5a2.poster, "urlExist") + "</td><td>" + _0x14ad2b(_0x13a5a2.tmdbId ?? _0x13a5a2.id) + "</td><td>" + _0x14ad2b(_0x13a5a2.type) + "</td><td>" + _0x14ad2b(_0x13a5a2._cbEpUnresolved, "bool") + "</td></tr>";
    }
    _0x537f0d.innerHTML = _0x557563 + _0x303d25;
    _0x9c1f8a.appendChild(_0x537f0d);
    var _0x3549cb = document.createElement("div");
    _0x3549cb.style.cssText = "margin-top:6px;color:#7d8ba0;font-size:10px;";
    _0x3549cb.innerHTML = "图例:✓=URL 存在  ✗=null/缺失  null=字段未赋值。若 episode/season 列大量为 null → pwParse 没解析出集号;若 epStill 全 ✗ 但 poster 全 ✓ → 三级回落到主海报(就是当前\"15 张同图\"的现象)。";
    _0x9c1f8a.appendChild(_0x3549cb);
  }
  function _0x46f53a() {
    if (!_0x5daf3f) {
      return;
    }
    var _0x4c3089 = _0x5daf3f.querySelectorAll(".ped-section");
    if (!_0x4c3089 || _0x4c3089.length < 2) {
      return;
    }
    var _0x18c3b8 = _0x4c3089[1];
    var _0x4730dc = _0x18c3b8.querySelector(".ped-section-body");
    if (!_0x4730dc) {
      return;
    }
    _0x4730dc.innerHTML = "";
    if (typeof _0x592a47.pwParse !== "function") {
      var _0x196219 = document.createElement("div");
      _0x196219.className = "ped-empty";
      _0x196219.innerHTML = "<span class=\"ped-no\">⚠️ window.pwParse 不可用</span>(主代码未加载或函数未挂全局)";
      _0x4730dc.appendChild(_0x196219);
      return;
    }
    var _0x1f9b97 = _0x4f2e98();
    if (_0x1f9b97.length === 0) {
      var _0x4dc003 = document.createElement("div");
      _0x4dc003.className = "ped-empty";
      _0x4dc003.textContent = "(当前 cbVideos 为空,无文件名可解析)";
      _0x4730dc.appendChild(_0x4dc003);
      return;
    }
    var _0x1bcbdc = "";
    try {
      var _0x454cc9 = _0x25bc5b();
      var _0x2fc387 = String(_0x454cc9).split(/[\/>]/).map(function (_0x454d8e) {
        return _0x454d8e.trim();
      }).filter(Boolean);
      _0x1bcbdc = _0x2fc387.length > 0 ? _0x2fc387[_0x2fc387.length - 1] : "";
    } catch (_0x128421) {}
    if (_0x1bcbdc) {
      var _0x544bc6 = document.createElement("div");
      _0x544bc6.className = "ped-ep-row";
      _0x544bc6.style.borderLeftColor = "#7fcf90";
      var _0x200cea = null;
      try {
        _0x200cea = _0x592a47.pwParse(_0x1bcbdc);
      } catch (_0x5f22a6) {
        _0x200cea = {
          _error: _0x5f22a6 && _0x5f22a6.message
        };
      }
      _0x544bc6.innerHTML = "<b style=\"color:#9cc4ff\">[文件夹名]</b> \"" + _0x4d1a4a(_0x1bcbdc) + "\"<br>   → " + _0x4d1a4a(_0x4ec62d(_0x200cea, 0));
      _0x4730dc.appendChild(_0x544bc6);
    }
    var _0x752347 = {};
    var _0x62dff8 = [];
    for (var _0x3236ea = 0; _0x3236ea < _0x1f9b97.length; _0x3236ea++) {
      var _0x347fc1 = _0x1f9b97[_0x3236ea] && _0x1f9b97[_0x3236ea].name || "";
      if (!_0x347fc1) {
        continue;
      }
      if (!_0x752347[_0x347fc1]) {
        _0x752347[_0x347fc1] = 1;
        _0x62dff8.push(_0x347fc1);
      } else {
        _0x752347[_0x347fc1]++;
      }
    }
    if (_0x62dff8.length === 0) {
      var _0x2c2136 = document.createElement("div");
      _0x2c2136.className = "ped-empty";
      _0x2c2136.textContent = "(cbVideos 中所有 video.name 为空)";
      _0x4730dc.appendChild(_0x2c2136);
      return;
    }
    _0x62dff8.slice(0, 60).forEach(function (_0x1ec4bf) {
      var _0x186f62 = document.createElement("div");
      _0x186f62.className = "ped-ep-row";
      var _0x31d48e = null;
      try {
        _0x31d48e = _0x592a47.pwParse(_0x1ec4bf);
      } catch (_0x290d11) {
        _0x31d48e = {
          _error: _0x290d11 && _0x290d11.message
        };
      }
      var _0x483dee = _0x752347[_0x1ec4bf] > 1 ? " <span style=\"color:#a0a0a0\">(出现 " + _0x752347[_0x1ec4bf] + " 次)</span>" : "";
      _0x186f62.innerHTML = "<b>\"" + _0x4d1a4a(_0x1ec4bf) + "\"</b>" + _0x483dee + "<br>   → " + _0x4d1a4a(_0x4ec62d(_0x31d48e, 0));
      _0x4730dc.appendChild(_0x186f62);
    });
    if (_0x62dff8.length > 60) {
      var _0x3c611b = document.createElement("div");
      _0x3c611b.style.cssText = "margin-top:6px;color:#7d8ba0;font-size:10px;";
      _0x3c611b.textContent = "(还有 " + (_0x62dff8.length - 60) + " 个不同文件名,导出文本时全部包含)";
      _0x4730dc.appendChild(_0x3c611b);
    }
  }
  function _0x2a9496() {
    if (!_0x5daf3f) {
      return;
    }
    var _0x2dc627 = _0x5daf3f.querySelectorAll(".ped-section");
    if (!_0x2dc627 || _0x2dc627.length < 3) {
      return;
    }
    var _0x531bc6 = _0x2dc627[2];
    var _0x1661af = _0x531bc6.querySelector(".ped-section-body");
    if (!_0x1661af) {
      return;
    }
    _0x1661af.innerHTML = "";
    if (_0x5a3ffc) {
      var _0x2f9cb3 = document.createElement("div");
      _0x2f9cb3.style.cssText = "padding:8px 10px;margin-bottom:8px;border-radius:4px;background:#3a2a14;border:1px solid #8b6914;color:#ffd086;font-size:12px;line-height:1.5;";
      _0x2f9cb3.innerHTML = "⚠️ <b>日志捕获被前端安全模块阻止</b>(预期行为)<br>原因:CinemaSecurity.protectConsole 在 polaris-episode-debug 之前 freeze 了 console.log。<br>影响:仅本区域无数据;cbVideos 字段表 / pwParse 解析诊断 <b>完全正常</b>,可正常用于排查。";
      _0x1661af.appendChild(_0x2f9cb3);
    }
    var _0x4ca2b1 = document.createElement("div");
    _0x4ca2b1.className = "ped-log-list";
    if (_0x5ee2db.length === 0) {
      _0x4ca2b1.innerHTML = "<div class=\"ped-empty\">(暂无日志。触发一次刮削/切目录后会有数据,或检查 episodeDebug.enabled 是否为 true)</div>";
    } else {
      for (var _0x34fb99 = 0; _0x34fb99 < _0x5ee2db.length; _0x34fb99++) {
        var _0x5b87db = _0x34cf55(_0x5ee2db[_0x34fb99]);
        _0x4ca2b1.appendChild(_0x5b87db);
      }
    }
    _0x1661af.appendChild(_0x4ca2b1);
    _0x4ca2b1.scrollTop = _0x4ca2b1.scrollHeight;
  }
  function _0x34cf55(_0x31bb2a) {
    var _0x10dc53 = document.createElement("div");
    _0x10dc53.className = "ped-log-row lvl-" + _0x31bb2a.level;
    _0x10dc53.innerHTML = "<span class=\"ped-log-time\">" + _0x7e54c8(_0x31bb2a.t) + "</span>" + _0x4d1a4a(_0x31bb2a.msg);
    return _0x10dc53;
  }
  function _0x1e4a17(_0x3a967f) {
    if (!_0x5daf3f) {
      return;
    }
    var _0x34d69b = _0x5daf3f.querySelector(".ped-log-list");
    if (!_0x34d69b) {
      return;
    }
    var _0x29fce9 = _0x34d69b.querySelector(".ped-empty");
    if (_0x29fce9) {
      _0x34d69b.innerHTML = "";
    }
    _0x34d69b.appendChild(_0x34cf55(_0x3a967f));
    _0x34d69b.scrollTop = _0x34d69b.scrollHeight;
  }
  function _0x5a1b7c(_0x1bec8f) {
    if (!_0x5daf3f) {
      return;
    }
    if (_0x1bec8f.button !== 0) {
      return;
    }
    if (_0x1bec8f.target && _0x1bec8f.target.classList && _0x1bec8f.target.classList.contains("ped-close")) {
      return;
    }
    var _0x4e1d15 = _0x5daf3f.getBoundingClientRect();
    _0x2a31f3 = {
      dx: _0x1bec8f.clientX - _0x4e1d15.left,
      dy: _0x1bec8f.clientY - _0x4e1d15.top
    };
    _0x1bec8f.preventDefault();
  }
  function _0x56d991(_0x282f2d) {
    if (!_0x2a31f3 || !_0x5daf3f) {
      return;
    }
    var _0x12f6a5 = _0x282f2d.clientX - _0x2a31f3.dx;
    var _0x475146 = _0x282f2d.clientY - _0x2a31f3.dy;
    _0x12f6a5 = Math.max(0, Math.min(_0x592a47.innerWidth - 80, _0x12f6a5));
    _0x475146 = Math.max(0, Math.min(_0x592a47.innerHeight - 40, _0x475146));
    _0x5daf3f.style.left = _0x12f6a5 + "px";
    _0x5daf3f.style.top = _0x475146 + "px";
    _0x5daf3f.style.right = "auto";
  }
  function _0x4cd2da() {
    _0x2a31f3 = null;
  }
  function _0x28a4bd() {
    var _0x20e686 = [];
    _0x20e686.push("=== Polaris Episode Debug Export ===");
    _0x20e686.push("时间: " + _0x3205fc(new Date()));
    _0x20e686.push("UA: " + (navigator && navigator.userAgent || "(n/a)"));
    _0x20e686.push("");
    _0x20e686.push("--- 当前上下文 ---");
    _0x20e686.push("路径: " + _0x25bc5b());
    _0x20e686.push("云盘类型: " + _0x347320());
    var _0x4d1891 = _0x4f2e98();
    var _0x1cc791 = _0x359c8a();
    _0x20e686.push("cbVideos 数量: " + _0x4d1891.length);
    _0x20e686.push("cbFolders 数量: " + _0x1cc791.length);
    _0x20e686.push("");
    _0x20e686.push("--- PLAYER_CONFIG.scraping flags ---");
    var _0x170d21 = _0x55a5fd();
    if (_0x170d21) {
      Object.keys(_0x170d21).forEach(function (_0x2c53c1) {
        _0x20e686.push("  " + _0x2c53c1 + " = " + (_0x170d21[_0x2c53c1] === true ? "true" : _0x170d21[_0x2c53c1] === false ? "false" : _0x4ec62d(_0x170d21[_0x2c53c1], 0)));
      });
    } else {
      _0x20e686.push("  (PLAYER_CONFIG.scraping 不可读)");
    }
    _0x20e686.push("");
    _0x20e686.push("--- cbVideos (" + _0x4d1891.length + " 项)完整数据 ---");
    for (var _0x318054 = 0; _0x318054 < _0x4d1891.length; _0x318054++) {
      var _0x352d1d = _0x4d1891[_0x318054] || {};
      var _0x452cc7 = {
        idx: _0x318054,
        name: _0x352d1d.name,
        title: _0x352d1d.title,
        path: _0x352d1d.path,
        episode: _0x352d1d.episode,
        season: _0x352d1d.season,
        type: _0x352d1d.type,
        tmdbId: _0x352d1d.tmdbId ?? _0x352d1d.id,
        episodeStill: _0x352d1d.episodeStill ? _0xe3d49a(_0x352d1d.episodeStill, 100) : null,
        seasonPoster: _0x352d1d.seasonPoster ? _0xe3d49a(_0x352d1d.seasonPoster, 100) : null,
        poster: _0x352d1d.poster ? _0xe3d49a(_0x352d1d.poster, 100) : null,
        backdrop: _0x352d1d.backdrop ? _0xe3d49a(_0x352d1d.backdrop, 100) : null,
        episodeName: _0x352d1d.episodeName,
        episodeOverview: _0x352d1d.episodeOverview ? _0xe3d49a(_0x352d1d.episodeOverview, 80) : null,
        durationStr: _0x352d1d.durationStr,
        size: _0x352d1d.size,
        _cbEpUnresolved: _0x352d1d._cbEpUnresolved
      };
      _0x20e686.push("[" + _0x318054 + "] " + _0x4ec62d(_0x452cc7, 2));
    }
    _0x20e686.push("");
    _0x20e686.push("--- pwParse 解析诊断 ---");
    if (typeof _0x592a47.pwParse !== "function") {
      _0x20e686.push("  ⚠️ window.pwParse 不可用");
    } else {
      var _0x49ffbb = "";
      try {
        var _0x5c68f2 = _0x25bc5b();
        var _0x58e0e4 = String(_0x5c68f2).split(/[\/>]/).map(function (_0x2451e1) {
          return _0x2451e1.trim();
        }).filter(Boolean);
        _0x49ffbb = _0x58e0e4.length > 0 ? _0x58e0e4[_0x58e0e4.length - 1] : "";
      } catch (_0x54fc4c) {}
      if (_0x49ffbb) {
        var _0x2854a4 = null;
        try {
          _0x2854a4 = _0x592a47.pwParse(_0x49ffbb);
        } catch (_0x4ff6e9) {
          _0x2854a4 = {
            _error: _0x4ff6e9 && _0x4ff6e9.message
          };
        }
        _0x20e686.push("[文件夹名] \"" + _0x49ffbb + "\"");
        _0x20e686.push("  → " + _0x4ec62d(_0x2854a4, 2));
      }
      var _0x5e5077 = {};
      var _0x2add89 = [];
      for (var _0x2d5085 = 0; _0x2d5085 < _0x4d1891.length; _0x2d5085++) {
        var _0x3651d3 = _0x4d1891[_0x2d5085] && _0x4d1891[_0x2d5085].name || "";
        if (!_0x3651d3) {
          continue;
        }
        if (!_0x5e5077[_0x3651d3]) {
          _0x5e5077[_0x3651d3] = 1;
          _0x2add89.push(_0x3651d3);
        } else {
          _0x5e5077[_0x3651d3]++;
        }
      }
      _0x2add89.forEach(function (_0x5afcd3) {
        var _0x22d875 = null;
        try {
          _0x22d875 = _0x592a47.pwParse(_0x5afcd3);
        } catch (_0x427990) {
          _0x22d875 = {
            _error: _0x427990 && _0x427990.message
          };
        }
        _0x20e686.push("\"" + _0x5afcd3 + "\"" + (_0x5e5077[_0x5afcd3] > 1 ? " (×" + _0x5e5077[_0x5afcd3] + ")" : ""));
        _0x20e686.push("  → " + _0x4ec62d(_0x22d875, 2));
      });
    }
    _0x20e686.push("");
    _0x20e686.push("--- 实时日志([CloudBrowser]/[Polaris]/[CB-EP],共 " + _0x5ee2db.length + " 条)---");
    if (_0x5a3ffc) {
      _0x20e686.push("  ⚠️ 日志捕获被前端安全模块阻止(预期行为,慢启动设备触发)");
      _0x20e686.push("  原因:CinemaSecurity.protectConsole 在 polaris-episode-debug 之前 freeze 了 console.log");
      _0x20e686.push("  影响:仅本区无数据;上面的 cbVideos / pwParse 诊断完全正常");
    } else if (_0x5ee2db.length === 0) {
      _0x20e686.push("  (无)");
    } else {
      for (var _0x2de526 = 0; _0x2de526 < _0x5ee2db.length; _0x2de526++) {
        var _0x4184d8 = _0x5ee2db[_0x2de526];
        _0x20e686.push("[" + _0x7e54c8(_0x4184d8.t) + "] [" + _0x4184d8.level + "] " + _0x4184d8.msg);
      }
    }
    _0x20e686.push("");
    _0x20e686.push("=== 结束 ===");
    return _0x20e686.join("\n");
  }
  function _0x4286b8(_0x3598ef) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(_0x3598ef);
      }
    } catch (_0x37eb9a) {}
    return new Promise(function (_0x4161b6, _0x5b3c59) {
      try {
        var _0x200b91 = document.createElement("textarea");
        _0x200b91.value = _0x3598ef;
        _0x200b91.style.cssText = "position:fixed;top:-9999px;left:-9999px;opacity:0;";
        document.body.appendChild(_0x200b91);
        _0x200b91.select();
        var _0x2ab7af = false;
        try {
          _0x2ab7af = document.execCommand("copy");
        } catch (_0x4f7ffd) {}
        document.body.removeChild(_0x200b91);
        if (_0x2ab7af) {
          _0x4161b6();
        } else {
          _0x5b3c59(new Error("execCommand copy 失败"));
        }
      } catch (_0x3097a0) {
        _0x5b3c59(_0x3097a0);
      }
    });
  }
  function _0x3ec5d8(_0x1531ba) {
    var _0x277e1b = _0x28a4bd();
    var _0xd5c064 = _0x4286b8(_0x277e1b);
    if (_0xd5c064 && typeof _0xd5c064.then === "function") {
      _0xd5c064.then(function () {
        _0x2cfd64(_0x1531ba, "✅ 已复制", "primary");
      }).catch(function (_0x2567fa) {
        _0x2cfd64(_0x1531ba, "❌ 复制失败", "danger");
        console.warn("[polaris-episode-debug] copy 失败:", _0x2567fa && _0x2567fa.message);
      });
    }
  }
  function _0x52ce30() {
    try {
      var _0x375e1a = _0x28a4bd();
      var _0x2abdba = new Blob([_0x375e1a], {
        type: "text/plain;charset=utf-8"
      });
      var _0x5b4692 = URL.createObjectURL(_0x2abdba);
      var _0x4d302e = document.createElement("a");
      _0x4d302e.href = _0x5b4692;
      _0x4d302e.download = "polaris-episode-debug-" + _0x3205fc(new Date()).replace(/[\s:]/g, "-") + ".txt";
      document.body.appendChild(_0x4d302e);
      _0x4d302e.click();
      setTimeout(function () {
        try {
          document.body.removeChild(_0x4d302e);
        } catch (_0x3698f1) {}
        try {
          URL.revokeObjectURL(_0x5b4692);
        } catch (_0x35bbe5) {}
      }, 1000);
    } catch (_0x53a401) {
      console.warn("[polaris-episode-debug] download 失败:", _0x53a401 && _0x53a401.message);
    }
  }
  function _0x2cfd64(_0x286fa2, _0x4cc767, _0x3339f5) {
    if (!_0x286fa2) {
      return;
    }
    var _0x3f0847 = _0x286fa2.textContent;
    var _0x239450 = _0x286fa2.className;
    _0x286fa2.textContent = _0x4cc767;
    if (_0x3339f5) {
      _0x286fa2.className = "ped-btn " + _0x3339f5;
    }
    setTimeout(function () {
      _0x286fa2.textContent = _0x3f0847;
      _0x286fa2.className = _0x239450;
    }, 1500);
  }
  function _0x4a8d1a() {
    if (!_0x5daf3f) {
      _0xe08124();
    }
  }
  function _0x3bc1b6() {
    if (_0x5daf3f) {
      _0x3bd30b();
    }
  }
  function _0x3b4f02() {
    if (_0x5daf3f) {
      _0x3bc1b6();
    } else {
      _0x4a8d1a();
    }
  }
  function _0xc87b2b(_0x3b779f) {
    var _0x4d1f4d = String(_0x3b779f || "").toLowerCase().split("+").map(function (_0x595248) {
      return _0x595248.trim();
    });
    return {
      ctrl: _0x4d1f4d.indexOf("ctrl") !== -1,
      shift: _0x4d1f4d.indexOf("shift") !== -1,
      alt: _0x4d1f4d.indexOf("alt") !== -1,
      meta: _0x4d1f4d.indexOf("meta") !== -1 || _0x4d1f4d.indexOf("cmd") !== -1,
      key: _0x4d1f4d[_0x4d1f4d.length - 1] || ""
    };
  }
  var _0x1ac1c0 = _0xc87b2b(_0xb66ef2().hotkey);
  function _0x5b8da1(_0x20d172) {
    try {
      if (_0x20d172.key === "Escape" && _0x5daf3f) {
        _0x20d172.preventDefault();
        _0x20d172.stopPropagation();
        _0x3bc1b6();
        return;
      }
      var _0x2bed08 = (_0x20d172.key || "").toLowerCase();
      if (_0x2bed08 !== _0x1ac1c0.key) {
        return;
      }
      if (!!_0x20d172.ctrlKey !== _0x1ac1c0.ctrl) {
        return;
      }
      if (!!_0x20d172.shiftKey !== _0x1ac1c0.shift) {
        return;
      }
      if (!!_0x20d172.altKey !== _0x1ac1c0.alt) {
        return;
      }
      if (!!_0x20d172.metaKey !== _0x1ac1c0.meta) {
        return;
      }
      _0x20d172.preventDefault();
      _0x20d172.stopPropagation();
      _0x3b4f02();
    } catch (_0x32f991) {}
  }
  _0x2a412d.ui = _0x2a412d.ui || {};
  _0x2a412d.ui.openDebugPanel = _0x4a8d1a;
  _0x2a412d.ui.closeDebugPanel = _0x3bc1b6;
  _0x2a412d.ui.toggleDebugPanel = _0x3b4f02;
  _0x2a412d.ui.exportDebugText = _0x28a4bd;
  _0x2a412d.ui._episodeDebugLoaded = true;
  _0x2a412d.register("polaris-episode-debug", async function () {
    var _0x588907 = _0xb66ef2();
    if (!_0x588907.enabled) {
      return;
    }
    _0x1ac1c0 = _0xc87b2b(_0x588907.hotkey);
    document.addEventListener("keydown", _0x5b8da1, true);
    _0x3bd53d();
  });
})(typeof window !== "undefined" ? window : this);