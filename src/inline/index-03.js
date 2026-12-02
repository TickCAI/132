/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: src/inline/index-03.js
 * 中文文案: 同源自适应, ); /* [sortfit-20260713] 以, 项为字体样本(四项同字号) * /
  }
  if (document.readyState ===
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
/* [R1修复 20260630] 顶栏搜索钮等高于导航胶囊: 原 align-self:stretch+aspect-ratio 在 WebView2 失效→塌成小图标; 改用 ResizeObserver 实时量胶囊高度并设搜索钮宽高=胶囊高(圆形等高, 同预览定稿) */
(function () {
  function sizeOne(pillSel, btnSel) {
    var pill = document.querySelector(pillSel);
    var btn = document.querySelector(btnSel);
    if (!pill || !btn) {
      return;
    }
    function apply() {
      var h = Math.round(pill.getBoundingClientRect().height);
      if (h > 0) {
        btn.style.width = h + "px";
        btn.style.height = h + "px";
      }
    }
    apply();
    try {
      new ResizeObserver(apply).observe(pill);
    } catch (_e) {}
    window.addEventListener("resize", apply);
  }
  /* [sortfit-20260713 用户拍板] 排序下拉选项字体 = 顶栏导航按钮"同源自适应"引擎(与上方 sizeOne 同款
     ResizeObserver 范式): 运行时读取 .lib-nav-item 的实际 font-size / letter-spacing, 镜像为根级
     CSS 变量 --lib-nav-font-size / --lib-nav-letter-spacing, 由 .lib-sort-option(main.css)消费 ——
     顶栏字号今后任何变化(含未来引入的自适应)零漂移自动跟随, 单一真源绝不双写。 */
  function fontSync(sel) {
    var el = document.querySelector(sel);
    if (!el) {
      return;
    }
    function apply() {
      try {
        var cs = getComputedStyle(el);
        document.documentElement.style.setProperty("--lib-nav-font-size", cs.fontSize);
        document.documentElement.style.setProperty("--lib-nav-letter-spacing", cs.letterSpacing);
      } catch (_e) {}
    }
    apply();
    try {
      new ResizeObserver(apply).observe(el);
    } catch (_e) {}
    window.addEventListener("resize", apply);
  }
  function init() {
    /* [navunify 20260704] 首页自有顶栏(.pw-nav-center/#pwHomeSearchBtn)已移除, 原首页 sizeOne 行随之删除; 单例顶栏一对即覆盖四界面 */
    sizeOne(".lib-nav-center", ".lib-nav-search-pill.lib-nav-search-icon-btn");
    fontSync(".lib-nav-item[data-page=\"library\"]"); /* [sortfit-20260713] 以"放映厅"项为字体样本(四项同字号) */
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();