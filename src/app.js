window.SP = window.SP || {};

(function () {
  'use strict';

  var STORAGE_PRODUCTS_KEY = 'sp_portfolio_products_v1';
  var STORAGE_OVERRIDE_SIG_KEY = 'sp_portfolio_override_sig_v1';
  var STORAGE_WHEEL_VIEW_KEY = 'sp_portfolio_wheel_view_v1';

  var appState = {
    products: [],
    coreLayers: [],
    categories: [],
    useCases: [],
    segments: [],
    comparisons: { matrices: [], bundles: [] },
    activeTab: 'wheel',
    wheelViewMode: 'detail',
    activeCategory: null,
    activeUseCase: null,
    activeSegment: null,
    searchQuery: '',
    selectedId: null,
    selectedLayerId: null,
    compareIds: [],
    isPresentation: false
  };

  function cloneData(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function mergeDefaultSeed() {
    var right = Array.isArray(window.SP.PRODUCTS_RIGHT) ? window.SP.PRODUCTS_RIGHT : [];
    var left = Array.isArray(window.SP.PRODUCTS_LEFT) ? window.SP.PRODUCTS_LEFT : [];
    return right.concat(left).map(cloneData).sort(function (a, b) {
      return (Number(a.wheelOrder) || 0) - (Number(b.wheelOrder) || 0);
    });
  }

  function computeSeedSignature(products) {
    if (!Array.isArray(products)) return '';
    return products.map(function (p) {
      return (p.id || '') + ':' + (p.fullName || p.name || '') + ':' + (p.wheelOrder != null ? p.wheelOrder : '');
    }).join('|');
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage quota or private-mode restrictions
    }
  }

  function safeStorageRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      // Ignore storage errors
    }
  }

  function loadInitialProducts() {
    var overrideObj = window.SP_SEED_OVERRIDE;
    var hasOverrideProducts = Boolean(
      overrideObj &&
      Array.isArray(overrideObj.products) &&
      overrideObj.products.length > 0
    );

    var overrideProducts = hasOverrideProducts ? overrideObj.products.map(cloneData) : null;
    var overrideSig = hasOverrideProducts ? computeSeedSignature(overrideProducts) : '';
    var savedSig = safeStorageGet(STORAGE_OVERRIDE_SIG_KEY) || '';
    var savedRaw = safeStorageGet(STORAGE_PRODUCTS_KEY);

    if (hasOverrideProducts && overrideSig !== savedSig) {
      safeStorageSet(STORAGE_OVERRIDE_SIG_KEY, overrideSig);
      safeStorageSet(STORAGE_PRODUCTS_KEY, JSON.stringify(overrideProducts));
      return overrideProducts.sort(function (a, b) {
        return (Number(a.wheelOrder) || 0) - (Number(b.wheelOrder) || 0);
      });
    }

    if (savedRaw) {
      try {
        var parsed = JSON.parse(savedRaw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.sort(function (a, b) {
            return (Number(a.wheelOrder) || 0) - (Number(b.wheelOrder) || 0);
          });
        }
      } catch (e) {
        // Fall through to seed
      }
    }

    if (hasOverrideProducts) {
      return overrideProducts.sort(function (a, b) {
        return (Number(a.wheelOrder) || 0) - (Number(b.wheelOrder) || 0);
      });
    }

    return mergeDefaultSeed();
  }

  function persistProducts() {
    safeStorageSet(STORAGE_PRODUCTS_KEY, JSON.stringify(appState.products));
  }

  function showToast(message, type) {
    var root = document.getElementById('sp-toast-root');
    if (!root) return;

    var toast = document.createElement('div');
    toast.className = 'sp-toast sp-toast--' + (type || 'info');

    var dot = document.createElement('span');
    dot.className = 'sp-toast-dot';

    var msg = document.createElement('div');
    msg.className = 'sp-toast-msg';
    msg.textContent = message;

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'sp-toast-close';
    closeBtn.setAttribute('aria-label', 'Đóng thông báo');
    closeBtn.textContent = '×';

    var removed = false;
    function dismiss() {
      if (removed) return;
      removed = true;
      toast.classList.add('is-leaving');
      window.setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 200);
    }

    closeBtn.addEventListener('click', dismiss);

    toast.appendChild(dot);
    toast.appendChild(msg);
    toast.appendChild(closeBtn);
    root.appendChild(toast);

    window.setTimeout(dismiss, 4200);
  }

  window.SP.showToast = showToast;

  function resolveProduct(productOrId) {
    if (!productOrId) return null;
    if (typeof productOrId === 'object' && productOrId.id) {
      return findProductById(productOrId.id) || productOrId;
    }
    if (typeof productOrId === 'string') {
      return findProductById(productOrId);
    }
    return null;
  }

  function findProductById(id) {
    for (var i = 0; i < appState.products.length; i++) {
      if (appState.products[i].id === id) return appState.products[i];
    }
    return null;
  }

  function resolveCoreLayer(layerOrId) {
    if (!layerOrId) return null;
    if (typeof layerOrId === 'object' && layerOrId.id) return layerOrId;
    for (var i = 0; i < appState.coreLayers.length; i++) {
      if (appState.coreLayers[i].id === layerOrId) return appState.coreLayers[i];
    }
    return null;
  }

  function getComponentStateSnapshot() {
    return {
      products: appState.products,
      coreLayers: appState.coreLayers,
      categories: appState.categories,
      useCases: appState.useCases,
      segments: appState.segments,
      comparisons: appState.comparisons,
      activeTab: appState.activeTab,
      wheelViewMode: appState.wheelViewMode,
      activeCategory: appState.activeCategory,
      activeUseCase: appState.activeUseCase,
      activeSegment: appState.activeSegment,
      searchQuery: appState.searchQuery,
      selectedId: appState.selectedId,
      selectedLayerId: appState.selectedLayerId,
      compareIds: appState.compareIds
    };
  }

  function buildDrawerCallbacks() {
    return {
      onSelectProduct: function (productOrId) {
        openProductDrawer(productOrId);
      },
      onSelectCoreLayer: function (layerOrId) {
        openCoreLayerDrawer(layerOrId);
      },
      onEditProduct: function (productOrId) {
        var prod = resolveProduct(productOrId);
        if (window.SP.Drawer && typeof window.SP.Drawer.close === 'function') {
          window.SP.Drawer.close();
        }
        openStudioModal(prod);
      },
      onClose: function () {
        appState.selectedId = null;
        appState.selectedLayerId = null;
        if (appState.activeTab === 'network3d') return;
        renderActiveView();
      }
    };
  }

  function openProductDrawer(productOrId) {
    var prod = resolveProduct(productOrId);
    if (!prod) return;
    appState.selectedId = prod.id;
    appState.selectedLayerId = null;

    if (appState.activeTab === 'wheel') {
      if (window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) {
        window.SP.Drawer.close();
      }
      renderActiveView();
      return;
    }

    if (window.SP.Drawer && typeof window.SP.Drawer.openProduct === 'function') {
      window.SP.Drawer.openProduct(prod, getComponentStateSnapshot(), buildDrawerCallbacks());
    }
  }

  function openCoreLayerDrawer(layerOrId) {
    var layer = resolveCoreLayer(layerOrId);
    if (!layer) return;
    appState.selectedLayerId = layer.id;
    appState.selectedId = null;

    if (appState.activeTab === 'wheel') {
      if (window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) {
        window.SP.Drawer.close();
      }
      renderActiveView();
      return;
    }

    if (window.SP.Drawer && typeof window.SP.Drawer.openCoreLayer === 'function') {
      window.SP.Drawer.openCoreLayer(layer, getComponentStateSnapshot(), buildDrawerCallbacks());
    }
  }

  function clearWheelSelection() {
    appState.selectedId = null;
    appState.selectedLayerId = null;
    renderActiveView();
  }

  function setWheelViewMode(mode) {
    if (mode !== 'detail' && mode !== 'presentation') return;
    appState.wheelViewMode = mode;
    safeStorageSet(STORAGE_WHEEL_VIEW_KEY, mode);
    if (mode === 'presentation') {
      appState.selectedId = null;
      appState.selectedLayerId = null;
    }
    if (window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) {
      window.SP.Drawer.close();
    }
    renderActiveView();
  }

  function openFullDetailFromWheel(itemOrId, kind) {
    appState.selectedId = null;
    appState.selectedLayerId = null;
    renderActiveView();

    var drawerCallbacks = {
      onSelectProduct: function (pidOrObj) {
        var nextProd = resolveProduct(pidOrObj);
        if (nextProd && window.SP.Drawer && typeof window.SP.Drawer.openProduct === 'function') {
          window.SP.Drawer.openProduct(nextProd, getComponentStateSnapshot(), drawerCallbacks);
        }
      },
      onSelectCoreLayer: function (lidOrObj) {
        var nextLayer = resolveCoreLayer(lidOrObj);
        if (nextLayer && window.SP.Drawer && typeof window.SP.Drawer.openCoreLayer === 'function') {
          window.SP.Drawer.openCoreLayer(nextLayer, getComponentStateSnapshot(), drawerCallbacks);
        }
      },
      onEditProduct: function (productOrId) {
        var editProd = resolveProduct(productOrId);
        if (window.SP.Drawer && typeof window.SP.Drawer.close === 'function') {
          window.SP.Drawer.close();
        }
        openStudioModal(editProd);
      },
      onClose: function () {
        appState.selectedId = null;
        appState.selectedLayerId = null;
      }
    };

    if (kind === 'layer') {
      var layer = resolveCoreLayer(itemOrId);
      if (layer && window.SP.Drawer && typeof window.SP.Drawer.openCoreLayer === 'function') {
        window.SP.Drawer.openCoreLayer(layer, getComponentStateSnapshot(), drawerCallbacks);
      }
      return;
    }

    var prod = resolveProduct(itemOrId);
    if (prod && window.SP.Drawer && typeof window.SP.Drawer.openProduct === 'function') {
      window.SP.Drawer.openProduct(prod, getComponentStateSnapshot(), drawerCallbacks);
    }
  }

  function refreshOpenDrawerIfNeeded() {
    if (!window.SP.Drawer) return;
    var isOpen = typeof window.SP.Drawer.isOpen === 'function'
      ? window.SP.Drawer.isOpen()
      : false;
    if (!isOpen) return;

    if (typeof window.SP.Drawer.refresh === 'function') {
      window.SP.Drawer.refresh(getComponentStateSnapshot());
      return;
    }

    if (appState.selectedId) {
      var prod = findProductById(appState.selectedId);
      if (prod && typeof window.SP.Drawer.openProduct === 'function') {
        window.SP.Drawer.openProduct(prod, getComponentStateSnapshot(), buildDrawerCallbacks());
      }
    } else if (appState.selectedLayerId) {
      var layer = resolveCoreLayer(appState.selectedLayerId);
      if (layer && typeof window.SP.Drawer.openCoreLayer === 'function') {
        window.SP.Drawer.openCoreLayer(layer, getComponentStateSnapshot(), buildDrawerCallbacks());
      }
    }
  }

  function openStudioModal(productOrNull) {
    if (!window.SP.Studio || typeof window.SP.Studio.open !== 'function') {
      showToast('Chức năng Quản lý Sản phẩm chưa sẵn sàng.', 'warning');
      return;
    }

    window.SP.Studio.open(productOrNull || null, getComponentStateSnapshot(), {
      onSaveProduct: function (productObj) {
        if (!productObj || !productObj.id) return;
        var idx = -1;
        for (var i = 0; i < appState.products.length; i++) {
          if (appState.products[i].id === productObj.id) {
            idx = i;
            break;
          }
        }
        var isNew = idx === -1;
        if (isNew) {
          appState.products.push(cloneData(productObj));
        } else {
          appState.products[idx] = cloneData(productObj);
        }
        appState.products.sort(function (a, b) {
          return (Number(a.wheelOrder) || 0) - (Number(b.wheelOrder) || 0);
        });
        persistProducts();
        renderAll();
        refreshOpenDrawerIfNeeded();
        showToast(
          isNew
            ? 'Đã thêm sản phẩm "' + (productObj.fullName || productObj.name) + '" vào hệ sinh thái.'
            : 'Đã cập nhật thông tin "' + (productObj.fullName || productObj.name) + '".',
          'success'
        );
      },
      onDeleteProduct: function (productId) {
        var target = findProductById(productId);
        appState.products = appState.products.filter(function (p) {
          return p.id !== productId;
        });
        appState.compareIds = appState.compareIds.filter(function (id) {
          return id !== productId;
        });
        if (appState.selectedId === productId) {
          appState.selectedId = null;
          if (window.SP.Drawer && typeof window.SP.Drawer.close === 'function') {
            window.SP.Drawer.close();
          }
        }
        persistProducts();
        renderAll();
        showToast(
          'Đã xóa sản phẩm' + (target ? ' "' + (target.fullName || target.name) + '"' : '') + '.',
          'info'
        );
      },
      onImportProducts: function (productsArray) {
        if (!Array.isArray(productsArray) || productsArray.length === 0) {
          showToast('Tệp JSON không hợp lệ hoặc không có dữ liệu sản phẩm.', 'error');
          return;
        }
        appState.products = productsArray.map(cloneData).sort(function (a, b) {
          return (Number(a.wheelOrder) || 0) - (Number(b.wheelOrder) || 0);
        });
        appState.selectedId = null;
        appState.selectedLayerId = null;
        persistProducts();
        renderAll();
        showToast('Đã nhập thành công ' + appState.products.length + ' sản phẩm Sophos.', 'success');
      },
      onResetDefaults: function () {
        appState.products = mergeDefaultSeed();
        appState.selectedId = null;
        appState.selectedLayerId = null;
        appState.compareIds = [];
        safeStorageRemove(STORAGE_PRODUCTS_KEY);
        safeStorageRemove(STORAGE_OVERRIDE_SIG_KEY);
        renderAll();
        showToast('Đã khôi phục 16 sản phẩm Sophos Fusion mặc định.', 'success');
      },
      onToast: showToast
    });
  }

  var VALID_TABS = { wheel: true, catalog: true, comparisons: true, network3d: true };
  var isApplyingHash = false;

  function parseLocationHash(rawHash) {
    var hashStr = '';
    if (typeof rawHash === 'string') {
      hashStr = rawHash;
    } else {
      try {
        if (typeof window !== 'undefined' && window.location && typeof window.location.hash === 'string') {
          hashStr = window.location.hash;
        }
      } catch (e) {
        hashStr = '';
      }
    }
    var cleaned = String(hashStr || '').replace(/^#/, '').replace(/^\?/, '').trim();
    if (!cleaned) return {};
    var out = {};
    var parts = cleaned.split('&');
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i];
      if (!seg) continue;
      var eqIdx = seg.indexOf('=');
      if (eqIdx === -1) continue;
      var k = seg.slice(0, eqIdx);
      var v = seg.slice(eqIdx + 1);
      try {
        k = decodeURIComponent(k);
        v = decodeURIComponent(v);
      } catch (e) {
        // Keep raw tokens on malformed percent-encoding
      }
      if (k === 'tab' || k === 'model' || k === 'sim' || k === 'step' || k === 'node') {
        out[k] = v;
      }
    }
    return out;
  }

  function buildTabHash(tab, routeParams) {
    if (tab !== 'network3d') {
      return '#tab=' + encodeURIComponent(tab);
    }
    var p = routeParams;
    if (!p && window.SP.Network3D && typeof window.SP.Network3D.getRouteParams === 'function') {
      p = window.SP.Network3D.getRouteParams();
    }
    p = p || {};
    var parts = ['tab=network3d'];
    if (p.model) parts.push('model=' + encodeURIComponent(p.model));
    if (p.sim) parts.push('sim=' + encodeURIComponent(p.sim));
    if (p.step) parts.push('step=' + encodeURIComponent(p.step));
    if (p.node) parts.push('node=' + encodeURIComponent(p.node));
    return '#' + parts.join('&');
  }

  function syncUrlHash(routeParams) {
    if (isApplyingHash) return;
    try {
      if (typeof window === 'undefined' || !window.location || !window.history || typeof window.history.replaceState !== 'function') {
        return;
      }
      var nextHash = buildTabHash(appState.activeTab, routeParams);
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    } catch (e) {
      // Ignore restricted history API errors (e.g., sandboxed iframes / headless JXA)
    }
  }

  function applyHashRoute(rawHash) {
    var params = parseLocationHash(rawHash);
    var targetTab = VALID_TABS[params.tab]
      ? params.tab
      : (params.model ? 'network3d' : null);
    if (!targetTab) return;

    isApplyingHash = true;
    try {
      if (targetTab !== appState.activeTab) {
        if (targetTab === 'network3d' && window.SP.Network3D && typeof window.SP.Network3D.applyRouteParams === 'function') {
          window.SP.Network3D.applyRouteParams(params);
        }
        setActiveTab(targetTab);
      } else if (targetTab === 'network3d' && window.SP.Network3D && typeof window.SP.Network3D.applyRouteParams === 'function') {
        window.SP.Network3D.applyRouteParams(params);
      }
    } finally {
      isApplyingHash = false;
    }
  }

  function setActiveTab(tab) {
    if (!VALID_TABS[tab]) return;
    if (tab === 'wheel' && window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) {
      window.SP.Drawer.close();
    }
    if (appState.activeTab === 'network3d' && tab !== 'network3d') {
      if (window.SP.Network3D && typeof window.SP.Network3D.unmount === 'function') {
        window.SP.Network3D.unmount();
      }
    }
    appState.activeTab = tab;
    renderHeader();
    renderActiveView();
    syncUrlHash();
  }

  function togglePresentationMode(forceState) {
    var next = typeof forceState === 'boolean' ? forceState : !appState.isPresentation;
    appState.isPresentation = next;

    if (next) {
      document.body.classList.add('sp-presentation-mode');
      var docEl = document.documentElement;
      if (docEl && docEl.requestFullscreen && !document.fullscreenElement) {
        try {
          var p = docEl.requestFullscreen();
          if (p && typeof p.catch === 'function') {
            p.catch(function () {});
          }
        } catch (e) {
          // CSS presentation mode remains active even if native fullscreen is blocked
        }
      }
      showToast('Chế độ Thuyết trình đã bật — nhấn Esc để thoát.', 'info');
    } else {
      document.body.classList.remove('sp-presentation-mode');
      if (document.fullscreenElement && document.exitFullscreen) {
        try {
          var ep = document.exitFullscreen();
          if (ep && typeof ep.catch === 'function') {
            ep.catch(function () {});
          }
        } catch (e) {
          // Ignore fullscreen exit errors
        }
      }
    }
    renderHeader();
  }

  function renderShellIfNeeded() {
    var root = document.getElementById('app');
    if (!root) return;
    if (root.querySelector('.sp-shell')) return;

    root.innerHTML = [
      '<div class="sp-shell">',
      '  <header id="sp-header" class="sp-header"></header>',
      '  <div id="sp-presentation-bar" class="sp-presentation-bar"></div>',
      '  <main id="sp-main" class="sp-main">',
      '    <div id="sp-view-container" class="sp-view-container"></div>',
      '  </main>',
      '</div>'
    ].join('\n');
  }

  function getLogoMarkup() {
    if (typeof window.SP.renderSophosLogo === 'function') {
      return window.SP.renderSophosLogo(20);
    }
    return '<span style="font-weight:800;letter-spacing:0.14em;color:#001A4D;font-size:16px;">SOPHOS</span>';
  }

  function renderHeader() {
    renderShellIfNeeded();
    var header = document.getElementById('sp-header');
    var presBar = document.getElementById('sp-presentation-bar');
    if (!header) return;

    header.innerHTML = [
      '<div class="sp-brand" id="sp-brand-home" title="Về Sơ đồ Hệ sinh thái">',
      '  <span class="sp-brand-logo">' + getLogoMarkup() + '</span>',
      '  <span class="sp-brand-divider" aria-hidden="true"></span>',
      '  <div class="sp-brand-text">',
      '    <h1 class="sp-brand-title">Hệ sinh thái Giải pháp Sophos</h1>',
      '    <div class="sp-brand-sub">',
      '      <span class="sp-brand-badge">Sophos Fusion 2026</span>',
      '      <span>' + appState.products.length + ' giải pháp trong hệ sinh thái</span>',
      '    </div>',
      '  </div>',
      '</div>',
      '<nav class="sp-tabs" aria-label="Chế độ xem chính">',
      '  <button type="button" class="sp-tab-btn' + (appState.activeTab === 'wheel' ? ' is-active' : '') + '" data-tab="wheel">',
      '    <span>Sơ đồ Hệ sinh thái</span><span class="sp-tab-kbd">1</span>',
      '  </button>',
      '  <button type="button" class="sp-tab-btn' + (appState.activeTab === 'catalog' ? ' is-active' : '') + '" data-tab="catalog">',
      '    <span>Danh mục &amp; Tư vấn</span><span class="sp-tab-kbd">2</span>',
      '  </button>',
      '  <button type="button" class="sp-tab-btn' + (appState.activeTab === 'comparisons' ? ' is-active' : '') + '" data-tab="comparisons">',
      '    <span>So sánh Giải pháp</span><span class="sp-tab-kbd">3</span>',
      '  </button>',
      '  <button type="button" class="sp-tab-btn' + (appState.activeTab === 'network3d' ? ' is-active' : '') + '" data-tab="network3d">',
      '    <span>Mô hình Triển khai</span><span class="sp-tab-kbd">4</span>',
      '  </button>',
      '</nav>',
      '<div class="sp-header-actions">',
      '  <button type="button" class="sp-btn sp-btn-primary" id="sp-open-studio-btn">',
      '    <span>+ Quản lý Sản phẩm</span>',
      '  </button>',
      '  <button type="button" class="sp-btn" id="sp-toggle-fullscreen-btn" title="Bật chế độ Thuyết trình toàn màn hình" aria-label="Thuyết trình toàn màn hình">',
      '    <span class="sp-btn-icon" aria-hidden="true">',
      '      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
      '        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
      '      </svg>',
      '    </span>',
      '    <span class="sp-btn-label-hide-sm">Thuyết trình (Fullscreen)</span>',
      '  </button>',
      '</div>'
    ].join('\n');

    if (presBar) {
      presBar.innerHTML = [
        '<span class="sp-pres-label">THUYẾT TRÌNH</span>',
        '<div class="sp-pres-tabs" role="tablist" aria-label="Chuyển góc nhìn thuyết trình">',
        '  <button type="button" class="sp-pres-tab-btn' + (appState.activeTab === 'wheel' ? ' is-active' : '') + '" data-pres-tab="wheel">Sơ đồ</button>',
        '  <button type="button" class="sp-pres-tab-btn' + (appState.activeTab === 'catalog' ? ' is-active' : '') + '" data-pres-tab="catalog">Danh mục</button>',
        '  <button type="button" class="sp-pres-tab-btn' + (appState.activeTab === 'comparisons' ? ' is-active' : '') + '" data-pres-tab="comparisons">So sánh</button>',
        '  <button type="button" class="sp-pres-tab-btn' + (appState.activeTab === 'network3d' ? ' is-active' : '') + '" data-pres-tab="network3d">Mô hình Triển khai</button>',
        '</div>',
        '<button type="button" class="sp-btn sp-btn-pres-exit" id="sp-exit-pres-btn">Thoát (Esc)</button>'
      ].join('');

      var presTabBtns = presBar.querySelectorAll('[data-pres-tab]');
      for (var p = 0; p < presTabBtns.length; p++) {
        presTabBtns[p].addEventListener('click', function () {
          setActiveTab(this.getAttribute('data-pres-tab'));
        });
      }
      var exitBtn = document.getElementById('sp-exit-pres-btn');
      if (exitBtn) {
        exitBtn.addEventListener('click', function () {
          togglePresentationMode(false);
        });
      }
    }

    var brandHome = document.getElementById('sp-brand-home');
    if (brandHome) {
      brandHome.addEventListener('click', function () {
        setActiveTab('wheel');
      });
    }

    var tabButtons = header.querySelectorAll('.sp-tab-btn');
    for (var i = 0; i < tabButtons.length; i++) {
      tabButtons[i].addEventListener('click', function () {
        setActiveTab(this.getAttribute('data-tab'));
      });
    }

    var studioBtn = document.getElementById('sp-open-studio-btn');
    if (studioBtn) {
      studioBtn.addEventListener('click', function () {
        openStudioModal(null);
      });
    }

    var fsBtn = document.getElementById('sp-toggle-fullscreen-btn');
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        togglePresentationMode();
      });
    }
  }

  function renderActiveView() {
    var container = document.getElementById('sp-view-container');
    if (!container) return;

    var snapshot = getComponentStateSnapshot();

    if (appState.activeTab === 'wheel') {
      container.className = 'sp-view-container is-wheel-view';
      if (window.SP.Wheel && typeof window.SP.Wheel.render === 'function') {
        window.SP.Wheel.render(container, snapshot, {
          onSelectProduct: function (productOrId) {
            var prod = resolveProduct(productOrId);
            if (!prod) return;
            appState.selectedId = prod.id;
            appState.selectedLayerId = null;
            renderActiveView();
          },
          onSelectCoreLayer: function (layerOrId) {
            var layer = resolveCoreLayer(layerOrId);
            if (!layer) return;
            appState.selectedLayerId = layer.id;
            appState.selectedId = null;
            renderActiveView();
          },
          onClearSelection: function () {
            clearWheelSelection();
          },
          onEditProduct: function (productOrId) {
            openStudioModal(resolveProduct(productOrId));
          },
          onChangeWheelViewMode: setWheelViewMode,
          onOpenFullDetail: openFullDetailFromWheel,
          onFilterCategory: function (catIdOrNull) {
            appState.activeCategory = catIdOrNull || null;
            renderActiveView();
          },
          onFilterUseCase: function (ucIdOrNull) {
            appState.activeUseCase = ucIdOrNull || null;
            renderActiveView();
          }
        });
      } else {
        container.innerHTML = '<div class="sp-empty-state">Đang tải Sơ đồ Hệ sinh thái Sophos...</div>';
      }
      return;
    }

    if (appState.activeTab === 'network3d') {
      container.className = 'sp-view-container is-network3d-view';
      if (window.SP.Network3D && typeof window.SP.Network3D.render === 'function') {
        window.SP.Network3D.render(container, snapshot, {
          onOpenProduct: function (productId) {
            openProductDrawer(productId);
          },
          onSyncRoute: function (routeParams) {
            if (appState.activeTab === 'network3d') {
              syncUrlHash(routeParams);
            }
          },
          onToast: showToast
        });
      } else {
        container.innerHTML = '<div class="sp-empty-state">Đang tải Mô hình Triển khai...</div>';
      }
      return;
    }

    container.className = 'sp-view-container is-padded-view';

    if (appState.activeTab === 'catalog') {
      if (window.SP.Catalog && typeof window.SP.Catalog.renderCatalog === 'function') {
        window.SP.Catalog.renderCatalog(container, snapshot, {
          onSelectProduct: function (productOrId) {
            openProductDrawer(productOrId);
          },
          onEditProduct: function (productOrId) {
            openStudioModal(resolveProduct(productOrId));
          },
          onOpenStudioNew: function () {
            openStudioModal(null);
          },
          onSearchChange: function (q) {
            appState.searchQuery = typeof q === 'string' ? q : '';
            renderActiveView();
          },
          onFilterCategory: function (catId) {
            appState.activeCategory = catId || null;
            renderActiveView();
          },
          onFilterUseCase: function (ucId) {
            appState.activeUseCase = ucId || null;
            renderActiveView();
          },
          onFilterSegment: function (seg) {
            appState.activeSegment = seg || null;
            renderActiveView();
          },
          onOpenCompareProducts: function (ids) {
            if (Array.isArray(ids)) {
              appState.compareIds = ids.slice(0, 4);
            }
            setActiveTab('comparisons');
          }
        });
      } else {
        container.innerHTML = '<div class="sp-empty-state">Đang tải Danh mục Giải pháp...</div>';
      }
      return;
    }

    if (appState.activeTab === 'comparisons') {
      if (window.SP.Catalog && typeof window.SP.Catalog.renderComparisons === 'function') {
        window.SP.Catalog.renderComparisons(container, snapshot, {
          onSelectProduct: function (productOrId) {
            openProductDrawer(productOrId);
          },
          onSwitchTab: function (tab) {
            setActiveTab(tab);
          }
        });
      } else {
        container.innerHTML = '<div class="sp-empty-state">Đang tải Bảng So sánh Giải pháp...</div>';
      }
    }
  }

  function renderAll() {
    renderHeader();
    renderActiveView();
  }

  function isEditableTarget(el) {
    if (!el) return false;
    var tag = el.tagName ? el.tagName.toUpperCase() : '';
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(el.isContentEditable);
  }

  function isElementVisible(el) {
    if (!el) return false;
    return el.children.length > 0 && Boolean(el.querySelector('[data-open="true"], .is-open, .sp-studio-backdrop, .sp-drawer-backdrop, .sp-modal-backdrop'));
  }

  function stepWheelPresentationSelection(delta) {
    if (appState.selectedId) {
      var wheelProducts = appState.products.filter(function (p) {
        return p && p.showOnWheel !== false;
      }).sort(function (a, b) {
        return (Number(a.wheelOrder) || 0) - (Number(b.wheelOrder) || 0);
      });
      if (!wheelProducts.length) return false;
      var prodIdx = -1;
      for (var i = 0; i < wheelProducts.length; i++) {
        if (wheelProducts[i].id === appState.selectedId) {
          prodIdx = i;
          break;
        }
      }
      if (prodIdx === -1) return false;
      var nextProdIdx = (prodIdx + delta + wheelProducts.length) % wheelProducts.length;
      appState.selectedId = wheelProducts[nextProdIdx].id;
      appState.selectedLayerId = null;
      renderActiveView();
      return true;
    }

    if (appState.selectedLayerId) {
      var layers = appState.coreLayers.slice().sort(function (a, b) {
        return (Number(a.ringIndex) || 0) - (Number(b.ringIndex) || 0);
      });
      if (!layers.length) return false;
      var layerIdx = -1;
      for (var j = 0; j < layers.length; j++) {
        if (layers[j].id === appState.selectedLayerId) {
          layerIdx = j;
          break;
        }
      }
      if (layerIdx === -1) return false;
      var nextLayerIdx = (layerIdx + delta + layers.length) % layers.length;
      appState.selectedLayerId = layers[nextLayerIdx].id;
      appState.selectedId = null;
      renderActiveView();
      return true;
    }

    return false;
  }

  function bindGlobalShortcuts() {
    document.addEventListener('keydown', function (ev) {
      var studioRoot = document.getElementById('sp-studio-root');
      var studioOpen = Boolean((window.SP.Studio && typeof window.SP.Studio.isOpen === 'function' && window.SP.Studio.isOpen()) || isElementVisible(studioRoot));

      var drawerRoot = document.getElementById('sp-drawer-root');
      var drawerOpen = Boolean((window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) ||
        (drawerRoot && drawerRoot.children.length > 0 && drawerRoot.querySelector('.sp-drawer-backdrop')));

      if (ev.key === 'Escape') {
        if (studioOpen) {
          if (window.SP.Studio && typeof window.SP.Studio.close === 'function') {
            window.SP.Studio.close();
          } else if (studioRoot) {
            var closeStudioBtn = studioRoot.querySelector('[data-studio-close], .sp-studio-close, .sp-modal-close');
            if (closeStudioBtn) closeStudioBtn.click();
          }
          return;
        }

        if (drawerOpen) {
          if (window.SP.Drawer && typeof window.SP.Drawer.close === 'function') {
            window.SP.Drawer.close();
          }
          appState.selectedId = null;
          appState.selectedLayerId = null;
          return;
        }

        if (appState.activeTab === 'wheel' && appState.wheelViewMode === 'presentation' && (appState.selectedId || appState.selectedLayerId)) {
          clearWheelSelection();
          return;
        }

        if (appState.isPresentation) {
          togglePresentationMode(false);
          return;
        }

        if (appState.activeTab === 'wheel' && (appState.selectedId || appState.selectedLayerId)) {
          clearWheelSelection();
        } else if (appState.activeTab === 'network3d' && window.SP.Network3D && typeof window.SP.Network3D.clearSelection === 'function') {
          window.SP.Network3D.clearSelection();
        }
        return;
      }

      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      if (isEditableTarget(ev.target)) return;

      if (appState.activeTab === 'wheel' && !studioOpen && !drawerOpen) {
        if (ev.key === 'm' || ev.key === 'M') {
          setWheelViewMode(appState.wheelViewMode === 'presentation' ? 'detail' : 'presentation');
          return;
        }
        if ((ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') && appState.wheelViewMode === 'presentation' && (appState.selectedId || appState.selectedLayerId)) {
          if (stepWheelPresentationSelection(ev.key === 'ArrowRight' ? 1 : -1)) {
            ev.preventDefault();
          }
          return;
        }
      }

      if (ev.key === '1') {
        setActiveTab('wheel');
      } else if (ev.key === '2') {
        setActiveTab('catalog');
      } else if (ev.key === '3') {
        setActiveTab('comparisons');
      } else if (ev.key === '4') {
        setActiveTab('network3d');
      }
    });

    document.addEventListener('fullscreenchange', function () {
      if (!document.fullscreenElement && appState.isPresentation) {
        appState.isPresentation = false;
        document.body.classList.remove('sp-presentation-mode');
        renderHeader();
      }
    });
  }

  function init() {
    appState.categories = Array.isArray(window.SP.CATEGORIES) ? window.SP.CATEGORIES : [];
    appState.useCases = Array.isArray(window.SP.USE_CASES) ? window.SP.USE_CASES : [];
    appState.coreLayers = Array.isArray(window.SP.CORE_LAYERS) ? window.SP.CORE_LAYERS : [];
    appState.segments = Array.isArray(window.SP.SEGMENTS) ? window.SP.SEGMENTS : ['SMB', 'Mid-Market', 'Enterprise', 'MSP'];
    appState.comparisons = window.SP.COMPARISONS || { matrices: [], bundles: [] };
    appState.products = loadInitialProducts();
    var savedWheelView = safeStorageGet(STORAGE_WHEEL_VIEW_KEY);
    appState.wheelViewMode = savedWheelView === 'presentation' ? 'presentation' : 'detail';

    var hashParams = parseLocationHash();
    var initialTab = VALID_TABS[hashParams.tab]
      ? hashParams.tab
      : (hashParams.model ? 'network3d' : null);

    if (initialTab) {
      appState.activeTab = initialTab;
      if (initialTab === 'network3d' && window.SP.Network3D && typeof window.SP.Network3D.applyRouteParams === 'function') {
        isApplyingHash = true;
        try {
          window.SP.Network3D.applyRouteParams(hashParams);
        } finally {
          isApplyingHash = false;
        }
      }
    }

    bindGlobalShortcuts();
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('hashchange', function () {
        applyHashRoute();
      });
    }

    isApplyingHash = true;
    try {
      renderAll();
    } finally {
      isApplyingHash = false;
    }
  }

  window.SP.App = {
    getState: function () {
      return getComponentStateSnapshot();
    },
    setActiveTab: setActiveTab,
    setWheelViewMode: setWheelViewMode,
    openProduct: openProductDrawer,
    openCoreLayer: openCoreLayerDrawer,
    clearSelection: clearWheelSelection,
    openStudio: openStudioModal,
    showToast: showToast,
    parseLocationHash: parseLocationHash,
    renderAll: renderAll
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
