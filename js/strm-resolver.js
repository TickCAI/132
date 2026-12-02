/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/strm-resolver.js
 * IPC 命令: proxy-prepare-video, nas-sftp-get-play-url, strm-read-file, strm-read-sftp, strm-read-http
 * 中文文案: STRM 解析失败, STRM 原生解析组件尚未就绪, STRM HTTP(S) 地址格式无效, STRM 只允许 HTTP(S) 网络地址, STRM 网络地址不允许内嵌账号或密码, STRM 来源请求头数量超过上限, STRM 指针读取失败, STRM 原生解析结果不完整, STRM 安全媒体代理调用失败, STRM 播放地址为空, STRM 播放地址无效, STRM 来源认证信息无效
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x4719ed) {
  'use strict';

  var _0x38803e = Object.freeze({
    local: true,
    cd2: true,
    openlist: true,
    webdav: true,
    smb: true,
    sftp: true,
    dlna: true
  });
  var _0x3e7cba = Object.freeze({
    cd2: true,
    openlist: true,
    webdav: true
  });
  var _0x3dce9a = 4;
  function _0x5f044d(_0x390e4f, _0x32c34d, _0xcac4c4) {
    this.name = "StrmError";
    this.code = String(_0x390e4f || "STRM_FAILED");
    this.message = String(_0x32c34d || "STRM 解析失败");
    if (_0xcac4c4 !== undefined) {
      this.cause = _0xcac4c4;
    }
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, _0x5f044d);
    }
  }
  _0x5f044d.prototype = Object.create(Error.prototype);
  _0x5f044d.prototype.constructor = _0x5f044d;
  function _0x2b66ec(_0x50d94e, _0x2900c9, _0x547846) {
    throw new _0x5f044d(_0x50d94e, _0x2900c9, _0x547846);
  }
  function _0x55ae08(_0x33bb01) {
    if (_0x33bb01 == null) {
      return "";
    } else {
      return String(_0x33bb01);
    }
  }
  function _0x1c8a48(_0x2c77af) {
    return _0x55ae08(_0x2c77af).trim();
  }
  function _0x5f4ff0() {
    var _0x592e8d = _0x4719ed.ipcRenderer;
    if (!_0x592e8d || typeof _0x592e8d.invoke !== "function") {
      _0x2b66ec("STRM_IPC_UNAVAILABLE", "STRM 原生解析组件尚未就绪");
    }
    return _0x592e8d;
  }
  function _0x11e28d(_0x47c935) {
    return /^https?:\/\//i.test(_0x1c8a48(_0x47c935));
  }
  function _0x2abb8c(_0x224ec5, _0x56d3c9) {
    var _0x4759dc;
    try {
      _0x4759dc = new URL(_0x1c8a48(_0x224ec5));
    } catch (_0x712b84) {
      _0x2b66ec(_0x56d3c9 || "STRM_INVALID_URL", "STRM HTTP(S) 地址格式无效", _0x712b84);
    }
    if (_0x4759dc.protocol !== "http:" && _0x4759dc.protocol !== "https:") {
      _0x2b66ec(_0x56d3c9 || "STRM_INVALID_URL", "STRM 只允许 HTTP(S) 网络地址");
    }
    if (_0x4759dc.username || _0x4759dc.password) {
      _0x2b66ec("STRM_EMBEDDED_CREDENTIALS", "STRM 网络地址不允许内嵌账号或密码");
    }
    return _0x4759dc;
  }
  function _0x595389(_0x231171) {
    var _0x496443 = _0x1c8a48(_0x231171);
    if (!_0x496443) {
      return false;
    }
    if (_0x11e28d(_0x496443)) {
      try {
        return /\.strm$/i.test(decodeURIComponent(new URL(_0x496443).pathname));
      } catch (_0xa99890) {
        return false;
      }
    }
    return /\.strm$/i.test(_0x496443);
  }
  function _0x3d88f4(_0x3d60d0) {
    var _0x2e9875 = _0x1c8a48(_0x3d60d0);
    var _0x391004 = _0x2e9875;
    if (_0x11e28d(_0x2e9875)) {
      try {
        _0x391004 = new URL(_0x2e9875).pathname;
      } catch (_0x4558a9) {}
    }
    if (/\.iso$/i.test(_0x391004)) {
      return "disc";
    }
    if (/\.m3u8$/i.test(_0x391004)) {
      return "hls";
    }
    if (/\.mpd$/i.test(_0x391004)) {
      return "dash";
    }
    return "media";
  }
  function _0x199030(_0x2eded1) {
    if (!Array.isArray(_0x2eded1)) {
      return [];
    }
    if (_0x2eded1.length > 32) {
      _0x2b66ec("STRM_TOO_MANY_HEADERS", "STRM 来源请求头数量超过上限");
    }
    var _0x4ed94b = 0;
    return _0x2eded1.map(function (_0x50e3f2) {
      var _0x1b8d1d = _0x55ae08(_0x50e3f2);
      _0x4ed94b += _0x1b8d1d.length;
      if (!_0x1b8d1d || _0x1b8d1d.indexOf(":") <= 0 || /[\r\n]/.test(_0x1b8d1d) || _0x4ed94b > 16384) {
        _0x2b66ec("STRM_INVALID_HEADER", "STRM 来源请求头格式无效");
      }
      return _0x1b8d1d;
    });
  }
  function _0x82b61f(_0x10cd12) {
    if (!_0x10cd12 || _0x10cd12.success !== true) {
      var _0x12f64a = _0x10cd12 && _0x10cd12.error;
      _0x2b66ec(_0x12f64a && _0x12f64a.code ? _0x12f64a.code : "STRM_READ_FAILED", _0x12f64a && _0x12f64a.message ? _0x12f64a.message : "STRM 指针读取失败");
    }
    var _0x318797 = _0x1c8a48(_0x10cd12.target);
    var _0x37824b = _0x1c8a48(_0x10cd12.targetKind);
    if (!_0x318797 || !_0x37824b) {
      _0x2b66ec("STRM_INVALID_READ_RESULT", "STRM 原生解析结果不完整");
    }
    return {
      target: _0x318797,
      targetKind: _0x37824b,
      encoding: _0x1c8a48(_0x10cd12.encoding),
      bytesRead: Number(_0x10cd12.bytesRead) || 0,
      finalUrl: _0x1c8a48(_0x10cd12.finalUrl)
    };
  }
  function _0x3b63de(_0x1a3ba2) {
    try {
      var _0x9ab2ad = new URL(_0x1c8a48(_0x1a3ba2));
      var _0x2dd148 = Number(_0x9ab2ad.port);
      if (_0x9ab2ad.protocol !== "http:" || _0x9ab2ad.hostname !== "127.0.0.1" || _0x9ab2ad.pathname !== "/video" || !Number.isInteger(_0x2dd148) || _0x2dd148 < 1 || _0x2dd148 > 65535) {
        return null;
      }
      var _0xb38a17 = _0x9ab2ad.searchParams.get("url");
      if (_0xb38a17) {
        return {
          url: _0x9ab2ad.toString(),
          sourceUrl: _0xb38a17,
          port: _0x2dd148
        };
      } else {
        return null;
      }
    } catch (_0x3a4b18) {
      return null;
    }
  }
  function _0x401f61(_0xa4bf8c, _0xcc3aac) {
    if (!_0xa4bf8c || _0xa4bf8c.ready !== true) {
      return "";
    }
    var _0x36bde1 = _0x3b63de(_0xa4bf8c.proxyUrl);
    var _0x398c25 = Number(_0xa4bf8c.port);
    if (!_0x36bde1 || _0x36bde1.sourceUrl !== _0xcc3aac || !Number.isInteger(_0x398c25) || _0x398c25 < 1 || _0x398c25 > 65535 || _0x36bde1.port !== _0x398c25) {
      return "";
    }
    return _0x36bde1.url;
  }
  async function _0xf8e19(_0x277ed3, _0x2555f3) {
    var _0x1b6582 = _0x2abb8c(_0x277ed3, "STRM_INVALID_SOURCE_URL").toString();
    var _0x36872f = _0x199030(_0x2555f3);
    var _0x126c49;
    try {
      _0x126c49 = await _0x5f4ff0().invoke("proxy-prepare-video", _0x1b6582, _0x36872f);
    } catch (_0x1190b8) {
      _0x2b66ec("STRM_PROXY_FAILED", "STRM 安全媒体代理调用失败", _0x1190b8);
    }
    if (!_0x126c49 || _0x126c49.ready !== true) {
      var _0x3f6f34 = _0x1c8a48(_0x126c49 && _0x126c49.reason) || "accept-loop-unreachable";
      var _0x3e5c13 = {
        "missing-url": ["STRM_PROXY_MISSING_URL", "STRM 播放地址为空"],
        "invalid-source-url": ["STRM_PROXY_INVALID_SOURCE", "STRM 播放地址无效"],
        "invalid-headers": ["STRM_PROXY_INVALID_HEADERS", "STRM 来源认证信息无效"],
        "bind-failed": ["STRM_PROXY_BIND_FAILED", "STRM 本地播放代理端口绑定失败"],
        "accept-loop-unreachable": ["STRM_PROXY_UNAVAILABLE", "STRM 本地播放代理无法响应"]
      };
      var _0x45f611 = _0x3e5c13[_0x3f6f34] || ["STRM_PROXY_FAILED", "STRM 安全媒体代理准备失败：" + _0x3f6f34];
      _0x2b66ec(_0x45f611[0], _0x45f611[1]);
    }
    var _0x3f51f0 = _0x401f61(_0x126c49, _0x1b6582);
    if (!_0x3f51f0) {
      _0x2b66ec("STRM_PROXY_INVALID_RESULT", "STRM 安全媒体代理返回了无效地址");
    }
    return _0x3f51f0;
  }
  function _0x1e9bee(_0x4195e5, _0x503b3e) {
    try {
      return new URL(_0x4195e5).origin === new URL(_0x503b3e).origin;
    } catch (_0x1bd4d9) {
      return false;
    }
  }
  function _0x51a548(_0x4ffe8f, _0x3016de) {
    try {
      var _0x626416 = new URL(_0x4ffe8f);
      var _0x1dbf8c = new URL(_0x3016de);
      if (_0x626416.origin !== _0x1dbf8c.origin) {
        return false;
      }
      var _0x2c340c = _0x1dbf8c.pathname.replace(/\/+$/, "");
      if (!_0x2c340c) {
        _0x2c340c = "/";
      }
      return _0x2c340c === "/" || _0x626416.pathname === _0x2c340c || _0x626416.pathname.indexOf(_0x2c340c + "/") === 0;
    } catch (_0x3ca9f1) {
      return false;
    }
  }
  function _0x15637b(_0x19ed68) {
    var _0xab1681 = _0x55ae08(_0x19ed68).replace(/\\/g, "/");
    var _0x4b6423 = _0xab1681.lastIndexOf("/");
    if (_0x4b6423 <= 0) {
      return "/";
    } else {
      return _0xab1681.slice(0, _0x4b6423);
    }
  }
  function _0x4ea81c(_0x393af7, _0x4e1a80) {
    var _0x19b993 = _0x55ae08(_0x393af7).replace(/\\/g, "/");
    var _0xc598db = _0x19b993.charAt(0) === "/";
    var _0x36e1db = _0xc598db ? [] : _0x55ae08(_0x4e1a80 || "/").replace(/\\/g, "/").split("/").filter(Boolean);
    var _0x373833 = _0x19b993.split("/");
    for (var _0x190107 = 0; _0x190107 < _0x373833.length; _0x190107++) {
      var _0x21fb18 = _0x373833[_0x190107];
      if (!_0x21fb18 || _0x21fb18 === ".") {
        continue;
      }
      if (_0x21fb18 === "..") {
        if (!_0x36e1db.length) {
          _0x2b66ec("STRM_PATH_ESCAPE", "STRM 相对路径越过了来源根目录");
        }
        _0x36e1db.pop();
      } else {
        _0x36e1db.push(_0x21fb18);
      }
    }
    return "/" + _0x36e1db.join("/");
  }
  function _0x422019(_0x175ed1) {
    var _0x4ab8c8 = _0x55ae08(_0x175ed1).replace(/\//g, "\\");
    var _0x18e8f4 = "";
    var _0x156079 = "";
    var _0x1d6ecf = _0x4ab8c8.match(/^([A-Za-z]):\\(.*)$/);
    if (_0x1d6ecf) {
      _0x18e8f4 = _0x1d6ecf[1].toUpperCase() + ":\\";
      _0x156079 = _0x1d6ecf[2];
    } else {
      var _0x3bf06b = _0x4ab8c8.match(/^\\\\([^\\]+)\\([^\\]+)(?:\\(.*))?$/);
      if (!_0x3bf06b) {
        _0x2b66ec("STRM_INVALID_WINDOWS_PATH", "STRM Windows 路径必须是绝对盘符路径或 UNC 共享路径");
      }
      _0x18e8f4 = "\\\\" + _0x3bf06b[1] + "\\" + _0x3bf06b[2] + "\\";
      _0x156079 = _0x3bf06b[3] || "";
    }
    var _0x583b82 = [];
    _0x156079.split(/\\+/).forEach(function (_0x24ccb6) {
      if (!_0x24ccb6 || _0x24ccb6 === ".") {
        return;
      }
      if (_0x24ccb6 === "..") {
        if (!_0x583b82.length) {
          _0x2b66ec("STRM_PATH_ESCAPE", "STRM 相对路径越过了 Windows 根目录或 SMB 共享");
        }
        _0x583b82.pop();
      } else {
        _0x583b82.push(_0x24ccb6);
      }
    });
    return {
      root: _0x18e8f4,
      path: _0x18e8f4 + _0x583b82.join("\\"),
      parts: _0x583b82,
      isUnc: _0x18e8f4.indexOf("\\\\") === 0
    };
  }
  function _0x4c0971(_0x5efd86) {
    var _0x11e11e = _0x422019(_0x5efd86);
    if (_0x11e11e.parts.length) {
      _0x11e11e.parts.pop();
    }
    return _0x11e11e.root + _0x11e11e.parts.join("\\");
  }
  function _0x2df90a(_0x369929, _0x2e1dec, _0x39bfbf) {
    var _0x3ddad4 = _0x422019(_0x369929);
    var _0x12a337 = _0x39bfbf ? _0x3ddad4.root : _0x4c0971(_0x3ddad4.path);
    return _0x422019(_0x12a337.replace(/\\?$/, "\\") + _0x55ae08(_0x2e1dec).replace(/^[\\/]+/, "")).path;
  }
  function _0xe68e67(_0xf2f6c7, _0x1e7a6e) {
    try {
      return _0x422019(_0xf2f6c7).root.toLowerCase() === _0x422019(_0x1e7a6e).root.toLowerCase();
    } catch (_0x4fca0e) {
      return false;
    }
  }
  function _0x1321ed(_0xcc1a75) {
    var _0x292237 = _0x1c8a48(_0xcc1a75 && _0xcc1a75.ip);
    var _0x3fe793 = _0x1c8a48(_0xcc1a75 && _0xcc1a75.share);
    if (!_0x292237 || !_0x3fe793) {
      _0x2b66ec("STRM_SOURCE_NOT_CONFIGURED", "STRM SMB 来源缺少服务器或共享名");
    }
    if (/[\\/]/.test(_0x292237) || /[\\/]/.test(_0x3fe793) || _0x292237 === "." || _0x292237 === ".." || _0x3fe793 === "." || _0x3fe793 === "..") {
      _0x2b66ec("STRM_INVALID_SOURCE_BASE", "STRM SMB 来源的服务器或共享名格式无效");
    }
    return _0x422019("\\\\" + _0x292237 + "\\" + _0x3fe793).root;
  }
  function _0x1be52b(_0x296cd1) {
    var _0x51fa68;
    try {
      _0x51fa68 = new URL(_0x1c8a48(_0x296cd1));
    } catch (_0x4fe55a) {
      _0x2b66ec("STRM_INVALID_FILE_URL", "STRM file URL 格式无效", _0x4fe55a);
    }
    if (_0x51fa68.protocol !== "file:" || _0x51fa68.username || _0x51fa68.password || _0x51fa68.search || _0x51fa68.hash) {
      _0x2b66ec("STRM_INVALID_FILE_URL", "STRM file URL 包含不支持的字段");
    }
    var _0x244070;
    try {
      _0x244070 = decodeURIComponent(_0x51fa68.pathname);
    } catch (_0x53fed7) {
      _0x2b66ec("STRM_INVALID_FILE_URL", "STRM file URL 路径编码无效", _0x53fed7);
    }
    if (_0x51fa68.hostname) {
      return _0x422019("\\\\" + _0x51fa68.hostname + _0x244070.replace(/\//g, "\\")).path;
    }
    if (/^\/[A-Za-z]:\//.test(_0x244070)) {
      _0x244070 = _0x244070.slice(1);
    }
    return _0x422019(_0x244070.replace(/\//g, "\\")).path;
  }
  function _0x5a6e16(_0x47459e) {
    var _0x3eadd5;
    try {
      _0x3eadd5 = new URL(_0x1c8a48(_0x47459e));
    } catch (_0x2411fd) {
      _0x2b66ec("STRM_INVALID_SMB_URL", "STRM smb URL 格式无效", _0x2411fd);
    }
    if (_0x3eadd5.protocol !== "smb:" || _0x3eadd5.username || _0x3eadd5.password || _0x3eadd5.search || _0x3eadd5.hash || !_0x3eadd5.hostname) {
      _0x2b66ec("STRM_INVALID_SMB_URL", "STRM smb URL 包含不支持的字段");
    }
    if (_0x3eadd5.port && _0x3eadd5.port !== "445") {
      _0x2b66ec("STRM_INVALID_SMB_URL", "Windows UNC 路径无法表达非 445 端口的 smb URL");
    }
    var _0x40845c;
    try {
      _0x40845c = decodeURIComponent(_0x3eadd5.pathname).replace(/\//g, "\\");
    } catch (_0xafbe33) {
      _0x2b66ec("STRM_INVALID_SMB_URL", "STRM smb URL 路径编码无效", _0xafbe33);
    }
    return _0x422019("\\\\" + _0x3eadd5.hostname + _0x40845c).path;
  }
  function _0x1b8e28(_0x532c5d) {
    var _0x2e4215 = _0x1c8a48(_0x532c5d && _0x532c5d.port);
    var _0x320bca = _0x2e4215 ? Number(_0x2e4215) : 22;
    if (!Number.isInteger(_0x320bca) || _0x320bca < 1 || _0x320bca > 65535) {
      _0x2b66ec("STRM_INVALID_SOURCE_BASE", "STRM SFTP 来源端口无效");
    }
    return _0x320bca;
  }
  function _0x13f944(_0x5d7b95, _0x3e24eb) {
    var _0x4d1ce2;
    try {
      _0x4d1ce2 = new URL(_0x1c8a48(_0x5d7b95));
    } catch (_0x20fb72) {
      _0x2b66ec("STRM_INVALID_SFTP_URL", "STRM sftp URL 格式无效", _0x20fb72);
    }
    if (_0x4d1ce2.protocol !== "sftp:" || _0x4d1ce2.username || _0x4d1ce2.password || _0x4d1ce2.search || _0x4d1ce2.hash || !_0x4d1ce2.hostname) {
      _0x2b66ec("STRM_INVALID_SFTP_URL", "STRM sftp URL 包含不支持的字段");
    }
    var _0x49b1bb = _0x1c8a48(_0x3e24eb && _0x3e24eb.host).replace(/^\[|\]$/g, "").toLowerCase();
    var _0x5dc9b3 = _0x1c8a48(_0x4d1ce2.hostname).replace(/^\[|\]$/g, "").toLowerCase();
    var _0x19b086 = String(_0x1b8e28(_0x3e24eb));
    var _0x72ccb = _0x4d1ce2.port || "22";
    if (!_0x49b1bb || _0x5dc9b3 !== _0x49b1bb || _0x72ccb !== _0x19b086) {
      _0x2b66ec("STRM_SOURCE_MISMATCH", "STRM sftp URL 不属于当前已连接的 SFTP 来源");
    }
    var _0x8c1245;
    try {
      _0x8c1245 = decodeURIComponent(_0x4d1ce2.pathname);
    } catch (_0x30cc62) {
      _0x2b66ec("STRM_INVALID_SFTP_URL", "STRM sftp URL 路径编码无效", _0x30cc62);
    }
    return _0x4ea81c(_0x8c1245, "/");
  }
  function _0x46f52b(_0x1937ce, _0xe64532) {
    var _0x2f6653 = _0xe64532 && (_0xe64532.cfg || _0xe64532.config);
    if (_0x2f6653 && typeof _0x2f6653 === "object") {
      return _0x2f6653;
    }
    try {
      if (typeof _0x4719ed.cbLoadConfig === "function") {
        var _0x231559 = _0x4719ed.cbLoadConfig();
        if (_0x231559 && _0x231559[_0x1937ce]) {
          return _0x231559[_0x1937ce];
        }
      }
      if (typeof _0x4719ed.cloudLoadConfig === "function") {
        var _0x29d156 = _0x4719ed.cloudLoadConfig();
        if (_0x29d156 && _0x29d156[_0x1937ce]) {
          return _0x29d156[_0x1937ce];
        }
      }
    } catch (_0x2a36f2) {}
    return {};
  }
  function _0x3bdc6a(_0x14e68a, _0x5bb185, _0x4b2b6e) {
    if (!_0x4b2b6e || _0x14e68a === "local" || _0x14e68a === "dlna") {
      return;
    }
    try {
      if (typeof _0x4719ed.cbGetCloudSourceKey !== "function") {
        _0x2b66ec("STRM_SOURCE_IDENTITY_UNAVAILABLE", "STRM 来源身份校验组件尚未就绪");
      }
      var _0x25259b = _0x1c8a48(_0x4719ed.cbGetCloudSourceKey(_0x14e68a, _0x5bb185, null));
      if (!_0x25259b || _0x25259b !== _0x4b2b6e) {
        _0x2b66ec("STRM_SOURCE_MISMATCH", "STRM 指针属于另一来源配置，请切回对应账户后重试");
      }
    } catch (_0x3b322e) {
      if (_0x3b322e instanceof _0x5f044d) {
        throw _0x3b322e;
      }
      _0x2b66ec("STRM_SOURCE_IDENTITY_FAILED", "无法校验 STRM 来源身份", _0x3b322e);
    }
  }
  async function _0xb94574(_0x43796c, _0x233e1a, _0xf7f5ef) {
    var _0x18a04c = typeof _0x4719ed.cloudResolvePlayableUrlResilient === "function" ? _0x4719ed.cloudResolvePlayableUrlResilient : _0x4719ed.cloudResolvePlayableUrl;
    if (typeof _0x18a04c !== "function") {
      _0x2b66ec("STRM_CLOUD_RESOLVER_UNAVAILABLE", "云盘播放地址解析器尚未就绪");
    }
    var _0x1b8531;
    try {
      _0x1b8531 = await _0x18a04c(_0x43796c, _0x233e1a, _0xf7f5ef, {
        allowLogin: true
      });
    } catch (_0x45bdcc) {
      _0x2b66ec("STRM_CLOUD_RESOLVE_FAILED", "STRM 云盘目标解析失败", _0x45bdcc);
    }
    if (!_0x1b8531 || !_0x1b8531.url) {
      _0x2b66ec("STRM_CLOUD_RESOLVE_FAILED", "STRM 云盘目标没有可播放地址");
    }
    var _0x29d3de = _0x3b63de(_0x1b8531.url);
    var _0x1af0cb = _0x1c8a48(_0x1b8531.sourceUrl || _0x29d3de && _0x29d3de.sourceUrl || _0x1b8531.url);
    _0x2abb8c(_0x1af0cb, "STRM_INVALID_SOURCE_URL");
    var _0x54b9cd = _0x199030(Array.isArray(_0x1b8531.sourceHttpHeaders) ? _0x1b8531.sourceHttpHeaders : _0x1b8531.httpHeaders);
    return {
      result: _0x1b8531,
      sourceUrl: _0x1af0cb,
      headers: _0x54b9cd,
      existingProxy: _0x29d3de && _0x29d3de.sourceUrl === _0x1af0cb ? _0x1b8531.url : ""
    };
  }
  async function _0xb5fd86(_0x3df63a, _0x219dd5, _0x2c0450) {
    var _0x2f4db3 = await _0xb94574(_0x3df63a, _0x219dd5, _0x2c0450);
    var _0x5c7e5f = _0x3d88f4(_0x2f4db3.sourceUrl);
    if (_0x5c7e5f === "hls" || _0x5c7e5f === "dash") {
      return _0x341042(_0x2f4db3.sourceUrl, "http", _0x2f4db3.sourceUrl, _0x2f4db3.headers, "direct-source-headers", _0x2c0450);
    }
    var _0x1081c0 = _0x2f4db3.existingProxy || (await _0xf8e19(_0x2f4db3.sourceUrl, _0x2f4db3.headers));
    return _0x341042(_0x2f4db3.sourceUrl, "http", _0x1081c0, [], "source-proxy", _0x2c0450, _0x2f4db3.sourceUrl);
  }
  async function _0x53ef31(_0x3e7533, _0x4d1f0b, _0x4f83ed) {
    var _0x1718f6 = _0x2abb8c(_0x3e7533).toString();
    var _0x3fb1fa = _0x3d88f4(_0x1718f6);
    if (_0x3fb1fa === "hls" || _0x3fb1fa === "dash") {
      return _0x341042(_0x1718f6, "http", _0x1718f6, _0x4f83ed, "direct-source-headers", "", _0x1718f6);
    }
    var _0x23b070 = await _0xf8e19(_0x1718f6, _0x4f83ed);
    return _0x341042(_0x1718f6, "http", _0x23b070, [], "source-proxy", "", _0x1718f6);
  }
  function _0x341042(_0xfa9c29, _0x4e0781, _0xd8004c, _0x521c63, _0xddee1f, _0x48f837, _0xd8bed8) {
    var _0x5bfefe = _0x1c8a48(_0xd8004c);
    if (!_0x5bfefe) {
      _0x2b66ec("STRM_EMPTY_PLAY_URL", "STRM 目标没有生成可播放地址");
    }
    return {
      raw: _0x1c8a48(_0xfa9c29),
      kind: _0x4e0781,
      playUrl: _0x5bfefe,
      httpHeaders: _0x199030(_0x521c63),
      proxyMode: _0xddee1f || "direct",
      sourcePath: _0x1c8a48(_0x48f837),
      sourceUrl: _0x1c8a48(_0xd8bed8),
      mediaKind: _0x3d88f4(_0xd8bed8 || _0x48f837 || _0x5bfefe)
    };
  }
  async function _0x22c0f2(_0x9c998f) {
    var _0x2235bc;
    try {
      _0x2235bc = await _0x5f4ff0().invoke("nas-sftp-get-play-url", _0x9c998f);
    } catch (_0x546be1) {
      _0x2b66ec("STRM_SFTP_PLAY_URL_FAILED", "SFTP STRM 目标播放地址解析失败", _0x546be1);
    }
    if (!_0x2235bc || _0x2235bc.success !== true || !_0x2235bc.url) {
      _0x2b66ec("STRM_SFTP_PLAY_URL_FAILED", _0x2235bc && _0x2235bc.error || "SFTP STRM 目标没有可播放地址");
    }
    return _0x341042(_0x9c998f, "sftp_path", _0x2235bc.url, [], "sftp-bridge", _0x9c998f);
  }
  async function _0xdc79dc(_0x259575) {
    var _0x521a5a;
    if (_0x259575.sourceType === "local" || _0x259575.sourceType === "smb") {
      _0x521a5a = await _0x5f4ff0().invoke("strm-read-file", {
        sourceType: _0x259575.sourceType,
        path: _0x259575.pointerPath
      });
      return _0x82b61f(_0x521a5a);
    }
    if (_0x259575.sourceType === "sftp") {
      _0x521a5a = await _0x5f4ff0().invoke("strm-read-sftp", {
        path: _0x259575.pointerPath,
        host: _0x1c8a48(_0x259575.cfg && _0x259575.cfg.host),
        port: _0x1b8e28(_0x259575.cfg),
        username: _0x1c8a48(_0x259575.cfg && _0x259575.cfg.username)
      });
      return _0x82b61f(_0x521a5a);
    }
    if (_0x3e7cba[_0x259575.sourceType]) {
      var _0x17c8dc = await _0xb94574(_0x259575.sourceType, _0x259575.cfg, _0x259575.pointerPath);
      var _0x230bef = _0x17c8dc.existingProxy || (await _0xf8e19(_0x17c8dc.sourceUrl, _0x17c8dc.headers));
      _0x521a5a = await _0x5f4ff0().invoke("strm-read-http", {
        url: _0x230bef,
        headers: []
      });
      var _0x1a7dca = _0x82b61f(_0x521a5a);
      _0x1a7dca.baseUrl = _0x17c8dc.sourceUrl;
      _0x1a7dca.resourceUrl = _0x17c8dc.sourceUrl;
      _0x1a7dca.sourceHeaders = _0x17c8dc.headers;
      return _0x1a7dca;
    }
    if (_0x259575.sourceType === "dlna" || _0x259575.sourceType === "http") {
      var _0x5b74d2 = _0x1c8a48(_0x259575.pointerUrl || _0x259575.pointerPath);
      var _0x40b0b2 = _0x199030(_0x259575.sourceHeaders);
      if (_0x259575.directPointerRead) {
        _0x521a5a = await _0x5f4ff0().invoke("strm-read-http", {
          url: _0x5b74d2,
          headers: _0x40b0b2
        });
        var _0x4c47e8 = _0x82b61f(_0x521a5a);
        _0x4c47e8.baseUrl = _0x4c47e8.finalUrl || _0x5b74d2;
        _0x4c47e8.resourceUrl = _0x5b74d2;
        _0x4c47e8.sourceHeaders = _0x40b0b2;
        return _0x4c47e8;
      }
      var _0x7c7a06 = _0x5b74d2;
      if (_0x40b0b2.length) {
        _0x7c7a06 = await _0xf8e19(_0x5b74d2, _0x40b0b2);
      }
      _0x521a5a = await _0x5f4ff0().invoke("strm-read-http", {
        url: _0x7c7a06,
        headers: []
      });
      var _0x4dc884 = _0x82b61f(_0x521a5a);
      _0x4dc884.baseUrl = _0x40b0b2.length ? _0x5b74d2 : _0x4dc884.finalUrl || _0x5b74d2;
      _0x4dc884.resourceUrl = _0x5b74d2;
      _0x4dc884.sourceHeaders = _0x40b0b2;
      return _0x4dc884;
    }
    _0x2b66ec("STRM_UNSUPPORTED_SOURCE", "不支持的 STRM 来源类型");
  }
  function _0x4d14e8(_0x567519) {
    if (_0x567519.sourceType === "http" || _0x567519.sourceType === "dlna") {
      return _0x567519.sourceType + "|" + _0x1c8a48(_0x567519.pointerUrl || _0x567519.pointerPath);
    }
    var _0x126e64 = _0x1c8a48(_0x567519.pointerPath);
    if (_0x567519.sourceType === "local" || _0x567519.sourceType === "smb") {
      try {
        _0x126e64 = _0x422019(_0x126e64).path.toLowerCase();
      } catch (_0x5e615d) {}
    }
    return _0x567519.sourceType + "|" + _0x1c8a48(_0x567519.sourceKey) + "|" + _0x126e64;
  }
  function _0x3c4426(_0x168f07, _0x3d1eb9) {
    var _0x50d335 = {
      sourceType: _0x3d1eb9.sourceType || _0x168f07.sourceType,
      pointerPath: _0x3d1eb9.pointerPath || "",
      pointerUrl: _0x3d1eb9.pointerUrl || "",
      cfg: _0x3d1eb9.cfg || _0x168f07.cfg || {},
      sourceKey: _0x3d1eb9.sourceKey !== undefined ? _0x3d1eb9.sourceKey : _0x168f07.sourceKey,
      sourceHeaders: _0x3d1eb9.sourceHeaders || [],
      trustedBase: _0x3d1eb9.trustedBase || "",
      directPointerRead: _0x3d1eb9.directPointerRead === true,
      visited: _0x168f07.visited.slice(),
      depth: _0x168f07.depth + 1
    };
    return _0x50d335;
  }
  async function _0x3270f3(_0x36f0d9, _0x28babc, _0xcbac1a) {
    var _0xee0276 = _0x28babc.baseUrl || _0x36f0d9.pointerUrl || _0x36f0d9.pointerPath;
    var _0x3028e5;
    if (_0x28babc.targetKind === "http") {
      _0x3028e5 = _0x2abb8c(_0xcbac1a).toString();
    } else if (_0x28babc.targetKind === "relative" || _0x28babc.targetKind === "root_relative" || _0x28babc.targetKind === "unc" && /^\/\//.test(_0xcbac1a)) {
      try {
        _0x3028e5 = new URL(_0xcbac1a.replace(/\\/g, "/"), _0x2abb8c(_0xee0276)).toString();
      } catch (_0x246da4) {
        _0x2b66ec("STRM_INVALID_RELATIVE_URL", "远程 STRM 相对地址解析失败", _0x246da4);
      }
      _0x2abb8c(_0x3028e5);
    } else {
      _0x2b66ec("STRM_REMOTE_LOCAL_TARGET", "远程 STRM 不允许跳转到本机、SMB 或 SFTP 路径");
    }
    var _0x3acd70 = _0x36f0d9.trustedBase && _0x51a548(_0x3028e5, _0x36f0d9.trustedBase);
    var _0x32cb7e = _0x3acd70 ? _0x199030(_0x36f0d9.sourceHeaders) : [];
    if (_0x595389(_0x3028e5)) {
      return _0x51d092(_0x3c4426(_0x36f0d9, {
        sourceType: "http",
        pointerPath: _0x3028e5,
        pointerUrl: _0x3028e5,
        sourceHeaders: _0x32cb7e,
        trustedBase: _0x3acd70 ? _0x36f0d9.trustedBase : "",
        directPointerRead: _0x3acd70 && _0x36f0d9.directPointerRead
      }));
    }
    if (_0x32cb7e.length && _0x36f0d9.directPointerRead) {
      return _0x341042(_0xcbac1a, "http", _0x3028e5, _0x32cb7e, "direct-source-headers", "", _0x3028e5);
    }
    if (_0x32cb7e.length) {
      return _0x53ef31(_0x3028e5, _0x36f0d9.cfg, _0x32cb7e);
    }
    return _0x341042(_0xcbac1a, "http", _0x3028e5, [], "direct", "", _0x3028e5);
  }
  async function _0x44020d(_0x4e7a40, _0x22b563, _0x33122d) {
    if (_0x22b563.targetKind === "relative" || _0x22b563.targetKind === "root_relative") {
      var _0x3a1624 = _0x4ea81c(_0x33122d, _0x15637b(_0x4e7a40.pointerPath));
      if (_0x595389(_0x3a1624)) {
        return _0x51d092(_0x3c4426(_0x4e7a40, {
          pointerPath: _0x3a1624
        }));
      }
      return _0xb5fd86(_0x4e7a40.sourceType, _0x4e7a40.cfg, _0x3a1624);
    }
    if (_0x22b563.targetKind === "http" || _0x22b563.targetKind === "unc" && /^\/\//.test(_0x33122d)) {
      var _0x2df840 = _0x22b563.targetKind === "http" ? _0x2abb8c(_0x33122d).toString() : _0x2abb8c(new URL(_0x33122d, _0x2abb8c(_0x4e7a40.cfg.url))).toString();
      var _0x2da132 = _0x4e7a40.cfg && _0x4e7a40.cfg.url && _0x51a548(_0x2df840, _0x4e7a40.cfg.url);
      var _0x2f0d7f = _0x2da132 ? _0x199030(_0x22b563.sourceHeaders || _0x4e7a40.sourceHeaders) : [];
      if (!_0x2f0d7f.length && _0x2da132) {
        try {
          var _0x481a8c = await _0xb94574(_0x4e7a40.sourceType, _0x4e7a40.cfg, _0x4e7a40.pointerPath);
          _0x2f0d7f = _0x481a8c.headers;
        } catch (_0xd6d0d9) {}
      }
      if (_0x595389(_0x2df840)) {
        return _0x51d092(_0x3c4426(_0x4e7a40, {
          sourceType: "http",
          pointerPath: _0x2df840,
          pointerUrl: _0x2df840,
          sourceHeaders: _0x2f0d7f,
          trustedBase: _0x2da132 ? _0x4e7a40.cfg.url : ""
        }));
      }
      if (_0x2da132) {
        return _0x53ef31(_0x2df840, _0x4e7a40.cfg, _0x2f0d7f);
      }
      return _0x341042(_0x33122d, "http", _0x2df840, [], "direct-cross-origin", "", _0x2df840);
    }
    _0x2b66ec("STRM_CROSS_SOURCE_TARGET", "云盘 STRM 不允许隐式访问本机、SMB、SFTP 或 file 路径");
  }
  async function _0x5dd57b(_0x390c67, _0x2b9883, _0x4cce67) {
    var _0x55d0b0 = "";
    if (_0x2b9883.targetKind === "relative" || _0x2b9883.targetKind === "root_relative") {
      _0x55d0b0 = _0x2df90a(_0x390c67.pointerPath, _0x4cce67, _0x2b9883.targetKind === "root_relative");
    } else if (_0x2b9883.targetKind === "windows_path" || _0x2b9883.targetKind === "unc") {
      _0x55d0b0 = _0x422019(_0x4cce67).path;
    } else if (_0x2b9883.targetKind === "file_url") {
      _0x55d0b0 = _0x1be52b(_0x4cce67);
    } else if (_0x2b9883.targetKind === "smb") {
      _0x55d0b0 = _0x5a6e16(_0x4cce67);
    } else if (_0x2b9883.targetKind === "http") {
      var _0xfe995f = _0x2abb8c(_0x4cce67).toString();
      if (_0x595389(_0xfe995f)) {
        return _0x51d092(_0x3c4426(_0x390c67, {
          sourceType: "http",
          pointerPath: _0xfe995f,
          pointerUrl: _0xfe995f
        }));
      }
      return _0x341042(_0x4cce67, "http", _0xfe995f, [], "direct", "", _0xfe995f);
    } else {
      _0x2b66ec("STRM_CROSS_SOURCE_TARGET", "本地 STRM 的 sftp 目标必须从已配置的 SFTP 来源打开");
    }
    if (_0x595389(_0x55d0b0)) {
      return _0x51d092(_0x3c4426(_0x390c67, {
        pointerPath: _0x55d0b0
      }));
    }
    return _0x341042(_0x4cce67, _0x422019(_0x55d0b0).isUnc ? "unc" : "windows_path", _0x55d0b0, [], "direct", _0x55d0b0);
  }
  async function _0x164857(_0x10d6cd, _0x4698c1, _0x829529) {
    var _0x119f61 = _0x422019(_0x10d6cd.pointerPath).root;
    var _0x11cdb4 = "";
    if (_0x4698c1.targetKind === "relative" || _0x4698c1.targetKind === "root_relative") {
      _0x11cdb4 = _0x2df90a(_0x10d6cd.pointerPath, _0x829529, _0x4698c1.targetKind === "root_relative");
    } else if (_0x4698c1.targetKind === "unc") {
      _0x11cdb4 = _0x422019(_0x829529).path;
    } else if (_0x4698c1.targetKind === "smb") {
      _0x11cdb4 = _0x5a6e16(_0x829529);
    } else if (_0x4698c1.targetKind === "file_url") {
      _0x11cdb4 = _0x1be52b(_0x829529);
    } else if (_0x4698c1.targetKind === "http") {
      var _0x270920 = _0x2abb8c(_0x829529).toString();
      if (_0x595389(_0x270920)) {
        return _0x51d092(_0x3c4426(_0x10d6cd, {
          sourceType: "http",
          pointerPath: _0x270920,
          pointerUrl: _0x270920
        }));
      }
      return _0x341042(_0x829529, "http", _0x270920, [], "direct", "", _0x270920);
    } else {
      _0x2b66ec("STRM_CROSS_SOURCE_TARGET", "SMB STRM 不允许跳转到本机盘符或 SFTP 来源");
    }
    if (!_0xe68e67(_0x119f61, _0x11cdb4)) {
      _0x2b66ec("STRM_SOURCE_MISMATCH", "SMB STRM 目标越过了当前共享根目录");
    }
    if (_0x595389(_0x11cdb4)) {
      return _0x51d092(_0x3c4426(_0x10d6cd, {
        pointerPath: _0x11cdb4
      }));
    }
    return _0x341042(_0x829529, "unc", _0x11cdb4, [], "direct", _0x11cdb4);
  }
  async function _0xa166ce(_0x275f73, _0x61cdc, _0x5ab1ac) {
    var _0x4af6a8 = "";
    if (_0x61cdc.targetKind === "relative" || _0x61cdc.targetKind === "root_relative") {
      _0x4af6a8 = _0x4ea81c(_0x5ab1ac, _0x15637b(_0x275f73.pointerPath));
    } else if (_0x61cdc.targetKind === "sftp") {
      _0x4af6a8 = _0x13f944(_0x5ab1ac, _0x275f73.cfg);
    } else if (_0x61cdc.targetKind === "http") {
      var _0x8138fd = _0x2abb8c(_0x5ab1ac).toString();
      if (_0x595389(_0x8138fd)) {
        return _0x51d092(_0x3c4426(_0x275f73, {
          sourceType: "http",
          pointerPath: _0x8138fd,
          pointerUrl: _0x8138fd
        }));
      }
      return _0x341042(_0x5ab1ac, "http", _0x8138fd, [], "direct", "", _0x8138fd);
    } else {
      _0x2b66ec("STRM_CROSS_SOURCE_TARGET", "SFTP STRM 不允许跳转到本机或 SMB 路径");
    }
    if (_0x595389(_0x4af6a8)) {
      return _0x51d092(_0x3c4426(_0x275f73, {
        pointerPath: _0x4af6a8
      }));
    }
    return _0x22c0f2(_0x4af6a8);
  }
  async function _0x51d092(_0x9d7f3c) {
    if (_0x9d7f3c.depth >= _0x3dce9a) {
      _0x2b66ec("STRM_MAX_DEPTH", "STRM 嵌套层数超过安全上限");
    }
    var _0x29e163 = _0x4d14e8(_0x9d7f3c);
    if (_0x9d7f3c.visited.indexOf(_0x29e163) !== -1) {
      _0x2b66ec("STRM_CYCLE", "STRM 指针存在递归环");
    }
    _0x9d7f3c.visited.push(_0x29e163);
    var _0x5ccd8b;
    try {
      _0x5ccd8b = await _0xdc79dc(_0x9d7f3c);
    } catch (_0xbf01ec) {
      if (_0xbf01ec instanceof _0x5f044d) {
        throw _0xbf01ec;
      }
      _0x2b66ec("STRM_READ_FAILED", "STRM 指针读取失败", _0xbf01ec);
    }
    var _0x319ec5 = {
      sourceType: _0x9d7f3c.directPointerRead ? "media_server" : _0x9d7f3c.sourceType,
      sourceKey: _0x9d7f3c.sourceKey,
      path: _0x9d7f3c.pointerPath,
      resourceUrl: _0x1c8a48(_0x5ccd8b.resourceUrl || _0x9d7f3c.pointerUrl),
      encoding: _0x5ccd8b.encoding,
      bytesRead: _0x5ccd8b.bytesRead
    };
    var _0x55ba65;
    if (_0x3e7cba[_0x9d7f3c.sourceType]) {
      _0x55ba65 = await _0x44020d(_0x9d7f3c, _0x5ccd8b, _0x5ccd8b.target);
    } else if (_0x9d7f3c.sourceType === "local") {
      _0x55ba65 = await _0x5dd57b(_0x9d7f3c, _0x5ccd8b, _0x5ccd8b.target);
    } else if (_0x9d7f3c.sourceType === "smb") {
      _0x55ba65 = await _0x164857(_0x9d7f3c, _0x5ccd8b, _0x5ccd8b.target);
    } else if (_0x9d7f3c.sourceType === "sftp") {
      _0x55ba65 = await _0xa166ce(_0x9d7f3c, _0x5ccd8b, _0x5ccd8b.target);
    } else {
      _0x55ba65 = await _0x3270f3(_0x9d7f3c, _0x5ccd8b, _0x5ccd8b.target);
    }
    if (_0x55ba65 && _0x55ba65.target && Array.isArray(_0x55ba65.chain)) {
      _0x55ba65.chain.unshift(_0x319ec5);
      return _0x55ba65;
    }
    return {
      target: _0x55ba65,
      chain: [_0x319ec5]
    };
  }
  function _0x132a35(_0x59fddb, _0x4af305, _0x38b559, _0x19a2e4) {
    if (_0x59fddb === "local" || _0x59fddb === "smb") {
      return {
        sourceType: _0x59fddb,
        sourceKey: _0x19a2e4,
        path: _0x4c0971(_0x4af305)
      };
    }
    if (_0x59fddb === "sftp" || _0x3e7cba[_0x59fddb]) {
      return {
        sourceType: _0x59fddb,
        sourceKey: _0x19a2e4,
        path: _0x15637b(_0x4af305)
      };
    }
    if (_0x59fddb === "dlna") {
      var _0x2a212f = "";
      try {
        _0x2a212f = new URL(".", _0x38b559).toString();
      } catch (_0x3bc044) {}
      return {
        sourceType: _0x59fddb,
        sourceKey: _0x19a2e4,
        resourceUrl: _0x2a212f
      };
    }
    return {
      sourceType: _0x59fddb,
      sourceKey: _0x19a2e4
    };
  }
  async function _0x2f931b(_0x20f6bc) {
    if (!_0x20f6bc || typeof _0x20f6bc !== "object") {
      _0x2b66ec("STRM_INVALID_ARGUMENT", "缺少 STRM 解析请求");
    }
    var _0x5ebf45 = _0x1c8a48(_0x20f6bc.sourceType).toLowerCase();
    if (!_0x38803e[_0x5ebf45]) {
      _0x2b66ec("STRM_UNSUPPORTED_SOURCE", "当前入口不是受支持的 STRM 来源");
    }
    var _0x2e2e40 = _0x1c8a48(_0x20f6bc.pointerPath || _0x20f6bc.path);
    var _0x166f88 = _0x1c8a48(_0x20f6bc.pointerUrl || _0x20f6bc.resourceUrl);
    if (!_0x2e2e40 && !_0x166f88) {
      _0x2b66ec("STRM_INVALID_ARGUMENT", "缺少 STRM 指针路径");
    }
    if (!_0x2e2e40 && (_0x5ebf45 === "local" || _0x5ebf45 === "smb" || _0x5ebf45 === "sftp")) {
      _0x2e2e40 = _0x166f88;
      _0x166f88 = "";
    }
    if (_0x3e7cba[_0x5ebf45] && !_0x2e2e40) {
      _0x2b66ec("STRM_INVALID_ARGUMENT", "云盘 STRM 缺少来源内路径");
    }
    var _0x231ee9 = _0x46f52b(_0x5ebf45, _0x20f6bc);
    var _0x26fc01 = Object.freeze(Object.assign({}, _0x231ee9 && typeof _0x231ee9 === "object" ? _0x231ee9 : {}));
    if (_0x5ebf45 === "local") {
      if (/^file:/i.test(_0x2e2e40)) {
        _0x2e2e40 = _0x1be52b(_0x2e2e40);
      } else {
        _0x2e2e40 = _0x422019(_0x2e2e40).path;
      }
    }
    if (_0x5ebf45 === "smb") {
      if (/^smb:/i.test(_0x2e2e40)) {
        _0x2e2e40 = _0x5a6e16(_0x2e2e40);
      } else if (/^file:/i.test(_0x2e2e40)) {
        _0x2e2e40 = _0x1be52b(_0x2e2e40);
      } else {
        _0x2e2e40 = _0x422019(_0x2e2e40).path;
      }
      if (!_0xe68e67(_0x2e2e40, _0x1321ed(_0x26fc01))) {
        _0x2b66ec("STRM_SOURCE_MISMATCH", "STRM SMB 指针不属于当前配置的服务器与共享根");
      }
    }
    if (_0x5ebf45 === "sftp") {
      if (/^sftp:/i.test(_0x2e2e40)) {
        _0x2e2e40 = _0x13f944(_0x2e2e40, _0x26fc01);
      } else {
        if (_0x2e2e40.charAt(0) !== "/") {
          _0x2b66ec("STRM_INVALID_SFTP_PATH", "STRM SFTP 指针必须是绝对路径");
        }
        _0x2e2e40 = _0x4ea81c(_0x2e2e40, "/");
      }
      _0x1b8e28(_0x26fc01);
    }
    if (!_0x595389(_0x2e2e40) && !_0x595389(_0x166f88)) {
      _0x2b66ec("STRM_POINTER_EXTENSION", "STRM 解析器只接受 .strm 指针");
    }
    var _0x48efdf = _0x1c8a48(_0x20f6bc.sourceKey);
    if ((_0x3e7cba[_0x5ebf45] || _0x5ebf45 === "smb" || _0x5ebf45 === "sftp") && !_0x48efdf) {
      _0x2b66ec("STRM_SOURCE_IDENTITY_MISSING", "STRM 来源缺少不可变身份，请从当前来源重新打开");
    }
    _0x3bdc6a(_0x5ebf45, _0x26fc01, _0x48efdf);
    if (_0x3e7cba[_0x5ebf45] && !_0x1c8a48(_0x26fc01.url)) {
      _0x2b66ec("STRM_SOURCE_NOT_CONFIGURED", "STRM 云盘来源尚未配置");
    }
    if (_0x3e7cba[_0x5ebf45]) {
      var _0x2343d9 = _0x2abb8c(_0x26fc01.url, "STRM_INVALID_SOURCE_BASE");
      if (_0x2343d9.search || _0x2343d9.hash) {
        _0x2b66ec("STRM_INVALID_SOURCE_BASE", "STRM 云盘根地址不允许包含查询参数或片段");
      }
    }
    if (_0x5ebf45 === "sftp" && !_0x1c8a48(_0x26fc01.host)) {
      _0x2b66ec("STRM_SOURCE_NOT_CONFIGURED", "STRM SFTP 来源尚未配置");
    }
    if (_0x5ebf45 === "dlna") {
      _0x2abb8c(_0x166f88 || _0x2e2e40, "STRM_DLNA_RESOURCE_MISSING");
    }
    var _0x65ce68 = {
      sourceType: _0x5ebf45,
      pointerPath: _0x2e2e40,
      pointerUrl: _0x166f88,
      cfg: _0x26fc01,
      sourceKey: _0x48efdf,
      sourceHeaders: [],
      trustedBase: "",
      visited: [],
      depth: 0
    };
    var _0x2cca41 = await _0x51d092(_0x65ce68);
    return {
      ok: true,
      pointer: _0x2cca41.chain[0],
      chain: _0x2cca41.chain,
      target: _0x2cca41.target,
      sidecarBase: _0x132a35(_0x5ebf45, _0x2e2e40, _0x166f88, _0x48efdf)
    };
  }
  function _0x54e088(_0x1ee68e) {
    var _0x44f725 = _0x2abb8c(_0x1ee68e, "STRM_INVALID_SOURCE_BASE");
    if (_0x44f725.search || _0x44f725.hash) {
      _0x2b66ec("STRM_INVALID_SOURCE_BASE", "媒体服务器根地址不允许包含查询参数或片段");
    }
    var _0x23002a = _0x44f725.pathname.replace(/\/+$/, "");
    return _0x44f725.origin + (_0x23002a && _0x23002a !== "/" ? _0x23002a : "");
  }
  function _0x2edaa1(_0x1b0550) {
    var _0x1cac3d = _0x54e088(_0x1b0550);
    var _0x20af72 = _0x4719ed.EmbyConnectionManager;
    var _0x2c57d6 = [];
    try {
      if (_0x20af72 && typeof _0x20af72.getAllConnections === "function") {
        _0x2c57d6 = _0x20af72.getAllConnections() || [];
      }
    } catch (_0x4491b4) {}
    for (var _0x1d24ea = 0; _0x1d24ea < _0x2c57d6.length; _0x1d24ea++) {
      var _0x43ab56 = _0x2c57d6[_0x1d24ea] || {};
      if (_0x1c8a48(_0x43ab56.serverType).toLowerCase() !== "plex") {
        continue;
      }
      var _0x16b430 = "";
      try {
        _0x16b430 = _0x54e088(_0x43ab56.serverUrl);
      } catch (_0x380d2a) {
        continue;
      }
      if (_0x16b430 !== _0x1cac3d) {
        continue;
      }
      var _0x2f80c2 = _0x1c8a48(_0x43ab56.accessToken);
      if (!_0x2f80c2 || /\s/.test(_0x2f80c2)) {
        _0x2b66ec("STRM_INVALID_HEADER", "已配置 Plex Token 格式无效");
      }
      return {
        serverUrl: _0x16b430,
        token: _0x2f80c2
      };
    }
    _0x2b66ec("STRM_SOURCE_NOT_CONFIGURED", "Plex STRM 来源不是当前已连接的 Plex 服务器");
  }
  async function _0x206039(_0x54ddd5) {
    if (!_0x54ddd5 || typeof _0x54ddd5 !== "object") {
      _0x2b66ec("STRM_INVALID_ARGUMENT", "缺少 Plex STRM 请求");
    }
    var _0x3fa16a = _0x2edaa1(_0x54ddd5.serverUrl);
    var _0x3195c5 = _0x2abb8c(_0x54ddd5.pointerUrl, "STRM_INVALID_POINTER_URL");
    if (_0x3195c5.search || _0x3195c5.hash) {
      _0x2b66ec("STRM_INVALID_POINTER_URL", "Plex STRM Part 地址不允许包含查询参数或片段");
    }
    var _0x20a146 = _0x3195c5.toString();
    var _0x4164af = _0x1c8a48(_0x54ddd5.pointerName);
    if (!_0x4164af || _0x4164af.length > 4096 || !/\.strm$/i.test(_0x4164af)) {
      _0x2b66ec("STRM_POINTER_EXTENSION", "Plex Part 元数据未证明该资源是 .strm 指针");
    }
    if (!_0x51a548(_0x20a146, _0x3fa16a.serverUrl)) {
      _0x2b66ec("STRM_SOURCE_MISMATCH", "Plex STRM Part 不属于当前已连接的 Plex 服务器");
    }
    var _0xa11483 = new URL(_0x3fa16a.serverUrl).pathname.replace(/\/+$/, "");
    var _0x5a2270 = _0x3195c5.pathname;
    var _0x2a9eee = _0xa11483 && _0xa11483 !== "/" ? _0x5a2270.slice(_0xa11483.length) : _0x5a2270;
    if (!/^\/library\/parts\/\d+(?:\/|$)/.test(_0x2a9eee)) {
      _0x2b66ec("STRM_INVALID_POINTER_URL", "Plex STRM 读取器只接受标准 Part 资源地址");
    }
    var _0x52bc85 = {
      sourceType: "http",
      pointerPath: "",
      pointerUrl: _0x20a146,
      cfg: {},
      sourceKey: new URL(_0x3fa16a.serverUrl).origin,
      sourceHeaders: ["X-Plex-Token: " + _0x3fa16a.token],
      trustedBase: _0x3fa16a.serverUrl,
      directPointerRead: true,
      visited: [],
      depth: 0
    };
    var _0x369f7e = await _0x51d092(_0x52bc85);
    var _0x59b0e5 = "";
    try {
      _0x59b0e5 = new URL(".", _0x20a146).toString();
    } catch (_0x2a4a3e) {}
    return {
      ok: true,
      pointer: _0x369f7e.chain[0],
      chain: _0x369f7e.chain,
      target: _0x369f7e.target,
      sidecarBase: {
        sourceType: "media_server",
        sourceKey: _0x52bc85.sourceKey,
        resourceUrl: _0x59b0e5
      }
    };
  }
  async function _0x5e5ab4(_0x5de0ee, _0x153408, _0x1b9c5d) {
    var _0x1552bc = _0x2abb8c(_0x5de0ee, "STRM_INVALID_SOURCE_URL").toString();
    var _0x379860 = _0x2abb8c(_0x1b9c5d, "STRM_INVALID_SOURCE_BASE");
    if (_0x379860.search || _0x379860.hash) {
      _0x2b66ec("STRM_INVALID_SOURCE_BASE", "STRM 来源根地址不允许包含查询参数或片段");
    }
    var _0x305648 = _0x379860.toString();
    if (!_0x51a548(_0x1552bc, _0x305648)) {
      _0x2b66ec("STRM_SOURCE_MISMATCH", "拒绝向当前来源根目录之外的地址附加来源凭据");
    }
    return await _0xf8e19(_0x1552bc, _0x153408 || []);
  }
  function _0x3b4451(_0x384b18) {
    if (_0x384b18 && _0x384b18.message) {
      return _0x384b18.message;
    }
    return "STRM 解析失败";
  }
  _0x4719ed.PolarisStrm = Object.freeze({
    resolve: _0x2f931b,
    resolvePlexPart: _0x206039,
    proxySourceUrl: _0x5e5ab4,
    isPointer: _0x595389,
    StrmError: _0x5f044d,
    toUserMessage: _0x3b4451,
    supportedSources: Object.freeze(Object.keys(_0x38803e)),
    maxPointerDepth: _0x3dce9a
  });
})(typeof window !== "undefined" ? window : globalThis);