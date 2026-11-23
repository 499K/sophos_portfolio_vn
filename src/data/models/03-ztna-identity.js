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
      title: 'Cloud IdP (Microsoft Entra ID) + Device Health Xanh — Kết nối ZTNA Thông suốt',
      statusSummary:
        'Người dùng bên ngoài xác thực SSO + MFA trên Microsoft Entra ID, thiết bị báo Security Heartbeat™ Xanh về Sophos Fusion. Sophos Cloud PoP ghép phiên qua ZTNA Gateway (mở Outbound 443, 0 cổng Inbound) để cấp quyền chính xác tới từng ứng dụng nội bộ.',
      actions: [
        {
          component: 'Microsoft Entra ID (Cloud IdP)',
          text: 'Xác thực người dùng bằng SSO + MFA và kiểm tra Conditional Access; đồng bộ nhóm người dùng lên Sophos Fusion (kết hợp Hybrid Entra Connect từ AD nếu có).'
        },
        {
          component: 'Sophos Endpoint + Fusion',
          text: 'Báo cáo liên tục trạng thái sức khỏe thiết bị (Security Heartbeat™ Xanh) song song danh tính; cho phép mở vi-đường hầm mTLS cho Agent hoặc Protected Browser cho Web.'
        },
        {
          component: 'ZTNA Cloud PoP & Gateway',
          text: 'ZTNA Gateway chủ động mở kết nối Outbound HTTPS 443 lên Cloud PoP (0 cổng Inbound mở trên Firewall), chuyển tiếp chính xác vào Web / ERP và RDP / SSH mà không mở LAN phẳng.'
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
      title: 'On-Premises Active Directory làm IdP Trực tiếp (Không cần Entra ID)',
      statusSummary:
        'Kịch bản doanh nghiệp dùng trực tiếp Domain Controller nội bộ (Active Directory tại chỗ) làm nguồn định danh cho Sophos ZTNA (từ bản 2.1+). AD Sync đồng bộ nhóm lên Sophos Fusion, còn ZTNA Gateway xác thực tài khoản AD nội bộ kèm Email OTP.',
      actions: [
        {
          component: 'On-Premises Active Directory',
          text: 'Công cụ AD Sync đồng bộ Security Group từ Domain Controller (single-domain) lên Sophos Fusion để gắn chính sách phân quyền ứng dụng.'
        },
        {
          component: 'ZTNA Gateway ↔ Domain Controller',
          text: 'Khi External User đăng nhập, Sophos Cloud PoP chuyển yêu cầu qua kết nối Outbound 443 để ZTNA Gateway xác thực trực tiếp vào Active Directory nội bộ kèm MFA (Email OTP / Captcha).'
        },
        {
          component: 'Sophos ZTNA Broker & Apps',
          text: 'Sau khi xác thực AD thành công và thiết bị đạt Device Health Xanh, vi-đường hầm mTLS được cấp chỉ vào đúng Web / ERP hoặc RDP / SSH theo nhóm AD được phân quyền.'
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
      title: 'Device Health Chuyển ĐỎ — Thu hồi Đường hầm ZTNA Tức thì (Zero Trust)',
      statusSummary:
        'Dù người dùng ngoài văn phòng đã đăng nhập thành công qua Microsoft Entra ID (MFA), máy trạm vừa phát sinh tiến trình độc hại khiến Security Heartbeat™ chuyển ĐỎ. Sophos Cloud PoP & ZTNA Gateway lập tức cắt đường hầm mTLS, giữ toàn bộ ứng dụng và Active Directory nội bộ an toàn.',
      actions: [
        {
          component: 'Sophos Endpoint (External User)',
          text: 'Chặn tiến trình mã độc/ransomware tại máy trạm từ xa và phát ngay tín hiệu Device Health ĐỎ về Sophos Fusion (Continuous Verification).'
        },
        {
          component: 'ZTNA Cloud PoP & Gateway',
          text: 'Không chờ hết hạn phiên Entra ID: Cloud PoP và ZTNA Gateway thu hồi lập tức vi-đường hầm mTLS, hiển thị trang chặn truy cập tới Web / ERP và ngắt phiên RDP / SSH.'
        },
        {
          component: 'Corporate Apps & On-Prem AD',
          text: 'Mạng nội bộ, Active Directory và các máy chủ ứng dụng vẫn hoàn toàn tách biệt (không lộ cổng Inbound trên Firewall), triệt tiêu nguy cơ xâm nhập từ máy từ xa bị nhiễm.'
        }
      ],
      badgeOverrides: {
        'conn-user-health': mkBadge('③ Health: ĐỎ ✕ (Thu hồi)', BADGE_RED),
        'conn-fusion-policy': mkBadge('④ Lệnh Chặn Policy ĐỎ', BADGE_RED),
        'conn-agent-pop': mkBadge('Ngắt đường hầm mTLS ✕', BADGE_RED),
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
    subtitle: 'Chọn đúng mô hình Identity, Endpoint và Gateway phù hợp hạ tầng doanh nghiệp',
    columns: ['Hạng mục', 'Phương án 1', 'Phương án 2'],
    rows: [
      {
        cells: [
          'Identity Provider (IdP)',
          'Microsoft Entra ID: Cloud SSO + MFA + Conditional Access (hỗ trợ Hybrid Entra Connect từ AD).',
          'Active Directory tại chỗ (từ ZTNA 2.1+): AD Sync đồng bộ nhóm + xác thực DC nội bộ kèm Email OTP.'
        ]
      },
      {
        cells: [
          'Client cho External User',
          'ZTNA Agent + Endpoint: Đóng gói đường hầm mTLS cho mọi app (Web, RDP, SSH, ERP) + kiểm tra Device Health.',
          'Agentless (Protected Browser): Dành cho BYOD/Nhà thầu truy cập Web App, kèm DLP chống copy/tải/chụp màn hình.'
        ]
      },
      {
        cells: [
          'Vị trí ZTNA Gateway',
          'ZTNA-as-a-Service: Cloud PoP làm trung gian + Connector nội bộ mở Outbound 443 (0 cổng mở Inbound).',
          'On-Prem Gateway: Triển khai máy ảo ESXi / Hyper-V / Cloud hoặc tích hợp sẵn trên Sophos Firewall.'
        ]
      },
      {
        cells: [
          'ZTNA vs. Remote VPN cũ',
          'Sophos ZTNA: Ẩn IP/cổng ứng dụng, chỉ mở đúng từng App (App-Level), ngắt ngay nếu Health Đỏ.',
          'VPN truyền thống: Cấp IP vào cả dải mạng LAN phẳng, dễ lộ cổng WAN và rủi ro di chuyển ngang.'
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
        'Sơ đồ mô tả đầy đủ kiến trúc và quy trình 6 bước kết nối Sophos ZTNA cho người dùng từ xa (External Users) sử dụng Agent hoặc trình duyệt Protected Browser (Agentless), xác thực qua Microsoft Entra ID hoặc Active Directory tại chỗ, kiểm tra Device Health qua Sophos Fusion và đi xuyên qua Sophos Cloud PoP + ZTNA Gateway (mở Outbound 443, 0 cổng Inbound) vào ứng dụng riêng.',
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
        '① Yêu cầu & DNS + ② Xác thực IdP: External User gọi FQDN ứng dụng (erp.congty.vn hoặc RDP/SSH). ZTNA Agent (hoặc DNS công khai tới Cloud PoP cho Agentless) chặn luồng và chuyển hướng xác thực MFA qua Microsoft Entra ID hoặc Active Directory nội bộ.',
        '③ Kiểm tra Device Health & ④ Đánh giá Policy: Sophos Endpoint gửi trạng thái Security Heartbeat™ về Sophos Fusion để đối chiếu đồng thời Nhóm AD/Entra ID + Sức khỏe thiết bị trước khi cho phép mở phiên.',
        '⑤ Vi-đường hầm mTLS & 0 cổng Inbound + ⑥ Truy cập App-Level: ZTNA Gateway nội bộ chủ động mở kết nối Outbound HTTPS 443 lên Cloud PoP. Cloud PoP ghép đường hầm từ User tới đúng Web/ERP hoặc RDP/SSH — không lộ cổng Firewall, không cấp mạng LAN phẳng và tự cắt ngay nếu máy chuyển Đỏ.'
      ],
      legend: [
        { kind: 'ztna', label: '①⑤⑥ Vi-đường hầm mTLS & Truy cập Ứng dụng (ZTNA)', color: '#7C3AED' },
        { kind: 'sdwan', label: '⑤ Kênh Gateway Outbound 443 (0 cổng mở Inbound)', color: '#0284C7' },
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
        tagLabel: 'MẠNG NỘI BỘ · ACTIVE DIRECTORY & ỨNG DỤNG RIÊNG',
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
        deviceType: 'Nhà cung cấp Danh tính & Thư mục Đám mây (Microsoft Entra ID / SSO + MFA)',
        deploymentLocation:
          'Cloud Identity (Microsoft 365 / Azure Tenant), đăng ký ứng dụng ZTNA App Registration (Client ID, Tenant ID, Client Secret) và đồng bộ người dùng / nhóm bảo mật lên Sophos Fusion.',
        role:
          'Đóng vai trò đồng thời làm Directory Service (cung cấp danh sách User & Group) và Cloud Identity Provider (IdP) xác thực người dùng bên ngoài thông qua chuẩn hiện đại OIDC/SAML kèm MFA và Conditional Access.',
        protectsOrMonitors:
          'Xác minh chính xác danh tính người dùng từ xa trước khi cấp token truy cập ZTNA; nếu doanh nghiệp dùng Active Directory tại chỗ làm gốc, có thể kết hợp Microsoft Entra Connect để đồng bộ lên Entra ID.',
        connectedComponents: [
          {
            nodeId: 'ext-agent-user',
            linkType: 'SSO + MFA Challenge (OIDC / SAML)',
            direction: 'Hai chiều (External User ↔ Entra ID)',
            description:
              'Người dùng bên ngoài nhập thông tin tài khoản công ty + MFA để xác thực và nhận mã phiên làm việc.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'User & Security Group Sync',
            direction: 'Đồng bộ Định danh (Entra ID ↔ Fusion)',
            description:
              'Đồng bộ danh sách người dùng và nhóm bảo mật từ Entra ID sang Sophos Fusion để gắn vào chính sách truy cập từng ứng dụng.'
          }
        ],
        shortDescription:
          'Microsoft Entra ID giúp chuẩn hóa xác thực Zero Trust cho người dùng từ xa trên nền tảng đám mây với SSO, MFA và Conditional Access trước khi phiên kết nối được chuyển về Sophos Cloud PoP.',
        highlights: [
          'App Registration gọn nhẹ giữa Entra ID Tenant và Sophos Fusion (Client ID, Tenant ID, Client Secret).',
          'Thực thi bắt buộc MFA và chính sách Conditional Access của doanh nghiệp ngay tại bước xác thực đầu vào.',
          'Hỗ trợ đồng bộ hai mô hình: Cloud-only trên Entra ID hoặc Hybrid Identity từ Active Directory tại chỗ qua Microsoft Entra Connect.'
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
        deviceType: 'Bảng điều khiển Quản trị Tập trung ZTNA, Danh tính & Sức khỏe Thiết bị',
        deploymentLocation:
          'Tầng điều khiển đám mây Sophos Fusion (Single Pane of Glass), nơi định nghĩa toàn bộ Tài nguyên ZTNA (Resources), Chính sách nhóm người dùng (Policies) và giám sát trạng thái Endpoint.',
        role:
          'Nhận đồng bộ nhóm người dùng từ Entra ID hoặc AD Sync, tiếp nhận Device Health liên tục từ Sophos Endpoint trên máy ngoài văn phòng, và đẩy quyết định cấp/cắt quyền truy cập theo thời gian thực xuống Sophos Cloud PoP & ZTNA Gateway.',
        protectsOrMonitors:
          'Đảm bảo mọi phiên ZTNA phải thỏa mãn cả hai điều kiện: đúng Nhóm người dùng được phép VÀ thiết bị khỏe mạnh (Security Heartbeat™ Xanh).',
        connectedComponents: [
          {
            nodeId: 'entra-id',
            linkType: 'Cloud Identity & Group Sync',
            direction: 'Hai chiều (Entra ID ↔ Fusion)',
            description: 'Đồng bộ nhóm Entra ID phục vụ phân quyền tài nguyên ZTNA.'
          },
          {
            nodeId: 'onprem-ad',
            linkType: 'AD Sync Tool (Single-Domain)',
            direction: 'Một chiều (On-Prem AD → Fusion)',
            description: 'Đồng bộ Security Group từ Domain Controller tại chỗ lên Sophos Fusion.'
          },
          {
            nodeId: 'ext-agent-user',
            linkType: 'Device Health Telemetry (Heartbeat™)',
            direction: 'Liên tục (Endpoint → Fusion)',
            description: 'Cập nhật trạng thái Xanh / Vàng / Đỏ của thiết bị từ xa.'
          },
          {
            nodeId: 'ztna-cloud-pop',
            linkType: 'Zero Trust Policy Push & Revocation',
            direction: 'Thực thi chính sách (Fusion → Cloud PoP)',
            description: 'Đẩy quy tắc ứng dụng và thu hồi phiên ngay khi thiết bị đổi Đỏ.'
          }
        ],
        shortDescription:
          'Sophos Fusion là bộ não điều phối chính sách ZTNA tập trung: hợp nhất danh sách người dùng (từ Entra ID hoặc Active Directory), Device Health từ Endpoint và cấu hình gateway trên một màn hình duy nhất.',
        highlights: [
          'Khai báo tài nguyên theo ứng dụng (FQDN, cổng HTTPS/RDP/SSH/ERP) thay vì cấp dải IP mạng như VPN cũ.',
          'Kết hợp quy tắc Danh tính (Entra ID / AD Group) + Sức khỏe thiết bị (Security Heartbeat™ Xanh) trong một chính sách duy nhất.',
          'Theo dõi nhật ký truy cập từng phiên người dùng từ xa vào từng ứng dụng riêng biệt để phục vụ kiểm toán.'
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
        deviceType: 'Thiết bị Nhân sự Từ xa cài Sophos ZTNA Agent & Sophos Endpoint (Windows / macOS)',
        deploymentLocation:
          'Bên ngoài văn phòng công ty (Work-from-Home, quán cà phê, khách sạn, mạng di động 4G/5G hoặc chi nhánh không có VPN Gateway).',
        role:
          'Chặn bắt tự động lưu lượng gọi tới FQDN ứng dụng nội bộ (kể cả Web, RDP, SSH, ERP client, SQL/SMB), khởi tạo xác thực SSO/MFA tại IdP, gửi báo cáo Device Health và thiết lập vi-đường hầm mã hóa mTLS tới Sophos Cloud PoP.',
        protectsOrMonitors:
          'Bảo vệ toàn diện máy trạm ngoài văn phòng nhờ Sophos Endpoint (CryptoGuard, Exploit Prevention) và đảm bảo đường truyền Zero Trust mTLS không lộ cấu trúc mạng nội bộ.',
        connectedComponents: [
          {
            nodeId: 'entra-id',
            linkType: 'Xác thực Danh tính + MFA',
            direction: 'Hai chiều (User ↔ Cloud IdP)',
            description: 'Thực hiện đăng nhập SSO và xác thực đa yếu tố trên Microsoft Entra ID.'
          },
          {
            nodeId: 'sophos-fusion',
            linkType: 'Device Health Telemetry',
            direction: 'Liên tục (Endpoint → Sophos Fusion)',
            description: 'Gửi trạng thái sức khỏe thiết bị (Xanh / Vàng / Đỏ) làm điều kiện mở đường hầm.'
          },
          {
            nodeId: 'ztna-cloud-pop',
            linkType: 'Mutual TLS (mTLS) Micro-Tunnel',
            direction: 'Hai chiều tới đúng Ứng dụng',
            description: 'Truy cập Web, ERP, RDP, SSH qua đường hầm mTLS mà không cần bật VPN.'
          }
        ],
        shortDescription:
          'Nhân sự dùng laptop công ty cài ZTNA Agent & Sophos Endpoint có trải nghiệm liền mạch như ngồi tại văn phòng: mở ứng dụng Web/ERP hoặc Remote Desktop (RDP/SSH) trực tiếp theo FQDN mà không cần thao tác quay số VPN.',
        highlights: [
          'Hỗ trợ cả ứng dụng Web lẫn phi-Web (RDP, SSH, file nội bộ, phần mềm client–server) với độ trễ thấp.',
          'ZTNA Agent tự nhận diện đúng FQDN nội bộ và thiết lập đường hầm mTLS; lưu lượng Internet khác không bị kéo vòng vô ích (giảm nghẽn so với VPN Full-Tunnel).',
          'Kiểm tra Device Health liên tục suốt phiên: tự động cắt quyền ngay lập tức nếu thiết bị phát sinh cảnh báo Đỏ.'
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
        deviceType: 'Truy cập Không cần Cài Agent cho Nhà thầu & Thiết bị Cá nhân (Agentless + Protected Browser)',
        deploymentLocation:
          'Máy tính cá nhân của nhân viên (BYOD) hoặc thiết bị của nhà thầu/đối tác bên ngoài — không thể cài phần mềm Endpoint công ty.',
        role:
          'Truy cập trực tiếp ứng dụng Web/HTTPS nội bộ qua trình duyệt thông qua Sophos Cloud PoP (Public DNS trỏ FQDN ứng dụng về PoP). Khuyến nghị truy cập qua Sophos Protected Browser để kiểm soát DLP chặt chẽ.',
        protectsOrMonitors:
          'Bảo vệ dữ liệu trình duyệt bằng công nghệ Island trên Sophos Protected Browser: chặn sao chép/dán (copy/paste), ngăn tải xuống tệp nhạy cảm, chống chụp màn hình và đóng watermark danh tính người dùng.',
        connectedComponents: [
          {
            nodeId: 'ztna-cloud-pop',
            linkType: 'Agentless HTTPS + IdP Redirect',
            direction: 'User Browser → Sophos Cloud PoP',
            description:
              'Không cần cài đặt ZTNA Agent hay VPN; Cloud PoP kiểm tra xác thực Entra ID / AD và chuyển tiếp an toàn phiên HTTPS tới Web / ERP nội bộ.'
          }
        ],
        shortDescription:
          'Mô hình Agentless cho phép đối tác, nhà thầu hoặc nhân viên dùng máy cá nhân BYOD truy cập nhanh các cổng Web nội bộ mà vẫn giữ lớp xác thực Entra ID / AD và kiểm soát DLP chống rò rỉ dữ liệu qua trình duyệt.',
        highlights: [
          'Không cần cài Agent lên thiết bị cá nhân/nhà thầu — triển khai cấp quyền truy cập Web chỉ trong vài phút.',
          'Public DNS phân giải FQDN trực tiếp về Sophos Cloud PoP; người dùng xác thực MFA xong mới được proxy vào Web/ERP.',
          'Kết hợp Sophos Protected Browser (gói Sophos Workspace Protection) để khóa hành vi tải tệp, in ấn, copy/paste và chụp ảnh màn hình.'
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
        deviceType: 'Trạm trung chuyển Đám mây ZTNA-as-a-Service (Sophos Cloud Point of Presence)',
        deploymentLocation:
          'Hạ tầng đám mây khu vực gần vị trí đặt ứng dụng (chọn vùng PoP tối ưu độ trễ ngay trên Sophos Fusion), nằm trước toàn bộ hệ thống doanh nghiệp.',
        role:
          'Làm điểm hẹn trung gian (Zero Trust Broker) tiếp nhận đường hầm mTLS từ Agent hoặc phiên HTTPS Agentless từ trình duyệt; đối chiếu Token danh tính + Nhóm người dùng + Device Health với chính sách từ Sophos Fusion trước khi ghép luồng qua Outbound 443 của ZTNA Gateway.',
        protectsOrMonitors:
          'Ẩn hoàn toàn địa chỉ IP thật và cổng dịch vụ của Firewall/Server doanh nghiệp khỏi Internet (chống dò quét Shodan/exploit cổng VPN), chỉ cho phép lưu lượng hợp lệ sau xác thực đi tiếp.',
        connectedComponents: [
          {
            nodeId: 'sophos-fusion',
            linkType: 'Policy Enforcement & Token Validation',
            direction: 'Nhận quy tắc chính sách & Health',
            description: 'Cập nhật danh sách tài nguyên, nhóm người dùng hợp lệ và trạng thái Heartbeat Đỏ để chặn kịp thời.'
          },
          {
            nodeId: 'ext-agent-user',
            linkType: 'mTLS Tunnel (Agent-Based)',
            direction: 'Hai chiều tới User bên ngoài',
            description: 'Tiếp nhận các kết nối Web, RDP, SSH, ERP từ ZTNA Agent sau khi kiểm tra danh tính + Health.'
          },
          {
            nodeId: 'ext-byod-user',
            linkType: 'Agentless Web Reverse Proxy',
            direction: 'Browser HTTPS → PoP',
            description: 'Chuyển hướng xác thực Entra ID / AD và phục vụ ứng dụng Web cho thiết bị không cài Agent.'
          },
          {
            nodeId: 'ztna-gateway',
            linkType: 'Outbound 443 Brokered Tunnel',
            direction: 'Nhận kết nối chủ động từ Gateway',
            description: 'Ghép phiên người dùng từ xa xuống ZTNA Gateway nội bộ thông qua kênh Outbound đã thiết lập sẵn.'
          }
        ],
        shortDescription:
          'Sophos Cloud PoP đóng vai trò chốt gác Zero Trust trên đám mây trong mô hình ZTNA-as-a-Service (ZTNAaaS): kiểm tra danh tính + Device Health và ghép nối phiên làm việc vào nội bộ mà doanh nghiệp không phải mở bất kỳ cổng Inbound nào.',
        highlights: [
          'Triển khai chọn vùng PoP gần trụ sở/Cloud nhất để giữ độ trễ truy cập ứng dụng tối thiểu.',
          'Không phơi bày địa chỉ IP công khai hay cổng VPN/NAT của hệ thống nội bộ ra mạng Internet.',
          'Thực thi nguyên tắc kiểm tra liên tục: danh tính hợp lệ ở phút đầu nhưng máy nhiễm mã độc ở phút thứ 10 vẫn bị ngắt kết nối tức thì.'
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
        deviceType: 'Bộ kết nối ZTNA Nội bộ (VM ESXi / Hyper-V / AWS / Azure hoặc tích hợp sẵn trên Sophos Firewall)',
        deploymentLocation:
          'Đặt bên trong ranh giới mạng nội bộ (trước vùng ứng dụng Private Apps & Domain Controller) hoặc kích hoạt trực tiếp module ZTNA tích hợp trên Sophos Firewall.',
        role:
          'Chủ động mở kết nối mã hóa hướng ra (Outbound HTTPS 443) tới Sophos Cloud PoP để nhận lưu lượng đã được ủy quyền và chuyển tiếp nội bộ (App-Level proxy) tới đúng Web Server, ERP hoặc RDP/SSH — đồng thời hỗ trợ xác thực trực tiếp vào Active Directory tại chỗ (bản ZTNA 2.1+ trở lên).',
        protectsOrMonitors:
          'Loại bỏ 100% nhu cầu mở port Inbound hay cấu hình DNAT trên tường lửa biên; đảm bảo chỉ đúng cổng/ứng dụng đích được kết nối và tách biệt hoàn toàn người dùng ngoài khỏi toàn bộ dải LAN nội bộ.',
        connectedComponents: [
          {
            nodeId: 'ztna-cloud-pop',
            linkType: 'Outbound Persistent TLS 443',
            direction: 'Gateway → Cloud PoP (0 Inbound Port)',
            description: 'Kết nối chủ động chiều đi qua cổng 443 giúp Firewall giữ trạng thái đóng cổng hoàn toàn từ bên ngoài.'
          },
          {
            nodeId: 'onprem-ad',
            linkType: 'Direct On-Prem AD Auth (ZTNA 2.1+)',
            direction: 'Hai chiều (Gateway ↔ Domain Controller)',
            description: 'Cho phép xác thực trực tiếp tài khoản Active Directory nội bộ kèm MFA Email OTP khi không dùng Entra ID.'
          },
          {
            nodeId: 'internal-web-apps',
            linkType: 'App-Level Proxy (HTTPS / ERP)',
            direction: 'Một chiều có kiểm soát (Gateway → Web/ERP)',
            description: 'Chuyển tiếp lưu lượng ứng dụng Web nội bộ cho cả người dùng Agent lẫn Agentless.'
          },
          {
            nodeId: 'internal-rdp-ssh',
            linkType: 'Non-Web Micro-Tunnel (RDP / SSH)',
            direction: 'Chỉ cấp cho ZTNA Agent + Health Xanh',
            description: 'Cấp kết nối trực tiếp tới đúng máy chủ quản trị/ERP qua cổng RDP/SSH/DB mà không mở VLAN.'
          }
        ],
        shortDescription:
          'ZTNA Gateway là cầu nối bảo mật đứng bên trong doanh nghiệp — mở Outbound 443 ra Sophos Cloud PoP nên tường lửa không phải mở bất kỳ cổng Inbound nào, hỗ trợ chạy trên VMware ESXi, Hyper-V, Cloud hoặc tích hợp ngay trên Sophos Firewall.',
        highlights: [
          'Kiến trúc Outbound-only (cổng 443): triệt tiêu bề mặt tấn công cổng VPN/DNAT truyền thống.',
          'Triển khai linh hoạt: máy ảo gọn nhẹ (ESXi / Hyper-V / AWS / Azure) hoặc bật trực tiếp trên Sophos Firewall (v19.5 MR3+ / v20+).',
          'Hỗ trợ xác thực trực tiếp Active Directory tại chỗ (ZTNA 2.1+) cho tổ chức chưa đưa danh tính lên Entra ID.'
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
        deviceType: 'Hệ thống Thư mục & Định danh Nội bộ (On-Premises Microsoft Active Directory Domain Controller)',
        deploymentLocation:
          'Bên trong mạng doanh nghiệp (Corporate Network), kết nối nội bộ với ZTNA Gateway và đồng bộ nhóm bảo mật lên Sophos Fusion qua công cụ AD Sync (hoặc lên Entra ID qua Microsoft Entra Connect).',
        role:
          'Cung cấp nguồn danh tính người dùng và Security Group nội bộ cho doanh nghiệp vận hành On-Premises AD — vừa dùng được qua mô hình Hybrid (AD → Entra Connect → Entra ID), vừa hỗ trợ làm IdP trực tiếp từ bản ZTNA 2.1+ kèm MFA Email OTP / Captcha.',
        protectsOrMonitors:
          'Lưu ý kỹ thuật khi triển khai: hỗ trợ mô hình Single-Domain trong Forest, yêu cầu gán người dùng vào Security/Distribution Group chuẩn (AD Sync không đọc Primary Group mặc định).',
        connectedComponents: [
          {
            nodeId: 'sophos-fusion',
            linkType: 'Sophos AD Sync Tool',
            direction: 'Đồng bộ Nhóm (AD → Sophos Fusion)',
            description: 'Đồng bộ danh sách User và Security Group nội bộ (không nhận Primary Group) lên chính sách ZTNA.'
          },
          {
            nodeId: 'ztna-gateway',
            linkType: 'On-Premises Identity Provider (ZTNA 2.1+)',
            direction: 'Xác thực Trực tiếp (Gateway ↔ DC)',
            description: 'Xác thực đăng nhập trực tiếp với AD nội bộ kèm Email OTP khi doanh nghiệp chưa dùng Entra ID.'
          }
        ],
        shortDescription:
          'Active Directory tại chỗ hoạt động trơn tru với Sophos ZTNA theo cả 2 lộ trình: đồng bộ Hybrid lên Microsoft Entra ID qua Entra Connect, hoặc cấu hình On-Prem AD làm IdP trực tiếp từ bản ZTNA 2.1+ mà không bắt buộc phải có Entra ID.',
        highlights: [
          'Hỗ trợ Direct On-Premises AD IdP (ZTNA 2.1+ / Sophos Firewall v19.5 MR3+): dùng tài khoản Domain Controller nội bộ + Email OTP.',
          'Công cụ AD Sync đồng bộ gọn nhẹ nhóm Security Group lên Sophos Fusion để phân quyền ứng dụng.',
          'Lưu ý thiết kế thực tế: áp dụng mô hình Single-Domain và đảm bảo User là thành viên của Security Group (không dùng chỉ mỗi Primary Group).'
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
        deviceType: 'Ứng dụng Web, ERP, CRM & Cổng Nội bộ (HTTPS App-Level Resources)',
        deploymentLocation:
          'Phân vùng máy chủ ứng dụng nội bộ phía sau ZTNA Gateway (On-Premises Data Center hoặc Private Cloud AWS/Azure/GCP).',
        role:
          'Cung cấp các ứng dụng Web nghiệp vụ thiết yếu (ERP Web, cổng nhân sự HRM, hệ thống kế toán, wiki nội bộ) qua kết nối App-Level được proxy cục bộ từ ZTNA Gateway.',
        protectsOrMonitors:
          'Ẩn hoàn toàn khỏi Internet (không cần NAT port 443 tại Firewall biên), chỉ nhận lưu lượng nội bộ xuất phát từ ZTNA Gateway đã qua kiểm tra Entra ID / AD và chính sách nhóm.',
        connectedComponents: [
          {
            nodeId: 'ztna-gateway',
            linkType: 'Local HTTPS Reverse Proxy (App-Level)',
            direction: 'Gateway → Web / ERP Portal',
            description: 'Hỗ trợ phục vụ cho cả nhân sự dùng ZTNA Agent và nhà thầu/BYOD qua Protected Browser.'
          }
        ],
        shortDescription:
          'Nhóm ứng dụng Web/HTTPS nội bộ có thể được công bố an toàn qua ZTNA cho cả máy nhân viên cài Agent lẫn thiết bị BYOD/nhà thầu không cài Agent — thay thế hoàn toàn việc mở NAT port công khai trên Firewall.',
        highlights: [
          'Hỗ trợ đồng thời cả hai chế độ Agent-based và Agentless (Protected Browser) trên cùng tài nguyên Web.',
          'Không cần mở cổng 80/443 trên Firewall biên ra ngoài Internet.',
          'Phân quyền chi tiết từng URL/ứng dụng theo từng Security Group trên Entra ID hoặc Active Directory.'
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
        deviceType: 'Hệ thống Quản trị, Máy chủ Cơ sở Dữ liệu & Phần mềm Phi-Web (TCP / RDP / SSH / SMB)',
        deploymentLocation:
          'Phân vùng máy chủ lõi nhạy cảm bên trong Corporate Network — tuyệt đối không mở cổng RDP (3389), SSH (22) hay SQL ra Internet.',
        role:
          'Phục vụ kỹ sư IT quản trị máy chủ (RDP/SSH), truy vấn cơ sở dữ liệu hoặc phần mềm client–server chuyên dụng — chỉ cho phép truy cập qua ZTNA Agent (không hỗ trợ Agentless) khi Device Health đạt trạng thái Xanh.',
        protectsOrMonitors:
          'Chặt chẽ ở cấp giao thức và ứng dụng: chỉ mở đúng cặp IP/cổng của máy chủ được phân quyền cho nhóm quản trị, chặn hoàn toàn di chuyển ngang sang các máy chủ khác và tự ngắt ngay nếu máy trạm từ xa đổi Đỏ.',
        connectedComponents: [
          {
            nodeId: 'ztna-gateway',
            linkType: 'Non-Web TCP Micro-Tunnel',
            direction: 'Gateway → Đúng Cổng RDP / SSH / DB',
            description: 'Chỉ cho phép kết nối xuất phát từ máy đã cài Sophos ZTNA Agent và đạt Device Health Xanh.'
          }
        ],
        shortDescription:
          'Các hệ thống trọng yếu dùng giao thức phi-Web (RDP, SSH, phần mềm ERP Client, Database) được khóa chặt nhất: bắt buộc phải có Sophos ZTNA Agent + Device Health Xanh và không mở dải mạng LAN phẳng như VPN cũ.',
        highlights: [
          'Thay thế hoàn toàn Remote VPN cho tác vụ quản trị RDP / SSH — loại bỏ rủi ro mở cổng 3389/22 hay dò quét mạng nội bộ.',
          'Yêu cầu bắt buộc ZTNA Agent + Security Heartbeat™ Xanh; máy BYOD không cài Agent không thể chạm tới vùng máy chủ này.',
          'Ngắt phiên quản trị lập tức nếu phát hiện rủi ro mã độc phát sinh trên máy kỹ sư.'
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
        label: '①⑤ Vi-đường hầm mTLS (Agent-Based)',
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
        label: '⑤ Kết nối Chủ động Outbound HTTPS 443 (0 cổng Inbound)',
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
        viTitle: 'Bước 5: Thiết lập mTLS User ↔ Cloud PoP ↔ ZTNA Gateway (0 cổng mở Inbound)',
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
