window.SP = window.SP || {};

(function () {
  'use strict';

  var STORAGE_WHEEL_VIEW_KEY = 'sp_portfolio_wheel_view_v1';
  var STORAGE_WHEEL_AUTOFOCUS_KEY = 'sp_portfolio_wheel_autofocus_v1';
  var STORAGE_FUSION_VIEW_KEY = 'sp_portfolio_fusion_view_v1';
  var STORAGE_LG_VIEW_KEY = 'sp_portfolio_lg_view_v1';
  var DEFAULT_APP_VERSION = 'v2.8.0';
  var _vtEpoch = 0;
  var _tabEnterTimer = null;

  function runViewTransition(updateFn, modeClass) {
    if (typeof updateFn !== 'function') return false;
    var prefersReduced = false;
    try {
      if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
        prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      }
    } catch (e) {
      prefersReduced = false;
    }
    var docHidden = typeof document !== 'undefined' && document.hidden === true;
    var rootEl = typeof document !== 'undefined' ? document.documentElement : null;

    if (
      typeof document === 'undefined' ||
      typeof document.startViewTransition !== 'function' ||
      prefersReduced ||
      docHidden
    ) {
      updateFn();
      return false;
    }

    _vtEpoch += 1;
    var epoch = _vtEpoch;
    if (rootEl && rootEl.classList) {
      rootEl.classList.add('is-view-transitioning');
      if (modeClass) {
        rootEl.classList.add(modeClass);
      } else {
        rootEl.classList.remove('is-vt-mode-switch');
      }
    }

    try {
      var transition = document.startViewTransition(function () {
        updateFn();
      });
      var cleanup = function () {
        if (epoch === _vtEpoch && rootEl && rootEl.classList) {
          rootEl.classList.remove('is-view-transitioning');
          if (modeClass) rootEl.classList.remove(modeClass);
        }
      };
      if (transition && transition.finished && typeof transition.finished.then === 'function') {
        transition.finished.then(cleanup, cleanup);
      } else {
        cleanup();
      }
      return true;
    } catch (e) {
      if (epoch === _vtEpoch && rootEl && rootEl.classList) {
        rootEl.classList.remove('is-view-transitioning');
        if (modeClass) rootEl.classList.remove(modeClass);
      }
      updateFn();
      return false;
    }
  }

  function escapeHtml(str) {
    return window.SP && typeof window.SP.escapeHtml === 'function' ? window.SP.escapeHtml(str) : String(str == null ? '' : str);
  }

  function detectScriptQueryVersion() {
    try {
      if (typeof document === 'undefined' || typeof document.querySelector !== 'function') {
        return '';
      }
      var el = document.querySelector('script[src*="src/app.js"]');
      if (!el || typeof el.getAttribute !== 'function') return '';
      var src = el.getAttribute('src') || '';
      var match = src.match(/[?&]v=([^&#]+)/);
      return match && match[1] ? decodeURIComponent(match[1]).trim() : '';
    } catch (e) {
      return '';
    }
  }

  function detectRuntimeEnv(metaEnv) {
    if (metaEnv === 'online' || metaEnv === 'offline' || metaEnv === 'local') {
      return metaEnv;
    }
    if (typeof window !== 'undefined' && window.SP_IS_STANDALONE) {
      return 'offline';
    }
    try {
      if (typeof window !== 'undefined' && window.location) {
        var proto = String(window.location.protocol || '').toLowerCase();
        var host = String(window.location.hostname || '').toLowerCase();
        if (proto === 'file:') return 'local';
        if (/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(host)) return 'local';
        if (/github\.io$/.test(host) || /^https?:$/.test(proto)) return 'online';
      }
    } catch (e) {
      return 'local';
    }
    return 'local';
  }

  /**
   * Resolve active app version and runtime environment (Online / Offline / Local)
   * with detailed tooltip metadata for the subtle header version pill.
   */
  function getBuildInfo() {
    var meta = (typeof window !== 'undefined' && window.SP_APP_META && typeof window.SP_APP_META === 'object')
      ? window.SP_APP_META
      : {};
    var winVer = (typeof window !== 'undefined' && typeof window.SP_APP_VERSION === 'string')
      ? window.SP_APP_VERSION.trim()
      : '';
    var metaVer = typeof meta.version === 'string' ? meta.version.trim() : '';
    var version = winVer || metaVer || detectScriptQueryVersion() || DEFAULT_APP_VERSION;
    var env = detectRuntimeEnv(meta.env);
    var commit = typeof meta.commit === 'string' ? meta.commit.trim() : '';
    var dirty = Boolean(meta.dirty);
    var ref = typeof meta.ref === 'string' ? meta.ref.trim() : '';

    var isGithubPages = false;
    var isCloudflarePages = false;
    try {
      var curHost = (typeof window !== 'undefined' && window.location && window.location.hostname)
        ? String(window.location.hostname)
        : '';
      isGithubPages = /github\.io$/i.test(curHost);
      isCloudflarePages = /\.pages\.dev$/i.test(curHost);
    } catch (e) {
      isGithubPages = false;
      isCloudflarePages = false;
    }

    var envLabel = 'Bản Local';
    if (env === 'online') {
      if (isGithubPages || meta.host === 'github-pages') {
        envLabel = 'Online (GitHub Pages)';
      } else if (isCloudflarePages || meta.host === 'cloudflare-pages') {
        envLabel = 'Online (Cloudflare Pages)';
      } else {
        envLabel = 'Online';
      }
    } else if (env === 'offline') {
      envLabel = 'Bản Offline HTML';
    }

    var tooltipParts = [
      'Phiên bản ' + version + (dirty ? ' (có cập nhật chưa phát hành)' : ''),
      envLabel
    ];
    if (commit && commit !== version) {
      tooltipParts.push('commit ' + commit);
    } else if (ref && ref !== version) {
      tooltipParts.push('nhánh ' + ref);
    }

    return {
      version: version,
      env: env,
      commit: commit,
      dirty: dirty,
      ref: ref,
      tooltip: tooltipParts.join(' · ')
    };
  }

  var appState = {
    products: [],
    coreLayers: [],
    categories: [],
    useCases: [],
    segments: [],
    fusionData: null,
    activeTab: 'wheel',
    wheelViewMode: 'detail',
    wheelFocusStageId: null,
    wheelAutoFocus: false,
    fusionViewMode: 'detail',
    licensingViewMode: 'detail',
    activeCategory: null,
    selectedId: null,
    selectedLayerId: null,
    fusionSelectedId: null,
    fusionFilterModel: null,
    isPresentation: false
  };

  var _presRevealTimer = null;
  var _presAutoRevealBound = false;
  var _presBarHovering = false;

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

  function resolveFusionNode(nodeOrId) {
    if (!nodeOrId) return null;
    if (typeof nodeOrId === 'object' && nodeOrId.id) return nodeOrId;
    if (typeof nodeOrId === 'string') {
      if (window.SP.Fusion && typeof window.SP.Fusion.findNodeById === 'function') {
        return window.SP.Fusion.findNodeById(nodeOrId, appState.fusionData);
      }
      var fd = appState.fusionData || window.SP.FUSION_DATA;
      if (fd && fd.nodesById && fd.nodesById[nodeOrId]) return fd.nodesById[nodeOrId];
      if (fd && fd.nodeById && fd.nodeById[nodeOrId]) return fd.nodeById[nodeOrId];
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
      fusionData: appState.fusionData,
      activeTab: appState.activeTab,
      wheelViewMode: appState.wheelViewMode,
      wheelFocusStageId: appState.wheelFocusStageId,
      wheelAutoFocus: appState.wheelAutoFocus,
      fusionViewMode: appState.fusionViewMode,
      licensingViewMode: appState.licensingViewMode,
      activeCategory: appState.activeCategory,
      selectedId: appState.selectedId,
      selectedLayerId: appState.selectedLayerId,
      fusionSelectedId: appState.fusionSelectedId,
      fusionFilterModel: appState.fusionFilterModel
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
      onSelectFusionNode: function (nodeOrId) {
        openFusionNodeDrawer(nodeOrId);
      },
      onClose: function () {
        if (appState.activeTab === 'wheel') {
          appState.selectedId = null;
          appState.selectedLayerId = null;
          renderActiveView();
        }
      }
    };
  }

  function productSupportsFocusStage(prod) {
    return Boolean(prod && prod.consultPitch && prod.consultPitch.focusStage && typeof prod.consultPitch.focusStage === 'object');
  }

  function openWheelFocusStage(productOrId) {
    var prod = resolveProduct(productOrId);
    if (!prod || !productSupportsFocusStage(prod)) return false;
    appState.selectedId = prod.id;
    appState.selectedLayerId = null;
    appState.wheelFocusStageId = prod.id;
    if (window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) {
      window.SP.Drawer.close(true);
    }
    renderActiveView();
    return true;
  }

  function closeWheelFocusStage(clearAll) {
    if (!appState.wheelFocusStageId && !clearAll) return;
    appState.wheelFocusStageId = null;
    if (clearAll) {
      appState.selectedId = null;
      appState.selectedLayerId = null;
    }
    renderActiveView();
  }

  function setWheelAutoFocus(enabled) {
    appState.wheelAutoFocus = Boolean(enabled);
    safeStorageSet(STORAGE_WHEEL_AUTOFOCUS_KEY, appState.wheelAutoFocus ? '1' : '0');
    renderActiveView();
  }

  function openProductDrawer(productOrId) {
    var prod = resolveProduct(productOrId);
    if (!prod) return;

    if (appState.activeTab === 'wheel') {
      appState.selectedId = prod.id;
      appState.selectedLayerId = null;
      if (appState.wheelFocusStageId && (!productSupportsFocusStage(prod) || appState.wheelFocusStageId !== prod.id)) {
        appState.wheelFocusStageId = null;
      }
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

    if (appState.activeTab === 'wheel') {
      appState.selectedLayerId = layer.id;
      appState.selectedId = null;
      appState.wheelFocusStageId = null;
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
    appState.wheelFocusStageId = null;
    renderActiveView();
  }

  function setWheelViewMode(mode) {
    if (mode !== 'detail' && mode !== 'presentation') return;
    var changed = mode !== appState.wheelViewMode;
    appState.wheelViewMode = mode;
    appState.wheelFocusStageId = null;
    safeStorageSet(STORAGE_WHEEL_VIEW_KEY, mode);
    if (mode === 'presentation') {
      appState.selectedId = null;
      appState.selectedLayerId = null;
    }
    if (window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) {
      window.SP.Drawer.close(true);
    }
    if (changed) {
      runViewTransition(renderActiveView, 'is-vt-mode-switch');
    } else {
      renderActiveView();
    }
  }

  function openFullDetailFromWheel(itemOrId, kind) {
    appState.selectedId = null;
    appState.selectedLayerId = null;
    appState.wheelFocusStageId = null;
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

  function openFusionNodeDrawer(nodeOrId) {
    var node = resolveFusionNode(nodeOrId);
    if (!node) return;

    if (appState.activeTab === 'fusion') {
      appState.fusionSelectedId = node.id;
      if (window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) {
        window.SP.Drawer.close();
      }
      renderActiveView();
      return;
    }

    if (window.SP.Drawer && typeof window.SP.Drawer.openFusionNode === 'function') {
      window.SP.Drawer.openFusionNode(node, getComponentStateSnapshot(), buildDrawerCallbacks());
    }
  }

  function clearFusionSelection() {
    appState.fusionSelectedId = null;
    renderActiveView();
  }

  function setFusionViewMode(mode) {
    if (mode !== 'detail' && mode !== 'presentation') return;
    var changed = mode !== appState.fusionViewMode;
    appState.fusionViewMode = mode;
    safeStorageSet(STORAGE_FUSION_VIEW_KEY, mode);
    if (mode === 'presentation') {
      appState.fusionSelectedId = null;
    }
    if (window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) {
      window.SP.Drawer.close(true);
    }
    if (changed) {
      runViewTransition(renderActiveView, 'is-vt-mode-switch');
    } else {
      renderActiveView();
    }
  }

  function setLicensingViewMode(mode) {
    if (mode !== 'detail' && mode !== 'presentation') return;
    var changed = mode !== appState.licensingViewMode;
    appState.licensingViewMode = mode;
    safeStorageSet(STORAGE_LG_VIEW_KEY, mode);
    if (window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) {
      window.SP.Drawer.close(true);
    }
    if (changed) {
      runViewTransition(renderActiveView, 'is-vt-mode-switch');
    } else {
      renderActiveView();
    }
  }

  function openFullDetailFromFusion(nodeOrId) {
    appState.fusionSelectedId = null;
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
      onSelectFusionNode: function (nidOrObj) {
        var nextNode = resolveFusionNode(nidOrObj);
        if (nextNode && window.SP.Drawer && typeof window.SP.Drawer.openFusionNode === 'function') {
          window.SP.Drawer.openFusionNode(nextNode, getComponentStateSnapshot(), drawerCallbacks);
        }
      },
      onClose: function () {
        appState.fusionSelectedId = null;
      }
    };

    var node = resolveFusionNode(nodeOrId);
    if (node && window.SP.Drawer && typeof window.SP.Drawer.openFusionNode === 'function') {
      window.SP.Drawer.openFusionNode(node, getComponentStateSnapshot(), drawerCallbacks);
    }
  }

  var VALID_TABS = { wheel: true, fusion: true, licensing: true, 'epp-compare': true, network3d: true, bom: true };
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
    var prevTab = appState.activeTab;
    if (window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) {
      window.SP.Drawer.close(true);
    }
    var existingContainer = typeof document !== 'undefined' ? document.getElementById('sp-view-container') : null;
    var alreadyMounted = !!(existingContainer && existingContainer.innerHTML && existingContainer.innerHTML.trim().length > 0);
    if (prevTab === tab && alreadyMounted) {
      syncUrlHash();
      return;
    }
    if (_tabEnterTimer !== null && typeof window !== 'undefined' && typeof window.clearTimeout === 'function') {
      window.clearTimeout(_tabEnterTimer);
      _tabEnterTimer = null;
    }
    if (existingContainer && existingContainer.classList) {
      existingContainer.classList.remove('is-tab-entering');
    }
    if (prevTab === 'wheel' && tab !== 'wheel') {
      appState.wheelFocusStageId = null;
    }
    if (prevTab === 'network3d' && tab !== 'network3d') {
      if (window.SP.Network3D && typeof window.SP.Network3D.unmount === 'function') {
        window.SP.Network3D.unmount();
      }
    }
    if (prevTab === 'licensing' && tab !== 'licensing') {
      if (window.SP.LicenseGuide && typeof window.SP.LicenseGuide.unmount === 'function') {
        window.SP.LicenseGuide.unmount();
      }
    }
    if (prevTab === 'bom' && tab !== 'bom') {
      if (window.SP.Licensing && typeof window.SP.Licensing.unmount === 'function') {
        window.SP.Licensing.unmount();
      }
    }
    if (prevTab === 'epp-compare' && tab !== 'epp-compare') {
      if (window.SP.EppCompare && typeof window.SP.EppCompare.unmount === 'function') {
        window.SP.EppCompare.unmount();
      }
    }
    appState.activeTab = tab;
    var applyTabDom = function () {
      renderHeader();
      renderActiveView();
      syncUrlHash();
    };
    if (!isApplyingHash && prevTab !== tab) {
      var usedVt = runViewTransition(applyTabDom);
      if (!usedVt && existingContainer && existingContainer.classList && typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
        existingContainer.classList.add('is-tab-entering');
        if (typeof window.setTimeout === 'function') {
          _tabEnterTimer = window.setTimeout(function () {
            _tabEnterTimer = null;
            if (existingContainer && existingContainer.classList) {
              existingContainer.classList.remove('is-tab-entering');
            }
          }, 240);
        }
      }
    } else {
      applyTabDom();
    }
  }

  function clearPresRevealTimer() {
    if (_presRevealTimer !== null && typeof window !== 'undefined' && typeof window.clearTimeout === 'function') {
      window.clearTimeout(_presRevealTimer);
      _presRevealTimer = null;
    }
  }

  function setPresBarRevealed(show) {
    var presBar = document.getElementById('sp-presentation-bar');
    if (!presBar) return;
    if (show) {
      presBar.classList.add('is-revealed');
    } else {
      presBar.classList.remove('is-revealed');
    }
  }

  function schedulePresBarHide(delayMs) {
    clearPresRevealTimer();
    if (typeof window === 'undefined' || typeof window.setTimeout !== 'function') return;
    _presRevealTimer = window.setTimeout(function () {
      _presRevealTimer = null;
      if (!appState.isPresentation || _presBarHovering) return;
      setPresBarRevealed(false);
    }, delayMs || 260);
  }

  function bindPresentationAutoReveal() {
    if (_presAutoRevealBound || typeof document === 'undefined') return;
    _presAutoRevealBound = true;

    document.addEventListener('mousemove', function (ev) {
      if (!appState.isPresentation) return;
      if (ev.clientY <= 18) {
        clearPresRevealTimer();
        setPresBarRevealed(true);
      } else if (ev.clientY > 80 && !_presBarHovering) {
        schedulePresBarHide(260);
      }
    });

    var presBar = document.getElementById('sp-presentation-bar');
    if (presBar) {
      presBar.addEventListener('mouseenter', function () {
        if (!appState.isPresentation) return;
        _presBarHovering = true;
        clearPresRevealTimer();
        setPresBarRevealed(true);
      });
      presBar.addEventListener('mouseleave', function () {
        if (!appState.isPresentation) return;
        _presBarHovering = false;
        schedulePresBarHide(260);
      });
    }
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
      renderHeader();
      bindPresentationAutoReveal();
      clearPresRevealTimer();
      setPresBarRevealed(true);
      schedulePresBarHide(1800);
      showToast('Chế độ toàn màn hình — rê chuột lên mép trên để mở thanh điều khiển, hoặc nhấn Esc để thoát.', 'info');
      return;
    } else {
      _presBarHovering = false;
      clearPresRevealTimer();
      setPresBarRevealed(false);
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

    var buildInfo = getBuildInfo();

    header.innerHTML = [
      '<div class="sp-brand" id="sp-brand-home" title="Quay về tab Fusion">',
      '  <span class="sp-brand-logo">' + getLogoMarkup() + '</span>',
      '  <span class="sp-brand-divider" aria-hidden="true"></span>',
      '  <div class="sp-brand-text">',
      '    <h1 class="sp-brand-title">Hệ sinh thái giải pháp Sophos</h1>',
      '    <div class="sp-brand-sub">',
      '      <span class="sp-brand-badge">Sophos Fusion 2026</span>',
      '      <span class="sp-version-tag" id="sp-version-tag" title="' + escapeHtml(buildInfo.tooltip) + '">' + escapeHtml(buildInfo.version) + '</span>',
      '      <span>' + appState.products.length + ' giải pháp bảo mật</span>',
      '    </div>',
      '  </div>',
      '</div>',
      '<nav class="sp-tabs" aria-label="Chế độ xem chính">',
      '  <button type="button" class="sp-tab-btn' + (appState.activeTab === 'wheel' ? ' is-active' : '') + '" data-tab="wheel">',
      '    <span>Fusion</span><span class="sp-tab-kbd">1</span>',
      '  </button>',
      '  <button type="button" class="sp-tab-btn' + (appState.activeTab === 'fusion' ? ' is-active' : '') + '" data-tab="fusion">',
      '    <span>Hệ sinh thái</span><span class="sp-tab-kbd">2</span>',
      '  </button>',
      '  <button type="button" class="sp-tab-btn' + (appState.activeTab === 'licensing' ? ' is-active' : '') + '" data-tab="licensing">',
      '    <span>Licensing</span><span class="sp-tab-kbd">3</span>',
      '  </button>',
      '  <button type="button" class="sp-tab-btn' + (appState.activeTab === 'epp-compare' ? ' is-active' : '') + '" data-tab="epp-compare">',
      '    <span>So sánh</span><span class="sp-tab-kbd">4</span>',
      '  </button>',
      '  <button type="button" class="sp-tab-btn' + (appState.activeTab === 'network3d' ? ' is-active' : '') + '" data-tab="network3d">',
      '    <span>Mô hình Triển khai</span><span class="sp-tab-kbd">5</span>',
      '  </button>',
      '  <button type="button" class="sp-tab-btn' + (appState.activeTab === 'bom' ? ' is-active' : '') + '" data-tab="bom">',
      '    <span>Tư vấn &amp; BOM</span><span class="sp-tab-kbd">6</span>',
      '  </button>',
      '</nav>',
      '<div class="sp-header-actions">',
      '  <button type="button" class="sp-btn" id="sp-toggle-fullscreen-btn" title="Bật chế độ toàn màn hình" aria-label="Bật chế độ toàn màn hình">',
      '    <span class="sp-btn-icon" aria-hidden="true">',
      '      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
      '        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
      '      </svg>',
      '    </span>',
      '    <span class="sp-btn-label-hide-sm">Toàn màn hình</span>',
      '  </button>',
      '</div>'
    ].join('\n');

    if (presBar) {
      presBar.innerHTML = [
        '<div class="sp-pres-bar-inner">',
        '  <span class="sp-pres-label">TOÀN MÀN HÌNH</span>',
        '  <div class="sp-pres-tabs" role="tablist" aria-label="Chuyển tab trong chế độ toàn màn hình">',
        '    <button type="button" class="sp-pres-tab-btn' + (appState.activeTab === 'wheel' ? ' is-active' : '') + '" data-pres-tab="wheel">Fusion</button>',
        '    <button type="button" class="sp-pres-tab-btn' + (appState.activeTab === 'fusion' ? ' is-active' : '') + '" data-pres-tab="fusion">Hệ sinh thái</button>',
        '    <button type="button" class="sp-pres-tab-btn' + (appState.activeTab === 'licensing' ? ' is-active' : '') + '" data-pres-tab="licensing">Licensing</button>',
        '    <button type="button" class="sp-pres-tab-btn' + (appState.activeTab === 'epp-compare' ? ' is-active' : '') + '" data-pres-tab="epp-compare">So sánh</button>',
        '    <button type="button" class="sp-pres-tab-btn' + (appState.activeTab === 'network3d' ? ' is-active' : '') + '" data-pres-tab="network3d">Mô hình Triển khai</button>',
        '    <button type="button" class="sp-pres-tab-btn' + (appState.activeTab === 'bom' ? ' is-active' : '') + '" data-pres-tab="bom">Tư vấn &amp; BOM</button>',
        '  </div>',
        '  <button type="button" class="sp-btn sp-btn-pres-exit" id="sp-exit-pres-btn">Thoát (Esc)</button>',
        '</div>',
        '<button type="button" class="sp-pres-peek-pill" id="sp-pres-peek-btn" aria-label="Hiện thanh điều khiển toàn màn hình" title="Rê chuột lên mép trên hoặc nhấn để mở thanh điều khiển">',
        '  <span class="sp-pres-peek-bar" aria-hidden="true"></span>',
        '  <span class="sp-pres-peek-text">Toàn màn hình · Esc</span>',
        '</button>'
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
      var peekBtn = document.getElementById('sp-pres-peek-btn');
      if (peekBtn) {
        peekBtn.addEventListener('click', function () {
          clearPresRevealTimer();
          setPresBarRevealed(true);
        });
      }
    }

    var brandHome = document.getElementById('sp-brand-home');
    if (brandHome) {
      brandHome.addEventListener('click', function (ev) {
        if (ev && ev.target && (ev.target.id === 'sp-version-tag' || (typeof ev.target.closest === 'function' && ev.target.closest('#sp-version-tag')))) {
          return;
        }
        setActiveTab('wheel');
      });
    }

    var tabButtons = header.querySelectorAll('.sp-tab-btn');
    for (var i = 0; i < tabButtons.length; i++) {
      tabButtons[i].addEventListener('click', function () {
        setActiveTab(this.getAttribute('data-tab'));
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
            if (appState.wheelViewMode === 'presentation' && appState.wheelAutoFocus && productSupportsFocusStage(prod)) {
              appState.wheelFocusStageId = prod.id;
            } else if (appState.wheelFocusStageId && !productSupportsFocusStage(prod)) {
              appState.wheelFocusStageId = null;
            } else if (appState.wheelFocusStageId && productSupportsFocusStage(prod)) {
              appState.wheelFocusStageId = prod.id;
            }
            renderActiveView();
          },
          onSelectCoreLayer: function (layerOrId) {
            var layer = resolveCoreLayer(layerOrId);
            if (!layer) return;
            appState.selectedLayerId = layer.id;
            appState.selectedId = null;
            appState.wheelFocusStageId = null;
            renderActiveView();
          },
          onClearSelection: function () {
            clearWheelSelection();
          },
          onChangeWheelViewMode: setWheelViewMode,
          onOpenFocusStage: openWheelFocusStage,
          onCloseFocusStage: closeWheelFocusStage,
          onToggleAutoFocus: setWheelAutoFocus,
          onStepProduct: stepWheelPresentationSelection,
          onOpenFullDetail: openFullDetailFromWheel,
          onFilterCategory: function (catIdOrNull) {
            appState.activeCategory = catIdOrNull || null;
            renderActiveView();
          },
          onOpenLicensing: function (pillar, tierIdx) {
            if (window.SP.LicenseGuide && typeof window.SP.LicenseGuide.setFocus === 'function') {
              window.SP.LicenseGuide.setFocus(pillar, tierIdx);
            }
            setActiveTab('licensing');
          },
          onOpenCompare: function (subView) {
            if (window.SP.EppCompare && typeof window.SP.EppCompare.setSubView === 'function') {
              window.SP.EppCompare.setSubView(subView);
            }
            setActiveTab('epp-compare');
          },
          onOpenBom: function () {
            setActiveTab('bom');
          }
        });
      } else {
        container.innerHTML = '<div class="sp-empty-state">Đang tải sơ đồ Sophos Fusion...</div>';
      }
      return;
    }

    if (appState.activeTab === 'fusion') {
      container.className = 'sp-view-container is-fusion-view';
      if (window.SP.Fusion && typeof window.SP.Fusion.render === 'function') {
        window.SP.Fusion.render(container, snapshot, {
          onSelectNode: function (nodeOrId) {
            var node = resolveFusionNode(nodeOrId);
            if (!node) return;
            appState.fusionSelectedId = node.id;
            renderActiveView();
          },
          onClearSelection: function () {
            clearFusionSelection();
          },
          onChangeViewMode: setFusionViewMode,
          onOpenFullDetail: openFullDetailFromFusion,
          onFilterModel: function (modelIdOrNull) {
            appState.fusionFilterModel = modelIdOrNull || null;
            renderActiveView();
          },
          onOpenProduct: function (productOrId) {
            var prod = resolveProduct(productOrId);
            if (prod && window.SP.Drawer && typeof window.SP.Drawer.openProduct === 'function') {
              window.SP.Drawer.openProduct(prod, getComponentStateSnapshot(), buildDrawerCallbacks());
            }
          },
          onOpenLicensing: function (pillar, tierIdx) {
            if (window.SP.LicenseGuide && typeof window.SP.LicenseGuide.setFocus === 'function') {
              window.SP.LicenseGuide.setFocus(pillar, tierIdx);
            }
            setActiveTab('licensing');
          },
          onOpenCompare: function (subView) {
            if (window.SP.EppCompare && typeof window.SP.EppCompare.setSubView === 'function') {
              window.SP.EppCompare.setSubView(subView);
            }
            setActiveTab('epp-compare');
          },
          onOpenBom: function () {
            setActiveTab('bom');
          }
        });
      } else {
        container.innerHTML = '<div class="sp-empty-state">Đang tải sơ đồ Hệ sinh thái Sophos Fusion...</div>';
      }
      return;
    }

    if (appState.activeTab === 'licensing') {
      container.className = 'sp-view-container is-license-guide-view';
      if (window.SP.LicenseGuide && typeof window.SP.LicenseGuide.render === 'function') {
        window.SP.LicenseGuide.render(container, snapshot, {
          onOpenProduct: function (productId) {
            openProductDrawer(productId);
          },
          onChangeViewMode: setLicensingViewMode,
          onOpenCompare: function (subView) {
            if (window.SP.EppCompare && typeof window.SP.EppCompare.setSubView === 'function') {
              window.SP.EppCompare.setSubView(subView);
            }
            setActiveTab('epp-compare');
          },
          onOpenBom: function () {
            setActiveTab('bom');
          },
          onToast: showToast
        });
      } else {
        container.innerHTML = '<div class="sp-empty-state">Đang tải Nguyên tắc Cấp phép Sophos...</div>';
      }
      return;
    }

    if (appState.activeTab === 'bom') {
      container.className = 'sp-view-container is-licensing-view';
      if (window.SP.Licensing && typeof window.SP.Licensing.render === 'function') {
        window.SP.Licensing.render(container, snapshot, {
          onOpenProduct: function (productId) {
            openProductDrawer(productId);
          },
          onOpenFusion: function (nodeId) {
            openFusionNodeDrawer(nodeId);
          },
          onToast: showToast
        });
      } else {
        container.innerHTML = '<div class="sp-empty-state">Đang tải Công cụ Tư vấn &amp; BOM Sophos...</div>';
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

    if (appState.activeTab === 'epp-compare') {
      container.className = 'sp-view-container is-epp-compare-view';
      if (window.SP.EppCompare && typeof window.SP.EppCompare.render === 'function') {
        window.SP.EppCompare.render(container, snapshot, {
          onOpenProduct: function (productId) {
            openProductDrawer(productId);
          },
          onToast: showToast
        });
      } else {
        container.innerHTML = '<div class="sp-empty-state">Đang tải bảng So sánh &amp; Phân tích TCO...</div>';
      }
      return;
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
      var nextProd = wheelProducts[nextProdIdx];
      appState.selectedId = nextProd.id;
      appState.selectedLayerId = null;
      if (appState.wheelFocusStageId) {
        appState.wheelFocusStageId = productSupportsFocusStage(nextProd) ? nextProd.id : null;
      }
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

  function stepFusionPresentationSelection(delta) {
    if (!appState.fusionSelectedId) return false;
    if (window.SP.Fusion && typeof window.SP.Fusion.getSteppedNodeId === 'function') {
      var nextId = window.SP.Fusion.getSteppedNodeId(appState.fusionSelectedId, delta, appState.fusionData);
      if (!nextId) return false;
      appState.fusionSelectedId = nextId;
      renderActiveView();
      return true;
    }
    return false;
  }

  function bindGlobalShortcuts() {
    document.addEventListener('keydown', function (ev) {
      var drawerRoot = document.getElementById('sp-drawer-root');
      var drawerOpen = Boolean((window.SP.Drawer && typeof window.SP.Drawer.isOpen === 'function' && window.SP.Drawer.isOpen()) ||
        (drawerRoot && drawerRoot.children.length > 0 && drawerRoot.querySelector('.sp-drawer-backdrop')));

      if (ev.key === 'Escape') {
        if (drawerOpen) {
          if (window.SP.Drawer && typeof window.SP.Drawer.close === 'function') {
            window.SP.Drawer.close();
          }
          if (appState.activeTab === 'wheel') {
            appState.selectedId = null;
            appState.selectedLayerId = null;
          }
          return;
        }

        if (appState.activeTab === 'wheel' && appState.wheelFocusStageId) {
          closeWheelFocusStage(false);
          return;
        }

        if (appState.activeTab === 'wheel' && appState.wheelViewMode === 'presentation' && (appState.selectedId || appState.selectedLayerId)) {
          clearWheelSelection();
          return;
        }

        if (appState.activeTab === 'fusion' && appState.fusionViewMode === 'presentation' && appState.fusionSelectedId) {
          clearFusionSelection();
          return;
        }

        if (appState.activeTab === 'licensing' && window.SP.LicenseGuide && typeof window.SP.LicenseGuide.isSpotlightOpen === 'function' && window.SP.LicenseGuide.isSpotlightOpen()) {
          window.SP.LicenseGuide.closeSpotlight();
          return;
        }

        if (appState.isPresentation) {
          togglePresentationMode(false);
          return;
        }

        if (appState.activeTab === 'wheel' && (appState.selectedId || appState.selectedLayerId)) {
          clearWheelSelection();
        } else if (appState.activeTab === 'fusion' && appState.fusionSelectedId) {
          clearFusionSelection();
        } else if (appState.activeTab === 'network3d' && window.SP.Network3D && typeof window.SP.Network3D.clearSelection === 'function') {
          window.SP.Network3D.clearSelection();
        }
        return;
      }

      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
      if (isEditableTarget(ev.target)) return;

      if (appState.activeTab === 'wheel' && !drawerOpen) {
        if (appState.wheelFocusStageId && (ev.key === '1' || ev.key === '2' || ev.key === '3')) {
          var sceneMap = { '1': 'overview', '2': 'sync', '3': 'licensing' };
          if (window.SP.Wheel && typeof window.SP.Wheel.setFocusScene === 'function') {
            window.SP.Wheel.setFocusScene(sceneMap[ev.key]);
          }
          ev.preventDefault();
          return;
        }
        if (ev.key === 'f' || ev.key === 'F') {
          if (appState.wheelFocusStageId) {
            closeWheelFocusStage(false);
            return;
          }
          if (appState.selectedId) {
            var curProd = resolveProduct(appState.selectedId);
            if (curProd && productSupportsFocusStage(curProd)) {
              openWheelFocusStage(curProd);
              return;
            }
          }
        }
        if (ev.key === 'm' || ev.key === 'M') {
          setWheelViewMode(appState.wheelViewMode === 'presentation' ? 'detail' : 'presentation');
          return;
        }
        if ((ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') && (appState.wheelFocusStageId || (appState.wheelViewMode === 'presentation' && (appState.selectedId || appState.selectedLayerId)))) {
          if (stepWheelPresentationSelection(ev.key === 'ArrowRight' ? 1 : -1)) {
            ev.preventDefault();
          }
          return;
        }
      }

      if (appState.activeTab === 'fusion' && !drawerOpen) {
        if (ev.key === 'm' || ev.key === 'M') {
          setFusionViewMode(appState.fusionViewMode === 'presentation' ? 'detail' : 'presentation');
          return;
        }
        if ((ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') && appState.fusionViewMode === 'presentation' && appState.fusionSelectedId) {
          if (stepFusionPresentationSelection(ev.key === 'ArrowRight' ? 1 : -1)) {
            ev.preventDefault();
          }
          return;
        }
      }

      if (appState.activeTab === 'licensing' && !drawerOpen) {
        if (ev.key === 'm' || ev.key === 'M') {
          setLicensingViewMode(appState.licensingViewMode === 'presentation' ? 'detail' : 'presentation');
          return;
        }
        if ((ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') && window.SP.LicenseGuide && typeof window.SP.LicenseGuide.isSpotlightOpen === 'function' && window.SP.LicenseGuide.isSpotlightOpen()) {
          if (window.SP.LicenseGuide.stepSpotlight(ev.key === 'ArrowRight' ? 1 : -1)) {
            ev.preventDefault();
          }
          return;
        }
      }

      if (ev.key === '1') {
        setActiveTab('wheel');
      } else if (ev.key === '2') {
        setActiveTab('fusion');
      } else if (ev.key === '3') {
        setActiveTab('licensing');
      } else if (ev.key === '4') {
        setActiveTab('epp-compare');
      } else if (ev.key === '5') {
        setActiveTab('network3d');
      } else if (ev.key === '6') {
        setActiveTab('bom');
      }
    });

    document.addEventListener('fullscreenchange', function () {
      if (!document.fullscreenElement && appState.isPresentation) {
        appState.isPresentation = false;
        _presBarHovering = false;
        clearPresRevealTimer();
        setPresBarRevealed(false);
        document.body.classList.remove('sp-presentation-mode');
        renderHeader();
      }
    });
  }

  function registerServiceWorkerSafe() {
    try {
      if (typeof window === 'undefined' || window.SP_IS_STANDALONE) return;
      if (typeof navigator === 'undefined' || !navigator.serviceWorker || typeof navigator.serviceWorker.register !== 'function') return;
      var proto = window.location ? String(window.location.protocol || '').toLowerCase() : '';
      var host = window.location ? String(window.location.hostname || '').toLowerCase() : '';
      var isLocalHttp = proto === 'http:' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host);
      if (proto !== 'https:' && !isLocalHttp) return;
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function () {});
    } catch (e) {}
  }

  function init() {
    appState.categories = Array.isArray(window.SP.CATEGORIES) ? window.SP.CATEGORIES : [];
    appState.useCases = Array.isArray(window.SP.USE_CASES) ? window.SP.USE_CASES : [];
    appState.coreLayers = Array.isArray(window.SP.CORE_LAYERS) ? window.SP.CORE_LAYERS : [];
    appState.segments = Array.isArray(window.SP.SEGMENTS) ? window.SP.SEGMENTS : ['SMB', 'Mid-Market', 'Enterprise', 'MSP'];
    appState.fusionData = window.SP.FUSION_DATA || null;
    appState.products = mergeDefaultSeed();
    var savedWheelView = safeStorageGet(STORAGE_WHEEL_VIEW_KEY);
    appState.wheelViewMode = savedWheelView === 'presentation' ? 'presentation' : 'detail';
    var savedWheelAutoFocus = safeStorageGet(STORAGE_WHEEL_AUTOFOCUS_KEY);
    appState.wheelAutoFocus = savedWheelAutoFocus === '1';
    var savedFusionView = safeStorageGet(STORAGE_FUSION_VIEW_KEY);
    appState.fusionViewMode = savedFusionView === 'presentation' ? 'presentation' : 'detail';
    var savedLgView = safeStorageGet(STORAGE_LG_VIEW_KEY);
    appState.licensingViewMode = savedLgView === 'presentation' ? 'presentation' : 'detail';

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

    registerServiceWorkerSafe();
  }

  window.SP.App = {
    getState: function () {
      return getComponentStateSnapshot();
    },
    getBuildInfo: getBuildInfo,
    setActiveTab: setActiveTab,
    setWheelViewMode: setWheelViewMode,
    setWheelAutoFocus: setWheelAutoFocus,
    openFocusStage: openWheelFocusStage,
    closeFocusStage: closeWheelFocusStage,
    setFusionViewMode: setFusionViewMode,
    setLicensingViewMode: setLicensingViewMode,
    openProduct: openProductDrawer,
    openCoreLayer: openCoreLayerDrawer,
    openFusionNode: openFusionNodeDrawer,
    clearFusionSelection: clearFusionSelection,
    clearSelection: function () {
      if (appState.activeTab === 'fusion') {
        clearFusionSelection();
      } else {
        clearWheelSelection();
      }
    },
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
