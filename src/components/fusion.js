window.SP = window.SP || {};

(function () {
  'use strict';

  var _fusionResizeObserver = null;
  var _activeInstance = null;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderIconSafe(iconKey, size) {
    if (window.SP && typeof window.SP.renderIcon === 'function') {
      return window.SP.renderIcon(iconKey || 'shield', size || 22);
    }
    return '';
  }

  function getFusionData(fusionDataOrState) {
    if (fusionDataOrState && fusionDataOrState.tiers) {
      return fusionDataOrState;
    }
    if (fusionDataOrState && fusionDataOrState.fusionData) {
      return fusionDataOrState.fusionData;
    }
    return window.SP.FUSION_DATA || null;
  }

  function buildFusionIndex(fusionData) {
    var fd = getFusionData(fusionData);
    var nodeById = {};
    var slidesByKind = {
      model: [],
      tierFoundation: [],
      group: [],
      item: []
    };

    if (!fd) {
      return {
        data: null,
        nodeById: nodeById,
        slidesByKind: slidesByKind,
        allSlides: []
      };
    }

    var models = Array.isArray(fd.managementModels) ? fd.managementModels : [];
    var i, t, g, k;
    for (i = 0; i < models.length; i++) {
      if (models[i] && models[i].id) {
        nodeById[models[i].id] = models[i];
        slidesByKind.model.push(models[i].id);
      }
    }

    var tiers = Array.isArray(fd.tiers) ? fd.tiers : [];
    for (t = 0; t < tiers.length; t++) {
      var tier = tiers[t];
      if (!tier || !tier.id) continue;
      nodeById[tier.id] = tier;
      slidesByKind.tierFoundation.push(tier.id);

      var groups = Array.isArray(tier.groups) ? tier.groups : [];
      for (g = 0; g < groups.length; g++) {
        var grp = groups[g];
        if (!grp || !grp.id) continue;
        nodeById[grp.id] = grp;
        slidesByKind.group.push(grp.id);

        var items = Array.isArray(grp.items) ? grp.items : [];
        for (k = 0; k < items.length; k++) {
          var item = items[k];
          if (!item || !item.id) continue;
          nodeById[item.id] = item;
          slidesByKind.item.push(item.id);
        }
      }
    }

    if (fd.foundation && fd.foundation.id) {
      nodeById[fd.foundation.id] = fd.foundation;
      slidesByKind.tierFoundation.push(fd.foundation.id);
    }

    if (fd.nodesById) {
      var keys = Object.keys(fd.nodesById);
      for (i = 0; i < keys.length; i++) {
        if (!nodeById[keys[i]]) {
          nodeById[keys[i]] = fd.nodesById[keys[i]];
        }
      }
    }

    var allSlides = Array.isArray(fd.slideIds) && fd.slideIds.length
      ? fd.slideIds.slice()
      : slidesByKind.model.concat(slidesByKind.tierFoundation, slidesByKind.group, slidesByKind.item);

    return {
      data: fd,
      nodeById: nodeById,
      slidesByKind: slidesByKind,
      allSlides: allSlides
    };
  }

  function findNodeById(id, fusionData) {
    if (!id) return null;
    var fd = getFusionData(fusionData);
    if (!fd) return null;
    if (fd.nodesById && fd.nodesById[id]) return fd.nodesById[id];
    if (fd.nodeById && fd.nodeById[id]) return fd.nodeById[id];
    var idx = buildFusionIndex(fd);
    return idx.nodeById[id] || null;
  }

  function getKindSlideList(node, index) {
    if (!node || !index) return [];
    if (node.kind === 'model') return index.slidesByKind.model;
    if (node.kind === 'tier' || node.kind === 'foundation') return index.slidesByKind.tierFoundation;
    if (node.kind === 'group') return index.slidesByKind.group;
    if (node.kind === 'item') return index.slidesByKind.item;
    return index.allSlides;
  }

  function getSteppedNodeId(currentId, delta, fusionData) {
    if (!currentId) return null;
    var index = buildFusionIndex(fusionData);
    var node = index.nodeById[currentId];
    if (!node) return null;
    var list = getKindSlideList(node, index);
    if (!list.length) return null;
    var curIdx = list.indexOf(currentId);
    var baseIdx = curIdx === -1 ? 0 : curIdx;
    var step = typeof delta === 'number' ? delta : 1;
    var nextIdx = (baseIdx + step + list.length) % list.length;
    return list[nextIdx];
  }

  function getTierAccentColor(node) {
    if (node && node.accentColor) return node.accentColor;
    if (!node) return '#005BC8';
    if (node.tierOrder === 1) return '#1334E6';
    if (node.tierOrder === 2) return '#5B16F5';
    if (node.tierOrder === 3) return '#007CEB';
    if (node.tierOrder === 4) return '#0D9488';
    return '#005BC8';
  }

  function getKindLabel(kind) {
    if (kind === 'model') return 'Mô hình vận hành';
    if (kind === 'tier') return 'Tầng kiến trúc';
    if (kind === 'group') return 'Nhóm năng lực';
    if (kind === 'foundation') return 'Nền tảng lõi';
    return 'Thành phần';
  }

  function nodeMatchesFilter(node, filterModelId) {
    if (!filterModelId) return true;
    if (!node) return false;
    var models = Array.isArray(node.managementModels) ? node.managementModels : null;
    if (!models || !models.length) return true;
    return models.indexOf(filterModelId) !== -1;
  }

  function buildSparklesSvg() {
    return (
      '<svg class="sp-fusion-sparkles" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M10.5 3.5 Q11.8 11.2 19.5 12.5 Q11.8 13.8 10.5 21.5 Q9.2 13.8 1.5 12.5 Q9.2 11.2 10.5 3.5 Z"/>' +
        '<path d="M22 2 Q22.7 5.8 26.5 6.5 Q22.7 7.2 22 11 Q21.3 7.2 17.5 6.5 Q21.3 5.8 22 2 Z"/>' +
      '</svg>'
    );
  }

  var PRIMARY_PRODUCT_BY_FUSION_ID = {
    'srv-mdr': 'sophos-mdr',
    'srv-vulnerability-management': 'sophos-managed-risk',
    'ctrl-endpoint': 'sophos-endpoint',
    'ctrl-firewall': 'sophos-firewall',
    'ctrl-identity': 'sophos-itdr',
    'ctrl-email': 'sophos-email',
    'ctrl-access': 'sophos-workspace-protection',
    'secops-edr': 'sophos-edr',
    'secops-xdr': 'sophos-xdr',
    'secops-siem': 'sophos-next-gen-siem',
    'secops-itdr': 'sophos-itdr',
    'secops-ndr': 'sophos-ndr'
  };

  function resolvePrimaryProduct(node, state) {
    if (!node) return null;
    var pid = PRIMARY_PRODUCT_BY_FUSION_ID[node.id];
    if (!pid) return null;
    var products = (state && Array.isArray(state.products)) ? state.products : [];
    for (var i = 0; i < products.length; i++) {
      if (products[i] && products[i].id === pid) return products[i];
    }
    return null;
  }

  function resolveFusionNodesByIds(ids, index) {
    if (!Array.isArray(ids) || !ids.length || !index || !index.nodeById) return [];
    var list = [];
    for (var i = 0; i < ids.length; i++) {
      var n = index.nodeById[ids[i]];
      if (n) list.push(n);
    }
    return list;
  }

  function getFusionConsultData(node, state) {
    var primaryProd = resolvePrimaryProduct(node, state);
    var cp = (primaryProd && primaryProd.consultPitch && typeof primaryProd.consultPitch === 'object')
      ? primaryProd.consultPitch
      : ((node && node.consultPitch && typeof node.consultPitch === 'object') ? node.consultPitch : null);
    var details = (node && node.details && typeof node.details === 'object') ? node.details : {};
    var fallbackHighlights = Array.isArray(node && node.highlights) ? node.highlights.slice(0, 3) : [];
    var coreCapabilities = (cp && Array.isArray(cp.coreCapabilities)) ? cp.coreCapabilities : [];
    var coreChips = (cp && Array.isArray(cp.coreChips) && cp.coreChips.length > 0)
      ? cp.coreChips
      : coreCapabilities.map(function (c) { return c && c.name ? c.name : ''; }).filter(Boolean);
    var addonChips = (cp && Array.isArray(cp.addonChips)) ? cp.addonChips : [];
    var standoutFeatures = (cp && Array.isArray(cp.standoutFeatures)) ? cp.standoutFeatures : [];
    var standoutTiles = (cp && Array.isArray(cp.standoutTiles)) ? cp.standoutTiles : [];
    var tierLadder = (cp && Array.isArray(cp.tierLadder)) ? cp.tierLadder : [];
    var kpiStrip = (cp && Array.isArray(cp.kpiStrip)) ? cp.kpiStrip : [];
    var isVisualBento = Boolean(cp && cp.layout === 'visual-bento' && standoutTiles.length > 0);

    return {
      primaryProduct: primaryProd,
      layout: (cp && cp.layout) || '',
      isVisualBento: isVisualBento,
      badgeLabel: (cp && cp.badgeLabel) || '',
      coreSectionLabel: (cp && cp.coreSectionLabel) || 'Nền tảng cốt lõi',
      standoutSectionLabel: (cp && cp.standoutSectionLabel) || 'Điểm nổi trội Sophos',
      coreCapabilities: coreCapabilities,
      coreChips: coreChips,
      addonChips: addonChips,
      standoutFeatures: standoutFeatures,
      standoutTiles: standoutTiles,
      tierLadder: tierLadder,
      kpiStrip: kpiStrip,
      hasLayeredPitch: !isVisualBento && coreCapabilities.length > 0 && standoutFeatures.length > 0,
      problemSolved: (cp && cp.problemSolved) || (node && (node.headline || node.shortSummary)) || '',
      bestFor: (cp && cp.bestFor) || details.managementRelevance || '',
      pricingSummary: (cp && cp.pricingSummary) || details.licensingOrScope || (node && node.officialRef) || '',
      keyHighlights: (cp && Array.isArray(cp.keyHighlights) && cp.keyHighlights.length)
        ? cp.keyHighlights.slice(0, 3)
        : fallbackHighlights,
      quickLinks: (cp && cp.quickLinks && typeof cp.quickLinks === 'object') ? cp.quickLinks : null
    };
  }

  function buildFusionTierLadderHtml(ladder, interactive) {
    if (!Array.isArray(ladder) || !ladder.length) return '';
    var hasIncluded = ladder.some(function (s) { return s && s.state === 'included'; });
    var stepsHtml = ladder.map(function (step, idx) {
      var st = step.state || 'next';
      var prefix = st === 'included' ? '✓ ' : (st === 'current' ? '● ' : '');
      var sep = idx > 0 ? '<span class="sp-tier-arrow" aria-hidden="true">›</span>' : '';
      var cls = 'sp-tier-step is-' + st;
      if (interactive && st !== 'current' && step.fusionId) {
        return (
          sep +
          '<button type="button" class="' + cls + ' is-clickable" data-spotlight-fusion="' + escapeHtml(step.fusionId) + '">' +
            prefix + escapeHtml(step.label) +
          '</button>'
        );
      }
      return sep + '<span class="' + cls + '">' + prefix + escapeHtml(step.label) + '</span>';
    }).join('');
    return (
      '<div class="sp-tier-ladder' + (hasIncluded ? ' has-included' : '') + '">' +
        '<div class="sp-tier-ladder-track">' + stepsHtml + '</div>' +
      '</div>'
    );
  }

  function buildFusionKpiStripHtml(kpiStrip) {
    if (!Array.isArray(kpiStrip) || !kpiStrip.length) return '';
    return (
      '<div class="sp-visual-kpi-strip">' +
        kpiStrip.map(function (k) {
          return (
            '<div class="sp-visual-kpi-card">' +
              '<strong class="sp-visual-kpi-val">' + escapeHtml(k.value) + '</strong>' +
              '<span class="sp-visual-kpi-lbl">' + escapeHtml(k.label) + '</span>' +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  function buildFusionCoreSectionHtml(consult) {
    if (!consult.coreChips.length && !consult.addonChips.length) return '';
    var coreHtml = consult.coreChips.map(function (chip) {
      var isIncChip = chip.indexOf('✓') === 0;
      return '<span class="sp-pop-core-chip' + (isIncChip ? ' is-included-chip' : '') + '">' + escapeHtml(chip) + '</span>';
    }).join('');
    var addonHtml = consult.addonChips.map(function (chip) {
      return '<span class="sp-pop-addon-chip">' + escapeHtml(chip) + '</span>';
    }).join('');
    return (
      '<div class="sp-pop-section">' +
        '<div class="sp-pop-section-label">' + escapeHtml(consult.coreSectionLabel) + '</div>' +
        '<div class="sp-pop-core-chips">' + coreHtml + addonHtml + '</div>' +
      '</div>'
    );
  }

  function buildFusionTileGridHtml(tiles, limit, iconSize) {
    if (!Array.isArray(tiles) || !tiles.length) return '';
    var slice = limit ? tiles.slice(0, limit) : tiles;
    var sz = iconSize || 16;
    return (
      '<div class="sp-visual-tile-grid">' +
        slice.map(function (t) {
          return (
            '<div class="sp-visual-tile">' +
              '<span class="sp-visual-tile-icon">' + renderIconSafe(t.icon || 'shield', sz) + '</span>' +
              '<span class="sp-visual-tile-text">' +
                '<strong class="sp-visual-tile-title">' + escapeHtml(t.title) + '</strong>' +
                (t.sub ? '<span class="sp-visual-tile-sub">' + escapeHtml(t.sub) + '</span>' : '') +
              '</span>' +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  function buildFusionQuickActionsHtml(consult, variant) {
    var ql = consult && consult.quickLinks;
    if (!ql) return '';
    var btnCls = variant === 'inspector' ? 'sp-inspector-btn sp-inspector-btn--quick' : 'sp-spotlight-quick-btn';
    var btns = [];
    if (ql.licensing) {
      btns.push(
        '<button type="button" class="' + btnCls + '" data-quick-tab="licensing" data-quick-pillar="' +
        escapeHtml(ql.licensing.pillar || 'secops') + '" data-quick-tier="' +
        escapeHtml(ql.licensing.tierIdx != null ? ql.licensing.tierIdx : 0) + '">' +
        escapeHtml(ql.licensing.label || 'Xem Licensing (Tab 3)') + ' ↗</button>'
      );
    }
    if (ql.compare) {
      btns.push(
        '<button type="button" class="' + btnCls + '" data-quick-tab="compare" data-quick-subview="' +
        escapeHtml(ql.compare.subView || 'matrix') + '">' +
        escapeHtml(ql.compare.label || 'So sánh (Tab 4)') + ' ↗</button>'
      );
    }
    if (ql.bom) {
      btns.push(
        '<button type="button" class="' + btnCls + '" data-quick-tab="bom">' +
        escapeHtml(ql.bom.label || 'Lập BOM (Tab 6)') + ' ↗</button>'
      );
    }
    if (!btns.length) return '';
    if (variant === 'inspector') {
      return btns.slice(0, 2).join('');
    }
    return (
      '<div class="sp-spotlight-quick-actions" role="group" aria-label="Chuyển nhanh bước tư vấn">' +
      btns.join('') +
      '</div>'
    );
  }

  function buildStatusTextHtml(node, isPinned, index) {
    if (!node) return '';
    var prefix = isPinned ? 'Đang ghim:' : 'Đang xem:';
    var includedNodes = resolveFusionNodesByIds(node.includedFusionIds, index);
    var prereqNodes = resolveFusionNodesByIds(node.requiresFusionIds, index);

    var parts = [
      '<span class="sp-status-item">' +
        '<span class="sp-status-dot" style="background:' + escapeHtml(getTierAccentColor(node)) + '"></span>' +
        prefix + ' <strong>' + escapeHtml(node.enName) + '</strong>' +
        (includedNodes.length === 0 && prereqNodes.length === 0 && node.viTitle
          ? ' — ' + escapeHtml(node.viTitle)
          : '') +
      '</span>'
    ];

    if (includedNodes.length > 0) {
      var incLabels = includedNodes.map(function (n) {
        return n.enName === '500+ Third Party Integrations' ? '500+ Tích hợp'
          : (n.enName === 'UNIFIED CONTEXT LAKE' ? 'Context Lake' : n.enName);
      });
      parts.push(
        '<span class="sp-status-item sp-status-item--included">' +
          '<span class="sp-status-dot sp-status-dot--included"></span>' +
          'Đã bao gồm: <strong>' + escapeHtml(incLabels.join(', ')) + '</strong>' +
        '</span>'
      );
    }

    if (prereqNodes.length > 0) {
      var reqLabels = prereqNodes.map(function (n) { return n.enName; });
      parts.push(
        '<span class="sp-status-item">' +
          '<span class="sp-status-dot sp-status-dot--prereq"></span>' +
          'Cần có trước: <strong>' + escapeHtml(reqLabels.join(', ')) + '</strong>' +
        '</span>'
      );
    }

    return '<div class="sp-status-legend">' + parts.join('') + '</div>';
  }

  function buildFallbackSectionsHtml(node) {
    var highlights = Array.isArray(node.highlights) ? node.highlights : [];
    var details = node.details && typeof node.details === 'object' ? node.details : {};
    var html =
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">01</span> Tổng quan</h3>' +
        (node.shortSummary ? '<p class="sp-drawer-summary">' + escapeHtml(node.shortSummary) + '</p>' : '') +
        (node.headline ? '<div class="sp-drawer-headline-box">“' + escapeHtml(node.headline) + '”</div>' : '') +
      '</section>';

    if (highlights.length) {
      html +=
        '<section class="sp-drawer-section">' +
          '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">02</span> Năng lực cốt lõi</h3>' +
          '<ol class="sp-strength-list">' +
            highlights.map(function (pt, idx) {
              return '<li class="sp-strength-item"><span class="sp-strength-num">' + (idx + 1) + '</span><span class="sp-strength-text">' + escapeHtml(pt) + '</span></li>';
            }).join('') +
          '</ol>' +
        '</section>';
    }

    if (details.licensingOrScope) {
      html +=
        '<section class="sp-drawer-section">' +
          '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">03</span> Phạm vi &amp; Cấp phép</h3>' +
          '<p class="sp-drawer-summary">' + escapeHtml(details.licensingOrScope) + '</p>' +
        '</section>';
    }

    return html;
  }

  function buildInspectorOverviewHtml(fd, index) {
    var overview = (fd && fd.overview) || {};
    var metrics = Array.isArray(overview.metrics) ? overview.metrics : [
      { value: '625.000+', label: 'Tổ chức sử dụng' },
      { value: '500+', label: 'Tích hợp bên thứ ba' },
      { value: '~52%', label: 'Vụ việc AI tự xử lý' },
      { value: '~89 giây', label: 'Thời gian AI xử lý (TB)' }
    ];
    var models = Array.isArray(fd && fd.managementModels) ? fd.managementModels : [];
    var tiers = Array.isArray(fd && fd.tiers) ? fd.tiers : [];
    var foundation = fd && fd.foundation ? fd.foundation : null;

    var modelsHtml = models.map(function (m) {
      return (
        '<button type="button" class="sp-fusion-model-pill" data-overview-fusion="' + escapeHtml(m.id) + '">' +
          escapeHtml(m.enName) +
        '</button>'
      );
    }).join('');

    var tierListHtml = tiers.map(function (tier, idx) {
      return (
        '<button type="button" class="sp-inspector-layer-btn" data-overview-fusion="' + escapeHtml(tier.id) + '">' +
          '<span class="sp-inspector-layer-head">' +
            '<span class="sp-inspector-layer-num">' + (idx + 1) + '</span>' +
            '<span>' + escapeHtml(tier.enName) + '</span>' +
          '</span>' +
          '<span class="sp-inspector-layer-desc">' + escapeHtml(tier.shortSummary || '') + '</span>' +
        '</button>'
      );
    }).join('');

    if (foundation) {
      tierListHtml += (
        '<button type="button" class="sp-inspector-layer-btn" data-overview-fusion="' + escapeHtml(foundation.id) + '">' +
          '<span class="sp-inspector-layer-head">' +
            '<span class="sp-inspector-layer-num">AI</span>' +
            '<span>' + escapeHtml(foundation.enName) + '</span>' +
          '</span>' +
          '<span class="sp-inspector-layer-desc">' + escapeHtml(foundation.shortSummary || '') + '</span>' +
        '</button>'
      );
    }

    var totalItems = index && index.slidesByKind ? index.slidesByKind.item.length : 31;

    return (
      '<div class="sp-inspector-header">' +
        '<div class="sp-inspector-badges">' +
          '<span class="sp-inspector-state-badge is-overview">' + escapeHtml(overview.badge || 'KIẾN TRÚC SOPHOS FUSION') + '</span>' +
          '<span class="sp-powered-badge">4 tầng · ' + escapeHtml(totalItems) + ' thành phần</span>' +
        '</div>' +
        '<h3 class="sp-inspector-title">' + escapeHtml(overview.viTitle || 'Hệ thống phòng thủ an ninh mạng AI-native hợp nhất') + '</h3>' +
        '<p class="sp-inspector-subtitle">' + escapeHtml(overview.summary || '') + '</p>' +
      '</div>' +
      '<div class="sp-inspector-body">' +
        '<div class="sp-inspector-metrics">' +
          metrics.map(function (m) {
            return (
              '<div class="sp-inspector-metric-card">' +
                '<span class="sp-inspector-metric-val">' + escapeHtml(m.value) + '</span>' +
                '<span class="sp-inspector-metric-lbl">' + escapeHtml(m.label) + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
        '<h4 class="sp-inspector-subhead">3 mô hình vận hành</h4>' +
        '<div class="sp-fusion-overview-models">' + modelsHtml + '</div>' +
        '<h4 class="sp-inspector-subhead">4 tầng &amp; nền tảng AI-Native</h4>' +
        '<div class="sp-inspector-layer-list">' + tierListHtml + '</div>' +
        '<div class="sp-inspector-guide">' +
          escapeHtml(overview.guide || 'Rê chuột vào từng tầng, nhóm hoặc thành phần trên sơ đồ để xem nhanh • Nhấn để ghim chi tiết.') +
        '</div>' +
      '</div>'
    );
  }

  function buildInspectorNodeHtml(node, isPinned, state) {
    var accent = getTierAccentColor(node);
    var iconMarkup = renderIconSafe(node.iconKey, 24);
    var sectionsHtml = (window.SP.Drawer && typeof window.SP.Drawer.buildFusionSectionsHtml === 'function')
      ? window.SP.Drawer.buildFusionSectionsHtml(node, state)
      : buildFallbackSectionsHtml(node);

    var stateBadge = isPinned
      ? '<span class="sp-inspector-state-badge is-pinned">Đã ghim</span>'
      : '<span class="sp-inspector-state-badge is-preview">Xem trước khi rê chuột</span>';

    var actionsHtml = isPinned
      ? '<button type="button" class="sp-inspector-btn" data-inspector-action="unpin">× Bỏ ghim</button>'
      : '<button type="button" class="sp-inspector-btn is-primary" data-inspector-action="pin-preview">Ghim chi tiết</button>' +
        '<button type="button" class="sp-inspector-btn" data-inspector-action="back-overview">← Tổng quan</button>';
    var quickHtml = buildFusionQuickActionsHtml(getFusionConsultData(node, state), 'inspector');

    return (
      '<div class="sp-inspector-header">' +
        '<div class="sp-inspector-top-row">' +
          '<div class="sp-inspector-identity">' +
            '<div class="sp-inspector-medallion" style="color:' + escapeHtml(accent) + '">' + iconMarkup + '</div>' +
            '<div>' +
              '<div class="sp-inspector-badges">' +
                stateBadge +
                '<span class="sp-powered-badge">' + escapeHtml(node.enName) + '</span>' +
                (node.viBadge ? '<span class="sp-fusion-nature-pill">' + escapeHtml(node.viBadge) + '</span>' : '') +
              '</div>' +
              '<h3 class="sp-inspector-title">' + escapeHtml(node.viTitle || node.enName) + '</h3>' +
              (node.officialRef ? '<p class="sp-fusion-official-ref">' + escapeHtml(node.officialRef) + '</p>' : '') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="sp-inspector-actions">' + actionsHtml + quickHtml + '</div>' +
      '</div>' +
      '<div class="sp-inspector-body">' + sectionsHtml + '</div>'
    );
  }

  function buildHoverPopoverNodeHtml(node, isPresentationView, index, state) {
    var accent = getTierAccentColor(node);
    var iconMarkup = renderIconSafe(node.iconKey, 19);
    var consult = getFusionConsultData(node, state);
    var includedNodes = resolveFusionNodesByIds(node.includedFusionIds, index);
    var prereqNodes = resolveFusionNodesByIds(node.requiresFusionIds, index);

    var includedStripHtml = '';
    if (includedNodes.length > 0) {
      includedStripHtml =
        '<div class="sp-hover-popover-lic is-included">' +
          '<span class="sp-hover-popover-lic-label">✓ Đã bao gồm:</span>' +
          '<span class="sp-hover-popover-included-list">' +
            includedNodes.map(function (incNode) {
              var lbl = incNode.enName === '500+ Third Party Integrations' ? '500+ Tích hợp'
                : (incNode.enName === 'UNIFIED CONTEXT LAKE' ? 'Context Lake' : incNode.enName);
              return '<span class="sp-hover-popover-included-pill">✓ ' + escapeHtml(lbl) + '</span>';
            }).join('') +
          '</span>' +
        '</div>';
    }

    var prereqStripHtml = '';
    if (prereqNodes.length > 0) {
      prereqStripHtml =
        '<div class="sp-hover-popover-lic is-prereq">' +
          '<span class="sp-hover-popover-lic-label">Cần có trước:</span>' +
          '<span class="sp-hover-popover-prereq-list">' +
            prereqNodes.map(function (reqNode) {
              return '<span class="sp-hover-popover-prereq-pill">' + escapeHtml(reqNode.enName) + '</span>';
            }).join('') +
          '</span>' +
        '</div>';
    }

    var bodyHtml = '';
    var hintText = isPresentationView
      ? 'Nhấn để mở thẻ tư vấn &amp; chuyển nhanh (← / →)'
      : 'Nhấn để ghim chi tiết ở bảng bên phải';

    if (consult.isVisualBento) {
      var tileLimit = isPresentationView ? 4 : 2;
      var tileIconSize = isPresentationView ? 18 : 16;
      bodyHtml =
        buildFusionTierLadderHtml(consult.tierLadder, false) +
        (isPresentationView ? buildFusionKpiStripHtml(consult.kpiStrip) : '') +
        buildFusionCoreSectionHtml(consult) +
        prereqStripHtml +
        '<div class="sp-pop-section is-standout">' +
          '<div class="sp-pop-section-label is-standout">★ ' + escapeHtml(consult.standoutSectionLabel) + '</div>' +
          buildFusionTileGridHtml(consult.standoutTiles, tileLimit, tileIconSize) +
        '</div>';
      if (isPresentationView) {
        hintText = 'Nhấn để mở thẻ tư vấn &amp; xem nhanh Tab 3 · 4 · 6';
      }
    } else if (consult.hasLayeredPitch) {
      var standoutSlice = consult.standoutFeatures.slice(0, isPresentationView ? 4 : 3);
      bodyHtml =
        '<div class="sp-pop-section">' +
          '<div class="sp-pop-section-label">' + escapeHtml(consult.coreSectionLabel) + '</div>' +
          '<div class="sp-pop-core-chips">' +
            consult.coreChips.map(function (chip) {
              return '<span class="sp-pop-core-chip">' + escapeHtml(chip) + '</span>';
            }).join('') +
          '</div>' +
        '</div>' +
        includedStripHtml +
        prereqStripHtml +
        '<div class="sp-pop-section is-standout">' +
          '<div class="sp-pop-section-label is-standout">★ ' + escapeHtml(consult.standoutSectionLabel) + '</div>' +
          '<ul class="sp-pop-standout-list">' +
            standoutSlice.map(function (sf) {
              return (
                '<li class="sp-pop-standout-item">' +
                  '<strong>' + escapeHtml(sf.title) + ':</strong> ' +
                  '<span>' + escapeHtml(sf.detail) + '</span>' +
                '</li>'
              );
            }).join('') +
          '</ul>' +
        '</div>';
      if (isPresentationView) {
        hintText = 'Nhấn để xem chi tiết đầy đủ &amp; so sánh gói XGS';
      }
    } else {
      var consultRowsHtml = '<div class="sp-hover-popover-consult">';
      if (isPresentationView && consult.bestFor) {
        consultRowsHtml +=
          '<div class="sp-hover-popover-kv">' +
            '<span class="sp-hover-popover-kv-k">Phù hợp:</span>' +
            '<span class="sp-hover-popover-kv-v">' + escapeHtml(consult.bestFor) + '</span>' +
          '</div>';
      }
      if (consult.pricingSummary) {
        consultRowsHtml +=
          '<div class="sp-hover-popover-kv">' +
            '<span class="sp-hover-popover-kv-k">' + (consult.primaryProduct ? 'Tính phí:' : 'Phạm vi:') + '</span>' +
            '<span class="sp-hover-popover-kv-v">' + escapeHtml(consult.pricingSummary) + '</span>' +
          '</div>';
      }
      consultRowsHtml += '</div>';

      bodyHtml =
        (consult.problemSolved
          ? '<div class="sp-hover-popover-headline" style="border-left-color:' + escapeHtml(accent) + '">' + escapeHtml(consult.problemSolved) + '</div>'
          : '') +
        includedStripHtml +
        prereqStripHtml +
        consultRowsHtml;
    }

    var pillHtml = includedNodes.length > 0
      ? '<span class="sp-inspector-lic-pill is-included">Đã gồm ' + includedNodes.length + ' thành phần</span>'
      : (prereqNodes.length > 0
        ? '<span class="sp-inspector-lic-pill is-addon">Add-on cần nền tảng</span>'
        : (consult.badgeLabel
          ? '<span class="sp-inspector-lic-pill is-hardware">' + escapeHtml(consult.badgeLabel) + '</span>'
          : (node.viBadge ? '<span class="sp-fusion-nature-pill">' + escapeHtml(node.viBadge) + '</span>' : '')));

    return (
      '<div class="sp-hover-popover-accent" style="background:' + escapeHtml(accent) + '"></div>' +
      '<div class="sp-hover-popover-inner' + (!isPresentationView ? ' is-compact-peek' : '') + '" style="--pop-cat-color:' + escapeHtml(accent) + '">' +
        '<div class="sp-hover-popover-head">' +
          '<div class="sp-hover-popover-medallion" style="color:' + escapeHtml(accent) + '">' + iconMarkup + '</div>' +
          '<div class="sp-hover-popover-title-wrap">' +
            '<div class="sp-hover-popover-badges">' +
              '<span class="sp-powered-badge">' + escapeHtml(getKindLabel(node.kind)) + '</span>' +
              pillHtml +
            '</div>' +
            '<h4 class="sp-hover-popover-title">' + escapeHtml(node.enName) + '</h4>' +
          '</div>' +
        '</div>' +
        bodyHtml +
        '<div class="sp-hover-popover-hint">' + hintText + '</div>' +
      '</div>'
    );
  }

  function buildSpotlightModalHtml(node, index, state) {
    if (!node) return '';
    var accent = getTierAccentColor(node);
    var iconMarkup = renderIconSafe(node.iconKey, 24);
    var slideList = getKindSlideList(node, index);
    var curIdx = slideList.indexOf(node.id);
    if (curIdx === -1) curIdx = 0;
    var total = slideList.length || 1;
    var progressPct = Math.round(((curIdx + 1) / total) * 100);
    var consult = getFusionConsultData(node, state);
    var highlights = consult.keyHighlights;
    var includedNodes = resolveFusionNodesByIds(node.includedFusionIds, index);
    var prereqNodes = resolveFusionNodesByIds(node.requiresFusionIds, index);

    var products = (state && Array.isArray(state.products)) ? state.products : [];
    var prodById = {};
    for (var p = 0; p < products.length; p++) {
      if (products[p] && products[p].id) prodById[products[p].id] = products[p];
    }
    var relProds = (Array.isArray(node.relatedProductIds) ? node.relatedProductIds : [])
      .map(function (pid) { return prodById[pid]; })
      .filter(Boolean);

    var includedBlockHtml = '';
    if (includedNodes.length > 0) {
      includedBlockHtml =
        '<div class="sp-spotlight-lic is-included">' +
          '<span class="sp-spotlight-lic-label">✓ Đã bao gồm sẵn trong gói:</span>' +
          '<div class="sp-spotlight-prereq-list">' +
            includedNodes.map(function (incNode) {
              var lbl = incNode.enName === '500+ Third Party Integrations' ? '500+ Tích hợp'
                : (incNode.enName === 'UNIFIED CONTEXT LAKE' ? 'Unified Context Lake' : incNode.enName);
              return (
                '<button type="button" class="sp-spotlight-included-chip" data-spotlight-fusion="' + escapeHtml(incNode.id) + '">' +
                  '✓ ' + escapeHtml(lbl) + ' →' +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</div>';
    }

    var prereqBlockHtml = '';
    if (prereqNodes.length > 0) {
      prereqBlockHtml =
        '<div class="sp-spotlight-lic is-prereq">' +
          '<span class="sp-spotlight-lic-label">Cần có nền tảng trước:</span>' +
          '<div class="sp-spotlight-prereq-list">' +
            prereqNodes.map(function (reqNode) {
              return (
                '<button type="button" class="sp-spotlight-prereq-chip" data-spotlight-fusion="' + escapeHtml(reqNode.id) + '">' +
                  escapeHtml(reqNode.enName) + ' →' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          (consult.pricingSummary ? '<div class="sp-spotlight-lic-sub">Tính phí: ' + escapeHtml(consult.pricingSummary) + '</div>' : '') +
        '</div>';
    }

    var pricingBlockHtml = (!prereqBlockHtml && consult.pricingSummary)
      ? '<div class="sp-spotlight-lic is-standalone">' +
          '<span class="sp-spotlight-lic-label">' + (consult.primaryProduct ? 'Tính phí &amp; Triển khai:' : 'Phạm vi &amp; Cấp phép:') + '</span> ' +
          '<span>' + escapeHtml(consult.pricingSummary) + '</span>' +
        '</div>'
      : '';

    var quickActionsHtml = buildFusionQuickActionsHtml(consult, 'spotlight');

    var spotPillHtml = includedNodes.length > 0
      ? '<span class="sp-inspector-lic-pill is-included">Đã gồm ' + includedNodes.length + ' thành phần</span>'
      : (prereqNodes.length > 0
        ? '<span class="sp-inspector-lic-pill is-addon">Add-on cần nền tảng</span>'
        : (consult.badgeLabel
          ? '<span class="sp-inspector-lic-pill is-hardware">' + escapeHtml(consult.badgeLabel) + '</span>'
          : (node.viBadge ? '<span class="sp-fusion-nature-pill">' + escapeHtml(node.viBadge) + '</span>' : '')));

    var spotBodyInnerHtml = '';
    if (consult.isVisualBento) {
      spotBodyInnerHtml =
        buildFusionTierLadderHtml(consult.tierLadder, true) +
        buildFusionKpiStripHtml(consult.kpiStrip) +
        buildFusionCoreSectionHtml(consult) +
        '<div class="sp-pop-section is-standout">' +
          '<div class="sp-pop-section-label is-standout">★ ' + escapeHtml(consult.standoutSectionLabel) + '</div>' +
          buildFusionTileGridHtml(consult.standoutTiles, 6, 19) +
        '</div>' +
        (consult.tierLadder.length ? '' : includedBlockHtml) +
        prereqBlockHtml +
        pricingBlockHtml;
    } else if (consult.hasLayeredPitch) {
      spotBodyInnerHtml =
        '<div class="sp-spot-section">' +
          '<div class="sp-pop-section-label">' + escapeHtml(consult.coreSectionLabel) + '</div>' +
          '<div class="sp-spot-core-grid">' +
            consult.coreCapabilities.map(function (cap) {
              return (
                '<div class="sp-spot-core-card">' +
                  '<strong class="sp-spot-core-title">' + escapeHtml(cap.name) + '</strong>' +
                  '<p class="sp-spot-core-desc">' + escapeHtml(cap.shortDesc) + '</p>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
        includedBlockHtml +
        '<div class="sp-spot-section is-standout">' +
          '<div class="sp-pop-section-label is-standout">★ ' + escapeHtml(consult.standoutSectionLabel) + '</div>' +
          '<ol class="sp-spotlight-points sp-spotlight-standouts">' +
            consult.standoutFeatures.map(function (sf) {
              return '<li><strong>' + escapeHtml(sf.title) + ':</strong> ' + escapeHtml(sf.detail) + '</li>';
            }).join('') +
          '</ol>' +
        '</div>' +
        prereqBlockHtml +
        pricingBlockHtml;
    } else {
      spotBodyInnerHtml =
        (consult.problemSolved
          ? '<div class="sp-spotlight-headline" style="border-left-color:' + escapeHtml(accent) + '">' + escapeHtml(consult.problemSolved) + '</div>'
          : '') +
        includedBlockHtml +
        (consult.bestFor
          ? '<div class="sp-spotlight-fit-box">' +
              '<span class="sp-spotlight-fit-label">Phù hợp với khách hàng</span>' +
              '<p class="sp-spotlight-summary">' + escapeHtml(consult.bestFor) + '</p>' +
            '</div>'
          : (node.shortSummary ? '<p class="sp-spotlight-summary">' + escapeHtml(node.shortSummary) + '</p>' : '')) +
        (highlights.length
          ? '<ol class="sp-spotlight-points">' +
              highlights.map(function (pt) { return '<li>' + escapeHtml(pt) + '</li>'; }).join('') +
            '</ol>'
          : '') +
        prereqBlockHtml +
        pricingBlockHtml;
    }

    return (
      '<div class="sp-spotlight-backdrop" data-spotlight-backdrop="1">' +
        '<section class="sp-spotlight-modal' + (consult.isVisualBento ? ' is-visual-bento' : '') + '" role="dialog" aria-modal="true" aria-labelledby="sp-fusion-spotlight-title" style="--spot-cat-color:' + escapeHtml(accent) + '">' +
          '<div class="sp-spotlight-accent" style="background:' + escapeHtml(accent) + '"></div>' +
          '<div class="sp-spotlight-progress">' +
            '<div class="sp-spotlight-progress-fill" style="width:' + progressPct + '%;background:' + escapeHtml(accent) + '"></div>' +
          '</div>' +
          '<header class="sp-spotlight-header">' +
            '<div class="sp-spotlight-identity">' +
              '<div class="sp-spotlight-medallion" style="color:' + escapeHtml(accent) + '">' + iconMarkup + '</div>' +
              '<div class="sp-spotlight-title-wrap">' +
                '<div class="sp-spotlight-badges">' +
                  '<span class="sp-spotlight-counter">' + (curIdx + 1) + ' / ' + total + '</span>' +
                  '<span class="sp-spotlight-ring-badge">' + escapeHtml(getKindLabel(node.kind)) + '</span>' +
                  spotPillHtml +
                '</div>' +
                '<h3 class="sp-spotlight-title" id="sp-fusion-spotlight-title">' + escapeHtml(node.enName) + '</h3>' +
                '<p class="sp-spotlight-type">' + escapeHtml(node.viTitle || '') + '</p>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="sp-spotlight-close" data-spotlight-action="close" aria-label="Đóng thẻ thuyết trình">✕</button>' +
          '</header>' +
          '<div class="sp-spotlight-body">' +
            spotBodyInnerHtml +
            (relProds.length
              ? '<div class="sp-spotlight-lic is-standalone" style="background:#eff6ff;border-color:#bfdbfe;color:#1e3a8a">' +
                  '<span class="sp-spotlight-lic-label">Giải pháp liên quan:</span>' +
                  '<div class="sp-spotlight-prereq-list">' +
                    relProds.map(function (rp) {
                      return (
                        '<button type="button" class="sp-spotlight-prereq-chip" style="border-color:#005bc8;color:#005bc8" data-spotlight-product="' + escapeHtml(rp.id) + '">' +
                          escapeHtml(rp.fullName || rp.name) +
                        '</button>'
                      );
                    }).join('') +
                  '</div>' +
                '</div>'
              : '') +
          '</div>' +
          quickActionsHtml +
          '<footer class="sp-spotlight-footer">' +
            '<div class="sp-spotlight-nav">' +
              '<button type="button" class="sp-spotlight-btn" data-spotlight-action="prev">← Trước</button>' +
              '<button type="button" class="sp-spotlight-btn" data-spotlight-action="next">Tiếp →</button>' +
            '</div>' +
            '<button type="button" class="sp-spotlight-btn is-primary" data-spotlight-action="full-detail">Xem chi tiết đầy đủ</button>' +
          '</footer>' +
        '</section>' +
      '</div>'
    );
  }

  function buildGroupMarkup(group) {
    if (!group) return '';
    var items = Array.isArray(group.items) ? group.items : [];
    var gridCls = group.gridClass || 'sp-fusion-grid--1x4';

    var cardsHtml = items.map(function (item) {
      var tallCls = item.spanRows === 2 ? ' sp-fusion-card--tall' : '';
      return (
        '<button type="button" class="sp-fusion-card' + tallCls + '" data-fusion-id="' + escapeHtml(item.id) + '" tabindex="0" role="button" aria-label="' + escapeHtml(item.enName + ' — ' + (item.viTitle || '')) + '">' +
          escapeHtml(item.enName) +
        '</button>'
      );
    }).join('');

    return (
      '<div class="sp-fusion-group" data-fusion-scope="' + escapeHtml(group.id) + '">' +
        '<button type="button" class="sp-fusion-group-btn" data-fusion-id="' + escapeHtml(group.id) + '" tabindex="0" role="button" aria-label="' + escapeHtml(group.enName + ' — ' + (group.viTitle || '')) + '">' +
          escapeHtml(group.enName) +
        '</button>' +
        '<div class="' + gridCls + '">' +
          cardsHtml +
        '</div>' +
      '</div>'
    );
  }

  function buildTierMarkup(tier) {
    if (!tier) return '';
    if (tier.layout === 'full-band') {
      return (
        '<button type="button" class="sp-fusion-tier-bar" data-fusion-id="' + escapeHtml(tier.id) + '" tabindex="0" role="button" aria-label="' + escapeHtml(tier.enName + ' — ' + (tier.viTitle || '')) + '">' +
          escapeHtml(tier.enName) +
        '</button>'
      );
    }

    var bandCls = 'sp-fusion-tier--services';
    if (tier.id === 'tier-threat-prevention') bandCls = 'sp-fusion-tier--controls';
    else if (tier.id === 'tier-threat-intel') bandCls = 'sp-fusion-tier--intel';

    var colsCls = tier.layout === 'split-3' ? 'sp-fusion-cols--3' : 'sp-fusion-cols--2';
    var groups = Array.isArray(tier.groups) ? tier.groups : [];
    var colsInner = groups.map(function (grp, idx) {
      var prefix = idx > 0 ? '<div class="sp-fusion-divider" aria-hidden="true"></div>' : '';
      return prefix + buildGroupMarkup(grp);
    }).join('');

    return (
      '<section class="sp-fusion-tier ' + bandCls + '" data-fusion-scope="' + escapeHtml(tier.id) + '">' +
        '<div class="' + colsCls + '">' +
          colsInner +
        '</div>' +
        '<button type="button" class="sp-fusion-tier-btn" data-fusion-id="' + escapeHtml(tier.id) + '" tabindex="0" role="button" aria-label="' + escapeHtml(tier.enName + ' — ' + (tier.viTitle || '')) + '">' +
          escapeHtml(tier.enName) +
        '</button>' +
      '</section>'
    );
  }

  function buildDiagramCanvasHtml(fd) {
    var models = Array.isArray(fd.managementModels) ? fd.managementModels : [];
    var tiers = Array.isArray(fd.tiers) ? fd.tiers : [];
    var foundation = fd.foundation || null;

    var subtitleHtml = models.map(function (m, idx) {
      var sep = idx > 0 ? '<span class="sp-fusion-mgmt-sep" aria-hidden="true">|</span>' : '';
      return (
        sep +
        '<button type="button" class="sp-fusion-mgmt-btn" data-fusion-id="' + escapeHtml(m.id) + '" tabindex="0" role="button" aria-label="' + escapeHtml(m.enName + ' — ' + (m.viTitle || '')) + '">' +
          escapeHtml(m.enName) +
        '</button>'
      );
    }).join('');

    var tiersHtml = tiers.map(buildTierMarkup).join('');

    var foundationHtml = foundation
      ? '<button type="button" class="sp-fusion-foundation-btn" data-fusion-id="' + escapeHtml(foundation.id) + '" tabindex="0" role="button" aria-label="' + escapeHtml(foundation.enName + ' — ' + (foundation.viTitle || '')) + '">' +
          buildSparklesSvg() +
          '<span>' + escapeHtml(foundation.enName) + '</span>' +
        '</button>'
      : '';

    return (
      '<div class="sp-fusion-canvas">' +
        '<header class="sp-fusion-canvas-head">' +
          '<h2 class="sp-fusion-title">' + escapeHtml(fd.title || 'SOPHOS FUSION') + '</h2>' +
          '<div class="sp-fusion-subtitle-row">' + subtitleHtml + '</div>' +
        '</header>' +
        tiersHtml +
        foundationHtml +
      '</div>'
    );
  }

  function render(containerEl, state, callbacks) {
    if (!containerEl) return;
    state = state || {};
    callbacks = callbacks || {};

    var isPresentationView = state.fusionViewMode === 'presentation';
    var rawFusionData = state.fusionData || window.SP.FUSION_DATA;
    var isRealBrowser = typeof window !== 'undefined' && typeof window.getComputedStyle === 'function';

    if (
      isRealBrowser &&
      _activeInstance &&
      _activeInstance.containerEl === containerEl &&
      _activeInstance.isPresentationView === isPresentationView &&
      _activeInstance.rawFusionData === rawFusionData &&
      _activeInstance.workspaceEl &&
      typeof containerEl.contains === 'function' &&
      containerEl.contains(_activeInstance.workspaceEl)
    ) {
      _activeInstance.update(state, callbacks);
      return;
    }

    _activeInstance = null;
    if (_fusionResizeObserver && typeof _fusionResizeObserver.disconnect === 'function') {
      _fusionResizeObserver.disconnect();
      _fusionResizeObserver = null;
    }

    var index = buildFusionIndex(rawFusionData);
    var fd = index.data;
    if (!fd) {
      containerEl.innerHTML = '<div class="sp-empty-state">Chưa tải được dữ liệu Sơ đồ Sophos Fusion.</div>';
      return;
    }

    var activeFilterModel = state.fusionFilterModel || null;
    var pinnedId = state.fusionSelectedId || null;
    var pinnedNode = pinnedId ? index.nodeById[pinnedId] || null : null;

    var totalItems = index.slidesByKind.item.length;
    var models = Array.isArray(fd.managementModels) ? fd.managementModels : [];

    var filterPillsHtml =
      '<button type="button" class="sp-fusion-filter-chip' + (!activeFilterModel ? ' is-active' : '') + '" data-fusion-filter="">' +
        '<span>Tất cả (' + totalItems + ')</span>' +
      '</button>' +
      models.map(function (m) {
        var isAct = activeFilterModel === m.id;
        return (
          '<button type="button" class="sp-fusion-filter-chip' + (isAct ? ' is-active' : '') + '" data-fusion-filter="' + escapeHtml(m.id) + '">' +
            '<span>' + escapeHtml(m.enName) + '</span>' +
          '</button>'
        );
      }).join('');

    var viewSwitchHtml =
      '<div class="sp-wheel-view-switch" role="group" aria-label="Chế độ hiển thị sơ đồ Sophos Fusion">' +
        '<button type="button" class="sp-wheel-view-btn' + (!isPresentationView ? ' is-active' : '') + '" data-fusion-view="detail" aria-pressed="' + (!isPresentationView ? 'true' : 'false') + '">Chi tiết</button>' +
        '<button type="button" class="sp-wheel-view-btn' + (isPresentationView ? ' is-active' : '') + '" data-fusion-view="presentation" aria-pressed="' + (isPresentationView ? 'true' : 'false') + '">Thuyết trình</button>' +
      '</div>';

    var fusionLegendSuffix =
      ' <span class="sp-fusion-legend-inline">' +
      '<span class="sp-addon-legend-pill"><span class="sp-addon-legend-dot"></span>Cam = Cần nền tảng</span>' +
      '</span>';
    var idleDetailHint = '<span>Rê chuột vào từng thành phần để xem nhanh • Nhấn để ghim chi tiết.</span>' + fusionLegendSuffix;
    var idlePresentationHint = '<span>Chế độ Thuyết trình: Rê chuột để xem nhanh • Nhấn để mở thẻ tư vấn (← / →).</span>' + fusionLegendSuffix;

    var workspaceCls = 'sp-fusion-workspace' +
      (isPresentationView ? ' is-presentation-view' : '') +
      (isPresentationView && pinnedNode ? ' has-spotlight' : '');

    var inspectorInitialHtml = '';
    if (!isPresentationView) {
      inspectorInitialHtml = pinnedNode
        ? buildInspectorNodeHtml(pinnedNode, true, state)
        : buildInspectorOverviewHtml(fd, index);
    }

    var spotlightHtml = (isPresentationView && pinnedNode)
      ? buildSpotlightModalHtml(pinnedNode, index, state)
      : '';

    var spotlightSlotHtml = isPresentationView
      ? '<div class="sp-fusion-spotlight-slot">' + spotlightHtml + '</div>'
      : '';

    containerEl.innerHTML =
      '<div class="' + workspaceCls + '">' +
        '<section class="sp-fusion-pane" aria-label="Sơ đồ kiến trúc Sophos Fusion">' +
          '<div class="sp-fusion-topbar">' +
            '<div class="sp-fusion-filter-group">' +
              '<span class="sp-wheel-legend-label">Mô hình:</span>' +
              filterPillsHtml +
            '</div>' +
            viewSwitchHtml +
          '</div>' +
          '<div class="sp-fusion-stage">' +
            buildDiagramCanvasHtml(fd) +
            '<div class="sp-hover-popover" aria-hidden="true" role="tooltip"></div>' +
          '</div>' +
          '<div class="sp-fusion-statusbar">' +
            '<div class="sp-fusion-status-main">' + (isPresentationView ? idlePresentationHint : idleDetailHint) + '</div>' +
            '<span class="sp-fusion-stage-summary">4 tầng · ' + escapeHtml(totalItems) + ' thành phần</span>' +
          '</div>' +
        '</section>' +
        (!isPresentationView
          ? '<aside class="sp-inspector-pane" aria-label="Thông tin chi tiết Sophos Fusion">' + inspectorInitialHtml + '</aside>'
          : '') +
        spotlightSlotHtml +
      '</div>';

    var workspaceEl = containerEl.querySelector('.sp-fusion-workspace');
    if (!workspaceEl) return;

    var stageEl = workspaceEl.querySelector('.sp-fusion-stage');
    var popoverEl = workspaceEl.querySelector('.sp-hover-popover');
    var statusMainEl = workspaceEl.querySelector('.sp-fusion-status-main');
    var inspectorEl = !isPresentationView ? workspaceEl.querySelector('.sp-inspector-pane') : null;
    var spotlightSlotEl = isPresentationView ? workspaceEl.querySelector('.sp-fusion-spotlight-slot') : null;

    var fusionBtns = workspaceEl.querySelectorAll('[data-fusion-id]');
    var cardEls = workspaceEl.querySelectorAll('.sp-fusion-card');
    var tierScopeEls = workspaceEl.querySelectorAll('.sp-fusion-tier');
    var groupScopeEls = workspaceEl.querySelectorAll('.sp-fusion-group');

    var btnById = {};
    var i;
    for (i = 0; i < fusionBtns.length; i++) {
      var fid = fusionBtns[i].getAttribute('data-fusion-id');
      if (fid) btnById[fid] = fusionBtns[i];
    }

    var cardById = {};
    for (i = 0; i < cardEls.length; i++) {
      var cidKey = cardEls[i].getAttribute('data-fusion-id');
      if (cidKey) cardById[cidKey] = cardEls[i];
    }

    var scopeById = {};
    for (i = 0; i < tierScopeEls.length; i++) {
      var ts = tierScopeEls[i].getAttribute('data-fusion-scope');
      if (ts) scopeById[ts] = tierScopeEls[i];
    }
    for (i = 0; i < groupScopeEls.length; i++) {
      var gs = groupScopeEls[i].getAttribute('data-fusion-scope');
      if (gs) scopeById[gs] = groupScopeEls[i];
    }

    var activeHoverId = null;
    var activeHoverEl = null;
    var currentInspectorPreview = null;

    if (typeof ResizeObserver === 'function' && stageEl) {
      _fusionResizeObserver = new ResizeObserver(function () {
        if (activeHoverId && activeHoverEl && popoverEl && popoverEl.classList.contains('is-visible')) {
          positionHoverPopover(activeHoverEl);
        }
      });
      _fusionResizeObserver.observe(stageEl);
    }

    function setStatusHtml(html) {
      if (statusMainEl) {
        statusMainEl.innerHTML = html;
      }
    }

    function clearVisualClasses() {
      var k;
      for (k = 0; k < fusionBtns.length; k++) {
        fusionBtns[k].classList.remove('is-hovered');
        fusionBtns[k].classList.remove('is-selected');
        fusionBtns[k].classList.remove('is-included');
        fusionBtns[k].classList.remove('is-prereq');
        fusionBtns[k].classList.remove('is-linked');
        fusionBtns[k].classList.remove('is-dimmed');
      }
      for (k = 0; k < cardEls.length; k++) {
        cardEls[k].classList.remove('is-hovered');
        cardEls[k].classList.remove('is-selected');
        cardEls[k].classList.remove('is-included');
        cardEls[k].classList.remove('is-prereq');
        cardEls[k].classList.remove('is-linked');
        cardEls[k].classList.remove('is-dimmed');
      }
      for (k = 0; k < tierScopeEls.length; k++) {
        tierScopeEls[k].classList.remove('is-hovered');
        tierScopeEls[k].classList.remove('is-selected');
        tierScopeEls[k].classList.remove('is-included');
        tierScopeEls[k].classList.remove('is-prereq');
        tierScopeEls[k].classList.remove('is-linked');
      }
      for (k = 0; k < groupScopeEls.length; k++) {
        groupScopeEls[k].classList.remove('is-hovered');
        groupScopeEls[k].classList.remove('is-selected');
        groupScopeEls[k].classList.remove('is-included');
        groupScopeEls[k].classList.remove('is-prereq');
        groupScopeEls[k].classList.remove('is-linked');
      }
    }

    function applyFocusNodeClasses(node, stateCls) {
      if (!node) return;
      var btn = btnById[node.id];
      if (btn) btn.classList.add(stateCls);
      if (cardById[node.id]) cardById[node.id].classList.add(stateCls);
      if (scopeById[node.id]) {
        scopeById[node.id].classList.add(stateCls);
      }

      var includedIds = Array.isArray(node.includedFusionIds) ? node.includedFusionIds : [];
      var prereqIds = Array.isArray(node.requiresFusionIds) ? node.requiresFusionIds : [];
      var includedSet = {};
      var prereqSet = {};
      var k;
      for (k = 0; k < includedIds.length; k++) {
        if (includedIds[k] && includedIds[k] !== node.id) includedSet[includedIds[k]] = true;
      }
      for (k = 0; k < prereqIds.length; k++) {
        if (prereqIds[k] && prereqIds[k] !== node.id && !includedSet[prereqIds[k]]) prereqSet[prereqIds[k]] = true;
      }

      var incKeys = Object.keys(includedSet);
      for (k = 0; k < incKeys.length; k++) {
        var iid = incKeys[k];
        if (btnById[iid]) btnById[iid].classList.add('is-included');
        if (cardById[iid]) cardById[iid].classList.add('is-included');
        if (scopeById[iid]) scopeById[iid].classList.add('is-included');
      }

      var reqKeys = Object.keys(prereqSet);
      for (k = 0; k < reqKeys.length; k++) {
        var rid = reqKeys[k];
        if (btnById[rid]) btnById[rid].classList.add('is-prereq');
        if (cardById[rid]) cardById[rid].classList.add('is-prereq');
        if (scopeById[rid]) scopeById[rid].classList.add('is-prereq');
      }

      var relIds = Array.isArray(node.relatedFusionIds) ? node.relatedFusionIds : [];
      var childIds = Array.isArray(node.childIds) ? node.childIds : [];
      var linkedSet = {};
      for (k = 0; k < relIds.length; k++) linkedSet[relIds[k]] = true;
      for (k = 0; k < childIds.length; k++) linkedSet[childIds[k]] = true;

      var linkedKeys = Object.keys(linkedSet);
      for (k = 0; k < linkedKeys.length; k++) {
        var lid = linkedKeys[k];
        if (lid === node.id || includedSet[lid] || prereqSet[lid]) continue;
        if (btnById[lid]) btnById[lid].classList.add('is-linked');
        if (cardById[lid]) cardById[lid].classList.add('is-linked');
        if (scopeById[lid]) scopeById[lid].classList.add('is-linked');
      }

      // Spotlight dimming when inspecting a package with included/prerequisite scope
      if (incKeys.length > 0 || reqKeys.length > 0) {
        for (k = 0; k < cardEls.length; k++) {
          var cardId = cardEls[k].getAttribute('data-fusion-id');
          if (cardId !== node.id && !includedSet[cardId] && !prereqSet[cardId]) {
            cardEls[k].classList.add('is-dimmed');
          }
        }
        var uclBtn = btnById['tier-unified-context-lake'];
        if (uclBtn && node.id !== 'tier-unified-context-lake' && !includedSet['tier-unified-context-lake'] && !prereqSet['tier-unified-context-lake']) {
          uclBtn.classList.add('is-dimmed');
        }
      }
    }

    function applyFilterDimming(focusNode) {
      if (!activeFilterModel) return;
      var k;
      for (k = 0; k < cardEls.length; k++) {
        var cid = cardEls[k].getAttribute('data-fusion-id');
        var cNode = index.nodeById[cid];
        var isFocus = focusNode && (focusNode.id === cid || (Array.isArray(focusNode.childIds) && focusNode.childIds.indexOf(cid) !== -1));
        var isIncludedOrReq = cardEls[k].classList.contains('is-included') || cardEls[k].classList.contains('is-prereq');
        if (!isFocus && !isIncludedOrReq && !nodeMatchesFilter(cNode, activeFilterModel)) {
          cardEls[k].classList.add('is-dimmed');
          if (btnById[cid]) btnById[cid].classList.add('is-dimmed');
        }
      }
    }

    function applyDiagramFocusState(hoverNode) {
      clearVisualClasses();
      var activeFocus = hoverNode || pinnedNode;
      if (pinnedNode && (!hoverNode || hoverNode.id === pinnedNode.id)) {
        applyFocusNodeClasses(pinnedNode, 'is-selected');
      }
      if (hoverNode) {
        applyFocusNodeClasses(hoverNode, 'is-hovered');
        if (pinnedNode && pinnedNode.id !== hoverNode.id) {
          if (btnById[pinnedNode.id]) btnById[pinnedNode.id].classList.add('is-selected');
          if (cardById[pinnedNode.id]) cardById[pinnedNode.id].classList.add('is-selected');
        }
      }
      applyFilterDimming(activeFocus);
    }

    function hideHoverPopover() {
      if (!popoverEl) return;
      popoverEl.classList.remove('is-visible');
      popoverEl.setAttribute('aria-hidden', 'true');
    }

    function positionHoverPopover(targetEl) {
      if (!popoverEl) return;
      var stageRect = (stageEl && typeof stageEl.getBoundingClientRect === 'function')
        ? stageEl.getBoundingClientRect()
        : null;
      var targetRect = (targetEl && typeof targetEl.getBoundingClientRect === 'function')
        ? targetEl.getBoundingClientRect()
        : null;

      var stageW = (stageRect && stageRect.width > 0) ? stageRect.width : 1120;
      var stageH = (stageRect && stageRect.height > 0) ? stageRect.height : 640;
      var scrollLeft = stageEl ? (Number(stageEl.scrollLeft) || 0) : 0;
      var scrollTop = stageEl ? (Number(stageEl.scrollTop) || 0) : 0;
      var pad = 16;
      var isLayeredPop = !!(popoverEl && popoverEl.classList && popoverEl.classList.contains('is-layered-pitch'));
      var fallbackPopW = isLayeredPop
        ? (isPresentationView ? 452 : 372)
        : (isPresentationView ? 384 : 316);
      var measuredPopW = (popoverEl.offsetWidth && popoverEl.offsetWidth > 120) ? popoverEl.offsetWidth : fallbackPopW;
      var popW = Math.min(measuredPopW, Math.max(252, stageW - pad * 2));
      var popH = (popoverEl.offsetHeight && popoverEl.offsetHeight > 40) ? popoverEl.offsetHeight : 230;

      var left = pad;
      var top = pad;
      var placement = 'right';

      if (stageRect && targetRect && (targetRect.width < stageRect.width - 40 || targetRect.height < stageRect.height - 40)) {
        var relLeft = targetRect.left - stageRect.left;
        var relRight = targetRect.right - stageRect.left;
        var relTop = targetRect.top - stageRect.top;
        var relBottom = targetRect.bottom - stageRect.top;

        if (relRight + 14 + popW <= stageW - pad) {
          left = relRight + 14;
          top = relTop - 10;
          placement = 'right';
        } else if (relLeft - 14 - popW >= pad) {
          left = relLeft - 14 - popW;
          top = relTop - 10;
          placement = 'left';
        } else {
          left = relLeft + (targetRect.width - popW) / 2;
          if (relBottom + 12 + popH <= stageH - pad) {
            top = relBottom + 12;
          } else {
            top = relTop - popH - 12;
          }
          placement = 'right';
        }
      }

      left = Math.max(pad, Math.min(left, stageW - popW - pad));
      top = Math.max(pad, Math.min(top, stageH - popH - pad));

      popoverEl.style.left = Math.round(scrollLeft + left) + 'px';
      popoverEl.style.top = Math.round(scrollTop + top) + 'px';
      popoverEl.setAttribute('data-placement', placement);
    }

    function showHoverPopover(node, targetEl) {
      if (!popoverEl || !node) return;
      var canShowPres = isPresentationView && !pinnedNode;
      var canShowDetailPeek = !isPresentationView && pinnedNode && pinnedNode.id !== node.id;
      if (!canShowPres && !canShowDetailPeek) {
        hideHoverPopover();
        return;
      }
      var html = buildHoverPopoverNodeHtml(node, isPresentationView, index, state);
      if (html && html.indexOf('sp-pop-section') !== -1) {
        popoverEl.classList.add('is-layered-pitch');
      } else {
        popoverEl.classList.remove('is-layered-pitch');
      }
      popoverEl.innerHTML = html;
      positionHoverPopover(targetEl);
      popoverEl.setAttribute('aria-hidden', 'false');
      popoverEl.classList.add('is-visible');
    }

    function bindQuickTabButtons(scopeEl) {
      if (!scopeEl) return;
      var qBtns = scopeEl.querySelectorAll('[data-quick-tab]');
      for (var qb = 0; qb < qBtns.length; qb++) {
        (function (btn) {
          btn.addEventListener('click', function (e) {
            if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
            var qTab = btn.getAttribute('data-quick-tab');
            if (qTab === 'licensing' && typeof callbacks.onOpenLicensing === 'function') {
              var pillar = btn.getAttribute('data-quick-pillar') || 'secops';
              var tierRaw = btn.getAttribute('data-quick-tier');
              var tierIdx = tierRaw !== null && tierRaw !== '' ? Number(tierRaw) : 0;
              callbacks.onOpenLicensing(pillar, isNaN(tierIdx) ? 0 : tierIdx);
            } else if (qTab === 'compare' && typeof callbacks.onOpenCompare === 'function') {
              callbacks.onOpenCompare(btn.getAttribute('data-quick-subview') || 'matrix');
            } else if (qTab === 'bom' && typeof callbacks.onOpenBom === 'function') {
              callbacks.onOpenBom();
            }
          });
        })(qBtns[qb]);
      }
    }

    function bindInspectorEvents() {
      if (!inspectorEl) return;

      var unpinBtn = inspectorEl.querySelector('[data-inspector-action="unpin"]');
      if (unpinBtn) {
        unpinBtn.addEventListener('click', function () {
          currentInspectorPreview = null;
          if (typeof callbacks.onClearSelection === 'function') {
            callbacks.onClearSelection();
          }
        });
      }

      var pinPrevBtn = inspectorEl.querySelector('[data-inspector-action="pin-preview"]');
      if (pinPrevBtn && currentInspectorPreview) {
        pinPrevBtn.addEventListener('click', function () {
          if (typeof callbacks.onSelectNode === 'function') {
            callbacks.onSelectNode(currentInspectorPreview);
          }
        });
      }

      var backBtn = inspectorEl.querySelector('[data-inspector-action="back-overview"]');
      if (backBtn) {
        backBtn.addEventListener('click', function () {
          currentInspectorPreview = null;
          inspectorEl.innerHTML = buildInspectorOverviewHtml(fd, index);
          bindInspectorEvents();
          restoreIdleOrPinned();
        });
      }

      var jumpFusionBtns = inspectorEl.querySelectorAll('[data-drawer-action="jump-fusion"]');
      for (var jf = 0; jf < jumpFusionBtns.length; jf++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var targetFid = btn.getAttribute('data-fusion-id');
            var targetNode = index.nodeById[targetFid];
            if (targetNode && typeof callbacks.onSelectNode === 'function') {
              callbacks.onSelectNode(targetNode);
            }
          });
        })(jumpFusionBtns[jf]);
      }

      var jumpProdBtns = inspectorEl.querySelectorAll('[data-drawer-action="jump-product"]');
      for (var jp = 0; jp < jumpProdBtns.length; jp++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var targetPid = btn.getAttribute('data-product-id');
            if (targetPid && typeof callbacks.onOpenProduct === 'function') {
              callbacks.onOpenProduct(targetPid);
            }
          });
        })(jumpProdBtns[jp]);
      }

      var overviewBtns = inspectorEl.querySelectorAll('[data-overview-fusion]');
      for (var ob = 0; ob < overviewBtns.length; ob++) {
        (function (btn) {
          var targetFid = btn.getAttribute('data-overview-fusion');
          var targetNode = index.nodeById[targetFid];
          if (!targetNode) return;

          btn.addEventListener('pointerenter', function (e) {
            if (e.pointerType === 'touch') return;
            applyDiagramFocusState(targetNode);
            setStatusHtml(buildStatusTextHtml(targetNode, false, index));
          });
          btn.addEventListener('pointerleave', function (e) {
            if (e.pointerType === 'touch') return;
            restoreIdleOrPinned();
          });
          btn.addEventListener('click', function () {
            if (typeof callbacks.onSelectNode === 'function') {
              callbacks.onSelectNode(targetNode);
            }
          });
        })(overviewBtns[ob]);
      }

      bindQuickTabButtons(inspectorEl);
    }

    function restoreIdleOrPinned() {
      activeHoverId = null;
      activeHoverEl = null;
      hideHoverPopover();
      applyDiagramFocusState(null);
      if (pinnedNode) {
        setStatusHtml(buildStatusTextHtml(pinnedNode, true, index));
      } else {
        setStatusHtml(isPresentationView ? idlePresentationHint : idleDetailHint);
      }
    }

    function activateHover(node, targetEl) {
      if (!node) return;
      activeHoverId = node.id;
      activeHoverEl = targetEl || null;
      applyDiagramFocusState(node);
      setStatusHtml(buildStatusTextHtml(node, false, index));
      showHoverPopover(node, targetEl);

      if (!isPresentationView && !pinnedNode && inspectorEl) {
        if (!currentInspectorPreview || currentInspectorPreview.id !== node.id) {
          currentInspectorPreview = node;
          inspectorEl.innerHTML = buildInspectorNodeHtml(node, false, state);
          bindInspectorEvents();
        }
      }
    }

    function handleNodeClick(node) {
      if (!node) return;
      hideHoverPopover();
      if (isPresentationView && pinnedNode && pinnedNode.id === node.id) {
        if (typeof callbacks.onClearSelection === 'function') {
          callbacks.onClearSelection();
        }
        return;
      }
      if (typeof callbacks.onSelectNode === 'function') {
        callbacks.onSelectNode(node);
      }
    }

    restoreIdleOrPinned();
    bindInspectorEvents();

    for (i = 0; i < fusionBtns.length; i++) {
      (function (btn) {
        var fid = btn.getAttribute('data-fusion-id');
        var node = index.nodeById[fid];
        if (!node) return;

        btn.addEventListener('pointerenter', function (e) {
          if (e.pointerType === 'touch') return;
          activateHover(node, btn);
        });

        btn.addEventListener('focus', function () {
          activateHover(node, btn);
        });

        btn.addEventListener('pointerleave', function (e) {
          if (e.pointerType === 'touch') return;
          if (activeHoverId === node.id) {
            restoreIdleOrPinned();
          }
        });

        btn.addEventListener('blur', function () {
          if (activeHoverId === node.id) {
            restoreIdleOrPinned();
          }
        });

        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          handleNodeClick(node);
        });

        btn.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleNodeClick(node);
          }
        });
      })(fusionBtns[i]);
    }

    var filterBtns = workspaceEl.querySelectorAll('[data-fusion-filter]');
    for (i = 0; i < filterBtns.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var nextModel = btn.getAttribute('data-fusion-filter') || null;
          if (typeof callbacks.onFilterModel === 'function') {
            callbacks.onFilterModel(nextModel === activeFilterModel ? null : nextModel);
          }
        });
      })(filterBtns[i]);
    }

    var viewBtns = workspaceEl.querySelectorAll('.sp-wheel-view-btn');
    for (i = 0; i < viewBtns.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var nextMode = btn.getAttribute('data-fusion-view');
          if (nextMode && typeof callbacks.onChangeViewMode === 'function') {
            callbacks.onChangeViewMode(nextMode);
          }
        });
      })(viewBtns[i]);
    }

    function bindSpotlightEvents() {
      var spotScope = (isRealBrowser && spotlightSlotEl) ? spotlightSlotEl : workspaceEl;
      if (!spotScope) return;

      var backdropEl = spotScope.querySelector('[data-spotlight-backdrop]');
      if (backdropEl) {
        backdropEl.addEventListener('click', function (e) {
          if (e.target === backdropEl && typeof callbacks.onClearSelection === 'function') {
            callbacks.onClearSelection();
          }
        });
      }

      var closeSpotBtn = spotScope.querySelector('[data-spotlight-action="close"]');
      if (closeSpotBtn) {
        closeSpotBtn.addEventListener('click', function () {
          if (typeof callbacks.onClearSelection === 'function') {
            callbacks.onClearSelection();
          }
        });
      }

      var prevBtn = spotScope.querySelector('[data-spotlight-action="prev"]');
      if (prevBtn && pinnedNode) {
        prevBtn.addEventListener('click', function () {
          var prevId = getSteppedNodeId(pinnedNode.id, -1, fd);
          if (prevId && typeof callbacks.onSelectNode === 'function') {
            callbacks.onSelectNode(index.nodeById[prevId] || prevId);
          }
        });
      }

      var nextBtn = spotScope.querySelector('[data-spotlight-action="next"]');
      if (nextBtn && pinnedNode) {
        nextBtn.addEventListener('click', function () {
          var nextId = getSteppedNodeId(pinnedNode.id, 1, fd);
          if (nextId && typeof callbacks.onSelectNode === 'function') {
            callbacks.onSelectNode(index.nodeById[nextId] || nextId);
          }
        });
      }

      var fullDetailBtn = spotScope.querySelector('[data-spotlight-action="full-detail"]');
      if (fullDetailBtn && pinnedNode) {
        fullDetailBtn.addEventListener('click', function () {
          if (typeof callbacks.onOpenFullDetail === 'function') {
            callbacks.onOpenFullDetail(pinnedNode);
          }
        });
      }

      var spotProdBtns = spotScope.querySelectorAll('[data-spotlight-product]');
      for (var sp = 0; sp < spotProdBtns.length; sp++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var pid = btn.getAttribute('data-spotlight-product');
            if (pid && typeof callbacks.onOpenProduct === 'function') {
              callbacks.onOpenProduct(pid);
            }
          });
        })(spotProdBtns[sp]);
      }

      var spotFusionBtns = spotScope.querySelectorAll('[data-spotlight-fusion]');
      for (var sf = 0; sf < spotFusionBtns.length; sf++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var targetFid = btn.getAttribute('data-spotlight-fusion');
            var targetNode = index.nodeById[targetFid];
            if (targetNode && typeof callbacks.onSelectNode === 'function') {
              callbacks.onSelectNode(targetNode);
            }
          });
        })(spotFusionBtns[sf]);
      }

      bindQuickTabButtons(spotScope);
    }

    function updateInPlace(nextState, nextCallbacks) {
      state = nextState || {};
      callbacks = nextCallbacks || {};
      activeFilterModel = state.fusionFilterModel || null;
      pinnedId = state.fusionSelectedId || null;
      pinnedNode = pinnedId ? (index.nodeById[pinnedId] || null) : null;
      currentInspectorPreview = null;

      var k;
      for (k = 0; k < filterBtns.length; k++) {
        var fVal = filterBtns[k].getAttribute('data-fusion-filter') || '';
        if ((fVal || null) === activeFilterModel) {
          filterBtns[k].classList.add('is-active');
        } else {
          filterBtns[k].classList.remove('is-active');
        }
      }

      if (isPresentationView && pinnedNode) {
        workspaceEl.classList.add('has-spotlight');
      } else {
        workspaceEl.classList.remove('has-spotlight');
      }

      restoreIdleOrPinned();

      if (!isPresentationView && inspectorEl) {
        inspectorEl.innerHTML = pinnedNode
          ? buildInspectorNodeHtml(pinnedNode, true, state)
          : buildInspectorOverviewHtml(fd, index);
        inspectorEl.scrollTop = 0;
        bindInspectorEvents();
      }

      if (isPresentationView && spotlightSlotEl) {
        spotlightSlotEl.innerHTML = pinnedNode
          ? buildSpotlightModalHtml(pinnedNode, index, state)
          : '';
        bindSpotlightEvents();
      }
    }

    bindSpotlightEvents();

    if (isRealBrowser) {
      _activeInstance = {
        containerEl: containerEl,
        workspaceEl: workspaceEl,
        isPresentationView: isPresentationView,
        rawFusionData: rawFusionData,
        update: updateInPlace
      };
    }
  }

  window.SP.Fusion = {
    render: render,
    findNodeById: findNodeById,
    getSteppedNodeId: getSteppedNodeId
  };
})();
