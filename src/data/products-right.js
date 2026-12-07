window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — 8 giải pháp nửa bên phải Hệ sinh thái Sophos Fusion (wheelOrder 0..7, theo chiều kim đồng hồ từ 12:00)
 */

window.SP.PRODUCTS_RIGHT = [
  {
    id: "sophos-endpoint",
    wheelOrder: 0,
    showOnWheel: true,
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
      },
      focusStage: {
        tagline: "Phòng thủ đầu cuối chủ động chặn ransomware và tự động khôi phục tệp (rollback)",
        tabs: {
          sync: "2. Cơ chế Bảo vệ & Sync",
          licensing: "3. Lộ trình & Bản quyền"
        },
        kpis: [
          { value: "CryptoGuard", label: "Chặn mã hóa & khôi phục tệp" },
          { value: "60+ Cơ chế", label: "Anti-Exploit chặn lỗ hổng" },
          { value: "1 Agent", label: "Nâng EDR/XDR/MDR không cài lại" },
          { value: "User + Server", label: "Cấp phép tách riêng theo quy mô" }
        ],
        tileDetails: [
          "Phát hiện hành vi mã hóa trái phép cả từ tiến trình cục bộ lẫn từ xa qua thư mục chia sẻ mạng, tự động dừng tiến trình và khôi phục tệp sạch.",
          "Khi nhận diện dấu hiệu xâm nhập thủ công, hệ thống tự động kích hoạt chế độ phòng thủ siết chặt mà không cần chờ IT.",
          "Chia sẻ trạng thái bảo mật (Xanh / Vàng / Đỏ) theo thời gian thực tới Sophos Firewall và Sophos Switch để tự động cô lập máy nhiễm.",
          "Dùng chung một bộ cài duy nhất cho Endpoint, EDR, XDR và MDR — nâng cấp tính năng trực tiếp qua License trên Sophos Fusion."
        ],
        tileScenarios: [
          "Nhân viên vô tình mở tệp đính kèm chứa ransomware: CryptoGuard phát hiện hành vi mã hóa trái phép và tự động khôi phục các tệp bị tác động.",
          "Máy trạm chạy phần mềm văn phòng hoặc trình duyệt chưa kịp vá: lớp Exploit Prevention & Deep Learning AI chặn kỹ thuật khai thác bộ nhớ.",
          "Máy tính bị đánh dấu Heartbeat Đỏ lập tức bị Sophos Firewall chặn lưu lượng liên VLAN và Switch cô lập cổng mạng, ngăn chặn lây lan ngang.",
          "Doanh nghiệp triển khai chuẩn EPP năm đầu và nâng cấp thẳng lên EDR hoặc MDR ở giai đoạn sau mà không gián đoạn vận hành người dùng."
        ],
        syncTitle: "Phòng thủ Đầu cuối & Liên thông Security Heartbeat™",
        syncSub: "Kết hợp Deep Learning AI, CryptoGuard và tín hiệu Security Heartbeat™ giữa Endpoint, Firewall XGS và Switch.",
        syncPill: "1 Agent · Đa lớp phòng thủ",
        syncIcons: ["endpoint", "heartbeat", "firewall"],
        syncSteps: [
          {
            step: "01",
            role: "Ngăn chặn tại máy",
            actor: "Sophos Endpoint Agent",
            detail: "Deep Learning AI, CryptoGuard và 60+ cơ chế chống khai thác tự động chặn mã độc và hoàn nguyên tệp bị mã hóa."
          },
          {
            step: "02",
            role: "Siết phòng thủ",
            actor: "Adaptive Attack Protection",
            detail: "Tự động kích hoạt chính sách ngăn chặn tăng cường khi phát hiện dấu hiệu tấn công trực tiếp và đổi Heartbeat sang Đỏ."
          },
          {
            step: "03",
            role: "Cô lập toàn mạng",
            actor: "Firewall XGS & Sophos Switch",
            detail: "Tự động cắt kết nối liên phân mạng và cô lập cổng mạng của thiết bị nhiễm cho tới khi trạng thái trở lại Xanh."
          }
        ],
        syncNote: "Mọi máy trạm và máy chủ Windows, macOS, Linux đều quản trị tập trung trên Sophos Fusion và có thể nâng cấp trực tiếp qua bản quyền lên EDR / XDR / MDR.",
        archTitle: "Lộ trình 5 Cấp độ Bảo mật 1 Agent (Endpoint → MDR Plus)",
        archSub: "Triển khai duy nhất 1 phần mềm Agent trên máy trạm & máy chủ, mở rộng liền mạch theo mức độ trưởng thành SOC.",
        deployNote: "Hỗ trợ Windows, macOS, Linux Desktop & Server",
        hardwareBands: [
          { segment: "Cấp 01 · Nền tảng", models: "Sophos Endpoint", scale: "NGAV, CryptoGuard, Web/App & DLP", throughput: "Phòng thủ nền tảng", barPct: 25, isCurrent: true },
          { segment: "Cấp 02 · Điều tra", models: "Sophos EDR", scale: "RCA, Live Discover & Live Response", throughput: "Lưu Cloud 30 ngày", barPct: 50 },
          { segment: "Cấp 03 · Đa miền", models: "Sophos XDR", scale: "500+ tích hợp & SOAR đa lớp", throughput: "Lưu Cloud 90 ngày", barPct: 75 },
          { segment: "Cấp 04 · Dịch vụ 24/7", models: "Sophos MDR / Plus", scale: "SOC 24/7 · Bảo hành tới $1M (MDR Plus)", throughput: "Giám sát 24/7/365", barPct: 100 }
        ],
        licMatrixLabel: "Mô hình Gói Bản quyền Sophos Endpoint (Chu kỳ 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Sophos Endpoint (User & Server)",
            tag: "Khuyên dùng ★",
            variant: "popular",
            desc: "Lớp bảo vệ đầu cuối chuẩn doanh nghiệp thay thế diệt virus truyền thống trên máy trạm và máy chủ.",
            highlights: [
              "Deep Learning AI, CryptoGuard & 60+ cơ chế chống khai thác",
              "Adaptive Attack Protection & WipeGuard bảo vệ vùng khởi động (MBR)",
              "Kiểm soát Web, Ứng dụng, Thiết bị ngoại vi & DLP cốt lõi",
              "Tích hợp Security Heartbeat™ & quản trị Sophos Fusion"
            ],
            fitFor: "Mọi doanh nghiệp cần bảo vệ máy trạm & máy chủ toàn diện"
          },
          {
            name: "Sophos Endpoint Plus Workspace Protection",
            tag: "Mở rộng Hybrid",
            variant: "premium",
            desc: "Hợp nhất bảo vệ thiết bị đầu cuối cùng bộ công cụ bảo mật trình duyệt doanh nghiệp & truy cập ZTNA.",
            highlights: [
              "Bao gồm toàn bộ tính năng Sophos Endpoint User",
              "Bổ sung Protected Browser (chống copy, chụp màn hình)",
              "Sophos ZTNA thay thế VPN & kiểm tra Device Health",
              "Lọc DNS Protection trên Cloud & giám sát Email (EMS)"
            ],
            fitFor: "Đơn vị có nhân sự làm việc Hybrid hoặc sử dụng nhiều SaaS"
          }
        ],
        addons: {
          tone: "addon",
          badge: "Tùy chọn & Nâng cấp",
          title: "Sophos Device Encryption (Full Disk) & Nâng cấp License lên EDR / XDR / MDR",
          detail: "Có thể bổ sung quản trị mã hóa ổ cứng (BitLocker/FileVault) hoặc nâng cấp license bất kỳ lúc nào mà không cần gỡ cài Agent."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "Tách riêng License User & License Server",
          detail: "Tính 1 License/User (bảo vệ tối đa 5 thiết bị cá nhân) và 1 License/Server riêng biệt (1:1)."
        }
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
      },
      focusStage: {
        tagline: "Kiểm soát sâu lưu lượng mạng biên và điều phối phòng thủ chi nhánh đồng bộ",
        tabs: {
          sync: "2. Cơ chế Sync Security",
          licensing: "3. Phần cứng XGS & Gói Bảo vệ"
        },
        kpis: [
          { value: "19 dòng XGS", label: "Từ XGS 88 đến XGS 8500" },
          { value: "Tới 190 Gbps", label: "Firewall Throughput" },
          { value: "Xstream FastPath", label: "Virtual FastPath (88–128) & NPU (138+)" },
          { value: "2 AI Engine", label: "NDR Essentials tích hợp" }
        ],
        tileDetails: [
          "Tích hợp sẵn 2 AI engine soi lưu lượng mã hóa & tên miền DGA phát hiện kết nối C2 ngay tại biên mạng.",
          "Quản trị tập trung đa chi nhánh trên Sophos Fusion với Zero-Touch SD-WAN và định tuyến đa đường truyền.",
          "Chuẩn CISA: tự động áp dụng hotfix bảo mật không gián đoạn (zero-downtime) kèm Firewall Health Check.",
          "Liên thông hai chiều với Endpoint, Switch & AP6 — tự động chặn C2 và cô lập thiết bị nhiễm mã độc.",
          "Bộ xử lý chuyên dụng Xstream Flow Processor tăng tốc giải mã HTTPS/TLS 1.3, giữ vững thông lượng thực tế.",
          "Mở rộng linh hoạt tường lửa ứng dụng Web (OWASP) và Mail Gateway chống spam/mã hóa SPX ngay trên XGS."
        ],
        tileScenarios: [
          "Phát hiện sớm máy trạm hoặc thiết bị IoT kết nối lén ra máy chủ điều khiển (C2) trong luồng HTTPS mà không cần giải mã toàn bộ gói tin.",
          "Triển khai đồng loạt VPN & SD-WAN cho hàng chục chi nhánh/cửa hàng từ xa qua Sophos Fusion, tự động chuyển mạch khi đứt cáp quang chính.",
          "Giảm thiểu rủi ro lỗ hổng biên mạng cho đội IT mỏng: hệ thống tự nhận hotfix khẩn cấp không làm rớt kết nối doanh nghiệp.",
          "Khi máy tính nhân viên bị ransomware kích hoạt Heartbeat™ Đỏ, Firewall lập tức cắt kết nối liên VLAN và phối hợp Switch/AP6 cô lập cổng.",
          "Văn phòng 100–500+ nhân sự bật kiểm tra sâu TLS 1.3 & Zero-Day Sandbox trên đường truyền Gigabit mà vẫn giữ độ trễ thấp.",
          "Bảo vệ các cổng thông tin ERP/Web nội bộ mở ra Internet trước tấn công SQLi/XSS và lọc thư rác/SPX tại chi nhánh."
        ],
        syncTitle: "Cơ chế phản ứng liên động Synchronized Security™",
        syncSub: "Kết nối tín hiệu thời gian thực giữa Endpoint, Firewall XGS và lớp truy cập mạng nội bộ.",
        syncPill: "Tự động cô lập mối đe dọa",
        syncIcons: ["heartbeat", "firewall", "shield"],
        syncSteps: [
          {
            step: "01",
            role: "Phát hiện",
            actor: "Sophos Endpoint / MDR",
            detail: "Phát tín hiệu Security Heartbeat™ Đỏ hoặc cảnh báo IP/C2 độc hại theo thời gian thực."
          },
          {
            step: "02",
            role: "Chặn tại biên",
            actor: "Sophos Firewall XGS",
            detail: "Tự động chặn kết nối ra C2 và cắt lưu lượng liên phân mạng (Inter-VLAN) của máy vi phạm."
          },
          {
            step: "03",
            role: "Cô lập LAN/Wi-Fi",
            actor: "Sophos Switch & AP6",
            detail: "Đồng bộ cô lập ngay tại cổng truy cập mạng có dây/không dây, chặn đứng lây lan ngang."
          }
        ],
        syncNote: "Kết hợp Synchronized Application Control tự nhận diện ứng dụng chưa phân loại qua Endpoint và chia sẻ ngữ cảnh mạng cho Sophos XDR / MDR / AI Defense.",
        archTitle: "Phân khúc Phần cứng Sophos XGS (Firewall 9.9 – 190 Gbps)",
        archSub: "Từ văn phòng chi nhánh nhỏ gọn đến hạ tầng Core / Data Center cổng 40GE & 100GE.",
        hardwareBands: [
          { segment: "SMB & Chi nhánh", models: "XGS 88 – XGS 138", scale: "≤ 10–80 Users · Desktop 2.5GE / 10GE", throughput: "FW 9.9 – 19.1 Gbps", tls: "TLS 0.6 – 1.9 Gbps", barPct: 24 },
          { segment: "Mid-Market", models: "XGS 2100 – XGS 3300", scale: "≤ 120–500 Users · Rack 1U SFP+", throughput: "FW 30 – 58 Gbps", tls: "TLS 2.0 – 3.7 Gbps", barPct: 50 },
          { segment: "Enterprise", models: "XGS 2380/3380 · 4300–5580", scale: "≤ 600–3.200U · Dual-PSU (5500/5580)", throughput: "FW 59.8 – 112.5 Gbps", tls: "TLS 8.0 – 16 Gbps", barPct: 74 },
          { segment: "Core / Data Center", models: "XGS 6500 – XGS 8500", scale: "Campus / DC · 40GE / 100GE QSFP28", throughput: "FW 120 – 190 Gbps", tls: "TLS 18.1 – 24 Gbps", barPct: 100 }
        ],
        deployNote: "Hỗ trợ Máy ảo (VMware, Hyper-V, KVM) & Public Cloud (AWS, Azure, GCP)",
        licMatrixLabel: "So sánh 3 Gói Bản quyền Bảo vệ Chính (Chu kỳ 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Standard Protection",
            tag: "Cơ bản",
            variant: "base",
            desc: "Bảo vệ mạng biên cốt lõi cho chi nhánh & doanh nghiệp vừa, tối ưu ngân sách vận hành.",
            highlights: [
              "Network Protection: TLS 1.3/DPI, IPS, ATP & VPN",
              "Web Protection & Kiểm soát Ứng dụng (App Control)",
              "Security Heartbeat™ liên thông Sophos Endpoint",
              "Hỗ trợ kỹ thuật Enhanced Support 24/7"
            ],
            fitFor: "Chi nhánh cần bảo vệ mạng biên tiêu chuẩn & tối ưu chi phí"
          },
          {
            name: "Xstream Protection",
            tag: "Khuyên dùng ★",
            variant: "popular",
            desc: "Bổ sung chống mã độc Zero-Day (ML & Sandbox), bảo vệ DNS đám mây, NDR Essentials và điều phối SD-WAN.",
            highlights: [
              "Bao gồm toàn bộ tính năng gói Standard Protection",
              "Zero-Day Protection (AI/ML & Cloud Sandbox Intelix)",
              "NDR Essentials (2 AI Engine) & DNS Protection",
              "Central Orchestration (SD-WAN & báo cáo Cloud 30 ngày)"
            ],
            fitFor: "Đa số doanh nghiệp cần chống tấn công Zero-Day & SD-WAN"
          },
          {
            name: "Xstream Protection Plus",
            tag: "Toàn diện",
            variant: "premium",
            desc: "Hoàn thiện năng lực lưu trữ báo cáo dài hạn, SLA phần cứng cao cấp & hệ sinh thái Workspace.",
            highlights: [
              "Bao gồm toàn bộ tính năng gói Xstream Protection",
              "Lưu trữ báo cáo Central Firewall Reporting 1 năm",
              "Enhanced Plus Support (kèm RMA thiết bị Passive HA)",
              "Bao gồm sẵn Workspace Protection theo model XGS (5–500 User)"
            ],
            fitFor: "Tổ chức cần lưu trữ báo cáo Cloud 1 năm, SLA phần cứng & HA Passive"
          }
        ],
        addons: {
          badge: "Tùy chọn mở rộng",
          title: "Web Server Protection (WAF) & Email Protection",
          detail: "Kích hoạt trực tiếp trên Firewall XGS để bảo vệ cổng Web/API chuẩn OWASP và lọc spam, mã hóa SPX và DLP."
        },
        haRule: {
          badge: "Dự phòng HA Active-Passive",
          title: "2 Thiết bị Phần cứng · Chỉ 1 License Bảo vệ",
          detail: "Chỉ cần 1 gói Protection trên thiết bị chính (Standard/Xstream cần thêm 1 gói Enhanced Plus Upgrade để kích hoạt RMA cho máy Passive; Xstream Plus đã gồm sẵn)."
        }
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
      },
      focusStage: {
        tagline: "Đội ngũ chuyên gia SOC và Agentic AI giám sát, săn tìm & cô lập mối đe dọa 24/7",
        tabs: {
          sync: "2. Vận hành SOC 24/7",
          licensing: "3. Lộ trình & Gói Dịch vụ"
        },
        kpis: [
          { value: "24/7/365", label: "Giám sát & săn tìm liên tục" },
          { value: "~52% / ~89 giây", label: "Tự động xử lý bởi Agentic AI (SOC giám sát)" },
          { value: "625.000+", label: "Tổ chức toàn cầu cấp dữ liệu X-Ops" },
          { value: "Tới $1M USD", label: "Bảo hành sự cố (MDR Plus)" }
        ],
        tileDetails: [
          "Đội ngũ chuyên gia bảo mật trực 24/7 kể cả ban đêm, cuối tuần và ngày lễ — thời điểm 88% vụ ransomware diễn ra (theo báo cáo Sophos Active Adversary).",
          "Agentic AI tự động tương quan dữ liệu trên Context Lake, giúp đẩy nhanh tốc độ phân loại sự cố (~89 giây cho ~52% vụ việc).",
          "Không bắt buộc thay thế toàn bộ hạ tầng: hỗ trợ thu thập 500+ nguồn Firewall, Cloud, Identity, Email và cả Endpoint hãng thứ ba.",
          "Sophos MDR Plus bổ sung xử lý sự cố toàn diện không giới hạn giờ công, điều tra nguyên nhân gốc (RCA), IR Lead riêng và cam kết SLT."
        ],
        tileScenarios: [
          "Tấn công leo thang xảy ra lúc 2 giờ sáng ngày nghỉ: SOC Sophos phát hiện hành vi bất thường, tự động cô lập máy chủ và xử lý theo chế độ đã ủy quyền.",
          "Doanh nghiệp đang dùng Firewall hoặc giải pháp Cloud của hãng khác muốn gộp telemetry về 1 dịch vụ SOC 24/7 mà không thay thiết bị.",
          "Cần cam kết tài chính và hỗ trợ xử lý sự cố từ đầu đến cuối cho hệ thống trọng yếu của ngân hàng, sản xuất hoặc y tế.",
          "Đội IT nội bộ ít người chọn chế độ Authorize để SOC chủ động chặn ngay, hoặc chọn Collaborate khi cần phối hợp trực tiếp."
        ],
        syncTitle: "Mô hình Vận hành SOC 24/7 & 3 Chế độ Ứng phó",
        syncSub: "Hợp nhất telemetry đa hãng, tăng tốc tương quan bằng Agentic AI và chuyên gia Sophos trực tiếp ngăn chặn sự cố.",
        syncPill: "Authorize · Collaborate · Notify",
        syncIcons: ["plug", "mdr", "shield"],
        syncSteps: [
          {
            step: "01",
            role: "Thu thập đa lớp",
            actor: "Endpoint + 500+ Nguồn Telemetry",
            detail: "Tổng hợp nhật ký từ Sophos Endpoint/XDR hoặc Firewall, Cloud, Identity, Email bên thứ ba vào Context Lake 90 ngày."
          },
          {
            step: "02",
            role: "Phân tích 24/7",
            actor: "Agentic AI & Chuyên gia Sophos",
            detail: "Tương quan đa lớp, săn tìm mối đe dọa ẩn (Threat Hunting) và đánh giá mức độ khẩn cấp trong vài phút."
          },
          {
            step: "03",
            role: "Cô lập & Xử lý",
            actor: "3 Chế độ Phối hợp Linh hoạt",
            detail: "Thực thi cô lập theo chế độ Authorize (tự chặn), Collaborate (phối hợp IT) hoặc Notify (cảnh báo chi tiết)."
          }
        ],
        syncNote: "Gói Sophos MDR đã tích hợp sẵn toàn bộ Sophos Endpoint, EDR và XDR — sẵn sàng mở rộng thêm Managed Risk, Next-Gen SIEM và AI Defense.",
        archTitle: "Lộ trình 5 Cấp độ Bảo mật — Dịch vụ Giám sát & Ứng phó MDR 24/7",
        archSub: "Bao gồm trọn bộ Endpoint, EDR & XDR trên 1 Agent duy nhất, kết hợp đội ngũ chuyên gia SOC Sophos 24/7/365.",
        deployNote: "500+ Tích hợp đa hãng · Lưu Context Lake 90 ngày",
        hardwareBands: [
          { segment: "Cấp 01 · Nền tảng", models: "Sophos Endpoint", scale: "NGAV, CryptoGuard & Heartbeat", throughput: "Đã bao gồm sẵn", barPct: 25 },
          { segment: "Cấp 02 · Điều tra", models: "Sophos EDR", scale: "RCA, Live Discover & Response", throughput: "Đã bao gồm sẵn", barPct: 50 },
          { segment: "Cấp 03 · Đa miền", models: "Sophos XDR", scale: "500+ Tích hợp & Context Lake 90d", throughput: "Đã bao gồm sẵn", barPct: 75 },
          { segment: "Cấp 04–05 · Dịch vụ 24/7", models: "Sophos MDR / Plus", scale: "SOC 24/7 + Bảo hành tới $1M (MDR Plus)", throughput: "Dịch vụ đầu–cuối", barPct: 100, isCurrent: true }
        ],
        licMatrixLabel: "So sánh 2 Gói Dịch vụ Sophos MDR Chính (Chu kỳ 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Sophos MDR",
            tag: "Tiêu chuẩn 24/7",
            variant: "base",
            desc: "Dịch vụ giám sát, săn tìm và cô lập mối đe dọa 24/7/365 do đội ngũ SOC Sophos trực tiếp vận hành.",
            highlights: [
              "Bao gồm sẵn Sophos Endpoint + EDR + XDR (Context Lake 90 ngày)",
              "Hỗ trợ 500+ tích hợp Firewall, Cloud, Email & Endpoint hãng khác",
              "Chuyên gia săn tìm, cô lập sự cố 24/7 & báo cáo tuần/tháng",
              "Hướng dẫn khắc phục chi tiết (Guided Remediation) cho IT nội bộ"
            ],
            fitFor: "Doanh nghiệp có IT nội bộ cần đội SOC 24/7 phát hiện & cô lập kịp thời"
          },
          {
            name: "Sophos MDR Plus",
            tag: "Khuyên dùng ★",
            variant: "popular",
            desc: "Nâng cấp toàn diện với năng lực xử lý sự cố không giới hạn, điều tra nguyên nhân gốc và bảo hành $1M USD.",
            highlights: [
              "Bao gồm toàn bộ quyền lợi gói Sophos MDR 24/7/365",
              "Xử lý sự cố toàn diện (Full-scale IR) không giới hạn giờ công",
              "Bàn giao Root Cause Analysis (RCA) & chuyên gia IR Lead riêng",
              "Cam kết SLT phản hồi & Breach Protection Warranty tới $1M USD (tối đa $1.000/máy, theo điều kiện áp dụng)"
            ],
            fitFor: "Tổ chức yêu cầu xử lý sự cố đầu–cuối, cam kết mục tiêu phản hồi (SLT) & bảo hành rủi ro"
          }
        ],
        addons: {
          tone: "addon",
          badge: "Mở rộng trên nền MDR",
          title: "Sophos Managed Risk (Tenable VPR), Next-Gen SIEM & AI Defense",
          detail: "Có thể gắn trực tiếp dịch vụ rà quét lỗ hổng EASM/CVE, lưu log tới 10 năm và quản trị Shadow AI ngay trên nền tảng MDR."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "User & Server riêng · Hỗ trợ Endpoint hãng thứ ba",
          detail: "1 License/User (tối đa 5 thiết bị) + 1 License/Server (1:1). MDR hỗ trợ Endpoint hãng khác; MDR Plus (Full IR & $1M) yêu cầu Sophos Endpoint agent theo điều kiện áp dụng."
        }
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
      },
      focusStage: {
        tagline: "Bảo mật hộp thư doanh nghiệp chống lừa đảo BEC, Quishing và rò rỉ dữ liệu",
        tabs: {
          sync: "2. Luồng Bảo vệ Email",
          licensing: "3. Triển khai & Bản quyền"
        },
        kpis: [
          { value: "Vài phút", label: "Kết nối Integrated API M365 không đổi MX" },
          { value: "AI Ngữ cảnh", label: "Chặn BEC & giả mạo hóa đơn" },
          { value: "90 Ngày", label: "Lưu giữ & cách ly Quarantine (Plus)" },
          { value: "0 Phí Alias", label: "Chỉ tính theo hộp thư thật" }
        ],
        tileDetails: [
          "AI phân tích ngữ cảnh văn phong và mối quan hệ liên hệ để chặn các thư giả mạo lãnh đạo, đối tác (BEC) không chứa mã độc đính kèm.",
          "Tự động gỡ bỏ các email độc hại hoặc lừa đảo đã lọt vào hộp thư nhân viên khi nguồn tình báo X-Ops cập nhật mối đe dọa mới.",
          "Kết nối trực tiếp Microsoft 365 hoặc Google Workspace qua chế độ Integrated API chỉ trong vài phút mà không cần thay đổi bản ghi MX.",
          "Bổ sung lớp DLP kiểm soát thông tin nhạy cảm, mã hóa email chiều đi (tùy chọn Portal Encryption) và gói Email Plus tích hợp DMARC Manager cùng 90 ngày cách ly."
        ],
        tileScenarios: [
          "Kẻ gian gửi email đổi số tài khoản thanh toán giả danh CEO/nhà cung cấp: AI phát hiện sai lệch ngữ cảnh và gắn cảnh báo tức thì.",
          "Thư lừa đảo chèn mã QR (Quishing) để né bộ quét đường dẫn truyền thống được giải mã ảnh QR và chặn truy cập lúc nhấp.",
          "Chiến dịch phishing thay đổi URL sau khi gửi: công cụ Time-of-Click tự động kiểm tra lại đích đến ngay thời điểm nhân viên nhấp chuột.",
          "Hộp thư nội bộ có dấu hiệu gửi thư bất thường sẽ được phát hiện sớm và liên thông cảnh báo với XDR / ITDR."
        ],
        syncTitle: "Chuỗi Lọc Email Đa lớp & Liên thông Workspace",
        syncSub: "Bảo vệ thư đến – thư đi trên Microsoft 365, Google Workspace và Mail On-Premises, tự động thu hồi thư rủi ro.",
        syncPill: "API zero-MX · Tự động thu hồi",
        syncIcons: ["email", "phish", "shield"],
        syncSteps: [
          {
            step: "01",
            role: "Lọc ngữ cảnh AI",
            actor: "Anti-Phishing, BEC & Quishing",
            detail: "Kiểm tra danh tính người gửi, DMARC/DKIM, nội dung BEC không tệp và giải mã hình ảnh mã QR (Quishing)."
          },
          {
            step: "02",
            role: "Kiểm tra sâu",
            actor: "Zero-Day Sandbox & Time-of-Click",
            detail: "Chạy thử tệp đính kèm trong Sandbox đám mây và xác thực lại đích đến URL tại đúng thời điểm người dùng nhấp mở."
          },
          {
            step: "03",
            role: "Thu hồi & DLP",
            actor: "Auto-Remediation & XDR / ITDR",
            detail: "Tự động rút thư độc hại sau khi phát hiện, mã hóa dữ liệu nhạy cảm ra ngoài và đồng bộ cảnh báo hộp thư bị chiếm đoạt."
          }
        ],
        syncNote: "Phối hợp chặt chẽ cùng Sophos Protected Browser (chặn tải xuống/copy từ webmail) và Sophos ITDR (phát hiện chiếm đoạt tài khoản Microsoft 365).",
        archTitle: "Kiến trúc Triển khai Linh hoạt trên Mọi Hạ tầng Email",
        archSub: "Tích hợp song song cả mô hình Cloud API siêu tốc và SMTP Gateway truyền thống, bảo vệ toàn diện hộp thư doanh nghiệp.",
        deployNote: "Quản trị thống nhất tại Sophos Fusion",
        hardwareBands: [
          { segment: "Kết nối Cloud API", models: "Microsoft 365", scale: "Integrated API vài phút · Không đổi MX", throughput: "Auto-remediation", barPct: 100 },
          { segment: "Đa nền tảng SaaS", models: "Google Workspace", scale: "Tương thích Workspace & Hybrid", throughput: "Sandbox + QR Scan", barPct: 85 },
          { segment: "Máy chủ tại chỗ", models: "SMTP Gateway / On-Prem", scale: "Exchange / Mail Relay linh hoạt", throughput: "Inbound + Outbound", barPct: 75 },
          { segment: "Kiểm soát dữ liệu", models: "Email DLP & Mã hóa", scale: "Kiểm soát & mã hóa thông tin nhạy cảm", throughput: "Email Plus: DMARC & 90d", barPct: 90 }
        ],
        licMatrixLabel: "So sánh 2 Gói Bản quyền Sophos Email Chính (Chu kỳ 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Sophos Email",
            tag: "Tiêu chuẩn",
            variant: "base",
            desc: "Bảo vệ email toàn diện chống phishing, giả mạo BEC, mã độc đính kèm và rò rỉ dữ liệu ra ngoài.",
            highlights: [
              "AI chống giả mạo BEC & kiểm tra mã QR (Quishing)",
              "Kiểm tra URL lúc nhấp (Time-of-Click) & Zero-Day Sandbox",
              "Tự động thu hồi thư độc hại sau phát hành & lọc spam",
              "Tích hợp chính sách DLP & mã hóa email chiều đi"
            ],
            fitFor: "Doanh nghiệp dùng M365/Google cần thay hoặc gia cố lớp lọc phishing chuẩn"
          },
          {
            name: "Sophos Email Plus",
            tag: "Khuyên dùng ★",
            variant: "popular",
            desc: "Bổ sung quản trị DMARC chủ động, lưu cách ly/lịch sử 90 ngày và các lớp bảo mật gửi thư nâng cao.",
            highlights: [
              "Bao gồm toàn bộ tính năng gói Sophos Email tiêu chuẩn",
              "DMARC Manager quản trị xác thực tên miền chống giả mạo",
              "Lưu giữ & cách ly email (Quarantine) kéo dài tới 90 ngày",
              "Message Replay, Outbound DKIM & chống dội thư BATV"
            ],
            fitFor: "Tổ chức cần lưu trace/cách ly 90 ngày, kiểm soát DMARC & giao dịch đối tác"
          }
        ],
        addons: {
          tone: "addon",
          badge: "Tùy chọn mở rộng",
          title: "DMARC Manager, Portal Encryption & Sophos Phish Threat",
          detail: "Mở rộng quản trị DMARC, gửi thư mã hóa an toàn cho đối tác bên ngoài và tổ chức diễn tập chống lừa đảo định kỳ."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "1 License / Mailbox · Không tính phí Alias & Distribution List",
          detail: "Chỉ tính license theo số người dùng thực tế có hộp thư; không phát sinh chi phí cho các địa chỉ bí danh hoặc nhóm gửi thư chung."
        }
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
      },
      focusStage: {
        tagline: "Quản lý bề mặt tấn công ngoài & ưu tiên vá CVE cùng chuyên gia Sophos Managed Risk",
        tabs: {
          sync: "2. Chu trình VRM & MDR",
          licensing: "3. Phạm vi & Cấp phép"
        },
        kpis: [
          { value: "EASM Không Agent", label: "Quét IP, tên miền & cổng mở" },
          { value: "Tenable VPR", label: "Chấm điểm theo khai thác thực tế" },
          { value: "Chuyên gia Sophos", label: "Cảnh báo sớm & họp rà soát CVE" },
          { value: "Khớp 1:1 MDR", label: "Theo tổng User & Server" }
        ],
        tileDetails: [
          "Liên tục rà quét tài sản công khai từ góc nhìn tin tặc để phát hiện subdomain bỏ quên, cổng VPN/RDP hở hoặc chứng chỉ SSL lỗi thời.",
          "Kết hợp công nghệ Tenable VPR đánh giá mức độ CVE đang bị khai thác ngoài thực tế thay vì danh sách CVSS dài dằng dặc gây quá tải.",
          "Đội ngũ chuyên gia Sophos Managed Risk chủ động cảnh báo khi xuất hiện lỗ hổng khẩn cấp và định kỳ họp rà soát tiến độ vá lỗi cùng đội IT.",
          "Cung cấp báo cáo trực quan tình trạng rủi ro lỗ hổng đáp ứng yêu cầu kiểm toán ISO 27001 và PCI-DSS."
        ],
        tileScenarios: [
          "Máy chủ VPN hoặc ứng dụng web thử nghiệm bị mở nhầm ra Internet: EASM lập tức ghi nhận cổng mở và đưa vào danh sách xử lý ưu tiên.",
          "Hệ thống có hàng nghìn CVE mức độ High: chỉ số VPR thu hẹp trọng tâm vào vài chục lỗ hổng có mã khai thác hoạt động.",
          "Cảnh báo sớm khi xuất hiện lỗ hổng nghiêm trọng mới công bố (CVE đang bị khai thác thực tế) trên Firewall/máy chủ để đội IT kịp vá hoặc giảm thiểu rủi ro.",
          "Chuẩn bị hồ sơ kiểm toán PCI-DSS/ISO 27001 với bằng chứng rà soát bề mặt tấn công định kỳ rõ ràng."
        ],
        syncTitle: "Chu trình Thu hẹp Bề mặt Tấn công (VRM) trên nền MDR",
        syncSub: "Kết hợp công nghệ Tenable VPR với chuyên gia Sophos Managed Risk để phát hiện sớm tài sản lộ Internet và dẫn hướng vá lỗi.",
        syncPill: "Powered by Tenable · Đồng hành MDR",
        syncIcons: ["radar", "managed-risk", "advisory"],
        syncSteps: [
          {
            step: "01",
            role: "Khám phá EASM",
            actor: "Quét Bề mặt Ngoài Không Agent",
            detail: "Tự động lập bản đồ IP công khai, tên miền phụ, cổng VPN/RDP và dịch vụ đang lắng nghe trên Internet."
          },
          {
            step: "02",
            role: "Xếp hạng Rủi ro",
            actor: "Tenable VPR & Quét Nội bộ",
            detail: "Chấm điểm ưu tiên Tenable VPR dựa trên khả năng bị tin tặc khai thác thực tế, lọc nhiễu cho đội vận hành IT."
          },
          {
            step: "03",
            role: "Dẫn hướng Vá lỗi",
            actor: "Chuyên gia Sophos Managed Risk",
            detail: "Cảnh báo sớm CVE khẩn cấp, họp định kỳ theo dõi khắc phục và xuất dữ liệu tuân thủ ISO 27001 / PCI-DSS."
          }
        ],
        syncNote: "Dịch vụ bổ trợ trực tiếp trên nền Sophos MDR / MDR Plus; khi kết hợp thêm CISO Advantage sẽ chia sẻ hồ sơ rủi ro, đồng thời hướng dẫn IT vá lỗi/đóng cổng trên tường lửa.",
        archTitle: "4 Thành phần Quản trị Bề mặt Tấn công & Lỗ hổng (VRM)",
        archSub: "Giúp doanh nghiệp thiếu nhân sự rà quét CVE chuyên trách chủ động bịt kín điểm yếu trước khi tin tặc khai thác.",
        deployNote: "Vận hành trực tiếp cùng nền tảng Sophos MDR",
        hardwareBands: [
          { segment: "Ngoài Internet", models: "Quét EASM Không Agent", scale: "IP, Subdomain, Cổng VPN/RDP, SSL", throughput: "Không cài thêm Agent", barPct: 90 },
          { segment: "Bên trong mạng", models: "Đánh giá Lỗ hổng Nội bộ", scale: "Rà soát điểm yếu trên Server/Endpoint", throughput: "Virtual Scanner (Tenable)", barPct: 85 },
          { segment: "Công nghệ Tenable", models: "Chấm điểm Tenable VPR", scale: "Ưu tiên CVE có nguy cơ cao nhất", throughput: "Lọc nhiễu CVSS thuần", barPct: 100 },
          { segment: "Kiểm toán & GRC", models: "Báo cáo ISO / PCI-DSS", scale: "Theo dõi tiến độ vá lỗi định kỳ", throughput: "Sẵn sàng kiểm toán", barPct: 80 }
        ],
        licMatrixLabel: "2 Trụ cột Dịch vụ trong 1 Gói Sophos Managed Risk duy nhất (12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Quét EASM & Xếp hạng Tenable VPR",
            tag: "Thành phần 01 · Đã gồm sẵn",
            variant: "base",
            desc: "Tự động phát hiện tài sản phơi bày trên Internet và chấm điểm chính xác lỗ hổng cần vá trước.",
            highlights: [
              "Quét liên tục bề mặt tấn công bên ngoài (EASM) không cần agent",
              "Đánh giá lỗ hổng nội bộ qua Virtual Scanner (Tenable) quản trị trên Fusion",
              "Áp dụng thuật toán Tenable VPR xếp ưu tiên theo thực tế khai thác",
              "Phát hiện chứng chỉ hết hạn, cấu hình sai và dịch vụ mở cổng nhạy cảm"
            ],
            fitFor: "Doanh nghiệp có máy chủ công khai, VPN/RDP cần kiểm soát điểm lộ"
          },
          {
            name: "Rà soát & Cảnh báo cùng Chuyên gia",
            tag: "Thành phần 02 · Đã gồm sẵn",
            variant: "base",
            desc: "Đội ngũ chuyên gia Sophos chủ động thông báo lỗ hổng nguy cấp và đồng hành theo dõi lộ trình xử lý.",
            highlights: [
              "Cảnh báo sớm CVE nghiêm trọng ảnh hưởng trực tiếp tới hạ tầng",
              "Chuyên gia rà soát và tư vấn thứ tự khắc phục định kỳ",
              "Xuất báo cáo tuân thủ phục vụ kiểm toán ISO 27001 & PCI-DSS",
              "Liên thông ngữ cảnh rủi ro cho dịch vụ giám sát 24/7 và CISO Advantage"
            ],
            fitFor: "Đội IT kiêm nhiệm thiếu thời gian tự phân tích & lập lịch vá CVE"
          }
        ],
        addons: {
          tone: "prereq",
          badge: "Điều kiện tiên quyết",
          title: "Yêu cầu có sẵn nền tảng Sophos MDR hoặc Sophos MDR Plus",
          detail: "Managed Risk là gói dịch vụ Add-on bổ trợ trực tiếp cho khách hàng đang sử dụng gói giám sát 24/7 Sophos MDR / MDR Plus."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "Tính theo Tổng Users + Servers (Khớp 1:1 với MDR)",
          detail: "Số lượng license Managed Risk khớp trực tiếp tổng số lượng User và Server đang được bảo vệ bởi gói Sophos MDR."
        }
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
      },
      focusStage: {
        tagline: "Điều tra nguyên nhân gốc sự cố (RCA) & ứng cứu máy trạm từ xa không cần VPN",
        tabs: {
          sync: "2. Quy trình Điều tra EDR",
          licensing: "3. Lộ trình & Bản quyền"
        },
        kpis: [
          { value: "Gồm Endpoint", label: "Kế thừa trọn bộ NGAV & Heartbeat" },
          { value: "30 Ngày Cloud", label: "Lưu trữ dữ liệu điều tra mặc định" },
          { value: "Live Response", label: "Truy cập CLI xử lý từ xa không cần VPN" },
          { value: "Sophos AI Core", label: "AI tóm tắt sự cố & phân tích lệnh" }
        ],
        tileDetails: [
          "Dựng đồ thị Root Cause Analysis (RCA) trực quan cho thấy tệp nào tạo ra tiến trình, chỉnh registry hay kết nối ra IP lạ nào.",
          "Live Response mở phiên dòng lệnh từ xa tới máy trạm qua trình duyệt Fusion, giúp IT xử lý sự cố ngay lập tức dù nhân viên ở bất kỳ đâu.",
          "Sophos AI Core hỗ trợ tóm tắt hồ sơ sự cố (AI Case Summary), phân tích dòng lệnh khả nghi (AI Command Analysis) và tìm kiếm ngôn ngữ tự nhiên (AI Search).",
          "Nâng cấp trực tiếp từ Sophos Endpoint bằng License trên cloud, dùng chung 1 Agent nhẹ nhàng không cần cài đặt lại."
        ],
        tileScenarios: [
          "Phát hiện cảnh báo nghi vấn Living-off-the-Land (lạm dụng PowerShell/WMIC): dùng đồ thị RCA để truy ngược chính xác email hay USB khởi nguồn.",
          "Kỹ sư cần xóa tệp độc hại, khởi động lại dịch vụ hoặc thu hồi khóa registry trên máy nhân viên ở chi nhánh xa mà không phải mở VPN.",
          "Sử dụng Live Discover (OSQuery) truy vấn đồng loạt hàng trăm máy trạm xem có máy nào tồn tại phần mềm dễ tổn thương hay tiến trình lạ.",
          "Giám sát cả hành vi bất thường và khai thác lỗ hổng trên môi trường Linux Container ngay trong cùng giao diện Sophos Fusion."
        ],
        syncTitle: "Quy trình Điều tra & Phản ứng Sự cố trên Đầu cuối (EDR)",
        syncSub: "Từ phát hiện ưu tiên bằng AI đến truy vấn OSQuery toàn hệ thống và thực thi ứng cứu từ xa qua Live Response.",
        syncPill: "Root Cause Analysis · OSQuery",
        syncIcons: ["edr", "terminal", "cloud"],
        syncSteps: [
          {
            step: "01",
            role: "Phát hiện & Xếp hạng",
            actor: "AI Prioritization & MITRE ATT&CK",
            detail: "Thu thập sự kiện giàu ngữ cảnh (kể cả Linux Container), gom nhóm cảnh báo tự động và chấm điểm ưu tiên bằng AI."
          },
          {
            step: "02",
            role: "Truy vết nguyên nhân",
            actor: "RCA & Live Discover (OSQuery)",
            detail: "Dựng cây tiến trình gốc RCA, dùng Sophos AI Core tóm tắt hồ sơ sự cố (AI Case Summary) và truy vấn toàn đội máy."
          },
          {
            step: "03",
            role: "Xử lý từ xa",
            actor: "Live Response & Cô lập Thiết bị",
            detail: "Thực thi lệnh CLI từ xa qua Cloud để tiêu diệt tiến trình, thu hồi tệp, siết Adaptive Attack Protection hoặc cô lập mạng."
          }
        ],
        syncNote: "Mọi dữ liệu điều tra được chuẩn hóa trên Sophos Fusion (lưu 30 ngày, mở rộng 1 năm) và sẵn sàng nâng cấp tiếp lên XDR / MDR hoặc gắn AI Defense.",
        archTitle: "Lộ trình 5 Cấp độ Bảo mật 1 Agent — Bậc Điều tra Chủ động",
        archSub: "Kế thừa đầy đủ lớp ngăn chặn của Sophos Endpoint và bổ sung công cụ điều tra chuyên sâu cho đội IT / Security.",
        deployNote: "Chung 1 Agent · Nâng cấp không cần cài lại",
        hardwareBands: [
          { segment: "Cấp 01 · Kế thừa", models: "Sophos Endpoint", scale: "NGAV, CryptoGuard, 60+ Anti-Exploit", throughput: "Đã bao gồm sẵn", barPct: 25 },
          { segment: "Cấp 02 · Điều tra", models: "Sophos EDR", scale: "RCA, Live Discover/Response & AI Core", throughput: "Lưu Cloud 30 ngày", barPct: 50, isCurrent: true },
          { segment: "Cấp 03 · Mở rộng", models: "Sophos XDR", scale: "500+ Tích hợp đa hãng & SOAR", throughput: "Lưu Cloud 90 ngày", barPct: 75 },
          { segment: "Cấp 04 · Dịch vụ", models: "Sophos MDR / Plus", scale: "SOC 24/7 · Bảo hành tới $1M (MDR Plus)", throughput: "Giám sát 24/7/365", barPct: 100 }
        ],
        licMatrixLabel: "Giá trị Nâng cấp từ Endpoint lên Sophos EDR (Chu kỳ 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Nền tảng Kế thừa (Sophos Endpoint)",
            tag: "Đã gồm sẵn",
            variant: "base",
            desc: "Khối phòng thủ ngăn chặn tự động giúp chặn đứng ransomware, exploit và mã độc trước khi bùng phát.",
            highlights: [
              "Deep Learning AI, CryptoGuard chống mã hóa & hoàn nguyên tệp",
              "60+ cơ chế chống khai thác lỗ hổng & Adaptive Attack Protection",
              "Kiểm soát Web, Ứng dụng, Thiết bị ngoại vi & DLP cốt lõi",
              "Tín hiệu Security Heartbeat™ liên thông Firewall & Switch"
            ],
            fitFor: "Bảo vệ phòng ngừa nền tảng trên toàn bộ máy trạm & máy chủ"
          },
          {
            name: "Năng lực Điều tra Sophos EDR",
            tag: "Bổ sung ở bậc EDR",
            variant: "base",
            desc: "Trao cho đội IT/Security khả năng nhìn thấu nguyên nhân gốc, truy vấn OSQuery và xử lý sự cố từ xa.",
            highlights: [
              "Điều tra sự cố chuyên sâu (Case Creation, RCA) & MITRE ATT&CK",
              "Live Discover (SQL/OSQuery) & Live Response CLI không cần VPN",
              "Sophos AI Core: tóm tắt vụ việc, phân tích lệnh & tìm kiếm AI",
              "Giám sát Linux Container & lưu trữ dữ liệu điều tra Cloud 30 ngày"
            ],
            fitFor: "Đội IT/Security muốn chủ động điều tra sự cố thay vì chỉ dừng ở bước chặn"
          }
        ],
        addons: {
          tone: "addon",
          badge: "Tùy chọn mở rộng",
          title: "Lưu trữ Cloud 1 năm & Bảo mật Shadow AI (AI Defense)",
          detail: "Có thể bổ sung gói lưu giữ log điều tra 1 năm hoặc gắn Sophos AI Defense khớp 1:1 User & Server để kiểm soát dùng GenAI."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "User & Server riêng · Nâng thẳng qua License",
          detail: "Tính 1 License/User (tối đa 5 thiết bị cá nhân) + 1 License/Server (1:1); không cần mua riêng Sophos Endpoint trước."
        }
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
      },
      focusStage: {
        tagline: "Giám sát lưu lượng mạng nội bộ (East–West) và thiết bị IoT / OT không cài Agent",
        tabs: {
          sync: "2. Giám sát East–West",
          licensing: "3. Sensor NDR & Phần cứng"
        },
        kpis: [
          { value: "5 AI Engine", label: "Soi lưu lượng mã hóa & bất thường" },
          { value: "SPAN / TAP", label: "Triển khai thụ động không độ trễ" },
          { value: "IoT / OT / CCTV", label: "Bảo vệ thiết bị không cài được Agent" },
          { value: "NDR 5500 1U", label: "Hỗ trợ cổng Copper 1GbE & Fiber 10GbE" }
        ],
        tileDetails: [
          "Phát hiện sớm các kết nối SMB, RDP hoặc quét cổng bất thường di chuyển bên trong LAN / Data Center nơi tường lửa biên không quan sát được.",
          "5 bộ máy phát hiện AI (AI detection engines) phân tích trực tiếp metadata gói tin mã hóa TLS để phát hiện kênh điều khiển C2 mà không cần giải mã tốn tài nguyên.",
          "Giám sát an toàn cho camera an ninh, dây chuyền OT/ICS, máy móc y tế hoặc máy chủ cũ không thể cài phần mềm Endpoint.",
          "Phản chiếu lưu lượng thụ động qua cổng Switch SPAN/TAP (không tác động mạng) hoặc triển khai Passive/Active Inline Hardware Bypass trên NDR 5500."
        ],
        tileScenarios: [
          "Máy tính bị lọt qua VPN hoặc thiết bị lạ cắm vào cổng LAN nội bộ bắt đầu quét máy chủ kế toán bằng SMB/RDP: NDR lập tức báo động.",
          "Thiết bị IoT / Camera bị chiếm quyền điều khiển gửi tín hiệu DGA hoặc liên lạc ngầm về máy chủ C2 qua giao thức HTTPS mã hóa.",
          "Nhà máy sản xuất cần quan sát toàn bộ lưu lượng giữa khu vực IT văn phòng và khu vực máy công nghiệp OT mà không được phép cài agent.",
          "Kết nối telemetry trực tiếp về XDR / MDR và phối hợp Firewall XGS / Switch cô lập phân đoạn vi phạm."
        ],
        syncTitle: "Kiến trúc Giám sát Lưu lượng Nội bộ (East–West) với 5 AI Engine",
        syncSub: "Quan sát toàn bộ điểm mù trong mạng LAN, Data Center và hạ tầng IoT/OT mà không ảnh hưởng hiệu năng truyền tải.",
        syncPill: "Không Agent · Phân tích TLS AI",
        syncIcons: ["ndr", "radar", "next-gen-siem"],
        syncSteps: [
          {
            step: "01",
            role: "Thu nhận lưu lượng",
            actor: "Cổng SPAN/TAP hoặc NDR 5500 Bypass",
            detail: "Thu nhận bản sao lưu lượng nội bộ qua SPAN/TAP (không tạo độ trễ mạng) hoặc triển khai qua cặp cổng Hardware Bypass trên NDR 5500 Copper/Fiber."
          },
          {
            step: "02",
            role: "Phân tích 5 AI Engine",
            actor: "Sophos NDR Detection Engines",
            detail: "Phát hiện lây lan ngang SMB/RDP, kênh C2 ẩn trong lưu lượng mã hóa TLS, tên miền DGA và dấu hiệu rò rỉ dữ liệu."
          },
          {
            step: "03",
            role: "Điều tra & Chặn",
            actor: "XDR / MDR & IDS/IPS Active Inline",
            detail: "Đẩy cảnh báo vào Unified Context Lake cho XDR/MDR điều tra đồng thời chặn chủ động (nếu dùng gói NDR 5500 IDS/IPS)."
          }
        ],
        syncNote: "Triển khai độc lập trên Sophos Fusion hoặc tích hợp sâu cùng Sophos Firewall, Switch, XDR và MDR để khép kín tầm nhìn mạng + đầu cuối.",
        archTitle: "Tùy chọn Sensor Máy ảo & Phần cứng Chuyên dụng Sophos NDR 5500",
        archSub: "Linh hoạt triển khai bằng Sensor ảo hóa (VM/AWS) cho chi nhánh hoặc thiết bị 1U NDR 5500 tại Core / Data Center.",
        deployNote: "Độc lập hoàn toàn · Hoặc gắn thêm cho XDR/MDR",
        hardwareBands: [
          { segment: "Ảo hóa & Cloud", models: "Sensor Máy ảo (VM)", scale: "VMware, Hyper-V, KVM & AWS", throughput: "Linh hoạt đa chi nhánh", barPct: 50 },
          { segment: "Phần cứng Đồng", models: "NDR 5500 Copper", scale: "1U (XGS 5580), 2×2TB NVMe SSD", throughput: "2×4 cổng 1-GbE Bypass", barPct: 80 },
          { segment: "Phần cứng Quang", models: "NDR 5500 Fiber", scale: "1U (XGS 5580), 2×2TB NVMe SSD", throughput: "2×2 cổng 10-GbE SFP+ Bypass", barPct: 100 },
          { segment: "Kiến trúc Cổng", models: "3 Chế độ Triển khai", scale: "SPAN/TAP · Passive Inline · Active Inline", throughput: "Dual hot-swap PSU", barPct: 90 }
        ],
        licMatrixLabel: "Cấu trúc Bản quyền & Thiết bị Sophos NDR (Chu kỳ 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Bản quyền Sophos NDR",
            tag: "Bản quyền Phần mềm",
            variant: "base",
            desc: "Gói phần mềm & AI Engine phân tích lưu lượng nội bộ chạy độc lập hoặc bổ trợ trực tiếp cho XDR/MDR.",
            highlights: [
              "5 AI detection engine soi lưu lượng mã hóa & lây lan ngang",
              "Giám sát không agent cho camera, IoT, thiết bị y tế & dây chuyền OT",
              "Đã bao gồm bản Sensor VM (VMware, Hyper-V, KVM, AWS) trong gói NDR",
              "Vận hành độc lập trên Fusion hoặc đồng bộ trực tiếp Context Lake"
            ],
            fitFor: "Nhà máy, bệnh viện, ngân hàng, Data Center có nhiều thiết bị không cài Agent"
          },
          {
            name: "Phần cứng NDR 5500 & IDS/IPS Inline",
            tag: "Tùy chọn Phần cứng DC",
            variant: "base",
            desc: "Cụm phần cứng rack 1U hiệu năng cao kèm nguồn dự phòng đôi và tùy chọn chặn chủ động Active Inline.",
            highlights: [
              "Khung phần cứng XGS 5580 + 2×2 TB NVMe SSD & Dual PSU",
              "Tùy chọn 2× Flexi Port Bypass (4×1GbE Copper hoặc 2×10GbE SFP+)",
              "Triển khai cùng gói Sophos NDR (User+Server) & bắt buộc Enhanced Support",
              "Tùy chọn NDR 5500 IDS/IPS chặn xâm nhập chủ động (Active Inline)"
            ],
            fitFor: "Data Center / Core Campus băng thông cao hoặc cần chặn IPS Inline"
          }
        ],
        addons: {
          tone: "addon",
          badge: "Tùy chọn chặn chủ động",
          title: "NDR 5500 IDS/IPS (Active Inline) & Enhanced Support",
          detail: "Chuyển từ giám sát thụ động SPAN/TAP sang chặn xâm nhập theo chữ ký ngay trên cổng Hardware Bypass của thiết bị NDR 5500."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "Theo Tổng Users + Servers · Không bắt buộc XDR/MDR trước",
          detail: "Có thể mua độc lập tính theo tổng User + Server, hoặc ghép khớp quy mô với hệ thống XDR/MDR đang vận hành."
        }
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
      },
      focusStage: {
        tagline: "Hợp nhất dữ liệu đa hãng Secureworks Taegis™ & tự động hóa điều tra SOAR",
        tabs: {
          sync: "2. Tương quan Đa lớp XDR",
          licensing: "3. Lộ trình & Bản quyền"
        },
        kpis: [
          { value: "500+ Tích hợp", label: "Firewall, Cloud, Email & Identity" },
          { value: "90 Ngày Cloud", label: "Lưu trữ Unified Context Lake" },
          { value: "Gồm Endpoint + EDR", label: "Chung 1 Agent · Không mua chồng" },
          { value: "Secureworks Taegis™", label: "AI Assistant & SOAR Playbooks" }
        ],
        tileDetails: [
          "Kết nối dữ liệu từ Microsoft, CrowdStrike, Palo Alto, Fortinet, Okta, AWS/Azure/GCP cùng hệ sinh thái Sophos về một đầu mối để tương quan cùng Endpoint.",
          "Trợ lý Sophos AI Assistant tự động tóm tắt chuỗi tấn công đa lớp, giảm tải thao tác viết truy vấn phức tạp cho đội SOC.",
          "Kích hoạt Playbook tự động SOAR: vừa cô lập máy trạm trên Endpoint, vừa khóa phiên Microsoft 365 / Entra ID và chặn IP tại Firewall.",
          "Lưu trữ 90 ngày dữ liệu trên Unified Context Lake; hỗ trợ gói mở rộng lưu trữ 1 năm hoặc nâng cấp Next-Gen SIEM (13 tháng – 10 năm) khi cần kiểm toán."
        ],
        tileScenarios: [
          "Tin tặc dùng mật khẩu lộ lọt đăng nhập M365 rồi tải mã độc về laptop: XDR xâu chuỗi cảnh báo Identity + Email + Endpoint thành 1 sự cố duy nhất.",
          "Doanh nghiệp dùng Firewall hãng khác nhưng muốn gom nhật ký cùng Sophos Endpoint vào 1 màn hình điều tra SOC tập trung.",
          "Thực thi kịch bản phản ứng tức thì qua M365 Response Actions: vô hiệu hóa tài khoản Entra ID và thu hồi token đăng nhập khi phát hiện tấn công.",
          "Đội SOC xuất dữ liệu điều tra pháp y (Forensic Export) và tái sử dụng cùng Context Lake khi mở rộng Next-Gen SIEM."
        ],
        syncTitle: "Tương quan Đa miền & Tự động hóa SOAR trên Unified Context Lake",
        syncSub: "Hợp nhất sức mạnh Endpoint + EDR với 500+ nguồn bảo mật đa hãng trên nền tảng Secureworks Taegis™.",
        syncPill: "Powered by Secureworks",
        syncIcons: ["plug", "xdr", "shield"],
        syncSteps: [
          {
            step: "01",
            role: "Thu thập đa miền",
            actor: "Endpoint + 500+ Tích hợp Đa hãng",
            detail: "Đưa dữ liệu từ Sophos cùng Microsoft, Fortinet, Palo Alto, Okta, AWS/Azure/GCP vào Unified Context Lake 90 ngày."
          },
          {
            step: "02",
            role: "Tương quan AI",
            actor: "Cross-Product XDR & AI Assistant",
            detail: "Tự động ghép nối sự kiện rời rạc xuyên biên mạng–danh tính–đầu cuối thành chuỗi tấn công hoàn chỉnh."
          },
          {
            step: "03",
            role: "Phản ứng SOAR",
            actor: "SOAR Playbooks & M365 Actions",
            detail: "Thực thi phản ứng đa lớp: cô lập máy trạm, khóa tài khoản Entra ID/M365, chặn IP độc hại và xuất dữ liệu Forensic."
          }
        ],
        syncNote: "Sophos XDR là gói nền tảng mở đường để bổ sung Next-Gen SIEM (lưu 13 tháng–10 năm), AI Defense, ITDR và Sophos NDR.",
        archTitle: "Lộ trình 5 Cấp độ Bảo mật 1 Agent — Hợp nhất XDR Đa miền",
        archSub: "Bao gồm sẵn Sophos Endpoint và Sophos EDR trên 1 Agent duy nhất, không cần mua rời từng lớp.",
        deployNote: "Context Lake 90 ngày · 500+ Kết nối chuẩn hóa",
        hardwareBands: [
          { segment: "Cấp 01 · Kế thừa", models: "Sophos Endpoint", scale: "NGAV, CryptoGuard & Heartbeat", throughput: "Đã bao gồm sẵn", barPct: 25 },
          { segment: "Cấp 02 · Kế thừa", models: "Sophos EDR", scale: "RCA, Live Discover & Live Response", throughput: "Đã bao gồm sẵn", barPct: 50 },
          { segment: "Cấp 03 · Đa miền", models: "Sophos XDR", scale: "500+ Tích hợp, AI Assistant & SOAR", throughput: "Context Lake 90d", barPct: 75, isCurrent: true },
          { segment: "Cấp 04 · Dịch vụ", models: "Sophos MDR / Plus", scale: "SOC 24/7 · Bảo hành tới $1M (MDR Plus)", throughput: "Vận hành thuê ngoài", barPct: 100 }
        ],
        licMatrixLabel: "Bước nhảy từ EDR lên Sophos XDR (Chu kỳ 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Nền tảng Kế thừa (Endpoint + EDR)",
            tag: "Đã gồm sẵn",
            variant: "base",
            desc: "Cung cấp toàn bộ lớp phòng vệ chủ động và bộ công cụ điều tra sâu trực tiếp trên máy trạm và máy chủ.",
            highlights: [
              "Toàn bộ NGAV, CryptoGuard, 60+ Anti-Exploit & Heartbeat™",
              "Root Cause Analysis (RCA), Live Discover & Live Response CLI",
              "Sophos AI Core & giám sát Linux Container",
              "Quản trị chung 1 Agent nhẹ nhàng trên Sophos Fusion"
            ],
            fitFor: "Bảo vệ và điều tra sự cố giới hạn trong phạm vi thiết bị đầu cuối"
          },
          {
            name: "Mở rộng Đa miền Sophos XDR",
            tag: "Mở rộng ở bậc XDR",
            variant: "base",
            desc: "Mở rộng tầm nhìn ra ngoài thiết bị đầu cuối tới 500+ hệ thống Firewall, Email, Identity và Cloud.",
            highlights: [
              "Tích hợp Secureworks Taegis™ với 500+ đầu nối đa hãng",
              "Phát hiện & tương quan chéo sự kiện ngoài phạm vi Endpoint",
              "Sophos AI Assistant, SOAR Playbooks & M365 Response Actions",
              "Unified Context Lake lưu 90 ngày & Forensic Data Export"
            ],
            fitFor: "Doanh nghiệp có đội IT/SOC nội bộ vận hành môi trường đa hãng"
          }
        ],
        addons: {
          tone: "addon",
          badge: "Hệ sinh thái mở rộng",
          title: "Next-Gen SIEM, AI Defense, Sophos ITDR & Sophos NDR",
          detail: "Mở rộng lưu trữ Cloud 1 năm hoặc 13 tháng–10 năm với Next-Gen SIEM, quản trị Shadow AI và bổ sung giám sát danh tính/mạng LAN."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "User & Server riêng · Bao gồm trọn bộ Endpoint + EDR",
          detail: "Mua bậc Sophos XDR theo User (tối đa 5 thiết bị cá nhân) và Server (1:1), không phát sinh chi phí Endpoint hay EDR riêng."
        }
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