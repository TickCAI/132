/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/polaris-img-proxy.js
 * IPC 命令: proxy_get_ports
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x29dbe7) {
  'use strict';

  var _0x545c76 = null;
  var _0x418134 = [];
  var _0x1d225f = false;
  function _0x86afd5() {
    return typeof _0x29dbe7 !== "undefined" && typeof _0x29dbe7.__TAURI__ !== "undefined" && _0x29dbe7.__TAURI__ && _0x29dbe7.__TAURI__.core && typeof _0x29dbe7.__TAURI__.core.invoke === "function";
  }
  function _0x2635d8(_0x2e0afb) {
    var _0x12fc2d = String(_0x2e0afb || "").toLowerCase();
    if (_0x12fc2d === "localhost" || _0x12fc2d === "[::1]" || _0x12fc2d === "::1") {
      return true;
    }
    if (_0x12fc2d.indexOf("127.") === 0) {
      return true;
    }
    if (_0x12fc2d.indexOf("169.254.") === 0) {
      return true;
    }
    return false;
  }
  function _0x3f50a1(_0x5a07d8) {
    var _0x26345b = Number(_0x5a07d8);
    return Number.isInteger(_0x26345b) && _0x26345b > 0 && _0x26345b <= 65535;
  }
  function _0x34adf1(_0x23ad6a) {
    if (_0x1d225f && !_0x23ad6a) {
      return Promise.resolve(true);
    }
    if (!_0x86afd5()) {
      return Promise.resolve(false);
    }
    try {
      return _0x29dbe7.__TAURI__.core.invoke("proxy_get_ports").then(function (_0x35d92d) {
        var _0x234d06 = Array.isArray(_0x35d92d) ? _0x35d92d.map(Number).filter(_0x3f50a1) : [];
        if (_0x234d06.length > 0) {
          _0x545c76 = _0x234d06[0];
          _0x418134 = _0x234d06;
          _0x1d225f = true;
          return true;
        }
        if (_0x1d225f && _0x3f50a1(_0x545c76)) {
          return true;
        }
        _0x545c76 = null;
        _0x418134 = [];
        _0x1d225f = false;
        return false;
      }).catch(function () {
        if (_0x1d225f && _0x3f50a1(_0x545c76)) {
          return true;
        }
        _0x545c76 = null;
        _0x418134 = [];
        _0x1d225f = false;
        return false;
      });
    } catch (_0x425613) {
      return Promise.resolve(_0x1d225f && _0x3f50a1(_0x545c76));
    }
  }
  var _0x23064a = "polaris_imgpool_slots_v1";
  var _0x449d71 = null;
  function _0x16baa9() {
    if (_0x449d71) {
      return _0x449d71;
    }
    var _0x462dca = Object.create(null);
    try {
      var _0x3845c3 = _0x29dbe7.localStorage ? _0x29dbe7.localStorage.getItem(_0x23064a) : null;
      var _0x5f533c = _0x3845c3 ? JSON.parse(_0x3845c3) : null;
      if (_0x5f533c && typeof _0x5f533c === "object") {
        for (var _0x2a1d4f in _0x5f533c) {
          if (Object.prototype.hasOwnProperty.call(_0x5f533c, _0x2a1d4f) && Number.isInteger(_0x5f533c[_0x2a1d4f]) && _0x5f533c[_0x2a1d4f] >= 0) {
            _0x462dca[_0x2a1d4f] = _0x5f533c[_0x2a1d4f];
          }
        }
      }
    } catch (_0x5ebdfb) {}
    _0x449d71 = _0x462dca;
    return _0x462dca;
  }
  function _0x277711(_0x224ac1) {
    var _0x418c31 = _0x16baa9();
    var _0x5604bb = String(_0x224ac1 || "").toLowerCase();
    if (_0x5604bb in _0x418c31) {
      return _0x418c31[_0x5604bb];
    }
    var _0x26fe77 = 0;
    for (var _0x56da04 in _0x418c31) {
      _0x26fe77++;
    }
    _0x418c31[_0x5604bb] = _0x26fe77;
    try {
      if (_0x29dbe7.localStorage) {
        _0x29dbe7.localStorage.setItem(_0x23064a, JSON.stringify(_0x418c31));
      }
    } catch (_0x5249aa) {}
    return _0x26fe77;
  }
  var _0x930bd7 = 3;
  function _0x2d4535(_0x54434f) {
    if (_0x418134.length < 2) {
      return _0x545c76;
    }
    var _0x300b2a = Math.min(_0x930bd7, _0x418134.length - 1);
    return _0x418134[1 + _0x277711(_0x54434f) % _0x300b2a];
  }
  function _0x398e9e(_0x184110) {
    if (!_0x1d225f || _0x418134.length < 2 + _0x930bd7) {
      return null;
    }
    var _0x5579ef = _0x418134[1 + _0x930bd7];
    var _0x3e8c96 = _0x418134[2 + _0x930bd7];
    var _0x4d5837 = _0x184110 === "tmdb" && _0x3f50a1(_0x3e8c96) ? _0x3e8c96 : _0x5579ef;
    if (_0x3f50a1(_0x4d5837)) {
      return _0x4d5837;
    } else {
      return null;
    }
  }
  var _0x2691bd = /^http:\/\/127\.0\.0\.1:(\d+)\/(imgcache\?|tmdbimg\/)/i;
  function _0x5573f9(_0x3e233a) {
    try {
      if (typeof _0x3e233a !== "string" || !_0x3e233a) {
        return _0x3e233a;
      }
      var _0x2c10f7 = _0x2691bd.exec(_0x3e233a);
      if (!_0x2c10f7) {
        return _0x3e233a;
      }
      var _0xfa12e6 = _0x398e9e(_0x2c10f7[2].toLowerCase() === "tmdbimg/" ? "tmdb" : "media");
      if (!_0xfa12e6 || String(_0xfa12e6) === _0x2c10f7[1]) {
        return _0x3e233a;
      }
      return "http://127.0.0.1:" + _0xfa12e6 + _0x3e233a.slice(("http://127.0.0.1:" + _0x2c10f7[1]).length);
    } catch (_0x291f4f) {
      return _0x3e233a;
    }
  }
  function _0x43625e(_0x3e7255) {
    try {
      if (!_0x1d225f || !_0x3f50a1(_0x545c76)) {
        return _0x3e7255;
      }
      var _0x106e51 = new URL(_0x3e7255);
      if (!_0x2635d8(_0x106e51.hostname)) {
        return _0x3e7255;
      }
      if (String(_0x106e51.pathname || "").toLowerCase() !== "/imgcache") {
        return _0x3e7255;
      }
      var _0x1387a5 = "";
      try {
        _0x1387a5 = new URL(_0x106e51.searchParams.get("url") || "").origin;
      } catch (_0x30933e) {
        _0x1387a5 = "";
      }
      return "http://127.0.0.1:" + _0x2d4535(_0x1387a5) + "/imgcache" + (_0x106e51.search || "") + (_0x106e51.hash || "");
    } catch (_0x35932b) {
      return _0x3e7255;
    }
  }
  function _0x92de0b(_0x35ac1e) {
    try {
      if (!_0x1d225f || !_0x3f50a1(_0x545c76)) {
        return _0x35ac1e;
      }
      if (typeof _0x35ac1e !== "string" || !_0x35ac1e) {
        return _0x35ac1e;
      }
      var _0x314407 = _0x35ac1e.toLowerCase();
      if (_0x314407.indexOf("http://") !== 0 && _0x314407.indexOf("https://") !== 0) {
        return _0x35ac1e;
      }
      var _0x9bba4e;
      var _0x245b83;
      try {
        var _0x9e5e32 = new URL(_0x35ac1e);
        _0x9bba4e = _0x9e5e32.hostname;
        _0x245b83 = _0x9e5e32.origin;
      } catch (_0x5711da) {
        return _0x35ac1e;
      }
      var _0x3cd52e = _0x43625e(_0x35ac1e);
      if (_0x3cd52e !== _0x35ac1e) {
        return _0x3cd52e;
      }
      if (_0x2635d8(_0x9bba4e)) {
        return _0x35ac1e;
      }
      return "http://127.0.0.1:" + _0x2d4535(_0x245b83) + "/imgcache?url=" + encodeURIComponent(_0x35ac1e);
    } catch (_0x264f7f) {
      return _0x35ac1e;
    }
  }
  function _0x2874bf(_0x4e40af) {
    try {
      if (!_0x4e40af) {
        return _0x4e40af;
      }
      if (Array.isArray(_0x4e40af)) {
        for (var _0x2107cc = 0; _0x2107cc < _0x4e40af.length; _0x2107cc++) {
          _0x2874bf(_0x4e40af[_0x2107cc]);
        }
        return _0x4e40af;
      }
      if (typeof _0x4e40af !== "object") {
        return _0x4e40af;
      }
      var _0x5b2f88 = ["poster", "posterUrl", "posterLarge", "backdrop", "backdropUrl", "logo", "logoUrl", "profile", "episodeStill", "seasonPoster", "seriesPoster", "thumb", "thumbUrl", "primaryImageUrl", "image", "imageUrl", "background", "backgroundUrl", "src"];
      for (var _0x146da4 = 0; _0x146da4 < _0x5b2f88.length; _0x146da4++) {
        var _0x149a13 = _0x5b2f88[_0x146da4];
        if (typeof _0x4e40af[_0x149a13] === "string" && _0x4e40af[_0x149a13]) {
          _0x4e40af[_0x149a13] = _0x92de0b(_0x4e40af[_0x149a13]);
        }
      }
    } catch (_0x3ff0da) {}
    return _0x4e40af;
  }
  function _0x1c1334(_0x2fda2f) {
    try {
      if (!_0x1d225f || !_0x3f50a1(_0x545c76)) {
        return "";
      }
      if (typeof _0x2fda2f !== "string" || !_0x2fda2f) {
        return "";
      }
      if (!/^(?:[a-zA-Z]:[\\\/]|\\\\|\/)/.test(_0x2fda2f)) {
        return "";
      }
      return "http://127.0.0.1:" + _0x545c76 + "/localimg?path=" + encodeURIComponent(_0x2fda2f);
    } catch (_0x174676) {
      return "";
    }
  }
  function _0x162428(_0x25b26f) {
    try {
      if (typeof _0x25b26f !== "string" || !_0x25b26f) {
        return _0x25b26f;
      }
      var _0x3f1f6d = new URL(_0x25b26f);
      if (!_0x2635d8(_0x3f1f6d.hostname)) {
        return _0x25b26f;
      }
      if (String(_0x3f1f6d.pathname || "").toLowerCase() !== "/imgcache") {
        return _0x25b26f;
      }
      var _0x520d6f = _0x3f1f6d.searchParams.get("url");
      if (_0x520d6f) {
        return _0x520d6f;
      } else {
        return _0x25b26f;
      }
    } catch (_0x258e31) {
      return _0x25b26f;
    }
  }
  _0x29dbe7._polarisImgProxy = {
    init: _0x34adf1,
    toProxyUrl: _0x92de0b,
    normalizeProxyUrl: _0x92de0b,
    toOriginUrl: _0x162428,
    migrateImageFields: _0x2874bf,
    localImgUrl: _0x1c1334,
    getPort: function () {
      if (_0x1d225f && _0x3f50a1(_0x545c76)) {
        return _0x545c76;
      } else {
        return null;
      }
    },
    getPorts: function () {
      if (_0x1d225f && _0x3f50a1(_0x545c76)) {
        return _0x418134.slice();
      } else {
        return [];
      }
    },
    bucketPortFor: _0x2d4535,
    toDetailUrl: _0x5573f9,
    slotsSnapshot: function () {
      var _0xb85075 = _0x16baa9();
      var _0x53b277 = {};
      for (var _0x2a8526 in _0xb85075) {
        _0x53b277[_0x2a8526] = _0xb85075[_0x2a8526];
      }
      return _0x53b277;
    }
  };
  _0x29dbe7.__plcLocalImgUrl = _0x1c1334;
  _0x29dbe7._pxImgUrl = _0x92de0b;
  _0x29dbe7._pxOriginUrl = _0x162428;
  _0x29dbe7._pxDetailUrl = _0x5573f9;
  try {
    _0x34adf1();
  } catch (_0xbd4bfb) {}
  try {
    _0x29dbe7.setTimeout(function () {
      _0x34adf1(true);
    }, 250);
  } catch (_0x2f736d) {}
  try {
    _0x29dbe7.setTimeout(function () {
      _0x34adf1(true);
    }, 1000);
  } catch (_0x3740f2) {}
})(typeof window !== "undefined" ? window : this);