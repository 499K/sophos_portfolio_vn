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

  function getCategoryColor(catOrId) {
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

  var _renderEpoch = 0;
  var _compareIds = [];
  var _pendingCompareIds = null;
  var _scrollToCustomCompare = false;
  var _activeMatrixId = null;
  var _comparatorSlots = []; // array of 2..4 product IDs (slots 2 & 3 can be '')
  var _lastHandledStateCompareSig = '';

  var _localFilter = {
    searchQuery: '',
    activeCategory: null
  };

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeVi(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function renderIconSafe(key, size) {
    if (SP && typeof SP.renderIcon === 'function') {
      return SP.renderIcon(key || 'shield', size || 22);
    }
    return '<svg width="' + (size || 22) + '" height="' + (size || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/></svg>';
  }

  function showToastSafe(msg, type) {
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
    }, 3200);
  }

  function findById(list, id) {
    if (!Array.isArray(list) || !id) return null;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === id) return list[i];
    }
    return null;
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

  function getComparisons(state) {
    return (state && state.comparisons) || SP.COMPARISONS || { matrices: [], bundles: [] };
  }

  function syncFilterFromState(state) {
    if (!state) return;
    if (Object.prototype.hasOwnProperty.call(state, 'searchQuery')) {
      _localFilter.searchQuery = state.searchQuery || '';
    }
    if (Object.prototype.hasOwnProperty.call(state, 'activeCategory')) {
      _localFilter.activeCategory = state.activeCategory || null;
    }
  }

  function productMatchesSearch(product, queryNorm, categories, useCases, allProducts) {
    if (!queryNorm) return true;
    var cat = findById(categories, product.category);
    var ucNames = (product.useCases || []).map(function (uid) {
      var u = findById(useCases, uid);
      return u ? (u.name + ' ' + (u.shortName || '')) : uid;
    }).join(' ');
    var specificUcText = (Array.isArray(product.productUseCases) ? product.productUseCases : []).map(function (item) {
      return (item && item.title ? item.title : '') + ' ' + (item && item.scenario ? item.scenario : '');
    }).join(' ');
    var reqText = (Array.isArray(product.requiresBefore) ? product.requiresBefore : []).map(function (rid) {
      var rp = findById(allProducts, rid);
      return rid + ' ' + (rp ? (rp.fullName || rp.name || '') : '');
    }).join(' ');
    var pos = product.positioning || {};
    var parts = [
      product.fullName,
      product.name,
      product.brandPrefix,
      product.poweredBy,
      product.productType,
      product.shortSummary,
      pos.headline,
      pos.whereItFits,
      pos.idealCustomer,
      (product.strengths || []).join(' '),
      (product.deploymentModels || []).join(' '),
      (product.targetSegments || []).join(' '),
      product.syncStory,
      cat ? (cat.name + ' ' + (cat.shortName || '')) : '',
      ucNames,
      specificUcText,
      reqText
    ];
    if (product.licensing && typeof product.licensing === 'object') {
      parts.push(product.licensing.model || '');
      parts.push((product.licensing.packages || []).join(' '));
      parts.push(product.licensing.prerequisites || '');
      parts.push(product.licensing.metric || '');
    }
    if (product.partnerKit) {
      parts.push((product.partnerKit.crossSellUpsell || []).join(' '));
      parts.push((product.partnerKit.discoveryQuestions || []).join(' '));
      parts.push(product.partnerKit.licensingNote || '');
    }
    return normalizeVi(parts.join(' ')).indexOf(queryNorm) !== -1;
  }

  function filterProducts(products, categories, useCases) {
    var qNorm = normalizeVi(_localFilter.searchQuery);
    return products.filter(function (p) {
      if (_localFilter.activeCategory && p.category !== _localFilter.activeCategory) {
        return false;
      }
      return productMatchesSearch(p, qNorm, categories, useCases, products);
    });
  }

  function pruneCompareIds(products) {
    var validMap = {};
    for (var i = 0; i < products.length; i++) {
      validMap[products[i].id] = true;
    }
    _compareIds = _compareIds.filter(function (id) { return !!validMap[id]; });
  }

  function buildCatalogFilterHtml(products, categories) {
    var hasAnyFilter = !!(_localFilter.searchQuery || _localFilter.activeCategory);

    var catPillsHtml =
      '<button type="button" class="sp-filter-pill' + (!_localFilter.activeCategory ? ' is-active' : '') + '" data-cat-filter="">' +
        'Tất cả <span class="sp-pill-count">' + products.length + '</span>' +
      '</button>';

    for (var i = 0; i < categories.length; i++) {
      var cat = categories[i];
      var count = 0;
      for (var j = 0; j < products.length; j++) {
        if (products[j].category === cat.id) count++;
      }
      var isAct = _localFilter.activeCategory === cat.id;
      catPillsHtml +=
        '<button type="button" class="sp-filter-pill' + (isAct ? ' is-active' : '') + '" data-cat-filter="' + esc(cat.id) + '" style="--pill-color:' + esc(getCategoryColor(cat)) + '">' +
          '<span class="sp-pill-dot"></span>' +
          '<span>' + esc(cat.shortName || cat.name) + '</span>' +
          '<span class="sp-pill-count">' + count + '</span>' +
        '</button>';
    }

    return {
      catPillsHtml: catPillsHtml,
      hasAnyFilter: hasAnyFilter
    };
  }

  function buildProductGridHtml(filtered, allProducts, categories) {
    if (!filtered.length) {
      return (
        '<div class="sp-empty-state">' +
          '<div class="sp-empty-icon">' + renderIconSafe('mdr', 36) + '</div>' +
          '<h3>Không tìm thấy sản phẩm phù hợp</h3>' +
          '<p>Thử thay đổi từ khóa tìm kiếm hoặc xóa bộ lọc danh mục.</p>' +
          '<button type="button" class="sp-btn sp-btn-primary" data-catalog-action="reset-filters">Đặt lại bộ lọc</button>' +
        '</div>'
      );
    }

    var cardsHtml = '';
    for (var i = 0; i < filtered.length; i++) {
      var p = filtered[i];
      var cat = findById(categories, p.category);
      var catColor = getCategoryColor(cat || p.category);
      var catLabel = (cat && (cat.shortName || cat.name)) || p.category;
      var pos = p.positioning || {};
      var strengths = Array.isArray(p.strengths) ? p.strengths.slice(0, 3) : [];
      var segments = Array.isArray(p.targetSegments) ? p.targetSegments : [];
      var isChecked = _compareIds.indexOf(p.id) !== -1;
      var lic = p.licensing && typeof p.licensing === 'object' ? p.licensing : null;
      var licMeta = lic ? classifyLicensingModel(lic) : null;
      var licSummary = '';
      if (lic) {
        if (licMeta.cls === 'is-addon' && lic.prerequisites) {
          licSummary = lic.prerequisites;
        } else {
          licSummary = lic.prerequisites || lic.metric || '';
        }
      } else if (p.partnerKit && p.partnerKit.licensingNote) {
        licSummary = p.partnerKit.licensingNote;
      }

      cardsHtml +=
        '<article class="sp-prod-card' + (isChecked ? ' is-compare-selected' : '') + '" data-product-id="' + esc(p.id) + '" style="--cat-color:' + esc(catColor) + '">' +
          '<div class="sp-card-top">' +
            '<div class="sp-card-tags">' +
              '<span class="sp-cat-badge" style="--cat-color:' + esc(catColor) + '"><span class="sp-cat-dot"></span>' + esc(catLabel) + '</span>' +
              (licMeta ? '<span class="sp-lic-model-badge ' + licMeta.cls + '" title="' + esc(licMeta.fullLabel) + '">' + esc(licMeta.shortLabel) + '</span>' : '') +
              (p.showOnWheel === false ? '<span class="sp-catalog-only-badge" title="Sản phẩm chỉ hiển thị trong Danh mục">Catalog</span>' : '') +
            '</div>' +
            '<label class="sp-compare-check' + (isChecked ? ' is-checked' : '') + '" title="Chọn so sánh (2–4 sản phẩm)">' +
              '<input type="checkbox" class="sp-compare-checkbox" data-compare-id="' + esc(p.id) + '"' + (isChecked ? ' checked' : '') + '>' +
              '<span class="sp-compare-box" aria-hidden="true"></span>' +
              '<span>So sánh</span>' +
            '</label>' +
          '</div>' +

          '<div class="sp-card-head" data-card-open="' + esc(p.id) + '">' +
            '<div class="sp-card-medallion">' +
              renderIconSafe(p.iconKey, 24) +
            '</div>' +
            '<div class="sp-card-title-wrap">' +
              '<h3 class="sp-card-title">' + esc(p.fullName || p.name) + '</h3>' +
              (p.poweredBy
                ? '<div class="sp-card-powered">' + esc(p.poweredBy) + '</div>'
                : (p.productType ? '<div class="sp-card-type">' + esc(p.productType) + '</div>' : '')) +
            '</div>' +
          '</div>' +

          '<p class="sp-card-headline">' + esc(pos.headline || p.shortSummary || '') + '</p>' +

          (strengths.length
            ? '<ul class="sp-card-strengths">' +
                strengths.map(function (st) {
                  return '<li><span class="sp-check-mark" aria-hidden="true">✓</span><span>' + esc(st) + '</span></li>';
                }).join('') +
              '</ul>'
            : '') +

          '<div class="sp-card-segments">' +
            segments.map(function (seg) {
              return '<span class="sp-seg-tag">' + esc(seg) + '</span>';
            }).join('') +
          '</div>' +

          (licSummary
            ? '<div class="sp-card-lic-note' + (licMeta && licMeta.cls === 'is-addon' ? ' is-addon' : '') + '"><strong>Yêu cầu / Cấp phép:</strong> ' + esc(licSummary) + '</div>'
            : '') +

          '<div class="sp-card-actions">' +
            '<button type="button" class="sp-btn sp-btn-primary sp-btn-sm sp-card-detail-btn" data-card-action="detail" data-product-id="' + esc(p.id) + '">' +
              'Chi tiết' +
            '</button>' +
            '<button type="button" class="sp-btn sp-btn-ghost sp-btn-sm" data-card-action="edit" data-product-id="' + esc(p.id) + '">' +
              'Sửa' +
            '</button>' +
          '</div>' +
        '</article>';
    }

    return '<div class="sp-catalog-grid">' + cardsHtml + '</div>';
  }

  function buildCompareDockHtml(allProducts) {
    if (_compareIds.length === 0) return '';
    var chipsHtml = '';
    for (var i = 0; i < _compareIds.length; i++) {
      var p = findById(allProducts, _compareIds[i]);
      if (!p) continue;
      chipsHtml +=
        '<span class="sp-dock-chip">' +
          '<span>' + esc(p.fullName || p.name) + '</span>' +
          '<button type="button" class="sp-dock-chip-x" data-dock-remove="' + esc(p.id) + '" aria-label="Bỏ ' + esc(p.fullName) + '">✕</button>' +
        '</span>';
    }
    var ready = _compareIds.length >= 2;
    return (
      '<aside class="sp-compare-dock" role="region" aria-label="Thanh so sánh sản phẩm">' +
        '<div class="sp-dock-info">' +
          '<span class="sp-dock-count">Đã chọn <strong>' + _compareIds.length + '/4</strong> sản phẩm:</span>' +
          '<div class="sp-dock-chips">' + chipsHtml + '</div>' +
        '</div>' +
        '<div class="sp-dock-actions">' +
          '<button type="button" class="sp-btn sp-btn-ghost sp-btn-sm" data-dock-action="clear">Bỏ chọn</button>' +
          '<button type="button" class="sp-btn sp-btn-primary sp-btn-sm" data-dock-action="compare"' + (!ready ? ' disabled title="Chọn ít nhất 2 sản phẩm"' : '') + '>' +
            (ready ? ('So sánh ' + _compareIds.length + ' sản phẩm →') : 'Chọn thêm 1 sản phẩm nữa') +
          '</button>' +
        '</div>' +
      '</aside>'
    );
  }

  function updateCatalogInPlace(shell, state, callbacks) {
    var products = getProducts(state);
    var categories = getCategories(state);
    var useCases = getUseCases(state);

    pruneCompareIds(products);
    var filtered = filterProducts(products, categories, useCases);
    var filterParts = buildCatalogFilterHtml(products, categories);

    var searchInput = shell.querySelector('.sp-catalog-search');
    if (searchInput && document.activeElement !== searchInput && searchInput.value !== _localFilter.searchQuery) {
      searchInput.value = _localFilter.searchQuery;
    }

    var clearSearchBtn = shell.querySelector('.sp-search-clear');
    if (clearSearchBtn) {
      clearSearchBtn.style.display = _localFilter.searchQuery ? 'inline-flex' : 'none';
    }

    var catRow = shell.querySelector('[data-role="cat-pills"]');
    if (catRow) catRow.innerHTML = filterParts.catPillsHtml;

    var resetWrap = shell.querySelector('[data-role="filter-reset-wrap"]');
    if (resetWrap) {
      resetWrap.style.display = filterParts.hasAnyFilter ? 'inline-flex' : 'none';
    }

    var statsEl = shell.querySelector('[data-role="catalog-stats"]');
    if (statsEl) {
      statsEl.innerHTML =
        'Hiển thị <strong>' + filtered.length + '</strong> / ' + products.length + ' giải pháp Sophos';
    }

    var gridSlot = shell.querySelector('[data-role="catalog-grid-slot"]');
    if (gridSlot) {
      gridSlot.innerHTML = buildProductGridHtml(filtered, products, categories);
    }

    var dockSlot = shell.querySelector('[data-role="compare-dock-slot"]');
    if (dockSlot) {
      dockSlot.innerHTML = buildCompareDockHtml(products);
    }

    shell._spState = state;
    shell._spCallbacks = callbacks;
  }

  function bindCatalogEvents(shell) {
    var searchInput = shell.querySelector('.sp-catalog-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        var val = searchInput.value;
        _localFilter.searchQuery = val;
        var epoch = _renderEpoch;
        var cb = shell._spCallbacks || {};
        if (typeof cb.onSearchChange === 'function') {
          cb.onSearchChange(val);
        }
        if (_renderEpoch === epoch) {
          updateCatalogInPlace(shell, shell._spState, shell._spCallbacks);
        }
      });
    }

    shell.addEventListener('change', function (e) {
      var cbEl = e.target.closest('.sp-compare-checkbox');
      if (!cbEl) return;
      var pid = cbEl.getAttribute('data-compare-id');
      if (!pid) return;
      if (cbEl.checked) {
        if (_compareIds.indexOf(pid) === -1) {
          if (_compareIds.length >= 4) {
            cbEl.checked = false;
            showToastSafe('Chỉ có thể chọn tối đa 4 sản phẩm để so sánh cùng lúc.', 'warning');
            return;
          }
          _compareIds.push(pid);
        }
      } else {
        _compareIds = _compareIds.filter(function (id) { return id !== pid; });
      }
      updateCatalogInPlace(shell, shell._spState, shell._spCallbacks);
    });

    shell.addEventListener('click', function (e) {
      var state = shell._spState || {};
      var cb = shell._spCallbacks || {};
      var products = getProducts(state);

      // Clear search button
      if (e.target.closest('.sp-search-clear')) {
        _localFilter.searchQuery = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        var epoch0 = _renderEpoch;
        if (typeof cb.onSearchChange === 'function') cb.onSearchChange('');
        if (_renderEpoch === epoch0) updateCatalogInPlace(shell, state, cb);
        return;
      }

      // Open Studio New
      if (e.target.closest('[data-catalog-action="add-new"]')) {
        if (typeof cb.onOpenStudioNew === 'function') {
          cb.onOpenStudioNew();
        } else if (SP.Studio && typeof SP.Studio.open === 'function') {
          SP.Studio.open(null, state, {});
        }
        return;
      }

      // Reset all filters
      if (e.target.closest('[data-catalog-action="reset-filters"]')) {
        _localFilter.searchQuery = '';
        _localFilter.activeCategory = null;
        if (searchInput) searchInput.value = '';
        var epochR = _renderEpoch;
        if (typeof cb.onSearchChange === 'function') cb.onSearchChange('');
        if (typeof cb.onFilterCategory === 'function') cb.onFilterCategory(null);
        if (_renderEpoch === epochR) updateCatalogInPlace(shell, state, cb);
        return;
      }

      // Category pill
      var catBtn = e.target.closest('[data-cat-filter]');
      if (catBtn) {
        var catVal = catBtn.getAttribute('data-cat-filter') || null;
        _localFilter.activeCategory = (_localFilter.activeCategory === catVal && catVal) ? null : catVal;
        var epochC = _renderEpoch;
        if (typeof cb.onFilterCategory === 'function') cb.onFilterCategory(_localFilter.activeCategory);
        if (_renderEpoch === epochC) updateCatalogInPlace(shell, state, cb);
        return;
      }

      // Card detail / edit / header click
      var cardAct = e.target.closest('[data-card-action]');
      if (cardAct) {
        var act = cardAct.getAttribute('data-card-action');
        var pid = cardAct.getAttribute('data-product-id');
        var prod = findById(products, pid);
        if (!prod) return;
        if (act === 'detail') {
          if (typeof cb.onSelectProduct === 'function') {
            cb.onSelectProduct(prod);
          } else if (SP.Drawer) {
            SP.Drawer.openProduct(prod, state, {});
          }
        } else if (act === 'edit') {
          if (typeof cb.onEditProduct === 'function') {
            cb.onEditProduct(prod);
          } else if (SP.Studio) {
            SP.Studio.open(prod, state, {});
          }
        }
        return;
      }

      var cardHead = e.target.closest('[data-card-open]');
      if (cardHead) {
        var headPid = cardHead.getAttribute('data-card-open');
        var headProd = findById(products, headPid);
        if (headProd) {
          if (typeof cb.onSelectProduct === 'function') cb.onSelectProduct(headProd);
          else if (SP.Drawer) SP.Drawer.openProduct(headProd, state, {});
        }
        return;
      }

      // Dock remove / clear / compare
      var dockRm = e.target.closest('[data-dock-remove]');
      if (dockRm) {
        var rmId = dockRm.getAttribute('data-dock-remove');
        _compareIds = _compareIds.filter(function (id) { return id !== rmId; });
        updateCatalogInPlace(shell, state, cb);
        return;
      }

      var dockAct = e.target.closest('[data-dock-action]');
      if (dockAct) {
        var dAct = dockAct.getAttribute('data-dock-action');
        if (dAct === 'clear') {
          _compareIds = [];
          updateCatalogInPlace(shell, state, cb);
        } else if (dAct === 'compare' && _compareIds.length >= 2) {
          _pendingCompareIds = _compareIds.slice(0, 4);
          _scrollToCustomCompare = true;
          if (typeof cb.onOpenCompareProducts === 'function') {
            cb.onOpenCompareProducts(_compareIds.slice(0, 4));
          }
        }
      }
    });
  }

  /* ============================================================================
     COMPARISONS VIEW (Section A: Matrices, Section B: Custom 2-4, Section C: Bundles)
     ============================================================================ */

  function ensureComparatorSlots(products, state) {
    if (state && Array.isArray(state.compareIds) && state.compareIds.length >= 2) {
      var sig = state.compareIds.slice(0, 4).join(',');
      if (sig !== _lastHandledStateCompareSig) {
        _pendingCompareIds = state.compareIds.slice(0, 4);
        _lastHandledStateCompareSig = sig;
      }
    }
    if (_pendingCompareIds && _pendingCompareIds.length >= 2) {
      _comparatorSlots = [
        _pendingCompareIds[0] || '',
        _pendingCompareIds[1] || '',
        _pendingCompareIds[2] || '',
        _pendingCompareIds[3] || ''
      ];
      _lastHandledStateCompareSig = _pendingCompareIds.slice(0, 4).join(',');
      _pendingCompareIds = null;
    }

    var validIds = {};
    for (var i = 0; i < products.length; i++) validIds[products[i].id] = true;

    for (var s = 0; s < 4; s++) {
      if (_comparatorSlots[s] && !validIds[_comparatorSlots[s]]) {
        _comparatorSlots[s] = '';
      }
    }

    if (_comparatorSlots.length < 4) {
      var defaults = ['sophos-endpoint', 'sophos-edr', 'sophos-xdr', 'sophos-mdr'];
      var fallback = products.map(function (p) { return p.id; });
      var picked = defaults.filter(function (id) { return !!validIds[id]; });
      if (picked.length < 2) picked = fallback.slice(0, 4);
      _comparatorSlots = [
        picked[0] || '',
        picked[1] || '',
        picked[2] || '',
        picked[3] || ''
      ];
    }
  }

  function getActiveMatrix(matrices) {
    if (!Array.isArray(matrices) || !matrices.length) return null;
    if (_activeMatrixId) {
      var found = findById(matrices, _activeMatrixId);
      if (found) return found;
    }
    _activeMatrixId = matrices[0].id;
    return matrices[0];
  }

  function buildMatricesSectionHtml(matrices) {
    if (!Array.isArray(matrices) || !matrices.length) {
      return '<div class="sp-compare-card"><p class="sp-drawer-muted">Chưa có bảng so sánh mẫu.</p></div>';
    }
    var active = getActiveMatrix(matrices);

    var tabsHtml = matrices.map(function (m, idx) {
      var shortLabel = m.title.split('—')[0].trim();
      return (
        '<button type="button" class="sp-matrix-tab' + (m.id === active.id ? ' is-active' : '') + '" data-matrix-id="' + esc(m.id) + '">' +
          '<span class="sp-matrix-tab-num">0' + (idx + 1) + '</span>' +
          '<span>' + esc(shortLabel) + '</span>' +
        '</button>'
      );
    }).join('');

    var cols = Array.isArray(active.columns) ? active.columns : [];
    var rows = Array.isArray(active.rows) ? active.rows : [];

    var thHtml = '<th class="sp-sticky-col">Tiêu chí so sánh</th>' + cols.map(function (c) {
      return '<th class="' + (c.highlight ? 'is-col-highlight' : '') + '">' + esc(c.label) + '</th>';
    }).join('');

    var bodyRowsHtml = rows.map(function (r) {
      var vals = r.values || {};
      return (
        '<tr>' +
          '<th scope="row" class="sp-sticky-col sp-criteria-cell">' + esc(r.criteria) + '</th>' +
          cols.map(function (c) {
            return '<td class="' + (c.highlight ? 'is-col-highlight' : '') + '">' + esc(vals[c.key] || '—') + '</td>';
          }).join('') +
        '</tr>'
      );
    }).join('');

    var takeawayHtml = '';
    if (active.partnerTakeaway) {
      takeawayHtml =
        '<div class="sp-partner-callout">' +
          '<span class="sp-partner-kit-pill">Lưu ý tư vấn</span>' +
          '<p>' + esc(active.partnerTakeaway) + '</p>' +
        '</div>';
    }

    return (
      '<section class="sp-compare-section">' +
        '<div class="sp-section-heading">' +
          '<div>' +
            '<span class="sp-section-eyebrow">PHẦN A • TÌNH HUỐNG TƯ VẤN PHỔ BIẾN</span>' +
            '<h2>Bảng So sánh Nhanh</h2>' +
          '</div>' +
        '</div>' +
        '<div class="sp-matrix-tabs" role="tablist">' + tabsHtml + '</div>' +
        '<div class="sp-compare-card">' +
          '<div class="sp-matrix-header">' +
            '<h3>' + esc(active.title) + '</h3>' +
            (active.subtitle ? '<p>' + esc(active.subtitle) + '</p>' : '') +
          '</div>' +
          '<div class="sp-table-scroll">' +
            '<table class="sp-compare-table">' +
              '<thead><tr>' + thHtml + '</tr></thead>' +
              '<tbody>' + bodyRowsHtml + '</tbody>' +
            '</table>' +
          '</div>' +
          takeawayHtml +
        '</div>' +
      '</section>'
    );
  }

  function buildCustomComparatorHtml(products, categories, useCases) {
    ensureComparatorSlots(products, null);

    var selectedProds = [];
    for (var s = 0; s < 4; s++) {
      if (_comparatorSlots[s]) {
        var found = findById(products, _comparatorSlots[s]);
        if (found) selectedProds.push(found);
      }
    }

    var slotSelectorsHtml = '';
    for (var idx = 0; idx < 4; idx++) {
      var curId = _comparatorSlots[idx] || '';
      var isOptional = idx >= 2;
      var opts = isOptional ? '<option value="">— Thêm sản phẩm #' + (idx + 1) + ' —</option>' : '<option value="">— Chọn sản phẩm —</option>';
      for (var p = 0; p < products.length; p++) {
        var pr = products[p];
        opts += '<option value="' + esc(pr.id) + '"' + (pr.id === curId ? ' selected' : '') + '>' + esc(pr.fullName || pr.name) + '</option>';
      }
      slotSelectorsHtml +=
        '<div class="sp-slot-picker">' +
          '<label>Cột ' + (idx + 1) + (isOptional ? ' (Tùy chọn)' : '') + '</label>' +
          '<div class="sp-slot-select-wrap">' +
            '<select class="sp-select sp-slot-select" data-slot-index="' + idx + '">' + opts + '</select>' +
            (isOptional && curId
              ? '<button type="button" class="sp-slot-clear" data-clear-slot="' + idx + '" title="Bỏ cột này">✕</button>'
              : '') +
          '</div>' +
        '</div>';
    }

    var presetsHtml =
      '<div class="sp-preset-bar">' +
        '<span class="sp-preset-label">Gợi ý nhanh:</span>' +
        '<button type="button" class="sp-preset-btn" data-preset="sophos-endpoint,sophos-edr,sophos-xdr,sophos-mdr">Endpoint → EDR → XDR → MDR</button>' +
        '<button type="button" class="sp-preset-btn" data-preset="sophos-firewall,sophos-workspace-protection,sophos-ai-defense">Firewall vs Workspace vs AI Defense</button>' +
        '<button type="button" class="sp-preset-btn" data-preset="sophos-managed-risk,sophos-ciso-advantage,sophos-next-gen-siem">Managed Risk vs CISO vs SIEM</button>' +
      '</div>';

    var tableHtml = '';
    if (selectedProds.length < 2) {
      tableHtml = '<p class="sp-drawer-muted sp-comparator-hint">Vui lòng chọn ít nhất 2 sản phẩm ở trên để so sánh song song.</p>';
    } else {
      var headerCells = '<th class="sp-sticky-col">Hạng mục so sánh</th>' + selectedProds.map(function (sp) {
        var cat = findById(categories, sp.category);
        var catColor = getCategoryColor(cat || sp.category);
        return (
          '<th>' +
            '<button type="button" class="sp-comp-prod-head" data-open-product="' + esc(sp.id) + '" style="--cat-color:' + esc(catColor) + '">' +
              '<span class="sp-comp-prod-icon">' + renderIconSafe(sp.iconKey, 20) + '</span>' +
              '<span class="sp-comp-prod-meta">' +
                '<span class="sp-comp-prod-name">' + esc(sp.fullName || sp.name) + '</span>' +
                (sp.poweredBy ? '<span class="sp-comp-prod-powered">' + esc(sp.poweredBy) + '</span>' : '') +
              '</span>' +
            '</button>' +
          '</th>'
        );
      }).join('');

      function rowOf(label, fn, extraClass) {
        return (
          '<tr class="' + (extraClass || '') + '">' +
            '<th scope="row" class="sp-sticky-col sp-criteria-cell">' + esc(label) + '</th>' +
            selectedProds.map(function (sp) { return '<td>' + fn(sp) + '</td>'; }).join('') +
          '</tr>'
        );
      }

      var rowsHtml = '';
      rowsHtml += rowOf('Phân loại', function (sp) {
        var cat = findById(categories, sp.category);
        var catColor = getCategoryColor(cat || sp.category);
        return (
          '<span class="sp-cat-badge" style="--cat-color:' + esc(catColor) + '"><span class="sp-cat-dot"></span>' + esc((cat && cat.name) || sp.category) + '</span>' +
          (sp.productType ? '<div class="sp-comp-sub">' + esc(sp.productType) + '</div>' : '')
        );
      });

      rowsHtml += rowOf('Định vị & Giá trị', function (sp) {
        var pos = sp.positioning || {};
        return (
          (pos.headline ? '<div class="sp-comp-quote">“' + esc(pos.headline) + '”</div>' : '') +
          '<div class="sp-comp-text">' + esc(sp.shortSummary || '') + '</div>'
        );
      });

      rowsHtml += rowOf('Kiến trúc & Khách hàng mục tiêu', function (sp) {
        var pos = sp.positioning || {};
        return (
          '<div class="sp-comp-kv"><strong>Vị trí:</strong> ' + esc(pos.whereItFits || '—') + '</div>' +
          '<div class="sp-comp-kv"><strong>Phù hợp nhất:</strong> ' + esc(pos.idealCustomer || '—') + '</div>'
        );
      });

      rowsHtml += rowOf('Triển khai', function (sp) {
        var deps = Array.isArray(sp.deploymentModels) ? sp.deploymentModels : [];
        return deps.length
          ? '<div class="sp-tag-row">' + deps.map(function (d) { return '<span class="sp-tag sp-tag-deploy">' + esc(d) + '</span>'; }).join('') + '</div>'
          : '—';
      });

      rowsHtml += rowOf('Phân khúc', function (sp) {
        var segs = Array.isArray(sp.targetSegments) ? sp.targetSegments : [];
        return segs.length
          ? '<div class="sp-tag-row">' + segs.map(function (sg) { return '<span class="sp-tag sp-tag-segment">' + esc(sg) + '</span>'; }).join('') + '</div>'
          : '—';
      });

      rowsHtml += rowOf('Use Cases thực tế', function (sp) {
        var specific = Array.isArray(sp.productUseCases) ? sp.productUseCases : [];
        if (specific.length > 0) {
          return '<ul class="sp-comp-list">' + specific.map(function (item) {
            return '<li>' + esc(item.title || '') + '</li>';
          }).join('') + '</ul>';
        }
        var ucs = Array.isArray(sp.useCases) ? sp.useCases : [];
        return ucs.length
          ? '<ul class="sp-comp-list">' + ucs.map(function (uid) {
              var uc = findById(useCases, uid);
              return '<li>' + esc((uc && (uc.shortName || uc.name)) || uid) + '</li>';
            }).join('') + '</ul>'
          : '—';
      });

      rowsHtml += rowOf('Điểm mạnh cốt lõi', function (sp) {
        var strs = Array.isArray(sp.strengths) ? sp.strengths : [];
        return strs.length
          ? '<ul class="sp-comp-list">' + strs.map(function (st) { return '<li>' + esc(st) + '</li>'; }).join('') + '</ul>'
          : '—';
      });

      rowsHtml += rowOf('Phối hợp hệ sinh thái', function (sp) {
        var prereqs = Array.isArray(sp.requiresBefore) ? sp.requiresBefore : [];
        var links = (Array.isArray(sp.synchronizedWith) ? sp.synchronizedWith : []).filter(function (id) {
          return prereqs.indexOf(id) === -1;
        });
        var prereqChips = prereqs.map(function (id) {
          var t = findById(products, id);
          if (!t) return '';
          return '<button type="button" class="sp-mini-chip sp-mini-chip-prereq" data-open-product="' + esc(t.id) + '">' + esc(t.fullName || t.name) + '</button>';
        }).join('');
        var relatedChips = links.map(function (id) {
          var t = findById(products, id);
          if (!t) return '';
          return '<button type="button" class="sp-mini-chip" data-open-product="' + esc(t.id) + '">' + esc(t.fullName || t.name) + '</button>';
        }).join('');
        var outHtml =
          (prereqChips ? '<div class="sp-comp-chip-group"><span class="sp-comp-chip-label is-prereq">Cần có trước:</span><div class="sp-mini-chip-row">' + prereqChips + '</div></div>' : '') +
          (relatedChips ? '<div class="sp-comp-chip-group"><span class="sp-comp-chip-label">Liên quan:</span><div class="sp-mini-chip-row">' + relatedChips + '</div></div>' : '') +
          (sp.syncStory ? '<div class="sp-comp-sub">' + esc(sp.syncStory) + '</div>' : '');
        return outHtml || '—';
      });

      rowsHtml += rowOf('Cấp phép & Điều kiện (Licensing)', function (sp) {
        var lic = sp.licensing && typeof sp.licensing === 'object' ? sp.licensing : null;
        var pk = sp.partnerKit || {};
        if (lic) {
          var meta = classifyLicensingModel(lic);
          var pkgs = Array.isArray(lic.packages) ? lic.packages : [];
          return (
            '<div class="sp-comp-lic-head"><span class="sp-lic-model-badge ' + meta.cls + '">' + esc(lic.model || meta.shortLabel) + '</span></div>' +
            (pkgs.length ? '<ul class="sp-comp-list">' + pkgs.map(function (pkItem) { return '<li>' + esc(pkItem) + '</li>'; }).join('') + '</ul>' : '') +
            (lic.prerequisites ? '<div class="sp-comp-kv"><strong>Điều kiện:</strong> ' + esc(lic.prerequisites) + '</div>' : '') +
            (lic.metric ? '<div class="sp-comp-kv"><strong>Tính phí:</strong> ' + esc(lic.metric) + '</div>' : '')
          );
        }
        return pk.licensingNote ? '<div class="sp-comp-kv">' + esc(pk.licensingNote) + '</div>' : '—';
      }, 'is-licensing-row');

      rowsHtml += rowOf('Gợi ý kết hợp & mở rộng', function (sp) {
        var pk = sp.partnerKit || {};
        var cs = Array.isArray(pk.crossSellUpsell) ? pk.crossSellUpsell : [];
        return cs.length
          ? '<ul class="sp-comp-list">' + cs.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>'
          : '—';
      }, 'is-partner-row');

      tableHtml =
        '<div class="sp-table-scroll">' +
          '<table class="sp-compare-table sp-custom-compare-table">' +
            '<thead><tr>' + headerCells + '</tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>';
    }

    return (
      '<section class="sp-compare-section" id="sp-compare-custom-section">' +
        '<div class="sp-section-heading">' +
          '<div>' +
            '<span class="sp-section-eyebrow">PHẦN B • ĐỐI CHIẾU TRỰC TIẾP 2 – 4 SẢN PHẨM</span>' +
            '<h2>So sánh Tùy chọn</h2>' +
          '</div>' +
        '</div>' +
        '<div class="sp-compare-card">' +
          presetsHtml +
          '<div class="sp-slots-grid">' + slotSelectorsHtml + '</div>' +
          tableHtml +
        '</div>' +
      '</section>'
    );
  }

  function buildBundlesSectionHtml(bundles, products, categories) {
    if (!Array.isArray(bundles) || !bundles.length) return '';

    var cardsHtml = bundles.map(function (b) {
      var prodIds = Array.isArray(b.productIds) ? b.productIds : [];
      var stackHtml = prodIds.map(function (pid) {
        var prod = findById(products, pid);
        if (!prod) return '';
        var cat = findById(categories, prod.category);
        var catColor = getCategoryColor(cat || prod.category);
        return (
          '<button type="button" class="sp-bundle-prod-chip" data-open-product="' + esc(prod.id) + '" style="--chip-accent:' + esc(catColor) + '">' +
            '<span class="sp-bundle-chip-icon">' + renderIconSafe(prod.iconKey, 16) + '</span>' +
            '<span>' + esc(prod.fullName || prod.name) + '</span>' +
            '<span class="sp-bundle-chip-arrow" aria-hidden="true">↗</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<article class="sp-bundle-card">' +
          '<div class="sp-bundle-top">' +
            '<span class="sp-bundle-audience">' + esc(b.targetAudience || '') + '</span>' +
            '<h3 class="sp-bundle-title">' + esc(b.title) + '</h3>' +
            '<p class="sp-bundle-problem">' + esc(b.problemSolved || '') + '</p>' +
          '</div>' +

          '<div class="sp-bundle-stack">' +
            '<div class="sp-bundle-label">Kiến trúc sản phẩm khuyến nghị (nhấn để xem chi tiết):</div>' +
            '<div class="sp-bundle-chips">' + stackHtml + '</div>' +
          '</div>' +

          (b.synergyHighlight
            ? '<div class="sp-bundle-synergy">' +
                '<strong>Synchronized Security™:</strong> ' + esc(b.synergyHighlight) +
              '</div>'
            : '') +

          (b.partnerTip
            ? '<div class="sp-partner-callout is-compact">' +
                '<span class="sp-partner-kit-pill">Gợi ý triển khai</span>' +
                '<p>' + esc(b.partnerTip) + '</p>' +
              '</div>'
            : '') +

          '<div class="sp-bundle-footer">' +
            '<button type="button" class="sp-btn sp-btn-ghost sp-btn-sm" data-compare-bundle="' + esc(prodIds.slice(0, 4).join(',')) + '">' +
              'So sánh các sản phẩm trong gói ↑' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<section class="sp-compare-section">' +
        '<div class="sp-section-heading">' +
          '<div>' +
            '<span class="sp-section-eyebrow">PHẦN C • KIẾN TRÚC THAM CHIẾU THEO MÔ HÌNH DOANH NGHIỆP</span>' +
            '<h2>Gói Giải pháp Gợi ý</h2>' +
          '</div>' +
        '</div>' +
        '<div class="sp-bundles-grid">' + cardsHtml + '</div>' +
      '</section>'
    );
  }

  function bindComparisonsEvents(shell) {
    shell.addEventListener('change', function (e) {
      var sel = e.target.closest('.sp-slot-select');
      if (!sel) return;
      var idx = parseInt(sel.getAttribute('data-slot-index'), 10);
      if (isNaN(idx) || idx < 0 || idx > 3) return;
      _comparatorSlots[idx] = sel.value || '';
      Catalog.renderComparisons(shell.parentNode, shell._spState, shell._spCallbacks);
    });

    shell.addEventListener('click', function (e) {
      var state = shell._spState || {};
      var cb = shell._spCallbacks || {};

      var tabBtn = e.target.closest('[data-matrix-id]');
      if (tabBtn) {
        _activeMatrixId = tabBtn.getAttribute('data-matrix-id');
        Catalog.renderComparisons(shell.parentNode, state, cb);
        return;
      }

      var clearBtn = e.target.closest('[data-clear-slot]');
      if (clearBtn) {
        var cIdx = parseInt(clearBtn.getAttribute('data-clear-slot'), 10);
        if (!isNaN(cIdx) && cIdx >= 2 && cIdx <= 3) {
          _comparatorSlots[cIdx] = '';
          Catalog.renderComparisons(shell.parentNode, state, cb);
        }
        return;
      }

      var presetBtn = e.target.closest('[data-preset]');
      if (presetBtn) {
        var ids = (presetBtn.getAttribute('data-preset') || '').split(',').filter(Boolean);
        _comparatorSlots = [ids[0] || '', ids[1] || '', ids[2] || '', ids[3] || ''];
        Catalog.renderComparisons(shell.parentNode, state, cb);
        return;
      }

      var bundleBtn = e.target.closest('[data-compare-bundle]');
      if (bundleBtn) {
        var bIds = (bundleBtn.getAttribute('data-compare-bundle') || '').split(',').filter(Boolean);
        _comparatorSlots = [bIds[0] || '', bIds[1] || '', bIds[2] || '', bIds[3] || ''];
        _scrollToCustomCompare = true;
        Catalog.renderComparisons(shell.parentNode, state, cb);
        return;
      }

      var prodBtn = e.target.closest('[data-open-product]');
      if (prodBtn) {
        var pid = prodBtn.getAttribute('data-open-product');
        if (!pid) return;
        if (typeof cb.onSelectProduct === 'function') {
          cb.onSelectProduct(pid);
        } else if (SP.Drawer) {
          SP.Drawer.openProduct(pid, state, {});
        }
      }
    });
  }

  var Catalog = {
    renderCatalog: function (containerEl, state, callbacks) {
      if (!containerEl) return;
      _renderEpoch++;
      state = state || {};
      callbacks = callbacks || {};
      syncFilterFromState(state);

      var products = getProducts(state);
      var categories = getCategories(state);

      var existingShell = containerEl.querySelector('.sp-catalog-shell');
      if (existingShell) {
        updateCatalogInPlace(existingShell, state, callbacks);
        return;
      }

      var filterParts = buildCatalogFilterHtml(products, categories);

      containerEl.innerHTML =
        '<div class="sp-catalog-shell">' +
          '<section class="sp-catalog-toolbar" aria-label="Tìm kiếm và bộ lọc giải pháp">' +
            '<div class="sp-toolbar-top">' +
              '<div class="sp-search-wrap">' +
                '<span class="sp-search-icon" aria-hidden="true">' +
                  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>' +
                '</span>' +
                '<input type="search" class="sp-catalog-search" value="' + esc(_localFilter.searchQuery) + '" placeholder="Tìm kiếm giải pháp, tính năng, bài toán (vd: ransomware, AI, ZTNA, SIEM)..." aria-label="Tìm kiếm sản phẩm Sophos">' +
                '<button type="button" class="sp-search-clear" style="display:' + (_localFilter.searchQuery ? 'inline-flex' : 'none') + '" aria-label="Xóa tìm kiếm">✕</button>' +
              '</div>' +
              '<button type="button" class="sp-btn sp-btn-primary" data-catalog-action="add-new">' +
                '<span>+ Thêm sản phẩm mới</span>' +
              '</button>' +
            '</div>' +

            '<div class="sp-filter-row">' +
              '<div class="sp-filter-label">Danh mục:</div>' +
              '<div class="sp-filter-pills" data-role="cat-pills">' + filterParts.catPillsHtml + '</div>' +
              '<div class="sp-filter-reset-wrap" data-role="filter-reset-wrap" style="display:' + (filterParts.hasAnyFilter ? 'inline-flex' : 'none') + '">' +
                '<button type="button" class="sp-btn sp-btn-ghost sp-btn-sm" data-catalog-action="reset-filters">Xóa bộ lọc</button>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<div class="sp-catalog-stats" data-role="catalog-stats" aria-live="polite"></div>' +
          '<section data-role="catalog-grid-slot" aria-label="Danh sách sản phẩm Sophos"></section>' +
          '<div data-role="compare-dock-slot"></div>' +
        '</div>';

      var shell = containerEl.querySelector('.sp-catalog-shell');
      bindCatalogEvents(shell);
      updateCatalogInPlace(shell, state, callbacks);
    },

    renderComparisons: function (containerEl, state, callbacks) {
      if (!containerEl) return;
      state = state || {};
      callbacks = callbacks || {};

      var products = getProducts(state);
      var categories = getCategories(state);
      var useCases = getUseCases(state);
      var comparisons = getComparisons(state);

      ensureComparatorSlots(products, state);

      var html =
        '<div class="sp-compare-shell">' +
          buildMatricesSectionHtml(comparisons.matrices || []) +
          buildCustomComparatorHtml(products, categories, useCases) +
          buildBundlesSectionHtml(comparisons.bundles || [], products, categories) +
        '</div>';

      containerEl.innerHTML = html;
      var shell = containerEl.querySelector('.sp-compare-shell');
      shell._spState = state;
      shell._spCallbacks = callbacks;
      bindComparisonsEvents(shell);

      if (_scrollToCustomCompare) {
        _scrollToCustomCompare = false;
        var customEl = containerEl.querySelector('#sp-compare-custom-section');
        if (customEl && typeof customEl.scrollIntoView === 'function') {
          customEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },

    setCompareSelection: function (ids) {
      _compareIds = Array.isArray(ids) ? ids.slice(0, 4) : [];
      _pendingCompareIds = _compareIds.slice();
    }
  };

  SP.Catalog = Catalog;
})(window.SP);
