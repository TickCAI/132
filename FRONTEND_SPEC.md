# 前端重绘规格

## 基础形态

| 项 | 约定 |
|---|---|
| 窗口 | 三窗口叠加：主窗 `index.html`（透明无边框）；播放时由 MPV 视频窗 + `mpv-overlay.html`、`danmaku-overlay.html` 两个 1:1 覆盖的透明叠层窗组成 |
| UI 框架 | 原生 DOM + CSS；少量可复用组件由脚本动态注入 |
| 视觉基调 | 纯黑电影底 + 半透明白色玻璃 + 金色强调 + Apple 系统色语义色 + iOS 风格弹性缓动 |

---

# 一、设计令牌

## 1.1 色彩

### 背景

| 令牌 | 值 | 用途 |
|---|---|---|
| `--bg-dark` | `#000` | 全局纯黑底 |
| `--bg-cinema` | `#050505` | 影院/播放舞台底 |
| `--bg-elev` | `#121212` | 内容区/面板底 |
| `--bg-frost` | `rgba(18,18,18,.72)` | 毛玻璃堆叠底板（配合 `blur(24px)`） |

### 强调色

| 令牌 | 值 | 用途 |
|---|---|---|
| `--gold` | `#d4af37` | 主金色强调（沉浸/会员/高亮） |
| `--gold-light` | `#f1d78a` | 金色浅色变体 |
| `--gold-glow` | `rgba(212,175,55,.5)` | 金色发光 |
| `--accent-blue` | `#0a84ff` | Apple 系统蓝 |
| `--accent-green` | `#34c759` | Apple 系统绿 |
| `--accent-purple` | `#bf5af2` | Apple 系统紫 |

### 语义状态色

| 令牌 | 值 |
|---|---|
| `--success` | `#34c759` |
| `--warning` | `#ff9500` |
| `--danger` | `#ff3b30` |
| `--info` | `#0a84ff` |

### 文字

| 令牌 | 值 | 层级 |
|---|---|---|
| `--text-main` | `rgba(255,255,255,.95)` | 主文字 |
| `--text-sub` | `rgba(255,255,255,.6)` | 次级说明 |
| `--text-tertiary` | `rgba(255,255,255,.4)` | 辅助/占位 |

### 玻璃与描边

| 令牌 | 值 | 用途 |
|---|---|---|
| `--glass-base` | `rgba(20,20,20,.55)` | 玻璃面板底 |
| `--glass-border` | `rgba(255,255,255,.12)` | 玻璃描边 |
| `--glass-blur` | `blur(20px) saturate(180%)` | 标准玻璃配方 |
| `--border-hairline` | `.5px solid rgba(255,255,255,.12)` | 发丝线 |
| `--border-std` | `1px solid rgba(255,255,255,.12)` | 常规分隔/描边 |

### 进度条专用

| 令牌 | 值 |
|---|---|
| `--progress-played-white` | `#fff` |
| `--progress-buffer-white` | `rgba(255,255,255,.58)` |
| `--progress-track-white` | `rgba(255,255,255,.32)` |
| `--track-cal-band` | `rgba(10,132,255,.2)`（时间校准带） |

## 1.2 字体与排版

| 令牌 | 值 |
|---|---|
| `--font-sans` | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif` |
| `--font-cjk` | `"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif` |
| `--font-mono` | `ui-monospace, "SF Mono", Menlo, Consolas, monospace` |
| `--fs-xs` / `--fs-sm` | `9px` / `11px` |
| `--fs-md` / `--fs-lg` | `13px` / `14px` |
| `--fs-xl` / `--fs-2xl` / `--fs-3xl` | `16px` / `18px` / `24px` |
| `--w-reg` / `--w-med` / `--w-semi` | `400` / `500` / `600` |
| `--w-bold` / `--w-heavy` | `700` / `800` |

## 1.3 间距、圆角与阴影

| 类别 | 令牌 | 值 |
|---|---|---|
| 间距（4px 网格） | `--sp-1` … `--sp-6` | `4 / 8 / 12 / 16 / 24 / 32 px` |
| 圆角 | `--radius-xs` / `-s` / `-m` / `-l` / `-xl` / `-pill` | `4 / 8 / 16 / 24 / 28 / 999px` |
| 阴影 | `--elev` | `0 1px 3px rgba(0,0,0,.32), 0 6px 14px rgba(0,0,0,.36), 0 12px 24px rgba(0,0,0,.28)` |
| 高光 | `--glass-highlight` | `inset 0 1px 0 rgba(255,255,255,.25)` |
| 窗口裁切 | 主窗 / MPV 叠层 | `clip-path: inset(0 round 24px)` / `inset(0 round 16px)` |

