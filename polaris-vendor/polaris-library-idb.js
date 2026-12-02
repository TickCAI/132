/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-library-idb.js
 * 中文文案: [PolarisLibraryDB] storage.persist → granted(存储桶已升级为持久, 免疫磁盘, [PolarisLibraryDB] storage.persist → denied(存储桶仍为 best-effor, [PolarisLibraryDB] ⚠ 检测到 IndexedDB 疑似被系统驱逐/清除(上次记录, 行, 现为 0 行, 上次时间
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x1b3adb) {
  'use strict';

  if (typeof _0x1b3adb === "undefined") {
    return;
  }
  if (_0x1b3adb.PolarisLibraryDB && _0x1b3adb.PolarisLibraryDB._loaded) {
    return;
  }
  var _0x3cc203 = "polaris-library";
  var _0x2d6290 = 5;
  var _0x174643 = {
    sources: {
      keyPath: "sourceId",
      indexes: [["type", "type", {}], ["updatedAt", "updatedAt", {}]]
    },
    mediaRoots: {
      keyPath: "rootId",
      indexes: [["sourceId", "sourceId", {}], ["enabled", "enabled", {}]]
    },
    directories: {
      keyPath: "dirKey",
      indexes: [["sourceId", "sourceId", {}], ["rootId", "rootId", {}], ["status", "status", {}], ["rootStatus", ["rootId", "status"], {}], ["sourceStatus", ["sourceId", "status"], {}], ["score", "score", {}], ["updatedAt", "updatedAt", {}]]
    },
    mediaFiles: {
      keyPath: "fileKey",
      indexes: [["sourceId", "sourceId", {}], ["rootId", "rootId", {}], ["contentId", "contentId", {}], ["updatedAt", "updatedAt", {}], ["cloudUpdatedFile", ["cloudType", "updatedAt", "fileKey"], {}], ["parentPath", "parentPath", {}], ["path", "path", {}], ["sourceParentFile", ["sourceId", "parentPath", "fileKey"], {}], ["rootParentFile", ["rootId", "parentPath", "fileKey"], {}], ["sourcePath", ["sourceId", "path"], {}]]
    },
    contents: {
      keyPath: "contentId",
      indexes: [["mediaType", "mediaType", {}], ["updatedAt", "updatedAt", {}]]
    },
    fileMatches: {
      keyPath: "fileKey",
      indexes: [["contentId", "contentId", {}], ["status", "status", {}], ["updatedAt", "updatedAt", {}]]
    },
    artworks: {
      keyPath: "artworkKey",
      indexes: [["contentId", "contentId", {}], ["status", "status", {}], ["updatedAt", "updatedAt", {}]]
    },
    classifications: {
      keyPath: "contentId",
      indexes: [["mediaType", "mediaType", {}], ["baseType", "baseType", {}], ["updatedAt", "updatedAt", {}]]
    },
    scanJobs: {
      keyPath: "jobId",
      indexes: [["status", "status", {}], ["updatedAt", "updatedAt", {}]]
    },
    identifyJobs: {
      keyPath: "jobId",
      indexes: [["status", "status", {}], ["updatedAt", "updatedAt", {}]]
    },
    userOverrides: {
      keyPath: "overrideKey",
      indexes: [["contentId", "contentId", {}], ["updatedAt", "updatedAt", {}]]
    },
    displayAliases: {
      keyPath: "aliasKey",
      indexes: [["fileKey", "fileKey", {}], ["sourceId", "sourceId", {}], ["parentPath", "parentPath", {}], ["updatedAt", "updatedAt", {}]]
    },
    editBatches: {
      keyPath: "batchId",
      indexes: [["status", "status", {}], ["updatedAt", "updatedAt", {}]]
    }
  };
  var _0x3c1d71 = null;
  var _0x3a30f1 = false;
  function _0x9d1fbc() {
    if (_0x3a30f1) {
      return;
    }
    _0x3a30f1 = true;
    try {
      if (typeof navigator !== "undefined" && navigator.storage && typeof navigator.storage.persist === "function") {
        navigator.storage.persist().then(function (_0x2f81fc) {
          if (_0x2f81fc === true) {
            console.log("[PolarisLibraryDB] storage.persist → granted(存储桶已升级为持久, 免疫磁盘压力驱逐)");
          } else {
            console.warn("[PolarisLibraryDB] storage.persist → denied(存储桶仍为 best-effort, 磁盘压力下可能被驱逐)");
          }
        }).catch(function () {});
      }
    } catch (_0x17271b) {}
  }
  var _0x44a7ad = "polaris_idb_heartbeat_v1";
  function _0x4edcf5(_0x3cf211) {
    try {
      if (!_0x3cf211 || !_0x3cf211.objectStoreNames || !_0x3cf211.objectStoreNames.contains("mediaFiles")) {
        return;
      }
      var _0x452e73 = _0x3cf211.transaction("mediaFiles", "readonly").objectStore("mediaFiles").count();
      _0x452e73.onsuccess = function () {
        try {
          var _0x9ecc1a = Number(_0x452e73.result || 0);
          var _0x649b89 = null;
          try {
            _0x649b89 = JSON.parse(localStorage.getItem(_0x44a7ad) || "null");
          } catch (_0x37c5a2) {
            _0x649b89 = null;
          }
          if (_0x649b89 && Number(_0x649b89.rows || 0) > 0 && _0x9ecc1a === 0) {
            console.error("[PolarisLibraryDB] ⚠ 检测到 IndexedDB 疑似被系统驱逐/清除(上次记录 " + _0x649b89.rows + " 行, 现为 0 行, 上次时间 " + new Date(Number(_0x649b89.ts || 0)).toISOString() + ")");
            try {
              if (typeof _0x1b3adb._showToast === "function") {
                _0x1b3adb._showToast("检测到刮削库数据丢失(疑似系统清理/磁盘压力驱逐), 需要重新刮削", "⚠️");
              }
            } catch (_0x25b55e) {}
          }
          try {
            localStorage.setItem(_0x44a7ad, JSON.stringify({
              ts: Date.now(),
              rows: _0x9ecc1a
            }));
          } catch (_0x4d3ead) {}
        } catch (_0x396ed4) {}
      };
      _0x452e73.onerror = function () {};
    } catch (_0x202274) {}
  }
  function _0x6dd4cb() {
    if (_0x3c1d71) {
      return _0x3c1d71;
    }
    _0x9d1fbc();
    if (!_0x1b3adb.indexedDB) {
      _0x3c1d71 = Promise.reject(new Error("IndexedDB unavailable"));
      return _0x3c1d71;
    }
    _0x3c1d71 = new Promise(function (_0x115dd7, _0x1dc6b6) {
      var _0xa1107 = indexedDB.open(_0x3cc203, _0x2d6290);
      _0xa1107.onupgradeneeded = function () {
        var _0x28fbca = _0xa1107.result;
        Object.keys(_0x174643).forEach(function (_0x203635) {
          var _0x2e9e29 = _0x174643[_0x203635];
          var _0x55b4a4 = _0x28fbca.objectStoreNames.contains(_0x203635) ? _0xa1107.transaction.objectStore(_0x203635) : _0x28fbca.createObjectStore(_0x203635, {
            keyPath: _0x2e9e29.keyPath
          });
          (_0x2e9e29.indexes || []).forEach(function (_0x16e09f) {
            if (!_0x55b4a4.indexNames.contains(_0x16e09f[0])) {
              _0x55b4a4.createIndex(_0x16e09f[0], _0x16e09f[1], _0x16e09f[2] || {});
            }
          });
        });
      };
      _0xa1107.onsuccess = function () {
        var _0x1b4b8b = _0xa1107.result;
        _0x1b4b8b.onversionchange = function () {
          try {
            _0x1b4b8b.close();
          } catch (_0x4688d0) {}
          _0x3c1d71 = null;
        };
        try {
          if (typeof setTimeout === "function") {
            setTimeout(function () {
              _0x4edcf5(_0x1b4b8b);
            }, 0);
          }
        } catch (_0xc444c) {}
        _0x115dd7(_0x1b4b8b);
      };
      _0xa1107.onerror = function () {
        _0x1dc6b6(_0xa1107.error || new Error("open failed"));
      };
      _0xa1107.onblocked = function () {
        console.warn("[PolarisLibraryDB] open blocked");
      };
    });
    return _0x3c1d71;
  }
  function _0x3ed01d(_0x251892, _0x45902f) {
    return _0x6dd4cb().then(function (_0x242fa3) {
      if (!_0x242fa3.objectStoreNames.contains(_0x251892)) {
        throw new Error("missing store: " + _0x251892);
      }
      return _0x242fa3.transaction(_0x251892, _0x45902f || "readonly").objectStore(_0x251892);
    });
  }
  function _0x44b817(_0x1406ec) {
    return new Promise(function (_0x3a1172, _0xc7ca4f) {
      _0x1406ec.onsuccess = function () {
        _0x3a1172(_0x1406ec.result);
      };
      _0x1406ec.onerror = function () {
        _0xc7ca4f(_0x1406ec.error || new Error("request failed"));
      };
    });
  }
  function _0x2bede7(_0x3ad848) {
    if (_0x3ad848 && typeof _0x3ad848 === "object" && typeof _0x3ad848.updatedAt !== "number") {
      _0x3ad848.updatedAt = Date.now();
    }
    return _0x3ad848;
  }
  function _0x37d176(_0x503377, _0x179b17) {
    if (_0x179b17 == null) {
      return Promise.resolve(null);
    }
    return _0x3ed01d(_0x503377, "readonly").then(function (_0x646ec6) {
      return _0x44b817(_0x646ec6.get(_0x179b17));
    });
  }
  function _0xbefc0c(_0x3d0800, _0x550fbd) {
    if (!_0x550fbd || typeof _0x550fbd !== "object") {
      return Promise.reject(new Error("put value must be object"));
    }
    return _0x3ed01d(_0x3d0800, "readwrite").then(function (_0x57adcc) {
      return _0x44b817(_0x57adcc.put(_0x2bede7(_0x550fbd)));
    });
  }
  function _0x3a5429(_0x2c6874, _0x4d4b91) {
    var _0x501dfa = Array.isArray(_0x4d4b91) ? _0x4d4b91.slice() : [];
    if (!_0x501dfa.length) {
      return Promise.resolve([]);
    }
    return _0x6dd4cb().then(function (_0x53706c) {
      if (!_0x53706c.objectStoreNames.contains(_0x2c6874)) {
        throw new Error("missing store: " + _0x2c6874);
      }
      return new Promise(function (_0xed7337, _0x302a5e) {
        var _0xc7311 = new Array(_0x501dfa.length);
        var _0x38f526 = _0x53706c.transaction(_0x2c6874, "readonly");
        var _0x3a7bae = _0x38f526.objectStore(_0x2c6874);
        _0x38f526.oncomplete = function () {
          _0xed7337(_0xc7311);
        };
        _0x38f526.onerror = function () {
          _0x302a5e(_0x38f526.error || new Error("getMany failed"));
        };
        _0x38f526.onabort = function () {
          _0x302a5e(_0x38f526.error || new Error("getMany aborted"));
        };
        _0x501dfa.forEach(function (_0x35ba9c, _0x54a7e2) {
          if (_0x35ba9c == null) {
            return;
          }
          var _0x2a0392 = _0x3a7bae.get(_0x35ba9c);
          _0x2a0392.onsuccess = function () {
            _0xc7311[_0x54a7e2] = _0x2a0392.result;
          };
        });
      });
    });
  }
  function _0x383509(_0x1f1593, _0xbc4992) {
    if (_0xbc4992 == null) {
      return Promise.resolve();
    }
    return _0x3ed01d(_0x1f1593, "readwrite").then(function (_0x497b0c) {
      return _0x44b817(_0x497b0c.delete(_0xbc4992));
    });
  }
  function _0xf6f407(_0x1f564d) {
    return _0x6dd4cb().then(function (_0x5cf874) {
      var _0x259f48 = Object.keys(_0x1f564d || {}).filter(function (_0x5edd53) {
        return _0x5cf874.objectStoreNames.contains(_0x5edd53) && Array.isArray(_0x1f564d[_0x5edd53]) && _0x1f564d[_0x5edd53].length > 0;
      });
      if (!_0x259f48.length) {
        return 0;
      }
      return new Promise(function (_0xb9ab2b, _0x18f120) {
        var _0x37d39f = _0x5cf874.transaction(_0x259f48, "readwrite");
        var _0x3b0fc7 = 0;
        _0x37d39f.oncomplete = function () {
          _0xb9ab2b(_0x3b0fc7);
        };
        _0x37d39f.onerror = function () {
          _0x18f120(_0x37d39f.error || new Error("putManyMulti failed"));
        };
        _0x37d39f.onabort = function () {
          _0x18f120(_0x37d39f.error || new Error("putManyMulti aborted"));
        };
        _0x259f48.forEach(function (_0x358b5c) {
          var _0x29e3e9 = _0x37d39f.objectStore(_0x358b5c);
          _0x1f564d[_0x358b5c].forEach(function (_0x22b3a0) {
            if (_0x22b3a0 && typeof _0x22b3a0 === "object") {
              _0x29e3e9.put(_0x2bede7(_0x22b3a0));
              _0x3b0fc7++;
            }
          });
        });
      });
    });
  }
  function _0x5b3106(_0x51224f, _0x42dd89) {
    var _0x378206 = _0x51224f !== undefined;
    if (_0x42dd89.exists === false) {
      return !_0x378206;
    }
    if (_0x42dd89.exists === true && !_0x378206) {
      return false;
    }
    var _0x4863ca = _0x42dd89.fieldPresence && typeof _0x42dd89.fieldPresence === "object" ? _0x42dd89.fieldPresence : {};
    var _0x101217 = Object.keys(_0x4863ca);
    if (!_0x378206 && _0x101217.length) {
      return false;
    }
    for (var _0xd2582b = 0; _0xd2582b < _0x101217.length; _0xd2582b++) {
      var _0x11823c = _0x101217[_0xd2582b];
      var _0x8fd6d3 = Object.prototype.hasOwnProperty.call(_0x51224f || {}, _0x11823c);
      if (_0x8fd6d3 !== !!_0x4863ca[_0x11823c]) {
        return false;
      }
    }
    var _0x4dfe3f = _0x42dd89.fields && typeof _0x42dd89.fields === "object" ? _0x42dd89.fields : {};
    var _0x278644 = Object.keys(_0x4dfe3f);
    if (!_0x378206 && _0x278644.length) {
      return false;
    }
    for (var _0x3f5af5 = 0; _0x3f5af5 < _0x278644.length; _0x3f5af5++) {
      var _0x1973d2 = _0x278644[_0x3f5af5];
      if (!Object.prototype.hasOwnProperty.call(_0x51224f || {}, _0x1973d2) || _0x51224f[_0x1973d2] !== _0x4dfe3f[_0x1973d2]) {
        return false;
      }
    }
    return true;
  }
  function _0x210da4(_0x31c4d5) {
    var _0x50a893 = _0x31c4d5 || {};
    var _0x4093b8 = _0x50a893.puts || {};
    var _0x16d52a = _0x50a893.deletes || {};
    var _0x55cae9 = Array.isArray(_0x50a893.guards) ? _0x50a893.guards.filter(Boolean) : [];
    return _0x6dd4cb().then(function (_0x299fdb) {
      var _0x11568e = Object.create(null);
      Object.keys(_0x4093b8).forEach(function (_0x2d53a2) {
        if (Array.isArray(_0x4093b8[_0x2d53a2]) && _0x4093b8[_0x2d53a2].length) {
          _0x11568e[_0x2d53a2] = true;
        }
      });
      Object.keys(_0x16d52a).forEach(function (_0x27795e) {
        if (Array.isArray(_0x16d52a[_0x27795e]) && _0x16d52a[_0x27795e].length) {
          _0x11568e[_0x27795e] = true;
        }
      });
      _0x55cae9.forEach(function (_0x3d0f28) {
        if (_0x3d0f28 && typeof _0x3d0f28.store === "string" && _0x3d0f28.store) {
          _0x11568e[_0x3d0f28.store] = true;
        }
      });
      var _0x3b27f4 = Object.keys(_0x11568e);
      var _0x1ac301 = _0x3b27f4.filter(function (_0x27e249) {
        return !_0x299fdb.objectStoreNames.contains(_0x27e249);
      });
      if (_0x1ac301.length) {
        throw new Error("mutateManyMulti missing store(s): " + _0x1ac301.join(","));
      }
      var _0x417893 = _0x3b27f4;
      if (!_0x417893.length) {
        return {
          puts: 0,
          deletes: 0,
          total: 0
        };
      }
      return new Promise(function (_0x4b680b, _0x29c67f) {
        var _0x371e42 = _0x299fdb.transaction(_0x417893, "readwrite");
        var _0xbaac6c = 0;
        var _0x1b8360 = 0;
        var _0x1dd01d = null;
        var _0x565959 = false;
        _0x371e42.oncomplete = function () {
          _0x4b680b({
            puts: _0xbaac6c,
            deletes: _0x1b8360,
            total: _0xbaac6c + _0x1b8360
          });
        };
        _0x371e42.onerror = function () {
          _0x29c67f(_0x1dd01d || _0x371e42.error || new Error("mutateManyMulti failed"));
        };
        _0x371e42.onabort = function () {
          _0x29c67f(_0x1dd01d || _0x371e42.error || new Error("mutateManyMulti aborted"));
        };
        function _0x89f9c6() {
          if (_0x565959) {
            return;
          }
          _0x565959 = true;
          _0x417893.forEach(function (_0x293bb9) {
            var _0x2ed47a = _0x371e42.objectStore(_0x293bb9);
            (_0x16d52a[_0x293bb9] || []).forEach(function (_0x1e39e6) {
              if (_0x1e39e6 != null) {
                _0x2ed47a.delete(_0x1e39e6);
                _0x1b8360++;
              }
            });
            (_0x4093b8[_0x293bb9] || []).forEach(function (_0x21fc1b) {
              if (_0x21fc1b && typeof _0x21fc1b === "object") {
                _0x2ed47a.put(_0x2bede7(_0x21fc1b));
                _0xbaac6c++;
              }
            });
          });
        }
        if (!_0x55cae9.length) {
          _0x89f9c6();
          return;
        }
        var _0x2b5a28 = _0x55cae9.length;
        _0x55cae9.forEach(function (_0x48f11a) {
          if (!_0x48f11a || typeof _0x48f11a.store !== "string" || !_0x48f11a.store || _0x48f11a.key == null) {
            _0x1dd01d = new Error("mutation_guard_invalid");
            try {
              _0x371e42.abort();
            } catch (_0x1b738a) {}
            return;
          }
          var _0x9d5b51 = _0x371e42.objectStore(_0x48f11a.store).get(_0x48f11a.key);
          _0x9d5b51.onsuccess = function () {
            if (_0x1dd01d) {
              return;
            }
            if (!_0x5b3106(_0x9d5b51.result, _0x48f11a)) {
              _0x1dd01d = new Error("mutation_guard_failed:" + _0x48f11a.store + ":" + String(_0x48f11a.key));
              try {
                _0x371e42.abort();
              } catch (_0x5a134c) {}
              return;
            }
            _0x2b5a28--;
            if (_0x2b5a28 === 0) {
              _0x89f9c6();
            }
          };
        });
      });
    });
  }
  function _0x505d2c(_0x3bbb4a, _0x71e682) {
    return _0x3ed01d(_0x3bbb4a, "readonly").then(function (_0x3d54bf) {
      return new Promise(function (_0x33e40e, _0x440836) {
        var _0x5b43b8 = [];
        var _0x4e616a = _0x3d54bf.openCursor();
        _0x4e616a.onsuccess = function () {
          var _0x2ca96d = _0x4e616a.result;
          if (!_0x2ca96d || _0x71e682 && _0x5b43b8.length >= _0x71e682) {
            _0x33e40e(_0x5b43b8);
            return;
          }
          _0x5b43b8.push(_0x2ca96d.value);
          _0x2ca96d.continue();
        };
        _0x4e616a.onerror = function () {
          _0x440836(_0x4e616a.error || new Error("cursor failed"));
        };
      });
    });
  }
  function _0xfe071c(_0x1f3470, _0xad7dfc, _0x902271, _0x4574cc) {
    return _0x3ed01d(_0x1f3470, "readonly").then(function (_0x3433c2) {
      return new Promise(function (_0x197d0d, _0x577fc3) {
        var _0x5f4006 = [];
        var _0x43e51b = _0x3433c2.index(_0xad7dfc);
        var _0x4cf5fc = _0x43e51b.openCursor(IDBKeyRange.only(_0x902271));
        _0x4cf5fc.onsuccess = function () {
          var _0x44e234 = _0x4cf5fc.result;
          if (!_0x44e234 || _0x4574cc && _0x5f4006.length >= _0x4574cc) {
            _0x197d0d(_0x5f4006);
            return;
          }
          _0x5f4006.push(_0x44e234.value);
          _0x44e234.continue();
        };
        _0x4cf5fc.onerror = function () {
          _0x577fc3(_0x4cf5fc.error || new Error("index cursor failed"));
        };
      });
    });
  }
  function _0x46ccd2(_0x1ce776, _0x1ffdb9, _0x34e65f, _0x1019fa) {
    return _0x3ed01d(_0x1ce776, "readonly").then(function (_0x52df02) {
      return new Promise(function (_0x896d51, _0x1586d5) {
        var _0x54594b = [];
        var _0xf96bd8 = _0x52df02.index(_0x1ffdb9);
        var _0x1fe929 = _0xf96bd8.openCursor(null, _0x1019fa || "next");
        _0x1fe929.onsuccess = function () {
          var _0x1e7eb5 = _0x1fe929.result;
          if (!_0x1e7eb5 || _0x34e65f && _0x54594b.length >= _0x34e65f) {
            _0x896d51(_0x54594b);
            return;
          }
          _0x54594b.push(_0x1e7eb5.value);
          _0x1e7eb5.continue();
        };
        _0x1fe929.onerror = function () {
          _0x1586d5(_0x1fe929.error || new Error("index cursor failed"));
        };
      });
    });
  }
  function _0x108d2c(_0x277915, _0x33e5d6, _0x8cb80) {
    var _0x43c6e4 = _0x8cb80 || {};
    var _0x5e3cb4 = Math.max(1, Math.floor(Number(_0x43c6e4.limit) || 100));
    return _0x3ed01d(_0x277915, "readonly").then(function (_0x450b24) {
      return new Promise(function (_0x4eb7ad, _0x43879f) {
        var _0x56f619 = [];
        var _0x711768 = null;
        var _0x53eb91 = _0x450b24.index(_0x33e5d6);
        var _0x152861 = _0x43c6e4.lower !== undefined && _0x43c6e4.lower !== null;
        var _0x351f29 = _0x43c6e4.upper !== undefined && _0x43c6e4.upper !== null;
        var _0x41d44a = null;
        if (_0x152861 && _0x351f29) {
          _0x41d44a = IDBKeyRange.bound(_0x43c6e4.lower, _0x43c6e4.upper, !!_0x43c6e4.lowerOpen, !!_0x43c6e4.upperOpen);
        } else if (_0x152861) {
          _0x41d44a = IDBKeyRange.lowerBound(_0x43c6e4.lower, !!_0x43c6e4.lowerOpen);
        } else if (_0x351f29) {
          _0x41d44a = IDBKeyRange.upperBound(_0x43c6e4.upper, !!_0x43c6e4.upperOpen);
        }
        var _0x289386 = _0x53eb91.openCursor(_0x41d44a, _0x43c6e4.direction || "next");
        _0x289386.onsuccess = function () {
          var _0x3a0549 = _0x289386.result;
          if (!_0x3a0549) {
            _0x4eb7ad({
              items: _0x56f619,
              nextCursor: null,
              exhausted: true
            });
            return;
          }
          if (_0x56f619.length >= _0x5e3cb4) {
            _0x4eb7ad({
              items: _0x56f619,
              nextCursor: _0x711768,
              exhausted: false
            });
            return;
          }
          _0x56f619.push(_0x3a0549.value);
          _0x711768 = _0x3a0549.key;
          _0x3a0549.continue();
        };
        _0x289386.onerror = function () {
          _0x43879f(_0x289386.error || new Error("paged index cursor failed"));
        };
      });
    });
  }
  _0x1b3adb.PolarisLibraryDB = {
    _loaded: true,
    open: _0x6dd4cb,
    get: _0x37d176,
    getMany: _0x3a5429,
    put: _0xbefc0c,
    putManyMulti: _0xf6f407,
    mutateManyMulti: _0x210da4,
    del: _0x383509,
    all: _0x505d2c,
    byIndex: _0xfe071c,
    allByIndex: _0x46ccd2,
    pageByIndex: _0x108d2c
  };
})(window);