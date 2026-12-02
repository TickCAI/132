/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/lib-nav-server.js
 * 全局导出: LibNavServerLastSeen
 * 中文文案: 从未观看, 刚刚, 分钟前, 小时前, 天前, 周前, 个月前, 年前
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  var _0x5a4844 = "libNavServerLastSeen";
  var _0x224dfb = 50;
  function _0x598070() {
    try {
      var _0x43ed94 = localStorage.getItem(_0x5a4844);
      if (!_0x43ed94) {
        return {};
      }
      var _0x5b3ef6 = JSON.parse(_0x43ed94);
      if (!_0x5b3ef6 || typeof _0x5b3ef6 !== "object") {
        return {};
      }
      var _0x4daa74 = {};
      for (var _0x27fdbb in _0x5b3ef6) {
        if (!Object.prototype.hasOwnProperty.call(_0x5b3ef6, _0x27fdbb)) {
          continue;
        }
        var _0x3430d1 = window.pwCanonicalServerKey(_0x27fdbb);
        if (!_0x3430d1 || typeof _0x5b3ef6[_0x27fdbb] !== "number") {
          continue;
        }
        if (!_0x4daa74[_0x3430d1] || _0x5b3ef6[_0x27fdbb] > _0x4daa74[_0x3430d1]) {
          _0x4daa74[_0x3430d1] = _0x5b3ef6[_0x27fdbb];
        }
      }
      return _0x4daa74;
    } catch (_0x3e324f) {
      return {};
    }
  }
  function _0x298cd9(_0x4dd139) {
    try {
      var _0x36ea28 = Object.keys(_0x4dd139);
      if (_0x36ea28.length > _0x224dfb) {
        _0x36ea28.sort(function (_0x5abb3c, _0x5b7aab) {
          return (_0x4dd139[_0x5abb3c] || 0) - (_0x4dd139[_0x5b7aab] || 0);
        });
        var _0x5cf539 = _0x36ea28.length - _0x224dfb;
        for (var _0x3fd850 = 0; _0x3fd850 < _0x5cf539; _0x3fd850++) {
          delete _0x4dd139[_0x36ea28[_0x3fd850]];
        }
      }
      localStorage.setItem(_0x5a4844, JSON.stringify(_0x4dd139));
    } catch (_0x463d4b) {}
  }
  function _0x402e2c(_0x48a748) {
    return window.pwCanonicalServerKey(_0x48a748);
  }
  function _0x18c2f6(_0x16ab6c, _0x1dd1e9) {
    var _0x5f84ef = _0x402e2c(_0x16ab6c);
    if (!_0x5f84ef) {
      return;
    }
    var _0x4c6a13 = typeof _0x1dd1e9 === "number" && _0x1dd1e9 > 0 ? _0x1dd1e9 : Date.now();
    var _0x1d44b3 = _0x598070();
    if (!_0x1d44b3[_0x5f84ef] || _0x4c6a13 > _0x1d44b3[_0x5f84ef]) {
      _0x1d44b3[_0x5f84ef] = _0x4c6a13;
      _0x298cd9(_0x1d44b3);
    }
  }
  function _0x2b41b0(_0x2e91bd) {
    var _0x1ff20e = _0x402e2c(_0x2e91bd);
    if (!_0x1ff20e) {
      return null;
    }
    var _0xe861e8 = _0x598070();
    if (typeof _0xe861e8[_0x1ff20e] === "number" && _0xe861e8[_0x1ff20e] > 0) {
      return _0xe861e8[_0x1ff20e];
    } else {
      return null;
    }
  }
  function _0x57c57b() {
    try {
      var _0x3e07da = window.LibContinueWatching;
      if (!_0x3e07da || !_0x3e07da.allResumeItems) {
        return;
      }
      var _0xf5c8c4 = _0x3e07da.allResumeItems || [];
      var _0x331ba5 = {};
      for (var _0x3cf103 = 0; _0x3cf103 < _0xf5c8c4.length; _0x3cf103++) {
        var _0x5fa07f = _0xf5c8c4[_0x3cf103];
        if (!_0x5fa07f || !_0x5fa07f._serverUrl) {
          continue;
        }
        var _0x5763b5 = _0x5fa07f.UserData && _0x5fa07f.UserData.LastPlayedDate;
        if (!_0x5763b5) {
          continue;
        }
        var _0x131e5a = new Date(_0x5763b5).getTime();
        if (!_0x131e5a || isNaN(_0x131e5a)) {
          continue;
        }
        var _0x1147ed = _0x402e2c(_0x5fa07f._serverUrl);
        if (!_0x331ba5[_0x1147ed] || _0x131e5a > _0x331ba5[_0x1147ed]) {
          _0x331ba5[_0x1147ed] = _0x131e5a;
        }
      }
      var _0xe09db9 = Object.keys(_0x331ba5);
      for (var _0x211f79 = 0; _0x211f79 < _0xe09db9.length; _0x211f79++) {
        _0x18c2f6(_0xe09db9[_0x211f79], _0x331ba5[_0xe09db9[_0x211f79]]);
      }
    } catch (_0x475b36) {
      console.warn("[LibNavServerLastSeen] syncFromResumeItems error:", _0x475b36);
    }
  }
  function _0x285c11(_0x54c86c) {
    if (!_0x54c86c || typeof _0x54c86c !== "number") {
      return "从未观看";
    }
    var _0x18aac7 = Date.now() - _0x54c86c;
    if (_0x18aac7 < 0) {
      return "刚刚";
    }
    var _0x36c02f = Math.floor(_0x18aac7 / 1000);
    var _0x15a8a9 = Math.floor(_0x36c02f / 60);
    var _0x2e7f07 = Math.floor(_0x15a8a9 / 60);
    var _0x196489 = Math.floor(_0x2e7f07 / 24);
    var _0x4e9bb7 = Math.floor(_0x196489 / 7);
    var _0x3d3695 = Math.floor(_0x196489 / 30);
    var _0x572188 = Math.floor(_0x196489 / 365);
    if (_0x36c02f < 60) {
      return "刚刚";
    }
    if (_0x15a8a9 < 60) {
      return _0x15a8a9 + " 分钟前";
    }
    if (_0x2e7f07 < 24) {
      return _0x2e7f07 + " 小时前";
    }
    if (_0x196489 < 7) {
      return _0x196489 + " 天前";
    }
    if (_0x4e9bb7 < 5) {
      return _0x4e9bb7 + " 周前";
    }
    if (_0x3d3695 < 12) {
      return _0x3d3695 + " 个月前";
    }
    return _0x572188 + " 年前";
  }
  function _0x3baa86(_0x3d4dfe) {
    if (!_0x3d4dfe) {
      return false;
    }
    return Date.now() - _0x3d4dfe < 300000;
  }
  window.LibNavServerLastSeen = {
    set: _0x18c2f6,
    get: _0x2b41b0,
    syncFromResumeItems: _0x57c57b,
    formatRelative: _0x285c11,
    isRecentlyActive: _0x3baa86
  };
  function _0x25cab1() {
    var _0x208666 = window.LibContinueWatching;
    if (!_0x208666 || typeof _0x208666.notifyPlaybackStart !== "function") {
      return false;
    }
    if (_0x208666.__lastSeenHooked) {
      return true;
    }
    var _0x276138 = _0x208666.notifyPlaybackStart.bind(_0x208666);
    _0x208666.notifyPlaybackStart = function (_0x4f9aad, _0x129815, _0x5d9554) {
      try {
        if (_0x129815) {
          _0x18c2f6(_0x129815, Date.now());
        }
      } catch (_0x29ae95) {}
      return _0x276138(_0x4f9aad, _0x129815, _0x5d9554);
    };
    _0x208666.__lastSeenHooked = true;
    return true;
  }
  function _0x196f2a() {
    if (_0x25cab1()) {
      return;
    }
    function _0x5b2301() {
      if (_0x25cab1()) {
        window.removeEventListener("lcw:resume-items-updated", _0x5b2301);
      }
    }
    window.addEventListener("lcw:resume-items-updated", _0x5b2301);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x196f2a);
  } else {
    _0x196f2a();
  }
})();