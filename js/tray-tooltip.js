/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/tray-tooltip.js
 * 全局导出: __trayTooltipSolidMounted
 * DOM 锚点: #trayDialogOverlay, #trayOptionMinimize, #trayOptionExit, #trayRememberCheckbox, #trayRememberLabel
 * 中文文案: [tray-tooltip] Solid 挂载失败,回落 vanilla:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  if (typeof window === "undefined") {
    return;
  }
  var _0x31e02a = window.SOLID_FLAGS && window.SOLID_FLAGS.C_TRAY_TOOLTIP && window.PolarisSolid && typeof window.PolarisSolid.mount === "function";
  if (!_0x31e02a) {
    return;
  }
  try {
    window.PolarisSolid.mount("trayTooltip", document.body);
    window.__trayTooltipSolidMounted = true;
  } catch (_0x5ac33e) {
    try {
      console.warn("[tray-tooltip] Solid 挂载失败,回落 vanilla:", _0x5ac33e);
    } catch (_0x48fc80) {}
  }
})();
(function () {
  if (window.__trayTooltipSolidMounted) {
    return;
  }
  const _0x175118 = document.getElementById("trayDialogOverlay");
  const _0x421a9d = document.getElementById("trayOptionMinimize");
  const _0x271c82 = document.getElementById("trayOptionExit");
  const _0x17e7bf = document.getElementById("trayRememberCheckbox");
  const _0x422261 = document.getElementById("trayRememberLabel");
  let _0x5bf896 = false;
  const _0x42457e = localStorage.getItem("closeWindowBehavior");
  function _0x2881f5() {
    _0x5bf896 = !_0x5bf896;
    _0x17e7bf.classList.toggle("checked", _0x5bf896);
  }
  _0x17e7bf.addEventListener("click", _0x2881f5);
  _0x422261.addEventListener("click", _0x2881f5);
  function _0x1f51e7() {
    _0x175118.classList.add("show");
  }
  function _0x4132f9() {
    _0x175118.classList.remove("show");
  }
  _0x421a9d.addEventListener("click", () => {
    if (_0x5bf896) {
      localStorage.setItem("closeWindowBehavior", "minimize");
    }
    _0x4132f9();
    if (typeof window !== "undefined" && window.require) {
      const {
        ipcRenderer: _0x2d750a
      } = window.require("electron");
      _0x2d750a.send("minimize-to-tray");
    }
  });
  _0x271c82.addEventListener("click", () => {
    if (_0x5bf896) {
      localStorage.setItem("closeWindowBehavior", "exit");
    }
    _0x4132f9();
    if (typeof window !== "undefined" && window.require) {
      const {
        ipcRenderer: _0x46250a
      } = window.require("electron");
      _0x46250a.send("quit-app");
    }
  });
  if (typeof window !== "undefined" && window.require) {
    const {
      ipcRenderer: _0x242848
    } = window.require("electron");
    _0x242848.on("show-close-dialog", () => {
      traceLog("recv show-close-dialog savedPref=" + (localStorage.getItem("closeWindowBehavior") || ""));
      const _0xcca9ba = localStorage.getItem("closeWindowBehavior");
      if (_0xcca9ba === "minimize") {
        _0x242848.send("minimize-to-tray");
      } else if (_0xcca9ba === "exit") {
        _0x242848.send("quit-app");
      } else {
        _0x1f51e7();
      }
    });
  }
  document.addEventListener("keydown", _0x1cd6ce => {
    if (_0x1cd6ce.key === "Escape" && _0x175118.classList.contains("show")) {
      _0x4132f9();
    }
  });
  _0x175118.addEventListener("click", _0x3e6dd4 => {
    if (_0x3e6dd4.target === _0x175118) {
      _0x4132f9();
    }
  });
})();