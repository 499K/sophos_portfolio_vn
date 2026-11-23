window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — Declarative Deployment Model Registry
 * Manages pluggable deployment architecture models without engine hardcoding.
 */
(function (SP) {
  'use strict';

  var _byId = {};
  var _seqById = {};
  var _insertOrder = [];
  var _nextSeq = 0;

  function sortComparator(a, b) {
    if (a.order !== b.order) {
      return a.order - b.order;
    }
    return (_seqById[a.id] || 0) - (_seqById[b.id] || 0);
  }

  function getAll() {
    var list = [];
    for (var i = 0; i < _insertOrder.length; i++) {
      var id = _insertOrder[i];
      if (Object.prototype.hasOwnProperty.call(_byId, id)) {
        list.push(_byId[id]);
      }
    }
    list.sort(sortComparator);
    return list;
  }

  function syncGlobals() {
    var sorted = getAll();
    SP.DEPLOYMENT_MODELS = sorted;
    var byIdCopy = {};
    for (var i = 0; i < sorted.length; i++) {
      byIdCopy[sorted[i].id] = sorted[i];
    }
    SP.MODELS_BY_ID = byIdCopy;
  }

  function cleanupLegacyGlobal(entry) {
    if (!entry || !entry.legacyGlobalKey) return;
    var key = entry.legacyGlobalKey;
    if (Object.prototype.hasOwnProperty.call(SP, key) && SP[key] === entry.topology) {
      delete SP[key];
    }
  }

  function normalizeSpec(spec) {
    var id = String(spec.id).trim();
    var meta = (spec.topology && spec.topology.meta) || {};
    var order = (typeof spec.order === 'number' && isFinite(spec.order)) ? spec.order : 999;
    var group = spec.group ? String(spec.group).trim() : 'general';
    var groupLabel = spec.groupLabel
      ? String(spec.groupLabel)
      : (spec.group ? String(spec.group) : 'Mô hình Triển khai');
    var badge = spec.badge != null ? String(spec.badge) : '';
    var label = spec.label ? String(spec.label) : (meta.title ? String(meta.title) : id);
    var shortLabel = spec.shortLabel ? String(spec.shortLabel) : label;
    var description = spec.description != null
      ? String(spec.description)
      : (meta.subtitle ? String(meta.subtitle) : '');
    var rawLegacyKey = spec.legacyGlobalKey || spec.topologyKey || null;
    var legacyGlobalKey = rawLegacyKey ? String(rawLegacyKey).trim() : null;

    return {
      id: id,
      order: order,
      group: group,
      groupLabel: groupLabel,
      badge: badge,
      label: label,
      shortLabel: shortLabel,
      description: description,
      legacyGlobalKey: legacyGlobalKey,
      topology: spec.topology
    };
  }

  function register(spec) {
    if (!spec || typeof spec !== 'object') return null;
    if (typeof spec.id !== 'string' && typeof spec.id !== 'number') return null;
    var id = String(spec.id).trim();
    if (!id) return null;
    if (!spec.topology || typeof spec.topology !== 'object') return null;

    var hadExisting = Object.prototype.hasOwnProperty.call(_byId, id);
    var prevEntry = hadExisting ? _byId[id] : null;
    var entry = normalizeSpec(spec);

    if (prevEntry && prevEntry.legacyGlobalKey && prevEntry.legacyGlobalKey !== entry.legacyGlobalKey) {
      cleanupLegacyGlobal(prevEntry);
    }

    if (!hadExisting) {
      _insertOrder.push(id);
      _seqById[id] = _nextSeq++;
    }
    _byId[id] = entry;

    if (entry.legacyGlobalKey) {
      SP[entry.legacyGlobalKey] = entry.topology;
    }

    syncGlobals();
    return entry;
  }

  function unregister(id) {
    if (typeof id !== 'string' && typeof id !== 'number') return false;
    var key = String(id).trim();
    if (!key || !Object.prototype.hasOwnProperty.call(_byId, key)) return false;

    var entry = _byId[key];
    cleanupLegacyGlobal(entry);
    delete _byId[key];
    delete _seqById[key];

    var nextOrder = [];
    for (var i = 0; i < _insertOrder.length; i++) {
      if (_insertOrder[i] !== key) {
        nextOrder.push(_insertOrder[i]);
      }
    }
    _insertOrder = nextOrder;

    syncGlobals();
    return true;
  }

  function getById(id) {
    if (typeof id !== 'string' && typeof id !== 'number') return null;
    var key = String(id).trim();
    return Object.prototype.hasOwnProperty.call(_byId, key) ? _byId[key] : null;
  }

  function getDefaultId() {
    var sorted = getAll();
    return sorted.length ? sorted[0].id : null;
  }

  function getGroups() {
    var sorted = getAll();
    var groups = [];
    var groupMap = {};

    for (var i = 0; i < sorted.length; i++) {
      var item = sorted[i];
      var gid = item.group || 'general';
      var glabel = item.groupLabel || gid;
      if (!Object.prototype.hasOwnProperty.call(groupMap, gid)) {
        var grp = {
          id: gid,
          label: glabel,
          items: []
        };
        groupMap[gid] = grp;
        groups.push(grp);
      } else if (groupMap[gid].label === gid && glabel !== gid) {
        groupMap[gid].label = glabel;
      }
      groupMap[gid].items.push(item);
    }

    return groups;
  }

  function clear() {
    for (var i = 0; i < _insertOrder.length; i++) {
      var id = _insertOrder[i];
      if (Object.prototype.hasOwnProperty.call(_byId, id)) {
        cleanupLegacyGlobal(_byId[id]);
      }
    }
    _byId = {};
    _seqById = {};
    _insertOrder = [];
    _nextSeq = 0;
    syncGlobals();
  }

  SP.ModelRegistry = {
    register: register,
    unregister: unregister,
    getAll: getAll,
    getById: getById,
    getDefaultId: getDefaultId,
    getGroups: getGroups,
    clear: clear
  };

  SP.registerDeploymentModel = SP.ModelRegistry.register;

  if (!Array.isArray(SP.DEPLOYMENT_MODELS)) {
    SP.DEPLOYMENT_MODELS = [];
  }
  if (!SP.MODELS_BY_ID || typeof SP.MODELS_BY_ID !== 'object') {
    SP.MODELS_BY_ID = {};
  }
})(window.SP);
