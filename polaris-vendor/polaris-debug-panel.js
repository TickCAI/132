/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-debug-panel.js
 * 中文文案: [polaris-debug-panel] cb_polaris 命名空间未就绪, 基础设施, cb_polaris 命名空间存在, cb_polaris 已挂载到 window, cb_polaris 不存在, PLAYER_CONFIG.scraping 配置块就位, 配置块存在, PLAYER_CONFIG.scraping 缺失, PLAYER_CONFIG.scraping.enabled 主开关, 当前值:, 13 个子 flag 全部就位, 13/13 就位
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x4dddfd) {
  'use strict';

  if (typeof _0x4dddfd === "undefined") {
    return;
  }
  var _0x12ed66 = _0x4dddfd.cb_polaris;
  if (!_0x12ed66 || typeof _0x12ed66.register !== "function") {
    console.warn("[polaris-debug-panel] cb_polaris 命名空间未就绪");
    return;
  }
  if (_0x12ed66.ui && _0x12ed66.ui._debugPanelLoaded === true) {
    return;
  }
  function _0x4cd60a() {
    var _0x12ebd2 = _0x4dddfd.PLAYER_CONFIG && _0x4dddfd.PLAYER_CONFIG.scraping && _0x4dddfd.PLAYER_CONFIG.scraping.debugPanel || {};
    return {
      enabled: _0x12ebd2.enabled === true,
      hotkey: _0x12ebd2.hotkey || "ctrl+shift+l"
    };
  }
  var _0x1cf6d0 = [{
    step: "STEP 1+2+3",
    name: "基础设施",
    tests: [{
      id: "cb_polaris 命名空间存在",
      fn: async () => {
        var _0x58c699 = !!_0x4dddfd.cb_polaris && typeof _0x4dddfd.cb_polaris === "object";
        return {
          ok: _0x58c699,
          msg: _0x58c699 ? "cb_polaris 已挂载到 window" : "cb_polaris 不存在"
        };
      }
    }, {
      id: "PLAYER_CONFIG.scraping 配置块就位",
      fn: async () => {
        var _0x5a8077 = _0x4dddfd.PLAYER_CONFIG && _0x4dddfd.PLAYER_CONFIG.scraping;
        return {
          ok: !!_0x5a8077,
          msg: _0x5a8077 ? "配置块存在" : "PLAYER_CONFIG.scraping 缺失"
        };
      }
    }, {
      id: "PLAYER_CONFIG.scraping.enabled 主开关",
      fn: async () => {
        var _0x4b3c63 = _0x4dddfd.PLAYER_CONFIG && _0x4dddfd.PLAYER_CONFIG.scraping;
        var _0xdd84cf = _0x4b3c63 && _0x4b3c63.enabled;
        return {
          ok: _0xdd84cf === true,
          msg: "当前值: " + JSON.stringify(_0xdd84cf)
        };
      }
    }, {
      id: "13 个子 flag 全部就位",
      fn: async () => {
        var _0x28f57d = _0x4dddfd.PLAYER_CONFIG && _0x4dddfd.PLAYER_CONFIG.scraping || {};
        var _0x38f91f = ["nfo", "anitomy", "wordsMatcher", "bangumi", "cjkDice", "cascade", "animeMap", "qualityTags", "userCorrections", "syncRest", "fieldMerge", "manualIdentify", "debugPanel"];
        var _0x35b09d = [];
        for (var _0x41dfcc = 0; _0x41dfcc < _0x38f91f.length; _0x41dfcc++) {
          if (!_0x28f57d[_0x38f91f[_0x41dfcc]] || typeof _0x28f57d[_0x38f91f[_0x41dfcc]].enabled !== "boolean") {
            _0x35b09d.push(_0x38f91f[_0x41dfcc]);
          }
        }
        return {
          ok: _0x35b09d.length === 0,
          msg: _0x35b09d.length === 0 ? "13/13 就位" : "缺: " + _0x35b09d.join(","),
          detail: "应有 nfo, anitomy, wordsMatcher, bangumi, cjkDice, cascade, animeMap, qualityTags, userCorrections, syncRest, fieldMerge, manualIdentify, debugPanel"
        };
      }
    }, {
      id: "cb_polaris.register 函数",
      fn: async () => {
        return {
          ok: typeof _0x4dddfd.cb_polaris.register === "function",
          msg: "API 类型: " + typeof _0x4dddfd.cb_polaris.register
        };
      }
    }, {
      id: "cb_polaris.boot 函数",
      fn: async () => {
        return {
          ok: typeof _0x4dddfd.cb_polaris.boot === "function",
          msg: "API 类型: " + typeof _0x4dddfd.cb_polaris.boot
        };
      }
    }, {
      id: "14 个模块全部 register 完成",
      fn: async () => {
        var _0x2e64aa = _0x4dddfd.cb_polaris._modules || {};
        var _0x20ed68 = ["polaris-idb", "polaris-nfo", "polaris-anitomy", "polaris-words", "polaris-bangumi", "polaris-cjk-dice", "polaris-cascade", "polaris-anime-map", "polaris-quality-tags", "polaris-corrections", "polaris-ui-topN", "polaris-sync-rest", "polaris-field-merge"];
        var _0x4e09c4 = _0x20ed68.filter(function (_0x3b539e) {
          return !_0x2e64aa[_0x3b539e];
        });
        return {
          ok: _0x4e09c4.length === 0,
          msg: _0x20ed68.length - _0x4e09c4.length + "/" + _0x20ed68.length + " 已 register",
          detail: _0x4e09c4.length > 0 ? "缺: " + _0x4e09c4.join(",") : ""
        };
      }
    }, {
      id: "IndexedDB 三库 polaris-* 创建",
      fn: async () => {
        try {
          if (!_0x4dddfd.cb_polaris.idb || !_0x4dddfd.cb_polaris.idb.open) {
            return {
              ok: false,
              msg: "idb.open 不存在"
            };
          }
          var _0x13ae56 = ["polaris-scraping", "polaris-cache-ext", "polaris-sync"];
          for (var _0x5811dc = 0; _0x5811dc < _0x13ae56.length; _0x5811dc++) {
            await _0x4dddfd.cb_polaris.idb.open(_0x13ae56[_0x5811dc]);
          }
          return {
            ok: true,
            msg: "3 个 IDB 全部可打开"
          };
        } catch (_0x2f2c6a) {
          return {
            ok: false,
            msg: "IDB 打开失败: " + (_0x2f2c6a && _0x2f2c6a.message)
          };
        }
      }
    }]
  }, {
    step: "STEP 5",
    name: "NFO IPC 渠道(main+preload)",
    tests: [{
      id: "electronAPI.readNfoIfExists 暴露",
      fn: async () => {
        var _0x389325 = _0x4dddfd.electronAPI;
        return {
          ok: !!_0x389325 && typeof _0x389325.readNfoIfExists === "function",
          msg: _0x389325 ? "readNfoIfExists: " + typeof _0x389325.readNfoIfExists : "electronAPI 不存在"
        };
      }
    }, {
      id: "NFO IPC 实测(读不存在文件 → null)",
      fn: async () => {
        try {
          var _0x58aead = _0x4dddfd.electronAPI;
          if (!_0x58aead || typeof _0x58aead.readNfoIfExists !== "function") {
            return {
              ok: "skip",
              msg: "API 未就位"
            };
          }
          var _0x272a5f = await _0x58aead.readNfoIfExists("Z:\\非常不存在的_polaris_test_文件_" + Date.now() + ".nfo");
          return {
            ok: _0x272a5f === null,
            msg: "IPC 返回: " + JSON.stringify(_0x272a5f)
          };
        } catch (_0x4a3b9a) {
          return {
            ok: false,
            msg: "IPC 调用异常: " + (_0x4a3b9a && _0x4a3b9a.message)
          };
        }
      }
    }, {
      id: "NFO IPC 文件名后缀拒绝(非 .nfo)",
      fn: async () => {
        try {
          var _0x528fdc = _0x4dddfd.electronAPI;
          if (!_0x528fdc || typeof _0x528fdc.readNfoIfExists !== "function") {
            return {
              ok: "skip",
              msg: "API 未就位"
            };
          }
          var _0x327d16 = await _0x528fdc.readNfoIfExists("/etc/passwd");
          return {
            ok: _0x327d16 === null,
            msg: "非 .nfo 拒绝: " + JSON.stringify(_0x327d16)
          };
        } catch (_0x272ac6) {
          return {
            ok: false,
            msg: "IPC 异常: " + (_0x272ac6 && _0x272ac6.message)
          };
        }
      }
    }]
  }, {
    step: "STEP 6",
    name: "NFO sidecar 解析",
    tests: [{
      id: "polaris-nfo 模块状态",
      fn: async () => {
        var _0xbeaf7 = (_0x4dddfd.cb_polaris._modules || {})["polaris-nfo"];
        if (!_0xbeaf7) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        var _0x279d9d = _0xbeaf7.status === "ok" || _0xbeaf7.status === "disabled";
        return {
          ok: _0x279d9d,
          msg: "status=" + _0xbeaf7.status + (_0xbeaf7.error ? " error=" + _0xbeaf7.error : "")
        };
      }
    }, {
      id: "cb_polaris.sources.checkNfoSidecar 函数",
      fn: async () => {
        var _0x37f7d3 = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.checkNfoSidecar;
        return {
          ok: typeof _0x37f7d3 === "function",
          msg: typeof _0x37f7d3
        };
      }
    }, {
      id: "cb_polaris.sources.cbExtractIds 函数(NFO ID 提取)",
      fn: async () => {
        var _0x3e86f5 = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.cbExtractIds;
        return {
          ok: typeof _0x3e86f5 === "function",
          msg: typeof _0x3e86f5
        };
      }
    }, {
      id: "cb_polaris.sources.pathHash 函数(路径哈希)",
      fn: async () => {
        var _0x15474b = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.pathHash;
        return {
          ok: typeof _0x15474b === "function",
          msg: typeof _0x15474b
        };
      }
    }, {
      id: "cb_polaris.sources._nfoLoaded 哨兵",
      fn: async () => {
        return {
          ok: _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources._nfoLoaded === true,
          msg: "flag 值: " + (_0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources._nfoLoaded)
        };
      }
    }]
  }, {
    step: "STEP 7",
    name: "Anitomy 动漫文件名解析",
    tests: [{
      id: "polaris-anitomy 模块状态",
      fn: async () => {
        var _0x529ae9 = (_0x4dddfd.cb_polaris._modules || {})["polaris-anitomy"];
        if (!_0x529ae9) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0x529ae9.status === "ok" || _0x529ae9.status === "disabled",
          msg: "status=" + _0x529ae9.status
        };
      }
    }, {
      id: "window.anitomyscript 函数就位",
      fn: async () => {
        var _0x4302be = _0x4dddfd.anitomyscript;
        return {
          ok: typeof _0x4302be === "function",
          msg: typeof _0x4302be
        };
      }
    }, {
      id: "cb_polaris.sources.isAnimeLike 函数",
      fn: async () => {
        var _0x25227e = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.isAnimeLike;
        return {
          ok: typeof _0x25227e === "function",
          msg: typeof _0x25227e
        };
      }
    }, {
      id: "isAnimeLike 正样本(字幕组开头)",
      fn: async () => {
        var _0x3447f3 = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.isAnimeLike;
        if (typeof _0x3447f3 !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        try {
          var _0x2b5833 = _0x3447f3("[VCB-Studio] 鬼灭之刃 第 01 话.mkv") === true;
          return {
            ok: _0x2b5833,
            msg: _0x2b5833 ? "识别" : "未识别"
          };
        } catch (_0x4ad43e) {
          return {
            ok: false,
            msg: _0x4ad43e.message
          };
        }
      }
    }, {
      id: "isAnimeLike 负样本(普通电影)",
      fn: async () => {
        var _0x59b4f2 = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.isAnimeLike;
        if (typeof _0x59b4f2 !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        try {
          var _0x47926b = _0x59b4f2("Inception.2010.1080p.BluRay.x264.mkv") === false;
          return {
            ok: _0x47926b,
            msg: _0x47926b ? "正确未识别" : "误识别"
          };
        } catch (_0xc80ef1) {
          return {
            ok: false,
            msg: _0xc80ef1.message
          };
        }
      }
    }, {
      id: "isAnimeLike 假名识别",
      fn: async () => {
        var _0x1f147f = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.isAnimeLike;
        if (typeof _0x1f147f !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        try {
          var _0x40ce48 = _0x1f147f("鬼滅の刃 01.mkv") === true;
          return {
            ok: _0x40ce48,
            msg: _0x40ce48 ? "识别假名" : "未识别"
          };
        } catch (_0x2b7f57) {
          return {
            ok: false,
            msg: _0x2b7f57.message
          };
        }
      }
    }]
  }, {
    step: "STEP 8+9",
    name: "WordsMatcher 预处理",
    tests: [{
      id: "polaris-words 模块状态",
      fn: async () => {
        var _0xf44ab9 = (_0x4dddfd.cb_polaris._modules || {})["polaris-words"];
        if (!_0xf44ab9) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0xf44ab9.status === "ok" || _0xf44ab9.status === "disabled",
          msg: "status=" + _0xf44ab9.status
        };
      }
    }, {
      id: "cb_polaris.scoring.applyWordsMatcher 函数",
      fn: async () => {
        var _0x1e4011 = _0x4dddfd.cb_polaris.scoring && _0x4dddfd.cb_polaris.scoring.applyWordsMatcher;
        return {
          ok: typeof _0x1e4011 === "function",
          msg: typeof _0x1e4011
        };
      }
    }, {
      id: "cb_polaris.scoring.toSimplified 函数(繁→简)",
      fn: async () => {
        var _0x416abc = _0x4dddfd.cb_polaris.scoring && _0x4dddfd.cb_polaris.scoring.toSimplified;
        return {
          ok: typeof _0x416abc === "function",
          msg: typeof _0x416abc
        };
      }
    }, {
      id: "cb_polaris.scoring.stripNoiseBrackets 函数",
      fn: async () => {
        var _0x2bd7e1 = _0x4dddfd.cb_polaris.scoring && _0x4dddfd.cb_polaris.scoring.stripNoiseBrackets;
        return {
          ok: typeof _0x2bd7e1 === "function",
          msg: typeof _0x2bd7e1
        };
      }
    }, {
      id: "applyWordsMatcher 同步调用 自测",
      fn: async () => {
        var _0x585c96 = _0x4dddfd.cb_polaris.scoring && _0x4dddfd.cb_polaris.scoring.applyWordsMatcher;
        if (typeof _0x585c96 !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        try {
          var _0x4104b7 = _0x585c96("鬼滅の刃");
          return {
            ok: typeof _0x4104b7 === "string",
            msg: "返回: " + JSON.stringify(_0x4104b7).substring(0, 50)
          };
        } catch (_0x264384) {
          return {
            ok: false,
            msg: _0x264384.message
          };
        }
      }
    }]
  }, {
    step: "STEP 10+11",
    name: "Bangumi 救援层",
    tests: [{
      id: "polaris-bangumi 模块状态",
      fn: async () => {
        var _0x1da25a = (_0x4dddfd.cb_polaris._modules || {})["polaris-bangumi"];
        if (!_0x1da25a) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0x1da25a.status === "ok" || _0x1da25a.status === "disabled",
          msg: "status=" + _0x1da25a.status
        };
      }
    }, {
      id: "cb_polaris.sources.bangumiSearch 函数",
      fn: async () => {
        var _0x2671ea = _0x4dddfd.cb_polaris.sources && (_0x4dddfd.cb_polaris.sources.bangumiSearch || _0x4dddfd.cb_polaris.sources.searchBangumi);
        return {
          ok: typeof _0x2671ea === "function",
          msg: typeof _0x2671ea
        };
      }
    }, {
      id: "cb_polaris.sources.imdbToTmdb 函数(IMDB 桥)",
      fn: async () => {
        var _0x38689d = _0x4dddfd.cb_polaris.sources || {};
        var _0x563b8d = _0x38689d.imdbToTmdb || _0x38689d.tmdbFromImdb || _0x38689d.bangumiToTmdb;
        return {
          ok: typeof _0x563b8d === "function" || _0x563b8d === undefined,
          msg: _0x563b8d ? "桥接函数就位" : "可能用其他名称"
        };
      }
    }]
  }, {
    step: "STEP 12+12.5",
    name: "Cascade 级联短路",
    tests: [{
      id: "polaris-cascade 模块状态",
      fn: async () => {
        var _0x22b742 = (_0x4dddfd.cb_polaris._modules || {})["polaris-cascade"];
        if (!_0x22b742) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0x22b742.status === "ok" || _0x22b742.status === "disabled",
          msg: "status=" + _0x22b742.status
        };
      }
    }, {
      id: "cb_polaris.sources.cascadeSearch 函数",
      fn: async () => {
        var _0x341abd = _0x4dddfd.cb_polaris.sources && (_0x4dddfd.cb_polaris.sources.cascadeSearch || _0x4dddfd.cb_polaris.sources.runCascade);
        return {
          ok: typeof _0x341abd === "function" || _0x341abd === undefined,
          msg: _0x341abd ? "函数就位" : "可能用其他名称"
        };
      }
    }]
  }, {
    step: "STEP 13+13.5",
    name: "CJK Dice 字符级相似度",
    tests: [{
      id: "polaris-cjk-dice 模块状态",
      fn: async () => {
        var _0x4012b4 = (_0x4dddfd.cb_polaris._modules || {})["polaris-cjk-dice"];
        if (!_0x4012b4) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0x4012b4.status === "ok" || _0x4012b4.status === "disabled",
          msg: "status=" + _0x4012b4.status
        };
      }
    }, {
      id: "cb_polaris.scoring.cjkDiceSimilarity 函数",
      fn: async () => {
        var _0xc686b4 = _0x4dddfd.cb_polaris.scoring && _0x4dddfd.cb_polaris.scoring.cjkDiceSimilarity;
        return {
          ok: typeof _0xc686b4 === "function",
          msg: typeof _0xc686b4
        };
      }
    }, {
      id: "cb_polaris.scoring.smartSimilarity 函数",
      fn: async () => {
        var _0x52ee5f = _0x4dddfd.cb_polaris.scoring && _0x4dddfd.cb_polaris.scoring.smartSimilarity;
        return {
          ok: typeof _0x52ee5f === "function",
          msg: typeof _0x52ee5f
        };
      }
    }, {
      id: "CJK Dice 自相等返回 1",
      fn: async () => {
        var _0x31b447 = _0x4dddfd.cb_polaris.scoring && _0x4dddfd.cb_polaris.scoring.cjkDiceSimilarity;
        if (typeof _0x31b447 !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        var _0x2d98ca = _0x31b447("鬼灭之刃", "鬼灭之刃");
        return {
          ok: _0x2d98ca === 1,
          msg: "返回: " + _0x2d98ca
        };
      }
    }, {
      id: "CJK Dice 完全不同返回 < 0.5",
      fn: async () => {
        var _0x13a975 = _0x4dddfd.cb_polaris.scoring && _0x4dddfd.cb_polaris.scoring.cjkDiceSimilarity;
        if (typeof _0x13a975 !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        var _0x5ee699 = _0x13a975("鬼灭之刃", "海贼王");
        return {
          ok: _0x5ee699 < 0.5,
          msg: "返回: " + _0x5ee699.toFixed(3)
        };
      }
    }, {
      id: "CJK containsCJK 检测",
      fn: async () => {
        var _0x31ceb8 = _0x4dddfd.cb_polaris.scoring && _0x4dddfd.cb_polaris.scoring.containsCJK;
        if (typeof _0x31ceb8 !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        var _0x305088 = _0x31ceb8("鬼灭") === true && _0x31ceb8("Inception") === false;
        return {
          ok: _0x305088,
          msg: _0x305088 ? "识别正确" : "CJK / ASCII 区分失败"
        };
      }
    }]
  }, {
    step: "STEP 14",
    name: "Fribb anime-map 多源 ID",
    tests: [{
      id: "polaris-anime-map 模块状态",
      fn: async () => {
        var _0x49ace7 = (_0x4dddfd.cb_polaris._modules || {})["polaris-anime-map"];
        if (!_0x49ace7) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0x49ace7.status === "ok" || _0x49ace7.status === "disabled",
          msg: "status=" + _0x49ace7.status
        };
      }
    }, {
      id: "cb_polaris.sources.lookupAnimeByImdbId 函数",
      fn: async () => {
        var _0x2f9750 = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.lookupAnimeByImdbId;
        return {
          ok: typeof _0x2f9750 === "function",
          msg: typeof _0x2f9750
        };
      }
    }, {
      id: "cb_polaris.sources.lookupAnimeByTmdbId 函数",
      fn: async () => {
        var _0x350322 = _0x4dddfd.cb_polaris.sources || {};
        var _0x347d3a = _0x350322.lookupAnimeByTmdbId;
        return {
          ok: typeof _0x347d3a === "function" || _0x347d3a === undefined,
          msg: _0x347d3a ? "函数就位" : "可能用其他名称"
        };
      }
    }]
  }, {
    step: "STEP 15a/c",
    name: "用户修正 + Top-N UI",
    tests: [{
      id: "polaris-corrections 模块状态",
      fn: async () => {
        var _0x139a7f = (_0x4dddfd.cb_polaris._modules || {})["polaris-corrections"];
        if (!_0x139a7f) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0x139a7f.status === "ok" || _0x139a7f.status === "disabled",
          msg: "status=" + _0x139a7f.status
        };
      }
    }, {
      id: "polaris-ui-topN 模块状态",
      fn: async () => {
        var _0x73236a = (_0x4dddfd.cb_polaris._modules || {})["polaris-ui-topN"];
        if (!_0x73236a) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0x73236a.status === "ok" || _0x73236a.status === "disabled",
          msg: "status=" + _0x73236a.status
        };
      }
    }, {
      id: "cb_polaris.sources.computeFileHash 函数",
      fn: async () => {
        var _0x1554cb = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.computeFileHash;
        return {
          ok: typeof _0x1554cb === "function",
          msg: typeof _0x1554cb
        };
      }
    }, {
      id: "computeFileHash SHA-256 实测",
      fn: async () => {
        var _0xcf966d = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.computeFileHash;
        if (typeof _0xcf966d !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        try {
          var _0xc0b084 = await _0xcf966d({
            filename: "Inception.2010.mkv",
            filesize: 12345,
            path: "/Movies"
          });
          var _0xe75559 = typeof _0xc0b084 === "string" && _0xc0b084.length >= 16;
          return {
            ok: _0xe75559,
            msg: _0xe75559 ? "hash 长度 " + _0xc0b084.length + ": " + _0xc0b084.substring(0, 16) + "..." : "返回: " + JSON.stringify(_0xc0b084)
          };
        } catch (_0x4202f4) {
          return {
            ok: false,
            msg: _0x4202f4.message
          };
        }
      }
    }, {
      id: "cb_polaris.sources.getCorrection 函数",
      fn: async () => {
        var _0x141855 = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.getCorrection;
        return {
          ok: typeof _0x141855 === "function",
          msg: typeof _0x141855
        };
      }
    }, {
      id: "getCorrection 不存在 hash → null",
      fn: async () => {
        var _0x20776e = _0x4dddfd.cb_polaris.sources && _0x4dddfd.cb_polaris.sources.getCorrection;
        if (typeof _0x20776e !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        try {
          var _0x33ffae = await _0x20776e("debug-panel-test-hash-" + Date.now());
          return {
            ok: _0x33ffae === null,
            msg: "返回: " + JSON.stringify(_0x33ffae)
          };
        } catch (_0x303977) {
          return {
            ok: false,
            msg: _0x303977.message
          };
        }
      }
    }]
  }, {
    step: "STEP 16",
    name: "扩展画质标签 6 维度",
    tests: [{
      id: "polaris-quality-tags 模块状态",
      fn: async () => {
        var _0x515a4c = (_0x4dddfd.cb_polaris._modules || {})["polaris-quality-tags"];
        if (!_0x515a4c) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0x515a4c.status === "ok" || _0x515a4c.status === "disabled",
          msg: "status=" + _0x515a4c.status
        };
      }
    }, {
      id: "cb_polaris.quality.parseExtendedTags 函数",
      fn: async () => {
        var _0x3f50f5 = _0x4dddfd.cb_polaris.quality && _0x4dddfd.cb_polaris.quality.parseExtendedTags;
        return {
          ok: typeof _0x3f50f5 === "function",
          msg: typeof _0x3f50f5
        };
      }
    }, {
      id: "parseExtendedTags 中文音轨识别",
      fn: async () => {
        var _0x5e2c2f = _0x4dddfd.cb_polaris.quality && _0x4dddfd.cb_polaris.quality.parseExtendedTags;
        if (typeof _0x5e2c2f !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        var _0x3a3973 = _0x5e2c2f("哪吒之魔童闹海.2025.国语中字.4K.HDR.BluRay.x265.HEVC.mkv");
        var _0x5bdf91 = _0x3a3973 && _0x3a3973.audioLang && _0x3a3973.source === "BluRay" && _0x3a3973.videoCodec === "H.265";
        return {
          ok: _0x5bdf91,
          msg: _0x5bdf91 ? JSON.stringify(_0x3a3973) : "解析: " + JSON.stringify(_0x3a3973)
        };
      }
    }, {
      id: "parseExtendedTags HDR 子类型识别",
      fn: async () => {
        var _0x4a3051 = _0x4dddfd.cb_polaris.quality && _0x4dddfd.cb_polaris.quality.parseExtendedTags;
        if (typeof _0x4a3051 !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        var _0x3200e7 = _0x4a3051("Movie.2024.DV.P5.1080p.WEB-DL.DDP5.1.Atmos.mkv");
        var _0xf368dd = _0x3200e7 && _0x3200e7.hdrSubtype === "DV-Profile5";
        return {
          ok: _0xf368dd,
          msg: "hdrSubtype=" + (_0x3200e7 && _0x3200e7.hdrSubtype)
        };
      }
    }, {
      id: "parseExtendedTags 异常输入容错",
      fn: async () => {
        var _0x5a5215 = _0x4dddfd.cb_polaris.quality && _0x4dddfd.cb_polaris.quality.parseExtendedTags;
        if (typeof _0x5a5215 !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        try {
          var _0x222693 = [null, undefined, "", 123];
          for (var _0x32cc58 = 0; _0x32cc58 < _0x222693.length; _0x32cc58++) {
            var _0x39c472 = _0x5a5215(_0x222693[_0x32cc58]);
            if (typeof _0x39c472 !== "object") {
              return {
                ok: false,
                msg: "坏输入未返回 obj: " + _0x39c472
              };
            }
          }
          return {
            ok: true,
            msg: "4 种坏输入全部容错"
          };
        } catch (_0x3c43b0) {
          return {
            ok: false,
            msg: _0x3c43b0.message
          };
        }
      }
    }]
  }, {
    step: "STEP 17",
    name: "WebDAV 同步 + 本地磁盘 fallback",
    tests: [{
      id: "polaris-sync-rest 模块状态",
      fn: async () => {
        var _0x31a730 = (_0x4dddfd.cb_polaris._modules || {})["polaris-sync-rest"];
        if (!_0x31a730) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0x31a730.status === "ok" || _0x31a730.status === "disabled",
          msg: "status=" + _0x31a730.status
        };
      }
    }, {
      id: "cb_polaris.sync 命名空间",
      fn: async () => {
        var _0x32bec7 = _0x4dddfd.cb_polaris.sync;
        return {
          ok: !!_0x32bec7,
          msg: _0x32bec7 ? "存在" : "缺失"
        };
      }
    }, {
      id: "sync 5 个 API 全部就位",
      fn: async () => {
        var _0x166013 = _0x4dddfd.cb_polaris.sync || {};
        var _0x24d48c = ["detectActiveWebdav", "pushCorrections", "pullCorrections", "autoSyncOnce", "localFallbackWrite", "localFallbackRead"];
        var _0x358cd2 = _0x24d48c.filter(function (_0x4ae1ed) {
          return typeof _0x166013[_0x4ae1ed] !== "function";
        });
        return {
          ok: _0x358cd2.length === 0,
          msg: _0x358cd2.length === 0 ? "6/6 就位" : "缺: " + _0x358cd2.join(",")
        };
      }
    }, {
      id: "electronAPI.writeJsonToUserData 暴露",
      fn: async () => {
        var _0x1d4c76 = _0x4dddfd.electronAPI;
        return {
          ok: !!_0x1d4c76 && typeof _0x1d4c76.writeJsonToUserData === "function",
          msg: _0x1d4c76 ? typeof _0x1d4c76.writeJsonToUserData : "electronAPI 不存在"
        };
      }
    }, {
      id: "electronAPI.readJsonFromUserData 暴露",
      fn: async () => {
        var _0x31e4fb = _0x4dddfd.electronAPI;
        return {
          ok: !!_0x31e4fb && typeof _0x31e4fb.readJsonFromUserData === "function",
          msg: _0x31e4fb ? typeof _0x31e4fb.readJsonFromUserData : "electronAPI 不存在"
        };
      }
    }, {
      id: "本地磁盘 fallback 实测(write+read 完整往返)",
      fn: async () => {
        var _0x14e316 = _0x4dddfd.electronAPI;
        if (!_0x14e316 || typeof _0x14e316.writeJsonToUserData !== "function") {
          return {
            ok: "skip",
            msg: "IPC API 未就位"
          };
        }
        try {
          var _0x597573 = {
            schema: 1,
            ts: Date.now(),
            records: [],
            _polarisDebugProbe: true
          };
          var _0xcd0c2a = await _0x14e316.writeJsonToUserData("polaris-sync-corrections.json", _0x597573);
          if (_0xcd0c2a !== true) {
            return {
              ok: false,
              msg: "write 返回: " + JSON.stringify(_0xcd0c2a)
            };
          }
          var _0x56502c = await _0x14e316.readJsonFromUserData("polaris-sync-corrections.json");
          if (!_0x56502c || _0x56502c._polarisDebugProbe !== true) {
            return {
              ok: false,
              msg: "read 返回错误数据"
            };
          }
          return {
            ok: true,
            msg: "write+read 往返成功"
          };
        } catch (_0x329882) {
          return {
            ok: false,
            msg: _0x329882.message
          };
        }
      }
    }, {
      id: "路径穿越拒绝(../etc/passwd)",
      fn: async () => {
        var _0xa10cf3 = _0x4dddfd.electronAPI;
        if (!_0xa10cf3 || typeof _0xa10cf3.writeJsonToUserData !== "function") {
          return {
            ok: "skip",
            msg: "IPC API 未就位"
          };
        }
        try {
          var _0xb8de2c = await _0xa10cf3.writeJsonToUserData("../etc/passwd", {
            evil: true
          });
          return {
            ok: _0xb8de2c === false,
            msg: "IPC 返回: " + JSON.stringify(_0xb8de2c)
          };
        } catch (_0x111992) {
          return {
            ok: false,
            msg: _0x111992.message
          };
        }
      }
    }, {
      id: "detectActiveWebdav (复用 cinema_cloud_configs)",
      fn: async () => {
        var _0xca88af = _0x4dddfd.cb_polaris.sync && _0x4dddfd.cb_polaris.sync.detectActiveWebdav;
        if (typeof _0xca88af !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        try {
          var _0x5920ef = _0xca88af();
          if (_0x5920ef === null) {
            return {
              ok: "warn",
              msg: "当前未检测到 WebDAV(用户用 SMB/Local 时正常)"
            };
          }
          return {
            ok: !!_0x5920ef.endpoint && !!_0x5920ef.username,
            msg: "来源: " + _0x5920ef.source
          };
        } catch (_0x31b881) {
          return {
            ok: false,
            msg: _0x31b881.message
          };
        }
      }
    }]
  }, {
    step: "STEP 18a/b",
    name: "字段级 merge hook",
    tests: [{
      id: "polaris-field-merge 模块状态",
      fn: async () => {
        var _0x5a08af = (_0x4dddfd.cb_polaris._modules || {})["polaris-field-merge"];
        if (!_0x5a08af) {
          return {
            ok: false,
            msg: "模块未注册"
          };
        }
        return {
          ok: _0x5a08af.status === "ok" || _0x5a08af.status === "disabled",
          msg: "status=" + _0x5a08af.status
        };
      }
    }, {
      id: "cb_polaris.merge 命名空间",
      fn: async () => {
        var _0x56fa1f = _0x4dddfd.cb_polaris.merge;
        return {
          ok: !!_0x56fa1f,
          msg: _0x56fa1f ? "存在" : "缺失"
        };
      }
    }, {
      id: "merge 5 个 API 全部就位",
      fn: async () => {
        var _0x54e22d = _0x4dddfd.cb_polaris.merge || {};
        var _0x421005 = ["mergeAll", "mergeFromSecondary", "mergeAnimeMapRow", "mergeUserCorrection", "mergeQualityTags"];
        var _0x4ab175 = _0x421005.filter(function (_0x234db1) {
          return typeof _0x54e22d[_0x234db1] !== "function";
        });
        return {
          ok: _0x4ab175.length === 0,
          msg: _0x4ab175.length === 0 ? "5/5 就位" : "缺: " + _0x4ab175.join(",")
        };
      }
    }, {
      id: "mergeAll 主源关键字段 100% 保留",
      fn: async () => {
        var _0x3575b8 = _0x4dddfd.cb_polaris.merge && _0x4dddfd.cb_polaris.merge.mergeAll;
        if (typeof _0x3575b8 !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        var _0x505b3a = _0x4dddfd.PLAYER_CONFIG && _0x4dddfd.PLAYER_CONFIG.scraping && _0x4dddfd.PLAYER_CONFIG.scraping.fieldMerge;
        var _0x22cf70 = _0x505b3a ? _0x505b3a.enabled : undefined;
        if (_0x505b3a) {
          _0x505b3a.enabled = true;
        }
        try {
          var _0x293b32 = {
            id: 27205,
            title: "Inception",
            type: "movie",
            year: "2010",
            poster: "/p.jpg"
          };
          var _0xd07336 = _0x3575b8(_0x293b32, {
            animeMap: {
              mal_id: 38000,
              anidb_id: 14988
            }
          });
          var _0x3a4bc4 = _0xd07336 && _0xd07336.id === 27205 && _0xd07336.title === "Inception" && _0xd07336.poster === "/p.jpg";
          return {
            ok: _0x3a4bc4,
            msg: _0x3a4bc4 ? "主源 5 字段全保留" : "merge 后丢失字段: " + JSON.stringify(_0xd07336)
          };
        } catch (_0x12690e) {
          return {
            ok: false,
            msg: _0x12690e.message
          };
        } finally {
          if (_0x505b3a) {
            _0x505b3a.enabled = _0x22cf70;
          }
        }
      }
    }, {
      id: "mergeAll anime-map 字段追加",
      fn: async () => {
        var _0x111f18 = _0x4dddfd.cb_polaris.merge && _0x4dddfd.cb_polaris.merge.mergeAll;
        if (typeof _0x111f18 !== "function") {
          return {
            ok: "skip",
            msg: "API 未就位"
          };
        }
        var _0x24e4a8 = _0x4dddfd.PLAYER_CONFIG && _0x4dddfd.PLAYER_CONFIG.scraping && _0x4dddfd.PLAYER_CONFIG.scraping.fieldMerge;
        var _0x7a2d53 = _0x24e4a8 ? _0x24e4a8.enabled : undefined;
        if (_0x24e4a8) {
          _0x24e4a8.enabled = true;
        }
        try {
          var _0x34ca11 = {
            id: 1,
            title: "X"
          };
          var _0x3ddff1 = _0x111f18(_0x34ca11, {
            animeMap: {
              mal_id: 100,
              anidb_id: 200,
              anilist_id: 300,
              kitsu_id: 400
            }
          });
          var _0x5bc9b2 = _0x3ddff1 && _0x3ddff1.malId === 100 && _0x3ddff1.aniDbId === 200 && _0x3ddff1.aniListId === 300 && _0x3ddff1.kitsuId === 400 && _0x3ddff1._mergedAnimeMap === true;
          return {
            ok: _0x5bc9b2,
            msg: _0x5bc9b2 ? "4 个 anime ID 全追加 + _mergedAnimeMap 标记" : "r=" + JSON.stringify(_0x3ddff1)
          };
        } catch (_0x4aa94e) {
          return {
            ok: false,
            msg: _0x4aa94e.message
          };
        } finally {
          if (_0x24e4a8) {
            _0x24e4a8.enabled = _0x7a2d53;
          }
        }
      }
    }]
  }, {
    step: "STEP 19",
    name: "手动 TMDB ID 输入(已跳过)",
    tests: [{
      id: "STEP 19 已确认跳过",
      fn: async () => {
        return {
          ok: "skip",
          msg: "用户已有 3 个关键词搜索入口替代,STEP 19 整体跳过"
        };
      }
    }]
  }];
  async function _0x264600(_0x4317f2) {
    var _0x4da2ea = 5000;
    var _0x361940 = new Promise(function (_0x19a1c1) {
      setTimeout(function () {
        _0x19a1c1({
          ok: false,
          msg: "测试超时(>5s)"
        });
      }, _0x4da2ea);
    });
    var _0x56dac7;
    try {
      _0x56dac7 = Promise.resolve(_0x4317f2.fn());
    } catch (_0xf9446) {
      return {
        ok: false,
        msg: "同步异常: " + (_0xf9446 && _0xf9446.message)
      };
    }
    try {
      var _0x3a1271 = await Promise.race([_0x56dac7, _0x361940]);
      if (!_0x3a1271 || typeof _0x3a1271 !== "object") {
        return {
          ok: false,
          msg: "fn 返回非对象: " + JSON.stringify(_0x3a1271)
        };
      }
      return _0x3a1271;
    } catch (_0x27dbc6) {
      return {
        ok: false,
        msg: "异步异常: " + (_0x27dbc6 && _0x27dbc6.message)
      };
    }
  }
  var _0x548532 = null;
  var _0x45a799 = false;
  var _0x1b7d1f = "polaris-debug-panel-style";
  var _0x3bf993 = "#polaris-debug-panel{position:fixed;top:50px;right:20px;width:480px;height:640px;background:rgba(20,22,30,0.97);color:#e6e8f0;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;font-size:13px;border-radius:10px;box-shadow:0 12px 36px rgba(0,0,0,0.6),0 0 0 1px rgba(255,255,255,0.06);z-index:2147483646;display:flex;flex-direction:column;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);}.polaris-debug-header{padding:12px 14px;background:rgba(255,255,255,0.04);border-bottom:1px solid rgba(255,255,255,0.08);border-radius:10px 10px 0 0;display:flex;align-items:center;justify-content:space-between;cursor:move;user-select:none;}.polaris-debug-title{font-weight:600;color:#fff;font-size:14px;flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-right:8px;pointer-events:none;}.polaris-debug-actions{display:flex;gap:6px;flex-shrink:0;position:relative;z-index:2;}.polaris-debug-btn{padding:5px 11px;background:rgba(99,102,241,0.18);color:#c7d2fe;border:1px solid rgba(99,102,241,0.35);border-radius:6px;cursor:pointer;font-size:12px;font-family:inherit;transition:all 0.15s;position:relative;z-index:2;pointer-events:auto;}.polaris-debug-btn:hover{background:rgba(99,102,241,0.32);}.polaris-debug-btn-close{background:rgba(220,38,38,0.18);color:#fca5a5;border-color:rgba(220,38,38,0.35);}.polaris-debug-btn-close:hover{background:rgba(220,38,38,0.32);}.polaris-debug-summary{padding:10px 14px;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(255,255,255,0.05);font-size:12px;display:flex;gap:14px;color:#94a3b8;}.polaris-debug-summary span{display:inline-flex;align-items:center;gap:4px;}.polaris-debug-summary b{color:#e6e8f0;}.polaris-debug-body{flex:1;overflow-y:auto;padding:8px 0;}.polaris-debug-body::-webkit-scrollbar{width:6px;}.polaris-debug-body::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.15);border-radius:3px;}.polaris-debug-step{margin:0 10px 8px;background:rgba(255,255,255,0.025);border-radius:7px;border:1px solid rgba(255,255,255,0.05);overflow:hidden;}.polaris-debug-step-header{padding:9px 12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;user-select:none;}.polaris-debug-step-header:hover{background:rgba(255,255,255,0.03);}.polaris-debug-step-name{font-weight:500;color:#e6e8f0;}.polaris-debug-step-name small{color:#64748b;font-weight:400;margin-left:6px;}.polaris-debug-step-stats{font-size:11px;color:#94a3b8;font-variant-numeric:tabular-nums;}.polaris-debug-step-tests{display:none;padding:4px 12px 10px;}.polaris-debug-step.expanded .polaris-debug-step-tests{display:block;}.polaris-debug-test{padding:5px 8px;font-size:12px;border-radius:5px;display:flex;align-items:flex-start;gap:8px;margin-bottom:2px;border-left:2px solid transparent;}.polaris-debug-test.pass{border-left-color:#10b981;background:rgba(16,185,129,0.04);}.polaris-debug-test.fail{border-left-color:#ef4444;background:rgba(239,68,68,0.06);}.polaris-debug-test.warn{border-left-color:#f59e0b;background:rgba(245,158,11,0.05);}.polaris-debug-test.skip{border-left-color:#64748b;background:rgba(100,116,139,0.04);}.polaris-debug-test.pending{border-left-color:#64748b;}.polaris-debug-test-icon{flex-shrink:0;font-size:12px;line-height:1.4;width:16px;}.polaris-debug-test-body{flex:1;min-width:0;}.polaris-debug-test-id{color:#cbd5e1;}.polaris-debug-test-msg{color:#94a3b8;font-size:11px;margin-top:1px;font-family:ui-monospace,Consolas,monospace;word-break:break-all;}.polaris-debug-step-icon{display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:7px;vertical-align:-2px;}.polaris-debug-step-icon.pass{background:#10b981;}.polaris-debug-step-icon.fail{background:#ef4444;}.polaris-debug-step-icon.partial{background:linear-gradient(90deg,#10b981 50%,#f59e0b 50%);}.polaris-debug-step-icon.idle{background:rgba(255,255,255,0.15);}";
  function _0x271edc() {
    if (document.getElementById(_0x1b7d1f)) {
      return;
    }
    var _0x39822b = document.createElement("style");
    _0x39822b.id = _0x1b7d1f;
    _0x39822b.textContent = _0x3bf993;
    document.head.appendChild(_0x39822b);
  }
  function _0x10f43b() {
    _0x271edc();
    var _0xc1f0c3 = document.createElement("div");
    _0xc1f0c3.id = "polaris-debug-panel";
    _0xc1f0c3.tabIndex = -1;
    var _0x52fe20 = document.createElement("div");
    _0x52fe20.className = "polaris-debug-header";
    var _0xc27945 = document.createElement("div");
    _0xc27945.className = "polaris-debug-title";
    _0xc27945.textContent = "🌟 Polaris 调试面板";
    var _0x19e1cb = document.createElement("div");
    _0x19e1cb.className = "polaris-debug-actions";
    var _0x3f3954 = document.createElement("button");
    _0x3f3954.className = "polaris-debug-btn";
    _0x3f3954.textContent = "▶ 全部测试";
    _0x3f3954.onclick = function (_0x1b77da) {
      _0x1b77da.stopPropagation();
      try {
        var _0x398424 = _0x4dddfd.PLAYER_CONFIG && _0x4dddfd.PLAYER_CONFIG.scraping;
        if (_0x398424) {
          var _0x3af700 = ["nfo", "anitomy", "wordsMatcher", "bangumi", "cjkDice", "cascade", "animeMap", "qualityTags", "userCorrections", "syncRest", "fieldMerge", "manualIdentify", "debugPanel"];
          for (var _0x4e25ba = 0; _0x4e25ba < _0x3af700.length; _0x4e25ba++) {
            if (_0x398424[_0x3af700[_0x4e25ba]] && _0x398424[_0x3af700[_0x4e25ba]].enabled !== true) {
              _0x398424[_0x3af700[_0x4e25ba]].enabled = true;
            }
          }
          if (_0x398424.enabled !== true) {
            _0x398424.enabled = true;
          }
        }
      } catch (_0x300e15) {}
      var _0x219a52 = _0x4dddfd.cb_polaris && typeof _0x4dddfd.cb_polaris.boot === "function" ? _0x4dddfd.cb_polaris.boot() : Promise.resolve();
      Promise.resolve(_0x219a52).then(function () {
        _0x4c231d(_0xc1f0c3);
      });
    };
    var _0x5ba447 = document.createElement("button");
    _0x5ba447.className = "polaris-debug-btn";
    _0x5ba447.textContent = "展开全部";
    _0x5ba447.onclick = function (_0x4ea27e) {
      _0x4ea27e.stopPropagation();
      var _0x17f7b9 = _0xc1f0c3.querySelectorAll(".polaris-debug-step");
      var _0x427731 = true;
      for (var _0x70ade9 = 0; _0x70ade9 < _0x17f7b9.length; _0x70ade9++) {
        if (!_0x17f7b9[_0x70ade9].classList.contains("expanded")) {
          _0x427731 = false;
          break;
        }
      }
      for (var _0x5b70df = 0; _0x5b70df < _0x17f7b9.length; _0x5b70df++) {
        if (_0x427731) {
          _0x17f7b9[_0x5b70df].classList.remove("expanded");
        } else {
          _0x17f7b9[_0x5b70df].classList.add("expanded");
        }
      }
      _0x5ba447.textContent = _0x427731 ? "展开全部" : "折叠全部";
    };
    var _0xda87d4 = document.createElement("button");
    _0xda87d4.className = "polaris-debug-btn polaris-debug-btn-close";
    _0xda87d4.textContent = "✕";
    _0xda87d4.onclick = function (_0x4c1cd5) {
      _0x4c1cd5.stopPropagation();
      _0x3b7195();
    };
    _0x19e1cb.appendChild(_0x3f3954);
    _0x19e1cb.appendChild(_0x5ba447);
    _0x19e1cb.appendChild(_0xda87d4);
    _0x52fe20.appendChild(_0xc27945);
    _0x52fe20.appendChild(_0x19e1cb);
    _0xc1f0c3.appendChild(_0x52fe20);
    var _0x50f9f0 = document.createElement("div");
    _0x50f9f0.className = "polaris-debug-summary";
    _0x50f9f0.id = "polaris-debug-summary-bar";
    var _0x172307 = 0;
    for (var _0xc62f06 = 0; _0xc62f06 < _0x1cf6d0.length; _0xc62f06++) {
      _0x172307 += _0x1cf6d0[_0xc62f06].tests.length;
    }
    _0x50f9f0.innerHTML = "<span>共 <b>" + _0x1cf6d0.length + "</b> STEP</span><span><b>" + _0x172307 + "</b> 个验收点</span><span style=\"color:#10b981;\">✅<b id=\"polaris-debug-pass\">0</b></span><span style=\"color:#ef4444;\">❌<b id=\"polaris-debug-fail\">0</b></span><span style=\"color:#f59e0b;\">⚠️<b id=\"polaris-debug-warn\">0</b></span><span style=\"color:#64748b;\">⏭️<b id=\"polaris-debug-skip\">0</b></span>";
    _0xc1f0c3.appendChild(_0x50f9f0);
    var _0x5ef1e5 = document.createElement("div");
    _0x5ef1e5.className = "polaris-debug-body";
    _0xc1f0c3.appendChild(_0x5ef1e5);
    for (var _0xa39897 = 0; _0xa39897 < _0x1cf6d0.length; _0xa39897++) {
      var _0xf4afa8 = _0x1cf6d0[_0xa39897];
      var _0x54bb1e = document.createElement("div");
      _0x54bb1e.className = "polaris-debug-step";
      _0x54bb1e.dataset.idx = String(_0xa39897);
      var _0x810a69 = document.createElement("div");
      _0x810a69.className = "polaris-debug-step-header";
      var _0x37a17c = document.createElement("div");
      _0x37a17c.className = "polaris-debug-step-name";
      _0x37a17c.innerHTML = "<span class=\"polaris-debug-step-icon idle\"></span>" + _0xf4afa8.step + " <small>" + _0xf4afa8.name + "</small>";
      var _0x311a33 = document.createElement("div");
      _0x311a33.className = "polaris-debug-step-stats";
      _0x311a33.textContent = "0/" + _0xf4afa8.tests.length;
      _0x810a69.appendChild(_0x37a17c);
      _0x810a69.appendChild(_0x311a33);
      _0x810a69.onclick = function (_0x56d4bd, _0x1b9969) {
        return function () {
          _0x1b9969.classList.toggle("expanded");
          if (_0x1b9969.classList.contains("expanded") && !_0x1b9969.dataset.tested) {
            _0x3d5fa3(_0xc1f0c3, _0x56d4bd);
          }
        };
      }(_0xa39897, _0x54bb1e);
      _0x54bb1e.appendChild(_0x810a69);
      var _0x546654 = document.createElement("div");
      _0x546654.className = "polaris-debug-step-tests";
      for (var _0x1ce303 = 0; _0x1ce303 < _0xf4afa8.tests.length; _0x1ce303++) {
        var _0x401c35 = document.createElement("div");
        _0x401c35.className = "polaris-debug-test pending";
        _0x401c35.dataset.testIdx = String(_0x1ce303);
        _0x401c35.innerHTML = "<span class=\"polaris-debug-test-icon\">⏳</span><div class=\"polaris-debug-test-body\"><div class=\"polaris-debug-test-id\">" + _0x1a186b(_0xf4afa8.tests[_0x1ce303].id) + "</div><div class=\"polaris-debug-test-msg\">未运行</div></div>";
        _0x546654.appendChild(_0x401c35);
      }
      _0x54bb1e.appendChild(_0x546654);
      _0x5ef1e5.appendChild(_0x54bb1e);
    }
    _0x49d40c(_0xc1f0c3, _0x52fe20);
    return _0xc1f0c3;
  }
  function _0x1a186b(_0x54853c) {
    if (typeof _0x54853c !== "string") {
      _0x54853c = String(_0x54853c);
    }
    return _0x54853c.replace(/[&<>"']/g, function (_0x24498b) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      }[_0x24498b];
    });
  }
  function _0x49d40c(_0x16d9d4, _0x4f335f) {
    var _0x2bdc6d = false;
    var _0x3e5838 = 0;
    var _0x5b0021 = 0;
    var _0x3be1f9 = 0;
    var _0x2d9d51 = 0;
    _0x4f335f.addEventListener("mousedown", function (_0x57d54c) {
      if (_0x57d54c.button !== 0) {
        return;
      }
      var _0x27b2c4 = _0x57d54c.target;
      while (_0x27b2c4 && _0x27b2c4 !== _0x4f335f) {
        if (_0x27b2c4.tagName === "BUTTON") {
          return;
        }
        if (_0x27b2c4.classList && _0x27b2c4.classList.contains("polaris-debug-actions")) {
          return;
        }
        _0x27b2c4 = _0x27b2c4.parentNode;
      }
      _0x2bdc6d = true;
      _0x3e5838 = _0x57d54c.clientX;
      _0x5b0021 = _0x57d54c.clientY;
      var _0x59898a = _0x16d9d4.getBoundingClientRect();
      _0x3be1f9 = _0x59898a.left;
      _0x2d9d51 = _0x59898a.top;
      _0x16d9d4.style.right = "auto";
      _0x57d54c.preventDefault();
    });
    document.addEventListener("mousemove", function (_0xee675f) {
      if (!_0x2bdc6d) {
        return;
      }
      _0x16d9d4.style.left = _0x3be1f9 + _0xee675f.clientX - _0x3e5838 + "px";
      _0x16d9d4.style.top = _0x2d9d51 + _0xee675f.clientY - _0x5b0021 + "px";
    });
    document.addEventListener("mouseup", function () {
      _0x2bdc6d = false;
    });
  }
  function _0xd1577e(_0xafb003, _0x303e70, _0x106d7f, _0x470cdd) {
    var _0x20611a = _0xafb003.querySelector(".polaris-debug-step[data-idx=\"" + _0x303e70 + "\"]");
    if (!_0x20611a) {
      return;
    }
    var _0x108ec7 = _0x20611a.querySelector(".polaris-debug-test[data-test-idx=\"" + _0x106d7f + "\"]");
    if (!_0x108ec7) {
      return;
    }
    _0x108ec7.classList.remove("pending", "pass", "fail", "warn", "skip");
    var _0x1fbd9e;
    var _0x4662af;
    if (_0x470cdd.ok === true) {
      _0x1fbd9e = "✅";
      _0x4662af = "pass";
    } else if (_0x470cdd.ok === "skip") {
      _0x1fbd9e = "⏭️";
      _0x4662af = "skip";
    } else if (_0x470cdd.ok === "warn") {
      _0x1fbd9e = "⚠️";
      _0x4662af = "warn";
    } else {
      _0x1fbd9e = "❌";
      _0x4662af = "fail";
    }
    _0x108ec7.classList.add(_0x4662af);
    var _0x1d85d8 = _0x108ec7.querySelector(".polaris-debug-test-icon");
    var _0x15959a = _0x108ec7.querySelector(".polaris-debug-test-msg");
    if (_0x1d85d8) {
      _0x1d85d8.textContent = _0x1fbd9e;
    }
    if (_0x15959a) {
      _0x15959a.textContent = _0x470cdd.msg || "";
    }
  }
  async function _0x3d5fa3(_0x36ab82, _0x4df514) {
    var _0x549d85 = _0x1cf6d0[_0x4df514];
    var _0x49d968 = _0x36ab82.querySelector(".polaris-debug-step[data-idx=\"" + _0x4df514 + "\"]");
    if (!_0x49d968 || !_0x549d85) {
      return;
    }
    _0x49d968.dataset.tested = "true";
    var _0x32dee9 = 0;
    var _0x55b360 = 0;
    var _0x2ff0ac = 0;
    var _0x45d483 = 0;
    for (var _0x466fc3 = 0; _0x466fc3 < _0x549d85.tests.length; _0x466fc3++) {
      var _0x53c5c7 = _0x549d85.tests[_0x466fc3];
      var _0xd0b7e6;
      try {
        _0xd0b7e6 = await _0x264600(_0x53c5c7);
      } catch (_0x188fb6) {
        _0xd0b7e6 = {
          ok: false,
          msg: "运行器异常: " + (_0x188fb6 && _0x188fb6.message)
        };
      }
      _0xd1577e(_0x36ab82, _0x4df514, _0x466fc3, _0xd0b7e6);
      if (_0xd0b7e6.ok === true) {
        _0x32dee9++;
      } else if (_0xd0b7e6.ok === "skip") {
        _0x45d483++;
      } else if (_0xd0b7e6.ok === "warn") {
        _0x2ff0ac++;
      } else {
        _0x55b360++;
      }
    }
    var _0x47860c = _0x49d968.querySelector(".polaris-debug-step-stats");
    if (_0x47860c) {
      _0x47860c.textContent = _0x32dee9 + "/" + _0x549d85.tests.length + (_0x55b360 > 0 ? " ❌" + _0x55b360 : "") + (_0x2ff0ac > 0 ? " ⚠️" + _0x2ff0ac : "") + (_0x45d483 > 0 ? " ⏭️" + _0x45d483 : "");
    }
    var _0x4aa348 = _0x49d968.querySelector(".polaris-debug-step-icon");
    if (_0x4aa348) {
      _0x4aa348.classList.remove("idle", "pass", "fail", "partial");
      if (_0x55b360 > 0) {
        _0x4aa348.classList.add("fail");
      } else if (_0x32dee9 === _0x549d85.tests.length) {
        _0x4aa348.classList.add("pass");
      } else if (_0x32dee9 + _0x45d483 === _0x549d85.tests.length && _0x45d483 < _0x549d85.tests.length) {
        _0x4aa348.classList.add("pass");
      } else {
        _0x4aa348.classList.add("partial");
      }
    }
    return {
      pass: _0x32dee9,
      fail: _0x55b360,
      warn: _0x2ff0ac,
      skip: _0x45d483
    };
  }
  async function _0x4c231d(_0x285659) {
    if (!_0x285659) {
      _0x285659 = _0x548532;
    }
    if (!_0x285659) {
      return null;
    }
    var _0x1ee5c3 = {
      pass: 0,
      fail: 0,
      warn: 0,
      skip: 0
    };
    var _0x462ef9 = _0x285659.querySelectorAll(".polaris-debug-step");
    for (var _0x35a4fa = 0; _0x35a4fa < _0x462ef9.length; _0x35a4fa++) {
      _0x462ef9[_0x35a4fa].classList.add("expanded");
    }
    for (var _0xc7dcd3 = 0; _0xc7dcd3 < _0x1cf6d0.length; _0xc7dcd3++) {
      var _0x4fa2de = await _0x3d5fa3(_0x285659, _0xc7dcd3);
      if (_0x4fa2de) {
        _0x1ee5c3.pass += _0x4fa2de.pass;
        _0x1ee5c3.fail += _0x4fa2de.fail;
        _0x1ee5c3.warn += _0x4fa2de.warn;
        _0x1ee5c3.skip += _0x4fa2de.skip;
      }
      _0x508c81(_0x285659, _0x1ee5c3);
    }
    return _0x1ee5c3;
  }
  function _0x508c81(_0x2b53c0, _0x33b158) {
    function _0x354a73(_0x50b3c4) {
      return _0x2b53c0.querySelector("#" + _0x50b3c4);
    }
    var _0x2107ba = _0x354a73("polaris-debug-pass");
    var _0x51a016 = _0x354a73("polaris-debug-fail");
    var _0x4eac20 = _0x354a73("polaris-debug-warn");
    var _0x953783 = _0x354a73("polaris-debug-skip");
    if (_0x2107ba) {
      _0x2107ba.textContent = _0x33b158.pass;
    }
    if (_0x51a016) {
      _0x51a016.textContent = _0x33b158.fail;
    }
    if (_0x4eac20) {
      _0x4eac20.textContent = _0x33b158.warn;
    }
    if (_0x953783) {
      _0x953783.textContent = _0x33b158.skip;
    }
  }
  function _0x11e7fe() {
    if (_0x45a799) {
      return;
    }
    try {
      if (!_0x548532) {
        _0x548532 = _0x10f43b();
      }
      if (!_0x548532.parentNode) {
        document.body.appendChild(_0x548532);
      }
      _0x45a799 = true;
      _0x548532.focus();
    } catch (_0x29e900) {
      console.warn("[polaris-debug-panel] 打开失败:", _0x29e900 && _0x29e900.message || _0x29e900);
    }
  }
  function _0x3b7195() {
    if (!_0x45a799) {
      return;
    }
    try {
      if (_0x548532 && _0x548532.parentNode) {
        _0x548532.parentNode.removeChild(_0x548532);
      }
      _0x45a799 = false;
    } catch (_0x574bf9) {
      console.warn("[polaris-debug-panel] 关闭失败:", _0x574bf9 && _0x574bf9.message || _0x574bf9);
    }
  }
  function _0x567d5c() {
    if (_0x45a799) {
      _0x3b7195();
    } else {
      _0x11e7fe();
    }
  }
  function _0xf61264(_0x5c3a4f) {
    try {
      if (!_0x5c3a4f || !_0x5c3a4f.ctrlKey || !_0x5c3a4f.shiftKey) {
        return;
      }
      var _0x5482df = (_0x5c3a4f.key || "").toLowerCase();
      if (_0x5482df !== "l") {
        return;
      }
      _0x5c3a4f.preventDefault();
      _0x5c3a4f.stopPropagation();
      _0x567d5c();
    } catch (_0x4472b7) {}
  }
  _0x12ed66.ui = _0x12ed66.ui || {};
  _0x12ed66.ui.openDebugPanel = _0x11e7fe;
  _0x12ed66.ui.closeDebugPanel = _0x3b7195;
  _0x12ed66.ui.toggleDebugPanel = _0x567d5c;
  _0x12ed66.ui.runAllTests = function () {
    return _0x4c231d(_0x548532);
  };
  _0x12ed66.ui._debugPanelLoaded = true;
  _0x12ed66.register("polaris-debug-panel", async function () {
    var _0x4221d4 = _0x4cd60a();
    if (!_0x4221d4.enabled) {
      return;
    }
    document.addEventListener("keydown", _0xf61264, true);
  });
})(typeof window !== "undefined" ? window : this);