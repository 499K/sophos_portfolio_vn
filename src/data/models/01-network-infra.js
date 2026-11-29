window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — Mô hình 1: Hạ tầng Bảo mật Mạng Doanh nghiệp (Phase 1 + Phase 2 Slots)
 * Declarative topology registered into SP.ModelRegistry (legacy global: SP.NETWORK_3D).
 */
(function (SP) {
  'use strict';

  var topology = {
    meta: {
      id: 'network',
      tabId: 'network3d',
      tabTitle: 'Mô hình Triển khai',
      title: 'Mô hình Triển khai Hạ tầng Bảo mật Mạng',
      eyebrow: 'KIẾN TRÚC SOPHOS FUSION · PHASE 1',
      inspectorTitle: 'Kiến trúc Bảo mật Mạng Doanh nghiệp',
      solutionsHud: 'Firewall · SD-WAN · ZTNA · Switch · AP6 · NDR',
      stageViewBox: '0 0 1580 1005',
      badge: 'SOPHOS FUSION ARCHITECTURE',
      quickStepsTitle: '3 Điểm Cốt Lõi Khi Trình Bày',
      quickListTitle: 'Thành phần Mạng & Bảo mật Phase 1',
      phase2Title: 'Lộ trình mở rộng Phase 2+ (Kiến trúc mô-đun)',
      subtitle:
        'Kiến trúc mạng doanh nghiệp 4 tầng quản trị tập trung trên Sophos Fusion.',
      summaryBullets: [
        'Biên mạng & DMZ: Sophos Firewall (Inline) lọc WAN, WAF & Email MTA.',
        'Chi nhánh & Từ xa: Xstream SD-WAN (Dual-ISP), Remote VPN & Zero Trust ZTNA.',
        'Data Center: Internal Firewall (ISFW) phân đoạn lưu lượng nội bộ (East–West), chặn lây lan ngang.',
        'LAN, Wi-Fi & IoT/OT: Switch, AP6 và Sophos NDR giám sát thụ động qua SPAN (0 độ trễ).'
      ],
      quickComponentOrder: [
        'firewall',
        'internal-firewall',
        'sdwan-branches',
        'ztna-access',
        'remote-vpn',
        'ndr',
        'iot-ot-devices',
        'legacy-systems',
        'dmz-web-server',
        'dmz-email-server',
        'core-switch',
        'access-switch',
        'wireless-ap'
      ],
      quickSteps: [
        'Vị trí đặt: Firewall biên lọc WAN/DMZ; Internal FW đặt trước Data Center; NDR gắn SPAN cạnh Core Switch.',
        'Luồng kết nối: Chi nhánh chạy SD-WAN, từ xa dùng VPN/ZTNA; Core Switch mirror lưu lượng SPAN 1 chiều sang NDR.',
        'Phạm vi bảo vệ: Firewall & ISFW kiểm soát chủ động biên (North–South) và nội bộ (East–West); NDR giám sát thụ động IoT/OT & Legacy.'
      ],
      trafficLegend: {
        normalLabel: 'Lưu lượng mạng chính (Inline / ISFW / SD-WAN / VPN / ZTNA / LAN / Wi-Fi)',
        mirroredLabel: 'Lưu lượng sao chép SPAN / Port Mirror → NDR (Thụ động)'
      }
    },

    layers: [
      {
        id: 'firewall',
        label: 'Firewall',
        viLabel: 'Sophos Firewall (Biên mạng & Nội bộ ISFW)',
        color: '#005BC8',
        defaultVisible: true,
        productId: 'sophos-firewall'
      },
      {
        id: 'remote',
        label: 'SD-WAN / ZTNA',
        viLabel: 'SD-WAN Chi nhánh, Remote VPN & ZTNA',
        color: '#7C3AED',
        defaultVisible: true,
        productId: 'sophos-workspace-protection'
      },
      {
        id: 'ndr',
        label: 'NDR',
        viLabel: 'Sophos NDR (Giám sát SPAN)',
        color: '#D97706',
        defaultVisible: true,
        productId: 'sophos-ndr'
      },
      {
        id: 'switch',
        label: 'Switch',
        viLabel: 'Core & Access Switch',
        color: '#2563EB',
        defaultVisible: true,
        productId: 'sophos-switch'
      },
      {
        id: 'wireless',
        label: 'Wireless',
        viLabel: 'Wireless AP (Wi-Fi 6/6E)',
        color: '#059669',
        defaultVisible: true,
        productId: 'sophos-wireless'
      },
      {
        id: 'endpoints',
        label: 'Servers/Users',
        viLabel: 'Servers, DMZ, IoT/OT/Legacy & Users',
        color: '#475569',
        defaultVisible: true,
        productId: null
      }
    ],

    futureExpansionLayers: [
      {
        id: 'endpoint-security',
        label: 'Endpoint Protection',
        viSummary:
          'Triển khai agent Sophos Endpoint trên máy trạm và laptop để ngăn ransomware (CryptoGuard), chặn khai thác lỗ hổng và gửi tín hiệu Security Heartbeat về Firewall/Switch.',
        productId: 'sophos-endpoint',
        attachToNodeIds: ['wired-users', 'wireless-clients', 'remote-vpn', 'ztna-access'],
        deploymentPattern: 'Endpoint Agent + Security Heartbeat™',
        phase: 2
      },
      {
        id: 'server-security',
        label: 'Server Protection',
        viSummary:
          'Bảo vệ máy chủ vật lý, máy ảo và workload trong Data Center & vùng DMZ bằng Sophos Endpoint cho Server kết hợp khóa ứng dụng (Server Lockdown) và chống mã hóa.',
        productId: 'sophos-endpoint',
        attachToNodeIds: ['server-zone', 'dmz-web-server', 'dmz-email-server'],
        deploymentPattern: 'Server Workload Agent + Server Lockdown',
        phase: 2
      },
      {
        id: 'ztna',
        label: 'ZTNA & Workspace',
        viSummary:
          'Thay thế VPN truy cập từ xa bằng Sophos Workspace Protection (ZTNA + Protected Browser), cấp quyền theo danh tính và trạng thái bảo mật thiết bị (Device Health) khi truy cập Server Zone.',
        productId: 'sophos-workspace-protection',
        attachToNodeIds: ['ztna-access', 'remote-vpn', 'dmz-web-server', 'server-zone'],
        deploymentPattern: 'Zero Trust Access Gateway & Protected Browser',
        phase: 2
      },
      {
        id: 'email-security',
        label: 'Sophos Email',
        viSummary:
          'Triển khai Sophos Email qua Gateway (MX) hoặc API (Microsoft 365 / Google Workspace) nhằm chặn phishing, giả mạo BEC, lừa đảo mã QR (Quishing) và tự động thu hồi email độc hại.',
        productId: 'sophos-email',
        attachToNodeIds: ['internet-cloud', 'dmz-email-server', 'wired-users'],
        deploymentPattern: 'Cloud SaaS (API Mode / MX Gateway)',
        phase: 2
      },
      {
        id: 'xdr-mdr',
        label: 'XDR / MDR 24/7',
        viSummary:
          'Hợp nhất telemetry từ Firewall (biên & nội bộ ISFW), Sophos NDR, Switch và Endpoint vào Unified Context Lake (500+ tích hợp) để đội SecOps hoặc dịch vụ Sophos MDR giám sát và ứng phó sự cố 24/7.',
        productId: 'sophos-mdr',
        attachToNodeIds: ['firewall', 'internal-firewall', 'ndr', 'core-switch', 'iot-ot-devices', 'legacy-systems'],
        deploymentPattern: 'Cloud SecOps & 24/7 Managed Detection and Response',
        phase: 2
      },
      {
        id: 'siem',
        label: 'Next-Gen SIEM',
        viSummary:
          'Mở rộng lưu trữ log dài hạn (13 tháng tiêu chuẩn, tùy chọn 3–10 năm) và chuẩn hóa log đa nguồn trên Unified Context Lake phục vụ kiểm toán ISO 27001 / PCI-DSS.',
        productId: 'sophos-next-gen-siem',
        attachToNodeIds: ['firewall', 'internal-firewall', 'ndr', 'core-switch', 'server-zone', 'legacy-systems'],
        deploymentPattern: 'Unified Context Lake Cloud Log Retention',
        phase: 2
      }
    ],

    inspectorWidgets: [
      {
        type: 'comparison-matrix',
        title: 'Tóm tắt 4 Tầng Bảo vệ Hạ tầng Mạng',
        subtitle: 'Bảo vệ chủ động (Inline) kết hợp giám sát thụ động (SPAN)',
        columns: ['Tầng', 'Giải pháp', 'Giá trị chính'],
        rows: [
          {
            cells: [
              'Biên mạng & DMZ',
              'Firewall (XGS)',
              'Lọc TLS 1.3/IPS; WAF cho Web & MTA cho Email.'
            ]
          },
          {
            cells: [
              'Chi nhánh & Remote',
              'SD-WAN · VPN · ZTNA',
              'Dual-ISP theo SLA; truy cập Zero Trust theo thiết bị.'
            ]
          },
          {
            cells: [
              'Data Center',
              'Internal FW (ISFW)',
              'Phân đoạn nội bộ East–West (FastPath), chặn lây lan ngang.'
            ]
          },
          {
            cells: [
              'LAN · Wi-Fi · IoT',
              'Switch · AP6 · NDR',
              'Tách VLAN/SSID; NDR giám sát SPAN (0 độ trễ, không cài agent).'
            ]
          }
        ]
      }
    ],

    zones: [
      {
        id: 'zone-dmz',
        label: 'DMZ ZONE (PUBLIC SERVICES)',
        badge: 'DMZ ZONE',
        rightBadge: 'WAF & EMAIL',
        tagLabel: 'DỊCH VỤ CÔNG KHAI · CÔ LẬP BIÊN MẠNG',
        headerPos: 'top',
        center: [-6.2, 0, -4.8],
        size: [8.4, 4.0],
        svgRect: [36, 24, 344, 412, 24],
        accentBg: '#EFF6FF',
        color: '#EFF6FF',
        borderColor: '#0284C7',
        badgeColor: '#0284C7',
        rightBadgeColor: '#0369A1'
      },
      {
        id: 'zone-wan',
        label: 'INTERNET / CLOUD',
        badge: 'WAN / CLOUD',
        rightBadge: 'EXTERNAL',
        tagLabel: 'INTERNET & KẾT NỐI NGOÀI BIÊN',
        headerPos: 'top',
        center: [0, 0, -9.6],
        size: [6.4, 3.8],
        svgRect: [606, 24, 368, 182, 24],
        accentBg: '#EFF6FF',
        color: '#EFF6FF',
        borderColor: '#3B82F6',
        badgeColor: '#2563EB',
        rightBadgeColor: '#3B82F6'
      },
      {
        id: 'zone-sdwan',
        label: 'SD-WAN BRANCHES (MULTI-SITE)',
        badge: 'SD-WAN BRANCHES',
        rightBadge: 'DUAL-ISP',
        tagLabel: 'CHI NHÁNH ĐA ĐIỂM · OVERLAY',
        headerPos: 'top',
        center: [7.2, 0, -9.6],
        size: [7.6, 3.8],
        svgRect: [1180, 24, 364, 182, 24],
        accentBg: '#E0F2FE',
        color: '#E0F2FE',
        borderColor: '#0284C7',
        badgeColor: '#0284C7',
        rightBadgeColor: '#0369A1'
      },
      {
        id: 'zone-edge',
        label: 'NETWORK EDGE',
        badge: 'NETWORK EDGE',
        rightBadge: 'INLINE NGFW',
        tagLabel: 'BIÊN MẠNG · XGS',
        headerPos: 'top',
        center: [0, 0, -4.8],
        size: [6.8, 3.8],
        svgRect: [606, 242, 368, 194, 24],
        accentBg: '#EBF4FF',
        color: '#EBF4FF',
        borderColor: '#005BC8',
        badgeColor: '#005BC8',
        rightBadgeColor: '#1D4ED8'
      },
      {
        id: 'zone-hybrid',
        label: 'HYBRID & REMOTE ACCESS (VPN / ZTNA)',
        badge: 'REMOTE VPN & ZTNA',
        rightBadge: 'ZERO TRUST',
        tagLabel: 'TRUY CẬP TỪ XA · IPSEC/SSL & WORKSPACE',
        headerPos: 'bottom',
        center: [7.6, 0, -4.8],
        size: [8.8, 4.0],
        svgRect: [1108, 242, 436, 194, 24],
        accentBg: '#F5F3FF',
        color: '#F5F3FF',
        borderColor: '#7C3AED',
        badgeColor: '#7C3AED',
        rightBadgeColor: '#6D28D9'
      },
      {
        id: 'zone-dc',
        label: 'SERVER ZONE (DATA CENTER)',
        badge: 'DATA CENTER',
        tagLabel: 'MÁY CHỦ LÕI · APP & DB',
        headerPos: 'top',
        center: [-8.4, 0, 0.0],
        size: [6.0, 5.2],
        svgRect: [36, 462, 266, 208, 24],
        accentBg: '#EEF2FF',
        color: '#EEF2FF',
        borderColor: '#6366F1',
        badgeColor: '#4F46E5'
      },
      {
        id: 'zone-dc-fw',
        label: 'INTERNAL SEGMENTATION FIREWALL (ISFW)',
        badge: 'INTERNAL FW · ISFW',
        tagLabel: 'PHÂN ĐOẠN EAST–WEST DC',
        headerPos: 'top',
        center: [-4.2, 0, 0.0],
        size: [6.0, 4.2],
        svgRect: [340, 462, 270, 208, 24],
        accentBg: '#EBF4FF',
        color: '#EBF4FF',
        borderColor: '#005BC8',
        badgeColor: '#005BC8'
      },
      {
        id: 'zone-core',
        label: 'CORE NETWORK',
        badge: 'CORE L3',
        rightBadge: 'SPAN',
        tagLabel: 'TRỤC CHUYỂN MẠCH',
        headerPos: 'top',
        center: [0, 0, 0.0],
        size: [6.8, 4.2],
        svgRect: [648, 462, 284, 208, 24],
        accentBg: '#F1F5F9',
        color: '#F1F5F9',
        borderColor: '#475569',
        badgeColor: '#334155',
        rightBadgeColor: '#D97706'
      },
      {
        id: 'zone-ndr',
        label: 'OUT-OF-BAND NDR POD',
        badge: 'OUT-OF-BAND NDR',
        rightBadge: 'PASSIVE',
        tagLabel: 'GIÁM SÁT THỤ ĐỘNG · ZERO LATENCY',
        headerPos: 'top',
        center: [6.0, 0, 0.0],
        size: [6.4, 4.2],
        svgRect: [1196, 462, 348, 208, 24],
        accentBg: '#FFFBEB',
        color: '#FFFBEB',
        borderColor: '#D97706',
        badgeColor: '#B45309',
        rightBadgeColor: '#D97706'
      },
      {
        id: 'zone-office',
        label: 'OFFICE NETWORK (LAN)',
        badge: 'OFFICE WIRED LAN',
        rightBadge: 'ACCESS PoE+',
        tagLabel: 'MẠNG VĂN PHÒNG CÓ DÂY · PHÂN TÁCH VLAN',
        headerPos: 'bottom',
        center: [-3.6, 0, 7.2],
        size: [6.6, 8.8],
        svgRect: [36, 746, 484, 230, 24],
        accentBg: '#F8F6F0',
        color: '#F8F6F0',
        borderColor: '#8B7355',
        badgeColor: '#6B573F',
        rightBadgeColor: '#2563EB'
      },
      {
        id: 'zone-wireless',
        label: 'WIRELESS ZONE',
        badge: 'WIRELESS ZONE',
        rightBadge: 'WI-FI 6 / 6E',
        tagLabel: 'MẠNG KHÔNG DÂY · SOPHOS AP6 SERIES',
        headerPos: 'bottom',
        center: [3.2, 0, 7.2],
        size: [6.6, 8.8],
        svgRect: [548, 746, 484, 230, 24],
        accentBg: '#ECFDF5',
        color: '#ECFDF5',
        borderColor: '#059669',
        badgeColor: '#047857',
        rightBadgeColor: '#059669'
      },
      {
        id: 'zone-iot',
        label: 'IOT / OT & LEGACY ZONE (AGENTLESS)',
        badge: 'IOT / OT · LEGACY',
        rightBadge: 'NO AGENT · NDR',
        tagLabel: 'THIẾT BỊ KHÔNG CÀI AGENT · GIÁM SÁT SPAN',
        headerPos: 'bottom',
        center: [9.6, 0, 7.2],
        size: [8.8, 7.6],
        svgRect: [1060, 746, 484, 230, 24],
        accentBg: '#FFFBEB',
        color: '#FFFBEB',
        borderColor: '#D97706',
        badgeColor: '#B45309',
        rightBadgeColor: '#D97706'
      }
    ],

    nodes: [
      {
        id: 'internet-cloud',
        name: 'Internet / Cloud',
        shortLabel: 'Internet / Cloud',
        badge: 'EXTERNAL WAN',
        layerId: 'wan',
        zoneId: 'zone-wan',
        modelType: 'cloud',
        iconKey: 'cloud',
        productId: null,
        position: [0, 0, -9.6],
        svgPos: [790, 118],
        plaqueTitle: 'Internet / Cloud',
        plaqueSub: 'External WAN',
        accentColor: '#3B82F6',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.25, -1.95],
        blockColor: '#DCEAF9',
        coverageZoneIds: ['zone-wan'],
        deviceType: 'Kết nối Internet, Cloud & Chi nhánh (External WAN)',
        deploymentLocation:
          'Vùng WAN công cộng bên ngoài biên doanh nghiệp (ISP, SaaS, Public Cloud).',
        role:
          'Điểm giao lưu lượng biên (North–South) và bề mặt tiếp xúc đầu tiên với rà quét cổng, khai thác lỗ hổng, C2.',
        protectsOrMonitors:
          'Mọi lưu lượng WAN đi vào nội bộ đều phải qua chính sách lọc của Sophos Firewall tại biên.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'WAN Link (Inline)',
            direction: 'Hai chiều (North–South)',
            description:
              'Đường truyền WAN đi thẳng qua Firewall để lọc IPS, TLS 1.3 và Web/DNS.'
          },
          {
            nodeId: 'sdwan-branches',
            linkType: 'Xstream SD-WAN (Dual-ISP)',
            direction: 'Hai chiều Site-to-Site',
            description:
              'Kết nối đa đường truyền WAN từ Chi nhánh 1 & 2 về trụ sở chính.'
          }
        ],
        shortDescription:
          'Hạ tầng Internet, Cloud và kết nối liên chi nhánh bên ngoài biên bảo mật.',
        highlights: [
          'Kênh kết nối WAN: Đưa lưu lượng SaaS, Web, VPN và SD-WAN qua điểm kiểm soát biên.',
          'Bề mặt đe dọa ngoài: Nguồn quét lỗ hổng, phishing và kênh điều khiển C2.',
          'Mở rộng Phase 2: Sẵn sàng bổ sung Sophos Email và ZTNA / Workspace Protection.'
        ],
        extensionSlots: ['ztna', 'email-security']
      },
      {
        id: 'sdwan-branches',
        name: 'SD-WAN Branches',
        shortLabel: 'SD-WAN Branches',
        badge: 'MULTI-SITE SD-WAN',
        layerId: 'remote',
        zoneId: 'zone-sdwan',
        modelType: 'sdwan-branches',
        iconKey: 'sdwan',
        productId: 'sophos-firewall',
        position: [7.2, 0, -9.6],
        svgPos: [1362, 118],
        plaqueTitle: 'SD-WAN Branches',
        plaqueSub: 'Branch 1 & 2 · Dual-ISP',
        accentColor: '#0284C7',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.25, -1.95],
        blockColor: '#BAE6FD',
        coverageZoneIds: ['zone-sdwan', 'zone-wan', 'zone-edge', 'zone-core'],
        relatedNodeIds: ['internet-cloud', 'firewall', 'core-switch'],
        relatedConnectionIds: ['conn-wan-fw', 'conn-fw-core'],
        deviceType: 'Chi nhánh Đa điểm Kết nối Xstream SD-WAN (Branch 1 & 2)',
        deploymentLocation:
          'Chi nhánh 1 & 2 chạy Dual-ISP (Fiber + 4G/5G hoặc MPLS) nối về Firewall trụ sở.',
        role:
          'Đo độ trễ/packet-loss theo SLA để điều hướng ERP, VoIP qua đường truyền tối ưu nhất.',
        protectsOrMonitors:
          'Điều phối tập trung (Zero-Touch SD-WAN) trên Sophos Fusion với chính sách đồng bộ từ HQ.',
        connectedComponents: [
          {
            nodeId: 'internet-cloud',
            linkType: 'Xstream SD-WAN (Dual-ISP)',
            direction: 'Hai chiều Site-to-Site',
            description:
              'Chạy đồng thời nhiều đường WAN, tự động failover theo SLA khi suy giảm chất lượng.'
          },
          {
            nodeId: 'firewall',
            linkType: 'RED / IPsec Tunnel → HQ Firewall',
            direction: 'Hai chiều (Branch ↔ HQ)',
            description:
              'Đường hầm mã hóa Site-to-Site áp dụng IPS, Web/DNS và Heartbeat tại Firewall HQ.'
          },
          {
            nodeId: 'core-switch',
            linkType: 'Routing tới Tài nguyên Trụ sở',
            direction: 'Hai chiều (qua HQ Firewall)',
            description:
              'Lưu lượng chi nhánh sau kiểm tra được định tuyến tới Server Zone trụ sở.'
          }
        ],
        shortDescription:
          'Kết nối đa chi nhánh Dual-ISP bằng Xstream SD-WAN đồng bộ trên Sophos Fusion.',
        highlights: [
          'Zero-Touch Orchestration: Triển khai nhanh Branch 1 & 2 qua Sophos Fusion.',
          'Định tuyến SLA thông minh: Tự chuyển luồng ERP, thoại khi một đường ISP gián đoạn.',
          'Bảo mật đường hầm RED/IPsec: Kiểm tra gói tin đồng nhất tại Firewall trụ sở.'
        ],
        extensionSlots: ['xdr-mdr', 'siem']
      },
      {
        id: 'firewall',
        name: 'Sophos Firewall',
        shortLabel: 'Firewall',
        badge: 'INLINE EDGE',
        layerId: 'firewall',
        zoneId: 'zone-edge',
        modelType: 'firewall',
        iconKey: 'firewall',
        productId: 'sophos-firewall',
        position: [0, 0, -4.8],
        svgPos: [790, 344],
        plaqueTitle: 'Sophos Firewall',
        plaqueSub: 'XGS Series · Inline NGFW',
        accentColor: '#005BC8',
        renderLabelOnBlock: true,
        labelOffset: [0, 1.55, 0],
        blockColor: '#A9CBF4',
        coverageZoneIds: ['zone-edge', 'zone-dmz', 'zone-sdwan', 'zone-hybrid', 'zone-core', 'zone-dc-fw', 'zone-dc', 'zone-office', 'zone-wireless', 'zone-iot'],
        deviceType: 'Tường lửa Thế hệ mới NGFW (XGS Series / Virtual / Cloud)',
        deploymentLocation:
          'Triển khai inline tại biên mạng (Network Edge) giữa WAN, SD-WAN, VPN/ZTNA, DMZ và Core Switch.',
        role:
          'Lọc lưu lượng biên (North–South: TLS 1.3, IPS, Zero-Day), chạy WAF/MTA cho DMZ và làm Hub SD-WAN/VPN/ZTNA.',
        protectsOrMonitors:
          'Bảo vệ biên mạng, cô lập DMZ và điều phối Active Threat Response toàn hệ thống.',
        connectedComponents: [
          {
            nodeId: 'internet-cloud',
            linkType: 'WAN Link (Inline)',
            direction: 'Hai chiều (North–South)',
            description:
              'Kiểm tra toàn bộ gói tin ra/vào Internet, VPN và SD-WAN.'
          },
          {
            nodeId: 'core-switch',
            linkType: 'Inline Security Trunk',
            direction: 'Hai chiều (North–South)',
            description:
              'Chuyển lưu lượng sạch xuống Core Switch và phân tách chính sách VLAN.'
          },
          {
            nodeId: 'dmz-web-server',
            linkType: 'DMZ WAF / Reverse Proxy',
            direction: 'Hai chiều (HTTPS Inspection → DMZ)',
            description:
              'Bảo vệ Web/API trong DMZ bằng WAF, chặn SQLi, XSS và OWASP Top 10.'
          },
          {
            nodeId: 'dmz-email-server',
            linkType: 'DMZ Email Protection (MTA)',
            direction: 'Hai chiều (SMTP/TLS Relay → DMZ)',
            description:
              'Lọc spam, phishing và mã độc trước khi chuyển tiếp vào Email Server.'
          },
          {
            nodeId: 'sdwan-branches',
            linkType: 'Xstream SD-WAN Orchestration',
            direction: 'Hai chiều Site-to-Site (Branch 1 & 2)',
            description:
              'Điều phối đường hầm RED/IPsec và định tuyến SLA cho Chi nhánh 1 & 2.'
          },
          {
            nodeId: 'remote-vpn',
            linkType: 'Sophos Connect (IPsec / SSL VPN)',
            direction: 'Hai chiều (Remote Client → HQ)',
            description:
              'Tiếp nhận Remote VPN có xác thực MFA và kiểm soát ACL theo người dùng.'
          },
          {
            nodeId: 'ztna-access',
            linkType: 'Zero Trust App Micro-Tunnel (ZTNA)',
            direction: 'Theo ứng dụng (Identity + Device Health)',
            description:
              'Kết nối cấp ứng dụng không mở cổng WAN trực tiếp.'
          }
        ],
        shortDescription:
          'Tường lửa biên XGS Dual-Processor lọc DPI/TLS 1.3, bảo vệ DMZ và điều phối SD-WAN/VPN.',
        highlights: [
          'Xstream Flow Processor: Giải mã TLS 1.3 & DPI tốc độ cao không nghẽn băng thông.',
          'Hợp nhất SD-WAN & VPN: Điều phối Chi nhánh 1 & 2 và Sophos Connect IPsec/SSL + MFA.',
          'Bảo vệ DMZ & Active Defense: Tích hợp WAF, Email MTA và Security Heartbeat™.'
        ],
        extensionSlots: ['xdr-mdr', 'siem']
      },
      {
        id: 'remote-vpn',
        name: 'Remote VPN',
        shortLabel: 'Remote VPN',
        badge: 'IPSEC / SSL VPN',
        layerId: 'remote',
        zoneId: 'zone-hybrid',
        modelType: 'remote-vpn',
        iconKey: 'vpn-tunnel',
        productId: 'sophos-firewall',
        position: [5.4, 0, -4.8],
        svgPos: [1222, 294],
        plaqueTitle: 'Remote VPN',
        plaqueSub: 'Sophos Connect · IPsec/SSL',
        accentColor: '#2563EB',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.25, 1.95],
        blockColor: '#DBEAFE',
        coverageZoneIds: ['zone-hybrid', 'zone-edge', 'zone-core', 'zone-dc', 'zone-office'],
        relatedNodeIds: ['firewall', 'core-switch'],
        relatedConnectionIds: ['conn-fw-core'],
        deviceType: 'Kết nối Remote Access VPN (Sophos Connect)',
        deploymentLocation:
          'Laptop nhân sự di động & IT quản trị kết nối IPsec/SSL VPN về Sophos Firewall.',
        role:
          'Cấp quyền truy cập tầng mạng (L3) cho tác vụ quản trị và phần mềm phi-web.',
        protectsOrMonitors:
          'Kết thúc tại Firewall kèm xác thực MFA, giới hạn ACL theo IP/VLAN và giám sát qua NDR.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'IPsec / SSL VPN Tunnel',
            direction: 'Hai chiều (Remote Client → HQ)',
            description:
              'Đường hầm IPsec/SSL có MFA vào Firewall để lọc chính sách và IPS.'
          },
          {
            nodeId: 'core-switch',
            linkType: 'Truy cập VLAN Nội bộ có Kiểm soát',
            direction: 'Hai chiều (qua HQ Firewall)',
            description:
              'Định tuyến lưu lượng VPN hợp lệ qua Core Switch theo ACL quy định.'
          }
        ],
        shortDescription:
          'Remote Access VPN (Sophos Connect) linh hoạt cho quản trị và bước đệm lên ZTNA.',
        highlights: [
          'Sophos Connect miễn phí: Tự cấp hồ sơ kết nối kèm MFA tích hợp trên Windows/macOS.',
          'Hỗ trợ IPsec & SSL VPN: Vượt NAT linh hoạt qua Wi-Fi công cộng.',
          'Phân quyền theo nhóm: Tích hợp AD/Entra ID và sẵn sàng nâng cấp lên Sophos ZTNA.'
        ],
        extensionSlots: ['endpoint-security', 'ztna']
      },
      {
        id: 'ztna-access',
        name: 'Sophos ZTNA',
        shortLabel: 'Sophos ZTNA',
        badge: 'ZERO TRUST · WORKSPACE',
        layerId: 'remote',
        zoneId: 'zone-hybrid',
        modelType: 'ztna-access',
        iconKey: 'workspace-protection',
        productId: 'sophos-workspace-protection',
        position: [9.8, 0, -4.8],
        svgPos: [1438, 294],
        plaqueTitle: 'Sophos ZTNA',
        plaqueSub: 'Workspace Protection',
        accentColor: '#7C3AED',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.25, 1.95],
        blockColor: '#EDE9FE',
        coverageMode: 'ztna',
        coverageZoneIds: ['zone-hybrid', 'zone-dmz', 'zone-dc-fw', 'zone-dc'],
        relatedNodeIds: ['firewall', 'dmz-web-server', 'internal-firewall', 'server-zone'],
        relatedConnectionIds: ['conn-fw-web', 'conn-fw-core', 'conn-core-isfw', 'conn-isfw-server'],
        deviceType: 'Truy cập Ứng dụng Zero Trust (Sophos Workspace Protection · ZTNA)',
        deploymentLocation:
          'Nhân sự Hybrid, IT và nhà thầu/BYOD dùng ZTNA + Protected Browser trên Sophos Fusion.',
        role:
          'Thay thế VPN bằng kết nối mã hóa mTLS cấp ứng dụng (Web, SSH, RDP) theo danh tính & trạng thái thiết bị.',
        protectsOrMonitors:
          'Ẩn hoàn toàn port WAN, chặn lây lan ngang và bảo vệ phiên trình duyệt trước rò rỉ dữ liệu.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'Zero Trust App Micro-Tunnel (ZTNA)',
            direction: 'Theo từng Ứng dụng (Out-bound Broker)',
            description:
              'Xác thực danh tính và Device Health trước khi mở truy cập, không lộ port WAN.'
          },
          {
            nodeId: 'dmz-web-server',
            linkType: 'Truy cập Ứng dụng Web / Portal (App-Level)',
            direction: 'Chỉ cấp quyền đúng Ứng dụng Web',
            description:
              'Truy cập Web/Portal qua Protected Browser kèm kiểm soát tải file & watermark.'
          },
          {
            nodeId: 'server-zone',
            linkType: 'Truy cập ERP / SSH / RDP không mở LAN',
            direction: 'Micro-Segmentation tới Server Zone',
            description:
              'Chỉ cấp quyền đúng máy chủ ERP/SSH/RDP, tự cắt ngay nếu thiết bị báo Đỏ.'
          }
        ],
        shortDescription:
          'Bộ Sophos Workspace Protection (ZTNA, Protected Browser, DNS Protection) cho truy cập từ xa.',
        highlights: [
          'Identity + Device Health: Tích hợp Entra ID/Okta và cắt quyền ngay khi máy rủi ro.',
          'Truy cập cấp Ứng dụng: Không cấp LAN phẳng như VPN, ẩn IP/port khỏi Internet.',
          'Sophos Protected Browser & DNS: Bảo vệ BYOD/nhà thầu và lọc DNS over HTTPS mọi nơi.'
        ],
        extensionSlots: ['endpoint-security', 'ztna']
      },
      {
        id: 'dmz-web-server',
        name: 'DMZ Web Server',
        shortLabel: 'Web Server',
        badge: 'WAF PROTECTED',
        layerId: 'endpoints',
        zoneId: 'zone-dmz',
        modelType: 'web-server',
        iconKey: 'web-server',
        productId: 'sophos-firewall',
        position: [-8.0, 0, -4.8],
        svgPos: [208, 134],
        plaqueTitle: 'Web Server',
        plaqueSub: 'DMZ · WAF Protected',
        accentColor: '#0284C7',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.25, 1.95],
        blockColor: '#BAE6FD',
        coverageZoneIds: ['zone-dmz'],
        deviceType: 'Máy chủ Web / Portal / API Công khai trong DMZ',
        deploymentLocation:
          'Phân vùng DMZ cô lập hoàn toàn với mạng lõi, nối trực tiếp cổng DMZ của Sophos Firewall.',
        role:
          'Vận hành website, Portal và API công khai sau lớp Webserver Protection (WAF / Reverse Proxy).',
        protectsOrMonitors:
          'Firewall giải mã HTTPS và lọc tấn công ứng dụng Web (WAF), chặn kết nối thẳng từ DMZ vào Server Zone.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'DMZ WAF / Reverse Proxy',
            direction: 'Hai chiều (HTTPS Inspection → DMZ)',
            description:
              'Lọc lưu lượng Web/API qua WAF trên Firewall, chặn SQLi, XSS và OWASP Top 10.'
          }
        ],
        shortDescription:
          'Máy chủ Web trong vùng đệm DMZ được bảo vệ tầng ứng dụng bởi WAF trên Sophos Firewall.',
        highlights: [
          'Reverse Proxy & TLS Offload: Ẩn cấu trúc máy chủ thật và kiểm tra chứng chỉ tại Firewall.',
          'Webserver Protection (WAF): Chặn SQL Injection, XSS, CSRF và lỗ hổng OWASP Top 10.',
          'Cô lập vùng DMZ: Tách biệt Server Zone; sẵn sàng mở rộng Server Protection & SIEM.'
        ],
        extensionSlots: ['server-security', 'siem']
      },
      {
        id: 'dmz-email-server',
        name: 'DMZ Email Server',
        shortLabel: 'Email Server',
        badge: 'EMAIL PROTECTION',
        layerId: 'endpoints',
        zoneId: 'zone-dmz',
        modelType: 'email-server',
        iconKey: 'email',
        productId: 'sophos-firewall',
        position: [-4.6, 0, -4.8],
        svgPos: [208, 344],
        plaqueTitle: 'Email Server',
        plaqueSub: 'DMZ · Email Protection',
        accentColor: '#2563EB',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.25, 1.95],
        blockColor: '#C7D2FE',
        coverageZoneIds: ['zone-dmz'],
        deviceType: 'Máy chủ Email Doanh nghiệp trong Vùng DMZ (SMTP / Mail Relay)',
        deploymentLocation:
          'Vùng DMZ cô lập, nhận/gửi email qua cổng SMTP/MTA trên Sophos Firewall.',
        role:
          'Vận hành Mail Server tại chỗ, mọi luồng SMTP đều đi qua module Email Protection tại Firewall.',
        protectsOrMonitors:
          'Lọc spam, phishing, quét mã độc đính kèm (MTA) tại biên và sẵn sàng bổ sung Sophos Email.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'DMZ Email Protection (MTA)',
            direction: 'Hai chiều (SMTP/TLS Relay → DMZ)',
            description:
              'Quét Anti-Spam, Anti-Phishing, Dual-AV và mã hóa TLS trước khi vào Mail Server.'
          }
        ],
        shortDescription:
          'Mail Server đặt trong DMZ, lọc SMTP tại Firewall và sẵn sàng nâng cấp Sophos Email.',
        highlights: [
          'Email Protection (MTA): Chặn spam, liên kết phishing và mã độc đính kèm ngay tại biên.',
          'Mã hóa TLS & SPX: Bảo vệ dữ liệu email gửi ra, ngăn rò rỉ thông tin nhạy cảm.',
          'Mở rộng Phase 2: Tích hợp Sophos Email chống BEC, lừa đảo mã QR (Quishing) và thu hồi email độc hại.'
        ],
        extensionSlots: ['email-security', 'server-security']
      },
      {
        id: 'core-switch',
        name: 'Core Switch',
        shortLabel: 'Core Switch',
        badge: 'CORE L3 + SPAN',
        layerId: 'switch',
        zoneId: 'zone-core',
        modelType: 'core-switch',
        iconKey: 'switch',
        productId: 'sophos-switch',
        position: [0, 0, 0.0],
        svgPos: [790, 580],
        plaqueTitle: 'Core Switch',
        plaqueSub: 'Sophos L3 · Cổng SPAN',
        accentColor: '#2563EB',
        renderLabelOnBlock: true,
        labelOffset: [0, 1.55, 0],
        blockColor: '#C5D1F7',
        coverageZoneIds: ['zone-core'],
        deviceType: 'Thiết bị Chuyển mạch Lõi Layer 3 (Core Switch + Cổng SPAN/Mirror)',
        deploymentLocation:
          'Trung tâm Core Network, nối Firewall biên, Internal FW (ISFW), Access/Wi-Fi và NDR.',
        role:
          'Định tuyến VLAN tốc độ cao và mirror toàn bộ lưu lượng nội bộ qua SPAN sang Sophos NDR.',
        protectsOrMonitors:
          'Điều phối trục lưu lượng lõi và cung cấp tầm nhìn lưu lượng nội bộ (East–West, 0 độ trễ) cho Sophos NDR.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'Inline Security Trunk',
            direction: 'Hai chiều (North–South)',
            description: 'Uplink lên Firewall biên để ra Internet và áp dụng chính sách liên vùng.'
          },
          {
            nodeId: 'ndr',
            linkType: 'SPAN / Port Mirror (Thụ động)',
            direction: 'Một chiều (Read-Only → NDR)',
            description:
              'Sao chép lưu lượng nội bộ sang Sophos NDR với zero latency, không cản đường truyền.'
          },
          {
            nodeId: 'internal-firewall',
            linkType: 'East-West Trunk → Internal FW',
            direction: 'Hai chiều (Core → ISFW → DC)',
            description: 'Đẩy lưu lượng vào Server Zone qua ISFW để kiểm tra phân đoạn nội bộ (East–West).'
          },
          {
            nodeId: 'access-switch',
            linkType: 'LAN Distribution',
            direction: 'Hai chiều (Office LAN)',
            description: 'Phân phối kết nối VLAN xuống tầng Access Switch văn phòng.'
          },
          {
            nodeId: 'wireless-ap',
            linkType: 'PoE+ Trunk',
            direction: 'Hai chiều + Cấp nguồn PoE+',
            description: 'Cấp đường truyền dữ liệu và kết nối mạng cho cụm Wireless AP.'
          },
          {
            nodeId: 'iot-ot-devices',
            linkType: 'OT / IoT Isolated VLAN',
            direction: 'Hai chiều + Mirror SPAN → NDR',
            description:
              'Tách VLAN riêng cho IoT/OT và sao chép lưu lượng qua SPAN sang Sophos NDR.'
          },
          {
            nodeId: 'legacy-systems',
            linkType: 'Legacy & OT VLAN',
            direction: 'Hai chiều + Mirror SPAN → NDR',
            description:
              'Tách VLAN máy chủ Legacy không cài agent và mirror lưu lượng SPAN sang Sophos NDR.'
          }
        ],
        shortDescription:
          'Trục chuyển mạch trung tâm nối Firewall, ISFW, Access/Wi-Fi và cấp SPAN cho NDR.',
        highlights: [
          'Trục xương sống L3: Kết nối Firewall biên, Internal FW, Access Switch và AP6.',
          'SPAN / Port Mirror: Sao chép một chiều (Read-Only) toàn bộ lưu lượng nội bộ (East–West) sang NDR.',
          'Quản trị hợp nhất: Cấu hình VLAN, QoS và đồng bộ trên Sophos Fusion.'
        ],
        extensionSlots: ['xdr-mdr', 'siem']
      },
      {
        id: 'internal-firewall',
        name: 'Sophos Firewall (Internal)',
        shortLabel: 'Internal Firewall',
        badge: 'INTERNAL NGFW · ISFW',
        layerId: 'firewall',
        zoneId: 'zone-dc-fw',
        modelType: 'internal-firewall',
        iconKey: 'firewall',
        productId: 'sophos-firewall',
        position: [-4.2, 0, 0.0],
        svgPos: [475, 580],
        plaqueTitle: 'Sophos Firewall',
        plaqueSub: 'Internal · DC Segmentation',
        accentColor: '#005BC8',
        renderLabelOnBlock: true,
        labelOffset: [0, 1.55, 0],
        blockColor: '#A9CBF4',
        coverageZoneIds: ['zone-dc-fw', 'zone-dc', 'zone-core', 'zone-ndr'],
        relatedNodeIds: ['core-switch', 'server-zone', 'ndr'],
        relatedConnectionIds: ['conn-core-isfw', 'conn-isfw-server', 'conn-core-ndr'],
        deviceType: 'Tường lửa Phân đoạn Nội bộ (ISFW · XGS Series)',
        deploymentLocation:
          'Đặt inline giữa Core Switch và Server Zone (Data Center) để bảo vệ vùng máy chủ lõi.',
        role:
          'Vi-phân đoạn lưu lượng nội bộ (East–West: IPS, App Control, FastPath) chặn lây lan ngang vào App & DB.',
        protectsOrMonitors:
          'Kiểm soát SMB/RDP/SSH/SQL vào Server Zone và tự cô lập phiên từ máy báo Heartbeat Đỏ.',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'East-West Trunk → Internal FW',
            direction: 'Hai chiều (Core → ISFW)',
            description:
              'Nhận lưu lượng từ LAN, Wi-Fi, VPN/ZTNA qua Core Switch để kiểm tra phân đoạn.'
          },
          {
            nodeId: 'server-zone',
            linkType: 'Protected DC Trunk (ISFW)',
            direction: 'Hai chiều (ISFW → Data Center)',
            description:
              'Chỉ cho phép kết nối sạch qua IPS, App Control và Heartbeat vào Server Zone.'
          },
          {
            nodeId: 'ndr',
            linkType: 'Phối hợp Giám sát & Phản ứng East–West',
            direction: 'Bổ trợ lẫn nhau (Inline ISFW + Passive SPAN NDR)',
            description:
              'Kết hợp chặn chủ động inline của ISFW với giám sát SPAN toàn mạng của NDR.'
          }
        ],
        shortDescription:
          'Internal Firewall (ISFW) phân đoạn lưu lượng nội bộ (East–West) trước Data Center bằng Xstream FastPath.',
        highlights: [
          'Vi-phân đoạn East–West: Kiểm soát chặt luồng SMB, RDP, SQL từ LAN/Wi-Fi vào Data Center.',
          'Xstream FastPath: Đảm bảo thông lượng 10G độ trễ thấp mà vẫn lọc sâu IPS & Zero-Day.',
          'Security Heartbeat™: Tự động cắt truy cập vào Server Zone khi máy trạm có dấu hiệu nhiễm.'
        ],
        extensionSlots: ['xdr-mdr', 'siem']
      },
      {
        id: 'ndr',
        name: 'Sophos NDR',
        shortLabel: 'Sophos NDR',
        badge: 'PASSIVE SPAN',
        layerId: 'ndr',
        zoneId: 'zone-ndr',
        modelType: 'ndr',
        iconKey: 'ndr',
        productId: 'sophos-ndr',
        position: [6.0, 0, 0.0],
        svgPos: [1370, 580],
        plaqueTitle: 'Sophos NDR',
        plaqueSub: 'Passive Sensor · SPAN',
        accentColor: '#D97706',
        renderLabelOnBlock: true,
        labelOffset: [0, 1.55, 0],
        blockColor: '#F6C38E',
        coverageMode: 'monitored',
        coverageZoneIds: ['zone-ndr', 'zone-core', 'zone-dc-fw', 'zone-dc', 'zone-office', 'zone-wireless', 'zone-iot'],
        relatedNodeIds: ['iot-ot-devices', 'legacy-systems'],
        relatedConnectionIds: ['conn-core-iot', 'conn-core-legacy'],
        deviceType: 'Cảm biến Phát hiện Mối đe dọa Mạng (Passive NDR Sensor)',
        deploymentLocation:
          'Cạnh Core Switch qua cổng SPAN/Port Mirror (cảm biến VM hoặc thiết bị chuyên dụng).',
        role:
          'Phân tích thụ động lưu lượng nội bộ (0 độ trễ), hoạt động độc lập trên Sophos Fusion.',
        protectsOrMonitors:
          'Giám sát lưu lượng nội bộ (East–West), phiên mã hóa TLS và thiết bị không cài agent (IoT/OT, Legacy).',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'SPAN / Port Mirror (Thụ động)',
            direction: 'Nhận bản sao một chiều từ Core Switch',
            description:
              'Phân tích bản sao gói tin một chiều mà không ảnh hưởng băng thông vận hành.'
          },
          {
            nodeId: 'iot-ot-devices',
            linkType: 'Giám sát thụ động qua SPAN (Agentless)',
            direction: 'Phân tích lưu lượng IoT / OT từ Core Switch',
            description:
              'Phát hiện botnet IoT, giao thức OT bất thường và C2 mã hóa không cần cài agent.'
          },
          {
            nodeId: 'legacy-systems',
            linkType: 'Giám sát thụ động qua SPAN (Agentless)',
            direction: 'Phân tích lưu lượng hệ thống Legacy từ Core Switch',
            description:
              'Bù đắp điểm mù cho máy chủ OS cũ không cài được Endpoint Agent.'
          }
        ],
        shortDescription:
          'Sophos NDR giám sát lưu lượng nội bộ (East–West) qua SPAN, vận hành độc lập hoặc kết nối XDR/MDR.',
        highlights: [
          'Out-of-band qua SPAN: Độ trễ bằng 0, hoàn toàn không ảnh hưởng hiệu năng đường truyền.',
          'Phân tích lưu lượng mã hóa & IoT/OT: Phát hiện lây lan ngang SMB/RDP, C2 qua TLS và botnet.',
          'Triển khai độc lập: Không cần XDR/MDR trước; phối hợp Firewall/Switch cô lập tự động.'
        ],
        extensionSlots: ['xdr-mdr', 'siem']
      },
      {
        id: 'server-zone',
        name: 'Server Zone',
        shortLabel: 'Server Zone',
        badge: 'DATA CENTER',
        layerId: 'endpoints',
        zoneId: 'zone-dc',
        modelType: 'server-rack',
        iconKey: 'server',
        productId: null,
        position: [-8.4, 0, 0.0],
        svgPos: [169, 580],
        plaqueTitle: 'Server Zone',
        plaqueSub: 'Data Center · App & DB',
        accentColor: '#6366F1',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.25, 2.25],
        blockColor: '#D5CAF2',
        coverageZoneIds: ['zone-dc'],
        deviceType: 'Cụm Máy chủ Trung tâm Dữ liệu & Ứng dụng (Data Center)',
        deploymentLocation:
          'Vùng Data Center tách biệt phía sau Sophos Firewall (Internal / ISFW).',
        role:
          'Chạy ERP, CRM, Active Directory và Database — mục tiêu trọng yếu của ransomware.',
        protectsOrMonitors:
          'Được bảo vệ inline bởi ISFW chống lây lan ngang và giám sát qua SPAN bởi Sophos NDR.',
        connectedComponents: [
          {
            nodeId: 'internal-firewall',
            linkType: 'Protected DC Trunk (ISFW)',
            direction: 'Hai chiều (ISFW → Data Center)',
            description:
              'Mọi kết nối vào máy chủ đều qua kiểm soát IPS, App Control và Heartbeat™ của ISFW.'
          }
        ],
        shortDescription:
          'Vùng máy chủ lõi được cách ly bởi ISFW và giám sát thụ động qua SPAN bởi Sophos NDR.',
        highlights: [
          'Tường lửa ISFW trước DC: Chỉ cho phép luồng sạch qua IPS, App Control và Heartbeat™.',
          'Giám sát hai tầng: ISFW lọc phiên SMB/RDP/DB inline, Sophos NDR theo dõi qua SPAN.',
          'Mở rộng Phase 2: Bổ sung Server Protection (Lockdown), ZTNA và lưu log Next-Gen SIEM.'
        ],
        extensionSlots: ['server-security', 'ztna', 'siem']
      },
      {
        id: 'access-switch',
        name: 'Access Switch',
        shortLabel: 'Access Switch',
        badge: 'ACCESS PoE+',
        layerId: 'switch',
        zoneId: 'zone-office',
        modelType: 'access-switch',
        iconKey: 'switch',
        productId: 'sophos-switch',
        position: [-3.6, 0, 4.8],
        svgPos: [158, 824],
        plaqueTitle: 'Sophos Switch',
        plaqueSub: 'Access LAN · PoE+',
        accentColor: '#2563EB',
        renderLabelOnBlock: true,
        labelOffset: [0, 1.45, 0],
        blockColor: '#C5D1F7',
        coverageZoneIds: ['zone-office'],
        deviceType: 'Switch Lớp Truy cập Quản lý Cloud (Sophos Switch)',
        deploymentLocation:
          'Tủ mạng văn phòng (Office LAN), nhận uplink từ Core Switch và cấp cổng PoE+.',
        role:
          'Tách VLAN phòng ban, xác thực 802.1X và tự động cách ly cổng LAN khi có rủi ro.',
        protectsOrMonitors:
          'Kiểm soát truy cập vật lý Layer 2, ngăn lây lan ngang trong dải mạng văn phòng.',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'LAN Distribution',
            direction: 'Hai chiều (Uplink)',
            description: 'Nhận đường phân phối từ Core Switch theo chính sách tách VLAN.'
          },
          {
            nodeId: 'wired-users',
            linkType: 'Access VLAN',
            direction: 'Hai chiều (User Endpoints)',
            description: 'Cấp kết nối mạng dây cho máy trạm nhân viên và thiết bị văn phòng.'
          }
        ],
        shortDescription:
          'Sophos Switch quản trị tập trung trên Sophos Fusion và cô lập đến từng cổng mạng.',
        highlights: [
          'Quản trị Cloud tập trung: Cấu hình VLAN và giám sát cổng từ xa trên Sophos Fusion.',
          'Đa dạng 8/24/48 cổng: Tích hợp PoE/PoE+ cấp nguồn gọn cho IP Phone, Camera, AP.',
          'Synchronized Security: Tự động đẩy thiết bị báo Đỏ sang VLAN cách ly.'
        ],
        extensionSlots: ['endpoint-security']
      },
      {
        id: 'wired-users',
        name: 'Users (Wired Office)',
        shortLabel: 'Users',
        badge: 'WIRED LAN',
        layerId: 'endpoints',
        zoneId: 'zone-office',
        modelType: 'wired-users',
        iconKey: 'endpoint',
        productId: null,
        position: [-3.6, 0, 9.6],
        svgPos: [398, 824],
        plaqueTitle: 'Office Users',
        plaqueSub: 'Máy trạm mạng dây',
        accentColor: '#475569',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.15, 1.95],
        blockColor: '#ECE8DF',
        coverageZoneIds: ['zone-office'],
        deviceType: 'Máy trạm Nhân viên Kết nối Mạng Dây (Wired LAN)',
        deploymentLocation:
          'Khu vực văn phòng, đấu nối cổng Access Switch theo từng VLAN phòng ban.',
        role:
          'Nhóm máy trạm vận hành hằng ngày truy cập ứng dụng Server Zone và Internet/SaaS.',
        protectsOrMonitors:
          'Access Switch tách VLAN, Firewall biên lọc Internet và Sophos NDR giám sát lưu lượng nội bộ.',
        connectedComponents: [
          {
            nodeId: 'access-switch',
            linkType: 'Access VLAN',
            direction: 'Hai chiều (Wired LAN)',
            description: 'Kết nối Ethernet vào Access Switch để truy cập nội bộ và Internet.'
          }
        ],
        shortDescription:
          'Máy trạm văn phòng có dây — mắt xích tiếp xúc thường xuyên với email và ứng dụng.',
        highlights: [
          'Phân tách truy cập: Đi qua VLAN Access Switch và chính sách lọc tại Firewall.',
          'Phát hiện bất thường: Hành vi dò quét SMB/RDP bị Sophos NDR ghi nhận qua SPAN.',
          'Mở rộng Phase 2: Nâng cấp Sophos Endpoint (Heartbeat™), Sophos Email và ZTNA.'
        ],
        extensionSlots: ['endpoint-security', 'ztna', 'email-security']
      },
      {
        id: 'wireless-ap',
        name: 'Wireless AP (Sophos AP6)',
        shortLabel: 'Wireless AP',
        badge: 'WI-FI 6/6E',
        layerId: 'wireless',
        zoneId: 'zone-wireless',
        modelType: 'wireless-ap',
        iconKey: 'wireless',
        productId: 'sophos-wireless',
        position: [6.0, 0, 4.8],
        svgPos: [666, 824],
        plaqueTitle: 'Sophos Wireless',
        plaqueSub: 'AP6 Series · Wi-Fi 6/6E',
        accentColor: '#059669',
        renderLabelOnBlock: true,
        labelOffset: [0, 1.45, 0],
        blockColor: '#BCE3B8',
        coverageZoneIds: ['zone-wireless'],
        deviceType: 'Điểm Phát sóng Wi-Fi 6/6E Quản lý Cloud (Sophos AP6)',
        deploymentLocation:
          'Phủ sóng không gian làm việc, phòng họp; nhận dữ liệu và nguồn PoE+ từ Core Switch.',
        role:
          'Phát Wi-Fi 6/6E, tách SSID/VLAN nhân viên (WPA3/802.1X), khách và phát hiện Rogue AP.',
        protectsOrMonitors:
          'Cô lập mạng khách tại lớp truy cập không dây và đẩy lưu lượng qua Core Switch kiểm tra.',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'PoE+ Trunk',
            direction: 'Hai chiều + Cấp nguồn PoE+',
            description: 'Nhận nguồn PoE+ và chuyển lưu lượng các VLAN SSID về Core Switch.'
          },
          {
            nodeId: 'wireless-clients',
            linkType: 'Wi-Fi 6 / 6E',
            direction: 'Hai chiều (Wireless)',
            description: 'Phát sóng và xác thực kết nối không dây cho laptop, smartphone.'
          }
        ],
        shortDescription:
          'Sophos AP6 triển khai Wi-Fi 6/6E không cần controller vật lý, quản trị trên Sophos Fusion.',
        highlights: [
          'Quản trị Cloud đồng nhất: Quản lý SSID, VLAN và nhiễu sóng ngay trên Sophos Fusion.',
          'Xác thực & Cô lập: WPA3-Enterprise/802.1X cho nhân viên, Captive Portal cho khách.',
          'PoE+ & Rogue AP: Cấp nguồn gọn qua cáp mạng và cảnh báo điểm phát giả mạo.'
        ],
        extensionSlots: ['endpoint-security']
      },
      {
        id: 'wireless-clients',
        name: 'Wireless Clients',
        shortLabel: 'Wireless Clients',
        badge: 'LAPTOP & MOBILE',
        layerId: 'endpoints',
        zoneId: 'zone-wireless',
        modelType: 'wireless-clients',
        iconKey: 'mobile',
        productId: null,
        position: [6.0, 0, 9.6],
        svgPos: [914, 824],
        plaqueTitle: 'Wireless Clients',
        plaqueSub: 'Laptop & Thiết bị di động',
        accentColor: '#059669',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.15, 1.95],
        blockColor: '#ECE8DF',
        coverageZoneIds: ['zone-wireless'],
        deviceType: 'Laptop Hybrid, Di động & Thiết bị Khách (Wireless Clients)',
        deploymentLocation:
          'Vùng Wireless Zone cho laptop di chuyển, smartphone, tablet và thiết bị BYOD.',
        role:
          'Thiết bị kết nối đa mạng bên ngoài trước khi vào Wi-Fi công ty, dễ mang rủi ro BYOD.',
        protectsOrMonitors:
          'Tách SSID/VLAN tại AP6, lọc Internet qua Firewall và giám sát qua SPAN bởi Sophos NDR.',
        connectedComponents: [
          {
            nodeId: 'wireless-ap',
            linkType: 'Wi-Fi 6 / 6E',
            direction: 'Hai chiều (Wireless)',
            description: 'Xác thực vào đúng SSID nhân viên hoặc khách qua Sophos AP6.'
          }
        ],
        shortDescription:
          'Laptop hybrid và thiết bị BYOD được phân luồng SSID tại AP6 và giám sát qua SPAN.',
        highlights: [
          'Phân luồng tự động: Đưa vào SSID nhân viên (802.1X) hoặc SSID khách cô lập.',
          'Giám sát BYOD: Sophos NDR phát hiện phiên mã hóa & kết nối bất thường qua SPAN.',
          'Mở rộng Phase 2: Trang bị Sophos Endpoint cho laptop và ZTNA / Workspace Protection.'
        ],
        extensionSlots: ['endpoint-security', 'ztna']
      },
      {
        id: 'iot-ot-devices',
        name: 'IoT & OT Devices',
        shortLabel: 'IoT & OT',
        badge: 'AGENTLESS IoT / OT',
        layerId: 'endpoints',
        zoneId: 'zone-iot',
        modelType: 'iot-ot-devices',
        iconKey: 'iot-ot',
        productId: 'sophos-ndr',
        position: [9.6, 0, 4.8],
        svgPos: [1182, 824],
        plaqueTitle: 'IoT & OT Devices',
        plaqueSub: 'Camera IP · Printer · PLC',
        accentColor: '#D97706',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.15, 1.95],
        blockColor: '#FDE6B8',
        coverageMode: 'monitored',
        coverageZoneIds: ['zone-iot', 'zone-ndr', 'zone-core'],
        relatedNodeIds: ['core-switch', 'ndr'],
        relatedConnectionIds: ['conn-core-ndr'],
        deviceType: 'Thiết bị IoT & Bộ điều khiển OT (Không cài Agent)',
        deploymentLocation:
          'Vùng IoT/OT & Legacy tách VLAN dưới Core Switch (Camera IP, Printer, PLC/SCADA).',
        role:
          'Vận hành tòa nhà, sản xuất 24/7 bằng firmware đóng — không thể cài Endpoint Agent.',
        protectsOrMonitors:
          'Cô lập VLAN tại Core Switch và giám sát thụ động qua SPAN bởi Sophos NDR (0 downtime).',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'OT / IoT Isolated VLAN',
            direction: 'Hai chiều + Mirror SPAN → NDR',
            description:
              'Tách VLAN IoT/OT khỏi Office LAN & Server Zone, đồng thời sao chép qua SPAN.'
          },
          {
            nodeId: 'ndr',
            linkType: 'Giám sát thụ động qua SPAN (Agentless)',
            direction: 'Nhận bản sao một chiều từ Core Switch',
            description:
              'Sophos NDR phân tích hành vi IoT/OT qua SPAN với độ trễ 0, không cài phần mềm.'
          }
        ],
        shortDescription:
          'Thiết bị IoT/OT không cài agent được cô lập VLAN và giám sát thụ động qua SPAN bởi Sophos NDR.',
        highlights: [
          'Không cài được Agent: Firmware đóng và yêu cầu chạy 24/7 không cho phép cài phần mềm.',
          'Giám sát không downtime: Core Switch sao chép SPAN sang Sophos NDR ngoài luồng chính.',
          'Phát hiện botnet & OT lạ: Cảnh báo quét ngang, giao thức Modbus/OPC-UA bất thường và C2.'
        ],
        extensionSlots: ['xdr-mdr']
      },
      {
        id: 'legacy-systems',
        name: 'Legacy Systems',
        shortLabel: 'Legacy Systems',
        badge: 'LEGACY · NO AGENT',
        layerId: 'endpoints',
        zoneId: 'zone-iot',
        modelType: 'legacy-systems',
        iconKey: 'legacy-server',
        productId: 'sophos-ndr',
        position: [9.6, 0, 9.6],
        svgPos: [1422, 824],
        plaqueTitle: 'Legacy Systems',
        plaqueSub: 'OS cũ · Không cài Agent',
        accentColor: '#B45309',
        renderLabelOnBlock: false,
        labelOffset: [0, 0.15, 1.95],
        blockColor: '#E5DAC9',
        coverageMode: 'monitored',
        coverageZoneIds: ['zone-iot', 'zone-ndr', 'zone-core'],
        relatedNodeIds: ['core-switch', 'ndr'],
        relatedConnectionIds: ['conn-core-ndr'],
        deviceType: 'Hệ thống & Máy chủ Legacy (OS Cũ Không cài Agent)',
        deploymentLocation:
          'Vùng IoT/OT & Legacy tách VLAN trực tiếp từ Core Switch (máy chủ EOL, y tế, nhà máy).',
        role:
          'Duy trì phần mềm nghiệp vụ cũ — không tương thích Agent mới và khó dừng hệ thống để vá lỗi.',
        protectsOrMonitors:
          'Sophos NDR giám sát thụ động qua SPAN phát hiện khai thác SMB/RDP mà không chạm vào OS gốc.',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'Legacy & OT VLAN',
            direction: 'Hai chiều + Mirror SPAN → NDR',
            description:
              'Tách VLAN riêng cho Legacy khỏi mạng văn phòng và mirror lưu lượng qua SPAN sang NDR.'
          },
          {
            nodeId: 'ndr',
            linkType: 'Giám sát thụ động qua SPAN',
            direction: 'Nhận bản sao một chiều từ Core Switch',
            description:
              'Sophos NDR phát hiện brute-force RDP, khai thác SMB cũ mà không cài agent.'
          }
        ],
        shortDescription:
          'Máy chủ Legacy OS cũ không cài agent được bảo vệ từ lớp mạng qua Sophos NDR (SPAN).',
        highlights: [
          'Ràng buộc vận hành: OS hết vòng đời hỗ trợ hoặc trạm chuyên dụng không cài được Agent.',
          'Phân tích hành vi SMB/RDP qua SPAN: Sophos NDR phát hiện sớm dò quét cổng, brute-force và mã hóa.',
          'Giảm bề mặt tấn công: Kết hợp tách VLAN Switch/Firewall và đẩy log lên XDR/MDR.'
        ],
        extensionSlots: ['xdr-mdr', 'siem']
      }
    ],

    connections: [
      {
        id: 'conn-wan-fw',
        from: 'internet-cloud',
        to: 'firewall',
        kind: 'inline',
        label: 'WAN Link',
        waypoints: [
          [0, 0.12, -8.15],
          [0, 0.12, -6.15]
        ],
        svgPoints: [
          [790, 194],
          [790, 296]
        ]
      },
      {
        id: 'conn-sdwan-wan',
        from: 'sdwan-branches',
        to: 'internet-cloud',
        kind: 'sdwan',
        bidirectional: true,
        label: 'Xstream SD-WAN (Dual-ISP)',
        tag: 'Xstream SD-WAN · Dual-ISP',
        tagPos: [1077, 90],
        waypoints: [
          [5.4, 0.12, -9.6],
          [1.9, 0.12, -9.6]
        ],
        svgPoints: [
          [1296, 118],
          [864, 118]
        ]
      },
      {
        id: 'conn-vpn-fw',
        from: 'remote-vpn',
        to: 'firewall',
        kind: 'vpn',
        label: 'IPsec / SSL VPN Tunnel',
        tag: 'IPsec / SSL VPN',
        tagPos: [1041, 382],
        waypoints: [
          [4.0, 0.12, -4.6],
          [1.9, 0.12, -4.6]
        ],
        svgPoints: [
          [1156, 294],
          [1062, 294],
          [1062, 350],
          [870, 350]
        ]
      },
      {
        id: 'conn-ztna-fw',
        from: 'ztna-access',
        to: 'firewall',
        kind: 'ztna',
        label: 'Zero Trust App Micro-Tunnel (ZTNA)',
        tag: 'Zero Trust · ZTNA',
        tagPos: [1260, 224],
        waypoints: [
          [9.8, 0.12, -5.6],
          [9.8, 0.12, -6.1],
          [3.5, 0.12, -6.1],
          [3.5, 0.12, -5.0],
          [1.9, 0.12, -5.0]
        ],
        svgPoints: [
          [1438, 260],
          [1438, 224],
          [1020, 224],
          [1020, 322],
          [870, 322]
        ]
      },
      {
        id: 'conn-fw-core',
        from: 'firewall',
        to: 'core-switch',
        kind: 'inline',
        label: 'Inline Security Trunk',
        waypoints: [
          [0, 0.12, -3.45],
          [0, 0.12, -1.40]
        ],
        svgPoints: [
          [790, 420],
          [790, 540]
        ]
      },
      {
        id: 'conn-fw-email',
        from: 'firewall',
        to: 'dmz-email-server',
        kind: 'dmz',
        label: 'Email Protection (MTA / SMTP)',
        tag: 'Email Protection (MTA)',
        tagPos: [493, 376],
        waypoints: [
          [-1.40, 0.12, -4.65],
          [-3.05, 0.12, -4.65],
          [-3.05, 0.12, -6.05],
          [-5.0, 0.12, -6.05],
          [-5.0, 0.12, -5.85]
        ],
        svgPoints: [
          [710, 348],
          [272, 348]
        ]
      },
      {
        id: 'conn-fw-web',
        from: 'firewall',
        to: 'dmz-web-server',
        kind: 'dmz',
        label: 'Webserver Protection (WAF)',
        tag: 'WAF · Reverse Proxy',
        tagPos: [493, 214],
        waypoints: [
          [-1.40, 0.12, -4.95],
          [-2.85, 0.12, -4.95],
          [-2.85, 0.12, -6.30],
          [-8.0, 0.12, -6.30],
          [-8.0, 0.12, -5.85]
        ],
        svgPoints: [
          [710, 322],
          [493, 322],
          [493, 134],
          [272, 134]
        ]
      },
      {
        id: 'conn-core-ndr',
        from: 'core-switch',
        to: 'ndr',
        kind: 'span-mirror',
        label: 'SPAN / Mirror (Read-Only)',
        midpointLabel: 'SPAN / Port Mirror (Read-Only)',
        tagPos: [1064, 544],
        waypoints: [
          [1.40, 0.14, 0.0],
          [4.60, 0.14, 0.0]
        ],
        svgPoints: [
          [860, 580],
          [1292, 580]
        ]
      },
      {
        id: 'conn-core-isfw',
        from: 'core-switch',
        to: 'internal-firewall',
        kind: 'inline',
        label: 'East-West Trunk (Core → Internal FW)',
        waypoints: [
          [-1.40, 0.12, 0.0],
          [-2.95, 0.12, 0.0]
        ],
        svgPoints: [
          [720, 580],
          [539, 580]
        ]
      },
      {
        id: 'conn-isfw-server',
        from: 'internal-firewall',
        to: 'server-zone',
        kind: 'inline',
        label: 'Protected DC Trunk (ISFW → Server Zone)',
        waypoints: [
          [-5.45, 0.12, 0.0],
          [-7.00, 0.12, 0.0]
        ],
        svgPoints: [
          [411, 580],
          [249, 580]
        ]
      },
      {
        id: 'conn-core-access',
        from: 'core-switch',
        to: 'access-switch',
        kind: 'lan',
        label: 'LAN Distribution',
        tag: 'LAN Distribution',
        tagPos: [420, 696],
        waypoints: [
          [-0.45, 0.12, 1.40],
          [-0.45, 0.12, 2.40],
          [-3.6, 0.12, 2.40],
          [-3.6, 0.12, 3.55]
        ],
        svgPoints: [
          [746, 656],
          [746, 696],
          [158, 696],
          [158, 782]
        ]
      },
      {
        id: 'conn-access-users',
        from: 'access-switch',
        to: 'wired-users',
        kind: 'lan',
        label: 'Access VLAN',
        waypoints: [
          [-3.6, 0.12, 6.05],
          [-3.6, 0.12, 8.15]
        ],
        svgPoints: [
          [232, 824],
          [318, 824]
        ]
      },
      {
        id: 'conn-core-ap',
        from: 'core-switch',
        to: 'wireless-ap',
        kind: 'lan-poe',
        label: 'PoE+ Trunk',
        waypoints: [
          [0.45, 0.12, 1.40],
          [0.45, 0.12, 2.40],
          [6.0, 0.12, 2.40],
          [6.0, 0.12, 3.55]
        ],
        svgPoints: [
          [776, 656],
          [776, 722],
          [666, 722],
          [666, 776]
        ]
      },
      {
        id: 'conn-ap-clients',
        from: 'wireless-ap',
        to: 'wireless-clients',
        kind: 'wireless',
        label: 'Wi-Fi 6/6E',
        waypoints: [
          [6.0, 0.14, 6.05],
          [6.0, 0.14, 8.15]
        ],
        svgPoints: [
          [746, 824],
          [834, 824]
        ]
      },
      {
        id: 'conn-core-iot',
        from: 'core-switch',
        to: 'iot-ot-devices',
        kind: 'iot',
        label: 'OT / IoT VLAN (Mirrored to NDR)',
        waypoints: [
          [0.75, 0.12, 1.40],
          [0.75, 0.12, 2.45],
          [7.6, 0.12, 2.45],
          [7.6, 0.12, 3.55]
        ],
        svgPoints: [
          [804, 656],
          [804, 722],
          [1182, 722],
          [1182, 788]
        ]
      },
      {
        id: 'conn-core-legacy',
        from: 'core-switch',
        to: 'legacy-systems',
        kind: 'iot',
        label: 'Legacy Subnet (Mirrored to NDR)',
        tag: 'Isolated VLAN → SPAN NDR',
        tagPos: [1124, 696],
        waypoints: [
          [1.05, 0.12, 1.40],
          [1.05, 0.12, 2.15],
          [11.2, 0.12, 2.15],
          [11.2, 0.12, 3.55]
        ],
        svgPoints: [
          [834, 656],
          [834, 696],
          [1422, 696],
          [1422, 788]
        ]
      }
    ],

    flows: [
      {
        id: 'flow-internet-user',
        label: 'Internet → Firewall → Core Switch → Access Switch → User',
        kind: 'normal',
        color: '#3B82F6',
        connectionIds: ['conn-wan-fw', 'conn-fw-core', 'conn-core-access', 'conn-access-users'],
        packetCount: 3,
        speed: 0.22
      },
      {
        id: 'flow-sdwan-hq',
        label: 'SD-WAN Branches → Internet → Firewall → Core Switch',
        kind: 'normal',
        color: '#0284C7',
        connectionIds: ['conn-sdwan-wan', 'conn-wan-fw', 'conn-fw-core'],
        packetCount: 3,
        speed: 0.24
      },
      {
        id: 'flow-vpn-lan',
        label: 'Remote VPN (Sophos Connect) → Firewall → Core Switch',
        kind: 'normal',
        color: '#2563EB',
        connectionIds: ['conn-vpn-fw', 'conn-fw-core'],
        packetCount: 2,
        speed: 0.23
      },
      {
        id: 'flow-ztna-app',
        label: 'Sophos ZTNA (Workspace Protection) → Firewall → DMZ Web Server',
        kind: 'normal',
        color: '#7C3AED',
        connectionIds: ['conn-ztna-fw', 'conn-fw-web'],
        packetCount: 2,
        speed: 0.26
      },
      {
        id: 'flow-dmz-web',
        label: 'Internet → Firewall (WAF) → DMZ Web Server',
        kind: 'normal',
        color: '#0284C7',
        connectionIds: ['conn-wan-fw', 'conn-fw-web'],
        packetCount: 2,
        speed: 0.27
      },
      {
        id: 'flow-dmz-email',
        label: 'Internet → Firewall (Email Protection) → DMZ Email Server',
        kind: 'normal',
        color: '#6366F1',
        connectionIds: ['conn-wan-fw', 'conn-fw-email'],
        packetCount: 2,
        speed: 0.23
      },
      {
        id: 'flow-core-server',
        label: 'Core Switch → Sophos Firewall (Internal) → Server Zone',
        kind: 'normal',
        color: '#8B5CF6',
        connectionIds: ['conn-core-isfw', 'conn-isfw-server'],
        packetCount: 3,
        speed: 0.26
      },
      {
        id: 'flow-core-wireless',
        label: 'Core Switch → Wireless AP → Wireless Client',
        kind: 'normal',
        color: '#10B981',
        connectionIds: ['conn-core-ap', 'conn-ap-clients'],
        packetCount: 3,
        speed: 0.25
      },
      {
        id: 'flow-ndr-span',
        label: 'Core Switch ⇢ Sophos NDR (Mirrored / SPAN Traffic)',
        kind: 'mirrored',
        color: '#F59E0B',
        connectionIds: ['conn-core-ndr'],
        packetCount: 3,
        speed: 0.36
      },
      {
        id: 'flow-core-iot',
        label: 'Core Switch ↔ IoT & OT Devices (Giám sát SPAN bởi NDR)',
        kind: 'normal',
        color: '#0D9488',
        connectionIds: ['conn-core-iot'],
        packetCount: 2,
        speed: 0.25
      },
      {
        id: 'flow-core-legacy',
        label: 'Core Switch ↔ Legacy Systems (Giám sát SPAN bởi NDR)',
        kind: 'normal',
        color: '#B45309',
        connectionIds: ['conn-core-legacy'],
        packetCount: 2,
        speed: 0.21
      }
    ],

    storySteps: [
      {
        id: 'all',
        label: 'All Flows',
        viTitle: 'Toàn bộ hệ thống',
        nodeIds: null,
        flowIds: null
      },
      {
        id: 'step-edge',
        label: '1. Edge & DMZ',
        viTitle: 'Biên mạng, WAF (Web Server) & Email Protection (DMZ)',
        coverageMode: 'protected',
        nodeIds: ['internet-cloud', 'firewall', 'dmz-web-server', 'dmz-email-server', 'core-switch'],
        flowIds: ['flow-dmz-web', 'flow-dmz-email', 'flow-internet-user']
      },
      {
        id: 'step-sdwan-ztna',
        label: '2. SD-WAN & ZTNA',
        viTitle: 'Kết nối Đa chi nhánh SD-WAN, Remote VPN & Zero Trust ZTNA',
        coverageMode: 'protected',
        nodeIds: ['sdwan-branches', 'internet-cloud', 'remote-vpn', 'ztna-access', 'firewall', 'dmz-web-server', 'core-switch', 'internal-firewall', 'server-zone'],
        flowIds: ['flow-sdwan-hq', 'flow-vpn-lan', 'flow-ztna-app']
      },
      {
        id: 'step-lan-wifi',
        label: '3. LAN & Wi-Fi',
        viTitle: 'Truy cập Văn phòng & Không dây',
        coverageMode: 'protected',
        nodeIds: ['core-switch', 'access-switch', 'wired-users', 'wireless-ap', 'wireless-clients'],
        flowIds: ['flow-internet-user', 'flow-core-wireless']
      },
      {
        id: 'step-dc',
        label: '4. Server Zone',
        viTitle: 'Phân đoạn East–West: Core Switch → Sophos Firewall (Internal) → Server Zone',
        coverageMode: 'protected',
        nodeIds: ['core-switch', 'internal-firewall', 'server-zone'],
        flowIds: ['flow-core-server']
      },
      {
        id: 'step-ndr',
        label: '5. NDR & IoT/OT',
        viTitle: 'Giám sát SPAN cho IoT/OT, Legacy & East–West',
        coverageMode: 'monitored',
        nodeIds: ['core-switch', 'ndr', 'iot-ot-devices', 'legacy-systems', 'internal-firewall', 'server-zone'],
        flowIds: ['flow-ndr-span', 'flow-core-iot', 'flow-core-legacy', 'flow-core-server']
      }
    ],

    cameraPresets: [
      {
        id: 'overview',
        label: 'Overview',
        viLabel: 'Toàn cảnh',
        position: [20, 16.4, 20],
        target: [-0.4, 0.3, 0.4],
        zoom: 1.0,
        viewBox: [0, 0, 1580, 1005]
      },
      {
        id: 'network-edge',
        label: 'Network Edge',
        viLabel: 'Biên mạng & DMZ',
        position: [18, 15.2, 13.5],
        target: [0, 0.4, -6.8],
        zoom: 1.62,
        viewBox: [16, 12, 984, 444]
      },
      {
        id: 'sdwan-ztna',
        label: 'SD-WAN & ZTNA',
        viLabel: 'SD-WAN, VPN & ZTNA',
        position: [22.0, 15.2, 13.5],
        target: [5.5, 0.4, -6.5],
        zoom: 1.55,
        viewBox: [586, 12, 978, 444]
      },
      {
        id: 'data-center',
        label: 'Data Center',
        viLabel: 'Data Center, ISFW & NDR',
        position: [15.5, 15.2, 19.5],
        target: [-1.8, 0.4, 0.0],
        zoom: 1.25,
        viewBox: [16, 444, 1548, 240]
      },
      {
        id: 'office-network',
        label: 'Office Network',
        viLabel: 'Mạng Văn phòng',
        position: [16.5, 15.0, 22.5],
        target: [-3.6, 0.4, 7.0],
        zoom: 1.55,
        viewBox: [16, 456, 940, 536]
      },
      {
        id: 'wireless',
        label: 'Wireless',
        viLabel: 'Mạng Không dây',
        position: [22.5, 15.0, 22.5],
        target: [6.0, 0.4, 7.0],
        zoom: 1.55,
        viewBox: [380, 456, 820, 536]
      },
      {
        id: 'iot-ndr',
        label: 'IoT/OT & NDR',
        viLabel: 'Vùng IoT/OT, Legacy & NDR',
        position: [24.0, 15.0, 22.5],
        target: [8.4, 0.4, 5.2],
        zoom: 1.55,
        viewBox: [624, 456, 940, 536]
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
    id: 'network',
    order: 1,
    group: 'network',
    groupLabel: 'Hạ tầng Mạng & Biên',
    badge: 'Mô hình 1',
    label: 'Hạ tầng Bảo mật Mạng',
    shortLabel: 'Hạ tầng Mạng',
    description:
      'Biên mạng NGFW, DMZ WAF/Email, SD-WAN, VPN/ZTNA, Internal Firewall, Switch/Wi-Fi & Sophos NDR qua SPAN.',
    legacyGlobalKey: 'NETWORK_3D',
    topology: topology
  });
})(window.SP);
