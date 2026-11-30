window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — 8 giải pháp nửa bên phải Vòng tròn Sophos Fusion (wheelOrder 0..7, theo chiều kim đồng hồ từ 12:00)
 */

window.SP.PRODUCTS_RIGHT = [
  {
    id: "sophos-endpoint",
    wheelOrder: 0,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "ENDPOINT",
    fullName: "Sophos Endpoint",
    poweredBy: "",
    iconKey: "endpoint",
    category: "endpoint",
    productType: "Nền tảng bảo vệ thiết bị đầu cuối (Endpoint Protection Platform — EPP)",
    deploymentModels: [
      "Quản trị đám mây qua Sophos Fusion",
      "Hỗ trợ Windows, macOS, Linux & Windows/Linux Server",
      "Triển khai gọn nhẹ, cập nhật chính sách tập trung từ đám mây"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["anti-ransomware", "hybrid-work", "compliance"],
    requiresBefore: [],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "Bậc 01 · EPP",
      coreSectionLabel: "Nền tảng EPP cốt lõi",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      tierLadder: [
        { label: "Endpoint", productId: "sophos-endpoint", fusionId: "ctrl-endpoint", state: "current" },
        { label: "EDR", productId: "sophos-edr", fusionId: "secops-edr", state: "next" },
        { label: "XDR", productId: "sophos-xdr", fusionId: "secops-xdr", state: "next" },
        { label: "MDR 24/7", productId: "sophos-mdr", fusionId: "srv-mdr", state: "next" }
      ],
      coreChips: [
        "Deep Learning AI",
        "Exploit Prevention",
        "Web & App Control",
        "Device Control / DLP",
        "WipeGuard"
      ],
      standoutTiles: [
        { icon: "rollback", title: "CryptoGuard", sub: "Chặn mã hóa & khôi phục tệp" },
        { icon: "shield", title: "Adaptive Attack Protection", sub: "Tự siết phòng thủ khi bị tấn công" },
        { icon: "heartbeat", title: "Security Heartbeat™", sub: "Đồng bộ Firewall, tự động cô lập" },
        { icon: "cloud", title: "Chung 1 Agent duy nhất", sub: "Nâng lên EDR/XDR không cài lại" }
      ],
      problemSolved: "Ngăn mã hóa ransomware, mã độc fileless và khai thác lỗ hổng ngay trên máy trạm và máy chủ.",
      bestFor: "Mọi doanh nghiệp cần thay thế diệt virus truyền thống bằng lớp phòng thủ chống ransomware chuẩn.",
      pricingSummary: "Theo User & Server · Thuê bao 1–3 năm · Windows, macOS, Linux.",
      keyHighlights: [
        "CryptoGuard chặn hành vi mã hóa trái phép và tự động khôi phục tệp bị ảnh hưởng.",
        "Deep Learning AI & Exploit Prevention chặn mã độc chưa biết và tấn công lỗ hổng trình duyệt/Office.",
        "Adaptive Attack Protection tự động siết phòng thủ khi phát hiện kẻ tấn công thao tác trực tiếp."
      ],
      quickLinks: {
        licensing: { pillar: "secops", tierIdx: 0, label: "Bậc Endpoint (Tab 3)" },
        compare: { subView: "matrix", label: "So sánh gói (Tab 4)" },
        bom: { label: "Lập BOM (Tab 6)" }
      }
    },
    productUseCases: [
      {
        title: "Ngăn mã hóa tệp & khôi phục dữ liệu tự động (CryptoGuard)",
        scenario:
          "Phát hiện hành vi mã hóa tệp trái phép trên máy trạm/máy chủ và tự động khôi phục các tệp vừa bị tác động về trạng thái sạch."
      },
      {
        title: "Chặn khai thác lỗ hổng ứng dụng phổ biến (Exploit Prevention)",
        scenario:
          "Ngăn chặn các kỹ thuật tấn công lợi dụng lỗ hổng trên trình duyệt, bộ ứng dụng văn phòng, Java hoặc PDF trước khi mã độc kịp tải xuống."
      },
      {
        title: "Kiểm soát thiết bị ngoại vi, ứng dụng & web tại máy trạm",
        scenario:
          "Áp dụng chính sách cho phép/chặn cổng USB, phần mềm không được duyệt và lọc truy cập web độc hại ngay trên thiết bị người dùng."
      },
      {
        title: "Tự động siết chặt phòng thủ khi bị tấn công trực tiếp",
        scenario:
          "Kích hoạt Adaptive Attack Protection để tạm thời nâng mức bảo vệ khi phát hiện kẻ tấn công điều khiển trực tiếp (hands-on-keyboard) trên thiết bị."
      }
    ],
    shortSummary:
      "Giải pháp bảo vệ máy trạm và máy chủ phát hiện và ngăn chặn ransomware, mã độc fileless và các kỹ thuật khai thác lỗ hổng phổ biến.",
    positioning: {
      headline: "Lớp phòng thủ trọng tâm tại thiết bị người dùng và máy chủ doanh nghiệp",
      whereItFits:
        "Đóng vai trò Control Point nền tảng trong kiến trúc Sophos Fusion, cung cấp tín hiệu Security Heartbeat™ và dữ liệu hành vi đầu vào cho các lớp khác.",
      idealCustomer:
        "Doanh nghiệp từ SMB đến Enterprise cần nâng cấp từ phần mềm diệt virus truyền thống lên nền tảng chống ransomware, mã độc fileless và bảo vệ nhân sự làm việc linh hoạt."
    },
    strengths: [
      "Công nghệ CryptoGuard phát hiện hành vi mã hóa trái phép theo thời gian thực và tự động khôi phục (rollback) các tệp bị ảnh hưởng.",
      "Deep Learning AI nhận diện mã độc mới và biến thể chưa biết mà không phụ thuộc hoàn toàn vào cơ sở dữ liệu chữ ký truyền thống.",
      "Adaptive Attack Protection tự động kích hoạt chế độ phòng thủ siết chặt khi phát hiện dấu hiệu kẻ tấn công điều khiển trực tiếp (hands-on-keyboard) trên thiết bị.",
      "Ngăn chặn tấn công khai thác lỗ hổng (Exploit Prevention) và bảo vệ vùng khởi động hệ thống với WipeGuard.",
      "Tính năng Account Health Check rà soát cấu hình sai lệch, phát hiện tính năng bảo mật bị tắt hoặc chính sách chưa tối ưu."
    ],
    synchronizedWith: [],
    syncStory:
      "Khi một máy trạm xuất hiện tiến trình đáng ngờ hoặc dấu hiệu ransomware, Sophos Endpoint tự động chuyển sang trạng thái Security Heartbeat™ Đỏ. Sophos Firewall dựa vào tín hiệu này để hạn chế lưu lượng ra ngoài của máy đó nhằm ngăn lây lan sang máy chủ nội bộ, đồng thời gửi telemetry lên Unified Context Lake cho EDR/MDR điều tra kịp thời.",
    licensing: {
      model: "Độc lập (Standalone)",
      packages: [
        "Sophos Endpoint – User / Server (máy trạm Windows, macOS, Linux & máy chủ)",
        "Sophos Endpoint 100 (tối đa 100 User và 10 Server)",
        "Bundle: Sophos Endpoint Plus Workspace Protection"
      ],
      prerequisites:
        "Không yêu cầu gói Sophos khác; là nền tảng nâng cấp lên EDR, XDR hoặc MDR.",
      metric:
        "Theo User và Server riêng biệt (thuê bao 1–3 năm hoặc MSP Flex hằng tháng)."
    }
  },
  {
    id: "sophos-firewall",
    wheelOrder: 1,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "FIREWALL",
    fullName: "Sophos Firewall",
    poweredBy: "",
    iconKey: "firewall",
    category: "network",
    productType: "Tường lửa thế hệ mới (NGFW — XGS Series Appliance / Virtual / Cloud)",
    deploymentModels: [
      "Thiết bị phần cứng XGS Series (Desktop Gen 2, 1U Distributed Edge gồm dòng xx80 25GE/NVMe & 2U Enterprise)",
      "Máy ảo VMware, Hyper-V, KVM & Public Cloud (AWS, Azure, GCP)",
      "Quản trị tập trung trên Sophos Fusion với Zero-Touch SD-WAN"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["anti-ransomware", "hybrid-work", "compliance"],
    requiresBefore: [],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "NGFW · XGS / VM / Cloud",
      coreSectionLabel: "Nền tảng NGFW cốt lõi & mở rộng",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      coreChips: [
        "Network Protection",
        "Web & App Control",
        "Next-Gen IPS",
        "Zero-Day Sandbox",
        "TLS 1.3 DPI"
      ],
      addonChips: [
        "+ WAF",
        "+ Email Protection"
      ],
      standoutTiles: [
        { icon: "ndr", title: "NDR Essentials", sub: "2 AI phân tích lưu lượng mã hóa" },
        { icon: "cloud", title: "Cloud & SD-WAN", sub: "Quản trị tập trung đa chi nhánh" },
        { icon: "shield", title: "Secure by Design", sub: "Tự vá hotfix không gián đoạn" },
        { icon: "heartbeat", title: "Security Heartbeat™", sub: "Tự động cô lập máy nhiễm mã độc" },
        { icon: "cpu", title: "Kiến trúc Xstream", sub: "Dual-Processor tăng tốc TLS 1.3" },
        { icon: "browser", title: "WAF & Email Protection", sub: "Bảo vệ ứng dụng Web & Email" }
      ],
      problemSolved: "Tường lửa thế hệ mới đáp ứng đủ chuẩn bảo vệ biên mạng và tích hợp sẵn năng lực phát hiện, quản trị đa chi nhánh của Sophos.",
      bestFor: "Trụ sở chính, hệ thống nhiều chi nhánh hoặc nhà máy cần tường lửa hiệu năng cao và SD-WAN tập trung.",
      pricingSummary: "Phần cứng XGS (19 model) / VM / Cloud · Gói Standard, Xstream ★, Xstream Plus.",
      keyHighlights: [
        "NDR Essentials tích hợp sẵn 2 AI engine phát hiện C2 trong lưu lượng mã hóa.",
        "Quản trị tập trung Cloud & Zero-Touch SD-WAN đa chi nhánh trên Sophos Fusion.",
        "Secure by Design (CISA): tự vá hotfix không gián đoạn & tự cô lập qua Security Heartbeat™."
      ],
      quickLinks: {
        licensing: { pillar: "firewall", tierIdx: 0, label: "Gói XGS (Tab 3)" },
        compare: { subView: "firewall-matrix", label: "So sánh Firewall (Tab 4)" },
        bom: { label: "Định cỡ XGS & BOM (Tab 6)" }
      }
    },
    productUseCases: [
      {
        title: "Kiểm tra lưu lượng mã hóa HTTPS/TLS 1.3 tốc độ cao",
        scenario:
          "Sử dụng bộ xử lý chuyên dụng Xstream Flow Processor để giải mã và kiểm tra gói tin sâu (DPI) mà không làm nghẽn băng thông truy cập Internet."
      },
      {
        title: "Kết nối SD-WAN đa đường truyền & VPN liên chi nhánh",
        scenario:
          "Định tuyến thông minh qua nhiều đường truyền WAN, tự động chuyển đổi dự phòng và triển khai VPN site-to-site từ trụ sở tới chi nhánh."
      },
      {
        title: "Tự động cô lập phân vùng mạng theo tín hiệu Security Heartbeat™",
        scenario:
          "Khi nhận tín hiệu Security Heartbeat™ Đỏ từ máy trạm nhiễm mã độc, tường lửa hạn chế lưu lượng ra ngoài và ngăn chặn lây lan ngang giữa các phân mạng."
      },
      {
        title: "Bảo vệ máy chủ web công khai (WAF) & ngăn xâm nhập (IPS)",
        scenario:
          "Đứng trước các ứng dụng web nội bộ publish ra Internet để lọc các mẫu tấn công SQLi, XSS và rà quét khai thác lỗ hổng biên mạng."
      }
    ],
    shortSummary:
      "Tường lửa thế hệ mới kiến trúc Xstream Dual-Processor tăng tốc kiểm tra lưu lượng mã hóa TLS 1.3 và tự động cô lập mối đe dọa nhờ Security Heartbeat™.",
    positioning: {
      headline: "Kiểm soát sâu lưu lượng mạng biên và điều phối phòng thủ chi nhánh đồng bộ",
      whereItFits:
        "Đảm nhiệm lớp phòng thủ biên mạng và kết nối SD-WAN đa chi nhánh, liên thông hai chiều với Endpoint, Switch và Wireless qua cơ chế Synchronized Security™.",
      idealCustomer:
        "Doanh nghiệp có trụ sở chính, nhiều chi nhánh, nhà máy hoặc môi trường hybrid cloud cần hiệu năng kiểm tra TLS cao nhưng vận hành tập trung."
    },
    strengths: [
      "Kiến trúc Xstream Flow Processor / FastPath giúp giải mã TLS 1.3 tốc độ cao và duy trì thông lượng ổn định.",
      "Secure by Design chuẩn CISA: tự động áp dụng hotfix bảo mật không gián đoạn (zero-downtime) kèm Firewall Health Check.",
      "Synchronized Application Control nhận diện ứng dụng chưa phân loại qua tín hiệu từ Sophos Endpoint.",
      "Active Threat Response, NDR Essentials (2 AI engines) & chia sẻ ngữ cảnh mạng cho Sophos AI Defense / MDR / XDR.",
      "Tích hợp sẵn SD-WAN đa đường truyền, Web Server Protection (WAF), IPS và Zero-Day Threat Protection."
    ],
    synchronizedWith: [],
    syncStory:
      "Khi Sophos Endpoint báo trạng thái Security Heartbeat™ Đỏ hoặc đội MDR phát hiện địa chỉ C2 độc hại, Sophos Firewall tự động chặn kết nối của thiết bị vi phạm, đồng thời phối hợp cùng Sophos Switch và Sophos Wireless cô lập thiết bị tại cổng mạng truy cập để ngăn chặn lây lan ngang (lateral movement) trong mạng LAN.",
    licensing: {
      model: "Phần cứng / Máy ảo + Gói thuê bao",
      packages: [
        "Phần cứng XGS Series (19 dòng XGS 88–8500, gồm XGS 2380/3380/4580/5580) / Virtual / Cloud + Base License",
        "Standard Protection · Xstream Protection · Xstream Protection Plus",
        "Module tùy chọn: Email Protection, Web Server Protection (WAF)"
      ],
      prerequisites:
        "Triển khai độc lập; kết hợp thêm Sophos Endpoint để bật Security Heartbeat™.",
      metric:
        "Theo thiết bị XGS hoặc cấu hình vCPU/RAM (thuê bao 1–3 năm)."
    }
  },
  {
    id: "sophos-mdr",
    wheelOrder: 2,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "MDR",
    fullName: "Sophos MDR",
    poweredBy: "",
    iconKey: "mdr",
    category: "secops",
    productType: "Dịch vụ giám sát, săn tìm & ứng phó sự cố an ninh mạng 24/7 (Managed Detection & Response)",
    deploymentModels: [
      "Dịch vụ SOC 24/7/365 vận hành trên nền tảng Sophos Fusion & Unified Context Lake",
      "Tích hợp đa hệ sinh thái: kết nối Sophos cùng hơn 500 công cụ bảo mật bên thứ ba",
      "Tùy chọn chế độ Authorize, Collaborate hoặc Notify khi ứng phó sự cố"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["soc-247", "anti-ransomware", "identity-breach", "compliance"],
    requiresBefore: [],
    includesProducts: ["sophos-endpoint", "sophos-edr", "sophos-xdr"],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "Bậc 04–05 · SOC 24/7",
      coreSectionLabel: "Phạm vi dịch vụ MDR",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      tierLadder: [
        { label: "Endpoint", productId: "sophos-endpoint", fusionId: "ctrl-endpoint", state: "included" },
        { label: "EDR", productId: "sophos-edr", fusionId: "secops-edr", state: "included" },
        { label: "XDR", productId: "sophos-xdr", fusionId: "secops-xdr", state: "included" },
        { label: "MDR 24/7", productId: "sophos-mdr", fusionId: "srv-mdr", state: "current" }
      ],
      kpiStrip: [
        { value: "24/7/365", label: "Đội ngũ SOC" },
        { value: "~89 giây", label: "AI xử lý ~52% sự cố" },
        { value: "Tới $1M", label: "Breach Warranty" }
      ],
      coreChips: [
        "✓ Endpoint + EDR + XDR",
        "500+ Tích hợp",
        "Context Lake 90 ngày",
        "3 chế độ ứng phó"
      ],
      standoutTiles: [
        { icon: "mdr", title: "Giám sát 24/7/365", sub: "Chuyên gia chủ động săn tìm & cô lập" },
        { icon: "sparkles", title: "Agentic AI & SOC", sub: "Tương quan nhanh, trực ngoài giờ" },
        { icon: "plug", title: "Tích hợp đa hãng", sub: "Hỗ trợ cả Endpoint bên thứ ba" },
        { icon: "shield", title: "Gói MDR Plus", sub: "Xử lý sự cố toàn diện & IR Lead riêng" }
      ],
      problemSolved: "Cung cấp đội chuyên gia SOC & Agentic AI trực giám sát, săn tìm và chặn tấn công 24/7 thay doanh nghiệp.",
      bestFor: "Doanh nghiệp chưa có SOC trực 24/7 (ban đêm, cuối tuần) hoặc cần xử lý sự cố đầu–cuối.",
      pricingSummary: "Theo User & Server · Gói MDR / MDR Plus · Hỗ trợ Endpoint đa hãng.",
      keyHighlights: [
        "Đã bao gồm Sophos Endpoint, EDR, XDR cùng 500+ tích hợp đa hãng và lưu trữ Context Lake 90 ngày.",
        "Agentic AI tự động xử lý ~52% vụ việc trong ~89 giây kết hợp chuyên gia SOC trực tiếp ứng phó 24/7.",
        "Gói MDR Plus bổ sung ứng phó sự cố toàn diện (Full-Scale IR), IR Lead chuyên trách và Breach Protection Warranty tới 1 triệu USD."
      ],
      quickLinks: {
        licensing: { pillar: "secops", tierIdx: 3, label: "Bậc MDR (Tab 3)" },
        compare: { subView: "mdr-vs-soc", label: "MDR vs SOC (Tab 4)" },
        bom: { label: "Lập BOM (Tab 6)" }
      }
    },
    productUseCases: [
      {
        title: "Giám sát, săn tìm & ứng phó sự cố 24/7/365 ngoài giờ",
        scenario:
          "Bù đắp khoảng trống trực an ninh ban đêm, cuối tuần và ngày lễ khi doanh nghiệp chưa thể duy trì đội ngũ SOC nội bộ hoạt động liên tục."
      },
      {
        title: "Phối hợp xử lý sự cố theo 3 cấp độ linh hoạt",
        scenario:
          "Cho phép IT nội bộ chọn chế độ: chỉ nhận cảnh báo, phối hợp duyệt hành động, hoặc ủy quyền đội ngũ Sophos chủ động cô lập và xử lý triệt để sự cố."
      },
      {
        title: "Tích hợp đa nguồn log bảo mật bên thứ ba hiện hữu",
        scenario:
          "Thu thập tín hiệu từ tường lửa, email, cloud, identity của các hãng khác ngoài Sophos để phục vụ điều tra tổng thể mà không cần thay mới toàn bộ hạ tầng."
      }
    ],
    shortSummary:
      "Dịch vụ SOC 24/7 kết hợp Agentic AI tự động phân tích ~52% vụ việc trong ~89 giây và đội ngũ chuyên gia SOC trực tiếp phát hiện, điều tra và ứng phó các cuộc tấn công tinh vi.",
    positioning: {
      headline: "Dịch vụ SOC 24/7 kết hợp Agentic AI và chuyên gia an ninh mạng",
      whereItFits:
        "Là dịch vụ trọng tâm thuộc lớp Agentic Autonomy + Human Judgment trong Sophos Fusion, khai thác dữ liệu từ Unified Context Lake để giám sát và ứng phó sự cố 24/7.",
      idealCustomer:
        "Doanh nghiệp thiếu đội ngũ SOC trực 24/7, hoặc tổ chức lớn đã có công cụ đa hãng (Microsoft, Fortinet, Palo Alto, AWS...) nhưng cần đội ngũ chuyên gia săn tìm và xử lý sự cố chuyên sâu."
    },
    strengths: [
      "Kế thừa dữ liệu từ hơn 625.000 tổ chức được bảo vệ: Agentic AI tự động xử lý ~52% vụ việc trong thời gian trung bình ~89 giây dưới sự giám sát của chuyên gia SOC.",
      "Ứng phó sự cố 24/7 (xử lý sự cố đầu–cuối không giới hạn số giờ bởi chuyên gia Sophos trên gói Sophos MDR Plus): trực tiếp cô lập, xử lý triệt để mối đe dọa và điều tra nguyên nhân gốc rễ.",
      "Tích hợp mở với hơn 500 nguồn bên thứ ba (Firewall, Cloud, Identity, Email, Microsoft Defender...) mà không bắt buộc thay thế hạ tầng cũ.",
      "Gói Sophos MDR Plus đi kèm Incident Response Lead chuyên trách, hỗ trợ gọi trực tiếp, cam kết SLT và chính sách Breach Protection Warranty lên đến 1 triệu USD (tối đa 1.000 USD mỗi thiết bị) theo điều kiện áp dụng.",
      "Phạm vi giám sát linh hoạt cho máy trạm, máy chủ và dữ liệu log mặc định 90 ngày trên Unified Context Lake."
    ],
    synchronizedWith: [],
    syncStory:
      "Khi kẻ tấn công sử dụng mật khẩu bị lộ đăng nhập bất thường qua Microsoft Entra ID ngoài giờ làm việc, ITDR và Endpoint cùng gửi tín hiệu vào Unified Context Lake. Agentic AI tương quan chuỗi tấn công nhanh chóng, sau đó chuyên gia Sophos MDR chủ động vô hiệu hóa phiên đăng nhập, cô lập thiết bị và khóa tài khoản trước khi mã độc kịp kích hoạt.",
    licensing: {
      model: "Độc lập (Dịch vụ 24/7 — đã gồm Endpoint/XDR)",
      packages: [
        "Sophos MDR (giám sát & ứng phó 24/7, 500+ tích hợp, lưu trữ 90 ngày)",
        "Sophos MDR Plus (thêm xử lý sự cố không giới hạn giờ, IR Lead, SLT & Warranty tới 1 triệu USD)",
        "Sophos MDR / MDR Plus – Server (phiên bản cho máy chủ)"
      ],
      prerequisites:
        "Không cần mua riêng Endpoint/XDR (hỗ trợ cả endpoint hãng thứ ba tương thích).",
      metric:
        "Theo User và Server riêng biệt (thuê bao 1–3 năm hoặc MSP Flex hằng tháng)."
    }
  },
  {
    id: "sophos-email",
    wheelOrder: 3,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "EMAIL",
    fullName: "Sophos Email",
    poweredBy: "",
    iconKey: "email",
    category: "workspace",
    productType: "Bảo mật email đám mây chống phishing, BEC & rò rỉ dữ liệu",
    deploymentModels: [
      "SaaS Cloud-native quản trị trên Sophos Fusion",
      "Hỗ trợ linh hoạt Gateway mode (MX routing) hoặc Integrated API mode (Microsoft 365 / Google Workspace)",
      "Triển khai nhanh qua API mà không cần thay đổi bản ghi MX"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["anti-ransomware", "hybrid-work", "compliance"],
    requiresBefore: [],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "SaaS · M365 / Google / On-prem",
      coreSectionLabel: "Bảo mật Email cốt lõi & mở rộng",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      coreChips: [
        "Anti-Phishing & BEC",
        "Time-of-Click URL",
        "Quishing (Mã QR)",
        "Zero-Day Sandbox",
        "DLP & Mã hóa"
      ],
      addonChips: [
        "+ Email Plus (DMARC)",
        "+ Phish Threat"
      ],
      standoutTiles: [
        { icon: "phish", title: "Chặn giả mạo BEC", sub: "AI phân tích ngữ cảnh không cần tệp" },
        { icon: "rollback", title: "Tự động thu hồi thư", sub: "Gỡ email độc hại sau khi đã nhận" },
        { icon: "plug", title: "Triển khai API nhanh", sub: "Kết nối M365/Google không đổi MX" },
        { icon: "lock", title: "DLP & Email Plus", sub: "DMARC Manager, lưu cách ly 90 ngày" }
      ],
      problemSolved: "Chặn email lừa đảo giả mạo lãnh đạo (BEC), mã QR độc hại (Quishing) và tự thu hồi thư rủi ro sau khi nhận.",
      bestFor: "Doanh nghiệp dùng Microsoft 365, Google Workspace hoặc mail tại chỗ cần lớp chặn phishing chuyên sâu.",
      pricingSummary: "Theo Mailbox / User (không tính alias) · Triển khai API hoặc Gateway MX.",
      keyHighlights: [
        "AI phân tích ngữ cảnh chặn giả mạo hóa đơn, chuyển tiền (BEC) dù không có tệp hay liên kết độc hại.",
        "Quét liên kết lúc nhấp (Time-of-Click), kiểm tra mã QR (Quishing) và Sandbox tệp zero-day.",
        "Tự động gỡ thư độc hại khỏi hộp thư nhân viên sau khi phát hiện (Post-delivery Auto-remediation)."
      ],
      quickLinks: {
        bom: { label: "Lập BOM (Tab 6)" }
      }
    },
    productUseCases: [
      {
        title: "Chặn lừa đảo giả mạo lãnh đạo, đối tác & hóa đơn (BEC)",
        scenario:
          "Phân tích ngữ nghĩa, tên miền tương tự và xác thực SPF/DKIM/DMARC để phát hiện email giả danh yêu cầu chuyển tiền hoặc đánh cắp tài khoản."
      },
      {
        title: "Kiểm tra liên kết lúc nhấp (Time-of-Click) & Sandbox tệp đính kèm",
        scenario:
          "Phân tích các tệp thực thi/tài liệu nghi ngờ trong môi trường cô lập và quét lại URL ngay thời điểm nhân viên nhấp vào liên kết."
      },
      {
        title: "Mã hóa email tự động & kiểm soát rò rỉ dữ liệu qua email (DLP)",
        scenario:
          "Áp dụng quy tắc tự động mã hóa hoặc chặn gửi ra ngoài đối với email chứa thông tin nhạy cảm như hợp đồng, số thẻ, dữ liệu tài chính."
      },
      {
        title: "Phát hiện tài khoản hộp thư nội bộ bị chiếm đoạt",
        scenario:
          "Nhận diện dấu hiệu bất thường khi hộp thư Microsoft 365 / Google Workspace gửi email hàng loạt để cảnh báo và khóa phiên gửi kịp thời."
      }
    ],
    shortSummary:
      "Giải pháp bảo vệ email đám mây ngăn chặn lừa đảo (phishing), giả mạo lãnh đạo (BEC), lừa đảo mã QR (Quishing) và tự động thu hồi email độc hại sau khi gửi.",
    positioning: {
      headline: "Bảo vệ kênh giao tiếp email trước các chiến dịch lừa đảo, giả mạo tài chính và phát tán mã độc",
      whereItFits:
        "Bảo vệ kênh giao tiếp trọng yếu trong nhóm Workspace & Email, chia sẻ thông tin chiến dịch phishing với Endpoint, ITDR và Unified Context Lake.",
      idealCustomer:
        "Doanh nghiệp sử dụng Microsoft 365, Google Workspace hoặc hệ thống email tại chỗ thường xuyên đối mặt email giả mạo hóa đơn, đánh cắp tài khoản."
    },
    strengths: [
      "AI phát hiện giả mạo (Impersonation & BEC Protection) phân tích văn phong, ngữ cảnh để chặn email lừa đảo chuyển tiền không chứa liên kết hay tệp độc hại.",
      "Time-of-Click URL Protection kiểm tra lại liên kết tại thời điểm người dùng nhấp chuột và phát hiện liên kết lừa đảo ẩn trong mã QR (Quishing).",
      "Post-delivery Auto-remediation tự động quét lại và gỡ bỏ email độc hại khỏi hộp thư nhân viên khi có cập nhật thông tin mối đe dọa mới.",
      "Sandboxing và phân tích tệp đính kèm chứa mã độc zero-day (không cần signature) kết hợp kiểm soát DLP, mã hóa email chiều gửi đi.",
      "Triển khai chế độ API cho Microsoft 365 trong vài phút, vận hành song song ổn định với bộ lọc sẵn có."
    ],
    synchronizedWith: [],
    syncStory:
      "Khi một chiến dịch phishing nhắm vào phòng tài chính bị Sophos Email phát hiện, thông tin người nhận mục tiêu và URL độc hại được chuyển tới Sophos Workspace Protection (Protected Browser) để chặn truy cập trang web giả mạo, đồng thời cảnh báo cho ITDR tăng cường theo dõi rủi ro xâm nhập tài khoản M365 của nhóm nhân sự đó.",
    licensing: {
      model: "Độc lập (Standalone)",
      packages: [
        "Sophos Email (tiêu chuẩn: Phishing/BEC, quét QR, Sandbox, Time-of-Click URL, DLP)",
        "Sophos Email Plus (thêm DMARC Manager, lưu giữ & cách ly email (quarantine) 90 ngày, Message Replay, Outbound DKIM, BATV)",
        "Add-on: Portal Encryption, DMARC Manager, Sophos Phish Threat"
      ],
      prerequisites:
        "Không yêu cầu sản phẩm Sophos khác (hỗ trợ M365, Google Workspace & On-prem).",
      metric:
        "Theo Mailbox / User (không tính phí alias/DL; thuê bao 1–3 năm hoặc MSP Flex hằng tháng)."
    }
  },
  {
    id: "sophos-managed-risk",
    wheelOrder: 4,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "MANAGED RISK",
    fullName: "Sophos Managed Risk",
    poweredBy: "Powered by tenable",
    iconKey: "managed-risk",
    category: "governance",
    productType: "Dịch vụ quản lý bề mặt tấn công & ưu tiên xử lý lỗ hổng (VRM)",
    deploymentModels: [
      "Dịch vụ đánh giá bề mặt tấn công do chuyên gia Sophos vận hành trên nền tảng Tenable",
      "Quét liên tục bề mặt tấn công bên ngoài (EASM) không cần cài agent & đánh giá lỗ hổng nội bộ",
      "Tích hợp trực tiếp trên bảng điều khiển Sophos Fusion"
    ],
    targetSegments: ["Mid-Market", "Enterprise", "MSP"],
    useCases: ["vciso-risk", "compliance", "anti-ransomware"],
    requiresBefore: ["sophos-mdr"],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "Add-on MDR · Powered by Tenable",
      coreSectionLabel: "Phạm vi quản lý lỗ hổng (VRM)",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      coreChips: [
        "Quét EASM không agent",
        "Đánh giá lỗ hổng nội bộ",
        "Chấm điểm Tenable VPR",
        "Cảnh báo CVE nguy cấp"
      ],
      standoutTiles: [
        { icon: "radar", title: "Bề mặt bên ngoài (EASM)", sub: "Phát hiện IP, tên miền, cổng mở lộ" },
        { icon: "chart", title: "Ưu tiên Tenable VPR", sub: "Lọc lỗ hổng bị khai thác thực tế" },
        { icon: "managed-risk", title: "Chuyên gia Sophos", sub: "Cảnh báo sớm & rà soát vá lỗi định kỳ" },
        { icon: "advisory", title: "Báo cáo kiểm toán", sub: "Đáp ứng ISO 27001 & PCI-DSS" }
      ],
      problemSolved: "Rà soát liên tục tài sản lộ ra Internet và xếp hạng ưu tiên lỗ hổng có nguy cơ bị tin tặc khai thác cao nhất.",
      bestFor: "Khách hàng dùng Sophos MDR có nhiều máy chủ công khai, VPN/RDP nhưng thiếu nhân sự rà quét CVE.",
      pricingSummary: "Add-on theo tổng User & Server khớp gói MDR · Chuyên gia Sophos vận hành trên Tenable.",
      keyHighlights: [
        "Quét bề mặt tấn công bên ngoài (EASM) không cần cài agent: tên miền phụ, IP công khai, cổng mở, SSL.",
        "Chấm điểm ưu tiên Tenable VPR lọc nhiễu so với CVSS thuần túy để đội IT tập trung vá đúng trọng tâm.",
        "Chuyên gia Sophos cảnh báo sớm lỗ hổng nguy cấp và đồng hành rà soát tiến độ khắc phục định kỳ."
      ],
      quickLinks: {
        licensing: { pillar: "secops", tierIdx: 3, label: "Xem nền tảng MDR (Tab 3)" },
        bom: { label: "Lập BOM (Tab 6)" }
      }
    },
    productUseCases: [
      {
        title: "Khám phá liên tục bề mặt tấn công bên ngoài (EASM)",
        scenario:
          "Tự động rà soát các tài sản lộ ra Internet của tổ chức như tên miền phụ, dải IP công khai, chứng chỉ hết hạn và dịch vụ mở cổng ngoài ý muốn."
      },
      {
        title: "Xếp hạng ưu tiên lỗ hổng (CVE) dựa trên rủi ro thực tế",
        scenario:
          "Kết hợp công nghệ quét lỗ hổng Tenable và ngữ cảnh mối đe dọa thực tế để lọc ra danh sách lỗ hổng cần vá trước thay vì dàn trải."
      },
      {
        title: "Cảnh báo sớm lỗ hổng nghiêm trọng từ chuyên gia Sophos",
        scenario:
          "Nhận thông báo và hướng dẫn xử lý từ đội ngũ Sophos Managed Risk khi xuất hiện lỗ hổng mới đang bị tin tặc khai thác rộng rãi."
      }
    ],
    shortSummary:
      "Dịch vụ quản lý lỗ hổng do chuyên gia Sophos vận hành trên nền tảng Tenable, giúp phát hiện tài sản lộ ra Internet và ưu tiên xử lý các lỗ hổng có nguy cơ bị khai thác thực tế cao.",
    positioning: {
      headline: "Đánh giá hệ thống từ góc nhìn bên ngoài để ưu tiên khắc phục lỗ hổng trước khi bị khai thác",
      whereItFits:
        "Đóng vai trò lớp phòng ngừa chủ động (Proactive Exposure Management) trong trụ cột Governance, bổ trợ trực tiếp cho gói nền tảng Sophos MDR.",
      idealCustomer:
        "Doanh nghiệp đã hoặc đang triển khai Sophos MDR, có nhiều máy chủ công khai, ứng dụng web, cổng VPN/RDP nhưng thiếu nhân sự chuyên trách rà quét và phân loại mức độ ưu tiên CVE."
    },
    strengths: [
      "Phát hiện bề mặt tấn công bên ngoài (EASM): tìm ra tên miền phụ bị bỏ quên, IP mở cổng rủi ro, chứng chỉ SSL hết hạn và dịch vụ lộ trên Internet.",
      "Công nghệ Vulnerability Prioritization Rating (VPR) từ Tenable giúp lọc ra các lỗ hổng có khả năng bị tin tặc khai thác cao thay vì chỉ dựa vào điểm CVSS.",
      "Cảnh báo sớm các lỗ hổng nghiêm trọng mới công bố kèm hướng dẫn khắc phục cụ thể cho đội IT.",
      "Chuyên gia Sophos trao đổi định kỳ cùng khách hàng để rà soát tiến độ vá lỗi và điều chỉnh kế hoạch giảm thiểu rủi ro.",
      "Cung cấp báo cáo trực quan phục vụ kiểm toán nội bộ và chứng minh năng lực kiểm soát rủi ro theo chuẩn ISO 27001, PCI-DSS."
    ],
    synchronizedWith: [],
    syncStory:
      "Sophos Managed Risk phát hiện một thiết bị cổng VPN hoặc máy chủ web ở biên mạng tồn tại lỗ hổng nghiêm trọng đang bị khai thác ngoài thực tế. Thông tin này được đồng bộ sang Sophos CISO Advantage để cập nhật hồ sơ rủi ro, đồng thời đội Sophos MDR theo dõi chặt dấu hiệu khai thác và hướng dẫn IT đóng cổng/vá lỗi qua Firewall kịp thời.",
    licensing: {
      model: "Gói bổ sung (Add-on)",
      packages: [
        "Sophos Managed Risk (Powered by Tenable — EASM & ưu tiên lỗ hổng VPR)"
      ],
      prerequisites:
        "Bắt buộc có Sophos MDR hoặc MDR Plus trước (khớp tổng User và Server).",
      metric:
        "Theo tổng số User và Server khớp gói MDR nền tảng."
    }
  },
  {
    id: "sophos-edr",
    wheelOrder: 5,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "EDR",
    fullName: "Sophos EDR",
    poweredBy: "",
    iconKey: "edr",
    category: "secops",
    productType: "Phát hiện & phản ứng sự cố trên thiết bị đầu cuối (Endpoint Detection & Response)",
    deploymentModels: [
      "Nền tảng SaaS tích hợp liền mạch trên agent Sophos Endpoint sẵn có",
      "Không cần cài thêm agent phụ, quản trị tập trung tại Sophos Fusion"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["anti-ransomware", "soc-247", "compliance"],
    requiresBefore: [],
    includesProducts: ["sophos-endpoint"],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "Bậc 02 · Gồm Endpoint",
      coreSectionLabel: "Năng lực EDR cốt lõi",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      tierLadder: [
        { label: "Endpoint", productId: "sophos-endpoint", fusionId: "ctrl-endpoint", state: "included" },
        { label: "EDR", productId: "sophos-edr", fusionId: "secops-edr", state: "current" },
        { label: "XDR", productId: "sophos-xdr", fusionId: "secops-xdr", state: "next" },
        { label: "MDR 24/7", productId: "sophos-mdr", fusionId: "srv-mdr", state: "next" }
      ],
      coreChips: [
        "✓ Trọn bộ Endpoint",
        "Root Cause Analysis",
        "Live Discover",
        "Live Response"
      ],
      standoutTiles: [
        { icon: "edr", title: "Phân tích RCA", sub: "Truy vết nguyên nhân gốc sự cố" },
        { icon: "terminal", title: "Live Response", sub: "Truy cập CLI từ xa, không cần VPN" },
        { icon: "sparkles", title: "Sophos AI Core", sub: "Tóm tắt sự cố & phân tích lệnh" },
        { icon: "cloud", title: "Chung 1 Agent duy nhất", sub: "Kích hoạt trực tiếp qua License" }
      ],
      problemSolved: "Giúp đội IT/Security nội bộ truy vết nguyên nhân gốc rễ tấn công và điều tra, xử lý máy trạm từ xa.",
      bestFor: "Doanh nghiệp có nhân sự IT/Security muốn chủ động điều tra sự cố thay vì chỉ dừng ở bước chặn mã độc.",
      pricingSummary: "Theo User & Server · Đã gồm Sophos Endpoint · Mở rộng XDR / AI Defense.",
      keyHighlights: [
        "Bao gồm toàn bộ Sophos Endpoint, không cần mua riêng hay cài lại phần mềm máy trạm.",
        "Sơ đồ Root Cause Analysis (RCA) hiển thị rõ cây tiến trình, tệp, registry và kết nối của sự cố.",
        "Live Discover (OSQuery), Live Response (CLI từ xa) và Sophos AI Core rút ngắn thời gian truy vết."
      ],
      quickLinks: {
        licensing: { pillar: "secops", tierIdx: 1, label: "Bậc EDR (Tab 3)" },
        compare: { subView: "matrix", label: "So sánh gói (Tab 4)" },
        bom: { label: "Lập BOM (Tab 6)" }
      }
    },
    productUseCases: [
      {
        title: "Điều tra nguyên nhân gốc rễ sự cố (Root Cause Analysis)",
        scenario:
          "Hiển thị trực quan chuỗi sự kiện tấn công trên máy trạm/máy chủ: tệp nào khởi tạo, tiến trình con sinh ra và khóa registry nào đã bị thay đổi."
      },
      {
        title: "Truy vấn trực tiếp máy trạm từ xa qua Live Discover & Live Response",
        scenario:
          "Cho phép kỹ sư bảo mật chạy câu lệnh OSquery kiểm tra hàng loạt thiết bị và truy cập dòng lệnh từ xa để xử lý khi cần mà không gián đoạn người dùng."
      },
      {
        title: "Săn tìm hành vi lạm dụng công cụ hệ thống (Living-off-the-Land)",
        scenario:
          "Phát hiện sớm các kỹ thuật né tránh sử dụng PowerShell, WMI, PsExec hoặc công cụ quản trị hợp pháp để dò xét trong mạng nội bộ."
      }
    ],
    shortSummary:
      "Công cụ điều tra chuyên sâu và săn tìm mối đe dọa trên máy trạm/máy chủ, tích hợp Sophos AI Core giúp đội ngũ IT nhanh chóng truy vết nguyên nhân gốc rễ và xử lý từ xa.",
    positioning: {
      headline: "Công cụ điều tra nguyên nhân gốc rễ và xử lý sự cố từ xa cho đội ngũ IT/Security nội bộ",
      whereItFits:
        "Bước nâng cấp tự nhiên từ Sophos Endpoint trong lớp SecOps, cung cấp khả năng điều tra chủ động và nền tảng để tiến tới XDR hoặc MDR.",
      idealCustomer:
        "Doanh nghiệp đã có nhân sự IT/Security muốn chủ động xem chi tiết diễn biến tấn công (Root Cause Analysis), truy vấn dữ liệu trên toàn hệ thống và khắc phục thiết bị từ xa."
    },
    strengths: [
      "Sơ đồ phân tích nguyên nhân gốc rễ (Root Cause Analysis) trực quan hóa toàn bộ cây tiến trình, tệp, registry và kết nối mạng của sự cố.",
      "Sophos AI Core hỗ trợ tóm tắt sự kiện (AI Case Summary), phân tích câu lệnh đáng ngờ và truy vấn dữ liệu bằng ngôn ngữ tự nhiên cho quản trị viên.",
      "Live Discover (SQL/OSQuery) cho phép truy vấn trạng thái bảo mật, phần mềm cài đặt, lỗ hổng trên toàn bộ máy trạm và máy chủ từ bảng điều khiển tập trung.",
      "Live Response cung cấp dòng lệnh từ xa bảo mật (CLI) để chuyên viên IT xử lý sự cố trên thiết bị ở bất kỳ đâu mà không cần VPN.",
      "Dùng chung một agent gọn nhẹ với Sophos Endpoint, giúp nâng cấp nhanh qua license mà không cần triển khai lại phần mềm."
    ],
    synchronizedWith: [],
    syncStory:
      "Khi Sophos Endpoint chặn một tệp script PowerShell đáng ngờ, Sophos EDR ghi lại đầy đủ chuỗi hành vi trước đó để IT biết nhân viên đã tải tệp từ đâu, script đã gọi tới IP nào qua Sophos Firewall, và sử dụng Live Discover kiểm tra xem còn máy nào khác trong công ty từng chạy lệnh tương tự hay chưa.",
    licensing: {
      model: "Độc lập (Nâng cấp gồm sẵn Endpoint)",
      packages: [
        "Sophos EDR – User / Server (gồm sẵn Sophos Endpoint + điều tra RCA, Live Discover/Response, Sophos AI Core)"
      ],
      prerequisites:
        "Không cần mua riêng Endpoint; nâng cấp từ Endpoint qua license trên Sophos Fusion.",
      metric:
        "Theo User và Server riêng biệt (thuê bao 1–3 năm hoặc MSP Flex hằng tháng)."
    }
  },
  {
    id: "sophos-ndr",
    wheelOrder: 6,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "NDR",
    fullName: "Sophos NDR",
    poweredBy: "",
    iconKey: "ndr",
    category: "network",
    productType: "Phát hiện & phản ứng mối đe dọa mạng (Network Detection & Response)",
    deploymentModels: [
      "Triển khai thụ động (Passive SPAN / TAP) hạn chế tác động lên hiệu năng đường truyền",
      "Hỗ trợ Sensor máy ảo (VMware, Hyper-V, KVM, AWS) và thiết bị phần cứng chuyên dụng",
      "Triển khai độc lập trên Sophos Fusion hoặc đẩy trực tiếp telemetry vào Unified Context Lake cho XDR / MDR"
    ],
    targetSegments: ["Mid-Market", "Enterprise"],
    useCases: ["soc-247", "anti-ransomware", "compliance"],
    requiresBefore: [],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "Độc lập hoặc bổ sung XDR/MDR",
      coreSectionLabel: "Giám sát lưu lượng mạng (NDR)",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      coreChips: [
        "Lưu lượng East–West",
        "Thiết bị IoT / OT",
        "Phát hiện C2 & DGA",
        "Rò rỉ dữ liệu"
      ],
      addonChips: [
        "+ Phần cứng NDR 5500",
        "+ IDS/IPS Inline"
      ],
      standoutTiles: [
        { icon: "radar", title: "Giám sát lây lan ngang", sub: "Soát SMB/RDP bên trong mạng LAN" },
        { icon: "lock", title: "Phân tích TLS bằng AI", sub: "Phát hiện C2 không cần giải mã gói" },
        { icon: "server", title: "Bảo vệ IoT / OT / Camera", sub: "Giám sát thiết bị không cài được agent" },
        { icon: "ndr", title: "Triển khai thụ động", sub: "Qua cổng SPAN/TAP, không trễ mạng" }
      ],
      problemSolved: "Giám sát lưu lượng nội bộ (East–West) và thiết bị IoT/OT không cài được agent để phát hiện lây lan ngang.",
      bestFor: "Nhà máy (OT/ICS), bệnh viện, ngân hàng hoặc trung tâm dữ liệu có nhiều thiết bị IoT/camera/máy chủ cũ.",
      pricingSummary: "Theo User & Server (độc lập hoặc bổ sung XDR/MDR) · Triển khai thụ động qua cổng SPAN/TAP.",
      keyHighlights: [
        "Phát hiện lây lan ngang SMB/RDP, kênh C2 và thiết bị lạ trong mạng LAN nơi tường lửa biên không thấy.",
        "Phân tích lưu lượng mã hóa TLS bằng Deep Learning theo metadata, không làm chậm đường truyền.",
        "Chạy độc lập trên Sophos Fusion hoặc đẩy telemetry trực tiếp vào XDR/MDR để điều tra tổng thể."
      ],
      quickLinks: {
        bom: { label: "Lập BOM (Tab 6)" }
      }
    },
    productUseCases: [
      {
        title: "Giám sát lưu lượng nội bộ (East–West) trong LAN / Data Center",
        scenario:
          "Phát hiện các hành vi quét cổng, dò mật khẩu SMB/RDP và kết nối điều khiển (C2) khi kẻ tấn công lây lan ngang giữa các máy chủ mà tường lửa biên không nhìn thấy."
      },
      {
        title: "Giám sát an ninh cho thiết bị không thể cài agent",
        scenario:
          "Giám sát an ninh cho máy chủ hệ điều hành cũ, camera IP, máy in, thiết bị IoT/OT trong nhà máy hoặc máy tính khách vãng lai."
      },
      {
        title: "Phân tích metadata lưu lượng mã hóa TLS để tìm dấu hiệu rò rỉ dữ liệu",
        scenario:
          "Kiểm tra đặc trưng phiên kết nối mã hóa và giao thức bất thường để phát hiện kênh truyền dữ liệu ngầm ra ngoài ngay cả khi lưu lượng được mã hóa."
      }
    ],
    shortSummary:
      "Giám sát thụ động lưu lượng mạng nội bộ (East–West) và lưu lượng mã hóa để phát hiện sớm hành vi lây lan ngang trong mạng nội bộ (lateral movement), thiết bị IoT/OT bị xâm nhập và kênh điều khiển C2.",
    positioning: {
      headline: "Mở rộng tầm nhìn lưu lượng mạng nội bộ và bảo vệ các thiết bị không thể cài agent",
      whereItFits:
        "Bổ sung tầm nhìn mạng sâu (East–West visibility) bên cạnh Sophos Firewall (biên mạng), có thể vận hành độc lập trên Sophos Fusion hoặc cung cấp nguồn tín hiệu mạng cho Sophos XDR / MDR.",
      idealCustomer:
        "Nhà máy sản xuất (OT/ICS), bệnh viện, tổ chức tài chính, trường học hoặc doanh nghiệp có nhiều thiết bị IoT, máy in, camera, BYOD không thể cài Endpoint agent, cần giám sát lưu lượng nội bộ độc lập hoặc kết hợp SOC."
    },
    strengths: [
      "Phân tích lưu lượng mã hóa (Encrypted Traffic Analysis) bằng Deep Learning để nhận diện C2 và mã độc mà không cần giải mã TLS làm ảnh hưởng băng thông.",
      "Phát hiện sớm thiết bị lạ (Rogue devices), thiết bị IoT/OT bị chiếm quyền, hành vi quét cổng nội bộ và tấn công lây lan ngang trong mạng nội bộ (lateral movement).",
      "Theo dõi thuật toán sinh tên miền (DGA) và phát hiện hành vi rò rỉ dữ liệu âm thầm ra bên ngoài (Data Exfiltration).",
      "Triển khai thụ động qua cổng SPAN/Mirror (out-of-band), không ảnh hưởng đến mạng vận hành thực tế (Production).",
      "Triển khai độc lập không bắt buộc XDR/MDR trước, đồng thời dễ dàng tích hợp vào Sophos XDR và MDR để đối chiếu lưu lượng mạng với log danh tính và thiết bị đầu cuối."
    ],
    synchronizedWith: [],
    syncStory:
      "Một camera IP hoặc thiết bị sản xuất OT (không cài được Endpoint agent) bị kẻ tấn công lợi dụng làm bàn đạp quét dò máy chủ dữ liệu qua mạng nội bộ. Sophos NDR phát hiện lưu lượng nội bộ (East–West) bất thường ngay khi vận hành độc lập trên Sophos Fusion, đồng thời phối hợp với Sophos Firewall & Switch hoặc chuyển cảnh báo sang XDR/MDR khi triển khai cùng nhau.",
    licensing: {
      model: "Độc lập (Standalone) hoặc Bổ sung cho XDR/MDR",
      packages: [
        "Sophos NDR (Sensor máy ảo VMware/Hyper-V/KVM/AWS hoặc thiết bị phần cứng)",
        "Phần cứng Sophos NDR 5500 (Copper / Fiber) + Enhanced Support & tùy chọn License IDS/IPS (Active Inline)"
      ],
      prerequisites:
        "Độc lập, không bắt buộc XDR/MDR trước; cần hạ tầng sensor & cổng SPAN/TAP.",
      metric:
        "Theo User và Server (thuê bao 1–3 năm hoặc MSP Flex hằng tháng), độc lập hoặc khớp quy mô XDR/MDR."
    }
  },
  {
    id: "sophos-xdr",
    wheelOrder: 7,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "XDR",
    fullName: "Sophos XDR",
    poweredBy: "Powered by Secureworks",
    iconKey: "xdr",
    category: "secops",
    productType: "Nền tảng phát hiện & phản ứng mở rộng đa miền (Extended Detection & Response)",
    deploymentModels: [
      "Nền tảng SaaS hợp nhất công nghệ Sophos XDR và Secureworks Taegis™",
      "Vận hành trực tiếp trên Unified Context Lake với 500+ bộ kết nối đa hãng",
      "Tích hợp Agentic AI & tự động hóa quy trình phản ứng (SOAR Playbooks)"
    ],
    targetSegments: ["Mid-Market", "Enterprise", "MSP"],
    useCases: ["soc-247", "identity-breach", "anti-ransomware", "compliance"],
    requiresBefore: [],
    includesProducts: ["sophos-endpoint", "sophos-edr"],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "Bậc 03 · Gồm Endpoint + EDR",
      coreSectionLabel: "Nền tảng XDR đa miền",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      tierLadder: [
        { label: "Endpoint", productId: "sophos-endpoint", fusionId: "ctrl-endpoint", state: "included" },
        { label: "EDR", productId: "sophos-edr", fusionId: "secops-edr", state: "included" },
        { label: "XDR", productId: "sophos-xdr", fusionId: "secops-xdr", state: "current" },
        { label: "MDR 24/7", productId: "sophos-mdr", fusionId: "srv-mdr", state: "next" }
      ],
      coreChips: [
        "✓ Endpoint + EDR",
        "500+ Tích hợp",
        "Context Lake 90 ngày",
        "SOAR Playbooks"
      ],
      standoutTiles: [
        { icon: "plug", title: "500+ Tích hợp đa hãng", sub: "Firewall, Cloud, Email & Identity" },
        { icon: "sparkles", title: "Sophos AI Assistant", sub: "Trợ lý AI điều tra & tương quan đa lớp" },
        { icon: "ciso-advantage", title: "Tự động hóa SOAR", sub: "Cô lập máy, khóa AD/Entra, chặn IP" },
        { icon: "next-gen-siem", title: "Context Lake 90 ngày", sub: "Sẵn sàng mở rộng Next-Gen SIEM" }
      ],
      problemSolved: "Tương quan cảnh báo rời rạc từ Endpoint, Firewall, Email, Cloud và 500+ nguồn thành hồ sơ sự cố thống nhất cho SOC.",
      bestFor: "Doanh nghiệp Mid-Market/Enterprise có đội IT/SOC nội bộ vận hành hệ thống bảo mật đa hãng.",
      pricingSummary: "Theo User & Server · Đã gồm Endpoint & EDR · Chung 1 Agent.",
      keyHighlights: [
        "Bao gồm sẵn Sophos Endpoint và Sophos EDR — chọn 1 bậc XDR duy nhất, không cần mua riêng.",
        "Hợp nhất công nghệ Secureworks Taegis™ với 500+ tích hợp đa hãng & Unified Context Lake 90 ngày.",
        "Tích hợp sẵn SOAR Playbook và Sophos AI Assistant để tự động cô lập máy, khóa tài khoản và chặn IP."
      ],
      quickLinks: {
        licensing: { pillar: "secops", tierIdx: 2, label: "Bậc XDR (Tab 3)" },
        compare: { subView: "matrix", label: "So sánh gói (Tab 4)" },
        bom: { label: "Lập BOM (Tab 6)" }
      }
    },
    productUseCases: [
      {
        title: "Tương quan chuỗi tấn công đa lớp trên một giao diện điều tra",
        scenario:
          "Liên kết tự động cảnh báo rời rạc từ Email → Endpoint → Identity → Firewall → Cloud thành một hồ sơ sự cố thống nhất để đội SOC phân tích nhanh."
      },
      {
        title: "Hợp nhất telemetry từ hơn 500 nguồn bên thứ ba vào Unified Context Lake",
        scenario:
          "Kết nối dữ liệu từ tường lửa các hãng, hạ tầng cloud AWS/Azure/GCP, Okta và Microsoft 365 mà không bị khóa chặt vào một nhà cung cấp duy nhất."
      },
      {
        title: "Điều tra bằng AI Assistant & kịch bản phản ứng đa lớp",
        scenario:
          "Tóm tắt diễn biến sự cố tự động, đề xuất truy vấn săn tìm và kích hoạt cô lập đồng thời trên Endpoint, Identity và Firewall."
      }
    ],
    shortSummary:
      "Nền tảng XDR kết hợp công nghệ Sophos và Secureworks, tương quan dữ liệu đa miền từ Endpoint, Network, Cloud, Email, Identity cùng Agentic AI giúp đội SOC giảm nhiễu cảnh báo và đẩy nhanh quá trình điều tra, phản ứng.",
    positioning: {
      headline: "Nền tảng điều tra & phản ứng hợp nhất cho đội ngũ SOC trên hạ tầng đa hãng",
      whereItFits:
        "Nằm tại lớp cốt lõi kết nối trực tiếp Unified Context Lake với Agentic Autonomy, thu thập ngữ cảnh từ 16 Control Points và các công cụ bên thứ ba.",
      idealCustomer:
        "Doanh nghiệp Mid-Market, Enterprise hoặc MSSP có đội ngũ SecOps/SOC nội bộ muốn hợp nhất các màn hình cảnh báo rời rạc thành một nền tảng điều tra và tự động hóa tập trung."
    },
    strengths: [
      "Kết hợp công nghệ Secureworks Taegis™ và Sophos Fusion: tương quan tự động sự kiện xuyên suốt Endpoint, Firewall, NDR, Email, Cloud và Identity.",
      "Hệ sinh thái mở cung cấp hơn 500 tích hợp sẵn với Microsoft, CrowdStrike, Palo Alto, Fortinet, Okta, AWS, Azure, Google Cloud...",
      "Agentic AI tự động gom nhóm cảnh báo thành vụ việc liên kết (Case Correlation), giảm tình trạng quá tải cảnh báo nhiễu (Alert Fatigue).",
      "Tích hợp các Playbook phản ứng tự động (SOAR): khóa tài khoản AD/Entra ID, chặn IP trên tường lửa, cô lập máy trạm từ một giao diện quản trị.",
      "Sophos AI Assistant hỗ trợ phân tích bảo mật và điều tra bằng ngôn ngữ tự nhiên giúp chuyên viên SOC rút ngắn thời gian truy vấn và tổng hợp báo cáo sự cố."
    ],
    synchronizedWith: [],
    syncStory:
      "Một cuộc tấn công phối hợp bắt đầu từ email lừa đảo (Sophos Email), dẫn tới lộ mật khẩu trên Entra ID (ITDR), kết nối từ IP lạ qua Firewall và tạo luồng bất thường sang máy chủ (NDR). Sophos XDR gom 4 tín hiệu rời rạc thành một Case ưu tiên cao trên Unified Context Lake, cho phép chuyên viên SOC khóa tài khoản và cô lập máy trạm đồng thời.",
    licensing: {
      model: "Độc lập (Hợp nhất Secureworks Taegis™)",
      packages: [
        "Sophos XDR – User / Server (gồm Endpoint + EDR, 500+ tích hợp trên Unified Context Lake)",
        "Mở rộng: Next-Gen SIEM, AI Defense và kết hợp đồng bộ Sophos NDR"
      ],
      prerequisites:
        "Không cần mua riêng Endpoint/EDR trước; là gói nền tảng cho Next-Gen SIEM hoặc AI Defense.",
      metric:
        "Theo User và Server riêng biệt (thuê bao 1–3 năm hoặc MSP Flex hằng tháng)."
    }
  }
];