/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/polaris-cv-render.js
 * 全局导出: cvBuildImageUrl, cvFetchBoxsetChildren, libPlayMediaByTitle, pwShowDetail, _cvCacheV2Migrated, cvFetchBoxsets, cvRenderCarousel, cvRenderMovies, cvOpen, cvClose, cvManualRefresh, cvLoadFallbackPoster, cvSetSortOrder, cvRenderPage
 * DOM 锚点: #polaris-cv-root, #pps-carousel, #pps-series, #pps-series-title, #pps-series-desc, #pps-movies, #pps-empty, #pps-empty-text, #pps-loading, #pps-title, #pps-btn-play-all, #pps-btn-sort, #pps-btn-close, #pps-btn-search
 * 中文文案: >未找到匹配 \, 的合集</div>, 合集, >正在加载影片...</p>, [合集视图] 加载合集影片失败:, >该合集暂无影片</div>, 正片, [合集视图 V7] 一次性缓存迁移:已清空 _cvChildrenCache,下次打开合集将带 ProviderIds , [合集视图] 解析服务器失败:, 当前服务器不支持合集功能, [合集视图] ✓ 命中合集列表缓存(, 项)
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function polarisCvRenderInit() {
  'use strict';

  var _0x3deb9a = [];
  var _0x47ca4c = [];
  var _0x10fad7 = null;
  var _0x22776d = null;
  var _0x2846f6 = 0;
  var _0x5086f1 = false;
  var _0xf9058a = false;
  var _0x12c1ac = false;
  var _0x2c5280 = 0;
  var _0x43d9a5 = {};
  var _0xd8ed8d = {};
  var _0x4c85a2 = Promise.resolve();
  var _0x56dcee = {};
  var _0x5b6ae1 = [];
  var _0x568a6f = null;
  var _0x5e57df = false;
  var _0x2caa5d = "";
  var _0xf1d49a = null;
  var _0x3477fc = false;
  var _0x41abc1 = 0;
  var _0x1e3bff = 300000;
  var _0x4a6ef3 = 120000;
  var _0x47984b = 240;
  var _0xea36fc = 240;
  var _0x2bc4d9 = null;
  var _0x52d833 = null;
  var _0x3b104b = "year_desc";
  var _0xfe8291 = [];
  var _0x4fbfcb = 0;
  var _0x5d5930 = 8;
  var _0x8e78c4 = null;
  function _0xf2bc80() {
    return {
      root: document.getElementById("polaris-cv-root"),
      carousel: document.getElementById("pps-carousel"),
      series: document.getElementById("pps-series"),
      seriesTitle: document.getElementById("pps-series-title"),
      seriesDesc: document.getElementById("pps-series-desc"),
      moviesGrid: document.getElementById("pps-movies"),
      empty: document.getElementById("pps-empty"),
      emptyText: document.getElementById("pps-empty-text"),
      loading: document.getElementById("pps-loading"),
      title: document.getElementById("pps-title"),
      btnPlayAll: document.getElementById("pps-btn-play-all"),
      btnSort: document.getElementById("pps-btn-sort"),
      btnClose: document.getElementById("pps-btn-close"),
      btnSearch: document.getElementById("pps-btn-search"),
      btnRefresh: document.getElementById("pps-btn-refresh"),
      refreshDot: document.getElementById("pps-refresh-dot"),
      searchWrapper: document.getElementById("pps-search-wrapper"),
      searchInput: document.getElementById("pps-search-input"),
      fabBtnSearch: document.getElementById("pps-fab-btn-search"),
      fabBtnRefresh: document.getElementById("pps-fab-btn-refresh"),
      fabRefreshDot: document.getElementById("pps-fab-refresh-dot"),
      fabSearchWrapper: document.getElementById("pps-fab-search-wrapper"),
      fabSearchInput: document.getElementById("pps-fab-search-input"),
      sortWrapper: document.getElementById("pps-sort-wrapper"),
      sortDropdown: document.getElementById("pps-sort-dropdown"),
      moviesContainer: document.getElementById("pps-movies-container"),
      pageNavPrev: document.getElementById("pps-page-nav-prev"),
      pageNavNext: document.getElementById("pps-page-nav-next")
    };
  }
  function _0x5b8ba0(_0x48c80e) {
    var _0x21e794 = 2166136261;
    for (var _0x303630 = 0; _0x303630 < _0x48c80e.length; _0x303630++) {
      _0x21e794 ^= _0x48c80e.charCodeAt(_0x303630);
      _0x21e794 = Math.imul(_0x21e794, 16777619);
    }
    return (_0x21e794 >>> 0).toString(16);
  }
  function _0x1582b7(_0x2cbd54) {
    var _0x35bcf8 = _0x2cbd54 && _0x2cbd54.server ? _0x2cbd54.server : _0x2cbd54;
    var _0x44a03f = [String(_0x35bcf8 && _0x35bcf8.type || "emby").toLowerCase(), String(_0x35bcf8 && _0x35bcf8.url || "").replace(/\/+$/, "").toLowerCase(), String(_0x35bcf8 && (_0x35bcf8.identityScope || _0x35bcf8.userId) || "")].join("|");
    var _0x3ab3f4 = String(_0x35bcf8 && (_0x35bcf8.accessToken || _0x35bcf8.token) || "");
    return _0x5b8ba0(_0x44a03f) + "~c" + _0x5b8ba0(_0x3ab3f4);
  }
  function _0x418c6f(_0x164987) {
    return _0x1582b7(_0x164987) + "|" + String(_0x164987 && _0x164987.cap && _0x164987.cap.boxsetViewId || "");
  }
  function _0x5156b4(_0x345cc9, _0x188fa0) {
    return _0x1582b7(_0x188fa0) + "|" + String(_0x345cc9 || "");
  }
  function _0x36154e(_0x497431, _0x50535d) {
    return "srv_" + _0x1582b7(_0x50535d) + "_" + String(_0x497431 || "").replace(/[^a-zA-Z0-9_-]/g, "_");
  }
  function _0xe1b93() {
    if (!_0x52d833) {
      return;
    }
    try {
      _0x52d833.cancel();
    } catch (_0x38b95b) {}
    try {
      _0x52d833.release();
    } catch (_0x985b4) {}
    _0x52d833 = null;
  }
  function _0xf602a4() {
    _0xe1b93();
    var _0x504042 = window.PolarisMediaRequestCoordinator;
    var _0x56cecf = _0x504042 && typeof _0x504042.replaceScope === "function" ? _0x504042.replaceScope("library-boxset-coverflow") : null;
    var _0xecba25 = _0x56cecf ? null : new AbortController();
    var _0x216a0d = {
      signal: _0x56cecf ? _0x56cecf.signal : _0xecba25.signal,
      cancel: function () {
        if (_0x56cecf) {
          _0x56cecf.cancel();
        } else {
          _0xecba25.abort();
        }
      },
      release: function () {
        if (_0x56cecf) {
          _0x56cecf.release();
        }
      }
    };
    _0x52d833 = _0x216a0d;
    return _0x216a0d;
  }
  function _0x1e02b6(_0x46c030) {
    var _0x2509b9 = _0x46c030 && _0x46c030.server;
    if (!_0x2509b9 || !_0x2509b9.url || !_0x2509b9.accessToken) {
      return null;
    }
    return {
      server: _0x2509b9,
      token: _0x2509b9.accessToken,
      type: _0x2509b9.type || "emby",
      signal: null,
      polarisRequest: null,
      isCurrent: function () {
        return _0x1582b7(_0x2bc4d9) === _0x1582b7(_0x46c030);
      }
    };
  }
  function _0x14434d(_0x30bd76, _0x292c8e) {
    var _0x58aed1 = _0x1e02b6(_0x30bd76);
    if (!_0x58aed1 || !_0x52d833) {
      return null;
    }
    var _0xf1531a = _0x52d833;
    return Object.assign(_0x58aed1, {
      signal: _0xf1531a.signal,
      polarisRequest: {
        priority: _0x292c8e || "foreground",
        timeoutMs: 10000,
        retryTransient: false
      },
      isCurrent: function () {
        return _0x52d833 === _0xf1531a && !_0xf1531a.signal.aborted && _0x1582b7(_0x2bc4d9) === _0x1582b7(_0x30bd76);
      }
    });
  }
  function _0x330be0(_0x178650) {
    if (_0x178650 === null || _0x178650 === undefined) {
      return "";
    }
    return String(_0x178650).replace(/[&<>"']/g, function (_0x5331b6) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      }[_0x5331b6];
    });
  }
  function _0x2d9fa4() {
    var _0x50fd28 = _0xf2bc80();
    if (!_0x50fd28.carousel) {
      return;
    }
    var _0x3606ce = _0x50fd28.carousel.scrollLeft + _0x50fd28.carousel.clientWidth / 2;
    var _0x1ca4de = _0x50fd28.carousel.querySelectorAll(".pps-card-wrapper");
    _0x1ca4de.forEach(function (_0x7f47f0) {
      var _0x10d9a9 = _0x7f47f0.querySelector(".pps-card-inner");
      if (!_0x10d9a9) {
        return;
      }
      var _0x3c299a = _0x7f47f0.offsetLeft + _0x7f47f0.clientWidth / 2;
      var _0x4053fe = _0x3c299a - _0x3606ce;
      var _0x3a7235 = _0x50fd28.carousel.clientWidth / 2 || 1;
      var _0x52f048 = _0x4053fe / _0x3a7235;
      _0x52f048 = Math.max(-1.5, Math.min(1.5, _0x52f048));
      var _0x28a2c1 = Math.abs(_0x52f048);
      var _0x1580d0 = Math.pow(_0x28a2c1, 1.5) * 60;
      var _0x2fabf0 = _0x52f048 * 35;
      var _0x487015 = 1 - _0x28a2c1 * 0.15;
      var _0x288e81 = 1 - _0x28a2c1 * 0.4;
      _0x10d9a9.style.transform = "translateY(" + _0x1580d0 + "px) scale(" + _0x487015 + ") rotateY(" + -_0x2fabf0 + "deg)";
      _0x10d9a9.style.filter = "brightness(" + _0x288e81 + ")";
    });
  }
  function _0x251733() {
    if (_0x12c1ac) {
      return;
    }
    _0x12c1ac = true;
    requestAnimationFrame(function () {
      _0x12c1ac = false;
      _0x2d9fa4();
    });
  }
  function _0x3c0824(_0x1d2b88) {
    var _0x17d100 = _0xf2bc80();
    if (!_0x17d100.carousel) {
      return;
    }
    var _0x5454b5 = _0x1e02b6(_0x2bc4d9);
    _0x3deb9a = _0x1d2b88 || [];
    var _0x270f68 = _0x3deb9a;
    if (_0x2caa5d) {
      var _0x38c6b1 = _0x2caa5d.toLowerCase();
      _0x270f68 = _0x3deb9a.filter(function (_0x5982f4) {
        return (_0x5982f4.Name || "").toLowerCase().indexOf(_0x38c6b1) >= 0;
      });
    }
    _0x47ca4c = _0x270f68;
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x17d100.carousel, "", "set", "G_CV_RENDER")) {
      _0x17d100.carousel.innerHTML = "";
    }
    if (_0x47ca4c.length === 0) {
      if (_0x2caa5d) {
        var _0x26fb2f = "<div style=\"color:rgba(255,255,255,0.5);padding:60px 20px;width:100%;text-align:center;font-size:15px;\">未找到匹配 \"" + _0x330be0(_0x2caa5d) + "\" 的合集</div>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x17d100.carousel, _0x26fb2f, "set", "G_CV_RENDER")) {
          _0x17d100.carousel.innerHTML = _0x26fb2f;
        }
      }
      return;
    }
    if (!_0x10fad7 || !_0x47ca4c.find(function (_0x15deef) {
      return _0x15deef.Id === _0x10fad7;
    })) {
      _0x10fad7 = _0x47ca4c[0].Id;
    }
    _0x47ca4c.forEach(function (_0x693d1d) {
      var _0x4fd609 = _0x693d1d.Id === _0x10fad7;
      var _0x388419 = document.createElement("div");
      _0x388419.className = "pps-card-wrapper" + (_0x4fd609 ? " is-active" : "");
      _0x388419.dataset.boxsetId = String(_0x693d1d.Id);
      var _0xadea34 = "";
      if (typeof window.cvBuildImageUrl === "function") {
        _0xadea34 = window.cvBuildImageUrl(_0x693d1d, "Backdrop", _0x5454b5) || window.cvBuildImageUrl(_0x693d1d, "Thumb", _0x5454b5) || window.cvBuildImageUrl(_0x693d1d, "Primary", _0x5454b5);
      }
      var _0x59bb6d = _0x5156b4(_0x693d1d.Id, _0x2bc4d9);
      if (!_0xadea34 && _0x56dcee[_0x59bb6d]) {
        _0xadea34 = _0x56dcee[_0x59bb6d];
      }
      var _0x5887ea = _0xadea34 ? "<img class=\"pps-card-image\" src=\"" + _0x330be0(_0xadea34) + "\" alt=\"" + _0x330be0(_0x693d1d.Name) + "\" loading=\"lazy\">" : "";
      var _0x10bc37 = "<div class=\"pps-card-inner\">" + _0x5887ea + "<div class=\"pps-card-gradient\"><h3 class=\"pps-card-name\">" + _0x330be0(_0x693d1d.Name) + "</h3></div></div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x388419, _0x10bc37, "set", "G_CV_RENDER")) {
        _0x388419.innerHTML = _0x10bc37;
      }
      if (!_0xadea34) {
        (function (_0x2b933f, _0x4dc6e2, _0x1b05d4) {
          _0x1fb2b7(_0x2b933f, _0x2bc4d9).then(function (_0x3412c0) {
            if (_0x3412c0 && _0x1b05d4 && _0x1b05d4.isConnected) {
              var _0x386b6e = _0x1b05d4.querySelector(".pps-card-inner");
              if (_0x386b6e && !_0x386b6e.querySelector(".pps-card-image")) {
                var _0x58f5c3 = document.createElement("img");
                _0x58f5c3.className = "pps-card-image";
                _0x58f5c3.src = _0x3412c0;
                _0x58f5c3.alt = _0x4dc6e2;
                _0x58f5c3.loading = "lazy";
                _0x386b6e.insertBefore(_0x58f5c3, _0x386b6e.firstChild);
              }
            }
          });
        })(_0x693d1d.Id, _0x693d1d.Name, _0x388419);
      }
      _0x388419.addEventListener("click", function () {
        if (_0x693d1d.Id === _0x10fad7) {
          return;
        }
        _0xf683e1(_0x693d1d.Id);
        try {
          _0x388419.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center"
          });
        } catch (_0x2fe3e7) {
          _0x388419.scrollIntoView();
        }
      });
      _0x17d100.carousel.appendChild(_0x388419);
    });
    if (!_0xf9058a) {
      _0x17d100.carousel.addEventListener("wheel", function (_0x800a91) {
        if (_0x800a91.deltaY !== 0) {
          _0x800a91.preventDefault();
          _0x17d100.carousel.scrollLeft += _0x800a91.deltaY;
        }
      }, {
        passive: false
      });
      _0x17d100.carousel.addEventListener("scroll", _0x251733);
      _0xf9058a = true;
    }
    requestAnimationFrame(function () {
      _0x2d9fa4();
      var _0x58b6fd = _0x17d100.carousel.querySelector(".pps-card-wrapper.is-active");
      if (_0x58b6fd) {
        try {
          _0x58b6fd.scrollIntoView({
            behavior: "auto",
            block: "nearest",
            inline: "center"
          });
        } catch (_0x2726d0) {}
      }
    });
  }
  function _0xf683e1(_0x36fe8b) {
    if (!_0x36fe8b) {
      return;
    }
    _0x10fad7 = _0x36fe8b;
    var _0x34c758 = _0xf2bc80();
    if (!_0x34c758.carousel) {
      return;
    }
    _0x34c758.carousel.querySelectorAll(".pps-card-wrapper").forEach(function (_0x53e5ef) {
      if (_0x53e5ef.dataset.boxsetId === String(_0x36fe8b)) {
        _0x53e5ef.classList.add("is-active");
      } else {
        _0x53e5ef.classList.remove("is-active");
      }
    });
    var _0x216203 = _0x3deb9a.find(function (_0x478771) {
      return String(_0x478771.Id) === String(_0x36fe8b);
    });
    if (_0x216203) {
      _0x3376e9(_0x216203);
    }
    _0xc8d6c0(_0x36fe8b);
  }
  function _0x3376e9(_0x29b109) {
    var _0x37aaa1 = _0xf2bc80();
    if (!_0x29b109) {
      return;
    }
    if (_0x37aaa1.seriesTitle) {
      var _0x1741b7 = _0x29b109.Name || "合集";
      _0x37aaa1.seriesTitle.classList.remove("is-loading");
      _0x37aaa1.seriesTitle.classList.remove("has-logo");
      var _0x4e731b = "<span class=\"pps-series-title-text\">" + _0x330be0(_0x1741b7) + "</span><div class=\"pps-series-title-skeleton\"></div><img class=\"pps-series-title-logo\" alt=\"\"><div class=\"pps-movie-title-skeleton\"></div><img class=\"pps-movie-title-logo\" alt=\"\"></h4><p class=\"pps-movie-meta\"></p><div class=\"pps-series-title-skeleton\"></div><img class=\"pps-series-title-logo\" alt=\"\">";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x37aaa1.seriesTitle, _0x4e731b, "set", "G_CV_RENDER")) {
        _0x37aaa1.seriesTitle.innerHTML = _0x4e731b;
      }
    }
    if (_0x37aaa1.seriesDesc) {
      var _0x3a32dc = _0x29b109.Overview || "";
      if (_0x3a32dc.length > 200) {
        _0x3a32dc = _0x3a32dc.substring(0, 200) + "…";
      }
      _0x37aaa1.seriesDesc.textContent = _0x3a32dc || "该合集暂无简介。";
    }
  }
  async function _0x16ac10(_0x291934, _0xae5f83, _0x4ad8df) {
    try {
      var _0x57138f = _0xf2bc80();
      if (!_0x57138f.seriesTitle || !_0x291934 || !_0xae5f83 || !_0xae5f83.length) {
        return;
      }
      _0x57138f.seriesTitle.classList.remove("has-logo");
      _0x57138f.seriesTitle.classList.add("is-loading");
      var _0x550835 = _0xae5f83.slice().sort(function (_0x58b1d3, _0x1b6686) {
        var _0x35afc6 = parseInt(_0x58b1d3 && _0x58b1d3.ProductionYear, 10) || 0;
        var _0xf00abc = parseInt(_0x1b6686 && _0x1b6686.ProductionYear, 10) || 0;
        return _0xf00abc - _0x35afc6;
      });
      var _0x133fa3 = null;
      for (var _0x277a57 = 0; _0x277a57 < _0x550835.length; _0x277a57++) {
        var _0xda7758 = _0x550835[_0x277a57];
        var _0x5c89d4 = _0xda7758 && _0xda7758.ProviderIds || {};
        var _0x53d7cc = _0x5c89d4.Tmdb || _0x5c89d4.TMDB || _0x5c89d4.tmdb;
        if (_0x53d7cc) {
          _0x133fa3 = {
            movie: _0xda7758,
            tmdbId: _0x53d7cc
          };
          break;
        }
      }
      if (!_0x133fa3) {
        if (_0x4ad8df !== undefined && _0x4ad8df !== _0x5ea85f) {
          return;
        }
        _0x57138f.seriesTitle.classList.remove("is-loading");
        _0x57138f.seriesTitle.classList.remove("has-logo");
        return;
      }
      var _0x2a20b0 = _0x133fa3.movie.Type === "Series" || _0x133fa3.movie.Type === "Season" || _0x133fa3.movie.Type === "Episode" ? "tv" : "movie";
      var _0x5a69ba = await _0x4f51dd(_0x133fa3.tmdbId, _0x2a20b0);
      if (_0x4ad8df !== undefined && _0x4ad8df !== _0x5ea85f) {
        return;
      }
      var _0x50dda3 = _0xf2bc80().seriesTitle;
      if (!_0x50dda3) {
        return;
      }
      var _0x460e10 = _0x50dda3.querySelector(".pps-series-title-logo");
      if (_0x5a69ba && _0x460e10) {
        _0x460e10.onload = function () {
          if (_0x4ad8df !== undefined && _0x4ad8df !== _0x5ea85f) {
            return;
          }
          _0x50dda3.classList.remove("is-loading");
          _0x50dda3.classList.add("has-logo");
        };
        _0x460e10.onerror = function () {
          _0x50dda3.classList.remove("is-loading");
          _0x50dda3.classList.remove("has-logo");
        };
        _0x460e10.src = _0x5a69ba;
      } else {
        _0x50dda3.classList.remove("is-loading");
        _0x50dda3.classList.remove("has-logo");
      }
    } catch (_0x31bc4e) {
      try {
        var _0x8c9f88 = _0xf2bc80();
        if (_0x8c9f88.seriesTitle) {
          _0x8c9f88.seriesTitle.classList.remove("is-loading");
          _0x8c9f88.seriesTitle.classList.remove("has-logo");
        }
      } catch (_0x4a5976) {}
    }
  }
  function _0x3b9f49(_0x4d6b24) {
    var _0x301b22 = "";
    var _0x1282d6 = "";
    var _0x5e3318 = _0x4d6b24.MediaStreams || [];
    for (var _0x233a0f = 0; _0x233a0f < _0x5e3318.length; _0x233a0f++) {
      if (_0x5e3318[_0x233a0f].Type === "Video") {
        if (!_0x301b22 && _0x5e3318[_0x233a0f].Height) {
          _0x301b22 = _0x5e3318[_0x233a0f].Height >= 2160 ? "4K" : _0x5e3318[_0x233a0f].Height >= 1080 ? "1080P" : _0x5e3318[_0x233a0f].Height >= 720 ? "720P" : "";
        }
        if (!_0x1282d6 && _0x5e3318[_0x233a0f].Codec) {
          var _0x4b9269 = _0x5e3318[_0x233a0f].Codec.toUpperCase();
          _0x1282d6 = _0x4b9269 === "HEVC" || _0x4b9269 === "H265" ? "HEVC" : _0x4b9269 === "AVC" || _0x4b9269 === "H264" ? "H.264" : _0x4b9269 === "AV1" ? "AV1" : "";
        }
      }
    }
    return {
      resolution: _0x301b22,
      codec: _0x1282d6
    };
  }
  var _0x5ea85f = 0;
  async function _0xc8d6c0(_0x43de4f) {
    if (!_0x43de4f) {
      return;
    }
    var _0x25a53b = _0xf2bc80();
    if (!_0x25a53b.moviesGrid) {
      return;
    }
    var _0x2c0d94 = "<div class=\"pps-movies-loading\"><div class=\"pps-loading-spinner\"></div><p class=\"pps-movies-loading-text\">正在加载影片...</p>";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x25a53b.moviesGrid, _0x2c0d94, "set", "G_CV_RENDER")) {
      _0x25a53b.moviesGrid.innerHTML = _0x2c0d94;
    }
    if (_0x25a53b.series) {
      _0x25a53b.series.style.opacity = "0";
      _0x25a53b.series.style.transform = "translateY(10px)";
    }
    var _0x3a8c99 = ++_0x5ea85f;
    var _0x4b17a6 = [];
    var _0x3d7a38 = _0x2bc4d9;
    if (!_0x3d7a38) {
      return;
    }
    var _0x2f0f6d = _0x5156b4(_0x43de4f, _0x3d7a38);
    var _0x35963e = _0x36154e(_0x43de4f, _0x3d7a38);
    var _0x423114 = Date.now();
    var _0x4eea13 = _0xd8ed8d[_0x2f0f6d];
    if (_0x4eea13 && _0x423114 - _0x4eea13.ts < _0x1e3bff) {
      _0x4b17a6 = Array.isArray(_0x4eea13.data) ? _0x4eea13.data.slice(0, _0xea36fc) : [];
    } else {
      if (typeof window.CinemaCache !== "undefined" && CinemaCache.read) {
        try {
          var _0x2bea65 = await CinemaCache.read("cinema_cv_children.json", _0x35963e);
          if (_0x2bea65 && Array.isArray(_0x2bea65) && _0x2bea65.length > 0) {
            _0x4b17a6 = _0x2bea65.slice(0, _0xea36fc);
            _0xd8ed8d[_0x2f0f6d] = {
              data: _0x4b17a6,
              ts: _0x423114
            };
          }
        } catch (_0x7fce21) {}
      }
      if (!_0x4b17a6.length) {
        try {
          if (typeof window.cvFetchBoxsetChildren === "function") {
            var _0x2c0243 = _0x14434d(_0x3d7a38, "foreground");
            _0x4b17a6 = _0x2c0243 ? await window.cvFetchBoxsetChildren(_0x43de4f, _0x2c0243) : [];
          }
        } catch (_0x2eea30) {
          console.warn("[合集视图] 加载合集影片失败:", _0x2eea30 && _0x2eea30.message);
          _0x4b17a6 = [];
        }
        _0x4b17a6 = Array.isArray(_0x4b17a6) ? _0x4b17a6.slice(0, _0xea36fc) : [];
        if (_0x4b17a6 && _0x4b17a6.length > 0) {
          _0xd8ed8d[_0x2f0f6d] = {
            data: _0x4b17a6,
            ts: _0x423114
          };
          if (typeof window.CinemaCache !== "undefined" && CinemaCache.write) {
            _0x4c85a2 = _0x4c85a2.then(function () {
              return CinemaCache.write("cinema_cv_children.json", _0x4b17a6, _0x35963e);
            }).catch(function () {});
          }
        }
      }
    }
    if (_0x3a8c99 !== _0x5ea85f) {
      return;
    }
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x25a53b.moviesGrid, "", "set", "G_CV_RENDER")) {
      _0x25a53b.moviesGrid.innerHTML = "";
    }
    if (!_0x4b17a6 || _0x4b17a6.length === 0) {
      var _0x22408d = "<div style=\"color:rgba(255,255,255,0.4);font-size:14px;padding:40px 0;grid-column:1/-1;text-align:center;\">该合集暂无影片</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x25a53b.moviesGrid, _0x22408d, "set", "G_CV_RENDER")) {
        _0x25a53b.moviesGrid.innerHTML = _0x22408d;
      }
      if (_0x25a53b.series) {
        _0x25a53b.series.style.opacity = "1";
        _0x25a53b.series.style.transform = "translateY(0)";
      }
      return;
    }
    _0x5b6ae1 = _0x4b17a6;
    _0x568a6f = _0x43de4f;
    _0x4b17a6 = _0x1f76e2(_0x4b17a6, _0x3b104b);
    _0xfe8291 = _0x4b17a6;
    _0x4fbfcb = 0;
    _0x39ce10(0);
    try {
      var _0x40fcf3 = _0x3deb9a && _0x3deb9a.find(function (_0x5a036a) {
        return String(_0x5a036a.Id) === String(_0x43de4f);
      });
      if (_0x40fcf3) {
        _0x16ac10(_0x40fcf3, _0xfe8291, _0x3a8c99);
      }
    } catch (_0x18e0ef) {}
    if (_0x25a53b.series) {
      _0x25a53b.series.style.display = "";
      _0x25a53b.series.style.opacity = "1";
      _0x25a53b.series.style.transform = "translateY(0)";
    }
  }
  function _0x10829c(_0x5dc981) {
    if (!_0x5dc981) {
      return 8;
    }
    try {
      var _0x5144d1 = window.getComputedStyle(_0x5dc981);
      var _0x12085f = _0x5144d1.getPropertyValue("grid-template-columns");
      if (_0x12085f && _0x12085f !== "none") {
        var _0xa8f226 = _0x12085f.trim().split(/\s+/).filter(function (_0x5300c6) {
          return _0x5300c6.length > 0;
        }).length;
        if (_0xa8f226 && _0xa8f226 >= 1) {
          return _0xa8f226 * 2;
        }
      }
      var _0x5b9882 = _0x5dc981.clientWidth;
      if (!_0x5b9882 || _0x5b9882 < 1) {
        return 8;
      }
      var _0x462ecf = typeof window !== "undefined" && window.innerWidth >= 768;
      var _0x26f190 = _0x462ecf ? 280 : 220;
      var _0x6b764b = _0x462ecf ? 32 : 24;
      var _0x340b24 = Math.floor((_0x5b9882 + _0x6b764b) / (_0x26f190 + _0x6b764b));
      if (!_0x340b24 || _0x340b24 < 1) {
        _0x340b24 = 4;
      }
      return _0x340b24 * 2;
    } catch (_0x999bb4) {
      return 8;
    }
  }
  function _0x39ce10(_0x274ed8) {
    var _0x3180eb = _0xf2bc80();
    if (!_0x3180eb.moviesGrid) {
      return;
    }
    if (!_0xfe8291 || _0xfe8291.length === 0) {
      return;
    }
    _0x4fbfcb = 0;
    _0x5d5930 = _0xfe8291.length;
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3180eb.moviesGrid, "", "set", "G_CV_RENDER")) {
      _0x3180eb.moviesGrid.innerHTML = "";
    }
    _0x1d720a(_0xfe8291, _0x3180eb);
    try {
      _0x3180eb.moviesGrid.scrollLeft = 0;
    } catch (_0x5a9da5) {}
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(function () {
        try {
          _0x566628();
        } catch (_0x7bc1d9) {}
      });
    } else {
      try {
        _0x566628();
      } catch (_0xb376d6) {}
    }
  }
  function _0x566628(_0x2f511f) {
    var _0x195946 = _0xf2bc80();
    var _0x3070d5 = _0x195946.moviesGrid;
    if (!_0x3070d5) {
      return;
    }
    var _0x416050 = _0x3070d5.scrollWidth > _0x3070d5.clientWidth + 1;
    if (_0x195946.moviesContainer) {
      if (_0x416050) {
        _0x195946.moviesContainer.classList.add("has-multi-page");
      } else {
        _0x195946.moviesContainer.classList.remove("has-multi-page");
      }
    }
    if (!_0x416050) {
      if (_0x195946.pageNavPrev) {
        _0x195946.pageNavPrev.classList.add("is-disabled");
      }
      if (_0x195946.pageNavNext) {
        _0x195946.pageNavNext.classList.add("is-disabled");
      }
      return;
    }
    if (_0x195946.pageNavPrev) {
      if (_0x3070d5.scrollLeft <= 1) {
        _0x195946.pageNavPrev.classList.add("is-disabled");
      } else {
        _0x195946.pageNavPrev.classList.remove("is-disabled");
      }
    }
    if (_0x195946.pageNavNext) {
      if (_0x3070d5.scrollLeft + _0x3070d5.clientWidth >= _0x3070d5.scrollWidth - 1) {
        _0x195946.pageNavNext.classList.add("is-disabled");
      } else {
        _0x195946.pageNavNext.classList.remove("is-disabled");
      }
    }
  }
  var _0x437787 = new Map();
  async function _0x4f51dd(_0x188411, _0x2b2c2c) {
    try {
      if (!_0x188411) {
        return "";
      }
      _0x2b2c2c = _0x2b2c2c === "tv" ? "tv" : "movie";
      var _0x533a90 = _0x2b2c2c + ":" + String(_0x188411);
      if (_0x437787.has(_0x533a90)) {
        return _0x437787.get(_0x533a90);
      }
      var _0x908cb6 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key || "";
      if (!_0x908cb6) {
        return "";
      }
      var _0x5b5d39 = window.TMDB_CONFIG || {};
      var _0x3bce57 = _0x5b5d39.proxy && _0x5b5d39.proxy.api || "https://tmdb.myvideoplayer.icu/api/3";
      var _0x122a5f = _0x5b5d39.proxy && _0x5b5d39.proxy.img || "https://img.myvideoplayer.icu/image/t/p";
      var _0x442ea3 = _0x3bce57 + "/" + _0x2b2c2c + "/" + encodeURIComponent(_0x188411) + "/images?api_key=" + encodeURIComponent(_0x908cb6) + "&include_image_language=zh,en,null";
      if (typeof window.tmdbSmartFetchWithTimeout !== "function") {
        return "";
      }
      var _0x197b77 = await window.tmdbSmartFetchWithTimeout(_0x442ea3, {}, 20000);
      if (!_0x197b77 || !_0x197b77.ok) {
        return "";
      }
      var _0x661f11 = await _0x197b77.json();
      var _0x207fcf = _0x661f11 && _0x661f11.logos || [];
      if (!_0x207fcf.length) {
        _0x437787.set(_0x533a90, "");
        return "";
      }
      var _0x3edbb3 = _0x207fcf.find(function (_0x3b7621) {
        return _0x3b7621 && _0x3b7621.iso_639_1 === "zh";
      }) || _0x207fcf.find(function (_0x1944ee) {
        return _0x1944ee && _0x1944ee.iso_639_1 === "en";
      }) || _0x207fcf[0];
      var _0x388ca7 = _0x3edbb3 && _0x3edbb3.file_path ? _0x122a5f + "/w500" + _0x3edbb3.file_path : "";
      _0x437787.set(_0x533a90, _0x388ca7);
      return _0x388ca7;
    } catch (_0x285b9c) {
      return "";
    }
  }
  function _0x1d720a(_0x366702, _0x444d9b) {
    if (!_0x366702 || !_0x444d9b || !_0x444d9b.moviesGrid) {
      return;
    }
    var _0x441562 = _0x1e02b6(_0x2bc4d9);
    var _0x4d89c2 = _0x2bc4d9 && _0x2bc4d9.server ? Object.assign({}, _0x2bc4d9.server) : null;
    _0x366702.forEach(function (_0x59d40a, _0x24fb8a) {
      var _0x40b993 = _0x24fb8a * 30;
      var _0x2417db = "";
      var _0x5ad934 = "";
      if (typeof window.cvBuildImageUrl === "function") {
        _0x2417db = window.cvBuildImageUrl(_0x59d40a, "Primary", _0x441562) || window.cvBuildImageUrl(_0x59d40a, "Thumb", _0x441562) || window.cvBuildImageUrl(_0x59d40a, "Backdrop", _0x441562);
        _0x5ad934 = window.cvBuildImageUrl(_0x59d40a, "Backdrop", _0x441562) || window.cvBuildImageUrl(_0x59d40a, "Thumb", _0x441562);
        if (_0x5ad934 && _0x5ad934 === _0x2417db) {
          _0x5ad934 = "";
        }
      }
      var _0x5ef533 = _0x3b9f49(_0x59d40a);
      var _0xcc3e0e = document.createElement("div");
      var _0x582d70 = !!_0x5ad934;
      _0xcc3e0e.className = "pps-movie-card" + (_0x582d70 ? " has-backdrop" : "");
      _0xcc3e0e.style.animation = "pps-fade-up 0.5s " + _0x40b993 + "ms both ease-out";
      _0xcc3e0e.dataset.movieId = String(_0x59d40a.Id || "");
      _0xcc3e0e.dataset.movieTitle = _0x59d40a.Name || "";
      _0xcc3e0e.dataset.movieYear = String(_0x59d40a.ProductionYear || "");
      var _0x508533 = "";
      if (_0x59d40a.Type === "Series") {
        _0x508533 = "剧集";
      } else if (_0x5ef533.resolution) {
        _0x508533 = _0x5ef533.resolution;
      } else {
        _0x508533 = "正片";
      }
      var _0x446552 = _0x2417db ? "<img class=\"pps-movie-image\" src=\"" + _0x330be0(_0x2417db) + "\" alt=\"" + _0x330be0(_0x59d40a.Name) + "\" loading=\"lazy\">" : "";
      var _0x48e7aa = _0x5ad934 ? "<img class=\"pps-movie-backdrop\" src=\"" + _0x330be0(_0x5ad934) + "\" alt=\"\" loading=\"lazy\">" : "";
      var _0x523800 = "<div class=\"pps-movie-poster\">" + _0x446552 + _0x48e7aa + "<div class=\"pps-movie-hover-overlay\"><div class=\"pps-movie-play-btn\"><i class=\"fa-solid fa-play\"></i></div></div><div class=\"pps-movie-info\"><h4 class=\"pps-movie-title is-loading\"><span class=\"pps-movie-title-text\">" + _0x330be0(_0x59d40a.Name) + "</span><div class=\"pps-series-title-skeleton\"></div><img class=\"pps-series-title-logo\" alt=\"\"><div class=\"pps-movie-title-skeleton\"></div><img class=\"pps-movie-title-logo\" alt=\"\"></h4><p class=\"pps-movie-meta\"></p><div class=\"pps-series-title-skeleton\"></div><img class=\"pps-series-title-logo\" alt=\"\">" + _0x330be0(_0x59d40a.ProductionYear ? String(_0x59d40a.ProductionYear) : "") + " <span class=\"pps-movie-tag\">" + _0x330be0(_0x508533) + "</span><div class=\"pps-series-title-skeleton\"></div><img class=\"pps-series-title-logo\" alt=\"\"><div class=\"pps-movie-title-skeleton\"></div><img class=\"pps-movie-title-logo\" alt=\"\"></h4><p class=\"pps-movie-meta\"></p><div class=\"pps-series-title-skeleton\"></div><img class=\"pps-series-title-logo\" alt=\"\">";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xcc3e0e, _0x523800, "set", "G_CV_RENDER")) {
        _0xcc3e0e.innerHTML = _0x523800;
      }
      _0xcc3e0e.addEventListener("click", function (_0x20e87b) {
        var _0x1afd7b = _0x59d40a.Type === "Series" || _0x59d40a.Type === "Season" || _0x59d40a.Type === "Episode" ? "tv" : "movie";
        var _0x132b62 = _0x59d40a.Name || "";
        var _0x59d805 = _0x59d40a.ProductionYear ? String(_0x59d40a.ProductionYear) : "";
        var _0x2f222f = _0x59d40a.Id || null;
        var _0xc3379d = _0x4d89c2 ? Object.assign({}, _0x4d89c2) : null;
        if (_0x20e87b.target && _0x20e87b.target.closest && _0x20e87b.target.closest(".pps-movie-play-btn")) {
          if (typeof window.libPlayMediaByTitle === "function") {
            window.libPlayMediaByTitle(_0x132b62, _0x59d805, _0xc3379d);
          }
          return;
        }
        if (typeof window.pwShowDetail === "function") {
          _0x566900();
          window.pwShowDetail({
            id: null,
            title: _0x132b62,
            year: _0x59d805,
            poster: _0x2417db,
            backdrop: _0x5ad934,
            rating: _0x59d40a.CommunityRating ? _0x59d40a.CommunityRating.toFixed(1) : "--",
            runtime: _0x59d40a.RunTimeTicks ? Math.round(_0x59d40a.RunTimeTicks / 600000000) : null,
            overview: _0x59d40a.Overview || "",
            genres: (_0x59d40a.Genres || []).join(" / "),
            mediaType: _0x1afd7b,
            embyId: _0x2f222f,
            sourceServer: _0xc3379d
          });
        }
      });
      _0x444d9b.moviesGrid.appendChild(_0xcc3e0e);
      (function (_0x48d32d, _0x35fe16, _0x4c8c97) {
        try {
          var _0x245e9b = _0x35fe16 && _0x35fe16.ProviderIds || {};
          var _0x36ed6c = _0x245e9b.Tmdb || _0x245e9b.TMDB || _0x245e9b.tmdb;
          var _0x39513b = _0x48d32d.querySelector(".pps-movie-title");
          if (!_0x39513b) {
            return;
          }
          if (!_0x36ed6c) {
            _0x39513b.classList.remove("is-loading");
            return;
          }
          var _0x2f4af4 = _0x35fe16.Type === "Series" || _0x35fe16.Type === "Season" || _0x35fe16.Type === "Episode" ? "tv" : "movie";
          _0x4f51dd(_0x36ed6c, _0x2f4af4).then(function (_0xdb2725) {
            if (_0x4c8c97 !== _0x5ea85f) {
              return;
            }
            var _0x574cae = _0x48d32d.querySelector(".pps-movie-title");
            if (!_0x574cae) {
              return;
            }
            var _0x1f3fe2 = _0x574cae.querySelector(".pps-movie-title-logo");
            if (_0xdb2725 && _0x1f3fe2) {
              _0x1f3fe2.onload = function () {
                if (_0x4c8c97 !== _0x5ea85f) {
                  return;
                }
                _0x574cae.classList.remove("is-loading");
                _0x574cae.classList.add("has-logo");
              };
              _0x1f3fe2.onerror = function () {
                _0x574cae.classList.remove("is-loading");
                _0x574cae.classList.remove("has-logo");
              };
              _0x1f3fe2.src = _0xdb2725;
            } else {
              _0x574cae.classList.remove("is-loading");
              _0x574cae.classList.remove("has-logo");
            }
          }).catch(function () {
            var _0x3a7ad0 = _0x48d32d.querySelector(".pps-movie-title");
            if (_0x3a7ad0) {
              _0x3a7ad0.classList.remove("is-loading");
              _0x3a7ad0.classList.remove("has-logo");
            }
          });
        } catch (_0x527f90) {
          try {
            var _0x505508 = _0x48d32d.querySelector(".pps-movie-title");
            if (_0x505508) {
              _0x505508.classList.remove("is-loading");
            }
          } catch (_0x3f10c7) {}
        }
      })(_0xcc3e0e, _0x59d40a, _0x5ea85f);
    });
  }
  async function _0x22cd37(_0x397f5b) {
    var _0x288f09 = [];
    try {
      if (typeof getConnectedServersWithCache === "function") {
        _0x288f09 = (getConnectedServersWithCache() || []).filter(function (_0x1d75a3) {
          return !!_0x1d75a3 && !!_0x1d75a3.url && !!_0x1d75a3.accessToken;
        });
      }
    } catch (_0x555d0a) {}
    if (_0x288f09.length === 0) {
      return null;
    }
    var _0x1b7244 = _0x288f09.find(function (_0x1caf03) {
      return _0x1caf03.isPrimary;
    }) || _0x288f09[0];
    if (typeof window.libDetectServerCapabilities !== "function") {
      return null;
    }
    var _0x55f6d7 = await window.libDetectServerCapabilities(_0x1b7244, {
      signal: _0x397f5b || null,
      priority: "foreground",
      timeoutMs: 10000,
      retryTransient: false
    });
    if (!_0x55f6d7 || !_0x55f6d7.supportsBoxset) {
      return null;
    }
    return Object.freeze({
      server: Object.freeze(Object.assign({}, _0x1b7244)),
      cap: Object.freeze(Object.assign({}, _0x55f6d7))
    });
  }
  async function _0x575679(_0x58666a, _0x2e4f54) {
    var _0x5376c2 = _0xf2bc80();
    if (!_0x5376c2.root) {
      return;
    }
    try {
      if (!window._cvCacheV2Migrated) {
        _0xd8ed8d = {};
        window._cvCacheV2Migrated = true;
        console.log("[合集视图 V7] 一次性缓存迁移:已清空 _cvChildrenCache,下次打开合集将带 ProviderIds 全量重拉");
      }
    } catch (_0x19def1) {}
    try {
      _0x5376c2.root.classList.add("pps-modal-mode");
    } catch (_0x192ae0) {}
    _0x1ba540();
    var _0x1792fa = Date.now();
    _0x2c5280 = _0x1792fa;
    _0x22776d = _0x58666a;
    var _0x42c3ce = ++_0x2846f6;
    var _0x5527bf = _0xf602a4();
    _0x2bc4d9 = null;
    _0x2caa5d = "";
    if (_0x5376c2.searchInput) {
      _0x5376c2.searchInput.value = "";
    }
    if (_0x5376c2.searchWrapper) {
      _0x5376c2.searchWrapper.classList.remove("is-open");
    }
    if (_0x5376c2.fabSearchInput) {
      _0x5376c2.fabSearchInput.value = "";
    }
    if (_0x5376c2.fabSearchWrapper) {
      _0x5376c2.fabSearchWrapper.classList.remove("is-open");
    }
    _0x3b104b = "year_desc";
    if (_0x5376c2.sortDropdown) {
      _0x5376c2.sortDropdown.classList.remove("is-open");
      var _0x4a5970 = _0x5376c2.sortDropdown.querySelectorAll(".pps-sort-item");
      _0x4a5970.forEach(function (_0x5e3214) {
        if (_0x5e3214.dataset.sort === "year_desc") {
          _0x5e3214.classList.add("is-active");
        } else {
          _0x5e3214.classList.remove("is-active");
        }
      });
    }
    var _0x5b24fd = null;
    try {
      _0x5b24fd = await _0x22cd37(_0x5527bf.signal);
    } catch (_0x3d838a) {
      console.warn("[合集视图] 解析服务器失败:", _0x3d838a && _0x3d838a.message);
    }
    if (_0x42c3ce !== _0x2846f6 || _0x2c5280 !== _0x1792fa || _0x52d833 !== _0x5527bf) {
      return;
    }
    if (!_0x5b24fd) {
      if (_0x52d833 === _0x5527bf) {
        _0xe1b93();
      }
      if (_0x5376c2.loading) {
        _0x5376c2.loading.style.display = "none";
      }
      if (_0x5376c2.empty) {
        _0x5376c2.empty.style.display = "flex";
        var _0xe8a0b9 = document.getElementById("pps-empty-text");
        if (_0xe8a0b9) {
          _0xe8a0b9.textContent = "当前服务器不支持合集功能";
        }
      }
      return;
    }
    _0x2bc4d9 = _0x5b24fd;
    var _0x5ddfac = _0x418c6f(_0x5b24fd);
    var _0x2ae9ea = _0x36154e(_0x5b24fd.cap.boxsetViewId, _0x5b24fd);
    var _0x1a4e25 = _0x43d9a5[_0x5ddfac];
    var _0x2765ce = Date.now();
    var _0xb1ec60 = !_0x2e4f54 && _0x1a4e25 && Array.isArray(_0x1a4e25.data) && _0x1a4e25.data.length > 0 && _0x2765ce - _0x1a4e25.ts < _0x1e3bff;
    if (_0xb1ec60) {
      console.log("[合集视图] ✓ 命中合集列表缓存(" + _0x1a4e25.data.length + " 项)");
      if (_0x5376c2.loading) {
        _0x5376c2.loading.style.display = "none";
      }
      if (_0x5376c2.empty) {
        _0x5376c2.empty.style.display = "none";
      }
      if (_0x5376c2.series) {
        _0x5376c2.series.style.display = "";
      }
      var _0x2cde54 = _0x1a4e25.data.slice(0, _0x47984b);
      _0x1a4e25.data = _0x2cde54;
      if (!_0x10fad7 || !_0x2cde54.find(function (_0x408223) {
        return _0x408223.Id === _0x10fad7;
      })) {
        _0x10fad7 = _0x2cde54[0].Id;
      }
      _0x3c0824(_0x2cde54);
      var _0x22af0b = _0x2cde54.find(function (_0x11f5e5) {
        return _0x11f5e5.Id === _0x10fad7;
      }) || _0x2cde54[0];
      _0x3376e9(_0x22af0b);
      _0xc8d6c0(_0x22af0b.Id);
      _0x26b8cb(_0x5b24fd);
      return;
    }
    if (!_0x2e4f54 && typeof window.CinemaCache !== "undefined" && CinemaCache.read) {
      try {
        var _0x4ca198 = await CinemaCache.read("cinema_cv_boxsets.json", _0x2ae9ea);
        if (_0x42c3ce !== _0x2846f6 || _0x2c5280 !== _0x1792fa) {
          return;
        }
        if (_0x4ca198 && Array.isArray(_0x4ca198) && _0x4ca198.length > 0) {
          _0x4ca198 = _0x4ca198.slice(0, _0x47984b);
          console.log("[合集视图] ✓ 命中合集列表磁盘缓存(" + _0x4ca198.length + " 项)");
          _0x43d9a5[_0x5ddfac] = {
            data: _0x4ca198,
            ts: _0x2765ce
          };
          if (_0x5376c2.loading) {
            _0x5376c2.loading.style.display = "none";
          }
          if (_0x5376c2.empty) {
            _0x5376c2.empty.style.display = "none";
          }
          if (_0x5376c2.series) {
            _0x5376c2.series.style.display = "";
          }
          if (!_0x10fad7 || !_0x4ca198.find(function (_0x5d444e) {
            return _0x5d444e.Id === _0x10fad7;
          })) {
            _0x10fad7 = _0x4ca198[0].Id;
          }
          _0x3c0824(_0x4ca198);
          var _0x123657 = _0x4ca198.find(function (_0x328770) {
            return _0x328770.Id === _0x10fad7;
          }) || _0x4ca198[0];
          _0x3376e9(_0x123657);
          _0xc8d6c0(_0x123657.Id);
          _0x26b8cb(_0x5b24fd);
          return;
        }
      } catch (_0x423cee) {}
    }
    if (_0x5376c2.loading) {
      _0x5376c2.loading.style.display = "flex";
    }
    if (_0x5376c2.empty) {
      _0x5376c2.empty.style.display = "none";
    }
    if (_0x5376c2.series) {
      _0x5376c2.series.style.display = "none";
    }
    if (_0x5376c2.carousel) {
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5376c2.carousel, "", "set", "G_CV_RENDER")) {
        _0x5376c2.carousel.innerHTML = "";
      }
    }
    var _0x2cde54 = [];
    try {
      if (typeof window.cvFetchBoxsets === "function") {
        _0x2cde54 = await window.cvFetchBoxsets(_0x5b24fd.cap.boxsetViewId, _0x14434d(_0x5b24fd, "foreground"));
      }
    } catch (_0xc473d4) {
      console.warn("[合集视图] 拉取合集列表失败:", _0xc473d4 && _0xc473d4.message);
    }
    if (_0x42c3ce !== _0x2846f6 || _0x52d833 !== _0x5527bf) {
      return;
    }
    _0x2cde54 = Array.isArray(_0x2cde54) ? _0x2cde54.slice(0, _0x47984b) : [];
    if (_0x5376c2.loading) {
      _0x5376c2.loading.style.display = "none";
    }
    if (!_0x2cde54 || _0x2cde54.length === 0) {
      if (_0x5376c2.empty) {
        _0x5376c2.empty.style.display = "flex";
        var _0x2e4fdc = document.getElementById("pps-empty-text");
        if (_0x2e4fdc) {
          _0x2e4fdc.textContent = "暂无合集内容";
        }
      }
      return;
    }
    _0x43d9a5[_0x5ddfac] = {
      data: _0x2cde54,
      ts: _0x2765ce
    };
    if (typeof window.CinemaCache !== "undefined" && CinemaCache.write) {
      _0x4c85a2 = _0x4c85a2.then(function () {
        return CinemaCache.write("cinema_cv_boxsets.json", _0x2cde54, _0x2ae9ea);
      }).catch(function () {});
    }
    _0x41abc1 = _0x2765ce;
    _0x3477fc = false;
    _0x199ba4(false);
    if (_0x5376c2.empty) {
      _0x5376c2.empty.style.display = "none";
    }
    if (_0x5376c2.series) {
      _0x5376c2.series.style.display = "";
    }
    _0x10fad7 = _0x2cde54[0].Id;
    _0x3c0824(_0x2cde54);
    _0x3376e9(_0x2cde54[0]);
    _0xc8d6c0(_0x2cde54[0].Id);
    _0x26b8cb(_0x5b24fd);
  }
  function _0x18e5d9() {
    _0x2846f6++;
    _0x5ea85f++;
    _0x2c5280 = 0;
    _0x12c1ac = false;
    try {
      var _0x15bde8 = _0xf2bc80();
      if (_0x15bde8.root) {
        _0x15bde8.root.classList.remove("pps-modal-mode");
      }
      if (_0x15bde8.searchWrapper) {
        _0x15bde8.searchWrapper.classList.remove("is-open");
      }
      if (_0x15bde8.searchInput) {
        _0x15bde8.searchInput.value = "";
      }
      if (_0x15bde8.fabSearchWrapper) {
        _0x15bde8.fabSearchWrapper.classList.remove("is-open");
      }
      if (_0x15bde8.fabSearchInput) {
        _0x15bde8.fabSearchInput.value = "";
      }
      _0x2caa5d = "";
      _0x5e57df = false;
      if (_0x15bde8.sortDropdown) {
        _0x15bde8.sortDropdown.classList.remove("is-open");
      }
    } catch (_0x1f25f8) {}
    _0x1c2c3e();
    _0xe1b93();
    _0x2bc4d9 = null;
    _0x46bc20();
    _0xd1d34();
    _0xb3b38e = false;
  }
  async function _0x1782e8() {
    if (!_0x10fad7) {
      return;
    }
    var _0xe6ce61 = _0x2bc4d9;
    if (!_0xe6ce61) {
      return;
    }
    var _0x234d09 = [];
    var _0x29ad37 = _0x5156b4(_0x10fad7, _0xe6ce61);
    var _0x373d9d = _0x36154e(_0x10fad7, _0xe6ce61);
    var _0x101ed4 = Date.now();
    var _0x234683 = _0xd8ed8d[_0x29ad37];
    if (_0x234683 && _0x101ed4 - _0x234683.ts < _0x1e3bff) {
      _0x234d09 = Array.isArray(_0x234683.data) ? _0x234683.data.slice(0, _0xea36fc) : [];
    } else {
      if (typeof window.CinemaCache !== "undefined" && CinemaCache.read) {
        try {
          var _0x18d087 = await CinemaCache.read("cinema_cv_children.json", _0x373d9d);
          if (_0x18d087 && Array.isArray(_0x18d087) && _0x18d087.length > 0) {
            _0x234d09 = _0x18d087.slice(0, _0xea36fc);
            _0xd8ed8d[_0x29ad37] = {
              data: _0x234d09,
              ts: _0x101ed4
            };
          }
        } catch (_0x2f35ee) {}
      }
      if (!_0x234d09.length) {
        try {
          if (typeof window.cvFetchBoxsetChildren === "function") {
            var _0x42a41b = _0x14434d(_0xe6ce61, "playback");
            _0x234d09 = _0x42a41b ? await window.cvFetchBoxsetChildren(_0x10fad7, _0x42a41b) : [];
          }
        } catch (_0x3cba4d) {
          console.warn("[合集视图] 播放全部-拉取影片失败:", _0x3cba4d && _0x3cba4d.message);
          return;
        }
        _0x234d09 = Array.isArray(_0x234d09) ? _0x234d09.slice(0, _0xea36fc) : [];
        if (_0x234d09 && _0x234d09.length > 0) {
          _0xd8ed8d[_0x29ad37] = {
            data: _0x234d09,
            ts: _0x101ed4
          };
          if (typeof window.CinemaCache !== "undefined" && CinemaCache.write) {
            _0x4c85a2 = _0x4c85a2.then(function () {
              return CinemaCache.write("cinema_cv_children.json", _0x234d09, _0x373d9d);
            }).catch(function () {});
          }
        }
      }
    }
    if (!_0x234d09 || _0x234d09.length === 0) {
      return;
    }
    var _0x213370 = _0x234d09[0];
    var _0x174dec = _0x213370.Name || "";
    var _0x426796 = _0x213370.ProductionYear ? String(_0x213370.ProductionYear) : "";
    var _0x2d80b3 = Object.assign({}, _0xe6ce61.server);
    if (typeof window.libPlayMediaByTitle === "function") {
      window.libPlayMediaByTitle(_0x174dec, _0x426796, _0x2d80b3);
    }
  }
  function _0x1f76e2(_0x511dd1, _0x270667) {
    if (!Array.isArray(_0x511dd1) || _0x511dd1.length <= 1) {
      return _0x511dd1 || [];
    }
    var _0x44e4ac = _0x511dd1.slice();
    function _0x510267(_0x4ae775, _0x73cee9, _0x2dcd11) {
      var _0x25b467 = _0x4ae775 === null || _0x4ae775 === undefined || isNaN(_0x4ae775);
      var _0x30da6f = _0x73cee9 === null || _0x73cee9 === undefined || isNaN(_0x73cee9);
      if (_0x25b467 && _0x30da6f) {
        return 0;
      }
      if (_0x25b467) {
        return 1;
      }
      if (_0x30da6f) {
        return -1;
      }
      if (_0x2dcd11) {
        return _0x4ae775 - _0x73cee9;
      } else {
        return _0x73cee9 - _0x4ae775;
      }
    }
    function _0x471301(_0x4e8422, _0x156af0, _0xe0f640) {
      _0x4e8422 = (_0x4e8422 || "").toString();
      _0x156af0 = (_0x156af0 || "").toString();
      try {
        if (_0xe0f640) {
          return _0x4e8422.localeCompare(_0x156af0, "zh-CN");
        } else {
          return _0x156af0.localeCompare(_0x4e8422, "zh-CN");
        }
      } catch (_0xc7a4c2) {
        if (_0xe0f640) {
          if (_0x4e8422 < _0x156af0) {
            return -1;
          } else if (_0x4e8422 > _0x156af0) {
            return 1;
          } else {
            return 0;
          }
        } else if (_0x4e8422 > _0x156af0) {
          return -1;
        } else if (_0x4e8422 < _0x156af0) {
          return 1;
        } else {
          return 0;
        }
      }
    }
    switch (_0x270667) {
      case "year_desc":
        _0x44e4ac.sort(function (_0x163cb5, _0x1aa206) {
          return _0x510267(_0x163cb5.ProductionYear, _0x1aa206.ProductionYear, false);
        });
        break;
      case "year_asc":
        _0x44e4ac.sort(function (_0x200255, _0x2bcf25) {
          return _0x510267(_0x200255.ProductionYear, _0x2bcf25.ProductionYear, true);
        });
        break;
      case "date_created_desc":
        _0x44e4ac.sort(function (_0x4e7dc4, _0x1da6a7) {
          var _0xbe88db = _0x4e7dc4.DateCreated ? new Date(_0x4e7dc4.DateCreated).getTime() : 0;
          var _0x1bad9b = _0x1da6a7.DateCreated ? new Date(_0x1da6a7.DateCreated).getTime() : 0;
          return _0x510267(_0xbe88db, _0x1bad9b, false);
        });
        break;
      case "name_asc":
        _0x44e4ac.sort(function (_0x778afa, _0x31caf4) {
          return _0x471301(_0x778afa.Name || _0x778afa.SortName, _0x31caf4.Name || _0x31caf4.SortName, true);
        });
        break;
      case "name_desc":
        _0x44e4ac.sort(function (_0x227ec8, _0x390035) {
          return _0x471301(_0x227ec8.Name || _0x227ec8.SortName, _0x390035.Name || _0x390035.SortName, false);
        });
        break;
      case "rating_desc":
        _0x44e4ac.sort(function (_0x49bbcc, _0x6bcc41) {
          return _0x510267(_0x49bbcc.CommunityRating, _0x6bcc41.CommunityRating, false);
        });
        break;
      default:
        break;
    }
    return _0x44e4ac;
  }
  function _0x429e68() {
    var _0x7880d7 = _0xf2bc80();
    if (!_0x7880d7.sortDropdown) {
      return;
    }
    if (_0x7880d7.sortDropdown.classList.contains("is-open")) {
      _0x7880d7.sortDropdown.classList.remove("is-open");
    } else {
      _0x7880d7.sortDropdown.classList.add("is-open");
    }
  }
  function _0x48f0f0() {
    var _0x5807a5 = _0xf2bc80();
    if (_0x5807a5.sortDropdown) {
      _0x5807a5.sortDropdown.classList.remove("is-open");
    }
  }
  function _0x73ce4d(_0x19cd6d) {
    if (!_0x19cd6d) {
      return;
    }
    _0x3b104b = _0x19cd6d;
    var _0x55bae1 = _0xf2bc80();
    if (_0x55bae1.sortDropdown) {
      var _0x3d859d = _0x55bae1.sortDropdown.querySelectorAll(".pps-sort-item");
      _0x3d859d.forEach(function (_0x33d4a0) {
        if (_0x33d4a0.dataset.sort === _0x19cd6d) {
          _0x33d4a0.classList.add("is-active");
        } else {
          _0x33d4a0.classList.remove("is-active");
        }
      });
    }
    _0x48f0f0();
    if (_0x10fad7) {
      _0xc8d6c0(_0x10fad7);
    }
  }
  async function _0x1fb2b7(_0x2da090, _0x5ed2f0) {
    if (!_0x2da090 || !_0x5ed2f0) {
      return "";
    }
    var _0x3cbeb2 = _0x5156b4(_0x2da090, _0x5ed2f0);
    if (Object.prototype.hasOwnProperty.call(_0x56dcee, _0x3cbeb2)) {
      return _0x56dcee[_0x3cbeb2];
    }
    var _0x534022 = _0xd8ed8d[_0x3cbeb2];
    if (!_0x534022 || Date.now() - _0x534022.ts >= _0x1e3bff || !Array.isArray(_0x534022.data)) {
      _0x56dcee[_0x3cbeb2] = "";
      return "";
    }
    var _0x42287b = _0x534022.data.slice(0, _0xea36fc);
    var _0x5dac36 = _0x1e02b6(_0x5ed2f0);
    var _0x2d7d2b = "";
    if (typeof window.cvBuildImageUrl === "function") {
      for (var _0x244a21 = 0; _0x244a21 < _0x42287b.length; _0x244a21++) {
        var _0x55e2b5 = _0x42287b[_0x244a21];
        _0x2d7d2b = window.cvBuildImageUrl(_0x55e2b5, "Backdrop", _0x5dac36) || window.cvBuildImageUrl(_0x55e2b5, "Thumb", _0x5dac36) || window.cvBuildImageUrl(_0x55e2b5, "Primary", _0x5dac36);
        if (_0x2d7d2b) {
          break;
        }
      }
    }
    _0x56dcee[_0x3cbeb2] = _0x2d7d2b || "";
    return _0x2d7d2b || "";
  }
  var _0x167a08 = null;
  var _0x518b42 = null;
  var _0x149587 = null;
  var _0x229224 = null;
  var _0xcc66ed = false;
  var _0xb3b38e = false;
  var _0x74065a = null;
  var _0x108e16 = null;
  var _0x28d0e6 = null;
  var _0x3d84f8 = false;
  var _0x56b901 = null;
  var _0x3ce14d = null;
  function _0x1ba540() {
    if (_0xcc66ed) {
      return;
    }
    try {
      var _0x19e5c0 = _0xf2bc80();
      if (!_0x19e5c0.root) {
        return;
      }
      var _0x1812b5 = document.getElementById("pps-fab-search-wrapper");
      if (_0x1812b5 && _0x1812b5.parentNode && _0x1812b5.parentNode !== document.body) {
        _0x149587 = _0x1812b5.parentNode;
        _0x229224 = _0x1812b5.nextSibling;
        document.body.appendChild(_0x1812b5);
      }
      var _0x2587ea = document.querySelector("#polaris-cv-root .pps-fab-container");
      if (!_0x2587ea) {
        _0x2587ea = document.querySelector(".pps-fab-container");
      }
      if (_0x2587ea && _0x2587ea.parentNode && _0x2587ea.parentNode !== document.body) {
        _0x167a08 = _0x2587ea.parentNode;
        _0x518b42 = _0x2587ea.nextSibling;
        document.body.appendChild(_0x2587ea);
      }
      _0xcc66ed = true;
    } catch (_0xe890d2) {
      console.warn("[合集视图-批次10a] FAB 挂载 body 失败:", _0xe890d2 && _0xe890d2.message);
    }
  }
  function _0x46bc20() {
    if (!_0xcc66ed) {
      return;
    }
    try {
      var _0x6a0297 = document.getElementById("pps-fab-search-wrapper");
      if (_0x6a0297 && _0x149587) {
        if (_0x229224 && _0x229224.parentNode === _0x149587) {
          _0x149587.insertBefore(_0x6a0297, _0x229224);
        } else {
          _0x149587.appendChild(_0x6a0297);
        }
      }
      var _0x5d11fa = document.querySelector(".pps-fab-container");
      if (_0x5d11fa && _0x167a08) {
        if (_0x518b42 && _0x518b42.parentNode === _0x167a08) {
          _0x167a08.insertBefore(_0x5d11fa, _0x518b42);
        } else {
          _0x167a08.appendChild(_0x5d11fa);
        }
      }
      _0xcc66ed = false;
    } catch (_0x127d82) {
      console.warn("[合集视图-批次10a] FAB 复原失败:", _0x127d82 && _0x127d82.message);
    }
  }
  function _0x566900() {
    if (_0xb3b38e) {
      return;
    }
    try {
      var _0x3d34e3 = _0xf2bc80();
      if (!_0x3d34e3.root) {
        return;
      }
      _0xb3b38e = true;
      _0x3d34e3.root.style.display = "none";
      _0x1c2c3e();
      _0xe1b93();
      _0x46bc20();
      _0x7fc04a();
      _0x3d4237();
      _0x2637a9();
    } catch (_0x579fea) {
      console.warn("[合集视图-批次10a] 暂停合集失败:", _0x579fea && _0x579fea.message);
    }
  }
  function _0x42c16f() {
    if (!_0xb3b38e) {
      return;
    }
    try {
      var _0x4b5b8a = _0xf2bc80();
      if (!_0x4b5b8a.root) {
        return;
      }
      _0xb3b38e = false;
      _0x4b5b8a.root.style.display = "block";
      if (!_0x4b5b8a.root.classList.contains("pps-modal-mode")) {
        _0x4b5b8a.root.classList.add("pps-modal-mode");
      }
      if (_0x2bc4d9) {
        _0xf602a4();
        _0x26b8cb(_0x2bc4d9);
      }
      _0x1ba540();
      _0xd1d34();
      _0x595b0d();
      _0x456ca5();
    } catch (_0x482b95) {
      console.warn("[合集视图-批次10a] 恢复合集失败:", _0x482b95 && _0x482b95.message);
    }
  }
  function _0x2637a9() {
    try {
      if (_0x74065a) {
        return;
      }
      var _0x4f4ce2 = document.querySelector(".pw-detail-overlay");
      if (!_0x4f4ce2) {
        setTimeout(function () {
          if (_0xb3b38e && !_0x74065a) {
            var _0x217891 = document.querySelector(".pw-detail-overlay");
            if (_0x217891) {
              _0x4d04c1(_0x217891);
            }
          }
        }, 150);
        return;
      }
      _0x4d04c1(_0x4f4ce2);
    } catch (_0x4e8a3e) {}
  }
  function _0x4d04c1(_0x41dec4) {
    try {
      var _0x65e1ae = null;
      _0x74065a = new MutationObserver(function (_0x1423a4) {
        try {
          var _0x91d691 = _0x41dec4.classList.contains("active");
          var _0x11d313 = _0x41dec4.style.display !== "none" && window.getComputedStyle(_0x41dec4).display !== "none";
          if (!_0x91d691 || !_0x11d313) {
            if (_0x65e1ae) {
              clearTimeout(_0x65e1ae);
              _0x65e1ae = null;
            }
            _0x65e1ae = setTimeout(function () {
              try {
                if (_0x3d84f8) {
                  return;
                }
                var _0x5b31ae = _0x41dec4.classList.contains("active");
                var _0xe11f53 = _0x41dec4.style.display !== "none" && window.getComputedStyle(_0x41dec4).display !== "none";
                if (_0x5b31ae && _0xe11f53) {
                  return;
                }
                _0x42c16f();
              } catch (_0x3ae5ee) {}
            }, 500);
          } else if (_0x65e1ae) {
            clearTimeout(_0x65e1ae);
            _0x65e1ae = null;
          }
        } catch (_0x1d6644) {}
      });
      _0x74065a.observe(_0x41dec4, {
        attributes: true,
        attributeFilter: ["class", "style"]
      });
    } catch (_0x47587e) {}
  }
  function _0xd1d34() {
    try {
      if (_0x74065a) {
        _0x74065a.disconnect();
        _0x74065a = null;
      }
    } catch (_0x44cfd6) {}
  }
  function _0x7fc04a() {
    try {
      _0x595b0d();
      var _0x2b0357 = document.getElementById("pwDetailClose");
      if (_0x2b0357) {
        _0x108e16 = function () {
          _0x42c16f();
        };
        _0x2b0357.addEventListener("click", _0x108e16, true);
      }
      var _0x5457e2 = document.getElementById("pwDetailOverlay");
      if (_0x5457e2) {
        _0x28d0e6 = function (_0x2ad772) {
          if (_0x2ad772.target === _0x5457e2) {
            _0x42c16f();
          }
        };
        _0x5457e2.addEventListener("click", _0x28d0e6, true);
      }
    } catch (_0x5bb13c) {}
  }
  function _0x595b0d() {
    try {
      if (_0x108e16) {
        var _0x102ddd = document.getElementById("pwDetailClose");
        if (_0x102ddd) {
          _0x102ddd.removeEventListener("click", _0x108e16, true);
        }
        _0x108e16 = null;
      }
      if (_0x28d0e6) {
        var _0x3a07ef = document.getElementById("pwDetailOverlay");
        if (_0x3a07ef) {
          _0x3a07ef.removeEventListener("click", _0x28d0e6, true);
        }
        _0x28d0e6 = null;
      }
    } catch (_0xfc10e1) {}
  }
  function _0x3d4237() {
    try {
      if (_0x56b901) {
        return;
      }
      if (typeof window.pwShowDetail !== "function") {
        return;
      }
      _0x56b901 = window.pwShowDetail;
      var _0x2733d9 = _0x56b901;
      window.pwShowDetail = function () {
        if (_0xb3b38e) {
          _0x3d84f8 = true;
          if (_0x3ce14d) {
            clearTimeout(_0x3ce14d);
          }
          _0x3ce14d = setTimeout(function () {
            _0x3d84f8 = false;
            _0x3ce14d = null;
          }, 1000);
        }
        return _0x2733d9.apply(this, arguments);
      };
    } catch (_0x37d338) {}
  }
  function _0x456ca5() {
    try {
      if (_0x56b901) {
        window.pwShowDetail = _0x56b901;
        _0x56b901 = null;
      }
      if (_0x3ce14d) {
        clearTimeout(_0x3ce14d);
        _0x3ce14d = null;
      }
      _0x3d84f8 = false;
    } catch (_0x51cfde) {}
  }
  function _0x199ba4(_0x3f1132) {
    _0x3477fc = !!_0x3f1132;
    var _0x386181 = _0xf2bc80();
    if (_0x386181.btnRefresh) {
      if (_0x3f1132) {
        _0x386181.btnRefresh.classList.add("has-update");
      } else {
        _0x386181.btnRefresh.classList.remove("has-update");
      }
    }
    if (_0x386181.fabBtnRefresh) {
      if (_0x3f1132) {
        _0x386181.fabBtnRefresh.classList.add("has-update");
      } else {
        _0x386181.fabBtnRefresh.classList.remove("has-update");
      }
    }
  }
  function _0x26b8cb(_0x144026) {
    _0x1c2c3e();
    if (!_0x144026 || !_0x144026.server || !_0x144026.cap) {
      return;
    }
    _0xf1d49a = setInterval(function () {
      _0x18b579(_0x144026).catch(function (_0x4d6f47) {
        console.warn("[合集视图] 后台刷新检测失败:", _0x4d6f47 && _0x4d6f47.message);
      });
    }, _0x4a6ef3);
  }
  function _0x1c2c3e() {
    if (_0xf1d49a) {
      clearInterval(_0xf1d49a);
      _0xf1d49a = null;
    }
  }
  async function _0x18b579(_0x3bcaf6) {
    if (!_0x3bcaf6 || !_0x3bcaf6.cap || !_0x3bcaf6.cap.boxsetViewId) {
      return;
    }
    var _0x493275 = _0xf2bc80();
    if (!_0x493275.root || _0x493275.root.style.display === "none") {
      return;
    }
    try {
      var _0x56aea5 = [];
      var _0x37b0e8 = _0x14434d(_0x3bcaf6, "background");
      if (!_0x37b0e8) {
        return;
      }
      if (typeof window.cvFetchBoxsets === "function") {
        _0x56aea5 = await window.cvFetchBoxsets(_0x3bcaf6.cap.boxsetViewId, _0x37b0e8);
      }
      if (!_0x37b0e8.isCurrent()) {
        return;
      }
      _0x56aea5 = Array.isArray(_0x56aea5) ? _0x56aea5.slice(0, _0x47984b) : [];
      var _0x1e3cc8 = false;
      if (_0x56aea5.length !== _0x3deb9a.length) {
        _0x1e3cc8 = true;
      } else {
        for (var _0x5d2744 = 0; _0x5d2744 < _0x56aea5.length; _0x5d2744++) {
          var _0x3782e6 = _0x56aea5[_0x5d2744];
          var _0x2b85d8 = 0;
          if (_0x3782e6.DateModified) {
            _0x2b85d8 = new Date(_0x3782e6.DateModified).getTime();
          } else if (_0x3782e6.DateCreated) {
            _0x2b85d8 = new Date(_0x3782e6.DateCreated).getTime();
          }
          if (_0x2b85d8 > _0x41abc1) {
            _0x1e3cc8 = true;
            break;
          }
        }
        if (!_0x1e3cc8) {
          var _0x22fe7f = _0x3deb9a.map(function (_0x469ec7) {
            return String(_0x469ec7.Id);
          }).sort().join(",");
          var _0x359939 = _0x56aea5.map(function (_0xc49797) {
            return String(_0xc49797.Id);
          }).sort().join(",");
          if (_0x22fe7f !== _0x359939) {
            _0x1e3cc8 = true;
          }
        }
      }
      _0x199ba4(_0x1e3cc8);
      if (_0x1e3cc8) {
        console.log("[合集视图] 检测到合集有更新");
      }
    } catch (_0x545d3d) {
      console.warn("[合集视图] 检测更新时异常:", _0x545d3d && _0x545d3d.message);
    }
  }
  async function _0x24eb12() {
    var _0x2addbf = _0xf2bc80();
    if (_0x2addbf.btnRefresh) {
      _0x2addbf.btnRefresh.classList.add("is-refreshing");
    }
    if (_0x2addbf.fabBtnRefresh) {
      _0x2addbf.fabBtnRefresh.classList.add("is-refreshing");
    }
    _0x41abc1 = 0;
    try {
      await _0x575679(_0x22776d, true);
      _0x199ba4(false);
    } finally {
      if (_0x2addbf.btnRefresh) {
        _0x2addbf.btnRefresh.classList.remove("is-refreshing");
      }
      if (_0x2addbf.fabBtnRefresh) {
        _0x2addbf.fabBtnRefresh.classList.remove("is-refreshing");
      }
    }
  }
  function _0x521f11() {
    var _0x352e14 = _0xf2bc80();
    var _0x470445 = _0x352e14.fabSearchWrapper || _0x352e14.searchWrapper;
    var _0x1696bd = _0x352e14.fabSearchInput || _0x352e14.searchInput;
    if (!_0x470445 || !_0x1696bd) {
      return;
    }
    if (_0x470445.classList.contains("is-open")) {
      _0x470445.classList.remove("is-open");
      _0x5e57df = false;
      if (_0x1696bd.value) {
        _0x1696bd.value = "";
        _0x2caa5d = "";
        _0x3c0824(_0x3deb9a);
      }
    } else {
      _0x470445.classList.add("is-open");
      _0x5e57df = true;
      setTimeout(function () {
        _0x1696bd.focus();
      }, 300);
    }
  }
  function _0x4d8a72(_0x4b490d) {
    _0x2caa5d = (_0x4b490d || "").trim();
    _0x3c0824(_0x3deb9a);
  }
  function _0x2f62f9() {
    if (_0x5086f1) {
      return;
    }
    _0x5086f1 = true;
    window.addEventListener("polaris-cv-open", function (_0x541ff4) {
      var _0x58eb32 = _0x541ff4 && _0x541ff4.detail && _0x541ff4.detail.category;
      _0x575679(_0x58eb32);
    });
    window.addEventListener("polaris-cv-close", function () {
      _0x18e5d9();
    });
    var _0x5dadf5 = _0xf2bc80();
    if (_0x5dadf5.btnPlayAll) {
      _0x5dadf5.btnPlayAll.addEventListener("click", function () {
        _0x1782e8();
      });
    }
    if (_0x5dadf5.btnClose) {
      _0x5dadf5.btnClose.addEventListener("click", function () {
        try {
          if (_0x5dadf5.root) {
            _0x5dadf5.root.style.display = "none";
          }
          var _0x23c385 = document.getElementById("libCategoryBrowserContent");
          if (_0x23c385) {
            _0x23c385.style.display = "";
          }
          try {
            document.body.classList.remove("has-boxset-open");
          } catch (_0x508be5) {}
          try {
            var _0x68ee8 = new CustomEvent("polaris-cv-close", {
              detail: {
                source: "close-btn"
              }
            });
            window.dispatchEvent(_0x68ee8);
          } catch (_0x42e7fa) {}
        } catch (_0x3792bb) {
          console.warn("[合集视图] 关闭按钮异常:", _0x3792bb && _0x3792bb.message);
        }
      });
    }
    if (_0x5dadf5.btnSearch) {
      _0x5dadf5.btnSearch.addEventListener("click", function (_0x388bde) {
        _0x388bde.stopPropagation();
        _0x521f11();
      });
    }
    if (_0x5dadf5.searchInput) {
      var _0x14342a = null;
      _0x5dadf5.searchInput.addEventListener("input", function (_0x16291d) {
        if (_0x14342a) {
          clearTimeout(_0x14342a);
        }
        var _0x49fe1f = _0x16291d.target.value;
        _0x14342a = setTimeout(function () {
          _0x4d8a72(_0x49fe1f);
        }, 200);
      });
      _0x5dadf5.searchInput.addEventListener("keydown", function (_0xd11ed0) {
        if (_0xd11ed0.key === "Escape" || _0xd11ed0.keyCode === 27) {
          _0xd11ed0.stopPropagation();
          _0x521f11();
        }
      });
    }
    if (_0x5dadf5.btnRefresh) {
      _0x5dadf5.btnRefresh.addEventListener("click", function () {
        _0x24eb12();
      });
    }
    if (_0x5dadf5.fabBtnSearch) {
      _0x5dadf5.fabBtnSearch.addEventListener("click", function (_0x2aab0a) {
        _0x2aab0a.stopPropagation();
        _0x521f11();
      });
    }
    if (_0x5dadf5.fabSearchInput) {
      var _0x57e912 = null;
      _0x5dadf5.fabSearchInput.addEventListener("input", function (_0x42bb93) {
        if (_0x57e912) {
          clearTimeout(_0x57e912);
        }
        var _0x56620b = _0x42bb93.target.value;
        _0x57e912 = setTimeout(function () {
          _0x4d8a72(_0x56620b);
        }, 200);
      });
      _0x5dadf5.fabSearchInput.addEventListener("keydown", function (_0x428c49) {
        if (_0x428c49.key === "Escape" || _0x428c49.keyCode === 27) {
          _0x428c49.stopPropagation();
          _0x521f11();
        }
      });
    }
    if (_0x5dadf5.fabBtnRefresh) {
      _0x5dadf5.fabBtnRefresh.addEventListener("click", function () {
        _0x24eb12();
      });
    }
    if (_0x5dadf5.btnSort) {
      _0x5dadf5.btnSort.addEventListener("click", function (_0x309b16) {
        _0x309b16.stopPropagation();
        _0x429e68();
      });
    }
    if (_0x5dadf5.sortDropdown) {
      _0x5dadf5.sortDropdown.addEventListener("click", function (_0x394630) {
        _0x394630.stopPropagation();
        var _0x342704 = _0x394630.target;
        if (!_0x342704 || !_0x342704.classList.contains("pps-sort-item")) {
          return;
        }
        var _0x14210f = _0x342704.dataset.sort;
        if (_0x14210f) {
          _0x73ce4d(_0x14210f);
        }
      });
    }
    document.addEventListener("click", function (_0x3f72e1) {
      try {
        var _0x250128 = document.getElementById("pps-sort-dropdown");
        if (!_0x250128 || !_0x250128.classList.contains("is-open")) {
          return;
        }
        var _0x280777 = document.getElementById("pps-sort-wrapper");
        if (_0x280777 && _0x280777.contains(_0x3f72e1.target)) {
          return;
        }
        _0x48f0f0();
      } catch (_0x42ee6d) {}
    });
    document.addEventListener("keydown", function (_0x5aa1d9) {
      try {
        if (_0x5aa1d9 && (_0x5aa1d9.key === "Escape" || _0x5aa1d9.keyCode === 27)) {
          var _0x1e0a08 = document.getElementById("pps-sort-dropdown");
          if (_0x1e0a08 && _0x1e0a08.classList.contains("is-open")) {
            _0x48f0f0();
          }
        }
      } catch (_0x5b6f51) {}
    });
    function _0x5d236e(_0x4e9b52) {
      if (!_0x4e9b52 || !_0x4e9b52.clientWidth) {
        return 300;
      }
      return Math.max(200, Math.floor(_0x4e9b52.clientWidth * 0.8));
    }
    if (_0x5dadf5.pageNavPrev) {
      _0x5dadf5.pageNavPrev.addEventListener("click", function (_0x22b5a9) {
        _0x22b5a9.stopPropagation();
        var _0x5b6696 = _0x5dadf5.moviesGrid;
        if (!_0x5b6696) {
          return;
        }
        var _0x5ea7d9 = _0x5d236e(_0x5b6696);
        try {
          _0x5b6696.scrollBy({
            left: -_0x5ea7d9,
            behavior: "smooth"
          });
        } catch (_0xb1361c) {
          _0x5b6696.scrollLeft -= _0x5ea7d9;
        }
      });
    }
    if (_0x5dadf5.pageNavNext) {
      _0x5dadf5.pageNavNext.addEventListener("click", function (_0x36d459) {
        _0x36d459.stopPropagation();
        var _0x38273b = _0x5dadf5.moviesGrid;
        if (!_0x38273b) {
          return;
        }
        var _0x2ace47 = _0x5d236e(_0x38273b);
        try {
          _0x38273b.scrollBy({
            left: _0x2ace47,
            behavior: "smooth"
          });
        } catch (_0x2c7093) {
          _0x38273b.scrollLeft += _0x2ace47;
        }
      });
    }
    if (_0x5dadf5.moviesGrid) {
      _0x5dadf5.moviesGrid.addEventListener("wheel", function (_0x4ddfad) {
        if (!_0x4ddfad) {
          return;
        }
        var _0x3a2173 = _0x4ddfad.deltaY || 0;
        var _0x135693 = _0x4ddfad.deltaX || 0;
        if (Math.abs(_0x3a2173) <= Math.abs(_0x135693)) {
          return;
        }
        var _0x395a60 = _0x4ddfad.currentTarget;
        if (!_0x395a60) {
          return;
        }
        var _0x139f42 = _0x395a60.scrollLeft <= 0;
        var _0x55dd0f = _0x395a60.scrollLeft + _0x395a60.clientWidth >= _0x395a60.scrollWidth - 1;
        if (_0x3a2173 < 0 && _0x139f42) {
          return;
        }
        if (_0x3a2173 > 0 && _0x55dd0f) {
          return;
        }
        _0x4ddfad.preventDefault();
        _0x395a60.scrollLeft += _0x3a2173;
      }, {
        passive: false
      });
      _0x5dadf5.moviesGrid.addEventListener("scroll", function () {
        try {
          _0x566628();
        } catch (_0xeb8031) {}
      }, {
        passive: true
      });
    }
    window.addEventListener("resize", function () {
      if (_0x8e78c4) {
        clearTimeout(_0x8e78c4);
      }
      _0x8e78c4 = setTimeout(function () {
        try {
          if (_0xfe8291 && _0xfe8291.length > 0) {
            var _0x3f8e7d = document.getElementById("polaris-cv-root");
            if (_0x3f8e7d && _0x3f8e7d.classList.contains("pps-modal-mode")) {
              _0x566628();
            }
          }
        } catch (_0x33acb8) {}
      }, 250);
    });
    window.addEventListener("resize", function () {
      _0x251733();
    });
    window.cvRenderCarousel = _0x3c0824;
    window.cvRenderMovies = _0xc8d6c0;
    window.cvOpen = _0x575679;
    window.cvClose = _0x18e5d9;
    window.cvManualRefresh = _0x24eb12;
    window.cvLoadFallbackPoster = _0x1fb2b7;
    window.cvSetSortOrder = _0x73ce4d;
    window.cvRenderPage = _0x39ce10;
    console.log("[合集视图] ✓ 渲染层已初始化（批次13 分页+iQIYI方案完成）");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x2f62f9);
  } else {
    _0x2f62f9();
  }
})();