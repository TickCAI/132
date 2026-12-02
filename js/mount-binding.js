/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/mount-binding.js
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x20a3df) {
  'use strict';

  if (!_0x20a3df || _0x20a3df.PolarisMountBinding && _0x20a3df.PolarisMountBinding._loaded) {
    return;
  }
  var _0x95a58a = "polaris_mount_bindings_v1";
  var _0x1ddcb = "clouddrive.CloudDriveFileSrv";
  function _0x96e6e6(_0x2a77f6) {
    if (_0x2a77f6 == null) {
      return "";
    } else {
      return String(_0x2a77f6);
    }
  }
  function _0x3aa00d(_0x152c56) {
    var _0x36b0d5 = _0x96e6e6(_0x152c56 && _0x152c56.url).trim();
    if (!_0x36b0d5) {
      throw new Error("missing_base_url");
    }
    return new URL(_0x36b0d5).origin;
  }
  function _0x7f0fb2(_0x4b4d36) {
    var _0x1d197d = _0x96e6e6(_0x4b4d36).trim();
    if (!_0x1d197d) {
      return "";
    }
    var _0xbfad93 = _0x1d197d.charAt(0);
    if (!/[a-zA-Z]/.test(_0xbfad93)) {
      return "";
    }
    if (_0x1d197d.length > 1 && _0x1d197d.charAt(1) !== ":") {
      return "";
    }
    return _0xbfad93.toUpperCase() + ":";
  }
  function _0x1c363d(_0xee9356) {
    var _0x23ea07 = _0x96e6e6(_0xee9356).trim().replace(/\\/g, "/");
    if (!_0x23ea07 || _0x23ea07 === "/") {
      return "";
    }
    if (_0x23ea07.charAt(0) !== "/") {
      _0x23ea07 = "/" + _0x23ea07;
    }
    return _0x23ea07.replace(/\/+$/, "");
  }
  function _0x3b19f6() {
    var _0x27dad2 = null;
    try {
      _0x27dad2 = JSON.parse(_0x20a3df.localStorage.getItem(_0x95a58a) || "null");
    } catch (_0x46808b) {
      _0x27dad2 = null;
    }
    if (!_0x27dad2 || typeof _0x27dad2 !== "object" || Array.isArray(_0x27dad2)) {
      return {};
    }
    var _0x4e4734 = {};
    Object.keys(_0x27dad2).forEach(function (_0x1a11fc) {
      var _0x2b6370 = _0x7f0fb2(_0x1a11fc);
      var _0x5e3686 = _0x27dad2[_0x1a11fc];
      if (!_0x2b6370 || !_0x5e3686 || typeof _0x5e3686 !== "object") {
        return;
      }
      var _0x1f1d2d = _0x96e6e6(_0x5e3686.cloudType).toLowerCase();
      if (_0x1f1d2d !== "cd2" && _0x1f1d2d !== "openlist" && _0x1f1d2d !== "webdav") {
        return;
      }
      _0x4e4734[_0x2b6370] = {
        letter: _0x2b6370,
        cloudType: _0x1f1d2d,
        remoteRoot: _0x1c363d(_0x5e3686.remoteRoot),
        enabled: _0x5e3686.enabled === true,
        source: _0x96e6e6(_0x5e3686.source) === "cd2-api" ? "cd2-api" : "manual",
        updatedAt: Number(_0x5e3686.updatedAt) || 0
      };
    });
    return _0x4e4734;
  }
  function _0x1142b2(_0x1c1a63) {
    try {
      _0x20a3df.localStorage.setItem(_0x95a58a, JSON.stringify(_0x1c1a63 || {}));
      return true;
    } catch (_0x24fcca) {
      return false;
    }
  }
  function _0x5eb6f1() {
    var _0x2ff252 = _0x3b19f6();
    return Object.keys(_0x2ff252).map(function (_0x4ed699) {
      return _0x2ff252[_0x4ed699];
    });
  }
  function _0x1098ba(_0x5123a1) {
    var _0x5318bb = _0x7f0fb2(_0x5123a1);
    if (!_0x5318bb) {
      return null;
    }
    return _0x3b19f6()[_0x5318bb] || null;
  }
  function _0x60e830(_0x15d08c, _0x21f845) {
    var _0x372ccc = _0x7f0fb2(_0x15d08c);
    if (!_0x372ccc) {
      return null;
    }
    var _0x2eaa16 = _0x21f845 || {};
    var _0x3400d9 = _0x96e6e6(_0x2eaa16.cloudType).toLowerCase();
    if (_0x3400d9 !== "cd2" && _0x3400d9 !== "openlist" && _0x3400d9 !== "webdav") {
      return null;
    }
    var _0xec2359 = _0x3b19f6();
    _0xec2359[_0x372ccc] = {
      letter: _0x372ccc,
      cloudType: _0x3400d9,
      remoteRoot: _0x1c363d(_0x2eaa16.remoteRoot),
      enabled: _0x2eaa16.enabled === true,
      source: _0x96e6e6(_0x2eaa16.source) === "cd2-api" ? "cd2-api" : "manual",
      updatedAt: Date.now()
    };
    _0x1142b2(_0xec2359);
    return _0xec2359[_0x372ccc];
  }
  function _0x2fadc1(_0x25b5f4, _0x66ed12) {
    var _0x40260d = _0x7f0fb2(_0x25b5f4);
    if (!_0x40260d) {
      return null;
    }
    var _0x230fdd = _0x3b19f6();
    if (!_0x230fdd[_0x40260d]) {
      return null;
    }
    _0x230fdd[_0x40260d].enabled = _0x66ed12 === true;
    _0x230fdd[_0x40260d].updatedAt = Date.now();
    _0x1142b2(_0x230fdd);
    return _0x230fdd[_0x40260d];
  }
  function _0x804adf(_0x1abc59) {
    var _0x380a2d = _0x7f0fb2(_0x1abc59);
    if (!_0x380a2d) {
      return false;
    }
    var _0x548c92 = _0x3b19f6();
    if (!_0x548c92[_0x380a2d]) {
      return false;
    }
    delete _0x548c92[_0x380a2d];
    _0x1142b2(_0x548c92);
    return true;
  }
  function _0x1779a1(_0x207d5a) {
    var _0xa33d36 = _0x96e6e6(_0x207d5a).toLowerCase();
    if (_0xa33d36 !== "cd2" && _0xa33d36 !== "openlist" && _0xa33d36 !== "webdav") {
      return null;
    }
    try {
      var _0x39fbe7 = typeof _0x20a3df.cloudLoadConfig === "function" ? _0x20a3df.cloudLoadConfig() || {} : {};
      var _0x797306 = _0x39fbe7[_0xa33d36] || null;
      if (_0x797306 && (_0x797306.url || _0x797306.baseUrl)) {
        return Object.assign({}, _0x797306, {
          url: _0x797306.url || _0x797306.baseUrl
        });
      }
    } catch (_0x12e023) {}
    return null;
  }
  function _0x157071(_0x5e1810) {
    var _0x37918c = _0x96e6e6(_0x5e1810);
    if (!_0x37918c) {
      return null;
    }
    var _0x25b80c = _0x7f0fb2(_0x37918c);
    if (!_0x25b80c) {
      return null;
    }
    var _0xeb2883 = _0x1098ba(_0x25b80c);
    if (!_0xeb2883 || !_0xeb2883.enabled) {
      return null;
    }
    var _0x363630 = _0x1779a1(_0xeb2883.cloudType);
    if (!_0x363630) {
      return null;
    }
    var _0x42aa5f = _0x37918c.replace(/\\/g, "/").slice(2).replace(/^\/+/, "");
    var _0x2d62ce = (_0xeb2883.remoteRoot + "/" + _0x42aa5f).replace(/\/{2,}/g, "/");
    if (_0x2d62ce.charAt(0) !== "/") {
      _0x2d62ce = "/" + _0x2d62ce;
    }
    if (!_0x42aa5f) {
      return null;
    }
    return {
      cloudType: _0xeb2883.cloudType,
      cfg: _0x363630,
      remotePath: _0x2d62ce,
      binding: _0xeb2883
    };
  }
  function _0x3a8275(_0x138129, _0x55d70b) {
    var _0x175906 = _0x138129 >>> 0;
    while (_0x175906 > 127) {
      _0x55d70b.push(_0x175906 & 127 | 128);
      _0x175906 >>>= 7;
    }
    _0x55d70b.push(_0x175906);
  }
  function _0xb075b(_0x179414, _0x397395, _0x4db37c) {
    var _0x3a9062 = new TextEncoder().encode(_0x96e6e6(_0x397395));
    _0x3a8275(_0x179414 << 3 | 2, _0x4db37c);
    _0x3a8275(_0x3a9062.length, _0x4db37c);
    for (var _0x1c6f92 = 0; _0x1c6f92 < _0x3a9062.length; _0x1c6f92++) {
      _0x4db37c.push(_0x3a9062[_0x1c6f92]);
    }
  }
  function _0xa0365(_0x44d189, _0x1232bb) {
    var _0x1a0370 = 0;
    var _0xa0a3df = 0;
    var _0x44730d;
    do {
      if (_0x1232bb.pos >= _0x44d189.length) {
        throw new Error("varint_overrun");
      }
      _0x44730d = _0x44d189[_0x1232bb.pos++];
      _0x1a0370 += (_0x44730d & 127) * Math.pow(2, _0xa0a3df);
      _0xa0a3df += 7;
    } while (_0x44730d & 128);
    return _0x1a0370;
  }
  function _0x1a1e2e(_0x4ec3b4, _0x59c511, _0x3e15bc, _0x99ce32) {
    var _0xa2c7eb = {
      pos: _0x59c511
    };
    while (_0xa2c7eb.pos < _0x3e15bc) {
      var _0x47b09d = _0xa0365(_0x4ec3b4, _0xa2c7eb);
      var _0x2981eb = Math.floor(_0x47b09d / 8);
      var _0x198508 = _0x47b09d & 7;
      var _0xa580fd = false;
      if (_0x198508 === 2) {
        var _0x2185f8 = _0xa0365(_0x4ec3b4, _0xa2c7eb);
        var _0x4927a8 = _0xa2c7eb.pos;
        var _0x39e2cc = _0x4927a8 + _0x2185f8;
        if (_0x39e2cc > _0x3e15bc) {
          throw new Error("length_overrun");
        }
        _0xa580fd = _0x99ce32(_0x2981eb, _0x198508, {
          from: _0x4927a8,
          to: _0x39e2cc,
          bytes: _0x4ec3b4
        });
        _0xa2c7eb.pos = _0x39e2cc;
      } else if (_0x198508 === 0) {
        var _0x1d0bee = _0xa0365(_0x4ec3b4, _0xa2c7eb);
        _0xa580fd = _0x99ce32(_0x2981eb, _0x198508, {
          value: _0x1d0bee
        });
      } else if (_0x198508 === 5) {
        _0xa2c7eb.pos += 4;
      } else if (_0x198508 === 1) {
        _0xa2c7eb.pos += 8;
      } else {
        throw new Error("unsupported_wire_type_" + _0x198508);
      }
      if (_0xa580fd === undefined) {
        _0xa580fd = false;
      }
    }
  }
  function _0x77bc20(_0x3f23c0) {
    return new TextDecoder("utf-8").decode(_0x3f23c0.bytes.subarray(_0x3f23c0.from, _0x3f23c0.to));
  }
  function _0x5b79fa(_0x210fb5) {
    var _0x198e2e = new Uint8Array(5 + _0x210fb5.length);
    _0x198e2e[0] = 0;
    _0x198e2e[1] = _0x210fb5.length >>> 24 & 255;
    _0x198e2e[2] = _0x210fb5.length >>> 16 & 255;
    _0x198e2e[3] = _0x210fb5.length >>> 8 & 255;
    _0x198e2e[4] = _0x210fb5.length & 255;
    _0x198e2e.set(_0x210fb5, 5);
    return _0x198e2e;
  }
  function _0x2ee368(_0x14b988) {
    var _0x118be0 = _0x20a3df.atob(_0x14b988);
    var _0x3bc106 = new Uint8Array(_0x118be0.length);
    for (var _0x292973 = 0; _0x292973 < _0x118be0.length; _0x292973++) {
      _0x3bc106[_0x292973] = _0x118be0.charCodeAt(_0x292973);
    }
    return _0x3bc106;
  }
  function _0x3ac34c(_0xfcb2c) {
    var _0x10c1bd = 0;
    var _0x168031 = null;
    var _0x1f45e6 = "";
    while (_0x10c1bd + 5 <= _0xfcb2c.length) {
      var _0x3f7777 = _0xfcb2c[_0x10c1bd];
      var _0x21c879 = _0xfcb2c[_0x10c1bd + 1] << 24 | _0xfcb2c[_0x10c1bd + 2] << 16 | _0xfcb2c[_0x10c1bd + 3] << 8 | _0xfcb2c[_0x10c1bd + 4];
      _0x10c1bd += 5;
      if (_0x21c879 < 0 || _0x10c1bd + _0x21c879 > _0xfcb2c.length) {
        break;
      }
      var _0x2f8835 = _0xfcb2c.subarray(_0x10c1bd, _0x10c1bd + _0x21c879);
      if (_0x3f7777 & 128) {
        _0x1f45e6 += new TextDecoder("utf-8").decode(_0x2f8835);
      } else if (!_0x168031) {
        _0x168031 = _0x2f8835;
      }
      _0x10c1bd += _0x21c879;
    }
    return {
      message: _0x168031,
      trailers: _0x1f45e6
    };
  }
  function _0x385ae8(_0x1eae95) {
    var _0x3cd8a2 = /(?:^|\r\n)grpc-status:\s*(\d+)/i.exec(_0x1eae95 || "");
    if (_0x3cd8a2) {
      return Number(_0x3cd8a2[1]);
    } else {
      return 0;
    }
  }
  function _0x33aabe(_0x10c740) {
    var _0x135b66 = /(?:^|\r\n)grpc-message:\s*([^\r\n]*)/i.exec(_0x10c740 || "");
    if (_0x135b66) {
      return decodeURIComponent(_0x135b66[1]);
    } else {
      return "";
    }
  }
  async function _0x4bfb0(_0x21a9a1, _0x5d558c, _0x3e7ee2, _0x3333bf, _0x308f02) {
    var _0x22fe6c = _0x96e6e6(_0x21a9a1).replace(/\/+$/, "");
    if (!_0x22fe6c) {
      throw new Error("missing_base_url");
    }
    var _0x26b27c = {
      "Content-Type": "application/grpc-web+proto",
      Accept: "application/grpc-web+proto",
      "X-Grpc-Web": "1"
    };
    if (_0x3333bf) {
      _0x26b27c.Authorization = "Bearer " + _0x3333bf;
    }
    var _0x4ec313 = typeof AbortController === "function" ? new AbortController() : null;
    var _0x1e344b = _0x4ec313 ? setTimeout(function () {
      _0x4ec313.abort();
    }, Math.max(1000, _0x308f02 || 6000)) : null;
    try {
      var _0x14c0bc = await _0x20a3df.fetch(_0x22fe6c + "/" + _0x1ddcb + "/" + _0x5d558c, {
        method: "POST",
        headers: _0x26b27c,
        body: _0x5b79fa(_0x3e7ee2),
        signal: _0x4ec313 ? _0x4ec313.signal : undefined
      });
      if (!_0x14c0bc.ok) {
        throw new Error("http_" + _0x14c0bc.status);
      }
      var _0x5465f2 = _0x96e6e6(_0x14c0bc.headers && _0x14c0bc.headers.get && _0x14c0bc.headers.get("content-type")).toLowerCase();
      var _0x37ef44;
      if (_0x5465f2.indexOf("grpc-web-text") >= 0) {
        _0x37ef44 = _0x2ee368((await _0x14c0bc.text()).replace(/\s+/g, ""));
      } else {
        _0x37ef44 = new Uint8Array(await _0x14c0bc.arrayBuffer());
      }
      var _0x5a9569 = _0x3ac34c(_0x37ef44);
      var _0x359aad = _0x385ae8(_0x5a9569.trailers);
      if (_0x359aad !== 0) {
        throw new Error("grpc_status_" + _0x359aad + (_0x33aabe(_0x5a9569.trailers) ? ": " + _0x33aabe(_0x5a9569.trailers) : ""));
      }
      return _0x5a9569.message || new Uint8Array(0);
    } finally {
      if (_0x1e344b) {
        clearTimeout(_0x1e344b);
      }
    }
  }
  async function _0x3c2dbf(_0x539987) {
    var _0x3c46eb = [];
    _0xb075b(1, _0x539987.username, _0x3c46eb);
    _0xb075b(2, _0x539987.password, _0x3c46eb);
    var _0x428274 = await _0x4bfb0(_0x3aa00d(_0x539987), "GetToken", new Uint8Array(_0x3c46eb), null, 8000);
    var _0x28f8d6 = false;
    var _0x4c21b3 = "";
    var _0x5d21e8 = "";
    _0x1a1e2e(_0x428274, 0, _0x428274.length, function (_0x113485, _0x345f7b, _0x903bcd) {
      if (_0x113485 === 1 && _0x345f7b === 0) {
        _0x28f8d6 = _0x903bcd.value !== 0;
        return true;
      }
      if (_0x113485 === 2 && _0x345f7b === 2) {
        _0x5d21e8 = _0x77bc20(_0x903bcd);
        return true;
      }
      if (_0x113485 === 3 && _0x345f7b === 2) {
        _0x4c21b3 = _0x77bc20(_0x903bcd);
        return true;
      }
      return false;
    });
    if (!_0x28f8d6 || !_0x4c21b3) {
      throw new Error(_0x5d21e8 || "cd2_token_denied");
    }
    return _0x4c21b3;
  }
  async function _0x2b4fb9(_0x35c25b, _0x53efae) {
    var _0x59fd4f = await _0x4bfb0(_0x3aa00d(_0x35c25b), "GetMountPoints", new Uint8Array(0), _0x53efae, 8000);
    var _0xf1c25 = [];
    _0x1a1e2e(_0x59fd4f, 0, _0x59fd4f.length, function (_0x4a9adb, _0x4ed8f9, _0xfa6b14) {
      if (_0x4a9adb !== 1 || _0x4ed8f9 !== 2) {
        return false;
      }
      var _0x2d469b = {
        mountPoint: "",
        sourceDir: "",
        localMount: false,
        isMounted: false,
        name: ""
      };
      _0x1a1e2e(_0xfa6b14.bytes, _0xfa6b14.from, _0xfa6b14.to, function (_0x16f682, _0x91d8c8, _0x2cb565) {
        if (_0x16f682 === 1 && _0x91d8c8 === 2) {
          _0x2d469b.mountPoint = _0x77bc20(_0x2cb565);
          return true;
        }
        if (_0x16f682 === 2 && _0x91d8c8 === 2) {
          _0x2d469b.sourceDir = _0x77bc20(_0x2cb565);
          return true;
        }
        if (_0x16f682 === 3 && _0x91d8c8 === 0) {
          _0x2d469b.localMount = _0x2cb565.value !== 0;
          return true;
        }
        if (_0x16f682 === 9 && _0x91d8c8 === 0) {
          _0x2d469b.isMounted = _0x2cb565.value !== 0;
          return true;
        }
        if (_0x16f682 === 11 && _0x91d8c8 === 2) {
          _0x2d469b.name = _0x77bc20(_0x2cb565);
          return true;
        }
        return false;
      });
      _0xf1c25.push(_0x2d469b);
      return true;
    });
    return _0xf1c25;
  }
  async function _0x27818e() {
    var _0x3085ed = _0x1779a1("cd2");
    if (!_0x3085ed || !_0x3085ed.url) {
      throw new Error("cd2_not_configured");
    }
    if (!_0x3085ed.username) {
      throw new Error("cd2_credentials_missing");
    }
    var _0x1e5a29 = await _0x3c2dbf(_0x3085ed);
    var _0x1ec1e8 = await _0x2b4fb9(_0x3085ed, _0x1e5a29);
    var _0xbf6415 = {};
    _0x1ec1e8.forEach(function (_0xf04b46) {
      var _0x1bfdba = _0x7f0fb2(_0xf04b46.mountPoint);
      if (!_0x1bfdba) {
        return;
      }
      if (!_0xf04b46.isMounted) {
        return;
      }
      _0xbf6415[_0x1bfdba] = _0x1c363d(_0xf04b46.sourceDir);
    });
    return _0xbf6415;
  }
  _0x20a3df.PolarisMountBinding = {
    _loaded: true,
    STORAGE_KEY: _0x95a58a,
    driveLetterOf: _0x7f0fb2,
    normalizeRemoteRoot: _0x1c363d,
    list: _0x5eb6f1,
    get: _0x1098ba,
    set: _0x60e830,
    setEnabled: _0x2fadc1,
    remove: _0x804adf,
    configFor: _0x1779a1,
    resolveLocalPath: _0x157071,
    fetchCd2DriveMap: _0x27818e
  };
})(typeof window !== "undefined" ? window : this);