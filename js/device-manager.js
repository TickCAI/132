/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/device-manager.js
 * 全局导出: showToast, PolarisDeviceManager
 * 中文文案: 未知, 刚刚, 分钟前, 小时前, 天前, 永久 PRO, 免费, 暂无其它登录设备, >下线</button>, \u3000已登录, 台, \u3000共
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  var _0x4c9b7f;
  var _0x5ba571;
  var _0x505b35;
  var _0x56095a;
  var _0x309b2c;
  var _0x4a6f07 = false;
  var _0x5e5004 = false;
  function _0x4b01c5(_0x231a4d) {
    return document.getElementById(_0x231a4d);
  }
  function _0x1da167() {
    _0x4c9b7f = _0x4b01c5("pwDevMgrOverlay");
    _0x5ba571 = _0x4b01c5("pwDevMgrList");
    _0x505b35 = _0x4b01c5("pwDevMgrSub");
    _0x56095a = _0x4b01c5("pwDevMgrClose");
    _0x309b2c = _0x4b01c5("pwDevMgrRefresh");
    return !!_0x4c9b7f && !!_0x5ba571;
  }
  function _0x2f37cc(_0xcba188) {
    return String(_0xcba188 == null ? "" : _0xcba188).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function _0x226b0e(_0x4f93fa) {
    var _0x1ff0fd = Number(_0x4f93fa);
    if (!isFinite(_0x1ff0fd) || _0x1ff0fd <= 0) {
      return "未知";
    }
    var _0x38b5d1 = Date.now() - _0x1ff0fd;
    if (_0x38b5d1 < 0) {
      return "刚刚";
    }
    var _0x329325 = Math.floor(_0x38b5d1 / 60000);
    if (_0x329325 < 1) {
      return "刚刚";
    }
    if (_0x329325 < 60) {
      return _0x329325 + " 分钟前";
    }
    var _0x4e5c89 = Math.floor(_0x329325 / 60);
    if (_0x4e5c89 < 24) {
      return _0x4e5c89 + " 小时前";
    }
    var _0x3e0ece = Math.floor(_0x4e5c89 / 24);
    if (_0x3e0ece < 30) {
      return _0x3e0ece + " 天前";
    }
    try {
      return new Date(_0x1ff0fd).toLocaleDateString("zh-CN");
    } catch (_0x5a9d14) {
      return _0x3e0ece + " 天前";
    }
  }
  function _0x555544(_0x57f244) {
    if (_0x57f244 === "permanent") {
      return "永久 PRO";
    }
    if (_0x57f244 === "pro") {
      return "PRO";
    }
    return "免费";
  }
  function _0x45ff95(_0x302d0e) {
    if (_0x505b35) {
      _0x505b35.textContent = _0x302d0e;
    }
  }
  function _0x1e755f(_0x5940e3) {
    _0x5ba571.innerHTML = "<div class=\"pw-devmgr-empty\">" + _0x2f37cc(_0x5940e3) + "";
  }
  function _0x68ec07(_0x7074a6) {
    var _0x33bcfb = _0x7074a6 && _0x7074a6.sessions || [];
    if (!_0x33bcfb.length) {
      _0x1e755f("暂无其它登录设备");
      return;
    }
    var _0x242e37 = "";
    for (var _0x4afd06 = 0; _0x4afd06 < _0x33bcfb.length; _0x4afd06++) {
      var _0x23c74f = _0x33bcfb[_0x4afd06];
      _0x242e37 += "<div class=\"pw-devmgr-item" + (_0x23c74f.isCurrent ? " is-current" : "") + "\"><div class=\"pw-devmgr-item-icon\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8\"/><path d=\"M12 17v4\"/></svg></div><div class=\"pw-devmgr-item-main\"><div class=\"pw-devmgr-item-name\">" + _0x2f37cc(_0x23c74f.deviceName || "未知设备") + (_0x23c74f.isCurrent ? "<span class=\"pw-devmgr-badge\">本机</span>" : "") + "" + (_0x23c74f.ip ? "IP " + _0x2f37cc(_0x23c74f.ip) + "\u3000" : "") + "标识 " + _0x2f37cc(_0x23c74f.deviceIdShort || "--") + "\u3000最后活跃 " + _0x2f37cc(_0x226b0e(_0x23c74f.lastActiveAt)) + "" + (_0x23c74f.isCurrent ? "" : "<button class=\"pw-devmgr-kick\" data-sid=\"" + _0x2f37cc(String(_0x23c74f.id)) + "\">下线</button>") + "</div><div class=\"pw-devmgr-item-meta\"></div><div class=\"pw-devmgr-item-act\">";
    }
    _0x5ba571.innerHTML = _0x242e37;
    var _0x23e499 = _0x5ba571.querySelectorAll(".pw-devmgr-kick");
    for (var _0x269f83 = 0; _0x269f83 < _0x23e499.length; _0x269f83++) {
      _0x23e499[_0x269f83].addEventListener("click", _0x37a352);
    }
    if (_0x7074a6.enforced && _0x7074a6.limit > 0) {
      _0x45ff95(_0x555544(_0x7074a6.tier) + "\u3000已登录 " + _0x33bcfb.length + " / " + _0x7074a6.limit + " 台");
    } else {
      _0x45ff95(_0x555544(_0x7074a6.tier) + "\u3000共 " + _0x33bcfb.length + " 台设备处于登录状态");
    }
  }
  async function _0xa95d2d() {
    if (_0x5e5004) {
      return;
    }
    _0x5e5004 = true;
    _0x1e755f("正在加载…");
    _0x45ff95("正在加载…");
    try {
      if (typeof CinemaV10 === "undefined" || typeof CinemaV10.apiCall !== "function") {
        _0x1e755f("账号模块未就绪");
        _0x45ff95("");
        return;
      }
      var _0x1eb590 = await CinemaV10.apiCall("/api/user/sessions", "GET");
      if (_0x1eb590 && _0x1eb590.success) {
        _0x68ec07(_0x1eb590);
      } else {
        _0x1e755f(_0x1eb590 && _0x1eb590.msg || "读取失败，请稍后重试");
        _0x45ff95("");
      }
    } catch (_0x1dd9a5) {
      console.warn("[DeviceManager] 加载失败:", _0x1dd9a5 && _0x1dd9a5.message);
      _0x1e755f("读取失败，请稍后重试");
      _0x45ff95("");
    } finally {
      _0x5e5004 = false;
    }
  }
  async function _0x37a352(_0x29e9cc) {
    var _0x544f04 = _0x29e9cc.currentTarget;
    var _0x4ba732 = _0x544f04 && _0x544f04.getAttribute("data-sid");
    if (!_0x4ba732) {
      return;
    }
    _0x544f04.disabled = true;
    var _0x34e8a8 = _0x544f04.textContent;
    _0x544f04.textContent = "处理中";
    try {
      var _0x38d3ac = await CinemaV10.apiCall("/api/user/sessions/terminate", "POST", {
        session_id: Number(_0x4ba732)
      });
      if (_0x38d3ac && _0x38d3ac.success) {
        _0xac3486("已下线该设备");
        await _0xa95d2d();
      } else {
        _0xac3486(_0x38d3ac && _0x38d3ac.msg || "操作失败");
        _0x544f04.disabled = false;
        _0x544f04.textContent = _0x34e8a8;
      }
    } catch (_0x219042) {
      _0xac3486("操作失败");
      _0x544f04.disabled = false;
      _0x544f04.textContent = _0x34e8a8;
    }
  }
  function _0xac3486(_0x2c61c5) {
    try {
      if (typeof window.showToast === "function") {
        window.showToast(_0x2c61c5);
        return;
      }
      if (typeof CinemaV10 !== "undefined" && typeof CinemaV10.showToast === "function") {
        CinemaV10.showToast(_0x2c61c5);
        return;
      }
    } catch (_0x1ff18b) {}
    console.log("[DeviceManager] " + _0x2c61c5);
  }
  function _0xa36f10() {
    if (!_0x1da167()) {
      return;
    }
    _0x4a6f07 = true;
    _0x4c9b7f.classList.add("is-open");
    _0x4c9b7f.setAttribute("aria-hidden", "false");
    _0xa95d2d();
  }
  function _0x2dbdb3() {
    if (!_0x4c9b7f) {
      return;
    }
    _0x4a6f07 = false;
    _0x4c9b7f.classList.remove("is-open");
    _0x4c9b7f.setAttribute("aria-hidden", "true");
  }
  function _0x159ca8() {
    if (!_0x1da167()) {
      return;
    }
    if (_0x56095a) {
      _0x56095a.addEventListener("click", _0x2dbdb3);
    }
    if (_0x309b2c) {
      _0x309b2c.addEventListener("click", function () {
        _0xa95d2d();
      });
    }
    _0x4c9b7f.addEventListener("click", function (_0x14e917) {
      if (_0x14e917.target === _0x4c9b7f) {
        _0x2dbdb3();
      }
    });
    document.addEventListener("keydown", function (_0x2647b2) {
      if (_0x2647b2.key === "Escape" && _0x4a6f07) {
        _0x2dbdb3();
      }
    });
    window.addEventListener("cinema-account-changed", function (_0x5234f3) {
      try {
        var _0x1d6725 = _0x5234f3 && _0x5234f3.detail && _0x5234f3.detail.loggedIn;
        if (!_0x1d6725 && _0x4a6f07) {
          _0x2dbdb3();
        }
      } catch (_0x1d8c72) {}
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x159ca8);
  } else {
    _0x159ca8();
  }
  window.PolarisDeviceManager = {
    open: _0xa36f10,
    close: _0x2dbdb3,
    refresh: _0xa95d2d
  };
})();