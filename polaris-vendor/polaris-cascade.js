/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-cascade.js
 * 中文文案: [polaris-cascade] cb_polaris 命名空间未就绪 — _polaris-init.js 必须先加, [polaris-cascade] cascadeMatch 顶层异常 fall through:, Sonarr 中文 regex 数量异常:, Episode pattern 数量异常:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x40f6d2) {
  'use strict';

  if (typeof _0x40f6d2 === "undefined") {
    return;
  }
  var _0x195867 = _0x40f6d2.cb_polaris;
  if (!_0x195867 || typeof _0x195867.register !== "function") {
    console.warn("[polaris-cascade] cb_polaris 命名空间未就绪 — _polaris-init.js 必须先加载");
    return;
  }
  if (_0x195867.scoring && _0x195867.scoring._cascadeLoaded === true) {
    return;
  }
  var _0x3b7469 = [/^(?<title>[^\s\d][^\d\[\]【】\(\)]*?)\s*第(?<season>[一二三四五六七八九十零0-9]+)季\s*第(?<episode>\d{1,4})[集话話]/, /^(?<title>[^\s\d][^\d\[\]【】\(\)]*?)\s*第(?<episode>\d{1,4})[集话話]/, /^(?<title>.+?)[\s.\-_](?:S(?<season>\d{1,2}))(?:E(?<episode>\d{1,4}))/i, /^\[[^\]]+\]\s*(?<title>[^\[\]【】]+?)\s*[-－]\s*(?<episode>\d{1,4})(?:\s|\[|$)/, /^(?<title>[^\[\]【】\d][^\[\]【】]*?)\s*[-－]\s*(?<episode>\d{1,4})\s*\[/, /^(?<title>[^\[\]【】]+?)\s*(?:EP|Ep|ep)\.?\s*(?<episode>\d{1,4})/, /^(?<title>[^\[\]【】\d][^\[\]【】]*?)\s*[\(（](?<year>\d{4})[\)）]\s*第(?<episode>\d{1,4})[集话話]/, /^(?<title>(?:[A-Za-z0-9]{1,4}[·：:\s]?)?[^\d\[\]【】]+?)\s*第(?<episode>\d{1,4})[集话話]/, /^\[[^\]]+\]\s*\[(?<title>[^\]]+?)\]\s*\[(?<episode>\d{1,4})\]/, /[\\\/](?<title>[^\\\/]+?)[\\\/](?:S(?:eason)?[\s_]*(?<season>\d{1,2}))[\\\/].*?(?:EP|Ep|ep|E)\.?(?<episode>\d{1,4})/i, /^(?<title>[^\[\]\(\)（）]+?)\s*[\(（][^\(\)（）]+[\)）]\s*(?<episode>\d{1,4})\b/, /^(?<title>[\u4e00-\u9fff]{2,15})(?<episode>\d{1,3})(?=\.|$|\s)/];
  var _0x4a90f9 = [/[Ss](?<season>\d{1,2})[Ee](?<episode>\d{1,4})/, /\b(?:EP|Ep|ep)\.?\s*(?<episode>\d{1,4})\b/, /第\s*(?<episode>\d{1,4})\s*[集话話回]/, /[-－]\s*(?<episode>\d{1,4})(?=\s*\[|\s*$|\s+\d{3,4}p)/, /\[(?<episode>\d{1,3})\]/, /\b(?<episode>\d{1,4})\s*of\s*\d{1,4}\b/i, /\b(?<episode>\d{1,4})v\d\b/, /[\(（]\s*(?<episode>\d{1,3})\s*[\)）]/, /(?:^|[\s_.\-])(?<episode>\d{1,3})(?:\s*\[|\s*$|\s*\.[a-z0-9]{2,5}$)/i];
  function _0x1305c7(_0x7573cc) {
    if (typeof _0x7573cc !== "string" || _0x7573cc.length === 0) {
      return null;
    }
    if (/^\d+$/.test(_0x7573cc)) {
      return parseInt(_0x7573cc, 10);
    }
    var _0x1abf13 = {
      零: 0,
      一: 1,
      二: 2,
      三: 3,
      四: 4,
      五: 5,
      六: 6,
      七: 7,
      八: 8,
      九: 9,
      十: 10
    };
    if (_0x7573cc.length === 1) {
      return _0x1abf13[_0x7573cc] ?? null;
    }
    if (_0x7573cc.indexOf("十") >= 0) {
      var _0x50093d = _0x7573cc.split("十");
      var _0x513d81 = _0x50093d[0] === "" ? 1 : _0x1abf13[_0x50093d[0]] ?? null;
      var _0x2e4af0 = _0x50093d[1] === "" ? 0 : _0x1abf13[_0x50093d[1]] ?? null;
      if (_0x513d81 == null || _0x2e4af0 == null) {
        return null;
      }
      return _0x513d81 * 10 + _0x2e4af0;
    }
    return null;
  }
  function _0x31ad9f(_0x2f22fb) {
    if (typeof _0x2f22fb !== "string" || _0x2f22fb.length === 0) {
      return null;
    }
    for (var _0x54d37a = 0; _0x54d37a < _0x4a90f9.length; _0x54d37a++) {
      try {
        var _0xdab297 = _0x2f22fb.match(_0x4a90f9[_0x54d37a]);
        if (_0xdab297 && _0xdab297.groups && _0xdab297.groups.episode != null) {
          var _0x2895fb = parseInt(_0xdab297.groups.episode, 10);
          if (isFinite(_0x2895fb) && _0x2895fb >= 0 && _0x2895fb <= 9999) {
            return _0x2895fb;
          }
        }
      } catch (_0x553c16) {}
    }
    return null;
  }
  function _0x1c6271(_0x4f5a78) {
    if (typeof _0x4f5a78 !== "string") {
      return "";
    }
    return _0x4f5a78.toLowerCase().replace(/[^\w\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function _0x28cecb(_0x3cb5a3, _0x28d1ab) {
    if (typeof _0x3cb5a3 !== "string" || typeof _0x28d1ab !== "string") {
      return 0;
    }
    if (_0x3cb5a3.length === 0 || _0x28d1ab.length === 0) {
      return 0;
    }
    if (typeof _0x40f6d2.cbJaroWinkler === "function") {
      try {
        return _0x40f6d2.cbJaroWinkler(_0x3cb5a3, _0x28d1ab);
      } catch (_0x11f954) {}
    }
    if (_0x3cb5a3 === _0x28d1ab) {
      return 1;
    }
    if (_0x3cb5a3.indexOf(_0x28d1ab) >= 0 || _0x28d1ab.indexOf(_0x3cb5a3) >= 0) {
      return 0.85;
    }
    return 0;
  }
  function _0x17323a(_0xa2232e, _0x257d60, _0x4914d7) {
    if (!_0x257d60 || typeof _0x257d60 !== "object") {
      return {
        score: 0,
        reason: "invalid candidate",
        shortcut: false
      };
    }
    var _0x4397e0 = _0x1c6271(_0xa2232e.title || "");
    if (_0x4397e0.length === 0) {
      return {
        score: 0,
        reason: "empty query.title",
        shortcut: false
      };
    }
    var _0x292164 = _0x1c6271(_0x257d60.title || _0x257d60.name || "");
    var _0x47e12b = _0x1c6271(_0x257d60.original_title || _0x257d60.original_name || "");
    var _0x59dbe1 = 0;
    var _0x5ad4c0 = [];
    var _0x905f41 = false;
    if (_0x292164.length > 0 && _0x4397e0 === _0x292164) {
      _0x59dbe1 = Math.max(_0x59dbe1, 0.8);
      _0x5ad4c0.push("title-exact");
    } else if (_0x47e12b.length > 0 && _0x4397e0 === _0x47e12b) {
      _0x59dbe1 = Math.max(_0x59dbe1, 0.85);
      _0x5ad4c0.push("original-exact");
    }
    if (_0x59dbe1 < 0.85 && _0x4914d7 && Array.isArray(_0x4914d7.aliases)) {
      for (var _0x173a63 = 0; _0x173a63 < _0x4914d7.aliases.length; _0x173a63++) {
        var _0x2bcb67 = _0x1c6271(_0x4914d7.aliases[_0x173a63]);
        if (_0x2bcb67.length > 0 && (_0x2bcb67 === _0x292164 || _0x2bcb67 === _0x47e12b)) {
          _0x59dbe1 = Math.max(_0x59dbe1, 0.88);
          _0x5ad4c0.push("alias-exact");
          break;
        }
      }
    }
    if (_0x59dbe1 < 0.55) {
      if (_0x292164.length > 0 && (_0x4397e0.indexOf(_0x292164) >= 0 || _0x292164.indexOf(_0x4397e0) >= 0)) {
        _0x59dbe1 = Math.max(_0x59dbe1, 0.55);
        _0x5ad4c0.push("title-contain");
      }
      if (_0x47e12b.length > 0 && (_0x4397e0.indexOf(_0x47e12b) >= 0 || _0x47e12b.indexOf(_0x4397e0) >= 0)) {
        _0x59dbe1 = Math.max(_0x59dbe1, 0.45);
        _0x5ad4c0.push("original-contain");
      }
    }
    if (_0x59dbe1 < 0.55 && _0x292164.length > 0) {
      var _0x91bc62 = _0x28cecb(_0x4397e0, _0x292164);
      var _0x345181 = _0x91bc62 * 0.75;
      if (_0x345181 > _0x59dbe1) {
        _0x59dbe1 = _0x345181;
        _0x5ad4c0.push("jw=" + _0x91bc62.toFixed(2));
      }
    }
    if (_0xa2232e.year != null) {
      var _0x372e55 = parseInt(_0xa2232e.year, 10);
      if (isFinite(_0x372e55) && _0x372e55 > 0) {
        var _0x4c8800 = (_0x257d60.release_date || _0x257d60.first_air_date || "").substring(0, 4);
        var _0x4650bc = parseInt(_0x4c8800, 10);
        if (isFinite(_0x4650bc) && _0x4650bc > 0) {
          var _0x296f3f = Math.abs(_0x4650bc - _0x372e55);
          if (_0x296f3f === 0) {
            _0x59dbe1 += 0.15;
            _0x5ad4c0.push("year-exact");
          } else if (_0x296f3f === 1) {
            _0x59dbe1 += 0.08;
            _0x5ad4c0.push("year±1");
          } else if (_0x296f3f >= 5) {
            _0x59dbe1 -= 0.25;
            _0x5ad4c0.push("year-far-" + _0x296f3f);
          } else if (_0x296f3f >= 2) {
            _0x59dbe1 -= 0.1;
            _0x5ad4c0.push("year-off-" + _0x296f3f);
          }
        }
      }
    }
    if (_0x4914d7 && _0x4914d7.type) {
      var _0x36cfbe = _0x257d60.media_type || (_0x257d60.first_air_date ? "tv" : "movie");
      if (_0x36cfbe === _0x4914d7.type) {
        _0x59dbe1 += 0.08;
        _0x5ad4c0.push("type-match");
      } else {
        _0x59dbe1 -= 0.1;
        _0x5ad4c0.push("type-mismatch");
      }
    }
    if (_0x257d60.popularity && typeof _0x257d60.popularity === "number") {
      var _0x41c254 = Math.min(0.05, Math.log10(1 + _0x257d60.popularity) * 0.02);
      _0x59dbe1 += _0x41c254;
      if (_0x41c254 >= 0.01) {
        _0x5ad4c0.push("pop+" + _0x41c254.toFixed(3));
      }
    }
    if (_0x59dbe1 >= 0.95 && (_0x5ad4c0.indexOf("title-exact") >= 0 || _0x5ad4c0.indexOf("original-exact") >= 0)) {
      _0x905f41 = true;
    }
    if (_0x59dbe1 > 1) {
      _0x59dbe1 = 1;
    }
    if (_0x59dbe1 < 0) {
      _0x59dbe1 = 0;
    }
    return {
      score: _0x59dbe1,
      reason: _0x5ad4c0.join("+") || "no-match",
      shortcut: _0x905f41
    };
  }
  function _0x58979a(_0x4ccc34, _0x44c9c5, _0x30ec3f) {
    try {
      if (!_0x4ccc34 || typeof _0x4ccc34 !== "object") {
        return null;
      }
      if (!Array.isArray(_0x44c9c5) || _0x44c9c5.length === 0) {
        return null;
      }
      var _0x2329d7 = _0x30ec3f || {};
      var _0x49c974 = _0x40f6d2.PLAYER_CONFIG && _0x40f6d2.PLAYER_CONFIG.scraping && _0x40f6d2.PLAYER_CONFIG.scraping.cascade || {};
      var _0x450ca0 = typeof _0x2329d7.accept === "number" && _0x2329d7.accept > 0 ? _0x2329d7.accept : typeof _0x49c974.accept === "number" && _0x49c974.accept > 0 ? _0x49c974.accept : 0.85;
      var _0x21f43d = typeof _0x2329d7.reject === "number" && _0x2329d7.reject >= 0 ? _0x2329d7.reject : typeof _0x49c974.reject === "number" && _0x49c974.reject >= 0 ? _0x49c974.reject : 0.4;
      var _0x370efb = _0x44c9c5;
      var _0x86f4a0 = -1;
      var _0x3c6349 = 0;
      var _0x32c03b = "";
      for (var _0x49aee1 = 0; _0x49aee1 < _0x370efb.length; _0x49aee1++) {
        var _0x1cc26a = _0x17323a(_0x4ccc34, _0x370efb[_0x49aee1], _0x2329d7);
        if (_0x1cc26a.score > _0x3c6349) {
          _0x3c6349 = _0x1cc26a.score;
          _0x86f4a0 = _0x49aee1;
          _0x32c03b = _0x1cc26a.reason;
        }
        if (_0x1cc26a.shortcut && _0x1cc26a.score >= _0x450ca0) {
          return {
            best: _0x370efb[_0x49aee1],
            score: _0x1cc26a.score,
            reason: _0x1cc26a.reason,
            shortcut: true,
            index: _0x49aee1
          };
        }
      }
      if (_0x86f4a0 < 0 || _0x3c6349 < _0x21f43d) {
        return null;
      }
      return {
        best: _0x370efb[_0x86f4a0],
        score: _0x3c6349,
        reason: _0x32c03b,
        shortcut: false,
        index: _0x86f4a0,
        accepted: _0x3c6349 >= _0x450ca0
      };
    } catch (_0x339168) {
      console.warn("[polaris-cascade] cascadeMatch 顶层异常 fall through:", _0x339168 && _0x339168.message || _0x339168);
      return null;
    }
  }
  _0x195867.scoring.cascadeMatch = _0x58979a;
  _0x195867.scoring.scoreCandidate = _0x17323a;
  _0x195867.scoring.extractEpisodeFromFilename = _0x31ad9f;
  _0x195867.scoring.sonarrLikeChineseRegexes = _0x3b7469;
  _0x195867.scoring.episodePatterns = _0x4a90f9;
  _0x195867.scoring.chineseNumeralToInt = _0x1305c7;
  _0x195867.scoring.simpleNorm = _0x1c6271;
  _0x195867.scoring._cascadeLoaded = true;
  _0x195867.register("polaris-cascade", async function () {
    if (_0x3b7469.length !== 12) {
      throw new Error("Sonarr 中文 regex 数量异常:" + _0x3b7469.length);
    }
    if (_0x4a90f9.length !== 9) {
      throw new Error("Episode pattern 数量异常:" + _0x4a90f9.length);
    }
  });
})(typeof window !== "undefined" ? window : this);