/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/ipc-shim.js
 * 全局导出: require, _mpvGetInfoSafe, _selectedEngineAvailable, _selectedEngineCanAttemptStart
 * IPC 命令: shell-open-external, shell-open-path-secure, shell-show-item-in-folder, mpv-get-info, pro-integrity-status, pro-tamper-status, pro-monitor-stats
 * 中文文案: [ipc-shim] Electron 环境检测到, shim 进入 no-op 模式, [ipc-shim] 既非 Tauri 也非 Electron, shim 不激活, [ipc-shim] Tauri 环境检测到, 启用兼容层, [ipc-shim] Tauri __TAURI__ API 缺失, shim 无法工作, [ipc-shim] listener 错误 (, [ipc-shim] once listener 错误 (, [ipc-shim] sendSync 未预缓存 (业务方应有 localStorage 兜底):, [ipc-shim] clipboard.writeImage 暂未完整迁移, 跳过, [ipc-shim] fs.existsSync 同步不可用, 返回 false:, [ipc-shim] fs.readFileSync 同步不可用, 返回, [ipc-shim] child_process.exec 未桥接:, [ipc-shim] child_process.execSync 在 Tauri 下不可用
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0xf4734b) {
  'use strict';

  _0xf4734b.pwCanonicalServerKey = function (_0x4c0367) {
    return String(_0x4c0367 || "").trim().replace(/\/+$/, "").toLowerCase();
  };
  try {
    document.addEventListener("contextmenu", function (_0x128668) {
      _0x128668.preventDefault();
      return false;
    }, true);
    document.addEventListener("keydown", function (_0x126459) {
      if (_0x126459.key === "F12" || _0x126459.ctrlKey && _0x126459.shiftKey && (_0x126459.key === "I" || _0x126459.key === "i" || _0x126459.key === "J" || _0x126459.key === "j" || _0x126459.key === "C" || _0x126459.key === "c") || _0x126459.ctrlKey && !_0x126459.shiftKey && !_0x126459.altKey && (_0x126459.key === "U" || _0x126459.key === "u")) {
        _0x126459.preventDefault();
        _0x126459.stopPropagation();
        return false;
      }
    }, true);
  } catch (_0x819828) {}
  var _0xf7d85f = typeof _0xf4734b.__TAURI__ !== "undefined" || typeof _0xf4734b.__TAURI_INTERNALS__ !== "undefined";
  var _0x1c7a59 = typeof _0xf4734b.process === "object" && _0xf4734b.process !== null && typeof _0xf4734b.process.versions === "object" && _0xf4734b.process.versions !== null && typeof _0xf4734b.process.versions.electron === "string";
  if (_0x1c7a59 && !_0xf7d85f) {
    try {
      console.log("[ipc-shim] Electron 环境检测到, shim 进入 no-op 模式");
    } catch (_0x3b56f0) {}
    return;
  }
  if (!_0xf7d85f) {
    try {
      console.warn("[ipc-shim] 既非 Tauri 也非 Electron, shim 不激活");
    } catch (_0x34a7ee) {}
    return;
  }
  try {
    console.log("[ipc-shim] Tauri 环境检测到, 启用兼容层");
  } catch (_0x2603bb) {}
  var _0x5bfafa = _0xf4734b.__TAURI__;
  var _0x394060 = _0x5bfafa && _0x5bfafa.core && _0x5bfafa.core.invoke ? _0x5bfafa.core.invoke : null;
  var _0x132d71 = _0x5bfafa && _0x5bfafa.event && _0x5bfafa.event.listen ? _0x5bfafa.event.listen : null;
  var _0x4d3428 = _0x5bfafa && _0x5bfafa.event && _0x5bfafa.event.emit ? _0x5bfafa.event.emit : null;
  if (!_0x394060 || !_0x132d71) {
    try {
      console.error("[ipc-shim] Tauri __TAURI__ API 缺失, shim 无法工作");
    } catch (_0x437848) {}
    return;
  }
  var _0xbed092 = ["tmdb.myvideoplayer.icu", "t.myvideoplayer.icu", "api2.myvideoplayer.icu", "myvideoplayer.icu", "api.themoviedb.org", "movie.douban.com", "thexem.info", "api.bgm.tv"];
  function _0x395e13(_0x4b1c98) {
    try {
      var _0x1b9171 = new URL(String(_0x4b1c98)).hostname.toLowerCase();
      for (var _0x27ca7a = 0; _0x27ca7a < _0xbed092.length; _0x27ca7a++) {
        if (_0x1b9171 === _0xbed092[_0x27ca7a]) {
          return true;
        }
      }
    } catch (_0x41675f) {}
    return false;
  }
  var _0x55cad9 = 0;
  _0xf4734b.__polarisFetch = function (_0x5a0371, _0xe557c5, _0x346632) {
    return new Promise(function (_0x5e257a) {
      var _0x36cf88 = typeof _0x346632 === "number" && _0x346632 > 0 ? _0x346632 : 15000;
      var _0x1019a6 = "ff-" + Date.now().toString(36) + "-" + (++_0x55cad9).toString(36);
      var _0xe1a26a = false;
      var _0x51c15c = _0xe557c5 && _0xe557c5.signal;
      var _0x546297 = null;
      function _0x389ae5() {
        try {
          _0x394060("frontend_fetch_cancel", {
            requestId: _0x1019a6
          }).catch(function () {});
        } catch (_0x3c3550) {}
      }
      var _0x14f64d = setTimeout(function () {
        _0x389ae5();
        _0x5c7ea4(null);
      }, _0x36cf88);
      function _0x5c7ea4(_0x3526a0) {
        if (_0xe1a26a) {
          return;
        }
        _0xe1a26a = true;
        try {
          clearTimeout(_0x14f64d);
        } catch (_0x598cea) {}
        try {
          if (_0x51c15c && _0x546297) {
            _0x51c15c.removeEventListener("abort", _0x546297);
          }
        } catch (_0x4de6b8) {}
        _0x5e257a(_0x3526a0);
      }
      try {
        var _0x4ecf67 = String(_0x5a0371);
        var _0x55ce0c = _0xe557c5 && _0xe557c5.method ? String(_0xe557c5.method).toUpperCase() : "GET";
        if (_0x55ce0c !== "GET") {
          _0x5c7ea4(null);
          return;
        }
        if (_0x51c15c && _0x51c15c.aborted) {
          _0x5c7ea4(null);
          return;
        }
        if (!_0x395e13(_0x4ecf67)) {
          _0x5c7ea4(null);
          return;
        }
        if (_0x51c15c && typeof _0x51c15c.addEventListener === "function") {
          _0x546297 = function () {
            _0x389ae5();
            _0x5c7ea4(null);
          };
          _0x51c15c.addEventListener("abort", _0x546297, {
            once: true
          });
        }
        var _0x3dc255 = {
          url: _0x4ecf67,
          requestId: _0x1019a6,
          timeoutMs: Math.max(1000, Math.min(60000, Math.round(_0x36cf88)))
        };
        if (_0xe557c5 && _0xe557c5.polarisPriority === "background") {
          _0x3dc255.priority = "background";
        }
        _0x394060("frontend_fetch", _0x3dc255).then(function (_0x196a10) {
          try {
            if (_0x196a10 && !_0x196a10.error && typeof _0x196a10.bodyText === "string") {
              var _0x336105 = typeof _0x196a10.status === "number" && _0x196a10.status >= 200 && _0x196a10.status <= 599 ? _0x196a10.status : 200;
              var _0x261e66 = _0x336105 === 101 || _0x336105 === 204 || _0x336105 === 205 || _0x336105 === 304;
              var _0x24af21 = typeof _0x196a10.contentType === "string" && _0x196a10.contentType ? _0x196a10.contentType : "application/json";
              _0x5c7ea4(new Response(_0x261e66 ? null : _0x196a10.bodyText, {
                status: _0x336105,
                headers: {
                  "content-type": _0x24af21
                }
              }));
            } else {
              _0x5c7ea4(null);
            }
          } catch (_0x4e06f1) {
            _0x5c7ea4(null);
          }
        }).catch(function () {
          _0x5c7ea4(null);
        });
      } catch (_0x50de5e) {
        _0x5c7ea4(null);
      }
    });
  };
  var _0x1c92dd = Object.freeze({
    playback: 0,
    detail: 1,
    "detail-background": 2,
    foreground: 3,
    normal: 4,
    background: 5
  });
  function _0x48ba00(_0x9b68a2) {
    return _0x9b68a2 === _0x1c92dd.detail || _0x9b68a2 === _0x1c92dd["detail-background"];
  }
  function _0x34583a(_0x2b9a83) {
    if (typeof _0x2b9a83 === "number" && _0x2b9a83 >= 0 && _0x2b9a83 <= 5) {
      return Math.floor(_0x2b9a83);
    }
    var _0xf0ccad = String(_0x2b9a83 || "").toLowerCase();
    if (Object.prototype.hasOwnProperty.call(_0x1c92dd, _0xf0ccad)) {
      return _0x1c92dd[_0xf0ccad];
    } else {
      return _0x1c92dd.normal;
    }
  }
  function _0xb28f41(_0x520b14) {
    try {
      return new URL(String(_0x520b14)).origin.toLowerCase();
    } catch (_0x14b88d) {
      return String(_0x520b14 || "");
    }
  }
  function _0x5dc63a(_0x3312f0) {
    try {
      return new DOMException(_0x3312f0 || "Aborted", "AbortError");
    } catch (_0x515ef6) {
      var _0x5e8610 = new Error(_0x3312f0 || "Aborted");
      _0x5e8610.name = "AbortError";
      return _0x5e8610;
    }
  }
  function _0xa875c2(_0x14df55, _0x38ac69) {
    var _0x5f12f2 = new Error(_0x38ac69 || _0x14df55);
    _0x5f12f2.name = _0x14df55;
    return _0x5f12f2;
  }
  function _0x401a74(_0x5ecad1) {
    var _0x27a3d9 = _0x5ecad1 || {};
    this._globalLimit = Math.max(2, Number(_0x27a3d9.globalLimit) || 8);
    this._perOriginLimit = Math.max(2, Number(_0x27a3d9.perOriginLimit) || 3);
    this._normalLimit = Math.max(1, Math.min(this._globalLimit, Number(_0x27a3d9.normalLimit) || 6));
    this._backgroundLimit = Math.max(1, Math.min(this._normalLimit, Number(_0x27a3d9.backgroundLimit) || 2));
    this._circuitThreshold = Math.max(2, Number(_0x27a3d9.circuitThreshold) || 3);
    this._circuitCooldownMs = Math.max(5000, Number(_0x27a3d9.circuitCooldownMs) || 30000);
    this._detailLimit = Math.max(1, Number(_0x27a3d9.detailLimit) || Math.max(1, this._globalLimit - 1));
    this._detailPerOriginLimit = Math.max(1, Number(_0x27a3d9.detailPerOriginLimit) || Math.max(1, this._perOriginLimit - 1));
    this._queues = [[], [], [], [], [], []];
    this._active = 0;
    this._activeNormal = 0;
    this._activeBackground = 0;
    this._activeDetail = 0;
    this._activeDetailByOrigin = Object.create(null);
    this._activeByOrigin = Object.create(null);
    this._circuits = Object.create(null);
    this._scopes = Object.create(null);
    this._drainPending = false;
  }
  _0x401a74.prototype._scheduleDrain = function () {
    if (this._drainPending) {
      return;
    }
    this._drainPending = true;
    var _0x26ab44 = this;
    Promise.resolve().then(function () {
      _0x26ab44._drainPending = false;
      _0x26ab44._drain();
    });
  };
  _0x401a74.prototype._removeAbortListener = function (_0x6ce99c) {
    try {
      if (_0x6ce99c.signal && _0x6ce99c.abortHandler) {
        _0x6ce99c.signal.removeEventListener("abort", _0x6ce99c.abortHandler);
      }
    } catch (_0x16daad) {}
    _0x6ce99c.abortHandler = null;
  };
  _0x401a74.prototype._settleQueuedError = function (_0x2834ba, _0x3b6415) {
    _0x2834ba.completed = true;
    this._removeAbortListener(_0x2834ba);
    if (!_0x2834ba.settled) {
      _0x2834ba.settled = true;
      _0x2834ba.reject(_0x3b6415);
    }
  };
  _0x401a74.prototype._circuitBlocks = function (_0x511bb9) {
    if (_0x511bb9.priority <= _0x1c92dd.foreground) {
      return false;
    }
    var _0x18a417 = this._circuits[_0x511bb9.origin];
    return !!_0x18a417 && !!(_0x18a417.openUntil > Date.now());
  };
  _0x401a74.prototype._canStart = function (_0x50d709) {
    if (_0x48ba00(_0x50d709.priority)) {
      if (this._activeDetail >= this._detailLimit) {
        return false;
      }
      var _0x1fcd85 = this._activeDetailByOrigin[_0x50d709.origin] || 0;
      if (_0x1fcd85 >= this._detailPerOriginLimit) {
        return false;
      }
      if (_0x50d709.priority === _0x1c92dd["detail-background"] && (this._activeDetail >= Math.max(1, this._detailLimit - 1) || _0x1fcd85 >= Math.max(1, this._detailPerOriginLimit - 1))) {
        return false;
      }
      return true;
    }
    if (this._active >= this._globalLimit) {
      return false;
    }
    var _0x74dadb = this._activeByOrigin[_0x50d709.origin] || 0;
    if (_0x74dadb >= this._perOriginLimit) {
      return false;
    }
    if (_0x50d709.priority !== _0x1c92dd.playback && this._active >= Math.max(1, this._globalLimit - 1)) {
      return false;
    }
    if (_0x50d709.priority !== _0x1c92dd.playback && _0x74dadb >= Math.max(1, this._perOriginLimit - 1)) {
      return false;
    }
    if (_0x50d709.priority >= _0x1c92dd.normal && this._activeNormal >= this._normalLimit) {
      return false;
    }
    if (_0x50d709.priority === _0x1c92dd.background && this._activeBackground >= this._backgroundLimit) {
      return false;
    }
    return true;
  };
  _0x401a74.prototype._takeNextFrom = function (_0x5bbb11) {
    var _0x23847c = this._queues[_0x5bbb11];
    for (var _0x396be5 = 0; _0x396be5 < _0x23847c.length;) {
      var _0x36c146 = _0x23847c[_0x396be5];
      if (_0x36c146.cancelled || _0x36c146.completed) {
        _0x23847c.splice(_0x396be5, 1);
        continue;
      }
      if (this._circuitBlocks(_0x36c146)) {
        _0x23847c.splice(_0x396be5, 1);
        this._settleQueuedError(_0x36c146, _0xa875c2("MediaServerCircuitOpenError", "Media server is temporarily unavailable"));
        continue;
      }
      if (this._canStart(_0x36c146)) {
        _0x23847c.splice(_0x396be5, 1);
        return _0x36c146;
      }
      _0x396be5++;
    }
    return null;
  };
  _0x401a74.prototype._takeNext = function () {
    for (var _0x554c62 = 0; _0x554c62 < this._queues.length; _0x554c62++) {
      var _0x1571e0 = this._takeNextFrom(_0x554c62);
      if (_0x1571e0) {
        return _0x1571e0;
      }
    }
    return null;
  };
  _0x401a74.prototype._recordOutcome = function (_0x400721, _0x28f339, _0x2d3a6e) {
    if (_0x400721.cancelled || _0x2d3a6e && _0x2d3a6e.name === "AbortError") {
      return;
    }
    var _0x1c8a6c = false;
    if (_0x2d3a6e) {
      if (_0x2d3a6e.name === "TimeoutError" || _0x2d3a6e.name === "MediaServerBridgeError" || _0x2d3a6e.name === "MediaServerCircuitOpenError") {
        return;
      }
      _0x1c8a6c = true;
    } else {
      var _0x56d2af = _0x28f339 && typeof _0x28f339.status === "number" ? _0x28f339.status : 0;
      _0x1c8a6c = _0x56d2af === 429 || _0x56d2af >= 500;
    }
    var _0x5a88eb = this._circuits[_0x400721.origin] || {
      failures: 0,
      openUntil: 0,
      lastFailureAt: 0
    };
    if (!_0x1c8a6c) {
      _0x5a88eb.failures = 0;
      _0x5a88eb.openUntil = 0;
      _0x5a88eb.lastFailureAt = 0;
    } else {
      var _0x2a464d = Date.now();
      if (_0x5a88eb.failures > 0 && _0x5a88eb.lastFailureAt > 0 && _0x2a464d - _0x5a88eb.lastFailureAt > this._circuitCooldownMs) {
        _0x5a88eb.failures = 0;
      }
      _0x5a88eb.failures += 1;
      _0x5a88eb.lastFailureAt = _0x2a464d;
      if (_0x5a88eb.failures >= this._circuitThreshold) {
        _0x5a88eb.openUntil = _0x2a464d + this._circuitCooldownMs;
      }
    }
    this._circuits[_0x400721.origin] = _0x5a88eb;
  };
  _0x401a74.prototype._releaseActive = function (_0x539c58) {
    if (_0x539c58.completed) {
      return;
    }
    _0x539c58.completed = true;
    this._removeAbortListener(_0x539c58);
    if (_0x48ba00(_0x539c58.priority)) {
      this._activeDetail = Math.max(0, this._activeDetail - 1);
      var _0x493ea4 = Math.max(0, (this._activeDetailByOrigin[_0x539c58.origin] || 1) - 1);
      if (_0x493ea4) {
        this._activeDetailByOrigin[_0x539c58.origin] = _0x493ea4;
      } else {
        delete this._activeDetailByOrigin[_0x539c58.origin];
      }
      this._scheduleDrain();
      return;
    }
    this._active = Math.max(0, this._active - 1);
    if (_0x539c58.priority >= _0x1c92dd.normal) {
      this._activeNormal = Math.max(0, this._activeNormal - 1);
    }
    if (_0x539c58.priority === _0x1c92dd.background) {
      this._activeBackground = Math.max(0, this._activeBackground - 1);
    }
    var _0x73f741 = Math.max(0, (this._activeByOrigin[_0x539c58.origin] || 1) - 1);
    if (_0x73f741) {
      this._activeByOrigin[_0x539c58.origin] = _0x73f741;
    } else {
      delete this._activeByOrigin[_0x539c58.origin];
    }
    this._scheduleDrain();
  };
  _0x401a74.prototype._start = function (_0x4c9395) {
    var _0x3d1036 = this;
    _0x4c9395.started = true;
    if (_0x48ba00(_0x4c9395.priority)) {
      this._activeDetail += 1;
      this._activeDetailByOrigin[_0x4c9395.origin] = (this._activeDetailByOrigin[_0x4c9395.origin] || 0) + 1;
    } else {
      this._active += 1;
      this._activeByOrigin[_0x4c9395.origin] = (this._activeByOrigin[_0x4c9395.origin] || 0) + 1;
      if (_0x4c9395.priority >= _0x1c92dd.normal) {
        this._activeNormal += 1;
      }
      if (_0x4c9395.priority === _0x1c92dd.background) {
        this._activeBackground += 1;
      }
    }
    Promise.resolve().then(_0x4c9395.run).then(function (_0x47e3a9) {
      _0x3d1036._recordOutcome(_0x4c9395, _0x47e3a9, null);
      if (!_0x4c9395.settled) {
        _0x4c9395.settled = true;
        _0x4c9395.resolve(_0x47e3a9);
      }
    }, function (_0x83a876) {
      _0x3d1036._recordOutcome(_0x4c9395, null, _0x83a876);
      if (!_0x4c9395.settled) {
        _0x4c9395.settled = true;
        _0x4c9395.reject(_0x83a876);
      }
    }).then(function () {
      _0x3d1036._releaseActive(_0x4c9395);
    }, function () {
      _0x3d1036._releaseActive(_0x4c9395);
    });
  };
  _0x401a74.prototype._drain = function () {
    while (this._active < this._globalLimit) {
      var _0x55e3da = this._takeNext();
      if (!_0x55e3da) {
        break;
      }
      this._start(_0x55e3da);
    }
    while (true) {
      var _0x14289a = this._takeNextFrom(_0x1c92dd.detail) || this._takeNextFrom(_0x1c92dd["detail-background"]);
      if (!_0x14289a) {
        break;
      }
      this._start(_0x14289a);
    }
  };
  _0x401a74.prototype.schedule = function (_0x85d83c) {
    var _0x4b3041 = this;
    var _0x3490da = _0x85d83c && _0x85d83c.signal;
    if (_0x3490da && _0x3490da.aborted) {
      return Promise.reject(_0x5dc63a());
    }
    return new Promise(function (_0x4218cb, _0x2e754e) {
      var _0xdb07ec = {
        id: _0x85d83c.id,
        origin: _0x85d83c.origin,
        priority: _0x34583a(_0x85d83c.priority),
        signal: _0x3490da,
        run: _0x85d83c.run,
        cancel: _0x85d83c.cancel,
        resolve: _0x4218cb,
        reject: _0x2e754e,
        abortHandler: null,
        started: false,
        cancelled: false,
        settled: false,
        completed: false
      };
      _0xdb07ec.abortHandler = function () {
        if (_0xdb07ec.completed || _0xdb07ec.cancelled) {
          return;
        }
        _0xdb07ec.cancelled = true;
        if (_0xdb07ec.started && typeof _0xdb07ec.cancel === "function") {
          try {
            Promise.resolve(_0xdb07ec.cancel()).catch(function () {});
          } catch (_0x9cf3e5) {}
        }
        if (!_0xdb07ec.settled) {
          _0xdb07ec.settled = true;
          _0xdb07ec.reject(_0x5dc63a());
        }
        _0x4b3041._scheduleDrain();
      };
      try {
        if (_0x3490da && typeof _0x3490da.addEventListener === "function") {
          _0x3490da.addEventListener("abort", _0xdb07ec.abortHandler, {
            once: true
          });
        }
      } catch (_0x1d12de) {}
      _0x4b3041._queues[_0xdb07ec.priority].push(_0xdb07ec);
      _0x4b3041._scheduleDrain();
    });
  };
  _0x401a74.prototype.replaceScope = function (_0x5f2b95) {
    var _0x4d59a9 = String(_0x5f2b95 || "");
    if (!_0x4d59a9) {
      throw new Error("Media request scope requires a key");
    }
    var _0x6b30b5 = this._scopes[_0x4d59a9];
    if (_0x6b30b5) {
      try {
        _0x6b30b5.controller.abort();
      } catch (_0x59079d) {}
    }
    var _0x3c5922 = new AbortController();
    var _0x514d55 = {
      controller: _0x3c5922
    };
    this._scopes[_0x4d59a9] = _0x514d55;
    var _0x8cd0ef = this;
    return Object.freeze({
      signal: _0x3c5922.signal,
      cancel: function () {
        try {
          _0x3c5922.abort();
        } catch (_0x6bd2d1) {}
      },
      release: function () {
        if (_0x8cd0ef._scopes[_0x4d59a9] === _0x514d55) {
          delete _0x8cd0ef._scopes[_0x4d59a9];
        }
      }
    });
  };
  _0x401a74.prototype.cancelScope = function (_0x5cf515) {
    var _0x47ec8b = String(_0x5cf515 || "");
    var _0x16b121 = this._scopes[_0x47ec8b];
    if (!_0x16b121) {
      return false;
    }
    delete this._scopes[_0x47ec8b];
    try {
      _0x16b121.controller.abort();
    } catch (_0x3f3a9d) {}
    return true;
  };
  _0x401a74.prototype.debugState = function () {
    var _0x204006 = 0;
    for (var _0x166189 = 0; _0x166189 < this._queues.length; _0x166189++) {
      _0x204006 += this._queues[_0x166189].length;
    }
    var _0x3d00dd = 0;
    var _0x4d4e13 = Date.now();
    for (var _0xc71712 in this._circuits) {
      if (Object.prototype.hasOwnProperty.call(this._circuits, _0xc71712) && this._circuits[_0xc71712].openUntil > _0x4d4e13) {
        _0x3d00dd++;
      }
    }
    return Object.freeze({
      active: this._active,
      activeNormal: this._activeNormal,
      activeBackground: this._activeBackground,
      activeDetail: this._activeDetail,
      queued: _0x204006,
      openCircuits: _0x3d00dd,
      scopeCount: Object.keys(this._scopes).length
    });
  };
  var _0xff51b6 = new _0x401a74({
    globalLimit: 12,
    perOriginLimit: 6,
    normalLimit: 8,
    backgroundLimit: 4,
    circuitThreshold: 3,
    circuitCooldownMs: 30000
  });
  _0xf4734b.PolarisMediaRequestCoordinator = Object.freeze({
    priorities: _0x1c92dd,
    replaceScope: function (_0x2e3720) {
      return _0xff51b6.replaceScope(_0x2e3720);
    },
    cancelScope: function (_0x3b1786) {
      return _0xff51b6.cancelScope(_0x3b1786);
    },
    debugState: function () {
      return _0xff51b6.debugState();
    }
  });
  var _0x1909b7 = 0;
  function _0x2a9228(_0x441ec0) {
    var _0x459172 = {};
    for (var _0x2afc03 in _0x441ec0) {
      if (Object.prototype.hasOwnProperty.call(_0x441ec0, _0x2afc03) && _0x2afc03 !== "polarisRequest") {
        _0x459172[_0x2afc03] = _0x441ec0[_0x2afc03];
      }
    }
    return _0x459172;
  }
  var _0x3f44f1 = null;
  _0xf4734b.pwEmbyIdentity = function () {
    if (_0x3f44f1) {
      return _0x3f44f1;
    }
    var _0x169973 = "";
    try {
      _0x169973 = String(_0xf4734b.localStorage && _0xf4734b.localStorage.getItem("cinema_emby_device_id") || "");
    } catch (_0xc5fd7c) {
      _0x169973 = "";
    }
    var _0x5ee130;
    try {
      _0x5ee130 = _0x394060("emby_client_identity", {
        args: [_0x169973]
      });
    } catch (_0x52484f) {
      _0x5ee130 = Promise.reject(_0x52484f);
    }
    _0x3f44f1 = Promise.resolve(_0x5ee130).then(function (_0x49080f) {
      if (!_0x49080f || typeof _0x49080f.deviceId !== "string" || !_0x49080f.deviceId) {
        throw new Error("emby client identity unavailable");
      }
      _0xf4734b.__polarisEmbyIdentity = _0x49080f;
      return _0x49080f;
    }, function (_0x44c98b) {
      _0x3f44f1 = null;
      throw _0x44c98b;
    });
    return _0x3f44f1;
  };
  _0xf4734b.pwEmbyAuthHeader = function (_0x5ca4f0) {
    return _0xf4734b.pwEmbyIdentity().then(function () {
      return _0x394060("emby_auth_header", {
        args: [String(_0x5ca4f0 || "")]
      });
    });
  };
  _0xf4734b.__pwEmbyMpvHeaders = function (_0x36372e) {
    var _0x268136 = String(_0x36372e || "");
    if (!_0x268136) {
      return Promise.resolve(undefined);
    }
    return _0xf4734b.pwEmbyAuthHeader(_0x268136).then(function (_0x5d89f0) {
      return ["X-Emby-Token: " + _0x268136, "X-Emby-Authorization: " + _0x5d89f0];
    });
  };
  _0xf4734b.pwEmbyIdentity().catch(function () {});
  _0xf4734b.pwJellyfinApiKeyUrl = function (_0x3ef727, _0xa3374) {
    var _0x5e261a = String(_0x3ef727 || "");
    var _0x10ffa0 = String(_0xa3374 || "");
    if (!_0x5e261a || !_0x10ffa0) {
      return _0x5e261a;
    }
    var _0x8c037c = _0x5e261a.indexOf("#");
    var _0x3731f4 = _0x8c037c >= 0 ? _0x5e261a.slice(0, _0x8c037c) : _0x5e261a;
    var _0x405aea = _0x8c037c >= 0 ? _0x5e261a.slice(_0x8c037c) : "";
    var _0x427c70 = _0x3731f4.indexOf("?");
    if (_0x427c70 >= 0 && /(?:^|&)apikey=/i.test(_0x3731f4.slice(_0x427c70 + 1))) {
      return _0x5e261a;
    }
    var _0x186f5f = _0x427c70 < 0 ? "?" : /[?&]$/.test(_0x3731f4) ? "" : "&";
    return _0x3731f4 + _0x186f5f + "ApiKey=" + encodeURIComponent(_0x10ffa0) + _0x405aea;
  };
  _0xf4734b.pwServerFetch = function (_0xcfc82f, _0x23084b) {
    var _0xeda452 = _0x23084b || {};
    if (_0xeda452.body !== undefined && _0xeda452.body !== null && typeof _0xeda452.body !== "string") {
      return fetch(_0xcfc82f, _0x2a9228(_0xeda452));
    }
    var _0x4d847f = _0xeda452.polarisRequest && typeof _0xeda452.polarisRequest === "object" ? _0xeda452.polarisRequest : {};
    var _0x3db09d = {};
    if (_0xeda452.headers) {
      if (typeof Headers !== "undefined" && _0xeda452.headers instanceof Headers) {
        _0xeda452.headers.forEach(function (_0x53dee4, _0x558cdc) {
          _0x3db09d[_0x558cdc] = _0x53dee4;
        });
      } else if (typeof _0xeda452.headers === "object") {
        for (var _0x2f2842 in _0xeda452.headers) {
          if (Object.prototype.hasOwnProperty.call(_0xeda452.headers, _0x2f2842)) {
            _0x3db09d[_0x2f2842] = String(_0xeda452.headers[_0x2f2842]);
          }
        }
      }
    }
    var _0x49d87e = false;
    var _0xb20679 = "";
    for (var _0x3737cc in _0x3db09d) {
      if (!Object.prototype.hasOwnProperty.call(_0x3db09d, _0x3737cc)) {
        continue;
      }
      if (_0x3737cc.toLowerCase() === "x-emby-token" && _0x3db09d[_0x3737cc]) {
        _0x49d87e = true;
        _0xb20679 = _0x3db09d[_0x3737cc];
        break;
      }
    }
    var _0x4f683f = "ms-" + Date.now().toString(36) + "-" + (++_0x1909b7).toString(36);
    var _0x4228ba = Number(_0x4d847f.timeoutMs);
    if (!Number.isFinite(_0x4228ba)) {
      _0x4228ba = 20000;
    }
    _0x4228ba = Math.max(1000, Math.min(60000, Math.round(_0x4228ba)));
    var _0x3bfe38 = {
      url: String(_0xcfc82f),
      method: _0xeda452.method ? String(_0xeda452.method) : "GET",
      headers: _0x3db09d,
      requestId: _0x4f683f,
      timeoutMs: _0x4228ba,
      retryTransient: _0x4d847f.retryTransient === true
    };
    if (typeof _0xeda452.body === "string") {
      _0x3bfe38.body = _0xeda452.body;
    }
    var _0x3633fb = _0xb20679;
    if (!_0x3633fb) {
      var _0x831fba = /[?&]api_key=([^&#]*)/i.exec(_0x3bfe38.url);
      if (_0x831fba) {
        try {
          _0x3633fb = decodeURIComponent(_0x831fba[1]);
        } catch (_0x7bf18f) {
          _0x3633fb = "";
        }
      }
    }
    if (_0x3633fb && typeof _0xf4734b.pwJellyfinApiKeyUrl === "function" && _0xf4734b.EmbyConnectionManager && typeof _0xf4734b.EmbyConnectionManager.serverTypeForToken === "function" && _0xf4734b.EmbyConnectionManager.serverTypeForToken(_0x3633fb) === "jellyfin") {
      _0x3bfe38.url = _0xf4734b.pwJellyfinApiKeyUrl(_0x3bfe38.url, _0x3633fb);
    }
    return _0xff51b6.schedule({
      id: _0x4f683f,
      origin: _0xb28f41(_0xcfc82f),
      priority: _0x4d847f.priority,
      signal: _0xeda452.signal,
      cancel: function () {
        return _0x394060("media_server_fetch_cancel", {
          requestId: _0x4f683f
        });
      },
      run: function () {
        var _0x17fa41 = _0x49d87e ? _0xf4734b.pwEmbyIdentity() : Promise.resolve();
        return _0x17fa41.then(function () {
          return _0x394060("media_server_fetch", {
            args: [_0x3bfe38]
          });
        }).then(function (_0x5a7654) {
          if (_0x5a7654 && typeof _0x5a7654.bodyText === "string" && typeof _0x5a7654.status === "number") {
            var _0x205c92 = _0x5a7654.status >= 100 && _0x5a7654.status <= 599 ? _0x5a7654.status : 200;
            var _0x273430 = _0x205c92 === 101 || _0x205c92 === 204 || _0x205c92 === 205 || _0x205c92 === 304;
            var _0x4f97ca = typeof _0x5a7654.contentType === "string" && _0x5a7654.contentType ? _0x5a7654.contentType : "application/json";
            var _0x3c830a = new Response(_0x273430 ? null : _0x5a7654.bodyText, {
              status: _0x205c92,
              headers: {
                "content-type": _0x4f97ca
              }
            });
            if (_0x205c92 === 401 && _0x49d87e && _0x4d847f.authProbe !== true) {
              try {
                _0xf4734b.dispatchEvent(new CustomEvent("pw-media-auth-rejected", {
                  detail: {
                    url: String(_0xcfc82f)
                  }
                }));
              } catch (_0x25917e) {}
            }
            if (typeof _0x5a7654.finalUrl === "string" && _0x5a7654.finalUrl) {
              try {
                _0x3c830a.polarisFinalUrl = _0x5a7654.finalUrl;
              } catch (_0x55540c) {}
            }
            return _0x3c830a;
          }
          if (_0x5a7654 && _0x5a7654.error === "cancelled") {
            throw _0x5dc63a();
          }
          if (_0x5a7654 && _0x5a7654.error === "timeout") {
            throw _0xa875c2("TimeoutError", "Media server request timed out");
          }
          throw _0xa875c2("MediaServerNetworkError", _0x5a7654 && _0x5a7654.error ? String(_0x5a7654.error) : "Invalid media server response");
        }, function (_0x1c1363) {
          throw _0xa875c2("MediaServerBridgeError", _0x1c1363 && _0x1c1363.message ? _0x1c1363.message : "Media server bridge failed");
        });
      }
    });
  };
  (function () {
    var _0x3dc0ae = _0xf4734b.pwServerFetch;
    if (typeof _0x3dc0ae !== "function") {
      return;
    }
    function _0xd95252() {
      try {
        return window.CinemaOSLogin && window.CinemaOSLogin.getActiveServerUrl && window.CinemaOSLogin.getActiveServerUrl() || "";
      } catch (_0x153721) {
        return "";
      }
    }
    _0xf4734b.pwServerFetch = function (_0xfe9fc0, _0x44e9c8) {
      var _0x3b57ce = String(_0xfe9fc0 || "");
      var _0x2cf337 = _0xd95252();
      if (!_0x2cf337 || _0x3b57ce.indexOf(_0x2cf337) !== 0 || typeof window.pwRouteFailover !== "function") {
        return _0x3dc0ae(_0xfe9fc0, _0x44e9c8);
      }
      return _0x3dc0ae(_0xfe9fc0, _0x44e9c8).catch(function (_0x1e5466) {
        if (_0x1e5466 && _0x1e5466.name === "AbortError") {
          throw _0x1e5466;
        }
        if (_0x1e5466 && (_0x1e5466.name === "TimeoutError" || _0x1e5466.name === "MediaServerCircuitOpenError")) {
          throw _0x1e5466;
        }
        return Promise.resolve(window.pwRouteFailover(_0x2cf337)).then(function (_0x2edd32) {
          if (!_0x2edd32 || _0x2edd32 === _0x2cf337) {
            throw _0x1e5466;
          }
          return _0x3dc0ae(_0x2edd32 + _0x3b57ce.slice(_0x2cf337.length), _0x44e9c8);
        }, function () {
          throw _0x1e5466;
        });
      });
    };
  })();
  function _0x4715fd(_0x5519c6) {
    return String(_0x5519c6).replace(/[A-Z]/g, function (_0x385be5) {
      return "-" + _0x385be5.toLowerCase();
    }).replace(/^-/, "");
  }
  function _0x4fd52f(_0x24c0f9) {
    return String(_0x24c0f9).replace(/([a-z\d])([A-Z])/g, "$1_$2").replace(/[:\-]/g, "_").toLowerCase();
  }
  var _0x2ad881 = ["save-screenshot", "save_screenshot", "ffmpeg-extract-subtitle", "ffmpeg_extract_subtitle"];
  function _0xb91989(_0x186589, _0x300c10) {
    var _0x4dae1b = String(_0x186589);
    if ((_0x4dae1b === "pro-auth-api-call" || _0x4dae1b === "pro-secure-api-call") && _0x300c10 && _0x300c10.length >= 1 && typeof _0x300c10[0] === "string") {
      var _0x5afa57 = typeof window !== "undefined" && window.API_BASE ? window.API_BASE : "https://myvideoplayer.icu";
      var _0x229fc1 = String(_0x300c10[0] || "");
      var _0x3710b8 = /^https?:\/\//.test(_0x229fc1) ? _0x229fc1 : _0x5afa57 + _0x229fc1;
      var _0x2cfe53 = {
        url: _0x3710b8,
        method: String(_0x300c10[1] || "POST").toUpperCase()
      };
      if (_0x300c10[2] !== null && _0x300c10[2] !== undefined) {
        _0x2cfe53.body = _0x300c10[2];
      }
      return {
        args: [_0x2cfe53]
      };
    }
    if (!_0x300c10 || _0x300c10.length === 0) {
      return {};
    }
    if (_0x300c10.length === 1) {
      var _0x1741e1 = _0x300c10[0];
      if (_0x1741e1 !== null && typeof _0x1741e1 === "object" && !Array.isArray(_0x1741e1) && !(_0x1741e1 instanceof Date) && !(_0x1741e1 instanceof RegExp)) {
        if (_0x2ad881.indexOf(String(_0x186589)) !== -1) {
          return _0x1741e1;
        }
        return {
          args: [_0x1741e1]
        };
      }
      return {
        args: [_0x1741e1]
      };
    }
    return {
      args: Array.prototype.slice.call(_0x300c10)
    };
  }
  if (typeof _0xf4734b.__PRECACHED_SYNC_DATA__ === "undefined") {
    _0xf4734b.__PRECACHED_SYNC_DATA__ = {};
    try {
      _0x394060("boot_precache").then(function (_0x27d04b) {
        if (_0x27d04b && typeof _0x27d04b === "object") {
          Object.keys(_0x27d04b).forEach(function (_0xd16fc4) {
            _0xf4734b.__PRECACHED_SYNC_DATA__[_0xd16fc4] = _0x27d04b[_0xd16fc4];
          });
        }
      }).catch(function () {});
    } catch (_0x42a690) {}
  }
  var _0x1f95fe = [];
  function _0x5890eb(_0x5ad26e, _0x4d6926) {
    var _0x2f4d0a = _0x132d71(_0x5ad26e, function (_0x991eeb) {
      try {
        _0x4d6926({}, _0x991eeb.payload);
      } catch (_0x46a4c8) {
        try {
          console.error("[ipc-shim] listener 错误 (" + _0x5ad26e + "):", _0x46a4c8);
        } catch (_0x4162fd) {}
      }
    });
    _0x1f95fe.push({
      channel: _0x5ad26e,
      callback: _0x4d6926,
      unlistenPromise: _0x2f4d0a
    });
    return _0x5080fe;
  }
  function _0x7641b2(_0x1bb5e3, _0x2b7189) {
    var _0x1a13bb = false;
    var _0x34b1fa = null;
    var _0x463d60 = _0x132d71(_0x1bb5e3, function (_0x51fe1d) {
      if (_0x1a13bb) {
        return;
      }
      _0x1a13bb = true;
      try {
        _0x2b7189({}, _0x51fe1d.payload);
      } catch (_0xdde84f) {
        try {
          console.error("[ipc-shim] once listener 错误 (" + _0x1bb5e3 + "):", _0xdde84f);
        } catch (_0x22119e) {}
      }
      if (_0x34b1fa) {
        try {
          _0x34b1fa();
        } catch (_0x9c0b2c) {}
      }
    });
    _0x463d60.then(function (_0x1d79d4) {
      _0x34b1fa = _0x1d79d4;
      if (_0x1a13bb && _0x1d79d4) {
        try {
          _0x1d79d4();
        } catch (_0x457f7b) {}
      }
    });
    return _0x5080fe;
  }
  function _0x5517fa(_0xde1c80, _0x1d0172) {
    for (var _0x102354 = _0x1f95fe.length - 1; _0x102354 >= 0; _0x102354--) {
      var _0x5c6856 = _0x1f95fe[_0x102354];
      if (_0x5c6856.channel === _0xde1c80 && _0x5c6856.callback === _0x1d0172) {
        _0x5c6856.unlistenPromise.then(function (_0x31af69) {
          try {
            _0x31af69();
          } catch (_0x495d64) {}
        });
        _0x1f95fe.splice(_0x102354, 1);
        break;
      }
    }
    return _0x5080fe;
  }
  function _0x10dec7(_0x387b88) {
    for (var _0x3d152e = _0x1f95fe.length - 1; _0x3d152e >= 0; _0x3d152e--) {
      var _0x440fcc = _0x1f95fe[_0x3d152e];
      if (!_0x387b88 || _0x440fcc.channel === _0x387b88) {
        _0x440fcc.unlistenPromise.then(function (_0x57e8ac) {
          try {
            _0x57e8ac();
          } catch (_0x58c0a6) {}
        });
        _0x1f95fe.splice(_0x3d152e, 1);
      }
    }
    return _0x5080fe;
  }
  var _0x5080fe = {
    invoke: function (_0x3695ef) {
      var _0x425d3d = Array.prototype.slice.call(arguments, 1);
      try {
        return _0x394060(_0x4fd52f(_0x3695ef), _0xb91989(_0x3695ef, _0x425d3d));
      } catch (_0x476543) {
        return Promise.reject(_0x476543);
      }
    },
    send: function (_0x17f951) {
      var _0x120d90 = Array.prototype.slice.call(arguments, 1);
      try {
        _0x394060(_0x4fd52f(_0x17f951), _0xb91989(_0x17f951, _0x120d90)).catch(function () {});
      } catch (_0x58ac08) {}
    },
    sendSync: function (_0x67fa54) {
      if (_0xf4734b.__PRECACHED_SYNC_DATA__ && Object.prototype.hasOwnProperty.call(_0xf4734b.__PRECACHED_SYNC_DATA__, _0x67fa54)) {
        return _0xf4734b.__PRECACHED_SYNC_DATA__[_0x67fa54];
      }
      try {
        console.warn("[ipc-shim] sendSync 未预缓存 (业务方应有 localStorage 兜底):", _0x67fa54);
      } catch (_0x3f8bbf) {}
      return null;
    },
    on: _0x5890eb,
    once: _0x7641b2,
    addListener: _0x5890eb,
    removeListener: _0x5517fa,
    off: _0x5517fa,
    removeAllListeners: _0x10dec7,
    postMessage: function () {},
    whenListening: function (_0x4efe63) {
      var _0x53ba94 = [];
      for (var _0x5ed6ed = 0; _0x5ed6ed < _0x1f95fe.length; _0x5ed6ed++) {
        if (_0x1f95fe[_0x5ed6ed].channel === _0x4efe63) {
          _0x53ba94.push(Promise.resolve(_0x1f95fe[_0x5ed6ed].unlistenPromise).then(function () {}, function () {}));
        }
      }
      return Promise.all(_0x53ba94).then(function () {});
    }
  };
  var _0x328ae1 = {
    openExternal: function (_0x409f8e) {
      return _0x5080fe.invoke("shell-open-external", String(_0x409f8e)).catch(function () {
        return false;
      });
    },
    openPath: function (_0x5a7bcf) {
      return _0x5080fe.invoke("shell-open-path-secure", String(_0x5a7bcf)).catch(function () {
        return "";
      });
    },
    showItemInFolder: function (_0x362819) {
      return _0x5080fe.invoke("shell-show-item-in-folder", String(_0x362819)).catch(function () {});
    }
  };
  var _0x6b16f1 = {
    writeText: function (_0xad26b) {
      if (_0x5bfafa.clipboardManager && _0x5bfafa.clipboardManager.writeText) {
        return _0x5bfafa.clipboardManager.writeText(String(_0xad26b));
      }
      return _0x394060("plugin:clipboard-manager|write_text", {
        label: null,
        data: {
          plainText: {
            label: null,
            text: String(_0xad26b)
          }
        }
      });
    },
    readText: function () {
      if (_0x5bfafa.clipboardManager && _0x5bfafa.clipboardManager.readText) {
        return _0x5bfafa.clipboardManager.readText();
      }
      return _0x394060("plugin:clipboard-manager|read_text", {});
    },
    writeImage: function (_0x4e391f) {
      try {
        console.warn("[ipc-shim] clipboard.writeImage 暂未完整迁移, 跳过");
      } catch (_0x22445a) {}
    }
  };
  var _0x1a4301 = {
    ipcRenderer: _0x5080fe,
    shell: _0x328ae1,
    clipboard: _0x6b16f1,
    remote: undefined,
    nativeImage: {
      createFromPath: function () {
        return null;
      },
      createFromBuffer: function () {
        return null;
      }
    },
    webFrame: {
      setZoomLevel: function () {},
      getZoomLevel: function () {
        return 0;
      }
    }
  };
  var _0x5dca0a = {
    existsSync: function (_0xce8e9a) {
      try {
        console.warn("[ipc-shim] fs.existsSync 同步不可用, 返回 false:", _0xce8e9a);
      } catch (_0x18c059) {}
      return false;
    },
    readFileSync: function (_0x189885, _0x58e5de) {
      try {
        console.warn("[ipc-shim] fs.readFileSync 同步不可用, 返回 '' :", _0x189885);
      } catch (_0x4effc) {}
      if (_0x58e5de === "utf8") {
        return "";
      } else {
        return new Uint8Array(0);
      }
    },
    writeFileSync: function (_0x465345, _0x3eacd3) {
      try {
        _0x394060("plugin:fs|write_text_file", {
          path: String(_0x465345),
          contents: typeof _0x3eacd3 === "string" ? _0x3eacd3 : ""
        }).catch(function () {});
      } catch (_0x45304e) {}
    },
    mkdirSync: function (_0x196f94, _0x162709) {
      try {
        _0x394060("plugin:fs|mkdir", {
          path: String(_0x196f94),
          options: _0x162709 || {
            recursive: true
          }
        }).catch(function () {});
      } catch (_0x37d326) {}
    },
    promises: {
      readFile: function (_0x2eab18, _0x3f027b) {
        return _0x394060("plugin:fs|read_text_file", {
          path: String(_0x2eab18)
        }).catch(function () {
          return "";
        });
      },
      writeFile: function (_0x104bf4, _0x1b9506) {
        return _0x394060("plugin:fs|write_text_file", {
          path: String(_0x104bf4),
          contents: typeof _0x1b9506 === "string" ? _0x1b9506 : ""
        });
      }
    }
  };
  var _0xff073d = {
    sep: "\\",
    delimiter: ";",
    join: function () {
      var _0x2168ba = [];
      for (var _0x3e303e = 0; _0x3e303e < arguments.length; _0x3e303e++) {
        if (arguments[_0x3e303e] === null || arguments[_0x3e303e] === undefined || arguments[_0x3e303e] === "") {
          continue;
        }
        _0x2168ba.push(String(arguments[_0x3e303e]));
      }
      return _0x2168ba.join("/").replace(/[\\/]+/g, "/");
    },
    resolve: function () {
      return _0xff073d.join.apply(null, arguments);
    },
    basename: function (_0x5c3c38, _0x591415) {
      var _0x5f4adb = String(_0x5c3c38).split(/[/\\]/).pop() || "";
      if (_0x591415 && _0x5f4adb.slice(-_0x591415.length) === _0x591415) {
        _0x5f4adb = _0x5f4adb.slice(0, -_0x591415.length);
      }
      return _0x5f4adb;
    },
    dirname: function (_0x2aa0d4) {
      var _0x205394 = String(_0x2aa0d4).split(/[/\\]/);
      _0x205394.pop();
      return _0x205394.join("/") || ".";
    },
    extname: function (_0x1f2c5e) {
      var _0x2ee21a = String(_0x1f2c5e).match(/(\.[^./\\]+)$/);
      if (_0x2ee21a) {
        return _0x2ee21a[1];
      } else {
        return "";
      }
    },
    parse: function (_0x1c8d68) {
      var _0x4721ae = String(_0x1c8d68);
      var _0x4c2083 = _0xff073d.extname(_0x4721ae);
      var _0x526e7e = _0xff073d.basename(_0x4721ae);
      return {
        root: "",
        dir: _0xff073d.dirname(_0x4721ae),
        base: _0x526e7e,
        ext: _0x4c2083,
        name: _0x526e7e.slice(0, _0x526e7e.length - _0x4c2083.length)
      };
    },
    normalize: function (_0x4eb8ae) {
      return String(_0x4eb8ae).replace(/[\\/]+/g, "/");
    },
    isAbsolute: function (_0x8f2701) {
      return /^([a-zA-Z]:[\\/]|[\\/])/.test(String(_0x8f2701));
    }
  };
  var _0x52d61a = {
    platform: function () {
      return _0xf4734b.__PRECACHED_SYNC_DATA__ && _0xf4734b.__PRECACHED_SYNC_DATA__["os.platform"] || "win32";
    },
    arch: function () {
      return _0xf4734b.__PRECACHED_SYNC_DATA__ && _0xf4734b.__PRECACHED_SYNC_DATA__["os.arch"] || "x64";
    },
    type: function () {
      return _0xf4734b.__PRECACHED_SYNC_DATA__ && _0xf4734b.__PRECACHED_SYNC_DATA__["os.type"] || "Windows_NT";
    },
    release: function () {
      return "";
    },
    homedir: function () {
      return _0xf4734b.__PRECACHED_SYNC_DATA__ && _0xf4734b.__PRECACHED_SYNC_DATA__["os.homedir"] || "";
    },
    tmpdir: function () {
      return _0xf4734b.__PRECACHED_SYNC_DATA__ && _0xf4734b.__PRECACHED_SYNC_DATA__["os.tmpdir"] || "";
    },
    hostname: function () {
      return "";
    },
    userInfo: function () {
      return {
        username: "",
        homedir: _0x52d61a.homedir()
      };
    },
    cpus: function () {
      return [];
    },
    totalmem: function () {
      return 0;
    },
    freemem: function () {
      return 0;
    }
  };
  function _0x301c61(_0x5323d1) {
    function _0x312cff(_0x3ded97, _0x3dce92) {
      return _0x3ded97 >>> _0x3dce92 | _0x3ded97 << 32 - _0x3dce92;
    }
    var _0x1b3043 = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
    var _0x51364d = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225];
    var _0x20c556 = [];
    for (var _0x5c32db = 0; _0x5c32db < _0x5323d1.length; _0x5c32db++) {
      var _0x35a1f2 = _0x5323d1.charCodeAt(_0x5c32db);
      if (_0x35a1f2 < 128) {
        _0x20c556.push(_0x35a1f2);
      } else if (_0x35a1f2 < 2048) {
        _0x20c556.push(_0x35a1f2 >> 6 | 192, _0x35a1f2 & 63 | 128);
      } else if (_0x35a1f2 < 55296 || _0x35a1f2 >= 57344) {
        _0x20c556.push(_0x35a1f2 >> 12 | 224, _0x35a1f2 >> 6 & 63 | 128, _0x35a1f2 & 63 | 128);
      } else {
        _0x5c32db++;
        var _0x3e4e3a = 65536 + ((_0x35a1f2 & 1023) << 10 | _0x5323d1.charCodeAt(_0x5c32db) & 1023);
        _0x20c556.push(_0x3e4e3a >> 18 | 240, _0x3e4e3a >> 12 & 63 | 128, _0x3e4e3a >> 6 & 63 | 128, _0x3e4e3a & 63 | 128);
      }
    }
    var _0x1b7769 = _0x20c556.length;
    _0x20c556.push(128);
    while (_0x20c556.length % 64 !== 56) {
      _0x20c556.push(0);
    }
    var _0x266d9e = Math.floor(_0x1b7769 / 536870912);
    var _0x4d7e05 = _0x1b7769 << 3 >>> 0;
    _0x20c556.push(_0x266d9e >>> 24 & 255, _0x266d9e >>> 16 & 255, _0x266d9e >>> 8 & 255, _0x266d9e & 255);
    _0x20c556.push(_0x4d7e05 >>> 24 & 255, _0x4d7e05 >>> 16 & 255, _0x4d7e05 >>> 8 & 255, _0x4d7e05 & 255);
    var _0x156822 = new Array(64);
    for (var _0x130b43 = 0; _0x130b43 < _0x20c556.length; _0x130b43 += 64) {
      for (var _0x5982d1 = 0; _0x5982d1 < 16; _0x5982d1++) {
        _0x156822[_0x5982d1] = (_0x20c556[_0x130b43 + _0x5982d1 * 4] << 24 | _0x20c556[_0x130b43 + _0x5982d1 * 4 + 1] << 16 | _0x20c556[_0x130b43 + _0x5982d1 * 4 + 2] << 8 | _0x20c556[_0x130b43 + _0x5982d1 * 4 + 3]) >>> 0;
      }
      for (var _0x322741 = 16; _0x322741 < 64; _0x322741++) {
        var _0x4d8808 = _0x312cff(_0x156822[_0x322741 - 15], 7) ^ _0x312cff(_0x156822[_0x322741 - 15], 18) ^ _0x156822[_0x322741 - 15] >>> 3;
        var _0x3466bf = _0x312cff(_0x156822[_0x322741 - 2], 17) ^ _0x312cff(_0x156822[_0x322741 - 2], 19) ^ _0x156822[_0x322741 - 2] >>> 10;
        _0x156822[_0x322741] = _0x156822[_0x322741 - 16] + _0x4d8808 + _0x156822[_0x322741 - 7] + _0x3466bf >>> 0;
      }
      var _0x49c936 = _0x51364d[0];
      var _0x1dafd2 = _0x51364d[1];
      var _0x69a04d = _0x51364d[2];
      var _0x3898a7 = _0x51364d[3];
      var _0x22e3d5 = _0x51364d[4];
      var _0x21881c = _0x51364d[5];
      var _0x47be29 = _0x51364d[6];
      var _0x34e081 = _0x51364d[7];
      for (var _0x4b10c5 = 0; _0x4b10c5 < 64; _0x4b10c5++) {
        var _0x2fd040 = _0x312cff(_0x22e3d5, 6) ^ _0x312cff(_0x22e3d5, 11) ^ _0x312cff(_0x22e3d5, 25);
        var _0x17fa5d = _0x22e3d5 & _0x21881c ^ ~_0x22e3d5 & _0x47be29;
        var _0x4aa6e9 = _0x34e081 + _0x2fd040 + _0x17fa5d + _0x1b3043[_0x4b10c5] + _0x156822[_0x4b10c5] >>> 0;
        var _0xa3cf01 = _0x312cff(_0x49c936, 2) ^ _0x312cff(_0x49c936, 13) ^ _0x312cff(_0x49c936, 22);
        var _0x597a04 = _0x49c936 & _0x1dafd2 ^ _0x49c936 & _0x69a04d ^ _0x1dafd2 & _0x69a04d;
        var _0x4ab1ff = _0xa3cf01 + _0x597a04 >>> 0;
        _0x34e081 = _0x47be29;
        _0x47be29 = _0x21881c;
        _0x21881c = _0x22e3d5;
        _0x22e3d5 = _0x3898a7 + _0x4aa6e9 >>> 0;
        _0x3898a7 = _0x69a04d;
        _0x69a04d = _0x1dafd2;
        _0x1dafd2 = _0x49c936;
        _0x49c936 = _0x4aa6e9 + _0x4ab1ff >>> 0;
      }
      _0x51364d[0] = _0x51364d[0] + _0x49c936 >>> 0;
      _0x51364d[1] = _0x51364d[1] + _0x1dafd2 >>> 0;
      _0x51364d[2] = _0x51364d[2] + _0x69a04d >>> 0;
      _0x51364d[3] = _0x51364d[3] + _0x3898a7 >>> 0;
      _0x51364d[4] = _0x51364d[4] + _0x22e3d5 >>> 0;
      _0x51364d[5] = _0x51364d[5] + _0x21881c >>> 0;
      _0x51364d[6] = _0x51364d[6] + _0x47be29 >>> 0;
      _0x51364d[7] = _0x51364d[7] + _0x34e081 >>> 0;
    }
    var _0x272f9c = "";
    for (var _0x59b95f = 0; _0x59b95f < 8; _0x59b95f++) {
      _0x272f9c += ("00000000" + _0x51364d[_0x59b95f].toString(16)).slice(-8);
    }
    return _0x272f9c;
  }
  var _0x33403e = {
    createHash: function (_0x2d8e5d) {
      var _0xf06d10 = String(_0x2d8e5d || "").toLowerCase();
      if (_0xf06d10 !== "sha256") {
        throw new Error("[ipc-shim] fakeCrypto 仅桥接 sha256, 收到: " + _0x2d8e5d);
      }
      var _0x5e2855 = "";
      return {
        update: function (_0x126470) {
          _0x5e2855 += typeof _0x126470 === "string" ? _0x126470 : String(_0x126470);
          return this;
        },
        digest: function (_0x1618fc) {
          return _0x301c61(_0x5e2855);
        }
      };
    }
  };
  var _0x5cf4fb = {
    exec: function (_0x14a44d, _0x3810ff, _0x39f00c) {
      var _0x8e9e86 = typeof _0x3810ff === "function" ? _0x3810ff : _0x39f00c;
      var _0x45d306 = String(_0x14a44d || "");
      var _0x14efdb = /csproduct\s+get\s+uuid|IOPlatformUUID|machine-id/i.test(_0x45d306);
      if (!_0x14efdb) {
        if (typeof _0x8e9e86 === "function") {
          try {
            _0x8e9e86(new Error("[ipc-shim] child_process.exec 未桥接: " + _0x45d306), "", "");
          } catch (_0x4a08b2) {}
        }
        return;
      }
      try {
        _0x394060("system_get_hw_uuid").then(function (_0x1c250e) {
          if (typeof _0x8e9e86 !== "function") {
            return;
          }
          if (_0x1c250e && typeof _0x1c250e === "string" && _0x1c250e.length > 0) {
            _0x8e9e86(null, _0x1c250e, "");
          } else {
            _0x8e9e86(new Error("[ipc-shim] empty hw uuid"), "", "");
          }
        }).catch(function (_0x1d86e9) {
          if (typeof _0x8e9e86 === "function") {
            try {
              _0x8e9e86(_0x1d86e9 || new Error("hw uuid failed"), "", "");
            } catch (_0x1ef9dc) {}
          }
        });
      } catch (_0x326792) {
        if (typeof _0x8e9e86 === "function") {
          try {
            _0x8e9e86(_0x326792, "", "");
          } catch (_0x45e443) {}
        }
      }
    },
    execSync: function () {
      throw new Error("[ipc-shim] child_process.execSync 在 Tauri 下不可用");
    }
  };
  var _0x5dac23 = {
    electron: _0x1a4301,
    fs: _0x5dca0a,
    path: _0xff073d,
    os: _0x52d61a,
    child_process: _0x5cf4fb,
    crypto: _0x33403e
  };
  function _0x23e44b(_0x482d83) {
    if (_0x482d83 in _0x5dac23) {
      return _0x5dac23[_0x482d83];
    }
    try {
      console.warn("[ipc-shim] require(\"" + _0x482d83 + "\") 未提供 shim, 返回 undefined");
    } catch (_0x5b610c) {}
    return undefined;
  }
  try {
    _0xf4734b.require = _0x23e44b;
  } catch (_0x18cae3) {}
  if (typeof window !== "undefined" && window !== _0xf4734b) {
    try {
      window.require = _0x23e44b;
    } catch (_0x3d2b77) {}
  }
  if (typeof globalThis !== "undefined" && globalThis !== _0xf4734b) {
    try {
      globalThis.require = _0x23e44b;
    } catch (_0x119fe5) {}
  }
  function _0x14178d() {
    try {
      var _0x5028d0 = typeof window !== "undefined" && window.ipcRenderer ? window.ipcRenderer : null;
      if (!_0x5028d0 || typeof _0x5028d0.invoke !== "function") {
        return Promise.resolve({
          available: false,
          selectedAvailable: false,
          status: "unavailable"
        });
      }
      var _0x40ada9 = new Promise(function (_0x3bea36) {
        setTimeout(function () {
          _0x3bea36({
            available: false,
            selectedAvailable: null,
            status: "unknown",
            _mpvInfoTimedOut: true
          });
        }, 1500);
      });
      var _0x45e691 = Promise.resolve(_0x5028d0.invoke("mpv-get-info")).catch(function () {
        return {
          available: false,
          selectedAvailable: null,
          status: "unknown",
          _mpvInfoError: true
        };
      });
      return Promise.race([_0x45e691, _0x40ada9]);
    } catch (_0x4a1551) {
      return Promise.resolve({
        available: false,
        selectedAvailable: null,
        status: "unknown",
        _mpvInfoError: true
      });
    }
  }
  try {
    _0xf4734b._mpvGetInfoSafe = _0x14178d;
  } catch (_0x5b1540) {}
  if (typeof window !== "undefined" && window !== _0xf4734b) {
    try {
      window._mpvGetInfoSafe = _0x14178d;
    } catch (_0x5841d4) {}
  }
  function _0x387782(_0x33543b) {
    if (!_0x33543b || typeof _0x33543b !== "object") {
      return false;
    }
    if (typeof _0x33543b.selectedAvailable === "boolean") {
      return _0x33543b.selectedAvailable;
    }
    if (_0x33543b.status === "unknown" || _0x33543b._mpvInfoTimedOut || _0x33543b._mpvInfoError) {
      return false;
    }
    return _0x33543b.available === true;
  }
  try {
    _0xf4734b._selectedEngineAvailable = _0x387782;
  } catch (_0x3c1f25) {}
  if (typeof window !== "undefined" && window !== _0xf4734b) {
    try {
      window._selectedEngineAvailable = _0x387782;
    } catch (_0x12d842) {}
  }
  function _0x2780c6(_0x3e1331) {
    if (!_0x3e1331 || typeof _0x3e1331 !== "object") {
      return false;
    }
    if (typeof _0x3e1331.selectedAvailable === "boolean") {
      return _0x3e1331.selectedAvailable;
    }
    if (_0x3e1331.status === "unknown" || _0x3e1331._mpvInfoTimedOut || _0x3e1331._mpvInfoError) {
      return true;
    }
    return _0x3e1331.available === true;
  }
  try {
    _0xf4734b._selectedEngineCanAttemptStart = _0x2780c6;
  } catch (_0x11264d) {}
  if (typeof window !== "undefined" && window !== _0xf4734b) {
    try {
      window._selectedEngineCanAttemptStart = _0x2780c6;
    } catch (_0x394f78) {}
  }
  function _0x1b4794(_0x2f7260, _0x30e0fe, _0x2d91bc) {
    var _0x25c6bb = _0x2d91bc || "-";
    var _0x30f6c4 = _0x30e0fe || {};
    return new Proxy({}, {
      get: function (_0x66b8a7, _0x536f7a) {
        if (typeof _0x536f7a === "symbol" || _0x536f7a === "then" || _0x536f7a === "constructor" || _0x536f7a === "toJSON") {
          return undefined;
        }
        if (typeof _0x536f7a !== "string") {
          return undefined;
        }
        if (Object.prototype.hasOwnProperty.call(_0x30f6c4, _0x536f7a)) {
          var _0x4356c0 = _0x30f6c4[_0x536f7a];
          if (typeof _0x4356c0 === "string") {
            var _0x227081 = _0x4fd52f(_0x4356c0);
            return function () {
              return _0x394060(_0x227081, _0xb91989(_0x227081, arguments));
            };
          }
          if (_0x4356c0 && _0x4356c0.type === "send") {
            var _0x49143e = _0x4fd52f(_0x4356c0.cmd);
            return function () {
              try {
                _0x394060(_0x49143e, _0xb91989(_0x49143e, arguments)).catch(function () {});
              } catch (_0x525678) {}
            };
          }
          if (_0x4356c0 && _0x4356c0.type === "on") {
            var _0x3371dd = _0x4356c0.cmd;
            return function (_0x2465ac) {
              return _0x5080fe.on(_0x3371dd, _0x2465ac);
            };
          }
          if (_0x4356c0 && _0x4356c0.type === "compound" && typeof _0x4356c0.impl === "function") {
            return _0x4356c0.impl;
          }
          var _0x75c73c = _0x4fd52f(_0x4356c0 && _0x4356c0.cmd || _0x536f7a);
          return function () {
            return _0x394060(_0x75c73c, _0xb91989(_0x75c73c, arguments));
          };
        }
        if (/^on[A-Z]/.test(_0x536f7a)) {
          var _0xa4e9da = _0x2f7260 + _0x25c6bb + _0x4715fd(_0x536f7a.slice(2));
          return function (_0x36d20a) {
            return _0x5080fe.on(_0xa4e9da, _0x36d20a);
          };
        }
        if (_0x536f7a === "removeListener" || _0x536f7a === "off") {
          return _0x5080fe.removeListener;
        }
        if (_0x536f7a === "removeAllListeners") {
          return _0x5080fe.removeAllListeners;
        }
        var _0x1c194b = _0x4fd52f(_0x2f7260 + _0x25c6bb + _0x4715fd(_0x536f7a));
        return function () {
          return _0x394060(_0x1c194b, _0xb91989(_0x1c194b, arguments));
        };
      }
    });
  }
  var _0x2e4eec = {
    shell: _0x328ae1,
    system: _0x1b4794("system", {
      getPlatform: "system-get-platform",
      getVersion: "system-get-version",
      getHash: "system-get-hash"
    }),
    security: _0x1b4794("security", {
      getAppVersion: "get-app-version",
      reportEvent: {
        cmd: "security-event",
        type: "send"
      },
      detectVM: "security-detect-vm"
    }),
    license: _0x1b4794("license"),
    proGuard: _0x1b4794("pro", {
      getDeviceFingerprint: "pro-get-device-fingerprint",
      verifyDeviceFingerprint: "pro-verify-device-fingerprint",
      saveLicense: "pro-secure-save-license",
      loadLicense: "pro-secure-load-license",
      saveTokens: "pro-secure-save-tokens",
      loadTokens: "pro-secure-load-tokens",
      clearTokens: "pro-secure-clear-tokens",
      saveSetting: "pro-secure-save-setting",
      loadSetting: "pro-secure-load-setting",
      getBackendInfo: "pro-secure-get-backend-info",
      clearAll: "pro-secure-clear-all",
      tokenInit: "pro-token-init",
      tokenSet: "pro-token-set",
      tokenGetAccess: "pro-token-get-access",
      tokenGetStatus: "pro-token-get-status",
      tokenRefresh: "pro-token-refresh",
      tokenClear: "pro-token-clear",
      fetchInit: "pro-fetch-init",
      verifyStatus: "pro-verify-status",
      checkFeature: "pro-check-feature",
      getFeatures: "pro-get-features",
      heartbeatInit: "heartbeat-init",
      heartbeatStart: "heartbeat-start",
      heartbeatStop: "heartbeat-stop",
      heartbeatStatus: "heartbeat-status",
      secureApiCall: {
        type: "compound",
        impl: function (_0x3f4747, _0x5a61ea, _0x3a783a, _0xaf6818) {
          var _0x3277ca = typeof window !== "undefined" && window.API_BASE ? window.API_BASE : "https://myvideoplayer.icu";
          var _0x283a94 = /^https?:\/\//.test(String(_0x3f4747 || "")) ? String(_0x3f4747) : _0x3277ca + String(_0x3f4747 || "");
          var _0x4a7aa2 = _0x3a783a === null || _0x3a783a === undefined ? "" : typeof _0x3a783a === "string" ? _0x3a783a : JSON.stringify(_0x3a783a);
          var _0x5651e9 = {
            url: _0x283a94,
            method: String(_0x5a61ea || "GET").toUpperCase(),
            bodyStr: _0x4a7aa2
          };
          if (_0xaf6818) {
            _0x5651e9.sessionToken = String(_0xaf6818);
          }
          try {
            if (/\/api\/(user|payment)\//.test(_0x283a94)) {
              var _0x30f4bf = typeof localStorage !== "undefined" ? localStorage.getItem("cinema_device_id_hw_v1") : "";
              if (_0x30f4bf) {
                _0x5651e9.xDeviceId = String(_0x30f4bf);
              }
            }
          } catch (_0x4d0e37) {}
          return _0x394060("pro_signed_http_call", {
            args: [_0x5651e9]
          }).then(function (_0x3d20ad) {
            if (_0x3d20ad && typeof _0x3d20ad === "object" && _0x3d20ad.body !== undefined) {
              return _0x3d20ad.body;
            } else {
              return _0x3d20ad;
            }
          });
        }
      },
      authApiCall: {
        type: "compound",
        impl: function (_0x4dab8c, _0x4cab54, _0x5a3a2e) {
          var _0x4e8e57 = typeof window !== "undefined" && window.API_BASE ? window.API_BASE : "https://myvideoplayer.icu";
          var _0x59a79b = /^https?:\/\//.test(String(_0x4dab8c || "")) ? String(_0x4dab8c) : _0x4e8e57 + String(_0x4dab8c || "");
          var _0x211a15 = {
            url: _0x59a79b,
            method: String(_0x4cab54 || "POST").toUpperCase()
          };
          if (_0x5a3a2e !== null && _0x5a3a2e !== undefined) {
            _0x211a15.body = _0x5a3a2e;
          }
          return _0x394060("pro_auth_api_call", {
            args: [_0x211a15]
          }).then(function (_0x362b89) {
            if (_0x362b89 && typeof _0x362b89 === "object" && _0x362b89.body !== undefined) {
              return _0x362b89.body;
            } else {
              return _0x362b89;
            }
          });
        }
      },
      integrityInit: "pro-integrity-init",
      integritySign: "pro-integrity-sign",
      integrityVerify: "pro-integrity-verify",
      integritySignStatus: "pro-integrity-sign-status",
      integrityVerifyStatus: "pro-integrity-verify-status",
      integrityChecksum: "pro-integrity-checksum",
      integrityVerifyChecksum: "pro-integrity-verify-checksum",
      integrityStatus: "pro-integrity-status",
      tamperInit: "pro-tamper-init",
      tamperStart: "pro-tamper-start",
      tamperStop: "pro-tamper-stop",
      tamperCheck: "pro-tamper-check",
      tamperStatus: "pro-tamper-status",
      tamperSyncTime: "pro-tamper-sync-time",
      tamperRecalculate: "pro-tamper-recalculate",
      tamperAddFile: "pro-tamper-add-file",
      monitorInit: "pro-monitor-init",
      monitorLog: "pro-monitor-log",
      monitorLogStatus: "pro-monitor-log-status",
      monitorLogLogin: "pro-monitor-log-login",
      monitorAlert: "pro-monitor-alert",
      monitorStats: "pro-monitor-stats",
      monitorRecent: "pro-monitor-recent",
      monitorClear: "pro-monitor-clear",
      monitorSetServer: "pro-monitor-set-server",
      onTokenRefreshFailed: {
        cmd: "pro-token-refresh-failed",
        type: "on"
      },
      onTokensUpdated: {
        cmd: "pro-tokens-updated",
        type: "on"
      },
      onProStatusChanged: {
        cmd: "pro-status-changed",
        type: "on"
      },
      onOfflineGraceWarning: {
        cmd: "pro-offline-grace-warning",
        type: "on"
      },
      onSystemReady: {
        cmd: "pro-system-ready",
        type: "on"
      },
      onTamperDetected: {
        cmd: "pro-tamper-detected",
        type: "on"
      },
      getSystemStatus: {
        type: "compound",
        impl: function () {
          var _0x1329b6 = {
            initialized: false,
            modules: {}
          };
          return Promise.all([_0x5080fe.invoke("pro-integrity-status").then(function (_0x2d1f19) {
            _0x1329b6.modules.integrity = !!_0x2d1f19 && !!_0x2d1f19.success;
          }).catch(function () {
            _0x1329b6.modules.integrity = false;
          }), _0x5080fe.invoke("pro-tamper-status").then(function (_0x5894c5) {
            _0x1329b6.modules.tamper = !!_0x5894c5 && !!_0x5894c5.success;
          }).catch(function () {
            _0x1329b6.modules.tamper = false;
          }), _0x5080fe.invoke("pro-monitor-stats").then(function (_0x1f7b8f) {
            _0x1329b6.modules.monitor = !!_0x1f7b8f && !!_0x1f7b8f.success;
          }).catch(function () {
            _0x1329b6.modules.monitor = false;
          })]).then(function () {
            _0x1329b6.initialized = Object.values(_0x1329b6.modules).some(function (_0x97748e) {
              return _0x97748e;
            });
            return _0x1329b6;
          });
        }
      }
    }),
    nativeGuard: _0x1b4794("native-guard", {
      getFingerprint: "native-guard-fingerprint",
      runAntiDebugScan: "native-guard-anti-debug",
      checkIntegrity: "native-guard-integrity",
      getStatus: "native-guard-status"
    }),
    emosDebug: _0x1b4794("emos-debug", null, ":")
  };
  var _0x56b542 = new Proxy({}, {
    get: function (_0x1bb656, _0x2bc018) {
      if (typeof _0x2bc018 === "symbol" || _0x2bc018 === "then" || _0x2bc018 === "constructor" || _0x2bc018 === "toJSON") {
        return undefined;
      }
      if (typeof _0x2bc018 !== "string") {
        return undefined;
      }
      if (_0x2e4eec[_0x2bc018]) {
        return _0x2e4eec[_0x2bc018];
      }
      if (_0x2bc018 === "invoke") {
        return _0x5080fe.invoke;
      }
      if (_0x2bc018 === "on") {
        return _0x5080fe.on;
      }
      if (_0x2bc018 === "once") {
        return _0x5080fe.once;
      }
      if (_0x2bc018 === "send") {
        return _0x5080fe.send;
      }
      if (_0x2bc018 === "sendSync") {
        return _0x5080fe.sendSync;
      }
      if (_0x2bc018 === "removeListener" || _0x2bc018 === "off") {
        return _0x5080fe.removeListener;
      }
      if (_0x2bc018 === "removeAllListeners") {
        return _0x5080fe.removeAllListeners;
      }
      if (_0x2bc018 === "platform") {
        return "win32";
      }
      if (_0x2bc018 === "isPackaged") {
        return false;
      }
      if (/^on[A-Z]/.test(_0x2bc018)) {
        var _0x45d5f5 = {
          onWindowMaximized: "window-maximized",
          onWindowUnmaximized: "window-unmaximized",
          onFfmpegProgress: "ffmpeg-progress",
          onMpvEvent: "mpv-event",
          onMpvClosed: "mpv-closed",
          onGpuInfo: "gpu-info",
          onUpdateProgress: "update-download-progress"
        };
        var _0x307680 = _0x45d5f5[_0x2bc018] || _0x4715fd(_0x2bc018.slice(2));
        return function (_0x3245c5) {
          return _0x5080fe.on(_0x307680, _0x3245c5);
        };
      }
      if (_0x2bc018 === "openExternal") {
        return function (_0x216f9e) {
          return _0x394060("shell_open_external", _0xb91989("shell_open_external", [String(_0x216f9e)]));
        };
      }
      var _0x1c9a8c = _0x4fd52f(_0x4715fd(_0x2bc018));
      return function () {
        return _0x394060(_0x1c9a8c, _0xb91989(_0x1c9a8c, arguments));
      };
    }
  });
  if (typeof _0xf4734b.electronAPI === "undefined") {
    try {
      _0xf4734b.electronAPI = _0x56b542;
    } catch (_0x577980) {}
  }
  if (typeof _0xf4734b.ipcRenderer === "undefined") {
    try {
      _0xf4734b.ipcRenderer = _0x5080fe;
    } catch (_0x28c094) {}
  }
  if (typeof _0xf4734b.VISUAL_FLAGS === "undefined") {
    _0xf4734b.VISUAL_FLAGS = Object.freeze({
      W1_3_BLUR_DOWNGRADE: false,
      W1_4_TRANSITION_AUDIT: false,
      W1_5_CONTENT_VISIBILITY: false,
      W1_6_ANIMATION_IO: false,
      W2_2_BACKDROP_CLEANUP: false,
      W2_3_BOX_SHADOW_DOWNGRADE: false,
      W2_4_AUX_VIDEO_CLEANUP: false,
      W2_5_HEAVY_MODAL_DESTROY: false,
      W3_2_LIST_VIRTUALIZATION: false
    });
  }
  if (typeof _0xf4734b.SOLID_FLAGS === "undefined") {
    _0xf4734b.SOLID_FLAGS = Object.freeze({
      C_LIB_SEARCH_FOCUS: true,
      C_TRAY_TOOLTIP: true,
      E_LIB_GRID: true,
      F_POSTER_HOME: true,
      G_LIB_CATEGORY: true,
      G_CV_RENDER: true,
      G_CINEMA_V10: true,
      I_AGREEMENT: true,
      I_INLINE_BOOT: true,
      I_BOOTSTRAP_GLUE: true,
      I_SECURITY_UI: true,
      I_PLAYER_UI: true,
      I_SERVER_BRANDS: true,
      I_AI_ASSISTANT: true,
      I_TRACKING: true,
      I_CLOUD_FEATURE: true,
      I_POSTER_WALL_EXTRA: true,
      I_CLOUD_BROWSER: true
    });
  }
  if (typeof _0xf4734b.__SECURITY_FLAGS === "undefined") {
    _0xf4734b.__SECURITY_FLAGS = Object.freeze({
      OBSERVE_MODE: true,
      ENABLE_IPC_VALIDATION: false,
      ENABLE_SECURE_BRIDGE: false
    });
  }
  try {
    _0x132d71("startup-diagnostic", function (_0xe88454) {
      try {
        var _0x3b0e0d = _0xe88454 && _0xe88454.payload;
        if (!_0x3b0e0d || typeof _0x3b0e0d !== "object") {
          return;
        }
        _0xf4734b.__POLARIS_DIAGNOSTIC__ = _0x3b0e0d;
        var _0x5d5d60 = _0x3b0e0d.overall || "unknown";
        var _0x38f737 = Array.isArray(_0x3b0e0d.checks) ? _0x3b0e0d.checks.length : 0;
        try {
          console.log("[diagnostic] startup overall=" + _0x5d5d60 + " checks=" + _0x38f737 + " mpv=" + !!_0x3b0e0d.mpvReady + " ffmpeg=" + !!_0x3b0e0d.ffmpegReady);
        } catch (_0x3e1ac6) {}
        try {
          if (typeof CustomEvent === "function" && typeof _0xf4734b.dispatchEvent === "function") {
            _0xf4734b.dispatchEvent(new CustomEvent("polaris-diagnostic", {
              detail: _0x3b0e0d
            }));
          }
        } catch (_0x3394f7) {}
        try {
          setTimeout(function () {
            try {
              _0x394060("polaris_self_test", {}).then(function (_0x424027) {
                try {
                  _0xf4734b.__POLARIS_SELF_TEST__ = _0x424027;
                  if (_0x424027 && typeof _0x424027 === "object") {
                    try {
                      console.log("[self-test] overall=" + (_0x424027.overall || "?") + " passed=" + (_0x424027.passed || 0) + " failed=" + (_0x424027.failed || 0) + " skipped=" + (_0x424027.skipped || 0) + " total=" + (_0x424027.totalDurationMs || 0) + "ms");
                    } catch (_0x5c9417) {}
                    try {
                      if (typeof CustomEvent === "function" && typeof _0xf4734b.dispatchEvent === "function") {
                        _0xf4734b.dispatchEvent(new CustomEvent("polaris-self-test", {
                          detail: _0x424027
                        }));
                      }
                    } catch (_0x344eb2) {}
                  }
                } catch (_0x42f381) {}
              }).catch(function (_0x44caad) {
                try {
                  console.warn("[self-test] invoke 失败:", _0x44caad);
                } catch (_0x12056a) {}
              });
            } catch (_0x200836) {}
          }, 1000);
        } catch (_0x2c8300) {}
      } catch (_0x4c81e5) {
        try {
          console.error("[ipc-shim] startup-diagnostic listener 错误:", _0x4c81e5);
        } catch (_0x598714) {}
      }
    });
  } catch (_0x2fcd23) {}
  if (typeof _0xf4734b.__POLARIS_EVENTS_BUS__ === "undefined") {
    _0xf4734b.__POLARIS_EVENTS_BUS__ = {};
  }
  var _0x4dd85c = ["toggle-pip", "audio-preset", "toggle-video-info", "switch-season", "return-builtin", "mpv-window-event", "danmaku-clear", "danmaku-update-config", "danmaku-refresh", "danmaku-load", "danmaku-time-update", "update-download-progress"];
  function _0x5ef458(_0x47ca78) {
    return function (_0xde010b) {
      try {
        var _0xf34677 = _0xde010b && _0xde010b.payload;
        _0xf4734b.__POLARIS_EVENTS_BUS__[_0x47ca78] = {
          payload: _0xf34677,
          receivedAt: Date.now()
        };
        try {
          if (typeof CustomEvent === "function" && typeof _0xf4734b.dispatchEvent === "function") {
            _0xf4734b.dispatchEvent(new CustomEvent("polaris-event:" + _0x47ca78, {
              detail: _0xf34677
            }));
          }
        } catch (_0x394372) {}
      } catch (_0x491cc5) {}
    };
  }
  _0x4dd85c.forEach(function (_0x2957d4) {
    try {
      _0x132d71(_0x2957d4, _0x5ef458(_0x2957d4));
    } catch (_0x287aa1) {}
  });
  if (typeof _0xf4734b.__POLARIS_USER_CONFIG__ === "undefined") {
    _0xf4734b.__POLARIS_USER_CONFIG__ = {};
  }
  try {
    _0x132d71("user-config-loaded", function (_0x335e06) {
      try {
        var _0x46c571 = _0x335e06 && _0x335e06.payload;
        if (!_0x46c571 || typeof _0x46c571 !== "object") {
          return;
        }
        _0xf4734b.__POLARIS_USER_CONFIG__ = _0x46c571;
        try {
          var _0x55a898 = Object.keys(_0x46c571);
          console.log("[user-config] loaded " + _0x55a898.length + " keys: " + (_0x55a898.length ? _0x55a898.slice(0, 8).join(", ") + (_0x55a898.length > 8 ? " …" : "") : "(empty)"));
        } catch (_0x4b0072) {}
        try {
          if (typeof CustomEvent === "function" && typeof _0xf4734b.dispatchEvent === "function") {
            _0xf4734b.dispatchEvent(new CustomEvent("polaris-user-config-loaded", {
              detail: _0x46c571
            }));
          }
        } catch (_0x5cc0bc) {}
      } catch (_0x31809e) {}
    });
  } catch (_0x4c0494) {}
  try {
    _0x132d71("user-config-changed", function (_0x4b43c) {
      try {
        var _0x1602df = _0x4b43c && _0x4b43c.payload;
        if (!_0x1602df || typeof _0x1602df !== "object") {
          return;
        }
        var _0x513923 = _0x1602df.key;
        var _0x4d3093 = _0x1602df.value;
        if (typeof _0x513923 !== "string") {
          return;
        }
        _0xf4734b.__POLARIS_USER_CONFIG__[_0x513923] = _0x4d3093;
        try {
          if (typeof CustomEvent === "function" && typeof _0xf4734b.dispatchEvent === "function") {
            _0xf4734b.dispatchEvent(new CustomEvent("polaris-user-config:" + _0x513923, {
              detail: _0x4d3093
            }));
          }
        } catch (_0x2261bf) {}
      } catch (_0x58fcf2) {}
    });
  } catch (_0x554f9f) {}
  var _0x7e6fc7 = {};
  var _0x469c71 = {};
  _0xf4734b.PolarisSettings = {
    get: function (_0x376eb8) {
      try {
        if (_0xf4734b.__POLARIS_USER_CONFIG__) {
          return _0xf4734b.__POLARIS_USER_CONFIG__[_0x376eb8];
        } else {
          return undefined;
        }
      } catch (_0x208f2f) {
        return undefined;
      }
    },
    fetchRemote: function (_0x5ec076) {
      try {
        return _0x394060("user_config_get", {
          args: [String(_0x5ec076)]
        }).then(function (_0x1220f7) {
          try {
            _0xf4734b.__POLARIS_USER_CONFIG__[_0x5ec076] = _0x1220f7;
          } catch (_0x52f810) {}
          return _0x1220f7;
        });
      } catch (_0x474124) {
        return Promise.reject(_0x474124);
      }
    },
    set: function (_0x28ae27, _0x2e24eb) {
      if (typeof _0x28ae27 !== "string" || !_0x28ae27) {
        return;
      }
      try {
        _0xf4734b.__POLARIS_USER_CONFIG__[_0x28ae27] = _0x2e24eb;
      } catch (_0x4e2061) {}
      try {
        if (_0x7e6fc7[_0x28ae27]) {
          clearTimeout(_0x7e6fc7[_0x28ae27]);
        }
        _0x7e6fc7[_0x28ae27] = setTimeout(function () {
          try {
            _0x394060("user_config_set", {
              args: [_0x28ae27, _0x2e24eb]
            }).catch(function (_0x5a6fab) {
              try {
                console.warn("[user-config] set(\"" + _0x28ae27 + "\") 失败:", _0x5a6fab);
              } catch (_0x11b668) {}
            });
          } catch (_0x5bb9df) {}
          try {
            delete _0x7e6fc7[_0x28ae27];
          } catch (_0x37e7da) {}
          try {
            if (_0x469c71[_0x28ae27]) {
              _0x469c71[_0x28ae27].forEach(function (_0x4ab2e2) {
                try {
                  _0x4ab2e2(_0x2e24eb);
                } catch (_0x53163f) {}
              });
            }
          } catch (_0x46c910) {}
        }, 100);
      } catch (_0x2e9f7b) {}
    },
    getAll: function () {
      try {
        var _0x35e040 = _0xf4734b.__POLARIS_USER_CONFIG__ || {};
        var _0x507e76 = {};
        Object.keys(_0x35e040).forEach(function (_0x16b25d) {
          _0x507e76[_0x16b25d] = _0x35e040[_0x16b25d];
        });
        return _0x507e76;
      } catch (_0x1d7a28) {
        return {};
      }
    },
    watch: function (_0xf629a6, _0x564c95) {
      if (typeof _0xf629a6 !== "string" || typeof _0x564c95 !== "function") {
        return function () {};
      }
      if (!_0x469c71[_0xf629a6]) {
        _0x469c71[_0xf629a6] = [];
      }
      _0x469c71[_0xf629a6].push(_0x564c95);
      return function () {
        try {
          var _0x288458 = _0x469c71[_0xf629a6];
          if (!_0x288458) {
            return;
          }
          var _0x296543 = _0x288458.indexOf(_0x564c95);
          if (_0x296543 >= 0) {
            _0x288458.splice(_0x296543, 1);
          }
        } catch (_0x43aa8d) {}
      };
    }
  };
  try {
    console.log("[ipc-shim] 兼容层就绪 (require/electronAPI/ipcRenderer/flags 已注入, P7.FE.2 全局事件总线 " + _0x4dd85c.length + " 个事件订阅, P7.SET.2 PolarisSettings SDK 就绪)");
  } catch (_0x1beb63) {}
})(typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : this);