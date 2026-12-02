/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/emby-session-lifecycle.js
 * 中文文案: [EMBY-SESSION] Stopped 未确认，已保留待重试:, [EMBY-SESSION] Progress 未确认:, [EMBY-SESSION] Playing 未确认:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x5c490f) {
  'use strict';

  if (_0x5c490f.PolarisEmbySessionLifecycle) {
    return;
  }
  var _0x5ccc5a = Promise.resolve();
  var _0x359e8d = 1;
  var _0x588197 = new Map();
  var _0x4f9e5c = new Set();
  var _0x520a2b = new Map();
  var _0x54d030 = new Map();
  var _0x465f90 = 0;
  function _0x4c1f17(_0x1b30bd) {
    return new Promise(function (_0xbae51c) {
      setTimeout(_0xbae51c, _0x1b30bd);
    });
  }
  function _0x211259(_0x394c60) {
    var _0x255f09 = _0x5ccc5a.then(_0x394c60, _0x394c60);
    _0x5ccc5a = _0x255f09.catch(function () {});
    return _0x255f09;
  }
  function _0x54ca9c(_0x2f0520) {
    return !!_0x2f0520 && !!_0x2f0520.itemId && !!_0x2f0520.serverUrl && !!_0x2f0520.accessToken;
  }
  function _0x3cf073(_0x4ebc30) {
    if (!_0x4ebc30) {
      return "";
    }
    if (_0x4ebc30._lifecycleId) {
      return String(_0x4ebc30._lifecycleId);
    }
    return [String(_0x4ebc30.serverUrl || ""), String(_0x4ebc30.itemId || ""), String(_0x4ebc30.playSessionId || ""), String(_0x4ebc30.mediaSourceId || "")].join("|");
  }
  function _0x556a5b(_0x2b9152) {
    if (!_0x2b9152) {
      return null;
    }
    return {
      _lifecycleId: _0x2b9152._lifecycleId || "external-" + _0x359e8d++,
      itemId: String(_0x2b9152.itemId || ""),
      mediaSourceId: String(_0x2b9152.mediaSourceId || _0x2b9152.itemId || ""),
      playSessionId: _0x2b9152.playSessionId ? String(_0x2b9152.playSessionId) : null,
      serverUrl: String(_0x2b9152.serverUrl || "").replace(/\/+$/, ""),
      accessToken: String(_0x2b9152.accessToken || ""),
      lastPosition: Math.max(0, Number(_0x2b9152.lastPosition || 0) || 0),
      isPaused: !!_0x2b9152.isPaused
    };
  }
  function _0x130cda(_0x31eb06, _0x50f4fd, _0x2ff539) {
    var _0x2ab7f6 = {
      ItemId: _0x31eb06.itemId,
      MediaSourceId: _0x31eb06.mediaSourceId || _0x31eb06.itemId
    };
    if (_0x31eb06.playSessionId) {
      _0x2ab7f6.PlaySessionId = _0x31eb06.playSessionId;
    }
    if (!_0x2ff539) {
      _0x2ab7f6.PositionTicks = Math.max(0, Math.floor((Number(_0x31eb06.lastPosition || 0) || 0) * 10000000));
    }
    if (_0x50f4fd === "start") {
      _0x2ab7f6.CanSeek = true;
      _0x2ab7f6.IsPaused = false;
      _0x2ab7f6.IsMuted = false;
      _0x2ab7f6.PlayMethod = "DirectStream";
      _0x2ab7f6.VolumeLevel = 100;
    } else if (_0x50f4fd === "progress") {
      _0x2ab7f6.IsPaused = !!_0x31eb06.isPaused;
      _0x2ab7f6.IsMuted = false;
      _0x2ab7f6.PlayMethod = "DirectStream";
      _0x2ab7f6.VolumeLevel = 100;
      _0x2ab7f6.EventName = _0x31eb06.isPaused ? "Pause" : "TimeUpdate";
    }
    return _0x2ab7f6;
  }
  function _0x18284b(_0x34ff8f, _0x15a098) {
    var _0x41e203 = _0x15a098 === "start" ? "" : _0x15a098 === "progress" ? "/Progress" : "/Stopped";
    var _0x513a25 = _0x34ff8f.serverUrl + "/Sessions/Playing" + _0x41e203 + "?api_key=" + encodeURIComponent(_0x34ff8f.accessToken);
    if (typeof _0x5c490f.pwJellyfinApiKeyUrl === "function" && _0x5c490f.EmbyConnectionManager && typeof _0x5c490f.EmbyConnectionManager.serverTypeForToken === "function" && _0x5c490f.EmbyConnectionManager.serverTypeForToken(_0x34ff8f.accessToken) === "jellyfin") {
      _0x513a25 = _0x5c490f.pwJellyfinApiKeyUrl(_0x513a25, _0x34ff8f.accessToken);
    }
    return _0x513a25;
  }
  function _0x24f41e(_0x3929d6) {
    return !_0x3929d6 || _0x3929d6 === 408 || _0x3929d6 === 425 || _0x3929d6 === 429 || _0x3929d6 >= 500;
  }
  function _0x41dfe2(_0x5253a1) {
    if (!_0x5253a1) {
      return;
    }
    _0x4f9e5c.add(_0x5253a1);
    while (_0x4f9e5c.size > 512) {
      var _0x57303e = _0x4f9e5c.values().next();
      if (_0x57303e.done) {
        break;
      }
      _0x4f9e5c.delete(_0x57303e.value);
    }
  }
  function _0x23582f(_0xe02b16, _0x2329e2) {
    _0x520a2b.set(_0xe02b16, _0x2329e2);
    while (_0x520a2b.size > 64) {
      var _0x47d394 = _0x520a2b.keys().next();
      if (_0x47d394.done) {
        break;
      }
      _0x520a2b.delete(_0x47d394.value);
    }
  }
  function _0x28373f(_0x1996a6, _0x27e936, _0x7974cb) {
    _0x54d030.set(_0x1996a6, {
      value: _0x27e936,
      omitPosition: !!_0x7974cb
    });
    while (_0x54d030.size > 64) {
      var _0x2c73f8 = _0x54d030.keys().next();
      if (_0x2c73f8.done) {
        break;
      }
      _0x54d030.delete(_0x2c73f8.value);
    }
  }
  async function _0x274d3f(_0x2f5947, _0x3f13ad, _0x461b2e) {
    _0x461b2e = _0x461b2e || {};
    var _0x2b7fe1 = Math.max(1, Number(_0x461b2e.attempts || 1) || 1);
    var _0x9a0dee = null;
    for (var _0x2bec3d = 0; _0x2bec3d < _0x2b7fe1; _0x2bec3d++) {
      try {
        var _0x45a42a = {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Emby-Token": _0x2f5947.accessToken
          },
          body: JSON.stringify(_0x130cda(_0x2f5947, _0x3f13ad, !!_0x461b2e.omitPosition))
        };
        if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
          _0x45a42a.signal = AbortSignal.timeout(6000);
        }
        var _0x492c3f = await (_0x5c490f.pwServerFetch || _0x5c490f.fetch)(_0x18284b(_0x2f5947, _0x3f13ad), _0x45a42a);
        if (_0x492c3f && _0x492c3f.ok) {
          return {
            ok: true,
            status: _0x492c3f.status
          };
        }
        var _0x5bfca5 = _0x492c3f && Number(_0x492c3f.status);
        _0x9a0dee = new Error(_0x3f13ad + " HTTP " + (_0x5bfca5 || "unknown"));
        _0x9a0dee.status = _0x5bfca5 || 0;
        if (!_0x24f41e(_0x9a0dee.status)) {
          break;
        }
      } catch (_0x32c892) {
        _0x9a0dee = _0x32c892 instanceof Error ? _0x32c892 : new Error(String(_0x32c892 || _0x3f13ad + " failed"));
        if (_0x9a0dee && _0x9a0dee.name === "AbortError") {
          _0x9a0dee.transient = true;
        }
      }
      if (_0x2bec3d + 1 < _0x2b7fe1) {
        await _0x4c1f17(_0x2bec3d === 0 ? 200 : 600);
      }
    }
    return {
      ok: false,
      status: _0x9a0dee && _0x9a0dee.status || 0,
      error: _0x9a0dee && _0x9a0dee.message || _0x3f13ad + " failed"
    };
  }
  function _0x1906dc(_0xcd230c) {
    if (!_0xcd230c) {
      return;
    }
    _0xcd230c._lifecycleClosed = true;
    if (_0xcd230c.timer) {
      try {
        clearInterval(_0xcd230c.timer);
      } catch (_0x13e67e) {}
      _0xcd230c.timer = null;
    }
  }
  async function _0x782025(_0x30c6c4, _0x482e60, _0x3cf3fb) {
    var _0x2fc746 = await _0x274d3f(_0x30c6c4, "stop", {
      attempts: _0x3cf3fb || 3,
      omitPosition: !!_0x482e60
    });
    var _0x16a777 = _0x3cf073(_0x30c6c4);
    if (_0x2fc746.ok) {
      _0x520a2b.delete(_0x16a777);
      _0x54d030.delete(_0x16a777);
      _0x41dfe2(_0x16a777);
    } else if (!_0x4f9e5c.has(_0x16a777)) {
      _0x23582f(_0x16a777, {
        value: _0x30c6c4,
        omitPosition: !!_0x482e60
      });
      console.warn("[EMBY-SESSION] Stopped 未确认，已保留待重试:", _0x2fc746.status || _0x2fc746.error);
    }
    return _0x2fc746;
  }
  function _0x5d2833(_0xadce12, _0xb24bed) {
    _0xb24bed = _0xb24bed || {};
    if (!_0x54ca9c(_0xadce12)) {
      return Promise.resolve({
        ok: true,
        skipped: true
      });
    }
    _0x1906dc(_0xadce12);
    if (_0xb24bed.detach !== false && _0x5c490f._mpvEmbySync === _0xadce12) {
      _0x5c490f._mpvEmbySync = null;
    }
    var _0x145a1e = _0x556a5b(_0xadce12);
    var _0x544fba = _0x3cf073(_0x145a1e);
    if (_0x4f9e5c.has(_0x544fba)) {
      return Promise.resolve({
        ok: true,
        deduped: true
      });
    }
    if (_0x588197.has(_0x544fba)) {
      return _0x588197.get(_0x544fba);
    }
    _0x28373f(_0x544fba, _0x145a1e, !!_0xb24bed.omitPosition);
    var _0x59c1eb = _0x211259(function () {
      return _0x782025(_0x145a1e, !!_0xb24bed.omitPosition, Number(_0xb24bed.attempts || 3));
    });
    _0x588197.set(_0x544fba, _0x59c1eb);
    _0x59c1eb.then(function () {
      _0x588197.delete(_0x544fba);
    }, function () {
      _0x588197.delete(_0x544fba);
    });
    return _0x59c1eb;
  }
  function _0x449b69() {
    var _0x2f6cb8 = _0x5c490f._mpvEmbySync;
    if (_0x54ca9c(_0x2f6cb8)) {
      _0x1906dc(_0x2f6cb8);
      if (_0x5c490f._mpvEmbySync === _0x2f6cb8) {
        _0x5c490f._mpvEmbySync = null;
      }
      var _0x37861d = _0x556a5b(_0x2f6cb8);
      var _0x1e2be5 = _0x3cf073(_0x37861d);
      if (!_0x4f9e5c.has(_0x1e2be5)) {
        _0x28373f(_0x1e2be5, _0x37861d, false);
      }
    }
    if (!_0x54d030.size) {
      return false;
    }
    var _0x23a299 = false;
    try {
      if (!_0x5c490f.navigator || typeof _0x5c490f.navigator.sendBeacon !== "function") {
        return false;
      }
      Array.from(_0x54d030.entries()).forEach(function (_0x46c73c) {
        var _0x4eb413 = _0x46c73c[0];
        var _0x305bae = _0x46c73c[1];
        if (!_0x305bae || !_0x305bae.value || _0x4f9e5c.has(_0x4eb413)) {
          return;
        }
        var _0x449527 = _0x5c490f.navigator.sendBeacon(_0x18284b(_0x305bae.value, "stop"), new Blob([JSON.stringify(_0x130cda(_0x305bae.value, "stop", _0x305bae.omitPosition))], {
          type: "application/json"
        }));
        if (_0x449527) {
          _0x23a299 = true;
          _0x520a2b.delete(_0x4eb413);
          _0x54d030.delete(_0x4eb413);
          _0x41dfe2(_0x4eb413);
        }
      });
      return _0x23a299;
    } catch (_0x375076) {
      return false;
    }
  }
  function _0x388351(_0x31cecd) {
    var _0x4ad8d0 = _0x5c490f._mpvEmbySync;
    if (!_0x4ad8d0) {
      return Promise.resolve({
        ok: true,
        skipped: true
      });
    }
    return _0x5d2833(_0x4ad8d0, {
      reason: _0x31cecd || "stop-current",
      detach: true,
      attempts: 1
    });
  }
  function _0x5c3cb1(_0x4efbdd, _0x1cbf97) {
    if (!_0x54ca9c(_0x4efbdd) || !_0x4efbdd.playSessionId) {
      return Promise.resolve({
        ok: true,
        skipped: true
      });
    }
    var _0x567486 = _0x556a5b(_0x4efbdd);
    _0x567486._lifecycleId = "prepared-" + _0x567486.playSessionId;
    return _0x5d2833(_0x567486, {
      reason: _0x1cbf97 || "release-prepared",
      detach: false,
      omitPosition: true,
      attempts: 2
    });
  }
  async function _0x2013d9(_0x564392) {
    var _0x26e88c = Array.from(_0x520a2b.entries());
    for (var _0xfd024f = 0; _0xfd024f < _0x26e88c.length; _0xfd024f++) {
      var _0x359b83 = _0x26e88c[_0xfd024f][1];
      if (!_0x359b83 || !_0x359b83.value || _0x359b83.value.serverUrl !== _0x564392.serverUrl) {
        continue;
      }
      _0x359b83.value.accessToken = _0x564392.accessToken;
      await _0x782025(_0x359b83.value, _0x359b83.omitPosition, 1);
    }
  }
  function _0x540d8f(_0x741b1f) {
    if (!_0x54ca9c(_0x741b1f) || _0x741b1f._lifecycleClosed) {
      return Promise.resolve({
        ok: true,
        skipped: true
      });
    }
    var _0x45a804 = _0x556a5b(_0x741b1f);
    return _0x211259(async function () {
      if (_0x741b1f._lifecycleClosed) {
        return {
          ok: true,
          skipped: true
        };
      }
      var _0x527ffa = await _0x274d3f(_0x45a804, "progress", {
        attempts: 1
      });
      if (!_0x527ffa.ok && Date.now() - _0x465f90 > 30000) {
        _0x465f90 = Date.now();
        console.warn("[EMBY-SESSION] Progress 未确认:", _0x527ffa.status || _0x527ffa.error);
      }
      return _0x527ffa;
    });
  }
  function _0x40dd9c(_0x26e721) {
    if (!_0x54ca9c(_0x26e721)) {
      return null;
    }
    var _0x54526e = _0x5c490f._mpvEmbySync;
    if (_0x54526e && !_0x54526e._lifecycleClosed) {
      _0x5d2833(_0x54526e, {
        reason: "implicit-handoff",
        detach: false,
        attempts: 1
      });
    }
    var _0x3da4b1 = {
      _lifecycleId: "mpv-" + _0x359e8d++,
      _lifecycleClosed: false,
      itemId: String(_0x26e721.itemId),
      mediaSourceId: String(_0x26e721.mediaSourceId || _0x26e721.itemId),
      playSessionId: _0x26e721.playSessionId ? String(_0x26e721.playSessionId) : null,
      serverUrl: String(_0x26e721.serverUrl || "").replace(/\/+$/, ""),
      accessToken: String(_0x26e721.accessToken || ""),
      lastPosition: Math.max(0, Number(_0x26e721.lastPosition || 0) || 0),
      isPaused: !!_0x26e721.isPaused,
      timer: null,
      _startPromise: null
    };
    _0x5c490f._mpvEmbySync = _0x3da4b1;
    var _0x347c07 = _0x556a5b(_0x3da4b1);
    _0x3da4b1._startPromise = _0x211259(async function () {
      await _0x2013d9(_0x347c07);
      if (_0x3da4b1._lifecycleClosed) {
        return {
          ok: true,
          skipped: true
        };
      }
      var _0x222a15 = await _0x274d3f(_0x347c07, "start", {
        attempts: 2
      });
      if (!_0x222a15.ok) {
        console.warn("[EMBY-SESSION] Playing 未确认:", _0x222a15.status || _0x222a15.error);
      }
      return _0x222a15;
    });
    _0x3da4b1.timer = setInterval(function () {
      if (_0x5c490f._mpvEmbySync === _0x3da4b1 && !_0x3da4b1._lifecycleClosed) {
        _0x540d8f(_0x3da4b1);
      }
    }, 10000);
    return _0x3da4b1;
  }
  _0x5c490f.PolarisEmbySessionLifecycle = Object.freeze({
    snapshot: _0x556a5b,
    activate: _0x40dd9c,
    progress: _0x540d8f,
    stop: _0x5d2833,
    stopCurrent: _0x388351,
    releasePrepared: _0x5c3cb1,
    emergencyStopCurrent: _0x449b69,
    debugState: function () {
      return {
        pendingStops: _0x520a2b.size,
        inFlightStops: _0x588197.size,
        emergencyStops: _0x54d030.size,
        closedSessions: _0x4f9e5c.size
      };
    }
  });
  if (typeof _0x5c490f.addEventListener === "function") {
    _0x5c490f.addEventListener("pagehide", _0x449b69, {
      capture: true
    });
    _0x5c490f.addEventListener("beforeunload", _0x449b69, {
      capture: true
    });
  }
})(window);