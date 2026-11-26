window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — Declarative Diagram Layout Engine, Auto-Port Router & Filleted Path Sampler
 * Pure math path builder + non-mutating topology resolver (Grid / AutoFit / AutoPort) + connection/packet SVG renderers.
 */
(function (SP) {
  'use strict';

  var DEFAULT_VIEWBOX = { x: 0, y: 0, w: 1580, h: 1005 };
  var PORT_CLEARANCE = 14;
  var PORT_SLOT_STEP = 24;
  var STRAIGHT_ALIGN_TOL = 4;

  function getSprites() {
    return SP.DiagramSprites || null;
  }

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

  function deepClone(val) {
    if (Array.isArray(val)) {
      var arr = new Array(val.length);
      for (var i = 0; i < val.length; i++) {
        arr[i] = deepClone(val[i]);
      }
      return arr;
    }
    if (val && typeof val === 'object') {
      var out = {};
      var keys = Object.keys(val);
      for (var k = 0; k < keys.length; k++) {
        var key = keys[k];
        out[key] = deepClone(val[key]);
      }
      return out;
    }
    return val;
  }

  /** Parses string, array, or object SVG viewBox specifications into `{ x, y, w, h }`. */
  function parseViewBox(raw, fallback) {
    var Sprites = getSprites();
    var fb = fallback || (Sprites && Sprites.STAGE_VIEWBOX) || DEFAULT_VIEWBOX;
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
    } else if (raw && typeof raw === 'object') {
      var ow = typeof raw.w === 'number' ? raw.w : raw.width;
      var oh = typeof raw.h === 'number' ? raw.h : raw.height;
      if (typeof ow === 'number' && typeof oh === 'number') {
        return {
          x: typeof raw.x === 'number' ? raw.x : 0,
          y: typeof raw.y === 'number' ? raw.y : 0,
          w: ow > 0 ? ow : fb.w,
          h: oh > 0 ? oh : fb.h
        };
      }
    }
    return { x: fb.x, y: fb.y, w: fb.w, h: fb.h };
  }

  function getNodeSvgPos(node) {
    var Sprites = getSprites();
    if (Sprites && typeof Sprites.resolveSvgPos === 'function') {
      return Sprites.resolveSvgPos(node);
    }
    if (node && Array.isArray(node.svgPos) && node.svgPos.length >= 2) {
      return [node.svgPos[0], node.svgPos[1]];
    }
    if (node && typeof node.x === 'number' && typeof node.y === 'number') {
      return [node.x, node.y];
    }
    return [640, 412];
  }

  function getNodeHwBounds(node) {
    var Sprites = getSprites();
    if (Sprites && typeof Sprites.getHardwareBounds === 'function') {
      return Sprites.getHardwareBounds(node && (node.modelType || node.type));
    }
    return { minX: -58, maxX: 58, minY: -34, maxY: 24 };
  }

  function getNodePlaqueBounds(node) {
    var Sprites = getSprites();
    if (Sprites && typeof Sprites.getPlaqueBounds === 'function') {
      return Sprites.getPlaqueBounds(node);
    }
    return { minX: -66, maxX: 68.5, minY: 38, maxY: 74.5, width: 132, height: 34 };
  }

  /** Computes an anchor point 14px clear outside hardware (or plaque bottom) on `port`. */
  function getPortPoint(node, port, portOffset) {
    var pos = getNodeSvgPos(node);
    var nx = Number(pos[0]) || 0;
    var ny = Number(pos[1]) || 0;
    var hw = getNodeHwBounds(node);
    var plaque = getNodePlaqueBounds(node);
    var off = Number(portOffset) || 0;
    var p = port || 'right';

    if (p === 'top') {
      return [r2(nx + off), r2(ny + hw.minY - PORT_CLEARANCE)];
    }
    if (p === 'bottom') {
      return [r2(nx + off), r2(ny + Math.max(hw.maxY, plaque.maxY) + PORT_CLEARANCE)];
    }
    if (p === 'left') {
      return [r2(nx + hw.minX - PORT_CLEARANCE), r2(ny + off)];
    }
    return [r2(nx + hw.maxX + PORT_CLEARANCE), r2(ny + off)];
  }

  function isHorizontalPort(port) {
    return port === 'left' || port === 'right';
  }

  function isVerticalPort(port) {
    return port === 'top' || port === 'bottom';
  }

  function resolveAutoPorts(fromNode, toNode, conn) {
    var fPos = getNodeSvgPos(fromNode);
    var tPos = getNodeSvgPos(toNode);
    var dx = tPos[0] - fPos[0];
    var dy = tPos[1] - fPos[1];

    var fp = conn.fromPort && conn.fromPort !== 'auto' ? conn.fromPort : null;
    var tp = conn.toPort && conn.toPort !== 'auto' ? conn.toPort : null;

    if (!fp && !tp) {
      if (Math.abs(dy) < 90 && Math.abs(dx) >= Math.abs(dy)) {
        fp = dx >= 0 ? 'right' : 'left';
        tp = dx >= 0 ? 'left' : 'right';
      } else {
        fp = dy >= 0 ? 'bottom' : 'top';
        tp = dy >= 0 ? 'top' : 'bottom';
      }
    } else if (fp && !tp) {
      if (isHorizontalPort(fp)) {
        if (Math.abs(dy) >= 70 && ((fp === 'right' && dx > 40) || (fp === 'left' && dx < -40))) {
          tp = dy >= 0 ? 'top' : 'bottom';
        } else {
          tp = fp === 'right' ? 'left' : 'right';
        }
      } else {
        if (Math.abs(dx) >= 70 && Math.abs(dy) < 85) {
          tp = dx >= 0 ? 'left' : 'right';
        } else {
          tp = fp === 'bottom' ? 'top' : 'bottom';
        }
      }
    } else if (!fp && tp) {
      if (isHorizontalPort(tp)) {
        if (Math.abs(dy) >= 70 && ((tp === 'left' && dx > 40) || (tp === 'right' && dx < -40))) {
          fp = dy >= 0 ? 'bottom' : 'top';
        } else {
          fp = tp === 'left' ? 'right' : 'left';
        }
      } else {
        if (Math.abs(dx) >= 70 && Math.abs(dy) < 85) {
          fp = dx >= 0 ? 'right' : 'left';
        } else {
          fp = tp === 'top' ? 'bottom' : 'top';
        }
      }
    }

    return { fromPort: fp, toPort: tp };
  }

  function resolveExplicitPortOffset(conn, side) {
    if (!conn) return null;
    if (side === 'from') {
      if (typeof conn.fromPortOffset === 'number') return conn.fromPortOffset;
      if (typeof conn.fromSlot === 'number') return conn.fromSlot * PORT_SLOT_STEP;
    } else {
      if (typeof conn.toPortOffset === 'number') return conn.toPortOffset;
      if (typeof conn.toSlot === 'number') return conn.toSlot * PORT_SLOT_STEP;
    }
    if (typeof conn.portOffset === 'number') return conn.portOffset;
    if (conn.portOffset && typeof conn.portOffset === 'object' && typeof conn.portOffset[side] === 'number') {
      return conn.portOffset[side];
    }
    if (typeof conn.slot === 'number') return conn.slot * PORT_SLOT_STEP;
    return null;
  }

  function buildOrthogonalRoute(pStart, pEnd, fromPort, toPort, conn) {
    var sx = pStart[0];
    var sy = pStart[1];
    var ex = pEnd[0];
    var ey = pEnd[1];

    var fromHoriz = isHorizontalPort(fromPort);
    var toHoriz = isHorizontalPort(toPort);

    // 1. Aligned straight 2-pt segment when facing ports match within 4px
    if (fromHoriz && toHoriz && fromPort !== toPort && Math.abs(sy - ey) <= STRAIGHT_ALIGN_TOL) {
      var alignedFacingH = (fromPort === 'right' && ex >= sx) || (fromPort === 'left' && ex <= sx);
      if (alignedFacingH) {
        return [[r2(sx), r2(sy)], [r2(ex), r2(sy)]];
      }
    }
    if (!fromHoriz && !toHoriz && fromPort !== toPort && Math.abs(sx - ex) <= STRAIGHT_ALIGN_TOL) {
      var alignedFacingV = (fromPort === 'bottom' && ey >= sy) || (fromPort === 'top' && ey <= sy);
      if (alignedFacingV) {
        return [[r2(sx), r2(sy)], [r2(sx), r2(ey)]];
      }
    }

    // 2. Perpendicular 3-pt L-bend
    if (fromHoriz !== toHoriz) {
      if (fromHoriz) {
        var clearH = (fromPort === 'right' ? ex >= sx : ex <= sx) &&
          (toPort === 'top' ? sy <= ey : sy >= ey);
        if (clearH) {
          return [[r2(sx), r2(sy)], [r2(ex), r2(sy)], [r2(ex), r2(ey)]];
        }
        var midX = conn.corridorX != null
          ? Number(conn.corridorX)
          : r2(sx + (fromPort === 'right' ? 24 : -24));
        var midY = conn.corridorY != null
          ? Number(conn.corridorY)
          : r2(ey + (toPort === 'top' ? -24 : 24));
        return [
          [r2(sx), r2(sy)],
          [r2(midX), r2(sy)],
          [r2(midX), r2(midY)],
          [r2(ex), r2(midY)],
          [r2(ex), r2(ey)]
        ];
      }

      var clearV = (fromPort === 'bottom' ? ey >= sy : ey <= sy) &&
        (toPort === 'left' ? sx <= ex : sx >= ex);
      if (clearV) {
        return [[r2(sx), r2(sy)], [r2(sx), r2(ey)], [r2(ex), r2(ey)]];
      }
      var leadY = conn.corridorY != null
        ? Number(conn.corridorY)
        : r2(sy + (fromPort === 'bottom' ? 24 : -24));
      var leadX = conn.corridorX != null
        ? Number(conn.corridorX)
        : r2(ex + (toPort === 'left' ? -24 : 24));
      return [
        [r2(sx), r2(sy)],
        [r2(sx), r2(leadY)],
        [r2(leadX), r2(leadY)],
        [r2(leadX), r2(ey)],
        [r2(ex), r2(ey)]
      ];
    }

    // 3. Opposite / parallel 4-pt Z-bend
    if (!fromHoriz && !toHoriz) {
      var corY;
      if (conn.corridorY != null) {
        corY = r2(Number(conn.corridorY));
      } else if (fromPort === 'top' && toPort === 'top') {
        corY = r2(Math.min(sy, ey) - 24);
      } else if (fromPort === 'bottom' && toPort === 'bottom') {
        corY = r2(Math.max(sy, ey) + 24);
      } else {
        corY = r2((sy + ey) * 0.5);
      }
      return [[r2(sx), r2(sy)], [r2(sx), corY], [r2(ex), corY], [r2(ex), r2(ey)]];
    }

    var corX;
    if (conn.corridorX != null) {
      corX = r2(Number(conn.corridorX));
    } else if (fromPort === 'left' && toPort === 'left') {
      corX = r2(Math.min(sx, ex) - 24);
    } else if (fromPort === 'right' && toPort === 'right') {
      corX = r2(Math.max(sx, ex) + 24);
    } else {
      corX = r2((sx + ex) * 0.5);
    }
    return [[r2(sx), r2(sy)], [corX, r2(sy)], [corX, r2(ey)], [r2(ex), r2(ey)]];
  }

  /**
   * Resolves Grid node positions, Auto-Fit zone rects, and Auto-Port orthogonal routes
   * on a non-mutating clone of `rawTopology`. Explicit coords (`svgPos`, `svgRect`, `svgPoints`)
   * are preserved verbatim.
   */
  function resolveTopology(rawTopology) {
    if (!rawTopology || typeof rawTopology !== 'object') return rawTopology;
    var Sprites = getSprites();
    var topo = deepClone(rawTopology);
    var meta = topo.meta || {};
    var vb = parseViewBox(meta.stageViewBox, (Sprites && Sprites.STAGE_VIEWBOX) || DEFAULT_VIEWBOX);

    // 1. Grid / Slot Node Positioning
    var gridCfg = topo.grid || { cols: 12, rows: 3, marginX: 90, marginY: 76 };
    var cols = Math.max(1, Number(gridCfg.cols) || 12);
    var rows = Math.max(1, Number(gridCfg.rows) || 3);
    var marginX = gridCfg.marginX != null ? Number(gridCfg.marginX) : 90;
    var marginY = gridCfg.marginY != null ? Number(gridCfg.marginY) : 76;
    var innerW = Math.max(100, vb.w - 2 * marginX);
    var innerH = Math.max(100, vb.h - 2 * marginY);
    var colW = innerW / cols;
    var rowH = innerH / rows;

    var nodes = Array.isArray(topo.nodes) ? topo.nodes : [];
    var nodeById = {};
    for (var ni = 0; ni < nodes.length; ni++) {
      var node = nodes[ni];
      if (!node) continue;
      if (!Array.isArray(node.svgPos) || node.svgPos.length < 2) {
        if (typeof node.x === 'number' && typeof node.y === 'number') {
          node.svgPos = [node.x, node.y];
        } else if (node.grid && typeof node.grid === 'object') {
          var g = node.grid;
          var col = Number(g.col) || 0;
          var row = Number(g.row) || 0;
          var colSpan = Math.max(1, Number(g.colSpan) || 1);
          var rowSpan = Math.max(1, Number(g.rowSpan) || 1);
          var dx = Number(g.dx) || 0;
          var dy = Number(g.dy) || 0;
          node.svgPos = [
            r2(vb.x + marginX + (col + colSpan * 0.5) * colW + dx),
            r2(vb.y + marginY + (row + rowSpan * 0.5) * rowH + dy)
          ];
        }
      }
      if (node.id) {
        nodeById[node.id] = node;
      }
    }

    // 2. Auto-Fit Zone Padding
    var zones = Array.isArray(topo.zones) ? topo.zones : [];
    for (var zi = 0; zi < zones.length; zi++) {
      var zone = zones[zi];
      if (!zone) continue;
      if ((!Array.isArray(zone.svgRect) || zone.svgRect.length < 4) && zone.autoFit) {
        var af = typeof zone.autoFit === 'object' ? zone.autoFit : {};
        var members = [];
        if (Array.isArray(af.nodeIds) && af.nodeIds.length) {
          for (var mi = 0; mi < af.nodeIds.length; mi++) {
            var mNode = nodeById[af.nodeIds[mi]];
            if (mNode) members.push(mNode);
          }
        } else {
          for (var zni = 0; zni < nodes.length; zni++) {
            if (nodes[zni] && nodes[zni].zoneId === zone.id) {
              members.push(nodes[zni]);
            }
          }
        }

        var rx = af.rx != null ? Number(af.rx) : 24;
        if (members.length > 0) {
          var minX = Infinity;
          var maxX = -Infinity;
          var minY = Infinity;
          var maxY = -Infinity;
          for (var k = 0; k < members.length; k++) {
            var mem = members[k];
            var mPos = getNodeSvgPos(mem);
            var hw = getNodeHwBounds(mem);
            var pq = getNodePlaqueBounds(mem);
            minX = Math.min(minX, mPos[0] + Math.min(hw.minX, pq.minX));
            maxX = Math.max(maxX, mPos[0] + Math.max(hw.maxX, pq.maxX));
            minY = Math.min(minY, mPos[1] + Math.min(hw.minY, pq.minY));
            maxY = Math.max(maxY, mPos[1] + Math.max(hw.maxY, pq.maxY));
          }

          var padX = af.padX != null ? Number(af.padX) : 42;
          var padYTop = af.padYTop != null ? Number(af.padYTop) : (zone.badge ? 66 : 44);
          var padYBottom = af.padYBottom != null ? Number(af.padYBottom) : (zone.headerPos === 'bottom' ? 68 : 28);

          var zx = r2(minX - padX);
          var zy = r2(minY - padYTop);
          var zw = r2((maxX - minX) + padX * 2);
          var zh = r2((maxY - minY) + padYTop + padYBottom);

          if (Sprites && typeof Sprites.getZoneHeaderSafeRects === 'function') {
            var probeZone = deepClone(zone);
            probeZone.svgRect = [zx, zy, zw, zh, rx];
            var hdr = Sprites.getZoneHeaderSafeRects(probeZone);
            var minHdrW = zw;
            if (hdr.badges.length >= 2) {
              minHdrW = Math.max(minHdrW, 14 + hdr.badges[0].width + 12 + hdr.badges[1].width + 14);
            } else if (hdr.badges.length === 1) {
              minHdrW = Math.max(minHdrW, 14 + hdr.badges[0].width + 14);
            }
            for (var ti = 0; ti < hdr.tags.length; ti++) {
              minHdrW = Math.max(minHdrW, 16 + hdr.tags[ti].width + 16);
            }
            if (minHdrW > zw) {
              zx = r2(zx - (minHdrW - zw) * 0.5);
              zw = r2(minHdrW);
            }
          }

          zone.svgRect = [zx, zy, zw, zh, rx];
        } else {
          zone.svgRect = [0, 0, 240, 140, rx];
        }
      }
    }

    // 3. Auto-Port Orthogonal Connection Router
    var conns = Array.isArray(topo.connections) ? topo.connections : [];
    var routeItems = [];
    var portBuckets = {};

    for (var ci = 0; ci < conns.length; ci++) {
      var conn = conns[ci];
      if (!conn) continue;
      if (Array.isArray(conn.svgPoints) && conn.svgPoints.length >= 2) continue;
      if (Array.isArray(conn.points) && conn.points.length >= 2) continue;

      var fromNode = conn.from ? nodeById[conn.from] : null;
      var toNode = conn.to ? nodeById[conn.to] : null;
      if (!fromNode || !toNode) continue;

      var ports = resolveAutoPorts(fromNode, toNode, conn);
      var item = {
        conn: conn,
        fromNode: fromNode,
        toNode: toNode,
        fromPort: ports.fromPort,
        toPort: ports.toPort,
        fromOffset: resolveExplicitPortOffset(conn, 'from'),
        toOffset: resolveExplicitPortOffset(conn, 'to')
      };
      routeItems.push(item);

      if (item.fromOffset === null) {
        var fKey = fromNode.id + ':' + item.fromPort;
        portBuckets[fKey] = portBuckets[fKey] || [];
        portBuckets[fKey].push({ item: item, side: 'from', port: item.fromPort, selfNode: fromNode, otherNode: toNode });
      }
      if (item.toOffset === null) {
        var tKey = toNode.id + ':' + item.toPort;
        portBuckets[tKey] = portBuckets[tKey] || [];
        portBuckets[tKey].push({ item: item, side: 'to', port: item.toPort, selfNode: toNode, otherNode: fromNode });
      }
    }

    // Assign non-overlapping symmetric port slots sorted along perpendicular axis
    var bucketKeys = Object.keys(portBuckets);
    for (var bi = 0; bi < bucketKeys.length; bi++) {
      var bucket = portBuckets[bucketKeys[bi]];
      if (bucket.length === 1) {
        var single = bucket[0];
        if (single.side === 'from') single.item.fromOffset = 0;
        else single.item.toOffset = 0;
        continue;
      }

      var useXSort = isVerticalPort(bucket[0].port);
      bucket.sort(function (a, b) {
        var ap = getNodeSvgPos(a.otherNode);
        var bp = getNodeSvgPos(b.otherNode);
        return useXSort ? (ap[0] - bp[0]) : (ap[1] - bp[1]);
      });

      var count = bucket.length;
      for (var si = 0; si < count; si++) {
        var entry = bucket[si];
        var slotVal = (si - (count - 1) * 0.5) * PORT_SLOT_STEP;
        if (entry.side === 'from') entry.item.fromOffset = r2(slotVal);
        else entry.item.toOffset = r2(slotVal);
      }
    }

    // Build routes and prevent overlapping parallel Z-bend corridors
    var zHorizCorridors = [];
    var zVertCorridors = [];
    for (var ri = 0; ri < routeItems.length; ri++) {
      var rItem = routeItems[ri];
      var rConn = rItem.conn;
      var pStart = getPortPoint(rItem.fromNode, rItem.fromPort, rItem.fromOffset);
      var pEnd = getPortPoint(rItem.toNode, rItem.toPort, rItem.toOffset);
      var pts = buildOrthogonalRoute(pStart, pEnd, rItem.fromPort, rItem.toPort, rConn);

      // Stagger shared parallel Z-bend corridors when X/Y spans overlap and corridor wasn't explicitly fixed
      if (pts.length === 4) {
        var isHorizCor = Math.abs(pts[1][1] - pts[2][1]) < 1e-4 && Math.abs(pts[1][0] - pts[2][0]) > 1;
        var isVertCor = Math.abs(pts[1][0] - pts[2][0]) < 1e-4 && Math.abs(pts[1][1] - pts[2][1]) > 1;
        if (isHorizCor && rConn.corridorY == null) {
          var xMin = Math.min(pts[1][0], pts[2][0]);
          var xMax = Math.max(pts[1][0], pts[2][0]);
          var corY = pts[1][1];
          var shiftIdx = 0;
          while (shiftIdx < 6) {
            var candY = r2(corY + (shiftIdx === 0 ? 0 : (shiftIdx % 2 === 1 ? 12 : -12) * Math.ceil(shiftIdx / 2)));
            var collidesY = false;
            for (var hy = 0; hy < zHorizCorridors.length; hy++) {
              var prevH = zHorizCorridors[hy];
              if (Math.abs(prevH.y - candY) < 10 && xMin < prevH.xMax - 2 && prevH.xMin < xMax - 2) {
                collidesY = true;
                break;
              }
            }
            if (!collidesY) {
              pts[1][1] = candY;
              pts[2][1] = candY;
              zHorizCorridors.push({ y: candY, xMin: xMin, xMax: xMax });
              break;
            }
            shiftIdx++;
          }
        } else if (isVertCor && rConn.corridorX == null) {
          var yMin = Math.min(pts[1][1], pts[2][1]);
          var yMax = Math.max(pts[1][1], pts[2][1]);
          var corX = pts[1][0];
          var shiftX = 0;
          while (shiftX < 6) {
            var candX = r2(corX + (shiftX === 0 ? 0 : (shiftX % 2 === 1 ? 12 : -12) * Math.ceil(shiftX / 2)));
            var collidesX = false;
            for (var vx = 0; vx < zVertCorridors.length; vx++) {
              var prevV = zVertCorridors[vx];
              if (Math.abs(prevV.x - candX) < 10 && yMin < prevV.yMax - 2 && prevV.yMin < yMax - 2) {
                collidesX = true;
                break;
              }
            }
            if (!collidesX) {
              pts[1][0] = candX;
              pts[2][0] = candX;
              zVertCorridors.push({ x: candX, yMin: yMin, yMax: yMax });
              break;
            }
            shiftX++;
          }
        }
      }

      rConn.svgPoints = pts;

      if ((rConn.tag || rConn.midpointLabel) && !Array.isArray(rConn.tagPos)) {
        var pInfo = buildFilletedSvgPath(pts, 14);
        var mid = pInfo.midpoint || { x: (pStart[0] + pEnd[0]) * 0.5, y: (pStart[1] + pEnd[1]) * 0.5 };
        rConn.tagPos = [r2(mid.x), r2(mid.y - 24)];
      }
    }

    return topo;
  }

  // ---------------------------------------------------------------------------
  // 5. Pure-Math Filleted SVG Path Builder & Constant-Speed Arc-Length Sampler
  // ---------------------------------------------------------------------------
  function dedupePoints(points) {
    var out = [];
    for (var i = 0; i < points.length; i++) {
      var p = points[i];
      if (!p || p.length < 2) continue;
      if (out.length === 0) {
        out.push([Number(p[0]), Number(p[1])]);
      } else {
        var prev = out[out.length - 1];
        if (Math.hypot(p[0] - prev[0], p[1] - prev[1]) > 1e-4) {
          out.push([Number(p[0]), Number(p[1])]);
        }
      }
    }
    return out;
  }

  function evalQuadPoint(p0, p1, p2, t) {
    var mt = 1 - t;
    return [
      mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0],
      mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]
    ];
  }

  function evalQuadAngleDeg(p0, p1, p2, t) {
    var mt = 1 - t;
    var dx = 2 * mt * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
    var dy = 2 * mt * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
    if (Math.hypot(dx, dy) < 1e-6) {
      dx = p2[0] - p0[0];
      dy = p2[1] - p0[1];
    }
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  function buildQuadLut(p0, p1, p2, steps) {
    var n = steps || 20;
    var lut = [{ t: 0, s: 0 }];
    var prev = p0;
    var acc = 0;
    for (var i = 1; i <= n; i++) {
      var t = i / n;
      var pt = evalQuadPoint(p0, p1, p2, t);
      acc += Math.hypot(pt[0] - prev[0], pt[1] - prev[1]);
      lut.push({ t: t, s: acc });
      prev = pt;
    }
    return { lut: lut, length: acc };
  }

  function sampleSegmentAtLen(seg, localS) {
    if (seg.type === 'line') {
      var frac = seg.length > 1e-6 ? Math.max(0, Math.min(1, localS / seg.length)) : 0;
      return {
        x: seg.p0[0] + (seg.p1[0] - seg.p0[0]) * frac,
        y: seg.p0[1] + (seg.p1[1] - seg.p0[1]) * frac,
        angleDeg: seg.angleDeg
      };
    }

    // Quadratic Bezier via piecewise arc-length LUT
    var sClamped = Math.max(0, Math.min(seg.length, localS));
    var lut = seg.lut;
    var t = 0;
    if (sClamped >= seg.length) {
      t = 1;
    } else if (sClamped > 0 && lut.length > 1) {
      for (var i = 1; i < lut.length; i++) {
        if (sClamped <= lut[i].s) {
          var s0 = lut[i - 1].s;
          var s1 = lut[i].s;
          var span = s1 - s0;
          var alpha = span > 1e-6 ? (sClamped - s0) / span : 0;
          t = lut[i - 1].t + (lut[i].t - lut[i - 1].t) * alpha;
          break;
        }
      }
    }
    var pt = evalQuadPoint(seg.p0, seg.ctrl, seg.p2, t);
    return {
      x: pt[0],
      y: pt[1],
      angleDeg: evalQuadAngleDeg(seg.p0, seg.ctrl, seg.p2, t)
    };
  }

  function buildFilletedSvgPath(points, radius) {
    var r = radius == null ? 14 : Math.max(0, Number(radius) || 0);
    var pts = dedupePoints(Array.isArray(points) ? points : []);
    if (pts.length === 0) {
      return {
        d: '',
        segments: [],
        totalLength: 0,
        midpoint: { x: 0, y: 0, angleDeg: 0 },
        endPoint: { x: 0, y: 0 },
        endAngleDeg: 0
      };
    }
    if (pts.length === 1) {
      return {
        d: 'M ' + r2(pts[0][0]) + ' ' + r2(pts[0][1]),
        segments: [],
        totalLength: 0,
        midpoint: { x: pts[0][0], y: pts[0][1], angleDeg: 0 },
        endPoint: { x: pts[0][0], y: pts[0][1] },
        endAngleDeg: 0
      };
    }

    var n = pts.length;
    var legLens = [];
    for (var i = 0; i < n - 1; i++) {
      legLens.push(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]));
    }

    // Per-corner fillet trims bounded strictly <= 48% of adjacent legs so corners never overlap
    var trims = new Array(n).fill(0);
    if (r > 0 && n >= 3) {
      for (var c = 1; c <= n - 2; c++) {
        var lenIn = legLens[c - 1];
        var lenOut = legLens[c];
        var uInX = (pts[c][0] - pts[c - 1][0]) / lenIn;
        var uInY = (pts[c][1] - pts[c - 1][1]) / lenIn;
        var uOutX = (pts[c + 1][0] - pts[c][0]) / lenOut;
        var uOutY = (pts[c + 1][1] - pts[c][1]) / lenOut;
        var cross = Math.abs(uInX * uOutY - uInY * uOutX);
        var dot = uInX * uOutX + uInY * uOutY;
        if (cross < 1e-4 && dot > 0) {
          trims[c] = 0;
        } else {
          trims[c] = Math.min(r, lenIn * 0.48, lenOut * 0.48);
        }
      }
    }

    var segments = [];
    var dParts = ['M ' + r2(pts[0][0]) + ' ' + r2(pts[0][1])];
    var cursor = [pts[0][0], pts[0][1]];
    var totalLen = 0;

    function pushLine(p0, p1) {
      var len = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      if (len < 1e-4) return;
      var ang = (Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180) / Math.PI;
      segments.push({
        type: 'line',
        p0: [p0[0], p0[1]],
        p1: [p1[0], p1[1]],
        length: len,
        startLen: totalLen,
        endLen: totalLen + len,
        angleDeg: ang
      });
      totalLen += len;
      dParts.push('L ' + r2(p1[0]) + ' ' + r2(p1[1]));
    }

    for (var j = 1; j <= n - 2; j++) {
      var tr = trims[j];
      if (tr > 1e-4) {
        var prevP = pts[j - 1];
        var currP = pts[j];
        var nextP = pts[j + 1];
        var dIn = legLens[j - 1];
        var dOut = legLens[j];
        var pEnter = [
          currP[0] - ((currP[0] - prevP[0]) / dIn) * tr,
          currP[1] - ((currP[1] - prevP[1]) / dIn) * tr
        ];
        var pExit = [
          currP[0] + ((nextP[0] - currP[0]) / dOut) * tr,
          currP[1] + ((nextP[1] - currP[1]) / dOut) * tr
        ];
        pushLine(cursor, pEnter);

        var qInfo = buildQuadLut(pEnter, currP, pExit, 20);
        if (qInfo.length > 1e-4) {
          segments.push({
            type: 'quad',
            p0: [pEnter[0], pEnter[1]],
            ctrl: [currP[0], currP[1]],
            p2: [pExit[0], pExit[1]],
            lut: qInfo.lut,
            length: qInfo.length,
            startLen: totalLen,
            endLen: totalLen + qInfo.length
          });
          totalLen += qInfo.length;
          dParts.push('Q ' + r2(currP[0]) + ' ' + r2(currP[1]) + ' ' + r2(pExit[0]) + ' ' + r2(pExit[1]));
        }
        cursor = pExit;
      } else {
        pushLine(cursor, pts[j]);
        cursor = [pts[j][0], pts[j][1]];
      }
    }

    var lastP = pts[n - 1];
    pushLine(cursor, lastP);

    var startAngleDeg = 0;
    var endAngleDeg = 0;
    if (segments.length > 0) {
      var firstSeg = segments[0];
      var startSample = sampleSegmentAtLen(firstSeg, 0);
      startAngleDeg = r2(startSample.angleDeg);
      var lastSeg = segments[segments.length - 1];
      var endSample = sampleSegmentAtLen(lastSeg, lastSeg.length);
      endAngleDeg = r2(endSample.angleDeg);
    }

    var pathInfo = {
      d: dParts.join(' '),
      segments: segments,
      totalLength: r2(totalLen),
      midpoint: { x: lastP[0], y: lastP[1], angleDeg: endAngleDeg },
      startPoint: { x: r2(pts[0][0]), y: r2(pts[0][1]) },
      startAngleDeg: startAngleDeg,
      endPoint: { x: r2(lastP[0]), y: r2(lastP[1]) },
      endAngleDeg: endAngleDeg
    };

    pathInfo.midpoint = samplePathAt(pathInfo, 0.5);
    return pathInfo;
  }

  function samplePathAt(pathInfo, u) {
    if (!pathInfo || !pathInfo.segments || pathInfo.segments.length === 0 || pathInfo.totalLength <= 1e-6) {
      var ep = pathInfo && pathInfo.endPoint ? pathInfo.endPoint : { x: 0, y: 0 };
      return {
        x: r2(ep.x),
        y: r2(ep.y),
        angleDeg: r2(pathInfo && pathInfo.endAngleDeg ? pathInfo.endAngleDeg : 0)
      };
    }

    var clampedU = Math.max(0, Math.min(1, Number(u) || 0));
    var targetS = clampedU * pathInfo.totalLength;
    var segs = pathInfo.segments;
    var seg = segs[segs.length - 1];
    for (var i = 0; i < segs.length; i++) {
      if (targetS <= segs[i].endLen || i === segs.length - 1) {
        seg = segs[i];
        break;
      }
    }
    var pt = sampleSegmentAtLen(seg, targetS - seg.startLen);
    return {
      x: r2(pt.x),
      y: r2(pt.y),
      angleDeg: r2(pt.angleDeg)
    };
  }

  // ---------------------------------------------------------------------------
  // 6. renderConnectionSvg(conn, pathInfo) & renderPacketBeadSvg(flow, packetId)
  // ---------------------------------------------------------------------------
  var CONN_STYLES = {
    'span-mirror': { stroke: '#D97706', width: 2.4, dash: ' stroke-dasharray="7 5"' },
    wireless: { stroke: '#059669', width: 2.2, dash: ' stroke-dasharray="4 4"' },
    dmz: { stroke: '#0284C7', width: 2.4, dash: '' },
    iot: { stroke: '#0F766E', width: 2.3, dash: '' },
    sdwan: { stroke: '#0284C7', width: 2.5, dash: '' },
    vpn: { stroke: '#2563EB', width: 2.4, dash: '' },
    ztna: { stroke: '#7C3AED', width: 2.4, dash: ' stroke-dasharray="5 3.5"' },
    inline: { stroke: '#1F1E1B', width: 2.6, dash: '' },
    'story-step': { stroke: '#1D4ED8', width: 3.1, dash: '' },
    telemetry: { stroke: '#4F46E5', width: 2.4, dash: '' },
    heartbeat: { stroke: '#059669', width: 2.7, dash: '' },
    guard: { stroke: '#0F766E', width: 2.3, dash: ' stroke-dasharray="6 4"' },
    response: { stroke: '#DC2626', width: 2.7, dash: ' stroke-dasharray="7 4.5"' },
    primary: { stroke: '#1F1E1B', width: 2.5, dash: '' }
  };

  function renderConnectionSvg(conn, pathInfo) {
    if (!conn || !pathInfo || !pathInfo.d) return '';
    var kind = conn.kind || conn.type || 'lan';
    var isSpan = kind === 'span-mirror';
    var style = CONN_STYLES[kind] || { stroke: '#1F1E1B', width: 2.2, dash: '' };
    var strokeColor = style.stroke;
    var strokeWidth = style.width;
    var dashAttr = style.dash;

    var endX = r2(pathInfo.endPoint.x);
    var endY = r2(pathInfo.endPoint.y);
    var endDeg = r2(pathInfo.endAngleDeg);
    var isBoldArrow = kind === 'story-step' || kind === 'response';
    var arrowPts = isBoldArrow ? '-11,-5.5 2,0 -11,5.5' : '-10,-5 2,0 -10,5';

    var parts = [
      '<g class="sp-iso-conn" data-conn-id="' + esc(conn.id) + '" data-kind="' + esc(kind) + '" ' +
      'data-from="' + esc(conn.from) + '" data-to="' + esc(conn.to) + '">',
      '<path class="sp-iso-conn-hit" d="' + pathInfo.d + '" fill="none" stroke="transparent" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>',
      '<path class="sp-iso-conn-line" d="' + pathInfo.d + '" fill="none" stroke="' + strokeColor + '" stroke-width="' + strokeWidth + '"' + dashAttr + ' stroke-linecap="round" stroke-linejoin="round"/>',
      '<polygon class="sp-iso-conn-arrow" points="' + arrowPts + '" transform="translate(' + endX + ', ' + endY + ') rotate(' + endDeg + ')" fill="' + strokeColor + '" stroke="#1F1E1B" stroke-width="0.9" stroke-linejoin="round"/>'
    ];

    if (kind === 'heartbeat' || Boolean(conn.bidirectional)) {
      var startPt = pathInfo.startPoint || samplePathAt(pathInfo, 0);
      var startForwardDeg = typeof pathInfo.startAngleDeg === 'number'
        ? pathInfo.startAngleDeg
        : (startPt && typeof startPt.angleDeg === 'number' ? startPt.angleDeg : endDeg);
      var startX = r2(startPt.x);
      var startY = r2(startPt.y);
      var startArrowDeg = r2(startForwardDeg + 180);
      parts.push(
        '<polygon class="sp-iso-conn-arrow sp-iso-conn-arrow--start" points="' + arrowPts + '" transform="translate(' + startX + ', ' + startY + ') rotate(' + startArrowDeg + ')" fill="' + strokeColor + '" stroke="#1F1E1B" stroke-width="0.9" stroke-linejoin="round"/>'
      );
    }

    if (isSpan) {
      var tagPos = Array.isArray(conn.tagPos) && conn.tagPos.length >= 2
        ? conn.tagPos
        : (pathInfo.midpoint ? [pathInfo.midpoint.x, pathInfo.midpoint.y - 32] : [848, 378]);
      var tx = r2(tagPos[0]);
      var ty = r2(tagPos[1]);
      var badgeText = conn.midpointLabel || conn.tag || 'SPAN / Port Mirror (Read-Only)';
      var bw = Math.max(132, Math.min(204, Math.ceil(badgeText.length * 5.65 + 32)));
      if (bw % 2 !== 0) bw += 1;
      var halfBw = bw / 2;

      parts.push(
        '<g class="sp-iso-span-badge" transform="translate(' + tx + ', ' + ty + ')">',
        '<rect x="' + r2(-halfBw + 2.5) + '" y="-10.5" width="' + bw + '" height="25" rx="8" fill="#1F1E1B"/>',
        '<rect x="' + (-halfBw) + '" y="-13" width="' + bw + '" height="25" rx="8" fill="#FEF3C7" stroke="#1F1E1B" stroke-width="1.5"/>',
        '<circle cx="' + r2(-halfBw + 12) + '" cy="-0.5" r="3.4" fill="#D97706" stroke="#1F1E1B" stroke-width="1"/>',
        '<text x="' + r2(-halfBw + 21) + '" y="3" font-size="10" font-weight="700" fill="#92400E">' + esc(badgeText) + '</text>',
        '</g>'
      );
    } else if (conn.tag || conn.midpointLabel) {
      var pillText = conn.tag || conn.midpointLabel;
      var tPos = Array.isArray(conn.tagPos) && conn.tagPos.length >= 2
        ? conn.tagPos
        : (pathInfo.midpoint ? [pathInfo.midpoint.x, pathInfo.midpoint.y - 26] : [640, 400]);
      var ptx = r2(tPos[0]);
      var pty = r2(tPos[1]);
      var pbw = Math.max(120, Math.min(296, Math.ceil(pillText.length * 5.5 + 32)));
      if (conn.id === 'conn-heartbeat') {
        pbw = Math.max(pbw, 280);
      }
      if (conn.minBadgeWidth) {
        pbw = Math.max(pbw, Number(conn.minBadgeWidth) || 0);
      }
      if (pbw % 2 !== 0) pbw += 1;
      var halfPbw = pbw / 2;
      var pillStroke = strokeColor;
      var pillDot = strokeColor;
      var pillTextFill = kind === 'heartbeat' ? '#065F46' : (kind === 'guard' ? '#0F766E' : (kind === 'response' ? '#991B1B' : '#1E293B'));

      parts.push(
        '<g class="sp-iso-span-badge sp-iso-conn-badge" data-badge-kind="' + esc(kind) + '" data-badge-conn-id="' + esc(conn.id) + '" transform="translate(' + ptx + ', ' + pty + ')">',
        '<rect class="sp-iso-conn-badge-shadow" x="' + r2(-halfPbw + 2.5) + '" y="-10.5" width="' + pbw + '" height="25" rx="8" fill="#1F1E1B"/>',
        '<rect class="sp-iso-conn-badge-bg" x="' + (-halfPbw) + '" y="-13" width="' + pbw + '" height="25" rx="8" fill="#FFFFFF" stroke="' + pillStroke + '" stroke-width="1.5"/>',
        '<circle class="sp-iso-conn-badge-dot" cx="' + r2(-halfPbw + 12) + '" cy="-0.5" r="3.4" fill="' + pillDot + '" stroke="#1F1E1B" stroke-width="1"/>',
        '<text class="sp-iso-conn-badge-text" x="' + r2(-halfPbw + 21) + '" y="3" font-size="10" font-weight="700" fill="' + pillTextFill + '">' + esc(pillText) + '</text>',
        '</g>'
      );
    }

    if (Array.isArray(conn.blockPos) && conn.blockPos.length >= 2) {
      var bx = r2(conn.blockPos[0]);
      var by = r2(conn.blockPos[1]);
      parts.push(
        '<g class="sp-iso-conn-block-mark" data-block-conn-id="' + esc(conn.id) + '" transform="translate(' + bx + ', ' + by + ')" aria-hidden="true">' +
        '<circle r="13" fill="#FFFFFF"/>' +
        '<circle r="10.5" fill="#DC2626" stroke="#1F1E1B" stroke-width="1.6"/>' +
        '<path d="M-4,-4 L4,4 M4,-4 L-4,4" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>' +
        '</g>'
      );
    }

    parts.push('</g>');
    return parts.join('');
  }

  function renderPacketBeadSvg(flow, packetId) {
    var f = flow || {};
    var pid = esc(packetId || '');
    if (f.kind === 'mirrored') {
      return (
        '<g class="sp-iso-packet is-mirrored" data-packet-id="' + pid + '">' +
        '<polygon points="0,-7.5 7.5,0 0,7.5 -7.5,0" fill="#F59E0B" stroke="#1F1E1B" stroke-width="1.8" stroke-linejoin="round"/>' +
        '</g>'
      );
    }
    return (
      '<g class="sp-iso-packet" data-packet-id="' + pid + '">' +
      '<circle r="6.2" fill="' + esc(f.color || '#3B82F6') + '" stroke="#1F1E1B" stroke-width="1.8"/>' +
      '<circle cx="-1.8" cy="-1.8" r="2" fill="#FFFFFF" opacity="0.75"/>' +
      '</g>'
    );
  }

  SP.DiagramLayout = {
    resolveTopology: resolveTopology,
    parseViewBox: parseViewBox,
    getPortPoint: getPortPoint,
    buildFilletedSvgPath: buildFilletedSvgPath,
    samplePathAt: samplePathAt,
    renderConnectionSvg: renderConnectionSvg,
    renderPacketBeadSvg: renderPacketBeadSvg,
    CONN_STYLES: CONN_STYLES,
    dedupePoints: dedupePoints,
    evalQuadPoint: evalQuadPoint,
    evalQuadAngleDeg: evalQuadAngleDeg,
    buildQuadLut: buildQuadLut,
    sampleSegmentAtLen: sampleSegmentAtLen
  };

  var Sprites = getSprites() || {};
  SP.Network3DModels = {
    STAGE_VIEWBOX: Sprites.STAGE_VIEWBOX || DEFAULT_VIEWBOX,
    DEFAULT_ACCENTS: Sprites.DEFAULT_ACCENTS || {},
    MODEL_RENDERERS: Sprites.MODEL_RENDERERS || {},
    registerSprite: Sprites.registerSprite,
    getHardwareBounds: Sprites.getHardwareBounds,
    getPlaqueBounds: Sprites.getPlaqueBounds,
    getZoneHeaderSafeRects: Sprites.getZoneHeaderSafeRects,
    renderDefsSvg: Sprites.renderDefsSvg,
    renderZoneSvg: Sprites.renderZoneSvg,
    renderPlaqueSvg: Sprites.renderPlaqueSvg,
    renderDeviceNodeSvg: Sprites.renderDeviceNodeSvg,
    renderNodeSvg: Sprites.renderDeviceNodeSvg,
    CONN_STYLES: CONN_STYLES,
    buildFilletedSvgPath: buildFilletedSvgPath,
    samplePathAt: samplePathAt,
    renderConnectionSvg: renderConnectionSvg,
    renderPacketBeadSvg: renderPacketBeadSvg,
    resolveTopology: resolveTopology,
    parseViewBox: parseViewBox,
    getPortPoint: getPortPoint
  };
})(window.SP);
