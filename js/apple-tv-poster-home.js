/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/apple-tv-poster-home.js
 * 全局导出: __pwHomeAppleTvIntegrated, _showToast, pwResumePlay, pwShowDetail, pwCloseContinueAllSheet, pwCloseDetail, fetchMovieDetails, getDetailRequestId, svgForServerType, pwHomeInjectTrackArrows, getTmdbApiKey, tmdbSmartFetch, tmdbFetch, tmdbSmartFetchWithTimeout
 * 中文文案: 待上映, 同步中, >日历加载中…</div>, 追剧中, 查看库\, >暂无追剧项目</div><div class=\, >添加追剧后会在这里显示</div></div>, 查询中…, 最新, 库内, 未入库, 服务器
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function integrateAppleTvPosterHome() {
  'use strict';

  if (window.__pwHomeAppleTvIntegrated) {
    return;
  }
  window.__pwHomeAppleTvIntegrated = true;
  var _0x3cbd18 = "#pwHomePage";
  let _0x50140a = (window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.img || "https://img.myvideoplayer.icu/image/t/p") + "/";
  try {
    if (window.__polarisTmdbImgProxyReady && typeof window.__polarisTmdbImgProxyReady.then === "function") {
      window.__polarisTmdbImgProxyReady.then(function (_0x287f1d) {
        if (_0x287f1d) {
          _0x50140a = _0x287f1d + "/";
        }
      });
    }
  } catch (_0x45ab50) {}
  var _0x2e9164 = /\.(mp4|m4v|mkv|avi|mov|webm|flv|wmv|rmvb|rm|ts|m2ts|mts|3gp|3g2|mpg|mpeg|mpe|m2v|vob|ifo|ogv|ogg|ogm|mxf|asf|divx|f4v|iso|mod|tod|dv|amv|bik|smk|nsv|y4m|nut|mk3d|ssif|trp|tp|evo|qt|dat)$/i;
  var _0x52f71c = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"15 6 9 12 15 18\"></polyline></svg>";
  var _0x2cd059 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"9 6 15 12 9 18\"></polyline></svg>";
  var _0xa78d5b = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg>";
  var _0x593c01 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"6 15 12 9 18 15\"></polyline></svg>";
  function _0x459c92(_0x222f11) {
    return document.getElementById(_0x222f11);
  }
  function _0x4e495b(_0x40d145) {
    return document.querySelector(_0x40d145);
  }
  function _0x3e8b11(_0x26a8cd, _0x21a435) {
    return Array.prototype.slice.call((_0x21a435 || document).querySelectorAll(_0x26a8cd));
  }
  function _0x4c2073(_0x4a13ab) {
    if (_0x4a13ab == null) {
      return "";
    } else {
      return String(_0x4a13ab);
    }
  }
  function _0x166928(_0x51d157) {
    return _0x4c2073(_0x51d157).replace(/[&<>"']/g, function (_0xb42a2d) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      }[_0xb42a2d];
    });
  }
  function _0x4eb99f(_0x2ffee1, _0x30de85) {
    var _0x16f2f8 = _0x4c2073(_0x2ffee1).trim();
    if (!_0x16f2f8) {
      return "";
    }
    if (_0x16f2f8.indexOf("//") === 0) {
      return "https:" + _0x16f2f8;
    }
    if (/^https?:|^data:|^file:/i.test(_0x16f2f8)) {
      if (window.__polarisNormalizeTmdbImg) {
        return window.__polarisNormalizeTmdbImg(_0x16f2f8);
      } else {
        return _0x16f2f8;
      }
    }
    if (_0x16f2f8.charAt(0) === "/") {
      return _0x50140a + (_0x30de85 || "w500") + _0x16f2f8;
    }
    return _0x16f2f8;
  }
  function _0x2bf081(_0x1f0278) {
    return _0x4c2073(_0x1f0278 && (_0x1f0278.title || _0x1f0278.name || _0x1f0278.seriesTitle || _0x1f0278.fileName || _0x1f0278.path)).replace(_0x2e9164, "") || "未命名";
  }
  function _0x52231d(_0x5f1e56) {
    return _0x4eb99f(_0x5f1e56 && (_0x5f1e56.poster || _0x5f1e56.posterUrl || _0x5f1e56.posterPath || _0x5f1e56.seasonPoster || _0x5f1e56.seriesPoster || _0x5f1e56.thumbUrl || _0x5f1e56.thumb || _0x5f1e56.primaryImageUrl), "w500");
  }
  function _0x32f0ca(_0x87b37) {
    return _0x4eb99f(_0x87b37 && (_0x87b37.backdrop || _0x87b37.backdropUrl || _0x87b37.backdropPath || _0x87b37.episodeStill || _0x87b37.still || _0x87b37.tmdbStillPath), "w780") || _0x52231d(_0x87b37);
  }
  function _0xc2842(_0x3dbc55, _0x15a673) {
    var _0x45972e = _0x3dbc55 && _0x3dbc55.ProviderIds || _0x3dbc55 && _0x3dbc55.providerIds || {};
    var _0x370349 = _0x4c2073(_0x3dbc55 && (_0x3dbc55.tmdbId || _0x3dbc55.tmdbID || _0x3dbc55.providerId || _0x3dbc55.tmdb_id || _0x45972e.Tmdb || _0x45972e.tmdb)).trim();
    var _0x440fe2 = _0x4c2073(_0x3dbc55 && (_0x3dbc55.mediaType || _0x3dbc55.type || _0x3dbc55.tmdbMediaType || _0x3dbc55.contentType)).trim() || _0x15a673 || "movie";
    var _0x181655 = _0x4c2073(_0x3dbc55 && _0x3dbc55.contentId).trim();
    var _0x51f690 = /^tmdb:([^:]+):(\d+)$/i.exec(_0x181655);
    if (_0x51f690) {
      if (!_0x370349) {
        _0x370349 = _0x51f690[2];
      }
      _0x440fe2 = _0x51f690[1] || _0x440fe2;
    }
    _0x440fe2 = String(_0x440fe2 || _0x15a673 || "movie").toLowerCase();
    if (_0x440fe2 === "series" || _0x440fe2 === "show" || _0x440fe2 === "tvshow") {
      _0x440fe2 = "tv";
    }
    if (_0x440fe2 !== "tv") {
      _0x440fe2 = "movie";
    }
    return {
      tmdbId: _0x370349,
      mediaType: _0x440fe2
    };
  }
  function _0x2606e2(_0x492d79, _0x2bda4a, _0x4a24a8) {
    return "<div class=\"" + _0x492d79 + (_0x4a24a8 ? " pw-card-logo-loading" : "") + "\"><span class=\"pw-home-title-text\">" + _0x166928(_0x2bda4a) + "</span>" + (_0x4a24a8 ? "<span class=\"pw-home-title-skeleton\" aria-hidden=\"true\"></span>" : "") + "";
  }
  function _0x22a287(_0x42d195) {
    return _0x42d195.filter(function (_0x3daa08) {
      return !!_0x4c2073(_0x3daa08).trim();
    }).join(" · ");
  }
  function _0x39790e(_0x54d9eb) {
    return "<div class=\"pw-no-poster\">" + _0x166928(_0x54d9eb || "POSTER") + "</div>";
  }
  function _0x55d1e1(_0xc4386b, _0x3cf9d4) {
    if (typeof window._showToast === "function") {
      window._showToast(_0xc4386b, _0x3cf9d4 || "ℹ️");
    }
  }
  function _0x528ff1(_0x46413d) {
    return !!_0x46413d && !!_0x46413d.videoUrl && _0x46413d.canResume !== false;
  }
  function _0x39e914(_0xcaa10b) {
    if (!_0x528ff1(_0xcaa10b)) {
      return false;
    }
    if (typeof window.pwResumePlay === "function") {
      window.pwResumePlay(_0xcaa10b.videoUrl, _0x2bf081(_0xcaa10b), Number(_0xcaa10b.currentTime || _0xcaa10b.seekTime || _0xcaa10b.position || 0) || 0, _0xcaa10b.videoSource || _0xcaa10b.source || "");
      return true;
    }
    return false;
  }
  function _0x4a62e6(_0x388ddd) {
    var _0x1e5dee = _0x459c92("pwWatchingBackdrop");
    if (!_0x1e5dee) {
      return;
    }
    var _0x53825f = !!_0x388ddd;
    _0x1e5dee.style.backgroundImage = _0x53825f ? "url(\"" + String(_0x388ddd).replace(/"/g, "\\\"") + "\")" : "";
    _0x1e5dee.classList.toggle("active", _0x53825f);
    var _0x287383 = _0x459c92("pwWatchingSection");
    if (_0x287383) {
      _0x287383.classList.toggle("has-watching-backdrop", _0x53825f);
    }
  }
  function _0x4910f0() {
    var _0xe1a4bc = window.PolarisTracking;
    var _0xc11065 = null;
    try {
      if (_0xe1a4bc && typeof _0xe1a4bc.getScheduleSnapshot === "function") {
        _0xc11065 = _0xe1a4bc.getScheduleSnapshot();
      }
    } catch (_0x20956c) {}
    if (_0xc11065 && Array.isArray(_0xc11065.items) && Number(_0xc11065.version || 0) > 0) {
      return _0xc11065;
    }
    var _0x53c9b0 = [];
    try {
      if (_0xe1a4bc && typeof _0xe1a4bc.getAll === "function") {
        _0x53c9b0 = _0xe1a4bc.getAll() || [];
      }
    } catch (_0x1ae13d) {}
    var _0x19b5fb = (Array.isArray(_0x53c9b0) ? _0x53c9b0 : []).map(function (_0x4df8f2, _0x58bc44) {
      return Object.assign({}, _0x4df8f2, {
        index: _0x58bc44,
        tmdbId: _0xc2842(_0x4df8f2, "tv").tmdbId,
        title: _0x2bf081(_0x4df8f2),
        posterPath: _0x4df8f2.posterPath || _0x4df8f2.poster || "",
        backdropPath: _0x4df8f2.backdropPath || _0x4df8f2.backdrop || "",
        statusLabel: _0x4df8f2.statusLabel || "追剧中",
        episodeText: _0x4df8f2.episodeText || "",
        airDate: _0x4df8f2.airDate || "",
        calendarMonth: (_0x4df8f2.airDate || "").slice(0, 7)
      });
    });
    return {
      version: 0,
      loading: true,
      items: _0x19b5fb,
      groups: [{
        key: "unscheduled",
        weekday: "待上映",
        dateText: "--",
        relative: "同步中",
        items: _0x19b5fb
      }]
    };
  }
  function _0x1461e6(_0x50437b) {
    var _0x33db4d = new Date();
    var _0x2f18b3 = _0x33db4d.getFullYear() + "-" + String(_0x33db4d.getMonth() + 1).padStart(2, "0") + "-" + String(_0x33db4d.getDate()).padStart(2, "0");
    var _0x177502 = _0x50437b.airDate || _0x2f18b3;
    var _0x21b5a4 = _0x50437b.calendarMonth || _0x177502.slice(0, 7);
    var _0x2390ff = [];
    [_0x50437b.last, _0x50437b.next].forEach(function (_0x4c954b) {
      if (_0x4c954b && _0x4c954b.airDate && _0x4c954b.airDate.slice(0, 7) === _0x21b5a4) {
        _0x2390ff.push(_0x4c954b);
      }
    });
    return {
      monthKey: _0x21b5a4,
      episodes: _0x2390ff
    };
  }
  function _0x246538(_0x334d98, _0x1e556b) {
    var _0xfece70 = window.PolarisTracking;
    if (!_0xfece70 || typeof _0xfece70.mountMonthBrush !== "function" || !_0x334d98) {
      return;
    }
    try {
      var _0x1d6b15 = _0x334d98.querySelector(".pw-track-month");
      if (_0x1d6b15) {
        _0xfece70.mountMonthBrush(_0x1d6b15, _0x1e556b || "");
      }
    } catch (_0x3607fd) {}
  }
  function _0x35f4b2(_0x44bc5d) {
    var _0x4e5b61 = window.PolarisTracking;
    if (!_0x4e5b61 || typeof _0x4e5b61.renderMonthCalendar !== "function") {
      return "<div class=\"pw-track-month-empty\">日历加载中…</div>";
    }
    return _0x4e5b61.renderMonthCalendar(_0x1461e6(_0x44bc5d), {
      compact: true,
      selectedDate: _0x44bc5d.airDate || ""
    });
  }
  function _0x26d4b1(_0x24768d, _0xb21755) {
    if (!_0x24768d || !_0xb21755 || !_0xb21755.tmdbId || _0x24768d.dataset.pwCalendarState) {
      return;
    }
    var _0x5746f9 = window.PolarisTracking;
    if (!_0x5746f9 || typeof _0x5746f9.getMonthCalendar !== "function" || typeof _0x5746f9.renderMonthCalendar !== "function") {
      return;
    }
    var _0x43342d = _0x24768d.querySelector(".pw-watching-calendar");
    if (!_0x43342d) {
      return;
    }
    var _0x1ee083 = _0x43342d.getAttribute("data-calendar-month") || _0xb21755.calendarMonth || "";
    _0x24768d.dataset.pwCalendarState = "loading";
    _0x246538(_0x43342d, (_0xb21755.tmdbId || "") + ":" + _0x1ee083);
    _0x5746f9.getMonthCalendar(_0xb21755.tmdbId, _0x1ee083).then(function (_0x387f6b) {
      if (!_0x24768d.isConnected || !_0x43342d.isConnected) {
        return;
      }
      try {
        if (typeof _0x5746f9.unmountBrushesIn === "function") {
          _0x5746f9.unmountBrushesIn(_0x43342d);
        }
      } catch (_0x2c203e) {}
      _0x43342d.innerHTML = _0x5746f9.renderMonthCalendar(_0x387f6b, {
        compact: true,
        selectedDate: _0xb21755.airDate || ""
      });
      _0x24768d.dataset.pwCalendarState = "ready";
      _0x246538(_0x43342d, (_0xb21755.tmdbId || "") + ":" + _0x1ee083);
    }).catch(function () {
      _0x24768d.dataset.pwCalendarState = "";
    });
  }
  function _0x57d361(_0x1c080, _0x5b4c6c) {
    var _0xf525f4 = _0x32f0ca(_0x1c080) || _0x52231d(_0x1c080);
    var _0x203bd4 = _0x2bf081(_0x1c080);
    var _0x2a02d5 = _0x1c080.statusLabel || _0x1c080.status || _0x1c080.libStatus || "追剧中";
    var _0x47e879 = _0x1c080.episodeText || _0x1c080.nextEpisode || _0x1c080.progressText || "";
    var _0x143921 = _0x22a287([_0x2a02d5, _0x47e879]);
    var _0x261a83 = _0xc2842(_0x1c080, "tv");
    var _0xa48f8e = _0x261a83.tmdbId ? " data-tmdb-id=\"" + _0x166928(_0x261a83.tmdbId) + "\" data-media-type=\"" + _0x166928(_0x261a83.mediaType) + "\"" : "";
    var _0x194ec7 = _0x528ff1(_0x1c080) ? "<button type=\"button\" class=\"pw-home-card-play\" data-action=\"play-card\" title=\"Play\">&#9654;</button>" : "";
    var _0x24358f = _0x261a83.tmdbId ? "<button class=\"pw-mini-card-remove pw-watching-remove\" data-remove-kind=\"track\" data-track-id=\"" + _0x166928(_0x261a83.tmdbId) + "\" type=\"button\" title=\"取消追剧\"><svg viewBox=\"0 0 24 24\"><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"></line><line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"></line></svg></button>" : "";
    return "<div class=\"pw-watching-card\" data-index=\"" + _0x5b4c6c + "\" tabindex=\"0\"" + _0xa48f8e + "><div class=\"pw-watching-art\">" + (_0xf525f4 ? "<img src=\"" + _0x166928(_0xf525f4) + "\" alt=\"" + _0x166928(_0x203bd4) + "\">" : _0x39790e("TV")) + "</div>" + _0x194ec7 + _0x24358f + _0x2606e2("pw-watching-name", _0x203bd4, !!_0x261a83.tmdbId) + "<div class=\"pw-watching-meta\">" + _0x166928(_0x143921 || "追剧中") + "" + _0x166928(_0x203bd4) + " 更新日历\"><div class=\"pw-watching-calendar\" data-calendar-month=\"" + _0x166928(_0x1c080.calendarMonth || "") + "\">" + _0x35f4b2(_0x1c080) + "</div>" + (_0x261a83.tmdbId ? "<div class=\"pw-watching-calendar-foot\"><span class=\"lib-badge pw-wt-libtoggle\" role=\"button\" tabindex=\"0\" title=\"查看库\" aria-label=\"查看库\" data-tmdb=\"" + _0x166928(_0x261a83.tmdbId) + "\" data-show=\"" + _0x166928(_0x203bd4) + "\" data-ep=\"" + _0x166928(_0x1c080.episodeText || "--") + "\" data-libs=\"\">" + _0xa78d5b + "</span></div><div class=\"pw-wt-libov-ep\">最新 --</div><div class=\"pw-wt-srv-count\"></div>" : "") + "</div></div><div class=\"pw-watching-panel\" aria-label=\"";
  }
  function _0x52fdc0(_0x408947, _0x2d3e67, _0x1fff16) {
    function _0x53ebbf(_0x142d52, _0x40796d) {
      if (!_0x142d52 || !_0x40796d) {
        return;
      }
      _0x3e8b11(".pw-watching-card", _0x408947).forEach(function (_0x48546c) {
        _0x48546c.classList.remove("is-active");
      });
      _0x142d52.classList.add("is-active");
      _0x4a62e6(_0x32f0ca(_0x40796d));
    }
    _0x3e8b11(".pw-watching-card", _0x408947).forEach(function (_0x4d66db) {
      var _0x486e87 = _0x2d3e67[Number(_0x4d66db.dataset.index) || 0];
      _0x4d66db.addEventListener("mouseenter", function () {
        _0x53ebbf(_0x4d66db, _0x486e87);
        _0x26d4b1(_0x4d66db, _0x486e87);
      });
      _0x4d66db.addEventListener("focus", function () {
        _0x53ebbf(_0x4d66db, _0x486e87);
        _0x26d4b1(_0x4d66db, _0x486e87);
      });
      _0x4d66db.addEventListener("click", function (_0x4b567b) {
        if (_0x4d66db.classList.contains("is-libov-open")) {
          return;
        }
        if (_0x4b567b && _0x4b567b.target && _0x4b567b.target.closest && _0x4b567b.target.closest(".pw-watching-remove")) {
          _0x4b567b.preventDefault();
          _0x4b567b.stopPropagation();
          var _0x2aff1c = _0x4b567b.target.closest(".pw-watching-remove");
          var _0x3850e6 = _0x2aff1c && _0x2aff1c.getAttribute("data-track-id");
          try {
            if (_0x3850e6 && window.PolarisTracking && window.PolarisTracking.remove) {
              window.PolarisTracking.remove(_0x3850e6);
            }
          } catch (_0x3621d1) {}
          var _0x25c61b = false;
          try {
            if (window.PolarisTracking && window.PolarisTracking.refresh) {
              window.PolarisTracking.refresh();
              _0x25c61b = true;
            }
          } catch (_0x64fae7) {}
          if (!_0x25c61b) {
            try {
              if (typeof _0x1fff16 === "function") {
                _0x1fff16();
              }
            } catch (_0x5dbd02) {}
          }
          return;
        }
        _0x53ebbf(_0x4d66db, _0x486e87);
        if (_0x4b567b && _0x4b567b.target && _0x4b567b.target.closest && _0x4b567b.target.closest(".lib-badge")) {
          _0x4b567b.preventDefault();
          _0x4b567b.stopPropagation();
          _0xd67782(_0x486e87, _0x4d66db);
          return;
        }
        if (_0x4b567b && _0x4b567b.target && _0x4b567b.target.closest && _0x4b567b.target.closest(".pw-home-card-play")) {
          _0x4b567b.preventDefault();
          _0x4b567b.stopPropagation();
          _0x39e914(_0x486e87);
          return;
        }
        var _0x27f658 = _0xc2842(_0x486e87, "tv");
        var _0x389941 = _0x27f658.tmdbId;
        var _0x3de240 = _0x27f658.mediaType;
        var _0x593cc7 = {
          id: _0x389941 || null,
          tmdbId: _0x389941 || null,
          title: _0x2bf081(_0x486e87),
          poster: _0x52231d(_0x486e87),
          backdrop: _0x32f0ca(_0x486e87),
          mediaType: _0x3de240
        };
        if (typeof window.pwShowDetail === "function") {
          try {
            if (typeof window.pwCloseContinueAllSheet === "function") {
              window.pwCloseContinueAllSheet();
            }
          } catch (_0x541a10) {}
          if (typeof window.pwCloseDetail === "function") {
            window.pwCloseDetail();
          }
          setTimeout(function () {
            window.pwShowDetail(_0x593cc7);
            if (_0x389941 && typeof window.fetchMovieDetails === "function") {
              var _0x55018b = typeof window.getDetailRequestId === "function" ? window.getDetailRequestId() : -1;
              window.fetchMovieDetails(_0x389941, _0x3de240).then(function (_0x4a42c7) {
                if (!_0x4a42c7) {
                  return;
                }
                var _0x5c9b00 = typeof window.getDetailRequestId === "function" ? window.getDetailRequestId() : -2;
                if (_0x55018b === _0x5c9b00) {
                  window.pwShowDetail(_0x4a42c7);
                }
              }).catch(function (_0x1bf1e0) {
                console.warn("[AppleTvHome] watching detail enrich failed:", _0x1bf1e0);
              });
            }
          }, 260);
        }
      });
    });
    var _0x247409 = _0x4e495b(".pw-watching-card", _0x408947);
    if (_0x247409) {
      _0x53ebbf(_0x247409, _0x2d3e67[Number(_0x247409.dataset.index) || 0]);
    }
  }
  function _0x412e1c() {
    var _0xa34d4d = _0x459c92("pwWatchingList");
    if (!_0xa34d4d) {
      return;
    }
    _0x3e8b11(".pw-watching-date-row", _0xa34d4d).forEach(_0x5ccefa);
    try {
      var _0x3d046c = window.PolarisTracking;
      if (_0x3d046c && typeof _0x3d046c.unmountBrushesIn === "function") {
        _0x3d046c.unmountBrushesIn(_0xa34d4d);
      }
    } catch (_0x2db0e0) {}
    try {
      _0x213338();
    } catch (_0x4a095e) {}
    var _0x43c6ea = _0x4910f0();
    var _0x8ebcef = Array.isArray(_0x43c6ea.items) ? _0x43c6ea.items : [];
    if (!_0x8ebcef.length) {
      _0xa34d4d.classList.remove("is-grouped");
      var _0x56215b = "<div class=\"pw-cloud-empty\"><div class=\"pw-continue-empty-text\">暂无追剧项目</div><div class=\"pw-continue-empty-hint\">添加追剧后会在这里显示</div></div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xa34d4d, _0x56215b, "set", "F_POSTER_HOME")) {
        _0xa34d4d.innerHTML = _0x56215b;
      }
      _0x4a62e6("");
      _0x1aef80();
      return;
    }
    var _0x397f20 = [];
    var _0x4ed641 = Array.isArray(_0x43c6ea.groups) && _0x43c6ea.groups.length ? _0x43c6ea.groups : [{
      key: "unscheduled",
      weekday: "待上映",
      dateText: "--",
      relative: "",
      items: _0x8ebcef
    }];
    var _0x36472a = _0x4ed641.map(function (_0x7fc9dd) {
      if (_0x397f20.length >= 18) {
        return "";
      }
      var _0x5b3507 = (Array.isArray(_0x7fc9dd.items) ? _0x7fc9dd.items : []).slice(0, 18 - _0x397f20.length);
      if (!_0x5b3507.length) {
        return "";
      }
      var _0x4337fc = _0x5b3507.map(function (_0x4bb0f2) {
        var _0x3a0197 = _0x397f20.length;
        _0x397f20.push(_0x4bb0f2);
        return _0x57d361(_0x4bb0f2, _0x3a0197);
      }).join("");
      return "<section class=\"pw-watching-date-group\" data-track-date=\"" + _0x166928(_0x7fc9dd.dateKey || _0x7fc9dd.key || "") + "\"><header class=\"pw-watching-date-head\"><b>" + _0x166928(_0x7fc9dd.weekday || "待上映") + "</b>" + (_0x7fc9dd.relative ? "<small>" + _0x166928(_0x7fc9dd.relative) + "</small>" : "") + "<span>" + _0x166928(_0x7fc9dd.dateText || "--") + "</span><i>" + _0x5b3507.length + " 部</i></header><div class=\"pw-watching-list pw-watching-date-row\">" + _0x4337fc + "</div></section>";
    }).join("");
    _0xa34d4d.classList.add("is-grouped");
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xa34d4d, _0x36472a, "set", "F_POSTER_HOME")) {
      _0xa34d4d.innerHTML = _0x36472a;
    }
    _0x52fdc0(_0xa34d4d, _0x397f20, _0x412e1c);
    try {
      _0x5c49be(_0xa34d4d);
    } catch (_0xa5275a) {}
    _0x1aef80();
  }
  function _0x29e5da(_0x231b65, _0x1fb52c) {
    if (!_0x231b65 || !_0x1fb52c) {
      return "";
    }
    return "S" + String(_0x231b65).padStart(2, "0") + "E" + String(_0x1fb52c).padStart(2, "0");
  }
  var _0x59221a = null;
  var _0x4e2ecc = 0;
  var _0x557b09 = "cinema_tracking_libmatch.json";
  function _0x5a004d(_0x4cf6a0, _0x4d03eb) {
    if (!_0x4cf6a0) {
      return;
    }
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4cf6a0, _0x4d03eb, "set", "F_POSTER_HOME")) {
      _0x4cf6a0.innerHTML = _0x4d03eb;
    }
  }
  function _0x289d6d() {
    return "<button type=\"button\" class=\"pw-wt-libov-close\" title=\"收起\" aria-label=\"收起\">" + _0x593c01 + "</button>";
  }
  function _0x3f4e6f(_0x28fcff, _0x392539) {
    var _0x1374c6 = String(_0x28fcff && _0x28fcff.url || "").replace(/\/+$/, "").trim();
    var _0x2882b5 = "";
    try {
      if (typeof CinemaOSLogin !== "undefined" && CinemaOSLogin && typeof CinemaOSLogin.getServerCustomIcon === "function") {
        _0x2882b5 = CinemaOSLogin.getServerCustomIcon(_0x1374c6) || "";
      }
    } catch (_0x4364ff) {
      _0x2882b5 = "";
    }
    var _0x49e10a = typeof window.svgForServerType === "function" ? window.svgForServerType(_0x28fcff && _0x28fcff.type || "emby") : "";
    var _0x3a68ef = _0x2882b5 ? "<span class=\"pw-wt-srv-avatar has-image\" style=\"background-image:url('" + _0x2882b5.replace(/'/g, "\\'") + "')\">" + _0x49e10a + "</span>" : "<span class=\"pw-wt-srv-avatar\">" + _0x49e10a + "</span>";
    var _0x5d1dd5 = "";
    try {
      var _0x109ee3 = window.LibNavServerLastSeen && window.LibNavServerLastSeen.get ? window.LibNavServerLastSeen.get(_0x1374c6) : null;
      if (_0x109ee3 && window.LibNavServerLastSeen.formatRelative) {
        _0x5d1dd5 = "<span class=\"pw-wt-srv-ago\">" + _0x166928(window.LibNavServerLastSeen.formatRelative(_0x109ee3)) + "</span>";
      }
    } catch (_0x50260e) {
      _0x5d1dd5 = "";
    }
    return "<div class=\"pw-wt-srv-card\" data-srv-url=\"" + _0x1374c6.replace(/"/g, "&quot;") + "\">" + _0x5d1dd5 + _0x3a68ef + "<div class=\"pw-wt-srv-name\">" + _0x166928(_0x28fcff && _0x28fcff.name || "服务器") + "" + _0x166928(_0x392539 || "") + "";
  }
  function _0x396145(_0x518132) {
    var _0x451f64 = _0x518132.querySelector(".pw-wt-libov");
    if (_0x451f64) {
      return _0x451f64;
    }
    _0x451f64 = document.createElement("div");
    _0x451f64.className = "pw-wt-libov";
    _0x451f64.addEventListener("click", function (_0x50b5ca) {
      _0x50b5ca.preventDefault();
      _0x50b5ca.stopPropagation();
      if (_0x50b5ca.target && _0x50b5ca.target.closest && _0x50b5ca.target.closest(".pw-wt-libov-close")) {
        _0x213338();
      }
    });
    _0x518132.appendChild(_0x451f64);
    return _0x451f64;
  }
  function _0x213338() {
    _0x3e8b11(".pw-watching-card.is-libov-open").forEach(function (_0x3d36aa) {
      _0x3d36aa.classList.remove("is-libov-open");
    });
    _0x59221a = null;
    _0x4e2ecc++;
    try {
      if (window.PolarisMediaRequestCoordinator) {
        window.PolarisMediaRequestCoordinator.cancelScope("tracking-library-match");
      }
    } catch (_0x4114b1) {}
  }
  function _0xd67782(_0x391e56, _0x2f4488) {
    if (!_0x391e56 || !_0x2f4488) {
      return;
    }
    var _0x2e66db = _0xc2842(_0x391e56, "tv");
    if (!_0x2e66db.tmdbId) {
      return;
    }
    var _0x23715b = _0x2f4488.classList.contains("is-libov-open");
    _0x213338();
    if (_0x23715b) {
      return;
    }
    _0x59221a = _0x2e66db.tmdbId;
    var _0x2f40f8 = _0x396145(_0x2f4488);
    _0x5d02f9(_0x2f40f8, _0x391e56);
    _0x2f40f8.offsetHeight;
    _0x2f4488.classList.add("is-libov-open");
  }
  function _0x5d02f9(_0x4a7447, _0x42defc) {
    if (!_0x4a7447 || !_0x42defc) {
      return;
    }
    var _0x420b85 = _0xc2842(_0x42defc, "tv");
    var _0x111c7b = _0x420b85.tmdbId;
    var _0x5f09c1 = _0x2bf081(_0x42defc);
    var _0x2adf89 = window.PolarisTracking;
    var _0x345f19 = _0x2adf89 && _0x2adf89._Compare;
    var _0x29b16a = _0x2adf89 && _0x2adf89._Servers;
    var _0x3c88f8 = ++_0x4e2ecc;
    function _0x234627() {
      return _0x3c88f8 === _0x4e2ecc && _0x59221a === _0x111c7b && _0x4a7447.isConnected;
    }
    if (!_0x111c7b || !_0x345f19 || !_0x29b16a || typeof _0x29b16a.getAll !== "function") {
      _0x5a004d(_0x4a7447, "<div class=\"pw-wt-libov-head\"><div class=\"pw-wt-libov-logo\"><span class=\"pw-wt-libov-title\">" + _0x166928(_0x5f09c1) + "</span></div></div><div class=\"pw-wt-libov-grid\"><div class=\"pw-wt-libov-empty\">追剧数据未就绪</div></div>" + _0x289d6d());
      return;
    }
    var _0x2fb878 = [];
    try {
      _0x2fb878 = _0x29b16a.getAll() || [];
    } catch (_0x52ff38) {
      _0x2fb878 = [];
    }
    try {
      if (window.LibNavServerLastSeen && window.LibNavServerLastSeen.syncFromResumeItems) {
        window.LibNavServerLastSeen.syncFromResumeItems();
      }
    } catch (_0x32e8c6) {}
    var _0x3e7962 = "<div class=\"pw-wt-libov-head\"><div class=\"pw-wt-libov-logo\"><span class=\"pw-wt-libov-title\">" + _0x166928(_0x5f09c1) + "</span></div><div class=\"pw-wt-libov-ep\">最新 --</div><div class=\"pw-wt-srv-count\"></div>";
    var _0x56b3ca = _0x2fb878.length ? _0x2fb878.map(function (_0x5212b6) {
      return _0x3f4e6f(_0x5212b6, "查询中…");
    }).join("") : "<div class=\"pw-wt-libov-empty\">未连接任何媒体库</div>";
    _0x5a004d(_0x4a7447, _0x3e7962 + "<div class=\"pw-wt-libov-grid\">" + _0x56b3ca + "" + _0x289d6d());
    _0x8adfe4(_0x111c7b, "tv").then(function (_0x581d8f) {
      if (!_0x234627() || !_0x581d8f) {
        return;
      }
      var _0xd402e1 = _0x4a7447.querySelector(".pw-wt-libov-logo");
      if (!_0xd402e1 || _0xd402e1.querySelector("img")) {
        return;
      }
      var _0x4131f9 = _0xd402e1.querySelector(".pw-wt-libov-title");
      var _0x1cc53c = document.createElement("img");
      _0x1cc53c.alt = "";
      _0x1cc53c.onerror = function () {
        try {
          _0x1cc53c.remove();
        } catch (_0x5e588f) {}
        if (_0x4131f9) {
          _0x4131f9.style.display = "";
        }
      };
      _0x1cc53c.src = _0x581d8f;
      _0xd402e1.appendChild(_0x1cc53c);
      if (_0x4131f9) {
        _0x4131f9.style.display = "none";
      }
    }).catch(function () {});
    var _0x492d2c = Promise.resolve().then(function () {
      return _0x345f19.getTmdbLatest(_0x111c7b, {
        force: true
      });
    });
    _0x492d2c.then(function (_0x26003d) {
      if (!_0x234627()) {
        return;
      }
      var _0x29631a = _0x26003d && _0x26003d.last ? _0x29e5da(_0x26003d.last.season, _0x26003d.last.episode) : "";
      var _0x8ce855 = _0x4a7447.querySelector(".pw-wt-libov-ep");
      if (_0x8ce855) {
        _0x8ce855.textContent = "最新 " + (_0x29631a || "--");
      }
    }).catch(function () {});
    if (!_0x2fb878.length) {
      return;
    }
    function _0x202858(_0xa06c20, _0x42cf99) {
      if (!_0x234627()) {
        return;
      }
      var _0x4555b3 = _0xa06c20 && _0xa06c20.last ? _0x29e5da(_0xa06c20.last.season, _0xa06c20.last.episode) : "";
      var _0x1383d3 = {};
      (_0x42cf99 || []).forEach(function (_0x1123f6) {
        if (_0x1123f6 && _0x1123f6.url) {
          _0x1383d3[_0x1123f6.url] = _0x1123f6;
        }
      });
      _0x3e8b11(".pw-wt-srv-card", _0x4a7447).forEach(function (_0x3bb0f6) {
        var _0x435c28 = _0x3bb0f6.getAttribute("data-srv-url") || "";
        var _0x536d1c = _0x1383d3[_0x435c28];
        var _0x58b7b6 = _0x3bb0f6.querySelector(".pw-wt-srv-count");
        if (!_0x58b7b6) {
          return;
        }
        _0x58b7b6.textContent = "最新 " + (_0x4555b3 || "--") + " · " + (_0x536d1c && _0x536d1c.cEp ? "库内 " + _0x536d1c.cEp : "未入库");
      });
    }
    function _0x4917fb() {
      try {
        Promise.all([_0x492d2c, _0x29b16a.queryAll({
          tmdbId: _0x111c7b,
          title: _0x5f09c1
        }, {
          force: true
        })]).then(function (_0x404b01) {
          if (!_0x234627()) {
            return;
          }
          var _0x2270c5 = _0x404b01[0];
          var _0x113669 = _0x404b01[1] || [];
          var _0x5e6ba4 = _0x113669.map(function (_0x2f8442) {
            var _0x11ebd2 = _0x2f8442 && _0x2f8442.server || {};
            return {
              name: _0x11ebd2.name || "服务器",
              url: String(_0x11ebd2.url || "").replace(/\/+$/, "").trim(),
              type: _0x11ebd2.type || "emby",
              cEp: _0x2f8442 && _0x2f8442.c ? _0x29e5da(_0x2f8442.c.season, _0x2f8442.c.episode) : ""
            };
          });
          _0x202858(_0x2270c5, _0x5e6ba4);
          try {
            if (window.CinemaCache && typeof window.CinemaCache.write === "function") {
              window.CinemaCache.write(_0x557b09, {
                serversCount: _0x2fb878.length,
                pills: _0x5e6ba4
              }, String(_0x111c7b));
            }
          } catch (_0xca8cb1) {}
        }).catch(function () {});
      } catch (_0x15344e) {}
    }
    if (window.CinemaCache && typeof window.CinemaCache.read === "function") {
      try {
        window.CinemaCache.read(_0x557b09, String(_0x111c7b)).then(function (_0x58bfb2) {
          if (!_0x234627()) {
            return;
          }
          var _0x58d85a = _0x58bfb2 && _0x58bfb2.pills || [];
          var _0x43ddd3 = _0x58d85a.length > 0 && _0x58d85a[0] && typeof _0x58d85a[0].url === "string" && _0x58d85a[0].url;
          if (!_0x43ddd3) {
            return;
          }
          _0x492d2c.then(function (_0x1bf560) {
            if (_0x234627()) {
              _0x202858(_0x1bf560, _0x58d85a);
            }
          }).catch(function () {});
        }).catch(function () {});
      } catch (_0x72aca9) {}
    }
    _0x4917fb();
  }
  function _0x27c92f(_0x38b295, _0x4dea7e) {
    var _0x25886d = document.createElement("button");
    _0x25886d.type = "button";
    _0x25886d.className = "pw-track-arrow " + _0x38b295;
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x25886d, _0x4dea7e, "set", "F_POSTER_HOME")) {
      _0x25886d.innerHTML = _0x4dea7e;
    }
    return _0x25886d;
  }
  function _0x48fdbc(_0x5a477f) {
    if (!_0x5a477f || _0x5a477f.dataset.pwHomeArrows === "1") {
      return;
    }
    var _0x5355d6 = _0x5a477f.parentElement && _0x5a477f.parentElement.classList.contains("pw-track-viewport") ? _0x5a477f.parentElement : null;
    if (!_0x5355d6) {
      _0x5355d6 = document.createElement("div");
      _0x5355d6.className = "pw-track-viewport";
      _0x5a477f.parentNode.insertBefore(_0x5355d6, _0x5a477f);
      _0x5355d6.appendChild(_0x5a477f);
    }
    if (_0x5a477f.classList.contains("pw-continue-list") || _0x5a477f.classList.contains("pw-poster-grid")) {
      _0x5355d6.classList.add("pw-track-viewport--tall");
    } else if (_0x5a477f.classList.contains("pw-watching-list") || _0x5a477f.classList.contains("pw-cloud-list")) {
      _0x5355d6.classList.add("pw-track-viewport--short");
    }
    if (window.PolarisHorizontalScroll) {
      var _0x2d3604 = _0x5a477f.classList.contains("pw-disc-row");
      window.PolarisHorizontalScroll.enhance(_0x5a477f, {
        host: _0x5355d6,
        rail: _0x2d3604,
        railLayout: "flow"
      });
    }
    var _0xf90bb8 = _0x27c92f("pw-track-arrow-left is-disabled", _0x52f71c);
    var _0x275474 = _0x27c92f("pw-track-arrow-right", _0x2cd059);
    _0x5355d6.appendChild(_0xf90bb8);
    _0x5355d6.appendChild(_0x275474);
    _0x5a477f.dataset.pwHomeArrows = "1";
    function _0x52c4a5() {
      if (!_0x5a477f.clientWidth) {
        return;
      }
      var _0x177434 = _0x5a477f.scrollWidth - _0x5a477f.clientWidth;
      _0xf90bb8.classList.toggle("is-disabled", _0x5a477f.scrollLeft <= 1 || _0x177434 <= 1);
      _0x275474.classList.toggle("is-disabled", _0x5a477f.scrollLeft >= _0x177434 - 1 || _0x177434 <= 1);
    }
    _0xf90bb8.addEventListener("click", function (_0x3f31af) {
      _0x3f31af.stopPropagation();
      _0x5a477f.scrollBy({
        left: -Math.max(260, _0x5a477f.clientWidth * 0.82),
        behavior: "smooth"
      });
      setTimeout(_0x52c4a5, 360);
    });
    _0x275474.addEventListener("click", function (_0x5f1669) {
      _0x5f1669.stopPropagation();
      _0x5a477f.scrollBy({
        left: Math.max(260, _0x5a477f.clientWidth * 0.82),
        behavior: "smooth"
      });
      setTimeout(_0x52c4a5, 360);
    });
    _0x5a477f.addEventListener("scroll", _0x52c4a5, {
      passive: true
    });
    window.addEventListener("resize", _0x52c4a5);
    var _0x55ce92 = null;
    if (typeof ResizeObserver === "function") {
      try {
        _0x55ce92 = new ResizeObserver(function () {
          _0x52c4a5();
        });
        _0x55ce92.observe(_0x5a477f);
      } catch (_0x3592b4) {
        _0x55ce92 = null;
      }
    }
    _0x5a477f._pwHomeArrowCleanup = function () {
      _0x5a477f.removeEventListener("scroll", _0x52c4a5);
      window.removeEventListener("resize", _0x52c4a5);
      if (_0x55ce92) {
        try {
          _0x55ce92.disconnect();
        } catch (_0x18ab22) {}
      }
      delete _0x5a477f.dataset.pwHomeArrows;
      try {
        delete _0x5a477f._pwHomeArrowCleanup;
      } catch (_0x4b6320) {
        _0x5a477f._pwHomeArrowCleanup = null;
      }
    };
    requestAnimationFrame(_0x52c4a5);
  }
  function _0x5ccefa(_0x33e009) {
    if (_0x33e009 && typeof _0x33e009._pwHomeArrowCleanup === "function") {
      _0x33e009._pwHomeArrowCleanup();
    }
  }
  function _0xafb836(_0x145b65) {
    if (!_0x145b65 || _0x145b65.id !== "pwWatchingList" || !_0x145b65.classList.contains("is-grouped")) {
      return;
    }
    _0x5ccefa(_0x145b65);
    var _0x4c0310 = _0x145b65.parentElement;
    if (!_0x4c0310 || !_0x4c0310.classList.contains("pw-track-viewport")) {
      return;
    }
    _0x3e8b11(".pw-track-arrow", _0x4c0310).forEach(function (_0x5cf6d5) {
      if (_0x5cf6d5.parentNode === _0x4c0310) {
        _0x5cf6d5.remove();
      }
    });
    if (_0x4c0310.parentNode) {
      _0x4c0310.parentNode.insertBefore(_0x145b65, _0x4c0310);
      _0x4c0310.remove();
    }
  }
  function _0x1aef80() {
    _0x3e8b11(_0x3cbd18 + " .pw-continue-list, " + _0x3cbd18 + " .pw-watching-list, " + _0x3cbd18 + " .pw-poster-grid, " + _0x3cbd18 + " .pw-home-extra-row").forEach(function (_0x38be15) {
      if (_0x38be15.id === "pwWatchingList" && _0x38be15.classList.contains("is-grouped")) {
        _0xafb836(_0x38be15);
        return;
      }
      _0x48fdbc(_0x38be15);
    });
  }
  try {
    window.pwHomeInjectTrackArrows = _0x1aef80;
  } catch (_0x23b176) {}
  async function _0x4b7876() {
    try {
      if (window._playerConfigReady && typeof window._playerConfigReady.then === "function") {
        await window._playerConfigReady;
      }
    } catch (_0x7109f2) {}
  }
  function _0x1fcd55() {
    try {
      if (typeof window.getTmdbApiKey === "function") {
        var _0x1560d0 = window.getTmdbApiKey() || "";
        if (_0x1560d0) {
          return _0x1560d0;
        }
      }
      if (window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key) {
        return window.PLAYER_CONFIG.tmdb_api_key;
      }
    } catch (_0x3a8232) {}
    return "";
  }
  var _0x2c4412 = new Map();
  var _0x40f0d1 = "polaris_home_logo_cache_v1";
  var _0x50828f = 2592000000;
  var _0xc59c15 = 432000000;
  function _0x4267f8(_0x4a112e) {
    if (_0x2c4412.has(_0x4a112e)) {
      return _0x2c4412.get(_0x4a112e);
    }
    try {
      var _0x1d29b9 = localStorage.getItem(_0x40f0d1);
      if (!_0x1d29b9) {
        return undefined;
      }
      var _0x13215d = JSON.parse(_0x1d29b9) || {};
      var _0x349e49 = _0x13215d[_0x4a112e];
      if (!_0x349e49 || typeof _0x349e49.p !== "string") {
        return undefined;
      }
      if (Date.now() - (_0x349e49.ts || 0) > (_0x349e49.p ? _0x50828f : _0xc59c15)) {
        return undefined;
      }
      _0x2c4412.set(_0x4a112e, _0x349e49.p);
      return _0x349e49.p;
    } catch (_0x34b426) {
      return undefined;
    }
  }
  function _0x277a95(_0xbb28e5, _0x33128b) {
    _0x2c4412.set(_0xbb28e5, _0x33128b);
    try {
      var _0x4afc7c = localStorage.getItem(_0x40f0d1);
      var _0x477f15 = _0x4afc7c ? JSON.parse(_0x4afc7c) || {} : {};
      _0x477f15[_0xbb28e5] = {
        p: _0x33128b,
        ts: Date.now()
      };
      var _0x3a05e8 = Object.keys(_0x477f15);
      if (_0x3a05e8.length > 500) {
        _0x3a05e8.sort(function (_0x10d5ad, _0x3aa247) {
          return (_0x477f15[_0x10d5ad].ts || 0) - (_0x477f15[_0x3aa247].ts || 0);
        });
        for (var _0x795f6c = 0; _0x795f6c < _0x3a05e8.length - 500; _0x795f6c++) {
          delete _0x477f15[_0x3a05e8[_0x795f6c]];
        }
      }
      localStorage.setItem(_0x40f0d1, JSON.stringify(_0x477f15));
    } catch (_0x118f68) {}
  }
  function _0x1d4158(_0x3afcc5) {
    if (!_0x3afcc5) {
      return "";
    }
    var _0x270304 = window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.img || "https://image.tmdb.org/t/p";
    return _0x270304 + "/w500" + _0x3afcc5;
  }
  var _0x219588 = 0;
  var _0x2d9c87 = [];
  function _0x1c509f() {
    return new Promise(function (_0x417292) {
      if (_0x219588 < 4) {
        _0x219588++;
        _0x417292();
      } else {
        _0x2d9c87.push(_0x417292);
      }
    });
  }
  function _0x335328() {
    var _0x2fcc38 = _0x2d9c87.shift();
    if (_0x2fcc38) {
      _0x2fcc38();
    } else {
      _0x219588 = Math.max(0, _0x219588 - 1);
    }
  }
  function _0x5a5341(_0x5cf237) {
    if (!_0x5cf237 || !_0x5cf237.length) {
      return null;
    }
    return _0x5cf237.find(function (_0x4c000b) {
      return _0x4c000b && _0x4c000b.iso_639_1 === "zh";
    }) || _0x5cf237.find(function (_0xd35ce4) {
      return _0xd35ce4 && _0xd35ce4.iso_639_1 === "en";
    }) || _0x5cf237.find(function (_0x507506) {
      return _0x507506 && (_0x507506.iso_639_1 === null || _0x507506.iso_639_1 === "" || _0x507506.iso_639_1 === "null");
    }) || _0x5cf237[0];
  }
  async function _0x573a3e(_0x2a80af, _0x3b325b, _0x15681a) {
    await _0x4b7876();
    var _0xe03071 = _0x1fcd55();
    var _0xb81833 = [];
    if (_0x15681a) {
      _0xb81833.push("include_image_language=zh,en,null");
    }
    if (_0xe03071) {
      _0xb81833.push("api_key=" + encodeURIComponent(_0xe03071));
    }
    var _0x5ef41f = "/" + _0x3b325b + "/" + encodeURIComponent(_0x2a80af) + "/images" + (_0xb81833.length ? "?" + _0xb81833.join("&") : "");
    var _0x5b935d = window.TMDB_CONFIG || {};
    var _0x63dac5 = _0x5b935d.proxy && _0x5b935d.proxy.api || "https://tmdb.myvideoplayer.icu/api/3";
    var _0x1f194a = null;
    if (typeof window.tmdbSmartFetch === "function") {
      _0x1f194a = await window.tmdbSmartFetch(_0x63dac5 + _0x5ef41f);
    } else if (typeof window.tmdbFetch === "function") {
      _0x1f194a = await window.tmdbFetch(_0x5ef41f);
    } else if (typeof window.tmdbSmartFetchWithTimeout === "function") {
      _0x1f194a = await window.tmdbSmartFetchWithTimeout(_0x63dac5 + _0x5ef41f, {}, 20000);
    }
    if (!_0x1f194a || !_0x1f194a.ok) {
      return null;
    }
    return await _0x1f194a.json();
  }
  async function _0x8adfe4(_0x179687, _0x1090d9) {
    if (!_0x179687) {
      return "";
    }
    _0x1090d9 = _0x1090d9 === "tv" ? "tv" : "movie";
    var _0x106225 = _0x1090d9 + ":" + String(_0x179687);
    var _0x1e0832 = _0x4267f8(_0x106225);
    if (_0x1e0832 !== undefined) {
      return _0x1d4158(_0x1e0832);
    }
    await _0x1c509f();
    try {
      var _0x580ffc = await _0x573a3e(_0x179687, _0x1090d9, true);
      if (!_0x580ffc) {
        return null;
      }
      var _0x59f016 = _0x5a5341(_0x580ffc.logos);
      if (!_0x59f016 || !_0x59f016.file_path) {
        var _0x52359c = await _0x573a3e(_0x179687, _0x1090d9, false);
        if (!_0x52359c) {
          return null;
        }
        _0x59f016 = _0x5a5341(_0x52359c.logos);
      }
      var _0xf786dc = _0x59f016 && _0x59f016.file_path ? _0x59f016.file_path : "";
      _0x277a95(_0x106225, _0xf786dc);
      return _0x1d4158(_0xf786dc);
    } catch (_0x91176c) {
      return null;
    } finally {
      _0x335328();
    }
  }
  try {
    window.pwHomeFetchTmdbLogo = _0x8adfe4;
  } catch (_0xfaa43d) {}
  function _0x5c49be(_0x3ddc65) {
    var _0x39ffcc = ".pw-continue-card[data-tmdb-id], .pw-poster-card[data-tmdb-id], .pw-watching-card[data-tmdb-id], .pw-detail-rec-card[data-tmdb-id], .pw-track-event-card[data-tmdb-id]";
    var _0x37a546;
    if (_0x3ddc65 && _0x3ddc65 !== document) {
      _0x37a546 = _0x3e8b11(_0x39ffcc, _0x3ddc65);
      if (_0x3ddc65.matches && _0x3ddc65.matches(_0x39ffcc)) {
        _0x37a546.unshift(_0x3ddc65);
      }
    } else {
      _0x37a546 = _0x3e8b11(_0x3cbd18 + " .pw-continue-card[data-tmdb-id], " + _0x3cbd18 + " .pw-poster-card[data-tmdb-id], " + _0x3cbd18 + " .pw-watching-card[data-tmdb-id]");
    }
    _0x37a546.forEach(function (_0x32d1e7) {
      if (_0x32d1e7.dataset.pwLogoEnhanced === "pending" || _0x32d1e7.dataset.pwLogoEnhanced === "done") {
        return;
      }
      var _0xed8b2a = _0xc2842({
        tmdbId: _0x32d1e7.dataset.tmdbId || "",
        mediaType: _0x32d1e7.dataset.mediaType || "",
        contentId: _0x32d1e7.dataset.contentId || ""
      }, _0x32d1e7.dataset.mediaType || "movie");
      var _0x595cd2 = _0xed8b2a.tmdbId;
      if (!_0x595cd2) {
        return;
      }
      var _0x35ff0d = _0xed8b2a.mediaType || "movie";
      var _0x36781b = _0x32d1e7.querySelector(".pw-continue-name, .pw-poster-name, .pw-watching-name, .pw-detail-rec-title, .pw-track-event-name");
      if (!_0x36781b) {
        return;
      }
      _0x32d1e7.dataset.pwLogoEnhanced = "pending";
      if (!_0x36781b.dataset.pwOriginalText) {
        var _0x37e9cf = _0x36781b.querySelector(".pw-home-title-text");
        _0x36781b.dataset.pwOriginalText = _0x37e9cf ? _0x37e9cf.textContent : _0x36781b.textContent || "";
      }
      if (!_0x36781b.querySelector(".pw-home-title-text")) {
        var _0x3ee6ac = "<span class=\"pw-home-title-text\">" + _0x166928(_0x36781b.dataset.pwOriginalText || "") + "</span><span class=\"pw-home-title-skeleton\" aria-hidden=\"true\"></span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x36781b, _0x3ee6ac, "set", "F_POSTER_HOME")) {
          _0x36781b.innerHTML = _0x3ee6ac;
        }
      } else if (!_0x36781b.querySelector(".pw-home-title-skeleton")) {
        var _0x49dea4 = "<span class=\"pw-home-title-skeleton\" aria-hidden=\"true\"></span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x36781b, _0x49dea4, "append", "F_POSTER_HOME")) {
          _0x36781b.insertAdjacentHTML("beforeend", _0x49dea4);
        }
      }
      _0x36781b.classList.add("pw-card-logo-loading");
      _0x8adfe4(_0x595cd2, _0x35ff0d).then(function (_0x1951dc) {
        if (!_0x32d1e7.isConnected) {
          return;
        }
        _0x36781b.classList.remove("pw-card-logo-loading");
        if (_0x1951dc === null || _0x1951dc === undefined) {
          _0x32d1e7.dataset.pwLogoEnhanced = "";
          _0x36781b.classList.remove("pw-card-has-logo");
          _0x19493c(_0x32d1e7);
          return;
        }
        if (!_0x1951dc) {
          if (_0x36781b.querySelector(".pw-card-tmdb-logo")) {
            _0x32d1e7.dataset.pwLogoEnhanced = "done";
            return;
          }
          _0x32d1e7.dataset.pwLogoEnhanced = "empty";
          _0x36781b.classList.remove("pw-card-has-logo");
          return;
        }
        if (_0x36781b.querySelector(".pw-card-tmdb-logo")) {
          _0x32d1e7.dataset.pwLogoEnhanced = "done";
          return;
        }
        var _0x55d4b7 = document.createElement("img");
        _0x55d4b7.className = "pw-card-tmdb-logo";
        _0x55d4b7.src = _0x1951dc;
        _0x55d4b7.alt = "";
        _0x55d4b7.loading = "lazy";
        _0x55d4b7.onerror = function () {
          try {
            _0x55d4b7.remove();
          } catch (_0x37a178) {}
          _0x32d1e7.dataset.pwLogoEnhanced = "";
          _0x36781b.classList.remove("pw-card-has-logo");
          _0x36781b.classList.remove("pw-card-logo-loading");
          if (_0x36781b.dataset.pwOriginalText) {
            _0x36781b.textContent = _0x36781b.dataset.pwOriginalText;
          }
          _0x19493c(_0x32d1e7);
        };
        _0x36781b.textContent = "";
        _0x36781b.classList.add("pw-card-has-logo");
        _0x36781b.appendChild(_0x55d4b7);
        _0x32d1e7.dataset.pwLogoEnhanced = "done";
      }).catch(function () {
        if (!_0x32d1e7.isConnected) {
          return;
        }
        _0x32d1e7.dataset.pwLogoEnhanced = "";
        _0x36781b.classList.remove("pw-card-logo-loading");
        _0x36781b.classList.remove("pw-card-has-logo");
        _0x19493c(_0x32d1e7);
      });
    });
  }
  var _0x35c79a = [2000, 8000, 30000];
  function _0x19493c(_0x1f7cdf) {
    try {
      if (!_0x1f7cdf || !_0x1f7cdf.isConnected) {
        return;
      }
      if (_0x1f7cdf.dataset.pwLogoRetryTimer === "1") {
        return;
      }
      var _0x49e37e = parseInt(_0x1f7cdf.dataset.pwLogoRetryN || "0", 10);
      if (_0x49e37e >= _0x35c79a.length) {
        return;
      }
      _0x1f7cdf.dataset.pwLogoRetryN = String(_0x49e37e + 1);
      _0x1f7cdf.dataset.pwLogoRetryTimer = "1";
      setTimeout(function () {
        try {
          _0x1f7cdf.dataset.pwLogoRetryTimer = "";
        } catch (_0xe97984) {}
        if (!_0x1f7cdf.isConnected) {
          return;
        }
        if (_0x1f7cdf.dataset.pwLogoEnhanced === "done" || _0x1f7cdf.dataset.pwLogoEnhanced === "empty") {
          return;
        }
        try {
          _0x5c49be(_0x1f7cdf);
        } catch (_0x59deab) {}
      }, _0x35c79a[_0x49e37e]);
    } catch (_0x2903ad) {}
  }
  try {
    window.pwHomeEnhanceCardsWithTmdbLogo = _0x5c49be;
  } catch (_0xe532da) {}
  function _0x46247c() {
    if (window.__pwHomeWheelBound) {
      return;
    }
    window.__pwHomeWheelBound = true;
    _0x1aef80();
  }
  function _0x228194() {
    ["pwContinueList", "pwPosterGrid", "pwWatchingList", "pwHomeFavoritesRow", "pwHomeHistoryRow"].forEach(function (_0x47a848) {
      var _0x45806c = _0x459c92(_0x47a848);
      if (!_0x45806c || _0x45806c.dataset.pwHomeObserved === "1") {
        return;
      }
      _0x45806c.dataset.pwHomeObserved = "1";
      new MutationObserver(function () {
        requestAnimationFrame(function () {
          _0x1aef80();
          try {
            _0x5c49be(_0x45806c);
          } catch (_0x73601f) {}
        });
      }).observe(_0x45806c, {
        childList: true
      });
    });
  }
  var _0x34282c = 600;
  function _0x3658a1(_0x3ab0f1) {
    var _0xd6f160 = _0x34282c - (Date.now() - _0x3ab0f1);
    if (_0xd6f160 > 0) {
      return new Promise(function (_0x67fb04) {
        setTimeout(_0x67fb04, _0xd6f160);
      });
    } else {
      return Promise.resolve();
    }
  }
  function _0xafc625() {
    var _0x19c57a = _0x459c92("pwWatchingRefresh");
    if (_0x19c57a && !_0x19c57a.dataset.bound) {
      _0x19c57a.dataset.bound = "1";
      _0x19c57a.addEventListener("click", function () {
        if (_0x19c57a.classList.contains("playing")) {
          return;
        }
        _0x19c57a.classList.add("playing");
        var _0x22d476 = Date.now();
        var _0x3cbbdc = null;
        try {
          if (window.PolarisTracking && typeof window.PolarisTracking.refresh === "function") {
            _0x3cbbdc = window.PolarisTracking.refresh({
              force: true
            });
          }
        } catch (_0x10cda1) {}
        Promise.resolve(_0x3cbbdc).catch(function () {}).then(function () {
          return _0x3658a1(_0x22d476);
        }).then(function () {
          _0x19c57a.classList.remove("playing");
          _0x55d1e1("已刷新追剧更新", "🔄");
        });
      });
    }
  }
  async function _0x152f5b() {
    if (!_0x4e495b(_0x3cbd18)) {
      return;
    }
    try {
      if (window.__polarisTmdbImgProxyReady) {
        await window.__polarisTmdbImgProxyReady;
      }
    } catch (_0x57b366) {}
    _0x412e1c();
    if (!window.__pwWatchingScheduleBound) {
      window.__pwWatchingScheduleBound = true;
      var _0x13022e = 0;
      window.addEventListener("polaris-tracking-schedule-updated", function () {
        if (_0x13022e) {
          cancelAnimationFrame(_0x13022e);
        }
        _0x13022e = requestAnimationFrame(function () {
          _0x13022e = 0;
          _0x412e1c();
        });
      });
    }
    _0xafc625();
    _0x46247c();
    _0x1aef80();
    _0x228194();
    try {
      _0x5c49be();
    } catch (_0x2920bf) {}
    if (!window.__pwWatchingConfigRefreshBound && window._playerConfigReady && typeof window._playerConfigReady.then === "function") {
      window.__pwWatchingConfigRefreshBound = true;
      window._playerConfigReady.then(function () {
        setTimeout(function () {
          try {
            _0x412e1c();
          } catch (_0x45c786) {}
          try {
            _0x5c49be();
          } catch (_0x5042b7) {}
        }, 80);
      }).catch(function () {});
    }
    if (!window.__pwWatchingKeyReadyBound) {
      window.__pwWatchingKeyReadyBound = true;
      window.addEventListener("polaris-tmdb-key-ready", function () {
        try {
          _0x5c49be();
        } catch (_0x514786) {}
      });
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x152f5b);
  } else {
    _0x152f5b();
  }
  window.addEventListener("storage", function (_0x190537) {
    if (!_0x190537 || /polaris|cinema_cloud|nas|cloud/i.test(_0x190537.key || "")) {
      _0x412e1c();
    }
  });
})();