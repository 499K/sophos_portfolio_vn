window.SP = window.SP || {};

(function (SP) {
  'use strict';

  var PILLAR_ORDER = ['firewall', 'secops'];

  var PILLARS = {
    firewall: {
      id: 'firewall',
      stepNum: '01',
      badge: 'Cấp phép theo Thiết bị',
      title: 'Sophos Firewall XGS',
      metricShort: '4 Gói Bảo vệ · Chọn Model theo User · Cụm HA',
      productId: 'sophos-firewall',
      accent: '#0284C7',
      iconKey: 'firewall',
      subtitle: 'Cấu trúc 4 gói bảo vệ (Base → Standard → Xstream → Xstream Plus), bảng tham chiếu chọn Model XGS theo số lượng User và quy tắc cấp phép cụm HA.',
      formulaText: 'Thiết bị XGS (kèm sẵn Base License không giới hạn User) + Gói Protection (Standard / Xstream / Xstream Plus) · Chu kỳ 12 / 24 / 36 tháng',
      talkPoints: [
        'Base License đi kèm sẵn phần cứng XGS (Firewall, Routing, VPN IPsec/SSL, SD-RED, Wi-Fi AP6 Controller & HA) và không giới hạn số lượng User kết nối.',
        'Standard Protection gồm 2 mô-đun cốt lõi (Network Protection, Web Protection) kèm Enhanced Support 24/7; Xstream Protection bổ sung đầy đủ Zero-Day Sandbox, Cloud DNS, SD-WAN Orchestration và NDR Essentials.',
        'Bản quyền Sophos Firewall XGS không giới hạn User — quy mô người dùng chỉ dùng làm cơ sở chọn công suất phần cứng phù hợp; mô hình HA Active-Passive chỉ cần 1 gói Protection License cho cả cụm.'
      ],
      ruleNote: 'Chọn từng mô-đun, Add-on, phân khúc Model XGS hoặc mô hình HA trên bảng để xem chi tiết phạm vi và quy tắc cấp phép tương ứng.',
      spotlightRule: 'HA Active-Passive chỉ cần cấp phép 1 gói Protection cho 2 thiết bị phần cứng (Standard/Xstream bổ sung thêm 1 gói Enhanced Plus Support Upgrade để kích hoạt RMA cho thiết bị dự phòng; Xstream Plus đã bao gồm sẵn).',
      compareTarget: 'firewall-matrix',
      compareLabel: 'Bảng 30 Tính năng Firewall (Tab 4)'
    },
    secops: {
      id: 'secops',
      stepNum: '02',
      badge: 'Cấp phép theo User & Server',
      title: 'Security Operations · Endpoint đến MDR 24/7',
      metricShort: '5 Cấp độ tích hợp · Tự vận hành đến Agentic SOC 24/7',
      productId: 'sophos-mdr',
      accent: '#005BC8',
      iconKey: 'mdr',
      subtitle: 'Cấu trúc 5 cấp độ bảo vệ từ Sophos Endpoint, EDR, XDR (tự vận hành) đến Sophos MDR và MDR Plus 24/7 — cấp độ cao hơn đã bao gồm toàn bộ tính năng cấp dưới, không mua chồng bản quyền.',
      formulaText: 'SKU User (1 : 5 thiết bị cá nhân) + SKU Server (1 : 1 máy chủ) · Chi phí cố định, không tính phí theo dung lượng log (GB/ngày)',
      talkPoints: [
        'Tất cả 5 cấp độ đều tính nhất quán theo số lượng Người dùng (1 User bảo vệ tối đa 5 thiết bị cá nhân) và Máy chủ (1:1) — chọn một cấp độ duy nhất, không mua chồng.',
        'Tổ chức có đội ngũ IT/SecOps nội bộ có thể chọn từ Endpoint, EDR đến XDR; doanh nghiệp cần dịch vụ giám sát và ứng phó 24/7 chọn trực tiếp Sophos MDR hoặc MDR Plus (đã bao gồm Endpoint + XDR).',
        'Định giá trọn gói ổn định, không phát sinh phí theo dung lượng log (GB/ngày); tích hợp miễn phí 500+ nguồn telemetry và đi kèm cam kết Breach Protection Warranty lên đến 1 Triệu USD ở gói MDR Plus.'
      ],
      ruleNote: 'Chọn từng vòng cấp độ trên sơ đồ hoặc từng thẻ năng lực bên phải để xem chi tiết phạm vi bảo vệ và quy tắc cấp phép.',
      spotlightRule: 'Cấp phép riêng theo số lượng User và Server theo chu kỳ 12 / 24 / 36 tháng — chọn 1 cấp độ duy nhất, bậc cao đã bao gồm trọn bậc thấp.',
      compareTarget: 'matrix',
      compareLabel: 'Bảng 74 Tính năng Chi tiết (Tab 4)',
      compareSecondaryTarget: 'mdr-vs-soc',
      compareSecondaryLabel: 'Bài toán Đầu tư MDR vs SOC (Tab 4)'
    }
  };

  var FW_PACKAGE_COLS = [
    { id: 'base', colClass: 'col-fw-base', title: 'Base License', sub: 'Kèm sẵn phần cứng XGS' },
    { id: 'standard', colClass: 'col-sec-self', title: 'Standard Protection', sub: 'Bảo vệ biên cơ bản' },
    { id: 'xstream', colClass: 'col-sec-mdr', title: 'Xstream Protection ★', sub: 'Khuyên dùng' },
    { id: 'xstreamPlus', colClass: 'col-sec-mdr', title: 'Xstream Protection Plus', sub: 'Toàn diện & Hỗ trợ VIP' }
  ];

  var FW_BUNDLE_ROWS = [
    {
      id: 'fw-mod-base',
      barColor: '#059669',
      name: 'Base Firewall, Routing, VPN & Wireless',
      desc: 'Stateful Firewall, tăng tốc Xstream FastPath, VLAN/BGP/OSPF, IPsec & SSL VPN không giới hạn User, SD-RED, Wi-Fi AP6 Controller & HA',
      cells: [
        { type: 'check' },
        { type: 'check' },
        { type: 'check' },
        { type: 'check' }
      ],
      topic: {
        badge: 'Nền tảng Phần cứng XGS',
        title: 'Base License đi kèm sẵn mọi thiết bị XGS',
        points: [
          'Mọi thiết bị phần cứng Firewall XGS đều tích hợp sẵn tường lửa trạng thái (Stateful Firewall), định tuyến động, quản lý Wi-Fi AP6 và cụm HA.',
          'Kết nối Site-to-Site VPN và Remote Access VPN (IPsec/SSL) không thu thêm phí bản quyền theo số lượng User.',
          'Đáp ứng đầy đủ nhu cầu kết nối mạng, định tuyến và VPN cơ bản ngay trên phần cứng, độc lập với gói Protection gia hạn định kỳ.'
        ],
        rule: 'Các tính năng bảo mật chuyên sâu (IPS, giải mã TLS 1.3, lọc Web và kiểm soát ứng dụng) được kích hoạt từ gói Standard Protection trở lên.'
      }
    },
    {
      id: 'fw-mod-net',
      barColor: '#059669',
      name: 'Network Protection',
      desc: 'Giải mã Xstream TLS 1.3 & DPI tốc độ cao, Next-Gen IPS, Advanced Threat Protection (ATP chống C2/Botnet), Security Heartbeat™ & SD-RED VPN',
      cells: [
        { type: 'no' },
        { type: 'check' },
        { type: 'check' },
        { type: 'check' }
      ],
      topic: {
        badge: 'Lớp Bảo vệ Mạng',
        title: 'Network Protection (Có từ Standard trở lên)',
        points: [
          'Giải mã và kiểm tra sâu lưu lượng TLS 1.3 bằng Xstream DPI Engine, kết hợp tăng tốc phần cứng FastPath nhằm duy trì thông lượng cao.',
          'Ngăn chặn xâm nhập mạng (IPS) và tự động chặn kết nối từ thiết bị bị nhiễm tới máy chủ điều khiển C2/Botnet.',
          'Đồng bộ trạng thái Security Heartbeat™ giữa Sophos Firewall và Sophos Endpoint để tự động cô lập máy trạm gặp sự cố.'
        ],
        rule: 'Network Protection là mô-đun nền tảng có mặt đồng đều ở cả Standard, Xstream và Xstream Protection Plus.'
      }
    },
    {
      id: 'fw-mod-web',
      barColor: '#059669',
      name: 'Web Protection',
      desc: 'URL Filtering & Web Category Control, kiểm soát ứng dụng Lớp 7 (Application Control), điều phối băng thông QoS & Quét mã độc Web kép (Dual-AV)',
      cells: [
        { type: 'no' },
        { type: 'check' },
        { type: 'check' },
        { type: 'check' }
      ],
      topic: {
        badge: 'Lớp Bảo vệ Web',
        title: 'Web Protection & Kiểm soát Ứng dụng',
        points: [
          'Quản lý truy cập web theo danh mục nội dung, ngăn nhân sự tải xuống mã độc hoặc truy cập tên miền giả mạo.',
          'Kiểm soát chi tiết ứng dụng Lớp 7 kết hợp QoS ưu tiên băng thông cho phần mềm nghiệp vụ cốt lõi.',
          'Quét song song lưu lượng tải về bằng 2 cơ chế chống mã độc (Dual-Engine) ngay tại tường lửa trước khi đi vào mạng nội bộ.'
        ],
        rule: 'Gói Standard Protection = Network Protection + Web Protection + Enhanced Support 24/7.'
      }
    },
    {
      id: 'fw-mod-zeroday',
      barColor: '#059669',
      name: 'Zero-Day Protection',
      desc: 'Phân tích AI/ML Deep Learning & Cloud Sandboxing (SophosLabs Intelix) — thực thi, kiểm tra tệp khả nghi trong môi trường cô lập trên Cloud',
      cells: [
        { type: 'no' },
        { type: 'no' },
        { type: 'check' },
        { type: 'check' }
      ],
      topic: {
        badge: 'Khác biệt từ Xstream',
        title: 'Zero-Day Threat Protection (Chỉ có từ Xstream ★)',
        points: [
          'Điểm khác biệt cốt lõi giữa Xstream Protection và Standard: ngăn chặn ransomware và mã độc biến thể mới (zero-day) chưa có mẫu nhận diện.',
          'Phân tích tĩnh bằng Machine Learning trong vài giây và tự động đưa tệp khả nghi vào môi trường Sandbox trên Cloud (SophosLabs Intelix) để kiểm tra hành vi.',
          'Xuất báo cáo chi tiết hành vi độc hại của tệp để đội ngũ IT đánh giá nhanh nguồn gốc tấn công.'
        ],
        rule: 'Xstream Protection là gói tiêu chuẩn khuyến nghị cho doanh nghiệp cần phòng chống ransomware và mối đe dọa zero-day thay cho kiểm tra mẫu nhận diện truyền thống.'
      }
    },
    {
      id: 'fw-mod-central',
      barColor: '#059669',
      name: 'Central Orchestration',
      desc: 'Điều phối mạng lưới SD-WAN VPN đa điểm nhanh trên Cloud và sẵn sàng chia sẻ telemetry cho Sophos MDR / XDR',
      cells: [
        { type: 'no' },
        { type: 'no' },
        { type: 'check' },
        { type: 'check' }
      ],
      topic: {
        badge: 'Vận hành Tập trung',
        title: 'Central Orchestration & Kết nối SD-WAN',
        points: [
          'Rút ngắn thời gian cấu hình kết nối VPN đa chi nhánh dạng Hub-and-Spoke hoặc Mesh chỉ qua vài thao tác tập trung trên Cloud.',
          'Đồng bộ trực tiếp log và ngữ cảnh từ Firewall lên nền tảng Sophos XDR / MDR phục vụ điều tra sự cố xuyên suốt.',
          'Quản trị cấu hình đồng bộ và tự động sao lưu trên Cloud xuyên suốt chuỗi nhiều chi nhánh.'
        ],
        rule: 'Phù hợp cho doanh nghiệp có từ 2 chi nhánh trở lên cần triển khai SD-WAN hoặc có lộ trình tích hợp Sophos XDR / MDR.'
      }
    },
    {
      id: 'fw-mod-dns',
      barColor: '#059669',
      name: 'DNS Protection, Active Threat Response & NDR Essentials',
      desc: 'Chặn tên miền độc hại tầng DNS (Cloud DNS Protection), đồng bộ chỉ báo chặn tự động từ MDR/XDR & phát hiện mối đe dọa trong lưu lượng mã hóa (chỉ có trong gói Xstream)',
      cells: [
        { type: 'no' },
        { type: 'no' },
        { type: 'check' },
        { type: 'check' }
      ],
      topic: {
        badge: 'Chỉ có từ Gói Xstream',
        title: 'DNS Protection, Active Threat Response & NDR Essentials',
        points: [
          'Cả 3 năng lực chỉ đi kèm trong gói Xstream / Xstream Plus — không bán rời theo từng mô-đun lẻ.',
          'Active Threat Response tiếp nhận chỉ báo mối đe dọa thời gian thực từ Sophos MDR/XDR để tự động chặn IP và tên miền độc hại ngay tại tường lửa.',
          'NDR Essentials tích hợp 2 cơ chế AI phân tích luồng lưu lượng mã hóa nhằm phát hiện dấu hiệu kết nối C2 mà không cần giải mã.'
        ],
        rule: 'Ba năng lực DNS Protection, Active Threat Response và NDR Essentials chỉ đi kèm trong gói Xstream / Xstream Plus.'
      }
    },
    {
      id: 'fw-mod-report',
      barColor: '#6D28D9',
      name: 'Central Cloud Reporting & Mở rộng',
      desc: 'Thời hạn lưu trữ log & báo cáo trên Cloud cùng quyền lợi Sophos Workspace Protection đi kèm sẵn (Xstream Plus)',
      cells: [
        { type: 'text', text: '7 ngày Cloud' },
        { type: 'text', text: '7 ngày Cloud' },
        { type: 'text', text: '30 ngày Cloud', strong: true },
        { type: 'text', text: '1 năm + Workspace*', strong: true }
      ],
      topic: {
        badge: 'Báo cáo & Giá trị Cộng thêm',
        title: 'Central Reporting & Workspace Protection đi kèm',
        points: [
          'Base và Standard lưu mặc định 7 ngày báo cáo trên Cloud; gói Xstream mở rộng lên 30 ngày Cloud Reporting.',
          'Riêng Xstream Protection Plus kéo dài thời gian lưu trữ báo cáo lên đến 1 năm trên Cloud phục vụ đối soát và kiểm toán.',
          'Xstream Protection Plus bao gồm sẵn bản quyền Sophos Workspace Protection theo từng model XGS (từ 5 đến 1.000 User).'
        ],
        rule: 'Ghi chú (*): Số lượng User Workspace Protection đi kèm phụ thuộc từng model phần cứng XGS (từ 5U ở XGS 88 đến 1.000U ở XGS 8500).'
      }
    },
    {
      id: 'fw-mod-support',
      barColor: '#6D28D9',
      name: 'Hỗ trợ Kỹ thuật 24/7 & Bảo hành RMA',
      desc: 'Hỗ trợ kỹ thuật chính hãng 24/7, cập nhật Firmware bảo mật & bảo hành ứng trước đổi mới thiết bị phần cứng (Advance RMA)',
      cells: [
        { type: 'text', text: 'Mua rời' },
        { type: 'text', text: 'Enhanced 24/7' },
        { type: 'text', text: 'Enhanced 24/7', strong: true },
        { type: 'text', text: 'Enhanced Plus (Ưu tiên)', strong: true }
      ],
      topic: {
        badge: 'Cam kết Vận hành',
        title: 'Enhanced Support 24/7 vs. Enhanced Plus (Ưu tiên)',
        points: [
          'Cả Standard và Xstream Protection đều bao gồm sẵn Enhanced Support 24/7 và bảo hành phần cứng cho thiết bị chính.',
          'Xstream Protection Plus nâng cấp lên Enhanced Plus (Ưu tiên): hỗ trợ ưu tiên, bảo hành cả module mở rộng và tích hợp sẵn RMA cho thiết bị dự phòng HA Active-Passive.',
          'Bảo đảm tính liên tục trong vận hành mà không phát sinh thêm chi phí nâng cấp gói support rời.'
        ],
        rule: 'Khi triển khai cụm HA Active-Passive với gói Standard hoặc Xstream, cần bổ sung 1 gói Enhanced Plus Support Upgrade để kích hoạt RMA cho thiết bị dự phòng.'
      }
    }
  ];

  var FW_ADDON_ITEMS = [
    {
      id: 'fw-addon-email',
      title: '+ Email Protection',
      badge: 'Add-on tùy chọn',
      desc: 'Anti-spam, chống giả mạo Email Gateway, mã hóa SPX Email & kiểm soát rò rỉ dữ liệu (DLP) ngay trên thiết bị XGS.',
      topic: {
        badge: 'Add-on Firewall XGS',
        title: 'Email Protection Add-on (Mua thêm theo thiết bị)',
        points: [
          'Bổ sung khi doanh nghiệp sử dụng trực tiếp Firewall XGS làm Mail Gateway lọc và bảo vệ email tại chỗ.',
          'Với hạ tầng Microsoft 365 hoặc Google Workspace, nên triển khai dịch vụ Sophos Email chuyên biệt trên Cloud thay cho Add-on trên Firewall.'
        ],
        rule: 'Bật Add-on Email Protection sẽ sử dụng thêm tài nguyên RAM/CPU của XGS, cần dự phòng công suất Model cao hơn mức tiêu chuẩn.'
      }
    },
    {
      id: 'fw-addon-waf',
      title: '+ Web Server Protection (WAF)',
      badge: 'Add-on tùy chọn',
      desc: 'Reverse Proxy & tường lửa ứng dụng Web (OWASP Top 10) bảo vệ các máy chủ Web/Portal cung cấp dịch vụ ra Internet.',
      topic: {
        badge: 'Add-on Firewall XGS',
        title: 'Web Server Protection / WAF Add-on',
        points: [
          'Bổ sung lớp bảo vệ chuyên sâu cho cổng thông tin, ERP và API đặt phía sau Firewall XGS khi cung cấp truy cập ra Internet.',
          'Kiểm soát xác thực và ngăn chặn SQL Injection, XSS trước khi lưu lượng đi vào máy chủ ứng dụng.'
        ],
        rule: 'Khi kích hoạt thêm WAF hoặc lưu lượng giải mã HTTPS cao, khuyến nghị chọn dư 1 bậc Model XGS so với mức tham chiếu chuẩn.'
      }
    }
  ];

  var FW_SIZING_BANDS = [
    {
      id: 'fw-size-smb',
      tierTitle: 'Chi nhánh & SMB',
      formFactor: 'Desktop · Không quạt / Gọn nhẹ',
      accent: '#22B8F0',
      models: [
        { name: 'XGS 88', users: '≤ 10–15U' },
        { name: 'XGS 108', users: '≤ 15–20U' },
        { name: 'XGS 118', users: '≤ 25–30U' },
        { name: 'XGS 128', users: '≤ 30–40U' },
        { name: 'XGS 138', users: '≤ 60–80U' }
      ],
      topic: {
        badge: 'Tham chiếu Phần cứng SMB',
        title: 'Phân khúc Chi nhánh & Văn phòng Nhỏ (10–80 Users)',
        points: [
          'Dòng XGS Desktop nhỏ gọn (từ XGS 88 đến XGS 138), đa số tích hợp cổng 2.5GE đồng bộ kết nối mạng hiện đại và tùy chọn module Wi-Fi/5G.',
          'Mốc đầu (ví dụ 10U / 60U) là khuyến nghị thực tế khi bật đầy đủ tính năng Xstream; mốc sau (15U / 80U) áp dụng cho nhu cầu Standard cơ bản.',
          'Tham chiếu phổ biến: văn phòng quy mô 25–50 người dùng thường triển khai XGS 128 hoặc XGS 138 tùy mật độ lưu lượng và gói bảo vệ.'
        ],
        rule: 'XGS 88 phù hợp chi nhánh nhỏ (dưới 15 User); từ 60 User có bật thêm Email Protection hoặc WAF nên cân nhắc dòng Rack XGS 2100.'
      }
    },
    {
      id: 'fw-size-mid',
      tierTitle: 'Văn phòng & Mid-Market',
      formFactor: 'Rack 1U · Hiệu năng Cao',
      accent: '#1AE5A1',
      models: [
        { name: 'XGS 2100', users: '≤ 120–150U' },
        { name: 'XGS 2300 / 2380', users: '≤ 200–250U' },
        { name: 'XGS 3100', users: '≤ 300–350U' },
        { name: 'XGS 3300 / 3380', users: '≤ 400–500U' }
      ],
      topic: {
        badge: 'Tham chiếu Phần cứng Mid-Market',
        title: 'Phân khúc Trụ sở Doanh nghiệp Vừa (100–500 Users)',
        points: [
          'Dải sản phẩm chủ lực tại Việt Nam cho trụ sở doanh nghiệp từ 100 đến 500 nhân sự cùng nhiều chi nhánh VPN kết nối về.',
          'Trang bị nguồn dự phòng (tùy dòng 2300/3300/2380/3380), khe mở rộng Flexi Port SFP+ 10G và bộ xử lý tăng tốc Xstream chuyên biệt.',
          'Tham chiếu thực tế: quy mô 100–120 Users chọn XGS 2100; quy mô 250–300 Users chọn XGS 3100; 350–400 Users chọn XGS 3300 / 3380.'
        ],
        rule: 'Các mã 2380 / 3380 là dòng 1U thế hệ mới tăng cường băng thông cáp quang & mật độ cổng kết nối tốc độ cao.'
      }
    },
    {
      id: 'fw-size-ent',
      tierTitle: 'Enterprise & Khu công nghiệp',
      formFactor: 'Rack 1U / 2U · Cổng 10G/25G',
      accent: '#60A5FA',
      models: [
        { name: 'XGS 4300', users: '≤ 800–1.000U' },
        { name: 'XGS 4500 / 4580', users: '≤ 1.600–1.900U' },
        { name: 'XGS 5500 / 5580', users: '≤ 3.000–3.200U' }
      ],
      topic: {
        badge: 'Tham chiếu Phần cứng Enterprise',
        title: 'Phân khúc Enterprise & Nhà máy lớn (500–3.200 Users)',
        points: [
          'Thiết kế cho trụ sở tập đoàn, trường đại học, bệnh viện hoặc nhà máy khu công nghiệp có lưu lượng đồng thời lớn và giải mã HTTPS sâu.',
          'Sẵn sàng nguồn đôi dự phòng, cổng quang tốc độ cao 10GbE / 25GbE và khoang Flexi Port linh hoạt.',
          'Thường triển khai theo cụm HA Active-Passive để giảm thiểu tối đa thời gian gián đoạn (downtime) khi bảo trì hoặc xảy ra sự cố phần cứng.'
        ],
        rule: 'Với doanh nghiệp lớn dùng Xstream Plus trên cụm HA Active-Passive, quyền lợi RMA cho thiết bị dự phòng đã được tích hợp sẵn trong License chính.'
      }
    },
    {
      id: 'fw-size-dc',
      tierTitle: 'Data Center & Tập đoàn',
      formFactor: 'Rack 2U · Thông lượng Lõi',
      accent: '#A855F7',
      models: [
        { name: 'XGS 6500', users: '≤ 6.500–7.000U' },
        { name: 'XGS 7500', users: '≤ 10.000–12.000U' },
        { name: 'XGS 8500', users: '10.000+ Users' }
      ],
      topic: {
        badge: 'Tham chiếu Phần cứng Data Center',
        title: 'Phân khúc Trung tâm Dữ liệu & Tập đoàn (3.200+ Users)',
        points: [
          'Hiệu năng xử lý cốt lõi cấp độ Data Center với mật độ cổng 10G / 40G / 100G QSFP28 và hai bộ nguồn hoán đổi nóng.',
          'Đáp ứng đồng thời hàng chục nghìn phiên kết nối, nhiều cụm SSL VPN và lưu lượng kiểm tra Xstream DPI cường độ cao.',
          'Ở phân khúc trung tâm dữ liệu, cần đối chiếu thêm thông lượng tổng (Gbps), tỷ lệ giải mã TLS và số phiên kết nối đồng thời thực tế khi lập cấu hình.'
        ],
        rule: 'Mức khuyến nghị theo số lượng User được đồng bộ trực tiếp với công cụ cấu hình Tư vấn & BOM nhằm bảo đảm nhất quán khi lập dự toán.'
      }
    }
  ];

  var FW_HA_CARDS = [
    {
      id: 'fw-ha-single',
      title: 'Đơn (Single Appliance)',
      badge: 'Chi nhánh / Điểm lẻ',
      formula: '1 Phần cứng XGS + 1 Gói Protection',
      note: 'Áp dụng cho văn phòng nhỏ hoặc chi nhánh độc lập. Chu kỳ thuê bao 12 / 24 / 36 tháng, dây nguồn chuẩn EU/UK.',
      featured: false,
      topic: {
        badge: 'Mô hình Triển khai Đơn',
        title: 'Thiết bị Đơn (1 HW + 1 Protection)',
        points: [
          'Cấu trúc tối giản cho chi nhánh hoặc văn phòng không yêu cầu dự phòng phần cứng tại chỗ.',
          'Gồm 1 thiết bị XGS (đã kèm sẵn Base License) cộng 1 gói thuê bao Protection theo thời hạn 1, 2 hoặc 3 năm.'
        ],
        rule: 'Khi cần nâng cao độ sẵn sàng mà vẫn tối ưu chi phí bản quyền, có thể mở rộng sang cụm HA Active-Passive.'
      }
    },
    {
      id: 'fw-ha-ap',
      title: 'HA Active-Passive ★',
      badge: 'Khuyên dùng · Tiết kiệm',
      formula: '2 Phần cứng XGS + Chỉ 1 Gói Protection',
      note: 'Thiết bị dự phòng ở trạng thái chờ dùng chung bản quyền chính. Standard/Xstream bổ sung 1 Enhanced Plus Upgrade để hưởng RMA thiết bị dự phòng (Xstream Plus đã gồm sẵn).',
      featured: true,
      topic: {
        badge: 'Cơ chế Dự phòng HA Active-Passive',
        title: 'HA Active-Passive: Tiết kiệm 50% chi phí License',
        points: [
          'Tối ưu 50% chi phí bản quyền cho cụm dự phòng: triển khai 2 thiết bị phần cứng Active-Passive nhưng chỉ cần cấp phép 1 gói Protection License cho cả cụm.',
          'Với gói Standard hoặc Xstream, cần bổ sung 1 gói Enhanced to Enhanced Plus Support Upgrade để kích hoạt bảo hành đổi mới ứng trước (Advance RMA) cho thiết bị Passive.',
          'Với gói Xstream Protection Plus, quyền lợi RMA cho thiết bị dự phòng đã tích hợp sẵn — không cần mua thêm Upgrade.'
        ],
        rule: 'Cơ chế "2 Phần cứng · 1 License" giúp tối ưu rõ rệt tổng chi phí sở hữu (TCO) trong chu kỳ 3 năm cho hệ thống yêu cầu dự phòng HA.'
      }
    },
    {
      id: 'fw-ha-aa',
      title: 'HA Active-Active',
      badge: 'Cân bằng tải Song song',
      formula: '2 Phần cứng XGS + 2 Gói Protection',
      note: 'Cả 2 thiết bị cùng xử lý lưu lượng song song ở trạng thái hoạt động, do đó mỗi thiết bị cần 1 gói Protection riêng.',
      featured: false,
      topic: {
        badge: 'Mô hình HA Cân bằng tải',
        title: 'HA Active-Active (2 HW + 2 Protection)',
        points: [
          'Áp dụng khi cả hai tường lửa đều hoạt động xử lý phiên lưu lượng đồng thời để chia tải cho cụm hạ tầng lớn.',
          'Do cả hai thiết bị cùng thực thi các tác vụ lọc Web, IPS và Sandbox nên cần trang bị đủ 2 bộ License Protection độc lập.'
        ],
        rule: 'Trong đa số dự án doanh nghiệp, HA Active-Passive đáp ứng tốt yêu cầu dự phòng với chi phí bản quyền tối ưu hơn một nửa.'
      }
    }
  ];

  /* ========================================================================
     Tab 02: Security Operations · Concentric Protection Orbit (C)
     ======================================================================== */

  var SECOPS_TIERS = [
    {
      idx: 0,
      id: 'endpoint',
      num: '01',
      name: 'SOPHOS ENDPOINT',
      shortTitle: 'Endpoint',
      sub: 'Tự vận hành · Phòng ngừa lõi',
      modeGroup: 'self',
      accent: '#059669',
      iconKey: 'endpoint',
      inheritedFrom: 'Nền tảng khởi đầu',
      pitch: 'Ngăn chặn ransomware CryptoGuard & Deep Learning AI ngay trên máy trạm/máy chủ, giảm thiểu rủi ro Web, App & USB.',
      layers: [
        {
          focusId: 'so-row-1',
          iconKey: 'shield',
          title: 'AI-powered NGAV & CryptoGuard',
          sub: 'Chống ransomware tự động khôi phục tệp & AI Deep Learning'
        },
        {
          focusId: 'so-row-2',
          iconKey: 'lock',
          title: 'Endpoint Threat Exposure Reduction',
          sub: 'Kiểm soát Web, App, ngoại vi USB, DLP & Heartbeat™'
        }
      ]
    },
    {
      idx: 1,
      id: 'edr',
      num: '02',
      name: 'SOPHOS EDR',
      shortTitle: 'EDR',
      sub: 'Tự vận hành · Điều tra đầu cuối',
      modeGroup: 'self',
      accent: '#0284C7',
      iconKey: 'edr',
      inheritedFrom: 'Endpoint',
      pitch: 'Bổ sung điều tra nguyên nhân gốc rễ (RCA), xử lý từ xa (Live Response) và Sophos AI Core truy vấn bằng ngôn ngữ tự nhiên.',
      layers: [
        {
          focusId: 'so-row-3',
          iconKey: 'search',
          title: 'Endpoint Detection & Response (EDR)',
          sub: 'Điều tra nguyên nhân gốc (RCA) & xử lý từ xa Live Response'
        },
        {
          focusId: 'so-row-4',
          iconKey: 'ai-defense',
          title: 'Sophos AI Core',
          sub: 'Tìm kiếm ngôn ngữ tự nhiên, AI Case Summary & phân tích lệnh'
        }
      ]
    },
    {
      idx: 2,
      id: 'xdr',
      num: '03',
      name: 'SOPHOS XDR',
      shortTitle: 'XDR',
      sub: 'Tự vận hành · Đa tầng 500+ nguồn',
      modeGroup: 'self',
      accent: '#005BC8',
      iconKey: 'xdr',
      inheritedFrom: 'EDR',
      pitch: 'Hợp nhất cảnh báo Firewall, Cloud, Identity, Email và 500+ nguồn IT vào Context Lake 90 ngày cùng trợ lý Sophos AI Assistant.',
      layers: [
        {
          focusId: 'so-row-5',
          iconKey: 'ai-defense',
          title: 'Sophos AI Assistant',
          sub: 'Trợ lý AI phân tích bảo mật & săn tìm mối đe dọa đa lớp'
        },
        {
          focusId: 'so-row-6',
          iconKey: 'ndr',
          title: 'Đa môi trường IT 500+ nguồn (XDR)',
          sub: 'Hợp nhất Firewall, Cloud, Identity, Email & Context Lake 90 ngày'
        }
      ]
    },
    {
      idx: 3,
      id: 'mdr',
      num: '04',
      name: 'SOPHOS MDR',
      shortTitle: 'MDR ★',
      sub: 'Agentic SOC · Giám sát & ứng phó 24/7',
      modeGroup: 'mdr',
      accent: '#4338CA',
      iconKey: 'mdr',
      inheritedFrom: 'XDR',
      pitch: 'Đội ngũ chuyên gia Agentic SOC giám sát và ứng phó 24/7/365 thay doanh nghiệp — bao gồm sẵn Endpoint + XDR hoặc tích hợp trực tiếp với Endpoint hãng khác.',
      layers: [
        {
          focusId: 'so-row-7',
          iconKey: 'mdr',
          title: '24/7 Fully-Managed MDR (Agentic SOC)',
          sub: 'Giám sát, săn tìm & ngăn chặn mối đe dọa 24/7/365 toàn cầu'
        },
        {
          focusId: 'so-row-8',
          iconKey: 'advisory',
          title: 'Guided Threat Insights từ Sophos X-Ops',
          sub: 'Báo cáo điều hành & khuyến nghị (hỗ trợ cả Endpoint hãng khác)'
        }
      ]
    },
    {
      idx: 4,
      id: 'mdrPlus',
      num: '05',
      name: 'SOPHOS MDR PLUS',
      shortTitle: 'MDR Plus ★',
      sub: 'Agentic SOC · IR Trọn gói & Bảo hành $1M',
      modeGroup: 'mdr',
      accent: '#6D28D9',
      iconKey: 'shield',
      inheritedFrom: 'MDR',
      pitch: 'Bổ sung dịch vụ ứng phó sự cố toàn diện không giới hạn giờ, chuyên gia IR chuyên trách và cam kết Sophos Breach Protection Warranty lên đến 1 Triệu USD.',
      layers: [
        {
          focusId: 'so-row-9',
          iconKey: 'advisory',
          title: 'Critical Incident Response',
          sub: 'Ứng phó sự cố trọn gói không giới hạn giờ & chuyên gia IR chuyên trách'
        },
        {
          focusId: 'so-row-10',
          iconKey: 'shield',
          title: 'Sophos Breach Protection Warranty',
          sub: 'Hỗ trợ chi phí khắc phục sự cố xâm nhập lên đến 1 Triệu USD'
        }
      ]
    }
  ];

  var SECOPS_STAIRCASE_ROWS = [
    {
      id: 'so-row-1',
      barColor: '#059669',
      name: 'Next-gen endpoint protection (AI-powered NGAV)',
      desc: 'Chống ransomware CryptoGuard tự động khôi phục tệp, chống khai thác lỗ hổng, phòng thủ thích ứng & AI Deep Learning',
      checks: [1, 1, 1, 1, 1],
      topic: {
        badge: 'Lớp 1 · Nền tảng Phòng ngừa',
        title: 'Next-Gen Endpoint Protection (Có từ Sophos Endpoint)',
        points: [
          'Tất cả 5 cấp độ đều sử dụng chung lõi chống ransomware CryptoGuard bảo vệ dữ liệu tức thì ngay trên máy trạm và máy chủ.',
          'Phân tích mã độc bằng mô hình Deep Learning AI hoạt động độc lập ngay cả khi thiết bị mất kết nối Internet.'
        ],
        rule: 'Gói Sophos Endpoint đã bao gồm đầy đủ các lớp ngăn chặn cốt lõi mà chưa cần nâng cấp lên EDR hay XDR.'
      }
    },
    {
      id: 'so-row-2',
      barColor: '#059669',
      name: 'Endpoint threat exposure reduction',
      desc: 'Lọc Web độc hại, kiểm soát Web/Ứng dụng, kiểm soát ngoại vi USB, chống thất thoát dữ liệu (DLP) & Security Heartbeat™',
      checks: [1, 1, 1, 1, 1],
      topic: {
        badge: 'Lớp 2 · Thu hẹp Bề mặt Tấn công',
        title: 'Kiểm soát Web, Ứng dụng, Thiết bị ngoại vi & Heartbeat™',
        points: [
          'Thu hẹp bề mặt tấn công nhờ khóa cổng USB trái phép, kiểm soát ứng dụng và áp dụng chính sách truy cập web ngay trên agent.',
          'Kết nối trực tiếp Security Heartbeat™ với Sophos Firewall XGS để tự động cô lập thiết bị bị xâm nhập.'
        ],
        rule: 'Lớp 1 + Lớp 2 cấu thành bộ Sophos Endpoint hoàn chỉnh cho doanh nghiệp vừa và nhỏ.'
      }
    },
    {
      id: 'so-row-3',
      barColor: '#059669',
      name: 'Endpoint detection and response (EDR)',
      desc: 'Phát hiện, điều tra nguyên nhân gốc (RCA), truy vấn Live Discover & xử lý sự cố từ xa trên cả máy trạm và máy chủ',
      checks: [0, 1, 1, 1, 1],
      topic: {
        badge: 'Lớp 3 · Bắt đầu từ EDR',
        title: 'Sophos EDR: Truy vết Chuỗi tấn công & Phản ứng Từ xa',
        points: [
          'Tái hiện trực quan chuỗi sự kiện tấn công (Threat Case) để xác định chính xác tệp nguồn, tiến trình và lịch sử thay đổi hệ thống.',
          'Cho phép kỹ sư IT mở phiên dòng lệnh từ xa (Live Response) xử lý máy chủ/máy trạm ở mọi chi nhánh ngay trên trình duyệt.'
        ],
        rule: 'Nguyên tắc cấp phép bao hàm: gói Sophos EDR đã tích hợp sẵn toàn bộ Lớp 1 đến Lớp 4 trong một mã SKU duy nhất.'
      }
    },
    {
      id: 'so-row-4',
      barColor: '#059669',
      name: 'Sophos AI Core',
      desc: 'Tra cứu dữ liệu săn tìm bằng ngôn ngữ tự nhiên, tự động tóm tắt hồ sơ sự cố (AI Case Summary) & phân tích dòng lệnh',
      checks: [0, 1, 1, 1, 1],
      topic: {
        badge: 'Lớp 4 · AI cho Đội IT/SOC',
        title: 'Sophos AI Core (Tích hợp sẵn từ Sophos EDR)',
        points: [
          'Chuyển câu hỏi bằng ngôn ngữ tự nhiên thành truy vấn săn tìm mối đe dọa trên toàn bộ hệ thống máy trạm và máy chủ.',
          'Tự động tóm tắt hồ sơ sự cố phức tạp và giải thích ý nghĩa các dòng lệnh PowerShell/Script khả nghi cho đội ngũ IT.'
        ],
        rule: 'Hỗ trợ quản trị viên IT thực hiện điều tra sự cố hiệu quả mà không cần thành thạo cú pháp SQL chuyên sâu.'
      }
    },
    {
      id: 'so-row-5',
      barColor: '#059669',
      name: 'Sophos AI Assistant',
      desc: 'Trợ lý AI phân tích bảo mật (Security Analyst) & săn tìm mối đe dọa giúp rút ngắn thời gian điều tra và xử lý sự cố',
      checks: [0, 0, 1, 1, 1],
      topic: {
        badge: 'Lớp 5 · Bắt đầu từ XDR',
        title: 'Sophos AI Assistant trong Sophos XDR & MDR',
        points: [
          'Tự động phân tích mối tương quan bất thường giữa các sự kiện xảy ra đồng thời trên nhiều lớp hạ tầng.',
          'Đề xuất từng bước ứng phó và câu truy vấn săn tìm nâng cao giúp rút ngắn thời gian điều tra từ nhiều giờ xuống còn vài phút.'
        ],
        rule: 'Có sẵn từ cấp Sophos XDR trở lên khi dữ liệu đa nguồn được hợp nhất trên Unified Context Lake.'
      }
    },
    {
      id: 'so-row-6',
      barColor: '#059669',
      name: 'Detection & response toàn diện đa môi trường IT (XDR)',
      desc: 'Hợp nhất 500+ nguồn tích hợp: Endpoint, Network, Firewall, Cloud, Identity (Entra ID/AD), Email & Backup (90 ngày Context Lake)',
      checks: [0, 0, 1, 1, 1],
      topic: {
        badge: 'Lớp 6 · Hợp nhất Đa lớp XDR',
        title: 'Giám sát Toàn hạ tầng qua Unified Context Lake (500+ nguồn)',
        points: [
          'Hợp nhất dữ liệu từ Firewall, Email, Identity, Cloud, Backup và Endpoint vào chung một hồ sơ điều tra duy nhất, loại bỏ tình trạng giám sát rời rạc.',
          'Tận dụng sẵn các thiết bị và giải pháp bảo mật hãng thứ ba mà doanh nghiệp đã đầu tư — không tính phí connector riêng.'
        ],
        rule: 'Phù hợp cho tổ chức đã có đội ngũ SOC/SecOps nội bộ tự vận hành giám sát và điều tra.'
      }
    },
    {
      id: 'so-row-7',
      barColor: '#6D28D9',
      name: '24/7 fully-managed threat detection and response (MDR)',
      desc: 'Giám sát, săn tìm chủ động và phản ứng ngăn chặn 24/7/365 vận hành bởi đội ngũ Agentic SOC toàn cầu của Sophos',
      checks: [0, 0, 0, 1, 1],
      topic: {
        badge: 'Lớp 7 · Dịch vụ Agentic SOC 24/7',
        title: 'Sophos MDR: Đội ngũ Chuyên gia SOC Giám sát & Ứng phó 24/7',
        points: [
          'Chuyển đổi từ mô hình tự đầu tư và vận hành công cụ sang dịch vụ SOC toàn cầu giám sát, ứng phó liên tục 24/7, kể cả ban đêm, cuối tuần và ngày lễ.',
          'Đã bao gồm đầy đủ bản quyền Sophos Endpoint và XDR (hoặc tích hợp trực tiếp với giải pháp Endpoint hãng thứ ba hiện hữu).',
          'Tùy chọn quyền phối hợp theo 3 chế độ: Authorize (chủ động cô lập tức thì), Collaborate (phối hợp duyệt) hoặc Notify (chỉ cảnh báo).'
        ],
        rule: 'Xem mô hình đối chiếu tỷ trọng chi phí (TCO) giữa Sophos MDR và tự xây dựng SOC nội bộ tại mục "Bài toán Đầu tư MDR vs SOC".'
      }
    },
    {
      id: 'so-row-8',
      barColor: '#6D28D9',
      name: 'Guided threat insights từ Sophos X-Ops',
      desc: 'Báo cáo điều hành toàn diện, phân tích mối đe dọa chuyên sâu và khuyến nghị củng cố cấu hình định kỳ từ Sophos X-Ops',
      checks: [0, 0, 0, 1, 1],
      topic: {
        badge: 'Lớp 8 · Tình báo X-Ops',
        title: 'Báo cáo Điều hành & Khuyến nghị Chủ động từ Sophos X-Ops',
        points: [
          'Cung cấp báo cáo tổng hợp tình trạng an ninh mạng định kỳ hàng tháng cho Ban Lãnh đạo và bộ phận IT, kèm phân tích xu hướng tấn công theo ngành.',
          'Đưa ra hướng dẫn khắc phục điểm yếu trọng yếu trước khi kẻ tấn công kịp khai thác.'
        ],
        rule: 'Báo cáo định kỳ giúp Ban Lãnh đạo theo dõi minh bạch hiệu quả vận hành và mức độ cải thiện an ninh mạng theo từng giai đoạn.'
      }
    },
    {
      id: 'so-row-9',
      barColor: '#6D28D9',
      name: 'Critical Incident Response (Ứng phó Sự cố Trọn gói)',
      desc: 'Điều tra nguyên nhân gốc toàn hệ thống không giới hạn giờ & Chuyên gia IR chuyên trách (yêu cầu cài Sophos Endpoint agent)',
      checks: [0, 0, 0, 0, 1],
      topic: {
        badge: 'Lớp 9 · Chỉ có từ MDR Plus ★',
        title: 'Ứng phó Sự cố Nghiêm trọng Không giới hạn Giờ & Chuyên gia IR',
        points: [
          'Giảm thiểu rủi ro phát sinh chi phí đột biến khi phải thuê khẩn cấp dịch vụ ứng phó sự cố (IR) bên ngoài trong các cuộc tấn công quy mô lớn.',
          'Bao gồm điều phối trực tiếp bởi chuyên gia IR chuyên trách và hỗ trợ khôi phục toàn diện.'
        ],
        rule: 'Điều kiện áp dụng: gói MDR Plus yêu cầu triển khai đầy đủ Sophos Endpoint agent trên toàn bộ thiết bị trong phạm vi bảo vệ.'
      }
    },
    {
      id: 'so-row-10',
      barColor: '#6D28D9',
      name: 'Sophos breach protection warranty',
      desc: 'Cam kết chi trả chi phí khắc phục & ứng phó sự cố xâm nhập lên đến 1 Triệu USD cho khách hàng đủ điều kiện',
      checks: [0, 0, 0, 0, 1],
      topic: {
        badge: 'Lớp 10 · Cam kết Bảo hành',
        title: 'Breach Protection Warranty lên đến 1 Triệu USD (Sophos MDR Plus)',
        points: [
          'Cam kết chi trả chi phí khắc phục sự cố xâm nhập lên đến 1 Triệu USD (theo điều khoản áp dụng), thể hiện trách nhiệm đồng hành của Sophos với hiệu quả bảo vệ.',
          'Khác biệt rõ rệt so với các dịch vụ chỉ giám sát và gửi cảnh báo đơn thuần: Sophos MDR Plus chịu trách nhiệm xử lý triệt để và đi kèm cam kết bảo hành.'
        ],
        rule: 'Khuyên dùng MDR Plus cho khối Tài chính – Ngân hàng, Sản xuất 24/7, Y tế và doanh nghiệp có yêu cầu tuân thủ cao.'
      }
    }
  ];

  var runtime = {
    mounted: false,
    containerEl: null,
    snapshot: null,
    callbacks: {},
    state: {
      viewMode: 'detail',
      activePillar: 'firewall',
      secTierIdx: 3,
      focusTopicId: null,
      spotlightId: null
    }
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isRealBrowser() {
    return typeof window !== 'undefined' && typeof window.getComputedStyle === 'function';
  }

  function renderIconSafe(iconKey, size) {
    if (SP && typeof SP.renderIcon === 'function') {
      return SP.renderIcon(iconKey || 'shield', size || 22);
    }
    return '<svg width="' + (size || 22) + '" height="' + (size || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/></svg>';
  }

  function renderCheckSvg() {
    return (
      '<span class="sp-lg-check-mark" aria-label="Có bao gồm">' +
        '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<polyline points="3.5 9.6 7.4 13.4 14.5 5.2"/>' +
        '</svg>' +
      '</span>'
    );
  }

  function resolveFallbackState() {
    if (runtime.snapshot && Array.isArray(runtime.snapshot.products)) {
      return runtime.snapshot;
    }
    var right = Array.isArray(SP.PRODUCTS_RIGHT) ? SP.PRODUCTS_RIGHT : [];
    var left = Array.isArray(SP.PRODUCTS_LEFT) ? SP.PRODUCTS_LEFT : [];
    return {
      products: right.concat(left),
      categories: SP.CATEGORIES || [],
      useCases: SP.USE_CASES || [],
      coreLayers: SP.CORE_LAYERS || [],
      segments: SP.SEGMENTS || [],
      fusionData: SP.FUSION_DATA || null
    };
  }

  function openProduct(productId) {
    if (!productId) return;
    if (runtime.callbacks && typeof runtime.callbacks.onOpenProduct === 'function') {
      runtime.callbacks.onOpenProduct(productId);
      return;
    }
    if (SP.Drawer && typeof SP.Drawer.openProduct === 'function') {
      SP.Drawer.openProduct(productId, resolveFallbackState(), {});
    }
  }

  function findFocusTopic(pillarId, focusTopicId) {
    if (!focusTopicId) return null;
    var i;
    if (pillarId === 'firewall') {
      for (i = 0; i < FW_BUNDLE_ROWS.length; i++) {
        if (FW_BUNDLE_ROWS[i].id === focusTopicId) return FW_BUNDLE_ROWS[i].topic;
      }
      for (i = 0; i < FW_ADDON_ITEMS.length; i++) {
        if (FW_ADDON_ITEMS[i].id === focusTopicId) return FW_ADDON_ITEMS[i].topic;
      }
      for (i = 0; i < FW_SIZING_BANDS.length; i++) {
        if (FW_SIZING_BANDS[i].id === focusTopicId) return FW_SIZING_BANDS[i].topic;
      }
      for (i = 0; i < FW_HA_CARDS.length; i++) {
        if (FW_HA_CARDS[i].id === focusTopicId) return FW_HA_CARDS[i].topic;
      }
    } else if (pillarId === 'secops') {
      for (i = 0; i < SECOPS_STAIRCASE_ROWS.length; i++) {
        if (SECOPS_STAIRCASE_ROWS[i].id === focusTopicId) return SECOPS_STAIRCASE_ROWS[i].topic;
      }
    }
    return null;
  }

  function renderFwCellHtml(cell, col) {
    var tdCls = 'sp-lg-matrix-td ' + (col.colClass || '');
    if (cell.type === 'check') {
      return '<td class="' + tdCls + '">' + renderCheckSvg() + '</td>';
    }
    if (cell.type === 'text') {
      return (
        '<td class="' + tdCls + '">' +
          '<span class="sp-lg-cell-text' + (cell.strong ? ' is-strong' : '') + '">' + escapeHtml(cell.text) + '</span>' +
        '</td>'
      );
    }
    return '<td class="' + tdCls + '"></td>';
  }

  function buildFirewallBoardHtml(state) {
    var i, j;

    var thCols = '';
    for (i = 0; i < FW_PACKAGE_COLS.length; i++) {
      var col = FW_PACKAGE_COLS[i];
      thCols +=
        '<th scope="col" class="sp-lg-matrix-th ' + col.colClass + '">' +
          '<span class="sp-lg-col-title">' + escapeHtml(col.title) + '</span>' +
          '<span class="sp-lg-col-sub">' + escapeHtml(col.sub) + '</span>' +
        '</th>';
    }

    var tbodyRows = '';
    for (i = 0; i < FW_BUNDLE_ROWS.length; i++) {
      var r = FW_BUNDLE_ROWS[i];
      var focused = state.focusTopicId === r.id;
      var cellsHtml = '';
      for (j = 0; j < r.cells.length; j++) {
        cellsHtml += renderFwCellHtml(r.cells[j], FW_PACKAGE_COLS[j] || {});
      }
      tbodyRows +=
        '<tr class="sp-lg-matrix-row' + (focused ? ' is-focused' : '') + '" data-lg-focus="' + escapeHtml(r.id) + '" style="--row-bar:' + escapeHtml(r.barColor) + '" tabindex="0">' +
          '<th scope="row" class="sp-lg-matrix-mod">' +
            '<div class="sp-lg-mod-name">' + escapeHtml(r.name) + '</div>' +
            '<div class="sp-lg-mod-desc">' + escapeHtml(r.desc) + '</div>' +
          '</th>' +
          cellsHtml +
        '</tr>';
    }

    var addonHtml = '';
    for (i = 0; i < FW_ADDON_ITEMS.length; i++) {
      var ad = FW_ADDON_ITEMS[i];
      var adFocused = state.focusTopicId === ad.id;
      addonHtml +=
        '<button type="button" class="sp-lg-fw-addon-pill' + (adFocused ? ' is-focused' : '') + '" data-lg-focus="' + escapeHtml(ad.id) + '">' +
          '<strong>' + escapeHtml(ad.title) + '</strong>' +
          '<span>' + escapeHtml(ad.id === 'fw-addon-email' ? 'Anti-spam, SPX Encryption & DLP' : 'Reverse Proxy & bảo vệ ứng dụng Web (WAF)') + '</span>' +
        '</button>';
    }

    var sizingHtml = '';
    for (i = 0; i < FW_SIZING_BANDS.length; i++) {
      var band = FW_SIZING_BANDS[i];
      var bandFocused = state.focusTopicId === band.id;
      var chipsHtml = '';
      for (j = 0; j < band.models.length; j++) {
        var m = band.models[j];
        chipsHtml +=
          '<div class="sp-lg-model-chip">' +
            '<span class="sp-lg-model-name">' + escapeHtml(m.name) + '</span>' +
            '<span class="sp-lg-model-users">' + escapeHtml(m.users) + '</span>' +
          '</div>';
      }
      sizingHtml +=
        '<button type="button" class="sp-lg-sizing-card' + (bandFocused ? ' is-focused' : '') + '" data-lg-focus="' + escapeHtml(band.id) + '">' +
          '<div class="sp-lg-sizing-head">' +
            '<strong>' + escapeHtml(band.tierTitle) + '</strong>' +
            '<span>' + escapeHtml(band.formFactor) + '</span>' +
          '</div>' +
          '<div class="sp-lg-model-list">' + chipsHtml + '</div>' +
        '</button>';
    }

    var haHtml = '';
    for (i = 0; i < FW_HA_CARDS.length; i++) {
      var ha = FW_HA_CARDS[i];
      var haFocused = state.focusTopicId === ha.id;
      haHtml +=
        '<button type="button" class="sp-lg-ha-card' + (ha.featured ? ' is-featured' : '') + (haFocused ? ' is-focused' : '') + '" data-lg-focus="' + escapeHtml(ha.id) + '">' +
          '<div class="sp-lg-ha-head">' +
            '<strong>' + escapeHtml(ha.title) + '</strong>' +
            '<span class="sp-lg-ha-badge">' + escapeHtml(ha.badge) + '</span>' +
          '</div>' +
          '<div class="sp-lg-ha-formula">' + escapeHtml(ha.formula) + '</div>' +
          '<p>' + escapeHtml(ha.note) + '</p>' +
        '</button>';
    }

    var fwMeta = PILLARS.firewall;
    return (
      '<div class="sp-lg-table-scroll is-clean-secops">' +
        '<table class="sp-lg-bundle-table sp-lg-fw-table">' +
          '<colgroup>' +
            '<col class="sp-lg-col-feat-fw">' +
            '<col class="sp-lg-col-tier-fw">' +
            '<col class="sp-lg-col-tier-fw">' +
            '<col class="sp-lg-col-tier-fw">' +
            '<col class="sp-lg-col-tier-fw">' +
          '</colgroup>' +
          '<thead>' +
            '<tr class="sp-lg-super-row">' +
              '<th scope="col" rowspan="2" class="sp-lg-corner-th is-secops-corner">' +
                '<span class="sp-lg-corner-title">Sophos Firewall XGS</span>' +
                '<span class="sp-lg-corner-sub">Tính License theo Thiết bị Phần cứng + Gói Bảo vệ (không giới hạn User)</span>' +
              '</th>' +
              '<th scope="col" colspan="2" class="sp-lg-super-open"></th>' +
              '<th scope="col" colspan="2" class="sp-lg-super-mdr-wrap"><span class="sp-lg-crown-banner">KHUYÊN DÙNG · KIẾN TRÚC XSTREAM TOÀN DIỆN</span></th>' +
            '</tr>' +
            '<tr>' +
              thCols +
            '</tr>' +
          '</thead>' +
          '<tbody>' + tbodyRows + '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="sp-lg-fw-addons-bar" role="group" aria-label="Gói mua thêm tùy chọn trên Firewall">' +
        '<span class="sp-lg-fw-addons-label">Add-on mua thêm độc lập (khi dùng trên Firewall):</span>' +
        '<div class="sp-lg-fw-addons-list">' + addonHtml + '</div>' +
      '</div>' +
      '<div class="sp-lg-fw-ref-block">' +
        '<div class="sp-lg-ref-head">' +
          '<h4>Bảng tham chiếu chọn Model XGS theo số lượng User</h4>' +
          '<span>Mốc đầu: bật đủ Xstream · Mốc sau: Standard (nâng thêm 1 bậc nếu dùng kèm Email/WAF)</span>' +
        '</div>' +
        '<div class="sp-lg-sizing-grid">' + sizingHtml + '</div>' +
      '</div>' +
      '<div class="sp-lg-fw-ref-block">' +
        '<div class="sp-lg-ref-head">' +
          '<h4>Quy tắc Cụm Dự phòng HA &amp; Chu kỳ thuê bao 12 / 24 / 36 tháng</h4>' +
        '</div>' +
        '<div class="sp-lg-ha-grid">' + haHtml + '</div>' +
      '</div>' +
      '<div class="sp-lg-secops-foot">' +
        '<span class="sp-lg-secops-note">Chọn từng mô-đun hoặc khối tham chiếu để xem chi tiết phạm vi và quy tắc cấp phép tại bảng thông tin bên dưới.</span>' +
        '<div class="sp-lg-stage-links">' +
          '<button type="button" class="sp-btn sp-btn-sm sp-lg-stage-btn-ghost" data-lg-action="jump-compare" data-lg-target="' + escapeHtml(fwMeta.compareTarget) + '">' + escapeHtml(fwMeta.compareLabel) + '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function buildSecOpsTopbarHtml(activeTier) {
    return (
      '<div class="sp-lg-sec-topbar">' +
        '<div class="sp-lg-sec-title-group">' +
          '<h3 class="sp-lg-sec-title">Security Operations</h3>' +
          '<span class="sp-lg-sec-rule">Tính License theo số lượng User và Server · Chọn 1 cấp độ duy nhất (' + escapeHtml(activeTier.shortTitle) + ')</span>' +
        '</div>' +
        '<div class="sp-lg-sec-controls">' +
          '<span class="sp-lg-sec-formula-badge" style="--tier-accent:' + escapeHtml(activeTier.accent) + '">User (1:5) + Server (1:1)</span>' +
          '<button type="button" class="sp-btn sp-btn-sm sp-lg-stage-btn-ghost" data-lg-sec-step="-1">◀ Hạ bậc</button>' +
          '<button type="button" class="sp-btn sp-btn-sm sp-lg-stage-btn-ghost" data-lg-sec-step="1">Nâng bậc ▶</button>' +
        '</div>' +
      '</div>'
    );
  }

  var ORBIT_VIEW_SIZE = 444;
  var ORBIT_CENTER = 222;
  var ORBIT_CORE_R = 50;
  var ORBIT_RADII = [86, 119, 152, 185, 218];
  var ORBIT_LABEL_Y = [162, 125, 91, 58, 26];

  function buildSecOpsOrbitHtml(state, activeIdx) {
    var i, j;
    var activeTier = SECOPS_TIERS[activeIdx] || SECOPS_TIERS[3];
    var ringsSvg = '';

    // Draw outer -> inner so inner circles stay on top for accurate clicks
    for (i = SECOPS_TIERS.length - 1; i >= 0; i--) {
      var t = SECOPS_TIERS[i];
      var r = ORBIT_RADII[i];
      var cur = i === activeIdx;
      var lit = i <= activeIdx;
      var ringCls = 'sp-lg-orbit-ring' + (cur ? ' is-current' : (lit ? ' is-lit' : ' is-locked'));
      var labelY = ORBIT_LABEL_Y[i];
      ringsSvg +=
        '<g class="' + ringCls + '" data-lg-sec-tier="' + i + '" style="--ring-accent:' + escapeHtml(t.accent) + '" role="button" tabindex="0" aria-label="' + escapeHtml(t.name) + '">' +
          '<circle cx="' + ORBIT_CENTER + '" cy="' + ORBIT_CENTER + '" r="' + r + '" stroke="' + escapeHtml(t.accent) + '"></circle>' +
          '<text x="' + ORBIT_CENTER + '" y="' + labelY + '" text-anchor="middle">' + escapeHtml(t.num + ' · ' + t.shortTitle) + '</text>' +
        '</g>';
    }

    var pillsHtml = '';
    for (i = 0; i < SECOPS_TIERS.length; i++) {
      var pt = SECOPS_TIERS[i];
      var pCur = i === activeIdx;
      var pLit = i <= activeIdx;
      pillsHtml +=
        '<button type="button" class="sp-lg-orbit-pill' + (pCur ? ' is-current' : (pLit ? ' is-lit' : '')) + '" ' +
        'data-lg-sec-tier="' + i + '" style="--tier-accent:' + escapeHtml(pt.accent) + '" aria-pressed="' + (pCur ? 'true' : 'false') + '">' +
          '<span>' + escapeHtml(pt.num) + '</span>' +
          '<strong>' + escapeHtml(pt.name) + '</strong>' +
        '</button>';
    }

    var capsGridHtml = '';
    for (i = 0; i < SECOPS_TIERS.length; i++) {
      var tier = SECOPS_TIERS[i];
      var unlocked = i <= activeIdx;
      for (j = 0; j < tier.layers.length; j++) {
        var cap = tier.layers[j];
        var capFocused = state.focusTopicId === cap.focusId;
        capsGridHtml +=
          '<button type="button" class="sp-lg-orbit-cap' + (unlocked ? ' is-unlocked' : ' is-locked') + (capFocused ? ' is-focused' : '') + '" ' +
          'data-lg-focus="' + escapeHtml(cap.focusId) + '" style="--tier-accent:' + escapeHtml(tier.accent) + '">' +
            '<span class="sp-lg-orbit-cap-badge">' + (unlocked ? '✓' : escapeHtml(tier.num)) + '</span>' +
            '<span class="sp-lg-orbit-cap-copy">' +
              '<strong>' + escapeHtml(cap.title) + '</strong>' +
              '<span>' + escapeHtml(cap.sub) + '</span>' +
            '</span>' +
          '</button>';
      }
    }

    return (
      '<div class="sp-lg-orbit-layout">' +
        '<div class="sp-lg-orbit-visual">' +
          '<svg class="sp-lg-orbit-svg" viewBox="0 0 ' + ORBIT_VIEW_SIZE + ' ' + ORBIT_VIEW_SIZE + '" role="img" aria-label="Sơ đồ 5 lớp bảo vệ đồng tâm cho User và Server">' +
            ringsSvg +
            '<circle class="sp-lg-orbit-core-ring" cx="' + ORBIT_CENTER + '" cy="' + ORBIT_CENTER + '" r="' + ORBIT_CORE_R + '" style="stroke:' + escapeHtml(activeTier.accent) + '"></circle>' +
            '<text class="sp-lg-orbit-core-title" x="' + ORBIT_CENTER + '" y="' + ORBIT_CENTER + '" dy="0.35em" text-anchor="middle">USER + SERVER</text>' +
          '</svg>' +
          '<div class="sp-lg-orbit-legend">Chọn từng lớp cấp độ để xem phạm vi bảo vệ mở rộng từ thiết bị đầu cuối đến dịch vụ SOC 24/7</div>' +
        '</div>' +
        '<div class="sp-lg-orbit-panel">' +
          '<div class="sp-lg-orbit-group-strip">' +
            '<span class="sp-lg-orbit-grp-self">TỰ VẬN HÀNH · SOPHOS FUSION (01–03)</span>' +
            '<span class="sp-lg-orbit-grp-mdr">AGENTIC SOC · 24/7 MANAGED SERVICE (04–05)</span>' +
          '</div>' +
          '<div class="sp-lg-orbit-tier-bar" role="group" aria-label="Chọn 1 trong 5 cấp độ Security Operations">' + pillsHtml + '</div>' +
          '<div class="sp-lg-orbit-summary" style="--tier-accent:' + escapeHtml(activeTier.accent) + '">' +
            '<div class="sp-lg-orbit-sum-head">' +
              '<strong>' + escapeHtml(activeTier.name) + '</strong>' +
              (activeTier.modeGroup === 'mdr'
                ? '<span class="sp-lg-orbit-agentic">AGENTIC SOC · 24/7 MANAGED SERVICE</span>'
                : '<span class="sp-lg-orbit-self">Tự vận hành trên Sophos Fusion</span>') +
            '</div>' +
            '<p>' + escapeHtml(activeTier.pitch) + '</p>' +
          '</div>' +
          '<div class="sp-lg-orbit-caps-grid">' + capsGridHtml + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function buildSecOpsBoardHtml(state) {
    var activeIdx = Number(state.secTierIdx);
    if (isNaN(activeIdx) || activeIdx < 0 || activeIdx >= SECOPS_TIERS.length) {
      activeIdx = 3;
    }
    var activeTier = SECOPS_TIERS[activeIdx] || SECOPS_TIERS[3];
    var secMeta = PILLARS.secops;
    return (
      buildSecOpsTopbarHtml(activeTier) +
      buildSecOpsOrbitHtml(state, activeIdx) +
      '<div class="sp-lg-secops-foot">' +
        '<span class="sp-lg-secops-note">Tính riêng theo số lượng <strong>User</strong> và số lượng <strong>Server</strong> (12 / 24 / 36 tháng) — chọn 1 cấp độ duy nhất, bậc cao đã gồm trọn bậc thấp.</span>' +
        '<div class="sp-lg-stage-links">' +
          '<button type="button" class="sp-btn sp-btn-sm sp-lg-stage-btn-ghost" data-lg-action="jump-compare" data-lg-target="' + escapeHtml(secMeta.compareTarget) + '">' + escapeHtml(secMeta.compareLabel) + '</button>' +
          '<button type="button" class="sp-btn sp-btn-sm sp-lg-stage-btn-ghost" data-lg-action="jump-compare" data-lg-target="' + escapeHtml(secMeta.compareSecondaryTarget) + '">' + escapeHtml(secMeta.compareSecondaryLabel) + '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function buildStageBodyHtml(state) {
    if (state.activePillar === 'secops') return buildSecOpsBoardHtml(state);
    return buildFirewallBoardHtml(state);
  }

  function buildInspectorHtml(state, active) {
    var focusedTopic = findFocusTopic(state.activePillar, state.focusTopicId);
    var headTitle = focusedTopic ? focusedTopic.title : ('Tóm tắt cấp phép · ' + active.stepNum + ' — ' + active.title);
    var headBadge = focusedTopic ? focusedTopic.badge : active.badge;
    var points = focusedTopic ? focusedTopic.points : active.talkPoints;
    var ruleText = focusedTopic ? focusedTopic.rule : active.ruleNote;

    var talkHtml = '<ol class="sp-lg-talk-list">';
    for (var i = 0; i < points.length; i++) {
      talkHtml += '<li><span class="sp-lg-talk-num">' + (i + 1) + '</span><span>' + escapeHtml(points[i]) + '</span></li>';
    }
    talkHtml += '</ol>';

    var secondaryBtn = active.compareSecondaryTarget
      ? '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lg-action="jump-compare" data-lg-target="' + escapeHtml(active.compareSecondaryTarget) + '">' + escapeHtml(active.compareSecondaryLabel) + '</button>'
      : '';

    return (
      '<aside class="sp-lg-inspector" aria-label="Chi tiết quy tắc cấp phép">' +
        '<div class="sp-lg-inspector-main">' +
          '<div class="sp-lg-inspector-head">' +
            '<div class="sp-lg-inspector-title-wrap">' +
              '<span class="sp-lg-kicker">' + escapeHtml(headBadge) + '</span>' +
              '<h3>' + escapeHtml(headTitle) + '</h3>' +
            '</div>' +
            (focusedTopic
              ? '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lg-action="clear-focus">← Tổng quan</button>'
              : '') +
          '</div>' +
          talkHtml +
          '<div class="sp-lg-inspector-rule"><strong>Nguyên tắc áp dụng: </strong>' + escapeHtml(ruleText) + '</div>' +
        '</div>' +
        '<div class="sp-lg-inspector-actions">' +
          '<button type="button" class="sp-btn sp-btn-sm sp-btn-primary" data-lg-action="open-product" data-lg-prod="' + escapeHtml(active.productId) + '">Xem chi tiết giải pháp</button>' +
          '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lg-action="jump-compare" data-lg-target="' + escapeHtml(active.compareTarget) + '">' + escapeHtml(active.compareLabel) + '</button>' +
          secondaryBtn +
          '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lg-action="open-bom">Chuyển sang Tư vấn &amp; BOM (Tab 6) →</button>' +
        '</div>' +
      '</aside>'
    );
  }

  function buildSpotlightHtml(state) {
    if (!state.spotlightId || state.viewMode !== 'presentation') return '';
    var p = PILLARS[state.spotlightId];
    if (!p) return '';
    var idx = PILLAR_ORDER.indexOf(p.id);
    var talkHtml = '<ol class="sp-lg-talk-list is-vertical">';
    for (var i = 0; i < p.talkPoints.length; i++) {
      talkHtml += '<li><span class="sp-lg-talk-num">' + (i + 1) + '</span><span>' + escapeHtml(p.talkPoints[i]) + '</span></li>';
    }
    talkHtml += '</ol>';

    return (
      '<div class="sp-lg-spotlight-backdrop" data-lg-action="backdrop-close">' +
        '<div class="sp-lg-spotlight-modal" role="dialog" aria-modal="true" aria-label="' + escapeHtml(p.title) + '">' +
          '<div class="sp-lg-spotlight-accent" style="background:' + escapeHtml(p.accent) + '"></div>' +
          '<div class="sp-lg-spotlight-body">' +
            '<div class="sp-lg-spotlight-head">' +
              '<span class="sp-lg-spotlight-progress">Nhóm ' + (idx + 1) + ' / ' + PILLAR_ORDER.length + ' · ' + escapeHtml(p.badge) + '</span>' +
              '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lg-action="close-spotlight" aria-label="Đóng Spotlight">✕ Đóng (Esc)</button>' +
            '</div>' +
            '<h3 class="sp-lg-spotlight-title">' + escapeHtml(p.title) + '</h3>' +
            '<div class="sp-lg-spotlight-formula">' + escapeHtml(p.formulaText) + '</div>' +
            talkHtml +
            '<div class="sp-lg-inspector-rule"><strong>Nguyên tắc cấp phép: </strong>' + escapeHtml(p.spotlightRule || p.ruleNote) + '</div>' +
          '</div>' +
          '<div class="sp-lg-spotlight-footer">' +
            '<div class="sp-lg-spotlight-nav">' +
              '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lg-action="spot-prev">← Trước</button>' +
              '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lg-action="spot-next">Tiếp →</button>' +
            '</div>' +
            '<button type="button" class="sp-btn sp-btn-sm sp-btn-primary" data-lg-action="open-bom">Chuyển sang Tư vấn &amp; BOM (Tab 6) →</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function buildWorkspaceHtml(state) {
    var active = PILLARS[state.activePillar] || PILLARS.firewall;
    var isPres = state.viewMode === 'presentation';
    var i;

    var pillarsHtml = '';
    for (i = 0; i < PILLAR_ORDER.length; i++) {
      var pid = PILLAR_ORDER[i];
      var p = PILLARS[pid];
      var act = state.activePillar === pid;
      pillarsHtml +=
        '<button type="button" class="sp-lg-pillar-card' + (act ? ' is-active' : '') + '" ' +
        'data-lg-pillar="' + escapeHtml(p.id) + '" aria-pressed="' + (act ? 'true' : 'false') + '" ' +
        'style="--lg-accent:' + escapeHtml(p.accent) + '">' +
          '<span class="sp-lg-pillar-icon">' + renderIconSafe(p.iconKey, 23) + '</span>' +
          '<span class="sp-lg-pillar-meta">' +
            '<span class="sp-lg-pillar-badge">' + escapeHtml(p.stepNum + ' · ' + p.badge) + '</span>' +
            '<strong class="sp-lg-pillar-title">' + escapeHtml(p.title) + '</strong>' +
            '<span class="sp-lg-pillar-metric">' + escapeHtml(p.metricShort) + '</span>' +
          '</span>' +
        '</button>';
    }

    return (
      '<div class="sp-lg-workspace' + (isPres ? ' is-presentation-view' : '') + '">' +
        '<div class="sp-lg-topbar">' +
          '<div class="sp-lg-topbar-copy">' +
            '<span class="sp-lg-kicker">SOPHOS LICENSING 2026</span>' +
            '<h2 class="sp-lg-heading">Cấu trúc Cấp phép: Firewall XGS &amp; Security Operations</h2>' +
          '</div>' +
          '<div class="sp-lg-topbar-actions">' +
            '<div class="sp-lg-view-switch" role="tablist" aria-label="Chế độ xem Licensing">' +
              '<button type="button" class="sp-lg-view-btn' + (!isPres ? ' is-active' : '') + '" data-lg-view="detail" aria-pressed="' + (!isPres ? 'true' : 'false') + '">Chi tiết</button>' +
              '<button type="button" class="sp-lg-view-btn' + (isPres ? ' is-active' : '') + '" data-lg-view="presentation" aria-pressed="' + (isPres ? 'true' : 'false') + '">Thuyết trình</button>' +
            '</div>' +
            (isPres
              ? '<button type="button" class="sp-btn sp-btn-sm sp-btn-ghost" data-lg-action="open-spotlight">Spotlight (←/→)</button>'
              : '') +
            '<button type="button" class="sp-btn sp-btn-sm sp-btn-primary" data-lg-action="open-bom">Chuyển sang Tư vấn &amp; BOM (Tab 6) →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sp-lg-split">' +
          '<div class="sp-lg-stage">' +
            '<div class="sp-lg-pillar-grid" role="tablist" aria-label="Chọn nhóm giải pháp cấp phép">' + pillarsHtml + '</div>' +
            '<section class="sp-lg-formula-stage" style="--lg-accent:' + escapeHtml(active.accent) + '" aria-label="Bảng cấu trúc cấp phép ' + escapeHtml(active.title) + '">' +
              buildStageBodyHtml(state) +
            '</section>' +
          '</div>' +
          (isPres ? '' : buildInspectorHtml(state, active)) +
        '</div>' +
        buildSpotlightHtml(state) +
      '</div>'
    );
  }

  function attachClickOnce(el, handler) {
    if (!el || typeof el.addEventListener !== 'function') return;
    if (el.__spLgBound) return;
    el.__spLgBound = true;
    el.addEventListener('click', function (ev) {
      handler(el, ev);
    });
  }

  function attachKeyActivateOnce(el, handler) {
    if (!el || typeof el.addEventListener !== 'function') return;
    if (el.__spLgKeyBound) return;
    el.__spLgKeyBound = true;
    el.addEventListener('keydown', function (ev) {
      if (!ev) return;
      if (ev.key === 'Enter' || ev.key === ' ') {
        if (typeof ev.preventDefault === 'function') ev.preventDefault();
        handler(el, ev);
      }
    });
  }

  function bindAttrClick(root, attrName, handler, withKeyActivate) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    var list = root.querySelectorAll('[' + attrName + ']');
    var seen = {};
    for (var i = 0; i < list.length; i++) {
      attachClickOnce(list[i], handler);
      if (withKeyActivate) attachKeyActivateOnce(list[i], handler);
      if (!isRealBrowser()) {
        var val = list[i].getAttribute(attrName);
        if (val != null && !seen[val]) {
          seen[val] = true;
          var exact = root.querySelectorAll('[' + attrName + '="' + val + '"]');
          for (var j = 0; j < exact.length; j++) {
            attachClickOnce(exact[j], handler);
            if (withKeyActivate) attachKeyActivateOnce(exact[j], handler);
          }
        }
      }
    }
  }

  function bindOrbitSvgFallback(root) {
    if (!isRealBrowser() || !root || typeof root.querySelector !== 'function') return;
    var svgEl = root.querySelector('.sp-lg-orbit-svg');
    if (!svgEl || svgEl.__spLgOrbitBound) return;
    svgEl.__spLgOrbitBound = true;

    svgEl.addEventListener('mousedown', function (ev) {
      // Prevent rectangular focus outlines or accidental text selection on SVG rings
      if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
    });

    svgEl.addEventListener('click', function (ev) {
      if (!ev || ev.target !== svgEl || typeof svgEl.getBoundingClientRect !== 'function') return;
      var rect = svgEl.getBoundingClientRect();
      if (!rect || !rect.width || !rect.height) return;
      var vx = ((ev.clientX - rect.left) / rect.width) * ORBIT_VIEW_SIZE;
      var vy = ((ev.clientY - rect.top) / rect.height) * ORBIT_VIEW_SIZE;
      var dist = Math.hypot(vx - ORBIT_CENTER, vy - ORBIT_CENTER);
      if (dist <= ORBIT_CORE_R || dist > ORBIT_RADII[ORBIT_RADII.length - 1] + 4) return;
      for (var k = 0; k < ORBIT_RADII.length; k++) {
        if (dist <= ORBIT_RADII[k]) {
          if (runtime.state.secTierIdx !== k) {
            runtime.state.secTierIdx = k;
            rerender();
          }
          break;
        }
      }
    });
  }

  function rerender() {
    if (!runtime.containerEl) return;
    runtime.containerEl.innerHTML = buildWorkspaceHtml(runtime.state);
    bindEvents(runtime.containerEl);
  }

  function bindEvents(root) {
    bindAttrClick(root, 'data-lg-pillar', function (el) {
      var pid = el.getAttribute('data-lg-pillar');
      if (!PILLARS[pid]) return;
      runtime.state.activePillar = pid;
      runtime.state.focusTopicId = null;
      if (runtime.state.viewMode === 'presentation' && runtime.state.spotlightId) {
        runtime.state.spotlightId = pid;
      }
      rerender();
    });

    bindAttrClick(root, 'data-lg-view', function (el) {
      var nextMode = el.getAttribute('data-lg-view') === 'presentation' ? 'presentation' : 'detail';
      if (runtime.callbacks && typeof runtime.callbacks.onChangeViewMode === 'function') {
        runtime.callbacks.onChangeViewMode(nextMode);
      } else {
        setViewMode(nextMode);
      }
    });

    bindAttrClick(root, 'data-lg-sec-tier', function (el) {
      var idx = Number(el.getAttribute('data-lg-sec-tier'));
      if (!isNaN(idx) && idx >= 0 && idx < SECOPS_TIERS.length) {
        runtime.state.secTierIdx = idx;
        rerender();
      }
    }, true);

    bindAttrClick(root, 'data-lg-sec-step', function (el) {
      var delta = Number(el.getAttribute('data-lg-sec-step')) || 0;
      var cur = Number(runtime.state.secTierIdx);
      if (isNaN(cur)) cur = 3;
      var next = Math.max(0, Math.min(SECOPS_TIERS.length - 1, cur + delta));
      if (next !== cur) {
        runtime.state.secTierIdx = next;
        rerender();
      }
    });

    bindAttrClick(root, 'data-lg-focus', function (el) {
      var topicId = el.getAttribute('data-lg-focus');
      if (!topicId) return;
      runtime.state.focusTopicId = runtime.state.focusTopicId === topicId ? null : topicId;
      rerender();
    }, true);

    bindOrbitSvgFallback(root);

    bindAttrClick(root, 'data-lg-action', function (el, ev) {
      var action = el.getAttribute('data-lg-action');
      if (action === 'backdrop-close') {
        if (!ev || ev.target === el) {
          closeSpotlight();
        }
        return;
      }
      if (action === 'clear-focus') {
        runtime.state.focusTopicId = null;
        rerender();
      } else if (action === 'open-spotlight') {
        openSpotlight(runtime.state.activePillar);
      } else if (action === 'close-spotlight') {
        closeSpotlight();
      } else if (action === 'spot-prev') {
        stepSpotlight(-1);
      } else if (action === 'spot-next') {
        stepSpotlight(1);
      } else if (action === 'open-product') {
        openProduct(el.getAttribute('data-lg-prod'));
      } else if (action === 'jump-compare') {
        var tgt = el.getAttribute('data-lg-target') || 'matrix';
        if (runtime.callbacks && typeof runtime.callbacks.onOpenCompare === 'function') {
          runtime.callbacks.onOpenCompare(tgt);
        }
      } else if (action === 'open-bom') {
        if (runtime.callbacks && typeof runtime.callbacks.onOpenBom === 'function') {
          runtime.callbacks.onOpenBom();
        }
      }
    });
  }

  function setViewMode(mode) {
    runtime.state.viewMode = mode === 'presentation' ? 'presentation' : 'detail';
    if (runtime.state.viewMode !== 'presentation') {
      runtime.state.spotlightId = null;
    }
    if (runtime.mounted) rerender();
  }

  function openSpotlight(pillarId) {
    runtime.state.viewMode = 'presentation';
    runtime.state.spotlightId = PILLARS[pillarId] ? pillarId : runtime.state.activePillar;
    if (runtime.mounted) rerender();
  }

  function closeSpotlight() {
    if (!runtime.state.spotlightId) return;
    runtime.state.spotlightId = null;
    if (runtime.mounted) rerender();
  }

  function stepSpotlight(delta) {
    var cur = PILLAR_ORDER.indexOf(runtime.state.spotlightId || runtime.state.activePillar);
    var idx = cur === -1 ? 0 : (cur + (delta || 1) + PILLAR_ORDER.length) % PILLAR_ORDER.length;
    var nextId = PILLAR_ORDER[idx];
    runtime.state.activePillar = nextId;
    runtime.state.focusTopicId = null;
    runtime.state.spotlightId = nextId;
    if (runtime.mounted) rerender();
    return true;
  }

  function isSpotlightOpen() {
    return Boolean(runtime.state.spotlightId && runtime.state.viewMode === 'presentation');
  }

  function setFocus(pillar, tierIdx) {
    if (pillar === 'firewall' || pillar === 'secops') {
      runtime.state.activePillar = pillar;
    }
    if (typeof tierIdx === 'number' && !isNaN(tierIdx)) {
      var clamped = Math.max(0, Math.min(SECOPS_TIERS.length - 1, Math.floor(tierIdx)));
      runtime.state.secTierIdx = clamped;
    }
    runtime.state.focusTopicId = null;
    runtime.state.spotlightId = null;
    if (runtime.mounted) rerender();
  }

  function render(containerEl, snapshot, callbacks) {
    if (!containerEl) return;
    runtime.mounted = true;
    runtime.containerEl = containerEl;
    runtime.snapshot = snapshot || null;
    runtime.callbacks = callbacks || {};
    if (snapshot && snapshot.licensingViewMode) {
      runtime.state.viewMode = snapshot.licensingViewMode === 'presentation' ? 'presentation' : 'detail';
    }
    rerender();
  }

  function unmount() {
    runtime.mounted = false;
    runtime.containerEl = null;
    runtime.callbacks = {};
    runtime.state.spotlightId = null;
  }

  function getState() {
    return {
      mounted: runtime.mounted,
      viewMode: runtime.state.viewMode,
      activePillar: runtime.state.activePillar,
      secTierIdx: runtime.state.secTierIdx,
      focusTopicId: runtime.state.focusTopicId,
      spotlightId: runtime.state.spotlightId
    };
  }

  SP.LicenseGuide = {
    PILLARS: PILLARS,
    PILLAR_ORDER: PILLAR_ORDER,
    render: render,
    unmount: unmount,
    setFocus: setFocus,
    setViewMode: setViewMode,
    openSpotlight: openSpotlight,
    closeSpotlight: closeSpotlight,
    stepSpotlight: stepSpotlight,
    isSpotlightOpen: isSpotlightOpen,
    getState: getState
  };
})(window.SP);
