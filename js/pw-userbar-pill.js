/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/pw-userbar-pill.js
 * 全局导出: _pwCloseAnchoredMenus, pwUserbarCloseDropdown, _pwCloseTopPanels
 * DOM 锚点: #pwUserbarPill, #pwUserbarBell, #pwUserbarBellDot, #pwUserbarAvatar, #pwUserbarDropdown, #pwUserbarDdAvatar, #pwUserbarDdName, #pwUserbarDdTier, #pwUserbarDdEmailText, #pwUserbarDdWatch, #pwUserbarDdExpire, #pwUserbarDdHonor, #pwUserbarDdLevel, #pwUserbarDdProfile
 * 中文文案: 永久, 0 分钟, 未登录, 免费, 点击「个人中心」登录, 普通, 用户, >元老</span><span class=\, 会员账号, 免费账号, 账号, 见习观察员
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function initPwUserbarPill() {
  'use strict';

  var _0x7e9f63 = document.getElementById("pwUserbarPill");
  var _0x3430b8 = document.getElementById("pwUserbarBell");
  var _0xa4a3ca = document.getElementById("pwUserbarBellDot");
  var _0x11279a = document.getElementById("pwUserbarAvatar");
  var _0x2b48a8 = document.getElementById("pwUserbarDropdown");
  if (!_0x7e9f63 || !_0x3430b8 || !_0x11279a || !_0x2b48a8) {
    return;
  }
  var _0x2e5b2f = document.getElementById("pwUserbarDdAvatar");
  var _0x257172 = document.getElementById("pwUserbarDdName");
  var _0x185518 = document.getElementById("pwUserbarDdTier");
  var _0x2e3c32 = document.getElementById("pwUserbarDdEmailText");
  var _0x10132a = document.getElementById("pwUserbarDdWatch");
  var _0x502c9f = document.getElementById("pwUserbarDdExpire");
  var _0x34c1aa = document.getElementById("pwUserbarDdHonor");
  var _0x4beb8e = document.getElementById("pwUserbarDdLevel");
  var _0x5a3b90 = document.getElementById("pwUserbarDdProfile");
  var _0x18a097 = document.getElementById("pwUserbarDdLogout");
  function _0x2426ae() {
    try {
      if (typeof CinemaV10 !== "undefined" && CinemaV10.state && CinemaV10.state.isLoggedIn && CinemaV10.state.currentUser) {
        return {
          user: CinemaV10.state.currentUser,
          authoritative: true
        };
      }
    } catch (_0x451247) {}
    try {
      var _0x179441 = localStorage.getItem("cinemaV10Session");
      if (_0x179441) {
        var _0x3babaa = JSON.parse(_0x179441);
        var _0x907737 = _0x3babaa && _0x3babaa.data && _0x3babaa.data.user ? _0x3babaa.data.user : _0x3babaa && _0x3babaa.user || null;
        if (_0x907737) {
          return {
            user: _0x907737,
            authoritative: false
          };
        }
      }
    } catch (_0x207d9e) {}
    return {
      user: null,
      authoritative: false
    };
  }
  function _0x21c711(_0x19a9b6) {
    if (!_0x19a9b6 || !_0x19a9b6.is_pro) {
      return "--";
    }
    if (_0x19a9b6.pro_expire_at === -1 || _0x19a9b6.pro_expire_at >= 4102444800000) {
      return "永久";
    }
    if (!_0x19a9b6.pro_expire_at) {
      return "--";
    }
    try {
      var _0x221ad0 = new Date(_0x19a9b6.pro_expire_at);
      return _0x221ad0.toLocaleDateString("zh-CN");
    } catch (_0x457f0c) {
      return "--";
    }
  }
  function _0x47b13a(_0x41fb37) {
    if (!_0x41fb37 || typeof _0x41fb37 !== "string") {
      return "";
    }
    var _0x104704 = _0x41fb37.indexOf("@");
    if (_0x104704 < 1) {
      return _0x41fb37;
    }
    var _0x2d7b5a = _0x41fb37.substring(0, _0x104704);
    var _0x5013b3 = _0x2d7b5a.length <= 3 ? _0x2d7b5a.charAt(0) + "***" : _0x2d7b5a.substring(0, 3) + "****";
    return _0x5013b3 + _0x41fb37.substring(_0x104704);
  }
  function _0x7fec58(_0x57cd0f) {
    if (typeof CinemaV10 === "undefined" || !CinemaV10.formatWatchDuration) {
      return "0 分钟";
    }
    return CinemaV10.formatWatchDuration(_0x57cd0f ? CinemaV10.watchTotalSeconds(_0x57cd0f) : 0);
  }
  function _0x23205e() {
    var _0x522d7a = _0x2426ae();
    var _0x53d17e = _0x522d7a.user;
    if (!_0x53d17e) {
      if (_0x257172) {
        _0x257172.textContent = "未登录";
      }
      if (_0x185518) {
        _0x185518.textContent = "免费";
        _0x185518.classList.add("is-free");
        _0x185518.classList.remove("is-veteran");
      }
      if (_0x2e3c32) {
        _0x2e3c32.textContent = "点击「个人中心」登录";
      }
      if (_0x10132a) {
        _0x10132a.textContent = _0x7fec58(null);
      }
      if (_0x502c9f) {
        _0x502c9f.textContent = "--";
      }
      if (_0x34c1aa) {
        _0x34c1aa.textContent = "--";
      }
      if (_0x4beb8e) {
        _0x4beb8e.textContent = "普通";
      }
      _0x11279a.style.backgroundImage = "";
      _0x11279a.classList.remove("has-image");
      _0x11279a.classList.remove("is-veteran");
      if (_0x2e5b2f) {
        _0x2e5b2f.style.backgroundImage = "";
        _0x2e5b2f.classList.remove("is-veteran");
      }
      return;
    }
    if (_0x257172) {
      _0x257172.textContent = _0x53d17e.username || "用户";
    }
    var _0x131683 = _0x522d7a.authoritative && !!_0x53d17e.is_pro;
    var _0x27ebc8 = !!_0x131683 && !!_0x53d17e.is_veteran;
    if (_0x185518) {
      if (_0x27ebc8) {
        _0x185518.innerHTML = "<span class=\"molu-zh\">元老</span><span class=\"molu-en\">Pro</span>";
      } else {
        _0x185518.textContent = _0x522d7a.authoritative ? _0x131683 ? "PRO" : "免费" : "···";
      }
      _0x185518.classList.toggle("is-free", _0x522d7a.authoritative && !_0x131683);
      _0x185518.classList.toggle("is-veteran", _0x27ebc8);
    }
    if (_0x2e3c32) {
      _0x2e3c32.textContent = _0x53d17e.email ? _0x47b13a(_0x53d17e.email) : _0x522d7a.authoritative ? _0x131683 ? "会员账号" : "免费账号" : "账号";
    }
    if (_0x10132a) {
      _0x10132a.textContent = _0x7fec58(_0x53d17e);
    }
    if (_0x502c9f) {
      _0x502c9f.textContent = _0x522d7a.authoritative ? _0x21c711(_0x53d17e) : "--";
    }
    if (_0x34c1aa) {
      _0x34c1aa.textContent = _0x53d17e.honor_badge || "见习观察员";
    }
    if (_0x4beb8e) {
      _0x4beb8e.textContent = _0x522d7a.authoritative ? _0x27ebc8 ? "元老会员" : _0x131683 ? _0x53d17e.member_level || "PRO" : "普通" : "···";
    }
    var _0x1c4d09 = "";
    try {
      if (_0x53d17e.avatar_url) {
        _0x1c4d09 = _0x53d17e.avatar_url;
      } else if (typeof CinemaV10 !== "undefined" && CinemaV10.state && CinemaV10.state.currentAvatarUrl) {
        _0x1c4d09 = CinemaV10.state.currentAvatarUrl;
      }
    } catch (_0x719487) {}
    if (_0x1c4d09) {
      _0x11279a.style.backgroundImage = "url('" + _0x1c4d09.replace(/'/g, "\\'") + "')";
      _0x11279a.classList.add("has-image");
      if (_0x2e5b2f) {
        _0x2e5b2f.style.backgroundImage = "url('" + _0x1c4d09.replace(/'/g, "\\'") + "')";
      }
    } else {
      _0x11279a.style.backgroundImage = "";
      _0x11279a.classList.remove("has-image");
      if (_0x2e5b2f) {
        _0x2e5b2f.style.backgroundImage = "";
      }
    }
    _0x11279a.classList.toggle("is-veteran", _0x27ebc8);
    if (_0x2e5b2f) {
      _0x2e5b2f.classList.toggle("is-veteran", _0x27ebc8);
    }
  }
  function _0x3e41d6() {
    try {
      var _0xd40fab = document.getElementById("v10NotifDot");
      if (!_0xd40fab) {
        return;
      }
      var _0x332be6 = _0xd40fab.style.display !== "none";
      if (_0xa4a3ca) {
        _0xa4a3ca.classList.toggle("show", _0x332be6);
      }
    } catch (_0x28d7db) {}
  }
  function _0x200b2d() {
    try {
      if (typeof window._pwCloseAnchoredMenus === "function") {
        window._pwCloseAnchoredMenus("userbar");
      }
    } catch (_0xab6742) {}
    _0x23205e();
    _0x1c8a2d();
    _0x2b48a8.classList.add("is-open");
  }
  function _0x427d87() {
    _0x2b48a8.classList.remove("is-open");
  }
  try {
    window.pwUserbarCloseDropdown = _0x427d87;
  } catch (_0x42c4f3) {}
  function _0xf89826(_0x49389a) {
    if (_0x49389a) {
      _0x49389a.stopPropagation();
      _0x49389a.preventDefault();
    }
    if (_0x2b48a8.classList.contains("is-open")) {
      _0x427d87();
    } else {
      _0x200b2d();
    }
  }
  document.addEventListener("click", function (_0x5a70bf) {
    if (!_0x2b48a8.classList.contains("is-open")) {
      return;
    }
    if (_0x5a70bf.target.closest("#pwUserbarDropdown")) {
      return;
    }
    if (_0x5a70bf.target.closest("#pwUserbarAvatar")) {
      return;
    }
    _0x427d87();
  });
  document.addEventListener("keydown", function (_0x199527) {
    if (_0x199527.key === "Escape" && _0x2b48a8.classList.contains("is-open")) {
      _0x427d87();
    }
  });
  _0x3430b8.addEventListener("click", function (_0x272cd2) {
    _0x272cd2.stopPropagation();
    _0x272cd2.preventDefault();
    _0x427d87();
    try {
      if (typeof CinemaNotification !== "undefined" && typeof CinemaNotification.toggle === "function") {
        CinemaNotification.toggle();
      }
    } catch (_0x260c30) {
      console.warn("[海报墙药丸] 通知中心打开失败:", _0x260c30);
    }
  });
  _0x11279a.addEventListener("click", _0xf89826);
  if (_0x5a3b90) {
    _0x5a3b90.addEventListener("click", function (_0x3ffa72) {
      _0x3ffa72.stopPropagation();
      _0x427d87();
      try {
        if (typeof CinemaV10 !== "undefined" && typeof CinemaV10.toggleLogin === "function") {
          CinemaV10.toggleLogin();
        }
      } catch (_0x56ea7b) {
        console.warn("[海报墙药丸] 个人中心打开失败:", _0x56ea7b);
      }
    });
  }
  function _0x263b45(_0x1dea44) {
    ["pw-userbar-dd-head", "pw-userbar-dd-stats", "pw-userbar-dd-menu"].forEach(function (_0x255c18) {
      var _0x5bc68d = _0x2b48a8.querySelector("." + _0x255c18);
      if (_0x5bc68d) {
        _0x5bc68d.style.display = _0x1dea44 ? "" : "none";
      }
    });
  }
  function _0x1c8a2d() {
    try {
      var _0x1c5f78 = _0x2b48a8.querySelector("#pwUserbarProfileView");
      if (_0x1c5f78) {
        _0x1c5f78.remove();
      }
      _0x263b45(true);
    } catch (_0x5230ab) {}
  }
  function _0x427b29(_0x492217, _0x2409a1) {
    var _0x589eb5 = document.getElementById("pwUbAccConfirmOverlay");
    if (!_0x589eb5) {
      _0x589eb5 = document.createElement("div");
      _0x589eb5.id = "pwUbAccConfirmOverlay";
      _0x589eb5.className = "v10-redeem-popup-overlay";
      _0x589eb5.style.zIndex = "100002";
      _0x589eb5.innerHTML = "<div class=\"v10-redeem-popup-card\"><div class=\"v10-redeem-popup-title\" id=\"pwUbAccConfirmTitle\"></div><div class=\"v10-redeem-popup-desc\" id=\"pwUbAccConfirmDesc\"></div><div class=\"v10-redeem-popup-actions\"><button type=\"button\" class=\"v10-redeem-popup-btn ghost\" id=\"pwUbAccCancelBtn\">取消</button><button type=\"button\" class=\"v10-redeem-popup-btn primary\" id=\"pwUbAccOkBtn\">确认</button></div></div>";
      document.body.appendChild(_0x589eb5);
      _0x589eb5.addEventListener("click", function (_0x21592e) {
        _0x21592e.stopPropagation();
        if (_0x21592e.target === _0x589eb5) {
          _0x589eb5.classList.remove("active");
        }
      });
      var _0x39a407 = _0x589eb5.querySelector("#pwUbAccCancelBtn");
      if (_0x39a407) {
        _0x39a407.addEventListener("click", function (_0x56466d) {
          _0x56466d.stopPropagation();
          _0x589eb5.classList.remove("active");
        });
      }
      var _0x498aa7 = _0x589eb5.querySelector("#pwUbAccOkBtn");
      if (_0x498aa7) {
        _0x498aa7.addEventListener("click", function (_0x49de71) {
          _0x49de71.stopPropagation();
          var _0x17d78a = _0x589eb5.getAttribute("data-acc-name") || "";
          var _0x5522f5 = _0x589eb5.getAttribute("data-acc-mode") || "remove";
          _0x589eb5.classList.remove("active");
          function _0x3e6470() {
            try {
              if (_0x2b48a8.querySelector("#pwUserbarProfileView")) {
                _0x1c8a2d();
                _0x3a3f90();
              }
            } catch (_0x2d9166) {}
          }
          if (_0x5522f5 === "logout") {
            var _0x1bd8d1 = null;
            try {
              _0x1bd8d1 = typeof CinemaV10 !== "undefined" && typeof CinemaV10.logout === "function" ? CinemaV10.logout() : null;
            } catch (_0x42f3d3) {}
            Promise.resolve(_0x1bd8d1).catch(function () {}).then(function () {
              try {
                if (typeof CinemaV10 !== "undefined" && typeof CinemaV10._settleLoggedOutAccount === "function") {
                  CinemaV10._settleLoggedOutAccount(_0x17d78a);
                }
              } catch (_0x3a35c5) {}
              _0x3e6470();
            });
          } else {
            try {
              if (typeof CinemaV10 !== "undefined" && typeof CinemaV10._removeSavedAccount === "function") {
                CinemaV10._removeSavedAccount(_0x17d78a);
              }
            } catch (_0x8d7930) {}
            _0x3e6470();
          }
        });
      }
    }
    _0x589eb5.setAttribute("data-acc-name", _0x492217 || "");
    _0x589eb5.setAttribute("data-acc-mode", _0x2409a1 ? "logout" : "remove");
    var _0x3f6f92 = _0x589eb5.querySelector("#pwUbAccConfirmTitle");
    var _0x40b8bb = _0x589eb5.querySelector("#pwUbAccConfirmDesc");
    if (_0x2409a1) {
      if (_0x3f6f92) {
        _0x3f6f92.textContent = "退出登录";
      }
      if (_0x40b8bb) {
        _0x40b8bb.textContent = "确认退出登录 “" + (_0x492217 || "账号") + "” 吗？确认后将清除该账号在本客户端的登录状态。";
      }
    } else {
      if (_0x3f6f92) {
        _0x3f6f92.textContent = "移除个人资料";
      }
      if (_0x40b8bb) {
        _0x40b8bb.textContent = "确认移除 “" + (_0x492217 || "账号") + "” 吗？移除后该账号记录将从此列表删除，不影响账号本身。";
      }
    }
    _0x589eb5.classList.add("active");
  }
  function _0x3a3f90() {
    try {
      if (_0x2b48a8.querySelector("#pwUserbarProfileView")) {
        _0x1c8a2d();
        return;
      }
      if (typeof CinemaV10 === "undefined" || typeof CinemaV10._getSavedAccounts !== "function") {
        try {
          if (CinemaV10 && CinemaV10.toggleLogin) {
            CinemaV10.toggleLogin();
          }
        } catch (_0x1816cc) {}
        return;
      }
      var _0x587edc = CinemaV10._getSavedAccounts() || [];
      var _0x126742 = "";
      try {
        _0x126742 = CinemaV10.state && CinemaV10.state.currentUser && (CinemaV10.state.currentUser.username || CinemaV10.state.currentUser.name) || "";
      } catch (_0x191ea3) {}
      var _0x59c29b = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop";
      _0x263b45(false);
      var _0x387208 = document.createElement("div");
      _0x387208.id = "pwUserbarProfileView";
      var _0x21ccd5 = document.createElement("div");
      _0x21ccd5.style.cssText = "display:flex;align-items:center;gap:8px;padding:2px 2px 14px;color:rgba(0,0,0,.85);font-size:15px;font-weight:700;";
      var _0x1c777a = document.createElement("button");
      _0x1c777a.type = "button";
      _0x1c777a.setAttribute("aria-label", "返回");
      _0x1c777a.style.cssText = "flex:none;display:inline-flex;align-items:center;justify-content:center;background:none;border:none;padding:0;margin:0;cursor:pointer;color:rgba(0,0,0,.62);transition:opacity .2s ease;";
      _0x1c777a.innerHTML = "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"15 6 9 12 15 18\"></polyline></svg>";
      _0x1c777a.addEventListener("mouseenter", function () {
        _0x1c777a.style.opacity = "0.6";
      });
      _0x1c777a.addEventListener("mouseleave", function () {
        _0x1c777a.style.opacity = "1";
      });
      _0x1c777a.addEventListener("click", function (_0x46c0c1) {
        _0x46c0c1.stopPropagation();
        _0x1c8a2d();
      });
      _0x21ccd5.appendChild(_0x1c777a);
      _0x21ccd5.insertAdjacentHTML("beforeend", "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M5 21v-1a7 7 0 0 1 14 0v1\"/></svg><span>切换个人资料</span>");
      _0x387208.appendChild(_0x21ccd5);
      var _0x2db430 = document.createElement("div");
      _0x2db430.style.cssText = "display:grid;grid-template-columns:repeat(2,1fr);gap:16px 12px;justify-items:center;max-height:52vh;overflow-y:auto;padding:10px 2px 4px;margin-top:-8px;";
      _0x387208.appendChild(_0x2db430);
      function _0x4cf77a(_0x3f4b76, _0x331eab, _0x15d981, _0x2d23db, _0x3cc135, _0x4a8b0c) {
        var _0x28024a = document.createElement("div");
        _0x28024a.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;width:100%;";
        if (_0x4a8b0c) {
          _0x28024a.title = "已退出登录 · 点击重新登录";
        }
        var _0x5e2f5f = document.createElement("div");
        _0x5e2f5f.style.cssText = "position:relative;width:72px;height:72px;border-radius:50%;background-size:cover;background-position:center;background-color:rgba(0,0,0,.08);transition:transform .16s ease;";
        if (_0x3f4b76) {
          _0x5e2f5f.style.backgroundImage = "url('" + _0x3f4b76.replace(/'/g, "\\'") + "')";
        }
        if (_0x4a8b0c) {
          _0x5e2f5f.style.filter = "grayscale(1)";
          var _0x7f4b7b = document.createElement("span");
          _0x7f4b7b.style.cssText = "position:absolute;inset:0;border-radius:50%;background:rgba(255,255,255,.55);pointer-events:none;";
          _0x5e2f5f.appendChild(_0x7f4b7b);
        }
        var _0x4f3277 = null;
        if (_0x15d981) {
          _0x4f3277 = document.createElement("span");
          _0x4f3277.style.cssText = "position:absolute;top:0;right:0;width:22px;height:22px;border-radius:50%;background:#34c759;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.35);border:2px solid rgba(255,255,255,.9);transition:opacity .2s ease;";
          _0x4f3277.innerHTML = "<svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"20 6 9 17 4 12\"/></svg>";
          _0x5e2f5f.appendChild(_0x4f3277);
        }
        var _0x55024e = null;
        if (_0x3cc135) {
          _0x55024e = document.createElement("button");
          _0x55024e.type = "button";
          _0x55024e.setAttribute("aria-label", _0x15d981 ? "退出登录" : "移除");
          _0x55024e.style.cssText = "position:absolute;top:0;right:0;width:22px;height:22px;box-sizing:content-box;border-radius:50%;padding:0;margin:0;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.35);border:2px solid rgba(255,255,255,.9);color:#1c1c1e;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .2s ease, transform .2s ease, background .2s ease;";
          _0x55024e.innerHTML = "<svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#1c1c1e\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"></line><line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"></line></svg>";
          _0x55024e.addEventListener("mouseenter", function () {
            _0x55024e.style.background = "rgba(255,255,255,1)";
            _0x55024e.style.transform = "scale(1.1)";
          });
          _0x55024e.addEventListener("mouseleave", function () {
            _0x55024e.style.background = "rgba(255,255,255,.92)";
            _0x55024e.style.transform = "none";
          });
          _0x55024e.addEventListener("click", function (_0x9ba3c) {
            _0x9ba3c.stopPropagation();
            _0x9ba3c.preventDefault();
            _0x3cc135();
          });
          _0x5e2f5f.appendChild(_0x55024e);
        }
        var _0x16c7ba = document.createElement("div");
        _0x16c7ba.style.cssText = "max-width:100%;font-size:12.5px;color:rgba(0,0,0," + (_0x15d981 ? ".9" : _0x4a8b0c ? ".34" : ".62") + ");font-weight:" + (_0x15d981 ? "700" : "500") + ";white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:\"PolarisNavFZ\",\"PolarisCWSC\",\"PingFang SC\",\"Microsoft YaHei\",\"Source Han Sans SC\",\"Hiragino Sans GB\",system-ui,sans-serif;font-synthesis:none;";
        _0x16c7ba.textContent = _0x331eab;
        _0x28024a.appendChild(_0x5e2f5f);
        _0x28024a.appendChild(_0x16c7ba);
        _0x28024a.addEventListener("mouseenter", function () {
          _0x5e2f5f.style.transform = "scale(1.06)";
          if (_0x55024e) {
            _0x55024e.style.opacity = "1";
            _0x55024e.style.pointerEvents = "auto";
            if (_0x4f3277) {
              _0x4f3277.style.opacity = "0";
            }
          }
        });
        _0x28024a.addEventListener("mouseleave", function () {
          _0x5e2f5f.style.transform = "none";
          if (_0x55024e) {
            _0x55024e.style.opacity = "0";
            _0x55024e.style.pointerEvents = "none";
            _0x55024e.style.transform = "none";
            if (_0x4f3277) {
              _0x4f3277.style.opacity = "1";
            }
          }
        });
        _0x28024a.addEventListener("click", function (_0x5ef05d) {
          _0x5ef05d.stopPropagation();
          _0x2d23db();
        });
        return _0x28024a;
      }
      function _0x33fffb() {
        try {
          if (CinemaV10.toggleLogin) {
            CinemaV10.toggleLogin();
          }
        } catch (_0x1e9884) {}
        try {
          if (CinemaV10.state && CinemaV10.state.isLoggedIn && typeof CinemaV10.logout === "function") {
            CinemaV10.logout();
          }
        } catch (_0x15e777) {}
      }
      _0x587edc.forEach(function (_0xaae18f) {
        var _0x2204bb = _0x126742 && _0xaae18f.u === _0x126742;
        var _0x508de3 = !_0x2204bb && !!_0xaae18f.lo;
        _0x2db430.appendChild(_0x4cf77a(_0xaae18f.avatar || _0x59c29b, _0xaae18f.u, _0x2204bb, function () {
          if (_0x2204bb) {
            _0x1c8a2d();
            return;
          }
          _0x427d87();
          _0x33fffb();
          setTimeout(function () {
            try {
              CinemaV10.quickLogin(_0xaae18f.u);
            } catch (_0x1ce870) {
              console.warn("[内嵌] quickLogin 失败:", _0x1ce870);
            }
          }, 120);
        }, function () {
          _0x427b29(_0xaae18f.u, !!_0x2204bb);
        }, _0x508de3));
      });
      var _0xa60883 = _0x4cf77a("", "添加个人资料", false, function () {
        _0x427d87();
        _0x33fffb();
        setTimeout(function () {
          try {
            if (CinemaV10.focusNewUser) {
              CinemaV10.focusNewUser();
            }
          } catch (_0x4a3cfb) {}
        }, 120);
      });
      var _0x450544 = _0xa60883.firstChild;
      _0x450544.style.backgroundImage = "none";
      _0x450544.style.background = "rgba(255,255,255,0.24)";
      _0x450544.style.border = "1px solid rgba(255,255,255,0.22)";
      _0x450544.style.boxShadow = "0 3px 10px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.35)";
      _0x450544.style.isolation = "isolate";
      _0x450544.innerHTML = "<svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\" style=\"position:absolute;inset:0;margin:auto;\"><line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"/><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>" + _0x450544.innerHTML;
      _0x2db430.appendChild(_0xa60883);
      _0x2b48a8.appendChild(_0x387208);
    } catch (_0x4d34f9) {
      console.warn("[内嵌] 切换资料视图失败,降级个人中心:", _0x4d34f9);
      try {
        _0x1c8a2d();
      } catch (_0x22a76a) {}
      try {
        if (CinemaV10 && CinemaV10.toggleLogin) {
          CinemaV10.toggleLogin();
        }
      } catch (_0x4c99c3) {}
    }
  }
  if (_0x18a097) {
    _0x18a097.addEventListener("click", function (_0x57c98f) {
      _0x57c98f.stopPropagation();
      try {
        if (typeof window._pwCloseTopPanels === "function") {
          window._pwCloseTopPanels("userbar");
        }
      } catch (_0x2eb8bb) {}
      _0x3a3f90();
    });
  }
  var _0x5a7a5e = new MutationObserver(function (_0x5554d0) {
    for (var _0x10b45d = 0; _0x10b45d < _0x5554d0.length; _0x10b45d++) {
      var _0x36e6bf = _0x5554d0[_0x10b45d];
      if (_0x36e6bf.type === "attributes" && _0x36e6bf.attributeName === "class") {
        if (document.body.classList.contains("poster-wall-active")) {
          _0x23205e();
          _0x3e41d6();
        }
        break;
      }
    }
  });
  try {
    _0x5a7a5e.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"]
    });
  } catch (_0x5b7dd9) {}
  try {
    var _0x2dd698 = document.getElementById("v10NotifDot");
    if (_0x2dd698) {
      var _0x28e68a = new MutationObserver(_0x3e41d6);
      _0x28e68a.observe(_0x2dd698, {
        attributes: true,
        attributeFilter: ["style"]
      });
    }
  } catch (_0xfc7c14) {}
  window.addEventListener("cinema-account-changed", function () {
    try {
      _0x23205e();
    } catch (_0x4d15db) {}
    try {
      _0x3e41d6();
    } catch (_0x160716) {}
  });
  window.addEventListener("cinema-watch-time-updated", function () {
    try {
      if (_0x10132a) {
        _0x10132a.textContent = _0x7fec58(_0x2426ae().user);
      }
    } catch (_0x115c25) {}
  });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      _0x23205e();
      _0x3e41d6();
    });
  } else {
    _0x23205e();
    _0x3e41d6();
  }
})();