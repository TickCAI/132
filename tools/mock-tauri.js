/* Polaris 前端 dev 预览用 Tauri/IPC 模拟层。
 * 仅由 tools/serve.mjs 在返回 HTML 时注入到 <head> 最前面，不改动任何还原出的源码文件。
 * 真 Tauri/WebView2 环境下本文件不会被加载（__TAURI__ 已存在时直接 return）。
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__TAURI__) return;

  var listeners = Object.create(null);
  var calls = [];
  var seq = 0;
  var props = {
    'time-pos': 0,
    duration: 0,
    pause: false,
    volume: 100,
    speed: 1,
    fullscreen: false,
    path: '',
    filename: '',
    'track-list': [],
    'chapter-list': [],
    playlist: [],
    sid: 'no',
    'secondary-sid': 'no',
    'audio-device-list': [],
    'sub-font-size': 55,
    'sub-delay': 0,
    'secondary-sub-delay': 0,
    'user-data/polaris-output-mode': 'default'
  };

  function norm(cmd) {
    return String(cmd || '').replace(/[:\-]/g, '_').toLowerCase();
  }

  function unwrap(payload) {
    if (payload && !Array.isArray(payload) && Array.isArray(payload.args)) return payload.args;
    return payload;
  }

  function dispatch(name, payload) {
    var arr = listeners[name];
    if (!arr || !arr.length) return;
    var evt = { event: name, id: ++seq, payload: payload };
    arr.slice().forEach(function (cb) {
      try { cb(evt); } catch (e) { console.warn('[mock-tauri] listener error', name, e); }
    });
  }

  function listen(name, cb) {
    var key = String(name);
    (listeners[key] || (listeners[key] = [])).push(cb);
    var id = ++seq;
    return Promise.resolve(function () {
      var arr = listeners[key] || [];
      var i = arr.indexOf(cb);
      if (i !== -1) arr.splice(i, 1);
      return id;
    });
  }

  function once(name, cb) {
    var off = null;
    var wrapped = function (e) { if (off) off(); cb(e); };
    var p = listen(name, wrapped);
    p.then(function (fn) { off = fn; });
    return p;
  }

  function emit(name, payload) {
    dispatch(String(name), payload);
    return Promise.resolve();
  }

  var EXPLICIT = {
    user_config_get: function () { return {}; },
    user_config_set: function () { return true; },
    polaris_frontend_ready: function () { return { ok: true }; },
    polaris_self_test: function () { return { ok: true, passed: true, failed: [] }; },
    frontend_fetch: function () { return null; },
    frontend_fetch_cancel: function () { return true; },
    media_server_fetch: function () { return null; },
    media_server_fetch_cancel: function () { return true; },
    proxy_get_port: function () { return 0; },
    proxy_get_ports: function () { return []; },
    proxy_set_tmdb_img_base: function () { return true; },
    proxy_preheat: function () { return true; },
    local_list_dir: function () { return []; },
    cache_read: function () { return null; },
    cache_write: function () { return true; },
    read_json_from_user_data: function () { return null; },
    load_ai_chat_history_sync: function () { return []; },
    get_overlay_render_mode: function () { return 'webview'; },
    mpv_get_player_engine_gate: function () { return { engine: 'mpv', gate: true }; },
    mpv_set_player_engine: function () { return true; },
    mpv_get_cache_policy: function () { return {}; },
    mpv_set_scale_profile: function () { return true; },
    mpv_set_fullscreen_mode: function () { return true; },
    polaris_set_dolby_vision_route: function () { return true; },
    system_display_summary: function () { return {}; },
    gpu_get_state: function () { return {}; },
    autostart_get: function () { return false; },
    app_is_store_build: function () { return false; },
    pro_verify_status: function () { return { active: false, status: 'free', pro: false }; },
    pro_integrity_init: function () { return true; },
    pro_tamper_init: function () { return true; },
    pro_monitor_init: function () { return true; },
    pro_tamper_start: function () { return true; },
    license_set_runtime_status: function () { return true; },
    polaris_set_pro_status: function () { return true; },
    trace_log: function () { return true; },
    elite_frontend_threat: function () { return false; },
    emby_credentials_list: function () { return []; },
    cloud_folder_favorites_read: function () { return []; },
    webdav_propfind: function () { return []; },
    omdb_api_key: function () { return ''; },
    tmdb_set_budget: function () { return true; },
    get_danmaku_api_url: function () { return ''; },
    ai_sign: function () { return { sign: '' }; },
    ai_chat_non_stream: function () { return { content: '（dev 预览：AI 助手未连接后端）' }; },
    ai_chat_stream: function () { return { ok: true }; },
    read_bundled_anime_map: function () { return {}; },
    danmaku_search_all: function () { return []; },
    danmaku_load_by_episode_id: function () { return []; },
    subtitle_search_all: function () { return []; },
    disc_list_titles: function () { return []; },
    mpv_get_playlist_info: function () { return null; },
    mpv_set_playlist_info: function () { return true; },
    mpv_get_video_audio_tracks: function () { return { video: [], audio: [], subtitle: [] }; },
    mpv_start: function () { return true; },
    mpv_close: function () { return true; },
    fs_readnfoifexists: function () { return null; },
    shell_open: function () { return true; },
    shell_open_external: function () { return true; }
  };

  function invoke(cmd, payload) {
    var c = norm(cmd);
    calls.push(c);
    var args = unwrap(payload);
    var a = Array.isArray(args) ? args : [];

    try {
      if (c === 'mpv_get_property') {
        var key = String(a[0] || '');
        return Promise.resolve(Object.prototype.hasOwnProperty.call(props, key) ? props[key] : null);
      }
      if (c === 'mpv_set_property') {
        var k = String(a[0] || '');
        props[k] = a[1];
        return Promise.resolve(true);
      }
      if (c === 'mpv_command') return Promise.resolve(true);
      if (c === 'mpv_load_file') {
        props.path = String(a[0] || '');
        props.filename = String(a[0] || '').split(/[\\/]/).pop();
        setTimeout(pushInitialEvents, 120);
        return Promise.resolve(true);
      }
      if (Object.prototype.hasOwnProperty.call(EXPLICIT, c)) {
        return Promise.resolve(EXPLICIT[c](a, payload));
      }
      if (/^plugin:/.test(String(cmd)) || c.indexOf('plugin_') === 0) {
        if (/read|get|list/.test(c)) return Promise.resolve(null);
        return Promise.resolve(true);
      }
      if (/set|write|init|start|emit|clear|delete|remove|close|cancel|stop|mark|record|log/.test(c)) {
        return Promise.resolve(true);
      }
      if (/list|all|search|query|tracks|chapters|history|favorites|titles|ports/.test(c)) {
        return Promise.resolve([]);
      }
      return Promise.resolve(null);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  function pushInitialEvents() {
    dispatch('first-frame', { ok: true });
    dispatch('path-changed', { path: props.path });
    dispatch('playlist-updated', { playlist: [] });
    dispatch('chapters-sync', { chapters: [] });
    dispatch('tracks', { video: [], audio: [], subtitle: [] });
    dispatch('buffering-state', { buffering: false });
    dispatch('mpv-event', { event: 'file-loaded' });
  }

  var mock = {
    calls: calls,
    props: props,
    listeners: listeners,
    invoke: invoke,
    emit: emit,
    listen: listen,
    push: dispatch,
    pushInitialEvents: pushInitialEvents
  };
  window.__POLARIS_MOCK__ = mock;

  window.__TAURI__ = {
    core: {
      invoke: invoke,
      convertFileSrc: function (p) { return p; }
    },
    event: { listen: listen, once: once, emit: emit },
    __isMock: true
  };

  // 兜底：极少数脚本早于 ipc-shim 就调用 require('electron')。
  // 不设置 process.versions.electron，避免 ipc-shim 误判为 Electron 而进入 no-op。
  if (typeof window.require !== 'function') {
    window.require = function (name) {
      if (name === 'electron') {
        return {
          ipcRenderer: {
            invoke: invoke,
            on: function (n, cb) { return listen(n, function (e) { cb({}, e.payload); }); },
            send: function () {},
            sendSync: function () { return null; },
            removeListener: function () {},
            removeAllListeners: function () {}
          }
        };
      }
      return undefined;
    };
  }

  console.log('[mock-tauri] dev 预览桥已注入（__TAURI__.core.invoke / event.listen / event.emit）');
})();
