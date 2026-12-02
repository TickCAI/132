/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/nfo-render.js
 * 全局导出: cbNfoLoadForVideo, cbNfoUtils
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  var _0x4ca153 = "nfo_";
  var _0x25a022 = 5000;
  var _0x5368cd = 10485760;
  var _0x209b43 = 5;
  var _0x2a4bfa = 500;
  var _0xff4208 = 604800000;
  var _0x23eae9 = Object.create(null);
  var _0x16b524 = [];
  function _0x31254e(_0x3cb54c) {
    var _0x1df73a = _0x23eae9[_0x3cb54c];
    if (!_0x1df73a) {
      return undefined;
    }
    if (Date.now() - _0x1df73a.timestamp > _0xff4208) {
      delete _0x23eae9[_0x3cb54c];
      var _0x2cde46 = _0x16b524.indexOf(_0x3cb54c);
      if (_0x2cde46 >= 0) {
        _0x16b524.splice(_0x2cde46, 1);
      }
      return undefined;
    }
    return _0x1df73a.data;
  }
  function _0x3be471(_0x4dad74, _0x3378a9) {
    var _0x47d504 = _0x16b524.indexOf(_0x4dad74);
    if (_0x47d504 >= 0) {
      _0x16b524.splice(_0x47d504, 1);
    }
    while (_0x16b524.length >= _0x2a4bfa) {
      var _0x23cc6c = _0x16b524.shift();
      if (_0x23cc6c) {
        delete _0x23eae9[_0x23cc6c];
      }
    }
    _0x23eae9[_0x4dad74] = {
      data: _0x3378a9,
      timestamp: Date.now()
    };
    _0x16b524.push(_0x4dad74);
  }
  function _0x4c9b04(_0x1e94f4) {
    if (!_0x1e94f4 || typeof _0x1e94f4 !== "string") {
      return null;
    }
    try {
      var _0x18a3d3 = atob(_0x1e94f4);
      var _0x21abcc = _0x18a3d3.length;
      var _0x5c8e40 = new Uint8Array(_0x21abcc);
      for (var _0x8bafda = 0; _0x8bafda < _0x21abcc; _0x8bafda++) {
        _0x5c8e40[_0x8bafda] = _0x18a3d3.charCodeAt(_0x8bafda);
      }
      return _0x509682(_0x5c8e40);
    } catch (_0x13f8c3) {
      return null;
    }
  }
  function _0x509682(_0x5aebc9) {
    if (!_0x5aebc9 || !_0x5aebc9.length) {
      return null;
    }
    try {
      if (_0x5aebc9.length >= 3 && _0x5aebc9[0] === 239 && _0x5aebc9[1] === 187 && _0x5aebc9[2] === 191) {
        return new TextDecoder("utf-8").decode(_0x5aebc9.slice(3));
      }
      if (_0x5aebc9.length >= 2 && _0x5aebc9[0] === 254 && _0x5aebc9[1] === 255) {
        try {
          return new TextDecoder("utf-16be").decode(_0x5aebc9.slice(2));
        } catch (_0x25062f) {}
      }
      if (_0x5aebc9.length >= 2 && _0x5aebc9[0] === 255 && _0x5aebc9[1] === 254) {
        try {
          return new TextDecoder("utf-16le").decode(_0x5aebc9.slice(2));
        } catch (_0x435ed8) {}
      }
      var _0x1bf8af = new TextDecoder("utf-8", {
        fatal: false
      }).decode(_0x5aebc9);
      var _0x4f46d6 = (_0x1bf8af.match(/\uFFFD/g) || []).length;
      if (_0x4f46d6 > 5 || _0x4f46d6 > 0 && _0x1bf8af.length < 200 && _0x4f46d6 * 10 > _0x1bf8af.length) {
        try {
          var _0x1c1141 = new TextDecoder("gbk").decode(_0x5aebc9);
          if (_0x1c1141 && _0x1c1141.length > 0) {
            return _0x1c1141;
          }
        } catch (_0x543d0d) {
          try {
            var _0x158af1 = new TextDecoder("gb18030").decode(_0x5aebc9);
            if (_0x158af1) {
              return _0x158af1;
            }
          } catch (_0x2bc9e0) {}
        }
      }
      return _0x1bf8af;
    } catch (_0x310fdb) {
      try {
        return new TextDecoder("iso-8859-1").decode(_0x5aebc9);
      } catch (_0x20267c) {
        return null;
      }
    }
  }
  function _0x570982(_0x16d206, _0x1dceb8, _0x1f3a97) {
    function _0x173c6a() {
      return new Promise(function (_0x557cce) {
        try {
          var _0x332fd1 = new XMLHttpRequest();
          _0x332fd1.open("GET", _0x16d206, true, _0x1dceb8 || undefined, _0x1f3a97 || undefined);
          _0x332fd1.responseType = "arraybuffer";
          _0x332fd1.timeout = _0x25a022;
          _0x332fd1.withCredentials = true;
          if (_0x1dceb8 && _0x1f3a97) {
            try {
              var _0x2b1851 = "Basic " + btoa(unescape(encodeURIComponent(_0x1dceb8 + ":" + _0x1f3a97)));
              _0x332fd1.setRequestHeader("Authorization", _0x2b1851);
            } catch (_0x1eb4ff) {}
          }
          _0x332fd1.onreadystatechange = function () {
            if (_0x332fd1.readyState !== 4) {
              return;
            }
            if (_0x332fd1.status >= 200 && _0x332fd1.status < 300) {
              try {
                var _0xe7792e = new Uint8Array(_0x332fd1.response);
                if (_0xe7792e.length > _0x5368cd) {
                  _0x557cce({
                    data: null,
                    retryable: false
                  });
                  return;
                }
                _0x557cce({
                  data: _0xe7792e,
                  retryable: false
                });
              } catch (_0x1f3795) {
                _0x557cce({
                  data: null,
                  retryable: false
                });
              }
            } else if (_0x332fd1.status >= 400 && _0x332fd1.status < 500) {
              _0x557cce({
                data: null,
                retryable: false
              });
            } else {
              _0x557cce({
                data: null,
                retryable: true
              });
            }
          };
          _0x332fd1.onerror = function () {
            _0x557cce({
              data: null,
              retryable: true
            });
          };
          _0x332fd1.ontimeout = function () {
            _0x557cce({
              data: null,
              retryable: true
            });
          };
          _0x332fd1.send();
        } catch (_0x1bf825) {
          _0x557cce({
            data: null,
            retryable: false
          });
        }
      });
    }
    return _0x173c6a().then(function (_0x4e7338) {
      if (_0x4e7338.data) {
        return _0x4e7338.data;
      }
      if (!_0x4e7338.retryable) {
        return null;
      }
      return new Promise(function (_0x25ae96) {
        setTimeout(function () {
          _0x173c6a().then(function (_0x263223) {
            _0x25ae96(_0x263223.data);
          });
        }, 800);
      });
    });
  }
  function _0x980125(_0x56fd06, _0x55ed74, _0x115cf5) {
    if (!_0x56fd06 || !_0x55ed74) {
      return null;
    }
    var _0x4a4883 = _0x115cf5 === "smb" || _0x115cf5 === "local" ? "\\" : "/";
    var _0x81ff89 = -1;
    for (var _0x24b2d4 = _0x56fd06.length - 1; _0x24b2d4 >= 0; _0x24b2d4--) {
      if (_0x56fd06.charAt(_0x24b2d4) === "\\" || _0x56fd06.charAt(_0x24b2d4) === "/") {
        _0x81ff89 = _0x24b2d4;
        break;
      }
    }
    if (_0x81ff89 < 0) {
      return _0x55ed74;
    }
    var _0x30eda6 = _0x56fd06.charAt(_0x81ff89);
    return _0x56fd06.substring(0, _0x81ff89 + 1) + _0x55ed74;
  }
  function _0x48068c(_0x464f09) {
    if (!_0x464f09) {
      return null;
    }
    var _0x44c916 = _0x464f09.lastIndexOf(".");
    if (_0x44c916 <= 0) {
      return _0x464f09 + ".nfo";
    }
    return _0x464f09.substring(0, _0x44c916) + ".nfo";
  }
  function _0x1c36ba(_0x45af1a, _0x1c8720) {
    var _0x3dfbb3 = [];
    if (!_0x45af1a || !_0x45af1a.path) {
      return _0x3dfbb3;
    }
    var _0x4b3819 = _0x45af1a.name || _0x45af1a.title || "";
    var _0x575c3b = _0x48068c(_0x4b3819);
    if (_0x575c3b) {
      var _0x1e6c1d = _0x980125(_0x45af1a.path, _0x575c3b, _0x1c8720);
      if (_0x1e6c1d) {
        _0x3dfbb3.push({
          path: _0x1e6c1d,
          kind: "same",
          priority: 1
        });
      }
    }
    var _0x451a0c = _0x980125(_0x45af1a.path, "tvshow.nfo", _0x1c8720);
    if (_0x451a0c) {
      _0x3dfbb3.push({
        path: _0x451a0c,
        kind: "tvshow",
        priority: 2
      });
    }
    var _0x6e906 = _0x980125(_0x45af1a.path, "season.nfo", _0x1c8720);
    if (_0x6e906) {
      _0x3dfbb3.push({
        path: _0x6e906,
        kind: "season",
        priority: 3
      });
    }
    var _0xd2bff = _0x980125(_0x45af1a.path, "movie.nfo", _0x1c8720);
    if (_0xd2bff) {
      _0x3dfbb3.push({
        path: _0xd2bff,
        kind: "movie",
        priority: 4
      });
    }
    return _0x3dfbb3;
  }
  async function _0x1d4358(_0x5506d3, _0x401622, _0x427410, _0x42a63e) {
    try {
      if (_0x5506d3 === "webdav" || _0x5506d3 === "cd2" || _0x5506d3 === "openlist") {
        if (!_0x401622 || !_0x401622.url) {
          return null;
        }
        var _0x3ef5cb = String(_0x427410 || "").split("/").map(function (_0x381e17) {
          if (_0x381e17) {
            return encodeURIComponent(_0x381e17).replace(/%2F/gi, "/");
          } else {
            return "";
          }
        }).join("/");
        var _0x59e24a = _0x401622.url + _0x3ef5cb;
        var _0x18dfcc = await _0x570982(_0x59e24a, _0x401622.username, _0x401622.password);
        if (!_0x18dfcc) {
          return null;
        }
        return _0x509682(_0x18dfcc);
      }
      if (_0x5506d3 === "dlna") {
        if (!_0x42a63e) {
          return null;
        }
        var _0x498902 = await _0x570982(_0x42a63e, null, null);
        if (!_0x498902) {
          return null;
        }
        return _0x509682(_0x498902);
      }
      if (!window.ipcRenderer || !window.ipcRenderer.invoke) {
        return null;
      }
      var _0x2be7ae = null;
      if (_0x5506d3 === "smb") {
        _0x2be7ae = "nas-smb-read-file";
      } else if (_0x5506d3 === "sftp") {
        _0x2be7ae = "nas-sftp-read-file";
      } else if (_0x5506d3 === "local") {
        _0x2be7ae = "local-read-file";
      } else {
        return null;
      }
      var _0x3452b1 = await window.ipcRenderer.invoke(_0x2be7ae, _0x427410);
      if (!_0x3452b1 || !_0x3452b1.success || !_0x3452b1.base64) {
        return null;
      }
      return _0x4c9b04(_0x3452b1.base64);
    } catch (_0x369314) {
      return null;
    }
  }
  function _0x3562a1(_0x360189) {
    if (!_0x360189 || typeof _0x360189 !== "string") {
      return null;
    }
    if (_0x360189.charCodeAt(0) === 65279) {
      _0x360189 = _0x360189.substring(1);
    }
    _0x360189 = _0x360189.replace(/^[\s\uFEFF\xA0]+/, "");
    if (!_0x360189.indexOf("<") < 0) {
      return null;
    }
    try {
      var _0x31e8b8 = new DOMParser();
      var _0x1aaafd = _0x31e8b8.parseFromString(_0x360189, "text/xml");
      var _0x3c5f67 = _0x1aaafd.querySelector("parsererror");
      if (_0x3c5f67) {
        _0x1aaafd = _0x31e8b8.parseFromString(_0x360189, "text/html");
      }
      var _0x308a85 = _0x1aaafd.documentElement || _0x1aaafd;
      if (!_0x308a85) {
        return null;
      }
      var _0x157338 = ["episodedetails", "movie", "tvshow", "musicvideo", "season"];
      var _0x506d99 = null;
      for (var _0x558b24 = 0; _0x558b24 < _0x157338.length; _0x558b24++) {
        var _0x4ab4f9 = _0x1aaafd.getElementsByTagName(_0x157338[_0x558b24]);
        if (_0x4ab4f9 && _0x4ab4f9.length > 0) {
          _0x506d99 = _0x4ab4f9[0];
          break;
        }
      }
      if (!_0x506d99) {
        _0x506d99 = _0x308a85;
      }
      function _0x5f576b(_0x78b0a6) {
        if (!_0x506d99) {
          return "";
        }
        var _0x31a709 = _0x506d99.getElementsByTagName(_0x78b0a6);
        if (!_0x31a709 || !_0x31a709.length) {
          return "";
        }
        var _0x4c4b46 = _0x31a709[0].textContent || "";
        return _0x4c4b46.trim();
      }
      function _0x356c51(_0x4fb7c8) {
        if (!_0x506d99) {
          return [];
        }
        var _0x4de4ff = _0x506d99.getElementsByTagName(_0x4fb7c8);
        var _0x1899a7 = [];
        if (!_0x4de4ff) {
          return _0x1899a7;
        }
        for (var _0x1e0a57 = 0; _0x1e0a57 < _0x4de4ff.length; _0x1e0a57++) {
          var _0x378106 = (_0x4de4ff[_0x1e0a57].textContent || "").trim();
          if (_0x378106) {
            _0x1899a7.push(_0x378106);
          }
        }
        return _0x1899a7;
      }
      function _0x15e05d(_0x10b97e, _0x186bf9) {
        if (!_0x506d99) {
          return "";
        }
        var _0x3c920d = _0x506d99.getElementsByTagName(_0x10b97e);
        if (!_0x3c920d || !_0x3c920d.length) {
          return "";
        }
        return _0x3c920d[0].getAttribute(_0x186bf9) || "";
      }
      var _0x91bd1b = {};
      _0x91bd1b.title = _0x5f576b("title");
      _0x91bd1b.originaltitle = _0x5f576b("originaltitle");
      _0x91bd1b.sorttitle = _0x5f576b("sorttitle");
      _0x91bd1b.year = _0x5f576b("year");
      _0x91bd1b.plot = _0x5f576b("plot") || _0x5f576b("outline");
      _0x91bd1b.outline = _0x5f576b("outline");
      _0x91bd1b.tagline = _0x5f576b("tagline");
      var _0x57c58a = _0x506d99.querySelector ? _0x506d99.querySelector("ratings rating value") : null;
      if (_0x57c58a) {
        _0x91bd1b.rating = (_0x57c58a.textContent || "").trim();
      } else {
        _0x91bd1b.rating = _0x5f576b("rating") || _0x5f576b("userrating");
      }
      _0x91bd1b.mpaa = _0x5f576b("mpaa");
      _0x91bd1b.votes = _0x5f576b("votes");
      _0x91bd1b.runtime = parseInt(_0x5f576b("runtime"), 10) || 0;
      _0x91bd1b.genres = _0x356c51("genre");
      _0x91bd1b.studios = _0x356c51("studio");
      _0x91bd1b.countries = _0x356c51("country");
      _0x91bd1b.directors = _0x356c51("director");
      _0x91bd1b.writers = _0x356c51("writer") || _0x356c51("credits");
      var _0x2ef710 = _0x506d99.getElementsByTagName ? _0x506d99.getElementsByTagName("actor") : [];
      _0x91bd1b.actors = [];
      for (var _0x5caa88 = 0; _0x5caa88 < _0x2ef710.length; _0x5caa88++) {
        var _0x29af32 = _0x2ef710[_0x5caa88];
        var _0x5c47a9 = _0x29af32.getElementsByTagName("name");
        var _0x4bb49e = _0x29af32.getElementsByTagName("role");
        var _0x10b7da = _0x29af32.getElementsByTagName("thumb");
        if (_0x5c47a9 && _0x5c47a9.length > 0) {
          _0x91bd1b.actors.push({
            name: (_0x5c47a9[0].textContent || "").trim(),
            role: _0x4bb49e && _0x4bb49e.length > 0 ? (_0x4bb49e[0].textContent || "").trim() : "",
            thumb: _0x10b7da && _0x10b7da.length > 0 ? (_0x10b7da[0].textContent || "").trim() : ""
          });
        }
      }
      _0x91bd1b.season = parseInt(_0x5f576b("season"), 10);
      _0x91bd1b.episode = parseInt(_0x5f576b("episode"), 10);
      if (isNaN(_0x91bd1b.season)) {
        _0x91bd1b.season = null;
      }
      if (isNaN(_0x91bd1b.episode)) {
        _0x91bd1b.episode = null;
      }
      _0x91bd1b.aired = _0x5f576b("aired") || _0x5f576b("premiered");
      _0x91bd1b.showtitle = _0x5f576b("showtitle");
      var _0x21efd6 = _0x506d99.getElementsByTagName ? _0x506d99.getElementsByTagName("uniqueid") : [];
      _0x91bd1b.uniqueids = {};
      for (var _0x2772ce = 0; _0x2772ce < _0x21efd6.length; _0x2772ce++) {
        var _0x12a374 = _0x21efd6[_0x2772ce];
        var _0x1eb8a3 = _0x12a374.getAttribute("type") || "unknown";
        var _0x48c057 = (_0x12a374.textContent || "").trim();
        if (_0x48c057) {
          _0x91bd1b.uniqueids[_0x1eb8a3] = _0x48c057;
        }
      }
      if (Object.keys(_0x91bd1b.uniqueids).length === 0) {
        var _0x1d6db7 = _0x506d99.getElementsByTagName ? _0x506d99.getElementsByTagName("id") : [];
        if (_0x1d6db7 && _0x1d6db7.length > 0) {
          var _0x403866 = (_0x1d6db7[0].textContent || "").trim();
          if (_0x403866) {
            _0x91bd1b.uniqueids.default = _0x403866;
          }
        }
      }
      _0x91bd1b.tmdbid = _0x5f576b("tmdbid") || _0x5f576b("tmdb_id") || _0x5f576b("tmdb");
      _0x91bd1b.imdbid = _0x5f576b("imdbid") || _0x5f576b("imdb_id") || _0x5f576b("imdb");
      _0x91bd1b.tvdbid = _0x5f576b("tvdbid") || _0x5f576b("tvdb_id") || _0x5f576b("tvdb");
      var _0x5903e9 = _0x506d99.getElementsByTagName ? _0x506d99.getElementsByTagName("thumb") : [];
      _0x91bd1b.thumbs = [];
      for (var _0x1a4ebc = 0; _0x1a4ebc < _0x5903e9.length; _0x1a4ebc++) {
        var _0x4866c8 = _0x5903e9[_0x1a4ebc];
        var _0x581830 = _0x4866c8.parentNode;
        if (_0x581830 && _0x581830.tagName) {
          var _0x2adc48 = _0x581830.tagName.toLowerCase();
          if (_0x2adc48 === "actor" || _0x2adc48 === "fanart") {
            continue;
          }
        }
        var _0x26fd8f = (_0x4866c8.textContent || "").trim();
        if (!_0x26fd8f) {
          continue;
        }
        _0x91bd1b.thumbs.push({
          url: _0x26fd8f,
          aspect: _0x4866c8.getAttribute("aspect") || "",
          type: _0x4866c8.getAttribute("type") || ""
        });
      }
      _0x91bd1b.fanarts = [];
      var _0x50b69e = _0x506d99.getElementsByTagName ? _0x506d99.getElementsByTagName("fanart") : [];
      for (var _0x1a7c9f = 0; _0x1a7c9f < _0x50b69e.length; _0x1a7c9f++) {
        var _0x3e4c53 = _0x50b69e[_0x1a7c9f];
        var _0x201aee = _0x3e4c53.getElementsByTagName("thumb");
        if (_0x201aee && _0x201aee.length > 0) {
          for (var _0x3b97aa = 0; _0x3b97aa < _0x201aee.length; _0x3b97aa++) {
            var _0xed0a5f = (_0x201aee[_0x3b97aa].textContent || "").trim();
            if (_0xed0a5f) {
              _0x91bd1b.fanarts.push(_0xed0a5f);
            }
          }
        } else {
          var _0x2d6e5b = (_0x3e4c53.textContent || "").trim();
          if (_0x2d6e5b && _0x2d6e5b.indexOf("<") < 0) {
            _0x91bd1b.fanarts.push(_0x2d6e5b);
          }
        }
      }
      try {
        var _0x309687 = _0x506d99.querySelector("fileinfo > streamdetails") || _0x506d99.querySelector("streamdetails");
        if (_0x309687) {
          var _0x4fcc65 = {};
          var _0x6fdfef = _0x309687.querySelector("video");
          if (_0x6fdfef) {
            var _0x50b8ce = _0x6fdfef.querySelector("hdrtype");
            if (_0x50b8ce && _0x50b8ce.textContent) {
              _0x4fcc65.hdrtype = _0x50b8ce.textContent.trim().toLowerCase();
            }
            var _0xedc673 = _0x6fdfef.querySelector("codec");
            if (_0xedc673 && _0xedc673.textContent) {
              _0x4fcc65.codec = _0xedc673.textContent.trim().toLowerCase();
            }
            var _0x3be7eb = _0x6fdfef.querySelector("width");
            if (_0x3be7eb && _0x3be7eb.textContent) {
              var _0x1e95e9 = parseInt(_0x3be7eb.textContent, 10);
              if (!isNaN(_0x1e95e9) && _0x1e95e9 > 0) {
                _0x4fcc65.width = _0x1e95e9;
              }
            }
            var _0x440253 = _0x6fdfef.querySelector("height");
            if (_0x440253 && _0x440253.textContent) {
              var _0x8500e3 = parseInt(_0x440253.textContent, 10);
              if (!isNaN(_0x8500e3) && _0x8500e3 > 0) {
                _0x4fcc65.height = _0x8500e3;
              }
            }
          }
          var _0xe374cf = _0x309687.querySelector("audio");
          if (_0xe374cf) {
            var _0x2c2369 = _0xe374cf.querySelector("codec");
            if (_0x2c2369 && _0x2c2369.textContent) {
              _0x4fcc65.audio_codec = _0x2c2369.textContent.trim().toLowerCase();
            }
            var _0x564fbd = _0xe374cf.querySelector("channels");
            if (_0x564fbd && _0x564fbd.textContent) {
              var _0x3289c8 = parseInt(_0x564fbd.textContent, 10);
              if (!isNaN(_0x3289c8) && _0x3289c8 > 0) {
                _0x4fcc65.audio_channels = _0x3289c8;
              }
            }
          }
          if (Object.keys(_0x4fcc65).length > 0) {
            _0x91bd1b.streamdetails = _0x4fcc65;
          }
        }
      } catch (_0x320b8e) {}
      return _0x91bd1b;
    } catch (_0x366100) {
      return null;
    }
  }
  function _0x10003(_0x19cabe) {
    if (!_0x19cabe) {
      return null;
    }
    var _0x61a5f8 = {};
    if (_0x19cabe.title) {
      _0x61a5f8.title = _0x19cabe.title;
    } else if (_0x19cabe.originaltitle) {
      _0x61a5f8.title = _0x19cabe.originaltitle;
    }
    if (_0x19cabe.year) {
      _0x61a5f8.year = String(_0x19cabe.year);
    }
    try {
      var _0x38c64a = _0x19cabe.uniqueids || {};
      var _0x588139 = _0x38c64a.tmdb || _0x38c64a.tmdbid || _0x38c64a.themoviedb || _0x19cabe.tmdbid || "";
      if (!_0x588139 && _0x38c64a.default && /^\d+$/.test(String(_0x38c64a.default))) {
        _0x588139 = _0x38c64a.default;
      }
      var _0x585a47 = parseInt(String(_0x588139 || "").replace(/[^0-9]/g, ""), 10);
      if (!isNaN(_0x585a47) && _0x585a47 > 0) {
        _0x61a5f8.id = _0x585a47;
        _0x61a5f8.tmdbId = _0x585a47;
      }
      var _0x2e21bd = _0x38c64a.imdb || _0x19cabe.imdbid || "";
      if (_0x2e21bd) {
        _0x61a5f8.imdbId = String(_0x2e21bd).trim();
      }
      var _0x2e3135 = _0x38c64a.tvdb || _0x38c64a.thetvdb || _0x19cabe.tvdbid || "";
      var _0x24e126 = parseInt(String(_0x2e3135 || "").replace(/[^0-9]/g, ""), 10);
      if (!isNaN(_0x24e126) && _0x24e126 > 0) {
        _0x61a5f8.tvdbId = _0x24e126;
      }
    } catch (_0x596581) {}
    if (_0x19cabe.plot) {
      _0x61a5f8.desc = _0x19cabe.plot;
    } else if (_0x19cabe.outline) {
      _0x61a5f8.desc = _0x19cabe.outline;
    }
    if (_0x19cabe.rating) {
      var _0x506d53 = parseFloat(_0x19cabe.rating);
      if (!isNaN(_0x506d53) && _0x506d53 > 0) {
        if (_0x506d53 > 10 && _0x506d53 <= 100) {
          _0x506d53 = _0x506d53 / 10;
        }
        if (_0x506d53 > 10) {
          _0x506d53 = 10;
        }
        _0x61a5f8.rating = _0x506d53.toFixed(1);
      }
    }
    if (_0x19cabe.runtime && _0x19cabe.runtime > 0) {
      var _0xfb6b41 = Math.floor(_0x19cabe.runtime / 60);
      var _0x392d47 = _0x19cabe.runtime % 60;
      _0x61a5f8.duration = _0xfb6b41 > 0 ? _0xfb6b41 + "h " + _0x392d47 + "m" : _0x392d47 + "m";
      _0x61a5f8.durationStr = _0xfb6b41 + ":" + (_0x392d47 < 10 ? "0" + _0x392d47 : _0x392d47) + ":00";
    }
    if (_0x19cabe.genres && _0x19cabe.genres.length > 0) {
      _0x61a5f8.genre = _0x19cabe.genres.join(" / ");
    }
    if (_0x19cabe.thumbs && _0x19cabe.thumbs.length > 0) {
      var _0x4a9f9e = null;
      for (var _0x1b2f6b = 0; _0x1b2f6b < _0x19cabe.thumbs.length; _0x1b2f6b++) {
        if (_0x19cabe.thumbs[_0x1b2f6b].type === "poster" || _0x19cabe.thumbs[_0x1b2f6b].aspect === "poster") {
          _0x4a9f9e = _0x19cabe.thumbs[_0x1b2f6b].url;
          break;
        }
      }
      if (!_0x4a9f9e) {
        _0x4a9f9e = _0x19cabe.thumbs[0].url;
      }
      if (_0x4a9f9e) {
        _0x61a5f8.poster = _0x4a9f9e;
      }
    }
    if (_0x19cabe.fanarts && _0x19cabe.fanarts.length > 0) {
      _0x61a5f8.backdrop = _0x19cabe.fanarts[0];
    }
    if (typeof _0x19cabe.season === "number" && _0x19cabe.season >= 0) {
      _0x61a5f8.season = _0x19cabe.season;
    }
    if (typeof _0x19cabe.episode === "number" && _0x19cabe.episode >= 0) {
      _0x61a5f8.episode = _0x19cabe.episode;
    }
    if (_0x19cabe.title && (typeof _0x19cabe.season === "number" || typeof _0x19cabe.episode === "number")) {
      _0x61a5f8.episodeName = _0x19cabe.title;
    }
    if (_0x19cabe.plot && typeof _0x19cabe.episode === "number") {
      _0x61a5f8.episodeOverview = _0x19cabe.plot;
    }
    if (typeof _0x19cabe.episode === "number") {
      _0x61a5f8.type = "tv";
    }
    _0x61a5f8.matchMode = "nfo";
    _0x61a5f8.tmdbLoaded = true;
    try {
      if (_0x19cabe.streamdetails) {
        var _0xc78d9b = _0x19cabe.streamdetails;
        var _0xd5c298 = [];
        if (_0xc78d9b.width && _0xc78d9b.width >= 3000) {
          _0xd5c298.push("4K");
        } else if (_0xc78d9b.width && _0xc78d9b.width >= 1700) {
          _0xd5c298.push("1080P");
        } else if (_0xc78d9b.width && _0xc78d9b.width >= 1100) {
          _0xd5c298.push("720P");
        } else if (_0xc78d9b.height && _0xc78d9b.height >= 2000) {
          _0xd5c298.push("4K");
        } else if (_0xc78d9b.height && _0xc78d9b.height >= 1000) {
          _0xd5c298.push("1080P");
        } else if (_0xc78d9b.height && _0xc78d9b.height >= 700) {
          _0xd5c298.push("720P");
        }
        if (_0xc78d9b.hdrtype) {
          var _0x55d673 = _0xc78d9b.hdrtype.toLowerCase();
          if (_0x55d673.indexOf("dolby") >= 0 || _0x55d673 === "dv" || _0x55d673 === "dovi") {
            _0xd5c298.push("DOLBY");
          }
          if (_0x55d673.indexOf("hdr10+") >= 0 || _0x55d673.indexOf("hdr10plus") >= 0) {
            _0xd5c298.push("HDR10+");
          } else if (_0x55d673.indexOf("hdr10") >= 0) {
            _0xd5c298.push("HDR10");
          } else if (_0x55d673 === "hdr") {
            _0xd5c298.push("HDR");
          }
          if (_0x55d673.indexOf("hlg") >= 0) {
            _0xd5c298.push("HLG");
          }
        }
        if (_0xc78d9b.codec) {
          var _0x31536b = _0xc78d9b.codec.toLowerCase();
          if (_0x31536b.indexOf("hevc") >= 0 || _0x31536b.indexOf("h265") >= 0 || _0x31536b.indexOf("h.265") >= 0 || _0x31536b === "x265") {
            _0xd5c298.push("HEVC");
          } else if (_0x31536b === "av1") {
            _0xd5c298.push("AV1");
          } else if (_0x31536b.indexOf("h264") >= 0 || _0x31536b.indexOf("h.264") >= 0 || _0x31536b.indexOf("avc") >= 0 || _0x31536b === "x264") {
            _0xd5c298.push("H264");
          }
        }
        if (_0xc78d9b.audio_codec) {
          var _0x38e3c3 = _0xc78d9b.audio_codec.toLowerCase();
          if (_0x38e3c3.indexOf("atmos") >= 0 || _0x38e3c3.indexOf("truehd") >= 0) {
            _0xd5c298.push("ATMOS");
          } else if (_0x38e3c3.indexOf("dtshd") >= 0 || _0x38e3c3.indexOf("dts-hd") >= 0 || _0x38e3c3.indexOf("dtsma") >= 0 || _0x38e3c3.indexOf("dtsx") >= 0) {
            _0xd5c298.push("DTS-HD");
          } else if (_0x38e3c3.indexOf("dts") >= 0) {
            _0xd5c298.push("DTS");
          }
        }
        if (_0xd5c298.length > 0) {
          var _0x4fd3af = {};
          var _0x5ba333 = [];
          for (var _0x588413 = 0; _0x588413 < _0xd5c298.length; _0x588413++) {
            if (!_0x4fd3af[_0xd5c298[_0x588413]]) {
              _0x4fd3af[_0xd5c298[_0x588413]] = true;
              _0x5ba333.push(_0xd5c298[_0x588413]);
            }
          }
          _0x61a5f8.nfoBadges = _0x5ba333;
        }
      }
    } catch (_0x4cacb4) {}
    return _0x61a5f8;
  }
  async function _0x3408af(_0x3dea36, _0x39f648, _0x3dcb5e) {
    if (!_0x3dea36 || !_0x3dea36.path) {
      return null;
    }
    var _0x4ff636 = _0x4ca153 + (_0x39f648 || "") + "_" + _0x3dea36.path;
    try {
      if (typeof _0x31254e === "function") {
        var _0x2362e2 = _0x31254e(_0x4ff636);
        if (_0x2362e2 && _0x2362e2.__nfo === true) {
          return _0x2362e2.update || null;
        }
        if (_0x2362e2 && _0x2362e2.__nfo === false) {
          return null;
        }
      }
    } catch (_0x36999b) {}
    var _0x3faab1 = _0x1c36ba(_0x3dea36, _0x39f648);
    if (!_0x3faab1.length) {
      return null;
    }
    if (_0x39f648 === "dlna") {
      try {
        _0x3be471(_0x4ff636, {
          __nfo: false
        });
      } catch (_0x42aa63) {}
      return null;
    }
    for (var _0x190892 = 0; _0x190892 < _0x3faab1.length; _0x190892++) {
      var _0x302151 = _0x3faab1[_0x190892];
      var _0x28b13b = await _0x1d4358(_0x39f648, _0x3dcb5e, _0x302151.path, null);
      if (!_0x28b13b) {
        continue;
      }
      var _0xebd2be = _0x3562a1(_0x28b13b);
      if (!_0xebd2be) {
        continue;
      }
      var _0x579538 = _0x10003(_0xebd2be);
      if (!_0x579538) {
        continue;
      }
      try {
        _0x3be471(_0x4ff636, {
          __nfo: true,
          update: _0x579538,
          kind: _0x302151.kind
        });
      } catch (_0x2aa0ba) {}
      return _0x579538;
    }
    try {
      _0x3be471(_0x4ff636, {
        __nfo: false
      });
    } catch (_0x1faceb) {}
    return null;
  }
  window.cbNfoLoadForVideo = _0x3408af;
  window.cbNfoUtils = {
    decodeBase64ToText: _0x4c9b04,
    decodeBytesToText: _0x509682,
    parseXml: _0x3562a1,
    buildVideoUpdate: _0x10003,
    buildCandidates: _0x1c36ba,
    CONCURRENCY: _0x209b43,
    FETCH_TIMEOUT_MS: _0x25a022,
    MAX_SIZE: _0x5368cd
  };
})();