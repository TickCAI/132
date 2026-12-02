/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-alias-store.js
 * 中文文案: [PolarisAliasStore] 延迟初始化:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x332db0) {
  'use strict';

  if (!_0x332db0 || _0x332db0.PolarisAliasStore && _0x332db0.PolarisAliasStore._loaded) {
    return;
  }
  var _0x17553d = "cinemaOS_cb_display_overrides_v1";
  var _0x37e83a = Object.create(null);
  var _0x1753c4 = false;
  var _0x9c827a = null;
  function _0x13ce71(_0x2d205e) {
    if (_0x2d205e == null) {
      return "";
    } else {
      return String(_0x2d205e);
    }
  }
  function _0x4b3394() {
    return _0x332db0.PolarisScrapeModel || null;
  }
  function _0x167ae4() {
    return _0x332db0.PolarisLibraryDB || null;
  }
  function _0x63acb2(_0x145a86, _0x3859a6) {
    var _0x2a271b = _0x4b3394();
    if (_0x2a271b && typeof _0x2a271b.normalizePath === "function") {
      return _0x2a271b.normalizePath(_0x145a86, _0x3859a6);
    }
    return _0x13ce71(_0x145a86).replace(/\\/g, "/").replace(/\/{2,}/g, "/");
  }
  function _0x3f1aa9(_0x17bcb9, _0x463a19, _0x41bd57) {
    var _0x1dc6f3 = _0x4b3394();
    if (_0x1dc6f3 && typeof _0x1dc6f3.makeAliasKey === "function") {
      return _0x1dc6f3.makeAliasKey(_0x17bcb9, _0x463a19, _0x41bd57);
    }
    if (!_0x17bcb9 || !_0x463a19 || _0x41bd57 === "dlna") {
      return "";
    }
    return "v2::" + _0x13ce71(_0x463a19).trim() + "::" + _0x63acb2(_0x17bcb9, _0x41bd57);
  }
  function _0x25fbd7() {
    try {
      var _0x489d1c = JSON.parse(localStorage.getItem(_0x17553d));
      if (_0x489d1c && typeof _0x489d1c === "object") {
        return _0x489d1c;
      } else {
        return {};
      }
    } catch (_0x249420) {
      return {};
    }
  }
  function _0x1c45fe(_0x517ce2) {
    try {
      localStorage.setItem(_0x17553d, JSON.stringify(_0x517ce2 || {}));
      return true;
    } catch (_0x31ce9f) {
      return false;
    }
  }
  function _0x424d7b(_0x3e3fcc) {
    var _0x5d7ee0 = _0x13ce71(_0x3e3fcc);
    if (_0x5d7ee0.indexOf("v2::") !== 0) {
      return null;
    }
    var _0x2e281f = _0x5d7ee0.slice(4);
    var _0x1a88a4 = _0x2e281f.indexOf("::");
    if (_0x1a88a4 <= 0) {
      return null;
    }
    return {
      sourceKey: _0x2e281f.slice(0, _0x1a88a4),
      path: _0x2e281f.slice(_0x1a88a4 + 2)
    };
  }
  function _0xb74bad(_0x382c4d) {
    var _0x30c57a = _0x382c4d || {};
    var _0x2611c1 = _0x13ce71(_0x30c57a.cloudType).trim().toLowerCase();
    var _0x401212 = _0x13ce71(_0x30c57a.sourceKey || _0x30c57a.sourceId).trim();
    var _0x442645 = _0x13ce71(_0x30c57a.path).trim();
    if (!_0x442645) {
      return null;
    }
    var _0x5d9f8e = _0x63acb2(_0x442645, _0x2611c1);
    var _0x1cf42b = _0x3f1aa9(_0x5d9f8e, _0x401212, _0x2611c1);
    var _0x4e84e2 = _0x13ce71(_0x30c57a.aliasKey).trim();
    if (_0x4e84e2 && _0x4e84e2 !== _0x1cf42b) {
      return null;
    }
    var _0xffc0c3 = _0x1cf42b;
    var _0x534d8c = _0x4b3394();
    var _0x4af940 = _0x534d8c && typeof _0x534d8c.sanitizeAlias === "function" ? _0x534d8c.sanitizeAlias(_0x30c57a.alias) : _0x13ce71(_0x30c57a.alias).trim().replace(/[\\/]/g, " ");
    if (!_0xffc0c3 || !_0x5d9f8e || !_0x4af940 || _0x2611c1 === "dlna") {
      return null;
    }
    return {
      aliasKey: _0xffc0c3,
      fileKey: _0x13ce71(_0x30c57a.fileKey).trim(),
      sourceId: _0x13ce71(_0x30c57a.sourceId).trim(),
      sourceKey: _0x401212,
      cloudType: _0x2611c1,
      parentPath: _0x63acb2(_0x30c57a.parentPath || _0x5d9f8e.replace(/\/+[^/]*$/, "") || "/", _0x2611c1),
      path: _0x5d9f8e,
      alias: _0x4af940,
      schemaVersion: 1,
      updatedAt: Number(_0x30c57a.updatedAt || Date.now())
    };
  }
  function _0x181ab1(_0x3cf445) {
    if (!_0x3cf445 || !_0x3cf445.aliasKey || !_0x3cf445.alias) {
      return;
    }
    _0x37e83a[_0x3cf445.aliasKey] = _0x3cf445;
  }
  async function _0x1ae145() {
    var _0x516b90 = _0x167ae4();
    if (!_0x516b90 || typeof _0x516b90.open !== "function") {
      throw new Error("PolarisLibraryDB unavailable");
    }
    await _0x516b90.open();
    var _0x2f5672 = await _0x516b90.all("displayAliases");
    if (!Array.isArray(_0x2f5672)) {
      throw new Error("canonical alias enumeration failed");
    }
    (_0x2f5672 || []).forEach(_0x181ab1);
    var _0x43e5be = _0x25fbd7();
    var _0x245ef8 = [];
    Object.keys(_0x43e5be).forEach(function (_0x5ea89f) {
      if (_0x37e83a[_0x5ea89f] || typeof _0x43e5be[_0x5ea89f] !== "string" || !_0x43e5be[_0x5ea89f].trim()) {
        return;
      }
      var _0x4a3582 = _0x424d7b(_0x5ea89f);
      if (!_0x4a3582) {
        return;
      }
      var _0x45f677 = _0x4a3582.sourceKey.indexOf("local") === 0 ? "local" : _0x13ce71(_0x4a3582.sourceKey.split(":")[0]);
      var _0x15437b = _0xb74bad({
        aliasKey: _0x5ea89f,
        sourceKey: _0x4a3582.sourceKey,
        cloudType: _0x45f677,
        path: _0x4a3582.path,
        alias: _0x43e5be[_0x5ea89f],
        updatedAt: Date.now()
      });
      if (!_0x15437b) {
        return;
      }
      _0x15437b.migratedFrom = _0x17553d;
      _0x245ef8.push(_0x15437b);
    });
    if (_0x245ef8.length) {
      if (typeof _0x516b90.mutateManyMulti !== "function") {
        throw new Error("atomic alias migration unavailable");
      }
      await _0x516b90.mutateManyMulti({
        puts: {
          displayAliases: _0x245ef8
        }
      });
      _0x245ef8.forEach(_0x181ab1);
    }
    _0x1753c4 = true;
    return {
      aliases: Object.keys(_0x37e83a).length,
      migrated: _0x245ef8.length
    };
  }
  function _0x204b0e() {
    if (_0x1753c4) {
      return Promise.resolve({
        aliases: Object.keys(_0x37e83a).length,
        migrated: 0
      });
    }
    if (!_0x9c827a) {
      _0x9c827a = _0x1ae145().catch(function (_0xbfaa56) {
        _0x9c827a = null;
        throw _0xbfaa56;
      });
    }
    return _0x9c827a;
  }
  function _0x433a28(_0x364dda, _0x129039, _0x3e9fdf) {
    var _0x1d44a9 = _0x25fbd7();
    var _0x478f4a = "v2::" + _0x13ce71(_0x3e9fdf).trim() + "::" + _0x13ce71(_0x364dda);
    var _0x48991e = _0x3f1aa9(_0x364dda, _0x3e9fdf, _0x129039);
    if (_0x48991e && Object.prototype.hasOwnProperty.call(_0x1d44a9, _0x48991e)) {
      return _0x13ce71(_0x1d44a9[_0x48991e]).trim();
    }
    if (Object.prototype.hasOwnProperty.call(_0x1d44a9, _0x478f4a)) {
      return _0x13ce71(_0x1d44a9[_0x478f4a]).trim();
    }
    if (_0x129039 === "local" && Object.prototype.hasOwnProperty.call(_0x1d44a9, _0x364dda)) {
      return _0x13ce71(_0x1d44a9[_0x364dda]).trim();
    }
    return "";
  }
  function _0xdbd857(_0x28f2ac, _0x57c218, _0x63fa23) {
    var _0x5c3e4a = _0x3f1aa9(_0x28f2ac, _0x63fa23, _0x57c218);
    if (_0x5c3e4a && _0x37e83a[_0x5c3e4a] && _0x37e83a[_0x5c3e4a].alias) {
      return _0x13ce71(_0x37e83a[_0x5c3e4a].alias).trim();
    }
    return _0x433a28(_0x28f2ac, _0x57c218, _0x63fa23);
  }
  async function _0x5584ce(_0x2b3464, _0x2cb256, _0x3ea3b0) {
    await _0x204b0e();
    return _0xdbd857(_0x2b3464, _0x2cb256, _0x3ea3b0);
  }
  function _0x452e51(_0x1d1206, _0x10934e) {
    var _0x3f3abd = Array.isArray(_0x1d1206) ? _0x1d1206 : [];
    var _0x23b4bd = Array.isArray(_0x10934e) ? _0x10934e : [];
    _0x3f3abd.forEach(function (_0x55033a) {
      _0x181ab1(_0x55033a);
    });
    _0x23b4bd.forEach(function (_0x9a8d76) {
      delete _0x37e83a[_0x9a8d76];
    });
    var _0x2abaa2 = _0x25fbd7();
    _0x3f3abd.forEach(function (_0x545a94) {
      if (_0x545a94 && _0x545a94.aliasKey && _0x545a94.alias) {
        _0x2abaa2[_0x545a94.aliasKey] = _0x545a94.alias;
      }
    });
    _0x23b4bd.forEach(function (_0xd9cfea) {
      delete _0x2abaa2[_0xd9cfea];
    });
    return _0x1c45fe(_0x2abaa2);
  }
  async function _0x41e833(_0x47e68e) {
    await _0x204b0e();
    var _0xe56e01 = Array.isArray(_0x47e68e) ? _0x47e68e : [];
    var _0x590ff8 = _0xe56e01.map(_0xb74bad);
    if (_0x590ff8.some(function (_0x16af01) {
      return !_0x16af01;
    })) {
      throw new Error("invalid alias batch entry");
    }
    var _0x1066aa = Object.create(null);
    _0x590ff8.forEach(function (_0x5c7edf) {
      if (_0x1066aa[_0x5c7edf.aliasKey]) {
        throw new Error("duplicate alias target");
      }
      _0x1066aa[_0x5c7edf.aliasKey] = true;
    });
    if (!_0x590ff8.length) {
      return 0;
    }
    var _0x4b18d4 = _0x167ae4();
    if (!_0x4b18d4 || typeof _0x4b18d4.mutateManyMulti !== "function") {
      throw new Error("alias database unavailable");
    }
    await _0x4b18d4.mutateManyMulti({
      puts: {
        displayAliases: _0x590ff8
      }
    });
    _0x452e51(_0x590ff8, []);
    return _0x590ff8.length;
  }
  async function _0x126931(_0x29ce65) {
    await _0x204b0e();
    var _0x134f29 = [];
    (Array.isArray(_0x29ce65) ? _0x29ce65 : []).forEach(function (_0x27f005) {
      var _0x5ac6e3 = _0x27f005 && typeof _0x27f005 === "object" ? _0x27f005 : {
        path: _0x27f005
      };
      var _0x182425 = _0x13ce71(_0x5ac6e3.aliasKey).trim() || _0x3f1aa9(_0x5ac6e3.path, _0x5ac6e3.sourceKey, _0x5ac6e3.cloudType);
      if (!_0x182425) {
        throw new Error("invalid alias removal entry");
      }
      if (_0x134f29.indexOf(_0x182425) >= 0) {
        throw new Error("duplicate alias target");
      }
      _0x134f29.push(_0x182425);
    });
    if (!_0x134f29.length) {
      return 0;
    }
    var _0x87374 = _0x167ae4();
    if (!_0x87374 || typeof _0x87374.mutateManyMulti !== "function") {
      throw new Error("alias database unavailable");
    }
    await _0x87374.mutateManyMulti({
      deletes: {
        displayAliases: _0x134f29
      }
    });
    _0x452e51([], _0x134f29);
    return _0x134f29.length;
  }
  function _0x3eb693(_0x353da8) {
    var _0x186652 = Object.create(null);
    (Array.isArray(_0x353da8) ? _0x353da8 : []).forEach(function (_0x40dee8) {
      if (!_0x40dee8) {
        return;
      }
      var _0x3876b2 = _0x3f1aa9(_0x40dee8.path, _0x40dee8.sourceKey || _0x40dee8.sourceId, _0x40dee8.cloudType);
      if (_0x3876b2 && _0x37e83a[_0x3876b2]) {
        _0x186652[_0x40dee8.fileKey || _0x3876b2] = _0x37e83a[_0x3876b2];
      }
    });
    return _0x186652;
  }
  _0x332db0.PolarisAliasStore = {
    _loaded: true,
    ready: _0x204b0e,
    isReady: function () {
      return _0x1753c4;
    },
    keyFor: _0x3f1aa9,
    getSync: _0xdbd857,
    get: _0x5584ce,
    normalizeRow: _0xb74bad,
    rowsForFiles: _0x3eb693,
    acceptCommitted: _0x452e51,
    upsertMany: _0x41e833,
    removeMany: _0x126931
  };
  _0x204b0e().catch(function (_0x3c10a5) {
    try {
      console.warn("[PolarisAliasStore] 延迟初始化:", _0x3c10a5 && _0x3c10a5.message);
    } catch (_0x1eba6d) {}
  });
})(typeof window !== "undefined" ? window : null);