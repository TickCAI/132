/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-neighbor.js
 * 中文文案: [polaris-neighbor] cb_polaris 命名空间未就绪, 阵地, 高码率
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0xc7eb57) {
  'use strict';

  if (typeof _0xc7eb57 === "undefined") {
    return;
  }
  var _0x2d1279 = _0xc7eb57.cb_polaris;
  if (!_0x2d1279 || typeof _0x2d1279.register !== "function") {
    console.warn("[polaris-neighbor] cb_polaris 命名空间未就绪");
    return;
  }
  if (_0x2d1279.scoring && _0x2d1279.scoring._neighborLoaded === true) {
    return;
  }
  function _0x45cc3a() {
    var _0x330a0d = _0xc7eb57.PLAYER_CONFIG && _0xc7eb57.PLAYER_CONFIG.scraping && _0xc7eb57.PLAYER_CONFIG.scraping.neighbor || {};
    return {
      enabled: _0x330a0d.enabled !== false,
      majorityRatio: typeof _0x330a0d.majorityRatio === "number" && _0x330a0d.majorityRatio > 0 ? _0x330a0d.majorityRatio : 0.6,
      strongRatio: typeof _0x330a0d.strongRatio === "number" && _0x330a0d.strongRatio > 0 ? _0x330a0d.strongRatio : 0.8,
      minVideosForMajority: typeof _0x330a0d.minVideosForMajority === "number" ? _0x330a0d.minVideosForMajority : 3
    };
  }
  function _0x202d39(_0x39ecbf) {
    if (typeof _0x39ecbf !== "string") {
      return "";
    }
    return _0x39ecbf.toLowerCase().replace(/[\s.\-_,:;'"!?\u00b7\uff0c\u3002\uff01\uff1f\uff1a\uff1b\u2018\u2019\u201c\u201d]+/g, "").trim();
  }
  function _0x21f4d5(_0x5e2190) {
    try {
      if (!Array.isArray(_0x5e2190) || _0x5e2190.length === 0) {
        return null;
      }
      var _0xc64cec = _0x45cc3a();
      if (_0x5e2190.length < _0xc64cec.minVideosForMajority) {
        return null;
      }
      var _0x2b063b = new Map();
      var _0x22e978 = new Map();
      for (var _0x186cc9 = 0; _0x186cc9 < _0x5e2190.length; _0x186cc9++) {
        var _0x5e8171 = _0x5e2190[_0x186cc9];
        if (!_0x5e8171 || typeof _0x5e8171.title !== "string" || _0x5e8171.title.length === 0) {
          continue;
        }
        if (/^(\u9ad8\u7801\u7387|\u4f4e\u7801\u7387|\u8d85\u6e05|\u84dd\u5149|\u5185\u5d4c|\u5185\u5c01|\u538b\u5236|\u539f\u76d8|HD|4K|UHD)$/i.test(_0x5e8171.title.trim())) {
          continue;
        }
        var _0x1a61d4 = _0x202d39(_0x5e8171.title);
        if (_0x1a61d4.length === 0) {
          continue;
        }
        _0x2b063b.set(_0x1a61d4, (_0x2b063b.get(_0x1a61d4) || 0) + 1);
        if (!_0x22e978.has(_0x1a61d4)) {
          _0x22e978.set(_0x1a61d4, _0x5e8171.title);
        }
      }
      if (_0x2b063b.size === 0) {
        return null;
      }
      var _0xc5d3f1 = Array.from(_0x2b063b.entries()).sort(function (_0x405a7c, _0x43c0e8) {
        return _0x43c0e8[1] - _0x405a7c[1];
      });
      var _0x4654b2 = _0xc5d3f1[0][0];
      var _0x47d38a = _0xc5d3f1[0][1];
      var _0x3a8047 = _0x47d38a / _0x5e2190.length;
      if (_0x3a8047 < _0xc64cec.majorityRatio) {
        return null;
      }
      return {
        title: _0x22e978.get(_0x4654b2) || _0x4654b2,
        count: _0x47d38a,
        total: _0x5e2190.length,
        ratio: _0x3a8047,
        strong: _0x3a8047 >= _0xc64cec.strongRatio
      };
    } catch (_0x4f30b6) {
      console.warn("[polaris-neighbor] computeMajorityTitle error:", _0x4f30b6 && _0x4f30b6.message || _0x4f30b6);
      return null;
    }
  }
  function _0x341963(_0x577fcc) {
    try {
      if (!Array.isArray(_0x577fcc) || _0x577fcc.length === 0) {
        return 0;
      }
      var _0x230c87 = _0x45cc3a();
      if (!_0x230c87.enabled) {
        return 0;
      }
      var _0x3f6ac9 = _0x21f4d5(_0x577fcc);
      if (!_0x3f6ac9) {
        return 0;
      }
      var _0x3861d8 = _0x202d39(_0x3f6ac9.title);
      var _0x1a8946 = 0;
      for (var _0x31fa7d = 0; _0x31fa7d < _0x577fcc.length; _0x31fa7d++) {
        var _0x5c476b = _0x577fcc[_0x31fa7d];
        if (!_0x5c476b || typeof _0x5c476b.title !== "string") {
          continue;
        }
        var _0x22bbcc = _0x202d39(_0x5c476b.title);
        if (_0x22bbcc !== _0x3861d8) {
          _0x5c476b._polarisAnomaly = true;
          _0x5c476b._polarisMajorityTitle = _0x3f6ac9.title;
          _0x5c476b._polarisMajorityRatio = _0x3f6ac9.ratio;
          _0x1a8946++;
        } else {
          _0x5c476b._polarisAnomaly = false;
          _0x5c476b._polarisMajorityTitle = _0x3f6ac9.title;
          _0x5c476b._polarisMajorityRatio = _0x3f6ac9.ratio;
        }
      }
      if (_0x1a8946 > 0) {
        console.log("[polaris-neighbor] majority=\"" + _0x3f6ac9.title + "\" (" + _0x3f6ac9.count + "/" + _0x3f6ac9.total + " = " + (_0x3f6ac9.ratio * 100).toFixed(0) + "%); marked " + _0x1a8946 + " anomalies");
      }
      return _0x1a8946;
    } catch (_0x47e82f) {
      console.warn("[polaris-neighbor] markAnomalies error:", _0x47e82f && _0x47e82f.message || _0x47e82f);
      return 0;
    }
  }
  _0x2d1279.scoring.computeMajorityTitle = _0x21f4d5;
  _0x2d1279.scoring.markAnomalies = _0x341963;
  _0x2d1279.scoring._neighborLoaded = true;
  _0x2d1279.register("polaris-neighbor", async function () {
    if (typeof _0x2d1279.scoring.computeMajorityTitle !== "function") {
      throw new Error("computeMajorityTitle is not a function");
    }
    var _0x4d2e07 = _0x21f4d5([{
      title: "阵地"
    }, {
      title: "阵地"
    }, {
      title: "阵地"
    }, {
      title: "高码率"
    }]);
    if (!_0x4d2e07 || _0x4d2e07.count !== 3) {
      throw new Error("computeMajorityTitle self-test failed");
    }
  });
})(typeof window !== "undefined" ? window : this);