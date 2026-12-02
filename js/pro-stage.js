/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/pro-stage.js
 * 全局导出: PolarisProStage
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  var _0x4a1f24 = 7;
  var _0x1564b9 = null;
  var _0x332989 = 0;
  var _0x55faf6 = null;
  var _0x3bf4d0 = false;
  function _0x5731fe(_0x132c1f) {
    return document.getElementById(_0x132c1f);
  }
  function _0x2bade2(_0x3e8618) {
    if (_0x1564b9) {
      _0x1564b9.style.setProperty("--v10-pst-cut", _0x3e8618 + "%");
    }
  }
  function _0x533b1e() {
    clearTimeout(_0x55faf6);
    _0x2bade2(64);
    _0x55faf6 = setTimeout(function () {
      _0x2bade2(50);
    }, 620);
  }
  function _0x4a7e60(_0x4d2b11) {
    _0x4d2b11 = Number(_0x4d2b11);
    if (!isFinite(_0x4d2b11) || _0x4d2b11 < 0 || _0x4d2b11 > _0x4a1f24 - 1) {
      return;
    }
    if (_0x4d2b11 === _0x332989) {
      _0x533b1e();
      return;
    }
    var _0x5d66bc = document.querySelectorAll(".v10-pst-tab");
    for (var _0x200d88 = 0; _0x200d88 < _0x5d66bc.length; _0x200d88++) {
      _0x5d66bc[_0x200d88].classList.toggle("on", _0x200d88 === _0x4d2b11);
    }
    var _0x3c687a = _0x5731fe("v10-pst-d" + _0x332989);
    var _0x5161e0 = _0x5731fe("v10-pst-d" + _0x4d2b11);
    if (_0x3c687a) {
      _0x3c687a.classList.remove("on");
    }
    if (_0x5161e0) {
      _0x5161e0.classList.add("on");
    }
    _0x332989 = _0x4d2b11;
    _0x533b1e();
  }
  function _0x404465(_0xb95157) {
    var _0x41208d = _0x1564b9.getBoundingClientRect();
    if (!_0x41208d.width) {
      return;
    }
    var _0x3f7cd3 = (_0xb95157 - _0x41208d.left) / _0x41208d.width * 100;
    _0x2bade2(Math.max(8, Math.min(92, _0x3f7cd3)));
  }
  function _0x3a2b7f() {
    _0x1564b9.addEventListener("pointerdown", function (_0x35e02d) {
      _0x3bf4d0 = true;
      clearTimeout(_0x55faf6);
      _0x1564b9.classList.add("dragging");
      _0x1564b9.classList.add("touched");
      try {
        _0x1564b9.setPointerCapture(_0x35e02d.pointerId);
      } catch (_0x56c313) {}
      _0x404465(_0x35e02d.clientX);
    });
    _0x1564b9.addEventListener("pointermove", function (_0x35dbf3) {
      if (_0x3bf4d0) {
        _0x404465(_0x35dbf3.clientX);
      }
    });
    function _0xf27f2a() {
      _0x3bf4d0 = false;
      _0x1564b9.classList.remove("dragging");
    }
    _0x1564b9.addEventListener("pointerup", _0xf27f2a);
    _0x1564b9.addEventListener("pointercancel", _0xf27f2a);
  }
  function _0x5ebecb() {
    var _0x439cbe = document.querySelectorAll(".v10-pst-bars");
    for (var _0x54ced1 = 0; _0x54ced1 < _0x439cbe.length; _0x54ced1++) {
      var _0x5d1f5f = _0x439cbe[_0x54ced1].getAttribute("data-bars") === "pro";
      var _0x531bac = "";
      for (var _0x17da0f = 0; _0x17da0f < 26; _0x17da0f++) {
        var _0x3b207b = 22 + Math.abs(Math.sin(_0x17da0f * 0.48 + 0.7)) * 62 + Math.abs(Math.sin(_0x17da0f * 1.7)) * 14;
        if (!_0x5d1f5f) {
          _0x3b207b *= 0.42;
        }
        _0x531bac += "<i style=\"height:" + Math.round(Math.min(_0x3b207b, 96)) + "%;" + (_0x5d1f5f ? "animation-delay:" + (_0x17da0f * 70 - 1800) + "ms;" : "") + "\"></i>";
      }
      _0x439cbe[_0x54ced1].innerHTML = _0x531bac;
    }
  }
  function _0x6c670() {
    _0x1564b9 = _0x5731fe("v10-pst");
    if (!_0x1564b9) {
      return;
    }
    _0x3a2b7f();
    _0x5ebecb();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x6c670);
  } else {
    _0x6c670();
  }
  window.PolarisProStage = {
    select: _0x4a7e60
  };
})();