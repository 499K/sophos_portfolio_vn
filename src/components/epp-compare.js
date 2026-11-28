window.SP = window.SP || {};

(function (SP) {
  'use strict';

  var runtime = {
    mounted: false,
    containerEl: null,
    snapshot: null,
    callbacks: {},
    state: {
      subView: 'matrix',
      socUsers: 300,
      socLogProfile: 'standard',
      socHorizon: '3y'
    }
  };

  function getData() {
    return SP.EPP_COMPARE_DATA || { meta: {}, tiers: [], groups: [], features: [], socComparison: {} };
  }

  function formatIntVi(num) {
    return String(Math.round(Number(num) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function renderSubNavHtml(activeSubView) {
    var data = getData();
    var featuresCount = (data.features || []).length || 74;
    var fwCount = (data.firewallMatrix && Array.isArray(data.firewallMatrix.features)) ? data.firewallMatrix.features.length : 30;
    return [
      '<div class="sp-epc-subnav" role="tablist" aria-label="Chế độ xem So sánh">',
      '  <button type="button" role="tab" class="sp-epc-subnav-btn' + (activeSubView === 'matrix' ? ' is-active' : '') + '" ' +
      '    data-epc-subview="matrix" aria-selected="' + (activeSubView === 'matrix' ? 'true' : 'false') + '">',
      '    <span class="sp-epc-subnav-idx">1</span>',
      '    <span>Tính năng Endpoint &amp; MDR (' + featuresCount + ' mục)</span>',
      '  </button>',
      '  <button type="button" role="tab" class="sp-epc-subnav-btn' + (activeSubView === 'firewall-matrix' ? ' is-active' : '') + '" ' +
      '    data-epc-subview="firewall-matrix" aria-selected="' + (activeSubView === 'firewall-matrix' ? 'true' : 'false') + '">',
      '    <span class="sp-epc-subnav-idx">2</span>',
      '    <span>Tính năng &amp; Gói License Firewall (' + fwCount + ' mục)</span>',
      '  </button>',
      '  <button type="button" role="tab" class="sp-epc-subnav-btn' + (activeSubView === 'mdr-vs-soc' ? ' is-active' : '') + '" ' +
      '    data-epc-subview="mdr-vs-soc" aria-selected="' + (activeSubView === 'mdr-vs-soc' ? 'true' : 'false') + '">',
      '    <span class="sp-epc-subnav-idx">3</span>',
      '    <span>Bài toán Đầu tư: MDR vs Tự xây SOC</span>',
      '  </button>',
      '</div>'
    ].join('\n');
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function computeTierStats(features, tierId) {
    var included = 0;
    var optionalOrAddon = 0;
    for (var i = 0; i < features.length; i++) {
      var v = features[i] && features[i].values ? features[i].values[tierId] : 'no';
      if (v === 'yes' || (v && v !== 'no' && v !== 'addon' && v !== 'optional' && String(v).indexOf('Add-on') === -1)) {
        included++;
      } else if (v === 'addon' || v === 'optional' || String(v).indexOf('Add-on') !== -1) {
        optionalOrAddon++;
      }
    }
    return {
      included: included,
      optionalOrAddon: optionalOrAddon
    };
  }

  function resolveFallbackState() {
    if (runtime.snapshot && Array.isArray(runtime.snapshot.products)) {
      return runtime.snapshot;
    }
    var right = Array.isArray(SP.PRODUCTS_RIGHT) ? SP.PRODUCTS_RIGHT : [];
    var left = Array.isArray(SP.PRODUCTS_LEFT) ? SP.PRODUCTS_LEFT : [];
    return {
      products: right.concat(left),
      categories: SP.CATEGORIES || [],
      useCases: SP.USE_CASES || [],
      coreLayers: SP.CORE_LAYERS || [],
      segments: SP.SEGMENTS || [],
      fusionData: SP.FUSION_DATA || null
    };
  }

  function openProduct(productId) {
    if (!productId) return;
    if (runtime.callbacks && typeof runtime.callbacks.onOpenProduct === 'function') {
      runtime.callbacks.onOpenProduct(productId);
      return;
    }
    if (SP.Drawer && typeof SP.Drawer.openProduct === 'function') {
      SP.Drawer.openProduct(productId, resolveFallbackState(), {});
    }
  }

  function renderCell(val) {
    var colCls = 'sp-epc-td-tier';

    if (val === 'yes') {
      return (
        '<td class="' + colCls + '">' +
        '  <span class="sp-epc-pill is-yes" aria-label="Có sẵn">✔</span>' +
        '</td>'
      );
    }
    if (val === 'no') {
      return (
        '<td class="' + colCls + '">' +
        '  <span class="sp-epc-pill is-no" aria-label="Không hỗ trợ">—</span>' +
        '</td>'
      );
    }
    if (val === 'addon') {
      return (
        '<td class="' + colCls + '">' +
        '  <span class="sp-epc-pill is-addon">Add-on</span>' +
        '</td>'
      );
    }
    if (val === 'optional') {
      return (
        '<td class="' + colCls + '">' +
        '  <span class="sp-epc-pill is-optional">Tùy chọn</span>' +
        '</td>'
      );
    }
    var isAddonText = String(val).indexOf('Add-on') !== -1;
    return (
      '<td class="' + colCls + '">' +
      '  <span class="sp-epc-pill ' + (isAddonText ? 'is-addon-text' : 'is-text-val') + '">' +
      escapeHtml(val) +
      '  </span>' +
      '</td>'
    );
  }

  function renderPlatformChips(feat) {
    if (!Array.isArray(feat.platforms) || !feat.platforms.length) {
      return '<span class="sp-epc-plat-dash">—</span>';
    }
    var html = '<div class="sp-epc-plat-list">';
    for (var i = 0; i < feat.platforms.length; i++) {
      var p = feat.platforms[i];
      var slug = p.toLowerCase().replace(/[^a-z0-9]+/g, '');
      html += '<span class="sp-epc-plat-chip is-' + escapeHtml(slug) + '">' + escapeHtml(p) + '</span>';
    }
    html += '</div>';
    return html;
  }

  function isRealBrowser() {
    return typeof window !== 'undefined' && typeof window.getComputedStyle === 'function';
  }

  function buildSocHeroStatsInnerHtml(calc) {
    return [
      '      <div class="sp-epc-stat-pill"><strong>' + formatIntVi(calc.users) + '</strong><span>Users đang chọn</span></div>',
      '      <div class="sp-epc-stat-pill"><strong>' + escapeHtml(calc.savingsRangeLabel) + '</strong><span>Ngân sách tối ưu</span></div>',
      '      <div class="sp-epc-stat-pill"><strong>' + escapeHtml(calc.dailyLogLabel) + '</strong><span>Lưu lượng Log ước tính</span></div>'
    ].join('\n');
  }

  function buildSocVerdictInnerHtml(calc) {
    return [
      '  <div class="sp-epc-soc-verdict-copy">',
      '    <span class="sp-epc-soc-verdict-kicker">KẾT LUẬN TỔNG QUAN TẠI QUY MÔ ' + formatIntVi(calc.users) + ' USERS</span>',
      '    <p class="sp-epc-soc-verdict-text">Sử dụng dịch vụ <strong>Sophos MDR 24/7</strong> chỉ chiếm khoảng <strong>' + calc.mdrTotalPct + '%</strong> ngân sách so với tự xây dựng SOC nội bộ tương đương (tối ưu <strong>' + escapeHtml(calc.savingsRangeLabel) + '</strong> chi phí sở hữu), không cần tuyển dụng đội ngũ trực ca đêm (' + escapeHtml(calc.socFteLabel) + ') và sẵn sàng bảo vệ trong <strong>' + escapeHtml(calc.mdrTimeToValue) + '</strong>.</p>',
      '  </div>',
      '  <button type="button" class="sp-btn sp-btn-primary" data-epc-open-product="sophos-mdr">Xem chi tiết Sophos MDR</button>'
    ].join('\n');
  }

  function buildSocBoardInnerHtml(calc) {
    var pairs = Array.isArray(calc.comparisonPairs) ? calc.comparisonPairs : [];
    var bd = calc.socBreakdownPct;
    var siemHigh = bd.siemInfraPct >= 34;
    var parts = [];
    var i;

    parts.push('<div class="sp-epc-split-head-grid">');

    // Left Summary Card: In-House SOC
    parts.push(
      '  <article class="sp-epc-col-summary is-soc">',
      '    <div class="sp-epc-col-top">',
      '      <div>',
      '        <span class="sp-epc-col-tag is-soc">PHƯƠNG ÁN A · TỰ VẬN HÀNH</span>',
      '        <h3 class="sp-epc-col-title">Tự xây dựng SOC Nội bộ (In-House)</h3>',
      '      </div>',
      '      <span class="sp-epc-col-pct is-soc">100% Chuẩn tham chiếu</span>',
      '    </div>',
      '    <div class="sp-epc-stacked-bar" role="img" aria-label="Cơ cấu 100 phần trăm tự xây dựng SOC nội bộ">',
      '      <div class="sp-epc-seg is-staff" style="width:' + bd.staffingPct + '%">' + (bd.staffingPct >= 10 ? bd.staffingPct + '%' : '') + '</div>',
      '      <div class="sp-epc-seg is-siem" style="width:' + bd.siemInfraPct + '%">' + (bd.siemInfraPct >= 10 ? bd.siemInfraPct + '%' : '') + '</div>',
      '      <div class="sp-epc-seg is-deploy" style="width:' + bd.deployTuningPct + '%">' + (bd.deployTuningPct >= 10 ? bd.deployTuningPct + '%' : '') + '</div>',
      '      <div class="sp-epc-seg is-churn" style="width:' + bd.turnoverHiddenPct + '%">' + (bd.turnoverHiddenPct >= 8 ? bd.turnoverHiddenPct + '%' : '') + '</div>',
      '    </div>',
      '    <div class="sp-epc-soc-legend">',
      '      <span><i class="is-staff"></i>Nhân sự 24/7 (' + bd.staffingPct + '%)</span>',
      '      <span><i class="is-siem"></i>SIEM &amp; Lưu trữ Log (' + bd.siemInfraPct + '%)' + (siemHigh ? ' · Tăng cao' : '') + '</span>',
      '      <span><i class="is-deploy"></i>Triển khai &amp; Rule (' + bd.deployTuningPct + '%)</span>',
      '      <span><i class="is-churn"></i>Tuyển bù &amp; Đào tạo (' + bd.turnoverHiddenPct + '%)</span>',
      '    </div>',
      '    <div class="sp-epc-col-metrics">',
      '      <span class="sp-epc-col-metric">Biên chế: <strong>' + escapeHtml(calc.socFteLabel) + '</strong></span>',
      '      <span class="sp-epc-col-metric">Log SIEM: <strong>' + escapeHtml(calc.dailyLogLabel) + '</strong></span>',
      '      <span class="sp-epc-col-metric">Xây dựng: <strong>' + escapeHtml(calc.socTimeToValue) + '</strong></span>',
      '    </div>',
      '  </article>'
    );

    // Right Summary Card: Sophos MDR
    parts.push(
      '  <article class="sp-epc-col-summary is-mdr">',
      '    <div class="sp-epc-col-top">',
      '      <div>',
      '        <span class="sp-epc-col-tag is-mdr">PHƯƠNG ÁN B · DỊCH VỤ ĐƯỢC QUẢN LÝ</span>',
      '        <h3 class="sp-epc-col-title">Dịch vụ Sophos MDR 24/7</h3>',
      '      </div>',
      '      <span class="sp-epc-col-pct is-mdr">~' + calc.mdrTotalPct + '% Ngân sách · Tối ưu ' + escapeHtml(calc.savingsRangeLabel) + '</span>',
      '    </div>',
      '    <div class="sp-epc-stacked-bar is-mdr-track" role="img" aria-label="Tỷ trọng chi phí Sophos MDR so với tự xây SOC">',
      '      <div class="sp-epc-seg is-mdr-sub" style="width:' + calc.mdrSubPct + '%">' + (calc.mdrSubPct >= 9 ? calc.mdrSubPct + '%' : '') + '</div>',
      '      <div class="sp-epc-seg is-mdr-coord" style="width:' + calc.mdrCoordPct + '%"></div>',
      '      <div class="sp-epc-seg is-savings-gap" style="width:' + calc.savingsMidPct + '%">Ngân sách tối ưu giữ lại ' + escapeHtml(calc.savingsRangeLabel) + '</div>',
      '    </div>',
      '    <div class="sp-epc-soc-legend">',
      '      <span><i class="is-mdr-sub"></i>Thuê bao Sophos MDR 24/7 (' + calc.mdrSubPct + '%)</span>',
      '      <span><i class="is-mdr-coord"></i>Phối hợp nội bộ (' + calc.mdrCoordPct + '%)</span>',
      '      <span><i class="is-savings"></i>Ngân sách tiết kiệm (' + escapeHtml(calc.savingsRangeLabel) + ')</span>',
      '    </div>',
      '    <div class="sp-epc-col-metrics">',
      '      <span class="sp-epc-col-metric">Ca trực đêm: <strong>0 FTE</strong></span>',
      '      <span class="sp-epc-col-metric">Lưu trữ đám mây: <strong>90 ngày gộp sẵn</strong></span>',
      '      <span class="sp-epc-col-metric">Kích hoạt: <strong>' + escapeHtml(calc.mdrTimeToValue) + '</strong></span>',
      '    </div>',
      '  </article>'
    );

    parts.push('</div>');

    // 4 Side-by-Side Comparison Pairs
    parts.push('<div class="sp-epc-pair-list" aria-label="So sánh chi tiết 4 hạng mục trọng tâm">');
    for (i = 0; i < pairs.length; i++) {
      var pair = pairs[i];
      parts.push(
        '<article class="sp-epc-pair-block" data-epc-pair="' + escapeHtml(pair.id) + '">',
        '  <header class="sp-epc-pair-header">',
        '    <span class="sp-epc-pair-step">' + escapeHtml(pair.step) + '</span>',
        '    <div class="sp-epc-pair-titles">',
        '      <h4 class="sp-epc-pair-title">' + escapeHtml(pair.title) + '</h4>',
        '      <p class="sp-epc-pair-question">' + escapeHtml(pair.question) + '</p>',
        '    </div>',
        '  </header>',
        '  <div class="sp-epc-pair-grid">',
        '    <div class="sp-epc-side-card is-soc">',
        '      <div class="sp-epc-side-top">',
        '        <span class="sp-epc-side-label is-soc">SOC Nội bộ (In-House)</span>',
        '        <span class="sp-epc-side-badge is-soc">' + escapeHtml(pair.soc.badge) + '</span>',
        '      </div>',
        '      <div class="sp-epc-side-exec">',
        '        <span class="sp-epc-layer-tag">Góc nhìn Quản trị</span>',
        '        <p>' + escapeHtml(pair.soc.executive) + '</p>',
        '      </div>',
        '      <div class="sp-epc-side-tech">',
        '        <span class="sp-epc-layer-tag is-tech">Góc nhìn Kỹ thuật</span>',
        '        <p>' + escapeHtml(pair.soc.technical) + '</p>',
        '      </div>',
        '    </div>',
        '    <div class="sp-epc-vs-pill" aria-hidden="true">VS</div>',
        '    <div class="sp-epc-side-card is-mdr">',
        '      <div class="sp-epc-side-top">',
        '        <span class="sp-epc-side-label is-mdr">Sophos MDR 24/7</span>',
        '        <span class="sp-epc-side-badge is-mdr">' + escapeHtml(pair.mdr.badge) + '</span>',
        '      </div>',
        '      <div class="sp-epc-side-exec">',
        '        <span class="sp-epc-layer-tag">Góc nhìn Quản trị</span>',
        '        <p>' + escapeHtml(pair.mdr.executive) + '</p>',
        '      </div>',
        '      <div class="sp-epc-side-tech is-mdr">',
        '        <span class="sp-epc-layer-tag is-tech">Góc nhìn Kỹ thuật</span>',
        '        <p>' + escapeHtml(pair.mdr.technical) + '</p>',
        '      </div>',
        '    </div>',
        '  </div>',
        '</article>'
      );
    }
    parts.push('</div>');

    return parts.join('\n');
  }

  function buildSocFooterMetaHtml(calc) {
    return 'Mô phỏng ' + formatIntVi(calc.users) + ' Users · Quy đổi phần trăm (%) trung lập';
  }

  function renderSocComparisonHtml() {
    var data = getData();
    var socCfg = data.socComparison || {};
    var st = runtime.state;
    var calc = typeof data.calculateSocVsMdr === 'function'
      ? data.calculateSocVsMdr({
          users: st.socUsers,
          logProfile: st.socLogProfile,
          horizon: st.socHorizon
        })
      : null;

    if (!calc) {
      return '<div class="sp-epc-workspace">' + renderSubNavHtml(st.subView) + '<div class="sp-empty-state">Đang tải mô hình đối chiếu SOC Nội bộ và Sophos MDR...</div></div>';
    }

    var presets = Array.isArray(socCfg.presets) ? socCfg.presets : [];
    var logProfiles = Array.isArray(socCfg.logProfiles) ? socCfg.logProfiles : [];
    var horizons = Array.isArray(socCfg.horizons) ? socCfg.horizons : [];

    var parts = [];
    parts.push('<div class="sp-epc-workspace is-soc-subview">');
    parts.push(renderSubNavHtml(st.subView));

    // Hero Banner for MDR vs In-House SOC
    parts.push(
      '<section class="sp-epc-hero is-soc-hero" aria-label="Tổng quan bài toán đầu tư SOC Nội bộ và Sophos MDR">',
      '  <div class="sp-epc-hero-top">',
      '    <div class="sp-epc-hero-copy">',
      '      <span class="sp-epc-kicker">SOPHOS · ĐỐI CHIẾU HIỆU QUẢ ĐẦU TƯ &amp; VẬN HÀNH 24/7</span>',
      '      <h2 class="sp-epc-title">Bài toán Đầu tư: Tự xây dựng SOC Nội bộ vs. Dịch vụ Sophos MDR 24/7</h2>',
      '      <p class="sp-epc-subtitle">Đối chiếu tỷ trọng chi phí (%) &amp; năng lực vận hành theo quy mô người dùng.</p>',
      '    </div>',
      '    <div class="sp-epc-hero-stats" data-epc-slot="soc-hero-stats" aria-label="Mốc quy mô đang mô phỏng">',
      buildSocHeroStatsInnerHtml(calc),
      '    </div>',
      '  </div>',
      '</section>'
    );

    // Input Controls
    parts.push(
      '<section class="sp-epc-soc-controls" aria-label="Cấu hình quy mô mô phỏng">',
      '  <div class="sp-epc-soc-ctrl-main">',
      '    <div class="sp-epc-soc-user-head">',
      '      <label class="sp-epc-soc-label" for="sp-epc-soc-user-input">Quy mô người dùng (Users)</label>',
      '      <div class="sp-epc-soc-input-wrap">',
      '        <input id="sp-epc-soc-user-input" type="number" min="50" max="5000" step="10" class="sp-epc-soc-number" data-epc-soc-input="users" value="' + calc.users + '" aria-label="Nhập số lượng User từ 50 đến 5000" />',
      '        <span class="sp-epc-soc-unit">Users</span>',
      '      </div>',
      '    </div>',
      '    <input type="range" min="50" max="5000" step="10" class="sp-epc-soc-slider" data-epc-soc-range="users" value="' + calc.users + '" aria-label="Thanh trượt số lượng User" />',
      '    <div class="sp-epc-soc-presets" role="group" aria-label="Chọn nhanh quy mô doanh nghiệp">'
    );

    var i;
    for (i = 0; i < presets.length; i++) {
      var pr = presets[i];
      parts.push(
        '      <button type="button" class="sp-epc-soc-pill' + (calc.users === pr.users ? ' is-active' : '') + '" data-epc-soc-preset="' + pr.users + '">' +
        '        <strong>' + escapeHtml(pr.label) + '</strong> <span>(' + escapeHtml(pr.sub) + ')</span>' +
        '      </button>'
      );
    }
    parts.push('    </div>', '  </div>');

    parts.push('  <div class="sp-epc-soc-ctrl-side">');
    parts.push('    <div class="sp-epc-soc-opt-block">');
    parts.push('      <span class="sp-epc-soc-opt-title">Mật độ Hạ tầng &amp; Lưu lượng Log</span>');
    parts.push('      <div class="sp-epc-soc-seg" role="group" aria-label="Mật độ hạ tầng log">');
    for (i = 0; i < logProfiles.length; i++) {
      var lp = logProfiles[i];
      parts.push(
        '        <button type="button" class="sp-epc-soc-pill' + (calc.logProfile === lp.id ? ' is-active' : '') + '" data-epc-soc-log="' + escapeHtml(lp.id) + '" title="' + escapeHtml(lp.desc) + '">' + escapeHtml(lp.label) + '</button>'
      );
    }
    parts.push('      </div>');
    parts.push('    </div>');

    parts.push('    <div class="sp-epc-soc-opt-block">');
    parts.push('      <span class="sp-epc-soc-opt-title">Khung thời gian đối chiếu TCO</span>');
    parts.push('      <div class="sp-epc-soc-seg" role="group" aria-label="Khung thời gian TCO">');
    for (i = 0; i < horizons.length; i++) {
      var hz = horizons[i];
      parts.push(
        '        <button type="button" class="sp-epc-soc-pill' + (calc.horizon === hz.id ? ' is-active' : '') + '" data-epc-soc-horizon="' + escapeHtml(hz.id) + '">' + escapeHtml(hz.label) + '</button>'
      );
    }
    parts.push('      </div>');
    parts.push('    </div>');
    parts.push('  </div>');
    parts.push('</section>');

    // Executive Verdict Banner
    parts.push(
      '<section class="sp-epc-soc-verdict" data-epc-slot="soc-verdict" aria-label="Tổng hợp nhanh hiệu quả đầu tư">',
      buildSocVerdictInnerHtml(calc),
      '</section>'
    );

    // Split Board: Side-by-Side Header Scale + 4 Pairs (Left = In-House SOC | Right = Sophos MDR)
    parts.push('<section class="sp-epc-split-board" data-epc-slot="soc-board" aria-label="Đối chiếu song song SOC Nội bộ và Sophos MDR">');
    parts.push(buildSocBoardInnerHtml(calc));
    parts.push('</section>');

    if (socCfg.methodologyNote) {
      parts.push(
        '<div class="sp-epc-soc-methodology">',
        '  <strong>Phương pháp luận &amp; Nguồn tham chiếu:</strong> ' + escapeHtml(socCfg.methodologyNote),
        '</div>'
      );
    }

    parts.push(
      '<footer class="sp-epc-footer">',
      '  <span>Nguồn: Phân tích cấu trúc nhân sự SOC VN (NCA, ITviec, TopDev, Robert Walters) &amp; TCO ngành (Gartner, Forrester, ESG, Sophos)</span>',
      '  <span data-epc-slot="soc-footer-meta">' + buildSocFooterMetaHtml(calc) + '</span>',
      '</footer>',
      '</div>'
    );

    return parts.join('\n');
  }

  function renderMatrixHtml() {
    var data = getData();
    var meta = data.meta || {};
    var tiers = Array.isArray(data.tiers) ? data.tiers : [];
    var groups = Array.isArray(data.groups) ? data.groups : [];
    var features = Array.isArray(data.features) ? data.features : [];

    var groupMap = {};
    var groupTotals = {};
    var i;
    for (i = 0; i < groups.length; i++) {
      groupMap[groups[i].id] = groups[i];
      groupTotals[groups[i].id] = 0;
    }

    for (i = 0; i < features.length; i++) {
      var f = features[i];
      if (groupTotals[f.groupId] !== undefined) groupTotals[f.groupId]++;
    }

    var parts = [];
    parts.push('<div class="sp-epc-workspace">');
    parts.push(renderSubNavHtml(runtime.state.subView));

    // Hero Banner
    parts.push(
      '<section class="sp-epc-hero" aria-label="Tổng quan bảng so sánh">',
      '  <div class="sp-epc-hero-top">',
      '    <div class="sp-epc-hero-copy">',
      '      <span class="sp-epc-kicker">SOPHOS · FEATURE MATRIX 2026</span>',
      '      <h2 class="sp-epc-title">' + escapeHtml(meta.title || 'Bảng So sánh Tính năng Sophos Endpoint / EDR / XDR / MDR / MDR Plus') + '</h2>',
      '      <p class="sp-epc-subtitle">' + escapeHtml(meta.subtitle || '') + '</p>',
      '    </div>',
      '    <div class="sp-epc-hero-stats" aria-label="Số liệu tổng hợp">',
      '      <div class="sp-epc-stat-pill"><strong>' + tiers.length + '</strong><span>Gói giải pháp</span></div>',
      '      <div class="sp-epc-stat-pill"><strong>' + groups.length + '</strong><span>Nhóm năng lực</span></div>',
      '      <div class="sp-epc-stat-pill"><strong>' + features.length + '</strong><span>Tính năng đối chiếu</span></div>',
      '      <button type="button" class="sp-epc-hero-cta" data-epc-subview="mdr-vs-soc">So sánh đầu tư MDR vs Tự xây SOC →</button>',
      '    </div>',
      '  </div>',
      '  <div class="sp-epc-tier-grid" role="list" aria-label="5 cấp độ bảo vệ">'
    );

    for (i = 0; i < tiers.length; i++) {
      var tier = tiers[i];
      var tStats = computeTierStats(features, tier.id);
      parts.push(
        '<button type="button" class="sp-epc-tier-card" ' +
        'style="--epc-tier-accent:' + escapeHtml(tier.accent) + ';" ' +
        'data-epc-open-product="' + escapeHtml(tier.productId) + '" ' +
        'title="Nhấn để mở Ngăn chi tiết ' + escapeHtml(tier.name) + '">',
        '  <div class="sp-epc-tier-head">',
        '    <span class="sp-epc-tier-name">' + escapeHtml(tier.name) + '</span>',
        '  </div>',
        '  <p class="sp-epc-tier-tagline">' + escapeHtml(tier.tagline) + '</p>',
        '  <div class="sp-epc-tier-counts">',
        '    <span class="sp-epc-tc-yes">✔ ' + tStats.included + ' có sẵn</span>',
        '    <span class="sp-epc-tc-opt">+ ' + tStats.optionalOrAddon + ' Add-on / Tùy chọn</span>',
        '  </div>',
        '</button>'
      );
    }
    parts.push('  </div>', '</section>');

    // Legend & 2026 Note Strip
    parts.push('<section class="sp-epc-meta-strip" aria-label="Chú thích và lưu ý">');
    if (Array.isArray(meta.legend) && meta.legend.length) {
      parts.push('  <div class="sp-epc-legend">');
      parts.push('    <span class="sp-epc-legend-title">Chú thích:</span>');
      for (i = 0; i < meta.legend.length; i++) {
        var lg = meta.legend[i];
        parts.push(
          '    <span class="sp-epc-legend-item is-' + escapeHtml(lg.key) + '">' +
          '      <strong class="sp-epc-lg-sym">' + escapeHtml(lg.symbol) + '</strong> ' +
          '      <span>' + escapeHtml(lg.label) + '</span>' +
          '    </span>'
        );
      }
      parts.push('  </div>');
    }
    if (meta.note) {
      parts.push(
        '  <div class="sp-epc-note">' +
        '    <strong>Ghi chú:</strong> ' + escapeHtml(meta.note) +
        '  </div>'
      );
    }
    parts.push('</section>');

    // Comparison Matrix Table
    parts.push('<section class="sp-epc-table-card" aria-label="Bảng đối chiếu chi tiết">');
    parts.push(
      '  <div class="sp-epc-table-wrap">',
      '    <table class="sp-epc-table">',
      '      <thead>',
      '        <tr>',
      '          <th scope="col" class="sp-epc-th-stt">STT</th>',
      '          <th scope="col" class="sp-epc-th-en">Tính năng (EN)</th>',
      '          <th scope="col" class="sp-epc-th-vi">Tính năng (Tiếng Việt)</th>'
    );

    for (i = 0; i < tiers.length; i++) {
      var thTier = tiers[i];
      parts.push(
        '          <th scope="col" class="sp-epc-th-tier">' +
        '            <button type="button" class="sp-epc-th-btn" data-epc-open-product="' + escapeHtml(thTier.productId) + '" title="Xem chi tiết ' + escapeHtml(thTier.name) + '">' +
        '              <span>' + escapeHtml(thTier.shortName) + '</span>' +
        '            </button>' +
        '          </th>'
      );
    }

    parts.push(
      '          <th scope="col" class="sp-epc-th-plat">Nền tảng</th>',
      '        </tr>',
      '      </thead>',
      '      <tbody>'
    );

    var colCount = 3 + tiers.length + 1;
    var lastGroupId = null;

    for (i = 0; i < features.length; i++) {
      var rowItem = features[i];
      if (rowItem.groupId !== lastGroupId) {
        lastGroupId = rowItem.groupId;
        var grpMeta = groupMap[lastGroupId] || { viTitle: lastGroupId, enTitle: '' };
        parts.push(
          '        <tr class="sp-epc-group-row" data-epc-group-row="' + escapeHtml(lastGroupId) + '">',
          '          <td colspan="' + colCount + '">',
          '            <div class="sp-epc-group-heading">',
          '              <span class="sp-epc-group-vi">' + escapeHtml(grpMeta.viTitle) + '</span>',
          '              <span class="sp-epc-group-en">(' + escapeHtml(grpMeta.enTitle) + ')</span>',
          '              <span class="sp-epc-group-badge">' + (groupTotals[lastGroupId] || 0) + ' mục</span>',
          '            </div>',
          '          </td>',
          '        </tr>'
        );
      }

      var rowCls = 'sp-epc-row' + (i % 2 === 1 ? ' is-alt' : '');

      parts.push(
        '        <tr class="' + rowCls + '" data-epc-stt="' + rowItem.stt + '">',
        '          <td class="sp-epc-td-stt">' + rowItem.stt + '</td>',
        '          <td class="sp-epc-td-en">' + escapeHtml(rowItem.en) + '</td>',
        '          <td class="sp-epc-td-vi">' + escapeHtml(rowItem.vi) + '</td>'
      );

      for (var tIdx = 0; tIdx < tiers.length; tIdx++) {
        var tCol = tiers[tIdx];
        var cellVal = rowItem.values ? rowItem.values[tCol.id] : 'no';
        parts.push(renderCell(cellVal));
      }

      parts.push('          <td class="sp-epc-td-plat">' + renderPlatformChips(rowItem) + '</td>');
      parts.push('        </tr>');
    }

    parts.push('      </tbody>', '    </table>', '  </div>');
    parts.push('</section>');

    // Footer Source Line
    parts.push(
      '<footer class="sp-epc-footer">',
      '  <span>Nguồn: ' + escapeHtml(meta.source || 'sophos.com/en-gb/products/endpoint-security/tech-specs – truy xuất 04/11/2026') + '</span>',
      '  <span>' + features.length + ' tính năng · ' + groups.length + ' nhóm năng lực · Bộ dữ liệu Sophos Presales VN</span>',
      '</footer>'
    );

    parts.push('</div>');
    return parts.join('\n');
  }

  function renderFirewallMatrixHtml() {
    var data = getData();
    var fwData = data.firewallMatrix || {};
    var meta = fwData.meta || {};
    var tiers = Array.isArray(fwData.tiers) ? fwData.tiers : [];
    var groups = Array.isArray(fwData.groups) ? fwData.groups : [];
    var features = Array.isArray(fwData.features) ? fwData.features : [];
    var legend = Array.isArray(meta.legend) ? meta.legend : [];

    var groupMap = {};
    var groupTotals = {};
    var i;
    for (i = 0; i < groups.length; i++) {
      groupMap[groups[i].id] = groups[i];
      groupTotals[groups[i].id] = 0;
    }
    for (i = 0; i < features.length; i++) {
      var gId = features[i].groupId;
      groupTotals[gId] = (groupTotals[gId] || 0) + 1;
    }

    var parts = [];
    parts.push('<div class="sp-epc-workspace is-fw-subview">');
    parts.push(renderSubNavHtml(runtime.state.subView));

    parts.push(
      '<section class="sp-epc-hero" aria-label="Tổng quan gói bản quyền Sophos Firewall XGS">',
      '  <div class="sp-epc-hero-top">',
      '    <div class="sp-epc-hero-copy">',
      '      <span class="sp-epc-kicker">SOPHOS FIREWALL XGS · FEATURE &amp; LICENSE COMPARISON</span>',
      '      <h2 class="sp-epc-title">' + escapeHtml(meta.title || 'Bảng So sánh Tính năng & Gói License Sophos Firewall XGS') + '</h2>',
      '      <p class="sp-epc-subtitle">' + escapeHtml(meta.subtitle || '') + '</p>',
      '    </div>',
      '    <div class="sp-epc-hero-stats" aria-label="Thông số bảng so sánh Firewall">',
      '      <div class="sp-epc-stat-pill"><strong>' + features.length + '</strong><span>Tính năng</span></div>',
      '      <div class="sp-epc-stat-pill"><strong>' + groups.length + '</strong><span>Nhóm năng lực</span></div>',
      '      <div class="sp-epc-stat-pill"><strong>' + tiers.length + '</strong><span>Gói License</span></div>',
      '    </div>',
      '  </div>',
      '  <div class="sp-epc-tier-grid is-fw-grid">'
    );

    for (i = 0; i < tiers.length; i++) {
      var tier = tiers[i];
      var stats = computeTierStats(features, tier.id);
      parts.push(
        '    <button type="button" class="sp-epc-tier-card" data-epc-open-product="' + escapeHtml(tier.productId) + '" ' +
        '      style="--epc-tier-accent:' + escapeHtml(tier.accent) + '" title="Mở thông tin chi tiết Sophos Firewall">',
        '      <div class="sp-epc-tier-head">',
        '        <span class="sp-epc-tier-name">' + escapeHtml(tier.name) + '</span>',
        '      </div>',
        '      <p class="sp-epc-tier-tagline">' + escapeHtml(tier.tagline) + '</p>',
        '      <div class="sp-epc-tier-counts">',
        '        <span class="sp-epc-tc-yes">✔ ' + stats.included + ' tính năng</span>',
        '        <span class="sp-epc-tc-opt">+' + stats.optionalOrAddon + ' Add-on</span>',
        '      </div>',
        '    </button>'
      );
    }

    parts.push('  </div>', '</section>');

    parts.push('<section class="sp-epc-meta-strip" aria-label="Chú giải ký hiệu và lưu ý cấp phép Firewall">');
    parts.push('  <div class="sp-epc-legend">');
    for (i = 0; i < legend.length; i++) {
      var leg = legend[i];
      parts.push(
        '    <span class="sp-epc-legend-item">' +
        '      <span class="sp-epc-pill is-' + escapeHtml(leg.key) + '">' + escapeHtml(leg.symbol) + '</span>' +
        '      <span>' + escapeHtml(leg.label) + '</span>' +
        '    </span>'
      );
    }
    parts.push('  </div>');
    if (meta.note) {
      parts.push(
        '  <div class="sp-epc-note-banner" role="note">' +
        '    <strong>Quy tắc HA &amp; Base License:</strong> ' + escapeHtml(meta.note) +
        '  </div>'
      );
    }
    parts.push('</section>');

    parts.push('<section class="sp-epc-table-card" aria-label="Bảng đối chiếu chi tiết gói Sophos Firewall">');
    parts.push(
      '  <div class="sp-epc-table-wrap">',
      '    <table class="sp-epc-table is-fw-table">',
      '      <thead>',
      '        <tr>',
      '          <th scope="col" class="sp-epc-th-stt">STT</th>',
      '          <th scope="col" class="sp-epc-th-en">Tính năng (EN)</th>',
      '          <th scope="col" class="sp-epc-th-vi">Tính năng (Tiếng Việt)</th>'
    );

    for (i = 0; i < tiers.length; i++) {
      var thTier = tiers[i];
      parts.push(
        '          <th scope="col" class="sp-epc-th-tier">' +
        '            <button type="button" class="sp-epc-th-btn" data-epc-open-product="' + escapeHtml(thTier.productId) + '" title="Xem chi tiết Sophos Firewall">' +
        '              <span>' + escapeHtml(thTier.shortName) + '</span>' +
        '            </button>' +
        '          </th>'
      );
    }

    parts.push(
      '        </tr>',
      '      </thead>',
      '      <tbody>'
    );

    var colCount = 3 + tiers.length;
    var lastGroupId = null;

    for (i = 0; i < features.length; i++) {
      var rowItem = features[i];
      if (rowItem.groupId !== lastGroupId) {
        lastGroupId = rowItem.groupId;
        var grpMeta = groupMap[lastGroupId] || { viTitle: lastGroupId, enTitle: '' };
        parts.push(
          '        <tr class="sp-epc-group-row" data-epc-fw-group-row="' + escapeHtml(lastGroupId) + '">',
          '          <td colspan="' + colCount + '">',
          '            <div class="sp-epc-group-heading">',
          '              <span class="sp-epc-group-vi">' + escapeHtml(grpMeta.viTitle) + '</span>',
          '              <span class="sp-epc-group-en">(' + escapeHtml(grpMeta.enTitle) + ')</span>',
          '              <span class="sp-epc-group-badge">' + (groupTotals[lastGroupId] || 0) + ' mục</span>',
          '            </div>',
          '          </td>',
          '        </tr>'
        );
      }

      var rowCls = 'sp-epc-row' + (i % 2 === 1 ? ' is-alt' : '');
      parts.push(
        '        <tr class="' + rowCls + '" data-epc-fw-stt="' + rowItem.stt + '">',
        '          <td class="sp-epc-td-stt">' + rowItem.stt + '</td>',
        '          <td class="sp-epc-td-en">' + escapeHtml(rowItem.en) + '</td>',
        '          <td class="sp-epc-td-vi">' + escapeHtml(rowItem.vi) + '</td>'
      );

      for (var tIdx = 0; tIdx < tiers.length; tIdx++) {
        var tCol = tiers[tIdx];
        var cellVal = rowItem.values ? rowItem.values[tCol.id] : 'no';
        parts.push(renderCell(cellVal));
      }

      parts.push('        </tr>');
    }

    parts.push('      </tbody>', '    </table>', '  </div>', '</section>');
    parts.push(
      '<footer class="sp-epc-footer">',
      '  <span>Nguồn: ' + escapeHtml(meta.source || 'Sophos Firewall XGS Licensing Guide 2026') + '</span>',
      '  <span>' + features.length + ' tính năng · ' + groups.length + ' nhóm năng lực · Sophos Firewall XGS Series</span>',
      '</footer>'
    );
    parts.push('</div>');
    return parts.join('\n');
  }

  function renderHtml() {
    if (runtime.state.subView === 'mdr-vs-soc') {
      return renderSocComparisonHtml();
    }
    if (runtime.state.subView === 'firewall-matrix') {
      return renderFirewallMatrixHtml();
    }
    return renderMatrixHtml();
  }

  function bindProductButtons(scope) {
    if (!scope || typeof scope.querySelectorAll !== 'function') return;
    var productBtns = scope.querySelectorAll('[data-epc-open-product]');
    for (var i = 0; i < productBtns.length; i++) {
      productBtns[i].addEventListener('click', function () {
        var pid = this.getAttribute('data-epc-open-product');
        openProduct(pid);
      });
    }
  }

  function updateSocInPlace(sourceKind) {
    var root = runtime.containerEl;
    if (!root || !isRealBrowser()) {
      rerender();
      return;
    }
    var data = getData();
    if (typeof data.calculateSocVsMdr !== 'function') {
      rerender();
      return;
    }
    var calc = data.calculateSocVsMdr({
      users: runtime.state.socUsers,
      logProfile: runtime.state.socLogProfile,
      horizon: runtime.state.socHorizon
    });
    if (!calc) {
      rerender();
      return;
    }

    var heroStatsEl = root.querySelector('[data-epc-slot="soc-hero-stats"]');
    var verdictEl = root.querySelector('[data-epc-slot="soc-verdict"]');
    var boardEl = root.querySelector('[data-epc-slot="soc-board"]');
    var footerMetaEl = root.querySelector('[data-epc-slot="soc-footer-meta"]');
    if (!heroStatsEl || !verdictEl || !boardEl) {
      rerender();
      return;
    }

    heroStatsEl.innerHTML = buildSocHeroStatsInnerHtml(calc);
    verdictEl.innerHTML = buildSocVerdictInnerHtml(calc);
    bindProductButtons(verdictEl);
    boardEl.innerHTML = buildSocBoardInnerHtml(calc);
    if (footerMetaEl) {
      footerMetaEl.innerHTML = buildSocFooterMetaHtml(calc);
    }

    var i;
    if (sourceKind !== 'number') {
      var numIns = root.querySelectorAll('[data-epc-soc-input]');
      for (i = 0; i < numIns.length; i++) {
        numIns[i].value = String(calc.users);
      }
    }
    if (sourceKind !== 'range') {
      var rangeIns = root.querySelectorAll('[data-epc-soc-range]');
      for (i = 0; i < rangeIns.length; i++) {
        rangeIns[i].value = String(calc.users);
      }
    }
    var presetBtns = root.querySelectorAll('[data-epc-soc-preset]');
    for (i = 0; i < presetBtns.length; i++) {
      var pUsers = Number(presetBtns[i].getAttribute('data-epc-soc-preset'));
      if (presetBtns[i].classList) {
        if (pUsers === calc.users) {
          presetBtns[i].classList.add('is-active');
        } else {
          presetBtns[i].classList.remove('is-active');
        }
      }
    }
  }

  function rerender() {
    if (!runtime.containerEl) return;
    runtime.containerEl.innerHTML = renderHtml();
    bindEvents(runtime.containerEl);
  }

  function bindEvents(container) {
    if (!container) return;

    var i;
    var subViewBtns = container.querySelectorAll('[data-epc-subview]');
    for (i = 0; i < subViewBtns.length; i++) {
      subViewBtns[i].addEventListener('click', function () {
        var nextSub = this.getAttribute('data-epc-subview');
        setSubView(nextSub);
      });
    }

    var presetBtns = container.querySelectorAll('[data-epc-soc-preset]');
    for (i = 0; i < presetBtns.length; i++) {
      presetBtns[i].addEventListener('click', function () {
        var val = Number(this.getAttribute('data-epc-soc-preset'));
        if (isFinite(val) && val >= 50) {
          runtime.state.socUsers = Math.min(5000, Math.round(val));
          rerender();
        }
      });
    }

    var logBtns = container.querySelectorAll('[data-epc-soc-log]');
    for (i = 0; i < logBtns.length; i++) {
      logBtns[i].addEventListener('click', function () {
        var lp = this.getAttribute('data-epc-soc-log');
        runtime.state.socLogProfile = lp === 'heavy' ? 'heavy' : 'standard';
        rerender();
      });
    }

    var horizonBtns = container.querySelectorAll('[data-epc-soc-horizon]');
    for (i = 0; i < horizonBtns.length; i++) {
      horizonBtns[i].addEventListener('click', function () {
        var hz = this.getAttribute('data-epc-soc-horizon');
        runtime.state.socHorizon = hz === '1y' ? '1y' : '3y';
        rerender();
      });
    }

    var numInputs = container.querySelectorAll('[data-epc-soc-input]');
    for (i = 0; i < numInputs.length; i++) {
      numInputs[i].addEventListener('input', function () {
        var raw = Number(this.value);
        if (!isFinite(raw) || raw < 50) return;
        runtime.state.socUsers = Math.min(5000, Math.round(raw));
        updateSocInPlace('number');
      });
      numInputs[i].addEventListener('change', function () {
        var raw = Number(this.value);
        var next = (!isFinite(raw) || raw < 50) ? 50 : Math.min(5000, Math.round(raw));
        runtime.state.socUsers = next;
        rerender();
      });
    }

    var rangeInputs = container.querySelectorAll('[data-epc-soc-range]');
    for (i = 0; i < rangeInputs.length; i++) {
      rangeInputs[i].addEventListener('input', function () {
        var raw = Number(this.value);
        if (!isFinite(raw)) return;
        runtime.state.socUsers = Math.max(50, Math.min(5000, Math.round(raw)));
        updateSocInPlace('range');
      });
      rangeInputs[i].addEventListener('change', function () {
        var raw = Number(this.value);
        if (!isFinite(raw)) return;
        runtime.state.socUsers = Math.max(50, Math.min(5000, Math.round(raw)));
        updateSocInPlace('range');
      });
    }

    bindProductButtons(container);
  }

  function setSubView(mode) {
    if (mode === 'mdr-vs-soc' || mode === 'firewall-matrix') {
      runtime.state.subView = mode;
    } else {
      runtime.state.subView = 'matrix';
    }
    rerender();
  }

  function render(container, snapshot, callbacks) {
    if (!container) return;
    runtime.mounted = true;
    runtime.containerEl = container;
    runtime.snapshot = snapshot || null;
    runtime.callbacks = callbacks || {};
    rerender();
  }

  function unmount() {
    runtime.mounted = false;
    runtime.containerEl = null;
  }

  function getState() {
    return {
      mounted: runtime.mounted,
      subView: runtime.state.subView,
      socUsers: runtime.state.socUsers,
      socLogProfile: runtime.state.socLogProfile,
      socHorizon: runtime.state.socHorizon
    };
  }

  SP.EppCompare = {
    render: render,
    unmount: unmount,
    setSubView: setSubView,
    getState: getState
  };
})(window.SP);
