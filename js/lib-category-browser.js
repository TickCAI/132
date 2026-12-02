/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/lib-category-browser.js
 * 全局导出: lcbApplyCategoryOrder, __lcbErrToastAt, _kopServerSortField, libCurrentSortOrder, _kopApplyClientSort, cvFetchBoxsets, cvFetchBoxsetChildren, cvBuildImageUrl, lcbClearZhLogoCache, lcbFetchZhLogo, _lcbTmdbEnrichCache, pwGetRematchOverride, pwDisambiguateMatch, __LcbPagerApply
 * DOM 锚点: #libCategoryBrowserContent, #libCategoryBrowser, #libAtvCategoryScroll, #lcbSheetSortBtn, #lcbSheetSortWrapper, #lcbBoxsetSortBtn, #lcbBoxsetSortWrapper
 * 中文文案: 电影, 剧集, 音乐, 视频, 合集, 书籍, 媒体库, 全部, [V4动态Genre] ✓, 命中磁盘缓存, 个类型, 从服务器获取
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function libCategoryBrowserInit() {
  'use strict';

  var _0x24707b = 30;
  var _0x7bedbb = 3;
  var _0x482528 = [720, 900, 1200, 1600, 2000];
  var _0x2a6cf4 = false;
  var _0x47d9f9 = false;
  var _0x4b6e32 = null;
  var _0x2b02a7 = 0;
  var _0x502e98 = 0;
  var _0x48723b = false;
  var _0x4a98c8 = {};
  var _0x2de5e4 = {
    movies: {
      defaultLabel: "电影",
      cardType: "movie"
    },
    tvshows: {
      defaultLabel: "剧集",
      cardType: "tv"
    },
    music: {
      defaultLabel: "音乐",
      cardType: "movie"
    },
    musicvideos: {
      defaultLabel: "MV",
      cardType: "movie"
    },
    homevideos: {
      defaultLabel: "视频",
      cardType: "movie"
    },
    boxsets: {
      defaultLabel: "合集",
      cardType: "movie"
    },
    books: {
      defaultLabel: "书籍",
      cardType: "movie"
    },
    mixed: {
      defaultLabel: "媒体库",
      cardType: "movie"
    }
  };
  function _0x12380e(_0x4b25d4, _0x3d7add) {
    var _0x43097f = "";
    if (_0x3d7add === "plex") {
      var _0x28447f = (_0x4b25d4.type || _0x4b25d4._plexType || "").toLowerCase();
      var _0x3c65c2 = (_0x4b25d4.agent || "").toLowerCase();
      if (_0x28447f === "movie" && _0x3c65c2.indexOf("agents.none") >= 0) {
        return "homevideos";
      }
      var _0x3dce79 = {
        movie: "movies",
        show: "tvshows",
        artist: "music",
        photo: "homevideos"
      };
      _0x43097f = _0x3dce79[_0x28447f] || _0x28447f || "mixed";
    } else if (_0x3d7add === "feiniu") {
      var _0x732828 = (_0x4b25d4.type || "").toLowerCase();
      if (_0x732828 === "movie" || _0x732828 === "movies") {
        _0x43097f = "movies";
      } else if (_0x732828 === "tv" || _0x732828 === "tvshows" || _0x732828 === "series") {
        _0x43097f = "tvshows";
      } else {
        _0x43097f = _0x732828 || "mixed";
      }
    } else {
      _0x43097f = (_0x4b25d4.CollectionType || _0x4b25d4.collectionType || "").toLowerCase().trim();
    }
    if (!_0x43097f && window.EmbyCompat && typeof window.EmbyCompat.inferCollectionType === "function") {
      _0x43097f = window.EmbyCompat.inferCollectionType(_0x4b25d4, "mixed");
    }
    return _0x43097f || "mixed";
  }
  function _0x70f30(_0x1bb94e) {
    var _0x475e14 = {
      movies: [{
        label: "全部",
        genre: ""
      }, {
        label: "动作",
        genre: "动作"
      }, {
        label: "喜剧",
        genre: "喜剧"
      }, {
        label: "爱情",
        genre: "爱情"
      }, {
        label: "科幻",
        genre: "科幻"
      }, {
        label: "悬疑",
        genre: "悬疑"
      }, {
        label: "惊悚",
        genre: "惊悚"
      }, {
        label: "恐怖",
        genre: "恐怖"
      }, {
        label: "犯罪",
        genre: "犯罪"
      }, {
        label: "战争",
        genre: "战争"
      }, {
        label: "动画",
        genre: "动画"
      }, {
        label: "奇幻",
        genre: "奇幻"
      }, {
        label: "冒险",
        genre: "冒险"
      }, {
        label: "剧情",
        genre: "剧情"
      }, {
        label: "家庭",
        genre: "家庭"
      }, {
        label: "纪录",
        genre: "纪录"
      }, {
        label: "历史",
        genre: "历史"
      }],
      tvshows: [{
        label: "全部",
        genre: ""
      }, {
        label: "剧情",
        genre: "剧情"
      }, {
        label: "喜剧",
        genre: "喜剧"
      }, {
        label: "爱情",
        genre: "爱情"
      }, {
        label: "悬疑",
        genre: "悬疑"
      }, {
        label: "犯罪",
        genre: "犯罪"
      }, {
        label: "动作冒险",
        genre: "动作冒险"
      }, {
        label: "科幻奇幻",
        genre: "科幻奇幻"
      }, {
        label: "家庭",
        genre: "家庭"
      }, {
        label: "纪录",
        genre: "纪录"
      }, {
        label: "动画",
        genre: "动画"
      }]
    };
    return _0x475e14[_0x1bb94e] || [];
  }
  var _0x109fe3 = _0x70f30;
  var _0x25bb10 = {};
  var _0x4588af = Promise.resolve();
  async function _0x1cbeb0(_0x288ab6, _0x251381, _0x8cb6cc) {
    var _0x190f16 = _0x8cb6cc || _0x1e9210(null);
    if (!_0x190f16 || !_0x288ab6) {
      return _0x70f30(_0x251381);
    }
    var _0x2e7bf7 = _0x190f16.server;
    var _0x10a3ab = _0x190f16.token;
    var _0xc99b6b = _0x1330cb(_0x2e7bf7) + "|" + String(_0x288ab6);
    if (_0x25bb10[_0xc99b6b]) {
      return _0x25bb10[_0xc99b6b];
    }
    var _0x40b1f5 = "srv_" + _0x1330cb(_0x2e7bf7);
    if (typeof window.CinemaCache !== "undefined" && CinemaCache.read) {
      try {
        var _0x38456f = await CinemaCache.read("cinema_lcb_genres.json", _0x40b1f5 + "_" + _0x288ab6);
        if (!_0x190f16.isCurrent()) {
          return _0x70f30(_0x251381);
        }
        if (_0x38456f && Array.isArray(_0x38456f) && _0x38456f.length > 0) {
          _0x25bb10[_0xc99b6b] = _0x38456f;
          console.log("[V4动态Genre] ✓", _0x288ab6, "命中磁盘缓存", _0x38456f.length - 1, "个类型");
          return _0x38456f;
        }
      } catch (_0x39ad3) {}
    }
    var _0x5ba740 = _0x190f16.type;
    try {
      var _0x22ffa3 = [];
      if (_0x5ba740 === "plex") {
        var _0x1fee97 = await (window.pwServerFetch || fetch)(_0x2e7bf7.url + "/library/sections/" + _0x288ab6 + "/genre?X-Plex-Token=" + _0x10a3ab, {
          headers: {
            Accept: "application/json",
            "X-Plex-Token": _0x10a3ab
          },
          signal: _0x190f16.signal,
          polarisRequest: _0x190f16.polarisRequest
        });
        if (_0x1fee97.ok) {
          var _0xf649f = await _0x1fee97.json();
          var _0x50fc3d = _0xf649f.MediaContainer && _0xf649f.MediaContainer.Directory || [];
          _0x22ffa3 = _0x50fc3d.map(function (_0xb1dc36) {
            return {
              label: _0xb1dc36.title || _0xb1dc36.tag,
              genre: _0xb1dc36.title || _0xb1dc36.tag
            };
          });
        }
      } else {
        var _0x1fee97 = await (window.pwServerFetch || fetch)(_0x2e7bf7.url + "/Genres?ParentId=" + _0x288ab6 + "&api_key=" + _0x10a3ab, {
          headers: {
            "X-Emby-Token": _0x10a3ab
          },
          signal: _0x190f16.signal,
          polarisRequest: _0x190f16.polarisRequest
        });
        if (_0x1fee97.ok) {
          var _0xf649f = await _0x1fee97.json();
          var _0x35b793 = _0xf649f.Items || [];
          _0x22ffa3 = _0x35b793.map(function (_0x196439) {
            return {
              label: _0x196439.Name,
              genre: _0x196439.Name
            };
          });
        }
      }
      if (_0x22ffa3.length > 0) {
        if (!_0x190f16.isCurrent()) {
          return _0x70f30(_0x251381);
        }
        _0x22ffa3.unshift({
          label: "全部",
          genre: ""
        });
        _0x25bb10[_0xc99b6b] = _0x22ffa3;
        if (typeof window.CinemaCache !== "undefined" && CinemaCache.write) {
          _0x4588af = _0x4588af.then(function () {
            return CinemaCache.write("cinema_lcb_genres.json", _0x22ffa3, _0x40b1f5 + "_" + _0x288ab6);
          }).catch(function () {});
        }
        console.log("[V4动态Genre] ✓", _0x288ab6, "从服务器获取", _0x22ffa3.length - 1, "个类型");
        return _0x22ffa3;
      }
    } catch (_0x55c7ba) {
      if (_0x190f16.signal && _0x190f16.signal.aborted) {
        return _0x70f30(_0x251381);
      }
      console.warn("[V4动态Genre] 获取失败，降级使用静态列表:", _0x55c7ba.message);
    }
    var _0x345b0d = _0x70f30(_0x251381);
    _0x25bb10[_0xc99b6b] = _0x345b0d;
    return _0x345b0d;
  }
  var _0x453d49 = ["playlists", "livetv", "channels", "trailers", "music", "books", "photos"];
  function _0x49c60b(_0x1175ae) {
    return _0x453d49.indexOf(_0x1175ae) < 0;
  }
  function _0xfef382(_0x49ac89) {
    if (_0x49ac89 === "tvshows") {
      return "tv";
    } else {
      return "movie";
    }
  }
  var _0x4ade34 = null;
  var _0x106e24 = "";
  var _0x2bdec5 = "";
  var _0x287937 = {};
  function _0x3a7d30() {
    try {
      var _0x2c2841 = window.EmbyConnectionManager;
      var _0x59015e = _0x2c2841 && typeof _0x2c2841.getConnectionInfo === "function" ? _0x2c2841.getConnectionInfo() : null;
      if (!_0x59015e || !_0x59015e.serverUrl || !_0x59015e.accessToken) {
        return null;
      }
      return Object.assign({}, _0x59015e.serverInfo || {}, {
        url: _0x59015e.serverUrl,
        accessToken: _0x59015e.accessToken,
        userId: _0x59015e.userId || "",
        identityScope: _0x59015e.identityScope || _0x59015e.serverUrl,
        type: _0x59015e.serverType || "emby",
        compatMode: _0x59015e.compatMode || _0x59015e.serverFlavor || null,
        serverFlavor: _0x59015e.serverFlavor || _0x59015e.compatMode || null
      });
    } catch (_0x68b970) {
      return null;
    }
  }
  function _0x4e398b() {
    var _0x551bed = _0x4ade34 || _0x3a7d30();
    if (!_0x551bed || !_0x551bed.url || !_0x551bed.accessToken) {
      return null;
    }
    return Object.assign({}, _0x551bed, {
      identityScope: _0x551bed.identityScope || _0x551bed.userId || _0x551bed.url,
      type: _0x551bed.type || "emby"
    });
  }
  function _0x4a96e0() {
    return _0x4e398b();
  }
  function _0x4630c0() {
    var _0x434dfb = _0x4e398b();
    return _0x434dfb && _0x434dfb.accessToken;
  }
  function _0x37a446() {
    var _0x5e711b = _0x4e398b();
    if (_0x5e711b) {
      return _0x5e711b.userId || "";
    } else {
      return "";
    }
  }
  function _0x51eff3() {
    var _0x4f721c = _0x4e398b();
    if (_0x4f721c) {
      return _0x4f721c.type || "emby";
    } else {
      return "emby";
    }
  }
  function _0x2f2505(_0x2d225e, _0x4c379f) {
    var _0x121527 = new AbortController();
    var _0x26bc94 = null;
    if (_0x2d225e) {
      if (_0x2d225e.aborted) {
        _0x121527.abort();
      } else {
        _0x2d225e.addEventListener("abort", function () {
          _0x121527.abort();
        }, {
          once: true
        });
      }
    }
    if (!_0x121527.signal.aborted && Number(_0x4c379f) > 0) {
      _0x26bc94 = setTimeout(function () {
        _0x121527.abort();
      }, Number(_0x4c379f));
      _0x121527.signal.addEventListener("abort", function () {
        clearTimeout(_0x26bc94);
      }, {
        once: true
      });
    }
    return _0x121527.signal;
  }
  function _0x201146(_0x4915e6) {
    var _0x35b29c = 2166136261;
    for (var _0x495b43 = 0; _0x495b43 < _0x4915e6.length; _0x495b43++) {
      _0x35b29c ^= _0x4915e6.charCodeAt(_0x495b43);
      _0x35b29c = Math.imul(_0x35b29c, 16777619);
    }
    return (_0x35b29c >>> 0).toString(16);
  }
  function _0x1330cb(_0xccfad2) {
    var _0x1ccdcf = [String(_0xccfad2 && _0xccfad2.type || "emby").toLowerCase(), String(_0xccfad2 && _0xccfad2.url || "").replace(/\/+$/, "").toLowerCase(), String(_0xccfad2 && (_0xccfad2.identityScope || _0xccfad2.userId) || "")].join("|");
    var _0x163d45 = String(_0xccfad2 && (_0xccfad2.accessToken || _0xccfad2.token) || "");
    return _0x201146(_0x1ccdcf) + "~c" + _0x201146(_0x163d45);
  }
  function _0x1e9210(_0x29ebb2, _0x1bb2ea) {
    var _0x317654 = _0x4e398b();
    if (!_0x317654) {
      return null;
    }
    var _0x15c593 = _0x317654.accessToken;
    return {
      server: _0x317654,
      token: _0x15c593,
      type: _0x317654.type || "emby",
      signal: _0x29ebb2 || null,
      polarisRequest: {
        priority: "foreground",
        timeoutMs: 8000,
        retryTransient: true
      },
      isCurrent: typeof _0x1bb2ea === "function" ? _0x1bb2ea : function () {
        return !_0x29ebb2 || !_0x29ebb2.aborted;
      }
    };
  }
  function _0x4a412f(_0x5d8606, _0x32c34b) {
    var _0x1e270a = _0x5d8606 && _0x5d8606.polarisRequest ? _0x5d8606.polarisRequest : {};
    var _0x172cbd = Number(_0x1e270a.timeoutMs);
    return {
      priority: _0x1e270a.priority || _0x32c34b || "normal",
      timeoutMs: Number.isFinite(_0x172cbd) && _0x172cbd > 0 ? Math.min(_0x172cbd, 10000) : 10000,
      retryTransient: false
    };
  }
  function _0x34382d(_0x4fd7c2, _0x47a4be) {
    if (!_0x4fd7c2 || !_0x4fd7c2.server) {
      return "";
    }
    return "srv_" + _0x1330cb(_0x4fd7c2.server) + "_" + String(_0x47a4be || "").replace(/[^a-zA-Z0-9_-]/g, "_");
  }
  function _0x91d4cd(_0x4bb8a3) {
    var _0x21a22f = _0x4bb8a3 ? 5 : 4;
    try {
      var _0x491055 = _0x4bb8a3 ? "--lcb-cols-port" : "--lcb-cols-land";
      var _0x5f1e73 = parseInt(window.getComputedStyle(document.body).getPropertyValue(_0x491055), 10);
      if (Number.isFinite(_0x5f1e73) && _0x5f1e73 >= 1 && _0x5f1e73 <= 12) {
        return _0x5f1e73;
      }
    } catch (_0x54e1a3) {}
    return _0x21a22f;
  }
  function _0x21afa2(_0x5e50f7) {
    var _0x25a478 = _0x5e50f7 === "poster";
    var _0xc75304 = Math.max(320, Number(window.innerWidth) || 1920);
    var _0x4579ed = _0x91d4cd(_0x25a478);
    var _0xa23d58 = Math.min(240, Math.max(96, _0xc75304 * 0.08));
    var _0x4c815e = Math.max(140, (_0xc75304 - _0xa23d58 - Math.max(0, _0x4579ed - 1) * 16) / _0x4579ed);
    var _0x3de7cf = _0x25a478 ? _0x4c815e * 1.5 : _0x4c815e;
    var _0x32ed28 = Math.min(3, Math.max(1, Number(window.devicePixelRatio) || 1));
    var _0x1a7dfa = Math.max(_0x25a478 ? 720 : 780, Math.ceil(_0x3de7cf * _0x32ed28));
    for (var _0x4d2f57 = 0; _0x4d2f57 < _0x482528.length; _0x4d2f57++) {
      if (_0x1a7dfa <= _0x482528[_0x4d2f57]) {
        return _0x482528[_0x4d2f57];
      }
    }
    return _0x482528[_0x482528.length - 1];
  }
  function _0x21ba8f() {
    var _0x4645b2 = !!document.body && !!document.body.classList.contains("lib-portrait-mode");
    return _0x91d4cd(_0x4645b2);
  }
  function _0x4dd797(_0x257caf) {
    var _0x3f4b47 = "";
    for (var _0x2cdce9 = 0; _0x2cdce9 < _0x257caf; _0x2cdce9++) {
      _0x3f4b47 += "<div class=\"lcb-sk-card\"></div>";
    }
    return "<div class=\"lcb-sk-section\"><div class=\"lcb-sk-title\"></div><div class=\"lcb-sk-grid\">" + _0x3f4b47 + "</div></div>";
  }
  function _0x790f8f() {
    var _0x3de5b0 = _0x4a96e0() || {};
    return {
      url: _0x3de5b0.url || "",
      name: _0x3de5b0.name || "",
      type: _0x51eff3(),
      userId: _0x37a446()
    };
  }
  var _0x51d90a = ["data-lcb-b", "data-lcb-sec-ui-b", "data-lcb-zh-logo-tried"];
  function _0x39b4fc(_0x148d90) {
    if (!_0x148d90 || !_0x148d90.querySelectorAll) {
      return;
    }
    for (var _0x1c744b = 0; _0x1c744b < _0x51d90a.length; _0x1c744b++) {
      var _0x2471df = _0x51d90a[_0x1c744b];
      var _0x3fa22e = _0x148d90.querySelectorAll("[" + _0x2471df + "]");
      for (var _0x5e4816 = 0; _0x5e4816 < _0x3fa22e.length; _0x5e4816++) {
        _0x3fa22e[_0x5e4816].removeAttribute(_0x2471df);
      }
    }
  }
  function _0x184fc9(_0x53ae24) {
    var _0x42a77c = _0x53ae24.cloneNode(true);
    _0x39b4fc(_0x42a77c);
    return _0x42a77c.innerHTML;
  }
  function _0x39f1ac(_0x28f2b0, _0x597078) {
    try {
      if (!_0x28f2b0 || !Array.isArray(_0x28f2b0.ids) || !window.PolarisCategoryOrder) {
        return false;
      }
      var _0x35df87 = _0x790f8f();
      if (!_0x35df87.url || window.PolarisCategoryOrder.namespace(_0x35df87) !== _0x28f2b0.namespace) {
        return false;
      }
      var _0x4c78a2 = document.getElementById("libCategoryBrowserContent");
      if (!_0x4c78a2) {
        return false;
      }
      var _0x4c32c7 = Array.prototype.slice.call(_0x4c78a2.children).filter(function (_0x2bb0e5) {
        return _0x2bb0e5 && _0x2bb0e5.classList && _0x2bb0e5.classList.contains("lcb-section");
      });
      if (!_0x4c32c7.length) {
        return false;
      }
      var _0x5d40d8 = document.querySelector(".lib-actions-right");
      var _0x139c00 = document.getElementById("libCategoryBrowser");
      if (_0x5d40d8 && _0x139c00 && _0x5d40d8.closest("#libCategoryBrowserContent")) {
        _0x139c00.insertBefore(_0x5d40d8, _0x4c78a2);
      }
      var _0x3fcb65 = Object.create(null);
      _0x4c32c7.forEach(function (_0x142941) {
        var _0x304e0b = String(_0x142941.dataset.libId || "");
        if (_0x304e0b && !_0x3fcb65[_0x304e0b]) {
          _0x3fcb65[_0x304e0b] = _0x142941;
        }
      });
      _0x28f2b0.ids.forEach(function (_0x4e9f06) {
        var _0x40b094 = _0x3fcb65[String(_0x4e9f06 || "")];
        if (_0x40b094) {
          _0x4c78a2.appendChild(_0x40b094);
        }
      });
      _0x4c32c7.forEach(function (_0x119ea8) {
        if (_0x28f2b0.ids.indexOf(String(_0x119ea8.dataset.libId || "")) < 0) {
          _0x4c78a2.appendChild(_0x119ea8);
        }
      });
      var _0x1ab738 = _0x184fc9(_0x4c78a2);
      var _0x360b9d = _0x1e9210(null);
      var _0x53547b = _0x360b9d ? "srv_" + _0x1330cb(_0x360b9d.server) : "";
      try {
        _0x287937[_0x53547b] = {
          version: _0x7bedbb,
          html: _0x1ab738,
          libMap: _0x4a98c8
        };
      } catch (_0x3c6c81) {}
      if (_0x597078 !== false && typeof CinemaCache !== "undefined" && CinemaCache.write) {
        try {
          CinemaCache.write("cinema_lcb_cache.json", {
            version: _0x7bedbb,
            html: _0x1ab738,
            libMap: _0x4a98c8
          }, _0x53547b);
        } catch (_0x4de59c) {}
      }
      var _0x50577c = _0x4c78a2.querySelector(".lcb-section-title");
      if (_0x50577c && _0x5d40d8) {
        _0x50577c.appendChild(_0x5d40d8);
      }
      return true;
    } catch (_0x5ce951) {
      console.warn("[分类整理] LCB节点重排失败:", _0x5ce951 && _0x5ce951.message);
      return false;
    }
  }
  function _0xe3fbdd(_0x195e5d) {
    try {
      if (!window.PolarisCategoryOrder) {
        return false;
      }
      var _0x32ca70 = _0x790f8f();
      var _0x262e23 = window.PolarisCategoryOrder.getOrder(_0x32ca70);
      if (!_0x262e23.length) {
        return false;
      }
      return _0x39f1ac({
        namespace: window.PolarisCategoryOrder.namespace(_0x32ca70),
        ids: _0x262e23
      }, _0x195e5d);
    } catch (_0x41b970) {
      return false;
    }
  }
  window.addEventListener("polaris-category-order-changed", function (_0x5abcb4) {
    _0x39f1ac(_0x5abcb4 && _0x5abcb4.detail, true);
  });
  window.lcbApplyCategoryOrder = _0x39f1ac;
  async function _0x363c9f(_0x8a3c64) {
    var _0x3d2b91 = _0x8a3c64 || _0x1e9210(null);
    if (!_0x3d2b91) {
      return [];
    }
    var _0x8ecd79 = _0x3d2b91.server;
    var _0x3c98d0 = _0x3d2b91.token;
    var _0x8b6527 = _0x3d2b91.type;
    try {
      if (_0x8b6527 === "plex") {
        var _0x731d8c = await (window.pwServerFetch || fetch)(_0x8ecd79.url + "/library/sections?X-Plex-Token=" + _0x3c98d0, {
          headers: {
            Accept: "application/json",
            "X-Plex-Token": _0x3c98d0
          },
          signal: _0x3d2b91.signal,
          polarisRequest: _0x3d2b91.polarisRequest
        });
        if (!_0x731d8c.ok) {
          return [];
        }
        var _0x3d48b8 = await _0x731d8c.json();
        var _0x84e4ff = _0x3d48b8.MediaContainer && _0x3d48b8.MediaContainer.Directory || [];
        return _0x84e4ff.map(function (_0x3fad5b) {
          var _0x54e7cf = _0x12380e(_0x3fad5b, "plex");
          return {
            Id: _0x3fad5b.key,
            Name: _0x3fad5b.title,
            CollectionType: _0x54e7cf,
            _ct: _0x54e7cf,
            _plexType: _0x3fad5b.type
          };
        });
      }
      if (_0x8b6527 === "feiniu") {
        try {
          var _0x731d8c = await (window.pwServerFetch || fetch)(_0x8ecd79.url + "/v/api/v1/library/list", {
            headers: {
              Accept: "application/json",
              Authorization: "Bearer " + _0x3c98d0
            },
            signal: _0x3d2b91.signal,
            polarisRequest: _0x3d2b91.polarisRequest
          });
          if (_0x731d8c.ok) {
            var _0x3d48b8 = await _0x731d8c.json();
            var _0x5e4c8d = _0x3d48b8.data || _0x3d48b8.list || [];
            return _0x5e4c8d.map(function (_0x304fbe) {
              var _0x41c451 = _0x12380e(_0x304fbe, "feiniu");
              return {
                Id: _0x304fbe.id || _0x304fbe.libraryId,
                Name: _0x304fbe.name || _0x304fbe.title,
                CollectionType: _0x41c451,
                _ct: _0x41c451
              };
            });
          }
        } catch (_0x307ba4) {
          if (!_0x3d2b91.signal || !_0x3d2b91.signal.aborted) {
            try {
              var _0x4fd58a = Date.now();
              if (!window.__lcbErrToastAt || _0x4fd58a - window.__lcbErrToastAt > 30000) {
                window.__lcbErrToastAt = _0x4fd58a;
                if (window._showToast) {
                  window._showToast("媒体库分类加载失败(网络/服务器超时)", "⚠️");
                }
              }
              console.warn("[分类浏览器] 飞牛媒体库列表请求失败:", _0x307ba4 && _0x307ba4.message);
            } catch (_0x478cb3) {}
          }
        }
        return [];
      }
      var _0x1972f5 = window.EmbyCompat && typeof window.EmbyCompat.resolveUserId === "function" ? await window.EmbyCompat.resolveUserId(_0x8ecd79, {
        signal: _0x3d2b91.signal,
        polarisRequest: _0x3d2b91.polarisRequest
      }) : "";
      var _0xda4f50 = _0x1972f5 ? _0x8ecd79.url + "/Users/" + encodeURIComponent(_0x1972f5) + "/Views?Fields=CollectionType&api_key=" + encodeURIComponent(_0x3c98d0) : _0x8ecd79.url + "/Library/VirtualFolders?api_key=" + encodeURIComponent(_0x3c98d0);
      var _0x731d8c = await (window.pwServerFetch || fetch)(_0xda4f50, {
        headers: {
          "X-Emby-Token": _0x3c98d0
        },
        signal: _0x3d2b91.signal,
        polarisRequest: _0x3d2b91.polarisRequest
      });
      if (!_0x731d8c.ok && _0x1972f5 && (_0x731d8c.status === 404 || _0x731d8c.status === 405)) {
        _0xda4f50 = _0x8ecd79.url + "/Library/VirtualFolders?api_key=" + encodeURIComponent(_0x3c98d0);
        _0x731d8c = await (window.pwServerFetch || fetch)(_0xda4f50, {
          headers: {
            "X-Emby-Token": _0x3c98d0
          },
          signal: _0x3d2b91.signal,
          polarisRequest: _0x3d2b91.polarisRequest
        });
      }
      if (!_0x731d8c.ok) {
        return [];
      }
      var _0x3d48b8 = await _0x731d8c.json();
      var _0x5aa1bf = _0x3d48b8.Items || _0x3d48b8 || [];
      if (!Array.isArray(_0x5aa1bf)) {
        _0x5aa1bf = [];
      }
      _0x5aa1bf.forEach(function (_0x80ad29) {
        _0x80ad29._ct = _0x12380e(_0x80ad29, "emby");
      });
      return _0x5aa1bf;
    } catch (_0x4202da) {
      if (_0x3d2b91.signal && _0x3d2b91.signal.aborted) {
        return [];
      }
      try {
        var _0x28670a = Date.now();
        if (!window.__lcbErrToastAt || _0x28670a - window.__lcbErrToastAt > 30000) {
          window.__lcbErrToastAt = _0x28670a;
          if (window._showToast) {
            window._showToast("媒体库分类加载失败(网络/服务器超时)", "⚠️");
          }
        }
      } catch (_0x31badb) {}
      return [];
    }
  }
  function _0x5f5d49() {
    var _0x558356 = [];
    _0x558356.__lcbFailed = true;
    return _0x558356;
  }
  async function _0x3c43b7(_0x52a29e, _0x5d01f0, _0x44ccbf, _0x3f7bb5, _0x5ebb2f) {
    var _0x5639aa = _0x5ebb2f || _0x1e9210(null);
    if (!_0x5639aa || !_0x52a29e) {
      return [];
    }
    var _0x28e988 = _0x5639aa.server;
    var _0x3bf213 = _0x5639aa.token;
    var _0x440c56 = _0x5639aa.type;
    try {
      if (_0x440c56 === "plex") {
        var _0x4df558 = _0x28e988.url + "/library/sections/" + _0x52a29e + "/all?X-Plex-Container-Start=" + (_0x3f7bb5 || 0) + "&X-Plex-Container-Size=" + _0x5d01f0 + "&X-Plex-Token=" + _0x3bf213;
        var _0xa1a162 = Array.isArray(_0x44ccbf) ? _0x44ccbf.filter(Boolean) : _0x44ccbf ? [_0x44ccbf] : [];
        _0xa1a162.forEach(function (_0x404f26) {
          _0x4df558 += "&genre=" + encodeURIComponent(_0x404f26);
        });
        var _0x2c9d7b = {
          ProductionYear: "year",
          DateCreated: "addedAt",
          SortName: "titleSort",
          CommunityRating: "rating",
          Random: "random",
          DatePlayed: "lastViewedAt",
          PlayCount: "viewCount",
          PremiereDate: "originallyAvailableAt",
          Runtime: "duration"
        };
        var _0x1937d5 = typeof window._kopServerSortField === "function" ? window._kopServerSortField(window.libCurrentSort) : window.libCurrentSort;
        var _0x357019 = _0x2c9d7b[_0x1937d5] || "addedAt";
        var _0x304a97 = window.libCurrentSortOrder === "Ascending" ? "asc" : "desc";
        _0x4df558 += _0x357019 === "random" ? "&sort=random" : "&sort=" + _0x357019 + ":" + _0x304a97;
        var _0x310ab1 = await (window.pwServerFetch || fetch)(_0x4df558, {
          headers: {
            Accept: "application/json",
            "X-Plex-Token": _0x3bf213
          },
          signal: _0x5639aa.signal,
          polarisRequest: _0x5639aa.polarisRequest
        });
        if (!_0x310ab1.ok) {
          return _0x5f5d49();
        }
        var _0x744e6b = await _0x310ab1.json();
        var _0x1e1b94 = _0x744e6b.MediaContainer && _0x744e6b.MediaContainer.Metadata || [];
        return _0x1e1b94.map(function (_0x48aacc) {
          var _0x5adf4c = _0x48aacc.Media && _0x48aacc.Media[0];
          var _0x3c992f = [];
          if (_0x5adf4c && _0x5adf4c.Part && _0x5adf4c.Part[0] && _0x5adf4c.Part[0].Stream) {
            _0x3c992f = _0x5adf4c.Part[0].Stream.map(function (_0x5a795b) {
              return {
                Type: _0x5a795b.streamType === 1 ? "Video" : _0x5a795b.streamType === 2 ? "Audio" : "Subtitle",
                Height: _0x5a795b.height,
                Width: _0x5a795b.width,
                Codec: _0x5a795b.codec
              };
            });
          }
          return {
            Id: _0x48aacc.ratingKey,
            Name: _0x48aacc.title,
            ProductionYear: _0x48aacc.year,
            CommunityRating: _0x48aacc.rating,
            OfficialRating: _0x48aacc.contentRating || null,
            RunTimeTicks: _0x48aacc.duration ? _0x48aacc.duration * 10 : null,
            Type: _0x48aacc.type === "movie" ? "Movie" : "Series",
            Overview: _0x48aacc.summary || "",
            ImageTags: {
              Primary: _0x48aacc.thumb ? "plex" : ""
            },
            BackdropImageTags: _0x48aacc.art ? ["plex"] : [],
            MediaStreams: _0x3c992f,
            _plexThumb: _0x48aacc.thumb,
            _plexArt: _0x48aacc.art,
            _plexToken: _0x3bf213,
            _isPlex: true
          };
        });
      }
      if (_0x440c56 === "feiniu") {
        try {
          var _0x4df558 = _0x28e988.url + "/v/api/v1/media/list?libraryId=" + _0x52a29e + "&page=1&pageSize=" + _0x5d01f0;
          var _0x310ab1 = await (window.pwServerFetch || fetch)(_0x4df558, {
            headers: {
              Accept: "application/json",
              Authorization: "Bearer " + _0x3bf213
            },
            signal: _0x5639aa.signal,
            polarisRequest: _0x5639aa.polarisRequest
          });
          if (!_0x310ab1.ok) {
            return _0x5f5d49();
          }
          var _0x744e6b = await _0x310ab1.json();
          var _0x1e1b94 = _0x744e6b.data && _0x744e6b.data.list || _0x744e6b.list || [];
          return _0x1e1b94.map(function (_0x2cf24c) {
            return {
              Id: _0x2cf24c.id || _0x2cf24c.mediaId,
              Name: _0x2cf24c.title || _0x2cf24c.name,
              ProductionYear: _0x2cf24c.year,
              CommunityRating: _0x2cf24c.rating,
              Type: "Movie",
              ImageTags: {},
              BackdropImageTags: [],
              MediaStreams: [],
              Overview: _0x2cf24c.overview || _0x2cf24c.summary || _0x2cf24c.description || "",
              _feiniuPoster: _0x2cf24c.poster || _0x2cf24c.cover,
              _isFeiniu: true
            };
          });
        } catch (_0x3b40a4) {
          if (_0x5639aa.signal && _0x5639aa.signal.aborted) {
            return [];
          }
          return _0x5f5d49();
        }
      }
      var _0x18055e = window.libCurrentSort || "ProductionYear";
      if (typeof window._kopServerSortField === "function") {
        _0x18055e = window._kopServerSortField(_0x18055e);
      }
      var _0x3f7573 = window.libCurrentSortOrder || "Descending";
      var _0x57cc40 = {
        ParentId: _0x52a29e,
        SortBy: _0x18055e + ",SortName",
        SortOrder: _0x3f7573,
        Limit: _0x5d01f0,
        Recursive: true,
        StartIndex: _0x3f7bb5 || 0,
        Fields: "MediaStreams,MediaSources,Container,ProductionYear,ImageTags,BackdropImageTags,CommunityRating,OfficialRating,RunTimeTicks,Genres,ProviderIds,Overview",
        IncludeItemTypes: "Movie,Series,Video"
      };
      var _0x95d94d = Array.isArray(_0x44ccbf) ? _0x44ccbf.filter(Boolean).join("|") : _0x44ccbf || "";
      if (_0x95d94d) {
        _0x57cc40.Genres = _0x95d94d;
      }
      var _0x744e6b = window.EmbyCompat && window.EmbyCompat.fetchItems ? await window.EmbyCompat.fetchItems(_0x28e988, _0x57cc40, {
        signal: _0x5639aa.signal,
        polarisRequest: _0x5639aa.polarisRequest
      }) : null;
      if (!_0x744e6b) {
        if (_0x5639aa.signal && _0x5639aa.signal.aborted) {
          return [];
        }
        return _0x5f5d49();
      }
      var _0x354d37 = _0x744e6b && _0x744e6b.Items || [];
      if (typeof window._kopApplyClientSort === "function") {
        try {
          await window._kopApplyClientSort(_0x354d37, window.libCurrentSort, window.libCurrentSortOrder);
        } catch (_0x1864cf) {}
      }
      return _0x354d37;
    } catch (_0x2d9f0f) {
      if (_0x5639aa.signal && _0x5639aa.signal.aborted) {
        return [];
      }
      try {
        var _0x580a55 = Date.now();
        if (!window.__lcbErrToastAt || _0x580a55 - window.__lcbErrToastAt > 30000) {
          window.__lcbErrToastAt = _0x580a55;
          if (window._showToast) {
            window._showToast("媒体库内容加载失败(网络/服务器超时)", "⚠️");
          }
        }
      } catch (_0xdb5648) {}
      return _0x5f5d49();
    }
  }
  var _0x477c96 = 240;
  var _0x33b0f4 = 240;
  async function _0x4996d7(_0x57dccc, _0x300267) {
    var _0x2d7acc = _0x300267 || _0x1e9210(null);
    if (!_0x2d7acc || !_0x57dccc) {
      return [];
    }
    var _0x358599 = _0x2d7acc.server;
    var _0x1472f5 = _0x2d7acc.token;
    var _0x6bbc3f = String(_0x2d7acc.type || "emby").toLowerCase();
    var _0x178fa6 = _0x2f2505(_0x2d7acc.signal, 12000);
    var _0x4c23f6 = _0x4a412f(_0x2d7acc, "foreground");
    try {
      if (_0x6bbc3f === "plex") {
        var _0x161338 = _0x358599.url + "/library/sections/" + encodeURIComponent(_0x57dccc) + "/collections?X-Plex-Container-Start=0&X-Plex-Container-Size=" + _0x477c96 + "&X-Plex-Token=" + encodeURIComponent(_0x1472f5);
        var _0x140515 = await (window.pwServerFetch || fetch)(_0x161338, {
          headers: {
            Accept: "application/json",
            "X-Plex-Token": _0x1472f5
          },
          signal: _0x178fa6,
          polarisRequest: _0x4c23f6
        });
        if (!_0x140515.ok) {
          return [];
        }
        var _0x19d314 = await _0x140515.json();
        var _0x29a1eb = _0x19d314.MediaContainer && _0x19d314.MediaContainer.Metadata || [];
        return _0x29a1eb.slice(0, _0x477c96).map(function (_0x2e9bf3) {
          return {
            Id: _0x2e9bf3.ratingKey,
            Name: _0x2e9bf3.title || "",
            Type: "BoxSet",
            Overview: _0x2e9bf3.summary || "",
            ProductionYear: _0x2e9bf3.year || null,
            ChildCount: _0x2e9bf3.childCount || 0,
            ImageTags: {
              Primary: _0x2e9bf3.thumb ? "plex" : ""
            },
            BackdropImageTags: _0x2e9bf3.art ? ["plex"] : [],
            _plexThumb: _0x2e9bf3.thumb || "",
            _plexArt: _0x2e9bf3.art || "",
            _plexComposite: _0x2e9bf3.composite || "",
            _plexToken: _0x1472f5,
            _isPlex: true
          };
        });
      }
      if (_0x6bbc3f === "feiniu") {
        return [];
      }
      if (!window.EmbyCompat || typeof window.EmbyCompat.fetchItems !== "function") {
        return [];
      }
      var _0x18dea2 = await window.EmbyCompat.fetchItems(_0x358599, {
        ParentId: _0x57dccc,
        IncludeItemTypes: "BoxSet",
        Recursive: true,
        SortBy: "SortName",
        SortOrder: "Ascending",
        Fields: "PrimaryImageAspectRatio,Overview,ProductionYear,DateCreated,ImageTags,BackdropImageTags",
        ImageTypeLimit: 1,
        EnableImageTypes: "Primary,Backdrop,Thumb",
        EnableUserData: true,
        Limit: _0x477c96
      }, {
        signal: _0x178fa6,
        polarisRequest: _0x4c23f6
      });
      var _0x470369 = _0x18dea2 && Array.isArray(_0x18dea2.Items) ? _0x18dea2.Items.slice(0, _0x477c96) : [];
      _0x470369.forEach(function (_0x1e6f16) {
        _0x1e6f16._isPlex = false;
      });
      return _0x470369;
    } catch (_0xb7be34) {
      if (!_0x178fa6.aborted) {
        console.warn("[合集数据层] cvFetchBoxsets 异常:", _0xb7be34 && _0xb7be34.message);
      }
      return [];
    }
  }
  async function _0x2c30c2(_0x1c4460, _0x3862fb) {
    var _0xc00be4 = _0x3862fb || _0x1e9210(null);
    if (!_0xc00be4 || !_0x1c4460) {
      return [];
    }
    var _0x5633b3 = _0xc00be4.server;
    var _0x3313c9 = _0xc00be4.token;
    var _0x264730 = String(_0xc00be4.type || "emby").toLowerCase();
    var _0x3935a0 = _0x2f2505(_0xc00be4.signal, 12000);
    var _0x16e49e = _0x4a412f(_0xc00be4, "foreground");
    try {
      if (_0x264730 === "plex") {
        var _0x2d5ec6 = _0x5633b3.url + "/library/metadata/" + encodeURIComponent(_0x1c4460) + "/children?X-Plex-Container-Start=0&X-Plex-Container-Size=" + _0x33b0f4 + "&X-Plex-Token=" + encodeURIComponent(_0x3313c9);
        var _0x1b40c1 = await (window.pwServerFetch || fetch)(_0x2d5ec6, {
          headers: {
            Accept: "application/json",
            "X-Plex-Token": _0x3313c9
          },
          signal: _0x3935a0,
          polarisRequest: _0x16e49e
        });
        if (!_0x1b40c1.ok) {
          return [];
        }
        var _0x13168d = await _0x1b40c1.json();
        var _0x209ef2 = _0x13168d.MediaContainer && _0x13168d.MediaContainer.Metadata || [];
        return _0x209ef2.slice(0, _0x33b0f4).map(function (_0x55a475) {
          var _0x1da454 = _0x55a475.Media && _0x55a475.Media[0];
          var _0x1f450b = [];
          if (_0x1da454 && _0x1da454.Part && _0x1da454.Part[0] && _0x1da454.Part[0].Stream) {
            _0x1f450b = _0x1da454.Part[0].Stream.map(function (_0x30b182) {
              return {
                Type: _0x30b182.streamType === 1 ? "Video" : _0x30b182.streamType === 2 ? "Audio" : "Subtitle",
                Height: _0x30b182.height,
                Width: _0x30b182.width,
                Codec: _0x30b182.codec
              };
            });
          }
          return {
            Id: _0x55a475.ratingKey,
            Name: _0x55a475.title || "",
            ProductionYear: _0x55a475.year || null,
            CommunityRating: _0x55a475.rating || null,
            RunTimeTicks: _0x55a475.duration ? _0x55a475.duration * 10 : null,
            Type: _0x55a475.type === "movie" ? "Movie" : _0x55a475.type === "show" ? "Series" : "Movie",
            Overview: _0x55a475.summary || "",
            ImageTags: {
              Primary: _0x55a475.thumb ? "plex" : ""
            },
            BackdropImageTags: _0x55a475.art ? ["plex"] : [],
            MediaStreams: _0x1f450b,
            _plexThumb: _0x55a475.thumb || "",
            _plexArt: _0x55a475.art || "",
            _plexToken: _0x3313c9,
            _isPlex: true
          };
        });
      }
      if (_0x264730 === "feiniu") {
        return [];
      }
      if (!window.EmbyCompat || typeof window.EmbyCompat.fetchItems !== "function") {
        return [];
      }
      var _0x1d4973 = await window.EmbyCompat.fetchItems(_0x5633b3, {
        ParentId: _0x1c4460,
        Fields: "PrimaryImageAspectRatio,Overview,ProductionYear,MediaSourceCount,MediaSources,Genres,CommunityRating,OfficialRating,RunTimeTicks,MediaStreams,Container,ProviderIds,ImageTags,BackdropImageTags,PremiereDate,DateCreated",
        ImageTypeLimit: 1,
        EnableImageTypes: "Primary,Backdrop,Thumb,Logo",
        EnableUserData: true,
        Limit: _0x33b0f4
      }, {
        signal: _0x3935a0,
        polarisRequest: _0x16e49e
      });
      var _0xb5c9db = _0x1d4973 && Array.isArray(_0x1d4973.Items) ? _0x1d4973.Items.slice(0, _0x33b0f4) : [];
      _0xb5c9db.forEach(function (_0x32697d) {
        _0x32697d._isPlex = false;
      });
      return _0xb5c9db;
    } catch (_0xe8de7a) {
      if (!_0x3935a0.aborted) {
        console.warn("[合集数据层] cvFetchBoxsetChildren 异常:", _0xe8de7a && _0xe8de7a.message);
      }
      return [];
    }
  }
  function _0xbf269f(_0x5735a9, _0x374d25, _0x44983f) {
    if (!_0x5735a9) {
      return "";
    }
    var _0x5134b1 = _0x44983f || _0x1e9210(null);
    var _0x21f584 = _0x5134b1 && _0x5134b1.server;
    var _0x1d7467 = _0x5134b1 && _0x5134b1.token;
    if (!_0x21f584 || !_0x21f584.url) {
      return "";
    }
    var _0x85f35c = window._polarisImgProxy && typeof window._polarisImgProxy.toProxyUrl === "function" ? function (_0x2dc4c5) {
      return window._polarisImgProxy.toProxyUrl(_0x2dc4c5);
    } : function (_0x349b83) {
      return _0x349b83;
    };
    _0x374d25 = _0x374d25 || "Backdrop";
    try {
      if (_0x5735a9._isPlex) {
        var _0x1ec9d9 = "";
        if (_0x374d25 === "Backdrop" && _0x5735a9._plexArt) {
          _0x1ec9d9 = _0x5735a9._plexArt;
        } else if (_0x5735a9._plexThumb) {
          _0x1ec9d9 = _0x5735a9._plexThumb;
        } else if (_0x5735a9._plexArt) {
          _0x1ec9d9 = _0x5735a9._plexArt;
        } else if (_0x5735a9._plexComposite) {
          _0x1ec9d9 = _0x5735a9._plexComposite;
        }
        if (!_0x1ec9d9) {
          return "";
        }
        var _0x109b90 = _0x5735a9._plexToken || _0x1d7467 || "";
        return _0x21f584.url + _0x1ec9d9 + (_0x1ec9d9.indexOf("?") >= 0 ? "&" : "?") + "X-Plex-Token=" + _0x109b90;
      }
      var _0x598eb0 = _0x5735a9.Id || "";
      if (!_0x598eb0 || !_0x1d7467) {
        return "";
      }
      var _0x319bdb = _0x5735a9.BackdropImageTags && _0x5735a9.BackdropImageTags[0] || "";
      var _0x12e6d2 = _0x5735a9.ImageTags && _0x5735a9.ImageTags.Primary || "";
      var _0x577865 = _0x5735a9.ImageTags && _0x5735a9.ImageTags.Thumb || "";
      var _0x5567d4 = _0x5735a9.ImageTags && _0x5735a9.ImageTags.Logo || "";
      if (_0x374d25 === "Backdrop" && _0x319bdb) {
        return _0x85f35c(_0x21f584.url + "/Items/" + _0x598eb0 + "/Images/Backdrop?maxWidth=1280&tag=" + _0x319bdb + "&quality=90&format=webp&api_key=" + _0x1d7467);
      }
      if (_0x374d25 === "Primary" && _0x12e6d2) {
        return _0x85f35c(_0x21f584.url + "/Items/" + _0x598eb0 + "/Images/Primary?maxHeight=600&tag=" + _0x12e6d2 + "&quality=90&format=webp&api_key=" + _0x1d7467);
      }
      if (_0x374d25 === "Thumb" && _0x577865) {
        return _0x85f35c(_0x21f584.url + "/Items/" + _0x598eb0 + "/Images/Thumb?maxWidth=1280&tag=" + _0x577865 + "&quality=90&format=webp&api_key=" + _0x1d7467);
      }
      if (_0x374d25 === "Logo" && _0x5567d4) {
        return _0x85f35c(_0x21f584.url + "/Items/" + _0x598eb0 + "/Images/Logo?maxWidth=400&tag=" + _0x5567d4 + "&quality=90&format=webp&api_key=" + _0x1d7467);
      }
      if (_0x319bdb) {
        return _0x85f35c(_0x21f584.url + "/Items/" + _0x598eb0 + "/Images/Backdrop?maxWidth=1280&tag=" + _0x319bdb + "&quality=90&format=webp&api_key=" + _0x1d7467);
      }
      if (_0x577865) {
        return _0x85f35c(_0x21f584.url + "/Items/" + _0x598eb0 + "/Images/Thumb?maxWidth=1280&tag=" + _0x577865 + "&quality=90&format=webp&api_key=" + _0x1d7467);
      }
      if (_0x12e6d2) {
        return _0x85f35c(_0x21f584.url + "/Items/" + _0x598eb0 + "/Images/Primary?maxHeight=600&tag=" + _0x12e6d2 + "&quality=90&format=webp&api_key=" + _0x1d7467);
      }
      return "";
    } catch (_0x52aa7e) {
      return "";
    }
  }
  window.cvFetchBoxsets = _0x4996d7;
  window.cvFetchBoxsetChildren = _0x2c30c2;
  window.cvBuildImageUrl = _0xbf269f;
  var _0x2f125b = {
    Action: "动作",
    Adventure: "冒险",
    Animation: "动画",
    Comedy: "喜剧",
    Crime: "犯罪",
    Documentary: "纪录",
    Drama: "剧情",
    Family: "家庭",
    Fantasy: "奇幻",
    History: "历史",
    Horror: "恐怖",
    Music: "音乐",
    Mystery: "悬疑",
    Romance: "爱情",
    "Science Fiction": "科幻",
    "TV Movie": "电视电影",
    Thriller: "惊悚",
    War: "战争",
    Western: "西部",
    "Action & Adventure": "动作冒险",
    Kids: "儿童",
    News: "新闻",
    Reality: "真人秀",
    "Sci-Fi & Fantasy": "科幻奇幻",
    Soap: "肥皂剧",
    Talk: "脱口秀",
    "War & Politics": "战争政治"
  };
  function _0x131153(_0x36c603) {
    if (!_0x36c603) {
      return "";
    }
    var _0x52c91b = String(_0x36c603).trim();
    return _0x2f125b[_0x52c91b] || _0x52c91b;
  }
  var _0x374b3c = new Map();
  var _0xba9200 = "cinema_lcb_zhlogo.json";
  var _0x45feb5 = 2592000000;
  var _0x57bfd7 = 604800000;
  var _0x550f4b = 4000;
  var _0x91e0c3 = null;
  var _0x58a2ef = null;
  var _0x1f3084 = null;
  var _0x448aa1 = 0;
  function _0x287c13() {
    if (_0x58a2ef) {
      return _0x58a2ef;
    }
    var _0x58f5dc = _0x448aa1;
    _0x58a2ef = Promise.resolve().then(function () {
      if (typeof CinemaCache !== "undefined" && CinemaCache.read) {
        return CinemaCache.read(_0xba9200);
      } else {
        return null;
      }
    }).then(function (_0x3be034) {
      if (_0x58f5dc !== _0x448aa1) {
        _0x91e0c3 = {};
        return;
      }
      var _0x47a46d = Date.now();
      var _0x2b3176 = _0x3be034 && _0x3be034.v === 1 && _0x3be034.entries && typeof _0x3be034.entries === "object" ? _0x3be034.entries : {};
      var _0x540bf8 = {};
      Object.keys(_0x2b3176).forEach(function (_0x3d34c2) {
        var _0x263e89 = _0x2b3176[_0x3d34c2];
        if (!_0x263e89 || typeof _0x263e89.p !== "string" || typeof _0x263e89.t !== "number") {
          return;
        }
        if (_0x47a46d - _0x263e89.t < (_0x263e89.p ? _0x45feb5 : _0x57bfd7)) {
          _0x540bf8[_0x3d34c2] = _0x263e89;
        }
      });
      _0x91e0c3 = _0x540bf8;
    }, function () {
      _0x91e0c3 = {};
    });
    return _0x58a2ef;
  }
  function _0x924263(_0x5e3699, _0x18664c) {
    if (!_0x91e0c3) {
      return;
    }
    _0x91e0c3[_0x5e3699] = {
      p: _0x18664c || "",
      t: Date.now()
    };
    if (_0x1f3084) {
      return;
    }
    _0x1f3084 = setTimeout(function () {
      _0x1f3084 = null;
      if (!_0x91e0c3 || typeof CinemaCache === "undefined" || !CinemaCache.write) {
        return;
      }
      var _0x59ebc8 = Object.keys(_0x91e0c3);
      if (_0x59ebc8.length > _0x550f4b) {
        _0x59ebc8.sort(function (_0x5a77dc, _0x32103c) {
          return _0x91e0c3[_0x5a77dc].t - _0x91e0c3[_0x32103c].t;
        });
        _0x59ebc8.slice(0, _0x59ebc8.length - _0x550f4b).forEach(function (_0x573acf) {
          delete _0x91e0c3[_0x573acf];
        });
      }
      try {
        CinemaCache.write(_0xba9200, {
          v: 1,
          entries: _0x91e0c3
        });
      } catch (_0x289b33) {}
    }, 4000);
  }
  try {
    window.lcbClearZhLogoCache = function () {
      _0x448aa1++;
      if (_0x1f3084) {
        clearTimeout(_0x1f3084);
        _0x1f3084 = null;
      }
      if (_0x91e0c3) {
        _0x91e0c3 = {};
      }
    };
  } catch (_0x142f73) {}
  async function _0x70257c(_0x59d6df, _0x22c5e2) {
    try {
      if (!_0x59d6df) {
        return "";
      }
      _0x22c5e2 = _0x22c5e2 === "tv" ? "tv" : "movie";
      var _0x5aa256 = _0x22c5e2 + ":" + String(_0x59d6df);
      if (_0x374b3c.has(_0x5aa256)) {
        return _0x374b3c.get(_0x5aa256);
      }
      await _0x287c13();
      if (_0x91e0c3 && Object.prototype.hasOwnProperty.call(_0x91e0c3, _0x5aa256)) {
        var _0xf7ba3d = window.TMDB_CONFIG || {};
        var _0x529706 = _0xf7ba3d.proxy && _0xf7ba3d.proxy.img || "https://img.myvideoplayer.icu/image/t/p";
        var _0x212b3b = _0x91e0c3[_0x5aa256].p;
        var _0xa6f6bc = _0x212b3b ? _0x529706 + "/w500" + _0x212b3b : "";
        _0x374b3c.set(_0x5aa256, _0xa6f6bc);
        return _0xa6f6bc;
      }
      var _0x508d91 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key || "";
      if (!_0x508d91) {
        return "";
      }
      var _0x512ab4 = window.TMDB_CONFIG || {};
      var _0x1faf28 = _0x512ab4.proxy && _0x512ab4.proxy.api || "https://tmdb.myvideoplayer.icu/api/3";
      var _0x306224 = _0x512ab4.proxy && _0x512ab4.proxy.img || "https://img.myvideoplayer.icu/image/t/p";
      var _0x12a88e = _0x1faf28 + "/" + _0x22c5e2 + "/" + encodeURIComponent(_0x59d6df) + "/images?api_key=" + encodeURIComponent(_0x508d91) + "&include_image_language=zh,en,null";
      if (typeof window.tmdbSmartFetchWithTimeout !== "function") {
        return "";
      }
      var _0x91eee = await window.tmdbSmartFetchWithTimeout(_0x12a88e, {
        polarisPriority: "background"
      }, 20000);
      if (!_0x91eee || !_0x91eee.ok) {
        return "";
      }
      var _0x7b59f5 = await _0x91eee.json();
      var _0x33fb42 = _0x7b59f5 && _0x7b59f5.logos || [];
      var _0x2e3029 = _0x33fb42.find(function (_0x3903ed) {
        return _0x3903ed && _0x3903ed.iso_639_1 === "zh";
      });
      var _0x12c66c = _0x2e3029 && _0x2e3029.file_path ? _0x306224 + "/w500" + _0x2e3029.file_path : "";
      _0x374b3c.set(_0x5aa256, _0x12c66c);
      _0x924263(_0x5aa256, _0x2e3029 && _0x2e3029.file_path || "");
      return _0x12c66c;
    } catch (_0x5369a7) {
      return "";
    }
  }
  try {
    window.lcbFetchZhLogo = _0x70257c;
  } catch (_0xb43120) {}
  function _0x5605c6(_0x278d44) {
    var _0x31cc21 = "";
    var _0x3c1a56 = "";
    var _0x50ddb6 = _0x278d44.MediaStreams || [];
    for (var _0x3c758d = 0; _0x3c758d < _0x50ddb6.length; _0x3c758d++) {
      if (_0x50ddb6[_0x3c758d].Type === "Video") {
        if (!_0x31cc21 && _0x50ddb6[_0x3c758d].Height) {
          _0x31cc21 = _0x50ddb6[_0x3c758d].Height >= 2160 ? "4K" : _0x50ddb6[_0x3c758d].Height >= 1080 ? "1080P" : _0x50ddb6[_0x3c758d].Height >= 720 ? "720P" : "";
        }
        if (!_0x3c1a56 && _0x50ddb6[_0x3c758d].Codec) {
          var _0x5d6796 = _0x50ddb6[_0x3c758d].Codec.toUpperCase();
          _0x3c1a56 = _0x5d6796 === "HEVC" || _0x5d6796 === "H265" ? "HEVC" : _0x5d6796 === "AVC" || _0x5d6796 === "H264" ? "H.264" : _0x5d6796 === "AV1" ? "AV1" : "";
        }
      }
    }
    return {
      resolution: _0x31cc21,
      codec: _0x3c1a56
    };
  }
  function _0x35a36d(_0x24306d, _0x501df5, _0x1c94e0) {
    var _0x4e64a6 = _0x1c94e0 || _0x1e9210(null);
    var _0x2ff766 = _0x4e64a6 && _0x4e64a6.server;
    var _0x54743c = _0x4e64a6 && _0x4e64a6.token;
    if (!_0x2ff766 || !_0x54743c) {
      return "";
    }
    var _0xe3c46d = _0x24306d.Name || "";
    var _0xdd0b90 = _0x24306d.ProductionYear || "";
    var _0x2ea53b = _0x24306d.Id || "";
    var _0x165d83 = _0x501df5 || "movie";
    var _0x4f06e9 = _0x24306d.ImageTags && _0x24306d.ImageTags.Primary || "";
    var _0x2e55df = _0x24306d.BackdropImageTags && _0x24306d.BackdropImageTags[0] || "";
    var _0xad2055 = "";
    var _0x56ff35 = "";
    var _0x331120 = "";
    if (_0x24306d._isPlex) {
      var _0x127112 = _0x24306d._plexArt ? _0x2ff766.url + _0x24306d._plexArt + "?X-Plex-Token=" + (_0x24306d._plexToken || _0x54743c) : _0x24306d._plexThumb ? _0x2ff766.url + _0x24306d._plexThumb + "?X-Plex-Token=" + (_0x24306d._plexToken || _0x54743c) : "";
      _0x56ff35 = _0x127112;
      _0x331120 = _0x127112;
    } else if (_0x24306d._isFeiniu && _0x24306d._feiniuPoster) {
      var _0x36f587 = _0x24306d._feiniuPoster.startsWith("http") ? _0x24306d._feiniuPoster : _0x2ff766.url + _0x24306d._feiniuPoster;
      _0x56ff35 = _0x36f587;
      _0x331120 = _0x36f587;
    } else {
      var _0x51944c = _0x21afa2("backdrop");
      var _0x103db6 = _0x21afa2("poster");
      _0x56ff35 = _0x2e55df ? (window._pxImgUrl || function (_0x607270) {
        return _0x607270;
      })(_0x2ff766.url + "/Items/" + _0x2ea53b + "/Images/Backdrop?maxWidth=" + _0x51944c + "&tag=" + _0x2e55df + "&quality=90&format=webp&api_key=" + _0x54743c) : "";
      _0x331120 = _0x4f06e9 ? (window._pxImgUrl || function (_0x33d3ef) {
        return _0x33d3ef;
      })(_0x2ff766.url + "/Items/" + _0x2ea53b + "/Images/Primary?maxHeight=" + _0x103db6 + "&tag=" + _0x4f06e9 + "&quality=90&format=webp&api_key=" + _0x54743c) : "";
    }
    var _0x233a43 = false;
    try {
      _0x233a43 = !!document.body && !!document.body.classList && !!document.body.classList.contains("lib-portrait-mode");
    } catch (_0x598d15) {}
    if (_0x233a43) {
      _0xad2055 = _0x331120 || _0x56ff35 || "";
    } else {
      _0xad2055 = _0x56ff35 || _0x331120 || "";
    }
    var _0x18c459 = _0x5605c6(_0x24306d);
    var _0x4b00a3 = "";
    if (_0x18c459.resolution) {
      _0x4b00a3 += "<span class=\"lcb-card-tag resolution\">" + _0x18c459.resolution + "</span>";
    }
    if (_0x18c459.codec) {
      _0x4b00a3 += "<span class=\"lcb-card-tag codec\">" + _0x18c459.codec + "</span>";
    }
    var _0x252aa7 = "";
    try {
      _0x252aa7 = JSON.stringify({
        url: _0x2ff766.url,
        accessToken: _0x54743c,
        userId: _0x2ff766.userId || "",
        name: _0x2ff766.name || _0x2ff766.Name || "",
        id: _0x2ff766.id || _0x2ff766.Id || "",
        type: _0x4e64a6.type || _0x2ff766.type || "emby"
      }).replace(/"/g, "&quot;");
    } catch (_0x3990e6) {}
    var _0x6ac7f9 = _0x24306d.ImageTags && _0x24306d.ImageTags.Logo || "";
    var _0x1a8e93 = "";
    var _0x1671b5 = "";
    if (_0x6ac7f9) {
      var _0x7f4d67 = (window._pxImgUrl || function (_0x4eac41) {
        return _0x4eac41;
      })(_0x2ff766.url + "/Items/" + _0x2ea53b + "/Images/Logo?maxWidth=300&tag=" + _0x6ac7f9 + "&quality=90&format=webp&api_key=" + _0x54743c);
      _0x1a8e93 = "<img class=\"lcb-card-logo\" loading=\"lazy\" src=\"" + _0x7f4d67 + "\" alt=\"" + _0xe3c46d.replace(/"/g, "&quot;") + "\" onerror=\"this.style.display='none';var _lt=this.nextElementSibling&&this.nextElementSibling.querySelector('.lcb-card-title');if(_lt)_lt.style.display=''\">";
      _0x1671b5 = "<div class=\"lcb-card-title\" style=\"display:none\">" + _0xe3c46d.replace(/</g, "&lt;") + "</div>";
    } else {
      _0x1671b5 = "<div class=\"lcb-card-title\">" + _0xe3c46d.replace(/</g, "&lt;") + "</div>";
    }
    var _0x364c49 = [];
    if (_0xdd0b90) {
      _0x364c49.push(_0xdd0b90);
    }
    if (_0x24306d.CommunityRating) {
      _0x364c49.push("⭐ " + _0x24306d.CommunityRating.toFixed(1));
    }
    if (_0x24306d.RunTimeTicks) {
      var _0x3ea06c = Math.round(_0x24306d.RunTimeTicks / 600000000);
      if (_0x3ea06c >= 60) {
        _0x364c49.push(Math.floor(_0x3ea06c / 60) + "h " + _0x3ea06c % 60 + "m");
      } else if (_0x3ea06c > 0) {
        _0x364c49.push(_0x3ea06c + " 分钟");
      }
    }
    var _0x50b732 = _0x364c49.join(" · ");
    var _0x1bde0e = "";
    if (_0x24306d.Genres && _0x24306d.Genres.length > 0 && _0x24306d.Genres[0]) {
      var _0x33ed31 = _0x131153(_0x24306d.Genres[0]);
      _0x1bde0e = String(_0x33ed31).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    var _0x47724f = _0x1bde0e ? "<div class=\"lcb-card-genre\">" + _0x1bde0e + "</div>" : "";
    var _0x1b65f0 = "";
    if (_0x24306d.ProviderIds) {
      var _0x229dd1 = String(_0x24306d.ProviderIds.Tmdb || _0x24306d.ProviderIds.tmdb || "");
      if (/^\d+$/.test(_0x229dd1)) {
        _0x1b65f0 = _0x229dd1;
      }
    }
    var _0xe0bb97 = _0x1b65f0 ? " data-tmdb-id=\"" + _0x1b65f0 + "\" data-media-type=\"" + _0x165d83 + "\"" : "";
    var _0x116aed = (_0x331120 || "").replace(/"/g, "&quot;");
    var _0x4813c1 = (_0x56ff35 || "").replace(/"/g, "&quot;");
    var _0x536438 = (_0x4f06e9 || "").replace(/"/g, "&quot;");
    var _0x8addda = (_0x2e55df || "").replace(/"/g, "&quot;");
    var _0xf58b97 = function () {
      var _0x5a7d62 = String(_0x2ff766 && (_0x2ff766.compatMode || _0x2ff766.serverFlavor) || "").toLowerCase();
      if (_0x5a7d62 === "emos" || _0x5a7d62 === "emya") {
        return true;
      }
      try {
        if (_0x2ff766 && _0x2ff766.url && typeof EmbyConnectionManager !== "undefined" && EmbyConnectionManager._connections) {
          var _0x190bef = EmbyConnectionManager.getRegisteredConnectionInfo(_0x2ff766.url);
          var _0x4a3c86 = String(_0x190bef && (_0x190bef.compatMode || _0x190bef.serverFlavor) || "").toLowerCase();
          if (_0x4a3c86 === "emos" || _0x4a3c86 === "emya") {
            return true;
          }
        }
      } catch (_0x4a0bd4) {}
      var _0x365865 = String(window._currentServerCompatMode || window._currentServerFlavor || "").toLowerCase();
      if (_0x365865 === "emos" || _0x365865 === "emya") {
        return true;
      }
      return false;
    }();
    var _0x577035 = "";
    if (_0xf58b97) {
      var _0x10f755 = (_0xad2055 || "").replace(/'/g, "%27").replace(/"/g, "&quot;");
      var _0x251d24 = _0x233a43 ? "poster" : "backdrop";
      _0x577035 = " data-emos-tmdb-pending=\"1\" data-emos-tmdb-mode=\"" + _0x251d24 + "\" data-emos-fallback-bg=\"" + _0x10f755 + "\"";
    } else if (_0xad2055) {
      _0x577035 = " data-lcb-lazy-bg=\"1\"";
    }
    return "<div class=\"lcb-card\" data-emby-id=\"" + _0x2ea53b + "\" data-title=\"" + _0xe3c46d.replace(/"/g, "&quot;") + "\" data-year=\"" + _0xdd0b90 + "\" data-type=\"" + _0x165d83 + "\" data-source-server=\"" + _0x252aa7 + "\" data-poster=\"" + _0x116aed + "\" data-backdrop=\"" + _0x4813c1 + "\" data-primary-tag=\"" + _0x536438 + "\" data-backdrop-tag=\"" + _0x8addda + "\" data-logo-tag=\"" + (_0x6ac7f9 || "").replace(/"/g, "&quot;") + "\"" + _0xe0bb97 + (_0x24306d.Type === "BoxSet" ? " data-boxset=\"1\"" : "") + "><div class=\"lcb-card-bg\"><div class=\"lcb-card-image\"" + _0x577035 + "></div></div>" + (_0x4b00a3 ? "<div class=\"lcb-card-tags\">" + _0x4b00a3 + "</div>" : "") + "<div class=\"lcb-card-overlay\">" + _0x1a8e93 + "<div class=\"lcb-card-trow\">" + _0x1671b5 + _0x47724f + "</div><div class=\"lcb-card-meta\">" + _0x50b732 + "</div></div><div class=\"lcb-card-play\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 5.14v13.72c0 .87.95 1.4 1.69.93l10.83-6.86c.69-.44.69-1.42 0-1.86L9.69 4.21c-.74-.47-1.69.06-1.69.93z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg></div></div>";
  }
  if (!window._lcbTmdbEnrichCache) {
    window._lcbTmdbEnrichCache = new Map();
  }
  async function _0x56dcc3(_0x31309f, _0x223a8c, _0x26ba6d, _0x3646ec, _0x57fab9, _0xb4a570) {
    var _0x481359 = _0x3646ec ? "e:" + _0x3646ec : _0x31309f + "|" + (_0x223a8c || "") + "|" + _0x26ba6d;
    if (window._lcbTmdbEnrichCache.has(_0x481359)) {
      var _0x42ff56 = window._lcbTmdbEnrichCache.get(_0x481359);
      var _0x2f91b0 = false;
      try {
        var _0x290b9c = null;
        if (_0xb4a570 && /^\d+$/.test(String(_0xb4a570))) {
          _0x290b9c = String(_0xb4a570);
        }
        if (!_0x290b9c && typeof window.pwGetRematchOverride === "function") {
          var _0x3023dc = window.pwGetRematchOverride(_0x3646ec || null, _0x31309f || null, null);
          if (_0x3023dc && _0x3023dc.tmdbId && /^\d+$/.test(String(_0x3023dc.tmdbId))) {
            _0x290b9c = String(_0x3023dc.tmdbId);
          }
        }
        if (_0x290b9c && _0x42ff56 && _0x42ff56.id != null && String(_0x42ff56.id) !== _0x290b9c) {
          _0x2f91b0 = true;
          window._lcbTmdbEnrichCache.delete(_0x481359);
          console.log("[分类浏览器·B3] 缓存条目(id:" + _0x42ff56.id + ")与显式身份(id:" + _0x290b9c + ")不一致 → 弃用缓存重取");
        }
      } catch (_0x3d6cd5) {
        _0x2f91b0 = false;
      }
      if (!_0x2f91b0) {
        console.log("[D1] lcbTmdbEnrich 缓存命中: \"" + _0x31309f + "\" → 跳过 TMDB 请求");
        try {
          var _0x46b043 = JSON.parse(JSON.stringify(_0x42ff56));
          if (_0x57fab9) {
            _0x46b043.sourceServer = _0x57fab9;
          }
          if (_0x3646ec) {
            _0x46b043.embyId = _0x3646ec;
          }
          return _0x46b043;
        } catch (_0xcf58be) {
          return _0x42ff56;
        }
      }
    }
    try {
      if (window._playerConfigReady && !window._playerConfigLoaded) {
        await window._playerConfigReady;
      }
      var _0x509db0 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key || "";
      if (!_0x509db0 || !_0x31309f) {
        return null;
      }
      var _0x6bd934 = window.TMDB_CONFIG ? window.TMDB_CONFIG.proxy.api : "https://tmdb.myvideoplayer.icu/api/3";
      var _0x330e77 = window.TMDB_CONFIG ? window.TMDB_CONFIG.proxy.img : "https://img.myvideoplayer.icu/image/t/p";
      var _0x1944b3 = _0x26ba6d === "tv" || _0x26ba6d === "series" ? "search/tv" : "search/movie";
      var _0x170df4 = _0x26ba6d === "tv" || _0x26ba6d === "series" ? "tv" : "movie";
      var _0x461f29 = null;
      if (_0xb4a570 && /^\d+$/.test(String(_0xb4a570))) {
        _0x461f29 = parseInt(String(_0xb4a570), 10);
        console.log("[分类浏览器·B3] TMDB 身份直达(卡片 data-tmdb-id): \"" + _0x31309f + "\" -> ID:" + _0x461f29);
      }
      if (!_0x461f29) {
        try {
          if (typeof window.pwGetRematchOverride === "function") {
            var _0x17e6fd = window.pwGetRematchOverride(_0x3646ec || null, _0x31309f || null, null);
            if (_0x17e6fd && _0x17e6fd.tmdbId && /^\d+$/.test(String(_0x17e6fd.tmdbId))) {
              _0x461f29 = parseInt(String(_0x17e6fd.tmdbId), 10);
              console.log("[分类浏览器·B3] 使用用户手动纠错的 TMDB ID:", _0x461f29);
            }
          }
        } catch (_0x1f815f) {}
      }
      if (!_0x461f29) {
        var _0x380fa9 = new URLSearchParams({
          api_key: _0x509db0,
          query: _0x31309f,
          language: "zh-CN"
        });
        if (_0x223a8c) {
          _0x380fa9.append(_0x26ba6d === "tv" || _0x26ba6d === "series" ? "first_air_date_year" : "year", _0x223a8c);
        }
        var _0x448fd8 = await window.tmdbSmartFetch(_0x6bd934 + "/" + _0x1944b3 + "?" + _0x380fa9, {
          signal: AbortSignal.timeout(5000)
        });
        if (!_0x448fd8.ok) {
          return null;
        }
        var _0x159d3a = await _0x448fd8.json();
        if (!_0x159d3a.results || _0x159d3a.results.length === 0) {
          return null;
        }
        if (typeof window.pwDisambiguateMatch === "function") {
          var _0x89209f = window.pwDisambiguateMatch(_0x159d3a.results, {
            title: _0x31309f,
            year: _0x223a8c || null,
            mediaType: _0x170df4,
            embyId: _0x3646ec || null
          });
          var _0x1691ac = _0x89209f && _0x89209f.item && !_0x89209f.ambiguous && ((_0x89209f.score || 0) >= 60 || _0x89209f.reasons && _0x89209f.reasons.indexOf("title_exact") !== -1);
          if (!_0x1691ac) {
            if (_0x89209f && _0x89209f.ambiguous) {
              console.warn("[分类浏览器·B3] TMDB 同名歧义(\"" + _0x31309f + "\"), 放弃增强防串台");
            }
            return null;
          }
          _0x461f29 = _0x89209f.item.id;
          console.log("[分类浏览器] TMDB匹配(消歧): \"" + _0x31309f + "\" -> ID:" + _0x461f29 + " (分数:" + Math.round(_0x89209f.score || 0) + ", " + (_0x89209f.reason || "") + ")");
        } else {
          function _0x53a53b(_0x27dc20) {
            return (_0x27dc20 || "").toLowerCase().replace(/[^\w\u4e00-\u9fa5]/g, "");
          }
          var _0x499b9a = _0x53a53b(_0x31309f);
          var _0xcbc3b = null;
          var _0x3f6d2c = 0;
          for (var _0x2292ca = 0; _0x2292ca < _0x159d3a.results.length; _0x2292ca++) {
            var _0xd21727 = _0x159d3a.results[_0x2292ca];
            var _0x3bb74b = _0x53a53b(_0x170df4 === "tv" ? _0xd21727.name : _0xd21727.title);
            var _0x1fa727 = ((_0x170df4 === "tv" ? _0xd21727.first_air_date : _0xd21727.release_date) || "").substring(0, 4);
            var _0x8aeb6a = 0;
            if (_0x499b9a === _0x3bb74b) {
              _0x8aeb6a = 100;
            } else if (_0x3bb74b.indexOf(_0x499b9a) >= 0 || _0x499b9a.indexOf(_0x3bb74b) >= 0) {
              _0x8aeb6a = 70;
            }
            if (_0x223a8c && _0x1fa727 && _0x223a8c === _0x1fa727) {
              _0x8aeb6a += 20;
            }
            if (_0x8aeb6a > _0x3f6d2c) {
              _0x3f6d2c = _0x8aeb6a;
              _0xcbc3b = _0xd21727;
            }
          }
          if (!_0xcbc3b || _0x3f6d2c < 60) {
            return null;
          }
          _0x461f29 = _0xcbc3b.id;
          console.log("[分类浏览器] TMDB匹配: \"" + _0x31309f + "\" -> ID:" + _0x461f29 + " (分数:" + _0x3f6d2c + ")");
        }
      }
      var _0x9aa636 = await Promise.allSettled([window.tmdbSmartFetch(_0x6bd934 + "/" + _0x170df4 + "/" + _0x461f29 + "?api_key=" + _0x509db0 + "&language=zh-CN", {
        signal: AbortSignal.timeout(5000)
      }), window.tmdbSmartFetch(_0x6bd934 + "/" + _0x170df4 + "/" + _0x461f29 + "/credits?api_key=" + _0x509db0 + "&language=zh-CN", {
        signal: AbortSignal.timeout(5000)
      }), window.tmdbSmartFetch(_0x6bd934 + "/" + _0x170df4 + "/" + _0x461f29 + "/images?api_key=" + _0x509db0, {
        signal: AbortSignal.timeout(5000)
      }), window.tmdbSmartFetch(_0x6bd934 + "/" + _0x170df4 + "/" + _0x461f29 + "/recommendations?api_key=" + _0x509db0 + "&language=zh-CN&page=1", {
        signal: AbortSignal.timeout(5000)
      })]);
      var _0x583574 = false;
      var _0xdd317d = _0x9aa636.map(function (_0x33de1e) {
        if (_0x33de1e.status === "fulfilled" && _0x33de1e.value) {
          return _0x33de1e.value;
        }
        _0x583574 = true;
        return {
          ok: false
        };
      });
      if (!_0xdd317d[0].ok) {
        return null;
      }
      var _0x42fc3a = await Promise.all([_0xdd317d[0].json(), _0xdd317d[1].ok ? _0xdd317d[1].json() : {
        crew: [],
        cast: []
      }, _0xdd317d[2].ok ? _0xdd317d[2].json() : {
        logos: [],
        backdrops: []
      }, _0xdd317d[3].ok ? _0xdd317d[3].json() : {
        results: []
      }]);
      var _0x20ff76 = _0x42fc3a[0];
      var _0x4c350e = _0x42fc3a[1];
      var _0x3bde27 = _0x42fc3a[2];
      var _0x14e34b = _0x42fc3a[3];
      var _0xf4f990 = "";
      var _0x5e5471 = _0x3bde27.logos || [];
      var _0x59d5ad = _0x5e5471.find(function (_0x287629) {
        return _0x287629.iso_639_1 === "zh";
      }) || _0x5e5471.find(function (_0x10ca85) {
        return _0x10ca85.iso_639_1 === "en";
      }) || _0x5e5471.find(function (_0xbc6a2c) {
        return _0xbc6a2c.iso_639_1 === null || _0xbc6a2c.iso_639_1 === undefined || _0xbc6a2c.iso_639_1 === "";
      }) || _0x5e5471[0];
      if (_0x59d5ad && _0x59d5ad.file_path) {
        _0xf4f990 = _0x330e77 + "/w500" + _0x59d5ad.file_path;
      }
      var _0x4699f4 = _0x20ff76.backdrop_path ? _0x330e77 + "/original" + _0x20ff76.backdrop_path : "";
      if (!_0x4699f4) {
        var _0x2c8cf4 = window.__pwPickTmdbImageAsset ? window.__pwPickTmdbImageAsset(_0x3bde27.backdrops || []) : null;
        if (_0x2c8cf4 && _0x2c8cf4.file_path) {
          _0x4699f4 = _0x330e77 + "/original" + _0x2c8cf4.file_path;
        }
      }
      var _0x25abcc = "--";
      if (_0x4c350e.crew) {
        var _0x1345b7 = _0x4c350e.crew.find(function (_0x2b09ba) {
          return _0x2b09ba.job === "Director";
        }) || _0x4c350e.crew.find(function (_0x10ec47) {
          return _0x10ec47.known_for_department === "Directing";
        });
        if (_0x1345b7) {
          _0x25abcc = _0x1345b7.name;
        }
      }
      var _0x3e219b = (_0x4c350e.cast || []).slice(0, 3).map(function (_0x20c2eb) {
        return _0x20c2eb.name;
      }).join("、") || "--";
      var _0x9487c5 = (_0x4c350e.cast || []).slice(0, 8).map(function (_0x4d3391) {
        return {
          id: _0x4d3391.id,
          name: _0x4d3391.name,
          character: _0x4d3391.character || "",
          profile: _0x4d3391.profile_path ? _0x330e77 + "/w200" + _0x4d3391.profile_path : ""
        };
      });
      var _0x180864 = (_0x14e34b.results || []).slice(0, 10).map(function (_0x1a7bba) {
        return {
          id: _0x1a7bba.id,
          title: _0x1a7bba.title || _0x1a7bba.name || "--",
          year: (_0x1a7bba.release_date || _0x1a7bba.first_air_date || "").slice(0, 4),
          rating: _0x1a7bba.vote_average ? _0x1a7bba.vote_average.toFixed(1) : "--",
          poster: _0x1a7bba.poster_path ? _0x330e77 + "/w300" + _0x1a7bba.poster_path : "",
          backdrop: _0x1a7bba.backdrop_path ? _0x330e77 + "/w780" + _0x1a7bba.backdrop_path : "",
          mediaType: _0x170df4
        };
      });
      var _0x423740 = (_0x20ff76.genres || []).map(function (_0xd2aa9b) {
        return _0xd2aa9b.name;
      }).join(" / ") || "--";
      var _0x52bfef = _0x20ff76.production_countries && _0x20ff76.production_countries[0] && _0x20ff76.production_countries[0].name || _0x20ff76.origin_country && _0x20ff76.origin_country[0] || "--";
      var _0x259a12 = {
        id: _0x461f29,
        title: _0x20ff76.title || _0x20ff76.name || "--",
        originalTitle: _0x20ff76.original_title || _0x20ff76.original_name || "",
        year: (_0x20ff76.release_date || _0x20ff76.first_air_date || "").slice(0, 4),
        rating: _0x20ff76.vote_average ? _0x20ff76.vote_average.toFixed(1) : "--",
        runtime: _0x20ff76.runtime || _0x20ff76.episode_run_time && _0x20ff76.episode_run_time[0] || null,
        overview: _0x20ff76.overview || "暂无简介",
        poster: _0x20ff76.poster_path ? _0x330e77 + "/w500" + _0x20ff76.poster_path : "",
        backdrop: _0x4699f4,
        logo: _0xf4f990,
        _imageSource: "tmdb",
        _stage: "tmdb-enriched",
        genres: _0x423740,
        director: _0x25abcc,
        cast: _0x3e219b,
        castList: _0x9487c5,
        similarList: _0x180864,
        releaseDate: _0x20ff76.release_date || _0x20ff76.first_air_date || "--",
        country: _0x52bfef,
        mediaType: _0x170df4,
        embyId: _0x3646ec || null,
        sourceServer: _0x57fab9 || null
      };
      if (!_0x583574) {
        try {
          window._lcbTmdbEnrichCache.set(_0x481359, _0x259a12);
          if (window._lcbTmdbEnrichCache.size > 200) {
            var _0xc231d5 = window._lcbTmdbEnrichCache.keys().next().value;
            window._lcbTmdbEnrichCache.delete(_0xc231d5);
          }
        } catch (_0x21f639) {}
      }
      return _0x259a12;
    } catch (_0x1c7bfc) {
      console.warn("[分类浏览器] TMDB补充查询失败:", _0x1c7bfc.message);
      return null;
    }
  }
  function _0x29ab6b(_0x293b71) {
    var _0x322be3 = _0x293b71.dataset.tmdbId || "";
    if (!_0x322be3) {
      return;
    }
    var _0x55ea52 = _0x293b71.dataset.mediaType || "movie";
    var _0x51871f = _0x293b71.querySelector(".lcb-card-logo");
    if (!_0x51871f) {
      return;
    }
    return _0x70257c(_0x322be3, _0x55ea52).then(function (_0x4f98e9) {
      if (!_0x4f98e9) {
        return;
      }
      var _0x32fcbc = new Image();
      _0x32fcbc.onload = function () {
        if (!_0x51871f.isConnected) {
          return;
        }
        _0x51871f.src = _0x4f98e9;
        _0x51871f.classList.add("lcb-zh-fading-in");
        setTimeout(function () {
          try {
            _0x51871f.classList.remove("lcb-zh-fading-in");
          } catch (_0x15bdb2) {}
        }, 400);
      };
      _0x32fcbc.onerror = function () {};
      _0x32fcbc.src = _0x4f98e9;
    }).catch(function () {});
  }
  var _0x4eb75b = [];
  var _0x43f8f0 = 0;
  var _0x4d9889 = 6;
  function _0x534660() {
    while (_0x43f8f0 < _0x4d9889 && _0x4eb75b.length) {
      var _0x50104d = _0x4eb75b.shift();
      if (!_0x50104d || !_0x50104d.isConnected) {
        continue;
      }
      _0x43f8f0++;
      Promise.resolve(_0x50104d).then(_0x29ab6b).catch(function () {}).then(function () {
        _0x43f8f0--;
        _0x534660();
      });
    }
  }
  var _0x4bec9d = null;
  function _0x4bbf6f(_0x4af09e) {
    if (!_0x4bec9d) {
      _0x4bec9d = new IntersectionObserver(function (_0xbcbe72) {
        for (var _0x59aeb4 = 0; _0x59aeb4 < _0xbcbe72.length; _0x59aeb4++) {
          if (!_0xbcbe72[_0x59aeb4].isIntersecting) {
            continue;
          }
          _0x4bec9d.unobserve(_0xbcbe72[_0x59aeb4].target);
          _0x4eb75b.push(_0xbcbe72[_0x59aeb4].target);
        }
        _0x534660();
      }, {
        root: null,
        rootMargin: "300px 0px 300px 0px"
      });
    }
    _0x4bec9d.observe(_0x4af09e);
  }
  function _0x4494cc() {
    try {
      if (_0x4bec9d) {
        _0x4bec9d.disconnect();
        _0x4bec9d = null;
      }
    } catch (_0x13e9c5) {}
    _0x4eb75b.length = 0;
  }
  function _0x879a2c() {
    return Math.max(4, _0x21ba8f());
  }
  function _0x51fee3(_0x551ded, _0x4285d5, _0x51350a) {
    var _0x422d0b = null;
    var _0x2ebc3c = [];
    var _0x31d83a = [];
    var _0x1f1a91 = 0;
    var _0xb662f6 = new WeakSet();
    function _0x4cb673() {
      while (_0x1f1a91 < _0x51350a && _0x31d83a.length) {
        var _0xea047c = _0x31d83a.shift();
        if (!_0xea047c.isConnected || !_0x551ded(_0xea047c)) {
          continue;
        }
        _0x1f1a91++;
        Promise.resolve(_0xea047c).then(_0x4285d5).catch(function () {}).then(function () {
          _0x1f1a91--;
          _0x4cb673();
        });
      }
    }
    function _0x32fecd(_0x43f245) {
      if (_0xb662f6.has(_0x43f245) || !_0x551ded(_0x43f245)) {
        return;
      }
      _0xb662f6.add(_0x43f245);
      _0x31d83a.push(_0x43f245);
    }
    function _0x262791(_0x53e5a9) {
      _0x32fecd(_0x53e5a9);
      var _0x5021f0 = _0x53e5a9.closest(".lcb-grid, .lcb-sheet-grid");
      if (_0x5021f0) {
        var _0x43f378 = _0x5021f0.querySelectorAll(".lcb-card");
        var _0x1dd7b4 = Array.prototype.indexOf.call(_0x43f378, _0x53e5a9);
        var _0x15a169 = _0x879a2c();
        for (var _0x463b7e = _0x1dd7b4 + 1; _0x1dd7b4 >= 0 && _0x463b7e < _0x43f378.length && _0x463b7e <= _0x1dd7b4 + _0x15a169; _0x463b7e++) {
          _0x32fecd(_0x43f378[_0x463b7e]);
        }
      }
      _0x4cb673();
    }
    return {
      observe: function (_0x4efc0c) {
        if (_0xb662f6.has(_0x4efc0c) || !_0x551ded(_0x4efc0c)) {
          return;
        }
        if (!_0x422d0b) {
          _0x422d0b = new IntersectionObserver(function (_0x1bb257) {
            for (var _0x5035b1 = 0; _0x5035b1 < _0x1bb257.length; _0x5035b1++) {
              if (!_0x1bb257[_0x5035b1].isIntersecting) {
                continue;
              }
              _0x422d0b.unobserve(_0x1bb257[_0x5035b1].target);
              _0x262791(_0x1bb257[_0x5035b1].target);
            }
          }, {
            root: null,
            rootMargin: "300px 0px 300px 0px"
          });
        }
        _0x422d0b.observe(_0x4efc0c);
        _0x2ebc3c.push(_0x4efc0c);
      },
      prune: function () {
        if (!_0x422d0b || !_0x2ebc3c.length) {
          return;
        }
        var _0x1f2a92 = [];
        for (var _0xa63b60 = 0; _0xa63b60 < _0x2ebc3c.length; _0xa63b60++) {
          var _0x2ecd0e = _0x2ebc3c[_0xa63b60];
          if (_0x2ecd0e.isConnected && !_0xb662f6.has(_0x2ecd0e)) {
            _0x1f2a92.push(_0x2ecd0e);
          } else {
            _0x422d0b.unobserve(_0x2ecd0e);
          }
        }
        _0x2ebc3c = _0x1f2a92;
      }
    };
  }
  function _0x2d7606(_0x51d445) {
    if (!_0x51d445) {
      return "";
    }
    var _0xe20ed5 = false;
    try {
      _0xe20ed5 = !!document.body && !!document.body.classList.contains("lib-portrait-mode");
    } catch (_0x445fcb) {}
    var _0x4cfbc2 = _0x51d445.dataset.poster || "";
    var _0x1d7e94 = _0x51d445.dataset.backdrop || "";
    if (_0xe20ed5) {
      return _0x4cfbc2 || _0x1d7e94;
    } else {
      return _0x1d7e94 || _0x4cfbc2;
    }
  }
  var _0x1b5c18 = _0x51fee3(function (_0x4bcec4) {
    var _0x4ad4fd = _0x4bcec4.querySelector(".lcb-card-image");
    return !!_0x4ad4fd && _0x4ad4fd.getAttribute("data-lcb-lazy-bg") === "1";
  }, function (_0x122560) {
    var _0x2dc5ba = _0x122560.querySelector(".lcb-card-image");
    if (!_0x2dc5ba || _0x2dc5ba.getAttribute("data-lcb-lazy-bg") !== "1") {
      return;
    }
    _0x2dc5ba.removeAttribute("data-lcb-lazy-bg");
    if (_0x2dc5ba.style.backgroundImage) {
      return;
    }
    var _0x239017 = _0x2d7606(_0x122560);
    if (_0x239017) {
      _0x2dc5ba.style.backgroundImage = "url('" + _0x239017.replace(/'/g, "\\'") + "')";
    }
  }, Infinity);
  var _0x5a971d = _0x51fee3(function (_0xaad66f) {
    var _0x65397d = _0xaad66f.querySelector(".lcb-card-image");
    return !!_0x65397d && _0x65397d.getAttribute("data-emos-tmdb-pending") === "1";
  }, function (_0x2d6a5f) {
    var _0x496999 = _0x2d6a5f.querySelector(".lcb-card-image");
    if (!_0x496999 || _0x496999.getAttribute("data-emos-tmdb-pending") !== "1") {
      return;
    }
    if (typeof window._emosResolveTmdbImage !== "function") {
      return;
    }
    var _0x41a0c4 = _0x2d6a5f.dataset.tmdbId || "";
    var _0x2587a6 = _0x2d6a5f.dataset.type || "movie";
    var _0x3e5d1b = {
      Id: _0x2d6a5f.dataset.embyId,
      Name: _0x2d6a5f.dataset.title || "",
      ProductionYear: _0x2d6a5f.dataset.year || "",
      Type: _0x2587a6 === "tv" ? "Series" : "Movie",
      ProviderIds: _0x41a0c4 ? {
        Tmdb: _0x41a0c4
      } : null
    };
    return window._emosResolveTmdbImage(_0x3e5d1b, _0x496999.dataset.emosTmdbMode || "backdrop").then(function (_0x11740c) {
      if (_0x11740c) {
        _0x496999.style.backgroundImage = "url('" + _0x11740c.replace(/'/g, "%27") + "')";
      } else {
        var _0x4cb54e = _0x496999.dataset.emosFallbackBg || "";
        if (_0x4cb54e) {
          _0x496999.style.backgroundImage = "url('" + _0x4cb54e + "')";
        }
      }
      _0x496999.removeAttribute("data-emos-tmdb-pending");
    });
  }, 6);
  var _0x190447 = _0x51fee3(function (_0x3826da) {
    return !!_0x3826da.dataset.tmdbId && !!_0x3826da.querySelector(".lcb-card-logo");
  }, _0x29ab6b, _0x4d9889);
  function _0x31364e() {
    _0x1b5c18.prune();
    _0x5a971d.prune();
    _0x190447.prune();
  }
  function _0x489809(_0x54c9ef) {
    try {
      if (typeof window.__LcbPagerApply === "function") {
        window.__LcbPagerApply(_0x54c9ef);
      }
    } catch (_0xa7e30) {}
    try {
      _0x31364e();
      _0x54c9ef.querySelectorAll(".lcb-card").forEach(function (_0xfc357f) {
        _0x1b5c18.observe(_0xfc357f);
        _0x5a971d.observe(_0xfc357f);
      });
    } catch (_0x25d8b8) {}
    _0x54c9ef.querySelectorAll(".lcb-card[data-tmdb-id]").forEach(function (_0x491e01) {
      if (_0x491e01.dataset.lcbZhLogoTried) {
        return;
      }
      _0x491e01.dataset.lcbZhLogoTried = "1";
      if (_0x491e01.closest(".lcb-sheet-cell, .lcb-sheet-grid")) {
        _0x4bbf6f(_0x491e01);
        return;
      }
      _0x190447.observe(_0x491e01);
    });
    _0x54c9ef.querySelectorAll(".lcb-card").forEach(function (_0x35fa41) {
      if (_0x35fa41.dataset.lcbB) {
        return;
      }
      _0x35fa41.dataset.lcbB = "1";
      _0x35fa41.addEventListener("click", function (_0x31bdec) {
        var _0xc685b8 = _0x35fa41.dataset.embyId;
        var _0x1d615e = _0x35fa41.dataset.title;
        var _0x3f21e5 = _0x35fa41.dataset.year;
        var _0xe29174 = _0x35fa41.dataset.type || "movie";
        var _0x361435 = _0x4e398b();
        var _0x17f292 = _0x361435;
        var _0x246aa5 = _0x361435 && _0x361435.accessToken;
        var _0x15fde5 = null;
        try {
          if (_0x35fa41.dataset.sourceServer) {
            _0x15fde5 = JSON.parse(_0x35fa41.dataset.sourceServer);
          }
        } catch (_0x255549) {}
        var _0x10004e = _0x35fa41.closest(".lcb-section");
        if ((_0x10004e && _0x10004e.dataset.ct === "boxsets" || _0x35fa41.dataset.boxset === "1") && typeof window.lcbOpenBoxsetSheet === "function") {
          window.lcbOpenBoxsetSheet(_0x10004e && _0x10004e.dataset.libId || "", _0x10004e && _0x10004e.dataset.libName || "", _0xc685b8 || "", _0x1d615e || "");
          return;
        }
        if (_0x31bdec.target.closest && _0x31bdec.target.closest(".lcb-card-play")) {
          if (typeof window.libPlayMediaByTitle === "function") {
            window.libPlayMediaByTitle(_0x1d615e, _0x3f21e5, _0x15fde5, _0xc685b8 || null);
          }
          return;
        }
        if (typeof window.pwShowDetail === "function") {
          var _0x2be77f = _0x15fde5 && _0x15fde5.url ? _0x15fde5.url : _0x17f292 ? _0x17f292.url : "";
          var _0x56c628 = _0x15fde5 && _0x15fde5.accessToken ? _0x15fde5.accessToken : _0x246aa5 || "";
          var _0x80408a = _0x35fa41.dataset.primaryTag || "";
          var _0x187dae = _0x35fa41.dataset.backdropTag || "";
          var _0x35efdc = _0x35fa41.dataset.logoTag || "";
          var _0x86c39a = _0x15fde5 && (_0x15fde5.compatMode || _0x15fde5.serverFlavor) || null;
          var _0x86b5fa = _0x15fde5 && (_0x15fde5.serverFlavor || _0x15fde5.compatMode) || null;
          var _0x17536f = _0x15fde5 && _0x15fde5.type || "emby";
          if ((!_0x86c39a || !_0x86b5fa) && _0x2be77f && typeof EmbyConnectionManager !== "undefined" && EmbyConnectionManager._connections) {
            try {
              var _0x584138 = EmbyConnectionManager.getRegisteredConnectionInfo(_0x2be77f);
              if (_0x584138) {
                _0x86c39a = _0x86c39a || _0x584138.compatMode || _0x584138.serverFlavor || null;
                _0x86b5fa = _0x86b5fa || _0x584138.serverFlavor || _0x584138.compatMode || null;
                if (_0x17536f === "emby" && _0x584138.serverType) {
                  _0x17536f = _0x584138.serverType;
                }
              }
            } catch (_0xb7779b) {}
          }
          var _0x628eb6 = {
            url: _0x2be77f,
            accessToken: _0x56c628,
            type: _0x17536f,
            compatMode: _0x86c39a,
            serverFlavor: _0x86b5fa
          };
          var _0x233868 = _0x21afa2("poster");
          var _0x564624 = _0x2be77f && _0x56c628 && _0xc685b8 ? (window._pxImgUrl || function (_0x4f660f) {
            return _0x4f660f;
          })(_0x2be77f + "/Items/" + _0xc685b8 + "/Images/Primary?maxHeight=" + _0x233868 + "&quality=90&format=webp&api_key=" + _0x56c628 + (window.__emosImgTagSuffix ? window.__emosImgTagSuffix(_0x628eb6, _0x80408a) : "")) : "";
          var _0x274461 = _0x2be77f && _0x56c628 && _0xc685b8 && _0x187dae ? (window._pxImgUrl || function (_0x305ccd) {
            return _0x305ccd;
          })(_0x2be77f + "/Items/" + _0xc685b8 + "/Images/Backdrop?quality=90&format=webp&api_key=" + _0x56c628 + (window.__emosImgTagSuffix ? window.__emosImgTagSuffix(_0x628eb6, _0x187dae) : "")) : _0x564624 || _0x35fa41.dataset.backdrop || "";
          var _0x52688c = {
            id: null,
            title: _0x1d615e,
            year: _0x3f21e5,
            tmdbId: _0x35fa41.dataset.tmdbId || null,
            poster: _0x564624,
            backdrop: _0x274461,
            rating: "--",
            genres: "",
            mediaType: _0xe29174,
            embyId: _0xc685b8 || null,
            sourceServer: _0x15fde5,
            _stage: "server-initial"
          };
          if (_0x35efdc) {
            _0x52688c.logoImageTag = _0x35efdc;
          }
          window.pwShowDetail(_0x52688c);
          var _0x4b25ab = typeof window.getDetailRequestId === "function" ? window.getDetailRequestId() : -1;
          if (_0xc685b8 && _0x2be77f && _0x56c628) {
            (window.EmbyCompat && window.EmbyCompat.fetchItem ? window.EmbyCompat.fetchItem({
              url: _0x2be77f,
              accessToken: _0x56c628,
              userId: _0x15fde5 && _0x15fde5.userId,
              type: _0x15fde5 && _0x15fde5.type
            }, _0xc685b8, {
              Fields: "Overview,Genres,CommunityRating,RunTimeTicks,OfficialRating"
            }, {
              signal: AbortSignal.timeout(8000),
              polarisRequest: {
                priority: "detail"
              }
            }) : Promise.resolve(null)).then(function (_0xe14b19) {
              if (!_0xe14b19) {
                return;
              }
              if (typeof window.getDetailRequestId === "function" && window.getDetailRequestId() !== _0x4b25ab) {
                return;
              }
              if (typeof window.pwShowDetailIfCurrent === "function") {
                var _0x120ff0 = {
                  id: null,
                  title: _0xe14b19.Name || _0x1d615e,
                  year: _0xe14b19.ProductionYear ? String(_0xe14b19.ProductionYear) : _0x3f21e5,
                  tmdbId: _0x35fa41.dataset.tmdbId || null,
                  poster: _0x564624,
                  backdrop: _0x274461,
                  rating: _0xe14b19.CommunityRating ? _0xe14b19.CommunityRating.toFixed(1) : "--",
                  runtime: _0xe14b19.RunTimeTicks ? Math.round(_0xe14b19.RunTimeTicks / 600000000) : null,
                  overview: _0xe14b19.Overview || "",
                  genres: (_0xe14b19.Genres || []).join(" / "),
                  mediaType: _0xe29174,
                  embyId: _0xc685b8 || null,
                  sourceServer: _0x15fde5,
                  _stage: "server-metadata"
                };
                if (_0x35efdc) {
                  _0x120ff0.logoImageTag = _0x35efdc;
                }
                window.pwShowDetailIfCurrent(_0x120ff0, _0x4b25ab);
              }
            }).catch(function (_0x1e999b) {
              console.warn("[分类浏览器] Emby元数据获取失败:", _0x1e999b.message);
            });
          }
          _0x56dcc3(_0x1d615e, _0x3f21e5, _0xe29174, _0xc685b8, _0x15fde5, _0x35fa41.dataset.tmdbId || null).then(function (_0x2823d9) {
            if (_0x2823d9 && typeof window.pwShowDetailIfCurrent === "function") {
              if (_0xc685b8 && !_0x2823d9.embyId) {
                _0x2823d9.embyId = _0xc685b8;
              }
              if (_0x15fde5 && !_0x2823d9.sourceServer) {
                _0x2823d9.sourceServer = _0x15fde5;
              }
              if (_0x35efdc && !_0x2823d9.logoImageTag) {
                _0x2823d9.logoImageTag = _0x35efdc;
              }
              window.pwShowDetailIfCurrent(_0x2823d9, _0x4b25ab);
            } else if (_0x2823d9 && typeof window.pwShowDetail === "function") {
              if (_0xc685b8 && !_0x2823d9.embyId) {
                _0x2823d9.embyId = _0xc685b8;
              }
              if (_0x15fde5 && !_0x2823d9.sourceServer) {
                _0x2823d9.sourceServer = _0x15fde5;
              }
              if (_0x35efdc && !_0x2823d9.logoImageTag) {
                _0x2823d9.logoImageTag = _0x35efdc;
              }
              window.pwShowDetail(_0x2823d9);
            }
          });
        }
      });
    });
  }
  function _0x10dce2(_0x25f20a) {
    _0x25f20a.querySelectorAll(".lcb-section-title").forEach(function (_0xb9c1f8) {
      if (_0xb9c1f8.dataset.lcbSecUiB) {
        return;
      }
      _0xb9c1f8.dataset.lcbSecUiB = "1";
      _0xb9c1f8.addEventListener("click", function (_0x41fd23) {
        if (_0x41fd23.target.closest(".lib-actions-right")) {
          return;
        }
        var _0x502234 = _0xb9c1f8.dataset.libId;
        var _0x5f0934 = _0xb9c1f8.closest(".lcb-section");
        if (!_0x5f0934 || !_0x502234) {
          return;
        }
        if (_0xb9c1f8.dataset.ct === "boxsets" && typeof window.lcbOpenBoxsetSheet === "function") {
          window.lcbOpenBoxsetSheet(_0x502234, _0x5f0934.dataset.libName || "");
          return;
        }
        _0x3d370c(_0x502234);
      });
    });
  }
  function _0x5a3d4b() {
    if (!_0x4b6e32) {
      return;
    }
    try {
      _0x4b6e32.cancel();
    } catch (_0x264d8a) {}
  }
  async function _0x6b1f68(_0x222e86) {
    var _0x4c1b38 = _0x1e9210(null);
    if (!_0x4c1b38) {
      return;
    }
    var _0x2e58e2 = _0x1330cb(_0x4c1b38.server);
    if (_0x4b6e32 && !_0x222e86 && _0x4b6e32.signature === _0x2e58e2) {
      return await _0x4b6e32.promise;
    }
    _0x5a3d4b();
    var _0x40cdb5 = ++_0x2b02a7;
    var _0x31786f = window.PolarisMediaRequestCoordinator;
    var _0x552818 = _0x31786f && typeof _0x31786f.replaceScope === "function" ? _0x31786f.replaceScope("library-category-browser") : null;
    var _0x55d4dc = _0x552818 ? null : new AbortController();
    var _0x23256b = _0x552818 ? _0x552818.signal : _0x55d4dc.signal;
    var _0x1947e7 = _0x2f2505(_0x23256b, 15000);
    var _0x16c947 = {
      signature: _0x2e58e2,
      generation: _0x40cdb5,
      promise: null,
      cancel: function () {
        if (_0x552818) {
          _0x552818.cancel();
        } else {
          _0x55d4dc.abort();
        }
      }
    };
    _0x4b6e32 = _0x16c947;
    var _0x5ad375 = _0x1e9210(_0x1947e7, function () {
      return _0x4b6e32 === _0x16c947 && !_0x1947e7.aborted;
    });
    _0x47d9f9 = true;
    var _0x2eba65 = Promise.resolve().then(function () {
      return _0xcde89(_0x5ad375);
    });
    _0x16c947.promise = _0x2eba65;
    try {
      return await _0x2eba65;
    } catch (_0xa14430) {
      if (_0x1947e7.aborted) {
        return;
      }
      _0x502e98 = Date.now() + 10000;
      try {
        console.warn("[分类浏览器] lcbLoad 异常:", _0xa14430 && _0xa14430.message);
      } catch (_0x5436a1) {}
    } finally {
      if (_0x552818) {
        _0x552818.release();
      }
      if (_0x4b6e32 === _0x16c947) {
        _0x4b6e32 = null;
        _0x47d9f9 = false;
      }
    }
  }
  async function _0xcde89(_0x317dd3) {
    if (_0x2a6cf4) {
      return;
    }
    if (!_0x317dd3 || !_0x317dd3.isCurrent()) {
      return;
    }
    var _0x28cdf1 = _0x317dd3.server;
    var _0x14c0a6 = _0x317dd3.token;
    var _0x10e470 = document.getElementById("libCategoryBrowserContent");
    if (!_0x10e470) {
      return;
    }
    var _0x17fd28 = "srv_" + _0x1330cb(_0x28cdf1);
    if (!_0x48723b && typeof CinemaCache !== "undefined" && CinemaCache.read) {
      try {
        var _0x1b7162 = await CinemaCache.read("cinema_lcb_cache.json", _0x17fd28);
        if (!_0x317dd3.isCurrent()) {
          return;
        }
        if (_0x1b7162 && _0x1b7162.html && _0x1b7162.html.indexOf("class=\"lcb-card\"") === -1 && _0x1b7162.html.indexOf("lcb-section") !== -1) {
          try {
            console.warn("[分类浏览器] ⚠ 磁盘缓存为历史失败轮空态(有分区无卡片), 弃用 → 网络重拉");
          } catch (_0x3a540d) {}
          _0x1b7162 = null;
        }
        if (_0x1b7162 && _0x1b7162.html && _0x1b7162.version === _0x7bedbb) {
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x10e470, _0x1b7162.html, "set", "G_LIB_CATEGORY")) {
            _0x10e470.innerHTML = _0x1b7162.html;
          }
          _0x39b4fc(_0x10e470);
          if (_0x1b7162.libMap) {
            try {
              _0x4a98c8 = _0x1b7162.libMap;
            } catch (_0x17860f) {}
          }
          _0xe3fbdd(false);
          var _0x27bf7f = _0x10e470.querySelector(".lcb-section-title");
          var _0x186a8f = document.querySelector(".lib-actions-right");
          if (_0x27bf7f && _0x186a8f) {
            _0x27bf7f.appendChild(_0x186a8f);
          }
          console.log("[分类浏览器] ✓ 文件缓存瞬间渲染，后台刷新中...");
          try {
            _0x489809(_0x10e470);
          } catch (_0x16cf44) {
            try {
              console.warn("[分类浏览器] 缓存瞬渲 lcbBind 异常:", _0x16cf44 && _0x16cf44.message);
            } catch (_0x56d299) {}
          }
          try {
            _0x10dce2(_0x10e470);
          } catch (_0x515b41) {
            try {
              console.warn("[分类浏览器] 缓存瞬渲 SectionUI 补绑异常:", _0x515b41 && _0x515b41.message);
            } catch (_0xf663d8) {}
          }
          try {
            if (window.PolarisAtvFilter && !window.PolarisAtvFilter.consumePending(_0x10e470)) {
              window.PolarisAtvFilter.reapply(_0x10e470);
            }
          } catch (_0x4debd6) {
            try {
              console.warn("[分类浏览器] 缓存瞬渲 ATV 筛选回补异常:", _0x4debd6 && _0x4debd6.message);
            } catch (_0x4c3dad) {}
          }
        }
      } catch (_0x412b89) {}
    }
    var _0x2f3a99 = await _0x363c9f(_0x317dd3);
    if (!_0x317dd3.isCurrent()) {
      return;
    }
    if (!_0x2f3a99.length) {
      _0x502e98 = Date.now() + 10000;
      var _0x17b356 = document.querySelector(".lib-actions-right");
      var _0x100a9c = document.getElementById("libCategoryBrowser");
      if (_0x17b356 && _0x100a9c && _0x17b356.closest("#libCategoryBrowserContent")) {
        _0x100a9c.insertBefore(_0x17b356, _0x10e470);
      }
      var _0x2dfb50 = "<div class=\"lcb-loading\">未找到媒体库</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x10e470, _0x2dfb50, "set", "G_LIB_CATEGORY")) {
        _0x10e470.innerHTML = _0x2dfb50;
      }
      return;
    }
    _0x4a98c8 = {};
    _0x2f3a99.forEach(function (_0x5d393a) {
      var _0x165a47 = _0x5d393a.Id || _0x5d393a.id;
      _0x4a98c8[_0x165a47] = {
        name: _0x5d393a.Name || _0x5d393a.name || "",
        ct: _0x5d393a._ct || _0x12380e(_0x5d393a, _0x317dd3.type)
      };
    });
    var _0x132600 = _0x2f3a99.filter(function (_0x3464c3) {
      return _0x49c60b(_0x3464c3._ct);
    });
    try {
      if (window.PolarisCategoryOrder) {
        _0x132600 = window.PolarisCategoryOrder.apply(_0x132600, {
          url: _0x28cdf1.url,
          name: _0x28cdf1.name || "",
          type: _0x317dd3.type,
          userId: _0x317dd3.server.userId || ""
        }, "lcb");
      }
    } catch (_0xdde44f) {
      console.warn("[分类整理] LCB顺序应用失败，保持服务器原顺序:", _0xdde44f && _0xdde44f.message);
    }
    var _0x52cfa0 = await Promise.all(_0x132600.map(function (_0x30227a) {
      var _0x142d48 = _0x30227a.Id || _0x30227a.id;
      return _0x3c43b7(_0x142d48, _0x24707b, undefined, 0, _0x317dd3).then(function (_0x419c13) {
        return {
          viewId: _0x142d48,
          viewName: _0x30227a.Name || _0x30227a.name || (_0x2de5e4[_0x30227a._ct] || _0x2de5e4.mixed).defaultLabel,
          viewCt: _0x30227a._ct,
          items: _0x419c13
        };
      });
    }));
    if (!_0x317dd3.isCurrent()) {
      return;
    }
    var _0x57fc64 = _0x52cfa0.some(function (_0x1442ff) {
      return _0x1442ff && _0x1442ff.items && _0x1442ff.items.__lcbFailed === true;
    });
    var _0x23a3df = "";
    _0x52cfa0.forEach(function (_0x10a1bf) {
      if (!_0x10a1bf.viewId) {
        return;
      }
      var _0x16678b = "";
      var _0x37311a = _0xfef382(_0x10a1bf.viewCt);
      for (var _0x1cdbbf = 0; _0x1cdbbf < _0x10a1bf.items.length && _0x1cdbbf < _0x24707b; _0x1cdbbf++) {
        _0x16678b += _0x35a36d(_0x10a1bf.items[_0x1cdbbf], _0x37311a, _0x317dd3);
      }
      var _0x1c1f6f = "最新" + _0x10a1bf.viewName;
      _0x23a3df += "<div class=\"lcb-section\" data-lib-name=\"" + _0x10a1bf.viewName + "\" data-lib-id=\"" + _0x10a1bf.viewId + "\" data-ct=\"" + _0x10a1bf.viewCt + "\"><div class=\"lcb-glass-container\"><div class=\"lcb-section-title\" data-lib-id=\"" + _0x10a1bf.viewId + "\" data-ct=\"" + _0x10a1bf.viewCt + "\" title=\"浏览全部 " + _0x10a1bf.viewName + "\"><span class=\"lcb-title-text\">" + _0x1c1f6f + "</span><div class=\"lcb-chevron-wrap\" aria-label=\"浏览全部\"><svg class=\"lcb-chevron-arrow\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"9 5 16 12 9 19\"></polyline></svg></div></div></div><div class=\"lcb-grid\">" + (_0x16678b || "<div class=\"lcb-loading\">暂无内容</div>") + "</div></div>";
    });
    if (!_0x23a3df) {
      var _0x4152b3 = document.querySelector(".lib-actions-right");
      var _0x47d57f = document.getElementById("libCategoryBrowser");
      if (_0x4152b3 && _0x47d57f && _0x4152b3.closest("#libCategoryBrowserContent")) {
        _0x47d57f.insertBefore(_0x4152b3, _0x10e470);
      }
      var _0x3909d0 = "<div class=\"lcb-loading\">未找到匹配的媒体库</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x10e470, _0x3909d0, "set", "G_LIB_CATEGORY")) {
        _0x10e470.innerHTML = _0x3909d0;
      }
      return;
    }
    var _0x31aa60 = document.querySelector(".lib-actions-right");
    var _0x1c3045 = document.getElementById("libCategoryBrowser");
    if (_0x31aa60 && _0x1c3045 && _0x31aa60.closest("#libCategoryBrowserContent")) {
      _0x1c3045.insertBefore(_0x31aa60, _0x10e470);
    }
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x10e470, _0x23a3df, "set", "G_LIB_CATEGORY")) {
      _0x10e470.innerHTML = _0x23a3df;
    }
    if (!_0x57fc64) {
      _0x2a6cf4 = true;
      _0x106e24 = _0x28cdf1.url;
      _0x2bdec5 = _0x1330cb(_0x28cdf1);
      try {
        _0x287937[_0x17fd28] = {
          version: _0x7bedbb,
          html: _0x23a3df,
          libMap: _0x4a98c8
        };
      } catch (_0x21a327) {}
    } else {
      _0x502e98 = Date.now() + 10000;
      try {
        console.warn("[分类浏览器] ⚠ 本轮存在分类行请求失败 → 渲染临时内容, 不落缓存不置已载(重选服务器/回到放映厅将真实重拉)");
      } catch (_0x4b6242) {}
    }
    _0x489809(_0x10e470);
    var _0x12a176 = _0x10e470.querySelector(".lcb-section-title");
    if (_0x12a176 && _0x31aa60) {
      _0x12a176.appendChild(_0x31aa60);
    }
    _0x10dce2(_0x10e470);
    console.log("[分类浏览器] ✓ 加载完成");
    try {
      if (window.PolarisAtvFilter && !window.PolarisAtvFilter.consumePending(_0x10e470)) {
        window.PolarisAtvFilter.reapply(_0x10e470);
      }
    } catch (_0x2723fd) {
      try {
        console.warn("[分类浏览器] 网络渲染 ATV 筛选回补异常:", _0x2723fd && _0x2723fd.message);
      } catch (_0x2831ef) {}
    }
    if (!_0x57fc64 && typeof CinemaCache !== "undefined" && CinemaCache.write) {
      try {
        CinemaCache.write("cinema_lcb_cache.json", {
          version: _0x7bedbb,
          html: _0x23a3df,
          libMap: _0x4a98c8
        }, _0x17fd28);
        console.log("[分类浏览器] ✓ 已保存到文件缓存");
      } catch (_0x116570) {}
    }
    _0x48723b = false;
  }
  var _0x2896bc = 200;
  var _0x33ceb2 = {
    viewId: "",
    viewCt: "movies",
    genres: []
  };
  var _0x550b4b = null;
  function _0x3a7def() {
    _0x1d8146();
    var _0x52e7c1 = window.PolarisMediaRequestCoordinator;
    var _0x471e03 = _0x52e7c1 && typeof _0x52e7c1.replaceScope === "function" ? _0x52e7c1.replaceScope("library-category-sheet") : null;
    var _0x3dd415 = _0x471e03 ? null : new AbortController();
    var _0x248e8f = _0x471e03 ? _0x471e03.signal : _0x3dd415.signal;
    var _0x57069f = {
      signal: _0x248e8f,
      context: null,
      cancel: function () {
        if (_0x471e03) {
          _0x471e03.cancel();
        } else {
          _0x3dd415.abort();
        }
      },
      release: function () {
        if (_0x471e03) {
          _0x471e03.release();
        }
      }
    };
    _0x550b4b = _0x57069f;
    _0x57069f.context = _0x1e9210(_0x248e8f, function () {
      return _0x550b4b === _0x57069f && !_0x248e8f.aborted;
    });
    if (!_0x57069f.context) {
      _0x1d8146();
      return null;
    }
    return _0x57069f;
  }
  function _0x1d8146() {
    if (!_0x550b4b) {
      return;
    }
    try {
      _0x550b4b.cancel();
    } catch (_0x2dd3b3) {}
    try {
      _0x550b4b.release();
    } catch (_0x2299a3) {}
    _0x550b4b = null;
  }
  function _0x2774b5() {
    return _0x550b4b && _0x550b4b.context;
  }
  function _0x2acb22(_0x45194c) {
    return String(_0x45194c == null ? "" : _0x45194c).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function _0x28bf01(_0x32253a) {
    var _0x44d7f1 = _0x2acb22(_0x32253a && _0x32253a.Name);
    var _0xeebf73 = _0x2acb22(_0x32253a && _0x32253a.Overview);
    return "<div class=\"pw-popsheet-cardmeta\"><div class=\"pw-popsheet-cardgenre\">" + _0x44d7f1 + "</div>" + (_0xeebf73 ? "<div class=\"pw-popsheet-cardov\">" + _0xeebf73 + "</div>" : "") + "</div>";
  }
  function _0x1eec32() {
    try {
      var _0x34514c = document.querySelector(".lcb-cat-sheet");
      var _0x52c0d9 = document.querySelector(".lcb-sheet-scrim");
      if (_0x34514c) {
        _0x34514c.classList.remove("active");
        setTimeout(function () {
          try {
            _0x34514c.remove();
          } catch (_0x363a21) {}
          try {
            _0x31364e();
          } catch (_0x13a931) {}
        }, 320);
      }
      if (_0x52c0d9) {
        _0x52c0d9.classList.remove("active");
        setTimeout(function () {
          try {
            _0x52c0d9.remove();
          } catch (_0x55a45c) {}
        }, 320);
      }
      _0x4494cc();
      _0x183af1();
      _0x1d8146();
      document.removeEventListener("keydown", _0xaffac0);
    } catch (_0x423de2) {}
  }
  function _0xaffac0(_0x1487a) {
    if (_0x1487a && _0x1487a.key === "Escape") {
      _0x1eec32();
    }
  }
  try {
    window.lcbCloseCategorySheet = _0x1eec32;
  } catch (_0x2fb706) {}
  function _0xb84cfb(_0x5ecf02) {
    try {
      var _0x188ef7 = _0x5ecf02.querySelector(".pw-cw-grabber");
      if (!_0x188ef7) {
        return;
      }
      var _0x443da9 = 0;
      var _0x3b0b45 = false;
      _0x188ef7.addEventListener("pointerdown", function (_0x35a1d8) {
        _0x3b0b45 = true;
        _0x443da9 = _0x35a1d8.clientY;
        _0x5ecf02.style.transition = "none";
        try {
          _0x188ef7.setPointerCapture(_0x35a1d8.pointerId);
        } catch (_0x5ab77b) {}
        _0x35a1d8.preventDefault();
      });
      _0x188ef7.addEventListener("pointermove", function (_0x38d8a9) {
        if (!_0x3b0b45) {
          return;
        }
        var _0x46881c = _0x38d8a9.clientY - _0x443da9;
        if (_0x46881c < 0) {
          _0x46881c = _0x46881c * 0.28;
        }
        _0x5ecf02.style.transform = "translateY(" + _0x46881c + "px)";
      });
      function _0x1311c2(_0x19eb3d) {
        if (!_0x3b0b45) {
          return;
        }
        _0x3b0b45 = false;
        _0x5ecf02.style.transition = "";
        var _0x34275e = _0x19eb3d && typeof _0x19eb3d.clientY === "number" ? _0x19eb3d.clientY - _0x443da9 : 0;
        _0x5ecf02.style.transform = "";
        if (_0x34275e > 130) {
          _0x1eec32();
        }
      }
      _0x188ef7.addEventListener("pointerup", _0x1311c2);
      _0x188ef7.addEventListener("pointercancel", _0x1311c2);
    } catch (_0x1f3d08) {}
  }
  function _0x2bd953() {
    var _0x297a03 = [];
    try {
      var _0x9a1ef8 = document.getElementById("libCategoryBrowserContent");
      if (!_0x9a1ef8) {
        return _0x297a03;
      }
      var _0x4fffa9 = {};
      try {
        var _0x3bded3 = document.getElementById("libAtvCategoryScroll");
        if (_0x3bded3) {
          _0x3bded3.querySelectorAll(".atv-cat-group").forEach(function (_0x58f8a1) {
            var _0x3a7dc4 = _0x58f8a1.querySelector(".atv-card-title");
            var _0x5b5d8e = _0x3a7dc4 ? (_0x3a7dc4.textContent || "").trim() : "";
            if (!_0x5b5d8e) {
              return;
            }
            var _0x5093e9 = _0x58f8a1.querySelector(".atv-card-poster");
            var _0x5beda9 = _0x58f8a1.querySelector(".atv-card-container");
            _0x4fffa9[_0x5b5d8e] = {
              bg: _0x5093e9 ? _0x5093e9.style.backgroundImage || "" : "",
              hasServer: !!_0x5beda9 && !!_0x5beda9.classList.contains("has-server-poster")
            };
          });
        }
      } catch (_0x19eb88) {}
      _0x9a1ef8.querySelectorAll(".lcb-section").forEach(function (_0x180dbb) {
        var _0x40ec23 = _0x180dbb.dataset.libId || "";
        if (!_0x40ec23) {
          return;
        }
        if ((_0x180dbb.dataset.ct || "") === "boxsets") {
          return;
        }
        var _0x1cd4bb = _0x180dbb.dataset.libName || "";
        var _0x47cc36 = _0x4fffa9[_0x1cd4bb] || null;
        var _0x1847b5 = _0x47cc36 ? _0x47cc36.bg : "";
        var _0x2434f7 = _0x47cc36 ? _0x47cc36.hasServer : false;
        if (!_0x1847b5) {
          try {
            var _0x4a9055 = _0x180dbb.querySelector(".lcb-card .lcb-card-image");
            _0x1847b5 = _0x4a9055 ? _0x4a9055.style.backgroundImage || "" : "";
            if (!_0x1847b5 && _0x4a9055 && _0x4a9055.getAttribute("data-lcb-lazy-bg") === "1") {
              var _0x242215 = _0x2d7606(_0x4a9055.closest(".lcb-card"));
              if (_0x242215) {
                _0x1847b5 = "url(\"" + _0x242215 + "\")";
              }
            }
          } catch (_0x16d58f) {}
        }
        _0x297a03.push({
          viewId: _0x40ec23,
          name: _0x1cd4bb,
          ct: _0x180dbb.dataset.ct || "movies",
          bg: _0x1847b5,
          hasServer: _0x2434f7
        });
      });
    } catch (_0x3e258c) {}
    return _0x297a03;
  }
  function _0x3d23a0(_0x864f1c, _0x337e15) {
    return _0x864f1c.map(function (_0xdc5f35) {
      var _0x5bcb81 = _0xdc5f35.viewId === _0x337e15 ? " is-active" : "";
      var _0x6f3fba = _0xdc5f35.hasServer ? " has-server-poster" : "";
      var _0x2de6b0 = _0xdc5f35.bg ? " style=\"background-image:" + _0xdc5f35.bg.replace(/"/g, "&quot;") + "\"" : "";
      return "<button type=\"button\" class=\"lcb-sheet-cat atv-cat-group" + _0x5bcb81 + "\" data-view-id=\"" + _0x2acb22(_0xdc5f35.viewId) + "\" data-view-ct=\"" + _0x2acb22(_0xdc5f35.ct) + "\" data-view-name=\"" + _0x2acb22(_0xdc5f35.name) + "\"><div class=\"atv-card-container" + _0x6f3fba + "\"><div class=\"atv-card-poster\"" + _0x2de6b0 + "></div><div class=\"atv-card-shine\"></div><h3 class=\"atv-card-title\">" + _0x2acb22(_0xdc5f35.name) + "</h3></div><span class=\"atv-label\">" + _0x2acb22(_0xdc5f35.name) + "</span></button>";
    }).join("");
  }
  async function _0x5dfdfc(_0x23b95d, _0x166b42) {
    var _0x3341e1 = document.querySelector(".lcb-cat-sheet .lcb-sheet-genres");
    if (!_0x3341e1) {
      return;
    }
    _0x3341e1.innerHTML = "<span class=\"lcb-sheet-genre-loading\">加载子分类…</span>";
    var _0x1f45ab = [];
    try {
      _0x1f45ab = (await _0x1cbeb0(_0x23b95d, _0x166b42, _0x2774b5())) || [];
    } catch (_0x3a00b2) {
      _0x1f45ab = [];
    }
    _0x3341e1 = document.querySelector(".lcb-cat-sheet .lcb-sheet-genres");
    if (!_0x3341e1 || _0x33ceb2.viewId !== _0x23b95d) {
      return;
    }
    var _0x2b5a2d = _0x1f45ab.filter(function (_0x3a094f) {
      return _0x3a094f && _0x3a094f.genre;
    });
    if (!_0x2b5a2d.length) {
      _0x3341e1.innerHTML = "<span class=\"lcb-sheet-genre-empty\">该分类暂无子分类</span>";
      return;
    }
    var _0xcfa91b = "<button type=\"button\" class=\"lcb-sheet-genre lcb-sheet-genre--all" + (_0x33ceb2.genres.length === 0 ? " is-sel" : "") + "\" data-genre=\"\">全部</button>";
    _0xcfa91b += _0x2b5a2d.map(function (_0x4c471c) {
      var _0x493bd6 = _0x33ceb2.genres.indexOf(_0x4c471c.genre) >= 0 ? " is-sel" : "";
      return "<button type=\"button\" class=\"lcb-sheet-genre" + _0x493bd6 + "\" data-genre=\"" + _0x2acb22(_0x4c471c.genre) + "\">" + _0x2acb22(_0x131153(_0x4c471c.label || _0x4c471c.genre)) + "</button>";
    }).join("");
    _0x3341e1.innerHTML = _0xcfa91b;
  }
  var _0x23ae18 = null;
  var _0x3434f3 = 0;
  function _0x183af1() {
    try {
      if (_0x23ae18) {
        _0x23ae18.dead = true;
        if (_0x23ae18.io) {
          try {
            _0x23ae18.io.disconnect();
          } catch (_0x1ff27b) {}
          _0x23ae18.io = null;
        }
        _0x23ae18 = null;
      }
    } catch (_0x512bf4) {}
  }
  function _0x22d1f8(_0x1ccb25) {
    _0x1ccb25.exhausted = true;
    if (_0x1ccb25.io) {
      try {
        _0x1ccb25.io.disconnect();
      } catch (_0x3e1ed1) {}
      _0x1ccb25.io = null;
    }
    if (_0x1ccb25.sentinel && _0x1ccb25.sentinel.parentNode) {
      try {
        _0x1ccb25.sentinel.parentNode.removeChild(_0x1ccb25.sentinel);
      } catch (_0x5b2011) {}
    }
    var _0x317913 = document.querySelector(".lcb-cat-sheet .lcb-sheet-grid");
    if (!_0x317913 || _0x317913.dataset.lcbReq !== _0x1ccb25.token) {
      return;
    }
    if (_0x1ccb25.total === 0) {
      _0x317913.innerHTML = _0x1ccb25.hadError ? "<div class=\"lcb-sheet-empty\">加载失败(网络/服务器超时),请关闭面板后重试</div>" : "<div class=\"lcb-sheet-empty\">没有符合条件的内容</div>";
    }
  }
  async function _0x1adece(_0x583e77) {
    if (_0x583e77.dead || _0x583e77.exhausted || _0x583e77.loading) {
      return;
    }
    _0x583e77.loading = true;
    try {
      if (_0x583e77.page >= 100) {
        _0x22d1f8(_0x583e77);
        return;
      }
      var _0x3c1651 = [];
      var _0x5a6c71 = _0x2774b5();
      if (!_0x5a6c71) {
        _0x22d1f8(_0x583e77);
        return;
      }
      try {
        _0x3c1651 = (await _0x3c43b7(_0x583e77.viewId, _0x2896bc, _0x583e77.genres, _0x583e77.start, _0x5a6c71)) || [];
      } catch (_0x482391) {
        _0x3c1651 = [];
        _0x583e77.hadError = true;
      }
      _0x583e77.page++;
      var _0x4e9ccf = document.querySelector(".lcb-cat-sheet .lcb-sheet-grid");
      if (!_0x4e9ccf || _0x4e9ccf.dataset.lcbReq !== _0x583e77.token) {
        _0x583e77.dead = true;
        if (_0x583e77.io) {
          try {
            _0x583e77.io.disconnect();
          } catch (_0x163bf2) {}
          _0x583e77.io = null;
        }
        return;
      }
      var _0x35951a = _0x3c1651[0] && (_0x3c1651[0].Id || _0x3c1651[0].id) || null;
      if (_0x35951a && _0x35951a === _0x583e77.prevFirstId) {
        _0x22d1f8(_0x583e77);
        return;
      }
      _0x583e77.prevFirstId = _0x35951a;
      if (_0x583e77.firstPage) {
        _0x4e9ccf.innerHTML = "";
      }
      var _0x2c056f = [];
      for (var _0x2bca5a = 0; _0x2bca5a < _0x3c1651.length; _0x2bca5a++) {
        var _0x588c01 = _0x3c1651[_0x2bca5a];
        var _0x4cee3f = _0x588c01 && (_0x588c01.Id || _0x588c01.id);
        if (_0x4cee3f == null) {
          _0x2c056f.push(_0x588c01);
          continue;
        }
        if (_0x583e77.seen.has(_0x4cee3f)) {
          continue;
        }
        _0x583e77.seen.add(_0x4cee3f);
        _0x2c056f.push(_0x588c01);
      }
      if (!_0x583e77.firstPage && _0x3c1651.length && _0x2c056f.length === 0) {
        _0x22d1f8(_0x583e77);
        return;
      }
      if (_0x2c056f.length) {
        var _0x44f29f = "";
        for (var _0x1e59d8 = 0; _0x1e59d8 < _0x2c056f.length; _0x1e59d8++) {
          _0x44f29f += "<div class=\"lcb-sheet-cell\">" + _0x35a36d(_0x2c056f[_0x1e59d8], _0x583e77.ct, _0x5a6c71) + _0x28bf01(_0x2c056f[_0x1e59d8]) + "</div>";
        }
        var _0xe87521 = document.createElement("div");
        _0xe87521.innerHTML = _0x44f29f;
        try {
          _0x489809(_0xe87521);
        } catch (_0x3f9f49) {}
        while (_0xe87521.firstChild) {
          if (_0x583e77.sentinel && _0x583e77.sentinel.parentNode === _0x4e9ccf) {
            _0x4e9ccf.insertBefore(_0xe87521.firstChild, _0x583e77.sentinel);
          } else {
            _0x4e9ccf.appendChild(_0xe87521.firstChild);
          }
        }
        _0x583e77.total += _0x2c056f.length;
      }
      _0x583e77.firstPage = false;
      if (!_0x583e77.canPage || _0x3c1651.length < _0x2896bc) {
        _0x22d1f8(_0x583e77);
        return;
      }
      _0x583e77.start += _0x3c1651.length;
      await new Promise(function (_0x15e190) {
        setTimeout(_0x15e190, 120);
      });
      if (_0x583e77.dead) {
        return;
      }
      if (!_0x583e77.sentinel) {
        _0x583e77.sentinel = document.createElement("div");
        _0x583e77.sentinel.className = "lcb-sheet-sentinel";
        _0x583e77.sentinel.setAttribute("style", "grid-column:1/-1;width:100%;height:1px;padding:0;margin:0;pointer-events:none;");
      }
      if (_0x583e77.sentinel.parentNode !== _0x4e9ccf) {
        _0x4e9ccf.appendChild(_0x583e77.sentinel);
      }
      if (!_0x583e77.io) {
        _0x583e77.io = new IntersectionObserver(function (_0x34aec3) {
          for (var _0x2fd20b = 0; _0x2fd20b < _0x34aec3.length; _0x2fd20b++) {
            if (_0x34aec3[_0x2fd20b].isIntersecting) {
              _0x1adece(_0x583e77);
              break;
            }
          }
        }, {
          root: null,
          rootMargin: "600px 0px 600px 0px"
        });
      } else {
        try {
          _0x583e77.io.unobserve(_0x583e77.sentinel);
        } catch (_0x94de03) {}
      }
      _0x583e77.io.observe(_0x583e77.sentinel);
    } finally {
      _0x583e77.loading = false;
    }
  }
  async function _0x405c06(_0x43d337, _0x483dc0) {
    var _0x2c698c = document.querySelector(".lcb-cat-sheet .lcb-sheet-grid");
    if (!_0x2c698c) {
      return;
    }
    _0x183af1();
    var _0x2c5c2d = (_0x43d337 || "") + "|" + _0x33ceb2.genres.slice().sort().join(",") + "|#" + ++_0x3434f3;
    _0x2c698c.dataset.lcbReq = _0x2c5c2d;
    _0x2c698c.innerHTML = "<div class=\"lcb-sheet-grid-loading\">加载中…</div>";
    var _0x209adf = {
      token: _0x2c5c2d,
      viewId: _0x43d337,
      ct: _0xfef382(_0x483dc0 || "movies"),
      canPage: function () {
        var _0x3912ed = _0x2774b5();
        var _0x3c91e9 = _0x3912ed && _0x3912ed.type;
        return _0x3c91e9 === "emby" || _0x3c91e9 === "jellyfin" || _0x3c91e9 === "plex";
      }(),
      genres: _0x33ceb2.genres.length ? _0x33ceb2.genres.slice() : undefined,
      start: 0,
      page: 0,
      prevFirstId: null,
      seen: new Set(),
      total: 0,
      hadError: false,
      firstPage: true,
      exhausted: false,
      loading: false,
      dead: false,
      sentinel: null,
      io: null
    };
    _0x23ae18 = _0x209adf;
    await _0x1adece(_0x209adf);
  }
  function _0x1d35c2(_0x5d386a, _0x2b6256, _0x206b6a) {
    _0x33ceb2.viewId = _0x5d386a;
    _0x33ceb2.viewCt = _0x2b6256;
    _0x33ceb2.genres = [];
    var _0x42f50c = document.querySelector(".lcb-cat-sheet");
    if (!_0x42f50c) {
      return;
    }
    var _0x456e3a = _0x42f50c.querySelector(".pw-cw-title");
    if (_0x456e3a) {
      _0x456e3a.textContent = (_0x206b6a || "全部") + " · 全部";
    }
    _0x42f50c.querySelectorAll(".lcb-sheet-cat").forEach(function (_0x228e82) {
      _0x228e82.classList.toggle("is-active", _0x228e82.dataset.viewId === _0x5d386a);
    });
    _0x5dfdfc(_0x5d386a, _0x2b6256);
    _0x405c06(_0x5d386a, _0x2b6256);
  }
  function _0x3d370c(_0x3e9120) {
    try {
      if (document.querySelector(".lcb-cat-sheet")) {
        _0x1eec32();
        return;
      }
      var _0x56eddd = _0x2bd953();
      if (!_0x56eddd.length) {
        return;
      }
      var _0x5e1f62 = null;
      for (var _0x1b54c5 = 0; _0x1b54c5 < _0x56eddd.length; _0x1b54c5++) {
        if (_0x56eddd[_0x1b54c5].viewId === _0x3e9120) {
          _0x5e1f62 = _0x56eddd[_0x1b54c5];
          break;
        }
      }
      if (!_0x5e1f62) {
        _0x5e1f62 = _0x56eddd[0];
      }
      _0x33ceb2 = {
        viewId: _0x5e1f62.viewId,
        viewCt: _0x5e1f62.ct,
        genres: []
      };
      if (!_0x3a7def()) {
        return;
      }
      var _0x362435 = document.createElement("div");
      _0x362435.className = "pw-cw-scrim lcb-sheet-scrim";
      _0x362435.addEventListener("click", _0x1eec32);
      var _0xb470ae = document.createElement("div");
      _0xb470ae.className = "pw-cw-sheet lcb-cat-sheet";
      _0xb470ae.innerHTML = "<div class=\"pw-cw-grabber\"></div><div class=\"pw-cw-head\"><span class=\"pw-cw-title\">" + _0x2acb22(_0x5e1f62.name) + " · 全部</span><button class=\"pw-cw-close\" type=\"button\" title=\"收起\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg></button></div><div class=\"pw-cw-body\"><div class=\"lcb-sheet-cats-wrap\"><button class=\"lcb-sheet-cats-nav lcb-sheet-cats-nav--left\" type=\"button\" aria-label=\"向左滚动\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"15 6 9 12 15 18\"></polyline></svg></button><div class=\"lcb-sheet-cats\">" + _0x3d23a0(_0x56eddd, _0x5e1f62.viewId) + "</div><button class=\"lcb-sheet-cats-nav lcb-sheet-cats-nav--right\" type=\"button\" aria-label=\"向右滚动\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"9 6 15 12 9 18\"></polyline></svg></button></div><div class=\"lcb-sheet-filterbar\"><span class=\"lcb-sheet-filter-label\">子分类筛选 · 可多选</span><div class=\"lcb-sheet-fbar-actions\"><button class=\"lcb-sheet-toggle\" type=\"button\" data-collapsed=\"0\" title=\"收起子分类\" aria-label=\"收起或展开子分类\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 15 12 9 18 15\"></polyline></svg></button><div class=\"lib-sort-wrapper lcb-sheet-sort-wrap\" id=\"lcbSheetSortWrapper\" style=\"position:relative;\"><span class=\"lib-section-more\" id=\"lcbSheetSortBtn\"></span></div></div></div><div class=\"lcb-sheet-genres\"></div><div class=\"lcb-sheet-grid\"></div></div>";
      document.body.appendChild(_0x362435);
      document.body.appendChild(_0xb470ae);
      var _0x5050db = _0xb470ae.querySelector(".pw-cw-close");
      if (_0x5050db) {
        _0x5050db.addEventListener("click", _0x1eec32);
      }
      var _0x20fbe2 = _0xb470ae.querySelector("#lcbSheetSortBtn");
      var _0x304f30 = _0xb470ae.querySelector("#lcbSheetSortWrapper");
      var _0x29d58d = {
        Random: "随机",
        CommunityRating: "评分",
        KopAgeRating: "观影年龄评级",
        KopPopularity: "热度",
        PremiereDate: "上映日期",
        DateCreated: "最近添加",
        DatePlayed: "最近播放",
        PlayCount: "播放次数",
        Runtime: "片长",
        KopSize: "大小",
        SortName: "名称"
      };
      function _0x1cd005() {
        if (!_0x20fbe2) {
          return;
        }
        var _0x349b1a = window.libCurrentSort || "PremiereDate";
        var _0x34cdad = window.libCurrentSortOrder || "Descending";
        var _0x558887 = _0x29d58d[_0x349b1a] || "上映日期";
        var _0x104411 = _0x349b1a === "Random" ? "" : " " + (_0x34cdad === "Ascending" ? "↑" : "↓");
        _0x20fbe2.setAttribute("title", "排序 · " + _0x558887 + _0x104411);
        _0x20fbe2.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17 4v16\"/><path d=\"M13 8l4-4 4 4\"/><path d=\"M7 20V4\"/><path d=\"M3 16l4 4 4-4\"/></svg>";
      }
      _0x1cd005();
      if (_0x20fbe2 && _0x304f30) {
        _0x20fbe2.addEventListener("click", function (_0x31fa15) {
          _0x31fa15.stopPropagation();
          var _0xcfd1b0 = _0x304f30.querySelector(".lib-sort-menu");
          if (_0xcfd1b0) {
            _0xcfd1b0.remove();
            return;
          }
          var _0x2e3417 = [{
            label: "随机",
            sort: "Random",
            noDir: true
          }, {
            label: "评分",
            sort: "CommunityRating"
          }, {
            label: "观影年龄评级",
            sort: "KopAgeRating"
          }, {
            label: "热度",
            sort: "KopPopularity"
          }, {
            label: "上映日期",
            sort: "PremiereDate"
          }, {
            label: "最近添加",
            sort: "DateCreated"
          }, {
            label: "最近播放",
            sort: "DatePlayed"
          }, {
            label: "播放次数",
            sort: "PlayCount"
          }, {
            label: "片长",
            sort: "Runtime"
          }, {
            label: "大小",
            sort: "KopSize"
          }, {
            label: "名称",
            sort: "SortName"
          }];
          var _0x315efb = document.createElement("div");
          _0x315efb.className = "lib-sort-menu";
          _0x315efb.innerHTML = _0x2e3417.map(function (_0x650fe7) {
            var _0x2605f8 = window.libCurrentSort === _0x650fe7.sort;
            var _0x48d7d7 = _0x2605f8 ? window.libCurrentSortOrder || "Descending" : typeof window._kopSortDefaultOrder === "function" ? window._kopSortDefaultOrder(_0x650fe7.sort) : "Ascending";
            var _0x48f949 = _0x650fe7.noDir ? "" : "<span class=\"lib-sort-dir\">" + (_0x48d7d7 === "Ascending" ? "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 14 12 8 18 14\"></polyline></svg>" : "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 10 12 16 18 10\"></polyline></svg>") + "</span>";
            return "<div class=\"lib-sort-option" + (_0x2605f8 ? " active" : "") + "\" data-sort=\"" + _0x650fe7.sort + "\" data-nodir=\"" + (_0x650fe7.noDir ? 1 : 0) + "\"><span class=\"lib-sort-opt-label\">" + _0x650fe7.label + "</span>" + _0x48f949 + "</div>";
          }).join("");
          _0x304f30.appendChild(_0x315efb);
          _0x315efb.querySelectorAll(".lib-sort-option").forEach(function (_0x3fa7b6) {
            _0x3fa7b6.addEventListener("click", function (_0x5131d9) {
              _0x5131d9.stopPropagation();
              var _0x4cb452 = _0x3fa7b6.dataset.sort;
              var _0x1e0ee6 = _0x3fa7b6.dataset.nodir === "1";
              if (window.libCurrentSort === _0x4cb452 && !_0x1e0ee6) {
                window.libCurrentSortOrder = window.libCurrentSortOrder === "Ascending" ? "Descending" : "Ascending";
              } else {
                window.libCurrentSort = _0x4cb452;
                window.libCurrentSortOrder = _0x1e0ee6 ? "Descending" : typeof window._kopSortDefaultOrder === "function" ? window._kopSortDefaultOrder(_0x4cb452) : "Ascending";
              }
              try {
                localStorage.setItem("cinema_lib_sort_field", window.libCurrentSort);
                localStorage.setItem("cinema_lib_sort_order", window.libCurrentSortOrder);
              } catch (_0x3c6422) {}
              _0x1cd005();
              try {
                if (typeof window._libSyncSortBtnLabel === "function") {
                  window._libSyncSortBtnLabel();
                }
              } catch (_0x52db80) {}
              _0x315efb.remove();
              try {
                _0x405c06(_0x33ceb2.viewId, _0x33ceb2.viewCt);
              } catch (_0x27351b) {}
              try {
                if (typeof window.lcbReload === "function") {
                  window.lcbReload();
                }
              } catch (_0x4d0658) {}
            });
          });
          setTimeout(function () {
            function _0x5411dd(_0xfad6b7) {
              if (!_0x315efb.contains(_0xfad6b7.target) && _0xfad6b7.target !== _0x20fbe2 && !_0x20fbe2.contains(_0xfad6b7.target)) {
                _0x315efb.remove();
                document.removeEventListener("click", _0x5411dd);
              }
            }
            document.addEventListener("click", _0x5411dd);
          }, 10);
        });
      }
      try {
        _0xb84cfb(_0xb470ae);
      } catch (_0x2aa328) {}
      document.addEventListener("keydown", _0xaffac0);
      var _0x22f9cf = _0xb470ae.querySelector(".lcb-sheet-cats");
      if (_0x22f9cf) {
        _0x22f9cf.addEventListener("click", function (_0xe575ad) {
          var _0x3cc9e0 = _0xe575ad.target && _0xe575ad.target.closest ? _0xe575ad.target.closest(".lcb-sheet-cat") : null;
          if (!_0x3cc9e0) {
            return;
          }
          var _0x324adc = _0x3cc9e0.dataset.viewId;
          if (!_0x324adc || _0x324adc === _0x33ceb2.viewId) {
            return;
          }
          _0x1d35c2(_0x324adc, _0x3cc9e0.dataset.viewCt || "movies", _0x3cc9e0.dataset.viewName || "");
        });
      }
      if (_0x22f9cf && window.PolarisHorizontalScroll) {
        window.PolarisHorizontalScroll.enhance(_0x22f9cf, {
          host: _0x22f9cf.parentElement,
          rail: true,
          railLayout: "flow"
        });
      }
      var _0x292484 = _0xb470ae.querySelector(".lcb-sheet-cats-nav--left");
      var _0x305fc4 = _0xb470ae.querySelector(".lcb-sheet-cats-nav--right");
      if (_0x292484 && _0x22f9cf) {
        _0x292484.addEventListener("click", function () {
          _0x22f9cf.scrollBy({
            left: -464,
            behavior: "smooth"
          });
        });
      }
      if (_0x305fc4 && _0x22f9cf) {
        _0x305fc4.addEventListener("click", function () {
          _0x22f9cf.scrollBy({
            left: 464,
            behavior: "smooth"
          });
        });
      }
      var _0x3ce7ba = _0xb470ae.querySelector(".lcb-sheet-genres");
      if (_0x3ce7ba) {
        _0x3ce7ba.addEventListener("click", function (_0x4327a0) {
          var _0xf12bf4 = _0x4327a0.target && _0x4327a0.target.closest ? _0x4327a0.target.closest(".lcb-sheet-genre") : null;
          if (!_0xf12bf4) {
            return;
          }
          var _0x28d37a = _0xf12bf4.dataset.genre || "";
          if (!_0x28d37a) {
            _0x33ceb2.genres = [];
          } else {
            var _0x4eb9ed = _0x33ceb2.genres.indexOf(_0x28d37a);
            if (_0x4eb9ed >= 0) {
              _0x33ceb2.genres.splice(_0x4eb9ed, 1);
            } else {
              _0x33ceb2.genres.push(_0x28d37a);
            }
          }
          _0x3ce7ba.querySelectorAll(".lcb-sheet-genre").forEach(function (_0x30945a) {
            var _0x42c061 = _0x30945a.dataset.genre || "";
            if (!_0x42c061) {
              _0x30945a.classList.toggle("is-sel", _0x33ceb2.genres.length === 0);
            } else {
              _0x30945a.classList.toggle("is-sel", _0x33ceb2.genres.indexOf(_0x42c061) >= 0);
            }
          });
          _0x405c06(_0x33ceb2.viewId, _0x33ceb2.viewCt);
        });
      }
      var _0x2e3d77 = _0xb470ae.querySelector(".lcb-sheet-toggle");
      if (_0x2e3d77) {
        _0x2e3d77.addEventListener("click", function () {
          var _0x3a9969 = _0x2e3d77.dataset.collapsed !== "1";
          _0x2e3d77.dataset.collapsed = _0x3a9969 ? "1" : "0";
          _0x2e3d77.title = _0x3a9969 ? "展开子分类" : "收起子分类";
          _0x2e3d77.innerHTML = _0x3a9969 ? "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg>" : "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 15 12 9 18 15\"></polyline></svg>";
          if (_0x3ce7ba) {
            _0x3ce7ba.classList.toggle("is-collapsed", _0x3a9969);
          }
        });
      }
      var _0x4132a8 = _0xb470ae.querySelector(".lcb-sheet-grid");
      if (_0x4132a8) {
        _0x4132a8.addEventListener("click", function (_0x9a47d7) {
          if (_0x9a47d7.target && _0x9a47d7.target.closest && _0x9a47d7.target.closest(".lcb-card")) {}
        });
      }
      requestAnimationFrame(function () {
        _0x362435.classList.add("active");
        _0xb470ae.classList.add("active");
      });
      _0x5dfdfc(_0x5e1f62.viewId, _0x5e1f62.ct);
      _0x405c06(_0x5e1f62.viewId, _0x5e1f62.ct);
    } catch (_0x4c8887) {
      _0x1d8146();
      console.warn("[分类全屏面板] 打开失败:", _0x4c8887);
    }
  }
  try {
    window.lcbOpenCategorySheet = _0x3d370c;
  } catch (_0x254701) {}
  var _0x57c32e = {
    req: 0,
    boxsets: [],
    activeId: null,
    viewName: "合集"
  };
  var _0x47e5df = {};
  var _0x32e20a = 300000;
  function _0x3067f1(_0x1e7d6b, _0x3131e3) {
    return (_0x3131e3 ? _0x1330cb(_0x3131e3.server) : "") + "|" + String(_0x1e7d6b || "");
  }
  function _0x166954(_0xd60117, _0x57db9a) {
    var _0x2dd9c1 = _0x2774b5();
    return _0xd60117.map(function (_0xf7c40c) {
      var _0x25f59a = String(_0xf7c40c.Id) === String(_0x57db9a) ? " is-active" : "";
      var _0x55593c = "";
      try {
        _0x55593c = _0xbf269f(_0xf7c40c, "Backdrop", _0x2dd9c1) || _0xbf269f(_0xf7c40c, "Thumb", _0x2dd9c1) || _0xbf269f(_0xf7c40c, "Primary", _0x2dd9c1) || "";
      } catch (_0x4ec309) {}
      var _0x4245d7 = _0x55593c ? " style=\"background-image:url('" + _0x55593c.replace(/'/g, "%27").replace(/"/g, "&quot;") + "')\"" : "";
      var _0x3172e9 = _0x55593c ? " has-server-poster" : "";
      return "<button type=\"button\" class=\"lcb-sheet-cat atv-cat-group" + _0x25f59a + "\" data-boxset-id=\"" + _0x2acb22(_0xf7c40c.Id) + "\" data-boxset-name=\"" + _0x2acb22(_0xf7c40c.Name) + "\"><div class=\"atv-card-container" + _0x3172e9 + "\"><div class=\"atv-card-poster\"" + _0x4245d7 + "></div><div class=\"atv-card-shine\"></div><h3 class=\"atv-card-title\">" + _0x2acb22(_0xf7c40c.Name) + "</h3></div><span class=\"atv-label\">" + _0x2acb22(_0xf7c40c.Name) + "</span></button>";
    }).join("");
  }
  function _0x285f49(_0x33eb09) {
    var _0x432fd5 = window.libCurrentSort || "PremiereDate";
    var _0x1fd7ee = window.libCurrentSortOrder === "Ascending" ? 1 : -1;
    if (_0x432fd5 === "Random") {
      for (var _0x5dc733 = _0x33eb09.length - 1; _0x5dc733 > 0; _0x5dc733--) {
        var _0x120037 = Math.floor(Math.random() * (_0x5dc733 + 1));
        var _0x324bd2 = _0x33eb09[_0x5dc733];
        _0x33eb09[_0x5dc733] = _0x33eb09[_0x120037];
        _0x33eb09[_0x120037] = _0x324bd2;
      }
      return _0x33eb09;
    }
    if (_0x432fd5 === "SortName") {
      _0x33eb09.sort(function (_0x3e9aaf, _0x190d09) {
        return String(_0x3e9aaf && _0x3e9aaf.Name || "").localeCompare(String(_0x190d09 && _0x190d09.Name || ""), "zh") * _0x1fd7ee;
      });
      return _0x33eb09;
    }
    function _0x3ac68e(_0x4a0f09) {
      if (_0x4a0f09 && _0x4a0f09.ProductionYear) {
        return Date.UTC(_0x4a0f09.ProductionYear, 0, 1);
      } else {
        return 0;
      }
    }
    function _0x574f4b(_0xc6dfa8) {
      if (!_0xc6dfa8) {
        return 0;
      }
      switch (_0x432fd5) {
        case "CommunityRating":
          return _0xc6dfa8.CommunityRating || 0;
        case "Runtime":
          return _0xc6dfa8.RunTimeTicks || 0;
        case "PlayCount":
          return _0xc6dfa8.UserData && _0xc6dfa8.UserData.PlayCount || 0;
        case "DatePlayed":
          return _0xc6dfa8.UserData && _0xc6dfa8.UserData.LastPlayedDate && Date.parse(_0xc6dfa8.UserData.LastPlayedDate) || 0;
        case "DateCreated":
          return _0xc6dfa8.DateCreated && Date.parse(_0xc6dfa8.DateCreated) || _0x3ac68e(_0xc6dfa8);
        case "KopPopularity":
        case "KopSize":
        case "KopAgeRating":
          if (typeof window._kopSortValue === "function") {
            return window._kopSortValue(_0xc6dfa8, _0x432fd5);
          } else {
            return null;
          }
        case "PremiereDate":
        default:
          return _0xc6dfa8.PremiereDate && Date.parse(_0xc6dfa8.PremiereDate) || _0x3ac68e(_0xc6dfa8);
      }
    }
    _0x33eb09.sort(function (_0x31b710, _0x31b5bf) {
      var _0x42d3b1 = _0x574f4b(_0x31b710);
      var _0x384ea6 = _0x574f4b(_0x31b5bf);
      if (_0x432fd5 === "KopAgeRating") {
        if (_0x42d3b1 == null && _0x384ea6 != null) {
          return 1;
        }
        if (_0x384ea6 == null && _0x42d3b1 != null) {
          return -1;
        }
      }
      if (_0x42d3b1 === _0x384ea6) {
        return String(_0x31b710 && _0x31b710.Name || "").localeCompare(String(_0x31b5bf && _0x31b5bf.Name || ""), "zh-Hans-CN");
      }
      return (_0x42d3b1 - _0x384ea6) * _0x1fd7ee;
    });
    return _0x33eb09;
  }
  async function _0x23c03b(_0x233766) {
    var _0x54ba99 = document.querySelector(".lcb-boxset-sheet .lcb-sheet-grid");
    if (!_0x54ba99 || !_0x233766) {
      return;
    }
    var _0x345788 = _0x2774b5();
    if (!_0x345788) {
      return;
    }
    var _0x6e2a3c = _0x3067f1(_0x233766, _0x345788);
    var _0x48d7cd = "bs|" + _0x6e2a3c + "|" + (window.libCurrentSort || "") + "|" + (window.libCurrentSortOrder || "");
    _0x54ba99.dataset.lcbReq = _0x48d7cd;
    _0x54ba99.innerHTML = "<div class=\"lcb-sheet-grid-loading\">加载中…</div>";
    var _0x3ecd39 = [];
    var _0xb30157 = Date.now();
    var _0x6b7e6b = _0x47e5df[_0x6e2a3c];
    if (_0x6b7e6b && _0xb30157 - _0x6b7e6b.ts < _0x32e20a) {
      _0x3ecd39 = Array.isArray(_0x6b7e6b.data) ? _0x6b7e6b.data.slice(0, _0x33b0f4) : [];
    } else {
      var _0x4022fe = _0x34382d(_0x345788, _0x233766);
      if (window.CinemaCache && typeof window.CinemaCache.read === "function") {
        try {
          var _0xfef87f = await window.CinemaCache.read("cinema_cv_children.json", _0x4022fe);
          if (_0xfef87f && Array.isArray(_0xfef87f) && _0xfef87f.length) {
            _0x3ecd39 = _0xfef87f.slice(0, _0x33b0f4);
            _0x47e5df[_0x6e2a3c] = {
              data: _0x3ecd39,
              ts: _0xb30157
            };
          }
        } catch (_0x41154d) {}
      }
      if (!_0x3ecd39.length) {
        try {
          _0x3ecd39 = (await _0x2c30c2(_0x233766, _0x345788)) || [];
        } catch (_0x170e66) {
          _0x3ecd39 = [];
        }
        if (_0x3ecd39.length) {
          _0x47e5df[_0x6e2a3c] = {
            data: _0x3ecd39,
            ts: _0xb30157
          };
          try {
            if (window.CinemaCache && typeof window.CinemaCache.write === "function") {
              window.CinemaCache.write("cinema_cv_children.json", _0x3ecd39, _0x4022fe);
            }
          } catch (_0x29cfaa) {}
        }
      }
    }
    _0x54ba99 = document.querySelector(".lcb-boxset-sheet .lcb-sheet-grid");
    if (!_0x54ba99 || _0x54ba99.dataset.lcbReq !== _0x48d7cd) {
      return;
    }
    if (window.libCurrentSort === "KopPopularity" && typeof window._kopEnsurePopularity === "function") {
      try {
        await window._kopEnsurePopularity(_0x3ecd39);
      } catch (_0x2f2052) {}
      _0x54ba99 = document.querySelector(".lcb-boxset-sheet .lcb-sheet-grid");
      if (!_0x54ba99 || _0x54ba99.dataset.lcbReq !== _0x48d7cd) {
        return;
      }
    }
    _0x3ecd39 = _0x285f49(_0x3ecd39.slice());
    var _0x5cf445 = "";
    for (var _0x1fd8c4 = 0; _0x1fd8c4 < _0x3ecd39.length; _0x1fd8c4++) {
      var _0x40e6dc = _0x3ecd39[_0x1fd8c4] && _0x3ecd39[_0x1fd8c4].Type === "Series" ? "tv" : "movie";
      _0x5cf445 += "<div class=\"lcb-sheet-cell\">" + _0x35a36d(_0x3ecd39[_0x1fd8c4], _0x40e6dc, _0x345788) + _0x28bf01(_0x3ecd39[_0x1fd8c4]) + "</div>";
    }
    _0x54ba99.innerHTML = _0x5cf445 || "<div class=\"lcb-sheet-empty\">该合集暂无影片</div>";
    try {
      _0x489809(_0x54ba99);
    } catch (_0x4a89d1) {}
  }
  function _0x2b6dff(_0x40e56c, _0xe9cd79) {
    _0x57c32e.activeId = _0x40e56c;
    var _0x21b480 = document.querySelector(".lcb-boxset-sheet");
    if (!_0x21b480) {
      return;
    }
    var _0x509668 = _0x21b480.querySelector(".pw-cw-title");
    if (_0x509668) {
      _0x509668.textContent = (_0xe9cd79 || _0x57c32e.viewName || "合集") + " · 全部";
    }
    _0x21b480.querySelectorAll(".lcb-sheet-cat").forEach(function (_0x5103d2) {
      _0x5103d2.classList.toggle("is-active", String(_0x5103d2.dataset.boxsetId) === String(_0x40e56c));
    });
    _0x23c03b(_0x40e56c);
  }
  async function _0x35bc82(_0x22a589, _0x4510da, _0x355a82, _0x3c09cc) {
    try {
      if (document.querySelector(".lcb-cat-sheet")) {
        _0x1eec32();
        return;
      }
      var _0x40b464 = ++_0x57c32e.req;
      if (!_0x3a7def()) {
        return;
      }
      var _0x202e12 = _0x2774b5();
      var _0x14e58e = _0x202e12.server;
      var _0x5c7587 = _0x202e12.token;
      var _0x12ac96 = document.createElement("div");
      _0x12ac96.className = "pw-cw-scrim lcb-sheet-scrim";
      _0x12ac96.addEventListener("click", _0x1eec32);
      var _0x592635 = document.createElement("div");
      _0x592635.className = "pw-cw-sheet lcb-cat-sheet lcb-boxset-sheet";
      _0x592635.innerHTML = "<div class=\"pw-cw-grabber\"></div><div class=\"pw-cw-head\"><span class=\"pw-cw-title\">合集 · 全部</span><button class=\"pw-cw-close\" type=\"button\" title=\"收起\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg></button></div><div class=\"pw-cw-body\"><div class=\"lcb-sheet-cats-wrap\"><button class=\"lcb-sheet-cats-nav lcb-sheet-cats-nav--left\" type=\"button\" aria-label=\"向左滚动\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"15 6 9 12 15 18\"></polyline></svg></button><div class=\"lcb-sheet-cats\"><span class=\"lcb-sheet-genre-loading\">加载合集…</span></div><button class=\"lcb-sheet-cats-nav lcb-sheet-cats-nav--right\" type=\"button\" aria-label=\"向右滚动\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"9 6 15 12 9 18\"></polyline></svg></button></div><div class=\"lcb-sheet-filterbar\"><span class=\"lcb-sheet-filter-label\">合集 · 点击封面切换</span><div class=\"lcb-sheet-fbar-actions\"><div class=\"lib-sort-wrapper lcb-sheet-sort-wrap\" id=\"lcbBoxsetSortWrapper\" style=\"position:relative;\"><span class=\"lib-section-more\" id=\"lcbBoxsetSortBtn\"></span></div></div></div><div class=\"lcb-sheet-grid\"></div></div>";
      document.body.appendChild(_0x12ac96);
      document.body.appendChild(_0x592635);
      var _0x3bab6c = _0x592635.querySelector(".pw-cw-close");
      if (_0x3bab6c) {
        _0x3bab6c.addEventListener("click", _0x1eec32);
      }
      try {
        _0xb84cfb(_0x592635);
      } catch (_0x2e12db) {}
      document.addEventListener("keydown", _0xaffac0);
      var _0x22e762 = _0x592635.querySelector("#lcbBoxsetSortBtn");
      var _0x5b512e = _0x592635.querySelector("#lcbBoxsetSortWrapper");
      var _0x5bd007 = {
        Random: "随机",
        CommunityRating: "评分",
        KopAgeRating: "观影年龄评级",
        KopPopularity: "热度",
        PremiereDate: "上映日期",
        DateCreated: "最近添加",
        DatePlayed: "最近播放",
        PlayCount: "播放次数",
        Runtime: "片长",
        KopSize: "大小",
        SortName: "名称"
      };
      function _0x5eb7d4() {
        if (!_0x22e762) {
          return;
        }
        var _0x1dd1e4 = window.libCurrentSort || "PremiereDate";
        var _0xddbba4 = window.libCurrentSortOrder || "Descending";
        var _0x17b361 = _0x5bd007[_0x1dd1e4] || "上映日期";
        var _0x2b5a73 = _0x1dd1e4 === "Random" ? "" : " " + (_0xddbba4 === "Ascending" ? "↑" : "↓");
        _0x22e762.setAttribute("title", "排序 · " + _0x17b361 + _0x2b5a73);
        _0x22e762.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17 4v16\"/><path d=\"M13 8l4-4 4 4\"/><path d=\"M7 20V4\"/><path d=\"M3 16l4 4 4-4\"/></svg>";
      }
      _0x5eb7d4();
      if (_0x22e762 && _0x5b512e) {
        _0x22e762.addEventListener("click", function (_0x539f6e) {
          _0x539f6e.stopPropagation();
          var _0x51f19b = _0x5b512e.querySelector(".lib-sort-menu");
          if (_0x51f19b) {
            _0x51f19b.remove();
            return;
          }
          var _0x159d73 = [{
            label: "随机",
            sort: "Random",
            noDir: true
          }, {
            label: "评分",
            sort: "CommunityRating"
          }, {
            label: "观影年龄评级",
            sort: "KopAgeRating"
          }, {
            label: "热度",
            sort: "KopPopularity"
          }, {
            label: "上映日期",
            sort: "PremiereDate"
          }, {
            label: "最近添加",
            sort: "DateCreated"
          }, {
            label: "最近播放",
            sort: "DatePlayed"
          }, {
            label: "播放次数",
            sort: "PlayCount"
          }, {
            label: "片长",
            sort: "Runtime"
          }, {
            label: "大小",
            sort: "KopSize"
          }, {
            label: "名称",
            sort: "SortName"
          }];
          var _0x2f47fb = document.createElement("div");
          _0x2f47fb.className = "lib-sort-menu";
          _0x2f47fb.innerHTML = _0x159d73.map(function (_0x5ede31) {
            var _0x281924 = window.libCurrentSort === _0x5ede31.sort;
            var _0x73b588 = _0x281924 ? window.libCurrentSortOrder || "Descending" : typeof window._kopSortDefaultOrder === "function" ? window._kopSortDefaultOrder(_0x5ede31.sort) : "Ascending";
            var _0x47033d = _0x5ede31.noDir ? "" : "<span class=\"lib-sort-dir\">" + (_0x73b588 === "Ascending" ? "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 14 12 8 18 14\"></polyline></svg>" : "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 10 12 16 18 10\"></polyline></svg>") + "</span>";
            return "<div class=\"lib-sort-option" + (_0x281924 ? " active" : "") + "\" data-sort=\"" + _0x5ede31.sort + "\" data-nodir=\"" + (_0x5ede31.noDir ? 1 : 0) + "\"><span class=\"lib-sort-opt-label\">" + _0x5ede31.label + "</span>" + _0x47033d + "</div>";
          }).join("");
          _0x5b512e.appendChild(_0x2f47fb);
          _0x2f47fb.querySelectorAll(".lib-sort-option").forEach(function (_0x1faea2) {
            _0x1faea2.addEventListener("click", function (_0x4ed958) {
              _0x4ed958.stopPropagation();
              var _0x294580 = _0x1faea2.dataset.sort;
              var _0x960adf = _0x1faea2.dataset.nodir === "1";
              if (window.libCurrentSort === _0x294580 && !_0x960adf) {
                window.libCurrentSortOrder = window.libCurrentSortOrder === "Ascending" ? "Descending" : "Ascending";
              } else {
                window.libCurrentSort = _0x294580;
                window.libCurrentSortOrder = _0x960adf ? "Descending" : typeof window._kopSortDefaultOrder === "function" ? window._kopSortDefaultOrder(_0x294580) : "Ascending";
              }
              try {
                localStorage.setItem("cinema_lib_sort_field", window.libCurrentSort);
                localStorage.setItem("cinema_lib_sort_order", window.libCurrentSortOrder);
              } catch (_0x5a1608) {}
              _0x5eb7d4();
              try {
                if (typeof window._libSyncSortBtnLabel === "function") {
                  window._libSyncSortBtnLabel();
                }
              } catch (_0x2d0359) {}
              _0x2f47fb.remove();
              try {
                if (_0x57c32e.activeId) {
                  _0x23c03b(_0x57c32e.activeId);
                }
              } catch (_0x265677) {}
              try {
                if (typeof window.lcbReload === "function") {
                  window.lcbReload();
                }
              } catch (_0x54d420) {}
            });
          });
          setTimeout(function () {
            function _0x50880f(_0x45edde) {
              if (!_0x2f47fb.contains(_0x45edde.target) && _0x45edde.target !== _0x22e762 && !_0x22e762.contains(_0x45edde.target)) {
                _0x2f47fb.remove();
                document.removeEventListener("click", _0x50880f);
              }
            }
            document.addEventListener("click", _0x50880f);
          }, 10);
        });
      }
      var _0x3d0e4b = _0x592635.querySelector(".lcb-sheet-cats");
      if (_0x3d0e4b) {
        if (window.PolarisHorizontalScroll) {
          window.PolarisHorizontalScroll.enhance(_0x3d0e4b, {
            host: _0x3d0e4b.parentElement,
            rail: true,
            railLayout: "flow"
          });
        }
        _0x3d0e4b.addEventListener("click", function (_0x205bb7) {
          var _0x2b43dd = _0x205bb7.target && _0x205bb7.target.closest ? _0x205bb7.target.closest(".lcb-sheet-cat") : null;
          if (!_0x2b43dd) {
            return;
          }
          var _0x2f8195 = _0x2b43dd.dataset.boxsetId;
          if (!_0x2f8195 || String(_0x2f8195) === String(_0x57c32e.activeId)) {
            return;
          }
          _0x2b6dff(_0x2f8195, _0x2b43dd.dataset.boxsetName || "");
        });
      }
      var _0x491e9b = _0x592635.querySelector(".lcb-sheet-cats-nav--left");
      var _0x8b294e = _0x592635.querySelector(".lcb-sheet-cats-nav--right");
      if (_0x491e9b && _0x3d0e4b) {
        _0x491e9b.addEventListener("click", function () {
          _0x3d0e4b.scrollBy({
            left: -464,
            behavior: "smooth"
          });
        });
      }
      if (_0x8b294e && _0x3d0e4b) {
        _0x8b294e.addEventListener("click", function () {
          _0x3d0e4b.scrollBy({
            left: 464,
            behavior: "smooth"
          });
        });
      }
      requestAnimationFrame(function () {
        _0x12ac96.classList.add("active");
        _0x592635.classList.add("active");
      });
      var _0x12b2b0 = "";
      var _0x1c5b58 = null;
      if (_0x22a589) {
        _0x12b2b0 = _0x22a589;
        _0x57c32e.viewName = _0x4510da || "合集";
      } else {
        try {
          if (typeof window.libDetectServerCapabilities === "function") {
            _0x1c5b58 = await window.libDetectServerCapabilities(_0x202e12.server, {
              signal: _0x202e12.signal,
              priority: "foreground",
              timeoutMs: 10000,
              retryTransient: false
            });
          }
        } catch (_0x4965cc) {}
        if (_0x40b464 !== _0x57c32e.req || !document.body.contains(_0x592635)) {
          return;
        }
        _0x12b2b0 = _0x1c5b58 && _0x1c5b58.supportsBoxset && _0x1c5b58.boxsetViewId || "";
        _0x57c32e.viewName = _0x1c5b58 && _0x1c5b58.boxsetViewName || "合集";
      }
      var _0x3878a5 = _0x592635.querySelector(".lcb-sheet-grid");
      if (!_0x12b2b0) {
        if (_0x3d0e4b) {
          _0x3d0e4b.innerHTML = "<span class=\"lcb-sheet-genre-empty\">当前服务器不支持合集功能</span>";
        }
        if (_0x3878a5) {
          _0x3878a5.innerHTML = "<div class=\"lcb-sheet-empty\">当前服务器不支持合集功能</div>";
        }
        return;
      }
      var _0x280845 = [];
      var _0x2d8956 = _0x34382d(_0x202e12, _0x12b2b0);
      if (window.CinemaCache && typeof window.CinemaCache.read === "function") {
        try {
          var _0x4e3f4f = await window.CinemaCache.read("cinema_cv_boxsets.json", _0x2d8956);
          if (_0x4e3f4f && Array.isArray(_0x4e3f4f) && _0x4e3f4f.length) {
            _0x280845 = _0x4e3f4f.slice(0, _0x477c96);
          }
        } catch (_0x47221c) {}
      }
      if (!_0x280845.length) {
        try {
          _0x280845 = (await _0x4996d7(_0x12b2b0, _0x202e12)) || [];
        } catch (_0x1a1aea) {
          _0x280845 = [];
        }
        if (_0x280845.length) {
          try {
            if (window.CinemaCache && typeof window.CinemaCache.write === "function") {
              window.CinemaCache.write("cinema_cv_boxsets.json", _0x280845, _0x2d8956);
            }
          } catch (_0x4f7d2a) {}
        }
      }
      if (_0x40b464 !== _0x57c32e.req || !document.body.contains(_0x592635)) {
        return;
      }
      _0x57c32e.boxsets = _0x280845;
      if (!_0x280845.length) {
        if (_0x3d0e4b) {
          _0x3d0e4b.innerHTML = "<span class=\"lcb-sheet-genre-empty\">暂无合集内容</span>";
        }
        if (_0x3878a5) {
          _0x3878a5.innerHTML = "<div class=\"lcb-sheet-empty\">暂无合集内容</div>";
        }
        return;
      }
      var _0x3dd60f = null;
      if (_0x355a82) {
        for (var _0x8cc8d0 = 0; _0x8cc8d0 < _0x280845.length; _0x8cc8d0++) {
          if (_0x280845[_0x8cc8d0] && String(_0x280845[_0x8cc8d0].Id) === String(_0x355a82)) {
            _0x3dd60f = _0x280845[_0x8cc8d0];
            break;
          }
        }
      }
      var _0x51a170 = _0x3dd60f || _0x280845[0];
      _0x57c32e.activeId = _0x51a170.Id;
      if (_0x3d0e4b) {
        _0x3d0e4b.innerHTML = _0x166954(_0x280845, _0x57c32e.activeId);
      }
      _0x2b6dff(_0x57c32e.activeId, _0x51a170.Name || _0x3c09cc || "");
      if (_0x3d0e4b) {
        requestAnimationFrame(function () {
          try {
            var _0x31d72d = _0x3d0e4b.querySelector(".lcb-sheet-cat.is-active");
            if (_0x31d72d && typeof _0x31d72d.scrollIntoView === "function") {
              _0x31d72d.scrollIntoView({
                inline: "center",
                block: "nearest"
              });
            }
          } catch (_0x1cb5f8) {}
        });
      }
    } catch (_0xa9a980) {
      _0x1d8146();
      console.warn("[合集面板] 打开失败:", _0xa9a980);
    }
  }
  try {
    window.lcbOpenBoxsetSheet = _0x35bc82;
  } catch (_0x1ef456) {}
  window.lcbReload = function (_0x2e41a6) {
    try {
      if (_0x2e41a6 !== undefined) {
        _0x5a3d4b();
        var _0xa41da4 = _0x2e41a6 === null ? _0x3a7d30() : null;
        var _0x3a3ff3 = _0x2e41a6 === null ? _0xa41da4 && _0xa41da4.url || "" : _0x2e41a6 && _0x2e41a6.url ? _0x2e41a6.url : "";
        var _0x1a2695 = _0x2e41a6 === null ? _0xa41da4 : _0x2e41a6;
        var _0x28af04 = _0x1a2695 && _0x3a3ff3 ? _0x1330cb(_0x1a2695) : "";
        var _0x4d6f0a = document.getElementById("libCategoryBrowserContent");
        if (_0x28af04 && _0x28af04 === _0x2bdec5 && _0x2a6cf4 && _0x4d6f0a && _0x4d6f0a.querySelector(".lcb-section-title")) {
          console.log("[分类浏览器] 已是当前服务器, 跳过重载:", _0x3a3ff3);
          return;
        }
        var _0x5f5c55 = _0x28af04 ? "srv_" + _0x28af04 : "";
        var _0x4560c1 = _0x5f5c55 ? _0x287937[_0x5f5c55] : null;
        if (_0x4560c1 && _0x4560c1.version === _0x7bedbb && _0x4560c1.html && _0x4d6f0a) {
          if (_0x2e41a6 === null) {
            _0x4ade34 = null;
          } else {
            _0x4ade34 = _0x2e41a6;
          }
          _0x25bb10 = {};
          var _0x5ddac3 = document.querySelector(".lib-actions-right");
          var _0xe89b31 = document.getElementById("libCategoryBrowser");
          if (_0x5ddac3 && _0xe89b31 && _0x5ddac3.closest("#libCategoryBrowserContent")) {
            _0xe89b31.insertBefore(_0x5ddac3, _0x4d6f0a);
          }
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4d6f0a, _0x4560c1.html, "set", "G_LIB_CATEGORY")) {
            _0x4d6f0a.innerHTML = _0x4560c1.html;
          }
          _0x39b4fc(_0x4d6f0a);
          if (_0x4560c1.libMap) {
            try {
              _0x4a98c8 = _0x4560c1.libMap;
            } catch (_0x13275e) {}
          }
          _0xe3fbdd(false);
          _0x2a6cf4 = true;
          _0x106e24 = _0x3a3ff3;
          _0x2bdec5 = _0x28af04;
          try {
            _0x489809(_0x4d6f0a);
          } catch (_0x591331) {}
          try {
            _0x10dce2(_0x4d6f0a);
          } catch (_0x558024) {}
          try {
            if (window.PolarisAtvFilter && !window.PolarisAtvFilter.consumePending(_0x4d6f0a)) {
              window.PolarisAtvFilter.reapply(_0x4d6f0a);
            }
          } catch (_0x1a46fc) {
            try {
              console.warn("[分类浏览器] 会话缓存还原 ATV 筛选回补异常:", _0x1a46fc && _0x1a46fc.message);
            } catch (_0xcdd86b) {}
          }
          var _0x845f30 = _0x4d6f0a.querySelector(".lcb-section-title");
          if (_0x845f30 && _0x5ddac3) {
            _0x845f30.appendChild(_0x5ddac3);
          }
          console.log("[分类浏览器] ✓ 会话内缓存命中, 直接还原(零网络):", _0x3a3ff3);
          return;
        }
      }
    } catch (_0x13dc79) {}
    if (_0x2e41a6 === null) {
      _0x4ade34 = null;
    } else if (_0x2e41a6 && _0x2e41a6.url) {
      _0x4ade34 = _0x2e41a6;
    }
    _0x2a6cf4 = false;
    var _0xdc6792 = document.getElementById("libCategoryBrowserContent");
    var _0x5ed65e = document.querySelector(".lib-actions-right");
    var _0x40fb6e = document.getElementById("libCategoryBrowser");
    if (_0x5ed65e && _0x40fb6e && _0x5ed65e.closest("#libCategoryBrowserContent")) {
      _0x40fb6e.insertBefore(_0x5ed65e, _0xdc6792);
    }
    if (_0xdc6792) {
      var _0x988f7b = _0x4dd797(_0x21ba8f());
      var _0x2af583 = "<div class=\"lcb-skeleton\" aria-hidden=\"true\">" + _0x988f7b + _0x988f7b + _0x988f7b + "</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xdc6792, _0x2af583, "set", "G_LIB_CATEGORY")) {
        _0xdc6792.innerHTML = _0x2af583;
      }
    }
    _0x48723b = true;
    _0x25bb10 = {};
    if (typeof window.CinemaCache !== "undefined" && CinemaCache.delete) {
      try {
        CinemaCache.delete("cinema_lcb_genres.json");
      } catch (_0x43da09) {}
    }
    _0x6b1f68(true);
    console.log("[分类浏览器] ★ 触发全量重载" + (_0x4ade34 ? "（服务器: " + _0x4ade34.name + "）" : "（默认服务器）"));
  };
  window.lcbRefreshAfterLogin = function () {
    try {
      var _0x2f9813 = _0x1e9210(null);
      if (_0x2f9813) {
        var _0x3b319f = _0x1330cb(_0x2f9813.server);
        if (_0x4b6e32 && _0x4b6e32.signature === _0x3b319f) {
          return true;
        }
        if (_0x2a6cf4 && _0x2bdec5 === _0x3b319f) {
          return true;
        }
      }
    } catch (_0x1a22ca) {}
    if (typeof window.lcbReload === "function") {
      window.lcbReload();
    }
    return false;
  };
  function _0x4f62b3() {
    if (_0x47d9f9) {
      return false;
    }
    if (Date.now() < _0x502e98) {
      return false;
    }
    if (_0x4a96e0() && _0x4630c0() && !_0x2a6cf4 && document.getElementById("libCategoryBrowserContent")) {
      _0x6b1f68();
      return true;
    }
    return false;
  }
  if (!_0x4f62b3()) {
    var _0x3a798b = setInterval(function () {
      if (_0x4f62b3()) {
        clearInterval(_0x3a798b);
      }
    }, 300);
    setTimeout(function () {
      clearInterval(_0x3a798b);
    }, 30000);
  }
  window.lcbEnsureLoaded = function () {
    try {
      _0x4f62b3();
    } catch (_0x235bb2) {}
  };
  window.addEventListener("emby-connection-changed", function (_0x2c49e2) {
    try {
      var _0x5528ea = _0x2c49e2 && _0x2c49e2.detail && _0x2c49e2.detail.action;
      if (_0x5528ea === "connected" || _0x5528ea === "active-changed" || _0x5528ea === "restored") {
        setTimeout(function () {
          try {
            _0x4f62b3();
          } catch (_0x28373b) {}
        }, 0);
      }
    } catch (_0x203fe0) {}
  });
})();