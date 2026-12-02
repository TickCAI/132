/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/nfo-engine.js
 * IPC 命令: webdav-read-file
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x50a3e9) {
  'use strict';

  if (!_0x50a3e9) {
    return;
  }
  var _0x42a7de = 10485760;
  var _0x31d6f7 = 12000;
  var _0x31ede8 = 600000;
  var _0x447d50 = 120000;
  var _0xce96a4 = 500;
  var _0x6f8d8f = new Map();
  var _0x40d955 = new Map();
  function _0x571005(_0x4e4e5a) {
    return String(_0x4e4e5a == null ? "" : _0x4e4e5a).trim();
  }
  function _0x51493c(_0x5962fb) {
    return _0x571005(_0x5962fb).toLowerCase();
  }
  function _0xfe116f(_0x2fecc9) {
    return /^https?:\/\//i.test(_0x571005(_0x2fecc9));
  }
  function _0x2197c3(_0x2d26d0) {
    var _0x2d86ed = String(_0x2d26d0 || "");
    var _0x2851d1 = _0x2d86ed.lastIndexOf("/");
    var _0xdc3bbd = _0x2d86ed.lastIndexOf("\\");
    var _0x341d45 = Math.max(_0x2851d1, _0xdc3bbd);
    return {
      dir: _0x341d45 >= 0 ? _0x2d86ed.slice(0, _0x341d45) : "",
      base: _0x341d45 >= 0 ? _0x2d86ed.slice(_0x341d45 + 1) : _0x2d86ed,
      sep: _0xdc3bbd > _0x2851d1 ? "\\" : "/"
    };
  }
  function _0x3ea267(_0x252280) {
    return _0x2197c3(_0x2197c3(_0x252280).dir).dir;
  }
  function _0x34f13c(_0xc0779d, _0x573b22) {
    var _0x45678d = _0x2197c3(_0xc0779d);
    if (_0x45678d.dir) {
      return _0x45678d.dir + _0x45678d.sep + _0x573b22;
    } else {
      return _0x573b22;
    }
  }
  function _0xc577dc(_0x380bd0) {
    var _0x324a18 = _0x2197c3(_0x380bd0).base;
    var _0x698ae3 = _0x324a18.lastIndexOf(".");
    if (_0x698ae3 > 0) {
      return _0x324a18.slice(0, _0x698ae3);
    } else {
      return _0x324a18;
    }
  }
  function _0x1f7ecd(_0x4ea141, _0x563a10, _0x4f8cfe, _0x3de42e, _0x3c7c18) {
    var _0x4c9788 = _0x51493c(String(_0x4f8cfe || "").replace(/\\/g, "/"));
    if (!_0x4c9788 || _0x563a10[_0x4c9788]) {
      return;
    }
    _0x563a10[_0x4c9788] = true;
    _0x4ea141.push({
      path: _0x4f8cfe,
      kind: _0x3de42e,
      precedence: _0x3c7c18
    });
  }
  function _0x5efa44(_0x3d7e44) {
    if (!_0x3d7e44) {
      return false;
    }
    if (_0x3d7e44.season != null || _0x3d7e44.episode != null || _0x3d7e44._parsedSeason != null || _0x3d7e44._parsedEpisode != null || _0x3d7e44._dirSeason != null || _0x3d7e44._dirEpisode != null) {
      return true;
    }
    var _0x14ba11 = String(_0x3d7e44.name || "") + " " + String(_0x3d7e44.path || "");
    return /(?:^|[^a-z0-9])s\d{1,2}e\d{1,4}(?:[^a-z0-9]|$)/i.test(_0x14ba11) || /第\s*\d{1,4}\s*[集话話回]/.test(_0x14ba11) || /(?:^|[\\/])(?:season[ ._-]*\d{1,2}|s\d{1,2})(?:[\\/]|$)/i.test(_0x14ba11);
  }
  function _0x446fc7(_0x395fb1, _0x5cd914) {
    var _0x1b7e28 = [];
    var _0x1644f6 = Object.create(null);
    if (!_0x395fb1 || !_0x395fb1.path) {
      return _0x1b7e28;
    }
    var _0xc98a30 = _0xc577dc(_0x395fb1.name || _0x2197c3(_0x395fb1.path).base) + ".nfo";
    var _0x279300 = _0x34f13c(_0x395fb1.path, _0xc98a30);
    var _0x210cf9 = _0x2197c3(_0x395fb1.path).dir;
    var _0x5c81a9 = _0x5efa44(_0x395fb1);
    var _0x4549a0 = Array.isArray(_0x395fb1.localNfoPaths) ? _0x395fb1.localNfoPaths.slice() : [];
    if (_0x395fb1.localNfoPath) {
      _0x4549a0.push(_0x395fb1.localNfoPath);
    }
    _0x4549a0.forEach(function (_0x3b48d9, _0x45d542) {
      if (!_0x571005(_0x3b48d9)) {
        return;
      }
      var _0x1b59da = _0x51493c(_0x2197c3(_0x3b48d9).base);
      var _0x4eeacd = _0x1b59da === "tvshow.nfo" ? "tvshow-current" : _0x1b59da === "season.nfo" ? "season" : _0x1b59da === "movie.nfo" ? "movie" : "same";
      _0x1f7ecd(_0x1b7e28, _0x1644f6, _0x3b48d9, _0x4eeacd, 50 + _0x45d542);
    });
    if (_0x5c81a9) {
      if (/(?:^|[\\/])(?:season[ ._-]*\d{1,2}|s\d{1,2}|第\s*\d{1,2}\s*季)$/i.test(_0x210cf9)) {
        _0x1f7ecd(_0x1b7e28, _0x1644f6, _0x34f13c(_0x210cf9, "tvshow.nfo"), "tvshow-parent", 10);
      }
      _0x1f7ecd(_0x1b7e28, _0x1644f6, _0x34f13c(_0x395fb1.path, "tvshow.nfo"), "tvshow-current", 20);
      _0x1f7ecd(_0x1b7e28, _0x1644f6, _0x34f13c(_0x395fb1.path, "season.nfo"), "season", 30);
      _0x1f7ecd(_0x1b7e28, _0x1644f6, _0x279300, "same", 40);
    } else {
      _0x1f7ecd(_0x1b7e28, _0x1644f6, _0x34f13c(_0x395fb1.path, "movie.nfo"), "movie", 10);
      _0x1f7ecd(_0x1b7e28, _0x1644f6, _0x279300, "same", 20);
      var _0xaf767 = _0xc577dc(_0x395fb1.name || _0x2197c3(_0x395fb1.path).base);
      if (/^(?:0*\d{1,3}|e(?:p(?:isode)?)?[ ._-]*0*\d{1,4})$/i.test(_0xaf767)) {
        _0x1f7ecd(_0x1b7e28, _0x1644f6, _0x34f13c(_0x395fb1.path, "tvshow.nfo"), "tvshow-current", 30);
      }
    }
    return _0x1b7e28.sort(function (_0x1237f0, _0x54df3a) {
      return _0x1237f0.precedence - _0x54df3a.precedence;
    });
  }
  function _0x127ba4(_0xb1ad9d) {
    try {
      var _0x4613db = _0x50a3e9.atob ? _0x50a3e9.atob(_0xb1ad9d) : atob(_0xb1ad9d);
      var _0x4e8980 = new Uint8Array(_0x4613db.length);
      for (var _0x50a17b = 0; _0x50a17b < _0x4613db.length; _0x50a17b++) {
        _0x4e8980[_0x50a17b] = _0x4613db.charCodeAt(_0x50a17b);
      }
      return _0x4e8980;
    } catch (_0x509f62) {
      try {
        if (typeof Buffer !== "undefined") {
          return new Uint8Array(Buffer.from(_0xb1ad9d, "base64"));
        }
      } catch (_0x34416b) {}
      return null;
    }
  }
  function _0x4d4e23(_0x55b23d, _0x2a1832, _0x403645) {
    try {
      return new TextDecoder(_0x55b23d, {
        fatal: _0x403645 === true
      }).decode(_0x2a1832);
    } catch (_0x2a99c9) {
      return null;
    }
  }
  function _0x4e91fb(_0x38212a) {
    if (!_0x38212a || !_0x38212a.length || _0x38212a.length > _0x42a7de) {
      return null;
    }
    if (_0x38212a.length >= 3 && _0x38212a[0] === 239 && _0x38212a[1] === 187 && _0x38212a[2] === 191) {
      var _0x67ab88 = _0x4d4e23("utf-8", _0x38212a.slice(3), true);
      if (_0x67ab88 == null) {
        return null;
      } else {
        return {
          text: _0x67ab88,
          encoding: "utf-8"
        };
      }
    }
    if (_0x38212a.length >= 2 && _0x38212a[0] === 255 && _0x38212a[1] === 254) {
      var _0x382bdb = _0x4d4e23("utf-16le", _0x38212a.slice(2), true);
      if (_0x382bdb == null) {
        return null;
      } else {
        return {
          text: _0x382bdb,
          encoding: "utf-16le"
        };
      }
    }
    if (_0x38212a.length >= 2 && _0x38212a[0] === 254 && _0x38212a[1] === 255) {
      var _0x19667a = _0x4d4e23("utf-16be", _0x38212a.slice(2), true);
      if (_0x19667a == null) {
        return null;
      } else {
        return {
          text: _0x19667a,
          encoding: "utf-16be"
        };
      }
    }
    var _0x255555 = "";
    for (var _0x146b59 = 0; _0x146b59 < Math.min(_0x38212a.length, 240); _0x146b59++) {
      _0x255555 += String.fromCharCode(_0x38212a[_0x146b59]);
    }
    var _0x369241 = _0x255555.match(/<\?xml[^>]*encoding\s*=\s*["']\s*([^"']+)\s*["']/i);
    if (_0x369241) {
      var _0x42561c = _0x51493c(_0x369241[1]).replace("gb2312", "gb18030").replace("gbk", "gb18030");
      var _0x46adbf = _0x4d4e23(_0x42561c, _0x38212a, true);
      if (_0x46adbf != null) {
        return {
          text: _0x46adbf,
          encoding: _0x42561c
        };
      }
    }
    var _0x3beb96 = _0x4d4e23("utf-8", _0x38212a, true);
    if (_0x3beb96 != null) {
      return {
        text: _0x3beb96,
        encoding: "utf-8"
      };
    }
    var _0xca02b4 = _0x4d4e23("gb18030", _0x38212a, true);
    if (_0xca02b4 != null) {
      return {
        text: _0xca02b4,
        encoding: "gb18030"
      };
    }
    var _0x531df4 = _0x4d4e23("big5", _0x38212a, true);
    if (_0x531df4 != null) {
      return {
        text: _0x531df4,
        encoding: "big5"
      };
    }
    return null;
  }
  function _0x56e50d(_0x5b8406) {
    var _0x2f8c02 = _0x51493c(_0x5b8406);
    if (/exceeds|maxbytes|too large|file too large|文件过大|超过.*(?:上限|大小)/.test(_0x2f8c02)) {
      return "too_large";
    }
    if (/not found|no such file|cannot find|os error 2|系统找不到|找不到指定/.test(_0x2f8c02)) {
      return "absent";
    }
    if (/permission|access is denied|unauthorized|forbidden|denied|认证|权限|拒绝访问/.test(_0x2f8c02)) {
      return "auth_error";
    }
    if (/timeout|timed out|connection|network|socket|unreachable|reset|closed|超时|网络|连接/.test(_0x2f8c02)) {
      return "network_error";
    }
    return "read_error";
  }
  function _0x2d31e6(_0x446611, _0x1bec26) {
    return new Promise(function (_0x3e618c, _0x15937c) {
      var _0x47e95f = false;
      var _0x1a01ff = setTimeout(function () {
        if (_0x47e95f) {
          return;
        }
        _0x47e95f = true;
        _0x15937c(new Error("sidecar read timeout"));
      }, Math.max(100, Number(_0x1bec26) || _0x31d6f7));
      Promise.resolve(_0x446611).then(function (_0x14e51f) {
        if (_0x47e95f) {
          return;
        }
        _0x47e95f = true;
        clearTimeout(_0x1a01ff);
        _0x3e618c(_0x14e51f);
      }).catch(function (_0x258bc8) {
        if (_0x47e95f) {
          return;
        }
        _0x47e95f = true;
        clearTimeout(_0x1a01ff);
        _0x15937c(_0x258bc8);
      });
    });
  }
  function _0xbde43(_0x22cd2b, _0x2b8fd1, _0xed6f51) {
    if (_0x22cd2b >= 200 && _0x22cd2b < 300) {
      var _0x4cad06 = _0x127ba4(_0x2b8fd1 || "");
      if (!_0x4cad06) {
        return {
          status: "decode_error",
          error: "invalid_base64"
        };
      }
      if (_0x4cad06.length > _0x42a7de) {
        return {
          status: "too_large",
          size: _0x4cad06.length
        };
      }
      var _0x2e51bc = _0x4e91fb(_0x4cad06);
      if (_0x2e51bc) {
        return {
          status: "found",
          text: _0x2e51bc.text,
          encoding: _0x2e51bc.encoding,
          size: _0x4cad06.length
        };
      } else {
        return {
          status: "decode_error",
          error: "unsupported_or_invalid_encoding"
        };
      }
    }
    if (_0x22cd2b === 404 || _0x22cd2b === 410) {
      return {
        status: "absent",
        httpStatus: _0x22cd2b
      };
    }
    if (_0x22cd2b === 401 || _0x22cd2b === 403) {
      return {
        status: "auth_error",
        httpStatus: _0x22cd2b
      };
    }
    if (_0x22cd2b === 413) {
      return {
        status: "too_large",
        httpStatus: _0x22cd2b
      };
    }
    if (_0x22cd2b === 408 || _0x22cd2b === 425 || _0x22cd2b === 429 || _0x22cd2b >= 500) {
      return {
        status: "network_error",
        httpStatus: _0x22cd2b
      };
    }
    return {
      status: "read_error",
      httpStatus: _0x22cd2b,
      error: _0xed6f51 || "http_status_" + _0x22cd2b
    };
  }
  function _0x2f68ef(_0x519ede) {
    return String(_0x519ede || "").replace(/\\/g, "/").split("/").map(function (_0x4e9f0f) {
      if (!_0x4e9f0f) {
        return "";
      }
      try {
        return encodeURIComponent(decodeURIComponent(_0x4e9f0f));
      } catch (_0xe3ea58) {
        return encodeURIComponent(_0x4e9f0f);
      }
    }).join("/");
  }
  function _0x34a4c6(_0x2ff14b, _0x556d83) {
    if (_0xfe116f(_0x556d83)) {
      return String(_0x556d83);
    }
    var _0x4ea97d = _0x571005(_0x2ff14b && _0x2ff14b.url);
    if (!_0x4ea97d) {
      return "";
    }
    return _0x4ea97d.replace(/\/+$/, "") + "/" + _0x2f68ef(_0x556d83).replace(/^\/+/, "");
  }
  function _0x1d942d(_0x5a4c9d, _0x38ac0e, _0x44ed19) {
    return new Promise(function (_0x165aa1) {
      try {
        var _0x1e34cc = new XMLHttpRequest();
        _0x1e34cc.open("GET", _0x5a4c9d, true, _0x38ac0e || undefined, _0x44ed19 || undefined);
        _0x1e34cc.responseType = "arraybuffer";
        _0x1e34cc.timeout = _0x31d6f7;
        if (_0x38ac0e) {
          try {
            _0x1e34cc.setRequestHeader("Authorization", "Basic " + btoa(unescape(encodeURIComponent(_0x38ac0e + ":" + (_0x44ed19 || "")))));
          } catch (_0x3b70fb) {}
        }
        _0x1e34cc.onload = function () {
          var _0x1c2622 = Number(_0x1e34cc.status || 0);
          try {
            if (typeof _0x50a3e9.cbWebdavNoteStatus === "function") {
              _0x50a3e9.cbWebdavNoteStatus(_0x5a4c9d, _0x1c2622);
            }
          } catch (_0xed7a53) {}
          if (_0x1c2622 >= 200 && _0x1c2622 < 300) {
            var _0x7449a7 = new Uint8Array(_0x1e34cc.response || new ArrayBuffer(0));
            if (_0x7449a7.length > _0x42a7de) {
              return _0x165aa1({
                status: "too_large",
                size: _0x7449a7.length
              });
            }
            var _0x581285 = _0x4e91fb(_0x7449a7);
            return _0x165aa1(_0x581285 ? {
              status: "found",
              text: _0x581285.text,
              encoding: _0x581285.encoding,
              size: _0x7449a7.length
            } : {
              status: "decode_error",
              error: "unsupported_or_invalid_encoding"
            });
          }
          _0x165aa1(_0xbde43(_0x1c2622, "", "xhr_status_" + _0x1c2622));
        };
        _0x1e34cc.onerror = function () {
          _0x165aa1({
            status: "network_error",
            error: "xhr_network_error"
          });
        };
        _0x1e34cc.ontimeout = function () {
          _0x165aa1({
            status: "network_error",
            error: "xhr_timeout"
          });
        };
        _0x1e34cc.send();
      } catch (_0x5e45a0) {
        _0x165aa1({
          status: "read_error",
          error: _0x5e45a0 && _0x5e45a0.message || String(_0x5e45a0)
        });
      }
    });
  }
  async function _0x42ca2c(_0x56ed9c, _0x11282f) {
    var _0xfdbb94 = _0x34a4c6(_0x56ed9c, _0x11282f);
    if (!_0xfdbb94) {
      return {
        status: "unsupported",
        error: "missing_http_source_url"
      };
    }
    if (_0x50a3e9.ipcRenderer && typeof _0x50a3e9.ipcRenderer.invoke === "function") {
      try {
        var _0x2fbade = await _0x2d31e6(_0x50a3e9.ipcRenderer.invoke("webdav-read-file", {
          url: _0xfdbb94,
          username: _0x571005(_0x56ed9c && _0x56ed9c.username),
          password: String(_0x56ed9c && _0x56ed9c.password || ""),
          timeoutMs: _0x31d6f7,
          maxBytes: _0x42a7de
        }), _0x31d6f7);
        if (_0x2fbade && _0x2fbade.success === true) {
          try {
            if (typeof _0x50a3e9.cbWebdavNoteStatus === "function") {
              _0x50a3e9.cbWebdavNoteStatus(_0xfdbb94, Number(_0x2fbade.status || 0));
            }
          } catch (_0x5def29) {}
          return _0xbde43(Number(_0x2fbade.status || 0), _0x2fbade.base64 || "", _0x2fbade.error || "");
        }
        if (_0x2fbade && _0x2fbade.code === "unsupported_command") {
          return _0x1d942d(_0xfdbb94, _0x56ed9c && _0x56ed9c.username, _0x56ed9c && _0x56ed9c.password);
        }
        if (_0x2fbade && _0x2fbade.error) {
          return {
            status: _0x56e50d(_0x2fbade.error),
            error: _0x2fbade.error
          };
        }
      } catch (_0xd7c1e3) {
        if (/sidecar read timeout/i.test(_0xd7c1e3 && _0xd7c1e3.message || "")) {
          return {
            status: "network_error",
            error: "sidecar read timeout"
          };
        }
        return _0x1d942d(_0xfdbb94, _0x56ed9c && _0x56ed9c.username, _0x56ed9c && _0x56ed9c.password);
      }
    }
    return _0x1d942d(_0xfdbb94, _0x56ed9c && _0x56ed9c.username, _0x56ed9c && _0x56ed9c.password);
  }
  async function _0x1d60e7(_0x15af92, _0x2d5291) {
    if (!_0x50a3e9.ipcRenderer || typeof _0x50a3e9.ipcRenderer.invoke !== "function") {
      return {
        status: "unsupported",
        error: "ipc_unavailable"
      };
    }
    var _0x145a95 = _0x15af92 === "local" ? "local-read-file" : _0x15af92 === "smb" ? "nas-smb-read-file" : _0x15af92 === "sftp" ? "nas-sftp-read-file" : "";
    if (!_0x145a95) {
      return {
        status: "unsupported",
        error: "unsupported_protocol"
      };
    }
    try {
      var _0x1a36de = await _0x2d31e6(_0x50a3e9.ipcRenderer.invoke(_0x145a95, _0x2d5291), _0x31d6f7);
      if (!_0x1a36de || _0x1a36de.success !== true || !_0x1a36de.base64) {
        return {
          status: _0x56e50d(_0x1a36de && _0x1a36de.error),
          error: _0x1a36de && _0x1a36de.error || "read_failed"
        };
      }
      var _0x146543 = _0x127ba4(_0x1a36de.base64);
      if (!_0x146543) {
        return {
          status: "decode_error",
          error: "invalid_base64"
        };
      }
      if (_0x146543.length > _0x42a7de) {
        return {
          status: "too_large",
          size: _0x146543.length
        };
      }
      var _0x40257b = _0x4e91fb(_0x146543);
      if (_0x40257b) {
        return {
          status: "found",
          text: _0x40257b.text,
          encoding: _0x40257b.encoding,
          size: _0x146543.length
        };
      } else {
        return {
          status: "decode_error",
          error: "unsupported_or_invalid_encoding"
        };
      }
    } catch (_0x3915b0) {
      return {
        status: _0x56e50d(_0x3915b0 && _0x3915b0.message),
        error: _0x3915b0 && _0x3915b0.message || String(_0x3915b0)
      };
    }
  }
  async function _0x41e9b6(_0x16d9a3, _0x7bf27c, _0x3ae9a8) {
    var _0x4bc92a = _0x51493c(_0x16d9a3);
    if (_0x4bc92a === "openlist" && typeof _0x50a3e9.cbWebdavAuthHold === "function") {
      var _0x537ee1 = _0x50a3e9.cbWebdavAuthHold(_0x34a4c6(_0x7bf27c || {}, _0x3ae9a8));
      if (_0x537ee1) {
        if (_0x537ee1.kind === "locked") {
          return {
            status: "network_error",
            httpStatus: 429,
            error: "openlist_locked"
          };
        } else {
          return {
            status: "auth_error",
            httpStatus: 401,
            error: "openlist_rejected"
          };
        }
      }
    }
    if (_0x4bc92a === "webdav" || _0x4bc92a === "cd2" || _0x4bc92a === "openlist") {
      return _0x42ca2c(_0x7bf27c || {}, _0x3ae9a8);
    }
    if (_0x4bc92a === "local" || _0x4bc92a === "smb" || _0x4bc92a === "sftp") {
      return _0x1d60e7(_0x4bc92a, _0x3ae9a8);
    }
    return {
      status: "unsupported",
      error: _0x4bc92a === "dlna" ? "dlna_sidecar_not_addressable" : "unsupported_protocol"
    };
  }
  function _0x5c8d02(_0x56bf29) {
    return _0x51493c(_0x56bf29 && (_0x56bf29.localName || _0x56bf29.nodeName || _0x56bf29.tagName));
  }
  function _0x525181(_0x46a9d6, _0xdbd396) {
    if (!_0x46a9d6 || !_0x46a9d6.getElementsByTagName) {
      return [];
    }
    var _0x158db7 = _0x51493c(_0xdbd396);
    var _0x26fb9b = [];
    if (_0x5c8d02(_0x46a9d6) === _0x158db7) {
      _0x26fb9b.push(_0x46a9d6);
    }
    var _0x1d9860 = _0x46a9d6.getElementsByTagName("*");
    for (var _0x25ed85 = 0; _0x25ed85 < _0x1d9860.length; _0x25ed85++) {
      if (_0x5c8d02(_0x1d9860[_0x25ed85]) === _0x158db7) {
        _0x26fb9b.push(_0x1d9860[_0x25ed85]);
      }
    }
    return _0x26fb9b;
  }
  function _0x45ef39(_0xa078e4, _0x3db5bf) {
    var _0x30b748 = _0x525181(_0xa078e4, _0x3db5bf);
    if (_0x30b748.length) {
      return _0x30b748[0];
    } else {
      return null;
    }
  }
  function _0x245480(_0x36512d) {
    return _0x571005(_0x36512d && _0x36512d.textContent);
  }
  function _0x16bbd8(_0x1b1851, _0x2b505a) {
    for (var _0x34e3aa = 0; _0x34e3aa < _0x2b505a.length; _0x34e3aa++) {
      var _0x32b963 = _0x245480(_0x45ef39(_0x1b1851, _0x2b505a[_0x34e3aa]));
      if (_0x32b963) {
        return _0x32b963;
      }
    }
    return "";
  }
  function _0x25649b(_0x1cb2b3, _0x1b0e38) {
    var _0xb84ee4 = Object.create(null);
    return _0x525181(_0x1cb2b3, _0x1b0e38).map(_0x245480).filter(function (_0x2b0726) {
      var _0x3fbbc7 = _0x51493c(_0x2b0726);
      if (!_0x3fbbc7 || _0xb84ee4[_0x3fbbc7]) {
        return false;
      }
      _0xb84ee4[_0x3fbbc7] = true;
      return true;
    });
  }
  function _0x49ac61(_0x172a5c) {
    var _0x2dbe27 = _0x571005(_0x172a5c);
    if (/^\d+$/.test(_0x2dbe27) && Number(_0x2dbe27) > 0) {
      return Number(_0x2dbe27);
    } else {
      return null;
    }
  }
  function _0x530b80(_0x2b1417) {
    var _0x410565 = _0x51493c(_0x2b1417);
    if (/^tt\d{6,10}$/.test(_0x410565)) {
      return _0x410565;
    } else {
      return null;
    }
  }
  function _0x5e4dd4(_0x5a23f3) {
    var _0x4dc954 = {
      tmdb: [],
      imdb: [],
      tvdb: []
    };
    var _0x5d8081 = {
      tmdb: [],
      imdb: [],
      tvdb: []
    };
    function _0x22eac7(_0x52ecc5, _0xcb0545) {
      var _0x5a58db = _0x571005(_0xcb0545);
      if (!_0x5a58db || !Object.prototype.hasOwnProperty.call(_0x4dc954, _0x52ecc5)) {
        return;
      }
      var _0x465d3 = _0x52ecc5 === "imdb" ? _0x530b80(_0x5a58db) : _0x49ac61(_0x5a58db);
      if (_0x465d3 == null) {
        if (_0x5d8081[_0x52ecc5].indexOf(_0x5a58db) < 0) {
          _0x5d8081[_0x52ecc5].push(_0x5a58db);
        }
        return;
      }
      if (_0x4dc954[_0x52ecc5].indexOf(_0x465d3) < 0) {
        _0x4dc954[_0x52ecc5].push(_0x465d3);
      }
    }
    function _0x107094(_0x2f4ae8) {
      var _0x5b32f8 = _0x51493c(_0x2f4ae8);
      if (_0x5b32f8 === "tmdb" || _0x5b32f8 === "themoviedb" || _0x5b32f8 === "themoviedb-movie" || _0x5b32f8 === "themoviedb-tv") {
        return "tmdb";
      }
      if (_0x5b32f8 === "imdb") {
        return "imdb";
      }
      if (_0x5b32f8 === "tvdb" || _0x5b32f8 === "thetvdb") {
        return "tvdb";
      }
      return "";
    }
    function _0x14eb42(_0x322dcb, _0x23c610) {
      _0x322dcb.forEach(function (_0x16c9b8) {
        _0x525181(_0x5a23f3, _0x16c9b8).forEach(function (_0x454837) {
          _0x22eac7(_0x23c610, _0x245480(_0x454837));
        });
      });
    }
    _0x525181(_0x5a23f3, "uniqueid").forEach(function (_0x36fead) {
      var _0x5622f7 = _0x107094(_0x36fead.getAttribute && _0x36fead.getAttribute("type"));
      if (_0x5622f7) {
        _0x22eac7(_0x5622f7, _0x245480(_0x36fead));
      }
    });
    _0x14eb42(["tmdbid", "tmdb_id", "tmdb"], "tmdb");
    _0x14eb42(["imdbid", "imdb_id", "imdb"], "imdb");
    _0x14eb42(["tvdbid", "tvdb_id", "tvdb"], "tvdb");
    _0x525181(_0x5a23f3, "id").forEach(function (_0x1c4ef1) {
      var _0x409900 = _0x107094(_0x1c4ef1.getAttribute && (_0x1c4ef1.getAttribute("moviedb") || _0x1c4ef1.getAttribute("type")) || "");
      if (_0x409900) {
        _0x22eac7(_0x409900, _0x245480(_0x1c4ef1));
      }
    });
    var _0x5d0605 = {
      tmdb: [],
      imdb: [],
      tvdb: []
    };
    var _0xf76bae = false;
    var _0x5d1462 = false;
    Object.keys(_0x4dc954).forEach(function (_0x338279) {
      if (_0x5d8081[_0x338279].length) {
        _0xf76bae = true;
      }
      if (_0x4dc954[_0x338279].length > 1) {
        _0x5d0605[_0x338279] = _0x4dc954[_0x338279].slice();
        _0x5d1462 = true;
      }
    });
    return {
      tmdb: _0x4dc954.tmdb.length === 1 ? _0x4dc954.tmdb[0] : null,
      imdb: _0x4dc954.imdb.length === 1 ? _0x4dc954.imdb[0] : null,
      tvdb: _0x4dc954.tvdb.length === 1 ? _0x4dc954.tvdb[0] : null,
      _values: _0x4dc954,
      _invalid: _0xf76bae ? _0x5d8081 : null,
      _conflicts: _0x5d1462 ? _0x5d0605 : null
    };
  }
  function _0xebbe12(_0x5cfc7b) {
    var _0x4c0cfd = _0x45ef39(_0x5cfc7b, "streamdetails");
    if (!_0x4c0cfd) {
      return null;
    }
    var _0x138193 = _0x45ef39(_0x4c0cfd, "video");
    var _0x11af34 = _0x45ef39(_0x4c0cfd, "audio");
    var _0x41b52c = {};
    if (_0x138193) {
      _0x41b52c.hdrtype = _0x51493c(_0x16bbd8(_0x138193, ["hdrtype"]));
      _0x41b52c.codec = _0x51493c(_0x16bbd8(_0x138193, ["codec"]));
      _0x41b52c.width = _0x49ac61(_0x16bbd8(_0x138193, ["width"]));
      _0x41b52c.height = _0x49ac61(_0x16bbd8(_0x138193, ["height"]));
    }
    if (_0x11af34) {
      _0x41b52c.audioCodec = _0x51493c(_0x16bbd8(_0x11af34, ["codec"]));
      _0x41b52c.audioChannels = _0x49ac61(_0x16bbd8(_0x11af34, ["channels"]));
    }
    if (Object.keys(_0x41b52c).some(function (_0x46ec6e) {
      return _0x41b52c[_0x46ec6e] != null && _0x41b52c[_0x46ec6e] !== "";
    })) {
      return _0x41b52c;
    } else {
      return null;
    }
  }
  function _0x3367f5(_0x160904) {
    var _0x45c5b1 = [];
    _0x525181(_0x160904, "thumb").forEach(function (_0x5746a8) {
      var _0x3edc93 = _0x5c8d02(_0x5746a8.parentNode);
      if (_0x3edc93 === "actor" || _0x3edc93 === "fanart") {
        return;
      }
      var _0x56114e = _0x245480(_0x5746a8);
      if (_0x56114e) {
        _0x45c5b1.push({
          url: _0x56114e,
          aspect: _0x51493c(_0x5746a8.getAttribute && _0x5746a8.getAttribute("aspect")),
          type: _0x51493c(_0x5746a8.getAttribute && _0x5746a8.getAttribute("type"))
        });
      }
    });
    var _0x20421e = [];
    _0x525181(_0x160904, "fanart").forEach(function (_0x20878b) {
      var _0x59c18e = _0x525181(_0x20878b, "thumb");
      if (_0x59c18e.length) {
        _0x59c18e.forEach(function (_0x19f4c7) {
          var _0x401ad = _0x245480(_0x19f4c7);
          if (_0x401ad) {
            _0x20421e.push(_0x401ad);
          }
        });
      } else {
        var _0x4f14f4 = _0x245480(_0x20878b);
        if (_0x4f14f4) {
          _0x20421e.push(_0x4f14f4);
        }
      }
    });
    return {
      thumbs: _0x45c5b1,
      fanarts: _0x20421e
    };
  }
  function _0x50a1f5(_0x27c7ca) {
    if (!_0x27c7ca || typeof _0x27c7ca !== "string" || typeof _0x50a3e9.DOMParser !== "function") {
      return null;
    }
    var _0x1118e6 = _0x27c7ca.replace(/^\uFEFF/, "").replace(/^[\s\u00a0]+/, "");
    if (_0x1118e6.charAt(0) !== "<") {
      return null;
    }
    try {
      var _0x1aad59 = new _0x50a3e9.DOMParser().parseFromString(_0x1118e6, "text/xml");
      if (!_0x1aad59 || _0x525181(_0x1aad59, "parsererror").length) {
        return null;
      }
      var _0x141c08 = ["movie", "tvshow", "episodedetails", "season", "musicvideo"];
      var _0xc4f6e8 = _0x1aad59.documentElement;
      var _0x5b56c7 = _0x5c8d02(_0xc4f6e8);
      if (_0x141c08.indexOf(_0x5b56c7) < 0) {
        _0xc4f6e8 = null;
        for (var _0x3ce46f = 0; _0x3ce46f < _0x141c08.length && !_0xc4f6e8; _0x3ce46f++) {
          _0xc4f6e8 = _0x45ef39(_0x1aad59, _0x141c08[_0x3ce46f]);
        }
        _0x5b56c7 = _0x5c8d02(_0xc4f6e8);
      }
      if (!_0xc4f6e8 || _0x141c08.indexOf(_0x5b56c7) < 0) {
        return null;
      }
      var _0x156e16 = _0x3367f5(_0xc4f6e8);
      var _0x25f8fe = _0x25649b(_0xc4f6e8, "writer");
      if (!_0x25f8fe.length) {
        _0x25f8fe = _0x25649b(_0xc4f6e8, "credits");
      }
      var _0x243f3e = _0x16bbd8(_0xc4f6e8, ["rating", "userrating"]);
      var _0x291dd1 = _0x525181(_0xc4f6e8, "value");
      if (_0x291dd1.length && _0x245480(_0x291dd1[0])) {
        _0x243f3e = _0x245480(_0x291dd1[0]);
      }
      var _0x3b5fd4 = parseInt(_0x16bbd8(_0xc4f6e8, ["season"]), 10);
      var _0x386768 = parseInt(_0x16bbd8(_0xc4f6e8, ["episode"]), 10);
      var _0x1d2322 = parseInt(_0x16bbd8(_0xc4f6e8, ["runtime"]), 10);
      return {
        rootType: _0x5b56c7,
        title: _0x16bbd8(_0xc4f6e8, ["title"]),
        originalTitle: _0x16bbd8(_0xc4f6e8, ["originaltitle"]),
        sortTitle: _0x16bbd8(_0xc4f6e8, ["sorttitle"]),
        showTitle: _0x16bbd8(_0xc4f6e8, ["showtitle"]),
        year: _0x16bbd8(_0xc4f6e8, ["year"]),
        plot: _0x16bbd8(_0xc4f6e8, ["plot", "outline"]),
        outline: _0x16bbd8(_0xc4f6e8, ["outline"]),
        tagline: _0x16bbd8(_0xc4f6e8, ["tagline"]),
        rating: _0x243f3e,
        runtime: Number.isFinite(_0x1d2322) && _0x1d2322 > 0 ? _0x1d2322 : 0,
        genres: _0x25649b(_0xc4f6e8, "genre"),
        studios: _0x25649b(_0xc4f6e8, "studio"),
        countries: _0x25649b(_0xc4f6e8, "country"),
        directors: _0x25649b(_0xc4f6e8, "director"),
        writers: _0x25f8fe,
        season: Number.isFinite(_0x3b5fd4) && _0x3b5fd4 >= 0 ? _0x3b5fd4 : null,
        episode: Number.isFinite(_0x386768) && _0x386768 >= 0 ? _0x386768 : null,
        aired: _0x16bbd8(_0xc4f6e8, ["aired", "premiered"]),
        providers: _0x5e4dd4(_0xc4f6e8),
        thumbs: _0x156e16.thumbs,
        fanarts: _0x156e16.fanarts,
        streamDetails: _0xebbe12(_0xc4f6e8)
      };
    } catch (_0x2d3d5e) {
      return null;
    }
  }
  function _0x309bce(_0x587fbe) {
    if (Array.isArray(_0x587fbe)) {
      return _0x587fbe.length > 0;
    } else {
      return _0x587fbe !== null && _0x587fbe !== undefined && _0x587fbe !== "";
    }
  }
  function _0x5a9d25(_0x3d086f) {
    var _0x58b84e = ["title", "originalTitle", "sortTitle", "showTitle", "year", "plot", "outline", "tagline", "rating", "runtime", "genres", "studios", "countries", "directors", "writers", "season", "episode", "aired", "thumbs", "fanarts", "streamDetails"];
    var _0x179a92 = {};
    (_0x3d086f || []).sort(function (_0x2c436f, _0x4d844b) {
      return _0x2c436f.candidate.precedence - _0x4d844b.candidate.precedence;
    }).forEach(function (_0x3bd9f9) {
      _0x58b84e.forEach(function (_0x973517) {
        if (_0x309bce(_0x3bd9f9.data[_0x973517])) {
          _0x179a92[_0x973517] = _0x3bd9f9.data[_0x973517];
        }
      });
      _0x179a92._nfoPath = _0x3bd9f9.candidate.path;
      _0x179a92._rootType = _0x3bd9f9.data.rootType;
    });
    return _0x179a92;
  }
  function _0x4a622e(_0x5bb5de) {
    var _0x5c11f5 = {
      tmdb: [],
      imdb: [],
      tvdb: []
    };
    var _0x53cf7c = {
      tmdb: [],
      imdb: [],
      tvdb: []
    };
    (_0x5bb5de || []).forEach(function (_0x5951c9) {
      var _0x27c6ed = _0x5951c9.data.providers || {};
      Object.keys(_0x5c11f5).forEach(function (_0x38d59d) {
        var _0x4effa9 = _0x27c6ed._values && Array.isArray(_0x27c6ed._values[_0x38d59d]) ? _0x27c6ed._values[_0x38d59d] : _0x27c6ed[_0x38d59d] != null ? [_0x27c6ed[_0x38d59d]] : [];
        _0x4effa9.forEach(function (_0x333cef) {
          if (_0x333cef != null && _0x5c11f5[_0x38d59d].indexOf(_0x333cef) < 0) {
            _0x5c11f5[_0x38d59d].push(_0x333cef);
          }
        });
        var _0x448b47 = _0x27c6ed._invalid && Array.isArray(_0x27c6ed._invalid[_0x38d59d]) ? _0x27c6ed._invalid[_0x38d59d] : [];
        _0x448b47.forEach(function (_0x223683) {
          if (_0x53cf7c[_0x38d59d].indexOf(_0x223683) < 0) {
            _0x53cf7c[_0x38d59d].push(_0x223683);
          }
        });
      });
    });
    var _0x238d16 = Object.keys(_0x5c11f5).some(function (_0x5882bd) {
      return _0x5c11f5[_0x5882bd].length > 1;
    });
    var _0x1c51b6 = Object.keys(_0x53cf7c).some(function (_0x44b991) {
      return _0x53cf7c[_0x44b991].length > 0;
    });
    return {
      tmdbId: _0x5c11f5.tmdb.length === 1 ? _0x5c11f5.tmdb[0] : null,
      imdbId: _0x5c11f5.imdb.length === 1 ? _0x5c11f5.imdb[0] : null,
      tvdbId: _0x5c11f5.tvdb.length === 1 ? _0x5c11f5.tvdb[0] : null,
      conflict: _0x238d16,
      conflicts: _0x238d16 ? _0x5c11f5 : null,
      invalid: _0x1c51b6,
      invalidAuthorities: _0x1c51b6 ? _0x53cf7c : null
    };
  }
  function _0x26abc9(_0x406123) {
    if (!_0x406123) {
      return [];
    }
    var _0x234ae5 = [];
    if (_0x406123.width >= 3000 || _0x406123.height >= 2000) {
      _0x234ae5.push("4K");
    } else if (_0x406123.width >= 1700 || _0x406123.height >= 1000) {
      _0x234ae5.push("1080P");
    } else if (_0x406123.width >= 1100 || _0x406123.height >= 700) {
      _0x234ae5.push("720P");
    }
    var _0x1b07c3 = _0x51493c(_0x406123.hdrtype);
    if (/dolby|dovi|^dv$/.test(_0x1b07c3)) {
      _0x234ae5.push("DOLBY");
    }
    if (/hdr10\+|hdr10plus/.test(_0x1b07c3)) {
      _0x234ae5.push("HDR10+");
    } else if (/hdr10/.test(_0x1b07c3)) {
      _0x234ae5.push("HDR10");
    } else if (_0x1b07c3 === "hdr") {
      _0x234ae5.push("HDR");
    }
    if (/hlg/.test(_0x1b07c3)) {
      _0x234ae5.push("HLG");
    }
    var _0x35b09b = _0x51493c(_0x406123.codec);
    if (/hevc|h\.?265|x265/.test(_0x35b09b)) {
      _0x234ae5.push("HEVC");
    } else if (_0x35b09b === "av1") {
      _0x234ae5.push("AV1");
    } else if (/h\.?264|avc|x264/.test(_0x35b09b)) {
      _0x234ae5.push("H264");
    }
    var _0x50c1cb = _0x51493c(_0x406123.audioCodec);
    if (/atmos|truehd/.test(_0x50c1cb)) {
      _0x234ae5.push("ATMOS");
    } else if (/dts.?hd|dtsma|dtsx/.test(_0x50c1cb)) {
      _0x234ae5.push("DTS-HD");
    } else if (/dts/.test(_0x50c1cb)) {
      _0x234ae5.push("DTS");
    }
    return _0x234ae5.filter(function (_0x29084e, _0x34bf4e) {
      return _0x234ae5.indexOf(_0x29084e) === _0x34bf4e;
    });
  }
  function _0x5f187c(_0xdc5e2e) {
    for (var _0x294460 = 0; _0x294460 < (_0xdc5e2e || []).length; _0x294460++) {
      var _0x1c55e4 = typeof _0xdc5e2e[_0x294460] === "string" ? _0xdc5e2e[_0x294460] : _0xdc5e2e[_0x294460] && _0xdc5e2e[_0x294460].url;
      if (/^(https?:|data:|blob:)/i.test(_0x571005(_0x1c55e4))) {
        return _0x1c55e4;
      }
    }
    return "";
  }
  function _0x2536a7(_0x43311a, _0x48eb14, _0x1aaeae) {
    var _0x5a6bd4 = {};
    if (_0x48eb14 === "tv") {
      var _0xb7e16b = _0x43311a.showTitle || _0x1aaeae && _0x1aaeae.title || "";
      if (_0xb7e16b) {
        _0x5a6bd4.seriesTitle = _0xb7e16b;
      }
      if (_0x43311a.title && _0x43311a.episode != null) {
        _0x5a6bd4.episodeName = _0x43311a.title;
      }
      if (_0x43311a.plot && _0x43311a.episode != null) {
        _0x5a6bd4.episodeOverview = _0x43311a.plot;
      }
      if (_0xb7e16b) {
        _0x5a6bd4.title = _0xb7e16b;
      } else if (_0x43311a.title) {
        _0x5a6bd4.title = _0x43311a.title;
      }
    } else if (_0x43311a.title || _0x43311a.originalTitle) {
      _0x5a6bd4.title = _0x43311a.title || _0x43311a.originalTitle;
    }
    if (_0x43311a.year) {
      _0x5a6bd4.year = String(_0x43311a.year);
    }
    if (_0x43311a.plot) {
      _0x5a6bd4.desc = _0x43311a.plot;
    }
    if (_0x43311a.rating) {
      var _0x5c21ed = parseFloat(_0x43311a.rating);
      if (Number.isFinite(_0x5c21ed) && _0x5c21ed > 0) {
        if (_0x5c21ed > 10 && _0x5c21ed <= 100) {
          _0x5c21ed /= 10;
        }
        _0x5a6bd4.rating = Math.min(10, _0x5c21ed).toFixed(1);
      }
    }
    if (_0x43311a.runtime > 0) {
      _0x5a6bd4.runtime = _0x43311a.runtime;
    }
    if (Array.isArray(_0x43311a.genres) && _0x43311a.genres.length) {
      _0x5a6bd4.genre = _0x43311a.genres.join(" / ");
    }
    var _0x1c5bd4 = (_0x43311a.thumbs || []).slice().sort(function (_0x32315e, _0x1bb1ae) {
      function _0xeac201(_0x3e4466) {
        if (_0x3e4466 && (_0x3e4466.type === "poster" || _0x3e4466.aspect === "poster")) {
          return 0;
        } else {
          return 1;
        }
      }
      return _0xeac201(_0x32315e) - _0xeac201(_0x1bb1ae);
    });
    var _0x478b99 = _0x5f187c(_0x1c5bd4);
    if (_0x478b99) {
      _0x5a6bd4.poster = _0x478b99;
    }
    var _0x558080 = _0x5f187c(_0x43311a.fanarts || []);
    if (_0x558080) {
      _0x5a6bd4.backdrop = _0x558080;
    }
    if (_0x43311a.season != null) {
      _0x5a6bd4.season = _0x43311a.season;
    }
    if (_0x43311a.episode != null) {
      _0x5a6bd4.episode = _0x43311a.episode;
    }
    _0x5a6bd4.type = _0x48eb14;
    var _0x4d3da7 = _0x26abc9(_0x43311a.streamDetails);
    if (_0x4d3da7.length) {
      _0x5a6bd4.nfoBadges = _0x4d3da7;
    }
    return _0x5a6bd4;
  }
  function _0x10c6c0(_0x5ceba4, _0x39e81a, _0xc7c522) {
    if (!_0x5ceba4.length) {
      var _0x487821 = ["auth_error", "network_error", "read_error", "too_large", "decode_error", "parse_error", "unsupported", "absent"];
      for (var _0x1623ed = 0; _0x1623ed < _0x487821.length; _0x1623ed++) {
        var _0x50707c = _0x39e81a.find(function (_0x1558f5) {
          return _0x1558f5.status === _0x487821[_0x1623ed];
        });
        if (_0x50707c) {
          return {
            status: _0x487821[_0x1623ed],
            attempts: _0x39e81a
          };
        }
      }
      return {
        status: "absent",
        attempts: _0x39e81a
      };
    }
    var _0x20f531 = _0x5ceba4.filter(function (_0x52caf0) {
      return _0x52caf0.candidate.kind === "same";
    });
    var _0x1fa80d = _0x5ceba4.filter(function (_0x5aba9c) {
      return _0x5aba9c.data.rootType === "tvshow" || _0x5aba9c.data.rootType === "season" || _0x5aba9c.data.rootType === "episodedetails";
    });
    var _0x33001b = _0x5ceba4.filter(function (_0x596add) {
      return _0x596add.data.rootType === "movie";
    });
    var _0x415142 = _0x20f531.find(function (_0x28a183) {
      return _0x28a183.data.rootType === "movie";
    });
    var _0x435799 = _0x20f531.find(function (_0x1ba898) {
      return _0x1ba898.data.rootType === "episodedetails";
    });
    var _0xcc4dac = _0x415142 ? "movie" : _0x435799 || _0x5efa44(_0xc7c522) || _0x1fa80d.length && !_0x33001b.length ? "tv" : "movie";
    if (_0xcc4dac === "movie") {
      var _0x5c2918 = _0x33001b.filter(function (_0x105814) {
        return _0x105814.candidate.kind === "movie" || _0x105814.candidate.kind === "same";
      });
      if (!_0x5c2918.length) {
        _0x5c2918 = _0x33001b;
      }
      var _0x4abf3a = _0x5a9d25(_0x5c2918);
      var _0x37264a = _0x4a622e(_0x5c2918);
      return {
        status: "found",
        mediaType: "movie",
        metadata: _0x2536a7(_0x4abf3a, "movie", null),
        rawMetadata: _0x4abf3a,
        identity: Object.assign({
          mediaType: "movie",
          scope: "item"
        }, _0x37264a),
        hits: _0x5ceba4.map(function (_0x213069) {
          return {
            path: _0x213069.candidate.path,
            kind: _0x213069.candidate.kind,
            rootType: _0x213069.data.rootType,
            encoding: _0x213069.encoding
          };
        }),
        attempts: _0x39e81a
      };
    }
    var _0xfeb7ee = _0x1fa80d.filter(function (_0x19dc47) {
      return _0x19dc47.data.rootType === "tvshow";
    });
    var _0x42df0d = _0x1fa80d.filter(function (_0xa3ae1) {
      return _0xa3ae1.data.rootType === "season";
    });
    var _0x1e78b5 = _0x1fa80d.filter(function (_0x53db10) {
      return _0x53db10.data.rootType === "episodedetails";
    });
    var _0x54bf51 = _0x5a9d25(_0xfeb7ee);
    var _0x324fdb = _0x5a9d25(_0xfeb7ee.concat(_0x42df0d, _0x1e78b5));
    if (_0x324fdb.season == null) {
      _0x324fdb.season = _0xc7c522 && (_0xc7c522._dirSeason ?? _0xc7c522._parsedSeason ?? _0xc7c522.season);
    }
    if (_0x324fdb.episode == null) {
      _0x324fdb.episode = _0xc7c522 && (_0xc7c522._dirEpisode ?? _0xc7c522._parsedEpisode ?? _0xc7c522.episode);
    }
    var _0x39ce38 = _0x4a622e(_0xfeb7ee);
    return {
      status: "found",
      mediaType: "tv",
      metadata: _0x2536a7(_0x324fdb, "tv", _0x54bf51),
      rawMetadata: _0x324fdb,
      seriesMetadata: _0x54bf51,
      identity: Object.assign({
        mediaType: "tv",
        scope: "series"
      }, _0x39ce38),
      itemProviders: _0x4a622e(_0x1e78b5),
      hits: _0x5ceba4.map(function (_0x4e96ed) {
        return {
          path: _0x4e96ed.candidate.path,
          kind: _0x4e96ed.candidate.kind,
          rootType: _0x4e96ed.data.rootType,
          encoding: _0x4e96ed.encoding
        };
      }),
      attempts: _0x39e81a
    };
  }
  function _0x4eeb69(_0x1ef71f, _0x5d5780, _0x541e81) {
    return [String(_0x5d5780 || ""), String(_0x541e81 && _0x541e81.sourceKey || _0x1ef71f && _0x1ef71f.sourceKey || _0x1ef71f && _0x1ef71f._tmdbSourceKey || ""), String(_0x1ef71f && _0x1ef71f.path || "").replace(/\\/g, "/"), String(_0x1ef71f && _0x1ef71f.nfoSignature || _0x1ef71f && _0x1ef71f._nfoSignature || "")].join("|");
  }
  function _0x1f2286(_0x1b9786) {
    var _0xa6e5cd = _0x6f8d8f.get(_0x1b9786);
    if (!_0xa6e5cd) {
      return null;
    }
    if (_0xa6e5cd.until <= Date.now()) {
      _0x6f8d8f.delete(_0x1b9786);
      return null;
    }
    _0x6f8d8f.delete(_0x1b9786);
    _0x6f8d8f.set(_0x1b9786, _0xa6e5cd);
    return _0xa6e5cd.outcome;
  }
  function _0x2b7aa1(_0x43db3d, _0x1a1662) {
    if (!_0x1a1662 || _0x1a1662.status !== "found" && _0x1a1662.status !== "absent") {
      return;
    }
    _0x6f8d8f.set(_0x43db3d, {
      outcome: _0x1a1662,
      until: Date.now() + (_0x1a1662.status === "found" ? _0x31ede8 : _0x447d50)
    });
    while (_0x6f8d8f.size > _0xce96a4) {
      _0x6f8d8f.delete(_0x6f8d8f.keys().next().value);
    }
  }
  async function _0x5493bb(_0x391f91, _0x1a59f2, _0x375609, _0x10fda7) {
    if (!_0x391f91 || !_0x391f91.path) {
      return {
        status: "read_error",
        error: "missing_video_path"
      };
    }
    var _0x2c7a80 = _0x4eeb69(_0x391f91, _0x1a59f2, _0x10fda7);
    var _0x56e0a0 = _0x1f2286(_0x2c7a80);
    if (_0x56e0a0) {
      return _0x56e0a0;
    }
    if (_0x40d955.has(_0x2c7a80)) {
      return _0x40d955.get(_0x2c7a80);
    }
    var _0x31ccd9 = async function () {
      var _0x1e36ff = _0x446fc7(_0x391f91, _0x1a59f2);
      if (!_0x1e36ff.length) {
        return {
          status: "unsupported",
          error: "no_candidate_path"
        };
      }
      var _0x464293 = [];
      var _0x3288e4 = [];
      for (var _0x24cfdc = 0; _0x24cfdc < _0x1e36ff.length; _0x24cfdc++) {
        var _0x56cacb = _0x1e36ff[_0x24cfdc];
        var _0x2f4fe7 = await _0x41e9b6(_0x1a59f2, _0x375609 || {}, _0x56cacb.path);
        _0x464293.push({
          path: _0x56cacb.path,
          kind: _0x56cacb.kind,
          status: _0x2f4fe7.status,
          httpStatus: _0x2f4fe7.httpStatus || 0,
          error: _0x2f4fe7.error || ""
        });
        if (_0x2f4fe7.status !== "found") {
          continue;
        }
        var _0x4d0474 = _0x50a1f5(_0x2f4fe7.text);
        if (!_0x4d0474) {
          _0x464293[_0x464293.length - 1].status = "parse_error";
          continue;
        }
        _0x3288e4.push({
          candidate: _0x56cacb,
          data: _0x4d0474,
          encoding: _0x2f4fe7.encoding || ""
        });
      }
      var _0x519d9f = _0x10c6c0(_0x3288e4, _0x464293, _0x391f91);
      _0x2b7aa1(_0x2c7a80, _0x519d9f);
      return _0x519d9f;
    }();
    _0x40d955.set(_0x2c7a80, _0x31ccd9);
    try {
      return await _0x31ccd9;
    } finally {
      _0x40d955.delete(_0x2c7a80);
    }
  }
  function _0x5954d6(_0x492387) {
    var _0x38f7c3 = _0x51493c(String(_0x492387 || "").replace(/\\/g, "/"));
    Array.from(_0x6f8d8f.keys()).forEach(function (_0x2d142d) {
      var _0x2f2e39 = _0x6f8d8f.get(_0x2d142d);
      var _0x736521 = _0x2f2e39 && _0x2f2e39.outcome;
      var _0x266da6 = (_0x736521 && _0x736521.hits || []).concat(_0x736521 && _0x736521.attempts || []).some(function (_0x71e88e) {
        return _0x51493c(String(_0x71e88e && _0x71e88e.path || "").replace(/\\/g, "/")) === _0x38f7c3;
      });
      if (_0x266da6 || _0x51493c(_0x2d142d).indexOf("|" + _0x38f7c3 + "|") >= 0) {
        _0x6f8d8f.delete(_0x2d142d);
      }
    });
  }
  var _0x265b2e = Object.freeze({
    loadForVideo: _0x5493bb,
    readFile: _0x41e9b6,
    decodeBytes: _0x4e91fb,
    parseXml: _0x50a1f5,
    buildCandidates: _0x446fc7,
    buildVideoUpdate: _0x2536a7,
    invalidateForPath: _0x5954d6,
    constants: Object.freeze({
      MAX_BYTES: _0x42a7de,
      FETCH_TIMEOUT_MS: _0x31d6f7,
      CONCURRENCY: 5
    })
  });
  _0x50a3e9.PolarisNfo = _0x265b2e;
  _0x50a3e9.cbNfoLoadForVideo = _0x5493bb;
  _0x50a3e9.cbNfoUtils = {
    decodeBytesToText: function (_0x443c6b) {
      var _0x57f42a = _0x4e91fb(_0x443c6b);
      return _0x57f42a && _0x57f42a.text || null;
    },
    parseXml: _0x50a1f5,
    buildVideoUpdate: _0x2536a7,
    buildCandidates: _0x446fc7,
    CONCURRENCY: _0x265b2e.constants.CONCURRENCY,
    FETCH_TIMEOUT_MS: _0x31d6f7,
    MAX_SIZE: _0x42a7de
  };
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);