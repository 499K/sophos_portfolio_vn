window.SP = window.SP || {};

(function () {
  'use strict';

  // Official August 2025 / 2026 Sophos Shield mark (viewBox 0 0 46 36) using evenodd cutout
  var SHIELD_PATH =
    'M 2 3.2 C 2 2.4 2.4 2 3.2 2 H 42.8 C 43.6 2 44 2.4 44 3.2 V 17.6 C 44 24.4 35.2 30.2 23 34 C 10.8 30.2 2 24.4 2 17.6 Z ' +
    'M 20.0 8.2 H 36.0 L 28.0 13.8 H 12.0 Z ' +
    'M 20.0 16.2 H 36.0 L 27.6 21.8 H 11.6 Z';

  // Extended geometric SOPHOS wordmark paths (y = 2..32, wordmarkStartX = 52, spanning x = 52..334 inside 0..336 x 36)
  function buildWordmarkMarkup(offsetX) {
    var dx = offsetX || 0;
    function tx(x) {
      return x + dx;
    }

    var sPath = function (x0) {
      return (
        'M ' + (x0 + 42.5) + ' 2 H ' + (x0 + 8.5) +
        ' C ' + (x0 + 3.2) + ' 2 ' + x0 + ' 5.0 ' + x0 + ' 9.8' +
        ' V 12.2 C ' + x0 + ' 17.0 ' + (x0 + 3.2) + ' 20.0 ' + (x0 + 8.5) + ' 20.0' +
        ' H ' + (x0 + 35.2) + ' C ' + (x0 + 36.2) + ' 20.0 ' + (x0 + 36.6) + ' 20.4 ' + (x0 + 36.6) + ' 21.3' +
        ' V 23.6 C ' + (x0 + 36.6) + ' 24.5 ' + (x0 + 36.2) + ' 24.9 ' + (x0 + 35.2) + ' 24.9' +
        ' H ' + (x0 + 1.2) + ' V 32 H ' + (x0 + 35.5) +
        ' C ' + (x0 + 40.8) + ' 32 ' + (x0 + 44) + ' 29.0 ' + (x0 + 44) + ' 24.2' +
        ' V 21.2 C ' + (x0 + 44) + ' 16.4 ' + (x0 + 40.8) + ' 13.4 ' + (x0 + 35.5) + ' 13.4' +
        ' H ' + (x0 + 8.8) + ' C ' + (x0 + 7.8) + ' 13.4 ' + (x0 + 7.4) + ' 13.0 ' + (x0 + 7.4) + ' 12.1' +
        ' V 10.1 C ' + (x0 + 7.4) + ' 9.2 ' + (x0 + 7.8) + ' 8.8 ' + (x0 + 8.8) + ' 8.8' +
        ' H ' + (x0 + 42.5) + ' Z'
      );
    };

    var oPath = function (x0) {
      return (
        'M ' + (x0 + 12.5) + ' 2 H ' + (x0 + 32.5) +
        ' C ' + (x0 + 40.0) + ' 2 ' + (x0 + 45) + ' 6.8 ' + (x0 + 45) + ' 14.2' +
        ' V 19.8 C ' + (x0 + 45) + ' 27.2 ' + (x0 + 40.0) + ' 32 ' + (x0 + 32.5) + ' 32' +
        ' H ' + (x0 + 12.5) + ' C ' + (x0 + 5.0) + ' 32 ' + x0 + ' 27.2 ' + x0 + ' 19.8' +
        ' V 14.2 C ' + x0 + ' 6.8 ' + (x0 + 5.0) + ' 2 ' + (x0 + 12.5) + ' 2 Z ' +
        'M ' + (x0 + 13.2) + ' 9.0 C ' + (x0 + 9.4) + ' 9.0 ' + (x0 + 7.6) + ' 11.0 ' + (x0 + 7.6) + ' 14.6' +
        ' V 19.4 C ' + (x0 + 7.6) + ' 23.0 ' + (x0 + 9.4) + ' 25.0 ' + (x0 + 13.2) + ' 25.0' +
        ' H ' + (x0 + 31.8) + ' C ' + (x0 + 35.6) + ' 25.0 ' + (x0 + 37.4) + ' 23.0 ' + (x0 + 37.4) + ' 19.4' +
        ' V 14.6 C ' + (x0 + 37.4) + ' 11.0 ' + (x0 + 35.6) + ' 9.0 ' + (x0 + 31.8) + ' 9.0 Z'
      );
    };

    var pX = tx(148);
    var pPath =
      'M ' + pX + ' 2 H ' + (pX + 32.2) +
      ' C ' + (pX + 38.2) + ' 2 ' + (pX + 42) + ' 5.6 ' + (pX + 42) + ' 11.2' +
      ' V 13.8 C ' + (pX + 42) + ' 19.4 ' + (pX + 38.2) + ' 23.0 ' + (pX + 32.2) + ' 23.0' +
      ' H ' + (pX + 7.6) + ' V 32 H ' + pX + ' Z ' +
      'M ' + (pX + 7.6) + ' 8.8 V 16.2 H ' + (pX + 31.4) +
      ' C ' + (pX + 33.4) + ' 16.2 ' + (pX + 34.4) + ' 15.2 ' + (pX + 34.4) + ' 13.4' +
      ' V 11.6 C ' + (pX + 34.4) + ' 9.8 ' + (pX + 33.4) + ' 8.8 ' + (pX + 31.4) + ' 8.8 Z';

    var hX = tx(195);
    var hPath =
      'M ' + hX + ' 2 H ' + (hX + 7.6) + ' V 13.6 H ' + (hX + 35.4) +
      ' V 2 H ' + (hX + 43) + ' V 32 H ' + (hX + 35.4) +
      ' V 20.6 H ' + (hX + 7.6) + ' V 32 H ' + hX + ' Z';

    return (
      '<path fill="currentColor" d="' + sPath(tx(52)) + '"/>' +
      '<path fill="currentColor" fill-rule="evenodd" d="' + oPath(tx(99)) + '"/>' +
      '<path fill="currentColor" fill-rule="evenodd" d="' + pPath + '"/>' +
      '<path fill="currentColor" d="' + hPath + '"/>' +
      '<path fill="currentColor" fill-rule="evenodd" d="' + oPath(tx(242)) + '"/>' +
      '<path fill="currentColor" d="' + sPath(tx(290)) + '"/>'
    );
  }

  // Clean crisp white stroke/line-art icons (viewBox 0 0 24 24, stroke="currentColor", stroke-width="1.6", fill="none")
  window.SP.ICONS = {
    // 16 Core Wheel Product Icons
    endpoint:
      '<rect x="4" y="4.5" width="16" height="10.5" rx="1.2"/>' +
      '<path d="M2 18.5h20l-2-3.5H4l-2 3.5z"/>',

    firewall:
      '<rect x="3.5" y="5.5" width="17" height="13" rx="1.4"/>' +
      '<rect x="6" y="8" width="4" height="2.6" rx="0.4"/>' +
      '<path d="M12.5 8.5h5.5M12.5 11h5.5M6 14h12M6 16.3h8.5"/>',

    mdr:
      '<circle cx="10.5" cy="10.5" r="6.5"/>' +
      '<path d="M15.3 15.3L20.5 20.5"/>' +
      '<path d="M6.2 10.5h2l1.1-2.5 1.8 4.8 1.2-2.3h2.3"/>',

    email:
      '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/>' +
      '<path d="M3.6 6.4L12 12.8l8.4-6.4"/>',

    'managed-risk':
      '<circle cx="12" cy="8.2" r="3.4"/>' +
      '<path d="M5.2 20c.3-3.6 3.1-5.8 6.8-5.8s6.5 2.2 6.8 5.8"/>' +
      '<path d="M9.7 14.5l2.3 2.4 2.3-2.4"/>',

    edr:
      '<rect x="3" y="4.5" width="18" height="15" rx="1.5"/>' +
      '<path d="M3 8.5h18"/>' +
      '<circle cx="5.5" cy="6.5" r="0.6" fill="currentColor" stroke="none"/>' +
      '<circle cx="7.8" cy="6.5" r="0.6" fill="currentColor" stroke="none"/>' +
      '<circle cx="10.1" cy="6.5" r="0.6" fill="currentColor" stroke="none"/>' +
      '<rect x="5.5" y="11" width="5.5" height="5.8" rx="0.6"/>' +
      '<path d="M13.2 11.5h5.3M13.2 14h4M13.2 16.5h5.3"/>',

    ndr:
      '<path d="M8.5 4h2.8l1.2 1.4H16a1 1 0 0 1 1 1v3.2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/>' +
      '<path d="M12 10.6v3.4M6 14h12M6 14v2.5M12 14v2.5M18 14v2.5"/>' +
      '<rect x="4.5" y="16.5" width="3" height="3" rx="0.5"/>' +
      '<rect x="10.5" y="16.5" width="3" height="3" rx="0.5"/>' +
      '<rect x="16.5" y="16.5" width="3" height="3" rx="0.5"/>',

    xdr:
      '<path d="M4.5 4.5v15h15"/>' +
      '<circle cx="8" cy="15" r="0.9" fill="currentColor" stroke="none"/>' +
      '<circle cx="10.2" cy="11.5" r="0.9" fill="currentColor" stroke="none"/>' +
      '<circle cx="12.5" cy="13.8" r="0.9" fill="currentColor" stroke="none"/>' +
      '<circle cx="14.5" cy="8.5" r="0.9" fill="currentColor" stroke="none"/>' +
      '<circle cx="16.8" cy="10.8" r="0.9" fill="currentColor" stroke="none"/>' +
      '<circle cx="18.2" cy="6.5" r="0.9" fill="currentColor" stroke="none"/>',

    'ai-defense':
      '<path d="M7.5 19.5h9"/>' +
      '<path d="M9.5 19.5v-2.2h4v2.2"/>' +
      '<path d="M10.8 17.3l-2.3-3.5"/>' +
      '<circle cx="7.8" cy="12.5" r="1.6"/>' +
      '<path d="M9.1 11.4l4.1-3.5"/>' +
      '<circle cx="14.4" cy="7" r="1.6"/>' +
      '<path d="M16 7h2.2l1.8-1.6M18.2 7l1.8 1.6"/>',

    switch:
      '<path d="M7.5 18.2h9.5a3.8 3.8 0 0 0 .8-7.5A5.4 5.4 0 0 0 7.3 9.2a4.1 4.1 0 0 0 .2 9z"/>',

    mobile:
      '<rect x="7" y="3" width="10" height="18" rx="1.8"/>' +
      '<path d="M10.5 5.5h3"/>' +
      '<circle cx="12" cy="18.3" r="0.8" fill="currentColor" stroke="none"/>',

    wireless:
      '<path d="M6.5 3.5h8l3.5 3.5v13.5a1 1 0 0 1-1 1H6.5a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1z"/>' +
      '<path d="M14.5 3.5V7H18"/>' +
      '<path d="M8.5 10.5h7M8.5 13.5h7M8.5 16.5h4.5"/>',

    'workspace-protection':
      '<rect x="8.5" y="4.5" width="7" height="4" rx="0.8"/>' +
      '<path d="M12 8.5v3.3M6.5 11.8h11M6.5 11.8v2.7M17.5 11.8v2.7"/>' +
      '<rect x="3.5" y="14.5" width="6" height="4.5" rx="0.8"/>' +
      '<rect x="14.5" y="14.5" width="6" height="4.5" rx="0.8"/>',

    itdr:
      '<path d="M12 10.8a1.6 1.6 0 0 1 1.6 1.6c0 2-.5 3.8-1.4 5.6"/>' +
      '<path d="M8.8 16.5c.3-1.3.4-2.6.4-4.1A2.8 2.8 0 0 1 12 9.6a2.8 2.8 0 0 1 2.8 2.8c0 1.4-.2 2.8-.6 4.1"/>' +
      '<path d="M6.5 14.5c.2-.8.3-1.5.3-2.3A5.2 5.2 0 0 1 12 7a5.2 5.2 0 0 1 5.2 5.2c0 .9-.1 1.8-.3 2.7"/>' +
      '<path d="M5.5 9.8A7.4 7.4 0 0 1 12 4.6a7.4 7.4 0 0 1 6.5 5.2"/>' +
      '<path d="M9.6 19.2c.6-.9 1-2 1.2-3.2"/>',

    'next-gen-siem':
      '<ellipse cx="12" cy="6.2" rx="6.5" ry="2.4"/>' +
      '<path d="M5.5 6.2v11.6c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4V6.2"/>' +
      '<path d="M5.5 10.1c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4"/>' +
      '<path d="M5.5 14c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4"/>',

    'ciso-advantage':
      '<circle cx="12" cy="12" r="2.8"/>' +
      '<path d="M19.4 13.4a7.7 7.7 0 0 0 .1-2.8l1.6-1.2-1.5-2.6-1.9.7a7.7 7.7 0 0 0-2.4-1.4L15 4h-3l-.3 2.1a7.7 7.7 0 0 0-2.4 1.4l-1.9-.7-1.5 2.6 1.6 1.2a7.7 7.7 0 0 0 0 2.8l-1.6 1.2 1.5 2.6 1.9-.7a7.7 7.7 0 0 0 2.4 1.4l.3 2.1h3l.3-2.1a7.7 7.7 0 0 0 2.4-1.4l1.9.7 1.5-2.6-1.6-1.2z"/>',

    // 8 Extra Icons for Future User-Added Products
    ztna:
      '<path d="M12 3.2l7 3v5.4c0 4.4-2.9 8-7 9.4-4.1-1.4-7-5-7-9.4V6.2l7-3z"/>' +
      '<rect x="9.5" y="11" width="5" height="4.2" rx="0.8"/>' +
      '<path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11"/>',

    server:
      '<rect x="4" y="4.5" width="16" height="6" rx="1.2"/>' +
      '<rect x="4" y="13.5" width="16" height="6" rx="1.2"/>' +
      '<circle cx="7.2" cy="7.5" r="0.8" fill="currentColor" stroke="none"/>' +
      '<circle cx="7.2" cy="16.5" r="0.8" fill="currentColor" stroke="none"/>' +
      '<path d="M11 7.5h6M11 16.5h6"/>',

    cloud:
      '<path d="M7 18.5h10a3.8 3.8 0 0 0 .8-7.5A5.4 5.4 0 0 0 7.2 9.4a4 4 0 0 0-.2 9.1z"/>' +
      '<path d="M12 11.5v4.5M10 13.5l2-2 2 2"/>',

    browser:
      '<rect x="3" y="4.5" width="18" height="15" rx="1.6"/>' +
      '<path d="M3 8.5h18"/>' +
      '<circle cx="5.8" cy="6.5" r="0.6" fill="currentColor" stroke="none"/>' +
      '<circle cx="8" cy="6.5" r="0.6" fill="currentColor" stroke="none"/>' +
      '<rect x="9.5" y="12.5" width="5" height="4" rx="0.6"/>' +
      '<path d="M10.5 12.5v-1.2a1.5 1.5 0 0 1 3 0v1.2"/>',

    phish:
      '<path d="M4 7.5l8 5.2 8-5.2"/>' +
      '<rect x="3.5" y="5.5" width="17" height="12.5" rx="1.4"/>' +
      '<path d="M17.5 14.5v3a2 2 0 0 1-4 0v-1"/>',

    dns:
      '<circle cx="12" cy="12" r="8.5"/>' +
      '<ellipse cx="12" cy="12" rx="3.8" ry="8.5"/>' +
      '<path d="M3.8 12h16.4M5 8.2h14M5 15.8h14"/>',

    advisory:
      '<rect x="5.5" y="4.5" width="13" height="16" rx="1.5"/>' +
      '<path d="M9 4.5V3.5h6v1"/>' +
      '<path d="M8.5 10.5l1.5 1.5 3-3M8.5 15.5h7"/>',

    shield:
      '<path d="M12 3.2l7 3v5.4c0 4.4-2.9 8-7 9.4-4.1-1.4-7-5-7-9.4V6.2l7-3z"/>' +
      '<path d="M9.2 12.2l2 2 3.8-4"/>',

    // 6 Visual Bento Feature Micro-Icons
    heartbeat:
      '<path d="M12 20.2s-7.2-4.6-8.6-9.1A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 8.6 4.3c-1.4 4.5-8.6 9.1-8.6 9.1z"/>' +
      '<path d="M6.8 11.6h2.4l1.3-2.6 2 5 1.4-2.4h3.3"/>',

    cpu:
      '<rect x="7" y="7" width="10" height="10" rx="1.6"/>' +
      '<rect x="10" y="10" width="4" height="4" rx="0.6"/>' +
      '<path d="M9.5 4v3M14.5 4v3M9.5 17v3M14.5 17v3M4 9.5h3M4 14.5h3M17 9.5h3M17 14.5h3"/>',

    sparkles:
      '<path d="M10.5 3.5c.8 4.2 2.8 6.2 7 7-4.2.8-6.2 2.8-7 7-.8-4.2-2.8-6.2-7-7 4.2-.8 6.2-2.8 7-7z"/>' +
      '<path d="M18.5 3.5c.3 1.7 1.1 2.5 2.8 2.8-1.7.3-2.5 1.1-2.8 2.8-.3-1.7-1.1-2.5-2.8-2.8 1.7-.3 2.5-1.1 2.8-2.8z"/>',

    terminal:
      '<rect x="3.5" y="4.5" width="17" height="15" rx="1.8"/>' +
      '<path d="M7.5 10l3 2.5-3 2.5M12.5 15h4"/>',

    rollback:
      '<path d="M4.5 11.5A7.5 7.5 0 1 1 6.7 17"/>' +
      '<path d="M4.5 6.5v5h5"/>' +
      '<path d="M11.5 9v3.5l2.5 1.5"/>',

    plug:
      '<path d="M9 3.5v4.5M15 3.5v4.5"/>' +
      '<path d="M6.5 8h11v2.8a5.5 5.5 0 0 1-11 0V8z"/>' +
      '<path d="M12 16.3V20.5"/>',

    lock:
      '<rect x="5" y="10.5" width="14" height="10" rx="1.8"/>' +
      '<path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>' +
      '<circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none"/>',

    radar:
      '<circle cx="12" cy="12" r="8.5"/>' +
      '<circle cx="12" cy="12" r="4.8"/>' +
      '<path d="M12 12l5.6-5.6"/>' +
      '<circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>',

    clock:
      '<circle cx="12" cy="12" r="8.5"/>' +
      '<path d="M12 7.2V12l3.4 2.1"/>',

    chart:
      '<path d="M4 19.5h16"/>' +
      '<rect x="5.5" y="12.5" width="3" height="7" rx="0.6"/>' +
      '<rect x="10.5" y="8.5" width="3" height="11" rx="0.6"/>' +
      '<rect x="15.5" y="5" width="3" height="14.5" rx="0.6"/>',

    globe:
      '<circle cx="12" cy="12" r="8.5"/>' +
      '<ellipse cx="12" cy="12" rx="4.2" ry="8.5"/>' +
      '<path d="M3.8 12h16.4M5.4 7.8h13.2M5.4 16.2h13.2"/>',

    wifi:
      '<path d="M3.6 9.6a12 12 0 0 1 16.8 0"/>' +
      '<path d="M6.7 13a7.8 7.8 0 0 1 10.6 0"/>' +
      '<path d="M9.8 16.2a3.4 3.4 0 0 1 4.4 0"/>' +
      '<circle cx="12" cy="19" r="1.1" fill="currentColor" stroke="none"/>'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  window.SP.escapeHtml = escapeHtml;

  window.SP.isRealBrowser = function () {
    return typeof window !== 'undefined' && typeof window.getComputedStyle === 'function';
  };

  window.SP.renderIcon = function (iconKey, size) {
    var sz = typeof size === 'number' && isFinite(size) && size > 0 ? size : 26;
    var safeKey = typeof iconKey === 'string' && iconKey ? iconKey : 'shield';
    var iconsMap = window.SP.ICONS || {};
    var markup = Object.prototype.hasOwnProperty.call(iconsMap, safeKey)
      ? iconsMap[safeKey]
      : iconsMap.shield;
    return (
      '<svg class="sp-icon sp-icon--' + escapeHtml(safeKey) + '" ' +
      'width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      markup +
      '</svg>'
    );
  };

  window.SP.renderIconSafe = function (iconKey, size) {
    if (typeof window.SP.renderIcon === 'function') {
      return window.SP.renderIcon(iconKey || 'shield', size || 22);
    }
    return '';
  };

  window.SP.getCategoryColor = function (catOrId, categoriesMapOrList) {
    if (catOrId && typeof catOrId === 'object' && catOrId.color) {
      return catOrId.color;
    }
    var id = typeof catOrId === 'string' ? catOrId : (catOrId && catOrId.id);
    if (!id) return '#005BC8';
    var src = categoriesMapOrList || window.SP.CATEGORIES || [];
    if (Array.isArray(src)) {
      for (var i = 0; i < src.length; i++) {
        if (src[i] && src[i].id === id && src[i].color) return src[i].color;
      }
    } else if (src[id] && src[id].color) {
      return src[id].color;
    }
    var cats = window.SP.CATEGORIES || [];
    for (var j = 0; j < cats.length; j++) {
      if (cats[j] && cats[j].id === id && cats[j].color) return cats[j].color;
    }
    return '#005BC8';
  };

  window.SP.resolveFallbackState = function (snapshot) {
    if (snapshot && Array.isArray(snapshot.products)) {
      return snapshot;
    }
    var right = Array.isArray(window.SP.PRODUCTS_RIGHT) ? window.SP.PRODUCTS_RIGHT : [];
    var left = Array.isArray(window.SP.PRODUCTS_LEFT) ? window.SP.PRODUCTS_LEFT : [];
    return {
      products: right.concat(left),
      categories: window.SP.CATEGORIES || [],
      useCases: window.SP.USE_CASES || [],
      coreLayers: window.SP.CORE_LAYERS || [],
      segments: window.SP.SEGMENTS || [],
      fusionData: window.SP.FUSION_DATA || null
    };
  };

  // Full Sophos Shield + Geometric SOPHOS Wordmark SVG
  window.SP.renderSophosLogo = function (height) {
    var h = typeof height === 'number' && height > 0 ? height : 24;
    var w = Math.round((h * 336) / 36);
    return (
      '<svg class="sp-sophos-logo" width="' + w + '" height="' + h + '" viewBox="0 0 336 36" ' +
      'fill="currentColor" aria-label="SOPHOS" role="img">' +
      '<path fill="currentColor" fill-rule="evenodd" d="' + SHIELD_PATH + '"/>' +
      buildWordmarkMarkup(0) +
      '</svg>'
    );
  };

  // Compact Sophos Shield prefix badge
  window.SP.renderMiniShield = function (height) {
    var h = typeof height === 'number' && height > 0 ? height : 14;
    var w = Math.round((h * 46) / 36);
    return (
      '<svg class="sp-mini-shield" width="' + w + '" height="' + h + '" viewBox="0 0 46 36" ' +
      'fill="currentColor" aria-hidden="true">' +
      '<path fill="currentColor" fill-rule="evenodd" d="' + SHIELD_PATH + '"/>' +
      '</svg>'
    );
  };

  // Internal helper exposed for wheel.js SVG label group composition (avoids nested SVG scaling quirks)
  window.SP._LOGO_GEOM = {
    shieldPath: SHIELD_PATH,
    buildWordmarkMarkup: buildWordmarkMarkup,
    aspectWidth: 336,
    aspectHeight: 36,
    wordmarkStartX: 52
  };
})();
