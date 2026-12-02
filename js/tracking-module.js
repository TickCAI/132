/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/tracking-module.js
 * 全局导出: getTmdbApiKey, getConnectedServersWithCache, svgForServerType, pwHomeFetchTmdbLogo, _pwCloseTopPanels, fetchMovieDetails, getDetailRequestId, pwIsFavorite, PolarisTracking
 * DOM 锚点: #polarisTrackSchedule, #polarisTrackEmpty, #v10TrackingEntryBtn, #polarisTrackShowStage, #polarisTrackPopover, #polarisTrackSpShow, #polarisTrackSpEp, #polarisTrackSpCount, #polarisTrackSpList, #polarisTrackSpSummary, #polarisTrackPortal, #polarisTrackEmptyAddBtn, #pwWatchingSearchInput, #polarisTrackSpRefreshAll
 * 中文文案: [PolarisTracking] 已加载,跳过, 就绪, 部分, 落后, 未入库, 同步中, 库内, 已追完, 周日, 周一, 周二, 周三
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  if (window.PolarisTracking) {
    console.log("[PolarisTracking] 已加载,跳过");
    return;
  }
  const _0x118caf = {
    list: "polaris_track_list_v1",
    libStatus: "polaris_track_lib_status_v1",
    lastPlayed: "polaris_track_last_played_v1"
  };
  const _0x6d416f = 1800000;
  const _0x368645 = 3600000;
  const _0x583216 = 3;
  const _0x563f16 = {
    fresh: "就绪",
    partial: "部分",
    behind: "落后",
    missing: "未入库",
    syncing: "同步中",
    inLibrary: "库内",
    completed: "已追完"
  };
  const _0x329e20 = new Map();
  const _0x5d0e88 = new Map();
  const _0x247b23 = new Map();
  function _0x5871dc(_0x177eff, _0x415bb7) {
    try {
      return JSON.parse(_0x177eff);
    } catch (_0x3f713b) {
      return _0x415bb7;
    }
  }
  function _0x35aa2b(_0x175c7a, _0x4c16ca) {
    try {
      const _0x274cce = localStorage.getItem(_0x175c7a);
      if (_0x274cce) {
        return _0x5871dc(_0x274cce, _0x4c16ca);
      } else {
        return _0x4c16ca;
      }
    } catch (_0x5e364f) {
      return _0x4c16ca;
    }
  }
  function _0x46c038(_0x92061a, _0x2094e0) {
    try {
      localStorage.setItem(_0x92061a, JSON.stringify(_0x2094e0));
      return true;
    } catch (_0x51be5f) {
      return false;
    }
  }
  function _0x427100(_0x14e1f9) {
    if (_0x14e1f9 == null) {
      return "";
    }
    return String(_0x14e1f9).replace(/[&<>"']/g, _0x211280 => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    })[_0x211280]);
  }
  async function _0x5de513() {
    try {
      if (window._playerConfigReady && typeof window._playerConfigReady.then === "function") {
        await window._playerConfigReady;
      }
    } catch (_0x41d13) {}
  }
  async function _0x517370() {
    await _0x5de513();
    let _0x288c26 = "";
    try {
      if (typeof window.getTmdbApiKey === "function") {
        _0x288c26 = window.getTmdbApiKey() || "";
      }
      if (!_0x288c26 && window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key) {
        _0x288c26 = window.PLAYER_CONFIG.tmdb_api_key;
      }
    } catch (_0x5ee2f4) {}
    return _0x288c26 || "";
  }
  function _0x372151(_0x1635c0, _0x1bed82) {
    if (!_0x1635c0 || !_0x1bed82) {
      return "";
    }
    return "S" + String(_0x1635c0).padStart(2, "0") + "E" + String(_0x1bed82).padStart(2, "0");
  }
  function _0x37d64d(_0x2d7a03, _0x451cd2) {
    if (!_0x2d7a03 && !_0x451cd2) {
      return 0;
    }
    if (!_0x2d7a03) {
      return -1;
    }
    if (!_0x451cd2) {
      return 1;
    }
    if (_0x2d7a03.season !== _0x451cd2.season) {
      if (_0x2d7a03.season < _0x451cd2.season) {
        return -1;
      } else {
        return 1;
      }
    }
    if (_0x2d7a03.episode !== _0x451cd2.episode) {
      if (_0x2d7a03.episode < _0x451cd2.episode) {
        return -1;
      } else {
        return 1;
      }
    }
    return 0;
  }
  const _0x5070ef = 86400000;
  const _0x4a76b5 = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const _0x2a0c98 = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
  function _0x1e9f29(_0x59c796) {
    return String(_0x59c796).padStart(2, "0");
  }
  function _0x49a9ca(_0x365786) {
    if (typeof _0x365786 === "string" && /^\d{4}-\d{2}-\d{2}/.test(_0x365786)) {
      return _0x365786.slice(0, 10);
    }
    const _0x4f8fb5 = _0x365786 instanceof Date ? _0x365786 : new Date(_0x365786 == null ? Date.now() : _0x365786);
    if (Number.isNaN(_0x4f8fb5.getTime())) {
      return "";
    }
    return _0x4f8fb5.getFullYear() + "-" + _0x1e9f29(_0x4f8fb5.getMonth() + 1) + "-" + _0x1e9f29(_0x4f8fb5.getDate());
  }
  function _0x2cea11(_0x368ddd) {
    const _0x1c2b29 = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(_0x368ddd || ""));
    if (_0x1c2b29) {
      return new Date(Number(_0x1c2b29[1]), Number(_0x1c2b29[2]) - 1, Number(_0x1c2b29[3]), 12, 0, 0, 0);
    } else {
      return null;
    }
  }
  function _0xe24fbd(_0x2c2eb6, _0x2518c3) {
    const _0x19eeb4 = _0x2c2eb6 instanceof Date ? new Date(_0x2c2eb6.getTime()) : _0x2cea11(_0x49a9ca(_0x2c2eb6));
    if (!_0x19eeb4) {
      return null;
    }
    _0x19eeb4.setDate(_0x19eeb4.getDate() + Number(_0x2518c3 || 0));
    return _0x19eeb4;
  }
  function _0x37c783(_0x2d9d8f) {
    const _0x2666ac = _0x2d9d8f instanceof Date ? new Date(_0x2d9d8f.getTime()) : _0x2cea11(_0x49a9ca(_0x2d9d8f));
    if (!_0x2666ac) {
      return null;
    }
    _0x2666ac.setDate(_0x2666ac.getDate() - (_0x2666ac.getDay() + 6) % 7);
    return _0x2666ac;
  }
  function _0x323de5(_0x443da9) {
    const _0x203c0a = _0x49a9ca(_0x443da9);
    if (_0x203c0a) {
      return _0x203c0a.slice(0, 7);
    } else {
      return "";
    }
  }
  function _0x3050b7(_0x40bcf2, _0xd22bda) {
    const _0x2c0763 = /^(\d{4})-(\d{2})$/.exec(String(_0x40bcf2 || ""));
    if (!_0x2c0763) {
      return _0x323de5(new Date());
    }
    const _0x5e07e7 = new Date(Number(_0x2c0763[1]), Number(_0x2c0763[2]) - 1 + (Number(_0xd22bda) || 0), 1, 12);
    return _0x5e07e7.getFullYear() + "-" + _0x1e9f29(_0x5e07e7.getMonth() + 1);
  }
  function _0xa7dfb4(_0x3821ed) {
    const _0x4db210 = /^(\d{4})-(\d{2})$/.exec(String(_0x3821ed || ""));
    if (_0x4db210) {
      return _0x49a9ca(new Date(Number(_0x4db210[1]), Number(_0x4db210[2]), 0, 12));
    } else {
      return "";
    }
  }
  function _0x13aeef(_0x2dfd9a, _0x59c585) {
    const _0x63df6c = _0x2cea11(_0x2dfd9a);
    const _0x2fde06 = _0x2cea11(_0x59c585 || _0x49a9ca(new Date()));
    if (!_0x63df6c || !_0x2fde06) {
      return "";
    }
    const _0x158bcb = Math.round((_0x63df6c.getTime() - _0x2fde06.getTime()) / _0x5070ef);
    if (_0x158bcb === 0) {
      return "今天";
    }
    if (_0x158bcb === 1) {
      return "明天";
    }
    if (_0x158bcb === -1) {
      return "昨天";
    }
    if (_0x158bcb > 1) {
      return _0x158bcb + "天后";
    } else {
      return Math.abs(_0x158bcb) + "天前";
    }
  }
  function _0x474a3a(_0x429854, _0x43d591) {
    const _0x1ff029 = _0x2cea11(_0x429854);
    if (!_0x1ff029) {
      return {
        dateKey: "",
        weekday: "待上映",
        dateText: "--",
        relative: "未定档"
      };
    }
    return {
      dateKey: _0x429854,
      weekday: _0x4a76b5[_0x1ff029.getDay()],
      dateText: _0x1e9f29(_0x1ff029.getMonth() + 1) + "/" + _0x1e9f29(_0x1ff029.getDate()),
      relative: _0x13aeef(_0x429854, _0x43d591)
    };
  }
  function _0x5b2ba2(_0xbae143) {
    const _0x2ef2b0 = Array.from(new Set((_0xbae143 || []).map(Number).filter(_0x22b269 => _0x22b269 > 0))).sort((_0x1f4d85, _0x2ce180) => _0x1f4d85 - _0x2ce180);
    if (!_0x2ef2b0.length) {
      return "";
    }
    const _0x11ecb4 = [];
    let _0x3d0050 = _0x2ef2b0[0];
    let _0x20f854 = _0x2ef2b0[0];
    for (let _0x4833f7 = 1; _0x4833f7 <= _0x2ef2b0.length; _0x4833f7++) {
      const _0x25135a = _0x2ef2b0[_0x4833f7];
      if (_0x25135a === _0x20f854 + 1) {
        _0x20f854 = _0x25135a;
        continue;
      }
      _0x11ecb4.push(_0x3d0050 === _0x20f854 ? String(_0x3d0050) : _0x3d0050 + "–" + _0x20f854);
      _0x3d0050 = _0x20f854 = _0x25135a;
    }
    return _0x11ecb4.join("、");
  }
  function _0x3ed6e2(_0x269021) {
    const _0x2849ff = {};
    (_0x269021 || []).forEach(_0xf0f22 => {
      const _0x50077f = Number(_0xf0f22 && _0xf0f22.season) || 0;
      if (!_0x2849ff[_0x50077f]) {
        _0x2849ff[_0x50077f] = [];
      }
      _0x2849ff[_0x50077f].push(Number(_0xf0f22 && _0xf0f22.episode) || 0);
    });
    const _0x3aa5ce = Object.keys(_0x2849ff).map(Number).sort((_0x15adb4, _0x53bcc3) => _0x15adb4 - _0x53bcc3);
    if (!_0x3aa5ce.length) {
      return "";
    }
    if (_0x3aa5ce.length === 1) {
      return _0x5b2ba2(_0x2849ff[_0x3aa5ce[0]]);
    }
    return _0x3aa5ce.map(_0x386c5f => "S" + _0x386c5f + " " + _0x5b2ba2(_0x2849ff[_0x386c5f])).join(" / ");
  }
  function _0x5e7d72(_0x931656, _0x5585c3) {
    _0x5585c3 = _0x5585c3 || {};
    const _0x49b5ad = _0x931656 && _0x931656.monthKey || _0x323de5(_0x5585c3.dateKey || new Date());
    const _0x1c9244 = /^(\d{4})-(\d{2})$/.exec(_0x49b5ad);
    if (!_0x1c9244) {
      return "<div class=pw-track-month-empty>暂无排期</div>";
    }
    const _0xd7f2ce = Number(_0x1c9244[1]);
    const _0x5ce00f = Number(_0x1c9244[2]);
    const _0x5666f3 = new Date(_0xd7f2ce, _0x5ce00f - 1, 1, 12);
    const _0x5e74cd = new Date(_0xd7f2ce, _0x5ce00f, 0, 12).getDate();
    const _0x2a4b7b = (_0x5666f3.getDay() + 6) % 7;
    const _0x1ee714 = Math.ceil((_0x2a4b7b + _0x5e74cd) / 7) * 7;
    const _0x4abe98 = _0x49a9ca(new Date());
    const _0x2d6014 = _0x49a9ca(_0x5585c3.selectedDate || "");
    const _0x22bace = {};
    (_0x931656 && _0x931656.episodes || []).forEach(_0x375f3f => {
      const _0x33c44f = _0x49a9ca(_0x375f3f && _0x375f3f.airDate);
      if (!_0x33c44f || _0x33c44f.slice(0, 7) !== _0x49b5ad) {
        return;
      }
      (_0x22bace[_0x33c44f] ||= []).push(_0x375f3f);
    });
    let _0x4a3e9a = "<div class='pw-track-month" + (_0x5585c3.compact ? " pw-track-month--compact" : "") + "'>";
    _0x4a3e9a += "<div class='pw-track-month-title'><span></span><b>" + _0xd7f2ce + "年" + _0x5ce00f + "月</b><span></span></div>";
    _0x4a3e9a += "<div class='pw-track-month-weekdays'>" + _0x2a0c98.map(_0x2466d0 => "<span>" + _0x2466d0 + "</span>").join("") + "</div>";
    _0x4a3e9a += "<div class='pw-track-month-grid'>";
    const _0x94c9d = _0x25ced5 => {
      const _0x5baecd = _0x25ced5 - _0x2a4b7b + 1;
      if (_0x5baecd < 1 || _0x5baecd > _0x5e74cd) {
        return false;
      }
      return !!(_0x22bace[_0xd7f2ce + "-" + _0x1e9f29(_0x5ce00f) + "-" + _0x1e9f29(_0x5baecd)] || []).length;
    };
    for (let _0x1ea153 = 0; _0x1ea153 < _0x1ee714; _0x1ea153++) {
      const _0x5c02cb = _0x1ea153 - _0x2a4b7b + 1;
      if (_0x5c02cb < 1 || _0x5c02cb > _0x5e74cd) {
        _0x4a3e9a += "<span class='pw-track-month-day is-blank' aria-hidden='true'></span>";
        continue;
      }
      const _0x9cfaaf = _0xd7f2ce + "-" + _0x1e9f29(_0x5ce00f) + "-" + _0x1e9f29(_0x5c02cb);
      const _0x813a63 = _0x22bace[_0x9cfaaf] || [];
      const _0x345abd = ["pw-track-month-day"];
      if (_0x813a63.length) {
        _0x345abd.push("is-airing");
        const _0x27312c = _0x1ea153 % 7 !== 0 && _0x94c9d(_0x1ea153 - 1);
        const _0x8950a8 = _0x1ea153 % 7 !== 6 && _0x94c9d(_0x1ea153 + 1);
        if (_0x27312c && _0x8950a8) {
          _0x345abd.push("is-run-mid");
        } else if (_0x8950a8) {
          _0x345abd.push("is-run-start");
        } else if (_0x27312c) {
          _0x345abd.push("is-run-end");
        }
      }
      if (_0x9cfaaf === _0x4abe98) {
        _0x345abd.push("is-today");
      }
      if (_0x9cfaaf === _0x2d6014) {
        _0x345abd.push("is-selected");
      }
      const _0x4b59f7 = _0x3ed6e2(_0x813a63);
      _0x4a3e9a += "<span class='" + _0x345abd.join(" ") + "' data-date='" + _0x9cfaaf + "' title='" + _0x427100(_0x4b59f7 ? _0x9cfaaf + " · 第" + _0x4b59f7 + "集" : _0x9cfaaf) + "'>" + ("<span class='pw-track-month-number'>" + _0x5c02cb + "</span>") + (_0x4b59f7 ? "<span class='pw-track-month-episodes'>" + _0x427100(_0x4b59f7) + "</span>" : "") + "</span>";
    }
    return _0x4a3e9a + "<svg class='pw-track-brush' aria-hidden='true'></svg></div></div>";
  }
  const _0x39e007 = {
    fbm: 4,
    disp: 5.2,
    pad: 4,
    REF_NUM_H: 23,
    fuzzFrac: 0.18
  };
  const _0x19a94c = _0x39e007.fbm + _0x39e007.disp / 2;
  const _0x545d47 = 1;
  let _0xb422ec = 0;
  function _0x2b8838(_0x5504b7) {
    return function () {
      _0x5504b7 |= 0;
      _0x5504b7 = _0x5504b7 + 1831565813 | 0;
      let _0x1facc1 = Math.imul(_0x5504b7 ^ _0x5504b7 >>> 15, _0x5504b7 | 1);
      _0x1facc1 = _0x1facc1 + Math.imul(_0x1facc1 ^ _0x1facc1 >>> 7, _0x1facc1 | 61) ^ _0x1facc1;
      return ((_0x1facc1 ^ _0x1facc1 >>> 14) >>> 0) / 4294967296;
    };
  }
  function _0x59278a(_0x47620f) {
    let _0x5cb5ed = 2166136261;
    for (let _0x493ac6 = 0; _0x493ac6 < _0x47620f.length; _0x493ac6++) {
      _0x5cb5ed ^= _0x47620f.charCodeAt(_0x493ac6);
      _0x5cb5ed = Math.imul(_0x5cb5ed, 16777619) >>> 0;
    }
    return _0x5cb5ed >>> 0;
  }
  function _0x1d41bd(_0x43e4a2) {
    const _0x381ceb = 512;
    const _0x416acb = new Float64Array(_0x381ceb);
    for (let _0x38c60e = 0; _0x38c60e < _0x381ceb; _0x38c60e++) {
      _0x416acb[_0x38c60e] = _0x43e4a2() * 2 - 1;
    }
    return function (_0x47cd76) {
      const _0x1ede7e = Math.floor(_0x47cd76);
      const _0x39cbc5 = _0x47cd76 - _0x1ede7e;
      const _0xf0ef90 = _0x416acb[(_0x1ede7e % _0x381ceb + _0x381ceb) % _0x381ceb];
      const _0x509057 = _0x416acb[((_0x1ede7e + 1) % _0x381ceb + _0x381ceb) % _0x381ceb];
      const _0x523c9f = _0x39cbc5 * _0x39cbc5 * (3 - _0x39cbc5 * 2);
      return _0xf0ef90 + (_0x509057 - _0xf0ef90) * _0x523c9f;
    };
  }
  function _0x48169c(_0x2ae8e9, _0x40fbfa) {
    return _0x2ae8e9(_0x40fbfa) * 0.54 + _0x2ae8e9(_0x40fbfa * 2.17 + 37.1) * 0.29 + _0x2ae8e9(_0x40fbfa * 4.61 + 83.7) * 0.17;
  }
  function _0x42e027(_0x37db8a, _0x28dbf2) {
    const _0x29e974 = _0x28dbf2 ? _0x37db8a.slice().reverse() : _0x37db8a;
    let _0x56b99e = "";
    for (let _0x12873a = 0; _0x12873a < _0x29e974.length - 1; _0x12873a++) {
      const _0x59bda8 = _0x29e974[_0x12873a - 1] || _0x29e974[_0x12873a];
      const _0x3a2170 = _0x29e974[_0x12873a];
      const _0x2b2c77 = _0x29e974[_0x12873a + 1];
      const _0x17d32e = _0x29e974[_0x12873a + 2] || _0x29e974[_0x12873a + 1];
      const _0x341e3f = _0x3a2170[0] + (_0x2b2c77[0] - _0x59bda8[0]) / 6;
      const _0x45efe3 = _0x3a2170[1] + (_0x2b2c77[1] - _0x59bda8[1]) / 6;
      const _0x45400d = _0x2b2c77[0] - (_0x17d32e[0] - _0x3a2170[0]) / 6;
      const _0x58f940 = _0x2b2c77[1] - (_0x17d32e[1] - _0x3a2170[1]) / 6;
      _0x56b99e += "C" + _0x341e3f.toFixed(2) + "," + _0x45efe3.toFixed(2) + " " + _0x45400d.toFixed(2) + "," + _0x58f940.toFixed(2) + " " + _0x2b2c77[0].toFixed(2) + "," + _0x2b2c77[1].toFixed(2) + " ";
    }
    return _0x56b99e;
  }
  function _0x4d2c61(_0x5ec154, _0x175870, _0x1e0964, _0x222e9e, _0x3c4dc4, _0x39cfe0, _0x34fb76) {
    const _0x14e016 = _0x175870 - _0x5ec154;
    const _0x73013 = Math.max(6, Math.round(_0x14e016 / 7));
    const _0x40d51f = _0x222e9e / 2;
    const _0x4700e8 = _0x1d41bd(_0x3c4dc4);
    const _0x43bfad = _0x1d41bd(_0x3c4dc4);
    const _0x1b3b0b = _0x3c4dc4() * 100;
    const _0xccbf93 = _0x3c4dc4() * 100;
    const _0x4df15f = (26 + _0x3c4dc4() * 16) * _0x39cfe0;
    const _0x220932 = _0x39e007.fbm * _0x39cfe0 * (_0x34fb76 == null ? 1 : _0x34fb76);
    const _0x4fe719 = 0.86 + _0x3c4dc4() * 0.08;
    const _0x482140 = 0.82 + _0x3c4dc4() * 0.09;
    const _0x5d4965 = [];
    const _0x560364 = [];
    for (let _0x47c0a0 = 0; _0x47c0a0 <= _0x73013; _0x47c0a0++) {
      const _0x2ab6e1 = _0x47c0a0 / _0x73013;
      const _0x3a344b = _0x5ec154 + _0x14e016 * _0x2ab6e1;
      let _0x3a45ce = 1;
      if (_0x2ab6e1 < 0.1) {
        _0x3a45ce = _0x4fe719 + (1 - _0x4fe719) * (_0x2ab6e1 / 0.1);
      } else if (_0x2ab6e1 > 0.9) {
        _0x3a45ce = _0x482140 + (1 - _0x482140) * ((1 - _0x2ab6e1) / 0.1);
      }
      _0x5d4965.push([_0x3a344b, _0x1e0964 - _0x40d51f * _0x3a45ce + _0x48169c(_0x4700e8, _0x3a344b / _0x4df15f + _0x1b3b0b) * _0x220932]);
      _0x560364.push([_0x3a344b, _0x1e0964 + _0x40d51f * _0x3a45ce + _0x48169c(_0x43bfad, _0x3a344b / _0x4df15f + _0xccbf93) * _0x220932]);
    }
    const _0x1a6661 = _0x5d4965[0];
    const _0x34893b = _0x560364[0];
    const _0x3b8aa8 = _0x5d4965[_0x5d4965.length - 1];
    const _0x317577 = _0x560364[_0x560364.length - 1];
    const _0x31e7f3 = (1.2 + _0x3c4dc4() * 1.8) * _0x39cfe0;
    let _0x5dd249 = "M" + _0x1a6661[0].toFixed(2) + "," + _0x1a6661[1].toFixed(2) + " ";
    _0x5dd249 += _0x42e027(_0x5d4965, false);
    _0x5dd249 += "Q" + (_0x3b8aa8[0] + _0x31e7f3).toFixed(2) + "," + _0x1e0964.toFixed(2) + " " + _0x317577[0].toFixed(2) + "," + _0x317577[1].toFixed(2) + " ";
    _0x5dd249 += _0x42e027(_0x560364, true);
    _0x5dd249 += "Q" + (_0x34893b[0] - _0x31e7f3).toFixed(2) + "," + _0x1e0964.toFixed(2) + " " + _0x1a6661[0].toFixed(2) + "," + _0x1a6661[1].toFixed(2) + " ";
    return _0x5dd249 + "Z";
  }
  function _0xb46df9(_0xb88178, _0xd80c9f, _0x53c51f, _0x3440e5, _0x36fa18, _0x9dfbf5) {
    let _0x2544d8 = "";
    const _0x454b07 = Math.max(2, Math.round((_0xd80c9f - _0xb88178) / (_0x9dfbf5 * 40)));
    for (let _0x3b2a61 = 0; _0x3b2a61 < _0x454b07; _0x3b2a61++) {
      const _0x348235 = _0xb88178 + (_0xd80c9f - _0xb88178) * (0.08 + _0x36fa18() * 0.84);
      const _0x12c54e = (4 + _0x36fa18() * 14) * _0x9dfbf5;
      const _0x36edfe = _0x53c51f + (_0x36fa18() - 0.5) * _0x3440e5 * 0.52;
      const _0x1234a7 = (0.5 + _0x36fa18() * 1.2) * _0x9dfbf5;
      const _0x576684 = (0.06 + _0x36fa18() * 0.09).toFixed(3);
      _0x2544d8 += "<ellipse cx=\"" + _0x348235.toFixed(1) + "\" cy=\"" + _0x36edfe.toFixed(1) + "\" rx=\"" + _0x12c54e.toFixed(1) + "\" ry=\"" + _0x1234a7.toFixed(1) + "\" fill=\"rgba(246,243,236," + _0x576684 + ")\"/>";
    }
    return _0x2544d8;
  }
  function _0x43c5ce(_0x48f482) {
    if (!_0x48f482) {
      return;
    }
    const _0x3da659 = _0x48f482.querySelector(":scope > .pw-track-month-grid");
    if (!_0x3da659) {
      return;
    }
    const _0x30ed07 = _0x3da659.querySelector(":scope > .pw-track-brush");
    if (!_0x30ed07) {
      return;
    }
    const _0x14b5c7 = _0x3da659.getBoundingClientRect();
    if (!_0x14b5c7.width || !_0x14b5c7.height) {
      return;
    }
    const _0x3a62f9 = _0x48f482.getAttribute("data-brush-key") || "";
    _0x30ed07.setAttribute("viewBox", "0 0 " + _0x14b5c7.width + " " + _0x14b5c7.height);
    const _0x146748 = Array.prototype.slice.call(_0x3da659.querySelectorAll(".pw-track-month-day"));
    const _0x492b8a = Math.ceil(_0x146748.length / 7);
    let _0x1de891 = "";
    let _0x26f7fe = "";
    const _0x250514 = 0.76;
    let _0x545319 = 0;
    try {
      const _0x208bea = _0x3da659.querySelector(".pw-track-month-day.is-airing .pw-track-month-number");
      if (_0x208bea) {
        const _0x5f14a3 = parseFloat(getComputedStyle(_0x208bea).fontSize) || 0;
        _0x545319 = _0x5f14a3 * _0x250514;
      }
    } catch (_0x1946cc) {}
    for (let _0x4190db = 0; _0x4190db < _0x492b8a; _0x4190db++) {
      let _0x2ef6ae = -1;
      for (let _0x5a3837 = 0; _0x5a3837 <= 7; _0x5a3837++) {
        const _0x38ff7c = _0x4190db * 7 + _0x5a3837;
        const _0x2323e5 = _0x5a3837 < 7 && _0x146748[_0x38ff7c] && _0x146748[_0x38ff7c].classList.contains("is-airing");
        if (_0x2323e5 && _0x2ef6ae < 0) {
          _0x2ef6ae = _0x5a3837;
        }
        if (!_0x2323e5 && _0x2ef6ae >= 0) {
          const _0x337e58 = _0x146748[_0x4190db * 7 + _0x2ef6ae].getBoundingClientRect();
          const _0x360abe = _0x146748[_0x4190db * 7 + _0x5a3837 - 1].getBoundingClientRect();
          let _0xc6935a = Infinity;
          let _0xd9329f = -Infinity;
          let _0x4b8611 = Infinity;
          let _0x5276a5 = Infinity;
          let _0x541c4d = -Infinity;
          for (let _0x2cb20d = _0x2ef6ae; _0x2cb20d <= _0x5a3837 - 1; _0x2cb20d++) {
            const _0x476280 = _0x146748[_0x4190db * 7 + _0x2cb20d];
            const _0x1f4911 = _0x476280.getBoundingClientRect();
            if (_0x1f4911.top - _0x14b5c7.top < _0x5276a5) {
              _0x5276a5 = _0x1f4911.top - _0x14b5c7.top;
            }
            if (_0x1f4911.bottom - _0x14b5c7.top > _0x541c4d) {
              _0x541c4d = _0x1f4911.bottom - _0x14b5c7.top;
            }
            const _0x4653a5 = _0x476280.querySelector(".pw-track-month-number");
            if (_0x4653a5) {
              const _0x5900df = _0x4653a5.getBoundingClientRect();
              if (_0x5900df.top - _0x14b5c7.top < _0xc6935a) {
                _0xc6935a = _0x5900df.top - _0x14b5c7.top;
              }
              if (_0x5900df.bottom - _0x14b5c7.top > _0xd9329f) {
                _0xd9329f = _0x5900df.bottom - _0x14b5c7.top;
              }
            }
            const _0x404a83 = _0x476280.querySelector(".pw-track-month-episodes");
            if (_0x404a83) {
              const _0x49d35f = _0x404a83.getBoundingClientRect();
              if (_0x49d35f.top - _0x14b5c7.top < _0x4b8611) {
                _0x4b8611 = _0x49d35f.top - _0x14b5c7.top;
              }
            }
          }
          if (!isFinite(_0xc6935a) || !isFinite(_0xd9329f)) {
            _0x2ef6ae = -1;
            continue;
          }
          const _0x28225c = _0xd9329f - _0xc6935a;
          const _0x271416 = Math.max(0.55, Math.min(1, _0x28225c / _0x39e007.REF_NUM_H));
          const _0x467283 = _0x545319 > 0 ? Math.min(_0x28225c, _0x545319) : _0x28225c;
          const _0x126166 = (_0xc6935a + _0xd9329f) / 2 - _0x467283 / 2;
          const _0x54cc32 = (_0xc6935a + _0xd9329f) / 2 + _0x467283 / 2;
          const _0x50935a = (_0x39e007.pad + _0x19a94c) * _0x271416;
          const _0x5053ab = _0x126166 - _0x5276a5;
          const _0x521302 = (isFinite(_0x4b8611) ? _0x4b8611 - _0x545d47 : _0x541c4d) - _0x54cc32;
          const _0x144427 = _0x50935a > 0 ? Math.max(0, Math.min(1, Math.min(_0x5053ab, _0x521302) / _0x50935a)) : 0;
          const _0x467374 = _0x39e007.pad * _0x271416 * _0x144427;
          const _0x52540b = _0x144427;
          const _0x280635 = _0x467283 + _0x467374 * 2;
          const _0x54058b = (_0xc6935a + _0xd9329f) / 2;
          const _0x484d8b = _0x337e58.left - _0x14b5c7.left - _0x271416 * 2;
          const _0x579d8f = _0x360abe.right - _0x14b5c7.left + _0x271416 * 2;
          const _0x5cd509 = _0x59278a(_0x3a62f9 + "|" + _0x4190db + "|" + _0x2ef6ae + "|" + (_0x5a3837 - 1));
          const _0x5017e1 = _0x2b8838(_0x5cd509);
          const _0x51b939 = ++_0xb422ec;
          const _0x71b484 = "pwbrG" + _0x51b939;
          const _0x8edab1 = "pwbrF" + _0x51b939;
          const _0xbf8b84 = (0.975 + _0x5017e1() * 0.02).toFixed(3);
          const _0x113f8b = (0.945 + _0x5017e1() * 0.035).toFixed(3);
          const _0x53d53b = (0.97 + _0x5017e1() * 0.025).toFixed(3);
          _0x1de891 += "<linearGradient id=\"" + _0x71b484 + "\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"rgba(26,24,22," + _0xbf8b84 + ")\"/><stop offset=\"" + (0.34 + _0x5017e1() * 0.24).toFixed(2) + "\" stop-color=\"rgba(44,40,36," + _0x113f8b + ")\"/><stop offset=\"1\" stop-color=\"rgba(26,24,22," + _0x53d53b + ")\"/></linearGradient>";
          const _0x5cbcc7 = (0.012 + _0x5017e1() * 0.01).toFixed(4);
          const _0x219199 = (0.095 + _0x5017e1() * 0.045).toFixed(4);
          _0x1de891 += "<filter id=\"" + _0x8edab1 + "\" x=\"-10%\" y=\"-70%\" width=\"120%\" height=\"240%\" filterUnits=\"objectBoundingBox\" color-interpolation-filters=\"sRGB\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"" + _0x5cbcc7 + " " + _0x219199 + "\" numOctaves=\"4\" seed=\"" + _0x5cd509 % 9973 + "\" result=\"t\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"t\" scale=\"" + (_0x39e007.disp * _0x271416 * _0x52540b).toFixed(2) + "\" xChannelSelector=\"R\" yChannelSelector=\"G\"/></filter>";
          _0x26f7fe += "<g filter=\"url(#" + _0x8edab1 + ")\"><path class=\"pw-track-brush-main\" d=\"" + _0x4d2c61(_0x484d8b, _0x579d8f, _0x54058b, _0x280635, _0x5017e1, _0x271416, _0x52540b) + "\" fill=\"url(#" + _0x71b484 + ")\"/>" + _0xb46df9(_0x484d8b, _0x579d8f, _0x54058b, _0x280635, _0x5017e1, _0x271416) + "</g>";
          _0x2ef6ae = -1;
        }
      }
    }
    _0x30ed07.innerHTML = "<defs>" + _0x1de891 + "</defs>" + _0x26f7fe;
  }
  function _0x4c9688(_0x3a4a52, _0x4cda3d) {
    if (!_0x3a4a52) {
      return;
    }
    if (_0x4cda3d) {
      _0x3a4a52.setAttribute("data-brush-key", String(_0x4cda3d));
    }
    const _0x47d034 = () => _0x43c5ce(_0x3a4a52);
    requestAnimationFrame(_0x47d034);
    if (_0x3a4a52.__pwBrushRO) {
      return;
    }
    if (typeof ResizeObserver === "function") {
      try {
        const _0x2b5980 = new ResizeObserver(() => _0x47d034());
        _0x2b5980.observe(_0x3a4a52);
        _0x3a4a52.__pwBrushRO = _0x2b5980;
      } catch (_0x2e72a7) {}
    }
    if (typeof IntersectionObserver === "function") {
      try {
        const _0x4524cf = new IntersectionObserver(_0x47ff85 => {
          for (const _0x8d2ed3 of _0x47ff85) {
            if (!_0x8d2ed3.isIntersecting) {
              continue;
            }
            _0x4524cf.disconnect();
            if (_0x3a4a52.__pwBrushIO === _0x4524cf) {
              _0x3a4a52.__pwBrushIO = null;
            }
            requestAnimationFrame(_0x47d034);
            return;
          }
        });
        _0x4524cf.observe(_0x3a4a52);
        _0x3a4a52.__pwBrushIO = _0x4524cf;
      } catch (_0x5c4235) {}
    }
  }
  function _0x4c876c(_0x12222b) {
    if (!_0x12222b) {
      return;
    }
    try {
      if (_0x12222b.__pwBrushRO) {
        _0x12222b.__pwBrushRO.disconnect();
      }
    } catch (_0x2ac6ac) {}
    try {
      if (_0x12222b.__pwBrushIO) {
        _0x12222b.__pwBrushIO.disconnect();
      }
    } catch (_0x42e720) {}
    _0x12222b.__pwBrushRO = null;
    _0x12222b.__pwBrushIO = null;
  }
  function _0x1eccf0(_0x1cf19d) {
    if (!_0x1cf19d || typeof _0x1cf19d.querySelectorAll !== "function") {
      return;
    }
    try {
      _0x1cf19d.querySelectorAll(".pw-track-month").forEach(_0x4c876c);
    } catch (_0xb41c51) {}
  }
  const _0x4f7a03 = {
    getAll() {
      return _0x35aa2b(_0x118caf.list, []);
    },
    getOne(_0x48b569) {
      return this.getAll().find(_0x20f375 => String(_0x20f375.tmdbId) === String(_0x48b569));
    },
    has(_0x520814) {
      return !!this.getOne(_0x520814);
    },
    add(_0x5c25be) {
      if (!_0x5c25be || !_0x5c25be.tmdbId) {
        return false;
      }
      const _0x53a55d = this.getAll();
      if (_0x53a55d.find(_0x444a85 => String(_0x444a85.tmdbId) === String(_0x5c25be.tmdbId))) {
        return false;
      }
      _0x53a55d.push({
        tmdbId: String(_0x5c25be.tmdbId),
        title: _0x5c25be.title || "",
        posterPath: _0x5c25be.posterPath || _0x5c25be.poster || "",
        backdropPath: _0x5c25be.backdropPath || "",
        mediaType: "tv",
        addedAt: Date.now(),
        firstAirDate: _0x5c25be.firstAirDate || ""
      });
      _0x46c038(_0x118caf.list, _0x53a55d);
      console.log("[PolarisTracking] 加入追剧:", _0x5c25be.title);
      return true;
    },
    remove(_0x288e44) {
      const _0x962789 = this.getAll().filter(_0x1ce185 => String(_0x1ce185.tmdbId) !== String(_0x288e44));
      _0x46c038(_0x118caf.list, _0x962789);
      console.log("[PolarisTracking] 移除追剧:", _0x288e44);
      return true;
    },
    recordPlay(_0x14978a, _0x336e2f) {
      if (!_0x14978a || !_0x336e2f) {
        return;
      }
      const _0x11b9ad = _0x35aa2b(_0x118caf.lastPlayed, {});
      if (!_0x11b9ad[_0x14978a]) {
        _0x11b9ad[_0x14978a] = {};
      }
      _0x11b9ad[_0x14978a][_0x336e2f] = Date.now();
      _0x46c038(_0x118caf.lastPlayed, _0x11b9ad);
    },
    getLastPlayed(_0x8d2218, _0x39a803) {
      const _0x34522f = _0x35aa2b(_0x118caf.lastPlayed, {});
      return (_0x34522f[_0x8d2218] || {})[_0x39a803] || null;
    },
    setWatched(_0x30aac1) {
      if (!_0x30aac1 || !_0x30aac1.tmdbId || !_0x30aac1.upTo) {
        return false;
      }
      const _0x1a1ba7 = this.getAll();
      let _0x58759d = _0x1a1ba7.find(_0x545078 => String(_0x545078.tmdbId) === String(_0x30aac1.tmdbId));
      if (!_0x58759d) {
        _0x58759d = {
          tmdbId: String(_0x30aac1.tmdbId),
          title: _0x30aac1.title || "",
          posterPath: _0x30aac1.posterPath || _0x30aac1.poster || "",
          backdropPath: _0x30aac1.backdropPath || _0x30aac1.backdrop || "",
          mediaType: "tv",
          addedAt: Date.now(),
          firstAirDate: _0x30aac1.firstAirDate || ""
        };
        _0x1a1ba7.push(_0x58759d);
      } else {
        if (_0x30aac1.title && !_0x58759d.title) {
          _0x58759d.title = _0x30aac1.title;
        }
        if (!_0x58759d.posterPath && (_0x30aac1.posterPath || _0x30aac1.poster)) {
          _0x58759d.posterPath = _0x30aac1.posterPath || _0x30aac1.poster;
        }
      }
      _0x58759d.watchedSeason = _0x30aac1.season || 1;
      _0x58759d.watchedUpTo = _0x30aac1.upTo;
      _0x58759d.watchedAt = Date.now();
      _0x46c038(_0x118caf.list, _0x1a1ba7);
      console.log("[PolarisTracking] 记录追剧进度:", _0x58759d.title, "S" + _0x58759d.watchedSeason + " 看到第" + _0x58759d.watchedUpTo + "集");
      return true;
    },
    getWatched(_0xd76fae) {
      const _0x4a4873 = this.getOne(_0xd76fae);
      if (_0x4a4873 && _0x4a4873.watchedUpTo) {
        return {
          season: _0x4a4873.watchedSeason || 1,
          upTo: _0x4a4873.watchedUpTo,
          at: _0x4a4873.watchedAt || 0
        };
      }
      return null;
    }
  };
  const _0x3315a8 = {
    getUserProgress(_0x52fde6, _0x65d1ae) {
      try {
        const _0x16214b = _0x4f7a03.getOne(_0x52fde6);
        if (_0x16214b && _0x16214b.watchedUpTo) {
          return {
            season: _0x16214b.watchedSeason || 1,
            episode: _0x16214b.watchedUpTo,
            status: "manual"
          };
        }
      } catch (_0x3d3e7d) {}
      try {
        if (window.SeriesProgressTracker && window.SeriesProgressTracker.progressData) {
          const _0x55b4ef = window.SeriesProgressTracker.progressData[String(_0x52fde6)];
          if (_0x55b4ef && _0x55b4ef.currentSeason) {
            return {
              season: _0x55b4ef.currentSeason,
              episode: _0x55b4ef.currentEpisode || 0,
              status: _0x55b4ef.status
            };
          }
        }
      } catch (_0x1ae27f) {}
      try {
        const _0x53ce31 = _0x5871dc(localStorage.getItem("cinema_watch_history") || "[]", []);
        const _0x30c767 = _0xf16c94 => (_0xf16c94 || "").toLowerCase().trim();
        let _0x448d23 = _0x53ce31.filter(_0x5d5f40 => _0x5d5f40.isEpisode && _0x52fde6 && (String(_0x5d5f40.tmdbId) === String(_0x52fde6) || String(_0x5d5f40.seriesId) === String(_0x52fde6)));
        if (!_0x448d23.length) {
          const _0x4a67b3 = _0x4e27bb => (_0x4e27bb || "").toLowerCase().trim().replace(/\s*[\(（]\d{4}[\)）]\s*/g, "").replace(/\s*第\s*[一二三四五六七八九十百千\d]+\s*[季部]\s*/g, "").replace(/\s*season\s*\d+\s*/gi, "").replace(/\s*s\d+\b/gi, "").replace(/\s*part\s*\d+\s*/gi, "").replace(/[:：·\-—_]+/g, "").replace(/\s+/g, "");
          const _0x4c95b6 = _0x4a67b3(_0x65d1ae);
          if (_0x4c95b6) {
            _0x448d23 = _0x53ce31.filter(_0x348348 => _0x348348.isEpisode && (_0x30c767(_0x348348.seriesTitle) === _0x30c767(_0x65d1ae) || _0x30c767(_0x348348.title) === _0x30c767(_0x65d1ae) || _0x4a67b3(_0x348348.seriesTitle) === _0x4c95b6 || _0x4a67b3(_0x348348.title) === _0x4c95b6));
          }
        }
        if (_0x448d23.length) {
          let _0x14229a = {
            season: 0,
            episode: 0
          };
          for (const _0x520400 of _0x448d23) {
            const _0x319cc6 = _0x520400.seasonIndex != null ? _0x520400.seasonIndex + 1 : _0x520400.season || 1;
            const _0x16597f = _0x520400.episodeIndex != null ? _0x520400.episodeIndex + 1 : _0x520400.episode || 0;
            if (_0x37d64d({
              season: _0x319cc6,
              episode: _0x16597f
            }, _0x14229a) > 0) {
              _0x14229a = {
                season: _0x319cc6,
                episode: _0x16597f
              };
            }
          }
          if (_0x14229a.episode > 0) {
            return _0x14229a;
          }
        }
      } catch (_0x11c24a) {}
      return null;
    },
    async getTmdbLatest(_0x7d1bc, _0x38cbf7) {
      if (!_0x7d1bc) {
        return null;
      }
      const _0x18dfd9 = !!_0x38cbf7 && !!_0x38cbf7.force;
      const _0x5a1aa1 = "polaris_tmdb_" + _0x7d1bc;
      const _0x4b3ee4 = _0x18dfd9 ? null : _0x35aa2b(_0x5a1aa1, null);
      if (_0x4b3ee4 && _0x4b3ee4._v === _0x583216 && _0x4b3ee4._ts && Date.now() - _0x4b3ee4._ts < _0x368645) {
        return _0x4b3ee4.data;
      }
      const _0x4eff8d = String(_0x7d1bc);
      if (_0x329e20.has(_0x4eff8d)) {
        return _0x329e20.get(_0x4eff8d);
      }
      const _0x563a26 = (async () => {
        try {
          if (typeof window.tmdbFetch !== "function") {
            return null;
          }
          const _0x2210b1 = await _0x517370();
          const _0x3249da = "/tv/" + _0x7d1bc + (_0x2210b1 ? "?api_key=" + _0x2210b1 + "&language=zh-CN" : "?language=zh-CN");
          const _0x50814c = await window.tmdbFetch(_0x3249da);
          if (!_0x50814c || !_0x50814c.ok) {
            return null;
          }
          const _0x5bccdd = await _0x50814c.json();
          const _0x4f91a8 = _0x5bccdd.last_episode_to_air || null;
          const _0x37171d = _0x5bccdd.next_episode_to_air || null;
          const _0x34a3be = {
            id: _0x5bccdd.id,
            name: _0x5bccdd.name,
            status: _0x5bccdd.status,
            last: _0x4f91a8 ? {
              season: _0x4f91a8.season_number,
              episode: _0x4f91a8.episode_number,
              airDate: _0x49a9ca(_0x4f91a8.air_date || ""),
              name: _0x4f91a8.name || "",
              overview: _0x4f91a8.overview || "",
              runtime: Number(_0x4f91a8.runtime) || 0,
              stillPath: _0x4f91a8.still_path || ""
            } : null,
            next: _0x37171d ? {
              season: _0x37171d.season_number,
              episode: _0x37171d.episode_number,
              airDate: _0x49a9ca(_0x37171d.air_date || ""),
              name: _0x37171d.name || "",
              overview: _0x37171d.overview || "",
              runtime: Number(_0x37171d.runtime) || 0,
              stillPath: _0x37171d.still_path || ""
            } : null,
            totalSeasons: _0x5bccdd.number_of_seasons,
            totalEpisodes: _0x5bccdd.number_of_episodes,
            firstAirDate: _0x5bccdd.first_air_date || "",
            posterPath: _0x5bccdd.poster_path || "",
            backdropPath: _0x5bccdd.backdrop_path || "",
            voteAverage: Number(_0x5bccdd.vote_average) || 0,
            episodeRunTime: Array.isArray(_0x5bccdd.episode_run_time) ? _0x5bccdd.episode_run_time.slice() : [],
            networks: Array.isArray(_0x5bccdd.networks) ? _0x5bccdd.networks.map(_0x45cd6b => ({
              id: _0x45cd6b.id,
              name: _0x45cd6b.name || "",
              logoPath: _0x45cd6b.logo_path || ""
            })) : [],
            seasons: Array.isArray(_0x5bccdd.seasons) ? _0x5bccdd.seasons.filter(_0x1b86eb => _0x1b86eb && Number(_0x1b86eb.season_number) > 0).map(_0x4c721d => ({
              season: Number(_0x4c721d.season_number),
              airDate: _0x4c721d.air_date || "",
              episodeCount: Number(_0x4c721d.episode_count) || 0
            })) : [],
            overview: _0x5bccdd.overview || ""
          };
          _0x46c038(_0x5a1aa1, {
            _v: _0x583216,
            _ts: Date.now(),
            data: _0x34a3be
          });
          return _0x34a3be;
        } catch (_0x4bf4f5) {
          console.warn("[PolarisTracking] TMDB 拉取失败", _0x7d1bc, _0x4bf4f5);
          return null;
        }
      })();
      _0x329e20.set(_0x4eff8d, _0x563a26);
      try {
        return await _0x563a26;
      } finally {
        if (_0x329e20.get(_0x4eff8d) === _0x563a26) {
          _0x329e20.delete(_0x4eff8d);
        }
      }
    },
    async getSeasonEpisodes(_0x3bb984, _0xafeb15) {
      const _0x5ea689 = Number(_0xafeb15) || 0;
      if (!_0x3bb984 || _0x5ea689 < 1) {
        return [];
      }
      const _0x57a6be = String(_0x3bb984) + ":" + _0x5ea689;
      const _0x3e3c71 = "polaris_tmdb_season_v1_" + _0x3bb984 + "_" + _0x5ea689;
      const _0x3a75ef = _0x35aa2b(_0x3e3c71, null);
      if (_0x3a75ef && _0x3a75ef._v === 1 && _0x3a75ef._ts && Date.now() - _0x3a75ef._ts < _0x368645 && Array.isArray(_0x3a75ef.data)) {
        return _0x3a75ef.data;
      }
      if (_0x5d0e88.has(_0x57a6be)) {
        return _0x5d0e88.get(_0x57a6be);
      }
      const _0x374087 = (async () => {
        if (typeof window.tmdbFetch !== "function") {
          return [];
        }
        const _0x29ab0e = await _0x517370();
        const _0x108e3c = "/tv/" + _0x3bb984 + "/season/" + _0x5ea689 + (_0x29ab0e ? "?api_key=" + _0x29ab0e + "&language=zh-CN" : "?language=zh-CN");
        const _0x4d56bf = await window.tmdbFetch(_0x108e3c);
        if (!_0x4d56bf || !_0x4d56bf.ok) {
          return [];
        }
        const _0x3e61a9 = await _0x4d56bf.json();
        const _0x5cd127 = Array.isArray(_0x3e61a9 && _0x3e61a9.episodes) ? _0x3e61a9.episodes.map(_0x258a76 => ({
          season: Number(_0x258a76.season_number) || _0x5ea689,
          episode: Number(_0x258a76.episode_number) || 0,
          airDate: _0x49a9ca(_0x258a76.air_date || ""),
          name: _0x258a76.name || "",
          overview: _0x258a76.overview || "",
          runtime: Number(_0x258a76.runtime) || 0,
          stillPath: _0x258a76.still_path || ""
        })).filter(_0x1c1b2a => _0x1c1b2a.episode > 0) : [];
        _0x46c038(_0x3e3c71, {
          _v: 1,
          _ts: Date.now(),
          data: _0x5cd127
        });
        return _0x5cd127;
      })().catch(_0x3dd408 => {
        console.warn("[PolarisTracking] TMDB 季剧集拉取失败", _0x3bb984, _0x5ea689, _0x3dd408);
        return [];
      }).finally(() => _0x5d0e88.delete(_0x57a6be));
      _0x5d0e88.set(_0x57a6be, _0x374087);
      return _0x374087;
    },
    async getMonthCalendar(_0x925fa2, _0x4c1f43) {
      const _0x38e7bf = /^\d{4}-\d{2}$/.test(String(_0x4c1f43 || "")) ? String(_0x4c1f43) : _0x323de5(new Date());
      if (!_0x925fa2) {
        return {
          tmdbId: "",
          monthKey: _0x38e7bf,
          episodes: []
        };
      }
      const _0x8c44e3 = String(_0x925fa2) + ":" + _0x38e7bf;
      if (_0x247b23.has(_0x8c44e3)) {
        return _0x247b23.get(_0x8c44e3);
      }
      const _0x2daf84 = (async () => {
        const _0x4f9f3d = await this.getTmdbLatest(_0x925fa2);
        const _0x34e218 = _0x38e7bf + "-01";
        const _0x424807 = _0xa7dfb4(_0x38e7bf);
        const _0x328fd7 = _0x4f9f3d && Array.isArray(_0x4f9f3d.seasons) ? _0x4f9f3d.seasons.slice().sort((_0x536d9b, _0x35a02d) => (_0x536d9b.airDate || "").localeCompare(_0x35a02d.airDate || "")) : [];
        const _0xe40fcc = [];
        const _0x47ee6e = _0x5c12df => {
          const _0x3b1fe2 = Number(_0x5c12df) || 0;
          if (_0x3b1fe2 > 0 && _0xe40fcc.indexOf(_0x3b1fe2) < 0) {
            _0xe40fcc.push(_0x3b1fe2);
          }
        };
        for (let _0x366c63 = 0; _0x366c63 < _0x328fd7.length; _0x366c63++) {
          const _0x32435f = _0x328fd7[_0x366c63];
          const _0x1a3503 = _0x328fd7[_0x366c63 + 1];
          const _0x2cf7d3 = _0x49a9ca(_0x32435f.airDate || "");
          const _0xf18157 = _0x1a3503 ? _0x49a9ca(_0x1a3503.airDate || "") : "";
          if (_0x2cf7d3 && _0x2cf7d3 <= _0x424807 && (!_0xf18157 || _0xf18157 >= _0x34e218)) {
            _0x47ee6e(_0x32435f.season);
          }
        }
        if (_0x4f9f3d && _0x4f9f3d.last) {
          _0x47ee6e(_0x4f9f3d.last.season);
        }
        if (_0x4f9f3d && _0x4f9f3d.next) {
          _0x47ee6e(_0x4f9f3d.next.season);
        }
        if (!_0xe40fcc.length && _0x328fd7.length) {
          const _0x501e56 = _0x328fd7.filter(_0x3c2e52 => !_0x3c2e52.airDate || _0x49a9ca(_0x3c2e52.airDate) <= _0x424807);
          _0x47ee6e((_0x501e56[_0x501e56.length - 1] || _0x328fd7[_0x328fd7.length - 1]).season);
        }
        const _0x2117a8 = await Promise.all(_0xe40fcc.slice(0, 3).map(_0x37f57a => this.getSeasonEpisodes(_0x925fa2, _0x37f57a)));
        let _0x179c4d = _0x2117a8.reduce((_0x2ada76, _0x397b8c) => _0x2ada76.concat(_0x397b8c || []), []).filter(_0x1638e4 => _0x1638e4.airDate && _0x1638e4.airDate.slice(0, 7) === _0x38e7bf);
        if (!_0x179c4d.length && _0x4f9f3d) {
          [_0x4f9f3d.last, _0x4f9f3d.next].forEach(_0x17d5d5 => {
            if (_0x17d5d5 && _0x17d5d5.airDate && _0x17d5d5.airDate.slice(0, 7) === _0x38e7bf) {
              _0x179c4d.push({
                season: _0x17d5d5.season,
                episode: _0x17d5d5.episode,
                airDate: _0x17d5d5.airDate,
                name: _0x17d5d5.name || "",
                overview: _0x17d5d5.overview || "",
                runtime: Number(_0x17d5d5.runtime) || 0,
                stillPath: _0x17d5d5.stillPath || ""
              });
            }
          });
        }
        const _0x5ea356 = new Set();
        _0x179c4d = _0x179c4d.filter(_0x2f9bf5 => {
          const _0x45e6cf = _0x2f9bf5.airDate + ":" + _0x2f9bf5.season + ":" + _0x2f9bf5.episode;
          if (_0x5ea356.has(_0x45e6cf)) {
            return false;
          }
          _0x5ea356.add(_0x45e6cf);
          return true;
        }).sort((_0x3f767f, _0x214f3a) => _0x3f767f.airDate.localeCompare(_0x214f3a.airDate) || _0x37d64d(_0x3f767f, _0x214f3a));
        return {
          tmdbId: String(_0x925fa2),
          monthKey: _0x38e7bf,
          episodes: _0x179c4d
        };
      })().finally(() => _0x247b23.delete(_0x8c44e3));
      _0x247b23.set(_0x8c44e3, _0x2daf84);
      return _0x2daf84;
    },
    evaluate(_0x53ba9f, _0x1f4dc5, _0x480c65) {
      const _0x3c5ea1 = _0x1f4dc5 && _0x1f4dc5.last;
      if (_0x3c5ea1 && _0x53ba9f && _0x37d64d(_0x53ba9f, _0x3c5ea1) >= 0) {
        return "completed";
      }
      if (!_0x3c5ea1) {
        if (_0x480c65) {
          return "inLibrary";
        }
        return "missing";
      }
      if (!_0x480c65) {
        return "missing";
      }
      if (_0x37d64d(_0x480c65, _0x3c5ea1) >= 0) {
        return "fresh";
      }
      if (_0x53ba9f && _0x37d64d(_0x53ba9f, _0x480c65) < 0 && _0x37d64d(_0x480c65, _0x3c5ea1) < 0) {
        return "partial";
      }
      return "behind";
    },
    async getTmdbLogo(_0x3e2753) {
      if (!_0x3e2753) {
        return "";
      }
      const _0x1d00c8 = "polaris_logo_" + _0x3e2753;
      const _0x5c3ed2 = _0x35aa2b(_0x1d00c8, null);
      if (_0x5c3ed2 && _0x5c3ed2._ts && Date.now() - _0x5c3ed2._ts < _0x368645) {
        return _0x5c3ed2.url || "";
      }
      try {
        if (typeof window.tmdbFetch !== "function") {
          return "";
        }
        const _0x2705f1 = await _0x517370();
        const _0x53ee61 = "/tv/" + _0x3e2753 + "/images?include_image_language=zh,en,null" + (_0x2705f1 ? "&api_key=" + _0x2705f1 : "");
        const _0x530285 = await window.tmdbFetch(_0x53ee61);
        if (!_0x530285 || !_0x530285.ok) {
          if (_0x530285 && _0x530285.status === 404 && _0x2705f1) {
            _0x46c038(_0x1d00c8, {
              _ts: Date.now(),
              url: ""
            });
          }
          return "";
        }
        const _0x3b245a = await _0x530285.json();
        const _0x382e1f = _0x3b245a && _0x3b245a.logos || [];
        let _0x518ff7 = _0x382e1f.find(_0x5be602 => _0x5be602 && _0x5be602.iso_639_1 === "zh") || _0x382e1f.find(_0x33df44 => _0x33df44 && _0x33df44.iso_639_1 === "en") || _0x382e1f[0];
        const _0x40d4f4 = window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.img || "https://image.tmdb.org/t/p";
        const _0x515a84 = _0x518ff7 && _0x518ff7.file_path ? _0x40d4f4 + "/w500" + _0x518ff7.file_path : "";
        _0x46c038(_0x1d00c8, {
          _ts: Date.now(),
          url: _0x515a84
        });
        return _0x515a84;
      } catch (_0x1b8409) {
        return "";
      }
    }
  };
  const _0xf4e055 = {
    ended: 1,
    canceled: 1,
    cancelled: 1
  };
  function _0x1a4d66(_0x1d0df5, _0x2494db) {
    const _0x510389 = _0x1d0df5 && _0x1d0df5.last;
    const _0x52914f = _0x1d0df5 && _0x1d0df5.next;
    if (_0x52914f && _0x52914f.airDate && _0x49a9ca(_0x52914f.airDate) >= _0x2494db) {
      return {
        kind: "upcoming",
        episode: _0x52914f,
        airDate: _0x49a9ca(_0x52914f.airDate)
      };
    }
    if (_0x510389 && _0x510389.airDate) {
      return {
        kind: "aired",
        episode: _0x510389,
        airDate: _0x49a9ca(_0x510389.airDate)
      };
    }
    if (_0x52914f && _0x52914f.airDate) {
      return {
        kind: "upcoming",
        episode: _0x52914f,
        airDate: _0x49a9ca(_0x52914f.airDate)
      };
    }
    return {
      kind: "unaired",
      episode: null,
      airDate: ""
    };
  }
  function _0x4e0b42(_0x15bcca, _0x3ef3c2) {
    if (!_0x15bcca || !_0x15bcca.last) {
      return false;
    }
    const _0x1d5cfc = _0x49a9ca(_0x3ef3c2 || new Date());
    const _0x31fa4d = _0x15bcca.last;
    const _0x8afd63 = _0x49a9ca(_0x31fa4d.airDate || "");
    const _0x1243f6 = Number(_0x31fa4d.season) || 0;
    const _0x393521 = Number(_0x31fa4d.episode) || 0;
    if (!_0x1d5cfc || !_0x8afd63 || _0x8afd63 > _0x1d5cfc || _0x1243f6 < 1 || _0x393521 < 1) {
      return false;
    }
    const _0x1f86bf = _0x49a9ca(_0x15bcca.next && _0x15bcca.next.airDate || "");
    if (_0x1f86bf && _0x1f86bf >= _0x1d5cfc) {
      return false;
    }
    const _0x28225b = Array.isArray(_0x15bcca.seasons) ? _0x15bcca.seasons : [];
    const _0x283b7a = _0x28225b.find(_0x3def8d => Number(_0x3def8d && _0x3def8d.season) === _0x1243f6);
    const _0x3a67c7 = Number(_0x283b7a && _0x283b7a.episodeCount) || 0;
    if (_0x3a67c7 < 1 || _0x393521 < _0x3a67c7) {
      return false;
    }
    const _0x457782 = _0x28225b.some(_0x3b870b => {
      if (Number(_0x3b870b && _0x3b870b.season) <= _0x1243f6) {
        return false;
      }
      const _0x57e664 = _0x49a9ca(_0x3b870b && _0x3b870b.airDate || "");
      return !!_0x57e664 && _0x57e664 >= _0x1d5cfc;
    });
    return !_0x457782;
  }
  function _0x1ce89a(_0x231549, _0x4d863a, _0x4cd07f) {
    const _0x3ead8a = String(_0x4d863a && _0x4d863a.status || "").trim().toLowerCase();
    if (_0x231549 === "upcoming") {
      return "待更新";
    }
    if (_0x231549 === "unaired") {
      return "待上映";
    }
    if (_0xf4e055[_0x3ead8a] || _0x4e0b42(_0x4d863a, _0x4cd07f)) {
      return "已完结";
    }
    return "待排期";
  }
  const _0xb530a9 = {
    _version: 0,
    _snapshot: {
      version: 0,
      generatedAt: 0,
      loading: false,
      items: [],
      groups: []
    },
    _normalizeEntry(_0x4810ee, _0x238709, _0x2c13a5) {
      _0x4810ee = _0x4810ee || {};
      const _0x4982e7 = _0x4810ee.show || {};
      const _0x51f92f = _0x4810ee.tmdb || null;
      const _0x448896 = _0x51f92f && _0x51f92f.last;
      const _0x8bd9bc = _0x51f92f && _0x51f92f.next;
      const _0x169cb0 = _0x1a4d66(_0x51f92f, _0x2c13a5);
      const _0x36edca = _0x169cb0.episode;
      const _0x5cfeef = _0x169cb0.kind === "upcoming" ? "upcoming" : _0x169cb0.kind === "aired" ? "aired" : "";
      const _0x1555fa = _0x169cb0.airDate;
      const _0xb846b6 = _0x4810ee.userProg || null;
      const _0xe75027 = _0x51f92f ? _0x3315a8.evaluate(_0xb846b6, _0x51f92f, null) : "loading";
      let _0x145abd = "追剧中";
      if (_0x51f92f) {
        const _0xd9c62f = _0x1ce89a(_0x169cb0.kind, _0x51f92f, _0x2c13a5);
        let _0x37707a = "";
        if (_0xe75027 === "completed") {
          _0x37707a = "已追完";
        } else if (_0xb846b6 && _0x448896) {
          _0x37707a = "落后";
        }
        _0x145abd = _0x37707a ? _0xd9c62f + " · " + _0x37707a : _0xd9c62f;
      }
      return {
        index: _0x238709,
        tmdbId: String(_0x4982e7.tmdbId || ""),
        title: _0x4982e7.title || _0x51f92f && _0x51f92f.name || "",
        posterPath: _0x4982e7.posterPath || _0x51f92f && _0x51f92f.posterPath || "",
        backdropPath: _0x4982e7.backdropPath || _0x51f92f && _0x51f92f.backdropPath || "",
        mediaType: "tv",
        firstAirDate: _0x4982e7.firstAirDate || _0x51f92f && _0x51f92f.firstAirDate || "",
        addedAt: Number(_0x4982e7.addedAt) || 0,
        watchedSeason: _0x4982e7.watchedSeason || 0,
        watchedUpTo: _0x4982e7.watchedUpTo || 0,
        show: _0x4982e7,
        tmdb: _0x51f92f,
        userProg: _0xb846b6,
        status: _0xe75027,
        statusLabel: _0x145abd,
        schedKind: _0x169cb0.kind,
        schedLabel: _0x51f92f ? _0x1ce89a(_0x169cb0.kind, _0x51f92f, _0x2c13a5) : "",
        tmdbStatus: _0x51f92f && _0x51f92f.status || "",
        last: _0x448896,
        next: _0x8bd9bc,
        scheduleEpisode: _0x36edca,
        scheduleKind: _0x5cfeef,
        airDate: _0x1555fa,
        episodeText: _0x36edca ? _0x372151(_0x36edca.season, _0x36edca.episode) : "",
        calendarMonth: _0x323de5(_0x1555fa || _0x2c13a5),
        loading: !!_0x4810ee._loading
      };
    },
    publish(_0x4d4e09, _0x4b9c11) {
      const _0x4d9528 = _0x49a9ca(new Date());
      const _0x10df3f = (_0x4d4e09 || []).map((_0x573d42, _0x3f52ec) => this._normalizeEntry(_0x573d42, _0x3f52ec, _0x4d9528));
      _0x10df3f.sort((_0x2e8894, _0x11b2e1) => {
        if (!!_0x2e8894.airDate !== !!_0x11b2e1.airDate) {
          if (_0x2e8894.airDate) {
            return -1;
          } else {
            return 1;
          }
        }
        if (_0x2e8894.airDate !== _0x11b2e1.airDate) {
          return (_0x2e8894.airDate || "").localeCompare(_0x11b2e1.airDate || "");
        }
        const _0xe7186e = (_0x2e8894.title || "").localeCompare(_0x11b2e1.title || "", "zh-CN");
        return _0xe7186e || _0x2e8894.index - _0x11b2e1.index;
      });
      const _0x581b58 = {};
      _0x10df3f.forEach(_0x14b67b => {
        const _0x3f96e1 = _0x14b67b.airDate || "";
        (_0x581b58[_0x3f96e1] ||= []).push(_0x14b67b);
      });
      const _0x4ea538 = Object.keys(_0x581b58).sort((_0x5bbfad, _0x4f5ea0) => {
        if (!_0x5bbfad) {
          return 1;
        }
        if (!_0x4f5ea0) {
          return -1;
        }
        return _0x5bbfad.localeCompare(_0x4f5ea0);
      });
      const _0xa7a109 = _0x4ea538.map(_0x3be7d2 => Object.assign(_0x474a3a(_0x3be7d2), {
        key: _0x3be7d2 || "unscheduled",
        items: _0x581b58[_0x3be7d2]
      }));
      this._snapshot = {
        version: ++this._version,
        generatedAt: Date.now(),
        loading: !!_0x4b9c11,
        todayKey: _0x4d9528,
        items: _0x10df3f,
        groups: _0xa7a109
      };
      try {
        window.dispatchEvent(new CustomEvent("polaris-tracking-schedule-updated", {
          detail: this._snapshot
        }));
      } catch (_0x81a904) {}
      return this._snapshot;
    },
    getSnapshot() {
      return this._snapshot;
    },
    seedCalendar(_0x3d58ad, _0xd16139) {
      _0x3d58ad = _0x3d58ad || {};
      const _0x531d82 = _0xd16139 || _0x3d58ad.calendarMonth || _0x323de5(new Date());
      const _0x32b9c1 = [];
      const _0x350c55 = new Set();
      [_0x3d58ad.last, _0x3d58ad.next].forEach(_0x4dea73 => {
        if (!_0x4dea73 || !_0x4dea73.airDate || _0x4dea73.airDate.slice(0, 7) !== _0x531d82) {
          return;
        }
        const _0x3d7100 = _0x4dea73.airDate + ":" + _0x4dea73.season + ":" + _0x4dea73.episode;
        if (_0x350c55.has(_0x3d7100)) {
          return;
        }
        _0x350c55.add(_0x3d7100);
        _0x32b9c1.push({
          season: _0x4dea73.season,
          episode: _0x4dea73.episode,
          airDate: _0x4dea73.airDate,
          name: _0x4dea73.name || "",
          overview: _0x4dea73.overview || "",
          runtime: Number(_0x4dea73.runtime) || 0,
          stillPath: _0x4dea73.stillPath || ""
        });
      });
      return {
        tmdbId: _0x3d58ad.tmdbId || "",
        monthKey: _0x531d82,
        episodes: _0x32b9c1
      };
    },
    async getWeekEvents(_0x17cbe2) {
      const _0x551f59 = _0x37c783(_0x17cbe2 || new Date());
      const _0x157de4 = _0x49a9ca(_0x551f59);
      const _0x80053b = _0x49a9ca(_0xe24fbd(_0x551f59, 6));
      const _0x47b73a = new Set();
      for (let _0x413c8b = 0; _0x413c8b < 7; _0x413c8b++) {
        _0x47b73a.add(_0x323de5(_0xe24fbd(_0x551f59, _0x413c8b)));
      }
      const _0x1cd5ea = this._snapshot.items.slice();
      const _0x402acc = [];
      _0x1cd5ea.forEach(_0x2c7b16 => {
        if (!_0x2c7b16.tmdbId) {
          return;
        }
        _0x47b73a.forEach(_0x419eb8 => _0x402acc.push(_0x3315a8.getMonthCalendar(_0x2c7b16.tmdbId, _0x419eb8).then(_0x45f4a9 => ({
          item: _0x2c7b16,
          calendar: _0x45f4a9
        }))));
      });
      const _0x12ecba = await Promise.allSettled(_0x402acc);
      const _0x49e510 = [];
      const _0x3425bd = new Set();
      const _0x598d88 = (_0x4a9346, _0x393163) => {
        if (!_0x393163 || !_0x393163.airDate || _0x393163.airDate < _0x157de4 || _0x393163.airDate > _0x80053b) {
          return;
        }
        const _0x4bda14 = [_0x4a9346.tmdbId, _0x393163.airDate, _0x393163.season, _0x393163.episode].join(":");
        if (_0x3425bd.has(_0x4bda14)) {
          return;
        }
        _0x3425bd.add(_0x4bda14);
        _0x49e510.push({
          tmdbId: _0x4a9346.tmdbId,
          airDate: _0x393163.airDate,
          season: Number(_0x393163.season) || 0,
          episode: Number(_0x393163.episode) || 0,
          name: _0x393163.name || "",
          overview: _0x393163.overview || "",
          runtime: Number(_0x393163.runtime) || 0,
          stillPath: _0x393163.stillPath || "",
          item: _0x4a9346
        });
      };
      _0x12ecba.forEach(_0xb8dd1a => {
        if (_0xb8dd1a.status !== "fulfilled" || !_0xb8dd1a.value) {
          return;
        }
        (_0xb8dd1a.value.calendar.episodes || []).forEach(_0x4035f0 => _0x598d88(_0xb8dd1a.value.item, _0x4035f0));
      });
      _0x1cd5ea.forEach(_0x1f927f => _0x598d88(_0x1f927f, _0x1f927f.scheduleEpisode));
      _0x49e510.sort((_0xceb92a, _0x3033e5) => {
        const _0x465383 = _0xceb92a.airDate.localeCompare(_0x3033e5.airDate);
        if (_0x465383) {
          return _0x465383;
        }
        const _0x313fd4 = (_0xceb92a.item.title || "").localeCompare(_0x3033e5.item.title || "", "zh-CN");
        return _0x313fd4 || _0x37d64d(_0xceb92a, _0x3033e5);
      });
      const _0x21b587 = {};
      _0x49e510.forEach(_0x2083ed => {
        (_0x21b587[_0x2083ed.airDate] ||= []).push(_0x2083ed);
      });
      const _0x191073 = [];
      for (let _0x37fac1 = 0; _0x37fac1 < 7; _0x37fac1++) {
        const _0x494e51 = _0x49a9ca(_0xe24fbd(_0x551f59, _0x37fac1));
        _0x191073.push(Object.assign(_0x474a3a(_0x494e51), {
          events: _0x21b587[_0x494e51] || []
        }));
      }
      return {
        weekStart: _0x157de4,
        weekEnd: _0x80053b,
        days: _0x191073,
        events: _0x49e510
      };
    }
  };
  function _0x66c5b0(_0x3fc40e, _0xa73222) {
    const _0x5d57fa = new AbortController();
    let _0x266546 = null;
    if (_0x3fc40e) {
      if (_0x3fc40e.aborted) {
        _0x5d57fa.abort();
      } else {
        _0x3fc40e.addEventListener("abort", () => _0x5d57fa.abort(), {
          once: true
        });
      }
    }
    if (!_0x5d57fa.signal.aborted && Number(_0xa73222) > 0) {
      _0x266546 = setTimeout(() => _0x5d57fa.abort(), Number(_0xa73222));
      _0x5d57fa.signal.addEventListener("abort", () => clearTimeout(_0x266546), {
        once: true
      });
    }
    return _0x5d57fa.signal;
  }
  function _0x407244(_0x433158) {
    const _0x34c310 = [String(_0x433158 && _0x433158.type || "emby").toLowerCase(), String(_0x433158 && _0x433158.url || "").replace(/\/+$/, "").toLowerCase(), String(_0x433158 && (_0x433158.identityScope || _0x433158.userId) || ""), String(_0x433158 && _0x433158.accessToken || "")].join("|");
    let _0x349b56 = 2166136261;
    for (let _0x5df229 = 0; _0x5df229 < _0x34c310.length; _0x5df229++) {
      _0x349b56 ^= _0x34c310.charCodeAt(_0x5df229);
      _0x349b56 = Math.imul(_0x349b56, 16777619);
    }
    return (_0x349b56 >>> 0).toString(16);
  }
  const _0x1b543f = {
    getAll() {
      try {
        if (typeof window.getConnectedServersWithCache === "function") {
          return window.getConnectedServersWithCache() || [];
        }
      } catch (_0x511d5c) {}
      return [];
    },
    async queryOne(_0x3b3e8e, _0x581efc, _0x578cf0) {
      if (!_0x3b3e8e || !_0x3b3e8e.url || !_0x3b3e8e.accessToken || !_0x581efc) {
        return null;
      }
      const _0x5ba538 = String(_0x3b3e8e.url).replace(/\/+$/, "");
      const _0x10ecee = "polaris_lib_" + _0x407244(_0x3b3e8e) + "_" + _0x581efc.tmdbId;
      const _0x4f2c80 = !!_0x578cf0 && !!_0x578cf0.force;
      const _0xe1042e = _0x578cf0 && _0x578cf0.signal;
      const _0x51c419 = {
        priority: _0x578cf0 && _0x578cf0.priority || "normal",
        timeoutMs: Number(_0x578cf0 && _0x578cf0.timeoutMs) > 0 ? Number(_0x578cf0.timeoutMs) : 7000,
        retryTransient: false
      };
      const _0x298a94 = _0x4f2c80 ? null : _0x35aa2b(_0x10ecee, null);
      if (_0x298a94 && _0x298a94._ts) {
        const _0x2e90dc = Date.now() - _0x298a94._ts;
        const _0x196fc3 = _0x298a94.data ? _0x6d416f : 60000;
        if (_0x2e90dc < _0x196fc3) {
          return _0x298a94.data;
        }
      }
      const _0x30e243 = "[PolarisTracking][queryOne]";
      try {
        let _0x4141b6 = null;
        let _0x5e8485 = "";
        if (_0x581efc.tmdbId) {
          try {
            let _0x5267a4 = null;
            if (window.EmbyCompat && window.EmbyCompat.fetchItems) {
              try {
                _0x5267a4 = await window.EmbyCompat.fetchItems(_0x3b3e8e, {
                  AnyProviderIdEquals: "tmdb." + _0x581efc.tmdbId,
                  IncludeItemTypes: "Series",
                  Recursive: true,
                  Limit: 3
                }, {
                  signal: _0xe1042e,
                  polarisRequest: _0x51c419
                });
              } catch (_0x10b8d7) {
                if (_0xe1042e && _0xe1042e.aborted) {
                  throw _0x10b8d7;
                }
                _0x5267a4 = null;
              }
            }
            if (_0x5267a4 && _0x5267a4.Items && _0x5267a4.Items.length) {
              _0x4141b6 = _0x5267a4.Items[0].Id;
              _0x5e8485 = "tmdb-id";
            }
          } catch (_0xc8104d) {
            if (_0xe1042e && _0xe1042e.aborted) {
              throw _0xc8104d;
            }
            console.warn(_0x30e243, "策略1 TMDB ID 查询异常:", _0xc8104d.message || _0xc8104d, "→ 回退 searchTerm");
          }
        }
        if (!_0x4141b6 && _0x581efc.title) {
          try {
            let _0x4a3619 = null;
            if (window.EmbyCompat && window.EmbyCompat.fetchItems) {
              try {
                _0x4a3619 = await window.EmbyCompat.fetchItems(_0x3b3e8e, {
                  searchTerm: _0x581efc.title,
                  IncludeItemTypes: "Series",
                  Recursive: true,
                  Limit: 10
                }, {
                  signal: _0xe1042e,
                  polarisRequest: _0x51c419
                });
              } catch (_0x94f974) {
                if (_0xe1042e && _0xe1042e.aborted) {
                  throw _0x94f974;
                }
                _0x4a3619 = null;
              }
            }
            if (_0x4a3619) {
              const _0x210dde = _0x4a3619.Items || [];
              if (_0x210dde.length) {
                const _0x2ea574 = _0x210dde.find(_0x2cd2e4 => _0x2cd2e4.ProviderIds && String(_0x2cd2e4.ProviderIds.Tmdb) === String(_0x581efc.tmdbId));
                const _0x23b921 = _0x210dde.find(_0xf98ae8 => _0xf98ae8.Name === _0x581efc.title);
                _0x4141b6 = _0x2ea574 ? _0x2ea574.Id : _0x23b921 ? _0x23b921.Id : _0x210dde[0].Id;
                _0x5e8485 = _0x2ea574 ? "searchTerm+tmdb-match" : _0x23b921 ? "searchTerm+title-exact" : "searchTerm+first";
              } else {
                console.info(_0x30e243, "策略2 searchTerm 返回空数组,剧库可能没有此剧:", _0x581efc.title);
              }
            }
          } catch (_0x4b6877) {
            if (_0xe1042e && _0xe1042e.aborted) {
              throw _0x4b6877;
            }
            console.warn(_0x30e243, "策略2 searchTerm 异常:", _0x4b6877.message || _0x4b6877);
          }
        }
        if (!_0x4141b6) {
          _0x46c038(_0x10ecee, {
            _ts: Date.now(),
            data: null
          });
          console.info(_0x30e243, "✗ 未匹配:", _0x581efc.title, "@", _0x3b3e8e.name || _0x5ba538);
          return null;
        }
        const _0x10b846 = _0x5ba538 + "/Shows/" + encodeURIComponent(_0x4141b6) + "/Episodes?Fields=ParentIndexNumber,IndexNumber,PremiereDate&SortBy=ParentIndexNumber,IndexNumber&SortOrder=Descending&Limit=1&api_key=" + encodeURIComponent(_0x3b3e8e.accessToken);
        const _0x13ed39 = await (window.pwServerFetch || fetch)(_0x10b846, {
          signal: _0xe1042e,
          headers: {
            Accept: "application/json",
            "X-Emby-Token": _0x3b3e8e.accessToken
          },
          polarisRequest: _0x51c419
        });
        if (!_0x13ed39.ok) {
          _0x46c038(_0x10ecee, {
            _ts: Date.now(),
            data: null
          });
          console.warn(_0x30e243, "查集列表 HTTP", _0x13ed39.status, "seriesId=", _0x4141b6);
          return null;
        }
        const _0x9895b6 = await _0x13ed39.json();
        const _0x489e6f = _0x9895b6.Items || [];
        if (!_0x489e6f.length) {
          _0x46c038(_0x10ecee, {
            _ts: Date.now(),
            data: null
          });
          return null;
        }
        const _0x46552 = _0x489e6f[0];
        const _0x3b4d02 = {
          season: _0x46552.ParentIndexNumber || 0,
          episode: _0x46552.IndexNumber || 0
        };
        const _0x1a0928 = _0x3b4d02.episode > 0 ? _0x3b4d02 : null;
        _0x46c038(_0x10ecee, {
          _ts: Date.now(),
          data: _0x1a0928
        });
        if (_0x1a0928) {
          console.info(_0x30e243, "✓ 命中:", _0x581efc.title, "@", _0x3b3e8e.name || _0x5ba538, "S" + _0x3b4d02.season + "E" + _0x3b4d02.episode, "策略=" + _0x5e8485);
        }
        return _0x1a0928;
      } catch (_0x124a63) {
        if (_0xe1042e && _0xe1042e.aborted) {
          return null;
        }
        console.warn(_0x30e243, "总异常:", _0x124a63.message || _0x124a63);
        return null;
      }
    },
    async queryAll(_0x56c560, _0x13d4e4) {
      const _0x1b694d = this.getAll().filter(_0x8d34b1 => {
        const _0x45efd5 = String(_0x8d34b1 && _0x8d34b1.type || "emby").toLowerCase();
        return _0x8d34b1 && _0x8d34b1.url && _0x8d34b1.accessToken && _0x45efd5 !== "plex" && _0x45efd5 !== "feiniu";
      }).sort((_0x14ae61, _0x500524) => {
        return Number(!!_0x500524.isPrimary) - Number(!!_0x14ae61.isPrimary);
      });
      if (!_0x1b694d.length) {
        return [];
      }
      const _0x1a6da7 = window.PolarisMediaRequestCoordinator;
      const _0xf7e896 = _0x1a6da7 && typeof _0x1a6da7.replaceScope === "function" ? _0x1a6da7.replaceScope("tracking-library-match") : null;
      const _0x310778 = _0xf7e896 ? null : new AbortController();
      const _0x2665c8 = _0xf7e896 ? _0xf7e896.signal : _0x310778.signal;
      const _0x28dc9c = _0x66c5b0(_0x2665c8, 12000);
      try {
        const _0x5035fc = _0x1b694d.map((_0x596dcf, _0x1dfe74) => this.queryOne(_0x596dcf, _0x56c560, Object.assign({}, _0x13d4e4 || {}, {
          signal: _0x28dc9c,
          priority: _0x1dfe74 === 0 ? "foreground" : "background",
          timeoutMs: 7000
        })).then(_0xe026f2 => ({
          server: _0x596dcf,
          c: _0xe026f2
        })).catch(() => ({
          server: _0x596dcf,
          c: null
        })));
        const _0x110e6b = await Promise.allSettled(_0x5035fc);
        if (_0x2665c8.aborted) {
          return [];
        }
        return _0x110e6b.map((_0x356d1c, _0x118da6) => _0x356d1c.status === "fulfilled" ? _0x356d1c.value : {
          server: _0x1b694d[_0x118da6],
          c: null
        });
      } finally {
        if (_0xf7e896) {
          _0xf7e896.release();
        }
      }
    },
    invalidateOne(_0x13a7fe, _0x449433) {
      try {
        const _0x4cab54 = _0x13a7fe && typeof _0x13a7fe === "object" ? _0x13a7fe : this.getAll().find(_0x460182 => _0x460182 && _0x460182.id != null && _0x460182.id === _0x13a7fe);
        const _0x4d064f = _0x4cab54 ? _0x407244(_0x4cab54) : String(_0x13a7fe || "");
        localStorage.removeItem("polaris_lib_" + _0x4d064f + "_" + _0x449433);
      } catch (_0x12d260) {}
    },
    invalidateAll(_0x37e6d3) {
      const _0x409dc0 = this.getAll();
      _0x409dc0.forEach(_0x228d38 => this.invalidateOne(_0x228d38, _0x37e6d3));
    }
  };
  const _0x221c94 = {
    _generation: 0,
    _logoInflight: new Map(),
    _panel: {
      activeTmdbId: "",
      calendarRequest: 0,
      monthOffset: 0,
      monthAnchorId: ""
    },
    async refreshAll(_0x424410) {
      const _0xf804ec = !!_0x424410 && !!_0x424410.force;
      const _0x193b8a = ++this._generation;
      const _0x35cd77 = _0x4f7a03.getAll();
      if (!_0x35cd77.length) {
        _0xb530a9.publish([], false);
        this._renderEmpty();
        return _0xb530a9.getSnapshot();
      }
      if (_0xf804ec) {
        _0x35cd77.forEach(_0x459bfa => {
          try {
            _0x1b543f.invalidateAll(_0x459bfa.tmdbId);
          } catch (_0x29ffef) {}
        });
      }
      const _0x547c19 = _0x35cd77.map(_0x1aad81 => ({
        show: _0x1aad81,
        tmdb: null,
        userProg: null,
        _loading: true
      }));
      this._renderSchedule(_0xb530a9.publish(_0x547c19, true));
      this._showSchedule();
      const _0x389d08 = _0x547c19.slice();
      const _0x1c9c8e = _0x35cd77.map((_0x50f389, _0x52ab7e) => Promise.resolve().then(async () => {
        try {
          const _0x38bcca = await _0x3315a8.getTmdbLatest(_0x50f389.tmdbId, {
            force: _0xf804ec
          });
          const _0x408659 = _0x3315a8.getUserProgress(_0x50f389.tmdbId, _0x50f389.title);
          _0x389d08[_0x52ab7e] = {
            show: _0x50f389,
            tmdb: _0x38bcca,
            userProg: _0x408659,
            _loading: false
          };
        } catch (_0x318f65) {
          console.warn("[PolarisTracking] 单条 TMDB 增强失败:", _0x50f389.tmdbId, _0x318f65);
          _0x389d08[_0x52ab7e] = {
            show: _0x50f389,
            tmdb: null,
            userProg: _0x3315a8.getUserProgress(_0x50f389.tmdbId, _0x50f389.title),
            _loading: false
          };
        }
        if (_0x193b8a === this._generation) {
          this._renderSchedule(_0xb530a9.publish(_0x389d08, true));
        }
      }));
      await Promise.allSettled(_0x1c9c8e);
      if (_0x193b8a !== this._generation) {
        return _0xb530a9.getSnapshot();
      }
      const _0x45b027 = _0xb530a9.publish(_0x389d08, false);
      this._renderSchedule(_0x45b027);
      return _0x45b027;
    },
    _showSchedule() {
      const _0x3362db = document.getElementById("polarisTrackSchedule");
      if (_0x3362db) {
        _0x3362db.style.display = "";
      }
      const _0x48eb38 = document.getElementById("polarisTrackEmpty");
      if (_0x48eb38) {
        _0x48eb38.style.display = "none";
      }
      const _0x19e1a1 = document.getElementById("v10TrackingEntryBtn");
      if (_0x19e1a1) {
        _0x19e1a1.style.display = "";
      }
    },
    _renderEmpty() {
      this._panel.activeTmdbId = "";
      this._panel.calendarRequest++;
      const _0x5262e6 = document.getElementById("polarisTrackSchedule");
      if (_0x5262e6) {
        _0x5262e6.style.display = "none";
      }
      const _0x57a744 = document.getElementById("polarisTrackEmpty");
      if (_0x57a744) {
        _0x57a744.style.display = "";
      }
      const _0x58c00c = document.getElementById("v10TrackingEntryBtn");
      if (_0x58c00c) {
        _0x58c00c.style.display = "";
      }
    },
    _renderSchedule(_0x492c90) {
      const _0x39aa56 = document.getElementById("polarisTrackSchedule");
      if (!_0x39aa56) {
        return;
      }
      this._renderShowStage(_0x492c90);
    },
    _imageUrl(_0xf07848, _0x1cc769) {
      _0xf07848 = String(_0xf07848 || "");
      if (!_0xf07848) {
        return "";
      }
      if (_0xf07848.indexOf("//") === 0) {
        return "https:" + _0xf07848;
      }
      if (/^(?:https?:|data:|blob:|file:)/i.test(_0xf07848)) {
        return _0xf07848;
      }
      const _0x36ddc5 = window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.img || "https://image.tmdb.org/t/p";
      return _0x36ddc5 + "/" + (_0x1cc769 || "w342") + _0xf07848;
    },
    _resolveActiveShow(_0x2cd1c0) {
      const _0x58aa11 = _0x2cd1c0 && Array.isArray(_0x2cd1c0.items) ? _0x2cd1c0.items : [];
      if (!_0x58aa11.length) {
        this._panel.activeTmdbId = "";
        return {
          shows: _0x58aa11,
          current: null,
          index: -1
        };
      }
      let _0x570b07 = _0x58aa11.findIndex(_0x2069c8 => String(_0x2069c8.tmdbId || "") === this._panel.activeTmdbId);
      if (_0x570b07 < 0) {
        _0x570b07 = 0;
      }
      const _0x376e6e = _0x58aa11[_0x570b07];
      this._panel.activeTmdbId = String(_0x376e6e.tmdbId || "");
      return {
        shows: _0x58aa11,
        current: _0x376e6e,
        index: _0x570b07
      };
    },
    _navArrowHtml(_0xbc5c4e, _0x7eb2a5, _0x53c54d) {
      const _0x13d9e0 = _0x7eb2a5 === "prev" ? -1 : 1;
      const _0x130f1c = _0x7eb2a5 === "prev" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6";
      const _0x553201 = _0xbc5c4e === "month" ? "data-track-month-shift" : "data-track-show-shift";
      return "<button type='button' class='track-nav-arrow track-nav-arrow--" + _0x7eb2a5 + " track-nav-arrow--" + _0xbc5c4e + "' " + _0x553201 + "='" + _0x13d9e0 + "' aria-label='" + _0x427100(_0x53c54d) + "'>" + ("<svg viewBox='0 0 24 24' aria-hidden='true' focusable='false'><path d='" + _0x130f1c + "'></path></svg>") + "</button>";
    },
    _showArrowHtml(_0x371fab, _0x4cafca) {
      const _0x49b9fb = _0x4cafca === "prev" ? "上一部" : "下一部";
      return this._navArrowHtml("show", _0x4cafca, _0x49b9fb + (_0x371fab && _0x371fab.title ? "：" + _0x371fab.title : ""));
    },
    _monthArrowHtml(_0x45326d) {
      return this._navArrowHtml("month", _0x45326d, _0x45326d === "prev" ? "上个月" : "下个月");
    },
    _renderShowStage(_0x7517fc) {
      const _0x1e9d12 = document.getElementById("polarisTrackShowStage");
      if (!_0x1e9d12) {
        return;
      }
      _0x1eccf0(_0x1e9d12);
      const _0x3998ac = this._resolveActiveShow(_0x7517fc);
      if (!_0x3998ac.current) {
        this._panel.calendarRequest++;
        _0x1e9d12.innerHTML = "";
        return;
      }
      const {
        shows: _0x57da38,
        current: _0x15f031,
        index: _0x3f8072
      } = _0x3998ac;
      const _0x406ecd = _0x15f031.airDate || _0x7517fc.todayKey || _0x49a9ca(new Date());
      const _0x3b70e5 = String(_0x15f031.tmdbId || "");
      if (this._panel.monthAnchorId !== _0x3b70e5) {
        this._panel.monthAnchorId = _0x3b70e5;
        this._panel.monthOffset = 0;
      }
      const _0x5de2f8 = _0x15f031.calendarMonth || _0x323de5(_0x406ecd);
      const _0x4cc7bf = _0x3050b7(_0x5de2f8, this._panel.monthOffset);
      const _0x549839 = _0xb530a9.seedCalendar(_0x15f031, _0x4cc7bf);
      const _0x135207 = this._imageUrl(_0x15f031.backdropPath || _0x15f031.posterPath, "w780");
      const _0x484766 = _0x3ed6e2(_0x15f031.scheduleEpisode ? [_0x15f031.scheduleEpisode] : []);
      const _0x21d1e4 = _0x474a3a(_0x15f031.airDate);
      const _0x3d39f4 = _0x15f031.airDate ? _0x21d1e4.weekday + " " + _0x21d1e4.dateText + (_0x21d1e4.relative ? " · " + _0x21d1e4.relative : "") : _0x15f031.schedLabel || "待上映";
      const _0x3fe7b7 = ++this._panel.calendarRequest;
      const _0x409079 = _0x57da38.length > 1;
      let _0x4ea5cc = "<article class='track-calendar-card' data-tmdb='" + _0x427100(_0x15f031.tmdbId) + "' data-title='" + _0x427100(_0x15f031.title) + "' data-poster='" + _0x427100(_0x15f031.posterPath) + "'>";
      _0x4ea5cc += "<header class='track-calendar-summary'>" + (_0x409079 ? this._showArrowHtml(_0x57da38[(_0x3f8072 - 1 + _0x57da38.length) % _0x57da38.length], "prev") : "") + ("<span class='track-calendar-poster'>" + (_0x135207 ? "<img src='" + _0x427100(_0x135207) + "' alt=''>" : "") + "</span>") + ("<span class='track-calendar-copy'><b class='track-calendar-title' data-track-logo='" + _0x427100(_0x15f031.tmdbId) + "'>" + _0x427100(_0x15f031.title) + "</b>") + ("<span>" + _0x427100(_0x15f031.statusLabel || "追剧中") + (_0x484766 ? " · 第" + _0x427100(_0x484766) + "集" : "") + "</span>") + ("<small>" + _0x427100(_0x3d39f4) + "</small></span>") + (_0x409079 ? this._showArrowHtml(_0x57da38[(_0x3f8072 + 1) % _0x57da38.length], "next") : "") + "</header><div class='track-calendar-monthwrap'>" + this._monthArrowHtml("prev") + ("<div class='track-calendar-month' data-calendar-key='" + _0x427100(_0x15f031.tmdbId + ":" + _0x4cc7bf) + "'>" + _0x5e7d72(_0x549839, {
        selectedDate: _0x406ecd
      }) + "</div>") + this._monthArrowHtml("next") + "<div class='track-calendar-foot'><button type='button' class='track-cal-libtoggle' data-track-libtoggle='1' title='查看库' aria-label='查看媒体库资源状态'><svg viewBox='0 0 24 24' aria-hidden='true' focusable='false'><polyline points='6 9 12 15 18 9'></polyline></svg></button></div></div></article>";
      _0x1e9d12.innerHTML = _0x4ea5cc;
      this._hydratePanelLogos(_0x1e9d12);
      try {
        const _0x23fcde = _0x1e9d12.querySelector(".track-calendar-month .pw-track-month");
        if (_0x23fcde) {
          _0x4c9688(_0x23fcde, _0x15f031.tmdbId + ":" + _0x4cc7bf);
        }
      } catch (_0x374982) {}
      this._hydratePanelCalendar(_0x15f031, _0x4cc7bf, _0x406ecd, _0x3fe7b7);
    },
    _libov: {
      token: 0,
      tmdbId: ""
    },
    _libovSrvCardHtml(_0x52a4e5, _0x1e1529) {
      const _0x4ebfd1 = String(_0x52a4e5 && _0x52a4e5.url || "").replace(/\/+$/, "").trim();
      let _0x312f90 = "";
      try {
        if (typeof CinemaOSLogin !== "undefined" && CinemaOSLogin && typeof CinemaOSLogin.getServerCustomIcon === "function") {
          _0x312f90 = CinemaOSLogin.getServerCustomIcon(_0x4ebfd1) || "";
        }
      } catch (_0x46580f) {
        _0x312f90 = "";
      }
      const _0x1b6435 = typeof window.svgForServerType === "function" ? window.svgForServerType(_0x52a4e5 && _0x52a4e5.type || "emby") : "";
      const _0x1db66e = _0x312f90 ? "<span class=\"pw-wt-srv-avatar has-image\" style=\"background-image:url('" + String(_0x312f90).replace(/'/g, "\\'") + "')\">" + _0x1b6435 + "</span>" : "<span class=\"pw-wt-srv-avatar\">" + _0x1b6435 + "</span>";
      let _0x3fee43 = "";
      try {
        const _0xcb3b58 = window.LibNavServerLastSeen && window.LibNavServerLastSeen.get ? window.LibNavServerLastSeen.get(_0x4ebfd1) : null;
        if (_0xcb3b58 && window.LibNavServerLastSeen.formatRelative) {
          _0x3fee43 = "<span class=\"pw-wt-srv-ago\">" + _0x427100(window.LibNavServerLastSeen.formatRelative(_0xcb3b58)) + "</span>";
        }
      } catch (_0x56d11f) {
        _0x3fee43 = "";
      }
      return "<div class=\"pw-wt-srv-card\" data-srv-url=\"" + _0x427100(_0x4ebfd1) + "\">" + _0x3fee43 + _0x1db66e + ("<div class=\"pw-wt-srv-name\">" + _0x427100(_0x52a4e5 && _0x52a4e5.name || "服务器") + "</div>") + ("<div class=\"pw-wt-srv-count\">" + _0x427100(_0x1e1529 || "") + "</div></div>");
    },
    toggleLibOverlay() {
      const _0x479179 = document.querySelector("#polarisTrackShowStage .track-calendar-card");
      if (!_0x479179) {
        return;
      }
      if (_0x479179.classList.contains("is-libov-open")) {
        this.closeLibOverlay();
        return;
      }
      const _0x4857a7 = _0x479179.getAttribute("data-tmdb") || "";
      const _0x39dab5 = _0x479179.getAttribute("data-title") || "";
      if (!_0x4857a7) {
        return;
      }
      let _0x3d16a2 = _0x479179.querySelector(".pw-wt-libov");
      if (!_0x3d16a2) {
        _0x3d16a2 = document.createElement("div");
        _0x3d16a2.className = "pw-wt-libov";
        _0x3d16a2.addEventListener("click", _0x4344f1 => {
          _0x4344f1.preventDefault();
          _0x4344f1.stopPropagation();
          if (_0x4344f1.target && _0x4344f1.target.closest && _0x4344f1.target.closest(".pw-wt-libov-close")) {
            this.closeLibOverlay();
          }
        });
        _0x479179.appendChild(_0x3d16a2);
      }
      this._renderLibOverlay(_0x3d16a2, _0x4857a7, _0x39dab5);
      _0x3d16a2.offsetHeight;
      _0x479179.classList.add("is-libov-open");
    },
    closeLibOverlay() {
      document.querySelectorAll("#polarisTrackShowStage .track-calendar-card.is-libov-open").forEach(_0x48f96e => _0x48f96e.classList.remove("is-libov-open"));
      this._libov.tmdbId = "";
      this._libov.token++;
      try {
        if (window.PolarisMediaRequestCoordinator) {
          window.PolarisMediaRequestCoordinator.cancelScope("tracking-library-match");
        }
      } catch (_0x40a55d) {}
    },
    _renderLibOverlay(_0x57021b, _0x26163f, _0x2c9c37) {
      const _0x57714d = ++this._libov.token;
      this._libov.tmdbId = String(_0x26163f);
      const _0x1664a7 = () => _0x57714d === this._libov.token && this._libov.tmdbId === String(_0x26163f) && _0x57021b.isConnected;
      const _0x5471d2 = "<button type=\"button\" class=\"pw-wt-libov-close\" title=\"收起\" aria-label=\"收起\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><polyline points=\"6 15 12 9 18 15\"></polyline></svg></button>";
      let _0x20b901 = [];
      try {
        _0x20b901 = _0x1b543f.getAll() || [];
      } catch (_0x100dfe) {
        _0x20b901 = [];
      }
      try {
        if (window.LibNavServerLastSeen && window.LibNavServerLastSeen.syncFromResumeItems) {
          window.LibNavServerLastSeen.syncFromResumeItems();
        }
      } catch (_0x4b46da) {}
      const _0x37fbae = "<div class=\"pw-wt-libov-head\">" + ("<div class=\"pw-wt-libov-logo\"><span class=\"pw-wt-libov-title\">" + _0x427100(_0x2c9c37) + "</span></div>") + "<div class=\"pw-wt-libov-ep\">最新 --</div></div>";
      const _0x33b1b2 = _0x20b901.length ? _0x20b901.map(_0x2af827 => this._libovSrvCardHtml(_0x2af827, "查询中…")).join("") : "<div class=\"pw-wt-libov-empty\">未连接任何媒体库</div>";
      _0x57021b.innerHTML = _0x37fbae + ("<div class=\"pw-wt-libov-grid\">" + _0x33b1b2 + "</div>") + _0x5471d2;
      const _0x23cb15 = typeof window.pwHomeFetchTmdbLogo === "function" ? window.pwHomeFetchTmdbLogo(_0x26163f, "tv") : this._getPanelLogo(_0x26163f);
      Promise.resolve(_0x23cb15).then(_0x435bf5 => {
        if (!_0x1664a7() || !_0x435bf5) {
          return;
        }
        const _0x2729e5 = _0x57021b.querySelector(".pw-wt-libov-logo");
        if (!_0x2729e5 || _0x2729e5.querySelector("img")) {
          return;
        }
        const _0x1f9287 = _0x2729e5.querySelector(".pw-wt-libov-title");
        const _0x382e8b = document.createElement("img");
        _0x382e8b.alt = "";
        _0x382e8b.addEventListener("error", () => {
          try {
            _0x382e8b.remove();
          } catch (_0x285fb5) {}
          if (_0x1f9287) {
            _0x1f9287.style.display = "";
          }
        }, {
          once: true
        });
        _0x382e8b.src = _0x435bf5;
        _0x2729e5.appendChild(_0x382e8b);
        if (_0x1f9287) {
          _0x1f9287.style.display = "none";
        }
      }).catch(() => {});
      const _0x590cef = _0x3315a8.getTmdbLatest(_0x26163f, {
        force: true
      });
      _0x590cef.then(_0x8afd0a => {
        if (!_0x1664a7()) {
          return;
        }
        const _0xa0a267 = _0x8afd0a && _0x8afd0a.last ? _0x372151(_0x8afd0a.last.season, _0x8afd0a.last.episode) : "";
        const _0x202ad7 = _0x57021b.querySelector(".pw-wt-libov-ep");
        if (_0x202ad7) {
          _0x202ad7.textContent = "最新 " + (_0xa0a267 || "--");
        }
      }).catch(() => {});
      if (!_0x20b901.length) {
        return;
      }
      Promise.all([_0x590cef, _0x1b543f.queryAll({
        tmdbId: _0x26163f,
        title: _0x2c9c37
      }, {
        force: true
      })]).then(_0x32e358 => {
        if (!_0x1664a7()) {
          return;
        }
        const _0x360c34 = _0x32e358[0];
        const _0x5136f1 = _0x360c34 && _0x360c34.last ? _0x372151(_0x360c34.last.season, _0x360c34.last.episode) : "";
        const _0x378245 = {};
        (_0x32e358[1] || []).forEach(_0x2367f6 => {
          const _0x8b2051 = String((_0x2367f6 && _0x2367f6.server || {}).url || "").replace(/\/+$/, "").trim();
          if (_0x8b2051) {
            _0x378245[_0x8b2051] = _0x2367f6;
          }
        });
        _0x57021b.querySelectorAll(".pw-wt-srv-card").forEach(_0x11654a => {
          const _0x28d8a7 = _0x11654a.getAttribute("data-srv-url") || "";
          const _0x588ed7 = _0x378245[_0x28d8a7];
          const _0x2ba9e1 = _0x11654a.querySelector(".pw-wt-srv-count");
          if (!_0x2ba9e1) {
            return;
          }
          const _0xe68bc3 = _0x588ed7 && _0x588ed7.c ? _0x372151(_0x588ed7.c.season, _0x588ed7.c.episode) : "";
          _0x2ba9e1.textContent = "最新 " + (_0x5136f1 || "--") + " · " + (_0xe68bc3 ? "库内 " + _0xe68bc3 : "未入库");
        });
      }).catch(() => {});
    },
    _hydratePanelLogos(_0x3930d2) {
      _0x3930d2.querySelectorAll("[data-track-logo]").forEach(_0x521ddd => {
        const _0x88b832 = _0x521ddd.getAttribute("data-track-logo");
        const _0x2a36cf = _0x521ddd.textContent || "";
        if (!_0x88b832) {
          return;
        }
        this._getPanelLogo(_0x88b832).then(_0x5d663c => {
          if (!_0x5d663c || !_0x521ddd.isConnected || _0x521ddd.getAttribute("data-track-logo") !== _0x88b832) {
            return;
          }
          const _0x5a9340 = document.createElement("img");
          _0x5a9340.src = _0x5d663c;
          _0x5a9340.alt = _0x2a36cf;
          _0x5a9340.className = "track-show-logo-img";
          _0x5a9340.addEventListener("error", () => {
            _0x521ddd.classList.remove("has-logo");
            _0x521ddd.textContent = _0x2a36cf;
          }, {
            once: true
          });
          _0x521ddd.textContent = "";
          _0x521ddd.appendChild(_0x5a9340);
          _0x521ddd.classList.add("has-logo");
        }).catch(() => {});
      });
    },
    _getPanelLogo(_0x532dda) {
      const _0x2387a5 = String(_0x532dda || "");
      if (!_0x2387a5) {
        return Promise.resolve("");
      }
      if (!this._logoInflight.has(_0x2387a5)) {
        let _0x3a01b3 = Promise.resolve().then(() => _0x3315a8.getTmdbLogo(_0x2387a5));
        _0x3a01b3 = _0x3a01b3.finally(() => {
          if (this._logoInflight.get(_0x2387a5) === _0x3a01b3) {
            this._logoInflight.delete(_0x2387a5);
          }
        });
        this._logoInflight.set(_0x2387a5, _0x3a01b3);
      }
      return this._logoInflight.get(_0x2387a5);
    },
    async _hydratePanelCalendar(_0xd5a9cd, _0x3887c2, _0x5ac136, _0x332b9e) {
      if (!_0xd5a9cd || !_0xd5a9cd.tmdbId) {
        return;
      }
      const _0x68e01d = _0xd5a9cd.tmdbId + ":" + _0x3887c2;
      try {
        const _0x5a03dd = await _0x3315a8.getMonthCalendar(_0xd5a9cd.tmdbId, _0x3887c2);
        if (_0x332b9e !== this._panel.calendarRequest || String(_0xd5a9cd.tmdbId) !== this._panel.activeTmdbId) {
          return;
        }
        const _0x4a97c4 = Array.from(document.querySelectorAll("#polarisTrackShowStage .track-calendar-month[data-calendar-key]")).find(_0x15a517 => _0x15a517.getAttribute("data-calendar-key") === _0x68e01d);
        if (!_0x4a97c4) {
          return;
        }
        _0x1eccf0(_0x4a97c4);
        _0x4a97c4.innerHTML = _0x5e7d72(_0x5a03dd, {
          selectedDate: _0x5ac136
        });
        try {
          const _0x37cc6d = _0x4a97c4.querySelector(".pw-track-month");
          if (_0x37cc6d) {
            _0x4c9688(_0x37cc6d, _0x68e01d);
          }
        } catch (_0x3011b1) {}
      } catch (_0x4a4dbb) {}
    },
    shiftShow(_0x2be554) {
      const _0x399c85 = _0xb530a9.getSnapshot();
      const _0x24c3c1 = this._resolveActiveShow(_0x399c85);
      const _0x54f83a = _0x24c3c1.shows;
      if (_0x54f83a.length < 2) {
        return;
      }
      const _0x21a0e0 = (_0x24c3c1.index + Number(_0x2be554) + _0x54f83a.length) % _0x54f83a.length;
      this._panel.activeTmdbId = String(_0x54f83a[_0x21a0e0].tmdbId || "");
      this._renderShowStage(_0x399c85);
    },
    shiftMonth(_0x3eacd6) {
      const _0x8309c4 = Number(_0x3eacd6) || 0;
      if (!_0x8309c4) {
        return;
      }
      this._panel.monthOffset += _0x8309c4;
      this._renderShowStage(_0xb530a9.getSnapshot());
    },
    updateCardPins() {
      const _0x512c70 = document.querySelectorAll(".v10-home-quantum-card");
      _0x512c70.forEach(_0x356f6c => {
        const _0x2336b0 = parseInt(_0x356f6c.getAttribute("data-index"));
        if (isNaN(_0x2336b0)) {
          return;
        }
        const _0x16e665 = window.V10Home;
        const _0x267b16 = _0x16e665 && _0x16e665._cachedHistory ? _0x16e665._cachedHistory : [];
        const _0x497f9e = _0x267b16[_0x2336b0];
        if (!_0x497f9e || !_0x497f9e.isEpisode) {
          return;
        }
        let _0x5f208e = _0x356f6c.querySelector(".v10-card-track-pin");
        if (!_0x5f208e) {
          _0x5f208e = document.createElement("div");
          _0x5f208e.className = "v10-card-track-pin";
          const _0x898834 = "<span class=\"v10-card-track-label\">追剧</span>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5f208e, _0x898834, "set", "I_TRACKING")) {
            _0x5f208e.innerHTML = _0x898834;
          }
          _0x356f6c.appendChild(_0x5f208e);
        }
        const _0x516391 = _0x497f9e.tmdbId || _0x497f9e.seriesId || "";
        const _0x3821b6 = _0x516391 && _0x4f7a03.has(_0x516391);
        _0x5f208e.classList.toggle("is-tracking", !!_0x3821b6);
        const _0x37018b = _0x5f208e.querySelector(".v10-card-track-label");
        if (_0x37018b) {
          _0x37018b.textContent = _0x3821b6 ? "追剧中" : "追剧";
        }
        _0x5f208e.setAttribute("data-tmdb", String(_0x516391));
        _0x5f208e.setAttribute("data-title", _0x497f9e.seriesTitle || _0x497f9e.title || "");
        _0x5f208e.setAttribute("data-poster", _0x497f9e.poster || _0x497f9e.backdrop || "");
      });
    },
    async renderPopover(_0x48d37d) {
      const _0x437c4a = document.getElementById("polarisTrackPopover");
      if (!_0x437c4a || !_0x48d37d) {
        return;
      }
      const _0x569ff6 = _0x48d37d.getAttribute("data-tmdb");
      const _0x26f57f = _0x48d37d.getAttribute("data-show");
      const _0x31237b = _0x48d37d.getAttribute("data-ep");
      const _0x4ab0c6 = document.getElementById("polarisTrackSpShow");
      const _0x4569f5 = document.getElementById("polarisTrackSpEp");
      const _0x46e106 = document.getElementById("polarisTrackSpCount");
      const _0x2eae08 = document.getElementById("polarisTrackSpList");
      const _0x31f01d = document.getElementById("polarisTrackSpSummary");
      if (_0x4ab0c6) {
        _0x4ab0c6.textContent = _0x26f57f || "--";
      }
      if (_0x4569f5) {
        _0x4569f5.textContent = _0x31237b || "--";
      }
      const _0x6292b4 = _0x1b543f.getAll();
      if (_0x46e106) {
        _0x46e106.textContent = _0x6292b4.length;
      }
      if (!_0x6292b4.length) {
        if (_0x2eae08) {
          const _0x26f257 = "<div style=\"padding:14px;text-align:center;color:rgba(255,255,255,0.5);font-size:11px\">未连接任何媒体库</div>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2eae08, _0x26f257, "set", "I_TRACKING")) {
            _0x2eae08.innerHTML = _0x26f257;
          }
        }
        if (_0x31f01d) {
          _0x31f01d.textContent = "未连接服务器";
        }
        return;
      }
      if (_0x2eae08) {
        const _0x36c722 = _0x6292b4.map(_0x41b7ac => "<div class=\"sp-item\"><div class=\"sp-item-icon\"><span class=\"dot-default\"></span></div><div class=\"info\"><div class=\"name\">" + _0x427100(_0x41b7ac.name) + "</div><div class=\"sub\">查询中...</div></div><span class=\"sp-pill missing\">--</span></div>").join("");
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2eae08, _0x36c722, "set", "I_TRACKING")) {
          _0x2eae08.innerHTML = _0x36c722;
        }
      }
      const _0x26dd39 = await _0x3315a8.getTmdbLatest(_0x569ff6, {
        force: true
      });
      const _0x370faf = _0x3315a8.getUserProgress(_0x569ff6, _0x26f57f);
      const _0x4fd7c5 = await _0x1b543f.queryAll({
        tmdbId: _0x569ff6,
        title: _0x26f57f
      }, {
        force: true
      });
      const _0x4baed0 = {
        fresh: 0,
        partial: 0,
        behind: 0,
        missing: 0,
        inLibrary: 0
      };
      const _0x47ab10 = _0x4fd7c5.map(({
        server: _0x3c502f,
        c: _0x580a8b
      }) => {
        const _0xcfd6fe = _0x3315a8.evaluate(_0x370faf, _0x26dd39, _0x580a8b);
        const _0x52fdc2 = _0xcfd6fe === "completed" ? "fresh" : _0xcfd6fe;
        _0x4baed0[_0x52fdc2] = (_0x4baed0[_0x52fdc2] || 0) + 1;
        const _0x672470 = _0x4f7a03.getLastPlayed(_0x569ff6, _0x3c502f.id);
        const _0x39d6e1 = _0x672470 ? this._humanTime(_0x672470) : "";
        const _0x5a38a5 = _0x580a8b ? _0x372151(_0x580a8b.season, _0x580a8b.episode) : "--";
        return "<div class=\"sp-item\" data-server=\"" + _0x3c502f.id + "\" data-status=\"" + _0x52fdc2 + "\"><div class=\"sp-item-icon\"><span class=\"dot-default\"></span></div><div class=\"info\"><div class=\"name\">" + _0x427100(_0x3c502f.name) + "</div><div class=\"sub\">" + (_0x39d6e1 ? "上次:" + _0x39d6e1 + " · " : "") + "库内 " + _0x5a38a5 + "</div></div><span class=\"sp-pill " + _0x52fdc2 + "\">" + (_0x563f16[_0x52fdc2] || _0x52fdc2) + "</span><button class=\"sp-refresh-item\" data-server=\"" + _0x3c502f.id + "\" aria-label=\"刷新此服务器\" title=\"刷新\"><svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M23 4v6h-6\"/><path d=\"M1 20v-6h6\"/><path d=\"M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15\"/></svg></button></div>";
      }).join("");
      if (_0x2eae08) {
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2eae08, _0x47ab10, "set", "I_TRACKING")) {
          _0x2eae08.innerHTML = _0x47ab10;
        }
      }
      if (_0x31f01d) {
        let _0x40770d = "就绪 " + _0x4baed0.fresh + " · 部分 " + (_0x4baed0.partial || 0) + " · 落后 " + (_0x4baed0.behind || 0) + " · 未入库 " + (_0x4baed0.missing || 0);
        if ((_0x4baed0.inLibrary || 0) > 0) {
          _0x40770d += " · 库内 " + _0x4baed0.inLibrary;
        }
        _0x31f01d.textContent = _0x40770d;
      }
    },
    _humanTime(_0x376908) {
      const _0x41e145 = Date.now() - _0x376908;
      if (_0x41e145 < 0) {
        return "";
      }
      const _0x5160a4 = Math.floor(_0x41e145 / 60000);
      if (_0x5160a4 < 60) {
        return _0x5160a4 + " 分钟前";
      }
      const _0x17acd7 = Math.floor(_0x5160a4 / 60);
      if (_0x17acd7 < 24) {
        return _0x17acd7 + " 小时前";
      }
      const _0x54c93a = Math.floor(_0x17acd7 / 24);
      if (_0x54c93a < 30) {
        return _0x54c93a + " 天前";
      }
      return Math.floor(_0x54c93a / 30) + " 个月前";
    }
  };
  const _0x4c578c = {
    initOnce: false,
    activeBadge: null,
    init() {
      if (this.initOnce) {
        return;
      }
      this.initOnce = true;
      this._bindPortal();
      this._bindPopover();
      this._bindRefresh();
      this._bindShowControls();
      this._bindSearch();
      this._bindEntries();
      this._bindHomeSearch();
    },
    _bindPortal() {
      const _0x3688b6 = document.getElementById("polarisTrackPortal");
      if (_0x3688b6) {
        _0x3688b6.classList.add("is-floating");
        if (_0x3688b6.parentNode !== document.body) {
          try {
            document.body.appendChild(_0x3688b6);
          } catch (_0x289415) {}
        }
        try {
          localStorage.removeItem("polaris_schedule_collapsed_v1");
        } catch (_0x2b2700) {}
      }
      const _0xc9312b = () => {
        if (!_0x3688b6) {
          return;
        }
        _0x3688b6.classList.add("is-shown");
        _0x221c94._renderSchedule(_0xb530a9.getSnapshot());
      };
      const _0x4a40d1 = () => {
        if (!_0x3688b6) {
          return;
        }
        _0x3688b6.classList.remove("is-shown");
        try {
          _0x221c94.closeLibOverlay();
        } catch (_0x101e90) {}
      };
      const _0x14071a = () => {
        if (!_0x3688b6) {
          return;
        }
        if (_0x3688b6.classList.contains("is-shown")) {
          _0x4a40d1();
        } else {
          _0xc9312b();
        }
      };
      const _0x12761e = document.getElementById("v10TrackingEntryBtn");
      if (_0x12761e) {
        _0x12761e.style.display = "";
      }
      if (_0x12761e) {
        _0x12761e.addEventListener("click", _0x26dd93 => {
          _0x26dd93.stopPropagation();
          _0x14071a();
        });
      }
      const _0x15bc92 = document.getElementById("polarisTrackEmptyAddBtn");
      if (_0x15bc92) {
        _0x15bc92.addEventListener("click", _0x3130bd => {
          _0x3130bd.stopPropagation();
          _0x4a40d1();
          const _0x203924 = document.getElementById("pwWatchingSearchInput");
          if (_0x203924) {
            try {
              _0x203924.focus();
              _0x203924.scrollIntoView({
                block: "center",
                behavior: "smooth"
              });
            } catch (_0x5eb123) {}
          }
        });
      }
      document.addEventListener("click", _0x1d04a0 => {
        if (!_0x3688b6 || !_0x3688b6.classList.contains("is-shown")) {
          return;
        }
        if (_0x3688b6.contains(_0x1d04a0.target)) {
          return;
        }
        if (_0x1d04a0.target.closest && _0x1d04a0.target.closest("#v10TrackingEntryBtn")) {
          return;
        }
        _0x4a40d1();
      });
      document.addEventListener("keydown", _0x528e44 => {
        if (_0x528e44.key === "Escape" && _0x3688b6 && _0x3688b6.classList.contains("is-shown")) {
          _0x4a40d1();
        }
      });
    },
    _bindPopover() {
      document.addEventListener("click", _0x5eec35 => {
        const _0x5109f6 = _0x5eec35.target.closest(".polaris-track-root .lib-badge");
        if (_0x5109f6) {
          _0x5eec35.stopPropagation();
          if (this.activeBadge === _0x5109f6) {
            this._closePopover();
            return;
          }
          this._openPopover(_0x5109f6);
          return;
        }
        if (!_0x5eec35.target.closest("#polarisTrackPopover")) {
          this._closePopover();
        }
      });
      window.addEventListener("resize", () => this._closePopover());
    },
    async _openPopover(_0x586ea0) {
      try {
        if (typeof window._pwCloseTopPanels === "function") {
          window._pwCloseTopPanels("tracking");
        }
      } catch (_0x1cc927) {}
      if (this.activeBadge) {
        this.activeBadge.classList.remove("open");
      }
      this.activeBadge = _0x586ea0;
      _0x586ea0.classList.add("open");
      const _0x4672d8 = document.getElementById("polarisTrackPopover");
      if (!_0x4672d8) {
        return;
      }
      this._positionPopover(_0x586ea0);
      _0x4672d8.classList.add("open");
      await _0x221c94.renderPopover(_0x586ea0);
      requestAnimationFrame(() => this._positionPopover(_0x586ea0));
    },
    _closePopover() {
      const _0x43d373 = document.getElementById("polarisTrackPopover");
      if (_0x43d373) {
        _0x43d373.classList.remove("open");
      }
      if (this.activeBadge) {
        this.activeBadge.classList.remove("open");
      }
      this.activeBadge = null;
    },
    _positionPopover(_0x4af5df) {
      const _0x36e84d = document.getElementById("polarisTrackPopover");
      if (!_0x36e84d || !_0x4af5df) {
        return;
      }
      const _0x199afd = _0x4af5df.getBoundingClientRect();
      const _0x21e79b = _0x36e84d.offsetWidth || 320;
      const _0x40e45b = _0x36e84d.offsetHeight || 280;
      const _0x2c674e = 10;
      let _0x38455c = _0x199afd.right - _0x21e79b;
      let _0x3d87a8 = _0x199afd.bottom + 6;
      if (_0x38455c < _0x2c674e) {
        _0x38455c = _0x2c674e;
      }
      if (_0x38455c + _0x21e79b + _0x2c674e > window.innerWidth) {
        _0x38455c = window.innerWidth - _0x21e79b - _0x2c674e;
      }
      if (_0x3d87a8 + _0x40e45b + _0x2c674e > window.innerHeight) {
        const _0xe03fd5 = _0x199afd.top - _0x40e45b - 6;
        _0x3d87a8 = _0xe03fd5 >= _0x2c674e ? _0xe03fd5 : Math.max(_0x2c674e, window.innerHeight - _0x40e45b - _0x2c674e);
      }
      _0x36e84d.style.left = _0x38455c + "px";
      _0x36e84d.style.top = _0x3d87a8 + "px";
    },
    _bindRefresh() {
      const _0x55bae3 = document.getElementById("polarisTrackSpRefreshAll");
      if (_0x55bae3) {
        _0x55bae3.addEventListener("click", _0x1c946d => {
          _0x1c946d.stopPropagation();
          this._spinFeedback(_0x55bae3);
          if (this.activeBadge) {
            const _0xe2aa94 = this.activeBadge.getAttribute("data-tmdb");
            if (_0xe2aa94) {
              _0x1b543f.invalidateAll(_0xe2aa94);
            }
            const _0x21f51e = document.querySelectorAll("#polarisTrackSpList .sp-refresh-item");
            _0x21f51e.forEach((_0x11e2b8, _0x863c1e) => setTimeout(() => this._spinFeedback(_0x11e2b8), _0x863c1e * 60));
            setTimeout(() => _0x221c94.renderPopover(this.activeBadge), 200);
          }
        });
      }
      const _0xc7107a = document.getElementById("polarisTrackSpList");
      if (_0xc7107a) {
        _0xc7107a.addEventListener("click", _0x1ce9ca => {
          const _0x9e9e1a = _0x1ce9ca.target.closest(".sp-refresh-item");
          if (!_0x9e9e1a) {
            return;
          }
          _0x1ce9ca.stopPropagation();
          const _0x454e5e = _0x9e9e1a.getAttribute("data-server");
          if (_0x454e5e && this.activeBadge) {
            const _0x48d8a5 = this.activeBadge.getAttribute("data-tmdb");
            if (_0x48d8a5) {
              _0x1b543f.invalidateOne(_0x454e5e, _0x48d8a5);
            }
          }
          this._spinFeedback(_0x9e9e1a);
          setTimeout(() => _0x221c94.renderPopover(this.activeBadge), 200);
        });
      }
      const _0x3cfcae = document.getElementById("polarisTrackSpManage");
      if (_0x3cfcae) {
        _0x3cfcae.addEventListener("click", _0x315cda => {
          _0x315cda.stopPropagation();
          this._closePopover();
          if (window.showMediaLibLogin) {
            window.showMediaLibLogin();
          } else if (typeof CinemaOSLogin !== "undefined" && CinemaOSLogin.show) {
            CinemaOSLogin.show();
          }
        });
      }
    },
    _bindShowControls() {
      document.addEventListener("click", _0x41f3b3 => {
        const _0x553339 = _0x41f3b3.target.closest && _0x41f3b3.target.closest("#polarisTrackPortal");
        if (!_0x553339) {
          return;
        }
        const _0x98ea1c = _0x41f3b3.target.closest("[data-track-libtoggle]");
        if (_0x98ea1c) {
          _0x41f3b3.stopPropagation();
          _0x221c94.toggleLibOverlay();
          return;
        }
        const _0x5115a0 = _0x41f3b3.target.closest("[data-track-show-shift]");
        if (_0x5115a0) {
          _0x41f3b3.stopPropagation();
          _0x221c94.closeLibOverlay();
          _0x221c94.shiftShow(Number(_0x5115a0.getAttribute("data-track-show-shift")) || 0);
          return;
        }
        const _0x5f09d5 = _0x41f3b3.target.closest("[data-track-month-shift]");
        if (_0x5f09d5) {
          _0x41f3b3.stopPropagation();
          _0x221c94.shiftMonth(Number(_0x5f09d5.getAttribute("data-track-month-shift")) || 0);
        }
      });
    },
    _spinFeedback(_0x1e850f) {
      if (!_0x1e850f) {
        return;
      }
      _0x1e850f.classList.remove("spinning");
      _0x1e850f.offsetWidth;
      _0x1e850f.classList.add("spinning");
      setTimeout(() => _0x1e850f.classList.remove("spinning"), 720);
    },
    _bindSearch() {
      const _0x31bec0 = document.getElementById("polarisTrackSearchInput");
      if (!_0x31bec0) {
        return;
      }
      let _0x1633fd = "";
      let _0x4f1dfa = null;
      _0x31bec0.addEventListener("input", () => {
        const _0xaf14fd = _0x31bec0.value.trim();
        if (_0xaf14fd === _0x1633fd) {
          return;
        }
        _0x1633fd = _0xaf14fd;
        if (_0x4f1dfa) {
          clearTimeout(_0x4f1dfa);
        }
        _0x4f1dfa = setTimeout(() => this._doSearch(_0xaf14fd), 350);
      });
    },
    _bindHomeSearch() {
      const _0x37c30d = document.getElementById("pwWatchingSearchInput");
      if (!_0x37c30d) {
        return;
      }
      if (_0x37c30d.dataset.pwHomeSearchBound === "1") {
        return;
      }
      _0x37c30d.dataset.pwHomeSearchBound = "1";
      let _0x3957da = "";
      let _0x32d02c = null;
      _0x37c30d.addEventListener("input", () => {
        this._homeSearchDismissed = false;
        const _0x15076a = _0x37c30d.value.trim();
        if (_0x15076a === _0x3957da) {
          return;
        }
        _0x3957da = _0x15076a;
        if (_0x32d02c) {
          clearTimeout(_0x32d02c);
        }
        _0x32d02c = setTimeout(() => this._doSearch(_0x15076a, "pwWatchingSearchResults"), 350);
      });
      _0x37c30d.addEventListener("focus", () => {
        this._homeSearchDismissed = false;
        const _0x70cab3 = _0x37c30d.value.trim();
        if (_0x70cab3) {
          this._doSearch(_0x70cab3, "pwWatchingSearchResults");
        } else {
          this._positionHomeResults();
        }
      });
      _0x37c30d.addEventListener("keydown", _0x31d067 => {
        if (_0x31d067.key !== "Enter") {
          return;
        }
        this._homeSearchDismissed = false;
        const _0x1ef924 = _0x37c30d.value.trim();
        if (_0x1ef924) {
          this._doSearch(_0x1ef924, "pwWatchingSearchResults");
        }
      });
      if (!document.body.dataset.pwHomeSearchOutsideBound) {
        document.body.dataset.pwHomeSearchOutsideBound = "1";
        document.addEventListener("mousedown", _0x2d045a => {
          const _0x2bcd1e = document.getElementById("pwWatchingSearchResults");
          if (!_0x2bcd1e || !_0x2bcd1e.innerHTML.trim()) {
            return;
          }
          const _0x1a5af4 = _0x2d045a.target;
          const _0x31b5a8 = _0x1a5af4 && _0x1a5af4.closest && _0x1a5af4.closest("#pwHomePage .pw-watching-search");
          const _0x1e5692 = _0x1a5af4 && _0x1a5af4.closest && _0x1a5af4.closest("#pwWatchingSearchResults");
          if (_0x31b5a8 || _0x1e5692) {
            return;
          }
          this._homeSearchDismissed = true;
          this._unportalHomeResults();
        }, true);
        document.addEventListener("keydown", _0x144814 => {
          if (_0x144814.key !== "Escape") {
            return;
          }
          const _0x2b1618 = document.getElementById("pwWatchingSearchResults");
          if (_0x2b1618 && _0x2b1618.innerHTML.trim()) {
            this._homeSearchDismissed = true;
            this._unportalHomeResults();
            const _0x24511a = document.getElementById("pwWatchingSearchInput");
            if (_0x24511a) {
              _0x24511a.blur();
            }
          }
        });
        const _0x324150 = () => {
          const _0x3f80ad = document.getElementById("pwWatchingSearchResults");
          if (_0x3f80ad && _0x3f80ad.classList.contains("is-home-portaled")) {
            this._positionHomeResults();
          }
        };
        window.addEventListener("scroll", _0x324150, true);
        window.addEventListener("resize", _0x324150);
      }
    },
    _positionHomeResults() {
      const _0x2c5c83 = document.getElementById("pwWatchingSearchResults");
      if (!_0x2c5c83) {
        return;
      }
      const _0x334076 = document.querySelector("#pwHomePage .pw-watching-search");
      if (!_0x334076) {
        this._unportalHomeResults();
        return;
      }
      if (!_0x2c5c83.innerHTML.trim()) {
        this._unportalHomeResults();
        return;
      }
      const _0x239988 = _0x334076.getBoundingClientRect();
      if (_0x239988.width === 0 && _0x239988.height === 0) {
        this._unportalHomeResults();
        return;
      }
      if (_0x2c5c83.parentNode !== document.body) {
        if (!this._homeResultsPlaceholder) {
          this._homeResultsPlaceholder = document.createComment("pwWatchingSearchResults-anchor");
          if (_0x2c5c83.parentNode) {
            _0x2c5c83.parentNode.insertBefore(this._homeResultsPlaceholder, _0x2c5c83);
          }
        }
        document.body.appendChild(_0x2c5c83);
        _0x2c5c83.classList.add("is-home-portaled");
      }
      const _0x1f67c7 = Math.max(240, Math.min(360, Math.round(window.innerWidth * 0.7)));
      _0x2c5c83.style.position = "fixed";
      _0x2c5c83.style.top = _0x239988.bottom + 8 + "px";
      _0x2c5c83.style.left = _0x239988.right - _0x1f67c7 + "px";
      _0x2c5c83.style.right = "auto";
      _0x2c5c83.style.width = _0x1f67c7 + "px";
      _0x2c5c83.style.maxHeight = "360px";
      _0x2c5c83.style.zIndex = "100000";
    },
    _unportalHomeResults() {
      const _0x2e73e6 = document.getElementById("pwWatchingSearchResults");
      if (!_0x2e73e6) {
        return;
      }
      if (_0x2e73e6.classList.contains("is-home-portaled")) {
        _0x2e73e6.classList.remove("is-home-portaled");
        _0x2e73e6.style.cssText = "";
        if (this._homeResultsPlaceholder && this._homeResultsPlaceholder.parentNode) {
          this._homeResultsPlaceholder.parentNode.insertBefore(_0x2e73e6, this._homeResultsPlaceholder);
          this._homeResultsPlaceholder.parentNode.removeChild(this._homeResultsPlaceholder);
        }
        this._homeResultsPlaceholder = null;
      }
      _0x2e73e6.innerHTML = "";
    },
    async _doSearch(_0x2699a6, _0x27472e) {
      const _0x12b3f3 = !!_0x27472e && _0x27472e !== "polarisTrackDayGrid";
      const _0x1dce68 = document.getElementById(_0x27472e || "polarisTrackDayGrid");
      if (!_0x1dce68) {
        return;
      }
      const _0x22d27d = () => {
        _0x1dce68.classList.remove("is-search-loading", "is-search-empty", "is-search-results", "is-empty");
      };
      if (!_0x2699a6) {
        _0x22d27d();
        if (_0x12b3f3) {
          this._unportalHomeResults();
        } else {
          _0x221c94.refreshAll();
        }
        return;
      }
      const _0x48871e = (_0x349b08, _0x428647, _0x2ca000, _0x343e5a) => {
        if (_0x12b3f3 && this._homeSearchDismissed) {
          return;
        }
        _0x22d27d();
        if (_0x343e5a) {
          _0x1dce68.classList.add("is-search-loading");
          if (_0x12b3f3) {
            const _0x77a89b = "<div class=\"polaris-search-results-wrap\"><div class=\"polaris-search-skeleton\"><div class=\"psr-skel-card\"></div><div class=\"psr-skel-card\"></div><div class=\"psr-skel-card\"></div></div></div>";
            if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1dce68, _0x77a89b, "set", "I_TRACKING")) {
              _0x1dce68.innerHTML = _0x77a89b;
            }
          } else {
            const _0x56d8b6 = "<div class=\"polaris-track-search-loading\"><div class=\"ios-spinner\" aria-hidden=\"true\"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><div class=\"polaris-track-search-loading-text\">正在努力搜索中…</div></div>";
            if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1dce68, _0x56d8b6, "set", "I_TRACKING")) {
              _0x1dce68.innerHTML = _0x56d8b6;
            }
          }
        } else {
          _0x1dce68.classList.add("is-search-empty");
          const _0x3b6668 = "<div class=\"polaris-track-empty\"><div class=\"polaris-track-empty-inner\"><div class=\"polaris-track-empty-icon\">" + _0x349b08 + "</div><div class=\"polaris-track-empty-title\">" + _0x427100(_0x428647) + "</div><div class=\"polaris-track-empty-desc\">" + _0x427100(_0x2ca000) + "</div></div></div>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1dce68, _0x3b6668, "set", "I_TRACKING")) {
            _0x1dce68.innerHTML = _0x3b6668;
          }
        }
        if (_0x12b3f3) {
          this._positionHomeResults();
        }
      };
      _0x48871e("", "", "", true);
      try {
        if (typeof window.tmdbFetch !== "function") {
          _0x48871e("⚠️", "TMDB 不可用", "当前环境未启用 TMDB 搜索通道", false);
          return;
        }
        const _0x12a9c4 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.tmdb_api_key || "";
        if (!_0x12a9c4) {
          _0x48871e("🔑", "TMDB 未配置", "请在服务端配置 tmdb_api_key 后重试", false);
          return;
        }
        const _0x494d2d = "/search/tv?query=" + encodeURIComponent(_0x2699a6) + "&api_key=" + _0x12a9c4 + "&language=zh-CN";
        const _0x4f95d3 = await window.tmdbFetch(_0x494d2d);
        if (!_0x4f95d3 || !_0x4f95d3.ok) {
          _0x48871e("🌐", "网络异常", "TMDB 请求失败" + (_0x4f95d3 ? "(HTTP " + _0x4f95d3.status + ")" : "") + ",请检查网络", false);
          return;
        }
        const _0x589afb = await _0x4f95d3.json();
        const _0xfa2a5e = (_0x589afb.results || []).slice(0, 12);
        if (!_0xfa2a5e.length) {
          _0x48871e("🤔", "未找到匹配剧集", "换个关键词再试试,例如英文原名或简化中文名", false);
          return;
        }
        const _0x5ec98f = window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.img || "https://image.tmdb.org/t/p";
        let _0x5e45c0 = "<div class=\"polaris-search-results-wrap\">" + (_0x12b3f3 ? "" : "<div class=\"polaris-search-results-head\"><span class=\"name\">搜索结果</span><span class=\"sub\">\"" + _0x427100(_0x2699a6) + "\"</span><span class=\"count\">" + _0xfa2a5e.length + " 部</span></div>") + "<div class=\"polaris-search-results-row\" id=\"polarisSearchResultsRow\">";
        for (const _0x1afdef of _0xfa2a5e) {
          const _0x31874f = _0x4f7a03.has(String(_0x1afdef.id));
          const _0xe36615 = _0x1afdef.poster_path ? _0x5ec98f + "/w154" + _0x1afdef.poster_path : "";
          const _0x18c987 = _0xe36615 ? "background-image:url('" + _0xe36615 + "')" : "";
          const _0x19ee98 = (_0x1afdef.first_air_date || "").slice(0, 4);
          const _0x4c7e51 = typeof _0x1afdef.vote_average === "number" && _0x1afdef.vote_average > 0 ? _0x1afdef.vote_average.toFixed(1) : "";
          const _0x28fa3b = (_0x1afdef.overview || "").slice(0, 60);
          _0x5e45c0 += "<div class=\"polaris-search-result-item" + (_0x31874f ? " is-tracked" : "") + "\" data-tmdb=\"" + _0x1afdef.id + "\">  <div class=\"psr-poster\"><div class=\"img\" style=\"" + _0x18c987 + "\"></div></div>  <div class=\"psr-body\">    <div class=\"psr-title\">" + _0x427100(_0x1afdef.name) + "</div>    <div class=\"psr-meta\">" + (_0x19ee98 ? "<span class=\"psr-year\">" + _0x19ee98 + "</span>" : "") + (_0x4c7e51 ? "<span class=\"psr-rating\"><span class=\"psr-star\">★</span>" + _0x4c7e51 + "</span>" : "") + "    </div>" + (_0x28fa3b ? "<div class=\"psr-overview\">" + _0x427100(_0x28fa3b) + (_0x1afdef.overview && _0x1afdef.overview.length > 60 ? "…" : "") + "</div>" : "") + "    <button class=\"polaris-track-add-btn psr-add-btn\" data-tmdb=\"" + _0x1afdef.id + "\" data-title=\"" + _0x427100(_0x1afdef.name) + "\" data-poster=\"" + _0x427100(_0x1afdef.poster_path || "") + "\" data-backdrop=\"" + _0x427100(_0x1afdef.backdrop_path || "") + "\" data-firstair=\"" + _0x427100(_0x1afdef.first_air_date || "") + "\"" + (_0x31874f ? " disabled" : "") + ">" + (_0x31874f ? "已在追剧" : "+ 开始追") + "</button>  </div></div>";
        }
        _0x5e45c0 += "</div></div>";
        if (_0x12b3f3 && this._homeSearchDismissed) {
          return;
        }
        _0x22d27d();
        _0x1dce68.classList.add("is-search-results");
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x1dce68, _0x5e45c0, "set", "I_TRACKING")) {
          _0x1dce68.innerHTML = _0x5e45c0;
        }
        if (_0x12b3f3) {
          this._positionHomeResults();
        }
        const _0xf7be94 = document.getElementById("polarisSearchResultsRow");
        if (_0xf7be94) {
          let _0x28143d = 0;
          let _0x20c7ba = null;
          _0xf7be94.addEventListener("wheel", _0x22fa9b => {
            const _0x432f83 = _0x22fa9b.deltaY;
            const _0x52b05d = _0x22fa9b.deltaX;
            if (Math.abs(_0x52b05d) > Math.abs(_0x432f83)) {
              return;
            }
            if (_0x432f83 === 0) {
              return;
            }
            if (_0x432f83 > 0 && Math.abs(_0xf7be94.scrollLeft + _0xf7be94.clientWidth - _0xf7be94.scrollWidth) < 1 || _0x432f83 < 0 && _0xf7be94.scrollLeft <= 0) {
              return;
            }
            _0x22fa9b.preventDefault();
            _0x22fa9b.stopPropagation();
            _0x28143d += _0x432f83;
            if (_0x20c7ba) {
              return;
            }
            _0x20c7ba = requestAnimationFrame(() => {
              _0xf7be94.scrollLeft += _0x28143d;
              _0x28143d = 0;
              _0x20c7ba = null;
            });
          }, {
            passive: false
          });
        }
      } catch (_0x1ff4ab) {
        console.warn("[PolarisTracking] search err", _0x1ff4ab);
        _0x48871e("⚠️", "搜索失败", _0x1ff4ab && _0x1ff4ab.message ? _0x1ff4ab.message : "未知错误,请稍后重试", false);
      }
    },
    _bindEntries() {
      document.addEventListener("click", _0x27079b => {
        const _0x2bd534 = _0x27079b.target.closest(".v10-card-track-pin");
        if (!_0x2bd534) {
          return;
        }
        _0x27079b.stopPropagation();
        _0x1ed9dc.handleCardPinClick(_0x2bd534);
      });
      document.addEventListener("click", _0x2ffae8 => {
        const _0x5ad136 = _0x2ffae8.target.closest(".polaris-track-add-btn");
        if (!_0x5ad136 || _0x5ad136.disabled) {
          return;
        }
        _0x2ffae8.stopPropagation();
        const _0x53a976 = {
          tmdbId: _0x5ad136.getAttribute("data-tmdb"),
          title: _0x5ad136.getAttribute("data-title"),
          posterPath: _0x5ad136.getAttribute("data-poster"),
          backdropPath: _0x5ad136.getAttribute("data-backdrop"),
          firstAirDate: _0x5ad136.getAttribute("data-firstair")
        };
        if (_0x4f7a03.add(_0x53a976)) {
          _0x5ad136.disabled = true;
          _0x5ad136.textContent = "已在追剧";
          _0x221c94.refreshAll();
        }
      });
      document.addEventListener("click", _0x5118a0 => {
        if (_0x5118a0.target.closest(".lib-badge")) {
          return;
        }
        if (_0x5118a0.target.closest(".polaris-track-add-btn")) {
          return;
        }
        if (_0x5118a0.target.closest(".sp-refresh-item")) {
          return;
        }
        if (_0x5118a0.target.closest(".track-nav-arrow")) {
          return;
        }
        if (_0x5118a0.target.closest("[data-track-libtoggle]")) {
          return;
        }
        if (_0x5118a0.target.closest(".pw-wt-libov")) {
          return;
        }
        const _0x3aeda9 = _0x5118a0.target.closest(".polaris-track-root .track-calendar-card[data-tmdb]");
        if (!_0x3aeda9) {
          return;
        }
        const _0x5918a3 = _0x3aeda9.getAttribute("data-tmdb");
        if (!_0x5918a3) {
          return;
        }
        _0x5118a0.stopPropagation();
        let _0x106466 = _0x3aeda9.getAttribute("data-title") || "";
        let _0x13f97e = _0x3aeda9.getAttribute("data-poster") || "";
        let _0xb99d5 = "";
        let _0xc22ec1 = "";
        if (!_0x106466 || !_0x13f97e) {
          try {
            const _0x5f5965 = typeof _0x4f7a03 !== "undefined" && _0x4f7a03.getOne ? _0x4f7a03.getOne(_0x5918a3) : null;
            if (_0x5f5965) {
              _0x106466 = _0x106466 || _0x5f5965.title || "";
              _0x13f97e = _0x13f97e || _0x5f5965.posterPath || "";
              _0xb99d5 = _0x5f5965.backdropPath || "";
              _0xc22ec1 = _0x5f5965.firstAirDate || "";
            }
          } catch (_0x13720b) {}
        }
        if (typeof window.pwShowDetail !== "function") {
          console.warn("[PolarisTracking] pwShowDetail 不可用,无法打开详情页");
          return;
        }
        try {
          const _0x35436c = document.getElementById("posterWallContainer");
          if (_0x35436c && !_0x35436c.classList.contains("active")) {
            _0x35436c.classList.add("active");
            try {
              document.body.classList.add("poster-wall-active");
            } catch (_0x205785) {}
            _0x35436c.dataset.openedFromPolaris = "true";
          }
        } catch (_0x4bd497) {}
        const _0x3042b8 = "tv";
        const _0x14a343 = (_0xc22ec1 || "").slice(0, 4);
        const _0x4330a1 = window.TMDB_CONFIG && window.TMDB_CONFIG.proxy && window.TMDB_CONFIG.proxy.img || "https://image.tmdb.org/t/p";
        if (_0x13f97e && _0x13f97e.charAt(0) === "/") {
          _0x13f97e = _0x4330a1 + "/w500" + _0x13f97e;
        }
        if (_0xb99d5 && _0xb99d5.charAt(0) === "/") {
          _0xb99d5 = _0x4330a1 + "/w1280" + _0xb99d5;
        }
        window.pwShowDetail({
          id: _0x5918a3,
          tmdbId: _0x5918a3,
          title: _0x106466 || "--",
          mediaType: _0x3042b8,
          poster: _0x13f97e || "",
          backdrop: _0xb99d5 || "",
          year: _0x14a343 || ""
        });
        if (typeof window.fetchMovieDetails === "function") {
          (async () => {
            try {
              const _0x148dfd = typeof window.getDetailRequestId === "function" ? window.getDetailRequestId() : -1;
              const _0x4f6297 = await window.fetchMovieDetails(_0x5918a3, _0x3042b8);
              if (_0x4f6297) {
                const _0x33c6c3 = typeof window.getDetailRequestId === "function" ? window.getDetailRequestId() : -2;
                if (_0x148dfd === _0x33c6c3) {
                  window.pwShowDetail(_0x4f6297);
                }
              }
            } catch (_0x655924) {
              console.warn("[PolarisTracking] 详情页 TMDB 增强失败:", _0x655924);
            }
          })();
        }
        console.log("[PolarisTracking] 打开追剧详情(完整加载):", _0x106466);
      });
    }
  };
  const _0x1ed9dc = {
    _origPwShowDetail: null,
    _origLoadTracking: null,
    _origNavigate: null,
    installAll() {
      this._wrapLoadTrackingData();
      this._wrapNavigate();
      this._wrapToggleFavorite();
    },
    _wrapLoadTrackingData() {
      if (!window.V10Home || typeof window.V10Home.loadTrackingData !== "function") {
        setTimeout(() => this._wrapLoadTrackingData(), 100);
        return;
      }
      if (this._origLoadTracking) {
        return;
      }
      const _0xa8aea3 = window.V10Home;
      this._origLoadTracking = _0xa8aea3.loadTrackingData.bind(_0xa8aea3);
      const _0x4198e9 = this._origLoadTracking;
      _0xa8aea3.loadTrackingData = function () {
        const _0x2009db = _0x4198e9.apply(this, arguments);
        setTimeout(() => {
          try {
            _0x221c94.updateCardPins();
          } catch (_0x45297b) {
            console.warn("[PolarisTracking] cardPins err", _0x45297b);
          }
        }, 50);
        return _0x2009db;
      };
      console.log("[PolarisTracking] ✓ 已 wrap V10Home.loadTrackingData");
    },
    handleCardPinClick(_0x210701) {
      const _0x40cdbf = _0x210701.getAttribute("data-tmdb");
      if (!_0x40cdbf) {
        return;
      }
      if (_0x4f7a03.has(_0x40cdbf)) {
        _0x4f7a03.remove(_0x40cdbf);
      } else {
        _0x4f7a03.add({
          tmdbId: _0x40cdbf,
          title: _0x210701.getAttribute("data-title"),
          posterPath: "",
          backdropPath: _0x210701.getAttribute("data-poster")
        });
      }
      _0x221c94.updateCardPins();
      _0x221c94.refreshAll();
    },
    _wrapNavigate() {
      if (!window.V10Home || typeof window.V10Home.navigate !== "function") {
        setTimeout(() => this._wrapNavigate(), 100);
        return;
      }
      if (this._origNavigate) {
        return;
      }
      const _0x285fe6 = window.V10Home;
      this._origNavigate = _0x285fe6.navigate.bind(_0x285fe6);
      const _0x1615cc = this._origNavigate;
      _0x285fe6.navigate = function (_0xe3ab30) {
        const _0x31444c = _0x1615cc.apply(this, arguments);
        if (_0xe3ab30 === "tracking") {
          setTimeout(() => {
            try {
              _0x221c94.refreshAll();
              _0x221c94.updateCardPins();
            } catch (_0x1dd652) {
              console.warn("[PolarisTracking] nav refresh err", _0x1dd652);
            }
          }, 100);
        }
        return _0x31444c;
      };
      console.log("[PolarisTracking] ✓ 已 wrap V10Home.navigate");
    },
    _favoriteSyncBound: false,
    _wrapToggleFavorite() {
      const _0x495a50 = document.getElementById("pwDetailFavoriteBtn");
      if (!_0x495a50) {
        setTimeout(() => this._wrapToggleFavorite(), 100);
        return;
      }
      if (this._favoriteSyncBound) {
        return;
      }
      this._favoriteSyncBound = true;
      _0x495a50.addEventListener("click", () => {
        try {
          const _0x13683b = window.currentDetailData || {};
          const _0x173ddc = _0x13683b.id || _0x13683b.tmdbId || _0x13683b.seriesId || "";
          if (!_0x173ddc) {
            return;
          }
          const _0x1ca5a9 = _0x13683b.mediaType === "tv" || _0x13683b.mediaType === "series" || _0x13683b.Type === "Series" || _0x13683b.Type === "Episode" || _0x13683b.media_type === "tv" || _0x13683b.isEpisode === true || !!_0x13683b.seriesId || !!_0x13683b.seasonId || !!_0x13683b.seriesTitle || typeof _0x13683b.number_of_seasons === "number" && _0x13683b.number_of_seasons > 0 || !!_0x13683b.first_air_date && !_0x13683b.release_date;
          if (!_0x1ca5a9) {
            return;
          }
          const _0x1a17d5 = typeof window.pwIsFavorite === "function" ? window.pwIsFavorite(_0x173ddc) : false;
          if (_0x1a17d5) {
            _0x4f7a03.add({
              tmdbId: String(_0x173ddc),
              title: _0x13683b.title || _0x13683b.seriesTitle || _0x13683b.Name || "",
              posterPath: _0x13683b.poster_path || _0x13683b.poster || "",
              backdropPath: _0x13683b.backdrop_path || _0x13683b.backdrop || "",
              firstAirDate: _0x13683b.first_air_date || ""
            });
          } else {
            _0x4f7a03.remove(String(_0x173ddc));
          }
          _0x221c94.refreshAll();
        } catch (_0x579b40) {
          console.warn("[PolarisTracking] favSync err", _0x579b40);
        }
      });
      console.log("[PolarisTracking] ✓ 已绑定 收藏 ↔ 追剧 同步监听器");
    }
  };
  window.PolarisTracking = {
    add: _0x11159b => _0x4f7a03.add(_0x11159b),
    setWatched: _0x9c6d08 => _0x4f7a03.setWatched(_0x9c6d08),
    getWatched: _0x2a8890 => _0x4f7a03.getWatched(_0x2a8890),
    remove: _0x2b7fe0 => _0x4f7a03.remove(_0x2b7fe0),
    has: _0xdb62f4 => _0x4f7a03.has(_0xdb62f4),
    getAll: () => _0x4f7a03.getAll(),
    recordPlay: (_0x117ec2, _0x43b9d5) => _0x4f7a03.recordPlay(_0x117ec2, _0x43b9d5),
    getScheduleSnapshot: () => _0xb530a9.getSnapshot(),
    getMonthCalendar: (_0x7ceb5b, _0x4343c6) => _0x3315a8.getMonthCalendar(_0x7ceb5b, _0x4343c6),
    getWeekEvents: _0x17c843 => _0xb530a9.getWeekEvents(_0x17c843),
    renderMonthCalendar: (_0x2d65b0, _0x48dcaa) => _0x5e7d72(_0x2d65b0, _0x48dcaa),
    episodeLabel: _0x138098 => _0x3ed6e2(_0x138098),
    dateGroupMeta: (_0x480245, _0x224abb) => _0x474a3a(_0x480245, _0x224abb),
    mountMonthBrush: (_0x5221c5, _0x59b11b) => _0x4c9688(_0x5221c5, _0x59b11b),
    unmountBrushesIn: _0x34ef11 => _0x1eccf0(_0x34ef11),
    refresh: _0x56a8b8 => _0x221c94.refreshAll(_0x56a8b8),
    _Data: _0x4f7a03,
    _Compare: _0x3315a8,
    _Schedule: _0xb530a9,
    _Servers: _0x1b543f,
    _Render: _0x221c94,
    _UI: _0x4c578c,
    _Hooks: _0x1ed9dc
  };
  function _0x171b6c() {
    _0x1ed9dc.installAll();
    _0x4c578c.init();
    _0x221c94.refreshAll();
    if (window.V10Home && window.V10Home.currentView === "tracking") {
      _0x221c94.updateCardPins();
    }
    console.log("[PolarisTracking] ✓ 模块就绪");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x171b6c);
  } else {
    setTimeout(_0x171b6c, 50);
  }
})();