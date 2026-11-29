window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — Mô hình 2: Multi-Site Synchronized Security
 * Sophos Endpoint/EDR + Sophos Firewall + Xstream SD-WAN + VPN Heartbeat + Sophos Fusion
 * Declarative topology (1580 x 980) registered into SP.ModelRegistry (legacy global: SP.SECOPS_3D).
 */
(function (SP) {
  'use strict';

  var MULTISITE_MATRIX = {
    id: 'multisite-ep-fw-matrix',
    type: 'comparison-matrix',
    title: 'Ma trận Synchronized Security (Branch · VPN Remote · HO)',
    subtitle:
      'Cơ chế Security Heartbeat™ (TLS 52.5.76.173:8347), L2 MAC Proxy và kênh xử lý từ xa Live Response (HTTPS 443).',
    columns: [
      'Bối cảnh',
      'Heartbeat™ & L2 LMP',
      'Firewall · SD-WAN · VPN & Live Response'
    ],
    rows: [
      {
        pillar: 'Branch Office (Không có Server)',
        user:
          'Heartbeat™ (TLS 8347, 15s/30s). Khi Đỏ: Branch FW làm MAC L2 Proxy báo Branch Clean Peers tự chặn east-west.',
        server:
          'Branch FW (Minimum HB = Green) khóa WAN & Xstream SD-WAN sang HO; giữ HTTPS 443 lên Fusion Live Response.'
      },
      {
        pillar: 'VPN / Remote Users (WFH)',
        user:
          'Gửi Heartbeat™ qua VPN (SecurityHeartbeat_over_VPN / Send HB through tunnel) + Self-Isolation tại chỗ.',
        server:
          'HO FW (Minimum source HB = Green + Block no HB) cắt VPN nếu Đỏ/Missing; giữ Internet HTTPS 443 lên Fusion.'
      },
      {
        pillar: 'Head Office (HO Users)',
        user:
          'Single Agent (Endpoint + EDR) phát Heartbeat™ Đỏ về HO FW; tự cô lập L2 với máy sạch cùng VLAN/LAN.',
        server:
          'HO FW (ISFW: Min src/dst HB = Green) chặn truy cập sang HO Server Zone; Live Response qua HTTPS 443.'
      },
      {
        pillar: 'HO Server Zone & Phục hồi',
        user:
          'Server Lockdown, Remote CryptoGuard, FIM & EDR bảo vệ ERP/AD/DB phía sau HO Firewall.',
        server:
          'Xử lý sạch sự cố qua Fusion → Heartbeat™ tự về Xanh (15s/30s) → tự mở lại L2, SD-WAN, VPN & ISFW.'
      }
    ]
  };

  var HEARTBEAT_SCENARIOS = {
    green: {
      id: 'green',
      badge: 'XANH · HEALTHY',
      title: 'Bình thường — Multi-Site Synchronized Security Thông suốt',
      statusSummary:
        'Toàn bộ Branch, Remote VPN và HO đạt Heartbeat™ Xanh (TLS 52.5.76.173:8347); L2 LMP sẵn sàng, SD-WAN và VPN thông suốt.',
      pillText: 'Heartbeat™ TLS 8347 (Xanh)',
      sdwanPillText: 'Xstream SD-WAN · Branch ↔ HO',
      vpnPillText: 'VPN + Security Heartbeat™',
      hoServerPillText: 'ISFW & Heartbeat™ · Servers',
      actions: [
        {
          component: 'Sophos Fusion (HTTPS 443)',
          text: 'Quản trị hợp nhất Endpoint/EDR & Firewall trên toàn bộ Branch, Remote Users và HO.'
        },
        {
          component: 'Branch Office (Không Server)',
          text: 'Branch Users & Clean Peers báo Heartbeat™ Xanh (15s/30s) để mở tuyến Xstream SD-WAN về HO.'
        },
        {
          component: 'VPN / Remote Users (WFH)',
          text: 'Remote Users gửi Heartbeat™ qua tunnel (SecurityHeartbeat_over_VPN / IPsec) vào HO XGS Firewall.'
        },
        {
          component: 'Head Office (HO · ISFW)',
          text: 'HO Firewall kiểm tra Minimum HB = Green bảo vệ HO Server Zone và đồng bộ MAC L2 Proxy.'
        }
      ]
    },
    yellow: {
      id: 'yellow',
      badge: 'VÀNG · NGHI NGỜ EDR',
      title: 'Nghi ngờ — Cảnh báo Heartbeat™ Vàng & Siết Kiểm soát SD-WAN',
      statusSummary:
        'Branch Users có PUA, mã độc chưa thực thi hoặc dữ liệu nhận diện quá hạn >24h khiến Heartbeat™ chuyển VÀNG (chưa cô lập hoàn toàn):',
      pillText: '① Heartbeat™: VÀNG (TLS 8347)',
      sdwanPillText: '② Xstream SD-WAN · Siết Kiểm soát',
      hoServerPillText: 'ISFW & Heartbeat™ · Servers',
      actions: [
        {
          component: '① Sophos Endpoint (Branch · TLS 8347)',
          text: 'Phát hiện PUA/bất thường, bật Adaptive Attack Protection và gửi Heartbeat™ VÀNG về Branch Firewall.'
        },
        {
          component: '② Branch Firewall (Xstream SD-WAN)',
          text: 'Áp rule theo ngưỡng Yellow để giám sát chặt lưu lượng SD-WAN nhưng không ngắt đột ngột công việc.'
        },
        {
          component: '③ Sophos Fusion (EDR · Live Discover)',
          text: 'Dựng cây Root Cause Analysis (RCA) và chạy Live Discover kiểm tra xem script lạ có lan sang máy khác.'
        },
        {
          component: '④ Escalate ĐỎ hoặc Tự Về XANH',
          text: 'Nếu bùng phát mã độc hoạt động, lập tức chuyển ĐỎ (< 1 giây); nếu an toàn sẽ tự phục hồi XANH.'
        }
      ]
    },
    red: {
      id: 'red',
      badge: 'ĐỎ · CÔ LẬP BRANCH (L2 + SD-WAN)',
      title: 'Tự động Cô lập Branch — Chặn L2 Peer, Khóa WAN & SD-WAN về HO',
      statusSummary:
        'Khi Branch Users chuyển Heartbeat™ ĐỎ, L2 Lateral Movement Protection và Branch Firewall phối hợp khóa chặt tại chỗ theo 4 bước ①→④:',
      pillText: '① Heartbeat™ ĐỎ (52.5.76.173:8347)',
      peersPillText: '② MAC L2 Proxy → Báo Peers',
      l2PillText: '② ✕ Tự cô lập L2 Peer-to-Peer',
      sdwanPillText: '② ✕ Khóa WAN & Xstream SD-WAN',
      fusionPillText: '③ Live Response (HTTPS 443)',
      hoServerPillText: '④ HO Server Zone An Toàn ✓',
      actions: [
        {
          component: '① Heartbeat™ ĐỎ (Branch Users · TLS 8347)',
          text: 'CryptoGuard chặn mã hóa, bật Endpoint Self-Isolation và phát Heartbeat™ ĐỎ tới Branch Firewall.'
        },
        {
          component: '② Cô lập L2 Peer & Khóa WAN / SD-WAN (✕)',
          text: 'Branch FW làm MAC L2 Proxy báo Branch Clean Peers tự chặn east-west, đồng thời áp Min source HB = Green khóa WAN & Xstream SD-WAN.'
        },
        {
          component: '③ Kênh Xử lý Từ xa (Sophos Fusion · HTTPS 443)',
          text: 'Dù bị cắt khỏi LAN và SD-WAN, máy ĐỎ vẫn duy trì kênh HTTPS 443 (MCS + Live Response) về Sophos Fusion để điều tra và xử lý sự cố.'
        },
        {
          component: '④ Bảo toàn HO & Auto-Restore XANH',
          text: 'HO Firewall, HO Users và HO Server Zone không bị ảnh hưởng. Sau khi xử lý sạch sự cố, Heartbeat™ tự về XANH (15s/30s) và khôi phục L2 & SD-WAN.'
        }
      ]
    },
    'red-vpn': {
      id: 'red-vpn',
      badge: 'ĐỎ · CHẶN VPN REMOTE',
      title: 'Tự động Chặn VPN Remote — Bảo vệ HO Khi Thiết bị Từ xa Đỏ / Missing HB',
      statusSummary:
        'HO Firewall kiểm tra Heartbeat™ qua đường hầm VPN; khi Remote Users chuyển ĐỎ hoặc Missing Heartbeat, VPN bị ngắt tức thì theo 4 bước ①→④:',
      pillText: '② ✕ Chặn VPN (HB Đỏ / Missing)',
      fusionPillText: '③ Live Response (HTTPS 443)',
      hoServerPillText: '④ HO Server Zone An Toàn ✓',
      actions: [
        {
          component: '① Remote Users ĐỎ / Missing Heartbeat™',
          text: 'Laptop WFH nhiễm mã độc (ĐỎ) hoặc tắt Agent / mất 3 nhịp 15s (Missing HB) khi kết nối SSL/IPsec VPN (SecurityHeartbeat_over_VPN).'
        },
        {
          component: '② HO Firewall Cắt Truy cập VPN (✕)',
          text: 'Rule VPN-to-LAN / Server Zone (Minimum source HB = Green + Block clients with no heartbeat) tự động drop phiên VPN trước khi vào mạng HO.'
        },
        {
          component: '③ Kênh Xử lý Từ xa qua Internet (HTTPS 443)',
          text: 'Dù đường hầm VPN bị chặn, thiết bị từ xa vẫn kết nối Internet → Sophos Fusion (HTTPS 443 MCS + Live Response) để IT/MDR xử lý sự cố.'
        },
        {
          component: '④ Bảo toàn HO Server Zone & Auto-Restore VPN',
          text: 'Tài nguyên nội bộ và HO Server Zone được tách biệt an toàn; khi Endpoint sạch và báo Heartbeat™ XANH, VPN tự động cho phép truy cập lại.'
        }
      ]
    },
    'red-ho': {
      id: 'red-ho',
      badge: 'ĐỎ · CÔ LẬP HO (L2 + ISFW)',
      title: 'Tự động Cô lập tại HO — L2 Lateral Movement Protection & ISFW Bảo vệ Server Zone',
      statusSummary:
        'Khi máy trạm HO chuyển Heartbeat™ ĐỎ, L2 Lateral Movement Protection và phân đoạn ISFW trên HO Firewall khóa chặt truy cập theo 4 bước ①→④:',
      pillText: '① Heartbeat™ ĐỎ (TLS 8347)',
      l2PillText: '② ✕ Chặn L2 + ISFW → Servers',
      fusionPillText: '③ Cảnh báo EDR & Live Response',
      hoServerPillText: '④ HO Server Zone An Toàn ✓',
      actions: [
        {
          component: '① Heartbeat™ ĐỎ (HO Users · TLS 8347)',
          text: 'Endpoint tại HO phát hiện ransomware/C2, bật Self-Isolation và gửi Heartbeat™ ĐỎ tức thì tới HO XGS Firewall.'
        },
        {
          component: '② Chặn L2 Peer & Firewall ISFW (Rào chặn ✕)',
          text: 'HO FW làm MAC L2 Proxy chặn giao tiếp ngang với máy sạch cùng VLAN, đồng thời áp Min source/dest HB = Green (ISFW) chặn SMB/RDP sang Server Zone.'
        },
        {
          component: '③ Cảnh báo EDR & Live Response (HTTPS 443)',
          text: 'HO Firewall & Endpoint đẩy sự cố ĐỎ lên Sophos Fusion; IT chạy Live Discover/Live Response xử lý tiến trình độc hại từ xa.'
        },
        {
          component: '④ Bảo toàn HO Server Zone & Auto-Restore XANH',
          text: 'ERP, AD và DB trong HO Server Zone không bị ảnh hưởng; khi Endpoint hết mối đe dọa và báo XANH, L2 & quyền ISFW tự động khôi phục.'
        }
      ]
    }
  };

  var FLOW_FILTERS = [
    {
      id: 'all',
      label: 'All Flows',
      viTitle: 'Toàn bộ kiến trúc Synchronized Security (Branch · VPN Remote · HO · Sophos Fusion)',
      nodeIds: null,
      zoneIds: null,
      connIds: null,
      flowIds: null
    },
    {
      id: 'fusion',
      label: '1. Sophos Fusion',
      viTitle: 'Quản trị tập trung & Kênh xử lý từ xa Live Response HTTPS 443 (MCS)',
      nodeIds: ['sophos-fusion', 'branch-users', 'branch-firewall', 'ho-firewall', 'remote-users'],
      zoneIds: ['zone-fusion', 'zone-branch', 'zone-ho', 'zone-remote'],
      connIds: ['conn-fusion-branch-ep', 'conn-fusion-branch-fw', 'conn-fusion-ho', 'conn-fusion-remote'],
      flowIds: ['flow-fusion-branch-ep', 'flow-fusion-branch-fw', 'flow-fusion-ho', 'flow-fusion-remote']
    },
    {
      id: 'branch-sdwan',
      label: '2. Branch + SD-WAN',
      viTitle: 'Chi nhánh (Không Server): Heartbeat™ TLS 8347, L2 MAC Proxy Peer Isolation & Xstream SD-WAN về HO',
      nodeIds: ['branch-users', 'branch-peers', 'branch-firewall', 'ho-firewall', 'ho-servers'],
      zoneIds: ['zone-branch', 'zone-ho'],
      connIds: ['conn-branch-hb', 'conn-branch-peers-hb', 'conn-branch-l2', 'conn-sdwan-tunnel', 'conn-ho-server-hb'],
      flowIds: [
        'flow-branch-sdwan',
        'flow-branch-hb',
        'flow-branch-hb-warn',
        'flow-branch-hb-alert',
        'flow-branch-peers-hb',
        'flow-branch-l2',
        'flow-ho-server-hb'
      ]
    },
    {
      id: 'ho-zone',
      label: '3. Head Office',
      viTitle: 'Head Office: HO Firewall (MAC L2 Proxy + ISFW) bảo vệ HO Server Zone',
      nodeIds: ['ho-firewall', 'ho-users', 'ho-servers'],
      zoneIds: ['zone-ho'],
      connIds: ['conn-ho-user-hb', 'conn-ho-server-hb', 'conn-ho-lateral-guard'],
      flowIds: ['flow-ho-user-hb', 'flow-ho-user-hb-alert', 'flow-ho-server-hb', 'flow-ho-lateral-guard']
    },
    {
      id: 'remote-wan',
      label: '4. VPN / Remote & WAN',
      viTitle: 'Nhân sự từ xa (VPN + Security Heartbeat™), kiểm soát WAN tại HO Firewall & HO Server Zone',
      nodeIds: ['sophos-fusion', 'wan-threats', 'ho-firewall', 'ho-servers', 'remote-users'],
      zoneIds: ['zone-fusion', 'zone-wan', 'zone-ho', 'zone-remote'],
      connIds: ['conn-wan-ho', 'conn-remote-ho', 'conn-fusion-remote', 'conn-ho-server-hb'],
      flowIds: ['flow-wan-ho', 'flow-remote-ho', 'flow-fusion-remote', 'flow-ho-server-hb']
    }
  ];

  var topology = {
    meta: {
      id: 'secops-fusion',
      tabId: 'network3d',
      tabLabel: 'Endpoint/EDR · Firewall · SD-WAN',
      registryOrder: 2,
      defaultFlowFilter: 'all',
      canvas: { width: 1580, height: 980 },
      title: 'Mô hình Synchronized Security: Branch · VPN Remote · HO · Sophos Fusion',
      eyebrow: 'SOPHOS FUSION · SYNCHRONIZED SECURITY (BRANCH · VPN · HO)',
      inspectorTitle: 'Synchronized Security: Branch · VPN · HO',
      subtitle:
        'Bảo vệ đồng bộ đa điểm qua Security Heartbeat™ (TLS 52.5.76.173:8347), L2 MAC Proxy và kênh Live Response HTTPS 443.',
      summaryBullets: [
        'Branch (Không Server): Endpoint Đỏ tự cô lập L2 với máy sạch cùng LAN & khóa WAN/SD-WAN tại Branch FW.',
        'VPN / Remote Users: HO FW kiểm tra Heartbeat™ qua VPN; cắt truy cập Đỏ/Missing HB vào HO.',
        'Head Office (HO): L2 Lateral Movement Protection + ISFW bảo vệ chặt HO Server Zone.',
        'Live Response & Auto-Restore: Giữ kênh HTTPS 443 lên Sophos Fusion để xử lý từ xa, về Xanh tự khôi phục.'
      ],
      badge: 'SOPHOS SYNCHRONIZED SECURITY',
      stageViewBox: '0 0 1580 980',
      solutionsHud: 'Sophos Fusion · Endpoint/EDR · Security Heartbeat™ (8347) · Xstream SD-WAN · VPN',
      quickStepsTitle: '3 Điểm Cốt Lõi Khi Trình Bày',
      quickListTitle: 'Thành phần Multi-Site Trong Mô hình',
      phase2Title: 'Lộ trình mở rộng Phase 2+ (XDR · MDR 24/7 · ITDR · SIEM)',
      quickComponentOrder: [
        'sophos-fusion',
        'branch-firewall',
        'branch-users',
        'branch-peers',
        'ho-firewall',
        'ho-users',
        'ho-servers',
        'remote-users',
        'wan-threats'
      ],
      quickSteps: [
        'Tín hiệu Heartbeat™ thật (TLS 52.5.76.173:8347): Cập nhật 15s/30s giữa Endpoint và Firewall tại Branch, VPN Remote và HO.',
        'Cô lập hai tầng không độ trễ: L2 MAC Proxy chặn east-west cùng LAN + Firewall (Min HB = Green) khóa SD-WAN, VPN & Server Zone.',
        'Kênh xử lý từ xa HTTPS 443 & Auto-Restore: Luôn giữ kết nối MCS/Live Response lên Sophos Fusion; xử lý sạch về Xanh tự khôi phục.'
      ],
      userServerMatrix: MULTISITE_MATRIX,
      heartbeatScenarios: HEARTBEAT_SCENARIOS,
      trafficLegend: {
        normalLabel: 'Sophos Fusion (443) · Xstream SD-WAN · VPN & Heartbeat™ (8347)',
        mirroredLabel: 'Cô lập L2 · Khóa SD-WAN / VPN / ISFW khi Đỏ'
      },
      legend: [
        {
          id: 'telemetry',
          kind: 'telemetry',
          label: 'Quản trị & Kênh xử lý từ xa HTTPS 443 (Sophos Fusion)',
          color: '#4F46E5',
          swatch: 'telemetry',
          dashed: false
        },
        {
          id: 'sdwan',
          kind: 'sdwan',
          label: 'Xstream SD-WAN',
          color: '#0284C7',
          swatch: 'dmz',
          dashed: false
        },
        {
          id: 'vpn',
          kind: 'vpn',
          label: 'Remote VPN (Heartbeat™ over VPN)',
          color: '#2563EB',
          swatch: 'vpn',
          dashed: false
        },
        {
          id: 'heartbeat',
          kind: 'heartbeat',
          label: 'Security Heartbeat™ hai chiều (TLS 52.5.76.173:8347)',
          color: '#059669',
          swatch: 'heartbeat',
          dashed: false
        },
        {
          id: 'guard',
          kind: 'guard',
          label: 'Lateral Movement Protection (L2 MAC Proxy) & ISFW',
          color: '#0F766E',
          swatch: 'guard',
          dashed: true
        },
        {
          id: 'response',
          kind: 'response',
          label: 'Đe dọa WAN & Đường bị Chặn (✕) khi Đỏ / Missing HB',
          color: '#DC2626',
          swatch: 'response',
          dashed: true
        }
      ]
    },

    simulator: {
      id: 'heartbeat',
      label: 'Mô phỏng Heartbeat™:',
      queryParam: 'sim',
      defaultState: 'green',
      states: [
        {
          id: 'green',
          tone: 'green',
          buttonLabel: '● Xanh: Bình thường',
          shortLabel: '● Xanh',
          cardBadge: HEARTBEAT_SCENARIOS.green.badge,
          title: HEARTBEAT_SCENARIOS.green.title,
          statusSummary: HEARTBEAT_SCENARIOS.green.statusSummary,
          actions: HEARTBEAT_SCENARIOS.green.actions,
          badgeOverrides: {},
          connStates: {},
          nodeStates: {},
          zoneStates: {},
          highlightNodeIds: null,
          highlightConnIds: null
        },
        {
          id: 'yellow',
          tone: 'amber',
          buttonLabel: '▲ Vàng: Nghi ngờ',
          shortLabel: '▲ Vàng',
          cardBadge: HEARTBEAT_SCENARIOS.yellow.badge,
          title: HEARTBEAT_SCENARIOS.yellow.title,
          statusSummary: HEARTBEAT_SCENARIOS.yellow.statusSummary,
          actions: HEARTBEAT_SCENARIOS.yellow.actions,
          badgeOverrides: {
            'conn-branch-hb': {
              text: HEARTBEAT_SCENARIOS.yellow.pillText,
              stroke: '#D97706',
              dot: '#D97706',
              textFill: '#92400E',
              bgFill: '#FFFBEB'
            },
            'conn-sdwan-tunnel': {
              text: HEARTBEAT_SCENARIOS.yellow.sdwanPillText,
              stroke: '#D97706',
              dot: '#D97706',
              textFill: '#92400E',
              bgFill: '#FFFBEB'
            },
            'conn-fusion-branch-ep': {
              text: '③ EDR Live Discover & RCA',
              stroke: '#4F46E5',
              dot: '#4F46E5',
              textFill: '#3730A3',
              bgFill: '#EEF2FF'
            },
            'conn-ho-server-hb': {
              text: HEARTBEAT_SCENARIOS.yellow.hoServerPillText,
              stroke: '#059669',
              dot: '#059669',
              textFill: '#065F46',
              bgFill: '#FFFFFF'
            }
          },
          connStates: {
            'conn-branch-hb': 'warning',
            'conn-sdwan-tunnel': 'warning',
            'conn-fusion-branch-ep': 'rescue'
          },
          nodeStates: {
            'branch-users': 'warning'
          },
          zoneStates: {},
          highlightNodeIds: [
            'sophos-fusion',
            'branch-users',
            'branch-firewall',
            'ho-firewall',
            'ho-servers'
          ],
          highlightConnIds: [
            'conn-branch-hb',
            'conn-sdwan-tunnel',
            'conn-fusion-branch-ep',
            'conn-ho-server-hb'
          ],
          highlightFlowIds: [
            'flow-branch-hb-warn',
            'flow-fusion-branch-ep',
            'flow-branch-sdwan'
          ]
        },
        {
          id: 'red',
          tone: 'red',
          buttonLabel: '■ Đỏ: Cô lập Branch',
          shortLabel: '■ Branch',
          cardBadge: HEARTBEAT_SCENARIOS.red.badge,
          title: HEARTBEAT_SCENARIOS.red.title,
          statusSummary: HEARTBEAT_SCENARIOS.red.statusSummary,
          actions: HEARTBEAT_SCENARIOS.red.actions,
          badgeOverrides: {
            'conn-branch-hb': {
              text: HEARTBEAT_SCENARIOS.red.pillText,
              stroke: '#DC2626',
              dot: '#DC2626',
              textFill: '#991B1B',
              bgFill: '#FEF2F2'
            },
            'conn-branch-peers-hb': {
              text: HEARTBEAT_SCENARIOS.red.peersPillText,
              stroke: '#059669',
              dot: '#059669',
              textFill: '#065F46',
              bgFill: '#ECFDF5'
            },
            'conn-branch-l2': {
              text: HEARTBEAT_SCENARIOS.red.l2PillText,
              stroke: '#DC2626',
              dot: '#DC2626',
              textFill: '#991B1B',
              bgFill: '#FEF2F2'
            },
            'conn-sdwan-tunnel': {
              text: HEARTBEAT_SCENARIOS.red.sdwanPillText,
              stroke: '#DC2626',
              dot: '#DC2626',
              textFill: '#991B1B',
              bgFill: '#FEF2F2'
            },
            'conn-fusion-branch-ep': {
              text: HEARTBEAT_SCENARIOS.red.fusionPillText,
              stroke: '#4F46E5',
              dot: '#4F46E5',
              textFill: '#3730A3',
              bgFill: '#EEF2FF'
            },
            'conn-ho-user-hb': {
              text: '④ HO Users An Toàn ✓',
              stroke: '#059669',
              dot: '#059669',
              textFill: '#065F46',
              bgFill: '#ECFDF5'
            },
            'conn-ho-server-hb': {
              text: HEARTBEAT_SCENARIOS.red.hoServerPillText,
              stroke: '#059669',
              dot: '#059669',
              textFill: '#065F46',
              bgFill: '#ECFDF5'
            }
          },
          connStates: {
            'conn-branch-hb': 'alert',
            'conn-branch-peers-hb': 'protected',
            'conn-branch-l2': 'blocked',
            'conn-sdwan-tunnel': 'blocked',
            'conn-fusion-branch-ep': 'rescue',
            'conn-ho-user-hb': 'protected',
            'conn-ho-server-hb': 'protected'
          },
          nodeStates: {
            'branch-users': 'compromised',
            'branch-peers': 'protected',
            'branch-firewall': 'protected',
            'ho-firewall': 'protected',
            'ho-users': 'protected',
            'ho-servers': 'protected'
          },
          zoneStates: {
            'zone-branch': 'quarantined',
            'zone-ho': 'protected'
          },
          highlightNodeIds: [
            'sophos-fusion',
            'branch-users',
            'branch-peers',
            'branch-firewall',
            'ho-firewall',
            'ho-users',
            'ho-servers'
          ],
          highlightConnIds: [
            'conn-branch-hb',
            'conn-branch-peers-hb',
            'conn-branch-l2',
            'conn-sdwan-tunnel',
            'conn-fusion-branch-ep',
            'conn-ho-user-hb',
            'conn-ho-server-hb'
          ],
          highlightFlowIds: [
            'flow-branch-hb-alert',
            'flow-branch-peers-hb',
            'flow-fusion-branch-ep',
            'flow-ho-user-hb',
            'flow-ho-server-hb'
          ]
        },
        {
          id: 'red-vpn',
          tone: 'red',
          buttonLabel: '■ Đỏ: Chặn VPN',
          shortLabel: '■ VPN',
          cardBadge: HEARTBEAT_SCENARIOS['red-vpn'].badge,
          title: HEARTBEAT_SCENARIOS['red-vpn'].title,
          statusSummary: HEARTBEAT_SCENARIOS['red-vpn'].statusSummary,
          actions: HEARTBEAT_SCENARIOS['red-vpn'].actions,
          badgeOverrides: {
            'conn-remote-ho': {
              text: HEARTBEAT_SCENARIOS['red-vpn'].pillText,
              stroke: '#DC2626',
              dot: '#DC2626',
              textFill: '#991B1B',
              bgFill: '#FEF2F2'
            },
            'conn-fusion-remote': {
              text: HEARTBEAT_SCENARIOS['red-vpn'].fusionPillText,
              stroke: '#4F46E5',
              dot: '#4F46E5',
              textFill: '#3730A3',
              bgFill: '#EEF2FF'
            },
            'conn-ho-server-hb': {
              text: HEARTBEAT_SCENARIOS['red-vpn'].hoServerPillText,
              stroke: '#059669',
              dot: '#059669',
              textFill: '#065F46',
              bgFill: '#ECFDF5'
            }
          },
          connStates: {
            'conn-remote-ho': 'blocked',
            'conn-fusion-remote': 'rescue',
            'conn-ho-server-hb': 'protected'
          },
          nodeStates: {
            'remote-users': 'compromised',
            'ho-firewall': 'protected',
            'ho-servers': 'protected'
          },
          zoneStates: {
            'zone-remote': 'quarantined',
            'zone-ho': 'protected'
          },
          highlightNodeIds: [
            'sophos-fusion',
            'remote-users',
            'ho-firewall',
            'ho-servers'
          ],
          highlightConnIds: [
            'conn-remote-ho',
            'conn-fusion-remote',
            'conn-ho-server-hb'
          ],
          highlightFlowIds: [
            'flow-fusion-remote',
            'flow-ho-server-hb'
          ]
        },
        {
          id: 'red-ho',
          tone: 'red',
          buttonLabel: '■ Đỏ: Cô lập HO',
          shortLabel: '■ HO',
          cardBadge: HEARTBEAT_SCENARIOS['red-ho'].badge,
          title: HEARTBEAT_SCENARIOS['red-ho'].title,
          statusSummary: HEARTBEAT_SCENARIOS['red-ho'].statusSummary,
          actions: HEARTBEAT_SCENARIOS['red-ho'].actions,
          badgeOverrides: {
            'conn-ho-user-hb': {
              text: HEARTBEAT_SCENARIOS['red-ho'].pillText,
              stroke: '#DC2626',
              dot: '#DC2626',
              textFill: '#991B1B',
              bgFill: '#FEF2F2'
            },
            'conn-ho-lateral-guard': {
              text: HEARTBEAT_SCENARIOS['red-ho'].l2PillText,
              stroke: '#DC2626',
              dot: '#DC2626',
              textFill: '#991B1B',
              bgFill: '#FEF2F2'
            },
            'conn-fusion-ho': {
              text: HEARTBEAT_SCENARIOS['red-ho'].fusionPillText,
              stroke: '#4F46E5',
              dot: '#4F46E5',
              textFill: '#3730A3',
              bgFill: '#EEF2FF'
            },
            'conn-ho-server-hb': {
              text: HEARTBEAT_SCENARIOS['red-ho'].hoServerPillText,
              stroke: '#059669',
              dot: '#059669',
              textFill: '#065F46',
              bgFill: '#ECFDF5'
            }
          },
          connStates: {
            'conn-ho-user-hb': 'alert',
            'conn-ho-lateral-guard': 'blocked',
            'conn-fusion-ho': 'rescue',
            'conn-ho-server-hb': 'protected'
          },
          nodeStates: {
            'ho-users': 'compromised',
            'ho-firewall': 'protected',
            'ho-servers': 'protected'
          },
          zoneStates: {
            'zone-ho': 'protected'
          },
          highlightNodeIds: [
            'sophos-fusion',
            'ho-firewall',
            'ho-users',
            'ho-servers'
          ],
          highlightConnIds: [
            'conn-ho-user-hb',
            'conn-ho-lateral-guard',
            'conn-fusion-ho',
            'conn-ho-server-hb'
          ],
          highlightFlowIds: [
            'flow-ho-user-hb-alert',
            'flow-fusion-ho',
            'flow-ho-server-hb'
          ]
        }
      ]
    },

    inspectorWidgets: [
      MULTISITE_MATRIX
    ],

    layers: [
      {
        id: 'fusion',
        label: 'Sophos Fusion',
        viLabel: 'Sophos Fusion (Cloud Central Console · HTTPS 443)',
        color: '#4F46E5',
        defaultVisible: true,
        productId: null
      },
      {
        id: 'firewall',
        label: 'Firewall & SD-WAN',
        viLabel: 'Sophos Firewall (HO Gateway, Branch & Xstream SD-WAN)',
        color: '#005BC8',
        defaultVisible: true,
        productId: 'sophos-firewall'
      },
      {
        id: 'endpoint',
        label: 'Endpoint & EDR',
        viLabel: 'Sophos Endpoint & EDR (HO Users, Branch Users & Clean Peers)',
        color: '#2563EB',
        defaultVisible: true,
        productId: 'sophos-edr'
      },
      {
        id: 'servers',
        label: 'Server Zone',
        viLabel: 'HO Server Zone (Server Lockdown · FIM · EDR)',
        color: '#0F766E',
        defaultVisible: true,
        productId: 'sophos-endpoint'
      },
      {
        id: 'remote',
        label: 'VPN & Remote',
        viLabel: 'Remote Users / WFH (Endpoint/EDR + VPN Heartbeat™)',
        color: '#7C3AED',
        defaultVisible: true,
        productId: 'sophos-workspace-protection'
      }
    ],

    futureExpansionLayers: [
      {
        id: 'xdr',
        label: 'Sophos XDR',
        viSummary:
          'Mở rộng từ EDR + Firewall đa chi nhánh lên Unified Context Lake tương quan 500+ nguồn telemetry đa hãng (Email, Identity, Cloud, NDR) và SOAR Playbooks.',
        productId: 'sophos-xdr',
        attachToNodeIds: ['sophos-fusion', 'ho-firewall', 'branch-firewall'],
        deploymentPattern: 'Phase 2+ · Extended Detection & Response (500+ tích hợp)',
        phase: 2
      },
      {
        id: 'mdr',
        label: 'Sophos MDR 24/7',
        viSummary:
          'Nâng cấp dịch vụ SOC 24/7/365 trên cùng một Endpoint Agent cho HO, Chi nhánh và Remote Users: Agentic AI phân tích tự động kết hợp MDR Plus Breach Protection Warranty.',
        productId: 'sophos-mdr',
        attachToNodeIds: ['sophos-fusion', 'ho-firewall', 'branch-users', 'remote-users'],
        deploymentPattern: 'Phase 2+ · Managed Detection & Response 24/7',
        phase: 2
      },
      {
        id: 'ai-defense',
        label: 'AI Defense',
        viSummary:
          'Nhận diện Shadow AI (công cụ GenAI, tiện ích mở rộng trình duyệt, AI agent) và kiểm soát rò rỉ dữ liệu prompt trên toàn bộ HO Users, Branch Users & Remote Users.',
        productId: 'sophos-ai-defense',
        attachToNodeIds: ['ho-users', 'branch-users', 'remote-users'],
        deploymentPattern: 'Shadow AI Governance (Add-on EDR/XDR/MDR)',
        phase: 2
      },
      {
        id: 'itdr',
        label: 'Sophos ITDR',
        viSummary:
          'Giám sát Microsoft Entra ID và Active Directory với 160+ tiêu chí kiểm tra cấu hình mỗi 2 giờ, phát hiện lộ thông tin đăng nhập Dark Web cho cả văn phòng và nhân sự WFH.',
        productId: 'sophos-itdr',
        attachToNodeIds: ['sophos-fusion', 'ho-servers', 'remote-users'],
        deploymentPattern: 'Identity Threat Detection & Response (Entra ID / AD)',
        phase: 2
      },
      {
        id: 'next-gen-siem',
        label: 'Next-Gen SIEM',
        viSummary:
          'Lưu trữ log bảo mật dài hạn 13 tháng tiêu chuẩn (tùy chọn 3–10 năm) tính phí theo User/Server trên Unified Context Lake phục vụ kiểm toán đa chi nhánh.',
        productId: 'sophos-next-gen-siem',
        attachToNodeIds: ['sophos-fusion', 'ho-firewall', 'ho-servers'],
        deploymentPattern: 'Unified Context Lake Cloud SIEM (Add-on XDR/MDR)',
        phase: 2
      }
    ],

    zones: [
      {
        id: 'zone-fusion',
        label: 'SOPHOS FUSION · QUẢN TRỊ & LIVE RESPONSE',
        tagLabel: 'SOPHOS FUSION · QUẢN TRỊ & LIVE RESPONSE',
        badge: 'CLOUD CENTRAL CONSOLE',
        rightBadge: 'SINGLE PANE · HTTPS 443',
        rightBadgeColor: '#4F46E5',
        svgRect: [450, 20, 680, 156, 24],
        color: '#EEF2FF',
        accentBg: '#EEF2FF',
        borderColor: '#4F46E5',
        layer: 'fusion',
        layerId: 'fusion'
      },
      {
        id: 'zone-branch',
        label: 'CHI NHÁNH · L2 MAC PROXY & XSTREAM SD-WAN',
        tagLabel: 'CHI NHÁNH · L2 MAC PROXY & XSTREAM SD-WAN',
        badge: 'BRANCH OFFICE',
        rightBadge: 'KHÔNG CÓ SERVER',
        rightBadgeColor: '#D97706',
        headerPos: 'bottom',
        svgRect: [32, 248, 444, 704, 24],
        color: '#F8FAFC',
        accentBg: '#F8FAFC',
        borderColor: '#0284C7',
        layer: 'firewall',
        layerId: 'firewall'
      },
      {
        id: 'zone-ho',
        label: 'TRỤ SỞ CHÍNH · FIREWALL GATEWAY, USER & SERVER ZONE',
        tagLabel: 'TRỤ SỞ CHÍNH · FIREWALL GATEWAY, USER & SERVER ZONE',
        badge: 'HEAD OFFICE (HO)',
        rightBadge: 'GATEWAY + USER + SERVER',
        rightBadgeColor: '#005BC8',
        headerPos: 'bottom',
        svgRect: [516, 248, 596, 704, 24],
        color: '#EFF6FF',
        accentBg: '#EFF6FF',
        borderColor: '#005BC8',
        layer: 'firewall',
        layerId: 'firewall'
      },
      {
        id: 'zone-wan',
        label: 'INTERNET & ĐE DỌA NGOÀI',
        tagLabel: 'INTERNET & ĐE DỌA NGOÀI',
        badge: 'EXTERNAL WAN',
        headerPos: 'bottom',
        svgRect: [1176, 248, 372, 296, 24],
        color: '#FEF2F2',
        accentBg: '#FEF2F2',
        borderColor: '#DC2626',
        layer: 'firewall',
        layerId: 'firewall'
      },
      {
        id: 'zone-remote',
        label: 'NHÂN SỰ TỪ XA · ENDPOINT / EDR & VPN HEARTBEAT™',
        tagLabel: 'NHÂN SỰ TỪ XA · ENDPOINT / EDR & VPN HEARTBEAT™',
        badge: 'REMOTE USERS',
        rightBadge: 'VPN + HEARTBEAT™',
        rightBadgeColor: '#7C3AED',
        headerPos: 'bottom',
        svgRect: [1176, 592, 372, 360, 24],
        color: '#F5F3FF',
        accentBg: '#F5F3FF',
        borderColor: '#7C3AED',
        layer: 'remote',
        layerId: 'remote'
      }
    ],

    nodes: [
      {
        id: 'sophos-fusion',
        zoneId: 'zone-fusion',
        layer: 'fusion',
        layerId: 'fusion',
        type: 'sophos-fusion',
        modelType: 'sophos-fusion',
        iconKey: 'shield',
        productId: null,
        recommendedProducts: ['sophos-endpoint', 'sophos-edr', 'sophos-firewall'],
        x: 790,
        y: 90,
        svgPos: [790, 90],
        name: 'Sophos Fusion',
        label: 'Sophos Fusion',
        shortLabel: 'Sophos Fusion',
        sublabel: 'Cloud Console · HTTPS 443',
        plaqueTitle: 'Sophos Fusion',
        plaqueSub: 'Cloud Console · HTTPS 443',
        badge: 'CLOUD CENTRAL CONSOLE',
        accentColor: '#4F46E5',
        blockColor: '#E0E7FF',
        coverageZoneIds: ['zone-fusion', 'zone-branch', 'zone-ho', 'zone-remote'],
        relatedNodeIds: ['branch-firewall', 'branch-users', 'ho-firewall', 'remote-users'],
        relatedConnectionIds: [
          'conn-fusion-branch-ep',
          'conn-fusion-branch-fw',
          'conn-fusion-ho',
          'conn-fusion-remote'
        ],
        deviceType: 'Nền tảng Quản trị Tập trung trên Cloud (Sophos Fusion)',
        deploymentLocation:
          'Vận hành SaaS Cloud-native quản trị toàn bộ Firewall (HO + Branch) và Endpoint/EDR qua kênh HTTPS TCP 443 (MCS).',
        role:
          'Đẩy chính sách Synchronized Security, cấp chứng chỉ Heartbeat™, tổng hợp RCA và giữ kênh Live Response hoạt động ngay cả khi thiết bị tự cô lập.',
        protectsOrMonitors:
          'Duy trì kênh xử lý từ xa HTTPS 443 (Live Response) với Branch Users, Remote Users và HO khi mạng LAN/SD-WAN/VPN đang bị khóa.',
        summary:
          'Nền tảng quản trị tập trung giữ kênh xử lý từ xa HTTPS 443 (MCS & Live Response) khi thiết bị Đỏ bị cô lập.',
        shortDescription:
          'Nền tảng quản trị tập trung giữ kênh xử lý từ xa HTTPS 443 (MCS & Live Response) khi thiết bị Đỏ bị cô lập.',
        specs: {
          architecture: 'Cloud-native Single Pane of Glass (Multi-Site Control Plane)',
          rescueChannel: 'HTTPS TCP 443 (MCS + Live Response) luôn mở khi Endpoint Self-Isolation',
          agentModel: 'Một Endpoint Agent duy nhất (Endpoint + EDR) cho HO, Branch & Remote Users',
          syncFeature: 'Zero-Touch SD-WAN + Chứng chỉ Security Heartbeat™ + Global Exclusions'
        },
        connectedComponents: [
          {
            nodeId: 'ho-firewall',
            linkType: 'Central Firewall Hub',
            direction: 'Sophos Fusion ↔ HO XGS Firewall',
            description:
              'Đồng bộ chính sách gateway, VPN Heartbeat, SD-WAN Hub, ISFW và nhận log Active Threat Response.'
          },
          {
            nodeId: 'branch-firewall',
            linkType: 'Zero-Touch SD-WAN & FW Policy',
            direction: 'Sophos Fusion ↔ Branch Firewall',
            description:
              'Cấp cấu hình Zero-Touch cho XGS chi nhánh, chính sách SD-WAN Connection Group và Heartbeat™.'
          },
          {
            nodeId: 'branch-users',
            linkType: 'Cloud EDR & Live Response (443)',
            direction: 'Sophos Fusion ↔ Branch Users',
            description:
              'Kênh xử lý từ xa HTTPS 443 vẫn mở khi máy Branch bị cô lập L2 và chặn SD-WAN.'
          },
          {
            nodeId: 'remote-users',
            linkType: 'Cloud EDR & Live Response (443)',
            direction: 'Sophos Fusion ↔ Remote Users',
            description:
              'Quản trị và xử lý sạch sự cố trên laptop WFH qua Internet ngay cả khi HO Firewall đã ngắt VPN.'
          }
        ],
        highlights: [
          'Kênh xử lý từ xa HTTPS 443 luôn mở: Cho phép Live Discover/Live Response ngay cả khi máy Đỏ đang tự cô lập.',
          'Auto-Restore đồng bộ: Sau khi xử lý sạch sự cố và Endpoint về Xanh, L2, SD-WAN và VPN tự động mở lại.',
          'Zero-Touch & Single Agent: Kích hoạt EDR hoặc SD-WAN nhanh chóng không cần cài lại Agent.'
        ],
        benefits: [
          'Không cần IT tới tận chi nhánh hay máy người dùng từ xa để gỡ cô lập thủ công.',
          'Chuẩn hóa ngưỡng Minimum source/destination HB đồng nhất trên toàn doanh nghiệp.',
          'Sẵn sàng nâng cấp lên Sophos XDR / MDR 24/7 trên cùng nền tảng.'
        ],
        useCases: [
          'Doanh nghiệp đa chi nhánh và nhân sự WFH cần xử lý sự cố từ xa không phụ thuộc VPN.',
          'Đội IT tinh gọn quản lý chung Firewall, SD-WAN, VPN và Endpoint/EDR.'
        ],
        recommendedBundle: 'Sophos Fusion: Sophos Firewall (HO + Branch) + Sophos EDR (User & Server)',
        extensionSlots: ['xdr', 'mdr', 'ai-defense', 'itdr', 'next-gen-siem']
      },
      {
        id: 'branch-firewall',
        zoneId: 'zone-branch',
        layer: 'firewall',
        layerId: 'firewall',
        type: 'branch-firewall',
        modelType: 'branch-firewall',
        iconKey: 'firewall',
        productId: 'sophos-firewall',
        recommendedProducts: ['sophos-firewall', 'sophos-endpoint', 'sophos-edr'],
        x: 254,
        y: 434,
        svgPos: [254, 434],
        name: 'Branch Firewall',
        label: 'Branch Firewall',
        shortLabel: 'Branch Firewall',
        sublabel: 'SD-WAN · MAC L2 Proxy',
        plaqueTitle: 'Branch Firewall',
        plaqueSub: 'SD-WAN · MAC L2 Proxy',
        badge: 'BRANCH GATEWAY · L2 PROXY',
        accentColor: '#0284C7',
        blockColor: '#E0F2FE',
        coverageZoneIds: ['zone-branch', 'zone-ho', 'zone-fusion'],
        relatedNodeIds: ['sophos-fusion', 'branch-users', 'branch-peers', 'ho-firewall'],
        relatedConnectionIds: [
          'conn-fusion-branch-fw',
          'conn-branch-hb',
          'conn-branch-peers-hb',
          'conn-sdwan-tunnel'
        ],
        deviceType: 'Tường lửa Chi nhánh Sophos XGS Series (Branch Gateway, SD-WAN & MAC L2 Proxy)',
        deploymentLocation:
          'Tại biên Chi nhánh (không có Server cục bộ), nhận Heartbeat™ nội bộ tới magic IP 52.5.76.173:8347.',
        role:
          'Làm MAC Layer-2 Proxy phân phát danh sách máy Đỏ (chu kỳ 30s) cho Branch Clean Peers và khóa WAN/SD-WAN theo Minimum source HB = Green.',
        protectsOrMonitors:
          'Khi Branch Users báo ĐỎ, Branch FW lập tức báo các máy sạch cùng LAN tự chặn L2 và khóa đường hầm Xstream SD-WAN sang HO.',
        summary:
          'Nhận Heartbeat™ (8347), làm MAC L2 Proxy báo máy sạch cùng LAN và khóa WAN/SD-WAN khi máy Đỏ.',
        shortDescription:
          'Nhận Heartbeat™ (8347), làm MAC L2 Proxy báo máy sạch cùng LAN và khóa WAN/SD-WAN khi máy Đỏ.',
        specs: {
          architecture: 'Sophos XGS Series Branch Appliance (Dual-Processor Xstream)',
          heartbeatChannel: 'Chặn bắt TLS 52.5.76.173:8347 cục bộ (15s nhận / 30s broadcast)',
          l2Proxy: 'MAC Layer-2 Proxy phân phát MAC máy Đỏ tới Branch Clean Peers',
          sdwanEnforcement: 'Minimum source HB = Green + Block clients with no heartbeat trên WAN & SD-WAN'
        },
        connectedComponents: [
          {
            nodeId: 'branch-users',
            linkType: 'Security Heartbeat™ (TLS 8347)',
            direction: 'Branch Users ↔ Branch Firewall',
            description:
              'Nhận trạng thái Xanh/Vàng/Đỏ mỗi 15s qua magic IP 52.5.76.173:8347.'
          },
          {
            nodeId: 'branch-peers',
            linkType: 'MAC L2 Proxy Broadcast (30s)',
            direction: 'Branch Firewall → Branch Clean Peers',
            description:
              'Phát địa chỉ MAC & trạng thái Đỏ để các máy sạch cùng VLAN tự chặn lưu lượng ngang.'
          },
          {
            nodeId: 'ho-firewall',
            linkType: 'Xstream SD-WAN Tunnel',
            direction: 'Branch Firewall ↔ HO XGS Firewall',
            description:
              'Đường hầm SD-WAN về HO; bị khóa tự động ngay tại biên Branch nếu máy nguồn chuyển Đỏ.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Zero-Touch Management',
            direction: 'Sophos Fusion → Branch Firewall',
            description:
              'Nhận cấu hình SD-WAN Connection Group, rule Heartbeat và cập nhật từ Cloud.'
          }
        ],
        highlights: [
          'MAC Layer-2 Proxy: Chặn lây lan ngang cùng subnet LAN mà không cần lưu lượng đi qua Firewall.',
          'Kiểm soát biên SD-WAN & WAN: Cắt gói tin từ máy Đỏ ngay tại Branch trước khi vào tunnel về HO.',
          'Auto-Restore: Tự gỡ khóa ngay khi Endpoint sạch báo lại Heartbeat™ Xanh.'
        ],
        benefits: [
          'Chi nhánh không Server vẫn đạt chuẩn tự cô lập đa tầng như trụ sở chính.',
          'Không cần cử kỹ sư IT xuống chi nhánh xử lý mạng hay reset rule thủ công.'
        ],
        useCases: [
          'Chuỗi cửa hàng, phòng giao dịch, chi nhánh vệ tinh dùng Xstream SD-WAN về HO.',
          'Demo Branch Red: Khóa L2 peer + khóa WAN/SD-WAN + Live Response HTTPS 443.'
        ],
        recommendedBundle: 'Sophos XGS Branch (Xstream Protection) + Sophos Endpoint/EDR',
        extensionSlots: ['xdr', 'mdr']
      },
      {
        id: 'branch-users',
        zoneId: 'zone-branch',
        layer: 'endpoint',
        layerId: 'endpoint',
        type: 'branch-users-ep',
        modelType: 'branch-users-ep',
        iconKey: 'endpoint',
        productId: 'sophos-endpoint',
        recommendedProducts: ['sophos-endpoint', 'sophos-edr', 'sophos-firewall'],
        x: 142,
        y: 760,
        svgPos: [142, 760],
        name: 'Branch Users (EP/EDR)',
        label: 'Branch Users (EP/EDR)',
        shortLabel: 'Branch Users',
        sublabel: 'Self-Isolation · TLS 8347',
        plaqueTitle: 'Branch Users (EP/EDR)',
        plaqueSub: 'Self-Isolation · TLS 8347',
        badge: 'BRANCH ENDPOINT · ĐÍCH MÔ PHỎNG',
        accentColor: '#2563EB',
        blockColor: '#DBEAFE',
        coverageZoneIds: ['zone-branch', 'zone-fusion'],
        relatedNodeIds: ['sophos-fusion', 'branch-firewall', 'branch-peers'],
        relatedConnectionIds: ['conn-fusion-branch-ep', 'conn-branch-hb', 'conn-branch-l2'],
        deviceType: 'Thiết bị Người dùng Chi nhánh (Endpoint + EDR Single Agent)',
        deploymentLocation:
          'Chi nhánh không đặt máy chủ nội bộ; gửi Heartbeat™ về Branch Firewall và nhận policy qua HTTPS 443.',
        role:
          'Chặn ransomware (CryptoGuard), phát Heartbeat™ ĐỎ (52.5.76.173:8347) và kích hoạt Endpoint Self-Isolation.',
        protectsOrMonitors:
          'Khi chuyển ĐỎ: tự cô lập network stack tại chỗ, bị Branch Clean Peers chặn L2 nhưng vẫn mở HTTPS 443 lên Fusion.',
        summary:
          'Máy trạm Branch phát Heartbeat™ (8347), kích hoạt Self-Isolation khi Đỏ và giữ kênh Live Response HTTPS 443.',
        shortDescription:
          'Máy trạm Branch phát Heartbeat™ (8347), kích hoạt Self-Isolation khi Đỏ và giữ kênh Live Response HTTPS 443.',
        specs: {
          platforms: 'Windows, macOS, Linux (User-based licensing)',
          sameSingleAgent: 'Endpoint (CryptoGuard, Deep Learning AI) + EDR (RCA, Live Response)',
          selfIsolation: 'Allow devices to isolate themselves on red health (chỉ tự mở khi về Xanh)',
          rescueChannel: 'HTTPS TCP 443 (Sophos Fusion) & TLS 8347 (Branch Firewall) luôn thông'
        },
        connectedComponents: [
          {
            nodeId: 'branch-firewall',
            linkType: 'Security Heartbeat™ (TLS 8347)',
            direction: 'Branch Users ↔ Branch Firewall',
            description:
              'Gửi nhịp 15s tới 52.5.76.173:8347 để điều phối quyền SD-WAN và trạng thái tự phục hồi.'
          },
          {
            nodeId: 'branch-peers',
            linkType: 'L2 Lateral Movement Protection',
            direction: 'Branch Users ✕↔ Branch Clean Peers',
            description:
              'Giao tiếp SMB/RDP/WMI cùng VLAN bị chặn song phương ngay tại host sạch.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Cloud Policy & Live Response (443)',
            direction: 'Sophos Fusion ↔ Branch Users',
            description:
              'Giữ kênh xử lý từ xa HTTPS 443 khi đang cô lập để IT xử lý sạch sự cố.'
          }
        ],
        highlights: [
          'Endpoint Self-Isolation on Red: Khóa kết nối cục bộ tức thì, chỉ tự gỡ khi threat sạch về Xanh.',
          'CryptoGuard rollback: Tự khôi phục tệp bị mã hóa ngay trên máy trạm chi nhánh.',
          'Global Exclusions: Có thể cấu hình ngoại lệ IP/port cụ thể nếu cần công cụ xử lý nội bộ.'
        ],
        benefits: [
          'Tiết kiệm hạ tầng máy chủ chi nhánh nhưng vẫn khóa lây lan ngang ngay trong LAN.',
          'IT tại HO điều tra RCA và xử lý từ xa qua Live Response trong vài phút.'
        ],
        useCases: [
          'Máy tính nhân viên chi nhánh truy cập ứng dụng tại HO qua Xstream SD-WAN.',
          'Demo Branch Red: Self-Isolation + chặn L2 + khóa SD-WAN + Live Response HTTPS 443.'
        ],
        recommendedBundle: 'Sophos Endpoint / Sophos EDR (User) + Sophos Firewall Branch',
        extensionSlots: ['ai-defense', 'xdr', 'mdr']
      },
      {
        id: 'branch-peers',
        zoneId: 'zone-branch',
        layer: 'endpoint',
        layerId: 'endpoint',
        type: 'wired-users',
        modelType: 'wired-users',
        iconKey: 'endpoint',
        productId: 'sophos-endpoint',
        recommendedProducts: ['sophos-endpoint', 'sophos-firewall'],
        x: 366,
        y: 760,
        svgPos: [366, 760],
        name: 'Branch Clean Peers',
        label: 'Branch Clean Peers',
        shortLabel: 'Branch Clean Peers',
        sublabel: 'L2 LMP · Chặn máy Đỏ',
        plaqueTitle: 'Branch Clean Peers',
        plaqueSub: 'L2 LMP · Chặn máy Đỏ',
        badge: 'CÙNG LAN CHI NHÁNH · SẠCH',
        accentColor: '#0F766E',
        blockColor: '#CCFBF1',
        coverageZoneIds: ['zone-branch'],
        relatedNodeIds: ['branch-firewall', 'branch-users'],
        relatedConnectionIds: ['conn-branch-peers-hb', 'conn-branch-l2'],
        deviceType: 'Các máy trạm Sạch cùng Broadcast Domain / VLAN tại Chi nhánh',
        deploymentLocation:
          'Cùng subnet/switch L2 với Branch Users tại chi nhánh — nơi lưu lượng ngang bình thường không đi qua Firewall.',
        role:
          'Nhận thông báo MAC máy Đỏ từ Branch Firewall (MAC Layer-2 Proxy) và chặn mọi gói tin đến/đi từ máy nhiễm ở cấp Endpoint.',
        protectsOrMonitors:
          'Ngăn chặn lây lan ngang (SMB, RDP, PsExec, ARP/L2) từ Branch Users Đỏ sang các máy sạch cùng LAN.',
        summary:
          'Máy sạch cùng LAN nhận MAC máy Đỏ từ Firewall Proxy và tự chặn toàn bộ traffic P2P với máy nhiễm.',
        shortDescription:
          'Máy sạch cùng LAN nhận MAC máy Đỏ từ Firewall Proxy và tự chặn toàn bộ traffic P2P với máy nhiễm.',
        specs: {
          platforms: 'Windows / macOS chạy Sophos Endpoint (cùng Broadcast Domain)',
          mechanism: 'Lateral Movement Protection (MAC Layer-2 Proxy từ Branch Firewall)',
          enforcement: 'Tự chặn cả Incoming & Outgoing với địa chỉ MAC/IP máy Heartbeat™ Đỏ',
          recovery: 'Tự động gỡ chặn L2 ngay khi Branch Firewall thông báo máy nhiễm về Xanh'
        },
        connectedComponents: [
          {
            nodeId: 'branch-firewall',
            linkType: 'MAC L2 Proxy Broadcast (TLS 8347)',
            direction: 'Branch Firewall → Branch Clean Peers',
            description:
              'Nhận danh sách MAC thiết bị Đỏ mỗi 30 giây từ Branch Firewall.'
          },
          {
            nodeId: 'branch-users',
            linkType: 'L2 Peer Isolation (✕)',
            direction: 'Branch Clean Peers ✕↔ Branch Users',
            description:
              'Đóng mọi kết nối peer-to-peer cùng LAN khi Branch Users chuyển Đỏ.'
          }
        ],
        highlights: [
          'Xử lý điểm mù Switch L2: Chặn lây lan ngang dù hai máy cắm chung một switch nội bộ.',
          'Không tạo nghẽn Firewall: Host sạch tự drop gói tin trực tiếp ở tầng Endpoint firewall.',
          'Hoạt động ổn định tiếp tục công việc và truy cập SD-WAN bình thường trong khi máy nhiễm bị cô lập.'
        ],
        benefits: [
          'Ngăn chặn ransomware/worm lan rộng toàn chi nhánh chỉ từ một máy trạm bị phishing.',
          'Tự động khôi phục giao tiếp nội bộ sau khi máy nhiễm được xử lý sạch.'
        ],
        useCases: [
          'Chứng minh cơ chế Lateral Movement Protection L2 chính thống của Sophos Synchronized Security.',
          'Phân biệt rạch ròi cô lập L2 cùng subnet với lọc L3/L4 trên Sophos Firewall.'
        ],
        recommendedBundle: 'Sophos Endpoint (L2 Lateral Movement Protection) + Sophos XGS Branch',
        extensionSlots: ['xdr', 'mdr']
      },
      {
        id: 'ho-firewall',
        zoneId: 'zone-ho',
        layer: 'firewall',
        layerId: 'firewall',
        type: 'firewall',
        modelType: 'firewall',
        iconKey: 'firewall',
        productId: 'sophos-firewall',
        recommendedProducts: ['sophos-firewall', 'sophos-edr', 'sophos-workspace-protection'],
        x: 814,
        y: 434,
        svgPos: [814, 434],
        name: 'HO XGS Firewall',
        label: 'HO XGS Firewall',
        shortLabel: 'HO XGS Firewall',
        sublabel: 'Core · VPN HB · ISFW',
        plaqueTitle: 'HO XGS Firewall',
        plaqueSub: 'Core · VPN HB · ISFW',
        badge: 'HO CORE GATEWAY · VPN & ISFW',
        accentColor: '#005BC8',
        blockColor: '#A9CBF4',
        coverageZoneIds: ['zone-ho', 'zone-fusion', 'zone-branch', 'zone-wan', 'zone-remote'],
        relatedNodeIds: ['sophos-fusion', 'branch-firewall', 'wan-threats', 'remote-users', 'ho-users', 'ho-servers'],
        relatedConnectionIds: [
          'conn-fusion-ho',
          'conn-sdwan-tunnel',
          'conn-wan-ho',
          'conn-remote-ho',
          'conn-ho-user-hb',
          'conn-ho-server-hb'
        ],
        deviceType: 'Tường lửa Trung tâm HO (XGS Gateway, SD-WAN Hub, VPN Heartbeat & ISFW)',
        deploymentLocation:
          'Tại trung tâm Head Office: lọc WAN, làm SD-WAN Hub, kiểm tra VPN Heartbeat™ và phân đoạn ISFW bảo vệ Server.',
        role:
          'Áp Minimum source/dest HB = Green cho SD-WAN, VPN (SecurityHeartbeat_over_VPN) và Server Zone; đồng thời làm MAC L2 Proxy tại HO.',
        protectsOrMonitors:
          'Chặn tấn công WAN, drop phiên VPN Đỏ/Missing HB từ Remote Users và cô lập HO Users Đỏ khỏi HO Server Zone.',
        summary:
          'Cửa ngõ trung tâm HO: thực thi Heartbeat™ cho Xstream SD-WAN, Remote VPN và ISFW bảo vệ Server Zone.',
        shortDescription:
          'Cửa ngõ trung tâm HO: thực thi Heartbeat™ cho Xstream SD-WAN, Remote VPN và ISFW bảo vệ Server Zone.',
        specs: {
          architecture: 'XGS Dual-Processor Xstream Flow Processor (DPI & TLS 1.3)',
          vpnHeartbeat: 'SSL VPN (SecurityHeartbeat_over_VPN) & Sophos Connect IPsec (Send HB through tunnel)',
          isfwPolicy: 'Minimum source HB = Green & Minimum destination HB = Green (Server Zone) + Block no HB',
          l2Proxy: 'MAC Layer-2 Proxy điều phối Lateral Movement Protection trong mạng LAN HO'
        },
        connectedComponents: [
          {
            nodeId: 'branch-firewall',
            linkType: 'Xstream SD-WAN Hub',
            direction: 'Branch Firewall ↔ HO XGS Firewall',
            description:
              'Tiếp nhận đường hầm SD-WAN từ chi nhánh và lọc theo trạng thái Heartbeat™.'
          },
          {
            nodeId: 'wan-threats',
            linkType: 'WAN Inspection & IPS',
            direction: 'Internet & Đe dọa → HO XGS Firewall',
            description:
              'Giải mã TLS 1.3, lọc IPS, Web/DNS và chặn IP/domain C2 theo Sophos X-Ops.'
          },
          {
            nodeId: 'remote-users',
            linkType: 'VPN + Security Heartbeat™',
            direction: 'Remote Users ↔ HO XGS Firewall',
            description:
              'Kiểm tra Heartbeat™ qua VPN; tự động drop truy cập nếu thiết bị Đỏ hoặc Missing HB.'
          },
          {
            nodeId: 'ho-users',
            linkType: 'HO User Heartbeat™ (TLS 8347)',
            direction: 'HO XGS Firewall ↔ HO Users',
            description:
              'Nhận Heartbeat™ tại 52.5.76.173:8347, điều phối MAC L2 Proxy và khóa quyền ISFW.'
          },
          {
            nodeId: 'ho-servers',
            linkType: 'ISFW & Server Heartbeat™',
            direction: 'HO XGS Firewall ↔ HO Server Zone',
            description:
              'Bảo vệ vùng máy chủ lõi bằng ngưỡng Minimum HB = Green từ mọi nguồn truy cập.'
          }
        ],
        highlights: [
          'VPN Heartbeat™ Enforcement: Ngăn laptop WFH bị nhiễm hoặc tắt Agent kết nối VPN vào HO.',
          'ISFW bảo vệ Server Zone: Tách biệt hoàn toàn phân vùng User với cụm ERP/AD/Database.',
          'Xstream DPI & TLS 1.3: Kiểm tra lưu lượng sâu tốc độ cao không nghẽn SD-WAN/VPN.'
        ],
        benefits: [
          'Hợp nhất Gateway biên, SD-WAN Hub, VPN Concentrator và ISFW trên một nền tảng.',
          'Loại bỏ điểm mù giữa chi nhánh, nhân sự từ xa và dữ liệu lõi trong Data Center.'
        ],
        useCases: [
          'Gateway chính tại trụ sở thực thi Zero-Trust posture check cho cả VPN và mạng nội bộ.',
          'Phân đoạn an toàn vùng người dùng với cụm ERP/CRM/Database trung tâm.'
        ],
        recommendedBundle: 'Sophos Firewall (Xstream Protection Plus) + Sophos EDR',
        extensionSlots: ['xdr', 'mdr', 'next-gen-siem']
      },
      {
        id: 'ho-users',
        zoneId: 'zone-ho',
        layer: 'endpoint',
        layerId: 'endpoint',
        type: 'ho-users-ep',
        modelType: 'ho-users-ep',
        iconKey: 'edr',
        productId: 'sophos-edr',
        recommendedProducts: ['sophos-edr', 'sophos-endpoint', 'sophos-firewall'],
        x: 654,
        y: 760,
        svgPos: [654, 760],
        name: 'HO Users (EP/EDR)',
        label: 'HO Users (EP/EDR)',
        shortLabel: 'HO Users',
        sublabel: 'Win/Mac · Single Agent',
        plaqueTitle: 'HO Users (EP/EDR)',
        plaqueSub: 'Win/Mac · Single Agent',
        badge: 'HEAD OFFICE · USER ENDPOINTS',
        accentColor: '#2563EB',
        blockColor: '#DBEAFE',
        coverageZoneIds: ['zone-ho'],
        relatedNodeIds: ['ho-firewall', 'ho-servers'],
        relatedConnectionIds: ['conn-ho-user-hb', 'conn-ho-lateral-guard'],
        deviceType: 'Máy trạm & Laptop tại HO (Endpoint + EDR Single Agent)',
        deploymentLocation:
          'Các phòng ban tại Head Office, vận hành trên cùng một Endpoint Agent (Endpoint + EDR).',
        role:
          'Chống ransomware (CryptoGuard), phát Heartbeat™ (52.5.76.173:8347) về HO Firewall và bật Self-Isolation khi Đỏ.',
        protectsOrMonitors:
          'Khi chuyển ĐỎ: cô lập L2 với máy trạm sạch cùng VLAN và bị HO Firewall (ISFW) chặn truy cập sang HO Server Zone.',
        summary:
          'Máy trạm HO chạy Single Agent (Endpoint + EDR), kích hoạt L2 LMP & bị ISFW chặn sang Servers khi Đỏ.',
        shortDescription:
          'Máy trạm HO chạy Single Agent (Endpoint + EDR), kích hoạt L2 LMP & bị ISFW chặn sang Servers khi Đỏ.',
        specs: {
          platforms: 'Windows, macOS, Linux (User-based licensing)',
          sameSingleAgent: 'Endpoint (CryptoGuard, Deep Learning AI) + EDR (RCA & Live Response)',
          lateralGuard: 'L2 MAC Proxy (cùng VLAN) + HO Firewall ISFW chặn sang HO Server Zone',
          huntingTools: 'Live Discover (OSQuery) & Live Response CLI qua HTTPS 443'
        },
        connectedComponents: [
          {
            nodeId: 'ho-firewall',
            linkType: 'Security Heartbeat™ (TLS 8347)',
            direction: 'HO Users ↔ HO XGS Firewall',
            description:
              'Đồng bộ trạng thái Xanh/Vàng/Đỏ để điều tiết quyền ISFW và L2 MAC Proxy.'
          },
          {
            nodeId: 'ho-servers',
            linkType: 'L2 LMP & ISFW Server Guard',
            direction: 'HO Users ✕→ HO Server Zone',
            description:
              'Chặn kỹ thuật tấn công SMB/RDP/PsExec từ máy trạm người dùng sang máy chủ.'
          }
        ],
        highlights: [
          'Cấp phép theo User: Bảo vệ linh hoạt máy bàn và laptop nhân viên tại HO.',
          'Adaptive Attack Protection: Tự động siết chính sách khi phát hiện thao tác tấn công thủ công.',
          'Một Agent duy nhất: Nâng cấp từ Endpoint lên EDR không cần cài lại phần mềm.'
        ],
        benefits: [
          'Khôi phục ransomware trong vài giây nhờ CryptoGuard rollback.',
          'Ngăn máy trạm văn phòng thành bàn đạp tấn công vào máy chủ lõi.'
        ],
        useCases: [
          'Bảo vệ toàn bộ nhân sự HO trước phishing và mã độc fileless.',
          'Demo HO Red: L2 peer isolation + ISFW chặn sang HO Server Zone.'
        ],
        recommendedBundle: 'Sophos EDR (User) + Sophos Firewall',
        extensionSlots: ['ai-defense', 'xdr', 'mdr']
      },
      {
        id: 'ho-servers',
        zoneId: 'zone-ho',
        layer: 'servers',
        layerId: 'servers',
        type: 'ho-servers-ep',
        modelType: 'ho-servers-ep',
        iconKey: 'server',
        productId: 'sophos-endpoint',
        recommendedProducts: ['sophos-endpoint', 'sophos-edr', 'sophos-firewall'],
        x: 974,
        y: 760,
        svgPos: [974, 760],
        name: 'HO Server Zone',
        label: 'HO Server Zone',
        shortLabel: 'HO Server Zone',
        sublabel: 'Lockdown · FIM · EDR',
        plaqueTitle: 'HO Server Zone',
        plaqueSub: 'Lockdown · FIM · EDR',
        badge: 'HEAD OFFICE · SERVER ZONE',
        accentColor: '#0F766E',
        blockColor: '#CCFBF1',
        coverageZoneIds: ['zone-ho'],
        relatedNodeIds: ['ho-firewall', 'ho-users'],
        relatedConnectionIds: ['conn-ho-server-hb', 'conn-ho-lateral-guard'],
        deviceType: 'Cụm Máy chủ Trung tâm tại HO (Windows / Linux Server)',
        deploymentLocation:
          'Vùng Máy chủ cốt lõi tại Head Office (ERP, AD, File Server, DB) đặt sau phân đoạn ISFW của HO Firewall.',
        role:
          'Bảo vệ bằng Server Lockdown (whitelist ứng dụng), Remote CryptoGuard, FIM, EDR và kiểm tra Heartbeat™ hai chiều.',
        protectsOrMonitors:
          'Được bảo vệ toàn diện trước mọi máy ĐỎ từ Branch SD-WAN, Remote VPN và HO Users.',
        summary:
          'Vùng máy chủ lõi HO bảo vệ đa tầng bởi Server Lockdown, Remote CryptoGuard, FIM & ISFW (Min HB = Green).',
        shortDescription:
          'Vùng máy chủ lõi HO bảo vệ đa tầng bởi Server Lockdown, Remote CryptoGuard, FIM & ISFW (Min HB = Green).',
        specs: {
          platforms: 'Windows Server & Linux Server (Server-based licensing)',
          serverHardening: 'Server Lockdown (Whitelist ứng dụng), Remote CryptoGuard & FIM',
          investigation: 'EDR Root Cause Analysis, Live Discover & Live Response',
          lateralGuard: 'ISFW (Minimum source/dest HB = Green) chặn truy cập từ Branch/VPN/HO Đỏ'
        },
        connectedComponents: [
          {
            nodeId: 'ho-firewall',
            linkType: 'ISFW & Heartbeat™ (TLS 8347)',
            direction: 'HO XGS Firewall ↔ HO Server Zone',
            description:
              'Phân đoạn lưu lượng nội bộ (East–West) với ngưỡng Minimum HB = Green cho cả nguồn và đích.'
          },
          {
            nodeId: 'ho-users',
            linkType: 'Ranh giới Chống Lây lan Ngang',
            direction: 'HO Users ✕→ HO Server Zone',
            description:
              'Khóa luồng tấn công từ máy trạm bằng Server Lockdown và ISFW.'
          }
        ],
        highlights: [
          'Server Lockdown: Chỉ cho phép ứng dụng đã duyệt chạy, vô hiệu hóa công cụ lạ.',
          'Remote CryptoGuard: Bảo vệ file share SMB trước lệnh mã hóa từ xa.',
          'File Integrity Monitoring: Cảnh báo tức thời mọi thay đổi trái phép trên tệp hệ thống.'
        ],
        benefits: [
          'Đảm bảo vận hành liên tục cho ứng dụng lõi phục vụ toàn doanh nghiệp.',
          'Trong cả 3 kịch bản Đỏ (Branch, VPN, HO), HO Server Zone luôn giữ trạng thái An Toàn ✓.'
        ],
        useCases: [
          'Máy chủ ERP, Database, Domain Controller tập trung tại Head Office.',
          'Phục vụ chi nhánh qua Xstream SD-WAN và nhân sự WFH qua VPN đạt Heartbeat™ Xanh.'
        ],
        recommendedBundle: 'Sophos Endpoint / EDR – Server + Sophos Firewall (ISFW)',
        extensionSlots: ['itdr', 'next-gen-siem', 'mdr']
      },
      {
        id: 'wan-threats',
        zoneId: 'zone-wan',
        layer: 'wan',
        layerId: 'wan',
        type: 'threat-cloud',
        modelType: 'threat-cloud',
        iconKey: 'cloud',
        productId: 'sophos-firewall',
        recommendedProducts: ['sophos-firewall', 'sophos-edr'],
        x: 1362,
        y: 372,
        svgPos: [1362, 372],
        name: 'Internet & Đe dọa',
        label: 'Internet & Đe dọa',
        shortLabel: 'Internet & Đe dọa',
        sublabel: 'Ransomware · Botnet C2',
        plaqueTitle: 'Internet & Đe dọa',
        plaqueSub: 'Ransomware · Botnet C2',
        badge: 'EXTERNAL WAN',
        accentColor: '#DC2626',
        blockColor: '#FEE2E2',
        coverageZoneIds: ['zone-wan', 'zone-ho'],
        relatedNodeIds: ['ho-firewall'],
        relatedConnectionIds: ['conn-wan-ho'],
        deviceType: 'Lưu lượng Internet & Mối đe dọa Ngoài (Ransomware, C2, Exploit)',
        deploymentLocation:
          'Môi trường Internet công cộng ngoài biên — nguồn quét lỗ hổng, phishing và botnet C2.',
        role:
          'Kiểm chứng phòng thủ đa lớp: lọc DPI/TLS 1.3 tại HO Firewall và giám sát hành vi trên Endpoint.',
        protectsOrMonitors:
          'Tấn công biên và kết nối C2 bị HO Firewall chặn bằng IPS, Zero-Day và Active Threat Response.',
        summary:
          'Mối đe dọa từ Internet bị chặn tại HO XGS Firewall và giám sát sâu bởi Endpoint/EDR.',
        shortDescription:
          'Mối đe dọa từ Internet bị chặn tại HO XGS Firewall và giám sát sâu bởi Endpoint/EDR.',
        specs: {
          attackVectors: 'Ransomware, Botnet C2, Zero-Day Exploit, Phishing Payload',
          firstLineDefense: 'HO XGS Firewall (Xstream DPI, TLS 1.3, IPS, DNS & Web Protection)',
          deepDefense: 'Sophos Endpoint + EDR (CryptoGuard, Exploit Prevention, Heartbeat™)'
        },
        connectedComponents: [
          {
            nodeId: 'ho-firewall',
            linkType: 'Kiểm tra Lưu lượng WAN (Inline)',
            direction: 'Internet & Đe dọa → HO XGS Firewall',
            description:
              'Lọc lưu lượng biên, giải mã TLS 1.3 và chặn IP/domain độc hại từ Sophos X-Ops.'
          }
        ],
        highlights: [
          'Chặn tấn công biên: Ngăn rà quét lỗ hổng, brute-force và kết nối máy chủ điều khiển C2.',
          'Tình báo Sophos X-Ops: Tự động cập nhật danh sách chặn vào Active Threat Response.'
        ],
        benefits: [
          'Giảm bề mặt tấn công trước các chiến dịch ransomware tự động.',
          'Phối hợp tín hiệu Firewall với Endpoint xử lý mối đe dọa từ email hay laptop từ xa.'
        ],
        useCases: [
          'Bảo vệ đường truyền Internet tại HO có bật giải mã TLS 1.3.',
          'Ngăn thiết bị nội bộ gọi ra tên miền độc hại hoặc tải payload mã độc.'
        ],
        recommendedBundle: 'Sophos Firewall (Xstream Protection) + Sophos EDR',
        extensionSlots: ['xdr', 'mdr']
      },
      {
        id: 'remote-users',
        zoneId: 'zone-remote',
        layer: 'remote',
        layerId: 'remote',
        type: 'remote-users-ep',
        modelType: 'remote-users-ep',
        iconKey: 'ztna',
        productId: 'sophos-workspace-protection',
        recommendedProducts: ['sophos-workspace-protection', 'sophos-edr', 'sophos-endpoint'],
        x: 1362,
        y: 760,
        svgPos: [1362, 760],
        name: 'Remote Users (WFH)',
        label: 'Remote Users (WFH)',
        shortLabel: 'Remote Users',
        sublabel: 'VPN + Heartbeat™ · EDR',
        plaqueTitle: 'Remote Users (WFH)',
        plaqueSub: 'VPN + Heartbeat™ · EDR',
        badge: 'WFH · VPN HEARTBEAT™',
        accentColor: '#7C3AED',
        blockColor: '#EDE9FE',
        coverageZoneIds: ['zone-remote', 'zone-ho', 'zone-fusion'],
        relatedNodeIds: ['sophos-fusion', 'ho-firewall'],
        relatedConnectionIds: ['conn-fusion-remote', 'conn-remote-ho'],
        deviceType: 'Nhân sự Làm việc Từ xa (Endpoint/EDR + Sophos Connect / SSL VPN)',
        deploymentLocation:
          'Thiết bị WFH/di động quản trị trực tiếp từ Sophos Fusion (HTTPS 443) và nối VPN kèm Security Heartbeat™ về HO.',
        role:
          'Gửi Heartbeat™ xuyên đường hầm VPN (SecurityHeartbeat_over_VPN / Send HB through tunnel) để HO Firewall cấp hoặc ngắt quyền truy cập.',
        protectsOrMonitors:
          'Khi chuyển ĐỎ hoặc Missing/No Heartbeat: bị HO Firewall ngắt VPN tức thì nhưng vẫn duy trì kênh Live Response HTTPS 443 lên Fusion.',
        summary:
          'Laptop WFH gửi Heartbeat™ qua VPN; bị cắt VPN ngay khi Đỏ/Missing HB nhưng vẫn giữ kênh Live Response HTTPS 443.',
        shortDescription:
          'Laptop WFH gửi Heartbeat™ qua VPN; bị cắt VPN ngay khi Đỏ/Missing HB nhưng vẫn giữ kênh Live Response HTTPS 443.',
        specs: {
          platforms: 'Windows & macOS Laptops (Remote / WFH / Hybrid Users)',
          vpnHeartbeat: 'SSL VPN (SecurityHeartbeat_over_VPN) & Sophos Connect IPsec (Send HB through tunnel)',
          firewallAction: 'Minimum source HB = Green + Block clients with no heartbeat trên HO Firewall',
          rescueChannel: 'Internet trực tiếp HTTPS 443 → Sophos Fusion (Live Response không cần VPN)'
        },
        connectedComponents: [
          {
            nodeId: 'ho-firewall',
            linkType: 'VPN + Security Heartbeat™',
            direction: 'Remote Users ↔ HO XGS Firewall',
            description:
              'Kiểm tra trạng thái Heartbeat™ trên kết nối VPN; tự cắt ngay nếu Đỏ hoặc Missing HB.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Cloud EDR & Live Response (443)',
            direction: 'Sophos Fusion ↔ Remote Users',
            description:
              'Nhận chính sách, chạy Live Discover và xử lý sạch sự cố từ xa ngay cả khi VPN bị khóa.'
          }
        ],
        highlights: [
          'Heartbeat™ over VPN: Hỗ trợ cả SSL VPN (Full/Split với SecurityHeartbeat_over_VPN) và Sophos Connect IPsec.',
          'Chặn Missing/No Heartbeat: Tự động từ chối thiết bị chưa cài Endpoint hoặc tắt Agent khi vào VPN.',
          'Xử lý độc lập VPN: Kênh Live Response HTTPS 443 tới Sophos Fusion giúp xử lý sạch sự cố và tự mở lại VPN.'
        ],
        benefits: [
          'Không để laptop nhiễm mã độc từ Wi-Fi công cộng mang ransomware xuyên qua VPN vào HO.',
          'Đội IT xử lý sự cố từ xa ngay trên Sophos Fusion.'
        ],
        useCases: [
          'Nhân sự WFH, sales di động kết nối VPN vào hệ thống ERP/File Server tại HO.',
          'Demo Red VPN: Cắt VPN ngay lập tức + giữ HTTPS 443 Live Response + tự phục hồi khi Xanh.'
        ],
        recommendedBundle: 'Sophos Endpoint / EDR + Sophos Firewall VPN (hoặc Workspace Protection ZTNA)',
        extensionSlots: ['ai-defense', 'xdr', 'mdr']
      }
    ],

    connections: [
      {
        id: 'conn-fusion-branch-ep',
        from: 'sophos-fusion',
        to: 'branch-users',
        kind: 'telemetry',
        type: 'telemetry',
        flow: 'telemetry',
        layers: ['fusion', 'endpoint'],
        minBadgeWidth: 210,
        label: 'Cloud Policy & Live Response HTTPS 443 (Sophos Fusion ↔ Branch Users)',
        midpointLabel: 'Cloud Policy · HTTPS 443',
        tag: 'Cloud Policy · HTTPS 443',
        tagPos: [236, 90],
        waypoints: [
          [716, 90],
          [16, 90],
          [16, 760],
          [66, 760]
        ],
        svgPoints: [
          [716, 90],
          [16, 90],
          [16, 760],
          [66, 760]
        ]
      },
      {
        id: 'conn-fusion-branch-fw',
        from: 'sophos-fusion',
        to: 'branch-firewall',
        kind: 'telemetry',
        type: 'telemetry',
        flow: 'telemetry',
        layers: ['fusion', 'firewall'],
        minBadgeWidth: 196,
        label: 'Quản trị Firewall & SD-WAN Chi nhánh (Sophos Fusion ↔ Branch Firewall)',
        midpointLabel: 'Central FW & SD-WAN Policy',
        tag: 'Central FW & SD-WAN Policy',
        tagPos: [254, 294],
        waypoints: [
          [758, 176],
          [758, 206],
          [254, 206],
          [254, 386]
        ],
        svgPoints: [
          [758, 176],
          [758, 206],
          [254, 206],
          [254, 386]
        ]
      },
      {
        id: 'conn-fusion-ho',
        from: 'sophos-fusion',
        to: 'ho-firewall',
        kind: 'telemetry',
        type: 'telemetry',
        flow: 'telemetry',
        layers: ['fusion', 'firewall'],
        minBadgeWidth: 188,
        label: 'Trung tâm Chính sách & Telemetry HO (Sophos Fusion ↔ HO XGS Firewall)',
        midpointLabel: 'HO Policy & Telemetry Hub',
        tag: 'HO Policy & Telemetry Hub',
        tagPos: [814, 294],
        waypoints: [
          [814, 176],
          [814, 378]
        ],
        svgPoints: [
          [814, 176],
          [814, 378]
        ]
      },
      {
        id: 'conn-fusion-remote',
        from: 'sophos-fusion',
        to: 'remote-users',
        kind: 'telemetry',
        type: 'telemetry',
        flow: 'telemetry',
        layers: ['fusion', 'remote'],
        minBadgeWidth: 204,
        label: 'Cloud Policy & Live Response HTTPS 443 (Sophos Fusion ↔ Remote Users)',
        midpointLabel: 'Cloud Policy · HTTPS 443',
        tag: 'Cloud Policy · HTTPS 443',
        tagPos: [1340, 90],
        waypoints: [
          [864, 90],
          [1564, 90],
          [1564, 760],
          [1436, 760]
        ],
        svgPoints: [
          [864, 90],
          [1564, 90],
          [1564, 760],
          [1436, 760]
        ]
      },
      {
        id: 'conn-branch-hb',
        from: 'branch-users',
        to: 'branch-firewall',
        kind: 'heartbeat',
        type: 'heartbeat',
        bidirectional: true,
        minBadgeWidth: 224,
        flow: 'heartbeat',
        layers: ['firewall', 'endpoint'],
        label: 'Security Heartbeat™ Chi nhánh (Branch Users ↔ Branch Firewall · TLS 52.5.76.173:8347)',
        midpointLabel: 'Heartbeat™ TLS 8347 (Xanh)',
        tag: 'Heartbeat™ TLS 8347 (Xanh)',
        tagPos: [164, 668],
        waypoints: [
          [142, 712],
          [142, 578],
          [220, 578],
          [220, 520]
        ],
        svgPoints: [
          [142, 712],
          [142, 578],
          [220, 578],
          [220, 520]
        ]
      },
      {
        id: 'conn-branch-peers-hb',
        from: 'branch-peers',
        to: 'branch-firewall',
        kind: 'heartbeat',
        type: 'heartbeat',
        bidirectional: true,
        minBadgeWidth: 190,
        flow: 'heartbeat',
        layers: ['firewall', 'endpoint'],
        label: 'MAC L2 Proxy & Heartbeat™ Chi nhánh (Branch Clean Peers ↔ Branch Firewall · TLS 8347)',
        midpointLabel: 'MAC L2 Proxy · TLS 8347',
        tag: 'MAC L2 Proxy · TLS 8347',
        tagPos: [344, 616],
        waypoints: [
          [366, 714],
          [366, 578],
          [288, 578],
          [288, 520]
        ],
        svgPoints: [
          [366, 714],
          [366, 578],
          [288, 578],
          [288, 520]
        ]
      },
      {
        id: 'conn-branch-l2',
        from: 'branch-users',
        to: 'branch-peers',
        kind: 'guard',
        type: 'guard',
        bidirectional: true,
        flow: 'response',
        layers: ['endpoint', 'firewall'],
        minBadgeWidth: 198,
        label: 'Lateral Movement Protection L2 cùng LAN Chi nhánh (Branch Users ↔ Branch Clean Peers)',
        midpointLabel: 'Bảo vệ Ngang L2 (Sẵn sàng)',
        tag: 'Bảo vệ Ngang L2 (Sẵn sàng)',
        tagPos: [254, 866],
        blockPos: [248, 760],
        waypoints: [
          [212, 760],
          [285, 760]
        ],
        svgPoints: [
          [212, 760],
          [285, 760]
        ]
      },
      {
        id: 'conn-sdwan-tunnel',
        from: 'branch-firewall',
        to: 'ho-firewall',
        kind: 'sdwan',
        type: 'sdwan',
        bidirectional: true,
        minBadgeWidth: 248,
        flow: 'sdwan',
        layers: ['firewall'],
        label: 'Xstream SD-WAN Tunnel (Branch Office Không Server ↔ Head Office)',
        midpointLabel: 'Xstream SD-WAN · Branch ↔ HO',
        tag: 'Xstream SD-WAN · Branch ↔ HO',
        tagPos: [521, 398],
        blockPos: [521, 434],
        waypoints: [
          [314, 434],
          [728, 434]
        ],
        svgPoints: [
          [314, 434],
          [728, 434]
        ]
      },
      {
        id: 'conn-wan-ho',
        from: 'wan-threats',
        to: 'ho-firewall',
        kind: 'response',
        type: 'response',
        flow: 'perimeter',
        layers: ['firewall'],
        minBadgeWidth: 196,
        label: 'Kiểm tra Lưu lượng WAN & Chặn Mối đe dọa (Internet → HO Firewall)',
        midpointLabel: 'WAN DPI & Threat Protection',
        tag: 'WAN DPI & Threat Protection',
        tagPos: [1018, 384],
        waypoints: [
          [1290, 372],
          [1144, 372],
          [1144, 420],
          [900, 420]
        ],
        svgPoints: [
          [1290, 372],
          [1144, 372],
          [1144, 420],
          [900, 420]
        ]
      },
      {
        id: 'conn-remote-ho',
        from: 'remote-users',
        to: 'ho-firewall',
        kind: 'vpn',
        type: 'vpn',
        bidirectional: true,
        flow: 'remote',
        layers: ['remote', 'firewall'],
        minBadgeWidth: 214,
        label: 'Remote VPN + Security Heartbeat™ (Remote Users ↔ HO Firewall)',
        midpointLabel: 'VPN + Security Heartbeat™',
        tag: 'VPN + Security Heartbeat™',
        tagPos: [1014, 536],
        blockPos: [1144, 592],
        waypoints: [
          [1292, 760],
          [1144, 760],
          [1144, 448],
          [900, 448]
        ],
        svgPoints: [
          [1292, 760],
          [1144, 760],
          [1144, 448],
          [900, 448]
        ]
      },
      {
        id: 'conn-ho-user-hb',
        from: 'ho-firewall',
        to: 'ho-users',
        kind: 'heartbeat',
        type: 'heartbeat',
        bidirectional: true,
        flow: 'heartbeat',
        layers: ['firewall', 'endpoint'],
        minBadgeWidth: 194,
        label: 'Security Heartbeat™ HO Users (HO Firewall ↔ HO Users · TLS 8347)',
        midpointLabel: 'Heartbeat™ · HO Users (8347)',
        tag: 'Heartbeat™ · HO Users (8347)',
        tagPos: [654, 654],
        waypoints: [
          [784, 520],
          [784, 578],
          [654, 578],
          [654, 712]
        ],
        svgPoints: [
          [784, 520],
          [784, 578],
          [654, 578],
          [654, 712]
        ]
      },
      {
        id: 'conn-ho-server-hb',
        from: 'ho-firewall',
        to: 'ho-servers',
        kind: 'heartbeat',
        type: 'heartbeat',
        bidirectional: true,
        flow: 'heartbeat',
        layers: ['firewall', 'servers'],
        minBadgeWidth: 198,
        label: 'Security Heartbeat™ & ISFW HO Servers (HO Firewall ↔ HO Server Zone)',
        midpointLabel: 'ISFW & Heartbeat™ · Servers',
        tag: 'ISFW & Heartbeat™ · Servers',
        tagPos: [974, 654],
        waypoints: [
          [844, 520],
          [844, 578],
          [974, 578],
          [974, 712]
        ],
        svgPoints: [
          [844, 520],
          [844, 578],
          [974, 578],
          [974, 712]
        ]
      },
      {
        id: 'conn-ho-lateral-guard',
        from: 'ho-users',
        to: 'ho-servers',
        kind: 'guard',
        type: 'guard',
        bidirectional: true,
        flow: 'response',
        layers: ['endpoint', 'servers', 'firewall'],
        minBadgeWidth: 214,
        label: 'L2 Lateral Movement Protection & ISFW Server Guard (HO Users ↔ HO Server Zone)',
        midpointLabel: 'L2 LMP & ISFW Server Guard',
        tag: 'L2 LMP & ISFW Server Guard',
        tagPos: [812, 866],
        blockPos: [812, 760],
        waypoints: [
          [732, 760],
          [892, 760]
        ],
        svgPoints: [
          [732, 760],
          [892, 760]
        ]
      }
    ],

    flows: [
      {
        id: 'flow-fusion-branch-ep',
        label: 'Sophos Fusion ↔ Branch Users (Cloud Policy & Live Response HTTPS 443)',
        kind: 'normal',
        color: '#4F46E5',
        connectionIds: ['conn-fusion-branch-ep'],
        packetCount: 2,
        speed: 0.22
      },
      {
        id: 'flow-fusion-branch-fw',
        label: 'Sophos Fusion ↔ Branch Firewall (Zero-Touch FW & SD-WAN)',
        kind: 'normal',
        color: '#4F46E5',
        connectionIds: ['conn-fusion-branch-fw'],
        packetCount: 2,
        speed: 0.25
      },
      {
        id: 'flow-fusion-ho',
        label: 'Sophos Fusion ↔ HO XGS Firewall (Central Policy Hub)',
        kind: 'normal',
        color: '#4F46E5',
        connectionIds: ['conn-fusion-ho'],
        packetCount: 2,
        speed: 0.30
      },
      {
        id: 'flow-fusion-remote',
        label: 'Sophos Fusion ↔ Remote Users (Cloud Policy & Live Response HTTPS 443)',
        kind: 'normal',
        color: '#4F46E5',
        connectionIds: ['conn-fusion-remote'],
        packetCount: 2,
        speed: 0.21
      },
      {
        id: 'flow-branch-hb',
        label: 'Security Heartbeat™ Chi nhánh (Branch Users ↔ Branch Firewall · TLS 8347)',
        kind: 'normal',
        color: '#059669',
        connectionIds: ['conn-branch-hb'],
        excludeInSimStates: ['yellow', 'red'],
        packetCount: 2,
        speed: 0.28
      },
      {
        id: 'flow-branch-peers-hb',
        label: 'MAC L2 Proxy & Heartbeat™ (Branch Firewall ↔ Branch Clean Peers · TLS 8347)',
        kind: 'normal',
        color: '#059669',
        connectionIds: ['conn-branch-peers-hb'],
        packetCount: 2,
        speed: 0.28
      },
      {
        id: 'flow-branch-l2',
        label: 'Giao tiếp nội bộ LAN Chi nhánh (Branch Users ↔ Branch Clean Peers)',
        kind: 'normal',
        color: '#0F766E',
        connectionIds: ['conn-branch-l2'],
        excludeInSimStates: ['red'],
        packetCount: 2,
        speed: 0.24
      },
      {
        id: 'flow-branch-sdwan',
        label: 'Branch Users → Branch FW → Xstream SD-WAN → HO FW → HO Server Zone',
        kind: 'normal',
        color: '#0284C7',
        connectionIds: ['conn-branch-hb', 'conn-sdwan-tunnel', 'conn-ho-server-hb'],
        packetCount: 3,
        speed: 0.19
      },
      {
        id: 'flow-wan-ho',
        label: 'Internet & Đe dọa → HO XGS Firewall (WAN DPI & IPS)',
        kind: 'normal',
        color: '#DC2626',
        connectionIds: ['conn-wan-ho'],
        packetCount: 2,
        speed: 0.30
      },
      {
        id: 'flow-remote-ho',
        label: 'Remote Users ↔ HO XGS Firewall (VPN + Security Heartbeat™)',
        kind: 'normal',
        color: '#2563EB',
        connectionIds: ['conn-remote-ho'],
        packetCount: 2,
        speed: 0.24
      },
      {
        id: 'flow-ho-user-hb',
        label: 'HO XGS Firewall ↔ HO Users (Security Heartbeat™ · TLS 8347)',
        kind: 'normal',
        color: '#059669',
        connectionIds: ['conn-ho-user-hb'],
        excludeInSimStates: ['red-ho'],
        packetCount: 2,
        speed: 0.27
      },
      {
        id: 'flow-ho-server-hb',
        label: 'HO XGS Firewall ↔ HO Server Zone (ISFW & Heartbeat™)',
        kind: 'normal',
        color: '#059669',
        connectionIds: ['conn-ho-server-hb'],
        packetCount: 2,
        speed: 0.27
      },
      {
        id: 'flow-ho-lateral-guard',
        label: 'Chống Lây lan Ngang L2 & ISFW (HO Users ↔ HO Server Zone)',
        kind: 'normal',
        color: '#0F766E',
        connectionIds: ['conn-ho-lateral-guard'],
        excludeInSimStates: ['red-ho'],
        packetCount: 2,
        speed: 0.24
      },
      {
        id: 'flow-branch-hb-warn',
        label: 'Cảnh báo Security Heartbeat™ VÀNG (Branch Users → Branch Firewall)',
        kind: 'normal',
        color: '#D97706',
        connectionIds: ['conn-branch-hb'],
        onlyInSimStates: ['yellow'],
        packetCount: 2,
        speed: 0.30
      },
      {
        id: 'flow-branch-hb-alert',
        label: 'Tín hiệu Security Heartbeat™ ĐỎ (Branch Users → Branch Firewall · TLS 8347)',
        kind: 'normal',
        color: '#DC2626',
        connectionIds: ['conn-branch-hb'],
        onlyInSimStates: ['red'],
        packetCount: 2,
        speed: 0.34
      },
      {
        id: 'flow-ho-user-hb-alert',
        label: 'Tín hiệu Security Heartbeat™ ĐỎ (HO Users → HO XGS Firewall · TLS 8347)',
        kind: 'normal',
        color: '#DC2626',
        connectionIds: ['conn-ho-user-hb'],
        reverse: true,
        onlyInSimStates: ['red-ho'],
        packetCount: 2,
        speed: 0.34
      }
    ],

    storySteps: FLOW_FILTERS,
    flowFilters: FLOW_FILTERS,

    cameraPresets: [
      {
        id: 'overview',
        label: 'Overview',
        viLabel: 'Toàn cảnh Multi-Site',
        position: [20, 16, 20],
        target: [0, 0, 0],
        zoom: 1.0,
        viewBox: [0, 0, 1580, 980]
      },
      {
        id: 'sophos-fusion',
        label: 'Sophos Fusion',
        viLabel: 'Trung tâm Quản trị & Live Response',
        position: [18, 15, 13],
        target: [0, 0, -4],
        zoom: 1.4,
        viewBox: [220, 0, 1140, 560]
      },
      {
        id: 'branch-sdwan',
        label: 'Branch + SD-WAN',
        viLabel: 'Chi nhánh (L2 LMP) & Xstream SD-WAN',
        position: [14, 15, 20],
        target: [-4, 0, 2],
        zoom: 1.4,
        viewBox: [12, 236, 1130, 730]
      },
      {
        id: 'head-office',
        label: 'Head Office',
        viLabel: 'Trụ sở Chính (HO · Gateway, Users & Servers)',
        position: [20, 15, 20],
        target: [0, 0, 2],
        zoom: 1.5,
        viewBox: [468, 236, 684, 730]
      },
      {
        id: 'remote-wan',
        label: 'VPN / Remote & WAN',
        viLabel: 'Nhân sự Từ xa (VPN Heartbeat™) & WAN',
        position: [24, 15, 20],
        target: [5, 0, 2],
        zoom: 1.5,
        viewBox: [710, 236, 860, 730]
      }
    ]
  };

  var register = typeof SP.registerDeploymentModel === 'function'
    ? SP.registerDeploymentModel
    : function (spec) {
        if (spec && spec.legacyGlobalKey && spec.topology) {
          SP[spec.legacyGlobalKey] = spec.topology;
        }
      };

  register({
    id: 'secops-fusion',
    order: 2,
    registryOrder: 2,
    group: 'endpoint-sync',
    groupLabel: 'Multi-Site Endpoint/EDR, Firewall & SD-WAN',
    badge: 'Mô hình 2',
    label: 'Endpoint/EDR · Firewall · SD-WAN',
    tabLabel: 'Endpoint/EDR · Firewall · SD-WAN',
    shortLabel: 'Endpoint/EDR · Firewall · SD-WAN',
    description:
      'Kiến trúc Synchronized Security trên Sophos Fusion: Branch (L2 MAC Proxy + Xstream SD-WAN), VPN / Remote Users (Heartbeat™ over VPN) & Head Office (L2 + ISFW).',
    legacyGlobalKey: 'SECOPS_3D',
    topology: topology
  });
})(window.SP);
