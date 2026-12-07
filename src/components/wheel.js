window.SP = window.SP || {};

(function () {
  'use strict';

  var VIEW_W = 1240;
  var VIEW_H = 800;
  var VB_X = 120;
  var VB_Y = 26;
  var VB_W = 1000;
  var VB_H = 748;
  var CX = 620;
  var CY = 402;
  var R1 = 80;
  var R2 = 142;
  var R3 = 210;
  var R4 = 282;

  var _wheelResizeObserver = null;
  var _activeFocusSceneSetter = null;

  var EXPAND_ICON_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>' +
    '</svg>';

  var COLLAPSE_ICON_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7"/>' +
    '</svg>';

  function hasFocusStage(product) {
    return Boolean(product && product.consultPitch && product.consultPitch.focusStage && typeof product.consultPitch.focusStage === 'object');
  }

  function getCategoryLightColor(catOrId) {
    return window.SP && typeof window.SP.getCategoryColor === 'function' ? window.SP.getCategoryColor(catOrId) : '#005BC8';
  }

  function getLicensingPillMeta(product) {
    var lic = product && product.licensing;
    var raw = lic && lic.model ? String(lic.model).trim() : '';
    var lower = raw.toLowerCase();
    if (!raw) return null;
    if (lower.indexOf('phần cứng') !== -1 || lower.indexOf('hardware') !== -1) {
      return { label: 'Phần cứng + Thuê bao', variant: 'is-hardware', title: raw };
    }
    if (
      (lower.indexOf('độc lập') === 0 || lower.indexOf('standalone') === 0) &&
      (lower.indexOf('bổ sung') !== -1 || lower.indexOf('add-on') !== -1)
    ) {
      return { label: 'Độc lập / Add-on', variant: 'is-standalone', title: raw };
    }
    if (lower.indexOf('độc lập') === 0 || lower.indexOf('standalone') === 0) {
      return { label: 'Độc lập', variant: 'is-standalone', title: raw };
    }
    if (lower.indexOf('add-on') !== -1 || lower.indexOf('bổ sung') !== -1 || lower.indexOf('bắt buộc') !== -1) {
      return { label: 'Add-on', variant: 'is-addon', title: raw };
    }
    return { label: 'Độc lập', variant: 'is-standalone', title: raw };
  }

  function escapeHtml(str) {
    return window.SP && typeof window.SP.escapeHtml === 'function' ? window.SP.escapeHtml(str) : String(str == null ? '' : str);
  }

  function buildMapById(listOrMap) {
    var map = {};
    if (!listOrMap) return map;
    if (Array.isArray(listOrMap)) {
      for (var i = 0; i < listOrMap.length; i++) {
        var item = listOrMap[i];
        if (item && item.id) map[item.id] = item;
      }
      return map;
    }
    return listOrMap;
  }

  function toArray(listOrMap) {
    if (!listOrMap) return [];
    if (Array.isArray(listOrMap)) return listOrMap;
    var arr = [];
    for (var k in listOrMap) {
      if (Object.prototype.hasOwnProperty.call(listOrMap, k)) {
        arr.push(listOrMap[k]);
      }
    }
    return arr;
  }

  function splitLabelLines(name) {
    var upper = String(name || '').trim().toUpperCase();
    if (!upper) return [''];
    if (upper.length <= 16) return [upper];
    var words = upper.split(/\s+/);
    if (words.length < 2) return [upper];
    var mid = Math.ceil(upper.length / 2);
    var bestIdx = 1;
    var bestDiff = Infinity;
    var acc = words[0].length;
    for (var i = 1; i < words.length; i++) {
      var diff = Math.abs(acc - mid);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
      acc += 1 + words[i].length;
    }
    return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
  }

  function productMatchesFilters(p, activeCat) {
    return !activeCat || (p && p.category === activeCat);
  }

  function renderSvgIconMarkup(iconKey, size, cx, cy) {
    var icons = window.SP.ICONS || {};
    var inner = icons[iconKey] || icons.shield || '';
    var scale = size / 24;
    var sw = size < 20 ? 1.85 : 1.65;
    var tx = (cx - size / 2).toFixed(2);
    var ty = (cy - size / 2).toFixed(2);
    return (
      '<g class="sp-node-icon" transform="translate(' + tx + ',' + ty + ') scale(' + scale.toFixed(4) + ')" ' +
      'fill="none" stroke="currentColor" stroke-width="' + sw + '" ' +
      'stroke-linecap="round" stroke-linejoin="round" pointer-events="none">' +
      inner +
      '</g>'
    );
  }

  function renderBrandMarkSvg(brandPrefix, leftX, topY, height) {
    var geom = window.SP._LOGO_GEOM;
    var h = height || 13.5;
    var prefix = String(brandPrefix || 'SOPHOS').trim().toUpperCase();

    if (geom && (prefix === 'SOPHOS' || !prefix)) {
      var scale = h / geom.aspectHeight;
      return (
        '<g class="sp-node-brand" transform="translate(' + leftX.toFixed(2) + ',' + topY.toFixed(2) + ') scale(' + scale.toFixed(4) + ')" ' +
        'fill="currentColor" pointer-events="none">' +
        '<path fill="currentColor" fill-rule="evenodd" d="' + geom.shieldPath + '"/>' +
        geom.buildWordmarkMarkup(0) +
        '</g>'
      );
    }

    if (geom) {
      var sScale = h / geom.aspectHeight;
      var textStart = leftX + (geom.wordmarkStartX || 52) * sScale;
      return (
        '<g class="sp-node-brand" pointer-events="none">' +
        '<g transform="translate(' + leftX.toFixed(2) + ',' + topY.toFixed(2) + ') scale(' + sScale.toFixed(4) + ')" fill="currentColor">' +
        '<path fill="currentColor" fill-rule="evenodd" d="' + geom.shieldPath + '"/>' +
        '</g>' +
        '<text x="' + textStart.toFixed(2) + '" y="' + (topY + h - 1.5).toFixed(2) + '" ' +
        'text-anchor="start" fill="currentColor" font-size="11.5" font-weight="800" letter-spacing="0.08em">' +
        escapeHtml(prefix) +
        '</text>' +
        '</g>'
      );
    }

    return (
      '<text class="sp-node-brand" x="' + leftX.toFixed(2) + '" y="' + (topY + h - 1).toFixed(2) + '" ' +
      'text-anchor="start" fill="currentColor" font-size="11.5" font-weight="800" letter-spacing="0.1em">' +
      escapeHtml(prefix) +
      '</text>'
    );
  }

  function renderPoweredByMarkup(poweredBy, startX, yPos) {
    var text = String(poweredBy || '').trim();
    if (!text) return '';
    var lower = text.toLowerCase();
    if (lower.indexOf('tenable') !== -1) {
      var idx = lower.indexOf('tenable');
      var lead = text.slice(0, idx).trim();
      var brand = text.slice(idx);
      return (
        '<text class="sp-node-powered" x="' + startX.toFixed(2) + '" y="' + yPos.toFixed(2) + '" text-anchor="start" pointer-events="none">' +
        escapeHtml(lead ? lead + ' ' : '') +
        '<tspan font-weight="600" fill="#475569">⬡ ' + escapeHtml(brand) + '</tspan>' +
        '</text>'
      );
    }
    return (
      '<text class="sp-node-powered" x="' + startX.toFixed(2) + '" y="' + yPos.toFixed(2) + '" text-anchor="start" pointer-events="none">' +
      escapeHtml(text) +
      '</text>'
    );
  }

  function buildFallbackProductBodyHtml(product, state, productById) {
    var strengths = Array.isArray(product.strengths) ? product.strengths : [];
    var prereqIds = Array.isArray(product.requiresBefore) ? product.requiresBefore : [];
    var rawSyncIds = Array.isArray(product.synchronizedWith) ? product.synchronizedWith : [];
    var syncIds = rawSyncIds.filter(function (id) {
      return prereqIds.indexOf(id) === -1;
    });
    var prodUseCases = Array.isArray(product.productUseCases) ? product.productUseCases : [];
    var pos = product.positioning || {};
    var lic = product.licensing || {};
    var licMeta = getLicensingPillMeta(product);
    var packages = Array.isArray(lic.packages) ? lic.packages : [];

    var prereqHtml = '';
    if (prereqIds.length) {
      prereqHtml =
        '<div class="sp-sync-links-wrap">' +
        '<div class="sp-meta-label">Cần có trước (điều kiện bắt buộc triển khai Add-on):</div>' +
        '<div class="sp-chip-list">' +
        prereqIds.map(function (pid) {
          var tp = productById[pid];
          return tp
            ? '<button type="button" class="sp-prereq-chip" data-drawer-action="jump-product" data-product-id="' + escapeHtml(tp.id) + '">' +
              '<span class="sp-sync-chip-name">' + escapeHtml(tp.fullName || tp.name) + '</span><span class="sp-sync-chip-arrow">→</span></button>'
            : '';
        }).join('') +
        '</div></div>';
    }

    var syncHtml = '';
    if (syncIds.length) {
      syncHtml =
        '<div class="sp-sync-links-wrap">' +
        '<div class="sp-meta-label">Sản phẩm phối hợp liên quan (nhấn để chuyển nhanh):</div>' +
        '<div class="sp-chip-list">' +
        syncIds.map(function (sid) {
          var tp = productById[sid];
          return tp
            ? '<button type="button" class="sp-sync-chip" data-drawer-action="jump-product" data-product-id="' + escapeHtml(tp.id) + '">' +
              '<span class="sp-sync-chip-name">' + escapeHtml(tp.fullName || tp.name) + '</span><span class="sp-sync-chip-arrow">→</span></button>'
            : '';
        }).join('') +
        '</div></div>';
    }

    var sec4Html = prodUseCases.length
      ? '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">04</span> Tình huống ứng dụng thực tế</h3>' +
        '<div class="sp-uc-badge-grid">' +
        prodUseCases.map(function (item) {
          return (
            '<div class="sp-uc-card">' +
            '<div class="sp-uc-card-name">' + escapeHtml(item.title || '') + '</div>' +
            (item.scenario ? '<div class="sp-uc-card-desc">' + escapeHtml(item.scenario) + '</div>' : '') +
            '</div>'
          );
        }).join('') +
        '</div></section>'
      : '';

    var sec5Html = (lic.model || packages.length || lic.prerequisites || lic.metric)
      ? '<section class="sp-drawer-section sp-licensing-section">' +
        '<div class="sp-lic-header-row">' +
          '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">05</span> Cấp phép (Licensing)</h3>' +
          (licMeta ? '<span class="sp-lic-model-badge ' + licMeta.variant + '">' + escapeHtml(lic.model) + '</span>' : '') +
        '</div>' +
        (packages.length
          ? '<ul class="sp-lic-pkg-list">' +
            packages.map(function (pkg) { return '<li>' + escapeHtml(pkg) + '</li>'; }).join('') +
            '</ul>'
          : '') +
        '<div class="sp-lic-meta-grid">' +
          (lic.prerequisites
            ? '<div class="sp-lic-prereq-box"><div class="sp-lic-sub-label">Điều kiện bắt buộc</div><p>' + escapeHtml(lic.prerequisites) + '</p></div>'
            : '') +
          (lic.metric
            ? '<div class="sp-lic-metric-box"><div class="sp-lic-sub-label">Tính phí</div><p>' + escapeHtml(lic.metric) + '</p></div>'
            : '') +
        '</div>' +
        '</section>'
      : '';

    return (
      '<section class="sp-drawer-section">' +
      '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">01</span> Định vị &amp; Tổng quan</h3>' +
      (product.shortSummary ? '<p class="sp-drawer-summary">' + escapeHtml(product.shortSummary) + '</p>' : '') +
      (pos.headline ? '<div class="sp-drawer-headline-box">“' + escapeHtml(pos.headline) + '”</div>' : '') +
      '</section>' +
      (strengths.length
        ? '<section class="sp-drawer-section">' +
          '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">02</span> Điểm mạnh cốt lõi</h3>' +
          '<ol class="sp-strength-list">' +
          strengths.map(function (s, idx) {
            return '<li class="sp-strength-item"><span class="sp-strength-num">' + (idx + 1) + '</span><span class="sp-strength-text">' + escapeHtml(s) + '</span></li>';
          }).join('') +
          '</ol></section>'
        : '') +
      ((prereqHtml || syncHtml || product.syncStory)
        ? '<section class="sp-drawer-section">' +
          '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">03</span> Synchronized Security™ (phối hợp hệ sinh thái)</h3>' +
          (product.syncStory ? '<div class="sp-sync-story-box"><p>' + escapeHtml(product.syncStory) + '</p></div>' : '') +
          prereqHtml +
          syncHtml +
          '</section>'
        : '') +
      sec4Html +
      sec5Html
    );
  }

  function buildFallbackCoreBodyHtml(layer, productById) {
    var metrics = Array.isArray(layer.keyMetrics) ? layer.keyMetrics : [];
    var relIds = Array.isArray(layer.relatedProductIds) ? layer.relatedProductIds : [];
    return (
      '<section class="sp-drawer-section">' +
      '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">01</span> Kiến trúc Sophos Fusion</h3>' +
      (layer.description || layer.shortSummary
        ? '<p class="sp-drawer-summary">' + escapeHtml(layer.description || layer.shortSummary) + '</p>'
        : '') +
      '</section>' +
      (metrics.length
        ? '<section class="sp-drawer-section">' +
          '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">02</span> Chỉ số năng lực nổi bật</h3>' +
          '<div class="sp-metric-grid">' +
          metrics.map(function (m) {
            return '<div class="sp-metric-card"><div class="sp-metric-label">' + escapeHtml(m) + '</div></div>';
          }).join('') +
          '</div></section>'
        : '') +
      (relIds.length
        ? '<section class="sp-drawer-section">' +
          '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">03</span> Sản phẩm tiêu biểu trong lớp lõi</h3>' +
          '<div class="sp-chip-list">' +
          relIds.map(function (pid) {
            var tp = productById[pid];
            return tp
              ? '<button type="button" class="sp-sync-chip" data-drawer-action="jump-product" data-product-id="' + escapeHtml(tp.id) + '">' +
                '<span class="sp-sync-chip-name">' + escapeHtml(tp.fullName || tp.name) + '</span><span class="sp-sync-chip-arrow">→</span></button>'
              : '';
          }).join('') +
          '</div></section>'
        : '')
    );
  }

  function buildInspectorOverviewHtml(layerByRing, totalWheelCount) {
    var layersHtml = [1, 2, 3, 4].map(function (ringIdx) {
      var lyr = layerByRing[ringIdx];
      if (!lyr) return '';
      return (
        '<button type="button" class="sp-inspector-layer-btn" data-overview-core="' + ringIdx + '">' +
        '<span class="sp-inspector-layer-head">' +
        '<span class="sp-inspector-layer-num">' + ringIdx + '</span>' +
        '<span>' + escapeHtml(lyr.enLabel || lyr.viTitle) + '</span>' +
        '</span>' +
        '<span class="sp-inspector-layer-desc">' + escapeHtml(lyr.shortSummary || '') + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="sp-inspector-header">' +
      '<div class="sp-inspector-badges">' +
      '<span class="sp-inspector-state-badge is-overview">KIẾN TRÚC SOPHOS FUSION</span>' +
      '</div>' +
      '<h3 class="sp-inspector-title">Hệ sinh thái bảo mật Sophos Fusion</h3>' +
      '<p class="sp-inspector-subtitle">Kết nối kho dữ liệu ngữ cảnh, Agentic AI và đội ngũ chuyên gia SOC trên toàn bộ các lớp bảo vệ của doanh nghiệp.</p>' +
      '</div>' +
      '<div class="sp-inspector-body">' +
      '<div class="sp-inspector-metrics">' +
      '<div class="sp-inspector-metric-card"><span class="sp-inspector-metric-val">625.000+</span><span class="sp-inspector-metric-lbl">Tổ chức sử dụng</span></div>' +
      '<div class="sp-inspector-metric-card"><span class="sp-inspector-metric-val">500+</span><span class="sp-inspector-metric-lbl">Tích hợp hệ sinh thái</span></div>' +
      '<div class="sp-inspector-metric-card"><span class="sp-inspector-metric-val">~89 giây</span><span class="sp-inspector-metric-lbl">AI xử lý (~52% vụ MDR)</span></div>' +
      '<div class="sp-inspector-metric-card"><span class="sp-inspector-metric-val">' + escapeHtml(totalWheelCount) + ' giải pháp</span><span class="sp-inspector-metric-lbl">Điểm kiểm soát</span></div>' +
      '</div>' +
      '<h4 class="sp-inspector-subhead">4 lớp lõi Sophos Fusion</h4>' +
      '<div class="sp-inspector-layer-list">' + layersHtml + '</div>' +
      '<div class="sp-inspector-guide">' +
      'Rê chuột để xem nhanh &bull; Nhấn vào sản phẩm hoặc vòng lõi để ghim và xem thông tin chi tiết.' +
      '</div>' +
      '</div>'
    );
  }

  function buildInspectorProductHtml(product, isPinned, state, catById, productById) {
    var cat = catById[product.category];
    var catColor = getCategoryLightColor(cat || product.category);
    var catName = (cat && (cat.shortName || cat.name)) || product.category || 'Giải pháp';
    var licMeta = getLicensingPillMeta(product);
    var iconMarkup = window.SP.renderIcon ? window.SP.renderIcon(product.iconKey, 24) : '';
    var sectionsHtml = (window.SP.Drawer && typeof window.SP.Drawer.buildProductSectionsHtml === 'function')
      ? window.SP.Drawer.buildProductSectionsHtml(product, state)
      : buildFallbackProductBodyHtml(product, state, productById);

    var stateBadge = isPinned
      ? '<span class="sp-inspector-state-badge is-pinned">Đã ghim</span>'
      : '<span class="sp-inspector-state-badge is-preview">Xem trước khi rê chuột</span>';

    var actionsHtml = isPinned
      ? '<button type="button" class="sp-inspector-btn" data-inspector-action="unpin">× Bỏ ghim</button>'
      : '<button type="button" class="sp-inspector-btn is-primary" data-inspector-action="pin-preview">Ghim chi tiết</button>' +
        '<button type="button" class="sp-inspector-btn" data-inspector-action="back-overview">← Tổng quan</button>';
    var focusBtnHtml = hasFocusStage(product)
      ? '<button type="button" class="sp-inspector-btn sp-inspector-btn--focus" data-inspector-action="open-focus" data-product-id="' + escapeHtml(product.id) + '" title="Mở trình chiếu toàn màn hình (Phím F)">' +
          EXPAND_ICON_SVG + '<span>Trình chiếu toàn màn hình</span>' +
        '</button>'
      : '';
    var quickLinksHtml = buildQuickActionsHtml(product, 'inspector');

    return (
      '<div class="sp-inspector-header">' +
      '<div class="sp-inspector-top-row">' +
      '<div class="sp-inspector-identity">' +
      '<div class="sp-inspector-medallion">' + iconMarkup + '</div>' +
      '<div>' +
      '<div class="sp-inspector-badges">' +
      stateBadge +
      '<span class="sp-cat-badge" style="--cat-color:' + escapeHtml(catColor) + '">' +
      '<span class="sp-cat-dot"></span>' + escapeHtml(catName) +
      '</span>' +
      (licMeta
        ? '<span class="sp-inspector-lic-pill ' + licMeta.variant + '" title="' + escapeHtml(licMeta.title) + '">' + escapeHtml(licMeta.label) + '</span>'
        : '') +
      (product.poweredBy ? '<span class="sp-powered-badge">' + escapeHtml(product.poweredBy) + '</span>' : '') +
      '</div>' +
      '<h3 class="sp-inspector-title">' + escapeHtml(product.fullName || product.name) + '</h3>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="sp-inspector-actions">' + actionsHtml + focusBtnHtml + quickLinksHtml + '</div>' +
      '</div>' +
      '<div class="sp-inspector-body">' + sectionsHtml + '</div>'
    );
  }

  function buildInspectorCoreLayerHtml(layer, isPinned, state, productById) {
    var sectionsHtml = (window.SP.Drawer && typeof window.SP.Drawer.buildCoreLayerSectionsHtml === 'function')
      ? window.SP.Drawer.buildCoreLayerSectionsHtml(layer, state)
      : buildFallbackCoreBodyHtml(layer, productById);

    var stateBadge = isPinned
      ? '<span class="sp-inspector-state-badge is-pinned">Đã ghim</span>'
      : '<span class="sp-inspector-state-badge is-preview">Xem trước khi rê chuột</span>';

    var actionsHtml = isPinned
      ? '<button type="button" class="sp-inspector-btn" data-inspector-action="unpin">× Bỏ ghim</button>'
      : '<button type="button" class="sp-inspector-btn is-primary" data-inspector-action="pin-preview">Ghim chi tiết</button>' +
        '<button type="button" class="sp-inspector-btn" data-inspector-action="back-overview">← Tổng quan</button>';

    return (
      '<div class="sp-inspector-header">' +
      '<div class="sp-inspector-top-row">' +
      '<div class="sp-inspector-identity">' +
      '<div class="sp-inspector-medallion is-core"><span style="font-weight:800;font-size:15px;">#' + escapeHtml(layer.ringIndex) + '</span></div>' +
      '<div>' +
      '<div class="sp-inspector-badges">' +
      stateBadge +
      '<span class="sp-powered-badge">' + escapeHtml(layer.enLabel) + '</span>' +
      '</div>' +
      '<h3 class="sp-inspector-title">' + escapeHtml(layer.viTitle || layer.enLabel) + '</h3>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="sp-inspector-actions">' + actionsHtml + '</div>' +
      '</div>' +
      '<div class="sp-inspector-body">' + sectionsHtml + '</div>'
    );
  }

  function extractProductHighlightPoints(product, maxCount) {
    var limit = maxCount || 3;
    var points = [];
    var prodUcs = Array.isArray(product && product.productUseCases) ? product.productUseCases : [];
    var k;
    if (prodUcs.length > 0) {
      for (k = 0; k < prodUcs.length && points.length < limit; k++) {
        if (prodUcs[k] && prodUcs[k].title) {
          points.push(prodUcs[k].title);
        }
      }
      return points;
    }
    var strengths = Array.isArray(product && product.strengths) ? product.strengths : [];
    for (k = 0; k < strengths.length && points.length < limit; k++) {
      if (strengths[k]) {
        points.push(strengths[k]);
      }
    }
    return points;
  }

  function resolvePrereqProducts(product, productById) {
    var prereqIds = Array.isArray(product && product.requiresBefore) ? product.requiresBefore : [];
    var resolved = [];
    for (var k = 0; k < prereqIds.length; k++) {
      var tp = productById && productById[prereqIds[k]];
      if (tp && tp.id !== product.id) resolved.push(tp);
    }
    return resolved;
  }

  function resolveIncludedProducts(product, productById) {
    var incIds = Array.isArray(product && product.includesProducts) ? product.includesProducts : [];
    var resolved = [];
    for (var k = 0; k < incIds.length; k++) {
      var tp = productById && productById[incIds[k]];
      if (tp && tp.id !== product.id) resolved.push(tp);
    }
    return resolved;
  }

  function getConsultPitch(product) {
    var cp = (product && product.consultPitch && typeof product.consultPitch === 'object') ? product.consultPitch : {};
    var pos = (product && product.positioning) || {};
    var lic = (product && product.licensing) || {};
    var highlights = Array.isArray(cp.keyHighlights) && cp.keyHighlights.length > 0
      ? cp.keyHighlights.slice(0, 3)
      : extractProductHighlightPoints(product, 3);
    var coreCapabilities = Array.isArray(cp.coreCapabilities) ? cp.coreCapabilities : [];
    var coreChips = Array.isArray(cp.coreChips) && cp.coreChips.length > 0
      ? cp.coreChips
      : coreCapabilities.map(function (c) { return c && c.name ? c.name : ''; }).filter(Boolean);
    var addonChips = Array.isArray(cp.addonChips) ? cp.addonChips : [];
    var standoutFeatures = Array.isArray(cp.standoutFeatures) ? cp.standoutFeatures : [];
    var standoutTiles = Array.isArray(cp.standoutTiles) ? cp.standoutTiles : [];
    var tierLadder = Array.isArray(cp.tierLadder) ? cp.tierLadder : [];
    var kpiStrip = Array.isArray(cp.kpiStrip) ? cp.kpiStrip : [];
    var isVisualBento = cp.layout === 'visual-bento' && standoutTiles.length > 0;
    return {
      layout: cp.layout || '',
      isVisualBento: isVisualBento,
      badgeLabel: cp.badgeLabel || '',
      coreSectionLabel: cp.coreSectionLabel || 'Nền tảng cốt lõi',
      standoutSectionLabel: cp.standoutSectionLabel || 'Điểm nổi trội Sophos',
      coreCapabilities: coreCapabilities,
      coreChips: coreChips,
      addonChips: addonChips,
      standoutFeatures: standoutFeatures,
      standoutTiles: standoutTiles,
      tierLadder: tierLadder,
      kpiStrip: kpiStrip,
      hasLayeredPitch: !isVisualBento && coreCapabilities.length > 0 && standoutFeatures.length > 0,
      problemSolved: cp.problemSolved || product.shortSummary || pos.headline || '',
      bestFor: cp.bestFor || pos.idealCustomer || '',
      pricingSummary: cp.pricingSummary || lic.metric || getLicensingSummaryText(getLicensingPillMeta(product)),
      keyHighlights: highlights,
      quickLinks: (cp.quickLinks && typeof cp.quickLinks === 'object') ? cp.quickLinks : null
    };
  }

  function buildVisualTierLadderHtml(ladder, interactive) {
    if (!Array.isArray(ladder) || !ladder.length) return '';
    var hasIncluded = ladder.some(function (s) { return s && s.state === 'included'; });
    var stepsHtml = ladder.map(function (step, idx) {
      var st = step.state || 'next';
      var prefix = st === 'included' ? '✓ ' : (st === 'current' ? '● ' : '');
      var sep = idx > 0 ? '<span class="sp-tier-arrow" aria-hidden="true">›</span>' : '';
      var cls = 'sp-tier-step is-' + st;
      if (interactive && st !== 'current' && step.productId) {
        return (
          sep +
          '<button type="button" class="' + cls + ' is-clickable" data-spotlight-jump="' + escapeHtml(step.productId) + '">' +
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

  function buildVisualKpiStripHtml(kpiStrip) {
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

  function buildVisualCoreSectionHtml(pitch) {
    if (!pitch.coreChips.length && !pitch.addonChips.length) return '';
    var coreHtml = pitch.coreChips.map(function (chip) {
      var isIncChip = chip.indexOf('✓') === 0;
      return '<span class="sp-pop-core-chip' + (isIncChip ? ' is-included-chip' : '') + '">' + escapeHtml(chip) + '</span>';
    }).join('');
    var addonHtml = pitch.addonChips.map(function (chip) {
      return '<span class="sp-pop-addon-chip">' + escapeHtml(chip) + '</span>';
    }).join('');
    return (
      '<div class="sp-pop-section">' +
        '<div class="sp-pop-section-label">' + escapeHtml(pitch.coreSectionLabel) + '</div>' +
        '<div class="sp-pop-core-chips">' + coreHtml + addonHtml + '</div>' +
      '</div>'
    );
  }

  function buildVisualTileGridHtml(tiles, limit, iconSize) {
    if (!Array.isArray(tiles) || !tiles.length) return '';
    var slice = limit ? tiles.slice(0, limit) : tiles;
    var sz = iconSize || 16;
    return (
      '<div class="sp-visual-tile-grid">' +
        slice.map(function (t) {
          var ico = window.SP.renderIcon ? window.SP.renderIcon(t.icon || 'shield', sz) : '';
          return (
            '<div class="sp-visual-tile">' +
              '<span class="sp-visual-tile-icon">' + ico + '</span>' +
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

  function formatIncludedShortLabel(prod) {
    if (!prod) return '';
    if (prod.id === 'sophos-endpoint') return 'Endpoint';
    return prod.name || prod.fullName || '';
  }

  function getEffectivePopoverBadge(product, includedProds, licMeta, pitch) {
    if (Array.isArray(includedProds) && includedProds.length > 0) {
      var shortNames = includedProds.map(formatIncludedShortLabel);
      return {
        variant: 'is-included',
        label: 'Gồm ' + shortNames.join(' + '),
        title: 'Gói này đã bao gồm sẵn ' + includedProds.map(function (ip) { return ip.fullName || ip.name; }).join(', ')
      };
    }
    if (pitch && pitch.badgeLabel) {
      return {
        variant: (licMeta && licMeta.variant) || 'is-standalone',
        label: pitch.badgeLabel,
        title: (licMeta && licMeta.title) || pitch.badgeLabel
      };
    }
    return licMeta;
  }

  function buildQuickActionsHtml(product, variant) {
    var pitch = getConsultPitch(product);
    var ql = pitch.quickLinks;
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

  function getLicensingSummaryText(licMeta) {
    if (licMeta && licMeta.label === 'Độc lập / Add-on') {
      return 'Độc lập hoặc bổ sung — không bắt buộc gói nền tảng';
    }
    if (licMeta && licMeta.variant === 'is-addon') {
      return 'Gói bổ sung (Add-on) — xem điều kiện nền tảng';
    }
    return (licMeta && licMeta.variant === 'is-hardware')
      ? 'Phần cứng + Thuê bao — triển khai độc lập'
      : 'Theo User / Thiết bị — triển khai độc lập';
  }

  function buildHoverPopoverProductHtml(product, catById, productById, isPresentationView) {
    var cat = catById[product.category];
    var catColor = getCategoryLightColor(cat || product.category);
    var catName = (cat && (cat.shortName || cat.name)) || product.category || 'Giải pháp';
    var licMeta = getLicensingPillMeta(product);
    var iconMarkup = window.SP.renderIcon ? window.SP.renderIcon(product.iconKey, 19) : '';
    var pitch = getConsultPitch(product);
    var prereqs = resolvePrereqProducts(product, productById);
    var includedProds = resolveIncludedProducts(product, productById);
    var badgeMeta = getEffectivePopoverBadge(product, includedProds, licMeta, pitch);

    var includedStripHtml = '';
    if (includedProds.length > 0) {
      includedStripHtml =
        '<div class="sp-hover-popover-lic is-included">' +
        '<span class="sp-hover-popover-lic-label">✓ Đã bao gồm:</span>' +
        '<span class="sp-hover-popover-included-list">' +
        includedProds.map(function (ip) {
          return '<span class="sp-hover-popover-included-pill">✓ ' + escapeHtml(ip.name || ip.fullName) + '</span>';
        }).join('') +
        '</span>' +
        '</div>';
    }

    var prereqStripHtml = '';
    if (prereqs.length > 0) {
      prereqStripHtml =
        '<div class="sp-hover-popover-lic is-prereq">' +
        '<span class="sp-hover-popover-lic-label">Cần có trước:</span>' +
        '<span class="sp-hover-popover-prereq-list">' +
        prereqs.map(function (tp) {
          return '<span class="sp-hover-popover-prereq-pill">' + escapeHtml(tp.fullName || tp.name) + '</span>';
        }).join('') +
        '</span>' +
        '</div>';
    }

    var bodyHtml = '';
    var hintText = isPresentationView
      ? 'Nhấn để mở thẻ tư vấn &amp; xem nhanh Tab 3 · 4 · 6'
      : 'Nhấn để ghim chi tiết ở bảng bên phải';

    if (pitch.isVisualBento) {
      var tileLimit = isPresentationView ? 4 : 2;
      var tileIconSize = isPresentationView ? 18 : 16;
      bodyHtml =
        buildVisualTierLadderHtml(pitch.tierLadder, false) +
        (isPresentationView ? buildVisualKpiStripHtml(pitch.kpiStrip) : '') +
        buildVisualCoreSectionHtml(pitch) +
        prereqStripHtml +
        '<div class="sp-pop-section is-standout">' +
          '<div class="sp-pop-section-label is-standout">★ ' + escapeHtml(pitch.standoutSectionLabel) + '</div>' +
          buildVisualTileGridHtml(pitch.standoutTiles, tileLimit, tileIconSize) +
        '</div>';
      if (isPresentationView) {
        hintText = hasFocusStage(product)
          ? 'Nhấn xem thẻ tóm tắt • Nhấn ⤢ (phím F) để trình chiếu toàn màn hình'
          : 'Nhấn để mở thẻ tư vấn &amp; xem nhanh Tab 3 · 4 · 6';
      } else if (hasFocusStage(product)) {
        hintText = 'Nhấn để ghim chi tiết bên phải • Hỗ trợ trình chiếu toàn màn hình';
      }
    } else if (pitch.hasLayeredPitch) {
      var standoutSlice = pitch.standoutFeatures.slice(0, isPresentationView ? 4 : 3);
      bodyHtml =
        '<div class="sp-pop-section">' +
          '<div class="sp-pop-section-label">' + escapeHtml(pitch.coreSectionLabel) + '</div>' +
          '<div class="sp-pop-core-chips">' +
            pitch.coreChips.map(function (chip) {
              return '<span class="sp-pop-core-chip">' + escapeHtml(chip) + '</span>';
            }).join('') +
          '</div>' +
        '</div>' +
        includedStripHtml +
        prereqStripHtml +
        '<div class="sp-pop-section is-standout">' +
          '<div class="sp-pop-section-label is-standout">★ ' + escapeHtml(pitch.standoutSectionLabel) + '</div>' +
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
        hintText = 'Nhấn để xem chi tiết đầy đủ &amp; mô hình cấp phép';
      }
    } else {
      var consultRowsHtml = '<div class="sp-hover-popover-consult">';
      if (isPresentationView && pitch.bestFor) {
        consultRowsHtml +=
          '<div class="sp-hover-popover-kv">' +
          '<span class="sp-hover-popover-kv-k">Phù hợp:</span>' +
          '<span class="sp-hover-popover-kv-v">' + escapeHtml(pitch.bestFor) + '</span>' +
          '</div>';
      }
      if (pitch.pricingSummary) {
        consultRowsHtml +=
          '<div class="sp-hover-popover-kv">' +
          '<span class="sp-hover-popover-kv-k">Tính phí:</span>' +
          '<span class="sp-hover-popover-kv-v">' + escapeHtml(pitch.pricingSummary) + '</span>' +
          '</div>';
      }
      consultRowsHtml += '</div>';

      bodyHtml =
        (pitch.problemSolved ? '<div class="sp-hover-popover-headline">' + escapeHtml(pitch.problemSolved) + '</div>' : '') +
        includedStripHtml +
        prereqStripHtml +
        consultRowsHtml;
    }

    return (
      '<div class="sp-hover-popover-accent" style="background:' + escapeHtml(catColor) + '"></div>' +
      '<div class="sp-hover-popover-inner' + (!isPresentationView ? ' is-compact-peek' : '') + '" style="--pop-cat-color:' + escapeHtml(catColor) + '">' +
      '<div class="sp-hover-popover-head">' +
      '<div class="sp-hover-popover-medallion">' + iconMarkup + '</div>' +
      '<div class="sp-hover-popover-title-wrap">' +
      '<div class="sp-hover-popover-badges">' +
      '<span class="sp-cat-badge" style="--cat-color:' + escapeHtml(catColor) + '">' +
      '<span class="sp-cat-dot"></span>' + escapeHtml(catName) +
      '</span>' +
      (badgeMeta
        ? '<span class="sp-inspector-lic-pill ' + badgeMeta.variant + '">' + escapeHtml(badgeMeta.label) + '</span>'
        : '') +
      (product.poweredBy ? '<span class="sp-powered-badge">' + escapeHtml(product.poweredBy) + '</span>' : '') +
      '</div>' +
      '<h4 class="sp-hover-popover-title">' + escapeHtml(product.fullName || product.name) + '</h4>' +
      '</div>' +
      '</div>' +
      bodyHtml +
      '<div class="sp-hover-popover-hint">' + hintText + '</div>' +
      '</div>'
    );
  }

  function buildHoverPopoverLayerHtml(layer, totalWheelCount) {
    var metrics = Array.isArray(layer.keyMetrics) ? layer.keyMetrics.slice(0, 4) : [];

    return (
      '<div class="sp-hover-popover-accent" style="background:#005BC8"></div>' +
      '<div class="sp-hover-popover-inner" style="--pop-cat-color:#005BC8">' +
      '<div class="sp-hover-popover-head">' +
      '<div class="sp-hover-popover-medallion is-core">#' + escapeHtml(layer.ringIndex) + '</div>' +
      '<div class="sp-hover-popover-title-wrap">' +
      '<div class="sp-hover-popover-badges">' +
      '<span class="sp-spotlight-ring-badge">Lớp lõi #' + escapeHtml(layer.ringIndex) + ' / 4</span>' +
      '<span class="sp-powered-badge">' + escapeHtml(layer.enLabel) + '</span>' +
      '</div>' +
      '<h4 class="sp-hover-popover-title">' + escapeHtml(layer.viTitle || layer.enLabel) + '</h4>' +
      '</div>' +
      '</div>' +
      (layer.shortSummary ? '<div class="sp-hover-popover-headline">' + escapeHtml(layer.shortSummary) + '</div>' : '') +
      (metrics.length > 0
        ? '<div class="sp-hover-popover-metrics">' +
          metrics.map(function (m) {
            return '<div class="sp-hover-popover-metric-chip">' + escapeHtml(m) + '</div>';
          }).join('') +
          '</div>'
        : '') +
      '<div class="sp-hover-popover-hint">Kết nối đồng bộ toàn bộ ' + escapeHtml(totalWheelCount) + ' giải pháp • Nhấn để ghim chi tiết</div>' +
      '</div>'
    );
  }

  function buildPresentationProductPopupHtml(product, wheelProducts, catById, productById) {
    var cat = catById[product.category];
    var catColor = getCategoryLightColor(cat || product.category);
    var catName = (cat && (cat.shortName || cat.name)) || product.category || 'Giải pháp';
    var licMeta = getLicensingPillMeta(product);
    var iconMarkup = window.SP.renderIcon ? window.SP.renderIcon(product.iconKey, 28) : '';
    var pitch = getConsultPitch(product);

    var slideIdx = 0;
    for (var i = 0; i < wheelProducts.length; i++) {
      if (wheelProducts[i] && wheelProducts[i].id === product.id) {
        slideIdx = i;
        break;
      }
    }
    var totalSlides = wheelProducts.length || 1;
    var progressPct = Math.round(((slideIdx + 1) / totalSlides) * 100);
    var points = pitch.keyHighlights;
    var prereqs = resolvePrereqProducts(product, productById);
    var includedProds = resolveIncludedProducts(product, productById);
    var badgeMeta = getEffectivePopoverBadge(product, includedProds, licMeta, pitch);

    var includedBlockHtml = '';
    if (includedProds.length > 0) {
      var includedChips = includedProds.map(function (ip) {
        return (
          '<button type="button" class="sp-spotlight-included-chip" data-spotlight-jump="' + escapeHtml(ip.id) + '">' +
          '✓ ' + escapeHtml(ip.fullName || ip.name) + ' →' +
          '</button>'
        );
      });
      includedBlockHtml =
        '<div class="sp-spotlight-lic is-included">' +
        '<span class="sp-spotlight-lic-label">✓ Đã bao gồm sẵn (không cần mua trùng):</span>' +
        '<div class="sp-spotlight-prereq-list">' + includedChips.join('') + '</div>' +
        '</div>';
    }

    var prereqChips = prereqs.map(function (tp) {
      return (
        '<button type="button" class="sp-spotlight-prereq-chip" data-spotlight-jump="' + escapeHtml(tp.id) + '">' +
        escapeHtml(tp.fullName || tp.name) + ' →' +
        '</button>'
      );
    });

    var licStripHtml = '';
    if (prereqChips.length > 0) {
      licStripHtml =
        '<div class="sp-spotlight-lic is-prereq">' +
        '<span class="sp-spotlight-lic-label">Cần có nền tảng trước:</span>' +
        '<div class="sp-spotlight-prereq-list">' + prereqChips.join('') + '</div>' +
        (pitch.pricingSummary ? '<div class="sp-spotlight-lic-sub">Tính phí: ' + escapeHtml(pitch.pricingSummary) + '</div>' : '') +
        '</div>';
    } else {
      licStripHtml =
        '<div class="sp-spotlight-lic is-standalone">' +
        '<span class="sp-spotlight-lic-label">Tính phí &amp; Triển khai:</span>' +
        '<span>' + escapeHtml(pitch.pricingSummary) + '</span>' +
        '</div>';
    }

    var quickActionsHtml = buildQuickActionsHtml(product, 'spotlight');

    var spotlightBodyHtml = '';
    if (pitch.isVisualBento) {
      spotlightBodyHtml =
        buildVisualTierLadderHtml(pitch.tierLadder, true) +
        buildVisualKpiStripHtml(pitch.kpiStrip) +
        buildVisualCoreSectionHtml(pitch) +
        '<div class="sp-pop-section is-standout">' +
          '<div class="sp-pop-section-label is-standout">★ ' + escapeHtml(pitch.standoutSectionLabel) + '</div>' +
          buildVisualTileGridHtml(pitch.standoutTiles, 6, 19) +
        '</div>' +
        licStripHtml;
    } else if (pitch.hasLayeredPitch) {
      spotlightBodyHtml =
        '<div class="sp-spot-section">' +
          '<div class="sp-pop-section-label">' + escapeHtml(pitch.coreSectionLabel) + '</div>' +
          '<div class="sp-spot-core-grid">' +
            pitch.coreCapabilities.map(function (cap) {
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
          '<div class="sp-pop-section-label is-standout">★ ' + escapeHtml(pitch.standoutSectionLabel) + '</div>' +
          '<ul class="sp-spotlight-points sp-spotlight-standouts">' +
            pitch.standoutFeatures.map(function (sf) {
              return '<li><strong>' + escapeHtml(sf.title) + ':</strong> ' + escapeHtml(sf.detail) + '</li>';
            }).join('') +
          '</ul>' +
        '</div>' +
        licStripHtml;
    } else {
      spotlightBodyHtml =
        (pitch.problemSolved ? '<div class="sp-spotlight-headline">' + escapeHtml(pitch.problemSolved) + '</div>' : '') +
        includedBlockHtml +
        (pitch.bestFor
          ? '<div class="sp-spotlight-fit-box">' +
            '<span class="sp-spotlight-fit-label">Phù hợp với khách hàng</span>' +
            '<p class="sp-spotlight-summary">' + escapeHtml(pitch.bestFor) + '</p>' +
            '</div>'
          : (product.shortSummary ? '<p class="sp-spotlight-summary">' + escapeHtml(product.shortSummary) + '</p>' : '')) +
        (points.length > 0
          ? '<ul class="sp-spotlight-points">' +
            points.map(function (pt) {
              return '<li>' + escapeHtml(pt) + '</li>';
            }).join('') +
            '</ul>'
          : '') +
        licStripHtml;
    }

    return (
      '<div class="sp-spotlight-backdrop" data-spotlight-backdrop="1">' +
      '<div class="sp-spotlight-modal' + (pitch.isVisualBento ? ' is-visual-bento' : '') + '" role="dialog" aria-modal="true" aria-labelledby="sp-spotlight-title" style="--spot-cat-color:' + escapeHtml(catColor) + '">' +
      '<div class="sp-spotlight-accent" style="background:' + escapeHtml(catColor) + '"></div>' +
      '<div class="sp-spotlight-progress" aria-hidden="true"><div class="sp-spotlight-progress-fill" style="width:' + progressPct + '%;background:' + escapeHtml(catColor) + '"></div></div>' +
      '<div class="sp-spotlight-header">' +
      '<div class="sp-spotlight-identity">' +
      '<div class="sp-spotlight-medallion">' + iconMarkup + '</div>' +
      '<div class="sp-spotlight-title-wrap">' +
      '<div class="sp-spotlight-badges">' +
      '<span class="sp-cat-badge" style="--cat-color:' + escapeHtml(catColor) + '">' +
      '<span class="sp-cat-dot"></span>' + escapeHtml(catName) +
      '</span>' +
      (badgeMeta
        ? '<span class="sp-inspector-lic-pill ' + badgeMeta.variant + '" title="' + escapeHtml(badgeMeta.title) + '">' + escapeHtml(badgeMeta.label) + '</span>'
        : '') +
      (product.poweredBy ? '<span class="sp-powered-badge">' + escapeHtml(product.poweredBy) + '</span>' : '') +
      '<span class="sp-spotlight-counter">' + (slideIdx + 1) + ' / ' + totalSlides + '</span>' +
      '</div>' +
      '<h3 class="sp-spotlight-title" id="sp-spotlight-title">' + escapeHtml(product.fullName || product.name) + '</h3>' +
      (product.productType ? '<p class="sp-spotlight-type">' + escapeHtml(product.productType) + '</p>' : '') +
      '</div>' +
      '</div>' +
      '<div class="sp-spotlight-head-actions">' +
      (hasFocusStage(product)
        ? '<button type="button" class="sp-spotlight-expand-btn" data-spotlight-action="expand-focus" title="Mở trình chiếu toàn màn hình (Phím F)">' +
            EXPAND_ICON_SVG + '<span>Toàn màn hình</span>' +
          '</button>'
        : '') +
      '<button type="button" class="sp-spotlight-close" data-spotlight-action="close" aria-label="Đóng thẻ thuyết trình">✕</button>' +
      '</div>' +
      '</div>' +
      '<div class="sp-spotlight-body">' +
      spotlightBodyHtml +
      '</div>' +
      quickActionsHtml +
      '<div class="sp-spotlight-footer">' +
      '<div class="sp-spotlight-nav">' +
      '<button type="button" class="sp-spotlight-btn" data-spotlight-action="prev">← Trước</button>' +
      '<button type="button" class="sp-spotlight-btn" data-spotlight-action="next">Tiếp →</button>' +
      '</div>' +
      '<button type="button" class="sp-spotlight-btn is-primary" data-spotlight-action="full-detail">Xem chi tiết sản phẩm</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function buildPresentationLayerPopupHtml(layer, layerByRing, totalWheelCount) {
    var metrics = Array.isArray(layer.keyMetrics) ? layer.keyMetrics.slice(0, 4) : [];
    var benefits = Array.isArray(layer.customerBenefits) ? layer.customerBenefits.slice(0, 2) : [];
    var layerPct = Math.round(((Number(layer.ringIndex) || 1) / 4) * 100);

    return (
      '<div class="sp-spotlight-backdrop" data-spotlight-backdrop="1">' +
      '<div class="sp-spotlight-modal" role="dialog" aria-modal="true" aria-labelledby="sp-spotlight-title" style="--spot-cat-color:#005BC8">' +
      '<div class="sp-spotlight-accent" style="background:#005BC8"></div>' +
      '<div class="sp-spotlight-progress" aria-hidden="true"><div class="sp-spotlight-progress-fill" style="width:' + layerPct + '%;background:#005BC8"></div></div>' +
      '<div class="sp-spotlight-header">' +
      '<div class="sp-spotlight-identity">' +
      '<div class="sp-spotlight-medallion is-core">#' + escapeHtml(layer.ringIndex) + '</div>' +
      '<div class="sp-spotlight-title-wrap">' +
      '<div class="sp-spotlight-badges">' +
      '<span class="sp-spotlight-ring-badge">Lớp lõi #' + escapeHtml(layer.ringIndex) + ' / 4</span>' +
      '<span class="sp-powered-badge">' + escapeHtml(layer.enLabel) + '</span>' +
      '</div>' +
      '<h3 class="sp-spotlight-title" id="sp-spotlight-title">' + escapeHtml(layer.viTitle || layer.enLabel) + '</h3>' +
      '<p class="sp-spotlight-type">Kiến trúc Sophos Fusion — kết nối đồng bộ cùng ' + escapeHtml(totalWheelCount) + ' giải pháp</p>' +
      '</div>' +
      '</div>' +
      '<button type="button" class="sp-spotlight-close" data-spotlight-action="close" aria-label="Đóng thẻ thuyết trình">✕</button>' +
      '</div>' +
      '<div class="sp-spotlight-body">' +
      (layer.shortSummary ? '<div class="sp-spotlight-headline">' + escapeHtml(layer.shortSummary) + '</div>' : '') +
      (metrics.length > 0
        ? '<div class="sp-spotlight-metrics">' +
          metrics.map(function (m) {
            return '<div class="sp-spotlight-metric-chip">' + escapeHtml(m) + '</div>';
          }).join('') +
          '</div>'
        : '') +
      (benefits.length > 0
        ? '<ul class="sp-spotlight-points">' +
          benefits.map(function (b) {
            return '<li>' + escapeHtml(b) + '</li>';
          }).join('') +
          '</ul>'
        : '') +
      '</div>' +
      '<div class="sp-spotlight-footer">' +
      '<div class="sp-spotlight-nav">' +
      '<button type="button" class="sp-spotlight-btn" data-spotlight-action="prev">← Lớp trước</button>' +
      '<button type="button" class="sp-spotlight-btn" data-spotlight-action="next">Lớp tiếp →</button>' +
      '</div>' +
      '<button type="button" class="sp-spotlight-btn is-primary" data-spotlight-action="full-detail">Xem chi tiết đầy đủ</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function buildFocusStageHtml(product, wheelProducts, catById, productById) {
    if (!hasFocusStage(product)) return '';
    var fs = product.consultPitch.focusStage;
    var cat = catById[product.category];
    var catColor = getCategoryLightColor(cat || product.category);
    var catName = (cat && (cat.shortName || cat.name)) || product.category || 'Giải pháp';
    var licMeta = getLicensingPillMeta(product);
    var coreIconMarkup = window.SP.renderIcon ? window.SP.renderIcon(product.iconKey, 32) : '';
    var pitch = getConsultPitch(product);
    var includedProds = resolveIncludedProducts(product, productById);
    var badgeMeta = getEffectivePopoverBadge(product, includedProds, licMeta, pitch);
    var prodIdx = -1;
    for (var wi = 0; wi < (wheelProducts || []).length; wi++) {
      if (wheelProducts[wi] && wheelProducts[wi].id === product.id) {
        prodIdx = wi;
        break;
      }
    }
    var totalWheel = (wheelProducts && wheelProducts.length) || 16;
    var posLabel = (prodIdx >= 0 ? (prodIdx < 9 ? '0' + (prodIdx + 1) : String(prodIdx + 1)) : '01') + ' / ' + totalWheel;

    var kpis = Array.isArray(fs.kpis) ? fs.kpis.slice(0, 4) : [];
    var kpisHtml = kpis.length
      ? '<div class="sp-orbit-core-kpis sp-orbit-kpi-strip">' +
          kpis.map(function (k) {
            return (
              '<div class="sp-focus-kpi-card">' +
                '<strong class="sp-focus-kpi-val">' + escapeHtml(k.value) + '</strong>' +
                '<span class="sp-focus-kpi-lbl">' + escapeHtml(k.label) + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      : '';

    var tiles = Array.isArray(pitch.standoutTiles) ? pitch.standoutTiles.slice(0, 6) : [];
    var isSixPillars = tiles.length > 4;
    var tileDetails = Array.isArray(fs.tileDetails) ? fs.tileDetails : [];
    var tileScenarios = Array.isArray(fs.tileScenarios) ? fs.tileScenarios : [];

    var ORBIT_PATHS = isSixPillars
      ? [
          { idx: 0, side: 'left', pos: 'top', d: 'M 600 200 C 505 200, 488 91, 408 91' },
          { idx: 2, side: 'left', pos: 'mid', d: 'M 600 200 C 510 200, 450 200, 378 200' },
          { idx: 4, side: 'left', pos: 'bot', d: 'M 600 200 C 505 200, 488 309, 408 309' },
          { idx: 1, side: 'right', pos: 'top', d: 'M 600 200 C 695 200, 712 91, 792 91' },
          { idx: 3, side: 'right', pos: 'mid', d: 'M 600 200 C 690 200, 750 200, 822 200' },
          { idx: 5, side: 'right', pos: 'bot', d: 'M 600 200 C 695 200, 712 309, 792 309' }
        ]
      : [
          { idx: 0, side: 'left', pos: 'top', d: 'M 600 200 C 505 200, 488 127, 408 127' },
          { idx: 2, side: 'left', pos: 'bot', d: 'M 600 200 C 505 200, 488 273, 408 273' },
          { idx: 1, side: 'right', pos: 'top', d: 'M 600 200 C 695 200, 712 127, 792 127' },
          { idx: 3, side: 'right', pos: 'bot', d: 'M 600 200 C 695 200, 712 273, 792 273' }
        ];

    var orbitPathsSvg = ORBIT_PATHS.map(function (p) {
      if (!tiles[p.idx]) return '';
      return (
        '<path class="sp-orbit-link" data-orbit-link="' + p.idx + '" d="' + p.d + '"/>' +
        '<path class="sp-orbit-pulse" data-orbit-link="' + p.idx + '" d="' + p.d + '"/>'
      );
    }).join('');

    var outerRy = isSixPillars ? '158' : '128';
    var innerRy = isSixPillars ? '132' : '104';
    var orbitSvgHtml =
      '<svg class="sp-orbit-svg" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">' +
        '<ellipse class="sp-orbit-guide-ellipse" cx="600" cy="200" rx="355" ry="' + outerRy + '"/>' +
        '<ellipse class="sp-orbit-guide-ellipse is-inner" cx="600" cy="200" rx="198" ry="' + innerRy + '"/>' +
        orbitPathsSvg +
      '</svg>';

    function buildOrbitSatelliteCardHtml(idx, side, pos) {
      var t = tiles[idx];
      if (!t) return '';
      var ico = window.SP.renderIcon ? window.SP.renderIcon(t.icon || 'shield', 22) : '';
      return (
        '<button type="button" class="sp-focus-bento-card" data-orbit-idx="' + idx + '" ' +
        'data-orbit-side="' + side + '" data-orbit-pos="' + pos + '" aria-pressed="false">' +
          '<span class="sp-focus-bento-icon">' + ico + '</span>' +
          '<span class="sp-focus-bento-copy">' +
            '<span class="sp-focus-bento-title-row">' +
              '<strong class="sp-focus-bento-title">' + escapeHtml(t.title) + '</strong>' +
              '<span class="sp-orbit-sat-num">0' + (idx + 1) + '</span>' +
            '</span>' +
            (t.sub ? '<span class="sp-focus-bento-desc">' + escapeHtml(t.sub) + '</span>' : '') +
          '</span>' +
        '</button>'
      );
    }

    var leftSatellitesHtml =
      '<div class="sp-orbit-col is-left">' +
        buildOrbitSatelliteCardHtml(0, 'left', 'top') +
        (isSixPillars
          ? buildOrbitSatelliteCardHtml(2, 'left', 'mid') + buildOrbitSatelliteCardHtml(4, 'left', 'bot')
          : buildOrbitSatelliteCardHtml(2, 'left', 'bot')) +
      '</div>';

    var rightSatellitesHtml =
      '<div class="sp-orbit-col is-right">' +
        buildOrbitSatelliteCardHtml(1, 'right', 'top') +
        (isSixPillars
          ? buildOrbitSatelliteCardHtml(3, 'right', 'mid') + buildOrbitSatelliteCardHtml(5, 'right', 'bot')
          : buildOrbitSatelliteCardHtml(3, 'right', 'bot')) +
      '</div>';

    var coreBadgeText = fs.coreBadge || (badgeMeta && badgeMeta.label) || catName;
    var coreTitleText = product.fullName || product.name || '';
    var coreTitleCls = coreTitleText.length > 20 ? ' is-long-title' : '';
    var centerCoreHtml =
      '<div class="sp-orbit-core-col">' +
        '<div class="sp-orbit-core-wrap">' +
          '<div class="sp-orbit-core-halo" aria-hidden="true"></div>' +
          '<div class="sp-orbit-core-orbit" aria-hidden="true"></div>' +
          '<div class="sp-orbit-core">' +
            '<div class="sp-orbit-core-badge">' + escapeHtml(coreBadgeText) + '</div>' +
            '<div class="sp-orbit-core-icon">' + coreIconMarkup + '</div>' +
            '<h2 class="sp-orbit-core-title' + coreTitleCls + '" id="sp-focus-stage-title">' + escapeHtml(coreTitleText) + '</h2>' +
            '<p class="sp-orbit-core-sub">' + escapeHtml(fs.tagline || pitch.problemSolved || '') + '</p>' +
          '</div>' +
        '</div>' +
      '</div>';

    var ribbonDefaultHtml =
      '<div class="sp-orbit-ribbon-pane is-active" data-orbit-ribbon="default">' +
        '<div class="sp-orbit-ribbon-core">' +
          buildVisualCoreSectionHtml(pitch) +
        '</div>' +
        '<div class="sp-orbit-ribbon-fit">' +
          (pitch.bestFor
            ? '<div class="sp-focus-fit-strip">' +
                '<span class="sp-focus-fit-k">Phù hợp nhất với:</span>' +
                '<span class="sp-focus-fit-v">' + escapeHtml(pitch.bestFor) + '</span>' +
              '</div>'
            : '') +
          '<span class="sp-orbit-hint-pill">Chọn một trụ cột năng lực bên trên để xem chi tiết</span>' +
        '</div>' +
      '</div>';

    var ribbonDetailPanesHtml = tiles.map(function (t, idx) {
      var ico = window.SP.renderIcon ? window.SP.renderIcon(t.icon || 'shield', 22) : '';
      var detailText = tileDetails[idx] || t.sub || '';
      var scenarioText = tileScenarios[idx] || '';
      return (
        '<div class="sp-orbit-ribbon-pane is-detail" data-orbit-ribbon="' + idx + '" hidden="hidden">' +
          '<div class="sp-orbit-ribbon-detail-main">' +
            '<span class="sp-focus-bento-icon is-ribbon">' + ico + '</span>' +
            '<div class="sp-orbit-ribbon-detail-copy">' +
              '<div class="sp-orbit-ribbon-kicker">Trụ cột năng lực: <strong>' + escapeHtml(t.title) + '</strong></div>' +
              (detailText ? '<p class="sp-orbit-ribbon-detail-text">' + escapeHtml(detailText) + '</p>' : '') +
            '</div>' +
          '</div>' +
          (scenarioText
            ? '<div class="sp-orbit-ribbon-scenario">' +
                '<span class="sp-orbit-scenario-label">Kịch bản thực tế</span>' +
                '<p>' + escapeHtml(scenarioText) + '</p>' +
              '</div>'
            : '') +
          '<button type="button" class="sp-orbit-reset-btn" data-orbit-reset="1">← Xem tổng quan ' + tiles.length + ' trụ cột</button>' +
        '</div>'
      );
    }).join('');

    var overviewLead = pitch.problemSolved || product.shortSummary || fs.tagline || '';
    var overviewHeroHtml =
      '<div class="sp-scene-head is-compact is-overview-hero">' +
        '<div class="sp-overview-hero-copy">' +
          '<div class="sp-overview-hero-eyebrow">' +
            '<span class="sp-overview-hero-dot" aria-hidden="true"></span>' +
            '<span>' + escapeHtml(catName) + '</span>' +
            '<span class="sp-overview-hero-sep" aria-hidden="true">·</span>' +
            '<strong>' + escapeHtml(coreTitleText) + '</strong>' +
          '</div>' +
          (overviewLead ? '<p class="sp-scene-sub sp-overview-hero-lead">' + escapeHtml(overviewLead) + '</p>' : '') +
        '</div>' +
        '<div class="sp-overview-hero-meta">' +
          '<span class="sp-scene-pill">' + escapeHtml(tiles.length) + ' Trụ cột Năng lực</span>' +
          '<span class="sp-overview-pos-pill">' + escapeHtml(posLabel) + '</span>' +
        '</div>' +
      '</div>';

    var paneOverviewHtml =
      '<div class="sp-focus-pane is-scene-overview is-active" data-focus-pane="overview" role="tabpanel">' +
        overviewHeroHtml +
        '<div class="sp-orbit-stage sp-focus-stage-grid" data-orbit-stage="1" data-orbit-count="' + tiles.length + '" data-orbit-active="">' +
          orbitSvgHtml +
          leftSatellitesHtml +
          centerCoreHtml +
          rightSatellitesHtml +
        '</div>' +
        kpisHtml +
        '<div class="sp-orbit-ribbon" aria-live="polite">' +
          ribbonDefaultHtml +
          ribbonDetailPanesHtml +
        '</div>' +
      '</div>';

    // Scene 2: Generalized Horizontal Integration / Workflow Flow + Use Cases
    var syncSteps = Array.isArray(fs.syncSteps) ? fs.syncSteps : [];
    var syncStepClasses = ['is-detect', 'is-block', 'is-isolate'];
    var syncIcons = Array.isArray(fs.syncIcons) && fs.syncIcons.length ? fs.syncIcons : ['heartbeat', 'firewall', 'shield'];
    var syncHorizontalHtml = syncSteps.map(function (st, idx) {
      var cls = syncStepClasses[idx] || 'is-block';
      var stIcon = window.SP.renderIcon ? window.SP.renderIcon(syncIcons[idx] || 'shield', 22) : '';
      var connectorHtml = idx < syncSteps.length - 1
        ? '<div class="sp-sync-h-connector" aria-hidden="true">' +
            '<svg viewBox="0 0 48 28" width="46" height="26" fill="none">' +
              '<path class="sp-sync-h-track" d="M 2 14 H 42"/>' +
              '<path class="sp-sync-h-flow" d="M 2 14 H 42"/>' +
              '<path class="sp-sync-h-head" d="M 35 7 L 43 14 L 35 21" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg>' +
          '</div>'
        : '';
      return (
        '<div class="sp-focus-sync-step ' + cls + '">' +
          '<div class="sp-sync-station-top">' +
            '<div class="sp-focus-sync-badge">' + escapeHtml(st.step || ('0' + (idx + 1))) + ' · ' + escapeHtml(st.role || '') + '</div>' +
            '<span class="sp-sync-station-icon">' + stIcon + '</span>' +
          '</div>' +
          '<strong class="sp-focus-sync-actor">' + escapeHtml(st.actor || '') + '</strong>' +
          '<p class="sp-focus-sync-detail">' + escapeHtml(st.detail || '') + '</p>' +
        '</div>' + connectorHtml
      );
    }).join('');

    var useCases = Array.isArray(product.productUseCases) ? product.productUseCases.slice(0, 4) : [];
    var ucCardsHtml = useCases.map(function (uc, idx) {
      return (
        '<div class="sp-focus-uc-card">' +
          '<div class="sp-focus-uc-head">' +
            '<span class="sp-focus-uc-num">0' + (idx + 1) + '</span>' +
            '<strong class="sp-focus-uc-title">' + escapeHtml(uc.title || '') + '</strong>' +
          '</div>' +
          (uc.scenario ? '<p class="sp-focus-uc-desc">' + escapeHtml(uc.scenario) + '</p>' : '') +
        '</div>'
      );
    }).join('');

    var syncTitle = fs.syncTitle || 'Cơ chế phối hợp trong hệ sinh thái Sophos Fusion';
    var syncSub = fs.syncSub || product.syncStory || 'Kết nối dữ liệu và điều phối phản ứng đồng bộ trên nền tảng Sophos Fusion.';
    var syncPill = fs.syncPill || 'Phối hợp hệ sinh thái';
    var useCasesLabel = fs.useCasesLabel || (useCases.length + ' Kịch bản triển khai tiêu biểu trên ' + (product.fullName || product.name));
    var ucRowCls = useCases.length <= 3 ? ' is-cols-' + Math.max(1, useCases.length) : '';

    var paneSyncHtml =
      '<div class="sp-focus-pane is-scene-sync" data-focus-pane="sync" role="tabpanel" hidden="hidden">' +
        '<div class="sp-scene-head">' +
          '<div>' +
            '<h3 class="sp-scene-title">' + escapeHtml(syncTitle) + '</h3>' +
            '<p class="sp-scene-sub">' + escapeHtml(syncSub) + '</p>' +
          '</div>' +
          '<span class="sp-scene-pill">' + escapeHtml(syncPill) + '</span>' +
        '</div>' +
        '<div class="sp-sync-stage-horizontal">' + syncHorizontalHtml + '</div>' +
        (fs.syncNote
          ? '<div class="sp-focus-sync-note">' +
              '<strong>Ghi chú tích hợp &amp; triển khai:</strong> ' + escapeHtml(fs.syncNote) +
            '</div>'
          : '') +
        (ucCardsHtml
          ? '<div class="sp-focus-block">' +
              '<div class="sp-focus-block-label">' + escapeHtml(useCasesLabel) + '</div>' +
              '<div class="sp-sync-uc-row' + ucRowCls + '">' + ucCardsHtml + '</div>' +
            '</div>'
          : '') +
      '</div>';

    // Scene 3: 3-Band Executive Architecture, Licensing Comparison & Bottom Rules
    var hwBands = Array.isArray(fs.hardwareBands) ? fs.hardwareBands : [];
    var hwGridCls = hwBands.length === 3 ? ' is-cols-3' : (hwBands.length === 2 ? ' is-cols-2' : '');
    var hwBandsHtml = hwBands.map(function (band, idx) {
      var pct = Number(band.barPct) || Math.min(100, (idx + 1) * 25);
      var metricsHtml = (band.throughput || band.tls)
        ? '<div class="sp-focus-hw-metrics">' +
            (band.throughput ? '<span class="sp-focus-hw-tp">' + escapeHtml(band.throughput) + '</span>' : '') +
            (band.tls ? '<span class="sp-focus-hw-tls">' + escapeHtml(band.tls) + '</span>' : '') +
          '</div>'
        : '';
      return (
        '<div class="sp-focus-hw-card' + (band.isCurrent ? ' is-current' : '') + '">' +
          '<div class="sp-focus-hw-top">' +
            '<span class="sp-focus-hw-seg">' + escapeHtml(band.segment || '') + '</span>' +
            (band.isCurrent ? '<span class="sp-focus-hw-cur-pill">Đang xem</span>' : '') +
          '</div>' +
          '<strong class="sp-focus-hw-models">' + escapeHtml(band.models || '') + '</strong>' +
          '<span class="sp-focus-hw-scale">' + escapeHtml(band.scale || '') + '</span>' +
          metricsHtml +
          '<div class="sp-hw-bar-track" aria-hidden="true">' +
            '<div class="sp-hw-bar-fill" style="width:' + pct + '%"></div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var licTiers = Array.isArray(fs.licenseTiers) ? fs.licenseTiers : [];
    var licGridCls = licTiers.length === 2 ? ' is-cols-2' : '';
    var licTiersHtml = licTiers.map(function (lt, idx) {
      var cls = '';
      if (lt.variant === 'popular') cls = ' is-popular';
      else if (lt.variant === 'premium') cls = ' is-premium';
      var highlights = Array.isArray(lt.highlights) ? lt.highlights : [];
      var featuresHtml = highlights.length
        ? '<ul class="sp-focus-lic-features">' +
            highlights.map(function (item) {
              return (
                '<li>' +
                  '<span class="sp-lic-check" aria-hidden="true">✓</span>' +
                  '<span>' + escapeHtml(item) + '</span>' +
                '</li>'
              );
            }).join('') +
          '</ul>'
        : '';
      var fitHtml = lt.fitFor
        ? '<div class="sp-focus-lic-fit"><strong>Phù hợp:</strong> <span>' + escapeHtml(lt.fitFor) + '</span></div>'
        : '';
      return (
        '<div class="sp-focus-lic-card' + cls + '">' +
          '<div class="sp-focus-lic-head">' +
            '<strong>' + escapeHtml(lt.name || '') + '</strong>' +
            (lt.tag ? '<span class="sp-focus-lic-tag">' + escapeHtml(lt.tag) + '</span>' : '') +
          '</div>' +
          '<p class="sp-focus-lic-summary">' + escapeHtml(lt.desc || '') + '</p>' +
          featuresHtml +
          fitHtml +
        '</div>'
      );
    }).join('');

    var bottomStripCardsHtml = '';
    if (fs.addons && fs.addons.title) {
      var addonTone = fs.addons.tone || 'addon';
      bottomStripCardsHtml +=
        '<div class="sp-lic-bottom-card is-' + escapeHtml(addonTone) + '">' +
          '<div class="sp-lic-bottom-head">' +
            '<span class="sp-lic-bottom-badge">' + escapeHtml(fs.addons.badge || 'Tùy chọn mở rộng') + '</span>' +
            '<strong>' + escapeHtml(fs.addons.title) + '</strong>' +
          '</div>' +
          (fs.addons.detail ? '<p>' + escapeHtml(fs.addons.detail) + '</p>' : '') +
        '</div>';
    }
    if (fs.haRule && fs.haRule.title) {
      var haTone = fs.haRule.tone || 'ha';
      bottomStripCardsHtml +=
        '<div class="sp-lic-bottom-card is-' + escapeHtml(haTone) + '">' +
          '<div class="sp-lic-bottom-head">' +
            '<span class="sp-lic-bottom-badge">' + escapeHtml(fs.haRule.badge || 'Quy tắc Cấp phép') + '</span>' +
            '<strong>' + escapeHtml(fs.haRule.title) + '</strong>' +
          '</div>' +
          (fs.haRule.detail ? '<p>' + escapeHtml(fs.haRule.detail) + '</p>' : '') +
        '</div>';
    }

    var archTitle = fs.archTitle || ('Kiến trúc & Quy mô triển khai ' + (product.fullName || product.name));
    var archSub = fs.archSub || product.shortSummary || '';
    var licMatrixLabel = fs.licMatrixLabel || ('Mô hình Cấp phép ' + (product.fullName || product.name));

    var paneLicHtml =
      '<div class="sp-focus-pane is-scene-licensing" data-focus-pane="licensing" role="tabpanel" hidden="hidden">' +
        (hwBandsHtml
          ? '<div class="sp-focus-block">' +
              '<div class="sp-scene-head is-compact">' +
                '<div>' +
                  '<h3 class="sp-scene-title">' + escapeHtml(archTitle) + '</h3>' +
                  '<p class="sp-scene-sub">' + escapeHtml(archSub) + '</p>' +
                '</div>' +
                (fs.deployNote ? '<span class="sp-focus-deploy-pill">' + escapeHtml(fs.deployNote) + '</span>' : '') +
              '</div>' +
              '<div class="sp-hw-ruler-grid' + hwGridCls + '">' + hwBandsHtml + '</div>' +
            '</div>'
          : '') +
        (licTiersHtml
          ? '<div class="sp-focus-block is-grow">' +
              '<div class="sp-focus-block-label">' + escapeHtml(licMatrixLabel) + '</div>' +
              '<div class="sp-focus-lic-grid' + licGridCls + '">' + licTiersHtml + '</div>' +
            '</div>'
          : '') +
        (bottomStripCardsHtml
          ? '<div class="sp-lic-bottom-strip">' + bottomStripCardsHtml + '</div>'
          : '') +
      '</div>';

    var quickLinksHtml = buildQuickActionsHtml(product, 'spotlight');
    var tabsCfg = fs.tabs || {};
    var tab1Text = tabsCfg.overview || '1. Tổng quan & Năng lực';
    var tab2Text = tabsCfg.sync || '2. Kiến trúc Phối hợp';
    var tab3Text = tabsCfg.licensing || '3. Triển khai & Bản quyền';

    return (
      '<div class="sp-focus-stage-backdrop" data-focus-stage="1" data-focus-tab="overview" role="dialog" aria-modal="true" aria-labelledby="sp-focus-stage-title" style="--spot-cat-color:' + escapeHtml(catColor) + '">' +
        '<div class="sp-focus-stage-shell">' +
          '<header class="sp-focus-stage-topbar">' +
            '<button type="button" class="sp-focus-stage-back" data-focus-action="close-all">← Quay lại Sophos Fusion</button>' +
            '<div class="sp-focus-pane-tabs" role="tablist" aria-label="Chuyển nội dung trình chiếu">' +
              '<button type="button" class="sp-focus-pane-tab is-active" data-focus-pane-tab="overview" role="tab" aria-selected="true">' + escapeHtml(tab1Text) + '</button>' +
              '<button type="button" class="sp-focus-pane-tab" data-focus-pane-tab="sync" role="tab" aria-selected="false">' + escapeHtml(tab2Text) + '</button>' +
              '<button type="button" class="sp-focus-pane-tab" data-focus-pane-tab="licensing" role="tab" aria-selected="false">' + escapeHtml(tab3Text) + '</button>' +
            '</div>' +
            '<div class="sp-focus-stage-top-actions">' +
              '<button type="button" class="sp-focus-stage-collapse" data-focus-action="collapse" title="Thu gọn về thẻ tóm tắt (Phím F)">' +
                COLLAPSE_ICON_SVG + '<span>Thu gọn</span><kbd>F</kbd>' +
              '</button>' +
              '<button type="button" class="sp-focus-stage-close" data-focus-action="close-all" aria-label="Đóng trình chiếu toàn màn hình">✕</button>' +
            '</div>' +
          '</header>' +
          '<div class="sp-focus-stage-scroll">' +
            paneOverviewHtml +
            paneSyncHtml +
            paneLicHtml +
          '</div>' +
          '<footer class="sp-focus-stage-footer">' +
            '<div class="sp-focus-footer-links">' + quickLinksHtml + '</div>' +
            '<div class="sp-focus-footer-right">' +
              '<div class="sp-focus-step-nav" role="group" aria-label="Chuyển nhanh giải pháp">' +
                '<button type="button" class="sp-focus-step-btn" data-focus-action="prev-prod" title="Giải pháp trước (←)" aria-label="Giải pháp trước">‹</button>' +
                '<button type="button" class="sp-focus-step-btn" data-focus-action="next-prod" title="Giải pháp tiếp theo (→)" aria-label="Giải pháp tiếp theo">›</button>' +
              '</div>' +
              '<span class="sp-focus-stage-kbd-hint">Phím <kbd>1</kbd>–<kbd>3</kbd> đổi cảnh · <kbd>←</kbd><kbd>→</kbd> đổi giải pháp · <kbd>F</kbd> thu gọn · <kbd>Esc</kbd> đóng</span>' +
              '<button type="button" class="sp-spotlight-btn is-primary" data-focus-action="full-detail">Xem chi tiết sản phẩm</button>' +
            '</div>' +
          '</footer>' +
        '</div>' +
      '</div>'
    );
  }

  window.SP.Wheel = {
    render: function (containerEl, state, callbacks) {
      if (!containerEl) return;
      if (_wheelResizeObserver && typeof _wheelResizeObserver.disconnect === 'function') {
        _wheelResizeObserver.disconnect();
        _wheelResizeObserver = null;
      }
      _activeFocusSceneSetter = null;
      state = state || {};
      callbacks = callbacks || {};

      var products = toArray(state.products);
      var categories = toArray(state.categories);
      var useCases = toArray(state.useCases);
      var coreLayersRaw = toArray(state.coreLayers).length
        ? toArray(state.coreLayers)
        : toArray(window.SP && window.SP.CORE_LAYERS);
      var activeCat = state.activeCategory || null;
      var selectedId = state.selectedId || null;
      var selectedLayerId = state.selectedLayerId || null;
      var wheelViewMode = state.wheelViewMode === 'presentation' ? 'presentation' : 'detail';
      var isPresentationView = wheelViewMode === 'presentation';
      var wheelFocusStageId = state.wheelFocusStageId || null;
      var wheelAutoFocus = Boolean(state.wheelAutoFocus);

      var catById = buildMapById(categories);
      var ucById = buildMapById(useCases);
      var productById = buildMapById(products);

      var layerByRing = {};
      var layerById = {};
      var i;
      for (i = 0; i < coreLayersRaw.length; i++) {
        if (coreLayersRaw[i]) {
          if (coreLayersRaw[i].ringIndex) layerByRing[coreLayersRaw[i].ringIndex] = coreLayersRaw[i];
          if (coreLayersRaw[i].id) layerById[coreLayersRaw[i].id] = coreLayersRaw[i];
        }
      }

      var pinnedProduct = selectedId ? (productById[selectedId] || null) : null;
      var pinnedLayer = selectedLayerId
        ? (layerById[selectedLayerId] || null)
        : (selectedId && layerById[selectedId] ? layerById[selectedId] : null);
      var focusStageProduct = (wheelFocusStageId && productById[wheelFocusStageId] && hasFocusStage(productById[wheelFocusStageId]))
        ? productById[wheelFocusStageId]
        : null;

      var wheelProducts = products
        .filter(function (p) {
          return p && p.showOnWheel !== false;
        })
        .map(function (p, origIdx) {
          return { product: p, origIdx: origIdx };
        })
        .sort(function (a, b) {
          var oa = typeof a.product.wheelOrder === 'number' ? a.product.wheelOrder : 999;
          var ob = typeof b.product.wheelOrder === 'number' ? b.product.wheelOrder : 999;
          if (oa !== ob) return oa - ob;
          return a.origIdx - b.origIdx;
        })
        .map(function (wrap) {
          return wrap.product;
        });

      var N = wheelProducts.length;
      var rNode = N <= 16 ? 24 : Math.max(16, Math.round(24 * (16 / N)));
      var iconSize = N <= 16 ? 22 : Math.max(15, Math.round(22 * (16 / N)));
      var hasActiveFilter = !!activeCat;

      var nodePositions = {};
      var nodesMarkup = '';

      for (i = 0; i < N; i++) {
        var p = wheelProducts[i];
        var angleDeg = -90 + (i * 360) / N;
        var rad = (angleDeg * Math.PI) / 180;
        var cos = Math.cos(rad);
        var sin = Math.sin(rad);
        var nx = CX + R4 * cos;
        var ny = CY + R4 * sin;

        var matches = productMatchesFilters(p, activeCat);
        var isSelected = pinnedProduct && pinnedProduct.id === p.id;
        var classes = ['sp-node-group'];
        if (hasActiveFilter && !matches) classes.push('is-dimmed');
        if (isSelected) classes.push('is-selected');

        var catObj = catById[p.category];
        var filterRingColor = getCategoryLightColor(catObj || p.category);

        // Official Sub-brand Lockup geometry (shield + SOPHOS, product name aligned under 'S' of SOPHOS)
        var geom = window.SP._LOGO_GEOM || { aspectWidth: 336, aspectHeight: 36, wordmarkStartX: 52 };
        var lines = splitLabelLines(p.name || p.fullName || '');
        var hasPowered = !!(p.poweredBy && String(p.poweredBy).trim());
        var maxNameChars = 0;
        for (var lIdx = 0; lIdx < lines.length; lIdx++) {
          if (lines[lIdx].length > maxNameChars) maxNameChars = lines[lIdx].length;
        }

        var fontScale = N <= 16 ? 1 : (N > 18 ? 0.88 : 0.94);
        var brandH = 13.5 * fontScale;
        var brandScale = brandH / geom.aspectHeight;
        var brandW = geom.aspectWidth * brandScale;
        var textIndent = (geom.wordmarkStartX || 52) * brandScale;
        var poweredW = hasPowered ? String(p.poweredBy).trim().length * 5.8 * fontScale : 0;
        var textBlockW = Math.max(maxNameChars * 8.5 * fontScale, poweredW);
        var totalLockupW = Math.max(brandW, textIndent + textBlockW);

        var lineStep = 16.5 * fontScale;
        var blockH = brandH + 4 + lines.length * lineStep + (hasPowered ? 13 * fontScale : 0);

        var rLabel = R4 + rNode + 16;
        var ax = CX + rLabel * cos;
        var ay = CY + rLabel * sin;
        var lockupLeftX;
        var blockTopY;

        if (Math.abs(cos) < 0.12) {
          lockupLeftX = ax - totalLockupW / 2;
          blockTopY = sin < 0 ? (ay - blockH) : ay;
        } else {
          var extraX = 8 * sin * sin;
          lockupLeftX = cos > 0 ? (ax + extraX) : (ax - totalLockupW - extraX);
          var vAlign = 0.5 - 0.5 * sin;
          blockTopY = ay - vAlign * blockH;
        }

        lockupLeftX = Math.max(14, Math.min(lockupLeftX, VIEW_W - totalLockupW - 14));
        blockTopY = Math.max(10, Math.min(blockTopY, VIEW_H - blockH - 10));

        nodePositions[p.id] = {
          x: nx,
          y: ny,
          cos: cos,
          sin: sin,
          rNode: rNode,
          labelLeft: lockupLeftX,
          labelRight: lockupLeftX + totalLockupW,
          labelTop: blockTopY,
          labelBottom: blockTopY + blockH,
          product: p
        };

        var textStartX = lockupLeftX + textIndent;
        var brandSvg = renderBrandMarkSvg(p.brandPrefix || 'SOPHOS', lockupLeftX, blockTopY, brandH);
        var nameYStart = blockTopY + brandH + 13.5 * fontScale;
        var nameSvg = '';
        for (var nl = 0; nl < lines.length; nl++) {
          nameSvg +=
            '<text class="sp-node-name" x="' + textStartX.toFixed(2) + '" y="' + (nameYStart + nl * lineStep).toFixed(2) + '" ' +
            'text-anchor="start"' + (fontScale < 1 ? ' font-size="' + (13.5 * fontScale).toFixed(1) + '"' : '') + '>' +
            escapeHtml(lines[nl]) +
            '</text>';
        }
        var poweredSvg = hasPowered
          ? renderPoweredByMarkup(p.poweredBy, textStartX, nameYStart + lines.length * lineStep - 2)
          : '';

        var isStrictAddon = Array.isArray(p.requiresBefore) && p.requiresBefore.length > 0;
        var discMarkup =
          '<circle class="sp-node-active-halo" cx="' + nx.toFixed(2) + '" cy="' + ny.toFixed(2) + '" r="' + (rNode + 4.5) + '" ' +
          'fill="none" stroke="rgba(0, 91, 200, 0.18)" stroke-width="6"/>' +
          '<circle class="sp-node-included-halo" cx="' + nx.toFixed(2) + '" cy="' + ny.toFixed(2) + '" r="' + (rNode + 5) + '" ' +
          'fill="none" stroke="rgba(16, 185, 129, 0.28)" stroke-width="6"/>' +
          '<circle class="sp-node-circle" cx="' + nx.toFixed(2) + '" cy="' + ny.toFixed(2) + '" r="' + rNode + '" ' +
          'fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5" filter="url(#sp-medallion-shadow)"/>';

        var filterHighlightMarkup = hasActiveFilter && matches
          ? '<circle class="sp-node-filter-ring" cx="' + nx.toFixed(2) + '" cy="' + ny.toFixed(2) + '" r="' + (rNode + 5.5) + '" stroke="' + escapeHtml(filterRingColor) + '"/>'
          : '';

        var bx = nx + rNode * 0.72;
        var by = ny - rNode * 0.72;
        var addonDotMarkup = isStrictAddon
          ? '<circle class="sp-node-addon-dot" cx="' + bx.toFixed(2) + '" cy="' + by.toFixed(2) + '" r="4.2" fill="#D97706" stroke="#FFFFFF" stroke-width="1.6"/>'
          : '';
        var includedBadgeMarkup =
          '<g class="sp-node-included-badge" aria-hidden="true">' +
          '<circle cx="' + bx.toFixed(2) + '" cy="' + by.toFixed(2) + '" r="7.2" fill="#059669" stroke="#FFFFFF" stroke-width="1.7"/>' +
          '<path d="M ' + (bx - 3.0).toFixed(2) + ' ' + (by + 0.2).toFixed(2) + ' l 2.1 2.1 l 4.0 -4.2" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</g>';

        nodesMarkup +=
          '<g class="' + classes.join(' ') + '" data-product-id="' + escapeHtml(p.id) + '" ' +
          'tabindex="0" role="button" aria-label="' + escapeHtml(p.fullName || p.name) + '" style="--node-cat-color:' + escapeHtml(filterRingColor) + '">' +
          '<circle cx="' + nx.toFixed(2) + '" cy="' + ny.toFixed(2) + '" r="' + (rNode + 10) + '" fill="transparent"/>' +
          '<g class="sp-node-disc-wrap">' +
          filterHighlightMarkup +
          discMarkup +
          renderSvgIconMarkup(p.iconKey, iconSize, nx, ny) +
          addonDotMarkup +
          includedBadgeMarkup +
          '</g>' +
          '<g class="sp-node-label-group">' +
          brandSvg +
          nameSvg +
          poweredSvg +
          '</g>' +
          '</g>';
      }

      // Top bar Category & Core Layer pills
      var catChipsHtml =
        '<button type="button" class="sp-wheel-chip' + (!activeCat ? ' is-active' : '') + '" data-cat-id="">' +
        'Tất cả (' + N + ')' +
        '</button>' +
        categories.map(function (c) {
          var isAct = activeCat === c.id;
          var dotColor = getCategoryLightColor(c);
          return (
            '<button type="button" class="sp-wheel-chip' + (isAct ? ' is-active' : '') + '" data-cat-id="' + escapeHtml(c.id) + '">' +
            '<span class="sp-wheel-chip-dot" style="background:' + escapeHtml(dotColor) + '"></span>' +
            escapeHtml(c.shortName || c.name) +
            '</button>'
          );
        }).join('');

      var rText2 = 108;
      var rText3 = 173;
      var rText4 = 238;

      var coreRingsMarkup =
        '<g class="sp-core-ring' + (pinnedLayer && pinnedLayer.id === layerByRing[4].id ? ' is-selected' : '') + '" data-ring-index="4" tabindex="0" role="button" aria-label="Control Points">' +
        '<circle class="sp-core-ring-fill" cx="' + CX + '" cy="' + CY + '" r="' + R4 + '" fill="url(#sp-ring-grad-4)" stroke="#C7DDFC" stroke-width="1.4"/>' +
        '<text class="sp-core-ring-text" fill="#1D4ED8" font-size="13.5" letter-spacing="0.18em">' +
        '<textPath href="#sp-arc-r4" startOffset="50%" text-anchor="middle">' + escapeHtml(layerByRing[4].enLabel || 'CONTROL POINTS') + '</textPath>' +
        '</text>' +
        '</g>' +
        '<g class="sp-core-ring' + (pinnedLayer && pinnedLayer.id === layerByRing[3].id ? ' is-selected' : '') + '" data-ring-index="3" tabindex="0" role="button" aria-label="Agentic Autonomy + Human Judgment">' +
        '<circle class="sp-core-ring-fill" cx="' + CX + '" cy="' + CY + '" r="' + R3 + '" fill="url(#sp-ring-grad-3)" stroke="#9CC2FA" stroke-width="1.4"/>' +
        '<text class="sp-core-ring-text" fill="#1E3A8A" font-size="13.2" letter-spacing="0.13em">' +
        '<textPath href="#sp-arc-r3" startOffset="50%" text-anchor="middle">' + escapeHtml(layerByRing[3].enLabel || 'AGENTIC AUTONOMY + HUMAN JUDGMENT') + '</textPath>' +
        '</text>' +
        '</g>' +
        '<g class="sp-core-ring' + (pinnedLayer && pinnedLayer.id === layerByRing[2].id ? ' is-selected' : '') + '" data-ring-index="2" tabindex="0" role="button" aria-label="Synchronized Security">' +
        '<circle class="sp-core-ring-fill" cx="' + CX + '" cy="' + CY + '" r="' + R2 + '" fill="url(#sp-ring-grad-2)" stroke="#60A5FA" stroke-width="1.4"/>' +
        '<circle class="sp-core-specular-rim" cx="' + CX + '" cy="' + CY + '" r="' + (R2 - 1.5) + '" fill="none" stroke="rgba(255, 255, 255, 0.28)" stroke-width="1" pointer-events="none"/>' +
        '<text class="sp-core-ring-text" fill="#FFFFFF" font-size="13.2" letter-spacing="0.14em">' +
        '<textPath href="#sp-arc-r2" startOffset="50%" text-anchor="middle">' + escapeHtml(layerByRing[2].enLabel || 'SYNCHRONIZED SECURITY™') + '</textPath>' +
        '</text>' +
        '</g>' +
        '<g class="sp-core-ring' + (pinnedLayer && pinnedLayer.id === layerByRing[1].id ? ' is-selected' : '') + '" data-ring-index="1" tabindex="0" role="button" aria-label="Unified Context Lake">' +
        '<circle class="sp-core-center-aura" cx="' + CX + '" cy="' + CY + '" r="' + (R1 + 6) + '" fill="none" stroke="rgba(255, 255, 255, 0.45)" stroke-width="2.5" pointer-events="none"/>' +
        '<circle class="sp-core-ring-fill" cx="' + CX + '" cy="' + CY + '" r="' + R1 + '" fill="url(#sp-ring-grad-1)" stroke="#3B82F6" stroke-width="1.4"/>' +
        '<text class="sp-core-center-text" x="' + CX + '" y="' + (CY - 19) + '" text-anchor="middle">UNIFIED</text>' +
        '<text class="sp-core-center-text" x="' + CX + '" y="' + (CY + 4) + '" text-anchor="middle">CONTEXT</text>' +
        '<text class="sp-core-center-text" x="' + CX + '" y="' + (CY + 27) + '" text-anchor="middle">LAKE</text>' +
        '</g>';

      var svgHtml =
        '<svg class="sp-wheel-svg" viewBox="' + VB_X + ' ' + VB_Y + ' ' + VB_W + ' ' + VB_H + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Sơ đồ Hệ sinh thái Sophos Fusion">' +
        '<defs>' +
        '<radialGradient id="sp-wheel-ambient-grad" cx="50%" cy="50%" r="50%">' +
        '<stop offset="68%" stop-color="#DBEAFE" stop-opacity="0.45"/>' +
        '<stop offset="100%" stop-color="#DBEAFE" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<radialGradient id="sp-ring-grad-4" cx="50%" cy="35%" r="65%">' +
        '<stop offset="0%" stop-color="#F8FBFF"/>' +
        '<stop offset="100%" stop-color="#EBF4FF"/>' +
        '</radialGradient>' +
        '<radialGradient id="sp-ring-grad-3" cx="50%" cy="35%" r="65%">' +
        '<stop offset="0%" stop-color="#E6F0FF"/>' +
        '<stop offset="100%" stop-color="#D2E5FF"/>' +
        '</radialGradient>' +
        '<linearGradient id="sp-ring-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">' +
        '<stop offset="0%" stop-color="#1D6FF2"/>' +
        '<stop offset="100%" stop-color="#0A46C2"/>' +
        '</linearGradient>' +
        '<linearGradient id="sp-ring-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">' +
        '<stop offset="0%" stop-color="#0B4CE0"/>' +
        '<stop offset="100%" stop-color="#09225C"/>' +
        '</linearGradient>' +
        '<filter id="sp-medallion-shadow" x="-25%" y="-25%" width="150%" height="150%">' +
        '<feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.12"/>' +
        '</filter>' +
        '<filter id="sp-core-focus-shadow" x="-15%" y="-15%" width="130%" height="130%">' +
        '<feDropShadow dx="0" dy="2" stdDeviation="5" flood-color="#005BC8" flood-opacity="0.24"/>' +
        '</filter>' +
        '<path id="sp-arc-r2" d="M ' + (CX - rText2) + ',' + CY + ' A ' + rText2 + ',' + rText2 + ' 0 0,1 ' + (CX + rText2) + ',' + CY + '"/>' +
        '<path id="sp-arc-r3" d="M ' + (CX - rText3) + ',' + CY + ' A ' + rText3 + ',' + rText3 + ' 0 0,1 ' + (CX + rText3) + ',' + CY + '"/>' +
        '<path id="sp-arc-r4" d="M ' + (CX - rText4) + ',' + CY + ' A ' + rText4 + ',' + rText4 + ' 0 0,1 ' + (CX + rText4) + ',' + CY + '"/>' +
        '</defs>' +
        '<circle class="sp-wheel-ambient-ring" cx="' + CX + '" cy="' + CY + '" r="' + (R4 + 18) + '" fill="url(#sp-wheel-ambient-grad)" pointer-events="none"/>' +
        '<g class="sp-core-rings-layer">' + coreRingsMarkup + '</g>' +
        '<circle class="sp-orbit-track" cx="' + CX + '" cy="' + CY + '" r="' + R4 + '" fill="none" stroke="#CBD5E1" stroke-width="1.2" pointer-events="none"/>' +
        '<g class="sp-nodes-layer">' + nodesMarkup + '</g>' +
        '</svg>';

      var mobileStripHtml =
        '<div class="sp-wheel-mobile-strip">' +
        '<p class="sp-wheel-mobile-title">Chạm nhanh 4 lớp lõi &amp; sản phẩm (' + N + '):</p>' +
        '<div class="sp-wheel-mobile-cores">' +
        [1, 2, 3, 4].map(function (ringIdx) {
          var layer = layerByRing[ringIdx];
          var isSel = pinnedLayer && layer && pinnedLayer.id === layer.id;
          return (
            '<button type="button" class="sp-wheel-core-pill' + (isSel ? ' is-active' : '') + '" data-mobile-core="' + ringIdx + '">' +
            ringIdx + '. ' + escapeHtml(layer.enLabel) +
            '</button>'
          );
        }).join('') +
        '</div>' +
        '<div class="sp-wheel-mobile-grid">' +
        wheelProducts.map(function (p) {
          var iconFn = window.SP.renderIcon;
          var iconSvg = iconFn ? iconFn(p.iconKey, 16) : '';
          var isSel = pinnedProduct && pinnedProduct.id === p.id;
          return (
            '<button type="button" class="sp-wheel-mobile-btn' + (isSel ? ' is-active' : '') + '" data-mobile-product="' + escapeHtml(p.id) + '">' +
            iconSvg +
            '<span>' + escapeHtml(p.name || p.fullName) + '</span>' +
            '</button>'
          );
        }).join('') +
        '</div>' +
        '</div>';

      function resolveProductNames(ids) {
        var names = [];
        for (var k = 0; k < ids.length; k++) {
          var tp = productById[ids[k]];
          if (tp) names.push(tp.name || tp.fullName);
        }
        return names;
      }

      function buildProductStatusHtml(prod, isPinnedView) {
        var includedIds = (Array.isArray(prod.includesProducts) ? prod.includesProducts : []).filter(function (id) {
          return id && id !== prod.id;
        });
        var prereqIds = (Array.isArray(prod.requiresBefore) ? prod.requiresBefore : []).filter(function (id) {
          return id && id !== prod.id && includedIds.indexOf(id) === -1;
        });
        var syncIds = Array.isArray(prod.synchronizedWith) ? prod.synchronizedWith : [];
        var filteredPartners = syncIds.filter(function (id) {
          return id !== prod.id && includedIds.indexOf(id) === -1 && prereqIds.indexOf(id) === -1;
        });

        var includedNames = resolveProductNames(includedIds);
        var prereqNames = resolveProductNames(prereqIds);
        var partnerNames = resolveProductNames(filteredPartners);

        var items = [
          '<span class="sp-status-item">' +
          '<span class="sp-status-dot sp-status-dot--active"></span>' +
          (isPinnedView ? 'Đang chọn: ' : 'Đang xem: ') +
          '<strong>' + escapeHtml(prod.fullName || prod.name) + '</strong>' +
          '</span>'
        ];

        if (includedNames.length > 0) {
          items.push(
            '<span class="sp-status-item sp-status-item--included">' +
            '<span class="sp-status-dot sp-status-dot--included"></span>' +
            'Đã bao gồm: <strong>' + escapeHtml(includedNames.join(', ')) + '</strong>' +
            '</span>'
          );
        }

        if (prereqNames.length > 0) {
          items.push(
            '<span class="sp-status-item">' +
            '<span class="sp-status-dot sp-status-dot--prereq"></span>' +
            'Cần có trước: <strong>' + escapeHtml(prereqNames.join(', ')) + '</strong>' +
            '</span>'
          );
        }

        if (partnerNames.length > 0) {
          items.push(
            '<span class="sp-status-item">' +
            '<span class="sp-status-dot sp-status-dot--partner"></span>' +
            'Liên quan: <strong>' + escapeHtml(partnerNames.join(', ')) + '</strong>' +
            '</span>'
          );
        }

        return '<div class="sp-status-legend">' + items.join('') + '</div>';
      }

      function buildCoreRingStatusHtml(layer) {
        return (
          '<div class="sp-status-legend">' +
          '<span class="sp-status-item">' +
          '<span class="sp-status-dot sp-status-dot--active"></span>' +
          'Triết lý Sophos Fusion: <strong>' + escapeHtml(layer.enLabel || layer.viTitle) + '</strong> kết nối và vận hành đồng bộ cùng cả <strong>' + N + '</strong> giải pháp trong hệ sinh thái.' +
          '</span>' +
          '</div>'
        );
      }

      var statusLegendPillsHtml =
        '<div class="sp-status-legend-pills">' +
        '<span class="sp-addon-legend-pill">' +
        '<span class="sp-addon-legend-dot"></span>Chấm cam = Add-on cần nền tảng' +
        '</span>' +
        '</div>';
      var idlePresentationHint =
        '<span><span class="sp-wheel-status-dot"></span>Rê chuột vào sản phẩm hoặc vòng lõi để xem nhanh • Nhấn để mở thẻ tư vấn (← →, Esc)</span>' +
        statusLegendPillsHtml;
      var idleDetailHint =
        '<span><span class="sp-wheel-status-dot"></span>Rê chuột vào sản phẩm hoặc vòng lõi để xem nhanh • Nhấn để ghim chi tiết bên phải</span>' +
        statusLegendPillsHtml;

      var initialStatusHtml = pinnedProduct
        ? buildProductStatusHtml(pinnedProduct, true)
        : pinnedLayer
          ? buildCoreRingStatusHtml(pinnedLayer)
          : (isPresentationView ? idlePresentationHint : idleDetailHint);

      var autoFocusToggleHtml = isPresentationView
        ? '<button type="button" class="sp-wheel-autofocus-btn' + (wheelAutoFocus ? ' is-active' : '') + '" data-wheel-autofocus-toggle="1" aria-pressed="' + (wheelAutoFocus ? 'true' : 'false') + '" title="Khi bật, chọn bất kỳ giải pháp nào trong vòng Sophos Fusion sẽ mở thẳng giao diện trình chiếu toàn màn hình">' +
            EXPAND_ICON_SVG + '<span>Mở toàn màn hình khi chọn</span>' +
          '</button>'
        : '';

      var viewSwitchHtml =
        '<div class="sp-wheel-topbar-controls">' +
        autoFocusToggleHtml +
        '<div class="sp-wheel-view-switch" role="group" aria-label="Chế độ hiển thị sơ đồ">' +
        '<button type="button" class="sp-wheel-view-btn' + (!isPresentationView ? ' is-active' : '') + '" data-wheel-view="detail" aria-pressed="' + (!isPresentationView ? 'true' : 'false') + '">Chi tiết</button>' +
        '<button type="button" class="sp-wheel-view-btn' + (isPresentationView ? ' is-active' : '') + '" data-wheel-view="presentation" aria-pressed="' + (isPresentationView ? 'true' : 'false') + '">Thuyết trình</button>' +
        '</div>' +
        '</div>';

      var rightPaneHtml = '';
      if (!isPresentationView) {
        var initialInspectorHtml = pinnedProduct
          ? buildInspectorProductHtml(pinnedProduct, true, state, catById, productById)
          : pinnedLayer
            ? buildInspectorCoreLayerHtml(pinnedLayer, true, state, productById)
            : buildInspectorOverviewHtml(layerByRing, N);

        rightPaneHtml =
          '<aside class="sp-inspector-pane" aria-label="Thông tin chi tiết sản phẩm Sophos">' +
          initialInspectorHtml +
          '</aside>';
      }

      var hasFocusOverlay = Boolean(focusStageProduct);
      var focusStageHtml = hasFocusOverlay
        ? buildFocusStageHtml(focusStageProduct, wheelProducts, catById, productById)
        : '';

      var hasSpotlight = isPresentationView && !hasFocusOverlay && !!(pinnedProduct || pinnedLayer);
      var spotlightHtml = '';
      if (hasSpotlight) {
        spotlightHtml = pinnedProduct
          ? buildPresentationProductPopupHtml(pinnedProduct, wheelProducts, catById, productById)
          : buildPresentationLayerPopupHtml(pinnedLayer, layerByRing, N);
      }

      var STAGE_LAYER_META = [
        { ring: 1, shortTitle: 'Context Lake' },
        { ring: 2, shortTitle: 'Sync Security' },
        { ring: 3, shortTitle: 'Agentic AI' },
        { ring: 4, shortTitle: 'Control Points' }
      ];
      var stageOverlaysHtml = '';
      if (isPresentationView) {
        var stageLayerBtnsHtml = STAGE_LAYER_META.map(function (item) {
          var lyr = layerByRing[item.ring];
          var isAct = pinnedLayer && lyr && pinnedLayer.id === lyr.id;
          return (
            '<button type="button" class="sp-stage-layer-btn' + (isAct ? ' is-active' : '') + '" data-stage-layer="' + item.ring + '">' +
            '<span class="sp-stage-layer-num">' + item.ring + '</span>' +
            '<span class="sp-stage-layer-name">' + escapeHtml(item.shortTitle) + '</span>' +
            '</button>'
          );
        }).join('');

        stageOverlaysHtml =
          '<div class="sp-stage-layer-dock" role="group" aria-label="Chọn nhanh 4 lớp lõi Sophos Fusion">' +
          '<div class="sp-stage-dock-title">4 lớp lõi Sophos Fusion</div>' +
          '<div class="sp-stage-layer-list">' + stageLayerBtnsHtml + '</div>' +
          '</div>' +
          '<div class="sp-stage-kpi-bar" aria-label="Chỉ số nền tảng Sophos Fusion 2026">' +
          '<div class="sp-stage-kpi-item"><strong>625.000+</strong><span>Tổ chức</span></div>' +
          '<div class="sp-stage-kpi-item"><strong>500+</strong><span>Tích hợp</span></div>' +
          '<div class="sp-stage-kpi-item"><strong>~89 giây</strong><span>AI (~52% vụ MDR)</span></div>' +
          '<div class="sp-stage-kpi-item"><strong>' + escapeHtml(N) + '</strong><span>Giải pháp</span></div>' +
          '</div>';
      }

      var workspaceClasses = ['sp-wheel-workspace'];
      if (isPresentationView) workspaceClasses.push('is-presentation-view');
      if (hasSpotlight) workspaceClasses.push('has-spotlight');
      if (hasFocusOverlay) workspaceClasses.push('has-focus-stage');

      containerEl.innerHTML =
        '<div class="' + workspaceClasses.join(' ') + '">' +
        '<section class="sp-wheel-pane" aria-label="Sơ đồ Hệ sinh thái Sophos Fusion">' +
        '<div class="sp-wheel-topbar">' +
        '<div class="sp-wheel-legend-group">' +
        '<span class="sp-wheel-legend-label">Nhóm:</span>' +
        catChipsHtml +
        '</div>' +
        viewSwitchHtml +
        '</div>' +
        '<div class="sp-wheel-stage">' +
        svgHtml +
        stageOverlaysHtml +
        '<div class="sp-hover-popover" role="tooltip" aria-hidden="true"></div>' +
        '</div>' +
        '<div class="sp-wheel-statusbar" aria-live="polite">' + initialStatusHtml + '</div>' +
        mobileStripHtml +
        '</section>' +
        rightPaneHtml +
        spotlightHtml +
        focusStageHtml +
        '</div>';

      // Bind interactive event handlers
      var workspaceEl = containerEl.querySelector ? containerEl.querySelector('.sp-wheel-workspace') : null;
      if (!workspaceEl) return;

      var stageEl = workspaceEl.querySelector('.sp-wheel-stage');
      var svgEl = workspaceEl.querySelector('.sp-wheel-svg');
      var popoverEl = workspaceEl.querySelector('.sp-hover-popover');
      var orbitTrackEl = workspaceEl.querySelector('.sp-orbit-track');
      var statusBarEl = workspaceEl.querySelector('.sp-wheel-statusbar');
      var inspectorEl = workspaceEl.querySelector('.sp-inspector-pane');
      var nodeEls = workspaceEl.querySelectorAll('.sp-node-group');
      var ringEls = workspaceEl.querySelectorAll('.sp-core-ring');
      var stageLayerBtns = workspaceEl.querySelectorAll('[data-stage-layer]');

      var activeHoverType = null;
      var activeHoverKey = null;
      var currentInspectorPreview = null; // { type: 'product'|'layer', item: obj }

      if (typeof ResizeObserver === 'function' && stageEl) {
        _wheelResizeObserver = new ResizeObserver(function () {
          if (activeHoverType && activeHoverKey !== null && popoverEl && popoverEl.classList.contains('is-visible')) {
            positionHoverPopover(activeHoverType, activeHoverKey);
          }
        });
        _wheelResizeObserver.observe(stageEl);
      }

      function setStatusText(html) {
        if (statusBarEl) statusBarEl.innerHTML = html;
      }

      function applySvgFocusState(focusProduct, focusLayer, isHovering) {
        var idx;
        for (idx = 0; idx < nodeEls.length; idx++) {
          nodeEls[idx].classList.remove(
            'is-hovered',
            'is-included',
            'is-prereq',
            'is-partner',
            'is-ring-highlighted',
            'is-dimmed',
            'is-selected'
          );
        }
        for (idx = 0; idx < ringEls.length; idx++) {
          ringEls[idx].classList.remove('is-hovered', 'is-ring-linked', 'is-selected');
        }
        for (idx = 0; idx < stageLayerBtns.length; idx++) {
          stageLayerBtns[idx].classList.remove('is-active');
        }

        if (orbitTrackEl) {
          orbitTrackEl.style.opacity = focusLayer ? '0' : '1';
        }

        if (focusProduct) {
          var includedSet = {};
          var includedIds = Array.isArray(focusProduct.includesProducts) ? focusProduct.includesProducts : [];
          for (var incIdx = 0; incIdx < includedIds.length; incIdx++) {
            if (includedIds[incIdx] && includedIds[incIdx] !== focusProduct.id) {
              includedSet[includedIds[incIdx]] = true;
            }
          }

          var prereqSet = {};
          var prereqIds = Array.isArray(focusProduct.requiresBefore) ? focusProduct.requiresBefore : [];
          for (var pIdx = 0; pIdx < prereqIds.length; pIdx++) {
            if (prereqIds[pIdx] && prereqIds[pIdx] !== focusProduct.id && !includedSet[prereqIds[pIdx]]) {
              prereqSet[prereqIds[pIdx]] = true;
            }
          }

          var partnerSet = {};
          var syncIds = Array.isArray(focusProduct.synchronizedWith) ? focusProduct.synchronizedWith : [];
          for (var s = 0; s < syncIds.length; s++) {
            var sid = syncIds[s];
            if (sid && sid !== focusProduct.id && !includedSet[sid] && !prereqSet[sid]) {
              partnerSet[sid] = true;
            }
          }

          var hasIncluded = false;
          for (var ik in includedSet) {
            if (Object.prototype.hasOwnProperty.call(includedSet, ik)) {
              hasIncluded = true;
              break;
            }
          }
          var hasPrereq = false;
          for (var pk in prereqSet) {
            if (Object.prototype.hasOwnProperty.call(prereqSet, pk)) {
              hasPrereq = true;
              break;
            }
          }
          var hasPartner = false;
          for (var sk in partnerSet) {
            if (Object.prototype.hasOwnProperty.call(partnerSet, sk)) {
              hasPartner = true;
              break;
            }
          }
          var hasLinked = hasIncluded || hasPrereq || hasPartner;

          for (idx = 0; idx < nodeEls.length; idx++) {
            var el = nodeEls[idx];
            var pid = el.getAttribute('data-product-id');
            if (pid === focusProduct.id) {
              if (isHovering) el.classList.add('is-hovered');
              if (pinnedProduct && pinnedProduct.id === pid) el.classList.add('is-selected');
            } else if (includedSet[pid]) {
              el.classList.add('is-included');
            } else if (prereqSet[pid]) {
              el.classList.add('is-prereq');
            } else if (partnerSet[pid]) {
              el.classList.add('is-partner');
            } else if (hasLinked) {
              el.classList.add('is-dimmed');
            } else if (hasActiveFilter) {
              var fp = productById[pid];
              if (!fp || !productMatchesFilters(fp, activeCat)) {
                el.classList.add('is-dimmed');
              }
            }
          }
          return;
        }

        if (focusLayer) {
          var targetRing = Number(focusLayer.ringIndex) || 0;
          for (idx = 0; idx < ringEls.length; idx++) {
            var rEl = ringEls[idx];
            var rNum = Number(rEl.getAttribute('data-ring-index'));
            if (rNum === targetRing) {
              if (isHovering) rEl.classList.add('is-hovered');
              if (pinnedLayer && pinnedLayer.id === focusLayer.id) rEl.classList.add('is-selected');
            } else if (rNum > targetRing) {
              rEl.classList.add('is-ring-linked');
            }
          }
          for (idx = 0; idx < nodeEls.length; idx++) {
            nodeEls[idx].classList.add('is-ring-highlighted');
          }
          for (idx = 0; idx < stageLayerBtns.length; idx++) {
            if (Number(stageLayerBtns[idx].getAttribute('data-stage-layer')) === targetRing) {
              stageLayerBtns[idx].classList.add('is-active');
            }
          }
          return;
        }

        // Idle filter state
        if (hasActiveFilter) {
          for (idx = 0; idx < nodeEls.length; idx++) {
            var fpid = nodeEls[idx].getAttribute('data-product-id');
            var fprod = productById[fpid];
            if (!fprod || !productMatchesFilters(fprod, activeCat)) {
              nodeEls[idx].classList.add('is-dimmed');
            }
          }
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
            if (currentInspectorPreview.type === 'product' && typeof callbacks.onSelectProduct === 'function') {
              callbacks.onSelectProduct(currentInspectorPreview.item);
            } else if (currentInspectorPreview.type === 'layer' && typeof callbacks.onSelectCoreLayer === 'function') {
              callbacks.onSelectCoreLayer(currentInspectorPreview.item);
            }
          });
        }

        var backBtn = inspectorEl.querySelector('[data-inspector-action="back-overview"]');
        if (backBtn) {
          backBtn.addEventListener('click', function () {
            currentInspectorPreview = null;
            inspectorEl.innerHTML = buildInspectorOverviewHtml(layerByRing, N);
            bindInspectorEvents();
            restoreIdleOrPinnedWheel();
          });
        }

        var openFocusBtn = inspectorEl.querySelector('[data-inspector-action="open-focus"]');
        if (openFocusBtn) {
          openFocusBtn.addEventListener('click', function () {
            var targetId = openFocusBtn.getAttribute('data-product-id') || (pinnedProduct && pinnedProduct.id) || (currentInspectorPreview && currentInspectorPreview.type === 'product' && currentInspectorPreview.item && currentInspectorPreview.item.id);
            var targetProd = targetId ? productById[targetId] : null;
            if (targetProd && typeof callbacks.onOpenFocusStage === 'function') {
              callbacks.onOpenFocusStage(targetProd);
            }
          });
        }

        var jumpBtns = inspectorEl.querySelectorAll('[data-drawer-action="jump-product"]');
        for (var j = 0; j < jumpBtns.length; j++) {
          jumpBtns[j].addEventListener('click', function () {
            var targetId = this.getAttribute('data-product-id');
            var targetProd = productById[targetId];
            if (targetProd && typeof callbacks.onSelectProduct === 'function') {
              callbacks.onSelectProduct(targetProd);
            }
          });
        }

        var overviewCoreBtns = inspectorEl.querySelectorAll('[data-overview-core]');
        for (var oc = 0; oc < overviewCoreBtns.length; oc++) {
          (function (btn) {
            var rIdx = Number(btn.getAttribute('data-overview-core'));
            var layer = layerByRing[rIdx];
            if (!layer) return;
            btn.addEventListener('pointerenter', function () {
              applySvgFocusState(null, layer, true);
              setStatusText(buildCoreRingStatusHtml(layer));
            });
            btn.addEventListener('pointerleave', function () {
              restoreIdleOrPinnedWheel();
            });
            btn.addEventListener('click', function () {
              if (typeof callbacks.onSelectCoreLayer === 'function') {
                callbacks.onSelectCoreLayer(layer);
              }
            });
          })(overviewCoreBtns[oc]);
        }

        if (!focusStageProduct) {
          bindQuickTabButtons(inspectorEl);
        }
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

      function hideHoverPopover() {
        if (!popoverEl) return;
        popoverEl.classList.remove('is-visible');
        popoverEl.setAttribute('aria-hidden', 'true');
        if (stageEl) stageEl.classList.remove('is-popover-left');
      }

      function positionHoverPopover(targetType, targetKey) {
        if (!popoverEl) return;
        var stageRect = (stageEl && typeof stageEl.getBoundingClientRect === 'function')
          ? stageEl.getBoundingClientRect()
          : null;
        var svgRect = (svgEl && typeof svgEl.getBoundingClientRect === 'function')
          ? svgEl.getBoundingClientRect()
          : null;

        var stageW = (stageRect && stageRect.width > 0) ? stageRect.width : VB_W;
        var stageH = (stageRect && stageRect.height > 0) ? stageRect.height : VB_H;
        var scale = 1;
        var originX = (stageW - VB_W) / 2 - VB_X;
        var originY = (stageH - VB_H) / 2 - VB_Y;

        if (svgRect && svgRect.width > 0 && svgRect.height > 0) {
          scale = Math.min(svgRect.width / VB_W, svgRect.height / VB_H);
          var renderedW = VB_W * scale;
          var renderedH = VB_H * scale;
          var offsetLeft = stageRect ? (svgRect.left - stageRect.left) : 0;
          var offsetTop = stageRect ? (svgRect.top - stageRect.top) : 0;
          originX = offsetLeft + (svgRect.width - renderedW) / 2 - VB_X * scale;
          originY = offsetTop + (svgRect.height - renderedH) / 2 - VB_Y * scale;
        }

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

        if (targetType === 'ring') {
          left = Math.max(pad, stageW - popW - 20);
          top = 18;
          placement = 'top-right';
        } else if (targetType === 'node' && nodePositions[targetKey]) {
          var pos = nodePositions[targetKey];
          var px = originX + pos.x * scale;
          var py = originY + pos.y * scale;
          var lblLeft = originX + pos.labelLeft * scale;
          var lblRight = originX + pos.labelRight * scale;
          var medGap = (pos.rNode || 24) * scale + 20;

          var focusProd = pos.product || productById[targetKey] || null;
          var relatedIds = [];
          if (focusProd) {
            if (Array.isArray(focusProd.includesProducts)) relatedIds = relatedIds.concat(focusProd.includesProducts);
            if (Array.isArray(focusProd.requiresBefore)) relatedIds = relatedIds.concat(focusProd.requiresBefore);
          }

          function scoreOverlapWithHighlighted(candLeft, candTop) {
            var cL = Math.max(pad, Math.min(candLeft, stageW - popW - pad));
            var cT = Math.max(pad, Math.min(candTop, stageH - popH - pad));
            var cR = cL + popW;
            var cB = cT + popH;
            var score = 0;
            var checkIds = [targetKey].concat(relatedIds);
            for (var ci = 0; ci < checkIds.length; ci++) {
              var np = nodePositions[checkIds[ci]];
              if (!np) continue;
              var nL = originX + Math.min(np.x - (np.rNode || 24), np.labelLeft) * scale - 8;
              var nR = originX + Math.max(np.x + (np.rNode || 24), np.labelRight) * scale + 8;
              var nT = originY + Math.min(np.y - (np.rNode || 24), np.labelTop) * scale - 8;
              var nB = originY + Math.max(np.y + (np.rNode || 24), np.labelBottom) * scale + 8;
              var ox = Math.max(0, Math.min(cR, nR) - Math.max(cL, nL));
              var oy = Math.max(0, Math.min(cB, nB) - Math.max(cT, nT));
              score += ox * oy;
            }
            return score;
          }

          if (Math.abs(pos.cos) <= 0.15) {
            var apexRight = lblRight + 22;
            var apexLeft = lblLeft - popW - 22;
            if (apexRight + popW <= stageW - pad) {
              left = apexRight;
              placement = 'right';
            } else if (apexLeft >= pad) {
              left = apexLeft;
              placement = 'left';
            } else {
              left = stageW - popW - pad;
              placement = 'right';
            }
            top = pos.sin < 0 ? (py - 12) : (py - popH + 28);
          } else if (pos.cos > 0) {
            var rightCandidate = lblRight + 18;
            var farLeftCandidate = pad;
            var candTop = py - popH * 0.45;
            if (rightCandidate + popW <= stageW - pad) {
              left = rightCandidate;
              placement = 'right';
              top = candTop;
            } else if (relatedIds.length > 0 && scoreOverlapWithHighlighted(farLeftCandidate, candTop) < scoreOverlapWithHighlighted(px - medGap - popW, candTop)) {
              left = farLeftCandidate;
              placement = 'left';
              top = candTop;
            } else {
              left = px - medGap - popW;
              placement = 'left';
              top = candTop;
            }
          } else {
            var leftCandidate = lblLeft - popW - 18;
            var farRightCandidate = stageW - popW - pad;
            var candTopL = py - popH * 0.45;
            if (leftCandidate >= pad) {
              left = leftCandidate;
              placement = 'left';
              top = candTopL;
            } else if (relatedIds.length > 0 && scoreOverlapWithHighlighted(farRightCandidate, candTopL) < scoreOverlapWithHighlighted(px + medGap, candTopL)) {
              left = farRightCandidate;
              placement = 'right';
              top = candTopL;
            } else {
              left = px + medGap;
              placement = 'right';
              top = candTopL;
            }
          }

          // If highlighted green/amber nodes still overlap popover, prefer the clearest corner
          if (relatedIds.length > 0 && scoreOverlapWithHighlighted(left, top) > 0) {
            var altSpots = [
              { l: pad, t: pad, p: 'left' },
              { l: pad, t: stageH - popH - pad, p: 'left' },
              { l: stageW - popW - pad, t: pad, p: 'right' },
              { l: stageW - popW - pad, t: stageH - popH - pad, p: 'right' }
            ];
            var bestScore = scoreOverlapWithHighlighted(left, top);
            for (var asIdx = 0; asIdx < altSpots.length; asIdx++) {
              var sAlt = scoreOverlapWithHighlighted(altSpots[asIdx].l, altSpots[asIdx].t);
              if (sAlt < bestScore) {
                bestScore = sAlt;
                left = altSpots[asIdx].l;
                top = altSpots[asIdx].t;
                placement = altSpots[asIdx].p;
              }
            }
          }
        }

        left = Math.max(pad, Math.min(left, stageW - popW - pad));
        top = Math.max(pad, Math.min(top, stageH - popH - pad));

        popoverEl.style.left = Math.round(left) + 'px';
        popoverEl.style.top = Math.round(top) + 'px';
        popoverEl.setAttribute('data-placement', placement);
        if (stageEl) {
          if (placement === 'left') stageEl.classList.add('is-popover-left');
          else stageEl.classList.remove('is-popover-left');
        }
      }

      function showHoverPopover(targetType, targetKey, html) {
        if (!popoverEl) return;
        var canShowPres = isPresentationView && !pinnedProduct && !pinnedLayer;
        var canShowDetailPeek = !isPresentationView && (
          (pinnedProduct && (targetType !== 'node' || pinnedProduct.id !== targetKey)) ||
          (pinnedLayer && (targetType !== 'ring' || Number(pinnedLayer.ringIndex) !== Number(targetKey)))
        );
        if (!canShowPres && !canShowDetailPeek) {
          hideHoverPopover();
          return;
        }
        if (html && html.indexOf('sp-pop-section') !== -1) {
          popoverEl.classList.add('is-layered-pitch');
        } else {
          popoverEl.classList.remove('is-layered-pitch');
        }
        popoverEl.innerHTML = html;
        positionHoverPopover(targetType, targetKey);
        popoverEl.setAttribute('aria-hidden', 'false');
        popoverEl.classList.add('is-visible');
      }

      function restoreIdleOrPinnedWheel() {
        activeHoverType = null;
        activeHoverKey = null;
        hideHoverPopover();
        if (pinnedProduct) {
          applySvgFocusState(pinnedProduct, null, false);
          setStatusText(buildProductStatusHtml(pinnedProduct, true));
        } else if (pinnedLayer) {
          applySvgFocusState(null, pinnedLayer, false);
          setStatusText(buildCoreRingStatusHtml(pinnedLayer));
        } else {
          applySvgFocusState(null, null, false);
          setStatusText(isPresentationView ? idlePresentationHint : idleDetailHint);
        }
      }

      function activateProductHover(prod) {
        if (!prod) return;
        activeHoverType = 'node';
        activeHoverKey = prod.id;
        applySvgFocusState(prod, null, true);
        setStatusText(buildProductStatusHtml(prod, false));
        showHoverPopover('node', prod.id, buildHoverPopoverProductHtml(prod, catById, productById, isPresentationView));

        if (!isPresentationView && !pinnedProduct && !pinnedLayer && inspectorEl) {
          if (!currentInspectorPreview || currentInspectorPreview.type !== 'product' || currentInspectorPreview.item.id !== prod.id) {
            currentInspectorPreview = { type: 'product', item: prod };
            inspectorEl.innerHTML = buildInspectorProductHtml(prod, false, state, catById, productById);
            bindInspectorEvents();
          }
        }
      }

      function activateRingHover(ringIndex) {
        var layer = layerByRing[ringIndex];
        if (!layer) return;
        activeHoverType = 'ring';
        activeHoverKey = ringIndex;
        applySvgFocusState(null, layer, true);
        setStatusText(buildCoreRingStatusHtml(layer));
        showHoverPopover('ring', ringIndex, buildHoverPopoverLayerHtml(layer, N));

        if (!isPresentationView && !pinnedProduct && !pinnedLayer && inspectorEl) {
          if (!currentInspectorPreview || currentInspectorPreview.type !== 'layer' || currentInspectorPreview.item.id !== layer.id) {
            currentInspectorPreview = { type: 'layer', item: layer };
            inspectorEl.innerHTML = buildInspectorCoreLayerHtml(layer, false, state, productById);
            bindInspectorEvents();
          }
        }
      }

      function handleProductClick(prod) {
        if (!prod) return;
        hideHoverPopover();
        if (isPresentationView && pinnedProduct && pinnedProduct.id === prod.id) {
          if (typeof callbacks.onClearSelection === 'function') {
            callbacks.onClearSelection();
          }
          return;
        }
        if (typeof callbacks.onSelectProduct === 'function') {
          callbacks.onSelectProduct(prod);
        }
      }

      function handleLayerClick(layer) {
        if (!layer) return;
        hideHoverPopover();
        if (isPresentationView && pinnedLayer && pinnedLayer.id === layer.id) {
          if (typeof callbacks.onClearSelection === 'function') {
            callbacks.onClearSelection();
          }
          return;
        }
        if (typeof callbacks.onSelectCoreLayer === 'function') {
          callbacks.onSelectCoreLayer(layer);
        }
      }

      // Initialize pinned state visuals & bind inspector events
      restoreIdleOrPinnedWheel();
      bindInspectorEvents();

      // Bind node listeners
      for (i = 0; i < nodeEls.length; i++) {
        (function (nodeEl) {
          var pid = nodeEl.getAttribute('data-product-id');
          var prod = productById[pid];
          if (!prod) return;

          nodeEl.addEventListener('pointerenter', function (e) {
            if (e.pointerType === 'touch') return;
            activateProductHover(prod);
          });

          nodeEl.addEventListener('focus', function () {
            activateProductHover(prod);
          });

          nodeEl.addEventListener('pointerleave', function (e) {
            if (e.pointerType === 'touch') return;
            if (activeHoverType === 'node' && activeHoverKey === prod.id) {
              restoreIdleOrPinnedWheel();
            }
          });

          nodeEl.addEventListener('blur', function () {
            if (activeHoverType === 'node' && activeHoverKey === prod.id) {
              restoreIdleOrPinnedWheel();
            }
          });

          nodeEl.addEventListener('click', function (e) {
            e.stopPropagation();
            handleProductClick(prod);
          });

          nodeEl.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleProductClick(prod);
            }
          });
        })(nodeEls[i]);
      }

      // Bind core ring listeners
      for (i = 0; i < ringEls.length; i++) {
        (function (ringEl) {
          var ringIdx = Number(ringEl.getAttribute('data-ring-index'));
          var layer = layerByRing[ringIdx];
          if (!layer) return;

          ringEl.addEventListener('pointerenter', function (e) {
            if (e.pointerType === 'touch') return;
            activateRingHover(ringIdx);
          });

          ringEl.addEventListener('focus', function () {
            activateRingHover(ringIdx);
          });

          ringEl.addEventListener('pointerleave', function (e) {
            if (e.pointerType === 'touch') return;
            if (activeHoverType === 'ring' && activeHoverKey === ringIdx) {
              restoreIdleOrPinnedWheel();
            }
          });

          ringEl.addEventListener('blur', function () {
            if (activeHoverType === 'ring' && activeHoverKey === ringIdx) {
              restoreIdleOrPinnedWheel();
            }
          });

          ringEl.addEventListener('click', function (e) {
            e.stopPropagation();
            handleLayerClick(layer);
          });

          ringEl.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleLayerClick(layer);
            }
          });
        })(ringEls[i]);
      }

      // Bind floating Stage Core Layer Quick Dock (Presentation view)
      for (i = 0; i < stageLayerBtns.length; i++) {
        (function (btn) {
          var ringIdx = Number(btn.getAttribute('data-stage-layer'));
          var layer = layerByRing[ringIdx];
          if (!layer) return;

          btn.addEventListener('pointerenter', function (e) {
            if (e.pointerType === 'touch') return;
            activateRingHover(ringIdx);
          });

          btn.addEventListener('focus', function () {
            activateRingHover(ringIdx);
          });

          btn.addEventListener('pointerleave', function (e) {
            if (e.pointerType === 'touch') return;
            if (activeHoverType === 'ring' && activeHoverKey === ringIdx) {
              restoreIdleOrPinnedWheel();
            }
          });

          btn.addEventListener('blur', function () {
            if (activeHoverType === 'ring' && activeHoverKey === ringIdx) {
              restoreIdleOrPinnedWheel();
            }
          });

          btn.addEventListener('click', function (e) {
            e.stopPropagation();
            handleLayerClick(layer);
          });
        })(stageLayerBtns[i]);
      }

      // Bind top bar Category chips
      var catBtns = workspaceEl.querySelectorAll('[data-cat-id]');
      for (i = 0; i < catBtns.length; i++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var cid = btn.getAttribute('data-cat-id') || null;
            if (typeof callbacks.onFilterCategory === 'function') {
              callbacks.onFilterCategory(cid === activeCat ? null : cid);
            }
          });
        })(catBtns[i]);
      }

      // Bind wheel view mode segmented switch & Auto-Focus option
      var autoFocusBtn = workspaceEl.querySelector('[data-wheel-autofocus-toggle]');
      if (autoFocusBtn) {
        autoFocusBtn.addEventListener('click', function () {
          if (typeof callbacks.onToggleAutoFocus === 'function') {
            callbacks.onToggleAutoFocus(!wheelAutoFocus);
          }
        });
      }

      var viewBtns = workspaceEl.querySelectorAll('.sp-wheel-view-btn');
      for (i = 0; i < viewBtns.length; i++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var nextMode = btn.getAttribute('data-wheel-view');
            if (nextMode && typeof callbacks.onChangeWheelViewMode === 'function') {
              callbacks.onChangeWheelViewMode(nextMode);
            }
          });
        })(viewBtns[i]);
      }

      // Bind Kiểu A Spotlight Modal controls in Presentation view
      var backdropEl = workspaceEl.querySelector('[data-spotlight-backdrop]');
      if (backdropEl) {
        backdropEl.addEventListener('click', function (e) {
          if (e.target === backdropEl && typeof callbacks.onClearSelection === 'function') {
            callbacks.onClearSelection();
          }
        });
      }

      var expandFocusBtn = workspaceEl.querySelector('[data-spotlight-action="expand-focus"]');
      if (expandFocusBtn) {
        expandFocusBtn.addEventListener('click', function () {
          if (pinnedProduct && typeof callbacks.onOpenFocusStage === 'function') {
            callbacks.onOpenFocusStage(pinnedProduct);
          }
        });
      }

      var closeSpotlightBtn = workspaceEl.querySelector('[data-spotlight-action="close"]');
      if (closeSpotlightBtn) {
        closeSpotlightBtn.addEventListener('click', function () {
          if (typeof callbacks.onClearSelection === 'function') {
            callbacks.onClearSelection();
          }
        });
      }

      function stepSpotlight(delta) {
        if (pinnedProduct && wheelProducts.length > 0 && typeof callbacks.onSelectProduct === 'function') {
          var curIdx = -1;
          for (var w = 0; w < wheelProducts.length; w++) {
            if (wheelProducts[w] && wheelProducts[w].id === pinnedProduct.id) {
              curIdx = w;
              break;
            }
          }
          var baseIdx = curIdx === -1 ? 0 : curIdx;
          var nextIdx = (baseIdx + delta + wheelProducts.length) % wheelProducts.length;
          callbacks.onSelectProduct(wheelProducts[nextIdx]);
          return;
        }
        if (pinnedLayer && typeof callbacks.onSelectCoreLayer === 'function') {
          var curRing = Number(pinnedLayer.ringIndex) || 1;
          var nextRing = ((curRing - 1 + delta + 4) % 4) + 1;
          var nextLayer = layerByRing[nextRing];
          if (nextLayer) {
            callbacks.onSelectCoreLayer(nextLayer);
          }
        }
      }

      var prevBtn = workspaceEl.querySelector('[data-spotlight-action="prev"]');
      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          stepSpotlight(-1);
        });
      }

      var nextBtn = workspaceEl.querySelector('[data-spotlight-action="next"]');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          stepSpotlight(1);
        });
      }

      var fullDetailBtn = workspaceEl.querySelector('[data-spotlight-action="full-detail"]');
      if (fullDetailBtn) {
        fullDetailBtn.addEventListener('click', function () {
          if (typeof callbacks.onOpenFullDetail === 'function') {
            callbacks.onOpenFullDetail(pinnedProduct || pinnedLayer, pinnedProduct ? 'product' : 'layer');
          }
        });
      }

      var spotJumpBtns = workspaceEl.querySelectorAll('[data-spotlight-jump]');
      for (i = 0; i < spotJumpBtns.length; i++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var pid = btn.getAttribute('data-spotlight-jump');
            var targetProd = productById[pid];
            if (targetProd && typeof callbacks.onSelectProduct === 'function') {
              callbacks.onSelectProduct(targetProd);
            }
          });
        })(spotJumpBtns[i]);
      }

      var focusStageEl = workspaceEl.querySelector('[data-focus-stage]');
      if (isPresentationView || focusStageEl) {
        bindQuickTabButtons(workspaceEl);
      }

      // Bind Fullscreen Focus Presentation Stage controls
      if (focusStageEl) {
        var focusCloseBtns = workspaceEl.querySelectorAll('[data-focus-action="close-all"]');
        for (i = 0; i < focusCloseBtns.length; i++) {
          focusCloseBtns[i].addEventListener('click', function () {
            if (typeof callbacks.onCloseFocusStage === 'function') {
              callbacks.onCloseFocusStage(true);
            }
          });
        }

        var focusCollapseBtn = workspaceEl.querySelector('[data-focus-action="collapse"]');
        if (focusCollapseBtn) {
          focusCollapseBtn.addEventListener('click', function () {
            if (typeof callbacks.onCloseFocusStage === 'function') {
              callbacks.onCloseFocusStage(false);
            }
          });
        }

        var focusFullDetailBtn = workspaceEl.querySelector('[data-focus-action="full-detail"]');
        if (focusFullDetailBtn) {
          focusFullDetailBtn.addEventListener('click', function () {
            if (focusStageProduct && typeof callbacks.onOpenFullDetail === 'function') {
              callbacks.onOpenFullDetail(focusStageProduct, 'product');
            }
          });
        }

        var focusPrevBtn = workspaceEl.querySelector('[data-focus-action="prev-prod"]');
        if (focusPrevBtn) {
          focusPrevBtn.addEventListener('click', function () {
            if (typeof callbacks.onStepProduct === 'function') {
              callbacks.onStepProduct(-1);
            }
          });
        }

        var focusNextBtn = workspaceEl.querySelector('[data-focus-action="next-prod"]');
        if (focusNextBtn) {
          focusNextBtn.addEventListener('click', function () {
            if (typeof callbacks.onStepProduct === 'function') {
              callbacks.onStepProduct(1);
            }
          });
        }

        var focusTabBtns = workspaceEl.querySelectorAll('[data-focus-pane-tab]');
        var focusPanes = workspaceEl.querySelectorAll('[data-focus-pane]');
        var applyFocusScene = function (nextTab) {
          if (nextTab !== 'overview' && nextTab !== 'sync' && nextTab !== 'licensing') return false;
          focusStageEl.setAttribute('data-focus-tab', nextTab);
          var tIdx;
          for (tIdx = 0; tIdx < focusTabBtns.length; tIdx++) {
            var isMatch = focusTabBtns[tIdx].getAttribute('data-focus-pane-tab') === nextTab;
            if (isMatch) {
              focusTabBtns[tIdx].classList.add('is-active');
            } else {
              focusTabBtns[tIdx].classList.remove('is-active');
            }
            focusTabBtns[tIdx].setAttribute('aria-selected', isMatch ? 'true' : 'false');
          }
          for (tIdx = 0; tIdx < focusPanes.length; tIdx++) {
            var paneMatch = focusPanes[tIdx].getAttribute('data-focus-pane') === nextTab;
            if (paneMatch) {
              focusPanes[tIdx].classList.add('is-active');
              if (typeof focusPanes[tIdx].removeAttribute === 'function') {
                focusPanes[tIdx].removeAttribute('hidden');
              }
            } else {
              focusPanes[tIdx].classList.remove('is-active');
              focusPanes[tIdx].setAttribute('hidden', 'hidden');
            }
          }
          return true;
        };
        _activeFocusSceneSetter = applyFocusScene;
        for (i = 0; i < focusTabBtns.length; i++) {
          (function (btn) {
            btn.addEventListener('click', function () {
              var nextTab = btn.getAttribute('data-focus-pane-tab');
              if (nextTab) applyFocusScene(nextTab);
            });
          })(focusTabBtns[i]);
        }

        // Bind interactive Oval Orbit satellite cards & dynamic presenter ribbon
        var orbitStageEl = workspaceEl.querySelector('[data-orbit-stage]');
        var orbitCards = workspaceEl.querySelectorAll('[data-orbit-idx]');
        var orbitLinks = workspaceEl.querySelectorAll('[data-orbit-link]');
        var orbitRibbons = workspaceEl.querySelectorAll('[data-orbit-ribbon]');
        var orbitResetBtns = workspaceEl.querySelectorAll('[data-orbit-reset]');

        var setActiveOrbit = function (idxStr) {
          if (!orbitStageEl) return;
          var curActive = orbitStageEl.getAttribute('data-orbit-active') || '';
          var nextVal = idxStr && curActive !== String(idxStr) ? String(idxStr) : '';
          orbitStageEl.setAttribute('data-orbit-active', nextVal);
          if (nextVal) {
            orbitStageEl.classList.add('has-orbit-focus');
          } else {
            orbitStageEl.classList.remove('has-orbit-focus');
          }

          var oi;
          for (oi = 0; oi < orbitCards.length; oi++) {
            var cardMatch = Boolean(nextVal) && orbitCards[oi].getAttribute('data-orbit-idx') === nextVal;
            if (cardMatch) {
              orbitCards[oi].classList.add('is-orbit-active');
            } else {
              orbitCards[oi].classList.remove('is-orbit-active');
            }
            orbitCards[oi].setAttribute('aria-pressed', cardMatch ? 'true' : 'false');
          }

          for (oi = 0; oi < orbitLinks.length; oi++) {
            var linkMatch = Boolean(nextVal) && orbitLinks[oi].getAttribute('data-orbit-link') === nextVal;
            if (linkMatch) {
              orbitLinks[oi].classList.add('is-orbit-active');
            } else {
              orbitLinks[oi].classList.remove('is-orbit-active');
            }
          }

          var targetRibbon = nextVal || 'default';
          for (oi = 0; oi < orbitRibbons.length; oi++) {
            var ribMatch = orbitRibbons[oi].getAttribute('data-orbit-ribbon') === targetRibbon;
            if (ribMatch) {
              orbitRibbons[oi].classList.add('is-active');
              if (typeof orbitRibbons[oi].removeAttribute === 'function') {
                orbitRibbons[oi].removeAttribute('hidden');
              }
            } else {
              orbitRibbons[oi].classList.remove('is-active');
              orbitRibbons[oi].setAttribute('hidden', 'hidden');
            }
          }
        };

        for (i = 0; i < orbitCards.length; i++) {
          (function (card) {
            card.addEventListener('click', function () {
              setActiveOrbit(card.getAttribute('data-orbit-idx'));
            });
          })(orbitCards[i]);
        }

        for (i = 0; i < orbitResetBtns.length; i++) {
          orbitResetBtns[i].addEventListener('click', function () {
            setActiveOrbit('');
          });
        }
      }

      // Bind mobile quick strip buttons
      var mobCoreBtns = workspaceEl.querySelectorAll('[data-mobile-core]');
      for (i = 0; i < mobCoreBtns.length; i++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var rIdx = Number(btn.getAttribute('data-mobile-core'));
            var layer = layerByRing[rIdx];
            handleLayerClick(layer);
          });
        })(mobCoreBtns[i]);
      }

      var mobBtns = workspaceEl.querySelectorAll('[data-mobile-product]');
      for (i = 0; i < mobBtns.length; i++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var pid = btn.getAttribute('data-mobile-product');
            var prod = productById[pid];
            handleProductClick(prod);
          });
        })(mobBtns[i]);
      }
    },
    setFocusScene: function (sceneKey) {
      if (typeof _activeFocusSceneSetter === 'function') {
        return _activeFocusSceneSetter(sceneKey);
      }
      return false;
    }
  };
})();
