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
  var _mode = null; // 'product' | 'layer'
  var _currentItem = null;
  var _state = {};
  var _callbacks = {};
  var _renderEpoch = 0;
  var _escBound = false;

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
      lower.indexOf('độc lập') !== 0
    ) {
      return { cls: 'is-addon', shortLabel: 'Add-on', fullLabel: model };
    }
    if (lower.indexOf('độc lập') === 0 && (lower.indexOf('bổ sung') !== -1 || lower.indexOf('add-on') !== -1)) {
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
      var studioOpen = document.querySelector('#sp-studio-root .sp-studio-backdrop.is-open');
      if (studioOpen) return;
      e.stopImmediatePropagation();
      Drawer.close();
    });
  }

  function renderProductChips(ids, products, categories, variant) {
    if (!Array.isArray(ids) || ids.length === 0) {
      return '<p class="sp-drawer-muted">Chưa có sản phẩm liên kết.</p>';
    }
    var isPrereq = variant === 'prereq';
    var html = '<div class="sp-chip-list">';
    var rendered = 0;
    for (var i = 0; i < ids.length; i++) {
      var target = findById(products, ids[i]);
      if (!target) continue;
      rendered++;
      var cat = findById(categories, target.category);
      var catColor = getCategoryLightColor(cat || target.category);
      html += (
        '<button type="button" class="' + (isPrereq ? 'sp-prereq-chip' : 'sp-sync-chip') + '" data-drawer-action="jump-product" data-product-id="' + esc(target.id) + '" style="--chip-accent:' + esc(catColor) + '">' +
          (isPrereq ? '<span class="sp-prereq-tag">Bắt buộc trước</span>' : '') +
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
    var prereqIds = Array.isArray(product.requiresBefore) ? product.requiresBefore : [];
    var syncIds = (Array.isArray(product.synchronizedWith) ? product.synchronizedWith : []).filter(function (id) {
      return prereqIds.indexOf(id) === -1;
    });
    var partnerKit = product.partnerKit || {};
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
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">03</span> Synchronized Security™ (Phối hợp Hệ sinh thái)</h3>' +
        (product.syncStory
          ? '<div class="sp-sync-story-box">' +
              '<div class="sp-sync-story-label">Cơ chế phối hợp đa lớp</div>' +
              '<p>' + esc(product.syncStory) + '</p>' +
            '</div>'
          : '') +
        (prereqIds.length > 0
          ? '<div class="sp-prereq-links-wrap">' +
              '<div class="sp-meta-label sp-prereq-label">Cần đầu tư trước (Điều kiện triển khai Add-on):</div>' +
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
      ucCardsHtml = '<p class="sp-drawer-muted">Chưa gắn Use Case.</p>';
    }

    var sec4Html =
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">04</span> Use Cases thực tế</h3>' +
        ucCardsHtml +
      '</section>';

    // Section 05: Mô hình Cấp phép (Licensing & Điều kiện triển khai) — always visible
    var licBodyHtml = '';
    if (lic) {
      var licMeta = classifyLicensingModel(lic);
      var packages = Array.isArray(lic.packages) ? lic.packages : [];
      var prereqText = lic.prerequisites || 'Không yêu cầu gói Sophos khác.';
      var isStrictPrereq = prereqIds.length > 0 || licMeta.cls === 'is-addon' || (/bắt buộc/i.test(prereqText) && !/không\s+(?:yêu cầu\s+)?bắt buộc/i.test(prereqText));
      var metricText = lic.metric || partnerKit.licensingNote || 'Liên hệ đối tác phân phối để nhận thông tin tính phí chi tiết.';

      licBodyHtml =
        '<div class="sp-lic-model-row">' +
          '<span class="sp-lic-model-badge ' + licMeta.cls + '">' + esc(licMeta.fullLabel) + '</span>' +
        '</div>' +
        (packages.length
          ? '<div class="sp-lic-block">' +
              '<div class="sp-lic-sub-label">Các gói cấp phép</div>' +
              '<ul class="sp-lic-pkg-list">' +
                packages.map(function (pkg) { return '<li>' + esc(pkg) + '</li>'; }).join('') +
              '</ul>' +
            '</div>'
          : '') +
        '<div class="sp-lic-prereq-box' + (isStrictPrereq ? ' is-strict' : '') + '">' +
          '<div class="sp-lic-sub-label">Điều kiện / Yêu cầu gói nền tảng</div>' +
          '<p>' + esc(prereqText) + '</p>' +
        '</div>' +
        '<div class="sp-lic-metric-box">' +
          '<div class="sp-lic-sub-label">Đơn vị tính phí</div>' +
          '<p>' + esc(metricText) + '</p>' +
        '</div>';
    } else {
      licBodyHtml =
        '<div class="sp-lic-metric-box">' +
          '<div class="sp-lic-sub-label">Đơn vị tính phí &amp; Cấp phép</div>' +
          '<p>' + esc(partnerKit.licensingNote || 'Liên hệ đối tác phân phối Sophos để nhận chi tiết cấu trúc cấp phép.') + '</p>' +
        '</div>';
    }

    var sec5Html =
      '<section class="sp-drawer-section sp-licensing-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">05</span> Mô hình Cấp phép (Licensing &amp; Điều kiện triển khai)</h3>' +
        licBodyHtml +
      '</section>';

    // Section 06: Tư vấn Mở rộng & Câu hỏi Khai thác — collapsible <details open>
    var crossSell = Array.isArray(partnerKit.crossSellUpsell) ? partnerKit.crossSellUpsell : [];
    var questions = Array.isArray(partnerKit.discoveryQuestions) ? partnerKit.discoveryQuestions : [];
    var sec6Html =
      '<details class="sp-drawer-section sp-advisory-section" open>' +
        '<summary class="sp-advisory-summary">' +
          '<span class="sp-advisory-summary-left">' +
            '<span class="sp-sec-index">06</span>' +
            '<span>Tư vấn Mở rộng &amp; Câu hỏi Khai thác</span>' +
          '</span>' +
          '<span class="sp-advisory-chevron" aria-hidden="true">▾</span>' +
        '</summary>' +
        '<div class="sp-advisory-body">' +
          '<div class="sp-partner-block">' +
            '<h4>Gợi ý kết hợp &amp; mở rộng</h4>' +
            (crossSell.length
              ? '<ul class="sp-partner-list">' + crossSell.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>'
              : '<p class="sp-drawer-muted">Chưa có gợi ý kết hợp.</p>') +
          '</div>' +
          '<div class="sp-partner-block">' +
            '<h4>Câu hỏi khảo sát nhu cầu</h4>' +
            (questions.length
              ? '<ol class="sp-partner-questions">' + questions.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ol>'
              : '<p class="sp-drawer-muted">Chưa có câu hỏi khảo sát.</p>') +
          '</div>' +
        '</div>' +
      '</details>';

    return sec1Html + sec2Html + sec3Html + sec4Html + sec5Html + sec6Html;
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
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">03</span> Giá trị cho Khách hàng</h3>' +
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
      '<section class="sp-drawer-section sp-partner-kit-card">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">04</span> Lưu ý khi giới thiệu kiến trúc</h3>' +
        '<div class="sp-partner-kit-header">' +
          '<span class="sp-partner-kit-pill">ĐỊNH HƯỚNG TƯ VẤN</span>' +
          '<span class="sp-partner-kit-sub">Cách trình bày giá trị trong kiến trúc Sophos Fusion</span>' +
        '</div>' +
        '<p class="sp-partner-pitch-text">' + esc(layer.partnerPitch || 'Nhấn mạnh khả năng chia sẻ ngữ cảnh và phối hợp giữa các lớp kiểm soát thay vì vận hành rời rạc.') + '</p>' +
      '</section>';

    html +=
      '<section class="sp-drawer-section">' +
        '<h3 class="sp-drawer-sec-title"><span class="sp-sec-index">05</span> Sản phẩm tiêu biểu trong lớp lõi</h3>' +
        renderProductChips(relatedIds, products, categories) +
      '</section>';

    return html;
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
        '<div class="sp-drawer-toolbar">' +
          '<button type="button" class="sp-btn sp-btn-ghost sp-btn-sm" data-drawer-action="edit-product">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>' +
            '<span>Chỉnh sửa</span>' +
          '</button>' +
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

  function renderDrawer() {
    var root = ensureRoot();
    if (!root || !_currentItem) return;

    var innerHtml = _mode === 'layer'
      ? buildCoreLayerHtml(_currentItem, _state)
      : buildProductHtml(_currentItem, _state);

    var backdrop = root.querySelector('.sp-drawer-backdrop');
    var panel = root.querySelector('.sp-drawer');
    var wasOpen = _isOpen && backdrop && panel;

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
      var actionEl = e.target.closest('[data-drawer-action]');
      if (!actionEl) return;
      var action = actionEl.getAttribute('data-drawer-action');

      if (action === 'close') {
        Drawer.close();
      } else if (action === 'edit-product') {
        if (_mode === 'product' && _currentItem && _callbacks && typeof _callbacks.onEditProduct === 'function') {
          _callbacks.onEditProduct(_currentItem);
        }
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
      }
    });
  }

  var Drawer = {
    buildProductSectionsHtml: buildProductSectionsHtml,
    buildCoreLayerSectionsHtml: buildCoreLayerSectionsHtml,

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
      }
      _renderEpoch++;
      renderDrawer();
    },

    isOpen: function () {
      return _isOpen;
    },

    close: function () {
      if (!_isOpen && (!_rootEl || !_rootEl.innerHTML)) return;
      _isOpen = false;
      _mode = null;
      _currentItem = null;
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.remove('sp-drawer-open');
      }
      if (_rootEl) {
        var backdrop = _rootEl.querySelector('.sp-drawer-backdrop');
        if (backdrop) backdrop.classList.remove('is-open');
        _rootEl.innerHTML = '';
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
