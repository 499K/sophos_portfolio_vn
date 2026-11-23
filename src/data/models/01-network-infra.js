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
        'Sơ đồ kiến trúc mạng doanh nghiệp tương tác trên Sophos Fusion: kết nối đa chi nhánh qua Xstream SD-WAN, truy cập từ xa qua Remote VPN & Zero Trust ZTNA (Sophos Workspace Protection), bảo vệ biên mạng & vùng DMZ (WAF cho Web Server, Email Protection cho Email Server) bằng Sophos Firewall, phân đoạn Đông–Tây bảo vệ Data Center bằng Sophos Firewall (Internal), phân đoạn LAN/Wi-Fi qua Switch & AP6, cùng giám sát thụ động qua SPAN của Sophos NDR bao phủ Server Zone và vùng IoT/OT & Legacy (thiết bị không cài được Agent).',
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
        'Triển khai ở đâu: Sophos Firewall đặt trực tiếp (inline) tại biên mạng (kết nối SD-WAN, Remote VPN / ZTNA, cô lập DMZ) và Sophos Firewall (Internal) đặt inline giữa Core Switch và Server Zone để phân đoạn Đông–Tây cho Data Center; Core Switch, Access Switch và Wireless AP6 phân phối hạ tầng nội bộ xuống Office LAN, Wireless và vùng IoT/OT & Legacy; Sophos NDR đặt cạnh Core Switch ở chế độ thụ động qua SPAN.',
        'Kết nối thế nào: Chi nhánh 1 & 2 kết nối đa đường truyền qua Xstream SD-WAN về trụ sở; người dùng từ xa đi qua Remote VPN hoặc vi-đường hầm Sophos ZTNA; lưu lượng từ Core Switch vào Server Zone (Data Center) đi qua đường trunk inline được kiểm tra bởi Sophos Firewall (Internal); đồng thời toàn bộ lưu lượng nội bộ qua Core Switch được sao chép một chiều (SPAN / Port Mirror) sang Sophos NDR với độ trễ bằng 0.',
        'Bảo vệ & giám sát gì: Sophos Firewall tại biên kiểm soát luồng Bắc–Nam, SD-WAN, WAF và Email Protection; Sophos Firewall (Internal) thực thi vi-phân đoạn Đông–Tây, IPS/App Control, FastPath tốc độ cao và Security Heartbeat™ ngăn mã độc/ransomware từ LAN/Wi-Fi/VPN/IoT lan vào Data Center App & DB; Sophos NDR giám sát thụ động qua SPAN toàn bộ lưu lượng nội bộ, phiên mã hóa TLS và thiết bị không cài được Agent (IoT/OT & Legacy).'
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
          'Thay thế VPN truy cập từ xa bằng Sophos Workspace Protection (ZTNA + Protected Browser), cấp quyền theo danh tính và sức khỏe thiết bị khi truy cập Server Zone.',
        productId: 'sophos-workspace-protection',
        attachToNodeIds: ['ztna-access', 'remote-vpn', 'dmz-web-server', 'server-zone'],
        deploymentPattern: 'Zero Trust Access Gateway & Protected Browser',
        phase: 2
      },
      {
        id: 'email-security',
        label: 'Sophos Email',
        viSummary:
          'Triển khai Sophos Email qua cổng MX hoặc API (Microsoft 365 / Google Workspace) nhằm chặn phishing, giả mạo BEC, mã QR độc hại và thu hồi thư tự động.',
        productId: 'sophos-email',
        attachToNodeIds: ['internet-cloud', 'dmz-email-server', 'wired-users'],
        deploymentPattern: 'Cloud SaaS (API Mode / MX Gateway)',
        phase: 2
      },
      {
        id: 'xdr-mdr',
        label: 'XDR / MDR 24/7',
        viSummary:
          'Hợp nhất telemetry từ Firewall (biên & nội bộ ISFW), Sophos NDR, Switch và Endpoint vào Unified Context Lake (500+ tích hợp) để đội SecOps hoặc dịch vụ Sophos MDR ứng cứu 24/7.',
        productId: 'sophos-mdr',
        attachToNodeIds: ['firewall', 'internal-firewall', 'ndr', 'core-switch', 'iot-ot-devices', 'legacy-systems'],
        deploymentPattern: 'Cloud SecOps & 24/7 Managed Detection and Response',
        phase: 2
      },
      {
        id: 'siem',
        label: 'Next-Gen SIEM',
        viSummary:
          'Mở rộng lưu trữ nhật ký dài hạn (13 tháng tiêu chuẩn, tùy chọn 3–10 năm) và chuẩn hóa log đa nguồn trên Unified Context Lake phục vụ kiểm toán ISO 27001 / PCI-DSS.',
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
        subtitle: 'Phân vai bảo vệ chủ động (Inline) và giám sát thụ động (SPAN) xuyên suốt kiến trúc',
        columns: ['Tầng kiến trúc', 'Giải pháp Sophos', 'Vai trò & Giá trị cốt lõi'],
        rows: [
          {
            cells: [
              'Biên mạng & DMZ',
              'Sophos Firewall (XGS Inline)',
              'Lọc TLS 1.3 / IPS, bảo vệ Web Server (WAF) & Email Server (MTA) tách biệt khỏi mạng lõi.'
            ]
          },
          {
            cells: [
              'Đa chi nhánh & Remote',
              'Xstream SD-WAN · VPN · ZTNA',
              'Kết nối Dual-ISP theo SLA cho Chi nhánh 1 & 2; truy cập ứng dụng Zero Trust theo danh tính & sức khỏe thiết bị.'
            ]
          },
          {
            cells: [
              'Phân đoạn Data Center',
              'Sophos Firewall (Internal / ISFW)',
              'Vi-phân đoạn Đông–Tây tốc độ cao (FastPath) trước Server Zone, chặn lây lan ngang vào App & DB.'
            ]
          },
          {
            cells: [
              'LAN, Wi-Fi & IoT/OT',
              'Switch · AP6 · Sophos NDR (SPAN)',
              'Tách VLAN/SSID tại lớp truy cập; NDR soi thụ động qua SPAN (0 độ trễ) cho cả IoT/OT & Legacy không cài Agent.'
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
        tagLabel: 'PHÂN ĐOẠN ĐÔNG–TÂY DC',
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
          'Vùng mạng công cộng bên ngoài biên doanh nghiệp (kết nối các đường truyền ISP, ứng dụng SaaS, Public Cloud và lưu lượng truy cập từ xa).',
        role:
          'Nguồn phát sinh lưu lượng truy cập vào/ra doanh nghiệp (North–South) và là bề mặt tiếp xúc đầu tiên với các nguy cơ quét cổng, khai thác từ xa, phishing hay kết nối C2.',
        protectsOrMonitors:
          'Toàn bộ lưu lượng từ vùng Internet / Cloud trước khi chạm vào hạ tầng nội bộ đều phải đi qua kiểm tra định tuyến và chính sách bảo vệ của Sophos Firewall tại biên mạng.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'WAN Link (Inline)',
            direction: 'Hai chiều (North–South)',
            description:
              'Đường truyền WAN trực tiếp đi qua Sophos Firewall để lọc IPS, TLS inspection, web/DNS filtering và VPN/SD-WAN.'
          },
          {
            nodeId: 'sdwan-branches',
            linkType: 'Xstream SD-WAN (Dual-ISP)',
            direction: 'Hai chiều Site-to-Site',
            description:
              'Kết nối đa đường truyền WAN từ Chi nhánh 1 & 2 qua Internet/MPLS về trụ sở chính.'
          }
        ],
        shortDescription:
          'Đại diện cho hạ tầng Internet, dịch vụ đám mây và kết nối liên chi nhánh bên ngoài vòng kiểm soát nội bộ, yêu cầu kiểm soát chặt chẽ tại điểm giao biên mạng.',
        highlights: [
          'Cung cấp kết nối đa đường truyền WAN cho truy cập SaaS, Web và kết nối VPN / SD-WAN chi nhánh.',
          'Là điểm xuất phát của các mối đe dọa từ bên ngoài cũng như đích đến của kênh điều khiển C2 và rò rỉ dữ liệu.',
          'Sẵn sàng mở rộng ở Phase 2 cho Sophos Email và ZTNA / Workspace Protection bảo vệ truy cập từ xa.'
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
        deviceType: 'Hệ thống Chi nhánh Đa điểm Kết nối Xstream SD-WAN (Branch 1 & Branch 2)',
        deploymentLocation:
          'Vùng SD-WAN Branches (Multi-Site) tại Chi nhánh 1 & Chi nhánh 2 (văn phòng đại diện, nhà máy, cửa hàng), kết nối qua hai đường truyền WAN độc lập (Dual-ISP / Fiber + 4G/5G hoặc MPLS) về Sophos Firewall tại trụ sở chính.',
        role:
          'Duy trì kết nối liên chi nhánh ổn định, tự động đo lường độ trễ, jitter và packet-loss theo SLA để điều hướng ứng dụng quan trọng (ERP, VoIP, Video) qua đường truyền tối ưu nhất và thiết lập đường hầm mã hóa RED / IPsec Site-to-Site về HQ.',
        protectsOrMonitors:
          'Điều phối tập trung (Zero-Touch SD-WAN Orchestration) trên nền tảng Sophos Fusion, áp dụng chung chính sách bảo mật biên của Sophos Firewall cho cả Chi nhánh 1 & 2 mà không cần nhân sự IT cấu hình thủ công tại từng điểm.',
        connectedComponents: [
          {
            nodeId: 'internet-cloud',
            linkType: 'Xstream SD-WAN (Dual-ISP)',
            direction: 'Hai chiều Site-to-Site',
            description:
              'Kết nối đồng thời trên nhiều đường truyền Internet/MPLS với cơ chế tự động chuyển đổi dự phòng (SLA Failover) khi một đường truyền suy giảm chất lượng.'
          },
          {
            nodeId: 'firewall',
            linkType: 'RED / IPsec Tunnel → HQ Firewall',
            direction: 'Hai chiều (Branch ↔ HQ)',
            description:
              'Thiết lập đường hầm mã hóa Site-to-Site qua lớp mạng WAN và thực thi lọc IPS, Web/DNS và Security Heartbeat đồng bộ tại Sophos Firewall trụ sở.'
          },
          {
            nodeId: 'core-switch',
            linkType: 'Routing tới Tài nguyên Trụ sở',
            direction: 'Hai chiều (qua HQ Firewall)',
            description:
              'Lưu lượng chi nhánh sau khi giải mã và kiểm tra tại Firewall được định tuyến tới Server Zone và Core Switch trụ sở.'
          }
        ],
        shortDescription:
          'Mô hình SD-WAN đa chi nhánh (Chi nhánh 1 & 2) giúp doanh nghiệp thay thế dần đường truyền MPLS đắt đỏ bằng Dual-ISP chủ động, vận hành đồng bộ qua Xstream SD-WAN Orchestration trên Sophos Fusion.',
        highlights: [
          'Zero-Touch SD-WAN Orchestration trên Sophos Fusion: triển khai nhanh Chi nhánh 1 & 2 theo mô hình Hub-and-Spoke hoặc Full-Mesh chỉ với vài thao tác chọn cấu hình.',
          'Định tuyến thông minh theo SLA đa đường truyền (Dual-ISP / MPLS / LTE): tự động chuyển luồng thoại, ERP và dữ liệu sang đường dự phòng khi mất gói hoặc trễ cao.',
          'Kết hợp đường hầm RED (Layer 2/3) và IPsec VPN hiệu năng cao trên kiến trúc Xstream, đảm bảo toàn bộ lưu lượng liên chi nhánh được kiểm tra bảo mật đồng nhất.'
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
          'Đặt trực tiếp trên đường truyền chính (Inline Gateway) tại vùng Network Edge, chắn giữa Internet / Cloud, các chi nhánh SD-WAN, truy cập Remote VPN / ZTNA, vùng DMZ Zone (Web Server & Email Server) và Core Switch của toàn doanh nghiệp.',
        role:
          'Kiểm soát và lọc toàn bộ lưu lượng Bắc–Nam (North–South) cùng lưu lượng công khai vào DMZ Zone; điều phối Xstream SD-WAN đa đường truyền cho các chi nhánh (Branch 1 & 2), tiếp nhận kết nối Remote VPN (Sophos Connect IPsec/SSL) và phối hợp định tuyến truy cập ứng dụng qua ZTNA; thực thi giải mã TLS 1.3 tốc độ cao (Xstream Flow Processor), IPS, Webserver Protection (WAF / Reverse Proxy) cho Web Server, Email Protection (SMTP/MTA) cho Email Server, Zero-Day Protection và tự động chặn IP/domain độc hại qua Active Threat Response.',
        protectsOrMonitors:
          'Bảo vệ toàn diện biên mạng, kết nối liên chi nhánh SD-WAN & Remote VPN có kiểm soát, cô lập an toàn vùng DMZ Zone (Web Server qua WAF & Email Server qua Email Protection) và điều phối chính sách liên phân mạng cho Core Network, Server Zone, Office LAN và Wireless Zone; đồng bộ phản ứng với Sophos Switch và Sophos NDR.',
        connectedComponents: [
          {
            nodeId: 'internet-cloud',
            linkType: 'WAN Link (Inline)',
            direction: 'Hai chiều (North–South)',
            description:
              'Tiếp nhận và kiểm tra toàn bộ gói tin ra/vào đường truyền Internet, VPN và SD-WAN.'
          },
          {
            nodeId: 'core-switch',
            linkType: 'Inline Security Trunk',
            direction: 'Hai chiều (North–South)',
            description:
              'Định tuyến lưu lượng sạch sau kiểm tra xuống Core Switch và áp dụng chính sách giữa các VLAN.'
          },
          {
            nodeId: 'dmz-web-server',
            linkType: 'DMZ WAF / Reverse Proxy',
            direction: 'Hai chiều (HTTPS Inspection → DMZ)',
            description:
              'Bảo vệ máy chủ Web/Portal/API công khai trong DMZ bằng Webserver Protection (WAF), chặn SQLi, XSS và OWASP Top 10.'
          },
          {
            nodeId: 'dmz-email-server',
            linkType: 'DMZ Email Protection (MTA)',
            direction: 'Hai chiều (SMTP/TLS Relay → DMZ)',
            description:
              'Lọc thư rác, phishing và mã độc qua module Email Protection trước khi chuyển tiếp vào Email Server trong DMZ.'
          },
          {
            nodeId: 'sdwan-branches',
            linkType: 'Xstream SD-WAN Orchestration',
            direction: 'Hai chiều Site-to-Site (Branch 1 & 2)',
            description:
              'Điều phối đường hầm RED / IPsec và định tuyến theo SLA đa đường truyền giữa Chi nhánh 1 & 2 với trụ sở chính trên Sophos Fusion.'
          },
          {
            nodeId: 'remote-vpn',
            linkType: 'Sophos Connect (IPsec / SSL VPN)',
            direction: 'Hai chiều (Remote Client → HQ)',
            description:
              'Tiếp nhận đường hầm Remote Access VPN có xác thực MFA, áp dụng chính sách tường lửa và giới hạn ACL trước khi vào mạng nội bộ.'
          },
          {
            nodeId: 'ztna-access',
            linkType: 'Zero Trust App Micro-Tunnel (ZTNA)',
            direction: 'Theo ứng dụng (Identity + Device Health)',
            description:
              'Phối hợp với Sophos Workspace Protection để cung cấp kết nối ứng dụng không mở cổng WAN trực tiếp và không cấp quyền LAN phẳng.'
          }
        ],
        shortDescription:
          'Sophos Firewall (kiến trúc Xstream Dual-Processor) đóng vai trò chốt chặn biên mạng chủ lực, điều phối Xstream SD-WAN đa chi nhánh & Remote VPN, cô lập vùng DMZ với Webserver Protection (WAF) & Email Protection (MTA), quản trị tập trung trên Sophos Fusion và tự động cô lập thiết bị rủi ro theo tín hiệu Security Heartbeat™.',
        highlights: [
          'Kiểm tra gói tin sâu (DPI) và giải mã HTTPS / TLS 1.3 tốc độ cao mà không gây nghẽn băng thông biên.',
          'Điều phối Xstream SD-WAN (Zero-Touch trên Sophos Fusion) cho Chi nhánh 1 & 2 với chuyển đổi dự phòng theo SLA đa ISP và hỗ trợ Remote Access VPN (Sophos Connect IPsec/SSL + MFA).',
          'Cô lập DMZ Zone và bảo vệ dịch vụ công khai: Webserver Protection (WAF / Reverse Proxy) cho Web Server và Email Protection (SMTP/MTA) lọc spam, phishing, mã độc cho Email Server.',
          'Tích hợp IPS, Web/DNS Filtering, Zero-Day Protection và phối hợp Active Threat Response với Sophos NDR / Workspace Protection / XDR / MDR.'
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
        deviceType: 'Kết nối Remote Access VPN cho Nhân sự Di động & Quản trị Hệ thống (Sophos Connect)',
        deploymentLocation:
          'Vùng Hybrid & Remote Access — thiết bị laptop của nhân sự làm việc từ xa hoặc đội ngũ IT sử dụng ứng dụng Sophos Connect client kết nối đường hầm mã hóa IPsec / SSL VPN trực tiếp về Sophos Firewall tại trụ sở.',
        role:
          'Cung cấp kênh truy cập mạng từ xa truyền thống khi cần cấp quyền tầng mạng (L3 network access) cho tác vụ quản trị hệ thống, phần mềm client-server cũ hoặc thiết bị sử dụng giao thức phi-web.',
        protectsOrMonitors:
          'Kết nối kết thúc (terminate) trực tiếp tại Sophos Firewall kèm xác thực đa yếu tố (MFA / RADIUS / Entra ID), kiểm soát ACL theo từng dải IP/VLAN đích và kết hợp giám sát lưu lượng nội bộ qua Core Switch & Sophos NDR.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'IPsec / SSL VPN Tunnel',
            direction: 'Hai chiều (Remote Client → HQ)',
            description:
              'Sophos Connect thiết lập đường hầm IPsec (IKEv2) hoặc SSL VPN có MFA vào Sophos Firewall tại biên mạng để kiểm tra chính sách tường lửa và IPS.'
          },
          {
            nodeId: 'core-switch',
            linkType: 'Truy cập VLAN Nội bộ có Kiểm soát',
            direction: 'Hai chiều (qua HQ Firewall)',
            description:
              'Lưu lượng VPN sau khi xác thực được định tuyến qua Core Switch tới dải máy chủ hoặc tài nguyên được phép theo ACL.'
          }
        ],
        shortDescription:
          'Remote Access VPN (Sophos Connect) đáp ứng nhu cầu kết nối tầng mạng linh hoạt với chi phí tối ưu trên Sophos Firewall, đồng thời làm bước đệm chuyển dịch dần sang kiến trúc Zero Trust (Sophos ZTNA) cho ứng dụng doanh nghiệp.',
        highlights: [
          'Sophos Connect client miễn phí bản quyền trên Windows/macOS, hỗ trợ triển khai hồ sơ tự động (auto-provisioning) và xác thực MFA tích hợp sẵn.',
          'Hỗ trợ đồng thời IPsec (IKEv2 hiệu năng cao) và SSL VPN (vượt qua mạng Wi-Fi công cộng/NAT hạn chế cổng) kết thúc trực tiếp trên Sophos Firewall.',
          'Kiểm soát phân quyền truy cập theo nhóm người dùng (AD / Entra ID) và khuyến nghị nâng cấp sang Sophos ZTNA cho các ứng dụng cần cách ly bề mặt cổng WAN.'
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
        deviceType: 'Truy cập Ứng dụng Không Tin cậy Mặc định (Sophos Workspace Protection · ZTNA)',
        deploymentLocation:
          'Vùng Hybrid & Remote Access — phục vụ nhân sự Hybrid, quản trị viên và nhà thầu/BYOD truy cập ứng dụng Web, SSH, RDP nội bộ thông qua Sophos ZTNA kết hợp Sophos Protected Browser và DNS Protection trên nền tảng Sophos Fusion.',
        role:
          'Thay thế Remote VPN truyền thống bằng nguyên tắc không tin cậy mặc định, xác minh liên tục: chỉ cấp vi-đường hầm (micro-tunnel) tới đúng từng ứng dụng được phép sau khi kiểm tra cả danh tính người dùng (IdP + MFA) lẫn trạng thái sức khỏe thiết bị (Device Health).',
        protectsOrMonitors:
          'Ẩn hoàn toàn cổng dịch vụ trên Internet (không cần mở port WAN trên Firewall), ngăn người dùng từ xa hoặc thiết bị nhiễm mã độc di chuyển ngang vào toàn bộ dải LAN như VPN cũ; đồng thời bảo vệ phiên làm việc trình duyệt qua Sophos Protected Browser (chống sao chép, chụp màn hình, tải tệp trái phép) và lọc tên miền độc hại với DNS Protection.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'Zero Trust App Micro-Tunnel (ZTNA)',
            direction: 'Theo từng Ứng dụng (Out-bound Broker)',
            description:
              'Không mở cổng lắng nghe trực tiếp trên WAN; kết nối được xác thực danh tính và sức khỏe thiết bị trước khi chuyển tiếp an toàn qua hạ tầng biên về ứng dụng đích.'
          },
          {
            nodeId: 'dmz-web-server',
            linkType: 'Truy cập Ứng dụng Web / Portal (App-Level)',
            direction: 'Chỉ cấp quyền đúng Ứng dụng Web',
            description:
              'Nhân viên và nhà thầu truy cập ứng dụng Web nội bộ hoặc DMZ Portal qua Sophos Protected Browser kèm chính sách kiểm soát tải xuống và đóng watermark.'
          },
          {
            nodeId: 'server-zone',
            linkType: 'Truy cập ERP / SSH / RDP không mở LAN',
            direction: 'Micro-Segmentation tới Server Zone',
            description:
              'Cấp quyền chính xác tới từng máy chủ ERP, CRM, SSH/RDP trong Server Zone dựa trên Device Health — tự động cắt quyền ngay lập tức nếu thiết bị chuyển trạng thái Đỏ.'
          }
        ],
        shortDescription:
          'Thuộc bộ giải pháp Sophos Workspace Protection (SASE gọn nhẹ gồm Sophos ZTNA, Sophos Protected Browser, DNS Protection và Email Monitoring System), giúp bảo vệ truy cập ứng dụng doanh nghiệp từ bất kỳ đâu mà không cấp quyền truy cập phẳng vào mạng LAN.',
        highlights: [
          'Xác thực Danh tính + Sức khỏe Thiết bị (Identity + Device Health): tích hợp Entra ID/Okta và đồng bộ tín hiệu Sophos Endpoint để từ chối truy cập ngay khi thiết bị rủi ro.',
          'Truy cập cấp Ứng dụng (App-Level) thay vì mở toàn bộ dải mạng LAN như VPN cũ: không lộ IP/port trên Internet, loại bỏ nguy cơ lây lan ngang qua đường hầm VPN.',
          'Kết hợp Sophos Protected Browser (công nghệ Island) và DNS Protection for Endpoints trong gói Sophos Workspace Protection: bảo vệ nhà thầu/BYOD, ngăn rò rỉ dữ liệu trình duyệt và lọc DNS over HTTPS mọi lúc mọi nơi.'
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
        deviceType: 'Máy chủ Web / Portal / API Công khai trong Vùng DMZ',
        deploymentLocation:
          'Phân vùng DMZ Zone tách biệt hoàn toàn với mạng nội bộ, kết nối trực tiếp vào cổng DMZ của Sophos Firewall để phục vụ truy cập từ Internet.',
        role:
          'Cung cấp website doanh nghiệp, cổng khách hàng (Portal) và ứng dụng API công khai. Toàn bộ phiên HTTPS từ Internet đều đi qua lớp kiểm tra Webserver Protection (WAF / Reverse Proxy) trên Sophos Firewall trước khi chạm tới máy chủ.',
        protectsOrMonitors:
          'Được bảo vệ trực tiếp bởi module Webserver Protection (WAF) trên Sophos Firewall nhằm giải mã/offload TLS, lọc truy vấn bất thường và ngăn chặn khai thác ứng dụng Web mà không cho phép kết nối trực tiếp từ DMZ vào Server Zone nội bộ.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'DMZ WAF / Reverse Proxy',
            direction: 'Hai chiều (HTTPS Inspection → DMZ)',
            description:
              'Nhận lưu lượng Web/API đã được Sophos Firewall kiểm tra qua Webserver Protection (WAF), chặn SQLi, XSS và các lỗ hổng OWASP Top 10.'
          }
        ],
        shortDescription:
          'Máy chủ Web đặt trong vùng đệm DMZ giúp cô lập bề mặt tấn công công khai khỏi mạng lõi nội bộ, được bảo vệ chuyên sâu ở tầng ứng dụng bởi Webserver Protection (WAF) tích hợp sẵn trên Sophos Firewall.',
        highlights: [
          'Reverse Proxy & HTTPS Offloading: che giấu cấu trúc máy chủ thật trong DMZ và chuẩn hóa kiểm tra chứng chỉ TLS tập trung tại Firewall.',
          'Bảo vệ ứng dụng Web (WAF): lọc SQL Injection (SQLi), Cross-Site Scripting (XSS), CSRF, tải tệp độc hại và nhóm lỗ hổng OWASP Top 10.',
          'Cô lập chặt chẽ phân vùng DMZ khỏi Server Zone và sẵn sàng mở rộng Phase 2 với Server Protection (Sophos Endpoint + Lockdown) và Next-Gen SIEM.'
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
        deviceType: 'Máy chủ Thư điện tử Doanh nghiệp trong Vùng DMZ (SMTP / Mail Server)',
        deploymentLocation:
          'Phân vùng DMZ Zone cô lập, tiếp nhận và gửi thư qua cổng SMTP/MTA được kiểm soát bởi Sophos Firewall trước khi đồng bộ hộp thư cho người dùng nội bộ.',
        role:
          'Vận hành hệ thống thư điện tử tại chỗ (On-Premises Mail Server / Exchange Relay) trong vùng DMZ, đảm bảo mọi luồng SMTP vào/ra đều phải đi qua lớp lọc Email Protection trên Sophos Firewall.',
        protectsOrMonitors:
          'Được bảo vệ qua module Email Protection (MTA Mode) trên Sophos Firewall để quét mã độc đính kèm, chống thư rác, chống giả mạo và mã hóa truyền tải, đồng thời sẵn sàng bổ sung Sophos Email trên nền tảng Sophos Fusion.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'DMZ Email Protection (MTA)',
            direction: 'Hai chiều (SMTP/TLS Relay → DMZ)',
            description:
              'Lưu lượng SMTP được Sophos Firewall kiểm tra qua module Email Protection (Anti-Spam, Anti-Phishing, Dual-AV & SPX/TLS) trước khi chuyển tiếp tới Email Server.'
          }
        ],
        shortDescription:
          'Máy chủ Email đặt trong DMZ tách biệt hoàn toàn với vùng dữ liệu lõi, kết hợp bảo vệ tầng cổng SMTP bởi Email Protection trên Sophos Firewall và khả năng nâng cấp lớp phòng thủ chống BEC/Phishing chuyên sâu với Sophos Email.',
        highlights: [
          'Email Protection (MTA / SMTP Proxy): lọc thư rác (Anti-Spam), phát hiện liên kết phishing và quét tệp đính kèm bằng Dual-AV ngay tại biên Firewall.',
          'Mã hóa truyền tải TLS và cơ chế bảo vệ dữ liệu gửi ra (SPX Email Encryption / DLP) giúp ngăn rò rỉ thông tin nhạy cảm qua email.',
          'Sẵn sàng mở rộng Phase 2 trên Sophos Fusion với Sophos Email (chống BEC, mã QR độc hại, thu hồi thư tự động) và Server Protection.'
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
          'Trung tâm vùng Core Network, kết nối trực tiếp phía sau Sophos Firewall và làm trục chuyển mạch xương sống tới Server Zone, Access Switch và Wireless AP.',
        role:
          'Định tuyến nội bộ tốc độ cao (VLAN routing) giữa các phân vùng mạng và cấu hình cổng SPAN / Port Mirror sao chép toàn bộ bản sao lưu lượng nội bộ sang Sophos NDR để phân tích thụ động.',
        protectsOrMonitors:
          'Điều phối trục lưu lượng lõi trong vùng Core Network và cung cấp tầm nhìn toàn bộ luồng Đông–Tây giữa Server Zone, Office LAN và Wireless cho hệ thống giám sát NDR.',
        connectedComponents: [
          {
            nodeId: 'firewall',
            linkType: 'Inline Security Trunk',
            direction: 'Hai chiều (North–South)',
            description: 'Kết nối uplink lên Sophos Firewall để ra Internet và kiểm soát chính sách liên vùng.'
          },
          {
            nodeId: 'ndr',
            linkType: 'SPAN / Port Mirror (Thụ động)',
            direction: 'Một chiều (Read-Only → NDR)',
            description:
              'Sao chép bản sao gói tin nội bộ sang Sophos NDR với zero latency và không làm gián đoạn đường truyền.'
          },
          {
            nodeId: 'internal-firewall',
            linkType: 'East-West Trunk → Internal FW',
            direction: 'Hai chiều (Core → ISFW → DC)',
            description: 'Chuyển lưu lượng từ Core Switch qua Sophos Firewall (Internal) để kiểm tra phân đoạn Đông–Tây trước khi truy cập Server Zone.'
          },
          {
            nodeId: 'access-switch',
            linkType: 'LAN Distribution',
            direction: 'Hai chiều (Office LAN)',
            description: 'Phân phối kết nối VLAN xuống tầng Access Switch khu vực văn phòng.'
          },
          {
            nodeId: 'wireless-ap',
            linkType: 'PoE+ Trunk',
            direction: 'Hai chiều + Cấp nguồn PoE+',
            description: 'Cấp đường truyền dữ liệu và kết nối mạng cho cụm phát sóng Wireless AP.'
          },
          {
            nodeId: 'iot-ot-devices',
            linkType: 'OT / IoT Isolated VLAN',
            direction: 'Hai chiều + Nhân bản SPAN → NDR',
            description:
              'Phân tách VLAN riêng cho thiết bị IoT, cảm biến OT và bộ điều khiển PLC/SCADA; sao chép toàn bộ lưu lượng qua cổng SPAN sang Sophos NDR.'
          },
          {
            nodeId: 'legacy-systems',
            linkType: 'Legacy & OT VLAN',
            direction: 'Hai chiều + Nhân bản SPAN → NDR',
            description:
              'Phân tách VLAN riêng cho máy chủ và hệ thống Legacy không cài Agent; sao chép toàn bộ lưu lượng qua cổng SPAN sang Sophos NDR.'
          }
        ],
        shortDescription:
          'Core Switch là nút giao lưu lượng trung tâm của toàn bộ mạng nội bộ, định tuyến qua Sophos Firewall (Internal) bảo vệ Server Zone và đóng vai trò điểm trích xuất SPAN / Port Mirror chiến lược cho Sophos NDR.',
        highlights: [
          'Kết nối xương sống giữa Firewall biên, Sophos Firewall (Internal) vào Server Zone, Access Switch và Wireless AP.',
          'Cấu hình SPAN / Port Mirror sao chép lưu lượng nội bộ (East–West) sang Sophos NDR theo cơ chế chỉ đọc.',
          'Hỗ trợ phân tách VLAN, QoS và đồng bộ quản trị cùng hạ tầng Sophos trên Sophos Fusion.'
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
        deviceType: 'Tường lửa Phân đoạn Nội bộ (Internal Segmentation Firewall — ISFW · XGS Series)',
        deploymentLocation:
          'Đặt trực tiếp (inline) tại vùng Internal Segmentation Firewall (ISFW) giữa Core Switch và Server Zone (Data Center) để kiểm soát toàn bộ kết nối nội bộ vào cụm máy chủ lõi.',
        role:
          'Thực thi vi-phân đoạn Đông–Tây (East–West micro-segmentation) giữa mạng người dùng văn phòng, Wi-Fi, VPN/ZTNA, IoT/OT với Data Center; áp dụng IPS, Application Control, tăng tốc Xstream FastPath tốc độ cao và đồng bộ Security Heartbeat™ nhằm chặn đứng hành vi di chuyển ngang và ransomware trước khi chạm tới máy chủ App & DB.',
        protectsOrMonitors:
          'Bảo vệ tuyến đầu cho Server Zone (ERP, CRM, Active Directory, cơ sở dữ liệu trọng yếu), kiểm soát chặt chẽ mọi phiên SMB, RDP, SSH, SQL liên phân vùng và tự động cô lập truy cập từ thiết bị báo trạng thái Heartbeat Đỏ hoặc cảnh báo Active Threat Response.',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'East-West Trunk → Internal FW',
            direction: 'Hai chiều (Core → ISFW)',
            description:
              'Tiếp nhận lưu lượng nội bộ từ Office LAN, Wireless, Remote VPN, ZTNA và các phân mạng khác qua Core Switch để kiểm tra chính sách phân đoạn.'
          },
          {
            nodeId: 'server-zone',
            linkType: 'Protected DC Trunk (ISFW)',
            direction: 'Hai chiều (ISFW → Data Center)',
            description:
              'Chỉ cho phép kết nối sạch đã qua kiểm tra IPS, Application Control và Heartbeat™ đi vào cụm máy chủ ứng dụng và cơ sở dữ liệu.'
          },
          {
            nodeId: 'ndr',
            linkType: 'Phối hợp Giám sát & Phản ứng Đông–Tây',
            direction: 'Bổ trợ lẫn nhau (Inline ISFW + Passive SPAN NDR)',
            description:
              'Kết hợp giữa lớp chặn chủ động (inline) trước Data Center của ISFW với tầm nhìn thụ động qua SPAN trên toàn bộ Core Network của Sophos NDR.'
          }
        ],
        shortDescription:
          'Sophos Firewall (Internal / ISFW) bổ sung lớp tường lửa phân đoạn Đông–Tây ngay trước Data Center, kết hợp hiệu năng Xstream FastPath, IPS, Application Control và Security Heartbeat™ để chặn đứng di chuyển ngang và ransomware từ LAN/Wi-Fi/VPN/IoT vào máy chủ lõi.',
        highlights: [
          'Vi-phân đoạn Đông–Tây (East–West Micro-Segmentation) giữa Core Switch và Server Zone: kiểm soát chi tiết từng cổng/ứng dụng (SMB, RDP, SQL, API) vào Data Center.',
          'Kiến trúc Xstream FastPath + Flow Processor duy trì thông lượng 10G độ trễ thấp cho lưu lượng máy chủ hợp lệ trong khi vẫn soi sâu IPS & Zero-Day cho kết nối rủi ro.',
          'Tích hợp Security Heartbeat™ & Active Threat Response: tự động cắt truy cập tới Server Zone ngay lập tức nếu máy trạm LAN, thiết bị Wi-Fi hoặc phiên VPN có dấu hiệu nhiễm mã độc.'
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
        deviceType: 'Cảm biến Phát hiện & Phản ứng Mối đe dọa Mạng (Passive NDR Sensor)',
        deploymentLocation:
          'Vùng Out-of-Band NDR Pod (cạnh Core Network) — triển khai thụ động ngoài luồng chính (Out-of-band) cạnh Core Switch qua cổng SPAN / Port Mirror (cảm biến máy ảo VMware/Hyper-V/KVM/AWS hoặc thiết bị chuyên dụng).',
        role:
          'Tiếp nhận bản sao lưu lượng một chiều (Read-Only) từ Core Switch nên không chèn vào đường truyền sản xuất và không gây độ trễ (zero latency). Có thể vận hành độc lập trên Sophos Fusion (không bắt buộc có XDR/MDR trước) hoặc kết hợp Sophos XDR / MDR / MDR Plus trên Unified Context Lake và phối hợp với Sophos Firewall / Sophos Switch qua Active Threat Response & Security Heartbeat.',
        protectsOrMonitors:
          'Giám sát sâu lưu lượng Đông–Tây (East–West) xuyên suốt Core Network, Server Zone, Office LAN, Wireless Zone và vùng IoT / OT & Legacy; phân tích đặc trưng phiên mã hóa TLS/HTTPS bằng Deep Learning và tạo tầm nhìn an ninh cho các thiết bị không cài agent (camera IP, máy in, cảm biến OT/PLC, hệ thống Legacy OS cũ).',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'SPAN / Port Mirror (Thụ động)',
            direction: 'Nhận bản sao một chiều từ Core Switch',
            description:
              'Nhận dữ liệu lưu lượng sao chép để phân tích hành vi mạng nội bộ mà không ảnh hưởng băng thông hay tính sẵn sàng.'
          },
          {
            nodeId: 'iot-ot-devices',
            linkType: 'Giám sát thụ động qua SPAN (Agentless)',
            direction: 'Phân tích lưu lượng IoT / OT từ Core Switch',
            description:
              'Phát hiện thiết bị IoT/OT bị chiếm quyền, giao thức công nghiệp bất thường, quét mạng và kết nối C2 mã hóa mà không cần cài agent.'
          },
          {
            nodeId: 'legacy-systems',
            linkType: 'Giám sát thụ động qua SPAN (Agentless)',
            direction: 'Phân tích lưu lượng hệ thống Legacy từ Core Switch',
            description:
              'Lấp đầy điểm mù cho máy chủ/hệ điều hành cũ không thể cài Endpoint Agent hoặc chưa thể vá lỗ hổng ngay.'
          }
        ],
        shortDescription:
          'Sophos NDR lấp đầy điểm mù của tường lửa biên bằng cách quan sát toàn bộ giao tiếp nội bộ và lưu lượng mã hóa, vận hành độc lập trên Sophos Fusion (không cần XDR/MDR trước) hoặc gửi telemetry trực tiếp về Unified Context Lake cho Sophos XDR / MDR / MDR Plus.',
        highlights: [
          'Triển khai thụ động (Out-of-band) qua SPAN / Port Mirror từ Core Switch: zero latency, không ảnh hưởng vận hành đường truyền.',
          'Phát hiện di chuyển ngang (SMB/RDP, quét cổng), kênh C2 trong lưu lượng mã hóa TLS và bất thường từ thiết bị không cài agent (IoT/OT).',
          'Hỗ trợ triển khai độc lập không cần XDR/MDR trước, đồng thời phối hợp linh hoạt với Sophos XDR/MDR, Sophos Firewall và Sophos Switch qua Active Threat Response / Security Heartbeat để cô lập mối đe dọa.'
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
        deviceType: 'Cụm Máy chủ Trung tâm Dữ liệu & Ứng dụng Nội bộ (Data Center)',
        deploymentLocation:
          'Phân vùng Server Zone (Data Center) tách biệt, nằm phía sau lớp bảo vệ inline của Sophos Firewall (Internal / ISFW) kết nối từ Core Switch.',
        role:
          'Lưu trữ cơ sở dữ liệu, hệ thống ERP/CRM, Active Directory và ứng dụng nghiệp vụ trọng yếu — mục tiêu ưu tiên cao nhất của ransomware và hành vi leo thang đặc quyền trong mạng nội bộ.',
        protectsOrMonitors:
          'Được bảo vệ inline ở lớp phân đoạn Đông–Tây bởi Sophos Firewall (Internal / ISFW) chống xâm nhập & di chuyển ngang từ LAN/Wi-Fi/VPN/IoT, bảo vệ biên Bắc–Nam qua Firewall biên và giám sát giao tiếp Đông–Tây qua bản sao SPAN trên Sophos NDR.',
        connectedComponents: [
          {
            nodeId: 'internal-firewall',
            linkType: 'Protected DC Trunk (ISFW)',
            direction: 'Hai chiều (ISFW → Data Center)',
            description:
              'Kết nối qua Sophos Firewall (Internal) thực thi kiểm soát IPS, Application Control, Security Heartbeat™ và vi-phân đoạn Đông–Tây trước khi chạm tới máy chủ.'
          }
        ],
        shortDescription:
          'Vùng hạ tầng máy chủ lõi chứa tài sản dữ liệu quan trọng nhất của doanh nghiệp, được cách ly bởi Sophos Firewall (Internal) để chặn đứng ransomware/di chuyển ngang và kết hợp giám sát thụ động qua SPAN bởi Sophos NDR.',
        highlights: [
          'Được bảo vệ trực tiếp bởi Sophos Firewall (Internal / ISFW): chỉ cho phép lưu lượng hợp lệ qua IPS, App Control và Security Heartbeat™ vào Data Center.',
          'Mọi phiên truy cập RDP, SMB, cơ sở dữ liệu tới Server Zone đều được ISFW kiểm soát inline và Sophos NDR soi chiếu dấu hiệu bất thường qua SPAN.',
          'Sẵn sàng mở rộng Phase 2 với Server Protection (Sophos Endpoint + Lockdown), ZTNA và lưu log kiểm toán Next-Gen SIEM.'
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
        deviceType: 'Thiết bị Chuyển mạch Lớp Truy cập Quản lý Cloud (Sophos Switch)',
        deploymentLocation:
          'Tủ mạng khu vực văn phòng (Office Network / LAN), kết nối uplink lên Core Switch và phân phối cổng mạng trực tiếp xuống bàn làm việc người dùng.',
        role:
          'Cung cấp kết nối Ethernet tốc độ cao, tách VLAN phòng ban, xác thực cổng 802.1X / DHCP Snooping và thực thi cô lập cổng LAN tự động khi nhận tín hiệu Security Heartbeat hoặc phản ứng từ hệ thống bảo mật.',
        protectsOrMonitors:
          'Kiểm soát và bảo vệ điểm truy cập vật lý (Layer 2) trong vùng Office Network, ngăn thiết bị nhiễm mã độc tự ý lây lan ngang trong cùng dải mạng văn phòng.',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'LAN Distribution',
            direction: 'Hai chiều (Uplink)',
            description: 'Nhận kết nối phân phối từ Core Switch và chuyển lưu lượng qua kiểm soát VLAN.'
          },
          {
            nodeId: 'wired-users',
            linkType: 'Access VLAN',
            direction: 'Hai chiều (User Endpoints)',
            description: 'Kết nối trực tiếp tới máy trạm nhân viên, điện thoại IP và thiết bị văn phòng.'
          }
        ],
        shortDescription:
          'Sophos Switch ở lớp truy cập giúp chuẩn hóa quản trị đa chi nhánh từ xa trên Sophos Fusion, đồng thời đưa năng lực phòng thủ đồng bộ (Synchronized Security) xuống tận từng cổng mạng vật lý.',
        highlights: [
          'Quản trị tập trung VLAN, cấu hình cổng và giám sát trạng thái thiết bị từ xa qua Sophos Fusion.',
          'Hỗ trợ các phiên bản 8 / 24 / 48 cổng với PoE/PoE+ cấp nguồn cho thiết bị văn phòng và camera/AP.',
          'Phối hợp cùng Sophos Firewall và Sophos Endpoint để tự động chuyển cổng thiết bị rủi ro sang VLAN cách ly.'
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
        deviceType: 'Máy trạm Nhân viên & Thiết bị Văn phòng Có dây (Wired LAN)',
        deploymentLocation:
          'Khu vực làm việc văn phòng (Office Network), đấu nối trực tiếp vào cổng mạng của Access Switch theo từng VLAN phòng ban.',
        role:
          'Nhóm người dùng và máy trạm vận hành hằng ngày (kế toán, hành chính, kỹ thuật) truy cập ứng dụng tại Server Zone và dịch vụ Internet / SaaS.',
        protectsOrMonitors:
          'Lưu lượng ra ngoài của nhóm người dùng được Sophos Firewall kiểm soát tại biên; mọi kết nối nội bộ vào Server Zone hoặc quét ngang LAN được Access Switch phân tách và Sophos NDR giám sát qua SPAN.',
        connectedComponents: [
          {
            nodeId: 'access-switch',
            linkType: 'Access VLAN',
            direction: 'Hai chiều (Wired LAN)',
            description: 'Kết nối dây Ethernet vào Access Switch để truy cập mạng nội bộ và Internet.'
          }
        ],
        shortDescription:
          'Nhóm máy tính để bàn và thiết bị văn phòng kết nối có dây là điểm tiếp xúc thường xuyên với email, tệp tin và ứng dụng nội bộ, đóng vai trò mắt xích quan trọng trong chuỗi bảo vệ đa lớp.',
        highlights: [
          'Truy cập tài nguyên Data Center và Internet qua lớp kiểm soát VLAN của Access Switch và Sophos Firewall.',
          'Hành vi kết nối bất thường từ máy trạm (như dò quét SMB/RDP sang Server Zone) được Sophos NDR phát hiện thụ động.',
          'Sẵn sàng nâng cấp Phase 2 với Sophos Endpoint (Security Heartbeat), Sophos Email và Workspace Protection (ZTNA).'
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
        deviceType: 'Điểm Phát sóng Wi-Fi 6 / 6E Quản lý Cloud (Sophos AP6 Series)',
        deploymentLocation:
          'Vùng Wireless Zone phủ sóng cho không gian làm việc linh hoạt, phòng họp và khu vực khách; nhận dữ liệu và nguồn PoE+ từ Core Switch.',
        role:
          'Cung cấp kết nối không dây băng thông cao chuẩn Wi-Fi 6/6E, phân tách SSID/VLAN riêng biệt cho nhân viên (WPA3-Enterprise / 802.1X), khách vãng lai (Captive Portal) và thiết bị IoT, đồng thời cảnh báo điểm phát sóng giả mạo (Rogue AP).',
        protectsOrMonitors:
          'Bảo vệ lớp truy cập không dây trong Wireless Zone, ngăn thiết bị khách đi lạc vào mạng nội bộ và chuyển toàn bộ lưu lượng về Core Switch để Firewall / NDR kiểm tra.',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'PoE+ Trunk',
            direction: 'Hai chiều + Cấp nguồn PoE+',
            description: 'Nhận nguồn PoE+ và truyền tải các VLAN SSID về trục chuyển mạch lõi.'
          },
          {
            nodeId: 'wireless-clients',
            linkType: 'Wi-Fi 6 / 6E',
            direction: 'Hai chiều (Wireless)',
            description: 'Phát sóng và xác thực kết nối không dây cho laptop, tablet và smartphone.'
          }
        ],
        shortDescription:
          'Sophos AP6 Series giúp doanh nghiệp triển khai Wi-Fi 6/6E không cần controller vật lý tại chỗ, quản trị đồng nhất trên Sophos Fusion cùng Sophos Firewall và Sophos Switch.',
        highlights: [
          'Quản lý cấu hình SSID, phân tách VLAN khách – nội bộ – IoT và theo dõi nhiễu sóng tập trung trên Sophos Fusion.',
          'Hỗ trợ xác thực WPA3-Enterprise / RADIUS / Entra ID cho nhân viên và Captive Portal cô lập cho khách.',
          'Cấp nguồn gọn nhẹ qua PoE+ từ Switch và cảnh báo phát hiện Rogue AP lân cận văn phòng.'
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
        deviceType: 'Thiết bị Di động, Laptop Hybrid & Khách (Wireless Clients)',
        deploymentLocation:
          'Không gian Wireless Zone (laptop nhân viên di chuyển giữa văn phòng và bên ngoài, điện thoại thông minh, máy tính bảng và thiết bị không cài agent).',
        role:
          'Nhóm thiết bị có tính di động cao, thường xuyên kết nối đa mạng bên ngoài trước khi quay lại Wi-Fi doanh nghiệp — dễ mang theo rủi ro mã độc, phishing hoặc thiết bị BYOD chưa tuân thủ.',
        protectsOrMonitors:
          'Được kiểm soát phân tách SSID/VLAN qua Wireless AP6, lọc truy cập Internet tại Sophos Firewall và giám sát bất thường giao tiếp nội bộ bởi Sophos NDR ngay cả với thiết bị di động không cài agent.',
        connectedComponents: [
          {
            nodeId: 'wireless-ap',
            linkType: 'Wi-Fi 6 / 6E',
            direction: 'Hai chiều (Wireless)',
            description: 'Kết nối không dây qua Sophos AP6 theo đúng phân vùng SSID và chính sách xác thực.'
          }
        ],
        shortDescription:
          'Đại diện cho lực lượng làm việc di động và thiết bị BYOD trong doanh nghiệp hiện đại, đòi hỏi cơ chế tách mạng thông minh tại Wi-Fi và giám sát lưu lượng liên tục.',
        highlights: [
          'Phân luồng tự động vào SSID nhân viên (802.1X) hoặc SSID khách cô lập ngay tại điểm phát sóng AP6.',
          'Lưu lượng mã hóa và hành vi kết nối bất thường từ thiết bị di động/BYOD được Sophos NDR theo dõi qua SPAN.',
          'Sẵn sàng mở rộng Phase 2 với Sophos Endpoint cho laptop và ZTNA / Workspace Protection cho truy cập ứng dụng.'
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
        deviceType: 'Thiết bị IoT Văn phòng & Cảm biến / Bộ điều khiển OT (Không cài Agent)',
        deploymentLocation:
          'Vùng IoT / OT & Legacy Zone (tách VLAN riêng phía dưới Core Switch, đặt cạnh Legacy Systems) — gồm Camera IP giám sát, máy in mạng, cảm biến thông minh và bộ điều khiển PLC / SCADA công nghiệp.',
        role:
          'Vận hành hạ tầng vật lý, giám sát an ninh tòa nhà, thiết bị in ấn và dây chuyền sản xuất 24/7. Nhóm thiết bị này sử dụng firmware nhúng đóng và phần cứng chuyên dụng nên không thể cài đặt Endpoint Agent bảo mật.',
        protectsOrMonitors:
          'Được phân tách VLAN cô lập tại Core Switch và giám sát thụ động qua SPAN bởi Sophos NDR — quan sát mọi lưu lượng ra/vào mà không cần agent và không gây gián đoạn dây chuyền vận hành (zero downtime).',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'OT / IoT Isolated VLAN',
            direction: 'Hai chiều + Nhân bản SPAN → NDR',
            description:
              'Tách VLAN riêng tại Core Switch để cô lập thiết bị IoT/OT khỏi vùng Office LAN và Server Zone, đồng thời sao chép lưu lượng qua cổng SPAN.'
          },
          {
            nodeId: 'ndr',
            linkType: 'Giám sát thụ động qua SPAN (Agentless)',
            direction: 'Nhận bản sao một chiều từ Core Switch',
            description:
              'Sophos NDR phân tích hành vi mạng của Camera IP, Printer, Smart Sensors & PLC/SCADA qua bản sao SPAN với độ trễ bằng 0 và không cần cài phần mềm lên thiết bị.'
          }
        ],
        shortDescription:
          'Camera IP, máy in mạng, cảm biến thông minh (Smart Sensors) và bộ điều khiển PLC/SCADA là nhóm tài sản dễ trở thành bàn đạp tấn công nội bộ vì không thể cài Endpoint Agent. Sophos NDR lấp đầy điểm mù này bằng phân tích thụ động qua SPAN.',
        highlights: [
          'Vì sao không cài được Agent: Camera IP, máy in, cảm biến IoT và PLC/SCADA chạy firmware đóng, giới hạn CPU/RAM và yêu cầu vận hành liên tục không cho phép cài phần mềm ngoài hay khởi động lại.',
          'Giám sát thụ động không downtime: Core Switch nhân bản lưu lượng VLAN IoT/OT qua cổng SPAN sang Sophos NDR (Out-of-band), hoàn toàn không chèn vào đường truyền sản xuất.',
          'Phát hiện sớm thiết bị IoT bị chiếm quyền làm botnet, truy vấn giao thức công nghiệp bất thường (Modbus/OPC-UA), quét ngang sang Server Zone và kết nối C2 mã hóa.'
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
        deviceType: 'Hệ thống & Máy chủ Legacy (HĐH Cũ / Thiết bị Chuyên dụng Không cài Agent)',
        deploymentLocation:
          'Vùng IoT / OT & Legacy Zone — tách VLAN kiểm soát chặt chẽ trực tiếp từ Core Switch (đặt cạnh IoT & OT Devices), chứa các máy chủ hệ điều hành cũ (End-of-Life) hoặc trạm điều khiển thiết bị y tế, sản xuất đặc thù.',
        role:
          'Duy trì phần mềm nghiệp vụ kế thừa, hệ thống chẩn đoán y tế hoặc trạm vận hành nhà máy gắn chặt với hệ điều hành đời cũ — không tương thích Endpoint Agent hiện đại và chưa thể tạm dừng để nâng cấp hoặc vá lỗ hổng ngay.',
        protectsOrMonitors:
          'Được Sophos NDR giám sát thụ động qua SPAN từ Core Switch nhằm phát hiện sớm hành vi khai thác SMB/RDP, leo thang đặc quyền và phát tán ransomware mà không chạm vào hệ điều hành gốc.',
        connectedComponents: [
          {
            nodeId: 'core-switch',
            linkType: 'Legacy & OT VLAN',
            direction: 'Hai chiều + Nhân bản SPAN → NDR',
            description:
              'Core Switch kết nối trực tiếp Legacy Systems trên VLAN riêng biệt khỏi mạng văn phòng và nhân bản toàn bộ gói tin qua cổng SPAN sang Sophos NDR.'
          },
          {
            nodeId: 'ndr',
            linkType: 'Giám sát thụ động qua SPAN',
            direction: 'Nhận bản sao một chiều từ Core Switch',
            description:
              'Sophos NDR phát hiện lưu lượng SMB/RDP bất thường, dò quét lỗ hổng cũ và dấu hiệu ransomware trên máy chủ Legacy mà không cần cài agent.'
          }
        ],
        shortDescription:
          'Các máy chủ hệ điều hành cũ và hệ thống chuyên dụng y tế/sản xuất thường là mục tiêu ưa thích của ransomware vì không thể cài Endpoint Agent và tồn tại lỗ hổng chưa thể vá ngay. Sophos NDR bảo vệ từ lớp mạng thông qua giám sát SPAN.',
        highlights: [
          'Thách thức thực tế: Máy chủ OS cũ (hết vòng đời hỗ trợ) hoặc máy trạm chuyên dụng y tế/sản xuất không thể cài agent mới do xung đột phần mềm/driver và không thể vá lỗi lập tức vì ràng buộc vận hành.',
          'Giám sát hành vi SMB/RDP & Ransomware thụ động qua SPAN: Sophos NDR phát hiện dò quét cổng, brute-force RDP, khai thác SMB cũ và mã hóa từ xa ngay trên bản sao lưu lượng mạng.',
          'Kết hợp cô lập VLAN trên Core Switch & Sophos Firewall giúp giảm thiểu bề mặt tấn công, đồng thời sẵn sàng đưa telemetry về XDR / MDR 24/7 và Next-Gen SIEM.'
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
        viTitle: 'Phân đoạn Đông–Tây: Core Switch → Sophos Firewall (Internal) → Server Zone',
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
