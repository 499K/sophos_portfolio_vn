window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — 2.5D Isometric Vector Hardware & Zone/Plaque Sprite Primitives
 * Pure inline SVG vector art with declarative hardware/plaque/header bounding boxes.
 */
(function (SP) {
  'use strict';

  var STAGE_VIEWBOX = { x: 0, y: 0, w: 1580, h: 1005 };

  // Shallow editorial isometric projection constants (approx. 20 deg elevation)
  var ISO_X = 0.94;
  var ISO_Y = 0.33;

  // Authentic Sophos Shield mark in 46x36 viewBox coordinates (even-odd cutouts)
  var SHIELD_VERTS = {
    outer: [
      [2, 3.2], [2, 2], [3.2, 2], [42.8, 2], [44, 2], [44, 3.2],
      [44, 17.6], [44, 24.4], [35.2, 30.2], [23, 34],
      [10.8, 30.2], [2, 24.4], [2, 17.6]
    ],
    bar1: [[20.0, 8.2], [36.0, 8.2], [28.0, 13.8], [12.0, 13.8]],
    bar2: [[20.0, 16.2], [36.0, 16.2], [27.6, 21.8], [11.6, 21.8]]
  };

  var DEFAULT_ACCENTS = {
    wan: '#3B82F6',
    firewall: '#005BC8',
    remote: '#7C3AED',
    switch: '#2563EB',
    ndr: '#D97706',
    wireless: '#059669',
    endpoints: '#475569',
    endpoint: '#2563EB',
    ep: '#2563EB',
    edr: '#0284C7',
    xdr: '#7C3AED',
    mdr: '#0F766E',
    fw: '#005BC8',
    fusion: '#4F46E5',
    assets: '#475569',
    'threat-cloud': '#DC2626',
    'ecosystem-sources': '#4F46E5',
    'branch-firewall': '#005BC8',
    'ho-users-ep': '#2563EB',
    'ho-servers-ep': '#4F46E5',
    'branch-users-ep': '#0284C7',
    'remote-users-ep': '#7C3AED',
    'idp-entra': '#2563EB',
    'ad-directory': '#0F766E',
    'ztna-broker': '#7C3AED',
    'ztna-gateway': '#6D28D9',
    'protected-browser': '#0284C7'
  };

  var DEFAULT_HARDWARE_BOUNDS = { minX: -58, maxX: 58, minY: -34, maxY: 24 };

  var HARDWARE_BOUNDS = {
    firewall: { minX: -76, maxX: 76, minY: -45, maxY: 24 },
    'core-switch': { minX: -66, maxX: 66, minY: -36, maxY: 24 },
    'access-switch': { minX: -68, maxX: 68, minY: -38, maxY: 24 },
    'wireless-ap': { minX: -74, maxX: 74, minY: -44, maxY: 30 },
    ndr: { minX: -74, maxX: 72, minY: -42, maxY: 30 },
    'server-rack': { minX: -76, maxX: 76, minY: -42, maxY: 26 },
    servers: { minX: -76, maxX: 76, minY: -42, maxY: 26 },
    'wired-users': { minX: -74, maxX: 74, minY: -34, maxY: 25 },
    users: { minX: -74, maxX: 74, minY: -34, maxY: 25 },
    'wireless-clients': { minX: -74, maxX: 74, minY: -36, maxY: 25 },
    cloud: { minX: -70, maxX: 70, minY: -34, maxY: 25 },
    'web-server': { minX: -61, maxX: 61, minY: -37, maxY: 24 },
    'email-server': { minX: -61, maxX: 61, minY: -37, maxY: 24 },
    'iot-ot-devices': { minX: -58, maxX: 58, minY: -32, maxY: 24 },
    'legacy-systems': { minX: -58, maxX: 58, minY: -32, maxY: 24 },
    'sdwan-branches': { minX: -62, maxX: 62, minY: -36, maxY: 23 },
    'remote-vpn': { minX: -62, maxX: 62, minY: -31, maxY: 23 },
    'ztna-access': { minX: -62, maxX: 62, minY: -31, maxY: 23 },
    'secops-endpoint': { minX: -62, maxX: 62, minY: -32, maxY: 23 },
    'secops-edr': { minX: -62, maxX: 62, minY: -32, maxY: 23 },
    'secops-xdr': { minX: -62, maxX: 62, minY: -32, maxY: 23 },
    'secops-mdr': { minX: -62, maxX: 62, minY: -32, maxY: 23 },
    'threat-cloud': { minX: -62, maxX: 62, minY: -32, maxY: 23 },
    'ecosystem-sources': { minX: -62, maxX: 62, minY: -32, maxY: 23 },
    'internal-firewall': { minX: -61, maxX: 61, minY: -38, maxY: 22 },
    'sophos-fusion': { minX: -60, maxX: 60, minY: -32, maxY: 22 },
    'branch-firewall': { minX: -50, maxX: 50, minY: -36, maxY: 23 },
    'ho-users-ep': { minX: -68, maxX: 68, minY: -39, maxY: 25 },
    'ho-servers-ep': { minX: -72, maxX: 72, minY: -44, maxY: 27 },
    'branch-users-ep': { minX: -63, maxX: 63, minY: -37, maxY: 24 },
    'remote-users-ep': { minX: -60, maxX: 60, minY: -31, maxY: 23 },
    'idp-entra': { minX: -62, maxX: 62, minY: -34, maxY: 24 },
    'ad-directory': { minX: -60, maxX: 60, minY: -38, maxY: 24 },
    'ztna-broker': { minX: -62, maxX: 62, minY: -36, maxY: 24 },
    'ztna-gateway': { minX: -60, maxX: 60, minY: -36, maxY: 24 },
    'protected-browser': { minX: -60, maxX: 60, minY: -34, maxY: 24 }
  };

  // ---------------------------------------------------------------------------
  // Pure Formatting & Isometric Projection Helpers
  // ---------------------------------------------------------------------------
  function r2(n) {
    return Math.round(n * 100) / 100;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function iso(u, v, z, ox, oy) {
    return [
      r2((ox || 0) + (u - v) * ISO_X),
      r2((oy || 0) + (u + v) * ISO_Y - (z || 0))
    ];
  }

  function ptsAttr(pts) {
    var out = [];
    for (var i = 0; i < pts.length; i++) {
      out.push(r2(pts[i][0]) + ',' + r2(pts[i][1]));
    }
    return out.join(' ');
  }

  function poly(pts, fill, stroke, strokeW, extra) {
    var sAttr = stroke ? ' stroke="' + stroke + '" stroke-width="' + (strokeW || 1.5) + '" stroke-linejoin="round"' : ' stroke="none"';
    return '<polygon points="' + ptsAttr(pts) + '" fill="' + fill + '"' + sAttr + (extra ? ' ' + extra : '') + '/>';
  }

  function lineSeg(p1, p2, stroke, strokeW, extra) {
    return (
      '<line x1="' + r2(p1[0]) + '" y1="' + r2(p1[1]) + '" x2="' + r2(p2[0]) + '" y2="' + r2(p2[1]) + '" ' +
      'stroke="' + stroke + '" stroke-width="' + (strokeW || 1.2) + '" stroke-linecap="round"' +
      (extra ? ' ' + extra : '') + '/>'
    );
  }

  function topRect(u1, v1, u2, v2, z, ox, oy) {
    return [
      iso(u1, v1, z, ox, oy),
      iso(u2, v1, z, ox, oy),
      iso(u2, v2, z, ox, oy),
      iso(u1, v2, z, ox, oy)
    ];
  }

  function frontFaceRect(u1, u2, v, z1, z2, ox, oy) {
    return [
      iso(u1, v, z2, ox, oy),
      iso(u2, v, z2, ox, oy),
      iso(u2, v, z1, ox, oy),
      iso(u1, v, z1, ox, oy)
    ];
  }

  function rightFaceRect(u, v1, v2, z1, z2, ox, oy) {
    return [
      iso(u, v2, z2, ox, oy),
      iso(u, v1, z2, ox, oy),
      iso(u, v1, z1, ox, oy),
      iso(u, v2, z1, ox, oy)
    ];
  }

  function renderIsoBox(w, d, h, ox, oy, opts) {
    var o = opts || {};
    var ink = o.ink || '#1F1E1B';
    var sw = o.strokeW || 1.65;
    var topFill = o.topFill || '#FFFFFF';
    var frontFill = o.frontFill || '#E2E8F0';
    var rightFill = o.rightFill || '#CBD5E1';

    var pBackTop = iso(-w, -d, h, ox, oy);
    var pRightTop = iso(w, -d, h, ox, oy);
    var pFrontTop = iso(w, d, h, ox, oy);
    var pLeftTop = iso(-w, d, h, ox, oy);

    var pRightBot = iso(w, -d, 0, ox, oy);
    var pFrontBot = iso(w, d, 0, ox, oy);
    var pLeftBot = iso(-w, d, 0, ox, oy);

    var html = [];
    // Right side face
    html.push(poly([pFrontTop, pRightTop, pRightBot, pFrontBot], rightFill, ink, sw));
    // Front-left face
    html.push(poly([pLeftTop, pFrontTop, pFrontBot, pLeftBot], frontFill, ink, sw));
    // Top face
    html.push(poly([pBackTop, pRightTop, pFrontTop, pLeftTop], topFill, ink, sw));

    // Crisp rim specular edge along top-front & top-left ridge
    if (o.ridge !== false) {
      html.push(
        '<polyline points="' + ptsAttr([pLeftTop, pFrontTop, pRightTop]) + '" ' +
        'fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.65" stroke-linejoin="round"/>'
      );
    }

    // Optional flush front-side rack flanges (avoid asymmetrical rear-corner ears)
    if (o.rackEars) {
      var earColor = o.earFill || '#CBD5E1';
      var eL = [
        iso(-w - 2.6, d - 1.5, h - 1.5, ox, oy),
        iso(-w, d, h - 1.5, ox, oy),
        iso(-w, d, 1.5, ox, oy),
        iso(-w - 2.6, d - 1.5, 1.5, ox, oy)
      ];
      html.push(poly(eL, earColor, ink, 1.25));
    }

    return html.join('');
  }

  function renderIsoShieldOnTop(cu, cv, scale, z, ox, oy, fill) {
    function mapPt(sx, sy) {
      return iso(cu + (sx - 23) * scale, cv + (sy - 18) * scale, z, ox, oy);
    }
    var oPts = SHIELD_VERTS.outer;
    var p0 = mapPt(oPts[0][0], oPts[0][1]);
    var c1 = mapPt(oPts[1][0], oPts[1][1]);
    var p2 = mapPt(oPts[2][0], oPts[2][1]);
    var p3 = mapPt(oPts[3][0], oPts[3][1]);
    var c4 = mapPt(oPts[4][0], oPts[4][1]);
    var p5 = mapPt(oPts[5][0], oPts[5][1]);
    var p6 = mapPt(oPts[6][0], oPts[6][1]);
    var c7 = mapPt(oPts[7][0], oPts[7][1]);
    var c8 = mapPt(oPts[8][0], oPts[8][1]);
    var p9 = mapPt(oPts[9][0], oPts[9][1]);
    var c10 = mapPt(oPts[10][0], oPts[10][1]);
    var c11 = mapPt(oPts[11][0], oPts[11][1]);
    var p12 = mapPt(oPts[12][0], oPts[12][1]);

    var d =
      'M ' + p0[0] + ' ' + p0[1] +
      ' Q ' + c1[0] + ' ' + c1[1] + ' ' + p2[0] + ' ' + p2[1] +
      ' L ' + p3[0] + ' ' + p3[1] +
      ' Q ' + c4[0] + ' ' + c4[1] + ' ' + p5[0] + ' ' + p5[1] +
      ' L ' + p6[0] + ' ' + p6[1] +
      ' C ' + c7[0] + ' ' + c7[1] + ' ' + c8[0] + ' ' + c8[1] + ' ' + p9[0] + ' ' + p9[1] +
      ' C ' + c10[0] + ' ' + c10[1] + ' ' + c11[0] + ' ' + c11[1] + ' ' + p12[0] + ' ' + p12[1] + ' Z';

    function subPoly(arr) {
      var mapped = [];
      for (var i = 0; i < arr.length; i++) {
        mapped.push(mapPt(arr[i][0], arr[i][1]));
      }
      return ' M ' + mapped[0][0] + ' ' + mapped[0][1] +
        ' L ' + mapped[1][0] + ' ' + mapped[1][1] +
        ' L ' + mapped[2][0] + ' ' + mapped[2][1] +
        ' L ' + mapped[3][0] + ' ' + mapped[3][1] + ' Z';
    }

    var fullD = d + subPoly(SHIELD_VERTS.bar1) + subPoly(SHIELD_VERTS.bar2);
    return '<path d="' + fullD + '" fill="' + (fill || '#005BC8') + '" fill-rule="evenodd" stroke="none"/>';
  }

  function renderUprightMiniShield(cx, cy, hPx, fill, stroke) {
    var s = hPx / 36;
    var tx = cx - 23 * s;
    var ty = cy - 18 * s;
    var d =
      'M 2 3.2 C 2 2.4 2.4 2 3.2 2 H 42.8 C 43.6 2 44 2.4 44 3.2 V 17.6 C 44 24.4 35.2 30.2 23 34 C 10.8 30.2 2 24.4 2 17.6 Z ' +
      'M 20.0 8.2 H 36.0 L 28.0 13.8 H 12.0 Z ' +
      'M 20.0 16.2 H 36.0 L 27.6 21.8 H 11.6 Z';
    return (
      '<g transform="translate(' + r2(tx) + ',' + r2(ty) + ') scale(' + r2(s) + ')">' +
      '<path d="' + d + '" fill="' + (fill || '#005BC8') + '" fill-rule="evenodd" ' +
      'stroke="' + (stroke || '#1F1E1B') + '" stroke-width="' + r2(1.4 / s) + '" stroke-linejoin="round"/>' +
      '</g>'
    );
  }

  // Shared isometric port-bank renderer for Firewall & Switches
  function renderIsoPorts(opts) {
    var cols = opts.cols;
    var rows = opts.rows || 1;
    var uStart = opts.uStart;
    var uStep = opts.uStep;
    var uWidth = opts.uWidth;
    var v = opts.v;
    var zTop = opts.zTop;
    var zStep = opts.zStep || 4.8;
    var pH = opts.portH || 3.6;
    var ox = opts.ox || 0;
    var oy = opts.oy || 0;
    var ledFn = opts.ledFn;
    var portFill = opts.portFill || '#0F172A';
    var bezelStroke = opts.bezelStroke || '#334155';

    var out = [];
    for (var row = 0; row < rows; row++) {
      var z2 = zTop - row * zStep;
      var z1 = z2 - pH;
      for (var col = 0; col < cols; col++) {
        var u1 = uStart + col * uStep;
        var u2 = u1 + uWidth;
        out.push(poly(frontFaceRect(u1, u2, v, z1, z2, ox, oy), portFill, bezelStroke, 0.55));
        if (ledFn) {
          var ledColor = ledFn(row, col);
          if (ledColor) {
            var lPt = iso((u1 + u2) * 0.5, v, z2 + 1.0, ox, oy);
            out.push('<circle cx="' + lPt[0] + '" cy="' + lPt[1] + '" r="1.05" fill="' + ledColor + '"/>');
          }
        }
      }
    }
    return out.join('');
  }

  // Shared stylized pastel user figure (head + shoulders/torso)
  function renderUserFigure(cx, cy, shirtColor, scale) {
    var s = scale || 1;
    var sw = r2(1.45 / s);
    return (
      '<g transform="translate(' + r2(cx) + ',' + r2(cy) + ') scale(' + r2(s) + ')">' +
      '<ellipse cx="0.5" cy="9.5" rx="7.5" ry="2.6" fill="#1F1E1B" opacity="0.14"/>' +
      '<path d="M -6.5 8.5 C -6.5 2.5 -4.2 -0.5 0 -0.5 C 4.2 -0.5 6.5 2.5 6.5 8.5 Z" ' +
      'fill="' + shirtColor + '" stroke="#1F1E1B" stroke-width="' + sw + '" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="-5.2" r="4.3" fill="#FDE6D8" stroke="#1F1E1B" stroke-width="' + sw + '"/>' +
      '<path d="M -3.9 -6.2 C -3.4 -9.4 3.4 -9.4 3.9 -6.2 C 2.1 -7.2 -2.1 -7.2 -3.9 -6.2 Z" fill="#3F3B34" stroke="none"/>' +
      '</g>'
    );
  }

  // Shared side cooling vents
  function renderSideVents(u, vStart, vEnd, zTop, count, zStep, ox, oy, stroke) {
    var out = [];
    for (var i = 0; i < count; i++) {
      var z = zTop - i * zStep;
      out.push(lineSeg(iso(u, vStart, z, ox, oy), iso(u, vEnd, z, ox, oy), stroke || '#334155', 1.1));
    }
    return out.join('');
  }

  // ---------------------------------------------------------------------------
  // 1. renderDefsSvg()
  // ---------------------------------------------------------------------------
  function renderDefsSvg() {
    return (
      '<defs>' +
      '<pattern id="sp-iso-diamond-grid" width="64" height="37" patternUnits="userSpaceOnUse">' +
      '<rect width="64" height="37" fill="#F7F5EE"/>' +
      '<path d="M 32 0 L 64 18.5 L 32 37 L 0 18.5 Z" fill="none" stroke="#E5DFD2" stroke-width="0.9"/>' +
      '</pattern>' +

      '<filter id="sp-iso-drop-shadow" x="-20%" y="-20%" width="140%" height="150%">' +
      '<feGaussianBlur in="SourceAlpha" stdDeviation="3"/>' +
      '<feOffset dx="2" dy="4" result="offsetblur"/>' +
      '<feFlood flood-color="#1F1E1B" flood-opacity="0.14"/>' +
      '<feComposite in2="offsetblur" operator="in"/>' +
      '<feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>' +
      '</filter>' +

      '<linearGradient id="sp-grad-glacier" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#FFFFFF"/>' +
      '<stop offset="100%" stop-color="#EAF1FB"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#1471E6"/>' +
      '<stop offset="100%" stop-color="#004BA8"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-switch" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#EEF2FF"/>' +
      '<stop offset="100%" stop-color="#C5D1F7"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-ndr" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#FDE2C4"/>' +
      '<stop offset="100%" stop-color="#F3B778"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-mint" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#E7F7EB"/>' +
      '<stop offset="100%" stop-color="#B6E1B3"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-lavender" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#EDE7FC"/>' +
      '<stop offset="100%" stop-color="#C4B5EC"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-slate" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#334155"/>' +
      '<stop offset="100%" stop-color="#1E293B"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-secops-ep" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#3B82F6"/>' +
      '<stop offset="100%" stop-color="#1D4ED8"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-secops-edr" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#0EA5E9"/>' +
      '<stop offset="100%" stop-color="#0369A1"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-secops-xdr" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#A78BFA"/>' +
      '<stop offset="100%" stop-color="#6D28D9"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-secops-mdr" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#14B8A6"/>' +
      '<stop offset="100%" stop-color="#0F766E"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-fusion" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#6366F1"/>' +
      '<stop offset="100%" stop-color="#4338CA"/>' +
      '</linearGradient>' +

      '<linearGradient id="sp-grad-threat" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#EF4444"/>' +
      '<stop offset="100%" stop-color="#991B1B"/>' +
      '</linearGradient>' +
      '</defs>'
    );
  }

  // ---------------------------------------------------------------------------
  // 2. renderZoneSvg(zone) & getZoneHeaderSafeRects(zone)
  // ---------------------------------------------------------------------------
  var MODEL1_ZONE_IDS = {
    'zone-wan': true,
    'zone-sdwan': true,
    'zone-edge': true,
    'zone-dmz': true,
    'zone-hybrid': true,
    'zone-dc': true,
    'zone-dc-fw': true,
    'zone-core': true,
    'zone-ndr': true,
    'zone-office': true,
    'zone-wireless': true,
    'zone-iot': true
  };

  /** Computes shared layout & bounding rects for zone badges and header tags. */
  function computeZoneHeaderLayout(zone) {
    var r = (zone && zone.svgRect) || [0, 0, 240, 140, 20];
    var x = r[0];
    var y = r[1];
    var w = r[2];
    var h = r[3];
    var rx = r[4] != null ? r[4] : 20;
    var tag = (zone && (zone.tagLabel || zone.label)) || '';

    var isLegacyModel1Zone = Boolean(
      zone &&
      MODEL1_ZONE_IDS[zone.id] &&
      !zone.badge &&
      !zone.rightBadge &&
      !zone.accentBg &&
      !zone.layer
    );

    var badges = [];
    var tags = [];
    var layout = {
      x: x,
      y: y,
      w: w,
      h: h,
      rx: rx,
      tag: tag,
      isLegacyModel1Zone: isLegacyModel1Zone,
      podTag: null,
      legacyTag: null,
      extBadge: null,
      extRightBadge: null,
      extTag: null,
      badges: badges,
      tags: tags
    };

    if (!zone) return layout;

    if (isLegacyModel1Zone) {
      var isIotZone = zone.id === 'zone-iot';
      var isNdrZone = zone.id === 'zone-ndr';
      var isSdwanZone = zone.id === 'zone-sdwan';
      var isHybridZone = zone.id === 'zone-hybrid';
      var isDcFwZone = zone.id === 'zone-dc-fw';

      layout.fill = zone.color || '#EFECE4';
      layout.bgOpacity = isNdrZone
        ? '0.55'
        : (isIotZone
          ? '0.50'
          : ((isSdwanZone || isHybridZone)
            ? '0.48'
            : (isDcFwZone ? '0.46' : '0.42')));
      layout.bgStroke = (isNdrZone || isIotZone)
        ? '#D97706'
        : (isSdwanZone
          ? '#0284C7'
          : (isHybridZone
            ? '#7C3AED'
            : (isDcFwZone ? '#005BC8' : '#CBC4B4')));
      layout.tagFill = isNdrZone ? '#B45309' : '#6B655B';

      var podTag = isIotZone
        ? { text: 'NO AGENT · NDR', fill: '#B45309' }
        : (isSdwanZone
          ? { text: 'DUAL-ISP OVERLAY', fill: '#0369A1' }
          : (isHybridZone ? { text: 'HYBRID · ZERO TRUST', fill: '#6D28D9' } : null));
      if (podTag) {
        var px = r2(x + w - 14);
        var py = r2(y + 19);
        var pw = r2(podTag.text.length * 6.0);
        layout.podTag = {
          text: podTag.text,
          fill: podTag.fill,
          x: px,
          y: py
        };
        tags.push({
          kind: 'pod-tag',
          text: podTag.text,
          x: r2(px - pw),
          y: r2(py - 10),
          width: pw,
          height: 13,
          minX: r2(px - pw),
          maxX: px,
          minY: r2(py - 10),
          maxY: r2(py + 3)
        });
      }

      if (tag) {
        var tagStr = String(tag).toUpperCase();
        var tx = r2(x + 14);
        var ty = r2(y + 19);
        if (zone.id === 'zone-core' && tagStr.indexOf('&') !== -1) {
          var splitIdx = tagStr.indexOf('&');
          var line1 = tagStr.slice(0, splitIdx).trim();
          var line2 = tagStr.slice(splitIdx).trim();
          var twoLineW = r2(Math.max(line1.length, line2.length) * 6.6);
          layout.legacyTag = {
            x: tx,
            y: ty,
            multiline: true,
            line1: line1,
            line2: line2
          };
          tags.push({
            kind: 'tag',
            text: tagStr,
            x: tx,
            y: r2(ty - 10),
            width: twoLineW,
            height: 25,
            minX: tx,
            maxX: r2(tx + twoLineW),
            minY: r2(ty - 10),
            maxY: r2(ty + 15)
          });
        } else {
          var singleW = r2(tagStr.length * 6.6);
          layout.legacyTag = {
            x: tx,
            y: ty,
            multiline: false,
            text: tagStr
          };
          tags.push({
            kind: 'tag',
            text: tagStr,
            x: tx,
            y: r2(ty - 10),
            width: singleW,
            height: 13,
            minX: tx,
            maxX: r2(tx + singleW),
            minY: r2(ty - 10),
            maxY: r2(ty + 3)
          });
        }
      }
      return layout;
    }

    var isBottomHeader = zone.headerPos === 'bottom';
    var isRightHeader = zone.headerAlign === 'right';
    layout.extFill = zone.accentBg || zone.color || '#EFECE4';
    layout.extOpacity = zone.bgOpacity != null ? String(zone.bgOpacity) : '0.48';
    layout.extStroke = zone.borderColor || '#CBC4B4';
    layout.extTagFill = zone.tagColor || '#475569';
    layout.isBottomHeader = isBottomHeader;
    layout.isRightHeader = isRightHeader;

    if (zone.badge) {
      var badgeTxt = String(zone.badge).toUpperCase();
      var badgeCol = zone.badgeColor || zone.borderColor || '#475569';
      var bW = Math.max(76, Math.ceil(badgeTxt.length * 7.55 + 32));
      var bX = isRightHeader ? r2(x + w - 14 - bW) : r2(x + 14);
      var bY = isBottomHeader ? r2(y + h - 54) : r2(y + 12);
      layout.extBadge = {
        text: badgeTxt,
        color: badgeCol,
        x: bX,
        y: bY,
        w: bW,
        h: 20
      };
      badges.push({
        kind: 'badge',
        text: badgeTxt,
        x: bX,
        y: bY,
        width: bW,
        height: 20,
        minX: bX,
        maxX: r2(bX + bW),
        minY: bY,
        maxY: r2(bY + 20)
      });
    }

    if (zone.rightBadge) {
      var rbTxt = String(zone.rightBadge).toUpperCase();
      var rbCol = zone.rightBadgeColor || zone.borderColor || '#0F766E';
      var rbW = Math.max(76, Math.ceil(rbTxt.length * 7.55 + 32));
      var rbX = r2(x + w - 14 - rbW);
      var rbY = isBottomHeader ? r2(y + h - 54) : r2(y + 12);
      layout.extRightBadge = {
        text: rbTxt,
        color: rbCol,
        x: rbX,
        y: rbY,
        w: rbW,
        h: 20
      };
      badges.push({
        kind: 'right-badge',
        text: rbTxt,
        x: rbX,
        y: rbY,
        width: rbW,
        height: 20,
        minX: rbX,
        maxX: r2(rbX + rbW),
        minY: rbY,
        maxY: r2(rbY + 20)
      });
    }

    if (tag) {
      var extTagStr = String(tag).toUpperCase();
      var tagX = isRightHeader ? r2(x + w - 16) : (zone.badge ? r2(x + 16) : r2(x + 14));
      var tagY = isBottomHeader ? r2(y + h - 16) : (zone.badge ? r2(y + 47) : r2(y + 19));
      var tagSize = zone.badge ? '9.8' : '10.2';
      var tagW = r2(extTagStr.length * (zone.badge ? 9.8 : 10.2) * 0.65);
      var tMinX = isRightHeader ? r2(tagX - tagW) : tagX;
      var tMaxX = isRightHeader ? tagX : r2(tagX + tagW);
      layout.extTag = {
        text: extTagStr,
        x: tagX,
        y: tagY,
        size: tagSize,
        anchorAttr: isRightHeader ? ' text-anchor="end"' : ''
      };
      tags.push({
        kind: 'tag',
        text: extTagStr,
        x: tMinX,
        y: r2(tagY - 10),
        width: tagW,
        height: 13,
        minX: tMinX,
        maxX: tMaxX,
        minY: r2(tagY - 10),
        maxY: r2(tagY + 3)
      });
    }

    return layout;
  }

  /** Returns exact SVG bounding rects `{ badges, tags }` for zone header elements. */
  function getZoneHeaderSafeRects(zone) {
    if (!zone) return { badges: [], tags: [] };
    var layout = computeZoneHeaderLayout(zone);
    return {
      badges: layout.badges,
      tags: layout.tags
    };
  }

  function renderZoneSvg(zone) {
    if (!zone) return '';
    var layout = computeZoneHeaderLayout(zone);
    var x = layout.x;
    var y = layout.y;
    var w = layout.w;
    var h = layout.h;
    var rx = layout.rx;

    if (layout.isLegacyModel1Zone) {
      var parts = [
        '<g class="sp-iso-zone" data-zone-id="' + esc(zone.id) + '">',
        '<rect class="sp-iso-zone-bg" x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(h) + '" rx="' + r2(rx) + '" ' +
        'fill="' + esc(layout.fill) + '" fill-opacity="' + layout.bgOpacity + '" stroke="' + layout.bgStroke + '" stroke-width="1.4" stroke-dasharray="6 5"/>'
      ];

      if (layout.podTag) {
        parts.push(
          '<text class="sp-iso-zone-pod-tag" x="' + layout.podTag.x + '" y="' + layout.podTag.y + '" text-anchor="end" ' +
          'font-size="9.2" font-weight="700" letter-spacing="0.055em" fill="' + layout.podTag.fill + '">' + esc(layout.podTag.text) + '</text>'
        );
      }

      if (layout.legacyTag) {
        if (layout.legacyTag.multiline) {
          parts.push(
            '<text class="sp-iso-zone-tag" x="' + layout.legacyTag.x + '" y="' + layout.legacyTag.y + '" ' +
            'font-size="10.2" font-weight="700" letter-spacing="0.055em" fill="' + layout.tagFill + '">' +
            '<tspan x="' + layout.legacyTag.x + '" dy="0">' + esc(layout.legacyTag.line1) + '</tspan>' +
            '<tspan x="' + layout.legacyTag.x + '" dy="12">' + esc(layout.legacyTag.line2) + '</tspan>' +
            '</text>'
          );
        } else {
          parts.push(
            '<text class="sp-iso-zone-tag" x="' + layout.legacyTag.x + '" y="' + layout.legacyTag.y + '" ' +
            'font-size="10.2" font-weight="700" letter-spacing="0.055em" fill="' + layout.tagFill + '">' + esc(layout.legacyTag.text) + '</text>'
          );
        }
      }

      parts.push('</g>');
      return parts.join('');
    }

    var extParts = [
      '<g class="sp-iso-zone" data-zone-id="' + esc(zone.id) + '">',
      '<rect class="sp-iso-zone-bg" x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(h) + '" rx="' + r2(rx) + '" ' +
      'fill="' + esc(layout.extFill) + '" fill-opacity="' + esc(layout.extOpacity) + '" stroke="' + esc(layout.extStroke) + '" stroke-width="1.5" stroke-dasharray="6 5"/>'
    ];

    if (layout.extBadge) {
      var b = layout.extBadge;
      extParts.push(
        '<g class="sp-iso-zone-badge">' +
        '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="20" rx="10" fill="#FFFFFF" stroke="' + esc(b.color) + '" stroke-width="1.35"/>' +
        '<circle cx="' + r2(b.x + 10) + '" cy="' + r2(b.y + 10) + '" r="2.8" fill="' + esc(b.color) + '"/>' +
        '<text x="' + r2(b.x + 18) + '" y="' + r2(b.y + 13.4) + '" font-size="9.5" font-weight="700" letter-spacing="0.04em" fill="' + esc(b.color) + '">' + esc(b.text) + '</text>' +
        '</g>'
      );
    }

    if (layout.extRightBadge) {
      var rb = layout.extRightBadge;
      extParts.push(
        '<g class="sp-iso-zone-right-badge">' +
        '<rect x="' + rb.x + '" y="' + rb.y + '" width="' + rb.w + '" height="20" rx="10" fill="#FFFFFF" stroke="' + esc(rb.color) + '" stroke-width="1.35"/>' +
        '<circle cx="' + r2(rb.x + 10) + '" cy="' + r2(rb.y + 10) + '" r="2.8" fill="' + esc(rb.color) + '"/>' +
        '<text class="sp-iso-zone-pod-tag" x="' + r2(rb.x + 18) + '" y="' + r2(rb.y + 13.4) + '" font-size="9.5" font-weight="700" letter-spacing="0.04em" fill="' + esc(rb.color) + '">' + esc(rb.text) + '</text>' +
        '</g>'
      );
    }

    if (layout.extTag) {
      var et = layout.extTag;
      extParts.push(
        '<text class="sp-iso-zone-tag" x="' + et.x + '" y="' + et.y + '"' + et.anchorAttr + ' ' +
        'font-size="' + et.size + '" font-weight="700" letter-spacing="0.055em" fill="' + esc(layout.extTagFill) + '">' + esc(et.text) + '</text>'
      );
    }

    extParts.push('</g>');
    return extParts.join('');
  }

  // Shared DMZ platform tray + compact left-rear enterprise server tower
  function renderDmzBaseAndTower(opts) {
    var ox = 0;
    var oy = 2;
    var html = [];

    // Isometric DMZ tray
    html.push(renderIsoBox(42, 22, 6, ox, oy, {
      topFill: opts.topFill,
      frontFill: opts.frontFill,
      rightFill: opts.rightFill
    }));

    // Compact Enterprise Server Tower on left-rear (max top y ~ -36.4, clear of y = -50 arrow)
    var rw = 13;
    var rd = 9.5;
    var rh = 18;
    var base = iso(-17, -4, 6, ox, oy);
    html.push(renderIsoBox(rw, rd, rh, base[0], base[1], {
      topFill: '#E2E8F0',
      frontFill: 'url(#sp-grad-slate)',
      rightFill: '#CBD5E1',
      strokeW: 1.5
    }));

    // Top accent bar + rear cooling louvers on server tower
    html.push(poly(topRect(-10, 5.2, 10, 7.2, rh + 0.08, base[0], base[1]), opts.ledAccent, null, 0));
    for (var v = 0; v < 3; v++) {
      var vu = -7.5 + v * 7.5;
      html.push(lineSeg(iso(vu, -6.5, rh + 0.08, base[0], base[1]), iso(vu, 1.5, rh + 0.08, base[0], base[1]), '#94A3B8', 1.1));
    }

    // 3 dark-slate front blades with status LEDs and metallic rack lines
    for (var k = 0; k < 3; k++) {
      var bz2 = rh - 2.2 - k * 4.8;
      var bz1 = bz2 - 3.6;
      var bzMid = (bz1 + bz2) * 0.5;
      html.push(poly(frontFaceRect(-rw + 1.8, rw - 1.8, rd, bz1, bz2, base[0], base[1]), '#334155', '#0F172A', 0.75));
      var led1 = iso(-rw + 4.2, rd, bzMid, base[0], base[1]);
      var led2 = iso(-rw + 7.6, rd, bzMid, base[0], base[1]);
      html.push('<circle cx="' + led1[0] + '" cy="' + led1[1] + '" r="1.2" fill="#10B981"/>');
      html.push('<circle cx="' + led2[0] + '" cy="' + led2[1] + '" r="1.2" fill="' + (k % 2 === 0 ? opts.ledAccent : '#10B981') + '"/>');
      html.push(lineSeg(
        iso(-1.5, rd, bzMid, base[0], base[1]),
        iso(rw - 3.8, rd, bzMid, base[0], base[1]),
        '#94A3B8',
        1.05
      ));
    }

    // Right side cooling vents
    html.push(renderSideVents(rw, -5.8, 5.8, 13.5, 3, 3.0, base[0], base[1], '#64748B'));

    return html.join('');
  }

  // Shared right-front feature card shell (x: [+2 .. +36], y: [-21 .. +4])
  function renderFeatureCardShell(headerFill, pillFill, dotTint) {
    return (
      '<rect x="3.5" y="-19.5" width="34" height="25" rx="3.5" fill="#1F1E1B" opacity="0.16"/>' +
      '<rect x="2" y="-21" width="34" height="25" rx="3.5" fill="#FFFFFF" stroke="none"/>' +
      '<path d="M 2 -17.5 A 3.5 3.5 0 0 1 5.5 -21 H 32.5 A 3.5 3.5 0 0 1 36 -17.5 V -14.5 H 2 Z" fill="' + headerFill + '" stroke="none"/>' +
      '<line x1="2" y1="-14.5" x2="36" y2="-14.5" stroke="#1F1E1B" stroke-width="1.15"/>' +
      '<circle cx="5.8" cy="-17.8" r="0.95" fill="#FFFFFF"/>' +
      '<circle cx="8.8" cy="-17.8" r="0.95" fill="' + dotTint + '"/>' +
      '<circle cx="11.8" cy="-17.8" r="0.95" fill="' + dotTint + '"/>' +
      '<rect x="15" y="-19.3" width="18" height="3.0" rx="1.5" fill="' + pillFill + '" opacity="0.9"/>'
    );
  }

  // Shared Endpoint/EDR shield halo badge (optional green Heartbeat pulse dot)
  function renderEndpointShieldHalo(cx, cy, opts) {
    var o = opts || {};
    var hr = o.haloR || 8.5;
    var ring = o.ringStroke || '#0284C7';
    var fill = o.shieldFill || '#2563EB';
    var sh = o.shieldH || 12.0;
    var out = [];
    if (o.pulse) {
      out.push(
        '<circle class="sp-iso-ndr-pulse" cx="' + r2(cx) + '" cy="' + r2(cy) + '" r="' + r2(hr + 3.2) + '" ' +
        'fill="none" stroke="#10B981" stroke-width="1.35" stroke-dasharray="3.2 2.2"/>'
      );
    }
    out.push('<circle cx="' + r2(cx) + '" cy="' + r2(cy) + '" r="' + r2(hr) + '" fill="#FFFFFF" stroke="' + ring + '" stroke-width="1.2"/>');
    out.push(renderUprightMiniShield(cx, cy, sh, fill, '#1F1E1B'));
    if (o.hbDot) {
      out.push('<circle cx="' + r2(cx + hr * 0.72) + '" cy="' + r2(cy - hr * 0.72) + '" r="2.2" fill="#10B981" stroke="#FFFFFF" stroke-width="0.9"/>');
    }
    return out.join('');
  }

  // Shared circular padlock emblem seal for Server Lockdown & VPN/ZTNA badges
  function renderMiniPadlockSeal(cx, cy, bodyFill, ringStroke) {
    var x = r2(cx);
    var y = r2(cy);
    var bf = bodyFill || '#4F46E5';
    var rs = ringStroke || bf;
    return (
      '<circle cx="' + x + '" cy="' + y + '" r="7.4" fill="#FFFFFF" stroke="' + rs + '" stroke-width="1.05"/>' +
      '<path d="M ' + r2(x - 2.2) + ' ' + r2(y - 0.8) + ' V ' + r2(y - 3.0) + ' A 2.2 2.2 0 0 1 ' + r2(x + 2.2) + ' ' + r2(y - 3.0) + ' V ' + r2(y - 0.8) + '" ' +
      'fill="none" stroke="#1F1E1B" stroke-width="1.45" stroke-linecap="round"/>' +
      '<rect x="' + r2(x - 3.8) + '" y="' + r2(y - 1.0) + '" width="7.6" height="5.6" rx="1.3" fill="' + bf + '" stroke="#1F1E1B" stroke-width="1.15"/>' +
      '<circle cx="' + x + '" cy="' + r2(y + 1.8) + '" r="0.95" fill="#FFFFFF"/>'
    );
  }

  // Shared compact isometric desk + monitor workstation
  function renderCompactDeskMonitor(basePt, screenFill) {
    var bx = basePt[0];
    var by = basePt[1];
    var out = [];
    out.push(renderIsoBox(13.5, 8.0, 5.5, bx, by, {
      topFill: '#F7F3EB',
      frontFill: '#E2D9C8',
      rightFill: '#CEC2AE',
      strokeW: 1.3
    }));
    var st = iso(0, -1, 5.5, bx, by);
    out.push(lineSeg(st, [st[0], r2(st[1] - 3.8)], '#475569', 2.0));
    var mL = iso(-8.5, -2, 9.2, bx, by);
    var mR = iso(8.5, -2, 9.2, bx, by);
    var mTR = [mR[0], r2(mR[1] - 10.2)];
    var mTL = [mL[0], r2(mL[1] - 10.2)];
    out.push(poly([mTL, mTR, mR, mL], '#1E293B', '#1F1E1B', 1.3));
    out.push(poly([
      [r2(mTL[0] + 1.6), r2(mTL[1] + 1.8)],
      [r2(mTR[0] - 1.6), r2(mTR[1] + 1.8)],
      [r2(mR[0] - 1.6), r2(mR[1] - 1.4)],
      [r2(mL[0] + 1.6), r2(mL[1] - 1.4)]
    ], screenFill || '#2563EB', null, 0));
    out.push(lineSeg([r2(mTL[0] + 3.6), r2(mTL[1] + 4.8)], [r2(mTR[0] - 3.6), r2(mTR[1] + 4.8)], '#BAE6FD', 1.05));
    return out.join('');
  }

  // Shared compact open isometric laptop workstation
  function renderCompactLaptop(basePt, screenFill, accentLine) {
    var bx = basePt[0];
    var by = basePt[1];
    var out = [];
    out.push(renderIsoBox(9.2, 6.2, 1.6, bx, by, {
      topFill: '#E2E8F0',
      frontFill: '#CBD5E1',
      rightFill: '#94A3B8',
      strokeW: 1.2,
      ridge: false
    }));
    var sBL = iso(-8.6, -5.4, 1.6, bx, by);
    var sBR = iso(8.6, -5.4, 1.6, bx, by);
    var sTR = [r2(sBR[0] - 1.8), r2(sBR[1] - 11.2)];
    var sTL = [r2(sBL[0] - 1.8), r2(sBL[1] - 11.2)];
    out.push(poly([sTL, sTR, sBR, sBL], '#1E293B', '#1F1E1B', 1.25));
    out.push(poly([
      [r2(sTL[0] + 1.4), r2(sTL[1] + 1.6)],
      [r2(sTR[0] - 1.4), r2(sTR[1] + 1.6)],
      [r2(sBR[0] - 1.4), r2(sBR[1] - 1.1)],
      [r2(sBL[0] + 1.4), r2(sBL[1] - 1.1)]
    ], screenFill || '#2563EB', null, 0));
    out.push(lineSeg([r2(sTL[0] + 3.0), r2(sTL[1] + 4.5)], [r2(sTR[0] - 4.0), r2(sTR[1] + 4.5)], accentLine || '#BAE6FD', 1.0));
    return out.join('');
  }

  // Shared compact enterprise server rack (3 blades + LEDs)
  function renderCompactServerRack(basePt, rw, rd, rh) {
    var bx = basePt[0];
    var by = basePt[1];
    var out = [];
    out.push(renderIsoBox(rw, rd, rh, bx, by, {
      topFill: '#E2E8F0',
      frontFill: 'url(#sp-grad-slate)',
      rightFill: '#CBD5E1',
      strokeW: 1.5
    }));
    for (var k = 0; k < 3; k++) {
      var bz2 = rh - 2.6 - k * 6.4;
      var bz1 = bz2 - 4.6;
      var bzMid = (bz1 + bz2) * 0.5;
      out.push(poly(frontFaceRect(-rw + 1.8, rw - 1.8, rd, bz1, bz2, bx, by), '#334155', '#0F172A', 0.8));
      var led1 = iso(-rw + 4.2, rd, bzMid, bx, by);
      var led2 = iso(-rw + 7.8, rd, bzMid, bx, by);
      out.push('<circle cx="' + led1[0] + '" cy="' + led1[1] + '" r="1.25" fill="#10B981"/>');
      out.push('<circle cx="' + led2[0] + '" cy="' + led2[1] + '" r="1.25" fill="' + (k % 2 === 0 ? '#60A5FA' : '#10B981') + '"/>');
      out.push(lineSeg(iso(-1.2, rd, bzMid, bx, by), iso(rw - 3.6, rd, bzMid, bx, by), '#64748B', 1.05));
    }
    return out.join('');
  }

  // ---------------------------------------------------------------------------
  // 3. Bespoke 3/4 Isometric Hardware Vector Art (34 Base + 2 Aliases = 36)
  // ---------------------------------------------------------------------------
  var HW_RENDERERS = {
    firewall: function () {
      var ox = 0;
      var oy = 2;
      var w = 52;
      var d = 22;
      var h = 20;
      var html = [];

      // Translucent Blue Isometric Perimeter Shield Arch behind chassis (clears y = -48 arrow tip)
      html.push(
        '<path d="M -76 12 C -76 -24 -42 -40 0 -40 C 42 -40 76 -24 76 12 L 64 16 C 64 -14 36 -29 0 -29 C -36 -29 -64 -14 -64 16 Z" ' +
        'fill="#005BC8" fill-opacity="0.10" stroke="#005BC8" stroke-width="1.5" stroke-dasharray="5 3.5" stroke-linejoin="round"/>'
      );
      // Soft halo + Shield crest perched at arch peak (max top -45, 3px clear of arrow tip)
      html.push('<circle cx="0" cy="-36.5" r="8.2" fill="#F7F5EE" fill-opacity="0.88" stroke="#005BC8" stroke-width="1"/>');
      html.push(renderUprightMiniShield(0, -36.5, 11.5, '#005BC8', '#1F1E1B'));

      // Sophos XGS Isometric Chassis
      html.push(renderIsoBox(w, d, h, ox, oy, {
        topFill: 'url(#sp-grad-glacier)',
        frontFill: 'url(#sp-grad-blue)',
        rightFill: '#1B4B8A',
        rackEars: true,
        earFill: '#CBD5E1'
      }));

      // Top face: mini Sophos Shield + subtle XGS accent band + cooling louvers
      html.push(renderIsoShieldOnTop(-28, -2, 0.42, h + 0.1, ox, oy, '#005BC8'));
      html.push(poly(topRect(-48, 12, 48, 17, h + 0.1, ox, oy), '#005BC8', null, 0));
      for (var lv = 0; lv < 5; lv++) {
        var lu = 10 + lv * 7.2;
        html.push(lineSeg(iso(lu, -14, h + 0.1, ox, oy), iso(lu, 4, h + 0.1, ox, oy), '#94A3B8', 1.3));
      }

      // Front-left faceplate: Dark Xstream OLED status screen + glowing waveform
      html.push(poly(frontFaceRect(-44, -18, d, 4, 15, ox, oy), '#0F172A', '#1F1E1B', 1.0));
      var wPts = [
        iso(-41, d, 8.2, ox, oy),
        iso(-36, d, 11.4, ox, oy),
        iso(-31, d, 7.2, ox, oy),
        iso(-26, d, 12.6, ox, oy),
        iso(-21, d, 9.2, ox, oy)
      ];
      html.push(
        '<polyline points="' + ptsAttr(wPts) + '" fill="none" stroke="#10B981" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>'
      );
      var wPts2 = [
        iso(-41, d, 6.2, ox, oy),
        iso(-35, d, 8.0, ox, oy),
        iso(-29, d, 5.8, ox, oy),
        iso(-21, d, 7.6, ox, oy)
      ];
      html.push(
        '<polyline points="' + ptsAttr(wPts2) + '" fill="none" stroke="#60A5FA" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>'
      );

      // 8 RJ45 Ports (2x4 bank) + 2 SFP+ fiber cages
      html.push(renderIsoPorts({
        cols: 4,
        rows: 2,
        uStart: -11,
        uStep: 8.2,
        uWidth: 6.2,
        v: d,
        zTop: 14.5,
        zStep: 5.5,
        portH: 4.1,
        ox: ox,
        oy: oy,
        bezelStroke: '#93C5FD',
        ledFn: function (r, c) {
          return (r + c) % 2 === 0 ? '#10B981' : '#60A5FA';
        }
      }));
      html.push(renderIsoPorts({
        cols: 2,
        rows: 1,
        uStart: 24,
        uStep: 11,
        uWidth: 8.6,
        v: d,
        zTop: 13.5,
        portH: 6.2,
        ox: ox,
        oy: oy,
        portFill: '#0F172A',
        bezelStroke: '#E2E8F0',
        ledFn: function () { return '#10B981'; }
      }));

      // Right side face cooling grille (crisp light-blue louvers on deep steel-blue side)
      html.push(renderSideVents(w, -14, 14, 14.5, 4, 2.8, ox, oy, '#93C5FD'));
      return html.join('');
    },

    'core-switch': function () {
      var ox = 0;
      var oy = 0;
      var w = 58;
      var d = 22;
      var h = 18;
      var html = [];

      // Wide 1U rack-mount isometric chassis (~154px wide)
      html.push(renderIsoBox(w, d, h, ox, oy, {
        topFill: 'url(#sp-grad-switch)',
        frontFill: 'url(#sp-grad-slate)',
        rightFill: '#9AAAD6',
        rackEars: true,
        earFill: '#CBD5E1'
      }));

      // Top face: bold 4-way switching icon + L3 CORE badge
      html.push(
        '<g stroke="#005BC8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">',
        lineSeg(iso(-34, -5, h + 0.2, ox, oy), iso(-12, -5, h + 0.2, ox, oy), '#005BC8', 1.7),
        lineSeg(iso(-17, -8.5, h + 0.2, ox, oy), iso(-12, -5, h + 0.2, ox, oy), '#005BC8', 1.7),
        lineSeg(iso(-17, -1.5, h + 0.2, ox, oy), iso(-12, -5, h + 0.2, ox, oy), '#005BC8', 1.7),
        lineSeg(iso(-10, 5, h + 0.2, ox, oy), iso(-32, 5, h + 0.2, ox, oy), '#2563EB', 1.7),
        lineSeg(iso(-27, 1.5, h + 0.2, ox, oy), iso(-32, 5, h + 0.2, ox, oy), '#2563EB', 1.7),
        lineSeg(iso(-27, 8.5, h + 0.2, ox, oy), iso(-32, 5, h + 0.2, ox, oy), '#2563EB', 1.7),
        '</g>'
      );

      // Isometric L3 CORE pill on top-right with generous padding
      html.push(poly(topRect(3, -9, 47, 9, h + 0.15, ox, oy), '#1E293B', '#1F1E1B', 1.1));
      var l3Pt = iso(25, 0, h + 0.2, ox, oy);
      html.push(
        '<text x="' + l3Pt[0] + '" y="' + r2(l3Pt[1] + 2.3) + '" text-anchor="middle" ' +
        'transform="rotate(19.3,' + l3Pt[0] + ',' + l3Pt[1] + ')" ' +
        'font-size="6.8" font-weight="800" letter-spacing="0.06em" fill="#FFFFFF">L3 CORE</text>'
      );

      // Front-left faceplate: 24-port dual-row RJ45 bank (2x12) + 4 SFP+ ports
      html.push(poly(frontFaceRect(-54, 54, d, 2.2, 15.5, ox, oy), '#1E293B', '#0F172A', 0.8));
      html.push(renderIsoPorts({
        cols: 12,
        rows: 2,
        uStart: -51,
        uStep: 6.4,
        uWidth: 4.8,
        v: d,
        zTop: 13.6,
        zStep: 5.2,
        portH: 3.7,
        ox: ox,
        oy: oy,
        bezelStroke: '#475569',
        ledFn: function (r, c) {
          if ((r + c) % 3 === 0) return '#60A5FA';
          return '#10B981';
        }
      }));
      // 4 SFP+ cages (2x2 block on right of front faceplate)
      html.push(renderIsoPorts({
        cols: 2,
        rows: 2,
        uStart: 30,
        uStep: 10.5,
        uWidth: 8.2,
        v: d,
        zTop: 13.8,
        zStep: 5.4,
        portH: 4.1,
        ox: ox,
        oy: oy,
        bezelStroke: '#CBD5E1',
        ledFn: function () { return '#10B981'; }
      }));

      // Right side face: Glowing Amber SPAN Port Socket aligned horizontally toward Sophos NDR!
      html.push(renderSideVents(w, -15, -3, 13.2, 3, 2.8, ox, oy, '#334155'));
      var spanHalo = rightFaceRect(w, 1, 16, 2.5, 13.5, ox, oy);
      var spanPort = rightFaceRect(w, 3.8, 13.2, 4.5, 11.5, ox, oy);
      html.push(poly(spanHalo, '#FEF3C7', '#D97706', 1.4));
      html.push(poly(spanPort, '#F59E0B', '#1F1E1B', 1.2));
      var spanInner = iso(w, 8.5, 8.0, ox, oy);
      html.push('<circle cx="' + spanInner[0] + '" cy="' + spanInner[1] + '" r="2.2" fill="#78350F"/>');

      return html.join('');
    },

    'access-switch': function () {
      var ox = 0;
      var oy = 1;
      var w = 49;
      var d = 20;
      var h = 16;
      var html = [];

      html.push(renderIsoBox(w, d, h, ox, oy, {
        topFill: 'url(#sp-grad-glacier)',
        frontFill: 'url(#sp-grad-slate)',
        rightFill: '#B6C5EA',
        rackEars: true,
        earFill: '#CBD5E1'
      }));

      // Top face: Sophos #005BC8 stripe + PoE+ pill
      html.push(poly(topRect(-46, 10, 46, 15.5, h + 0.1, ox, oy), '#005BC8', null, 0));
      html.push(poly(topRect(-18, -9, 18, 5, h + 0.12, ox, oy), '#005BC8', '#1F1E1B', 1.0));
      var poePt = iso(0, -2, h + 0.2, ox, oy);
      html.push(
        '<text x="' + poePt[0] + '" y="' + r2(poePt[1] + 2.3) + '" text-anchor="middle" ' +
        'transform="rotate(19.3,' + poePt[0] + ',' + poePt[1] + ')" ' +
        'font-size="7.4" font-weight="800" letter-spacing="0.05em" fill="#FFFFFF">PoE+</text>'
      );

      // Front-left 16-port bank (2x8) with emerald link & amber PoE LEDs + 2 SFP+ ports
      html.push(renderIsoPorts({
        cols: 8,
        rows: 2,
        uStart: -45,
        uStep: 8.1,
        uWidth: 6.1,
        v: d,
        zTop: 12.6,
        zStep: 4.9,
        portH: 3.5,
        ox: ox,
        oy: oy,
        bezelStroke: '#64748B',
        ledFn: function (r, c) {
          return (r === 0 && c % 2 === 1) ? '#F59E0B' : '#10B981';
        }
      }));
      html.push(renderIsoPorts({
        cols: 2,
        rows: 1,
        uStart: 24,
        uStep: 10.5,
        uWidth: 8.2,
        v: d,
        zTop: 11.8,
        portH: 5.5,
        ox: ox,
        oy: oy,
        bezelStroke: '#CBD5E1',
        ledFn: function () { return '#10B981'; }
      }));

      html.push(renderSideVents(w, -12, 12, 12, 3, 2.8, ox, oy, '#475569'));
      return html.join('');
    },

    'wireless-ap': function () {
      var ox = 0;
      var oy = 4;
      var w = 29;
      var d = 29;
      var h = 9.5;
      var html = [];

      // Subtle emerald coverage ellipse beneath (spaciously cradling the AP6 unit, maxY = 30 < 38 plaque)
      html.push(
        '<ellipse cx="0" cy="10" rx="74" ry="20" fill="#059669" fill-opacity="0.10" ' +
        'stroke="#059669" stroke-width="1.25" stroke-dasharray="5 4"/>'
      );

      // Elevated beveled white Sophos AP6 rounded-square unit
      var bBack = iso(-w, -d, 0, ox, oy);
      var bRight = iso(w, -d, 0, ox, oy);
      var bFront = iso(w, d, 0, ox, oy);
      var bLeft = iso(-w, d, 0, ox, oy);

      var tBack = iso(-w, -d, h, ox, oy);
      var tRight = iso(w, -d, h, ox, oy);
      var tFront = iso(w, d, h, ox, oy);
      var tLeft = iso(-w, d, h, ox, oy);

      // Lower recessed bevel skirt
      html.push(poly([tLeft, tFront, bFront, bLeft], '#E2E8F0', '#1F1E1B', 1.55));
      html.push(poly([tFront, tRight, bRight, bFront], '#CBD5E1', '#1F1E1B', 1.55));

      // Rounded-corner isometric top dome for Sophos AP6
      var cr = 6;
      var p1 = iso(-w + cr, -d, h, ox, oy);
      var p2 = iso(w - cr, -d, h, ox, oy);
      var p3 = iso(w, -d + cr, h, ox, oy);
      var p4 = iso(w, d - cr, h, ox, oy);
      var p5 = iso(w - cr, d, h, ox, oy);
      var p6 = iso(-w + cr, d, h, ox, oy);
      var p7 = iso(-w, d - cr, h, ox, oy);
      var p8 = iso(-w, -d + cr, h, ox, oy);
      var apTopD =
        'M ' + p1[0] + ' ' + p1[1] + ' L ' + p2[0] + ' ' + p2[1] + ' Q ' + tRight[0] + ' ' + tRight[1] + ' ' + p3[0] + ' ' + p3[1] +
        ' L ' + p4[0] + ' ' + p4[1] + ' Q ' + tFront[0] + ' ' + tFront[1] + ' ' + p5[0] + ' ' + p5[1] +
        ' L ' + p6[0] + ' ' + p6[1] + ' Q ' + tLeft[0] + ' ' + tLeft[1] + ' ' + p7[0] + ' ' + p7[1] +
        ' L ' + p8[0] + ' ' + p8[1] + ' Q ' + tBack[0] + ' ' + tBack[1] + ' ' + p1[0] + ' ' + p1[1] + ' Z';
      html.push('<path d="' + apTopD + '" fill="url(#sp-grad-glacier)" stroke="#1F1E1B" stroke-width="1.65" stroke-linejoin="round"/>');
      html.push(poly([
        iso(-w + 5, -d + 5, h + 0.1, ox, oy),
        iso(w - 5, -d + 5, h + 0.1, ox, oy),
        iso(w - 5, d - 5, h + 0.1, ox, oy),
        iso(-w + 5, d - 5, h + 0.1, ox, oy)
      ], '#FFFFFF', '#DCE5F2', 0.9));

      // Center glowing emerald/blue LED bar + mini Sophos Shield
      html.push(poly(topRect(-11, -2.5, 11, 2.5, h + 0.2, ox, oy), '#10B981', '#059669', 0.8));
      html.push(poly(topRect(-7, -1.2, 7, 1.2, h + 0.25, ox, oy), '#A7F3D0', null, 0));
      html.push(renderIsoShieldOnTop(-15, 14, 0.34, h + 0.2, ox, oy, '#005BC8'));

      // 3 crisp animated Emerald Wi-Fi 6/6E radio arcs above AP6 (clear of y = -44 arrow tip)
      var emitter = iso(0, 0, h + 3, ox, oy);
      var ex = emitter[0];
      var ey = emitter[1];
      html.push('<circle cx="' + ex + '" cy="' + ey + '" r="2.6" fill="#059669" stroke="#1F1E1B" stroke-width="1"/>');
      html.push(
        '<path class="sp-iso-wifi-arc sp-iso-wifi-arc--1" ' +
        'd="M ' + r2(ex - 11) + ' ' + r2(ey - 6) + ' Q ' + ex + ' ' + r2(ey - 15) + ' ' + r2(ex + 11) + ' ' + r2(ey - 6) + '" ' +
        'fill="none" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>'
      );
      html.push(
        '<path class="sp-iso-wifi-arc sp-iso-wifi-arc--2" ' +
        'd="M ' + r2(ex - 19) + ' ' + r2(ey - 12) + ' Q ' + ex + ' ' + r2(ey - 25) + ' ' + r2(ex + 19) + ' ' + r2(ey - 12) + '" ' +
        'fill="none" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>'
      );
      html.push(
        '<path class="sp-iso-wifi-arc sp-iso-wifi-arc--3" ' +
        'd="M ' + r2(ex - 27) + ' ' + r2(ey - 18) + ' Q ' + ex + ' ' + r2(ey - 35) + ' ' + r2(ex + 27) + ' ' + r2(ey - 18) + '" ' +
        'fill="none" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>'
      );

      return html.join('');
    },

    ndr: function () {
      var ox = 0;
      var oy = 2;
      var w = 48;
      var d = 24;
      var h = 20;
      var html = [];

      // Subtle pulsing amber ring
      html.push(
        '<ellipse class="sp-iso-ndr-pulse" cx="0" cy="11" rx="72" ry="19" fill="none" ' +
        'stroke="#D97706" stroke-width="1.6" stroke-dasharray="5 3.5"/>'
      );

      // Sophos NDR Passive Analytics Sensor chassis
      html.push(renderIsoBox(w, d, h, ox, oy, {
        topFill: 'url(#sp-grad-ndr)',
        frontFill: 'url(#sp-grad-slate)',
        rightFill: '#D99B5E',
        rackEars: false
      }));

      // Left-side Amber SPAN IN tap port aligned with incoming horizontal SPAN line
      var tapTop = [
        iso(-w - 7, d - 9, 9.2, ox, oy),
        iso(-w, d - 9, 9.2, ox, oy),
        iso(-w, d - 1, 9.2, ox, oy),
        iso(-w - 7, d - 1, 9.2, ox, oy)
      ];
      var tapFront = [
        iso(-w - 7, d - 1, 9.2, ox, oy),
        iso(-w, d - 1, 9.2, ox, oy),
        iso(-w, d - 1, 1.8, ox, oy),
        iso(-w - 7, d - 1, 1.8, ox, oy)
      ];
      html.push(poly(tapTop, '#FEF3C7', '#1F1E1B', 1.3));
      html.push(poly(tapFront, '#F59E0B', '#1F1E1B', 1.3));
      var tapPin = iso(-w - 7, d - 5, 5.5, ox, oy);
      html.push('<circle cx="' + tapPin[0] + '" cy="' + tapPin[1] + '" r="2.8" fill="#D97706" stroke="#1F1E1B" stroke-width="1.15"/>');

      // Top face: crisp radar / network-graph emblem
      var rCtr = iso(-10, -1, h + 0.15, ox, oy);
      html.push('<ellipse cx="' + rCtr[0] + '" cy="' + rCtr[1] + '" rx="22" ry="9" fill="#FFFBEB" fill-opacity="0.55" stroke="#B45309" stroke-width="1.15"/>');
      html.push('<ellipse cx="' + rCtr[0] + '" cy="' + rCtr[1] + '" rx="12" ry="5" fill="none" stroke="#D97706" stroke-width="1.05" stroke-dasharray="3 2"/>');
      var n1 = iso(-22, -4, h + 0.2, ox, oy);
      var n2 = iso(-10, 4, h + 0.2, ox, oy);
      var n3 = iso(4, -5, h + 0.2, ox, oy);
      html.push(lineSeg(n1, n2, '#92400E', 1.2));
      html.push(lineSeg(n2, n3, '#92400E', 1.2));
      html.push('<circle cx="' + n1[0] + '" cy="' + n1[1] + '" r="2.1" fill="#D97706" stroke="#1F1E1B" stroke-width="0.9"/>');
      html.push('<circle cx="' + n2[0] + '" cy="' + n2[1] + '" r="2.3" fill="#10B981" stroke="#1F1E1B" stroke-width="0.9"/>');
      html.push('<circle cx="' + n3[0] + '" cy="' + n3[1] + '" r="2.1" fill="#F59E0B" stroke="#1F1E1B" stroke-width="0.9"/>');

      // Top-right NDR badge pill
      html.push(poly(topRect(14, -10, 42, 6, h + 0.15, ox, oy), '#1E293B', '#1F1E1B', 1.0));
      var nBadge = iso(28, -2, h + 0.2, ox, oy);
      html.push(
        '<text x="' + nBadge[0] + '" y="' + r2(nBadge[1] + 2.2) + '" text-anchor="middle" ' +
        'transform="rotate(19.3,' + nBadge[0] + ',' + nBadge[1] + ')" ' +
        'font-size="6.8" font-weight="800" fill="#FCD34D">NDR</text>'
      );

      // Front-left faceplate: Dark-slate anomaly waveform & clean spaced spectrum bars
      html.push(poly(frontFaceRect(-42, 42, d, 3.0, 16.5, ox, oy), '#0F172A', '#334155', 0.9));
      var barHeights = [4.8, 8.6, 5.8, 10.6, 6.8, 9.6, 5.2, 11.2];
      for (var b = 0; b < barHeights.length; b++) {
        var bu = -36 + b * 9.2;
        var bCol = (b === 3 || b === 7) ? '#F59E0B' : (b % 2 === 0 ? '#10B981' : '#FBBF24');
        html.push(poly(frontFaceRect(bu, bu + 5.0, d, 4.2, 4.2 + barHeights[b], ox, oy), bCol, null, 0));
      }

      // Crisp anomaly trend sparkline across top of bars
      var aCurve = [
        iso(-38, d, 8.6, ox, oy),
        iso(-22, d, 13.4, ox, oy),
        iso(-6, d, 9.8, ox, oy),
        iso(10, d, 14.5, ox, oy),
        iso(26, d, 11.2, ox, oy),
        iso(38, d, 14.8, ox, oy)
      ];
      html.push('<polyline points="' + ptsAttr(aCurve) + '" fill="none" stroke="#FEF3C7" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>');

      // Right side cooling vents
      html.push(renderSideVents(w, -14, 14, 14.5, 4, 2.8, ox, oy, '#92400E'));
      return html.join('');
    },

    'server-rack': function () {
      var ox = 0;
      var oy = -1;
      var html = [];

      // Isometric Data Center platform
      html.push(renderIsoBox(52, 28, 6, ox, oy, {
        topFill: '#ECE8F8',
        frontFill: '#D4CCF0',
        rightFill: '#B6AAD9'
      }));

      // Helper for tall enterprise server rack sitting on platform (zBase = 6)
      function renderRack(ru, rv, rh) {
        var rw = 14;
        var rd = 11;
        var base = iso(ru, rv, 6, ox, oy);
        var out = [];
        out.push(renderIsoBox(rw, rd, rh, base[0], base[1], {
          topFill: '#E2E8F0',
          frontFill: 'url(#sp-grad-slate)',
          rightFill: '#CBD5E1',
          strokeW: 1.55
        }));
        // 4 stacked server blades on front-left face
        for (var k = 0; k < 4; k++) {
          var bz2 = rh - 3 - k * 7.2;
          var bz1 = bz2 - 5.2;
          out.push(poly(frontFaceRect(-rw + 2, rw - 2, rd, bz1, bz2, base[0], base[1]), '#334155', '#0F172A', 0.8));
          var led1 = iso(-rw + 4.5, rd, (bz1 + bz2) * 0.5, base[0], base[1]);
          var led2 = iso(-rw + 8.5, rd, (bz1 + bz2) * 0.5, base[0], base[1]);
          out.push('<circle cx="' + led1[0] + '" cy="' + led1[1] + '" r="1.35" fill="#10B981"/>');
          out.push('<circle cx="' + led2[0] + '" cy="' + led2[1] + '" r="1.35" fill="' + (k % 2 === 0 ? '#60A5FA' : '#10B981') + '"/>');
          out.push(lineSeg(
            iso(-1, rd, (bz1 + bz2) * 0.5, base[0], base[1]),
            iso(rw - 4, rd, (bz1 + bz2) * 0.5, base[0], base[1]),
            '#64748B',
            1.1
          ));
        }
        return out.join('');
      }

      // 2 Tall Isometric Enterprise Server Racks
      html.push(renderRack(-24, -4, 33));
      html.push(renderRack(6, -12, 33));

      // 1 Pastel Lavender Database Cylinder (#D5CAF2) with 3 tier rings + 3D highlight
      var dbBase = iso(26, 10, 6, ox, oy);
      var dbX = dbBase[0];
      var dbY = dbBase[1];
      var dbRx = 15;
      var dbRy = 6.2;
      var dbH = 26;
      html.push(
        '<path d="M ' + r2(dbX - dbRx) + ' ' + r2(dbY - dbH) +
        ' L ' + r2(dbX - dbRx) + ' ' + r2(dbY) +
        ' A ' + dbRx + ' ' + dbRy + ' 0 0 0 ' + r2(dbX + dbRx) + ' ' + r2(dbY) +
        ' L ' + r2(dbX + dbRx) + ' ' + r2(dbY - dbH) + ' Z" ' +
        'fill="url(#sp-grad-lavender)" stroke="#1F1E1B" stroke-width="1.55" stroke-linejoin="round"/>'
      );
      html.push('<rect x="' + r2(dbX - 10) + '" y="' + r2(dbY - dbH + 3) + '" width="4.5" height="' + r2(dbH - 3) + '" rx="2" fill="#FFFFFF" opacity="0.32"/>');
      for (var tier = 1; tier <= 2; tier++) {
        var ty = dbY - tier * 8.6;
        html.push(
          '<path d="M ' + r2(dbX - dbRx) + ' ' + r2(ty) +
          ' A ' + dbRx + ' ' + dbRy + ' 0 0 0 ' + r2(dbX + dbRx) + ' ' + r2(ty) + '" ' +
          'fill="none" stroke="#1F1E1B" stroke-width="1.2"/>'
        );
        html.push('<circle cx="' + r2(dbX - 8) + '" cy="' + r2(ty + 4.2) + '" r="1.4" fill="#6366F1"/>');
      }
      html.push(
        '<ellipse cx="' + dbX + '" cy="' + r2(dbY - dbH) + '" rx="' + dbRx + '" ry="' + dbRy + '" ' +
        'fill="#F3EFFE" stroke="#1F1E1B" stroke-width="1.55"/>'
      );
      html.push('<circle cx="' + r2(dbX - 8) + '" cy="' + r2(dbY - 4.2) + '" r="1.4" fill="#10B981"/>');

      return html.join('');
    },

    'wired-users': function () {
      var ox = 0;
      var oy = -1;
      var html = [];

      // Isometric cream office tray (#EFECE4)
      html.push(renderIsoBox(52, 26, 7, ox, oy, {
        topFill: '#EFECE4',
        frontFill: '#DDD6C7',
        rightFill: '#C7BFB0'
      }));

      // Helper for Isometric Desk + Blue Desktop Monitor
      function renderDeskAndMonitor(du, dv) {
        var dBase = iso(du, dv, 7, ox, oy);
        var out = [];
        out.push(renderIsoBox(15, 9, 6, dBase[0], dBase[1], {
          topFill: '#F7F3EB',
          frontFill: '#E2D9C8',
          rightFill: '#CEC2AE',
          strokeW: 1.35
        }));
        var st = iso(0, -1, 6, dBase[0], dBase[1]);
        out.push(lineSeg(st, [st[0], r2(st[1] - 4)], '#475569', 2.2));
        var mLeft = iso(-9, -2, 10, dBase[0], dBase[1]);
        var mRight = iso(9, -2, 10, dBase[0], dBase[1]);
        var mTopR = [mRight[0], r2(mRight[1] - 11)];
        var mTopL = [mLeft[0], r2(mLeft[1] - 11)];
        out.push(poly([mTopL, mTopR, mRight, mLeft], '#1E293B', '#1F1E1B', 1.35));
        var sInset = [
          [r2(mTopL[0] + 1.8), r2(mTopL[1] + 2)],
          [r2(mTopR[0] - 1.8), r2(mTopR[1] + 2)],
          [r2(mRight[0] - 1.8), r2(mRight[1] - 1.5)],
          [r2(mLeft[0] + 1.8), r2(mLeft[1] - 1.5)]
        ];
        out.push(poly(sInset, '#3B82F6', null, 0));
        out.push(lineSeg(
          [r2(mTopL[0] + 4), r2(mTopL[1] + 5)],
          [r2(mTopR[0] - 4), r2(mTopR[1] + 5)],
          '#BAE6FD',
          1.1
        ));
        return out.join('');
      }

      // 2 Isometric Desks + Monitors
      html.push(renderDeskAndMonitor(-22, -5));
      html.push(renderDeskAndMonitor(16, -7));

      // 3 Stylized Pastel User Figures (#F4A999, #A9CBF4, #BCE3B8) cleanly spaced
      var u1 = iso(-24, 15, 7, ox, oy);
      var u2 = iso(4, 16, 7, ox, oy);
      var u3 = iso(31, 10, 7, ox, oy);
      html.push(renderUserFigure(u1[0], u1[1], '#F4A999', 1.05));
      html.push(renderUserFigure(u2[0], u2[1], '#A9CBF4', 1.05));
      html.push(renderUserFigure(u3[0], u3[1], '#BCE3B8', 1.05));

      return html.join('');
    },

    'wireless-clients': function () {
      var ox = 0;
      var oy = -1;
      var html = [];

      // Isometric mint-cream tray (#EAF5ED)
      html.push(renderIsoBox(52, 26, 7, ox, oy, {
        topFill: 'url(#sp-grad-mint)',
        frontFill: '#D1EBDC',
        rightFill: '#B6DEC5'
      }));

      // Helper for Open Isometric Laptop
      function renderLaptop(lu, lv) {
        var b = iso(lu, lv, 7, ox, oy);
        var out = [];
        out.push(renderIsoBox(10, 7, 1.8, b[0], b[1], {
          topFill: '#E2E8F0',
          frontFill: '#CBD5E1',
          rightFill: '#94A3B8',
          strokeW: 1.25,
          ridge: false
        }));
        var sBL = iso(-9.5, -6, 1.8, b[0], b[1]);
        var sBR = iso(9.5, -6, 1.8, b[0], b[1]);
        var sTR = [r2(sBR[0] - 2), r2(sBR[1] - 12)];
        var sTL = [r2(sBL[0] - 2), r2(sBL[1] - 12)];
        out.push(poly([sTL, sTR, sBR, sBL], '#1E293B', '#1F1E1B', 1.3));
        out.push(poly([
          [r2(sTL[0] + 1.5), r2(sTL[1] + 1.8)],
          [r2(sTR[0] - 1.5), r2(sTR[1] + 1.8)],
          [r2(sBR[0] - 1.5), r2(sBR[1] - 1.2)],
          [r2(sBL[0] + 1.5), r2(sBL[1] - 1.2)]
        ], '#34D399', null, 0));
        return out.join('');
      }

      // Helper for Smartphone cleanly placed next to user/laptop
      function renderPhone(pu, pv) {
        var p = iso(pu, pv, 7, ox, oy);
        var x = p[0];
        var y = p[1];
        return (
          '<rect x="' + r2(x - 4.2) + '" y="' + r2(y - 12.5) + '" width="8.4" height="13.5" rx="2" ' +
          'fill="#1E293B" stroke="#1F1E1B" stroke-width="1.25"/>' +
          '<rect x="' + r2(x - 2.8) + '" y="' + r2(y - 10.6) + '" width="5.6" height="9.4" rx="0.9" fill="#93C5FD"/>'
        );
      }

      // 2 Open Laptops + 2 Smartphones (zero overlap with user torsos)
      html.push(renderLaptop(-24, -7));
      html.push(renderLaptop(16, -9));
      html.push(renderPhone(-4, -3));
      html.push(renderPhone(37, 4));

      // 3 Pastel User Figures spaced along front half of tray
      var u1 = iso(-30, 14, 7, ox, oy);
      var u2 = iso(-2, 16, 7, ox, oy);
      var u3 = iso(24, 15, 7, ox, oy);
      html.push(renderUserFigure(u1[0], u1[1], '#A9CBF4', 1.0));
      html.push(renderUserFigure(u2[0], u2[1], '#F4A999', 1.0));
      html.push(renderUserFigure(u3[0], u3[1], '#D5CAF2', 1.0));

      // Green Wi-Fi signal dots / mini arcs hovering above devices
      var sig1 = iso(-24, -10, 26, ox, oy);
      var sig2 = iso(16, -12, 26, ox, oy);
      [sig1, sig2].forEach(function (sp) {
        html.push('<circle cx="' + sp[0] + '" cy="' + sp[1] + '" r="2" fill="#059669"/>');
        html.push(
          '<path d="M ' + r2(sp[0] - 5) + ' ' + r2(sp[1] - 3.5) + ' Q ' + sp[0] + ' ' + r2(sp[1] - 7.5) + ' ' + r2(sp[0] + 5) + ' ' + r2(sp[1] - 3.5) + '" ' +
          'fill="none" stroke="#059669" stroke-width="1.6" stroke-linecap="round"/>'
        );
      });

      return html.join('');
    },

    cloud: function () {
      var ox = 0;
      var oy = 0;
      var html = [];

      // Isometric sky tray (#EBF3FF)
      html.push(renderIsoBox(50, 24, 7, ox, oy, {
        topFill: '#EBF3FF',
        frontFill: '#C7DDFB',
        rightFill: '#A9CBF4'
      }));

      // Sculpted 3D White Cloud Puffs on left-center
      html.push(
        '<path d="M -46 4 C -54 4 -58 -3 -54 -10 C -50 -16 -41 -17 -36 -14 ' +
        'C -33 -27 -18 -34 -5 -28 C 2 -33 14 -30 18 -20 ' +
        'C 27 -20 33 -12 31 -4 C 30 2 24 5 16 5 Z" ' +
        'fill="#FFFFFF" stroke="#1F1E1B" stroke-width="1.7" stroke-linejoin="round"/>'
      );
      // Soft blue-white lower cloud shadow fold
      html.push(
        '<path d="M -43 2.5 C -24 2.5 2 2.5 18 2.5 C 24 2.5 27 -1 26 -5 C 12 -2 -26 -2 -43 2.5 Z" ' +
        'fill="#DBEAFE" stroke="none"/>'
      );

      // Crisp #2563EB Global WAN Wireframe Globe on right
      var gx = 24;
      var gy = -12;
      var gr = 16.5;
      html.push('<circle cx="' + gx + '" cy="' + gy + '" r="' + gr + '" fill="#EFF6FF" stroke="#1F1E1B" stroke-width="1.6"/>');
      html.push('<circle cx="' + gx + '" cy="' + gy + '" r="' + r2(gr - 0.8) + '" fill="none" stroke="#2563EB" stroke-width="1.2"/>');
      html.push('<ellipse cx="' + gx + '" cy="' + gy + '" rx="7.5" ry="' + r2(gr - 0.8) + '" fill="none" stroke="#2563EB" stroke-width="1.15"/>');
      html.push('<line x1="' + r2(gx - gr + 1) + '" y1="' + gy + '" x2="' + r2(gx + gr - 1) + '" y2="' + gy + '" stroke="#2563EB" stroke-width="1.15"/>');
      html.push('<path d="M ' + r2(gx - 13.5) + ' ' + r2(gy - 7) + ' Q ' + gx + ' ' + r2(gy - 4) + ' ' + r2(gx + 13.5) + ' ' + r2(gy - 7) + '" fill="none" stroke="#2563EB" stroke-width="1.05"/>');
      html.push('<path d="M ' + r2(gx - 13.5) + ' ' + r2(gy + 7) + ' Q ' + gx + ' ' + r2(gy + 4) + ' ' + r2(gx + 13.5) + ' ' + r2(gy + 7) + '" fill="none" stroke="#2563EB" stroke-width="1.05"/>');

      return html.join('');
    },

    'web-server': function () {
      var html = [
        renderDmzBaseAndTower({
          topFill: '#E8F3FE',
          frontFill: '#BFDBFE',
          rightFill: '#93C5FD',
          ledAccent: '#0284C7'
        })
      ];

      // HTTPS Web App / WAF Card on right-front (x: [2 .. 36], y: [-23 .. +3])
      html.push('<rect x="3.5" y="-21.5" width="34" height="26" rx="3.5" fill="#1F1E1B" opacity="0.16"/>');
      html.push('<rect x="2" y="-23" width="34" height="26" rx="3.5" fill="#FFFFFF" stroke="none"/>');
      html.push(
        '<path d="M 2 -19.5 A 3.5 3.5 0 0 1 5.5 -23 H 32.5 A 3.5 3.5 0 0 1 36 -19.5 V -16 H 2 Z" ' +
        'fill="#0284C7" stroke="none"/>'
      );
      html.push('<line x1="2" y1="-16" x2="36" y2="-16" stroke="#1F1E1B" stroke-width="1.2"/>');
      html.push('<circle cx="6.2" cy="-19.5" r="1.05" fill="#FFFFFF"/>');
      html.push('<circle cx="9.6" cy="-19.5" r="1.05" fill="#BAE6FD"/>');
      html.push('<circle cx="13.0" cy="-19.5" r="1.05" fill="#BAE6FD"/>');
      html.push('<rect x="17" y="-21.1" width="15" height="3.2" rx="1.6" fill="#E0F2FE" opacity="0.9"/>');

      // Miniature HTTPS lock glyph + minimalist UI content bars
      html.push('<rect x="5.5" y="-13.2" width="8.5" height="9" rx="2" fill="#E0F2FE" stroke="#0284C7" stroke-width="0.85"/>');
      html.push('<path d="M 7.9 -9.3 V -10.6 A 1.85 1.85 0 0 1 11.6 -10.6 V -9.3" fill="none" stroke="#0284C7" stroke-width="1.2" stroke-linecap="round"/>');
      html.push('<rect x="7.1" y="-9.4" width="5.3" height="3.8" rx="0.9" fill="#0284C7" stroke="#1F1E1B" stroke-width="0.75"/>');
      html.push('<circle cx="9.75" cy="-7.5" r="0.65" fill="#FFFFFF"/>');

      html.push('<rect x="16.2" y="-12.8" width="16" height="2.4" rx="1.2" fill="#0284C7"/>');
      html.push('<rect x="16.2" y="-8.8" width="12" height="2.0" rx="1.0" fill="#94A3B8"/>');
      html.push('<rect x="5.5" y="-2.2" width="19" height="2.0" rx="1.0" fill="#CBD5E1"/>');
      html.push('<rect x="2" y="-23" width="34" height="26" rx="3.5" fill="none" stroke="#1F1E1B" stroke-width="1.45"/>');

      // WAF Shield emblem on lower-right corner (white halo keeps even-odd shield bars crisp)
      html.push('<circle cx="35" cy="-1" r="8.2" fill="#FFFFFF" stroke="#0284C7" stroke-width="0.95"/>');
      html.push(renderUprightMiniShield(35, -1, 11.5, '#0284C7', '#1F1E1B'));

      return html.join('');
    },

    'email-server': function () {
      var html = [
        renderDmzBaseAndTower({
          topFill: '#EEF2FF',
          frontFill: '#C7D2FE',
          rightFill: '#A5B4FC',
          ledAccent: '#6366F1'
        })
      ];

      // Protected Mail Envelope on right-front (34 x 23 at x: [2 .. 36], y: [-19 .. +4])
      html.push('<rect x="3.5" y="-17.5" width="34" height="23" rx="3.5" fill="#1F1E1B" opacity="0.16"/>');
      html.push('<rect x="2" y="-19" width="34" height="23" rx="3.5" fill="#FFFFFF" stroke="none"/>');
      html.push(
        '<path d="M 3.2 2.8 L 19 -7.2 L 34.8 2.8 C 34.2 3.5 33.4 3.7 32.5 3.7 H 5.5 C 4.6 3.7 3.8 3.5 3.2 2.8 Z" ' +
        'fill="#DBEAFE" stroke="none"/>'
      );
      html.push(lineSeg([3.2, 2.4], [14.8, -5.8], '#93C5FD', 1.0));
      html.push(lineSeg([34.8, 2.4], [23.2, -5.8], '#93C5FD', 1.0));
      html.push(
        '<path d="M 3.1 -17.9 L 19 -5.8 L 34.9 -17.9" fill="none" stroke="#1F1E1B" ' +
        'stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>'
      );
      html.push('<rect x="2" y="-19" width="34" height="23" rx="3.5" fill="none" stroke="#1F1E1B" stroke-width="1.45"/>');

      // Email Protection shield badge on lower-right corner
      html.push('<circle cx="35" cy="1" r="8.2" fill="#FFFFFF" stroke="#2563EB" stroke-width="0.95"/>');
      html.push(renderUprightMiniShield(35, 1, 11.5, '#2563EB', '#1F1E1B'));

      return html.join('');
    },

    'iot-ot-devices': function () {
      var ox = 0;
      var oy = 2;
      var html = [];

      // Warm sand-amber isometric tray (bounded strictly within x: [-58..+58], y: [-32..+24])
      html.push(renderIsoBox(41, 19, 6, ox, oy, {
        topFill: '#FEF7E6',
        frontFill: '#FDE6B8',
        rightFill: '#F5CE85'
      }));

      // Left-rear Industrial OT PLC / SCADA Controller (max top y ~ -30.7 >= -32)
      var pw = 11;
      var pd = 7.5;
      var ph = 12;
      var plcBase = iso(-21, -5, 6, ox, oy);
      html.push(renderIsoBox(pw, pd, ph, plcBase[0], plcBase[1], {
        topFill: '#E2E8F0',
        frontFill: '#334155',
        rightFill: '#94A3B8',
        strokeW: 1.45
      }));

      // Top #0F766E teal accent strip & louvers on PLC
      html.push(poly(topRect(-9, 3.8, 9, 6.0, ph + 0.08, plcBase[0], plcBase[1]), '#0F766E', null, 0));
      for (var lv = 0; lv < 3; lv++) {
        var lu = -6 + lv * 6;
        html.push(lineSeg(iso(lu, -5.0, ph + 0.08, plcBase[0], plcBase[1]), iso(lu, 1.5, ph + 0.08, plcBase[0], plcBase[1]), '#64748B', 1.0));
      }

      // PLC front-left dark slate panel + white gauge dial + I/O LEDs
      html.push(poly(frontFaceRect(-9.5, 9.5, pd, 1.4, 10.6, plcBase[0], plcBase[1]), '#1E293B', '#0F172A', 0.75));
      var dialPt = iso(-3.8, pd + 0.1, 6.0, plcBase[0], plcBase[1]);
      html.push('<circle cx="' + dialPt[0] + '" cy="' + dialPt[1] + '" r="3.8" fill="#FFFFFF" stroke="#1F1E1B" stroke-width="1.15"/>');
      html.push(lineSeg(dialPt, [r2(dialPt[0] + 2.2), r2(dialPt[1] - 2.0)], '#D97706', 1.25));
      html.push('<circle cx="' + dialPt[0] + '" cy="' + dialPt[1] + '" r="0.85" fill="#1F1E1B"/>');

      var plcLeds = [
        { z: 8.4, col: '#10B981' },
        { z: 6.0, col: '#10B981' },
        { z: 3.6, col: '#F59E0B' }
      ];
      for (var li = 0; li < plcLeds.length; li++) {
        var lp = iso(5.4, pd + 0.1, plcLeds[li].z, plcBase[0], plcBase[1]);
        html.push('<circle cx="' + lp[0] + '" cy="' + lp[1] + '" r="1.15" fill="' + plcLeds[li].col + '"/>');
      }
      html.push(renderSideVents(pw, -4.5, 4.5, 9.5, 3, 2.5, plcBase[0], plcBase[1], '#475569'));

      // Center-front Compact Network Printer (zero overlap with PLC faceplate or IP camera)
      var prBase = iso(1.5, 11.2, 6, ox, oy);
      html.push(renderIsoBox(9, 6.8, 6.5, prBase[0], prBase[1], {
        topFill: '#F8FAFC',
        frontFill: '#CBD5E1',
        rightFill: '#94A3B8',
        strokeW: 1.35
      }));
      // Paper input slot + white paper sheet on top
      html.push(poly(topRect(-5.8, -4.9, 5.8, -2.8, 6.58, prBase[0], prBase[1]), '#334155', null, 0));
      var sheetPts = [
        iso(-5.0, -4.0, 6.6, prBase[0], prBase[1]),
        iso(5.0, -4.0, 6.6, prBase[0], prBase[1]),
        iso(5.0, -5.6, 10.6, prBase[0], prBase[1]),
        iso(-5.0, -5.6, 10.6, prBase[0], prBase[1])
      ];
      html.push(poly(sheetPts, '#FFFFFF', '#1F1E1B', 0.95));
      html.push(lineSeg(iso(-3.2, -4.8, 9.1, prBase[0], prBase[1]), iso(3.2, -4.8, 9.1, prBase[0], prBase[1]), '#CBD5E1', 0.9));
      html.push(poly(frontFaceRect(-5.8, 5.8, 6.8, 1.3, 3.1, prBase[0], prBase[1]), '#1E293B', '#0F172A', 0.6));
      var prLed = iso(7.0, 6.8, 4.8, prBase[0], prBase[1]);
      html.push('<circle cx="' + prLed[0] + '" cy="' + prLed[1] + '" r="1.0" fill="#10B981"/>');

      // Right-front IP Security Camera on dark mount (x: [+14 .. +38], y: [-22 .. +2])
      html.push('<ellipse cx="21.5" cy="-0.4" rx="5.0" ry="2.0" fill="#334155" stroke="#1F1E1B" stroke-width="1.2"/>');
      html.push('<path d="M 20.5 -0.8 L 20.5 -7.5 L 24.5 -10.5" fill="none" stroke="#1F1E1B" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>');
      html.push('<path d="M 20.5 -0.8 L 20.5 -7.5 L 24.5 -10.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>');
      html.push('<polygon points="15.5,-16.5 30.5,-12.0 29.0,-5.5 14.5,-10.2" fill="#E2E8F0" stroke="#1F1E1B" stroke-width="1.35" stroke-linejoin="round"/>');
      html.push('<polygon points="15.5,-16.5 21.5,-20.0 36.2,-15.2 30.5,-12.0" fill="#FFFFFF" stroke="#1F1E1B" stroke-width="1.35" stroke-linejoin="round"/>');
      html.push('<ellipse cx="32.5" cy="-10.8" rx="4.4" ry="5.0" fill="#1E293B" stroke="#1F1E1B" stroke-width="1.35"/>');
      html.push('<circle cx="32.8" cy="-10.8" r="3.1" fill="#0F172A" stroke="#334155" stroke-width="0.7"/>');
      html.push('<circle cx="32.8" cy="-10.8" r="1.75" fill="#0284C7"/>');
      html.push('<circle cx="31.9" cy="-11.8" r="0.8" fill="#FFFFFF"/>');
      html.push('<circle cx="22.5" cy="-12.0" r="1.3" fill="#D97706" stroke="#1F1E1B" stroke-width="0.6"/>');

      return html.join('');
    },

    'legacy-systems': function () {
      var ox = 0;
      var oy = 2;
      var html = [];

      // Warm stone/taupe isometric tray (bounded strictly within x: [-58..+58], y: [-32..+24])
      html.push(renderIsoBox(41, 19, 6, ox, oy, {
        topFill: '#F5EFE6',
        frontFill: '#E5DAC9',
        rightFill: '#CFC1AC'
      }));

      // Left-rear Vintage Beige Legacy Tower Server (max top y ~ -31.0 >= -32)
      var sw = 11.5;
      var sd = 8.5;
      var sh = 13;
      var srvBase = iso(-19.5, -3.0, 6, ox, oy);
      html.push(renderIsoBox(sw, sd, sh, srvBase[0], srvBase[1], {
        topFill: '#EAE3D2',
        frontFill: '#D6CBB5',
        rightFill: '#BFB299',
        strokeW: 1.45
      }));

      // Top panel seam + 3 horizontal legacy drive bays (#64748B/#334155) + #F59E0B LEDs
      html.push(lineSeg(iso(-sw + 2, -sd + 2, sh + 0.08, srvBase[0], srvBase[1]), iso(sw - 2, -sd + 2, sh + 0.08, srvBase[0], srvBase[1]), '#8C7F6A', 0.9));
      for (var k = 0; k < 3; k++) {
        var bz2 = 11.2 - k * 3.4;
        var bz1 = bz2 - 2.3;
        var bzMid = (bz1 + bz2) * 0.5;
        html.push(poly(frontFaceRect(-sw + 1.8, sw - 1.8, sd, bz1, bz2, srvBase[0], srvBase[1]), '#64748B', '#334155', 0.75));
        var ledPt = iso(-sw + 3.8, sd + 0.1, bzMid, srvBase[0], srvBase[1]);
        html.push('<circle cx="' + ledPt[0] + '" cy="' + ledPt[1] + '" r="1.1" fill="#F59E0B"/>');
        html.push(lineSeg(iso(-3.5, sd + 0.1, bzMid, srvBase[0], srvBase[1]), iso(sw - 3.4, sd + 0.1, bzMid, srvBase[0], srvBase[1]), '#334155', 1.05));
      }
      html.push(renderSideVents(sw, -5.0, 5.0, 10.5, 3, 2.5, srvBase[0], srvBase[1], '#8C7F6A'));

      // Right-front Retro Terminal Monitor + Agentless NDR Pill (x: [+2 .. +38], y: [-21 .. +5])
      html.push('<rect x="5.5" y="-19.5" width="32" height="19.5" rx="3" fill="#1F1E1B" opacity="0.16"/>');
      html.push('<rect x="17" y="-2" width="6" height="4.5" fill="#BFB299" stroke="#1F1E1B" stroke-width="1.2"/>');
      html.push('<ellipse cx="20" cy="2.8" rx="8.5" ry="2.2" fill="#D6CBB5" stroke="#1F1E1B" stroke-width="1.2"/>');
      html.push('<rect x="4" y="-21" width="32" height="20" rx="3" fill="#EAE3D2" stroke="#1F1E1B" stroke-width="1.45"/>');
      html.push('<rect x="6.5" y="-18.5" width="27" height="14.5" rx="1.8" fill="#D6CBB5" stroke="#8C7F6A" stroke-width="0.7"/>');
      html.push('<rect x="7.5" y="-17.5" width="25" height="12.5" rx="1.2" fill="#0F172A" stroke="#1F1E1B" stroke-width="0.9"/>');
      html.push('<rect x="9.5" y="-15.2" width="13" height="1.7" rx="0.8" fill="#10B981"/>');
      html.push('<rect x="9.5" y="-12.0" width="19" height="1.7" rx="0.8" fill="#34D399"/>');
      html.push('<rect x="9.5" y="-8.8" width="9" height="1.7" rx="0.8" fill="#10B981"/>');
      html.push('<rect x="20" y="-8.8" width="2.4" height="1.7" rx="0.4" fill="#F59E0B"/>');
      html.push('<circle cx="32.2" cy="-2.6" r="1.0" fill="#F59E0B"/>');

      // Agentless NDR pill badge
      html.push('<rect x="14" y="-4.5" width="24" height="9.2" rx="4.6" fill="#FEF3C7" stroke="#1F1E1B" stroke-width="1.2"/>');
      html.push('<circle cx="19.5" cy="0.1" r="2.7" fill="none" stroke="#D97706" stroke-width="1.05"/>');
      html.push('<circle cx="19.5" cy="0.1" r="1.25" fill="#D97706"/>');
      html.push('<text x="24.2" y="2.2" font-size="6.0" font-weight="800" fill="#92400E">NDR</text>');

      return html.join('');
    },

    'sdwan-branches': function () {
      var ox = 0;
      var oy = 1.2;
      var html = [];

      // Sky-blue dual-branch plinth (bounded within x: [-62..+62], y: [-31..+23])
      html.push(renderIsoBox(44, 19, 6, ox, oy, {
        topFill: '#E0F2FE',
        frontFill: '#BAE6FD',
        rightFill: '#7DD3FC'
      }));

      // Helper for miniature modern branch office + mini Sophos XGS SD-WAN appliance base
      function renderBranchBlock(bu, bv) {
        var base = iso(bu, bv, 6, ox, oy);
        var out = [];

        // Mini #005BC8 XGS SD-WAN appliance base + #10B981 LEDs at bottom-front
        out.push(renderIsoBox(10.8, 8.3, 3.0, base[0], base[1], {
          topFill: '#3B82F6',
          frontFill: '#005BC8',
          rightFill: '#004BA8',
          strokeW: 1.25,
          ridge: false
        }));
        out.push(poly(frontFaceRect(1.5, 8.6, 8.3, 0.7, 2.2, base[0], base[1]), '#0F172A', '#1E3A8A', 0.55));
        var ledCols = ['#10B981', '#10B981', '#34D399'];
        for (var li = 0; li < ledCols.length; li++) {
          var lPt = iso(-7.6 + li * 3.1, 8.4, 1.5, base[0], base[1]);
          out.push('<circle cx="' + lPt[0] + '" cy="' + lPt[1] + '" r="0.95" fill="' + ledCols[li] + '"/>');
        }

        // Modern white/slate branch office block sitting atop XGS appliance base
        var bw = 10.2;
        var bd = 7.7;
        var bh = 9.6;
        var topBase = iso(bu, bv, 9.0, ox, oy);
        out.push(renderIsoBox(bw, bd, bh, topBase[0], topBase[1], {
          topFill: '#FFFFFF',
          frontFill: '#E2E8F0',
          rightFill: '#CBD5E1',
          strokeW: 1.3
        }));

        // Crisp rooftop parapet detail
        out.push(poly(topRect(-6.2, -4.2, 6.2, 4.2, bh + 0.06, topBase[0], topBase[1]), '#EFF6FF', '#94A3B8', 0.65));

        // 2 horizontal blue glass window bands (#60A5FA) on front-left & right faces
        var floors = [
          { z1: 5.5, z2: 8.0 },
          { z1: 1.7, z2: 4.2 }
        ];
        for (var fi = 0; fi < floors.length; fi++) {
          var f = floors[fi];
          out.push(poly(frontFaceRect(-8.4, 8.4, bd, f.z1, f.z2, topBase[0], topBase[1]), '#60A5FA', '#1D4ED8', 0.55));
          out.push(lineSeg(iso(-2.8, bd + 0.05, f.z1, topBase[0], topBase[1]), iso(-2.8, bd + 0.05, f.z2, topBase[0], topBase[1]), '#E2E8F0', 0.75));
          out.push(lineSeg(iso(2.8, bd + 0.05, f.z1, topBase[0], topBase[1]), iso(2.8, bd + 0.05, f.z2, topBase[0], topBase[1]), '#E2E8F0', 0.75));
          out.push(poly(rightFaceRect(bw, -5.8, 5.8, f.z1, f.z2, topBase[0], topBase[1]), '#3B82F6', '#1E40AF', 0.55));
        }

        return out.join('');
      }

      // Branch 1 & Branch 2
      html.push(renderBranchBlock(-19, -2));
      html.push(renderBranchBlock(16, -2));

      // Dual #0284C7 / #10B981 overlay SD-WAN arcs bridging Branch 1 & Branch 2 rooftops
      var a1 = iso(-17, -1, 18.6, ox, oy);
      var a2 = iso(14, -1, 18.6, ox, oy);
      html.push(
        '<path d="M ' + a1[0] + ' ' + a1[1] + ' Q 1.5 -35.2 ' + a2[0] + ' ' + a2[1] + '" ' +
        'fill="none" stroke="#0284C7" stroke-width="2.1" stroke-linecap="round"/>'
      );
      html.push(
        '<path d="M ' + a1[0] + ' ' + a1[1] + ' Q -0.5 -27.2 ' + a2[0] + ' ' + a2[1] + '" ' +
        'fill="none" stroke="#10B981" stroke-width="1.6" stroke-dasharray="3.2 2.2" stroke-linecap="round"/>'
      );
      html.push('<circle cx="' + a1[0] + '" cy="' + a1[1] + '" r="2.3" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.35"/>');
      html.push('<circle cx="' + a2[0] + '" cy="' + a2[1] + '" r="2.3" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.35"/>');

      return html.join('');
    },

    'remote-vpn': function () {
      var ox = 0;
      var oy = 1.7;
      var html = [];

      // Soft blue tray (bounded within x: [-62..+62], y: [-31..+23])
      html.push(renderIsoBox(42, 20, 6, ox, oy, {
        topFill: '#EFF6FF',
        frontFill: '#DBEAFE',
        rightFill: '#BFDBFE'
      }));

      // Compact open laptop on left-front behind user hands
      var lb = iso(-12.5, -2, 6, ox, oy);
      html.push(renderIsoBox(6.0, 4.0, 1.4, lb[0], lb[1], {
        topFill: '#E2E8F0',
        frontFill: '#CBD5E1',
        rightFill: '#94A3B8',
        strokeW: 1.15,
        ridge: false
      }));
      var sBL = iso(-5.6, -3.5, 1.4, lb[0], lb[1]);
      var sBR = iso(5.6, -3.5, 1.4, lb[0], lb[1]);
      var sTR = [r2(sBR[0] - 1.5), r2(sBR[1] - 9.0)];
      var sTL = [r2(sBL[0] - 1.5), r2(sBL[1] - 9.0)];
      html.push(poly([sTL, sTR, sBR, sBL], '#1E293B', '#1F1E1B', 1.2));
      html.push(poly([
        [r2(sTL[0] + 1.2), r2(sTL[1] + 1.4)],
        [r2(sTR[0] - 1.2), r2(sTR[1] + 1.4)],
        [r2(sBR[0] - 1.2), r2(sBR[1] - 1.0)],
        [r2(sBL[0] + 1.2), r2(sBL[1] - 1.0)]
      ], '#60A5FA', null, 0));

      // Remote user on left-front
      html.push(renderUserFigure(-27.5, -1.5, '#93C5FD', 1.0));

      // Encrypted IPsec/SSL VPN Tunnel Cylinder Card on right (x: [+2..+36], y: [-21..+4])
      html.push(renderFeatureCardShell('#1E40AF', '#DBEAFE', '#93C5FD'));

      // Deep-blue encrypted tunnel cylinder (#1E40AF / #2563EB rings)
      html.push('<ellipse cx="26.5" cy="-5.8" rx="3.0" ry="5.6" fill="#1E40AF" stroke="#1F1E1B" stroke-width="1.15"/>');
      html.push('<rect x="8.5" y="-11.4" width="18" height="11.2" fill="#2563EB" stroke="none"/>');
      html.push('<line x1="8.5" y1="-11.4" x2="26.5" y2="-11.4" stroke="#1F1E1B" stroke-width="1.15"/>');
      html.push('<line x1="8.5" y1="-0.2" x2="26.5" y2="-0.2" stroke="#1F1E1B" stroke-width="1.15"/>');
      html.push('<path d="M 13.8 -11.4 A 2.5 5.6 0 0 1 13.8 -0.2" fill="none" stroke="#93C5FD" stroke-width="1.3"/>');
      html.push('<path d="M 19.8 -11.4 A 2.5 5.6 0 0 1 19.8 -0.2" fill="none" stroke="#1E3A8A" stroke-width="1.3"/>');
      html.push('<ellipse cx="8.5" cy="-5.8" rx="3.0" ry="5.6" fill="#0F172A" stroke="#1F1E1B" stroke-width="1.15"/>');
      html.push('<ellipse cx="8.5" cy="-5.8" rx="1.6" ry="3.4" fill="none" stroke="#60A5FA" stroke-width="0.9"/>');
      html.push('<rect x="2" y="-21" width="34" height="25" rx="3.5" fill="none" stroke="#1F1E1B" stroke-width="1.45"/>');

      // Crisp Padlock Emblem Badge on lower-right corner
      html.push('<circle cx="34" cy="0" r="8.0" fill="#FFFFFF" stroke="#2563EB" stroke-width="0.95"/>');
      html.push('<path d="M 31.6 -1.0 V -3.4 A 2.4 2.4 0 0 1 36.4 -3.4 V -1.0" fill="none" stroke="#1F1E1B" stroke-width="1.55" stroke-linecap="round"/>');
      html.push('<rect x="29.8" y="-1.2" width="8.4" height="6.4" rx="1.4" fill="#2563EB" stroke="#1F1E1B" stroke-width="1.2"/>');
      html.push('<circle cx="34" cy="2.0" r="1.05" fill="#FFFFFF"/>');

      return html.join('');
    },

    'ztna-access': function () {
      var ox = 0;
      var oy = 1.7;
      var html = [];

      // Soft violet Zero-Trust tray (bounded within x: [-62..+62], y: [-31..+23])
      html.push(renderIsoBox(42, 20, 6, ox, oy, {
        topFill: '#F5F3FF',
        frontFill: '#EDE9FE',
        rightFill: '#DDD6FE'
      }));

      // Hybrid worker on left-front + Zero-Trust verification dashed link to Protected Browser
      html.push(renderUserFigure(-21.5, -2.0, '#C4B5FD', 1.12));
      html.push('<line x1="-10.5" y1="-5.5" x2="1.2" y2="-7.5" stroke="#7C3AED" stroke-width="1.4" stroke-dasharray="2.5 2" stroke-linecap="round"/>');

      // Sophos Protected Browser & Zero-Trust Check Card on right (x: [+2..+36], y: [-21..+4])
      html.push(renderFeatureCardShell('#7C3AED', '#F5F3FF', '#DDD6FE'));

      // Crisp green #10B981 Identity + Device Health verification pills (clear of shield halo at (34, 0) r=8)
      var ztChecks = [
        { y: -12.6, w: 25.5, barW: 11.5 },
        { y: -5.4, w: 20.0, barW: 9.0 }
      ];
      for (var zi = 0; zi < ztChecks.length; zi++) {
        var c = ztChecks[zi];
        var cy = r2(c.y + 2.7);
        html.push('<rect x="4.8" y="' + c.y + '" width="' + c.w + '" height="5.4" rx="2.7" fill="#ECFDF5" stroke="#10B981" stroke-width="0.9"/>');
        html.push('<circle cx="8.0" cy="' + cy + '" r="1.85" fill="#10B981"/>');
        html.push('<path d="M 7.1 ' + cy + ' L 7.8 ' + r2(cy + 0.7) + ' L 9.0 ' + r2(cy - 0.8) + '" fill="none" stroke="#FFFFFF" stroke-width="0.95" stroke-linecap="round" stroke-linejoin="round"/>');
        html.push('<rect x="11.4" y="' + r2(c.y + 1.8) + '" width="' + c.barW + '" height="1.8" rx="0.9" fill="#065F46"/>');
      }
      html.push('<rect x="5.0" y="1.2" width="16.5" height="1.5" rx="0.75" fill="#DDD6FE"/>');
      html.push('<rect x="2" y="-21" width="34" height="25" rx="3.5" fill="none" stroke="#1F1E1B" stroke-width="1.45"/>');

      // Zero Trust Sophos Shield emblem on lower-right corner
      html.push('<circle cx="34" cy="0" r="8.0" fill="#FFFFFF" stroke="#7C3AED" stroke-width="0.95"/>');
      html.push(renderUprightMiniShield(34, 0, 11.5, '#7C3AED', '#1F1E1B'));

      return html.join('');
    },

    'secops-endpoint': function () {
      var ox = 0;
      var oy = 1.5;
      var html = [];

      // Deep-blue isometric defense plinth (strictly bounded within x: [-62..+62], y: [-32..+23])
      html.push(renderIsoBox(42, 20, 6, ox, oy, {
        topFill: '#EFF6FF',
        frontFill: '#DBEAFE',
        rightFill: '#BFDBFE'
      }));

      // Left-center protected workstation with angled screen + active shield telemetry
      var wsBase = iso(-15, -1, 6, ox, oy);
      html.push(renderIsoBox(11, 7.5, 1.8, wsBase[0], wsBase[1], {
        topFill: '#E2E8F0',
        frontFill: '#CBD5E1',
        rightFill: '#94A3B8',
        strokeW: 1.25,
        ridge: false
      }));
      var sBL = iso(-10, -6, 1.8, wsBase[0], wsBase[1]);
      var sBR = iso(10, -6, 1.8, wsBase[0], wsBase[1]);
      var sTR = [r2(sBR[0] - 2), r2(sBR[1] - 13.5)];
      var sTL = [r2(sBL[0] - 2), r2(sBL[1] - 13.5)];
      html.push(poly([sTL, sTR, sBR, sBL], '#1E293B', '#1F1E1B', 1.3));
      html.push(poly([
        [r2(sTL[0] + 1.6), r2(sTL[1] + 1.8)],
        [r2(sTR[0] - 1.6), r2(sTR[1] + 1.8)],
        [r2(sBR[0] - 1.6), r2(sBR[1] - 1.2)],
        [r2(sBL[0] + 1.6), r2(sBL[1] - 1.2)]
      ], '#2563EB', null, 0));
      html.push(lineSeg([r2(sTL[0] + 4), r2(sTL[1] + 5.5)], [r2(sTR[0] - 9), r2(sTR[1] + 6.5)], '#93C5FD', 1.25));
      html.push(lineSeg([r2(sTL[0] + 4), r2(sTL[1] + 9.2)], [r2(sTR[0] - 11), r2(sTR[1] + 10.2)], '#DBEAFE', 1.1));
      html.push(renderUprightMiniShield(-8.5, -20.0, 7.2, '#FFFFFF', '#1E3A8A'));

      // Right-front Deep-Blue CryptoGuard Defense Module (#2563EB)
      var modBase = iso(17, 1, 6, ox, oy);
      html.push(renderIsoBox(12, 9, 13, modBase[0], modBase[1], {
        topFill: 'url(#sp-grad-secops-ep)',
        frontFill: '#1D4ED8',
        rightFill: '#1E3A8A',
        strokeW: 1.45
      }));

      // Top face: Sophos Shield crest + emerald health LED
      html.push(renderIsoShieldOnTop(-2, -0.5, 0.34, 13.1, modBase[0], modBase[1], '#FFFFFF'));
      var epLed = iso(7.8, -4.5, 13.1, modBase[0], modBase[1]);
      html.push('<circle cx="' + epLed[0] + '" cy="' + epLed[1] + '" r="1.5" fill="#10B981" stroke="#FFFFFF" stroke-width="0.6"/>');

      // Right side cooling vents
      html.push(renderSideVents(12, -5.5, 5.5, 9.5, 3, 2.5, modBase[0], modBase[1], '#93C5FD'));

      // Front-left CryptoGuard padlock facet + protective dashed sync link
      html.push(lineSeg([r2(wsBase[0] + 6), r2(wsBase[1] - 1.5)], [r2(modBase[0] - 10), r2(modBase[1] - 2.5)], '#2563EB', 1.4, 'stroke-dasharray="2.5 2"'));
      html.push('<circle cx="15.5" cy="-1.5" r="7.5" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.2"/>');
      html.push('<path d="M 13.3 -2.2 V -4.2 A 2.2 2.2 0 0 1 17.7 -4.2 V -2.2" fill="none" stroke="#1F1E1B" stroke-width="1.45" stroke-linecap="round"/>');
      html.push('<rect x="11.7" y="-2.4" width="7.6" height="5.8" rx="1.3" fill="#2563EB" stroke="#1F1E1B" stroke-width="1.15"/>');
      html.push('<circle cx="15.5" cy="0.5" r="0.95" fill="#FFFFFF"/>');

      return html.join('');
    },

    'secops-edr': function () {
      var ox = 0;
      var oy = 1.5;
      var html = [];

      // Sky-cyan forensic plinth (strictly bounded within x: [-62..+62], y: [-32..+23])
      html.push(renderIsoBox(42, 20, 6, ox, oy, {
        topFill: '#F0F9FF',
        frontFill: '#E0F2FE',
        rightFill: '#BAE6FD'
      }));

      // Left-center Sky-Cyan Process-Tree Inspection Cube (#0284C7 / #0EA5E9)
      var cubeBase = iso(-11, -1, 6, ox, oy);
      html.push(renderIsoBox(13, 11, 13, cubeBase[0], cubeBase[1], {
        topFill: 'url(#sp-grad-secops-edr)',
        frontFill: '#0F172A',
        rightFill: '#0369A1',
        strokeW: 1.45
      }));

      // Top face diagnostic trace grid
      html.push(lineSeg(iso(-8, -7, 13.1, cubeBase[0], cubeBase[1]), iso(8, -7, 13.1, cubeBase[0], cubeBase[1]), '#E0F2FE', 1.0));
      html.push(lineSeg(iso(-8, -1, 13.1, cubeBase[0], cubeBase[1]), iso(8, -1, 13.1, cubeBase[0], cubeBase[1]), '#BAE6FD', 1.0));
      html.push(lineSeg(iso(-4, 5, 13.1, cubeBase[0], cubeBase[1]), iso(8, 5, 13.1, cubeBase[0], cubeBase[1]), '#FFFFFF', 1.1));

      // Front-left dark slate face: branching Process-Tree telemetry graph
      html.push(poly(frontFaceRect(-10.8, 10.8, 11, 1.5, 11.6, cubeBase[0], cubeBase[1]), '#1E293B', '#0EA5E9', 0.75));
      var pRoot = iso(0, 11.1, 9.8, cubeBase[0], cubeBase[1]);
      var pMidL = iso(-5.5, 11.1, 6.4, cubeBase[0], cubeBase[1]);
      var pMidR = iso(5.5, 11.1, 6.4, cubeBase[0], cubeBase[1]);
      var pLeafL = iso(-8.0, 11.1, 3.0, cubeBase[0], cubeBase[1]);
      var pLeafR = iso(7.6, 11.1, 3.0, cubeBase[0], cubeBase[1]);
      html.push(lineSeg(pRoot, pMidL, '#7DD3FC', 1.2));
      html.push(lineSeg(pRoot, pMidR, '#7DD3FC', 1.2));
      html.push(lineSeg(pMidL, pLeafL, '#0EA5E9', 1.1));
      html.push(lineSeg(pMidR, pLeafR, '#F59E0B', 1.15));
      html.push('<circle cx="' + pRoot[0] + '" cy="' + pRoot[1] + '" r="1.75" fill="#10B981" stroke="#0F172A" stroke-width="0.6"/>');
      html.push('<circle cx="' + pMidL[0] + '" cy="' + pMidL[1] + '" r="1.5" fill="#0EA5E9"/>');
      html.push('<circle cx="' + pMidR[0] + '" cy="' + pMidR[1] + '" r="1.5" fill="#0EA5E9"/>');
      html.push('<circle cx="' + pLeafL[0] + '" cy="' + pLeafL[1] + '" r="1.45" fill="#7DD3FC"/>');
      html.push('<circle cx="' + pLeafR[0] + '" cy="' + pLeafR[1] + '" r="1.75" fill="#F59E0B" stroke="#FFFFFF" stroke-width="0.5"/>');

      // Right face cooling louvers
      html.push(renderSideVents(13, -7, 7, 9.5, 3, 2.6, cubeBase[0], cubeBase[1], '#BAE6FD'));

      // Right-front Forensic Magnifying Lens
      html.push('<line x1="29.5" y1="0.5" x2="41.5" y2="12.5" stroke="#1F1E1B" stroke-width="4.4" stroke-linecap="round"/>');
      html.push('<line x1="29.5" y1="0.5" x2="41.5" y2="12.5" stroke="#0284C7" stroke-width="2.1" stroke-linecap="round"/>');
      html.push('<circle cx="22" cy="-7" r="11.5" fill="#FFFFFF" stroke="#1F1E1B" stroke-width="1.55"/>');
      html.push('<circle cx="22" cy="-7" r="8.8" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.2"/>');
      html.push('<line x1="16.2" y1="-7" x2="27.8" y2="-7" stroke="#0284C7" stroke-width="0.95"/>');
      html.push('<line x1="22" y1="-12.8" x2="22" y2="-1.2" stroke="#0284C7" stroke-width="0.95"/>');
      html.push('<circle cx="22" cy="-7" r="2.7" fill="#0EA5E9" stroke="#1F1E1B" stroke-width="0.9"/>');
      html.push('<circle cx="22" cy="-7" r="1.0" fill="#FFFFFF"/>');
      html.push('<path d="M 16.5 -10.8 A 6.8 6.8 0 0 1 24.5 -12.6" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>');

      return html.join('');
    },

    'secops-xdr': function () {
      var ox = 0;
      var oy = 1.5;
      var html = [];

      // Violet unified Taegis Context Lake plinth (strictly bounded within x: [-62..+62], y: [-32..+23])
      html.push(renderIsoBox(42, 20, 6, ox, oy, {
        topFill: '#F5F3FF',
        frontFill: '#EDE9FE',
        rightFill: '#DDD6FE'
      }));

      // Context Lake concentric ripple pool at center of plinth
      var poolCtr = iso(0, 0, 6, ox, oy);
      var px = poolCtr[0];
      var py = poolCtr[1];
      html.push('<ellipse cx="' + px + '" cy="' + py + '" rx="31" ry="11.5" fill="#DDD6FE" stroke="#7C3AED" stroke-width="1.25"/>');
      html.push('<ellipse cx="' + px + '" cy="' + py + '" rx="22" ry="8.0" fill="#EDE9FE" stroke="#8B5CF6" stroke-width="1.0" stroke-dasharray="4 2.5"/>');

      // Multi-stream ingestion chevrons converging from left & right into Context Lake
      var streams = [
        { pt: iso(-28, -5, 6.2, ox, oy), col: '#2563EB' },
        { pt: iso(-25, 9, 6.2, ox, oy), col: '#0284C7' },
        { pt: iso(28, -5, 6.2, ox, oy), col: '#D97706' },
        { pt: iso(25, 9, 6.2, ox, oy), col: '#059669' }
      ];
      for (var si = 0; si < streams.length; si++) {
        var st = streams[si];
        html.push(lineSeg(st.pt, [px, py], st.col, 1.35, 'stroke-dasharray="2.5 2"'));
        html.push('<circle cx="' + st.pt[0] + '" cy="' + st.pt[1] + '" r="3.0" fill="' + st.col + '" stroke="#1F1E1B" stroke-width="1"/>');
      }

      // 2.5D Isometric Data-Correlation Prism (#7C3AED) rising from Context Lake
      var apex = [px, r2(py - 25)];
      var leftV = [r2(px - 17), r2(py - 8.5)];
      var rightV = [r2(px + 17), r2(py - 8.5)];
      var frontV = [px, r2(py + 6.5)];
      html.push(poly([apex, leftV, frontV], '#8B5CF6', '#1F1E1B', 1.45));
      html.push(poly([apex, frontV, rightV], '#6D28D9', '#1F1E1B', 1.45));
      html.push(poly([apex, [r2(px + 9.5), r2(py - 13)], [px, r2(py - 4.5)], [r2(px - 9.5), r2(py - 13)]], 'url(#sp-grad-secops-xdr)', '#FFFFFF', 0.85));
      html.push(lineSeg(apex, frontV, '#FFFFFF', 1.15, 'stroke-opacity="0.7"'));

      // Correlation constellation inside prism
      var c1 = [r2(px - 6.5), r2(py - 8.5)];
      var c2 = [px, r2(py - 13.5)];
      var c3 = [r2(px + 6.5), r2(py - 8.5)];
      html.push(lineSeg(c1, c2, '#FFFFFF', 1.1));
      html.push(lineSeg(c2, c3, '#FFFFFF', 1.1));
      html.push(lineSeg(c1, c3, '#DDD6FE', 0.95));
      html.push('<circle cx="' + c1[0] + '" cy="' + c1[1] + '" r="1.9" fill="#FCD34D" stroke="#1F1E1B" stroke-width="0.7"/>');
      html.push('<circle cx="' + c2[0] + '" cy="' + c2[1] + '" r="2.2" fill="#FFFFFF" stroke="#1F1E1B" stroke-width="0.7"/>');
      html.push('<circle cx="' + c3[0] + '" cy="' + c3[1] + '" r="1.9" fill="#A7F3D0" stroke="#1F1E1B" stroke-width="0.7"/>');

      return html.join('');
    },

    'secops-mdr': function () {
      var ox = 0;
      var oy = 1.5;
      var html = [];

      // Emerald/teal 24/7 SOC command plinth (strictly bounded within x: [-62..+62], y: [-32..+23])
      html.push(renderIsoBox(42, 20, 6, ox, oy, {
        topFill: '#F0FDFA',
        frontFill: '#CCFBF1',
        rightFill: '#99F6E4'
      }));

      // Left-center 24/7 SOC Command Console Desk (#0F766E)
      var deskBase = iso(-11, 2, 6, ox, oy);
      html.push(renderIsoBox(16, 8.5, 4.5, deskBase[0], deskBase[1], {
        topFill: '#E2E8F0',
        frontFill: '#0F766E',
        rightFill: '#115E59',
        strokeW: 1.35
      }));

      // Dual SOC telemetry monitors mounted atop console (strictly y >= -28.5)
      html.push('<rect x="-28.5" y="-28.5" width="16.5" height="14" rx="2.2" fill="#0F172A" stroke="#1F1E1B" stroke-width="1.35"/>');
      html.push('<rect x="-26.3" y="-26.3" width="12.1" height="9.6" rx="1" fill="#1E293B"/>');
      html.push('<polyline points="-25.2,-20.5 -22.5,-23.2 -19.8,-19.8 -17.0,-24.2 -15.2,-21.4" fill="none" stroke="#10B981" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>');
      html.push('<rect x="-25.2" y="-18.4" width="8.5" height="1.4" rx="0.7" fill="#5EEAD4"/>');

      html.push('<rect x="-10" y="-27.5" width="16.5" height="14" rx="2.2" fill="#0F172A" stroke="#1F1E1B" stroke-width="1.35"/>');
      html.push('<rect x="-7.8" y="-25.3" width="12.1" height="9.6" rx="1" fill="#1E293B"/>');
      html.push('<rect x="-6.5" y="-23.6" width="9.5" height="2.0" rx="1" fill="#14B8A6"/>');
      html.push('<rect x="-6.5" y="-20.4" width="6.5" height="1.6" rx="0.8" fill="#99F6E4"/>');
      html.push('<rect x="-6.5" y="-17.8" width="8.0" height="1.6" rx="0.8" fill="#10B981"/>');
      html.push('<circle cx="2.5" cy="-17.0" r="1.4" fill="#10B981"/>');

      // SOC Analyst figure in front-left
      html.push(renderUserFigure(-24, 2, '#5EEAD4', 0.90));

      // Right-front Agentic AI Beacon Pedestal + Diamond AI Core (#0D9488)
      var aiBase = iso(22, -1, 6, ox, oy);
      html.push(renderIsoBox(8.5, 7.5, 6.5, aiBase[0], aiBase[1], {
        topFill: 'url(#sp-grad-secops-mdr)',
        frontFill: '#0F766E',
        rightFill: '#115E59',
        strokeW: 1.35
      }));

      var bx = r2(aiBase[0]);
      var by = -17.5;
      html.push('<ellipse class="sp-iso-ndr-pulse" cx="' + bx + '" cy="' + by + '" rx="14" ry="8" fill="none" stroke="#0D9488" stroke-width="1.35" stroke-dasharray="3.5 2.5"/>');
      html.push('<polygon points="' + bx + ',' + r2(by - 8.5) + ' ' + r2(bx - 7.5) + ',' + by + ' ' + bx + ',' + r2(by + 8.5) + '" fill="#14B8A6" stroke="#1F1E1B" stroke-width="1.25" stroke-linejoin="round"/>');
      html.push('<polygon points="' + bx + ',' + r2(by - 8.5) + ' ' + r2(bx + 7.5) + ',' + by + ' ' + bx + ',' + r2(by + 8.5) + '" fill="#0F766E" stroke="#1F1E1B" stroke-width="1.25" stroke-linejoin="round"/>');
      html.push('<circle cx="' + bx + '" cy="' + by + '" r="2.2" fill="#FFFFFF"/>');

      return html.join('');
    },

    'threat-cloud': function () {
      var ox = 0;
      var oy = 1.5;
      var html = [];

      // Crimson external threat plinth (strictly bounded within x: [-62..+62], y: [-32..+23])
      html.push(renderIsoBox(42, 20, 6, ox, oy, {
        topFill: '#FEF2F2',
        frontFill: '#FECACA',
        rightFill: '#FCA5A5'
      }));

      // Left-center Dark Storm Threat Cloud (#1E293B / #DC2626)
      html.push(
        '<path d="M -38 2 C -45 2 -48 -4 -44 -11 C -41 -16 -33 -17 -28 -14 ' +
        'C -25 -26 -11 -31 1 -26 C 8 -30 19 -26 22 -17 ' +
        'C 29 -16 33 -9 31 -2 C 30 2 24 3 16 3 Z" ' +
        'fill="#1E293B" stroke="#DC2626" stroke-width="1.75" stroke-linejoin="round"/>'
      );
      html.push(
        '<path d="M -35 1 C -18 1 4 1 20 1 C 25 1 28 -2 27 -5 C 12 -2 -18 -2 -35 1 Z" ' +
        'fill="#7F1D1D" stroke="none"/>'
      );

      // Amber warning lightning bolt inside threat cloud
      html.push(
        '<polygon points="-6,-22 -12,-10 -5,-10 -9,-1 3,-13 -4,-13" ' +
        'fill="#F59E0B" stroke="#1F1E1B" stroke-width="1.1" stroke-linejoin="round"/>'
      );

      // Crimson alert triangle emblem on left cloud flank
      html.push('<polygon points="-24,-16 -31,-4 -17,-4" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.05" stroke-linejoin="round"/>');
      html.push('<line x1="-24" y1="-12" x2="-24" y2="-8.2" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>');
      html.push('<circle cx="-24" cy="-6.2" r="0.85" fill="#FFFFFF"/>');

      // Right-front C2 / Ransomware Attack Vector Module
      var c2Base = iso(21, 3, 6, ox, oy);
      html.push(renderIsoBox(10.5, 7.5, 9, c2Base[0], c2Base[1], {
        topFill: '#FEE2E2',
        frontFill: 'url(#sp-grad-threat)',
        rightFill: '#7F1D1D',
        strokeW: 1.4
      }));
      var c2Top = iso(0, 0, 9.1, c2Base[0], c2Base[1]);
      html.push('<circle cx="' + c2Top[0] + '" cy="' + c2Top[1] + '" r="4.0" fill="none" stroke="#DC2626" stroke-width="1.2"/>');
      html.push('<circle cx="' + c2Top[0] + '" cy="' + c2Top[1] + '" r="1.6" fill="#F59E0B"/>');
      var c2Face = iso(0, 7.6, 4.5, c2Base[0], c2Base[1]);
      html.push('<circle cx="' + c2Face[0] + '" cy="' + c2Face[1] + '" r="2.8" fill="#FEF2F2" stroke="#1F1E1B" stroke-width="0.9"/>');
      html.push('<circle cx="' + c2Face[0] + '" cy="' + c2Face[1] + '" r="1.2" fill="#DC2626"/>');

      return html.join('');
    },

    'ecosystem-sources': function () {
      var ox = 0;
      var oy = 1.5;
      var html = [];

      // Indigo/violet 500+ multi-source ecosystem plinth (strictly bounded within x: [-62..+62], y: [-32..+23])
      html.push(renderIsoBox(42, 20, 6, ox, oy, {
        topFill: '#EEF2FF',
        frontFill: '#E0E7FF',
        rightFill: '#C7D2FE'
      }));

      // Helper for 4 domain tiles (Email, Identity, Cloud, NDR)
      function renderEcoTile(tu, tv, topF, frontF, rightF, dotCol) {
        var tBase = iso(tu, tv, 6, ox, oy);
        var out = [];
        out.push(renderIsoBox(9, 6.2, 5.2, tBase[0], tBase[1], {
          topFill: topF,
          frontFill: frontF,
          rightFill: rightF,
          strokeW: 1.25
        }));
        var dPt = iso(0, 0, 5.3, tBase[0], tBase[1]);
        out.push('<circle cx="' + dPt[0] + '" cy="' + dPt[1] + '" r="2.7" fill="' + dotCol + '" stroke="#FFFFFF" stroke-width="0.9"/>');
        return out.join('');
      }

      // 4 Isometric Ecosystem Tiles in balanced 2x2 grid
      html.push(renderEcoTile(-14.5, -8.5, '#DBEAFE', '#3B82F6', '#1D4ED8', '#2563EB')); // Email
      html.push(renderEcoTile(14.5, -8.5, '#EDE9FE', '#8B5CF6', '#6D28D9', '#7C3AED'));  // Identity
      html.push(renderEcoTile(-14.5, 8.5, '#E0F2FE', '#0EA5E9', '#0369A1', '#0284C7'));  // Cloud
      html.push(renderEcoTile(14.5, 8.5, '#FEF3C7', '#F59E0B', '#B45309', '#D97706'));   // NDR

      // Indigo bus lines connecting 4 tiles toward central elevated 500+ Hub
      var hubCtr = [0, -14];
      var tileTops = [
        iso(-14.5, -8.5, 11.2, ox, oy),
        iso(14.5, -8.5, 11.2, ox, oy),
        iso(-14.5, 8.5, 11.2, ox, oy),
        iso(14.5, 8.5, 11.2, ox, oy)
      ];
      for (var ti = 0; ti < tileTops.length; ti++) {
        html.push(lineSeg(tileTops[ti], hubCtr, '#4F46E5', 1.25, 'stroke-dasharray="2.5 1.8"'));
      }

      // Elevated central Indigo/Violet 500+ Connector Hub (#4F46E5 / #7C3AED)
      html.push(renderIsoBox(9.5, 6.5, 7, 0, -14, {
        topFill: '#6366F1',
        frontFill: '#4F46E5',
        rightFill: '#3730A3',
        strokeW: 1.4
      }));
      html.push('<rect x="-13" y="-26.5" width="26" height="11" rx="5.5" fill="#FFFFFF" stroke="#4F46E5" stroke-width="1.3"/>');
      html.push('<text x="0" y="-18.6" text-anchor="middle" font-size="7.6" font-weight="800" fill="#3730A3">500+</text>');

      return html.join('');
    },

    'internal-firewall': function () {
      var ox = 0;
      var oy = 1.2;
      var w = 44;
      var d = 18;
      var h = 15.5;
      var html = [];

      // Compact East-West inspection barrier arch (bounded within x: [-58..+58], y: [-38..+14])
      html.push(
        '<path d="M -58 10 C -58 -19 -34 -32 0 -32 C 34 -32 58 -19 58 10 L 49 13 C 49 -11 28 -24 0 -24 C -28 -24 -49 -11 -49 13 Z" ' +
        'fill="#005BC8" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.45" stroke-dasharray="4.5 3" stroke-linejoin="round"/>'
      );
      // Soft halo + Shield crest perched at arch peak (max top -37.7 >= -38)
      html.push('<circle cx="0" cy="-31.5" r="6.2" fill="#F7F5EE" fill-opacity="0.88" stroke="#005BC8" stroke-width="1"/>');
      html.push(renderUprightMiniShield(0, -31.5, 9.0, '#005BC8', '#1F1E1B'));

      // Sophos XGS Internal Segmentation Chassis (bounded strictly within x: [-60.7..+58.3], y: [-34.8..+21.7])
      html.push(renderIsoBox(w, d, h, ox, oy, {
        topFill: 'url(#sp-grad-glacier)',
        frontFill: 'url(#sp-grad-blue)',
        rightFill: '#1B4B8A',
        rackEars: true,
        earFill: '#CBD5E1'
      }));

      // Top face: Sophos Shield + accent stripe + compact 'ISFW' dark-slate pill + louvers
      html.push(renderIsoShieldOnTop(-24, -1, 0.36, h + 0.1, ox, oy, '#005BC8'));
      html.push(poly(topRect(-41, 10, 41, 14, h + 0.1, ox, oy), '#005BC8', null, 0));
      for (var lv = 0; lv < 3; lv++) {
        var lu = -6 + lv * 5.2;
        html.push(lineSeg(iso(lu, -11, h + 0.1, ox, oy), iso(lu, 1, h + 0.1, ox, oy), '#94A3B8', 1.15));
      }
      html.push(poly(topRect(8, -8, 36, 5, h + 0.12, ox, oy), '#1E293B', '#1F1E1B', 1.0));
      var isfwPt = iso(22, -1.5, h + 0.2, ox, oy);
      html.push(
        '<text x="' + isfwPt[0] + '" y="' + r2(isfwPt[1] + 2.1) + '" text-anchor="middle" ' +
        'transform="rotate(19.3,' + isfwPt[0] + ',' + isfwPt[1] + ')" ' +
        'font-size="6.4" font-weight="800" letter-spacing="0.06em" fill="#FFFFFF">ISFW</text>'
      );

      // Front-left faceplate: Dark Xstream OLED status screen + glowing waveform
      html.push(poly(frontFaceRect(-39, -16, d, 3.0, 12.2, ox, oy), '#0F172A', '#1F1E1B', 0.95));
      var wPts = [
        iso(-36.5, d, 6.4, ox, oy),
        iso(-32, d, 9.2, ox, oy),
        iso(-27.5, d, 5.6, ox, oy),
        iso(-23, d, 10.0, ox, oy),
        iso(-18.5, d, 7.2, ox, oy)
      ];
      html.push(
        '<polyline points="' + ptsAttr(wPts) + '" fill="none" stroke="#10B981" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>'
      );
      var wPts2 = [
        iso(-36.5, d, 4.8, ox, oy),
        iso(-31, d, 6.3, ox, oy),
        iso(-25.5, d, 4.4, ox, oy),
        iso(-18.5, d, 6.0, ox, oy)
      ];
      html.push(
        '<polyline points="' + ptsAttr(wPts2) + '" fill="none" stroke="#60A5FA" stroke-width="1.0" stroke-linecap="round" stroke-linejoin="round"/>'
      );

      // 6 RJ45 Ports (2x3 bank) + 2 SFP+ fiber cages
      html.push(renderIsoPorts({
        cols: 3,
        rows: 2,
        uStart: -11,
        uStep: 8.2,
        uWidth: 6.0,
        v: d,
        zTop: 12.0,
        zStep: 4.5,
        portH: 3.3,
        ox: ox,
        oy: oy,
        bezelStroke: '#93C5FD',
        ledFn: function (r, c) {
          return (r + c) % 2 === 0 ? '#10B981' : '#60A5FA';
        }
      }));
      html.push(renderIsoPorts({
        cols: 2,
        rows: 1,
        uStart: 17,
        uStep: 10.5,
        uWidth: 8.0,
        v: d,
        zTop: 11.4,
        portH: 5.0,
        ox: ox,
        oy: oy,
        portFill: '#0F172A',
        bezelStroke: '#E2E8F0',
        ledFn: function () { return '#10B981'; }
      }));

      // Right side face cooling grille
      html.push(renderSideVents(w, -11, 11, 11.5, 3, 2.7, ox, oy, '#93C5FD'));
      return html.join('');
    },

    'sophos-fusion': function () {
      var ox = 0;
      var oy = 0.8;
      var html = [];

      // Lower Indigo/Glacier Unified Control Plane base (strictly bounded within x: [-60..+60], y: [-32..+22])
      html.push(renderIsoBox(42, 19, 4.5, ox, oy, {
        topFill: '#E0E7FF',
        frontFill: 'url(#sp-grad-fusion)',
        rightFill: '#3730A3',
        strokeW: 1.5
      }));

      // Elevated Glacier/Indigo Unified Control Plane platform tier
      var pBase = iso(0, 0, 4.5, ox, oy);
      var px = pBase[0];
      var py = pBase[1];
      html.push(renderIsoBox(36, 15.5, 3.5, px, py, {
        topFill: '#EEF2FF',
        frontFill: '#4F46E5',
        rightFill: '#4338CA',
        strokeW: 1.4
      }));

      // Crisp inner Glacier control-plane perimeter frame on top deck
      html.push(poly(topRect(-32.5, -12.5, 32.5, 12.5, 3.56, px, py), '#EEF2FF', '#818CF8', 0.9));

      // Policy-sync distribution links radiating to Endpoint, EDR & Firewall sync pads
      var syncTargets = [
        { u: -4, v: 11.5, top: '#DBEAFE', front: '#2563EB', right: '#1D4ED8', dot: '#2563EB' },
        { u: 16, v: 11.2, top: '#E0F2FE', front: '#0284C7', right: '#0369A1', dot: '#0284C7' },
        { u: 28.5, v: -2.5, top: '#DBEAFE', front: '#005BC8', right: '#1E3A8A', dot: '#005BC8' }
      ];
      var hubPt = iso(-3, -2, 3.62, px, py);
      var tPts = [];
      for (var li = 0; li < syncTargets.length; li++) {
        var pt = iso(syncTargets[li].u, syncTargets[li].v, 3.58, px, py);
        tPts.push(pt);
        html.push(lineSeg(hubPt, pt, '#4F46E5', 1.35, 'stroke-dasharray="2.6 1.8"'));
      }

      // Console support pedestal sitting over hub origin on elevated deck
      var pedBase = iso(-3, -2, 3.56, px, py);
      html.push(renderIsoBox(7.5, 4.2, 2.4, pedBase[0], pedBase[1], {
        topFill: '#818CF8',
        frontFill: '#4F46E5',
        rightFill: '#3730A3',
        strokeW: 1.2
      }));

      // Downstream isometric policy-sync target nodes (Endpoint, EDR, Firewall)
      for (var st = 0; st < syncTargets.length; st++) {
        var tg = syncTargets[st];
        var tPt = tPts[st];
        html.push(renderIsoBox(4.0, 2.8, 2.2, tPt[0], tPt[1], {
          topFill: tg.top,
          frontFill: tg.front,
          rightFill: tg.right,
          strokeW: 1.1
        }));
        var dTop = iso(0, 0, 2.26, tPt[0], tPt[1]);
        html.push('<circle cx="' + dTop[0] + '" cy="' + dTop[1] + '" r="1.25" fill="' + tg.dot + '"/>');
      }

      // 2.5D Bevelled Wide Unified Console Display (x: [-34..+28.8], y: [-30.8..-10.4])
      html.push(poly([[-34, -29.4], [-31.2, -30.8], [28.8, -30.8], [26, -29.4]], '#818CF8', '#1F1E1B', 1.25));
      html.push(poly([[26, -29.4], [28.8, -30.8], [28.8, -11.8], [26, -10.4]], '#3730A3', '#1F1E1B', 1.25));
      html.push('<rect x="-34" y="-29.4" width="60" height="19" rx="1.8" fill="#0F172A" stroke="#1F1E1B" stroke-width="1.35"/>');

      // Console screen backdrop + top Indigo Unified Control header strip
      html.push('<rect x="-32.2" y="-27.8" width="56.4" height="15.8" rx="1" fill="#1E293B"/>');
      html.push('<rect x="-32.2" y="-27.8" width="56.4" height="7.0" rx="0.8" fill="url(#sp-grad-fusion)"/>');

      // Mini Sophos Shield crest on header-left + compact 'FUSION' indicator pill on header-right
      html.push(renderUprightMiniShield(-27.2, -24.3, 5.6, '#FFFFFF', '#312E81'));
      html.push('<circle cx="-20.4" cy="-24.3" r="1.15" fill="#34D399"/>');
      html.push('<rect x="-17.8" y="-25.1" width="10.5" height="1.6" rx="0.8" fill="#E0E7FF"/>');
      html.push('<rect x="-4.5" y="-27.1" width="27.2" height="5.6" rx="2.8" fill="#FFFFFF" stroke="#312E81" stroke-width="0.65"/>');
      html.push('<text x="9.1" y="-22.5" text-anchor="middle" font-size="4.9" font-weight="800" letter-spacing="0.05em" fill="#3730A3">FUSION</text>');

      // Green Heartbeat telemetry waveform inside left/center screen pane
      html.push('<line x1="-30.4" y1="-16.0" x2="5.2" y2="-16.0" stroke="#334155" stroke-width="0.65"/>');
      html.push(
        '<polyline points="-30.4,-16.0 -24.2,-16.0 -22.0,-18.8 -19.8,-13.4 -17.5,-19.4 -15.2,-13.8 -12.8,-16.0 -6.4,-16.0 -4.2,-18.5 -2.0,-13.6 0.2,-18.9 2.5,-16.0 5.2,-16.0" ' +
        'fill="none" stroke="#10B981" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>'
      );
      html.push('<circle cx="5.2" cy="-16.0" r="1.3" fill="#34D399"/>');

      // Policy-sync status telemetry bars on right screen pane
      html.push('<circle cx="9.6" cy="-18.5" r="1.1" fill="#10B981"/>');
      html.push('<rect x="12.2" y="-19.2" width="10.2" height="1.4" rx="0.7" fill="#818CF8"/>');
      html.push('<circle cx="9.6" cy="-16.0" r="1.1" fill="#10B981"/>');
      html.push('<rect x="12.2" y="-16.7" width="8.6" height="1.4" rx="0.7" fill="#60A5FA"/>');
      html.push('<circle cx="9.6" cy="-13.5" r="1.1" fill="#10B981"/>');
      html.push('<rect x="12.2" y="-14.2" width="9.4" height="1.4" rx="0.7" fill="#C7D2FE"/>');

      return html.join('');
    },

    'branch-firewall': function () {
      var ox = 0;
      var oy = 3.5;
      var w = 35;
      var d = 16;
      var h = 13;
      var html = [];

      // Compact desktop rubber feet cleanly below front/side corners (within y <= 23)
      html.push(poly(frontFaceRect(-w + 2, -w + 7, d, -2.0, 0.4, ox, oy), '#1E293B', '#1F1E1B', 0.9));
      html.push(poly(frontFaceRect(w - 7, w - 2, d, -2.0, 0.4, ox, oy), '#1E293B', '#1F1E1B', 0.9));
      html.push(poly(rightFaceRect(w, -d + 2, -d + 7, -2.0, 0.4, ox, oy), '#0F172A', '#1F1E1B', 0.9));

      // Twin compact rear SD-WAN / LTE uplink fins + subtle link bridge (strictly within [-50..50, -36..23])
      var finL = iso(-26, -13, h, ox, oy);
      var finR = iso(14, -13, h, ox, oy);
      html.push('<rect x="' + r2(finL[0] - 1.8) + '" y="' + r2(finL[1] - 10.5) + '" width="3.6" height="11.5" rx="1.6" fill="#1E293B" stroke="#1F1E1B" stroke-width="1.1"/>');
      html.push('<circle cx="' + finL[0] + '" cy="' + r2(finL[1] - 9.0) + '" r="1.15" fill="#10B981"/>');
      html.push('<rect x="' + r2(finR[0] - 1.8) + '" y="' + r2(finR[1] - 10.5) + '" width="3.6" height="11.5" rx="1.6" fill="#1E293B" stroke="#1F1E1B" stroke-width="1.1"/>');
      html.push('<circle cx="' + finR[0] + '" cy="' + r2(finR[1] - 9.0) + '" r="1.15" fill="#0EA5E9"/>');
      html.push(
        '<path d="M ' + finL[0] + ' ' + r2(finL[1] - 9.5) + ' Q 6 -33 ' + finR[0] + ' ' + r2(finR[1] - 9.5) + '" ' +
        'fill="none" stroke="#0284C7" stroke-width="1.35" stroke-dasharray="3.2 2.2" stroke-linecap="round"/>'
      );

      // Compact Sophos XGS Desktop Branch Firewall Chassis (no rack ears)
      html.push(renderIsoBox(w, d, h, ox, oy, {
        topFill: 'url(#sp-grad-glacier)',
        frontFill: 'url(#sp-grad-blue)',
        rightFill: '#1B4B8A',
        strokeW: 1.55
      }));

      // Top face: Sophos Shield + SD-WAN accent strip + cooling vents + compact 'SD-WAN' pill
      html.push(renderIsoShieldOnTop(-21, -1, 0.34, h + 0.1, ox, oy, '#005BC8'));
      html.push(poly(topRect(-32, 10.0, 32, 13.4, h + 0.1, ox, oy), '#0284C7', null, 0));
      for (var lv = 0; lv < 3; lv++) {
        var lu = -7 + lv * 4.5;
        html.push(lineSeg(iso(lu, -10, h + 0.1, ox, oy), iso(lu, 2, h + 0.1, ox, oy), '#94A3B8', 1.1));
      }
      html.push(poly(topRect(6, -9, 30, 4, h + 0.12, ox, oy), '#0F172A', '#1F1E1B', 0.95));
      var sdwanPt = iso(18, -2.5, h + 0.2, ox, oy);
      html.push(
        '<text x="' + sdwanPt[0] + '" y="' + r2(sdwanPt[1] + 1.8) + '" text-anchor="middle" ' +
        'transform="rotate(19.3,' + sdwanPt[0] + ',' + sdwanPt[1] + ')" ' +
        'font-size="4.8" font-weight="800" letter-spacing="0.04em" fill="#FFFFFF">SD-WAN</text>'
      );

      // Front-left face: Dedicated LED status strip bar + Dual-WAN SD-WAN bay + 4 LAN ports
      html.push(poly(frontFaceRect(-32.2, -13.5, d, 3.6, 9.6, ox, oy), '#0F172A', '#93C5FD', 0.8));
      var stripLeds = ['#10B981', '#10B981', '#0EA5E9', '#0EA5E9', '#34D399'];
      for (var sli = 0; sli < stripLeds.length; sli++) {
        var slPt = iso(-29.2 + sli * 3.25, d, 7.2, ox, oy);
        html.push('<circle cx="' + slPt[0] + '" cy="' + slPt[1] + '" r="1.05" fill="' + stripLeds[sli] + '"/>');
      }
      html.push(lineSeg(iso(-29.2, d, 5.0, ox, oy), iso(-16.0, d, 5.0, ox, oy), '#34D399', 1.15));

      // Dual-WAN / SD-WAN link port bezel + 2 highlighted WAN ports
      html.push(poly(frontFaceRect(-11.2, 6.8, d, 2.4, 10.4, ox, oy), '#1E3A8A', '#34D399', 0.85));
      html.push(renderIsoPorts({
        cols: 2,
        rows: 1,
        uStart: -9.4,
        uStep: 8.2,
        uWidth: 6.0,
        v: d,
        zTop: 8.4,
        portH: 4.5,
        ox: ox,
        oy: oy,
        bezelStroke: '#34D399',
        ledFn: function (r, c) {
          return c === 0 ? '#10B981' : '#0EA5E9';
        }
      }));

      // 4 compact LAN ports (2x2)
      html.push(renderIsoPorts({
        cols: 2,
        rows: 2,
        uStart: 10.6,
        uStep: 10.0,
        uWidth: 7.2,
        v: d,
        zTop: 10.2,
        zStep: 4.3,
        portH: 3.1,
        ox: ox,
        oy: oy,
        bezelStroke: '#93C5FD',
        ledFn: function (r, c) {
          return (r + c) % 2 === 0 ? '#10B981' : '#60A5FA';
        }
      }));

      // Right side face cooling grille
      html.push(renderSideVents(w, -10, 10, 9.5, 3, 2.5, ox, oy, '#93C5FD'));
      return html.join('');
    },

    'ho-users-ep': function () {
      var ox = 0;
      var oy = 0;
      var html = [];

      // Head Office warm ivory isometric tray (x in [-68..+68], y <= +25)
      html.push(renderIsoBox(48, 23, 6.5, ox, oy, {
        topFill: '#EFECE4',
        frontFill: '#DDD6C7',
        rightFill: '#C7BFB0'
      }));

      // 2 Head Office workstations with Endpoint/EDR blue monitors
      html.push(renderCompactDeskMonitor(iso(-18, -3, 6.5, ox, oy), '#2563EB'));
      html.push(renderCompactDeskMonitor(iso(14, -7, 6.5, ox, oy), '#0284C7'));

      // 2 Head Office users cleanly positioned front-left/center
      var u1 = iso(-24, 13, 6.5, ox, oy);
      var u2 = iso(-1, 14, 6.5, ox, oy);
      html.push(renderUserFigure(u1[0], u1[1], '#F4A999', 1.0));
      html.push(renderUserFigure(u2[0], u2[1], '#A9CBF4', 1.0));

      // Right-front Endpoint/EDR defense module cube + mini shield on top
      var epBase = iso(26, 6, 6.5, ox, oy);
      html.push(renderIsoBox(10.5, 7.5, 9.5, epBase[0], epBase[1], {
        topFill: 'url(#sp-grad-secops-ep)',
        frontFill: '#1D4ED8',
        rightFill: '#1E3A8A',
        strokeW: 1.35
      }));
      html.push(renderIsoShieldOnTop(0, 0, 0.30, 9.6, epBase[0], epBase[1], '#FFFFFF'));
      html.push(renderSideVents(10.5, -4.5, 4.5, 7.2, 2, 2.4, epBase[0], epBase[1], '#93C5FD'));

      // Endpoint/EDR Security Shield crest + dashed sync link to active Heartbeat green pulse indicator
      html.push('<line x1="25" y1="-19" x2="31" y2="-17" stroke="#10B981" stroke-width="1.35" stroke-dasharray="2.4 1.8"/>');
      html.push(renderEndpointShieldHalo(18, -21, {
        haloR: 8.8,
        shieldH: 12.6,
        shieldFill: '#2563EB',
        ringStroke: '#0284C7'
      }));

      // Active Heartbeat green pulse indicator (animated ring + ECG pulse waveform)
      html.push('<circle class="sp-iso-ndr-pulse" cx="37" cy="-15" r="11.2" fill="none" stroke="#10B981" stroke-width="1.45" stroke-dasharray="3.4 2.2"/>');
      html.push('<circle cx="37" cy="-15" r="8.0" fill="#ECFDF5" stroke="#059669" stroke-width="1.35"/>');
      html.push(
        '<polyline points="30.6,-15 33.2,-15 34.7,-18.4 36.8,-11.3 38.6,-17.1 40.0,-15 43.4,-15" ' +
        'fill="none" stroke="#059669" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>'
      );
      html.push('<circle cx="43.4" cy="-15" r="1.45" fill="#10B981"/>');

      return html.join('');
    },

    'ho-servers-ep': function () {
      var ox = 0;
      var oy = 2;
      var html = [];

      // Head Office Data Center lavender-slate platform (x in [-71..+71], y <= +27)
      html.push(renderIsoBox(49, 25, 6, ox, oy, {
        topFill: '#ECE8F8',
        frontFill: '#D4CCF0',
        rightFill: '#B6AAD9'
      }));

      // 2 Enterprise Server Racks
      html.push(renderCompactServerRack(iso(-24, -4, 6, ox, oy), 12.5, 9.5, 22));
      html.push(renderCompactServerRack(iso(2, -11, 6, ox, oy), 12.5, 9.5, 22));

      // Lavender Data Center Database Cylinder with tier rings & status LEDs
      var dbBase = iso(26, 6, 6, ox, oy);
      var dbX = dbBase[0];
      var dbY = dbBase[1];
      var dbRx = 13.5;
      var dbRy = 5.6;
      var dbH = 21;
      html.push(
        '<path d="M ' + r2(dbX - dbRx) + ' ' + r2(dbY - dbH) +
        ' L ' + r2(dbX - dbRx) + ' ' + r2(dbY) +
        ' A ' + dbRx + ' ' + dbRy + ' 0 0 0 ' + r2(dbX + dbRx) + ' ' + r2(dbY) +
        ' L ' + r2(dbX + dbRx) + ' ' + r2(dbY - dbH) + ' Z" ' +
        'fill="url(#sp-grad-lavender)" stroke="#1F1E1B" stroke-width="1.5" stroke-linejoin="round"/>'
      );
      html.push('<rect x="' + r2(dbX - 9) + '" y="' + r2(dbY - dbH + 2.5) + '" width="4" height="' + r2(dbH - 3) + '" rx="1.8" fill="#FFFFFF" opacity="0.32"/>');
      for (var tier = 1; tier <= 2; tier++) {
        var ty = dbY - tier * 7.2;
        html.push(
          '<path d="M ' + r2(dbX - dbRx) + ' ' + r2(ty) +
          ' A ' + dbRx + ' ' + dbRy + ' 0 0 0 ' + r2(dbX + dbRx) + ' ' + r2(ty) + '" ' +
          'fill="none" stroke="#1F1E1B" stroke-width="1.15"/>'
        );
        html.push('<circle cx="' + r2(dbX - 7) + '" cy="' + r2(ty + 3.6) + '" r="1.25" fill="#6366F1"/>');
      }
      html.push(
        '<ellipse cx="' + dbX + '" cy="' + r2(dbY - dbH) + '" rx="' + dbRx + '" ry="' + dbRy + '" ' +
        'fill="#F3EFFE" stroke="#1F1E1B" stroke-width="1.5"/>'
      );
      html.push('<circle cx="' + r2(dbX - 7) + '" cy="' + r2(dbY - 3.6) + '" r="1.25" fill="#10B981"/>');

      // Endpoint/EDR Security Shield crest protecting Data Center workloads
      html.push(renderEndpointShieldHalo(-2, -26, {
        haloR: 8.8,
        shieldH: 12.6,
        shieldFill: '#2563EB',
        ringStroke: '#0284C7',
        hbDot: true
      }));

      // Server Lockdown pill badge + padlock emblem on right-front
      html.push('<rect x="8.5" y="1.5" width="46" height="14" rx="7" fill="#1F1E1B"/>');
      html.push('<rect x="7" y="0" width="46" height="14" rx="7" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.35"/>');
      html.push(renderMiniPadlockSeal(14, 7, '#4F46E5', '#4F46E5'));
      html.push('<text x="36.5" y="9.1" text-anchor="middle" font-size="5.5" font-weight="800" letter-spacing="0.03em" fill="#3730A3">LOCKDOWN</text>');

      return html.join('');
    },

    'branch-users-ep': function () {
      var ox = 0;
      var oy = 1;
      var html = [];

      // Lightweight branch sky-ivory plinth (no local servers; x in [-63..+63], y <= +24)
      html.push(renderIsoBox(44, 21, 6, ox, oy, {
        topFill: '#F0F9FF',
        frontFill: '#E0F2FE',
        rightFill: '#BAE6FD'
      }));

      // Compact branch workstation cluster (1 desk monitor + 1 open laptop)
      html.push(renderCompactDeskMonitor(iso(-19, -5, 6, ox, oy), '#0284C7'));
      html.push(renderCompactLaptop(iso(14, -7, 6, ox, oy), '#34D399', '#ECFDF5'));

      // 2 Branch user figures
      var u1 = iso(-22, 13, 6, ox, oy);
      var u2 = iso(3, 13, 6, ox, oy);
      html.push(renderUserFigure(u1[0], u1[1], '#93C5FD', 1.0));
      html.push(renderUserFigure(u2[0], u2[1], '#F4A999', 1.0));

      // Endpoint/EDR security shield crest with active Heartbeat dot
      html.push(renderEndpointShieldHalo(-2, -23, {
        haloR: 8.6,
        shieldH: 12.2,
        shieldFill: '#2563EB',
        ringStroke: '#0284C7',
        hbDot: true
      }));

      // Dashed uplink feed + SD-WAN uplink tag pill on right-front
      html.push('<line x1="22" y1="-4" x2="34" y2="0" stroke="#0284C7" stroke-width="1.3" stroke-dasharray="2.4 1.8"/>');
      html.push('<rect x="13.5" y="1.5" width="44" height="14" rx="7" fill="#1F1E1B"/>');
      html.push('<rect x="12" y="0" width="44" height="14" rx="7" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.35"/>');
      html.push('<circle cx="19" cy="7" r="4.5" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.0"/>');
      html.push('<path d="M 19 9.4 V 4.8 M 17.0 6.6 L 19 4.5 L 21.0 6.6" fill="none" stroke="#0284C7" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>');
      html.push('<text x="39.5" y="9.1" text-anchor="middle" font-size="6.0" font-weight="800" letter-spacing="0.03em" fill="#0369A1">SD-WAN</text>');

      return html.join('');
    },

    'remote-users-ep': function () {
      var ox = 0;
      var oy = 1.5;
      var html = [];

      // Soft violet remote-access plinth (x in [-60..+60], y <= +23)
      html.push(renderIsoBox(42, 20, 6, ox, oy, {
        topFill: '#F5F3FF',
        frontFill: '#EDE9FE',
        rightFill: '#DDD6FE'
      }));

      // Remote open laptop + mobile smartphone + user figure
      html.push(renderCompactLaptop(iso(-14, -3, 6, ox, oy), '#2563EB', '#BAE6FD'));

      var phonePt = iso(5, 8, 6, ox, oy);
      html.push(
        '<rect x="' + r2(phonePt[0] - 4.0) + '" y="' + r2(phonePt[1] - 12.2) + '" width="8.0" height="13.0" rx="1.9" fill="#1E293B" stroke="#1F1E1B" stroke-width="1.2"/>' +
        '<rect x="' + r2(phonePt[0] - 2.6) + '" y="' + r2(phonePt[1] - 10.4) + '" width="5.2" height="9.2" rx="0.8" fill="#93C5FD"/>' +
        '<circle cx="' + phonePt[0] + '" cy="' + r2(phonePt[1] - 5.8) + '" r="1.5" fill="#10B981"/>'
      );

      html.push(renderUserFigure(-28.5, 2.5, '#C4B5FD', 1.02));

      // Dashed ZTNA verification link to right-side Endpoint/ZTNA security card
      html.push('<line x1="-1" y1="-7.5" x2="11" y2="-9" stroke="#7C3AED" stroke-width="1.35" stroke-dasharray="2.4 1.8" stroke-linecap="round"/>');

      // Right-side Endpoint/EDR + ZTNA Security Card (x: [+12..+46], y: [-23..+2])
      html.push('<rect x="13.5" y="-21.5" width="34" height="25" rx="3.5" fill="#1F1E1B" opacity="0.16"/>');
      html.push('<rect x="12" y="-23" width="34" height="25" rx="3.5" fill="#FFFFFF" stroke="none"/>');
      html.push('<path d="M 12 -19.5 A 3.5 3.5 0 0 1 15.5 -23 H 42.5 A 3.5 3.5 0 0 1 46 -19.5 V -16.5 H 12 Z" fill="#7C3AED" stroke="none"/>');
      html.push('<line x1="12" y1="-16.5" x2="46" y2="-16.5" stroke="#1F1E1B" stroke-width="1.15"/>');
      html.push('<circle cx="15.8" cy="-19.8" r="0.95" fill="#FFFFFF"/>');
      html.push('<circle cx="18.8" cy="-19.8" r="0.95" fill="#10B981"/>');
      html.push('<rect x="22.5" y="-21.5" width="21" height="3.2" rx="1.6" fill="#F5F3FF" opacity="0.9"/>');
      html.push('<rect x="12" y="-23" width="34" height="25" rx="3.5" fill="none" stroke="#1F1E1B" stroke-width="1.4"/>');

      // Endpoint/EDR Shield centered inside card body + green Heartbeat status dot
      html.push(renderUprightMiniShield(27.5, -7.2, 12.4, '#2563EB', '#1F1E1B'));
      html.push('<circle cx="34.5" cy="-11.8" r="1.8" fill="#10B981" stroke="#FFFFFF" stroke-width="0.7"/>');

      // VPN / ZTNA pill badge + Padlock emblem seal on lower-right
      html.push('<rect x="11.5" y="4.5" width="32" height="11.5" rx="5.75" fill="#1F1E1B"/>');
      html.push('<rect x="10" y="3" width="32" height="11.5" rx="5.75" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.2"/>');
      html.push('<text x="23.0" y="10.8" text-anchor="middle" font-size="4.8" font-weight="800" letter-spacing="0.03em" fill="#5B21B6">VPN/ZTNA</text>');
      html.push(renderMiniPadlockSeal(44, 7.5, '#7C3AED', '#7C3AED'));

      return html.join('');
    },

    'idp-entra': function () {
      var ox = 0;
      var oy = 1;
      var html = [];

      // Azure/Entra sky-blue isometric platform tray (bounded within x:[-62..62], y:[-34..24])
      html.push(renderIsoBox(44, 21, 6, ox, oy, {
        topFill: '#EFF6FF',
        frontFill: '#BFDBFE',
        rightFill: '#93C5FD'
      }));

      // Cloud silhouette on left-center
      html.push(
        '<path d="M -44 3 C -50 3 -53 -3 -50 -9 C -47 -14 -40 -15 -35 -12 ' +
        'C -31 -24 -18 -29 -7 -24 C 0 -28 10 -25 13 -16 ' +
        'C 20 -16 25 -10 24 -3 C 23 2 18 4 12 4 Z" ' +
        'fill="#FFFFFF" stroke="#1F1E1B" stroke-width="1.6" stroke-linejoin="round"/>'
      );
      // Entra diamond identity emblem inside cloud
      html.push(
        '<polygon points="-15,-20 -5,-8 -15,-1 -25,-8" fill="#2563EB" stroke="#1F1E1B" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<polygon points="-15,-20 -5,-8 -15,-6" fill="#60A5FA" stroke="none"/>'
      );

      // Right-front SSO & MFA policy token card (x:[+8..+46], y:[-23..+3])
      html.push('<rect x="9.5" y="-21.5" width="38" height="25.5" rx="3.5" fill="#1F1E1B" opacity="0.16"/>');
      html.push('<rect x="8" y="-23" width="38" height="25.5" rx="3.5" fill="#FFFFFF" stroke="none"/>');
      html.push('<path d="M 8 -19.5 A 3.5 3.5 0 0 1 11.5 -23 H 42.5 A 3.5 3.5 0 0 1 46 -19.5 V -16 H 8 Z" fill="#2563EB" stroke="none"/>');
      html.push('<line x1="8" y1="-16" x2="46" y2="-16" stroke="#1F1E1B" stroke-width="1.15"/>');
      html.push('<circle cx="12" cy="-19.5" r="0.95" fill="#FFFFFF"/>');
      html.push('<circle cx="15.2" cy="-19.5" r="0.95" fill="#10B981"/>');
      html.push('<rect x="19" y="-21.1" width="24" height="3.2" rx="1.6" fill="#DBEAFE" opacity="0.9"/>');
      // Key/token lines + SSO/MFA badge
      html.push('<circle cx="16.5" cy="-8" r="3.2" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.15"/>');
      html.push('<line x1="19.8" y1="-8" x2="27" y2="-8" stroke="#2563EB" stroke-width="1.4" stroke-linecap="round"/>');
      html.push('<line x1="25" y1="-8" x2="25" y2="-5.5" stroke="#2563EB" stroke-width="1.3" stroke-linecap="round"/>');
      html.push('<rect x="12" y="-2" width="21" height="2.2" rx="1.1" fill="#94A3B8"/>');
      html.push('<rect x="8" y="-23" width="38" height="25.5" rx="3.5" fill="none" stroke="#1F1E1B" stroke-width="1.4"/>');
      html.push(renderMiniPadlockSeal(41, 4.5, '#2563EB', '#1D4ED8'));

      return html.join('');
    },

    'ad-directory': function () {
      var ox = 0;
      var oy = 2;
      var html = [];

      // On-Premises Teal/Slate Directory tray (bounded within x:[-60..60], y:[-38..24])
      html.push(renderIsoBox(44, 20, 6, ox, oy, {
        topFill: '#F0FDFA',
        frontFill: '#99F6E4',
        rightFill: '#5EEAD4'
      }));

      // Left-rear On-Prem Domain Controller Server Tower
      var dcBase = iso(-19, -2, 6, ox, oy);
      html.push(renderCompactServerRack(dcBase, 14.5, 9.5, 22));

      // Right-front Active Directory Org-Tree Hierarchy Card (x:[+4..+42], y:[-23..+3])
      html.push('<rect x="5.5" y="-21.5" width="38" height="25.5" rx="3.5" fill="#1F1E1B" opacity="0.16"/>');
      html.push('<rect x="4" y="-23" width="38" height="25.5" rx="3.5" fill="#FFFFFF" stroke="none"/>');
      html.push('<path d="M 4 -19.5 A 3.5 3.5 0 0 1 7.5 -23 H 38.5 A 3.5 3.5 0 0 1 42 -19.5 V -16 H 4 Z" fill="#0F766E" stroke="none"/>');
      html.push('<line x1="4" y1="-16" x2="42" y2="-16" stroke="#1F1E1B" stroke-width="1.15"/>');
      html.push('<circle cx="8" cy="-19.5" r="0.95" fill="#FFFFFF"/>');
      html.push('<circle cx="11.2" cy="-19.5" r="0.95" fill="#10B981"/>');
      html.push('<rect x="15" y="-21.1" width="23" height="3.2" rx="1.6" fill="#CCFBF1" opacity="0.9"/>');
      // Org-tree diagram: root node branching to 3 child AD group boxes
      html.push('<line x1="23" y1="-10.5" x2="23" y2="-6.5" stroke="#0F766E" stroke-width="1.2"/>');
      html.push('<line x1="12.5" y1="-6.5" x2="33.5" y2="-6.5" stroke="#0F766E" stroke-width="1.2"/>');
      html.push('<line x1="12.5" y1="-6.5" x2="12.5" y2="-2.5" stroke="#0F766E" stroke-width="1.2"/>');
      html.push('<line x1="23" y1="-6.5" x2="23" y2="-2.5" stroke="#0F766E" stroke-width="1.2"/>');
      html.push('<line x1="33.5" y1="-6.5" x2="33.5" y2="-2.5" stroke="#0F766E" stroke-width="1.2"/>');
      html.push('<rect x="17.5" y="-14" width="11" height="4.2" rx="1.2" fill="#0F766E"/>');
      html.push('<rect x="9.5" y="-3" width="6" height="3.8" rx="1" fill="#14B8A6"/>');
      html.push('<rect x="20" y="-3" width="6" height="3.8" rx="1" fill="#14B8A6"/>');
      html.push('<rect x="30.5" y="-3" width="6" height="3.8" rx="1" fill="#14B8A6"/>');
      html.push('<rect x="4" y="-23" width="38" height="25.5" rx="3.5" fill="none" stroke="#1F1E1B" stroke-width="1.4"/>');

      // AD Sync / Domain badge pill bottom-right
      html.push('<rect x="9.5" y="4.5" width="33" height="11" rx="5.5" fill="#1F1E1B"/>');
      html.push('<rect x="8" y="3" width="33" height="11" rx="5.5" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.2"/>');
      html.push('<text x="24.5" y="10.5" text-anchor="middle" font-size="4.9" font-weight="800" letter-spacing="0.03em" fill="#0F766E">AD · LDAP</text>');

      return html.join('');
    },

    'ztna-broker': function () {
      var ox = 0;
      var oy = 1;
      var html = [];

      // Violet Cloud PoP tray (bounded within x:[-62..62], y:[-36..24])
      html.push(renderIsoBox(45, 22, 6, ox, oy, {
        topFill: '#F5F3FF',
        frontFill: '#DDD6FE',
        rightFill: '#C4B5FD'
      }));

      // Central Cloud Broker Dome
      html.push(
        '<path d="M -38 2 C -45 2 -48 -4 -45 -10 C -42 -15 -34 -16 -29 -13 ' +
        'C -25 -26 -10 -33 3 -27 C 11 -32 23 -28 27 -18 ' +
        'C 35 -18 41 -11 40 -3 C 39 2 33 4 25 4 Z" ' +
        'fill="#FFFFFF" stroke="#1F1E1B" stroke-width="1.65" stroke-linejoin="round"/>'
      );
      html.push(
        '<path d="M -35 0.5 C -16 0.5 8 0.5 26 0.5 C 32 0.5 34 -2 33 -5 C 18 -2 -18 -2 -35 0.5 Z" ' +
        'fill="#EDE9FE" stroke="none"/>'
      );

      // Upright Zero Trust Shield centered on Cloud PoP
      html.push(renderUprightMiniShield(0, -10, 18.5, '#7C3AED', '#1F1E1B'));

      // Dual verification badges: left ID✓ and right HLTH✓
      html.push('<rect x="-43" y="-23" width="22" height="10.5" rx="5.25" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.15"/>');
      html.push('<text x="-32" y="-15.8" text-anchor="middle" font-size="5.1" font-weight="800" fill="#1D4ED8">ID ✓</text>');

      html.push('<rect x="19" y="-23" width="27" height="10.5" rx="5.25" fill="#ECFDF5" stroke="#059669" stroke-width="1.15"/>');
      html.push('<text x="32.5" y="-15.8" text-anchor="middle" font-size="5.0" font-weight="800" fill="#047857">HLTH ✓</text>');

      // Bottom PoP pill
      html.push('<rect x="-21" y="4.5" width="44" height="11" rx="5.5" fill="#1F1E1B"/>');
      html.push('<rect x="-22.5" y="3" width="44" height="11" rx="5.5" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.2"/>');
      html.push('<text x="-0.5" y="10.4" text-anchor="middle" font-size="4.8" font-weight="800" letter-spacing="0.04em" fill="#5B21B6">CLOUD PoP</text>');

      return html.join('');
    },

    'ztna-gateway': function () {
      var ox = 0;
      var oy = 1;
      var w = 39;
      var d = 17;
      var h = 13;
      var html = [];

      // ZTNA Gateway / Outbound Connector 1U Chassis (bounded within x:[-60..60], y:[-36..24])
      html.push(renderIsoBox(w, d, h, ox, oy, {
        topFill: '#EDE9FE',
        frontFill: 'url(#sp-grad-slate)',
        rightFill: '#DDD6FE',
        rackEars: true
      }));

      // Top purple accent band + Zero Trust Sophos shield + outward 443 arrow strip
      html.push(poly(topRect(-w + 4, -d + 2.5, w - 4, -d + 5.8, h + 0.1, ox, oy), '#6D28D9', null, 0));
      html.push(renderIsoShieldOnTop(-6, 1, 0.38, h + 0.12, ox, oy, '#6D28D9'));

      var outA = iso(10, 0, h + 0.12, ox, oy);
      var outB = iso(25, -4, h + 0.12, ox, oy);
      html.push(lineSeg(outA, outB, '#059669', 1.8));
      html.push('<circle cx="' + outB[0] + '" cy="' + outB[1] + '" r="2.2" fill="#10B981" stroke="#1F1E1B" stroke-width="0.9"/>');

      // Front Ethernet ports + LED strip
      html.push(renderIsoPorts({
        cols: 5,
        rows: 1,
        uStart: -34,
        uStep: 5.6,
        uWidth: 4.1,
        v: d,
        zTop: 9.4,
        portH: 3.6,
        ox: ox,
        oy: oy,
        bezelStroke: '#94A3B8',
        ledFn: function (_r, c) {
          return c === 4 ? '#60A5FA' : '#10B981';
        }
      }));
      html.push(renderSideVents(w, -8, 8, h - 2.8, 3, 2.5, ox, oy, '#64748B'));

      // 0-Inbound Outbound-443 pill + Zero Trust lock seal
      html.push('<rect x="-25" y="6.5" width="46" height="11" rx="5.5" fill="#1F1E1B"/>');
      html.push('<rect x="-26.5" y="5" width="46" height="11" rx="5.5" fill="#ECFDF5" stroke="#059669" stroke-width="1.2"/>');
      html.push('<text x="-3.5" y="12.4" text-anchor="middle" font-size="4.8" font-weight="800" fill="#065F46">OUT 443 ↗</text>');
      html.push(renderMiniPadlockSeal(36, 4.5, '#6D28D9', '#7C3AED'));

      return html.join('');
    },

    'protected-browser': function () {
      var ox = 0;
      var oy = 2;
      var html = [];

      // BYOD Ice-Blue Workspace Tray (bounded within x:[-60..60], y:[-34..24])
      html.push(renderIsoBox(43, 21, 6, ox, oy, {
        topFill: '#F0F9FF',
        frontFill: '#BAE6FD',
        rightFill: '#7DD3FC'
      }));

      // Left BYOD laptop + Contractor figure
      html.push(renderUserFigure(-30, 3, '#BAE6FD', 1.0));
      html.push(renderCompactLaptop(iso(-15, 2, 6, ox, oy), '#0284C7', '#E0F2FE'));

      // Right Sophos Protected Browser Isolated Window Card (x:[+8..+45], y:[-23..+3])
      html.push('<rect x="9.5" y="-21.5" width="37" height="25.5" rx="3.5" fill="#1F1E1B" opacity="0.16"/>');
      html.push('<rect x="8" y="-23" width="37" height="25.5" rx="3.5" fill="#FFFFFF" stroke="none"/>');
      html.push('<path d="M 8 -19.5 A 3.5 3.5 0 0 1 11.5 -23 H 41.5 A 3.5 3.5 0 0 1 45 -19.5 V -16 H 8 Z" fill="#0284C7" stroke="none"/>');
      html.push('<line x1="8" y1="-16" x2="45" y2="-16" stroke="#1F1E1B" stroke-width="1.15"/>');
      html.push('<circle cx="11.8" cy="-19.5" r="0.95" fill="#FFFFFF"/>');
      html.push('<circle cx="14.8" cy="-19.5" r="0.95" fill="#10B981"/>');
      html.push('<rect x="18" y="-21.1" width="24" height="3.2" rx="1.6" fill="#E0F2FE" opacity="0.9"/>');
      // Protected page + DLP no-copy bars inside browser card
      html.push('<rect x="11.5" y="-12.5" width="16" height="2.4" rx="1.2" fill="#0284C7"/>');
      html.push('<rect x="11.5" y="-8.2" width="22" height="2.0" rx="1.0" fill="#94A3B8"/>');
      html.push('<rect x="11.5" y="-4.0" width="14" height="2.0" rx="1.0" fill="#CBD5E1"/>');
      html.push('<rect x="8" y="-23" width="37" height="25.5" rx="3.5" fill="none" stroke="#1F1E1B" stroke-width="1.4"/>');

      // Right Shield Halo + Island pill
      html.push(renderEndpointShieldHalo(39, -2.5, {
        haloR: 7.4,
        ringStroke: '#0284C7',
        shieldFill: '#0284C7',
        shieldH: 10.8,
        pulse: false,
        hbDot: true
      }));
      html.push('<rect x="9.5" y="5.5" width="32" height="11" rx="5.5" fill="#1F1E1B"/>');
      html.push('<rect x="8" y="4" width="32" height="11" rx="5.5" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.2"/>');
      html.push('<text x="24" y="11.4" text-anchor="middle" font-size="4.6" font-weight="800" fill="#0369A1">PROTECTED</text>');

      return html.join('');
    }
  };

  HW_RENDERERS.users = HW_RENDERERS['wired-users'];
  HW_RENDERERS.servers = HW_RENDERERS['server-rack'];
  var MODEL_RENDERERS = HW_RENDERERS;

  // ---------------------------------------------------------------------------
  // 4. Sprite Registry, Geometry Bounds & Node/Plaque Renderers
  // ---------------------------------------------------------------------------

  /** Registers or updates a sprite renderer and optional hardware bounding box. */
  function registerSprite(type, rendererFn, bounds) {
    if (!type || typeof type !== 'string') return false;
    if (typeof rendererFn === 'function') {
      MODEL_RENDERERS[type] = rendererFn;
    }
    if (bounds && typeof bounds === 'object') {
      var prev = HARDWARE_BOUNDS[type] || DEFAULT_HARDWARE_BOUNDS;
      HARDWARE_BOUNDS[type] = {
        minX: typeof bounds.minX === 'number' ? bounds.minX : prev.minX,
        maxX: typeof bounds.maxX === 'number' ? bounds.maxX : prev.maxX,
        minY: typeof bounds.minY === 'number' ? bounds.minY : prev.minY,
        maxY: typeof bounds.maxY === 'number' ? bounds.maxY : prev.maxY
      };
    }
    return true;
  }

  /** Returns accurate hardware bounding box relative to node center (0, 0). */
  function getHardwareBounds(modelType) {
    var key = typeof modelType === 'string'
      ? modelType
      : (modelType && (modelType.modelType || modelType.type));
    var src = (key && HARDWARE_BOUNDS[key]) || DEFAULT_HARDWARE_BOUNDS;
    return {
      minX: src.minX,
      maxX: src.maxX,
      minY: src.minY,
      maxY: src.maxY
    };
  }

  function resolveSvgPos(node) {
    if (Array.isArray(node && node.svgPos) && node.svgPos.length >= 2) {
      return [node.svgPos[0], node.svgPos[1]];
    }
    if (node && typeof node.x === 'number' && typeof node.y === 'number') {
      return [node.x, node.y];
    }
    if (node && Array.isArray(node.position) && node.position.length >= 3) {
      return [r2(640 + node.position[0] * 46), r2(412 + node.position[2] * 32)];
    }
    return [640, 412];
  }

  function computePlaqueMetrics(node) {
    var n = node || {};
    var title = n.plaqueTitle || n.shortLabel || n.name || n.label || n.id || '';
    var sub = n.plaqueSub || n.sublabel || n.badge || '';
    var estTitleW = String(title).length * 7.2;
    var estSubW = String(sub).length * 5.7;
    var w = Math.max(132, Math.min(220, Math.ceil(Math.max(estTitleW, estSubW) + 40)));
    if (w % 2 !== 0) w += 1;
    var halfW = w / 2;
    return {
      title: String(title),
      sub: String(sub),
      width: w,
      height: 34,
      halfW: halfW
    };
  }

  /** Computes exact plaque bounding box relative to node center (0, 0). */
  function getPlaqueBounds(node) {
    var m = computePlaqueMetrics(node);
    return {
      minX: -m.halfW,
      maxX: r2(m.halfW + 2.5),
      minY: 38,
      maxY: 74.5,
      width: m.width,
      height: m.height
    };
  }

  function renderPlaqueSvg(node) {
    var n = node || {};
    var m = computePlaqueMetrics(n);
    var accent = n.accentColor || DEFAULT_ACCENTS[n.layerId || n.layer] || DEFAULT_ACCENTS[n.modelType || n.type] || '#005BC8';
    var halfW = m.halfW;
    var w = m.width;

    return (
      '<g class="sp-iso-plaque" transform="translate(0, 38)">' +
      '<rect class="sp-iso-plaque-shadow" x="' + r2(-halfW + 2.5) + '" y="2.5" width="' + w + '" height="34" rx="10" fill="#1F1E1B"/>' +
      '<rect class="sp-iso-plaque-card" x="' + (-halfW) + '" y="0" width="' + w + '" height="34" rx="10" fill="#FFFFFF" stroke="#1F1E1B" stroke-width="1.6"/>' +
      '<circle class="sp-iso-plaque-dot" cx="' + r2(-halfW + 13) + '" cy="17" r="4" fill="' + esc(accent) + '" stroke="#1F1E1B" stroke-width="1"/>' +
      '<text class="sp-iso-plaque-title" x="' + r2(-halfW + 23) + '" y="14.5" font-size="12.2" font-weight="700" fill="#1F1E1B">' + esc(m.title) + '</text>' +
      '<text class="sp-iso-plaque-sub" x="' + r2(-halfW + 23) + '" y="27" font-size="10" font-weight="500" fill="#57534E">' + esc(m.sub) + '</text>' +
      '</g>'
    );
  }

  function renderDeviceNodeSvg(node) {
    if (!node) return '';
    var pos = resolveSvgPos(node);
    var modelKey = node.modelType || node.type;
    var hwBuilder = MODEL_RENDERERS[modelKey] || MODEL_RENDERERS['core-switch'];
    var badgeLabel = node.badge || node.sublabel || '';
    var ariaLabel = (node.name || node.plaqueTitle || node.label || node.id) + (badgeLabel ? ' — ' + badgeLabel : '');

    return (
      '<g class="sp-iso-node" data-node-id="' + esc(node.id) + '" ' +
      'transform="translate(' + r2(pos[0]) + ', ' + r2(pos[1]) + ')" ' +
      'tabindex="0" role="button" aria-label="' + esc(ariaLabel) + '">' +
      '<ellipse class="sp-iso-node-shadow" cx="4" cy="24" rx="70" ry="22" fill="#1F1E1B" opacity="0.10"/>' +
      '<ellipse class="sp-iso-node-ring" cx="0" cy="18" rx="82" ry="30" fill="none" stroke="transparent" stroke-width="2.5"/>' +
      '<g class="sp-iso-hardware" filter="url(#sp-iso-drop-shadow)">' +
      hwBuilder(node) +
      '</g>' +
      renderPlaqueSvg(node) +
      '</g>'
    );
  }

  SP.DiagramSprites = {
    STAGE_VIEWBOX: STAGE_VIEWBOX,
    DEFAULT_ACCENTS: DEFAULT_ACCENTS,
    MODEL_RENDERERS: MODEL_RENDERERS,
    registerSprite: registerSprite,
    getHardwareBounds: getHardwareBounds,
    getPlaqueBounds: getPlaqueBounds,
    getZoneHeaderSafeRects: getZoneHeaderSafeRects,
    resolveSvgPos: resolveSvgPos,
    renderDefsSvg: renderDefsSvg,
    renderZoneSvg: renderZoneSvg,
    renderPlaqueSvg: renderPlaqueSvg,
    renderDeviceNodeSvg: renderDeviceNodeSvg,
    renderNodeSvg: renderDeviceNodeSvg,
    r2: r2,
    esc: esc,
    iso: iso,
    ptsAttr: ptsAttr,
    poly: poly,
    lineSeg: lineSeg,
    topRect: topRect,
    frontFaceRect: frontFaceRect,
    rightFaceRect: rightFaceRect,
    renderIsoBox: renderIsoBox,
    renderIsoShieldOnTop: renderIsoShieldOnTop,
    renderUprightMiniShield: renderUprightMiniShield,
    renderIsoPorts: renderIsoPorts,
    renderUserFigure: renderUserFigure,
    renderSideVents: renderSideVents,
    renderDmzBaseAndTower: renderDmzBaseAndTower,
    renderFeatureCardShell: renderFeatureCardShell
  };
})(window.SP);
