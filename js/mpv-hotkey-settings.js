/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/mpv-hotkey-settings.js
 * IPC 命令: mpv-get-hotkeys, mpv-set-hotkeys
 * DOM 锚点: #settingMpvHotkeysRow
 * 中文文案: （当前：, 请按键…, 请按下新的双击全屏键位；Esc 取消本次录入。, 请按下新的键位；Esc 取消本次录入。, 该按键不受支持。可使用字母、数字、方向键、功能键及 Ctrl / Alt / Shift 组合。, 这个键位已经用于其他操作，请选择不同的按键。, 键位与当前设置一致，未做改动。, 双击全屏键已改为, ，点击“保存”后生效。, 键位已修改，点击“保存”后生效。, 已撤销上一步改动。, 修改
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x3cb412) {
  'use strict';

  var _0x316c2a = "mpvHotkeysV1";
  var _0x286489 = Object.freeze({
    play_pause: "SPACE",
    fullscreen_double_tap: "SPACE",
    seek_forward: "RIGHT",
    seek_backward: "LEFT",
    skip_chapter: "S",
    sub_delay_plus: "Shift+RIGHT",
    sub_delay_minus: "Shift+LEFT",
    volume_plus_5: "UP",
    volume_minus_5: "DOWN",
    volume_plus_1: "Shift+UP",
    volume_minus_1: "Shift+DOWN",
    dm_delay_plus: "Ctrl+RIGHT",
    dm_delay_minus: "Ctrl+LEFT"
  });
  var _0x4a7c22 = Object.freeze({
    dm_delay_plus: "Ctrl+Shift+RIGHT",
    dm_delay_minus: "Ctrl+Shift+LEFT"
  });
  var _0x147886 = [{
    title: "播放控制",
    items: [{
      id: "play_pause",
      label: "播放 / 暂停",
      detailAction: {
        id: "fullscreen_double_tap",
        label: "快速双击切换全屏"
      },
      detailSuffix: "；长按 0.35 秒临时 4× 快进"
    }, {
      id: "skip_chapter",
      label: "跳过片头 / 片尾",
      detail: "跳过当前识别出的 OP、ED 或片尾章节"
    }]
  }, {
    title: "跳转与快进",
    items: [{
      id: "seek_forward",
      label: "快进",
      detail: "短按快进设定秒数；长按 0.30 秒临时 4× 快进"
    }, {
      id: "seek_backward",
      label: "快退",
      detail: "短按或按住时按设定秒数连续快退"
    }]
  }, {
    title: "字幕、弹幕与音量",
    items: [{
      id: "sub_delay_plus",
      label: "字幕延后 0.1 秒",
      detail: "增大 MPV 字幕延迟"
    }, {
      id: "sub_delay_minus",
      label: "字幕提前 0.1 秒",
      detail: "减小 MPV 字幕延迟"
    }, {
      id: "dm_delay_plus",
      label: "弹幕延后 0.5 秒",
      detail: "增大弹幕同步偏移，弹幕相对画面推后出现"
    }, {
      id: "dm_delay_minus",
      label: "弹幕提前 0.5 秒",
      detail: "减小弹幕同步偏移，弹幕相对画面提前出现"
    }, {
      id: "volume_plus_5",
      label: "音量 +5",
      detail: "快速增大音量"
    }, {
      id: "volume_minus_5",
      label: "音量 -5",
      detail: "快速减小音量"
    }, {
      id: "volume_plus_1",
      label: "音量 +1",
      detail: "精细增大音量"
    }, {
      id: "volume_minus_1",
      label: "音量 -1",
      detail: "精细减小音量"
    }]
  }];
  var _0x1c143e = Object.keys(_0x286489);
  var _0x123a73 = null;
  var _0x29e55a = null;
  var _0x1af23d = "";
  var _0x45a3ce = null;
  var _0x330c2b = false;
  var _0x45be65 = [];
  function _0x32d745(_0x39707f) {
    if (typeof _0x39707f !== "string") {
      return "";
    }
    var _0x492de5 = _0x39707f.trim();
    if (!_0x492de5 || _0x492de5.length > 40) {
      return "";
    }
    var _0x3aee31 = _0x492de5.split("+");
    var _0x50a61c = _0x3aee31.pop();
    var _0x1980cf = {
      Ctrl: false,
      Alt: false,
      Shift: false
    };
    for (var _0x3f4c13 = 0; _0x3f4c13 < _0x3aee31.length; _0x3f4c13 += 1) {
      var _0x57075b = _0x3aee31[_0x3f4c13].toLowerCase();
      if (_0x57075b === "ctrl" || _0x57075b === "control") {
        _0x1980cf.Ctrl = true;
      } else if (_0x57075b === "alt") {
        _0x1980cf.Alt = true;
      } else if (_0x57075b === "shift") {
        _0x1980cf.Shift = true;
      } else {
        return "";
      }
    }
    _0x50a61c = String(_0x50a61c || "").toUpperCase();
    var _0x379714 = ["SPACE", "LEFT", "RIGHT", "UP", "DOWN", "HOME", "END", "PGUP", "PGDWN", "INS", "DEL", "BS", "TAB", "ENTER"];
    var _0x3a8f74 = _0x379714.indexOf(_0x50a61c) !== -1 || /^[A-Z]$/.test(_0x50a61c) || /^[0-9]$/.test(_0x50a61c) || /^F(?:[1-9]|1[0-2])$/.test(_0x50a61c);
    if (!_0x3a8f74) {
      return "";
    }
    var _0x4e7648 = [];
    if (_0x1980cf.Ctrl) {
      _0x4e7648.push("Ctrl");
    }
    if (_0x1980cf.Alt) {
      _0x4e7648.push("Alt");
    }
    if (_0x1980cf.Shift) {
      _0x4e7648.push("Shift");
    }
    _0x4e7648.push(_0x50a61c);
    return _0x4e7648.join("+");
  }
  function _0x5988a2(_0x11b79e, _0x418b56) {
    return _0x11b79e === "play_pause" && _0x418b56 === "fullscreen_double_tap" || _0x11b79e === "fullscreen_double_tap" && _0x418b56 === "play_pause";
  }
  function _0x38ef17(_0x1e6401, _0xc50c36) {
    var _0x489829 = _0x286489[_0x1e6401];
    var _0x56ca9f = _0x4a7c22[_0x1e6401];
    if (_0x56ca9f && _0xc50c36[_0x489829.toLowerCase()] && !_0xc50c36[_0x56ca9f.toLowerCase()]) {
      return _0x56ca9f;
    }
    return _0x489829;
  }
  function _0x1a0549(_0x29d635) {
    var _0x12bbf8 = {};
    var _0x416647 = Object.create(null);
    var _0x155685 = _0x29d635 && typeof _0x29d635 === "object" && !Array.isArray(_0x29d635);
    for (var _0x4f4a83 = 0; _0x4f4a83 < _0x1c143e.length; _0x4f4a83 += 1) {
      var _0x5028ac = _0x1c143e[_0x4f4a83];
      var _0x1c572e = _0x32d745(_0x155685 ? _0x29d635[_0x5028ac] : "");
      if (!_0x1c572e && _0x5028ac === "fullscreen_double_tap" && _0x12bbf8.play_pause) {
        _0x1c572e = _0x12bbf8.play_pause;
      }
      if (!_0x1c572e) {
        _0x1c572e = _0x38ef17(_0x5028ac, _0x416647);
      }
      var _0x6596d4 = _0x1c572e.toLowerCase();
      var _0x5bf6c7 = _0x416647[_0x6596d4];
      if (_0x5bf6c7 && !_0x5988a2(_0x5bf6c7, _0x5028ac)) {
        return Object.assign({}, _0x286489);
      }
      if (!_0x5bf6c7) {
        _0x416647[_0x6596d4] = _0x5028ac;
      }
      _0x12bbf8[_0x5028ac] = _0x1c572e;
    }
    return _0x12bbf8;
  }
  function _0x4ff6d9(_0x50063f) {
    var _0x405efa = {
      SPACE: "Space",
      LEFT: "←",
      RIGHT: "→",
      UP: "↑",
      DOWN: "↓",
      PGUP: "Page Up",
      PGDWN: "Page Down",
      INS: "Insert",
      DEL: "Delete",
      BS: "Backspace",
      ENTER: "Enter"
    };
    return String(_0x50063f).split("+").map(function (_0x1c6852) {
      return _0x405efa[_0x1c6852] || _0x1c6852;
    }).join(" + ");
  }
  function _0x1f2c28(_0x2e41c3) {
    var _0x346d0e = _0x2e41c3.key;
    if (!_0x346d0e || ["Control", "Shift", "Alt", "Meta"].indexOf(_0x346d0e) !== -1) {
      return "";
    }
    var _0x53e412 = {
      " ": "SPACE",
      Spacebar: "SPACE",
      ArrowLeft: "LEFT",
      ArrowRight: "RIGHT",
      ArrowUp: "UP",
      ArrowDown: "DOWN",
      PageUp: "PGUP",
      PageDown: "PGDWN",
      Insert: "INS",
      Delete: "DEL",
      Backspace: "BS",
      Enter: "ENTER",
      Tab: "TAB",
      Home: "HOME",
      End: "END"
    };
    var _0x3102f8 = _0x53e412[_0x346d0e] || "";
    if (!_0x3102f8 && /^F(?:[1-9]|1[0-2])$/.test(_0x346d0e)) {
      _0x3102f8 = _0x346d0e;
    }
    if (!_0x3102f8 && /^[a-zA-Z0-9]$/.test(_0x346d0e)) {
      _0x3102f8 = _0x346d0e.toUpperCase();
    }
    if (!_0x3102f8 || _0x2e41c3.metaKey) {
      return "";
    }
    var _0x2bcf05 = [];
    if (_0x2e41c3.ctrlKey) {
      _0x2bcf05.push("Ctrl");
    }
    if (_0x2e41c3.altKey) {
      _0x2bcf05.push("Alt");
    }
    if (_0x2e41c3.shiftKey) {
      _0x2bcf05.push("Shift");
    }
    _0x2bcf05.push(_0x3102f8);
    return _0x32d745(_0x2bcf05.join("+"));
  }
  function _0x52183c(_0x3b8864, _0x23d3bb) {
    if (!_0x123a73) {
      return;
    }
    var _0x3353e7 = _0x123a73.querySelector(".mpv-hk-status");
    if (!_0x3353e7) {
      return;
    }
    _0x3353e7.textContent = _0x3b8864 || "";
    _0x3353e7.classList.toggle("is-error", !!_0x23d3bb);
  }
  function _0x11963e() {
    if (!_0x123a73 || !_0x29e55a) {
      return;
    }
    _0x1c143e.forEach(function (_0x448cdc) {
      var _0x5bb955 = _0x123a73.querySelector("[data-hotkey-id=\"" + _0x448cdc + "\"]");
      if (!_0x5bb955) {
        return;
      }
      var _0x10a33d = _0x5bb955.getAttribute("data-hotkey-prompt") || "";
      var _0x175eda = _0x1af23d === _0x448cdc || _0x448cdc === "play_pause" && _0x1af23d === "fullscreen_double_tap";
      _0x5bb955.classList.toggle("is-capturing", _0x175eda);
      _0x5bb955.setAttribute("aria-pressed", _0x175eda ? "true" : "false");
      if (_0x10a33d) {
        _0x5bb955.textContent = _0x10a33d;
        _0x5bb955.title = _0x10a33d + "（当前：" + _0x4ff6d9(_0x29e55a[_0x448cdc]) + "）";
        _0x5bb955.setAttribute("aria-label", "修改" + _0x10a33d + "快捷键，当前为" + _0x4ff6d9(_0x29e55a[_0x448cdc]));
      } else {
        _0x5bb955.textContent = _0x175eda ? "请按键…" : _0x4ff6d9(_0x29e55a[_0x448cdc]);
      }
    });
  }
  function _0x1d2528() {
    _0x1af23d = "";
    _0x3cb412.removeEventListener("keydown", _0x46c1d0, true);
    _0x11963e();
  }
  function _0x376359(_0x1a64c8) {
    if (!_0x29e55a || _0x1c143e.indexOf(_0x1a64c8) === -1) {
      return;
    }
    _0x1d2528();
    _0x1af23d = _0x1a64c8;
    _0x52183c(_0x1a64c8 === "fullscreen_double_tap" ? "请按下新的双击全屏键位；Esc 取消本次录入。" : "请按下新的键位；Esc 取消本次录入。", false);
    _0x3cb412.addEventListener("keydown", _0x46c1d0, true);
    _0x11963e();
  }
  function _0x46c1d0(_0x180997) {
    if (!_0x1af23d || _0x180997.repeat) {
      return;
    }
    _0x180997.preventDefault();
    _0x180997.stopImmediatePropagation();
    if (_0x180997.key === "Escape") {
      _0x1d2528();
      _0x52183c("", false);
      return;
    }
    var _0x52657f = _0x1f2c28(_0x180997);
    if (!_0x52657f) {
      _0x52183c("该按键不受支持。可使用字母、数字、方向键、功能键及 Ctrl / Alt / Shift 组合。", true);
      return;
    }
    var _0x54a23a = _0x1c143e.some(function (_0x5ee5f4) {
      return _0x5ee5f4 !== _0x1af23d && String(_0x29e55a[_0x5ee5f4]).toLowerCase() === _0x52657f.toLowerCase() && !_0x5988a2(_0x5ee5f4, _0x1af23d);
    });
    if (_0x54a23a) {
      _0x52183c("这个键位已经用于其他操作，请选择不同的按键。", true);
      return;
    }
    var _0x47a168 = _0x1af23d;
    if (_0x29e55a[_0x47a168] === _0x52657f) {
      _0x1d2528();
      _0x52183c("键位与当前设置一致，未做改动。", false);
      return;
    }
    _0x5ec31e();
    _0x29e55a[_0x47a168] = _0x52657f;
    _0x1d2528();
    _0x52183c(_0x47a168 === "fullscreen_double_tap" ? "双击全屏键已改为 " + _0x4ff6d9(_0x52657f) + "，点击“保存”后生效。" : "键位已修改，点击“保存”后生效。", false);
  }
  function _0x5ec31e() {
    if (!_0x29e55a) {
      return;
    }
    _0x45be65.push(Object.assign({}, _0x29e55a));
    _0x14be8d();
  }
  function _0x14be8d() {
    if (!_0x123a73) {
      return;
    }
    var _0x4dfd06 = _0x123a73.querySelector(".mpv-hk-undo");
    if (_0x4dfd06) {
      _0x4dfd06.disabled = !_0x45be65.length;
    }
  }
  function _0x2f8ea3() {
    if (_0x330c2b || !_0x45be65.length) {
      return;
    }
    _0x1d2528();
    _0x29e55a = _0x45be65.pop();
    _0x14be8d();
    _0x11963e();
    _0x52183c("已撤销上一步改动。", false);
  }
  function _0x202b06() {
    var _0x207c90 = _0x123a73.querySelector(".mpv-hk-groups");
    _0x207c90.textContent = "";
    _0x147886.forEach(function (_0x588a13) {
      var _0x2e49a4 = document.createElement("section");
      _0x2e49a4.className = "mpv-hk-group";
      var _0x1bf9ed = document.createElement("h3");
      _0x1bf9ed.textContent = _0x588a13.title;
      _0x2e49a4.appendChild(_0x1bf9ed);
      var _0x526a57 = document.createElement("div");
      _0x526a57.className = "mpv-hk-list";
      _0x588a13.items.forEach(function (_0x19f92d) {
        var _0x280f01 = document.createElement("div");
        _0x280f01.className = "mpv-hk-row";
        var _0x5a8143 = document.createElement("div");
        _0x5a8143.className = "mpv-hk-copy";
        var _0x149da9 = document.createElement("div");
        _0x149da9.className = "mpv-hk-label";
        _0x149da9.textContent = _0x19f92d.label;
        var _0x43db5f = document.createElement("div");
        _0x43db5f.className = "mpv-hk-detail";
        if (_0x19f92d.detailAction) {
          var _0x23996f = document.createElement("button");
          _0x23996f.type = "button";
          _0x23996f.className = "mpv-hk-detail-action";
          _0x23996f.setAttribute("data-hotkey-id", _0x19f92d.detailAction.id);
          _0x23996f.setAttribute("data-hotkey-prompt", _0x19f92d.detailAction.label);
          _0x23996f.textContent = _0x19f92d.detailAction.label;
          _0x23996f.addEventListener("click", function () {
            _0x376359(_0x19f92d.detailAction.id);
          });
          _0x43db5f.appendChild(_0x23996f);
          _0x43db5f.appendChild(document.createTextNode(_0x19f92d.detailSuffix || ""));
        } else {
          _0x43db5f.textContent = _0x19f92d.detail;
        }
        _0x5a8143.appendChild(_0x149da9);
        _0x5a8143.appendChild(_0x43db5f);
        var _0x2bc11d = document.createElement("button");
        _0x2bc11d.type = "button";
        _0x2bc11d.className = "mpv-hk-key";
        _0x2bc11d.setAttribute("data-hotkey-id", _0x19f92d.id);
        _0x2bc11d.setAttribute("aria-label", "修改" + _0x19f92d.label + "快捷键");
        _0x2bc11d.addEventListener("click", function () {
          _0x376359(_0x19f92d.id);
        });
        _0x280f01.appendChild(_0x5a8143);
        _0x280f01.appendChild(_0x2bc11d);
        _0x526a57.appendChild(_0x280f01);
      });
      _0x2e49a4.appendChild(_0x526a57);
      _0x207c90.appendChild(_0x2e49a4);
    });
  }
  function _0x50773a() {
    if (_0x123a73) {
      return _0x123a73;
    }
    _0x123a73 = document.createElement("div");
    _0x123a73.id = "mpvHotkeyOverlay";
    _0x123a73.className = "mpv-hk-overlay";
    _0x123a73.setAttribute("aria-hidden", "true");
    _0x123a73.innerHTML = "<div class=\"mpv-hk-card\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"mpvHotkeyTitle\"><div><h2 id=\"mpvHotkeyTitle\">MPV 快捷键</h2><p>点击键位后直接按下新按键。播放中的 MPV 会立即应用，重新启动后仍会保留。</p></div><div class=\"mpv-hk-body\"><div class=\"mpv-hk-groups\"></div></div><footer class=\"mpv-hk-footer\"><div class=\"mpv-hk-status\" role=\"status\" aria-live=\"polite\"></div><div class=\"mpv-hk-actions\"><button type=\"button\" class=\"mpv-hk-button mpv-hk-reset\">恢复默认</button><button type=\"button\" class=\"mpv-hk-button mpv-hk-undo\" title=\"撤销上一步改动\" aria-label=\"撤销上一步改动\" disabled>";
    document.body.appendChild(_0x123a73);
    _0x202b06();
    _0x123a73.querySelector(".mpv-hk-close").addEventListener("click", _0x2d769a);
    _0x123a73.querySelector(".mpv-hk-undo").addEventListener("click", _0x2f8ea3);
    _0x123a73.querySelector(".mpv-hk-reset").addEventListener("click", function () {
      _0x1d2528();
      var _0x4eb451 = !_0x29e55a || _0x1c143e.every(function (_0x39edde) {
        return _0x29e55a[_0x39edde] === _0x286489[_0x39edde];
      });
      if (!_0x4eb451) {
        _0x5ec31e();
      }
      _0x29e55a = Object.assign({}, _0x286489);
      _0x11963e();
      _0x52183c("已恢复默认键位，点击“保存”后生效。", false);
    });
    _0x123a73.querySelector(".mpv-hk-save").addEventListener("click", _0x136784);
    _0x123a73.addEventListener("mousedown", function (_0x564be8) {
      if (_0x564be8.target === _0x123a73) {
        _0x2d769a();
      }
    });
    _0x123a73.addEventListener("keydown", _0x20a214);
    return _0x123a73;
  }
  function _0x20a214(_0x51c65f) {
    if (_0x51c65f.key === "Escape" && !_0x1af23d) {
      _0x51c65f.preventDefault();
      _0x2d769a();
      return;
    }
    if (_0x51c65f.key !== "Tab") {
      return;
    }
    var _0x30b3bb = Array.prototype.slice.call(_0x123a73.querySelectorAll("button:not([disabled])"));
    if (!_0x30b3bb.length) {
      return;
    }
    var _0x61966e = _0x30b3bb[0];
    var _0x1af603 = _0x30b3bb[_0x30b3bb.length - 1];
    if (_0x51c65f.shiftKey && document.activeElement === _0x61966e) {
      _0x51c65f.preventDefault();
      _0x1af603.focus();
    } else if (!_0x51c65f.shiftKey && document.activeElement === _0x1af603) {
      _0x51c65f.preventDefault();
      _0x61966e.focus();
    }
  }
  async function _0x2f55ab() {
    var _0x33368e;
    try {
      _0x33368e = _0x3cb412.PolarisSettings && _0x3cb412.PolarisSettings.get(_0x316c2a);
    } catch (_0x3405a1) {}
    var _0x2a8375 = _0x3cb412.ipcRenderer || _0x3cb412.electronAPI;
    if (_0x2a8375 && typeof _0x2a8375.invoke === "function") {
      try {
        var _0x3ddf33 = await _0x2a8375.invoke("mpv-get-hotkeys");
        if (_0x3ddf33 && typeof _0x3ddf33 === "object") {
          return _0x1a0549(_0x3ddf33);
        }
      } catch (_0x4fd456) {}
    }
    return _0x1a0549(_0x33368e);
  }
  async function _0xea3ea3() {
    _0x50773a();
    if (_0x123a73.classList.contains("is-open")) {
      return;
    }
    _0x45a3ce = document.activeElement;
    _0x29e55a = await _0x2f55ab();
    _0x1af23d = "";
    _0x45be65 = [];
    _0x14be8d();
    _0x52183c("", false);
    _0x11963e();
    _0x123a73.classList.add("is-open");
    _0x123a73.setAttribute("aria-hidden", "false");
    document.body.classList.add("mpv-hk-modal-open");
    _0x3cb412.setTimeout(function () {
      var _0x515bdb = _0x123a73 && _0x123a73.querySelector(".mpv-hk-close");
      if (_0x515bdb) {
        _0x515bdb.focus();
      }
    }, 0);
  }
  function _0x2d769a() {
    if (!_0x123a73 || _0x330c2b) {
      return;
    }
    _0x1d2528();
    _0x123a73.classList.remove("is-open");
    _0x123a73.setAttribute("aria-hidden", "true");
    document.body.classList.remove("mpv-hk-modal-open");
    if (_0x45a3ce && typeof _0x45a3ce.focus === "function") {
      try {
        _0x45a3ce.focus();
      } catch (_0x356ecb) {}
    }
    _0x45a3ce = null;
  }
  async function _0x136784() {
    if (_0x330c2b || !_0x29e55a) {
      return;
    }
    _0x1d2528();
    var _0x5d31f0 = _0x1a0549(_0x29e55a);
    _0x330c2b = true;
    var _0x1ddd1d = _0x123a73.querySelector(".mpv-hk-save");
    _0x1ddd1d.disabled = true;
    _0x1ddd1d.textContent = "保存中…";
    _0x52183c("", false);
    try {
      var _0x18d463 = _0x3cb412.ipcRenderer || _0x3cb412.electronAPI;
      if (!_0x18d463 || typeof _0x18d463.invoke !== "function") {
        throw new Error("当前环境无法连接播放器设置服务");
      }
      var _0x14462b = await _0x18d463.invoke("mpv-set-hotkeys", _0x5d31f0);
      _0x29e55a = _0x1a0549(_0x14462b || _0x5d31f0);
      try {
        if (!_0x3cb412.__POLARIS_USER_CONFIG__) {
          _0x3cb412.__POLARIS_USER_CONFIG__ = {};
        }
        _0x3cb412.__POLARIS_USER_CONFIG__[_0x316c2a] = Object.assign({}, _0x29e55a);
      } catch (_0x20699c) {}
      _0x52183c("已保存并应用。", false);
      _0x3cb412.setTimeout(function () {
        _0x330c2b = false;
        _0x2d769a();
      }, 260);
    } catch (_0x1326d0) {
      _0x330c2b = false;
      _0x52183c(_0x1326d0 && _0x1326d0.message ? _0x1326d0.message : String(_0x1326d0 || "保存失败"), true);
    } finally {
      _0x1ddd1d.disabled = false;
      _0x1ddd1d.textContent = "保存";
    }
  }
  function _0x2ad183() {
    var _0x3cc7e4 = document.getElementById("settingMpvHotkeysRow");
    if (!_0x3cc7e4 || _0x3cc7e4.dataset.hotkeyBound === "1") {
      return;
    }
    _0x3cc7e4.dataset.hotkeyBound = "1";
    _0x3cc7e4.setAttribute("role", "button");
    _0x3cc7e4.setAttribute("tabindex", "0");
    _0x3cc7e4.addEventListener("click", _0xea3ea3);
    _0x3cc7e4.addEventListener("keydown", function (_0x161a84) {
      if (_0x161a84.key === "Enter" || _0x161a84.key === " ") {
        _0x161a84.preventDefault();
        _0xea3ea3();
      }
    });
  }
  _0x3cb412.PolarisMpvHotkeys = Object.freeze({
    open: _0xea3ea3,
    close: _0x2d769a,
    defaults: _0x286489
  });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x2ad183, {
      once: true
    });
  } else {
    _0x2ad183();
  }
})(window);