window.SP = window.SP || {};

(function (SP) {
  'use strict';

  var DEFAULT_STAGE_VIEWBOX = { x: 0, y: 0, w: 1580, h: 1005 };

  var SIM_TONE_COLORS = {
    green: { stroke: '#059669', dot: '#059669', bgFill: '#FFFFFF', textFill: '#065F46' },
    amber: { stroke: '#D97706', dot: '#D97706', bgFill: '#FFFBEB', textFill: '#92400E' },
    red: { stroke: '#DC2626', dot: '#DC2626', bgFill: '#FEF2F2', textFill: '#991B1B' },
    blue: { stroke: '#005BC8', dot: '#005BC8', bgFill: '#EFF6FF', textFill: '#1E3A8A' },
    purple: { stroke: '#7C3AED', dot: '#7C3AED', bgFill: '#F5F3FF', textFill: '#5B21B6' }
  };

  var runtime = {
    mounted: false,
    activeModelId: null,
    containerEl: null,
    workspaceEl: null,
    stageEl: null,
    svgEl: null,
    inspectorEl: null,
    hudZoomEl: null,
    playBtnEl: null,
    wideBtnEl: null,
    scenarioMenuEl: null,
    scenarioTriggerEl: null,
    scenarioPickerEl: null,
    scenarioMenuOpen: false,
    modelBtnsById: {},
    scenarioPickBtnsById: {},
    simBtns: [],
    connBadgeById: {},
    presetBtnsById: {},
    storyBtnsById: {},
    layerBtnsById: {},
    visualBtnsByKey: {},
    zoneElsById: {},
    connElsById: {},
    nodeElsById: {},
    packetItems: [],
    connPathById: {},
    topology: null,
    simulator: null,
    simStateById: {},
    activeSimState: null,
    normZones: [],
    normNodes: [],
    normConns: [],
    normFlows: [],
    snapshot: null,
    callbacks: {},
    nodeById: {},
    connById: {},
    presetById: {},
    storyStepById: {},
    layerVisible: {},
    connectionsVisible: true,
    trafficVisible: true,
    isFlowPaused: false,
    isInspectorCollapsed: false,
    activeStoryStep: 'all',
    selectedNodeId: null,
    hoveredNodeId: null,
    activePresetId: 'overview',
    baseViewBox: { x: 0, y: 0, w: 1580, h: 1005 },
    curViewBox: { x: 0, y: 0, w: 1580, h: 1005 },
    vbTween: null,
    dragState: null,
    suppressClickUntilMs: 0,
    rafId: 0,
    rafDepth: 0,
    flowClockSec: 0,
    lastTickMs: 0,
    suppressRouteSync: false,
    pendingRouteParams: null,
    hashEnabled: false,
    boundHandlers: {}
  };

  function escapeHtml(str) {
    if (SP.DiagramInspector && typeof SP.DiagramInspector.escapeHtml === 'function') {
      return SP.DiagramInspector.escapeHtml(str);
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function setClass(el, cls, active) {
    if (!el || !el.classList) return;
    if (active) {
      el.classList.add(cls);
    } else {
      el.classList.remove(cls);
    }
  }

  function removeClassesWithPrefix(el, prefix) {
    if (!el || !el.classList || typeof el.className !== 'string') return;
    var parts = el.className.split(/\s+/).filter(Boolean);
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].indexOf(prefix) === 0) {
        el.classList.remove(parts[i]);
      }
    }
  }

  function nowMs() {
    var perf = typeof performance !== 'undefined'
      ? performance
      : (typeof window !== 'undefined' ? window.performance : null);
    if (perf && typeof perf.now === 'function') {
      return perf.now();
    }
    return Date.now();
  }

  function cloneVb(vb) {
    return { x: vb.x, y: vb.y, w: vb.w, h: vb.h };
  }

  function getSprites() {
    return SP.DiagramSprites || SP.Network3DModels || null;
  }

  function getLayout() {
    return SP.DiagramLayout || SP.Network3DModels || null;
  }

  function buildFallbackModels() {
    var list = [];
    if (Array.isArray(SP.DEPLOYMENT_MODELS) && SP.DEPLOYMENT_MODELS.length) {
      for (var i = 0; i < SP.DEPLOYMENT_MODELS.length; i++) {
        var dm = SP.DEPLOYMENT_MODELS[i];
        if (!dm || !dm.id) continue;
        var topo = dm.topology || (dm.topologyKey ? SP[dm.topologyKey] : null);
        if (!topo) continue;
        list.push({
          id: dm.id,
          order: typeof dm.order === 'number' ? dm.order : (i + 1),
          group: dm.group || 'default',
          groupLabel: dm.groupLabel || 'Kịch bản Kiến trúc',
          badge: dm.badge || ('Mô hình ' + (i + 1)),
          label: dm.label || dm.shortLabel || dm.id,
          shortLabel: dm.shortLabel || dm.label || dm.id,
          description: dm.description || '',
          topology: topo
        });
      }
    }
    if (!list.length && SP.NETWORK_3D) {
      var fallbackMeta = SP.NETWORK_3D.meta || {};
      list.push({
        id: fallbackMeta.id || 'default',
        order: 1,
        group: 'default',
        groupLabel: 'Kịch bản Kiến trúc',
        badge: 'Mô hình 1',
        label: fallbackMeta.inspectorTitle || fallbackMeta.title || 'Hạ tầng Bảo mật Mạng',
        shortLabel: 'Hạ tầng Mạng',
        description: fallbackMeta.subtitle || '',
        topology: SP.NETWORK_3D
      });
    }
    return list;
  }

  function getRegistryModels() {
    if (SP.ModelRegistry && typeof SP.ModelRegistry.getAll === 'function') {
      var all = SP.ModelRegistry.getAll();
      if (Array.isArray(all) && all.length) return all;
    }
    return buildFallbackModels();
  }

  function getRegistryGroups() {
    if (SP.ModelRegistry && typeof SP.ModelRegistry.getGroups === 'function') {
      var groups = SP.ModelRegistry.getGroups();
      if (Array.isArray(groups) && groups.length) return groups;
    }
    var list = getRegistryModels();
    return list.length ? [{ id: 'default', label: 'Kịch bản Kiến trúc', items: list }] : [];
  }

  function getModelEntry(modelId) {
    if (!modelId) return null;
    if (SP.ModelRegistry && typeof SP.ModelRegistry.getById === 'function') {
      var found = SP.ModelRegistry.getById(modelId);
      if (found) return found;
    }
    var list = getRegistryModels();
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === modelId) return list[i];
    }
    return null;
  }

  function getDefaultModelId() {
    if (SP.ModelRegistry && typeof SP.ModelRegistry.getDefaultId === 'function') {
      var defId = SP.ModelRegistry.getDefaultId();
      if (defId) return defId;
    }
    var list = getRegistryModels();
    return list.length && list[0] ? list[0].id : null;
  }

  function getActiveModelId() {
    if (runtime.activeModelId && getModelEntry(runtime.activeModelId)) {
      return runtime.activeModelId;
    }
    return getDefaultModelId();
  }

  function getActiveRawTopology() {
    var entry = getModelEntry(getActiveModelId());
    return (entry && entry.topology) || SP.NETWORK_3D || null;
  }

  function resolveModelTopology(rawTopology) {
    if (!rawTopology) return null;
    var Layout = getLayout();
    if (Layout && typeof Layout.resolveTopology === 'function') {
      return Layout.resolveTopology(rawTopology);
    }
    return rawTopology;
  }

  function parseViewBoxVal(raw, fallback) {
    var fb = fallback || DEFAULT_STAGE_VIEWBOX;
    if (typeof raw === 'string') {
      var parts = raw.trim().split(/[\s,]+/);
      if (parts.length >= 4) {
        var sw = Number(parts[2]);
        var sh = Number(parts[3]);
        if (sw > 0 && sh > 0) {
          return {
            x: Number(parts[0]) || 0,
            y: Number(parts[1]) || 0,
            w: sw,
            h: sh
          };
        }
      }
    } else if (Array.isArray(raw) && raw.length >= 4) {
      var aw = Number(raw[2]);
      var ah = Number(raw[3]);
      if (aw > 0 && ah > 0) {
        return {
          x: Number(raw[0]) || 0,
          y: Number(raw[1]) || 0,
          w: aw,
          h: ah
        };
      }
    } else if (raw && typeof raw === 'object' && typeof raw.w === 'number' && typeof raw.h === 'number') {
      return {
        x: typeof raw.x === 'number' ? raw.x : 0,
        y: typeof raw.y === 'number' ? raw.y : 0,
        w: raw.w > 0 ? raw.w : fb.w,
        h: raw.h > 0 ? raw.h : fb.h
      };
    }
    return { x: fb.x, y: fb.y, w: fb.w, h: fb.h };
  }

  function getBaseViewBox(topology) {
    var topo = topology || runtime.topology || getActiveRawTopology();
    var Sprites = getSprites();
    var fb = (Sprites && Sprites.STAGE_VIEWBOX) || DEFAULT_STAGE_VIEWBOX;
    if (topo && topo.meta && topo.meta.stageViewBox) {
      return parseViewBoxVal(topo.meta.stageViewBox, fb);
    }
    return parseViewBoxVal(fb, DEFAULT_STAGE_VIEWBOX);
  }

  function getActivePresetsList(topology) {
    if (topology && Array.isArray(topology.cameraPresets) && topology.cameraPresets.length) {
      return topology.cameraPresets;
    }
    var vb = getBaseViewBox(topology);
    return [{ id: 'overview', label: 'Overview', viewBox: [vb.x, vb.y, vb.w, vb.h] }];
  }

  function getActiveStoryStepsList(topology) {
    if (topology && Array.isArray(topology.storySteps)) {
      return topology.storySteps;
    }
    return [];
  }

  function getPresetViewBoxObj(preset) {
    if (preset && preset.viewBox != null) {
      var parsed = parseViewBoxVal(preset.viewBox, runtime.baseViewBox);
      return {
        x: parsed.x,
        y: parsed.y,
        w: Math.max(100, parsed.w),
        h: Math.max(100, parsed.h)
      };
    }
    return cloneVb(runtime.baseViewBox);
  }

  function normalizeSimulatorSpec(topology) {
    if (!topology) return null;
    if (topology.simulator && Array.isArray(topology.simulator.states) && topology.simulator.states.length) {
      var sim = topology.simulator;
      return {
        id: sim.id || 'sim',
        label: sim.label || 'Mô phỏng:',
        queryParam: sim.queryParam || 'sim',
        defaultState: sim.defaultState || sim.states[0].id,
        states: sim.states
      };
    }
    var meta = topology.meta || {};
    if (meta.heartbeatScenarios && typeof meta.heartbeatScenarios === 'object') {
      var hb = meta.heartbeatScenarios;
      var order = ['green', 'yellow', 'red'];
      var states = [];
      for (var i = 0; i < order.length; i++) {
        var key = order[i];
        var sc = hb[key];
        if (!sc) continue;
        var tone = key === 'yellow' ? 'amber' : key;
        var toneCfg = SIM_TONE_COLORS[tone] || SIM_TONE_COLORS.green;
        var stateDef = {
          id: key,
          tone: tone,
          buttonLabel: key === 'green' ? '● Xanh: Bình thường' : (key === 'yellow' ? '▲ Vàng: Nghi ngờ' : '■ Đỏ: Cô lập Tự động'),
          shortLabel: key === 'green' ? '● Xanh' : (key === 'yellow' ? '▲ Vàng' : '■ Đỏ'),
          cardBadge: sc.badge || sc.pillText || '',
          title: sc.title || '',
          statusSummary: sc.statusSummary || '',
          actions: Array.isArray(sc.actions) ? sc.actions : [],
          badgeOverrides: {
            'conn-heartbeat': {
              text: sc.pillText || '',
              stroke: toneCfg.stroke,
              dot: toneCfg.dot,
              textFill: toneCfg.textFill,
              bgFill: toneCfg.bgFill
            }
          }
        };
        if (key === 'yellow') {
          stateDef.nodeStates = { 'hybrid-laptops': 'warning' };
          stateDef.highlightNodeIds = ['ep-engine', 'edr-engine', 'sync-firewall', 'hybrid-laptops'];
          stateDef.highlightConnIds = ['conn-heartbeat', 'conn-single-agent', 'conn-edr-users'];
        } else if (key === 'red') {
          stateDef.nodeStates = { 'hybrid-laptops': 'compromised' };
          stateDef.zoneStates = { 'zone-servers': 'protected' };
          stateDef.highlightNodeIds = ['ep-engine', 'edr-engine', 'sync-firewall', 'hybrid-laptops', 'dc-servers', 'cloud-servers'];
          stateDef.highlightConnIds = ['conn-heartbeat', 'conn-auto-isolate', 'conn-lateral-guard', 'conn-edr-users'];
        }
        states.push(stateDef);
      }
      if (states.length) {
        return {
          id: 'heartbeat',
          label: 'Mô phỏng Heartbeat™:',
          queryParam: 'sim',
          defaultState: 'green',
          states: states
        };
      }
    }
    return null;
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

  function inferNodeIconKey(node) {
    if (node && node.iconKey) return node.iconKey;
    var t = (node && (node.modelType || node.type || node.id)) || '';
    if (t === 'sophos-fusion' || t === 'fusion') return 'shield';
    if (t === 'secops-endpoint' || t === 'users' || t === 'secops-workstations') return 'endpoint';
    if (t === 'secops-edr') return 'edr';
    if (t === 'secops-xdr') return 'xdr';
    if (t === 'secops-mdr') return 'mdr';
    if (t === 'firewall' || t === 'secops-firewall') return 'firewall';
    if (t === 'servers' || t === 'secops-servers') return 'server';
    if (t === 'ecosystem-sources' || t === 'secops-ecosystem') return 'cloud';
    if (t === 'threat-cloud' || t === 'secops-threats') return 'shield';
    return 'shield';
  }

  function inferNodeAccent(node) {
    if (node && node.accentColor) return node.accentColor;
    var layerId = (node && (node.layerId || node.layer)) || '';
    var map = {
      fusion: '#4F46E5',
      assets: '#475569',
      ep: '#2563EB',
      edr: '#0284C7',
      xdr: '#7C3AED',
      mdr: '#0F766E',
      fw: '#005BC8',
      firewall: '#005BC8',
      remote: '#7C3AED',
      ndr: '#D97706',
      switch: '#2563EB',
      wireless: '#059669'
    };
    return map[layerId] || '#005BC8';
  }

  function normalizeZone(zone) {
    var out = {};
    var k;
    for (k in zone) {
      if (Object.prototype.hasOwnProperty.call(zone, k)) {
        out[k] = zone[k];
      }
    }
    if (!out.tagLabel) {
      out.tagLabel = out.badge || out.label || '';
    }
    if (!out.layerId && out.layer) {
      out.layerId = out.layer;
    }
    return out;
  }

  function normalizeNode(node) {
    var out = {};
    var k;
    for (k in node) {
      if (Object.prototype.hasOwnProperty.call(node, k)) {
        out[k] = node[k];
      }
    }
    if (!Array.isArray(out.svgPos) && typeof out.x === 'number' && typeof out.y === 'number') {
      out.svgPos = [out.x, out.y];
    }
    if (!out.modelType && out.type) {
      out.modelType = out.type;
    }
    if (!out.layerId && out.layer) {
      out.layerId = out.layer;
    }
    if (!out.name) {
      out.name = out.label || out.plaqueTitle || out.shortLabel || out.id || '';
    }
    if (!out.plaqueTitle) {
      out.plaqueTitle = out.label || out.shortLabel || out.name || out.id || '';
    }
    if (out.plaqueSub == null) {
      out.plaqueSub = out.sublabel || out.badge || '';
    }
    if (!out.shortDescription && out.summary) {
      out.shortDescription = out.summary;
    }
    if (!out.accentColor) {
      out.accentColor = inferNodeAccent(out);
    }
    out.iconKey = inferNodeIconKey(out);
    return out;
  }

  function findClosestNodeToPoint(pt, nodes, preferredLayers) {
    if (!pt || !nodes || !nodes.length) return null;
    var bestId = null;
    var bestScore = Infinity;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var pos = Array.isArray(n.svgPos) ? n.svgPos : null;
      if (!pos || pos.length < 2) continue;
      var dist = Math.hypot(pos[0] - pt[0], pos[1] - pt[1]);
      var layerBonus = (preferredLayers && preferredLayers.indexOf(n.layerId) !== -1) ? -12 : 0;
      var score = dist + layerBonus;
      if (dist <= 240 && score < bestScore) {
        bestScore = score;
        bestId = n.id;
      }
    }
    return bestId;
  }

  function normalizeConnection(conn, normNodes) {
    var out = {};
    var k;
    for (k in conn) {
      if (Object.prototype.hasOwnProperty.call(conn, k)) {
        out[k] = conn[k];
      }
    }
    if (!Array.isArray(out.svgPoints) && Array.isArray(out.points)) {
      out.svgPoints = out.points;
    }
    if (!out.kind && out.type) {
      out.kind = out.type;
    }
    if (!out.midpointLabel && out.tag) {
      out.midpointLabel = out.tag;
    }
    var pts = Array.isArray(out.svgPoints) ? out.svgPoints : [];
    if (!out.from && pts.length >= 2) {
      out.from = findClosestNodeToPoint(pts[0], normNodes, out.layers);
    }
    if (!out.to && pts.length >= 2) {
      out.to = findClosestNodeToPoint(pts[pts.length - 1], normNodes, out.layers);
    }
    return out;
  }

  function synthesizeFlowsFromConns(normConns) {
    var flowStyleMap = {
      'story-step': { color: '#1D4ED8', speed: 0.27, count: 2, kind: 'normal' },
      telemetry: { color: '#6366F1', speed: 0.24, count: 2, kind: 'normal' },
      heartbeat: { color: '#059669', speed: 0.26, count: 2, kind: 'normal' },
      response: { color: '#DC2626', speed: 0.22, count: 3, kind: 'normal' },
      primary: { color: '#EA580C', speed: 0.25, count: 2, kind: 'normal' }
    };
    var flows = [];
    for (var i = 0; i < normConns.length; i++) {
      var c = normConns[i];
      if (!c || !c.id) continue;
      var st = flowStyleMap[c.kind] || { color: '#3B82F6', speed: 0.25, count: 2, kind: 'normal' };
      flows.push({
        id: 'flow-' + c.id,
        label: c.label || c.id,
        kind: st.kind,
        color: st.color,
        connectionIds: [c.id],
        packetCount: st.count,
        speed: st.speed
      });
    }
    return flows;
  }

  function indexTopology(topology) {
    runtime.nodeById = {};
    runtime.connById = {};
    runtime.presetById = {};
    runtime.storyStepById = {};
    runtime.simStateById = {};

    var rawZones = Array.isArray(topology.zones) ? topology.zones : [];
    runtime.normZones = rawZones.map(normalizeZone);

    var rawNodes = Array.isArray(topology.nodes) ? topology.nodes : [];
    runtime.normNodes = rawNodes.map(normalizeNode);
    for (var i = 0; i < runtime.normNodes.length; i++) {
      if (runtime.normNodes[i] && runtime.normNodes[i].id) {
        runtime.nodeById[runtime.normNodes[i].id] = runtime.normNodes[i];
      }
    }

    var rawConns = Array.isArray(topology.connections) ? topology.connections : [];
    runtime.normConns = rawConns.map(function (c) {
      return normalizeConnection(c, runtime.normNodes);
    });
    for (var j = 0; j < runtime.normConns.length; j++) {
      if (runtime.normConns[j] && runtime.normConns[j].id) {
        runtime.connById[runtime.normConns[j].id] = runtime.normConns[j];
      }
    }

    runtime.normFlows = Array.isArray(topology.flows) && topology.flows.length
      ? topology.flows
      : synthesizeFlowsFromConns(runtime.normConns);

    var presets = getActivePresetsList(topology);
    for (var k = 0; k < presets.length; k++) {
      if (presets[k] && presets[k].id) {
        runtime.presetById[presets[k].id] = presets[k];
      }
    }

    var steps = getActiveStoryStepsList(topology);
    for (var s = 0; s < steps.length; s++) {
      if (steps[s] && steps[s].id) {
        runtime.storyStepById[steps[s].id] = steps[s];
      }
    }

    runtime.simulator = normalizeSimulatorSpec(topology);
    if (runtime.simulator && Array.isArray(runtime.simulator.states)) {
      for (var stIdx = 0; stIdx < runtime.simulator.states.length; stIdx++) {
        var st = runtime.simulator.states[stIdx];
        if (st && st.id) {
          runtime.simStateById[st.id] = st;
        }
      }
    }
  }

  function getActiveSimulatorStateObj() {
    if (!runtime.simulator) return null;
    var sid = runtime.activeSimState || runtime.simulator.defaultState;
    if (sid && runtime.simStateById[sid]) return runtime.simStateById[sid];
    return runtime.simulator.states && runtime.simulator.states[0] ? runtime.simulator.states[0] : null;
  }

  function getSimulatorState() {
    if (runtime.simulator) {
      var activeObj = getActiveSimulatorStateObj();
      return (activeObj && activeObj.id) || runtime.simulator.defaultState || 'green';
    }
    return runtime.activeSimState || 'green';
  }

  function isNodeVisible(nodeOrId) {
    var node = typeof nodeOrId === 'string' ? runtime.nodeById[nodeOrId] : nodeOrId;
    if (!node) return false;
    if (node.layerId === 'wan' || !node.layerId) return true;
    if (!Object.prototype.hasOwnProperty.call(runtime.layerVisible, node.layerId)) return true;
    return runtime.layerVisible[node.layerId] !== false;
  }

  function isConnectionVisible(conn) {
    if (!conn || !runtime.connectionsVisible) return false;
    if (Array.isArray(conn.layers) && conn.layers.length) {
      for (var i = 0; i < conn.layers.length; i++) {
        var lid = conn.layers[i];
        if (Object.prototype.hasOwnProperty.call(runtime.layerVisible, lid) && runtime.layerVisible[lid] === false) {
          return false;
        }
      }
    }
    if (conn.from && conn.to) {
      return isNodeVisible(conn.from) && isNodeVisible(conn.to);
    }
    return true;
  }

  function isFlowActive(flow) {
    if (!flow || !runtime.trafficVisible) return false;
    var connIds = Array.isArray(flow.connectionIds) ? flow.connectionIds : [];
    if (!connIds.length) return false;
    for (var i = 0; i < connIds.length; i++) {
      var conn = runtime.connById[connIds[i]];
      if (!conn || !isConnectionVisible(conn)) return false;
    }

    var simObj = getActiveSimulatorStateObj();
    var activeSimId = simObj ? simObj.id : null;
    var isDefaultFlowView = !runtime.selectedNodeId && (!runtime.activeStoryStep || runtime.activeStoryStep === 'all');

    if (Array.isArray(flow.onlyInSimStates) && flow.onlyInSimStates.length) {
      if (runtime.selectedNodeId || !activeSimId || flow.onlyInSimStates.indexOf(activeSimId) === -1) {
        return false;
      }
    }
    if (Array.isArray(flow.excludeInSimStates) && flow.excludeInSimStates.length) {
      if (!runtime.selectedNodeId && activeSimId && flow.excludeInSimStates.indexOf(activeSimId) !== -1) {
        return false;
      }
    }
    if (simObj && simObj.connStates && !runtime.selectedNodeId) {
      for (var bc = 0; bc < connIds.length; bc++) {
        if (simObj.connStates[connIds[bc]] === 'blocked') {
          return false;
        }
      }
    }

    if (!runtime.selectedNodeId && runtime.activeStoryStep && runtime.activeStoryStep !== 'all') {
      var step = runtime.storyStepById[runtime.activeStoryStep];
      if (step && Array.isArray(step.flowIds)) {
        return step.flowIds.indexOf(flow.id) !== -1;
      }
      if (step && Array.isArray(step.connIds)) {
        for (var j = 0; j < connIds.length; j++) {
          if (step.connIds.indexOf(connIds[j]) === -1) return false;
        }
        return true;
      }
    }

    if (
      simObj &&
      isDefaultFlowView &&
      simObj.id !== (runtime.simulator && runtime.simulator.defaultState)
    ) {
      if (Array.isArray(simObj.highlightFlowIds) && simObj.highlightFlowIds.length) {
        return simObj.highlightFlowIds.indexOf(flow.id) !== -1;
      }
      if (Array.isArray(simObj.highlightConnIds) && simObj.highlightConnIds.length) {
        for (var hc = 0; hc < connIds.length; hc++) {
          if (simObj.highlightConnIds.indexOf(connIds[hc]) !== -1) return true;
        }
        return false;
      }
    }

    return true;
  }

  function getDirectNeighbors(nodeId) {
    var neighbors = {};
    var conns = runtime.normConns || [];
    for (var i = 0; i < conns.length; i++) {
      var c = conns[i];
      if (!isConnectionVisible(c)) continue;
      if (c.from === nodeId && c.to) {
        neighbors[c.to] = true;
      } else if (c.to === nodeId && c.from) {
        neighbors[c.from] = true;
      }
    }
    return neighbors;
  }

  function getViewportRect() {
    var target = runtime.svgEl || runtime.stageEl;
    if (target && typeof target.getBoundingClientRect === 'function') {
      var r = target.getBoundingClientRect();
      if (r && r.width > 0 && r.height > 0) {
        return r;
      }
    }
    return {
      left: 0,
      top: 0,
      width: runtime.baseViewBox.w,
      height: runtime.baseViewBox.h
    };
  }

  function getEffectiveZoom(vb) {
    var box = vb || runtime.curViewBox;
    var rect = getViewportRect();
    var overviewScale = Math.min(rect.width / runtime.baseViewBox.w, rect.height / runtime.baseViewBox.h);
    var curScale = Math.min(rect.width / Math.max(1, box.w), rect.height / Math.max(1, box.h));
    if (!overviewScale || overviewScale <= 0) return 1;
    return curScale / overviewScale;
  }

  function clampViewBox(vb) {
    var baseW = runtime.baseViewBox.w;
    var baseH = runtime.baseViewBox.h;
    var w = Math.max(200, Math.min(baseW * 1.45, vb.w));
    var h = Math.max(160, Math.min(baseH * 1.45, vb.h));
    var cx = vb.x + w * 0.5;
    var cy = vb.y + h * 0.5;
    var clampedCx = Math.max(80, Math.min(baseW - 80, cx));
    var clampedCy = Math.max(40, Math.min(baseH - 40, cy));
    return {
      x: clampedCx - w * 0.5,
      y: clampedCy - h * 0.5,
      w: w,
      h: h
    };
  }

  function applyViewBox(vb) {
    if (!runtime.svgEl || !vb) return;
    var str =
      vb.x.toFixed(2) + ' ' +
      vb.y.toFixed(2) + ' ' +
      vb.w.toFixed(2) + ' ' +
      vb.h.toFixed(2);
    runtime.svgEl.setAttribute('viewBox', str);
  }

  function formatZoomHudText() {
    var zoomVal = getEffectiveZoom(runtime.curViewBox);
    var zoomStr = zoomVal.toFixed(1) + 'x';
    var activePreset = runtime.activePresetId ? runtime.presetById[runtime.activePresetId] : null;
    if (activePreset && activePreset.label) {
      return activePreset.label + ' · ' + zoomStr;
    }
    return 'Custom · ' + zoomStr;
  }

  function syncZoomHudLabel() {
    if (runtime.hudZoomEl) {
      runtime.hudZoomEl.textContent = formatZoomHudText();
    }
  }

  function syncModelButtonsUi() {
    var activeId = getActiveModelId();
    var mid;
    for (mid in runtime.modelBtnsById) {
      if (!Object.prototype.hasOwnProperty.call(runtime.modelBtnsById, mid)) continue;
      var btn = runtime.modelBtnsById[mid];
      var isAct = mid === activeId;
      setClass(btn, 'is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }
    for (mid in runtime.scenarioPickBtnsById) {
      if (!Object.prototype.hasOwnProperty.call(runtime.scenarioPickBtnsById, mid)) continue;
      var pBtn = runtime.scenarioPickBtnsById[mid];
      var pAct = mid === activeId;
      setClass(pBtn, 'is-active', pAct);
      pBtn.setAttribute('aria-current', pAct ? 'true' : 'false');
    }
  }

  function syncPresetButtonsUi() {
    var pid;
    for (pid in runtime.presetBtnsById) {
      if (!Object.prototype.hasOwnProperty.call(runtime.presetBtnsById, pid)) continue;
      setClass(runtime.presetBtnsById[pid], 'is-active', pid === runtime.activePresetId);
    }
    syncZoomHudLabel();
  }

  function syncStoryButtonsUi() {
    var sid;
    for (sid in runtime.storyBtnsById) {
      if (!Object.prototype.hasOwnProperty.call(runtime.storyBtnsById, sid)) continue;
      var btn = runtime.storyBtnsById[sid];
      var isAct = sid === runtime.activeStoryStep;
      setClass(btn, 'is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }
  }

  function syncSimulatorUi() {
    var sim = runtime.simulator;
    var activeState = getActiveSimulatorStateObj();
    var activeId = activeState ? activeState.id : null;
    var activeTone = activeState ? resolveSimTone(activeState) : null;

    if (runtime.workspaceEl) {
      removeClassesWithPrefix(runtime.workspaceEl, 'is-sim-');
      removeClassesWithPrefix(runtime.workspaceEl, 'is-hb-');
      if (sim && activeState) {
        setClass(runtime.workspaceEl, 'is-sim-' + activeTone, true);
        setClass(runtime.workspaceEl, 'is-hb-' + activeId, true);
      }
    }

    var i;
    for (i = 0; i < runtime.simBtns.length; i++) {
      var btn = runtime.simBtns[i];
      if (!btn) continue;
      var btnSimId = btn.getAttribute('data-sim-state') || btn.getAttribute('data-heartbeat-sim');
      var isAct = Boolean(activeId && btnSimId === activeId);
      setClass(btn, 'is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }

    if (runtime.inspectorEl) {
      var inspBtns = runtime.inspectorEl.querySelectorAll('[data-sim-state]');
      for (i = 0; i < inspBtns.length; i++) {
        var iBtn = inspBtns[i];
        var iState = iBtn.getAttribute('data-sim-state');
        var iAct = Boolean(activeId && iState === activeId);
        setClass(iBtn, 'is-active', iAct);
        iBtn.setAttribute('aria-pressed', iAct ? 'true' : 'false');
      }
    }
  }

  function syncPlayButtonUi() {
    if (runtime.playBtnEl) {
      var paused = Boolean(runtime.isFlowPaused);
      setClass(runtime.playBtnEl, 'is-paused', paused);
      runtime.playBtnEl.setAttribute('aria-pressed', paused ? 'true' : 'false');
      runtime.playBtnEl.textContent = paused ? '▶ Play' : '⏸ Pause';
    }
    if (runtime.stageEl) {
      setClass(runtime.stageEl, 'is-flow-paused', Boolean(runtime.isFlowPaused));
    }
  }

  function syncInspectorCollapseUi() {
    var collapsed = Boolean(runtime.isInspectorCollapsed);
    if (runtime.workspaceEl) {
      setClass(runtime.workspaceEl, 'is-inspector-collapsed', collapsed);
    }
    if (runtime.wideBtnEl) {
      setClass(runtime.wideBtnEl, 'is-active', collapsed);
      runtime.wideBtnEl.setAttribute('aria-pressed', collapsed ? 'true' : 'false');
      runtime.wideBtnEl.textContent = collapsed ? '◧ Hiện mô tả' : '⤢ Toàn bề ngang';
    }
    syncZoomHudLabel();
  }

  function setInspectorCollapsed(collapsed) {
    runtime.isInspectorCollapsed = Boolean(collapsed);
    if (!runtime.mounted) return;
    syncInspectorCollapseUi();
  }

  function toggleInspector() {
    setInspectorCollapsed(!runtime.isInspectorCollapsed);
  }

  function isInspectorCollapsed() {
    return Boolean(runtime.isInspectorCollapsed);
  }

  function syncToggleButtonsUi() {
    var layerId;
    for (layerId in runtime.layerBtnsById) {
      if (!Object.prototype.hasOwnProperty.call(runtime.layerBtnsById, layerId)) continue;
      var btn = runtime.layerBtnsById[layerId];
      var isOn = runtime.layerVisible[layerId] !== false;
      setClass(btn, 'is-on', isOn);
      btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      var chk = btn.querySelector('.sp-net3d-toggle-check');
      if (chk) chk.textContent = isOn ? '✓' : '';
    }

    var connBtn = runtime.visualBtnsByKey.connections;
    if (connBtn) {
      setClass(connBtn, 'is-on', runtime.connectionsVisible);
      connBtn.setAttribute('aria-pressed', runtime.connectionsVisible ? 'true' : 'false');
      var cChk = connBtn.querySelector('.sp-net3d-toggle-check');
      if (cChk) cChk.textContent = runtime.connectionsVisible ? '✓' : '';
    }

    var trafBtn = runtime.visualBtnsByKey.traffic;
    if (trafBtn) {
      setClass(trafBtn, 'is-on', runtime.trafficVisible);
      trafBtn.setAttribute('aria-pressed', runtime.trafficVisible ? 'true' : 'false');
      var tChk = trafBtn.querySelector('.sp-net3d-toggle-check');
      if (tChk) tChk.textContent = runtime.trafficVisible ? '✓' : '';
    }

    if (runtime.stageEl) {
      setClass(runtime.stageEl, 'is-traffic-off', !runtime.trafficVisible);
    }
  }

  function renderInspector() {
    if (!runtime.inspectorEl) return;
    var selectedNode = runtime.selectedNodeId ? runtime.nodeById[runtime.selectedNodeId] : null;
    var activeStep = runtime.storyStepById[runtime.activeStoryStep] || null;
    var activeModelId = getActiveModelId();
    var modelMeta = getModelEntry(activeModelId);

    var ctx = {
      modelId: activeModelId,
      modelMeta: modelMeta,
      topology: runtime.topology,
      normNodes: runtime.normNodes,
      nodeById: runtime.nodeById,
      snapshot: runtime.snapshot,
      simulator: runtime.simulator,
      activeSimState: getSimulatorState(),
      activeStoryStep: activeStep,
      selectedNode: selectedNode,
      callbacks: {
        onSelectNode: function (targetId) {
          selectNode(targetId);
        },
        onClearSelection: function () {
          clearSelection();
        },
        onOpenProduct: function (pid) {
          if (pid && runtime.callbacks && typeof runtime.callbacks.onOpenProduct === 'function') {
            runtime.callbacks.onOpenProduct(pid);
          }
        },
        onSetSimState: function (nextState) {
          setSimulatorState(nextState);
        },
        onToggleInspector: function () {
          toggleInspector();
        }
      }
    };

    if (SP.DiagramInspector && typeof SP.DiagramInspector.render === 'function') {
      SP.DiagramInspector.render(runtime.inspectorEl, ctx);
    }
  }

  function computeConnectionSvgPoints(conn) {
    if (conn && Array.isArray(conn.svgPoints) && conn.svgPoints.length >= 2) {
      return conn.svgPoints;
    }
    if (conn && Array.isArray(conn.points) && conn.points.length >= 2) {
      return conn.points;
    }
    var fromNode = conn && conn.from ? runtime.nodeById[conn.from] : null;
    var toNode = conn && conn.to ? runtime.nodeById[conn.to] : null;
    var cx = runtime.baseViewBox.x + runtime.baseViewBox.w * 0.5;
    var cy = runtime.baseViewBox.y + runtime.baseViewBox.h * 0.5;
    var p1 = (fromNode && Array.isArray(fromNode.svgPos)) ? fromNode.svgPos : [cx, cy];
    var p2 = (toNode && Array.isArray(toNode.svgPos)) ? toNode.svgPos : [cx, cy];
    return [p1, p2];
  }

  function computeFlowSegments(flow) {
    var pathInfos = [];
    var lengths = [];
    var totalLen = 0;
    var connIds = Array.isArray(flow.connectionIds) ? flow.connectionIds : [];

    for (var i = 0; i < connIds.length; i++) {
      var pInfo = runtime.connPathById[connIds[i]];
      if (!pInfo) continue;
      pathInfos.push(pInfo);
      var len = typeof pInfo.totalLength === 'number' && pInfo.totalLength > 0 ? pInfo.totalLength : 1;
      lengths.push(len);
      totalLen += len;
    }

    var ranges = [];
    if (pathInfos.length && totalLen > 0) {
      var acc = 0;
      for (var k = 0; k < pathInfos.length; k++) {
        var start = acc / totalLen;
        acc += lengths[k];
        var end = k === pathInfos.length - 1 ? 1 : (acc / totalLen);
        ranges.push({ start: start, end: end });
      }
    }

    return { pathInfos: pathInfos, ranges: ranges };
  }

  function buildLegendHtml(topology) {
    var meta = (topology && topology.meta) || {};
    var items = [];

    if (Array.isArray(meta.legend) && meta.legend.length) {
      items = meta.legend;
    } else if (meta.legend && typeof meta.legend === 'object' && !Array.isArray(meta.legend)) {
      var legendMap = [
        { key: 'telemetry', kind: 'telemetry', color: '#4F46E5', dashed: false },
        { key: 'dmz', kind: 'dmz', color: '#0284C7', dashed: false },
        { key: 'story', kind: 'story-step', color: '#1D4ED8', dashed: false },
        { key: 'storyStep', kind: 'story-step', color: '#1D4ED8', dashed: false },
        { key: 'heartbeat', kind: 'heartbeat', color: '#059669', dashed: false },
        { key: 'response', kind: 'response', color: '#DC2626', dashed: true }
      ];
      for (var m = 0; m < legendMap.length; m++) {
        var lm = legendMap[m];
        if (meta.legend[lm.key]) {
          items.push({ kind: lm.kind, label: meta.legend[lm.key], color: lm.color, dashed: lm.dashed });
        }
      }
      if (!items.length) {
        var lk;
        for (lk in meta.legend) {
          if (!Object.prototype.hasOwnProperty.call(meta.legend, lk)) continue;
          var val = meta.legend[lk];
          if (typeof val === 'string') {
            items.push({ kind: lk, label: val });
          } else if (val && typeof val === 'object' && val.label) {
            items.push(val);
          }
        }
      }
    }

    if (items.length) {
      return items.map(function (it) {
        var kind = it.kind || it.type || 'normal';
        var col = it.color || (kind === 'response' ? '#DC2626' : (kind === 'heartbeat' ? '#059669' : (kind === 'dmz' ? '#0284C7' : (kind === 'telemetry' ? '#4F46E5' : '#1D4ED8'))));
        var isDashed = Boolean(it.dashed || kind === 'response' || kind === 'span-mirror' || kind === 'mirrored');
        var lineStyle = isDashed
          ? 'height:0;border-top:2px dashed ' + escapeHtml(col)
          : 'background:' + escapeHtml(col);
        return (
          '<div class="sp-net3d-legend-item">' +
          '<span class="sp-net3d-legend-swatch" aria-hidden="true">' +
          '<span class="sp-net3d-swatch-line" style="' + lineStyle + '"></span>' +
          '<span class="sp-net3d-swatch-dot" style="background:' + escapeHtml(col) + '"></span>' +
          '</span>' +
          '<span>' + escapeHtml(it.label || '') + '</span>' +
          '</div>'
        );
      }).join('');
    }

    var legend = meta.trafficLegend || {};
    var normalLabel = legend.normalLabel || 'Lưu lượng mạng chính (Inline / LAN / Wi-Fi)';
    var mirroredLabel = legend.mirroredLabel || 'SPAN / Port Mirror → Sophos NDR';
    return (
      '<div class="sp-net3d-legend-item">' +
      '<span class="sp-net3d-legend-swatch" aria-hidden="true"><span class="sp-net3d-swatch-line sp-net3d-swatch-line--normal"></span><span class="sp-net3d-swatch-dot"></span></span>' +
      '<span>' + escapeHtml(normalLabel) + '</span>' +
      '</div>' +
      '<div class="sp-net3d-legend-item">' +
      '<span class="sp-net3d-legend-swatch" aria-hidden="true"><span class="sp-net3d-swatch-line sp-net3d-swatch-line--span"></span><span class="sp-net3d-swatch-diamond"></span></span>' +
      '<span>' + escapeHtml(mirroredLabel) + '</span>' +
      '</div>'
    );
  }

  function buildSimulatorBarHtml(sim, activeSimState) {
    if (!sim || !Array.isArray(sim.states) || !sim.states.length) return '';
    var isHeartbeat = sim.id === 'heartbeat';
    var buttonsHtml = sim.states.map(function (st) {
      var tone = resolveSimTone(st);
      var isAct = st.id === activeSimState;
      var legacyToneCls = st.id === 'green' || st.id === 'yellow' || st.id === 'red' ? (' is-' + st.id) : '';
      var hbAttr = isHeartbeat ? (' data-heartbeat-sim="' + escapeHtml(st.id) + '"') : '';
      var label = st.buttonLabel || st.shortLabel || st.id;
      return (
        '<button type="button" class="sp-net3d-hb-btn is-sim-' + escapeHtml(tone) + legacyToneCls + (isAct ? ' is-active' : '') + '" ' +
        'data-sim-state="' + escapeHtml(st.id) + '"' + hbAttr + ' aria-pressed="' + (isAct ? 'true' : 'false') + '">' +
        escapeHtml(label) +
        '</button>'
      );
    }).join('');

    return (
      '<div class="sp-net3d-hb-sim" role="group" aria-label="' + escapeHtml(sim.label || 'Mô phỏng kịch bản') + '">' +
      '<span class="sp-net3d-hb-sim-label">' + escapeHtml(sim.label || 'Mô phỏng:') + '</span>' +
      buttonsHtml +
      '</div>'
    );
  }

  function selectQuickModels(allModels, activeModelId) {
    if (allModels.length <= 4) return allModels;
    var quick = allModels.slice(0, 3);
    var hasActive = false;
    for (var i = 0; i < quick.length; i++) {
      if (quick[i] && quick[i].id === activeModelId) {
        hasActive = true;
        break;
      }
    }
    if (!hasActive) {
      var activeEntry = getModelEntry(activeModelId);
      if (activeEntry) quick.push(activeEntry);
    } else if (allModels[3]) {
      quick.push(allModels[3]);
    }
    return quick;
  }

  function buildScenarioMenuHtml(groups, activeModelId) {
    return groups.map(function (grp) {
      var items = Array.isArray(grp.items) ? grp.items : [];
      if (!items.length) return '';
      var itemsHtml = items.map(function (item) {
        var isAct = item.id === activeModelId;
        return (
          '<button type="button" class="sp-net3d-scenario-item' + (isAct ? ' is-active' : '') + '" ' +
          'data-scenario-pick="' + escapeHtml(item.id) + '" aria-current="' + (isAct ? 'true' : 'false') + '">' +
          '<span class="sp-net3d-scenario-item-top">' +
          (item.badge ? '<span class="sp-net3d-model-badge">' + escapeHtml(item.badge) + '</span>' : '') +
          '<span class="sp-net3d-scenario-item-title">' + escapeHtml(item.label || item.shortLabel || item.id) + '</span>' +
          '</span>' +
          (item.description ? '<span class="sp-net3d-scenario-item-desc">' + escapeHtml(item.description) + '</span>' : '') +
          '</button>'
        );
      }).join('');
      return (
        '<div class="sp-net3d-scenario-group">' +
        '<div class="sp-net3d-scenario-group-label">' + escapeHtml(grp.label || grp.id) + '</div>' +
        '<div class="sp-net3d-scenario-group-list">' + itemsHtml + '</div>' +
        '</div>'
      );
    }).join('');
  }

  function buildStageDomHtml(topology) {
    var Sprites = getSprites();
    var Layout = getLayout();
    var activeModelId = getActiveModelId();
    var activeEntry = getModelEntry(activeModelId);
    var meta = topology.meta || {};
    var presets = getActivePresetsList(topology);
    var storySteps = getActiveStoryStepsList(topology);
    var layers = Array.isArray(topology.layers) ? topology.layers : [];
    var zones = runtime.normZones || [];
    var conns = runtime.normConns || [];
    var nodes = runtime.normNodes || [];
    var flows = runtime.normFlows || [];

    runtime.connPathById = {};
    var builtPacketSpecs = [];

    var defsSvg = Sprites && typeof Sprites.renderDefsSvg === 'function' ? Sprites.renderDefsSvg() : '';

    var zonesSvg = zones.map(function (zone) {
      return Sprites && typeof Sprites.renderZoneSvg === 'function' ? Sprites.renderZoneSvg(zone) : '';
    }).join('');

    var connsSvg = conns.map(function (conn) {
      var pts = computeConnectionSvgPoints(conn);
      var pathInfo = Layout && typeof Layout.buildFilletedSvgPath === 'function'
        ? Layout.buildFilletedSvgPath(pts, 14)
        : null;
      if (conn && conn.id && pathInfo) {
        runtime.connPathById[conn.id] = pathInfo;
      }
      return Layout && typeof Layout.renderConnectionSvg === 'function' && pathInfo
        ? Layout.renderConnectionSvg(conn, pathInfo)
        : '';
    }).join('');

    var nodesSvg = nodes.map(function (node) {
      return Sprites && typeof Sprites.renderDeviceNodeSvg === 'function'
        ? Sprites.renderDeviceNodeSvg(node)
        : '';
    }).join('');

    var packetsSvg = '';
    for (var f = 0; f < flows.length; f++) {
      var flow = flows[f];
      if (!flow) continue;
      var segData = computeFlowSegments(flow);
      var count = Math.max(1, Number(flow.packetCount) || 2);
      for (var p = 0; p < count; p++) {
        var pid = (flow.id || ('flow-' + f)) + '__' + p;
        builtPacketSpecs.push({
          id: pid,
          flow: flow,
          offset: p / count,
          pathInfos: segData.pathInfos,
          ranges: segData.ranges
        });
        if (Layout && typeof Layout.renderPacketBeadSvg === 'function') {
          packetsSvg += Layout.renderPacketBeadSvg(flow, pid);
        }
      }
    }
    runtime.packetItems = builtPacketSpecs;

    var baseVb = runtime.baseViewBox;
    var vbAttr = baseVb.x + ' ' + baseVb.y + ' ' + baseVb.w + ' ' + baseVb.h;
    var svgAriaLabel = meta.title || (activeEntry && activeEntry.label) || 'Sơ đồ Kiến trúc Bảo mật Sophos';

    var svgMarkup =
      '<svg class="sp-net3d-svg" viewBox="' + vbAttr + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + escapeHtml(svgAriaLabel) + '">' +
      defsSvg +
      '<rect x="-2400" y="-2000" width="6080" height="4820" fill="url(#sp-iso-diamond-grid)"/>' +
      '<g class="sp-iso-zones-layer">' + zonesSvg + '</g>' +
      '<g class="sp-iso-conns-layer">' + connsSvg + '</g>' +
      '<g class="sp-iso-nodes-layer">' + nodesSvg + '</g>' +
      '<g class="sp-iso-packets-layer">' + packetsSvg + '</g>' +
      '</svg>';

    var allModels = getRegistryModels();
    var quickModels = selectQuickModels(allModels, activeModelId);
    var groups = getRegistryGroups();

    var modelBtnsHtml = quickModels.map(function (m) {
      var isAct = m.id === activeModelId;
      return (
        '<button type="button" class="sp-net3d-model-btn' + (isAct ? ' is-active' : '') + '" ' +
        'data-net3d-model="' + escapeHtml(m.id) + '" aria-pressed="' + (isAct ? 'true' : 'false') + '">' +
        (m.badge ? '<span class="sp-net3d-model-badge">' + escapeHtml(m.badge) + '</span>' : '') +
        '<span class="sp-net3d-model-label">' + escapeHtml(m.label || m.shortLabel || m.id) + '</span>' +
        '</button>'
      );
    }).join('');

    var navArrowsHtml =
      '<div class="sp-net3d-nav-group" role="group" aria-label="Chuyển nhanh giữa các mô hình">' +
      '<button type="button" class="sp-net3d-nav-arrow" data-net3d-action="prev-model" title="Mô hình trước" aria-label="Mô hình trước"' + (allModels.length <= 1 ? ' disabled' : '') + '>‹</button>' +
      '<button type="button" class="sp-net3d-nav-arrow" data-net3d-action="next-model" title="Mô hình tiếp theo" aria-label="Mô hình tiếp theo"' + (allModels.length <= 1 ? ' disabled' : '') + '>›</button>' +
      '</div>';

    var scenarioPickerHtml =
      '<div class="sp-net3d-scenario-picker">' +
      '<button type="button" class="sp-net3d-scenario-trigger" data-net3d-action="toggle-scenario-menu" aria-expanded="false" aria-haspopup="true">' +
      '<span>Kịch bản (' + allModels.length + ')</span>' +
      '<span aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="sp-net3d-scenario-menu" role="menu" aria-label="Danh sách kịch bản kiến trúc">' +
      buildScenarioMenuHtml(groups, activeModelId) +
      '</div>' +
      '</div>';

    var presetBtnsHtml = presets.map(function (p) {
      var isAct = p.id === runtime.activePresetId;
      return (
        '<button type="button" class="sp-net3d-preset-btn' + (isAct ? ' is-active' : '') + '" data-cam-preset="' + escapeHtml(p.id) + '">' +
        escapeHtml(p.label) +
        '</button>'
      );
    }).join('');

    var storyStepsHtml = storySteps.map(function (step) {
      var isAct = step.id === runtime.activeStoryStep;
      return (
        '<button type="button" class="sp-net3d-story-btn' + (isAct ? ' is-active' : '') + '" ' +
        'data-story-step="' + escapeHtml(step.id) + '" ' +
        'aria-pressed="' + (isAct ? 'true' : 'false') + '" ' +
        'title="' + escapeHtml(step.viTitle || step.label) + '">' +
        escapeHtml(step.label) +
        '</button>'
      );
    }).join('');

    var layerBtnsHtml = layers.map(function (lyr) {
      var isOn = runtime.layerVisible[lyr.id] !== false;
      var dotColor = lyr.color || '#005BC8';
      return (
        '<button type="button" class="sp-net3d-toggle' + (isOn ? ' is-on' : '') + '" data-layer-toggle="' + escapeHtml(lyr.id) + '" aria-pressed="' + (isOn ? 'true' : 'false') + '">' +
        '<span class="sp-net3d-toggle-check" aria-hidden="true">' + (isOn ? '✓' : '') + '</span>' +
        '<span class="sp-net3d-toggle-dot" style="background:' + escapeHtml(dotColor) + '" aria-hidden="true"></span>' +
        '<span>' + escapeHtml(lyr.label) + '</span>' +
        '</button>'
      );
    }).join('');

    var activePreset = runtime.presetById[runtime.activePresetId] || presets[0];
    var initZoomLabel = (activePreset ? activePreset.label : 'Overview') + ' · 1.0x';
    var solutionsHud = meta.solutionsHud || (activeEntry && activeEntry.shortLabel) || 'Sophos Fusion Architecture';
    var legendHtml = buildLegendHtml(topology);
    var modelPillText = meta.badge || 'SOPHOS FUSION ARCHITECTURE';
    var activeSimObj = getActiveSimulatorStateObj();
    var simId = activeSimObj ? activeSimObj.id : '';
    var simTone = activeSimObj ? resolveSimTone(activeSimObj) : '';
    var modelMetaHtml = runtime.simulator
      ? buildSimulatorBarHtml(runtime.simulator, simId)
      : '<span class="sp-net3d-model-pill">' + escapeHtml(modelPillText) + '</span>';
    var simWorkspaceCls = (runtime.simulator && activeSimObj)
      ? (' is-sim-' + escapeHtml(simTone) + ' is-hb-' + escapeHtml(simId))
      : '';
    var collapsedCls = runtime.isInspectorCollapsed ? ' is-inspector-collapsed' : '';

    return (
      '<div class="sp-net3d-workspace is-model-' + escapeHtml(activeModelId) + simWorkspaceCls + collapsedCls + '">' +
      '<section class="sp-net3d-stage-card" aria-label="' + escapeHtml(svgAriaLabel) + '">' +
      '<div class="sp-net3d-model-bar" role="group" aria-label="Chuyển đổi mô hình triển khai">' +
      '<div class="sp-net3d-model-switcher">' +
      '<span class="sp-net3d-bar-label">Mô hình:</span>' +
      modelBtnsHtml +
      navArrowsHtml +
      scenarioPickerHtml +
      '</div>' +
      '<div class="sp-net3d-model-meta">' +
      modelMetaHtml +
      '<button type="button" class="sp-net3d-copy-link-btn" data-net3d-action="copy-demo-link" title="Sao chép liên kết chia sẻ kịch bản này">🔗 Copy Link</button>' +
      '</div>' +
      '</div>' +
      '<div class="sp-net3d-topbar">' +
      '<div class="sp-net3d-presets" role="group" aria-label="Góc nhìn Camera">' +
      '<span class="sp-net3d-bar-label">Góc nhìn:</span>' +
      presetBtnsHtml +
      '</div>' +
      '<div class="sp-net3d-topbar-actions" role="group" aria-label="Điều khiển luồng và thu phóng">' +
      '<button type="button" class="sp-net3d-action-btn" data-net3d-action="replay-flows" title="Chạy lại luồng dữ liệu từ đầu">↻ Replay</button>' +
      '<button type="button" class="sp-net3d-action-btn' + (runtime.isFlowPaused ? ' is-paused' : '') + '" data-net3d-action="toggle-play" aria-pressed="' + (runtime.isFlowPaused ? 'true' : 'false') + '" title="Tạm dừng hoặc tiếp tục luồng gói tin">' +
      (runtime.isFlowPaused ? '▶ Play' : '⏸ Pause') +
      '</button>' +
      '<div class="sp-net3d-zoom-group" role="group" aria-label="Thu phóng sơ đồ">' +
      '<button type="button" class="sp-net3d-action-btn sp-net3d-zoom-btn" data-net3d-action="zoom-out" title="Thu nhỏ" aria-label="Thu nhỏ">−</button>' +
      '<button type="button" class="sp-net3d-action-btn sp-net3d-zoom-btn" data-net3d-action="zoom-in" title="Phóng to" aria-label="Phóng to">+</button>' +
      '</div>' +
      '<button type="button" class="sp-net3d-reset-btn" data-net3d-action="reset-view">↺ Reset View</button>' +
      '<button type="button" class="sp-net3d-action-btn sp-net3d-wide-btn' + (runtime.isInspectorCollapsed ? ' is-active' : '') + '" data-net3d-action="toggle-inspector" aria-pressed="' + (runtime.isInspectorCollapsed ? 'true' : 'false') + '" title="Ẩn/hiện bảng mô tả để mở rộng sơ đồ hết bề ngang">' +
      (runtime.isInspectorCollapsed ? '◧ Hiện mô tả' : '⤢ Toàn bề ngang') +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div class="sp-net3d-hud-strip" aria-label="Bối cảnh và kịch bản luồng mạng">' +
      '<div class="sp-net3d-hud-context">' +
      '<div class="sp-net3d-hud-card">' +
      '<span class="sp-net3d-hud-key">ZOOM LEVEL</span>' +
      '<span class="sp-net3d-hud-val sp-net3d-hud-zoom-val">' + escapeHtml(initZoomLabel) + '</span>' +
      '</div>' +
      '<div class="sp-net3d-hud-card">' +
      '<span class="sp-net3d-hud-key">SOLUTIONS</span>' +
      '<span class="sp-net3d-hud-val sp-net3d-hud-solutions">' + escapeHtml(solutionsHud) + '</span>' +
      '</div>' +
      '</div>' +
      (storyStepsHtml
        ? '<div class="sp-net3d-hud-steps" role="group" aria-label="Kịch bản trình bày luồng mạng">' + storyStepsHtml + '</div>'
        : '') +
      '</div>' +
      '<div class="sp-net3d-stage">' +
      svgMarkup +
      '</div>' +
      '<div class="sp-net3d-stage-footer">' +
      '<div class="sp-net3d-legend" aria-label="Chú giải luồng lưu lượng">' +
      legendHtml +
      '</div>' +
      '<div class="sp-net3d-hint">Kéo để di chuyển (Pan) · Cuộn để zoom · Nhấn thiết bị để xem chi tiết</div>' +
      '</div>' +
      '<div class="sp-net3d-controls">' +
      '<div class="sp-net3d-control-group" role="group" aria-label="Lớp thiết bị">' +
      '<span class="sp-net3d-bar-label">Lớp:</span>' +
      layerBtnsHtml +
      '</div>' +
      '<div class="sp-net3d-control-group" role="group" aria-label="Hiển thị kết nối và lưu lượng">' +
      '<button type="button" class="sp-net3d-toggle' + (runtime.connectionsVisible ? ' is-on' : '') + '" data-visual-toggle="connections" aria-pressed="' + (runtime.connectionsVisible ? 'true' : 'false') + '">' +
      '<span class="sp-net3d-toggle-check" aria-hidden="true">' + (runtime.connectionsVisible ? '✓' : '') + '</span>' +
      '<span>Network Connections</span>' +
      '</button>' +
      '<button type="button" class="sp-net3d-toggle' + (runtime.trafficVisible ? ' is-on' : '') + '" data-visual-toggle="traffic" aria-pressed="' + (runtime.trafficVisible ? 'true' : 'false') + '">' +
      '<span class="sp-net3d-toggle-check" aria-hidden="true">' + (runtime.trafficVisible ? '✓' : '') + '</span>' +
      '<span>Traffic Animation</span>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<aside class="sp-net3d-inspector" aria-label="Thông tin chi tiết thành phần mạng"></aside>' +
      '</div>'
    );
  }

  function applyBadgeConfig(entry, cfg, stateId) {
    if (!entry || !cfg) return;
    var text = cfg.text != null ? String(cfg.text) : (entry.defaultCfg ? entry.defaultCfg.text : '');
    var connMeta = runtime.connById ? runtime.connById[entry.connId] : null;
    var minW = (connMeta && Number(connMeta.minBadgeWidth)) || (entry.connId === 'conn-heartbeat' ? 280 : 140);
    var pbw = Math.max(minW, Math.min(320, Math.ceil(text.length * 5.65 + 34)));
    if (pbw % 2 !== 0) pbw += 1;
    var halfPbw = pbw / 2;

    if (entry.groupEl) {
      if (stateId) {
        entry.groupEl.setAttribute('data-sim-state', stateId);
        entry.groupEl.setAttribute('data-hb-state', stateId);
      } else {
        entry.groupEl.setAttribute('data-sim-state', '');
        entry.groupEl.setAttribute('data-hb-state', '');
      }
    }
    if (entry.attrEl) {
      if (stateId) {
        entry.attrEl.setAttribute('data-sim-state', stateId);
        entry.attrEl.setAttribute('data-hb-state', stateId);
      } else {
        entry.attrEl.setAttribute('data-sim-state', '');
        entry.attrEl.setAttribute('data-hb-state', '');
      }
    }
    if (entry.shadowEl) {
      entry.shadowEl.setAttribute('x', String(Math.round((-halfPbw + 2.5) * 100) / 100));
      entry.shadowEl.setAttribute('width', String(pbw));
    }
    if (entry.bgEl) {
      entry.bgEl.setAttribute('x', String(-halfPbw));
      entry.bgEl.setAttribute('width', String(pbw));
      if (cfg.bgFill) entry.bgEl.setAttribute('fill', cfg.bgFill);
      if (cfg.stroke) entry.bgEl.setAttribute('stroke', cfg.stroke);
    }
    if (entry.dotEl) {
      entry.dotEl.setAttribute('cx', String(Math.round((-halfPbw + 12) * 100) / 100));
      if (cfg.dot) entry.dotEl.setAttribute('fill', cfg.dot);
    }
    if (entry.textEl) {
      entry.textEl.setAttribute('x', String(Math.round((-halfPbw + 21) * 100) / 100));
      if (cfg.textFill) entry.textEl.setAttribute('fill', cfg.textFill);
      entry.textEl.textContent = text;
    }
  }

  function syncSimulatorBadges(activeSimObj) {
    var overrides = (activeSimObj && activeSimObj.badgeOverrides) || {};
    var stateId = activeSimObj ? activeSimObj.id : '';
    var cid;
    for (cid in runtime.connBadgeById) {
      if (!Object.prototype.hasOwnProperty.call(runtime.connBadgeById, cid)) continue;
      var entry = runtime.connBadgeById[cid];
      if (!entry) continue;
      if (Object.prototype.hasOwnProperty.call(overrides, cid) && overrides[cid]) {
        applyBadgeConfig(entry, overrides[cid], stateId);
        entry.isOverridden = true;
      } else if (entry.isOverridden && entry.defaultCfg) {
        applyBadgeConfig(entry, entry.defaultCfg, stateId);
        entry.isOverridden = false;
      } else {
        var nextStateAttr = stateId || '';
        if (entry.groupEl) {
          entry.groupEl.setAttribute('data-sim-state', nextStateAttr);
          entry.groupEl.setAttribute('data-hb-state', nextStateAttr);
        }
        if (entry.attrEl) {
          entry.attrEl.setAttribute('data-sim-state', nextStateAttr);
          entry.attrEl.setAttribute('data-hb-state', nextStateAttr);
        }
      }
    }
  }

  function syncSceneVisualStates() {
    var topology = runtime.topology;
    if (!topology) return;

    var activeSimObj = getActiveSimulatorStateObj();
    var simTone = activeSimObj ? resolveSimTone(activeSimObj) : null;
    var selectedId = runtime.selectedNodeId;
    var hoveredId = runtime.hoveredNodeId;
    var selectedNode = selectedId ? runtime.nodeById[selectedId] : null;
    var neighborMap = selectedId ? getDirectNeighbors(selectedId) : {};
    var relatedConnSet = {};

    if (runtime.workspaceEl) {
      removeClassesWithPrefix(runtime.workspaceEl, 'is-sim-');
      removeClassesWithPrefix(runtime.workspaceEl, 'is-hb-');
      if (runtime.simulator && activeSimObj) {
        setClass(runtime.workspaceEl, 'is-sim-' + simTone, true);
        setClass(runtime.workspaceEl, 'is-hb-' + activeSimObj.id, true);
      }
    }
    if (runtime.simulator) {
      syncSimulatorBadges(activeSimObj);
    }

    if (selectedId && selectedNode) {
      if (Array.isArray(selectedNode.relatedNodeIds)) {
        for (var rn = 0; rn < selectedNode.relatedNodeIds.length; rn++) {
          var rid = selectedNode.relatedNodeIds[rn];
          if (rid && rid !== selectedId && isNodeVisible(rid)) {
            neighborMap[rid] = true;
          }
        }
      }
      if (Array.isArray(selectedNode.relatedConnectionIds)) {
        for (var rc = 0; rc < selectedNode.relatedConnectionIds.length; rc++) {
          var cid = selectedNode.relatedConnectionIds[rc];
          if (cid) {
            relatedConnSet[cid] = true;
          }
        }
      }
    }

    var activeStep = (!selectedId && runtime.activeStoryStep && runtime.activeStoryStep !== 'all')
      ? runtime.storyStepById[runtime.activeStoryStep]
      : null;
    var stepNodeSet = null;
    if (activeStep && Array.isArray(activeStep.nodeIds)) {
      stepNodeSet = {};
      for (var sn = 0; sn < activeStep.nodeIds.length; sn++) {
        stepNodeSet[activeStep.nodeIds[sn]] = true;
      }
    }
    var stepConnSet = null;
    if (activeStep && Array.isArray(activeStep.connIds)) {
      stepConnSet = {};
      for (var sc = 0; sc < activeStep.connIds.length; sc++) {
        stepConnSet[activeStep.connIds[sc]] = true;
      }
    }

    var simNodeSet = null;
    var simConnSet = null;
    var simZoneSet = null;
    var nodeStates = (activeSimObj && activeSimObj.nodeStates) || {};
    var connStates = (activeSimObj && activeSimObj.connStates) || {};
    var zoneStates = (activeSimObj && activeSimObj.zoneStates) || {};
    var hasSimHighlight = Boolean(
      activeSimObj &&
      !selectedId &&
      !stepNodeSet &&
      (
        (Array.isArray(activeSimObj.highlightNodeIds) && activeSimObj.highlightNodeIds.length) ||
        (Array.isArray(activeSimObj.highlightConnIds) && activeSimObj.highlightConnIds.length) ||
        Object.keys(nodeStates).length ||
        Object.keys(zoneStates).length
      )
    );

    if (hasSimHighlight) {
      simNodeSet = {};
      var hNodes = Array.isArray(activeSimObj.highlightNodeIds) ? activeSimObj.highlightNodeIds : [];
      for (var hn = 0; hn < hNodes.length; hn++) {
        simNodeSet[hNodes[hn]] = true;
      }
      var nsKey;
      for (nsKey in nodeStates) {
        if (Object.prototype.hasOwnProperty.call(nodeStates, nsKey) && nodeStates[nsKey]) {
          simNodeSet[nsKey] = true;
        }
      }

      simConnSet = {};
      var hConns = Array.isArray(activeSimObj.highlightConnIds) ? activeSimObj.highlightConnIds : [];
      for (var hc = 0; hc < hConns.length; hc++) {
        simConnSet[hConns[hc]] = true;
      }

      simZoneSet = {};
      if (Array.isArray(activeSimObj.highlightZoneIds) && activeSimObj.highlightZoneIds.length) {
        for (var hz = 0; hz < activeSimObj.highlightZoneIds.length; hz++) {
          simZoneSet[activeSimObj.highlightZoneIds[hz]] = true;
        }
      } else {
        var snId;
        for (snId in simNodeSet) {
          if (!Object.prototype.hasOwnProperty.call(simNodeSet, snId) || !simNodeSet[snId]) continue;
          var snNode = runtime.nodeById[snId];
          if (snNode && snNode.zoneId) simZoneSet[snNode.zoneId] = true;
        }
        var zsKey;
        for (zsKey in zoneStates) {
          if (Object.prototype.hasOwnProperty.call(zoneStates, zsKey) && zoneStates[zsKey]) {
            simZoneSet[zsKey] = true;
          }
        }
      }
    }

    var nodes = runtime.normNodes || [];
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var visible = isNodeVisible(n);
      var nodeEl = runtime.nodeElsById[n.id];
      if (!nodeEl) continue;

      var simNodeState = visible ? (nodeStates[n.id] || null) : null;
      var isWarning = simNodeState === 'warning';
      var isCompromised = simNodeState === 'compromised';
      var isProtectedNode = simNodeState === 'protected' || simNodeState === 'isolated';

      var visualState = 'idle';
      if (selectedId) {
        if (n.id === selectedId) {
          visualState = 'selected';
        } else if (neighborMap[n.id]) {
          visualState = 'connected';
        } else {
          visualState = 'dimmed';
        }
      } else if (stepNodeSet) {
        if (hoveredId && n.id === hoveredId) {
          visualState = 'hovered';
        } else if (stepNodeSet[n.id]) {
          visualState = 'connected';
        } else {
          visualState = 'dimmed';
        }
      } else if (simNodeSet) {
        if (hoveredId && n.id === hoveredId) {
          visualState = 'hovered';
        } else if (isWarning || isCompromised) {
          visualState = 'sim-alert';
        } else if (simNodeSet[n.id]) {
          visualState = 'connected';
        } else {
          visualState = 'dimmed';
        }
      } else if (hoveredId && n.id === hoveredId) {
        visualState = 'hovered';
      }

      setClass(nodeEl, 'is-hidden', !visible);
      setClass(nodeEl, 'is-selected', visible && visualState === 'selected');
      setClass(nodeEl, 'is-connected', visible && visualState === 'connected');
      setClass(nodeEl, 'is-hovered', visible && visualState === 'hovered');
      setClass(nodeEl, 'is-dimmed', visible && visualState === 'dimmed');
      setClass(nodeEl, 'is-compromised', isCompromised);
      setClass(nodeEl, 'is-warning', isWarning);
      setClass(nodeEl, 'is-protected', isProtectedNode);
    }

    var conns = runtime.normConns || [];
    for (var j = 0; j < conns.length; j++) {
      var c = conns[j];
      var cVis = isConnectionVisible(c);
      var connEl = runtime.connElsById[c.id];
      if (!connEl) continue;

      var simConnState = (cVis && !selectedId) ? (connStates[c.id] || null) : null;
      var cState = 'idle';
      if (selectedId) {
        cState = (c.from === selectedId || c.to === selectedId || Boolean(relatedConnSet[c.id])) ? 'selected' : 'dimmed';
      } else if (stepConnSet) {
        var inStepConn = Boolean(stepConnSet[c.id]);
        var isHovC = Boolean(hoveredId && (c.from === hoveredId || c.to === hoveredId));
        cState = (inStepConn || isHovC) ? 'selected' : 'dimmed';
      } else if (stepNodeSet) {
        var inStep = Boolean(stepNodeSet[c.from] && stepNodeSet[c.to]);
        var isHov = Boolean(hoveredId && (c.from === hoveredId || c.to === hoveredId));
        cState = (inStep || isHov) ? 'selected' : 'dimmed';
      } else if (simConnSet) {
        var inSimConn = Boolean(simConnSet[c.id]);
        var isHovSim = Boolean(hoveredId && (c.from === hoveredId || c.to === hoveredId));
        cState = (inSimConn || isHovSim) ? 'selected' : 'dimmed';
      } else if (hoveredId && (c.from === hoveredId || c.to === hoveredId)) {
        cState = 'selected';
      }

      setClass(connEl, 'is-hidden', !cVis);
      setClass(connEl, 'is-selected', cVis && cState === 'selected');
      setClass(connEl, 'is-dimmed', cVis && cState === 'dimmed');
      setClass(connEl, 'is-conn-alert', simConnState === 'alert');
      setClass(connEl, 'is-conn-blocked', simConnState === 'blocked');
      setClass(connEl, 'is-conn-warning', simConnState === 'warning');
      setClass(connEl, 'is-conn-protected', simConnState === 'protected');
      setClass(connEl, 'is-conn-rescue', simConnState === 'rescue');
    }

    // Unified metadata-driven zone states
    var coverageSet = {};
    var zoneModeByZone = {};
    var hasZoneSelectionFocus = false;

    if (selectedNode) {
      hasZoneSelectionFocus = true;
      var nodeCovMode = selectedNode.coverageMode || (selectedNode.id === 'ndr' ? 'monitored' : 'protected');
      if (Array.isArray(selectedNode.coverageZoneIds) && selectedNode.coverageZoneIds.length) {
        for (var z = 0; z < selectedNode.coverageZoneIds.length; z++) {
          var czId = selectedNode.coverageZoneIds[z];
          coverageSet[czId] = true;
          zoneModeByZone[czId] = nodeCovMode;
        }
      } else {
        if (selectedNode.zoneId) {
          coverageSet[selectedNode.zoneId] = true;
          zoneModeByZone[selectedNode.zoneId] = nodeCovMode;
        }
        var rnKey;
        for (rnKey in neighborMap) {
          if (!Object.prototype.hasOwnProperty.call(neighborMap, rnKey) || !neighborMap[rnKey]) continue;
          var rnNode = runtime.nodeById[rnKey];
          if (rnNode && rnNode.zoneId) {
            coverageSet[rnNode.zoneId] = true;
            zoneModeByZone[rnNode.zoneId] = nodeCovMode;
          }
        }
      }
    } else if (activeStep) {
      hasZoneSelectionFocus = true;
      var stepCovMode = activeStep.coverageMode || (activeStep.id === 'step-ndr' ? 'monitored' : 'protected');
      if (Array.isArray(activeStep.zoneIds) && activeStep.zoneIds.length) {
        for (var az = 0; az < activeStep.zoneIds.length; az++) {
          var azId = activeStep.zoneIds[az];
          coverageSet[azId] = true;
          var simAzMode = zoneStates[azId];
          zoneModeByZone[azId] = (simAzMode && simAzMode !== 'protected') ? simAzMode : (stepCovMode || simAzMode);
        }
      } else if (stepNodeSet) {
        for (var zn = 0; zn < nodes.length; zn++) {
          var stepNode = nodes[zn];
          if (stepNode && stepNodeSet[stepNode.id] && isNodeVisible(stepNode) && stepNode.zoneId) {
            coverageSet[stepNode.zoneId] = true;
            var simStepNodeMode = zoneStates[stepNode.zoneId];
            zoneModeByZone[stepNode.zoneId] = (simStepNodeMode && simStepNodeMode !== 'protected') ? simStepNodeMode : (stepCovMode || simStepNodeMode);
          }
        }
      }
    } else if (simZoneSet) {
      hasZoneSelectionFocus = true;
      for (var szId in simZoneSet) {
        if (!Object.prototype.hasOwnProperty.call(simZoneSet, szId) || !simZoneSet[szId]) continue;
        coverageSet[szId] = true;
        if (zoneStates[szId]) {
          zoneModeByZone[szId] = zoneStates[szId];
        }
      }
    }

    var zoneId;
    for (zoneId in runtime.zoneElsById) {
      if (!Object.prototype.hasOwnProperty.call(runtime.zoneElsById, zoneId)) continue;
      var zEl = runtime.zoneElsById[zoneId];
      if (!zEl) continue;
      var isCov = Boolean(coverageSet[zoneId]);
      var zMode = isCov ? (zoneModeByZone[zoneId] || '') : '';
      setClass(zEl, 'is-protected', zMode === 'protected');
      setClass(zEl, 'is-quarantined', zMode === 'quarantined');
      setClass(zEl, 'is-monitored', zMode === 'monitored');
      setClass(zEl, 'is-ztna', zMode === 'ztna');
      setClass(zEl, 'is-dimmed', (hasZoneSelectionFocus && !isCov) || zMode === 'dimmed');
    }

    for (var p = 0; p < runtime.packetItems.length; p++) {
      var item = runtime.packetItems[p];
      if (item && item.el) {
        setClass(item.el, 'is-hidden', !isFlowActive(item.flow));
      }
    }
  }

  function updateFlowPacketPositions() {
    var Layout = getLayout();
    if (!Layout || typeof Layout.samplePathAt !== 'function') return;

    for (var i = 0; i < runtime.packetItems.length; i++) {
      var item = runtime.packetItems[i];
      if (!item || !item.el) continue;
      var active = isFlowActive(item.flow);
      setClass(item.el, 'is-hidden', !active);
      if (!active || !item.pathInfos || !item.pathInfos.length) continue;

      var speed = typeof item.flow.speed === 'number' ? item.flow.speed : 0.28;
      var u = (runtime.flowClockSec * speed + item.offset) % 1;
      if (u < 0) u += 1;
      var sampleU = item.flow.reverse ? (1 - u) : u;
      if (sampleU < 0) sampleU = 0;
      if (sampleU > 1) sampleU = 1;

      var segIdx = item.ranges.length - 1;
      for (var s = 0; s < item.ranges.length; s++) {
        if (sampleU <= item.ranges[s].end) {
          segIdx = s;
          break;
        }
      }

      var range = item.ranges[segIdx];
      var span = Math.max(0.0001, range.end - range.start);
      var localT = Math.max(0, Math.min(1, (sampleU - range.start) / span));
      var pt = Layout.samplePathAt(item.pathInfos[segIdx], localT);
      if (pt) {
        item.el.setAttribute('transform', 'translate(' + pt.x.toFixed(2) + ', ' + pt.y.toFixed(2) + ')');
      }
    }
  }

  function cancelViewBoxTween() {
    runtime.vbTween = null;
  }

  function startViewBoxTween(toVb, durationMs) {
    var target = clampViewBox(toVb);
    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
      runtime.vbTween = null;
      runtime.curViewBox = target;
      applyViewBox(runtime.curViewBox);
      syncZoomHudLabel();
      return;
    }
    runtime.vbTween = {
      startMs: nowMs(),
      durationMs: durationMs || 450,
      from: cloneVb(runtime.curViewBox),
      to: target
    };
    startLoop();
  }

  function zoomBy(zoomMultiplier, anchorClientX, anchorClientY) {
    if (!runtime.mounted || !runtime.svgEl) return;
    cancelViewBoxTween();

    var vb = runtime.curViewBox;
    var curZoom = getEffectiveZoom(vb);
    var nextZoom = Math.max(0.74, Math.min(2.40, curZoom * zoomMultiplier));
    if (Math.abs(nextZoom - curZoom) < 1e-4) return;
    var scaleRatio = curZoom / nextZoom;

    var rect = getViewportRect();
    var scale = Math.min(rect.width / Math.max(1, vb.w), rect.height / Math.max(1, vb.h));
    var renderedW = vb.w * scale;
    var renderedH = vb.h * scale;
    var offsetX = (rect.width - renderedW) * 0.5;
    var offsetY = (rect.height - renderedH) * 0.5;

    var svgAnchorX = vb.x + vb.w * 0.5;
    var svgAnchorY = vb.y + vb.h * 0.5;
    if (typeof anchorClientX === 'number' && typeof anchorClientY === 'number' && scale > 0) {
      svgAnchorX = vb.x + (anchorClientX - rect.left - offsetX) / scale;
      svgAnchorY = vb.y + (anchorClientY - rect.top - offsetY) / scale;
    }

    var newW = vb.w * scaleRatio;
    var newH = vb.h * scaleRatio;
    var newX = svgAnchorX - (svgAnchorX - vb.x) * scaleRatio;
    var newY = svgAnchorY - (svgAnchorY - vb.y) * scaleRatio;

    runtime.curViewBox = clampViewBox({ x: newX, y: newY, w: newW, h: newH });
    runtime.activePresetId = null;
    applyViewBox(runtime.curViewBox);
    syncPresetButtonsUi();
  }

  function ensureNodeInView(node) {
    if (!node || !Array.isArray(node.svgPos)) return;
    var vb = runtime.curViewBox;
    var baseX = runtime.baseViewBox.x || 0;
    var baseY = runtime.baseViewBox.y || 0;
    var baseW = runtime.baseViewBox.w;
    var baseH = runtime.baseViewBox.h;
    if (
      vb.x <= baseX + 8 &&
      vb.y <= baseY + 8 &&
      vb.x + vb.w >= baseX + baseW - 8 &&
      vb.y + vb.h >= baseY + baseH - 8
    ) {
      return;
    }

    var nx = node.svgPos[0];
    var ny = node.svgPos[1];
    var marginX = Math.min(vb.w * 0.14, 88);
    var marginY = Math.min(vb.h * 0.14, 72);
    var inside =
      nx >= vb.x + marginX &&
      nx <= vb.x + vb.w - marginX &&
      ny >= vb.y + marginY &&
      ny <= vb.y + vb.h - marginY;
    if (inside) return;

    var rawX = nx - vb.w * 0.5;
    var rawY = ny - vb.h * 0.5;
    var boundedX = vb.w <= baseW
      ? Math.max(baseX, Math.min(baseX + baseW - vb.w, rawX))
      : baseX + (baseW - vb.w) * 0.5;
    var boundedY = vb.h <= baseH
      ? Math.max(baseY, Math.min(baseY + baseH - vb.h, rawY))
      : baseY + (baseH - vb.h) * 0.5;

    var targetVb = clampViewBox({
      x: boundedX,
      y: boundedY,
      w: vb.w,
      h: vb.h
    });
    startViewBoxTween(targetVb, 360);
  }

  function animateFrame(now) {
    if (!runtime.mounted) return;
    if (typeof document !== 'undefined' && document.hidden) {
      runtime.rafId = 0;
      return;
    }

    var ts = typeof now === 'number' ? now : nowMs();
    if (!runtime.lastTickMs) runtime.lastTickMs = ts;
    var dt = Math.min(0.05, Math.max(0, (ts - runtime.lastTickMs) / 1000));
    runtime.lastTickMs = ts;

    if (!runtime.isFlowPaused) {
      runtime.flowClockSec += dt;
    }

    if (runtime.vbTween) {
      var tw = runtime.vbTween;
      var rawT = Math.min(1, Math.max(0, (ts - tw.startMs) / tw.durationMs));
      var ease = 1 - Math.pow(1 - rawT, 3);
      runtime.curViewBox = {
        x: tw.from.x + (tw.to.x - tw.from.x) * ease,
        y: tw.from.y + (tw.to.y - tw.from.y) * ease,
        w: tw.from.w + (tw.to.w - tw.from.w) * ease,
        h: tw.from.h + (tw.to.h - tw.from.h) * ease
      };
      applyViewBox(runtime.curViewBox);
      syncZoomHudLabel();
      if (rawT >= 1) {
        runtime.vbTween = null;
      }
    }

    updateFlowPacketPositions();
    scheduleNextFrame();
  }

  function scheduleNextFrame() {
    if (!runtime.mounted) return;
    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (runtime.rafDepth > 1) return;

    runtime.rafDepth += 1;
    var ranSync = false;
    runtime.rafId = window.requestAnimationFrame(function (ts) {
      ranSync = true;
      animateFrame(ts);
    });
    if (ranSync) {
      runtime.rafId = 0;
    }
    runtime.rafDepth -= 1;
  }

  function startLoop() {
    if (!runtime.mounted || runtime.rafId) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      runtime.lastTickMs = nowMs();
      scheduleNextFrame();
    }
  }

  function stopLoop() {
    if (runtime.rafId && typeof window !== 'undefined' && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(runtime.rafId);
    }
    runtime.rafId = 0;
  }

  function getRouteParams() {
    var out = { model: getActiveModelId() || '' };
    var sim = runtime.simulator;
    var simState = getSimulatorState();
    if (sim && simState && simState !== sim.defaultState) {
      out.sim = simState;
    }
    if (runtime.activeStoryStep && runtime.activeStoryStep !== 'all') {
      out.step = runtime.activeStoryStep;
    }
    if (runtime.selectedNodeId) {
      out.node = runtime.selectedNodeId;
    }
    return out;
  }

  function buildShareHash(params) {
    var p = params || getRouteParams();
    var parts = ['tab=network3d'];
    if (p.model) parts.push('model=' + encodeURIComponent(p.model));
    if (p.sim) parts.push('sim=' + encodeURIComponent(p.sim));
    if (p.step) parts.push('step=' + encodeURIComponent(p.step));
    if (p.node) parts.push('node=' + encodeURIComponent(p.node));
    return '#' + parts.join('&');
  }

  function notifyRouteChange() {
    if (runtime.suppressRouteSync) return;
    var params = getRouteParams();
    if (runtime.callbacks && typeof runtime.callbacks.onSyncRoute === 'function') {
      runtime.callbacks.onSyncRoute(params);
      return;
    }
    if (runtime.hashEnabled) {
      try {
        if (typeof window !== 'undefined' && window.location && window.history && typeof window.history.replaceState === 'function') {
          var nextHash = buildShareHash(params);
          if (window.location.hash !== nextHash) {
            window.history.replaceState(null, '', nextHash);
          }
        }
      } catch (e) {
        // Ignore restricted history API errors
      }
    }
  }

  function showEngineToast(msg, kind) {
    if (runtime.callbacks && typeof runtime.callbacks.onToast === 'function') {
      runtime.callbacks.onToast(msg, kind);
    } else if (typeof SP.showToast === 'function') {
      SP.showToast(msg, kind);
    } else if (SP.App && typeof SP.App.showToast === 'function') {
      SP.App.showToast(msg, kind);
    }
  }

  function execEngineCopyFallback(text) {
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
    } catch (e) {
      return false;
    } finally {
      if (ta && ta.parentNode && typeof ta.parentNode.removeChild === 'function') {
        try {
          ta.parentNode.removeChild(ta);
        } catch (e2) {}
      }
    }
  }

  function escapeEngineAttrVal(val) {
    var s = String(val == null ? '' : val);
    if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      return s.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    }
    return s.replace(/"/g, '');
  }

  function copyDemoLink() {
    var hash = buildShareHash(getRouteParams());
    var urlToCopy = hash;
    try {
      if (typeof window !== 'undefined' && window.location && typeof window.location.href === 'string') {
        urlToCopy = window.location.href.split('#')[0] + hash;
      }
    } catch (e) {
      // Fallback to hash
    }

    var okMsg = 'Đã sao chép liên kết mô hình: ' + hash;
    var fallbackMsg = 'Liên kết mô hình: ' + hash + ' (trình duyệt hiện tại không hỗ trợ sao chép tự động).';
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

    if (isFileOrInsecure && execEngineCopyFallback(urlToCopy)) {
      showEngineToast(okMsg, 'success');
      notifyRouteChange();
      return urlToCopy;
    }

    if (canAsyncClipboard) {
      try {
        var p = navigator.clipboard.writeText(urlToCopy);
        if (p && typeof p.then === 'function') {
          p.then(function () {
            showEngineToast(okMsg, 'success');
          }, function () {
            var fbOk = execEngineCopyFallback(urlToCopy);
            showEngineToast(fbOk ? okMsg : fallbackMsg, fbOk ? 'success' : 'info');
          });
          notifyRouteChange();
          return urlToCopy;
        }
        showEngineToast(okMsg, 'success');
        notifyRouteChange();
        return urlToCopy;
      } catch (e2) {
        // Fallback to execCommand
      }
    }

    var syncOk = execEngineCopyFallback(urlToCopy);
    showEngineToast(syncOk ? okMsg : fallbackMsg, syncOk ? 'success' : 'info');
    notifyRouteChange();
    return urlToCopy;
  }

  function openScenarioMenu() {
    runtime.scenarioMenuOpen = true;
    setClass(runtime.scenarioMenuEl, 'is-open', true);
    setClass(runtime.scenarioTriggerEl, 'is-open', true);
    if (runtime.scenarioTriggerEl) {
      runtime.scenarioTriggerEl.setAttribute('aria-expanded', 'true');
    }
  }

  function closeScenarioMenu() {
    runtime.scenarioMenuOpen = false;
    setClass(runtime.scenarioMenuEl, 'is-open', false);
    setClass(runtime.scenarioTriggerEl, 'is-open', false);
    if (runtime.scenarioTriggerEl) {
      runtime.scenarioTriggerEl.setAttribute('aria-expanded', 'false');
    }
  }

  function toggleScenarioMenu() {
    if (runtime.scenarioMenuOpen) {
      closeScenarioMenu();
    } else {
      openScenarioMenu();
    }
  }

  function toggleLayer(layerId) {
    if (!Object.prototype.hasOwnProperty.call(runtime.layerVisible, layerId)) return;
    runtime.layerVisible[layerId] = !runtime.layerVisible[layerId];

    if (runtime.selectedNodeId) {
      var selNode = runtime.nodeById[runtime.selectedNodeId];
      if (selNode && !isNodeVisible(selNode)) {
        runtime.selectedNodeId = null;
        renderInspector();
      }
    }
    if (runtime.hoveredNodeId) {
      var hovNode = runtime.nodeById[runtime.hoveredNodeId];
      if (hovNode && !isNodeVisible(hovNode)) {
        runtime.hoveredNodeId = null;
      }
    }

    syncToggleButtonsUi();
    syncSceneVisualStates();
    updateFlowPacketPositions();
  }

  function toggleVisual(key) {
    if (key === 'connections') {
      runtime.connectionsVisible = !runtime.connectionsVisible;
    } else if (key === 'traffic') {
      runtime.trafficVisible = !runtime.trafficVisible;
    } else {
      return;
    }
    syncToggleButtonsUi();
    syncSceneVisualStates();
    updateFlowPacketPositions();
  }

  function setCameraPreset(presetId) {
    if (!runtime.mounted) return;
    var preset = runtime.presetById[presetId];
    if (!preset) return;
    runtime.activePresetId = presetId;
    syncPresetButtonsUi();
    startViewBoxTween(getPresetViewBoxObj(preset), 450);
  }

  function setStoryStep(stepId) {
    if (!runtime.mounted) return;
    var nextId = stepId && runtime.storyStepById[stepId] ? stepId : 'all';
    runtime.selectedNodeId = null;
    runtime.hoveredNodeId = null;

    var stepObj = runtime.storyStepById[nextId];
    if (stepObj && Array.isArray(stepObj.nodeIds)) {
      var restored = false;
      for (var i = 0; i < stepObj.nodeIds.length; i++) {
        var stNode = runtime.nodeById[stepObj.nodeIds[i]];
        if (stNode && stNode.layerId && stNode.layerId !== 'wan' && runtime.layerVisible[stNode.layerId] === false) {
          runtime.layerVisible[stNode.layerId] = true;
          restored = true;
        }
      }
      if (restored) {
        syncToggleButtonsUi();
      }
    }
    runtime.activeStoryStep = nextId;
    syncStoryButtonsUi();
    syncSceneVisualStates();
    updateFlowPacketPositions();
    renderInspector();
    notifyRouteChange();
  }

  function setSimulatorState(stateId) {
    if (!runtime.mounted) {
      if (stateId) runtime.activeSimState = stateId;
      return;
    }
    if (!runtime.simulator || !runtime.simStateById[stateId]) return;

    var stateObj = runtime.simStateById[stateId];
    runtime.activeSimState = stateId;

    if (stateId !== runtime.simulator.defaultState) {
      var restored = false;
      var ensureNodeIds = Array.isArray(stateObj.highlightNodeIds) ? stateObj.highlightNodeIds.slice() : [];
      if (stateObj.nodeStates) {
        var nKey;
        for (nKey in stateObj.nodeStates) {
          if (Object.prototype.hasOwnProperty.call(stateObj.nodeStates, nKey)) {
            ensureNodeIds.push(nKey);
          }
        }
      }
      for (var i = 0; i < ensureNodeIds.length; i++) {
        var node = runtime.nodeById[ensureNodeIds[i]];
        if (node && node.layerId && Object.prototype.hasOwnProperty.call(runtime.layerVisible, node.layerId) && runtime.layerVisible[node.layerId] === false) {
          runtime.layerVisible[node.layerId] = true;
          restored = true;
        }
      }
      if (restored) {
        syncToggleButtonsUi();
      }
      if (runtime.activeStoryStep && runtime.activeStoryStep !== 'all') {
        runtime.activeStoryStep = 'all';
        syncStoryButtonsUi();
      }
    }

    syncSimulatorUi();
    syncSceneVisualStates();
    updateFlowPacketPositions();
    renderInspector();
    notifyRouteChange();
  }

  function resetView() {
    if (!runtime.mounted) return;
    runtime.activeStoryStep = 'all';
    runtime.activeSimState = runtime.simulator ? runtime.simulator.defaultState : null;
    runtime.selectedNodeId = null;
    runtime.hoveredNodeId = null;
    closeScenarioMenu();
    syncStoryButtonsUi();
    syncSimulatorUi();
    syncSceneVisualStates();
    updateFlowPacketPositions();
    renderInspector();
    setCameraPreset('overview');
    notifyRouteChange();
  }

  function togglePlay() {
    if (!runtime.mounted) return;
    runtime.isFlowPaused = !runtime.isFlowPaused;
    syncPlayButtonUi();
  }

  function replayFlows() {
    if (!runtime.mounted) return;
    runtime.flowClockSec = 0;
    runtime.isFlowPaused = false;
    if (!runtime.trafficVisible) {
      runtime.trafficVisible = true;
      syncToggleButtonsUi();
    }
    syncPlayButtonUi();
    syncSceneVisualStates();
    updateFlowPacketPositions();
  }

  function selectNode(nodeId) {
    if (!runtime.mounted) return;
    var node = runtime.nodeById[nodeId];
    if (!node) return;

    if (node.layerId && node.layerId !== 'wan' && runtime.layerVisible[node.layerId] === false) {
      runtime.layerVisible[node.layerId] = true;
      syncToggleButtonsUi();
    }

    var currentStep = runtime.storyStepById[runtime.activeStoryStep];
    var keepNarrative = Boolean(currentStep && currentStep.storyNarrative);
    if (!keepNarrative && runtime.activeStoryStep !== 'all') {
      runtime.activeStoryStep = 'all';
      syncStoryButtonsUi();
    }

    runtime.selectedNodeId = node.id;
    syncSceneVisualStates();
    updateFlowPacketPositions();
    renderInspector();
    ensureNodeInView(node);
    notifyRouteChange();
  }

  function clearSelection() {
    if (!runtime.mounted) return;
    runtime.selectedNodeId = null;
    runtime.hoveredNodeId = null;
    syncSceneVisualStates();
    updateFlowPacketPositions();
    renderInspector();
    notifyRouteChange();
  }

  function findClosestNodeId(target) {
    var cur = target;
    while (cur && cur !== runtime.svgEl && cur !== runtime.stageEl) {
      if (typeof cur.getAttribute === 'function') {
        var nid = cur.getAttribute('data-node-id');
        if (nid) return nid;
      }
      cur = cur.parentNode || null;
    }
    return null;
  }

  function isEditableTarget(el) {
    if (!el) return false;
    var tag = el.tagName ? String(el.tagName).toUpperCase() : '';
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(el.isContentEditable);
  }

  function bindStageInteractions() {
    var root = runtime.containerEl;
    if (!root) return;

    var wsEls = root.querySelectorAll('.sp-net3d-workspace');
    runtime.workspaceEl = (wsEls && wsEls[0]) || root.querySelector('.sp-net3d-workspace');
    var spPickEls = root.querySelectorAll('.sp-net3d-scenario-picker');
    runtime.scenarioPickerEl = (spPickEls && spPickEls[0]) || root.querySelector('.sp-net3d-scenario-picker');
    var smMenuEls = root.querySelectorAll('.sp-net3d-scenario-menu');
    runtime.scenarioMenuEl = (smMenuEls && smMenuEls[0]) || root.querySelector('.sp-net3d-scenario-menu');
    var smTrigEls = root.querySelectorAll('.sp-net3d-scenario-trigger');
    runtime.scenarioTriggerEl = (smTrigEls && smTrigEls[0]) || root.querySelector('.sp-net3d-scenario-trigger');

    var modelBtns = root.querySelectorAll('[data-net3d-model]');
    for (var m = 0; m < modelBtns.length; m++) {
      var mBtn = modelBtns[m];
      var mId = mBtn.getAttribute('data-net3d-model');
      if (mId) runtime.modelBtnsById[mId] = mBtn;
      mBtn.addEventListener('click', function () {
        closeScenarioMenu();
        setModel(this.getAttribute('data-net3d-model'));
      });
    }

    var pickBtns = root.querySelectorAll('[data-scenario-pick]');
    for (var pk = 0; pk < pickBtns.length; pk++) {
      var pkBtn = pickBtns[pk];
      var pkId = pkBtn.getAttribute('data-scenario-pick');
      if (pkId) runtime.scenarioPickBtnsById[pkId] = pkBtn;
      pkBtn.addEventListener('click', function () {
        var targetModel = this.getAttribute('data-scenario-pick');
        closeScenarioMenu();
        if (targetModel) setModel(targetModel);
      });
    }

    var simBtns = root.querySelectorAll('[data-sim-state]');
    runtime.simBtns = [];
    for (var sbIdx = 0; sbIdx < simBtns.length; sbIdx++) {
      var sBtn = simBtns[sbIdx];
      runtime.simBtns.push(sBtn);
      sBtn.addEventListener('click', function () {
        var nextSim = this.getAttribute('data-sim-state') || this.getAttribute('data-heartbeat-sim');
        if (nextSim) {
          runtime.selectedNodeId = null;
          runtime.hoveredNodeId = null;
          runtime.activeStoryStep = 'all';
          syncStoryButtonsUi();
          setSimulatorState(nextSim);
        }
      });
    }

    var presetBtns = root.querySelectorAll('[data-cam-preset]');
    for (var i = 0; i < presetBtns.length; i++) {
      var pBtn = presetBtns[i];
      var pId = pBtn.getAttribute('data-cam-preset');
      if (pId) runtime.presetBtnsById[pId] = pBtn;
      pBtn.addEventListener('click', function () {
        setCameraPreset(this.getAttribute('data-cam-preset'));
      });
    }

    var actionBtns = root.querySelectorAll('[data-net3d-action]');
    for (var j = 0; j < actionBtns.length; j++) {
      var aBtn = actionBtns[j];
      var action = aBtn.getAttribute('data-net3d-action');
      if (action === 'reset-view') {
        aBtn.addEventListener('click', function () {
          resetView();
        });
      } else if (action === 'replay-flows') {
        aBtn.addEventListener('click', function () {
          replayFlows();
        });
      } else if (action === 'toggle-play') {
        runtime.playBtnEl = aBtn;
        aBtn.addEventListener('click', function () {
          togglePlay();
        });
      } else if (action === 'zoom-in') {
        aBtn.addEventListener('click', function () {
          zoomBy(1.22);
        });
      } else if (action === 'zoom-out') {
        aBtn.addEventListener('click', function () {
          zoomBy(0.82);
        });
      } else if (action === 'prev-model') {
        aBtn.addEventListener('click', function () {
          closeScenarioMenu();
          prevModel();
        });
      } else if (action === 'next-model') {
        aBtn.addEventListener('click', function () {
          closeScenarioMenu();
          nextModel();
        });
      } else if (action === 'toggle-scenario-menu') {
        aBtn.addEventListener('click', function (ev) {
          if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
          toggleScenarioMenu();
        });
      } else if (action === 'copy-demo-link') {
        aBtn.addEventListener('click', function () {
          copyDemoLink();
        });
      } else if (action === 'toggle-inspector') {
        runtime.wideBtnEl = aBtn;
        aBtn.addEventListener('click', function () {
          toggleInspector();
        });
      }
    }

    var storyBtns = root.querySelectorAll('[data-story-step]');
    for (var s = 0; s < storyBtns.length; s++) {
      var stBtn = storyBtns[s];
      var sId = stBtn.getAttribute('data-story-step');
      if (sId) runtime.storyBtnsById[sId] = stBtn;
      stBtn.addEventListener('click', function () {
        setStoryStep(this.getAttribute('data-story-step'));
      });
    }

    var layerBtns = root.querySelectorAll('[data-layer-toggle]');
    for (var k = 0; k < layerBtns.length; k++) {
      var lBtn = layerBtns[k];
      var lId = lBtn.getAttribute('data-layer-toggle');
      if (lId) runtime.layerBtnsById[lId] = lBtn;
      lBtn.addEventListener('click', function () {
        toggleLayer(this.getAttribute('data-layer-toggle'));
      });
    }

    var visualBtns = root.querySelectorAll('[data-visual-toggle]');
    for (var v = 0; v < visualBtns.length; v++) {
      var vBtn = visualBtns[v];
      var vKey = vBtn.getAttribute('data-visual-toggle');
      if (vKey) runtime.visualBtnsByKey[vKey] = vBtn;
      vBtn.addEventListener('click', function () {
        toggleVisual(this.getAttribute('data-visual-toggle'));
      });
    }

    // Index SVG layer elements cleanly using single-class / single-attribute queries (mock_dom_js safe)
    var zoneEls = root.querySelectorAll('.sp-iso-zone');
    for (var zi = 0; zi < zoneEls.length; zi++) {
      var zId = zoneEls[zi].getAttribute('data-zone-id');
      if (zId) runtime.zoneElsById[zId] = zoneEls[zi];
    }

    var connEls = root.querySelectorAll('.sp-iso-conn');
    for (var ci = 0; ci < connEls.length; ci++) {
      var cId = connEls[ci].getAttribute('data-conn-id');
      if (cId) runtime.connElsById[cId] = connEls[ci];
    }

    var allBadgeEls = root.querySelectorAll('.sp-iso-conn-badge');
    var allBadgeShadows = root.querySelectorAll('.sp-iso-conn-badge-shadow');
    var allBadgeBgs = root.querySelectorAll('.sp-iso-conn-badge-bg');
    var allBadgeDots = root.querySelectorAll('.sp-iso-conn-badge-dot');
    var allBadgeTexts = root.querySelectorAll('.sp-iso-conn-badge-text');
    for (var bi = 0; bi < allBadgeEls.length; bi++) {
      var bEl = allBadgeEls[bi];
      var bCid = bEl.getAttribute('data-badge-conn-id');
      if (!bCid) continue;
      var attrMatches = root.querySelectorAll('[data-badge-conn-id="' + escapeEngineAttrVal(bCid) + '"]');
      var shadowEl = (typeof bEl.querySelector === 'function' && bEl.querySelector('.sp-iso-conn-badge-shadow')) ||
        (allBadgeShadows.length === allBadgeEls.length ? allBadgeShadows[bi] : null);
      var bgEl = (typeof bEl.querySelector === 'function' && bEl.querySelector('.sp-iso-conn-badge-bg')) ||
        (allBadgeBgs.length === allBadgeEls.length ? allBadgeBgs[bi] : null);
      var dotEl = (typeof bEl.querySelector === 'function' && bEl.querySelector('.sp-iso-conn-badge-dot')) ||
        (allBadgeDots.length === allBadgeEls.length ? allBadgeDots[bi] : null);
      var txtEl = (typeof bEl.querySelector === 'function' && bEl.querySelector('.sp-iso-conn-badge-text')) ||
        (allBadgeTexts.length === allBadgeEls.length ? allBadgeTexts[bi] : null);
      var connMeta = runtime.connById[bCid];
      var defText = (txtEl && txtEl.textContent) || (connMeta && (connMeta.tag || connMeta.midpointLabel)) || '';
      var defCfg = {
        text: defText,
        stroke: (bgEl && bgEl.getAttribute('stroke')) || '#059669',
        dot: (dotEl && dotEl.getAttribute('fill')) || '#059669',
        bgFill: (bgEl && bgEl.getAttribute('fill')) || '#FFFFFF',
        textFill: (txtEl && txtEl.getAttribute('fill')) || '#1E293B'
      };
      runtime.connBadgeById[bCid] = {
        connId: bCid,
        groupEl: bEl,
        attrEl: attrMatches && attrMatches.length ? attrMatches[0] : null,
        shadowEl: shadowEl,
        bgEl: bgEl,
        dotEl: dotEl,
        textEl: txtEl,
        isOverridden: false,
        defaultCfg: defCfg
      };
    }

    var nodeEls = root.querySelectorAll('.sp-iso-node');
    for (var ni = 0; ni < nodeEls.length; ni++) {
      (function (nodeEl) {
        var nId = nodeEl.getAttribute('data-node-id');
        if (!nId) return;
        runtime.nodeElsById[nId] = nodeEl;

        nodeEl.addEventListener('pointerenter', function () {
          if (runtime.dragState && runtime.dragState.moved) return;
          if (runtime.svgEl) setClass(runtime.svgEl, 'is-hovering-node', true);
          if (runtime.selectedNodeId === null && runtime.hoveredNodeId !== nId) {
            runtime.hoveredNodeId = nId;
            syncSceneVisualStates();
          }
        });

        nodeEl.addEventListener('pointerleave', function () {
          if (runtime.svgEl) setClass(runtime.svgEl, 'is-hovering-node', false);
          if (runtime.selectedNodeId === null && runtime.hoveredNodeId === nId) {
            runtime.hoveredNodeId = null;
            syncSceneVisualStates();
          }
        });

        nodeEl.addEventListener('click', function (ev) {
          if (nowMs() < runtime.suppressClickUntilMs) return;
          if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
          selectNode(nId);
        });

        nodeEl.addEventListener('keydown', function (ev) {
          if (!ev) return;
          if (ev.key === 'Enter' || ev.key === ' ') {
            if (typeof ev.preventDefault === 'function') ev.preventDefault();
            selectNode(nId);
          }
        });
      })(nodeEls[ni]);
    }

    var pktEls = root.querySelectorAll('.sp-iso-packet');
    var pktById = {};
    for (var pi = 0; pi < pktEls.length; pi++) {
      var pAttr = pktEls[pi].getAttribute('data-packet-id');
      if (pAttr) pktById[pAttr] = pktEls[pi];
    }
    for (var px = 0; px < runtime.packetItems.length; px++) {
      var spec = runtime.packetItems[px];
      if (spec && spec.id && pktById[spec.id]) {
        spec.el = pktById[spec.id];
      }
    }

    var onWheel = function (ev) {
      if (!runtime.mounted || !runtime.svgEl) return;
      if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
      var deltaY = ev && typeof ev.deltaY === 'number' ? ev.deltaY : 0;
      if (!deltaY) return;
      var zoomMult = Math.exp(-deltaY * 0.0014);
      zoomMult = Math.max(0.72, Math.min(1.38, zoomMult));
      zoomBy(zoomMult, ev.clientX, ev.clientY);
    };

    var onPointerDown = function (ev) {
      if (!ev || !runtime.svgEl) return;
      if (ev.button !== undefined && ev.button !== 0 && ev.pointerType !== 'touch') return;
      cancelViewBoxTween();
      runtime.dragState = {
        startX: typeof ev.clientX === 'number' ? ev.clientX : 0,
        startY: typeof ev.clientY === 'number' ? ev.clientY : 0,
        startVb: cloneVb(runtime.curViewBox),
        moved: false,
        startNodeId: findClosestNodeId(ev.target)
      };
    };

    var onPointerMove = function (ev) {
      if (!ev || !runtime.svgEl) return;
      if (!runtime.dragState) return;
      var cx = typeof ev.clientX === 'number' ? ev.clientX : runtime.dragState.startX;
      var cy = typeof ev.clientY === 'number' ? ev.clientY : runtime.dragState.startY;
      var dx = cx - runtime.dragState.startX;
      var dy = cy - runtime.dragState.startY;
      var dist = Math.hypot(dx, dy);

      if (!runtime.dragState.moved && dist >= 5) {
        runtime.dragState.moved = true;
        runtime.suppressClickUntilMs = nowMs() + 280;
        setClass(runtime.svgEl, 'is-dragging', true);
        setClass(runtime.svgEl, 'is-hovering-node', false);
      }

      if (runtime.dragState.moved) {
        var rect = getViewportRect();
        var svb = runtime.dragState.startVb;
        var scaleX = rect.width > 0 ? (svb.w / rect.width) : 1;
        var scaleY = rect.height > 0 ? (svb.h / rect.height) : 1;
        var svgPerPx = Math.max(scaleX, scaleY);
        runtime.curViewBox = clampViewBox({
          x: svb.x - dx * svgPerPx,
          y: svb.y - dy * svgPerPx,
          w: svb.w,
          h: svb.h
        });
        runtime.activePresetId = null;
        applyViewBox(runtime.curViewBox);
        syncPresetButtonsUi();
      }
    };

    var finishPointer = function (ev, allowSelect) {
      var drag = runtime.dragState;
      runtime.dragState = null;
      if (runtime.svgEl) setClass(runtime.svgEl, 'is-dragging', false);
      if (!drag) return;

      var cx = ev && typeof ev.clientX === 'number' ? ev.clientX : drag.startX;
      var cy = ev && typeof ev.clientY === 'number' ? ev.clientY : drag.startY;
      var dist = Math.hypot(cx - drag.startX, cy - drag.startY);
      var wasMoved = drag.moved || dist >= 5;

      if (wasMoved) {
        runtime.suppressClickUntilMs = nowMs() + 280;
        return;
      }

      if (!allowSelect) return;
      if (ev && ev.button !== undefined && ev.button !== 0 && ev.pointerType !== 'touch') return;

      var hitId = findClosestNodeId(ev && ev.target) || drag.startNodeId;
      runtime.suppressClickUntilMs = nowMs() + 120;
      if (hitId) {
        selectNode(hitId);
      } else if (runtime.selectedNodeId !== null) {
        clearSelection();
      }
    };

    var onPointerUp = function (ev) {
      finishPointer(ev, true);
    };

    var onPointerCancel = function () {
      finishPointer(null, false);
    };

    var onPointerLeave = function () {
      if (runtime.dragState && runtime.dragState.moved) {
        finishPointer(null, false);
      } else {
        runtime.dragState = null;
      }
      if (runtime.svgEl) {
        setClass(runtime.svgEl, 'is-dragging', false);
        setClass(runtime.svgEl, 'is-hovering-node', false);
      }
      if (runtime.hoveredNodeId !== null) {
        runtime.hoveredNodeId = null;
        syncSceneVisualStates();
      }
    };

    var onSvgClick = function (ev) {
      if (nowMs() < runtime.suppressClickUntilMs) return;
      var hitId = findClosestNodeId(ev && ev.target);
      if (hitId) {
        selectNode(hitId);
      } else if (runtime.selectedNodeId !== null) {
        clearSelection();
      }
    };

    var onVisibilityChange = function () {
      if (typeof document !== 'undefined' && document.hidden) {
        stopLoop();
      } else if (runtime.mounted) {
        runtime.lastTickMs = nowMs();
        startLoop();
      }
    };

    var onDocumentClick = function (ev) {
      if (!runtime.scenarioMenuOpen) return;
      if (runtime.scenarioPickerEl && ev && ev.target && typeof runtime.scenarioPickerEl.contains === 'function') {
        if (runtime.scenarioPickerEl.contains(ev.target)) return;
      }
      closeScenarioMenu();
    };

    var onDocumentKeydown = function (ev) {
      if (!runtime.mounted || !ev) return;
      if (ev.key === 'Escape' && runtime.scenarioMenuOpen) {
        closeScenarioMenu();
        return;
      }
      if (!ev.altKey || ev.ctrlKey || ev.metaKey) return;
      if (isEditableTarget(ev.target)) return;

      var digit = null;
      if (typeof ev.key === 'string' && /^[1-9]$/.test(ev.key)) {
        digit = Number(ev.key);
      } else if (typeof ev.code === 'string' && /^Digit[1-9]$/.test(ev.code)) {
        digit = Number(ev.code.slice(5));
      }
      if (digit !== null) {
        var models = getRegistryModels();
        if (models[digit - 1] && models[digit - 1].id) {
          if (typeof ev.preventDefault === 'function') ev.preventDefault();
          closeScenarioMenu();
          setModel(models[digit - 1].id);
        }
      }
    };

    if (runtime.stageEl) {
      runtime.stageEl.addEventListener('wheel', onWheel, { passive: false });
    }
    if (runtime.svgEl) {
      runtime.svgEl.addEventListener('pointerdown', onPointerDown);
      runtime.svgEl.addEventListener('pointermove', onPointerMove);
      runtime.svgEl.addEventListener('pointerup', onPointerUp);
      runtime.svgEl.addEventListener('pointercancel', onPointerCancel);
      runtime.svgEl.addEventListener('pointerleave', onPointerLeave);
      runtime.svgEl.addEventListener('click', onSvgClick);
    }
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', onVisibilityChange);
      document.addEventListener('click', onDocumentClick);
      document.addEventListener('keydown', onDocumentKeydown);
    }

    runtime.boundHandlers = {
      onWheel: onWheel,
      onPointerDown: onPointerDown,
      onPointerMove: onPointerMove,
      onPointerUp: onPointerUp,
      onPointerCancel: onPointerCancel,
      onPointerLeave: onPointerLeave,
      onSvgClick: onSvgClick,
      onVisibilityChange: onVisibilityChange,
      onDocumentClick: onDocumentClick,
      onDocumentKeydown: onDocumentKeydown
    };
  }

  function detachListenersOnly() {
    stopLoop();
    cancelViewBoxTween();

    var bh = runtime.boundHandlers || {};
    if (runtime.stageEl && typeof runtime.stageEl.removeEventListener === 'function' && bh.onWheel) {
      runtime.stageEl.removeEventListener('wheel', bh.onWheel);
    }
    if (runtime.svgEl && typeof runtime.svgEl.removeEventListener === 'function') {
      if (bh.onPointerDown) runtime.svgEl.removeEventListener('pointerdown', bh.onPointerDown);
      if (bh.onPointerMove) runtime.svgEl.removeEventListener('pointermove', bh.onPointerMove);
      if (bh.onPointerUp) runtime.svgEl.removeEventListener('pointerup', bh.onPointerUp);
      if (bh.onPointerCancel) runtime.svgEl.removeEventListener('pointercancel', bh.onPointerCancel);
      if (bh.onPointerLeave) runtime.svgEl.removeEventListener('pointerleave', bh.onPointerLeave);
      if (bh.onSvgClick) runtime.svgEl.removeEventListener('click', bh.onSvgClick);
    }
    if (typeof document !== 'undefined' && typeof document.removeEventListener === 'function') {
      if (bh.onVisibilityChange) document.removeEventListener('visibilitychange', bh.onVisibilityChange);
      if (bh.onDocumentClick) document.removeEventListener('click', bh.onDocumentClick);
      if (bh.onDocumentKeydown) document.removeEventListener('keydown', bh.onDocumentKeydown);
    }
    runtime.boundHandlers = {};
  }

  function resetSceneCollections() {
    runtime.workspaceEl = null;
    runtime.stageEl = null;
    runtime.svgEl = null;
    runtime.inspectorEl = null;
    runtime.hudZoomEl = null;
    runtime.playBtnEl = null;
    runtime.wideBtnEl = null;
    runtime.scenarioMenuEl = null;
    runtime.scenarioTriggerEl = null;
    runtime.scenarioPickerEl = null;
    runtime.scenarioMenuOpen = false;
    runtime.modelBtnsById = {};
    runtime.scenarioPickBtnsById = {};
    runtime.simBtns = [];
    runtime.connBadgeById = {};
    runtime.presetBtnsById = {};
    runtime.storyBtnsById = {};
    runtime.layerBtnsById = {};
    runtime.visualBtnsByKey = {};
    runtime.zoneElsById = {};
    runtime.connElsById = {};
    runtime.nodeElsById = {};
    runtime.packetItems = [];
    runtime.connPathById = {};
    runtime.normZones = [];
    runtime.normNodes = [];
    runtime.normConns = [];
    runtime.normFlows = [];
    runtime.storyStepById = {};
    runtime.simStateById = {};
    runtime.simulator = null;
  }

  function unmount() {
    detachListenersOnly();
    resetSceneCollections();

    runtime.mounted = false;
    runtime.containerEl = null;
    runtime.isFlowPaused = false;
    runtime.isInspectorCollapsed = false;
    runtime.activeSimState = null;
    runtime.activeStoryStep = 'all';
    runtime.flowClockSec = 0;
    runtime.dragState = null;
    runtime.suppressClickUntilMs = 0;
  }

  function mountCurrentModel() {
    var container = runtime.containerEl;
    if (!container) return;

    var rawTopology = getActiveRawTopology();
    var topology = resolveModelTopology(rawTopology);
    if (!topology) {
      container.innerHTML = '<div class="sp-empty-state">Không tìm thấy dữ liệu mô hình triển khai.</div>';
      return;
    }

    detachListenersOnly();
    resetSceneCollections();

    runtime.mounted = true;
    runtime.topology = topology;
    runtime.selectedNodeId = null;
    runtime.hoveredNodeId = null;
    runtime.activePresetId = 'overview';
    runtime.activeStoryStep = 'all';
    runtime.isFlowPaused = false;
    runtime.connectionsVisible = true;
    runtime.trafficVisible = true;
    runtime.flowClockSec = 0;
    runtime.lastTickMs = 0;
    runtime.layerVisible = {};

    var layers = Array.isArray(topology.layers) ? topology.layers : [];
    for (var i = 0; i < layers.length; i++) {
      if (layers[i] && layers[i].id) {
        runtime.layerVisible[layers[i].id] = layers[i].defaultVisible !== false;
      }
    }

    indexTopology(topology);
    runtime.activeSimState = runtime.simulator ? runtime.simulator.defaultState : null;
    runtime.baseViewBox = getBaseViewBox(topology);
    runtime.curViewBox = cloneVb(runtime.baseViewBox);

    container.innerHTML = buildStageDomHtml(topology);

    runtime.stageEl = container.querySelector('.sp-net3d-stage');
    runtime.svgEl = container.querySelector('.sp-net3d-svg');
    runtime.inspectorEl = container.querySelector('.sp-net3d-inspector');
    runtime.hudZoomEl = container.querySelector('.sp-net3d-hud-zoom-val');

    bindStageInteractions();
    renderInspector();
    applyViewBox(runtime.curViewBox);

    syncModelButtonsUi();
    syncSimulatorUi();
    syncToggleButtonsUi();
    syncPresetButtonsUi();
    syncStoryButtonsUi();
    syncPlayButtonUi();
    syncInspectorCollapseUi();
    syncSceneVisualStates();
    updateFlowPacketPositions();
    startLoop();

    if (runtime.pendingRouteParams) {
      var pending = runtime.pendingRouteParams;
      runtime.pendingRouteParams = null;
      applySubRouteParams(pending);
    }
  }

  function applySubRouteParams(params) {
    if (!params || !runtime.mounted) return;
    if (params.sim && runtime.simulator && runtime.simStateById[params.sim]) {
      setSimulatorState(params.sim);
    }
    if (params.step && runtime.storyStepById[params.step]) {
      setStoryStep(params.step);
    }
    if (params.node && runtime.nodeById[params.node]) {
      selectNode(params.node);
    }
  }

  function setModel(modelId) {
    var entry = getModelEntry(modelId);
    if (!entry) return;
    runtime.activeSimState = null;
    runtime.activeModelId = entry.id;
    if (!runtime.mounted || !runtime.containerEl) return;
    mountCurrentModel();
    notifyRouteChange();
  }

  function prevModel() {
    var list = getRegistryModels();
    if (list.length <= 1) return;
    var activeId = getActiveModelId();
    var idx = 0;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === activeId) {
        idx = i;
        break;
      }
    }
    var prevIdx = (idx - 1 + list.length) % list.length;
    setModel(list[prevIdx].id);
  }

  function nextModel() {
    var list = getRegistryModels();
    if (list.length <= 1) return;
    var activeId = getActiveModelId();
    var idx = 0;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === activeId) {
        idx = i;
        break;
      }
    }
    var nextIdx = (idx + 1) % list.length;
    setModel(list[nextIdx].id);
  }

  function applyRouteParams(params) {
    if (!params || typeof params !== 'object') return;
    var prevSuppress = runtime.suppressRouteSync;
    runtime.suppressRouteSync = true;
    try {
      var targetEntry = params.model ? getModelEntry(params.model) : null;
      if (targetEntry) {
        if (!runtime.mounted) {
          runtime.activeModelId = targetEntry.id;
          runtime.pendingRouteParams = {
            sim: params.sim || null,
            step: params.step || null,
            node: params.node || null
          };
          return;
        }
        if (targetEntry.id !== getActiveModelId()) {
          runtime.activeModelId = targetEntry.id;
          runtime.activeSimState = null;
          mountCurrentModel();
        }
      }
      if (runtime.mounted) {
        if (targetEntry && !params.sim && runtime.simulator && getSimulatorState() !== runtime.simulator.defaultState) {
          setSimulatorState(runtime.simulator.defaultState);
        }
        if (targetEntry && !params.step && runtime.activeStoryStep !== 'all') {
          setStoryStep('all');
        }
        if (targetEntry && !params.node && runtime.selectedNodeId) {
          clearSelection();
        }
        applySubRouteParams(params);
      } else {
        runtime.pendingRouteParams = {
          sim: params.sim || null,
          step: params.step || null,
          node: params.node || null
        };
      }
    } finally {
      runtime.suppressRouteSync = prevSuppress;
    }
    if (runtime.mounted) {
      notifyRouteChange();
    }
  }

  function render(container, snapshot, callbacks) {
    unmount();
    if (!container) return;

    runtime.containerEl = container;
    runtime.snapshot = snapshot || {};
    runtime.callbacks = callbacks || {};
    runtime.hashEnabled = Boolean(callbacks && callbacks.hashEnabled);
    if (!runtime.activeModelId || !getModelEntry(runtime.activeModelId)) {
      runtime.activeModelId = getDefaultModelId();
    }
    mountCurrentModel();
  }

  SP.DiagramEngine = {
    render: render,
    mount: render,
    unmount: unmount,
    clearSelection: clearSelection,
    selectNode: selectNode,
    setCameraPreset: setCameraPreset,
    setStoryStep: setStoryStep,
    setModel: setModel,
    prevModel: prevModel,
    nextModel: nextModel,
    getActiveModelId: getActiveModelId,
    setSimulatorState: setSimulatorState,
    getSimulatorState: getSimulatorState,
    setHeartbeatState: setSimulatorState,
    getHeartbeatState: getSimulatorState,
    applyRouteParams: applyRouteParams,
    getRouteParams: getRouteParams,
    copyDemoLink: copyDemoLink,
    resetView: resetView,
    toggleInspector: toggleInspector,
    setInspectorCollapsed: setInspectorCollapsed,
    isInspectorCollapsed: isInspectorCollapsed
  };

  SP.Network3D = SP.DiagramEngine;
})(window.SP);
