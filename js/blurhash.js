/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/blurhash.js
 * 全局导出: blurHashDecode, blurHashToDataURL, blurHashEncode, blurHashCache
 * 中文文案: [BlurHash] 缓存保存失败, [BlurHash] 解码/编码库已加载（支持方式A+B）
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function () {
  'use strict';

  const _0x46f652 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~";
  const _0x896a49 = _0x527b61 => {
    let _0x1170fa = 0;
    for (let _0x2edb04 = 0; _0x2edb04 < _0x527b61.length; _0x2edb04++) {
      _0x1170fa = _0x1170fa * 83 + _0x46f652.indexOf(_0x527b61[_0x2edb04]);
    }
    return _0x1170fa;
  };
  const _0x17cb1e = _0x3915e7 => {
    const _0x52841e = _0x3915e7 / 255;
    if (_0x52841e <= 0.04045) {
      return _0x52841e / 12.92;
    } else {
      return Math.pow((_0x52841e + 0.055) / 1.055, 2.4);
    }
  };
  const _0x3a3b49 = _0x11ce9c => {
    const _0x57a146 = Math.max(0, Math.min(1, _0x11ce9c));
    if (_0x57a146 <= 0.0031308) {
      return Math.round(_0x57a146 * 12.92 * 255 + 0.5);
    } else {
      return Math.round((Math.pow(_0x57a146, 1 / 2.4) * 1.055 - 0.055) * 255 + 0.5);
    }
  };
  const _0x574799 = (_0x34705d, _0x570179) => (_0x34705d < 0 ? -1 : 1) * Math.pow(Math.abs(_0x34705d), _0x570179);
  const _0x38d37b = _0x2107e5 => [_0x17cb1e(_0x2107e5 >> 16), _0x17cb1e(_0x2107e5 >> 8 & 255), _0x17cb1e(_0x2107e5 & 255)];
  const _0x42c509 = (_0x455be8, _0x2ad77e) => [_0x574799((Math.floor(_0x455be8 / 361) - 9) / 9, 2) * _0x2ad77e, _0x574799((Math.floor(_0x455be8 / 19) % 19 - 9) / 9, 2) * _0x2ad77e, _0x574799((_0x455be8 % 19 - 9) / 9, 2) * _0x2ad77e];
  window.blurHashDecode = (_0x53266b, _0x2238b3, _0x55bbe3, _0x468584) => {
    _0x468584 = _0x468584 || 1;
    if (!_0x53266b || _0x53266b.length < 6) {
      return null;
    }
    try {
      const _0x16b610 = _0x896a49(_0x53266b[0]);
      const _0x32fed0 = Math.floor(_0x16b610 / 9) + 1;
      const _0x52b69b = _0x16b610 % 9 + 1;
      const _0x127203 = _0x896a49(_0x53266b[1]);
      const _0x1f1ecf = (_0x127203 + 1) / 166 * _0x468584;
      const _0x230f83 = new Array(_0x52b69b * _0x32fed0);
      _0x230f83[0] = _0x38d37b(_0x896a49(_0x53266b.substring(2, 6)));
      for (let _0x59b07c = 1; _0x59b07c < _0x52b69b * _0x32fed0; _0x59b07c++) {
        _0x230f83[_0x59b07c] = _0x42c509(_0x896a49(_0x53266b.substring(4 + _0x59b07c * 2, 6 + _0x59b07c * 2)), _0x1f1ecf);
      }
      const _0x4b0c8e = new Uint8ClampedArray(_0x2238b3 * _0x55bbe3 * 4);
      for (let _0x2b2076 = 0; _0x2b2076 < _0x55bbe3; _0x2b2076++) {
        for (let _0x4021cf = 0; _0x4021cf < _0x2238b3; _0x4021cf++) {
          let _0x3bf3e5 = 0;
          let _0x1de458 = 0;
          let _0x3d5c94 = 0;
          for (let _0x42e2b6 = 0; _0x42e2b6 < _0x32fed0; _0x42e2b6++) {
            for (let _0x488187 = 0; _0x488187 < _0x52b69b; _0x488187++) {
              const _0x41bec1 = Math.cos(Math.PI * _0x4021cf * _0x488187 / _0x2238b3) * Math.cos(Math.PI * _0x2b2076 * _0x42e2b6 / _0x55bbe3);
              const _0x1373fa = _0x230f83[_0x488187 + _0x42e2b6 * _0x52b69b];
              _0x3bf3e5 += _0x1373fa[0] * _0x41bec1;
              _0x1de458 += _0x1373fa[1] * _0x41bec1;
              _0x3d5c94 += _0x1373fa[2] * _0x41bec1;
            }
          }
          const _0x44d269 = (_0x4021cf + _0x2b2076 * _0x2238b3) * 4;
          _0x4b0c8e[_0x44d269] = _0x3a3b49(_0x3bf3e5);
          _0x4b0c8e[_0x44d269 + 1] = _0x3a3b49(_0x1de458);
          _0x4b0c8e[_0x44d269 + 2] = _0x3a3b49(_0x3d5c94);
          _0x4b0c8e[_0x44d269 + 3] = 255;
        }
      }
      return _0x4b0c8e;
    } catch (_0x23019e) {
      return null;
    }
  };
  window.blurHashToDataURL = (_0x3dc865, _0x5e8026, _0x545687) => {
    _0x5e8026 = _0x5e8026 || 32;
    _0x545687 = _0x545687 || 32;
    const _0x32a41d = window.blurHashDecode(_0x3dc865, _0x5e8026, _0x545687);
    if (!_0x32a41d) {
      return null;
    }
    const _0xfde6ce = document.createElement("canvas");
    _0xfde6ce.width = _0x5e8026;
    _0xfde6ce.height = _0x545687;
    const _0x1543c9 = _0xfde6ce.getContext("2d");
    const _0x4e8d90 = _0x1543c9.createImageData(_0x5e8026, _0x545687);
    _0x4e8d90.data.set(_0x32a41d);
    _0x1543c9.putImageData(_0x4e8d90, 0, 0);
    return _0xfde6ce.toDataURL();
  };
  const _0xb73523 = (_0x5bfd1e, _0x553470) => {
    let _0x5ac601 = "";
    for (let _0x18c08f = 1; _0x18c08f <= _0x553470; _0x18c08f++) {
      _0x5ac601 = _0x46f652[Math.floor(_0x5bfd1e) % 83] + _0x5ac601;
      _0x5bfd1e = Math.floor(_0x5bfd1e / 83);
    }
    return _0x5ac601;
  };
  const _0x30cc42 = _0x2995e1 => Math.max(0, Math.min(255, Math.round(_0x2995e1 <= 0.0031308 ? _0x2995e1 * 12.92 * 255 : (Math.pow(_0x2995e1, 1 / 2.4) * 1.055 - 0.055) * 255)));
  const _0x3174c6 = _0x1e662e => {
    const _0x3dc762 = _0x1e662e / 255;
    if (_0x3dc762 <= 0.04045) {
      return _0x3dc762 / 12.92;
    } else {
      return Math.pow((_0x3dc762 + 0.055) / 1.055, 2.4);
    }
  };
  const _0x491c35 = (_0x1c9f9c, _0x4652f8) => (_0x1c9f9c < 0 ? -1 : 1) * Math.pow(Math.abs(_0x1c9f9c), _0x4652f8);
  const _0x22a02c = (_0x2b48d9, _0xe9b6ad, _0x294f54) => (_0x30cc42(_0x2b48d9) << 16) + (_0x30cc42(_0xe9b6ad) << 8) + _0x30cc42(_0x294f54);
  const _0x3eff37 = (_0xb743d9, _0xafb482, _0x28e4c5, _0x1f614d) => Math.max(0, Math.min(18, Math.floor(_0x491c35(_0xb743d9 / _0x1f614d, 0.5) * 9 + 9.5))) * 19 * 19 + Math.max(0, Math.min(18, Math.floor(_0x491c35(_0xafb482 / _0x1f614d, 0.5) * 9 + 9.5))) * 19 + Math.max(0, Math.min(18, Math.floor(_0x491c35(_0x28e4c5 / _0x1f614d, 0.5) * 9 + 9.5)));
  window.blurHashEncode = (_0x225b8f, _0x144737, _0x2a7411, _0x5a824e) => {
    _0x144737 = _0x144737 || 4;
    _0x2a7411 = _0x2a7411 || 3;
    const _0x25cb00 = () => {
      try {
        const _0x275e53 = document.createElement("canvas");
        const _0x100ea0 = 32;
        _0x275e53.width = _0x100ea0;
        _0x275e53.height = _0x100ea0;
        const _0x15a126 = _0x275e53.getContext("2d");
        _0x15a126.drawImage(_0x225b8f, 0, 0, _0x100ea0, _0x100ea0);
        const _0x273fef = _0x15a126.getImageData(0, 0, _0x100ea0, _0x100ea0).data;
        const _0x133c5b = [];
        for (let _0xf5f4d9 = 0; _0xf5f4d9 < _0x273fef.length; _0xf5f4d9 += 4) {
          _0x133c5b.push([_0x3174c6(_0x273fef[_0xf5f4d9]), _0x3174c6(_0x273fef[_0xf5f4d9 + 1]), _0x3174c6(_0x273fef[_0xf5f4d9 + 2])]);
        }
        const _0x39a14d = _0x100ea0;
        const _0x5727e4 = _0x100ea0;
        const _0xc9c3a = [];
        for (let _0x5ae048 = 0; _0x5ae048 < _0x2a7411; _0x5ae048++) {
          for (let _0x58741a = 0; _0x58741a < _0x144737; _0x58741a++) {
            let _0x31c429 = 0;
            let _0x33d4ac = 0;
            let _0x527972 = 0;
            for (let _0x196d20 = 0; _0x196d20 < _0x5727e4; _0x196d20++) {
              for (let _0x5b1d29 = 0; _0x5b1d29 < _0x39a14d; _0x5b1d29++) {
                const _0x590af9 = Math.cos(Math.PI * _0x58741a * _0x5b1d29 / _0x39a14d) * Math.cos(Math.PI * _0x5ae048 * _0x196d20 / _0x5727e4);
                const _0x353a45 = _0x133c5b[_0x196d20 * _0x39a14d + _0x5b1d29];
                _0x31c429 += _0x590af9 * _0x353a45[0];
                _0x33d4ac += _0x590af9 * _0x353a45[1];
                _0x527972 += _0x590af9 * _0x353a45[2];
              }
            }
            const _0x5cc803 = _0x58741a === 0 && _0x5ae048 === 0 ? 1 / (_0x39a14d * _0x5727e4) : 2 / (_0x39a14d * _0x5727e4);
            _0xc9c3a.push([_0x31c429 * _0x5cc803, _0x33d4ac * _0x5cc803, _0x527972 * _0x5cc803]);
          }
        }
        const _0x17d46d = _0xc9c3a[0];
        let _0x10ea17 = 0;
        for (let _0x499dec = 1; _0x499dec < _0xc9c3a.length; _0x499dec++) {
          const _0x360734 = _0xc9c3a[_0x499dec];
          _0x10ea17 = Math.max(_0x10ea17, Math.abs(_0x360734[0]), Math.abs(_0x360734[1]), Math.abs(_0x360734[2]));
        }
        let _0x38d73f = "";
        const _0x16fdd5 = _0x144737 - 1 + (_0x2a7411 - 1) * 9;
        _0x38d73f += _0xb73523(_0x16fdd5, 1);
        let _0x4e56bb;
        if (_0x10ea17 > 0) {
          _0x4e56bb = Math.max(0, Math.min(82, Math.floor(_0x10ea17 * 166 - 0.5)));
          _0x38d73f += _0xb73523(_0x4e56bb, 1);
        } else {
          _0x4e56bb = 0;
          _0x38d73f += _0xb73523(0, 1);
        }
        _0x38d73f += _0xb73523(_0x22a02c(_0x17d46d[0], _0x17d46d[1], _0x17d46d[2]), 4);
        const _0x51110f = (_0x4e56bb + 1) / 166;
        for (let _0x8f1c4b = 1; _0x8f1c4b < _0xc9c3a.length; _0x8f1c4b++) {
          const _0x5d03a9 = _0xc9c3a[_0x8f1c4b];
          _0x38d73f += _0xb73523(_0x3eff37(_0x5d03a9[0], _0x5d03a9[1], _0x5d03a9[2], _0x51110f), 2);
        }
        if (_0x5a824e) {
          _0x5a824e(_0x38d73f);
        }
      } catch (_0x151773) {
        if (_0x5a824e) {
          _0x5a824e(null);
        }
      }
    };
    if (window.requestIdleCallback) {
      window.requestIdleCallback(_0x25cb00, {
        timeout: 2000
      });
    } else {
      setTimeout(_0x25cb00, 100);
    }
  };
  const _0x21077b = "polaris_blurhash_v1";
  const _0x108efc = 5000;
  window.blurHashCache = {
    _cache: null,
    _load: function () {
      if (this._cache) {
        return this._cache;
      }
      try {
        this._cache = JSON.parse(localStorage.getItem(_0x21077b) || "{}");
      } catch (_0x1a0b78) {
        this._cache = {};
      }
      return this._cache;
    },
    _save: function () {
      try {
        localStorage.setItem(_0x21077b, JSON.stringify(this._cache));
      } catch (_0x476395) {
        console.warn("[BlurHash] 缓存保存失败");
      }
    },
    get: function (_0x119a0e) {
      const _0x2840d5 = this._load();
      const _0x2a75dc = _0x2840d5[_0x119a0e];
      if (_0x2a75dc) {
        _0x2a75dc.t = Date.now();
        return _0x2a75dc.h;
      }
      return null;
    },
    set: function (_0x5735ba, _0x1e44aa) {
      if (!_0x1e44aa || !_0x5735ba) {
        return;
      }
      const _0x3ae884 = this._load();
      const _0x40c61f = Object.keys(_0x3ae884);
      if (_0x40c61f.length >= _0x108efc) {
        _0x40c61f.sort((_0x5902ce, _0xdf305f) => (_0x3ae884[_0x5902ce].t || 0) - (_0x3ae884[_0xdf305f].t || 0));
        for (let _0x491418 = 0; _0x491418 < 100; _0x491418++) {
          delete _0x3ae884[_0x40c61f[_0x491418]];
        }
      }
      _0x3ae884[_0x5735ba] = {
        h: _0x1e44aa,
        t: Date.now()
      };
      this._cache = _0x3ae884;
      clearTimeout(this._saveTimer);
      this._saveTimer = setTimeout(() => this._save(), 1000);
    },
    clear: function () {
      try {
        localStorage.removeItem(_0x21077b);
        this._cache = {};
      } catch (_0x593acf) {}
    }
  };
  console.log("[BlurHash] 解码/编码库已加载（支持方式A+B）");
})();