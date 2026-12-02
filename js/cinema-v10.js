/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/cinema-v10.js
 * 全局导出: CinemaV10, __polarisProToken, __polarisLastMpvProStatus, _pwCloseAnchoredMenus, pwIsRecordingDisabled, polarisReloadRechargePlans, polarisRerenderRechargePlans, pwIsInDeletedKeys, pwIsSameRecord, pwLoadContinueWatching, ProGuard, ProStatusUI, polarisHandleProGate, DataIntegrity
 * IPC 命令: system-display-summary, license-clear, pro-auth-api-call, pro-verify-status, security-get-fingerprint
 * DOM 锚点: #v10UserProfile, #v10-profile-name, #v10-profile-avatar, #v10-login-layer, #v10-login-stage, #v10-identity-cluster, #v10-auth-container, #v10-focus-avatar, #v10-input-flux-container, #v10-input-username, #v10-input-email, #v10-input-password, #v10-input-confirm, #v10-btn-main-action
 * 中文文案: [CinemaV10] ✓ 用户系统已就绪, [CinemaV10] 会话签名验证异常:, [CinemaV10] 会话恢复成功:, [CinemaV10] 会话校验依赖未就绪，, 秒后重试 (, [CinemaV10] 会话校验未完成，使用本地缓存数据恢复登录态:, [CinemaV10] 会话校验未恢复且无本地用户数据，保留localStorage:, [CinemaV10] 会话检查失败:, [CinemaV10] 会话检查异常，, [CinemaV10] _restoreCustomAvatar 失败:, 认证通道返回空响应, [CinemaV10] 认证通道失败:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  let _0x29bc92 = null;
  function _0x2ceafb() {
    try {
      if (!window.ipcRenderer || typeof window.ipcRenderer.invoke !== "function") {
        return;
      }
      window.ipcRenderer.invoke("system-display-summary").then(function (_0x5d8ed8) {
        const _0xa48fb8 = Number(_0x5d8ed8 && _0x5d8ed8.width);
        const _0x8a80fd = Number(_0x5d8ed8 && _0x5d8ed8.height);
        if (_0xa48fb8 > 0 && _0x8a80fd > 0) {
          _0x29bc92 = {
            width: Math.round(_0xa48fb8),
            height: Math.round(_0x8a80fd),
            scaleFactor: Number(_0x5d8ed8.scaleFactor) || 1
          };
        }
      }).catch(function () {});
    } catch (_0x1d5f1a) {}
  }
  function _0x27c3e7() {
    try {
      const _0x407083 = navigator.userAgent || "";
      let _0x50535b = "Unknown";
      if (/Windows/i.test(_0x407083)) {
        _0x50535b = "Windows";
      } else if (/Mac OS X|Macintosh/i.test(_0x407083)) {
        _0x50535b = "macOS";
      } else if (/Linux/i.test(_0x407083)) {
        _0x50535b = "Linux";
      }
      const _0x4b2a3c = _0x29bc92;
      if (!_0x4b2a3c) {
        return _0x50535b;
      }
      const _0x174d6a = Math.round((Number(_0x4b2a3c.scaleFactor) || 1) * 100);
      return _0x50535b + " · " + _0x4b2a3c.width + "×" + _0x4b2a3c.height + (_0x174d6a !== 100 ? " · " + _0x174d6a + "%" : "");
    } catch (_0x2eaaf9) {
      return "Unknown";
    }
  }
  window.CinemaV10 = {
    API_BASE: typeof API_BASE !== "undefined" ? API_BASE : "https://myvideoplayer.icu",
    state: {
      isLoggedIn: false,
      isRegistering: false,
      isForgotMode: false,
      isRechargeMode: false,
      currentUser: null,
      sessionToken: null,
      currentAvatarUrl: "",
      tempRegData: {
        name: "",
        pass: ""
      }
    },
    elements: {},
    init() {
      console.log("[CinemaV10] 初始化用户系统...");
      _0x2ceafb();
      this.cacheElements();
      this.bindEvents();
      this._mountVoucherCards();
      this._bindPlanRows();
      this._restoreCustomAvatar();
      this._primeWatchLedger();
      this.checkSession();
      console.log("[CinemaV10] ✓ 用户系统已就绪");
    },
    cacheElements() {
      this.elements = {
        userProfile: document.getElementById("v10UserProfile"),
        profileName: document.getElementById("v10-profile-name"),
        profileAvatar: document.getElementById("v10-profile-avatar"),
        loginLayer: document.getElementById("v10-login-layer"),
        loginStage: document.getElementById("v10-login-stage"),
        identityCluster: document.getElementById("v10-identity-cluster"),
        authContainer: document.getElementById("v10-auth-container"),
        focusAvatar: document.getElementById("v10-focus-avatar"),
        inputFlux: document.getElementById("v10-input-flux-container"),
        inputUsername: document.getElementById("v10-input-username"),
        inputEmail: document.getElementById("v10-input-email"),
        inputPassword: document.getElementById("v10-input-password"),
        inputConfirm: document.getElementById("v10-input-confirm"),
        btnMain: document.getElementById("v10-btn-main-action"),
        btnCancel: document.getElementById("v10-btn-cancel"),
        linkRegister: document.getElementById("v10-link-register"),
        hubContainer: document.getElementById("v10-hub-container"),
        hubName: document.getElementById("v10-hub-name"),
        profileGiantAvatar: document.getElementById("v10-profileGiantAvatar"),
        memberLevelVal: document.getElementById("v10-memberLevelVal"),
        watchHoursVal: document.getElementById("v10-watchHoursVal"),
        honorBadgeVal: document.getElementById("v10-honorBadgeVal"),
        expireDateVal: document.getElementById("v10-expireDateVal"),
        profileStatsView: document.getElementById("v10-profile-stats-view"),
        rechargeStoreView: document.getElementById("v10-recharge-store-view"),
        btnRechargeToggle: document.getElementById("v10-btn-recharge-toggle"),
        redeemInput: document.getElementById("v10-redeem-input"),
        avatarLoader: document.getElementById("v10-avatar-loader"),
        toast: document.getElementById("v10-toast")
      };
    },
    bindEvents() {
      if (this.elements.avatarLoader) {
        this.elements.avatarLoader.addEventListener("change", _0x3b53a4 => {
          const _0x55daaf = _0x3b53a4.target.files[0];
          if (_0x55daaf) {
            this.handleAvatarUpload(_0x55daaf);
          }
        });
      }
      if (this.elements.inputPassword) {
        this.elements.inputPassword.addEventListener("keypress", _0x17108a => {
          if (_0x17108a.key === "Enter" && !this.state.isRegistering) {
            this.handleAuthAction();
          }
        });
      }
      if (this.elements.inputConfirm) {
        this.elements.inputConfirm.addEventListener("keypress", _0x10394c => {
          if (_0x10394c.key === "Enter" && this.state.isRegistering) {
            this.handleAuthAction();
          }
        });
      }
      if (this.elements.redeemInput) {
        this.elements.redeemInput.addEventListener("keypress", _0x1548de => {
          if (_0x1548de.key === "Enter") {
            this.redeemCode();
          }
        });
      }
      const _0x392f5a = document.getElementById("v10-pass-toggle");
      const _0x3d5355 = document.getElementById("v10-input-password");
      const _0xffba1b = document.getElementById("v10-eye-icon");
      if (_0x392f5a && _0x3d5355 && _0xffba1b) {
        _0x392f5a.addEventListener("click", () => {
          const _0x59fb8f = _0x3d5355.type === "password";
          _0x3d5355.type = _0x59fb8f ? "text" : "password";
          const _0x20782a = _0x59fb8f ? "<path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24\"></path><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"></line>" : "<path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xffba1b, _0x20782a, "set", "G_CINEMA_V10")) {
            _0xffba1b.innerHTML = _0x20782a;
          }
        });
      }
      const _0x28e1ff = document.getElementById("v10-confirm-toggle");
      const _0x444a4e = document.getElementById("v10-input-confirm");
      const _0x38c5f5 = document.getElementById("v10-eye-icon-confirm");
      if (_0x28e1ff && _0x444a4e && _0x38c5f5) {
        _0x28e1ff.addEventListener("click", () => {
          const _0x48d473 = _0x444a4e.type === "password";
          _0x444a4e.type = _0x48d473 ? "text" : "password";
          const _0x7d22e4 = _0x48d473 ? "<path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24\"></path><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"></line>" : "<path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>";
          if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x38c5f5, _0x7d22e4, "set", "G_CINEMA_V10")) {
            _0x38c5f5.innerHTML = _0x7d22e4;
          }
        });
      }
      const _0x1c545b = document.getElementById("v10-caps-main");
      if (_0x3d5355 && _0x1c545b) {
        _0x3d5355.addEventListener("keydown", _0x3ee208 => {
          if (_0x3ee208.getModifierState && _0x3ee208.getModifierState("CapsLock")) {
            _0x1c545b.classList.add("visible");
          } else {
            _0x1c545b.classList.remove("visible");
          }
        });
        _0x3d5355.addEventListener("keyup", _0x1d2694 => {
          if (_0x1d2694.getModifierState && _0x1d2694.getModifierState("CapsLock")) {
            _0x1c545b.classList.add("visible");
          } else {
            _0x1c545b.classList.remove("visible");
          }
        });
        _0x3d5355.addEventListener("blur", () => {
          _0x1c545b.classList.remove("visible");
        });
      }
      const _0x312514 = document.getElementById("v10-caps-confirm");
      if (_0x444a4e && _0x312514) {
        _0x444a4e.addEventListener("keydown", _0x20ae2f => {
          if (_0x20ae2f.getModifierState && _0x20ae2f.getModifierState("CapsLock")) {
            _0x312514.classList.add("visible");
          } else {
            _0x312514.classList.remove("visible");
          }
        });
        _0x444a4e.addEventListener("keyup", _0x557f0 => {
          if (_0x557f0.getModifierState && _0x557f0.getModifierState("CapsLock")) {
            _0x312514.classList.add("visible");
          } else {
            _0x312514.classList.remove("visible");
          }
        });
        _0x444a4e.addEventListener("blur", () => {
          _0x312514.classList.remove("visible");
        });
      }
      function _0x4c2b50(_0x2a73f0, _0x53b225, _0x43acf3) {
        const _0x19b3a8 = document.getElementById(_0x2a73f0);
        const _0x5bb899 = document.getElementById(_0x53b225);
        const _0x21570d = document.getElementById(_0x43acf3);
        if (_0x19b3a8 && _0x5bb899 && _0x21570d) {
          _0x5bb899.addEventListener("click", () => {
            const _0x305e51 = _0x19b3a8.type === "password";
            _0x19b3a8.type = _0x305e51 ? "text" : "password";
            const _0x271847 = _0x305e51 ? "<path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24\"></path><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"></line>" : "<path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>";
            if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x21570d, _0x271847, "set", "G_CINEMA_V10")) {
              _0x21570d.innerHTML = _0x271847;
            }
          });
        }
      }
      function _0x2a9780(_0x2f2fa6, _0x335f04) {
        const _0x505370 = document.getElementById(_0x2f2fa6);
        const _0x4ecca9 = document.getElementById(_0x335f04);
        if (_0x505370 && _0x4ecca9) {
          const _0x5e00e8 = _0x1fc196 => {
            _0x4ecca9.classList.toggle("visible", !!_0x1fc196.getModifierState && !!_0x1fc196.getModifierState("CapsLock"));
          };
          _0x505370.addEventListener("keydown", _0x5e00e8);
          _0x505370.addEventListener("keyup", _0x5e00e8);
          _0x505370.addEventListener("blur", () => _0x4ecca9.classList.remove("visible"));
        }
      }
      _0x4c2b50("v10-changepwd-old", "v10-chg-old-toggle", "v10-eye-chg-old");
      _0x4c2b50("v10-changepwd-new", "v10-chg-new-toggle", "v10-eye-chg-new");
      _0x4c2b50("v10-changepwd-confirm", "v10-chg-confirm-toggle", "v10-eye-chg-confirm");
      _0x2a9780("v10-changepwd-old", "v10-caps-chg-old");
      _0x2a9780("v10-changepwd-new", "v10-caps-chg-new");
      _0x2a9780("v10-changepwd-confirm", "v10-caps-chg-confirm");
      _0x4c2b50("v10-input-forgot-newpass", "v10-forgot-new-toggle", "v10-eye-forgot-new");
      _0x4c2b50("v10-input-forgot-confirm", "v10-forgot-confirm-toggle", "v10-eye-forgot-confirm");
      _0x2a9780("v10-input-forgot-newpass", "v10-caps-forgot-new");
      _0x2a9780("v10-input-forgot-confirm", "v10-caps-forgot-confirm");
    },
    _isRetryableSessionResult(_0x440d3f) {
      if (!_0x440d3f || typeof _0x440d3f !== "object") {
        return false;
      }
      if (_0x440d3f.retryable === true || _0x440d3f.sessionRecoverable === true) {
        return true;
      }
      const _0x586e8f = String(_0x440d3f.msg || "").trim();
      const _0x4a1af0 = ["安全通道不可用，请稍后重试", "安全模块未加载", "设备标识尚未就绪，请稍后重试", "网络连接失败，请稍后重试"];
      return _0x4a1af0.some(_0x28934b => _0x586e8f.includes(_0x28934b));
    },
    _isInvalidSessionResult(_0x284a20) {
      if (!_0x284a20 || typeof _0x284a20 !== "object") {
        return false;
      }
      if (_0x284a20.success !== false) {
        return false;
      }
      const _0x36eebd = String(_0x284a20.reason || "").trim();
      const _0x42cee8 = ["no_token", "invalid_session", "session_revoked", "session_expired", "device_mismatch", "user_not_found"];
      return _0x42cee8.includes(_0x36eebd) || _0x284a20.invalidSession === true;
    },
    async checkSession(_0x2c6772 = 0) {
      const _0x1e22a4 = 5;
      const _0x5ec54b = 2000;
      const _0x25b474 = localStorage.getItem("cinemaV10Session");
      if (!_0x25b474) {
        return;
      }
      try {
        let _0x1a2c9e = JSON.parse(_0x25b474);
        let _0x387fc7 = null;
        if (_0x1a2c9e && _0x1a2c9e.signature) {
          if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integrityVerify) {
            try {
              const _0x3ae8d0 = await window.electronAPI.proGuard.integrityVerify(_0x1a2c9e);
              if (_0x3ae8d0 && _0x3ae8d0.valid && _0x3ae8d0.data) {
                _0x387fc7 = _0x3ae8d0.data;
              }
            } catch (_0x4ba01d) {
              console.warn("[CinemaV10] 会话签名验证异常:", _0x4ba01d.message);
            }
          }
          if (!_0x387fc7 && _0x1a2c9e.data && _0x1a2c9e.data.token) {
            _0x387fc7 = _0x1a2c9e.data;
          }
        } else if (_0x1a2c9e && _0x1a2c9e.token) {
          _0x387fc7 = _0x1a2c9e;
        } else if (_0x1a2c9e && _0x1a2c9e.data && _0x1a2c9e.data.data && _0x1a2c9e.data.data.token) {
          _0x387fc7 = _0x1a2c9e.data.data;
        }
        if (!_0x387fc7 || !_0x387fc7.token) {
          return;
        }
        const _0x4924e0 = _0x387fc7.token;
        const _0x3691c6 = _0x387fc7.user;
        const _0x5eadf4 = await this.apiCall("/api/user/session", "GET", null, _0x4924e0);
        if (_0x5eadf4.success && _0x5eadf4.valid) {
          this.state.isLoggedIn = true;
          this.state.sessionToken = _0x4924e0;
          this.state.currentUser = _0x5eadf4.user;
          this.state.currentAvatarUrl = _0x5eadf4.user.avatar_url || "";
          try {
            await this.saveSession(_0x4924e0, _0x5eadf4.user);
          } catch (_0x1b4117) {}
          try {
            this._ensureSavedAccount(_0x5eadf4.user.username, _0x5eadf4.user.avatar_url || "");
          } catch (_0x3b1e08) {}
          this.updateUIWithUserData(_0x5eadf4.user);
          console.log("[CinemaV10] 会话恢复成功:", _0x5eadf4.user.username);
          try {
            this._maybeRemindTrialExpiry(_0x5eadf4.user);
          } catch (_0x2ac2ac) {}
          this.syncWatchStatsToServer();
          this._pullWatchHistoryFromServer();
        } else {
          const _0x267b1c = this._isRetryableSessionResult(_0x5eadf4);
          const _0x5b9079 = this._isInvalidSessionResult(_0x5eadf4);
          if (_0x267b1c && _0x2c6772 < _0x1e22a4) {
            console.log("[CinemaV10] 会话校验依赖未就绪，" + _0x5ec54b / 1000 + "秒后重试 (" + (_0x2c6772 + 1) + "/" + _0x1e22a4 + ")", _0x5eadf4);
            setTimeout(() => this.checkSession(_0x2c6772 + 1), _0x5ec54b);
            return;
          }
          if (_0x5b9079) {
            this.clearSession();
            return;
          }
          if (_0x3691c6 && _0x4924e0) {
            console.warn("[CinemaV10] 会话校验未完成，使用本地缓存数据恢复登录态:", _0x5eadf4);
            this.state.isLoggedIn = true;
            this.state.sessionToken = _0x4924e0;
            this.state.currentUser = _0x3691c6;
            this.state.currentAvatarUrl = _0x3691c6.avatar_url || "";
            this.updateUIWithUserData(_0x3691c6);
            try {
              this._ensureSavedAccount(_0x3691c6.username, _0x3691c6.avatar_url || "");
            } catch (_0x57a913) {}
          } else {
            console.warn("[CinemaV10] 会话校验未恢复且无本地用户数据，保留localStorage:", _0x5eadf4);
          }
        }
      } catch (_0x5e6938) {
        console.warn("[CinemaV10] 会话检查失败:", _0x5e6938);
        if (_0x2c6772 < _0x1e22a4) {
          console.log("[CinemaV10] 会话检查异常，" + _0x5ec54b / 1000 + "秒后重试 (" + (_0x2c6772 + 1) + "/" + _0x1e22a4 + ")");
          setTimeout(() => this.checkSession(_0x2c6772 + 1), _0x5ec54b);
          return;
        }
      }
    },
    async saveSession(_0x2dea3f, _0x42289c) {
      this.state.sessionToken = _0x2dea3f;
      this.state.currentUser = _0x42289c;
      if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integritySign) {
        try {
          const _0x78a152 = await window.electronAPI.proGuard.integritySign({
            token: _0x2dea3f,
            user: _0x42289c
          });
          if (_0x78a152 && _0x78a152.data) {
            localStorage.setItem("cinemaV10Session", JSON.stringify(_0x78a152.data));
          } else {
            localStorage.setItem("cinemaV10Session", JSON.stringify({
              token: _0x2dea3f,
              user: _0x42289c
            }));
          }
        } catch (_0x671460) {
          localStorage.setItem("cinemaV10Session", JSON.stringify({
            token: _0x2dea3f,
            user: _0x42289c
          }));
        }
      } else {
        localStorage.setItem("cinemaV10Session", JSON.stringify({
          token: _0x2dea3f,
          user: _0x42289c
        }));
      }
    },
    clearSession() {
      this.state.isLoggedIn = false;
      this.state.sessionToken = null;
      this.state.currentUser = null;
      this.state.currentAvatarUrl = "";
      localStorage.removeItem("cinemaV10Session");
      try {
        window.__polarisProToken = null;
        localStorage.removeItem("cinema_protoken_v1");
      } catch (_0x55a22f) {}
      try {
        window.__polarisLastMpvProStatus = null;
      } catch (_0x5b229b) {}
      try {
        if (window.ipcRenderer && window.ipcRenderer.invoke) {
          window.ipcRenderer.invoke("license-clear").catch(function () {});
        }
      } catch (_0x2200dd) {}
      try {
        window.dispatchEvent(new CustomEvent("cinema-account-changed", {
          detail: {
            loggedIn: false
          }
        }));
      } catch (_0x114061) {}
      const _0x3dad0e = document.querySelector("#v10UserProfile .v10-glass-pill");
      if (_0x3dad0e) {
        _0x3dad0e.classList.remove("v10-pro-active");
        _0x3dad0e.classList.remove("v10-veteran-active");
      }
      const _0x2cfd93 = document.getElementById("v10ProText");
      if (_0x2cfd93) {
        _0x2cfd93.style.display = "none";
        _0x2cfd93.textContent = "PRO";
      }
    },
    _restoreCustomAvatar() {
      try {
        const _0x5d1dff = localStorage.getItem("cinema_custom_avatar");
        if (_0x5d1dff && !this.state.currentAvatarUrl) {
          this.updateGlobalAvatar(_0x5d1dff);
        }
      } catch (_0x3024f5) {
        console.warn("[CinemaV10] _restoreCustomAvatar 失败:", _0x3024f5);
      }
    },
    async apiCall(_0x37557b, _0xe1ae44 = "GET", _0x14ff75 = null, _0x5407e1 = null) {
      const _0x4ba394 = String(_0x37557b || "").trim();
      const _0x3d343c = (_0xe1ae44 || "GET").toUpperCase();
      const _0x59d929 = new Set(["/api/user/login", "/api/user/register", "/api/user/send-code", "/api/user/forgot-password", "/api/user/forgot-lookup"]);
      const _0x3bfdfc = _0x59d929.has(_0x4ba394);
      if (_0x3bfdfc) {
        if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.authApiCall) {
          try {
            const _0x3ce09a = await window.electronAPI.proGuard.authApiCall(_0x4ba394, _0x3d343c, _0x14ff75);
            if (_0x3ce09a) {
              try {
                if (_0x3ce09a.proToken) {
                  (function (_0x22a3d1) {
                    var _0x4541aa = _0x22a3d1.split(".")[0].replace(/-/g, "+").replace(/_/g, "/");
                    while (_0x4541aa.length % 4) {
                      _0x4541aa += "=";
                    }
                    if (/^[0-9a-f]{64}$/i.test(JSON.parse(atob(_0x4541aa)).deviceFingerprint || "")) {
                      window.__polarisProToken = _0x22a3d1;
                      localStorage.setItem("cinema_protoken_v1", _0x22a3d1);
                    }
                  })(String(_0x3ce09a.proToken));
                }
              } catch (_0x190f3b) {}
              return _0x3ce09a;
            }
            return {
              success: false,
              msg: "认证通道返回空响应"
            };
          } catch (_0xc68a4f) {
            console.warn("[CinemaV10] 认证通道失败:", _0xc68a4f.message || _0xc68a4f);
            return {
              success: false,
              msg: _0xc68a4f.message || "认证请求失败"
            };
          }
        }
        if (window.ipcRenderer && window.ipcRenderer.invoke) {
          try {
            const _0x21cf89 = await window.ipcRenderer.invoke("pro-auth-api-call", _0x4ba394, _0x3d343c, _0x14ff75);
            if (_0x21cf89) {
              try {
                if (_0x21cf89.proToken) {
                  (function (_0x448d43) {
                    var _0x5deaa = _0x448d43.split(".")[0].replace(/-/g, "+").replace(/_/g, "/");
                    while (_0x5deaa.length % 4) {
                      _0x5deaa += "=";
                    }
                    if (/^[0-9a-f]{64}$/i.test(JSON.parse(atob(_0x5deaa)).deviceFingerprint || "")) {
                      window.__polarisProToken = _0x448d43;
                      localStorage.setItem("cinema_protoken_v1", _0x448d43);
                    }
                  })(String(_0x21cf89.proToken));
                }
              } catch (_0xd1cf24) {}
              return _0x21cf89;
            }
            return {
              success: false,
              msg: "认证通道返回空响应"
            };
          } catch (_0x31e493) {
            console.warn("[CinemaV10] 认证IPC失败:", _0x31e493.message || _0x31e493);
            return {
              success: false,
              msg: _0x31e493.message || "认证请求失败"
            };
          }
        }
        return {
          success: false,
          msg: "认证通道不可用，请稍后重试"
        };
      }
      if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.secureApiCall) {
        try {
          const _0x800c2a = _0x5407e1 || this.state.sessionToken;
          const _0x16d4ef = await window.electronAPI.proGuard.secureApiCall(_0x4ba394, _0x3d343c, _0x14ff75, _0x800c2a);
          if (_0x16d4ef) {
            try {
              if (_0x16d4ef.proToken) {
                (function (_0x5ee3aa) {
                  var _0x3c2eb1 = _0x5ee3aa.split(".")[0].replace(/-/g, "+").replace(/_/g, "/");
                  while (_0x3c2eb1.length % 4) {
                    _0x3c2eb1 += "=";
                  }
                  if (/^[0-9a-f]{64}$/i.test(JSON.parse(atob(_0x3c2eb1)).deviceFingerprint || "")) {
                    window.__polarisProToken = _0x5ee3aa;
                    localStorage.setItem("cinema_protoken_v1", _0x5ee3aa);
                  }
                })(String(_0x16d4ef.proToken));
              }
            } catch (_0x5ae6df) {}
            return _0x16d4ef;
          }
        } catch (_0x5b6599) {
          console.warn("[CinemaV10] 安全通道失败:", _0x5b6599.message || _0x5b6599);
        }
      }
      const _0x4deff1 = ["/api/user/session", "/api/payment/", "/api/security/session/", "/api/license/", "/api/security/fingerprint/"];
      const _0x25a615 = _0x4deff1.some(_0x177b33 => _0x4ba394.startsWith(_0x177b33));
      if (_0x3d343c !== "GET" || _0x25a615) {
        console.error("[CinemaV10] 🚫 关键接口拒绝降级（需安全签名通道）:", _0x3d343c, _0x4ba394);
        return {
          success: false,
          msg: "安全通道不可用，请稍后重试"
        };
      }
      console.warn("[CinemaV10] GET 请求降级到直接请求:", _0x4ba394);
      const _0x4e330d = {
        "Content-Type": "application/json"
      };
      const _0xec8a3e = _0x5407e1 || this.state.sessionToken;
      if (_0xec8a3e) {
        _0x4e330d["X-User-Token"] = _0xec8a3e;
        _0x4e330d.Authorization = "Bearer " + _0xec8a3e;
      }
      const _0x3d1011 = String(localStorage.getItem("cinema_device_id_hw_v1") || "").trim();
      if (_0x3d1011) {
        _0x4e330d["X-Device-ID"] = _0x3d1011;
      }
      try {
        const _0x23cd6d = await fetch(this.API_BASE + _0x4ba394, {
          method: "GET",
          headers: _0x4e330d
        });
        return await _0x23cd6d.json();
      } catch (_0x15b400) {
        console.error("[CinemaV10] API调用失败:", _0x15b400);
        return {
          success: false,
          msg: "网络连接失败，请稍后重试"
        };
      }
    },
    toggleLogin() {
      try {
        if (typeof window._pwCloseAnchoredMenus === "function") {
          window._pwCloseAnchoredMenus("none");
        }
      } catch (_0x118e1b) {}
      try {
        var _0x176d68 = document.getElementById("v10RecordToggle");
        if (_0x176d68) {
          var _0x36c8c8 = typeof window.pwIsRecordingDisabled === "function" && window.pwIsRecordingDisabled();
          if (_0x36c8c8) {
            _0x176d68.classList.remove("active");
          } else {
            _0x176d68.classList.add("active");
          }
        }
      } catch (_0x593c88) {}
      if (this.state.isLoggedIn) {
        this.elements.loginStage.classList.add("focus-mode", "logged-in");
      } else {
        this.elements.loginStage.classList.remove("focus-mode", "logged-in");
        this.renderAvatarRow();
      }
      this.elements.loginLayer.classList.add("active");
    },
    closeLogin() {
      this.closeVoucher();
      this.elements.loginStage.classList.remove("logged-in");
      this.elements.loginLayer.classList.remove("active");
      this.elements.loginLayer.classList.remove("v10-glass-warming");
      this.state.isRechargeMode = false;
      this.state.isForgotMode = false;
      if (this.elements.profileStatsView) {
        this.elements.profileStatsView.classList.remove("hidden");
      }
      if (this.elements.rechargeStoreView) {
        this.elements.rechargeStoreView.classList.remove("active");
      }
      if (this.elements.btnRechargeToggle) {
        this.elements.btnRechargeToggle.innerText = "会员充值";
      }
      setTimeout(() => {
        this.backToSelection();
      }, 500);
    },
    renderAvatarRow() {
      var _0x56e810 = document.getElementById("v10-avatar-row");
      if (!_0x56e810) {
        return;
      }
      var _0x4ff8e2 = this._getSavedAccounts();
      var _0x4c77fa = "";
      var _0x1c7ec8 = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop";
      _0x4ff8e2.forEach(function (_0x264e11) {
        var _0x395c59 = _0x264e11.avatar || _0x1c7ec8;
        _0x4c77fa += "<div class=\"v10-orb-node\" onclick=\"CinemaV10.quickLogin('" + _0x264e11.u.replace(/'/g, "\\'").replace(/\\/g, "\\\\") + "')\" title=\"" + (_0x264e11.u || "").replace(/"/g, "&quot;") + "\">";
        _0x4c77fa += "<div class=\"v10-orb-avatar\" style=\"background-image:url('" + _0x395c59.replace(/'/g, "\\'") + "')\">";
        _0x4c77fa += "<div class=\"v10-orb-delete\" onclick=\"event.stopPropagation(); CinemaV10.confirmDeleteAccount('" + _0x264e11.u.replace(/'/g, "\\'").replace(/\\/g, "\\\\") + "')\" title=\"删除此记录\"><svg viewBox=\"0 0 24 24\" fill=\"none\"><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"/><line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"/></svg></div>";
        _0x4c77fa += "</div>";
        _0x4c77fa += "<div class=\"v10-orb-username\">" + (_0x264e11.u || "").replace(/</g, "&lt;") + "</div>";
        _0x4c77fa += "</div>";
      });
      _0x4c77fa += "<div class=\"v10-orb-node v10-orb-node-add\" onclick=\"CinemaV10.focusNewUser(event)\">";
      _0x4c77fa += "<div class=\"v10-orb-avatar\"><svg width=\"40\" height=\"40\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"rgba(255,255,255,0.95)\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"></line><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"></line></svg></div>";
      _0x4c77fa += "<div class=\"v10-orb-username\">新账户</div>";
      _0x4c77fa += "</div>";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x56e810, _0x4c77fa, "set", "G_CINEMA_V10")) {
        _0x56e810.innerHTML = _0x4c77fa;
      }
      _0x56e810.onwheel = function (_0x29c9e8) {
        if (Math.abs(_0x29c9e8.deltaY) > 0) {
          _0x29c9e8.preventDefault();
          _0x56e810.scrollLeft += _0x29c9e8.deltaY;
        }
      };
    },
    quickLogin(_0x5e14b4) {
      var _0x110706 = this._getSavedAccounts();
      var _0x16a58f = _0x110706.find(function (_0x2802a5) {
        return _0x2802a5.u === _0x5e14b4;
      });
      if (!_0x16a58f) {
        return;
      }
      var _0x84cadc = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop";
      var _0x4bc0cb = _0x16a58f.avatar || _0x84cadc;
      this.state.currentAvatarUrl = _0x4bc0cb;
      if (_0x16a58f.p) {
        var _0x4061c6 = this._decodeCredential(_0x16a58f.p);
        this.state.isRegistering = false;
        this.state.isForgotMode = false;
        if (this.elements.authContainer) {
          this.elements.authContainer.classList.remove("v10-register-mode");
        }
        if (this.elements.authContainer) {
          this.elements.authContainer.classList.remove("v10-forgot-mode");
        }
        this.elements.loginStage.classList.add("focus-mode");
        if (this.elements.focusAvatar) {
          this.elements.focusAvatar.style.backgroundImage = "url('" + _0x4bc0cb + "')";
        }
        if (this.elements.btnMain) {
          this.elements.btnMain.innerText = "进入视界";
        }
        if (this.elements.inputUsername) {
          this.elements.inputUsername.value = _0x16a58f.u;
        }
        if (this.elements.inputPassword) {
          this.elements.inputPassword.value = _0x4061c6;
        }
        var _0x2668fa = document.getElementById("v10AgreementCheck");
        if (_0x2668fa) {
          _0x2668fa.checked = true;
        }
        var _0x4ee9a6 = document.getElementById("v10RememberPass");
        if (_0x4ee9a6) {
          _0x4ee9a6.checked = true;
          var _0x14f71f = document.getElementById("v10-remember-track");
          if (_0x14f71f) {
            _0x14f71f.classList.add("active");
          }
        }
        this.handleAuthAction();
      } else {
        this.focusUser(_0x4bc0cb, null);
        if (this.elements.inputUsername) {
          this.elements.inputUsername.value = _0x16a58f.u;
        }
      }
    },
    focusNewUser(_0xabca3e) {
      if (_0xabca3e) {
        _0xabca3e.stopPropagation();
      }
      var _0x42586b = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop";
      this.focusUser(_0x42586b, null);
    },
    focusUser(_0x5289f8, _0x4851e0) {
      if (_0x4851e0) {
        _0x4851e0.stopPropagation();
      }
      this.state.currentAvatarUrl = _0x5289f8;
      this.state.isRegistering = false;
      this.state.isForgotMode = false;
      if (this.elements.authContainer) {
        this.elements.authContainer.classList.remove("v10-register-mode");
        this.elements.authContainer.classList.remove("v10-forgot-mode");
      }
      if (this.elements.btnMain) {
        this.elements.btnMain.innerText = "进入视界";
      }
      if (this.elements.btnCancel) {
        this.elements.btnCancel.innerText = "取消";
        this.elements.btnCancel.onclick = () => CinemaV10.closeLogin();
      }
      if (this.elements.inputUsername) {
        this.elements.inputUsername.value = "";
      }
      if (this.elements.inputPassword) {
        this.elements.inputPassword.value = "";
      }
      if (this.elements.inputEmail) {
        this.elements.inputEmail.value = "";
      }
      if (this.elements.inputConfirm) {
        this.elements.inputConfirm.value = "";
      }
      this.elements.loginStage.classList.add("focus-mode");
      if (this.elements.focusAvatar) {
        this.elements.focusAvatar.style.backgroundImage = "url('" + _0x5289f8 + "')";
      }
    },
    handleStageClick(_0x5811cf) {
      if (_0x5811cf.target === this.elements.loginStage) {
        if (!this.elements.loginStage.classList.contains("focus-mode") && !this.state.isLoggedIn) {
          this.closeLogin();
        } else {
          this.backToSelection(_0x5811cf);
        }
      }
    },
    backToSelection(_0x70868d) {
      if (_0x70868d) {
        _0x70868d.stopPropagation();
      }
      if (this.state.isLoggedIn && _0x70868d && _0x70868d.target === this.elements.loginStage) {
        return;
      }
      this.elements.loginStage.classList.remove("focus-mode");
      this.state.isRegistering = false;
      this.state.isForgotMode = false;
      if (this.elements.authContainer) {
        this.elements.authContainer.classList.remove("v10-register-mode");
        this.elements.authContainer.classList.remove("v10-forgot-mode");
      }
      if (this.elements.inputUsername) {
        this.elements.inputUsername.value = "";
      }
      if (this.elements.inputPassword) {
        this.elements.inputPassword.value = "";
      }
      if (this.elements.inputEmail) {
        this.elements.inputEmail.value = "";
      }
      if (this.elements.inputConfirm) {
        this.elements.inputConfirm.value = "";
      }
      this.renderAvatarRow();
    },
    switchToRegister() {
      this.state.isRegistering = true;
      this.state.isForgotMode = false;
      if (this.elements.authContainer) {
        this.elements.authContainer.classList.add("v10-register-mode");
        this.elements.authContainer.classList.remove("v10-forgot-mode");
      }
      if (this.elements.btnMain) {
        this.elements.btnMain.innerText = "确认注册";
      }
      if (this.elements.btnCancel) {
        this.elements.btnCancel.innerText = "返回登录";
        this.elements.btnCancel.onclick = () => {
          CinemaV10.state.isRegistering = false;
          CinemaV10.elements.authContainer.classList.remove("v10-register-mode");
          CinemaV10.elements.btnMain.innerText = "进入视界";
          CinemaV10.elements.btnCancel.innerText = "取消";
          CinemaV10.elements.btnCancel.onclick = () => CinemaV10.closeLogin();
          const _0xbb0b3a = document.getElementById("v10AgreementCheck");
          if (_0xbb0b3a) {
            _0xbb0b3a.checked = false;
          }
        };
      }
      if (this.elements.inputUsername) {
        this.elements.inputUsername.value = "";
      }
      if (this.elements.inputPassword) {
        this.elements.inputPassword.value = "";
      }
      if (this.elements.inputEmail) {
        this.elements.inputEmail.value = "";
      }
      if (this.elements.inputConfirm) {
        this.elements.inputConfirm.value = "";
      }
      const _0x21f5cb = document.getElementById("v10AgreementCheck");
      if (_0x21f5cb) {
        _0x21f5cb.checked = false;
      }
    },
    _forgotStep: 1,
    _forgotUsername: "",
    _forgotByEmail: false,
    switchToForgot() {
      this.state.isForgotMode = true;
      this.state.isRegistering = false;
      this._forgotStep = 1;
      this._forgotByEmail = false;
      this._forgotUsername = "";
      if (this.elements.authContainer) {
        this.elements.authContainer.classList.remove("v10-register-mode");
        this.elements.authContainer.classList.add("v10-forgot-mode");
      }
      if (this.elements.btnMain) {
        this.elements.btnMain.innerText = "下一步";
      }
      if (this.elements.btnCancel) {
        this.elements.btnCancel.innerText = "返回登录";
        this.elements.btnCancel.onclick = () => {
          CinemaV10.exitForgotMode();
        };
      }
      const _0x5a017a = document.getElementById("v10-forgot-step1");
      const _0x1494b3 = document.getElementById("v10-forgot-step2");
      if (_0x5a017a) {
        _0x5a017a.classList.add("active");
      }
      if (_0x1494b3) {
        _0x1494b3.classList.remove("active");
      }
      const _0x4345ae = ["v10-input-forgot-username", "v10-input-forgot-email", "v10-input-forgot-code", "v10-input-forgot-newpass", "v10-input-forgot-confirm"];
      _0x4345ae.forEach(_0xe7998b => {
        const _0x2812a9 = document.getElementById(_0xe7998b);
        if (_0x2812a9) {
          _0x2812a9.value = "";
        }
      });
      const _0x135362 = document.getElementById("v10-forgot-show-username");
      if (_0x135362) {
        _0x135362.style.display = "none";
      }
    },
    async forgotNextStep() {
      const _0x1d0941 = document.getElementById("v10-input-forgot-username");
      const _0x38c74a = (_0x1d0941?.value || "").trim();
      if (!_0x38c74a) {
        this.triggerShake();
        this.showToast("请输入用户名", "error");
        return;
      }
      const _0x382f12 = this.elements.btnMain;
      const _0x247b7d = _0x382f12.innerText;
      _0x382f12.innerText = "查询中...";
      _0x382f12.disabled = true;
      try {
        const _0x143076 = await this.apiCall("/api/user/forgot-lookup", "POST", {
          username: _0x38c74a
        });
        if (!_0x143076 || !_0x143076.success) {
          this.triggerShake();
          this.showToast(_0x143076?.msg || "查询失败", "error");
          return;
        }
        this._forgotStep = 2;
        this._forgotUsername = _0x143076.username;
        this._forgotByEmail = false;
        const _0x5eb38a = document.getElementById("v10-forgot-step1");
        const _0x1688bd = document.getElementById("v10-forgot-step2");
        if (_0x5eb38a) {
          _0x5eb38a.classList.remove("active");
        }
        if (_0x1688bd) {
          _0x1688bd.classList.add("active");
        }
        const _0x419f0f = document.getElementById("v10-forgot-show-username");
        const _0x10f523 = document.getElementById("v10-forgot-display-username");
        if (_0x419f0f) {
          _0x419f0f.style.display = "flex";
        }
        if (_0x10f523) {
          _0x10f523.textContent = _0x143076.username;
        }
        const _0x2afe89 = document.getElementById("v10-input-forgot-email");
        if (_0x2afe89) {
          _0x2afe89.value = _0x143076.masked_email;
          _0x2afe89.classList.add("v10-forgot-readonly");
          _0x2afe89.readOnly = true;
        }
        _0x382f12.innerText = "重置密码";
      } catch (_0x5c29ae) {
        this.triggerShake();
        this.showToast("网络错误，请稍后重试", "error");
      } finally {
        _0x382f12.disabled = false;
        if (this._forgotStep === 1) {
          _0x382f12.innerText = _0x247b7d;
        }
      }
    },
    forgotEnterByEmail() {
      this._forgotStep = 2;
      this._forgotByEmail = true;
      this._forgotUsername = "";
      const _0x5668f9 = document.getElementById("v10-forgot-step1");
      const _0x35d2d8 = document.getElementById("v10-forgot-step2");
      if (_0x5668f9) {
        _0x5668f9.classList.remove("active");
      }
      if (_0x35d2d8) {
        _0x35d2d8.classList.add("active");
      }
      const _0x4e1d9c = document.getElementById("v10-forgot-show-username");
      if (_0x4e1d9c) {
        _0x4e1d9c.style.display = "none";
      }
      const _0x4941de = document.getElementById("v10-input-forgot-email");
      if (_0x4941de) {
        _0x4941de.value = "";
        _0x4941de.classList.remove("v10-forgot-readonly");
        _0x4941de.readOnly = false;
        _0x4941de.placeholder = "请输入绑定的邮箱";
      }
      if (this.elements.btnMain) {
        this.elements.btnMain.innerText = "重置密码";
      }
    },
    exitForgotMode() {
      this.state.isForgotMode = false;
      this._forgotStep = 1;
      this._forgotByEmail = false;
      this._forgotUsername = "";
      if (this.elements.authContainer) {
        this.elements.authContainer.classList.remove("v10-forgot-mode");
      }
      if (this.elements.btnMain) {
        this.elements.btnMain.innerText = "进入视界";
      }
      if (this.elements.btnCancel) {
        this.elements.btnCancel.innerText = "取消";
        this.elements.btnCancel.onclick = () => CinemaV10.closeLogin();
      }
      const _0x5d9b5f = document.getElementById("v10-input-forgot-email");
      if (_0x5d9b5f) {
        _0x5d9b5f.classList.remove("v10-forgot-readonly");
        _0x5d9b5f.readOnly = false;
      }
    },
    showBindEmail(_0x105714) {
      const _0x320a73 = document.getElementById("v10-bindemail-overlay");
      if (_0x320a73) {
        _0x320a73.classList.add("active");
      }
      const _0x5936b9 = _0x320a73?.querySelector(".v10-bindemail-title");
      if (_0x5936b9) {
        _0x5936b9.textContent = _0x105714 ? "换绑邮箱" : "绑定邮箱";
      }
      const _0x3d58ed = _0x320a73?.querySelector(".v10-bindemail-desc");
      if (_0x3d58ed) {
        _0x3d58ed.textContent = _0x105714 ? "输入新邮箱并验证后完成换绑" : "绑定后可通过邮箱登录和找回密码";
      }
      const _0x3ddd9d = document.getElementById("v10-bindemail-input");
      const _0x1aef13 = document.getElementById("v10-bindemail-code");
      if (_0x3ddd9d) {
        _0x3ddd9d.value = "";
      }
      if (_0x1aef13) {
        _0x1aef13.value = "";
      }
      const _0x4f6d8a = document.getElementById("v10-bindemail-status");
      if (_0x4f6d8a) {
        _0x4f6d8a.textContent = "";
      }
    },
    closeBindEmail() {
      const _0x40bb88 = document.getElementById("v10-bindemail-overlay");
      if (_0x40bb88) {
        _0x40bb88.classList.remove("active");
      }
    },
    async doBindEmail() {
      const _0x2f3ccc = (document.getElementById("v10-bindemail-input")?.value || "").trim();
      const _0x1e3c1e = (document.getElementById("v10-bindemail-code")?.value || "").trim();
      if (!_0x2f3ccc) {
        this.showToast("请输入邮箱地址", "error");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(_0x2f3ccc)) {
        this.showToast("邮箱格式不正确", "error");
        return;
      }
      if (!_0x1e3c1e) {
        this.showToast("请输入邮箱验证码", "error");
        return;
      }
      try {
        const _0x339abe = await this.apiCall("/api/user/bind-email", "POST", {
          email: _0x2f3ccc,
          email_code: _0x1e3c1e
        });
        if (_0x339abe && _0x339abe.success) {
          this.showToast("邮箱绑定成功", "success");
          this.closeBindEmail();
          if (this.state.currentUser) {
            this.state.currentUser.email = _0x2f3ccc;
          }
          this._updateBindEmailBtn();
        } else {
          this.showToast(_0x339abe?.msg || "绑定失败", "error");
        }
      } catch (_0x5f473b) {
        this.showToast("网络错误，请稍后重试", "error");
      }
    },
    _updateBindEmailBtn() {
      const _0xbe6c70 = document.getElementById("v10-btn-bind-email");
      if (!_0xbe6c70) {
        return;
      }
      const _0x461f19 = this.state.currentUser?.email;
      if (_0x461f19) {
        const _0xc5c14b = _0x461f19.split("@");
        const _0x4e5ad6 = _0xc5c14b[0];
        const _0x26d83e = _0x4e5ad6.length <= 3 ? _0x4e5ad6[0] + "***" : _0x4e5ad6.substring(0, 3) + "****";
        _0xbe6c70.dataset.maskedEmail = _0x26d83e + "@" + _0xc5c14b[1];
        _0xbe6c70.dataset.fullEmail = _0x461f19;
        _0xbe6c70.dataset.emailRevealed = "false";
        const _0x4b87d1 = "<span class=\"v10-bind-email-text\">" + (_0x26d83e + "@" + _0xc5c14b[1]) + "</span><span class=\"v10-bind-email-eye\" onclick=\"event.stopPropagation(); CinemaV10._toggleEmailReveal();\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle></svg></span>";
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xbe6c70, _0x4b87d1, "set", "G_CINEMA_V10")) {
          _0xbe6c70.innerHTML = _0x4b87d1;
        }
        _0xbe6c70.disabled = false;
        _0xbe6c70.style.opacity = "1";
        _0xbe6c70.style.cursor = "pointer";
        _0xbe6c70.onclick = () => CinemaV10.showBindEmail(true);
      } else {
        if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0xbe6c70, "绑定邮箱", "set", "G_CINEMA_V10")) {
          _0xbe6c70.innerHTML = "绑定邮箱";
        }
        _0xbe6c70.dataset.maskedEmail = "";
        _0xbe6c70.dataset.fullEmail = "";
        _0xbe6c70.disabled = false;
        _0xbe6c70.style.opacity = "1";
        _0xbe6c70.style.cursor = "pointer";
        _0xbe6c70.onclick = () => CinemaV10.showBindEmail(false);
      }
    },
    _toggleEmailReveal() {
      const _0x367815 = document.getElementById("v10-btn-bind-email");
      if (!_0x367815) {
        return;
      }
      const _0x4c786e = _0x367815.querySelector(".v10-bind-email-text");
      if (!_0x4c786e) {
        return;
      }
      const _0x26e106 = _0x367815.querySelector(".v10-bind-email-eye");
      const _0x41d61a = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle></svg>";
      const _0x4c4444 = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24\"></path><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"></line></svg>";
      const _0x2d2c83 = _0x367815.dataset.emailRevealed === "true";
      if (_0x2d2c83) {
        _0x4c786e.textContent = _0x367815.dataset.maskedEmail;
        _0x367815.dataset.emailRevealed = "false";
        if (_0x26e106) {
          _0x26e106.innerHTML = _0x41d61a;
        }
      } else {
        _0x4c786e.textContent = _0x367815.dataset.fullEmail;
        _0x367815.dataset.emailRevealed = "true";
        if (_0x26e106) {
          _0x26e106.innerHTML = _0x4c4444;
        }
      }
    },
    _showRememberTip() {
      const _0x44dc90 = document.getElementById("v10RememberPass");
      const _0x1ce3f6 = document.getElementById("v10-remember-track");
      if (_0x44dc90 && _0x1ce3f6) {
        if (_0x44dc90.checked) {
          _0x1ce3f6.classList.add("active");
        } else {
          _0x1ce3f6.classList.remove("active");
        }
      }
      const _0x5b8979 = document.getElementById("v10-remember-tooltip");
      if (!_0x5b8979) {
        return;
      }
      _0x5b8979.textContent = _0x44dc90 && _0x44dc90.checked ? "已开启，下次登录将自动填入密码" : "已关闭";
      _0x5b8979.classList.add("show");
      clearTimeout(this._rememberTipTimer);
      this._rememberTipTimer = setTimeout(() => {
        _0x5b8979.classList.remove("show");
      }, 2000);
    },
    _codeCooldowns: {},
    async sendEmailCode(_0xca5519) {
      let _0x58de33;
      let _0x1bed10;
      if (_0xca5519 === "register") {
        _0x58de33 = document.getElementById("v10-input-email");
        _0x1bed10 = document.getElementById("v10-btn-send-reg-code");
      } else if (_0xca5519 === "forgot_password") {
        _0x58de33 = document.getElementById("v10-input-forgot-email");
        _0x1bed10 = document.getElementById("v10-btn-send-forgot-code");
      } else if (_0xca5519 === "bind_email") {
        _0x58de33 = document.getElementById("v10-bindemail-input");
        _0x1bed10 = document.getElementById("v10-btn-send-bind-code");
      }
      if (!_0x58de33 || !_0x1bed10) {
        return;
      }
      const _0xf9e039 = _0xca5519 === "forgot_password" && this._forgotUsername && !this._forgotByEmail;
      let _0x50d0f7 = "";
      if (!_0xf9e039) {
        _0x50d0f7 = _0x58de33.value.trim();
        if (!_0x50d0f7) {
          this.triggerShake();
          this.showToast("请先输入邮箱地址", "error");
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(_0x50d0f7)) {
          this.triggerShake();
          this.showToast("邮箱格式不正确", "error");
          return;
        }
      }
      if (_0x1bed10.disabled) {
        return;
      }
      _0x1bed10.disabled = true;
      const _0x472682 = _0x1bed10.innerText;
      _0x1bed10.innerText = "发送中...";
      try {
        const _0x1accfe = await this.apiCall("/api/user/send-code", "POST", _0xf9e039 ? {
          username: this._forgotUsername,
          scene: _0xca5519
        } : {
          email: _0x50d0f7,
          scene: _0xca5519
        });
        if (_0x1accfe.success) {
          this.showToast("验证码已发送", "success");
          if (_0xca5519 === "forgot_password" && this._forgotByEmail && _0x1accfe.username) {
            const _0x5439d0 = document.getElementById("v10-forgot-show-username");
            const _0x4c6d13 = document.getElementById("v10-forgot-display-username");
            if (_0x5439d0) {
              _0x5439d0.style.display = "flex";
            }
            if (_0x4c6d13) {
              _0x4c6d13.textContent = _0x1accfe.username;
            }
          }
          this._startCodeCooldown(_0x1bed10, _0x472682);
        } else {
          this.showToast(_0x1accfe.msg || "发送失败", "error");
          _0x1bed10.disabled = false;
          _0x1bed10.innerText = _0x472682;
        }
      } catch (_0xee2813) {
        this.showToast("网络错误，请稍后重试", "error");
        _0x1bed10.disabled = false;
        _0x1bed10.innerText = _0x472682;
      }
    },
    _startCodeCooldown(_0x4fa06d, _0x1a3133) {
      let _0x538e18 = 60;
      _0x4fa06d.disabled = true;
      _0x4fa06d.innerText = _0x538e18 + "s";
      const _0x6d027 = setInterval(() => {
        _0x538e18--;
        if (_0x538e18 <= 0) {
          clearInterval(_0x6d027);
          _0x4fa06d.disabled = false;
          _0x4fa06d.innerText = _0x1a3133;
        } else {
          _0x4fa06d.innerText = _0x538e18 + "s";
        }
      }, 1000);
    },
    async doForgotPassword() {
      const _0x4b9dda = !this._forgotByEmail;
      const _0x3cdd2a = _0x4b9dda ? "" : (document.getElementById("v10-input-forgot-email")?.value || "").trim();
      const _0x3122cd = (document.getElementById("v10-input-forgot-code")?.value || "").trim();
      const _0x472adf = document.getElementById("v10-input-forgot-newpass")?.value || "";
      const _0x5d8575 = document.getElementById("v10-input-forgot-confirm")?.value || "";
      if (!_0x4b9dda && !_0x3cdd2a) {
        this.triggerShake();
        this.showToast("请输入邮箱地址", "error");
        return;
      }
      if (!_0x3122cd) {
        this.triggerShake();
        this.showToast("请输入验证码", "error");
        return;
      }
      if (!_0x472adf || _0x472adf.length < 6) {
        this.triggerShake();
        this.showToast("新密码至少6位", "error");
        return;
      }
      if (_0x472adf !== _0x5d8575) {
        this.triggerShake();
        this.showToast("两次密码输入不一致", "error");
        return;
      }
      const _0x216f0b = this.elements.btnMain;
      const _0x48f8d7 = _0x216f0b.innerText;
      _0x216f0b.innerText = "重置中...";
      _0x216f0b.disabled = true;
      try {
        const _0x3bbfe3 = await this.apiCall("/api/user/forgot-password", "POST", _0x4b9dda ? {
          username: this._forgotUsername,
          code: _0x3122cd,
          new_password: _0x472adf
        } : {
          email: _0x3cdd2a,
          code: _0x3122cd,
          new_password: _0x472adf
        });
        if (_0x3bbfe3.success) {
          let _0x2346ca = _0x3bbfe3.msg || "密码重置成功";
          if (this._forgotByEmail && _0x3bbfe3.username) {
            _0x2346ca += "，您的用户名是：" + _0x3bbfe3.username;
          }
          this.showToast(_0x2346ca, "success");
          this.exitForgotMode();
        } else {
          this.triggerShake();
          this.showToast(_0x3bbfe3.msg || "重置失败", "error");
        }
      } catch (_0x4d8c87) {
        this.triggerShake();
        this.showToast("网络错误，请稍后重试", "error");
      } finally {
        _0x216f0b.innerText = _0x48f8d7;
        _0x216f0b.disabled = false;
      }
    },
    async editUsername() {
      const _0x2bd753 = this.state.currentUser?.username || "";
      const _0x42a0ba = document.getElementById("v10-hub-name");
      if (!_0x42a0ba || _0x42a0ba.dataset.editing === "true") {
        return;
      }
      _0x42a0ba.dataset.editing = "true";
      const _0x2b875c = _0x42a0ba.textContent;
      const _0x30307a = _0x42a0ba.style.cssText;
      const _0x115b59 = document.createElement("input");
      _0x115b59.type = "text";
      _0x115b59.value = _0x2bd753;
      _0x115b59.maxLength = 20;
      _0x115b59.style.cssText = "font-size:28px;font-weight:700;color:#fff;background:rgba(255,255,255,0.1);border:1.5px solid rgba(255,255,255,0.25);border-radius:12px;text-align:center;outline:none;padding:8px 16px;width:260px;letter-spacing:-0.5px;font-family:inherit;";
      _0x42a0ba.textContent = "";
      _0x42a0ba.style.fontSize = "0";
      _0x42a0ba.appendChild(_0x115b59);
      _0x115b59.focus();
      _0x115b59.select();
      const _0x48f834 = this;
      const _0x76c25c = async () => {
        const _0x1b8faa = _0x115b59.value.trim();
        _0x42a0ba.textContent = _0x2b875c;
        _0x42a0ba.style.cssText = _0x30307a;
        _0x42a0ba.dataset.editing = "false";
        if (!_0x1b8faa || _0x1b8faa === _0x2bd753) {
          return;
        }
        if (_0x1b8faa.length < 2 || _0x1b8faa.length > 20) {
          _0x48f834.showToast("用户名长度需2-20字符", "error");
          return;
        }
        if (!/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(_0x1b8faa)) {
          _0x48f834.showToast("用户名只能包含字母、数字、下划线和中文", "error");
          return;
        }
        try {
          const _0x3f18d0 = await _0x48f834.apiCall("/api/user/update_profile", "POST", {
            username: _0x1b8faa
          });
          if (_0x3f18d0 && _0x3f18d0.success) {
            _0x48f834.showToast("用户名修改成功", "success");
            if (_0x48f834.state.currentUser) {
              _0x48f834.state.currentUser.username = _0x1b8faa;
            }
            try {
              var _0x117531 = _0x48f834._getSavedAccounts();
              var _0x5e80bc = _0x117531.findIndex(function (_0x1502f3) {
                return _0x1502f3.u === _0x2bd753;
              });
              if (_0x5e80bc >= 0) {
                if (_0x117531.findIndex(function (_0x425adb) {
                  return _0x425adb.u === _0x1b8faa;
                }) >= 0) {
                  _0x117531.splice(_0x5e80bc, 1);
                } else {
                  _0x117531[_0x5e80bc].u = _0x1b8faa;
                }
                localStorage.setItem("cinemaV10SavedAccounts", JSON.stringify(_0x117531));
              } else {
                _0x48f834._ensureSavedAccount(_0x1b8faa, _0x48f834.state.currentUser && _0x48f834.state.currentUser.avatar_url || "");
              }
            } catch (_0xb1ea89) {}
            _0x48f834.updateUIWithUserData(_0x48f834.state.currentUser);
          } else {
            _0x48f834.showToast(_0x3f18d0?.msg || "修改失败", "error");
          }
        } catch (_0x38ba47) {
          _0x48f834.showToast("网络错误", "error");
        }
      };
      _0x115b59.addEventListener("keydown", _0x5b094f => {
        if (_0x5b094f.key === "Enter") {
          _0x76c25c();
        }
        if (_0x5b094f.key === "Escape") {
          _0x42a0ba.textContent = _0x2b875c;
          _0x42a0ba.style.cssText = _0x30307a;
          _0x42a0ba.dataset.editing = "false";
        }
      });
      _0x115b59.addEventListener("blur", _0x76c25c);
    },
    showChangePassword() {
      const _0x510d26 = document.getElementById("v10-changepwd-overlay");
      if (_0x510d26) {
        _0x510d26.classList.add("active");
        const _0x2dcf84 = document.getElementById("v10-changepwd-old");
        const _0x62140 = document.getElementById("v10-changepwd-new");
        const _0x458390 = document.getElementById("v10-changepwd-confirm");
        if (_0x2dcf84) {
          _0x2dcf84.value = "";
        }
        if (_0x62140) {
          _0x62140.value = "";
        }
        if (_0x458390) {
          _0x458390.value = "";
        }
      }
    },
    closeChangePassword() {
      const _0x5f248b = document.getElementById("v10-changepwd-overlay");
      if (_0x5f248b) {
        _0x5f248b.classList.remove("active");
      }
    },
    async doChangePassword() {
      const _0x4d6a18 = document.getElementById("v10-changepwd-old")?.value || "";
      const _0x53319f = document.getElementById("v10-changepwd-new")?.value || "";
      const _0x403db4 = document.getElementById("v10-changepwd-confirm")?.value || "";
      if (!_0x4d6a18) {
        this.showToast("请输入当前密码", "error");
        return;
      }
      if (!_0x53319f || _0x53319f.length < 6) {
        this.showToast("新密码至少6位", "error");
        return;
      }
      if (_0x53319f !== _0x403db4) {
        this.showToast("两次密码输入不一致", "error");
        return;
      }
      if (_0x4d6a18 === _0x53319f) {
        this.showToast("新密码不能与旧密码相同", "error");
        return;
      }
      const _0x255431 = document.getElementById("v10-changepwd-submit");
      if (_0x255431) {
        _0x255431.disabled = true;
        _0x255431.innerText = "修改中...";
      }
      try {
        const _0x19f55a = await this.apiCall("/api/user/change-password", "POST", {
          old_password: _0x4d6a18,
          new_password: _0x53319f
        });
        if (_0x19f55a.success) {
          this.showToast("密码修改成功", "success");
          this.closeChangePassword();
        } else {
          this.showToast(_0x19f55a.msg || "修改失败", "error");
        }
      } catch (_0x481c23) {
        this.showToast("网络错误，请稍后重试", "error");
      } finally {
        if (_0x255431) {
          _0x255431.disabled = false;
          _0x255431.innerText = "确认修改";
        }
      }
    },
    async handleAuthAction() {
      if (this.state.isForgotMode) {
        if (this._forgotStep === 1) {
          await this.forgotNextStep();
        } else {
          await this.doForgotPassword();
        }
      } else if (this.state.isRegistering) {
        await this.doRegister();
      } else {
        await this.doLogin();
      }
    },
    async doLogin() {
      if (window._deviceBlocked) {
        this.showToast("设备已被封禁，无法登录", "error");
        return;
      }
      const _0x29a576 = this.elements.inputUsername?.value?.trim();
      const _0x21094e = this.elements.inputPassword?.value;
      if (!_0x29a576) {
        this.triggerShake();
        this.showToast("请输入用户名", "error");
        return;
      }
      if (!_0x21094e) {
        this.triggerShake();
        this.showToast("请输入密码", "error");
        return;
      }
      const _0x8bac75 = document.getElementById("v10AgreementCheck");
      if (_0x8bac75 && !_0x8bac75.checked) {
        this.triggerShake();
        this.showToast("请先同意用户协议和隐私政策", "error");
        return;
      }
      const _0x158ef2 = this.elements.btnMain;
      const _0x18a8b5 = _0x158ef2.innerText;
      _0x158ef2.innerText = "正在登录...";
      _0x158ef2.disabled = true;
      try {
        let _0x38e4bf = "";
        try {
          if (window.Device && typeof window.Device.getId === "function") {
            _0x38e4bf = await window.Device.getId();
          }
        } catch (_0x10fa1c) {}
        if (!_0x38e4bf && typeof getDeviceId === "function") {
          try {
            _0x38e4bf = getDeviceId();
          } catch (_0x25ffd0) {}
        }
        if (!_0x38e4bf) {
          _0x38e4bf = String(localStorage.getItem("cinema_device_id_hw_v1") || "").trim();
        }
        if (typeof checkBlacklist === "function") {
          const _0x33ec3d = await checkBlacklist(_0x38e4bf);
          if (_0x33ec3d.blocked) {
            showBlockedScreen(_0x33ec3d.reason);
            return;
          }
        }
        const _0x249ad6 = await this.apiCall("/api/user/login", "POST", {
          username: _0x29a576,
          password: _0x21094e,
          device_id: _0x38e4bf,
          device_name: _0x27c3e7()
        });
        if (_0x249ad6.blocked) {
          console.warn("[CinemaV10] 登录被拒绝，设备/用户已被封禁:", _0x249ad6.msg);
          if (typeof showBlockedScreen === "function") {
            showBlockedScreen(_0x249ad6.msg || "您的账号或设备已被封禁");
          } else {
            this.showToast(_0x249ad6.msg || "您的账号或设备已被封禁", "error");
          }
          return;
        }
        if (_0x249ad6.success) {
          this.state.isLoggedIn = true;
          this.state.currentUser = _0x249ad6.user;
          this.state.currentAvatarUrl = _0x249ad6.user.avatar_url || this.state.currentAvatarUrl;
          await this.saveSession(_0x249ad6.session_token, _0x249ad6.user);
          if (!_0x249ad6.user.avatar_url && this.state.currentAvatarUrl && this.state.currentAvatarUrl.startsWith("data:")) {
            this.uploadAvatarToServer(this.state.currentAvatarUrl).catch(_0x2ff1d2 => console.warn("[CinemaV10] 登录后补传头像失败:", _0x2ff1d2));
          }
          try {
            var _0x4eb028 = document.getElementById("v10RememberPass");
            if (_0x4eb028 && _0x4eb028.checked) {
              this._saveCredential(_0x29a576, _0x21094e, _0x249ad6.user.avatar_url || "");
            } else {
              this._saveCredential(_0x29a576, "", _0x249ad6.user.avatar_url || "");
            }
          } catch (_0x2ffa27) {
            console.warn("[CinemaV10] 凭据保存失败:", _0x2ffa27);
          }
          this.updateUIWithUserData(_0x249ad6.user);
          this.elements.loginStage.classList.add("logged-in");
          this.showToast("登录成功", "success");
          console.log("[CinemaV10] 登录成功:", _0x249ad6.user.username);
          this.syncWatchStatsToServer();
          this._pullWatchHistoryFromServer();
        } else {
          this.triggerShake();
          this.showToast(_0x249ad6.msg || "登录失败", "error");
        }
      } catch (_0x144de7) {
        this.triggerShake();
        this.showToast("网络错误，请稍后重试", "error");
      } finally {
        _0x158ef2.innerText = _0x18a8b5;
        _0x158ef2.disabled = false;
      }
    },
    async doRegister() {
      if (window._deviceBlocked) {
        this.showToast("设备已被封禁，无法注册", "error");
        return;
      }
      const _0x432d66 = this.elements.inputUsername?.value?.trim();
      const _0x57a547 = this.elements.inputEmail?.value?.trim();
      const _0x591a2c = this.elements.inputPassword?.value;
      const _0x59ab93 = this.elements.inputConfirm?.value;
      const _0xe2c0b4 = (document.getElementById("v10-input-reg-code")?.value || "").trim();
      if (!_0x432d66 || _0x432d66.length < 2) {
        this.triggerShake();
        this.showToast("用户名至少2个字符", "error");
        return;
      }
      if (!_0x591a2c || _0x591a2c.length < 6) {
        this.triggerShake();
        this.showToast("密码至少6位", "error");
        return;
      }
      if (_0x591a2c !== _0x59ab93) {
        this.triggerShake();
        this.showToast("两次密码输入不一致", "error");
        return;
      }
      if (!_0x57a547) {
        this.triggerShake();
        this.showToast("请输入邮箱地址", "error");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(_0x57a547)) {
        this.triggerShake();
        this.showToast("邮箱格式不正确", "error");
        return;
      }
      if (!_0xe2c0b4) {
        this.triggerShake();
        this.showToast("请输入邮箱验证码", "error");
        return;
      }
      const _0x3bf9b6 = document.getElementById("v10AgreementCheck");
      if (_0x3bf9b6 && !_0x3bf9b6.checked) {
        this.triggerShake();
        this.showToast("请先同意用户协议和隐私政策", "error");
        return;
      }
      const _0x44ed4c = this.elements.btnMain;
      const _0x1b0855 = _0x44ed4c.innerText;
      _0x44ed4c.innerText = "正在注册...";
      _0x44ed4c.disabled = true;
      try {
        let _0x414a89 = "";
        try {
          if (window.Device && typeof window.Device.getId === "function") {
            _0x414a89 = await window.Device.getId();
          }
        } catch (_0x31e391) {}
        if (!_0x414a89 && typeof getDeviceId === "function") {
          try {
            _0x414a89 = getDeviceId();
          } catch (_0x223455) {}
        }
        if (!_0x414a89) {
          _0x414a89 = String(localStorage.getItem("cinema_device_id_hw_v1") || "").trim();
        }
        if (typeof checkBlacklist === "function") {
          const _0x3534ae = await checkBlacklist(_0x414a89);
          if (_0x3534ae.blocked) {
            showBlockedScreen(_0x3534ae.reason);
            return;
          }
        }
        const _0x30575b = await this.apiCall("/api/user/register", "POST", {
          username: _0x432d66,
          email: _0x57a547,
          email_code: _0xe2c0b4,
          password: _0x591a2c,
          device_id: _0x414a89,
          device_name: _0x27c3e7()
        });
        if (_0x30575b.blocked) {
          console.warn("[CinemaV10] 注册被拒绝，设备已被封禁:", _0x30575b.msg);
          if (typeof showBlockedScreen === "function") {
            showBlockedScreen(_0x30575b.msg || "您的设备已被封禁");
          } else {
            this.showToast(_0x30575b.msg || "您的设备已被封禁", "error");
          }
          return;
        }
        if (_0x30575b.success) {
          this.state.isLoggedIn = true;
          this.state.currentUser = _0x30575b.user;
          if (this.state.currentAvatarUrl && this.state.currentAvatarUrl.startsWith("data:")) {
            await this.uploadAvatarToServer(this.state.currentAvatarUrl);
          }
          await this.saveSession(_0x30575b.session_token, _0x30575b.user);
          this.updateUIWithUserData(_0x30575b.user);
          try {
            this._ensureSavedAccount(_0x432d66, _0x30575b.user.avatar_url || "");
          } catch (_0xbf97f9) {}
          this.state.isRegistering = false;
          this.elements.authContainer.classList.remove("v10-register-mode");
          this.elements.loginStage.classList.add("logged-in");
          this.showToast("注册成功，欢迎加入！", "success");
          console.log("[CinemaV10] 注册成功:", _0x30575b.user.username);
        } else {
          this.triggerShake();
          this.showToast(_0x30575b.msg || "注册失败", "error");
        }
      } catch (_0x19ba4f) {
        this.triggerShake();
        this.showToast("网络错误，请稍后重试", "error");
      } finally {
        _0x44ed4c.innerText = _0x1b0855;
        _0x44ed4c.disabled = false;
      }
    },
    async logout() {
      try {
        if (this.state.sessionToken) {
          await this.apiCall("/api/user/logout", "POST");
        }
      } catch (_0x1604d0) {}
      this.clearSession();
      this.elements.loginStage.classList.remove("logged-in");
      this.elements.profileName.innerText = "未登录";
      this.elements.profileAvatar.style.backgroundImage = "";
      const _0x1911eb = document.querySelector("#v10UserProfile .v10-glass-pill");
      if (_0x1911eb) {
        _0x1911eb.classList.remove("v10-pro-active");
        _0x1911eb.classList.remove("v10-veteran-active");
      }
      const _0x1fb572 = document.getElementById("v10ProText");
      if (_0x1fb572) {
        _0x1fb572.style.display = "none";
        _0x1fb572.textContent = "PRO";
      }
      this.state.isRechargeMode = false;
      if (this.elements.profileStatsView) {
        this.elements.profileStatsView.classList.remove("hidden");
      }
      if (this.elements.rechargeStoreView) {
        this.elements.rechargeStoreView.classList.remove("active");
      }
      if (this.elements.btnRechargeToggle) {
        this.elements.btnRechargeToggle.innerText = "会员充值";
      }
      this.backToSelection();
      this.showToast("已切换用户", "success");
    },
    triggerUpload(_0x4afba5) {
      if (_0x4afba5) {
        _0x4afba5.stopPropagation();
      }
      if (this.elements.avatarLoader) {
        this.elements.avatarLoader.click();
      }
    },
    async handleAvatarUpload(_0x476c3) {
      if (!_0x476c3.type.startsWith("image/")) {
        this.showToast("请选择图片文件", "error");
        return;
      }
      if (_0x476c3.size > 5242880) {
        this.showToast("图片大小不能超过5MB", "error");
        return;
      }
      const _0x44479c = new FileReader();
      _0x44479c.onload = async _0xed44b7 => {
        const _0x413af9 = _0xed44b7.target.result;
        this.updateGlobalAvatar(_0x413af9);
        try {
          localStorage.setItem("cinema_custom_avatar", _0x413af9);
        } catch (_0x2ea924) {
          console.warn("[CinemaV10] 头像本地持久化失败(可能超出配额):", _0x2ea924);
        }
        if (this.state.isLoggedIn && this.state.sessionToken) {
          await this.uploadAvatarToServer(_0x413af9);
        }
      };
      _0x44479c.readAsDataURL(_0x476c3);
    },
    async uploadAvatarToServer(_0x51e885) {
      try {
        const _0x426c66 = await this.apiCall("/api/user/avatar", "POST", {
          avatar_url: _0x51e885
        });
        if (_0x426c66.success) {
          if (this.state.currentUser) {
            this.state.currentUser.avatar_url = _0x51e885;
          }
          await this.saveSession(this.state.sessionToken, this.state.currentUser);
          try {
            localStorage.removeItem("cinema_custom_avatar");
          } catch (_0x57c0c0) {}
          this.showToast("头像更新成功", "success");
        }
      } catch (_0x169854) {
        console.warn("[CinemaV10] 头像上传失败:", _0x169854);
      }
    },
    updateGlobalAvatar(_0x225985) {
      this.state.currentAvatarUrl = _0x225985;
      if (this.elements.profileAvatar) {
        this.elements.profileAvatar.style.backgroundImage = "url('" + _0x225985 + "')";
      }
      if (this.elements.profileGiantAvatar) {
        this.elements.profileGiantAvatar.style.backgroundImage = "url('" + _0x225985 + "')";
      }
      if (this.elements.focusAvatar) {
        this.elements.focusAvatar.style.backgroundImage = "url('" + _0x225985 + "')";
      }
    },
    toggleRecharge() {
      this.state.isRechargeMode = !this.state.isRechargeMode;
      if (this.state.isRechargeMode) {
        this.elements.profileStatsView?.classList.add("hidden");
        this.elements.rechargeStoreView?.classList.add("active");
        if (this.elements.btnRechargeToggle) {
          this.elements.btnRechargeToggle.innerText = "返回详情";
        }
        this._applyRechargeGate();
        var _0x453d60 = this;
        setTimeout(function () {
          if (_0x453d60._isPermanentMember()) {
            return;
          }
          _0x453d60._renderPlanCarousel();
          _0x453d60._refreshRechargeDynamics();
        }, 60);
      } else {
        this.elements.profileStatsView?.classList.remove("hidden");
        this.elements.rechargeStoreView?.classList.remove("active");
        if (this.elements.btnRechargeToggle) {
          this.elements.btnRechargeToggle.innerText = "会员充值";
        }
      }
    },
    _isPermanentMember() {
      var _0x159981 = this.state.currentUser;
      return !!_0x159981 && !!_0x159981.is_pro && (_0x159981.pro_expire_at === -1 || !!(_0x159981.pro_expire_at >= 4102444800000));
    },
    _isVeteranMember() {
      var _0x4db63e = this.state.currentUser;
      return !!_0x4db63e && !!_0x4db63e.is_pro && !!_0x4db63e.is_veteran;
    },
    _applyRechargeGate() {
      var _0xa15185 = this._isPermanentMember();
      var _0x4b3081 = document.querySelector("#v10-recharge-store-view .v10-recharge-head");
      var _0x50724a = document.getElementById("v10-recharge-buy");
      var _0x2d1082 = document.getElementById("v10-member-panel");
      if (_0x4b3081) {
        _0x4b3081.style.display = _0xa15185 ? "none" : "";
      }
      if (_0x50724a) {
        _0x50724a.style.display = _0xa15185 ? "none" : "";
      }
      if (_0x2d1082) {
        _0x2d1082.style.display = _0xa15185 ? "flex" : "none";
      }
      if (this.elements.rechargeStoreView) {
        this.elements.rechargeStoreView.classList.toggle("is-member-panel", _0xa15185);
      }
      if (_0xa15185) {
        this._renderMemberPanel();
      }
    },
    _renderMemberPanel() {
      var _0x39d63d = this._isVeteranMember();
      var _0x567366 = document.getElementById("v10-member-panel");
      if (_0x567366) {
        _0x567366.classList.toggle("is-veteran", _0x39d63d);
      }
      var _0x3da19c = document.getElementById("v10-member-title");
      if (_0x3da19c) {
        _0x3da19c.textContent = _0x39d63d ? "永久元老 Pro" : "永久 Pro";
      }
      var _0x504b65 = document.querySelector("#v10-member-card .v10-vc-card");
      if (_0x504b65) {
        _0x504b65.className = "v10-vc-card tier-" + (_0x39d63d ? "veteran" : "perm");
        var _0xb07a44 = _0x504b65.querySelector(".v10-vc-tier");
        var _0x50bc6b = _0x504b65.querySelector(".v10-vc-meta");
        if (_0xb07a44) {
          _0xb07a44.textContent = _0x39d63d ? "永久元老 Pro" : "永久 Pro";
        }
        if (_0x50bc6b) {
          _0x50bc6b.textContent = _0x39d63d ? "元老 · 终身有效" : "终身有效";
        }
      }
      var _0x7e658f = document.getElementById("v10-member-sub");
      if (_0x7e658f) {
        _0x7e658f.textContent = _0x39d63d ? "您已是 Polaris 永久元老 Pro 会员，尊享全部高级权益" : "您已是 Polaris 永久 Pro 会员，已解锁全部高级权益";
      }
    },
    setRechargeTab(_0x4e67b2) {
      if (this._isPermanentMember()) {
        return;
      }
      if (_0x4e67b2 === "code") {
        this.openRedeemPopup();
        return;
      }
      var _0x5c867e = document.getElementById("v10-tab-direct");
      var _0x59c752 = document.getElementById("v10-tab-code");
      if (_0x5c867e) {
        _0x5c867e.classList.add("active");
      }
      if (_0x59c752) {
        _0x59c752.classList.remove("active");
      }
    },
    openRedeemPopup() {
      var _0xa81a28 = document.getElementById("v10-redeem-popup-overlay");
      if (_0xa81a28) {
        _0xa81a28.classList.add("active");
      }
      var _0x5940bf = document.getElementById("v10-tab-direct");
      var _0xa3cc26 = document.getElementById("v10-tab-code");
      if (_0x5940bf) {
        _0x5940bf.classList.remove("active");
      }
      if (_0xa3cc26) {
        _0xa3cc26.classList.add("active");
      }
      var _0x3ae714 = document.getElementById("v10-redeem-input");
      if (_0x3ae714) {
        _0x3ae714.value = "";
        setTimeout(function () {
          try {
            _0x3ae714.focus();
          } catch (_0x2507eb) {}
        }, 90);
      }
    },
    closeRedeemPopup() {
      var _0x1ee9e3 = document.getElementById("v10-redeem-popup-overlay");
      if (_0x1ee9e3) {
        _0x1ee9e3.classList.remove("active");
      }
      var _0x2f0474 = document.getElementById("v10-tab-direct");
      var _0x43a509 = document.getElementById("v10-tab-code");
      if (_0x2f0474) {
        _0x2f0474.classList.add("active");
      }
      if (_0x43a509) {
        _0x43a509.classList.remove("active");
      }
    },
    _planActive: 3,
    _renderPlanCarousel() {
      var _0x186a6b = document.getElementById("v10-carousel-track");
      if (!_0x186a6b) {
        return;
      }
      var _0x3c1924 = _0x186a6b.querySelectorAll(".v10-plan-card");
      var _0x1caf4e = _0x3c1924.length;
      if (!_0x1caf4e) {
        return;
      }
      if (this._planActive < 0) {
        this._planActive = 0;
      }
      if (this._planActive > _0x1caf4e - 1) {
        this._planActive = _0x1caf4e - 1;
      }
      for (var _0x3670ff = 0; _0x3670ff < _0x1caf4e; _0x3670ff++) {
        var _0x4cecf7 = _0x3c1924[_0x3670ff];
        _0x4cecf7.style.transform = "";
        _0x4cecf7.style.opacity = "";
        _0x4cecf7.style.zIndex = "";
        _0x4cecf7.style.pointerEvents = "";
        if (_0x3670ff === this._planActive) {
          _0x4cecf7.classList.add("is-focus");
        } else {
          _0x4cecf7.classList.remove("is-focus");
        }
        _0x4cecf7.setAttribute("aria-selected", _0x3670ff === this._planActive ? "true" : "false");
      }
      this._updatePlanCta();
    },
    planNav(_0x51ab12) {
      var _0x51e54e = document.getElementById("v10-carousel-track");
      var _0x35775f = _0x51e54e ? _0x51e54e.querySelectorAll(".v10-plan-card").length : 4;
      this._planActive = (this._planActive + _0x51ab12 + _0x35775f) % _0x35775f;
      this._renderPlanCarousel();
    },
    planGo(_0x34f6fe) {
      this._planActive = _0x34f6fe;
      this._renderPlanCarousel();
    },
    planCardClick(_0x27cada, _0x347065) {
      this._planActive = _0x27cada;
      this._renderPlanCarousel();
      var _0x8ea8f7 = _0x347065 === "lifetime" && this._upgradeQuote ? "lifetime_upgrade" : _0x347065;
      this.selectPlan(_0x8ea8f7);
    },
    _planTypes: ["month", "quarter", "year", "lifetime"],
    _planDisplayNames: {
      month: "Pro 月度会员",
      quarter: "季度会员",
      year: "Pro 年度会员",
      lifetime: "永久会员",
      lifetime_upgrade: "升级为永久会员"
    },
    _updatePlanCta() {
      var _0x535ee6 = document.getElementById("v10-plan-cta");
      if (!_0x535ee6) {
        return;
      }
      var _0x305fc6 = _0x535ee6.querySelector(".v10-plan-cta-label");
      var _0x4afb37 = _0x535ee6.querySelector(".v10-plan-cta-price");
      var _0x5a2b66 = document.getElementById("v10-carousel-track");
      var _0x1dce25 = _0x5a2b66 ? _0x5a2b66.querySelector(".v10-plan-card[data-plan-idx=\"" + this._planActive + "\"]") : null;
      var _0x414356 = _0x1dce25 ? _0x1dce25.querySelector(".v10-plan-price") : null;
      var _0x66bcf4 = _0x1dce25 ? _0x1dce25.querySelector(".v10-plan-name") : null;
      var _0x422220 = "";
      if (_0x414356) {
        var _0x1c589a = _0x414356.firstChild;
        _0x422220 = String(_0x1c589a && _0x1c589a.nodeType === 3 ? _0x1c589a.nodeValue : _0x414356.textContent || "").trim();
      }
      if (!_0x1dce25 || _0x1dce25.style.display === "none" || !_0x422220) {
        var _0x12659d = document.getElementById("v10-plan-error");
        _0x535ee6.disabled = true;
        if (_0x305fc6) {
          _0x305fc6.textContent = _0x12659d && !_0x12659d.hidden ? "暂时无法开通" : "正在获取套餐价格";
        }
        if (_0x4afb37) {
          _0x4afb37.textContent = "";
        }
        return;
      }
      var _0x1978b8 = this._planTypes[this._planActive];
      var _0x113ef6 = _0x66bcf4 && _0x66bcf4.textContent.trim() || this._planDisplayNames[_0x1978b8] || "Pro";
      _0x535ee6.disabled = false;
      if (_0x305fc6) {
        _0x305fc6.textContent = (_0x1978b8 === "lifetime" && this._upgradeQuote ? "补差价升级 · " : "立即开通 · ") + _0x113ef6;
      }
      if (_0x4afb37) {
        _0x4afb37.textContent = _0x422220;
      }
    },
    planCtaClick() {
      var _0x1b7688 = this._planTypes[this._planActive];
      if (!_0x1b7688) {
        return;
      }
      this.planCardClick(this._planActive, _0x1b7688);
    },
    _bindPlanRows() {
      var _0x591c29 = document.getElementById("v10-carousel-track");
      if (!_0x591c29) {
        return;
      }
      var _0x53a697 = _0x591c29.querySelectorAll(".v10-plan-card");
      for (var _0x319161 = 0; _0x319161 < _0x53a697.length; _0x319161++) {
        (function (_0x40f9f1) {
          _0x40f9f1.addEventListener("pointermove", function (_0x5dbc50) {
            var _0x497335 = _0x40f9f1.getBoundingClientRect();
            if (!_0x497335.width || !_0x497335.height) {
              return;
            }
            var _0x1017ce = (_0x5dbc50.clientX - _0x497335.left) / _0x497335.width - 0.5;
            var _0x42c1c4 = (_0x5dbc50.clientY - _0x497335.top) / _0x497335.height - 0.5;
            _0x40f9f1.style.setProperty("--v10-tilt-y", (_0x1017ce * 4).toFixed(2) + "deg");
            _0x40f9f1.style.setProperty("--v10-tilt-x", (-_0x42c1c4 * 3).toFixed(2) + "deg");
          });
          _0x40f9f1.addEventListener("pointerleave", function () {
            _0x40f9f1.style.setProperty("--v10-tilt-y", "0deg");
            _0x40f9f1.style.setProperty("--v10-tilt-x", "0deg");
          });
          _0x40f9f1.addEventListener("keydown", function (_0x4e6382) {
            if (_0x4e6382.key === "Enter" || _0x4e6382.key === " ") {
              _0x4e6382.preventDefault();
              _0x40f9f1.click();
            }
          });
        })(_0x53a697[_0x319161]);
      }
    },
    async reloadPlans() {
      var _0x267de4 = document.getElementById("v10-plan-error");
      if (_0x267de4) {
        var _0x21cb67 = _0x267de4.querySelector("button");
        if (_0x21cb67) {
          _0x21cb67.disabled = true;
          _0x21cb67.textContent = "重试中";
        }
      }
      try {
        if (typeof window.polarisReloadRechargePlans === "function") {
          await window.polarisReloadRechargePlans();
        }
      } catch (_0x505511) {}
      if (_0x267de4) {
        var _0x23d53f = _0x267de4.querySelector("button");
        if (_0x23d53f) {
          _0x23d53f.disabled = false;
          _0x23d53f.textContent = "重试";
        }
      }
    },
    async _loadTrialEntry() {
      var _0x4c6ac6 = document.getElementById("v10-trial-card");
      if (!_0x4c6ac6) {
        return;
      }
      _0x4c6ac6.hidden = true;
      if (!this.state.isLoggedIn) {
        return;
      }
      if (this._isPermanentMember()) {
        return;
      }
      try {
        var _0xff8b83 = await this.apiCall("/api/trial/status", "POST", {});
        if (!_0xff8b83 || !_0xff8b83.success || !_0xff8b83.trial_enabled || !_0xff8b83.eligible) {
          return;
        }
        var _0x22cc02 = document.getElementById("v10-trial-title");
        var _0x13922c = document.getElementById("v10-trial-desc");
        if (_0x22cc02) {
          _0x22cc02.textContent = "免费试用 " + (_0xff8b83.trial_days || 7) + " 天";
        }
        if (_0x13922c) {
          _0x13922c.textContent = "完整体验全部 PRO 权益 · 到期自动结束，不会扣费";
        }
        _0x4c6ac6.hidden = false;
      } catch (_0xce3222) {
        console.warn("[CinemaV10] 试用状态查询失败:", _0xce3222 && _0xce3222.message);
      }
    },
    async claimTrial() {
      var _0x575701 = document.getElementById("v10-trial-btn");
      if (_0x575701) {
        _0x575701.disabled = true;
        _0x575701.textContent = "领取中";
      }
      try {
        var _0x3cff97 = await this.apiCall("/api/trial/request", "POST", {});
        if (_0x3cff97 && _0x3cff97.success) {
          try {
            await this.checkSession();
          } catch (_0x31c854) {}
          var _0x2aa09f = document.getElementById("v10-trial-card");
          if (_0x2aa09f) {
            _0x2aa09f.hidden = true;
          }
          this._applyRechargeGate();
          this._refreshRechargeDynamics();
          if (!this._showVoucherFor(this.state.currentUser, "trial")) {
            this.showToast(_0x3cff97.msg || "试用已开启", "success");
          }
        } else {
          this.showToast(_0x3cff97 && _0x3cff97.msg || "暂时无法领取试用", "error");
        }
      } catch (_0xaa8605) {
        this.showToast("领取失败，请稍后重试", "error");
      }
      if (_0x575701) {
        _0x575701.disabled = false;
        _0x575701.textContent = "立即领取";
      }
    },
    async _loadUpgradeQuote() {
      this._upgradeQuote = null;
      this._clearUpgradeMorph();
      if (!this.state.isLoggedIn) {
        return;
      }
      if (this._isPermanentMember()) {
        return;
      }
      try {
        var _0x406200 = await this.apiCall("/api/payment/upgrade-quote", "POST", {});
        if (!_0x406200 || !_0x406200.success || !_0x406200.eligible) {
          return;
        }
        var _0x27de15 = Number(_0x406200.payable);
        var _0x2ea619 = Number(_0x406200.lifetime);
        var _0xd086b1 = Number(_0x406200.credit);
        if (!isFinite(_0x27de15) || !isFinite(_0x2ea619) || !isFinite(_0xd086b1)) {
          return;
        }
        this._upgradeQuote = {
          payable: _0x27de15,
          lifetime: _0x2ea619,
          credit: _0xd086b1
        };
        this._applyUpgradeMorph();
      } catch (_0x44452b) {
        console.warn("[CinemaV10] 升级报价失败:", _0x44452b && _0x44452b.message);
      }
    },
    _applyUpgradeMorph() {
      var _0x13a63a = this._upgradeQuote;
      if (!_0x13a63a) {
        return;
      }
      var _0x2c4fe2 = document.getElementById("v10-carousel-track");
      var _0x3228c1 = _0x2c4fe2 ? _0x2c4fe2.querySelector(".v10-plan-card[data-plan-idx=\"3\"]") : null;
      if (!_0x3228c1) {
        return;
      }
      var _0x4de4d6 = _0x3228c1.querySelector(".v10-plan-price");
      var _0x24cdc1 = _0x3228c1.querySelector(".v10-plan-unit");
      var _0x4225d8 = _0x3228c1.querySelector(".v10-plan-duration");
      var _0x74e173 = "¥" + _0x13a63a.payable + "<span class=\"v10-plan-was\">¥" + _0x13a63a.lifetime + "</span>";
      if (_0x4de4d6 && (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4de4d6, _0x74e173, "set", "G_CINEMA_V10"))) {
        _0x4de4d6.innerHTML = _0x74e173;
      }
      if (_0x24cdc1) {
        _0x24cdc1.textContent = "已抵扣当前会员 ¥" + _0x13a63a.credit;
      }
      if (_0x4225d8) {
        _0x4225d8.textContent = "差价升级 · 一次付清";
      }
      _0x3228c1.style.display = "";
      this._updatePlanCta();
    },
    _clearUpgradeMorph() {
      try {
        if (typeof window.polarisRerenderRechargePlans === "function") {
          window.polarisRerenderRechargePlans();
        }
      } catch (_0x5f03b5) {}
      this._updatePlanCta();
    },
    async buyUpgrade() {
      if (!this._upgradeQuote) {
        this.showToast("暂无可用的升级方案", "info");
        return;
      }
      this.selectPlan("lifetime_upgrade");
    },
    _maybeRemindTrialExpiry(_0x56ce0b) {
      if (!_0x56ce0b || String(_0x56ce0b.member_level || "") !== "TRIAL") {
        return;
      }
      var _0x551414 = Number(_0x56ce0b.pro_expire_at);
      if (!isFinite(_0x551414) || _0x551414 <= 0) {
        return;
      }
      var _0x4040b3 = _0x551414 - Date.now();
      if (_0x4040b3 <= 0 || _0x4040b3 > 172800000) {
        return;
      }
      var _0xb1b151 = "cinema_trial_remind_v1";
      var _0x4ae1c2 = new Date();
      var _0x2a71cf = _0x4ae1c2.getFullYear() + "-" + (_0x4ae1c2.getMonth() + 1) + "-" + _0x4ae1c2.getDate();
      try {
        if (localStorage.getItem(_0xb1b151) === _0x2a71cf) {
          return;
        }
        localStorage.setItem(_0xb1b151, _0x2a71cf);
      } catch (_0x29f560) {}
      var _0x2981d1 = Math.max(1, Math.ceil(_0x4040b3 / 86400000));
      var _0x2b7494 = this;
      function _0x41bac4() {
        if (typeof _0x2b7494.toggleLogin === "function" && !_0x2b7494.state.isRechargeMode) {
          try {
            _0x2b7494.toggleLogin();
          } catch (_0x42fdcc) {}
        }
        setTimeout(function () {
          try {
            _0x2b7494.toggleRecharge();
          } catch (_0x2e124d) {}
        }, 120);
      }
      if (window.ProStatusUI && typeof window.ProStatusUI.showStatusBar === "function") {
        window.ProStatusUI.showStatusBar("warning", "⏳", "PRO 试用还剩 " + _0x2981d1 + " 天，到期后将回到免费版", "查看方案", _0x41bac4);
      } else {
        this.showToast("PRO 试用还剩 " + _0x2981d1 + " 天", "info");
      }
    },
    _refreshRechargeDynamics() {
      this._loadTrialEntry();
      this._loadUpgradeQuote();
    },
    async selectPlan(_0x4f6199) {
      if (this._isPermanentMember()) {
        this.showToast("您已是永久会员，无需再次购买", "info");
        return;
      }
      if (this._payMode === "code" && _0x4f6199 === "lifetime_upgrade") {
        this.showToast("升级请使用会员直冲方式", "info");
        return;
      }
      if (this._payMode === "code") {
        const _0x256feb = window.PLAYER_CONFIG ? window.PLAYER_CONFIG.payment_links : [];
        const _0x51affb = {
          month: 0,
          quarter: 1,
          year: 2,
          lifetime: 3
        }[_0x4f6199];
        if (_0x51affb === undefined) {
          this.showToast("无效的套餐类型", "error");
          return;
        }
        if (_0x256feb && _0x256feb.length > 0 && _0x256feb[_0x51affb] && _0x256feb[_0x51affb].url) {
          const _0x2dca44 = _0x256feb[_0x51affb].url;
          if (window.electronAPI && window.electronAPI.openExternal) {
            window.electronAPI.openExternal(_0x2dca44);
          } else if (window.require) {
            try {
              const {
                shell: _0x3f7591
              } = window.require("electron");
              _0x3f7591.openExternal(_0x2dca44);
            } catch (_0x57d457) {
              window.open(_0x2dca44, "_blank");
            }
          } else {
            window.open(_0x2dca44, "_blank");
          }
          this.showToast("正在跳转支付页面...", "success");
        } else {
          this.showToast("暂未配置该方案的支付链接，请联系管理员", "error");
        }
      } else {
        if (!this.state.isLoggedIn) {
          this.showToast("请先登录后再购买", "error");
          return;
        }
        this._selectedPlan = _0x4f6199;
        this.showPayDialog(_0x4f6199);
      }
    },
    async redeemCode() {
      if (this._lastRedeemTime && Date.now() - this._lastRedeemTime < 10000) {
        this.showToast("操作过于频繁，请10秒后再试", "error");
        return;
      }
      const _0x343d1f = this.elements.redeemInput?.value?.trim();
      if (!_0x343d1f || _0x343d1f.length < 6) {
        this.showToast("请输入有效的激活码", "error");
        return;
      }
      if (!this.state.isLoggedIn) {
        this.showToast("请先登录后再兑换", "error");
        return;
      }
      if (this._isPermanentMember()) {
        this.showToast("您已是永久会员，无需兑换", "info");
        return;
      }
      try {
        this._lastRedeemTime = Date.now();
        const _0x257048 = await this.apiCall("/api/user/redeem", "POST", {
          code: _0x343d1f
        });
        if (_0x257048.success) {
          if (this.state.currentUser) {
            this.state.currentUser.is_pro = _0x257048.is_pro;
            this.state.currentUser.pro_expire_at = _0x257048.pro_expire_at;
            this.state.currentUser.member_level = _0x257048.member_level;
            this.state.currentUser.is_veteran = _0x257048.is_veteran;
          }
          this.updateUIWithUserData(this.state.currentUser);
          this.elements.redeemInput.value = "";
          this.closeRedeemPopup();
          this._applyRechargeGate();
          this._refreshRechargeDynamics();
          if (!this._showVoucherFor(this.state.currentUser, null)) {
            this.showToast(_0x257048.msg || "兑换成功！", "success");
          }
        } else {
          this.showToast(_0x257048.msg || "兑换失败", "error");
        }
      } catch (_0x649295) {
        this.showToast("网络错误，请稍后重试", "error");
      }
    },
    _voucherTier: {
      month: "Pro · 月度",
      quarter: "Pro · 季度",
      year: "Pro · 年度",
      trial: "Pro · 试用"
    },
    _mountVoucherCards() {
      var _0x45a92d = document.getElementById("v10-voucher-card-tpl");
      if (!_0x45a92d || !_0x45a92d.content || !_0x45a92d.content.firstElementChild) {
        return;
      }
      var _0x475654 = [document.getElementById("v10-voucher-obj"), document.getElementById("v10-member-card")];
      for (var _0x4da559 = 0; _0x4da559 < _0x475654.length; _0x4da559++) {
        var _0x58a805 = _0x475654[_0x4da559];
        if (!_0x58a805 || _0x58a805.querySelector(".v10-vc-card")) {
          continue;
        }
        _0x58a805.appendChild(_0x45a92d.content.firstElementChild.cloneNode(true));
      }
      var _0x14c204 = document.getElementById("v10-voucher-overlay");
      this._bindCardTilt(_0x14c204, _0x14c204 && _0x14c204.querySelector(".v10-vc-card"));
      var _0x863fd5 = document.getElementById("v10-member-panel");
      this._bindCardTilt(_0x863fd5, _0x863fd5 && _0x863fd5.querySelector(".v10-vc-card"));
      document.addEventListener("keydown", function (_0x21d3b1) {
        if (_0x21d3b1.key !== "Escape") {
          return;
        }
        var _0x2ed0d3 = document.getElementById("v10-voucher-overlay");
        if (_0x2ed0d3 && _0x2ed0d3.classList.contains("active")) {
          _0x2ed0d3.classList.remove("active");
          _0x21d3b1.stopPropagation();
        }
      }, true);
    },
    _bindCardTilt(_0xb64f07, _0x413c4f) {
      if (!_0xb64f07 || !_0x413c4f) {
        return;
      }
      _0xb64f07.addEventListener("pointermove", function (_0x1d5b5e) {
        var _0x50ab14 = _0x413c4f.getBoundingClientRect();
        if (!_0x50ab14.width || !_0x50ab14.height) {
          return;
        }
        var _0x3b194e = Math.max(-1, Math.min(1, (_0x1d5b5e.clientX - (_0x50ab14.left + _0x50ab14.width / 2)) / _0x50ab14.width));
        var _0x17d64d = Math.max(-1, Math.min(1, (_0x1d5b5e.clientY - (_0x50ab14.top + _0x50ab14.height / 2)) / _0x50ab14.height));
        _0x413c4f.style.setProperty("--v10-tilt-y", (_0x3b194e * 7).toFixed(2) + "deg");
        _0x413c4f.style.setProperty("--v10-tilt-x", (-_0x17d64d * 5).toFixed(2) + "deg");
        _0x413c4f.style.setProperty("--v10-vc-mx", (62 + _0x3b194e * 30).toFixed(1) + "%");
        _0x413c4f.style.setProperty("--v10-vc-my", (28 + _0x17d64d * 34).toFixed(1) + "%");
      });
      _0xb64f07.addEventListener("pointerleave", function () {
        _0x413c4f.style.setProperty("--v10-tilt-y", "0deg");
        _0x413c4f.style.setProperty("--v10-tilt-x", "0deg");
      });
    },
    _fmtDateDot(_0x2d3e5f) {
      return _0x2d3e5f.getFullYear() + "." + ("0" + (_0x2d3e5f.getMonth() + 1)).slice(-2) + "." + ("0" + _0x2d3e5f.getDate()).slice(-2);
    },
    _fmtDateCn(_0x329232) {
      return _0x329232.getFullYear() + " 年 " + (_0x329232.getMonth() + 1) + " 月 " + _0x329232.getDate() + " 日";
    },
    _showVoucherFor(_0x3eeaca, _0x251b59) {
      if (!_0x3eeaca || !_0x3eeaca.is_pro) {
        return false;
      }
      var _0x1060b2 = this.elements.loginLayer;
      if (!_0x1060b2 || !_0x1060b2.classList.contains("active")) {
        return false;
      }
      var _0x4f49f9 = Number(_0x3eeaca.pro_expire_at);
      var _0x2a6ede = _0x3eeaca.pro_expire_at === -1 || _0x4f49f9 >= 4102444800000;
      var _0x2f53d3 = !!_0x2a6ede && !!_0x3eeaca.is_veteran;
      var _0x597f93;
      if (_0x2f53d3) {
        _0x597f93 = {
          kind: "veteran",
          title: "永久元老 Pro 已生效",
          line: "感谢与 Polaris 同行，您的名字将收录于鸣谢墙。",
          tier: "永久元老 Pro",
          meta: "元老 · 终身有效"
        };
      } else if (_0x2a6ede) {
        var _0x1874e3 = _0x251b59 === "lifetime_upgrade";
        _0x597f93 = {
          kind: "perm",
          title: _0x1874e3 ? "已升级为永久 Pro" : "永久 Pro 已生效",
          line: _0x1874e3 ? "原会员余额已抵扣，一次付清，终身有效。" : "一次买断，终身有效，后续新功能免费。",
          tier: "永久 Pro",
          meta: "终身有效"
        };
      } else {
        var _0x4bdb06 = _0x251b59 === "trial";
        var _0x456ead = isFinite(_0x4f49f9) && _0x4f49f9 > 0 ? new Date(_0x4f49f9) : null;
        var _0x50ed13 = _0x456ead ? Math.max(1, Math.ceil((_0x4f49f9 - Date.now()) / 86400000)) : 0;
        _0x597f93 = {
          kind: "term",
          title: _0x4bdb06 ? "PRO 试用已开启" : "已开通 " + (this._planDisplayNames[_0x251b59] || "Pro 会员"),
          line: _0x4bdb06 ? "完整 PRO 权益" + (_0x50ed13 ? " " + _0x50ed13 + " 天" : "") + "，到期自动结束，不会扣费。" : _0x456ead ? "权益已即时生效，有效期至 " + this._fmtDateCn(_0x456ead) + "。" : "Pro 会员权益已即时生效。",
          tier: this._voucherTier[_0x251b59] || "Pro",
          meta: _0x456ead ? "有效期至 " + this._fmtDateDot(_0x456ead) : ""
        };
      }
      this._showVoucher(_0x597f93);
      return true;
    },
    _showVoucher(_0x19d462) {
      var _0x537832 = document.getElementById("v10-voucher-overlay");
      var _0xe37dd0 = _0x537832 ? _0x537832.querySelector(".v10-vc-card") : null;
      if (!_0x537832 || !_0xe37dd0) {
        return;
      }
      _0x537832.classList.add("noanim");
      _0x537832.classList.remove("active", "term", "perm", "veteran");
      _0x537832.offsetWidth;
      _0x537832.classList.remove("noanim");
      _0x537832.classList.add(_0x19d462.kind);
      _0xe37dd0.className = "v10-vc-card tier-" + _0x19d462.kind;
      _0xe37dd0.style.setProperty("--v10-tilt-x", "0deg");
      _0xe37dd0.style.setProperty("--v10-tilt-y", "0deg");
      var _0x44cd8e = _0xe37dd0.querySelector(".v10-vc-tier");
      var _0x8aa780 = _0xe37dd0.querySelector(".v10-vc-meta");
      var _0x1d8641 = _0x537832.querySelector("#v10-voucher-title");
      var _0x27851d = _0x537832.querySelector("#v10-voucher-line");
      if (_0x44cd8e) {
        _0x44cd8e.textContent = _0x19d462.tier;
      }
      if (_0x8aa780) {
        _0x8aa780.textContent = _0x19d462.meta;
      }
      if (_0x1d8641) {
        _0x1d8641.textContent = _0x19d462.title;
      }
      if (_0x27851d) {
        _0x27851d.textContent = _0x19d462.line;
      }
      _0x537832.classList.add("active");
    },
    closeVoucher() {
      var _0x46e546 = document.getElementById("v10-voucher-overlay");
      if (_0x46e546) {
        _0x46e546.classList.remove("active");
      }
    },
    voucherGo() {
      this.closeVoucher();
      this.closeLogin();
    },
    _payMode: "direct",
    _selectedPlan: null,
    _payOrderNo: null,
    _payPollTimer: null,
    _payPollCount: 0,
    togglePayMode() {
      const _0x262c31 = document.getElementById("v10-pay-mode-btn");
      const _0x3cd430 = document.querySelector("#v10-recharge-store-view .v10-recharge-title");
      if (this._payMode === "code") {
        this._payMode = "direct";
        if (_0x262c31) {
          _0x262c31.textContent = "激活码充值";
          _0x262c31.classList.remove("active");
        }
        if (_0x3cd430) {
          _0x3cd430.textContent = "选择升级方案";
        }
      } else {
        this._payMode = "code";
        if (_0x262c31) {
          _0x262c31.textContent = "直冲模式";
          _0x262c31.classList.add("active");
        }
        if (_0x3cd430) {
          _0x3cd430.textContent = "选择激活码方案";
        }
      }
    },
    _iosShowView(_0x51ddd2) {
      ["v10-ios-view-channel", "v10-ios-view-qr", "v10-ios-view-success"].forEach(function (_0x39f692) {
        var _0x249218 = document.getElementById(_0x39f692);
        if (_0x249218) {
          _0x249218.style.display = "none";
        }
      });
      var _0x3033ff = document.getElementById("v10-ios-view-" + _0x51ddd2);
      if (_0x3033ff) {
        _0x3033ff.style.display = "block";
      }
    },
    _iosBackToChannel() {
      var _0x1d7d65 = document.getElementById("v10-qr-iframe");
      if (_0x1d7d65) {
        _0x1d7d65.src = "about:blank";
      }
      this._iosShowView("channel");
    },
    showPayDialog(_0x551bb1) {
      var _0x502e19 = document.getElementById("v10-qr-overlay");
      var _0x478cff = {
        month: "月卡",
        quarter: "季卡",
        year: "年卡",
        lifetime: "永久",
        lifetime_upgrade: "永久升级"
      };
      var _0x3fe522 = this._planDisplayNames;
      var _0x36bbe7 = "";
      if (_0x551bb1 === "lifetime_upgrade") {
        var _0x5a3cf6 = this._upgradeQuote;
        if (_0x5a3cf6 && _0x5a3cf6.payable > 0) {
          _0x36bbe7 = Number(_0x5a3cf6.payable).toFixed(2);
        }
      } else {
        try {
          var _0x4c3708 = window.PLAYER_CONFIG && window.PLAYER_CONFIG.recharge_plans || [];
          for (var _0x4fdefd = 0; _0x4fdefd < _0x4c3708.length; _0x4fdefd++) {
            var _0x2f5811 = _0x4c3708[_0x4fdefd];
            if (_0x2f5811 && _0x2f5811.plan_type === _0x551bb1 && _0x2f5811.price) {
              var _0x43039d = String(_0x2f5811.price).replace(/[^0-9.]/g, "");
              if (_0x43039d) {
                _0x36bbe7 = _0x43039d.indexOf(".") === -1 ? _0x43039d + ".00" : _0x43039d;
                break;
              }
            }
          }
        } catch (_0x4d0b04) {}
      }
      if (!_0x36bbe7) {
        this.showToast("暂时无法获取该套餐金额，请稍后重试", "error");
        if (typeof this.reloadPlans === "function") {
          this.reloadPlans();
        }
        return;
      }
      var _0xf457f3 = document.getElementById("v10-ios-amount-ch");
      if (_0xf457f3) {
        _0xf457f3.textContent = "¥" + _0x36bbe7;
      }
      var _0x10c5da = document.getElementById("v10-ios-plan-label");
      if (_0x10c5da) {
        _0x10c5da.textContent = _0x3fe522[_0x551bb1] || _0x478cff[_0x551bb1] || "";
      }
      this._iosPlanName = _0x3fe522[_0x551bb1] || _0x478cff[_0x551bb1] || "";
      this._iosShowView("channel");
      _0x502e19.classList.add("active");
    },
    async startPay(_0x27a6d2) {
      var _0x421f49 = this._selectedPlan;
      var _0x36b382 = _0x27a6d2 === "wechat" ? "微信支付" : "支付宝";
      this._iosShowView("qr");
      var _0xaba453 = document.getElementById("v10-ios-qr-title");
      if (_0xaba453) {
        _0xaba453.textContent = _0x36b382;
      }
      var _0x2ec7d0 = document.getElementById("v10-ios-status-text");
      if (_0x2ec7d0) {
        _0x2ec7d0.textContent = "正在创建订单...";
        _0x2ec7d0.style.color = "";
      }
      var _0x55d1d4 = document.getElementById("v10-ios-spinner");
      if (_0x55d1d4) {
        _0x55d1d4.style.display = "block";
      }
      var _0x539f10 = document.getElementById("v10-ios-info-plan");
      if (_0x539f10) {
        _0x539f10.textContent = this._iosPlanName || "";
      }
      var _0x24922f = document.getElementById("v10-ios-info-method");
      if (_0x24922f) {
        _0x24922f.textContent = _0x36b382;
      }
      try {
        var _0x2ff7c5 = typeof getDeviceId === "function" ? getDeviceId() : "";
        var _0x402f24 = await this.apiCall("/api/payment/create", "POST", {
          plan_type: _0x421f49,
          payment_channel: _0x27a6d2,
          device_id: _0x2ff7c5
        });
        if (!_0x402f24.success) {
          this.showToast(_0x402f24.msg || "创建订单失败", "error");
          this.closePayDialog();
          return;
        }
        var _0x165d6e = _0x402f24.pay_url;
        try {
          var _0x3d95e9 = new URL(_0x165d6e);
          if (_0x3d95e9.protocol !== "https:" && _0x3d95e9.protocol !== "http:") {
            throw new Error("非法协议: " + _0x3d95e9.protocol);
          }
          _0x165d6e = _0x3d95e9.href;
        } catch (_0x3d92da) {
          console.error("[CinemaV10] 支付链接无效:", _0x3d92da.message);
          this.showToast("支付链接无效，请重试", "error");
          this.closePayDialog();
          return;
        }
        document.getElementById("v10-qr-iframe").srcdoc = "<html><body style=\"margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;background:#fff\"><img src=\"" + encodeURI(_0x165d6e) + "\" style=\"max-width:92%;max-height:92%\"></body></html>";
        var _0x365120 = document.getElementById("v10-ios-amount-qr");
        if (_0x365120) {
          _0x365120.textContent = "¥" + _0x402f24.total_fee;
        }
        if (_0x2ec7d0) {
          _0x2ec7d0.textContent = "订单有效期 5 分钟";
          _0x2ec7d0.style.color = "";
        }
        if (_0x55d1d4) {
          _0x55d1d4.style.display = "none";
        }
        this._payOrderNo = _0x402f24.order_no;
        this._payPollCount = 0;
        if (this._payPollTimer) {
          clearInterval(this._payPollTimer);
        }
        var _0x337268 = this;
        this._payPollTimer = setInterval(function () {
          _0x337268.pollPayStatus();
        }, 3000);
      } catch (_0x54ef46) {
        console.error("[Payment] startPay异常:", _0x54ef46);
        this.showToast("网络错误，请重试", "error");
        this.closePayDialog();
      }
    },
    async pollPayStatus() {
      this._payPollCount++;
      if (this._payPollCount > 100) {
        if (this._payPollTimer) {
          clearInterval(this._payPollTimer);
        }
        this._payPollTimer = null;
        this._payOrderNo = null;
        this._payPollCount = 0;
        var _0x554af0 = document.getElementById("v10-ios-status-text");
        if (_0x554af0) {
          _0x554af0.textContent = "支付超时，请重试";
          _0x554af0.style.color = "var(--v10-ios-danger)";
        }
        var _0x2bc366 = document.getElementById("v10-ios-spinner");
        if (_0x2bc366) {
          _0x2bc366.style.display = "none";
        }
        var _0x499755 = document.getElementById("v10-ios-btn-done");
        if (_0x499755) {
          _0x499755.textContent = "重新确认支付";
        }
        return;
      }
      try {
        var _0x2564cb = await this.apiCall("/api/payment/status/" + this._payOrderNo, "GET");
        if (_0x2564cb.success && _0x2564cb.status === "paid") {
          if (this._payPollTimer) {
            clearInterval(this._payPollTimer);
          }
          this._payPollTimer = null;
          this._payOrderNo = null;
          this._payPollCount = 0;
          var _0x4d43ba = document.getElementById("v10-qr-overlay");
          if (_0x4d43ba && _0x4d43ba.classList.contains("active")) {
            this.closePayDialog();
          }
          var _0x3597b0 = this._selectedPlan;
          var _0x3f6350 = await this.loadUserProfile();
          if (this.state.isRechargeMode) {
            this._applyRechargeGate();
            this._refreshRechargeDynamics();
          }
          if (!this._showVoucherFor(_0x3f6350 || this.state.currentUser, _0x3597b0)) {
            this.showToast("🎉 PRO会员激活成功！", "success");
          }
        }
      } catch (_0x5d0b89) {}
    },
    confirmPaid() {
      var _0x106872 = document.getElementById("v10-ios-status-text");
      if (_0x106872) {
        _0x106872.textContent = "正在确认支付结果...";
        _0x106872.style.color = "";
      }
      var _0x565108 = document.getElementById("v10-ios-spinner");
      if (_0x565108) {
        _0x565108.style.display = "block";
      }
      var _0x57473e = document.getElementById("v10-ios-btn-done");
      if (_0x57473e) {
        _0x57473e.textContent = "确认中...";
      }
      this.pollPayStatus();
    },
    closePayDialog() {
      if (this._payPollTimer && this._payOrderNo) {} else if (this._payPollTimer) {
        clearInterval(this._payPollTimer);
        this._payPollTimer = null;
      }
      var _0x1e495f = document.getElementById("v10-qr-overlay");
      if (_0x1e495f) {
        _0x1e495f.classList.remove("active");
      }
      var _0xd90d0 = document.getElementById("v10-qr-iframe");
      if (_0xd90d0) {
        _0xd90d0.src = "about:blank";
      }
    },
    updateUIWithUserData(_0x29611f) {
      if (!_0x29611f) {
        return;
      }
      try {
        window.dispatchEvent(new CustomEvent("cinema-account-changed", {
          detail: {
            loggedIn: true
          }
        }));
      } catch (_0x184c4d) {}
      if (this.elements.profileName) {
        this.elements.profileName.innerText = _0x29611f.username || "用户";
      }
      if (this.elements.profileAvatar && _0x29611f.avatar_url) {
        this.elements.profileAvatar.style.backgroundImage = "url('" + _0x29611f.avatar_url + "')";
        this.state.currentAvatarUrl = _0x29611f.avatar_url;
      }
      if (this.elements.hubName) {
        this.elements.hubName.innerText = _0x29611f.username || "用户";
      }
      if (this.elements.profileGiantAvatar && _0x29611f.avatar_url) {
        this.elements.profileGiantAvatar.style.backgroundImage = "url('" + _0x29611f.avatar_url + "')";
      }
      const _0x4af5f3 = _0x29611f.is_pro;
      const _0x53ffda = _0x29611f.pro_expire_at === -1 || _0x29611f.pro_expire_at >= 4102444800000;
      const _0x475796 = !!_0x4af5f3 && !!_0x29611f.is_veteran;
      if (this.elements.memberLevelVal) {
        this.elements.memberLevelVal.innerText = _0x475796 ? "元老会员" : _0x4af5f3 ? _0x29611f.member_level || "PRO会员" : "普通会员";
      }
      if (this.elements.watchHoursVal) {
        this.elements.watchHoursVal.innerText = this.formatWatchDuration(this.watchTotalSeconds(_0x29611f));
      }
      if (this.elements.honorBadgeVal) {
        this.elements.honorBadgeVal.innerText = _0x29611f.honor_badge || "见习观察员";
      }
      if (this.elements.expireDateVal) {
        if (!_0x4af5f3) {
          this.elements.expireDateVal.innerText = "--";
        } else if (_0x53ffda) {
          this.elements.expireDateVal.innerText = "永久有效";
        } else if (_0x29611f.pro_expire_at) {
          const _0x42c7cc = new Date(_0x29611f.pro_expire_at);
          this.elements.expireDateVal.innerText = _0x42c7cc.toLocaleDateString("zh-CN");
        }
      }
      if (this.elements.hubContainer) {
        if (_0x4af5f3) {
          this.elements.hubContainer.classList.add("v10-is-pro");
        } else {
          this.elements.hubContainer.classList.remove("v10-is-pro");
        }
        this.elements.hubContainer.classList.toggle("v10-is-veteran", _0x475796);
      }
      try {
        var _0x1dc08b = document.querySelector("#v10-profileGiantAvatar .v10-apple-pro-badge");
        if (_0x1dc08b) {
          if (_0x475796) {
            _0x1dc08b.innerHTML = "<span class=\"molu-zh\">元老</span><span class=\"molu-en\">Pro</span>";
          } else {
            _0x1dc08b.textContent = "PRO";
          }
        }
      } catch (_0x23e452) {}
      const _0x441558 = document.querySelector("#v10UserProfile .v10-glass-pill");
      const _0x13e080 = document.getElementById("v10ProText");
      if (_0x441558) {
        if (_0x4af5f3) {
          _0x441558.classList.add("v10-pro-active");
        } else {
          _0x441558.classList.remove("v10-pro-active");
        }
        _0x441558.classList.toggle("v10-veteran-active", _0x475796);
      }
      if (_0x13e080) {
        _0x13e080.style.display = _0x4af5f3 ? "inline" : "none";
        _0x13e080.textContent = _0x475796 ? "元老" : "PRO";
      }
      if (typeof VIP !== "undefined" && VIP.refreshUI) {
        try {
          VIP.refreshUI();
        } catch (_0x3c160a) {}
      }
      const _0xa53965 = document.getElementById("titlebar-pro-btn");
      if (_0xa53965) {
        if (_0x4af5f3) {
          _0xa53965.classList.add("is-pro-active");
          _0xa53965.title = _0x29611f.username + " · PRO";
        } else {
          _0xa53965.classList.remove("is-pro-active");
          _0xa53965.title = _0x29611f.username || "PRO 激活";
        }
      }
      if (typeof VoiceDanmaku !== "undefined" && VoiceDanmaku.updateVoiceButtonProState) {
        VoiceDanmaku.updateVoiceButtonProState();
      }
      this._updateBindEmailBtn();
    },
    triggerShake() {
      const _0x319f49 = this.elements.inputFlux;
      if (!_0x319f49) {
        return;
      }
      _0x319f49.classList.remove("v10-shake-trigger");
      _0x319f49.offsetWidth;
      _0x319f49.classList.add("v10-shake-trigger");
    },
    showToast(_0x2e3cc2, _0x3af599 = "info") {
      const _0x54e1bf = this.elements.toast;
      if (!_0x54e1bf) {
        console.log("[CinemaV10 Toast]", _0x3af599, _0x2e3cc2);
        return;
      }
      _0x54e1bf.innerText = _0x2e3cc2;
      _0x54e1bf.className = "v10-toast active " + _0x3af599;
      setTimeout(() => {
        _0x54e1bf.classList.remove("active");
      }, 3000);
    },
    async loadUserProfile() {
      if (!this.state.isLoggedIn || !this.state.sessionToken) {
        return null;
      }
      try {
        const _0x447318 = await this.apiCall("/api/user/profile", "GET");
        if (_0x447318.success) {
          this.state.currentUser = _0x447318.user;
          this.updateUIWithUserData(_0x447318.user);
          return _0x447318.user;
        }
      } catch (_0xc7dd01) {
        console.warn("[CinemaV10] 加载用户信息失败:", _0xc7dd01);
      }
      return null;
    },
    _encodeCredential(_0x5ec5e0) {
      try {
        return btoa(unescape(encodeURIComponent(_0x5ec5e0)));
      } catch (_0x373a39) {
        return "";
      }
    },
    _decodeCredential(_0x131b10) {
      try {
        return decodeURIComponent(escape(atob(_0x131b10)));
      } catch (_0x57c969) {
        return "";
      }
    },
    _getSavedAccounts() {
      try {
        var _0x399593 = localStorage.getItem("cinemaV10SavedAccounts");
        if (!_0x399593) {
          return [];
        }
        return JSON.parse(_0x399593) || [];
      } catch (_0x3d2a48) {
        return [];
      }
    },
    _saveCredential(_0x23276b, _0x5a1fd6, _0x266bde) {
      try {
        var _0x21a41d = this._getSavedAccounts();
        var _0x2a57af = _0x5a1fd6 ? this._encodeCredential(_0x5a1fd6) : "";
        var _0x3fe2b2 = _0x21a41d.findIndex(function (_0x57784d) {
          return _0x57784d.u === _0x23276b;
        });
        if (_0x3fe2b2 >= 0) {
          _0x21a41d[_0x3fe2b2].p = _0x2a57af;
          _0x21a41d[_0x3fe2b2].t = Date.now();
          if (_0x266bde !== undefined) {
            _0x21a41d[_0x3fe2b2].avatar = _0x266bde;
          }
          delete _0x21a41d[_0x3fe2b2].lo;
        } else {
          _0x21a41d.push({
            u: _0x23276b,
            p: _0x2a57af,
            t: Date.now(),
            avatar: _0x266bde || ""
          });
        }
        _0x21a41d.sort(function (_0xd61f04, _0x1023b1) {
          return _0x1023b1.t - _0xd61f04.t;
        });
        if (_0x21a41d.length > 10) {
          _0x21a41d = _0x21a41d.slice(0, 10);
        }
        localStorage.setItem("cinemaV10SavedAccounts", JSON.stringify(_0x21a41d));
      } catch (_0x152655) {
        console.warn("[CinemaV10] 凭据保存失败:", _0x152655);
      }
    },
    _removeSavedAccount(_0x24f4a5) {
      try {
        var _0x390c6c = this._getSavedAccounts().filter(function (_0x3b55ed) {
          return _0x3b55ed.u !== _0x24f4a5;
        });
        localStorage.setItem("cinemaV10SavedAccounts", JSON.stringify(_0x390c6c));
      } catch (_0x4622b3) {}
    },
    _settleLoggedOutAccount(_0x255fc0) {
      try {
        if (!_0x255fc0) {
          return;
        }
        var _0x4ab961 = this._getSavedAccounts();
        var _0x39851b = _0x4ab961.findIndex(function (_0x3a3c99) {
          return _0x3a3c99.u === _0x255fc0;
        });
        if (_0x39851b < 0) {
          return;
        }
        if (_0x4ab961[_0x39851b].p) {
          _0x4ab961[_0x39851b].lo = 1;
        } else {
          _0x4ab961.splice(_0x39851b, 1);
        }
        localStorage.setItem("cinemaV10SavedAccounts", JSON.stringify(_0x4ab961));
      } catch (_0x2aa732) {}
    },
    _ensureSavedAccount(_0x242670, _0x544fe7) {
      try {
        if (!_0x242670) {
          return;
        }
        var _0x1f927e = this._getSavedAccounts();
        var _0x1e2dd6 = _0x1f927e.findIndex(function (_0x4101bc) {
          return _0x4101bc.u === _0x242670;
        });
        if (_0x1e2dd6 >= 0) {
          var _0x568925 = !!_0x544fe7 && !_0x1f927e[_0x1e2dd6].avatar;
          var _0x2fbee1 = !!_0x1f927e[_0x1e2dd6].lo;
          if (!_0x568925 && !_0x2fbee1) {
            return;
          }
          if (_0x568925) {
            _0x1f927e[_0x1e2dd6].avatar = _0x544fe7;
          }
          if (_0x2fbee1) {
            delete _0x1f927e[_0x1e2dd6].lo;
          }
        } else {
          _0x1f927e.push({
            u: _0x242670,
            p: "",
            t: Date.now(),
            avatar: _0x544fe7 || ""
          });
          _0x1f927e.sort(function (_0x432975, _0x35d096) {
            return _0x35d096.t - _0x432975.t;
          });
          if (_0x1f927e.length > 10) {
            _0x1f927e = _0x1f927e.slice(0, 10);
          }
        }
        localStorage.setItem("cinemaV10SavedAccounts", JSON.stringify(_0x1f927e));
      } catch (_0x37b810) {}
    },
    showAccountDropdown() {
      var _0x4280ba = document.getElementById("v10AccountDropdown");
      if (!_0x4280ba) {
        return;
      }
      var _0x259cf6 = this._getSavedAccounts();
      if (_0x259cf6.length === 0) {
        _0x4280ba.classList.remove("show");
        return;
      }
      var _0x5478f2 = this;
      var _0xf7e6c7 = "";
      _0x259cf6.forEach(function (_0x97eb15) {
        _0xf7e6c7 += "<div class=\"v10-account-item\" onclick=\"CinemaV10.selectAccount('" + _0x97eb15.u.replace(/'/g, "\\'") + "')\">";
        _0xf7e6c7 += "<span class=\"v10-account-name\">" + _0x97eb15.u.replace(/</g, "&lt;") + "</span>";
        if (_0x97eb15.p) {
          _0xf7e6c7 += "<span class=\"v10-account-badge\">已记住密码</span>";
        }
        _0xf7e6c7 += "<span class=\"v10-account-remove\" onclick=\"event.stopPropagation();CinemaV10.removeAccount('" + _0x97eb15.u.replace(/'/g, "\\'") + "')\" title=\"移除\">✕</span>";
        _0xf7e6c7 += "</div>";
      });
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x4280ba, _0xf7e6c7, "set", "G_CINEMA_V10")) {
        _0x4280ba.innerHTML = _0xf7e6c7;
      }
      _0x4280ba.classList.add("show");
    },
    hideAccountDropdown() {
      var _0x158b17 = document.getElementById("v10AccountDropdown");
      if (_0x158b17) {
        _0x158b17.classList.remove("show");
      }
    },
    selectAccount(_0x18f4c0) {
      var _0x297998 = this._getSavedAccounts();
      var _0x100a59 = _0x297998.find(function (_0x301102) {
        return _0x301102.u === _0x18f4c0;
      });
      if (!_0x100a59) {
        return;
      }
      if (this.elements.inputUsername) {
        this.elements.inputUsername.value = _0x100a59.u;
      }
      if (_0x100a59.p && this.elements.inputPassword) {
        this.elements.inputPassword.value = this._decodeCredential(_0x100a59.p);
        var _0x49f5ec = document.getElementById("v10RememberPass");
        if (_0x49f5ec) {
          _0x49f5ec.checked = true;
          var _0x52c102 = document.getElementById("v10-remember-track");
          if (_0x52c102) {
            _0x52c102.classList.add("active");
          }
        }
      }
      this.hideAccountDropdown();
    },
    removeAccount(_0x2059a0) {
      this._removeSavedAccount(_0x2059a0);
      this.showAccountDropdown();
    },
    _pendingDeleteUsername: null,
    confirmDeleteAccount(_0x292551) {
      this._pendingDeleteUsername = _0x292551;
      const _0x189bc9 = document.getElementById("v10-confirm-delete-overlay");
      if (_0x189bc9) {
        _0x189bc9.classList.add("active");
      }
    },
    cancelDeleteAccount() {
      this._pendingDeleteUsername = null;
      const _0x46bd43 = document.getElementById("v10-confirm-delete-overlay");
      if (_0x46bd43) {
        _0x46bd43.classList.remove("active");
      }
    },
    doDeleteAccount() {
      if (this._pendingDeleteUsername) {
        this._removeSavedAccount(this._pendingDeleteUsername);
        this._pendingDeleteUsername = null;
      }
      const _0x277702 = document.getElementById("v10-confirm-delete-overlay");
      if (_0x277702) {
        _0x277702.classList.remove("active");
      }
      this.renderAvatarRow();
    },
    filterAccountDropdown() {
      var _0x10a0f3 = this.elements.inputUsername;
      if (!_0x10a0f3) {
        return;
      }
      var _0x51b87b = _0x10a0f3.value.trim().toLowerCase();
      var _0x2142b8 = document.getElementById("v10AccountDropdown");
      if (!_0x2142b8) {
        return;
      }
      var _0x416b06 = this._getSavedAccounts();
      if (_0x51b87b.length === 0) {
        this.showAccountDropdown();
        return;
      }
      var _0x51eb38 = _0x416b06.filter(function (_0x9651f8) {
        return _0x9651f8.u.toLowerCase().indexOf(_0x51b87b) >= 0;
      });
      if (_0x51eb38.length === 0) {
        _0x2142b8.classList.remove("show");
        return;
      }
      var _0x2669d9 = "";
      _0x51eb38.forEach(function (_0x1f93c5) {
        _0x2669d9 += "<div class=\"v10-account-item\" onclick=\"CinemaV10.selectAccount('" + _0x1f93c5.u.replace(/'/g, "\\'") + "')\">";
        _0x2669d9 += "<span class=\"v10-account-name\">" + _0x1f93c5.u.replace(/</g, "&lt;") + "</span>";
        if (_0x1f93c5.p) {
          _0x2669d9 += "<span class=\"v10-account-badge\">已记住密码</span>";
        }
        _0x2669d9 += "<span class=\"v10-account-remove\" onclick=\"event.stopPropagation();CinemaV10.removeAccount('" + _0x1f93c5.u.replace(/'/g, "\\'") + "')\" title=\"移除\">✕</span>";
        _0x2669d9 += "</div>";
      });
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x2142b8, _0x2669d9, "set", "G_CINEMA_V10")) {
        _0x2142b8.innerHTML = _0x2669d9;
      }
      _0x2142b8.classList.add("show");
    },
    _WATCH_LEDGER_KEY: "cinema_watch_ledger_v2",
    _WATCH_MAX_SECONDS: 315360000,
    _watchSyncInFlight: false,
    _watchSyncQueued: false,
    watchOwnerKey(_0x351af3) {
      var _0x50a2bc = _0x351af3 === undefined ? this.state.isLoggedIn ? this.state.currentUser : null : _0x351af3;
      var _0x1944ca = _0x50a2bc ? _0x50a2bc.id : null;
      if (_0x1944ca === null || _0x1944ca === undefined || _0x1944ca === "") {
        return null;
      } else {
        return String(_0x1944ca);
      }
    },
    _readWatchLedger() {
      try {
        var _0x4144b6 = JSON.parse(localStorage.getItem(this._WATCH_LEDGER_KEY) || "{}");
        if (_0x4144b6 && typeof _0x4144b6 === "object" && !Array.isArray(_0x4144b6)) {
          return _0x4144b6;
        } else {
          return {};
        }
      } catch (_0x5a5869) {
        return {};
      }
    },
    _writeWatchLedger(_0x3afc31) {
      try {
        localStorage.setItem(this._WATCH_LEDGER_KEY, JSON.stringify(_0x3afc31));
      } catch (_0x4fa5b9) {
        console.warn("[CinemaV10] 观影时长账本写入失败:", _0x4fa5b9);
      }
    },
    _primeWatchLedger() {
      var _0x520cf5 = this._readWatchLedger();
      if (_0x520cf5._device && typeof _0x520cf5._device === "object") {
        return;
      }
      var _0x49ffd4 = 0;
      try {
        var _0x35372b = typeof generateWatchReport === "function" ? generateWatchReport("total") : null;
        var _0x51946f = _0x35372b ? Math.floor(Number(_0x35372b.watchTimeSeconds)) : 0;
        if (_0x51946f > 0) {
          _0x49ffd4 = Math.min(_0x51946f, this._WATCH_MAX_SECONDS);
        }
      } catch (_0x53ca28) {}
      var _0x76e07a = null;
      try {
        var _0x597cc6 = JSON.parse(localStorage.getItem("cinemaV10Session") || "null");
        var _0x55a06e = _0x597cc6 ? _0x597cc6.data && _0x597cc6.data.user || _0x597cc6.user || _0x597cc6.data && _0x597cc6.data.data && _0x597cc6.data.data.user || null : null;
        _0x76e07a = this.watchOwnerKey(_0x55a06e);
      } catch (_0x13fadc) {}
      _0x520cf5._device = {
        legacy: _0x49ffd4,
        owner: _0x76e07a,
        claimed: false
      };
      this._writeWatchLedger(_0x520cf5);
    },
    _watchLedgerEntry(_0x3bfce2, _0x5f5bba) {
      var _0x32b836 = _0x3bfce2[_0x5f5bba];
      function _0x895da2(_0x2d90de) {
        return Number.isInteger(_0x2d90de) && _0x2d90de >= 0;
      }
      if (_0x32b836 && typeof _0x32b836.seg === "string" && /^[0-9a-f]{32}$/.test(_0x32b836.seg) && _0x895da2(_0x32b836.sec) && _0x895da2(_0x32b836.ack) && _0x32b836.ack <= _0x32b836.sec && _0x895da2(_0x32b836.legacy) && (_0x32b836.srv === null || _0x895da2(_0x32b836.srv))) {
        return _0x32b836;
      }
      var _0x480abc = 0;
      var _0x574147 = _0x3bfce2._device;
      if (!_0x574147 || typeof _0x574147 !== "object") {
        _0x574147 = _0x3bfce2._device = {
          legacy: 0,
          owner: null,
          claimed: true
        };
      }
      if (_0x574147.owner === _0x5f5bba && _0x574147.claimed === false) {
        if (_0x895da2(_0x574147.legacy)) {
          _0x480abc = Math.min(_0x574147.legacy, this._WATCH_MAX_SECONDS);
        }
        _0x574147.claimed = true;
      }
      var _0x1101e6 = new Uint8Array(16);
      crypto.getRandomValues(_0x1101e6);
      var _0x43d814 = "";
      for (var _0x39fab1 = 0; _0x39fab1 < _0x1101e6.length; _0x39fab1++) {
        _0x43d814 += (_0x1101e6[_0x39fab1] < 16 ? "0" : "") + _0x1101e6[_0x39fab1].toString(16);
      }
      _0x32b836 = {
        seg: _0x43d814,
        sec: 0,
        ack: 0,
        srv: null,
        legacy: _0x480abc
      };
      _0x3bfce2[_0x5f5bba] = _0x32b836;
      return _0x32b836;
    },
    creditWatchSeconds(_0x10de8c, _0x54cc5f) {
      var _0x570235 = Math.floor(Number(_0x10de8c));
      if (!_0x54cc5f || !(_0x570235 > 0)) {
        return;
      }
      var _0xeb9de = this._readWatchLedger();
      var _0x29a627 = this._watchLedgerEntry(_0xeb9de, _0x54cc5f);
      _0x29a627.sec = Math.min(_0x29a627.sec + _0x570235, this._WATCH_MAX_SECONDS);
      this._writeWatchLedger(_0xeb9de);
      this._renderWatchTime();
    },
    watchTotalSeconds(_0x67350b) {
      var _0x118ea1 = _0x67350b === undefined ? this.state.currentUser : _0x67350b;
      if (!_0x118ea1) {
        return 0;
      }
      var _0x4d290b = 0;
      var _0x3f7ac2 = Number(_0x118ea1.watch_seconds);
      if (_0x118ea1.watch_seconds !== null && _0x118ea1.watch_seconds !== undefined && Number.isFinite(_0x3f7ac2) && _0x3f7ac2 >= 0) {
        _0x4d290b = Math.floor(_0x3f7ac2);
      } else if (Number(_0x118ea1.watch_hours) > 0) {
        _0x4d290b = Math.floor(Number(_0x118ea1.watch_hours)) * 3600;
      }
      var _0x4e971d = this.watchOwnerKey(_0x118ea1);
      var _0x47866b = _0x4e971d ? this._readWatchLedger()[_0x4e971d] : null;
      if (_0x47866b && Number.isInteger(_0x47866b.sec) && Number.isInteger(_0x47866b.ack)) {
        if (Number.isInteger(_0x47866b.srv) && _0x47866b.srv > _0x4d290b) {
          _0x4d290b = _0x47866b.srv;
        }
        _0x4d290b += Math.max(0, _0x47866b.sec - _0x47866b.ack);
      }
      return _0x4d290b;
    },
    formatWatchDuration(_0x4f12f2) {
      var _0x762d99 = Math.max(0, Math.floor(Number(_0x4f12f2) || 0));
      var _0x22b0fe = Math.floor(_0x762d99 / 3600);
      var _0x1b6604 = Math.floor(_0x762d99 % 3600 / 60);
      if (_0x22b0fe === 0) {
        return _0x1b6604 + " 分钟";
      }
      if (_0x1b6604 === 0) {
        return _0x22b0fe + " 小时";
      } else {
        return _0x22b0fe + " 小时 " + _0x1b6604 + " 分";
      }
    },
    _renderWatchTime() {
      if (this.state.isLoggedIn && this.state.currentUser && this.elements.watchHoursVal) {
        this.elements.watchHoursVal.innerText = this.formatWatchDuration(this.watchTotalSeconds(this.state.currentUser));
      }
      try {
        window.dispatchEvent(new CustomEvent("cinema-watch-time-updated"));
      } catch (_0x394434) {}
    },
    async syncWatchStatsToServer() {
      if (!this.state.isLoggedIn || !this.state.sessionToken) {
        return;
      }
      if (this._watchSyncInFlight) {
        this._watchSyncQueued = true;
        return;
      }
      this._watchSyncInFlight = true;
      try {
        do {
          this._watchSyncQueued = false;
          await this._syncWatchStatsOnce();
        } while (this._watchSyncQueued && this.state.isLoggedIn && this.state.sessionToken);
      } finally {
        this._watchSyncInFlight = false;
      }
    },
    async _syncWatchStatsOnce() {
      var _0x5efae9 = this.watchOwnerKey();
      if (!_0x5efae9) {
        return;
      }
      try {
        var _0x1e1f18 = typeof getAchievementsDisplay === "function" ? getAchievementsDisplay() : null;
        var _0x20ae9e = ["hour_500", "movie_lover_50", "series_fan_20", "weekly_30", "genre_anime", "marathon_5", "hour_100", "genre_scifi", "genre_action", "genre_comedy", "genre_horror", "genre_romance", "movie_lover_10", "series_fan_5", "weekly_7", "marathon_3", "night_owl_10", "early_bird_5", "first_play"];
        var _0x1ee878 = {
          hour_500: "资深影迷",
          movie_lover_50: "电影狂热者",
          series_fan_20: "剧集狂魔",
          weekly_30: "月度坚持",
          genre_anime: "动漫宅",
          marathon_5: "铁人选手",
          hour_100: "百小时影迷",
          genre_scifi: "科幻迷",
          genre_action: "动作片爱好者",
          genre_comedy: "喜剧达人",
          genre_horror: "恐怖片勇士",
          genre_romance: "浪漫主义者",
          movie_lover_10: "电影爱好者",
          series_fan_5: "追剧达人",
          weekly_7: "周周不落",
          marathon_3: "马拉松选手",
          night_owl_10: "夜猫子",
          early_bird_5: "早起鸟",
          first_play: "初来乍到"
        };
        var _0x1a8069 = "见习观察员";
        if (_0x1e1f18 && _0x1e1f18.unlocked && _0x1e1f18.unlocked.length > 0) {
          var _0x2a66b3 = [];
          for (var _0x1cc97e = 0; _0x1cc97e < _0x1e1f18.unlocked.length; _0x1cc97e++) {
            _0x2a66b3.push(_0x1e1f18.unlocked[_0x1cc97e].id);
          }
          for (var _0x5b1b94 = 0; _0x5b1b94 < _0x20ae9e.length; _0x5b1b94++) {
            if (_0x2a66b3.indexOf(_0x20ae9e[_0x5b1b94]) !== -1) {
              _0x1a8069 = _0x1ee878[_0x20ae9e[_0x5b1b94]] || _0x1a8069;
              break;
            }
          }
        }
        var _0x462146 = this._readWatchLedger();
        var _0x2aa8e9 = this._watchLedgerEntry(_0x462146, _0x5efae9);
        this._writeWatchLedger(_0x462146);
        var _0x19e233 = _0x2aa8e9.seg;
        var _0x4c632a = _0x2aa8e9.sec;
        var _0x4947e7 = {
          segment_id: _0x19e233,
          segment_seconds: _0x4c632a,
          legacy_seconds: _0x2aa8e9.legacy
        };
        if (_0x1e1f18) {
          _0x4947e7.honor_badge = _0x1a8069;
        }
        var _0x43702d = await this.apiCall("/api/user/stats", "POST", _0x4947e7);
        if (!_0x43702d || !_0x43702d.success) {
          return;
        }
        var _0x29a7ee = this.watchOwnerKey() === _0x5efae9;
        if (_0x4947e7.honor_badge !== undefined && _0x29a7ee) {
          if (this.elements.honorBadgeVal) {
            this.elements.honorBadgeVal.innerText = _0x1a8069;
          }
          if (this.state.currentUser) {
            this.state.currentUser.honor_badge = _0x1a8069;
          }
        }
        var _0x465163 = Number(_0x43702d.watch_seconds);
        if (!Number.isInteger(_0x465163) || _0x465163 < 0) {
          return;
        }
        var _0x5b99d8 = this._readWatchLedger();
        var _0x4e7661 = _0x5b99d8[_0x5efae9];
        if (_0x4e7661 && _0x4e7661.seg === _0x19e233) {
          _0x4e7661.ack = Math.min(_0x4e7661.sec, Math.max(_0x4e7661.ack, _0x4c632a));
          _0x4e7661.srv = Math.max(Number.isInteger(_0x4e7661.srv) ? _0x4e7661.srv : 0, _0x465163);
          this._writeWatchLedger(_0x5b99d8);
        }
        if (_0x29a7ee && this.state.currentUser) {
          this.state.currentUser.watch_seconds = _0x465163;
          var _0x7460a0 = Number(_0x43702d.watch_hours);
          if (Number.isInteger(_0x7460a0) && _0x7460a0 >= 0) {
            this.state.currentUser.watch_hours = _0x7460a0;
          }
        }
        this._renderWatchTime();
        console.log("[CinemaV10] 观影统计同步成功:", this.formatWatchDuration(_0x465163) + ",", _0x1a8069);
      } catch (_0x57aaef) {
        console.warn("[CinemaV10] 观影统计同步失败:", _0x57aaef);
      }
    },
    _syncWatchHistoryDebounceTimer: null,
    _syncWatchHistoryToServer(_0x218cd9) {
      var _0xfe3ec9 = this;
      if (this._syncWatchHistoryDebounceTimer) {
        clearTimeout(this._syncWatchHistoryDebounceTimer);
      }
      this._syncWatchHistoryDebounceTimer = setTimeout(function () {
        _0xfe3ec9.apiCall("/api/user/watch-history/sync", "POST", {
          records: _0x218cd9
        }).catch(function (_0x2e6565) {
          console.warn("[CinemaV10] 继续观看同步失败:", _0x2e6565);
        });
      }, 5000);
    },
    async _pullContinueRemovedFromServer() {
      try {
        var _0x35379b = await this.apiCall("/api/user/continue-removed");
        if (!_0x35379b || !_0x35379b.success || !Array.isArray(_0x35379b.keys)) {
          return;
        }
        var _0x587428 = [];
        try {
          _0x587428 = JSON.parse(localStorage.getItem("cinema_continue_removed_keys") || "[]");
        } catch (_0x399982) {}
        if (!Array.isArray(_0x587428)) {
          _0x587428 = [];
        }
        var _0x2c1189 = {};
        _0x587428.forEach(function (_0x3110ac) {
          if (_0x3110ac) {
            _0x2c1189[_0x3110ac] = 1;
          }
        });
        _0x35379b.keys.forEach(function (_0x3565e2) {
          if (_0x3565e2) {
            _0x2c1189[_0x3565e2] = 1;
          }
        });
        var _0xdb00e9 = Object.keys(_0x2c1189);
        if (_0xdb00e9.length > 500) {
          _0xdb00e9 = _0xdb00e9.slice(_0xdb00e9.length - 500);
        }
        localStorage.setItem("cinema_continue_removed_keys", JSON.stringify(_0xdb00e9));
      } catch (_0x5d4b3b) {
        console.warn("[CinemaV10] 拉取继续观看移除墓碑失败:", _0x5d4b3b);
      }
    },
    async _pullWatchHistoryFromServer() {
      try {
        try {
          await this._pullContinueRemovedFromServer();
        } catch (_0x3793d1) {}
        var _0x3f8f4b = await this.apiCall("/api/user/watch-history");
        if (!_0x3f8f4b || !_0x3f8f4b.success || !Array.isArray(_0x3f8f4b.records)) {
          return;
        }
        var _0x2a1b1f = [];
        try {
          _0x2a1b1f = JSON.parse(localStorage.getItem("cinema_watch_history") || "[]");
        } catch (_0x52f9a9) {}
        var _0x266c6b = [];
        try {
          _0x266c6b = JSON.parse(localStorage.getItem("cinema_watch_deleted_keys") || "[]");
        } catch (_0x1bd6bd) {}
        var _0x17decc = 0;
        try {
          _0x17decc = parseInt(localStorage.getItem("_pwLastDisableTs") || "0", 10) || 0;
        } catch (_0x5b2a9c) {}
        var _0x3869d9 = typeof window.pwIsRecordingDisabled === "function" && window.pwIsRecordingDisabled();
        var _0x76375e = _0x2a1b1f.slice();
        _0x3f8f4b.records.forEach(function (_0x57b3dc) {
          if (_0x3869d9 && _0x17decc > 0 && (_0x57b3dc.updatedAt || 0) < _0x17decc) {
            return;
          }
          if (typeof window.pwIsInDeletedKeys === "function" && window.pwIsInDeletedKeys(_0x57b3dc)) {
            return;
          }
          var _0xd00dae = (_0x57b3dc.tmdbId || "") + "|" + (_0x57b3dc.title || "");
          var _0x176a4a = String(_0x57b3dc.videoSource || "").toLowerCase() === "emby" || String(_0x57b3dc.videoSource || "").toLowerCase() === "emby-mpv" || !!_0x57b3dc.embyItemId || !!_0x57b3dc.embyServerUrl;
          if (!_0x176a4a && _0x266c6b.indexOf(_0xd00dae) >= 0) {
            return;
          }
          var _0x128f5c = _0x57b3dc.tmdbId ? "tmdb:" + _0x57b3dc.tmdbId : null;
          if (!_0x176a4a && _0x128f5c && _0x266c6b.indexOf(_0x128f5c) >= 0) {
            return;
          }
          var _0x36a40c = -1;
          if (typeof window.pwIsSameRecord === "function") {
            _0x36a40c = _0x76375e.findIndex(function (_0x336c69) {
              return window.pwIsSameRecord(_0x336c69, _0x57b3dc);
            });
          } else {
            _0x36a40c = -1;
          }
          if (_0x36a40c >= 0) {
            if ((_0x57b3dc.updatedAt || 0) > (_0x76375e[_0x36a40c].updatedAt || 0)) {
              var _0x30cbd5 = _0x76375e[_0x36a40c];
              var _0x26ee87 = ["progress", "duration", "currentTime", "canResume", "updatedAt", "poster", "backdrop", "percent"];
              var _0x5ed977 = ["seriesId", "seasonId", "episodeIndex", "totalEpisodes", "playlistInfo", "embyServerUrl", "tmdbId", "mediaType", "isEpisode", "seriesTitle", "videoSource", "videoUrl"];
              var _0x208b07 = Object.assign({}, _0x30cbd5);
              _0x26ee87.forEach(function (_0x181c1c) {
                if (_0x57b3dc[_0x181c1c] !== undefined && _0x57b3dc[_0x181c1c] !== null && _0x57b3dc[_0x181c1c] !== "") {
                  _0x208b07[_0x181c1c] = _0x57b3dc[_0x181c1c];
                }
              });
              _0x5ed977.forEach(function (_0x22373b) {
                if (_0x57b3dc[_0x22373b] !== undefined && _0x57b3dc[_0x22373b] !== null && _0x57b3dc[_0x22373b] !== "") {
                  _0x208b07[_0x22373b] = _0x57b3dc[_0x22373b];
                }
              });
              _0x76375e[_0x36a40c] = _0x208b07;
            }
          } else {
            _0x76375e.push(_0x57b3dc);
          }
        });
        _0x76375e.sort(function (_0x4114ff, _0x1c266d) {
          return (_0x1c266d.updatedAt || 0) - (_0x4114ff.updatedAt || 0);
        });
        _0x76375e = _0x76375e.slice(0, 20);
        localStorage.setItem("cinema_watch_history", JSON.stringify(_0x76375e));
        console.log("[CinemaV10] 继续观看云端合并完成，共", _0x76375e.length, "条");
        try {
          if (typeof window.pwLoadContinueWatching === "function") {
            window.pwLoadContinueWatching();
          }
        } catch (_0x237a7d) {}
      } catch (_0x2c9284) {
        console.warn("[CinemaV10] 拉取云端观看历史失败:", _0x2c9284);
      }
    },
    async getMembershipStatus() {
      if (!this.state.isLoggedIn || !this.state.sessionToken) {
        return {
          is_pro: false
        };
      }
      try {
        const _0x37fd01 = await this.apiCall("/api/user/membership", "GET");
        if (_0x37fd01.success) {
          return {
            is_pro: _0x37fd01.is_pro,
            days_left: _0x37fd01.days_left,
            is_permanent: _0x37fd01.is_permanent,
            member_level: _0x37fd01.member_level
          };
        }
      } catch (_0x10aa0e) {
        console.warn("[CinemaV10] 获取会员状态失败:", _0x10aa0e);
      }
      return {
        is_pro: false
      };
    },
    isPro() {
      if (!this.state.isLoggedIn || !this.state.currentUser) {
        return false;
      }
      const _0x1b039a = this.state.currentUser;
      if (!_0x1b039a.is_pro) {
        return false;
      }
      if (_0x1b039a.pro_expire_at === -1) {
        return true;
      }
      if (_0x1b039a.pro_expire_at && _0x1b039a.pro_expire_at > Date.now()) {
        return true;
      }
      return false;
    },
    async verifyPro() {
      const _0x20e9db = this.isPro();
      if (!_0x20e9db) {
        return false;
      }
      if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.verifyStatus) {
        try {
          const _0x5c65e1 = await window.electronAPI.proGuard.verifyStatus();
          if (_0x5c65e1 && _0x5c65e1.success) {
            return _0x5c65e1.data?.isPro || false;
          }
        } catch (_0x231a1e) {
          console.warn("[CinemaV10] 服务端PRO验证失败，使用本地状态:", _0x231a1e.message);
        }
      }
      return _0x20e9db;
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => CinemaV10.init());
  } else {
    CinemaV10.init();
  }
  document.addEventListener("click", function (_0x36ff6a) {
    var _0x5b1078 = document.querySelector(".v10-username-wrapper");
    if (_0x5b1078 && !_0x5b1078.contains(_0x36ff6a.target)) {
      CinemaV10.hideAccountDropdown();
    }
  });
  console.log("[CinemaV10] ✓ 模块加载完成");
})();
const ProGuard = (() => {
  'use strict';

  const _0xf3341e = {
    CACHE_TTL_MS: 300000,
    REFRESH_BEFORE_MS: 60000,
    OFFLINE_GRACE_MS: 14400000,
    VERIFY_INTERVAL_MS: 600000
  };
  const _0x221699 = {
    initialized: false,
    cachedResult: null,
    lastVerifyTime: 0,
    lastServerContact: 0,
    offlineMode: false,
    pendingVerify: null
  };
  async function _0x17e5de() {
    if (_0x221699.initialized) {
      return;
    }
    console.log("[ProGuard] 初始化PRO功能防护模块...");
    try {
      const _0x266976 = localStorage.getItem("proguard_cache");
      if (_0x266976) {
        let _0x1a6622 = JSON.parse(_0x266976);
        if (_0x1a6622 && _0x1a6622.signature) {
          let _0x16c610 = null;
          if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integrityVerify) {
            try {
              const _0x3f72a3 = await window.electronAPI.proGuard.integrityVerify(_0x1a6622);
              if (_0x3f72a3 && _0x3f72a3.valid && _0x3f72a3.data) {
                _0x16c610 = _0x3f72a3.data;
              }
            } catch (_0x5ce390) {
              console.warn("[ProGuard] 缓存签名验证异常:", _0x5ce390.message);
            }
          }
          if (_0x16c610) {
            _0x1a6622 = _0x16c610;
          } else if (_0x1a6622.data && _0x1a6622.data.expireAt) {
            _0x1a6622 = _0x1a6622.data;
          }
        }
        if (_0x1a6622 && _0x1a6622.expireAt > Date.now()) {
          _0x221699.cachedResult = _0x1a6622;
          _0x221699.lastVerifyTime = _0x1a6622.verifiedAt || 0;
          console.log("[ProGuard] 已恢复缓存状态");
        }
      }
    } catch (_0x1708c8) {
      console.log("[ProGuard] 缓存恢复失败，将重新验证");
    }
    _0x221699.initialized = true;
    _0x5d65f6().catch(() => {});
    setInterval(() => {
      if (_0x221699.cachedResult && _0x49987f()) {
        _0x5d65f6().catch(() => {});
      }
    }, 60000);
    console.log("[ProGuard] ✓ PRO功能防护模块已就绪");
  }
  function _0x49987f() {
    if (!_0x221699.cachedResult) {
      return true;
    }
    const _0x3f43c4 = Date.now();
    const _0x405c02 = (_0x221699.cachedResult.expireAt || 0) - _0x3f43c4;
    return _0x405c02 < _0xf3341e.REFRESH_BEFORE_MS;
  }
  function _0x125029() {
    return _0x221699.initialized;
  }
  function _0x5818fb() {
    const _0x3a0b4a = Date.now();
    if (_0x221699.cachedResult && _0x221699.cachedResult.expireAt > _0x3a0b4a) {
      return {
        verified: true,
        isPro: _0x221699.cachedResult.isPro,
        tier: _0x221699.cachedResult.tier || "free",
        features: _0x221699.cachedResult.features || [],
        needsRefresh: _0x49987f(),
        fromCache: true
      };
    }
    if (_0x221699.cachedResult && _0x221699.offlineMode) {
      const _0x37adeb = _0x3a0b4a - _0x221699.lastServerContact;
      if (_0x37adeb < _0xf3341e.OFFLINE_GRACE_MS) {
        return {
          verified: true,
          isPro: _0x221699.cachedResult.isPro,
          tier: _0x221699.cachedResult.tier || "free",
          features: _0x221699.cachedResult.features || [],
          needsRefresh: true,
          fromCache: true,
          offlineGrace: true
        };
      }
    }
    return {
      verified: false,
      isPro: false,
      needsRefresh: true
    };
  }
  async function _0x5d65f6() {
    if (_0x221699.pendingVerify) {
      return _0x221699.pendingVerify;
    }
    _0x221699.pendingVerify = _0x5700be();
    try {
      const _0x1b518f = await _0x221699.pendingVerify;
      return _0x1b518f;
    } finally {
      _0x221699.pendingVerify = null;
    }
  }
  async function _0x5700be() {
    const _0xeeec40 = Date.now();
    try {
      if (window.ipcRenderer && window.ipcRenderer.invoke) {
        const _0x58eedb = await window.ipcRenderer.invoke("pro-verify-status");
        if (_0x58eedb && _0x58eedb.success) {
          _0x185d03({
            isPro: _0x58eedb.data?.isPro || false,
            tier: _0x58eedb.data?.tier || "free",
            features: _0x58eedb.data?.features || [],
            verifiedAt: _0xeeec40,
            expireAt: _0xeeec40 + _0xf3341e.CACHE_TTL_MS
          });
          _0x221699.lastServerContact = _0xeeec40;
          _0x221699.offlineMode = false;
          return {
            success: true,
            isPro: _0x221699.cachedResult.isPro
          };
        }
      }
      const _0x1a51b1 = window.API_BASE || (typeof _0x1a51b1 !== "undefined" ? _0x1a51b1 : "");
      if (_0x1a51b1) {
        let _0x5082f9 = "";
        if (typeof CinemaV10 !== "undefined" && CinemaV10.state && CinemaV10.state.sessionToken) {
          _0x5082f9 = CinemaV10.state.sessionToken;
        }
        if (_0x5082f9) {
          const _0x1e64bb = await fetch(_0x1a51b1 + "/api/pro/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + _0x5082f9
            },
            body: JSON.stringify({
              device_id: await _0x295566()
            })
          });
          if (_0x1e64bb.ok) {
            const _0x423ba7 = await _0x1e64bb.json();
            if (_0x423ba7.success) {
              _0x185d03({
                isPro: _0x423ba7.isPro || false,
                tier: _0x423ba7.tier || "free",
                features: _0x423ba7.features || [],
                verifiedAt: _0xeeec40,
                expireAt: _0xeeec40 + _0xf3341e.CACHE_TTL_MS
              });
              _0x221699.lastServerContact = _0xeeec40;
              _0x221699.offlineMode = false;
              return {
                success: true,
                isPro: _0x221699.cachedResult.isPro
              };
            }
          }
        }
      }
      _0x221699.offlineMode = true;
      return {
        success: false,
        reason: "server_unavailable"
      };
    } catch (_0x3fcb3e) {
      console.log("[ProGuard] 验证请求失败:", _0x3fcb3e.message);
      _0x221699.offlineMode = true;
      return {
        success: false,
        reason: _0x3fcb3e.message
      };
    }
  }
  function _0x185d03(_0x3f2f37) {
    _0x221699.cachedResult = _0x3f2f37;
    _0x221699.lastVerifyTime = _0x3f2f37.verifiedAt;
    try {
      if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integritySign) {
        window.electronAPI.proGuard.integritySign(_0x3f2f37).then(function (_0x1936ea) {
          if (_0x1936ea && _0x1936ea.data) {
            localStorage.setItem("proguard_cache", JSON.stringify(_0x1936ea.data));
          }
        }).catch(function () {
          console.log("[ProGuard] 签名缓存失败，不存储未签名数据");
        });
      } else {
        localStorage.setItem("proguard_cache", JSON.stringify(_0x3f2f37));
      }
    } catch (_0x387b29) {
      console.log("[ProGuard] 缓存持久化失败");
    }
  }
  async function _0x295566() {
    if (window.ipcRenderer && window.ipcRenderer.invoke) {
      try {
        const _0x9cce72 = await window.ipcRenderer.invoke("security-get-fingerprint");
        if (_0x9cce72) {
          return _0x9cce72;
        }
      } catch (_0x383665) {}
    }
    let _0x35dfec = localStorage.getItem("device_fingerprint");
    if (!_0x35dfec) {
      _0x35dfec = "web_" + Math.random().toString(36).substr(2, 16) + "_" + Date.now().toString(36);
      localStorage.setItem("device_fingerprint", _0x35dfec);
    }
    return _0x35dfec;
  }
  async function _0x451a34(_0xc0c9da) {
    const _0x1a4928 = _0x5818fb();
    if (!_0x1a4928.isPro) {
      return {
        allowed: false,
        reason: "not_pro"
      };
    }
    if (_0x1a4928.features && _0x1a4928.features.length > 0) {
      if (!_0x1a4928.features.includes(_0xc0c9da)) {
        return {
          allowed: false,
          reason: "feature_not_included"
        };
      }
    }
    return {
      allowed: true
    };
  }
  function _0x1f567c() {
    _0x221699.cachedResult = null;
    _0x221699.lastVerifyTime = 0;
    _0x221699.offlineMode = false;
    try {
      localStorage.removeItem("proguard_cache");
    } catch (_0x17d0d4) {}
    console.log("[ProGuard] 缓存已清除");
  }
  function _0x48034b() {
    return {
      initialized: _0x221699.initialized,
      hasCachedResult: !!_0x221699.cachedResult,
      isPro: _0x221699.cachedResult?.isPro || false,
      offlineMode: _0x221699.offlineMode,
      lastVerifyTime: _0x221699.lastVerifyTime,
      lastServerContact: _0x221699.lastServerContact
    };
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => _0x17e5de());
  } else {
    setTimeout(_0x17e5de, 100);
  }
  return {
    init: _0x17e5de,
    isInitialized: _0x125029,
    getCachedProStatus: _0x5818fb,
    refreshProStatus: _0x5d65f6,
    checkFeature: _0x451a34,
    clearCache: _0x1f567c,
    getStatus: _0x48034b
  };
})();
window.ProGuard = ProGuard;
console.log("[ProGuard] ✓ 模块加载完成");
const ProStatusUI = (() => {
  'use strict';

  const _0x447a92 = {
    AUTO_HIDE_MS: 8000,
    INDICATOR_DELAY_MS: 3000,
    GRACE_WARNING_HOURS: [24, 12, 6, 2, 1]
  };
  const _0x29ad04 = {
    initialized: false,
    statusBarVisible: false,
    indicatorVisible: false,
    graceCountdownVisible: false,
    hideTimer: null,
    graceTimer: null
  };
  let _0x5bb94e = null;
  let _0x5e4b16 = null;
  let _0x559702 = null;
  function _0xec62e8() {
    if (_0x29ad04.initialized) {
      return;
    }
    console.log("[ProStatusUI] 初始化PRO状态UI...");
    _0x108615();
    _0x31a789();
    _0x1818ed();
    _0x30aecc();
    setTimeout(_0x76929, 2000);
    _0x29ad04.initialized = true;
    console.log("[ProStatusUI] ✓ PRO状态UI已就绪");
  }
  function _0x108615() {
    if (document.getElementById("pro-status-bar")) {
      return;
    }
    _0x5bb94e = document.createElement("div");
    _0x5bb94e.id = "pro-status-bar";
    _0x5bb94e.className = "pro-status-bar";
    const _0x5ba6cf = "\n            <span class=\"status-icon\"></span>\n            <span class=\"status-text\"></span>\n            <button class=\"status-action\" style=\"display:none;\"></button>\n            <button class=\"status-close\">✕</button>\n        ";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5bb94e, _0x5ba6cf, "set", "G_CINEMA_V10")) {
      _0x5bb94e.innerHTML = _0x5ba6cf;
    }
    _0x5bb94e.querySelector(".status-close").addEventListener("click", _0x5a8195 => {
      _0x5a8195.stopPropagation();
      _0x39d071();
    });
    document.body.appendChild(_0x5bb94e);
  }
  function _0x31a789() {
    if (document.getElementById("pro-status-indicator")) {
      return;
    }
    _0x5e4b16 = document.createElement("div");
    _0x5e4b16.id = "pro-status-indicator";
    _0x5e4b16.className = "pro-status-indicator";
    const _0x55e2f2 = "\n            <span class=\"indicator-dot\"></span>\n            <span class=\"indicator-text\">PRO</span>\n        ";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x5e4b16, _0x55e2f2, "set", "G_CINEMA_V10")) {
      _0x5e4b16.innerHTML = _0x55e2f2;
    }
    _0x5e4b16.addEventListener("click", () => {
      _0x189008();
    });
    document.body.appendChild(_0x5e4b16);
  }
  function _0x1818ed() {
    if (document.getElementById("pro-grace-countdown")) {
      return;
    }
    _0x559702 = document.createElement("div");
    _0x559702.id = "pro-grace-countdown";
    _0x559702.className = "pro-grace-countdown";
    const _0x21435f = "\n            <div class=\"countdown-title\">⚠️ 离线宽限期</div>\n            <div class=\"countdown-time\">--:--:--</div>\n            <div class=\"countdown-hint\">请尽快联网验证</div>\n        ";
    if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x559702, _0x21435f, "set", "G_CINEMA_V10")) {
      _0x559702.innerHTML = _0x21435f;
    }
    document.body.appendChild(_0x559702);
  }
  function _0x30aecc() {
    if (window.ipcRenderer) {
      window.ipcRenderer.on("pro-token-refresh-failed", _0x115bcc => {
        _0x199dba("warning", "⚠️", "登录状态已过期，请重新登录", "重新登录", () => {
          if (typeof CinemaV10 !== "undefined" && CinemaV10.showLoginLayer) {
            CinemaV10.showLoginLayer();
          }
        });
      });
      window.ipcRenderer.on("pro-offline-grace-warning", _0x1cc878 => {
        if (_0x1cc878 && _0x1cc878.remainingMs) {
          _0x16da3c(_0x1cc878.remainingMs);
        }
      });
      window.ipcRenderer.on("pro-status-changed", _0x456606 => {
        _0x31685e(_0x456606);
      });
    }
  }
  function _0x76929() {
    if (typeof window.ProGuard !== "undefined" && window.ProGuard.isInitialized && window.ProGuard.isInitialized()) {
      const _0x22a996 = window.ProGuard.getCachedProStatus();
      if (_0x22a996.verified && _0x22a996.isPro) {
        _0x31685e({
          isPro: true,
          offlineGrace: _0x22a996.offlineGrace
        });
        if (_0x22a996.offlineGrace) {
          _0x199dba("warning", "⚠️", "当前处于离线模式，部分功能可能受限", "了解详情", () => {
            _0x189008();
          });
        }
      } else if (!_0x22a996.verified) {
        console.log("[ProStatusUI] PRO状态未验证，使用本地缓存");
      }
    }
  }
  function _0x199dba(_0x4d220b, _0x2f47ee, _0x11c55a, _0x5ef405, _0x56a7fe) {
    if (!_0x5bb94e) {
      return;
    }
    if (_0x29ad04.hideTimer) {
      clearTimeout(_0x29ad04.hideTimer);
    }
    _0x5bb94e.className = "pro-status-bar " + _0x4d220b;
    _0x5bb94e.querySelector(".status-icon").textContent = _0x2f47ee;
    _0x5bb94e.querySelector(".status-text").textContent = _0x11c55a;
    const _0x37051b = _0x5bb94e.querySelector(".status-action");
    if (_0x5ef405 && _0x56a7fe) {
      _0x37051b.textContent = _0x5ef405;
      _0x37051b.style.display = "";
      _0x37051b.onclick = _0x1ad282 => {
        _0x1ad282.stopPropagation();
        _0x56a7fe();
        _0x39d071();
      };
    } else {
      _0x37051b.style.display = "none";
    }
    _0x5bb94e.classList.add("visible");
    _0x29ad04.statusBarVisible = true;
    _0x29ad04.hideTimer = setTimeout(() => {
      _0x39d071();
    }, _0x447a92.AUTO_HIDE_MS);
  }
  function _0x39d071() {
    if (!_0x5bb94e) {
      return;
    }
    _0x5bb94e.classList.remove("visible");
    _0x29ad04.statusBarVisible = false;
    if (_0x29ad04.hideTimer) {
      clearTimeout(_0x29ad04.hideTimer);
      _0x29ad04.hideTimer = null;
    }
  }
  function _0x31685e(_0x4d9fd1) {
    if (!_0x5e4b16) {
      return;
    }
    const _0x1a4f6f = _0x5e4b16.querySelector(".indicator-dot");
    const _0x5c2e57 = _0x5e4b16.querySelector(".indicator-text");
    if (_0x4d9fd1.isPro) {
      if (_0x4d9fd1.offlineGrace) {
        _0x1a4f6f.className = "indicator-dot warning";
        _0x5c2e57.textContent = "PRO (离线)";
      } else {
        _0x1a4f6f.className = "indicator-dot";
        _0x5c2e57.textContent = "PRO";
      }
      _0x3e5cc7();
    } else {
      _0x1a4f6f.className = "indicator-dot offline";
      _0x5c2e57.textContent = "免费版";
      _0x165fd0();
    }
  }
  function _0x3e5cc7() {
    if (!_0x5e4b16) {
      return;
    }
    setTimeout(() => {
      _0x5e4b16.classList.add("visible");
      _0x29ad04.indicatorVisible = true;
    }, _0x447a92.INDICATOR_DELAY_MS);
  }
  function _0x165fd0() {
    if (!_0x5e4b16) {
      return;
    }
    _0x5e4b16.classList.remove("visible");
    _0x29ad04.indicatorVisible = false;
  }
  function _0x16da3c(_0x350303) {
    if (!_0x559702) {
      return;
    }
    if (_0x29ad04.graceTimer) {
      clearInterval(_0x29ad04.graceTimer);
    }
    let _0x408e55 = _0x350303;
    const _0x2f301b = () => {
      if (_0x408e55 <= 0) {
        _0x2fe67e();
        _0x199dba("error", "❌", "离线宽限期已结束，请联网验证", "重新验证", () => {
          if (window.ProGuard && window.ProGuard.refreshProStatus) {
            window.ProGuard.refreshProStatus();
          }
        });
        return;
      }
      const _0x368025 = Math.floor(_0x408e55 / 3600000);
      const _0xbd97f4 = Math.floor(_0x408e55 % 3600000 / 60000);
      const _0x1bf453 = Math.floor(_0x408e55 % 60000 / 1000);
      const _0x30ed16 = _0x368025.toString().padStart(2, "0") + ":" + _0xbd97f4.toString().padStart(2, "0") + ":" + _0x1bf453.toString().padStart(2, "0");
      _0x559702.querySelector(".countdown-time").textContent = _0x30ed16;
      _0x408e55 -= 1000;
    };
    _0x2f301b();
    _0x559702.classList.add("visible");
    _0x29ad04.graceCountdownVisible = true;
    _0x29ad04.graceTimer = setInterval(_0x2f301b, 1000);
  }
  function _0x2fe67e() {
    if (!_0x559702) {
      return;
    }
    _0x559702.classList.remove("visible");
    _0x29ad04.graceCountdownVisible = false;
    if (_0x29ad04.graceTimer) {
      clearInterval(_0x29ad04.graceTimer);
      _0x29ad04.graceTimer = null;
    }
  }
  function _0x189008() {
    let _0x1b5ec7 = "";
    if (typeof window.ProGuard !== "undefined" && window.ProGuard.getStatus) {
      const _0x5822e9 = window.ProGuard.getStatus();
      if (_0x5822e9.isPro) {
        _0x1b5ec7 = "🎉 您当前是 PRO 会员\n";
        if (_0x5822e9.offlineMode) {
          _0x1b5ec7 += "⚠️ 当前处于离线模式\n";
          _0x1b5ec7 += "💡 请尽快联网验证以确保服务正常";
        } else {
          _0x1b5ec7 += "✓ 所有 PRO 功能已解锁";
        }
      } else {
        _0x1b5ec7 = "您当前是免费用户\n";
        _0x1b5ec7 += "升级 PRO 解锁更多功能";
      }
    } else {
      _0x1b5ec7 = "PRO 状态检查中...";
    }
    if (typeof showToast === "function") {
      showToast(_0x1b5ec7, "📊");
    } else {
      console.log("[ProStatusUI]", _0x1b5ec7);
    }
  }
  function _0x503b09(_0x42ab0b) {
    _0x199dba("info", "🔒", "「" + _0x42ab0b + "」是 PRO 专属功能", "了解 PRO", () => {
      if (typeof showToast === "function") {
        showToast("升级 PRO 解锁更多高级功能", "👑");
      }
    });
  }
  function _0x5a8fcc(_0x3e216c) {
    _0x199dba("success", "✓", _0x3e216c);
  }
  function _0x39e3a9(_0x5332d6, _0x3982ce, _0x76e55b) {
    _0x199dba("warning", "⚠️", _0x5332d6, _0x3982ce, _0x76e55b);
  }
  function _0x12b135(_0x12447a, _0x40fc38, _0x18d1b2) {
    _0x199dba("error", "❌", _0x12447a, _0x40fc38, _0x18d1b2);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => _0xec62e8());
  } else {
    setTimeout(_0xec62e8, 500);
  }
  return {
    init: _0xec62e8,
    showStatusBar: _0x199dba,
    hideStatusBar: _0x39d071,
    showFeatureLocked: _0x503b09,
    showSuccess: _0x5a8fcc,
    showWarning: _0x39e3a9,
    showError: _0x12b135,
    showGraceCountdown: _0x16da3c,
    hideGraceCountdown: _0x2fe67e,
    updateIndicator: _0x31685e,
    showIndicator: _0x3e5cc7,
    hideIndicator: _0x165fd0
  };
})();
window.ProStatusUI = ProStatusUI;
window.polarisHandleProGate = function (_0x4a25fe) {
  try {
    var _0x386e6b = String(_0x4a25fe && (_0x4a25fe.message || _0x4a25fe.msg) || _0x4a25fe || "");
    if (_0x386e6b.indexOf("[PRO]") !== 0) {
      return false;
    }
    var _0x552952 = _0x386e6b.replace(/^\[PRO\]\s*/, "").trim() || "该功能为 PRO 专属";
    function _0x250b13() {
      try {
        if (typeof CinemaV10 !== "undefined" && typeof CinemaV10.toggleRecharge === "function") {
          if (!CinemaV10.state || !CinemaV10.state.isLoggedIn) {
            if (typeof CinemaV10.toggleLogin === "function") {
              CinemaV10.toggleLogin();
              return;
            }
          }
          CinemaV10.toggleRecharge();
        }
      } catch (_0x468a5e) {
        console.warn("[ProGate] 打开充值页失败:", _0x468a5e && _0x468a5e.message);
      }
    }
    if (window.ProStatusUI && typeof window.ProStatusUI.showStatusBar === "function") {
      window.ProStatusUI.showStatusBar("info", "🔒", _0x552952, "了解 PRO", _0x250b13);
    } else if (typeof showToast === "function") {
      showToast(_0x552952, "🔒");
    } else {
      console.log("[ProGate]", _0x552952);
    }
    return true;
  } catch (_0x39d7c9) {
    return false;
  }
};
console.log("[ProStatusUI] ✓ 模块加载完成");
const DataIntegrity = (() => {
  'use strict';

  const _0x44642c = {
    initialized: false,
    lastCheckTime: 0,
    cachedStatus: null
  };
  const _0x130f1f = {
    CHECK_INTERVAL_MS: 300000,
    CACHE_TTL_MS: 60000
  };
  async function _0x183adb() {
    if (_0x44642c.initialized) {
      return true;
    }
    console.log("[DataIntegrity] 初始化前端数据完整性模块...");
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integrityInit) {
      try {
        const _0x438e15 = await window.electronAPI.proGuard.integrityInit();
        if (_0x438e15 && _0x438e15.success) {
          _0x44642c.initialized = true;
          console.log("[DataIntegrity] ✓ 数据完整性模块已初始化");
          return true;
        }
      } catch (_0x4d6ace) {
        console.log("[DataIntegrity] 初始化失败:", _0x4d6ace.message);
      }
    }
    console.log("[DataIntegrity] 使用本地校验模式");
    _0x44642c.initialized = true;
    return true;
  }
  async function _0x3daba5(_0x4e0932) {
    if (!_0x44642c.initialized) {
      await _0x183adb();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integritySign) {
      try {
        return await window.electronAPI.proGuard.integritySign(_0x4e0932);
      } catch (_0x415fcd) {
        console.error("[DataIntegrity] 签名失败:", _0x415fcd.message);
        return {
          success: false,
          error: _0x415fcd.message
        };
      }
    }
    return {
      success: true,
      data: {
        data: _0x4e0932,
        timestamp: Date.now(),
        checksum: _0x4ffc67(_0x4e0932)
      }
    };
  }
  async function _0x41943e(_0x370203) {
    if (!_0x44642c.initialized) {
      await _0x183adb();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integrityVerify) {
      try {
        return await window.electronAPI.proGuard.integrityVerify(_0x370203);
      } catch (_0xc341c7) {
        console.error("[DataIntegrity] 验证失败:", _0xc341c7.message);
        return {
          success: false,
          valid: false,
          error: _0xc341c7.message
        };
      }
    }
    if (_0x370203 && _0x370203.data && _0x370203.checksum) {
      const _0x5ebb85 = _0x4ffc67(_0x370203.data);
      const _0x30cdcb = _0x5ebb85 === _0x370203.checksum;
      return {
        success: true,
        valid: _0x30cdcb,
        data: _0x370203.data
      };
    }
    return {
      success: false,
      valid: false,
      error: "invalid_format"
    };
  }
  async function _0x4da8d7(_0x475aa4) {
    if (!_0x44642c.initialized) {
      await _0x183adb();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integritySignStatus) {
      try {
        return await window.electronAPI.proGuard.integritySignStatus(_0x475aa4);
      } catch (_0x6b55f0) {
        console.error("[DataIntegrity] PRO状态签名失败:", _0x6b55f0.message);
        return {
          success: false,
          error: _0x6b55f0.message
        };
      }
    }
    return _0x3daba5(_0x475aa4);
  }
  async function _0x2c65ac(_0x3365cf) {
    if (!_0x44642c.initialized) {
      await _0x183adb();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integrityVerifyStatus) {
      try {
        return await window.electronAPI.proGuard.integrityVerifyStatus(_0x3365cf);
      } catch (_0x4a3bff) {
        console.error("[DataIntegrity] PRO状态验证失败:", _0x4a3bff.message);
        return {
          success: false,
          valid: false,
          error: _0x4a3bff.message
        };
      }
    }
    return _0x41943e(_0x3365cf);
  }
  async function _0x2a8152(_0xada7f3) {
    if (!_0x44642c.initialized) {
      await _0x183adb();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integrityChecksum) {
      try {
        const _0x54c726 = await window.electronAPI.proGuard.integrityChecksum(_0xada7f3);
        if (_0x54c726 && _0x54c726.success) {
          return _0x54c726.checksum;
        }
      } catch (_0x3b8953) {
        console.error("[DataIntegrity] 生成校验和失败:", _0x3b8953.message);
      }
    }
    return _0x4ffc67(_0xada7f3);
  }
  async function _0x307ee5(_0x3788b9, _0x44119f) {
    if (!_0x44642c.initialized) {
      await _0x183adb();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integrityVerifyChecksum) {
      try {
        const _0x2037dd = await window.electronAPI.proGuard.integrityVerifyChecksum(_0x3788b9, _0x44119f);
        return _0x2037dd && _0x2037dd.success && _0x2037dd.valid;
      } catch (_0x4a0b63) {
        console.error("[DataIntegrity] 验证校验和失败:", _0x4a0b63.message);
      }
    }
    return _0x4ffc67(_0x3788b9) === _0x44119f;
  }
  function _0x4ffc67(_0x5c924b) {
    try {
      const _0x31f779 = typeof _0x5c924b === "string" ? _0x5c924b : JSON.stringify(_0x5c924b);
      let _0x1dfb3f = 0;
      for (let _0x325dbe = 0; _0x325dbe < _0x31f779.length; _0x325dbe++) {
        const _0x3fd4e6 = _0x31f779.charCodeAt(_0x325dbe);
        _0x1dfb3f = (_0x1dfb3f << 5) - _0x1dfb3f + _0x3fd4e6;
        _0x1dfb3f = _0x1dfb3f & _0x1dfb3f;
      }
      return Math.abs(_0x1dfb3f).toString(16).padStart(8, "0");
    } catch (_0x4b5366) {
      return "00000000";
    }
  }
  async function _0xa2774c() {
    const _0x3d92c4 = Date.now();
    if (_0x44642c.cachedStatus && _0x3d92c4 - _0x44642c.lastCheckTime < _0x130f1f.CACHE_TTL_MS) {
      return _0x44642c.cachedStatus;
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.integrityStatus) {
      try {
        const _0x579095 = await window.electronAPI.proGuard.integrityStatus();
        if (_0x579095 && _0x579095.success) {
          _0x44642c.cachedStatus = {
            initialized: _0x579095.initialized,
            version: _0x579095.version,
            algorithm: _0x579095.algorithm,
            mode: "native"
          };
          _0x44642c.lastCheckTime = _0x3d92c4;
          return _0x44642c.cachedStatus;
        }
      } catch (_0x2d6b05) {
        console.error("[DataIntegrity] 获取状态失败:", _0x2d6b05.message);
      }
    }
    return {
      initialized: _0x44642c.initialized,
      version: 1,
      algorithm: "simple",
      mode: "fallback"
    };
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(_0x183adb, 1000));
  } else {
    setTimeout(_0x183adb, 1000);
  }
  return {
    init: _0x183adb,
    sign: _0x3daba5,
    verify: _0x41943e,
    signProStatus: _0x4da8d7,
    verifyProStatus: _0x2c65ac,
    generateChecksum: _0x2a8152,
    verifyChecksum: _0x307ee5,
    getStatus: _0xa2774c
  };
})();
window.DataIntegrity = DataIntegrity;
console.log("[DataIntegrity] ✓ 模块加载完成");
const TamperGuard = (() => {
  'use strict';

  const _0x2b13e1 = {
    initialized: false,
    monitoring: false,
    lastCheckTime: 0,
    lastCheckResult: null,
    anomalyCount: 0
  };
  const _0x3e60d5 = {
    CHECK_INTERVAL_MS: 60000,
    ANOMALY_THRESHOLD: 3
  };
  let _0x55497e = null;
  async function _0x33b067() {
    if (_0x2b13e1.initialized) {
      return true;
    }
    console.log("[TamperGuard] 初始化前端防篡改检测模块...");
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.tamperInit) {
      try {
        const _0x54a80f = await window.electronAPI.proGuard.tamperInit();
        if (_0x54a80f && _0x54a80f.success) {
          _0x2b13e1.initialized = true;
          if (window.electronAPI.proGuard.onTamperDetected) {
            window.electronAPI.proGuard.onTamperDetected(_0x16fa81 => {
              _0x319d2a(_0x16fa81);
            });
          }
          console.log("[TamperGuard] ✓ 防篡改检测模块已初始化");
          return true;
        }
      } catch (_0x51b932) {
        console.log("[TamperGuard] 初始化失败:", _0x51b932.message);
      }
    }
    console.log("[TamperGuard] 使用本地检测模式");
    _0x2b13e1.initialized = true;
    return true;
  }
  async function _0x451243() {
    if (!_0x2b13e1.initialized) {
      await _0x33b067();
    }
    if (_0x2b13e1.monitoring) {
      return;
    }
    console.log("[TamperGuard] 启动防篡改监控...");
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.tamperStart) {
      try {
        await window.electronAPI.proGuard.tamperStart();
      } catch (_0x3904ae) {
        console.log("[TamperGuard] 启动主进程检测失败:", _0x3904ae.message);
      }
    }
    _0x55497e = setInterval(() => {
      _0x595126();
    }, _0x3e60d5.CHECK_INTERVAL_MS);
    _0x2b13e1.monitoring = true;
    console.log("[TamperGuard] ✓ 防篡改监控已启动");
  }
  async function _0x2172b1() {
    if (!_0x2b13e1.monitoring) {
      return;
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.tamperStop) {
      try {
        await window.electronAPI.proGuard.tamperStop();
      } catch (_0x5420f9) {
        console.log("[TamperGuard] 停止主进程检测失败:", _0x5420f9.message);
      }
    }
    if (_0x55497e) {
      clearInterval(_0x55497e);
      _0x55497e = null;
    }
    _0x2b13e1.monitoring = false;
    console.log("[TamperGuard] 防篡改监控已停止");
  }
  function _0x595126() {
    const _0x33cc5a = {
      timestamp: Date.now(),
      checks: {},
      anomalies: []
    };
    _0x33cc5a.checks.globalObjects = _0x388bbe();
    if (!_0x33cc5a.checks.globalObjects.passed) {
      _0x33cc5a.anomalies.push(..._0x33cc5a.checks.globalObjects.issues);
    }
    _0x33cc5a.checks.localStorage = _0x239a2b();
    if (!_0x33cc5a.checks.localStorage.passed) {
      _0x33cc5a.anomalies.push(..._0x33cc5a.checks.localStorage.issues);
    }
    _0x33cc5a.checks.console = _0x1cf6fa();
    if (!_0x33cc5a.checks.console.passed) {
      _0x33cc5a.anomalies.push(..._0x33cc5a.checks.console.issues);
    }
    _0x2b13e1.lastCheckTime = Date.now();
    _0x2b13e1.lastCheckResult = _0x33cc5a;
    if (_0x33cc5a.anomalies.length > 0) {
      _0x2b13e1.anomalyCount++;
      console.warn("[TamperGuard] 检测到异常:", _0x33cc5a.anomalies);
      if (_0x2b13e1.anomalyCount >= _0x3e60d5.ANOMALY_THRESHOLD) {
        _0x319d2a({
          type: "frontend_tamper",
          anomalies: _0x33cc5a.anomalies,
          count: _0x2b13e1.anomalyCount
        });
      }
    } else {
      _0x2b13e1.anomalyCount = Math.max(0, _0x2b13e1.anomalyCount - 1);
    }
    return _0x33cc5a;
  }
  function _0x388bbe() {
    const _0x4f4531 = {
      passed: true,
      issues: []
    };
    if (typeof window.ProGuard === "undefined") {
      _0x4f4531.issues.push({
        type: "missing_object",
        name: "ProGuard"
      });
    } else if (typeof window.ProGuard.getCachedProStatus !== "function") {
      _0x4f4531.passed = false;
      _0x4f4531.issues.push({
        type: "modified_object",
        name: "ProGuard"
      });
    }
    if (typeof window.VIP !== "undefined") {
      if (typeof window.VIP.isProActive !== "function") {
        _0x4f4531.passed = false;
        _0x4f4531.issues.push({
          type: "modified_object",
          name: "VIP"
        });
      }
    }
    if (typeof window.CinemaV10 !== "undefined") {
      if (typeof window.CinemaV10.isPro !== "function") {
        _0x4f4531.passed = false;
        _0x4f4531.issues.push({
          type: "modified_object",
          name: "CinemaV10"
        });
      }
    }
    return _0x4f4531;
  }
  function _0x239a2b() {
    const _0xd4471d = {
      passed: true,
      issues: []
    };
    try {
      const _0x151ae4 = "_tamper_test_" + Date.now();
      localStorage.setItem(_0x151ae4, "test");
      const _0x205566 = localStorage.getItem(_0x151ae4);
      localStorage.removeItem(_0x151ae4);
      if (_0x205566 !== "test") {
        _0xd4471d.passed = false;
        _0xd4471d.issues.push({
          type: "localStorage_modified"
        });
      }
    } catch (_0x2e084b) {
      _0xd4471d.issues.push({
        type: "localStorage_unavailable",
        error: _0x2e084b.message
      });
    }
    return _0xd4471d;
  }
  function _0x1cf6fa() {
    const _0x3d56d9 = {
      passed: true,
      issues: []
    };
    try {
      const _0x55228b = console.log.toString();
      if (!_0x55228b.includes("[native code]") && !_0x55228b.includes("function log()")) {
        _0x3d56d9.issues.push({
          type: "console_suspicious"
        });
      }
    } catch (_0x2ee36e) {
      _0x3d56d9.issues.push({
        type: "console_check_error",
        error: _0x2ee36e.message
      });
    }
    return _0x3d56d9;
  }
  function _0x319d2a(_0x30a822) {
    console.error("[TamperGuard] ⚠️ 检测到篡改行为:", _0x30a822);
    if (typeof window.ProStatusUI !== "undefined" && window.ProStatusUI.showError) {
      window.ProStatusUI.showError("检测到安全异常，部分功能可能受限", "了解详情", () => {
        if (typeof showToast === "function") {
          showToast("请确保使用官方版本的播放器", "⚠️");
        }
      });
    }
  }
  async function _0x559382() {
    const _0x5740b7 = _0x595126();
    let _0x350784 = null;
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.tamperCheck) {
      try {
        _0x350784 = await window.electronAPI.proGuard.tamperCheck();
      } catch (_0x3acf8b) {
        console.error("[TamperGuard] 主进程检测失败:", _0x3acf8b.message);
      }
    }
    return {
      frontend: _0x5740b7,
      backend: _0x350784
    };
  }
  async function _0x5d0856() {
    let _0x46e3f3 = null;
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.tamperStatus) {
      try {
        _0x46e3f3 = await window.electronAPI.proGuard.tamperStatus();
      } catch (_0x5b00cd) {
        console.error("[TamperGuard] 获取主进程状态失败:", _0x5b00cd.message);
      }
    }
    return {
      frontend: {
        initialized: _0x2b13e1.initialized,
        monitoring: _0x2b13e1.monitoring,
        lastCheckTime: _0x2b13e1.lastCheckTime,
        anomalyCount: _0x2b13e1.anomalyCount
      },
      backend: _0x46e3f3
    };
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setTimeout(() => {
        _0x33b067().then(() => {
          setTimeout(_0x451243, 5000);
        });
      }, 2000);
    });
  } else {
    setTimeout(() => {
      _0x33b067().then(() => {
        setTimeout(_0x451243, 5000);
      });
    }, 2000);
  }
  return {
    init: _0x33b067,
    startMonitoring: _0x451243,
    stopMonitoring: _0x2172b1,
    runCheck: _0x559382,
    getStatus: _0x5d0856
  };
})();
window.TamperGuard = TamperGuard;
console.log("[TamperGuard] ✓ 模块加载完成");
const SecurityMonitor = (() => {
  'use strict';

  const _0x203615 = {
    initialized: false,
    serverUrl: null,
    lastStats: null
  };
  const _0x4d7074 = {
    PRO_STATUS_CHANGE: "pro_status_change",
    LOGIN_SUCCESS: "login_success",
    LOGIN_FAILED: "login_failed",
    TOKEN_REFRESH: "token_refresh",
    TOKEN_EXPIRED: "token_expired",
    TAMPER_DETECTED: "tamper_detected",
    INTEGRITY_FAILED: "integrity_failed",
    OFFLINE_GRACE: "offline_grace",
    FEATURE_ACCESS: "feature_access",
    SECURITY_ALERT: "security_alert"
  };
  async function _0x3419a7(_0x245123 = {}) {
    if (_0x203615.initialized) {
      return true;
    }
    console.log("[SecurityMonitor] 初始化前端安全监控模块...");
    _0x203615.serverUrl = _0x245123.serverUrl || null;
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.monitorInit) {
      try {
        const _0x21ee16 = await window.electronAPI.proGuard.monitorInit({
          serverUrl: _0x203615.serverUrl
        });
        if (_0x21ee16 && _0x21ee16.success) {
          _0x203615.initialized = true;
          console.log("[SecurityMonitor] ✓ 安全监控模块已初始化");
          return true;
        }
      } catch (_0x4f13c5) {
        console.log("[SecurityMonitor] 初始化失败:", _0x4f13c5.message);
      }
    }
    console.log("[SecurityMonitor] 使用本地监控模式");
    _0x203615.initialized = true;
    return true;
  }
  async function _0x567e85(_0x2a1b47, _0x50349c = {}) {
    if (!_0x203615.initialized) {
      await _0x3419a7();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.monitorLog) {
      try {
        return await window.electronAPI.proGuard.monitorLog(_0x2a1b47, _0x50349c);
      } catch (_0x131473) {
        console.error("[SecurityMonitor] 记录事件失败:", _0x131473.message);
        return {
          success: false,
          error: _0x131473.message
        };
      }
    }
    console.log("[SecurityMonitor] Event:", _0x2a1b47, _0x50349c);
    return {
      success: true,
      eventId: "local-" + Date.now()
    };
  }
  async function _0x5a7dab(_0x1e8c14, _0x2614cd, _0x3f9385) {
    if (!_0x203615.initialized) {
      await _0x3419a7();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.monitorLogStatus) {
      try {
        return await window.electronAPI.proGuard.monitorLogStatus(_0x1e8c14, _0x2614cd, _0x3f9385);
      } catch (_0x4ced9f) {
        console.error("[SecurityMonitor] 记录状态变更失败:", _0x4ced9f.message);
      }
    }
    return _0x567e85(_0x4d7074.PRO_STATUS_CHANGE, {
      oldStatus: _0x1e8c14,
      newStatus: _0x2614cd,
      reason: _0x3f9385
    });
  }
  async function _0x9dc702(_0x44611b, _0x1a1a27, _0x45ec10) {
    if (!_0x203615.initialized) {
      await _0x3419a7();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.monitorLogLogin) {
      try {
        return await window.electronAPI.proGuard.monitorLogLogin(_0x44611b, _0x1a1a27, _0x45ec10);
      } catch (_0x1c013e) {
        console.error("[SecurityMonitor] 记录登录事件失败:", _0x1c013e.message);
      }
    }
    const _0x25703e = _0x44611b ? _0x4d7074.LOGIN_SUCCESS : _0x4d7074.LOGIN_FAILED;
    return _0x567e85(_0x25703e, {
      userId: _0x1a1a27,
      reason: _0x45ec10
    });
  }
  async function _0x105259(_0x3574ba, _0x31ab38) {
    if (!_0x203615.initialized) {
      await _0x3419a7();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.monitorAlert) {
      try {
        return await window.electronAPI.proGuard.monitorAlert(_0x3574ba, _0x31ab38);
      } catch (_0x52d0ed) {
        console.error("[SecurityMonitor] 记录警报失败:", _0x52d0ed.message);
      }
    }
    return _0x567e85(_0x4d7074.SECURITY_ALERT, {
      alertType: _0x3574ba,
      details: _0x31ab38
    });
  }
  async function _0x22c410(_0x4c4516, _0x4578ba) {
    return _0x567e85(_0x4d7074.FEATURE_ACCESS, {
      featureId: _0x4c4516,
      allowed: _0x4578ba
    });
  }
  async function _0x272eff() {
    if (!_0x203615.initialized) {
      await _0x3419a7();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.monitorStats) {
      try {
        const _0x362200 = await window.electronAPI.proGuard.monitorStats();
        if (_0x362200 && _0x362200.success) {
          _0x203615.lastStats = _0x362200;
          return _0x362200;
        }
      } catch (_0x3cc3bf) {
        console.error("[SecurityMonitor] 获取统计信息失败:", _0x3cc3bf.message);
      }
    }
    return _0x203615.lastStats || {
      success: false,
      error: "not_available"
    };
  }
  async function _0x352575(_0x267b8e = 50) {
    if (!_0x203615.initialized) {
      await _0x3419a7();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.monitorRecent) {
      try {
        const _0x30eb95 = await window.electronAPI.proGuard.monitorRecent(_0x267b8e);
        if (_0x30eb95 && _0x30eb95.success) {
          return _0x30eb95.events || [];
        }
      } catch (_0x67c612) {
        console.error("[SecurityMonitor] 获取日志失败:", _0x67c612.message);
      }
    }
    return [];
  }
  async function _0x4b8a5e() {
    if (!_0x203615.initialized) {
      await _0x3419a7();
    }
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.monitorClear) {
      try {
        return await window.electronAPI.proGuard.monitorClear();
      } catch (_0x2e458d) {
        console.error("[SecurityMonitor] 清除日志失败:", _0x2e458d.message);
      }
    }
    return {
      success: false,
      error: "not_available"
    };
  }
  async function _0x48093b(_0x1fd844) {
    _0x203615.serverUrl = _0x1fd844;
    if (window.electronAPI && window.electronAPI.proGuard && window.electronAPI.proGuard.monitorSetServer) {
      try {
        return await window.electronAPI.proGuard.monitorSetServer(_0x1fd844);
      } catch (_0x21d3ba) {
        console.error("[SecurityMonitor] 设置服务器失败:", _0x21d3ba.message);
      }
    }
    return {
      success: false,
      error: "not_available"
    };
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setTimeout(_0x3419a7, 3000);
    });
  } else {
    setTimeout(_0x3419a7, 3000);
  }
  return {
    init: _0x3419a7,
    logEvent: _0x567e85,
    logProStatusChange: _0x5a7dab,
    logLogin: _0x9dc702,
    logSecurityAlert: _0x105259,
    logFeatureAccess: _0x22c410,
    getStats: _0x272eff,
    getRecentEvents: _0x352575,
    clearLogs: _0x4b8a5e,
    setServerUrl: _0x48093b,
    EVENT_TYPES: _0x4d7074
  };
})();
window.SecurityMonitor = SecurityMonitor;
console.log("[SecurityMonitor] ✓ 模块加载完成");
const ProSystemInit = (() => {
  'use strict';

  const _0x44a17d = {
    initialized: false,
    modules: {
      proGuard: false,
      proStatusUI: false,
      dataIntegrity: false,
      tamperGuard: false,
      securityMonitor: false
    },
    errors: [],
    initTime: 0,
    systemReady: false
  };
  const _0x142e31 = {
    INIT_TIMEOUT_MS: 10000,
    MAX_RETRIES: 3,
    RETRY_INTERVAL_MS: 1000
  };
  async function _0x150721() {
    if (_0x44a17d.initialized) {
      return _0x20ad14();
    }
    console.log("[ProSystemInit] 开始初始化 PRO 安全系统...");
    const _0x2a9828 = Date.now();
    if (window.ipcRenderer) {
      window.ipcRenderer.on("pro-system-ready", _0x598291 => {
        console.log("[ProSystemInit] 收到主进程就绪通知:", _0x598291);
        _0x44a17d.systemReady = true;
      });
    }
    await _0xb23f0d("proGuard", async () => {
      if (typeof window.ProGuard !== "undefined") {
        if (window.ProGuard.init) {
          await window.ProGuard.init();
        }
        return true;
      }
      return false;
    });
    await _0xb23f0d("proStatusUI", async () => {
      if (typeof window.ProStatusUI !== "undefined") {
        if (window.ProStatusUI.init) {
          window.ProStatusUI.init();
        }
        return true;
      }
      return false;
    });
    await _0xb23f0d("dataIntegrity", async () => {
      if (typeof window.DataIntegrity !== "undefined") {
        if (window.DataIntegrity.init) {
          await window.DataIntegrity.init();
        }
        return true;
      }
      return false;
    });
    await _0xb23f0d("tamperGuard", async () => {
      if (typeof window.TamperGuard !== "undefined") {
        if (window.TamperGuard.init) {
          await window.TamperGuard.init();
        }
        return true;
      }
      return false;
    });
    await _0xb23f0d("securityMonitor", async () => {
      if (typeof window.SecurityMonitor !== "undefined") {
        if (window.SecurityMonitor.init) {
          await window.SecurityMonitor.init();
        }
        return true;
      }
      return false;
    });
    _0x44a17d.initTime = Date.now() - _0x2a9828;
    _0x44a17d.initialized = true;
    _0x4199c6();
    return _0x20ad14();
  }
  async function _0xb23f0d(_0x1adf3a, _0xc9c32, _0x5bb99b = 0) {
    try {
      const _0x482977 = await _0xc9c32();
      _0x44a17d.modules[_0x1adf3a] = _0x482977;
      if (_0x482977) {
        console.log("[ProSystemInit] ✓ " + _0x1adf3a + " 初始化成功");
      } else {
        console.log("[ProSystemInit] ⚠ " + _0x1adf3a + " 模块不可用（可选）");
      }
    } catch (_0x247556) {
      console.error("[ProSystemInit] ✗ " + _0x1adf3a + " 初始化失败:", _0x247556.message);
      _0x44a17d.errors.push({
        module: _0x1adf3a,
        error: _0x247556.message,
        time: Date.now()
      });
      if (_0x5bb99b < _0x142e31.MAX_RETRIES) {
        console.log("[ProSystemInit] 正在重试 " + _0x1adf3a + "... (" + (_0x5bb99b + 1) + "/" + _0x142e31.MAX_RETRIES + ")");
        await _0x5b217d(_0x142e31.RETRY_INTERVAL_MS);
        return _0xb23f0d(_0x1adf3a, _0xc9c32, _0x5bb99b + 1);
      }
      _0x44a17d.modules[_0x1adf3a] = false;
    }
  }
  function _0x5b217d(_0x1989e3) {
    return new Promise(_0x5620bb => setTimeout(_0x5620bb, _0x1989e3));
  }
  function _0x4199c6() {
    const _0x2f78d7 = Object.values(_0x44a17d.modules).filter(_0x2cc4c2 => _0x2cc4c2).length;
    const _0x5313c9 = Object.keys(_0x44a17d.modules).length;
    console.log("╔════════════════════════════════════════════════════════════╗");
    console.log("║           🔐 PRO 安全系统初始化报告                         ║");
    console.log("╠════════════════════════════════════════════════════════════╣");
    for (const [_0xc5b2d6, _0x3e8b9a] of Object.entries(_0x44a17d.modules)) {
      const _0x1d8199 = _0x3e8b9a ? "✓" : "⚠";
      const _0x11ff1f = _0x3e8b9a ? "已加载" : "未加载";
      console.log("║ " + _0x1d8199 + " " + _0xc5b2d6.padEnd(20) + " " + _0x11ff1f.padEnd(10) + "                  ║");
    }
    console.log("╠════════════════════════════════════════════════════════════╣");
    console.log("║ 加载模块: " + _0x2f78d7 + "/" + _0x5313c9 + "    耗时: " + _0x44a17d.initTime + "ms                           ║");
    if (_0x44a17d.errors.length === 0) {
      console.log("║ ✓ PRO 安全系统就绪                                          ║");
    } else {
      console.log("║ ⚠ " + _0x44a17d.errors.length + " 个模块初始化出错                                       ║");
    }
    console.log("╚════════════════════════════════════════════════════════════╝");
  }
  function _0x20ad14() {
    return {
      initialized: _0x44a17d.initialized,
      modules: {
        ..._0x44a17d.modules
      },
      errors: [..._0x44a17d.errors],
      initTime: _0x44a17d.initTime,
      systemReady: _0x44a17d.systemReady
    };
  }
  function _0x5e34b8(_0x4aefe2) {
    return _0x44a17d.modules[_0x4aefe2] === true;
  }
  function _0x397c64() {
    return Object.values(_0x44a17d.modules).filter(_0x1f2296 => _0x1f2296).length;
  }
  async function _0x5d1e48() {
    console.log("[ProSystemInit] 运行系统自检...");
    const _0x28e225 = [];
    if (_0x44a17d.modules.proGuard && window.ProGuard) {
      try {
        const _0x4aa161 = window.ProGuard.getCachedProStatus();
        _0x28e225.push({
          name: "ProGuard.getCachedProStatus",
          passed: true,
          result: _0x4aa161
        });
      } catch (_0x41b434) {
        _0x28e225.push({
          name: "ProGuard.getCachedProStatus",
          passed: false,
          error: _0x41b434.message
        });
      }
    }
    if (_0x44a17d.modules.dataIntegrity && window.DataIntegrity) {
      try {
        const _0x1241a5 = await window.DataIntegrity.getStatus();
        _0x28e225.push({
          name: "DataIntegrity.getStatus",
          passed: true,
          result: _0x1241a5
        });
      } catch (_0x3cdaf2) {
        _0x28e225.push({
          name: "DataIntegrity.getStatus",
          passed: false,
          error: _0x3cdaf2.message
        });
      }
    }
    if (_0x44a17d.modules.securityMonitor && window.SecurityMonitor) {
      try {
        const _0x75dcc = await window.SecurityMonitor.getStats();
        _0x28e225.push({
          name: "SecurityMonitor.getStats",
          passed: true,
          result: _0x75dcc
        });
      } catch (_0x2b484d) {
        _0x28e225.push({
          name: "SecurityMonitor.getStats",
          passed: false,
          error: _0x2b484d.message
        });
      }
    }
    const _0x13efcc = _0x28e225.filter(_0x13e55d => _0x13e55d.passed).length;
    console.log("[ProSystemInit] 自检完成: " + _0x13efcc + "/" + _0x28e225.length + " 测试通过");
    return {
      total: _0x28e225.length,
      passed: _0x13efcc,
      tests: _0x28e225
    };
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setTimeout(_0x150721, 500);
    });
  } else {
    setTimeout(_0x150721, 500);
  }
  return {
    init: _0x150721,
    getStatus: _0x20ad14,
    isModuleAvailable: _0x5e34b8,
    getLoadedModuleCount: _0x397c64,
    runSelfTest: _0x5d1e48
  };
})();
window.ProSystemInit = ProSystemInit;
console.log("[ProSystemInit] ✓ 模块加载完成");
window.UIChromeController = {
  _inited: false,
  shouldShow: function () {
    try {
      var _0x5410da = document.getElementById("homeScreen");
      var _0x305363 = document.getElementById("posterWallContainer");
      var _0x457a62 = removedBuiltinPlayback;
      var _0x24d926 = _0x5410da && !_0x5410da.classList.contains("hidden");
      var _0x1037ec = _0x305363 && _0x305363.classList.contains("active");
      var _0xcb777c = !!window._isMpvPlaying || !!window._mpvPlaying;
      var _0x28d6bc = false;
      if (_0x457a62) {
        try {
          _0x28d6bc = !!_0x457a62.currentSrc && !_0x457a62.paused;
        } catch (_0x323c5b) {
          _0x28d6bc = false;
        }
      }
      return _0x24d926 && !_0x1037ec && !_0xcb777c && !_0x28d6bc;
    } catch (_0x58a1df) {
      console.warn("[UIChrome] shouldShow 计算异常,默认隐藏:", _0x58a1df);
      return false;
    }
  },
  update: function () {
    try {
      var _0x83d09c = this.shouldShow();
      document.body.classList.toggle("chrome-hidden", !_0x83d09c);
    } catch (_0x1a41c2) {
      console.warn("[UIChrome] update 异常:", _0x1a41c2);
    }
  },
  init: function () {
    if (this._inited) {
      return;
    }
    this._inited = true;
    var _0x4c1303 = this;
    try {
      var _0x3e374e = document.getElementById("homeScreen");
      if (_0x3e374e && typeof MutationObserver !== "undefined") {
        var _0x5d2ed1 = new MutationObserver(function () {
          _0x4c1303.update();
        });
        _0x5d2ed1.observe(_0x3e374e, {
          attributes: true,
          attributeFilter: ["class"]
        });
      }
      var _0x520013 = document.getElementById("posterWallContainer");
      if (_0x520013 && typeof MutationObserver !== "undefined") {
        var _0x89c824 = new MutationObserver(function () {
          _0x4c1303.update();
        });
        _0x89c824.observe(_0x520013, {
          attributes: true,
          attributeFilter: ["class"]
        });
      }
      var _0x282adc = removedBuiltinPlayback;
      if (_0x282adc) {
        _0x282adc.addEventListener("play", function () {
          _0x4c1303.update();
        });
        _0x282adc.addEventListener("pause", function () {
          _0x4c1303.update();
        });
        _0x282adc.addEventListener("emptied", function () {
          _0x4c1303.update();
        });
        _0x282adc.addEventListener("ended", function () {
          _0x4c1303.update();
        });
      }
      _0x4c1303.update();
      console.log("[UIChrome] ✓ SSoT 控制器已初始化");
    } catch (_0x3c2607) {
      console.warn("[UIChrome] init 异常:", _0x3c2607);
    }
  }
};
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", function () {
    window.UIChromeController.init();
  });
} else {
  window.UIChromeController.init();
}