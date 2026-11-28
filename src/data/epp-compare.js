window.SP = window.SP || {};

(function (SP) {
  'use strict';

  function parsePlatforms(label) {
    if (!label || label === '—') return [];
    return label.split(',').map(function (item) {
      return item.trim();
    }).filter(Boolean);
  }

  function makeValues(v) {
    if (Array.isArray(v)) {
      return {
        endpoint: v[0],
        edr: v[1],
        xdr: v[2],
        mdr: v[3],
        mdrPlus: v[4]
      };
    }
    if (v === 'all-yes') {
      return { endpoint: 'yes', edr: 'yes', xdr: 'yes', mdr: 'yes', mdrPlus: 'yes' };
    }
    if (v === 'all-addon') {
      return { endpoint: 'addon', edr: 'addon', xdr: 'addon', mdr: 'addon', mdrPlus: 'addon' };
    }
    if (v === 'edr+') {
      return { endpoint: 'no', edr: 'yes', xdr: 'yes', mdr: 'yes', mdrPlus: 'yes' };
    }
    if (v === 'xdr+') {
      return { endpoint: 'no', edr: 'no', xdr: 'yes', mdr: 'yes', mdrPlus: 'yes' };
    }
    if (v === 'mdr+') {
      return { endpoint: 'no', edr: 'no', xdr: 'no', mdr: 'yes', mdrPlus: 'yes' };
    }
    if (v === 'mdr-plus-only') {
      return { endpoint: 'no', edr: 'no', xdr: 'no', mdr: 'no', mdrPlus: 'yes' };
    }
    if (v === 'all-opt') {
      return { endpoint: 'optional', edr: 'optional', xdr: 'optional', mdr: 'optional', mdrPlus: 'optional' };
    }
    if (v === 'edr-opt') {
      return { endpoint: 'no', edr: 'optional', xdr: 'optional', mdr: 'optional', mdrPlus: 'optional' };
    }
    if (v === 'xdr-opt') {
      return { endpoint: 'no', edr: 'no', xdr: 'optional', mdr: 'optional', mdrPlus: 'optional' };
    }
    if (v === 'mdr-opt') {
      return { endpoint: 'no', edr: 'no', xdr: 'no', mdr: 'optional', mdrPlus: 'optional' };
    }
    return { endpoint: 'no', edr: 'no', xdr: 'no', mdr: 'no', mdrPlus: 'no' };
  }

  function row(stt, groupId, en, vi, valSpec, platform) {
    var plat = platform || '—';
    return {
      stt: stt,
      groupId: groupId,
      en: en,
      vi: vi,
      values: makeValues(valSpec),
      platform: plat,
      platforms: parsePlatforms(plat)
    };
  }

  SP.EPP_COMPARE_DATA = {
    meta: {
      title: 'Bảng So sánh Tính năng Sophos Endpoint / EDR / XDR / MDR / MDR Plus',
      subtitle: 'Technical Specifications – Feature Comparison · Bản dịch thuật ngữ chuyên ngành dành cho Presales',
      source: 'sophos.com/en-gb/products/endpoint-security/tech-specs – truy xuất 04/11/2026',
      note: 'Trên trang thông số kỹ thuật (tech-specs) của Sophos, cột “MDR” tương ứng gói Sophos MDR Plus. Gói Sophos MDR tiêu chuẩn vẫn có đầy đủ giám sát, săn tìm và ngăn chặn mối đe dọa 24/7, nhưng việc khắc phục triệt để sau sự cố do đội ngũ IT của khách hàng thực hiện theo hướng dẫn của Sophos.',
      legend: [
        { key: 'yes', symbol: '✔', label: 'Có sẵn' },
        { key: 'no', symbol: '—', label: 'Không hỗ trợ' },
        { key: 'addon', symbol: 'Add-on', label: 'Mua thêm license' },
        { key: 'optional', symbol: 'Tùy chọn', label: 'Có thể bổ sung' }
      ]
    },
    tiers: [
      {
        id: 'endpoint',
        name: 'Sophos Endpoint',
        shortName: 'Endpoint',
        productId: 'sophos-endpoint',
        accent: '#1D63B8',
        tagline: 'Bảo vệ và kiểm soát thiết bị đầu cuối'
      },
      {
        id: 'edr',
        name: 'Sophos EDR',
        shortName: 'EDR',
        productId: 'sophos-edr',
        accent: '#1552A0',
        tagline: 'Bảo vệ, phát hiện và ứng phó toàn diện trên endpoint'
      },
      {
        id: 'xdr',
        name: 'Sophos XDR',
        shortName: 'XDR',
        productId: 'sophos-xdr',
        accent: '#123C7D',
        tagline: 'Phát hiện và ứng phó mở rộng trên toàn bộ hạ tầng'
      },
      {
        id: 'mdr',
        name: 'Sophos MDR',
        shortName: 'MDR',
        productId: 'sophos-mdr',
        accent: '#0D2554',
        tagline: 'Giám sát, săn tìm và ngăn chặn mối đe dọa 24/7 – khách hàng tự khắc phục theo hướng dẫn'
      },
      {
        id: 'mdrPlus',
        name: 'Sophos MDR Plus',
        shortName: 'MDR Plus',
        productId: 'sophos-mdr',
        accent: '#0D2554',
        tagline: 'MDR toàn diện: ứng phó sự cố trọn gói, IR Lead chuyên trách, bảo hành 1 triệu USD'
      }
    ],
    groups: [
      {
        id: 'threat-surface',
        viTitle: 'THU HẸP BỀ MẶT TẤN CÔNG',
        enTitle: 'THREAT SURFACE REDUCTION'
      },
      {
        id: 'threat-prevention',
        viTitle: 'NGĂN CHẶN MỐI ĐE DỌA',
        enTitle: 'THREAT PREVENTION'
      },
      {
        id: 'detection',
        viTitle: 'PHÁT HIỆN',
        enTitle: 'DETECTION'
      },
      {
        id: 'investigation',
        viTitle: 'ĐIỀU TRA',
        enTitle: 'INVESTIGATION'
      },
      {
        id: 'response',
        viTitle: 'ỨNG PHÓ',
        enTitle: 'RESPONSE'
      },
      {
        id: 'data-ingestion',
        viTitle: 'THU THẬP & LƯU TRỮ DỮ LIỆU',
        enTitle: 'DATA INGESTION'
      },
      {
        id: 'mdr-service',
        viTitle: 'DỊCH VỤ GIÁM SÁT & ỨNG PHÓ SỰ CỐ 24/7 (MDR)',
        enTitle: '24/7 MANAGED DETECTION AND RESPONSE SERVICE'
      },
      {
        id: 'optional-addons',
        viTitle: 'TÙY CHỌN MỞ RỘNG (ADD-ON)',
        enTitle: 'OPTIONAL ADD-ONS'
      }
    ],
    features: [
      // 1. THU HẸP BỀ MẶT TẤN CÔNG (1–8)
      row(1, 'threat-surface', 'Web Protection', 'Bảo vệ truy cập Web – chặn website độc hại, lừa đảo (phishing)', 'all-yes', 'Windows, macOS'),
      row(2, 'threat-surface', 'Web Control', 'Kiểm soát truy cập Web theo danh mục nội dung và chính sách doanh nghiệp', 'all-yes', 'Windows, macOS'),
      row(3, 'threat-surface', 'Download Reputation', 'Đánh giá uy tín (reputation) của tệp tải xuống trước khi thực thi', 'all-yes', 'Windows'),
      row(4, 'threat-surface', 'Application Control', 'Kiểm soát ứng dụng – cho phép/chặn ứng dụng theo danh mục và chính sách', 'all-yes', 'Windows, macOS'),
      row(5, 'threat-surface', 'Peripheral Control', 'Kiểm soát thiết bị ngoại vi (USB, ổ cứng di động, Bluetooth, thiết bị không dây…)', 'all-yes', 'Windows, macOS'),
      row(6, 'threat-surface', 'Data Loss Prevention', 'Ngăn ngừa thất thoát dữ liệu (DLP) – kiểm soát dữ liệu nhạy cảm rời khỏi thiết bị', 'all-yes', 'Windows'),
      row(7, 'threat-surface', 'Unauthorized File Protection (Windows Server)', 'Ngăn chặn thực thi tệp trái phép trên Windows Server', 'all-yes', 'Windows'),
      row(8, 'threat-surface', 'Full Disk Encryption', 'Mã hóa toàn bộ ổ đĩa (quản lý tập trung BitLocker / FileVault)', 'all-addon', 'Windows, macOS'),

      // 2. NGĂN CHẶN MỐI ĐE DỌA (9–26)
      row(9, 'threat-prevention', 'Ransomware file protection (CryptoGuard)', 'Chống mã hóa dữ liệu do ransomware (công nghệ CryptoGuard)', 'all-yes', 'Windows, macOS'),
      row(10, 'threat-prevention', 'Remote ransomware protection (CryptoGuard)', 'Chống ransomware mã hóa từ xa qua thư mục chia sẻ mạng (CryptoGuard)', 'all-yes', 'Windows'),
      row(11, 'threat-prevention', 'Ransomware Master Boot Record (MBR) protection', 'Bảo vệ bản ghi khởi động chính (MBR) trước ransomware', 'all-yes', 'Windows'),
      row(12, 'threat-prevention', 'Context-sensitive Defense: Adaptive Attack Protection', 'Phòng thủ theo ngữ cảnh: Tự động nâng mức bảo vệ khi phát hiện tấn công thao tác trực tiếp (hands-on-keyboard)', 'all-yes', 'Windows'),
      row(13, 'threat-prevention', 'Context-sensitive Defense: Estate-wide Critical Attack Warnings', 'Phòng thủ theo ngữ cảnh: Cảnh báo tấn công nghiêm trọng trên quy mô toàn hệ thống', 'all-yes', 'Windows'),
      row(14, 'threat-prevention', 'Deep Learning AI-powered malware prevention', 'Ngăn chặn mã độc bằng AI học sâu (Deep Learning) – phát hiện cả mã độc chưa từng biết (zero-day)', 'all-yes', 'Windows, Linux'),
      row(15, 'threat-prevention', 'Anti-malware file scanning', 'Quét tệp chống mã độc', 'all-yes', 'Windows, macOS, Linux'),
      row(16, 'threat-prevention', 'Potentially Unwanted App (PUA) blocking', 'Chặn ứng dụng tiềm ẩn không mong muốn (PUA)', 'all-yes', 'Windows, macOS, Linux'),
      row(17, 'threat-prevention', 'Live Protection cloud-lookups', 'Tra cứu tình báo mối đe dọa thời gian thực trên đám mây (Live Protection)', 'all-yes', 'Windows, macOS, Linux'),
      row(18, 'threat-prevention', 'Behavioral Analysis', 'Phân tích hành vi để phát hiện hoạt động độc hại', 'all-yes', 'Windows, Linux'),
      row(19, 'threat-prevention', 'Anti-Exploitation (60+ mitigations)', 'Chống khai thác lỗ hổng với hơn 60 kỹ thuật giảm thiểu (exploit mitigation)', 'all-yes', 'Windows'),
      row(20, 'threat-prevention', 'Application Lockdown', 'Khóa ứng dụng – ngăn ứng dụng hợp lệ bị lợi dụng để thực thi hành vi độc hại', 'all-yes', 'Windows'),
      row(21, 'threat-prevention', 'Anti-malware Scan Interface (AMSI)', 'Tích hợp AMSI – phát hiện script độc hại và tấn công không dùng tệp (fileless)', 'all-yes', 'Windows'),
      row(22, 'threat-prevention', 'Malicious Traffic Detection', 'Phát hiện lưu lượng mạng độc hại (kết nối tới máy chủ C2)', 'all-yes', 'Windows, macOS'),
      row(23, 'threat-prevention', 'Intrusion Prevention System (IPS)', 'Hệ thống ngăn chặn xâm nhập (IPS) ngay trên thiết bị đầu cuối', 'all-yes', 'Windows'),
      row(24, 'threat-prevention', 'File Integrity Monitoring (Servers)', 'Giám sát toàn vẹn tệp (FIM) cho máy chủ', 'all-yes', 'Windows'),
      row(25, 'threat-prevention', 'Integrated ZTNA agent', 'Tích hợp sẵn agent truy cập mạng Zero Trust (ZTNA)', 'all-yes', 'Windows, macOS'),
      row(26, 'threat-prevention', 'Workspace Protection (Protected Browser, ZTNA, DNS Protection, Email Monitoring System)', 'Bảo vệ không gian làm việc (Trình duyệt bảo mật, ZTNA, Bảo vệ DNS, Hệ thống giám sát Email)', 'all-addon', 'Windows, macOS, Linux'),

      // 3. PHÁT HIỆN (27–34)
      row(27, 'detection', 'Rich on-device data for real-time insights', 'Dữ liệu chi tiết lưu trên thiết bị, phục vụ truy vấn và phân tích thời gian thực', 'edr+', 'Windows'),
      row(28, 'detection', 'Suspicious event detections', 'Phát hiện các sự kiện đáng ngờ', 'edr+', '—'),
      row(29, 'detection', 'AI-powered prioritization of detections', 'Ưu tiên hóa cảnh báo bằng AI – tập trung xử lý mối nguy cao nhất trước', 'edr+', 'Windows, Linux'),
      row(30, 'detection', 'Automatic MITRE Framework mapping', 'Tự động ánh xạ cảnh báo theo khung MITRE ATT&CK', 'edr+', 'Windows, Linux'),
      row(31, 'detection', 'Linux container behavioral and exploit detections', 'Phát hiện hành vi bất thường và khai thác lỗ hổng trên container Linux', 'edr+', 'Linux'),
      row(32, 'detection', 'Device Exposure', 'Đánh giá mức độ phơi nhiễm rủi ro của thiết bị (Device Exposure)', 'edr+', 'Windows'),
      row(33, 'detection', 'Generate detections on integrated third-party data', 'Tạo cảnh báo phát hiện từ dữ liệu tích hợp của giải pháp bên thứ ba', 'xdr+', '—'),
      row(34, 'detection', 'Cross-product event correlation and analysis', 'Tương quan và phân tích sự kiện xuyên suốt nhiều sản phẩm', 'xdr+', '—'),

      // 4. ĐIỀU TRA (35–42)
      row(35, 'investigation', 'RCA threat graphs', 'Biểu đồ phân tích nguyên nhân gốc rễ (RCA) của mối đe dọa', 'all-yes', 'Windows, macOS'),
      row(36, 'investigation', 'Automatic and manual case creation', 'Tạo hồ sơ sự cố (Case) tự động và thủ công', 'edr+', 'Windows, Linux'),
      row(37, 'investigation', 'On-demand Sophos X-Ops threat intelligence', 'Tra cứu tình báo mối đe dọa từ Sophos X-Ops theo yêu cầu', 'edr+', 'Windows'),
      row(38, 'investigation', 'AI Case Summary', 'Tóm tắt hồ sơ sự cố bằng AI', 'edr+', '—'),
      row(39, 'investigation', 'AI Command Analysis', 'Phân tích dòng lệnh đáng ngờ bằng AI', 'edr+', '—'),
      row(40, 'investigation', 'AI Search', 'Tìm kiếm dữ liệu bằng ngôn ngữ tự nhiên với AI', 'edr+', '—'),
      row(41, 'investigation', 'AI Assistant', 'Trợ lý AI hỗ trợ điều tra sự cố', 'xdr+', '—'),
      row(42, 'investigation', 'Forensic data export', 'Xuất dữ liệu phục vụ điều tra số (Forensics)', 'xdr+', 'Windows'),

      // 5. ỨNG PHÓ (43–50)
      row(43, 'response', 'Automatic malware cleanup', 'Tự động làm sạch, loại bỏ mã độc', 'all-yes', 'Windows, macOS, Linux'),
      row(44, 'response', 'Automatic ransomware file encryption roll-back', 'Tự động khôi phục (roll-back) tệp bị ransomware mã hóa', 'all-yes', 'Windows, macOS'),
      row(45, 'response', 'Automatic process termination', 'Tự động chấm dứt tiến trình độc hại', 'all-yes', 'Windows, macOS'),
      row(46, 'response', 'Synchronized Security: Automatic device isolation via Sophos Firewall', 'Bảo mật đồng bộ (Synchronized Security): Tự động cô lập thiết bị nhiễm qua Sophos Firewall', 'all-yes', 'Windows, macOS'),
      row(47, 'response', 'On-demand Adaptive Attack Protection', 'Chủ động kích hoạt Adaptive Attack Protection theo yêu cầu', 'edr+', 'Windows'),
      row(48, 'response', 'On-demand device isolation', 'Cô lập thiết bị khỏi mạng theo yêu cầu', 'edr+', 'Windows, macOS'),
      row(49, 'response', 'Live Response remote terminal access', 'Truy cập dòng lệnh từ xa để xử lý sự cố (Live Response)', 'edr+', 'Windows, macOS, Linux'),
      row(50, 'response', 'Microsoft 365 response actions', 'Thực thi hành động ứng phó trên Microsoft 365', 'xdr+', 'Windows'),

      // 6. THU THẬP & LƯU TRỮ DỮ LIỆU (51–54)
      row(51, 'data-ingestion', 'Extensive data on-device and in the cloud (Sophos Products)', 'Dữ liệu phong phú trên thiết bị và đám mây (từ hệ sinh thái sản phẩm Sophos)', 'all-yes', '—'),
      row(52, 'data-ingestion', 'Cloud data retention', 'Thời gian lưu trữ dữ liệu trên đám mây', ['no', '30 ngày', '90 ngày', '90 ngày', '90 ngày'], 'Windows, macOS, Linux'),
      row(53, 'data-ingestion', 'Additional cloud storage retention', 'Mở rộng thời gian lưu trữ dữ liệu trên đám mây', ['no', '1 năm (Add-on)', '1 năm (Add-on)', '1 năm (Add-on)', '1 năm (Add-on)'], 'Windows, macOS, Linux'),
      row(54, 'data-ingestion', 'Ingest and correlate data from your existing (non-Sophos) technology investments', 'Thu thập và tương quan dữ liệu từ các giải pháp bảo mật sẵn có của bên thứ ba (non-Sophos)', 'xdr+', '—'),

      // 7. DỊCH VỤ GIÁM SÁT & ỨNG PHÓ SỰ CỐ 24/7 (MDR) (55–65)
      row(55, 'mdr-service', '24/7 threat monitoring and response', 'Giám sát và ứng phó mối đe dọa 24/7', 'mdr+', '—'),
      row(56, 'mdr-service', 'Weekly and monthly reporting', 'Báo cáo định kỳ hàng tuần và hàng tháng', 'mdr+', '—'),
      row(57, 'mdr-service', 'Health Check', 'Kiểm tra, đánh giá tình trạng cấu hình bảo mật (Health Check)', 'mdr+', '—'),
      row(58, 'mdr-service', 'Expert-led threat hunting', 'Săn tìm mối đe dọa (Threat Hunting) do chuyên gia thực hiện', 'mdr+', '—'),
      row(59, 'mdr-service', 'Threat containment', 'Ngăn chặn và khoanh vùng mối đe dọa', 'mdr+', '—'),
      row(60, 'mdr-service', 'Direct call-in support during active incidents', 'Hỗ trợ trực tiếp qua điện thoại khi đang xảy ra sự cố', 'mdr+', '—'),
      row(61, 'mdr-service', 'Full-scale incident response: threats are fully eliminated', 'Ứng phó sự cố toàn diện: loại bỏ triệt để mối đe dọa', 'mdr-plus-only', '—'),
      row(62, 'mdr-service', 'Root cause analysis', 'Phân tích nguyên nhân gốc rễ sự cố', 'mdr-plus-only', '—'),
      row(63, 'mdr-service', 'Dedicated Incident Response Lead', 'Trưởng nhóm ứng phó sự cố chuyên trách', 'mdr-plus-only', '—'),
      row(64, 'mdr-service', '$1M Breach Protection Warranty', 'Cam kết bảo hành thiệt hại do vi phạm an ninh lên đến 1 triệu USD', 'mdr-plus-only', '—'),
      row(65, 'mdr-service', 'Guided threat insights from Sophos X-Ops', 'Khuyến nghị và phân tích chuyên sâu về mối đe dọa từ Sophos X-Ops', 'mdr+', '—'),

      // 8. TÙY CHỌN MỞ RỘNG (ADD-ON) (66–74)
      row(66, 'optional-addons', 'Sophos Endpoint for Legacy Platforms', 'Bảo vệ hệ điều hành đời cũ (Legacy Platforms) cho hệ thống quan trọng', 'all-opt', '—'),
      row(67, 'optional-addons', 'Sophos Device Encryption', 'Mã hóa thiết bị (Sophos Device Encryption)', 'all-opt', '—'),
      row(68, 'optional-addons', 'Sophos Workspace Protection', 'Bảo vệ không gian làm việc (Sophos Workspace Protection)', 'all-opt', '—'),
      row(69, 'optional-addons', 'Sophos Advisory Services', 'Dịch vụ tư vấn bảo mật (Advisory Services)', 'all-opt', '—'),
      row(70, 'optional-addons', 'Sophos Incident Response (IR) Services Retainer', 'Gói dịch vụ ứng phó sự cố trả trước (IR Retainer)', 'all-opt', '—'),
      row(71, 'optional-addons', 'Additional cloud storage retention', 'Mở rộng thời gian lưu trữ dữ liệu trên đám mây', 'edr-opt', '—'),
      row(72, 'optional-addons', 'Sophos Identity Threat Detection and Response (ITDR)', 'Phát hiện và ứng phó mối đe dọa danh tính (ITDR)', 'xdr-opt', '—'),
      row(73, 'optional-addons', 'Sophos Network Detection and Response (NDR)', 'Phát hiện và ứng phó mối đe dọa trên mạng (NDR)', 'xdr-opt', '—'),
      row(74, 'optional-addons', 'Sophos Managed Risk powered by Tenable', 'Dịch vụ quản lý rủi ro và lỗ hổng (nền tảng Tenable)', 'mdr-opt', '—')
    ],
    socComparison: {
      minUsers: 50,
      maxUsers: 5000,
      defaultUsers: 300,
      presets: [
        { users: 100, label: '100 Users', sub: 'SMB' },
        { users: 300, label: '300 Users', sub: 'Mid-Market' },
        { users: 1000, label: '1.000 Users', sub: 'Enterprise' },
        { users: 3000, label: '3.000 Users', sub: 'Tập đoàn' }
      ],
      logProfiles: [
        {
          id: 'standard',
          label: 'Hạ tầng tiêu chuẩn',
          desc: 'Endpoint, Firewall, Email/M365 và Active Directory cơ bản'
        },
        {
          id: 'heavy',
          label: 'Nhiều Server, Cloud & Đa chi nhánh',
          desc: 'Mật độ máy chủ, container, dịch vụ đám mây và lưu lượng nội bộ cao'
        }
      ],
      horizons: [
        { id: '3y', label: 'Chu kỳ 3 năm (Chuẩn TCO)' },
        { id: '1y', label: 'Năm đầu (gồm CapEx dựng SOC)' }
      ],
      methodologyNote: 'Mô hình quy đổi tỷ trọng phần trăm (%) trung lập dựa trên toán học ca trực 24/7/365 (8.760 giờ/năm so với ~1.750–1.800 giờ làm việc hiệu quả mỗi nhân sự), bức tranh nhân lực an ninh mạng Việt Nam (Hiệp hội An ninh mạng Quốc gia - NCA, báo cáo ITviec/TopDev/Robert Walters 2025–2026) và chuẩn tham chiếu TCO ngành (Gartner, Forrester, ESG, Sophos Active Adversary Report). Các tỷ lệ mang tính minh họa cấu trúc chi phí, không phải báo giá thương mại cố định.'
    }
  };

  function formatIntDot(num) {
    return String(Math.round(Number(num) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function clampSocUsers(raw) {
    var n = Number(raw);
    if (!isFinite(n) || n <= 0) return 300;
    n = Math.round(n);
    if (n < 50) return 50;
    if (n > 5000) return 5000;
    return n;
  }

  function resolveSocFteRange(u, logProfile) {
    var minFte;
    var maxFte;
    if (u <= 150) {
      minFte = 6;
      maxFte = 7;
    } else if (u <= 400) {
      minFte = 7;
      maxFte = 9;
    } else if (u <= 1200) {
      minFte = 9;
      maxFte = 12;
    } else if (u <= 3000) {
      minFte = 12;
      maxFte = 15;
    } else {
      minFte = 15;
      maxFte = 18;
    }
    if (logProfile === 'heavy' && u >= 300) {
      minFte += 1;
      maxFte += 1;
    }
    return {
      min: minFte,
      max: maxFte,
      label: minFte + '–' + maxFte + ' FTE'
    };
  }

  function computeSocRawUnits(u, logProfile, horizon) {
    var yrs = horizon === '1y' ? 1 : 3;
    var lm = logProfile === 'heavy' ? 1.38 : 1.0;

    var staffing = yrs * (340 + 0.14 * u + 2.8 * Math.sqrt(u));
    var siemInfra = (horizon === '1y' ? 145 : 220) * lm + yrs * (65 + 0.165 * Math.pow(u, 1.10)) * lm;
    var deployTuning = (horizon === '1y' ? 110 : 160) * lm + yrs * (28 + 0.032 * Math.pow(u, 1.05)) * lm;
    var turnoverHidden = 0.20 * staffing;
    var socTotal = staffing + siemInfra + deployTuning + turnoverHidden;

    var mdrSub = yrs * (38 + 1.28 * Math.pow(u, 0.86));
    var mdrCoord = yrs * (8 + 0.08 * Math.pow(u, 0.75));
    var mdrTotal = mdrSub + mdrCoord;

    return {
      staffing: staffing,
      siemInfra: siemInfra,
      deployTuning: deployTuning,
      turnoverHidden: turnoverHidden,
      socTotal: socTotal,
      mdrSub: mdrSub,
      mdrCoord: mdrCoord,
      mdrTotal: mdrTotal
    };
  }

  function calculateSocVsMdr(params) {
    var p = params || {};
    var users = clampSocUsers(p.users);
    var logProfile = p.logProfile === 'heavy' ? 'heavy' : 'standard';
    var horizon = p.horizon === '1y' ? '1y' : '3y';

    var logVolFactor = logProfile === 'heavy' ? 1.45 : 1.0;
    var estimatedDailyGb = Math.max(18, Math.round(0.32 * Math.pow(users, 1.07) * logVolFactor));
    var dailyLogLabel = estimatedDailyGb >= 1000
      ? ('~' + (estimatedDailyGb / 1000).toFixed(1).replace('.', ',') + ' TB/ngày')
      : ('~' + estimatedDailyGb + ' GB/ngày');
    var estimatedPeakEps = Math.max(450, Math.round((estimatedDailyGb * 26) / 50) * 50);
    var fte = resolveSocFteRange(users, logProfile);

    var raw = computeSocRawUnits(users, logProfile, horizon);
    var siemInfraPct = Math.round((raw.siemInfra / raw.socTotal) * 100);
    var deployTuningPct = Math.round((raw.deployTuning / raw.socTotal) * 100);
    var turnoverHiddenPct = Math.round((raw.turnoverHidden / raw.socTotal) * 100);
    var staffingPct = 100 - (siemInfraPct + deployTuningPct + turnoverHiddenPct);

    var mdrSubPct = Math.max(10, Math.round((raw.mdrSub / raw.socTotal) * 100));
    var mdrCoordPct = Math.max(2, Math.round((raw.mdrCoord / raw.socTotal) * 100));
    var mdrTotalPct = Math.min(65, mdrSubPct + mdrCoordPct);
    var savingsMidPct = 100 - mdrTotalPct;
    var savingsRangePct = [
      Math.max(35, savingsMidPct - 4),
      Math.min(92, savingsMidPct + 4)
    ];

    var baseRef = computeSocRawUnits(100, 'standard', horizon).mdrTotal;
    var peakEpsLabel = '~' + formatIntDot(estimatedPeakEps) + ' EPS';

    var comparisonPairs = [
      {
        id: 'people',
        step: '01',
        title: 'Nguồn lực Nhân sự & Vận hành 24/7',
        question: 'Đảm bảo năng lực giám sát liên tục ngày đêm, cuối tuần và kỳ nghỉ lễ',
        soc: {
          badge: 'Chiếm ~' + staffingPct + '% ngân sách · Biên chế ' + fte.label,
          executive: 'Doanh nghiệp cần tự tuyển dụng, chi trả lương phúc lợi và duy trì đội ngũ ' + fte.label + ' chuyên trách làm việc theo chế độ 3 ca/ngày xuyên suốt 365 ngày.',
          technical: 'Cơ cấu tối thiểu gồm Phân tích viên (Tier 1/2), Kỹ sư SIEM và Trưởng nhóm SOC; tỷ lệ biến động nhân sự ca trực trong ngành khoảng 30%–35%/năm, trung bình cần 4–6 tháng để tuyển dụng và đào tạo nhân sự kế thừa.'
        },
        mdr: {
          badge: 'Đã bao gồm trong thuê bao · 0 FTE trực ca đêm',
          executive: 'Không cần mở rộng biên chế chuyên trách an ninh mạng hay sắp xếp lịch trực ngoài giờ hành chính, cuối tuần và dịp lễ Tết.',
          technical: 'Khai thác trực tiếp năng lực vận hành của hơn 500 chuyên gia SOC toàn cầu kết hợp nhóm nghiên cứu tình báo Sophos X-Ops giám sát và săn tìm mối đe dọa liên tục 24/7/365.'
        }
      },
      {
        id: 'technology',
        step: '02',
        title: 'Nền tảng Công nghệ SIEM & Lưu trữ Dữ liệu',
        question: 'Mức độ gia tăng chi phí hệ thống khi mở rộng quy mô người dùng và máy chủ',
        soc: {
          badge: 'Chiếm ~' + siemInfraPct + '% ngân sách · Khối lượng ' + dailyLogLabel,
          executive: 'Quy mô nhân sự và thiết bị càng mở rộng, lượng nhật ký hệ thống phát sinh càng lớn, kéo theo chi phí mua thêm bản quyền phần mềm phân tích và mở rộng hạ tầng lưu trữ.',
          technical: 'Hệ thống cần thu thập và xử lý ước tính ' + dailyLogLabel + ' (lưu lượng đỉnh ' + peakEpsLabel + '); phải đầu tư riêng bản quyền SIEM, SOAR, nguồn tình báo mối đe dọa và cụm máy chủ lưu trữ dự phòng (HA).'
        },
        mdr: {
          badge: 'Chi phí dự toán ổn định · 0 phí SIEM/EPS phát sinh',
          executive: 'Chi phí thuê bao được hoạch định minh bạch theo số lượng người dùng, giúp kiểm soát ngân sách chính xác và hưởng mức chiết khấu tốt hơn khi tăng quy mô.',
          technical: 'Tích hợp sẵn năng lực XDR và Unified Context Lake (bao gồm 90 ngày lưu trữ dữ liệu đám mây), kết nối dữ liệu từ hơn 500 công cụ bảo mật sẵn có mà không tính phí theo dung lượng log.'
        }
      },
      {
        id: 'operations',
        step: '03',
        title: 'Thời gian Triển khai & Hiệu suất Vận hành',
        question: 'Thời gian đưa hệ thống vào bảo vệ thực tế và khối lượng công việc cho đội ngũ IT',
        soc: {
          badge: 'Chiếm ~' + deployTuningPct + '% ngân sách · Thời gian 6–12 tháng',
          executive: 'Cần trung bình từ 6 đến 12 tháng cho quy trình mua sắm, triển khai hạ tầng, tích hợp hệ thống và hoàn thiện quy trình trước khi vận hành ổn định.',
          technical: 'Đội ngũ kỹ thuật phải tự kết nối nguồn log, viết bộ giải mã (parsers), tinh chỉnh quy tắc tương quan (correlation rules) và sàng lọc lượng lớn cảnh báo giả phát sinh mỗi ngày.'
        },
        mdr: {
          badge: 'Phối hợp nội bộ ~' + mdrCoordPct + '% · Kích hoạt vài ngày – 2 tuần',
          executive: 'Đưa dịch vụ giám sát chuyên sâu vào vận hành thực tế chỉ sau vài ngày đến 2 tuần triển khai, bảo vệ hệ thống kịp thời mà không làm gián đoạn hạ tầng hiện hữu.',
          technical: 'Kích hoạt đồng bộ trên nền tảng Sophos Central; đội ngũ IT nội bộ giảm tải việc lọc cảnh báo nhiễu, chỉ tiếp nhận sự kiện đã xác thực kèm khuyến nghị xử lý cụ thể.'
        }
      },
      {
        id: 'resilience',
        step: '04',
        title: 'Chi phí Duy trì Dài hạn & Ứng phó Sự cố',
        question: 'Khả năng kiểm soát chi phí phát sinh và tốc độ xử lý khi xảy ra tấn công thực tế',
        soc: {
          badge: 'Chiếm ~' + turnoverHiddenPct + '% ngân sách + chi phí phát sinh',
          executive: 'Phát sinh ngân sách thường niên cho đào tạo, duy trì chứng chỉ chuyên môn và phụ cấp ca trực; khi xảy ra sự cố phức tạp thường cần thuê thêm dịch vụ ứng cứu bên ngoài.',
          technical: 'Theo báo cáo Sophos Active Adversary, 88% vụ tấn công ransomware diễn ra ngoài giờ hành chính — thời điểm ca trực nội bộ chịu nhiều áp lực nhất về tốc độ phát hiện và cô lập.'
        },
        mdr: {
          badge: 'Kiểm soát chi phí trọn gói · Phản ứng trong vài phút',
          executive: 'Không phát sinh chi phí ẩn trong suốt chu kỳ thuê bao; mối đe dọa được phát hiện và ngăn chặn kịp thời 24/7 nhằm bảo vệ tính liên tục trong hoạt động kinh doanh.',
          technical: 'Chuyên gia chủ động khoanh vùng, cách ly thiết bị bị xâm nhập trong vài phút và hỗ trợ trực tiếp xuyên suốt sự cố (tùy chọn xử lý triệt để trọn gói trên gói Sophos MDR Plus).'
        }
      }
    ];

    return {
      users: users,
      logProfile: logProfile,
      horizon: horizon,
      estimatedDailyGb: estimatedDailyGb,
      dailyLogLabel: dailyLogLabel,
      estimatedPeakEps: estimatedPeakEps,
      socFteMin: fte.min,
      socFteMax: fte.max,
      socFteLabel: fte.label,
      socTimeToValue: '6–12 tháng',
      mdrTimeToValue: 'Vài ngày – 2 tuần',
      socBreakdownPct: {
        staffingPct: staffingPct,
        siemInfraPct: siemInfraPct,
        deployTuningPct: deployTuningPct,
        turnoverHiddenPct: turnoverHiddenPct
      },
      mdrSubPct: mdrSubPct,
      mdrCoordPct: mdrCoordPct,
      mdrTotalPct: mdrTotalPct,
      savingsMidPct: savingsMidPct,
      savingsRangePct: savingsRangePct,
      savingsRangeLabel: '~' + savingsRangePct[0] + '% – ' + savingsRangePct[1] + '%',
      currentScale: {
        socScaleIndex: Number((raw.socTotal / baseRef).toFixed(1)),
        mdrScaleIndex: Number((raw.mdrTotal / baseRef).toFixed(1)),
        costRatio: Number((raw.socTotal / raw.mdrTotal).toFixed(1))
      },
      comparisonPairs: comparisonPairs
    };
  }

  SP.EPP_COMPARE_DATA.calculateSocVsMdr = calculateSocVsMdr;

  function fwRow(stt, groupId, en, vi, vals) {
    return {
      stt: stt,
      groupId: groupId,
      en: en,
      vi: vi,
      values: {
        base: vals[0],
        standard: vals[1],
        xstream: vals[2],
        xstreamPlus: vals[3]
      }
    };
  }

  SP.EPP_COMPARE_DATA.firewallMatrix = {
    meta: {
      title: 'Bảng So sánh Tính năng & Gói License Sophos Firewall XGS',
      subtitle: 'Base License · Standard Protection · Xstream Protection · Xstream Protection Plus',
      source: 'Sophos Firewall XGS Licensing Guide 2026 · Cấp phép theo thiết bị phần cứng & gói thuê bao',
      note: 'Base License luôn đi kèm sẵn thiết bị XGS Hardware Appliance không giới hạn User. Với cụm HA Active-Passive của gói Standard hoặc Xstream, cần bổ sung 1 gói Enhanced Plus Upgrade để kích hoạt bảo hành ứng trước (RMA) cho thiết bị phụ (Xstream Protection Plus đã bao gồm sẵn).',
      legend: [
        { key: 'yes', symbol: '✔', label: 'Có sẵn' },
        { key: 'no', symbol: '—', label: 'Không bao gồm' },
        { key: 'addon', symbol: 'Add-on', label: 'Mua thêm theo nhu cầu' }
      ]
    },
    tiers: [
      {
        id: 'base',
        name: 'Base License',
        shortName: 'Base',
        productId: 'sophos-firewall',
        accent: '#475569',
        tagline: 'Đi kèm sẵn phần cứng XGS (Firewall, Routing, VPN, HA, Wi-Fi controller)'
      },
      {
        id: 'standard',
        name: 'Standard Protection',
        shortName: 'Standard',
        productId: 'sophos-firewall',
        accent: '#1D63B8',
        tagline: 'Bảo vệ biên mạng & lọc web thiết yếu kèm Enhanced Support 24/7'
      },
      {
        id: 'xstream',
        name: 'Xstream Protection',
        shortName: 'Xstream ★',
        productId: 'sophos-firewall',
        accent: '#0284C7',
        tagline: 'Gói tiêu chuẩn khuyến nghị: thêm Zero-Day Sandbox, Cloud DNS, SD-WAN & NDR Essentials'
      },
      {
        id: 'xstreamPlus',
        name: 'Xstream Protection Plus',
        shortName: 'Xstream Plus',
        productId: 'sophos-firewall',
        accent: '#0D2554',
        tagline: 'Bảo vệ toàn diện: thêm báo cáo Cloud 1 năm, Enhanced Plus VIP & Workspace Protection'
      }
    ],
    groups: [
      { id: 'fw-base', enTitle: 'Base Firewall, Routing, VPN & HA', viTitle: 'Nền tảng Tường lửa, Định tuyến, VPN & Cụm HA' },
      { id: 'fw-net', enTitle: 'Network Protection & Synchronized Security', viTitle: 'Bảo vệ Mạng, Giải mã TLS 1.3 & Phối hợp Đồng bộ' },
      { id: 'fw-web', enTitle: 'Web Protection & Application Control', viTitle: 'Bảo vệ Truy cập Web & Kiểm soát Ứng dụng' },
      { id: 'fw-zeroday', enTitle: 'Zero-Day Threat & Cloud DNS Protection', viTitle: 'Chống Mã độc Zero-Day & Bảo vệ DNS Đám mây' },
      { id: 'fw-central', enTitle: 'Central Orchestration, Reporting & Ecosystem', viTitle: 'Điều phối Đám mây, Báo cáo & Hệ sinh thái Fusion' },
      { id: 'fw-support', enTitle: 'Support, HA Warranty & Add-on Modules', viTitle: 'Hỗ trợ 24/7, Bảo hành RMA & Gói Mua thêm' }
    ],
    features: [
      fwRow(1, 'fw-base', 'Stateful Firewall & Xstream FastPath Acceleration', 'Tường lửa trạng thái & tăng tốc phần cứng Xstream FastPath', ['yes', 'yes', 'yes', 'yes']),
      fwRow(2, 'fw-base', 'Multi-Zone, VLAN & Dynamic Routing (BGP / OSPF / RIP)', 'Phân vùng bảo mật Zone/VLAN & định tuyến động BGP/OSPF', ['yes', 'yes', 'yes', 'yes']),
      fwRow(3, 'fw-base', 'Site-to-Site & Remote Access VPN (IPsec / SSL)', 'Kết nối VPN liên chi nhánh & truy cập từ xa không giới hạn User', ['yes', 'yes', 'yes', 'yes']),
      fwRow(4, 'fw-base', 'SD-RED Remote Ethernet Device Management', 'Quản lý thiết bị kết nối chi nhánh từ xa Sophos SD-RED', ['yes', 'yes', 'yes', 'yes']),
      fwRow(5, 'fw-base', 'Integrated Wireless Controller (AP6 Series)', 'Bộ điều khiển tập trung điểm phát Wi-Fi Sophos AP6', ['yes', 'yes', 'yes', 'yes']),
      fwRow(6, 'fw-base', 'High Availability Clustering (Active-Passive / Active-Active)', 'Triển khai cụm dự phòng HA Active-Passive hoặc Active-Active', ['yes', 'yes', 'yes', 'yes']),

      fwRow(7, 'fw-net', 'Xstream TLS 1.3 Inspection & Deep Packet Engine', 'Giải mã & kiểm tra lưu lượng mã hóa HTTPS / TLS 1.3 tốc độ cao', ['no', 'yes', 'yes', 'yes']),
      fwRow(8, 'fw-net', 'Next-Gen Intrusion Prevention System (IPS)', 'Ngăn chặn xâm nhập mạng theo mẫu tấn công & lỗ hổng mới nhất', ['no', 'yes', 'yes', 'yes']),
      fwRow(9, 'fw-net', 'Advanced Threat Protection (ATP) & Sophos X-Ops Feeds', 'Phát hiện & chặn máy nhiễm kết nối về máy chủ điều khiển C2/Botnet', ['no', 'yes', 'yes', 'yes']),
      fwRow(10, 'fw-net', 'Security Heartbeat™ & Automated Isolation', 'Đồng bộ trạng thái sức khỏe Endpoint để tự động cô lập máy nhiễm', ['no', 'yes', 'yes', 'yes']),
      fwRow(11, 'fw-net', 'Synchronized Application Control', 'Nhận diện chính xác các ứng dụng ẩn danh qua tín hiệu từ Endpoint', ['no', 'yes', 'yes', 'yes']),
      fwRow(12, 'fw-net', 'Active Threat Response & NDR Essentials (Encrypted Payload)', 'Nhận nguồn chặn tức thì từ MDR/XDR & 2 AI engine phát hiện mã hóa', ['no', 'no', 'yes', 'yes']),

      fwRow(13, 'fw-web', 'URL Filtering & Web Category Control', 'Kiểm soát truy cập Web theo nhóm danh mục & uy tín tên miền', ['no', 'yes', 'yes', 'yes']),
      fwRow(14, 'fw-web', 'Granular Application Control & QoS Shaping', 'Kiểm soát ứng dụng lớp 7 & giới hạn băng thông theo người dùng/nhóm', ['no', 'yes', 'yes', 'yes']),
      fwRow(15, 'fw-web', 'Dual-Engine Anti-Malware & JavaScript Inspection', 'Quét mã độc web kép & phân tích mã nhúng độc hại trên trình duyệt', ['no', 'yes', 'yes', 'yes']),
      fwRow(16, 'fw-web', 'SafeSearch & Content Filtering Enforcement', 'Áp đặt tìm kiếm an toàn & lọc nội dung web theo chính sách tổ chức', ['no', 'yes', 'yes', 'yes']),

      fwRow(17, 'fw-zeroday', 'Cloud Sandboxing (SophosLabs Intelix)', 'Kích hoạt & phân tích tệp nghi ngờ trong môi trường cô lập đám mây', ['no', 'no', 'yes', 'yes']),
      fwRow(18, 'fw-zeroday', 'Static & Dynamic Machine Learning File Analysis', 'Phân tích tĩnh và động bằng AI nhận diện ransomware biến thể mới', ['no', 'no', 'yes', 'yes']),
      fwRow(19, 'fw-zeroday', 'Detailed Threat Intelligence Payload Reports', 'Báo cáo chi tiết hành vi độc hại của tệp khả nghi trước khi cho vào mạng', ['no', 'no', 'yes', 'yes']),
      fwRow(20, 'fw-zeroday', 'Cloud DNS Protection Service', 'Bảo vệ phân giải DNS trên đám mây, chặn tên miền độc hại ngay tầng DNS', ['no', 'no', 'yes', 'yes']),

      fwRow(21, 'fw-central', 'Sophos Central Management & Cloud Backup', 'Quản trị tập trung trên đám mây & tự động sao lưu cấu hình định kỳ', ['yes', 'yes', 'yes', 'yes']),
      fwRow(22, 'fw-central', 'Zero-Touch SD-WAN VPN Orchestration', 'Thiết lập nhanh mạng lưới VPN SD-WAN đa điểm qua vài thao tác', ['no', 'no', 'yes', 'yes']),
      fwRow(23, 'fw-central', 'Central Firewall Reporting (Cloud Retention)', 'Lưu trữ báo cáo tường lửa trên Sophos Central', ['7 ngày / Cục bộ', '7 ngày / Cục bộ', '30 ngày Cloud', 'Tới 1 năm Cloud']),
      fwRow(24, 'fw-central', 'Included Sophos Workspace Protection Users', 'Quyền sử dụng Workspace Protection tặng kèm theo từng dòng XGS', ['no', 'no', 'no', 'Kèm sẵn theo model']),
      fwRow(25, 'fw-central', 'Unified Context Lake Telemetry Sharing (XDR / MDR)', 'Gửi log ngữ cảnh Firewall miễn phí lên Unified Context Lake', ['yes', 'yes', 'yes', 'yes']),

      fwRow(26, 'fw-support', '24/7 Technical Support & Firmware Updates', 'Hỗ trợ kỹ thuật 24/7 & cập nhật phần mềm bảo mật chính hãng', ['Mua rời', 'Enhanced 24/7', 'Enhanced 24/7', 'Enhanced Plus VIP']),
      fwRow(27, 'fw-support', 'Advance Hardware Replacement (RMA)', 'Đổi ứng trước thiết bị phần cứng thay thế khi xảy ra sự cố', ['Mua rời', 'Thiết bị chính', 'Thiết bị chính', 'Toàn diện']),
      fwRow(28, 'fw-support', 'HA Active-Passive Standby Unit RMA Support', 'Bảo hành ứng trước RMA cho thiết bị dự phòng Passive trong cụm HA', ['no', 'Add-on Plus Upgrade', 'Add-on Plus Upgrade', 'Đã bao gồm sẵn']),
      fwRow(29, 'fw-support', 'Email Protection (Anti-Spam, SPX Encryption & DLP)', 'Mô-đun lọc thư rác, mã hóa SPX & chống rò rỉ dữ liệu qua Gateway', ['addon', 'addon', 'addon', 'addon']),
      fwRow(30, 'fw-support', 'Web Server Protection (WAF & Reverse Proxy)', 'Tường lửa ứng dụng Web bảo vệ máy chủ công khai trước SQLi/XSS', ['addon', 'addon', 'addon', 'addon'])
    ]
  };
})(window.SP);