## 1.4 层级 z-index

| 区间 | 承载内容 |
|---|---|
| 1 | 应用根 `.app-container` |
| 19–20 | MPV 进度条、dock 簇、顶栏窗口按钮 |
| 50 / 55 | MPV 弹窗 / 音量胶囊 |
| 60 | iOS 底部抽屉 `.ios-sheet` |
| 99 / 100 | 设置遮罩 / 设置面板 |
| 200 / 300 | 底部导航 / 搜索浮层 |
| 350 / 400 | AI 助手 / 顶栏导航、影片详情 |
| 500 / 600 / 601 | 海报墙容器 / 用户胶囊 / 用户下拉 |
| 9998 / 9999 | 视频源抽屉遮罩与面板 / 通知、登录、许可证遮罩 |
| 99997–100060 | 入口提示、离线横幅、协议、设备管理 |
| 700000 / 999999 | 云盘登录 / 首次引导 |
| 2147483647 | 全局 Toast `#toastContainer` |

## 1.5 动效

| 令牌 | 值 | 用途 |
|---|---|---|
| `--ease-ios` | `cubic-bezier(.25,1,.5,1)` | 通用过渡 |
| `--ease-out-expo` | `cubic-bezier(.16,1,.3,1)` | 页面淡入 |
| `--ease-elastic` | `cubic-bezier(.34,1.56,.64,1)` | 抽屉、弹出 |
| `--ease-spring` | `cubic-bezier(.175,.885,.32,1.275)` | 横滑、回弹 |
| `--t-fast` / `--t-base` / `--t-slow` / `--t-emph` | `.15s` / `.2s` / `.3s` / `.5s` | 快/常规/慢/强调 |
| `pwPageEnter` | `1.31s` | 页面切换淡入 |
| `.pw-leaving` | `1.2s` | 页面离场 |

支持 `prefers-reduced-motion: reduce` 与 `prefers-reduced-transparency` 降级。

## 1.6 响应式与自适应

| 断点 | 布局变化 |
|---|---|
| ≥1680 / ≥1320 / ≥1200 / ≥1100 | 云盘货架列数 6→5→…；首页大屏微调 |
| ≤980 | 首页首屏 `min-height:100dvh`；Spotlight 内边距降为 28px；云盘根选择器单列 |
| ≤768 / ≤760 / ≤700 / ≤640 / ≤600 | 窄窗布局与导航压缩 |

| 令牌 | 值 | 用途 |
|---|---|---|
| `--tbu` | `clamp(0.78px, calc(100vw / 1280), 1px)` | 顶栏/用户栏尺寸按窗宽线性缩放：`calc(N * var(--tbu))` |

---

# 二、布局方案

## 2.1 窗口模型

```
┌─ 主窗 index.html（透明无边框，z 自管）─────────────────────┐
│  .app-container > main.player-stage                        │
│    └─ #posterWallContainer.active → .pw-page.active        │
│  + 全屏覆盖层（许可/协议/引导/设置/Toast…，均为 body 直接子级）│
└────────────────────────────────────────────────────────────┘
        ↓ 播放时 1:1 几何覆盖
┌─ MPV 视频窗 ─┐  ┌─ mpv-overlay.html（透明，仅控件接收事件）─┐
└──────────────┘  └─ danmaku-overlay.html（透明，事件全穿透）─┘
```

- 叠层窗 `html,body { background:transparent; overflow:hidden }`；MPV 叠层 `body pointer-events:none`，仅控件命中区域开启。
- 两叠层与主窗保持状态同步（进度、暂停、全屏、音量、顶栏状态）。

## 2.2 主窗 DOM 结构

