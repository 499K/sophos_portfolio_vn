window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — Mô hình 3: Triển khai Sophos ZTNA với Microsoft Entra ID & Active Directory
 * Minh họa chính xác luồng kết nối 6 bước cho External Users (Agent & Agentless Protected Browser),
 * đồng bộ Entra ID / On-Premises Active Directory, Device Health và ZTNA Outbound 443.
 * Declarative topology registered into SP.ModelRegistry (legacy global: SP.ZTNA_3D).
 */
(function (SP) {
  'use strict';

  var BADGE_BLUE = { stroke: '#005BC8', dot: '#005BC8', bgFill: '#EFF6FF', textFill: '#1E3A8A' };
  var BADGE_RED = { stroke: '#DC2626', dot: '#DC2626', bgFill: '#FEF2F2', textFill: '#991B1B' };
  var BADGE_SLATE = { stroke: '#64748B', dot: '#64748B', bgFill: '#F8FAFC', textFill: '#334155' };

  function mkBadge(text, style) {
    return {
      text: text,
      stroke: style.stroke,
      dot: style.dot,
      bgFill: style.bgFill,
      textFill: style.textFill
    };
  }

  var ZTNA_SCENARIOS = {
    'entra-healthy': {
      id: 'entra-healthy',
      tone: 'green',
      buttonLabel: '● Entra ID + Health Xanh',
      shortLabel: '● Entra ID',
      cardBadge: 'ENTRA ID · HEALTH XANH',
      title: 'Entra ID (SSO/MFA) + Health Xanh — Kết nối thông suốt',
      statusSummary:
        'Xác thực Microsoft Entra ID + thiết bị Xanh → thiết lập kết nối mã hóa mTLS qua Outbound 443.',
      actions: [
        {
          component: 'Microsoft Entra ID',
          text: 'Xác thực SSO + MFA, Conditional Access; đồng bộ nhóm lên Sophos Fusion.'
        },
        {
          component: 'Endpoint + Fusion',
          text: 'Kiểm tra Heartbeat™ Xanh liên tục; cấp quyền Agent (mTLS) hoặc Agentless Web.'
        },
        {
          component: 'Cloud PoP & Gateway',
          text: 'Gateway mở Outbound 443 (không mở cổng Inbound), chỉ cấp quyền đúng từng ứng dụng.'
        }
      ],
      badgeOverrides: {
        'conn-ad-sync': mkBadge('Hybrid Entra Connect', BADGE_SLATE),
        'conn-gateway-ad': mkBadge('Kênh AD (Dự phòng)', BADGE_SLATE)
      },
      nodeStates: {
        'entra-id': 'protected',
        'sophos-fusion': 'protected',
        'ext-agent-user': 'protected',
        'ext-byod-user': 'protected',
        'ztna-cloud-pop': 'protected',
        'ztna-gateway': 'protected',
        'internal-web-apps': 'protected',
        'internal-rdp-ssh': 'protected'
      },
      zoneStates: {
        'zone-idp': 'protected',
        'zone-fusion': 'protected',
        'zone-ztna': 'protected',
        'zone-corporate': 'protected'
      },
      highlightNodeIds: [
        'entra-id',
        'sophos-fusion',
        'ext-agent-user',
        'ext-byod-user',
        'ztna-cloud-pop',
        'ztna-gateway',
        'internal-web-apps',
        'internal-rdp-ssh'
      ],
      highlightConnIds: [
        'conn-idp-fusion',
        'conn-user-idp-auth',
        'conn-user-health',
        'conn-fusion-policy',
        'conn-agent-pop',
        'conn-byod-pop',
        'conn-gateway-outbound',
        'conn-gateway-web',
        'conn-gateway-rdp'
      ]
    },
    'ad-onprem': {
      id: 'ad-onprem',
      tone: 'blue',
      buttonLabel: '◆ Active Directory (AD IdP)',
      shortLabel: '◆ On-Prem AD',
      cardBadge: 'ON-PREM AD · ZTNA 2.1+',
      title: 'Active Directory tại chỗ làm IdP (ZTNA 2.1+)',
      statusSummary:
        'Dùng trực tiếp Active Directory tại chỗ không cần Entra ID; xác thực kèm Email OTP.',
      actions: [
        {
          component: 'AD Sync (On-Prem AD)',
          text: 'Đồng bộ Security Group từ Domain Controller (single-domain) lên Sophos Fusion.'
        },
        {
          component: 'Gateway ↔ AD Nội bộ',
          text: 'Cloud PoP chuyển yêu cầu qua Outbound 443 để Gateway xác thực AD + Email OTP.'
        },
        {
          component: 'Broker & Private Apps',
          text: 'Đạt AD + Health Xanh → mở mTLS tới đúng Web / ERP hoặc RDP / SSH theo nhóm.'
        }
      ],
      badgeOverrides: {
        'conn-idp-fusion': mkBadge('Tùy chọn (Cloud IdP)', BADGE_SLATE),
        'conn-user-idp-auth': mkBadge('Chuyển từ Cloud PoP', BADGE_SLATE),
        'conn-fusion-policy': mkBadge('④ AD Group Policy', BADGE_BLUE),
        'conn-ad-sync': mkBadge('① AD Sync → Fusion', BADGE_BLUE),
        'conn-agent-pop': mkBadge('①⑤ mTLS (AD IdP)', BADGE_BLUE),
        'conn-byod-pop': mkBadge('①⑤ Agentless (AD Auth)', BADGE_BLUE),
        'conn-gateway-ad': mkBadge('②b Direct AD + OTP Auth', BADGE_BLUE),
        'conn-gateway-rdp': mkBadge('⑥ RDP / SSH (Nhóm AD)', BADGE_BLUE)
      },
      nodeStates: {
        'onprem-ad': 'protected',
        'sophos-fusion': 'protected',
        'ztna-gateway': 'protected',
        'ztna-cloud-pop': 'protected',
        'ext-agent-user': 'protected',
        'internal-web-apps': 'protected',
        'internal-rdp-ssh': 'protected'
      },
      zoneStates: {
        'zone-fusion': 'protected',
        'zone-ztna': 'protected',
        'zone-corporate': 'protected'
      },
      highlightNodeIds: [
        'onprem-ad',
        'sophos-fusion',
        'ztna-cloud-pop',
        'ztna-gateway',
        'ext-agent-user',
        'ext-byod-user',
        'internal-web-apps',
        'internal-rdp-ssh'
      ],
      highlightConnIds: [
        'conn-ad-sync',
        'conn-user-health',
        'conn-fusion-policy',
        'conn-gateway-ad',
        'conn-agent-pop',
        'conn-byod-pop',
        'conn-gateway-outbound',
        'conn-gateway-web',
        'conn-gateway-rdp'
      ]
    },
    'health-red': {
      id: 'health-red',
      tone: 'red',
      buttonLabel: '■ Health ĐỎ: Thu hồi tức thì',
      shortLabel: '■ Health ĐỎ',
      cardBadge: 'CÔ LẬP ĐỎ · ZERO TRUST',
      title: 'Device Health ĐỎ — Thu hồi Đường hầm ZTNA Tức thì',
      statusSummary:
        'Máy nhiễm mã độc dù đã qua MFA → ngắt mTLS ngay, giữ ứng dụng & AD nội bộ an toàn.',
      actions: [
        {
          component: 'Sophos Endpoint',
          text: 'Chặn mã độc tại chỗ và phát ngay tín hiệu Health ĐỎ về Sophos Fusion.'
        },
        {
          component: 'Cloud PoP & Gateway',
          text: 'Thu hồi tức thì mTLS; chặn Web / ERP và ngắt phiên RDP / SSH.'
        },
        {
          component: 'Apps & On-Prem AD',
          text: 'Ứng dụng và Active Directory nội bộ tách biệt hoàn toàn (không mở cổng Inbound).'
        }
      ],
      badgeOverrides: {
        'conn-user-health': mkBadge('③ Health: ĐỎ ✕ (Thu hồi)', BADGE_RED),
        'conn-fusion-policy': mkBadge('④ Lệnh Chặn Policy ĐỎ', BADGE_RED),
        'conn-agent-pop': mkBadge('Ngắt kết nối mTLS ✕', BADGE_RED),
        'conn-gateway-web': mkBadge('Chặn truy cập Web/ERP', BADGE_RED),
        'conn-gateway-rdp': mkBadge('Ngắt phiên RDP/SSH ✕', BADGE_RED),
        'conn-gateway-ad': mkBadge('Cô lập truy cập AD', BADGE_SLATE)
      },
      nodeStates: {
        'ext-agent-user': 'compromised',
        'sophos-fusion': 'protected',
        'ztna-cloud-pop': 'protected',
        'ztna-gateway': 'protected',
        'onprem-ad': 'protected',
        'internal-web-apps': 'protected',
        'internal-rdp-ssh': 'protected'
      },
      zoneStates: {
        'zone-fusion': 'protected',
        'zone-ztna': 'protected',
        'zone-corporate': 'protected'
      },
      highlightNodeIds: [
        'ext-agent-user',
        'sophos-fusion',
        'ztna-cloud-pop',
        'ztna-gateway',
        'onprem-ad',
        'internal-web-apps',
        'internal-rdp-ssh'
      ],
      highlightConnIds: [
        'conn-user-health',
        'conn-fusion-policy',
        'conn-agent-pop',
        'conn-gateway-outbound',
        'conn-gateway-web',
        'conn-gateway-rdp'
      ]
    }
  };

  var ZTNA_MATRIX = {
    type: 'comparison-matrix',
    title: 'Đối chiếu Kiến trúc Triển khai Sophos ZTNA',
    subtitle: 'So sánh nhanh IdP, Client, Gateway và VPN cũ.',
    columns: ['Hạng mục', 'Phương án 1', 'Phương án 2'],
    rows: [
      {
        cells: [
          'Identity (IdP)',
          'Microsoft Entra ID: Cloud SSO + MFA + Conditional Access (hỗ trợ Hybrid AD).',
          'Active Directory tại chỗ (2.1+): AD Sync nhóm + xác thực DC nội bộ kèm Email OTP.'
        ]
      },
      {
        cells: [
          'Client User',
          'ZTNA Agent + Endpoint: Kết nối mã hóa mTLS cho Web, RDP, SSH, ERP + kiểm tra Health.',
          'Protected Browser (Agentless): BYOD/Nhà thầu truy cập Web + DLP chống copy/tải.'
        ]
      },
      {
        cells: [
          'ZTNA Gateway',
          'ZTNAaaS: Cloud PoP trung gian + Gateway nội bộ mở Outbound 443 (không mở cổng Inbound).',
          'Hạ tầng chạy Gateway: VM ESXi / Hyper-V / Cloud hoặc bật ngay trên Sophos Firewall.'
        ]
      },
      {
        cells: [
          'ZTNA vs. VPN',
          'Sophos ZTNA: Ẩn IP/cổng, cấp quyền đúng từng App, tự ngắt ngay khi Health Đỏ.',
          'VPN cũ: Mở dải LAN phẳng, lộ cổng WAN, dễ bị lây lan ngang.'
        ]
      }
    ]
  };

  var topology = {
    meta: {
      id: 'ztna-identity',
      tabId: 'network3d',
      tabTitle: 'Mô hình Triển khai',
      title: 'Triển khai Sophos ZTNA với Microsoft Entra ID & Active Directory',
      eyebrow: 'SOPHOS WORKSPACE PROTECTION · ZERO TRUST',
      inspectorTitle: 'Kiến trúc ZTNA: Entra ID & Active Directory',
      solutionsHud: 'Sophos ZTNA · Protected Browser · Endpoint · Entra ID · Active Directory',
      stageViewBox: '0 0 1580 980',
      badge: 'ZERO TRUST NETWORK ACCESS',
      hideFutureLayers: true,
      ztnaScenarios: ZTNA_SCENARIOS,
      ztnaMatrix: ZTNA_MATRIX,
      subtitle:
        'Luồng kết nối 6 bước Sophos ZTNA cho External Users qua Entra ID hoặc Active Directory.',
      summaryBullets: [
        'External Users: ZTNA Agent (Web/RDP/SSH) & Protected Browser (BYOD/Web).',
        'Identity (IdP): Microsoft Entra ID (SSO/MFA) hoặc Active Directory tại chỗ (2.1+).',
        'Device Health: Sophos Fusion đối chiếu Security Heartbeat™ Xanh liên tục.',
        'Không mở cổng Inbound: ZTNA Gateway mở Outbound 443 lên Cloud PoP, không lộ dải LAN.'
      ],
      quickStepsTitle: 'Quy trình Kết nối 6 Bước cho External Users',
      quickListTitle: 'Thành phần Trong Luồng ZTNA',
      quickComponentOrder: [
        'ext-agent-user',
        'ext-byod-user',
        'entra-id',
        'onprem-ad',
        'sophos-fusion',
        'ztna-cloud-pop',
        'ztna-gateway',
        'internal-web-apps',
        'internal-rdp-ssh'
      ],
      quickSteps: [
        '① Yêu cầu & ② IdP: User gọi FQDN → Cloud PoP điều hướng MFA qua Microsoft Entra ID hoặc AD tại chỗ.',
        '③ Health & ④ Policy: Sophos Fusion đối chiếu Nhóm người dùng + Security Heartbeat™ Xanh.',
        '⑤ Outbound 443 & ⑥ App-Level: Gateway không mở cổng Inbound; chỉ cấp đúng App và cắt ngay nếu Đỏ.'
      ],
      legend: [
        { kind: 'ztna', label: '①⑤⑥ Kết nối mã hóa mTLS & Truy cập Ứng dụng (ZTNA)', color: '#7C3AED' },
        { kind: 'sdwan', label: '⑤ Kênh Gateway Outbound 443 (Không mở cổng Inbound)', color: '#0284C7' },
        { kind: 'heartbeat', label: '③ Device Health & Tự động thu hồi khi Đỏ', color: '#059669' },
        { kind: 'telemetry', label: 'AD Sync / Entra ID Group Sync & Policy Sync', color: '#4F46E5' }
      ]
    },

    inspectorWidgets: [ZTNA_MATRIX],

    simulator: {
      id: 'ztna-mode',
      label: 'Kịch bản ZTNA:',
      queryParam: 'sim',
      defaultState: 'entra-healthy',
      states: [
        ZTNA_SCENARIOS['entra-healthy'],
        ZTNA_SCENARIOS['ad-onprem'],
        ZTNA_SCENARIOS['health-red']
      ]
    },

    layers: [
      {
        id: 'identity',
        label: 'Entra ID / AD',
        viLabel: 'Identity Provider (Microsoft Entra ID & Active Directory)',
        color: '#2563EB',
        defaultVisible: true,
        productId: 'sophos-workspace-protection'
      },
      {
        id: 'fusion',
        label: 'Sophos Fusion',
        viLabel: 'Sophos Fusion (Policy & Device Health)',
        color: '#6D28D9',
        defaultVisible: true,
        productId: null
      },
      {
        id: 'external',
        label: 'External Users',
        viLabel: 'External Users (ZTNA Agent & Protected Browser BYOD)',
        color: '#0284C7',
        defaultVisible: true,
        productId: 'sophos-endpoint'
      },
      {
        id: 'ztna',
        label: 'ZTNA Broker',
        viLabel: 'Sophos Cloud PoP & ZTNA Outbound Gateway',
        color: '#7C3AED',
        defaultVisible: true,
        productId: 'sophos-workspace-protection'
      },
      {
        id: 'apps',
        label: 'Private Apps',
        viLabel: 'Ứng dụng Nội bộ (Web / ERP / RDP / SSH)',
        color: '#059669',
        defaultVisible: true,
        productId: 'sophos-workspace-protection'
      }
    ],

    zones: [
      {
        id: 'zone-idp',
        label: 'CLOUD IDENTITY PROVIDER (ENTRA ID)',
        badge: 'CLOUD IDENTITY (IdP)',
        rightBadge: 'OIDC · MFA',
        tagLabel: 'MICROSOFT ENTRA ID · SSO & CONDITIONAL ACCESS',
        headerPos: 'top',
        svgRect: [176, 22, 540, 188, 24],
        accentBg: '#EFF6FF',
        color: '#EFF6FF',
        borderColor: '#2563EB',
        badgeColor: '#2563EB',
        rightBadgeColor: '#1D4ED8'
      },
      {
        id: 'zone-fusion',
        label: 'SOPHOS FUSION CONTROL PLANE',
        badge: 'CLOUD CONTROL PLANE',
        rightBadge: 'SINGLE PANE',
        tagLabel: 'SOPHOS FUSION · ZTNA POLICY & DEVICE HEALTH',
        headerPos: 'top',
        svgRect: [864, 22, 540, 188, 24],
        accentBg: '#F5F3FF',
        color: '#F5F3FF',
        borderColor: '#6D28D9',
        badgeColor: '#6D28D9',
        rightBadgeColor: '#7C3AED'
      },
      {
        id: 'zone-external',
        label: 'EXTERNAL USERS (NGOÀI VĂN PHÒNG)',
        badge: 'EXTERNAL USERS',
        rightBadge: 'WFH / BYOD',
        tagLabel: 'NGƯỜI DÙNG BÊN NGOÀI · AGENT & AGENTLESS',
        headerPos: 'bottom',
        svgRect: [36, 294, 356, 662, 24],
        accentBg: '#EFF6FF',
        color: '#EFF6FF',
        borderColor: '#0284C7',
        badgeColor: '#0284C7',
        rightBadgeColor: '#0369A1'
      },
      {
        id: 'zone-ztna',
        label: 'SOPHOS ZTNA BROKER & OUTBOUND GATEWAY',
        badge: 'SOPHOS ZTNA',
        rightBadge: '0 PORT',
        tagLabel: 'CLOUD BROKER & OUTBOUND GATEWAY',
        headerPos: 'bottom',
        svgRect: [592, 294, 336, 662, 24],
        accentBg: '#F5F3FF',
        color: '#F5F3FF',
        borderColor: '#7C3AED',
        badgeColor: '#7C3AED',
        rightBadgeColor: '#059669'
      },
      {
        id: 'zone-corporate',
        label: 'CORPORATE NETWORK & PRIVATE APPS',
        badge: 'CORPORATE INTERNAL',
        rightBadge: 'NO FLAT LAN',
        tagLabel: 'MẠNG NỘI BỘ · ACTIVE DIRECTORY & APPS NỘI BỘ',
        headerPos: 'bottom',
        svgRect: [1094, 294, 450, 662, 24],
        accentBg: '#ECFDF5',
        color: '#ECFDF5',
        borderColor: '#059669',
        badgeColor: '#047857',
        rightBadgeColor: '#059669'
      }
    ],

    nodes: [
      {
        id: 'entra-id',
        name: 'Microsoft Entra ID',
        shortLabel: 'Entra ID',
        badge: 'CLOUD IdP · MFA',
        layerId: 'identity',
        zoneId: 'zone-idp',
        modelType: 'idp-entra',
        iconKey: 'shield',
        productId: 'sophos-workspace-protection',
        svgPos: [446, 120],
        plaqueTitle: 'Microsoft Entra ID',
        plaqueSub: 'Cloud IdP · OIDC · MFA',
        accentColor: '#2563EB',
        coverageZoneIds: ['zone-idp', 'zone-fusion', 'zone-external'],
        relatedNodeIds: ['sophos-fusion', 'ext-agent-user'],
        relatedConnectionIds: ['conn-idp-fusion', 'conn-user-idp-auth'],
        deviceType: 'Cloud Identity Provider (SSO + MFA)',
        deploymentLocation:
          'Cloud Microsoft Entra ID; cấu hình App Registration (OIDC/SAML) với Sophos Fusion.',
        role:
          'Cung cấp danh sách User/Group và xác thực SSO + MFA cho External Users.',
        protectsOrMonitors:
          'Chỉ cấp phiên sau MFA & Conditional Access; hỗ trợ Hybrid Entra Connect từ AD tại chỗ.',
        connectedComponents: [
          {
            nodeId: 'ext-agent-user',
            linkType: 'SSO + MFA Challenge (OIDC / SAML)',
            direction: 'Hai chiều (External User ↔ Entra ID)',
            description: 'Xác thực đăng nhập + MFA và cấp token phiên ZTNA.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'User & Security Group Sync',
            direction: 'Đồng bộ Định danh (Entra ID ↔ Fusion)',
            description: 'Đồng bộ User/Group sang Sophos Fusion để gán policy.'
          }
        ],
        shortDescription:
          'Chuẩn hóa xác thực Cloud SSO, MFA và Conditional Access cho người dùng ZTNA.',
        highlights: [
          'App Registration gọn: Kết nối Entra ID Tenant với Fusion qua OIDC/SAML.',
          'Bắt buộc MFA & Access: Kiểm soát rủi ro đăng nhập ngay tại cửa vào.',
          'Linh hoạt Cloud/Hybrid: Dùng Cloud-only hoặc đồng bộ từ AD qua Entra Connect.'
        ],
        recommendedProducts: ['sophos-workspace-protection']
      },
      {
        id: 'sophos-fusion',
        name: 'Sophos Fusion',
        shortLabel: 'Sophos Fusion',
        badge: 'CONTROL PLANE',
        layerId: 'fusion',
        zoneId: 'zone-fusion',
        modelType: 'sophos-fusion',
        iconKey: 'fusion',
        productId: null,
        recommendedProducts: ['sophos-workspace-protection', 'sophos-endpoint', 'sophos-firewall'],
        svgPos: [1134, 120],
        plaqueTitle: 'Sophos Fusion',
        plaqueSub: 'ZTNA Policy · Health Hub',
        accentColor: '#6D28D9',
        coverageZoneIds: ['zone-fusion', 'zone-idp', 'zone-external', 'zone-ztna', 'zone-corporate'],
        relatedNodeIds: ['entra-id', 'ext-agent-user', 'ztna-cloud-pop', 'onprem-ad'],
        relatedConnectionIds: ['conn-idp-fusion', 'conn-user-health', 'conn-fusion-policy', 'conn-ad-sync'],
        deviceType: 'Cloud Control Plane · ZTNA & Device Health',
        deploymentLocation:
          'Nền tảng quản trị tập trung trên Cloud quản lý Tài nguyên, Policy ZTNA và Endpoint.',
        role:
          'Hợp nhất Group từ Entra ID/AD với Device Health để điều phối lệnh xuống Cloud PoP.',
        protectsOrMonitors:
          'Điều kiện kép Zero Trust: Phải đạt Đúng nhóm quyền + Security Heartbeat™ Xanh.',
        connectedComponents: [
          {
            nodeId: 'entra-id',
            linkType: 'Cloud Identity & Group Sync',
            direction: 'Hai chiều (Entra ID ↔ Fusion)',
            description: 'Đồng bộ nhóm Entra ID cho chính sách ZTNA.'
          },
          {
            nodeId: 'onprem-ad',
            linkType: 'AD Sync Tool (Single-Domain)',
            direction: 'Một chiều (On-Prem AD → Fusion)',
            description: 'Đồng bộ Security Group từ Domain Controller tại chỗ.'
          },
          {
            nodeId: 'ext-agent-user',
            linkType: 'Device Health Telemetry (Heartbeat™)',
            direction: 'Liên tục (Endpoint → Fusion)',
            description: 'Theo dõi trạng thái bảo mật thiết bị (Xanh / Vàng / Đỏ) theo thời gian thực.'
          },
          {
            nodeId: 'ztna-cloud-pop',
            linkType: 'Zero Trust Policy Push & Revocation',
            direction: 'Thực thi chính sách (Fusion → Cloud PoP)',
            description: 'Đẩy policy ứng dụng và cắt phiên tức thì khi Health Đỏ.'
          }
        ],
        shortDescription:
          'Trung tâm điều phối Danh tính, Device Health và ZTNA Gateway trên một màn hình.',
        highlights: [
          'Khai báo theo App: Quản trị theo FQDN/cổng thay vì dải IP mạng.',
          'Policy Danh tính + Health: Chặn tự động ngay nếu thiết bị báo Đỏ.',
          'Log truy cập tập trung: Ghi vết đầy đủ theo từng người dùng & ứng dụng.'
        ]
      },
      {
        id: 'ext-agent-user',
        name: 'Remote User (ZTNA Agent)',
        shortLabel: 'Remote User',
        badge: 'AGENT + HEALTH',
        layerId: 'external',
        zoneId: 'zone-external',
        modelType: 'remote-users-ep',
        iconKey: 'endpoint',
        productId: 'sophos-endpoint',
        svgPos: [214, 434],
        plaqueTitle: 'Remote User (Agent)',
        plaqueSub: 'ZTNA Agent + Endpoint',
        accentColor: '#0284C7',
        coverageZoneIds: ['zone-external', 'zone-idp', 'zone-fusion', 'zone-ztna'],
        relatedNodeIds: ['entra-id', 'sophos-fusion', 'ztna-cloud-pop'],
        relatedConnectionIds: ['conn-user-idp-auth', 'conn-user-health', 'conn-agent-pop'],
        deviceType: 'Laptop Từ xa · ZTNA Agent + Endpoint',
        deploymentLocation:
          'Thiết bị nhân viên làm việc ngoài văn phòng (WFH, di động, chi nhánh).',
        role:
          'Tự động nhận diện FQDN nội bộ, xác thực MFA, báo Device Health và thiết lập kết nối mTLS.',
        protectsOrMonitors:
          'Chống mã độc tại máy trạm (Endpoint) và ngắt kết nối ZTNA ngay khi thiết bị chuyển Đỏ.',
        connectedComponents: [
          {
            nodeId: 'entra-id',
            linkType: 'Xác thực Danh tính + MFA',
            direction: 'Hai chiều (User ↔ Cloud IdP)',
            description: 'Đăng nhập SSO và xác thực đa yếu tố qua Entra ID.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Device Health Telemetry',
            direction: 'Liên tục (Endpoint → Sophos Fusion)',
            description: 'Gửi trạng thái Xanh / Vàng / Đỏ làm điều kiện cấp quyền.'
          },
          {
            nodeId: 'ztna-cloud-pop',
            linkType: 'Mutual TLS (mTLS) Micro-Tunnel',
            direction: 'Hai chiều tới đúng Ứng dụng',
            description: 'Thiết lập kết nối mTLS vào Web, ERP, RDP, SSH mà không cần bật VPN thủ công.'
          }
        ],
        shortDescription:
          'Truy cập Web lẫn phi-Web (RDP/SSH) liền mạch theo FQDN, bảo vệ bởi Endpoint.',
        highlights: [
          'Hỗ trợ mọi ứng dụng: Web, ERP client, RDP, SSH, SQL/SMB.',
          'Định tuyến thông minh: Chỉ đưa lưu lượng ứng dụng nội bộ qua ZTNA, không làm nghẽn Internet ngoài.',
          'Continuous Verification: Tự thu hồi phiên ngay nếu phát hiện rủi ro Đỏ.'
        ]
      },
      {
        id: 'ext-byod-user',
        name: 'Contractor / BYOD (Agentless)',
        shortLabel: 'BYOD / Nhà thầu',
        badge: 'AGENTLESS · WEB',
        layerId: 'external',
        zoneId: 'zone-external',
        modelType: 'protected-browser',
        iconKey: 'browser',
        productId: 'sophos-workspace-protection',
        svgPos: [214, 764],
        plaqueTitle: 'Contractor / BYOD',
        plaqueSub: 'Protected Browser · Web',
        accentColor: '#0284C7',
        coverageZoneIds: ['zone-external', 'zone-ztna'],
        relatedNodeIds: ['ztna-cloud-pop'],
        relatedConnectionIds: ['conn-byod-pop'],
        deviceType: 'Thiết bị BYOD / Nhà thầu · Protected Browser',
        deploymentLocation:
          'Máy cá nhân hoặc thiết bị đối tác không cài đặt Sophos Agent.',
        role:
          'Truy cập ứng dụng Web/HTTPS nội bộ qua Cloud PoP sau khi xác thực IdP.',
        protectsOrMonitors:
          'Protected Browser (Island DLP): chặn tải xuống, copy/paste và chụp màn hình.',
        connectedComponents: [
          {
            nodeId: 'ztna-cloud-pop',
            linkType: 'Agentless HTTPS + IdP Redirect',
            direction: 'User Browser → Sophos Cloud PoP',
            description: 'Reverse proxy HTTPS cho Web nội bộ không cần cài Agent.'
          }
        ],
        shortDescription:
          'Cấp quyền Web nhanh cho BYOD/Nhà thầu kèm lớp bảo vệ DLP trên trình duyệt.',
        highlights: [
          'Không cần cài Agent: Triển khai truy cập Web chỉ trong vài phút.',
          'Xác thực đầy đủ: Public DNS trỏ về Cloud PoP + bắt buộc MFA Entra/AD.',
          'Chống rò rỉ trình duyệt: Chặn download, in ấn, copy/paste & gắn watermark.'
        ]
      },
      {
        id: 'ztna-cloud-pop',
        name: 'Sophos Cloud PoP (Broker)',
        shortLabel: 'Cloud PoP',
        badge: 'ZTNAaaS BROKER',
        layerId: 'ztna',
        zoneId: 'zone-ztna',
        modelType: 'ztna-broker',
        iconKey: 'ztna',
        productId: 'sophos-workspace-protection',
        svgPos: [760, 434],
        plaqueTitle: 'Sophos Cloud PoP',
        plaqueSub: 'Zero Trust Broker · No IP',
        accentColor: '#7C3AED',
        coverageZoneIds: ['zone-ztna', 'zone-fusion', 'zone-external'],
        relatedNodeIds: ['sophos-fusion', 'ext-agent-user', 'ext-byod-user', 'ztna-gateway'],
        relatedConnectionIds: ['conn-fusion-policy', 'conn-agent-pop', 'conn-byod-pop', 'conn-gateway-outbound'],
        deviceType: 'Cloud Broker (ZTNA-as-a-Service)',
        deploymentLocation:
          'Cụm PoP đám mây gần người dùng/ứng dụng, đứng trước mạng doanh nghiệp.',
        role:
          'Đối chiếu Token + Nhóm + Device Health trước khi ghép phiên qua Gateway.',
        protectsOrMonitors:
          'Ẩn hoàn toàn IP thật & cổng dịch vụ nội bộ; triệt tiêu bề mặt dò quét Internet.',
        connectedComponents: [
          {
            nodeId: 'sophos-fusion',
            linkType: 'Policy Enforcement & Token Validation',
            direction: 'Nhận quy tắc chính sách & Health',
            description: 'Nhận policy tài nguyên và lệnh cắt phiên khi Health Đỏ.'
          },
          {
            nodeId: 'ext-agent-user',
            linkType: 'mTLS Tunnel (Agent-Based)',
            direction: 'Hai chiều tới User bên ngoài',
            description: 'Tiếp nhận kết nối mã hóa mTLS từ ZTNA Agent cho Web/RDP/SSH.'
          },
          {
            nodeId: 'ext-byod-user',
            linkType: 'Agentless Web Reverse Proxy',
            direction: 'Browser HTTPS → PoP',
            description: 'Điều hướng MFA và phục vụ Web nội bộ cho máy không cài Agent.'
          },
          {
            nodeId: 'ztna-gateway',
            linkType: 'Outbound 443 Brokered Tunnel',
            direction: 'Nhận kết nối chủ động từ Gateway',
            description: 'Ghép phiên hợp lệ xuống Gateway qua kênh Outbound 443.'
          }
        ],
        shortDescription:
          'Điểm trung gian Zero Trust trên Cloud: ghép phiên bảo mật mà không cần mở cổng Inbound.',
        highlights: [
          'Tối ưu độ trễ: Chọn vùng Cloud PoP gần trụ sở hoặc Cloud workload.',
          'Không lộ IP công khai: Ngăn rà quét Shodan & tấn công cổng VPN biên.',
          'Kiểm tra liên tục: Tự cắt phiên ngay khi thiết bị đổi trạng thái Đỏ.'
        ]
      },
      {
        id: 'ztna-gateway',
        name: 'ZTNA Gateway / Connector',
        shortLabel: 'ZTNA Gateway',
        badge: 'OUTBOUND 443 · 0 PORT',
        layerId: 'ztna',
        zoneId: 'zone-ztna',
        modelType: 'ztna-gateway',
        iconKey: 'ztna',
        productId: null,
        recommendedProducts: ['sophos-workspace-protection', 'sophos-firewall'],
        svgPos: [760, 764],
        plaqueTitle: 'ZTNA Gateway',
        plaqueSub: 'VM / Firewall · Outbound 443',
        accentColor: '#6D28D9',
        coverageZoneIds: ['zone-ztna', 'zone-corporate'],
        relatedNodeIds: ['ztna-cloud-pop', 'onprem-ad', 'internal-web-apps', 'internal-rdp-ssh'],
        relatedConnectionIds: ['conn-gateway-outbound', 'conn-gateway-ad', 'conn-gateway-web', 'conn-gateway-rdp'],
        deviceType: 'Gateway Nội bộ · VM hoặc Sophos Firewall',
        deploymentLocation:
          'Trong mạng nội bộ (VM ESXi/Hyper-V/Cloud hoặc module trên Sophos Firewall).',
        role:
          'Mở Outbound HTTPS 443 lên Cloud PoP và proxy tới đúng Web/ERP hoặc RDP/SSH.',
        protectsOrMonitors:
          'Không mở cổng Inbound hay DNAT trên tường lửa; cô lập hoàn toàn User khỏi dải LAN.',
        connectedComponents: [
          {
            nodeId: 'ztna-cloud-pop',
            linkType: 'Outbound Persistent TLS 443',
            direction: 'Gateway → Cloud PoP (0 Inbound Port)',
            description: 'Kết nối đi chủ động 443, Firewall giữ trạng thái đóng cổng.'
          },
          {
            nodeId: 'onprem-ad',
            linkType: 'Direct On-Prem AD Auth (ZTNA 2.1+)',
            direction: 'Hai chiều (Gateway ↔ Domain Controller)',
            description: 'Xác thực trực tiếp AD nội bộ + Email OTP khi không dùng Entra.'
          },
          {
            nodeId: 'internal-web-apps',
            linkType: 'App-Level Proxy (HTTPS / ERP)',
            direction: 'Một chiều có kiểm soát (Gateway → Web/ERP)',
            description: 'Chuyển tiếp ứng dụng Web cho cả Agent lẫn Agentless.'
          },
          {
            nodeId: 'internal-rdp-ssh',
            linkType: 'Non-Web Micro-Tunnel (RDP / SSH)',
            direction: 'Chỉ cấp cho ZTNA Agent + Health Xanh',
            description: 'Cấp quyền đúng cổng RDP/SSH/DB mà không mở cả VLAN.'
          }
        ],
        shortDescription:
          'Cầu nối nội bộ Outbound 443 (không mở cổng Inbound), chạy trên VM hoặc Sophos Firewall.',
        highlights: [
          'Outbound-only 443: Loại bỏ hoàn toàn việc mở port hay NAT/DNAT ngoài biên.',
          'Triển khai linh hoạt: Máy ảo ESXi/Hyper-V/Cloud hoặc Firewall (v19.5 MR3+).',
          'Direct AD IdP (ZTNA 2.1+): Xác thực AD nội bộ khi chưa dùng Entra ID.'
        ]
      },
      {
        id: 'onprem-ad',
        name: 'Active Directory (On-Prem)',
        shortLabel: 'Active Directory',
        badge: 'ON-PREM AD · DC',
        layerId: 'identity',
        zoneId: 'zone-corporate',
        modelType: 'ad-directory',
        iconKey: 'server',
        productId: 'sophos-workspace-protection',
        svgPos: [1319, 434],
        plaqueTitle: 'Active Directory',
        plaqueSub: 'On-Prem DC · AD IdP / Sync',
        accentColor: '#0F766E',
        coverageZoneIds: ['zone-corporate', 'zone-fusion', 'zone-ztna'],
        relatedNodeIds: ['sophos-fusion', 'ztna-gateway'],
        relatedConnectionIds: ['conn-ad-sync', 'conn-gateway-ad'],
        deviceType: 'On-Premises Active Directory Domain Controller',
        deploymentLocation:
          'Bên trong mạng nội bộ; đồng bộ Security Group lên Fusion qua AD Sync.',
        role:
          'Cung cấp danh tính & nhóm quyền qua Hybrid Entra Connect hoặc Direct AD IdP.',
        protectsOrMonitors:
          'Lưu ý triển khai: Hỗ trợ Single-Domain; AD Sync đọc Security Group chuẩn (không đọc Primary Group).',
        connectedComponents: [
          {
            nodeId: 'sophos-fusion',
            linkType: 'Sophos AD Sync Tool',
            direction: 'Đồng bộ Nhóm (AD → Sophos Fusion)',
            description: 'Đồng bộ User & Security Group lên chính sách ZTNA.'
          },
          {
            nodeId: 'ztna-gateway',
            linkType: 'On-Premises Identity Provider (ZTNA 2.1+)',
            direction: 'Xác thực Trực tiếp (Gateway ↔ DC)',
            description: 'Xác thực trực tiếp AD tại chỗ kèm Email OTP qua Gateway.'
          }
        ],
        shortDescription:
          'Tích hợp Active Directory tại chỗ qua Hybrid Entra ID hoặc Direct AD IdP (2.1+).',
        highlights: [
          'Direct AD IdP (ZTNA 2.1+ / SFOS v19.5 MR3+): Xác thực DC nội bộ + Email OTP.',
          'Công cụ AD Sync: Đồng bộ nhóm quyền AD lên Sophos Fusion tự động.',
          'Điều kiện kỹ thuật: Mô hình Single-Domain và gán User vào Security Group.'
        ]
      },
      {
        id: 'internal-web-apps',
        name: 'Web / ERP Applications',
        shortLabel: 'Web / ERP Apps',
        badge: 'HTTPS · AGENT & BYOD',
        layerId: 'apps',
        zoneId: 'zone-corporate',
        modelType: 'web-server',
        iconKey: 'web-server',
        productId: 'sophos-workspace-protection',
        svgPos: [1208, 764],
        plaqueTitle: 'Web / ERP Portal',
        plaqueSub: 'HTTPS · Agent & Agentless',
        accentColor: '#059669',
        coverageZoneIds: ['zone-corporate', 'zone-ztna'],
        relatedNodeIds: ['ztna-gateway'],
        relatedConnectionIds: ['conn-gateway-web'],
        deviceType: 'Ứng dụng Web / ERP / CRM Nội bộ (HTTPS)',
        deploymentLocation:
          'Data Center hoặc Private Cloud phía sau ZTNA Gateway.',
        role:
          'Phục vụ cổng Web, ERP, HRM nội bộ qua reverse proxy theo từng FQDN.',
        protectsOrMonitors:
          'Không mở NAT 443 ngoài biên; chỉ tiếp nhận phiên đã qua Entra ID / AD.',
        connectedComponents: [
          {
            nodeId: 'ztna-gateway',
            linkType: 'Local HTTPS Reverse Proxy (App-Level)',
            direction: 'Gateway → Web / ERP Portal',
            description: 'Proxy cho cả ZTNA Agent và Protected Browser (BYOD).'
          }
        ],
        shortDescription:
          'Cấp quyền truy cập ứng dụng Web nội bộ cho cả Agent lẫn BYOD mà không mở port NAT.',
        highlights: [
          'Hỗ trợ 2 chế độ: Dùng chung cho Agent-based và Agentless Browser.',
          'Ẩn hoàn toàn Web Server: Không mở cổng 80/443 trên Firewall biên.',
          'Phân quyền chi tiết: Gán đúng từng URL/App theo nhóm Entra ID hoặc AD.'
        ]
      },
      {
        id: 'internal-rdp-ssh',
        name: 'RDP / SSH / DB Servers',
        shortLabel: 'RDP / SSH / DB',
        badge: 'NON-WEB · AGENT ONLY',
        layerId: 'apps',
        zoneId: 'zone-corporate',
        modelType: 'ho-servers-ep',
        iconKey: 'server',
        productId: 'sophos-workspace-protection',
        svgPos: [1430, 764],
        plaqueTitle: 'RDP / SSH / DB',
        plaqueSub: 'Agent-Only · Health Xanh',
        accentColor: '#047857',
        coverageZoneIds: ['zone-corporate', 'zone-ztna'],
        relatedNodeIds: ['ztna-gateway'],
        relatedConnectionIds: ['conn-gateway-rdp'],
        deviceType: 'Máy chủ Quản trị & Database (RDP / SSH / TCP)',
        deploymentLocation:
          'Vùng máy chủ lõi trong Corporate Network (cấm mở RDP/SSH ra Internet).',
        role:
          'Phục vụ quản trị RDP/SSH, Database và app client–server chỉ qua ZTNA Agent.',
        protectsOrMonitors:
          'Khóa chặt cấp cổng + IP đích; chặn BYOD/Agentless và tự ngắt khi Health Đỏ.',
        connectedComponents: [
          {
            nodeId: 'ztna-gateway',
            linkType: 'Non-Web TCP Micro-Tunnel',
            direction: 'Gateway → Đúng Cổng RDP / SSH / DB',
            description: 'Bắt buộc ZTNA Agent + Security Heartbeat™ Xanh.'
          }
        ],
        shortDescription:
          'Bảo vệ máy chủ RDP/SSH/DB: chỉ cho phép ZTNA Agent + Health Xanh, không mở LAN.',
        highlights: [
          'Thay thế VPN quản trị: Loại bỏ rủi ro mở cổng 3389/22 hay quét LAN.',
          'Agent-Only + Health Xanh: Chặn hoàn toàn thiết bị BYOD không cài Agent.',
          'Ngắt phiên tức thì: Thu hồi kết nối ngay nếu máy quản trị báo Đỏ.'
        ]
      }
    ],

    connections: [
      {
        id: 'conn-idp-fusion',
        from: 'entra-id',
        to: 'sophos-fusion',
        kind: 'telemetry',
        bidirectional: true,
        label: 'User & Group Sync (Entra ID ↔ Sophos Fusion)',
        tag: 'User & Group Sync (OIDC)',
        minBadgeWidth: 186,
        tagPos: [790, 92],
        svgPoints: [
          [512, 120],
          [1070, 120]
        ]
      },
      {
        id: 'conn-user-idp-auth',
        from: 'ext-agent-user',
        to: 'entra-id',
        kind: 'ztna',
        bidirectional: true,
        label: '② Xác thực SSO + MFA qua Entra ID',
        tag: '② Entra ID · SSO + MFA ✓',
        minBadgeWidth: 204,
        tagPos: [316, 232],
        svgPoints: [
          [186, 398],
          [186, 232],
          [446, 232],
          [446, 198]
        ]
      },
      {
        id: 'conn-user-health',
        from: 'ext-agent-user',
        to: 'sophos-fusion',
        kind: 'heartbeat',
        label: '③ Báo cáo Device Health về Sophos Fusion',
        tag: '③ Device Health: XANH ✓',
        minBadgeWidth: 236,
        tagPos: [796, 232],
        svgPoints: [
          [242, 398],
          [242, 272],
          [500, 272],
          [500, 232],
          [1100, 232],
          [1100, 198]
        ]
      },
      {
        id: 'conn-fusion-policy',
        from: 'sophos-fusion',
        to: 'ztna-cloud-pop',
        kind: 'telemetry',
        label: '④ Đẩy Chính sách Zero Trust & Lệnh Thu hồi',
        tag: '④ Chính sách ZTNA',
        minBadgeWidth: 162,
        tagPos: [992, 272],
        svgPoints: [
          [1134, 198],
          [1134, 272],
          [760, 272],
          [760, 394]
        ]
      },
      {
        id: 'conn-ad-sync',
        from: 'onprem-ad',
        to: 'sophos-fusion',
        kind: 'telemetry',
        label: 'AD Sync Đồng bộ Security Groups',
        tag: '① AD Sync → Sophos Fusion',
        minBadgeWidth: 192,
        tagPos: [1244, 232],
        svgPoints: [
          [1319, 392],
          [1319, 232],
          [1168, 232],
          [1168, 198]
        ]
      },
      {
        id: 'conn-agent-pop',
        from: 'ext-agent-user',
        to: 'ztna-cloud-pop',
        kind: 'ztna',
        bidirectional: true,
        label: '①⑤ Kết nối mã hóa mTLS (Agent-Based)',
        tag: '①⑤ mTLS Tunnel (Đã Cấp)',
        minBadgeWidth: 196,
        tagPos: [492, 412],
        svgPoints: [
          [278, 434],
          [694, 434]
        ]
      },
      {
        id: 'conn-byod-pop',
        from: 'ext-byod-user',
        to: 'ztna-cloud-pop',
        kind: 'dmz',
        label: '①⑤ Agentless HTTPS qua Protected Browser',
        tag: '①⑤ Agentless HTTPS (Web)',
        minBadgeWidth: 196,
        tagPos: [492, 622],
        svgPoints: [
          [278, 764],
          [492, 764],
          [492, 454],
          [694, 454]
        ]
      },
      {
        id: 'conn-gateway-outbound',
        from: 'ztna-gateway',
        to: 'ztna-cloud-pop',
        kind: 'sdwan',
        label: '⑤ Kết nối chủ động Outbound HTTPS 443 (Không mở cổng Inbound)',
        tag: '⑤ Outbound 443 (0 Port Mở)',
        minBadgeWidth: 214,
        tagPos: [760, 622],
        svgPoints: [
          [760, 724],
          [760, 512]
        ]
      },
      {
        id: 'conn-gateway-ad',
        from: 'ztna-gateway',
        to: 'onprem-ad',
        kind: 'vpn',
        bidirectional: true,
        label: '②b Xác thực Active Directory Trực tiếp (ZTNA 2.1+)',
        tag: '②b Direct AD + OTP Auth',
        minBadgeWidth: 174,
        tagPos: [1010, 560],
        svgPoints: [
          [824, 742],
          [1010, 742],
          [1010, 434],
          [1255, 434]
        ]
      },
      {
        id: 'conn-gateway-web',
        from: 'ztna-gateway',
        to: 'internal-web-apps',
        kind: 'inline',
        label: '⑥ App-Level Proxy tới Web / ERP Portal',
        tag: '⑥ App-Level: Web / ERP',
        minBadgeWidth: 172,
        tagPos: [1010, 764],
        svgPoints: [
          [824, 764],
          [1143, 764]
        ]
      },
      {
        id: 'conn-gateway-rdp',
        from: 'ztna-gateway',
        to: 'internal-rdp-ssh',
        kind: 'ztna',
        label: '⑥ Micro-Tunnel tới RDP / SSH / DB (Chỉ Agent)',
        tag: '⑥ RDP / SSH (Chỉ Agent)',
        minBadgeWidth: 184,
        tagPos: [1218, 868],
        svgPoints: [
          [824, 788],
          [1010, 788],
          [1010, 868],
          [1430, 868],
          [1430, 842]
        ]
      }
    ],

    flows: [
      {
        id: 'flow-idp-sync',
        label: 'Entra ID ↔ Sophos Fusion ↔ AD Sync (Đồng bộ Nhóm & User)',
        kind: 'telemetry',
        color: '#4F46E5',
        connectionIds: ['conn-idp-fusion'],
        packetCount: 2,
        speed: 0.24
      },
      {
        id: 'flow-ad-sync',
        label: 'On-Premises Active Directory → AD Sync → Sophos Fusion',
        kind: 'telemetry',
        color: '#0F766E',
        connectionIds: ['conn-ad-sync'],
        packetCount: 2,
        speed: 0.22
      },
      {
        id: 'flow-entra-auth',
        label: 'External User ↔ Microsoft Entra ID (SSO + MFA Challenge)',
        kind: 'normal',
        color: '#2563EB',
        connectionIds: ['conn-user-idp-auth'],
        packetCount: 2,
        speed: 0.26
      },
      {
        id: 'flow-direct-ad-auth',
        label: 'ZTNA Gateway ↔ Active Directory tại chỗ (AD IdP + Email OTP)',
        kind: 'normal',
        color: '#0F766E',
        connectionIds: ['conn-gateway-ad'],
        packetCount: 2,
        speed: 0.23
      },
      {
        id: 'flow-device-health',
        label: 'Sophos Endpoint (Device Health) → Sophos Fusion → Cloud PoP',
        kind: 'normal',
        color: '#059669',
        connectionIds: ['conn-user-health', 'conn-fusion-policy'],
        packetCount: 3,
        speed: 0.27
      },
      {
        id: 'flow-gateway-outbound',
        label: 'ZTNA Gateway → Outbound HTTPS 443 → Sophos Cloud PoP (0 Port Inbound)',
        kind: 'normal',
        color: '#0284C7',
        connectionIds: ['conn-gateway-outbound'],
        packetCount: 2,
        speed: 0.24
      },
      {
        id: 'flow-agent-pop',
        label: 'Remote User (ZTNA Agent) ↔ mTLS ↔ Sophos Cloud PoP',
        kind: 'normal',
        color: '#7C3AED',
        connectionIds: ['conn-agent-pop'],
        packetCount: 2,
        speed: 0.25
      },
      {
        id: 'flow-byod-pop',
        label: 'BYOD / Nhà thầu (Protected Browser) → Agentless HTTPS → Cloud PoP',
        kind: 'normal',
        color: '#0284C7',
        connectionIds: ['conn-byod-pop'],
        packetCount: 2,
        speed: 0.23
      },
      {
        id: 'flow-app-web',
        label: 'ZTNA Gateway → App-Level Proxy → Web / ERP Portal',
        kind: 'normal',
        color: '#059669',
        connectionIds: ['conn-gateway-web'],
        packetCount: 2,
        speed: 0.25
      },
      {
        id: 'flow-agent-end-to-end',
        label: 'End-to-End Agent: Remote User → mTLS → Cloud PoP ↔ Outbound 443 Gateway → RDP / SSH / DB',
        kind: 'normal',
        color: '#6D28D9',
        connectionIds: ['conn-agent-pop', 'conn-gateway-outbound', 'conn-gateway-rdp'],
        packetCount: 3,
        speed: 0.24
      },
      {
        id: 'flow-byod-web-e2e',
        label: 'End-to-End Agentless: Protected Browser → Cloud PoP ↔ Gateway → Web / ERP Portal',
        kind: 'normal',
        color: '#0284C7',
        connectionIds: ['conn-byod-pop', 'conn-gateway-outbound', 'conn-gateway-web'],
        packetCount: 3,
        speed: 0.23
      }
    ],

    storySteps: [
      {
        id: 'all',
        label: 'All Flows',
        viTitle: 'Toàn bộ kiến trúc ZTNA (6 Bước kết nối External User)',
        nodeIds: null,
        zoneIds: null,
        connIds: null,
        flowIds: null
      },
      {
        id: 'step-request',
        label: '1. Yêu cầu & DNS',
        viTitle: 'Bước 1: External User gọi FQDN Ứng dụng về Sophos Cloud PoP',
        coverageMode: 'ztna',
        nodeIds: ['ext-agent-user', 'ext-byod-user', 'ztna-cloud-pop'],
        zoneIds: ['zone-external', 'zone-ztna'],
        connIds: ['conn-agent-pop', 'conn-byod-pop'],
        flowIds: ['flow-agent-pop', 'flow-byod-pop']
      },
      {
        id: 'step-idp',
        label: '2. Xác thực IdP (MFA)',
        viTitle: 'Bước 2: Xác thực SSO + MFA qua Entra ID hoặc On-Premises AD',
        coverageMode: 'protected',
        nodeIds: ['ext-agent-user', 'entra-id', 'sophos-fusion', 'ztna-gateway', 'onprem-ad'],
        zoneIds: ['zone-external', 'zone-idp', 'zone-fusion', 'zone-ztna', 'zone-corporate'],
        connIds: ['conn-user-idp-auth', 'conn-idp-fusion', 'conn-ad-sync', 'conn-gateway-ad'],
        flowIds: ['flow-entra-auth', 'flow-idp-sync', 'flow-ad-sync', 'flow-direct-ad-auth']
      },
      {
        id: 'step-health',
        label: '3. Health & Policy',
        viTitle: 'Bước 3–4: Kiểm tra Device Health & Đánh giá Chính sách trên Sophos Fusion',
        coverageMode: 'protected',
        nodeIds: ['ext-agent-user', 'entra-id', 'sophos-fusion', 'ztna-cloud-pop', 'onprem-ad'],
        zoneIds: ['zone-external', 'zone-idp', 'zone-fusion', 'zone-ztna', 'zone-corporate'],
        connIds: ['conn-user-health', 'conn-idp-fusion', 'conn-ad-sync', 'conn-fusion-policy'],
        flowIds: ['flow-device-health', 'flow-idp-sync', 'flow-ad-sync']
      },
      {
        id: 'step-tunnel',
        label: '4. mTLS & Outbound 443',
        viTitle: 'Bước 5: Thiết lập mTLS User ↔ Cloud PoP ↔ ZTNA Gateway (không mở cổng Inbound)',
        coverageMode: 'ztna',
        nodeIds: ['ext-agent-user', 'ext-byod-user', 'ztna-cloud-pop', 'ztna-gateway'],
        zoneIds: ['zone-external', 'zone-ztna'],
        connIds: ['conn-agent-pop', 'conn-byod-pop', 'conn-gateway-outbound'],
        flowIds: ['flow-agent-pop', 'flow-byod-pop', 'flow-gateway-outbound']
      },
      {
        id: 'step-apps',
        label: '5. Truy cập App-Level',
        viTitle: 'Bước 6: Chỉ mở đúng từng Ứng dụng (Web / ERP & RDP / SSH), không mở LAN phẳng',
        coverageMode: 'protected',
        nodeIds: ['ext-agent-user', 'ext-byod-user', 'ztna-cloud-pop', 'ztna-gateway', 'internal-web-apps', 'internal-rdp-ssh'],
        zoneIds: ['zone-external', 'zone-ztna', 'zone-corporate'],
        connIds: ['conn-agent-pop', 'conn-byod-pop', 'conn-gateway-outbound', 'conn-gateway-web', 'conn-gateway-rdp'],
        flowIds: ['flow-agent-end-to-end', 'flow-byod-web-e2e', 'flow-app-web']
      }
    ],

    cameraPresets: [
      {
        id: 'overview',
        label: 'Overview',
        viLabel: 'Toàn cảnh ZTNA',
        viewBox: [0, 0, 1580, 980]
      },
      {
        id: 'identity-fusion',
        label: 'Identity & Fusion',
        viLabel: 'Entra ID, AD & Sophos Fusion',
        viewBox: [140, 10, 1300, 480]
      },
      {
        id: 'external-users',
        label: 'External Users',
        viLabel: 'Agent & Protected Browser (BYOD)',
        viewBox: [18, 220, 940, 748]
      },
      {
        id: 'ztna-broker',
        label: 'ZTNA Cloud PoP',
        viLabel: 'Cloud PoP & Outbound 443 Gateway',
        viewBox: [420, 220, 680, 748]
      },
      {
        id: 'corporate-apps',
        label: 'Corporate & AD',
        viLabel: 'Active Directory & Private Apps',
        viewBox: [740, 260, 825, 708]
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
    id: 'ztna-identity',
    order: 3,
    group: 'workspace',
    groupLabel: 'Truy cập Zero Trust & Danh tính',
    badge: 'Mô hình 3',
    label: 'ZTNA · Entra ID & Active Directory',
    shortLabel: 'ZTNA & Identity',
    description:
      'Luồng kết nối 6 bước Sophos ZTNA cho External Users (Agent & Protected Browser), xác thực Entra ID hoặc On-Prem AD qua Outbound 443.',
    legacyGlobalKey: 'ZTNA_3D',
    topology: topology
  });
})(window.SP);
