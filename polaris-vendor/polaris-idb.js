/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-idb.js
 * 中文文案: [polaris-idb] cb_polaris 命名空间未就绪 — _polaris-init.js 必须先加载, [polaris-idb] 未知数据库:, [polaris-idb] 当前环境不支持 indexedDB, [polaris-idb] upgrade 异常:, [polaris-idb] open 失败:, [polaris-idb] open 被阻塞(其他标签页持有旧版本):, [polaris-idb] 数据库, 无 store:, [polaris-idb] get: key 不能为空, [polaris-idb] put: value 必须是对象, [polaris-idb] del: key 不能为空, [polaris-idb] getAll cursor 失败
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x3c2947) {
  'use strict';

  if (typeof _0x3c2947 === "undefined") {
    return;
  }
  var _0x4467dc = _0x3c2947.cb_polaris;
  if (!_0x4467dc || typeof _0x4467dc.register !== "function") {
    console.warn("[polaris-idb] cb_polaris 命名空间未就绪 — _polaris-init.js 必须先加载");
    return;
  }
  if (_0x4467dc.idb && _0x4467dc.idb._loaded === true) {
    return;
  }
  var _0xd8f757 = {
    "polaris-scraping": {
      version: 1,
      stores: {
        words: {
          keyPath: "pattern"
        },
        animeMap: {
          keyPath: "anidbId",
          indexes: [["tmdbId", "tmdbId", {}], ["malId", "malId", {}]]
        },
        userCorrections: {
          keyPath: "fileHash",
          indexes: [["ts", "ts", {}]]
        },
        bangumi: {
          keyPath: "k"
        },
        aliases: {
          keyPath: "k"
        }
      }
    },
    "polaris-cache-ext": {
      version: 2,
      stores: {
        nfoParsed: {
          keyPath: "pathHash",
          indexes: [["ts", "ts", {}]]
        },
        wordsSubscribe: {
          keyPath: "url",
          indexes: [["ts", "ts", {}]]
        },
        animeMapSnapshot: {
          keyPath: "source",
          indexes: [["ts", "ts", {}]]
        },
        qualityTagsCache: {
          keyPath: "k",
          indexes: [["ts", "ts", {}]]
        },
        tmdbDetails: {
          keyPath: "k",
          indexes: [["ts", "ts", {}]]
        },
        aiVerdicts: {
          keyPath: "k",
          indexes: [["ts", "ts", {}]]
        }
      }
    },
    "polaris-sync": {
      version: 1,
      stores: {
        outbox: {
          keyPath: "id",
          autoIncrement: true,
          indexes: [["ts", "ts", {}]]
        },
        inbox: {
          keyPath: "remoteId",
          indexes: [["ts", "ts", {}]]
        }
      }
    }
  };
  var _0x7c6c6 = Object.create(null);
  function _0x910179() {
    return typeof indexedDB !== "undefined" && indexedDB !== null;
  }
  function _0x42a79b(_0x43992c) {
    return new Promise(function (_0x1bd54b, _0x46da12) {
      _0x43992c.onsuccess = function () {
        _0x1bd54b(_0x43992c.result);
      };
      _0x43992c.onerror = function () {
        _0x46da12(_0x43992c.error || new Error("IDBRequest error"));
      };
    });
  }
  function _0x326cbd(_0x19a6a1) {
    if (_0x7c6c6[_0x19a6a1]) {
      return Promise.resolve(_0x7c6c6[_0x19a6a1]);
    }
    var _0x5677e0 = _0xd8f757[_0x19a6a1];
    if (!_0x5677e0) {
      return Promise.reject(new Error("[polaris-idb] 未知数据库: " + _0x19a6a1));
    }
    if (!_0x910179()) {
      return Promise.reject(new Error("[polaris-idb] 当前环境不支持 indexedDB"));
    }
    return new Promise(function (_0x339f5a, _0x25c3d3) {
      var _0x429b47;
      try {
        _0x429b47 = indexedDB.open(_0x19a6a1, _0x5677e0.version);
      } catch (_0x193b32) {
        _0x25c3d3(_0x193b32);
        return;
      }
      _0x429b47.onupgradeneeded = function () {
        try {
          var _0x9f4f9c = _0x429b47.result;
          var _0x104424 = _0x5677e0.stores || {};
          for (var _0x1d1243 in _0x104424) {
            if (!Object.prototype.hasOwnProperty.call(_0x104424, _0x1d1243)) {
              continue;
            }
            var _0x415073 = _0x104424[_0x1d1243];
            var _0x1f0575;
            if (_0x9f4f9c.objectStoreNames.contains(_0x1d1243)) {
              _0x1f0575 = _0x429b47.transaction.objectStore(_0x1d1243);
            } else {
              _0x1f0575 = _0x9f4f9c.createObjectStore(_0x1d1243, {
                keyPath: _0x415073.keyPath,
                autoIncrement: !!_0x415073.autoIncrement
              });
            }
            var _0x2cafb3 = _0x415073.indexes || [];
            for (var _0x466805 = 0; _0x466805 < _0x2cafb3.length; _0x466805++) {
              var _0x2e3689 = _0x2cafb3[_0x466805];
              var _0x3c3032 = _0x2e3689[0];
              var _0x2a9844 = _0x2e3689[1];
              var _0x503fd5 = _0x2e3689[2] || {};
              if (!_0x1f0575.indexNames.contains(_0x3c3032)) {
                _0x1f0575.createIndex(_0x3c3032, _0x2a9844, _0x503fd5);
              }
            }
          }
        } catch (_0x3a4514) {
          console.warn("[polaris-idb] upgrade 异常:", _0x19a6a1, _0x3a4514);
        }
      };
      _0x429b47.onsuccess = function () {
        var _0x174685 = _0x429b47.result;
        _0x174685.onclose = function () {
          if (_0x7c6c6[_0x19a6a1] === _0x174685) {
            delete _0x7c6c6[_0x19a6a1];
          }
        };
        _0x174685.onversionchange = function () {
          try {
            _0x174685.close();
          } catch (_0x4bdaa7) {}
          if (_0x7c6c6[_0x19a6a1] === _0x174685) {
            delete _0x7c6c6[_0x19a6a1];
          }
        };
        _0x7c6c6[_0x19a6a1] = _0x174685;
        _0x339f5a(_0x174685);
      };
      _0x429b47.onerror = function () {
        _0x25c3d3(_0x429b47.error || new Error("[polaris-idb] open 失败: " + _0x19a6a1));
      };
      _0x429b47.onblocked = function () {
        console.warn("[polaris-idb] open 被阻塞(其他标签页持有旧版本):", _0x19a6a1);
      };
    });
  }
  function _0x2045c8(_0x5c7f17, _0x182730, _0x1fa0f1) {
    return _0x326cbd(_0x5c7f17).then(function (_0x1194d4) {
      if (!_0x1194d4.objectStoreNames.contains(_0x182730)) {
        throw new Error("[polaris-idb] 数据库 " + _0x5c7f17 + " 无 store: " + _0x182730);
      }
      return _0x1194d4.transaction(_0x182730, _0x1fa0f1).objectStore(_0x182730);
    });
  }
  function _0x22efaf(_0x4addeb, _0x20d15e, _0x42e2c7) {
    if (_0x42e2c7 === undefined || _0x42e2c7 === null) {
      return Promise.reject(new Error("[polaris-idb] get: key 不能为空"));
    }
    return _0x2045c8(_0x4addeb, _0x20d15e, "readonly").then(function (_0x47787c) {
      return _0x42a79b(_0x47787c.get(_0x42e2c7));
    });
  }
  function _0x58d087(_0x28c012, _0x4256f0, _0x5a8d21, _0x27d05e) {
    if (!_0x5a8d21 || typeof _0x5a8d21 !== "object") {
      return Promise.reject(new Error("[polaris-idb] put: value 必须是对象"));
    }
    _0x27d05e = _0x27d05e || {};
    if (typeof _0x5a8d21.ts !== "number") {
      _0x5a8d21.ts = Date.now();
    }
    if (typeof _0x27d05e.ttlMs === "number" && _0x27d05e.ttlMs > 0) {
      _0x5a8d21.expireAt = Date.now() + _0x27d05e.ttlMs;
    }
    return _0x2045c8(_0x28c012, _0x4256f0, "readwrite").then(function (_0x2c56e1) {
      return _0x42a79b(_0x2c56e1.put(_0x5a8d21));
    });
  }
  function _0x5c0e70(_0x548fd2, _0x1f003d, _0x39cb9c) {
    if (_0x39cb9c === undefined || _0x39cb9c === null) {
      return Promise.reject(new Error("[polaris-idb] del: key 不能为空"));
    }
    return _0x2045c8(_0x548fd2, _0x1f003d, "readwrite").then(function (_0x5cba9a) {
      return _0x42a79b(_0x5cba9a.delete(_0x39cb9c));
    });
  }
  function _0x4d1f04(_0x1de660, _0x552cd0, _0x498e96, _0x25d33d, _0x48a9f1) {
    return _0x2045c8(_0x1de660, _0x552cd0, "readwrite").then(function (_0x3780b4) {
      var _0x2cdce6 = _0x498e96 ? _0x3780b4.index(_0x498e96) : _0x3780b4;
      return new Promise(function (_0x231f6c, _0x51600e) {
        var _0xdd5619 = [];
        var _0x1d1f46 = 0;
        var _0x2509eb;
        try {
          _0x2509eb = _0x2cdce6.openCursor(_0x25d33d || null);
        } catch (_0x3d04fd) {
          _0x51600e(_0x3d04fd);
          return;
        }
        _0x2509eb.onsuccess = function () {
          var _0x55de8e = _0x2509eb.result;
          if (!_0x55de8e) {
            _0x231f6c(_0xdd5619);
            return;
          }
          if (_0x48a9f1 && _0x1d1f46 >= _0x48a9f1) {
            _0x231f6c(_0xdd5619);
            return;
          }
          var _0x513b3a = _0x55de8e.value;
          if (_0x513b3a && typeof _0x513b3a.expireAt === "number" && _0x513b3a.expireAt < Date.now()) {
            try {
              _0x55de8e.delete();
            } catch (_0x4e646a) {}
          } else {
            _0xdd5619.push(_0x513b3a);
            _0x1d1f46++;
          }
          _0x55de8e.continue();
        };
        _0x2509eb.onerror = function () {
          _0x51600e(_0x2509eb.error || new Error("[polaris-idb] getAll cursor 失败"));
        };
      });
    });
  }
  _0x4467dc.idb.open = _0x326cbd;
  _0x4467dc.idb.get = _0x22efaf;
  _0x4467dc.idb.put = _0x58d087;
  _0x4467dc.idb.del = _0x5c0e70;
  _0x4467dc.idb.getAll = _0x4d1f04;
  _0x4467dc.idb._schemas = _0xd8f757;
  _0x4467dc.idb._loaded = true;
  _0x4467dc.register("polaris-idb", async function () {
    var _0xed5169 = Object.keys(_0xd8f757);
    for (var _0x88f0fe = 0; _0x88f0fe < _0xed5169.length; _0x88f0fe++) {
      try {
        await _0x326cbd(_0xed5169[_0x88f0fe]);
      } catch (_0x11a05f) {
        console.warn("[polaris-idb] 启动期打开失败:", _0xed5169[_0x88f0fe], _0x11a05f);
      }
    }
  });
})(typeof window !== "undefined" ? window : this);