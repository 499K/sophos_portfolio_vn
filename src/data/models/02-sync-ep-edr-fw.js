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
      'Quản trị đồng bộ từ Sophos Fusion cho Trụ sở chính (HO), Chi nhánh không có Server cục bộ và Nhân sự làm việc từ xa (WFH).',
    columns: [
      'Phân vùng / Site',
      'Sophos Endpoint & EDR (Same Single Agent)',
      'Sophos Firewall · SD-WAN · Heartbeat™'
    ],
    rows: [
      {
        pillar: 'Head Office Users',
        user:
          'Deep Learning AI, CryptoGuard rollback tệp mã hóa, Exploit Prevention, kiểm soát Web/USB/App & Adaptive Attack Protection trên Windows/macOS; điều tra RCA & Live Discover.',
        server:
          'Giao tiếp Security Heartbeat™ (Xanh/Vàng/Đỏ) trực tiếp với HO XGS Firewall; tự động chặn truy cập mạng và ngăn di chuyển ngang sang HO Server Zone.'
      },
      {
        pillar: 'Head Office Servers',
        user:
          'Server Lockdown (whitelist ứng dụng sản xuất), Remote CryptoGuard, File Integrity Monitoring (FIM), ngăn leo thang đặc quyền & truy vết EDR trên Windows/Linux Server.',
        server:
          'Được bảo vệ hai tầng sau HO Firewall (ISFW & Heartbeat™); chỉ cho phép lưu lượng hợp lệ từ HO Users hoặc qua Xstream SD-WAN từ Branch Office.'
      },
      {
        pillar: 'Branch Office (Không có Server)',
        user:
          'Chi nhánh không đặt máy chủ tại chỗ: triển khai Endpoint + EDR gọn nhẹ cho toàn bộ người dùng chi nhánh, tự động ngăn ransomware và thu thập telemetry về Sophos Fusion.',
        server:
          'Branch Firewall thiết lập Xstream SD-WAN bảo mật về HO để truy cập ứng dụng HO Servers; khi Branch User báo Đỏ, Branch Firewall cô lập cục bộ và chặn lây lan qua SD-WAN sang HO.'
      },
      {
        pillar: 'Remote Users (WFH / Di động)',
        user:
          'Laptop ngoài văn phòng duy trì Same Single Agent (Endpoint + EDR) liên thông trực tiếp đám mây Sophos Fusion; xử lý sự cố từ xa qua Live Response không cần VPN.',
        server:
          'Kết nối về HO XGS Firewall qua VPN hoặc Sophos ZTNA có kiểm tra trạng thái sức khỏe thiết bị (Heartbeat™), cấp quyền tối thiểu theo từng ứng dụng.'
      }
    ]
  };

  var HEARTBEAT_SCENARIOS = {
    green: {
      id: 'green',
      badge: 'XANH · HEALTHY',
      title: 'Trạng thái Bình thường — Multi-Site Thông suốt & An toàn',
      statusSummary:
        'Toàn bộ người dùng tại HO, Chi nhánh (không có Server cục bộ) và Remote Users đang ở trạng thái Security Heartbeat™ Xanh; luồng công việc từ Branch đi qua Xstream SD-WAN tới HO Servers thông suốt dưới sự giám sát của Sophos Fusion.',
      pillText: 'Security Heartbeat™ (Xanh · Healthy)',
      sdwanPillText: 'Xstream SD-WAN · Branch ↔ HO',
      hoServerPillText: 'Heartbeat™ · HO Servers',
      actions: [
        {
          component: 'Sophos Fusion',
          text: 'Hiển thị tập trung sức khỏe 100% Firewall (HO + Branch) và toàn bộ Endpoint/EDR (HO Users, HO Servers, Branch Users, Remote Users) trên một màn hình duy nhất.'
        },
        {
          component: 'Branch Office (Không Server)',
          text: 'Branch Users gửi Heartbeat™ Xanh về Branch Firewall để mở tuyến Xstream SD-WAN truy cập tài nguyên tại HO Server Zone.'
        },
        {
          component: 'Head Office (HO)',
          text: 'HO XGS Firewall kiểm tra lưu lượng WAN, VPN/ZTNA và điều phối Heartbeat™ cho cả HO Users lẫn HO Servers được khóa chặt bằng Server Lockdown.'
        },
        {
          component: 'Remote Users (WFH)',
          text: 'Thiết bị làm việc từ xa duy trì kết nối VPN/ZTNA an toàn về HO và đồng bộ chính sách Endpoint/EDR trực tiếp từ Sophos Fusion.'
        }
      ]
    },
    yellow: {
      id: 'yellow',
      badge: 'VÀNG · NGHI NGỜ EDR',
      title: 'Trạng thái Nghi ngờ — Cảnh báo EDR tại Chi nhánh & Giám sát SD-WAN',
      statusSummary:
        'Máy trạm tại Branch Office xuất hiện chuỗi tiến trình Living-off-the-Land bất thường (PowerShell/script lạ). Heartbeat™ chuyển VÀNG: đội IT điều tra Root Cause Analysis trên Sophos Fusion và siết kiểm soát đường hầm Xstream SD-WAN sang HO.',
      pillText: 'Security Heartbeat™: VÀNG (Điều tra EDR)',
      sdwanPillText: 'Xstream SD-WAN · Giám sát Chặt',
      hoServerPillText: 'Heartbeat™ · HO Servers',
      actions: [
        {
          component: 'Sophos Fusion',
          text: 'Đẩy cảnh báo EDR VÀNG từ Branch Users lên bảng điều khiển trung tâm, liên kết tức thời ngữ cảnh thiết bị với Branch Firewall và HO Firewall.'
        },
        {
          component: 'Sophos Endpoint',
          text: 'Kích hoạt Adaptive Attack Protection trên thiết bị nghi ngờ tại Branch, khóa thay đổi cấu hình Agent và siết kiểm soát thực thi.'
        },
        {
          component: 'Sophos EDR',
          text: 'Dựng cây Root Cause Analysis xác định nguồn gốc tiến trình và chạy Live Discover rà soát toàn bộ HO Users, HO Servers và Remote Users.'
        },
        {
          component: 'Sophos Firewall (Branch & HO)',
          text: 'Branch Firewall áp dụng chính sách cảnh giác với thiết bị VÀNG; đường hầm Xstream SD-WAN hạn chế truy cập nhạy cảm vào HO Server Zone trong khi chờ xử lý.'
        }
      ]
    },
    red: {
      id: 'red',
      badge: 'ĐỎ · CÔ LẬP TỰ ĐỘNG',
      title: 'Trạng thái Nguy hiểm — Cô lập Branch & Bảo vệ Trọn vẹn HO Server Zone',
      statusSummary:
        'Phát hiện mã hóa ransomware trên máy trạm Branch Office (máy trạm tại Branch chuyển ĐỎ). Branch Firewall lập tức cô lập thiết bị nhiễm và chặn đường truyền lây lan qua Xstream SD-WAN sang Head Office — giữ toàn bộ Head Office (HO Users & HO Servers) ở trạng thái An Toàn.',
      pillText: 'Heartbeat™: ĐỎ → Đã Cô lập Branch',
      sdwanPillText: 'SD-WAN: Chặn Di chuyển Ngang → HO',
      hoServerPillText: 'HO & Server Zone An Toàn',
      actions: [
        {
          component: 'Sophos Fusion',
          text: 'Ghi nhận trọn vẹn hồ sơ sự cố Đỏ hợp nhất telemetry EDR + Firewall (Branch & HO), đồng thời giữ kênh Live Response để kỹ sư IT xử lý tận gốc.'
        },
        {
          component: 'Sophos Endpoint (Branch)',
          text: 'CryptoGuard chặn tiến trình mã hóa trên máy trạm Branch, tự động rollback tệp sạch và đưa máy trạm vào chế độ tự cô lập mạng (Network Isolation).'
        },
        {
          component: 'Branch Firewall & SD-WAN',
          text: 'Branch Firewall nhận Heartbeat™ ĐỎ, cắt toàn bộ lưu lượng từ máy trạm Branch bị nhiễm và chặn triệt để kịch bản lây lan ngang qua Xstream SD-WAN về Head Office.'
        },
        {
          component: 'HO Firewall & HO Server Zone',
          text: 'HO XGS Firewall từ chối mọi phiên bất thường từ chi nhánh bị nhiễm; cụm HO Users và HO Servers tiếp tục vận hành an toàn không bị gián đoạn.'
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
        'Kiến trúc triển khai doanh nghiệp đa điểm quản trị tập trung trên Sophos Fusion (Single Pane of Glass): Trụ sở chính (HO) vận hành Firewall Gateway, HO Users và HO Server Zone; Chi nhánh (Branch Office không có Server cục bộ) kết nối Xstream SD-WAN an toàn về HO; Nhân sự từ xa (Remote/WFH) dùng Endpoint/EDR + VPN/ZTNA, liên thông hai chiều qua Security Heartbeat™ (Xanh / Vàng / Đỏ).',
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
        'Quản trị hợp nhất trên Sophos Fusion: Một bảng điều khiển đám mây duy nhất đồng bộ chính sách và telemetry EDR + Firewall cho cả Trụ sở chính (HO), các Chi nhánh (Branch) lẫn thiết bị làm việc từ xa (Remote Users).',
        'Chi nhánh tinh gọn Không có Server cục bộ: Chỉ cần Branch XGS Firewall + Endpoint/EDR cho nhân viên chi nhánh; toàn bộ truy cập dữ liệu về HO Server Zone đi qua đường hầm Xstream SD-WAN được kiểm soát sức khỏe thiết bị.',
        'Security Heartbeat™ cô lập tại chỗ & chặn lây lan qua SD-WAN: Khi máy trạm ở Branch chuyển ĐỎ, Branch Firewall cô lập thiết bị và khóa luồng di chuyển ngang qua SD-WAN — giữ trọn vẹn Head Office (HO Users & HO Servers) an toàn.'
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
          label: 'Chặn Di chuyển Ngang & Cô lập Tự động',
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
            'conn-ho-server-hb': {
              text: HEARTBEAT_SCENARIOS.yellow.hoServerPillText,
              stroke: '#059669',
              dot: '#059669',
              textFill: '#065F46',
              bgFill: '#FFFFFF'
            }
          },
          nodeStates: {
            'branch-users': 'warning'
          },
          zoneStates: {},
          highlightNodeIds: [
            'sophos-fusion',
            'branch-users',
            'branch-firewall',
            'ho-firewall'
          ],
          highlightConnIds: [
            'conn-branch-hb',
            'conn-sdwan-tunnel',
            'conn-fusion-branch-ep'
          ]
        },
        {
          id: 'red',
          tone: 'red',
          buttonLabel: '■ Đỏ: Cô lập Tự động',
          shortLabel: '■ Đỏ',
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
            'conn-ho-server-hb': {
              text: HEARTBEAT_SCENARIOS.red.hoServerPillText,
              stroke: '#059669',
              dot: '#059669',
              textFill: '#065F46',
              bgFill: '#ECFDF5'
            }
          },
          nodeStates: {
            'branch-users': 'compromised',
            'branch-firewall': 'protected',
            'ho-firewall': 'protected',
            'ho-users': 'protected',
            'ho-servers': 'protected'
          },
          zoneStates: {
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
            'conn-fusion-branch-fw',
            'conn-fusion-ho',
            'conn-ho-server-hb',
            'conn-ho-lateral-guard'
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
        deviceType: 'Bảng điều khiển Quản trị Đám mây Hợp nhất (Cloud Central Console — Single Pane of Glass)',
        deploymentLocation:
          'Vận hành SaaS Cloud-native tại đỉnh kiến trúc Multi-Site, quản trị tập trung toàn bộ Sophos Firewall (HO + Branch) và tất cả Endpoint/EDR Agent (HO Users, HO Servers, Branch Users, Remote Users).',
        role:
          'Phân phối chính sách nhất quán xuống đa chi nhánh không cần cấu hình rời rạc, tổng hợp telemetry EDR & Firewall theo thời gian thực, hỗ trợ điều tra Root Cause Analysis, Live Discover, Live Response và Sophos AI Assistant.',
        protectsOrMonitors:
          'Điều phối xuyên suốt từ Head Office đến Branch Office và Remote Users; thực thi Account Health Check phát hiện cấu hình sai lệch và giữ đồng bộ trạng thái Security Heartbeat™ toàn hệ thống.',
        summary:
          'Trung tâm chỉ huy đám mây (Single Pane of Glass) hợp nhất quản trị Firewall, Endpoint/EDR và Xstream SD-WAN cho toàn bộ doanh nghiệp đa chi nhánh.',
        shortDescription:
          'Trung tâm chỉ huy đám mây (Single Pane of Glass) hợp nhất quản trị Firewall, Endpoint/EDR và Xstream SD-WAN cho toàn bộ doanh nghiệp đa chi nhánh.',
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
              'Đồng bộ chính sách gateway, cấu hình SD-WAN/VPN/ZTNA, ISFW và nhận log cảnh báo Active Threat Response.'
          },
          {
            nodeId: 'branch-firewall',
            linkType: 'Zero-Touch SD-WAN & FW Policy',
            direction: 'Sophos Fusion ↔ Branch Firewall',
            description:
              'Triển khai Zero-Touch thiết bị XGS chi nhánh từ xa, giám sát trạng thái đường truyền SD-WAN và chính sách cô lập Heartbeat™.'
          },
          {
            nodeId: 'branch-users',
            linkType: 'Cloud EDR & Telemetry',
            direction: 'Sophos Fusion ↔ Branch Users',
            description:
              'Đẩy chính sách CryptoGuard/EDR xuống chi nhánh không có Server và cho phép chạy Live Response từ xa.'
          },
          {
            nodeId: 'remote-users',
            linkType: 'Cloud EDR & ZTNA Policy',
            direction: 'Sophos Fusion ↔ Remote Users',
            description:
              'Quản trị thiết bị nhân sự WFH mọi nơi qua Internet mà không phụ thuộc VPN doanh nghiệp.'
          }
        ],
        highlights: [
          'Quản trị trọn vẹn Head Office, nhiều Branch Office và nhân sự Remote trên một giao diện đám mây thống nhất.',
          'Triển khai Zero-Touch SD-WAN và kích hoạt tính năng EDR trên Same Single Agent chỉ bằng một thao tác cấp phép.',
          'Hỗ trợ Sophos AI Assistant tóm tắt sự cố đa điểm và Account Health Check phát hiện lệch chuẩn bảo mật.'
        ],
        benefits: [
          'Giảm mạnh thời gian vận hành IT khi không phải đăng nhập từng Firewall hay từng console Endpoint ở mỗi chi nhánh.',
          'Chuẩn hóa chính sách chống ransomware và quy tắc phản ứng đồng nhất từ trụ sở tới chi nhánh và nhân sự WFH.',
          'Sẵn sàng mở rộng lên Sophos XDR / MDR 24/7 mà không cần triển khai lại hạ tầng Agent.'
        ],
        useCases: [
          'Doanh nghiệp có trụ sở chính và nhiều chi nhánh/cửa hàng/nhà máy cần điều hành bảo mật tập trung.',
          'Đội IT tinh gọn cần một màn hình quản lý chung cả tường lửa biên, SD-WAN và Endpoint/EDR.'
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
        deviceType: 'Tường lửa Chi nhánh Sophos XGS Series (Branch Gateway & Xstream SD-WAN Peer)',
        deploymentLocation:
          'Triển khai tại biên mạng Chi nhánh (Branch Office — Không có Server cục bộ), đóng vai trò gateway Internet cục bộ và đầu cuối đường hầm Xstream SD-WAN về Head Office.',
        role:
          'Thiết lập kết nối SD-WAN đa đường truyền ổn định về HO Server Zone, kiểm tra lưu lượng nhánh và tiếp nhận tín hiệu Security Heartbeat™ từ toàn bộ Branch Users.',
        protectsOrMonitors:
          'Khi một máy trạm tại Branch báo Heartbeat™ ĐỎ, Branch Firewall lập tức cô lập thiết bị vi phạm ngay tại chi nhánh và khóa chặt đường truyền SD-WAN không cho mã độc di chuyển ngang sang Head Office.',
        summary:
          'Cổng bảo mật chi nhánh tinh gọn (khi chi nhánh không đặt Server tại chỗ): kết nối Xstream SD-WAN về HO và chặn lây lan tức thời theo Security Heartbeat™.',
        shortDescription:
          'Cổng bảo mật chi nhánh tinh gọn (khi chi nhánh không đặt Server tại chỗ): kết nối Xstream SD-WAN về HO và chặn lây lan tức thời theo Security Heartbeat™.',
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
              'Nhận trạng thái sức khỏe thiết bị theo thời gian thực để cho phép truy cập SD-WAN hoặc cô lập tức thời khi báo Đỏ.'
          },
          {
            nodeId: 'ho-firewall',
            linkType: 'Xstream SD-WAN Tunnel',
            direction: 'Branch Firewall ↔ HO XGS Firewall',
            description:
              'Đường hầm mã hóa đa đường truyền đưa nhân sự chi nhánh truy cập ứng dụng tại HO Server Zone.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Zero-Touch Management',
            direction: 'Sophos Fusion → Branch Firewall',
            description:
              'Đẩy cấu hình SD-WAN, rule bảo mật và cập nhật firmware tự động từ đám mây.'
          }
        ],
        highlights: [
          'Thiết kế tối ưu cho mô hình chi nhánh không có máy chủ tại chỗ: truy cập ứng dụng tập trung ở HO qua Xstream SD-WAN.',
          'Triển khai Zero-Touch chỉ cần cắm điện và kết nối mạng tại chi nhánh, cấu hình được đồng bộ sẵn từ Sophos Fusion.',
          'Ngăn chặn triệt để kịch bản ransomware từ một chi nhánh lan ngược qua đường hầm VPN/SD-WAN về trụ sở chính.'
        ],
        benefits: [
          'Loại bỏ nhu cầu cử kỹ sư IT trực tiếp tới chi nhánh khi cấu hình hoặc xử lý sự cố mạng.',
          'Đảm bảo băng thông ổn định nhờ định tuyến thông minh theo ứng dụng và tự động chuyển dự phòng multi-WAN.',
          'Cô lập sự cố ngay tại biên chi nhánh trước khi chạm tới tài sản lõi ở Head Office.'
        ],
        useCases: [
          'Chuỗi cửa hàng bán lẻ, phòng giao dịch, văn phòng đại diện hoặc chi nhánh vệ tinh không có Server cục bộ.',
          'Kết nối an toàn đa đường truyền WAN về trung tâm dữ liệu tại trụ sở chính.'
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
        deviceType: 'Thiết bị Người dùng Chi nhánh (Windows / macOS — Endpoint + EDR Single Agent)',
        deploymentLocation:
          'Văn phòng Chi nhánh không đặt máy chủ nội bộ; nhân sự làm việc hằng ngày kết nối tới HO Servers thông qua Branch Firewall & Xstream SD-WAN.',
        role:
          'Phòng thủ tuyến đầu chống ransomware (CryptoGuard rollback), khai thác lỗ hổng, phishing và USB lạ; đồng thời phát tín hiệu Security Heartbeat™ liên thông Branch Firewall.',
        protectsOrMonitors:
          'Khi phát hiện mã độc hoặc hành vi Living-off-the-Land, Endpoint/EDR lập tức tự động cô lập máy trạm, báo trạng thái ĐỎ cho Branch Firewall khóa lưu lượng SD-WAN và gửi cây Root Cause Analysis lên Sophos Fusion.',
        summary:
          'Máy trạm & laptop tại chi nhánh không có Server cục bộ — bảo vệ toàn diện bởi Same Single Agent (Endpoint + EDR) và tự động cô lập qua Heartbeat™.',
        shortDescription:
          'Máy trạm & laptop tại chi nhánh không có Server cục bộ — bảo vệ toàn diện bởi Same Single Agent (Endpoint + EDR) và tự động cô lập qua Heartbeat™.',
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
              'Trao đổi trạng thái sức khỏe thiết bị hai chiều để điều phối quyền đi qua đường hầm Xstream SD-WAN.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Cloud Policy & EDR Telemetry',
            direction: 'Sophos Fusion ↔ Branch Users',
            description:
              'Nhận chính sách tập trung từ đám mây và truyền dữ liệu điều tra sự cố phục vụ Live Discover / Live Response.'
          }
        ],
        highlights: [
          'Không cần đặt Server quản trị hay AV tại chi nhánh — mọi chính sách và cập nhật nhận trực tiếp từ Sophos Fusion.',
          'CryptoGuard tự động khôi phục các tệp tin bị mã hóa trái phép ngay trên máy trạm chi nhánh.',
          'Phối hợp tức thời với Branch Firewall để ngăn cuộc tấn công chi nhánh lan về dữ liệu lõi tại trụ sở chính.'
        ],
        benefits: [
          'Tiết kiệm chi phí hạ tầng máy chủ tại chi nhánh nhưng vẫn đạt chuẩn bảo mật tương đương trụ sở chính.',
          'IT tại HO có thể điều tra và xử lý sự cố máy trạm chi nhánh từ xa qua Live Response trong vài phút.'
        ],
        useCases: [
          'Máy tính nhân viên bán hàng, giao dịch viên, kế toán tại chi nhánh truy cập ERP/CRM ở trụ sở qua SD-WAN.',
          'Kịch bản demo Heartbeat™ Đỏ: lây nhiễm tại chi nhánh được khóa gọn tại chỗ, không chạm tới HO Server Zone.'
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
        deviceType: 'Tường lửa Trung tâm Head Office (Sophos XGS Series Gateway, SD-WAN Hub, VPN/ZTNA & ISFW)',
        deploymentLocation:
          'Trấn giữ tại trung tâm mạng Head Office (HO): vừa là Gateway biên chặn mối đe dọa Internet/WAN, vừa làm SD-WAN Hub tiếp nhận Chi nhánh, vừa chấm dứt VPN/ZTNA cho Remote Users và phân đoạn nội bộ (ISFW) bảo vệ HO Server Zone.',
        role:
          'Kiểm tra DPI/TLS 1.3 tốc độ cao nhờ Xstream Flow Processor, thực thi Active Threat Response theo Sophos X-Ops, và điều phối Security Heartbeat™ toàn diện cho HO Users, HO Servers và luồng từ Branch/Remote.',
        protectsOrMonitors:
          'Chặn tấn công WAN từ ngoài vào, lọc lưu lượng từ Branch SD-WAN và Remote VPN/ZTNA, đồng thời thực thi phân đoạn Đông–Tây giữa HO Users và HO Server Zone.',
        summary:
          'Trái tim bảo mật mạng tại Head Office: hợp nhất Perimeter Gateway, Xstream SD-WAN Hub, VPN/ZTNA Gateway và Internal Segmentation Firewall (ISFW).',
        shortDescription:
          'Trái tim bảo mật mạng tại Head Office: hợp nhất Perimeter Gateway, Xstream SD-WAN Hub, VPN/ZTNA Gateway và Internal Segmentation Firewall (ISFW).',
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
              'Tiếp nhận đường hầm SD-WAN từ các chi nhánh, kiểm tra và từ chối phiên từ thiết bị Heartbeat™ Đỏ.'
          },
          {
            nodeId: 'wan-threats',
            linkType: 'WAN Inspection & IPS',
            direction: 'Internet & Đe dọa → HO XGS Firewall',
            description:
              'Giải mã TLS 1.3, lọc IPS, Web/DNS Protection và Active Threat Response chặn IP/domain C2.'
          },
          {
            nodeId: 'remote-users',
            linkType: 'VPN / ZTNA + Heartbeat™',
            direction: 'Remote Users → HO XGS Firewall',
            description:
              'Xác thực danh tính và kiểm tra sức khỏe thiết bị từ xa trước khi cấp quyền vào ứng dụng HO.'
          },
          {
            nodeId: 'ho-users',
            linkType: 'HO User Heartbeat™',
            direction: 'HO XGS Firewall ↔ HO Users',
            description:
              'Giám sát trạng thái máy trạm tại trụ sở và tự động hạn chế kết nối khi phát hiện bất thường.'
          },
          {
            nodeId: 'ho-servers',
            linkType: 'ISFW & Server Heartbeat™',
            direction: 'HO XGS Firewall ↔ HO Server Zone',
            description:
              'Phân đoạn bảo vệ vùng máy chủ cốt lõi, ngăn truy cập trái phép từ bất kỳ phân mạng nào.'
          }
        ],
        highlights: [
          'Kiến trúc Dual-Processor Xstream tăng tốc kiểm tra gói tin sâu (DPI) và TLS 1.3 mà không làm nghẽn kết nối SD-WAN/VPN.',
          'Đóng vai trò chốt chặn cuối cùng bảo vệ HO Server Zone trước mọi luồng từ WAN, Remote Users, Branch SD-WAN và HO Users.',
          'Đồng bộ hoàn chỉnh cấu hình và log bảo mật lên Sophos Fusion.'
        ],
        benefits: [
          'Hợp nhất nhiều chức năng biên mạng, SD-WAN Hub và phân đoạn nội bộ vào một nền tảng hiệu năng cao.',
          'Loại bỏ điểm mù giữa kết nối chi nhánh/từ xa và dữ liệu lõi trong Data Center.'
        ],
        useCases: [
          'Làm Gateway chính tại trụ sở doanh nghiệp kết nối nhiều chi nhánh SD-WAN và lực lượng làm việc hybrid.',
          'Phân đoạn an toàn vùng người dùng văn phòng với cụm máy chủ ERP/CRM/Database trung tâm.'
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
        deviceType: 'Máy trạm & Laptop tại Trụ sở chính (Windows / macOS — Endpoint + EDR Single Agent)',
        deploymentLocation:
          'Vùng Người dùng tại Head Office (phòng ban nghiệp vụ, IT, tài chính, điều hành), vận hành Same Single Agent kết hợp Sophos Endpoint và Sophos EDR.',
        role:
          'Ngăn chặn ransomware (CryptoGuard), khai thác lỗ hổng, phishing và thiết bị USB trái phép; đồng thời cung cấp năng lực truy vết Root Cause Analysis, Live Discover & Live Response.',
        protectsOrMonitors:
          'Phát tín hiệu Security Heartbeat™ liên tục tới HO XGS Firewall; nếu một máy trạm HO nhiễm mã độc, kết nối sang HO Server Zone lập tức bị chặn đứng theo cơ chế kiểm soát di chuyển ngang.',
        summary:
          'Nhóm máy trạm tại Trụ sở chính được bảo vệ bằng Same Single Agent (Endpoint + EDR) và gắn chặt cơ chế Heartbeat™ ngăn lây lan sang HO Servers.',
        shortDescription:
          'Nhóm máy trạm tại Trụ sở chính được bảo vệ bằng Same Single Agent (Endpoint + EDR) và gắn chặt cơ chế Heartbeat™ ngăn lây lan sang HO Servers.',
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
              'Đồng bộ trạng thái Xanh/Vàng/Đỏ theo thời gian thực để điều tiết quyền truy cập mạng.'
          },
          {
            nodeId: 'ho-servers',
            linkType: 'Kiểm soát Di chuyển Ngang',
            direction: 'HO Users ✕→ HO Server Zone',
            description:
              'Ngăn chặn các kỹ thuật tấn công SMB/RDP/PsExec từ máy trạm người dùng sang máy chủ sản xuất.'
          }
        ],
        highlights: [
          'Cấp phép theo User bảo vệ linh hoạt máy tính để bàn và laptop của nhân viên tại HO.',
          'Adaptive Attack Protection tự động siết chặt quy tắc bảo vệ khi phát hiện kẻ tấn công thao tác thủ công.',
          'Nâng cấp từ Sophos Endpoint lên Sophos EDR không cần cài lại phần mềm.'
        ],
        benefits: [
          'Khắc phục sự cố ransomware trong vài giây nhờ CryptoGuard rollback tự động.',
          'Ngăn vùng người dùng trở thành bàn đạp tấn công vào máy chủ trọng yếu của doanh nghiệp.'
        ],
        useCases: [
          'Bảo vệ toàn bộ nhân sự văn phòng trụ sở chính trước phishing và mã độc không tập tin.',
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
        deviceType: 'Cụm Máy chủ Trung tâm tại Head Office (Windows Server / Linux / Virtualization)',
        deploymentLocation:
          'Vùng Máy chủ cốt lõi tại Head Office (ERP, Kế toán, Active Directory, File Server, Database), phục vụ cả HO Users, Branch Users (qua Xstream SD-WAN) và Remote Users (qua VPN/ZTNA).',
        role:
          'Khóa cứng môi trường thực thi với Server Lockdown (Application Whitelisting), chống mã hóa dữ liệu từ xa (Remote CryptoGuard), giám sát toàn vẹn tệp (FIM) và truy vết EDR chuyên sâu.',
        protectsOrMonitors:
          'Đặt sau chốt chặn HO XGS Firewall & Security Heartbeat™: trong kịch bản Branch Office bị tấn công (ĐỎ), HO Server Zone vẫn được giữ nguyên trạng thái an toàn và không bị gián đoạn hoạt động.',
        summary:
          'Vùng máy chủ trọng yếu của toàn doanh nghiệp tại HO — bảo vệ đa tầng bằng Server Lockdown, Remote CryptoGuard, FIM, EDR và phân đoạn ISFW từ HO Firewall.',
        shortDescription:
          'Vùng máy chủ trọng yếu của toàn doanh nghiệp tại HO — bảo vệ đa tầng bằng Server Lockdown, Remote CryptoGuard, FIM, EDR và phân đoạn ISFW từ HO Firewall.',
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
              'Bảo vệ vùng máy chủ bằng kiểm soát phân đoạn Đông–Tây và trạng thái Heartbeat™ theo thời gian thực.'
          },
          {
            nodeId: 'ho-users',
            linkType: 'Ranh giới Chống Di chuyển Ngang',
            direction: 'HO Users ✕→ HO Server Zone',
            description:
              'Khóa luồng tấn công từ máy trạm nội bộ bằng cả Server Lockdown lẫn chính sách tường lửa.'
          }
        ],
        highlights: [
          'Server Lockdown chỉ cho phép ứng dụng đã duyệt chạy trên máy chủ, vô hiệu hóa công cụ xâm nhập lạ.',
          'Remote CryptoGuard bảo vệ dữ liệu chia sẻ SMB ngay cả khi lệnh mã hóa phát đi từ máy trạm hoặc chi nhánh khác.',
          'File Integrity Monitoring (FIM) cảnh báo tức thời mọi thay đổi trái phép trên tệp hệ thống quan trọng.'
        ],
        benefits: [
          'Đảm bảo tính liên tục kinh doanh cho các ứng dụng lõi phục vụ cả trụ sở và toàn bộ chi nhánh.',
          'Trong kịch bản mô phỏng Heartbeat™ Đỏ tại Branch, HO Server Zone luôn giữ trạng thái An Toàn.'
        ],
        useCases: [
          'Máy chủ ERP, Database, Domain Controller và File Server đặt tập trung tại Head Office.',
          'Phục vụ người dùng chi nhánh không có Server cục bộ truy cập qua Xstream SD-WAN.'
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
        deviceType: 'Lưu lượng Internet & Mối đe dọa Bên ngoài (Ransomware, Botnet C2, Zero-Day, Phishing)',
        deploymentLocation:
          'Môi trường Internet công cộng ngoài biên mạng doanh nghiệp — nguồn phát sinh lưu lượng rà quét lỗ hổng, mã độc tải về, khai thác VPN và kênh điều khiển C2.',
        role:
          'Kiểm chứng khả năng phòng thủ đa lớp đồng bộ: lưu lượng vào/ra đều phải đi qua kiểm tra DPI/TLS 1.3 trên HO XGS Firewall và chịu giám sát hành vi trên Endpoint/EDR khi chạm thiết bị.',
        protectsOrMonitors:
          'Các cuộc tấn công biên và kết nối C2 bị HO XGS Firewall chặn đứng qua IPS, Zero-Day Protection và Active Threat Response từ Sophos X-Ops.',
        summary:
          'Nguồn phát sinh tấn công từ Internet (Ransomware, Botnet C2, Exploit) bị chặn đứng tại HO XGS Firewall và giám sát sâu bởi Endpoint/EDR.',
        shortDescription:
          'Nguồn phát sinh tấn công từ Internet (Ransomware, Botnet C2, Exploit) bị chặn đứng tại HO XGS Firewall và giám sát sâu bởi Endpoint/EDR.',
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
              'Lọc lưu lượng biên tốc độ cao, giải mã TLS 1.3 và tự động chặn IP/domain độc hại từ Sophos X-Ops.'
          }
        ],
        highlights: [
          'Ngăn chặn rà quét lỗ hổng biên, tấn công brute-force và kết nối ra máy chủ điều khiển C2.',
          'Tích hợp nguồn tin tình báo mối đe dọa Sophos X-Ops cập nhật tự động vào Active Threat Response.'
        ],
        benefits: [
          'Giảm thiểu đáng kể bề mặt phơi nhiễm trước các chiến dịch ransomware tự động từ Internet.',
          'Phối hợp tín hiệu biên mạng với Endpoint để xử lý cả mối đe dọa đi qua kênh email hoặc laptop từ xa.'
        ],
        useCases: [
          'Bảo vệ đường truyền Internet tốc độ cao tại Head Office có bật giải mã TLS 1.3.',
          'Ngăn thiết bị nội bộ gọi ra tên miền độc hại hoặc tải payload ransomware.'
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
        deviceType: 'Nhân sự Làm việc Từ xa & Di động (WFH Laptops — Endpoint/EDR + VPN/ZTNA)',
        deploymentLocation:
          'Thiết bị nhân sự di chuyển ngoài văn phòng (làm việc tại nhà WFH, Wi-Fi công cộng, công tác), kết nối quản trị trực tiếp lên Sophos Fusion và truy cập ứng dụng nội bộ qua HO XGS Firewall (VPN / ZTNA).',
        role:
          'Duy trì bảo vệ Endpoint/EDR liên tục dù không ở trong mạng công ty; kiểm tra trạng thái sức khỏe thiết bị (Device Health) trước khi cho phép truy cập ứng dụng tại Head Office qua VPN/ZTNA.',
        protectsOrMonitors:
          'Bảo vệ trước phishing, mã độc, DNS độc hại ngoài văn phòng; hỗ trợ kỹ sư IT chạy Live Discover & Live Response từ xa không cần người dùng bật VPN, và chặn truy cập về HO ngay nếu máy báo Heartbeat™ Đỏ.',
        summary:
          'Bảo vệ trọn vẹn nhân sự WFH & di động bằng Endpoint/EDR quản trị từ Sophos Fusion kết hợp truy cập có kiểm soát VPN/ZTNA về HO Firewall.',
        shortDescription:
          'Bảo vệ trọn vẹn nhân sự WFH & di động bằng Endpoint/EDR quản trị từ Sophos Fusion kết hợp truy cập có kiểm soát VPN/ZTNA về HO Firewall.',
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
              'Thiết lập kết nối mã hóa về trụ sở chính kèm kiểm tra điều kiện sức khỏe Endpoint trước khi vào HO Servers.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Cloud EDR & ZTNA Policy',
            direction: 'Sophos Fusion ↔ Remote Users',
            description:
              'Nhận chính sách bảo vệ, truy vấn Live Discover và xử lý sự cố từ xa qua Live Response mọi lúc.'
          }
        ],
        highlights: [
          'Nhân viên WFH vẫn được bảo vệ đầy đủ bởi CryptoGuard, Deep Learning AI và lọc web/DNS dù không bật VPN.',
          'Kết hợp Sophos Workspace Protection (ZTNA & Protected Browser) thay thế VPN truyền thống nặng nề cho nhân sự hybrid.',
          'Không để laptop mang mã độc từ Wi-Fi công cộng lây ngược về hệ thống máy chủ tại trụ sở.'
        ],
        benefits: [
          'Trải nghiệm truy cập từ xa mượt mà, an toàn theo nguyên tắc Zero Trust (đúng người, đúng thiết bị sạch, đúng ứng dụng).',
          'Đội IT xử lý sự cố thiết bị từ xa nhanh chóng ngay trên Sophos Fusion.'
        ],
        useCases: [
          'Nhân sự WFH, đội ngũ kinh doanh di chuyển thường xuyên hoặc chuyên gia truy cập ứng dụng nội bộ HO.',
          'Kiểm soát thiết bị BYOD / nhà thầu thông qua Sophos Protected Browser & ZTNA.'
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
        kind: 'response',
        type: 'response',
        bidirectional: true,
        flow: 'response',
        layers: ['endpoint', 'servers', 'firewall'],
        minBadgeWidth: 152,
        label: 'Chặn Di chuyển Ngang & Kiểm soát Truy cập (HO Users ↔ HO Server Zone)',
        midpointLabel: 'Chặn Di chuyển Ngang',
        tag: 'Chặn Di chuyển Ngang',
        tagPos: [810, 718],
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
        label: 'Chặn Di chuyển Ngang (HO Users ✕→ HO Server Zone)',
        kind: 'normal',
        color: '#DC2626',
        connectionIds: ['conn-ho-lateral-guard'],
        packetCount: 2,
        speed: 0.30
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
