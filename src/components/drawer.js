window.SP = window.SP || {};

(function (SP) {
  'use strict';

  var LIGHT_CAT_COLORS = {
    endpoint: '#005BC8',
    network: '#0284C7',
    secops: '#2563EB',
    identity: '#6D28D9',
    workspace: '#059669',
    governance: '#D97706'
  };

  var _rootEl = null;
  var _isOpen = false;
  var _mode = null; // 'product' | 'layer' | 'fusion'
  var _currentItem = null;
  var _state = {};
  var _callbacks = {};
  var _renderEpoch = 0;
  var _escBound = false;
  var _closeTimer = null;

  function cancelPendingClose() {
    if (_closeTimer !== null && typeof window !== 'undefined' && typeof window.clearTimeout === 'function') {
      window.clearTimeout(_closeTimer);
      _closeTimer = null;
    }
  }

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderIconSafe(key, size) {
    if (SP && typeof SP.renderIcon === 'function') {
      return SP.renderIcon(key || 'shield', size || 24);
    }
    return '<svg width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/></svg>';
  }

  function findById(list, id) {
    if (!Array.isArray(list) || !id) return null;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id) return list[i];
    }
    return null;
  }

  function getCategories(state) {
    return (state && Array.isArray(state.categories) && state.categories) ||
      (Array.isArray(SP.CATEGORIES) && SP.CATEGORIES) || [];
  }

  function getUseCases(state) {
    return (state && Array.isArray(state.useCases) && state.useCases) ||
      (Array.isArray(SP.USE_CASES) && SP.USE_CASES) || [];
  }

  function getProducts(state) {
    return (state && Array.isArray(state.products) && state.products) || [];
  }

  function getCoreLayers(state) {
    return (state && Array.isArray(state.coreLayers) && state.coreLayers) ||
      (Array.isArray(SP.CORE_LAYERS) && SP.CORE_LAYERS) || [];
  }

  function getFusionData(state) {
    return (state && state.fusionData) || SP.FUSION_DATA || null;
  }

  function findFusionNodeById(fusionData, id) {
    if (!fusionData || !id) return null;
    if (fusionData.nodesById && fusionData.nodesById[id]) return fusionData.nodesById[id];
    if (fusionData.nodeById && fusionData.nodeById[id]) return fusionData.nodeById[id];
    if (fusionData.foundation && fusionData.foundation.id === id) return fusionData.foundation;
    var mgmt = Array.isArray(fusionData.managementModels) ? fusionData.managementModels : [];
    for (var m = 0; m < mgmt.length; m++) {
      if (mgmt[m] && mgmt[m].id === id) return mgmt[m];
    }
    var tiers = Array.isArray(fusionData.tiers) ? fusionData.tiers : [];
    for (var t = 0; t < tiers.length; t++) {
      var tier = tiers[t];
      if (!tier) continue;
      if (tier.id === id) return tier;
      var groups = Array.isArray(tier.groups) ? tier.groups : [];
      for (var g = 0; g < groups.length; g++) {
        var grp = groups[g];
        if (!grp) continue;
        if (grp.id === id) return grp;
        var items = Array.isArray(grp.items) ? grp.items : [];
        for (var k = 0; k < items.length; k++) {
          if (items[k] && items[k].id === id) return items[k];
        }
      }
    }
    return null;
  }

  function getCategoryLightColor(catOrId) {
    var id = typeof catOrId === 'string' ? catOrId : (catOrId && catOrId.id);
    if (id && LIGHT_CAT_COLORS[id]) return LIGHT_CAT_COLORS[id];
    return '#005BC8';
  }

  function classifyLicensingModel(lic) {
    var model = lic && lic.model ? String(lic.model) : '';
    var lower = model.toLowerCase();
    if (lower.indexOf('phần cứng') !== -1 || lower.indexOf('hardware') !== -1) {
      return { cls: 'is-hardware', shortLabel: 'Phần cứng + Thuê bao', fullLabel: model };
    }
    if (
      (lower.indexOf('add-on') !== -1 || lower.indexOf('bổ sung') !== -1 || lower.indexOf('bắt buộc') !== -1) &&
      lower.indexOf('độc lập') !== 0 &&
      lower.indexOf('standalone') !== 0
    ) {
      return { cls: 'is-addon', shortLabel: 'Add-on', fullLabel: model };
    }
    if ((lower.indexOf('độc lập') === 0 || lower.indexOf('standalone') === 0) && (lower.indexOf('bổ sung') !== -1 || lower.indexOf('add-on') !== -1)) {
      return { cls: 'is-standalone', shortLabel: 'Độc lập / Add-on', fullLabel: model };
    }
    return { cls: 'is-standalone', shortLabel: 'Độc lập', fullLabel: model || 'Độc lập (Standalone)' };
  }

  function ensureRoot() {
    if (typeof document === 'undefined') return null;
    if (_rootEl && document.body.contains(_rootEl)) return _rootEl;
    _rootEl = document.getElementById('sp-drawer-root');
    if (!_rootEl) {
      _rootEl = document.createElement('div');
      _rootEl.id = 'sp-drawer-root';
      document.body.appendChild(_rootEl);
    }
    bindGlobalEscape();
    return _rootEl;
  }

  function bindGlobalEscape() {
    if (_escBound || typeof document === 'undefined') return;
    _escBound = true;
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !_isOpen) return;
      e.stopImmediatePropagation();
      Drawer.close();
    });
  }

  function renderProductChips(ids, products, categories, variant) {
    if (!Array.isArray(ids) || ids.length === 0) {
      return '<p class="sp-drawer-muted">Chưa có sản phẩm liên kết.</p>';
    }
    var isPrereq = variant === 'prereq';
    var isIncluded = variant === 'included';
    var chipCls = isIncluded ? 'sp-included-chip' : (isPrereq ? 'sp-prereq-chip' : 'sp-sync-chip');
    var html = '<div class="sp-chip-list">';
    var rendered = 0;
    for (var i = 0; i < ids.length; i++) {
      var target = findById(products, ids[i]);
      if (!target) continue;
      rendered++;
      var cat = findById(categories, target.category);
      var catColor = getCategoryLightColor(cat || target.category);
      html += (
        '<button type="button" class="' + chipCls + '" data-drawer-action="jump-product" data-product-id="' + esc(target.id) + '" style="--chip-accent:' + esc(catColor) + '">' +
          (isIncluded ? '<span class="sp-included-tag">✓ Đã gồm</span>' : '') +
          (isPrereq ? '<span class="sp-prereq-tag">Cần có trước</span>' : '') +
          '<span class="sp-sync-chip-icon">' + renderIconSafe(target.iconKey, 16) + '</span>' +
          '<span class="sp-sync-chip-name">' + esc(target.fullName || target.name) + '</span>' +
          '<span class="sp-sync-chip-arrow" aria-hidden="true">→</span>' +
        '</button>'
      );
    }
    html += '</div>';
    return rendered > 0 ? html : '<p class="sp-drawer-muted">Chưa có sản phẩm liên kết.</p>';
  }

  function buildProductSectionsHtml(productOrId, state) {
    state = state || {};
    var products = getProducts(state);
    var product = typeof productOrId === 'string'
      ? findById(products, productOrId)
      : productOrId;
    if (!product) return '';

    var categories = getCategories(state);
    var useCases = getUseCases(state);
    var pos = product.positioning || {};
    var strengths = Array.isArray(product.strengths) ? product.strengths : [];
    var deployments = Array.isArray(product.deploymentModels) ? product.deploymentModels : [];
    var segments = Array.isArray(product.targetSegments) ? product.targetSegments : [];
    var prodUseCases = Array.isArray(product.useCases) ? product.useCases : [];
    var specificUseCases = Array.isArray(product.productUseCases) ? product.productUseCases : [];
    var includedIds = Array.isArray(product.includesProducts) ? product.includesProducts : [];
    var prereqIds = Array.isArray(product.requiresBefore) ? product.requiresBefore : [];
    var syncIds = (Array.isArray(product.synchronizedWith) ? product.synchronizedWith : []).filter(function (id) {
      return prereqIds.indexOf(id) === -1 && includedIds.indexOf(id) === -1;
    });
    var lic = product.licensing && typeof product.licensing === 'object' ? product.licensing : null;

    var sec1Html =
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">01</span> Định vị &amp; Tổng quan</h3>' +
        (product.shortSummary ? '<p class="sp-drawer-summary">' + esc(product.shortSummary) + '</p>' : '') +
        (pos.headline ? '<div class="sp-drawer-headline-box">“' + esc(pos.headline) + '”</div>' : '') +
        '<div class="sp-drawer-kv-grid">' +
          '<div class="sp-drawer-kv-card">' +
            '<div class="sp-kv-label">Vị trí trong kiến trúc</div>' +
            '<div class="sp-kv-val">' + esc(pos.whereItFits || 'Đang cập nhật') + '</div>' +
          '</div>' +
          '<div class="sp-drawer-kv-card">' +
            '<div class="sp-kv-label">Khách hàng phù hợp</div>' +
            '<div class="sp-kv-val">' + esc(pos.idealCustomer || 'Đang cập nhật') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="sp-drawer-meta-rows">' +
          '<div class="sp-meta-group">' +
            '<span class="sp-meta-label">Mô hình triển khai:</span>' +
            '<div class="sp-tag-row">' +
              (deployments.length
                ? deployments.map(function (d) { return '<span class="sp-tag sp-tag-deploy">' + esc(d) + '</span>'; }).join('')
                : '<span class="sp-drawer-muted">Chưa cập nhật</span>') +
            '</div>' +
          '</div>' +
          '<div class="sp-meta-group">' +
            '<span class="sp-meta-label">Phân khúc mục tiêu:</span>' +
            '<div class="sp-tag-row">' +
              (segments.length
                ? segments.map(function (s) { return '<span class="sp-tag sp-tag-segment">' + esc(s) + '</span>'; }).join('')
                : '<span class="sp-drawer-muted">Mọi phân khúc</span>') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var sec2Html =
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">02</span> Điểm mạnh cốt lõi</h3>' +
        (strengths.length
          ? '<ol class="sp-strength-list">' +
              strengths.map(function (item, idx) {
                return (
                  '<li class="sp-strength-item">' +
                    '<span class="sp-strength-num">' + (idx + 1) + '</span>' +
                    '<span class="sp-strength-text">' + esc(item) + '</span>' +
                  '</li>'
                );
              }).join('') +
            '</ol>'
          : '<p class="sp-drawer-muted">Chưa có thông tin điểm mạnh.</p>') +
      '</section>';

    var syncChipsHtml = syncIds.length > 0 ? renderProductChips(syncIds, products, categories, 'sync') : '';
    var hasSyncChips = syncIds.length > 0 && syncChipsHtml.indexOf('sp-sync-chip') !== -1;

    var sec3Html =
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">03</span> Synchronized Security™ (phối hợp hệ sinh thái)</h3>' +
        (product.syncStory
          ? '<div class="sp-sync-story-box">' +
              '<div class="sp-sync-story-label">Cơ chế phối hợp đa lớp</div>' +
              '<p>' + esc(product.syncStory) + '</p>' +
            '</div>'
          : '') +
        (prereqIds.length > 0
          ? '<div class="sp-prereq-links-wrap">' +
              '<div class="sp-meta-label sp-prereq-label">Cần có trước (điều kiện bắt buộc triển khai Add-on):</div>' +
              renderProductChips(prereqIds, products, categories, 'prereq') +
            '</div>'
          : '') +
        (hasSyncChips
          ? '<div class="sp-sync-links-wrap">' +
              '<div class="sp-meta-label">Sản phẩm phối hợp liên quan (nhấn để chuyển nhanh):</div>' +
              syncChipsHtml +
            '</div>'
          : '') +
      '</section>';

    var ucCardsHtml = '';
    if (specificUseCases.length > 0) {
      ucCardsHtml =
        '<div class="sp-uc-badge-grid">' +
          specificUseCases.map(function (item) {
            return (
              '<div class="sp-uc-card">' +
                '<div class="sp-uc-card-name">' + esc(item.title || '') + '</div>' +
                (item.scenario ? '<div class="sp-uc-card-desc">' + esc(item.scenario) + '</div>' : '') +
              '</div>'
            );
          }).join('') +
        '</div>';
    } else if (prodUseCases.length > 0) {
      ucCardsHtml =
        '<div class="sp-uc-badge-grid">' +
          prodUseCases.map(function (ucId) {
            var uc = findById(useCases, ucId);
            return (
              '<div class="sp-uc-card">' +
                '<div class="sp-uc-card-name">' + esc((uc && uc.name) || ucId) + '</div>' +
                (uc && uc.description ? '<div class="sp-uc-card-desc">' + esc(uc.description) + '</div>' : '') +
              '</div>'
            );
          }).join('') +
        '</div>';
    } else {
      ucCardsHtml = '<p class="sp-drawer-muted">Chưa có tình huống ứng dụng.</p>';
    }

    var sec4Html =
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">04</span> Tình huống ứng dụng thực tế</h3>' +
        ucCardsHtml +
      '</section>';

    // Section 05: Cấp phép (Licensing) — compact layout
    var licHeadBadgeHtml = '';
    var licBodyHtml = '';
    if (lic) {
      var licMeta = classifyLicensingModel(lic);
      var packages = Array.isArray(lic.packages) ? lic.packages : [];
      var prereqText = lic.prerequisites || 'Không yêu cầu gói Sophos khác.';
      var isStrictPrereq = prereqIds.length > 0 || licMeta.cls === 'is-addon' || (/bắt buộc/i.test(prereqText) && !/không\s+(?:yêu cầu\s+|cần\s+)?bắt buộc/i.test(prereqText));
      var metricText = lic.metric || 'Theo User và Server hoặc thiết bị (1–3 năm hoặc MSP Flex hằng tháng).';

      licHeadBadgeHtml = '<span class="sp-lic-model-badge ' + licMeta.cls + '">' + esc(licMeta.fullLabel) + '</span>';
      var includedChipsBlockHtml = includedIds.length > 0
        ? '<div class="sp-included-links-wrap">' +
            '<div class="sp-meta-label sp-included-label">✓ Đã bao gồm sẵn trong gói này (không cần mua trùng):</div>' +
            renderProductChips(includedIds, products, categories, 'included') +
          '</div>'
        : '';
      licBodyHtml =
        includedChipsBlockHtml +
        (packages.length
          ? '<div class="sp-lic-block">' +
              '<div class="sp-lic-sub-label">Các gói cấp phép</div>' +
              '<ul class="sp-lic-pkg-list">' +
                packages.map(function (pkg) { return '<li>' + esc(pkg) + '</li>'; }).join('') +
              '</ul>' +
            '</div>'
          : '') +
        '<div class="sp-lic-meta-grid">' +
          '<div class="sp-lic-prereq-box' + (isStrictPrereq ? ' is-strict' : '') + '">' +
            '<div class="sp-lic-sub-label">Điều kiện bắt buộc</div>' +
            '<p>' + esc(prereqText) + '</p>' +
          '</div>' +
          '<div class="sp-lic-metric-box">' +
            '<div class="sp-lic-sub-label">Tính phí</div>' +
            '<p>' + esc(metricText) + '</p>' +
          '</div>' +
        '</div>';
    } else {
      licBodyHtml =
        '<div class="sp-lic-meta-grid">' +
          '<div class="sp-lic-metric-box">' +
            '<div class="sp-lic-sub-label">Tính phí</div>' +
            '<p>Liên hệ đối tác phân phối Sophos để nhận chi tiết cấu trúc cấp phép.</p>' +
          '</div>' +
        '</div>';
    }

    var sec5Html =
      '<section class="sp-drawer-section sp-licensing-section">' +
        '<div class="sp-lic-header-row">' +
          '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">05</span> Cấp phép (Licensing)</h3>' +
          licHeadBadgeHtml +
        '</div>' +
        licBodyHtml +
      '</section>';

    return sec1Html + sec2Html + sec3Html + sec4Html + sec5Html;
  }

  function splitMetricDisplay(metricStr) {
    var str = String(metricStr || '').trim();
    var m = str.match(/^([~≈<>]?\s*\d[\d.,]*\s*(?:%|s|ms|giây|phút|giờ|năm|k\+|M\+|\+)?)\s*(?:[-–—:]\s*|\s+)(.+)$/i);
    if (m) {
      return { value: m[1].trim(), label: m[2].trim() };
    }
    return { value: '', label: str };
  }

  function buildCoreLayerSectionsHtml(layerOrId, state) {
    state = state || {};
    var coreLayers = getCoreLayers(state);
    var layer = typeof layerOrId === 'string'
      ? findById(coreLayers, layerOrId)
      : layerOrId;
    if (!layer) return '';

    var categories = getCategories(state);
    var products = getProducts(state);
    var keyMetrics = Array.isArray(layer.keyMetrics) ? layer.keyMetrics : [];
    var benefits = Array.isArray(layer.customerBenefits) ? layer.customerBenefits : [];
    var relatedIds = Array.isArray(layer.relatedProductIds) ? layer.relatedProductIds : [];

    var html = '';

    html +=
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">01</span> Kiến trúc Sophos Fusion</h3>' +
        (layer.shortSummary ? '<div class="sp-drawer-headline-box">' + esc(layer.shortSummary) + '</div>' : '') +
        (layer.description ? '<p class="sp-drawer-summary">' + esc(layer.description) + '</p>' : '') +
      '</section>';

    if (keyMetrics.length) {
      html +=
        '<section class="sp-drawer-section">' +
          '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">02</span> Chỉ số năng lực nổi bật</h3>' +
          '<div class="sp-metric-grid">' +
            keyMetrics.map(function (metric) {
              var parsed = splitMetricDisplay(metric);
              return (
                '<div class="sp-metric-card">' +
                  (parsed.value ? '<div class="sp-metric-val">' + esc(parsed.value) + '</div>' : '') +
                  '<div class="sp-metric-label">' + esc(parsed.label) + '</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</section>';
    }

    html +=
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">03</span> Giá trị cho khách hàng</h3>' +
        (benefits.length
          ? '<ol class="sp-strength-list">' +
              benefits.map(function (b, idx) {
                return (
                  '<li class="sp-strength-item">' +
                    '<span class="sp-strength-num">' + (idx + 1) + '</span>' +
                    '<span class="sp-strength-text">' + esc(b) + '</span>' +
                  '</li>'
                );
              }).join('') +
            '</ol>'
          : '<p class="sp-drawer-muted">Đang cập nhật lợi ích chi tiết.</p>') +
      '</section>';

    html +=
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">04</span> Sản phẩm tiêu biểu trong lớp lõi</h3>' +
        renderProductChips(relatedIds, products, categories) +
      '</section>';

    return html;
  }

  function getFusionKindLabel(kind) {
    if (kind === 'model') return 'Mô hình vận hành';
    if (kind === 'tier') return 'Tầng kiến trúc';
    if (kind === 'group') return 'Nhóm năng lực';
    if (kind === 'foundation') return 'Nền tảng lõi';
    return 'Thành phần';
  }

  function renderFusionChips(ids, fusionData, variant) {
    if (!Array.isArray(ids) || ids.length === 0) return '';
    var isIncluded = variant === 'included';
    var isPrereq = variant === 'prereq';
    var chipCls = isIncluded ? 'sp-included-chip' : (isPrereq ? 'sp-prereq-chip' : 'sp-sync-chip');
    var html = '<div class="sp-chip-list">';
    var count = 0;
    for (var i = 0; i < ids.length; i++) {
      var target = findFusionNodeById(fusionData, ids[i]);
      if (!target) continue;
      count++;
      var accent = target.accentColor || '#005BC8';
      html += (
        '<button type="button" class="' + chipCls + '" data-drawer-action="jump-fusion" data-fusion-id="' + esc(target.id) + '" style="--chip-accent:' + esc(accent) + '">' +
          (isIncluded ? '<span class="sp-included-tag">✓ Đã gồm</span>' : '') +
          (isPrereq ? '<span class="sp-prereq-tag">Cần có trước</span>' : '') +
          '<span class="sp-sync-chip-icon">' + renderIconSafe(target.iconKey, 16) + '</span>' +
          '<span class="sp-sync-chip-name">' + esc(target.enName || target.viTitle) + '</span>' +
          '<span class="sp-sync-chip-arrow" aria-hidden="true">→</span>' +
        '</button>'
      );
    }
    html += '</div>';
    return count > 0 ? html : '';
  }

  function buildFusionSectionsHtml(nodeOrId, state) {
    state = state || {};
    var fusionData = getFusionData(state);
    var node = typeof nodeOrId === 'string'
      ? findFusionNodeById(fusionData, nodeOrId)
      : nodeOrId;
    if (!node) return '';

    var categories = getCategories(state);
    var products = getProducts(state);
    var details = node.details && typeof node.details === 'object' ? node.details : {};
    var highlights = Array.isArray(node.highlights) ? node.highlights : [];
    var capabilities = Array.isArray(details.capabilities) ? details.capabilities : [];
    var childIds = Array.isArray(node.childIds) ? node.childIds : [];
    var includedFusionIds = Array.isArray(node.includedFusionIds) ? node.includedFusionIds : [];
    var requiresFusionIds = Array.isArray(node.requiresFusionIds) ? node.requiresFusionIds : [];
    var relatedFusionIds = (Array.isArray(node.relatedFusionIds) ? node.relatedFusionIds : []).filter(function (fid) {
      return includedFusionIds.indexOf(fid) === -1 && requiresFusionIds.indexOf(fid) === -1;
    });
    var relatedProductIds = Array.isArray(node.relatedProductIds) ? node.relatedProductIds : [];

    var tierGroupText = node.tierLabel || getFusionKindLabel(node.kind);
    if (node.groupLabel) {
      tierGroupText += ' · ' + node.groupLabel;
    }

    var sec1Html =
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">01</span> Tổng quan &amp; Vai trò trong Sophos Fusion</h3>' +
        (node.shortSummary ? '<p class="sp-drawer-summary">' + esc(node.shortSummary) + '</p>' : '') +
        (node.headline ? '<div class="sp-drawer-headline-box">“' + esc(node.headline) + '”</div>' : '') +
        '<div class="sp-drawer-kv-grid">' +
          '<div class="sp-drawer-kv-card">' +
            '<div class="sp-kv-label">Phân tầng / Nhóm</div>' +
            '<div class="sp-kv-val">' + esc(tierGroupText) + '</div>' +
          '</div>' +
          '<div class="sp-drawer-kv-card">' +
            '<div class="sp-kv-label">Mô hình vận hành</div>' +
            '<div class="sp-kv-val">' + esc(node.managementModel || 'Khách hàng · Đối tác · Sophos') + '</div>' +
          '</div>' +
        '</div>' +
        (node.officialRef
          ? '<div class="sp-drawer-kv-card" style="margin-top:10px">' +
              '<div class="sp-kv-label">Tham chiếu chính thức</div>' +
              '<div class="sp-kv-val">' + esc(node.officialRef) + '</div>' +
            '</div>'
          : '') +
      '</section>';

    var sec2Html = highlights.length
      ? '<section class="sp-drawer-section">' +
          '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">02</span> Năng lực &amp; Giá trị cốt lõi</h3>' +
          '<ol class="sp-strength-list">' +
            highlights.map(function (item, idx) {
              return (
                '<li class="sp-strength-item">' +
                  '<span class="sp-strength-num">' + (idx + 1) + '</span>' +
                  '<span class="sp-strength-text">' + esc(item) + '</span>' +
                '</li>'
              );
            }).join('') +
          '</ol>' +
        '</section>'
      : '';

    var detailCards = [];
    if (details.architectureRole) {
      detailCards.push({ title: 'Vai trò kiến trúc', desc: details.architectureRole });
    }
    if (details.managementRelevance) {
      detailCards.push({ title: 'Giá trị vận hành', desc: details.managementRelevance });
    }
    if (details.licensingOrScope) {
      detailCards.push({ title: 'Phạm vi & Cấp phép', desc: details.licensingOrScope });
    }
    for (var c = 0; c < capabilities.length; c++) {
      detailCards.push({ title: 'Năng lực thực thi #' + (c + 1), desc: capabilities[c] });
    }

    var includedFusionChipsHtml = includedFusionIds.length ? renderFusionChips(includedFusionIds, fusionData, 'included') : '';
    var prereqFusionChipsHtml = requiresFusionIds.length ? renderFusionChips(requiresFusionIds, fusionData, 'prereq') : '';
    var childChipsHtml = childIds.length ? renderFusionChips(childIds, fusionData) : '';
    var relFusionChipsHtml = relatedFusionIds.length ? renderFusionChips(relatedFusionIds, fusionData) : '';

    var sec3Html =
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">03</span> Chi tiết triển khai &amp; Vận hành</h3>' +
        (includedFusionChipsHtml
          ? '<div class="sp-included-links-wrap">' +
              '<div class="sp-meta-label sp-included-label">✓ Đã bao gồm sẵn trong gói này:</div>' +
              includedFusionChipsHtml +
            '</div>'
          : '') +
        (prereqFusionChipsHtml
          ? '<div class="sp-prereq-links-wrap">' +
              '<div class="sp-meta-label sp-prereq-label">Cần có nền tảng trước:</div>' +
              prereqFusionChipsHtml +
            '</div>'
          : '') +
        (details.overview ? '<p class="sp-drawer-summary">' + esc(details.overview) + '</p>' : '') +
        (detailCards.length
          ? '<div class="sp-uc-badge-grid">' +
              detailCards.map(function (card) {
                return (
                  '<div class="sp-uc-card">' +
                    '<div class="sp-uc-card-name">' + esc(card.title) + '</div>' +
                    '<div class="sp-uc-card-desc">' + esc(card.desc) + '</div>' +
                  '</div>'
                );
              }).join('') +
            '</div>'
          : '') +
        (childChipsHtml
          ? '<div class="sp-sync-links-wrap" style="margin-top:12px">' +
              '<div class="sp-meta-label">Thành phần trực thuộc:</div>' +
              childChipsHtml +
            '</div>'
          : '') +
        (relFusionChipsHtml
          ? '<div class="sp-sync-links-wrap" style="margin-top:12px">' +
              '<div class="sp-meta-label">Thành phần Sophos Fusion liên quan:</div>' +
              relFusionChipsHtml +
            '</div>'
          : '') +
      '</section>';

    var sec4Html =
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">04</span> Giải pháp liên quan trong Hệ sinh thái Sophos</h3>' +
        renderProductChips(relatedProductIds, products, categories, 'sync') +
      '</section>';

    return sec1Html + sec2Html + sec3Html + sec4Html;
  }

  function buildProductHtml(product, state) {
    var categories = getCategories(state);
    var cat = findById(categories, product.category);
    var catColor = getCategoryLightColor(cat || product.category);
    var catName = (cat && cat.name) || product.category || 'Danh mục';

    var headerHtml =
      '<header class="sp-drawer-header">' +
        '<div class="sp-drawer-header-top">' +
          '<div class="sp-drawer-identity">' +
            '<div class="sp-drawer-medallion" style="--cat-color:' + esc(catColor) + '">' +
              renderIconSafe(product.iconKey, 26) +
            '</div>' +
            '<div class="sp-drawer-titles">' +
              '<div class="sp-drawer-badges">' +
                '<span class="sp-cat-badge" style="--cat-color:' + esc(catColor) + '">' +
                  '<span class="sp-cat-dot"></span>' + esc(catName) +
                '</span>' +
                (product.poweredBy ? '<span class="sp-powered-badge">' + esc(product.poweredBy) + '</span>' : '') +
                (product.productType ? '<span class="sp-type-badge">' + esc(product.productType) + '</span>' : '') +
              '</div>' +
              '<h2 class="sp-drawer-title" id="sp-drawer-title">' + esc(product.fullName || product.name) + '</h2>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="sp-drawer-close" data-drawer-action="close" aria-label="Đóng chi tiết">✕</button>' +
        '</div>' +
      '</header>';

    return headerHtml + '<div class="sp-drawer-body">' + buildProductSectionsHtml(product, state) + '</div>';
  }

  function buildCoreLayerHtml(layer, state) {
    var headerHtml =
      '<header class="sp-drawer-header is-layer">' +
        '<div class="sp-drawer-header-top">' +
          '<div class="sp-drawer-identity">' +
            '<div class="sp-drawer-layer-ring"><span>#' + esc(layer.ringIndex || 1) + '</span></div>' +
            '<div class="sp-drawer-titles">' +
              '<div class="sp-drawer-badges">' +
                '<span class="sp-layer-ring-badge">Lớp lõi #' + esc(layer.ringIndex || 1) + '</span>' +
                '<span class="sp-layer-en-badge">' + esc(layer.enLabel || '') + '</span>' +
              '</div>' +
              '<h2 class="sp-drawer-title" id="sp-drawer-title">' + esc(layer.viTitle || layer.enLabel) + '</h2>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="sp-drawer-close" data-drawer-action="close" aria-label="Đóng chi tiết">✕</button>' +
        '</div>' +
      '</header>';

    return headerHtml + '<div class="sp-drawer-body">' + buildCoreLayerSectionsHtml(layer, state) + '</div>';
  }

  function buildFusionHtml(node, state) {
    var accent = node.accentColor || '#005BC8';
    var kindLabel = getFusionKindLabel(node.kind);

    var headerHtml =
      '<header class="sp-drawer-header is-layer">' +
        '<div class="sp-drawer-header-top">' +
          '<div class="sp-drawer-identity">' +
            '<div class="sp-drawer-medallion" style="--cat-color:' + esc(accent) + '">' +
              renderIconSafe(node.iconKey, 26) +
            '</div>' +
            '<div class="sp-drawer-titles">' +
              '<div class="sp-drawer-badges">' +
                '<span class="sp-layer-ring-badge">' + esc(kindLabel) + '</span>' +
                '<span class="sp-layer-en-badge">' + esc(node.enName || '') + '</span>' +
                (node.viBadge ? '<span class="sp-type-badge">' + esc(node.viBadge) + '</span>' : '') +
              '</div>' +
              '<h2 class="sp-drawer-title" id="sp-drawer-title">' + esc(node.viTitle || node.enName) + '</h2>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="sp-drawer-close" data-drawer-action="close" aria-label="Đóng chi tiết">✕</button>' +
        '</div>' +
      '</header>';

    return headerHtml + '<div class="sp-drawer-body">' + buildFusionSectionsHtml(node, state) + '</div>';
  }

  function renderDrawer() {
    cancelPendingClose();
    var root = ensureRoot();
    if (!root || !_currentItem) return;

    var innerHtml = _mode === 'layer'
      ? buildCoreLayerHtml(_currentItem, _state)
      : _mode === 'fusion'
        ? buildFusionHtml(_currentItem, _state)
        : buildProductHtml(_currentItem, _state);

    var backdrop = root.querySelector('.sp-drawer-backdrop');
    var panel = root.querySelector('.sp-drawer');
    var wasOpen = _isOpen && backdrop && panel && !backdrop.classList.contains('is-closing');

    if (!wasOpen) {
      root.innerHTML =
        '<div class="sp-drawer-backdrop" data-drawer-backdrop="1">' +
          '<aside class="sp-drawer" role="dialog" aria-modal="true" aria-labelledby="sp-drawer-title">' +
            innerHtml +
          '</aside>' +
        '</div>';
      backdrop = root.querySelector('.sp-drawer-backdrop');
      panel = root.querySelector('.sp-drawer');
      bindEvents(backdrop);
      _isOpen = true;
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.add('sp-drawer-open');
      }
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(function () {
          if (backdrop) backdrop.classList.add('is-open');
        });
      } else {
        backdrop.classList.add('is-open');
      }
    } else {
      panel.innerHTML = innerHtml;
      var bodyEl = panel.querySelector('.sp-drawer-body');
      if (bodyEl) bodyEl.scrollTop = 0;
    }
  }

  function bindEvents(backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) {
        Drawer.close();
        return;
      }
      var actionEl = (e.target && typeof e.target.closest === 'function')
        ? e.target.closest('[data-drawer-action]')
        : null;
      if (!actionEl && e.target) {
        var cur = e.target;
        while (cur && cur !== backdrop) {
          if (typeof cur.getAttribute === 'function' && cur.getAttribute('data-drawer-action')) {
            actionEl = cur;
            break;
          }
          cur = cur.parentNode;
        }
      }
      if (!actionEl) return;
      var action = actionEl.getAttribute('data-drawer-action');

      if (action === 'close') {
        Drawer.close();
      } else if (action === 'jump-product') {
        var pid = actionEl.getAttribute('data-product-id');
        if (!pid) return;
        var epochBefore = _renderEpoch;
        if (_callbacks && typeof _callbacks.onSelectProduct === 'function') {
          _callbacks.onSelectProduct(pid);
        }
        if (_renderEpoch === epochBefore) {
          var target = findById(getProducts(_state), pid);
          if (target) {
            Drawer.openProduct(target, _state, _callbacks);
          }
        }
      } else if (action === 'jump-fusion') {
        var fid = actionEl.getAttribute('data-fusion-id');
        if (!fid) return;
        var fEpochBefore = _renderEpoch;
        if (_callbacks && typeof _callbacks.onSelectFusionNode === 'function') {
          _callbacks.onSelectFusionNode(fid);
        }
        if (_renderEpoch === fEpochBefore) {
          var fTarget = findFusionNodeById(getFusionData(_state), fid);
          if (fTarget) {
            Drawer.openFusionNode(fTarget, _state, _callbacks);
          }
        }
      }
    });
  }

  var Drawer = {
    buildProductSectionsHtml: buildProductSectionsHtml,
    buildCoreLayerSectionsHtml: buildCoreLayerSectionsHtml,
    buildFusionSectionsHtml: buildFusionSectionsHtml,

    openProduct: function (productOrId, state, callbacks) {
      _state = state || {};
      _callbacks = callbacks || {};
      var prod = typeof productOrId === 'string'
        ? findById(getProducts(_state), productOrId)
        : productOrId;
      if (!prod) return;
      _renderEpoch++;
      _mode = 'product';
      _currentItem = prod;
      renderDrawer();
    },

    openCoreLayer: function (layerOrId, state, callbacks) {
      _state = state || {};
      _callbacks = callbacks || {};
      var layer = typeof layerOrId === 'string'
        ? findById(getCoreLayers(_state), layerOrId)
        : layerOrId;
      if (!layer) return;
      _renderEpoch++;
      _mode = 'layer';
      _currentItem = layer;
      renderDrawer();
    },

    openFusionNode: function (nodeOrId, state, callbacks) {
      _state = state || {};
      _callbacks = callbacks || {};
      var node = typeof nodeOrId === 'string'
        ? findFusionNodeById(getFusionData(_state), nodeOrId)
        : nodeOrId;
      if (!node) return;
      _renderEpoch++;
      _mode = 'fusion';
      _currentItem = node;
      renderDrawer();
    },

    refresh: function (nextState) {
      if (!_isOpen || !_currentItem) return;
      if (nextState) _state = nextState;
      if (_mode === 'product') {
        var fresh = findById(getProducts(_state), _currentItem.id);
        if (!fresh) {
          Drawer.close();
          return;
        }
        _currentItem = fresh;
      } else if (_mode === 'layer') {
        var freshLayer = findById(getCoreLayers(_state), _currentItem.id);
        if (freshLayer) _currentItem = freshLayer;
      } else if (_mode === 'fusion') {
        var freshFusion = findFusionNodeById(getFusionData(_state), _currentItem.id);
        if (!freshFusion) {
          Drawer.close();
          return;
        }
        _currentItem = freshFusion;
      }
      _renderEpoch++;
      renderDrawer();
    },

    isOpen: function () {
      return _isOpen;
    },

    close: function (immediate) {
      if (!_isOpen && (!_rootEl || !_rootEl.innerHTML)) {
        cancelPendingClose();
        return;
      }
      var existingBackdrop = _rootEl ? _rootEl.querySelector('.sp-drawer-backdrop') : null;
      if (!immediate && !_isOpen && existingBackdrop && existingBackdrop.classList.contains('is-closing')) {
        return;
      }
      cancelPendingClose();
      _isOpen = false;
      _mode = null;
      _currentItem = null;
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.remove('sp-drawer-open');
      }
      var prefersReduced = false;
      try {
        if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
          prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        }
      } catch (e) {
        prefersReduced = false;
      }
      var canAnimateClose = !immediate &&
        typeof window !== 'undefined' &&
        typeof window.getComputedStyle === 'function' &&
        typeof window.setTimeout === 'function' &&
        !prefersReduced;
      if (_rootEl) {
        var backdrop = existingBackdrop || _rootEl.querySelector('.sp-drawer-backdrop');
        if (backdrop) backdrop.classList.remove('is-open');
        if (canAnimateClose && backdrop) {
          backdrop.classList.add('is-closing');
          _closeTimer = window.setTimeout(function () {
            _closeTimer = null;
            if (!_isOpen && _rootEl) {
              _rootEl.innerHTML = '';
            }
          }, 240);
        } else {
          _rootEl.innerHTML = '';
        }
      }
      if (_callbacks && typeof _callbacks.onClose === 'function') {
        var cb = _callbacks.onClose;
        _callbacks = Object.assign({}, _callbacks, { onClose: null });
        cb();
      }
    }
  };

  SP.Drawer = Drawer;
})(window.SP);
