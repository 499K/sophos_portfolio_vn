window.SP = window.SP || {};

(function (SP) {
  'use strict';

  var DEFAULT_QUICK_STEPS = [
    'Vị trí đặt: Firewall biên lọc WAN/DMZ; Internal FW đặt trước Data Center; NDR gắn SPAN cạnh Core Switch.',
    'Luồng kết nối: Chi nhánh chạy SD-WAN, từ xa dùng VPN/ZTNA; Core Switch mirror lưu lượng SPAN 1 chiều sang NDR.',
    'Phạm vi bảo vệ: Firewall & ISFW kiểm soát chủ động biên (North–South) và nội bộ (East–West); NDR giám sát thụ động IoT/OT & Legacy.'
  ];

  var DEFAULT_PHASE2_LAYERS = [
    { id: 'endpoint-security', label: 'Endpoint Security' },
    { id: 'server-security', label: 'Server Security' },
    { id: 'ztna', label: 'ZTNA' },
    { id: 'sophos-email', label: 'Sophos Email' },
    { id: 'xdr-mdr', label: 'XDR/MDR' },
    { id: 'siem', label: 'Next-Gen SIEM' }
  ];

  var NET3D_ICON_PATHS = {
    'web-server':
      '<rect x="3" y="3.2" width="18" height="12" rx="1.5"/>' +
      '<path d="M3 7h18"/>' +
      '<circle cx="5.6" cy="5.1" r="0.65" fill="currentColor" stroke="none"/>' +
      '<circle cx="7.8" cy="5.1" r="0.65" fill="currentColor" stroke="none"/>' +
      '<path d="M10.5 5.1h7.5"/>' +
      '<rect x="6" y="10.8" width="4.4" height="3" rx="0.5"/>' +
      '<path d="M7 10.8V9.6a1.2 1.2 0 0 1 2.4 0v1.2"/>' +
      '<path d="M13 10.2h5M13 12.8h3.6"/>' +
      '<rect x="4" y="17.2" width="16" height="3.8" rx="1"/>' +
      '<circle cx="6.8" cy="19.1" r="0.65" fill="currentColor" stroke="none"/>' +
      '<path d="M9.8 19.1h7.4"/>',
    switch:
      '<rect x="3" y="5.5" width="18" height="13" rx="1.6"/>' +
      '<path d="M6.5 8.8h10.5M15 7.4l2 1.4-2 1.4"/>' +
      '<path d="M17.5 12H7M9 10.6L7 12l2 1.4"/>' +
      '<rect x="5.8" y="15" width="2" height="1.8" rx="0.3"/>' +
      '<rect x="9.3" y="15" width="2" height="1.8" rx="0.3"/>' +
      '<rect x="12.8" y="15" width="2" height="1.8" rx="0.3"/>' +
      '<rect x="16.3" y="15" width="2" height="1.8" rx="0.3"/>',
    wireless:
      '<path d="M3.4 9.9a12.2 12.2 0 0 1 17.2 0"/>' +
      '<path d="M6.2 12.7a8.2 8.2 0 0 1 11.6 0"/>' +
      '<path d="M9 15.5a4.2 4.2 0 0 1 6 0"/>' +
      '<circle cx="12" cy="18.5" r="1.2" fill="currentColor" stroke="none"/>',
    'iot-ot':
      '<path d="M8.2 5.4a5.4 5.4 0 0 1 7.6 0"/>' +
      '<path d="M10.1 7.3a2.7 2.7 0 0 1 3.8 0"/>' +
      '<rect x="4.5" y="10" width="15" height="9.5" rx="1.6"/>' +
      '<circle cx="9.2" cy="14.75" r="2"/>' +
      '<path d="M13.5 13.3h3.2M13.5 16.2h2.2"/>' +
      '<path d="M7.5 19.5v1.8M16.5 19.5v1.8"/>',
    'legacy-server':
      '<rect x="5.5" y="3" width="13" height="16.8" rx="1.5"/>' +
      '<rect x="8" y="5.6" width="8" height="2.6" rx="0.5"/>' +
      '<path d="M8 10.8h8"/>' +
      '<path d="M5.5 13.2h13"/>' +
      '<circle cx="8.6" cy="16.5" r="0.9" fill="currentColor" stroke="none"/>' +
      '<path d="M11.6 15.2v2.6M13.8 15.2v2.6M16 15.2v2.6"/>' +
      '<path d="M7.5 19.8v1.5M16.5 19.8v1.5"/>',
    sdwan:
      '<rect x="8.5" y="3" width="7" height="5.2" rx="1.1"/>' +
      '<rect x="2.8" y="15.2" width="6.4" height="5.6" rx="1.1"/>' +
      '<rect x="14.8" y="15.2" width="6.4" height="5.6" rx="1.1"/>' +
      '<path d="M10 8.2L6.5 15.2M14 8.2L17.5 15.2M9.2 18h5.6"/>' +
      '<circle cx="12" cy="5.6" r="0.85" fill="currentColor" stroke="none"/>' +
      '<circle cx="6" cy="18" r="0.85" fill="currentColor" stroke="none"/>' +
      '<circle cx="18" cy="18" r="0.85" fill="currentColor" stroke="none"/>',
    'vpn-tunnel':
      '<path d="M5.5 4.2h13"/>' +
      '<path d="M5.5 19.8h13"/>' +
      '<path d="M5.5 4.2c-2.8 4.2-2.8 11.4 0 15.6"/>' +
      '<path d="M18.5 4.2c2.8 4.2 2.8 11.4 0 15.6"/>' +
      '<path d="M9.7 11.2V9.3a2.3 2.3 0 0 1 4.6 0v1.9"/>' +
      '<rect x="8.2" y="11.2" width="7.6" height="5.8" rx="1.2"/>' +
      '<circle cx="12" cy="14.1" r="0.85" fill="currentColor" stroke="none"/>'
  };

  var SPEC_KEY_LABELS = {
    agentModel: 'Mô hình Agent',
    keyTech: 'Công nghệ cốt lõi',
    syncFeature: 'Đồng bộ bảo vệ',
    upgradePath: 'Lộ trình nâng cấp',
    architecture: 'Kiến trúc',
    investigation: 'Điều tra sự cố',
    huntingTools: 'Săn tìm & Xử lý',
    aiSupport: 'Trợ lý AI',
    dataLake: 'Kho dữ liệu',
    integrations: 'Hệ sinh thái tích hợp',
    automation: 'Tự động hóa',
    extensionReady: 'Sẵn sàng mở rộng',
    agenticAi: 'Agentic AI',
    scaleAndData: 'Quy mô & Dữ liệu',
    responseModes: 'Chế độ phối hợp',
    mdrPlusWarranty: 'MDR Plus & Bảo hành',
    platforms: 'Nền tảng hỗ trợ',
    agentArchitecture: 'Kiến trúc Agent',
    coreControls: 'Kiểm soát bảo vệ',
    serverHardening: 'Bảo vệ máy chủ',
    syncSecurity: 'Synchronized Security',
    synchronizedSecurity: 'Synchronized Security',
    automatedDefense: 'Phản ứng tự động',
    attackVectors: 'Vector tấn công',
    firstLineDefense: 'Lớp chặn tuyến đầu',
    deepDefense: 'Phòng thủ chuyên sâu',
    connectorCount: 'Số lượng kết nối',
    sophosDomains: 'Hệ sinh thái Sophos',
    thirdPartyDomains: 'Công cụ bên thứ ba',
    controlPlane: 'Tầng quản trị Cloud',
    userProtection: 'Bảo vệ User Endpoints',
    serverProtection: 'Bảo vệ Server Workloads',
    heartbeatAction: 'Phản ứng Heartbeat™',
    isolationScope: 'Phạm vi Cô lập',
    licenseModel: 'Mô hình Cấp phép',
    telemetryFlow: 'Luồng Telemetry',
    sameSingleAgent: 'Kiến trúc 1 Agent',
    lateralGuard: 'Chống Lây lan Ngang',
    detectionScope: 'Phạm vi Phát hiện',
    deploymentMode: 'Phương thức Triển khai',
    dataRetention: 'Lưu trữ Log',
    warranty: 'Bảo hành & Cam kết',
    rescueChannel: 'Kênh xử lý từ xa',
    heartbeatChannel: 'Kênh Security Heartbeat™',
    l2Proxy: 'MAC Layer-2 Proxy',
    sdwanEnforcement: 'Chính sách SD-WAN & WAN',
    selfIsolation: 'Tự cô lập Endpoint',
    mechanism: 'Cơ chế bảo vệ',
    enforcement: 'Thực thi chặn',
    recovery: 'Tự động khôi phục',
    vpnHeartbeat: 'Heartbeat™ qua VPN',
    isfwPolicy: 'Chính sách ISFW',
    firewallAction: 'Hành động trên Firewall'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatLeadLabelHtml(item) {
    if (item && typeof item === 'object') {
      var lbl = item.label || item.title || '';
      var txt = item.text || item.value || item.summary || '';
      if (lbl && txt) {
        return '<strong>' + escapeHtml(lbl) + ':</strong> ' + escapeHtml(txt);
      }
      return escapeHtml(lbl || txt);
    }
    var raw = String(item == null ? '' : item);
    var colonIdx = raw.indexOf(': ');
    if (colonIdx > 0 && colonIdx <= 36) {
      return '<strong>' + escapeHtml(raw.slice(0, colonIdx)) + ':</strong> ' + escapeHtml(raw.slice(colonIdx + 2));
    }
    return escapeHtml(raw);
  }

  function renderIconSafe(iconKey, size) {
    if (iconKey && Object.prototype.hasOwnProperty.call(NET3D_ICON_PATHS, iconKey)) {
      var sz = typeof size === 'number' && size > 0 ? size : 20;
      return (
        '<svg class="sp-icon sp-icon--' + escapeHtml(iconKey) + '" ' +
        'width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" ' +
        'fill="none" stroke="currentColor" stroke-width="1.75" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        NET3D_ICON_PATHS[iconKey] +
        '</svg>'
      );
    }
    if (typeof SP.renderIcon === 'function') {
      return SP.renderIcon(iconKey, size);
    }
    return '';
  }

  function findSnapshotProductName(snapshot, productId) {
    if (!productId || !snapshot || !Array.isArray(snapshot.products)) return '';
    for (var i = 0; i < snapshot.products.length; i++) {
      var p = snapshot.products[i];
      if (p && p.id === productId) {
        return p.fullName || p.name || productId;
      }
    }
    return '';
  }

  function inferQuickModifier(node) {
    if (!node) return '';
    var nid = node.id || '';
    var lyr = node.layerId || node.layer || '';
    var mtype = node.modelType || node.type || '';
    if (nid === 'ndr' || lyr === 'ndr' || mtype === 'ndr') return ' is-ndr';
    if (nid === 'wireless-ap' || lyr === 'wireless' || mtype === 'wireless-ap') return ' is-wireless';
    if (nid === 'sophos-fusion' || lyr === 'fusion' || mtype === 'sophos-fusion') return ' is-fusion';
    if (nid === 'edr-engine' || nid === 'hybrid-laptops' || lyr === 'edr' || mtype === 'secops-edr') return ' is-edr';
    if (nid === 'dc-servers' || nid === 'cloud-servers' || lyr === 'mdr' || nid === 'secops-mdr' || mtype === 'secops-mdr') return ' is-server';
    if (nid === 'wan-threats' || mtype === 'threat-cloud') return ' is-threat';
    if (lyr === 'xdr' || mtype === 'secops-xdr') return ' is-fusion';
    return '';
  }

  function inferMedallionModifier(node) {
    if (!node) return '';
    var nid = node.id || '';
    var lyr = node.layerId || node.layer || '';
    var mtype = node.modelType || node.type || '';
    if (nid === 'ndr' || lyr === 'ndr' || mtype === 'ndr') return ' is-ndr';
    if (nid === 'wireless-ap' || lyr === 'wireless' || mtype === 'wireless-ap') return ' is-wireless';
    if (nid === 'sophos-fusion' || lyr === 'fusion' || mtype === 'sophos-fusion') return ' is-fusion';
    if (nid === 'edr-engine' || nid === 'hybrid-laptops' || lyr === 'edr' || mtype === 'secops-edr') return ' is-edr';
    if (nid === 'wan-threats' || mtype === 'threat-cloud') return ' is-threat';
    if (nid === 'secops-mdr' || nid === 'dc-servers' || nid === 'cloud-servers' || lyr === 'mdr' || mtype === 'secops-mdr') return ' is-mdr';
    if (nid === 'secops-xdr' || nid === 'secops-ecosystem' || lyr === 'xdr' || mtype === 'secops-xdr') return ' is-xdr';
    return '';
  }

  function resolveSimTone(stateObj) {
    if (stateObj && stateObj.tone) return stateObj.tone;
    var sid = (stateObj && stateObj.id) || '';
    if (sid === 'yellow' || sid === 'amber' || sid === 'warn' || sid === 'warning') return 'amber';
    if (sid === 'red' || sid === 'critical' || sid === 'compromised') return 'red';
    if (sid === 'blue' || sid === 'info') return 'blue';
    if (sid === 'purple' || sid === 'ai') return 'purple';
    return 'green';
  }

  function resolveSimulatorState(simulator, activeSimState) {
    if (!simulator || !Array.isArray(simulator.states) || !simulator.states.length) return null;
    var targetId = activeSimState || simulator.defaultState || simulator.states[0].id;
    for (var i = 0; i < simulator.states.length; i++) {
      if (simulator.states[i] && simulator.states[i].id === targetId) {
        return simulator.states[i];
      }
    }
    return simulator.states[0];
  }

  function buildSimulatorCardHtml(simulator, activeSimState) {
    if (!simulator || !Array.isArray(simulator.states) || !simulator.states.length) return '';
    var activeState = resolveSimulatorState(simulator, activeSimState);
    if (!activeState) return '';

    var tone = resolveSimTone(activeState);
    var isHeartbeat = simulator.id === 'heartbeat';
    var actions = Array.isArray(activeState.actions) ? activeState.actions : [];

    var togglesHtml = simulator.states.map(function (st) {
      var stTone = resolveSimTone(st);
      var isAct = st.id === activeState.id;
      var legacyToneCls = st.id === 'green' || st.id === 'yellow' || st.id === 'red' ? (' is-' + st.id) : '';
      var hbAttr = isHeartbeat ? (' data-heartbeat-sim="' + escapeHtml(st.id) + '"') : '';
      var label = st.shortLabel || st.buttonLabel || st.id;
      return (
        '<button type="button" class="sp-net3d-hb-btn is-sim-' + escapeHtml(stTone) + legacyToneCls + (isAct ? ' is-active' : '') + '" ' +
        'data-sim-state="' + escapeHtml(st.id) + '"' + hbAttr + ' aria-pressed="' + (isAct ? 'true' : 'false') + '">' +
        escapeHtml(label) +
        '</button>'
      );
    }).join('');

    var actionsHtml = actions.length
      ? '<ul class="sp-net3d-hb-actions">' +
        actions.map(function (act) {
          var comp = (act && (act.component || act.name || act.label)) || '';
          var txt = (act && (act.text || act.action || act.summary)) || '';
          return (
            '<li class="sp-net3d-hb-action-row">' +
            (comp ? '<span class="sp-net3d-hb-action-comp">' + escapeHtml(comp) + '</span>' : '') +
            '<span class="sp-net3d-hb-action-text">' + escapeHtml(txt) + '</span>' +
            '</li>'
          );
        }).join('') +
        '</ul>'
      : '';

    var badgeText = activeState.cardBadge || activeState.badge || activeState.pillText || simulator.title || 'SIMULATOR';

    return (
      '<section class="sp-net3d-hb-card is-sim-' + escapeHtml(tone) + ' is-hb-' + escapeHtml(activeState.id) + '" aria-label="Mô phỏng kịch bản trực tiếp">' +
      '<div class="sp-net3d-hb-card-top">' +
      '<span class="sp-net3d-hb-card-badge">' + escapeHtml(badgeText) + '</span>' +
      '<div class="sp-net3d-hb-card-toggles" role="group" aria-label="Chọn trạng thái mô phỏng">' +
      togglesHtml +
      '</div>' +
      '</div>' +
      (activeState.title ? '<h3 class="sp-net3d-hb-card-title">' + escapeHtml(activeState.title) + '</h3>' : '') +
      (activeState.statusSummary ? '<p class="sp-net3d-hb-card-summary">' + escapeHtml(activeState.statusSummary) + '</p>' : '') +
      actionsHtml +
      '</section>'
    );
  }

  function buildComparisonMatrixWidgetHtml(widget) {
    if (!widget) return '';
    var rows = Array.isArray(widget)
      ? widget
      : (Array.isArray(widget.rows) ? widget.rows : []);
    if (!rows.length) return '';

    var title = (!Array.isArray(widget) && widget.title) || '';
    var subtitle = (!Array.isArray(widget) && widget.subtitle) || '';
    var colsRaw = (!Array.isArray(widget) && Array.isArray(widget.columns)) ? widget.columns : [];
    var colLabels = [
      (!Array.isArray(widget) && (widget.pillarHeader || widget.firstHeader)) || 'Hạng mục',
      (!Array.isArray(widget) && (widget.userHeader || widget.leftHeader)) || 'User Endpoints',
      (!Array.isArray(widget) && (widget.serverHeader || widget.rightHeader)) || 'Server Workloads'
    ];
    if (colsRaw.length >= 3) {
      colLabels = colsRaw.slice(0, 3).map(function (c) {
        return typeof c === 'string' ? c : (c && (c.label || c.title || c.key)) || '';
      });
    } else if (colsRaw.length === 2) {
      colLabels = [
        colLabels[0],
        typeof colsRaw[0] === 'string' ? colsRaw[0] : ((colsRaw[0] && (colsRaw[0].label || colsRaw[0].title)) || colLabels[1]),
        typeof colsRaw[1] === 'string' ? colsRaw[1] : ((colsRaw[1] && (colsRaw[1].label || colsRaw[1].title)) || colLabels[2])
      ];
    }

    var rowsHtml = rows.map(function (r) {
      if (r && Array.isArray(r.cells) && r.cells.length >= 2) {
        var rowHead = r.cells[0];
        var restCells = r.cells.slice(1).map(function (cell) {
          return '<td>' + escapeHtml(cell) + '</td>';
        }).join('');
        return '<tr><th scope="row">' + escapeHtml(rowHead) + '</th>' + restCells + '</tr>';
      }
      var crit = (r && (r.pillar || r.criteria || r.aspect || r.label || r.dimension || r.title)) || '';
      var leftVal = (r && (r.user || r.users || r.left || r.userEndpoint || r.userEndpoints || r.userValue)) || '';
      var rightVal = (r && (r.server || r.servers || r.right || r.serverWorkload || r.serverWorkloads || r.serverValue)) || '';
      return (
        '<tr>' +
        '<th scope="row">' + escapeHtml(crit) + '</th>' +
        '<td>' + escapeHtml(leftVal) + '</td>' +
        '<td>' + escapeHtml(rightVal) + '</td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<section class="sp-net3d-section sp-net3d-matrix-card">' +
      (title ? '<h3 class="sp-net3d-section-title">' + escapeHtml(title) + '</h3>' : '') +
      (subtitle ? '<p class="sp-net3d-matrix-subtitle">' + escapeHtml(subtitle) + '</p>' : '') +
      '<div class="sp-net3d-matrix-wrap">' +
      '<table class="sp-net3d-matrix-table">' +
      '<thead><tr>' +
      colLabels.map(function (lbl) { return '<th>' + escapeHtml(lbl) + '</th>'; }).join('') +
      '</tr></thead>' +
      '<tbody>' + rowsHtml + '</tbody>' +
      '</table>' +
      '</div>' +
      '</section>'
    );
  }

  function buildKpiGridWidgetHtml(widget) {
    var items = Array.isArray(widget && widget.items) ? widget.items : [];
    if (!items.length) return '';

    var tilesHtml = items.map(function (it) {
      if (!it) return '';
      var toneCls = it.tone ? (' is-tone-' + escapeHtml(it.tone)) : '';
      return (
        '<div class="sp-net3d-kpi-tile' + toneCls + '">' +
        (it.value != null ? '<span class="sp-net3d-kpi-val">' + escapeHtml(it.value) + '</span>' : '') +
        (it.label ? '<span class="sp-net3d-kpi-label">' + escapeHtml(it.label) + '</span>' : '') +
        (it.sub || it.note ? '<span class="sp-net3d-kpi-sub">' + escapeHtml(it.sub || it.note) + '</span>' : '') +
        '</div>'
      );
    }).join('');

    return (
      '<section class="sp-net3d-section sp-net3d-kpi-section">' +
      (widget.title ? '<h3 class="sp-net3d-section-title">' + escapeHtml(widget.title) + '</h3>' : '') +
      '<div class="sp-net3d-kpi-grid">' + tilesHtml + '</div>' +
      '</section>'
    );
  }

  function buildCalloutNoteWidgetHtml(widget) {
    if (!widget) return '';
    var text = widget.text || widget.body || widget.summary || '';
    var items = Array.isArray(widget.items) ? widget.items : [];
    if (!text && !items.length) return '';
    var tone = widget.tone || 'blue';
    var itemsHtml = items.length
      ? '<ul class="sp-net3d-highlights">' +
        items.map(function (it) { return '<li>' + escapeHtml(it) + '</li>'; }).join('') +
        '</ul>'
      : '';
    return (
      '<section class="sp-net3d-section">' +
      (widget.title ? '<h3 class="sp-net3d-section-title">' + escapeHtml(widget.title) + '</h3>' : '') +
      '<div class="sp-net3d-callout sp-net3d-callout--' + escapeHtml(tone) + '">' +
      (widget.tag ? '<span class="sp-net3d-callout-tag">' + escapeHtml(widget.tag) + '</span><br>' : '') +
      (text ? '<span>' + escapeHtml(text) + '</span>' : '') +
      itemsHtml +
      '</div>' +
      '</section>'
    );
  }

  function buildInspectorWidgetsHtml(topology) {
    var topo = topology || {};
    var meta = topo.meta || {};
    var widgets = [];

    if (Array.isArray(topo.inspectorWidgets) && topo.inspectorWidgets.length) {
      widgets = topo.inspectorWidgets;
    } else if (meta.userServerMatrix) {
      widgets = [
        {
          type: 'comparison-matrix',
          title: meta.userServerMatrix.title,
          subtitle: meta.userServerMatrix.subtitle,
          columns: meta.userServerMatrix.columns,
          pillarHeader: meta.userServerMatrix.pillarHeader,
          userHeader: meta.userServerMatrix.userHeader,
          serverHeader: meta.userServerMatrix.serverHeader,
          rows: meta.userServerMatrix.rows
        }
      ];
    }

    if (!widgets.length) return '';

    return widgets.map(function (w) {
      if (!w || !w.type) return '';
      if (w.type === 'comparison-matrix') return buildComparisonMatrixWidgetHtml(w);
      if (w.type === 'kpi-grid') return buildKpiGridWidgetHtml(w);
      if (w.type === 'callout-note') return buildCalloutNoteWidgetHtml(w);
      return '';
    }).join('');
  }

  function getQuickComponentIds(ctx) {
    var topo = ctx.topology || {};
    var meta = topo.meta || {};
    if (Array.isArray(meta.quickComponentOrder) && meta.quickComponentOrder.length) {
      return meta.quickComponentOrder;
    }
    var nodes = Array.isArray(ctx.normNodes) ? ctx.normNodes : [];
    return nodes.map(function (n) { return n.id; });
  }

  function buildPhase2BoxHtml(ctx) {
    var topology = ctx.topology || {};
    var meta = topology.meta || {};
    if (meta.hideFutureLayers) return '';

    var futureLayers = Array.isArray(topology.futureExpansionLayers) && topology.futureExpansionLayers.length
      ? topology.futureExpansionLayers
      : DEFAULT_PHASE2_LAYERS;

    var phase2Html = futureLayers.map(function (fl) {
      return (
        '<span class="sp-net3d-phase2-badge" title="' + escapeHtml(fl.viSummary || fl.summary || fl.label) + '">' +
        escapeHtml(fl.label) +
        '</span>'
      );
    }).join('');

    var heading = meta.phase2Title || 'Lộ trình mở rộng Phase 2+ (Kiến trúc mô-đun)';

    return (
      '<section class="sp-net3d-phase2-box">' +
      '<h3 class="sp-net3d-phase2-title">' + escapeHtml(heading) + '</h3>' +
      '<div class="sp-net3d-phase2-list">' + phase2Html + '</div>' +
      '</section>'
    );
  }

  function buildStoryCardHtml(narrative, activeStep, isCompact, snapshot) {
    if (!narrative) return '';
    var kpis = Array.isArray(narrative.kpis) ? narrative.kpis : [];
    var kpisHtml = kpis.length
      ? '<div class="sp-net3d-story-kpis">' +
        kpis.map(function (kpi) {
          if (kpi && typeof kpi === 'object') {
            var kText = (kpi.value ? kpi.value + ' ' : '') + (kpi.label || '');
            return '<span class="sp-net3d-story-kpi">' + escapeHtml(kText.trim()) + '</span>';
          }
          return '<span class="sp-net3d-story-kpi">' + escapeHtml(kpi) + '</span>';
        }).join('') +
        '</div>'
      : '';

    var primaryPid = narrative.primaryProductId || '';
    var prodLabel = primaryPid ? findSnapshotProductName(snapshot, primaryPid) : '';
    var ctaHtml = primaryPid
      ? '<button type="button" class="sp-btn sp-btn-primary sp-net3d-story-cta" data-open-product="' + escapeHtml(primaryPid) + '">' +
        'Mở chi tiết ' + escapeHtml(prodLabel || 'Giải pháp') + ' →' +
        '</button>'
      : '';

    var stepCls = activeStep && activeStep.id ? ' is-step-' + escapeHtml(activeStep.id) : '';
    var compactCls = isCompact ? ' is-has-selection' : '';

    return (
      '<section class="sp-net3d-story-card' + stepCls + compactCls + '" aria-label="Lộ trình nâng cấp SecOps">' +
      (narrative.chapter
        ? '<span class="sp-net3d-story-chapter">' + escapeHtml(narrative.chapter) + '</span>'
        : '') +
      (narrative.headline
        ? '<h2 class="sp-net3d-story-headline">' + escapeHtml(narrative.headline) + '</h2>'
        : '') +
      '<div class="sp-net3d-story-rows">' +
      (narrative.challenge
        ? '<div class="sp-net3d-story-row">' +
          '<span class="sp-net3d-story-row-label is-challenge">Thách thức</span>' +
          '<p class="sp-net3d-story-row-text">' + escapeHtml(narrative.challenge) + '</p>' +
          '</div>'
        : '') +
      (narrative.valueAdded
        ? '<div class="sp-net3d-story-row">' +
          '<span class="sp-net3d-story-row-label is-value">Giá trị bổ sung</span>' +
          '<p class="sp-net3d-story-row-text">' + escapeHtml(narrative.valueAdded) + '</p>' +
          '</div>'
        : '') +
      (narrative.outcome
        ? '<div class="sp-net3d-story-row">' +
          '<span class="sp-net3d-story-row-label is-outcome">Kết quả</span>' +
          '<p class="sp-net3d-story-row-text">' + escapeHtml(narrative.outcome) + '</p>' +
          '</div>'
        : '') +
      '</div>' +
      kpisHtml +
      ctaHtml +
      '</section>'
    );
  }

  function buildStoryQuickChipsHtml(ctx, activeStep) {
    var order = getQuickComponentIds(ctx);
    var nodeById = ctx.nodeById || {};
    var stepNodeSet = {};
    if (activeStep && Array.isArray(activeStep.nodeIds)) {
      for (var s = 0; s < activeStep.nodeIds.length; s++) {
        stepNodeSet[activeStep.nodeIds[s]] = true;
      }
    }

    var chipsHtml = '';
    for (var i = 0; i < order.length; i++) {
      var nid = order[i];
      var node = nodeById[nid];
      if (!node) continue;
      var inStep = Boolean(stepNodeSet[nid]);
      var accent = node.accentColor || '#005BC8';
      chipsHtml +=
        '<button type="button" class="sp-net3d-quick-chip' + (inStep ? ' is-in-step' : '') + '" data-select-node="' + escapeHtml(node.id) + '">' +
        '<span class="sp-net3d-chip-dot" style="background:' + escapeHtml(accent) + '" aria-hidden="true"></span>' +
        '<span>' + escapeHtml(node.name) + '</span>' +
        '</button>';
    }

    return (
      '<div class="sp-net3d-inspector-body">' +
      '<section class="sp-net3d-section sp-net3d-chips-wrap">' +
      '<h3 class="sp-net3d-section-title">Thành phần trong Mô hình (Nhấn để xem chi tiết)</h3>' +
      '<div class="sp-net3d-quick-chips">' + chipsHtml + '</div>' +
      '</section>' +
      buildPhase2BoxHtml(ctx) +
      '</div>'
    );
  }

  function buildOverviewHtml(ctx) {
    var topology = ctx.topology || {};
    var meta = topology.meta || {};
    var nodeById = ctx.nodeById || {};

    var eyebrow = meta.eyebrow || 'KIẾN TRÚC SOPHOS FUSION · PHASE 1';
    var title = meta.inspectorTitle || meta.title || 'Kiến trúc Bảo mật Mạng Doanh nghiệp';
    var subtitle = meta.subtitle || 'Mô hình trực quan vị trí triển khai, luồng kết nối và phạm vi bảo vệ của các thành phần Sophos.';
    var stepsTitle = meta.quickStepsTitle || '3 Điểm Cốt Lõi Khi Trình Bày';
    var componentsTitle = meta.quickListTitle || 'Thành phần Mạng & Bảo mật Phase 1';

    var quickSteps = Array.isArray(meta.quickSteps) && meta.quickSteps.length
      ? meta.quickSteps.slice(0, 3)
      : DEFAULT_QUICK_STEPS;

    var quickOrder = getQuickComponentIds(ctx);
    var quickButtonsHtml = '';
    for (var i = 0; i < quickOrder.length; i++) {
      var nid = quickOrder[i];
      var node = nodeById[nid];
      if (!node) continue;
      var iconCls = inferQuickModifier(node);
      quickButtonsHtml +=
        '<button type="button" class="sp-net3d-quick-btn" data-select-node="' + escapeHtml(node.id) + '">' +
        '<span class="sp-net3d-quick-left">' +
        '<span class="sp-net3d-quick-icon' + iconCls + '">' + renderIconSafe(node.iconKey, 16) + '</span>' +
        '<span>' +
        '<span class="sp-net3d-quick-name">' + escapeHtml(node.name) + '</span>' +
        '<span class="sp-net3d-quick-meta">' + escapeHtml(node.badge || node.sublabel || node.deviceType || '') + '</span>' +
        '</span>' +
        '</span>' +
        '<span class="sp-net3d-quick-arrow" aria-hidden="true">→</span>' +
        '</button>';
    }

    var simHtml = ctx.simulator ? buildSimulatorCardHtml(ctx.simulator, ctx.activeSimState) : '';
    var widgetsHtml = buildInspectorWidgetsHtml(topology);
    var summaryBullets = Array.isArray(meta.summaryBullets) ? meta.summaryBullets : [];
    var summaryBulletsHtml = summaryBullets.length
      ? '<ul class="sp-net3d-overview-bullets">' +
        summaryBullets.map(function (b) {
          return '<li>' + formatLeadLabelHtml(b) + '</li>';
        }).join('') +
        '</ul>'
      : '';

    return (
      '<div class="sp-net3d-inspector-header">' +
      '<div class="sp-net3d-inspector-header-top">' +
      '<span class="sp-net3d-eyebrow">' + escapeHtml(eyebrow) + '</span>' +
      '<button type="button" class="sp-net3d-collapse-btn" data-net3d-action="toggle-inspector" title="Ẩn bảng mô tả để mở rộng sơ đồ hết bề ngang">⇥ Ẩn</button>' +
      '</div>' +
      '<h2 class="sp-net3d-inspector-title">' + escapeHtml(title) + '</h2>' +
      (subtitle ? '<p class="sp-net3d-inspector-subtitle">' + escapeHtml(subtitle) + '</p>' : '') +
      summaryBulletsHtml +
      '</div>' +
      '<div class="sp-net3d-inspector-body">' +
      simHtml +
      widgetsHtml +
      '<section class="sp-net3d-section">' +
      '<h3 class="sp-net3d-section-title">' + escapeHtml(stepsTitle) + '</h3>' +
      '<ol class="sp-net3d-steps">' +
      quickSteps.map(function (step, idx) {
        return (
          '<li class="sp-net3d-step-item">' +
          '<span class="sp-net3d-step-num">' + (idx + 1) + '</span>' +
          '<span>' + formatLeadLabelHtml(step) + '</span>' +
          '</li>'
        );
      }).join('') +
      '</ol>' +
      '</section>' +
      '<section class="sp-net3d-section">' +
      '<h3 class="sp-net3d-section-title">' + escapeHtml(componentsTitle) + '</h3>' +
      '<div class="sp-net3d-quick-list">' + quickButtonsHtml + '</div>' +
      '</section>' +
      buildPhase2BoxHtml(ctx) +
      '</div>'
    );
  }

  function buildSelectedConnectionsHtml(node, nodeById) {
    var connList = Array.isArray(node.connectedComponents) ? node.connectedComponents : [];
    if (connList.length) {
      return (
        '<div class="sp-net3d-conn-list">' +
        connList.map(function (c) {
          var targetNode = nodeById[c.nodeId];
          var targetName = targetNode ? targetNode.name : c.nodeId;
          return (
            '<button type="button" class="sp-net3d-conn-btn" data-select-node="' + escapeHtml(c.nodeId) + '">' +
            '<span class="sp-net3d-conn-main">' +
            '<span class="sp-net3d-conn-head">' +
            '<span class="sp-net3d-conn-target">' + escapeHtml(targetName) + '</span>' +
            (c.linkType ? '<span class="sp-net3d-conn-pill">' + escapeHtml(c.linkType) + '</span>' : '') +
            (c.direction ? '<span class="sp-net3d-conn-pill">' + escapeHtml(c.direction) + '</span>' : '') +
            '</span>' +
            (c.description ? '<span class="sp-net3d-conn-desc">' + escapeHtml(c.description) + '</span>' : '') +
            '</span>' +
            '<span class="sp-net3d-quick-arrow" aria-hidden="true">→</span>' +
            '</button>'
          );
        }).join('') +
        '</div>'
      );
    }

    var relatedIds = Array.isArray(node.relatedNodeIds) ? node.relatedNodeIds : [];
    var relItems = [];
    for (var i = 0; i < relatedIds.length; i++) {
      var target = nodeById[relatedIds[i]];
      if (target) relItems.push(target);
    }
    if (relItems.length) {
      return (
        '<div class="sp-net3d-conn-list">' +
        relItems.map(function (target) {
          return (
            '<button type="button" class="sp-net3d-conn-btn" data-select-node="' + escapeHtml(target.id) + '">' +
            '<span class="sp-net3d-conn-main">' +
            '<span class="sp-net3d-conn-head">' +
            '<span class="sp-net3d-conn-target">' + escapeHtml(target.name) + '</span>' +
            (target.plaqueSub ? '<span class="sp-net3d-conn-pill">' + escapeHtml(target.plaqueSub) + '</span>' : '') +
            '</span>' +
            (target.role ? '<span class="sp-net3d-conn-desc">' + escapeHtml(target.role) + '</span>' : '') +
            '</span>' +
            '<span class="sp-net3d-quick-arrow" aria-hidden="true">→</span>' +
            '</button>'
          );
        }).join('') +
        '</div>'
      );
    }

    return '<p class="sp-net3d-detail-text">Không có kết nối trực tiếp được cấu hình.</p>';
  }

  function formatSpecKey(key) {
    if (Object.prototype.hasOwnProperty.call(SPEC_KEY_LABELS, key)) {
      return SPEC_KEY_LABELS[key];
    }
    return String(key || '').replace(/([A-Z])/g, ' $1').replace(/^./, function (c) {
      return c.toUpperCase();
    });
  }

  function buildSelectedSpecsHtml(node) {
    var rawSpecs = node.specs;
    var itemsHtml = '';
    if (Array.isArray(rawSpecs) && rawSpecs.length) {
      itemsHtml = rawSpecs.map(function (sp) {
        if (sp && typeof sp === 'object') {
          var lbl = sp.label ? '<strong>' + escapeHtml(sp.label) + ':</strong> ' : '';
          return '<li>' + lbl + escapeHtml(sp.value || '') + '</li>';
        }
        return '<li>' + escapeHtml(sp) + '</li>';
      }).join('');
    } else if (rawSpecs && typeof rawSpecs === 'object') {
      var keys = Object.keys(rawSpecs);
      if (keys.length) {
        itemsHtml = keys.map(function (k) {
          var v = rawSpecs[k];
          if (v == null || v === '') return '';
          return '<li><strong>' + escapeHtml(formatSpecKey(k)) + ':</strong> ' + escapeHtml(v) + '</li>';
        }).join('');
      }
    }
    if (!itemsHtml) return '';
    return (
      '<section class="sp-net3d-section">' +
      '<h3 class="sp-net3d-section-title">Thông số &amp; Năng lực chính</h3>' +
      '<ul class="sp-net3d-specs-list">' +
      itemsHtml +
      '</ul>' +
      '</section>'
    );
  }

  function buildRecommendedBundleHtml(node) {
    var bundle = node.recommendedBundle;
    if (!bundle) return '';
    if (typeof bundle === 'string') {
      return (
        '<div class="sp-net3d-bundle-box">' +
        '<span class="sp-net3d-bundle-tag">PHẠM VI TRIỂN KHAI &amp; MỞ RỘNG</span>' +
        '<p class="sp-net3d-detail-text">' + escapeHtml(bundle) + '</p>' +
        '</div>'
      );
    }
    if (typeof bundle === 'object') {
      var title = bundle.title || bundle.name || 'Giải pháp kết hợp';
      var desc = bundle.description || bundle.summary || '';
      var items = Array.isArray(bundle.items) ? bundle.items : [];
      return (
        '<div class="sp-net3d-bundle-box">' +
        '<span class="sp-net3d-bundle-tag">' + escapeHtml(title) + '</span>' +
        (desc ? '<p class="sp-net3d-detail-text">' + escapeHtml(desc) + '</p>' : '') +
        (items.length
          ? '<ul class="sp-net3d-highlights">' +
            items.map(function (it) { return '<li>' + escapeHtml(it) + '</li>'; }).join('') +
            '</ul>'
          : '') +
        '</div>'
      );
    }
    return '';
  }

  function buildSelectedNodeHtml(ctx, node, hasStoryAbove) {
    var isNdr = node.id === 'ndr' || node.layerId === 'ndr';
    var toneCls = inferMedallionModifier(node);
    var calloutCls = isNdr ? 'sp-net3d-callout--amber' : 'sp-net3d-callout--blue';
    var highlights = Array.isArray(node.highlights) ? node.highlights : [];
    var nodeById = ctx.nodeById || {};

    var connHtml = buildSelectedConnectionsHtml(node, nodeById);
    var specsHtml = buildSelectedSpecsHtml(node);
    var bundleHtml = buildRecommendedBundleHtml(node);

    var highlightsHtml = highlights.length
      ? '<ul class="sp-net3d-highlights">' +
        highlights.map(function (item) {
          return '<li>' + formatLeadLabelHtml(item) + '</li>';
        }).join('') +
        '</ul>'
      : '';

    var talkingPoints = [];
    if (node.deploymentLocation) {
      talkingPoints.push('<li><strong>Vị trí:</strong> ' + escapeHtml(node.deploymentLocation) + '</li>');
    }
    if (node.role) {
      talkingPoints.push('<li><strong>Vai trò:</strong> ' + escapeHtml(node.role) + '</li>');
    }
    var talkingPointsHtml = talkingPoints.length
      ? '<ul class="sp-net3d-talking-points">' + talkingPoints.join('') + '</ul>'
      : '';

    var footerHtml = '';
    if (node.productId) {
      footerHtml =
        '<div class="sp-net3d-footer">' +
        '<button type="button" class="sp-btn sp-btn-primary sp-net3d-product-btn" data-open-product="' + escapeHtml(node.productId) + '">' +
        'Xem chi tiết Giải pháp &amp; Cấp phép →' +
        '</button>' +
        '</div>';
    } else if (Array.isArray(node.recommendedProducts) && node.recommendedProducts.length) {
      var multiBtnsHtml = node.recommendedProducts.map(function (entry) {
        var pid = typeof entry === 'string' ? entry : (entry && (entry.productId || entry.id)) || '';
        if (!pid) return '';
        var pName = (typeof entry === 'object' && entry && entry.label) || findSnapshotProductName(ctx.snapshot, pid) || pid;
        return (
          '<button type="button" class="sp-btn sp-btn-primary sp-net3d-product-btn sp-net3d-product-btn--multi" data-open-product="' + escapeHtml(pid) + '">' +
          '<span>Xem chi tiết ' + escapeHtml(pName) + '</span>' +
          '<span aria-hidden="true">→</span>' +
          '</button>'
        );
      }).join('');
      if (multiBtnsHtml) {
        footerHtml =
          '<div class="sp-net3d-footer sp-net3d-footer-multi">' +
          '<span class="sp-net3d-footer-multi-label">Mở chi tiết Giải pháp &amp; Cấp phép trên Sophos Fusion</span>' +
          '<div class="sp-net3d-footer-multi-list">' + multiBtnsHtml + '</div>' +
          '</div>';
      }
    }

    var badgeText = node.badge || node.sublabel || '';
    var deviceTypeText = node.deviceType || (node.badge && node.sublabel ? node.sublabel : '');

    return (
      '<div class="sp-net3d-node-card' + (hasStoryAbove ? ' is-under-story' : '') + '">' +
      '<div class="sp-net3d-inspector-header">' +
      '<div class="sp-net3d-selected-top">' +
      '<div class="sp-net3d-selected-identity">' +
      '<span class="sp-net3d-medallion' + toneCls + '">' + renderIconSafe(node.iconKey, 22) + '</span>' +
      '<div>' +
      '<div class="sp-net3d-badges">' +
      (badgeText ? '<span class="sp-net3d-badge' + (isNdr ? ' is-ndr' : '') + '">' + escapeHtml(badgeText) + '</span>' : '') +
      (deviceTypeText ? '<span class="sp-net3d-device-type">' + escapeHtml(deviceTypeText) + '</span>' : '') +
      '</div>' +
      '<h2 class="sp-net3d-inspector-title sp-net3d-node-title">' + escapeHtml(node.name) + '</h2>' +
      '</div>' +
      '</div>' +
      '<button type="button" class="sp-net3d-clear-btn" data-net3d-action="clear-selection">× Bỏ chọn</button>' +
      '</div>' +
      '</div>' +
      '<div class="sp-net3d-inspector-body">' +
      ((talkingPointsHtml || node.protectsOrMonitors)
        ? '<section class="sp-net3d-section">' +
          '<h3 class="sp-net3d-section-title">Tóm tắt trình bày</h3>' +
          talkingPointsHtml +
          (node.protectsOrMonitors
            ? '<div class="sp-net3d-callout ' + calloutCls + '">' +
              (isNdr ? '<span class="sp-net3d-callout-tag">PASSIVE SPAN · READ-ONLY</span><br>' : '') +
              escapeHtml(node.protectsOrMonitors) +
              '</div>'
            : '') +
          '</section>'
        : '') +
      specsHtml +
      '<section class="sp-net3d-section">' +
      '<h3 class="sp-net3d-section-title">Thành phần kết nối</h3>' +
      connHtml +
      '</section>' +
      ((highlightsHtml || node.shortDescription)
        ? '<section class="sp-net3d-section">' +
          '<h3 class="sp-net3d-section-title">Điểm nổi bật</h3>' +
          (highlightsHtml || ('<p class="sp-net3d-detail-text">' + escapeHtml(node.shortDescription) + '</p>')) +
          '</section>'
        : '') +
      bundleHtml +
      footerHtml +
      '</div>' +
      '</div>'
    );
  }

  function render(inspectorEl, ctx) {
    if (!inspectorEl || !ctx) return;

    var selectedNode = ctx.selectedNode || null;
    var activeStep = ctx.activeStoryStep || null;
    var narrative = (activeStep && activeStep.storyNarrative) ? activeStep.storyNarrative : null;

    var html = '';
    if (narrative) {
      html = buildStoryCardHtml(narrative, activeStep, Boolean(selectedNode), ctx.snapshot);
      html += selectedNode
        ? buildSelectedNodeHtml(ctx, selectedNode, true)
        : buildStoryQuickChipsHtml(ctx, activeStep);
    } else {
      html = selectedNode
        ? buildSelectedNodeHtml(ctx, selectedNode, false)
        : buildOverviewHtml(ctx);
    }

    inspectorEl.innerHTML = html;

    var callbacks = ctx.callbacks || {};

    var selectBtns = inspectorEl.querySelectorAll('[data-select-node]');
    for (var i = 0; i < selectBtns.length; i++) {
      selectBtns[i].addEventListener('click', function () {
        var targetId = this.getAttribute('data-select-node');
        if (targetId && typeof callbacks.onSelectNode === 'function') {
          callbacks.onSelectNode(targetId);
        }
      });
    }

    var actionBtns = inspectorEl.querySelectorAll('[data-net3d-action]');
    for (var j = 0; j < actionBtns.length; j++) {
      actionBtns[j].addEventListener('click', function () {
        var act = this.getAttribute('data-net3d-action');
        if (act === 'clear-selection' && typeof callbacks.onClearSelection === 'function') {
          callbacks.onClearSelection();
        } else if (act === 'toggle-inspector' && typeof callbacks.onToggleInspector === 'function') {
          callbacks.onToggleInspector();
        }
      });
    }

    var productBtns = inspectorEl.querySelectorAll('[data-open-product]');
    for (var k = 0; k < productBtns.length; k++) {
      productBtns[k].addEventListener('click', function () {
        var pid = this.getAttribute('data-open-product');
        if (pid && typeof callbacks.onOpenProduct === 'function') {
          callbacks.onOpenProduct(pid);
        }
      });
    }

    var simBtns = inspectorEl.querySelectorAll('[data-sim-state]');
    for (var s = 0; s < simBtns.length; s++) {
      simBtns[s].addEventListener('click', function () {
        var nextState = this.getAttribute('data-sim-state');
        if (nextState && typeof callbacks.onSetSimState === 'function') {
          callbacks.onSetSimState(nextState);
        }
      });
    }

    if (typeof inspectorEl.scrollTop === 'number') {
      inspectorEl.scrollTop = 0;
    }
  }

  SP.DiagramInspector = {
    render: render,
    escapeHtml: escapeHtml,
    renderIconSafe: renderIconSafe,
    buildOverviewHtml: buildOverviewHtml,
    buildSelectedNodeHtml: buildSelectedNodeHtml,
    buildSimulatorCardHtml: buildSimulatorCardHtml,
    buildInspectorWidgetsHtml: buildInspectorWidgetsHtml
  };
})(window.SP);
