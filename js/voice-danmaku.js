/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/voice-danmaku.js
 * 全局导出: _voiceDanmakuPending, getAiFortressHeaders, VoiceDanmaku
 * IPC 命令: ai_chat_non_stream
 * DOM 锚点: #aiVoiceBtn, #voicePromptBar, #homeScreen, #posterWallContainer, #aiAssistantWrapper, #aiInput, #aiSendBtn, #voiceDanmakuContainer, #stage, #voiceMessageBubble, #voiceDanmakuStyles
 * 中文文案: [VoiceDanmaku] ✓ AudioContext 已初始化, 采样率:, [VoiceDanmaku] AudioContext 初始化失败:, 浏览器不支持麦克风访问, [VoiceDanmaku] ✓ 麦克风权限已获取, [VoiceDanmaku] 麦克风权限获取失败:, 请允许麦克风访问权限, 未检测到麦克风设备, 麦克风访问失败:, [VoiceDanmaku] 音频上下文或媒体流未初始化, [VoiceDanmaku] ✓ 音频采集已开始, [VoiceDanmaku] 音频采集启动失败:, [VoiceDanmaku] ✓ 音频采集已停止
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  const _0x39690e = {
    sampleRate: 16000,
    channels: 1,
    bitsPerSample: 16,
    frameSize: 1280,
    frameInterval: 40,
    hotkey: "KeyV",
    hotkeyModifier: "altKey",
    maxRecordTime: 60000,
    danmakuMaxLength: 25,
    danmakuDuration: 8000,
    danmakuTracks: 3,
    trackHeight: 44
  };
  const _0x2ae58b = {
    isEnabled: false,
    isRecording: false,
    isProcessing: false,
    audioContext: null,
    mediaStream: null,
    scriptProcessor: null,
    audioBuffers: [],
    currentText: "",
    finalText: "",
    volumeLevel: 0,
    trackUsage: [0, 0, 0],
    pendingBubble: null,
    hotkeyPressed: false,
    voiceWS: null,
    voiceWSConnecting: false,
    voiceWSReconnectTimer: null,
    voiceWSReconnectAttempts: 0,
    async initAudioContext() {
      if (this.audioContext) {
        return true;
      }
      try {
        const _0x167dc6 = window.AudioContext || window.webkitAudioContext;
        this.audioContext = new _0x167dc6({
          sampleRate: _0x39690e.sampleRate
        });
        console.log("[VoiceDanmaku] ✓ AudioContext 已初始化, 采样率:", this.audioContext.sampleRate);
        return true;
      } catch (_0x5811fa) {
        console.error("[VoiceDanmaku] AudioContext 初始化失败:", _0x5811fa);
        return false;
      }
    },
    async requestMicrophone() {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error("浏览器不支持麦克风访问");
        }
        this.mediaStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            sampleRate: _0x39690e.sampleRate,
            channelCount: _0x39690e.channels,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
        console.log("[VoiceDanmaku] ✓ 麦克风权限已获取");
        return true;
      } catch (_0x1fd8bb) {
        console.error("[VoiceDanmaku] 麦克风权限获取失败:", _0x1fd8bb);
        if (_0x1fd8bb.name === "NotAllowedError") {
          this.showError("请允许麦克风访问权限");
        } else if (_0x1fd8bb.name === "NotFoundError") {
          this.showError("未检测到麦克风设备");
        } else {
          this.showError("麦克风访问失败: " + _0x1fd8bb.message);
        }
        return false;
      }
    },
    async startCapture() {
      if (!this.audioContext || !this.mediaStream) {
        console.error("[VoiceDanmaku] 音频上下文或媒体流未初始化");
        return false;
      }
      try {
        if (this.audioContext.state === "suspended") {
          await this.audioContext.resume();
        }
        const _0x4cfd3f = this.audioContext.createMediaStreamSource(this.mediaStream);
        this.scriptProcessor = this.audioContext.createScriptProcessor(4096, 1, 1);
        this.scriptProcessor.onaudioprocess = _0x316881 => {
          if (!this.isRecording) {
            return;
          }
          const _0x5a6ef2 = _0x316881.inputBuffer.getChannelData(0);
          let _0x5924dd = 0;
          for (let _0x4bf358 = 0; _0x4bf358 < _0x5a6ef2.length; _0x4bf358++) {
            _0x5924dd += _0x5a6ef2[_0x4bf358] * _0x5a6ef2[_0x4bf358];
          }
          this.volumeLevel = Math.sqrt(_0x5924dd / _0x5a6ef2.length);
          this.updateWaveAnimation();
          const _0x423050 = this.float32ToPCM16(_0x5a6ef2);
          const _0x7cac58 = this.arrayBufferToBase64(_0x423050.buffer);
          this.sendAudioData(_0x7cac58);
        };
        _0x4cfd3f.connect(this.scriptProcessor);
        this.scriptProcessor.connect(this.audioContext.destination);
        console.log("[VoiceDanmaku] ✓ 音频采集已开始");
        return true;
      } catch (_0x336852) {
        console.error("[VoiceDanmaku] 音频采集启动失败:", _0x336852);
        return false;
      }
    },
    stopCapture() {
      if (this.scriptProcessor) {
        this.scriptProcessor.disconnect();
        this.scriptProcessor = null;
      }
      this.volumeLevel = 0;
      console.log("[VoiceDanmaku] ✓ 音频采集已停止");
    },
    float32ToPCM16(_0xa157e) {
      const _0x10855e = new Int16Array(_0xa157e.length);
      for (let _0x5324d2 = 0; _0x5324d2 < _0xa157e.length; _0x5324d2++) {
        const _0x4df3b4 = Math.max(-1, Math.min(1, _0xa157e[_0x5324d2]));
        _0x10855e[_0x5324d2] = _0x4df3b4 < 0 ? _0x4df3b4 * 32768 : _0x4df3b4 * 32767;
      }
      return _0x10855e;
    },
    arrayBufferToBase64(_0x47848a) {
      const _0x137765 = new Uint8Array(_0x47848a);
      let _0x1484bb = "";
      for (let _0x2e1b16 = 0; _0x2e1b16 < _0x137765.byteLength; _0x2e1b16++) {
        _0x1484bb += String.fromCharCode(_0x137765[_0x2e1b16]);
      }
      return btoa(_0x1484bb);
    },
    initVoiceWebSocket() {
      return new Promise((_0x25914a, _0x36b83a) => {
        if (this.voiceWS && this.voiceWS.readyState === WebSocket.OPEN) {
          console.log("[VoiceDanmaku] 语音WebSocket已连接");
          _0x25914a(true);
          return;
        }
        if (this.voiceWSConnecting) {
          console.log("[VoiceDanmaku] 语音WebSocket正在连接中...");
          const _0x20152a = setInterval(() => {
            if (this.voiceWS && this.voiceWS.readyState === WebSocket.OPEN) {
              clearInterval(_0x20152a);
              _0x25914a(true);
            } else if (!this.voiceWSConnecting) {
              clearInterval(_0x20152a);
              _0x36b83a(new Error("连接失败"));
            }
          }, 100);
          return;
        }
        this.voiceWSConnecting = true;
        let _0x582390;
        if (window.realtimeWS && window.realtimeWS.url) {
          _0x582390 = window.realtimeWS.url;
        } else {
          const _0x3f58c6 = window.API_BASE || "http://localhost:3000";
          const _0x526a1d = _0x3f58c6.startsWith("https") ? "wss:" : "ws:";
          const _0x2b8916 = _0x3f58c6.replace(/^https?:\/\//, "").replace(/\/+$/, "");
          _0x582390 = _0x526a1d + "//" + _0x2b8916 + "/ws/realtime";
        }
        console.log("[VoiceDanmaku] 正在建立语音WebSocket连接:", _0x582390);
        try {
          this.voiceWS = new WebSocket(_0x582390);
          this.voiceWS.onopen = () => {
            console.log("[VoiceDanmaku] ✓ 语音WebSocket连接成功");
            this.voiceWSConnecting = false;
            this.voiceWSReconnectAttempts = 0;
            const _0x376177 = window.getDeviceFingerprint ? window.getDeviceFingerprint() : "voice-client-" + Date.now();
            this.voiceWS.send(JSON.stringify({
              type: "register",
              device_id: _0x376177,
              client_type: "voice"
            }));
            _0x25914a(true);
          };
          this.voiceWS.onmessage = _0x26e7d7 => {
            try {
              const _0x157552 = JSON.parse(_0x26e7d7.data);
              if (_0x157552.type === "voice_ready") {
                this.onVoiceReady(_0x157552);
              } else if (_0x157552.type === "voice_result") {
                this.onVoiceResult(_0x157552);
              } else if (_0x157552.type === "voice_error") {
                this.onVoiceError(_0x157552);
              } else if (_0x157552.type === "registered") {
                console.log("[VoiceDanmaku] 设备已注册到语音服务");
              }
            } catch (_0x13e2db) {
              console.error("[VoiceDanmaku] 消息解析错误:", _0x13e2db);
            }
          };
          this.voiceWS.onerror = _0x37369b => {
            console.error("[VoiceDanmaku] 语音WebSocket错误:", _0x37369b);
            this.voiceWSConnecting = false;
            _0x36b83a(_0x37369b);
          };
          this.voiceWS.onclose = _0x410ab5 => {
            console.log("[VoiceDanmaku] 语音WebSocket已关闭:", _0x410ab5.code, _0x410ab5.reason);
            this.voiceWSConnecting = false;
            this.voiceWS = null;
            if (this.voiceWSReconnectAttempts < 3) {
              this.voiceWSReconnectAttempts++;
              console.log("[VoiceDanmaku] 将在3秒后尝试重连 (" + this.voiceWSReconnectAttempts + "/3)");
              this.voiceWSReconnectTimer = setTimeout(() => {
                this.initVoiceWebSocket().catch(() => {});
              }, 3000);
            }
          };
          setTimeout(() => {
            if (this.voiceWSConnecting) {
              this.voiceWSConnecting = false;
              if (this.voiceWS) {
                this.voiceWS.close();
                this.voiceWS = null;
              }
              _0x36b83a(new Error("连接超时"));
            }
          }, 10000);
        } catch (_0x25652e) {
          this.voiceWSConnecting = false;
          console.error("[VoiceDanmaku] 创建WebSocket失败:", _0x25652e);
          _0x36b83a(_0x25652e);
        }
      });
    },
    async getVoiceWebSocket() {
      if (this.voiceWS && this.voiceWS.readyState === WebSocket.OPEN) {
        return this.voiceWS;
      }
      await this.initVoiceWebSocket();
      return this.voiceWS;
    },
    sendVoiceStart() {
      const _0x5925ac = this.voiceWS || window.realtimeWS;
      if (!_0x5925ac || _0x5925ac.readyState !== WebSocket.OPEN) {
        console.error("[VoiceDanmaku] WebSocket 未连接");
        this.showError("服务器连接断开，请稍后重试");
        return false;
      }
      const _0x3f6bca = window.getDeviceFingerprint ? window.getDeviceFingerprint() : "unknown";
      console.log("[VoiceDanmaku] → 发送 voice_start, deviceId:", _0x3f6bca.substring(0, 16) + "...");
      console.log("[VoiceDanmaku] 使用", this.voiceWS ? "独立语音WebSocket" : "全局WebSocket", ", 状态:", _0x5925ac.readyState, "(1=OPEN)");
      try {
        _0x5925ac.send(JSON.stringify({
          type: "voice_start",
          device_id: _0x3f6bca,
          timestamp: Date.now()
        }));
        console.log("[VoiceDanmaku] ✓ voice_start 消息已发送");
        return true;
      } catch (_0x4b302d) {
        console.error("[VoiceDanmaku] ✗ voice_start 发送失败:", _0x4b302d);
        this.showError("发送失败: " + _0x4b302d.message);
        return false;
      }
    },
    sendAudioData(_0x26478c) {
      const _0xdf2b29 = this.voiceWS || window.realtimeWS;
      if (!_0xdf2b29 || _0xdf2b29.readyState !== WebSocket.OPEN) {
        return;
      }
      _0xdf2b29.send(JSON.stringify({
        type: "voice_data",
        audio: _0x26478c,
        timestamp: Date.now()
      }));
    },
    sendVoiceEnd() {
      const _0x5ad425 = this.voiceWS || window.realtimeWS;
      if (!_0x5ad425 || _0x5ad425.readyState !== WebSocket.OPEN) {
        return;
      }
      _0x5ad425.send(JSON.stringify({
        type: "voice_end",
        timestamp: Date.now()
      }));
      console.log("[VoiceDanmaku] → 发送 voice_end");
    },
    onVoiceReady(_0x544fb3) {
      console.log("[VoiceDanmaku] ← 语音识别已准备就绪:", _0x544fb3.provider);
      this.updatePromptText("正在聆听...");
    },
    onVoiceResult(_0x427737) {
      console.log("[VoiceDanmaku] ← 识别结果:", _0x427737.text, "最终:", _0x427737.isFinal);
      if (_0x427737.text) {
        if (!this.isRecording && this.isProcessing) {
          console.log("[VoiceDanmaku] 录音已停止且正在处理，忽略服务器返回的最终结果:", _0x427737.text);
          return;
        }
        this.currentText = _0x427737.text;
        this.updatePromptText(_0x427737.text);
        if ((_0x427737.isFinal || _0x427737.isEnd) && this.isRecording) {
          this.finalText = _0x427737.text;
          this.processVoiceInput(_0x427737.text);
        }
      }
    },
    onVoiceError(_0x390dfd) {
      console.error("[VoiceDanmaku] ← 语音识别错误:", _0x390dfd.error);
      var _0x1d9d3d = _0x390dfd.error.code || "";
      var _0x26862f = _0x390dfd.error.waitMs || 0;
      if (_0x1d9d3d === "cooldown" || _0x1d9d3d === "minute_limit") {
        this.isRecording = false;
        this.hotkeyPressed = false;
        var _0x1a7708 = document.getElementById("aiVoiceBtn");
        if (_0x1a7708) {
          _0x1a7708.classList.remove("recording");
        }
        if (this.recordTimeout) {
          clearTimeout(this.recordTimeout);
          this.recordTimeout = null;
        }
        this.stopCapture();
        this.showPromptBar();
        if (_0x26862f > 0) {
          var _0x5c169c = Math.ceil(_0x26862f / 1000);
          this.updatePromptText("请求受限，请勿过度频繁调用：" + _0x5c169c + "s");
          var _0x296906 = this;
          var _0x4a694e = setInterval(function () {
            _0x5c169c--;
            if (_0x5c169c <= 0) {
              clearInterval(_0x4a694e);
              _0x296906.updatePromptText("已就绪");
              setTimeout(function () {
                _0x296906.hidePromptBar();
              }, 1000);
            } else {
              _0x296906.updatePromptText("请求受限，请勿过度频繁调用：" + _0x5c169c + "s");
            }
          }, 1000);
        } else {
          var _0x46260c = _0x1d9d3d === "minute_limit" ? "每分钟调用次数已达上限，请稍后再试" : _0x390dfd.error.message || "请稍后再试";
          this.updatePromptText(_0x46260c);
          var _0x4822cd = this;
          setTimeout(function () {
            _0x4822cd.hidePromptBar();
          }, 3000);
        }
        return;
      }
      const _0x152604 = {
        cooldown: _0x390dfd.error.message || "请稍后再试",
        minute_limit: "每分钟最多使用5次",
        daily_limit: "今日使用次数已达上限",
        temp_banned: "已被临时禁用",
        not_registered: "设备未注册",
        service_disabled: "语音服务未启用",
        not_configured: "语音服务未配置",
        adapter_error: "语音服务连接失败",
        no_session: "请重新开始语音输入"
      };
      const _0x5c8dc7 = _0x152604[_0x390dfd.error.code] || _0x390dfd.error.message || "语音识别失败";
      this.showError(_0x5c8dc7);
      this.stopRecording();
    },
    initHotkeyListener() {
      console.log("[VoiceDanmaku] 正在初始化快捷键监听 (Alt+Q)...");
      document.addEventListener("keydown", _0x1b6941 => {
        if (!_0x1b6941.altKey) {
          return;
        }
        if (_0x1b6941.code !== "KeyQ" && _0x1b6941.key.toLowerCase() !== "q") {
          return;
        }
        if (this.hotkeyPressed) {
          return;
        }
        if (typeof CinemaV10 !== "undefined" && CinemaV10.isPro && !CinemaV10.isPro()) {
          _0x1b6941.preventDefault();
          _0x1b6941.stopPropagation();
          this.showProRequiredHint();
          return;
        }
        this.hotkeyPressed = true;
        _0x1b6941.preventDefault();
        _0x1b6941.stopPropagation();
        console.log("[VoiceDanmaku] ★ Alt+Q 按下，开始录音");
        this.startRecording();
      }, true);
      document.addEventListener("keyup", _0x119963 => {
        if (_0x119963.code !== "KeyQ" && _0x119963.key.toLowerCase() !== "q" && _0x119963.key !== "Alt") {
          return;
        }
        if (!this.hotkeyPressed) {
          return;
        }
        console.log("[VoiceDanmaku] ★ 快捷键松开");
        this.hotkeyPressed = false;
        if (this.isRecording) {
          this.stopRecording();
        }
      }, true);
      window.addEventListener("blur", () => {
        if (this.isRecording) {
          console.log("[VoiceDanmaku] 窗口失焦，停止录音");
          this.hotkeyPressed = false;
          this.stopRecording();
        }
      });
      console.log("[VoiceDanmaku] ✓ 快捷键监听已初始化 (Alt+Q)");
    },
    isInInputElement() {
      const _0x7a005f = document.activeElement;
      if (!_0x7a005f) {
        return false;
      }
      const _0x11ee0a = _0x7a005f.tagName.toLowerCase();
      return _0x11ee0a === "input" || _0x11ee0a === "textarea" || _0x7a005f.contentEditable === "true" || _0x7a005f.isContentEditable;
    },
    async startRecording() {
      if (this.isRecording || this.isProcessing) {
        console.log("[VoiceDanmaku] 已在录音中或处理中，忽略");
        return;
      }
      console.log("[VoiceDanmaku] ====== 开始录音流程 ======");
      this.showPromptBar();
      this.updatePromptText("正在准备...");
      try {
        this.updatePromptText("连接语音服务...");
        await this.initVoiceWebSocket();
        console.log("[VoiceDanmaku] ✓ 语音WebSocket连接就绪");
      } catch (_0x1b536) {
        console.warn("[VoiceDanmaku] 独立语音WebSocket连接失败，尝试使用全局WebSocket:", _0x1b536.message);
        const _0x485bf6 = window.realtimeWS;
        if (!_0x485bf6 || _0x485bf6.readyState !== WebSocket.OPEN) {
          console.error("[VoiceDanmaku] WebSocket 均未连接");
          this.showError("服务器未连接，请刷新页面");
          this.hidePromptBar();
          return;
        }
      }
      if (!(await this.initAudioContext())) {
        this.showError("音频系统初始化失败");
        this.hidePromptBar();
        return;
      }
      if (!this.mediaStream) {
        this.updatePromptText("请求麦克风权限...");
        if (!(await this.requestMicrophone())) {
          this.hidePromptBar();
          return;
        }
      }
      this.updatePromptText("启动语音识别...");
      if (!this.sendVoiceStart()) {
        this.hidePromptBar();
        return;
      }
      this.updatePromptText("语音输入中...");
      this.currentText = "";
      this.finalText = "";
      this.isRecording = true;
      const _0x74625e = document.getElementById("aiVoiceBtn");
      if (_0x74625e) {
        _0x74625e.classList.add("recording");
      }
      await this.startCapture();
      console.log("[VoiceDanmaku] ✓ 录音已开始");
      this.recordTimeout = setTimeout(() => {
        if (this.isRecording) {
          console.log("[VoiceDanmaku] 已达最长录音时间");
          this.stopRecording();
        }
      }, _0x39690e.maxRecordTime);
    },
    stopRecording() {
      if (!this.isRecording) {
        console.log("[VoiceDanmaku] 未在录音状态，忽略停止请求");
        return;
      }
      console.log("[VoiceDanmaku] ====== 停止录音 ======");
      const _0x13d4b8 = this.currentText ? this.currentText.trim() : "";
      console.log("[VoiceDanmaku] 保存当前文本:", _0x13d4b8);
      this.isRecording = false;
      this.hotkeyPressed = false;
      const _0x53a179 = document.getElementById("aiVoiceBtn");
      if (_0x53a179) {
        _0x53a179.classList.remove("recording");
        console.log("[VoiceDanmaku] ✓ 按钮状态已重置");
      }
      if (this.recordTimeout) {
        clearTimeout(this.recordTimeout);
        this.recordTimeout = null;
      }
      this.stopCapture();
      this.sendVoiceEnd();
      if (_0x13d4b8) {
        this.updatePromptText("识别完成: " + _0x13d4b8);
        this.isProcessing = true;
        setTimeout(() => {
          if (this.isProcessing) {
            this.processVoiceInput(_0x13d4b8);
            this.hidePromptBar();
            this.isProcessing = false;
          }
        }, 1000);
      } else {
        this.updatePromptText("未检测到语音");
        setTimeout(() => {
          this.hidePromptBar();
        }, 1500);
      }
      console.log("[VoiceDanmaku] ✓ 录音已停止");
    },
    createPromptBar() {
      if (document.getElementById("voicePromptBar")) {
        return;
      }
      const _0x18d3f7 = document.createElement("div");
      _0x18d3f7.id = "voicePromptBar";
      _0x18d3f7.className = "voice-prompt-bar";
      const _0x4e4a5f = "\n          <div class=\"voice-prompt-content\">\n            <div class=\"voice-wave-container\">\n              <div class=\"voice-wave-bar\"></div>\n              <div class=\"voice-wave-bar\"></div>\n              <div class=\"voice-wave-bar\"></div>\n              <div class=\"voice-wave-bar\"></div>\n              <div class=\"voice-wave-bar\"></div>\n            </div>\n            <div class=\"voice-prompt-text\">按住 V 键说话...</div>\n          </div>\n        ";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x18d3f7, _0x4e4a5f, "set", "I_PLAYER_UI")) {
        _0x18d3f7.innerHTML = _0x4e4a5f;
      }
      document.body.appendChild(_0x18d3f7);
      console.log("[VoiceDanmaku] ✓ 提示条 DOM 已创建");
    },
    showPromptBar() {
      this.createPromptBar();
      const _0x1e1897 = document.getElementById("voicePromptBar");
      if (_0x1e1897) {
        _0x1e1897.classList.add("visible");
      }
    },
    hidePromptBar() {
      const _0x43f128 = document.getElementById("voicePromptBar");
      if (_0x43f128) {
        _0x43f128.classList.remove("visible");
      }
      this.isProcessing = false;
    },
    updatePromptText(_0xe3d86a) {
      const _0x234454 = document.querySelector(".voice-prompt-text");
      if (_0x234454) {
        _0x234454.textContent = _0xe3d86a;
      }
    },
    updateWaveAnimation() {
      const _0x5a7399 = document.querySelectorAll(".voice-wave-bar");
      if (!_0x5a7399.length) {
        return;
      }
      const _0x5932e0 = 8;
      const _0x1347bb = 30;
      const _0x1e81da = Math.min(1, this.volumeLevel * 10);
      _0x5a7399.forEach((_0x2573e4, _0xc0ba38) => {
        const _0x5ac213 = 0.5 + Math.random() * 0.5;
        const _0x30154e = _0x5932e0 + (_0x1347bb - _0x5932e0) * _0x1e81da * _0x5ac213;
        _0x2573e4.style.height = _0x30154e + "px";
      });
    },
    showError(_0x5a4d6a) {
      this.hidePromptBar();
      if (typeof showToast === "function") {
        showToast(_0x5a4d6a, "🎙️");
      } else {
        console.error("[VoiceDanmaku] 错误:", _0x5a4d6a);
      }
    },
    async processVoiceInput(_0x48a957) {
      this.isProcessing = false;
      this.hidePromptBar();
      if (!_0x48a957 || _0x48a957.trim().length === 0) {
        console.log("[VoiceDanmaku] 无有效输入");
        return;
      }
      console.log("[VoiceDanmaku] 处理语音输入:", _0x48a957);
      const _0x5af67e = this.detectVideoPlayingState();
      if (_0x5af67e) {
        window._voiceDanmakuPending = true;
        console.log("[VoiceDanmaku] 视频播放界面，AI回复后将以弹幕形式显示");
      } else {
        window._voiceDanmakuPending = false;
      }
      this.sendToAIDialog(_0x48a957, _0x5af67e);
    },
    detectVideoPlayingState() {
      const _0xd99feb = removedBuiltinPlayback;
      if (!_0xd99feb) {
        return false;
      }
      if (!_0xd99feb.src || _0xd99feb.readyState < 2) {
        return false;
      }
      if (_0xd99feb.ended) {
        return false;
      }
      const _0x4247f7 = document.getElementById("homeScreen");
      const _0x548492 = document.getElementById("posterWallContainer");
      if (_0x4247f7 && !_0x4247f7.classList.contains("hidden")) {
        return false;
      }
      if (_0x548492 && _0x548492.classList.contains("active")) {
        return false;
      }
      const _0x3a3330 = document.querySelector(".settings-modal.visible");
      const _0x3b5ca2 = document.getElementById("aiAssistantWrapper");
      if (_0x3a3330) {
        return false;
      }
      return true;
    },
    async sendToAIWithDanmaku(_0x11f1f4) {
      try {
        const _0xe9a44c = "你是一个视频播放器的AI助手。用户正在观看视频，通过语音向你提问。\n请用简洁的语言回复（最好在25字以内），直接给出答案，像弹幕一样简短有趣。\n不要啰嗦，不要使用任何标记符号如【】、[]等，直接回复内容即可。";
        const _0x3a473a = typeof CinemaV10 !== "undefined" && CinemaV10.state ? CinemaV10.state.sessionToken : null;
        const _0x1386fa = localStorage.getItem("cinema_device_id_hw_v1") || "";
        const _0x299052 = typeof window.getAiFortressHeaders === "function" ? await window.getAiFortressHeaders(_0x3a473a, _0x1386fa) : {};
        const _0x1e557c = JSON.stringify({
          messages: [{
            role: "system",
            content: _0xe9a44c
          }, {
            role: "user",
            content: _0x11f1f4
          }],
          stream: false
        });
        const _0x39be0b = await window.__TAURI__.core.invoke("ai_chat_non_stream", {
          userToken: _0x3a473a || "",
          deviceId: _0x1386fa,
          signature: _0x299052["x-signature"] || "",
          timestamp: _0x299052["x-timestamp"] || "",
          nonce: _0x299052["x-nonce"] || "",
          bodyStr: _0x1e557c
        });
        if (!_0x39be0b || !_0x39be0b.success) {
          throw new Error("HTTP error! status: " + (_0x39be0b && _0x39be0b.status));
        }
        const _0x272790 = _0x39be0b.data;
        const _0x2ec832 = _0x272790.choices?.[0]?.message?.content;
        if (_0x2ec832) {
          this.routeReply(_0x2ec832);
        } else {
          this.showError("AI 回复为空");
        }
      } catch (_0xb399d8) {
        console.error("[VoiceDanmaku] AI 请求失败:", _0xb399d8);
        this.showError("AI 服务暂时不可用");
      }
    },
    sendToAIDialog(_0x34303c, _0x23933e = false) {
      const _0x2c5410 = document.getElementById("aiInput");
      const _0x178529 = document.getElementById("aiAssistantWrapper");
      if (_0x2c5410 && _0x178529) {
        if (!_0x23933e && !_0x178529.classList.contains("active")) {
          _0x178529.classList.add("active");
        }
        _0x2c5410.value = _0x34303c;
        const _0x41b846 = document.getElementById("aiSendBtn");
        if (_0x41b846) {
          _0x41b846.click();
        }
      } else if (typeof showToast === "function") {
        showToast("语音输入: " + _0x34303c, "🎙️");
      }
    },
    routeReply(_0x4351fb) {
      const _0x565fbc = _0x4351fb.trim();
      if (_0x565fbc.length <= _0x39690e.danmakuMaxLength) {
        this.showDanmaku(_0x565fbc);
      } else {
        const _0x3082be = _0x565fbc.substring(0, _0x39690e.danmakuMaxLength - 3) + "...";
        this.showDanmaku(_0x3082be, _0x565fbc);
      }
    },
    showDanmaku(_0x54da42, _0x53ab3e = null) {
      let _0x54ca76 = document.getElementById("voiceDanmakuContainer");
      if (!_0x54ca76) {
        _0x54ca76 = document.createElement("div");
        _0x54ca76.id = "voiceDanmakuContainer";
        _0x54ca76.className = "voice-danmaku-container";
        const _0x533a05 = document.getElementById("stage") || document.querySelector(".player-stage") || document.body;
        _0x533a05.appendChild(_0x54ca76);
      }
      const _0x4b7ff9 = this.selectTrack();
      const _0x290dd4 = 20 + _0x4b7ff9 * _0x39690e.trackHeight;
      const _0x3a6c61 = document.createElement("div");
      _0x3a6c61.className = "voice-danmaku-item";
      _0x3a6c61.style.top = _0x290dd4 + "px";
      let _0x16f6d8 = "<span class=\"danmaku-text\">" + this.escapeHtml(_0x54da42) + "</span>";
      if (_0x53ab3e) {
        _0x16f6d8 += "<button class=\"danmaku-expand-btn\" title=\"查看完整内容\">›</button>";
      }
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x3a6c61, _0x16f6d8, "set", "I_PLAYER_UI")) {
        _0x3a6c61.innerHTML = _0x16f6d8;
      }
      const _0x5e1a84 = Math.max(6, Math.min(12, _0x54da42.length * 0.3));
      _0x3a6c61.style.animationDuration = _0x5e1a84 + "s";
      _0x54ca76.appendChild(_0x3a6c61);
      this.trackUsage[_0x4b7ff9] = Date.now() + _0x5e1a84 * 1000;
      _0x3a6c61.addEventListener("mouseenter", () => {
        _0x3a6c61.style.animationPlayState = "paused";
      });
      _0x3a6c61.addEventListener("mouseleave", () => {
        _0x3a6c61.style.animationPlayState = "running";
      });
      if (_0x53ab3e) {
        const _0x3f0817 = _0x3a6c61.querySelector(".danmaku-expand-btn");
        if (_0x3f0817) {
          _0x3f0817.addEventListener("click", _0x29314a => {
            _0x29314a.stopPropagation();
            this.showExpandedBubble(_0x53ab3e);
          });
        }
      }
      _0x3a6c61.addEventListener("animationend", () => {
        _0x3a6c61.remove();
      });
      console.log("[VoiceDanmaku] 显示弹幕:", _0x54da42);
    },
    selectTrack() {
      const _0xbad194 = Date.now();
      let _0x4ee6b6 = Infinity;
      let _0x2a5062 = 0;
      for (let _0x2cdcd7 = 0; _0x2cdcd7 < _0x39690e.danmakuTracks; _0x2cdcd7++) {
        if (this.trackUsage[_0x2cdcd7] <= _0xbad194) {
          return _0x2cdcd7;
        }
        if (this.trackUsage[_0x2cdcd7] < _0x4ee6b6) {
          _0x4ee6b6 = this.trackUsage[_0x2cdcd7];
          _0x2a5062 = _0x2cdcd7;
        }
      }
      return _0x2a5062;
    },
    showMessageBubble(_0x40c63d) {
      const _0x5f36aa = document.getElementById("voiceMessageBubble");
      if (_0x5f36aa) {
        _0x5f36aa.remove();
      }
      const _0x335e8d = document.createElement("div");
      _0x335e8d.id = "voiceMessageBubble";
      _0x335e8d.className = "voice-message-bubble voice-message-bubble-expanded";
      const _0x347cc3 = "\n          <div class=\"bubble-header\">\n            <span>🎙️ AI 回复</span>\n            <div class=\"bubble-header-right\">\n              <button class=\"bubble-close-btn\" title=\"关闭\">✕</button>\n              <span class=\"bubble-countdown\">8</span>\n            </div>\n          </div>\n          <div class=\"bubble-full-content\">" + this.escapeHtml(_0x40c63d) + "</div>\n        ";
      if (!window.PolarisSolid || !window.PolarisSolid.routeHostHtml || !window.PolarisSolid.routeHostHtml(_0x335e8d, _0x347cc3, "set", "I_PLAYER_UI")) {
        _0x335e8d.innerHTML = _0x347cc3;
      }
      document.body.appendChild(_0x335e8d);
      this.pendingBubble = {
        text: _0x40c63d,
        element: _0x335e8d
      };
      _0x335e8d.querySelector(".bubble-close-btn").addEventListener("click", () => {
        _0x335e8d.classList.add("fadeout");
        setTimeout(() => {
          _0x335e8d.remove();
          this.pendingBubble = null;
        }, 300);
      });
      let _0x39d666 = 8;
      let _0x3da804 = false;
      const _0x33dfab = _0x335e8d.querySelector(".bubble-countdown");
      const _0x2da666 = () => {
        return setInterval(() => {
          if (!_0x3da804) {
            _0x39d666--;
            _0x33dfab.textContent = _0x39d666;
            if (_0x39d666 <= 0) {
              clearInterval(_0x3e53d6);
              _0x335e8d.classList.add("fadeout");
              setTimeout(() => {
                _0x335e8d.remove();
                this.pendingBubble = null;
              }, 300);
            }
          }
        }, 1000);
      };
      let _0x3e53d6 = _0x2da666();
      _0x335e8d.addEventListener("mouseenter", () => {
        _0x3da804 = true;
        _0x39d666 = 8;
        _0x33dfab.textContent = _0x39d666;
      });
      _0x335e8d.addEventListener("mouseleave", () => {
        _0x3da804 = false;
      });
    },
    showExpandedBubble(_0x7e8832) {
      this.showMessageBubble(_0x7e8832);
    },
    escapeHtml(_0x10560d) {
      const _0x2a2fb1 = document.createElement("div");
      _0x2a2fb1.textContent = _0x10560d;
      return _0x2a2fb1.innerHTML;
    },
    injectStyles() {
      if (document.getElementById("voiceDanmakuStyles")) {
        return;
      }
      const _0x35421b = document.createElement("style");
      _0x35421b.id = "voiceDanmakuStyles";
      _0x35421b.textContent = "\n          /* ========== 语音提示条 ========== */\n          .voice-prompt-bar {\n            position: fixed;\n            top: 20px;\n            left: 50%;\n            transform: translateX(-50%) translateY(-100px);\n            z-index: 99999;\n            background: rgba(44, 44, 48, 0.45);\n            -webkit-backdrop-filter: saturate(180%) blur(18px);\n            backdrop-filter: saturate(180%) blur(18px);\n            border: 0.5px solid rgba(255, 255, 255, 0.12);\n            border-radius: 50px;\n            padding: 10px 22px;\n            opacity: 0;\n            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n            pointer-events: none;\n            box-shadow: inset 0 0.5px 0 rgba(255,255,255,0.1), 0 8px 22px rgba(0,0,0,0.3);\n          }\n          \n          .voice-prompt-bar.visible {\n            transform: translateX(-50%) translateY(0);\n            opacity: 1;\n            pointer-events: auto;\n          }\n          \n          .voice-prompt-content {\n            display: flex;\n            align-items: center;\n            gap: 12px;\n          }\n          \n          .voice-wave-container {\n            display: flex;\n            align-items: center;\n            gap: 3px;\n            height: 18px;\n          }\n          \n          .voice-wave-bar {\n            width: 3px;\n            background: rgba(255, 255, 255, 0.85);\n            border-radius: 1.5px;\n            animation: promptWaveAnim 0.6s ease-in-out infinite;\n          }\n          \n          .voice-wave-bar:nth-child(1) { animation-delay: 0s; height: 8px; }\n          .voice-wave-bar:nth-child(2) { animation-delay: 0.1s; height: 12px; }\n          .voice-wave-bar:nth-child(3) { animation-delay: 0.2s; height: 17px; }\n          .voice-wave-bar:nth-child(4) { animation-delay: 0.1s; height: 12px; }\n          .voice-wave-bar:nth-child(5) { animation-delay: 0s; height: 8px; }\n          /* [fxidle-20261001 用户拍板·闪屏根治] 提示条自 init() 起常驻 DOM; 隐藏(无 .visible: opacity:0 且上移出窗口)时冻结波形,\n             显示即恢复 —— 原先隐藏态 5 根波形一直空转 */\n          .voice-prompt-bar:not(.visible) .voice-wave-bar { animation-play-state: paused; }\n          \n          @keyframes promptWaveAnim {\n            0%, 100% { transform: scaleY(0.45); opacity: 0.4; }\n            50% { transform: scaleY(1); opacity: 1; }\n          }\n          \n          .voice-prompt-text {\n            color: rgba(255, 255, 255, 0.85);\n            font-size: 13px;\n            font-weight: 500;\n            max-width: 350px;\n            white-space: nowrap;\n            overflow: hidden;\n            text-overflow: ellipsis;\n          }\n          \n          /* ========== 弹幕容器 ========== */\n          .voice-danmaku-container {\n            position: absolute;\n            top: 0;\n            left: 0;\n            width: 100%;\n            height: 100%;\n            pointer-events: none;\n            overflow: hidden;\n            z-index: 1000;\n          }\n          \n          /* ========== 弹幕项 ========== */\n          .voice-danmaku-item {\n            position: absolute;\n            left: 100%;\n            display: inline-flex;\n            align-items: center;\n            gap: 8px;\n            padding: 8px 18px;\n            background: rgba(255, 255, 255, 0.1);\n            backdrop-filter: blur(30px);\n            -webkit-backdrop-filter: blur(30px);\n            border: 1px solid rgba(255, 255, 255, 0.06);\n            border-radius: 20px;\n            color: #fff;\n            font-size: 14px;\n            font-weight: 500;\n            white-space: nowrap;\n            pointer-events: auto;\n            animation: danmakuFloat linear forwards;\n            cursor: default;\n            will-change: transform;\n          }\n          \n          .voice-danmaku-item:hover {\n            background: rgba(255, 255, 255, 0.15);\n          }\n          \n          @keyframes danmakuFloat {\n            0% {\n              transform: translateX(0);\n            }\n            100% {\n              transform: translateX(calc(-100vw - 100%));\n            }\n          }\n          \n          .danmaku-text {\n            max-width: 400px;\n            overflow: hidden;\n            text-overflow: ellipsis;\n          }\n          \n          .danmaku-expand-btn {\n            width: 20px;\n            height: 20px;\n            border: none;\n            background: rgba(255, 255, 255, 0.2);\n            color: #fff;\n            border-radius: 50%;\n            font-size: 14px;\n            line-height: 1;\n            cursor: pointer;\n            opacity: 0.4;\n            transition: opacity 0.2s, background 0.2s;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n          }\n          \n          .danmaku-expand-btn:hover {\n            opacity: 0.9;\n            background: rgba(255, 255, 255, 0.3);\n          }\n          \n          /* ========== 消息气泡 ========== */\n          .voice-message-bubble {\n            position: fixed;\n            bottom: 100px;\n            right: 20px;\n            z-index: 99998;\n            background: rgba(0, 0, 0, 0.85);\n            backdrop-filter: blur(30px);\n            -webkit-backdrop-filter: blur(30px);\n            border: 1px solid rgba(255, 255, 255, 0.1);\n            border-radius: 16px;\n            padding: 16px;\n            max-width: 280px;\n            animation: bubbleSlideIn 0.3s ease;\n          }\n          \n          .voice-message-bubble.fadeout {\n            animation: bubbleFadeOut 0.3s ease forwards;\n          }\n          \n          @keyframes bubbleSlideIn {\n            from {\n              opacity: 0;\n              transform: translateX(50px);\n            }\n            to {\n              opacity: 1;\n              transform: translateX(0);\n            }\n          }\n          \n          @keyframes bubbleFadeOut {\n            to {\n              opacity: 0;\n              transform: translateX(50px);\n            }\n          }\n          \n          .bubble-header {\n            display: flex;\n            justify-content: space-between;\n            align-items: center;\n            margin-bottom: 8px;\n            font-size: 12px;\n            color: rgba(255, 255, 255, 0.6);\n          }\n          \n          .bubble-countdown {\n            width: 20px;\n            height: 20px;\n            background: rgba(255, 255, 255, 0.1);\n            border-radius: 50%;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            font-size: 11px;\n          }\n          \n          .bubble-preview {\n            color: #fff;\n            font-size: 13px;\n            line-height: 1.5;\n            margin-bottom: 12px;\n          }\n          \n          .bubble-expand-btn {\n            width: 100%;\n            padding: 8px;\n            border: none;\n            background: rgba(255, 255, 255, 0.1);\n            color: #fff;\n            border-radius: 8px;\n            font-size: 12px;\n            cursor: pointer;\n            transition: background 0.2s;\n          }\n          \n          .bubble-expand-btn:hover {\n            background: rgba(255, 255, 255, 0.2);\n          }\n          \n          /* 气泡header右侧布局（关闭按钮 + 倒计时） */\n          .bubble-header-right {\n            display: flex;\n            align-items: center;\n            gap: 8px;\n          }\n          \n          /* 关闭按钮 */\n          .bubble-close-btn {\n            width: 20px;\n            height: 20px;\n            border: none;\n            background: rgba(255, 255, 255, 0.1);\n            color: rgba(255, 255, 255, 0.6);\n            border-radius: 50%;\n            font-size: 12px;\n            cursor: pointer;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            transition: all 0.2s;\n          }\n          \n          .bubble-close-btn:hover {\n            background: rgba(255, 100, 100, 0.3);\n            color: #fff;\n          }\n          \n          /* 展开后的气泡样式 */\n          .voice-message-bubble-expanded {\n            max-width: 360px;\n            max-height: 400px;\n          }\n          \n          /* 完整内容区域 */\n          .bubble-full-content {\n            color: #fff;\n            font-size: 14px;\n            line-height: 1.6;\n            max-height: 320px;\n            overflow-y: auto;\n            padding-right: 8px;\n            word-break: break-word;\n          }\n          \n          /* 自定义滚动条 */\n          .bubble-full-content::-webkit-scrollbar {\n            width: 4px;\n          }\n          \n          .bubble-full-content::-webkit-scrollbar-track {\n            background: rgba(255, 255, 255, 0.05);\n            border-radius: 2px;\n          }\n          \n          .bubble-full-content::-webkit-scrollbar-thumb {\n            background: rgba(255, 255, 255, 0.2);\n            border-radius: 2px;\n          }\n          \n          .bubble-full-content::-webkit-scrollbar-thumb:hover {\n            background: rgba(255, 255, 255, 0.3);\n          }\n        ";
      document.head.appendChild(_0x35421b);
      console.log("[VoiceDanmaku] ✓ CSS 样式已注入");
    },
    showProRequiredHint() {
      this.createPromptBar();
      const _0x1b308d = document.getElementById("voicePromptBar");
      if (_0x1b308d) {
        _0x1b308d.classList.add("visible");
        const _0x440d12 = _0x1b308d.querySelector(".voice-prompt-text");
        if (_0x440d12) {
          _0x440d12.textContent = "语音输入需要PRO会员哦！";
        }
        setTimeout(() => {
          _0x1b308d.classList.remove("visible");
        }, 2500);
      }
      if (typeof showToast === "function") {
        showToast("语音输入需要PRO会员哦！", "🔒");
      }
      console.log("[VoiceDanmaku] ⚠ 语音输入需要PRO会员");
    },
    updateVoiceButtonProState() {
      const _0xe2e1ce = document.getElementById("aiVoiceBtn");
      if (!_0xe2e1ce) {
        return;
      }
      const _0x1a123e = typeof CinemaV10 !== "undefined" && CinemaV10.isPro && CinemaV10.isPro();
      if (!_0x1a123e) {
        _0xe2e1ce.classList.add("pro-locked");
        _0xe2e1ce.title = "语音输入需要PRO会员";
      } else {
        _0xe2e1ce.classList.remove("pro-locked");
        _0xe2e1ce.title = "长按说话";
      }
    },
    async init() {
      console.log("[VoiceDanmaku] 初始化语音弹幕系统...");
      this.injectStyles();
      this.createPromptBar();
      this.initHotkeyListener();
      this.initAIVoiceButton();
      this.updateVoiceButtonProState();
      this.checkServiceStatus();
      this.isEnabled = true;
      console.log("[VoiceDanmaku] ✓ 语音弹幕系统初始化完成");
    },
    initAIVoiceButton() {
      const _0x28439f = document.getElementById("aiVoiceBtn");
      if (!_0x28439f) {
        console.log("[VoiceDanmaku] AI 语音按钮未找到，1秒后重试...");
        setTimeout(() => this.initAIVoiceButton(), 1000);
        return;
      }
      console.log("[VoiceDanmaku] 正在初始化 AI 语音按钮...");
      let _0x3f4bea = null;
      let _0x421b16 = false;
      const _0x2ebb60 = this;
      const _0x390e50 = function (_0x2525cc) {
        _0x2525cc.preventDefault();
        _0x2525cc.stopPropagation();
        if (typeof CinemaV10 !== "undefined" && CinemaV10.isPro && !CinemaV10.isPro()) {
          _0x2ebb60.showProRequiredHint();
          return;
        }
        _0x421b16 = false;
        console.log("[VoiceDanmaku] 语音按钮按下");
        _0x3f4bea = setTimeout(function () {
          _0x421b16 = true;
          console.log("[VoiceDanmaku] 长按检测，开始录音");
          _0x28439f.classList.add("recording");
          _0x2ebb60.startRecording();
        }, 100);
      };
      const _0x213cdc = function (_0x1dda26) {
        _0x1dda26.preventDefault();
        _0x1dda26.stopPropagation();
        console.log("[VoiceDanmaku] 语音按钮松开");
        if (_0x3f4bea) {
          clearTimeout(_0x3f4bea);
          _0x3f4bea = null;
        }
        if (_0x421b16) {
          console.log("[VoiceDanmaku] 长按结束，停止录音");
          _0x2ebb60.stopRecording();
        }
        _0x28439f.classList.remove("recording");
        _0x421b16 = false;
      };
      const _0x5a916b = function (_0x8966c0) {
        console.log("[VoiceDanmaku] 按压取消");
        if (_0x3f4bea) {
          clearTimeout(_0x3f4bea);
          _0x3f4bea = null;
        }
        if (_0x421b16 && _0x2ebb60.isRecording) {
          _0x2ebb60.stopRecording();
        }
        _0x28439f.classList.remove("recording");
        _0x421b16 = false;
      };
      _0x28439f.addEventListener("mousedown", _0x390e50);
      _0x28439f.addEventListener("mouseup", _0x213cdc);
      _0x28439f.addEventListener("mouseleave", _0x5a916b);
      _0x28439f.addEventListener("touchstart", _0x390e50, {
        passive: false
      });
      _0x28439f.addEventListener("touchend", _0x213cdc, {
        passive: false
      });
      _0x28439f.addEventListener("touchcancel", _0x5a916b);
      _0x28439f.addEventListener("contextmenu", function (_0x59002c) {
        _0x59002c.preventDefault();
      });
      console.log("[VoiceDanmaku] ✓ AI 助手语音按钮已初始化");
    },
    async checkServiceStatus() {
      try {
        const _0x5855f9 = await (window.__polarisFetch ? window.__polarisFetch(window.API_BASE + "/api/voice/config") : fetch(window.API_BASE + "/api/voice/config"));
        const _0x46b9ab = await _0x5855f9.json();
        if (_0x46b9ab.success && _0x46b9ab.enabled) {
          console.log("[VoiceDanmaku] 语音服务已启用, 服务商:", _0x46b9ab.providerName);
        } else {
          console.log("[VoiceDanmaku] 语音服务未启用或未配置");
        }
      } catch (_0x3459c9) {
        console.warn("[VoiceDanmaku] 无法检查语音服务状态:", _0x3459c9);
      }
    }
  };
  window.VoiceDanmaku = _0x2ae58b;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => _0x2ae58b.init());
  } else {
    _0x2ae58b.init();
  }
})();