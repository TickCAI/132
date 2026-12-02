/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: src/inline/index-02.js
 * 全局导出: __polarisHandleFileOpen
 * IPC 命令: polaris_frontend_ready
 * 中文文案: 收到先存路径, 等处理函数就位再投递
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
document.addEventListener("DOMContentLoaded", function () {
  try {
    var ev = window.__TAURI__ && window.__TAURI__.event;
    // R83: 先订阅 polaris-open-file(Rust 收到就绪信号后延迟 400ms 发回, 此刻订阅已激活), 再通知 Rust。
    // [R83·投递韧性 2026-06-11] __polarisHandleFileOpen 由后续重型脚本定义; invoke 无竞速主路使
    //   ready 信号比旧事件路径更早 → Rust 的 +400ms emit 到达时处理函数可能尚未就位, 旧代码此时
    //   静默丢弃 = 文件关联自动播放丢失(实测复现)。改为"收到先存路径, 等处理函数就位再投递"
    //   (200ms × 最多 150 次 ≈ 30s 上限, 覆盖冷盘慢启动; 就位即投递, 正常机器 <1s)。
    if (ev && typeof ev.listen === "function") {
      ev.listen("polaris-open-file", function (e) {
        try {
          var fp = e && e.payload;
          if (!fp) {
            return;
          }
          var _tries = 0;
          (function _deliverOpenFile() {
            if (typeof window.__polarisHandleFileOpen === "function") {
              try {
                window.__polarisHandleFileOpen(fp);
              } catch (_eh) {}
              return;
            }
            if (++_tries <= 150) {
              setTimeout(_deliverOpenFile, 200);
            }
          })();
        } catch (_eo) {}
      }).catch(function () {});
    }
    // [P4·ready 无竞速通道 2026-06-11] BOOT 探针实锤: EBWebView 缓存热时本页在 Rust setup 注册事件监听
    //   【之前】就跑完 DOMContentLoaded → 旧的纯 emit 射进虚空永久丢失(Tauri 事件不重放), 每次启动
    //   退化走 4s 兜底且文件关联自动播放丢失; 缓存冷时页面加载 1.3-3.7s 则监听先赢 → 竞速潜伏数周只偶发。
    //   根治: 优先 invoke polaris_frontend_ready(invoke_handler 在任何 webview 启动前注册完毕, 物理无竞速);
    //   emit 保留为老后端兼容兜底。Rust 侧三通道(invoke/事件/4s 超时)原子幂等汇聚, 重复到达零副作用。
    var core = window.__TAURI__ && window.__TAURI__.core;
    if (core && typeof core.invoke === "function") {
      core.invoke("polaris_frontend_ready").catch(function () {});
    }
    if (ev && typeof ev.emit === "function") {
      var _er = ev.emit("polaris-frontend-ready");
      if (_er && typeof _er.catch === "function") {
        _er.catch(function () {});
      }
    }
  } catch (_e) {}
});