window.SP = window.SP || {};

(function (SP) {
  'use strict';

  var DEFAULT_STATE = {
    users: 100,
    servers: 10,
    term: '1y',
    multiSite: false,
    hoUsers: 100,
    hoHa: 'single',
    hoModelOverride: '',
    branches: [],
    fwPackage: 'xstream',
    fwLoadProfile: 'standard',
    fwAddons: {
      emailProtection: false,
      webServerProtection: false
    },
    selectedIds: ['sophos-endpoint', 'sophos-firewall'],
    subOptions: {
      mdrTier: 'mdr',
      emailTier: 'email',
      mobileTier: 'full',
      siemRetention: '13m',
      ndrSensor: 'vm',
      ndrHwQty: 1,
      ndrIdsIps: false
    },
    infra: {
      switchQty: 0,
      apQty: 0
    },
    industryPresetId: '',
    proposalMeta: {
      customerName: '',
      consultantName: '',
      projectNote: '',
      includeTechAppendix: false
    },
    activeSubView: 'calc',
    activeGroup: 'all'
  };

  var TERMS = [
    { id: '1y', label: '1 năm', shortLabel: '1 năm (12 MOS)', mosLabel: '12 MOS', months: 12 },
    { id: '2y', label: '2 năm', shortLabel: '2 năm (24 MOS)', mosLabel: '24 MOS', months: 24 },
    { id: '3y', label: '3 năm', shortLabel: '3 năm (36 MOS)', mosLabel: '36 MOS', months: 36 }
  ];

  var PRESETS = [
    {
      id: 'smb',
      label: 'SMB (35U / 3S)',
      description: 'Văn phòng 1 điểm · Sophos Firewall + Sophos Endpoint',
      state: {
        users: 35,
        servers: 3,
        term: '1y',
        multiSite: false,
        hoUsers: 35,
        hoHa: 'single',
        hoModelOverride: '',
        branches: [],
        fwPackage: 'xstream',
        fwLoadProfile: 'standard',
        fwAddons: {
          emailProtection: false,
          webServerProtection: false
        },
        selectedIds: ['sophos-endpoint', 'sophos-firewall'],
        subOptions: {
          mdrTier: 'mdr',
          emailTier: 'email',
          mobileTier: 'full',
          siemRetention: '13m'
        },
        infra: {
          switchQty: 0,
          apQty: 0
        }
      }
    },
    {
      id: 'midmarket',
      label: 'Mid-Market (150U / 15S + 2 CN)',
      description: 'Trụ sở HA A-P + 2 chi nhánh · Sophos Firewall + Sophos Endpoint',
      state: {
        users: 150,
        servers: 15,
        term: '1y',
        multiSite: true,
        hoUsers: 90,
        hoHa: 'ha-ap',
        hoModelOverride: '',
        branches: [
          { id: 'branch-1', name: 'Chi nhánh 1', users: 30, ha: 'single', modelOverride: '' },
          { id: 'branch-2', name: 'Chi nhánh 2', users: 30, ha: 'single', modelOverride: '' }
        ],
        fwPackage: 'xstream',
        fwLoadProfile: 'standard',
        fwAddons: {
          emailProtection: false,
          webServerProtection: false
        },
        selectedIds: [
          'sophos-endpoint',
          'sophos-firewall'
        ],
        subOptions: {
          mdrTier: 'mdr',
          emailTier: 'email',
          mobileTier: 'full',
          siemRetention: '13m'
        },
        infra: {
          switchQty: 0,
          apQty: 0
        }
      }
    },
    {
      id: 'enterprise',
      label: 'Enterprise (500U / 50S + 4 CN)',
      description: 'HO + 4 chi nhánh · Xstream Plus · Sophos Firewall + Sophos Endpoint',
      state: {
        users: 500,
        servers: 50,
        term: '3y',
        multiSite: true,
        hoUsers: 260,
        hoHa: 'ha-ap',
        hoModelOverride: '',
        branches: [
          { id: 'branch-1', name: 'Chi nhánh 1 (Hà Nội)', users: 80, ha: 'ha-ap', modelOverride: '' },
          { id: 'branch-2', name: 'Chi nhánh 2 (Đà Nẵng)', users: 60, ha: 'single', modelOverride: '' },
          { id: 'branch-3', name: 'Chi nhánh 3 (Cần Thơ)', users: 50, ha: 'single', modelOverride: '' },
          { id: 'branch-4', name: 'Chi nhánh 4 (Nhà máy)', users: 50, ha: 'single', modelOverride: '' }
        ],
        fwPackage: 'xstream-plus',
        fwLoadProfile: 'standard',
        fwAddons: {
          emailProtection: false,
          webServerProtection: false
        },
        selectedIds: [
          'sophos-endpoint',
          'sophos-firewall'
        ],
        subOptions: {
          mdrTier: 'mdr',
          emailTier: 'email',
          mobileTier: 'full',
          siemRetention: '13m'
        },
        infra: {
          switchQty: 0,
          apQty: 0
        }
      }
    }
  ];

  var INDUSTRY_PRESETS = [
    {
      id: 'bfsi',
      label: 'Tài chính – Chứng khoán',
      shortScale: '300U/40S · 3 điểm · 3 năm',
      iconKey: 'shield',
      sectorBadge: 'Kiểm soát 24/7 & Kiểm toán Log',
      standardsHint: 'ISO 27001 · PCI-DSS · SOC 2',
      challenge:
        'Bảo vệ hệ thống giao dịch trực tuyến và dữ liệu khách hàng nhạy cảm, ngăn chặn tấn công có chủ đích vào tài khoản đặc quyền và đáp ứng yêu cầu lưu trữ log kiểm toán nhiều năm.',
      architectureSummary:
        'Triển khai dịch vụ Sophos MDR Plus 24/7 kết hợp Next-Gen SIEM lưu trữ 3 năm, rà soát bề mặt tấn công (Managed Risk), bảo vệ danh tính (ITDR) và cụm Firewall XGS HA xử lý lưu lượng giải mã TLS lớn.',
      valueHighlights: [
        'Giám sát và ứng phó sự cố 24/7 qua Sophos MDR Plus, loại bỏ gánh nặng trực ca đêm cho đội ngũ IT nội bộ.',
        'Lưu trữ log kiểm toán 3 năm trên Next-Gen SIEM tính theo User/Server, dễ dự toán ngân sách vì không phụ thuộc dung lượng GB log/ngày.',
        'Cụm Firewall XGS HA Active-Passive gói Xstream Protection Plus tối ưu hiệu năng giải mã TLS và mở rộng lưu trữ báo cáo 1 năm.'
      ],
      state: {
        users: 300,
        servers: 40,
        term: '3y',
        multiSite: true,
        hoUsers: 200,
        hoHa: 'ha-ap',
        hoModelOverride: '',
        branches: [
          { id: 'bfsi-cn-1', name: 'Chi nhánh Hà Nội', users: 60, ha: 'ha-ap', modelOverride: '' },
          { id: 'bfsi-cn-2', name: 'Trung tâm Giao dịch', users: 40, ha: 'single', modelOverride: '' }
        ],
        fwPackage: 'xstream-plus',
        fwLoadProfile: 'heavy-tls',
        fwAddons: {
          emailProtection: false,
          webServerProtection: false
        },
        selectedIds: [
          'sophos-mdr',
          'sophos-firewall',
          'sophos-next-gen-siem',
          'sophos-managed-risk',
          'sophos-itdr',
          'sophos-email'
        ],
        subOptions: {
          mdrTier: 'mdr-plus',
          emailTier: 'email-plus',
          mobileTier: 'full',
          siemRetention: '3y'
        },
        infra: {
          switchQty: 0,
          apQty: 0
        }
      }
    },
    {
      id: 'manufacturing',
      label: 'Sản xuất – Khu công nghiệp',
      shortScale: '250U/30S · Nhà máy · 3 năm',
      iconKey: 'ndr',
      sectorBadge: 'Mạng OT / IoT & Nhà máy',
      standardsHint: 'ISO 27001 · Zero Trust OT/IT',
      challenge:
        'Hệ thống dây chuyền nhà máy có nhiều thiết bị OT/PLC, máy công nghiệp và camera không thể cài agent bảo mật, dễ phát sinh nguy cơ lây lan giữa vùng văn phòng IT và phân xưởng OT.',
      architectureSummary:
        'Kết hợp Sophos MDR 24/7 bảo vệ máy trạm/máy chủ với Sophos NDR giám sát thụ động lưu lượng nội bộ (East–West) qua SPAN/TAP, đồng bộ cụm Firewall XGS HA, Switch và Wi-Fi AP6 tại phân xưởng.',
      valueHighlights: [
        'Phát hiện bất thường trong lưu lượng mạng nội bộ tại vùng OT/IoT không cài agent nhờ cảm biến Sophos NDR.',
        'Cụm Firewall XGS HA Active-Passive bảo vệ kết nối SD-WAN giữa trụ sở chính (HO) và nhà máy KCN.',
        'Quản trị tập trung Switch, Access Point AP6 và Endpoint trên một nền tảng duy nhất Sophos Fusion.'
      ],
      state: {
        users: 250,
        servers: 30,
        term: '3y',
        multiSite: true,
        hoUsers: 90,
        hoHa: 'ha-ap',
        hoModelOverride: '',
        branches: [
          { id: 'mfg-plant-1', name: 'Nhà máy KCN', users: 160, ha: 'ha-ap', modelOverride: '' }
        ],
        fwPackage: 'xstream',
        fwLoadProfile: 'standard',
        fwAddons: {
          emailProtection: false,
          webServerProtection: false
        },
        selectedIds: [
          'sophos-mdr',
          'sophos-firewall',
          'sophos-ndr',
          'sophos-switch',
          'sophos-wireless'
        ],
        subOptions: {
          mdrTier: 'mdr',
          emailTier: 'email',
          mobileTier: 'full',
          siemRetention: '13m'
        },
        infra: {
          switchQty: 4,
          apQty: 8
        }
      }
    },
    {
      id: 'retail',
      label: 'Chuỗi Bán lẻ Đa điểm',
      shortScale: '200U/15S · 6 điểm · 1 năm',
      iconKey: 'firewall',
      sectorBadge: 'SD-WAN & Quản trị Tập trung',
      standardsHint: 'PCI-DSS POS · SD-WAN Cloud',
      challenge:
        'Vận hành đồng bộ nhiều cửa hàng, kho bãi phân tán với đội ngũ IT mỏng tại điểm bán; cần kết nối VPN/SD-WAN ổn định về trụ sở và tự động cô lập máy POS khi nhiễm mã độc.',
      architectureSummary:
        'Triển khai Firewall XGS từ Trụ sở (HA Active-Passive) tới 5 điểm bán, đồng bộ Switch, Wi-Fi AP6 và Sophos Endpoint với cơ chế Security Heartbeat™ quản trị tập trung trên Sophos Fusion.',
      valueHighlights: [
        'Cấu hình đồng bộ SD-WAN và chính sách mạng cho HO cùng 5 cửa hàng từ xa qua Sophos Fusion.',
        'Tự động cô lập máy trạm hoặc máy POS gặp sự cố qua cơ chế Security Heartbeat™.',
        'Đơn giản hóa vận hành hạ tầng mạng cửa hàng gồm Firewall XGS, Switch PoE và Wi-Fi AP6 trên cùng một hệ sinh thái.'
      ],
      state: {
        users: 200,
        servers: 15,
        term: '1y',
        multiSite: true,
        hoUsers: 75,
        hoHa: 'ha-ap',
        hoModelOverride: '',
        branches: [
          { id: 'ret-1', name: 'Cửa hàng 1', users: 25, ha: 'single', modelOverride: '' },
          { id: 'ret-2', name: 'Cửa hàng 2', users: 25, ha: 'single', modelOverride: '' },
          { id: 'ret-3', name: 'Cửa hàng 3', users: 25, ha: 'single', modelOverride: '' },
          { id: 'ret-4', name: 'Cửa hàng 4', users: 25, ha: 'single', modelOverride: '' },
          { id: 'ret-5', name: 'Cửa hàng 5', users: 25, ha: 'single', modelOverride: '' }
        ],
        fwPackage: 'xstream',
        fwLoadProfile: 'standard',
        fwAddons: {
          emailProtection: false,
          webServerProtection: false
        },
        selectedIds: [
          'sophos-endpoint',
          'sophos-firewall',
          'sophos-switch',
          'sophos-wireless'
        ],
        subOptions: {
          mdrTier: 'mdr',
          emailTier: 'email',
          mobileTier: 'full',
          siemRetention: '13m'
        },
        infra: {
          switchQty: 6,
          apQty: 10
        }
      }
    },
    {
      id: 'tech-hybrid',
      label: 'Công nghệ & Hybrid SaaS',
      shortScale: '150U/20S · 1 điểm · 1 năm',
      iconKey: 'ai-defense',
      sectorBadge: 'Hybrid Work & Kiểm soát GenAI',
      standardsHint: 'ISO 27001 · SOC 2 · Zero Trust',
      challenge:
        'Nhân sự làm việc linh hoạt thường xuyên dùng ứng dụng SaaS, công cụ GenAI và tài khoản Microsoft Entra ID, tiềm ẩn rủi ro rò rỉ mã nguồn, Shadow AI và tấn công phishing.',
      architectureSummary:
        'Kết hợp Sophos XDR, Workspace Protection (Protected Browser, ZTNA, DNS), AI Defense, Email Plus và ITDR để bảo vệ danh tính, dữ liệu trình duyệt và phân tích điều tra đa tầng.',
      valueHighlights: [
        'Phát hiện và kiểm soát rủi ro Shadow AI (công cụ GenAI chưa được phê duyệt) thông qua Sophos AI Defense.',
        'Thay thế VPN truyền thống bằng ZTNA và trình duyệt bảo mật Sophos Protected Browser cho nhân sự làm việc từ xa.',
        'Giám sát liên tục cấu hình danh tính Microsoft Entra ID / AD kết hợp lớp lọc Email Plus chống giả mạo.'
      ],
      state: {
        users: 150,
        servers: 20,
        term: '1y',
        multiSite: false,
        hoUsers: 150,
        hoHa: 'single',
        hoModelOverride: '',
        branches: [],
        fwPackage: 'xstream',
        fwLoadProfile: 'standard',
        fwAddons: {
          emailProtection: false,
          webServerProtection: false
        },
        selectedIds: [
          'sophos-xdr',
          'sophos-workspace-protection',
          'sophos-ai-defense',
          'sophos-email',
          'sophos-itdr'
        ],
        subOptions: {
          mdrTier: 'mdr',
          emailTier: 'email-plus',
          mobileTier: 'full',
          siemRetention: '13m'
        },
        infra: {
          switchQty: 0,
          apQty: 0
        }
      }
    },
    {
      id: 'healthcare-edu',
      label: 'Y tế – Giáo dục',
      shortScale: '300U/25S · 2 Cơ sở · 1 năm',
      iconKey: 'advisory',
      sectorBadge: 'Hồ sơ Số & Thiết bị Di động',
      standardsHint: 'Bảo vệ Dữ liệu & Wi-Fi Campus',
      challenge:
        'Mật độ người dùng Wi-Fi và thiết bị di động/cá nhân cao; hệ thống lưu trữ hồ sơ bệnh án hoặc học liệu số thường xuyên là mục tiêu của ransomware và email giả mạo.',
      architectureSummary:
        'Kết hợp Sophos MDR 24/7 bảo vệ máy trạm/máy chủ với Firewall XGS HA tại cơ sở chính, Sophos Email, quản trị thiết bị di động (Mobile MDM + MTD) và phủ sóng Wi-Fi AP6.',
      valueHighlights: [
        'Chủ động phát hiện và ngăn chặn ransomware 24/7, kể cả ngoài giờ hành chính, cùng đội ngũ chuyên gia Sophos MDR.',
        'Kiểm soát an toàn điện thoại và máy tính bảng nghiệp vụ bằng Sophos Mobile (UEM + MTD).',
        'Bảo vệ hộp thư trước lừa đảo mạo danh và quản trị tập trung hệ thống Wi-Fi AP6 giữa 2 cơ sở.'
      ],
      state: {
        users: 300,
        servers: 25,
        term: '1y',
        multiSite: true,
        hoUsers: 220,
        hoHa: 'ha-ap',
        hoModelOverride: '',
        branches: [
          { id: 'he-cs-2', name: 'Cơ sở 2 / Phân hiệu', users: 80, ha: 'single', modelOverride: '' }
        ],
        fwPackage: 'xstream',
        fwLoadProfile: 'standard',
        fwAddons: {
          emailProtection: false,
          webServerProtection: false
        },
        selectedIds: [
          'sophos-mdr',
          'sophos-firewall',
          'sophos-email',
          'sophos-mobile',
          'sophos-wireless'
        ],
        subOptions: {
          mdrTier: 'mdr',
          emailTier: 'email',
          mobileTier: 'full',
          siemRetention: '13m'
        },
        infra: {
          switchQty: 0,
          apQty: 12
        }
      }
    }
  ];

  var FIREWALL_PACKAGES = [
    {
      id: 'standard',
      label: 'Standard Protection',
      shortLabel: 'Standard',
      includesEnhancedPlus: false,
      summary: 'Network Protection, Web Protection, IPS & Enhanced Support (HA Active-Passive cần thêm Enhanced Plus Upgrade)',
      bomDescLines: [
        {
          prefix: '+',
          heading: 'Network Protection',
          text: 'Xstream TLS/DPI engine, IPS, ATP, Security Heartbeat, SD-RED VPN, reporting'
        },
        {
          prefix: '+',
          heading: 'Web Protection',
          text: 'Xstream TLS/DPI engine, Web Control, Application Control, reporting'
        },
        {
          prefix: '+',
          heading: 'Enhanced Support',
          text: '24/7 support, feature updates, advanced replacement hardware warranty'
        }
      ]
    },
    {
      id: 'xstream',
      label: 'Xstream Protection',
      shortLabel: 'Xstream',
      includesEnhancedPlus: false,
      summary: 'Standard + Zero-Day Threat Protection, DNS Protection & Central Orchestration (HA Active-Passive cần thêm Enhanced Plus Upgrade)',
      bomDescLines: [
        {
          prefix: '+',
          heading: 'Network Protection',
          text: 'Xstream TLS/DPI engine, IPS, ATP, Security Heartbeat, SD-RED VPN, reporting'
        },
        {
          prefix: '+',
          heading: 'Web Protection',
          text: 'Xstream TLS/DPI engine, Web Control, Application Control, reporting'
        },
        {
          prefix: '+',
          heading: 'Zero-Day Protection',
          text: 'Machine Learning & Sandboxing file analysis, reporting'
        },
        {
          prefix: '+',
          heading: 'Central Orchestration',
          text: 'SD-WAN VPN orchestration, Sophos Fusion Firewall Reporting (30-day), MDR/XDR-ready'
        },
        {
          prefix: '+',
          heading: 'DNS Protection',
          text: 'Cloud-based DNS service for web protection and compliance'
        },
        {
          prefix: '+',
          heading: 'Bundle-only Features',
          text: 'Active Threat Response (MDR/XDR & 3rd-party threat feeds), NDR Essentials'
        },
        {
          prefix: '+',
          heading: 'Enhanced Support',
          text: '24/7 support, feature updates, advanced replacement hardware warranty'
        }
      ]
    },
    {
      id: 'xstream-plus',
      label: 'Xstream Protection Plus',
      shortLabel: 'Xstream Plus',
      includesEnhancedPlus: true,
      summary: 'Xstream + Đã gồm sẵn Enhanced Plus Support (RMA cho thiết bị Passive HA), Firewall Reporting 1 năm và License Workspace Protection tặng kèm theo dòng XGS',
      bomDescLines: [
        {
          prefix: '+',
          heading: 'Full Xstream Protection',
          text: 'Network, Web, Zero-Day, Central Orchestration, DNS Protection, Active Threat Response & NDR Essentials'
        },
        {
          prefix: '+',
          heading: 'Sophos Fusion Firewall Reporting',
          text: 'Extended up to 1-year cloud reporting retention'
        },
        {
          prefix: '+',
          heading: 'Sophos Workspace Protection',
          text: 'Included user licenses (model-dependent)'
        },
        {
          prefix: '+',
          heading: 'Enhanced Plus Support',
          text: 'VIP 24/7 support, add-on hardware warranty, Advanced RMA including passive HA device'
        }
      ]
    }
  ];

  var FIREWALL_SUPPORT_DESCS = {
    enhancedPlusUpgrade: [
      {
        prefix: '',
        heading: 'Enhanced Plus Support',
        text: 'VIP 24/7 support, hardware warranty for add-ons, optional TAM. Required on primary unit in Active/Passive HA for Advanced RMA on the passive device.'
      }
    ]
  };

  var FIREWALL_ADDONS = [
    {
      id: 'emailProtection',
      label: 'Email Protection',
      skuSuffix: 'Email Protection',
      shortLabel: '+ Email Protection',
      summary: 'Anti-spam, SPX Email Encryption, and DLP',
      bomDescLines: [
        {
          prefix: '+',
          heading: 'Email Protection',
          text: 'Anti-spam, SPX Email Encryption, and DLP'
        }
      ]
    },
    {
      id: 'webServerProtection',
      label: 'Web Server Protection (WAF)',
      skuSuffix: 'Web Server Protection',
      shortLabel: '+ Web Server Protection',
      summary: 'Web Application Firewall (WAF) and reverse proxy',
      bomDescLines: [
        {
          prefix: '+',
          heading: 'Web Server Protection',
          text: 'Web Application Firewall (WAF) and reverse proxy'
        }
      ]
    }
  ];

  var HA_MODES = [
    {
      id: 'single',
      label: 'Đơn',
      shortLabel: 'Đơn (1 thiết bị)',
      hwQty: 1,
      licQty: 1,
      needsEnhancedPlus: false,
      note: '1 thiết bị phần cứng + 1 gói Protection License'
    },
    {
      id: 'ha-ap',
      label: 'HA Active-Passive',
      shortLabel: 'HA Active-Passive (2 thiết bị)',
      hwQty: 2,
      licQty: 1,
      needsEnhancedPlus: true,
      note: 'Active-Passive HA: 2 phần cứng, 1 gói Protection và 1 gói Enhanced to Enhanced Plus Support Upgrade để RMA thiết bị Passive (gói Xstream Protection Plus đã gồm sẵn)'
    },
    {
      id: 'ha-aa',
      label: 'HA Active-Active',
      shortLabel: 'HA Active-Active (2 thiết bị)',
      hwQty: 2,
      licQty: 2,
      needsEnhancedPlus: false,
      note: 'Cụm Active-Active: cần 2 thiết bị phần cứng và 2 gói Protection License riêng biệt'
    }
  ];

  var LOAD_PROFILES = [
    {
      id: 'standard',
      label: 'Tiêu chuẩn',
      shortLabel: 'Tiêu chuẩn',
      tierOffset: 0,
      note: 'Định cỡ chuẩn theo 3 bảng ngưỡng User Sophos (Standard / Xstream / Xstream + Mail-WAF)'
    },
    {
      id: 'heavy-tls',
      label: 'Full TLS / VPN nặng',
      shortLabel: 'Full TLS / VPN nặng',
      tierOffset: 0,
      note: 'Áp dụng bảng định cỡ Xstream / Full-Stack; khuyến nghị rà soát thông lượng thực tế nếu lưu lượng giải mã TLS đặc biệt cao'
    }
  ];

  var ENDPOINT_TIER_ORDER = [
    'sophos-endpoint',
    'sophos-edr',
    'sophos-xdr',
    'sophos-mdr'
  ];

  var XGS_SIZING_TABLES = {
    standard: [
      { max: 15, model: 'XGS 88' },
      { max: 20, model: 'XGS 108' },
      { max: 30, model: 'XGS 118' },
      { max: 40, model: 'XGS 128' },
      { max: 80, model: 'XGS 138' },
      { max: 150, model: 'XGS 2100' },
      { max: 250, model: 'XGS 2300' },
      { max: 350, model: 'XGS 3100' },
      { max: 500, model: 'XGS 3300' },
      { max: 1000, model: 'XGS 4300' },
      { max: 1900, model: 'XGS 4500' },
      { max: 3200, model: 'XGS 5500' },
      { max: 7000, model: 'XGS 6500' },
      { max: 12000, model: 'XGS 7500' },
      { max: 9999999, model: 'XGS 8500' }
    ],
    xstream: [
      { max: 10, model: 'XGS 88' },
      { max: 15, model: 'XGS 108' },
      { max: 25, model: 'XGS 118' },
      { max: 30, model: 'XGS 128' },
      { max: 60, model: 'XGS 138' },
      { max: 120, model: 'XGS 2100' },
      { max: 200, model: 'XGS 2300' },
      { max: 300, model: 'XGS 3100' },
      { max: 400, model: 'XGS 3300' },
      { max: 800, model: 'XGS 4300' },
      { max: 1600, model: 'XGS 4500' },
      { max: 3000, model: 'XGS 5500' },
      { max: 6500, model: 'XGS 6500' },
      { max: 10000, model: 'XGS 7500' },
      { max: 9999999, model: 'XGS 8500' }
    ],
    xwaf: [
      { max: 8, model: 'XGS 108' },
      { max: 15, model: 'XGS 118' },
      { max: 25, model: 'XGS 128' },
      { max: 40, model: 'XGS 138' },
      { max: 100, model: 'XGS 2100' },
      { max: 170, model: 'XGS 2300' },
      { max: 250, model: 'XGS 3100' },
      { max: 350, model: 'XGS 3300' },
      { max: 700, model: 'XGS 4300' },
      { max: 1400, model: 'XGS 4500' },
      { max: 2500, model: 'XGS 5500' },
      { max: 6000, model: 'XGS 6500' },
      { max: 9000, model: 'XGS 7500' },
      { max: 9999999, model: 'XGS 8500' }
    ]
  };

  var XGS_TIERS = [
    {
      index: 0,
      model: 'XGS 88',
      maxUsers: 10,
      maxStandard: 15,
      maxXstream: 10,
      maxFullStack: 0,
      xstreamPlusWorkspaceUsers: 5,
      xstreamPlusReportingBlocks: 5,
      perf: { fwMbps: 9900, threatMbps: 2000, tlsMbps: 600, vpnMbps: 6000, arch: 'Virtual FastPath · 4× 2.5GE · Fanless' },
      segment: 'Văn phòng nhỏ / Micro Branch (≤ 10–15 Users)',
      hwDescription: 'XGS 88 HW Appliance with 4 x 2.5GE copper ports, 16 GB eMMC, fanless + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 1,
      model: 'XGS 108',
      maxUsers: 15,
      maxStandard: 20,
      maxXstream: 15,
      maxFullStack: 8,
      xstreamPlusWorkspaceUsers: 5,
      xstreamPlusReportingBlocks: 5,
      perf: { fwMbps: 12500, threatMbps: 2500, tlsMbps: 800, vpnMbps: 8250, arch: 'Virtual FastPath · 6× 2.5GE + 1 SFP · Fanless' },
      segment: 'SMB / Chi nhánh nhỏ (≤ 15–20 Users)',
      hwDescription: 'XGS 108 HW Appliance with 6 x 2.5GE + 1 SFP ports, 64 GB UFS 2.1, fanless + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 2,
      model: 'XGS 118',
      maxUsers: 25,
      maxStandard: 30,
      maxXstream: 25,
      maxFullStack: 15,
      xstreamPlusWorkspaceUsers: 5,
      xstreamPlusReportingBlocks: 10,
      perf: { fwMbps: 15500, threatMbps: 3250, tlsMbps: 1100, vpnMbps: 13000, arch: 'Virtual FastPath · 9× 2.5GE + 1 SFP' },
      segment: 'SMB / Chi nhánh vừa (≤ 25–30 Users)',
      hwDescription: 'XGS 118 HW Appliance with 9 x 2.5GE + 1 SFP ports, 1 expansion bay (5G), 64 GB UFS 2.1 + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 3,
      model: 'XGS 128',
      maxUsers: 30,
      maxStandard: 40,
      maxXstream: 30,
      maxFullStack: 25,
      xstreamPlusWorkspaceUsers: 10,
      xstreamPlusReportingBlocks: 10,
      perf: { fwMbps: 19100, threatMbps: 4000, tlsMbps: 1450, vpnMbps: 15050, arch: 'Virtual FastPath · 9× 2.5GE + 1 SFP' },
      segment: 'Doanh nghiệp nhỏ (≤ 30–40 Users)',
      hwDescription: 'XGS 128 HW Appliance with 9 x 2.5GE + 1 SFP ports, 1 expansion bay (5G), 64 GB UFS 2.1 + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 4,
      model: 'XGS 138',
      maxUsers: 60,
      maxStandard: 80,
      maxXstream: 60,
      maxFullStack: 40,
      xstreamPlusWorkspaceUsers: 10,
      xstreamPlusReportingBlocks: 10,
      perf: { fwMbps: 19100, threatMbps: 5400, tlsMbps: 1900, vpnMbps: 6600, arch: 'NPU phần cứng · 2× 10GE SFP+ · 2× 2.5GE PoE' },
      segment: 'Văn phòng 31–80 Users',
      hwDescription: 'XGS 138 HW Appliance with 4 GE + 2 x 2.5GE PoE (30W) + 2 SFP+ (10GE) ports, 1 expansion bay (5G), 64 GB M.2 + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 5,
      model: 'XGS 2100',
      maxUsers: 120,
      maxStandard: 150,
      maxXstream: 120,
      maxFullStack: 100,
      xstreamPlusWorkspaceUsers: 25,
      xstreamPlusReportingBlocks: 10,
      perf: { fwMbps: 30000, threatMbps: 5600, tlsMbps: 2000, vpnMbps: 17000, arch: 'NPU phần cứng · 1U · 8 GE + 2 SFP + 1 Flexi' },
      segment: 'Mid-Market 61–150 Users',
      hwDescription: 'XGS 2100 HW Appliance (1U) with 8 GE + 2 SFP ports, 1 Flexi Port bay, 120 GB SATA-III SSD + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 6,
      model: 'XGS 2300',
      maxUsers: 200,
      maxStandard: 250,
      maxXstream: 200,
      maxFullStack: 170,
      xstreamPlusWorkspaceUsers: 25,
      xstreamPlusReportingBlocks: 10,
      perf: { fwMbps: 39000, threatMbps: 5900, tlsMbps: 2100, vpnMbps: 20500, arch: 'NPU phần cứng · 1U · 8 GE + 2 SFP + 1 Flexi' },
      segment: 'Mid-Market 121–250 Users',
      hwDescription: 'XGS 2300 HW Appliance (1U) with 8 GE + 2 SFP ports, 1 Flexi Port bay, 120 GB SATA-III SSD + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 7,
      model: 'XGS 3100',
      maxUsers: 300,
      maxStandard: 350,
      maxXstream: 300,
      maxFullStack: 250,
      xstreamPlusWorkspaceUsers: 25,
      xstreamPlusReportingBlocks: 10,
      perf: { fwMbps: 47000, threatMbps: 8300, tlsMbps: 3200, vpnMbps: 25000, arch: 'NPU phần cứng · 1U · 2× 10GE SFP+ + 1 Flexi' },
      segment: 'Enterprise vừa 201–350 Users',
      hwDescription: 'XGS 3100 HW Appliance (1U) with 8 GE + 2 SFP + 2 SFP+ (10GE) ports, 1 Flexi Port bay, 240 GB SATA-III SSD + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 8,
      model: 'XGS 3300',
      maxUsers: 400,
      maxStandard: 500,
      maxXstream: 400,
      maxFullStack: 350,
      xstreamPlusWorkspaceUsers: 100,
      xstreamPlusReportingBlocks: 20,
      perf: { fwMbps: 58000, threatMbps: 12000, tlsMbps: 3700, vpnMbps: 31100, arch: 'NPU phần cứng · 1U · 2× 10GE SFP+ + 1 Flexi' },
      segment: 'Enterprise 301–500 Users',
      hwDescription: 'XGS 3300 HW Appliance (1U) with 8 GE + 2 SFP + 2 SFP+ (10GE) ports, 1 Flexi Port bay, 240 GB SATA-III SSD + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 9,
      model: 'XGS 2380',
      maxUsers: 600,
      maxStandard: 750,
      maxXstream: 600,
      maxFullStack: 500,
      xstreamPlusWorkspaceUsers: 100,
      xstreamPlusReportingBlocks: 20,
      perf: { fwMbps: 59800, threatMbps: 23300, tlsMbps: 8000, vpnMbps: 48500, arch: '1U Short NVMe · 8× 2.5GE + 2× 10GE SFP+' },
      segment: 'Distributed Edge 1U Short (59.8 Gbps FW / 23.3 Gbps Threat)',
      hwDescription: 'XGS 2380 HW Appliance (1U Short) with 8 x 2.5GE + 2 SFP + 2 SFP+ (10GE) ports, 1 Flexi Port bay, 128 GB NVMe SSD (field-replaceable) + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 10,
      model: 'XGS 4300',
      maxUsers: 800,
      maxStandard: 1000,
      maxXstream: 800,
      maxFullStack: 700,
      xstreamPlusWorkspaceUsers: 100,
      xstreamPlusReportingBlocks: 20,
      perf: { fwMbps: 75000, threatMbps: 28000, tlsMbps: 9000, vpnMbps: 62500, arch: 'NPU phần cứng · 1U · 4× 10GE SFP+ + 2 Flexi' },
      segment: 'Enterprise 401–1.000 Users',
      hwDescription: 'XGS 4300 HW Appliance (1U) with 4 GE + 4 x 2.5GE + 4 SFP+ (10GE) ports, 2 Flexi Port bays, 240 GB SATA-III SSD + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 11,
      model: 'XGS 3380',
      maxUsers: 1200,
      maxStandard: 1400,
      maxXstream: 1200,
      maxFullStack: 1000,
      xstreamPlusWorkspaceUsers: 100,
      xstreamPlusReportingBlocks: 20,
      perf: { fwMbps: 80000, threatMbps: 32000, tlsMbps: 9500, vpnMbps: 74000, arch: '1U Short NVMe · 2× 10GE + 2× 25GE SFP28' },
      segment: 'Distributed Edge 1U Short 25GE (80 Gbps FW / 32 Gbps Threat)',
      hwDescription: 'XGS 3380 HW Appliance (1U Short) with 8 x 2.5GE + 2 SFP+ (10GE) + 2 SFP28 (25GE) ports, 1 Flexi Port bay, 256 GB NVMe SSD (field-replaceable) + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 12,
      model: 'XGS 4500',
      maxUsers: 1600,
      maxStandard: 1900,
      maxXstream: 1600,
      maxFullStack: 1400,
      xstreamPlusWorkspaceUsers: 100,
      xstreamPlusReportingBlocks: 20,
      perf: { fwMbps: 80000, threatMbps: 34750, tlsMbps: 10600, vpnMbps: 75550, arch: 'NPU phần cứng · 1U RAID-1 · 4× 10GE SFP+' },
      segment: 'Enterprise lớn 801–1.900 Users',
      hwDescription: 'XGS 4500 HW Appliance (1U) with 4 GE + 4 x 2.5GE + 4 SFP+ (10GE) ports, 2 Flexi Port bays, 2 x 240 GB SATA-III SSD (SW RAID-1) + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 13,
      model: 'XGS 4580',
      maxUsers: 2200,
      maxStandard: 2500,
      maxXstream: 2200,
      maxFullStack: 1900,
      xstreamPlusWorkspaceUsers: 300,
      xstreamPlusReportingBlocks: 50,
      perf: { fwMbps: 105000, threatMbps: 45000, tlsMbps: 12000, vpnMbps: 97000, arch: 'NPU phần cứng · 1U NVMe · 4× 25GE SFP28' },
      segment: 'Distributed Edge 1U 25GE (105 Gbps FW / 45 Gbps Threat)',
      hwDescription: 'XGS 4580 HW Appliance (1U) with 8 x 2.5GE + 4 SFP28 (25GE) ports, 2 Flexi Port bays, 2 x 256 GB NVMe SSD (SW RAID-1, field-replaceable) + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 14,
      model: 'XGS 5580',
      maxUsers: 3000,
      maxStandard: 3200,
      maxXstream: 3000,
      maxFullStack: 2500,
      xstreamPlusWorkspaceUsers: 300,
      xstreamPlusReportingBlocks: 50,
      perf: { fwMbps: 112500, threatMbps: 58000, tlsMbps: 16000, vpnMbps: 105000, arch: 'NPU phần cứng · 1U Dual-PSU · 4× 25GE SFP28' },
      segment: 'Distributed Edge 1U Dual-PSU 25GE (112.5 Gbps FW / 58 Gbps Threat)',
      hwDescription: 'XGS 5580 HW Appliance (1U) with 8 x 2.5GE + 4 SFP28 (25GE) ports, 2 Flexi Port bays, 2 x 512 GB NVMe SSD (SW RAID-1, field-replaceable), dual hot-swap PSU + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 15,
      model: 'XGS 5500',
      maxUsers: 3000,
      maxStandard: 3200,
      maxXstream: 3000,
      maxFullStack: 2500,
      xstreamPlusWorkspaceUsers: 300,
      xstreamPlusReportingBlocks: 50,
      perf: { fwMbps: 110000, threatMbps: 52000, tlsMbps: 13500, vpnMbps: 100000, arch: 'NPU phần cứng · 2U Dual-PSU · 8× 10GE SFP+' },
      segment: 'Core / Data Center 1.601–3.200 Users',
      hwDescription: 'XGS 5500 HW Appliance (2U) with 8 GE + 8 SFP+ (10GE) ports, 2+1 Flexi Port bays, 2 x 480 GB SATA-III SSD (HW RAID), dual hot-swap PSU + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 16,
      model: 'XGS 6500',
      maxUsers: 6500,
      maxStandard: 7000,
      maxXstream: 6500,
      maxFullStack: 6000,
      xstreamPlusWorkspaceUsers: 300,
      xstreamPlusReportingBlocks: 50,
      perf: { fwMbps: 120000, threatMbps: 60000, tlsMbps: 18100, vpnMbps: 110000, arch: 'NPU phần cứng · 2U Dual-PSU · 12× 10GE SFP+' },
      segment: 'Core / Data Center 3.001–7.000 Users',
      hwDescription: 'XGS 6500 HW Appliance (2U) with 8 GE + 12 SFP+ (10GE) ports, 2+2 Flexi Port bays, 2 x 480 GB SATA-III SSD (HW RAID), dual hot-swap PSU + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 17,
      model: 'XGS 7500',
      maxUsers: 10000,
      maxStandard: 12000,
      maxXstream: 10000,
      maxFullStack: 9000,
      xstreamPlusWorkspaceUsers: 500,
      xstreamPlusReportingBlocks: 100,
      perf: { fwMbps: 160000, threatMbps: 70000, tlsMbps: 19500, vpnMbps: 117000, arch: 'NPU phần cứng · 2U · 2× 40GE QSFP28' },
      segment: 'Campus / High-Capacity 6.501–12.000 Users',
      hwDescription: 'XGS 7500 HW Appliance (2U) with 8 GE + 12 SFP+ (10GE) + 2 QSFP28 (40GE) ports, 2+2 Flexi Port bays, 2 x 960 GB NVMe SSD (HW RAID), dual hot-swap PSU + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    },
    {
      index: 18,
      model: 'XGS 8500',
      maxUsers: 9999999,
      maxStandard: 9999999,
      maxXstream: 9999999,
      maxFullStack: 9999999,
      xstreamPlusWorkspaceUsers: 500,
      xstreamPlusReportingBlocks: 100,
      perf: { fwMbps: 190000, threatMbps: 92500, tlsMbps: 24000, vpnMbps: 141000, arch: 'NPU phần cứng · 2U · 2× 100GE QSFP28' },
      segment: 'Carrier / Hyperscale > 10.000 Users',
      hwDescription: 'XGS 8500 HW Appliance (2U) with 8 GE + 12 SFP+ (10GE) + 2 QSFP28 (100GE) ports, 2+2 Flexi Port bays, 2 x 960 GB NVMe SSD (HW RAID), dual hot-swap PSU + Base License (incl. FW, VPN & Wireless) for unlimited users + EU/UK power cord'
    }
  ];

  var SUB_OPTIONS = {
    mdrTier: [
      { id: 'mdr', label: 'Sophos MDR', shortLabel: 'MDR' },
      { id: 'mdr-plus', label: 'Sophos MDR Plus', shortLabel: 'MDR Plus' }
    ],
    emailTier: [
      { id: 'email', label: 'Sophos Email', shortLabel: 'Email' },
      { id: 'email-plus', label: 'Sophos Email Plus', shortLabel: 'Email Plus' }
    ],
    mobileTier: [
      { id: 'mtd', label: 'Sophos Mobile Threat Defense (MTD)', shortLabel: 'MTD' },
      { id: 'mdm', label: 'Sophos Mobile Device Management (MDM)', shortLabel: 'MDM' },
      { id: 'full', label: 'Sophos Mobile (MDM/UEM + MTD)', shortLabel: 'Full' }
    ],
    siemRetention: [
      { id: '13m', label: '13 tháng (Tiêu chuẩn)', shortLabel: '13 tháng' },
      { id: '3y', label: '3 năm (Data Retention Add-on)', shortLabel: '3 năm' },
      { id: '5y', label: '5 năm (Data Retention Add-on)', shortLabel: '5 năm' },
      { id: '7y', label: '7 năm (Data Retention Add-on)', shortLabel: '7 năm' },
      { id: '10y', label: '10 năm (Data Retention Add-on)', shortLabel: '10 năm' }
    ],
    ndrSensor: [
      { id: 'vm', label: 'Sensor VM (Ảo hóa)', shortLabel: 'Sensor VM' },
      { id: 'ndr-5500-copper', label: 'Sophos NDR 5500 (Copper)', shortLabel: 'NDR 5500 Copper' },
      { id: 'ndr-5500-fiber', label: 'Sophos NDR 5500 (Fiber)', shortLabel: 'NDR 5500 Fiber' }
    ]
  };

  var CATEGORY_COLORS = {
    endpoint: '#005BC8',
    network: '#0284C7',
    secops: '#2563EB',
    identity: '#6D28D9',
    workspace: '#059669',
    governance: '#D97706'
  };

  var GROUPS = [
    { id: 'all', label: 'Tất cả (15)', shortLabel: 'Tất cả' },
    { id: 'endpoint-secops', label: 'Endpoint · EDR · XDR · MDR', shortLabel: 'Endpoint & MDR' },
    { id: 'secops-addon', label: 'Add-on SecOps & NDR', shortLabel: 'Add-on SecOps' },
    { id: 'workspace-identity', label: 'Workspace · Email · Identity · Mobile · vCISO', shortLabel: 'Workspace & Identity' },
    { id: 'network-infra', label: 'Hạ tầng Switch & AP6', shortLabel: 'Switch & AP6' }
  ];

  var BOM_SECTIONS = [
    {
      id: 'firewall',
      title: 'BOM Firewall XGS',
      shortTitle: 'BOM Firewall XGS',
      badge: 'XGS Hardware + Protection',
      description: 'Thiết bị tường lửa, gói Protection License và Enhanced Plus Support Upgrade cho HA Active-Passive'
    },
    {
      id: 'endpoint',
      title: 'BOM Endpoint & SecOps',
      shortTitle: 'BOM Endpoint',
      badge: 'Endpoint · SecOps',
      description: 'Các hạng mục bảo vệ thiết bị đầu cuối, máy chủ, SOC 24/7 và Add-on SecOps/NDR'
    },
    {
      id: 'workspace',
      title: 'BOM Workspace, Email & Identity',
      shortTitle: 'BOM Workspace & Email',
      badge: 'Workspace · Email · Identity',
      description: 'Bảo vệ môi trường làm việc từ xa, email, danh tính và quản trị rủi ro'
    },
    {
      id: 'infra',
      title: 'BOM Hạ tầng mạng mở rộng (Switch & AP6)',
      shortTitle: 'BOM Switch & AP6',
      badge: 'Switch · AP6 Access',
      description: 'Phần cứng chuyển mạch Switch / Access Point AP6 và gói Support and Services'
    }
  ];

  var PRODUCTS = [
    {
      id: 'sophos-endpoint',
      groupId: 'endpoint-secops',
      bomSectionId: 'endpoint',
      name: 'Sophos Endpoint',
      iconKey: 'endpoint',
      category: 'endpoint',
      categoryLabel: 'Endpoint Protection',
      metricType: 'user-server-split',
      unitLabel: 'User & Server riêng biệt',
      requiresAny: [],
      fusionNodeId: 'ctrl-endpoint',
      formulaText: 'Sophos Endpoint - User (1/User) + Sophos Endpoint - Server (1/Server)',
      conditionNote: 'Tách riêng SKU User và Server; có gói Bundle Sophos Endpoint Plus Workspace Protection khi triển khai kèm Workspace Protection.'
    },
    {
      id: 'sophos-edr',
      groupId: 'endpoint-secops',
      bomSectionId: 'endpoint',
      name: 'Sophos EDR',
      iconKey: 'edr',
      category: 'secops',
      categoryLabel: 'Endpoint Detection & Response',
      metricType: 'user-server-split',
      unitLabel: 'User & Server riêng biệt',
      requiresAny: [],
      fusionNodeId: 'secops-edr',
      formulaText: 'Sophos EDR - User (1/User) + Sophos EDR - Server (1/Server)',
      conditionNote: 'Gói độc lập (đã gồm lớp Sophos Endpoint); điều tra nguyên nhân gốc trên máy trạm/máy chủ và làm nền tảng cho AI Defense.'
    },
    {
      id: 'sophos-xdr',
      groupId: 'endpoint-secops',
      bomSectionId: 'endpoint',
      name: 'Sophos XDR',
      iconKey: 'xdr',
      category: 'secops',
      categoryLabel: 'Extended Detection & Response',
      metricType: 'user-server-split',
      unitLabel: 'User & Server riêng biệt',
      requiresAny: [],
      fusionNodeId: 'secops-xdr',
      formulaText: 'Sophos XDR - User (1/User) + Sophos XDR - Server (1/Server)',
      conditionNote: 'Gói độc lập (đã gồm Endpoint + EDR); kết nối dữ liệu Firewall/Email/Identity và làm nền tảng cho Next-Gen SIEM hoặc AI Defense.'
    },
    {
      id: 'sophos-mdr',
      groupId: 'endpoint-secops',
      bomSectionId: 'endpoint',
      name: 'Sophos MDR',
      iconKey: 'mdr',
      category: 'secops',
      categoryLabel: 'Managed Detection & Response 24/7',
      metricType: 'user-server-split',
      unitLabel: 'User & Server riêng biệt',
      requiresAny: [],
      subOptionKey: 'mdrTier',
      fusionNodeId: 'srv-mdr',
      formulaText: 'Sophos MDR / MDR Plus - User (1/User) + Server (1/Server)',
      conditionNote: 'Dịch vụ SOC 24/7 (đã gồm Endpoint + XDR); MDR Plus bổ sung Ứng phó sự cố (IR) không giới hạn giờ, IR Lead và Breach Protection Warranty.'
    },
    {
      id: 'sophos-managed-risk',
      groupId: 'secops-addon',
      bomSectionId: 'endpoint',
      name: 'Sophos Managed Risk',
      iconKey: 'managed-risk',
      category: 'governance',
      categoryLabel: 'External Attack Surface & Vulnerability',
      metricType: 'user-server-sum',
      unitLabel: 'User + Server (khớp MDR)',
      requiresAny: ['sophos-mdr'],
      recommendedPrereqId: 'sophos-mdr',
      fusionNodeId: 'srv-vulnerability-management',
      formulaText: 'Tổng Users + Tổng Servers (khớp 1:1 với nền tảng Sophos MDR / MDR Plus)',
      conditionNote: 'Bắt buộc có Sophos MDR hoặc MDR Plus làm nền tảng; quét bề mặt tấn công bên ngoài và đánh giá lỗ hổng (Powered by Tenable).'
    },
    {
      id: 'sophos-next-gen-siem',
      groupId: 'secops-addon',
      bomSectionId: 'endpoint',
      name: 'Sophos Next-Gen SIEM',
      iconKey: 'next-gen-siem',
      category: 'secops',
      categoryLabel: 'Cloud SIEM & AI-Native Log Lake',
      metricType: 'user-server-sum',
      unitLabel: 'User + Server (không tính theo GB)',
      requiresAny: ['sophos-xdr', 'sophos-mdr'],
      recommendedPrereqId: 'sophos-xdr',
      subOptionKey: 'siemRetention',
      fusionNodeId: 'secops-siem',
      formulaText: 'Tổng Users + Tổng Servers + tùy chọn Data Retention (13 tháng chuẩn hoặc mở rộng 3/5/7/10 năm)',
      conditionNote: 'Bắt buộc có Sophos XDR hoặc MDR / MDR Plus; tích hợp 500+ nguồn dữ liệu và cấp phép theo User/Server, không tính phí theo GB/ngày.'
    },
    {
      id: 'sophos-ai-defense',
      groupId: 'secops-addon',
      bomSectionId: 'endpoint',
      name: 'Sophos AI Defense',
      iconKey: 'ai-defense',
      category: 'governance',
      categoryLabel: 'AI Governance & Shadow AI Control',
      metricType: 'user-server-sum',
      unitLabel: 'User + Server (khớp 1:1)',
      requiresAny: ['sophos-edr', 'sophos-xdr', 'sophos-mdr'],
      recommendedPrereqId: 'sophos-edr',
      fusionNodeId: 'foundation-ai-native',
      formulaText: 'Tổng Users + Tổng Servers (khớp 1:1 với nền tảng EDR, XDR hoặc MDR)',
      conditionNote: 'Bắt buộc có Sophos EDR, XDR hoặc MDR / MDR Plus; nhận diện Shadow AI, browser extensions và AI agent trên thiết bị.'
    },
    {
      id: 'sophos-ndr',
      groupId: 'secops-addon',
      bomSectionId: 'endpoint',
      name: 'Sophos NDR',
      iconKey: 'ndr',
      category: 'secops',
      categoryLabel: 'Network Detection & Response',
      metricType: 'user-server-sum',
      unitLabel: 'User + Server',
      requiresAny: [],
      subOptionKey: 'ndrSensor',
      fusionNodeId: 'secops-ndr',
      formulaText: 'Tổng Users + Tổng Servers + tùy chọn Sensor VM hoặc phần cứng Sophos NDR 5500 (Copper/Fiber) & Lic IDS/IPS',
      conditionNote: 'Triển khai độc lập hoặc tích hợp XDR/MDR; chọn Sensor VM (SPAN/TAP) hoặc thiết bị Sophos NDR 5500 (kèm Enhanced Support và tùy chọn License IDS/IPS cho chế độ Active Inline).'
    },
    {
      id: 'sophos-workspace-protection',
      groupId: 'workspace-identity',
      bomSectionId: 'workspace',
      name: 'Sophos Workspace Protection',
      iconKey: 'workspace-protection',
      category: 'workspace',
      categoryLabel: 'Protected Browser · ZTNA · DNS · EMS',
      metricType: 'user-only',
      unitLabel: 'User',
      requiresAny: [],
      fusionNodeId: 'ctrl-access',
      formulaText: '1 License/User (Protected Browser, ZTNA, DNS Protection & Email Monitoring System)',
      conditionNote: 'Độc lập theo User; có gói Bundle tiết kiệm khi triển khai cùng Sophos Endpoint (Endpoint Plus Workspace Protection).'
    },
    {
      id: 'sophos-email',
      groupId: 'workspace-identity',
      bomSectionId: 'workspace',
      name: 'Sophos Email',
      iconKey: 'email',
      category: 'workspace',
      categoryLabel: 'Cloud Email Protection',
      metricType: 'user-only',
      unitLabel: 'Mailbox / User',
      requiresAny: [],
      subOptionKey: 'emailTier',
      fusionNodeId: 'ctrl-email',
      formulaText: '1 License/User (tính theo hộp thư người dùng thật, không tính phí alias/Distribution List)',
      conditionNote: 'Độc lập theo Mailbox/User; gói Email Plus bổ sung DMARC Manager, lưu giữ & cách ly 90 ngày, Message Replay và Outbound DKIM.'
    },
    {
      id: 'sophos-itdr',
      groupId: 'workspace-identity',
      bomSectionId: 'workspace',
      name: 'Sophos ITDR',
      iconKey: 'itdr',
      category: 'identity',
      categoryLabel: 'Identity Threat Detection & Response',
      metricType: 'user-only',
      unitLabel: 'User',
      requiresAny: [],
      fusionNodeId: 'secops-itdr',
      formulaText: '1 License/User (160+ tiêu chí kiểm tra định kỳ mỗi 2 giờ & chấm điểm rủi ro bằng AI)',
      conditionNote: 'Độc lập theo User; yêu cầu môi trường có Microsoft Entra ID (P1/P2) hoặc Active Directory nội bộ để giám sát danh tính.'
    },
    {
      id: 'sophos-mobile',
      groupId: 'workspace-identity',
      bomSectionId: 'workspace',
      name: 'Sophos Mobile',
      iconKey: 'mobile',
      category: 'workspace',
      categoryLabel: 'UEM / MDM & Mobile Threat Defense',
      metricType: 'user-only',
      unitLabel: 'User / Thiết bị di động',
      requiresAny: [],
      subOptionKey: 'mobileTier',
      fusionNodeId: 'ctrl-endpoint',
      formulaText: '1 License/User theo gói MTD, MDM hoặc Sophos Mobile đầy đủ (MDM/UEM + MTD)',
      conditionNote: 'Độc lập theo User hoặc thiết bị iOS/Android/macOS/Windows; cho phép chọn riêng MTD, MDM hoặc gói đầy đủ kết hợp.'
    },
    {
      id: 'sophos-ciso-advantage',
      groupId: 'workspace-identity',
      bomSectionId: 'workspace',
      name: 'Sophos CISO Advantage',
      iconKey: 'ciso-advantage',
      category: 'governance',
      categoryLabel: 'Executive Advisory & Risk Reporting',
      metricType: 'user-only',
      unitLabel: 'User',
      requiresAny: [],
      fusionNodeId: 'srv-mdr',
      formulaText: '1 License/User (tư vấn chiến lược vCISO & báo cáo quản trị rủi ro cấp lãnh đạo)',
      conditionNote: 'Độc lập theo User (12 / 24 / 36 MOS); phù hợp tổ chức cần xây dựng lộ trình bảo mật và báo cáo quản trị rủi ro cấp lãnh đạo.'
    },
    {
      id: 'sophos-firewall',
      groupId: 'network-infra',
      bomSectionId: 'firewall',
      name: 'Sophos Firewall',
      iconKey: 'firewall',
      category: 'network',
      categoryLabel: 'NGFW XGS Series (Gen 2)',
      metricType: 'firewall-site',
      unitLabel: 'Appliance & Protection',
      requiresAny: [],
      fusionNodeId: 'ctrl-firewall',
      formulaText: 'XGS Appliance - EU/UK power cord + Protection (12/24/36 MOS); HA A-P Standard/Xstream kèm +1 Enhanced to Enhanced Plus Support Upgrade',
      conditionNote: 'Đơn: 1 HW + 1 Protection | HA Active-Passive (Standard/Xstream): 2 HW + 1 Protection + 1 Enhanced to Enhanced Plus Support Upgrade (Xstream Protection Plus đã gồm sẵn) | HA A-A: 2 HW + 2 Protection.'
    },
    {
      id: 'sophos-switch',
      groupId: 'network-infra',
      bomSectionId: 'infra',
      name: 'Sophos Switch',
      iconKey: 'switch',
      category: 'network',
      categoryLabel: 'Cloud-Managed Access Switch',
      metricType: 'device-qty',
      unitLabel: 'Thiết bị Switch',
      requiresAny: [],
      infraKey: 'switchQty',
      fusionNodeId: 'ctrl-firewall',
      formulaText: 'Phần cứng Switch (8/24/48 cổng PoE/PoE+) + gói Switch Support and Services theo thiết bị',
      conditionNote: 'Cần gói Switch Support and Services để quản trị tập trung trên Sophos Fusion và đồng bộ Security Heartbeat™ tại lớp truy cập.'
    },
    {
      id: 'sophos-wireless',
      groupId: 'network-infra',
      bomSectionId: 'infra',
      name: 'Sophos Wireless',
      iconKey: 'wireless',
      category: 'network',
      categoryLabel: 'Wi-Fi 6 / 6E Access Point (AP6)',
      metricType: 'device-qty',
      unitLabel: 'Access Point (AP6)',
      requiresAny: [],
      infraKey: 'apQty',
      fusionNodeId: 'ctrl-firewall',
      formulaText: 'Phần cứng Access Point Sophos AP6 Series + gói AP6 Support and Services theo từng AP',
      conditionNote: 'Cần gói AP6 Support and Services để quản trị tập trung đa chi nhánh trên Sophos Fusion và tự động cô lập thiết bị Wi-Fi rủi ro.'
    }
  ];

  var PRODUCT_BOM_DESCS = {
    'sophos-endpoint': [
      {
        heading: 'Next-gen endpoint protection (NGAV)',
        text: 'CryptoGuard anti-ransomware, exploit prevention, adaptive defenses, deep learning anti-malware'
      },
      {
        heading: 'Endpoint threat exposure reduction',
        text: 'Web protection, web/app/peripheral control, DLP'
      }
    ],
    'sophos-edr': [
      {
        heading: 'Next-gen endpoint protection (NGAV)',
        text: 'CryptoGuard anti-ransomware, exploit prevention, adaptive defenses, deep learning anti-malware'
      },
      {
        heading: 'Endpoint threat exposure reduction',
        text: 'Web protection, web/app/peripheral control, DLP'
      },
      {
        heading: 'Endpoint detection and response (EDR)',
        text: 'Detect, investigate, and respond to attacks targeting endpoints and servers'
      },
      {
        heading: 'Sophos AI Core',
        text: 'Natural language search, AI case summaries, and command-line analysis'
      }
    ],
    'sophos-xdr': [
      {
        heading: 'NGAV & Threat Exposure Reduction',
        text: 'CryptoGuard anti-ransomware, exploit prevention, deep learning, web/app/peripheral control, DLP'
      },
      {
        heading: 'EDR & Sophos AI (Core + Assistant)',
        text: 'Natural language search, AI case summaries, command-line analysis & guided threat hunting'
      },
      {
        heading: 'Cross-environment XDR',
        text: 'Correlated detection across endpoint, server, firewall, cloud, identity, email & 3rd-party tools; 90-day Data Lake'
      }
    ],
    'sophos-mdr': [
      {
        heading: 'NGAV & Threat Exposure Reduction',
        text: 'CryptoGuard anti-ransomware, exploit prevention, deep learning, web/app/peripheral control, DLP'
      },
      {
        heading: 'EDR, XDR & Sophos AI (Core + Assistant)',
        text: 'Natural language search, AI case summaries, command-line analysis & cross-IT integrations'
      },
      {
        heading: '24/7 fully-managed MDR',
        text: 'Expert-led monitoring, threat detection, investigation, threat hunting & incident response'
      },
      {
        heading: 'Sophos X-Ops threat insights',
        text: 'Curated threat intelligence, best practices & real-world cyberthreat analysis'
      }
    ],
    'sophos-mdr-plus': [
      {
        heading: 'NGAV & Threat Exposure Reduction',
        text: 'CryptoGuard anti-ransomware, exploit prevention, deep learning, web/app/peripheral control, DLP'
      },
      {
        heading: 'EDR, XDR & Sophos AI (Core + Assistant)',
        text: 'Natural language search, AI case summaries, command-line analysis & cross-IT integrations'
      },
      {
        heading: '24/7 fully-managed MDR',
        text: 'Expert-led monitoring, threat detection, investigation, threat hunting & incident response'
      },
      {
        heading: 'Sophos X-Ops threat insights',
        text: 'Curated threat intelligence, best practices & real-world cyberthreat analysis'
      },
      {
        heading: 'Full-scale Incident Response & Warranty',
        text: 'Unlimited IR hours, dedicated IR Lead & Breach Protection Warranty'
      }
    ],
    'server-addon': {
      heading: 'Server protection',
      text: 'Server lockdown & Windows/Linux workload protection'
    },
    'sophos-managed-risk': [
      {
        heading: 'External Attack Surface Management (EASM)',
        text: 'Continuous attack surface discovery & vulnerability prioritization powered by Tenable'
      }
    ],
    'sophos-next-gen-siem': [
      {
        heading: 'Next-Gen SIEM',
        text: '500+ third-party integrations, AI-assisted search & correlation; User/Server licensing with no per-GB ingestion fees'
      }
    ],
    'sophos-ai-defense': [
      {
        heading: 'AI Governance & Shadow AI',
        text: 'Discover Shadow AI apps, browser extensions & AI agents; monitor and govern GenAI usage'
      }
    ],
    'sophos-ndr': [
      {
        heading: 'Network Detection & Response (NDR)',
        text: '5 AI detection engines for encrypted threats & east-west traffic via SPAN/TAP sensor (VM/Appliance)'
      }
    ],
    'sophos-ndr-5500-copper': [
      {
        heading: 'Sophos NDR 5500 Hardware Appliance (Copper)',
        text: '1U rackmount appliance (XGS 5580 platform), 2 x 2 TB NVMe SSD, dual hot-swap PSU, 2 x Flexi Port bypass modules (4 x 1-GbE copper ports each) + EU/UK power cord'
      }
    ],
    'sophos-ndr-5500-fiber': [
      {
        heading: 'Sophos NDR 5500 Hardware Appliance (Fiber)',
        text: '1U rackmount appliance (XGS 5580 platform), 2 x 2 TB NVMe SSD, dual hot-swap PSU, 2 x Flexi Port bypass modules (2 x 10-GbE SFP+/LC fiber ports each) + EU/UK power cord'
      }
    ],
    'sophos-ndr-5500-support': [
      {
        heading: 'Enhanced Support for NDR 5500',
        text: '24/7 support, firmware & security updates, advanced replacement hardware warranty for term'
      }
    ],
    'sophos-ndr-5500-ids-ips': [
      {
        heading: 'NDR 5500 IDS/IPS Subscription',
        text: 'Signature-based intrusion detection (IDS) & Active Inline blocking (IPS) via hardware bypass pairs; supports SPAN/TAP, Passive Inline & Active Inline modes'
      }
    ],
    'sophos-workspace-protection': [
      {
        heading: 'Secure Hybrid Workspace',
        text: 'Protected Browser, Zero Trust Network Access (ZTNA), Cloud DNS Protection & Email Monitoring System (EMS)'
      }
    ],
    'sophos-email': [
      {
        heading: 'Cloud Email Protection',
        text: 'Anti-phishing, impersonation defense, sandboxing, URL Time-of-Click & DLP'
      }
    ],
    'sophos-email-plus': [
      {
        heading: 'Cloud Email Protection Plus',
        text: 'Anti-phishing, sandboxing, DLP + DMARC Manager, 90-day quarantine/history, Message Replay & Outbound DKIM'
      }
    ],
    'sophos-itdr': [
      {
        heading: 'Identity Threat Detection & Response',
        text: '160+ posture checks every 2 hours for Microsoft Entra ID / Active Directory, AI risk scoring & credential monitoring'
      }
    ],
    'sophos-mobile-mtd': [
      {
        heading: 'Mobile Threat Defense (MTD)',
        text: 'Anti-malware, phishing & network protection for iOS and Android'
      }
    ],
    'sophos-mobile-mdm': [
      {
        heading: 'Mobile Device Management (MDM/UEM)',
        text: 'Policy, app & device lifecycle management for iOS, Android, macOS, Windows'
      }
    ],
    'sophos-mobile-full': [
      {
        heading: 'Unified MDM/UEM + MTD',
        text: 'Full mobile device management and threat defense for iOS, Android, macOS, Windows'
      }
    ],
    'sophos-ciso-advantage': [
      {
        heading: 'Executive vCISO Advisory',
        text: 'Strategic security roadmap, governance reviews & board-ready risk reporting'
      }
    ],
    'sophos-switch-hw': [
      {
        heading: 'Access Switch Hardware',
        text: 'Cloud-managed Layer 2/3 Access Switch with 8/24/48-port PoE/PoE+ options'
      }
    ],
    'sophos-switch-support': [
      {
        heading: 'Switch Support & Services',
        text: 'Sophos Fusion cloud management, firmware updates, hardware support & Security Heartbeat'
      }
    ],
    'sophos-wireless-hw': [
      {
        heading: 'Wi-Fi 6 / 6E Access Point',
        text: 'Sophos AP6 Series indoor/outdoor enterprise wireless access point'
      }
    ],
    'sophos-wireless-support': [
      {
        heading: 'AP6 Support & Services',
        text: 'Sophos Fusion cloud management, firmware updates, hardware support & Security Heartbeat'
      }
    ]
  };

  function indexById(list, keyName) {
    var prop = keyName || 'id';
    var map = {};
    for (var i = 0; i < list.length; i++) {
      map[list[i][prop]] = list[i];
    }
    return map;
  }

  SP.LICENSING_DATA = {
    DEFAULT_STATE: DEFAULT_STATE,
    TERMS: TERMS,
    TERMS_BY_ID: indexById(TERMS),
    PRESETS: PRESETS,
    PRESETS_BY_ID: indexById(PRESETS),
    INDUSTRY_PRESETS: INDUSTRY_PRESETS,
    INDUSTRY_PRESETS_BY_ID: indexById(INDUSTRY_PRESETS),
    FIREWALL_PACKAGES: FIREWALL_PACKAGES,
    FIREWALL_PACKAGES_BY_ID: indexById(FIREWALL_PACKAGES),
    FIREWALL_SUPPORT_DESCS: FIREWALL_SUPPORT_DESCS,
    FIREWALL_ADDONS: FIREWALL_ADDONS,
    FIREWALL_ADDONS_BY_ID: indexById(FIREWALL_ADDONS),
    HA_MODES: HA_MODES,
    HA_MODES_BY_ID: indexById(HA_MODES),
    LOAD_PROFILES: LOAD_PROFILES,
    LOAD_PROFILES_BY_ID: indexById(LOAD_PROFILES),
    XGS_TIERS: XGS_TIERS,
    XGS_TIERS_BY_MODEL: indexById(XGS_TIERS, 'model'),
    XGS_SIZING_TABLES: XGS_SIZING_TABLES,
    ENDPOINT_TIER_ORDER: ENDPOINT_TIER_ORDER,
    SUB_OPTIONS: SUB_OPTIONS,
    CATEGORY_COLORS: CATEGORY_COLORS,
    GROUPS: GROUPS,
    GROUPS_BY_ID: indexById(GROUPS),
    BOM_SECTIONS: BOM_SECTIONS,
    BOM_SECTIONS_BY_ID: indexById(BOM_SECTIONS),
    PRODUCT_BOM_DESCS: PRODUCT_BOM_DESCS,
    PRODUCTS: PRODUCTS,
    PRODUCTS_BY_ID: indexById(PRODUCTS)
  };
})(window.SP);
