/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-ai-arbiter.js
 * 中文文案: 字符串\, 或null,\, 或\, :数字或null,\, :数字或null}或null}, 中文名或空串\, 原语言名或空串\, 英文名或空串\
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x1e41ab) {
  'use strict';

  if (typeof _0x1e41ab === "undefined") {
    return;
  }
  var _0x1d0801 = _0x1e41ab.cb_polaris;
  if (!_0x1d0801 || typeof _0x1d0801.register !== "function") {
    console.warn("[polaris-ai-arbiter] cb_polaris namespace not ready");
    return;
  }
  if (_0x1d0801.scoring && _0x1d0801.scoring._aiArbiterLoaded === true) {
    return;
  }
  var _0x3b86ab = "https://myvideoplayer.icu/api/ai/chat";
  var _0x927f81 = "polaris-cache-ext";
  var _0x208cb9 = "aiVerdicts";
  var _0x3f5f88 = {
    rerankCalls: 0,
    suggestCalls: 0,
    batchFlushes: 0,
    cacheHits: 0,
    invalidOutput: 0,
    transportFails: 0,
    adoptedSelect: 0
  };
  function _0x9db68d() {
    var _0x4b6b94 = _0x1e41ab.PLAYER_CONFIG && _0x1e41ab.PLAYER_CONFIG.scraping && _0x1e41ab.PLAYER_CONFIG.scraping.aiArbiter || {};
    return {
      enabled: _0x4b6b94.enabled !== false,
      timeoutMs: typeof _0x4b6b94.timeoutMs === "number" && _0x4b6b94.timeoutMs > 0 ? _0x4b6b94.timeoutMs : 9000,
      jsonMode: _0x4b6b94.jsonMode !== false,
      cacheTtlMs: typeof _0x4b6b94.cacheTtlMs === "number" && _0x4b6b94.cacheTtlMs > 0 ? _0x4b6b94.cacheTtlMs : 2592000000,
      negativeCacheTtlMs: typeof _0x4b6b94.negativeCacheTtlMs === "number" && _0x4b6b94.negativeCacheTtlMs > 0 ? _0x4b6b94.negativeCacheTtlMs : 43200000,
      promptVersion: typeof _0x4b6b94.promptVersion === "number" && _0x4b6b94.promptVersion > 0 ? _0x4b6b94.promptVersion : 2,
      maxBatchFiles: typeof _0x4b6b94.maxBatchFiles === "number" && _0x4b6b94.maxBatchFiles > 0 ? Math.min(30, _0x4b6b94.maxBatchFiles) : 20,
      batchWindowMs: typeof _0x4b6b94.batchWindowMs === "number" && _0x4b6b94.batchWindowMs >= 0 ? _0x4b6b94.batchWindowMs : 300
    };
  }
  function _0x552f31(_0x4c6980) {
    var _0x1aced5 = 2166136261;
    var _0x424a09 = 2166136261;
    for (var _0xff3aea = 0; _0xff3aea < _0x4c6980.length; _0xff3aea++) {
      _0x1aced5 ^= _0x4c6980.charCodeAt(_0xff3aea);
      _0x1aced5 = _0x1aced5 * 16777619 >>> 0;
    }
    for (var _0xc8cc0c = _0x4c6980.length - 1; _0xc8cc0c >= 0; _0xc8cc0c--) {
      _0x424a09 ^= _0x4c6980.charCodeAt(_0xc8cc0c);
      _0x424a09 = _0x424a09 * 16777619 >>> 0;
    }
    return _0x1aced5.toString(36) + "-" + _0x424a09.toString(36);
  }
  async function _0x28c30e(_0x4e1201) {
    try {
      if (!_0x1d0801.idb || typeof _0x1d0801.idb.get !== "function") {
        return undefined;
      }
      var _0x4424da = await _0x1d0801.idb.get(_0x927f81, _0x208cb9, _0x4e1201);
      if (!_0x4424da) {
        return undefined;
      }
      if (typeof _0x4424da.expireAt === "number" && _0x4424da.expireAt < Date.now()) {
        return undefined;
      }
      _0x3f5f88.cacheHits++;
      if (_0x4424da.neg === true) {
        return null;
      } else {
        return _0x4424da.verdict || null;
      }
    } catch (_0x23a43f) {
      return undefined;
    }
  }
  async function _0x9bd0d7(_0x532944, _0x400374, _0x43e1cb, _0x5ed9e1) {
    try {
      if (!_0x1d0801.idb || typeof _0x1d0801.idb.put !== "function") {
        return;
      }
      await _0x1d0801.idb.put(_0x927f81, _0x208cb9, {
        k: _0x532944,
        ts: Date.now(),
        verdict: _0x400374 || null,
        neg: _0x5ed9e1 === true
      }, {
        ttlMs: _0x43e1cb
      });
    } catch (_0x515c7d) {}
  }
  async function _0x4297d1(_0x43def3, _0x3a878e, _0x182139) {
    var _0x16429e = _0x9db68d();
    var _0x17982e = {
      messages: _0x43def3,
      stream: false,
      max_tokens: _0x3a878e,
      temperature: 0
    };
    if (_0x16429e.jsonMode) {
      _0x17982e.response_format = {
        type: "json_object"
      };
    }
    var _0x3556eb = JSON.stringify(_0x17982e);
    var _0x38d5ca = _0x1e41ab.__TAURI__ && _0x1e41ab.__TAURI__.core && typeof _0x1e41ab.__TAURI__.core.invoke === "function" ? _0x1e41ab.__TAURI__.core.invoke : null;
    if (_0x38d5ca) {
      try {
        var _0x4e6a6a = typeof _0x1e41ab.CinemaV10 !== "undefined" && _0x1e41ab.CinemaV10.state ? _0x1e41ab.CinemaV10.state.sessionToken : null;
        var _0x4d566c = "";
        try {
          _0x4d566c = localStorage.getItem("cinema_device_id_hw_v1") || "";
        } catch (_0x2173b3) {}
        var _0x5c1af8 = {};
        if (typeof _0x1e41ab.getAiFortressHeaders === "function") {
          try {
            _0x5c1af8 = (await _0x1e41ab.getAiFortressHeaders(_0x4e6a6a, _0x4d566c)) || {};
          } catch (_0x19c6d2) {
            _0x5c1af8 = {};
          }
        }
        var _0x52fcbe = await Promise.race([_0x38d5ca("ai_chat_non_stream", {
          userToken: _0x4e6a6a || "",
          deviceId: _0x4d566c,
          signature: _0x5c1af8["x-signature"] || "",
          timestamp: _0x5c1af8["x-timestamp"] || "",
          nonce: _0x5c1af8["x-nonce"] || "",
          bodyStr: _0x3556eb
        }), new Promise(function (_0x3dc21e) {
          setTimeout(function () {
            _0x3dc21e({
              __aiArbTimeout: true
            });
          }, _0x182139);
        })]);
        if (_0x52fcbe && _0x52fcbe.__aiArbTimeout) {
          console.warn("[polaris-ai-arbiter] bridge timeout after", _0x182139, "ms");
          _0x3f5f88.transportFails++;
          return {
            ok: false,
            transient: true
          };
        }
        if (!_0x52fcbe || _0x52fcbe.success !== true || !_0x52fcbe.data) {
          console.warn("[polaris-ai-arbiter] bridge error:", _0x52fcbe && (_0x52fcbe.status || _0x52fcbe.error));
          _0x3f5f88.transportFails++;
          return {
            ok: false,
            transient: true
          };
        }
        var _0x302f37 = _0x52fcbe.data && _0x52fcbe.data.choices && _0x52fcbe.data.choices[0] && _0x52fcbe.data.choices[0].message ? _0x52fcbe.data.choices[0].message.content : null;
        if (!_0x302f37) {
          _0x3f5f88.transportFails++;
          return {
            ok: false,
            transient: true
          };
        }
        return {
          ok: true,
          content: _0x302f37
        };
      } catch (_0x13dba2) {
        console.warn("[polaris-ai-arbiter] bridge exception:", _0x13dba2 && _0x13dba2.message || _0x13dba2);
        _0x3f5f88.transportFails++;
        return {
          ok: false,
          transient: true
        };
      }
    }
    try {
      var _0x5f3647 = {
        "Content-Type": "application/json"
      };
      try {
        var _0x4ba342 = typeof _0x1e41ab.CinemaV10 !== "undefined" && _0x1e41ab.CinemaV10.state ? _0x1e41ab.CinemaV10.state.sessionToken : null;
        var _0x4d047a = "";
        try {
          _0x4d047a = localStorage.getItem("cinema_device_id_hw_v1") || "";
        } catch (_0x4b7c22) {}
        _0x5f3647["x-user-token"] = _0x4ba342 || "";
        _0x5f3647["x-device-id"] = _0x4d047a;
        if (typeof _0x1e41ab.getAiFortressHeaders === "function") {
          var _0x1db538 = await _0x1e41ab.getAiFortressHeaders(_0x4ba342, _0x4d047a);
          for (var _0x2f6be6 in _0x1db538) {
            if (Object.prototype.hasOwnProperty.call(_0x1db538, _0x2f6be6)) {
              _0x5f3647[_0x2f6be6] = _0x1db538[_0x2f6be6];
            }
          }
        }
      } catch (_0x532919) {}
      var _0x3504b8 = new AbortController();
      var _0x3abe61 = setTimeout(function () {
        _0x3504b8.abort();
      }, _0x182139);
      var _0x413591;
      try {
        _0x413591 = await fetch(_0x3b86ab, {
          method: "POST",
          headers: _0x5f3647,
          body: _0x3556eb,
          signal: _0x3504b8.signal
        });
      } finally {
        clearTimeout(_0x3abe61);
      }
      if (!_0x413591 || !_0x413591.ok) {
        _0x3f5f88.transportFails++;
        return {
          ok: false,
          transient: true
        };
      }
      var _0x2ef0ca = await _0x413591.json();
      var _0x1b2898 = _0x2ef0ca && _0x2ef0ca.choices && _0x2ef0ca.choices[0] && _0x2ef0ca.choices[0].message ? _0x2ef0ca.choices[0].message.content : null;
      if (!_0x1b2898) {
        _0x3f5f88.transportFails++;
        return {
          ok: false,
          transient: true
        };
      }
      return {
        ok: true,
        content: _0x1b2898
      };
    } catch (_0x3fb171) {
      _0x3f5f88.transportFails++;
      return {
        ok: false,
        transient: true
      };
    }
  }
  function _0x14cdce(_0x4e9d6f) {
    return String(_0x4e9d6f || "").replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
  }
  function _0x1b846f(_0xd6446a) {
    var _0x365507 = Number(_0xd6446a);
    if (!isFinite(_0x365507)) {
      return 0;
    }
    return Math.max(0, Math.min(1, _0x365507));
  }
  function _0x1e2b98(_0x1791b8) {
    var _0x329ef4 = String(_0x1791b8 || "").trim().toLowerCase();
    if (_0x329ef4 === "series" || _0x329ef4 === "show" || _0x329ef4 === "tvshow") {
      _0x329ef4 = "tv";
    }
    if (_0x329ef4 === "film") {
      _0x329ef4 = "movie";
    }
    if (_0x329ef4 === "movie" || _0x329ef4 === "tv") {
      return _0x329ef4;
    } else {
      return null;
    }
  }
  function _0x57bc9e(_0x3fe218) {
    if (!_0x3fe218 || typeof _0x3fe218 !== "object") {
      return null;
    }
    var _0x119a7b = {
      title_zh: String(_0x3fe218.title_zh || "").trim(),
      title_original: String(_0x3fe218.title_original || "").trim(),
      title_en: String(_0x3fe218.title_en || "").trim(),
      year: null,
      type: _0x1e2b98(_0x3fe218.type),
      season: null,
      episode: null
    };
    var _0x5eebba = String(_0x3fe218.year == null ? "" : _0x3fe218.year).trim();
    if (/^\d{4}$/.test(_0x5eebba)) {
      _0x119a7b.year = _0x5eebba;
    }
    var _0x365866 = Number(_0x3fe218.season);
    if (Number.isInteger(_0x365866) && _0x365866 >= 0 && _0x365866 <= 999) {
      _0x119a7b.season = _0x365866;
    }
    var _0x32249c = Number(_0x3fe218.episode);
    if (Number.isInteger(_0x32249c) && _0x32249c >= 0 && _0x32249c <= 99999) {
      _0x119a7b.episode = _0x32249c;
    }
    if (_0x119a7b.title_zh.length < 2 && _0x119a7b.title_original.length < 2 && _0x119a7b.title_en.length < 2) {
      return null;
    }
    return _0x119a7b;
  }
  function _0x542219(_0x4fdb6e, _0x2c996c) {
    var _0x184313;
    try {
      _0x184313 = JSON.parse(_0x14cdce(_0x4fdb6e));
    } catch (_0xf459e1) {
      return null;
    }
    if (!_0x184313 || typeof _0x184313 !== "object") {
      return null;
    }
    var _0x19907f = String(_0x184313.verdict || "").trim().toLowerCase();
    if (_0x19907f !== "select" && _0x19907f !== "reject_all" && _0x19907f !== "suggest") {
      return null;
    }
    var _0x39667d = {
      verdict: _0x19907f,
      selectedId: null,
      selectedType: null,
      confidence: _0x1b846f(_0x184313.confidence),
      reason: String(_0x184313.reason || "").slice(0, 200),
      suggest: null
    };
    if (_0x19907f === "select") {
      var _0x4c5b18 = Number(_0x184313.selected_id);
      if (!Number.isSafeInteger(_0x4c5b18) || _0x4c5b18 <= 0 || !_0x2c996c.has(_0x4c5b18)) {
        return null;
      }
      _0x39667d.selectedId = _0x4c5b18;
      _0x39667d.selectedType = _0x1e2b98(_0x184313.selected_type);
    } else if (_0x19907f === "suggest") {
      _0x39667d.suggest = _0x57bc9e(_0x184313.suggest || _0x184313);
      if (!_0x39667d.suggest) {
        return null;
      }
    }
    return _0x39667d;
  }
  var _0x4d3c12 = "你是影视媒体文件识别专家。只输出一个严格的 json 对象, 不含任何解释、markdown 围栏或多余文本。规则: 1) selected_id 只能取自 candidates 里出现过的 id, 绝不虚构; 2) 用年份、集数(number_of_episodes)、季数(number_of_seasons)、类型(genre_ids, 16=动画)、国家(origin_country)、语言(original_language)、简介(overview)消歧同名多版本 —— 例如解析出的集号大于候选总集数则该候选必错; 3) 文件名存在谐音字/字母替代/拼音时先还原(例: 狂飚→狂飙、liu浪地球→流浪地球); 4) 证据不足必须 verdict:\"reject_all\", 宁缺勿错; 5) candidates 全部不对但你认出了作品时, 用 verdict:\"suggest\" 给出规范标题; 6) confidence 客观标定: ≥0.95 铁证, 0.85~0.94 较确定, <0.85 不确定; 7) reason 为不超过 60 字的中文依据。json 输出格式: {\"verdict\":\"select|reject_all|suggest\",\"selected_id\":数字或null,\"selected_type\":\"movie\"或\"tv\"或null,\"confidence\":0到1的数字,\"reason\":\"字符串\",\"suggest\":{\"title_zh\":\"\",\"title_original\":\"\",\"title_en\":\"\",\"year\":\"YYYY\"或null,\"type\":\"movie\"或\"tv\",\"season\":数字或null,\"episode\":数字或null}或null}";
  var _0xe82334 = "你是影视媒体文件识别专家。只输出一个严格的 json 对象, 不含任何解释、markdown 围栏或多余文本。任务: 对 files 数组里的每个文件名, 结合 folder 目录名与其它文件名的上下文, 还原谐音字/字母替代/拼音(例: 狂飚→狂飙、liu浪地球→流浪地球), 识别其对应的真实影视作品。输出 json: 顶层键 = 原文件名逐字不变; 值 = {\"title_zh\":\"中文名或空串\",\"title_original\":\"原语言名或空串\",\"title_en\":\"英文名或空串\",\"year\":\"YYYY\"或null,\"type\":\"movie\"或\"tv\",\"season\":数字或null,\"episode\":数字或null,\"confidence\":0到1的数字} ; 完全无法识别的文件名, 值必须为 null, 绝不猜测。";
  var _0x463b81 = new Map();
  async function _0x41563d(_0x3b1df3) {
    try {
      if (!_0x3b1df3 || typeof _0x3b1df3 !== "object") {
        return null;
      }
      var _0x4a3899 = _0x9db68d();
      if (!_0x4a3899.enabled) {
        return null;
      }
      var _0xc4f5a9 = Array.isArray(_0x3b1df3.pool) ? _0x3b1df3.pool : [];
      if (!_0xc4f5a9.length) {
        return _0x1654a5(_0x3b1df3);
      }
      var _0x4aba30 = new Set();
      var _0x4850e7 = [];
      _0xc4f5a9.forEach(function (_0x37fc56) {
        var _0x3432ad = Number(_0x37fc56 && _0x37fc56.id);
        if (Number.isSafeInteger(_0x3432ad) && _0x3432ad > 0) {
          _0x4aba30.add(_0x3432ad);
          _0x4850e7.push(String(_0x37fc56.type) + ":" + _0x3432ad);
        }
      });
      _0x4850e7.sort();
      var _0x30dee7 = "rr|" + _0x552f31("v" + _0x4a3899.promptVersion + "|" + (_0x3b1df3.filename || "") + "|" + (_0x3b1df3.folder || "") + "|" + _0x4850e7.join(","));
      var _0x2289fc = await _0x28c30e(_0x30dee7);
      if (_0x2289fc !== undefined) {
        return _0x2289fc;
      }
      if (_0x463b81.has(_0x30dee7)) {
        return _0x463b81.get(_0x30dee7);
      }
      var _0x5e9cd4 = async function () {
        try {
          _0x3f5f88.rerankCalls++;
          var _0x1904d4 = [{
            role: "system",
            content: _0x4d3c12
          }, {
            role: "user",
            content: JSON.stringify({
              file: _0x3b1df3.filename || "",
              folder: _0x3b1df3.folder || "",
              siblings: (_0x3b1df3.siblings || []).slice(0, 8),
              parsed: _0x3b1df3.parsed || {},
              candidates: _0xc4f5a9
            })
          }];
          var _0x26855e = await _0x4297d1(_0x1904d4, 500, _0x4a3899.timeoutMs);
          if (!_0x26855e.ok) {
            return null;
          }
          var _0x3bb53e = _0x542219(_0x26855e.content, _0x4aba30);
          if (!_0x3bb53e) {
            _0x3f5f88.invalidOutput++;
            await _0x9bd0d7(_0x30dee7, null, _0x4a3899.negativeCacheTtlMs, true);
            return null;
          }
          if (_0x3bb53e.verdict === "select") {
            _0x3f5f88.adoptedSelect++;
          }
          await _0x9bd0d7(_0x30dee7, _0x3bb53e, _0x4a3899.cacheTtlMs, false);
          return _0x3bb53e;
        } finally {
          _0x463b81.delete(_0x30dee7);
        }
      }();
      _0x463b81.set(_0x30dee7, _0x5e9cd4);
      return _0x5e9cd4;
    } catch (_0x45dbd7) {
      console.warn("[polaris-ai-arbiter] aiRerankFile error:", _0x45dbd7 && _0x45dbd7.message || _0x45dbd7);
      return null;
    }
  }
  var _0x5c1b70 = new Map();
  function _0xc59dae(_0x22cb50, _0x1c777b, _0x52fbc6) {
    return "sg|" + _0x552f31("v" + _0x22cb50.promptVersion + "|" + (_0x1c777b || "") + "|" + (_0x52fbc6 || ""));
  }
  function _0x13481c(_0x184063) {
    var _0xc9b10b = _0x57bc9e(_0x184063);
    if (!_0xc9b10b) {
      return null;
    }
    return {
      verdict: "suggest",
      selectedId: null,
      selectedType: null,
      confidence: _0x1b846f(_0x184063 && _0x184063.confidence),
      reason: "",
      suggest: _0xc9b10b
    };
  }
  async function _0x11c348(_0x491f1b) {
    var _0x4f350f = _0x5c1b70.get(_0x491f1b);
    if (!_0x4f350f) {
      return;
    }
    _0x5c1b70.delete(_0x491f1b);
    if (_0x4f350f.timer) {
      clearTimeout(_0x4f350f.timer);
      _0x4f350f.timer = null;
    }
    var _0x3e9ebf = _0x9db68d();
    var _0x3d84cd = Array.from(_0x4f350f.items.keys());
    function _0x172e0e(_0x749103) {
      _0x3d84cd.forEach(function (_0x33f9e0) {
        var _0xc7dc7b = _0x749103(_0x33f9e0);
        (_0x4f350f.items.get(_0x33f9e0) || []).forEach(function (_0x468427) {
          _0x468427(_0xc7dc7b);
        });
      });
    }
    try {
      _0x3f5f88.batchFlushes++;
      var _0x16be90 = [{
        role: "system",
        content: _0xe82334
      }, {
        role: "user",
        content: JSON.stringify({
          folder: _0x4f350f.folder || "",
          files: _0x3d84cd
        })
      }];
      var _0x22a291 = Math.min(1600, 160 + _0x3d84cd.length * 90);
      var _0x16c284 = await _0x4297d1(_0x16be90, _0x22a291, _0x3e9ebf.timeoutMs + Math.min(6000, _0x3d84cd.length * 250));
      if (!_0x16c284.ok) {
        _0x172e0e(function () {
          return null;
        });
        return;
      }
      var _0x1846cc;
      try {
        _0x1846cc = JSON.parse(_0x14cdce(_0x16c284.content));
      } catch (_0x172fab) {
        _0x1846cc = null;
      }
      if (!_0x1846cc || typeof _0x1846cc !== "object") {
        _0x3f5f88.invalidOutput++;
        _0x3d84cd.forEach(function (_0x266f97) {
          _0x9bd0d7(_0xc59dae(_0x3e9ebf, _0x266f97, _0x4f350f.folder), null, _0x3e9ebf.negativeCacheTtlMs, true);
        });
        _0x172e0e(function () {
          return null;
        });
        return;
      }
      _0x172e0e(function (_0x25a7b8) {
        var _0x4ab48d = Object.prototype.hasOwnProperty.call(_0x1846cc, _0x25a7b8) ? _0x1846cc[_0x25a7b8] : undefined;
        var _0x4a8cba = _0x4ab48d ? _0x13481c(_0x4ab48d) : null;
        _0x9bd0d7(_0xc59dae(_0x3e9ebf, _0x25a7b8, _0x4f350f.folder), _0x4a8cba, _0x4a8cba ? _0x3e9ebf.cacheTtlMs : _0x3e9ebf.negativeCacheTtlMs, !_0x4a8cba);
        return _0x4a8cba;
      });
    } catch (_0x220c8e) {
      console.warn("[polaris-ai-arbiter] suggest flush error:", _0x220c8e && _0x220c8e.message || _0x220c8e);
      _0x172e0e(function () {
        return null;
      });
    }
  }
  async function _0x1654a5(_0x34fcb0) {
    try {
      if (!_0x34fcb0 || typeof _0x34fcb0 !== "object") {
        return null;
      }
      var _0x308329 = _0x9db68d();
      if (!_0x308329.enabled) {
        return null;
      }
      var _0x5b2804 = String(_0x34fcb0.filename || "");
      if (!_0x5b2804) {
        return null;
      }
      var _0x37d95a = String(_0x34fcb0.folder || "");
      var _0x2c4dcb = _0xc59dae(_0x308329, _0x5b2804, _0x37d95a);
      var _0x27ef64 = await _0x28c30e(_0x2c4dcb);
      if (_0x27ef64 !== undefined) {
        return _0x27ef64;
      }
      _0x3f5f88.suggestCalls++;
      return await new Promise(function (_0x284e6b) {
        var _0x24f704 = _0x37d95a || "(root)";
        var _0x12b017 = _0x5c1b70.get(_0x24f704);
        if (!_0x12b017) {
          _0x12b017 = {
            items: new Map(),
            timer: null,
            folder: _0x37d95a
          };
          _0x5c1b70.set(_0x24f704, _0x12b017);
          _0x12b017.timer = setTimeout(function () {
            _0x11c348(_0x24f704);
          }, _0x308329.batchWindowMs);
        }
        if (!_0x12b017.items.has(_0x5b2804)) {
          _0x12b017.items.set(_0x5b2804, []);
        }
        _0x12b017.items.get(_0x5b2804).push(_0x284e6b);
        if (_0x12b017.items.size >= _0x308329.maxBatchFiles) {
          _0x11c348(_0x24f704);
        }
      });
    } catch (_0x3b988f) {
      console.warn("[polaris-ai-arbiter] aiSuggestFile error:", _0x3b988f && _0x3b988f.message || _0x3b988f);
      return null;
    }
  }
  _0x1d0801.scoring.aiRerankFile = _0x41563d;
  _0x1d0801.scoring.aiSuggestFile = _0x1654a5;
  _0x1d0801.scoring._aiStats = _0x3f5f88;
  _0x1d0801.scoring._aiArbiterLoaded = true;
  _0x1d0801.register("polaris-ai-arbiter", async function () {
    if (typeof _0x1d0801.scoring.aiRerankFile !== "function" || typeof _0x1d0801.scoring.aiSuggestFile !== "function") {
      throw new Error("ai arbiter v2 api missing");
    }
    if (!_0x542219("{\"verdict\":\"select\",\"selected_id\":7,\"selected_type\":\"tv\",\"confidence\":0.9,\"reason\":\"t\"}", new Set([7]))) {
      throw new Error("parseRerankVerdict self-test failed");
    }
    if (_0x542219("{\"verdict\":\"select\",\"selected_id\":8,\"confidence\":0.9}", new Set([7])) !== null) {
      throw new Error("parseRerankVerdict must reject out-of-pool id");
    }
  });
})(typeof window !== "undefined" ? window : this);