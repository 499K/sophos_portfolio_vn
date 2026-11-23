window.SP = window.SP || {};

(function (SP) {
  'use strict';

  var DEFAULT_ICON_KEYS = [
    'endpoint', 'firewall', 'mdr', 'email', 'managed-risk', 'edr', 'ndr', 'xdr',
    'ai-defense', 'switch', 'mobile', 'wireless', 'workspace-protection', 'itdr',
    'next-gen-siem', 'ciso-advantage', 'ztna', 'server', 'cloud', 'browser',
    'phish', 'dns', 'advisory', 'shield'
  ];

  var DEPLOY_PRESETS = [
    'Cloud (Sophos Fusion)',
    'Hardware Appliance',
    'Virtual Appliance',
    'Endpoint Agent',
    'Managed Service 24/7',
    'SaaS / Cloud API'
  ];

  var LIC_MODEL_PRESETS = [
    'Độc lập (Standalone)',
    'Gói bổ sung (Add-on)',
    'Phần cứng + Gói thuê bao',
    'Độc lập hoặc Add-on'
  ];

  var _rootEl = null;
  var _isOpen = false;
  var _editingProduct = null;
  var _state = {};
  var _callbacks = {};
  var _shortLabelTouched = false;
  var _isDirty = false;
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
      return SP.renderIcon(key || 'shield', size || 22);
    }
    return '<svg width="' + (size || 22) + '" height="' + (size || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/></svg>';
  }

  function showToastSafe(msg, type) {
    if (_callbacks && typeof _callbacks.onToast === 'function') {
      _callbacks.onToast(msg, type);
      return;
    }
    if (SP && typeof SP.showToast === 'function') {
      SP.showToast(msg, type);
      return;
    }
    if (SP && typeof SP.toast === 'function') {
      SP.toast(msg, type);
      return;
    }
    if (typeof document === 'undefined') return;
    var root = document.getElementById('sp-toast-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'sp-toast-root';
      document.body.appendChild(root);
    }
    var item = document.createElement('div');
    item.className = 'sp-toast' + (type ? ' sp-toast--' + type : '');
    item.textContent = msg;
    root.appendChild(item);
    setTimeout(function () {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, 4500);
  }

  function toKebabId(text) {
    var base = String(text || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return base || 'sophos-product';
  }

  function generateUniqueId(fullName, existingProducts) {
    var base = toKebabId(fullName);
    var used = {};
    for (var i = 0; i < existingProducts.length; i++) {
      if (existingProducts[i] && existingProducts[i].id) {
        used[existingProducts[i].id] = true;
      }
    }
    if (!used[base]) return base;
    var idx = 2;
    while (used[base + '-' + idx]) idx++;
    return base + '-' + idx;
  }

  function deriveShortLabel(fullName) {
    var raw = String(fullName || '').trim();
    if (!raw) return '';
    return raw.replace(/^sophos\s+/i, '').trim().toUpperCase();
  }

  function getProducts(state) {
    return (state && Array.isArray(state.products) && state.products) || [];
  }

  function getCategories(state) {
    return (state && Array.isArray(state.categories) && state.categories) ||
      (Array.isArray(SP.CATEGORIES) && SP.CATEGORIES) || [];
  }

  function getUseCases(state) {
    return (state && Array.isArray(state.useCases) && state.useCases) ||
      (Array.isArray(SP.USE_CASES) && SP.USE_CASES) || [];
  }

  function getSegments(state) {
    return (state && Array.isArray(state.segments) && state.segments) ||
      (Array.isArray(SP.SEGMENTS) && SP.SEGMENTS) ||
      ['SMB', 'Mid-Market', 'Enterprise', 'MSP'];
  }

  function getIconKeys() {
    if (SP && SP.ICONS && typeof SP.ICONS === 'object') {
      var keys = Object.keys(SP.ICONS);
      if (keys.length > 0) return keys;
    }
    return DEFAULT_ICON_KEYS;
  }

  function getNextWheelOrder(products) {
    var maxOrder = -1;
    for (var i = 0; i < products.length; i++) {
      var ord = Number(products[i].wheelOrder);
      if (!isNaN(ord) && ord > maxOrder) maxOrder = ord;
    }
    return maxOrder + 1;
  }

  function splitLines(val) {
    return String(val || '')
      .split(/\r?\n/)
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
  }

  function splitCommaTags(val) {
    return String(val || '')
      .split(',')
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
  }

  function formatProductUseCasesLines(list) {
    if (!Array.isArray(list) || list.length === 0) return '';
    return list.map(function (item) {
      if (!item || typeof item !== 'object') return '';
      var t = String(item.title || '').trim();
      var sc = String(item.scenario || '').trim();
      if (!t && !sc) return '';
      return sc ? (t + ' | ' + sc) : t;
    }).filter(Boolean).join('\n');
  }

  function parseProductUseCasesLines(val) {
    return splitLines(val).map(function (line) {
      var idx = line.indexOf('|');
      if (idx === -1) {
        return { title: line, scenario: '' };
      }
      return {
        title: line.slice(0, idx).trim(),
        scenario: line.slice(idx + 1).trim()
      };
    }).filter(function (item) { return !!item.title; });
  }

  function ensureRoot() {
    if (typeof document === 'undefined') return null;
    if (_rootEl && document.body.contains(_rootEl)) return _rootEl;
    _rootEl = document.getElementById('sp-studio-root');
    if (!_rootEl) {
      _rootEl = document.createElement('div');
      _rootEl.id = 'sp-studio-root';
      document.body.appendChild(_rootEl);
    }
    if (!_escBound) {
      _escBound = true;
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && _isOpen) {
          e.stopImmediatePropagation();
          Studio.close();
        }
      });
    }
    return _rootEl;
  }

  function buildFormDefaults(product, products, categories) {
    if (product) {
      var pos = product.positioning || {};
      var pk = product.partnerKit || {};
      var lic = product.licensing && typeof product.licensing === 'object' ? product.licensing : {};
      return {
        isEdit: true,
        id: product.id,
        fullName: product.fullName || '',
        brandPrefix: product.brandPrefix || 'SOPHOS',
        name: product.name || deriveShortLabel(product.fullName),
        poweredBy: product.poweredBy || '',
        category: product.category || (categories[0] && categories[0].id) || 'endpoint',
        iconKey: product.iconKey || 'shield',
        showOnWheel: product.showOnWheel !== false,
        wheelOrder: typeof product.wheelOrder === 'number' ? product.wheelOrder : getNextWheelOrder(products),
        productType: product.productType || '',
        deploymentModels: Array.isArray(product.deploymentModels) ? product.deploymentModels.join(', ') : '',
        targetSegments: Array.isArray(product.targetSegments) ? product.targetSegments.slice() : ['SMB', 'Mid-Market'],
        useCases: Array.isArray(product.useCases) ? product.useCases.slice() : [],
        productUseCases: formatProductUseCasesLines(product.productUseCases),
        shortSummary: product.shortSummary || '',
        headline: pos.headline || '',
        whereItFits: pos.whereItFits || '',
        idealCustomer: pos.idealCustomer || '',
        strengths: Array.isArray(product.strengths) ? product.strengths.join('\n') : '',
        requiresBefore: Array.isArray(product.requiresBefore) ? product.requiresBefore.slice() : [],
        synchronizedWith: Array.isArray(product.synchronizedWith) ? product.synchronizedWith.slice() : [],
        syncStory: product.syncStory || '',
        licModel: lic.model || 'Độc lập (Standalone)',
        licPackages: Array.isArray(lic.packages) ? lic.packages.join('\n') : '',
        licPrerequisites: lic.prerequisites || '',
        licMetric: lic.metric || pk.licensingNote || '',
        crossSellUpsell: Array.isArray(pk.crossSellUpsell) ? pk.crossSellUpsell.join('\n') : '',
        discoveryQuestions: Array.isArray(pk.discoveryQuestions) ? pk.discoveryQuestions.join('\n') : ''
      };
    }

    return {
      isEdit: false,
      id: '',
      fullName: '',
      brandPrefix: 'SOPHOS',
      name: '',
      poweredBy: '',
      category: (categories[0] && categories[0].id) || 'endpoint',
      iconKey: 'shield',
      showOnWheel: true,
      wheelOrder: getNextWheelOrder(products),
      productType: '',
      deploymentModels: 'Cloud (Sophos Fusion)',
      targetSegments: ['SMB', 'Mid-Market', 'Enterprise'],
      useCases: [],
      productUseCases: '',
      shortSummary: '',
      headline: '',
      whereItFits: '',
      idealCustomer: '',
      strengths: '',
      requiresBefore: [],
      synchronizedWith: [],
      syncStory: '',
      licModel: 'Độc lập (Standalone)',
      licPackages: '',
      licPrerequisites: '',
      licMetric: '',
      crossSellUpsell: '',
      discoveryQuestions: ''
    };
  }

  function renderModal() {
    var root = ensureRoot();
    if (!root) return;

    var products = getProducts(_state);
    var categories = getCategories(_state);
    var useCases = getUseCases(_state);
    var segments = getSegments(_state);
    var iconKeys = getIconKeys();
    var data = buildFormDefaults(_editingProduct, products, categories);

    _shortLabelTouched = data.isEdit;
    _isDirty = false;

    var catOptions = categories.map(function (c) {
      return '<option value="' + esc(c.id) + '"' + (c.id === data.category ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    }).join('');

    var iconGridHtml = iconKeys.map(function (key) {
      var active = key === data.iconKey;
      return (
        '<button type="button" class="sp-icon-opt' + (active ? ' is-selected' : '') + '" data-icon-pick="' + esc(key) + '" title="' + esc(key) + '">' +
          renderIconSafe(key, 20) +
          '<span>' + esc(key) + '</span>' +
        '</button>'
      );
    }).join('');

    var segmentChecksHtml = segments.map(function (seg) {
      var checked = data.targetSegments.indexOf(seg) !== -1;
      return (
        '<label class="sp-check-pill">' +
          '<input type="checkbox" name="targetSegments" value="' + esc(seg) + '"' + (checked ? ' checked' : '') + '>' +
          '<span>' + esc(seg) + '</span>' +
        '</label>'
      );
    }).join('');

    var ucChecksHtml = useCases.map(function (uc) {
      var checked = data.useCases.indexOf(uc.id) !== -1;
      return (
        '<label class="sp-check-pill">' +
          '<input type="checkbox" name="useCases" value="' + esc(uc.id) + '"' + (checked ? ' checked' : '') + '>' +
          '<span>' + esc(uc.shortName || uc.name) + '</span>' +
        '</label>'
      );
    }).join('');

    var syncChecksHtml = products.filter(function (p) {
      return !data.isEdit || p.id !== data.id;
    }).map(function (p) {
      var checked = data.synchronizedWith.indexOf(p.id) !== -1;
      return (
        '<label class="sp-sync-check-item">' +
          '<input type="checkbox" name="synchronizedWith" value="' + esc(p.id) + '"' + (checked ? ' checked' : '') + '>' +
          '<span class="sp-sync-check-icon">' + renderIconSafe(p.iconKey, 15) + '</span>' +
          '<span>' + esc(p.fullName || p.name) + '</span>' +
        '</label>'
      );
    }).join('');

    var requiresBeforeChecksHtml = products.filter(function (p) {
      return !data.isEdit || p.id !== data.id;
    }).map(function (p) {
      var checked = data.requiresBefore.indexOf(p.id) !== -1;
      return (
        '<label class="sp-sync-check-item">' +
          '<input type="checkbox" name="requiresBefore" value="' + esc(p.id) + '"' + (checked ? ' checked' : '') + '>' +
          '<span class="sp-sync-check-icon">' + renderIconSafe(p.iconKey, 15) + '</span>' +
          '<span>' + esc(p.fullName || p.name) + '</span>' +
        '</label>'
      );
    }).join('');

    var deployPresetHtml = DEPLOY_PRESETS.map(function (tag) {
      return '<button type="button" class="sp-deploy-chip" data-deploy-add="' + esc(tag) + '">+ ' + esc(tag) + '</button>';
    }).join('');

    var licModelOptsList = LIC_MODEL_PRESETS.slice();
    if (data.licModel && licModelOptsList.indexOf(data.licModel) === -1) {
      licModelOptsList.unshift(data.licModel);
    }
    var licModelOptions = licModelOptsList.map(function (opt) {
      return '<option value="' + esc(opt) + '"' + (opt === data.licModel ? ' selected' : '') + '>' + esc(opt) + '</option>';
    }).join('');

    root.innerHTML =
      '<div class="sp-studio-backdrop" data-studio-backdrop="1">' +
        '<div class="sp-studio-modal" role="dialog" aria-modal="true" aria-labelledby="sp-studio-title">' +
          '<header class="sp-studio-header">' +
            '<div>' +
              '<span class="sp-studio-eyebrow">' + (data.isEdit ? 'CHỈNH SỬA GIẢI PHÁP' : 'SOPHOS PORTFOLIO STUDIO • SẢN PHẨM #' + (products.length + 1)) + '</span>' +
              '<h2 id="sp-studio-title">' + (data.isEdit ? ('Chỉnh sửa: ' + esc(data.fullName)) : 'Thêm sản phẩm Sophos mới') + '</h2>' +
            '</div>' +
            '<button type="button" class="sp-drawer-close" data-studio-action="close" aria-label="Đóng Studio">✕</button>' +
          '</header>' +

          '<form class="sp-studio-body" id="sp-studio-form" novalidate>' +
            '<div class="sp-studio-alert" id="sp-studio-alert" style="display:none"></div>' +

            '<fieldset class="sp-form-section">' +
              '<legend>1. Thông tin nhận diện &amp; Vị trí trên Vòng tròn</legend>' +
              '<div class="sp-form-grid-2">' +
                '<div class="sp-field">' +
                  '<label for="sp-f-fullName">Tên đầy đủ sản phẩm <span class="sp-req">*</span></label>' +
                  '<input id="sp-f-fullName" name="fullName" type="text" required value="' + esc(data.fullName) + '" placeholder="Vd: Sophos ZTNA Gateway">' +
                '</div>' +
                '<div class="sp-field">' +
                  '<label for="sp-f-name">Nhãn ngắn trên Vòng tròn (IN HOA) <span class="sp-req">*</span></label>' +
                  '<input id="sp-f-name" name="name" type="text" required value="' + esc(data.name) + '" placeholder="Vd: ZTNA GATEWAY">' +
                '</div>' +
                '<div class="sp-field">' +
                  '<label for="sp-f-brandPrefix">Tiền tố thương hiệu</label>' +
                  '<input id="sp-f-brandPrefix" name="brandPrefix" type="text" value="' + esc(data.brandPrefix) + '" placeholder="SOPHOS">' +
                '</div>' +
                '<div class="sp-field">' +
                  '<label for="sp-f-poweredBy">Powered By (tùy chọn)</label>' +
                  '<input id="sp-f-poweredBy" name="poweredBy" type="text" value="' + esc(data.poweredBy) + '" placeholder="Vd: Powered by Tenable">' +
                '</div>' +
                '<div class="sp-field">' +
                  '<label for="sp-f-category">Danh mục <span class="sp-req">*</span></label>' +
                  '<select id="sp-f-category" name="category" class="sp-select">' + catOptions + '</select>' +
                '</div>' +
                '<div class="sp-field">' +
                  '<label for="sp-f-productType">Loại giải pháp</label>' +
                  '<input id="sp-f-productType" name="productType" type="text" value="' + esc(data.productType) + '" placeholder="Vd: Cloud-Delivered Zero Trust">' +
                '</div>' +
              '</div>' +

              '<div class="sp-form-grid-2 sp-wheel-opts-row">' +
                '<label class="sp-switch-row">' +
                  '<input type="checkbox" id="sp-f-showOnWheel" name="showOnWheel"' + (data.showOnWheel ? ' checked' : '') + '>' +
                  '<span>Hiển thị trên Vòng tròn (Wheel)</span>' +
                '</label>' +
                '<div class="sp-field sp-field-inline">' +
                  '<label for="sp-f-wheelOrder">Thứ tự vòng tròn</label>' +
                  '<input id="sp-f-wheelOrder" name="wheelOrder" type="number" min="0" step="1" value="' + esc(data.wheelOrder) + '">' +
                '</div>' +
              '</div>' +

              '<div class="sp-field">' +
                '<label>Biểu tượng (Icon Picker — 24 biểu tượng chuẩn Sophos)</label>' +
                '<input type="hidden" id="sp-f-iconKey" name="iconKey" value="' + esc(data.iconKey) + '">' +
                '<div class="sp-icon-picker-grid" id="sp-icon-picker-grid">' + iconGridHtml + '</div>' +
              '</div>' +
            '</fieldset>' +

            '<fieldset class="sp-form-section">' +
              '<legend>2. Triển khai, Phân khúc &amp; Bài toán khách hàng</legend>' +
              '<div class="sp-field">' +
                '<label for="sp-f-deploymentModels">Mô hình triển khai (ngăn cách bằng dấu phẩy)</label>' +
                '<input id="sp-f-deploymentModels" name="deploymentModels" type="text" value="' + esc(data.deploymentModels) + '" placeholder="Cloud (Sophos Fusion), Virtual Appliance">' +
                '<div class="sp-deploy-presets">' + deployPresetHtml + '</div>' +
              '</div>' +
              '<div class="sp-field">' +
                '<label>Phân khúc mục tiêu</label>' +
                '<div class="sp-check-pill-grid">' + segmentChecksHtml + '</div>' +
              '</div>' +
              '<div class="sp-field">' +
                '<label>Nhóm bộ lọc Use Cases (hiển thị khi lọc Danh mục)</label>' +
                '<div class="sp-check-pill-grid">' + ucChecksHtml + '</div>' +
              '</div>' +
              '<div class="sp-field">' +
                '<label for="sp-f-productUseCases">Use Cases thực tế riêng của sản phẩm (mỗi dòng 1 tình huống: Tiêu đề tình huống | Mô tả chi tiết)</label>' +
                '<textarea id="sp-f-productUseCases" name="productUseCases" rows="4" placeholder="Vd: Ngăn mã hóa tệp tự động | Phát hiện hành vi mã hóa trái phép trên máy trạm và khôi phục tệp.">' + esc(data.productUseCases) + '</textarea>' +
              '</div>' +
            '</fieldset>' +

            '<fieldset class="sp-form-section">' +
              '<legend>3. Định vị &amp; Điểm mạnh cốt lõi</legend>' +
              '<div class="sp-field">' +
                '<label for="sp-f-shortSummary">Tóm tắt ngắn gọn (1–2 câu tiếng Việt) <span class="sp-req">*</span></label>' +
                '<textarea id="sp-f-shortSummary" name="shortSummary" rows="2" required placeholder="Mô tả súc tích giá trị cốt lõi của sản phẩm...">' + esc(data.shortSummary) + '</textarea>' +
              '</div>' +
              '<div class="sp-field">' +
                '<label for="sp-f-headline">Thông điệp định vị (Headline)</label>' +
                '<input id="sp-f-headline" name="headline" type="text" value="' + esc(data.headline) + '" placeholder="Câu chốt giá trị thuyết phục khách hàng">' +
              '</div>' +
              '<div class="sp-form-grid-2">' +
                '<div class="sp-field">' +
                  '<label for="sp-f-whereItFits">Vị trí trong kiến trúc</label>' +
                  '<input id="sp-f-whereItFits" name="whereItFits" type="text" value="' + esc(data.whereItFits) + '" placeholder="Vd: Lớp bảo vệ truy cập ứng dụng nội bộ">' +
                '</div>' +
                '<div class="sp-field">' +
                  '<label for="sp-f-idealCustomer">Khách hàng lý tưởng</label>' +
                  '<input id="sp-f-idealCustomer" name="idealCustomer" type="text" value="' + esc(data.idealCustomer) + '" placeholder="Vd: Doanh nghiệp đa chi nhánh, làm việc hybrid">' +
                '</div>' +
              '</div>' +
              '<div class="sp-field">' +
                '<label for="sp-f-strengths">Điểm mạnh cốt lõi (mỗi dòng 1 ý)</label>' +
                '<textarea id="sp-f-strengths" name="strengths" rows="4" placeholder="Nhập mỗi điểm mạnh trên một dòng...">' + esc(data.strengths) + '</textarea>' +
              '</div>' +
            '</fieldset>' +

            '<fieldset class="sp-form-section">' +
              '<legend>4. Synchronized Security™ (Phối hợp Hệ sinh thái)</legend>' +
              '<div class="sp-field">' +
                '<label>Sản phẩm phối hợp trực tiếp</label>' +
                '<div class="sp-sync-check-grid">' + syncChecksHtml + '</div>' +
              '</div>' +
              '<div class="sp-field">' +
                '<label for="sp-f-syncStory">Câu chuyện phối hợp Synchronized Security™</label>' +
                '<textarea id="sp-f-syncStory" name="syncStory" rows="2" placeholder="Mô tả cách sản phẩm tự động chia sẻ tín hiệu và cô lập mối đe dọa cùng các sản phẩm Sophos khác...">' + esc(data.syncStory) + '</textarea>' +
              '</div>' +
            '</fieldset>' +

            '<fieldset class="sp-form-section is-licensing-section">' +
              '<legend>5. Thông tin Cấp phép (Licensing &amp; Điều kiện)</legend>' +
              '<div class="sp-form-grid-2">' +
                '<div class="sp-field">' +
                  '<label for="sp-f-licModel">Mô hình cấp phép</label>' +
                  '<select id="sp-f-licModel" name="licModel" class="sp-select">' + licModelOptions + '</select>' +
                '</div>' +
                '<div class="sp-field">' +
                  '<label for="sp-f-licMetric">Đơn vị tính phí</label>' +
                  '<input id="sp-f-licMetric" name="licMetric" type="text" value="' + esc(data.licMetric) + '" placeholder="Vd: Tính theo User và Server riêng biệt; thuê bao 1–3 năm">' +
                '</div>' +
              '</div>' +
              '<div class="sp-field">' +
                '<label for="sp-f-licPackages">Các gói cấp phép (mỗi dòng 1 gói)</label>' +
                '<textarea id="sp-f-licPackages" name="licPackages" rows="3" placeholder="Vd: Sophos Email / Sophos Email Plus...">' + esc(data.licPackages) + '</textarea>' +
              '</div>' +
              '<div class="sp-field">' +
                '<label for="sp-f-licPrerequisites">Điều kiện / Yêu cầu gói nền tảng</label>' +
                '<textarea id="sp-f-licPrerequisites" name="licPrerequisites" rows="2" placeholder="Vd: Không yêu cầu gói khác, hoặc Bắt buộc có Sophos MDR/XDR trước...">' + esc(data.licPrerequisites) + '</textarea>' +
              '</div>' +
              '<div class="sp-field">' +
                '<label for="sp-f-requiresBefore">Cần đầu tư sản phẩm nào trước? (chọn nếu đây là gói Add-on)</label>' +
                '<div class="sp-sync-check-grid" id="sp-f-requiresBefore">' + requiresBeforeChecksHtml + '</div>' +
              '</div>' +
            '</fieldset>' +

            '<fieldset class="sp-form-section is-partner-section">' +
              '<legend>6. Tư vấn Mở rộng &amp; Câu hỏi Khai thác</legend>' +
              '<div class="sp-field">' +
                '<label for="sp-f-crossSellUpsell">Gợi ý kết hợp &amp; mở rộng (mỗi dòng 1 ý)</label>' +
                '<textarea id="sp-f-crossSellUpsell" name="crossSellUpsell" rows="3" placeholder="Vd: Kết hợp với Sophos MDR hoặc Firewall để chia sẻ tín hiệu...">' + esc(data.crossSellUpsell) + '</textarea>' +
              '</div>' +
              '<div class="sp-field">' +
                '<label for="sp-f-discoveryQuestions">Câu hỏi khảo sát nhu cầu (mỗi dòng 1 câu)</label>' +
                '<textarea id="sp-f-discoveryQuestions" name="discoveryQuestions" rows="3" placeholder="Nhập các câu hỏi gợi mở khám phá nhu cầu khách hàng...">' + esc(data.discoveryQuestions) + '</textarea>' +
              '</div>' +
            '</fieldset>' +
          '</form>' +

          '<footer class="sp-studio-footer">' +
            '<div class="sp-studio-footer-left">' +
              '<button type="button" class="sp-btn sp-btn-ghost sp-btn-sm" data-studio-action="export-json">Xuất dữ liệu (.json)</button>' +
              '<button type="button" class="sp-btn sp-btn-ghost sp-btn-sm" data-studio-action="import-json">Nhập dữ liệu (.json)</button>' +
              '<input type="file" id="sp-import-file" accept=".json,application/json" style="display:none">' +
              '<button type="button" class="sp-btn sp-btn-ghost sp-btn-sm" data-studio-action="reset-defaults">Khôi phục 16 sản phẩm gốc</button>' +
              '<button type="button" class="sp-btn sp-btn-outline-blue sp-btn-sm" data-studio-action="export-html" title="Tải về file HTML hoạt động 100% offline chứa đầy đủ sản phẩm vừa cập nhật">' +
                'Xuất file HTML Offline cập nhật (.html)' +
              '</button>' +
            '</div>' +
            '<div class="sp-studio-footer-right">' +
              (data.isEdit
                ? '<button type="button" class="sp-btn sp-btn-danger sp-btn-sm" data-studio-action="delete">Xóa sản phẩm</button>'
                : '') +
              '<button type="button" class="sp-btn sp-btn-ghost sp-btn-sm" data-studio-action="cancel">Hủy</button>' +
              '<button type="button" class="sp-btn sp-btn-primary" data-studio-action="save">Lưu sản phẩm</button>' +
            '</div>' +
          '</footer>' +
        '</div>' +
      '</div>';

    var backdrop = root.querySelector('.sp-studio-backdrop');
    _isOpen = true;
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.add('sp-studio-open');
    }
    bindStudioEvents(root, backdrop);
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(function () {
        if (backdrop) backdrop.classList.add('is-open');
      });
    } else {
      backdrop.classList.add('is-open');
    }
  }

  function showFormAlert(msg, kind) {
    var box = document.getElementById('sp-studio-alert');
    if (!box) return;
    box.className = 'sp-studio-alert ' + (kind === 'info' ? 'is-info' : 'is-error');
    box.textContent = msg;
    box.style.display = 'block';
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function clearFormAlert() {
    var box = document.getElementById('sp-studio-alert');
    if (box) {
      box.style.display = 'none';
      box.textContent = '';
    }
  }

  function collectProductFromForm() {
    var form = document.getElementById('sp-studio-form');
    if (!form) return { error: 'Không tìm thấy biểu mẫu.' };

    var products = getProducts(_state);
    var fullName = form.querySelector('#sp-f-fullName').value.trim();
    var nameInput = form.querySelector('#sp-f-name');
    var shortName = nameInput.value.trim().toUpperCase();
    var category = form.querySelector('#sp-f-category').value.trim();
    var shortSummary = form.querySelector('#sp-f-shortSummary').value.trim();

    if (!fullName) {
      return { error: 'Vui lòng nhập Tên đầy đủ sản phẩm.', focusEl: form.querySelector('#sp-f-fullName') };
    }
    if (!shortName) {
      shortName = deriveShortLabel(fullName);
      nameInput.value = shortName;
    }
    if (!shortName) {
      return { error: 'Vui lòng nhập Nhãn ngắn trên Vòng tròn.', focusEl: nameInput };
    }
    if (!category) {
      return { error: 'Vui lòng chọn Danh mục sản phẩm.', focusEl: form.querySelector('#sp-f-category') };
    }
    if (!shortSummary) {
      return { error: 'Vui lòng nhập Tóm tắt ngắn gọn cho sản phẩm.', focusEl: form.querySelector('#sp-f-shortSummary') };
    }

    var targetSegments = [];
    var segBoxes = form.querySelectorAll('input[name="targetSegments"]:checked');
    for (var i = 0; i < segBoxes.length; i++) targetSegments.push(segBoxes[i].value);

    var useCases = [];
    var ucBoxes = form.querySelectorAll('input[name="useCases"]:checked');
    for (var u = 0; u < ucBoxes.length; u++) useCases.push(ucBoxes[u].value);

    var synchronizedWith = [];
    var syncBoxes = form.querySelectorAll('input[name="synchronizedWith"]:checked');
    for (var s = 0; s < syncBoxes.length; s++) synchronizedWith.push(syncBoxes[s].value);

    var requiresBefore = [];
    var reqBoxes = form.querySelectorAll('input[name="requiresBefore"]:checked');
    for (var r = 0; r < reqBoxes.length; r++) requiresBefore.push(reqBoxes[r].value);

    var productUseCases = parseProductUseCasesLines(form.querySelector('#sp-f-productUseCases').value);

    var wheelOrderRaw = parseInt(form.querySelector('#sp-f-wheelOrder').value, 10);
    var wheelOrder = isNaN(wheelOrderRaw) ? getNextWheelOrder(products) : wheelOrderRaw;

    var id = _editingProduct ? _editingProduct.id : generateUniqueId(fullName, products);

    var licModel = form.querySelector('#sp-f-licModel').value.trim() || 'Độc lập (Standalone)';
    var licPackages = splitLines(form.querySelector('#sp-f-licPackages').value);
    var licPrerequisites = form.querySelector('#sp-f-licPrerequisites').value.trim();
    var licMetric = form.querySelector('#sp-f-licMetric').value.trim();

    var productObj = {
      id: id,
      wheelOrder: wheelOrder,
      showOnWheel: !!form.querySelector('#sp-f-showOnWheel').checked,
      featuredRingHighlight: false,
      brandPrefix: form.querySelector('#sp-f-brandPrefix').value.trim().toUpperCase() || 'SOPHOS',
      name: shortName,
      fullName: fullName,
      poweredBy: form.querySelector('#sp-f-poweredBy').value.trim(),
      iconKey: form.querySelector('#sp-f-iconKey').value || 'shield',
      category: category,
      productType: form.querySelector('#sp-f-productType').value.trim() || 'Sophos Security Solution',
      deploymentModels: splitCommaTags(form.querySelector('#sp-f-deploymentModels').value),
      targetSegments: targetSegments,
      useCases: useCases,
      productUseCases: productUseCases,
      shortSummary: shortSummary,
      positioning: {
        headline: form.querySelector('#sp-f-headline').value.trim(),
        whereItFits: form.querySelector('#sp-f-whereItFits').value.trim(),
        idealCustomer: form.querySelector('#sp-f-idealCustomer').value.trim()
      },
      strengths: splitLines(form.querySelector('#sp-f-strengths').value),
      requiresBefore: requiresBefore,
      synchronizedWith: synchronizedWith,
      syncStory: form.querySelector('#sp-f-syncStory').value.trim(),
      licensing: {
        model: licModel,
        packages: licPackages,
        prerequisites: licPrerequisites,
        metric: licMetric
      },
      partnerKit: {
        crossSellUpsell: splitLines(form.querySelector('#sp-f-crossSellUpsell').value),
        discoveryQuestions: splitLines(form.querySelector('#sp-f-discoveryQuestions').value),
        licensingNote: licMetric || licPrerequisites
      }
    };

    return { product: productObj };
  }

  function normalizeImportedProduct(raw, fallbackIdx) {
    if (!raw || typeof raw !== 'object') return null;
    var fullName = String(raw.fullName || raw.name || '').trim();
    if (!fullName) return null;
    var pos = raw.positioning && typeof raw.positioning === 'object' ? raw.positioning : {};
    var pk = raw.partnerKit && typeof raw.partnerKit === 'object' ? raw.partnerKit : {};
    var lic = raw.licensing && typeof raw.licensing === 'object' ? raw.licensing : {};
    var metric = String(lic.metric || pk.licensingNote || '');
    return {
      id: String(raw.id || toKebabId(fullName)),
      wheelOrder: typeof raw.wheelOrder === 'number' ? raw.wheelOrder : fallbackIdx,
      showOnWheel: raw.showOnWheel !== false,
      featuredRingHighlight: false,
      brandPrefix: String(raw.brandPrefix || 'SOPHOS'),
      name: String(raw.name || deriveShortLabel(fullName)).toUpperCase(),
      fullName: fullName,
      poweredBy: String(raw.poweredBy || ''),
      iconKey: String(raw.iconKey || 'shield'),
      category: String(raw.category || 'endpoint'),
      productType: String(raw.productType || 'Sophos Security Solution'),
      deploymentModels: Array.isArray(raw.deploymentModels) ? raw.deploymentModels : [],
      targetSegments: Array.isArray(raw.targetSegments) ? raw.targetSegments : [],
      useCases: Array.isArray(raw.useCases) ? raw.useCases : [],
      productUseCases: Array.isArray(raw.productUseCases)
        ? raw.productUseCases.filter(function (u) { return u && u.title; }).map(function (u) {
            return { title: String(u.title || ''), scenario: String(u.scenario || '') };
          })
        : [],
      shortSummary: String(raw.shortSummary || ''),
      positioning: {
        headline: String(pos.headline || ''),
        whereItFits: String(pos.whereItFits || ''),
        idealCustomer: String(pos.idealCustomer || '')
      },
      strengths: Array.isArray(raw.strengths) ? raw.strengths : [],
      requiresBefore: Array.isArray(raw.requiresBefore) ? raw.requiresBefore : [],
      synchronizedWith: Array.isArray(raw.synchronizedWith) ? raw.synchronizedWith : [],
      syncStory: String(raw.syncStory || ''),
      licensing: {
        model: String(lic.model || 'Độc lập (Standalone)'),
        packages: Array.isArray(lic.packages) ? lic.packages : [],
        prerequisites: String(lic.prerequisites || ''),
        metric: metric
      },
      partnerKit: {
        crossSellUpsell: Array.isArray(pk.crossSellUpsell) ? pk.crossSellUpsell : [],
        discoveryQuestions: Array.isArray(pk.discoveryQuestions) ? pk.discoveryQuestions : [],
        licensingNote: String(pk.licensingNote || metric)
      }
    };
  }

  function triggerDownload(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      if (a.parentNode) a.parentNode.removeChild(a);
      URL.revokeObjectURL(url);
    }, 500);
  }

  function escapeJsonForInlineScript(obj) {
    return JSON.stringify(obj)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
  }

  function isLocalRelativeAsset(url) {
    if (!url) return false;
    return !/^(https?:)?\/\//i.test(url) && !/^data:/i.test(url) && !/^blob:/i.test(url);
  }

  function exportUpdatedOfflineHtml(productsToExport) {
    var clone = document.documentElement.cloneNode(true);

    // Clear dynamic mount points and transient body state classes.
    var mountIds = ['app', 'sp-drawer-root', 'sp-studio-root', 'sp-toast-root'];
    for (var i = 0; i < mountIds.length; i++) {
      var el = clone.querySelector('#' + mountIds[i]);
      if (el) el.innerHTML = '';
    }
    var cloneBody = clone.querySelector('body');
    if (cloneBody) {
      cloneBody.classList.remove('sp-drawer-open', 'sp-studio-open', 'sp-fullscreen', 'sp-presentation-mode');
    }

    // Strip HTTP/2 preload hints so exported standalone HTML remains 100% self-contained.
    var preloadLinks = clone.querySelectorAll('link[rel="preload"]');
    for (var pl = 0; pl < preloadLinks.length; pl++) {
      if (preloadLinks[pl].parentNode) preloadLinks[pl].parentNode.removeChild(preloadLinks[pl]);
    }

    var localLinks = Array.prototype.slice.call(
      clone.querySelectorAll('link[rel="stylesheet"][href]')
    ).filter(function (l) {
      return isLocalRelativeAsset(l.getAttribute('href'));
    });

    var localScripts = Array.prototype.slice.call(
      clone.querySelectorAll('script[src]')
    ).filter(function (s) {
      return isLocalRelativeAsset(s.getAttribute('src'));
    });

    function finalizeAndDownload() {
      var seedScript = clone.querySelector('#sp-seed-override');
      if (!seedScript) {
        seedScript = clone.ownerDocument.createElement('script');
        seedScript.id = 'sp-seed-override';
        var firstScript = clone.querySelector('script');
        if (firstScript && firstScript.parentNode) {
          firstScript.parentNode.insertBefore(seedScript, firstScript);
        } else if (cloneBody) {
          cloneBody.insertBefore(seedScript, cloneBody.firstChild);
        }
      }
      var payload = escapeJsonForInlineScript({ products: productsToExport });
      seedScript.textContent =
        'window.SP_IS_STANDALONE = true;\n' +
        'window.SP_SEED_OVERRIDE = ' + payload + ';';

      var htmlOut = '<!DOCTYPE html>\n' + clone.outerHTML;
      triggerDownload('Sophos-Portfolio-VN-Offline.html', htmlOut, 'text/html;charset=utf-8');
      showToastSafe('Đã xuất file HTML Offline cập nhật (' + productsToExport.length + ' sản phẩm).', 'success');
      showFormAlert(
        'Đã xuất thành công file Sophos-Portfolio-VN-Offline.html (' + productsToExport.length + ' sản phẩm). Bạn có thể gửi trực tiếp file này cho Partner hoặc Khách hàng!',
        'info'
      );
    }

    // Already standalone (all CSS & JS inlined).
    if (localLinks.length === 0 && localScripts.length === 0) {
      finalizeAndDownload();
      return;
    }

    // Dev mode (external local CSS/JS): try fetching each asset to inline cleanly.
    if (typeof fetch !== 'function') {
      var msgNoFetch = 'Môi trường hiện tại không hỗ trợ đóng gói trực tiếp file rời. Vui lòng chạy: python3 scripts/build_offline.py (hoặc mở dist/Sophos-Portfolio-VN-Offline.html để xuất 1-click).';
      showFormAlert(msgNoFetch, 'error');
      showToastSafe(msgNoFetch, 'warning');
      return;
    }

    var tasks = [];
    localLinks.forEach(function (linkEl) {
      var href = linkEl.getAttribute('href');
      tasks.push(
        fetch(href).then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status + ' for ' + href);
          return res.text();
        }).then(function (cssText) {
          var styleEl = clone.ownerDocument.createElement('style');
          styleEl.textContent = '/* ' + href + ' */\n' + cssText;
          linkEl.parentNode.replaceChild(styleEl, linkEl);
        })
      );
    });

    localScripts.forEach(function (scriptEl) {
      var src = scriptEl.getAttribute('src');
      tasks.push(
        fetch(src).then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status + ' for ' + src);
          return res.text();
        }).then(function (jsText) {
          var inlineScript = clone.ownerDocument.createElement('script');
          // Defensively neutralize closing script tags inside JS strings.
          var safeJs = jsText.replace(/<\/script/gi, '<\\/script');
          inlineScript.textContent = '/* ' + src + ' */\n' + safeJs;
          scriptEl.parentNode.replaceChild(inlineScript, scriptEl);
        })
      );
    });

    Promise.all(tasks).then(function () {
      finalizeAndDownload();
    }).catch(function () {
      var fallbackMsg = 'Trình duyệt chặn đọc file cục bộ qua giao thức file://. Hãy chạy lệnh "python3 scripts/build_offline.py" để đóng gói, hoặc mở file dist/Sophos-Portfolio-VN-Offline.html rồi xuất HTML Offline ngay trong 1 click.';
      showFormAlert(fallbackMsg, 'error');
      showToastSafe(fallbackMsg, 'warning');
    });
  }

  function bindStudioEvents(root, backdrop) {
    var form = root.querySelector('#sp-studio-form');
    var fullNameInput = root.querySelector('#sp-f-fullName');
    var shortNameInput = root.querySelector('#sp-f-name');
    var fileInput = root.querySelector('#sp-import-file');

    if (form) {
      form.addEventListener('input', function () {
        _isDirty = true;
        clearFormAlert();
      });
      form.addEventListener('change', function () {
        _isDirty = true;
      });
    }

    if (fullNameInput && shortNameInput) {
      fullNameInput.addEventListener('input', function () {
        if (!_shortLabelTouched) {
          shortNameInput.value = deriveShortLabel(fullNameInput.value);
        }
      });
      shortNameInput.addEventListener('input', function () {
        _shortLabelTouched = true;
        var pos = shortNameInput.selectionStart;
        var upper = shortNameInput.value.toUpperCase();
        if (shortNameInput.value !== upper) {
          shortNameInput.value = upper;
          try { shortNameInput.setSelectionRange(pos, pos); } catch (err) {}
        }
      });
    }

    if (fileInput) {
      fileInput.addEventListener('change', function () {
        var file = fileInput.files && fileInput.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var parsed = JSON.parse(String(reader.result || ''));
            var rawList = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.products) ? parsed.products : null);
            if (!rawList || rawList.length === 0) {
              showFormAlert('File JSON không hợp lệ hoặc không có danh sách sản phẩm.', 'error');
              return;
            }
            var normalized = [];
            for (var i = 0; i < rawList.length; i++) {
              var item = normalizeImportedProduct(rawList[i], i);
              if (item) normalized.push(item);
            }
            if (!normalized.length) {
              showFormAlert('Không tìm thấy sản phẩm hợp lệ trong file JSON.', 'error');
              return;
            }
            if (_callbacks && typeof _callbacks.onImportProducts === 'function') {
              _callbacks.onImportProducts(normalized);
            }
            showToastSafe('Đã nhập thành công ' + normalized.length + ' sản phẩm từ JSON.', 'success');
            Studio.close();
          } catch (err) {
            showFormAlert('Không thể đọc file JSON: ' + err.message, 'error');
          } finally {
            fileInput.value = '';
          }
        };
        reader.readAsText(file, 'utf-8');
      });
    }

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) {
        Studio.close();
        return;
      }

      // Icon picker click
      var iconBtn = e.target.closest('[data-icon-pick]');
      if (iconBtn) {
        var key = iconBtn.getAttribute('data-icon-pick');
        var hidden = root.querySelector('#sp-f-iconKey');
        if (hidden) hidden.value = key;
        var allIcons = root.querySelectorAll('.sp-icon-opt');
        for (var i = 0; i < allIcons.length; i++) allIcons[i].classList.remove('is-selected');
        iconBtn.classList.add('is-selected');
        _isDirty = true;
        return;
      }

      // Deployment quick tag add/toggle
      var deployBtn = e.target.closest('[data-deploy-add]');
      if (deployBtn) {
        var tag = deployBtn.getAttribute('data-deploy-add');
        var depInput = root.querySelector('#sp-f-deploymentModels');
        if (depInput && tag) {
          var existing = splitCommaTags(depInput.value);
          var idx = existing.indexOf(tag);
          if (idx === -1) existing.push(tag);
          else existing.splice(idx, 1);
          depInput.value = existing.join(', ');
          _isDirty = true;
        }
        return;
      }

      var actionBtn = e.target.closest('[data-studio-action]');
      if (!actionBtn) return;
      var action = actionBtn.getAttribute('data-studio-action');

      if (action === 'close' || action === 'cancel') {
        Studio.close();
      } else if (action === 'save') {
        var res = collectProductFromForm();
        if (res.error) {
          showFormAlert(res.error, 'error');
          if (res.focusEl && typeof res.focusEl.focus === 'function') res.focusEl.focus();
          return;
        }
        if (_callbacks && typeof _callbacks.onSaveProduct === 'function') {
          _callbacks.onSaveProduct(res.product);
        }
        _isDirty = false;
        Studio.close();
      } else if (action === 'delete') {
        if (!_editingProduct) return;
        var okDel = typeof window.confirm === 'function'
          ? window.confirm('Bạn có chắc chắn muốn xóa sản phẩm "' + (_editingProduct.fullName || _editingProduct.name) + '"?')
          : true;
        if (!okDel) return;
        if (_callbacks && typeof _callbacks.onDeleteProduct === 'function') {
          _callbacks.onDeleteProduct(_editingProduct.id);
        }
        Studio.close();
      } else if (action === 'export-json') {
        var prods = getProducts(_state);
        var payload = JSON.stringify({
          version: 1,
          exportedAt: new Date().toISOString(),
          products: prods
        }, null, 2);
        triggerDownload('sophos-portfolio-products.json', payload, 'application/json;charset=utf-8');
        showToastSafe('Đã xuất file sophos-portfolio-products.json (' + prods.length + ' sản phẩm).', 'success');
      } else if (action === 'import-json') {
        if (fileInput) fileInput.click();
      } else if (action === 'reset-defaults') {
        var okReset = typeof window.confirm === 'function'
          ? window.confirm('Khôi phục toàn bộ về 16 sản phẩm Sophos gốc? Mọi thay đổi hoặc sản phẩm đã thêm sẽ bị đặt lại.')
          : true;
        if (!okReset) return;
        if (_callbacks && typeof _callbacks.onResetDefaults === 'function') {
          _callbacks.onResetDefaults();
        }
        Studio.close();
      } else if (action === 'export-html') {
        var exportProducts = getProducts(_state).slice();
        if (_isDirty) {
          var saveFirst = typeof window.confirm === 'function'
            ? window.confirm('Biểu mẫu đang có thông tin chưa lưu. Nhấn OK để LƯU sản phẩm này vào hệ thống rồi xuất file HTML Offline, hoặc Hủy để xuất dữ liệu hiện đã lưu.')
            : false;
          if (saveFirst) {
            var collected = collectProductFromForm();
            if (collected.error) {
              showFormAlert(collected.error, 'error');
              if (collected.focusEl && typeof collected.focusEl.focus === 'function') collected.focusEl.focus();
              return;
            }
            if (_callbacks && typeof _callbacks.onSaveProduct === 'function') {
              _callbacks.onSaveProduct(collected.product);
            }
            // Merge into exportProducts cleanly in case _state wasn't mutated synchronously.
            var foundIdx = -1;
            for (var p = 0; p < exportProducts.length; p++) {
              if (exportProducts[p].id === collected.product.id) {
                foundIdx = p;
                break;
              }
            }
            if (foundIdx >= 0) exportProducts[foundIdx] = collected.product;
            else exportProducts.push(collected.product);
            _editingProduct = collected.product;
            _isDirty = false;
          }
        }
        exportUpdatedOfflineHtml(exportProducts);
      }
    });
  }

  var Studio = {
    open: function (productOrNull, state, callbacks) {
      _state = state || {};
      _callbacks = callbacks || {};
      _editingProduct = productOrNull || null;
      renderModal();
    },

    isOpen: function () {
      return _isOpen;
    },

    close: function () {
      if (!_isOpen && (!_rootEl || !_rootEl.innerHTML)) return;
      _isOpen = false;
      _editingProduct = null;
      _isDirty = false;
      if (typeof document !== 'undefined' && document.body) {
        document.body.classList.remove('sp-studio-open');
      }
      if (_rootEl) {
        _rootEl.innerHTML = '';
      }
    }
  };

  SP.Studio = Studio;
})(window.SP);
