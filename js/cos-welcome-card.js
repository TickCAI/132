/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/cos-welcome-card.js
 * DOM 锚点: #cosShelf, #cosWelcomeGreeting, #cosWelcomeConnected, #cosWelcomeTime, #cosAppAdd
 * 中文文案: 凌晨好, 早上好, 中午好, 下午好, 晚上好, 夜深了, 已连接, / 共, 个媒体源, 共
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function initCosWelcomeCard() {
  'use strict';

  function _0x5c2286(_0x70a00a) {
    return String(_0x70a00a).padStart(2, "0");
  }
  function _0x29cd99() {
    var _0x122bbe = new Date().getHours();
    if (_0x122bbe < 6) {
      return "凌晨好";
    }
    if (_0x122bbe < 12) {
      return "早上好";
    }
    if (_0x122bbe < 14) {
      return "中午好";
    }
    if (_0x122bbe < 18) {
      return "下午好";
    }
    if (_0x122bbe < 22) {
      return "晚上好";
    }
    return "夜深了";
  }
  function _0x315bd2() {
    try {
      if (typeof CinemaV10 !== "undefined" && CinemaV10.state && CinemaV10.state.isLoggedIn && CinemaV10.state.currentUser) {
        return CinemaV10.state.currentUser.username || "";
      }
    } catch (_0x4b70e9) {}
    return "";
  }
  function _0x136a7b() {
    var _0x5f200a = new Date();
    return _0x5c2286(_0x5f200a.getHours()) + ":" + _0x5c2286(_0x5f200a.getMinutes());
  }
  function _0x39e1b6() {
    var _0x3379d8 = document.getElementById("cosShelf");
    if (!_0x3379d8) {
      return {
        total: 0,
        connected: 0
      };
    }
    var _0xf2c5c7 = _0x3379d8.querySelectorAll(".cos-app-item");
    var _0x4e1085 = _0x3379d8.querySelector("#cosAppAdd");
    var _0xab5096 = Math.max(0, _0xf2c5c7.length - (_0x4e1085 ? 1 : 0));
    var _0x557c14 = _0x3379d8.querySelectorAll(".cos-status-dot.connected");
    return {
      total: _0xab5096,
      connected: _0x557c14.length
    };
  }
  function _0x3583e3() {
    var _0xe5b55e = document.getElementById("cosWelcomeGreeting");
    var _0x30a2e0 = document.getElementById("cosWelcomeConnected");
    var _0xc6f897 = document.getElementById("cosWelcomeTime");
    if (_0xe5b55e) {
      var _0x1dc830 = _0x315bd2();
      _0xe5b55e.textContent = _0x29cd99() + (_0x1dc830 ? "，" + _0x1dc830 : "");
    }
    var _0x1fb466 = _0x39e1b6();
    if (_0x30a2e0) {
      _0x30a2e0.textContent = _0x1fb466.connected > 0 ? "已连接 " + _0x1fb466.connected + " / 共 " + _0x1fb466.total + " 个媒体源" : "共 " + _0x1fb466.total + " 个媒体源";
    }
    if (_0xc6f897) {
      _0xc6f897.textContent = _0x136a7b();
    }
  }
  setTimeout(_0x3583e3, 800);
  setInterval(_0x3583e3, 30000);
})();