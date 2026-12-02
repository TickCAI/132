/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/lib-search-focus.js
 * 全局导出: __libSearchFocusSolidMounted, __cosLoginRebindFocus
 * DOM 锚点: #libDropdownSearchInput
 * 中文文案: [lib-search-focus] Solid 挂载失败,回落 vanilla:
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  if (typeof window === "undefined") {
    return;
  }
  var _0x204e35 = window.SOLID_FLAGS && window.SOLID_FLAGS.C_LIB_SEARCH_FOCUS && window.PolarisSolid && typeof window.PolarisSolid.mount === "function";
  if (!_0x204e35) {
    return;
  }
  try {
    window.PolarisSolid.mount("libSearchFocus", document.body);
    window.__libSearchFocusSolidMounted = true;
  } catch (_0x365015) {
    try {
      console.warn("[lib-search-focus] Solid 挂载失败,回落 vanilla:", _0x365015);
    } catch (_0x4c851e) {}
  }
})();
(function () {
  if (window.__libSearchFocusSolidMounted) {
    return;
  }
  function _0x1486c4() {
    var _0x4338d5 = document.querySelector(".lib-dropdown-search-bar");
    var _0x34f1f7 = document.getElementById("libDropdownSearchInput");
    if (!_0x4338d5 || !_0x34f1f7) {
      return;
    }
    _0x4338d5.addEventListener("click", function (_0x28d048) {
      if (_0x28d048.target.closest("button")) {
        return;
      }
      _0x34f1f7.focus();
    });
    _0x34f1f7.addEventListener("focus", function () {
      _0x4338d5.classList.add("focused");
    });
    _0x34f1f7.addEventListener("blur", function () {
      _0x4338d5.classList.remove("focused");
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x1486c4);
  } else {
    _0x1486c4();
  }
})();
(function () {
  if (window.__libSearchFocusSolidMounted) {
    return;
  }
  function _0x4035b5() {
    var _0x48ece3 = [{
      id: "cosProtoBtnText",
      isButton: true
    }, {
      id: "cosInputUrl",
      isButton: false
    }, {
      id: "cosInputPort",
      isButton: false
    }, {
      id: "cosInputUser",
      isButton: false
    }, {
      id: "cosInputPass",
      isButton: false
    }];
    _0x48ece3.forEach(function (_0x1590cb) {
      var _0x2f6797 = document.getElementById(_0x1590cb.id);
      if (!_0x2f6797) {
        return;
      }
      var _0x24a397 = _0x2f6797.closest ? _0x2f6797.closest(".cos-input-group") : null;
      if (!_0x24a397) {
        return;
      }
      if (_0x24a397.dataset.cosFocusBound === "1") {
        return;
      }
      _0x24a397.dataset.cosFocusBound = "1";
      _0x2f6797.addEventListener("focus", function () {
        _0x24a397.classList.add("focused");
      });
      _0x2f6797.addEventListener("blur", function () {
        _0x24a397.classList.remove("focused");
      });
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x4035b5);
  } else {
    _0x4035b5();
  }
  window.__cosLoginRebindFocus = _0x4035b5;
})();