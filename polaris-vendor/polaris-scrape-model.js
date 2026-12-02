/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-scrape-model.js
 * 中文文案: 推荐 · Polaris 安全规则, Plex 兼容, Jellyfin 兼容, Emby 标准
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x4bca28, _0x5142b4) {
  'use strict';

  var _0x2007f2 = _0x5142b4();
  if (typeof module === "object" && module.exports) {
    module.exports = _0x2007f2;
  }
  if (_0x4bca28) {
    _0x4bca28.PolarisScrapeModel = _0x2007f2;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  'use strict';

  var _0x1b3f67 = 2;
  var _0x2079e3 = /\.(?:3g2|3gp|asf|avi|bdmv|divx|dvr-ms|evo|f4v|flv|ifo|iso|m1v|m2p|m2t|m2ts|m2v|m4v|mkv|mov|mp2|mp4|mpe|mpeg|mpg|mpls|mts|mxf|ogm|ogv|ps|rec|rm|rmvb|strm|ts|vob|vro|webm|wmv|wtv)$/i;
  var _0x54c6e3 = Object.freeze({
    title: true,
    year: true,
    yearPart: true,
    type: true,
    tmdbId: true,
    tmdbTag: true,
    episodeCode: true,
    season: true,
    episode: true,
    episodeEnd: true,
    episodeTitle: true,
    part: true,
    partPart: true,
    resolution: true,
    source: true,
    videoCodec: true,
    audioCodec: true,
    releaseGroup: true,
    quality: true,
    qualityPart: true
  });
  var _0x119c3a = Object.freeze({
    polaris: Object.freeze({
      id: "polaris",
      label: "推荐 · Polaris 安全规则",
      movie: "{title}{yearPart} {tmdbTag}{partPart}{qualityPart}",
      tv: "{title}{yearPart} {tmdbTag} - {episodeCode}{partPart}{qualityPart}",
      requiresTypedId: true
    }),
    plex: Object.freeze({
      id: "plex",
      label: "Plex 兼容",
      movie: "{title}{yearPart} {tmdbTag}{partPart}{qualityPart}",
      tv: "{title}{yearPart} {tmdbTag} - {episodeCode}{partPart}{qualityPart}",
      requiresTypedId: true
    }),
    jellyfin: Object.freeze({
      id: "jellyfin",
      label: "Jellyfin 兼容",
      movie: "{title}{yearPart} [tmdbid-{tmdbId}]{partPart}{qualityPart}",
      tv: "{title}{yearPart} [tmdbid-{tmdbId}] - {episodeCode}{partPart}{qualityPart}",
      requiresTypedId: true
    }),
    emby: Object.freeze({
      id: "emby",
      label: "Emby 标准",
      movie: "{title}{yearPart} [tmdbid={tmdbId}]{partPart}{qualityPart}",
      tv: "{title}{yearPart} [tmdbid={tmdbId}] - {episodeCode}{partPart}{qualityPart}",
      requiresTypedId: true
    })
  });
  function _0x35b755(_0x2e1a72) {
    if (_0x2e1a72 == null) {
      return "";
    } else {
      return String(_0x2e1a72);
    }
  }
  function _0x4bd5d5(_0x412d51, _0x3dd2a5, _0x1d07a6) {
    var _0x5af818 = Number(_0x412d51);
    if (!Number.isFinite(_0x5af818) || Math.floor(_0x5af818) !== _0x5af818) {
      return null;
    }
    if (_0x3dd2a5 != null && _0x5af818 < _0x3dd2a5) {
      return null;
    }
    if (_0x1d07a6 != null && _0x5af818 > _0x1d07a6) {
      return null;
    }
    return _0x5af818;
  }
  function _0x5c8029(_0x12d536) {
    var _0xd9d0cb = /^(\d{4})-(\d{2})-(\d{2})$/.exec(_0x35b755(_0x12d536).trim());
    if (!_0xd9d0cb) {
      return false;
    }
    var _0x5596bb = Number(_0xd9d0cb[1]);
    var _0xda1dab = Number(_0xd9d0cb[2]);
    var _0x48052 = Number(_0xd9d0cb[3]);
    if (_0x5596bb < 1800 || _0x5596bb > 2199 || _0xda1dab < 1 || _0xda1dab > 12 || _0x48052 < 1 || _0x48052 > 31) {
      return false;
    }
    var _0x1067fc = new Date(Date.UTC(_0x5596bb, _0xda1dab - 1, _0x48052));
    return _0x1067fc.getUTCFullYear() === _0x5596bb && _0x1067fc.getUTCMonth() === _0xda1dab - 1 && _0x1067fc.getUTCDate() === _0x48052;
  }
  function _0x1cc9f9(_0x455cd1, _0x3a25dd, _0x4d3815, _0x54b919, _0x3815d4) {
    if (_0x455cd1 === "aired") {
      if (_0x54b919 < _0x3a25dd) {
        return false;
      }
      if (_0x54b919 === _0x3a25dd && _0x3815d4 < _0x4d3815) {
        return false;
      }
      return true;
    }
    return _0x3815d4 >= _0x4d3815;
  }
  function _0x9b7989(_0x41523a) {
    var _0x3d0ed4 = _0x35b755(_0x41523a).trim().toLowerCase();
    if (_0x3d0ed4 === "series" || _0x3d0ed4 === "show" || _0x3d0ed4 === "tvshow") {
      _0x3d0ed4 = "tv";
    }
    if (_0x3d0ed4 === "film") {
      _0x3d0ed4 = "movie";
    }
    if (_0x3d0ed4 === "tv" || _0x3d0ed4 === "movie") {
      return _0x3d0ed4;
    } else {
      return null;
    }
  }
  function _0x57c20b(_0x504cca) {
    var _0x53055a = _0x35b755(_0x504cca).trim();
    var _0x1f1288 = Number(_0x504cca);
    return /^\d+$/.test(_0x53055a) && Number.isSafeInteger(_0x1f1288) && _0x1f1288 > 0;
  }
  function _0x12abc0(_0x1cfc29, _0x3fe6ac) {
    var _0x330457 = _0x9b7989(_0x1cfc29);
    if (!_0x330457 || !_0x57c20b(_0x3fe6ac)) {
      return null;
    }
    var _0x5d10b0 = Number(_0x3fe6ac);
    return Object.freeze({
      provider: "tmdb",
      type: _0x330457,
      id: _0x5d10b0,
      contentId: "tmdb:" + _0x330457 + ":" + _0x5d10b0
    });
  }
  function _0x51756d(_0x4c5866, _0x51dc51) {
    var _0x551ddb = _0x35b755(_0x4c5866).trim().replace(/\\/g, "/").replace(/\/{2,}/g, "/");
    if (_0x551ddb.length > 1) {
      _0x551ddb = _0x551ddb.replace(/\/+$/, "");
    }
    if (_0x51dc51 === "local" && /^[a-z]:/i.test(_0x551ddb)) {
      _0x551ddb = _0x551ddb.charAt(0).toUpperCase() + _0x551ddb.slice(1);
    }
    return _0x551ddb || "/";
  }
  function _0x842523(_0x298b12) {
    var _0x295eb4 = _0x298b12 || {};
    var _0x1e7a0d = _0x35b755(_0x295eb4.cloudType).trim().toLowerCase();
    var _0x2809f8 = _0x35b755(_0x295eb4.sourceId).trim();
    var _0x38bb46 = _0x51756d(_0x295eb4.parentPath || _0x295eb4.path, _0x1e7a0d);
    if (!_0x1e7a0d || !_0x2809f8 || !_0x38bb46) {
      return "";
    }
    return [_0x1e7a0d, _0x2809f8, _0x38bb46].join("::");
  }
  function _0x4cdb47(_0x17d142, _0x2ff55b, _0x443399) {
    var _0x1e906e = _0x35b755(_0x443399).trim().toLowerCase();
    var _0x1a52cb = _0x35b755(_0x2ff55b).trim();
    var _0x536492 = _0x51756d(_0x17d142, _0x1e906e);
    if (!_0x536492 || _0x1e906e === "dlna") {
      return "";
    }
    if (!_0x1a52cb) {
      if (_0x1e906e !== "local") {
        return "";
      }
      _0x1a52cb = "local";
    }
    return "v2::" + _0x1a52cb + "::" + _0x536492;
  }
  function _0x66ced(_0x53882b) {
    var _0x178d33 = _0x35b755(_0x53882b).trim();
    if (!_0x178d33) {
      return null;
    }
    if (/^\d+$/.test(_0x178d33)) {
      return _0x4bd5d5(Number(_0x178d33), 0, 99999);
    }
    var _0x245b57 = {
      零: 0,
      〇: 0,
      一: 1,
      二: 2,
      两: 2,
      兩: 2,
      三: 3,
      四: 4,
      五: 5,
      六: 6,
      七: 7,
      八: 8,
      九: 9
    };
    var _0x5a80e9 = {
      十: 10,
      百: 100,
      千: 1000,
      万: 10000,
      萬: 10000
    };
    if (/^[零〇一二两兩三四五六七八九]+$/.test(_0x178d33)) {
      var _0x26518e = "";
      for (var _0x237708 = 0; _0x237708 < _0x178d33.length; _0x237708++) {
        _0x26518e += String(_0x245b57[_0x178d33.charAt(_0x237708)]);
      }
      return _0x4bd5d5(Number(_0x26518e), 0, 99999);
    }
    var _0x1744a9 = 0;
    var _0x5e6661 = 0;
    var _0x4772aa = 0;
    for (var _0x1b445e = 0; _0x1b445e < _0x178d33.length; _0x1b445e++) {
      var _0x4c6bd9 = _0x178d33.charAt(_0x1b445e);
      if (_0x245b57[_0x4c6bd9] != null) {
        _0x4772aa = _0x245b57[_0x4c6bd9];
        continue;
      }
      var _0xeb9aeb = _0x5a80e9[_0x4c6bd9];
      if (!_0xeb9aeb) {
        return null;
      }
      if (_0xeb9aeb === 10000) {
        _0x5e6661 += _0x4772aa;
        _0x1744a9 += (_0x5e6661 || 1) * _0xeb9aeb;
        _0x5e6661 = 0;
        _0x4772aa = 0;
      } else {
        _0x5e6661 += (_0x4772aa || 1) * _0xeb9aeb;
        _0x4772aa = 0;
      }
    }
    var _0x123589 = _0x1744a9 + _0x5e6661 + _0x4772aa;
    return _0x4bd5d5(_0x123589, 0, 99999);
  }
  function _0x37a401(_0x299b42) {
    return _0x35b755(_0x299b42).replace(/^.*[\\/]/, "").replace(_0x2079e3, "");
  }
  function _0x407d5d(_0x915c50) {
    var _0x3005bc = _0x37a401(_0x915c50);
    var _0x80e25 = /(?:^|[ ._-])(?:cd|disc|disk|dvd|part|pt)[ ._-]*([1-9]\d?|[a-d])(?=$|[ ._\-\[\(])/i.exec(_0x3005bc);
    if (_0x80e25) {
      return "pt" + _0x35b755(_0x80e25[1]).toLowerCase();
    } else {
      return "";
    }
  }
  function _0xe94f3(_0x565b4d) {
    var _0x14649b = Object.create(null);
    var _0x2c7a12 = [];
    (_0x565b4d || []).forEach(function (_0x64a15e) {
      var _0x580544 = _0x4bd5d5(_0x64a15e, 0, 99999);
      if (_0x580544 == null || _0x14649b[_0x580544]) {
        return;
      }
      _0x14649b[_0x580544] = true;
      _0x2c7a12.push(_0x580544);
    });
    return _0x2c7a12;
  }
  function _0x19f6ae(_0x4ae8ce, _0x44bb38, _0x171749) {
    return {
      schemaVersion: _0x1b3f67,
      kind: "episode",
      orderMode: _0x4ae8ce,
      season: null,
      seasonEnd: null,
      episodes: [],
      entries: [],
      ranges: [],
      airDate: null,
      isMulti: false,
      isSpecial: false,
      confidence: 0,
      marker: _0x44bb38 || "",
      markerStart: _0x171749 == null ? -1 : _0x171749,
      evidence: []
    };
  }
  function _0x4bfb47(_0xabe9b9, _0x132c57, _0x53af47) {
    var _0x5757d0 = _0x132c57 == null ? null : _0x4bd5d5(_0x132c57, 0, 999);
    var _0x48592c = _0x4bd5d5(_0x53af47, 0, 99999);
    if (_0x48592c == null) {
      return;
    }
    var _0x3f3210 = String(_0x5757d0 == null ? "" : _0x5757d0) + ":" + String(_0x48592c);
    for (var _0x3aed30 = 0; _0x3aed30 < _0xabe9b9.entries.length; _0x3aed30++) {
      if (_0xabe9b9.entries[_0x3aed30]._key === _0x3f3210) {
        return;
      }
    }
    _0xabe9b9.entries.push({
      season: _0x5757d0,
      episode: _0x48592c,
      _key: _0x3f3210
    });
    _0xabe9b9.episodes.push(_0x48592c);
  }
  function _0x33ebce(_0x3b19bf) {
    if (!_0x3b19bf || !_0x3b19bf.entries.length) {
      return _0x3b19bf;
    }
    _0x3b19bf.episodes = _0xe94f3(_0x3b19bf.episodes);
    _0x3b19bf.entries.forEach(function (_0x391b72) {
      delete _0x391b72._key;
    });
    if (_0x3b19bf.season == null && _0x3b19bf.entries[0].season != null) {
      _0x3b19bf.season = _0x3b19bf.entries[0].season;
    }
    if (_0x3b19bf.seasonEnd == null && _0x3b19bf.entries[_0x3b19bf.entries.length - 1].season != null) {
      _0x3b19bf.seasonEnd = _0x3b19bf.entries[_0x3b19bf.entries.length - 1].season;
    }
    _0x3b19bf.isMulti = _0x3b19bf.entries.length > 1 || _0x3b19bf.ranges.length > 0;
    _0x3b19bf.isSpecial = _0x3b19bf.orderMode === "aired" && _0x3b19bf.season === 0;
    return _0x3b19bf;
  }
  function _0x18a1b1(_0x3f56d6) {
    return _0x11f90e(_0x33ebce(_0x3f56d6));
  }
  function _0x372561(_0x121d43) {
    var _0x118a7b = _0x37a401(_0x121d43).replace(/[Ｓｓ]/g, "S").replace(/[Ｅｅ]/g, "E").replace(/[０-９]/g, function (_0x214aca) {
      return String.fromCharCode(_0x214aca.charCodeAt(0) - 65248);
    });
    var _0x26e769;
    var _0x4257cc = null;
    _0x26e769 = /(?:^|[^\d])((?:18|19|20|21)\d{2})[-._](0[1-9]|1[0-2])[-._](0[1-9]|[12]\d|3[01])(?:[^\d]|$)/.exec(_0x118a7b);
    if (_0x26e769 && _0x5c8029(_0x26e769[1] + "-" + _0x26e769[2] + "-" + _0x26e769[3])) {
      _0x4257cc = _0x19f6ae("date", _0x26e769[0].trim(), _0x26e769.index + (_0x26e769[0].length - _0x26e769[0].trimStart().length));
      _0x4257cc.airDate = _0x26e769[1] + "-" + _0x26e769[2] + "-" + _0x26e769[3];
      _0x4257cc.confidence = 0.98;
      _0x4257cc.evidence.push({
        source: "filename",
        rule: "air_date",
        value: _0x4257cc.airDate,
        confidence: 0.98
      });
    }
    _0x26e769 = /\b(?:Season|Series)\s*[._ -]*(\d{1,3})\s*[._ -]*(?:Episodes?|Ep)\s*[._ -]*(\d{1,5})(?:v\d+)?(?:\s*[-~～至到]\s*(?:(?:Episodes?|Ep)\s*[._ -]*)?(\d{1,5})(?:v\d+)?)?(?=$|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x118a7b);
    if (_0x26e769) {
      var _0x4eac8d = Number(_0x26e769[1]);
      var _0x440b35 = Number(_0x26e769[2]);
      var _0x33d8e0 = _0x19f6ae("aired", _0x26e769[0], _0x26e769.index);
      _0x33d8e0.season = _0x4eac8d;
      _0x33d8e0.seasonEnd = _0x4eac8d;
      _0x33d8e0.confidence = 0.985;
      _0x4bfb47(_0x33d8e0, _0x4eac8d, _0x440b35);
      if (_0x26e769[3] != null && Number(_0x26e769[3]) !== _0x440b35) {
        var _0x1d5999 = Number(_0x26e769[3]);
        if (!_0x1cc9f9("aired", _0x4eac8d, _0x440b35, _0x4eac8d, _0x1d5999)) {
          return null;
        }
        _0x4bfb47(_0x33d8e0, _0x4eac8d, _0x1d5999);
        _0x33d8e0.ranges.push({
          seasonStart: _0x4eac8d,
          episodeStart: _0x440b35,
          seasonEnd: _0x4eac8d,
          episodeEnd: _0x1d5999
        });
      }
      _0x33d8e0.evidence.push({
        source: "filename",
        rule: "season_episode_words",
        value: _0x26e769[0],
        confidence: 0.985
      });
      return _0x18a1b1(_0x33d8e0);
    }
    _0x26e769 = /S(\d{1,3})\s*[._ -]*(?:E(?:P)?|Episode)\s*[._ -]*(\d{1,5})(?:v\d+)?(?=$|E|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x118a7b);
    if (_0x26e769) {
      var _0x405168 = Number(_0x26e769[1]);
      var _0x1aa66a = Number(_0x26e769[2]);
      var _0x478961 = _0x19f6ae("aired", _0x26e769[0], _0x26e769.index);
      _0x478961.season = _0x405168;
      _0x478961.seasonEnd = _0x405168;
      _0x478961.confidence = 0.995;
      _0x4bfb47(_0x478961, _0x405168, _0x1aa66a);
      var _0x1012e2 = _0x118a7b.slice(_0x26e769.index);
      var _0x51be97 = _0x26e769[0].length;
      var _0x58b4a8 = _0x1012e2.slice(_0x51be97);
      var _0x347078 = _0x405168;
      var _0x48ded0 = _0x1aa66a;
      while (_0x58b4a8) {
        var _0x29e152 = /^\s*[-~～至到]\s*S(\d{1,3})\s*[._ -]*(?:E(?:P)?|Episode)\s*[._ -]*(\d{1,5})(?:v\d+)?(?=$|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x58b4a8);
        var _0x5f4467 = !_0x29e152 ? /^\s*[-~～至到]\s*(?:(?:E(?:P)?|Episode)\s*[._ -]*)?(\d{1,5})(?:v\d+)?(?=$|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x58b4a8) : null;
        var _0x3f0639 = !_0x29e152 && !_0x5f4467 ? /^[._\s,+&-]+S(\d{1,3})\s*[._ -]*(?:E(?:P)?|Episode)\s*[._ -]*(\d{1,5})(?:v\d+)?(?=$|E|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x58b4a8) : null;
        var _0x2f98dd = !_0x29e152 && !_0x5f4467 && !_0x3f0639 ? /^[._\s,+&]*(?:E(?:P)?|Episode)\s*[._ -]*(\d{1,5})(?:v\d+)?(?=$|E|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x58b4a8) : null;
        var _0x3ce57 = _0x29e152 || _0x5f4467 || _0x3f0639 || _0x2f98dd;
        if (!_0x3ce57 || !_0x3ce57[0]) {
          break;
        }
        if (_0x29e152) {
          var _0xed0f97 = Number(_0x29e152[1]);
          var _0x4b5d55 = Number(_0x29e152[2]);
          if (!_0x1cc9f9("aired", _0x347078, _0x48ded0, _0xed0f97, _0x4b5d55)) {
            return null;
          }
          _0x478961.ranges.push({
            seasonStart: _0x347078,
            episodeStart: _0x48ded0,
            seasonEnd: _0xed0f97,
            episodeEnd: _0x4b5d55
          });
          _0x4bfb47(_0x478961, _0xed0f97, _0x4b5d55);
          _0x347078 = _0xed0f97;
          _0x48ded0 = _0x4b5d55;
        } else if (_0x5f4467) {
          var _0x3a4e73 = Number(_0x5f4467[1]);
          if (!_0x1cc9f9("aired", _0x347078, _0x48ded0, _0x347078, _0x3a4e73)) {
            return null;
          }
          _0x478961.ranges.push({
            seasonStart: _0x347078,
            episodeStart: _0x48ded0,
            seasonEnd: _0x347078,
            episodeEnd: _0x3a4e73
          });
          _0x4bfb47(_0x478961, _0x347078, _0x3a4e73);
          _0x48ded0 = _0x3a4e73;
        } else if (_0x3f0639) {
          _0x347078 = Number(_0x3f0639[1]);
          _0x48ded0 = Number(_0x3f0639[2]);
          _0x4bfb47(_0x478961, _0x347078, _0x48ded0);
        } else {
          _0x48ded0 = Number(_0x2f98dd[1]);
          _0x4bfb47(_0x478961, _0x347078, _0x48ded0);
        }
        _0x478961.seasonEnd = _0x347078;
        _0x51be97 += _0x3ce57[0].length;
        _0x58b4a8 = _0x58b4a8.slice(_0x3ce57[0].length);
      }
      _0x478961.marker = _0x1012e2.slice(0, _0x51be97);
      _0x478961.evidence.push({
        source: "filename",
        rule: "sxxeyy",
        value: _0x478961.marker,
        confidence: 0.995
      });
      return _0x18a1b1(_0x478961);
    }
    _0x26e769 = /(?:^|[.\s_\-\[\(【（])(\d{1,3})x(\d{1,5})(?:v\d+)?(?=$|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x118a7b);
    if (_0x26e769) {
      var _0x1a5435 = Number(_0x26e769[1]);
      var _0xe82df8 = Number(_0x26e769[2]);
      var _0x43d146 = _0x19f6ae("aired", _0x26e769[0].trim(), _0x26e769.index);
      _0x43d146.season = _0x1a5435;
      _0x43d146.seasonEnd = _0x1a5435;
      _0x43d146.confidence = 0.98;
      _0x4bfb47(_0x43d146, _0x1a5435, _0xe82df8);
      var _0x4825f1 = _0x118a7b.slice(_0x26e769.index);
      var _0x1a4adf = _0x26e769[0].length;
      var _0x4a1b95 = _0x4825f1.slice(_0x1a4adf);
      var _0x2c49bd = _0x1a5435;
      var _0x21fd15 = _0xe82df8;
      while (_0x4a1b95) {
        var _0x152177 = /^\s*[-~～至到]\s*(\d{1,3})x(\d{1,5})(?:v\d+)?(?=$|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x4a1b95);
        var _0x3573ba = !_0x152177 ? /^\s*[-~～至到]\s*(\d{1,5})(?:v\d+)?(?=$|[.\s_,+&\-\[\]()【】（）])(?!\s*x)/i.exec(_0x4a1b95) : null;
        var _0x2678da = !_0x152177 && !_0x3573ba ? /^[._\s,+&-]+(\d{1,3})x(\d{1,5})(?:v\d+)?(?=$|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x4a1b95) : null;
        var _0x122c4b = _0x152177 || _0x3573ba || _0x2678da;
        if (!_0x122c4b || !_0x122c4b[0]) {
          break;
        }
        if (_0x152177) {
          var _0x403469 = Number(_0x152177[1]);
          var _0x5c6bfa = Number(_0x152177[2]);
          if (!_0x1cc9f9("aired", _0x2c49bd, _0x21fd15, _0x403469, _0x5c6bfa)) {
            return null;
          }
          _0x43d146.ranges.push({
            seasonStart: _0x2c49bd,
            episodeStart: _0x21fd15,
            seasonEnd: _0x403469,
            episodeEnd: _0x5c6bfa
          });
          _0x4bfb47(_0x43d146, _0x403469, _0x5c6bfa);
          _0x2c49bd = _0x403469;
          _0x21fd15 = _0x5c6bfa;
        } else if (_0x3573ba) {
          var _0x382679 = Number(_0x3573ba[1]);
          if (!_0x1cc9f9("aired", _0x2c49bd, _0x21fd15, _0x2c49bd, _0x382679)) {
            return null;
          }
          _0x43d146.ranges.push({
            seasonStart: _0x2c49bd,
            episodeStart: _0x21fd15,
            seasonEnd: _0x2c49bd,
            episodeEnd: _0x382679
          });
          _0x4bfb47(_0x43d146, _0x2c49bd, _0x382679);
          _0x21fd15 = _0x382679;
        } else {
          _0x2c49bd = Number(_0x2678da[1]);
          _0x21fd15 = Number(_0x2678da[2]);
          _0x4bfb47(_0x43d146, _0x2c49bd, _0x21fd15);
        }
        _0x43d146.seasonEnd = _0x2c49bd;
        _0x1a4adf += _0x122c4b[0].length;
        _0x4a1b95 = _0x4a1b95.slice(_0x122c4b[0].length);
      }
      _0x43d146.marker = _0x4825f1.slice(0, _0x1a4adf).trim();
      _0x43d146.evidence.push({
        source: "filename",
        rule: "nxn",
        value: _0x43d146.marker,
        confidence: 0.98
      });
      return _0x18a1b1(_0x43d146);
    }
    var _0x27de3b = /(?:第\s*)?([零〇一二两兩三四五六七八九十百千\d]{1,8})\s*季\s*(?:第\s*)?([零〇一二两兩三四五六七八九十百千\d]{1,8})\s*[集话話期回화]\s*[-~～至到]\s*(?:第\s*)?([零〇一二两兩三四五六七八九十百千\d]{1,8})\s*季\s*(?:第\s*)?([零〇一二两兩三四五六七八九十百千\d]{1,8})\s*[集话話期回화]/.exec(_0x118a7b);
    if (_0x27de3b) {
      var _0x47243f = _0x66ced(_0x27de3b[1]);
      var _0x33785b = _0x66ced(_0x27de3b[2]);
      var _0x45a1cf = _0x66ced(_0x27de3b[3]);
      var _0x1f4226 = _0x66ced(_0x27de3b[4]);
      if (_0x47243f != null && _0x33785b != null && _0x45a1cf != null && _0x1f4226 != null) {
        if (!_0x1cc9f9("aired", _0x47243f, _0x33785b, _0x45a1cf, _0x1f4226)) {
          return null;
        }
        var _0x3b60a = _0x19f6ae("aired", _0x27de3b[0], _0x27de3b.index);
        _0x3b60a.season = _0x47243f;
        _0x3b60a.seasonEnd = _0x45a1cf;
        _0x3b60a.confidence = 0.98;
        _0x4bfb47(_0x3b60a, _0x47243f, _0x33785b);
        _0x4bfb47(_0x3b60a, _0x45a1cf, _0x1f4226);
        _0x3b60a.ranges.push({
          seasonStart: _0x47243f,
          episodeStart: _0x33785b,
          seasonEnd: _0x45a1cf,
          episodeEnd: _0x1f4226
        });
        _0x3b60a.evidence.push({
          source: "filename",
          rule: "cjk_cross_season_range",
          value: _0x27de3b[0],
          confidence: 0.98
        });
        return _0x18a1b1(_0x3b60a);
      }
    }
    var _0x280c08 = /(?:第\s*)?([零〇一二两兩三四五六七八九十百千\d]{1,8})\s*季/.exec(_0x118a7b);
    var _0x1e03f8 = /(?:第\s*)?([零〇一二两兩三四五六七八九十百千\d]{1,8})(?:\s*[-~～至到]\s*([零〇一二两兩三四五六七八九十百千\d]{1,8}))?\s*[集话話期回화]/.exec(_0x118a7b);
    if (_0x1e03f8) {
      var _0xaa5113 = _0x66ced(_0x1e03f8[1]);
      var _0x1de6f2 = _0x1e03f8[2] ? _0x66ced(_0x1e03f8[2]) : null;
      if (_0xaa5113 != null && _0xaa5113 <= 99999 && (_0x1de6f2 == null || _0x1de6f2 <= 99999)) {
        var _0x458116 = _0x280c08 ? _0x66ced(_0x280c08[1]) : null;
        var _0x3dbd04 = _0x19f6ae(_0x458116 == null ? "unknown" : "aired", _0x1e03f8[0], _0x1e03f8.index);
        _0x3dbd04.season = _0x458116;
        _0x3dbd04.seasonEnd = _0x458116;
        _0x3dbd04.confidence = _0x458116 == null ? 0.86 : 0.97;
        _0x4bfb47(_0x3dbd04, _0x458116, _0xaa5113);
        if (_0x1de6f2 != null) {
          if (!_0x1cc9f9(_0x458116 == null ? "unknown" : "aired", _0x458116, _0xaa5113, _0x458116, _0x1de6f2)) {
            return null;
          }
          _0x4bfb47(_0x3dbd04, _0x458116, _0x1de6f2);
          _0x3dbd04.ranges.push({
            seasonStart: _0x458116,
            episodeStart: _0xaa5113,
            seasonEnd: _0x458116,
            episodeEnd: _0x1de6f2
          });
        }
        _0x3dbd04.evidence.push({
          source: "filename",
          rule: "cjk_episode",
          value: _0x1e03f8[0],
          confidence: _0x3dbd04.confidence
        });
        return _0x18a1b1(_0x3dbd04);
      }
    }
    _0x26e769 = /(?:^|[.\s_,+&\-\]\)】）〕》」』])(?:E(?:P)?|Episode)\s*[._ -]*(\d{1,5})(?:v\d+)?(?=$|E|[.\s_,+&\-\[\]()【】（）〔〕《》「」『』])/i.exec(_0x118a7b);
    if (_0x26e769) {
      var _0x589160 = _0x19f6ae("absolute", _0x26e769[0].trim(), _0x26e769.index);
      _0x589160.confidence = 0.94;
      var _0x4963f7 = Number(_0x26e769[1]);
      _0x4bfb47(_0x589160, null, _0x4963f7);
      var _0x20be29 = _0x118a7b.slice(_0x26e769.index);
      var _0x19d969 = _0x26e769[0].length;
      var _0x2dcb5a = _0x20be29.slice(_0x19d969);
      var _0x4a4087 = _0x4963f7;
      while (_0x2dcb5a) {
        var _0x54ffae = /^\s*[-~～至到]\s*(?:(?:E(?:P)?|Episode)\s*[._ -]*)?(\d{1,5})(?:v\d+)?(?=$|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x2dcb5a);
        var _0x204fa7 = !_0x54ffae ? /^[._\s,+&]*(?:E(?:P)?|Episode)\s*[._ -]*(\d{1,5})(?:v\d+)?(?=$|E|[.\s_,+&\-\[\]()【】（）])/i.exec(_0x2dcb5a) : null;
        var _0x29758b = _0x54ffae || _0x204fa7;
        if (!_0x29758b || !_0x29758b[0]) {
          break;
        }
        var _0x37b28d = Number(_0x29758b[1]);
        if (_0x54ffae) {
          if (!_0x1cc9f9("absolute", null, _0x4a4087, null, _0x37b28d)) {
            return null;
          }
          _0x589160.ranges.push({
            seasonStart: null,
            episodeStart: _0x4a4087,
            seasonEnd: null,
            episodeEnd: _0x37b28d
          });
        }
        _0x4bfb47(_0x589160, null, _0x37b28d);
        _0x4a4087 = _0x37b28d;
        _0x19d969 += _0x29758b[0].length;
        _0x2dcb5a = _0x2dcb5a.slice(_0x29758b[0].length);
      }
      _0x589160.marker = _0x20be29.slice(0, _0x19d969).trim();
      _0x589160.evidence.push({
        source: "filename",
        rule: "absolute_e",
        value: _0x589160.marker,
        confidence: 0.94
      });
      return _0x18a1b1(_0x589160);
    }
    _0x26e769 = /\s+-\s+(\d{1,5})(?=\s*(?:\[|\(|$))/i.exec(_0x118a7b);
    if (_0x26e769) {
      var _0x34fdc7 = Number(_0x26e769[1]);
      var _0x46ad2c = [360, 480, 540, 576, 720, 1080, 1440, 2160, 4320].indexOf(_0x34fdc7) >= 0;
      if (!_0x46ad2c && (_0x34fdc7 < 1900 || _0x34fdc7 > 2100)) {
        var _0x354109 = _0x19f6ae("absolute", _0x26e769[0].trim(), _0x26e769.index);
        _0x354109.confidence = 0.88;
        _0x4bfb47(_0x354109, null, _0x34fdc7);
        _0x354109.evidence.push({
          source: "filename",
          rule: "anime_absolute",
          value: _0x26e769[0].trim(),
          confidence: 0.88
        });
        return _0x18a1b1(_0x354109);
      }
    }
    if (_0x4257cc) {
      return _0x11f90e(_0x4257cc);
    } else {
      return null;
    }
  }
  function _0x4be98c(_0x1c56f9, _0x465644) {
    if (!_0x465644 || _0x465644.markerStart < 0) {
      return "";
    }
    var _0x11d59b = _0x37a401(_0x1c56f9);
    var _0x2e51d5 = _0x11d59b.slice(0, _0x465644.markerStart);
    _0x2e51d5 = _0x2e51d5.replace(/^\s*(?:(?:\[[^\]]{0,48}\]|【[^】]{0,48}】)\s*)+/, " ");
    _0x2e51d5 = _0x2e51d5.replace(/\b(?:2160p|1080p|720p|480p|4k|8k|uhd|hdr10\+?|hdr|dovi|dv|hevc|x26[45]|h\.?26[45]|web[ ._-]?dl|webrip|blu[ ._-]?ray|bdrip|remux)\b/gi, " ");
    _0x2e51d5 = _0x2e51d5.replace(/^\s*(?:(?:\[\s*\]|【\s*】)\s*)+/, " ");
    _0x2e51d5 = _0x2e51d5.replace(/[._]+/g, " ").replace(/[\s\-–—:：·]+$/g, "").replace(/\s{2,}/g, " ").trim();
    if (_0x2e51d5.length >= 2) {
      return _0x2e51d5;
    } else {
      return "";
    }
  }
  function _0x5d7979(_0x1226c3, _0xb26ff8, _0x249de1, _0x564466, _0x3dc4c0, _0x413fb7) {
    if (_0x564466 == null || _0x564466 === "") {
      return;
    }
    _0x1226c3.push({
      source: _0xb26ff8,
      field: _0x249de1,
      value: _0x564466,
      confidence: Number(_0x3dc4c0 || 0),
      dependencyId: _0x413fb7 || _0xb26ff8
    });
  }
  function _0x3bc63c(_0x310c40, _0x2d507c) {
    var _0x17e785 = _0x2d507c && typeof _0x2d507c === "object" ? _0x2d507c : {};
    var _0xbbd592 = {};
    Object.keys(_0x17e785).forEach(function (_0x2bfc4f) {
      _0xbbd592[_0x2bfc4f] = _0x17e785[_0x2bfc4f];
    });
    var _0x5cda48 = _0x372561(_0x310c40);
    var _0x21b37e = [];
    var _0x1eb1c6 = [];
    var _0x5b5cfe = [];
    var _0x43560d = [];
    var _0x1551eb = _0x35b755(_0x17e785.title).trim();
    if (_0x1551eb) {
      _0x1eb1c6.push({
        value: _0x1551eb,
        source: "legacy-pwparse",
        confidence: 0.72,
        dependencyId: "filename"
      });
      _0x5d7979(_0x21b37e, "legacy-pwparse", "title", _0x1551eb, 0.72, "filename");
    }
    var _0x20a54d = _0x4be98c(_0x310c40, _0x5cda48);
    if (_0x20a54d && _0x20a54d.toLowerCase() !== _0x1551eb.toLowerCase()) {
      _0x1eb1c6.unshift({
        value: _0x20a54d,
        source: "structured-marker-prefix",
        confidence: 0.94,
        dependencyId: "filename"
      });
      _0x5d7979(_0x21b37e, "structured-marker-prefix", "title", _0x20a54d, 0.94, "filename");
      _0xbbd592.title = _0x20a54d;
    }
    if (_0x17e785.year != null && _0x17e785.year !== "") {
      _0x5b5cfe.push({
        value: Number(_0x17e785.year),
        source: "legacy-pwparse",
        confidence: 0.82,
        dependencyId: "filename"
      });
      _0x5d7979(_0x21b37e, "legacy-pwparse", "year", Number(_0x17e785.year), 0.82, "filename");
    }
    if (_0x5cda48) {
      _0xbbd592.episodeSpec = _0x5cda48;
      _0xbbd592.episodeNumbers = _0x5cda48.episodes.slice();
      _0xbbd592.episodeEnd = _0x5cda48.ranges.length ? _0x5cda48.ranges[_0x5cda48.ranges.length - 1].episodeEnd : _0x5cda48.episodes[_0x5cda48.episodes.length - 1] || null;
      _0xbbd592.seasonEnd = _0x5cda48.seasonEnd;
      _0xbbd592.season = _0x5cda48.orderMode === "aired" ? _0x5cda48.season : null;
      _0xbbd592.episode = _0x5cda48.episodes.length ? _0x5cda48.episodes[0] : null;
      _0xbbd592.episodeOrderMode = _0x5cda48.orderMode;
      _0xbbd592.isTV = true;
      _0x43560d.push({
        value: "tv",
        source: "episode-marker",
        confidence: _0x5cda48.confidence,
        dependencyId: "filename"
      });
      _0x5d7979(_0x21b37e, "episode-marker", "episodeSpec", _0x5cda48, _0x5cda48.confidence, "filename");
    } else {
      _0xbbd592.episodeSpec = null;
      _0xbbd592.episodeNumbers = _0x17e785.episode != null ? [Number(_0x17e785.episode)] : [];
      _0xbbd592.episodeEnd = _0x17e785.episode != null ? Number(_0x17e785.episode) : null;
      _0xbbd592.seasonEnd = _0x17e785.season != null ? Number(_0x17e785.season) : null;
      _0xbbd592.episodeOrderMode = _0x17e785.season != null ? "aired" : null;
      if (_0x17e785.isTV) {
        _0x43560d.push({
          value: "tv",
          source: "legacy-pwparse",
          confidence: 0.66,
          dependencyId: "filename"
        });
      }
    }
    _0xbbd592.titleCandidates = _0x1eb1c6;
    _0xbbd592.yearCandidates = _0x5b5cfe;
    _0xbbd592.mediaTypeEvidence = _0x43560d;
    _0xbbd592.parseEvidence = _0x21b37e;
    _0xbbd592.parseSchemaVersion = _0x1b3f67;
    return _0xbbd592;
  }
  function _0x4c1af0(_0x41817b, _0x5333b5, _0x2f4eef) {
    var _0x41477d = _0x3bc63c(_0x41817b, _0x5333b5);
    var _0x34e8e8 = _0x2f4eef && typeof _0x2f4eef === "object" ? _0x2f4eef : null;
    if (!_0x34e8e8) {
      return _0x41477d;
    }
    var _0x15daa3 = _0x35b755(_0x34e8e8.title).trim();
    if (_0x15daa3) {
      _0x41477d.titleCandidates.push({
        value: _0x15daa3,
        source: "anitomy",
        confidence: Number(_0x34e8e8._confidence || 0.84),
        dependencyId: "filename"
      });
      _0x5d7979(_0x41477d.parseEvidence, "anitomy", "title", _0x15daa3, Number(_0x34e8e8._confidence || 0.84), "filename");
    }
    if (_0x34e8e8.year) {
      _0x41477d.yearCandidates.push({
        value: Number(_0x34e8e8.year),
        source: "anitomy",
        confidence: 0.82,
        dependencyId: "filename"
      });
    }
    if (_0x34e8e8.episodeSpec && !_0x41477d.episodeSpec) {
      _0x41477d.episodeSpec = _0x34e8e8.episodeSpec;
      _0x41477d.episodeNumbers = (_0x34e8e8.episodeSpec.episodes || []).slice();
      _0x41477d.episode = _0x41477d.episodeNumbers.length ? _0x41477d.episodeNumbers[0] : null;
      _0x41477d.season = _0x34e8e8.episodeSpec.orderMode === "aired" ? _0x34e8e8.episodeSpec.season : null;
      _0x41477d.episodeOrderMode = _0x34e8e8.episodeSpec.orderMode;
      _0x41477d.isTV = true;
    }
    _0x41477d.parseEvidence.push({
      source: "anitomy",
      field: "parser_result",
      value: _0x34e8e8,
      confidence: Number(_0x34e8e8._confidence || 0.84),
      dependencyId: "filename"
    });
    return _0x41477d;
  }
  function _0x11f90e(_0x34d5b0) {
    if (!_0x34d5b0 || typeof _0x34d5b0 !== "object") {
      return null;
    }
    var _0x33aed3 = _0x35b755(_0x34d5b0.orderMode).trim().toLowerCase();
    if (["aired", "absolute", "date", "unknown"].indexOf(_0x33aed3) < 0) {
      return null;
    }
    var _0x14e5ea = _0x19f6ae(_0x33aed3, _0x35b755(_0x34d5b0.marker), _0x4bd5d5(_0x34d5b0.markerStart, -1, 1000000));
    _0x14e5ea.schemaVersion = _0x1b3f67;
    _0x14e5ea.confidence = Math.max(0, Math.min(1, Number(_0x34d5b0.confidence || 0)));
    _0x14e5ea.evidence = Array.isArray(_0x34d5b0.evidence) ? _0x34d5b0.evidence.slice() : [];
    if (_0x33aed3 === "date") {
      var _0x3b18ac = _0x35b755(_0x34d5b0.airDate).trim();
      if (!_0x5c8029(_0x3b18ac)) {
        return null;
      }
      _0x14e5ea.airDate = _0x3b18ac;
      return _0x14e5ea;
    }
    var _0xe1f4d7 = _0x34d5b0.season == null ? null : _0x4bd5d5(_0x34d5b0.season, 0, 999);
    if (_0x34d5b0.season != null && _0xe1f4d7 == null) {
      return null;
    }
    if (_0x33aed3 === "absolute") {
      _0xe1f4d7 = null;
    }
    if (_0x33aed3 === "unknown" && _0xe1f4d7 != null) {
      _0x33aed3 = _0x14e5ea.orderMode = "aired";
    }
    if (_0x33aed3 === "aired" && _0xe1f4d7 == null) {
      return null;
    }
    _0x14e5ea.season = _0xe1f4d7;
    var _0x6e1aaf = _0x33aed3 !== "aired" || _0x34d5b0.seasonEnd == null ? null : _0x4bd5d5(_0x34d5b0.seasonEnd, 0, 999);
    _0x14e5ea.seasonEnd = _0x6e1aaf == null ? _0xe1f4d7 : _0x6e1aaf;
    if (_0x33aed3 === "aired" && _0x34d5b0.seasonEnd != null && _0x14e5ea.seasonEnd == null) {
      return null;
    }
    if (_0x33aed3 === "aired" && _0x14e5ea.seasonEnd < _0x14e5ea.season) {
      return null;
    }
    var _0x1ddbf8 = Array.isArray(_0x34d5b0.entries) ? _0x34d5b0.entries : [];
    for (var _0x21aa46 = 0; _0x21aa46 < _0x1ddbf8.length; _0x21aa46++) {
      var _0x8d87a9 = _0x1ddbf8[_0x21aa46];
      if (!_0x8d87a9 || _0x8d87a9.episode == null || _0x4bd5d5(_0x8d87a9.episode, 0, 99999) == null) {
        return null;
      }
      var _0x5ed56f = _0x33aed3 === "aired" ? _0x8d87a9.season == null ? _0xe1f4d7 : _0x4bd5d5(_0x8d87a9.season, 0, 999) : null;
      if (_0x33aed3 === "aired" && _0x5ed56f == null) {
        return null;
      }
      _0x4bfb47(_0x14e5ea, _0x5ed56f, _0x8d87a9.episode);
    }
    if (!_0x14e5ea.entries.length) {
      var _0x81c782 = Array.isArray(_0x34d5b0.episodes) ? _0x34d5b0.episodes : [];
      for (var _0x295f93 = 0; _0x295f93 < _0x81c782.length; _0x295f93++) {
        if (_0x4bd5d5(_0x81c782[_0x295f93], 0, 99999) == null) {
          return null;
        }
      }
      _0xe94f3(_0x81c782).forEach(function (_0x21813c) {
        _0x4bfb47(_0x14e5ea, _0xe1f4d7, _0x21813c);
      });
    }
    if (!_0x14e5ea.entries.length && _0x34d5b0.episode != null) {
      if (_0x4bd5d5(_0x34d5b0.episode, 0, 99999) == null) {
        return null;
      }
      _0x4bfb47(_0x14e5ea, _0xe1f4d7, _0x34d5b0.episode);
    }
    if (!_0x14e5ea.entries.length) {
      return null;
    }
    var _0xf85f59 = Array.isArray(_0x34d5b0.ranges) ? _0x34d5b0.ranges : [];
    for (var _0x267516 = 0; _0x267516 < _0xf85f59.length; _0x267516++) {
      var _0x3c8c7b = _0xf85f59[_0x267516];
      if (!_0x3c8c7b) {
        return null;
      }
      var _0x288bc8 = _0x33aed3 === "aired" ? _0x4bd5d5(_0x3c8c7b.seasonStart == null ? _0xe1f4d7 : _0x3c8c7b.seasonStart, 0, 999) : null;
      var _0x5d0b9c = _0x33aed3 === "aired" ? _0x4bd5d5(_0x3c8c7b.seasonEnd == null ? _0x288bc8 : _0x3c8c7b.seasonEnd, 0, 999) : null;
      var _0x2eb63c = _0x4bd5d5(_0x3c8c7b.episodeStart, 0, 99999);
      var _0x3b0f94 = _0x4bd5d5(_0x3c8c7b.episodeEnd, 0, 99999);
      if (_0x2eb63c == null || _0x3b0f94 == null || _0x33aed3 === "aired" && (_0x288bc8 == null || _0x5d0b9c == null)) {
        return null;
      }
      if (!_0x1cc9f9(_0x33aed3, _0x288bc8, _0x2eb63c, _0x5d0b9c, _0x3b0f94)) {
        return null;
      }
      _0x14e5ea.ranges.push({
        seasonStart: _0x288bc8,
        episodeStart: _0x2eb63c,
        seasonEnd: _0x5d0b9c,
        episodeEnd: _0x3b0f94
      });
      _0x4bfb47(_0x14e5ea, _0x288bc8, _0x2eb63c);
      _0x4bfb47(_0x14e5ea, _0x5d0b9c, _0x3b0f94);
    }
    for (var _0x202571 = 1; _0x202571 < _0x14e5ea.ranges.length; _0x202571++) {
      var _0x218bdc = _0x14e5ea.ranges[_0x202571 - 1];
      var _0x978d63 = _0x14e5ea.ranges[_0x202571];
      var _0x6273e3 = _0x33aed3 === "aired" ? _0x978d63.seasonStart > _0x218bdc.seasonEnd || _0x978d63.seasonStart === _0x218bdc.seasonEnd && _0x978d63.episodeStart > _0x218bdc.episodeEnd : _0x978d63.episodeStart > _0x218bdc.episodeEnd;
      if (!_0x6273e3) {
        return null;
      }
    }
    for (var _0x1ebb82 = 1; _0x1ebb82 < _0x14e5ea.entries.length; _0x1ebb82++) {
      var _0x317e80 = _0x14e5ea.entries[_0x1ebb82 - 1];
      var _0x5b5c25 = _0x14e5ea.entries[_0x1ebb82];
      var _0x2d6a15 = _0x33aed3 === "aired" ? _0x1cc9f9("aired", _0x317e80.season, _0x317e80.episode, _0x5b5c25.season, _0x5b5c25.episode) : _0x5b5c25.episode >= _0x317e80.episode;
      if (!_0x2d6a15) {
        return null;
      }
    }
    if (_0x33aed3 === "aired") {
      var _0x1cb15a = _0x14e5ea.entries[0] && _0x14e5ea.entries[0].season;
      var _0x147657 = _0x14e5ea.entries[_0x14e5ea.entries.length - 1] && _0x14e5ea.entries[_0x14e5ea.entries.length - 1].season;
      if (_0x1cb15a !== _0xe1f4d7) {
        return null;
      }
      if (_0x6e1aaf != null && _0x6e1aaf !== _0x147657) {
        return null;
      }
      _0x14e5ea.seasonEnd = _0x147657;
    } else {
      _0x14e5ea.season = null;
      _0x14e5ea.seasonEnd = null;
    }
    return _0x33ebce(_0x14e5ea);
  }
  function _0x5303b3(_0x4e2279, _0x1eb237) {
    var _0x164213 = _0x4bd5d5(_0x4e2279, 0, 99999);
    if (_0x164213 == null) {
      return "";
    }
    return String(_0x164213).padStart(_0x1eb237 || 2, "0");
  }
  function _0x16eb64(_0x276722) {
    var _0xcf53b0 = _0x276722 || {};
    var _0xae5293 = _0xcf53b0.episodeSpec || null;
    if (!_0xae5293 && _0xcf53b0.episode != null) {
      _0xae5293 = {
        orderMode: _0xcf53b0.episodeOrderMode || (_0xcf53b0.season != null ? "aired" : "unknown"),
        season: _0xcf53b0.season != null ? Number(_0xcf53b0.season) : null,
        seasonEnd: _0xcf53b0.seasonEnd != null ? Number(_0xcf53b0.seasonEnd) : _0xcf53b0.season != null ? Number(_0xcf53b0.season) : null,
        episodes: _0xe94f3(_0xcf53b0.episodeNumbers && _0xcf53b0.episodeNumbers.length ? _0xcf53b0.episodeNumbers : [_0xcf53b0.episode, _0xcf53b0.episodeEnd]),
        entries: [],
        ranges: []
      };
    }
    if (!_0xae5293) {
      return "";
    }
    _0xae5293 = _0x11f90e(_0xae5293);
    if (!_0xae5293) {
      return "";
    }
    if (_0xae5293.orderMode === "date") {
      return _0x35b755(_0xae5293.airDate);
    }
    var _0x4216b7 = Array.isArray(_0xae5293.entries) ? _0xae5293.entries.slice() : [];
    if (!_0x4216b7.length) {
      return "";
    }
    var _0x1e8da0 = Array.isArray(_0xae5293.ranges) ? _0xae5293.ranges : [];
    function _0x53013c(_0x437488) {
      return "ABS" + _0x5303b3(_0x437488, Math.max(3, String(_0x437488).length));
    }
    function _0x567c6d(_0x305985) {
      return "E" + _0x5303b3(_0x305985, Math.max(2, String(_0x305985).length));
    }
    function _0x3be073(_0x4ece0c, _0x2583c4) {
      return "S" + _0x5303b3(_0x4ece0c, 2) + "E" + _0x5303b3(_0x2583c4, 2);
    }
    function _0x39620c(_0x406b60) {
      for (var _0x6ef824 = 0; _0x6ef824 < _0x1e8da0.length; _0x6ef824++) {
        var _0x4aa4a1 = _0x1e8da0[_0x6ef824];
        if (_0xae5293.orderMode === "aired") {
          var _0x2e28ba = _0x406b60.season > _0x4aa4a1.seasonStart || _0x406b60.season === _0x4aa4a1.seasonStart && _0x406b60.episode >= _0x4aa4a1.episodeStart;
          var _0x1f9919 = _0x406b60.season < _0x4aa4a1.seasonEnd || _0x406b60.season === _0x4aa4a1.seasonEnd && _0x406b60.episode <= _0x4aa4a1.episodeEnd;
          if (_0x2e28ba && _0x1f9919) {
            return true;
          }
        } else if (_0x406b60.episode >= _0x4aa4a1.episodeStart && _0x406b60.episode <= _0x4aa4a1.episodeEnd) {
          return true;
        }
      }
      return false;
    }
    function _0xca3e0c(_0x10cdc7) {
      if (_0xae5293.orderMode === "absolute") {
        return _0x53013c(_0x10cdc7.episodeStart) + "-" + _0x53013c(_0x10cdc7.episodeEnd);
      }
      if (_0xae5293.orderMode !== "aired") {
        return _0x567c6d(_0x10cdc7.episodeStart) + "-" + _0x567c6d(_0x10cdc7.episodeEnd);
      }
      var _0x599bca = _0x3be073(_0x10cdc7.seasonStart, _0x10cdc7.episodeStart);
      if (Number(_0x10cdc7.seasonEnd) === Number(_0x10cdc7.seasonStart)) {
        return _0x599bca + "-E" + _0x5303b3(_0x10cdc7.episodeEnd, 2);
      } else {
        return _0x599bca + "-" + _0x3be073(_0x10cdc7.seasonEnd, _0x10cdc7.episodeEnd);
      }
    }
    function _0x2ee503(_0x2e58ce) {
      for (var _0x104022 = 0; _0x104022 < _0x1e8da0.length; _0x104022++) {
        var _0x1d601e = _0x1e8da0[_0x104022];
        if (_0xae5293.orderMode === "aired") {
          if (Number(_0x1d601e.seasonStart) === Number(_0x2e58ce.season) && Number(_0x1d601e.episodeStart) === Number(_0x2e58ce.episode)) {
            return _0x1d601e;
          }
        } else if (Number(_0x1d601e.episodeStart) === Number(_0x2e58ce.episode)) {
          return _0x1d601e;
        }
      }
      return null;
    }
    var _0x35c96b = [];
    var _0x144fc9 = null;
    var _0x2a8483 = "";
    function _0x98e8d6() {
      if (_0x2a8483) {
        _0x35c96b.push(_0x2a8483);
      }
      _0x2a8483 = "";
      _0x144fc9 = null;
    }
    _0x4216b7.forEach(function (_0x5951d5) {
      var _0x1922b5 = _0x2ee503(_0x5951d5);
      if (_0x1922b5) {
        _0x98e8d6();
        _0x35c96b.push(_0xca3e0c(_0x1922b5));
        return;
      }
      if (_0x39620c(_0x5951d5)) {
        return;
      }
      if (_0xae5293.orderMode === "absolute") {
        _0x98e8d6();
        _0x35c96b.push(_0x53013c(_0x5951d5.episode));
        return;
      }
      if (_0xae5293.orderMode !== "aired") {
        if (_0x1e8da0.length) {
          _0x98e8d6();
          _0x35c96b.push(_0x567c6d(_0x5951d5.episode));
        } else {
          _0x2a8483 += _0x567c6d(_0x5951d5.episode);
        }
        return;
      }
      if (_0x2a8483 && Number(_0x5951d5.season) === _0x144fc9) {
        _0x2a8483 += "E" + _0x5303b3(_0x5951d5.episode, 2);
        return;
      }
      _0x98e8d6();
      _0x144fc9 = Number(_0x5951d5.season);
      _0x2a8483 = _0x3be073(_0x144fc9, _0x5951d5.episode);
    });
    _0x98e8d6();
    return _0x35c96b.join("+");
  }
  function _0x23ad2d(_0x5bad6a) {
    return _0x35b755(_0x5bad6a).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/[\\/]/g, " ").replace(/\s{2,}/g, " ").trim();
  }
  function _0x480e4c(_0x5e6e78, _0x34331e, _0x2ba99a) {
    var _0xd9dcb1 = _0x34331e || {};
    var _0x5bad6c = _0x2ba99a || {};
    var _0x4375d8 = /^\d{4}$/.test(_0x35b755(_0xd9dcb1.year).trim()) ? _0x35b755(_0xd9dcb1.year).trim() : "";
    var _0x5ea9f2 = Array.isArray(_0x5bad6c.quality) ? _0x5bad6c.quality.filter(Boolean).join(" ") : _0x35b755(_0x5bad6c.quality).trim();
    var _0x7939ac = _0x16eb64(_0x5bad6c);
    var _0x15154f = _0x5bad6c.episodeSpec && _0x5bad6c.episodeSpec.episodes || _0x5bad6c.episodeNumbers || [];
    var _0x336fa1 = _0x35b755(_0x5bad6c.part || _0x407d5d(_0x5bad6c.realName || _0x5bad6c.name || _0x5bad6c.path)).trim().toLowerCase();
    return {
      title: _0x35b755(_0xd9dcb1.title).trim(),
      year: _0x4375d8,
      yearPart: _0x4375d8 ? " (" + _0x4375d8 + ")" : "",
      type: _0x5e6e78.type,
      tmdbId: String(_0x5e6e78.id),
      tmdbTag: "{tmdb-" + _0x5e6e78.id + "}",
      episodeCode: _0x7939ac,
      season: _0x5bad6c.episodeSpec && _0x5bad6c.episodeSpec.season != null ? _0x5bad6c.episodeSpec.season : _0x5bad6c.season,
      episode: _0x15154f.length ? _0x15154f[0] : _0x5bad6c.episode,
      episodeEnd: _0x15154f.length ? _0x15154f[_0x15154f.length - 1] : _0x5bad6c.episodeEnd,
      episodeTitle: _0x35b755(_0x5bad6c.episodeTitle).trim(),
      part: _0x336fa1,
      partPart: _0x336fa1 ? " - " + _0x336fa1 : "",
      resolution: _0x35b755(_0x5bad6c.resolution).trim(),
      source: _0x35b755(_0x5bad6c.source).trim(),
      videoCodec: _0x35b755(_0x5bad6c.videoCodec).trim(),
      audioCodec: _0x35b755(_0x5bad6c.audioCodec).trim(),
      releaseGroup: _0x35b755(_0x5bad6c.releaseGroup).trim(),
      quality: _0x5ea9f2,
      qualityPart: _0x5ea9f2 ? " [" + _0x5ea9f2 + "]" : ""
    };
  }
  function _0x1eb526(_0x1fa2c4, _0x47eaf3) {
    return _0x35b755(_0x1fa2c4).replace(/\{([A-Za-z][A-Za-z0-9]*)(?::(\d{1,2}))?\}/g, function (_0x1b7865, _0x47a305, _0x123c0c) {
      if (!_0x54c6e3[_0x47a305]) {
        return "";
      }
      var _0x39ea4f = _0x47eaf3[_0x47a305];
      if (_0x123c0c) {
        return _0x5303b3(_0x39ea4f, Math.max(1, Math.min(10, Number(_0x123c0c))));
      }
      if (_0x39ea4f == null) {
        return "";
      } else {
        return String(_0x39ea4f);
      }
    });
  }
  function _0x2bc1e2(_0x4dbe26, _0x337f73) {
    return new RegExp("\\{" + _0x337f73 + "(?::\\d{1,2})?\\}").test(_0x35b755(_0x4dbe26));
  }
  function _0x23f3df(_0x13fcf9, _0x1b6858, _0x1c77c2) {
    var _0x4024b2 = _0x9b7989(_0x1b6858);
    var _0x2f5da2 = _0x35b755(_0x13fcf9);
    var _0x36627f = [];
    var _0x10ef32 = [];
    if (!_0x4024b2) {
      _0x36627f.push("invalid_media_type");
    }
    if (!_0x2f5da2.trim()) {
      _0x36627f.push("empty_template");
    }
    var _0x511ba9 = [];
    var _0x217cec;
    var _0x16eb4a = /\{([A-Za-z][A-Za-z0-9]*)(?::\d{1,2})?\}/g;
    while (_0x217cec = _0x16eb4a.exec(_0x2f5da2)) {
      _0x511ba9.push(_0x217cec[1]);
      if (!_0x54c6e3[_0x217cec[1]]) {
        _0x36627f.push("unknown_token:" + _0x217cec[1]);
      }
    }
    if (_0x511ba9.indexOf("title") < 0) {
      _0x36627f.push("missing_title_token");
    }
    if (_0x1c77c2 && _0x511ba9.indexOf("tmdbId") < 0 && _0x511ba9.indexOf("tmdbTag") < 0) {
      _0x36627f.push("missing_tmdb_token");
    }
    if (_0x4024b2 === "tv" && _0x511ba9.indexOf("episodeCode") < 0 && (!(_0x511ba9.indexOf("season") >= 0) || !(_0x511ba9.indexOf("episode") >= 0))) {
      _0x36627f.push("missing_episode_token");
    }
    if (!_0x1c77c2 && _0x511ba9.indexOf("tmdbId") < 0 && _0x511ba9.indexOf("tmdbTag") < 0) {
      _0x10ef32.push("template_without_provider_id");
    }
    return {
      ok: _0x36627f.length === 0,
      errors: _0x36627f,
      warnings: _0x10ef32,
      tokens: _0x511ba9
    };
  }
  function _0x43d990(_0x557830) {
    var _0x8b0294 = _0x557830 || {};
    var _0x3e2a79 = _0x9b7989(_0x8b0294.type || _0x8b0294.identity && _0x8b0294.identity.type);
    if (!_0x3e2a79) {
      return {
        ok: false,
        alias: "",
        reason: "invalid_media_type",
        warnings: []
      };
    }
    var _0x2eb051 = _0x8b0294.draft || {};
    if (!_0x35b755(_0x2eb051.title).trim()) {
      return {
        ok: false,
        alias: "",
        reason: "missing_title",
        warnings: []
      };
    }
    var _0x2243bc = _0x35b755(_0x8b0294.preset || "polaris").trim().toLowerCase();
    var _0x7cb498 = _0x119c3a[_0x2243bc] || _0x119c3a.polaris;
    var _0x2e2952 = _0x480e4c({
      type: _0x3e2a79,
      id: ""
    }, _0x2eb051, _0x8b0294.row || {});
    var _0xde6c69 = [];
    var _0xca7f0 = "";
    if (_0x2243bc === "custom") {
      _0xca7f0 = _0x35b755(_0x8b0294.template);
      var _0x271a01 = _0x23f3df(_0xca7f0, _0x3e2a79, false);
      _0xde6c69 = _0x271a01.warnings.filter(function (_0x13299d) {
        return _0x13299d !== "template_without_provider_id";
      });
      if (!_0x271a01.ok) {
        return {
          ok: false,
          alias: "",
          reason: _0x271a01.errors[0],
          errors: _0x271a01.errors,
          warnings: _0xde6c69
        };
      }
      if (_0x2bc1e2(_0xca7f0, "tmdbId") || _0x2bc1e2(_0xca7f0, "tmdbTag")) {
        return {
          ok: false,
          alias: "",
          reason: "search_template_contains_tmdb_token",
          warnings: _0xde6c69
        };
      }
      if (_0x3e2a79 === "tv") {
        if (!_0x2e2952.episodeCode && _0x2bc1e2(_0xca7f0, "episodeCode")) {
          return {
            ok: false,
            alias: "",
            reason: "episode_mapping_unresolved",
            warnings: _0xde6c69
          };
        }
        if (_0x2e2952.season == null && _0x2bc1e2(_0xca7f0, "season") || _0x2e2952.episode == null && _0x2bc1e2(_0xca7f0, "episode") || _0x2e2952.episodeEnd == null && _0x2bc1e2(_0xca7f0, "episodeEnd")) {
          return {
            ok: false,
            alias: "",
            reason: "episode_mapping_unresolved",
            warnings: _0xde6c69
          };
        }
      }
    } else {
      _0xca7f0 = _0x3e2a79 === "tv" && _0x2e2952.episodeCode ? "{title}{yearPart} - {episodeCode}{partPart}" : "{title}{yearPart}{partPart}";
      if (_0x3e2a79 === "tv" && !_0x2e2952.episodeCode) {
        _0xde6c69.push("episode_mapping_unresolved");
      }
      if (_0x7cb498.warning) {
        _0xde6c69.push(_0x7cb498.warning);
      }
    }
    var _0x4375e1 = _0x23ad2d(_0x1eb526(_0xca7f0, _0x2e2952));
    if (!_0x4375e1) {
      return {
        ok: false,
        alias: "",
        reason: "empty_alias",
        warnings: _0xde6c69
      };
    }
    return {
      ok: true,
      alias: _0x4375e1,
      reason: "ready_for_search",
      phase: "search",
      warnings: _0xde6c69,
      identity: null,
      type: _0x3e2a79,
      template: _0xca7f0,
      episodeCode: _0x2e2952.episodeCode
    };
  }
  function _0x2b54d2(_0x539ede) {
    var _0x23d45d = _0x539ede || {};
    var _0x53c84a = _0x12abc0(_0x23d45d.type || _0x23d45d.identity && _0x23d45d.identity.type, _0x23d45d.tmdbId || _0x23d45d.identity && _0x23d45d.identity.id);
    if (!_0x53c84a) {
      return {
        ok: false,
        alias: "",
        reason: "invalid_typed_identity",
        warnings: []
      };
    }
    var _0x39aa40 = _0x23d45d.draft || {};
    if (!_0x35b755(_0x39aa40.title).trim()) {
      return {
        ok: false,
        alias: "",
        reason: "missing_title",
        warnings: []
      };
    }
    var _0xb0cf27 = _0x35b755(_0x23d45d.preset || "polaris").trim().toLowerCase();
    var _0x225fc3 = _0x119c3a[_0xb0cf27] || _0x119c3a.polaris;
    var _0x60f83c = _0xb0cf27 === "custom" ? _0x35b755(_0x23d45d.template) : _0x35b755(_0x225fc3[_0x53c84a.type]);
    var _0x1f5c94 = _0xb0cf27 === "custom" ? _0x23d45d.requireTypedId !== false : _0x225fc3.requiresTypedId !== false;
    var _0x463a4c = _0x23f3df(_0x60f83c, _0x53c84a.type, _0x1f5c94);
    if (!_0x463a4c.ok) {
      return {
        ok: false,
        alias: "",
        reason: _0x463a4c.errors[0],
        errors: _0x463a4c.errors,
        warnings: _0x463a4c.warnings
      };
    }
    var _0x152c8d = _0x480e4c(_0x53c84a, _0x39aa40, _0x23d45d.row || {});
    if (_0x53c84a.type === "tv") {
      if (!_0x152c8d.episodeCode && _0x2bc1e2(_0x60f83c, "episodeCode")) {
        return {
          ok: false,
          alias: "",
          reason: "episode_mapping_unresolved",
          warnings: _0x463a4c.warnings
        };
      }
      if (_0x152c8d.season == null && _0x2bc1e2(_0x60f83c, "season") || _0x152c8d.episode == null && _0x2bc1e2(_0x60f83c, "episode") || _0x152c8d.episodeEnd == null && _0x2bc1e2(_0x60f83c, "episodeEnd")) {
        return {
          ok: false,
          alias: "",
          reason: "episode_mapping_unresolved",
          warnings: _0x463a4c.warnings
        };
      }
      var _0x34e217 = _0x23d45d.row && _0x23d45d.row.episodeSpec;
      var _0x1ffd82 = _0x34e217 && Array.isArray(_0x34e217.episodes) ? _0xe94f3(_0x34e217.episodes) : _0xe94f3(_0x23d45d.row && _0x23d45d.row.episodeNumbers || []);
      var _0x2c2503 = !!_0x34e217 && (!!_0x34e217.isMulti || !!Array.isArray(_0x34e217.entries) && !!(_0x34e217.entries.length > 1) || !!Array.isArray(_0x34e217.ranges) && !!(_0x34e217.ranges.length > 0));
      if ((_0x2c2503 || _0x1ffd82.length > 1) && !_0x2bc1e2(_0x60f83c, "episodeCode")) {
        return {
          ok: false,
          alias: "",
          reason: "multi_episode_template_requires_episode_code",
          warnings: _0x463a4c.warnings
        };
      }
    }
    var _0x258a07 = _0x23ad2d(_0x1eb526(_0x60f83c, _0x152c8d));
    if (!_0x258a07) {
      return {
        ok: false,
        alias: "",
        reason: "empty_alias",
        warnings: _0x463a4c.warnings
      };
    }
    return {
      ok: true,
      alias: _0x258a07,
      reason: "ready",
      warnings: _0x463a4c.warnings.concat(_0x225fc3.warning ? [_0x225fc3.warning] : []),
      identity: _0x53c84a,
      template: _0x60f83c,
      episodeCode: _0x152c8d.episodeCode
    };
  }
  function _0xf63d57(_0x5953dc) {
    var _0x188f58 = _0x5953dc || {};
    return {
      schemaVersion: _0x1b3f67,
      status: _0x35b755(_0x188f58.status || "pending"),
      reason: _0x35b755(_0x188f58.reason || ""),
      identity: _0x188f58.identity ? _0x12abc0(_0x188f58.identity.type, _0x188f58.identity.id) : null,
      score: Number.isFinite(Number(_0x188f58.score)) ? Number(_0x188f58.score) : 0,
      margin: Number.isFinite(Number(_0x188f58.margin)) ? Number(_0x188f58.margin) : 0,
      evidence: Array.isArray(_0x188f58.evidence) ? _0x188f58.evidence.slice() : [],
      candidates: Array.isArray(_0x188f58.candidates) ? _0x188f58.candidates.slice() : [],
      episodeMappingStatus: _0x35b755(_0x188f58.episodeMappingStatus || ""),
      createdAt: Number(_0x188f58.createdAt || Date.now())
    };
  }
  return Object.freeze({
    SCHEMA_VERSION: _0x1b3f67,
    PRESETS: _0x119c3a,
    VALID_TOKENS: _0x54c6e3,
    normalizeMediaType: _0x9b7989,
    validTmdbId: _0x57c20b,
    makeTypedIdentity: _0x12abc0,
    normalizePath: _0x51756d,
    makeDirectoryKey: _0x842523,
    makeAliasKey: _0x4cdb47,
    chineseNumberToInt: _0x66ced,
    parsePartToken: _0x407d5d,
    parseEpisodeSpec: _0x372561,
    enrichLegacyParse: _0x3bc63c,
    mergeParsedEvidence: _0x4c1af0,
    normalizeEpisodeSpec: _0x11f90e,
    episodeCode: _0x16eb64,
    validateTemplate: _0x23f3df,
    composeAlias: _0x2b54d2,
    composeSearchAlias: _0x43d990,
    sanitizeAlias: _0x23ad2d,
    createDecisionTrace: _0xf63d57
  });
});