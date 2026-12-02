/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-anitomy.js
 * 中文文案: [polaris-anitomy] cb_polaris 命名空间未就绪 — _polaris-init.js 必须先加, anitomyscript WASM 加载已失败,模块永久禁用, window.anitomyscript 未定义或非函数(bundle 是否已加载?), anitomyscript 探测调用返回空, [polaris-anitomy] routeFilename 异常,fall through 到 pwParse:, window.anitomyscript 未就绪(anitomyscript.bundle.min.js 是否已加载?)
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0xdbd71a) {
  'use strict';

  if (typeof _0xdbd71a === "undefined") {
    return;
  }
  var _0x748716 = _0xdbd71a.cb_polaris;
  if (!_0x748716 || typeof _0x748716.register !== "function") {
    console.warn("[polaris-anitomy] cb_polaris 命名空间未就绪 — _polaris-init.js 必须先加载");
    return;
  }
  if (_0x748716.sources && _0x748716.sources._anitomyLoaded === true) {
    return;
  }
  var _0x4f0255 = false;
  var _0x4c392f = null;
  var _0x1c30ca = false;
  function _0x5b9eae(_0x29746d, _0x2c5701) {
    if (typeof _0x29746d !== "string" || _0x29746d.length === 0) {
      return false;
    }
    var _0x3030d0 = _0x29746d;
    var _0x358264 = typeof _0x2c5701 === "string" ? _0x2c5701 : "";
    var _0x34d530 = _0x3030d0 + " " + _0x358264;
    if (/^[\[【]([^\[\]【】]{2,30})[\]】]/.test(_0x3030d0)) {
      var _0x58950d = _0x3030d0.match(/^[\[【]([^\[\]【】]+)[\]】]/);
      if (_0x58950d) {
        var _0x513df4 = _0x58950d[1];
        var _0x1765c6 = /^(?:19|20)\d{2}$/.test(_0x513df4);
        var _0x5528ab = /^(?:480|720|1080|2160|4K)p?$/i.test(_0x513df4);
        if (!_0x1765c6 && !_0x5528ab) {
          return true;
        }
      }
    }
    var _0x3660ef = (_0x3030d0.match(/[\[【]/g) || []).length;
    if (_0x3660ef >= 2) {
      return true;
    }
    var _0x2e0e23 = /\b(OVA|ONA|OAD|NCOP|NCED|PV|CM|SP|MV)\b/i;
    if (_0x2e0e23.test(_0x3030d0)) {
      return true;
    }
    if (/[\u3040-\u309F\u30A0-\u30FF]/.test(_0x3030d0)) {
      return true;
    }
    if (/第\s*\d+\s*[话話集]/.test(_0x3030d0) || /番外|特别篇|特別篇|总集篇|總集篇/.test(_0x3030d0)) {
      return true;
    }
    if (/(?:^|[\\\/])(?:anime|animes|番剧|番劇|动漫|動漫|アニメ)(?:[\\\/]|$)/i.test(_0x34d530)) {
      return true;
    }
    if (/\[(?:Ma10p|Hi10P|10bit|10-bit|x265_(?:flac|aac)|x264_(?:flac|aac))[^\]]*\]/i.test(_0x3030d0)) {
      return true;
    }
    if (_0x3660ef >= 1 && /\[\s*\d{3,4}\s*x\s*\d{3,4}\s*\]/.test(_0x3030d0)) {
      return true;
    }
    if (_0x3660ef >= 1 && /[\u4e00-\u9fff]{4,}/.test(_0x3030d0)) {
      return true;
    }
    return false;
  }
  function _0x42c9ee() {
    if (_0x4f0255) {
      return Promise.resolve();
    }
    if (_0x1c30ca) {
      return Promise.reject(new Error("anitomyscript WASM 加载已失败,模块永久禁用"));
    }
    if (_0x4c392f) {
      return _0x4c392f;
    }
    _0x4c392f = async function () {
      try {
        var _0x21a0bf = _0xdbd71a.anitomyscript;
        if (!_0x21a0bf && _0xdbd71a.AnitomyScript) {
          _0x21a0bf = _0xdbd71a.AnitomyScript;
        }
        if (typeof _0x21a0bf !== "function" && _0x21a0bf && typeof _0x21a0bf.default === "function") {
          _0x21a0bf = _0x21a0bf.default;
          _0xdbd71a.anitomyscript = _0x21a0bf;
        }
        if (typeof _0x21a0bf !== "function") {
          throw new Error("window.anitomyscript 未定义或非函数(bundle 是否已加载?)");
        }
        var _0x3bdc0c = await _0x21a0bf("[Probe] Init.mkv");
        if (!_0x3bdc0c) {
          throw new Error("anitomyscript 探测调用返回空");
        }
        _0x4f0255 = true;
      } catch (_0x215d08) {
        _0x1c30ca = true;
        _0x4c392f = null;
        throw _0x215d08;
      }
    }();
    return _0x4c392f;
  }
  function _0x15dabe(_0x2cd7a6, _0x5d23ab) {
    var _0x5a916e = _0x2cd7a6 || {};
    if (Array.isArray(_0x5a916e)) {
      _0x5a916e = _0x5a916e[0] || {};
    }
    var _0x7f5ca = _0x5a916e.anime_title || _0x5a916e.title || "";
    var _0x222de4 = null;
    if (_0x5a916e.anime_year || _0x5a916e.year) {
      var _0x27e9ea = parseInt(_0x5a916e.anime_year || _0x5a916e.year, 10);
      if (isFinite(_0x27e9ea) && _0x27e9ea >= 1900 && _0x27e9ea <= new Date().getFullYear() + 2) {
        _0x222de4 = _0x27e9ea;
      }
    }
    var _0x1e355a = null;
    if (_0x5a916e.anime_season != null || _0x5a916e.season != null) {
      var _0x5c8af2 = parseInt(_0x5a916e.anime_season || _0x5a916e.season, 10);
      if (isFinite(_0x5c8af2) && _0x5c8af2 >= 0 && _0x5c8af2 <= 99) {
        _0x1e355a = _0x5c8af2;
      }
    }
    var _0x89123b = null;
    if (_0x5a916e.episode_number != null || _0x5a916e.episode != null) {
      var _0x4468f1 = parseInt(_0x5a916e.episode_number || _0x5a916e.episode, 10);
      if (isFinite(_0x4468f1) && _0x4468f1 >= 0 && _0x4468f1 <= 9999) {
        _0x89123b = _0x4468f1;
      }
    }
    var _0x2a694d = _0x89123b !== null;
    var _0x36363c = _0x5a916e.video_resolution || _0x5a916e.resolution || "";
    var _0x435d90 = _0x5a916e.source || "";
    function _0x453dff(_0x17ff35) {
      if (!_0x17ff35) {
        return "";
      }
      if (Array.isArray(_0x17ff35)) {
        return _0x17ff35.filter(Boolean).join(", ");
      }
      return String(_0x17ff35);
    }
    var _0x3e5754 = _0x453dff(_0x5a916e.video_term);
    var _0x5cf2f2 = _0x453dff(_0x5a916e.audio_term);
    var _0x3582a7 = "";
    var _0x40db4b = (_0x5d23ab || "").toLowerCase();
    if (/dolby[. _-]?vision|\bdv\b/i.test(_0x40db4b)) {
      _0x3582a7 = "DV";
    } else if (/hdr10\+/i.test(_0x40db4b)) {
      _0x3582a7 = "HDR10+";
    } else if (/\bhdr\b/i.test(_0x40db4b)) {
      _0x3582a7 = "HDR";
    }
    var _0x4891bc = {
      title: _0x7f5ca,
      titleEn: _0x5a916e.episode_title || "",
      year: _0x222de4,
      season: _0x1e355a,
      episode: _0x89123b,
      isTV: _0x2a694d,
      releaseGroup: _0x5a916e.release_group || _0x5a916e.releaseGroup || "",
      resolution: _0x36363c,
      source: _0x435d90,
      videoCodec: _0x3e5754,
      audioCodec: _0x5cf2f2,
      hdrFormat: _0x3582a7,
      tags: [],
      date: null,
      _source: "anitomy",
      _confidence: _0x7f5ca && _0x89123b !== null ? _0x1e355a !== null ? 0.9 : 0.84 : 0.72
    };
    try {
      if (_0xdbd71a.PolarisScrapeModel && typeof _0xdbd71a.PolarisScrapeModel.mergeParsedEvidence === "function") {
        return _0xdbd71a.PolarisScrapeModel.mergeParsedEvidence(_0x5d23ab, _0x4891bc, _0x4891bc);
      }
    } catch (_0x5af9f2) {}
    return _0x4891bc;
  }
  async function _0x264b4d(_0x41c2af, _0x137c8d) {
    try {
      if (typeof _0x41c2af !== "string" || _0x41c2af.length === 0) {
        return null;
      }
      if (!_0x5b9eae(_0x41c2af, _0x137c8d)) {
        return null;
      }
      await _0x42c9ee();
      var _0x1a92b5 = _0xdbd71a.anitomyscript;
      if (typeof _0x1a92b5 !== "function") {
        return null;
      }
      var _0x496575 = _0x41c2af.replace(/^.*[\\\/]/, "");
      var _0x21ab9a = await _0x1a92b5(_0x496575);
      if (!_0x21ab9a) {
        return null;
      }
      var _0x2c94a9 = _0x15dabe(_0x21ab9a, _0x496575);
      if (!_0x2c94a9.title || _0x2c94a9.title.length < 1) {
        return null;
      }
      return _0x2c94a9;
    } catch (_0x535bc3) {
      console.warn("[polaris-anitomy] routeFilename 异常,fall through 到 pwParse:", _0x535bc3 && _0x535bc3.message || _0x535bc3);
      return null;
    }
  }
  _0x748716.sources.routeFilename = _0x264b4d;
  _0x748716.sources.isAnimeLike = _0x5b9eae;
  _0x748716.sources.toPwSchema = _0x15dabe;
  _0x748716.sources._anitomyLoaded = true;
  _0x748716.register("polaris-anitomy", async function () {
    var _0x54d64b = _0xdbd71a.anitomyscript;
    if (!_0x54d64b && _0xdbd71a.AnitomyScript) {
      _0x54d64b = _0xdbd71a.AnitomyScript;
    }
    if (typeof _0x54d64b !== "function" && _0x54d64b && typeof _0x54d64b.default === "function") {
      _0xdbd71a.anitomyscript = _0x54d64b.default;
      _0x54d64b = _0x54d64b.default;
    }
    if (typeof _0x54d64b !== "function") {
      throw new Error("window.anitomyscript 未就绪(anitomyscript.bundle.min.js 是否已加载?)");
    }
  });
})(typeof window !== "undefined" ? window : this);