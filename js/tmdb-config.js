/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/tmdb-config.js
 * 全局导出: TMDB_CONFIG, __polarisTmdbImgProxyReady, __polarisNormalizeTmdbImg, __polarisMigrateTmdbImgFields, __polarisFetch, tmdbFetch, tmdbSmartFetch, tmdbSmartFetchWithTimeout, tmdbImageUrl, getTmdbApiBase, getTmdbImgBase
 * IPC 命令: proxy_set_tmdb_img_base
 * 中文文案: [TMDB Remote] /api/config 不可用，保留默认配置（HTTP, [TMDB Remote] 配置为空或格式错误，保留默认, [TMDB Remote] 所有 endpoint 探测失败，保留默认（直连兜底仍然可用）, [TMDB Remote] 远程配置生效，使用：, [TMDB Remote] 远程配置加载异常，保留默认配置：, [TMDB Remote] 启动器异常：, [TMDB] 代理通道失败，尝试直连:, [TMDB] 直连成功, [TMDB] 直连也失败:, [TMDB Smart] 代理失败，降级直连:, [TMDB Smart] 直连成功, [TMDB Smart] 直连也失败:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  const _0x2e84e8 = {
    proxy: {
      api: "https://tmdb.myvideoplayer.icu/api/3",
      img: "https://img.myvideoplayer.icu/image/t/p"
    },
    direct: {
      api: "https://api.themoviedb.org/3",
      img: "https://image.tmdb.org/t/p"
    },
    timeout: 8000,
    useProxy: true
  };
  window.TMDB_CONFIG = _0x2e84e8;
  function _0x3f13c6() {
    return typeof window !== "undefined" && typeof window.__TAURI__ !== "undefined" && window.__TAURI__ && window.__TAURI__.core && typeof window.__TAURI__.core.invoke === "function";
  }
  window.__polarisTmdbImgProxyReady = async function () {
    try {
      if (!_0x3f13c6()) {
        return null;
      }
      var _0x278395 = window.__TAURI__.core.invoke;
      var _0x548c11 = _0x2e84e8.proxy && _0x2e84e8.proxy.img || "https://img.myvideoplayer.icu/image/t/p";
      try {
        await _0x278395("proxy_set_tmdb_img_base", {
          base: _0x548c11
        });
      } catch (_0x1a1c75) {}
      var _0x37829d = 0;
      for (var _0xae22b2 = 0; _0xae22b2 < 40; _0xae22b2++) {
        var _0x27fe12 = null;
        try {
          _0x27fe12 = await _0x278395("proxy_get_port");
        } catch (_0x37bd01) {
          _0x27fe12 = null;
        }
        _0x37829d = Number(_0x27fe12);
        if (Number.isInteger(_0x37829d) && _0x37829d > 0 && _0x37829d <= 65535) {
          break;
        }
        _0x37829d = 0;
        await new Promise(function (_0x507434) {
          setTimeout(_0x507434, 250);
        });
      }
      if (!_0x37829d) {
        return null;
      }
      var _0x4c4d8a = "http://127.0.0.1:" + _0x37829d + "/tmdbimg";
      _0x2e84e8.proxy.img = _0x4c4d8a;
      return _0x4c4d8a;
    } catch (_0x4b621c) {
      return null;
    }
  }();
  window.__polarisNormalizeTmdbImg = function (_0x43d2d4) {
    try {
      if (_0x43d2d4 == null) {
        return _0x43d2d4;
      }
      var _0x3c8fc4 = String(_0x43d2d4);
      if (!_0x3c8fc4) {
        return _0x43d2d4;
      }
      var _0x1794da = window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.img || "";
      if (_0x1794da.indexOf("http://127.0.0.1:") !== 0 || _0x1794da.indexOf("/tmdbimg") < 0) {
        return _0x43d2d4;
      }
      var _0x3a495e = _0x3c8fc4.match(/^https?:\/\/127\.0\.0\.1:\d+\/tmdbimg\/([^/?#]+)(\/[^?#]+)/i);
      if (_0x3a495e) {
        var _0x387638 = _0x1794da + "/" + _0x3a495e[1] + _0x3a495e[2];
        if (_0x387638 === _0x3c8fc4) {
          return _0x43d2d4;
        } else {
          return _0x387638;
        }
      }
      var _0x50720d = _0x3c8fc4.match(/^https?:\/\/[^/]+\/(?:image\/)?t\/p\/(w\d+|h\d+|original)(\/[^?#]+)/i);
      if (_0x50720d) {
        return _0x1794da + "/" + _0x50720d[1] + _0x50720d[2];
      }
      return _0x43d2d4;
    } catch (_0x54159d) {
      return _0x43d2d4;
    }
  };
  window.__polarisMigrateTmdbImgFields = function (_0x115666) {
    try {
      if (!_0x115666 || typeof _0x115666 !== "object") {
        return _0x115666;
      }
      var _0x3da26e = ["poster", "posterUrl", "posterLarge", "backdrop", "backdropUrl", "logo", "profile", "episodeStill", "seasonPoster", "seriesPoster", "thumb", "thumbUrl", "primaryImageUrl"];
      for (var _0xc0a116 = 0; _0xc0a116 < _0x3da26e.length; _0xc0a116++) {
        var _0x214ae4 = _0x3da26e[_0xc0a116];
        if (typeof _0x115666[_0x214ae4] === "string" && _0x115666[_0x214ae4]) {
          var _0x182171 = window.__polarisNormalizeTmdbImg(_0x115666[_0x214ae4]);
          if (_0x182171 !== _0x115666[_0x214ae4]) {
            _0x115666[_0x214ae4] = _0x182171;
          }
        }
      }
      var _0x297845 = ["castList", "similarList"];
      for (var _0x522e9b = 0; _0x522e9b < _0x297845.length; _0x522e9b++) {
        var _0xed1b74 = _0x115666[_0x297845[_0x522e9b]];
        if (Array.isArray(_0xed1b74)) {
          for (var _0x4567fa = 0; _0x4567fa < _0xed1b74.length; _0x4567fa++) {
            if (_0xed1b74[_0x4567fa] && typeof _0xed1b74[_0x4567fa] === "object") {
              window.__polarisMigrateTmdbImgFields(_0xed1b74[_0x4567fa]);
            }
          }
        }
      }
    } catch (_0x2180f3) {}
    return _0x115666;
  };
  setTimeout(function () {
    try {
      (async function _0x4b4cf6() {
        try {
          var _0x11b5f8 = new AbortController();
          var _0x43abf6 = setTimeout(function () {
            _0x11b5f8.abort();
          }, 2000);
          var _0x61d9dc;
          try {
            if (typeof window.__polarisFetch === "function") {
              try {
                _0x61d9dc = await window.__polarisFetch("https://myvideoplayer.icu/api/config", {
                  signal: _0x11b5f8.signal
                }, 2000);
              } catch (_0x22ae74) {}
            }
            if (!_0x61d9dc) {
              _0x61d9dc = await fetch("https://myvideoplayer.icu/api/config", {
                signal: _0x11b5f8.signal,
                cache: "no-cache"
              });
            }
          } finally {
            clearTimeout(_0x43abf6);
          }
          if (!_0x61d9dc || !_0x61d9dc.ok) {
            console.warn("[TMDB Remote] /api/config 不可用，保留默认配置（HTTP " + (_0x61d9dc && _0x61d9dc.status) + "）");
            return;
          }
          var _0x5c6e0a = await _0x61d9dc.json();
          if (!_0x5c6e0a || !_0x5c6e0a.tmdb || !Array.isArray(_0x5c6e0a.tmdb.endpoints) || _0x5c6e0a.tmdb.endpoints.length === 0) {
            console.warn("[TMDB Remote] 配置为空或格式错误，保留默认");
            return;
          }
          var _0x1d6d2b = _0x5c6e0a.tmdb.endpoints;
          var _0x2a66ff = await new Promise(function (_0x23cbd1) {
            var _0x3d501d = false;
            var _0x771cea = _0x1d6d2b.length;
            _0x1d6d2b.forEach(function (_0x13bae3, _0x166cc5) {
              if (!_0x13bae3 || !_0x13bae3.api) {
                if (--_0x771cea === 0 && !_0x3d501d) {
                  _0x23cbd1(null);
                }
                return;
              }
              var _0xc198ab = new AbortController();
              var _0x5d6a3d = setTimeout(function () {
                _0xc198ab.abort();
              }, 1500);
              (typeof window.__polarisFetch === "function" ? window.__polarisFetch(_0x13bae3.api + "/configuration", {
                signal: _0xc198ab.signal
              }, 1500).then(function (_0x2bcb30) {
                return _0x2bcb30 || fetch(_0x13bae3.api + "/configuration", {
                  method: "GET",
                  signal: _0xc198ab.signal,
                  cache: "no-cache"
                });
              }) : fetch(_0x13bae3.api + "/configuration", {
                method: "GET",
                signal: _0xc198ab.signal,
                cache: "no-cache"
              })).then(function (_0x543fb0) {
                clearTimeout(_0x5d6a3d);
                if (!_0x3d501d && (_0x543fb0.status === 200 || _0x543fb0.status === 401)) {
                  _0x3d501d = true;
                  _0x23cbd1(_0x13bae3);
                }
              }).catch(function () {
                clearTimeout(_0x5d6a3d);
              }).then(function () {
                if (--_0x771cea === 0 && !_0x3d501d) {
                  _0x23cbd1(null);
                }
              });
            });
          });
          if (!_0x2a66ff) {
            console.warn("[TMDB Remote] 所有 endpoint 探测失败，保留默认（直连兜底仍然可用）");
            return;
          }
          if (_0x2a66ff.api && typeof _0x2a66ff.api === "string") {
            _0x2e84e8.proxy.api = _0x2a66ff.api;
          }
          if (_0x2a66ff.img && typeof _0x2a66ff.img === "string") {
            if (_0x3f13c6()) {
              try {
                window.__TAURI__.core.invoke("proxy_set_tmdb_img_base", {
                  base: _0x2a66ff.img
                });
              } catch (_0x594398) {}
            } else {
              _0x2e84e8.proxy.img = _0x2a66ff.img;
            }
          }
          if (_0x5c6e0a.tmdb.direct && typeof _0x5c6e0a.tmdb.direct === "object") {
            if (_0x5c6e0a.tmdb.direct.api && typeof _0x5c6e0a.tmdb.direct.api === "string") {
              _0x2e84e8.direct.api = _0x5c6e0a.tmdb.direct.api;
            }
            if (_0x5c6e0a.tmdb.direct.img && typeof _0x5c6e0a.tmdb.direct.img === "string") {
              _0x2e84e8.direct.img = _0x5c6e0a.tmdb.direct.img;
            }
          }
          console.log("[TMDB Remote] 远程配置生效，使用：" + _0x2a66ff.name + " → " + _0x2a66ff.api);
          try {
            window.dispatchEvent(new CustomEvent("tmdb-config-updated", {
              detail: {
                winner: _0x2a66ff
              }
            }));
          } catch (_0x34c923) {}
        } catch (_0x5ef50f) {
          console.warn("[TMDB Remote] 远程配置加载异常，保留默认配置：", _0x5ef50f && _0x5ef50f.message);
        }
      })();
    } catch (_0x255ab2) {
      console.warn("[TMDB Remote] 启动器异常：", _0x255ab2 && _0x255ab2.message);
    }
  }, 0);
  window.tmdbFetch = async function (_0x38656e, _0x586d2a = {}) {
    const _0x18c19e = _0x2e84e8.proxy.api + _0x38656e;
    const _0x3f9178 = _0x2e84e8.direct.api + _0x38656e;
    if (typeof window.__polarisFetch === "function") {
      try {
        const _0x3eedae = await window.__polarisFetch(_0x18c19e, _0x586d2a, _0x2e84e8 && _0x2e84e8.timeout || 8000);
        if (_0x3eedae) {
          if (_0x3eedae.ok) {
            _0x3071eb();
          }
          return _0x3eedae;
        }
      } catch (_0x1d0473) {}
    }
    const _0x5d155e = new AbortController();
    const _0x2f3de2 = setTimeout(() => _0x5d155e.abort(), _0x2e84e8.timeout);
    try {
      const _0x3570ee = await fetch(_0x18c19e, {
        ..._0x586d2a,
        signal: _0x5d155e.signal
      });
      clearTimeout(_0x2f3de2);
      if (_0x3570ee.ok) {
        _0x3071eb();
        return _0x3570ee;
      }
      throw new Error("Proxy response not ok: " + _0x3570ee.status);
    } catch (_0x262353) {
      clearTimeout(_0x2f3de2);
      console.warn("[TMDB] 代理通道失败，尝试直连:", _0x262353.message);
      try {
        const _0x598df4 = await fetch(_0x3f9178, _0x586d2a.signal ? _0x586d2a : {
          ..._0x586d2a,
          signal: AbortSignal.timeout(_0x2e84e8 && _0x2e84e8.timeout || 8000)
        });
        if (_0x598df4.ok) {
          console.log("[TMDB] 直连成功");
          _0x3071eb();
          return _0x598df4;
        }
        throw new Error("Direct response not ok: " + _0x598df4.status);
      } catch (_0xfab1e1) {
        console.error("[TMDB] 直连也失败:", _0xfab1e1.message);
        throw _0xfab1e1;
      }
    }
  };
  var _0x17a8fd = false;
  function _0x3071eb() {
    if (_0x17a8fd) {
      return;
    }
    _0x17a8fd = true;
    try {
      window.dispatchEvent(new CustomEvent("polaris-tmdb-first-success"));
    } catch (_0x2c6533) {}
  }
  window.tmdbSmartFetch = async function (_0x525cbf, _0xc71899 = {}) {
    var _0x2c5e23 = String(_0x525cbf);
    var _0x5a6a33 = /(?:^|[/.@])(?:tmdb|t|api2)\.myvideoplayer\.icu/.test(_0x2c5e23);
    if (typeof window.__polarisFetch === "function") {
      var _0xa42679 = 0;
      while (true) {
        if (_0xa42679 > 0) {
          await new Promise(function (_0x22a2db) {
            setTimeout(_0x22a2db, _0xa42679 * 1000);
          });
        }
        var _0x683807 = null;
        try {
          _0x683807 = await window.__polarisFetch(_0x2c5e23, _0xc71899, 12000);
        } catch (_0x3922a8) {
          _0x683807 = null;
        }
        if (_0x683807 && _0x683807.ok) {
          _0x3071eb();
          return _0x683807;
        }
        if (_0x683807 && _0x683807.status === 429 && _0xa42679 < 2) {
          _0xa42679++;
          continue;
        }
        if (_0x683807 && !_0x5a6a33) {
          return _0x683807;
        }
        if (_0x683807 && _0x5a6a33) {
          break;
        }
        break;
      }
    }
    if (!_0x5a6a33) {
      return fetch(_0x525cbf, _0xc71899);
    }
    var _0x2ca5e2 = _0x2c5e23.replace(/(?:tmdb|t|api2)\.myvideoplayer\.icu\/api\/3/, "api.themoviedb.org/3").replace(/img\.myvideoplayer\.icu\/image\/t\/p/, "image.tmdb.org/t/p");
    var _0x438cb1 = _0xc71899.signal || null;
    var _0x4f899a = 0;
    while (true) {
      if (_0x4f899a > 0) {
        await new Promise(function (_0xde9f6e) {
          setTimeout(_0xde9f6e, _0x4f899a * 1000);
        });
      }
      try {
        var _0xc3b20 = new AbortController();
        var _0x4b5f34 = setTimeout(function () {
          _0xc3b20.abort();
        }, _0x2e84e8.timeout || 8000);
        if (_0x438cb1 && _0x438cb1.aborted) {
          clearTimeout(_0x4b5f34);
          throw new DOMException("Aborted", "AbortError");
        }
        var _0x3ca1e6 = null;
        if (_0x438cb1) {
          _0x3ca1e6 = function () {
            _0xc3b20.abort();
          };
          _0x438cb1.addEventListener("abort", _0x3ca1e6, {
            once: true
          });
        }
        try {
          var _0x469633 = Object.assign({}, _0xc71899, {
            signal: _0xc3b20.signal
          });
          var _0x34f708 = await fetch(_0x525cbf, _0x469633);
          clearTimeout(_0x4b5f34);
          if (_0x3ca1e6) {
            _0x438cb1.removeEventListener("abort", _0x3ca1e6);
          }
          if (_0x34f708.ok) {
            _0x3071eb();
            return _0x34f708;
          }
          throw new Error("Proxy HTTP " + _0x34f708.status);
        } catch (_0x32009c) {
          clearTimeout(_0x4b5f34);
          if (_0x3ca1e6) {
            _0x438cb1.removeEventListener("abort", _0x3ca1e6);
          }
          if (_0x438cb1 && _0x438cb1.aborted) {
            throw _0x32009c;
          }
          console.warn("[TMDB Smart] 代理失败，降级直连:", _0x32009c.message);
          var _0x3f26ff = Object.assign({}, _0xc71899);
          var _0x2a5961 = new AbortController();
          var _0x2ab0a1 = setTimeout(function () {
            _0x2a5961.abort();
          }, _0x2e84e8.timeout || 8000);
          var _0x3ea350 = null;
          if (_0x438cb1) {
            if (_0x438cb1.aborted) {
              clearTimeout(_0x2ab0a1);
              throw new DOMException("Aborted", "AbortError");
            }
            _0x3ea350 = function () {
              _0x2a5961.abort();
            };
            _0x438cb1.addEventListener("abort", _0x3ea350, {
              once: true
            });
          }
          _0x3f26ff.signal = _0x2a5961.signal;
          try {
            var _0x142a60 = await fetch(_0x2ca5e2, _0x3f26ff);
            if (_0x142a60.ok) {
              console.log("[TMDB Smart] 直连成功");
              _0x3071eb();
              return _0x142a60;
            }
            throw new Error("Direct HTTP " + _0x142a60.status);
          } catch (_0xbd898a) {
            console.error("[TMDB Smart] 直连也失败:", _0xbd898a.message);
            throw _0xbd898a;
          } finally {
            clearTimeout(_0x2ab0a1);
            if (_0x438cb1 && _0x3ea350) {
              _0x438cb1.removeEventListener("abort", _0x3ea350);
            }
          }
        }
        break;
      } catch (_0x3834c3) {
        if (_0x438cb1 && _0x438cb1.aborted) {
          throw _0x3834c3;
        }
        var _0x5544bf = typeof _0x3834c3.message === "string" && _0x3834c3.message.indexOf("429") >= 0;
        if (!_0x5544bf) {
          throw _0x3834c3;
        }
        if (_0x4f899a >= 2) {
          throw _0x3834c3;
        }
        console.warn("[TMDB Smart] 429 限流, " + (_0x4f899a + 1) + "s 后重试 (" + (_0x4f899a + 1) + "/2)…");
        _0x4f899a++;
      }
    }
  };
  window.tmdbSmartFetchWithTimeout = async function (_0x4007c1, _0x48da64, _0x40428b) {
    _0x48da64 = _0x48da64 || {};
    _0x40428b = _0x40428b || 10000;
    var _0x5132e2 = String(_0x4007c1);
    var _0x10cb6d = /(?:^|[/.@])(?:tmdb|t|api2)\.myvideoplayer\.icu/.test(_0x5132e2);
    if (typeof window.__polarisFetch === "function") {
      try {
        var _0x1be24c = await window.__polarisFetch(_0x5132e2, _0x48da64, _0x40428b);
        if (_0x1be24c && _0x1be24c.ok) {
          _0x3071eb();
          return _0x1be24c;
        }
        if (_0x1be24c && !_0x10cb6d) {
          return _0x1be24c;
        }
      } catch (_0x25cda0) {}
    }
    if (!_0x10cb6d) {
      return window.fetchWithTimeout(_0x4007c1, _0x48da64, _0x40428b);
    }
    var _0x59ac7e = _0x5132e2.replace(/(?:tmdb|t|api2)\.myvideoplayer\.icu\/api\/3/, "api.themoviedb.org/3").replace(/img\.myvideoplayer\.icu\/image\/t\/p/, "image.tmdb.org/t/p");
    var _0x3020bb = Math.max(Math.floor(_0x40428b * 0.5), 1500);
    var _0x5cc880 = _0x48da64.signal || null;
    var _0x21d5d3 = new AbortController();
    var _0x5ec876 = setTimeout(function () {
      _0x21d5d3.abort();
    }, _0x3020bb);
    var _0x131c2b = null;
    if (_0x5cc880) {
      if (_0x5cc880.aborted) {
        clearTimeout(_0x5ec876);
        throw new DOMException("Aborted", "AbortError");
      }
      _0x131c2b = function () {
        _0x21d5d3.abort();
      };
      _0x5cc880.addEventListener("abort", _0x131c2b, {
        once: true
      });
    }
    try {
      var _0x445e9a = await fetch(_0x4007c1, Object.assign({}, _0x48da64, {
        signal: _0x21d5d3.signal
      }));
      if (_0x445e9a.ok) {
        _0x3071eb();
        return _0x445e9a;
      }
      throw new Error("Proxy HTTP " + _0x445e9a.status);
    } catch (_0x14fa76) {
      if (_0x5cc880 && _0x5cc880.aborted) {
        throw _0x14fa76;
      }
      console.warn("[TMDB SmartTimeout] 代理失败，降级直连:", _0x14fa76.message);
    } finally {
      clearTimeout(_0x5ec876);
      if (_0x5cc880 && _0x131c2b) {
        _0x5cc880.removeEventListener("abort", _0x131c2b);
      }
    }
    var _0xc573 = Math.max(_0x40428b - _0x3020bb, 2000);
    var _0x4bf4e5 = new AbortController();
    var _0x2e4872 = setTimeout(function () {
      _0x4bf4e5.abort();
    }, _0xc573);
    var _0x2bebec = null;
    if (_0x5cc880) {
      if (_0x5cc880.aborted) {
        clearTimeout(_0x2e4872);
        throw new DOMException("Aborted", "AbortError");
      }
      _0x2bebec = function () {
        _0x4bf4e5.abort();
      };
      _0x5cc880.addEventListener("abort", _0x2bebec, {
        once: true
      });
    }
    try {
      var _0x5f35b3 = await fetch(_0x59ac7e, Object.assign({}, _0x48da64, {
        signal: _0x4bf4e5.signal
      }));
      if (_0x5f35b3.ok) {
        console.log("[TMDB SmartTimeout] 直连成功");
        _0x3071eb();
        return _0x5f35b3;
      }
      throw new Error("Direct HTTP " + _0x5f35b3.status);
    } catch (_0x5d3e32) {
      console.error("[TMDB SmartTimeout] 直连也失败:", _0x5d3e32.message);
      throw _0x5d3e32;
    } finally {
      clearTimeout(_0x2e4872);
      if (_0x5cc880 && _0x2bebec) {
        _0x5cc880.removeEventListener("abort", _0x2bebec);
      }
    }
  };
  window.tmdbImageUrl = function (_0x2b634e, _0xb65e48 = "w500") {
    if (!_0x2b634e) {
      return "";
    }
    if (/^(?:https?:)?\/\/|^data:|^file:|^blob:/i.test(_0x2b634e)) {
      if (window.__polarisNormalizeTmdbImg) {
        return window.__polarisNormalizeTmdbImg(_0x2b634e);
      } else {
        return _0x2b634e;
      }
    }
    return _0x2e84e8.proxy.img + "/" + _0xb65e48 + _0x2b634e;
  };
  window.getTmdbApiBase = function () {
    return _0x2e84e8.proxy.api;
  };
  window.getTmdbImgBase = function () {
    return _0x2e84e8.proxy.img;
  };
  console.log("[TMDB] 代理配置已加载，主通道: tmdb.myvideoplayer.icu");
})();