```text
<body>
├─ #license-overlay              许可证锁死遮罩
├─ #license-offline-banner       离线模式提示条
├─ #aiAssistantWrapper           AI 助手面板（.ai-chat-card + .ai-input-card）
├─ #updateOverlay                更新/反馈弹窗
├─ <svg> 滤镜定义（display:none） lgRefract27 / doviFixFilter / Pro 视效
├─ #custom-title-bar             自绘标题栏：.drag-region + #min/#max/#close-btn
├─ .nv-drag-strip                顶部拖拽带
├─ .resize-handle ×8             四边 6px / 四角 24×24 缩放热区
├─ .app-container                ── 唯一应用根（fixed inset:0, flex column）
│  └─ main#stage.player-stage    ── 视频舞台（100%×100%, flex 居中）
│     ├─ #boostFx / #speedIndicator / #skipIntroBtn / #skipOutroBtn
│     ├─ #subtitleOverlay / #assSubtitleCanvas
│     ├─ #posterWallContainer.poster-wall-container   ★ 海报墙根（z500）
│     │  ├─ .pw-window-controls-area     窗口按钮避让热区
│     │  ├─ nav.lib-top-nav              ★ 单例顶栏（服务器/云盘/视图/分类/搜索）
│     │  ├─ #pwHomePage.pw-page.active   首页
│     │  ├─ #pwTVShowsPage.pw-page       剧集页
│     │  ├─ #libSearchOverlayMask / #libSearchDropdownWrapper
│     │  ├─ #pwLibraryPage.pw-page       放映厅/媒体库
│     │  ├─ #pwSearchOverlay             搜索浮层
│     │  ├─ #pwDetailOverlay             影片详情覆盖层
│     │  ├─ #cosLoginOverlay             云盘登录/CinemaOS
│     │  └─ #pwCloudBrowserPage.pw-page  云盘浏览器
│     ├─ #settingsPanel / #settingsPanelOverlay      设置（960×680）
│     ├─ #sourcePanelOverlay / #sourcePanel          视频源侧滑抽屉
│     ├─ .ios-sheet ×5                               字幕/倍速/PRO/画质/选项
│     ├─ #skipSettingsPopup / #toastContainer
│     └─ #pwUserbarPill / #pwUserbarDropdown         右上用户胶囊与下拉
├─ #trayDialogOverlay / #pwDevMgrOverlay / 会员系弹窗组
├─ #agreementOverlay / #cosDialogOverlay / #onboardingOverlay
├─ #polarisTrackPortal            追剧浮层挂载点
└─ #pwWallEntryHint               海报墙入口提示气泡
```

## 2.3 页面栈与视图切换

```css
.poster-wall-container { position:absolute; inset:0; z-index:500; display:none; }
.poster-wall-container.active { display:flex; flex-direction:column; }
.pw-page { position:absolute; inset:0; display:none; flex-direction:column; }
.pw-page.active { display:flex; }
```

