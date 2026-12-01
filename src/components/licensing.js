window.SP = window.SP || {};

(function (SP) {
  'use strict';

  var STORAGE_KEY = 'sp_portfolio_licensing_v1';

  var LIC_EXTRA_ICONS = {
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
      '<circle cx="12" cy="18.5" r="1.2" fill="currentColor" stroke="none"/>'
  };

  var runtime = {
    mounted: false,
    containerEl: null,
    snapshot: null,
    callbacks: {},
    state: null,
    lastCalc: null,
    lastBom: null,
    bwCheck: {
      open: false,
      siteId: 'ho',
      mode: 'per-user',
      mbpsPerUser: 5,
      concurrencyPct: 60,
      headroomPct: 30,
      wanMbps: 500,
      interVlanMbps: 0,
      tlsInspect: true,
      tlsTouched: false
    }
  };

  function getData() {
    return SP.LICENSING_DATA || {};
  }

  function cloneJson(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    return SP && typeof SP.escapeHtml === 'function' ? SP.escapeHtml(str) : String(str == null ? '' : str);
  }

  function clampInt(val, min, max, fallback) {
    var parsed;
    if (typeof val === 'number') {
      if (!isFinite(val)) return fallback;
      parsed = val < 0 ? Math.ceil(val) : Math.floor(val);
    } else {
      if (val === null || val === undefined || typeof val === 'boolean') return fallback;
      var trimmed = String(val).trim();
      if (!trimmed) return fallback;
      var num = Number(trimmed);
      if (!isFinite(num)) return fallback;
      parsed = num < 0 ? Math.ceil(num) : Math.floor(num);
    }
    if (parsed === 0) parsed = 0;
    if (parsed < min) return min;
    if (parsed > max) return max;
    return parsed;
  }

  function setClass(el, cls, active) {
    if (!el || !el.classList) return;
    if (active) {
      el.classList.add(cls);
    } else {
      el.classList.remove(cls);
    }
  }

  function isRealBrowser() {
    return SP && typeof SP.isRealBrowser === 'function' ? SP.isRealBrowser() : false;
  }

  function safeStorageGet(key) {
    try {
      if (typeof localStorage !== 'undefined' && localStorage && typeof localStorage.getItem === 'function') {
        return localStorage.getItem(key);
      }
    } catch (e) {}
    return null;
  }

  function safeStorageSet(key, value) {
    try {
      if (typeof localStorage !== 'undefined' && localStorage && typeof localStorage.setItem === 'function') {
        localStorage.setItem(key, value);
      }
    } catch (e) {}
  }

  function showToastSafe(msg, type) {
    if (runtime.callbacks && typeof runtime.callbacks.onToast === 'function') {
      runtime.callbacks.onToast(msg, type || 'info');
      return;
    }
    if (SP && typeof SP.showToast === 'function') {
      SP.showToast(msg, type || 'info');
    }
  }

  function resolveDrawerState() {
    if (runtime.snapshot && Array.isArray(runtime.snapshot.products)) {
      return runtime.snapshot;
    }
    return buildFallbackDrawerState();
  }

  function openProductSafe(productId) {
    if (!productId) return;
    if (runtime.callbacks && typeof runtime.callbacks.onOpenProduct === 'function') {
      runtime.callbacks.onOpenProduct(productId);
      return;
    }
    if (SP.Drawer && typeof SP.Drawer.openProduct === 'function') {
      SP.Drawer.openProduct(productId, resolveDrawerState(), {});
    }
  }

  function buildFallbackDrawerState() {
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

  function renderLicIcon(iconKey, size) {
    var sz = typeof size === 'number' && size > 0 ? size : 20;
    var safeKey = typeof iconKey === 'string' && iconKey ? iconKey : 'shield';
    if (Object.prototype.hasOwnProperty.call(LIC_EXTRA_ICONS, safeKey)) {
      return (
        '<svg class="sp-icon sp-icon--' + escapeHtml(safeKey) + '" ' +
        'width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" ' +
        'fill="none" stroke="currentColor" stroke-width="1.6" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        LIC_EXTRA_ICONS[safeKey] +
        '</svg>'
      );
    }
    if (typeof SP.renderIcon === 'function') {
      return SP.renderIcon(safeKey, sz);
    }
    var glyphs = SP.ICONS || {};
    var body = Object.prototype.hasOwnProperty.call(glyphs, safeKey)
      ? glyphs[safeKey]
      : (glyphs.shield || '<circle cx="12" cy="12" r="8"/>');
    return (
      '<svg class="sp-icon sp-icon--' + escapeHtml(safeKey) + '" ' +
      'width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body +
      '</svg>'
    );
  }

  function formatNumber(n) {
    var num = typeof n === 'number' ? n : parseInt(n, 10) || 0;
    var s = String(num);
    var parts = [];
    while (s.length > 3) {
      parts.unshift(s.slice(s.length - 3));
      s = s.slice(0, s.length - 3);
    }
    parts.unshift(s);
    return parts.join('.');
  }

  function getDefaultState() {
    var data = getData();
    if (data.DEFAULT_STATE) {
      return cloneJson(data.DEFAULT_STATE);
    }
    return {
      users: 100,
      servers: 10,
      term: '1y',
      multiSite: false,
      hoUsers: 100,
      hoHa: 'single',
      hoModelOverride: '',
      branches: [],
      fwPackage: 'xstream',
      fwLoadProfile: 'standard',
      fwAddons: {
        emailProtection: false,
        webServerProtection: false
      },
      selectedIds: ['sophos-endpoint', 'sophos-firewall'],
      subOptions: {
        mdrTier: 'mdr',
        emailTier: 'email',
        mobileTier: 'full',
        siemRetention: '13m',
        ndrSensor: 'vm',
        ndrHwQty: 1,
        ndrIdsIps: false
      },
      infra: {
        switchQty: 0,
        apQty: 0
      },
      industryPresetId: '',
      proposalMeta: {
        customerName: '',
        consultantName: '',
        projectNote: '',
        includeTechAppendix: false
      },
      activeSubView: 'calc',
      activeGroup: 'all'
    };
  }

  function clampStr(val, maxLen) {
    if (val == null) return '';
    var s = String(val).replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
    if (maxLen && s.length > maxLen) {
      return s.slice(0, maxLen);
    }
    return s;
  }

  function findOptionById(list, id, fallbackId) {
    var i;
    if (Array.isArray(list)) {
      for (i = 0; i < list.length; i++) {
        if (list[i].id === id) return list[i];
      }
      for (i = 0; i < list.length; i++) {
        if (list[i].id === fallbackId) return list[i];
      }
      if (list.length > 0) return list[0];
    }
    return null;
  }

  function normalizeState(rawState) {
    var data = getData();
    var def = getDefaultState();
    var raw = rawState && typeof rawState === 'object' ? rawState : {};
    var haMap = data.HA_MODES_BY_ID || {};
    var termMap = data.TERMS_BY_ID || {};
    var pkgMap = data.FIREWALL_PACKAGES_BY_ID || {};
    var loadMap = data.LOAD_PROFILES_BY_ID || {};
    var prodMap = data.PRODUCTS_BY_ID || {};
    var groupMap = data.GROUPS_BY_ID || {};
    var tiersByModel = data.XGS_TIERS_BY_MODEL || {};
    var endpointTierOrder = Array.isArray(data.ENDPOINT_TIER_ORDER)
      ? data.ENDPOINT_TIER_ORDER
      : ['sophos-endpoint', 'sophos-edr', 'sophos-xdr', 'sophos-mdr'];

    var multiSite = Boolean(raw.multiSite);
    var usersBase = clampInt(raw.users, 1, 1000000, def.users);
    var servers = clampInt(raw.servers, 0, 1000000, def.servers);
    var hoUsers = multiSite
      ? clampInt(raw.hoUsers, 1, 1000000, usersBase)
      : usersBase;
    var hoHa = haMap[raw.hoHa] ? raw.hoHa : def.hoHa;
    var hoModelOverride = (typeof raw.hoModelOverride === 'string' && tiersByModel[raw.hoModelOverride])
      ? raw.hoModelOverride
      : '';

    var rawBranches = Array.isArray(raw.branches) ? raw.branches : [];
    var branches = [];
    var branchSum = 0;
    var i;
    if (multiSite) {
      for (i = 0; i < rawBranches.length; i++) {
        var b = rawBranches[i] && typeof rawBranches[i] === 'object' ? rawBranches[i] : {};
        var bUsers = clampInt(b.users, 1, 1000000, 25);
        var bHa = haMap[b.ha] ? b.ha : 'single';
        var bName = typeof b.name === 'string' && b.name.replace(/\s+/g, '') !== ''
          ? b.name
          : ('Chi nhánh ' + (i + 1));
        var bModelOverride = (typeof b.modelOverride === 'string' && tiersByModel[b.modelOverride])
          ? b.modelOverride
          : '';
        branches.push({
          id: typeof b.id === 'string' && b.id ? b.id : ('branch-' + (i + 1)),
          name: bName,
          users: bUsers,
          ha: bHa,
          modelOverride: bModelOverride
        });
        branchSum += bUsers;
      }
    }

    var totalUsers = multiSite ? (hoUsers + branchSum) : hoUsers;

    var rawSub = raw.subOptions && typeof raw.subOptions === 'object' ? raw.subOptions : {};
    var subMeta = data.SUB_OPTIONS || {};
    var mdrTierObj = findOptionById(subMeta.mdrTier, rawSub.mdrTier, def.subOptions.mdrTier);
    var emailTierObj = findOptionById(subMeta.emailTier, rawSub.emailTier, def.subOptions.emailTier);
    var mobileTierObj = findOptionById(subMeta.mobileTier, rawSub.mobileTier, def.subOptions.mobileTier);
    var siemRetObj = findOptionById(subMeta.siemRetention, rawSub.siemRetention, def.subOptions.siemRetention);
    var ndrSensorObj = findOptionById(subMeta.ndrSensor, rawSub.ndrSensor, def.subOptions.ndrSensor || 'vm');
    var ndrSensorId = ndrSensorObj ? ndrSensorObj.id : 'vm';
    var ndrHwQty = clampInt(rawSub.ndrHwQty, 1, 100, def.subOptions.ndrHwQty || 1);
    var ndrIdsIps = (ndrSensorId !== 'vm') && Boolean(rawSub.ndrIdsIps);

    var rawInfra = raw.infra && typeof raw.infra === 'object' ? raw.infra : {};
    var switchQty = clampInt(rawInfra.switchQty, 0, 10000, 0);
    var apQty = clampInt(rawInfra.apQty, 0, 10000, 0);

    var rawSelected = Array.isArray(raw.selectedIds) ? raw.selectedIds : def.selectedIds;
    var selectedIds = [];
    var seen = {};
    var highestEpRank = -1;
    var highestEpId = null;
    for (i = 0; i < rawSelected.length; i++) {
      var sid = rawSelected[i];
      if (!prodMap[sid] || seen[sid]) continue;
      seen[sid] = true;
      var epRank = endpointTierOrder.indexOf(sid);
      if (epRank !== -1) {
        if (epRank > highestEpRank) {
          highestEpRank = epRank;
          highestEpId = sid;
        }
      } else {
        selectedIds.push(sid);
      }
    }
    if (highestEpId) {
      selectedIds.unshift(highestEpId);
    } else {
      for (i = 0; i < endpointTierOrder.length; i++) {
        delete seen[endpointTierOrder[i]];
      }
    }
    for (i = 0; i < endpointTierOrder.length; i++) {
      var eid = endpointTierOrder[i];
      if (eid !== highestEpId) {
        delete seen[eid];
      }
    }

    if (switchQty > 0 && !seen['sophos-switch']) {
      seen['sophos-switch'] = true;
      selectedIds.push('sophos-switch');
    } else if (seen['sophos-switch'] && switchQty === 0) {
      switchQty = 1;
    }
    if (apQty > 0 && !seen['sophos-wireless']) {
      seen['sophos-wireless'] = true;
      selectedIds.push('sophos-wireless');
    } else if (seen['sophos-wireless'] && apQty === 0) {
      apQty = 1;
    }

    var activeSubView = (raw.activeSubView === 'bom' || raw.activeSubView === 'proposal') ? raw.activeSubView : 'calc';
    var activeGroup = groupMap[raw.activeGroup] ? raw.activeGroup : 'all';
    var industryMap = data.INDUSTRY_PRESETS_BY_ID || {};
    var industryPresetId = (typeof raw.industryPresetId === 'string' && industryMap[raw.industryPresetId])
      ? raw.industryPresetId
      : '';
    var rawProp = raw.proposalMeta && typeof raw.proposalMeta === 'object' ? raw.proposalMeta : {};
    var proposalMeta = {
      customerName: rawProp.customerName != null ? String(rawProp.customerName).slice(0, 140) : '',
      consultantName: rawProp.consultantName != null ? String(rawProp.consultantName).slice(0, 100) : '',
      projectNote: rawProp.projectNote != null ? String(rawProp.projectNote).slice(0, 360) : '',
      includeTechAppendix: Boolean(rawProp.includeTechAppendix)
    };

    var rawAddons = raw.fwAddons && typeof raw.fwAddons === 'object' ? raw.fwAddons : {};
    var defAddons = def.fwAddons || {};

    return {
      users: totalUsers,
      servers: servers,
      term: termMap[raw.term] ? raw.term : def.term,
      multiSite: multiSite,
      hoUsers: hoUsers,
      hoHa: hoHa,
      hoModelOverride: hoModelOverride,
      branches: branches,
      fwPackage: pkgMap[raw.fwPackage] ? raw.fwPackage : def.fwPackage,
      fwLoadProfile: loadMap[raw.fwLoadProfile] ? raw.fwLoadProfile : def.fwLoadProfile,
      fwAddons: {
        emailProtection: rawAddons.emailProtection !== undefined
          ? Boolean(rawAddons.emailProtection)
          : Boolean(defAddons.emailProtection),
        webServerProtection: rawAddons.webServerProtection !== undefined
          ? Boolean(rawAddons.webServerProtection)
          : Boolean(defAddons.webServerProtection)
      },
      selectedIds: selectedIds,
      subOptions: {
        mdrTier: mdrTierObj ? mdrTierObj.id : 'mdr',
        emailTier: emailTierObj ? emailTierObj.id : 'email',
        mobileTier: mobileTierObj ? mobileTierObj.id : 'full',
        siemRetention: siemRetObj ? siemRetObj.id : '13m',
        ndrSensor: ndrSensorId,
        ndrHwQty: ndrHwQty,
        ndrIdsIps: ndrIdsIps
      },
      infra: {
        switchQty: switchQty,
        apQty: apQty
      },
      industryPresetId: industryPresetId,
      proposalMeta: proposalMeta,
      activeSubView: activeSubView,
      activeGroup: activeGroup
    };
  }

  function formatFwMetrics(hwQty, licQty) {
    return hwQty + ' thiết bị · ' + licQty + ' License';
  }

  function formatSiteMetaLabel(site) {
    var shortName = site.isHo ? 'HO' : site.name;
    var parts = [shortName, formatNumber(site.users) + ' Users'];
    if (site.ha && site.ha !== 'single') {
      parts.push(site.haLabel || site.ha);
    }
    return parts.join(' · ');
  }

  function resolveSizingTierKey(fwPkgId, fwAddons) {
    if (fwAddons && (fwAddons.emailProtection || fwAddons.webServerProtection)) {
      return 'xwaf';
    }
    if (fwPkgId === 'standard') {
      return 'standard';
    }
    return 'xstream';
  }

  function resolveSizingLabel(sizingKey) {
    if (sizingKey === 'standard') return 'Standard Protection';
    if (sizingKey === 'xwaf') return 'Xstream + Mail / WAF';
    return 'Xstream Protection';
  }

  function getTierMaxForSizingKey(tier, sizingTierKey) {
    if (!tier || typeof tier !== 'object') return null;
    if (sizingTierKey === 'standard' && typeof tier.maxStandard === 'number') {
      return tier.maxStandard;
    }
    if (sizingTierKey === 'xwaf' && typeof tier.maxFullStack === 'number') {
      return tier.maxFullStack;
    }
    if (sizingTierKey !== 'standard' && sizingTierKey !== 'xwaf' && typeof tier.maxXstream === 'number') {
      return tier.maxXstream;
    }
    return typeof tier.maxUsers === 'number' ? tier.maxUsers : null;
  }

  function sizeFirewallSite(siteId, siteName, isHo, usersCount, haId, sizingTierKey, fwPkgObj, modelOverride) {
    var data = getData();
    var tiers = Array.isArray(data.XGS_TIERS) ? data.XGS_TIERS : [];
    var tiersByModel = data.XGS_TIERS_BY_MODEL || {};
    var sizingTables = data.XGS_SIZING_TABLES || {};
    var haMap = data.HA_MODES_BY_ID || {};
    var haCfg = haMap[haId] || haMap.single || {
      id: 'single',
      label: 'Đơn',
      shortLabel: 'Đơn (1 thiết bị)',
      hwQty: 1,
      licQty: 1,
      needsEnhancedPlus: false
    };

    var table = Array.isArray(sizingTables[sizingTierKey]) && sizingTables[sizingTierKey].length > 0
      ? sizingTables[sizingTierKey]
      : null;

    var recModel = 'XGS 2100';
    var recIdx = 5;
    var i;
    if (table) {
      recModel = table[table.length - 1].model;
      for (i = 0; i < table.length; i++) {
        if (usersCount <= table[i].max) {
          recModel = table[i].model;
          break;
        }
      }
      if (tiersByModel[recModel]) {
        recIdx = tiersByModel[recModel].index;
      } else {
        for (i = 0; i < tiers.length; i++) {
          if (tiers[i].model === recModel) {
            recIdx = tiers[i].index;
            break;
          }
        }
      }
    } else if (tiers.length > 0) {
      recIdx = tiers.length - 1;
      for (i = 0; i < tiers.length; i++) {
        if (usersCount <= tiers[i].maxUsers) {
          recIdx = tiers[i].index;
          break;
        }
      }
      recModel = (tiers[recIdx] && tiers[recIdx].model) || 'XGS 2100';
    }

    var recTier = tiersByModel[recModel] || tiers[recIdx] || { model: recModel, index: recIdx, segment: '' };
    var manualTier = (typeof modelOverride === 'string' && modelOverride && tiersByModel[modelOverride])
      ? tiersByModel[modelOverride]
      : null;
    var finalTier = manualTier || recTier;
    var isManualModel = Boolean(manualTier);
    var finalTierMax = getTierMaxForSizingKey(finalTier, sizingTierKey);
    var isUndersized = isManualModel && (
      typeof finalTierMax === 'number'
        ? (usersCount > finalTierMax && finalTier.index < recTier.index)
        : (finalTier.index < recTier.index)
    );
    var stdCapLimit = sizingTierKey === 'standard' ? 7000 : (sizingTierKey === 'xwaf' ? 6000 : 6500);
    var exceedsStandardTable = usersCount > stdCapLimit;

    var includesEnhPlus = Boolean(fwPkgObj && fwPkgObj.includesEnhancedPlus);
    var enhancedPlusQty = (haCfg.needsEnhancedPlus && !includesEnhPlus) ? 1 : 0;
    var cleanHaShort = haCfg.id === 'ha-ap'
      ? 'HA Active-Passive (2 thiết bị)'
      : (haCfg.id === 'ha-aa' ? 'HA Active-Active (2 thiết bị)' : 'Đơn (1 thiết bị)');

    return {
      id: siteId,
      name: siteName,
      isHo: Boolean(isHo),
      users: usersCount,
      ha: haCfg.id,
      haLabel: haCfg.label,
      haShortLabel: cleanHaShort,
      haNote: haCfg.note || '',
      sizingKey: sizingTierKey,
      baseTierIndex: recTier.index,
      baseModel: recTier.model,
      recommendedTierIndex: recTier.index,
      recommendedModel: recTier.model,
      isManualModel: isManualModel,
      modelOverride: isManualModel ? finalTier.model : '',
      selectedModelMaxUsers: finalTierMax,
      isUndersized: isUndersized,
      stdCapLimit: stdCapLimit,
      exceedsStandardTable: exceedsStandardTable,
      tierIndex: finalTier.index,
      model: finalTier.model,
      segment: finalTier.segment || '',
      hwQty: haCfg.hwQty,
      licQty: haCfg.licQty,
      enhancedPlusQty: enhancedPlusQty
    };
  }

  function getSubOptionLabel(key, optionId) {
    var data = getData();
    var subMeta = data.SUB_OPTIONS || {};
    var list = subMeta[key] || [];
    var found = findOptionById(list, optionId, '');
    return found ? found.label : optionId;
  }

  function calculate(rawState) {
    var data = getData();
    var input = normalizeState(rawState);
    var totalUsers = input.users;
    var servers = input.servers;
    var termObj = (data.TERMS_BY_ID && data.TERMS_BY_ID[input.term]) || {
      id: '1y',
      label: '1 năm',
      shortLabel: '1 năm (12 MOS)',
      mosLabel: '12 MOS'
    };
    var mosLabel = termObj.mosLabel || '12 MOS';
    var fwPkgObj = (data.FIREWALL_PACKAGES_BY_ID && data.FIREWALL_PACKAGES_BY_ID[input.fwPackage]) || {
      id: 'xstream',
      label: 'Xstream Protection',
      shortLabel: 'Xstream',
      includesEnhancedPlus: false
    };
    var loadObj = (data.LOAD_PROFILES_BY_ID && data.LOAD_PROFILES_BY_ID[input.fwLoadProfile]) || {
      id: 'standard',
      label: 'Tiêu chuẩn',
      shortLabel: 'Tiêu chuẩn',
      tierOffset: 0
    };

    var selectedSet = {};
    var i;
    for (i = 0; i < input.selectedIds.length; i++) {
      selectedSet[input.selectedIds[i]] = true;
    }

    var fwEnabled = Boolean(selectedSet['sophos-firewall']);
    var sizingKey = resolveSizingTierKey(fwPkgObj.id, input.fwAddons);
    var sizingLabel = resolveSizingLabel(sizingKey);

    var hoSite = sizeFirewallSite('ho', 'Trụ sở chính (HO)', true, input.hoUsers, input.hoHa, sizingKey, fwPkgObj, input.hoModelOverride);
    var branchSites = [];
    var branchUsersTotal = 0;
    for (i = 0; i < input.branches.length; i++) {
      var br = input.branches[i];
      branchUsersTotal += br.users;
      branchSites.push(sizeFirewallSite(br.id, br.name, false, br.users, br.ha, sizingKey, fwPkgObj, br.modelOverride));
    }

    var allSites = [hoSite].concat(branchSites);
    var totalHw = 0;
    var totalLic = 0;
    var totalEnhancedPlus = 0;
    var hwByModelMap = {};
    var hwByModel = [];

    if (fwEnabled) {
      var tiersByModel = data.XGS_TIERS_BY_MODEL || {};
      for (i = 0; i < allSites.length; i++) {
        var s = allSites[i];
        totalHw += s.hwQty;
        totalLic += s.licQty;
        totalEnhancedPlus += s.enhancedPlusQty;
        if (!hwByModelMap[s.model]) {
          var tierInfo = tiersByModel[s.model] || {};
          hwByModelMap[s.model] = {
            model: s.model,
            tierIndex: s.tierIndex,
            hwDescription: tierInfo.hwDescription || '',
            hwQty: 0,
            licQty: 0,
            enhancedPlusQty: 0,
            sitesCount: 0,
            siteNames: [],
            haModes: []
          };
          hwByModel.push(hwByModelMap[s.model]);
        }
        hwByModelMap[s.model].hwQty += s.hwQty;
        hwByModelMap[s.model].licQty += s.licQty;
        hwByModelMap[s.model].enhancedPlusQty += s.enhancedPlusQty;
        hwByModelMap[s.model].sitesCount += 1;
        hwByModelMap[s.model].siteNames.push(formatSiteMetaLabel(s));
        if (hwByModelMap[s.model].haModes.indexOf(s.haLabel) === -1) {
          hwByModelMap[s.model].haModes.push(s.haLabel);
        }
      }
      hwByModel.sort(function (a, b) {
        return a.tierIndex - b.tierIndex;
      });
    }

    var products = Array.isArray(data.PRODUCTS) ? data.PRODUCTS : [];
    var prodMap = data.PRODUCTS_BY_ID || {};
    var items = [];
    var itemsById = {};
    var selectedItems = [];
    var missingPrereqs = [];

    for (i = 0; i < products.length; i++) {
      var prod = products[i];
      var isSelected = Boolean(selectedSet[prod.id]);
      var reqs = Array.isArray(prod.requiresAny) ? prod.requiresAny : [];
      var prereqMet = true;
      var matchedPrereqId = null;
      var j;

      if (reqs.length > 0) {
        prereqMet = false;
        for (j = 0; j < reqs.length; j++) {
          if (selectedSet[reqs[j]]) {
            prereqMet = true;
            matchedPrereqId = reqs[j];
            break;
          }
        }
      }

      var userQty = 0;
      var serverQty = 0;
      var deviceQty = 0;
      var hwQty = 0;
      var licQty = 0;
      var enhancedPlusQty = 0;
      var totalUnits = 0;
      var activePackageLabel = prod.name;
      var metricSummary = '';

      if (prod.metricType === 'user-server-split') {
        userQty = totalUsers;
        serverQty = servers;
        totalUnits = totalUsers + servers;
        if (prod.id === 'sophos-endpoint') {
          activePackageLabel = 'Sophos Endpoint';
        } else if (prod.id === 'sophos-mdr') {
          activePackageLabel = getSubOptionLabel('mdrTier', input.subOptions.mdrTier);
        }
        metricSummary = formatNumber(userQty) + ' User' + (serverQty > 0 ? (' + ' + formatNumber(serverQty) + ' Server') : '');
      } else if (prod.metricType === 'user-server-sum') {
        userQty = totalUsers;
        serverQty = servers;
        totalUnits = totalUsers + servers;
        if (prod.id === 'sophos-next-gen-siem') {
          activePackageLabel = 'Sophos Next-Gen SIEM (' + getSubOptionLabel('siemRetention', input.subOptions.siemRetention) + ')';
        }
        if (prod.id === 'sophos-ndr') {
          var ndrSensorOpt = input.subOptions.ndrSensor || 'vm';
          var isNdr5500 = ndrSensorOpt === 'ndr-5500-copper' || ndrSensorOpt === 'ndr-5500-fiber';
          var ndrQtyVal = isNdr5500 ? clampInt(input.subOptions.ndrHwQty, 1, 100, 1) : 0;
          var hasNdrIds = isNdr5500 && Boolean(input.subOptions.ndrIdsIps);
          hwQty = ndrQtyVal;
          var ndrVariant = ndrSensorOpt === 'ndr-5500-fiber' ? 'Fiber' : 'Copper';
          activePackageLabel = isNdr5500
            ? ('Sophos NDR + NDR 5500 (' + ndrVariant + ')' + (hasNdrIds ? ' + IDS/IPS' : ''))
            : 'Sophos NDR (Sensor VM)';
          metricSummary = formatNumber(totalUnits) + ' (' + formatNumber(userQty) + 'U + ' + formatNumber(serverQty) + 'S)' +
            (isNdr5500
              ? (' + ' + formatNumber(ndrQtyVal) + ' NDR 5500' + (hasNdrIds ? ' + IDS/IPS' : ''))
              : ' · Sensor VM');
        } else {
          metricSummary = formatNumber(totalUnits) + ' (' + formatNumber(userQty) + 'U + ' + formatNumber(serverQty) + 'S)';
        }
      } else if (prod.metricType === 'user-only') {
        userQty = totalUsers;
        serverQty = 0;
        totalUnits = totalUsers;
        if (prod.id === 'sophos-email') {
          activePackageLabel = getSubOptionLabel('emailTier', input.subOptions.emailTier);
        } else if (prod.id === 'sophos-mobile') {
          activePackageLabel = getSubOptionLabel('mobileTier', input.subOptions.mobileTier);
        }
        metricSummary = formatNumber(userQty) + ' User';
      } else if (prod.metricType === 'firewall-site') {
        hwQty = fwEnabled ? totalHw : hoSite.hwQty;
        licQty = fwEnabled ? totalLic : hoSite.licQty;
        enhancedPlusQty = fwEnabled ? totalEnhancedPlus : hoSite.enhancedPlusQty;
        totalUnits = fwEnabled ? totalLic : 0;
        activePackageLabel = fwPkgObj.label;
        metricSummary = fwEnabled
          ? (formatFwMetrics(totalHw, totalLic, totalEnhancedPlus) + ' (' + allSites.length + ' site)')
          : ('Đề xuất ' + hoSite.model + ' (chưa chọn)');
      } else if (prod.metricType === 'device-qty') {
        var rawQty = prod.infraKey === 'switchQty' ? input.infra.switchQty : input.infra.apQty;
        deviceQty = isSelected ? Math.max(1, rawQty) : rawQty;
        hwQty = deviceQty;
        licQty = deviceQty;
        totalUnits = deviceQty;
        metricSummary = formatNumber(deviceQty) + ' ' + (prod.infraKey === 'switchQty' ? 'Switch' : 'AP6');
      }

      var item = {
        id: prod.id,
        groupId: prod.groupId,
        bomSectionId: prod.bomSectionId || 'endpoint',
        name: prod.name,
        iconKey: prod.iconKey,
        category: prod.category,
        categoryLabel: prod.categoryLabel,
        metricType: prod.metricType,
        unitLabel: prod.unitLabel,
        requiresAny: reqs.slice(),
        recommendedPrereqId: prod.recommendedPrereqId || (reqs[0] || null),
        matchedPrereqId: matchedPrereqId,
        prereqMet: prereqMet,
        selected: isSelected,
        userQty: userQty,
        serverQty: serverQty,
        deviceQty: deviceQty,
        hwQty: hwQty,
        licQty: licQty,
        enhancedPlusQty: enhancedPlusQty,
        totalUnits: totalUnits,
        activePackageLabel: activePackageLabel,
        metricSummary: metricSummary,
        formulaText: prod.formulaText,
        conditionNote: prod.conditionNote,
        fusionNodeId: prod.fusionNodeId || '',
        subOptionKey: prod.subOptionKey || '',
        infraKey: prod.infraKey || '',
        ndrSensor: prod.id === 'sophos-ndr' ? (input.subOptions.ndrSensor || 'vm') : 'vm',
        ndrHwQty: prod.id === 'sophos-ndr' && (input.subOptions.ndrSensor === 'ndr-5500-copper' || input.subOptions.ndrSensor === 'ndr-5500-fiber')
          ? clampInt(input.subOptions.ndrHwQty, 1, 100, 1)
          : 0,
        ndrIdsIps: prod.id === 'sophos-ndr' &&
          (input.subOptions.ndrSensor === 'ndr-5500-copper' || input.subOptions.ndrSensor === 'ndr-5500-fiber') &&
          Boolean(input.subOptions.ndrIdsIps)
      };

      items.push(item);
      itemsById[item.id] = item;

      if (isSelected) {
        selectedItems.push(item);
        if (!prereqMet) {
          var recId = item.recommendedPrereqId;
          var recProd = prodMap[recId] || {};
          var reqNames = [];
          for (j = 0; j < reqs.length; j++) {
            reqNames.push(prodMap[reqs[j]] ? prodMap[reqs[j]].name : reqs[j]);
          }
          missingPrereqs.push({
            productId: item.id,
            productName: item.name,
            requiresAny: reqs.slice(),
            requiredNames: reqNames,
            recommendedId: recId,
            recommendedName: recProd.name || recId,
            message: item.name + ' yêu cầu có nền tảng ' + reqNames.join(' hoặc ') + '.'
          });
        }
      }
    }

    var endpointTierOrder = Array.isArray(data.ENDPOINT_TIER_ORDER)
      ? data.ENDPOINT_TIER_ORDER
      : ['sophos-endpoint', 'sophos-edr', 'sophos-xdr', 'sophos-mdr'];
    var activeEndpointTierRank = -1;
    var activeEndpointTierId = null;
    var activeEndpointTierName = '';
    for (i = 0; i < endpointTierOrder.length; i++) {
      var epCandidate = itemsById[endpointTierOrder[i]];
      if (epCandidate && epCandidate.selected) {
        activeEndpointTierRank = i;
        activeEndpointTierId = epCandidate.id;
        activeEndpointTierName = epCandidate.activePackageLabel || epCandidate.name;
      }
    }
    for (i = 0; i < items.length; i++) {
      var epIdx = endpointTierOrder.indexOf(items[i].id);
      items[i].coveredByHigherTier = Boolean(
        epIdx !== -1 &&
        !items[i].selected &&
        activeEndpointTierRank > epIdx &&
        activeEndpointTierName
      );
    }

    var calcResult = {
      input: input,
      totalUsers: totalUsers,
      hoUsers: input.hoUsers,
      branchUsersTotal: branchUsersTotal,
      servers: servers,
      term: termObj.id,
      termLabel: termObj.label,
      termShortLabel: termObj.shortLabel,
      mosLabel: mosLabel,
      multiSite: input.multiSite,
      bundleEndpointWorkspace: Boolean(selectedSet['sophos-endpoint'] && selectedSet['sophos-workspace-protection']),
      activeEndpointTierId: activeEndpointTierId,
      activeEndpointTierRank: activeEndpointTierRank,
      activeEndpointTierName: activeEndpointTierName,
      firewall: {
        enabled: fwEnabled,
        pkg: fwPkgObj.id,
        pkgLabel: fwPkgObj.label,
        pkgShortLabel: fwPkgObj.shortLabel,
        sizingKey: sizingKey,
        sizingLabel: sizingLabel,
        includesEnhancedPlus: Boolean(fwPkgObj.includesEnhancedPlus),
        addons: {
          emailProtection: Boolean(input.fwAddons && input.fwAddons.emailProtection),
          webServerProtection: Boolean(input.fwAddons && input.fwAddons.webServerProtection)
        },
        loadProfile: loadObj.id,
        loadLabel: loadObj.label,
        loadShortLabel: loadObj.shortLabel,
        ho: hoSite,
        branches: branchSites,
        sites: allSites,
        totalHw: totalHw,
        totalLic: totalLic,
        totalEnhancedPlus: totalEnhancedPlus,
        hwByModel: hwByModel
      },
      items: items,
      itemsById: itemsById,
      selectedItems: selectedItems,
      missingPrereqs: missingPrereqs,
      counts: {
        selectedCount: selectedItems.length,
        missingPrereqCount: missingPrereqs.length,
        bomSectionsCount: 0,
        bomTotalLines: 0
      }
    };

    var bomPreview = buildBom(calcResult);
    calcResult.counts.bomSectionsCount = bomPreview.sections.length;
    calcResult.counts.bomTotalLines = bomPreview.totalLines;

    return calcResult;
  }

  function resolveSiemSkuName(subOptions, mos) {
    var ret = (subOptions && subOptions.siemRetention) || '13m';
    var retNames = { '3y': '3 năm', '5y': '5 năm', '7y': '7 năm', '10y': '10 năm' };
    if (retNames[ret]) {
      return 'Sophos Next-Gen SIEM (Data Retention ' + retNames[ret] + ') - User & Server - ' + mos;
    }
    return 'Sophos Next-Gen SIEM - User & Server - ' + mos;
  }

  var SIEM_RETENTION_EN = {
    '13m': '13 months (standard)',
    '3y': '3 years extended retention',
    '5y': '5 years extended retention',
    '7y': '7 years extended retention',
    '10y': '10 years extended retention'
  };

  function normalizeDescLines(rawLines) {
    if (!Array.isArray(rawLines)) return [];
    var out = [];
    for (var i = 0; i < rawLines.length; i++) {
      var entry = rawLines[i];
      if (!entry) continue;
      out.push({
        prefix: entry.prefix ? String(entry.prefix) : '',
        heading: entry.heading ? String(entry.heading) : '',
        text: entry.text ? String(entry.text) : ''
      });
    }
    return out;
  }

  function formatDescLinesToText(rawLines) {
    var lines = normalizeDescLines(rawLines);
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var d = lines[i];
      var prefix = d.prefix ? (d.prefix + ' ') : '';
      var head = d.heading ? (d.heading + (d.text ? ': ' : '')) : '';
      out.push(prefix + head + (d.text || ''));
    }
    return out.join('\n');
  }

  function resolveSplitDescKey(item, calc) {
    if (item.id === 'sophos-mdr') {
      var mdrTier = calc.input && calc.input.subOptions ? calc.input.subOptions.mdrTier : 'mdr';
      return mdrTier === 'mdr-plus' ? 'sophos-mdr-plus' : 'sophos-mdr';
    }
    return item.id;
  }

  function resolveUserOnlyDescKey(item, calc) {
    var sub = calc.input && calc.input.subOptions ? calc.input.subOptions : {};
    if (item.id === 'sophos-email') {
      return sub.emailTier === 'email-plus' ? 'sophos-email-plus' : 'sophos-email';
    }
    if (item.id === 'sophos-mobile') {
      if (sub.mobileTier === 'mtd') return 'sophos-mobile-mtd';
      if (sub.mobileTier === 'mdm') return 'sophos-mobile-mdm';
      return 'sophos-mobile-full';
    }
    return item.id;
  }

  function buildProductBomRows(item, calc) {
    var data = getData();
    var prodDescs = data.PRODUCT_BOM_DESCS || {};
    var mos = calc.mosLabel || '12 MOS';
    var rows = [];

    if (item.metricType === 'user-server-split') {
      var baseName = item.id === 'sophos-mdr' ? item.activePackageLabel : item.name;
      var splitKey = resolveSplitDescKey(item, calc);
      var baseDescLines = normalizeDescLines(prodDescs[splitKey]);
      if (item.id === 'sophos-endpoint' && calc.bundleEndpointWorkspace) {
        baseDescLines.push({
          prefix: '+',
          heading: 'Bundle option',
          text: 'Sophos Endpoint Plus Workspace Protection available'
        });
      }
      var userDescLines = baseDescLines.slice();
      var userDescText = formatDescLinesToText(userDescLines);
      var userSku = baseName + ' - User - ' + mos;
      rows.push({
        productId: item.id,
        categoryLabel: item.categoryLabel,
        skuName: userSku,
        quoteLine: item.userQty + ' x ' + userSku,
        unit: 'User',
        qty: item.userQty,
        termLabel: mos,
        kind: 'subscription',
        descriptionLines: userDescLines,
        description: userDescText,
        sitesMeta: ''
      });
      if (item.serverQty > 0) {
        var srvDescLines = baseDescLines.slice();
        var srvAddon = prodDescs['server-addon'];
        if (srvAddon) {
          srvDescLines.push({
            prefix: '+',
            heading: srvAddon.heading || 'Server protection',
            text: srvAddon.text || 'Server lockdown & Windows/Linux workload protection'
          });
        }
        var srvDescText = formatDescLinesToText(srvDescLines);
        var srvSku = baseName + ' - Server - ' + mos;
        rows.push({
          productId: item.id,
          categoryLabel: item.categoryLabel,
          skuName: srvSku,
          quoteLine: item.serverQty + ' x ' + srvSku,
          unit: 'Server',
          qty: item.serverQty,
          termLabel: mos,
          kind: 'subscription',
          descriptionLines: srvDescLines,
          description: srvDescText,
          sitesMeta: ''
        });
      }
      return rows;
    }

    if (item.metricType === 'user-server-sum') {
      var sumSku = item.id === 'sophos-next-gen-siem'
        ? resolveSiemSkuName(calc.input.subOptions, mos)
        : (item.name + ' - User & Server - ' + mos);
      var sumDescLines = normalizeDescLines(prodDescs[item.id]);
      if (item.id === 'sophos-next-gen-siem') {
        var retId = calc.input && calc.input.subOptions ? calc.input.subOptions.siemRetention : '13m';
        sumDescLines.push({
          prefix: '+',
          heading: 'Selected Retention',
          text: SIEM_RETENTION_EN[retId] || '13 months (standard)'
        });
      }
      if (!item.prereqMet) {
        sumDescLines.push({
          prefix: '!',
          heading: 'Prerequisite',
          text: 'Requires base platform license (' + (item.recommendedPrereqId || 'XDR/MDR') + ')'
        });
      }
      var sumDescText = formatDescLinesToText(sumDescLines);
      rows.push({
        productId: item.id,
        categoryLabel: item.categoryLabel,
        skuName: sumSku,
        quoteLine: item.totalUnits + ' x ' + sumSku,
        unit: 'User + Server',
        qty: item.totalUnits,
        termLabel: mos,
        kind: 'subscription',
        descriptionLines: sumDescLines,
        description: sumDescText,
        sitesMeta: ''
      });
      if (item.id === 'sophos-ndr') {
        var ndrSensorMode = item.ndrSensor || (calc.input && calc.input.subOptions && calc.input.subOptions.ndrSensor) || 'vm';
        var ndrHasHw = ndrSensorMode === 'ndr-5500-copper' || ndrSensorMode === 'ndr-5500-fiber';
        var ndrApplianceQty = ndrHasHw ? Math.max(1, clampInt(item.ndrHwQty || (calc.input && calc.input.subOptions && calc.input.subOptions.ndrHwQty), 1, 100, 1)) : 0;
        var ndrHasIdsIps = ndrHasHw && Boolean(item.ndrIdsIps || (calc.input && calc.input.subOptions && calc.input.subOptions.ndrIdsIps));
        if (ndrHasHw && ndrApplianceQty > 0) {
          var isFiber = ndrSensorMode === 'ndr-5500-fiber';
          var variantLabel = isFiber ? 'Fiber' : 'Copper';
          var hwDescKey = isFiber ? 'sophos-ndr-5500-fiber' : 'sophos-ndr-5500-copper';
          var ndrHwSku = 'Sophos NDR 5500 Appliance (' + variantLabel + ') - EU/UK power cord';
          var ndrHwDescLines = normalizeDescLines(prodDescs[hwDescKey]);
          rows.push({
            productId: item.id,
            categoryLabel: 'NDR Hardware Appliance',
            skuName: ndrHwSku,
            quoteLine: ndrApplianceQty + ' x ' + ndrHwSku,
            unit: 'Appliance',
            qty: ndrApplianceQty,
            termLabel: 'Hardware',
            kind: 'hardware',
            railRemoveToken: 'ndr-hw:reset',
            descriptionLines: ndrHwDescLines,
            description: formatDescLinesToText(ndrHwDescLines),
            sitesMeta: ''
          });

          var ndrSupSku = 'Sophos NDR 5500 Enhanced Support - ' + mos;
          var ndrSupDescLines = normalizeDescLines(prodDescs['sophos-ndr-5500-support']);
          rows.push({
            productId: item.id,
            categoryLabel: 'NDR Hardware Support',
            skuName: ndrSupSku,
            quoteLine: ndrApplianceQty + ' x ' + ndrSupSku,
            unit: 'License',
            qty: ndrApplianceQty,
            termLabel: mos,
            kind: 'support',
            railRemoveToken: 'ndr-hw:reset',
            descriptionLines: ndrSupDescLines,
            description: formatDescLinesToText(ndrSupDescLines),
            sitesMeta: ''
          });

          if (ndrHasIdsIps) {
            var ndrIdsSku = 'Sophos NDR 5500 IDS/IPS - ' + mos;
            var ndrIdsDescLines = normalizeDescLines(prodDescs['sophos-ndr-5500-ids-ips']);
            rows.push({
              productId: item.id,
              addonId: 'ndrIdsIps',
              addonLabel: 'Sophos NDR 5500 IDS/IPS',
              categoryLabel: 'NDR Inline Intrusion Prevention Add-on',
              skuName: ndrIdsSku,
              quoteLine: ndrApplianceQty + ' x ' + ndrIdsSku,
              unit: 'License',
              qty: ndrApplianceQty,
              termLabel: mos,
              kind: 'addon',
              railRemoveToken: 'ndr-addon:ndrIdsIps',
              descriptionLines: ndrIdsDescLines,
              description: formatDescLinesToText(ndrIdsDescLines),
              sitesMeta: ''
            });
          }
        }
      }
      return rows;
    }

    if (item.metricType === 'user-only') {
      var uBase = item.name;
      if (item.id === 'sophos-email' || item.id === 'sophos-mobile') {
        uBase = item.activePackageLabel;
      }
      var uSku = uBase + ' - User - ' + mos;
      var uDescKey = resolveUserOnlyDescKey(item, calc);
      var uDescLines = normalizeDescLines(prodDescs[uDescKey]);
      if (item.id === 'sophos-workspace-protection' && calc.bundleEndpointWorkspace) {
        uDescLines.push({
          prefix: '+',
          heading: 'Bundle option',
          text: 'Sophos Endpoint Plus Workspace Protection available'
        });
      }
      var uDescText = formatDescLinesToText(uDescLines);
      rows.push({
        productId: item.id,
        categoryLabel: item.categoryLabel,
        skuName: uSku,
        quoteLine: item.userQty + ' x ' + uSku,
        unit: item.unitLabel,
        qty: item.userQty,
        termLabel: mos,
        kind: 'subscription',
        descriptionLines: uDescLines,
        description: uDescText,
        sitesMeta: ''
      });
      return rows;
    }

    if (item.metricType === 'firewall-site') {
      var models = calc.firewall.hwByModel || [];
      var fwPkgObj = (data.FIREWALL_PACKAGES_BY_ID || {})[calc.firewall.pkg] || {};
      var fwSupportDescs = data.FIREWALL_SUPPORT_DESCS || {};
      var fwAddonsList = Array.isArray(data.FIREWALL_ADDONS) ? data.FIREWALL_ADDONS : [];
      var tiersByModel = data.XGS_TIERS_BY_MODEL || {};
      var m;
      var a;
      for (m = 0; m < models.length; m++) {
        var grp = models[m];
        var sitesMeta = grp.siteNames.join('; ');
        var tierObj = tiersByModel[grp.model] || {};
        var hwText = grp.hwDescription || tierObj.hwDescription ||
          (grp.model + ' HW Appliance + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord');
        var hwDescLines = [{ prefix: '', heading: '', text: hwText }];
        var hwSku = grp.model + ' Security Appliance - EU/UK power cord';

        rows.push({
          productId: item.id,
          categoryLabel: 'XGS Hardware Appliance',
          skuName: hwSku,
          quoteLine: grp.hwQty + ' x ' + hwSku,
          unit: 'Appliance',
          qty: grp.hwQty,
          termLabel: 'Hardware',
          kind: 'hardware',
          descriptionLines: hwDescLines,
          description: formatDescLinesToText(hwDescLines),
          sitesMeta: sitesMeta
        });

        var protSku = grp.model + ' ' + calc.firewall.pkgLabel + ' - ' + mos;
        var protDescLines = normalizeDescLines(fwPkgObj.bomDescLines);
        if (calc.firewall.pkg === 'xstream-plus') {
          for (var pdIdx = 0; pdIdx < protDescLines.length; pdIdx++) {
            if (protDescLines[pdIdx].heading === 'Sophos Workspace Protection' && tierObj.xstreamPlusWorkspaceUsers) {
              protDescLines[pdIdx].text = tierObj.xstreamPlusWorkspaceUsers + ' included user licenses (' + grp.model + ')';
            } else if (protDescLines[pdIdx].heading === 'Sophos Fusion Firewall Reporting' && tierObj.xstreamPlusReportingBlocks) {
              protDescLines[pdIdx].text = 'Extended up to 1-year retention (' + tierObj.xstreamPlusReportingBlocks + ' × 100 GB blocks)';
            }
          }
        }
        rows.push({
          productId: item.id,
          categoryLabel: item.categoryLabel,
          skuName: protSku,
          quoteLine: grp.licQty + ' x ' + protSku,
          unit: 'License',
          qty: grp.licQty,
          termLabel: mos,
          kind: 'subscription',
          descriptionLines: protDescLines,
          description: formatDescLinesToText(protDescLines),
          sitesMeta: sitesMeta
        });

        if (grp.enhancedPlusQty > 0) {
          var enhSku = grp.model + ' Enhanced to Enhanced Plus Support Upgrade - ' + mos;
          var enhDescLines = normalizeDescLines(fwSupportDescs.enhancedPlusUpgrade);
          rows.push({
            productId: item.id,
            categoryLabel: 'HA Passive RMA Support Upgrade',
            skuName: enhSku,
            quoteLine: grp.enhancedPlusQty + ' x ' + enhSku,
            unit: 'License',
            qty: grp.enhancedPlusQty,
            termLabel: mos,
            kind: 'support',
            descriptionLines: enhDescLines,
            description: formatDescLinesToText(enhDescLines),
            sitesMeta: sitesMeta
          });
        }

        if (calc.firewall.addons) {
          for (a = 0; a < fwAddonsList.length; a++) {
            var addon = fwAddonsList[a];
            if (!calc.firewall.addons[addon.id]) continue;
            var addonSku = grp.model + ' ' + addon.skuSuffix + ' - ' + mos;
            var addonDescLines = normalizeDescLines(addon.bomDescLines);
            rows.push({
              productId: item.id,
              addonId: addon.id,
              addonLabel: addon.label,
              categoryLabel: 'Firewall Add-on Module',
              skuName: addonSku,
              quoteLine: grp.licQty + ' x ' + addonSku,
              unit: 'License',
              qty: grp.licQty,
              termLabel: mos,
              kind: 'addon',
              descriptionLines: addonDescLines,
              description: formatDescLinesToText(addonDescLines),
              sitesMeta: sitesMeta
            });
          }
        }
      }
      return rows;
    }

    if (item.metricType === 'device-qty' && item.deviceQty > 0) {
      var isSwitch = item.id === 'sophos-switch';
      var devHwSku = isSwitch
        ? 'Sophos Switch Hardware (8/24/48-port PoE/PoE+)'
        : 'Sophos AP6 Wireless Access Point';
      var devLicSku = (isSwitch ? 'Sophos Switch Support and Services - ' : 'Sophos AP6 Support and Services - ') + mos;
      var devHwDescLines = normalizeDescLines(prodDescs[isSwitch ? 'sophos-switch-hw' : 'sophos-wireless-hw']);
      var devSupDescLines = normalizeDescLines(prodDescs[isSwitch ? 'sophos-switch-support' : 'sophos-wireless-support']);

      rows.push({
        productId: item.id,
        categoryLabel: isSwitch ? 'Access Switch Hardware' : 'Wireless Access Point Hardware',
        skuName: devHwSku,
        quoteLine: item.deviceQty + ' x ' + devHwSku,
        unit: isSwitch ? 'Switch' : 'AP6',
        qty: item.deviceQty,
        termLabel: 'Hardware',
        kind: 'hardware',
        descriptionLines: devHwDescLines,
        description: formatDescLinesToText(devHwDescLines),
        sitesMeta: ''
      });
      rows.push({
        productId: item.id,
        categoryLabel: item.categoryLabel,
        skuName: devLicSku,
        quoteLine: item.deviceQty + ' x ' + devLicSku,
        unit: 'License',
        qty: item.deviceQty,
        termLabel: mos,
        kind: 'subscription',
        descriptionLines: devSupDescLines,
        description: formatDescLinesToText(devSupDescLines),
        sitesMeta: ''
      });
      return rows;
    }

    return rows;
  }

  function buildBom(calcResult) {
    var calc = calcResult || calculate(getDefaultState());
    var data = getData();
    var sectionDefs = Array.isArray(data.BOM_SECTIONS) ? data.BOM_SECTIONS : [
      { id: 'firewall', title: 'BOM Firewall XGS', shortTitle: 'BOM Firewall XGS', badge: 'XGS Hardware + Protection', description: '' },
      { id: 'endpoint', title: 'BOM Endpoint & SecOps', shortTitle: 'BOM Endpoint', badge: 'Endpoint · SecOps', description: '' },
      { id: 'workspace', title: 'BOM Workspace, Email & Identity', shortTitle: 'BOM Workspace & Email', badge: 'Workspace · Email · Identity', description: '' },
      { id: 'infra', title: 'BOM Hạ tầng mạng mở rộng (Switch & AP6)', shortTitle: 'BOM Switch & AP6', badge: 'Switch · AP6 Access', description: '' }
    ];

    var buckets = {};
    var i;
    for (i = 0; i < sectionDefs.length; i++) {
      buckets[sectionDefs[i].id] = [];
    }

    for (i = 0; i < calc.selectedItems.length; i++) {
      var item = calc.selectedItems[i];
      var secId = item.bomSectionId || 'endpoint';
      if (!buckets[secId]) {
        buckets[secId] = [];
      }
      var itemRows = buildProductBomRows(item, calc);
      for (var rIdx = 0; rIdx < itemRows.length; rIdx++) {
        buckets[secId].push(itemRows[rIdx]);
      }
    }

    var sections = [];
    var sectionsById = {};
    var totalLines = 0;

    for (i = 0; i < sectionDefs.length; i++) {
      var defSec = sectionDefs[i];
      var rawRows = buckets[defSec.id] || [];
      if (rawRows.length === 0) continue;

      var finalizedRows = [];
      for (var j = 0; j < rawRows.length; j++) {
        var row = rawRows[j];
        row.stt = j + 1;
        row.sectionId = defSec.id;
        row.sectionTitle = defSec.title;
        finalizedRows.push(row);
      }
      var secObj = {
        id: defSec.id,
        title: defSec.title,
        shortTitle: defSec.shortTitle || defSec.title,
        badge: defSec.badge || '',
        description: defSec.description || '',
        rows: finalizedRows
      };
      sections.push(secObj);
      sectionsById[secObj.id] = secObj;
      totalLines += finalizedRows.length;
    }

    return {
      sections: sections,
      sectionsById: sectionsById,
      alerts: calc.missingPrereqs.slice(),
      totalLines: totalLines,
      termLabel: calc.termLabel,
      mosLabel: calc.mosLabel
    };
  }

  function formatBomSectionText(section) {
    if (!section || !Array.isArray(section.rows)) return '';
    var lines = ['[' + section.title + ']'];
    for (var i = 0; i < section.rows.length; i++) {
      lines.push(section.rows[i].quoteLine);
    }
    return lines.join('\n');
  }

  function formatBomText(bomInput, calcInput) {
    var calc = calcInput || calculate(getDefaultState());
    var bom = bomInput || buildBom(calc);
    var lines = [];
    var i;
    var j;

    lines.push('=== BẢNG ĐỀ XUẤT CẤU HÌNH & LICENSE SOPHOS 2026 (BOM) ===');
    lines.push(
      'Quy mô: ' + formatNumber(calc.totalUsers) + ' Users' +
      (calc.multiSite ? (' (' + formatNumber(calc.hoUsers) + ' HO + ' + calc.firewall.branches.length + ' chi nhánh)') : ' (1 điểm HO)') +
      ' | ' + formatNumber(calc.servers) + ' Servers | Thời hạn: ' + calc.termLabel + ' (' + calc.mosLabel + ')'
    );
    if (calc.firewall.enabled) {
      var addonsSummary = '';
      var activeAddonLabels = [];
      if (calc.firewall.addons && calc.firewall.addons.emailProtection) {
        activeAddonLabels.push('Email Protection');
      }
      if (calc.firewall.addons && calc.firewall.addons.webServerProtection) {
        activeAddonLabels.push('Web Server Protection (WAF)');
      }
      if (activeAddonLabels.length > 0) {
        addonsSummary = ' | Add-on: ' + activeAddonLabels.join(', ');
      }
      var sizingSuffix = (calc.firewall.sizingLabel && calc.firewall.sizingLabel !== calc.firewall.pkgLabel)
        ? (' | Chuẩn sizing: ' + calc.firewall.sizingLabel)
        : '';
      lines.push(
        'Firewall XGS: ' + calc.firewall.pkgLabel +
        addonsSummary +
        sizingSuffix +
        ' | Tổng: ' + formatFwMetrics(calc.firewall.totalHw, calc.firewall.totalLic)
      );
    }
    lines.push('');

    if (bom.alerts.length > 0) {
      lines.push('! CẢNH BÁO ĐIỀU KIỆN TIÊN QUYẾT:');
      for (i = 0; i < bom.alerts.length; i++) {
        lines.push('  - ' + bom.alerts[i].message);
      }
      lines.push('');
    }

    if (!bom.sections || bom.sections.length === 0) {
      lines.push('(Chưa có giải pháp nào được chọn)');
    } else {
      var seenDescs = {};
      var prodDescsOut = [];
      for (i = 0; i < bom.sections.length; i++) {
        var sec = bom.sections[i];
        lines.push('--- ' + sec.title.toUpperCase() + ' (' + sec.rows.length + ') ---');
        for (j = 0; j < sec.rows.length; j++) {
          var r = sec.rows[j];
          lines.push(r.quoteLine);
          var descKey = r.skuName + '::' + (r.description || '');
          if (r.description && !seenDescs[descKey]) {
            seenDescs[descKey] = true;
            var indentedDesc = String(r.description).split('\n').map(function (ln) {
              return '  ' + ln;
            }).join('\n');
            prodDescsOut.push('- ' + r.skuName + ':\n' + indentedDesc);
          }
        }
        lines.push('');
      }

      if (prodDescsOut.length > 0) {
        lines.push('Mô tả sản phẩm:');
        for (i = 0; i < prodDescsOut.length; i++) {
          lines.push(prodDescsOut[i]);
        }
        lines.push('');
      }
    }

    lines.push('Lưu ý: Bảng BOM định cỡ kỹ thuật theo danh mục Sophos 2026 (chưa bao gồm đơn giá thương mại).');
    return lines.join('\n');
  }

  function csvEscape(val) {
    var str = String(val == null ? '' : val);
    if (/^\s*[=+\-@|]/.test(str) || /^[\t\r\n]/.test(str)) {
      str = "'" + str;
    }
    if (/[",\r\n]/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  function formatBomRowCsvDescription(r) {
    if (!r) return '';
    if (Array.isArray(r.descriptionLines) && r.descriptionLines.length > 0) {
      var lines = normalizeDescLines(r.descriptionLines);
      var out = [];
      for (var i = 0; i < lines.length; i++) {
        var d = lines[i];
        var rawPrefix = d.prefix;
        if (rawPrefix === '+' || rawPrefix === '-' || rawPrefix === '=' || rawPrefix === '@') {
          rawPrefix = '•';
        }
        var prefix = rawPrefix ? (rawPrefix + ' ') : '';
        var head = d.heading ? (d.heading + (d.text ? ': ' : '')) : '';
        out.push(prefix + head + (d.text || ''));
      }
      return out.join('\n');
    }
    return String(r.description || '').replace(/^[+\-=@]\s+/gm, '• ');
  }

  function formatBomCsv(bomInput, calcInput) {
    var calc = calcInput || calculate(getDefaultState());
    var bom = bomInput || buildBom(calc);
    var rows = [];
    var i;
    var j;

    rows.push([
      'Nhóm BOM',
      'STT',
      'Số lượng',
      'Tên hạng mục / SKU chuẩn Sophos',
      'Đơn vị tính',
      'Thời hạn',
      'Dòng báo giá (SL x SKU)',
      'Mô tả sản phẩm',
      'Phạm vi / Site'
    ].map(csvEscape).join(','));

    var sections = Array.isArray(bom.sections) ? bom.sections : [];
    for (i = 0; i < sections.length; i++) {
      var sec = sections[i];
      for (j = 0; j < sec.rows.length; j++) {
        var r = sec.rows[j];
        rows.push([
          sec.title,
          r.stt,
          r.qty,
          r.skuName,
          r.unit,
          r.termLabel,
          r.quoteLine,
          formatBomRowCsvDescription(r),
          r.sitesMeta || ''
        ].map(csvEscape).join(','));
      }
    }

    return '\uFEFF' + rows.join('\r\n');
  }

  function execCopyFallback(text) {
    if (typeof document === 'undefined' || typeof document.createElement !== 'function' || typeof document.execCommand !== 'function') {
      return false;
    }
    var ta = null;
    try {
      ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', 'readonly');
      if (ta.style) {
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        ta.style.left = '-9999px';
      }
      if (!document.body || typeof document.body.appendChild !== 'function') {
        return false;
      }
      document.body.appendChild(ta);
      if (typeof ta.focus === 'function') ta.focus();
      if (typeof ta.select === 'function') ta.select();
      return Boolean(document.execCommand('copy'));
    } catch (err) {
      return false;
    } finally {
      if (ta && ta.parentNode && typeof ta.parentNode.removeChild === 'function') {
        try {
          ta.parentNode.removeChild(ta);
        } catch (e2) {}
      }
    }
  }

  function copyStringSafe(text, okMsg, fallbackMsg) {
    var fallbackText = fallbackMsg || 'Đã tạo nội dung BOM (trình duyệt hiện tại không hỗ trợ sao chép tự động).';
    var isFileOrInsecure = false;
    try {
      isFileOrInsecure = Boolean(
        (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') ||
        (typeof window !== 'undefined' && window.isSecureContext === false)
      );
    } catch (e) {
      isFileOrInsecure = false;
    }

    var canAsyncClipboard = Boolean(
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    );

    if (isFileOrInsecure && execCopyFallback(text)) {
      showToastSafe(okMsg, 'success');
      return text;
    }

    if (canAsyncClipboard) {
      try {
        var p = navigator.clipboard.writeText(text);
        if (p && typeof p.then === 'function') {
          p.then(function () {
            showToastSafe(okMsg, 'success');
          }, function () {
            var fbOk = execCopyFallback(text);
            showToastSafe(fbOk ? okMsg : fallbackText, fbOk ? 'success' : 'info');
          });
          return text;
        }
        showToastSafe(okMsg, 'success');
        return text;
      } catch (e2) {}
    }

    var syncOk = execCopyFallback(text);
    showToastSafe(syncOk ? okMsg : fallbackText, syncOk ? 'success' : 'info');
    return text;
  }

  function copyBomTextAction() {
    var text = formatBomText(runtime.lastBom, runtime.lastCalc);
    return copyStringSafe(
      text,
      'Đã sao chép toàn bộ bảng BOM chuẩn Sophos (sẵn sàng dán Email/Zalo).',
      'Đã tạo nội dung BOM (trình duyệt hiện tại không hỗ trợ sao chép tự động).'
    );
  }

  function copyBomSectionAction(sectionId) {
    var bom = runtime.lastBom || buildBom(runtime.lastCalc);
    var sec = bom.sectionsById && bom.sectionsById[sectionId];
    if (!sec) return '';
    var text = formatBomSectionText(sec);
    return copyStringSafe(
      text,
      'Đã sao chép ' + sec.title + ' (' + sec.rows.length + ').',
      'Đã tạo nội dung ' + sec.title + ' (' + sec.rows.length + ').'
    );
  }

  function exportBomCsvAction() {
    var csv = formatBomCsv(runtime.lastBom, runtime.lastCalc);
    if (typeof Blob === 'undefined' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
      showToastSafe('Đã tạo dữ liệu CSV UTF-8 BOM (tải tệp khả dụng trên trình duyệt).', 'info');
      return csv;
    }
    try {
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      var fileName = 'Sophos-BOM-' + (runtime.lastCalc ? runtime.lastCalc.totalUsers : 100) + 'U.csv';
      a.setAttribute('href', url);
      a.setAttribute('download', fileName);
      if (a.style) a.style.display = 'none';
      if (document.body && typeof document.body.appendChild === 'function') {
        document.body.appendChild(a);
        if (typeof a.click === 'function') a.click();
        if (typeof document.body.removeChild === 'function') {
          document.body.removeChild(a);
        }
      }
      if (typeof URL.revokeObjectURL === 'function' && typeof setTimeout === 'function') {
        setTimeout(function () {
          try { URL.revokeObjectURL(url); } catch (e) {}
        }, 1200);
      }
      showToastSafe('Đã xuất bảng BOM định dạng Excel (.csv).', 'success');
    } catch (err) {
      showToastSafe('Không thể xuất tệp CSV trên trình duyệt này.', 'warning');
    }
    return csv;
  }

  function printBomAction() {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
      return true;
    }
    showToastSafe('Chức năng In / Lưu PDF khả dụng trên trình duyệt.', 'info');
    return false;
  }

  function matchesPreset(state, preset) {
    var p = preset && preset.state;
    if (!p || !state) return false;
    if (state.users !== p.users || state.servers !== p.servers || state.term !== p.term) return false;
    if (Boolean(state.multiSite) !== Boolean(p.multiSite)) return false;
    if (state.fwPackage !== p.fwPackage) return false;
    if ((state.hoHa || 'single') !== (p.hoHa || 'single')) return false;
    if ((state.hoModelOverride || '') !== (p.hoModelOverride || '')) return false;
    var sAddons = state.fwAddons || {};
    var pAddons = p.fwAddons || {};
    if (Boolean(sAddons.emailProtection) !== Boolean(pAddons.emailProtection)) return false;
    if (Boolean(sAddons.webServerProtection) !== Boolean(pAddons.webServerProtection)) return false;
    var sBranches = Array.isArray(state.branches) ? state.branches : [];
    var pBranches = Array.isArray(p.branches) ? p.branches : [];
    if (Boolean(p.multiSite)) {
      if (state.hoUsers !== p.hoUsers) return false;
      if (sBranches.length !== pBranches.length) return false;
      for (var bi = 0; bi < pBranches.length; bi++) {
        var sb = sBranches[bi] || {};
        var pb = pBranches[bi] || {};
        if (sb.users !== pb.users) return false;
        if ((sb.ha || 'single') !== (pb.ha || 'single')) return false;
        if ((sb.modelOverride || '') !== (pb.modelOverride || '')) return false;
      }
    }
    var sInfra = state.infra || {};
    var pInfra = p.infra || {};
    if ((sInfra.switchQty || 0) !== (pInfra.switchQty || 0)) return false;
    if ((sInfra.apQty || 0) !== (pInfra.apQty || 0)) return false;
    var sSub = state.subOptions || {};
    var pSub = p.subOptions || {};
    if ((sSub.mdrTier || 'mdr') !== (pSub.mdrTier || 'mdr')) return false;
    if ((sSub.emailTier || 'email') !== (pSub.emailTier || 'email')) return false;
    if ((sSub.mobileTier || 'full') !== (pSub.mobileTier || 'full')) return false;
    if ((sSub.siemRetention || '13m') !== (pSub.siemRetention || '13m')) return false;
    if (state.selectedIds.length !== p.selectedIds.length) return false;
    for (var i = 0; i < p.selectedIds.length; i++) {
      if (state.selectedIds.indexOf(p.selectedIds[i]) === -1) return false;
    }
    return true;
  }

  function buildPrintHeaderInnerHtml(calc) {
    var logoHtml = typeof SP.renderSophosLogo === 'function' ? SP.renderSophosLogo(20) : '<strong>SOPHOS</strong>';
    return (
      '<div class="sp-lic-print-brand">' +
        logoHtml +
        '<span class="sp-lic-print-title">Đề xuất Cấu hình &amp; License Sophos 2026</span>' +
      '</div>' +
      '<div class="sp-lic-print-meta">' +
        '<span><strong>' + formatNumber(calc.totalUsers) + '</strong> Users</span>' +
        '<span><strong>' + formatNumber(calc.servers) + '</strong> Servers</span>' +
        '<span>Thời hạn: <strong>' + escapeHtml(calc.termLabel) + '</strong></span>' +
        (calc.multiSite ? ('<span>Multi-Site: <strong>HO + ' + calc.firewall.branches.length + ' CN</strong></span>') : '<span>1 Site (HO)</span>') +
      '</div>'
    );
  }

  function buildPrintHeaderHtml(calc) {
    return (
      '<div class="sp-lic-print-header" data-lic-slot="print-header">' +
        buildPrintHeaderInnerHtml(calc) +
      '</div>'
    );
  }

  function buildUsersControlHtml(calc) {
    if (calc.multiSite) {
      return (
        '<div class="sp-lic-users-computed is-multisite-locked" data-lic-slot="users-badge" title="Tổng Users tự động cộng từ Trụ sở chính (HO) và các Chi nhánh">' +
          '<span class="sp-lic-computed-val">' + formatNumber(calc.totalUsers) + ' Users</span>' +
          '<span class="sp-lic-computed-meta">= ' + formatNumber(calc.hoUsers) + ' HO + ' + calc.firewall.branches.length + ' CN</span>' +
        '</div>'
      );
    }
    return (
      '<div class="sp-lic-scale-stepper">' +
        '<button type="button" class="sp-lic-step-btn is-scale" data-lic-scale-step="users:-10" aria-label="Giảm 10 Users">−</button>' +
        '<input type="number" class="sp-lic-num-input is-scale" data-lic-input="users" min="1" max="1000000" step="1" ' +
        'value="' + escapeHtml(calc.totalUsers) + '" aria-label="Số lượng Users" />' +
        '<button type="button" class="sp-lic-step-btn is-scale" data-lic-scale-step="users:10" aria-label="Tăng 10 Users">+</button>' +
      '</div>'
    );
  }

  function buildDockCountsHtml(calc) {
    return (
      '<span class="sp-lic-kpi-chip"><strong>' + formatNumber(calc.totalUsers) + '</strong> Users · <strong>' + formatNumber(calc.servers) + '</strong> Servers</span>' +
      '<span class="sp-lic-kpi-chip">' + (calc.multiSite ? ('HO + ' + calc.firewall.branches.length + ' chi nhánh') : '1 điểm (HO)') + ' · <strong>' + escapeHtml(calc.mosLabel) + '</strong></span>' +
      (calc.firewall.enabled
        ? '<span class="sp-lic-kpi-chip is-blue">XGS: <strong>' + escapeHtml(formatFwMetrics(calc.firewall.totalHw, calc.firewall.totalLic, calc.firewall.totalEnhancedPlus)) + '</strong></span>'
        : '') +
      (calc.counts.missingPrereqCount > 0
        ? '<span class="sp-lic-kpi-chip is-warn">Thiếu ' + calc.counts.missingPrereqCount + ' nền tảng</span>'
        : '')
    );
  }

  function buildDockHtml(state, calc) {
    var i;
    var subViews = [
      { id: 'calc', label: '1. Cấu hình' },
      { id: 'bom', label: '2. Bảng BOM (' + calc.counts.bomTotalLines + ')' },
      { id: 'proposal', label: '3. Hồ sơ Đề xuất (PDF)' }
    ];
    var subViewHtml = '';
    for (i = 0; i < subViews.length; i++) {
      var sv = subViews[i];
      var activeSv = state.activeSubView === sv.id;
      subViewHtml +=
        '<button type="button" class="sp-lic-subview-btn' + (activeSv ? ' is-active' : '') + '" ' +
        'data-lic-subview-btn="' + sv.id + '" aria-pressed="' + (activeSv ? 'true' : 'false') + '">' +
        escapeHtml(sv.label) +
        '</button>';
    }

    return (
      '<section class="sp-lic-dock is-compact" aria-label="Điều hướng nhanh Tab Tư vấn &amp; BOM">' +
        '<div class="sp-lic-dock-main">' +
          '<div class="sp-lic-subview-switch" role="tablist" aria-label="Chế độ xem Tư vấn &amp; BOM">' +
            subViewHtml +
          '</div>' +
          '<div class="sp-lic-dock-summary" data-lic-slot="dock-counts">' +
            buildDockCountsHtml(calc) +
          '</div>' +
          '<div class="sp-lic-dock-actions">' +
            '<button type="button" class="sp-btn sp-btn-sm sp-btn-primary" data-lic-action="copy-bom-text">Copy BOM</button>' +
            '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lic-action="reset-default">Đặt lại</button>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function buildPrereqAlertsHtml(calc) {
    if (!calc.missingPrereqs || calc.missingPrereqs.length === 0) {
      return '';
    }
    var itemsHtml = '';
    for (var i = 0; i < calc.missingPrereqs.length; i++) {
      var al = calc.missingPrereqs[i];
      itemsHtml +=
        '<div class="sp-lic-alert-row">' +
          '<div class="sp-lic-alert-text">' +
            '<strong>' + escapeHtml(al.productName) + ':</strong> ' +
            'Bắt buộc có <strong>' + escapeHtml(al.requiredNames.join(' hoặc ')) + '</strong> trước khi cấp phép.' +
          '</div>' +
          '<button type="button" class="sp-lic-prereq-fix-btn" data-lic-add-prereq="' + escapeHtml(al.recommendedId) + '">' +
            '+ Thêm ' + escapeHtml(al.recommendedName) +
          '</button>' +
        '</div>';
    }
    return (
      '<div class="sp-lic-alert is-warning" role="alert">' +
        '<div class="sp-lic-alert-title">Kiểm tra điều kiện tiên quyết Add-on SecOps</div>' +
        '<div class="sp-lic-alert-list">' + itemsHtml + '</div>' +
      '</div>'
    );
  }

  function buildHaButtonsHtml(attrName, prefix, currentHa) {
    var data = getData();
    var haModes = Array.isArray(data.HA_MODES) ? data.HA_MODES : [];
    var html = '<div class="sp-lic-ha-group" role="group" aria-label="Chế độ HA">';
    for (var i = 0; i < haModes.length; i++) {
      var mode = haModes[i];
      var isAct = currentHa === mode.id;
      var attrVal = prefix ? (prefix + ':' + mode.id) : mode.id;
      html +=
        '<button type="button" class="sp-lic-ha-btn' + (isAct ? ' is-active' : '') + '" ' +
        attrName + '="' + escapeHtml(attrVal) + '" aria-pressed="' + (isAct ? 'true' : 'false') + '" ' +
        'title="' + escapeHtml(mode.note) + '">' +
        escapeHtml(mode.shortLabel) +
        '</button>';
    }
    html += '</div>';
    return html;
  }

  function buildXgsModelSelectHtml(attrName, attrVal, site, extraClass) {
    var data = getData();
    var tiers = Array.isArray(data.XGS_TIERS) ? data.XGS_TIERS : [];
    var cls = 'sp-lic-model-select' +
      (extraClass ? (' ' + extraClass) : '') +
      (site.isManualModel ? ' is-manual' : '') +
      (site.isUndersized ? ' is-undersized' : '');
    var opts =
      '<option value=""' + (!site.isManualModel ? ' selected' : '') + '>' +
        'Tự động (' + escapeHtml(site.recommendedModel) + ')' +
      '</option>';
    for (var i = 0; i < tiers.length; i++) {
      var m = tiers[i].model;
      var selAttr = (site.isManualModel && site.model === m) ? ' selected' : '';
      var recTag = m === site.recommendedModel ? ' ★ Đề xuất' : '';
      opts +=
        '<option value="' + escapeHtml(m) + '"' + selAttr + '>' +
          escapeHtml(m + recTag) +
        '</option>';
    }
    return (
      '<select class="' + cls + '" ' + attrName + '="' + escapeHtml(attrVal) + '" ' +
      'aria-label="Chọn dòng Firewall XGS cho ' + escapeHtml(site.name) + '">' +
        opts +
      '</select>'
    );
  }

  function buildHoModelSelectBlockHtml(calc) {
    var fwHo = calc.firewall.ho;
    return (
      '<div class="sp-lic-fw-model-inputs">' +
        buildXgsModelSelectHtml('data-lic-ho-model', 'ho', fwHo, '') +
        (fwHo.isManualModel
          ? '<button type="button" class="sp-lic-model-reset-btn" data-lic-reset-ho-model="ho" title="Quay lại tự động đề xuất">↺ Tự động</button>'
          : '') +
      '</div>' +
      (fwHo.isUndersized
        ? ('<div class="sp-lic-model-hint is-warn">Đang chọn thấp hơn đề xuất (' + escapeHtml(fwHo.recommendedModel) + ' cho ' + formatNumber(fwHo.users) + ' Users)</div>')
        : (fwHo.exceedsStandardTable
          ? ('<div class="sp-lic-model-hint">Quy mô &gt; ' + formatNumber(fwHo.stdCapLimit || 6500) + ' Users: khuyến nghị rà soát thông lượng thực tế cùng Sophos SE</div>')
          : ''))
    );
  }

  function buildStep1HoSummaryHtml(calc) {
    var fw = calc.firewall;
    return (
      '<span>Trụ sở chính (HO): <strong>' + formatNumber(calc.totalUsers) + ' Users</strong> · ' +
      'Firewall: <span class="sp-lic-xgs-badge">' + escapeHtml(fw.ho.model) + '</span>' +
      (fw.ho.isManualModel ? ' <span class="sp-lic-manual-tag">(Chọn tay)</span>' : '') + '</span>' +
      '<span class="sp-lic-muted">Chọn <strong>"Nhiều chi nhánh"</strong> nếu cần tách HO &amp; nhập User cho từng chi nhánh.</span>'
    );
  }

  function buildStep1BranchListHtml(state, calc) {
    var fw = calc.firewall;
    var i;
    var branchRows = '';
    for (i = 0; i < fw.branches.length; i++) {
      var br = fw.branches[i];
      branchRows +=
        '<div class="sp-lic-site-row">' +
          '<div class="sp-lic-site-id">' +
            '<span class="sp-lic-site-badge is-branch">CN ' + (i + 1) + '</span>' +
            '<input type="text" class="sp-lic-text-input" data-lic-branch-name="' + i + '" ' +
            'value="' + escapeHtml(br.name) + '" aria-label="Tên chi nhánh ' + (i + 1) + '" />' +
          '</div>' +
          '<label class="sp-lic-site-users">' +
            '<span>Users</span>' +
            '<input type="number" class="sp-lic-num-input is-compact" data-lic-branch-users="' + i + '" ' +
            'min="1" max="1000000" step="1" value="' + escapeHtml(br.users) + '" aria-label="Users ' + escapeHtml(br.name) + '" />' +
          '</label>' +
          '<div class="sp-lic-site-ha">' +
            buildHaButtonsHtml('data-lic-branch-ha', String(i), br.ha) +
          '</div>' +
          '<div class="sp-lic-site-model" data-lic-site-model="branch-' + i + '">' +
            buildXgsModelSelectHtml('data-lic-branch-model', String(i), br, 'is-compact') +
            '<span class="sp-lic-site-metrics">' + escapeHtml(formatFwMetrics(br.hwQty, br.licQty, br.enhancedPlusQty)) + '</span>' +
            '<button type="button" class="sp-lic-site-del-btn" data-lic-remove-branch="' + i + '" ' +
            'title="Xóa chi nhánh này" aria-label="Xóa chi nhánh">✕</button>' +
          '</div>' +
        '</div>';
    }

    return (
      '<div class="sp-lic-site-list">' +
        '<div class="sp-lic-site-row is-ho">' +
          '<div class="sp-lic-site-id">' +
            '<span class="sp-lic-site-badge">HO</span>' +
            '<div>' +
              '<strong>Trụ sở chính (HO)</strong>' +
              '<div class="sp-lic-site-sub">Trung tâm kết nối SD-WAN</div>' +
            '</div>' +
          '</div>' +
          '<label class="sp-lic-site-users">' +
            '<span>Users HO</span>' +
            '<input type="number" class="sp-lic-num-input is-compact" data-lic-input="ho-users" ' +
            'min="1" max="1000000" step="1" value="' + escapeHtml(calc.hoUsers) + '" aria-label="Users Trụ sở chính HO" />' +
          '</label>' +
          '<div class="sp-lic-site-ha">' +
            buildHaButtonsHtml('data-lic-ho-ha', '', fw.ho.ha) +
          '</div>' +
          '<div class="sp-lic-site-model" data-lic-site-model="ho">' +
            buildXgsModelSelectHtml('data-lic-ho-model', 'ho', fw.ho, 'is-compact') +
            '<span class="sp-lic-site-metrics">' + escapeHtml(formatFwMetrics(fw.ho.hwQty, fw.ho.licQty, fw.ho.enhancedPlusQty)) + '</span>' +
          '</div>' +
        '</div>' +
        branchRows +
      '</div>'
    );
  }

  function buildIndustryCalloutHtml(state) {
    var data = getData();
    var indMap = data.INDUSTRY_PRESETS_BY_ID || {};
    var ind = state && state.industryPresetId ? indMap[state.industryPresetId] : null;
    if (!ind) return '';
    var isExact = matchesPreset(state, ind);
    var statusBadge = isExact
      ? '<span class="sp-lic-industry-status is-exact">Cấu hình chuẩn ngành</span>'
      : '<span class="sp-lic-industry-status is-edited">Đã tùy chỉnh quy mô</span>';
    return (
      '<div class="sp-lic-industry-callout">' +
        '<div class="sp-lic-industry-callout-top">' +
          '<div class="sp-lic-industry-callout-title">' +
            '<span class="sp-lic-industry-callout-icon">' + renderLicIcon(ind.iconKey || 'shield', 18) + '</span>' +
            '<div>' +
              '<strong>Ngành ' + escapeHtml(ind.label) + '</strong>' +
              '<span class="sp-lic-industry-standards">' + escapeHtml(ind.sectorBadge + (ind.standardsHint ? ' · ' + ind.standardsHint : '')) + '</span>' +
            '</div>' +
            statusBadge +
          '</div>' +
          '<div class="sp-lic-industry-callout-actions">' +
            '<button type="button" class="sp-btn sp-btn-sm sp-btn-primary" data-lic-subview-btn="proposal">Mở Hồ sơ Đề xuất (PDF) →</button>' +
            '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lic-action="clear-industry" title="Gỡ mẫu ngành đang áp dụng">✕ Bỏ mẫu ngành</button>' +
          '</div>' +
        '</div>' +
        '<div class="sp-lic-industry-callout-grid">' +
          '<div class="sp-lic-industry-callout-item">' +
            '<span>Thách thức trọng tâm</span>' +
            '<p>' + escapeHtml(ind.challenge) + '</p>' +
          '</div>' +
          '<div class="sp-lic-industry-callout-item">' +
            '<span>Kiến trúc Sophos khuyến nghị</span>' +
            '<p>' + escapeHtml(ind.architectureSummary) + '</p>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function buildIndustryPresetsSectionHtml(state) {
    var data = getData();
    var list = Array.isArray(data.INDUSTRY_PRESETS) ? data.INDUSTRY_PRESETS : [];
    if (list.length === 0) return '';
    var cardsHtml = '';
    for (var i = 0; i < list.length; i++) {
      var ind = list[i];
      var act = state.industryPresetId === ind.id;
      var scaleParts = String(ind.shortScale || '').split(' · ');
      var scaleHtml = '';
      for (var spIdx = 0; spIdx < scaleParts.length; spIdx++) {
        if (spIdx > 0) scaleHtml += ' · ';
        scaleHtml += '<span class="sp-lic-ind-tok">' + escapeHtml(scaleParts[spIdx]) + '</span>';
      }
      cardsHtml +=
        '<button type="button" class="sp-lic-industry-card' + (act ? ' is-active' : '') + '" ' +
        'data-lic-industry="' + escapeHtml(ind.id) + '" aria-pressed="' + (act ? 'true' : 'false') + '" ' +
        'title="' + escapeHtml(ind.architectureSummary || ind.label) + '">' +
          '<span class="sp-lic-industry-card-icon">' + renderLicIcon(ind.iconKey || 'shield', 17) + '</span>' +
          '<span class="sp-lic-industry-card-body">' +
            '<strong>' + escapeHtml(ind.label) + '</strong>' +
            '<small>' + scaleHtml + '</small>' +
          '</span>' +
        '</button>';
    }
    return (
      '<div class="sp-lic-industry-bar" aria-label="Bộ mẫu giải pháp theo Ngành dọc">' +
        '<div class="sp-lic-industry-bar-head">' +
          '<span class="sp-lic-presets-label">Theo ngành dọc:</span>' +
          '<span class="sp-lic-industry-bar-hint">Chọn ngành để nạp cấu hình tham chiếu vào bảng tính &amp; Hồ sơ Đề xuất (PDF)</span>' +
        '</div>' +
        '<div class="sp-lic-industry-cards">' + cardsHtml + '</div>' +
        '<div data-lic-slot="industry-callout">' + buildIndustryCalloutHtml(state) + '</div>' +
      '</div>'
    );
  }

  function buildStep1CardHtml(state, calc) {
    var data = getData();
    var terms = Array.isArray(data.TERMS) ? data.TERMS : [];
    var presets = Array.isArray(data.PRESETS) ? data.PRESETS : [];
    var i;

    var termPills = '';
    for (i = 0; i < terms.length; i++) {
      var t = terms[i];
      var isActiveTerm = calc.term === t.id;
      termPills +=
        '<button type="button" class="sp-lic-seg-btn' + (isActiveTerm ? ' is-active' : '') + '" ' +
        'data-lic-term="' + escapeHtml(t.id) + '" aria-pressed="' + (isActiveTerm ? 'true' : 'false') + '">' +
        escapeHtml(t.shortLabel || t.label) +
        '</button>';
    }

    var presetBtns = '';
    for (i = 0; i < presets.length; i++) {
      var p = presets[i];
      var isActivePreset = !state.industryPresetId && matchesPreset(state, p);
      presetBtns +=
        '<button type="button" class="sp-lic-preset-btn' + (isActivePreset ? ' is-active' : '') + '" ' +
        'data-lic-preset="' + escapeHtml(p.id) + '" title="' + escapeHtml(p.description || p.label) + '">' +
        escapeHtml(p.label) +
        '</button>';
    }

    var sitesBody = '';
    if (!calc.multiSite) {
      sitesBody =
        '<div class="sp-lic-ho-only-bar" data-lic-slot="step1-ho-summary">' +
          buildStep1HoSummaryHtml(calc) +
        '</div>';
    } else {
      sitesBody =
        '<div class="sp-lic-sites-toolbar">' +
          '<div class="sp-lic-branch-count-box">' +
            '<span class="sp-lic-branch-count-label">Số chi nhánh:</span>' +
            '<button type="button" class="sp-lic-step-btn" data-lic-branch-count-step="-1" aria-label="Giảm số chi nhánh">−</button>' +
            '<input type="number" class="sp-lic-num-input is-stepper" data-lic-input="branch-count" ' +
            'min="0" max="50" step="1" value="' + escapeHtml(calc.firewall.branches.length) + '" aria-label="Số lượng chi nhánh" />' +
            '<button type="button" class="sp-lic-step-btn" data-lic-branch-count-step="1" aria-label="Tăng số chi nhánh">+</button>' +
          '</div>' +
          '<button type="button" class="sp-btn sp-btn-sm sp-btn-primary" data-lic-action="add-branch">+ Thêm chi nhánh</button>' +
          '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lic-action="apply-even-users" ' +
          'title="Chia đều tổng Users hiện tại cho HO và các chi nhánh">Chia đều User</button>' +
          '<span class="sp-lic-sites-hint">Tổng Users toàn hệ thống tự động cộng dồn từ HO + các chi nhánh</span>' +
        '</div>' +
        '<div data-lic-slot="step1-branch-list">' + buildStep1BranchListHtml(state, calc) + '</div>';
    }

    return (
      '<section class="sp-lic-step-card" data-lic-step="1" aria-label="Bước 1: Nhập quy mô hệ thống và Địa điểm">' +
        '<div class="sp-lic-step-header">' +
          '<div class="sp-lic-step-title-wrap">' +
            '<span class="sp-lic-step-badge">Bước 1</span>' +
            '<div>' +
              '<h2>Nhập quy mô hệ thống &amp; Địa điểm</h2>' +
              '<p>Điền số lượng Người dùng (Users), Máy chủ (Servers), thời hạn thuê bao và chọn 1 trụ sở hoặc nhiều chi nhánh.</p>' +
            '</div>' +
          '</div>' +
          '<div class="sp-lic-presets">' +
            '<span class="sp-lic-presets-label">Theo quy mô:</span>' +
            presetBtns +
          '</div>' +
        '</div>' +
        buildIndustryPresetsSectionHtml(state) +
        '<div class="sp-lic-step1-grid">' +
          '<div class="sp-lic-scale-card">' +
            '<div class="sp-lic-scale-label">Người dùng (Users)</div>' +
            '<div class="sp-lic-scale-sub">Máy trạm / Laptop / Nhân sự</div>' +
            '<div class="sp-lic-users-slot" data-lic-slot="users-control">' + buildUsersControlHtml(calc) + '</div>' +
          '</div>' +
          '<div class="sp-lic-scale-card">' +
            '<div class="sp-lic-scale-label">Máy chủ (Servers)</div>' +
            '<div class="sp-lic-scale-sub">Windows / Linux Server</div>' +
            '<div class="sp-lic-scale-stepper">' +
              '<button type="button" class="sp-lic-step-btn is-scale" data-lic-scale-step="servers:-1" aria-label="Giảm 1 Server">−</button>' +
              '<input type="number" class="sp-lic-num-input is-scale" data-lic-input="servers" min="0" max="1000000" step="1" ' +
              'value="' + escapeHtml(calc.servers) + '" aria-label="Số lượng Servers" />' +
              '<button type="button" class="sp-lic-step-btn is-scale" data-lic-scale-step="servers:1" aria-label="Tăng 1 Server">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="sp-lic-scale-card is-term-card">' +
            '<div class="sp-lic-scale-label">Thời hạn thuê bao</div>' +
            '<div class="sp-lic-scale-sub">Chuẩn báo giá Sophos (12 / 24 / 36 MOS)</div>' +
            '<div class="sp-lic-seg-group is-term" role="group" aria-label="Thời hạn thuê bao">' + termPills + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="sp-lic-step1-sites">' +
          '<div class="sp-lic-sites-head">' +
            '<span class="sp-lic-control-label">Địa điểm triển khai</span>' +
            '<div class="sp-lic-seg-group sp-lic-site-mode-group" role="group" aria-label="Chế độ địa điểm">' +
              '<button type="button" class="sp-lic-seg-btn' + (!calc.multiSite ? ' is-active' : '') + '" ' +
              'data-lic-multisite="single" aria-pressed="' + (!calc.multiSite ? 'true' : 'false') + '">Chỉ 1 Trụ sở chính (HO)</button>' +
              '<button type="button" class="sp-lic-seg-btn' + (calc.multiSite ? ' is-active' : '') + '" ' +
              'data-lic-multisite="multi" aria-pressed="' + (calc.multiSite ? 'true' : 'false') + '">Nhiều chi nhánh (HO + Chi nhánh)</button>' +
            '</div>' +
          '</div>' +
          sitesBody +
        '</div>' +
      '</section>'
    );
  }

  function buildFwSizingSummaryHtml(calc) {
    var fw = calc.firewall;
    var fwItem = calc.itemsById && calc.itemsById['sophos-firewall'];
    var fwRows = fw.enabled && fwItem ? buildProductBomRows(fwItem, calc) : [];
    var chipsHtml = '';
    var i;

    for (i = 0; i < fw.sites.length; i++) {
      var site = fw.sites[i];
      var chipSiteName = site.isHo ? 'HO' : site.name;
      chipsHtml +=
        '<span class="sp-lic-fw-chip' + (site.isHo ? ' is-ho' : '') + '">' +
          '<strong>' + escapeHtml(chipSiteName) + ':</strong> ' +
          escapeHtml(site.model) + ' · ' + formatNumber(site.users) + ' Users' +
          (site.ha !== 'single' ? (' · ' + escapeHtml(site.haLabel)) : '') +
          (site.isManualModel ? ' <em>(Chọn tay)</em>' : '') +
        '</span>';
    }

    var previewHtml = '';
    if (fw.enabled && fwRows.length > 0) {
      var pLines = '';
      for (i = 0; i < fwRows.length; i++) {
        pLines +=
          '<li>' +
            '<span class="sp-lic-fw-bom-tag is-' + escapeHtml(fwRows[i].kind) + '">' + escapeHtml(fwRows[i].termLabel) + '</span>' +
            '<code>' + escapeHtml(fwRows[i].quoteLine) + '</code>' +
          '</li>';
      }
      previewHtml =
        '<div class="sp-lic-fw-bom-preview">' +
          '<div class="sp-lic-fw-bom-title">Xem trước BOM Firewall (dán báo giá trực tiếp):</div>' +
          '<ul>' + pLines + '</ul>' +
        '</div>';
    } else if (!fw.enabled) {
      previewHtml =
        '<div class="sp-lic-fw-bom-preview is-disabled">Sophos Firewall chưa được chọn. Bấm <strong>"+ Chọn Firewall"</strong> ở góc trên nếu cần đưa thiết bị XGS vào BOM.</div>';
    }

    var fwSizingNote = (fw.sizingLabel && fw.sizingLabel !== fw.pkgLabel)
      ? (' · Chuẩn sizing ' + escapeHtml(fw.sizingLabel))
      : '';
    return (
      '<div class="sp-lic-fw-totals-bar">' +
        '<div class="sp-lic-fw-total-users">' +
          'Quy mô Firewall: <strong>' + fw.sites.length + ' điểm</strong> · ' +
          '<span class="sp-lic-muted">' + escapeHtml(fw.pkgLabel) + fwSizingNote + '</span>' +
        '</div>' +
        '<div class="sp-lic-fw-total-hw">' +
          (fw.enabled
            ? ('Tổng: <strong>' + escapeHtml(formatFwMetrics(fw.totalHw, fw.totalLic, fw.totalEnhancedPlus)) + '</strong>')
            : 'Chưa chọn Firewall') +
        '</div>' +
      '</div>' +
      '<div class="sp-lic-fw-chips">' + chipsHtml + '</div>' +
      previewHtml
    );
  }

  function clampNum(val, min, max, fallback) {
    if (val === null || val === undefined || typeof val === 'boolean') return fallback;
    var num = typeof val === 'number' ? val : Number(String(val).trim());
    if (!isFinite(num)) return fallback;
    if (num < min) return min;
    if (num > max) return max;
    return Math.round(num * 10) / 10;
  }

  function formatThroughput(mbps) {
    var v = Number(mbps) || 0;
    if (v >= 1000) {
      var g = v / 1000;
      var dec = (v % 1000 === 0) ? 0 : (v % 100 === 0 ? 1 : 2);
      return g.toFixed(dec) + ' Gbps';
    }
    return formatNumber(Math.round(v)) + ' Mbps';
  }

  function resolveBwActiveSite(calc, bw) {
    var sites = (calc && calc.firewall && Array.isArray(calc.firewall.sites)) ? calc.firewall.sites : [];
    var targetId = bw && bw.siteId ? bw.siteId : 'ho';
    for (var i = 0; i < sites.length; i++) {
      if (sites[i] && sites[i].id === targetId) return sites[i];
    }
    return (calc && calc.firewall && calc.firewall.ho) ? calc.firewall.ho : (sites[0] || null);
  }

  function evaluateFirewallBandwidth(calc, bwOverride) {
    var data = getData();
    var tiers = Array.isArray(data.XGS_TIERS) ? data.XGS_TIERS : [];
    var tiersByModel = data.XGS_TIERS_BY_MODEL || {};
    var bw = bwOverride || runtime.bwCheck;
    var site = resolveBwActiveSite(calc, bw);
    if (!site) return null;

    var tierObj = tiersByModel[site.model] || tiers[0] || null;
    var perf = (tierObj && tierObj.perf) || { fwMbps: 15500, threatMbps: 3250, tlsMbps: 1100, vpnMbps: 13000, arch: '' };
    var mode = bw.mode === 'wan' ? 'wan' : 'per-user';
    var mbpsPerUser = clampNum(bw.mbpsPerUser, 0.5, 500, 5);
    var concurrencyPct = clampInt(bw.concurrencyPct, 10, 100, 60);
    var headroomPct = clampInt(bw.headroomPct, 0, 100, 30);
    var wanMbps = clampInt(bw.wanMbps, 10, 200000, 500);
    var interVlanMbps = clampInt(bw.interVlanMbps, 0, 200000, 0);
    var tlsActive = bw.tlsTouched ? Boolean(bw.tlsInspect) : Boolean(calc && calc.firewall && calc.firewall.pkg !== 'standard');

    var peakMbps = 0;
    var formulaText = '';
    if (mode === 'per-user') {
      var factor = 1 + headroomPct / 100;
      peakMbps = Math.max(1, Math.round(site.users * mbpsPerUser * (concurrencyPct / 100) * factor));
      formulaText = formatNumber(site.users) + ' Users × ' + mbpsPerUser + ' Mbps × ' + concurrencyPct + '%' +
        (headroomPct > 0 ? (' × ' + factor.toFixed(1) + ' dự phòng') : '') + ' = ' + formatThroughput(peakMbps);
    } else {
      peakMbps = Math.max(1, Math.round(wanMbps + interVlanMbps));
      formulaText = formatThroughput(wanMbps) + ' WAN' +
        (interVlanMbps > 0 ? (' + ' + formatThroughput(interVlanMbps) + ' Inter-VLAN') : '') +
        ' = ' + formatThroughput(peakMbps);
    }

    var tlsDemandMbps = tlsActive ? Math.round(peakMbps * 0.8) : 0;
    var derateFactor = 0.65;
    var safeThreatMbps = Math.max(1, Math.round(perf.threatMbps * derateFactor));
    var safeTlsMbps = Math.max(1, Math.round(perf.tlsMbps * derateFactor));
    var threatPct = Math.round((peakMbps / safeThreatMbps) * 100);
    var tlsPct = tlsActive ? Math.round((tlsDemandMbps / safeTlsMbps) * 100) : 0;
    var maxLoadPct = Math.max(threatPct, tlsPct);

    var status = 'ok';
    var statusLabel = 'Đáp ứng tốt (dư tải)';
    if (maxLoadPct > 100) {
      status = 'over';
      statusLabel = 'Vượt ngưỡng an toàn thực tế';
    } else if (maxLoadPct > 70) {
      status = 'warn';
      statusLabel = 'Gần ngưỡng tải — cân nhắc nâng 1 bậc';
    }

    // Find smallest model in XGS_TIERS meeting real-world safe capacity (prefer <= 80% load; avoid fanless XGS 88/108 for larger offices)
    var suggestedTier = null;
    var fallbackTier = null;
    var tIdx;
    for (tIdx = 0; tIdx < tiers.length; tIdx++) {
      var cand = tiers[tIdx];
      if (!cand || !cand.perf) continue;
      if (cand.model === 'XGS 88' && site.users > 20) continue;
      if (cand.model === 'XGS 108' && site.users > 35) continue;
      var cSafeThreat = Math.max(1, Math.round(cand.perf.threatMbps * derateFactor));
      var cSafeTls = Math.max(1, Math.round(cand.perf.tlsMbps * derateFactor));
      var cMaxPct = Math.max(
        Math.round((peakMbps / cSafeThreat) * 100),
        tlsActive ? Math.round((tlsDemandMbps / cSafeTls) * 100) : 0
      );
      if (!fallbackTier && cMaxPct <= 100) fallbackTier = cand;
      if (!suggestedTier && cMaxPct <= 80) {
        suggestedTier = cand;
        break;
      }
    }
    if (!suggestedTier) suggestedTier = fallbackTier || tiers[tiers.length - 1] || tierObj;

    // Build 4-model nearby comparison strip centered around user-recommended & current model
    var recObj = tiersByModel[site.recommendedModel] || tierObj;
    var anchorIdx = recObj && typeof recObj.index === 'number' ? recObj.index : 0;
    var startIdx = Math.max(0, anchorIdx - 2);
    var endIdx = Math.min(tiers.length - 1, startIdx + 3);
    if (endIdx - startIdx < 3) startIdx = Math.max(0, endIdx - 3);
    var compareTiers = [];
    var seenModels = {};
    for (tIdx = startIdx; tIdx <= endIdx; tIdx++) {
      if (tiers[tIdx] && !seenModels[tiers[tIdx].model]) {
        compareTiers.push(tiers[tIdx]);
        seenModels[tiers[tIdx].model] = true;
      }
    }
    if (tierObj && !seenModels[tierObj.model]) {
      compareTiers.unshift(tierObj);
      seenModels[tierObj.model] = true;
    }
    if (suggestedTier && !seenModels[suggestedTier.model]) {
      compareTiers.push(suggestedTier);
      seenModels[suggestedTier.model] = true;
    }

    var compareItems = compareTiers.map(function (ct) {
      var cp = ct.perf || perf;
      var sTh = Math.max(1, Math.round(cp.threatMbps * derateFactor));
      var sTl = Math.max(1, Math.round(cp.tlsMbps * derateFactor));
      var load = Math.max(
        Math.round((peakMbps / sTh) * 100),
        tlsActive ? Math.round((tlsDemandMbps / sTl) * 100) : 0
      );
      return {
        model: ct.model,
        loadPct: load,
        status: load > 100 ? 'over' : (load > 70 ? 'warn' : 'ok'),
        isCurrent: ct.model === site.model,
        isUserRec: ct.model === site.recommendedModel,
        isBwSuggested: suggestedTier && ct.model === suggestedTier.model
      };
    });

    var proofText =
      '[Kiểm chứng Sizing Sophos Firewall — ' + site.name + ']\n' +
      '• Quy mô & băng thông tính toán: ' + formulaText +
      (tlsActive ? (' (lưu lượng HTTPS/TLS ~80%: ' + formatThroughput(tlsDemandMbps) + ')') : ' (chưa bật giải mã TLS sâu)') + '.\n' +
      '• Thiết bị đang chọn: Sophos ' + site.model + (perf.arch ? (' (' + perf.arch + ')') : '') + ' — không giới hạn số lượng User.\n' +
      '• Đối chiếu thông số (tự khấu hao 35% từ Datasheet về ngưỡng an toàn thực tế 65%):\n' +
      '  - Threat Protection: ' + formatThroughput(peakMbps) + ' / ' + formatThroughput(safeThreatMbps) + ' an toàn (Datasheet ' + formatThroughput(perf.threatMbps) + ') -> ~' + threatPct + '% tải.\n' +
      (tlsActive
        ? ('  - Xstream SSL/TLS Inspection: ' + formatThroughput(tlsDemandMbps) + ' / ' + formatThroughput(safeTlsMbps) + ' an toàn (Datasheet ' + formatThroughput(perf.tlsMbps) + ') -> ~' + tlsPct + '% tải.\n')
        : '') +
      '• Kết luận: ' + site.model + ' — ' + statusLabel +
      (site.isUndersized && status === 'ok'
        ? ' (đáp ứng tốt về băng thông cho ' + formatNumber(site.users) + ' Users; cần xác nhận thêm nhu cầu cổng 10GE/PoE, WAF/Email và kế hoạch mở rộng 3 năm).'
        : '.');

    return {
      site: site,
      tierObj: tierObj,
      perf: perf,
      mode: mode,
      mbpsPerUser: mbpsPerUser,
      concurrencyPct: concurrencyPct,
      headroomPct: headroomPct,
      wanMbps: wanMbps,
      interVlanMbps: interVlanMbps,
      tlsActive: tlsActive,
      peakMbps: peakMbps,
      tlsDemandMbps: tlsDemandMbps,
      formulaText: formulaText,
      safeThreatMbps: safeThreatMbps,
      safeTlsMbps: safeTlsMbps,
      threatPct: threatPct,
      tlsPct: tlsPct,
      maxLoadPct: maxLoadPct,
      status: status,
      statusLabel: statusLabel,
      suggestedModel: suggestedTier ? suggestedTier.model : site.model,
      compareItems: compareItems,
      proofText: proofText
    };
  }

  function buildFwBwResultHtml(calc) {
    var ev = evaluateFirewallBandwidth(calc, runtime.bwCheck);
    if (!ev) return '';
    var barThWidth = Math.min(100, Math.max(2, ev.threatPct));
    var barThCls = ev.threatPct > 100 ? 'is-over' : (ev.threatPct > 70 ? 'is-warn' : 'is-ok');
    var barTlsWidth = Math.min(100, Math.max(2, ev.tlsPct));
    var barTlsCls = ev.tlsPct > 100 ? 'is-over' : (ev.tlsPct > 70 ? 'is-warn' : 'is-ok');

    var compareHtml = ev.compareItems.map(function (ci) {
      var cls = 'sp-lic-bw-model-chip is-' + ci.status + (ci.isCurrent ? ' is-current' : '');
      return (
        '<button type="button" class="' + cls + '" data-lic-bw-apply-model="' + escapeHtml(ci.model) + '" ' +
        'title="Nhấn để chọn ' + escapeHtml(ci.model) + ' vào BOM cho ' + escapeHtml(ev.site.name) + '">' +
          '<strong>' + escapeHtml(ci.model) + (ci.isUserRec ? ' ★' : '') + '</strong>' +
          '<span>' + ci.loadPct + '% tải</span>' +
        '</button>'
      );
    }).join('');

    var statusIcon = ev.status === 'ok' ? '&#10003;' : (ev.status === 'warn' ? '&#9888;' : '&#10005;');
    var downgradeNoteHtml = (ev.site.isUndersized && ev.status === 'ok')
      ? '<div class="sp-lic-bw-guardnote"><strong>Lưu ý khi hạ thấp hơn chuẩn User (' + escapeHtml(ev.site.recommendedModel) + '):</strong> Băng thông của ' + escapeHtml(ev.site.model) + ' đạt ngưỡng an toàn — hãy rà thêm 3 điểm: cổng 10GE/PoE, nhu cầu bật WAF/Email trên Firewall và mức tăng nhân sự 2–3 năm tới.</div>'
      : '';

    var applySuggestedBtn = (ev.suggestedModel && ev.suggestedModel !== ev.site.model)
      ? '<button type="button" class="sp-lic-bw-apply-btn" data-lic-bw-apply-model="' + escapeHtml(ev.suggestedModel) + '">Áp dụng ' + escapeHtml(ev.suggestedModel) + ' vào BOM</button>'
      : '';

    return (
      '<div class="sp-lic-bw-formula">' +
        '<span class="sp-lic-bw-formula-k">Nhu cầu tính toán:</span> ' +
        '<strong>' + escapeHtml(ev.formulaText) + '</strong>' +
        (ev.tlsActive ? (' <span class="sp-lic-muted">(HTTPS/TLS ~80%: ' + escapeHtml(formatThroughput(ev.tlsDemandMbps)) + ')</span>') : '') +
      '</div>' +
      '<div class="sp-lic-bw-verdict is-' + ev.status + '">' +
        '<div class="sp-lic-bw-verdict-main">' +
          '<span class="sp-lic-bw-verdict-badge">' + statusIcon + ' ' + escapeHtml(ev.site.model) + ': ' + escapeHtml(ev.statusLabel) + '</span>' +
          '<span class="sp-lic-bw-arch">' + escapeHtml(ev.perf.arch || '') + '</span>' +
        '</div>' +
        '<div class="sp-lic-bw-verdict-actions">' +
          applySuggestedBtn +
          '<button type="button" class="sp-lic-bw-copy-btn" data-lic-bw-copy="1">Sao chép dẫn chứng</button>' +
        '</div>' +
      '</div>' +
      '<div class="sp-lic-bw-bars">' +
        '<div class="sp-lic-bw-bar-row">' +
          '<div class="sp-lic-bw-bar-head">' +
            '<span>Threat Protection <small>(Datasheet ' + escapeHtml(formatThroughput(ev.perf.threatMbps)) + ' · An toàn 65%: ' + escapeHtml(formatThroughput(ev.safeThreatMbps)) + ')</small></span>' +
            '<strong class="is-' + barThCls.slice(3) + '">' + ev.threatPct + '%</strong>' +
          '</div>' +
          '<div class="sp-lic-bw-track"><div class="sp-lic-bw-fill ' + barThCls + '" style="width:' + barThWidth + '%"></div></div>' +
        '</div>' +
        (ev.tlsActive
          ? (
              '<div class="sp-lic-bw-bar-row">' +
                '<div class="sp-lic-bw-bar-head">' +
                  '<span>Xstream SSL/TLS Inspection <small>(Datasheet ' + escapeHtml(formatThroughput(ev.perf.tlsMbps)) + ' · An toàn 65%: ' + escapeHtml(formatThroughput(ev.safeTlsMbps)) + ')</small></span>' +
                  '<strong class="is-' + barTlsCls.slice(3) + '">' + ev.tlsPct + '%</strong>' +
                '</div>' +
                '<div class="sp-lic-bw-track"><div class="sp-lic-bw-fill ' + barTlsCls + '" style="width:' + barTlsWidth + '%"></div></div>' +
              '</div>'
            )
          : (
              '<div class="sp-lic-bw-tls-off">Chưa bật kiểm tra sâu HTTPS/TLS 1.3 (Datasheet TLS tối đa: ' + escapeHtml(formatThroughput(ev.perf.tlsMbps)) + ').</div>'
            )) +
      '</div>' +
      '<div class="sp-lic-bw-compare-row">' +
        '<span class="sp-lic-bw-compare-lbl">Thử so &amp; chọn nhanh model:</span>' +
        '<div class="sp-lic-bw-compare-chips">' + compareHtml + '</div>' +
      '</div>' +
      downgradeNoteHtml
    );
  }

  function buildFwBandwidthCheckHtml(calc) {
    var bw = runtime.bwCheck;
    var ev = evaluateFirewallBandwidth(calc, bw);
    if (!ev) return '';
    var sites = (calc && calc.firewall && Array.isArray(calc.firewall.sites)) ? calc.firewall.sites : [];

    var quickSpecPill =
      '<span class="sp-lic-bw-spec-pill">' +
        escapeHtml(ev.site.model) + ' · Threat ' + escapeHtml(formatThroughput(ev.perf.threatMbps)) +
        ' · TLS ' + escapeHtml(formatThroughput(ev.perf.tlsMbps)) +
      '</span>';

    var toggleBarHtml =
      '<div class="sp-lic-bw-toggle-bar">' +
        '<button type="button" class="sp-lic-bw-toggle-btn' + (bw.open ? ' is-open' : '') + '" data-lic-bw-toggle="1" aria-expanded="' + (bw.open ? 'true' : 'false') + '">' +
          '<span class="sp-lic-bw-toggle-icon">' + renderLicIcon('chart', 14) + '</span>' +
          '<span>Kiểm chứng Sizing theo Băng thông (WAN / Mbps)</span>' +
          '<span class="sp-lic-bw-chevron" aria-hidden="true">' + (bw.open ? '&#9652;' : '&#9662;') + '</span>' +
        '</button>' +
        quickSpecPill +
      '</div>';

    if (!bw.open) {
      return toggleBarHtml;
    }

    var siteSelectHtml = '';
    if (sites.length > 1) {
      var sOpts = '';
      for (var si = 0; si < sites.length; si++) {
        var st = sites[si];
        sOpts += '<option value="' + escapeHtml(st.id) + '"' + (st.id === ev.site.id ? ' selected' : '') + '>' +
          escapeHtml(st.name) + ' (' + formatNumber(st.users) + 'U · ' + escapeHtml(st.model) + ')</option>';
      }
      siteSelectHtml =
        '<div class="sp-lic-bw-field">' +
          '<span class="sp-lic-bw-lbl">Điểm kiểm chứng</span>' +
          '<select class="sp-lic-model-select is-sm" data-lic-bw-site="1" aria-label="Chọn site kiểm chứng băng thông">' + sOpts + '</select>' +
        '</div>';
    }

    var modeInputsHtml = '';
    if (ev.mode === 'per-user') {
      var perUserPresets = [
        { v: 2, lbl: 'Nhẹ (2M)' },
        { v: 5, lbl: 'Chuẩn (5M)' },
        { v: 10, lbl: 'Nặng (10M)' }
      ];
      var concPresets = [40, 60, 100];
      modeInputsHtml =
        '<div class="sp-lic-bw-inputs-row">' +
          '<div class="sp-lic-bw-field">' +
            '<span class="sp-lic-bw-lbl">Băng thông / User (Mbps)</span>' +
            '<div class="sp-lic-bw-inline-ctl">' +
              '<input type="number" class="sp-lic-num-input is-bw" data-lic-bw-input="mbpsPerUser" min="0.5" max="500" step="0.5" value="' + escapeHtml(ev.mbpsPerUser) + '" aria-label="Mbps mỗi User" />' +
              '<div class="sp-lic-bw-presets">' +
                perUserPresets.map(function (p) {
                  return '<button type="button" class="sp-lic-bw-preset' + (ev.mbpsPerUser === p.v ? ' is-active' : '') + '" data-lic-bw-preset-user="' + p.v + '">' + p.lbl + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="sp-lic-bw-field">' +
            '<span class="sp-lic-bw-lbl">Hệ số đồng thời</span>' +
            '<div class="sp-lic-bw-presets">' +
              concPresets.map(function (c) {
                return '<button type="button" class="sp-lic-bw-preset' + (ev.concurrencyPct === c ? ' is-active' : '') + '" data-lic-bw-conc="' + c + '">' + c + '%</button>';
              }).join('') +
              '<button type="button" class="sp-lic-bw-preset' + (ev.headroomPct > 0 ? ' is-active' : '') + '" data-lic-bw-headroom="1" title="Bật/tắt hệ số dự phòng tăng trưởng 3 năm (+30%)">Dự phòng +30%</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else {
      var wanPresets = [300, 500, 1000, 2000, 5000, 10000];
      modeInputsHtml =
        '<div class="sp-lic-bw-inputs-row">' +
          '<div class="sp-lic-bw-field">' +
            '<span class="sp-lic-bw-lbl">Tổng băng thông WAN ISP (Mbps)</span>' +
            '<div class="sp-lic-bw-inline-ctl">' +
              '<input type="number" class="sp-lic-num-input is-bw" data-lic-bw-input="wanMbps" min="10" max="200000" step="50" value="' + escapeHtml(ev.wanMbps) + '" aria-label="Tổng WAN Mbps" />' +
              '<div class="sp-lic-bw-presets">' +
                wanPresets.map(function (w) {
                  var wLbl = w >= 1000 ? (w / 1000) + 'G' : w + 'M';
                  return '<button type="button" class="sp-lic-bw-preset' + (ev.wanMbps === w ? ' is-active' : '') + '" data-lic-bw-preset-wan="' + w + '">' + wLbl + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="sp-lic-bw-field">' +
            '<span class="sp-lic-bw-lbl">+ Lưu lượng Inter-VLAN qua FW (Mbps)</span>' +
            '<input type="number" class="sp-lic-num-input is-bw" data-lic-bw-input="interVlanMbps" min="0" max="200000" step="50" value="' + escapeHtml(ev.interVlanMbps) + '" aria-label="Inter-VLAN Mbps" />' +
          '</div>' +
        '</div>';
    }

    return (
      toggleBarHtml +
      '<div class="sp-lic-bw-panel">' +
        '<div class="sp-lic-bw-toolbar">' +
          '<div class="sp-lic-seg-group is-sm" role="group" aria-label="Cách tính băng thông">' +
            '<button type="button" class="sp-lic-seg-btn' + (ev.mode === 'per-user' ? ' is-active' : '') + '" data-lic-bw-mode="per-user">Theo User × Mbps</button>' +
            '<button type="button" class="sp-lic-seg-btn' + (ev.mode === 'wan' ? ' is-active' : '') + '" data-lic-bw-mode="wan">Theo tổng WAN (ISP)</button>' +
          '</div>' +
          siteSelectHtml +
          '<button type="button" class="sp-lic-bw-tls-toggle' + (ev.tlsActive ? ' is-active' : '') + '" data-lic-bw-tls="1" aria-pressed="' + (ev.tlsActive ? 'true' : 'false') + '">' +
            (ev.tlsActive ? '&#10003; ' : '') + 'Giải mã HTTPS / TLS 1.3 (~80%)' +
          '</button>' +
        '</div>' +
        modeInputsHtml +
        '<div class="sp-lic-bw-result" data-lic-slot="fw-bw-result">' +
          buildFwBwResultHtml(calc) +
        '</div>' +
      '</div>'
    );
  }

  function buildFirewallCardHtml(state, calc) {
    var data = getData();
    var pkgs = Array.isArray(data.FIREWALL_PACKAGES) ? data.FIREWALL_PACKAGES : [];
    var fw = calc.firewall;
    var i;

    var pkgBtns = '';
    for (i = 0; i < pkgs.length; i++) {
      var pkg = pkgs[i];
      var actPkg = fw.pkg === pkg.id;
      pkgBtns +=
        '<button type="button" class="sp-lic-seg-btn' + (actPkg ? ' is-active' : '') + '" ' +
        'data-lic-fw-pkg="' + escapeHtml(pkg.id) + '" aria-pressed="' + (actPkg ? 'true' : 'false') + '" ' +
        'title="' + escapeHtml(pkg.summary) + '">' +
        escapeHtml(pkg.label) +
        '</button>';
    }

    var modelPickerBlockHtml = '';
    if (!calc.multiSite) {
      modelPickerBlockHtml =
        '<div class="sp-lic-fw-control-block">' +
          '<span class="sp-lic-control-label">Dòng thiết bị XGS (HO)</span>' +
          '<div class="sp-lic-fw-model-row" data-lic-slot="fw-model-ho">' +
            buildHoModelSelectBlockHtml(calc) +
          '</div>' +
        '</div>';
    } else {
      modelPickerBlockHtml =
        '<div class="sp-lic-fw-control-block">' +
          '<span class="sp-lic-control-label">Dòng thiết bị XGS (Multi-Site)</span>' +
          '<div class="sp-lic-fw-multisite-note">Tự động theo từng site hoặc chọn tay trực tiếp trên từng dòng ở Bước 1</div>' +
        '</div>';
    }

    var haSectionHtml = '';
    if (!calc.multiSite) {
      haSectionHtml =
        '<div class="sp-lic-fw-control-block">' +
          '<span class="sp-lic-control-label">Chế độ HA tại Trụ sở chính (HO)</span>' +
          buildHaButtonsHtml('data-lic-ho-ha', '', fw.ho.ha) +
        '</div>';
    } else {
      haSectionHtml =
        '<div class="sp-lic-fw-control-block">' +
          '<span class="sp-lic-control-label">Phân bổ Multi-Site</span>' +
          '<div class="sp-lic-fw-multisite-note">Đang bật HO + ' + fw.branches.length + ' chi nhánh (chỉnh User, Model XGS &amp; HA từng site ở Bước 1)</div>' +
        '</div>';
    }

    var addonsList = Array.isArray(data.FIREWALL_ADDONS) ? data.FIREWALL_ADDONS : [];
    var addonBtns = '';
    for (i = 0; i < addonsList.length; i++) {
      var addon = addonsList[i];
      var actAddon = Boolean(fw.addons && fw.addons[addon.id]);
      addonBtns +=
        '<button type="button" class="sp-lic-addon-pill' + (actAddon ? ' is-active' : '') + '" ' +
        'data-lic-fw-addon="' + escapeHtml(addon.id) + '" aria-pressed="' + (actAddon ? 'true' : 'false') + '" ' +
        'title="' + escapeHtml(addon.summary) + '">' +
          '<span class="sp-lic-addon-check">' + (actAddon ? '&#10003;' : '+') + '</span>' +
          '<span class="sp-lic-addon-body">' +
            '<strong>' + escapeHtml(addon.label) + '</strong>' +
            '<small>' + escapeHtml(addon.summary) + '</small>' +
          '</span>' +
        '</button>';
    }
    var addonsBarHtml = addonsList.length > 0
      ? (
          '<div class="sp-lic-fw-addons-bar">' +
            '<span class="sp-lic-control-label">Tùy chọn mua thêm (Firewall Add-ons)</span>' +
            '<div class="sp-lic-fw-addons-list">' + addonBtns + '</div>' +
          '</div>'
        )
      : '';

    return (
      '<section class="sp-lic-fw-card' + (fw.enabled ? ' is-selected' : ' is-disabled') + '" aria-label="Cấu hình Sophos Firewall XGS">' +
        '<div class="sp-lic-fw-header">' +
          '<div class="sp-lic-fw-title-wrap">' +
            '<span class="sp-lic-medallion is-network">' + renderLicIcon('firewall', 20) + '</span>' +
            '<div>' +
              '<div class="sp-lic-fw-title-row">' +
                '<h3>Sophos Firewall XGS</h3>' +
                '<span class="sp-lic-badge sp-lic-badge--hardware">Appliance + Protection</span>' +
              '</div>' +
              '<p class="sp-lic-fw-sub">Tiêu chuẩn dây nguồn <strong>EU/UK power cord</strong> · HA Active-Passive của Standard/Xstream tự động kèm <strong>+1 Enhanced to Enhanced Plus Support Upgrade</strong> (gói Xstream Plus đã gồm sẵn).</p>' +
            '</div>' +
          '</div>' +
          '<div class="sp-lic-fw-header-actions">' +
            '<button type="button" class="sp-lic-info-btn" data-lic-open-product="sophos-firewall">Chi tiết</button>' +
            '<button type="button" class="sp-lic-card-toggle' + (fw.enabled ? ' is-selected' : '') + '" ' +
            'data-lic-product="sophos-firewall" aria-pressed="' + (fw.enabled ? 'true' : 'false') + '">' +
            (fw.enabled ? 'Đã chọn' : '+ Chọn Firewall') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="sp-lic-fw-controls">' +
          '<div class="sp-lic-fw-control-block">' +
            '<span class="sp-lic-control-label">Gói bảo vệ Firewall</span>' +
            '<div class="sp-lic-seg-group">' + pkgBtns + '</div>' +
          '</div>' +
          modelPickerBlockHtml +
          haSectionHtml +
        '</div>' +
        addonsBarHtml +
        '<div class="sp-lic-fw-sizing-slot" data-lic-slot="fw-sizing">' +
          buildFwSizingSummaryHtml(calc) +
        '</div>' +
        '<div class="sp-lic-bw-slot" data-lic-slot="fw-bandwidth">' +
          buildFwBandwidthCheckHtml(calc) +
        '</div>' +
      '</section>'
    );
  }

  function buildSubOptionControlsHtml(item, state) {
    var data = getData();
    var subMeta = data.SUB_OPTIONS || {};
    var i;
    var html = '';

    if (item.id === 'sophos-mdr') {
      var mdrOpts = subMeta.mdrTier || [];
      html += '<div class="sp-lic-subopt-row"><span class="sp-lic-subopt-label">Gói dịch vụ:</span><div class="sp-lic-seg-group is-sm">';
      for (i = 0; i < mdrOpts.length; i++) {
        var mo = mdrOpts[i];
        var mAct = state.subOptions.mdrTier === mo.id;
        html +=
          '<button type="button" class="sp-lic-seg-btn' + (mAct ? ' is-active' : '') + '" ' +
          'data-lic-opt-mdr="' + escapeHtml(mo.id) + '" aria-pressed="' + (mAct ? 'true' : 'false') + '">' +
          escapeHtml(mo.shortLabel) +
          '</button>';
      }
      html += '</div></div>';
    } else if (item.id === 'sophos-email') {
      var emailOpts = subMeta.emailTier || [];
      html += '<div class="sp-lic-subopt-row"><span class="sp-lic-subopt-label">Phiên bản:</span><div class="sp-lic-seg-group is-sm">';
      for (i = 0; i < emailOpts.length; i++) {
        var eo = emailOpts[i];
        var eAct = state.subOptions.emailTier === eo.id;
        html +=
          '<button type="button" class="sp-lic-seg-btn' + (eAct ? ' is-active' : '') + '" ' +
          'data-lic-opt-email="' + escapeHtml(eo.id) + '" aria-pressed="' + (eAct ? 'true' : 'false') + '">' +
          escapeHtml(eo.shortLabel) +
          '</button>';
      }
      html += '</div></div>';
    } else if (item.id === 'sophos-mobile') {
      var mobOpts = subMeta.mobileTier || [];
      html += '<div class="sp-lic-subopt-row"><span class="sp-lic-subopt-label">Phân hệ:</span><div class="sp-lic-seg-group is-sm">';
      for (i = 0; i < mobOpts.length; i++) {
        var mbo = mobOpts[i];
        var mbAct = state.subOptions.mobileTier === mbo.id;
        html +=
          '<button type="button" class="sp-lic-seg-btn' + (mbAct ? ' is-active' : '') + '" ' +
          'data-lic-opt-mobile="' + escapeHtml(mbo.id) + '" aria-pressed="' + (mbAct ? 'true' : 'false') + '">' +
          escapeHtml(mbo.shortLabel) +
          '</button>';
      }
      html += '</div></div>';
    } else if (item.id === 'sophos-next-gen-siem') {
      var retOpts = subMeta.siemRetention || [];
      html += '<div class="sp-lic-subopt-row"><span class="sp-lic-subopt-label">Lưu trữ log:</span><div class="sp-lic-seg-group is-sm">';
      for (i = 0; i < retOpts.length; i++) {
        var ro = retOpts[i];
        var rAct = state.subOptions.siemRetention === ro.id;
        html +=
          '<button type="button" class="sp-lic-seg-btn' + (rAct ? ' is-active' : '') + '" ' +
          'data-lic-siem-pill="' + escapeHtml(ro.id) + '" aria-pressed="' + (rAct ? 'true' : 'false') + '">' +
          escapeHtml(ro.shortLabel) +
          '</button>';
      }
      html += '</div></div>';
    } else if (item.id === 'sophos-ndr') {
      var ndrOpts = subMeta.ndrSensor || [];
      var curNdrSensor = (state.subOptions && state.subOptions.ndrSensor) || 'vm';
      var isNdrHw = curNdrSensor === 'ndr-5500-copper' || curNdrSensor === 'ndr-5500-fiber';
      var curNdrQty = clampInt(state.subOptions && state.subOptions.ndrHwQty, 1, 100, 1);
      var curNdrIds = isNdrHw && Boolean(state.subOptions && state.subOptions.ndrIdsIps);

      html += '<div class="sp-lic-subopt-stack">';
      html += '<div class="sp-lic-subopt-row"><span class="sp-lic-subopt-label">Cảm biến:</span><div class="sp-lic-seg-group is-sm">';
      for (i = 0; i < ndrOpts.length; i++) {
        var no = ndrOpts[i];
        var nAct = curNdrSensor === no.id;
        html +=
          '<button type="button" class="sp-lic-seg-btn' + (nAct ? ' is-active' : '') + '" ' +
          'data-lic-opt-ndr-sensor="' + escapeHtml(no.id) + '" aria-pressed="' + (nAct ? 'true' : 'false') + '">' +
          escapeHtml(no.shortLabel) +
          '</button>';
      }
      html += '</div></div>';
      if (isNdrHw) {
        html +=
          '<div class="sp-lic-subopt-row">' +
            '<span class="sp-lic-subopt-label">Số thiết bị NDR 5500:</span>' +
            '<div class="sp-lic-qty-stepper">' +
              '<button type="button" class="sp-lic-step-btn" data-lic-ndr-qty-step="-1" aria-label="Giảm số lượng NDR 5500">−</button>' +
              '<input type="number" class="sp-lic-num-input is-stepper" data-lic-input="ndrHwQty" min="1" max="100" step="1" value="' + escapeHtml(curNdrQty) + '" aria-label="Số thiết bị Sophos NDR 5500" />' +
              '<button type="button" class="sp-lic-step-btn" data-lic-ndr-qty-step="1" aria-label="Tăng số lượng NDR 5500">+</button>' +
            '</div>' +
          '</div>';
      }
      html +=
        '<div class="sp-lic-subopt-row">' +
          '<span class="sp-lic-subopt-label">License bổ sung:</span>' +
          '<button type="button" class="sp-lic-subopt-toggle' + (curNdrIds ? ' is-active' : '') + '" ' +
          'data-lic-opt-ndr-idsips="toggle" aria-pressed="' + (curNdrIds ? 'true' : 'false') + '" ' +
          'title="Bật License IDS/IPS cho thiết bị Sophos NDR 5500 (hỗ trợ Passive & Active Inline)">' +
          (curNdrIds ? '✓ Lic IDS/IPS (Active Inline)' : '+ Lic IDS/IPS (NDR 5500)') +
          '</button>' +
        '</div>';
      html += '</div>';
    } else if (item.metricType === 'device-qty') {
      var key = item.infraKey;
      var val = key === 'switchQty' ? state.infra.switchQty : state.infra.apQty;
      html +=
        '<div class="sp-lic-subopt-row">' +
          '<span class="sp-lic-subopt-label">Số thiết bị:</span>' +
          '<div class="sp-lic-qty-stepper">' +
            '<button type="button" class="sp-lic-step-btn" data-lic-qty-step="' + key + ':-1" aria-label="Giảm số lượng">−</button>' +
            '<input type="number" class="sp-lic-num-input is-stepper" data-lic-input="' + key + '" min="0" max="10000" step="1" value="' + escapeHtml(val) + '" aria-label="Số lượng ' + escapeHtml(item.name) + '" />' +
            '<button type="button" class="sp-lic-step-btn" data-lic-qty-step="' + key + ':1" aria-label="Tăng số lượng">+</button>' +
          '</div>' +
        '</div>';
    }

    return html;
  }

  function buildProductSkuPreviewHtml(item, calc) {
    if (item.metricType === 'device-qty' && item.deviceQty === 0) {
      return '<div class="sp-lic-card-sku-preview">Nhập số thiết bị cần trang bị (tự động kèm Support and Services).</div>';
    }
    var previewRows = buildProductBomRows(item, calc);
    if (!previewRows || previewRows.length === 0) return '';
    var html = '<ul class="sp-lic-card-sku-list">';
    for (var i = 0; i < previewRows.length; i++) {
      html += '<li>' + escapeHtml(previewRows[i].quoteLine) + '</li>';
    }
    html += '</ul>';
    return html;
  }

  function buildProductCardHtml(item, state, calc) {
    var data = getData();
    var catColor = (data.CATEGORY_COLORS && data.CATEGORY_COLORS[item.category]) || '#005BC8';
    var isAddon = item.requiresAny && item.requiresAny.length > 0;
    var missingPrereq = item.selected && !item.prereqMet;

    var typeBadge = '';
    if (item.metricType === 'device-qty' || item.metricType === 'firewall-site' || (item.id === 'sophos-ndr' && item.hwQty > 0)) {
      typeBadge = '<span class="sp-lic-badge sp-lic-badge--hardware">Phần cứng + Support</span>';
    } else if (isAddon) {
      typeBadge = '<span class="sp-lic-badge sp-lic-badge--addon">Add-on SecOps</span>';
    } else {
      typeBadge = '<span class="sp-lic-badge sp-lic-badge--standalone">Độc lập</span>';
    }

    var endpointTierOrder = Array.isArray(data.ENDPOINT_TIER_ORDER)
      ? data.ENDPOINT_TIER_ORDER
      : ['sophos-endpoint', 'sophos-edr', 'sophos-xdr', 'sophos-mdr'];
    var epRank = endpointTierOrder.indexOf(item.id);
    var coveredByHigherTier = item.coveredByHigherTier !== undefined
      ? Boolean(item.coveredByHigherTier)
      : Boolean(
          epRank !== -1 &&
          !item.selected &&
          typeof calc.activeEndpointTierRank === 'number' &&
          calc.activeEndpointTierRank > epRank &&
          calc.activeEndpointTierName
        );

    var cardClasses = 'sp-lic-prod-card';
    if (item.selected) cardClasses += ' is-selected';
    if (missingPrereq) cardClasses += ' is-missing-prereq';
    if (coveredByHigherTier) cardClasses += ' is-included-in-higher';

    var toggleText = item.selected ? 'Đã chọn' : (coveredByHigherTier ? 'Chuyển sang' : '+ Chọn');

    return (
      '<article class="' + cardClasses + '" style="--cat-color: ' + escapeHtml(catColor) + ';" data-lic-card="' + escapeHtml(item.id) + '">' +
        '<div class="sp-lic-card-top">' +
          '<div class="sp-lic-card-title-wrap">' +
            '<span class="sp-lic-medallion">' + renderLicIcon(item.iconKey, 20) + '</span>' +
            '<div>' +
              '<h4 class="sp-lic-card-title">' + escapeHtml(item.name) + '</h4>' +
              '<div class="sp-lic-card-cat">' + escapeHtml(item.categoryLabel) + '</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="sp-lic-card-toggle' + (item.selected ? ' is-selected' : '') + '" ' +
          'data-lic-product="' + escapeHtml(item.id) + '" aria-pressed="' + (item.selected ? 'true' : 'false') + '">' +
          toggleText +
          '</button>' +
        '</div>' +
        '<div class="sp-lic-card-badges">' +
          typeBadge +
          (coveredByHigherTier
            ? (' <span class="sp-lic-badge sp-lic-badge--included">Đã gồm trong ' + escapeHtml(calc.activeEndpointTierName) + '</span>')
            : '') +
        '</div>' +
        '<div class="sp-lic-card-metric-box">' +
          '<div class="sp-lic-card-metric-val">' + escapeHtml(item.metricSummary) + '</div>' +
          buildProductSkuPreviewHtml(item, calc) +
        '</div>' +
        buildSubOptionControlsHtml(item, state) +
        '<div class="sp-lic-card-note">' +
          '<span class="sp-lic-note-label">Điều kiện:</span> ' + escapeHtml(item.conditionNote) +
        '</div>' +
        '<div class="sp-lic-card-footer">' +
          '<span class="sp-lic-card-term">' + escapeHtml((item.metricType === 'device-qty' || (item.id === 'sophos-ndr' && item.hwQty > 0)) ? ('HW + ' + calc.mosLabel) : ('Thời hạn: ' + calc.mosLabel)) + '</span>' +
          '<button type="button" class="sp-lic-info-btn" data-lic-open-product="' + escapeHtml(item.id) + '">Chi tiết sản phẩm</button>' +
        '</div>' +
      '</article>'
    );
  }

  function buildGroupsHtml(state, calc) {
    var data = getData();
    var groups = Array.isArray(data.GROUPS) ? data.GROUPS : [];
    var i;
    var j;

    var filterBar = '<div class="sp-lic-group-tabs" role="tablist" aria-label="Nhóm giải pháp Sophos">';
    for (i = 0; i < groups.length; i++) {
      var g = groups[i];
      var gAct = state.activeGroup === g.id;
      filterBar +=
        '<button type="button" class="sp-lic-group-tab' + (gAct ? ' is-active' : '') + '" ' +
        'data-lic-group-filter="' + escapeHtml(g.id) + '" aria-pressed="' + (gAct ? 'true' : 'false') + '">' +
        escapeHtml(g.label) +
        '</button>';
    }
    filterBar += '</div>';

    var sectionsHtml = '';
    for (i = 0; i < groups.length; i++) {
      var grp = groups[i];
      if (grp.id === 'all') continue;
      if (state.activeGroup !== 'all' && state.activeGroup !== grp.id) continue;

      var cardsHtml = '';
      var groupCount = 0;
      for (j = 0; j < calc.items.length; j++) {
        var item = calc.items[j];
        if (item.groupId !== grp.id) continue;
        if (item.id === 'sophos-firewall') continue;
        cardsHtml += buildProductCardHtml(item, state, calc);
        groupCount++;
      }

      if (groupCount > 0) {
        sectionsHtml +=
          '<section class="sp-lic-group-section" aria-label="' + escapeHtml(grp.label) + '">' +
            '<div class="sp-lic-group-heading">' +
              '<h3>' + escapeHtml(grp.label) + '</h3>' +
              '<span class="sp-lic-group-count">' + groupCount + ' giải pháp</span>' +
            '</div>' +
            '<div class="sp-lic-prod-grid">' + cardsHtml + '</div>' +
          '</section>';
      }
    }

    return filterBar + sectionsHtml;
  }

  function buildStep2CardHtml(state, calc) {
    return (
      '<section class="sp-lic-step-card" data-lic-step="2" aria-label="Bước 2: Cấu hình Firewall và Chọn yêu cầu Phần mềm">' +
        '<div class="sp-lic-step-header">' +
          '<div class="sp-lic-step-title-wrap">' +
            '<span class="sp-lic-step-badge">Bước 2</span>' +
            '<div>' +
              '<h2>Cấu hình Firewall &amp; Yêu cầu Phần mềm</h2>' +
              '<p>Tùy chỉnh Sophos Firewall XGS (2A) ở trên, sau đó chọn các giải pháp Endpoint / SecOps / Workspace (2B).</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="sp-lic-step2-subhead is-fw-head">' +
          '<h3>2A · Cấu hình Thiết bị &amp; Gói Sophos Firewall XGS</h3>' +
        '</div>' +
        buildFirewallCardHtml(state, calc) +
        '<div class="sp-lic-step2-subhead">' +
          '<h3>2B · Yêu cầu Phần mềm Endpoint, SecOps &amp; Hạ tầng phụ trợ</h3>' +
        '</div>' +
        '<div data-lic-slot="groups-body">' + buildGroupsHtml(state, calc) + '</div>' +
      '</section>'
    );
  }

  function buildSummaryRailHtml(calc, bom) {
    var sections = Array.isArray(bom.sections) ? bom.sections : [];
    var groupedHtml = '';
    var i;
    var j;

    for (i = 0; i < sections.length; i++) {
      var sec = sections[i];
      var linesHtml = '';
      for (j = 0; j < sec.rows.length; j++) {
        var r = sec.rows[j];
        var removeTarget = r.railRemoveToken
          ? r.railRemoveToken
          : ((r.kind === 'addon' && r.addonId)
            ? ('addon:' + r.addonId)
            : ('product:' + r.productId));
        var removeLabel = (r.kind === 'addon' && r.addonLabel)
          ? r.addonLabel
          : r.skuName;
        linesHtml +=
          '<li class="sp-lic-rail-item">' +
            '<button type="button" class="sp-lic-rail-link" data-lic-open-product="' + escapeHtml(r.productId) + '" title="Xem chi tiết giải pháp">' +
              '<span class="sp-lic-rail-qty">' + formatNumber(r.qty) + ' ×</span>' +
              '<span class="sp-lic-rail-sku">' + escapeHtml(r.skuName) + '</span>' +
            '</button>' +
            '<button type="button" class="sp-lic-rail-remove" data-lic-rail-remove="' + escapeHtml(removeTarget) + '" ' +
            'title="Loại khỏi BOM" aria-label="Loại ' + escapeHtml(removeLabel) + ' khỏi BOM">✕</button>' +
          '</li>';
      }
      groupedHtml +=
        '<div class="sp-lic-rail-group is-sec-' + escapeHtml(sec.id) + '">' +
          '<div class="sp-lic-rail-group-head">' +
            '<span>' + escapeHtml(sec.shortTitle || sec.title) + '</span>' +
            '<small>' + sec.rows.length + '</small>' +
          '</div>' +
          '<ul class="sp-lic-rail-list">' + linesHtml + '</ul>' +
        '</div>';
    }

    if (!groupedHtml) {
      groupedHtml = '<div class="sp-lic-rail-empty">Chưa có giải pháp nào được chọn.</div>';
    }

    return (
      '<aside class="sp-lic-summary-rail" aria-label="Xem trước BOM theo nhóm">' +
        '<div class="sp-lic-rail-header">' +
          '<h3>Xem trước BOM</h3>' +
          '<span class="sp-lic-badge sp-lic-badge--standalone">' + escapeHtml(calc.mosLabel) + '</span>' +
        '</div>' +
        '<div class="sp-lic-rail-kpis">' +
          '<div class="sp-lic-rail-kpi">' +
            '<span>Users</span>' +
            '<strong>' + formatNumber(calc.totalUsers) + '</strong>' +
          '</div>' +
          '<div class="sp-lic-rail-kpi">' +
            '<span>Servers</span>' +
            '<strong>' + formatNumber(calc.servers) + '</strong>' +
          '</div>' +
          '<div class="sp-lic-rail-kpi">' +
            '<span>Hạng mục BOM</span>' +
            '<strong>' + bom.totalLines + '</strong>' +
          '</div>' +
        '</div>' +
        '<div class="sp-lic-rail-groups">' + groupedHtml + '</div>' +
        '<div class="sp-lic-rail-actions">' +
          '<button type="button" class="sp-btn sp-btn-primary" data-lic-subview-btn="bom">Mở Bảng BOM (' + bom.totalLines + ')</button>' +
          '<button type="button" class="sp-btn sp-btn-ghost" data-lic-subview-btn="proposal">Hồ sơ Đề xuất (PDF)</button>' +
        '</div>' +
      '</aside>'
    );
  }

  function buildBomTableRowsHtml(rows) {
    if (!rows || rows.length === 0) {
      return (
        '<tr>' +
          '<td colspan="6" class="sp-lic-bom-empty">Chưa có hạng mục nào trong nhóm này.</td>' +
        '</tr>'
      );
    }
    var html = '';
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var kindClass = r.kind === 'hardware'
        ? 'is-hw'
        : (r.kind === 'support' ? 'is-support' : (r.kind === 'addon' ? 'is-addon' : 'is-sub'));
      var descHtml = '';
      var dLines = Array.isArray(r.descriptionLines) ? r.descriptionLines : [];
      if (dLines.length > 0) {
        var dItems = '';
        for (var dIdx = 0; dIdx < dLines.length; dIdx++) {
          var dl = dLines[dIdx];
          var lineHtml = '';
          if (dl.prefix) {
            lineHtml += '<span class="sp-lic-bom-desc-prefix">' + escapeHtml(dl.prefix) + '</span> ';
          }
          if (dl.heading) {
            lineHtml += '<strong class="sp-lic-bom-desc-heading">' + escapeHtml(dl.heading) + (dl.text ? ':' : '') + '</strong>';
            if (dl.text) lineHtml += ' ';
          }
          if (dl.text) {
            lineHtml += '<span>' + escapeHtml(dl.text) + '</span>';
          }
          dItems += '<li>' + lineHtml + '</li>';
        }
        descHtml = '<ul class="sp-lic-bom-desc-list">' + dItems + '</ul>';
      } else if (r.description) {
        descHtml = '<div class="sp-lic-bom-desc-plain">' + escapeHtml(r.description) + '</div>';
      }

      html +=
        '<tr>' +
          '<td class="is-num">' + r.stt + '</td>' +
          '<td class="is-num"><span class="sp-lic-bom-qty-badge">' + formatNumber(r.qty) + '</span></td>' +
          '<td>' +
            '<button type="button" class="sp-lic-bom-prod-link" data-lic-open-product="' + escapeHtml(r.productId) + '">' +
              '<span class="sp-lic-bom-sku-name">' + escapeHtml(r.skuName) + '</span>' +
            '</button>' +
            '<div class="sp-lic-bom-cat">' + escapeHtml(r.categoryLabel) + '</div>' +
            (r.sitesMeta ? '<div class="sp-lic-bom-sites-meta">Site: ' + escapeHtml(r.sitesMeta) + '</div>' : '') +
          '</td>' +
          '<td>' + escapeHtml(r.unit) + '</td>' +
          '<td><span class="sp-lic-bom-term-pill ' + kindClass + '">' + escapeHtml(r.termLabel) + '</span></td>' +
          '<td class="sp-lic-bom-desc">' + descHtml + '</td>' +
        '</tr>';
    }
    return html;
  }

  function buildBomViewHtml(calc, bom) {
    var sections = Array.isArray(bom.sections) ? bom.sections : [];
    var sectionsHtml = '';
    var i;

    for (i = 0; i < sections.length; i++) {
      var sec = sections[i];
      var badgeClass = sec.id === 'firewall'
        ? 'sp-lic-badge--firewall'
        : (sec.id === 'workspace'
          ? 'sp-lic-badge--workspace'
          : (sec.id === 'infra' ? 'sp-lic-badge--hardware' : 'sp-lic-badge--standalone'));

      sectionsHtml +=
        '<section class="sp-lic-bom-card sp-lic-bom-section is-sec-' + escapeHtml(sec.id) + '" ' +
        'data-lic-bom-section="' + escapeHtml(sec.id) + '" aria-label="' + escapeHtml(sec.title) + '">' +
          '<div class="sp-lic-bom-part-header">' +
            '<div>' +
              '<h3>' + escapeHtml(sec.title) + '</h3>' +
              (sec.description ? '<p class="sp-lic-bom-part-desc">' + escapeHtml(sec.description) + '</p>' : '') +
            '</div>' +
            '<div class="sp-lic-bom-part-actions">' +
              '<span class="sp-lic-badge ' + badgeClass + '">' + sec.rows.length + '</span>' +
              '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lic-copy-section="' + escapeHtml(sec.id) + '">Copy nhóm này</button>' +
            '</div>' +
          '</div>' +
          '<div class="sp-lic-bom-table-wrap">' +
            '<table class="sp-lic-bom-table">' +
              '<thead>' +
                '<tr>' +
                  '<th class="is-num">STT</th>' +
                  '<th class="is-num">SL</th>' +
                  '<th>Tên hạng mục / SKU chuẩn Sophos</th>' +
                  '<th>Đơn vị</th>' +
                  '<th>Thời hạn</th>' +
                  '<th>Mô tả sản phẩm</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' + buildBomTableRowsHtml(sec.rows) + '</tbody>' +
            '</table>' +
          '</div>' +
        '</section>';
    }

    if (!sectionsHtml) {
      sectionsHtml =
        '<div class="sp-lic-bom-card sp-lic-bom-empty-card">' +
          'Chưa có giải pháp nào được chọn trong cấu hình hiện tại. Quay lại bước <strong>1. Cấu hình</strong> để chọn sản phẩm.' +
        '</div>';
    }

    return (
      '<div class="sp-lic-bom-shell">' +
        '<div class="sp-lic-bom-toolbar">' +
          '<div class="sp-lic-bom-summary">' +
            '<h2>Bảng BOM Chuẩn Báo Giá Sophos (Tách theo Nhóm Giải pháp)</h2>' +
            '<div class="sp-lic-bom-chips">' +
              '<span class="sp-lic-kpi-chip"><strong>' + formatNumber(calc.totalUsers) + '</strong> Users</span>' +
              '<span class="sp-lic-kpi-chip"><strong>' + formatNumber(calc.servers) + '</strong> Servers</span>' +
              '<span class="sp-lic-kpi-chip">Thời hạn: <strong>' + escapeHtml(calc.termLabel) + ' (' + escapeHtml(calc.mosLabel) + ')</strong></span>' +
              '<span class="sp-lic-kpi-chip is-blue">Nhóm: <strong>' + sections.length + '</strong> · Hạng mục BOM: <strong>' + bom.totalLines + '</strong></span>' +
            '</div>' +
          '</div>' +
          '<div class="sp-lic-bom-actions">' +
            '<button type="button" class="sp-btn sp-btn-sm sp-btn-primary" data-lic-action="copy-bom-text">Copy toàn bộ BOM</button>' +
            '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lic-action="export-bom-csv">Xuất Excel (.csv)</button>' +
            '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lic-action="print-bom">In / Lưu PDF</button>' +
            '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lic-subview-btn="proposal">Hồ sơ Đề xuất (PDF)</button>' +
          '</div>' +
        '</div>' +
        '<div data-lic-slot="alerts">' + buildPrereqAlertsHtml(calc) + '</div>' +
        sectionsHtml +
      '</div>'
    );
  }

  function buildProposalPillarsHtml(calc) {
    var pillars = [];
    var i;
    if (calc.firewall && calc.firewall.enabled) {
      var siteTexts = [];
      for (i = 0; i < calc.firewall.sites.length; i++) {
        var stItem = calc.firewall.sites[i];
        siteTexts.push((stItem.isHo ? 'HO' : stItem.name) + ': ' + stItem.model + (stItem.ha !== 'single' ? ' (' + stItem.haLabel + ')' : ''));
      }
      pillars.push({
        badge: 'Biên mạng & SD-WAN',
        title: 'Sophos Firewall XGS · ' + (calc.firewall.pkgLabel || 'Xstream'),
        detail: siteTexts.join(' · ')
      });
    }
    var epSelected = calc.activeEndpointTierId && calc.itemsById ? calc.itemsById[calc.activeEndpointTierId] : null;
    if (epSelected && epSelected.selected) {
      pillars.push({
        badge: 'Đầu cuối & SecOps',
        title: epSelected.activePackageLabel || epSelected.name,
        detail: formatNumber(calc.totalUsers) + ' Users · ' + formatNumber(calc.servers) + ' Servers' +
          (calc.itemsById['sophos-next-gen-siem'] && calc.itemsById['sophos-next-gen-siem'].selected ? ' + Next-Gen SIEM' : '') +
          (calc.itemsById['sophos-managed-risk'] && calc.itemsById['sophos-managed-risk'].selected ? ' + Managed Risk' : '') +
          (calc.itemsById['sophos-ndr'] && calc.itemsById['sophos-ndr'].selected ? ' + NDR' : '')
      });
    } else if (
      (calc.itemsById['sophos-ndr'] && calc.itemsById['sophos-ndr'].selected) ||
      (calc.itemsById['sophos-next-gen-siem'] && calc.itemsById['sophos-next-gen-siem'].selected)
    ) {
      pillars.push({
        badge: 'Giám sát & Phát hiện',
        title: 'Phân hệ SecOps / NDR / SIEM',
        detail: formatNumber(calc.totalUsers) + ' Users · ' + formatNumber(calc.servers) + ' Servers — giám sát hợp nhất trên Sophos Fusion'
      });
    }

    var wsNames = [];
    var wsIds = ['sophos-workspace-protection', 'sophos-email', 'sophos-itdr', 'sophos-mobile', 'sophos-ai-defense', 'sophos-ciso-advantage'];
    for (i = 0; i < wsIds.length; i++) {
      var wsItem = calc.itemsById && calc.itemsById[wsIds[i]];
      if (wsItem && wsItem.selected) {
        wsNames.push(wsItem.activePackageLabel || wsItem.name);
      }
    }
    if (wsNames.length > 0) {
      pillars.push({
        badge: 'Workspace, Email & Danh tính',
        title: wsNames.join(' · '),
        detail: 'Bảo vệ người dùng, môi trường làm việc, email và danh tính cho ' + formatNumber(calc.totalUsers) + ' Users'
      });
    }

    var infraParts = [];
    if (calc.itemsById['sophos-switch'] && calc.itemsById['sophos-switch'].selected) {
      infraParts.push(formatNumber(calc.itemsById['sophos-switch'].deviceQty) + ' Switch');
    }
    if (calc.itemsById['sophos-wireless'] && calc.itemsById['sophos-wireless'].selected) {
      infraParts.push(formatNumber(calc.itemsById['sophos-wireless'].deviceQty) + ' Wi-Fi AP6');
    }
    if (infraParts.length > 0) {
      pillars.push({
        badge: 'Hạ tầng Truy cập Mạng',
        title: infraParts.join(' + '),
        detail: 'Quản trị tập trung trên Sophos Fusion và phối hợp Security Heartbeat™ tại lớp truy cập'
      });
    }

    if (pillars.length === 0) {
      return '<div class="sp-lic-prop-empty">Chưa có giải pháp nào được chọn để tổng hợp trụ cột kiến trúc.</div>';
    }

    var html = '<div class="sp-lic-prop-pillars">';
    for (i = 0; i < pillars.length; i++) {
      html +=
        '<div class="sp-lic-prop-pillar">' +
          '<span class="sp-lic-prop-pillar-badge">' + escapeHtml(pillars[i].badge) + '</span>' +
          '<strong>' + escapeHtml(pillars[i].title) + '</strong>' +
          '<p>' + escapeHtml(pillars[i].detail) + '</p>' +
        '</div>';
    }
    html += '</div>';
    return html;
  }

  function buildProposalTcoBoxHtml(calc) {
    var mdrSelected = Boolean(calc.itemsById && calc.itemsById['sophos-mdr'] && calc.itemsById['sophos-mdr'].selected);
    if (!mdrSelected) return '';
    var epcData = SP.EPP_COMPARE_DATA;
    if (!epcData || typeof epcData.calculateSocVsMdr !== 'function') return '';
    var rawUsers = calc.totalUsers || 100;
    var simUsers = Math.max(50, Math.min(5000, rawUsers));
    var isClamped = rawUsers < 50 || rawUsers > 5000;
    var sim = epcData.calculateSocVsMdr({
      users: simUsers,
      logProfile: calc.fwLoadProfile === 'heavy-tls' ? 'heavy' : 'standard',
      horizon: calc.term === '1y' ? '1y' : '3y'
    });
    if (!sim) return '';

    return (
      '<section class="sp-lic-prop-tco-box" aria-label="Hiệu quả đầu tư dịch vụ Sophos MDR">' +
        '<div class="sp-lic-prop-tco-head">' +
          '<span class="sp-lic-prop-tco-kicker">HIỆU QUẢ ĐẦU TƯ (TCO) · VẬN HÀNH SOC 24/7</span>' +
          '<span class="sp-lic-prop-tco-pill">Tiết kiệm ước tính ' + escapeHtml(sim.savingsRangeLabel) + ' TCO</span>' +
        '</div>' +
        '<p class="sp-lic-prop-tco-text">' +
          'Với quy mô <strong>' + formatNumber(rawUsers) + ' Users</strong>, chi phí triển khai dịch vụ <strong>Sophos MDR 24/7</strong> chỉ tương đương khoảng <strong>' + sim.mdrTotalPct + '%</strong> ngân sách tự xây dựng SOC nội bộ (ước tính tiết kiệm <strong>' + escapeHtml(sim.savingsRangeLabel) + '</strong> TCO). Doanh nghiệp không cần tuyển dụng nhân sự trực ca đêm (' + escapeHtml(sim.socFteLabel) + ') và sẵn sàng vận hành trong <strong>' + escapeHtml(sim.mdrTimeToValue) + '</strong>.' +
          (isClamped ? ' <span class="sp-lic-prop-tco-note">(Ước lượng tham chiếu theo ngưỡng mô hình 50–5.000 Users)</span>' : '') +
        '</p>' +
        '<div class="sp-lic-prop-tco-metrics">' +
          '<span>Tỷ trọng ngân sách MDR: <strong>~' + sim.mdrTotalPct + '%</strong> (so với 100% SOC nội bộ)</span>' +
          '<span>Nhân sự trực ca đêm nội bộ: <strong>0 FTE</strong></span>' +
          '<span>Thời gian triển khai: <strong>' + escapeHtml(sim.mdrTimeToValue) + '</strong></span>' +
        '</div>' +
      '</section>'
    );
  }

  function buildProposalAppendixHtml(bom) {
    var sections = Array.isArray(bom && bom.sections) ? bom.sections : [];
    if (sections.length === 0) return '';
    var secsHtml = '';
    for (var i = 0; i < sections.length; i++) {
      var sec = sections[i];
      secsHtml +=
        '<div class="sp-lic-prop-app-sec">' +
          '<h4>' + escapeHtml(sec.title) + ' (' + sec.rows.length + ')</h4>' +
          '<table class="sp-lic-bom-table sp-lic-prop-app-table">' +
            '<thead>' +
              '<tr>' +
                '<th class="is-num">STT</th>' +
                '<th class="is-num">SL</th>' +
                '<th>Tên hạng mục / SKU chuẩn Sophos</th>' +
                '<th>Đơn vị</th>' +
                '<th>Thời hạn</th>' +
                '<th>Mô tả kỹ thuật chi tiết</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + buildBomTableRowsHtml(sec.rows) + '</tbody>' +
          '</table>' +
        '</div>';
    }
    return (
      '<section class="sp-lic-prop-appendix" aria-label="Phụ lục kỹ thuật chi tiết SKU Sophos">' +
        '<div class="sp-lic-prop-app-header">' +
          '<span class="sp-lic-prop-kicker">PHỤ LỤC KỸ THUẬT</span>' +
          '<h3>Mô tả Chi tiết Các Hạng mục SKU Sophos</h3>' +
        '</div>' +
        secsHtml +
      '</section>'
    );
  }

  function buildProposalSheetHtml(state, calc, bom) {
    var data = getData();
    var indMap = data.INDUSTRY_PRESETS_BY_ID || {};
    var ind = state.industryPresetId ? indMap[state.industryPresetId] : null;
    var meta = state.proposalMeta || {};
    var customerClean = clampStr(meta.customerName, 140);
    var consultantClean = clampStr(meta.consultantName, 100);
    var noteClean = clampStr(meta.projectNote, 360);
    var includeAppendix = Boolean(meta.includeTechAppendix);
    var logoHtml = typeof SP.renderSophosLogo === 'function' ? SP.renderSophosLogo(22) : '<strong>SOPHOS</strong>';

    var docTitle = customerClean
      ? ('Đề xuất Giải pháp Bảo mật Sophos — ' + customerClean)
      : (ind ? ('Đề xuất Kiến trúc Bảo mật Ngành ' + ind.label) : 'Đề xuất Cấu hình Giải pháp Bảo mật Sophos');

    var contextHtml = '';
    if (ind) {
      var hlHtml = '';
      if (Array.isArray(ind.valueHighlights) && ind.valueHighlights.length > 0) {
        hlHtml = '<ul class="sp-lic-prop-highlights">';
        for (var hIdx = 0; hIdx < ind.valueHighlights.length; hIdx++) {
          hlHtml += '<li>' + escapeHtml(ind.valueHighlights[hIdx]) + '</li>';
        }
        hlHtml += '</ul>';
      }
      contextHtml =
        '<div class="sp-lic-prop-context-grid">' +
          '<div class="sp-lic-prop-context-box">' +
            '<span>Thách thức đặc thù (' + escapeHtml(ind.label) + ')</span>' +
            '<p>' + escapeHtml(ind.challenge) + '</p>' +
          '</div>' +
          '<div class="sp-lic-prop-context-box">' +
            '<span>Kiến trúc Giải pháp Khuyến nghị</span>' +
            '<p>' + escapeHtml(ind.architectureSummary) + '</p>' +
          '</div>' +
        '</div>' +
        hlHtml;
    } else {
      contextHtml =
        '<p class="sp-lic-prop-context-summary">' +
          'Cấu hình giải pháp được thiết kế đồng bộ trên nền tảng <strong>Sophos Fusion</strong> cho quy mô <strong>' +
          formatNumber(calc.totalUsers) + ' Users</strong> và <strong>' + formatNumber(calc.servers) + ' Servers</strong> tại <strong>' +
          (calc.multiSite ? ('Trụ sở chính + ' + calc.firewall.branches.length + ' chi nhánh') : '1 Trụ sở chính (HO)') +
          '</strong> trong thời hạn thuê bao <strong>' + escapeHtml(calc.termLabel) + ' (' + escapeHtml(calc.mosLabel) + ')</strong>.' +
        '</p>';
    }

    var flatRowsHtml = '';
    var sections = Array.isArray(bom.sections) ? bom.sections : [];
    var rowCounter = 0;
    for (var sIdx = 0; sIdx < sections.length; sIdx++) {
      var sec = sections[sIdx];
      for (var rIdx = 0; rIdx < sec.rows.length; rIdx++) {
        var row = sec.rows[rIdx];
        rowCounter += 1;
        flatRowsHtml +=
          '<tr>' +
            '<td class="is-num">' + rowCounter + '</td>' +
            '<td><span class="sp-lic-prop-sec-tag is-sec-' + escapeHtml(sec.id) + '">' + escapeHtml(sec.shortTitle || sec.title) + '</span></td>' +
            '<td>' +
              '<span class="sp-lic-bom-sku-name">' + escapeHtml(row.skuName) + '</span>' +
              (row.sitesMeta ? '<span class="sp-lic-prop-site-meta"> (' + escapeHtml(row.sitesMeta) + ')</span>' : '') +
            '</td>' +
            '<td class="is-num"><strong>' + formatNumber(row.qty) + '</strong></td>' +
            '<td>' + escapeHtml(row.unit) + '</td>' +
            '<td>' + escapeHtml(row.termLabel) + '</td>' +
          '</tr>';
      }
    }
    if (!flatRowsHtml) {
      flatRowsHtml = '<tr><td colspan="6" class="sp-lic-bom-empty">Chưa có hạng mục giải pháp nào được chọn.</td></tr>';
    }

    return (
      '<article class="sp-lic-prop-sheet" aria-label="Tài liệu Tóm tắt Đề xuất Giải pháp 1 Trang">' +
        '<header class="sp-lic-prop-header">' +
          '<div class="sp-lic-prop-brand-col">' +
            '<div class="sp-lic-prop-logo">' + logoHtml + '</div>' +
            '<span class="sp-lic-prop-kicker">HỒ SƠ TÓM TẮT ĐỀ XUẤT GIẢI PHÁP AN NINH MẠNG</span>' +
            '<h2 class="sp-lic-prop-title">' + escapeHtml(docTitle) + '</h2>' +
          '</div>' +
          '<div class="sp-lic-prop-meta-col">' +
            (customerClean ? ('<div><span>Khách hàng / Dự án:</span> <strong>' + escapeHtml(customerClean) + '</strong></div>') : '') +
            (consultantClean ? ('<div><span>Đơn vị tư vấn:</span> <strong>' + escapeHtml(consultantClean) + '</strong></div>') : '') +
            (ind ? ('<div><span>Kịch bản ngành:</span> <strong>' + escapeHtml(ind.label) + '</strong></div>') : '') +
            '<div><span>Chuẩn danh mục:</span> <strong>Sophos 2026 (' + escapeHtml(calc.mosLabel) + ')</strong></div>' +
          '</div>' +
        '</header>' +
        '<section class="sp-lic-prop-section">' +
          '<div class="sp-lic-prop-sec-head">' +
            '<span>01</span>' +
            '<h3>Bối cảnh Hạ tầng &amp; Mục tiêu Bảo vệ</h3>' +
          '</div>' +
          '<div class="sp-lic-prop-kpi-strip">' +
            '<div class="sp-lic-prop-kpi"><span>Người dùng (Users)</span><strong>' + formatNumber(calc.totalUsers) + '</strong></div>' +
            '<div class="sp-lic-prop-kpi"><span>Máy chủ (Servers)</span><strong>' + formatNumber(calc.servers) + '</strong></div>' +
            '<div class="sp-lic-prop-kpi"><span>Địa điểm</span><strong>' + (calc.multiSite ? ('HO + ' + calc.firewall.branches.length + ' CN') : '1 Site (HO)') + '</strong></div>' +
            '<div class="sp-lic-prop-kpi"><span>Thời hạn</span><strong>' + escapeHtml(calc.mosLabel) + '</strong></div>' +
            '<div class="sp-lic-prop-kpi"><span>Hạng mục BOM</span><strong>' + bom.totalLines + '</strong></div>' +
          '</div>' +
          contextHtml +
          (noteClean ? ('<div class="sp-lic-prop-note-box"><strong>Ghi chú dự án:</strong> ' + escapeHtml(noteClean) + '</div>') : '') +
        '</section>' +
        '<section class="sp-lic-prop-section">' +
          '<div class="sp-lic-prop-sec-head">' +
            '<span>02</span>' +
            '<h3>' + (Boolean(calc.itemsById && calc.itemsById['sophos-mdr'] && calc.itemsById['sophos-mdr'].selected)
              ? 'Kiến trúc Giải pháp Đề xuất &amp; Hiệu quả Đầu tư (TCO)'
              : 'Kiến trúc Giải pháp Đề xuất') + '</h3>' +
          '</div>' +
          buildProposalPillarsHtml(calc) +
          buildProposalTcoBoxHtml(calc) +
        '</section>' +
        '<section class="sp-lic-prop-section">' +
          '<div class="sp-lic-prop-sec-head">' +
            '<span>03</span>' +
            '<h3>Danh mục Cấu hình &amp; Khối lượng Đề xuất (Tóm tắt 1 Trang)</h3>' +
          '</div>' +
          '<div class="sp-lic-prop-table-wrap">' +
            '<table class="sp-lic-prop-table">' +
              '<thead>' +
                '<tr>' +
                  '<th class="is-num">STT</th>' +
                  '<th>Nhóm giải pháp</th>' +
                  '<th>Tên hạng mục / SKU chuẩn Sophos</th>' +
                  '<th class="is-num">SL</th>' +
                  '<th>Đơn vị</th>' +
                  '<th>Thời hạn</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' + flatRowsHtml + '</tbody>' +
            '</table>' +
          '</div>' +
        '</section>' +
        '<footer class="sp-lic-prop-footer">' +
          '<span>Tài liệu định cỡ kỹ thuật sơ bộ theo danh mục Sophos 2026 (chưa bao gồm đơn giá thương mại).</span>' +
          '<span>' + (includeAppendix ? 'Kèm Phụ lục mô tả kỹ thuật SKU ở trang sau' : 'Bản tóm tắt 1 trang dành cho Ban Lãnh đạo &amp; Quản lý Dự án') + '</span>' +
        '</footer>' +
        (includeAppendix ? buildProposalAppendixHtml(bom) : '') +
      '</article>'
    );
  }

  function buildProposalViewHtml(state, calc, bom) {
    var meta = state.proposalMeta || {};
    var includeApp = Boolean(meta.includeTechAppendix);
    return (
      '<div class="sp-lic-prop-shell">' +
        '<section class="sp-lic-prop-controls" aria-label="Tùy biến thông tin Hồ sơ Đề xuất">' +
          '<div class="sp-lic-prop-controls-head">' +
            '<div>' +
              '<h2>Hồ sơ Tóm tắt Đề xuất Giải pháp (Chuẩn A4)</h2>' +
              '<p>Tùy chọn bổ sung thông tin khách hàng/dự án trước khi xuất PDF gửi sau buổi làm việc.</p>' +
            '</div>' +
            '<div class="sp-lic-prop-controls-actions">' +
              '<button type="button" class="sp-lic-prop-toggle' + (includeApp ? ' is-active' : '') + '" ' +
              'data-lic-prop-toggle="appendix" aria-pressed="' + (includeApp ? 'true' : 'false') + '">' +
                (includeApp ? '&#10003; Đang kèm Phụ lục kỹ thuật SKU (Trang 2)' : '+ Kèm Phụ lục mô tả kỹ thuật SKU (Trang 2)') +
              '</button>' +
              '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lic-action="clear-proposal-meta">Xóa thông tin KH</button>' +
              '<button type="button" class="sp-btn sp-btn-sm sp-btn-primary" data-lic-action="print-proposal">In / Lưu PDF Hồ sơ Đề xuất</button>' +
            '</div>' +
          '</div>' +
          '<div class="sp-lic-prop-form-grid">' +
            '<label class="sp-lic-prop-field">' +
              '<span>Tên Khách hàng / Dự án (Tùy chọn)</span>' +
              '<input type="text" class="sp-lic-text-input" data-lic-prop-input="customerName" ' +
              'placeholder="Ví dụ: Công ty ABC — Dự án Nâng cấp SOC 24/7" value="' + escapeHtml(meta.customerName || '') + '" />' +
            '</label>' +
            '<label class="sp-lic-prop-field">' +
              '<span>Đơn vị tư vấn / Người lập</span>' +
              '<input type="text" class="sp-lic-text-input" data-lic-prop-input="consultantName" ' +
              'placeholder="Ví dụ: Sophos Partner / Nhóm Pre-Sales" value="' + escapeHtml(meta.consultantName || '') + '" />' +
            '</label>' +
            '<label class="sp-lic-prop-field is-wide">' +
              '<span>Ghi chú trọng tâm dự án</span>' +
              '<input type="text" class="sp-lic-text-input" data-lic-prop-input="projectNote" ' +
              'placeholder="Ví dụ: Ưu tiên triển khai thí điểm HO trước, sau đó mở rộng các chi nhánh..." value="' + escapeHtml(meta.projectNote || '') + '" />' +
            '</label>' +
          '</div>' +
        '</section>' +
        '<div data-lic-slot="alerts">' + buildPrereqAlertsHtml(calc) + '</div>' +
        '<div data-lic-slot="proposal-sheet">' + buildProposalSheetHtml(state, calc, bom) + '</div>' +
      '</div>'
    );
  }

  function buildWorkspaceHtml(state, calc, bom) {
    var bodyHtml = '';
    if (state.activeSubView === 'bom') {
      bodyHtml = '<div data-lic-slot="bom-view">' + buildBomViewHtml(calc, bom) + '</div>';
    } else if (state.activeSubView === 'proposal') {
      bodyHtml = '<div data-lic-slot="proposal-view">' + buildProposalViewHtml(state, calc, bom) + '</div>';
    } else {
      bodyHtml =
        '<div data-lic-slot="alerts">' + buildPrereqAlertsHtml(calc) + '</div>' +
        '<div class="sp-lic-calc-grid">' +
          '<div class="sp-lic-main-col">' +
            buildStep1CardHtml(state, calc) +
            buildStep2CardHtml(state, calc) +
          '</div>' +
          '<div data-lic-slot="summary-rail">' + buildSummaryRailHtml(calc, bom) + '</div>' +
        '</div>';
    }

    return (
      '<div class="sp-lic-shell" data-lic-subview="' + escapeHtml(state.activeSubView) + '">' +
        buildPrintHeaderHtml(calc) +
        buildDockHtml(state, calc) +
        '<div class="sp-lic-body">' + bodyHtml + '</div>' +
      '</div>'
    );
  }

  function attachBoundListener(el, eventType, handler) {
    if (!el || typeof el.addEventListener !== 'function') return;
    el.__spLicBound = el.__spLicBound || {};
    if (el.__spLicBound[eventType]) return;
    el.__spLicBound[eventType] = true;
    el.addEventListener(eventType, function (ev) {
      handler(el, ev);
    });
  }

  function escapeAttrSelectorVal(val) {
    var s = String(val == null ? '' : val);
    if (isRealBrowser()) {
      return s.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    }
    return s.replace(/"/g, '');
  }

  function bindControlList(root, selector, eventType, handler) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    var list = root.querySelectorAll(selector);
    var seenVals = {};
    var attrMatch = !isRealBrowser() ? selector.match(/^\[([a-zA-Z0-9_-]+)\]$/) : null;
    var attrName = attrMatch ? attrMatch[1] : null;
    var i;
    for (i = 0; i < list.length; i++) {
      attachBoundListener(list[i], eventType, handler);
      if (attrName) {
        var attrVal = list[i].getAttribute(attrName);
        if (attrVal != null && !seenVals[attrVal]) {
          seenVals[attrVal] = true;
          var exactList = root.querySelectorAll('[' + attrName + '="' + escapeAttrSelectorVal(attrVal) + '"]');
          for (var j = 0; j < exactList.length; j++) {
            attachBoundListener(exactList[j], eventType, handler);
          }
        }
      }
    }
  }

  function applyEvenUsersAcrossSites() {
    var st = runtime.state;
    if (!st.multiSite || st.branches.length === 0) return;
    var total = runtime.lastCalc ? runtime.lastCalc.totalUsers : st.users;
    var siteCount = 1 + st.branches.length;
    var avg = Math.max(1, Math.floor(total / siteCount));
    var rem = Math.max(0, total - avg * siteCount);
    st.hoUsers = avg + rem;
    for (var i = 0; i < st.branches.length; i++) {
      st.branches[i].users = avg;
    }
  }

  function setBranchCountTarget(targetCount) {
    var count = clampInt(targetCount, 0, 50, runtime.state.branches.length);
    runtime.state.multiSite = true;
    if (!Array.isArray(runtime.state.branches)) {
      runtime.state.branches = [];
    }
    while (runtime.state.branches.length < count) {
      var nextIdx = runtime.state.branches.length + 1;
      runtime.state.branches.push({
        id: 'branch-' + Date.now() + '-' + nextIdx,
        name: 'Chi nhánh ' + nextIdx,
        users: 25,
        ha: 'single'
      });
    }
    if (runtime.state.branches.length > count) {
      runtime.state.branches.length = count;
    }
  }

  function toggleProductSelection(productId) {
    var st = runtime.state;
    var data = getData();
    var endpointTierOrder = Array.isArray(data.ENDPOINT_TIER_ORDER)
      ? data.ENDPOINT_TIER_ORDER
      : ['sophos-endpoint', 'sophos-edr', 'sophos-xdr', 'sophos-mdr'];
    var idx = st.selectedIds.indexOf(productId);
    if (idx === -1) {
      var newEpRank = endpointTierOrder.indexOf(productId);
      var replacedRank = -1;
      if (newEpRank !== -1) {
        var nextIds = [];
        for (var i = 0; i < st.selectedIds.length; i++) {
          var existingId = st.selectedIds[i];
          var existingRank = endpointTierOrder.indexOf(existingId);
          if (existingRank !== -1) {
            replacedRank = existingRank;
            continue;
          }
          nextIds.push(existingId);
        }
        st.selectedIds = nextIds;
      }
      st.selectedIds.push(productId);
      if (newEpRank !== -1 && replacedRank !== -1) {
        var prodMeta = (data.PRODUCTS_BY_ID && data.PRODUCTS_BY_ID[productId]) || {};
        var newLabel = prodMeta.name || productId;
        if (newEpRank > replacedRank) {
          showToastSafe('Đã chọn ' + newLabel + ' và tự động tắt bậc thấp hơn đã bao gồm.', 'info');
        } else {
          showToastSafe('Đã chuyển sang ' + newLabel + '.', 'info');
        }
      }
      if (productId === 'sophos-switch' && st.infra.switchQty === 0) {
        st.infra.switchQty = 1;
      } else if (productId === 'sophos-wireless' && st.infra.apQty === 0) {
        st.infra.apQty = 1;
      }
    } else {
      st.selectedIds.splice(idx, 1);
      if (productId === 'sophos-switch') {
        st.infra.switchQty = 0;
      } else if (productId === 'sophos-wireless') {
        st.infra.apQty = 0;
      }
    }
  }

  function commitUpdate(options) {
    var opts = options || {};
    runtime.state = normalizeState(runtime.state);
    runtime.lastCalc = calculate(runtime.state);
    runtime.lastBom = buildBom(runtime.lastCalc);
    safeStorageSet(STORAGE_KEY, JSON.stringify(runtime.state));
    if (runtime.callbacks && typeof runtime.callbacks.onStateChange === 'function') {
      runtime.callbacks.onStateChange(cloneJson(runtime.state));
    }

    if (!runtime.containerEl) return;

    if (!isRealBrowser() || opts.structural) {
      runtime.containerEl.innerHTML = buildWorkspaceHtml(runtime.state, runtime.lastCalc, runtime.lastBom);
      bindAllEvents(runtime.containerEl);
      return;
    }

    updateDynamicSlotsInPlace(runtime.containerEl, opts.activeInputKey || '');
  }

  function updateSlot(root, slotName, html, rebindFn) {
    var slotEl = root.querySelector('[data-lic-slot="' + escapeAttrSelectorVal(slotName) + '"]');
    if (!slotEl) return;
    slotEl.innerHTML = html;
    if (typeof rebindFn === 'function') {
      rebindFn(slotEl);
    }
  }

  function applyBwModelToActiveSite(modelName) {
    if (!modelName || !runtime.lastCalc) return;
    var ev = evaluateFirewallBandwidth(runtime.lastCalc, runtime.bwCheck);
    if (!ev || !ev.site) return;
    var nextVal = modelName === ev.site.recommendedModel ? '' : modelName;
    if (ev.site.isHo) {
      runtime.state.hoModelOverride = nextVal;
    } else if (Array.isArray(runtime.state.branches)) {
      for (var bi = 0; bi < runtime.state.branches.length; bi++) {
        if (runtime.state.branches[bi] && runtime.state.branches[bi].id === ev.site.id) {
          runtime.state.branches[bi].modelOverride = nextVal;
          break;
        }
      }
    }
    if (runtime.state.selectedIds.indexOf('sophos-firewall') === -1) {
      runtime.state.selectedIds.push('sophos-firewall');
    }
    commitUpdate({ structural: true });
    showToastSafe('Đã chọn ' + modelName + ' cho ' + ev.site.name + ' trong BOM.', 'success');
  }

  function bindFwBwResultEvents(scope) {
    bindControlList(scope, '[data-lic-bw-apply-model]', 'click', function (el) {
      applyBwModelToActiveSite(el.getAttribute('data-lic-bw-apply-model'));
    });
    bindControlList(scope, '[data-lic-bw-copy]', 'click', function () {
      var ev = evaluateFirewallBandwidth(runtime.lastCalc, runtime.bwCheck);
      if (ev && ev.proofText) {
        copyStringSafe(
          ev.proofText,
          'Đã sao chép dẫn chứng băng thông ' + ev.site.model + '.',
          'Trình duyệt chặn tự sao chép — vui lòng sao chép thủ công.'
        );
      }
    });
  }

  function refreshFwBwSlot() {
    commitUpdate({ structural: true });
  }

  function bindFwBandwidthEvents(scope) {
    var rootEl = runtime.containerEl || scope;
    bindControlList(scope, '[data-lic-bw-toggle]', 'click', function () {
      runtime.bwCheck.open = !runtime.bwCheck.open;
      refreshFwBwSlot();
    });
    bindControlList(scope, '[data-lic-bw-mode]', 'click', function (el) {
      runtime.bwCheck.mode = el.getAttribute('data-lic-bw-mode') === 'wan' ? 'wan' : 'per-user';
      refreshFwBwSlot();
    });
    bindControlList(scope, '[data-lic-bw-site]', 'change', function (el) {
      runtime.bwCheck.siteId = String(el.value || 'ho');
      refreshFwBwSlot();
    });
    bindControlList(scope, '[data-lic-bw-tls]', 'click', function () {
      var curActive = runtime.bwCheck.tlsTouched
        ? Boolean(runtime.bwCheck.tlsInspect)
        : Boolean(runtime.lastCalc && runtime.lastCalc.firewall && runtime.lastCalc.firewall.pkg !== 'standard');
      runtime.bwCheck.tlsTouched = true;
      runtime.bwCheck.tlsInspect = !curActive;
      refreshFwBwSlot();
    });
    bindControlList(scope, '[data-lic-bw-preset-user]', 'click', function (el) {
      runtime.bwCheck.mbpsPerUser = clampNum(el.getAttribute('data-lic-bw-preset-user'), 0.5, 500, 5);
      refreshFwBwSlot();
    });
    bindControlList(scope, '[data-lic-bw-conc]', 'click', function (el) {
      runtime.bwCheck.concurrencyPct = clampInt(el.getAttribute('data-lic-bw-conc'), 10, 100, 60);
      refreshFwBwSlot();
    });
    bindControlList(scope, '[data-lic-bw-headroom]', 'click', function () {
      runtime.bwCheck.headroomPct = runtime.bwCheck.headroomPct > 0 ? 0 : 30;
      refreshFwBwSlot();
    });
    bindControlList(scope, '[data-lic-bw-preset-wan]', 'click', function (el) {
      runtime.bwCheck.wanMbps = clampInt(el.getAttribute('data-lic-bw-preset-wan'), 10, 200000, 500);
      refreshFwBwSlot();
    });
    bindControlList(scope, '[data-lic-bw-input]', 'input', function (el) {
      var k = el.getAttribute('data-lic-bw-input');
      if (k === 'mbpsPerUser') {
        runtime.bwCheck.mbpsPerUser = clampNum(el.value, 0.5, 500, 5);
      } else if (k === 'wanMbps') {
        runtime.bwCheck.wanMbps = clampInt(el.value, 10, 200000, 500);
      } else if (k === 'interVlanMbps') {
        runtime.bwCheck.interVlanMbps = clampInt(el.value, 0, 200000, 0);
      }
      if (runtime.lastCalc) {
        updateSlot(rootEl, 'fw-bw-result', buildFwBwResultHtml(runtime.lastCalc), bindFwBwResultEvents);
      }
    });
    bindFwBwResultEvents(scope);
  }

  function bindHoModelControls(scope) {
    bindControlList(scope, '[data-lic-ho-model]', 'change', function (el) {
      runtime.state.hoModelOverride = String(el.value || '');
      commitUpdate({ structural: true });
    });
    bindControlList(scope, '[data-lic-reset-ho-model]', 'click', function () {
      runtime.state.hoModelOverride = '';
      commitUpdate({ structural: true });
    });
  }

  function bindBranchRowEvents(scope) {
    bindControlList(scope, '[data-lic-input="ho-users"]', 'input', function (el) {
      runtime.state.hoUsers = clampInt(el.value, 1, 1000000, 1);
      commitUpdate({ structural: false, activeInputKey: 'ho-users' });
    });
    bindControlList(scope, '[data-lic-ho-ha]', 'click', function (el) {
      runtime.state.hoHa = el.getAttribute('data-lic-ho-ha') || 'single';
      commitUpdate({ structural: true });
    });
    bindHoModelControls(scope);
    bindControlList(scope, '[data-lic-branch-users]', 'input', function (el) {
      var idx = parseInt(el.getAttribute('data-lic-branch-users'), 10);
      if (isNaN(idx) || !runtime.state.branches[idx]) return;
      runtime.state.branches[idx].users = clampInt(el.value, 1, 1000000, 1);
      commitUpdate({ structural: false, activeInputKey: 'branch-users' });
    });
    bindControlList(scope, '[data-lic-branch-name]', 'input', function (el) {
      var idx = parseInt(el.getAttribute('data-lic-branch-name'), 10);
      if (isNaN(idx) || !runtime.state.branches[idx]) return;
      runtime.state.branches[idx].name = String(el.value || ('Chi nhánh ' + (idx + 1)));
      commitUpdate({ structural: false, activeInputKey: 'branch-name' });
    });
    bindControlList(scope, '[data-lic-branch-ha]', 'click', function (el) {
      var raw = String(el.getAttribute('data-lic-branch-ha') || '');
      var parts = raw.split(':');
      var idx = parseInt(parts[0], 10);
      var haMode = parts[1];
      if (isNaN(idx) || !runtime.state.branches[idx]) return;
      runtime.state.branches[idx].ha = haMode || 'single';
      commitUpdate({ structural: true });
    });
    bindControlList(scope, '[data-lic-branch-model]', 'change', function (el) {
      var idx = parseInt(el.getAttribute('data-lic-branch-model'), 10);
      if (isNaN(idx) || !runtime.state.branches[idx]) return;
      runtime.state.branches[idx].modelOverride = String(el.value || '');
      commitUpdate({ structural: true });
    });
    bindControlList(scope, '[data-lic-remove-branch]', 'click', function (el) {
      var idx = parseInt(el.getAttribute('data-lic-remove-branch'), 10);
      if (isNaN(idx) || !runtime.state.branches[idx]) return;
      runtime.state.branches.splice(idx, 1);
      commitUpdate({ structural: true });
    });
  }

  function syncSiteModelSelectInPlace(containerEl, site) {
    if (!containerEl || !site) return;
    var sel = containerEl.querySelector('select');
    if (sel && sel.options && sel.options.length > 0) {
      sel.options[0].textContent = 'Tự động (' + site.recommendedModel + ')';
      for (var oi = 1; oi < sel.options.length; oi++) {
        var optVal = sel.options[oi].value;
        sel.options[oi].textContent = optVal + (optVal === site.recommendedModel ? ' ★ Đề xuất' : '');
      }
      setClass(sel, 'is-manual', Boolean(site.isManualModel));
      setClass(sel, 'is-undersized', Boolean(site.isUndersized));
    }
    var badge = containerEl.querySelector('.sp-lic-xgs-badge');
    var metric = containerEl.querySelector('.sp-lic-site-metrics');
    if (badge) badge.textContent = site.model;
    if (metric) metric.textContent = formatFwMetrics(site.hwQty, site.licQty, site.enhancedPlusQty);
  }

  function updateDynamicSlotsInPlace(root, activeInputKey) {
    var calc = runtime.lastCalc;
    var bom = runtime.lastBom;
    var state = runtime.state;

    updateSlot(root, 'print-header', buildPrintHeaderInnerHtml(calc));
    updateSlot(root, 'dock-counts', buildDockCountsHtml(calc));
    updateSlot(root, 'alerts', buildPrereqAlertsHtml(calc), bindAlertEvents);
    updateSlot(root, 'fw-sizing', buildFwSizingSummaryHtml(calc));
    updateSlot(root, 'fw-bandwidth', buildFwBandwidthCheckHtml(calc), bindFwBandwidthEvents);
    updateSlot(root, 'summary-rail', buildSummaryRailHtml(calc, bom), bindSummaryRailEvents);

    if (activeInputKey === 'ho-users' || activeInputKey === 'branch-users' || activeInputKey === 'branch-count') {
      updateSlot(root, 'users-control', buildUsersControlHtml(calc));
    }

    if (activeInputKey === 'branch-count') {
      updateSlot(root, 'step1-branch-list', buildStep1BranchListHtml(state, calc), bindBranchRowEvents);
    }

    if (!calc.multiSite) {
      updateSlot(root, 'step1-ho-summary', buildStep1HoSummaryHtml(calc));
      updateSlot(root, 'fw-model-ho', buildHoModelSelectBlockHtml(calc), bindHoModelControls);
    }

    syncSiteModelSelectInPlace(root.querySelector('[data-lic-site-model="ho"]'), calc.firewall.ho);
    var bIdx;
    for (bIdx = 0; bIdx < calc.firewall.branches.length; bIdx++) {
      syncSiteModelSelectInPlace(
        root.querySelector('[data-lic-site-model="branch-' + bIdx + '"]'),
        calc.firewall.branches[bIdx]
      );
    }

    if (state.activeSubView === 'bom') {
      updateSlot(root, 'bom-view', buildBomViewHtml(calc, bom), bindBomSlotEvents);
    } else if (state.activeSubView === 'proposal') {
      updateSlot(root, 'proposal-sheet', buildProposalSheetHtml(state, calc, bom));
    } else if (activeInputKey !== 'switchQty' && activeInputKey !== 'apQty' && activeInputKey !== 'ndrHwQty') {
      updateSlot(root, 'groups-body', buildGroupsHtml(state, calc), bindGroupEvents);
    } else {
      var cards = root.querySelectorAll('[data-lic-card]');
      for (var i = 0; i < cards.length; i++) {
        var cid = cards[i].getAttribute('data-lic-card');
        var item = calc.itemsById[cid];
        if (!item) continue;
        var toggleBtn = cards[i].querySelector('[data-lic-product]');
        if (toggleBtn) {
          setClass(toggleBtn, 'is-selected', item.selected);
          toggleBtn.setAttribute('aria-pressed', item.selected ? 'true' : 'false');
          toggleBtn.textContent = item.selected ? 'Đã chọn' : (item.coveredByHigherTier ? 'Chuyển sang' : '+ Chọn');
        }
        setClass(cards[i], 'is-selected', item.selected);
        setClass(cards[i], 'is-included-in-higher', Boolean(item.coveredByHigherTier));
        var mBox = cards[i].querySelector('.sp-lic-card-metric-box');
        if (mBox) {
          mBox.innerHTML =
            '<div class="sp-lic-card-metric-val">' + escapeHtml(item.metricSummary) + '</div>' +
            buildProductSkuPreviewHtml(item, calc);
        } else {
          var mVal = cards[i].querySelector('.sp-lic-card-metric-val');
          if (mVal) mVal.textContent = item.metricSummary;
        }
      }
    }

    var bomTab = root.querySelector('[data-lic-subview-btn="bom"]');
    if (bomTab) {
      bomTab.textContent = '2. Bảng BOM (' + bom.totalLines + ')';
    }

    var presetData = getData();
    var presetMap = presetData.PRESETS_BY_ID || {};
    var presetBtns = root.querySelectorAll('[data-lic-preset]');
    for (var pIdx = 0; pIdx < presetBtns.length; pIdx++) {
      var pBtn = presetBtns[pIdx];
      var pId = pBtn.getAttribute('data-lic-preset');
      var pObj = presetMap[pId];
      setClass(pBtn, 'is-active', Boolean(!state.industryPresetId && pObj && matchesPreset(state, pObj)));
    }
    var indBtns = root.querySelectorAll('[data-lic-industry]');
    for (var iIdx = 0; iIdx < indBtns.length; iIdx++) {
      var iBtn = indBtns[iIdx];
      var iId = iBtn.getAttribute('data-lic-industry');
      setClass(iBtn, 'is-active', Boolean(state.industryPresetId && state.industryPresetId === iId));
      iBtn.setAttribute('aria-pressed', state.industryPresetId === iId ? 'true' : 'false');
    }
    if (state.activeSubView === 'calc') {
      updateSlot(root, 'industry-callout', buildIndustryCalloutHtml(state), bindSummaryRailEvents);
      bindActionEvents(root.querySelector('[data-lic-slot="industry-callout"]'));
    }
  }

  function bindAlertEvents(scope) {
    bindControlList(scope, '[data-lic-add-prereq]', 'click', function (el) {
      var reqId = el.getAttribute('data-lic-add-prereq');
      if (reqId && runtime.state.selectedIds.indexOf(reqId) === -1) {
        runtime.state.selectedIds.push(reqId);
        commitUpdate({ structural: true });
        showToastSafe('Đã bổ sung gói nền tảng vào cấu hình.', 'success');
      }
    });
  }

  function removeFromRailAction(rawToken) {
    if (!rawToken || !runtime.state) return;
    var str = String(rawToken);
    var data = getData();
    var prodMap = data.PRODUCTS_BY_ID || {};
    if (str === 'ndr-hw:reset') {
      if (runtime.state.subOptions) {
        runtime.state.subOptions.ndrSensor = 'vm';
        runtime.state.subOptions.ndrIdsIps = false;
      }
      commitUpdate({ structural: true });
      showToastSafe('Đã chuyển Sophos NDR về Sensor VM (gỡ phần cứng NDR 5500).', 'info');
      return;
    }
    if (str === 'ndr-addon:ndrIdsIps') {
      if (runtime.state.subOptions) {
        runtime.state.subOptions.ndrIdsIps = false;
      }
      commitUpdate({ structural: true });
      showToastSafe('Đã gỡ License IDS/IPS cho Sophos NDR 5500.', 'info');
      return;
    }
    if (str.indexOf('addon:') === 0) {
      var addonKey = str.slice(6);
      if (runtime.state.fwAddons && Object.prototype.hasOwnProperty.call(runtime.state.fwAddons, addonKey)) {
        runtime.state.fwAddons[addonKey] = false;
        var addonObj = data.FIREWALL_ADDONS_BY_ID && data.FIREWALL_ADDONS_BY_ID[addonKey];
        var addonLabel = addonObj ? addonObj.label : addonKey;
        commitUpdate({ structural: true });
        showToastSafe('Đã gỡ tùy chọn ' + addonLabel + ' khỏi BOM.', 'info');
      }
      return;
    }
    var prodId = str.indexOf('product:') === 0 ? str.slice(8) : str;
    var idx = runtime.state.selectedIds.indexOf(prodId);
    if (idx === -1) return;
    runtime.state.selectedIds.splice(idx, 1);
    if (prodId === 'sophos-switch' && runtime.state.infra) {
      runtime.state.infra.switchQty = 0;
    } else if (prodId === 'sophos-wireless' && runtime.state.infra) {
      runtime.state.infra.apQty = 0;
    }
    var prodName = (prodMap[prodId] && prodMap[prodId].name) || prodId;
    commitUpdate({ structural: true });
    showToastSafe('Đã loại ' + prodName + ' khỏi cấu hình BOM.', 'info');
  }

  function bindSummaryRailEvents(scope) {
    bindControlList(scope, '[data-lic-open-product]', 'click', function (el) {
      openProductSafe(el.getAttribute('data-lic-open-product'));
    });
    bindControlList(scope, '[data-lic-rail-remove]', 'click', function (el) {
      removeFromRailAction(el.getAttribute('data-lic-rail-remove'));
    });
    bindControlList(scope, '[data-lic-subview-btn]', 'click', function (el) {
      runtime.state.activeSubView = el.getAttribute('data-lic-subview-btn') || 'calc';
      commitUpdate({ structural: true });
    });
  }

  function bindActionEvents(scope) {
    bindControlList(scope, '[data-lic-action]', 'click', function (el) {
      var action = el.getAttribute('data-lic-action');
      if (action === 'copy-bom-text') {
        copyBomTextAction();
      } else if (action === 'export-bom-csv') {
        exportBomCsvAction();
      } else if (action === 'print-bom' || action === 'print-proposal') {
        printBomAction();
      } else if (action === 'clear-industry') {
        runtime.state.industryPresetId = '';
        commitUpdate({ structural: true });
        showToastSafe('Đã gỡ mẫu ngành, giữ nguyên thông số đang cấu hình.', 'info');
      } else if (action === 'clear-proposal-meta') {
        runtime.state.proposalMeta = {
          customerName: '',
          consultantName: '',
          projectNote: '',
          includeTechAppendix: false
        };
        commitUpdate({ structural: true });
        showToastSafe('Đã xóa thông tin tùy biến khách hàng trên Hồ sơ Đề xuất.', 'info');
      } else if (action === 'reset-default') {
        runtime.state = getDefaultState();
        commitUpdate({ structural: true });
        showToastSafe('Đã khôi phục cấu hình mặc định (100 Users / 10 Servers).', 'info');
      } else if (action === 'add-branch') {
        setBranchCountTarget(runtime.state.branches.length + 1);
        commitUpdate({ structural: true });
      } else if (action === 'apply-even-users') {
        applyEvenUsersAcrossSites();
        commitUpdate({ structural: true });
        showToastSafe('Đã chia đều tổng Users cho HO và các chi nhánh.', 'info');
      }
    });

    bindControlList(scope, '[data-lic-copy-section]', 'click', function (el) {
      copyBomSectionAction(el.getAttribute('data-lic-copy-section'));
    });
  }

  function bindBomSlotEvents(scope) {
    bindActionEvents(scope);
    bindAlertEvents(scope);
    bindControlList(scope, '[data-lic-open-product]', 'click', function (el) {
      openProductSafe(el.getAttribute('data-lic-open-product'));
    });
  }

  function bindGroupEvents(scope) {
    bindControlList(scope, '[data-lic-group-filter]', 'click', function (el) {
      runtime.state.activeGroup = el.getAttribute('data-lic-group-filter') || 'all';
      commitUpdate({ structural: true });
    });

    bindControlList(scope, '[data-lic-product]', 'click', function (el) {
      toggleProductSelection(el.getAttribute('data-lic-product'));
      commitUpdate({ structural: true });
    });

    bindControlList(scope, '[data-lic-open-product]', 'click', function (el) {
      openProductSafe(el.getAttribute('data-lic-open-product'));
    });

    bindControlList(scope, '[data-lic-opt-mdr]', 'click', function (el) {
      runtime.state.subOptions.mdrTier = el.getAttribute('data-lic-opt-mdr');
      commitUpdate({ structural: true });
    });

    bindControlList(scope, '[data-lic-opt-email]', 'click', function (el) {
      runtime.state.subOptions.emailTier = el.getAttribute('data-lic-opt-email');
      commitUpdate({ structural: true });
    });

    bindControlList(scope, '[data-lic-opt-mobile]', 'click', function (el) {
      runtime.state.subOptions.mobileTier = el.getAttribute('data-lic-opt-mobile');
      commitUpdate({ structural: true });
    });

    bindControlList(scope, '[data-lic-siem-pill]', 'click', function (el) {
      runtime.state.subOptions.siemRetention = el.getAttribute('data-lic-siem-pill');
      commitUpdate({ structural: true });
    });

    bindControlList(scope, '[data-lic-opt-ndr-sensor]', 'click', function (el) {
      var nextSensor = el.getAttribute('data-lic-opt-ndr-sensor') || 'vm';
      runtime.state.subOptions.ndrSensor = nextSensor;
      if (nextSensor === 'vm') {
        runtime.state.subOptions.ndrIdsIps = false;
      } else {
        runtime.state.subOptions.ndrHwQty = clampInt(runtime.state.subOptions.ndrHwQty, 1, 100, 1);
        if (runtime.state.selectedIds.indexOf('sophos-ndr') === -1) {
          runtime.state.selectedIds.push('sophos-ndr');
        }
      }
      commitUpdate({ structural: true });
    });

    bindControlList(scope, '[data-lic-opt-ndr-idsips]', 'click', function () {
      var nextIdsIps = !Boolean(runtime.state.subOptions.ndrIdsIps);
      runtime.state.subOptions.ndrIdsIps = nextIdsIps;
      if (nextIdsIps) {
        var switchedToHw = false;
        if (runtime.state.subOptions.ndrSensor !== 'ndr-5500-copper' &&
            runtime.state.subOptions.ndrSensor !== 'ndr-5500-fiber') {
          runtime.state.subOptions.ndrSensor = 'ndr-5500-copper';
          switchedToHw = true;
        }
        runtime.state.subOptions.ndrHwQty = clampInt(runtime.state.subOptions.ndrHwQty, 1, 100, 1);
        if (runtime.state.selectedIds.indexOf('sophos-ndr') === -1) {
          runtime.state.selectedIds.push('sophos-ndr');
        }
        if (switchedToHw) {
          showToastSafe('Đã tự động chọn phần cứng Sophos NDR 5500 (Copper) để đi kèm License IDS/IPS.', 'info');
        }
      }
      commitUpdate({ structural: true });
    });

    bindControlList(scope, '[data-lic-ndr-qty-step]', 'click', function (el) {
      var delta = parseInt(el.getAttribute('data-lic-ndr-qty-step'), 10) || 0;
      var curQty = clampInt(runtime.state.subOptions.ndrHwQty, 1, 100, 1);
      runtime.state.subOptions.ndrHwQty = clampInt(curQty + delta, 1, 100, 1);
      commitUpdate({ structural: true });
    });

    bindControlList(scope, '[data-lic-input="ndrHwQty"]', 'input', function (el) {
      runtime.state.subOptions.ndrHwQty = clampInt(el.value, 1, 100, 1);
      commitUpdate({ structural: false, activeInputKey: 'ndrHwQty' });
    });

    bindControlList(scope, '[data-lic-qty-step]', 'click', function (el) {
      var raw = String(el.getAttribute('data-lic-qty-step') || '');
      var parts = raw.split(':');
      var key = parts[0];
      var delta = parseInt(parts[1], 10) || 0;
      var targetProd = key === 'switchQty' ? 'sophos-switch' : 'sophos-wireless';
      var nextVal = Math.max(0, (runtime.state.infra[key] || 0) + delta);
      runtime.state.infra[key] = nextVal;
      var pIdx = runtime.state.selectedIds.indexOf(targetProd);
      if (nextVal > 0 && pIdx === -1) {
        runtime.state.selectedIds.push(targetProd);
      } else if (nextVal === 0 && pIdx !== -1) {
        runtime.state.selectedIds.splice(pIdx, 1);
      }
      commitUpdate({ structural: true });
    });

    function handleInfraQtyInput(el) {
      var key = el.getAttribute('data-lic-input');
      if (key !== 'switchQty' && key !== 'apQty') return;
      var nextVal = clampInt(el.value, 0, 10000, 0);
      var targetProd = key === 'switchQty' ? 'sophos-switch' : 'sophos-wireless';
      runtime.state.infra[key] = nextVal;
      var pIdx = runtime.state.selectedIds.indexOf(targetProd);
      if (nextVal > 0 && pIdx === -1) {
        runtime.state.selectedIds.push(targetProd);
      } else if (nextVal === 0 && pIdx !== -1) {
        runtime.state.selectedIds.splice(pIdx, 1);
      }
      commitUpdate({ structural: false, activeInputKey: key });
    }
    bindControlList(scope, '[data-lic-input="switchQty"]', 'input', handleInfraQtyInput);
    bindControlList(scope, '[data-lic-input="apQty"]', 'input', handleInfraQtyInput);
  }

  function bindAllEvents(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;

    function handleScaleInput(el) {
      var key = el.getAttribute('data-lic-input');
      if (key === 'users') {
        runtime.state.users = clampInt(el.value, 1, 1000000, 1);
        runtime.state.hoUsers = runtime.state.users;
        commitUpdate({ structural: false, activeInputKey: 'users' });
      } else if (key === 'servers') {
        runtime.state.servers = clampInt(el.value, 0, 1000000, 0);
        commitUpdate({ structural: false, activeInputKey: 'servers' });
      } else if (key === 'branch-count') {
        setBranchCountTarget(clampInt(el.value, 0, 50, runtime.state.branches.length));
        commitUpdate({ structural: false, activeInputKey: 'branch-count' });
      }
    }
    bindControlList(root, '[data-lic-input="users"]', 'input', handleScaleInput);
    bindControlList(root, '[data-lic-input="servers"]', 'input', handleScaleInput);
    bindControlList(root, '[data-lic-input="branch-count"]', 'input', handleScaleInput);

    bindControlList(root, '[data-lic-scale-step]', 'click', function (el) {
      var raw = String(el.getAttribute('data-lic-scale-step') || '');
      var parts = raw.split(':');
      var key = parts[0];
      var delta = parseInt(parts[1], 10) || 0;
      if (key === 'users' && !runtime.state.multiSite) {
        var nextU = clampInt((runtime.state.users || 100) + delta, 1, 1000000, 1);
        runtime.state.users = nextU;
        runtime.state.hoUsers = nextU;
        commitUpdate({ structural: true });
      } else if (key === 'servers') {
        var nextS = clampInt((runtime.state.servers || 0) + delta, 0, 1000000, 0);
        runtime.state.servers = nextS;
        commitUpdate({ structural: true });
      }
    });

    bindControlList(root, '[data-lic-branch-count-step]', 'click', function (el) {
      var delta = parseInt(el.getAttribute('data-lic-branch-count-step'), 10) || 0;
      setBranchCountTarget((runtime.state.branches ? runtime.state.branches.length : 0) + delta);
      commitUpdate({ structural: true });
    });

    bindControlList(root, '[data-lic-term]', 'click', function (el) {
      runtime.state.term = el.getAttribute('data-lic-term') || '1y';
      commitUpdate({ structural: true });
    });

    bindControlList(root, '[data-lic-preset]', 'click', function (el) {
      var presetId = el.getAttribute('data-lic-preset');
      var data = getData();
      var preset = data.PRESETS_BY_ID && data.PRESETS_BY_ID[presetId];
      if (!preset || !preset.state) return;
      var subView = runtime.state.activeSubView;
      var activeGroup = runtime.state.activeGroup;
      var propMeta = runtime.state.proposalMeta ? cloneJson(runtime.state.proposalMeta) : undefined;
      runtime.state = cloneJson(preset.state);
      runtime.state.industryPresetId = '';
      runtime.state.activeSubView = subView;
      runtime.state.activeGroup = activeGroup;
      if (propMeta) runtime.state.proposalMeta = propMeta;
      commitUpdate({ structural: true });
      showToastSafe('Đã áp dụng mẫu cấu hình ' + preset.label + '.', 'info');
    });

    bindControlList(root, '[data-lic-industry]', 'click', function (el) {
      var indId = el.getAttribute('data-lic-industry');
      var data = getData();
      var ind = data.INDUSTRY_PRESETS_BY_ID && data.INDUSTRY_PRESETS_BY_ID[indId];
      if (!ind || !ind.state) return;
      var subView = runtime.state.activeSubView;
      var activeGroup = runtime.state.activeGroup;
      var propMeta = runtime.state.proposalMeta ? cloneJson(runtime.state.proposalMeta) : undefined;
      runtime.state = cloneJson(ind.state);
      runtime.state.industryPresetId = ind.id;
      runtime.state.activeSubView = subView;
      runtime.state.activeGroup = activeGroup;
      if (propMeta) runtime.state.proposalMeta = propMeta;
      commitUpdate({ structural: true });
      showToastSafe('Đã nạp bộ mẫu ngành ' + ind.label + '.', 'success');
    });

    bindControlList(root, '[data-lic-prop-input]', 'input', function (el) {
      var key = el.getAttribute('data-lic-prop-input');
      if (!key) return;
      if (!runtime.state.proposalMeta || typeof runtime.state.proposalMeta !== 'object') {
        runtime.state.proposalMeta = { customerName: '', consultantName: '', projectNote: '', includeTechAppendix: false };
      }
      var maxLen = key === 'projectNote' ? 360 : (key === 'customerName' ? 140 : 100);
      runtime.state.proposalMeta[key] = String(el.value || '').slice(0, maxLen);
      commitUpdate({ structural: false, activeInputKey: 'proposal-meta' });
    });

    bindControlList(root, '[data-lic-prop-toggle]', 'click', function (el) {
      var target = el.getAttribute('data-lic-prop-toggle');
      if (target !== 'appendix') return;
      if (!runtime.state.proposalMeta || typeof runtime.state.proposalMeta !== 'object') {
        runtime.state.proposalMeta = { customerName: '', consultantName: '', projectNote: '', includeTechAppendix: false };
      }
      runtime.state.proposalMeta.includeTechAppendix = !runtime.state.proposalMeta.includeTechAppendix;
      commitUpdate({ structural: true });
    });

    bindControlList(root, '[data-lic-subview-btn]', 'click', function (el) {
      runtime.state.activeSubView = el.getAttribute('data-lic-subview-btn') || 'calc';
      commitUpdate({ structural: true });
    });

    bindActionEvents(root);

    bindControlList(root, '[data-lic-multisite]', 'click', function (el) {
      var mode = el.getAttribute('data-lic-multisite') || 'toggle';
      var nextMulti;
      if (mode === 'single') {
        nextMulti = false;
      } else if (mode === 'multi') {
        nextMulti = true;
      } else {
        nextMulti = !runtime.state.multiSite;
      }
      if (nextMulti === Boolean(runtime.state.multiSite) && mode !== 'toggle') {
        return;
      }
      runtime.state.multiSite = nextMulti;
      if (nextMulti) {
        runtime.state.hoUsers = runtime.lastCalc ? runtime.lastCalc.hoUsers : runtime.state.users;
        if (!Array.isArray(runtime.state.branches) || runtime.state.branches.length === 0) {
          runtime.state.branches = [
            { id: 'branch-1', name: 'Chi nhánh 1', users: 25, ha: 'single' }
          ];
        }
      } else {
        runtime.state.users = runtime.lastCalc ? runtime.lastCalc.totalUsers : runtime.state.hoUsers;
        runtime.state.hoUsers = runtime.state.users;
      }
      commitUpdate({ structural: true });
    });

    bindControlList(root, '[data-lic-fw-pkg]', 'click', function (el) {
      runtime.state.fwPackage = el.getAttribute('data-lic-fw-pkg') || 'xstream';
      commitUpdate({ structural: true });
    });

    bindControlList(root, '[data-lic-fw-addon]', 'click', function (el) {
      var addonKey = el.getAttribute('data-lic-fw-addon');
      if (!addonKey) return;
      if (!runtime.state.fwAddons || typeof runtime.state.fwAddons !== 'object') {
        runtime.state.fwAddons = { emailProtection: false, webServerProtection: false };
      }
      var nextVal = !runtime.state.fwAddons[addonKey];
      runtime.state.fwAddons[addonKey] = nextVal;
      if (nextVal && runtime.state.selectedIds.indexOf('sophos-firewall') === -1) {
        runtime.state.selectedIds.push('sophos-firewall');
      }
      commitUpdate({ structural: true });
    });

    bindSummaryRailEvents(root);
    bindBomSlotEvents(root);
    bindBranchRowEvents(root);
    bindFwBandwidthEvents(root);
    bindAlertEvents(root);
    bindGroupEvents(root);
  }

  function loadInitialState(snapshot) {
    if (snapshot && snapshot.licensingState && typeof snapshot.licensingState === 'object') {
      return normalizeState(snapshot.licensingState);
    }
    if (runtime.state) {
      return normalizeState(runtime.state);
    }
    var saved = safeStorageGet(STORAGE_KEY);
    if (saved) {
      try {
        var parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return normalizeState(parsed);
        }
      } catch (e) {}
    }
    return getDefaultState();
  }

  function render(containerEl, snapshot, callbacks) {
    if (!containerEl) return;
    runtime.mounted = true;
    runtime.containerEl = containerEl;
    runtime.snapshot = snapshot || {};
    runtime.callbacks = callbacks || {};
    runtime.state = loadInitialState(runtime.snapshot);
    runtime.lastCalc = calculate(runtime.state);
    runtime.lastBom = buildBom(runtime.lastCalc);

    containerEl.innerHTML = buildWorkspaceHtml(runtime.state, runtime.lastCalc, runtime.lastBom);
    bindAllEvents(containerEl);
  }

  function unmount() {
    if (runtime.containerEl && typeof runtime.containerEl.removeEventListener === 'function') {
      // No root-level listener attached; reserved safe cleanup hook
    }
    runtime.mounted = false;
    runtime.containerEl = null;
    runtime.callbacks = {};
  }

  SP.Licensing = {
    getDefaultState: getDefaultState,
    calculate: calculate,
    evaluateBandwidth: evaluateFirewallBandwidth,
    buildBom: buildBom,
    formatBomSectionText: formatBomSectionText,
    formatBomText: formatBomText,
    formatBomCsv: formatBomCsv,
    render: render,
    unmount: unmount
  };
})(window.SP);
