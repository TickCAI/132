/* === 模块索引 · 自动推断（静态扫描还原后代码生成，非原始源码注释） ===
 * 源文件: polaris-vendor/polaris-library-editor-ui.js
 * DOM 锚点: #lcwBrBody, #lcwBrCount, #lcwBrStats, #lcwBrVisible, #lcwBrSearch, #lcwBrMode, #lcwBrStatusFilter, #lcwBrRules, #lcwBrRulesToggle, #lcwBrSelectAll, #lcwBrRestore, #lcwBrApply, #lcwBrCancel, #lcwBrClose
 * 中文文案: 用户确认, 已映射, 文件名识别, 部分映射, 待确认, 查询失败, TMDB 无此集, 未识别, 用户清除, 已刮削, 需要确认, 已保存类型与 TMDB ID
 * 说明: 变量名仍为 _0x... 形式，系 obfuscator.io 遗留；以上线索用于快速定位模块职责。
 * ==================================================================== */
(function (_0x1f2307) {
  'use strict';

  if (!_0x1f2307 || _0x1f2307.PolarisLibraryEditorUI && _0x1f2307.PolarisLibraryEditorUI._loaded) {
    return;
  }
  var _0x365dbe = "lcwBatchRenameOverlay";
  var _0x544d52 = /\b(4320p|2160p|1080p|720p|4k|8k|hdr10\+|hdr10|hdr|dovi|dv|dolby[ ._-]?vision|x265|x264|h[ ._-]?265|h[ ._-]?264|hevc|avc|av1|remux|blu[ ._-]?ray|bdrip|web[ ._-]?dl|webrip|60fps|120fps|atmos|truehd|dts[ ._-]?hd|dts|imax)\b/gi;
  function _0x4ef852(_0x4b033f) {
    if (_0x4b033f == null) {
      return "";
    } else {
      return String(_0x4b033f);
    }
  }
  function _0x589468() {
    return _0x1f2307.PolarisScrapeModel || null;
  }
  function _0x258dad() {
    return _0x1f2307.PolarisLibraryEditor || _0x1f2307.PolarisLibrary && _0x1f2307.PolarisLibrary.editor || null;
  }
  function _0x1e1a57(_0x2402bc, _0x57218f, _0x159171) {
    var _0x3bfa4c = document.createElement(_0x2402bc);
    if (_0x57218f) {
      _0x3bfa4c.className = _0x57218f;
    }
    if (_0x159171 != null) {
      _0x3bfa4c.textContent = _0x159171;
    }
    return _0x3bfa4c;
  }
  function _0x2e02c8(_0x357f4f, _0xd09a03) {
    var _0x1acaef = _0x1e1a57("button", _0xd09a03 || "lcw-br-pill", _0x357f4f);
    _0x1acaef.type = "button";
    return _0x1acaef;
  }
  function _0x283ae2(_0x109b19, _0x4290cc) {
    var _0x7f9db = document.createElement("option");
    _0x7f9db.value = _0x109b19;
    _0x7f9db.textContent = _0x4290cc;
    return _0x7f9db;
  }
  function _0x44c633(_0x255824) {
    var _0x4b02dd = _0x589468();
    return _0x4b02dd && _0x4b02dd.normalizeMediaType(_0x255824) || null;
  }
  function _0x4b9695(_0x2f72fe) {
    var _0x4e199a = [];
    var _0x2a168b = Object.create(null);
    var _0x2cdb63;
    _0x544d52.lastIndex = 0;
    while ((_0x2cdb63 = _0x544d52.exec(_0x4ef852(_0x2f72fe))) !== null) {
      var _0x402fbe = _0x2cdb63[1];
      var _0x3f379c = _0x402fbe.toLowerCase().replace(/[ ._-]/g, "");
      if (!_0x2a168b[_0x3f379c]) {
        _0x2a168b[_0x3f379c] = true;
        _0x4e199a.push(_0x402fbe);
      }
      if (_0x4e199a.length >= 6) {
        break;
      }
    }
    return _0x4e199a;
  }
  function _0x5005c1(_0x5e931d) {
    var _0x813250 = _0x589468();
    if (!_0x5e931d) {
      return null;
    }
    if (_0x813250 && typeof _0x813250.normalizeEpisodeSpec === "function") {
      return _0x813250.normalizeEpisodeSpec(_0x5e931d);
    }
    return _0x5e931d;
  }
  function _0x4ed4e4(_0x43add2) {
    var _0xbe8c3a = _0x589468();
    if (_0xbe8c3a && typeof _0xbe8c3a.episodeCode === "function") {
      return _0xbe8c3a.episodeCode({
        episodeSpec: _0x43add2.episodeSpec
      });
    } else {
      return "";
    }
  }
  function _0x2608b9(_0x428ba0) {
    var _0x30df80 = {
      user_confirmed: "用户确认",
      mapped: "已映射",
      parsed: "文件名识别",
      partially_mapped: "部分映射",
      review_required: "待确认",
      lookup_failed: "查询失败",
      not_found: "TMDB 无此集",
      not_detected: "未识别",
      user_cleared: "用户清除"
    };
    return _0x30df80[_0x4ef852(_0x428ba0)] || _0x4ef852(_0x428ba0);
  }
  function _0x470012(_0x42fa04) {
    var _0x4fc9a1 = {
      scraped: "已刮削",
      unidentified: "未识别",
      needs_review: "需要确认"
    };
    return _0x4fc9a1[_0x4ef852(_0x42fa04)] || "未识别";
  }
  function _0x5903dd(_0x1a5439) {
    var _0x216bc3 = {
      accepted_identity: "已保存类型与 TMDB ID",
      running: "正在识别",
      queued: "等待识别",
      retry_wait: "等待重试",
      retry_due: "可重新识别",
      unmatched: "尚未匹配",
      no_match: "未找到可靠候选",
      ambiguous: "候选存在歧义",
      invalid_authority: "身份数据无效",
      rejected: "候选未通过阈值",
      retry_exhausted: "自动重试已用尽",
      suspect: "疑似普通视频"
    };
    var _0x51968c = {
      extras_or_sample: "花絮/样片特征",
      music_directory: "音乐目录",
      temporary_download_tree: "下载临时目录",
      screen_recording: "录屏特征",
      camera_video: "相机文件特征",
      opaque_name: "文件名信息不足",
      runtime_suspect: "时长疑似非正片"
    };
    var _0xe349e6 = [];
    var _0x501cb3 = _0x4ef852(_0x1a5439 && _0x1a5439.scrapeSubstate);
    if (_0x216bc3[_0x501cb3]) {
      _0xe349e6.push(_0x216bc3[_0x501cb3]);
    }
    (_0x1a5439 && Array.isArray(_0x1a5439.mediaReasonCodes) ? _0x1a5439.mediaReasonCodes : []).forEach(function (_0x5bfda8) {
      var _0x5eadcc = _0x51968c[_0x4ef852(_0x5bfda8)] || _0x4ef852(_0x5bfda8);
      if (_0x5eadcc && _0xe349e6.indexOf(_0x5eadcc) < 0) {
        _0xe349e6.push(_0x5eadcc);
      }
    });
    return _0xe349e6.join(" · ");
  }
  function _0x822e7e(_0x14887f) {
    var _0x3ab569 = _0x14887f || {};
    var _0x3e8588 = _0x5e182c();
    var _0x49f6fa = {
      schemaVersion: Number(_0x3ab569.schemaVersion || 2),
      directories: [],
      groups: [],
      operationMode: "rematch",
      statusFilter: "all",
      defaultPreset: _0x3e8588.preset,
      customMovie: _0x3e8588.customMovie,
      customTv: _0x3e8588.customTv,
      savedRule: _0x3e8588,
      stats: {},
      totalFiles: Number(_0x3ab569.totalFiles || 0),
      totalDirectories: Number(_0x3ab569.totalDirectories || 0),
      totalGroups: Number(_0x3ab569.totalGroups || 0),
      rootCount: Number(_0x3ab569.rootCount || _0x3ab569.scope && _0x3ab569.scope.rootsResolved || 0),
      hardExcludedCount: Number(_0x3ab569.hardExcludedCount || _0x3ab569.scope && _0x3ab569.scope.hardExcludedCount || 0)
    };
    (Array.isArray(_0x3ab569.directories) ? _0x3ab569.directories : []).forEach(function (_0xc10988, _0x1c2e79) {
      var _0x1e451b = {
        key: _0x4ef852(_0xc10988.directoryKey || "directory-" + _0x1c2e79),
        name: _0x4ef852(_0xc10988.name || _0xc10988.path || "/"),
        path: _0x4ef852(_0xc10988.path || "/"),
        sourceLabel: _0x4ef852(_0xc10988.sourceLabel || _0xc10988.cloudType || ""),
        cloudType: _0x4ef852(_0xc10988.cloudType),
        sourceId: _0x4ef852(_0xc10988.sourceId),
        fileCount: Number(_0xc10988.fileCount || 0),
        statusRank: Number(_0xc10988.statusRank == null ? 99 : _0xc10988.statusRank),
        statusCounts: Object.assign({
          scraped: 0,
          unidentified: 0,
          needs_review: 0
        }, _0xc10988.statusCounts || {}),
        groups: [],
        expanded: _0x1c2e79 === 0
      };
      (Array.isArray(_0xc10988.groups) ? _0xc10988.groups : []).forEach(function (_0x169d9a, _0x803746) {
        var _0x297648 = _0x44c633(_0x169d9a.mediaType) || (_0x169d9a.rows && _0x169d9a.rows.some(function (_0x55cb26) {
          return !!_0x55cb26.episodeSpec;
        }) ? "tv" : null);
        var _0x33d5fc = _0x4ef852(_0x169d9a.seriesPoster);
        if (!_0x33d5fc && Array.isArray(_0x169d9a.rows)) {
          for (var _0x102146 = 0; _0x102146 < _0x169d9a.rows.length; _0x102146++) {
            _0x33d5fc = _0x4ef852(_0x169d9a.rows[_0x102146] && _0x169d9a.rows[_0x102146].seriesPoster);
            if (_0x33d5fc) {
              break;
            }
          }
        }
        if (!_0x33d5fc) {
          _0x33d5fc = _0x4ef852(_0x169d9a.poster);
        }
        var _0x1b540d = _0x4ef852(_0x169d9a.seasonPoster);
        var _0x160ebb = _0x169d9a.selectedSeason == null || !_0x1b540d ? null : Number(_0x169d9a.selectedSeason);
        if (_0x160ebb != null && !Number.isFinite(_0x160ebb)) {
          _0x160ebb = null;
        }
        var _0x413acf = _0x4ef852(_0x169d9a.backdrop);
        if (!_0x413acf && Array.isArray(_0x169d9a.rows)) {
          for (var _0x3d69ef = 0; _0x3d69ef < _0x169d9a.rows.length; _0x3d69ef++) {
            _0x413acf = _0x4ef852(_0x169d9a.rows[_0x3d69ef] && _0x169d9a.rows[_0x3d69ef].backdrop);
            if (_0x413acf) {
              break;
            }
          }
        }
        var _0x351ea7 = {
          key: _0x4ef852(_0x169d9a.groupKey || _0x1e451b.key + "::group-" + _0x803746),
          directory: _0x1e451b,
          contentId: _0x4ef852(_0x169d9a.contentId),
          draft: {
            title: _0x4ef852(_0x169d9a.title).trim(),
            year: _0x4ef852(_0x169d9a.year).replace(/\D/g, "").slice(0, 4),
            tmdbId: _0x169d9a.tmdbId == null ? "" : _0x4ef852(_0x169d9a.tmdbId).replace(/\D/g, ""),
            type: _0x297648
          },
          rulePreset: _0x49f6fa.defaultPreset,
          poster: _0x1b540d || _0x33d5fc,
          originalPoster: _0x1b540d || _0x33d5fc,
          seriesPoster: _0x33d5fc,
          originalSeriesPoster: _0x33d5fc,
          seasonPoster: _0x1b540d,
          originalSeasonPoster: _0x1b540d,
          backdrop: _0x413acf,
          originalBackdrop: _0x413acf,
          overview: _0x4ef852(_0x169d9a.overview),
          rating: _0x4ef852(_0x169d9a.rating),
          genres: _0x4ef852(_0x169d9a.genres),
          matchStatus: _0x4ef852(_0x169d9a.matchStatus),
          scrapeStatus: _0x4ef852(_0x169d9a.scrapeStatus || "unidentified"),
          scrapeSubstate: _0x4ef852(_0x169d9a.scrapeSubstate || ""),
          statusRank: Number(_0x169d9a.statusRank == null ? 2 : _0x169d9a.statusRank),
          lockedByUser: !!_0x169d9a.lockedByUser,
          selectedSeason: _0x160ebb,
          originalSelectedSeason: _0x160ebb,
          rows: [],
          candidates: [],
          lookupSequence: 0,
          lookupController: null
        };
        (Array.isArray(_0x169d9a.rows) ? _0x169d9a.rows : []).forEach(function (_0x4fe87f) {
          var _0x1957cc = _0x4fe87f.file || {};
          var _0x1a5526 = _0x4ef852(_0x4fe87f.realName || _0x1957cc.name || _0x4fe87f.path).trim();
          _0x351ea7.rows.push({
            source: _0x4fe87f,
            file: _0x1957cc,
            fileKey: _0x4ef852(_0x4fe87f.fileKey || _0x1957cc.fileKey),
            cloudType: _0x4ef852(_0x4fe87f.cloudType || _0x1957cc.cloudType),
            sourceKey: _0x4ef852(_0x4fe87f.sourceKey || _0x1957cc.sourceKey || _0x1957cc.sourceId),
            parentPath: _0x4ef852(_0x4fe87f.parentPath || _0x1957cc.parentPath),
            path: _0x4ef852(_0x4fe87f.path || _0x1957cc.path),
            realName: _0x1a5526,
            alias: _0x4ef852(_0x4fe87f.alias).trim(),
            scrapeStatus: _0x4ef852(_0x4fe87f.scrapeStatus || _0x169d9a.scrapeStatus || "unidentified"),
            scrapeSubstate: _0x4ef852(_0x4fe87f.scrapeSubstate || _0x169d9a.scrapeSubstate || ""),
            mediaAdmission: _0x4ef852(_0x4fe87f.mediaAdmission || "eligible"),
            mediaReasonCodes: Array.isArray(_0x4fe87f.mediaReasonCodes) ? _0x4fe87f.mediaReasonCodes.slice() : [],
            jobStatus: _0x4ef852(_0x4fe87f.jobStatus),
            jobReason: _0x4ef852(_0x4fe87f.jobReason),
            quality: _0x4b9695(_0x1a5526),
            part: _0x589468() && typeof _0x589468().parsePartToken === "function" ? _0x589468().parsePartToken(_0x1a5526) : "",
            episodeSpec: _0x5005c1(_0x4fe87f.episodeSpec),
            episodeExplicit: false,
            episodeMappingStatus: _0x4ef852(_0x4fe87f.episodeMappingStatus),
            episodeMappingLockedByUser: !!_0x4fe87f.episodeMappingLockedByUser,
            episodeStill: _0x4ef852(_0x4fe87f.episodeStill),
            episodeName: _0x4ef852(_0x4fe87f.episodeName),
            episodeOverview: _0x4ef852(_0x4fe87f.episodeOverview),
            selected: false,
            next: "",
            status: "pending",
            reason: ""
          });
        });
        if (_0x351ea7.rows.length) {
          _0x1e451b.groups.push(_0x351ea7);
          _0x49f6fa.groups.push(_0x351ea7);
        }
      });
      if (_0x1e451b.groups.length) {
        _0x49f6fa.directories.push(_0x1e451b);
      }
    });
    _0x49f6fa.totalDirectories = _0x49f6fa.directories.length;
    _0x49f6fa.totalGroups = _0x49f6fa.groups.length;
    _0x49f6fa.totalFiles = _0x49f6fa.groups.reduce(function (_0x6b9f68, _0x384b91) {
      return _0x6b9f68 + _0x384b91.rows.length;
    }, 0);
    return _0x7638f5(_0x49f6fa);
  }
  function _0x4b554f(_0x18bb65, _0x5418ee) {
    if (_0x5418ee.draft.type === "tv") {
      return _0x18bb65.customTv;
    } else {
      return _0x18bb65.customMovie;
    }
  }
  function _0x22f77e(_0x388bb3, _0x9edd26, _0x15b612) {
    var _0x310966 = _0x589468();
    var _0x55fc7f = _0x388bb3.operationMode === "rematch" ? _0x310966 && _0x310966.composeSearchAlias : _0x310966 && _0x310966.composeAlias;
    if (typeof _0x55fc7f !== "function") {
      return {
        ok: false,
        alias: "",
        reason: "scrape_model_unavailable"
      };
    }
    return _0x55fc7f({
      type: _0x9edd26.draft.type,
      tmdbId: _0x9edd26.draft.tmdbId,
      draft: {
        title: _0x9edd26.draft.title,
        year: _0x9edd26.draft.year
      },
      row: {
        episodeSpec: _0x15b612.episodeSpec,
        part: _0x15b612.part,
        quality: _0x15b612.quality,
        resolution: _0x15b612.source.resolution || _0x15b612.file.resolution,
        source: _0x15b612.source.source || _0x15b612.file.source,
        videoCodec: _0x15b612.source.videoCodec || _0x15b612.file.videoCodec,
        audioCodec: _0x15b612.source.audioCodec || _0x15b612.file.audioCodec,
        releaseGroup: _0x15b612.source.releaseGroup || _0x15b612.file.releaseGroup
      },
      preset: _0x9edd26.rulePreset,
      template: _0x4b554f(_0x388bb3, _0x9edd26),
      requireTypedId: _0x388bb3.operationMode !== "rematch"
    });
  }
  function _0x508e02(_0x509445, _0x19e112) {
    _0x509445.selected = !!_0x19e112;
  }
  function _0x9110a1(_0x50d3ee) {
    if (!_0x50d3ee || !_0x50d3ee.rows.length) {
      return;
    }
    if (_0x50d3ee.rows.some(function (_0x188646) {
      return _0x188646.selected;
    })) {
      return;
    }
    _0x50d3ee.rows.forEach(function (_0x35736b) {
      _0x508e02(_0x35736b, true);
    });
  }
  function _0x7638f5(_0x271b18) {
    var _0xe974be = {
      total: 0,
      selected: 0,
      ready: 0,
      current: 0,
      identityOnly: 0,
      blocked: 0,
      conflict: 0,
      aliased: 0
    };
    var _0x5944d5 = Object.create(null);
    var _0x5eecc7 = _0x271b18.operationMode === "confirm";
    _0x271b18.groups.forEach(function (_0x1cdd39) {
      _0x1cdd39.rows.forEach(function (_0x2d3799) {
        _0xe974be.total++;
        if (_0x2d3799.alias) {
          _0xe974be.aliased++;
        }
        if (!_0x2d3799.selected && _0x2d3799.alias) {
          _0x5944d5[[_0x2d3799.cloudType, _0x2d3799.sourceKey || "local", _0x2d3799.parentPath, _0x2d3799.alias.toLowerCase()].join("::")] = _0x2d3799.fileKey;
        }
      });
    });
    _0x271b18.groups.forEach(function (_0x12b436) {
      var _0x1b12ed = _0x589468() && _0x589468().makeTypedIdentity(_0x12b436.draft.type, _0x12b436.draft.tmdbId);
      var _0x4276ed = !!_0x1b12ed && _0x12b436.contentId !== _0x1b12ed.contentId;
      _0x12b436.rows.forEach(function (_0x18f751) {
        _0x18f751.next = "";
        _0x18f751.reason = "";
        if (!_0x18f751.selected) {
          _0x18f751.status = "excluded";
          _0x18f751.reason = "未选择";
          return;
        }
        _0xe974be.selected++;
        if (!_0x18f751.fileKey || !_0x18f751.path) {
          _0x18f751.status = "blocked";
          _0x18f751.reason = "媒体记录不完整";
          _0xe974be.blocked++;
          return;
        }
        if (_0x18f751.cloudType !== "local" && !_0x18f751.sourceKey) {
          _0x18f751.status = "blocked";
          _0x18f751.reason = "来源身份缺失";
          _0xe974be.blocked++;
          return;
        }
        if (!_0x44c633(_0x12b436.draft.type)) {
          _0x18f751.status = "blocked";
          _0x18f751.reason = "请选择剧集或电影";
          _0xe974be.blocked++;
          return;
        }
        if (_0x5eecc7 && !_0x1b12ed) {
          _0x18f751.status = "blocked";
          _0x18f751.reason = "请确认当前类型下的 TMDB ID";
          _0xe974be.blocked++;
          return;
        }
        if (!_0x4ef852(_0x12b436.draft.title).trim()) {
          _0x18f751.status = "blocked";
          _0x18f751.reason = "展示标题不能为空";
          _0xe974be.blocked++;
          return;
        }
        var _0x46967a = _0x22f77e(_0x271b18, _0x12b436, _0x18f751);
        if (!_0x46967a.ok && _0x46967a.reason === "episode_mapping_unresolved" && _0x5eecc7) {
          _0x18f751.status = "identity-only";
          _0x18f751.reason = "作品身份可保存，季集待确认，不生成错误别名";
          _0xe974be.identityOnly++;
          return;
        }
        if (!_0x46967a.ok) {
          _0x18f751.status = "blocked";
          _0x18f751.reason = _0x4a9ef3(_0x46967a.reason);
          _0xe974be.blocked++;
          return;
        }
        _0x18f751.next = _0x46967a.alias;
        var _0x4b7523 = [_0x18f751.cloudType, _0x18f751.sourceKey || "local", _0x18f751.parentPath, _0x18f751.next.toLowerCase()].join("::");
        if (_0x5eecc7 && _0x5944d5[_0x4b7523] && _0x5944d5[_0x4b7523] !== _0x18f751.fileKey) {
          _0x18f751.status = "conflict";
          _0x18f751.reason = "同目录展示名重复";
          _0xe974be.conflict++;
          return;
        }
        _0x5944d5[_0x4b7523] = _0x18f751.fileKey;
        if (_0x18f751.alias === _0x18f751.next && !_0x4276ed && !_0x18f751.episodeExplicit) {
          _0x18f751.status = "current";
          _0x18f751.reason = _0x5eecc7 ? "当前身份和别名未变化" : "当前搜索别名已符合规则";
          _0xe974be.current++;
        } else {
          _0x18f751.status = "ready";
          _0x18f751.reason = _0x5eecc7 ? "等待确认 TMDB 身份" : _0x12b436.lockedByUser ? "等待更新别名；人工确认身份保持不变" : "等待清洗别名并重新匹配";
          _0xe974be.ready++;
        }
      });
    });
    _0xe974be.actionable = _0xe974be.ready + _0xe974be.identityOnly;
    _0xe974be.blocking = _0xe974be.blocked + _0xe974be.conflict;
    _0x271b18.stats = _0xe974be;
    return _0x271b18;
  }
  function _0x4a9ef3(_0x668acc) {
    var _0x3ef834 = {
      invalid_typed_identity: "类型或 TMDB ID 无效",
      invalid_media_type: "请选择剧集或电影",
      search_template_contains_tmdb_token: "重匹配规则不能包含 TMDB ID 变量",
      missing_title: "标题不能为空",
      missing_title_token: "规则缺少标题变量",
      missing_tmdb_token: "规则缺少 TMDB ID 变量",
      missing_episode_token: "剧集规则缺少季集变量",
      multi_episode_template_requires_episode_code: "多集文件的自定义规则必须包含 {episodeCode}",
      empty_template: "自定义规则为空",
      episode_mapping_unresolved: "季集映射待确认",
      tmdb_details_unavailable: "TMDB 详情服务未就绪",
      tmdb_identity_not_found: "所选类型下找不到该 TMDB ID",
      duplicate_file_in_batch: "同一文件被重复分配",
      file_outside_media_gate: "文件未通过媒体筛选门",
      file_is_excluded: "文件位于排除目录",
      invalid_episode_spec: "季集结构无效",
      missing_alias_identity: "别名来源身份缺失",
      immutable_real_name_violation: "真实文件名保护校验失败",
      atomic_batch_unavailable: "原子事务服务未就绪",
      stale_media_identity: "媒体记录已变化，请关闭后重新打开编辑器",
      batch_missing_commit_guards: "该批次缺少安全撤销信息，已拒绝覆盖当前数据"
    };
    var _0x548700 = _0x4ef852(_0x668acc || "unknown");
    if (_0x3ef834[_0x548700]) {
      return _0x3ef834[_0x548700];
    }
    if (_0x548700.indexOf("unknown_token:") === 0) {
      return "未知规则变量：" + _0x548700.slice(14);
    }
    if (_0x548700.indexOf("mutation_guard_failed:") === 0) {
      return "数据已被扫描或其他编辑更新，请重新打开后再操作";
    }
    return _0x548700 || "未知错误";
  }
  function _0x527bcd(_0x10d371) {
    var _0x1f7b25 = _0x10d371 && _0x10d371.poster_path;
    if (!_0x1f7b25) {
      return "";
    }
    return (_0x1f2307.PW_IMG || "https://img.myvideoplayer.icu/image/t/p") + "/w300" + _0x1f7b25;
  }
  function _0x4f4604(_0x28209f) {
    var _0x41f63d = _0x28209f && _0x28209f.backdrop_path;
    if (!_0x41f63d) {
      return "";
    }
    return (_0x1f2307.PW_IMG || "https://img.myvideoplayer.icu/image/t/p") + "/w780" + _0x41f63d;
  }
  function _0x229266(_0x270cbc) {
    return _0x4ef852(_0x270cbc && (_0x270cbc.title || _0x270cbc.name)).trim();
  }
  function _0x35cbf8(_0x1688a) {
    return _0x4ef852(_0x1688a && (_0x1688a.release_date || _0x1688a.first_air_date)).slice(0, 4);
  }
  var _0x58afc8 = "polaris_batch_rule_v1";
  var _0x388b5a = ["polaris", "plex", "jellyfin", "emby", "custom"];
  var _0x149133 = Object.freeze({
    preset: "polaris",
    customMovie: "{title}{yearPart}{partPart}",
    customTv: "{title}{yearPart} - {episodeCode}{partPart}"
  });
  function _0x2a2e00(_0x44f3a8) {
    if (_0x44f3a8 === "custom") {
      return "自定义规则";
    }
    var _0x2666ff = _0x589468();
    var _0x47d02a = _0x2666ff && _0x2666ff.PRESETS && _0x2666ff.PRESETS[_0x44f3a8];
    return _0x4ef852(_0x47d02a && _0x47d02a.label) || _0x44f3a8;
  }
  function _0x38c436(_0x446d32) {
    return _0x388b5a.indexOf(_0x4ef852(_0x446d32)) >= 0;
  }
  function _0x5e182c() {
    var _0xb3204b = null;
    try {
      _0xb3204b = JSON.parse(_0x1f2307.localStorage.getItem(_0x58afc8) || "null");
    } catch (_0x5e0b2f) {
      _0xb3204b = null;
    }
    if (!_0xb3204b || typeof _0xb3204b !== "object") {
      return Object.assign({}, _0x149133);
    }
    return {
      preset: _0x38c436(_0xb3204b.preset) ? _0x4ef852(_0xb3204b.preset) : _0x149133.preset,
      customMovie: _0x4ef852(_0xb3204b.customMovie).trim() ? _0x4ef852(_0xb3204b.customMovie) : _0x149133.customMovie,
      customTv: _0x4ef852(_0xb3204b.customTv).trim() ? _0x4ef852(_0xb3204b.customTv) : _0x149133.customTv
    };
  }
  function _0x17beb0(_0x36d5c0) {
    try {
      _0x1f2307.localStorage.setItem(_0x58afc8, JSON.stringify({
        preset: _0x4ef852(_0x36d5c0.preset),
        customMovie: _0x4ef852(_0x36d5c0.customMovie),
        customTv: _0x4ef852(_0x36d5c0.customTv)
      }));
      return true;
    } catch (_0x14b0cd) {
      return false;
    }
  }
  function _0x6004a5(_0x34c6c4) {
    return {
      preset: _0x4ef852(_0x34c6c4.defaultPreset),
      customMovie: _0x4ef852(_0x34c6c4.customMovie),
      customTv: _0x4ef852(_0x34c6c4.customTv)
    };
  }
  function _0x40e2b3(_0x420e46, _0x448adf) {
    return _0x420e46.preset === _0x448adf.preset && _0x420e46.customMovie === _0x448adf.customMovie && _0x420e46.customTv === _0x448adf.customTv;
  }
  function _0x10439f(_0x574c47) {
    return !_0x40e2b3(_0x6004a5(_0x574c47), _0x574c47.savedRule || _0x5e182c());
  }
  function _0x98cfa4(_0x436aa1, _0x49c17a) {
    if (_0x49c17a && _0x10439f(_0x436aa1)) {
      return "保存命名规则";
    }
    var _0x2cd3ca = Number(_0x436aa1.stats && _0x436aa1.stats.actionable) || 0;
    if (_0x2cd3ca) {
      return "应用 " + _0x2cd3ca + " 处修改";
    } else {
      return "应用修改";
    }
  }
  function _0x4ea040(_0x2016e2, _0x1d2657, _0x3db50f) {
    var _0x591742 = _0x589468();
    if (!_0x591742 || typeof _0x591742.composeAlias !== "function") {
      return null;
    }
    return _0x591742.composeAlias(_0x1d2657 === "tv" ? {
      type: "tv",
      tmdbId: "1396",
      draft: {
        title: "示例剧集",
        year: "2008"
      },
      row: {
        episodeSpec: _0x5005c1({
          orderMode: "aired",
          season: 1,
          episodes: [1],
          entries: [{
            season: 1,
            episode: 1
          }],
          confidence: 1,
          evidence: [{
            source: "preview",
            rule: "rule_card_sample"
          }]
        })
      },
      preset: _0x2016e2,
      template: _0x3db50f,
      requireTypedId: false
    } : {
      type: "movie",
      tmdbId: "27205",
      draft: {
        title: "示例电影",
        year: "2010"
      },
      row: {},
      preset: _0x2016e2,
      template: _0x3db50f,
      requireTypedId: false
    });
  }
  function _0x17cde0(_0x2185f9) {
    var _0x37ad58 = _0x1e1a57("select", "lcw-br-select lcw-br-rule-select");
    _0x388b5a.forEach(function (_0xd12103) {
      _0x37ad58.appendChild(_0x283ae2(_0xd12103, _0x2a2e00(_0xd12103)));
    });
    _0x37ad58.value = _0x2185f9 || _0x149133.preset;
    return _0x37ad58;
  }
  function _0x42595f(_0x574f9f) {
    var _0x3725ec = _0x1e1a57("select", "lcw-br-select lcw-br-type-select");
    _0x3725ec.appendChild(_0x283ae2("", "选择类型"));
    _0x3725ec.appendChild(_0x283ae2("tv", "剧集"));
    _0x3725ec.appendChild(_0x283ae2("movie", "电影"));
    _0x3725ec.value = _0x574f9f === "tv" || _0x574f9f === "movie" ? _0x574f9f : "";
    return _0x3725ec;
  }
  var _0x4c6ea0 = Object.create(null);
  var _0x445105 = Object.create(null);
  function _0x76b7dc(_0x2bdc83) {
    return (_0x2bdc83 && Array.isArray(_0x2bdc83.seasons) ? _0x2bdc83.seasons : []).filter(function (_0x7b59ca) {
      return _0x7b59ca && Number(_0x7b59ca.season_number) > 0;
    });
  }
  function _0x132018(_0x1a3c49, _0x1dd3a6) {
    if (_0x1a3c49 && _0x1a3c49.poster_path) {
      return _0x527bcd({
        poster_path: _0x1a3c49.poster_path
      });
    } else {
      return _0x1dd3a6 || "";
    }
  }
  function _0x3699a8(_0x592049) {
    if (!_0x592049) {
      return "";
    }
    return (_0x1f2307.PW_IMG || "https://img.myvideoplayer.icu/image/t/p") + "/w300" + _0x592049;
  }
  async function _0x478766(_0x269725) {
    var _0x57df8b = _0x4ef852(_0x269725).replace(/\D/g, "");
    if (!_0x57df8b) {
      return null;
    }
    if (_0x4c6ea0[_0x57df8b]) {
      return _0x4c6ea0[_0x57df8b];
    }
    if (typeof _0x1f2307.pwGetDetails === "function") {
      try {
        var _0x32c06e = await _0x1f2307.pwGetDetails(_0x57df8b, "tv");
        if (_0x32c06e && _0x32c06e.id != null) {
          _0x4c6ea0[_0x57df8b] = _0x32c06e;
          return _0x32c06e;
        }
      } catch (_0x1b61c5) {}
    }
    var _0x1870a4 = _0x1f2307.PLAYER_CONFIG && _0x1f2307.PLAYER_CONFIG.tmdb_api_key || "";
    if (!_0x1870a4) {
      return null;
    }
    var _0xdc1687 = _0x1f2307.TMDB_CONFIG && _0x1f2307.TMDB_CONFIG.proxy && _0x1f2307.TMDB_CONFIG.proxy.api || "https://tmdb.myvideoplayer.icu/api/3";
    var _0x54bcd4 = _0x1f2307.tmdbSmartFetch || _0x1f2307.fetch;
    if (typeof _0x54bcd4 !== "function") {
      return null;
    }
    try {
      var _0x294903 = await _0x54bcd4(_0xdc1687 + "/tv/" + _0x57df8b + "?api_key=" + encodeURIComponent(_0x1870a4) + "&language=zh-CN");
      if (!_0x294903 || !_0x294903.ok) {
        return null;
      }
      var _0x503aab = await _0x294903.json();
      if (_0x503aab && _0x503aab.id != null) {
        _0x4c6ea0[_0x57df8b] = _0x503aab;
      }
      return _0x503aab || null;
    } catch (_0x38b890) {
      return null;
    }
  }
  async function _0x5b776b(_0x445faa, _0x128e60) {
    var _0x14d68b = _0x4ef852(_0x445faa).replace(/\D/g, "");
    var _0x3dd310 = Number(_0x128e60);
    if (!_0x14d68b || !Number.isFinite(_0x3dd310)) {
      return null;
    }
    var _0x540fbe = _0x14d68b + ":" + _0x3dd310;
    if (_0x445105[_0x540fbe]) {
      return _0x445105[_0x540fbe];
    }
    if (typeof _0x1f2307.cbEpFetchSeasonData === "function") {
      try {
        var _0x5c95a2 = await _0x1f2307.cbEpFetchSeasonData(_0x14d68b, _0x3dd310);
        if (_0x5c95a2 && !_0x5c95a2.__failed && Array.isArray(_0x5c95a2.episodes)) {
          _0x445105[_0x540fbe] = _0x5c95a2;
          return _0x5c95a2;
        }
      } catch (_0x3dd190) {}
    }
    var _0x2ca285 = _0x1f2307.PLAYER_CONFIG && _0x1f2307.PLAYER_CONFIG.tmdb_api_key || "";
    if (!_0x2ca285) {
      return null;
    }
    var _0x13fbfb = _0x1f2307.TMDB_CONFIG && _0x1f2307.TMDB_CONFIG.proxy && _0x1f2307.TMDB_CONFIG.proxy.api || "https://tmdb.myvideoplayer.icu/api/3";
    var _0x4b26e3 = _0x1f2307.tmdbSmartFetch || _0x1f2307.fetch;
    if (typeof _0x4b26e3 !== "function") {
      return null;
    }
    try {
      var _0x3025fa = await _0x4b26e3(_0x13fbfb + "/tv/" + _0x14d68b + "/season/" + _0x3dd310 + "?api_key=" + encodeURIComponent(_0x2ca285) + "&language=zh-CN");
      if (!_0x3025fa || !_0x3025fa.ok) {
        return null;
      }
      var _0x4a12f5 = await _0x3025fa.json();
      if (_0x4a12f5 && Array.isArray(_0x4a12f5.episodes)) {
        _0x445105[_0x540fbe] = _0x4a12f5;
      }
      return _0x4a12f5 || null;
    } catch (_0x333563) {
      return null;
    }
  }
  function _0x2d859e(_0x2c8075, _0x49a805) {
    if (!_0x2c8075 || !_0x49a805) {
      return;
    }
    _0x2c8075.episodeName = _0x4ef852(_0x49a805.name);
    _0x2c8075.episodeOverview = _0x4ef852(_0x49a805.overview);
    _0x2c8075.episodeStill = _0x3699a8(_0x49a805.still_path);
    if (!_0x2c8075._dom) {
      return;
    }
    var _0x2a22c4 = _0x2c8075._dom.row.querySelector(".lcw-br-episode-meta");
    if (!_0x2a22c4) {
      return;
    }
    _0x2a22c4.textContent = "";
    if (_0x2c8075.episodeStill) {
      var _0x2eb99f = _0x1e1a57("img", "lcw-br-episode-still");
      _0x2eb99f.alt = "";
      _0x2eb99f.src = _0x2c8075.episodeStill;
      _0x2a22c4.appendChild(_0x2eb99f);
    }
    var _0x458c90 = _0x1e1a57("div", "lcw-br-episode-copy");
    _0x458c90.appendChild(_0x1e1a57("div", "lcw-br-episode-name", _0x2c8075.episodeName || _0x2608b9(_0x2c8075.episodeMappingStatus)));
    if (_0x2c8075.episodeOverview) {
      _0x458c90.appendChild(_0x1e1a57("div", "lcw-br-episode-overview", _0x2c8075.episodeOverview));
    }
    _0x2a22c4.appendChild(_0x458c90);
    _0x2a22c4.hidden = !_0x2c8075.episodeStill && !_0x2c8075.episodeName && !_0x2c8075.episodeOverview;
  }
  function _0xe92818(_0x2f826c) {
    var _0x3058c7 = _0x1e1a57("div", "lcw-br-date");
    var _0x4e1c04 = _0x1e1a57("input", "lcw-br-edit-input lcw-br-date-field");
    _0x4e1c04.type = "text";
    _0x4e1c04.readOnly = true;
    _0x4e1c04.placeholder = "选择日期";
    _0x4e1c04.setAttribute("inputmode", "none");
    var _0x2b6e03 = _0x1e1a57("div", "lcw-br-cal");
    var _0x6d95f9 = {
      year: 0,
      month: 0
    };
    var _0x46600d = _0x4ef852(_0x2f826c);
    function _0x3542b9(_0x47ea27) {
      var _0x30e181 = /^(\d{4})-(\d{2})-(\d{2})$/.exec(_0x4ef852(_0x47ea27).trim());
      if (!_0x30e181) {
        return null;
      }
      var _0x349a7d = Number(_0x30e181[1]);
      var _0x59147f = Number(_0x30e181[2]);
      var _0x314a0f = Number(_0x30e181[3]);
      var _0x549cdf = new Date(_0x349a7d, _0x59147f - 1, _0x314a0f);
      if (_0x549cdf.getFullYear() !== _0x349a7d || _0x549cdf.getMonth() !== _0x59147f - 1 || _0x549cdf.getDate() !== _0x314a0f) {
        return null;
      }
      return _0x549cdf;
    }
    function _0x892d6c(_0x4ca5c8) {
      return _0x4ca5c8.getFullYear() + "-" + String(_0x4ca5c8.getMonth() + 1).padStart(2, "0") + "-" + String(_0x4ca5c8.getDate()).padStart(2, "0");
    }
    function _0x897bbd(_0x30614f) {
      var _0x3b2c2b = _0x3542b9(_0x30614f);
      if (_0x3b2c2b) {
        return _0x3b2c2b.getFullYear() + "/" + String(_0x3b2c2b.getMonth() + 1).padStart(2, "0") + "/" + String(_0x3b2c2b.getDate()).padStart(2, "0");
      } else {
        return "";
      }
    }
    function _0x5202b3(_0x9926c6, _0xf8bfa7) {
      _0x46600d = _0x3542b9(_0x9926c6) ? _0x4ef852(_0x9926c6) : "";
      _0x4e1c04.value = _0x897bbd(_0x46600d);
      if (!_0xf8bfa7 && typeof _0x3058c7.onDateChange === "function") {
        _0x3058c7.onDateChange(_0x46600d);
      }
    }
    function _0x169792() {
      _0x2b6e03.textContent = "";
      var _0x149dfb = _0x1e1a57("div", "lcw-br-cal-head");
      var _0x3c9843 = _0x2e02c8("‹", "lcw-br-cal-nav");
      var _0x45098a = _0x2e02c8("›", "lcw-br-cal-nav");
      var _0x2421a9 = _0x1e1a57("div", "lcw-br-cal-title", _0x6d95f9.year + "年" + String(_0x6d95f9.month + 1).padStart(2, "0") + "月");
      _0x149dfb.appendChild(_0x3c9843);
      _0x149dfb.appendChild(_0x2421a9);
      _0x149dfb.appendChild(_0x45098a);
      var _0x306687 = _0x1e1a57("div", "lcw-br-cal-week");
      ["日", "一", "二", "三", "四", "五", "六"].forEach(function (_0x14a425) {
        _0x306687.appendChild(_0x1e1a57("span", "", _0x14a425));
      });
      var _0x199c27 = _0x1e1a57("div", "lcw-br-cal-grid");
      var _0x3245ba = new Date(_0x6d95f9.year, _0x6d95f9.month, 1);
      var _0xff8cf7 = _0x3245ba.getDay();
      var _0x44d903 = new Date(_0x6d95f9.year, _0x6d95f9.month + 1, 0).getDate();
      var _0x8d6b9 = _0x892d6c(new Date());
      var _0x5c473f;
      for (_0x5c473f = 0; _0x5c473f < _0xff8cf7; _0x5c473f++) {
        _0x199c27.appendChild(_0x1e1a57("span", "lcw-br-cal-day is-pad", ""));
      }
      for (_0x5c473f = 1; _0x5c473f <= _0x44d903; _0x5c473f++) {
        var _0x1fa6fd = _0x6d95f9.year + "-" + String(_0x6d95f9.month + 1).padStart(2, "0") + "-" + String(_0x5c473f).padStart(2, "0");
        var _0x2e4bc7 = _0x2e02c8(String(_0x5c473f), "lcw-br-cal-day");
        if (_0x1fa6fd === _0x46600d) {
          _0x2e4bc7.classList.add("is-selected");
        }
        if (_0x1fa6fd === _0x8d6b9) {
          _0x2e4bc7.classList.add("is-today");
        }
        _0x2e4bc7.addEventListener("click", function (_0x467969) {
          return function (_0x201be4) {
            _0x201be4.preventDefault();
            _0x201be4.stopPropagation();
            _0x5202b3(_0x467969);
            _0x2b6e03.classList.remove("is-open");
          };
        }(_0x1fa6fd));
        _0x199c27.appendChild(_0x2e4bc7);
      }
      var _0x3f778f = _0x1e1a57("div", "lcw-br-cal-foot");
      var _0x45199c = _0x2e02c8("清除", "lcw-br-cal-link");
      var _0x5e84b9 = _0x2e02c8("今天", "lcw-br-cal-link");
      _0x45199c.addEventListener("click", function (_0x2de612) {
        _0x2de612.preventDefault();
        _0x2de612.stopPropagation();
        _0x5202b3("");
        _0x2b6e03.classList.remove("is-open");
      });
      _0x5e84b9.addEventListener("click", function (_0x24585f) {
        _0x24585f.preventDefault();
        _0x24585f.stopPropagation();
        var _0x12d16c = new Date();
        _0x6d95f9.year = _0x12d16c.getFullYear();
        _0x6d95f9.month = _0x12d16c.getMonth();
        _0x5202b3(_0x892d6c(_0x12d16c));
        _0x2b6e03.classList.remove("is-open");
      });
      _0x3f778f.appendChild(_0x45199c);
      _0x3f778f.appendChild(_0x5e84b9);
      _0x2b6e03.appendChild(_0x149dfb);
      _0x2b6e03.appendChild(_0x306687);
      _0x2b6e03.appendChild(_0x199c27);
      _0x2b6e03.appendChild(_0x3f778f);
      _0x3c9843.addEventListener("click", function (_0x30a9bf) {
        _0x30a9bf.preventDefault();
        _0x30a9bf.stopPropagation();
        _0x6d95f9.month -= 1;
        if (_0x6d95f9.month < 0) {
          _0x6d95f9.month = 11;
          _0x6d95f9.year -= 1;
        }
        _0x169792();
      });
      _0x45098a.addEventListener("click", function (_0xab974c) {
        _0xab974c.preventDefault();
        _0xab974c.stopPropagation();
        _0x6d95f9.month += 1;
        if (_0x6d95f9.month > 11) {
          _0x6d95f9.month = 0;
          _0x6d95f9.year += 1;
        }
        _0x169792();
      });
    }
    _0x4e1c04.addEventListener("click", function (_0x104d1a) {
      _0x104d1a.preventDefault();
      _0x104d1a.stopPropagation();
      var _0x4c5949 = !_0x2b6e03.classList.contains("is-open");
      document.querySelectorAll(".lcw-br-cal.is-open").forEach(function (_0x5a1135) {
        if (_0x5a1135 !== _0x2b6e03) {
          _0x5a1135.classList.remove("is-open");
        }
      });
      if (_0x4c5949) {
        var _0x24e86d = _0x3542b9(_0x46600d) || new Date();
        _0x6d95f9.year = _0x24e86d.getFullYear();
        _0x6d95f9.month = _0x24e86d.getMonth();
        _0x169792();
      }
      _0x2b6e03.classList.toggle("is-open", _0x4c5949);
    });
    _0x3058c7.appendChild(_0x4e1c04);
    _0x3058c7.appendChild(_0x2b6e03);
    _0x3058c7.getValue = function () {
      return _0x46600d;
    };
    _0x3058c7.setValue = function (_0x4cb856) {
      _0x5202b3(_0x4cb856, true);
    };
    _0x3058c7.field = _0x4e1c04;
    _0x3058c7.calendar = _0x2b6e03;
    _0x5202b3(_0x2f826c, true);
    var _0x475016 = _0x3542b9(_0x46600d) || new Date();
    _0x6d95f9.year = _0x475016.getFullYear();
    _0x6d95f9.month = _0x475016.getMonth();
    return _0x3058c7;
  }
  function _0x4e99cd() {
    var _0x62c66 = _0x1e1a57("div");
    _0x62c66.id = _0x365dbe;
    _0x62c66.innerHTML = "<div class=\"lcw-br-card lcw-br-card-v2\"><div class=\"lcw-br-header\"><span class=\"lcw-br-heading\">批量修改刮削信息 <span id=\"lcwBrCount\"></span></span><div class=\"lcw-br-header-actions\"><button type=\"button\" id=\"lcwBrRestore\" class=\"lcw-br-pill\" hidden>撤销上批修改</button><button type=\"button\" id=\"lcwBrClose\" class=\"lcw-br-close\" aria-label=\"关闭\">✕</button></div></div><div class=\"lcw-br-flow\"><span>① 目录与真实文件</span><b>›</b><span>② 选择操作与规则</span><b>›</b><span>③ 预览别名或 TMDB 身份</span><b>›</b><span>④ 原子写入元数据</span></div><div class=\"lcw-br-toolbar lcw-br-toolbar-v2\"><span class=\"lcw-br-hint\">真实文件名和路径只读；这里只修改播放器元数据与显示别名。关闭窗口会丢弃未应用的预览。</span><label class=\"lcw-br-toolbar-field\"><span>操作</span><select id=\"lcwBrMode\" class=\"lcw-br-select\"><option value=\"rematch\">清洗别名并重新匹配</option><option value=\"confirm\">确认 TMDB 身份</option></select></label><label class=\"lcw-br-toolbar-field\"><span>筛选</span><select id=\"lcwBrStatusFilter\" class=\"lcw-br-select\"><option value=\"all\">全部</option><option value=\"scraped\">已刮削</option><option value=\"unidentified\">未识别</option><option value=\"needs_review\">需要确认</option></select></label><button type=\"button\" id=\"lcwBrRulesToggle\" class=\"lcw-br-pill\">命名规则</button><button type=\"button\" id=\"lcwBrSelectAll\" class=\"lcw-br-pill\">取消全选</button><div class=\"lib-cloud-header-search lcw-br-search\"><svg class=\"lib-cloud-header-search-icon\" viewBox=\"0 0 16 16\" fill=\"none\" aria-hidden=\"true\"><circle cx=\"7\" cy=\"7\" r=\"5\" stroke=\"currentColor\" stroke-width=\"1.6\"></circle><path d=\"M11 11l3.5 3.5\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"></path></svg><input type=\"text\" class=\"lib-cloud-header-search-input\" id=\"lcwBrSearch\" placeholder=\"搜索目录、文件或影视…\" spellcheck=\"false\" autocomplete=\"off\"></div></div><div id=\"lcwBrRules\" class=\"lcw-br-rules\" hidden></div><div id=\"lcwBrBody\"><div class=\"lcw-br-empty\">正在读取筛选范围内的全部视频目录…</div></div><div class=\"lcw-br-footer lcw-br-footer-v2\"><div><span id=\"lcwBrStats\">正在加载</span><span id=\"lcwBrVisible\"></span></div><div class=\"lcw-br-footer-actions\"><button type=\"button\" id=\"lcwBrCancel\" class=\"lcw-br-pill\">取消</button><button type=\"button\" id=\"lcwBrApply\" class=\"lcw-br-pill lcw-br-apply\" disabled>应用批量修改</button></div></div></div>";
    return _0x62c66;
  }
  function _0x121091(_0x42c102) {
    try {
      var _0x448669 = _0x1f2307.PolarisLibrary;
      if (_0x448669 && _0x448669.roots && typeof _0x448669.roots.scope === "function") {
        return _0x448669.roots.scope(_0x42c102 || {});
      }
    } catch (_0x3ee10e) {}
    var _0x3d5201 = _0x42c102 && _0x42c102.selectedFolderPaths;
    if (_0x3d5201 && typeof _0x3d5201.values === "function" && !Array.isArray(_0x3d5201)) {
      try {
        _0x3d5201 = Array.from(_0x3d5201.values());
      } catch (_0x5ed65a) {
        _0x3d5201 = [];
      }
    }
    var _0x32cdda = _0x42c102 && Array.isArray(_0x42c102.selectedRoots) ? _0x42c102.selectedRoots.map(function (_0x2aebc1) {
      return Object.assign({}, _0x2aebc1, {
        stack: Array.isArray(_0x2aebc1 && _0x2aebc1.stack) ? _0x2aebc1.stack.slice() : undefined
      });
    }) : [];
    return {
      filter: _0x42c102 && _0x42c102.filter || "",
      activeDisk: _0x42c102 && _0x42c102.activeDisk || "",
      cloudDrives: _0x42c102 && Array.isArray(_0x42c102.cloudDrives) ? _0x42c102.cloudDrives.map(function (_0x3beceb) {
        return Object.assign({}, _0x3beceb);
      }) : [],
      selectedFolderPaths: Array.isArray(_0x3d5201) ? _0x3d5201.slice() : [],
      selectedRoots: _0x32cdda
    };
  }
  async function _0x23a711(_0x2bc2d1) {
    var _0x286a7d = document.getElementById(_0x365dbe);
    if (_0x286a7d) {
      if (typeof _0x286a7d._polarisDispose === "function") {
        _0x286a7d._polarisDispose();
      } else {
        _0x286a7d.remove();
      }
      return;
    }
    var _0x24c2cf = _0x258dad();
    if (!_0x24c2cf || typeof _0x24c2cf.queryDirectories !== "function" || typeof _0x24c2cf.applyBatch !== "function" || typeof _0x24c2cf.applyAliasChanges !== "function") {
      if (typeof _0x1f2307._showToast === "function") {
        _0x1f2307._showToast("目录编辑服务尚未就绪", "⚠️");
      }
      return;
    }
    var _0x86e1a5 = _0x4e99cd();
    document.body.appendChild(_0x86e1a5);
    var _0x41bff4 = {
      body: _0x86e1a5.querySelector("#lcwBrBody"),
      count: _0x86e1a5.querySelector("#lcwBrCount"),
      stats: _0x86e1a5.querySelector("#lcwBrStats"),
      visible: _0x86e1a5.querySelector("#lcwBrVisible"),
      search: _0x86e1a5.querySelector("#lcwBrSearch"),
      mode: _0x86e1a5.querySelector("#lcwBrMode"),
      statusFilter: _0x86e1a5.querySelector("#lcwBrStatusFilter"),
      rules: _0x86e1a5.querySelector("#lcwBrRules"),
      rulesToggle: _0x86e1a5.querySelector("#lcwBrRulesToggle"),
      selectAll: _0x86e1a5.querySelector("#lcwBrSelectAll"),
      restore: _0x86e1a5.querySelector("#lcwBrRestore"),
      apply: _0x86e1a5.querySelector("#lcwBrApply"),
      cancel: _0x86e1a5.querySelector("#lcwBrCancel"),
      close: _0x86e1a5.querySelector("#lcwBrClose")
    };
    var _0x3326d4 = _0x121091(_0x2bc2d1 || {});
    var _0x547ebc = _0x822e7e({
      directories: []
    });
    var _0x556ea5 = false;
    var _0x99a0ec = false;
    var _0x4182f4 = null;
    function _0x2cc90f(_0x277191, _0x444940) {
      try {
        if (typeof _0x1f2307._showToast === "function") {
          _0x1f2307._showToast(_0x277191, _0x444940 || "✅");
        } else {
          console.log("[PolarisLibraryEditorUI]", _0x277191);
        }
      } catch (_0x4b162b) {}
    }
    function _0x3a5c8f() {
      if (_0x556ea5 || _0x99a0ec) {
        return;
      }
      _0x556ea5 = true;
      _0x547ebc.groups.forEach(function (_0x5e1011) {
        _0x5e1011.lookupSequence++;
        if (_0x5e1011.lookupController) {
          try {
            _0x5e1011.lookupController.abort();
          } catch (_0x4863b3) {}
        }
      });
      if (_0x86e1a5.parentNode) {
        _0x86e1a5.remove();
      }
    }
    _0x86e1a5._polarisDispose = _0x3a5c8f;
    function _0x135f8e(_0x2095f1, _0x35bde1) {
      _0x99a0ec = !!_0x2095f1;
      _0x86e1a5.classList.toggle("is-busy", _0x99a0ec);
      _0x41bff4.apply.disabled = _0x99a0ec || _0x41bff4.apply.dataset.invalid === "1";
      _0x41bff4.cancel.disabled = _0x99a0ec;
      _0x41bff4.close.disabled = _0x99a0ec;
      _0x41bff4.restore.disabled = _0x99a0ec;
      _0x41bff4.apply.textContent = _0x99a0ec ? _0x35bde1 || "处理中…" : _0x98cfa4(_0x547ebc, _0x41bff4.rules && !_0x41bff4.rules.hidden);
      _0x86e1a5.querySelectorAll("input,select,button").forEach(function (_0x147fcb) {
        if (_0x147fcb === _0x41bff4.close || _0x147fcb === _0x41bff4.cancel || _0x147fcb === _0x41bff4.apply || _0x147fcb === _0x41bff4.restore) {
          return;
        }
        _0x147fcb.disabled = _0x99a0ec;
      });
    }
    function _0x296fd8() {
      _0x41bff4.rules.textContent = "";
      var _0x18f385 = _0x1e1a57("div", "lcw-br-rule-top");
      var _0x5e6078 = _0x1e1a57("label", "lcw-br-field-label", "全部作品默认方案");
      var _0x262923 = _0x17cde0(_0x547ebc.defaultPreset);
      _0x5e6078.appendChild(_0x262923);
      _0x18f385.appendChild(_0x5e6078);
      _0x18f385.appendChild(_0x1e1a57("div", "lcw-br-rule-note", _0x547ebc.operationMode === "rematch" ? "重匹配阶段只使用标题、年份、类型和真实季集证据，不写入也不伪造 TMDB ID。" : "确认阶段会验证并保存 类型 + TMDB ID；以后直接按 ID 读取海报和详情。"));
      _0x41bff4.rules.appendChild(_0x18f385);
      var _0x1e21c1 = _0x1e1a57("div", "lcw-br-rule-cards");
      var _0x1813c4 = Object.create(null);
      _0x388b5a.forEach(function (_0xea946e) {
        var _0x33d75d = _0x2e02c8("", "lcw-br-rule-card");
        _0x33d75d.appendChild(_0x1e1a57("strong", "", _0x2a2e00(_0xea946e)));
        var _0x38cc51 = _0x1e1a57("span", "lcw-br-rule-sample");
        var _0x37e230 = _0x1e1a57("span", "lcw-br-rule-sample");
        _0x33d75d.appendChild(_0x38cc51);
        _0x33d75d.appendChild(_0x37e230);
        _0x33d75d.addEventListener("click", function () {
          _0x5a2b2f(_0xea946e);
        });
        _0x1e21c1.appendChild(_0x33d75d);
        _0x1813c4[_0xea946e] = {
          card: _0x33d75d,
          movie: _0x38cc51,
          tv: _0x37e230
        };
      });
      _0x41bff4.rules.appendChild(_0x1e21c1);
      var _0x2abbed = _0x1e1a57("div", "lcw-br-custom-rules");
      var _0xa4e64d = _0x1e1a57("label", "lcw-br-field-label", "自定义电影规则");
      var _0x405104 = _0x1e1a57("input", "lcw-br-edit-input");
      _0x405104.type = "text";
      _0x405104.value = _0x547ebc.customMovie;
      _0xa4e64d.appendChild(_0x405104);
      var _0x23d17e = _0x1e1a57("label", "lcw-br-field-label", "自定义剧集规则");
      var _0x5575e9 = _0x1e1a57("input", "lcw-br-edit-input");
      _0x5575e9.type = "text";
      _0x5575e9.value = _0x547ebc.customTv;
      _0x23d17e.appendChild(_0x5575e9);
      _0x2abbed.appendChild(_0xa4e64d);
      _0x2abbed.appendChild(_0x23d17e);
      _0x2abbed.appendChild(_0x1e1a57("div", "lcw-br-rule-tokens", _0x547ebc.operationMode === "rematch" ? "重匹配可用：{title} {yearPart} {episodeCode} {partPart} {part}；此阶段禁止 {tmdbTag}/{tmdbId}。" : "确认可用：{title} {yearPart} {tmdbTag} {tmdbId} {episodeCode} {partPart} {part} {qualityPart} {resolution} {source} {videoCodec} {audioCodec} {releaseGroup}"));
      _0x41bff4.rules.appendChild(_0x2abbed);
      function _0x44b530(_0xb3827b, _0x333d18, _0x5e29f5, _0x2aab26) {
        var _0x92758b = _0x4ea040(_0x333d18, _0x5e29f5, _0x2aab26);
        if (!_0x92758b) {
          return _0xb3827b + "规则引擎未就绪";
        }
        return _0xb3827b + (_0x92758b.ok ? _0x92758b.alias : _0x4a9ef3(_0x92758b.reason));
      }
      function _0x186eef() {
        _0x388b5a.forEach(function (_0x246275) {
          var _0x44ff96 = _0x1813c4[_0x246275];
          if (!_0x44ff96) {
            return;
          }
          _0x44ff96.card.classList.toggle("is-active", _0x246275 === _0x547ebc.defaultPreset);
          _0x44ff96.movie.textContent = _0x44b530("电影 · ", _0x246275, "movie", _0x547ebc.customMovie);
          _0x44ff96.tv.textContent = _0x44b530("剧集 · ", _0x246275, "tv", _0x547ebc.customTv);
        });
        _0x2abbed.hidden = _0x547ebc.defaultPreset !== "custom";
      }
      function _0x5a2b2f(_0x3d5424) {
        if (!_0x38c436(_0x3d5424) || _0x547ebc.defaultPreset === _0x3d5424) {
          return;
        }
        _0x547ebc.defaultPreset = _0x3d5424;
        _0x262923.value = _0x3d5424;
        _0x547ebc.groups.forEach(function (_0x1786cd) {
          _0x1786cd.rulePreset = _0x3d5424;
        });
        _0x186eef();
        _0x2e83ca();
      }
      _0x262923.addEventListener("change", function () {
        _0x5a2b2f(this.value);
      });
      _0x405104.addEventListener("input", function () {
        _0x547ebc.customMovie = this.value;
        _0x186eef();
        _0x2e83ca();
      });
      _0x5575e9.addEventListener("input", function () {
        _0x547ebc.customTv = this.value;
        _0x186eef();
        _0x2e83ca();
      });
      _0x186eef();
    }
    function _0x3dfbab(_0x5b12e1, _0x865758, _0x11b2de) {
      var _0x35bfb5 = _0x5b12e1._dom && _0x5b12e1._dom.dropdown;
      if (!_0x35bfb5) {
        return;
      }
      _0x35bfb5.textContent = "";
      if (!_0x865758.length) {
        _0x35bfb5.appendChild(_0x1e1a57("div", "lcw-br-match-empty", _0x11b2de || "未找到候选"));
        _0x35bfb5.classList.add("is-open");
        return;
      }
      _0x865758.slice(0, 12).forEach(function (_0x42bd51) {
        var _0x497694 = _0x1e1a57("div", "lcw-br-match-block");
        var _0x223da2 = _0x1e1a57("div", "lcw-br-match-row");
        var _0x2d452d = _0x2e02c8("", "lcw-br-match-option");
        var _0x1df7dd = _0x1e1a57("img", "lcw-br-match-poster");
        _0x1df7dd.alt = "";
        var _0x47244d = _0x527bcd(_0x42bd51);
        if (_0x47244d) {
          _0x1df7dd.src = _0x47244d;
        }
        var _0x3b0a94 = _0x1e1a57("span", "lcw-br-match-copy");
        _0x3b0a94.appendChild(_0x1e1a57("span", "lcw-br-match-title", _0x229266(_0x42bd51) || "未命名"));
        _0x3b0a94.appendChild(_0x1e1a57("span", "lcw-br-match-meta", (_0x42bd51.media_type === "tv" ? "剧集" : "电影") + " · " + (_0x35cbf8(_0x42bd51) || "年份未知") + " · TMDB " + _0x42bd51.id));
        _0x2d452d.appendChild(_0x1df7dd);
        _0x2d452d.appendChild(_0x3b0a94);
        _0x2d452d.addEventListener("click", function () {
          _0x358e07(_0x5b12e1, _0x42bd51, null);
        });
        _0x223da2.appendChild(_0x2d452d);
        var _0x2c8611 = _0x42bd51.media_type === "tv" ? _0x76b7dc(_0x42bd51) : [];
        if (_0x2c8611.length > 1) {
          var _0x5c8d21 = _0x2e02c8("", "lcw-br-match-chevron");
          _0x5c8d21.setAttribute("aria-label", "展开季列表");
          _0x5c8d21.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"9 6 15 12 9 18\"></polyline></svg>";
          var _0x786535 = _0x1e1a57("div", "lcw-br-match-seasons");
          _0x786535.hidden = true;
          _0x2c8611.forEach(function (_0x7f217d) {
            var _0x556c08 = _0x2e02c8("", "lcw-br-match-season");
            var _0xf8e27e = _0x1e1a57("img", "lcw-br-match-season-poster");
            _0xf8e27e.alt = "";
            var _0x4db629 = _0x132018(_0x7f217d, "");
            if (_0x4db629) {
              _0xf8e27e.src = _0x4db629;
            }
            var _0x57abb8 = _0x1e1a57("span", "lcw-br-match-copy");
            _0x57abb8.appendChild(_0x1e1a57("span", "lcw-br-match-title", _0x4ef852(_0x7f217d.name) || "第" + _0x7f217d.season_number + "季"));
            _0x57abb8.appendChild(_0x1e1a57("span", "lcw-br-match-meta", "第" + _0x7f217d.season_number + "季" + (_0x7f217d.episode_count ? " · " + _0x7f217d.episode_count + "集" : "")));
            _0x556c08.appendChild(_0xf8e27e);
            _0x556c08.appendChild(_0x57abb8);
            _0x556c08.addEventListener("click", function (_0x58c1e3) {
              _0x58c1e3.preventDefault();
              _0x58c1e3.stopPropagation();
              _0x358e07(_0x5b12e1, _0x42bd51, _0x7f217d);
            });
            _0x786535.appendChild(_0x556c08);
          });
          _0x5c8d21.addEventListener("click", function (_0x233105) {
            _0x233105.preventDefault();
            _0x233105.stopPropagation();
            var _0x5598a0 = _0x786535.hidden;
            _0x35bfb5.querySelectorAll(".lcw-br-match-seasons").forEach(function (_0x14ff43) {
              if (_0x14ff43 !== _0x786535) {
                _0x14ff43.hidden = true;
              }
            });
            _0x35bfb5.querySelectorAll(".lcw-br-match-chevron.is-open").forEach(function (_0x56326d) {
              if (_0x56326d !== _0x5c8d21) {
                _0x56326d.classList.remove("is-open");
              }
            });
            _0x786535.hidden = !_0x5598a0;
            _0x5c8d21.classList.toggle("is-open", _0x5598a0);
          });
          _0x223da2.appendChild(_0x5c8d21);
          _0x497694.appendChild(_0x223da2);
          _0x497694.appendChild(_0x786535);
        } else {
          _0x497694.appendChild(_0x223da2);
        }
        _0x35bfb5.appendChild(_0x497694);
      });
      _0x35bfb5.classList.add("is-open");
    }
    function _0x19dd01(_0x14779d, _0x12c56d) {
      var _0x23f5c0 = _0x229266(_0x12c56d);
      var _0x2763b0 = _0x35cbf8(_0x12c56d);
      _0x14779d.draft.tmdbId = _0x4ef852(_0x12c56d.id).replace(/\D/g, "");
      if (_0x23f5c0) {
        _0x14779d.draft.title = _0x23f5c0;
      }
      if (_0x2763b0) {
        _0x14779d.draft.year = _0x2763b0;
      }
      _0x14779d.draft.type = _0x12c56d.media_type === "tv" ? "tv" : "movie";
      _0x14779d.seriesPoster = _0x527bcd(_0x12c56d) || _0x14779d.seriesPoster || _0x14779d.poster;
      _0x14779d.poster = _0x14779d.seriesPoster || _0x14779d.poster;
      _0x14779d.backdrop = _0x4f4604(_0x12c56d);
      _0x14779d.overview = _0x4ef852(_0x12c56d.overview || _0x14779d.overview);
      _0x14779d.candidates = [_0x12c56d];
      _0x14779d.selectedSeason = null;
      _0x14779d.seasonPoster = "";
      if (_0x14779d._dom) {
        _0x14779d._dom.title.value = _0x14779d.draft.title;
        _0x14779d._dom.year.value = _0x14779d.draft.year;
        _0x14779d._dom.tmdbId.value = _0x14779d.draft.tmdbId;
        _0x14779d._dom.type.value = _0x14779d.draft.type;
        if (_0x14779d.poster) {
          _0x14779d._dom.poster.src = _0x14779d.poster;
          _0x14779d._dom.poster.hidden = false;
        }
        _0x14779d._dom.overview.textContent = _0x14779d.overview || "已验证候选，应用时会再次读取 TMDB 详情。";
        _0x14779d._dom.state.textContent = "已选择 TMDB " + _0x14779d.draft.tmdbId + "，等待应用";
        _0x14779d._dom.dropdown.classList.remove("is-open");
      }
      _0x14779d.matchHint = "已选择 TMDB " + _0x14779d.draft.tmdbId + "，等待应用";
      _0x9110a1(_0x14779d);
      _0x2e83ca();
    }
    async function _0x3d4d9f(_0x5ddc63) {
      _0x5ddc63.lookupSequence++;
      var _0x10b9ff = _0x5ddc63.lookupSequence;
      var _0x1d01ce = _0x44c633(_0x5ddc63.draft.type);
      var _0x52874c = _0x4ef852(_0x5ddc63.draft.tmdbId).replace(/\D/g, "");
      if (_0x1d01ce !== "tv" || !_0x52874c) {
        _0x5ddc63.rows.forEach(function (_0x3cc61e) {
          _0x2d859e(_0x3cc61e, {
            name: "",
            overview: "",
            still_path: ""
          });
        });
        _0x2e83ca();
        return;
      }
      var _0xccb409 = Object.create(null);
      _0x5ddc63.rows.forEach(function (_0x30c3fe) {
        var _0x48c8d6 = _0x30c3fe.episodeSpec;
        if (_0x48c8d6 && _0x48c8d6.orderMode === "aired" && _0x48c8d6.season != null) {
          _0xccb409[Number(_0x48c8d6.season)] = true;
        }
      });
      var _0x136d13 = Object.keys(_0xccb409).map(Number).filter(function (_0x2bdfae) {
        return Number.isFinite(_0x2bdfae) && _0x2bdfae >= 0;
      });
      if (!_0x136d13.length) {
        _0x5ddc63.rows.forEach(function (_0x5ac96d) {
          _0x2d859e(_0x5ac96d, {
            name: "",
            overview: "",
            still_path: ""
          });
        });
        _0x2e83ca();
        return;
      }
      var _0x4dc6f1 = await Promise.all(_0x136d13.map(function (_0x344fd3) {
        return _0x5b776b(_0x52874c, _0x344fd3).then(function (_0x106834) {
          return {
            season: _0x344fd3,
            data: _0x106834
          };
        });
      }));
      if (_0x556ea5 || _0x10b9ff !== _0x5ddc63.lookupSequence) {
        return;
      }
      var _0x17866a = Object.create(null);
      _0x4dc6f1.forEach(function (_0x38cde6) {
        (_0x38cde6.data && _0x38cde6.data.episodes || []).forEach(function (_0x21586e) {
          _0x17866a[_0x38cde6.season + ":" + Number(_0x21586e.episode_number)] = _0x21586e;
        });
      });
      _0x5ddc63.rows.forEach(function (_0x2fa880) {
        var _0x2788a5 = _0x2fa880.episodeSpec;
        if (!_0x2788a5 || _0x2788a5.orderMode !== "aired" || _0x2788a5.season == null) {
          return;
        }
        var _0x26ca85 = Array.isArray(_0x2788a5.episodes) && _0x2788a5.episodes.length ? Number(_0x2788a5.episodes[0]) : null;
        var _0x5571c0 = _0x26ca85 == null ? null : _0x17866a[Number(_0x2788a5.season) + ":" + _0x26ca85];
        _0x2d859e(_0x2fa880, _0x5571c0 || {
          name: "",
          overview: "",
          still_path: ""
        });
      });
      _0x2e83ca();
    }
    async function _0x358e07(_0xe07476, _0x2bfe20, _0x564e52) {
      _0x19dd01(_0xe07476, _0x2bfe20);
      if (!_0x564e52 || _0x2bfe20.media_type !== "tv") {
        await _0x3d4d9f(_0xe07476);
        return;
      }
      var _0x523b86 = Number(_0x564e52.season_number);
      if (!Number.isFinite(_0x523b86) || _0x523b86 <= 0) {
        return;
      }
      _0xe07476.lookupSequence++;
      var _0xe6d51 = _0xe07476.lookupSequence;
      _0xe07476.selectedSeason = _0x523b86;
      var _0x3678f2 = _0x132018(_0x564e52, _0xe07476.seriesPoster || _0xe07476.poster);
      if (_0x3678f2) {
        _0xe07476.poster = _0x3678f2;
        _0xe07476.seasonPoster = _0x3678f2;
        if (_0xe07476._dom && _0xe07476._dom.poster) {
          _0xe07476._dom.poster.src = _0x3678f2;
          _0xe07476._dom.poster.hidden = false;
        }
      }
      var _0x488af3 = _0x4ef852(_0x564e52.air_date).slice(0, 4);
      if (_0x488af3) {
        _0xe07476.draft.year = _0x488af3;
        if (_0xe07476._dom && _0xe07476._dom.year) {
          _0xe07476._dom.year.value = _0x488af3;
        }
      }
      _0xe07476.matchHint = "已选择第 " + _0x523b86 + " 季";
      if (_0xe07476._dom && _0xe07476._dom.state) {
        _0xe07476._dom.state.textContent = _0xe07476.matchHint;
      }
      var _0x3a5000 = await _0x5b776b(_0x2bfe20.id, _0x523b86);
      if (_0x556ea5 || _0xe6d51 !== _0xe07476.lookupSequence) {
        return;
      }
      var _0x4eb5bc = Object.create(null);
      (_0x3a5000 && _0x3a5000.episodes || []).forEach(function (_0x45ea43) {
        _0x4eb5bc[Number(_0x45ea43.episode_number)] = _0x45ea43;
      });
      _0xe07476.rows.forEach(function (_0x459bc1) {
        var _0x3b73ab = !_0x459bc1.episodeMappingLockedByUser ? _0x459bc1.episodeSpec : null;
        if (_0x3b73ab && _0x3b73ab.orderMode === "aired" && _0x3b73ab.season != null) {
          var _0x1bb26e = (_0x3b73ab.ranges || []).some(function (_0x1e0b3d) {
            return _0x1e0b3d.seasonStart !== _0x1e0b3d.seasonEnd;
          });
          if (!_0x1bb26e) {
            var _0xe8eef6 = {
              orderMode: "aired",
              season: _0x523b86,
              seasonEnd: _0x523b86,
              episodes: _0x3b73ab.episodes ? _0x3b73ab.episodes.slice() : [],
              entries: (_0x3b73ab.entries || []).map(function (_0x2347d0) {
                return {
                  season: _0x523b86,
                  episode: _0x2347d0.episode
                };
              }),
              ranges: (_0x3b73ab.ranges || []).map(function (_0x589e6c) {
                return {
                  seasonStart: _0x523b86,
                  episodeStart: _0x589e6c.episodeStart,
                  seasonEnd: _0x523b86,
                  episodeEnd: _0x589e6c.episodeEnd
                };
              }),
              confidence: _0x3b73ab.confidence,
              evidence: _0x3b73ab.evidence
            };
            var _0x413b8b = _0x5005c1(_0xe8eef6);
            if (_0x413b8b) {
              _0x459bc1.episodeSpec = _0x413b8b;
              _0x459bc1.episodeExplicit = true;
            }
          }
        }
        var _0x19d3f2 = _0x459bc1.episodeSpec;
        var _0x4bdbee = _0x19d3f2 && _0x19d3f2.orderMode === "aired" && _0x19d3f2.season != null ? Number(_0x19d3f2.season) : null;
        if (_0x4bdbee !== _0x523b86) {
          return;
        }
        var _0x201a55 = _0x19d3f2 && _0x19d3f2.episodes && _0x19d3f2.episodes[0];
        if (_0x201a55 != null && _0x4eb5bc[Number(_0x201a55)]) {
          _0x2d859e(_0x459bc1, _0x4eb5bc[Number(_0x201a55)]);
          _0x459bc1.episodeExplicit = true;
        }
      });
      _0x2e83ca();
    }
    async function _0x43ce45(_0xea3a9a, _0x102411) {
      if (!_0xea3a9a._dom || _0x99a0ec) {
        return;
      }
      _0xea3a9a.lookupSequence++;
      var _0x56663b = _0xea3a9a.lookupSequence;
      if (_0xea3a9a.lookupController) {
        try {
          _0xea3a9a.lookupController.abort();
        } catch (_0x8d37c3) {}
      }
      var _0x25d410 = typeof AbortController === "function" ? new AbortController() : null;
      _0xea3a9a.lookupController = _0x25d410;
      var _0x7c1d67 = _0x1f2307.PLAYER_CONFIG && _0x1f2307.PLAYER_CONFIG.tmdb_api_key || "";
      if (!_0x7c1d67) {
        _0xea3a9a._dom.state.textContent = "TMDB Key 未就绪";
        return;
      }
      var _0x2a670c = _0x44c633(_0xea3a9a.draft.type);
      if (!_0x2a670c) {
        _0xea3a9a._dom.state.textContent = "请先选择剧集或电影";
        return;
      }
      var _0x560a9c = _0x1f2307.TMDB_CONFIG && _0x1f2307.TMDB_CONFIG.proxy && _0x1f2307.TMDB_CONFIG.proxy.api || "https://tmdb.myvideoplayer.icu/api/3";
      var _0x50cae1 = "";
      if (_0x102411 === "id") {
        var _0x3a4dbd = _0x4ef852(_0xea3a9a.draft.tmdbId).replace(/\D/g, "");
        if (!_0x3a4dbd) {
          _0xea3a9a._dom.state.textContent = "请先输入 TMDB ID";
          return;
        }
        _0x50cae1 = _0x560a9c + "/" + _0x2a670c + "/" + _0x3a4dbd + "?api_key=" + encodeURIComponent(_0x7c1d67) + "&language=zh-CN";
      } else {
        var _0x5b3b24 = _0x4ef852(_0xea3a9a.draft.title).trim();
        if (!_0x5b3b24) {
          _0xea3a9a._dom.state.textContent = "请先输入标题";
          return;
        }
        _0x50cae1 = _0x560a9c + "/search/" + _0x2a670c + "?api_key=" + encodeURIComponent(_0x7c1d67) + "&language=zh-CN&include_adult=false&query=" + encodeURIComponent(_0x5b3b24);
        var _0x54632c = _0x4ef852(_0xea3a9a.draft.year).replace(/\D/g, "").slice(0, 4);
        if (_0x54632c && _0x2a670c === "movie") {
          _0x50cae1 += "&year=" + encodeURIComponent(_0x54632c);
        }
      }
      _0xea3a9a._dom.state.textContent = _0x102411 === "id" ? "正在验证该类型下的 TMDB ID…" : "正在搜索候选…";
      try {
        var _0x314305 = _0x1f2307.tmdbSmartFetch || _0x1f2307.fetch;
        if (typeof _0x314305 !== "function") {
          throw new Error("搜索服务不可用");
        }
        var _0x2a1c76 = await _0x314305(_0x50cae1, _0x25d410 ? {
          signal: _0x25d410.signal
        } : undefined);
        if (!_0x2a1c76) {
          throw new Error("TMDB 未返回响应");
        }
        var _0xccfc10 = null;
        if (_0x2a1c76.ok) {
          _0xccfc10 = await _0x2a1c76.json();
        } else if (_0x102411 !== "id" || Number(_0x2a1c76.status) !== 404) {
          throw new Error("TMDB 请求失败（HTTP " + Number(_0x2a1c76.status || 0) + "）");
        }
        if (_0x556ea5 || _0x56663b !== _0xea3a9a.lookupSequence) {
          return;
        }
        var _0x46030b = _0x102411 === "id" ? _0xccfc10 && _0xccfc10.id != null ? [Object.assign({}, _0xccfc10, {
          media_type: _0x2a670c
        })] : [] : Array.isArray(_0xccfc10 && _0xccfc10.results) ? _0xccfc10.results.map(function (_0xe52590) {
          return Object.assign({}, _0xe52590, {
            media_type: _0x2a670c
          });
        }) : [];
        var _0x3e2339 = _0x4ef852(_0xea3a9a.draft.year);
        _0x46030b.sort(function (_0xcabb11, _0x4db20d) {
          var _0x5dd9b9 = _0x3e2339 && _0x35cbf8(_0xcabb11) === _0x3e2339 ? 1 : 0;
          var _0x58ecf3 = _0x3e2339 && _0x35cbf8(_0x4db20d) === _0x3e2339 ? 1 : 0;
          return _0x58ecf3 - _0x5dd9b9 || Number(_0x4db20d.popularity || 0) - Number(_0xcabb11.popularity || 0);
        });
        if (_0x2a670c === "tv") {
          await Promise.all(_0x46030b.slice(0, 12).map(function (_0x60bc4d) {
            if (_0x60bc4d && Array.isArray(_0x60bc4d.seasons) && _0x60bc4d.seasons.length) {
              return Promise.resolve();
            }
            return _0x478766(_0x60bc4d.id).then(function (_0x457b73) {
              if (!_0x457b73) {
                return;
              }
              _0x60bc4d.seasons = _0x457b73.seasons;
              _0x60bc4d.number_of_seasons = _0x457b73.number_of_seasons;
              if (_0x457b73.poster_path && !_0x60bc4d.poster_path) {
                _0x60bc4d.poster_path = _0x457b73.poster_path;
              }
              if (_0x457b73.overview && !_0x60bc4d.overview) {
                _0x60bc4d.overview = _0x457b73.overview;
              }
            });
          }));
        }
        if (_0x556ea5 || _0x56663b !== _0xea3a9a.lookupSequence) {
          return;
        }
        _0xea3a9a.candidates = _0x46030b;
        _0x3dfbab(_0xea3a9a, _0x46030b, _0x102411 === "id" ? "该类型下不存在此 TMDB ID" : "未找到候选，请调整标题或年份");
        _0xea3a9a._dom.state.textContent = _0x46030b.length ? "请选择一个候选；此处不会自动保存" : "无匹配结果";
      } catch (_0x48dd1d) {
        if (_0x48dd1d && _0x48dd1d.name === "AbortError") {
          return;
        }
        if (!_0x556ea5 && _0x56663b === _0xea3a9a.lookupSequence) {
          _0xea3a9a._dom.state.textContent = "搜索失败：" + _0x4ef852(_0x48dd1d && _0x48dd1d.message || "稍后重试");
        }
      }
    }
    function _0x1a9715(_0x33ec4e) {
      _0x547ebc.groups.forEach(function (_0x4cbe90) {
        if (!_0x4cbe90._dom) {
          return;
        }
        if (_0x4cbe90._dom.dropdown !== _0x33ec4e) {
          _0x4cbe90._dom.dropdown.classList.remove("is-open");
        }
        _0x4cbe90.rows.forEach(function (_0x217f81) {
          if (_0x217f81._dom && _0x217f81._dom.episodePanel !== _0x33ec4e) {
            _0x217f81._dom.episodePanel.classList.remove("is-open");
            _0x217f81._dom.row.classList.remove("is-ep-open");
          }
        });
      });
      _0x86e1a5.querySelectorAll(".lcw-br-cal.is-open").forEach(function (_0x5b78f8) {
        if (!_0x33ec4e || !_0x33ec4e.contains(_0x5b78f8)) {
          _0x5b78f8.classList.remove("is-open");
        }
      });
    }
    function _0x5a2b2c(_0x5bd964, _0x1eafdf) {
      var _0x1c0776 = _0x1e1a57("div", "lcw-br-match-dropdown lcw-br-ep-dropdown lcw-br-ep-editor");
      var _0x48c1c4 = _0x1e1a57("div", "lcw-br-ep-heading", "季集映射");
      var _0x418670 = _0x1e1a57("div", "lcw-br-ep-layout");
      var _0x256d85 = _0x1e1a57("div", "lcw-br-ep-col");
      var _0xd28939 = _0x2e02c8("当前剧集", "lcw-br-ep-current");
      _0xd28939.setAttribute("aria-expanded", "false");
      _0x256d85.appendChild(_0xd28939);
      var _0x496399 = _0x1e1a57("div", "lcw-br-ep-col");
      var _0x7f0dc3 = _0x1e1a57("div", "lcw-br-ep-show");
      _0x7f0dc3.hidden = true;
      _0x496399.appendChild(_0x7f0dc3);
      _0x418670.appendChild(_0x256d85);
      _0x418670.appendChild(_0x496399);
      var _0x5d99d5 = _0x1eafdf.episodeSpec || {};
      var _0x54d690 = _0x1e1a57("input");
      _0x54d690.type = "hidden";
      var _0x32a083 = _0x1e1a57("input");
      _0x32a083.type = "hidden";
      var _0x1914c1 = _0x1e1a57("input");
      _0x1914c1.type = "hidden";
      var _0x59cc46 = _0x1e1a57("input");
      _0x59cc46.type = "hidden";
      _0x54d690.value = _0x5d99d5.orderMode === "aired" && _0x5d99d5.season != null ? _0x5d99d5.season : "";
      _0x32a083.value = _0x5d99d5.orderMode === "aired" && _0x5d99d5.seasonEnd != null ? _0x5d99d5.seasonEnd : "";
      _0x1914c1.value = _0x5d99d5.orderMode === "aired" && _0x5d99d5.episodes && _0x5d99d5.episodes.length ? _0x5d99d5.episodes[0] : "";
      _0x59cc46.value = _0x5d99d5.orderMode === "aired" && _0x5d99d5.episodes && _0x5d99d5.episodes.length > 1 ? _0x5d99d5.episodes[_0x5d99d5.episodes.length - 1] : "";
      var _0x41d70a = _0x1e1a57("div");
      _0x41d70a.hidden = true;
      _0x41d70a.appendChild(_0x54d690);
      _0x41d70a.appendChild(_0x32a083);
      _0x41d70a.appendChild(_0x1914c1);
      _0x41d70a.appendChild(_0x59cc46);
      var _0x55391a = _0x1e1a57("div", "lcw-br-ep-message", "请选择一集后确认。");
      var _0xee78d7 = _0x1e1a57("div", "lcw-br-ep-actions");
      var _0x3f87c8 = _0x2e02c8("清除映射", "lcw-br-pill");
      var _0x2130f2 = _0x2e02c8("确认集数", "lcw-br-pill lcw-br-apply");
      _0xee78d7.appendChild(_0x3f87c8);
      _0xee78d7.appendChild(_0x2130f2);
      _0x1c0776.appendChild(_0x48c1c4);
      _0x1c0776.appendChild(_0x418670);
      _0x1c0776.appendChild(_0x41d70a);
      _0x1c0776.appendChild(_0x55391a);
      _0x1c0776.appendChild(_0xee78d7);
      var _0x2a1439 = null;
      var _0x228c82 = 0;
      function _0x5260ba() {
        var _0xe80de5 = _0x1914c1.value === "" ? null : Number(_0x1914c1.value);
        return _0xe80de5 != null && Number.isFinite(_0xe80de5) && _0x54d690.value !== "" && Number.isFinite(Number(_0x54d690.value));
      }
      function _0x15a1af() {
        _0x2130f2.disabled = !_0x5260ba();
      }
      function _0x14d637() {
        var _0x1da3ff = _0x1914c1.value === "" ? null : Number(_0x1914c1.value);
        var _0x55f032 = _0x59cc46.value === "" ? null : Number(_0x59cc46.value);
        var _0x4a53c9 = _0x54d690.value !== "" ? Number(_0x54d690.value) : null;
        var _0x301366 = _0x32a083.value !== "" ? Number(_0x32a083.value) : _0x4a53c9;
        var _0x3e9cc1 = _0x1da3ff == null ? [] : [{
          season: _0x4a53c9,
          episode: _0x1da3ff
        }];
        var _0x59c594 = [];
        if (_0x55f032 != null && (_0x55f032 !== _0x1da3ff || _0x301366 !== _0x4a53c9)) {
          _0x3e9cc1.push({
            season: _0x301366,
            episode: _0x55f032
          });
          _0x59c594.push({
            seasonStart: _0x4a53c9,
            episodeStart: _0x1da3ff,
            seasonEnd: _0x301366,
            episodeEnd: _0x55f032
          });
        }
        return {
          orderMode: "aired",
          season: _0x4a53c9,
          seasonEnd: _0x301366,
          episodes: _0x3e9cc1.map(function (_0x51eada) {
            return _0x51eada.episode;
          }),
          entries: _0x3e9cc1,
          ranges: _0x59c594,
          confidence: 1,
          evidence: [{
            source: "user",
            rule: "manual_episode_mapping"
          }]
        };
      }
      function _0x12edba(_0x5eacf4, _0xf5447a) {
        _0x2a1439 = _0xf5447a;
        _0x54d690.value = String(_0x5eacf4);
        _0x32a083.value = "";
        _0x1914c1.value = String(_0xf5447a.episode_number);
        _0x59cc46.value = "";
        _0x15a1af();
        _0x7f0dc3.querySelectorAll(".lcw-br-ep-card.is-selected").forEach(function (_0x287468) {
          _0x287468.classList.remove("is-selected");
        });
        var _0x4e5740 = _0x7f0dc3.querySelector(".lcw-br-ep-card[data-ep=\"" + _0xf5447a.episode_number + "\"]");
        if (_0x4e5740) {
          _0x4e5740.classList.add("is-selected");
        }
      }
      function _0xf69fd7(_0x3f303f, _0x3d92ae) {
        _0x7f0dc3.textContent = "";
        if (!_0x3d92ae.length) {
          _0x7f0dc3.appendChild(_0x1e1a57("div", "lcw-br-ep-empty", "未找到此季集数据"));
          return;
        }
        var _0x37cea6 = _0x1e1a57("div", "lcw-br-ep-grid");
        _0x3d92ae.forEach(function (_0x2d4875) {
          var _0x3e49b2 = _0x2e02c8("", "lcw-br-ep-card");
          _0x3e49b2.setAttribute("data-ep", String(_0x2d4875.episode_number));
          var _0x4721db = _0x1e1a57("img", "lcw-br-ep-thumb");
          _0x4721db.alt = "";
          var _0x2e6821 = _0x3699a8(_0x2d4875.still_path);
          if (_0x2e6821) {
            _0x4721db.src = _0x2e6821;
          }
          var _0x1386aa = _0x1e1a57("div", "lcw-br-ep-card-copy");
          _0x1386aa.appendChild(_0x1e1a57("div", "lcw-br-ep-card-code", "S" + String(_0x3f303f).padStart(2, "0") + "E" + String(_0x2d4875.episode_number).padStart(2, "0")));
          _0x1386aa.appendChild(_0x1e1a57("div", "lcw-br-ep-card-name", _0x4ef852(_0x2d4875.name) || "（无集名）"));
          _0x3e49b2.appendChild(_0x4721db);
          _0x3e49b2.appendChild(_0x1386aa);
          _0x3e49b2.addEventListener("click", function (_0x563364) {
            _0x563364.preventDefault();
            _0x563364.stopPropagation();
            _0x12edba(_0x3f303f, _0x2d4875);
          });
          _0x37cea6.appendChild(_0x3e49b2);
        });
        _0x7f0dc3.appendChild(_0x37cea6);
      }
      async function _0x5758a0() {
        var _0x4b9aef = _0x7f0dc3.hidden;
        _0x7f0dc3.hidden = !_0x4b9aef;
        _0xd28939.classList.toggle("is-open", _0x4b9aef);
        _0xd28939.setAttribute("aria-expanded", _0x4b9aef ? "true" : "false");
        if (!_0x4b9aef) {
          return;
        }
        var _0x1bc656 = _0x4ef852(_0x5bd964.draft.tmdbId).replace(/\D/g, "");
        if (_0x5bd964.draft.type !== "tv" || !_0x1bc656) {
          _0x7f0dc3.textContent = "";
          _0x7f0dc3.appendChild(_0x1e1a57("div", "lcw-br-ep-empty", "请先确认剧集 TMDB 身份"));
          return;
        }
        var _0xa2efb8 = ++_0x228c82;
        _0x7f0dc3.textContent = "";
        _0x7f0dc3.appendChild(_0x1e1a57("div", "lcw-br-ep-empty", "正在加载剧集…"));
        var _0x2923fa = await _0x478766(_0x1bc656);
        if (_0xa2efb8 !== _0x228c82 || _0x7f0dc3.hidden) {
          return;
        }
        var _0x29bd79 = _0x76b7dc(_0x2923fa);
        var _0x156fcb = Number(_0x54d690.value || _0x5bd964.selectedSeason || _0x1eafdf.episodeSpec && _0x1eafdf.episodeSpec.season);
        if (!Number.isFinite(_0x156fcb) || _0x156fcb <= 0) {
          _0x156fcb = _0x29bd79.length === 1 ? Number(_0x29bd79[0].season_number) : 0;
        }
        if (_0x29bd79.length > 1 && (!_0x156fcb || !_0x29bd79.some(function (_0x4dbf88) {
          return Number(_0x4dbf88.season_number) === _0x156fcb;
        }))) {
          _0x7f0dc3.textContent = "";
          var _0x399295 = _0x1e1a57("div", "lcw-br-ep-seasons");
          _0x29bd79.forEach(function (_0x573687) {
            var _0x380cce = _0x2e02c8(_0x4ef852(_0x573687.name) || "第" + _0x573687.season_number + "季", "lcw-br-ep-chip");
            _0x380cce.addEventListener("click", function (_0x10a3b0) {
              _0x10a3b0.preventDefault();
              _0x10a3b0.stopPropagation();
              _0x54d690.value = String(_0x573687.season_number);
              _0x3fda9f(Number(_0x573687.season_number), _0xa2efb8);
            });
            _0x399295.appendChild(_0x380cce);
          });
          _0x7f0dc3.appendChild(_0x399295);
          _0x7f0dc3.appendChild(_0x1e1a57("div", "lcw-br-ep-empty", "选择一季后展开全部集数"));
          return;
        }
        await _0x3fda9f(_0x156fcb || Number(_0x29bd79[0] && _0x29bd79[0].season_number), _0xa2efb8);
      }
      async function _0x3fda9f(_0x2096d8, _0x2c90ae) {
        if (!Number.isFinite(_0x2096d8) || _0x2096d8 <= 0) {
          _0x7f0dc3.textContent = "";
          _0x7f0dc3.appendChild(_0x1e1a57("div", "lcw-br-ep-empty", "请先选择一季"));
          return;
        }
        _0x7f0dc3.textContent = "";
        _0x7f0dc3.appendChild(_0x1e1a57("div", "lcw-br-ep-empty", "正在加载第 " + _0x2096d8 + " 季…"));
        var _0xf110d3 = await _0x5b776b(_0x5bd964.draft.tmdbId, _0x2096d8);
        if (_0x2c90ae != null && _0x2c90ae !== _0x228c82) {
          return;
        }
        if (_0x7f0dc3.hidden) {
          return;
        }
        _0xf69fd7(_0x2096d8, _0xf110d3 && _0xf110d3.episodes || []);
      }
      _0x1c0776.addEventListener("click", function (_0xe4b281) {
        _0xe4b281.stopPropagation();
      });
      _0xd28939.addEventListener("click", function (_0x35bc35) {
        _0x35bc35.preventDefault();
        _0x35bc35.stopPropagation();
        _0x5758a0();
      });
      _0x15a1af();
      _0x3f87c8.addEventListener("click", function () {
        _0x1eafdf.episodeSpec = null;
        _0x1eafdf.episodeExplicit = true;
        _0x1eafdf.episodeName = "";
        _0x1eafdf.episodeOverview = "";
        _0x1eafdf.episodeStill = "";
        _0x2d859e(_0x1eafdf, {
          name: "",
          overview: "",
          still_path: ""
        });
        _0x1c0776.classList.remove("is-open");
        if (_0x1eafdf._dom) {
          _0x1eafdf._dom.row.classList.remove("is-ep-open");
        }
        _0x508e02(_0x1eafdf, true);
        _0x2e83ca();
      });
      _0x2130f2.addEventListener("click", function () {
        if (!_0x5260ba()) {
          _0x55391a.textContent = "请先选择一集。";
          return;
        }
        var _0xbc3e62 = _0x5005c1(_0x14d637());
        if (!_0xbc3e62) {
          _0x55391a.textContent = "输入不完整或范围无效，请检查。";
          return;
        }
        _0x1eafdf.episodeSpec = _0xbc3e62;
        _0x1eafdf.episodeExplicit = true;
        if (_0x2a1439) {
          _0x2d859e(_0x1eafdf, _0x2a1439);
        }
        _0x1c0776.classList.remove("is-open");
        if (_0x1eafdf._dom) {
          _0x1eafdf._dom.row.classList.remove("is-ep-open");
        }
        _0x508e02(_0x1eafdf, true);
        _0x2e83ca();
      });
      return _0x1c0776;
    }
    function _0x3a9574(_0xa07f49, _0x37a41c, _0x8e2e92) {
      var _0x35c551 = _0x1e1a57("div", "lcw-br-row lcw-br-row-v2");
      var _0xce817e = _0x1e1a57("input", "lcw-br-check");
      _0xce817e.type = "checkbox";
      _0xce817e.checked = _0x37a41c.selected;
      var _0x39eb8d = _0x1e1a57("div", "lcw-br-source");
      var _0x2c62f4 = _0x1e1a57("div", "lcw-br-source-name", _0x37a41c.realName || "(未命名文件)");
      var _0x28455c = _0x2e02c8("", "lcw-br-ep-toggle");
      _0x28455c.title = "编辑季集映射";
      _0x28455c.setAttribute("aria-label", "编辑季集映射");
      _0x28455c.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"7 9.2 12 4.6 17 9.2\"></polyline><polyline points=\"7 14.8 12 19.4 17 14.8\"></polyline></svg>";
      _0x2c62f4.appendChild(_0x28455c);
      var _0x3e1249 = _0x1e1a57("div", "lcw-br-source-path", _0x37a41c.path);
      var _0x29016f = _0x1e1a57("div", "lcw-br-status-line");
      _0x29016f.appendChild(_0x1e1a57("span", "lcw-br-status is-" + _0x37a41c.scrapeStatus, _0x470012(_0x37a41c.scrapeStatus)));
      var _0x305493 = _0x5903dd(_0x37a41c);
      if (_0x305493) {
        _0x29016f.appendChild(_0x1e1a57("span", "lcw-br-status-reason", _0x305493));
      }
      var _0xbc332b = _0x1e1a57("div", "lcw-br-current-alias", _0x37a41c.alias ? "当前显示：" + _0x37a41c.alias : "当前显示：真实文件名");
      var _0xcb5128 = _0x1e1a57("div", "lcw-br-episode-label");
      var _0x23a551 = _0x1e1a57("div", "lcw-br-episode-meta");
      if (_0x37a41c.episodeStill) {
        var _0x37610d = _0x1e1a57("img", "lcw-br-episode-still");
        _0x37610d.alt = "";
        _0x37610d.src = _0x37a41c.episodeStill;
        _0x23a551.appendChild(_0x37610d);
      }
      var _0xe7c336 = _0x1e1a57("div", "lcw-br-episode-copy");
      var _0x54d3d7 = _0x1e1a57("div", "lcw-br-episode-name", _0x37a41c.episodeName || _0x2608b9(_0x37a41c.episodeMappingStatus));
      var _0x5527bd = _0x1e1a57("div", "lcw-br-episode-overview", _0x37a41c.episodeOverview);
      _0xe7c336.appendChild(_0x54d3d7);
      if (_0x37a41c.episodeOverview) {
        _0xe7c336.appendChild(_0x5527bd);
      }
      _0x23a551.appendChild(_0xe7c336);
      _0x23a551.hidden = !_0x37a41c.episodeStill && !_0x37a41c.episodeName && !_0x37a41c.episodeOverview;
      var _0x38aa4b = _0x5a2b2c(_0xa07f49, _0x37a41c);
      _0x39eb8d.appendChild(_0x2c62f4);
      _0x39eb8d.appendChild(_0x3e1249);
      _0x39eb8d.appendChild(_0x29016f);
      _0x39eb8d.appendChild(_0xbc332b);
      _0x39eb8d.appendChild(_0xcb5128);
      _0x39eb8d.appendChild(_0x23a551);
      _0x39eb8d.appendChild(_0x38aa4b);
      var _0x319dc1 = _0x1e1a57("div", "lcw-br-arrow", "→");
      var _0x2c8e7f = _0x1e1a57("div", "lcw-br-result");
      _0x35c551.appendChild(_0xce817e);
      _0x35c551.appendChild(_0x39eb8d);
      _0x35c551.appendChild(_0x319dc1);
      _0x35c551.appendChild(_0x2c8e7f);
      _0x8e2e92.appendChild(_0x35c551);
      _0x37a41c._dom = {
        row: _0x35c551,
        check: _0xce817e,
        result: _0x2c8e7f,
        episodeToggle: _0x28455c,
        episodeLabel: _0xcb5128,
        episodePanel: _0x38aa4b
      };
      _0xce817e.addEventListener("change", function () {
        _0x508e02(_0x37a41c, this.checked);
        _0x2e83ca();
      });
      _0x28455c.addEventListener("click", function (_0x1ed8cf) {
        _0x1ed8cf.preventDefault();
        _0x1ed8cf.stopPropagation();
        var _0x279a8c = !_0x38aa4b.classList.contains("is-open");
        _0x1a9715(_0x279a8c ? _0x38aa4b : null);
        _0x38aa4b.classList.toggle("is-open", _0x279a8c);
        _0x35c551.classList.toggle("is-ep-open", _0x279a8c);
      });
    }
    function _0x4adb4f(_0x36e63e, _0x1925ea) {
      var _0x401299 = _0x1e1a57("section", "lcw-br-group lcw-br-group-v2");
      var _0x7bd917 = _0x1e1a57("div", "lcw-br-group-head lcw-br-group-head-v2");
      var _0x2afea0 = _0x1e1a57("input", "lcw-br-check");
      _0x2afea0.type = "checkbox";
      _0x2afea0.checked = _0x36e63e.rows.length > 0 && _0x36e63e.rows.every(function (_0x2046c8) {
        return _0x2046c8.selected;
      });
      var _0x1f0f93 = _0x1e1a57("img", "lcw-br-poster lcw-br-poster-v2");
      _0x1f0f93.alt = "";
      if (_0x36e63e.poster) {
        _0x1f0f93.src = _0x36e63e.poster;
      } else {
        _0x1f0f93.hidden = true;
      }
      var _0x3ab11b = _0x1e1a57("div", "lcw-br-group-main");
      var _0x5df15e = _0x1e1a57("div", "lcw-br-fields");
      var _0x5ec013 = _0x1e1a57("input", "lcw-br-edit-input lcw-br-title-input");
      _0x5ec013.type = "text";
      _0x5ec013.placeholder = "展示/搜索标题";
      _0x5ec013.value = _0x36e63e.draft.title;
      var _0x46ba3b = _0x1e1a57("input", "lcw-br-edit-input");
      _0x46ba3b.type = "text";
      _0x46ba3b.inputMode = "numeric";
      _0x46ba3b.placeholder = "年份";
      _0x46ba3b.value = _0x36e63e.draft.year;
      var _0x2b5219 = _0x1e1a57("input", "lcw-br-edit-input");
      _0x2b5219.type = "text";
      _0x2b5219.inputMode = "numeric";
      _0x2b5219.placeholder = "TMDB ID";
      _0x2b5219.value = _0x36e63e.draft.tmdbId;
      var _0xb4cf1a = _0x42595f(_0x36e63e.draft.type);
      _0x5df15e.appendChild(_0x5ec013);
      _0x5df15e.appendChild(_0x46ba3b);
      _0x5df15e.appendChild(_0x2b5219);
      _0x5df15e.appendChild(_0xb4cf1a);
      var _0x255a50 = _0x1e1a57("div", "lcw-br-group-overview", _0x36e63e.overview || "可按标题搜索，或输入 TMDB ID 后按当前类型验证。");
      var _0x28045f = [];
      if (_0x36e63e.rating) {
        _0x28045f.push("评分 " + _0x36e63e.rating);
      }
      if (_0x36e63e.genres) {
        _0x28045f.push(_0x36e63e.genres);
      }
      var _0x20b199 = _0x1e1a57("div", "lcw-br-group-facts", _0x28045f.join(" · "));
      _0x20b199.hidden = !_0x28045f.length;
      var _0x5a83f0 = _0x1e1a57("div", "lcw-br-group-actions");
      _0x5a83f0.appendChild(_0x1e1a57("span", "lcw-br-status is-" + _0x36e63e.scrapeStatus, _0x470012(_0x36e63e.scrapeStatus)));
      var _0x3c4405 = _0x2e02c8("搜索标题", "lcw-br-pill lcw-br-mini-pill");
      var _0x1bc46f = _0x2e02c8("验证 ID", "lcw-br-pill lcw-br-mini-pill");
      var _0xd8599e = _0x1e1a57("span", "lcw-br-match-state lcw-br-match-state-v2", _0x36e63e.draft.tmdbId ? "当前已有 TMDB 身份" : "等待选择候选");
      _0x5a83f0.appendChild(_0x3c4405);
      _0x5a83f0.appendChild(_0x1bc46f);
      _0x5a83f0.appendChild(_0xd8599e);
      var _0x402edc = _0x1e1a57("div", "lcw-br-match-dropdown");
      _0x3ab11b.appendChild(_0x5df15e);
      _0x3ab11b.appendChild(_0x255a50);
      _0x3ab11b.appendChild(_0x20b199);
      _0x3ab11b.appendChild(_0x5a83f0);
      _0x3ab11b.appendChild(_0x402edc);
      _0x7bd917.appendChild(_0x2afea0);
      _0x7bd917.appendChild(_0x1f0f93);
      _0x7bd917.appendChild(_0x3ab11b);
      _0x401299.appendChild(_0x7bd917);
      var _0x40109b = _0x1e1a57("div", "lcw-br-group-rows");
      _0x36e63e.rows.forEach(function (_0x25ed6b) {
        _0x3a9574(_0x36e63e, _0x25ed6b, _0x40109b);
      });
      _0x401299.appendChild(_0x40109b);
      _0x1925ea.appendChild(_0x401299);
      _0x36e63e._el = _0x401299;
      _0x36e63e._dom = {
        check: _0x2afea0,
        poster: _0x1f0f93,
        title: _0x5ec013,
        year: _0x46ba3b,
        tmdbId: _0x2b5219,
        type: _0xb4cf1a,
        overview: _0x255a50,
        state: _0xd8599e,
        dropdown: _0x402edc
      };
      _0x2afea0.addEventListener("change", function () {
        _0x36e63e.rows.forEach(function (_0x2f12be) {
          _0x508e02(_0x2f12be, _0x2afea0.checked);
        });
        _0x2e83ca();
      });
      _0x5ec013.addEventListener("input", function () {
        _0x36e63e.draft.title = this.value;
        _0x9110a1(_0x36e63e);
        _0x2e83ca();
      });
      _0x46ba3b.addEventListener("input", function () {
        this.value = this.value.replace(/\D/g, "").slice(0, 4);
        _0x36e63e.draft.year = this.value;
        _0x9110a1(_0x36e63e);
        _0x2e83ca();
      });
      _0x2b5219.addEventListener("input", function () {
        this.value = this.value.replace(/\D/g, "");
        _0x36e63e.draft.tmdbId = this.value;
        _0x9110a1(_0x36e63e);
        _0x2e83ca();
      });
      _0xb4cf1a.addEventListener("change", function () {
        if (_0x36e63e.draft.type !== this.value) {
          _0x36e63e.draft.type = this.value;
          _0x36e63e.draft.tmdbId = "";
          _0x2b5219.value = "";
          _0x36e63e.candidates = [];
          _0x36e63e.matchHint = "";
          _0x402edc.classList.remove("is-open");
          _0xd8599e.textContent = "类型已改变，请重新搜索或验证 ID";
          _0x9110a1(_0x36e63e);
          _0x2e83ca();
        }
      });
      _0x3c4405.addEventListener("click", function () {
        _0x43ce45(_0x36e63e, "search");
      });
      _0x1bc46f.addEventListener("click", function () {
        _0x43ce45(_0x36e63e, "id");
      });
    }
    function _0x1e9627(_0x253eb5) {
      if (_0x253eb5._rendered || !_0x253eb5._dom) {
        return;
      }
      _0x253eb5._rendered = true;
      _0x253eb5.groups.forEach(function (_0x197e04) {
        _0x4adb4f(_0x197e04, _0x253eb5._dom.groups);
      });
    }
    function _0x46bfcb() {
      _0x41bff4.body.textContent = "";
      _0x547ebc.directories.forEach(function (_0x42cbd7) {
        var _0x460936 = _0x1e1a57("section", "lcw-br-directory");
        var _0x222899 = _0x2e02c8("", "lcw-br-directory-head");
        var _0x1a9164 = _0x1e1a57("input", "lcw-br-check");
        _0x1a9164.type = "checkbox";
        _0x1a9164.checked = _0x42cbd7.groups.some(function (_0x570ada) {
          return _0x570ada.rows.length;
        }) && _0x42cbd7.groups.every(function (_0x25fb5e) {
          return _0x25fb5e.rows.every(function (_0x3080c9) {
            return _0x3080c9.selected;
          });
        });
        var _0x75bd05 = _0x1e1a57("span", "lcw-br-directory-copy");
        _0x75bd05.appendChild(_0x1e1a57("strong", "lcw-br-directory-name", _0x42cbd7.name));
        _0x75bd05.appendChild(_0x1e1a57("span", "lcw-br-directory-path", _0x42cbd7.sourceLabel + " · " + _0x42cbd7.path));
        var _0x3ed348 = _0x1e1a57("span", "lcw-br-directory-meta", _0x42cbd7.groups.length + " 个作品 · " + _0x42cbd7.fileCount + " 个视频 · 已刮削 " + Number(_0x42cbd7.statusCounts.scraped || 0) + " · 未识别 " + Number(_0x42cbd7.statusCounts.unidentified || 0) + " · 需要确认 " + Number(_0x42cbd7.statusCounts.needs_review || 0));
        var _0x9cd7f4 = _0x1e1a57("span", "lcw-br-directory-chevron", _0x42cbd7.expanded ? "⌃" : "⌄");
        _0x222899.appendChild(_0x1a9164);
        _0x222899.appendChild(_0x75bd05);
        _0x222899.appendChild(_0x3ed348);
        _0x222899.appendChild(_0x9cd7f4);
        var _0x56b5ba = _0x1e1a57("div", "lcw-br-directory-groups");
        _0x56b5ba.hidden = !_0x42cbd7.expanded;
        _0x460936.appendChild(_0x222899);
        _0x460936.appendChild(_0x56b5ba);
        _0x41bff4.body.appendChild(_0x460936);
        _0x42cbd7._el = _0x460936;
        _0x42cbd7._dom = {
          header: _0x222899,
          check: _0x1a9164,
          groups: _0x56b5ba,
          arrow: _0x9cd7f4
        };
        _0x1a9164.addEventListener("click", function (_0x30c844) {
          _0x30c844.stopPropagation();
        });
        _0x1a9164.addEventListener("change", function () {
          _0x42cbd7.groups.forEach(function (_0x42319c) {
            _0x42319c.rows.forEach(function (_0x18050b) {
              _0x508e02(_0x18050b, _0x1a9164.checked);
            });
          });
          _0x2e83ca();
        });
        _0x222899.addEventListener("click", function () {
          _0x42cbd7.expanded = !_0x42cbd7.expanded;
          _0x56b5ba.hidden = !_0x42cbd7.expanded;
          _0x9cd7f4.textContent = _0x42cbd7.expanded ? "⌃" : "⌄";
          if (_0x42cbd7.expanded) {
            _0x1e9627(_0x42cbd7);
          }
          _0x2e83ca();
        });
        if (_0x42cbd7.expanded) {
          _0x1e9627(_0x42cbd7);
        }
      });
      if (!_0x547ebc.directories.length) {
        var _0x116696 = !_0x547ebc.rootCount ? "当前筛选范围没有解析到可读取的媒体根，请检查磁盘或云盘根目录配置。" : _0x547ebc.hardExcludedCount ? "当前范围仅发现 " + _0x547ebc.hardExcludedCount + " 个硬排除项，没有可编辑的视频目录。" : "当前筛选范围内没有视频目录。";
        _0x41bff4.body.appendChild(_0x1e1a57("div", "lcw-br-empty", _0x116696));
      }
      _0x2e83ca();
    }
    function _0x2e83ca() {
      _0x7638f5(_0x547ebc);
      _0x41bff4.mode.value = _0x547ebc.operationMode;
      _0x41bff4.statusFilter.value = _0x547ebc.statusFilter;
      _0x41bff4.count.textContent = "(" + _0x547ebc.totalDirectories + " 个目录 · " + _0x547ebc.totalFiles + " 个视频)";
      _0x41bff4.stats.textContent = (_0x547ebc.operationMode === "rematch" ? "已选 " + _0x547ebc.stats.selected + " · 待重新匹配 " + _0x547ebc.stats.ready + (_0x547ebc.stats.blocking ? " · 需处理 " + _0x547ebc.stats.blocking : "") : "已选 " + _0x547ebc.stats.selected + " · 待确认 " + _0x547ebc.stats.ready + " · 仅身份 " + _0x547ebc.stats.identityOnly + (_0x547ebc.stats.blocking ? " · 需处理 " + _0x547ebc.stats.blocking : "")) + " · 未勾选的条目不会被改动";
      var _0x4b350a = !!_0x41bff4.rules && !_0x41bff4.rules.hidden;
      var _0x2f5ecf = _0x10439f(_0x547ebc);
      var _0x15279f = !_0x547ebc.stats.actionable || _0x547ebc.stats.blocking;
      _0x41bff4.apply.dataset.invalid = _0x15279f && (!_0x4b350a || !_0x2f5ecf) ? "1" : "0";
      _0x41bff4.apply.disabled = _0x99a0ec || _0x41bff4.apply.dataset.invalid === "1";
      if (!_0x99a0ec) {
        _0x41bff4.apply.textContent = _0x98cfa4(_0x547ebc, _0x4b350a);
      }
      _0x41bff4.apply.title = _0x4b350a && _0x2f5ecf ? "先保存命名规则，再按新规则提交有变化的项目" : _0x547ebc.stats.blocking ? "请修正或取消选择标红项目" : _0x547ebc.stats.actionable ? "只提交已勾选且有变化的项目，其余条目不受影响" : "编辑或勾选要修改的作品后再提交";
      _0x547ebc.directories.forEach(function (_0x50e3ab) {
        var _0x4c3fe6 = [];
        _0x50e3ab.groups.forEach(function (_0x17a2d7) {
          _0x4c3fe6 = _0x4c3fe6.concat(_0x17a2d7.rows);
        });
        var _0x4b6415 = _0x4c3fe6.filter(function (_0x2931ed) {
          return _0x2931ed.selected;
        }).length;
        if (_0x50e3ab._dom) {
          _0x50e3ab._dom.check.checked = !!_0x4c3fe6.length && _0x4b6415 === _0x4c3fe6.length;
          _0x50e3ab._dom.check.indeterminate = _0x4b6415 > 0 && _0x4b6415 < _0x4c3fe6.length;
        }
      });
      _0x547ebc.groups.forEach(function (_0x4a96f8) {
        if (!_0x4a96f8._dom) {
          return;
        }
        var _0x1a3597 = _0x4a96f8.rows.filter(function (_0x41a789) {
          return _0x41a789.selected;
        }).length;
        _0x4a96f8._dom.check.checked = !!_0x4a96f8.rows.length && _0x1a3597 === _0x4a96f8.rows.length;
        _0x4a96f8._dom.check.indeterminate = _0x1a3597 > 0 && _0x1a3597 < _0x4a96f8.rows.length;
        _0x4a96f8._dom.type.value = _0x4a96f8.draft.type;
        _0x4a96f8._dom.state.textContent = _0x4a96f8.matchHint || (_0x547ebc.operationMode === "rematch" ? "按标题、年份和类型重新匹配；不会写入未确认的 TMDB ID" : _0x4a96f8.draft.tmdbId ? "等待确认当前 类型 + TMDB ID" : "等待确认 类型 + TMDB ID");
        _0x4a96f8.rows.forEach(function (_0x1f0f10) {
          if (!_0x1f0f10._dom) {
            return;
          }
          _0x1f0f10._dom.check.checked = _0x1f0f10.selected;
          _0x1f0f10._dom.episodeToggle.hidden = _0x4a96f8.draft.type !== "tv";
          var _0x4af0ea = _0x4ed4e4(_0x1f0f10);
          _0x1f0f10._dom.episodeLabel.textContent = _0x4a96f8.draft.type === "tv" ? _0x4af0ea ? "季集：" + _0x4af0ea + (_0x1f0f10.episodeExplicit || _0x1f0f10.episodeMappingLockedByUser ? " · 用户确认" : " · " + (_0x2608b9(_0x1f0f10.episodeMappingStatus) || "文件名识别")) : "季集：" + (_0x2608b9(_0x1f0f10.episodeMappingStatus) || "待确认") : "";
          _0x1f0f10._dom.result.className = "lcw-br-result is-" + _0x1f0f10.status;
          if (_0x1f0f10.status === "ready" || _0x1f0f10.status === "current") {
            _0x1f0f10._dom.result.textContent = _0x1f0f10.next;
          } else {
            _0x1f0f10._dom.result.textContent = _0x1f0f10.reason;
          }
        });
      });
      var _0x2e93a0 = _0x21ef3b(_0x41bff4.search.value);
      var _0x4deef2 = 0;
      _0x547ebc.groups.forEach(function (_0x53bd57) {
        _0x53bd57.rows.forEach(function (_0x1a6404) {
          if (_0x1a6404._visible !== false && _0x1a6404.selected) {
            _0x4deef2++;
          }
        });
      });
      _0x41bff4.selectAll.textContent = _0x2e93a0 > 0 && _0x4deef2 === _0x2e93a0 ? "取消当前筛选全选" : "全选当前筛选";
    }
    function _0x21ef3b(_0x4e0183) {
      var _0x493d84 = _0x4ef852(_0x4e0183).trim().toLowerCase();
      var _0x23ae36 = _0x4ef852(_0x547ebc.statusFilter || "all");
      var _0x236fba = !!_0x493d84 || _0x23ae36 !== "all";
      var _0xf50082 = 0;
      _0x547ebc.directories.forEach(function (_0x57a197) {
        var _0x155204 = [_0x57a197.name, _0x57a197.path, _0x57a197.sourceLabel].join(" ").toLowerCase();
        var _0x4da89f = !!_0x493d84 && _0x155204.indexOf(_0x493d84) >= 0;
        var _0x475879 = false;
        if (_0x236fba && !_0x57a197._rendered) {
          _0x1e9627(_0x57a197);
        }
        _0x57a197.groups.forEach(function (_0x5f0184) {
          var _0x2de61a = [_0x5f0184.draft.title, _0x5f0184.draft.year, _0x5f0184.draft.tmdbId, _0x5f0184.draft.type].join(" ").toLowerCase();
          var _0x371cce = !_0x493d84 || _0x4da89f || _0x2de61a.indexOf(_0x493d84) >= 0;
          var _0x18b38f = false;
          _0x5f0184.rows.forEach(function (_0x469c06) {
            var _0x4263ff = _0x371cce || [_0x469c06.realName, _0x469c06.path, _0x469c06.alias, _0x469c06.next, _0x469c06.episodeName, _0x469c06.episodeOverview, _0x469c06.episodeMappingStatus, _0x469c06.scrapeStatus, _0x5903dd(_0x469c06)].join(" ").toLowerCase().indexOf(_0x493d84) >= 0;
            var _0x21d263 = _0x23ae36 === "all" || _0x469c06.scrapeStatus === _0x23ae36;
            var _0x229a91 = _0x21d263 && _0x4263ff;
            _0x469c06._visible = _0x229a91;
            if (_0x469c06._dom) {
              _0x469c06._dom.row.hidden = !_0x229a91;
            }
            if (_0x229a91) {
              _0xf50082++;
              _0x18b38f = true;
            }
          });
          if (_0x5f0184._el) {
            _0x5f0184._el.hidden = !_0x18b38f;
          }
          if (_0x18b38f) {
            _0x475879 = true;
          }
        });
        if (_0x57a197._el) {
          _0x57a197._el.hidden = !_0x475879;
        }
        if (_0x236fba && _0x475879 && _0x57a197._dom) {
          _0x57a197.expanded = true;
          _0x57a197._dom.groups.hidden = false;
          _0x57a197._dom.arrow.textContent = "⌃";
        }
      });
      var _0x49db2c = _0x41bff4.body.querySelector(".lcw-br-filter-empty");
      if (!_0x49db2c && _0x547ebc.directories.length) {
        _0x49db2c = _0x1e1a57("div", "lcw-br-empty lcw-br-filter-empty");
        _0x41bff4.body.appendChild(_0x49db2c);
      }
      if (_0x49db2c) {
        _0x49db2c.textContent = "当前搜索和筛选条件下没有视频。";
        _0x49db2c.hidden = _0xf50082 > 0;
      }
      _0x41bff4.visible.textContent = _0x236fba ? " · 显示 " + _0xf50082 + " 项" : "";
      return _0xf50082;
    }
    function _0x45f63d(_0x4b47a6) {
      var _0x21146c = _0x4b47a6.source || {};
      var _0x511bf9 = _0x4b47a6.file || {};
      var _0x2af2b6 = {
        fileKey: _0x4b47a6.fileKey,
        sourceKey: _0x4b47a6.sourceKey,
        cloudType: _0x4b47a6.cloudType,
        path: _0x4b47a6.path,
        parentPath: _0x4b47a6.parentPath
      };
      ["sourceId", "rootId", "name", "deviceKey", "_diskKey"].forEach(function (_0x379620) {
        if (Object.prototype.hasOwnProperty.call(_0x511bf9, _0x379620)) {
          _0x2af2b6[_0x379620] = _0x511bf9[_0x379620];
        } else if (Object.prototype.hasOwnProperty.call(_0x21146c, _0x379620)) {
          _0x2af2b6[_0x379620] = _0x21146c[_0x379620];
        }
      });
      return _0x2af2b6;
    }
    function _0x466484(_0x55e2b5) {
      var _0x488e9d = !!_0x55e2b5 && !!_0x55e2b5.episodeOnly;
      var _0x347ee7 = !!_0x55e2b5 && !!_0x55e2b5.requireTypedId;
      var _0xbe1cea = !!_0x55e2b5 && !!_0x55e2b5.onlyIdentityOrArt;
      var _0x39cc7c = !_0x488e9d;
      if (_0x55e2b5 && Object.prototype.hasOwnProperty.call(_0x55e2b5, "applyAlias")) {
        _0x39cc7c = _0x55e2b5.applyAlias !== false;
      }
      var _0x1c87ff = [];
      _0x547ebc.groups.forEach(function (_0x50c078) {
        var _0xf99d7a = _0x4ef852(_0x50c078.draft.tmdbId).replace(/\D/g, "");
        var _0x463efe = _0x589468() && _0x589468().makeTypedIdentity(_0x50c078.draft.type, _0xf99d7a);
        if (_0x347ee7 && !_0x463efe) {
          return;
        }
        if (_0x488e9d) {
          if (_0x44c633(_0x50c078.draft.type) !== "tv") {
            return;
          }
          if (!_0xf99d7a) {
            return;
          }
        }
        var _0x2e52c9 = !!_0x463efe && _0x4ef852(_0x50c078.contentId) !== _0x463efe.contentId;
        var _0x435d3a = (_0x50c078.selectedSeason == null ? null : Number(_0x50c078.selectedSeason)) !== (_0x50c078.originalSelectedSeason == null ? null : Number(_0x50c078.originalSelectedSeason));
        var _0x58930e = _0x435d3a || (_0x50c078.rows || []).some(function (_0x727716) {
          return !!_0x727716.episodeExplicit;
        }) || _0x4ef852(_0x50c078.poster) !== _0x4ef852(_0x50c078.originalPoster) || _0x4ef852(_0x50c078.seriesPoster) !== _0x4ef852(_0x50c078.originalSeriesPoster) || _0x4ef852(_0x50c078.backdrop) !== _0x4ef852(_0x50c078.originalBackdrop);
        if (_0xbe1cea && !_0x2e52c9 && !_0x58930e) {
          return;
        }
        var _0x2082b8 = _0x50c078.rows.filter(function (_0x3a1b77) {
          if (!_0x3a1b77.selected) {
            return false;
          }
          if (_0x488e9d) {
            if (!_0x3a1b77.episodeExplicit) {
              return false;
            }
            return _0x3a1b77.status !== "blocked" && _0x3a1b77.status !== "conflict" && _0x3a1b77.status !== "excluded";
          }
          return _0x3a1b77.status === "ready" || _0x3a1b77.status === "identity-only";
        });
        if (!_0x2082b8.length) {
          return;
        }
        var _0xe17a4a = Object.create(null);
        var _0x148f58 = Object.create(null);
        var _0xea76f0 = Object.create(null);
        var _0x2115dd = Object.create(null);
        var _0x4d7dd5 = Object.create(null);
        var _0x1edc45 = _0x50c078.selectedSeason ? _0x50c078.poster || "" : _0x50c078.originalSelectedSeason ? "" : null;
        _0x2082b8.forEach(function (_0x467db2) {
          if (_0x467db2.episodeExplicit) {
            _0xe17a4a[_0x467db2.fileKey] = _0x467db2.episodeSpec;
            var _0x5aa28e = {
              episodeStill: _0x467db2.episodeStill || "",
              episodeName: _0x467db2.episodeName || "",
              episodeOverview: _0x467db2.episodeOverview || ""
            };
            if (_0x1edc45 !== null) {
              _0x5aa28e.seasonPoster = _0x1edc45;
            }
            _0x148f58[_0x467db2.fileKey] = _0x5aa28e;
          } else if (_0x1edc45 !== null) {
            _0x148f58[_0x467db2.fileKey] = {
              seasonPoster: _0x1edc45
            };
          }
          _0xea76f0[_0x467db2.fileKey] = _0x467db2.quality.slice();
          if (_0x467db2.part) {
            _0x2115dd[_0x467db2.fileKey] = _0x467db2.part;
          }
          _0x4d7dd5[_0x467db2.fileKey] = _0x45f63d(_0x467db2);
        });
        _0x1c87ff.push({
          type: _0x50c078.draft.type,
          tmdbId: _0x50c078.draft.tmdbId,
          title: _0x50c078.draft.title,
          aliasTitle: _0x50c078.draft.title,
          year: _0x50c078.draft.year,
          poster: _0x4ef852(_0x50c078.seriesPoster || (!_0x50c078.selectedSeason ? _0x50c078.poster : "")),
          backdrop: _0x4ef852(_0x50c078.backdrop),
          fileKeys: _0x2082b8.map(function (_0x5bb4ab) {
            return _0x5bb4ab.fileKey;
          }),
          rulePreset: _0x50c078.rulePreset,
          customTemplate: _0x4b554f(_0x547ebc, _0x50c078),
          episodeSpecs: _0xe17a4a,
          episodeMetadata: _0x148f58,
          qualityByFile: _0xea76f0,
          partByFile: _0x2115dd,
          fileGuards: _0x4d7dd5,
          applyAlias: _0x39cc7c,
          provenance: "directory-batch-editor-v2"
        });
      });
      return _0x1c87ff;
    }
    function _0x42e807() {
      var _0x4104aa = [];
      _0x547ebc.groups.forEach(function (_0xe5e7e3) {
        _0xe5e7e3.rows.forEach(function (_0x23e0be) {
          if (!_0x23e0be.selected || _0x23e0be.status !== "ready" || !_0x23e0be.next) {
            return;
          }
          _0x4104aa.push({
            fileKey: _0x23e0be.fileKey,
            sourceId: _0x23e0be.file.sourceId || _0x23e0be.source.sourceId || "",
            sourceKey: _0x23e0be.sourceKey,
            cloudType: _0x23e0be.cloudType,
            parentPath: _0x23e0be.parentPath,
            path: _0x23e0be.path,
            alias: _0x23e0be.next,
            searchTitle: _0xe5e7e3.draft.title,
            searchYear: _0xe5e7e3.draft.year,
            searchType: _0xe5e7e3.draft.type,
            fileGuard: _0x45f63d(_0x23e0be)
          });
        });
      });
      return _0x4104aa;
    }
    async function _0x4d7452() {
      _0x41bff4.body.innerHTML = "<div class=\"lcw-br-empty\">正在按当前云盘/本地筛选范围读取全部视频目录…</div>";
      var _0x4cc517 = await _0x24c2cf.queryDirectories(_0x3326d4);
      if (_0x556ea5) {
        return;
      }
      var _0x5a728a = _0x547ebc.operationMode;
      var _0x54e9ae = _0x547ebc.statusFilter;
      _0x547ebc = _0x822e7e(_0x4cc517);
      _0x547ebc.operationMode = _0x5a728a || "rematch";
      _0x547ebc.statusFilter = _0x54e9ae || "all";
      _0x296fd8();
      _0x46bfcb();
      try {
        _0x4182f4 = typeof _0x24c2cf.latestRestorableBatch === "function" ? await _0x24c2cf.latestRestorableBatch() : null;
      } catch (_0x2390ae) {
        _0x4182f4 = null;
      }
      if (!_0x556ea5) {
        _0x41bff4.restore.hidden = !_0x4182f4;
        _0x41bff4.restore.textContent = _0x4182f4 ? "撤销上批 " + Number(_0x4182f4.fileCount || 0) + " 个" : "撤销上批修改";
      }
    }
    _0x41bff4.rulesToggle.addEventListener("click", function () {
      _0x41bff4.rules.hidden = !_0x41bff4.rules.hidden;
      _0x41bff4.rulesToggle.classList.toggle("is-active", !_0x41bff4.rules.hidden);
      _0x2e83ca();
    });
    _0x41bff4.selectAll.addEventListener("click", function () {
      var _0x31a564 = [];
      _0x547ebc.groups.forEach(function (_0x5d8003) {
        _0x5d8003.rows.forEach(function (_0x3cd594) {
          if (_0x3cd594._visible !== false) {
            _0x31a564.push(_0x3cd594);
          }
        });
      });
      var _0x103da0 = _0x31a564.length > 0 && _0x31a564.every(function (_0x51b7dc) {
        return _0x51b7dc.selected;
      });
      _0x31a564.forEach(function (_0x1847fb) {
        _0x508e02(_0x1847fb, !_0x103da0);
      });
      _0x2e83ca();
    });
    _0x41bff4.mode.addEventListener("change", function () {
      _0x547ebc.operationMode = this.value === "confirm" ? "confirm" : "rematch";
      _0x296fd8();
      _0x2e83ca();
    });
    _0x41bff4.statusFilter.addEventListener("change", function () {
      _0x547ebc.statusFilter = this.value || "all";
      _0x2e83ca();
    });
    _0x41bff4.search.addEventListener("input", function () {
      _0x2e83ca();
    });
    _0x41bff4.close.addEventListener("click", _0x3a5c8f);
    _0x41bff4.cancel.addEventListener("click", _0x3a5c8f);
    _0x86e1a5.addEventListener("click", function (_0x3e8f74) {
      if (_0x3e8f74.target === _0x86e1a5) {
        _0x3a5c8f();
        return;
      }
      if (!_0x3e8f74.target.closest(".lcw-br-date") && !_0x3e8f74.target.closest(".lcw-br-cal")) {
        _0x86e1a5.querySelectorAll(".lcw-br-cal.is-open").forEach(function (_0x384350) {
          _0x384350.classList.remove("is-open");
        });
      }
      if (_0x3e8f74.target.closest(".lcw-br-match-dropdown") || _0x3e8f74.target.closest(".lcw-br-ep-dropdown") || _0x3e8f74.target.closest(".lcw-br-mini-pill") || _0x3e8f74.target.closest(".lcw-br-ep-toggle") || _0x3e8f74.target.closest(".lcw-br-match-chevron") || _0x3e8f74.target.closest(".lcw-br-cal") || _0x3e8f74.target.closest(".lcw-br-date")) {
        return;
      }
      _0x1a9715(null);
    });
    _0x41bff4.apply.addEventListener("click", async function () {
      _0x7638f5(_0x547ebc);
      var _0xfb80de = _0x10439f(_0x547ebc);
      if (_0xfb80de) {
        var _0x1b9bdf = _0x6004a5(_0x547ebc);
        if (_0x17beb0(_0x1b9bdf)) {
          _0x547ebc.savedRule = _0x1b9bdf;
        } else {
          _0x2cc90f("命名规则未能写入本地保存，本次仍按当前方案应用", "⚠️");
        }
      }
      if (!_0x547ebc.stats.selected) {
        if (_0xfb80de) {
          _0x2cc90f("已保存命名规则");
          _0x2e83ca();
          return;
        }
        _0x2cc90f("请至少选择一个视频", "⚠️");
        return;
      }
      if (_0x547ebc.stats.blocking) {
        _0x2cc90f("仍有 " + _0x547ebc.stats.blocking + " 项需要修正或取消选择", "⚠️");
        _0x2e83ca();
        return;
      }
      var _0x10f4f7 = _0x547ebc.operationMode === "confirm";
      var _0x2187d2 = _0x10f4f7 ? _0x466484() : [];
      var _0x144865 = _0x10f4f7 ? [] : _0x42e807();
      var _0x1f6563 = _0x10f4f7 ? [] : _0x466484({
        requireTypedId: true,
        onlyIdentityOrArt: true,
        applyAlias: false
      });
      var _0x4dad2f = _0x10f4f7 || _0x1f6563.length ? [] : _0x466484({
        episodeOnly: true
      });
      if (!_0x10f4f7) {
        var _0x101946 = false;
        _0x547ebc.groups.forEach(function (_0x30a76d) {
          if (_0x44c633(_0x30a76d.draft.type) !== "tv") {
            return;
          }
          if (_0x4ef852(_0x30a76d.draft.tmdbId).replace(/\D/g, "")) {
            return;
          }
          _0x30a76d.rows.forEach(function (_0x1af0b8) {
            if (_0x1af0b8.selected && _0x1af0b8.episodeExplicit && _0x1af0b8.status !== "blocked" && _0x1af0b8.status !== "conflict" && _0x1af0b8.status !== "excluded") {
              _0x101946 = true;
            }
          });
        });
        if (_0x101946) {
          _0x2cc90f("请先确认剧集 TMDB 身份后再保存季集", "⚠️");
          _0x2e83ca();
          return;
        }
      }
      if (_0x10f4f7 ? !_0x2187d2.length : !_0x144865.length && !_0x4dad2f.length && !_0x1f6563.length) {
        _0x2cc90f(_0xfb80de ? "已保存命名规则" : "当前没有需要提交的变化", _0xfb80de ? "✅" : "⚠️");
        _0x2e83ca();
        return;
      }
      var _0x49b02f = _0x10f4f7 ? "正在确认 TMDB 身份…" : _0x1f6563.length && _0x144865.length ? "正在保存刮削身份、海报并写入别名…" : _0x1f6563.length ? "正在保存刮削身份与海报…" : _0x4dad2f.length && !_0x144865.length ? "正在保存季集映射…" : _0x4dad2f.length ? "正在保存季集映射并写入别名…" : "正在写入别名并排队重匹配…";
      _0x135f8e(true, _0x49b02f);
      try {
        var _0x4e0eb1 = null;
        var _0x4eb315 = null;
        if (_0x10f4f7) {
          _0x4e0eb1 = await _0x24c2cf.applyBatch({
            edits: _0x2187d2,
            provenance: "directory-batch-editor-v2"
          });
          if (!_0x4e0eb1 || !_0x4e0eb1.ok) {
            throw new Error(_0x4e0eb1 && _0x4e0eb1.error || "unknown");
          }
          _0x2cc90f("已确认 " + _0x4e0eb1.files + " 个视频的 TMDB 身份；真实文件未改");
        } else {
          if (_0x1f6563.length) {
            _0x4e0eb1 = await _0x24c2cf.applyBatch({
              edits: _0x1f6563,
              provenance: "directory-batch-editor-v2"
            });
            if (!_0x4e0eb1 || !_0x4e0eb1.ok) {
              throw new Error(_0x4e0eb1 && _0x4e0eb1.error || "unknown");
            }
          } else if (_0x4dad2f.length) {
            _0x4e0eb1 = await _0x24c2cf.applyBatch({
              edits: _0x4dad2f,
              provenance: "directory-batch-editor-v2"
            });
            if (!_0x4e0eb1 || !_0x4e0eb1.ok) {
              throw new Error(_0x4e0eb1 && _0x4e0eb1.error || "unknown");
            }
          }
          if (_0x144865.length) {
            _0x4eb315 = await _0x24c2cf.applyAliasChanges({
              entries: _0x144865,
              provenance: "directory-alias-rematch-v1"
            });
            if (!_0x4eb315 || !_0x4eb315.ok) {
              throw new Error(_0x4eb315 && _0x4eb315.error || "unknown");
            }
          }
          if (_0x1f6563.length && _0x4eb315) {
            _0x2cc90f("已保存 " + _0x4e0eb1.files + " 个视频的刮削身份与海报，并更新 " + _0x4eb315.aliases + " 个元数据别名；真实文件未改");
          } else if (_0x1f6563.length) {
            _0x2cc90f("已保存 " + _0x4e0eb1.files + " 个视频的刮削身份与海报；真实文件未改");
          } else if (_0x4e0eb1 && _0x4eb315) {
            _0x2cc90f("已保存 " + _0x4e0eb1.files + " 个视频的季集映射，并更新 " + _0x4eb315.aliases + " 个元数据别名；真实文件未改");
          } else if (_0x4e0eb1) {
            _0x2cc90f("已保存 " + _0x4e0eb1.files + " 个视频的季集映射；真实文件未改");
          } else {
            _0x2cc90f("已更新 " + _0x4eb315.aliases + " 个元数据别名，" + Number(_0x4eb315.queued || 0) + " 个视频已进入重新匹配；真实文件未改");
          }
        }
        if (_0x2bc2d1 && typeof _0x2bc2d1.onCommitted === "function") {
          await _0x2bc2d1.onCommitted(_0x4e0eb1 || _0x4eb315);
        }
        await _0x4d7452();
      } catch (_0x176dbe) {
        _0x2cc90f("批量修改失败：" + _0x4a9ef3(_0x176dbe && _0x176dbe.message), "❌");
      } finally {
        if (!_0x556ea5) {
          _0x135f8e(false);
        }
      }
    });
    _0x41bff4.restore.addEventListener("click", function () {
      if (!_0x4182f4 || _0x99a0ec) {
        return;
      }
      if (_0x41bff4.restore.dataset.confirm !== "1") {
        _0x41bff4.restore.dataset.confirm = "1";
        _0x41bff4.restore.textContent = "确认撤销 " + Number(_0x4182f4.fileCount || 0) + " 个？";
        setTimeout(function () {
          if (!_0x556ea5 && _0x41bff4.restore.dataset.confirm === "1") {
            _0x41bff4.restore.dataset.confirm = "";
            _0x41bff4.restore.textContent = "撤销上批 " + Number(_0x4182f4.fileCount || 0) + " 个";
          }
        }, 4000);
        return;
      }
      _0x41bff4.restore.dataset.confirm = "";
      (async function () {
        _0x135f8e(true, "正在撤销…");
        try {
          var _0x196b27 = await _0x24c2cf.undoBatch(_0x4182f4.batchId);
          if (!_0x196b27 || !_0x196b27.ok) {
            throw new Error(_0x196b27 && _0x196b27.error || "unknown");
          }
          _0x2cc90f("已原子恢复 " + _0x196b27.files + " 个视频的批次前状态");
          if (_0x2bc2d1 && typeof _0x2bc2d1.onRestored === "function") {
            await _0x2bc2d1.onRestored(_0x196b27);
          }
          await _0x4d7452();
        } catch (_0x900c05) {
          _0x2cc90f("撤销失败：" + _0x4a9ef3(_0x900c05 && _0x900c05.message), "❌");
        } finally {
          if (!_0x556ea5) {
            _0x135f8e(false);
          }
        }
      })();
    });
    try {
      await _0x4d7452();
    } catch (_0x154106) {
      if (!_0x556ea5) {
        _0x41bff4.body.textContent = "";
        _0x41bff4.body.appendChild(_0x1e1a57("div", "lcw-br-empty", "读取目录失败：" + _0x4a9ef3(_0x154106 && _0x154106.message)));
        _0x41bff4.stats.textContent = "未加载";
      }
    }
  }
  _0x1f2307.PolarisLibraryEditorUI = {
    _loaded: true,
    open: _0x23a711,
    makePlan: _0x822e7e,
    recomputePlan: _0x7638f5,
    composeAlias: _0x22f77e,
    extractQuality: _0x4b9695
  };
})(typeof window !== "undefined" ? window : null);