- 四个主页面：`home`(#pwHomePage) / `tvshows`(#pwTVShowsPage) / `library`(#pwLibraryPage) / `cloudbrowser`(#pwCloudBrowserPage)。
- 切换入口 `window.pwSwitchPage(pageKey)`：移除所有 `.pw-page.active` → 目标页加 `.active` → 同步 `.lib-nav-item.active`；关闭设置/锚定菜单/搜索，旧页加 `.pw-leaving`。
- 进入 `library` 触发媒体库刷新；进入 `tvshows` 初始化剧集；进入 `cloudbrowser` 初始化云盘页。
- 顶栏用 `:has()` 按当前页放行：仅 home/library/cloudbrowser/search 显示 `.lib-top-nav`。
- 海报墙激活时 `body.poster-wall-active`，`:has(.poster-wall-container.active)` 隐藏视频与旧控件。

## 2.4 区域定位

| 区域 | 定位 | 位置 / 尺寸要点 |
|---|---|---|
| 标题栏 | `fixed` | `top:0; height:32px; z-index:99999`；窗口按钮靠右 |
| 缩放热区 | `fixed` | 四边 6px、四角 24×24，最大化/全屏时隐藏 |
| 顶栏 `.lib-top-nav` | `fixed` | `top:calc(55px - 29 * var(--tbu))`；左右居中，`z-index:400` |
| 首页首屏 | `relative` | `height:100%; min-height:720px; max-width:1920px; margin:0 auto` |
| 焦点轮播 `#pwSpotlight` | `relative` | 覆盖首屏全高；背景层 `inset:0`；底部对齐；`padding:0 clamp(46px,5.2vw,96px) clamp(230px,24vh,280px)` |
| 首页内容区 `.pw-content-area` | `relative` | `flex:1; padding:28px 40px 20px; margin-top:-50px` |
| 毛玻璃内容栈 | `relative` | `margin-top:-180px; backdrop-filter:blur(24px)` |
| 放映厅 Hero | `relative` | `height:calc(100vh - 160px)`；主区 `margin-top:-80px` |
| 底部导航 `.pw-bottom-nav` | `absolute` | `bottom:16px; left:50%; translateX(-50%); height:48px; z-index:200`；`.nav-hidden` 下移 100px |
| AI 助手 | `fixed` | `bottom:80px; left:50%; width:390px; max-width:90vw; z-index:350`；播放态改 `bottom:140px; right:20px` |
| 用户胶囊 | `fixed` | 右上，`height:calc(40 * var(--tbu)); z-index:600` |
| 设置面板 | `absolute` | 居中 `960×680`，`max:96vw/92vh`；侧栏 + `[data-panel=display/advanced/about]` |
| Toast | `fixed` | 顶部居中，`z-index:2147483647` |

## 2.5 内容组织

- **海报行**：`display:flex; gap:16px/20px; overflow-x:auto`（隐藏滚动条），卡片 `flex:0 0 auto; width:160px`（mini 卡 140px），hover `scale(1.1)`。不使用 CSS Grid。
- **Grid 仅用于**：云盘 CinemaOS 货架 `.cos-shelf-wrapper { grid-template-columns: repeat(N,1fr) }`（列数随断点变化）、首页云盘根选择器（≥1680 三列，≤980 单列）。
- **媒体库**：`main.lib-main-area > .lib-content-scroll > .lib-section`，纵向 flex + 内部分类/网格；搜索结果 `#libSearchResultsGrid`。
- **横向滚动**：`PolarisHorizontalScroll` 将 wheel 转为横向滚动；`pwLazyLoadObserver` 负责图片懒加载。

## 2.6 覆盖层与状态类

| 显示类 | 适用对象 |
|---|---|
| `.active` | `.pw-page` / 搜索 / 详情 / 云盘登录 / AI / 许可证 / 菜单 / MPV `.popup` |
| `.visible` | 设置面板与遮罩、Dock 淡入 |
| `.open` | iOS 抽屉、视频源抽屉、MPV 弹窗、音量胶囊 |
| `.nav-hidden` | 底部导航隐藏（下移 + 透明） |
| `.pw-leaving` | 页面离场过渡 |
| `.pw-view-discover` | 首页「发现」视图 |
| `body.poster-wall-active` | 海报墙模式 |
| `html.nv-on / nv-a / rc-c` | 新版单例顶栏方案与紧凑模式 |
| `html.win-corner-css24` | Windows 11 圆角裁切 |
| `html.pl-merge / vm-morph` | 播放栏合并 / 视图变形分支 |

覆盖层彼此独立，无嵌套模态栈。

## 2.7 MPV 叠层布局

```text
body
├─ #mpvResizeFrame          八向缩放热区（rz-n/s/w/e/nw/ne/sw/se）
├─ .logo-area > #logoWrap   顶部居中影片 Logo
├─ #dvBadge                 杜比视界徽标（左上）
├─ #osdCenterMsg / #seekFlash / #playFlash / #mpvBufferWave
├─ .topbar-wrap > .topbar   右上窗口按钮（置顶/最小化/最大化/关闭）
├─ .controls-contrast-scrim 底部对比暗幕（controls-visible 时显示）
├─ #progressWrap            进度条（left/right:24px; bottom:56px; height:26px; z19）
│  └─ #progressTrack > #progressBuffer/#progressFill/#progressChapters/#progressHandle/#progressThumb/#progressTooltip
├─ .dock-wrap               右下簇：下一集/弹幕/字幕/音轨/跳过/设置/全屏/PRO
├─ .dock-center-wrap        底部中央簇：快进秒数/播放暂停/倍速
├─ .dock-vol-wrap           音量（JS 填充）
├─ .dock-ep-wrap            左下簇：选集/杜比/剧情药丸
├─ .dock-side-wrap          右中簇：截图/小窗
├─ .dock-sideleft-wrap      左中簇：锁定/精简播放栏
├─ .popup ×13               倍速/快进/字幕/音轨/版本/章节/跳过/选集/PRO/设置/弹幕/搜索/信息
├─ #volPillWrap             竖向音量胶囊
└─ #overlayToast / #skipPromptBtn
```

**五簇锚点**（`transform:scale(var(--dock-scale))`，`transform-origin` 固定以保证缩放不漂移）：

| 簇 | 定位 | origin |
|---|---|---|
| `.dock-wrap` | `right:24px; bottom:8px` | `100% 100%` |
| `.dock-center-wrap` | `left:50%; bottom:8px` | `50% 100%` |
| `.dock-ep-wrap` | `left:24px; bottom:8px` | `0 100%` |
| `.dock-side-wrap` | `right:24px; top:50%` | `100% 50%` |
| `.dock-sideleft-wrap` | `left:24px; top:50%` | `0 50%` |

弹窗 `.popup` 为 `fixed; z-index:50`，默认隐藏；位置由触发按钮 `getBoundingClientRect()` 计算并夹在窗口内。

## 2.8 弹幕叠层布局

- `#danmaku-stage { position:absolute; inset:0; overflow:hidden; pointer-events:none }`，`.dm` 节点由 JS 动态创建。
- 滚动 `@keyframes` 在窗口尺寸变化时由 JS 动态生成；字号以全屏基准锁定。
- 暂停态 `.dm.paused { animation-play-state:paused }`；悬停用 JS 命中检测。

## 2.9 窗口状态适配

| 状态 | 表现 |
|---|---|
| 常规 | 主窗 `clip-path: inset(0 round 24px)`；MPV 叠层 `inset(0 round 16px)` |
| 最大化 | `body.window-maximized` / `body.is-maximized`：隐藏 resize 热区与圆角 |
| 全屏 | `:fullscreen` / `body.is-fullscreen`：隐藏热区，dock 锚点保持 |
| PiP 小窗 | `body.is-pip`：隐藏 Logo/杜比徽标；`pip-simple` 仅留中央簇 |
| 控件隐藏 | `body:not(.controls-visible)`：dock/进度/弹窗淡出；`.hide-cursor` 隐藏光标 |
| UI 锁定 | `body.ui-locked`：dock/进度/音量/弹窗/顶栏/Logo 全隐藏 |

## 2.10 锚点清单

```text
主窗：.app-container / main.player-stage / #posterWallContainer
      .pw-page#pwHomePage|#pwTVShowsPage|#pwLibraryPage|#pwCloudBrowserPage
      nav.lib-top-nav / .pw-bottom-nav / #pwUserbarPill / #pwUserbarDropdown
      #aiAssistantWrapper / #aiInput / #aiChatArea / #aiToggleBtn
      #settingsPanel / #settingsPanelOverlay / #settingsOptionSheet / 各 setting*Row
      #sourcePanel / .ios-sheet / #toastContainer / #pwDetailOverlay / #pwSearchOverlay
      #libDropdownSearchInput / #libCardGrid / #libCategoryBrowser / #cbFilesGrid
      #license-overlay / #onboardingOverlay / #agreementOverlay
      #polarisTrackPortal / #polaris-cv-root
MPV： #progressWrap / #progressTrack / 五个 .dock-* / .popup / #volPillWrap / #mpvResizeFrame / #overlayToast
弹幕：#danmaku-stage
```

---

# 三、功能设计

## 3.1 功能域

| 功能域 | 能力 |
|---|---|
| 播放 | 播放/暂停/seek/倍速/音量/切集切季/片源切换/全屏/PiP/截图/字幕/画质/Anime4K/平滑运动/杜比视界/音频输出策略 |
| 媒体库与刮削 | 本地+云盘扫描、TMDB/AniDB/Bangumi/Trakt 刮削、Anitomy WASM 文件名解析、别名与用户修正、NFO 边车、剧集/合集视图、BlurHash 占位海报墙 |
| 搜索与导航 | 首页/剧集/放映厅/云盘四页、单例顶栏、下拉搜索、分类浏览、追剧日历、服务器切换 |
| AI 助手 | 中文口语意图识别（播放/快进/音量/切集/搜索/推荐等）、流式对话、截图问答、历史持久化、语音输入 |
| 弹幕 | 独立透明窗渲染、轨道分配、多 provider 搜索/加载/优先级、语音转弹幕 |
| 云盘与设备 | WebDAV/SMB/SFTP/DLNA/AList/CD2/Emby/Jellyfin/Plex 接入、上传、设备管理、会话心跳、WebDAV 恢复码同步 |
| 安全与许可 | 设备指纹、许可证/PRO 校验、播放权限、降级与封禁遮罩、反调试 |
| 设置与主题 | 显示/画质/高级分组、快捷键重绑、UI 性能档位、液态玻璃、GPU 特效档位 |

## 3.2 交互流程

**启动与权限**
```
页面就绪 → 文件关联事件注册 → 前端就绪信号 → 环境/GPU 档位检测
 → 海报墙激活 → 许可证/PRO 校验（在线或缓存）
 → 协议（未同意）→ 新手指引（未完成）
校验失败 → #license-overlay / 封禁屏；离线首次 → 宽限提示 + 后台重试
播放前再次校验，未通过不进入起播过渡态
```

**选片 → 播放 → 弹幕 → 收尾**
```
pwSwitchPage("library") → 分类/搜索 → 点击海报 → pwShowDetail(item) → 播放
按源分发：
  云盘/CD2    → 云服务读取清单 → 起播 + 设置播放列表
  Emby/Jellyfin → 凭证校验 → 地址预热 → 起播（凭证失效自动重登重试）
  Plex/STRM   → 指针解析 → 安全媒体代理 → 起播
  本地        → 目录列举 / 媒体信息 → 起播
body.pw-mpv-starting → MPV 叠层同步进度、时间、剧集列表、音量
弹幕：按分集搜索/加载 → #danmaku-stage 渲染 → 时间与倍速同步
关闭：取最终进度 → 写历史/续播/服务端会话 → 回到来源页
```

**AI 对话**
```
#aiToggleBtn → #aiAssistantWrapper → #aiInput / Enter / #aiSendBtn
 → 签名请求 → 意图识别（播放控制 / 搜索 / 问答）
 → 控制类：调用页面播放接口
 → 问答类：流式返回 → 逐段追加 → 完成/失败收尾
 → 保存对话历史；失败降级非流式接口
```

**设置与快捷键**
```
#settingsPanel → setting*Row → #settingsOptionSheet
音量/主题/语言 → 用户设置读写
快捷键 → 读取映射 → 按键录制（Esc 取消、冲突校验）→ 保存映射
UI 模式 → body.ui-mode-* + 注入 <style id="__polaris_ui_mode_style__">
```

## 3.3 快捷键与鼠标交互

**快捷键**（可在设置中重绑）

| 操作 | 默认键 |
|---|---|
| 播放/暂停 | `SPACE`（双击同键切全屏；长按 .35s 临时 4×） |
| 快进/快退 | `RIGHT` / `LEFT`（长按 .30s 临时 4×） |
| 跳过 OP/ED | `S` |
| 字幕延迟 ± | `Shift+RIGHT` / `Shift+LEFT` |
| 音量 ±5 | `UP` / `DOWN` |
| 音量 ±1 | `Shift+UP` / `Shift+DOWN` |
| 弹幕延迟 ± | `Ctrl+RIGHT` / `Ctrl+LEFT` |
| 语音弹幕 | `Alt+V`（最长 60s，单条 ≤25 字，3 轨） |
| 全局禁用 | `F12`, `Ctrl+Shift+I/J/C`, `Ctrl+U`, 右键菜单 |

**鼠标交互**

- MPV 叠层 `mousemove`/`mousedown` 唤出控件，空白区事件穿透；拖动期间保持控件常显。
- 双击视频区 → 全屏。
- 进度条/音量滑块拖动期间锁定状态更新。
- 弹幕悬停暂停/高亮；全屏切换保留在飞弹幕。
- 海报横滑、懒加载；图片失败按图床 → 本地代理 → 缓存重试。
- 搜索/详情/菜单点击外部关闭；下拉菜单支持 `↑/↓/Home/End/Enter/Esc/Tab`。

## 3.4 重绘约束

1. 保留 §2.10 所列静态锚点（页面挂载目标）。
2. 保留全局入口 `window.pwSwitchPage`, `pwShowDetail`, `_showToast`, `PLAYER_CONFIG`, `PolarisSettings`, `PolarisSolid`, `cb_polaris`。
3. 保留三窗口模型；播放器 UI 不并入主窗，叠层窗保持透明与事件穿透。
4. 保留显示状态类约定（§2.6）与层级顺序（§1.4）。
