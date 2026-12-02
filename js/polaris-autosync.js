/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: js/polaris-autosync.js
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
window.addEventListener("load", function () {
  setTimeout(function () {
    try {
      if (window.cb_polaris && window.cb_polaris.sync && typeof window.cb_polaris.sync.autoSyncOnce === "function" && window.PLAYER_CONFIG && window.PLAYER_CONFIG.scraping && window.PLAYER_CONFIG.scraping.syncRest && window.PLAYER_CONFIG.scraping.syncRest.enabled === true) {
        window.cb_polaris.sync.autoSyncOnce().catch(function () {});
      }
    } catch (_0x254ff4) {}
  }, 5000);
}, {
  once: true
});