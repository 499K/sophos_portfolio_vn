window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — Mô hình 2: Multi-Site Enterprise Architecture
 * Sophos Endpoint/EDR + Sophos Firewall + Xstream SD-WAN + Sophos Fusion
 * Declarative topology (1580 x 980) registered into SP.ModelRegistry (legacy global: SP.SECOPS_3D).
 */
(function (SP) {
  'use strict';

  var MULTISITE_MATRIX = {
    id: 'multisite-ep-fw-matrix',
    type: 'comparison-matrix',
    title: 'Ma trận Bảo vệ Đa điểm (Multi-Site: Endpoint/EDR + Firewall)',
    subtitle:
      'Đồng bộ từ Sophos Fusion cho HO, Chi nhánh và Remote (WFH).',
    columns: [
      'Site',
      'Endpoint & EDR',
      'Firewall · SD-WAN'
    ],
    rows: [
      {
        pillar: 'Head Office Users',
        user:
          'Deep Learning AI, CryptoGuard rollback & điều tra EDR trên Windows/macOS.',
        server:
          'Heartbeat™ (Xanh/Vàng/Đỏ) kết nối HO Firewall chặn di chuyển ngang.'
      },
      {
        pillar: 'Head Office Servers',
        user:
          'Server Lockdown, Remote CryptoGuard, FIM & EDR trên Windows/Linux.',
        server:
          'Đặt sau HO Firewall (ISFW), chỉ mở lưu lượng sạch từ HO & SD-WAN.'
      },
      {
        pillar: 'Branch Office (Không có Server)',
        user:
          'Endpoint + EDR gọn nhẹ không cần Server cục bộ, đẩy log về Sophos Fusion.',
        server:
          'Branch Firewall nối SD-WAN về HO; máy Đỏ bị khóa tại chỗ, chặn sang HO.'
      },
      {
        pillar: 'Remote Users (WFH / Di động)',
        user:
          'Single Agent quản trị trực tiếp qua Sophos Fusion; xử lý từ xa Live Response.',
        server:
          'Nối về HO qua VPN/ZTNA có kiểm tra sức khỏe thiết bị (Heartbeat™).'
      }
    ]
  };

  var HEARTBEAT_SCENARIOS = {
    green: {
      id: 'green',
      badge: 'XANH · HEALTHY',
      title: 'Bình thường — Multi-Site Thông suốt & An toàn',
      statusSummary:
        'Toàn bộ thiết bị tại HO, Branch và Remote ở trạng thái Xanh; lưu lượng Xstream SD-WAN về HO thông suốt.',
      pillText: 'Security Heartbeat™ (Xanh · Healthy)',
      sdwanPillText: 'Xstream SD-WAN · Branch ↔ HO',
      hoServerPillText: 'Heartbeat™ · HO Servers',
      actions: [
        {
          component: 'Sophos Fusion',
          text: 'Hiển thị đồng nhất sức khỏe 100% Firewall (HO + Branch) và Endpoint/EDR.'
        },
        {
          component: 'Branch Office (Không Server)',
          text: 'Branch Users báo Heartbeat™ Xanh để mở tuyến SD-WAN tới HO Servers.'
        },
        {
          component: 'Head Office (HO)',
          text: 'HO XGS Firewall lọc WAN, VPN/ZTNA và điều phối Heartbeat™ cho HO.'
        },
        {
          component: 'Remote Users (WFH)',
          text: 'Laptop WFH kết nối VPN/ZTNA an toàn và nhận policy từ Sophos Fusion.'
        }
      ]
    },
    yellow: {
      id: 'yellow',
      badge: 'VÀNG · NGHI NGỜ EDR',
      title: 'Nghi ngờ — Cảnh báo EDR & Siết Kiểm soát SD-WAN',
      statusSummary:
        'Máy trạm Branch có hành vi bất thường khiến Heartbeat™ chuyển VÀNG (chưa cô lập hoàn toàn) — IT kiểm tra theo 4 bước:',
      pillText: '① Heartbeat™: VÀNG (Điều tra EDR)',
      sdwanPillText: 'Xstream SD-WAN · Giám sát Chặt',
      hoServerPillText: 'Heartbeat™ · HO Servers',
      actions: [
        {
          component: '① Sophos Endpoint (Branch)',
          text: 'Bật Adaptive Attack Protection, khóa chống gỡ Agent và báo Heartbeat™ VÀNG về Branch Firewall.'
        },
        {
          component: '② Branch & HO Firewall (SD-WAN)',
          text: 'Siết chính sách đường hầm Xstream SD-WAN với thiết bị VÀNG; giữ kết nối ứng dụng cần thiết để không gián đoạn.'
        },
        {
          component: '③ Sophos Fusion (EDR · Live Discover)',
          text: 'Dựng cây Root Cause Analysis (RCA) và chạy Live Discover rà soát xem script lạ có lan sang máy khác không.'
        },
        {
          component: '④ Đánh giá Tự động · Phục hồi',
          text: 'Nếu xác nhận an toàn, trạng thái tự về XANH; nếu tiến triển thành mã độc, lập tức kích hoạt Cô lập ĐỎ (< 1 giây).'
        }
      ]
    },
    red: {
      id: 'red',
      badge: 'ĐỎ · CÔ LẬP CHI NHÁNH',
      title: 'Tự động Cô lập Máy nhiễm tại Chi nhánh — Khóa đường SD-WAN về HO',
      statusSummary:
        'Cơ chế Synchronized Security phản ứng < 1 giây theo đúng 4 bước đánh số ①→④ trên sơ đồ, không cần IT thao tác tay:',
      pillText: '① Heartbeat™ ĐỎ → Cô lập tại chỗ',
      sdwanPillText: '② ✕ Khóa SD-WAN · Chặn sang HO',
      hoServerPillText: '④ HO Server Zone An Toàn ✓',
      actions: [
        {
          component: '① Phát hiện & Báo Heartbeat™ ĐỎ (Branch Endpoint)',
          text: 'CryptoGuard chặn mã hóa, rollback tệp sạch, phát tín hiệu Security Heartbeat™ ĐỎ (TLS 8347) về Branch Firewall và tự cô lập L2 với các máy sạch cùng LAN Chi nhánh.'
        },
        {
          component: '② Khóa Xstream SD-WAN & WAN (Branch Firewall ✕)',
          text: 'Nhận tín hiệu ĐỎ, Branch Firewall tự động cắt lưu lượng từ máy nhiễm ra Internet và khóa chặt đường hầm Xstream SD-WAN sang Trụ sở chính (rào chặn ✕ đỏ, dừng toàn bộ gói tin).'
        },
        {
          component: '③ Vẫn mở Kênh Cứu hộ Cloud (Sophos Fusion · Live Response)',
          text: 'Dù bị cắt khỏi LAN và SD-WAN, máy ĐỎ vẫn duy trì kênh quản trị mã hóa riêng lên Sophos Fusion để IT điều tra RCA và dọn sạch từ xa qua Live Response.'
        },
        {
          component: '④ HO An toàn 100% & Tự khôi phục về XANH',
          text: 'HO XGS Firewall, HO Users và HO Server Zone cách ly an toàn hoàn toàn. Khi mã độc được xử lý xong, Heartbeat™ tự quay về XANH và SD-WAN mở lại tự động.'
        }
      ]
    },
    'red-ho': {
      id: 'red-ho',
      badge: 'ĐỎ · CHẶN LÂY LAN HO',
      title: 'Tự động Cô lập Máy nhiễm tại HO — Chặn Di chuyển Ngang sang Server Zone',
      statusSummary:
        'Khi một máy trạm trong Head Office chuyển ĐỎ, lớp L2 cùng mạng và tường lửa ISFW phối hợp phong tỏa tức thì theo 4 bước ①→④:',
      pillText: '① Heartbeat™ ĐỎ (TLS 8347)',
      sdwanPillText: '② ✕ Chặn Lây lan → Server',
      hoServerPillText: '④ HO Server Zone An Toàn ✓',
      actions: [
        {
          component: '① Báo Heartbeat™ ĐỎ (HO Users · TLS 8347)',
          text: 'Endpoint tại HO phát hiện ransomware/trojan, rollback tệp và gửi tín hiệu Heartbeat™ ĐỎ tức thì tới HO XGS Firewall.'
        },
        {
          component: '② Chặn Di chuyển Ngang L2 & ISFW (Rào chặn ✕)',
          text: 'HO XGS Firewall thông báo tới mọi máy sạch cùng VLAN/LAN (Lateral Movement Protection từ chối kết nối từ máy ĐỎ) đồng thời chặn phiên SMB/RDP/WinRM sang Server Zone.'
        },
        {
          component: '③ Cảnh báo EDR & Live Response (Sophos Fusion)',
          text: 'HO XGS Firewall & Endpoint đẩy sự cố ĐỎ lên Sophos Fusion; IT dùng Live Response dọn sạch tiến trình độc hại từ xa dù mạng nội bộ đã bị cắt.'
        },
        {
          component: '④ HO Server Zone An Toàn & Tự Phục Hồi XANH',
          text: 'ERP, AD, Database trong HO Server Zone giữ nguyên 100% an toàn; khi Endpoint xác nhận hết mối đe dọa, Heartbeat™ tự phục hồi XANH để máy làm việc lại bình thường.'
        }
      ]
    }
  };

  var FLOW_FILTERS = [
    {
      id: 'all',
      label: 'All Flows',
      viTitle: 'Toàn bộ kiến trúc Multi-Site (Sophos Fusion · Endpoint/EDR · Firewall · SD-WAN)',
      nodeIds: null,
      zoneIds: null,
      connIds: null,
      flowIds: null
    },
    {
      id: 'fusion',
      label: '1. Sophos Fusion',
      viTitle: 'Quản trị tập trung từ Sophos Fusion xuống HO, Branch (Không Server) & Remote',
      nodeIds: ['sophos-fusion', 'branch-users', 'branch-firewall', 'ho-firewall', 'remote-users'],
      zoneIds: ['zone-fusion', 'zone-branch', 'zone-ho', 'zone-remote'],
      connIds: ['conn-fusion-branch-ep', 'conn-fusion-branch-fw', 'conn-fusion-ho', 'conn-fusion-remote'],
      flowIds: ['flow-fusion-branch-ep', 'flow-fusion-branch-fw', 'flow-fusion-ho', 'flow-fusion-remote']
    },
    {
      id: 'branch-sdwan',
      label: '2. Branch + SD-WAN',
      viTitle: 'Chi nhánh (Không có Server) kết nối Xstream SD-WAN an toàn về HO Server Zone',
      nodeIds: ['branch-users', 'branch-firewall', 'ho-firewall', 'ho-servers'],
      zoneIds: ['zone-branch', 'zone-ho'],
      connIds: ['conn-branch-hb', 'conn-sdwan-tunnel', 'conn-ho-server-hb'],
      flowIds: ['flow-branch-sdwan', 'flow-branch-hb', 'flow-ho-server-hb']
    },
    {
      id: 'ho-zone',
      label: '3. Head Office',
      viTitle: 'Head Office: HO Firewall điều phối Heartbeat™ & chặn di chuyển ngang giữa HO Users và HO Servers',
      nodeIds: ['ho-firewall', 'ho-users', 'ho-servers'],
      zoneIds: ['zone-ho'],
      connIds: ['conn-ho-user-hb', 'conn-ho-server-hb', 'conn-ho-lateral-guard'],
      flowIds: ['flow-ho-user-hb', 'flow-ho-server-hb', 'flow-ho-lateral-guard']
    },
    {
      id: 'remote-wan',
      label: '4. Remote & WAN',
      viTitle: 'Nhân sự từ xa (WFH · Endpoint/EDR + VPN/ZTNA) & kiểm soát mối đe dọa WAN tại HO Firewall',
      nodeIds: ['sophos-fusion', 'wan-threats', 'ho-firewall', 'remote-users'],
      zoneIds: ['zone-fusion', 'zone-wan', 'zone-ho', 'zone-remote'],
      connIds: ['conn-wan-ho', 'conn-remote-ho', 'conn-fusion-remote'],
      flowIds: ['flow-wan-ho', 'flow-remote-ho', 'flow-fusion-remote']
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
      title: 'Mô hình Multi-Site: Endpoint/EDR · Firewall · SD-WAN · Sophos Fusion',
      eyebrow: 'SOPHOS FUSION · MULTI-SITE SYNCHRONIZED SECURITY',
      inspectorTitle: 'Multi-Site: Endpoint/EDR · Firewall · SD-WAN',
      subtitle:
        'Bảo vệ đồng bộ đa điểm trên một bảng điều khiển Sophos Fusion.',
      summaryBullets: [
        'Trụ sở chính (HO): XGS Firewall Gateway, HO Users & HO Server Zone.',
        'Chi nhánh (Không Server): Branch Firewall + Endpoint/EDR nối Xstream SD-WAN về HO.',
        'Làm việc từ xa (WFH): Endpoint/EDR quản trị Cloud + truy cập VPN/ZTNA.',
        'Security Heartbeat™: Tự động cô lập thiết bị Đỏ, giữ an toàn HO Server Zone.'
      ],
      badge: 'SOPHOS FUSION · MULTI-SITE SYNC',
      stageViewBox: '0 0 1580 980',
      solutionsHud: 'Sophos Fusion · Endpoint / EDR · Firewall · Xstream SD-WAN · ZTNA',
      quickStepsTitle: '3 Điểm Cốt Lõi Khi Trình Bày',
      quickListTitle: 'Thành phần Multi-Site Trong Mô hình',
      phase2Title: 'Mở rộng hướng tới Mô hình 3 (XDR / MDR 24/7)',
      quickComponentOrder: [
        'sophos-fusion',
        'ho-firewall',
        'branch-firewall',
        'ho-users',
        'ho-servers',
        'branch-users',
        'remote-users',
        'wan-threats'
      ],
      quickSteps: [
        'Quản trị hợp nhất: Một bảng điều khiển Sophos Fusion cho Firewall & Endpoint/EDR toàn hệ thống.',
        'Chi nhánh tinh gọn: Không cần Server cục bộ — nhân viên nối Xstream SD-WAN an toàn về HO.',
        'Cô lập tức thời: Máy Branch báo Đỏ bị chặn tại chỗ qua Heartbeat™, giữ HO Server Zone an toàn.'
      ],
      userServerMatrix: MULTISITE_MATRIX,
      heartbeatScenarios: HEARTBEAT_SCENARIOS,
      trafficLegend: {
        normalLabel: 'Quản trị Sophos Fusion · Xstream SD-WAN · VPN/ZTNA & Heartbeat™',
        mirroredLabel: 'Cô lập Đỏ & Chặn Di chuyển Ngang'
      },
      legend: [
        {
          id: 'telemetry',
          kind: 'telemetry',
          label: 'Quản trị tập trung & EDR Telemetry (Sophos Fusion)',
          color: '#4F46E5',
          swatch: 'telemetry',
          dashed: false
        },
        {
          id: 'sdwan',
          kind: 'sdwan',
          label: 'Xstream SD-WAN · VPN/ZTNA & Kiểm tra WAN',
          color: '#0284C7',
          swatch: 'dmz',
          dashed: false
        },
        {
          id: 'heartbeat',
          kind: 'heartbeat',
          label: 'Security Heartbeat™ hai chiều (Xanh / Vàng / Đỏ)',
          color: '#059669',
          swatch: 'heartbeat',
          dashed: false
        },
        {
          id: 'response',
          kind: 'response',
          label: 'Đường bị Chặn (✕) & Cô lập Tự động khi Đỏ',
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
            'conn-sdwan-tunnel': {
              text: HEARTBEAT_SCENARIOS.red.sdwanPillText,
              stroke: '#DC2626',
              dot: '#DC2626',
              textFill: '#991B1B',
              bgFill: '#FEF2F2'
            },
            'conn-fusion-branch-ep': {
              text: '③ Kênh EDR Live Response (Vẫn mở)',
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
            'conn-sdwan-tunnel': 'blocked',
            'conn-fusion-branch-ep': 'rescue',
            'conn-ho-user-hb': 'protected',
            'conn-ho-server-hb': 'protected'
          },
          nodeStates: {
            'branch-users': 'compromised',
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
            'branch-firewall',
            'ho-firewall',
            'ho-users',
            'ho-servers'
          ],
          highlightConnIds: [
            'conn-branch-hb',
            'conn-sdwan-tunnel',
            'conn-fusion-branch-ep',
            'conn-ho-user-hb',
            'conn-ho-server-hb'
          ],
          highlightFlowIds: [
            'flow-branch-hb-alert',
            'flow-fusion-branch-ep',
            'flow-ho-user-hb',
            'flow-ho-server-hb'
          ]
        },
        {
          id: 'red-ho',
          tone: 'red',
          buttonLabel: '■ Đỏ: Cô lập LAN HO',
          shortLabel: '■ LAN HO',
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
              text: HEARTBEAT_SCENARIOS['red-ho'].sdwanPillText,
              stroke: '#DC2626',
              dot: '#DC2626',
              textFill: '#991B1B',
              bgFill: '#FEF2F2'
            },
            'conn-fusion-ho': {
              text: '③ Cảnh báo EDR & Live Response',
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
        viLabel: 'Sophos Fusion (Cloud Central Console)',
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
        viLabel: 'Sophos Endpoint & EDR (HO Users & Branch Users)',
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
        label: 'Remote & ZTNA',
        viLabel: 'Remote Users / WFH (Endpoint/EDR + VPN/ZTNA)',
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
        deploymentPattern: 'Mô hình 3 · Extended Detection & Response (500+ tích hợp)',
        phase: 2
      },
      {
        id: 'mdr',
        label: 'Sophos MDR 24/7',
        viSummary:
          'Nâng cấp dịch vụ SOC 24/7/365 trên cùng Same Single Agent cho HO, Chi nhánh và Remote Users: Agentic AI xử lý tự động kết hợp MDR Plus Breach Protection Warranty.',
        productId: 'sophos-mdr',
        attachToNodeIds: ['sophos-fusion', 'ho-firewall', 'branch-users', 'remote-users'],
        deploymentPattern: 'Mô hình 3 · Managed Detection & Response 24/7',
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
          'Giám sát Microsoft Entra ID và Active Directory với 160+ bài kiểm tra cấu hình mỗi 2 giờ, phát hiện lộ thông tin đăng nhập Dark Web cho cả văn phòng và nhân sự WFH.',
        productId: 'sophos-itdr',
        attachToNodeIds: ['sophos-fusion', 'ho-servers', 'remote-users'],
        deploymentPattern: 'Identity Threat Detection & Response (Entra ID / AD)',
        phase: 2
      },
      {
        id: 'next-gen-siem',
        label: 'Next-Gen SIEM',
        viSummary:
          'Lưu trữ nhật ký bảo mật dài hạn 13 tháng tiêu chuẩn (tùy chọn 3–10 năm) tính phí theo User/Server trên Unified Context Lake cho kiểm toán đa chi nhánh.',
        productId: 'sophos-next-gen-siem',
        attachToNodeIds: ['sophos-fusion', 'ho-firewall', 'ho-servers'],
        deploymentPattern: 'Unified Context Lake Cloud SIEM (Add-on XDR/MDR)',
        phase: 2
      }
    ],

    zones: [
      {
        id: 'zone-fusion',
        label: 'SOPHOS FUSION · QUẢN TRỊ TẬP TRUNG',
        tagLabel: 'SOPHOS FUSION · QUẢN TRỊ TẬP TRUNG',
        badge: 'CLOUD CENTRAL CONSOLE',
        rightBadge: 'SINGLE PANE OF GLASS',
        rightBadgeColor: '#4F46E5',
        svgRect: [450, 22, 680, 156, 24],
        color: '#EEF2FF',
        accentBg: '#EEF2FF',
        borderColor: '#4F46E5',
        layer: 'fusion',
        layerId: 'fusion'
      },
      {
        id: 'zone-branch',
        label: 'CHI NHÁNH · FIREWALL & ENDPOINT KẾT NỐI SD-WAN',
        tagLabel: 'CHI NHÁNH · FIREWALL & ENDPOINT KẾT NỐI SD-WAN',
        badge: 'BRANCH OFFICE',
        rightBadge: 'KHÔNG CÓ SERVER',
        rightBadgeColor: '#D97706',
        headerPos: 'bottom',
        svgRect: [48, 256, 404, 696, 24],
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
        svgRect: [496, 256, 628, 696, 24],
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
        svgRect: [1168, 256, 364, 304, 24],
        color: '#FEF2F2',
        accentBg: '#FEF2F2',
        borderColor: '#DC2626',
        layer: 'firewall',
        layerId: 'firewall'
      },
      {
        id: 'zone-remote',
        label: 'NHÂN SỰ TỪ XA · ENDPOINT / EDR & VPN/ZTNA',
        tagLabel: 'NHÂN SỰ TỪ XA · ENDPOINT / EDR & VPN/ZTNA',
        badge: 'REMOTE USERS',
        rightBadge: 'WFH / DI ĐỘNG',
        rightBadgeColor: '#7C3AED',
        headerPos: 'bottom',
        svgRect: [1168, 600, 364, 352, 24],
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
        y: 92,
        svgPos: [790, 92],
        name: 'Sophos Fusion',
        label: 'Sophos Fusion',
        shortLabel: 'Sophos Fusion',
        sublabel: 'Cloud Console · Policy & AI',
        plaqueTitle: 'Sophos Fusion',
        plaqueSub: 'Cloud Console · Policy & AI',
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
        deviceType: 'Bảng điều khiển Quản trị Đám mây Hợp nhất (Cloud Central Console)',
        deploymentLocation:
          'Vận hành SaaS Cloud-native quản trị toàn bộ Firewall (HO + Branch) và Endpoint/EDR.',
        role:
          'Đẩy chính sách đồng bộ đa chi nhánh, tổng hợp telemetry EDR & Firewall và chạy Live Response.',
        protectsOrMonitors:
          'Điều phối từ HO đến Branch và WFH; kiểm tra Account Health Check và giữ đồng bộ Heartbeat™.',
        summary:
          'Trung tâm chỉ huy đám mây hợp nhất Firewall, Endpoint/EDR và Xstream SD-WAN.',
        shortDescription:
          'Trung tâm chỉ huy đám mây hợp nhất Firewall, Endpoint/EDR và Xstream SD-WAN.',
        specs: {
          architecture: 'Cloud-native Single Pane of Glass (Multi-Site Control Plane)',
          agentModel: 'Same Single Agent (Endpoint + EDR) cho HO Users, HO Servers, Branch & Remote',
          syncFeature: 'Zero-Touch SD-WAN Orchestration + Account Health Check + AI Assistant',
          upgradePath: 'Nâng cấp XDR / MDR 24/7 / AI Defense / ITDR qua license không cài lại Agent'
        },
        connectedComponents: [
          {
            nodeId: 'ho-firewall',
            linkType: 'Central Firewall Hub',
            direction: 'Sophos Fusion ↔ HO XGS Firewall',
            description:
              'Đồng bộ chính sách gateway, SD-WAN/VPN/ZTNA, ISFW và nhận log Active Threat Response.'
          },
          {
            nodeId: 'branch-firewall',
            linkType: 'Zero-Touch SD-WAN & FW Policy',
            direction: 'Sophos Fusion ↔ Branch Firewall',
            description:
              'Cấp cấu hình Zero-Touch cho XGS chi nhánh, giám sát SD-WAN và chính sách Heartbeat™.'
          },
          {
            nodeId: 'branch-users',
            linkType: 'Cloud EDR & Telemetry',
            direction: 'Sophos Fusion ↔ Branch Users',
            description:
              'Đẩy policy CryptoGuard/EDR xuống chi nhánh và điều tra từ xa qua Live Response.'
          },
          {
            nodeId: 'remote-users',
            linkType: 'Cloud EDR & ZTNA Policy',
            direction: 'Sophos Fusion ↔ Remote Users',
            description:
              'Quản trị thiết bị WFH qua Internet không cần phụ thuộc kết nối VPN.'
          }
        ],
        highlights: [
          'Quản trị tập trung: Điều hành HO, Branch và WFH trên một màn hình đám mây.',
          'Zero-Touch & Single Agent: Kích hoạt EDR hoặc SD-WAN nhanh chóng không cài lại Agent.',
          'AI Assistant & Health Check: Tóm tắt sự cố đa điểm và cảnh báo cấu hình lệch chuẩn.'
        ],
        benefits: [
          'Giảm thời gian vận hành IT khi không phải quản trị rời rạc từng chi nhánh.',
          'Chuẩn hóa chính sách chống ransomware đồng nhất từ HO tới WFH.',
          'Sẵn sàng nâng cấp lên Sophos XDR / MDR 24/7 trên cùng nền tảng.'
        ],
        useCases: [
          'Doanh nghiệp đa chi nhánh/cửa hàng cần điều hành bảo mật tập trung.',
          'Đội IT tinh gọn quản lý chung Firewall, SD-WAN và Endpoint/EDR.'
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
        x: 250,
        y: 434,
        svgPos: [250, 434],
        name: 'Branch Firewall',
        label: 'Branch Firewall',
        shortLabel: 'Branch Firewall',
        sublabel: 'XGS Gateway · SD-WAN',
        plaqueTitle: 'Branch Firewall',
        plaqueSub: 'XGS Gateway · SD-WAN',
        badge: 'BRANCH GATEWAY · SD-WAN',
        accentColor: '#0284C7',
        blockColor: '#E0F2FE',
        coverageZoneIds: ['zone-branch', 'zone-ho', 'zone-fusion'],
        relatedNodeIds: ['sophos-fusion', 'branch-users', 'ho-firewall'],
        relatedConnectionIds: ['conn-fusion-branch-fw', 'conn-branch-hb', 'conn-sdwan-tunnel'],
        deviceType: 'Tường lửa Chi nhánh Sophos XGS Series (Branch Gateway & SD-WAN)',
        deploymentLocation:
          'Tại biên Chi nhánh (không có Server cục bộ), làm gateway Internet & đầu cuối SD-WAN về HO.',
        role:
          'Duy trì Xstream SD-WAN đa đường truyền về HO Server Zone và nhận Heartbeat™ từ Branch Users.',
        protectsOrMonitors:
          'Khi máy trạm Branch báo ĐỎ, Branch Firewall cô lập tại chỗ và khóa SD-WAN sang Head Office.',
        summary:
          'Cổng bảo mật chi nhánh tinh gọn nối Xstream SD-WAN về HO và cô lập theo Heartbeat™.',
        shortDescription:
          'Cổng bảo mật chi nhánh tinh gọn nối Xstream SD-WAN về HO và cô lập theo Heartbeat™.',
        specs: {
          architecture: 'Sophos XGS Series Branch Appliance (Dual-Processor Xstream)',
          syncSecurity: 'Security Heartbeat™ + Cô lập cục bộ & Chặn lây lan qua SD-WAN',
          automatedDefense: 'Xstream SD-WAN Dual-ISP Failover & Zero-Touch Provisioning',
          platforms: 'XGS Desktop / Rackmount + Quản trị tập trung trên Sophos Fusion'
        },
        connectedComponents: [
          {
            nodeId: 'branch-users',
            linkType: 'Security Heartbeat™ (Xanh/Vàng/Đỏ)',
            direction: 'Branch Firewall ↔ Branch Users',
            description:
              'Nhận trạng thái thiết bị để cấp tuyến SD-WAN hoặc cô lập ngay khi báo Đỏ.'
          },
          {
            nodeId: 'ho-firewall',
            linkType: 'Xstream SD-WAN Tunnel',
            direction: 'Branch Firewall ↔ HO XGS Firewall',
            description:
              'Đường hầm mã hóa đa đường truyền đưa nhân sự chi nhánh truy cập HO Server Zone.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Zero-Touch Management',
            direction: 'Sophos Fusion → Branch Firewall',
            description:
              'Nhận cấu hình SD-WAN, rule bảo mật và cập nhật firmware tự động từ Cloud.'
          }
        ],
        highlights: [
          'Tối ưu chi nhánh không Server: Truy cập ứng dụng tập trung tại HO qua Xstream SD-WAN.',
          'Triển khai Zero-Touch: Cắm điện nối mạng tại chi nhánh, cấu hình tự tải từ Sophos Fusion.',
          'Chặn lây lan qua SD-WAN: Ngăn ransomware từ chi nhánh lan ngược về trụ sở chính.'
        ],
        benefits: [
          'Không cần cử kỹ sư IT trực tiếp tới chi nhánh để cài đặt hay xử lý mạng.',
          'Định tuyến thông minh theo ứng dụng và tự chuyển dự phòng multi-WAN.',
          'Cô lập sự cố ngay tại biên chi nhánh trước khi chạm tới tài sản HO.'
        ],
        useCases: [
          'Chuỗi cửa hàng, phòng giao dịch, chi nhánh vệ tinh không có Server cục bộ.',
          'Kết nối đa đường truyền WAN ổn định về trung tâm dữ liệu trụ sở.'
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
        x: 250,
        y: 780,
        svgPos: [250, 780],
        name: 'Branch Users (EP/EDR)',
        label: 'Branch Users (EP/EDR)',
        shortLabel: 'Branch Users',
        sublabel: 'Không Server · Heartbeat™',
        plaqueTitle: 'Branch Users (EP/EDR)',
        plaqueSub: 'Không Server · Heartbeat™',
        badge: 'CHI NHÁNH · KHÔNG CÓ SERVER',
        accentColor: '#2563EB',
        blockColor: '#DBEAFE',
        coverageZoneIds: ['zone-branch', 'zone-fusion'],
        relatedNodeIds: ['sophos-fusion', 'branch-firewall'],
        relatedConnectionIds: ['conn-fusion-branch-ep', 'conn-branch-hb'],
        deviceType: 'Thiết bị Người dùng Chi nhánh (Endpoint + EDR Single Agent)',
        deploymentLocation:
          'Chi nhánh không đặt máy chủ nội bộ; người dùng kết nối HO qua Branch Firewall & SD-WAN.',
        role:
          'Chặn ransomware (CryptoGuard), exploit, phishing và phát Security Heartbeat™ về Branch Firewall.',
        protectsOrMonitors:
          'Khi phát hiện mã độc, máy trạm tự cô lập, báo ĐỎ cho Branch Firewall khóa SD-WAN và đẩy RCA lên Cloud.',
        summary:
          'Máy trạm tại chi nhánh không Server, bảo vệ bởi Endpoint + EDR và tự cô lập qua Heartbeat™.',
        shortDescription:
          'Máy trạm tại chi nhánh không Server, bảo vệ bởi Endpoint + EDR và tự cô lập qua Heartbeat™.',
        specs: {
          platforms: 'Windows, macOS, Linux (User-based licensing)',
          sameSingleAgent: 'Endpoint (CryptoGuard, Deep Learning AI) + EDR (RCA, Live Response)',
          syncSecurity: 'Security Heartbeat™ (Xanh / Vàng / Đỏ) ↔ Branch Firewall',
          isolationScope: 'Cô lập tại Branch & chặn lây lan qua SD-WAN về Head Office'
        },
        connectedComponents: [
          {
            nodeId: 'branch-firewall',
            linkType: 'Security Heartbeat™',
            direction: 'Branch Users ↔ Branch Firewall',
            description:
              'Trao đổi trạng thái thiết bị hai chiều để điều phối quyền đi qua Xstream SD-WAN.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Cloud Policy & EDR Telemetry',
            direction: 'Sophos Fusion ↔ Branch Users',
            description:
              'Nhận policy từ đám mây và truyền dữ liệu phục vụ Live Discover / Live Response.'
          }
        ],
        highlights: [
          'Không cần Server cục bộ: Nhận chính sách và cập nhật trực tiếp từ Sophos Fusion.',
          'CryptoGuard rollback: Tự khôi phục tệp bị mã hóa ngay trên máy trạm chi nhánh.',
          'Ngăn lây lan về HO: Phối hợp Branch Firewall khóa đường tấn công qua SD-WAN.'
        ],
        benefits: [
          'Tiết kiệm hạ tầng máy chủ chi nhánh nhưng vẫn giữ chuẩn bảo mật như trụ sở.',
          'IT tại HO điều tra và xử lý sự cố từ xa qua Live Response trong vài phút.'
        ],
        useCases: [
          'Máy tính nhân viên tại chi nhánh truy cập ERP/CRM ở trụ sở qua SD-WAN.',
          'Demo Heartbeat™ Đỏ: lây nhiễm khóa gọn tại Branch, không chạm tới HO Server Zone.'
        ],
        recommendedBundle: 'Sophos Endpoint / Sophos EDR (User) + Sophos Firewall Branch',
        extensionSlots: ['ai-defense', 'xdr', 'mdr']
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
        x: 810,
        y: 434,
        svgPos: [810, 434],
        name: 'HO XGS Firewall',
        label: 'HO XGS Firewall',
        shortLabel: 'HO XGS Firewall',
        sublabel: 'Core Gateway · ISFW · VPN',
        plaqueTitle: 'HO XGS Firewall',
        plaqueSub: 'Core Gateway · ISFW · VPN',
        badge: 'HO CORE GATEWAY · ISFW',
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
        deviceType: 'Tường lửa Trung tâm HO (XGS Gateway, SD-WAN Hub, VPN/ZTNA & ISFW)',
        deploymentLocation:
          'Tại trung tâm Head Office: vừa lọc WAN, vừa làm SD-WAN Hub, VPN/ZTNA và ISFW bảo vệ Server.',
        role:
          'Kiểm tra DPI/TLS 1.3 tốc độ cao, chạy Active Threat Response và điều phối Heartbeat™ toàn HO.',
        protectsOrMonitors:
          'Chặn tấn công WAN, lọc luồng Branch SD-WAN / Remote và phân đoạn Đông–Tây bảo vệ HO Server Zone.',
        summary:
          'Chốt chặn trung tâm Head Office: hợp nhất Gateway biên, SD-WAN Hub, VPN/ZTNA và ISFW.',
        shortDescription:
          'Chốt chặn trung tâm Head Office: hợp nhất Gateway biên, SD-WAN Hub, VPN/ZTNA và ISFW.',
        specs: {
          architecture: 'XGS Dual-Processor Xstream Flow Processor (DPI & TLS 1.3)',
          synchronizedSecurity: 'Security Heartbeat™ + Synchronized Application Control',
          automatedDefense: 'SD-WAN Hub + VPN/ZTNA Termination + Active Threat Response + ISFW',
          platforms: 'XGS Hardware Appliance / HA Cluster / Virtual & Cloud'
        },
        connectedComponents: [
          {
            nodeId: 'branch-firewall',
            linkType: 'Xstream SD-WAN Hub',
            direction: 'Branch Firewall ↔ HO XGS Firewall',
            description:
              'Tiếp nhận đường hầm SD-WAN từ chi nhánh và từ chối phiên từ thiết bị Heartbeat™ Đỏ.'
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
            linkType: 'VPN / ZTNA + Heartbeat™',
            direction: 'Remote Users → HO XGS Firewall',
            description:
              'Kiểm tra danh tính và sức khỏe thiết bị từ xa trước khi cho vào ứng dụng HO.'
          },
          {
            nodeId: 'ho-users',
            linkType: 'HO User Heartbeat™',
            direction: 'HO XGS Firewall ↔ HO Users',
            description:
              'Giám sát trạng thái máy trạm HO và giới hạn kết nối khi phát hiện bất thường.'
          },
          {
            nodeId: 'ho-servers',
            linkType: 'ISFW & Server Heartbeat™',
            direction: 'HO XGS Firewall ↔ HO Server Zone',
            description:
              'Phân đoạn bảo vệ vùng máy chủ cốt lõi, chặn truy cập trái phép từ mọi phân mạng.'
          }
        ],
        highlights: [
          'Xstream DPI & TLS 1.3: Kiểm tra gói tin sâu tốc độ cao không nghẽn SD-WAN/VPN.',
          'Chốt chặn HO Server Zone: Bảo vệ máy chủ lõi trước luồng WAN, Branch, Remote và HO Users.',
          'Đồng bộ Sophos Fusion: Quản lý cấu hình và log bảo mật tập trung.'
        ],
        benefits: [
          'Hợp nhất Gateway biên, SD-WAN Hub và ISFW trên một nền tảng hiệu năng cao.',
          'Loại bỏ điểm mù giữa chi nhánh/từ xa và dữ liệu lõi trong Data Center.'
        ],
        useCases: [
          'Gateway chính tại trụ sở kết nối đa chi nhánh SD-WAN và nhân sự hybrid.',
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
        x: 644,
        y: 780,
        svgPos: [644, 780],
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
          'Các phòng ban tại Head Office, chạy Same Single Agent (Endpoint + EDR).',
        role:
          'Chống ransomware (CryptoGuard), exploit, phishing và truy vết RCA, Live Discover/Response.',
        protectsOrMonitors:
          'Gửi Heartbeat™ liên tục tới HO Firewall; khi nhiễm mã độc sẽ tự chặn di chuyển ngang sang Servers.',
        summary:
          'Máy trạm HO bảo vệ bởi Single Agent (Endpoint + EDR) gắn Heartbeat™ chặn lây lan sang Servers.',
        shortDescription:
          'Máy trạm HO bảo vệ bởi Single Agent (Endpoint + EDR) gắn Heartbeat™ chặn lây lan sang Servers.',
        specs: {
          platforms: 'Windows, macOS, Linux (User-based licensing)',
          sameSingleAgent: 'Endpoint (CryptoGuard, Deep Learning AI, Web/USB) + EDR (RCA & AI)',
          lateralGuard: 'Heartbeat™ phối hợp HO Firewall chặn di chuyển ngang sang Servers',
          huntingTools: 'Live Discover (OSQuery) & Live Response CLI từ Sophos Fusion'
        },
        connectedComponents: [
          {
            nodeId: 'ho-firewall',
            linkType: 'Security Heartbeat™',
            direction: 'HO Users ↔ HO XGS Firewall',
            description:
              'Đồng bộ trạng thái Xanh/Vàng/Đỏ để điều tiết quyền truy cập mạng.'
          },
          {
            nodeId: 'ho-servers',
            linkType: 'Kiểm soát Di chuyển Ngang',
            direction: 'HO Users ✕→ HO Server Zone',
            description:
              'Chặn kỹ thuật tấn công SMB/RDP/PsExec từ máy trạm người dùng sang máy chủ.'
          }
        ],
        highlights: [
          'Cấp phép theo User: Bảo vệ linh hoạt máy bàn và laptop nhân viên tại HO.',
          'Adaptive Attack Protection: Tự động siết chính sách khi phát hiện thao tác tấn công thủ công.',
          'Same Single Agent: Nâng cấp từ Endpoint lên EDR không cần cài lại phần mềm.'
        ],
        benefits: [
          'Khôi phục ransomware trong vài giây nhờ CryptoGuard rollback.',
          'Ngăn máy trạm văn phòng thành bàn đạp tấn công vào máy chủ lõi.'
        ],
        useCases: [
          'Bảo vệ toàn bộ nhân sự HO trước phishing và mã độc không tập tin.',
          'Truy vấn kiểm toán phần mềm/lỗ hổng hàng loạt qua Live Discover.'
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
        x: 976,
        y: 780,
        svgPos: [976, 780],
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
          'Vùng Máy chủ cốt lõi tại Head Office (ERP, AD, File Server, DB) phục vụ cả HO, Branch & WFH.',
        role:
          'Bảo vệ bằng Server Lockdown (whitelist ứng dụng), Remote CryptoGuard, FIM và EDR.',
        protectsOrMonitors:
          'Đặt sau HO XGS Firewall & Heartbeat™: kể cả khi Branch báo ĐỎ, HO Server Zone vẫn an toàn.',
        summary:
          'Vùng máy chủ lõi HO bảo vệ đa tầng bởi Server Lockdown, Remote CryptoGuard, FIM & ISFW.',
        shortDescription:
          'Vùng máy chủ lõi HO bảo vệ đa tầng bởi Server Lockdown, Remote CryptoGuard, FIM & ISFW.',
        specs: {
          platforms: 'Windows Server & Linux Server (Server-based licensing)',
          serverHardening: 'Server Lockdown (Whitelist ứng dụng), Remote CryptoGuard & FIM',
          investigation: 'EDR Root Cause Analysis, Live Discover & Live Response',
          lateralGuard: 'ISFW + Heartbeat™ chặn truy cập bất thường từ HO/Branch/Remote'
        },
        connectedComponents: [
          {
            nodeId: 'ho-firewall',
            linkType: 'ISFW & Heartbeat™',
            direction: 'HO XGS Firewall ↔ HO Server Zone',
            description:
              'Bảo vệ vùng máy chủ bằng phân đoạn Đông–Tây và trạng thái Heartbeat™.'
          },
          {
            nodeId: 'ho-users',
            linkType: 'Ranh giới Chống Di chuyển Ngang',
            direction: 'HO Users ✕→ HO Server Zone',
            description:
              'Khóa luồng tấn công từ máy trạm bằng Server Lockdown và chính sách Firewall.'
          }
        ],
        highlights: [
          'Server Lockdown: Chỉ cho phép ứng dụng đã duyệt chạy, vô hiệu hóa công cụ lạ.',
          'Remote CryptoGuard: Bảo vệ file share SMB trước lệnh mã hóa từ máy trạm hoặc chi nhánh.',
          'File Integrity Monitoring: Cảnh báo tức thời mọi thay đổi trái phép trên tệp hệ thống.'
        ],
        benefits: [
          'Đảm bảo vận hành liên tục cho ứng dụng lõi phục vụ toàn doanh nghiệp.',
          'Trong kịch bản Branch báo Đỏ, HO Server Zone luôn giữ trạng thái An Toàn.'
        ],
        useCases: [
          'Máy chủ ERP, Database, Domain Controller tập trung tại Head Office.',
          'Phục vụ chi nhánh không có Server cục bộ truy cập qua Xstream SD-WAN.'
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
        x: 1340,
        y: 380,
        svgPos: [1340, 380],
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
          'Giảm bề mặt phơi nhiễm trước các chiến dịch ransomware tự động.',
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
        x: 1340,
        y: 764,
        svgPos: [1340, 764],
        name: 'Remote Users (WFH)',
        label: 'Remote Users (WFH)',
        shortLabel: 'Remote Users',
        sublabel: 'Endpoint/EDR · VPN/ZTNA',
        plaqueTitle: 'Remote Users (WFH)',
        plaqueSub: 'Endpoint/EDR · VPN/ZTNA',
        badge: 'WFH / DI ĐỘNG · VPN & ZTNA',
        accentColor: '#7C3AED',
        blockColor: '#EDE9FE',
        coverageZoneIds: ['zone-remote', 'zone-ho', 'zone-fusion'],
        relatedNodeIds: ['sophos-fusion', 'ho-firewall'],
        relatedConnectionIds: ['conn-fusion-remote', 'conn-remote-ho'],
        deviceType: 'Nhân sự Làm việc Từ xa (WFH — Endpoint/EDR + VPN/ZTNA)',
        deploymentLocation:
          'Thiết bị WFH/di động quản trị trực tiếp từ Sophos Fusion, vào HO qua VPN/ZTNA.',
        role:
          'Bảo vệ Endpoint/EDR mọi lúc ngoài văn phòng; kiểm tra Device Health trước khi vào ứng dụng HO.',
        protectsOrMonitors:
          'Chống phishing/DNS độc hại, hỗ trợ Live Response không cần VPN và chặn vào HO nếu máy báo Đỏ.',
        summary:
          'Bảo vệ nhân sự WFH bằng Endpoint/EDR từ Sophos Fusion kết hợp truy cập VPN/ZTNA.',
        shortDescription:
          'Bảo vệ nhân sự WFH bằng Endpoint/EDR từ Sophos Fusion kết hợp truy cập VPN/ZTNA.',
        specs: {
          platforms: 'Windows & macOS Laptops (Remote / WFH / Hybrid Users)',
          sameSingleAgent: 'Endpoint (CryptoGuard, Web/DNS) + EDR (RCA & Live Response không cần VPN)',
          syncSecurity: 'VPN / Sophos ZTNA kiểm tra danh tính & trạng thái sức khỏe thiết bị',
          controlPlane: 'Quản trị & cập nhật chính sách trực tiếp từ Sophos Fusion'
        },
        connectedComponents: [
          {
            nodeId: 'ho-firewall',
            linkType: 'VPN / ZTNA + Heartbeat™',
            direction: 'Remote Users → HO XGS Firewall',
            description:
              'Kết nối mã hóa về trụ sở kèm kiểm tra sức khỏe Endpoint trước khi vào HO Servers.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Cloud EDR & ZTNA Policy',
            direction: 'Sophos Fusion ↔ Remote Users',
            description:
              'Nhận chính sách, chạy Live Discover và xử lý sự cố từ xa qua Live Response.'
          }
        ],
        highlights: [
          'Bảo vệ ngoài văn phòng: CryptoGuard, AI và lọc web/DNS hoạt động ngay cả khi tắt VPN.',
          'Sophos Workspace Protection: ZTNA & Protected Browser thay thế VPN nặng nề cho hybrid.',
          'Kiểm tra sức khỏe thiết bị: Không để laptop nhiễm mã độc từ Wi-Fi công cộng lây về HO.'
        ],
        benefits: [
          'Truy cập từ xa mượt mà theo chuẩn Zero Trust (đúng người, thiết bị sạch, đúng ứng dụng).',
          'Đội IT xử lý sự cố từ xa ngay trên Sophos Fusion.'
        ],
        useCases: [
          'Nhân sự WFH, sales di động hoặc chuyên gia truy cập ứng dụng nội bộ HO.',
          'Kiểm soát thiết bị BYOD / nhà thầu qua Protected Browser & ZTNA.'
        ],
        recommendedBundle: 'Sophos Endpoint / EDR + Sophos Workspace Protection (ZTNA)',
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
        minBadgeWidth: 204,
        label: 'Cloud Policy & EDR Telemetry (Sophos Fusion ↔ Branch Users)',
        midpointLabel: 'Cloud Policy & EDR Telemetry',
        tag: 'Cloud Policy & EDR Telemetry',
        tagPos: [236, 92],
        waypoints: [
          [716, 92],
          [24, 92],
          [24, 780],
          [173, 780]
        ],
        svgPoints: [
          [716, 92],
          [24, 92],
          [24, 780],
          [173, 780]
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
        tagPos: [250, 294],
        waypoints: [
          [758, 181],
          [758, 206],
          [250, 206],
          [250, 384]
        ],
        svgPoints: [
          [758, 181],
          [758, 206],
          [250, 206],
          [250, 384]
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
        tagPos: [810, 294],
        waypoints: [
          [810, 181],
          [810, 375]
        ],
        svgPoints: [
          [810, 181],
          [810, 375]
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
        minBadgeWidth: 178,
        label: 'Cloud EDR & ZTNA Policy (Sophos Fusion ↔ Remote Users)',
        midpointLabel: 'Cloud EDR & ZTNA Policy',
        tag: 'Cloud EDR & ZTNA Policy',
        tagPos: [1340, 92],
        waypoints: [
          [864, 92],
          [1554, 92],
          [1554, 764],
          [1414, 764]
        ],
        svgPoints: [
          [864, 92],
          [1554, 92],
          [1554, 764],
          [1414, 764]
        ]
      },
      {
        id: 'conn-branch-hb',
        from: 'branch-users',
        to: 'branch-firewall',
        kind: 'heartbeat',
        type: 'heartbeat',
        bidirectional: true,
        minBadgeWidth: 272,
        flow: 'heartbeat',
        layers: ['firewall', 'endpoint'],
        label: 'Security Heartbeat™ Chi nhánh (Branch Users ↔ Branch Firewall)',
        midpointLabel: 'Security Heartbeat™ (Xanh · Healthy)',
        tag: 'Security Heartbeat™ (Xanh · Healthy)',
        tagPos: [250, 626],
        waypoints: [
          [250, 729],
          [250, 523]
        ],
        svgPoints: [
          [250, 729],
          [250, 523]
        ]
      },
      {
        id: 'conn-sdwan-tunnel',
        from: 'branch-firewall',
        to: 'ho-firewall',
        kind: 'sdwan',
        type: 'sdwan',
        bidirectional: true,
        minBadgeWidth: 268,
        flow: 'sdwan',
        layers: ['firewall'],
        label: 'Xstream SD-WAN Tunnel (Branch Office Không Server ↔ Head Office)',
        midpointLabel: 'Xstream SD-WAN · Branch ↔ HO',
        tag: 'Xstream SD-WAN · Branch ↔ HO',
        tagPos: [525, 398],
        blockPos: [525, 434],
        waypoints: [
          [316, 434],
          [720, 434]
        ],
        svgPoints: [
          [316, 434],
          [720, 434]
        ]
      },
      {
        id: 'conn-wan-ho',
        from: 'wan-threats',
        to: 'ho-firewall',
        kind: 'primary',
        type: 'primary',
        flow: 'perimeter',
        layers: ['firewall'],
        minBadgeWidth: 200,
        label: 'Kiểm tra Lưu lượng WAN & Chặn Mối đe dọa (Internet → HO Firewall)',
        midpointLabel: 'WAN DPI & Threat Protection',
        tag: 'WAN DPI & Threat Protection',
        tagPos: [1014, 384],
        waypoints: [
          [1264, 380],
          [1146, 380],
          [1146, 422],
          [900, 422]
        ],
        svgPoints: [
          [1264, 380],
          [1146, 380],
          [1146, 422],
          [900, 422]
        ]
      },
      {
        id: 'conn-remote-ho',
        from: 'remote-users',
        to: 'ho-firewall',
        kind: 'ztna',
        type: 'ztna',
        flow: 'remote',
        layers: ['remote', 'firewall'],
        minBadgeWidth: 182,
        label: 'VPN / ZTNA Mã hóa + Heartbeat™ (Remote Users → HO Firewall)',
        midpointLabel: 'VPN / ZTNA + Heartbeat™',
        tag: 'VPN / ZTNA + Heartbeat™',
        tagPos: [1254, 580],
        waypoints: [
          [1266, 764],
          [1146, 764],
          [1146, 450],
          [900, 450]
        ],
        svgPoints: [
          [1266, 764],
          [1146, 764],
          [1146, 450],
          [900, 450]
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
        minBadgeWidth: 168,
        label: 'Security Heartbeat™ HO Users (HO Firewall ↔ HO Users)',
        midpointLabel: 'Heartbeat™ · HO Users',
        tag: 'Heartbeat™ · HO Users',
        tagPos: [644, 656],
        waypoints: [
          [782, 523],
          [782, 594],
          [644, 594],
          [644, 727]
        ],
        svgPoints: [
          [782, 523],
          [782, 594],
          [644, 594],
          [644, 727]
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
        minBadgeWidth: 178,
        label: 'Security Heartbeat™ & ISFW HO Servers (HO Firewall ↔ HO Server Zone)',
        midpointLabel: 'Heartbeat™ · HO Servers',
        tag: 'Heartbeat™ · HO Servers',
        tagPos: [976, 656],
        waypoints: [
          [838, 523],
          [838, 594],
          [976, 594],
          [976, 722]
        ],
        svgPoints: [
          [838, 523],
          [838, 594],
          [976, 594],
          [976, 722]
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
        minBadgeWidth: 176,
        label: 'Bảo vệ Di chuyển Ngang L2 & ISFW (HO Users ↔ HO Server Zone)',
        midpointLabel: 'Bảo vệ Ngang L2 (Sẵn sàng)',
        tag: 'Bảo vệ Ngang L2 (Sẵn sàng)',
        tagPos: [810, 718],
        blockPos: [808, 780],
        waypoints: [
          [726, 780],
          [890, 780]
        ],
        svgPoints: [
          [726, 780],
          [890, 780]
        ]
      }
    ],

    flows: [
      {
        id: 'flow-fusion-branch-ep',
        label: 'Sophos Fusion ↔ Branch Users (Cloud Policy & EDR Telemetry)',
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
        label: 'Sophos Fusion ↔ Remote Users (Cloud EDR & ZTNA Policy)',
        kind: 'normal',
        color: '#4F46E5',
        connectionIds: ['conn-fusion-remote'],
        packetCount: 2,
        speed: 0.21
      },
      {
        id: 'flow-branch-hb',
        label: 'Security Heartbeat™ Chi nhánh (Branch Users ↔ Branch Firewall)',
        kind: 'normal',
        color: '#059669',
        connectionIds: ['conn-branch-hb'],
        packetCount: 2,
        speed: 0.28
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
        label: 'Remote Users → HO XGS Firewall (VPN / ZTNA + Heartbeat™)',
        kind: 'normal',
        color: '#7C3AED',
        connectionIds: ['conn-remote-ho'],
        packetCount: 2,
        speed: 0.24
      },
      {
        id: 'flow-ho-user-hb',
        label: 'HO XGS Firewall ↔ HO Users (Security Heartbeat™)',
        kind: 'normal',
        color: '#059669',
        connectionIds: ['conn-ho-user-hb'],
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
        label: 'Bảo vệ Di chuyển Ngang L2 & ISFW (HO Users ↔ HO Server Zone)',
        kind: 'normal',
        color: '#0F766E',
        connectionIds: ['conn-ho-lateral-guard'],
        excludeInSimStates: ['red', 'red-ho'],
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
        viLabel: 'Trung tâm Quản trị Sophos Fusion',
        position: [18, 15, 13],
        target: [0, 0, -4],
        zoom: 1.4,
        viewBox: [220, 0, 1140, 560]
      },
      {
        id: 'branch-sdwan',
        label: 'Branch + SD-WAN',
        viLabel: 'Chi nhánh (Không Server) & SD-WAN',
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
        label: 'Remote & WAN',
        viLabel: 'Nhân sự Từ xa (WFH) & Mối đe dọa WAN',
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
      'Kiến trúc Multi-Site trên Sophos Fusion: HO (Firewall Gateway, Users, Servers), Branch không có Server kết nối Xstream SD-WAN, Remote WFH (VPN/ZTNA) & Security Heartbeat™.',
    legacyGlobalKey: 'SECOPS_3D',
    topology: topology
  });
})(window.SP);
