window.SP = window.SP || {};

window.SP.PRODUCTS_LEFT = [
  {
    id: "sophos-ai-defense",
    wheelOrder: 8,
    showOnWheel: true,
    brandPrefix: "SOPHOS",
    name: "AI DEFENSE",
    fullName: "Sophos AI Defense",
    poweredBy: "",
    iconKey: "ai-defense",
    category: "governance",
    productType: "Quản trị & bảo mật ứng dụng AI doanh nghiệp (AI Governance & Security)",
    deploymentModels: [
      "Quản lý tập trung trên Sophos Fusion",
      "Chính sách tích hợp trình duyệt & điểm cuối (qua nền tảng EDR / XDR / MDR)",
      "Giám sát công cụ GenAI, tiện ích mở rộng trình duyệt và AI agent ngoài kiểm soát"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["shadow-ai", "compliance", "vciso-risk"],
    productUseCases: [
      {
        title: "Khám phá Shadow AI đang hoạt động trong doanh nghiệp",
        scenario:
          "Nhận diện tự động các công cụ GenAI không được phê duyệt, tiện ích mở rộng trình duyệt (browser extensions), chatbot LLM và AI agent mà nhân viên sử dụng trên thiết bị."
      },
      {
        title: "Áp dụng chính sách sử dụng AI theo phòng ban & mức rủi ro",
        scenario:
          "Thiết lập quy tắc Cho phép có giám sát, Cảnh báo hướng dẫn người dùng hoặc Chặn các công cụ AI không đáp ứng tiêu chuẩn bảo mật của tổ chức."
      },
      {
        title: "Giảm nguy cơ rò rỉ dữ liệu nội bộ khi nhập prompt AI",
        scenario:
          "Kiểm soát hành vi dán mã nguồn, số liệu tài chính hoặc dữ liệu khách hàng lên các nền tảng AI công cộng chưa được phê duyệt."
      }
    ],
    shortSummary:
      "Nhận diện việc sử dụng Shadow AI trong tổ chức (công cụ GenAI, tiện ích mở rộng trình duyệt và AI agent ngoài phạm vi quản lý) và áp dụng chính sách sử dụng an toàn nhằm giảm rủi ro rò rỉ dữ liệu nhạy cảm.",
    positioning: {
      headline: "Hiển thị Shadow AI và thiết lập ranh giới sử dụng GenAI an toàn",
      whereItFits:
        "Lớp quản trị và kiểm soát hành vi tương tác với GenAI (chatbot LLM, browser extensions, AI coding assistants và AI agent) gắn trên nền tảng Sophos EDR, XDR hoặc MDR / MDR Plus.",
      idealCustomer:
        "Tổ chức có nhân viên sử dụng công cụ GenAI trong công việc hằng ngày, đội phát triển phần mềm dùng trợ lý viết code, hoặc doanh nghiệp cần minh bạch dữ liệu để đáp ứng ISO 27001 và chính sách nội bộ."
    },
    strengths: [
      "Tăng khả năng quan sát Shadow AI: thống kê các công cụ GenAI không được phê duyệt, tiện ích mở rộng trình duyệt, ứng dụng LLM và AI agent đang hoạt động ngoài danh mục quản lý của IT.",
      "Thiết lập chính sách phân cấp theo nhóm người dùng: cho phép có ghi nhận, hiển thị cảnh báo nhắc nhở, hoặc chặn các dịch vụ AI chưa đạt chuẩn bảo mật.",
      "Giảm nguy cơ lộ lọt thông tin nhạy cảm (dữ liệu khách hàng, mã nguồn, tài liệu nội bộ) khi nhân viên nhập nội dung vào các công cụ AI công cộng.",
      "Đưa tín hiệu rủi ro sử dụng AI về Unified Context Lake để theo dõi tập trung cùng sự kiện từ Endpoint, XDR hoặc MDR.",
      "Định hướng nhân viên chuyển sang các nền tảng AI được phê duyệt thay vì áp dụng biện pháp cấm cứng nhắc."
    ],
    requiresBefore: ["sophos-edr", "sophos-xdr", "sophos-mdr"],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "Add-on · Quản trị Shadow AI",
      coreSectionLabel: "Kiểm soát ứng dụng GenAI",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      coreChips: [
        "Khám phá Shadow AI",
        "Chatbot & LLM",
        "Tiện ích trình duyệt",
        "AI Agent & Coding"
      ],
      standoutTiles: [
        { icon: "radar", title: "Thống kê Shadow AI", sub: "Nhận diện công cụ AI ngoài danh mục IT" },
        { icon: "lock", title: "Ngăn rò rỉ qua Prompt", sub: "Kiểm soát dán mã nguồn & dữ liệu nội bộ" },
        { icon: "shield", title: "Chính sách phân cấp", sub: "Ghi nhận, cảnh báo hoặc chặn theo nhóm" },
        { icon: "next-gen-siem", title: "Về Context Lake", sub: "Theo dõi tập trung cùng EDR / XDR / MDR" }
      ],
      problemSolved: "Phát hiện nhân viên dùng công cụ GenAI/tiện ích ngoài kiểm soát (Shadow AI) và ngăn rò rỉ dữ liệu qua prompt.",
      bestFor: "Tổ chức có nhân sự dùng chatbot AI, trợ lý lập trình cần kiểm soát rò rỉ mã nguồn & dữ liệu khách hàng.",
      pricingSummary: "Add-on khớp 1:1 User & Server với nền tảng EDR, XDR hoặc MDR hiện có · Quản trị tập trung.",
      keyHighlights: [
        "Thống kê tự động công cụ GenAI, tiện ích trình duyệt và AI agent đang hoạt động ngoài danh mục IT.",
        "Áp dụng chính sách linh hoạt theo phòng ban: ghi nhận, cảnh báo hướng dẫn hoặc chặn công cụ rủi ro.",
        "Hạn chế dán dữ liệu tài chính, mã nguồn và tài liệu nội bộ lên các dịch vụ AI công cộng."
      ],
      quickLinks: {
        licensing: { pillar: "secops", tierIdx: 1, label: "Xem nền tảng EDR/XDR (Tab 3)" },
        bom: { label: "Lập BOM (Tab 6)" }
      },
      focusStage: {
        tagline: "Khám phá Shadow AI, kiểm soát rủi ro qua Prompt & chính sách GenAI",
        tabs: {
          sync: "2. Kiểm soát Shadow AI",
          licensing: "3. Phạm vi & Cấp phép"
        },
        kpis: [
          { value: "Shadow AI", label: "Thống kê công cụ AI ngoài IT" },
          { value: "Kiểm soát Prompt", label: "Giảm nguy cơ rò rỉ dữ liệu" },
          { value: "GenAI & Agent", label: "Chatbot · Extension · Coding · AI Agent" },
          { value: "Khớp 1:1", label: "Theo User & Server EDR/XDR/MDR" }
        ],
        tileDetails: [
          "Nhận diện tự động các ứng dụng AI web, mô hình LLM, tiện ích trình duyệt và AI Coding Agent đang chạy trong doanh nghiệp.",
          "Giảm nguy cơ nhân viên vô tình dán mã nguồn độc quyền, báo cáo tài chính hay dữ liệu khách hàng vào khung chat công cụ AI công cộng.",
          "Áp dụng chính sách linh hoạt theo từng phòng ban: chỉ ghi nhận kiểm toán, hiện cảnh báo hướng dẫn hoặc chặn hoàn toàn công cụ rủi ro.",
          "Tổng hợp nhật ký rủi ro Shadow AI về trực tiếp Unified Context Lake trên Sophos Fusion để theo dõi cùng EDR/XDR/MDR."
        ],
        tileScenarios: [
          "Ban lãnh đạo lo ngại nhân sự kỹ thuật dùng trợ lý lập trình AI miễn phí gây lộ mã nguồn sản phẩm cốt lõi.",
          "Phòng nhân sự hoặc tài chính cài tiện ích trình duyệt mở rộng tích hợp AI chưa được phê duyệt để tóm tắt hồ sơ nội bộ.",
          "Doanh nghiệp vẫn cho phép dùng AI đã cấp phép chính thức nhưng bật cảnh báo khi người dùng thao tác trên dịch vụ không kiểm soát.",
          "Bổ sung bằng chứng kiểm soát sử dụng AI vào báo cáo tuân thủ ISO 27001 cùng Sophos CISO Advantage."
        ],
        syncTitle: "Kiểm soát Shadow AI & Giảm Rủi ro Dữ liệu qua Prompt",
        syncSub: "Kích hoạt trên nền tảng Sophos EDR/XDR/MDR sẵn có và tổng hợp tín hiệu về Unified Context Lake.",
        syncPill: "Add-on EDR / XDR / MDR",
        syncIcons: ["ai-defense", "lock", "next-gen-siem"],
        syncSteps: [
          {
            step: "01",
            role: "Khám phá Shadow AI",
            actor: "AI Discovery trên nền EDR/XDR/MDR",
            detail: "Tự động thống kê công cụ GenAI, tiện ích trình duyệt, chatbot và AI Agent đang hoạt động theo từng phòng ban."
          },
          {
            step: "02",
            role: "Chính sách dùng GenAI",
            actor: "Ghi nhận · Cảnh báo · Chặn",
            detail: "Kiểm soát thao tác dán dữ liệu nhạy cảm, mã nguồn lên dịch vụ AI công cộng theo mức độ rủi ro."
          },
          {
            step: "03",
            role: "Hợp nhất Context Lake",
            actor: "EDR / XDR / MDR & GRC",
            detail: "Đẩy sự kiện về bảng điều khiển Sophos Fusion thống nhất và bổ trợ báo cáo tuân thủ cho CISO Advantage."
          }
        ],
        syncNote: "Kích hoạt trên nền tảng Sophos EDR, XDR hoặc MDR hiện hữu (kết hợp tiện ích trình duyệt khi cần kiểm soát web prompt và phối hợp Workspace Protection).",
        archTitle: "Phạm vi Kiểm soát Ứng dụng AI Doanh nghiệp (AI Governance & Security)",
        archSub: "Quản trị trọn vẹn xu hướng nhân sự dùng AI sáng tạo mà không cản trở năng suất làm việc hợp lệ.",
        deployNote: "Kích hoạt trên nền EDR/XDR/MDR · Quản trị tại Fusion",
        hardwareBands: [
          { segment: "Khám phá & Thống kê", models: "Shadow AI Discovery", scale: "Nhận diện công cụ AI ngoài danh mục", throughput: "Theo phòng ban & User", barPct: 100 },
          { segment: "Dịch vụ hội thoại", models: "Chatbot & Nền tảng LLM", scale: "Kiểm soát dán dữ liệu nhạy cảm", throughput: "Cảnh báo hoặc Chặn", barPct: 90 },
          { segment: "Tiện ích mở rộng", models: "Browser Extensions", scale: "Phát hiện add-on AI trình duyệt", throughput: "Giảm rủi ro rò rỉ", barPct: 80 },
          { segment: "Lập trình & Tự động", models: "AI Agent & Coding", scale: "Bảo vệ mã nguồn nội bộ", throughput: "Chính sách phân cấp", barPct: 85 }
        ],
        licMatrixLabel: "2 Nhóm Năng lực trong Gói Add-on Sophos AI Defense (12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Kiểm soát Shadow AI & Rủi ro Prompt",
            tag: "Đã gồm trong Add-on",
            variant: "base",
            desc: "Cung cấp bộ công cụ thống kê, cảnh báo và giảm nguy cơ rò rỉ dữ liệu qua các dịch vụ AI công cộng.",
            highlights: [
              "Tự động khám phá dịch vụ GenAI, LLM & AI extension đang sử dụng",
              "Giảm nguy cơ dán mã nguồn, số liệu tài chính, hồ sơ khách hàng vào prompt",
              "Thiết lập chính sách linh hoạt: Ghi nhận, Cảnh báo hoặc Chặn",
              "Vận hành trên nền Agent Sophos sẵn có (kèm tiện ích trình duyệt nếu cần)"
            ],
            fitFor: "Doanh nghiệp có đội lập trình, tài chính, kinh doanh sử dụng nhiều AI"
          },
          {
            name: "Liên thông Context Lake & Tuân thủ",
            tag: "Đã gồm trong Add-on",
            variant: "base",
            desc: "Kết nối trực tiếp dữ liệu hành vi AI vào hạ tầng SecOps và báo cáo quản trị rủi ro.",
            highlights: [
              "Ghi nhận mọi cảnh báo sử dụng AI rủi ro vào Unified Context Lake",
              "Quản trị chung bảng điều khiển cùng EDR, XDR hoặc MDR / MDR Plus",
              "Hỗ trợ đáp ứng yêu cầu kiểm soát dữ liệu tiêu chuẩn ISO 27001",
              "Phối hợp Protected Browser & CISO Advantage kiểm soát toàn diện"
            ],
            fitFor: "Tổ chức đang dùng Sophos EDR/XDR/MDR muốn mở rộng quản trị rủi ro AI"
          }
        ],
        addons: {
          tone: "prereq",
          badge: "Điều kiện tiên quyết",
          title: "Bắt buộc có nền tảng Sophos EDR, XDR hoặc MDR / MDR Plus",
          detail: "Sophos AI Defense hoạt động như gói Add-on trực tiếp trên nền tảng EDR, XDR hoặc dịch vụ 24/7 MDR."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "Khớp 1:1 theo Tổng Users + Servers của gói nền tảng",
          detail: "Số lượng license AI Defense bằng đúng tổng Users + Servers của gói EDR, XDR hoặc MDR hiện hữu."
        }
      }
    },
    synchronizedWith: [],
    syncStory:
      "Hoạt động trên nền tảng Sophos EDR / XDR / MDR, Sophos AI Defense chia sẻ dữ liệu nhận diện ứng dụng và AI agent với Unified Context Lake; khi kết hợp cùng Sophos Workspace Protection và CISO Advantage, tổ chức có thêm cơ chế thực thi trên trình duyệt và số liệu đưa vào báo cáo quản trị rủi ro.",
    licensing: {
      model: "Gói bổ sung (Add-on)",
      packages: [
        "Sophos AI Defense (phát hiện & kiểm soát Shadow AI, browser extensions, AI agent)"
      ],
      prerequisites:
        "Bắt buộc có Sophos EDR, XDR hoặc MDR / MDR Plus trước (khớp 1:1 User và Server).",
      metric:
        "Theo User và Server khớp 1:1 với gói nền tảng."
    }
  },
  {
    id: "sophos-switch",
    wheelOrder: 9,
    showOnWheel: true,
    brandPrefix: "SOPHOS",
    name: "SWITCH",
    fullName: "Sophos Switch",
    poweredBy: "",
    iconKey: "switch",
    category: "network",
    productType: "Thiết bị chuyển mạch lớp truy cập quản lý cloud (Cloud-Managed Access Switch)",
    deploymentModels: [
      "Phần cứng Switch 8 / 24 / 48 cổng (tùy chọn PoE / PoE+)",
      "Quản trị tập trung trên Sophos Fusion qua gói Support and Services hoặc Web UI/CLI cục bộ"
    ],
    targetSegments: ["SMB", "Mid-Market", "MSP"],
    useCases: ["hybrid-work"],
    productUseCases: [
      {
        title: "Cấp mạng truy cập LAN & nguồn PoE/PoE+ cho thiết bị văn phòng",
        scenario:
          "Kết nối máy trạm, camera an ninh, điện thoại IP và cấp nguồn trực tiếp cho Access Point Wi-Fi qua các mẫu switch 8, 24 hoặc 48 cổng."
      },
      {
        title: "Phân đoạn VLAN, xác thực 802.1X & bảo vệ lớp truy cập",
        scenario:
          "Tách biệt lưu lượng giữa mạng nhân viên, thiết bị IoT và hệ thống nội bộ; áp dụng kiểm soát DHCP Snooping và ARP Inspection ở Layer 2."
      },
      {
        title: "Quản trị & cập nhật cấu hình switch đa chi nhánh từ xa",
        scenario:
          "Theo dõi trạng thái từng cổng mạng, cấu hình VLAN và xử lý sự cố tập trung trên Sophos Fusion mà không cần kỹ sư tới tận chi nhánh."
      }
    ],
    shortSummary:
      "Thiết bị chuyển mạch lớp truy cập quản trị tập trung trên Sophos Fusion và kết nối Security Heartbeat™ để tự động cô lập cổng mạng khi phát hiện thiết bị nhiễm mã độc.",
    positioning: {
      headline: "Chuyển mạch mạng lớp truy cập — Tự động cô lập thiết bị rủi ro tại Layer 2",
      whereItFits:
        "Lớp kết nối mạng nội bộ có dây tại văn phòng và chi nhánh, hợp nhất quản lý Switch cùng Firewall và Wireless trên bảng điều khiển Sophos Fusion.",
      idealCustomer:
        "Doanh nghiệp vừa và nhỏ, hệ thống chuỗi cửa hàng, trường học, phòng khám hoặc MSP muốn chuẩn hóa hạ tầng mạng chi nhánh và vận hành từ xa."
    },
    strengths: [
      "Tích hợp Synchronized Security ở tầng LAN: phối hợp tín hiệu Security Heartbeat™ (khi dùng cùng Endpoint/Firewall) để tự động hạn chế hoặc cô lập cổng mạng của thiết bị bất thường.",
      "Ngăn chặn kẻ tấn công lây lan ngang (lateral movement) giữa các máy trong cùng phân đoạn mạng nội bộ nơi lưu lượng không đi qua tường lửa biên.",
      "Triển khai và quản lý cấu hình nhiều chi nhánh tập trung từ xa qua Sophos Fusion thông qua gói Switch Support and Services.",
      "Cung cấp các phiên bản 8, 24 và 48 cổng với tùy chọn cấp nguồn PoE/PoE+ cho Access Point Wi-Fi, camera IP và điện thoại văn phòng.",
      "Trang bị các tính năng mạng lớp truy cập tiêu chuẩn như VLAN, QoS, STP, Link Aggregation và xác thực cổng 802.1X."
    ],
    requiresBefore: [],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "Phần cứng 8/24/48 cổng + Cloud",
      coreSectionLabel: "Tính năng Switch lớp truy cập",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      coreChips: [
        "VLAN & QoS",
        "Xác thực 802.1X",
        "PoE / PoE+",
        "DHCP Snooping & ARP",
        "LACP / STP"
      ],
      standoutTiles: [
        { icon: "heartbeat", title: "Cô lập tại Layer 2", sub: "Tự chuyển VLAN khi Heartbeat Đỏ" },
        { icon: "cloud", title: "Quản trị Cloud tập trung", sub: "Cấu hình nhiều chi nhánh từ xa" },
        { icon: "firewall", title: "Đồng bộ Hạ tầng mạng", sub: "Quản lý chung Firewall & Wi-Fi AP6" },
        { icon: "cpu", title: "Linh hoạt 8 / 24 / 48 cổng", sub: "Cấp nguồn PoE+ cho AP, Camera, IP Phone" }
      ],
      problemSolved: "Cung cấp switch lớp truy cập quản trị cloud và tự cô lập cổng mạng LAN khi máy trạm nhiễm mã độc.",
      bestFor: "Văn phòng, chuỗi chi nhánh, trường học muốn đồng bộ hạ tầng Firewall – Switch – Wi-Fi tập trung.",
      pricingSummary: "Phần cứng 8/24/48 cổng (tùy chọn PoE/PoE+) + gói Support and Services quản trị cloud.",
      keyHighlights: [
        "Phối hợp Security Heartbeat™ tự động chuyển cổng máy nhiễm mã độc sang VLAN cô lập tại Layer 2.",
        "Cấu hình VLAN, 802.1X, PoE/PoE+ cho nhiều chi nhánh từ xa mà không cần kỹ sư trực tại chỗ.",
        "Vận hành thống nhất cùng Sophos Firewall và Sophos Wireless trên giao diện Sophos Fusion."
      ],
      quickLinks: {
        bom: { label: "Lập BOM (Tab 6)" }
      },
      focusStage: {
        tagline: "Switch lớp truy cập quản trị Cloud & tự cô lập cổng ở Layer 2",
        tabs: {
          sync: "2. Cô lập Mạng Lớp 2",
          licensing: "3. Phần cứng & Dịch vụ Cloud"
        },
        kpis: [
          { value: "8 / 24 / 48 Cổng", label: "Linh hoạt mọi quy mô tầng truy cập" },
          { value: "PoE / PoE+", label: "Cấp nguồn Wi-Fi AP6, Camera, IP Phone" },
          { value: "Access L2 & 802.1X", label: "VLAN, QoS, DHCP Snooping & LACP" },
          { value: "Heartbeat Đỏ", label: "Tự động chuyển cổng vào VLAN cách ly" }
        ],
        tileDetails: [
          "Khi kết hợp Sophos Endpoint và Firewall, máy chuyển Security Heartbeat™ Đỏ có thể tự động bị đẩy sang VLAN cô lập tại Layer 2.",
          "Triển khai và cập nhật cấu hình VLAN, QoS, PoE cho hàng chục văn phòng chi nhánh ngay trên đám mây không cần kỹ sư tới tận nơi.",
          "Quản trị đồng bộ một màn hình duy nhất cùng Sophos Firewall và Access Point AP6 trên bảng điều khiển Sophos Fusion.",
          "Đầy đủ các model 8, 24 và 48 cổng kèm tùy chọn cấp nguồn PoE/PoE+ giảm thiểu dây nguồn rườm rà."
        ],
        tileScenarios: [
          "Một máy trạm bị nhiễm mã độc đang quét mạng LAN: khi kết hợp Endpoint & Firewall, cổng switch tự cách ly sang VLAN riêng theo chính sách.",
          "Chuỗi bán lẻ hoặc chi nhánh mở điểm mới: IT chuẩn hóa và đồng bộ mẫu VLAN cho AP6, POS và Camera từ xa trên Sophos Fusion.",
          "Bật xác thực 802.1X, DHCP Snooping & ARP Inspection chặn thiết bị lạ cắm chui vào cổng mạng hành lang hoặc phòng họp.",
          "Quản trị viên theo dõi trạng thái từng cổng, tải PoE và xử lý sự cố switch chi nhánh tập trung từ xa qua Sophos Fusion."
        ],
        syncTitle: "Cơ chế Tự động Cô lập tại Layer 2 cùng Security Heartbeat™",
        syncSub: "Biến lớp chuyển mạch truy cập thành cánh tay nối dài của Firewall và Endpoint để chặn đứng lây lan nội bộ.",
        syncPill: "Tự động cô lập cổng Layer 2",
        syncIcons: ["switch", "heartbeat", "firewall"],
        syncSteps: [
          {
            step: "01",
            role: "Phát hiện mối đe dọa",
            actor: "Sophos Endpoint / 802.1X",
            detail: "Máy trạm phát tín hiệu Security Heartbeat™ Đỏ hoặc thiết bị lạ không vượt qua kiểm tra xác thực 802.1X."
          },
          {
            step: "02",
            role: "Cách ly tại cổng LAN",
            actor: "Sophos Switch (Layer 2)",
            detail: "Tự động chuyển cổng kết nối sang VLAN cô lập ngay tại tầng switch, chặn đứng lưu lượng giữa các máy cùng lớp mạng."
          },
          {
            step: "03",
            role: "Đồng bộ Hạ tầng",
            actor: "Sophos Firewall & AP6 trên Fusion",
            detail: "Quản trị viên giám sát toàn cảnh Firewall – Switch – Wi-Fi tập trung và khôi phục cổng khi thiết bị sạch."
          }
        ],
        syncNote: "Kết hợp trọn bộ cùng Sophos Firewall XGS và Access Point AP6 tạo thành hạ tầng mạng doanh nghiệp đồng bộ quản lý Cloud.",
        archTitle: "Các Dòng Cấu hình Phần cứng & Tính năng Lớp Truy cập Sophos Switch",
        archSub: "Đáp ứng linh hoạt từ văn phòng nhỏ, tủ rack tầng làm việc đến cụm thiết bị mật độ cao PoE+ cho AP6 & Camera.",
        deployNote: "Quản trị tập trung Cloud · Web UI / CLI độc lập",
        hardwareBands: [
          { segment: "Văn phòng nhỏ", models: "Dòng 8 Cổng", scale: "Gọn nhẹ · Tùy chọn PoE/PoE+", throughput: "Access Edge & Chi nhánh", barPct: 35 },
          { segment: "Tầng văn phòng", models: "Dòng 24 Cổng", scale: "Rack 1U · Tùy chọn PoE+", throughput: "Máy trạm + AP6 + Camera", barPct: 70 },
          { segment: "Mật độ cao", models: "Dòng 48 Cổng", scale: "Tòa nhà / Nhà xưởng / Trường học", throughput: "Tùy chọn PoE / PoE+", barPct: 100 },
          { segment: "Tính năng Chuyển mạch", models: "Access Switch", scale: "VLAN, QoS, 802.1X, LACP / STP", throughput: "DHCP Snooping & ARP", barPct: 85 }
        ],
        licMatrixLabel: "Thành phần Đầu tư Sophos Switch (Phần cứng + Gói Support)",
        licenseTiers: [
          {
            name: "Phần cứng Sophos Switch",
            tag: "Mua 1 lần",
            variant: "base",
            desc: "Thiết bị chuyển mạch lớp truy cập với các tính năng bảo mật Layer 2 và xác thực cổng mạng.",
            highlights: [
              "Lựa chọn linh hoạt phiên bản 8, 24 hoặc 48 cổng (tùy chọn PoE/PoE+)",
              "Cấu hình VLAN, QoS, LACP/STP và xác thực truy cập 802.1X",
              "Bảo vệ lớp truy cập với DHCP Snooping & ARP Inspection",
              "Hỗ trợ truy cập quản trị độc lập qua Web UI hoặc giao diện CLI"
            ],
            fitFor: "Đầu tư thiết bị chuyển mạch bền bỉ cho văn phòng, nhà xưởng, trường học"
          },
          {
            name: "Switch Support and Services",
            tag: "Bắt buộc cho Cloud",
            variant: "base",
            desc: "Gói thuê bao kích hoạt quản trị tập trung trên Sophos Fusion và hỗ trợ phần cứng chính hãng.",
            highlights: [
              "Mở khóa quản trị đa chi nhánh tập trung trên đám mây Sophos Fusion",
              "Đồng bộ trạng thái Security Heartbeat™ cô lập VLAN tự động",
              "Giám sát tập trung cùng Sophos Firewall XGS và Wi-Fi AP6",
              "Hỗ trợ kỹ thuật 24/7 & hỗ trợ phần cứng (Advance RMA theo gói Support)"
            ],
            fitFor: "Chuỗi chi nhánh hoặc đội IT cần quản trị mạng tập trung từ xa"
          }
        ],
        addons: {
          tone: "bundle",
          badge: "Hạ tầng đồng bộ",
          title: "Cấp nguồn PoE+ & Quản trị VLAN cùng AP6, Firewall XGS",
          detail: "Cấp nguồn PoE/PoE+ trực tiếp cho AP6, camera, điện thoại IP và quản trị VLAN nhất quán cùng Firewall XGS trên Sophos Fusion."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "Mua Phần cứng 1 lần + Gói Support theo từng thiết bị Switch",
          detail: "Áp dụng Switch Support and Services cho mỗi thiết bị theo chu kỳ 12 / 24 / 36 Tháng (hoặc MSP Flex hằng tháng) để quản trị trên Fusion."
        }
      }
    },
    synchronizedWith: [],
    syncStory:
      "Khi kết hợp Sophos Switch với Sophos Endpoint và Sophos Firewall, trạng thái Security Heartbeat™ được chia sẻ xuyên suốt từ thiết bị đầu cuối xuống cổng chuyển mạch; nếu một máy trạm chuyển sang trạng thái Security Heartbeat™ Đỏ, cổng switch tương ứng có thể tự động chuyển sang VLAN cô lập theo chính sách.",
    licensing: {
      model: "Phần cứng + Dịch vụ quản trị Cloud",
      packages: [
        "Phần cứng Sophos Switch (8 / 24 / 48 cổng; tùy chọn PoE / PoE+)",
        "Sophos Switch Support and Services (quản trị Sophos Fusion & hỗ trợ phần cứng)"
      ],
      prerequisites:
        "Chạy độc lập qua Web UI/CLI; cần Switch Support and Services để quản trị trên Sophos Fusion.",
      metric:
        "Mua phần cứng một lần + thuê bao theo thiết bị (1–3 năm hoặc MSP Flex hằng tháng)."
    }
  },
  {
    id: "sophos-mobile",
    wheelOrder: 10,
    showOnWheel: true,
    brandPrefix: "SOPHOS",
    name: "MOBILE",
    fullName: "Sophos Mobile",
    poweredBy: "",
    iconKey: "mobile",
    category: "endpoint",
    productType: "Quản lý thiết bị & bảo mật di động hợp nhất (UEM & Mobile Threat Defense)",
    deploymentModels: [
      "Quản trị tập trung trên Sophos Fusion",
      "Sophos Mobile Threat Defense (iOS / Android / ChromeOS)",
      "Tích hợp Microsoft Intune & Conditional Access"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["hybrid-work", "compliance"],
    productUseCases: [
      {
        title: "Quản trị tập trung vòng đời thiết bị iOS, Android & Windows (UEM)",
        scenario:
          "Cấp phát tự động hồ sơ Wi-Fi, VPN, email công ty, triển khai ứng dụng nội bộ và thực hiện khóa/xóa dữ liệu từ xa khi thiết bị bị thất lạc."
      },
      {
        title: "Tách biệt dữ liệu công việc & cá nhân cho mô hình BYOD",
        scenario:
          "Tạo container bảo mật riêng cho ứng dụng và dữ liệu doanh nghiệp trên điện thoại cá nhân nhân viên mà không can thiệp dữ liệu riêng tư."
      },
      {
        title: "Phát hiện mối đe dọa di động & kiểm tra tuân thủ (MTD)",
        scenario:
          "Cảnh báo ứng dụng chứa mã độc, liên kết lừa đảo qua SMS/Web và thiết bị bị root/jailbreak để chặn truy cập vào tài nguyên công ty."
      }
    ],
    shortSummary:
      "Giải pháp quản lý thiết bị di động (UEM) kết hợp phòng vệ mối đe dọa di động (MTD), quản trị chính sách và bảo vệ thiết bị iOS, Android, ChromeOS, Windows trước ứng dụng độc hại và liên kết lừa đảo.",
    positioning: {
      headline: "Quản trị thiết bị di động & phòng vệ mối đe dọa trên cùng một bảng điều khiển",
      whereItFits:
        "Điểm kiểm soát cho điện thoại và máy tính bảng (cả thiết bị công ty cấp lẫn thiết bị cá nhân BYOD) truy cập email và ứng dụng nội bộ.",
      idealCustomer:
        "Doanh nghiệp có nhân sự kinh doanh/hiện trường dùng thiết bị di động truy cập dữ liệu công việc, hoặc tổ chức đã có MDM (như Microsoft Intune) muốn bổ sung lớp phòng vệ mối đe dọa di động."
    },
    strengths: [
      "Cấu trúc 3 lựa chọn linh hoạt trên Sophos Fusion: Sophos Mobile Threat Defense (MTD), Sophos Mobile Device Management (MDM/UEM) hoặc gói đầy đủ Sophos Mobile kết hợp cả hai năng lực.",
      "Phát hiện liên kết phishing qua SMS, ứng dụng nhắn tin, cảnh báo mạng Wi-Fi không an toàn và ứng dụng có rủi ro bảo mật.",
      "Tách biệt vùng dữ liệu công việc và dữ liệu cá nhân thông qua container bảo mật (Android Enterprise / Apple Business Manager) phù hợp cho mô hình BYOD.",
      "Đồng bộ trạng thái tuân thủ của thiết bị sang Microsoft Intune / Entra ID hoặc Sophos ZTNA / Workspace Protection để giới hạn truy cập khi thiết bị bị root/jailbreak.",
      "Cho phép đội IT khóa máy hoặc xóa dữ liệu công việc từ xa khi thiết bị bị thất lạc."
    ],
    requiresBefore: [],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "UEM + Mobile Threat Defense",
      coreSectionLabel: "Năng lực bảo mật & quản lý di động",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      coreChips: [
        "MDM / UEM",
        "Mobile Threat Defense",
        "Container BYOD",
        "iOS / Android / ChromeOS"
      ],
      standoutTiles: [
        { icon: "lock", title: "Container BYOD", sub: "Tách dữ liệu công việc & khóa/xóa từ xa" },
        { icon: "phish", title: "Chặn Phishing di động", sub: "Lọc link SMS, app độc hại & Root/Jailbreak" },
        { icon: "plug", title: "Tích hợp Intune & ZTNA", sub: "Chặn truy cập khi thiết bị mất tuân thủ" },
        { icon: "mobile", title: "3 gói chọn linh hoạt", sub: "Chọn riêng MTD, riêng MDM hoặc trọn gói" }
      ],
      problemSolved: "Quản lý thiết bị di động (UEM), tách dữ liệu công việc trên máy cá nhân (BYOD) và chặn phishing/mã độc mobile.",
      bestFor: "Doanh nghiệp có nhân sự kinh doanh, hiện trường truy cập email/ứng dụng công ty trên iOS & Android.",
      pricingSummary: "Theo User hoặc thiết bị (1–3 năm) · Linh hoạt chọn riêng MTD, riêng MDM hoặc trọn gói.",
      keyHighlights: [
        "Tách vùng dữ liệu công ty và cá nhân qua container bảo mật, hỗ trợ khóa/xóa dữ liệu từ xa khi mất máy.",
        "Phát hiện ứng dụng độc hại, liên kết lừa đảo qua SMS/nhắn tin và thiết bị bị root/jailbreak.",
        "Tích hợp Microsoft Intune, Entra ID và Sophos ZTNA để chặn thiết bị mất tuân thủ truy cập tài nguyên."
      ],
      quickLinks: {
        bom: { label: "Lập BOM (Tab 6)" }
      },
      focusStage: {
        tagline: "Quản trị UEM & phòng vệ di động (MTD) cho iOS, Android, ChromeOS, macOS, Windows",
        tabs: {
          sync: "2. Bảo vệ & Tuân thủ",
          licensing: "3. 3 Gói Bản quyền Di động"
        },
        kpis: [
          { value: "3 Gói linh hoạt", label: "MTD · MDM · Trọn gói Sophos Mobile" },
          { value: "BYOD Container", label: "Tách dữ liệu công ty trên máy cá nhân" },
          { value: "Chống SMS & Root", label: "Phát hiện lừa đảo & app độc hại" },
          { value: "Intune & ZTNA", label: "Chặn truy cập khi mất tuân thủ" }
        ],
        tileDetails: [
          "Tạo container bảo mật (Android Enterprise / Apple Business Manager) tách biệt dữ liệu doanh nghiệp và cá nhân, khóa/xóa phần công việc khi mất máy.",
          "Lớp MTD quét ứng dụng độc hại, cảnh báo liên kết lừa đảo qua SMS/ứng dụng nhắn tin và phát hiện máy đã bị bẻ khóa (Root/Jailbreak).",
          "Chia sẻ trạng thái tuân thủ thiết bị trực tiếp sang Sophos ZTNA, Workspace Protection hoặc Microsoft Intune / Entra ID.",
          "Cho phép doanh nghiệp chọn chính xác lớp còn thiếu: chỉ bảo mật MTD, chỉ quản trị MDM hoặc gói hợp nhất cả hai."
        ],
        tileScenarios: [
          "Nhân viên kinh doanh dùng điện thoại cá nhân truy cập email công ty: tách riêng hộp thư/tài liệu làm việc trong Container bảo mật.",
          "Thiết bị di động của nhân sự vô tình bấm liên kết phishing giả mạo qua SMS hoặc cài app ngoài kho ứng dụng chính thống.",
          "Điện thoại phát hiện trạng thái Root/Jailbreak lập tức bị đánh dấu không tuân thủ và chặn quyền truy cập ứng dụng nội bộ qua ZTNA.",
          "Tổ chức đã có sẵn Microsoft Intune vẫn có thể mua riêng lớp Sophos MTD để bổ sung phát hiện mối đe dọa di động chuyên sâu."
        ],
        syncTitle: "Tách Dữ liệu BYOD & Kiểm soát Tuân thủ Di động",
        syncSub: "Hợp nhất quản trị vòng đời thiết bị (UEM) với phòng chống mối đe dọa di động (MTD) và xác thực Zero Trust.",
        syncPill: "BYOD Container · Conditional Access",
        syncIcons: ["mobile", "lock", "ztna"],
        syncSteps: [
          {
            step: "01",
            role: "Quản trị & Tách vùng",
            actor: "Sophos MDM / BYOD Container",
            detail: "Cấp cấu hình Wi-Fi/Email/App tự động và tách dữ liệu công ty vào vùng Container độc lập trên máy nhân viên."
          },
          {
            step: "02",
            role: "Quét mối đe dọa",
            actor: "Mobile Threat Defense (MTD)",
            detail: "Giám sát ứng dụng cài đặt, phát hiện liên kết lừa đảo SMS/nhắn tin, cảnh báo mạng Wi-Fi không an toàn và trạng thái Root/Jailbreak."
          },
          {
            step: "03",
            role: "Ép buộc Tuân thủ",
            actor: "Sophos ZTNA & Microsoft Intune",
            detail: "Đồng bộ trạng thái vi phạm sang Entra ID / Intune / ZTNA để tự động chặn truy cập dữ liệu doanh nghiệp."
          }
        ],
        syncNote: "Quản trị tập trung tại Sophos Fusion và bổ trợ trực tiếp cho Sophos Workspace Protection và Microsoft Intune.",
        archTitle: "Độ phủ Đa nền tảng & Tích hợp Quản trị Di động",
        archSub: "Hỗ trợ đồng bộ thiết bị cá nhân (BYOD) lẫn thiết bị công ty cấp phát trên iOS, Android, ChromeOS, macOS và Windows.",
        deployNote: "Độc lập hoàn toàn · Hỗ trợ sẵn Intune & ZTNA",
        hardwareBands: [
          { segment: "Apple Ecosystem", models: "iOS", scale: "Apple Business Manager & BYOD", throughput: "MDM/UEM & MTD", barPct: 100 },
          { segment: "Android Doanh nghiệp", models: "Android Enterprise", scale: "Container BYOD & MTD", throughput: "Quét App & SMS Phish", barPct: 100 },
          { segment: "Máy tính linh hoạt", models: "macOS & Windows", scale: "Quản trị MDM hợp nhất chính sách", throughput: "Trong gói MDM / Full", barPct: 85 },
          { segment: "Trình duyệt & Cloud", models: "ChromeOS & Intune", scale: "Lớp MTD cho ChromeOS & Microsoft", throughput: "Conditional Access", barPct: 90 }
        ],
        licMatrixLabel: "So sánh 3 Gói Bản quyền Sophos Mobile (Chu kỳ 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Mobile Threat Defense",
            tag: "Gói MTD",
            variant: "base",
            desc: "Bổ sung bảo mật di động chuyên sâu cho đơn vị đã có hạ tầng MDM.",
            highlights: [
              "Phát hiện ứng dụng độc hại & ứng dụng rủi ro",
              "Lọc web độc & lừa đảo SMS / ứng dụng chat",
              "Phát hiện Root / Jailbreak & Wi-Fi không an toàn",
              "Kết nối Intune trên iOS, Android & ChromeOS"
            ],
            fitFor: "Đã dùng Intune, cần bổ sung lớp MTD"
          },
          {
            name: "Quản trị Thiết bị (MDM)",
            tag: "Gói MDM / UEM",
            variant: "base",
            desc: "Quản trị vòng đời thiết bị và tách dữ liệu công việc BYOD.",
            highlights: [
              "Cấu hình từ xa iOS, Android, macOS & Windows",
              "Tách dữ liệu công ty bằng Container BYOD",
              "Khóa máy & xóa chọn lọc dữ liệu công việc",
              "Cấp phát hồ sơ Wi-Fi, VPN, email & app nội bộ"
            ],
            fitFor: "Cần quản trị MDM & tách vùng dữ liệu BYOD"
          },
          {
            name: "Sophos Mobile (Trọn gói)",
            tag: "Trọn gói UEM + MTD",
            variant: "base",
            desc: "Hợp nhất trọn gói MDM/UEM và bảo mật MTD trên Sophos Fusion.",
            highlights: [
              "Gồm trọn bộ MDM/UEM và MTD trên 1 nền tảng",
              "Đánh dấu mất tuân thủ khi Root/Jailbreak để chặn truy cập",
              "Gửi tín hiệu tuân thủ sang ZTNA & Workspace",
              "Quản lý chung cả tablet & điện thoại hiện trường"
            ],
            fitFor: "Cần cả quản trị UEM lẫn bảo vệ di động"
          }
        ],
        addons: {
          tone: "bundle",
          badge: "Liên thông Zero Trust",
          title: "Kết nối ZTNA, Workspace & Microsoft Intune",
          detail: "Đồng bộ trạng thái tuân thủ thiết bị di động làm điều kiện mở quyền truy cập qua ZTNA."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "Theo User hoặc Thiết bị · Triển khai độc lập",
          detail: "Không yêu cầu sản phẩm Sophos khác; chọn gói MTD, MDM hoặc Sophos Mobile đầy đủ (12 / 24 / 36 Tháng hoặc MSP Flex)."
        }
      }
    },
    synchronizedWith: [],
    syncStory:
      "Khi Sophos Mobile phát hiện thiết bị bị root/jailbreak hoặc cài ứng dụng không đạt chuẩn, trạng thái không tuân thủ được cập nhật về hệ thống quản lý để chính sách truy cập trên Workspace Protection / ZTNA hoặc hệ thống định danh hạn chế kết nối vào tài nguyên doanh nghiệp.",
    licensing: {
      model: "Độc lập (Standalone)",
      packages: [
        "Sophos Mobile Threat Defense (chỉ lớp MTD cho iOS, Android, ChromeOS)",
        "Sophos Mobile Device Management (chỉ lớp MDM/UEM cho iOS, Android, macOS, Windows)",
        "Sophos Mobile (gói đầy đủ kết hợp MDM/UEM + MTD)"
      ],
      prerequisites:
        "Không yêu cầu sản phẩm Sophos khác; hỗ trợ tích hợp Microsoft Intune & Sophos ZTNA.",
      metric:
        "Theo User hoặc thiết bị (thuê bao 1–3 năm hoặc MSP Flex hằng tháng)."
    }
  },
  {
    id: "sophos-wireless",
    wheelOrder: 11,
    showOnWheel: true,
    brandPrefix: "SOPHOS",
    name: "WIRELESS",
    fullName: "Sophos Wireless",
    poweredBy: "",
    iconKey: "wireless",
    category: "network",
    productType: "Hệ thống Wi-Fi doanh nghiệp quản lý cloud (AP6 Series)",
    deploymentModels: [
      "Phần cứng Access Point Sophos AP6 Series (Wi-Fi 6 / 6E trong nhà và ngoài trời)",
      "Quản trị tập trung trên Sophos Fusion qua gói AP6 Support and Services"
    ],
    targetSegments: ["SMB", "Mid-Market", "MSP"],
    useCases: ["hybrid-work"],
    productUseCases: [
      {
        title: "Phủ sóng Wi-Fi 6/6E (AP6 Series) cho văn phòng, kho bãi & ngoài trời",
        scenario:
          "Cung cấp kết nối không dây băng thông cao, độ trễ thấp cho môi trường mật độ người dùng lớn hoặc không gian nhà xưởng mở rộng."
      },
      {
        title: "Phân tách SSID nhân viên (802.1X), khách & thiết bị IoT",
        scenario:
          "Triển khai nhiều SSID với cơ chế xác thực riêng: RADIUS cho nhân viên, trang chào Captive Portal cho khách và cô lập lưu lượng thiết bị IoT."
      },
      {
        title: "Vận hành tập trung toàn bộ Access Point trên Sophos Fusion",
        scenario:
          "Giám sát mức nhiễu sóng, chất lượng kết nối từng người dùng và đồng bộ chính sách Wi-Fi cho nhiều chi nhánh trên một màn hình."
      }
    ],
    shortSummary:
      "Hệ thống Access Point Wi-Fi 6 / 6E dòng AP6 quản lý trên đám mây Sophos Fusion, giúp triển khai nhanh mạng không dây đa chi nhánh và đồng bộ quản trị cùng Firewall và Switch.",
    positioning: {
      headline: "Wi-Fi 6/6E quản lý tập trung trên Cloud — Đồng bộ với hạ tầng mạng Sophos",
      whereItFits:
        "Lớp kết nối không dây cho văn phòng, cửa hàng và chi nhánh, vận hành chung bảng điều khiển đám mây Sophos Fusion với Firewall và Switch.",
      idealCustomer:
        "Doanh nghiệp vừa và nhỏ, hệ thống bán lẻ, trường học, bệnh viện hoặc các tổ chức có nhiều địa điểm cần quản trị Wi-Fi từ xa không dùng controller vật lý."
    },
    strengths: [
      "Quản trị tập trung các điểm phát sóng qua Sophos Fusion: cấu hình SSID, VLAN, theo dõi chất lượng sóng và lưu lượng từ xa.",
      "Hỗ trợ chuẩn Wi-Fi 6 và Wi-Fi 6E trên các mẫu AP6 trong nhà và ngoài trời, đáp ứng môi trường văn phòng mật độ kết nối cao.",
      "Phân tách linh hoạt mạng nhân viên (WPA3-Enterprise, xác thực RADIUS / Entra ID) và mạng khách (Captive Portal, giới hạn băng thông).",
      "Cảnh báo điểm phát sóng giả mạo (Rogue AP) lân cận nhằm giảm nguy cơ đánh cắp kết nối trong văn phòng.",
      "Dễ dàng cấp nguồn qua PoE/PoE+ từ Sophos Switch và kết hợp chính sách tường lửa trên Sophos Firewall."
    ],
    requiresBefore: [],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "AP6 Series · Wi-Fi 6 / 6E",
      coreSectionLabel: "Năng lực Wi-Fi doanh nghiệp",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      coreChips: [
        "Wi-Fi 6 / 6E (AP6)",
        "WPA3 & 802.1X",
        "Captive Portal",
        "VLAN Khách & IoT",
        "Trong nhà / Ngoài trời"
      ],
      standoutTiles: [
        { icon: "cloud", title: "Không cần Controller", sub: "Quản trị toàn bộ AP đa chi nhánh trên Cloud" },
        { icon: "wifi", title: "Mật độ kết nối cao", sub: "Wi-Fi 6/6E tối ưu văn phòng & nhà xưởng" },
        { icon: "radar", title: "Cảnh báo Rogue AP", sub: "Phát hiện điểm phát sóng giả mạo lân cận" },
        { icon: "switch", title: "Đồng bộ Switch & Firewall", sub: "Cấp nguồn PoE+ & đồng bộ chính sách VLAN" }
      ],
      problemSolved: "Triển khai Wi-Fi 6/6E đa chi nhánh quản trị hoàn toàn trên cloud không cần bộ điều khiển vật lý.",
      bestFor: "Văn phòng, chuỗi bán lẻ, trường học, bệnh viện cần phân tách Wi-Fi nhân viên – khách – IoT tập trung.",
      pricingSummary: "Phần cứng AP6 Series (trong nhà/ngoài trời) + gói AP6 Support and Services theo thiết bị.",
      keyHighlights: [
        "Hỗ trợ chuẩn Wi-Fi 6 và Wi-Fi 6E mật độ cao, quản lý tập trung toàn bộ chi nhánh trên Sophos Fusion.",
        "Phân tách rõ SSID nhân viên (802.1X/RADIUS), mạng khách (Captive Portal) và cảnh báo Rogue AP.",
        "Cấp nguồn PoE/PoE+ trực tiếp từ Sophos Switch và đồng bộ chính sách phân vùng với Sophos Firewall."
      ],
      quickLinks: {
        bom: { label: "Lập BOM (Tab 6)" }
      },
      focusStage: {
        tagline: "Wi-Fi 6 / 6E dòng AP6 Series quản trị Cloud, không cần Controller",
        tabs: {
          sync: "2. Hạ tầng Wi-Fi AP6",
          licensing: "3. Phần cứng & Dịch vụ AP6"
        },
        kpis: [
          { value: "Wi-Fi 6 / 6E", label: "Dòng Access Point AP6 Series" },
          { value: "0 Controller", label: "Quản trị tập trung toàn bộ Cloud" },
          { value: "WPA3 & 802.1X", label: "Tách rõ VLAN Nhân viên – Khách – IoT" },
          { value: "Rogue AP", label: "Phát hiện điểm phát sóng giả mạo" }
        ],
        tileDetails: [
          "Triển khai hàng loạt Access Point đa chi nhánh qua đám mây Sophos Fusion mà không tốn chi phí mua hay bảo trì Controller vật lý.",
          "Hiệu năng Wi-Fi 6 và Wi-Fi 6E băng tần sạch cho văn phòng mật độ thiết bị cao, phòng họp và khu vực kho bãi/nhà xưởng.",
          "Liên tục rà quét sóng vô tuyến xung quanh để phát hiện điểm phát sóng trái phép (Rogue AP) mạo danh mạng công ty.",
          "Cấp nguồn PoE/PoE+ trực tiếp từ Sophos Switch và đồng bộ chính sách VLAN/Firewall trên cùng một bảng điều khiển."
        ],
        tileScenarios: [
          "Chuỗi cửa hàng, phòng khám hoặc chi nhánh triển khai AP6 cấp nguồn PoE từ Switch và đồng bộ cấu hình SSID tập trung qua Sophos Fusion.",
          "Tách riêng 3 mạng: SSID nhân viên xác thực WPA3/802.1X, SSID khách dùng Captive Portal và SSID riêng cho thiết bị IoT/Camera.",
          "Hệ thống cảnh báo sớm khi có bộ phát Wi-Fi giả mạo cắm lén trong khu vực văn phòng để đội IT xử lý kịp thời.",
          "Hoạt động mượt mà cả độc lập với mạng sẵn có lẫn kết hợp đồng bộ cùng Sophos Firewall XGS và Sophos Switch."
        ],
        syncTitle: "Đồng bộ Mạng Không dây AP6 cùng Switch & Firewall XGS",
        syncSub: "Từ cấp nguồn PoE+, phân tách VLAN người dùng–khách–IoT đến quản trị đa điểm không cần Controller vật lý.",
        syncPill: "AP6 Series · Zero Physical Controller",
        syncIcons: ["wifi", "switch", "firewall"],
        syncSteps: [
          {
            step: "01",
            role: "Cấp nguồn & VLAN",
            actor: "Sophos Switch (PoE / PoE+)",
            detail: "Cấp nguồn trực tiếp qua cáp mạng cho các Access Point AP6 trong nhà/ngoài trời và định tuyến VLAN tương ứng."
          },
          {
            step: "02",
            role: "Bảo mật Vô tuyến",
            actor: "Sophos Wireless AP6",
            detail: "Thực thi mã hóa WPA3, xác thực 802.1X/RADIUS, Captive Portal cho mạng khách và quét cảnh báo Rogue AP."
          },
          {
            step: "03",
            role: "Quản trị Cloud",
            actor: "Sophos Fusion & Hạ tầng Mạng",
            detail: "Quản trị toàn bộ AP6 tập trung đa chi nhánh trên đám mây Sophos Fusion (hoặc giao diện cục bộ cho 1 AP đơn lẻ), kết hợp phân vùng Firewall."
          }
        ],
        syncNote: "Hoạt động độc lập qua đám mây Sophos Fusion mà không bắt buộc có Sophos Firewall; đồng thời tối ưu khi ghép cùng Switch và XGS.",
        archTitle: "4 Kịch bản Phủ sóng Wi-Fi 6 / 6E Doanh nghiệp (AP6 Series)",
        archSub: "Đáp ứng đa dạng mật độ kết nối từ văn phòng hiện đại, không gian bán lẻ đến kho bãi và khu vực ngoài trời.",
        deployNote: "Không bắt buộc Firewall · Quản trị qua Fusion Cloud",
        hardwareBands: [
          { segment: "Văn phòng & Phòng họp", models: "AP6 Trong nhà Wi-Fi 6/6E", scale: "Mật độ cao (6GHz trên dòng Wi-Fi 6E)", throughput: "WPA3 & 802.1X", barPct: 95 },
          { segment: "Cửa hàng & Y tế", models: "Tách VLAN Khách & Nhân viên", scale: "Captive Portal & giới hạn băng thông", throughput: "Phân tách VLAN Khách & Nội bộ", barPct: 80 },
          { segment: "Kho xưởng & Lưu thông", models: "Phủ sóng Kho bãi / IoT", scale: "SSID riêng cho thiết bị IoT & kho bãi", throughput: "Cấp nguồn PoE / PoE+", barPct: 85 },
          { segment: "Sân bãi & Khuôn viên", models: "AP6 Ngoài trời (Outdoor)", scale: "Phủ sóng ngoài trời & cảnh báo Rogue AP", throughput: "Quản trị chung Cloud", barPct: 90 }
        ],
        licMatrixLabel: "Thành phần Đầu tư Sophos Wireless (Phần cứng AP6 + Support)",
        licenseTiers: [
          {
            name: "Phần cứng Access Point AP6 Series",
            tag: "Mua 1 lần",
            variant: "base",
            desc: "Đầu tư một lần phần cứng Wi-Fi 6 / 6E chuẩn doanh nghiệp cho các vị trí trong nhà và ngoài trời.",
            highlights: [
              "Hỗ trợ chuẩn Wi-Fi 6 và Wi-Fi 6E băng thông cao, độ trễ thấp",
              "Đa dạng lựa chọn lắp đặt trong nhà (Indoor) và ngoài trời (Outdoor)",
              "Hỗ trợ cấp nguồn qua cổng PoE / PoE+ tiêu chuẩn từ Switch",
              "Không cần mua thêm máy chủ hay thiết bị Wireless Controller rời"
            ],
            fitFor: "Xây mới hoặc nâng cấp hạ tầng Wi-Fi chuẩn Wi-Fi 6 / 6E doanh nghiệp"
          },
          {
            name: "AP6 Support and Services",
            tag: "Bắt buộc cho Cloud",
            variant: "base",
            desc: "Thuê bao kích hoạt quản trị toàn diện trên Sophos Fusion, giám sát Rogue AP và hỗ trợ phần cứng.",
            highlights: [
              "Quản trị tập trung mọi Access Point đa chi nhánh trên Sophos Fusion",
              "Cấu hình đồng loạt SSID, WPA3/802.1X, Captive Portal & VLAN",
              "Cảnh báo phát sóng giả mạo (Rogue AP) & báo cáo trạng thái sóng",
              "Hỗ trợ kỹ thuật & hỗ trợ phần cứng chính hãng theo gói Support"
            ],
            fitFor: "Văn phòng, chuỗi bán lẻ, trường học, bệnh viện cần vận hành Cloud tập trung"
          }
        ],
        addons: {
          tone: "bundle",
          badge: "Đồng bộ Hạ tầng",
          title: "Đồng bộ Hạ tầng Mạng cùng Switch & Firewall XGS",
          detail: "Quản trị tập trung AP6 qua Sophos Fusion (hoặc cục bộ cho 1 AP đơn lẻ), kết hợp PoE+ từ Switch và phân tách VLAN cùng Firewall XGS."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "Mua Phần cứng 1 lần + Gói Support theo từng Access Point",
          detail: "Cấp gói Sophos AP6 Support and Services theo từng Access Point theo chu kỳ 12 / 24 / 36 Tháng (hoặc MSP Flex hằng tháng)."
        }
      }
    },
    synchronizedWith: [],
    syncStory:
      "Khi triển khai Sophos AP6 cùng Sophos Switch và Sophos Firewall trên cùng nền tảng Sophos Fusion, đội ngũ IT theo dõi được toàn bộ đường đi từ kết nối Wi-Fi đến cổng Switch và biên Firewall, giúp xử lý sự cố và áp dụng phân tách VLAN mạng khách – nội bộ nhất quán.",
    licensing: {
      model: "Phần cứng + Dịch vụ quản trị Cloud",
      packages: [
        "Phần cứng Access Point Sophos AP6 Series (Wi-Fi 6 / 6E trong nhà & ngoài trời)",
        "Sophos AP6 Support and Services (quản trị SSID/VLAN trên Sophos Fusion & hỗ trợ)"
      ],
      prerequisites:
        "Không bắt buộc Firewall; cần AP6 Support and Services để quản trị trên Sophos Fusion.",
      metric:
        "Mua phần cứng một lần + thuê bao theo Access Point (1–3 năm hoặc MSP Flex hằng tháng)."
    }
  },
  {
    id: "sophos-workspace-protection",
    wheelOrder: 12,
    showOnWheel: true,
    brandPrefix: "SOPHOS",
    name: "WORKSPACE PROTECTION",
    fullName: "Sophos Workspace Protection",
    poweredBy: "",
    iconKey: "workspace-protection",
    category: "workspace",
    productType: "Bảo vệ không gian làm việc hybrid & trình duyệt doanh nghiệp (SASE Alternative)",
    deploymentModels: [
      "Sophos Protected Browser (công nghệ Island — chạy như trình duyệt doanh nghiệp độc lập hoặc tiện ích mở rộng Chromium)",
      "Sophos ZTNA, DNS Protection for Endpoints và Email Monitoring System",
      "Quản lý tập trung trên Sophos Fusion — độc lập hoặc kết hợp Sophos Endpoint"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["hybrid-work", "shadow-ai", "compliance"],
    productUseCases: [
      {
        title: "Bảo vệ làm việc hybrid & nhà thầu qua Sophos Protected Browser",
        scenario:
          "Triển khai Sophos Protected Browser (công nghệ Island) để chặn sao chép, chụp màn hình, tải xuống hoặc tải lên dữ liệu trái phép trên máy cá nhân hoặc nhà thầu."
      },
      {
        title: "Thay thế VPN bằng truy cập Zero Trust (ZTNA) tới ứng dụng nội bộ",
        scenario:
          "Cho phép nhân viên truy cập an toàn vào ứng dụng web, SSH hoặc RDP nội bộ theo danh tính và trạng thái thiết bị mà không mở cổng ra Internet."
      },
      {
        title: "Kiểm soát hơn 30.000 ứng dụng SaaS & hạn chế Shadow IT",
        scenario:
          "Cung cấp tầm nhìn và chính sách phân quyền chi tiết đối với hơn 30.000 ứng dụng SaaS mà không cần triển khai hạ tầng SASE/SWG phức tạp."
      },
      {
        title: "Bảo vệ DNS ngoài văn phòng & giám sát email bổ sung (EMS)",
        scenario:
          "Lọc truy cập tên miền độc hại qua DNS over HTTPS trên thiết bị từ xa và bổ sung lớp phát hiện phishing trên Microsoft 365 / Google Workspace."
      }
    ],
    shortSummary:
      "Giải pháp thay thế gọn nhẹ cho các hệ thống SASE phức tạp, kết hợp Sophos Protected Browser (công nghệ Island — bản trình duyệt độc lập hoặc tiện ích Chromium), ZTNA, bảo vệ DNS và giám sát email cho nhân sự Hybrid hoặc BYOD.",
    positioning: {
      headline: "Giải pháp thay thế SASE gọn nhẹ — Bảo vệ trình duyệt và truy cập ứng dụng Hybrid",
      whereItFits:
        "Lớp bảo vệ trực tiếp tại không gian làm việc trên trình duyệt và kết nối từ xa đến ứng dụng nội bộ/SaaS, giảm phụ thuộc vào VPN truyền thống hay hạ tầng proxy SASE nặng nề.",
      idealCustomer:
        "Doanh nghiệp có nhân sự làm việc từ xa, sử dụng cộng tác viên/nhà thầu bên ngoài (BYOD), hoặc muốn thay thế VPN truy cập từ xa và kiểm soát dữ liệu trên ứng dụng web/SaaS."
    },
    strengths: [
      "Tích hợp Sophos Protected Browser (công nghệ Island): kiểm soát thao tác sao chép/dán, tải xuống tệp, in ấn, chụp màn hình và đóng watermark ngay trong trình duyệt.",
      "Cung cấp giải pháp thay thế nhẹ nhàng hơn các nền tảng SASE truyền thống: giảm độ trễ định tuyến vòng qua proxy đám mây và rút ngắn thời gian triển khai.",
      "Tích hợp Sophos ZTNA giúp cấp quyền truy cập chi tiết theo từng ứng dụng nội bộ dựa trên danh tính người dùng thay vì mở rộng toàn bộ dải mạng như VPN cũ.",
      "Bao gồm Sophos DNS Protection for Endpoints và Email Monitoring System giúp tăng lớp bảo vệ tên miền độc hại và theo dõi an toàn hộp thư.",
      "Bảo vệ nhà thầu và thiết bị cá nhân BYOD nhanh chóng qua trình duyệt doanh nghiệp mà không cần can thiệp sâu vào hệ điều hành máy riêng."
    ],
    requiresBefore: [],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "SASE gọn nhẹ · Hybrid & BYOD",
      coreSectionLabel: "4 lớp bảo vệ không gian làm việc",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      coreChips: [
        "Protected Browser (Island)",
        "Sophos ZTNA",
        "DNS Protection",
        "Email Monitoring (EMS)",
        "30.000+ App SaaS"
      ],
      standoutTiles: [
        { icon: "browser", title: "Protected Browser", sub: "Chặn copy, chụp màn hình, đóng watermark" },
        { icon: "ztna", title: "ZTNA thay thế VPN", sub: "Cấp quyền theo ứng dụng & Device Health" },
        { icon: "dns", title: "DNS & Giám sát Email", sub: "Lọc tên miền độc hại khi làm việc từ xa" },
        { icon: "cloud", title: "Gọn nhẹ hơn SASE", sub: "Không định tuyến vòng proxy, nhanh cho BYOD" }
      ],
      problemSolved: "Bảo vệ nhân sự làm việc từ xa và nhà thầu (BYOD) bằng trình duyệt doanh nghiệp & truy cập ZTNA thay VPN.",
      bestFor: "Doanh nghiệp có nhân sự hybrid, cộng tác viên ngoài hoặc muốn thay VPN gọn nhẹ hơn SASE truyền thống.",
      pricingSummary: "Theo User (1–3 năm) · Mua độc lập hoặc gói Bundle cùng Sophos Endpoint.",
      keyHighlights: [
        "Sophos Protected Browser (Island) chặn sao chép, chụp màn hình, tải tệp và đóng watermark trên web/SaaS.",
        "Sophos ZTNA cấp quyền theo từng ứng dụng nội bộ dựa trên danh tính & tình trạng thiết bị thay VPN cũ.",
        "Gồm sẵn DNS Protection và giám sát email bổ sung, kiểm soát hơn 30.000 ứng dụng SaaS không độ trễ proxy."
      ],
      quickLinks: {
        bom: { label: "Lập BOM (Tab 6)" }
      },
      focusStage: {
        tagline: "Bảo vệ nhân sự Hybrid & BYOD bằng Protected Browser và ZTNA",
        tabs: {
          sync: "2. Kiến trúc Hybrid",
          licensing: "3. Triển khai & Bản quyền"
        },
        kpis: [
          { value: "30.000+ App", label: "Ứng dụng SaaS được kiểm soát" },
          { value: "4 Lớp hợp nhất", label: "Browser · ZTNA · DNS · Email EMS" },
          { value: "ZTNA thay VPN", label: "Truy cập ứng dụng theo Device Health" },
          { value: "Triển khai Độc lập", label: "Hoặc kết hợp Endpoint · Mobile · XGS" }
        ],
        tileDetails: [
          "Protected Browser (nền tảng Island) cô lập phiên làm việc web doanh nghiệp: chặn sao chép, tải xuống, chụp màn hình và đóng dấu watermark.",
          "Sophos ZTNA cho phép nhân viên, nhà thầu truy cập thẳng từng ứng dụng nội bộ đã cấp quyền thay vì mở cả mạng VPN như trước.",
          "Bổ sung DNS Protection lọc tên miền độc hại khi làm việc ngoài văn phòng cùng hệ thống giám sát email tăng cường (EMS).",
          "Giảm độ trễ định tuyến vòng toàn bộ lưu lượng qua proxy đám mây so với mô hình SASE truyền thống."
        ],
        tileScenarios: [
          "Thuê cộng tác viên ngoài hoặc nhân viên dùng máy cá nhân BYOD truy cập hệ thống CRM/ERP nội bộ mà không cho phép lưu tệp về máy.",
          "Thay thế dần các kết nối VPN truyền thống phức tạp bằng truy cập Zero Trust kiểm tra tình trạng sạch của thiết bị (Device Health).",
          "Nhân sự mang laptop ra quán cà phê hoặc đi công tác vẫn được bảo vệ ở tầng DNS và rà soát liên kết email độc hại.",
          "Kiểm soát việc nhân viên tự ý đăng ký và đưa dữ liệu lên hàng nghìn công cụ web SaaS ngoài danh mục IT (Shadow IT)."
        ],
        syncTitle: "Kiến trúc Bảo vệ Không gian Làm việc Hybrid (4 Lớp Hợp nhất)",
        syncSub: "Giải pháp thay thế SASE gọn nhẹ không độ trễ proxy — bảo vệ nhân sự từ xa, cộng tác viên ngoài và thiết bị BYOD.",
        syncPill: "SASE Gọn nhẹ · Không Proxy Vòng",
        syncIcons: ["browser", "ztna", "dns"],
        syncSteps: [
          {
            step: "01",
            role: "Lớp Trình duyệt",
            actor: "Sophos Protected Browser",
            detail: "Chặn copy/paste, cấm tải tệp nhạy cảm về máy cá nhân BYOD, chống chụp màn hình & tự đóng watermark nhận diện."
          },
          {
            step: "02",
            role: "Truy cập Zero Trust",
            actor: "Sophos ZTNA (Thay thế VPN)",
            detail: "Xác thực danh tính & trạng thái Device Health (từ Endpoint / Mobile), chỉ cấp đường vào đúng từng ứng dụng nội bộ."
          },
          {
            step: "03",
            role: "Lọc Ngoài Văn phòng",
            actor: "DNS Protection & Email EMS",
            detail: "Lọc tên miền độc hại (DNS Protection), hỗ trợ kiểm soát 30.000+ ứng dụng SaaS và bổ sung giám sát email (EMS) trên M365/Google."
          }
        ],
        syncNote: "Triển khai độc lập không cần Firewall XGS; khi kết hợp Sophos Endpoint/Mobile sẽ tự kiểm tra Device Health trước khi mở cổng ZTNA.",
        archTitle: "4 Trụ cột Công nghệ bên trong Sophos Workspace Protection",
        archSub: "Đóng gói hoàn chỉnh các công cụ trọng yếu cho mô hình làm việc mọi nơi, không đội chi phí băng thông proxy.",
        deployNote: "Độc lập hoàn toàn · Không định tuyến proxy vòng",
        hardwareBands: [
          { segment: "Bảo mật Trình duyệt", models: "Protected Browser", scale: "Nền tảng Island · DLP, Watermark", throughput: "Lý tưởng cho BYOD/Nhà thầu", barPct: 100 },
          { segment: "Thay thế VPN", models: "Sophos ZTNA", scale: "Cấp quyền từng app & Device Health", throughput: "Zero Trust Access", barPct: 90 },
          { segment: "Bảo vệ Lớp mạng", models: "DNS Protection", scale: "Lọc tên miền độc hại DNS over HTTPS", throughput: "Bảo vệ trong & ngoài văn phòng", barPct: 85 },
          { segment: "Lớp thư bổ trợ", models: "Email Monitoring (EMS)", scale: "Giám sát & phát hiện phishing bổ sung", throughput: "M365 / Google Workspace", barPct: 75 }
        ],
        licMatrixLabel: "2 Lựa chọn Cấp phép Sophos Workspace Protection (Chu kỳ 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Sophos Workspace Protection",
            tag: "Gói Độc lập",
            variant: "base",
            desc: "Mua độc lập theo User để bảo vệ nhân sự từ xa, nhà thầu và máy BYOD qua trình duyệt bảo mật mà không cần can thiệp sâu vào OS.",
            highlights: [
              "Bao gồm cả 4 lớp: Protected Browser, ZTNA, DNS Protection & EMS",
              "Bảo vệ dữ liệu SaaS & ứng dụng nội bộ mà không cần Sophos Firewall",
              "Kiểm soát trên 30.000 ứng dụng SaaS, hạn chế Shadow IT",
              "Trải nghiệm truy cập trực tiếp, giảm độ trễ định tuyến qua proxy đám mây"
            ],
            fitFor: "Doanh nghiệp dùng BYOD, nhà thầu ngoài hoặc muốn thay VPN nhanh gọn"
          },
          {
            name: "Sophos Endpoint Plus Workspace Protection",
            tag: "Bundle Hợp nhất",
            variant: "base",
            desc: "Kết hợp phòng thủ máy trạm Sophos Endpoint và bảo vệ không gian làm việc trên 1 gói.",
            highlights: [
              "Gồm trọn bộ NGAV, CryptoGuard & Security Heartbeat™ Endpoint",
              "Kiểm tra sâu Device Health trên máy trạm trước khi mở cổng ZTNA",
              "Quản trị chung bảng điều khiển Sophos Fusion, tối ưu chi phí",
              "Phối hợp chặt chẽ cùng Sophos ITDR & AI Defense kiểm soát rò rỉ"
            ],
            fitFor: "Nhân sự chính thức dùng laptop công ty làm việc hybrid"
          }
        ],
        addons: {
          tone: "bundle",
          badge: "Quyền lợi đi kèm Firewall XGS",
          title: "Bao gồm sẵn trong Firewall Xstream Protection Plus",
          detail: "Gói Firewall XGS Xstream Protection Plus bao gồm sẵn 5 / 10 / 25 / 100 / 300 / 500 User Workspace Protection tùy model XGS."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "1 License / User · Không yêu cầu Firewall",
          detail: "Tính theo User (12 / 24 / 36 Tháng hoặc MSP Flex); kết hợp Sophos Endpoint / Mobile khi cần kiểm tra Device Health trên ZTNA."
        }
      }
    },
    synchronizedWith: [],
    syncStory:
      "Sophos Workspace Protection có thể triển khai độc lập cho người dùng Hybrid/BYOD; khi dùng cùng Sophos Endpoint hoặc Sophos Mobile, ZTNA kiểm tra thêm trạng thái bảo mật thiết bị (Device Health) trước khi cho phép truy cập ứng dụng nội bộ, đồng thời kết nối với ITDR và AI Defense để tăng cường kiểm soát danh tính và dữ liệu trên trình duyệt.",
    licensing: {
      model: "Độc lập (Standalone) hoặc Bundle Endpoint",
      packages: [
        "Sophos Workspace Protection (Protected Browser, ZTNA, DNS Protection & EMS)",
        "Bundle: Sophos Endpoint Plus Workspace Protection"
      ],
      prerequisites:
        "Triển khai độc lập, không cần Sophos Firewall (thêm Endpoint để kiểm tra Device Health trên ZTNA).",
      metric:
        "Theo User (thuê bao 1–3 năm hoặc MSP Flex hằng tháng)."
    }
  },
  {
    id: "sophos-itdr",
    wheelOrder: 13,
    showOnWheel: true,
    brandPrefix: "SOPHOS",
    name: "ITDR",
    fullName: "Sophos ITDR",
    poweredBy: "",
    iconKey: "itdr",
    category: "identity",
    productType: "Phát hiện & ứng phó mối đe dọa danh tính (Identity Threat Detection & Response)",
    deploymentModels: [
      "Tích hợp Microsoft Entra ID (P1/P2)",
      "Giám sát Active Directory tại chỗ (On-prem AD)",
      "Quản lý trên Sophos Fusion & Unified Context Lake"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["identity-breach", "soc-247", "compliance"],
    productUseCases: [
      {
        title: "Rà soát sai cấu hình & lỗ hổng trên Microsoft Entra ID / Active Directory",
        scenario:
          "Thực hiện 160+ tiêu chí kiểm tra cấu hình định danh tự động mỗi 2 giờ (ánh xạ MITRE ATT&CK) để phát hiện tài khoản đặc quyền dư thừa, mật khẩu không hết hạn và các thiết lập tiềm ẩn rủi ro."
      },
      {
        title: "Giám sát lộ lọt thông tin đăng nhập trên Dark Web",
        scenario:
          "Cảnh báo sớm khi tài khoản và mật khẩu nhân sự xuất hiện trong các bộ dữ liệu bị rò rỉ công khai hoặc giao dịch trên Dark Web."
      },
      {
        title: "Phát hiện chiếm đoạt tài khoản, vượt MFA & lạm dụng tài khoản hệ thống",
        scenario:
          "Nhận diện đăng nhập bất thường, tấn công Kerberoasting và lạm dụng tài khoản hệ thống (Non-Human Identities: service principal, API key) để leo thang đặc quyền."
      },
      {
        title: "Chấm điểm rủi ro danh tính & phản ứng thu hồi phiên truy cập",
        scenario:
          "Cập nhật điểm rủi ro hằng ngày theo từng tài khoản và cho phép khóa tài khoản, buộc đặt lại mật khẩu hoặc chuyển xử lý sang Sophos MDR."
      }
    ],
    shortSummary:
      "Phát hiện bất thường danh tính và đánh giá rủi ro tài khoản liên tục thông qua tích hợp trực tiếp với Microsoft Entra ID và Active Directory tại chỗ, kết hợp 160+ tiêu chí kiểm tra tự động mỗi 2 giờ.",
    positioning: {
      headline: "Bảo vệ hệ thống định danh — Phát hiện sớm rủi ro tài khoản trên Entra ID & AD",
      whereItFits:
        "Lớp phòng thủ chuyên trách bề mặt tấn công danh tính (Identity) trên Sophos Fusion, có thể mua độc lập hoặc bổ sung để kết nối tín hiệu với Endpoint, XDR và MDR.",
      idealCustomer:
        "Doanh nghiệp đang vận hành Microsoft 365 / Entra ID (P1/P2) hoặc Active Directory nội bộ, cần rà soát sai lệch cấu hình đặc quyền và phát hiện hành vi chiếm đoạt tài khoản."
    },
    strengths: [
      "Bảo vệ đồng thời cả danh tính đám mây (Microsoft Entra ID) lẫn danh tính nội bộ (Active Directory tại chỗ) trên cùng giao diện Sophos Fusion.",
      "Ứng dụng AI chấm điểm rủi ro (AI risk scoring) cập nhật hằng ngày cho từng người dùng và tài khoản đặc quyền, giúp IT ưu tiên xử lý các tài khoản có nguy cơ bị tấn công cao.",
      "Thực thi 160+ tiêu chí kiểm tra cấu hình định danh tự động mỗi 2 giờ (ánh xạ MITRE ATT&CK) nhằm phát hiện sai cấu hình AD/Entra ID, chuỗi leo thang đặc quyền và dấu hiệu lộ thông tin xác thực.",
      "Phát hiện các hành vi tấn công danh tính phổ biến như đăng nhập bất thường (impossible travel), tấn công MFA fatigue, Kerberoasting hoặc Pass-the-Hash.",
      "Cung cấp ngữ cảnh danh tính trực tiếp vào Unified Context Lake để kết hợp điều tra cùng XDR/MDR hoặc cảnh báo sớm khi tài khoản bị lợi dụng."
    ],
    requiresBefore: [],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "Entra ID & Active Directory",
      coreSectionLabel: "Phạm vi bảo vệ danh tính (ITDR)",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      kpiStrip: [
        { value: "160+", label: "Tiêu chí kiểm tra" },
        { value: "Mỗi 2 giờ", label: "Rà soát tự động" },
        { value: "Entra + AD", label: "Cloud & On-prem" }
      ],
      coreChips: [
        "Microsoft Entra ID",
        "On-prem AD",
        "MITRE ATT&CK",
        "Non-Human Identities",
        "AI Risk Scoring"
      ],
      standoutTiles: [
        { icon: "itdr", title: "Phát hiện chiếm đoạt", sub: "Vượt MFA, Kerberoasting, Pass-the-Hash" },
        { icon: "globe", title: "Giám sát Dark Web", sub: "Cảnh báo sớm tài khoản lộ mật khẩu" },
        { icon: "chart", title: "Chấm điểm rủi ro AI", sub: "Xếp hạng rủi ro User, Admin & API Key" },
        { icon: "lock", title: "Thu hồi phiên tức thì", sub: "Khóa tài khoản & liên thông XDR / MDR" }
      ],
      problemSolved: "Phát hiện sớm chiếm đoạt tài khoản, sai cấu hình đặc quyền trên Microsoft Entra ID & Active Directory và rò rỉ Dark Web.",
      bestFor: "Doanh nghiệp dùng Microsoft 365 / Entra ID (P1/P2) hoặc Active Directory nội bộ muốn chặn leo thang đặc quyền.",
      pricingSummary: "Theo User định danh (1–3 năm) · Mua độc lập hoặc bổ sung ngữ cảnh cho XDR/MDR.",
      keyHighlights: [
        "Chạy 160+ tiêu chí kiểm tra cấu hình Entra ID/AD tự động mỗi 2 giờ ánh xạ theo MITRE ATT&CK.",
        "Chấm điểm rủi ro AI hằng ngày cho tài khoản người dùng, admin và tài khoản hệ thống (Non-Human Identities).",
        "Cảnh báo rò rỉ mật khẩu trên Dark Web, vượt MFA, Kerberoasting và hỗ trợ thu hồi phiên tức thì."
      ],
      quickLinks: {
        bom: { label: "Lập BOM (Tab 6)" }
      },
      focusStage: {
        tagline: "Phát hiện chiếm đoạt Entra ID / AD, giám sát Dark Web & khóa phiên",
        tabs: {
          sync: "2. Bảo vệ Danh tính ITDR",
          licensing: "3. Phạm vi & Bản quyền"
        },
        kpis: [
          { value: "160+ Tiêu chí", label: "Kiểm tra tư thế an ninh danh tính" },
          { value: "Mỗi 2 giờ", label: "Rà soát sai cấu hình tự động" },
          { value: "Entra ID & AD", label: "Phủ cả Cloud & Active Directory" },
          { value: "Dark Web", label: "Cảnh báo lộ mật khẩu sớm" }
        ],
        tileDetails: [
          "Phát hiện sớm các kỹ thuật tấn công danh tính tinh vi như vượt xác thực đa yếu tố MFA, Kerberoasting và Pass-the-Hash.",
          "Liên tục rà quét nguồn Dark Web để cảnh báo khi thông tin đăng nhập tài khoản doanh nghiệp bị rao bán hoặc lộ lọt.",
          "AI tự động chấm điểm rủi ro hằng ngày cho từng tài khoản User, quản trị viên (Admin) và tài khoản hệ thống / API Key.",
          "Hỗ trợ thu hồi phiên đăng nhập hoặc khóa tài khoản rủi ro cao, đồng thời đẩy tín hiệu về XDR/MDR để điều tra chéo."
        ],
        tileScenarios: [
          "Tài khoản nhân sự lộ mật khẩu từ dịch vụ ngoài dẫn tới lộ thông tin trên Dark Web: ITDR cảnh báo buộc đổi mật khẩu trước khi tin tặc thử đăng nhập.",
          "Kẻ tấn công vượt qua MFA (MFA fatigue) hoặc đăng nhập bất thường ngoài vị trí địa lý: hỗ trợ thu hồi phiên và buộc đặt lại mật khẩu kịp thời.",
          "Rà soát mỗi 2 giờ hơn 160 điểm cấu hình sai trên Active Directory & Entra ID giúp bịt kín lỗ hổng phân quyền quản trị dư thừa.",
          "Giám sát cả nhóm tài khoản hệ thống (Non-Human Identities: Service Principal, API Key) vốn dễ bị bỏ sót trong vận hành IT."
        ],
        syncTitle: "Bảo vệ Danh tính Toàn diện trên Entra ID & Active Directory",
        syncSub: "Kết hợp kiểm tra tư thế định danh mỗi 2 giờ, giám sát Dark Web và phản ứng thu hồi phiên tức thì cùng XDR/MDR.",
        syncPill: "160+ Checks · Mỗi 2 giờ",
        syncIcons: ["itdr", "globe", "lock"],
        syncSteps: [
          {
            step: "01",
            role: "Rà soát & Dark Web",
            actor: "160+ Tiêu chí (2h) & Dark Web",
            detail: "Kiểm tra cấu hình Entra ID/AD mỗi 2 giờ và rà tìm thông tin đăng nhập doanh nghiệp bị rò rỉ trên Dark Web."
          },
          {
            step: "02",
            role: "Chấm điểm Rủi ro AI",
            actor: "AI Risk Scoring & MITRE ATT&CK",
            detail: "Chấm điểm rủi ro hằng ngày cho User, Admin, tài khoản hệ thống; phát hiện vượt MFA, Kerberoasting, Pass-the-Hash."
          },
          {
            step: "03",
            role: "Thu hồi Phiên tức thì",
            actor: "Entra/AD Lock & XDR / MDR",
            detail: "Khóa tài khoản, thu hồi phiên làm việc bất thường và đồng bộ telemetry vào Context Lake của XDR / MDR."
          }
        ],
        syncNote: "Triển khai độc lập không cần mua trước XDR/MDR; đồng thời nâng cao sức mạnh tương quan chéo khi vận hành cùng Sophos XDR, MDR và Email.",
        archTitle: "4 Vùng Bảo vệ Danh tính & Tài khoản Hệ thống (ITDR)",
        archSub: "Bảo vệ tài sản quý giá nhất của doanh nghiệp — thông tin đăng nhập Cloud, nội bộ và các khóa truy cập API.",
        deployNote: "Độc lập hoàn toàn · Hỗ trợ Entra ID (P1/P2) & AD",
        hardwareBands: [
          { segment: "Danh tính Đám mây", models: "Microsoft Entra ID", scale: "Gói P1 / P2 · Theo dõi phiên & MFA", throughput: "Rà soát mỗi 2 giờ", barPct: 100 },
          { segment: "Thư mục Nội bộ", models: "On-Premises AD", scale: "Active Directory · Kerberos & Phân quyền", throughput: "160+ tiêu chí kiểm tra", barPct: 95 },
          { segment: "Tài khoản Hệ thống", models: "Non-Human Identities", scale: "Service Principal & API Key", throughput: "AI Risk Scoring", barPct: 85 },
          { segment: "Tình báo Lộ lọt", models: "Dark Web & MITRE", scale: "Cảnh báo mật khẩu lộ & bản đồ tấn công", throughput: "Hỗ trợ thu hồi phiên", barPct: 90 }
        ],
        licMatrixLabel: "2 Kịch bản Triển khai Sophos ITDR (1 SKU duy nhất · 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Triển khai Độc lập (Standalone)",
            tag: "Triển khai Độc lập",
            variant: "base",
            desc: "Bảo vệ trực tiếp Microsoft 365 / Entra ID và Active Directory mà không cần nền tảng khác.",
            highlights: [
              "Rà soát tự động 160+ tiêu chí cấu hình danh tính mỗi 2 giờ",
              "Giám sát rò rỉ thông tin đăng nhập trên Dark Web liên tục",
              "AI chấm điểm rủi ro hằng ngày cho User, Admin & tài khoản hệ thống",
              "Phát hiện vượt MFA, leo thang đặc quyền & hỗ trợ thu hồi phiên"
            ],
            fitFor: "Doanh nghiệp dùng Entra ID / AD cần chống chiếm đoạt tài khoản"
          },
          {
            name: "Kết hợp Đa miền với XDR / MDR",
            tag: "Tích hợp XDR / MDR",
            variant: "base",
            desc: "Liên thông tín hiệu danh tính ITDR cùng Sophos XDR hoặc MDR để điều tra xuyên thiết bị.",
            highlights: [
              "Đưa toàn bộ telemetry danh tính vào Unified Context Lake",
              "Tự động nối cảnh báo xâm nhập Endpoint với hành vi đăng nhập AD",
              "Cho phép đội SOC 24/7 MDR khóa nhanh tài khoản khi có sự cố",
              "Cung cấp dữ liệu rủi ro danh tính trực tiếp cho CISO Advantage"
            ],
            fitFor: "Đơn vị dùng XDR/MDR muốn hợp nhất điều tra Thiết bị + Danh tính"
          }
        ],
        addons: {
          tone: "prereq",
          badge: "Yêu cầu Hạ tầng",
          title: "Yêu cầu sẵn Entra ID (P1/P2) hoặc AD nội bộ",
          detail: "Không cần mua sản phẩm Sophos khác trước; chỉ kết nối với thư mục định danh hiện hữu."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "1 License / User theo tài khoản định danh bảo vệ",
          detail: "Tính theo số User định danh trên Entra ID / AD theo chu kỳ thuê bao 12 / 24 / 36 Tháng hoặc MSP Flex hằng tháng."
        }
      }
    },
    synchronizedWith: [],
    syncStory:
      "Nhiều chuỗi tấn công ransomware hiện đại khởi phát từ thông tin đăng nhập bị đánh cắp. Khi Sophos ITDR ghi nhận tài khoản AD hoặc Entra ID có điểm rủi ro tăng cao hay đăng nhập bất thường, cảnh báo được đối chiếu ngay với telemetry trên Sophos XDR / MDR để khóa phiên hoặc xử lý kịp thời.",
    licensing: {
      model: "Độc lập (Standalone) hoặc Bổ sung cho XDR/MDR",
      packages: [
        "Sophos ITDR (giám sát Entra ID / AD, 160+ kiểm tra mỗi 2 giờ, AI risk scoring)"
      ],
      prerequisites:
        "Mua độc lập (không cần XDR/MDR); yêu cầu Entra ID (P1/P2) hoặc On-prem AD.",
      metric:
        "Theo User (tài khoản định danh được bảo vệ; thuê bao 1–3 năm hoặc MSP Flex hằng tháng)."
    }
  },
  {
    id: "sophos-next-gen-siem",
    wheelOrder: 14,
    showOnWheel: true,
    brandPrefix: "SOPHOS",
    name: "NEXT-GEN SIEM",
    fullName: "Sophos Next-Gen SIEM",
    poweredBy: "",
    iconKey: "next-gen-siem",
    category: "secops",
    productType: "SIEM thế hệ mới lưu trữ dài hạn & quản lý log tuân thủ",
    deploymentModels: [
      "Cloud-native mở rộng trên Unified Context Lake (Sophos Fusion)",
      "Thu thập log đa nguồn (Sophos + 500+ nguồn tích hợp IT/Cloud/bảo mật bên thứ ba)",
      "Lưu trữ chuẩn 13 tháng, tùy chọn Data Retention Add-on (3, 5, 7 hoặc 10 năm) & kết hợp Sophos MDR / MDR Plus"
    ],
    targetSegments: ["Mid-Market", "Enterprise", "MSP"],
    useCases: ["compliance", "soc-247"],
    productUseCases: [
      {
        title: "Lưu trữ log bảo mật dài hạn phục vụ kiểm toán (13 tháng – 10 năm)",
        scenario:
          "Cung cấp 13 tháng lưu trữ dữ liệu tiêu chuẩn cùng tùy chọn mở rộng 3, 5, 7 hoặc 10 năm (Data Retention Add-on) phục vụ kiểm toán ISO 27001, PCI-DSS, SOC 2, HIPAA."
      },
      {
        title: "Thu thập & chuẩn hóa log đa nguồn với chi phí theo User và Server",
        scenario:
          "Mở rộng tiếp nhận log từ 500+ nguồn tích hợp (ứng dụng, tường lửa, máy chủ, cloud đa hãng) trên Unified Context Lake với mô hình tính phí dễ dự toán theo User và Server thay vì theo GB log/ngày."
      },
      {
        title: "Hợp nhất phân tích XDR/MDR và tra cứu lịch sử trên Unified Context Lake",
        scenario:
          "Cho phép đội ngũ an ninh truy vấn dữ liệu log quá khứ phục vụ điều tra số (forensics) mà không cần vận hành hệ thống SIEM rời rạc."
      }
    ],
    shortSummary:
      "Giải pháp SIEM thế hệ mới mở rộng trực tiếp trên nền tảng XDR/MDR và Unified Context Lake (500+ nguồn tích hợp), lưu trữ log 13 tháng tiêu chuẩn (mở rộng 3–10 năm) với cách tính phí theo User và Server.",
    positioning: {
      headline: "Lưu trữ log dài hạn (13 tháng – 10 năm) & phân tích hợp nhất theo User và Server",
      whereItFits:
        "Gói mở rộng (Add-on) trên nền tảng Sophos XDR hoặc Sophos MDR / MDR Plus, hợp nhất việc lưu trữ log tuân thủ và tìm kiếm lịch sử ngay trên Unified Context Lake.",
      idealCustomer:
        "Doanh nghiệp tài chính, sản xuất, y tế, thương mại điện tử đang dùng hoặc triển khai Sophos XDR hoặc MDR / MDR Plus và có nhu cầu lưu log kiểm toán dài hạn (ISO 27001, PCI-DSS) với ngân sách dễ kiểm soát."
    },
    strengths: [
      "Định giá theo số lượng User và Server khớp gói XDR hoặc MDR nền tảng, tránh rủi ro đội chi phí đột biến theo lưu lượng GB log/ngày như mô hình SIEM truyền thống.",
      "Vận hành trực tiếp trên Unified Context Lake (500+ nguồn tích hợp) dùng chung với Sophos XDR và MDR, tránh phân mảnh giữa hệ thống lưu log tuân thủ và công cụ điều tra SOC.",
      "Thu thập và chuẩn hóa log đa nguồn từ sản phẩm Sophos và hạ tầng bên thứ ba (tường lửa, cloud, AD/Entra ID, máy chủ, ứng dụng).",
      "Cung cấp 13 tháng lưu trữ dữ liệu tiêu chuẩn và tùy chọn mở rộng 3, 5, 7 hoặc 10 năm (Data Retention Add-on) phục vụ truy vết sự cố lịch sử và xuất báo cáo kiểm toán ISO 27001, PCI-DSS.",
      "Giảm khối lượng vận hành hạ tầng lưu trữ và viết parser thủ công nhờ kiến trúc cloud-native quản trị trên Sophos Fusion."
    ],
    requiresBefore: ["sophos-xdr", "sophos-mdr"],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "Add-on XDR/MDR · Theo User/Server",
      coreSectionLabel: "Năng lực SIEM thế hệ mới",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      kpiStrip: [
        { value: "13 tháng", label: "Lưu trữ chuẩn" },
        { value: "3–10 năm", label: "Mở rộng lưu log" },
        { value: "0 phí GB", label: "Tính theo User/Server" }
      ],
      coreChips: [
        "500+ Nguồn tích hợp",
        "Unified Context Lake",
        "Chuẩn hóa log bằng AI",
        "ISO 27001 / PCI-DSS"
      ],
      addonChips: [
        "+ Data Retention 3–10 năm"
      ],
      standoutTiles: [
        { icon: "chart", title: "Không tính theo GB/ngày", sub: "Dự toán gọn theo User & Server" },
        { icon: "clock", title: "Lưu log 13 tháng – 10 năm", sub: "Sẵn sàng kiểm toán & điều tra lịch sử" },
        { icon: "sparkles", title: "Chuẩn hóa log bằng AI", sub: "Giảm công sức viết parser thủ công" },
        { icon: "next-gen-siem", title: "Chung giao diện XDR/MDR", sub: "Không phải vận hành SIEM rời rạc" }
      ],
      problemSolved: "Lưu trữ log kiểm toán dài hạn (13 tháng – 10 năm) từ 500+ nguồn mà không lo đội chi phí theo GB log/ngày.",
      bestFor: "Tổ chức tài chính, sản xuất, y tế đang dùng XDR/MDR cần lưu log dài hạn cho ISO 27001, PCI-DSS.",
      pricingSummary: "Add-on khớp 1:1 User & Server với XDR/MDR · Không tính phí theo lưu lượng GB log/ngày.",
      keyHighlights: [
        "Lưu trữ chuẩn 13 tháng kèm tùy chọn Data Retention mở rộng 3, 5, 7 hoặc 10 năm ngay trên Context Lake.",
        "Thu thập và chuẩn hóa log bằng AI từ 500+ nguồn hạ tầng đa hãng, giảm công sức viết parser thủ công.",
        "Tra cứu lịch sử ngay trên cùng giao diện điều tra XDR/MDR, không phải vận hành SIEM rời rạc."
      ],
      quickLinks: {
        licensing: { pillar: "secops", tierIdx: 2, label: "Xem nền tảng XDR/MDR (Tab 3)" },
        bom: { label: "Lập BOM (Tab 6)" }
      },
      focusStage: {
        tagline: "Lưu log kiểm toán 13 tháng đến 10 năm trên Context Lake — Không phí theo GB/ngày",
        tabs: {
          sync: "2. Chuỗi Thu thập & AI",
          licensing: "3. Lưu trữ & Định giá SIEM"
        },
        kpis: [
          { value: "500+ Nguồn", label: "Thu thập & chuẩn hóa bằng AI" },
          { value: "13 Tháng", label: "Lưu trữ chuẩn phục vụ kiểm toán" },
          { value: "Tới 10 Năm", label: "Mở rộng Data Retention (3/5/7/10 năm)" },
          { value: "Theo User/Server", label: "Không tính phí theo GB log/ngày" }
        ],
        tileDetails: [
          "Khắc phục nỗi lo đội ngân sách vì bùng nổ lưu lượng log: định giá hoàn toàn theo User và Server, không thu phí theo dung lượng GB/ngày.",
          "Thời hạn lưu trữ mặc định 13 tháng đáp ứng các kỳ kiểm toán năm, mở rộng linh hoạt 3, 5, 7 hoặc 10 năm theo quy định ngành.",
          "Chuẩn hóa log từ 500+ nguồn tích hợp trên nền cloud-native, giảm khối lượng viết và bảo trì parser thủ công.",
          "Vận hành ngay trong bảng điều khiển Sophos XDR / MDR hợp nhất, tra cứu lịch sử tập trung trên Unified Context Lake."
        ],
        tileScenarios: [
          "Ngân hàng, chứng khoán hoặc bệnh viện chịu quy định lưu log kiểm toán 3–5 năm theo chuẩn PCI-DSS / ISO 27001 nhưng lo phí GB tăng vọt.",
          "Hệ thống có nhiều Firewall, Cloud, Máy chủ và ứng dụng tạo lượng log tăng đột biến khi mở rộng chi nhánh hoặc phát sinh sự kiện bất thường.",
          "Đội SOC cần tra cứu lại dấu vết sự cố cách đây 9 tháng ngay trên cùng giao diện XDR/MDR mà không cần vận hành SIEM rời rạc.",
          "Cung cấp bức tranh tổng hợp tuân thủ nhật ký trực tiếp cho Sophos CISO Advantage khi báo cáo kiểm toán định kỳ."
        ],
        syncTitle: "Thu thập Đa nguồn & Chuẩn hóa Log bằng AI trên Context Lake",
        syncSub: "Biến dữ liệu nhật ký rời rạc từ 500+ hệ thống thành kho lịch sử chuẩn hóa chung giao diện với XDR / MDR.",
        syncPill: "Không phí GB/ngày · Chung XDR/MDR",
        syncIcons: ["next-gen-siem", "sparkles", "chart"],
        syncSteps: [
          {
            step: "01",
            role: "Thu thập 500+ Nguồn",
            actor: "Unified Context Lake",
            detail: "Tập hợp nhật ký từ tường lửa, cloud, AD/Entra ID, máy chủ, ứng dụng và 500+ nguồn tích hợp trên nền XDR / MDR."
          },
          {
            step: "02",
            role: "Chuẩn hóa Dữ liệu",
            actor: "Cloud-Native & AI Search",
            detail: "Chuẩn hóa cấu trúc trường log trên nền cloud-native và hỗ trợ truy vấn ngữ cảnh AI, giảm tải bảo trì parser thủ công."
          },
          {
            step: "03",
            role: "Lưu trữ & Tra cứu",
            actor: "13 Tháng Chuẩn · 3–10 Năm Add-on",
            detail: "Truy vấn nhanh phục vụ kiểm toán ISO 27001 / PCI-DSS và điều tra truy vết lịch sử ngay trong một giao diện."
          }
        ],
        syncNote: "Mở rộng trực tiếp từ Sophos XDR hoặc Sophos MDR / MDR Plus trên cùng Unified Context Lake — hỗ trợ báo cáo tuân thủ cho CISO Advantage.",
        archTitle: "Các Mốc Lưu trữ Log Bảo mật trên Unified Context Lake",
        archSub: "Kế thừa trọn vẹn dữ liệu XDR/MDR (90 ngày) và mở rộng dài hạn theo yêu cầu tuân thủ từng ngành dọc.",
        deployNote: "500+ Nguồn tích hợp · Không tính phí theo GB",
        hardwareBands: [
          { segment: "Nền tảng sẵn có", models: "Context Lake (XDR/MDR)", scale: "Lưu trữ mặc định trong gói XDR/MDR", throughput: "90 Ngày tiêu chuẩn", barPct: 25 },
          { segment: "Kiểm toán Hàng năm", models: "Next-Gen SIEM Chuẩn", scale: "500+ Tích hợp & Chuẩn hóa bằng AI", throughput: "13 Tháng tiêu chuẩn", barPct: 55 },
          { segment: "Ngành Tài chính / Y tế", models: "Data Retention 3 – 5 Năm", scale: "Phục vụ kiểm toán định kỳ đa năm", throughput: "Mở rộng 3 / 5 Năm", barPct: 80 },
          { segment: "Lưu trữ Lịch sử Sâu", models: "Data Retention 7 – 10 Năm", scale: "Đáp ứng yêu cầu pháp lý khắt khe", throughput: "Mở rộng 7 / 10 Năm", barPct: 100 }
        ],
        licMatrixLabel: "Gói Bản quyền Sophos Next-Gen SIEM & Tùy chọn Lưu trữ (12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Sophos Next-Gen SIEM (Chuẩn 13 Tháng)",
            tag: "Gói Nền tảng SIEM",
            variant: "base",
            desc: "Gói mở rộng SIEM lưu trữ 13 tháng hợp nhất ngay trong giao diện điều tra Sophos XDR / MDR.",
            highlights: [
              "Lưu trữ log chuẩn hóa kéo dài 13 tháng phục vụ điều tra & kiểm toán",
              "Kết nối trực tiếp 500+ nguồn bảo mật, hạ tầng mạng và Cloud",
              "Chuẩn hóa log cloud-native & AI Search, giảm viết parser thủ công",
              "Định giá theo User & Server — không tính phí theo GB log/ngày"
            ],
            fitFor: "Doanh nghiệp dùng XDR/MDR cần lưu log vượt mức 90 ngày tới 13 tháng"
          },
          {
            name: "Gói Mở rộng Data Retention (3 – 10 Năm)",
            tag: "Add-on mở rộng (mua kèm)",
            variant: "base",
            desc: "Bổ sung thời hạn lưu giữ nhật ký lên 3, 5, 7 hoặc 10 năm cho các đơn vị chịu thanh tra định kỳ.",
            highlights: [
              "Tùy chọn linh hoạt chính xác mốc 3 năm, 5 năm, 7 năm hoặc 10 năm",
              "Phục vụ yêu cầu lưu trữ kiểm toán ISO 27001, PCI-DSS, SOC 2, HIPAA",
              "Truy xuất lại dữ liệu lịch sử ngay trên cùng giao diện Sophos Fusion",
              "Dự toán ngân sách dài hạn minh bạch theo User & Server"
            ],
            fitFor: "Ngân hàng, tài chính, bảo hiểm, sản xuất & y tế cần lưu log 3–10 năm"
          }
        ],
        addons: {
          tone: "prereq",
          badge: "Điều kiện tiên quyết",
          title: "Bắt buộc có sẵn nền tảng Sophos XDR hoặc Sophos MDR / MDR Plus",
          detail: "Next-Gen SIEM mở rộng trực tiếp Unified Context Lake của gói XDR hoặc MDR hiện hữu mà không cần dựng hạ tầng SIEM rời."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Định giá",
          title: "Tính theo Tổng Users + Servers · Không phí GB log/ngày",
          detail: "Khớp số lượng tổng Users + Servers với gói XDR/MDR nền tảng, giúp IT dự toán chi phí chính xác ngay từ đầu."
        }
      }
    },
    synchronizedWith: [],
    syncStory:
      "Được xây dựng như phần mở rộng trên Unified Context Lake (500+ tích hợp) của Sophos XDR và MDR, Sophos Next-Gen SIEM cho phép chuyên gia SOC hoặc đội nội bộ truy vấn ngược dữ liệu log đa nguồn trong 13 tháng đến 10 năm ngay trên cùng màn hình điều tra sự cố, đồng thời cung cấp dữ liệu phục vụ đánh giá tuân thủ sang CISO Advantage.",
    licensing: {
      model: "Gói bổ sung (Add-on)",
      packages: [
        "Sophos Next-Gen SIEM (500+ nguồn tích hợp, lưu trữ 13 tháng tiêu chuẩn)",
        "Data Retention Add-on (tùy chọn): mở rộng 3, 5, 7 hoặc 10 năm"
      ],
      prerequisites:
        "Bắt buộc có Sophos XDR hoặc MDR / MDR Plus trước (khớp tổng User và Server).",
      metric:
        "Theo User và Server khớp gói XDR/MDR (không tính theo GB log/ngày)."
    }
  },
  {
    id: "sophos-ciso-advantage",
    wheelOrder: 15,
    showOnWheel: true,
    brandPrefix: "SOPHOS",
    name: "CISO ADVANTAGE",
    fullName: "Sophos CISO Advantage",
    poweredBy: "",
    iconKey: "ciso-advantage",
    category: "governance",
    productType: "Nền tảng quản trị rủi ro chiến lược & vCISO ứng dụng Agentic AI",
    deploymentModels: [
      "Nền tảng SaaS độc lập trên Sophos Fusion",
      "Hỗ trợ quản lý đa khách hàng (Multi-tenant) cho đối tác dịch vụ vCISO"
    ],
    targetSegments: ["Mid-Market", "Enterprise", "MSP"],
    useCases: ["vciso-risk", "compliance"],
    productUseCases: [
      {
        title: "Đánh giá trưởng thành an ninh theo NIST CSF, ISO 27001 & CIS v8",
        scenario:
          "Tự động ánh xạ năng lực phòng thủ hiện tại của doanh nghiệp vào các khung chuẩn quốc tế để chỉ ra các khoảng trống kiểm soát ưu tiên."
      },
      {
        title: "Báo cáo rủi ro & lập lộ trình đầu tư cho Ban giám đốc / HĐQT",
        scenario:
          "Tổng hợp dữ liệu kỹ thuật và hồ sơ rủi ro thành bảng báo cáo trực quan giúp lãnh đạo ra quyết định phân bổ ngân sách an toàn thông tin."
      },
      {
        title: "Chuẩn hóa dịch vụ tư vấn vCISO định kỳ cho MSP / Partner",
        scenario:
          "Cung cấp công cụ tự động đánh giá, theo dõi tiến độ cải thiện hằng quý để đối tác triển khai dịch vụ CISO ảo cho nhiều khách hàng."
      }
    ],
    shortSummary:
      "Nền tảng quản trị rủi ro an ninh mạng độc lập trên Sophos Fusion ứng dụng Agentic AI giúp thu hẹp khoảng trống thiếu hụt nhân sự CISO, tự động đối chiếu khung chuẩn NIST/ISO/CIS v8 và hỗ trợ đối tác cung cấp dịch vụ vCISO.",
    positioning: {
      headline: "Quản trị rủi ro cấp chiến lược bằng Agentic AI — Chuẩn hóa báo cáo lên Ban điều hành",
      whereItFits:
        "Lớp quản trị chiến lược trên Sophos Fusion, vận hành độc lập hoặc kết nối với các sản phẩm Sophos sẵn có để tổng hợp tín hiệu kỹ thuật thành lộ trình giảm thiểu rủi ro.",
      idealCustomer:
        "Doanh nghiệp Mid-Market/Enterprise chưa có CISO chuyên trách hoặc Giám đốc CNTT cần báo cáo tuân thủ cho lãnh đạo, cùng các đối tác MSP triển khai dịch vụ tư vấn vCISO."
    },
    strengths: [
      "Ứng dụng Agentic AI để tổng hợp hiện trạng bảo mật của tổ chức và đề xuất thứ tự ưu tiên các hành động giảm thiểu rủi ro.",
      "Tự động đối chiếu (mapping) mức độ sẵn sàng hiện tại theo các khung tiêu chuẩn phổ biến: NIST CSF, ISO 27001 và CIS Controls v8.",
      "Tạo báo cáo trực quan phù hợp cho Ban giám đốc và Hội đồng quản trị (board-ready insights), giúp minh bạch tiến độ cải thiện an toàn thông tin theo thời gian.",
      "Thu hẹp khoảng trống thiếu hụt nhân sự CISO chuyên trách bằng công cụ theo dõi liên tục và lộ trình khuyến nghị thực tế cho CIO / IT Manager.",
      "Cung cấp nền tảng chuẩn hóa cho MSP và đối tác trên Sophos Fusion để tổ chức các buổi đánh giá định kỳ (QBR) và vận hành dịch vụ vCISO."
    ],
    requiresBefore: [],
    includesProducts: [],
    consultPitch: {
      layout: "visual-bento",
      badgeLabel: "SaaS độc lập · Agentic AI vCISO",
      coreSectionLabel: "Quản trị rủi ro & tuân thủ (GRC)",
      standoutSectionLabel: "Điểm nổi trội Sophos",
      coreChips: [
        "NIST CSF",
        "ISO 27001",
        "CIS Controls v8",
        "Board-Ready Reports",
        "Multi-tenant MSP"
      ],
      standoutTiles: [
        { icon: "chart", title: "Báo cáo Ban giám đốc", sub: "Trực quan hóa rủi ro & lộ trình đầu tư" },
        { icon: "advisory", title: "Ánh xạ khung chuẩn", sub: "Tự đối chiếu NIST, ISO 27001, CIS v8" },
        { icon: "sparkles", title: "Đề xuất bằng Agentic AI", sub: "Xếp thứ tự ưu tiên giảm thiểu rủi ro" },
        { icon: "ciso-advantage", title: "Hỗ trợ dịch vụ vCISO", sub: "Quản lý đa khách hàng cho đối tác MSP" }
      ],
      problemSolved: "Đánh giá mức độ sẵn sàng theo NIST CSF, ISO 27001, CIS v8 và tạo báo cáo rủi ro trực quan trình Ban giám đốc.",
      bestFor: "Doanh nghiệp chưa có CISO chuyên trách, IT Manager cần lập lộ trình đầu tư hoặc MSP làm dịch vụ vCISO.",
      pricingSummary: "Theo User (1–3 năm hoặc MSP Flex) · Chạy độc lập trên cloud, tự khai thác thêm tín hiệu Sophos.",
      keyHighlights: [
        "Agentic AI tự động đối chiếu hiện trạng bảo mật vào khung NIST CSF, ISO 27001 và CIS Controls v8.",
        "Xuất báo cáo rủi ro và thứ tự ưu tiên đầu tư rõ ràng (board-ready) cho Ban lãnh đạo.",
        "Cung cấp không gian đa khách hàng (multi-tenant) giúp đối tác MSP chuẩn hóa dịch vụ tư vấn vCISO."
      ],
      quickLinks: {
        bom: { label: "Lập BOM (Tab 6)" }
      },
      focusStage: {
        tagline: "Quản trị rủi ro theo NIST, ISO 27001, CIS v8 & báo cáo lãnh đạo",
        tabs: {
          sync: "2. Quy trình vCISO",
          licensing: "3. Mô hình & Bản quyền"
        },
        kpis: [
          { value: "NIST · ISO · CIS", label: "Đối chiếu các khung chuẩn phổ biến" },
          { value: "Agentic AI", label: "Xếp ưu tiên lộ trình giảm rủi ro" },
          { value: "Board-Ready", label: "Báo cáo trực quan cho Ban giám đốc" },
          { value: "Multi-Tenant", label: "Chuẩn hóa dịch vụ vCISO cho Partner" }
        ],
        tileDetails: [
          "Chuyển hóa các thông số kỹ thuật rời rạc thành báo cáo trực quan cấp điều hành, giúp Ban giám đốc thấy rõ mức độ rủi ro và hiệu quả đầu tư.",
          "Tự động đối chiếu hiện trạng an ninh mạng của tổ chức với các khung tiêu chuẩn quốc tế NIST CSF, ISO 27001 và CIS Controls v8.",
          "Agentic AI tự đề xuất danh sách hành động ưu tiên và lộ trình nâng cấp từng bước phù hợp ngân sách doanh nghiệp.",
          "Hỗ trợ không gian quản trị đa khách hàng (Multi-Tenant) giúp Partner / MSP đóng gói dịch vụ tư vấn vCISO chuyên nghiệp định kỳ."
        ],
        tileScenarios: [
          "IT Manager cần trình bày thuyết phục Hội đồng Quản trị tại sao cần bổ sung MFA/ITDR hoặc nâng cấp hạ tầng vào ngân sách năm tới.",
          "Doanh nghiệp chuẩn bị đánh giá chứng nhận ISO 27001 hoặc kiểm tra tuân thủ CIS v8 nhưng chưa có nhân sự CISO toàn thời gian.",
          "Đơn vị mới dùng vài sản phẩm đơn lẻ hoặc chưa dùng nhiều giải pháp Sophos vẫn có thể đo lường trưởng thành bảo mật định kỳ.",
          "Đối tác MSP tổ chức họp đánh giá hàng quý (QBR) cho nhiều khách hàng với bộ biểu mẫu và điểm số chuẩn hóa thống nhất."
        ],
        syncTitle: "Quy trình Đánh giá Trưởng thành & Tư vấn Chiến lược vCISO",
        syncSub: "Khai thác tín hiệu rủi ro từ hệ sinh thái Sophos, đối chiếu khung chuẩn quốc tế và xuất báo cáo cho Ban giám đốc.",
        syncPill: "Agentic AI · SaaS Độc lập",
        syncIcons: ["advisory", "sparkles", "chart"],
        syncSteps: [
          {
            step: "01",
            role: "Tổng hợp Ngữ cảnh",
            actor: "Tín hiệu Sophos & Khảo sát Hiện trạng",
            detail: "Chạy độc lập hoặc tự động tiếp nhận tín hiệu từ Managed Risk, ITDR, AI Defense, XDR/MDR và Next-Gen SIEM."
          },
          {
            step: "02",
            role: "Ánh xạ & Ưu tiên AI",
            actor: "NIST / ISO 27001 / CIS v8 & AI",
            detail: "Chấm điểm trưởng thành theo khung chuẩn quốc tế và dùng Agentic AI xếp hạng ưu tiên hành động giảm thiểu rủi ro."
          },
          {
            step: "03",
            role: "Báo cáo Lãnh đạo",
            actor: "Board-Ready & Multi-Tenant vCISO",
            detail: "Xuất báo cáo trực quan cho Ban giám đốc / HĐQT và theo dõi tiến độ lộ trình đầu tư bảo mật theo từng quý."
          }
        ],
        syncNote: "Vận hành SaaS độc lập trên Sophos Fusion; tự động gia tăng chiều sâu phân tích khi kết nối thêm dữ liệu từ các sản phẩm Sophos khác.",
        archTitle: "4 Trụ cột Quản trị An ninh Chiến lược trên Sophos CISO Advantage",
        archSub: "Cầu nối ngôn ngữ giữa kỹ thuật vận hành IT hàng ngày và bài toán quản trị rủi ro kinh doanh của Ban lãnh đạo.",
        deployNote: "SaaS độc lập · Sẵn sàng cho cả End-User & MSP",
        hardwareBands: [
          { segment: "Khung quản trị rủi ro", models: "NIST CSF", scale: "Đánh giá trưởng thành & khoảng trống", throughput: "Đối chiếu chuẩn hóa", barPct: 90 },
          { segment: "Tiêu chuẩn Quốc tế", models: "ISO 27001", scale: "Rà soát khoảng trống kiểm soát an ninh", throughput: "Đánh giá sẵn sàng tuân thủ", barPct: 100 },
          { segment: "Kiểm soát Thực thi", models: "CIS Controls v8", scale: "Danh mục hành động kỹ thuật thực tế", throughput: "Xếp hạng Agentic AI", barPct: 85 },
          { segment: "Dịch vụ Đối tác", models: "Multi-Tenant vCISO", scale: "Quản trị & báo cáo định kỳ đa khách hàng", throughput: "Board-Ready Reports", barPct: 95 }
        ],
        licMatrixLabel: "2 Mô hình Sử dụng Sophos CISO Advantage (1 Nền tảng SaaS · 12 / 24 / 36 Tháng)",
        licenseTiers: [
          {
            name: "Doanh nghiệp Tự vận hành",
            tag: "Nội bộ Doanh nghiệp",
            variant: "base",
            desc: "Dành cho tổ chức chưa có CISO chuyên trách muốn lập lộ trình bảo mật chuẩn & báo cáo HĐQT.",
            highlights: [
              "Đánh giá định kỳ theo NIST CSF, ISO 27001 & CIS Controls v8",
              "Agentic AI đề xuất thứ tự ưu tiên đầu tư tối ưu ngân sách",
              "Tự động tạo báo cáo rủi ro trực quan cho Ban giám đốc",
              "Triển khai SaaS độc lập, không bắt buộc mua gói nền tảng trước"
            ],
            fitFor: "Doanh nghiệp cần lộ trình CISO & minh bạch ưu tiên đầu tư"
          },
          {
            name: "Đối tác Cung cấp Dịch vụ vCISO",
            tag: "Đối tác Quản trị (MSP)",
            variant: "base",
            desc: "Trang bị cho Partner công cụ quản trị đa khách hàng để cung cấp dịch vụ tư vấn vCISO định kỳ giá trị cao.",
            highlights: [
              "Bảng điều khiển Multi-Tenant theo dõi điểm rủi ro nhiều khách hàng",
              "Chuẩn hóa báo cáo họp đánh giá định kỳ (QBR) cho nhiều khách hàng",
              "Tự động khai thác dữ liệu từ MDR, ITDR, Managed Risk đang quản lý",
              "Làm rõ khoảng trống an ninh giúp tư vấn lộ trình nâng cấp thuyết phục"
            ],
            fitFor: "Partner / MSP Sophos phát triển dịch vụ tư vấn chiến lược vCISO"
          }
        ],
        addons: {
          tone: "bundle",
          badge: "Liên thông Hệ sinh thái",
          title: "Tự thu nhận tín hiệu Managed Risk, ITDR & MDR",
          detail: "Có thể dùng độc lập hoàn toàn hoặc kết hợp thêm các giải pháp kỹ thuật Sophos để tự động cập nhật dữ liệu bằng chứng."
        },
        haRule: {
          tone: "metric",
          badge: "Quy tắc Cấp phép",
          title: "1 License / User · 12 / 24 / 36 Tháng hoặc MSP Flex",
          detail: "Cấp phép nền tảng SaaS theo số lượng User của tổ chức được quản trị rủi ro trên CISO Advantage."
        }
      }
    },
    synchronizedWith: [],
    syncStory:
      "Sophos CISO Advantage vận hành độc lập trên Sophos Fusion và có thể khai thác thêm tín hiệu từ Sophos Managed Risk, ITDR, AI Defense, XDR / MDR và Next-Gen SIEM, qua đó cập nhật mức độ tuân thủ NIST CSF, ISO 27001, CIS v8 dựa trên dữ liệu thực tế thay vì tổng hợp bảng tính thủ công.",
    licensing: {
      model: "Độc lập (Standalone)",
      packages: [
        "Sophos CISO Advantage (NIST CSF, ISO 27001, CIS v8 & lộ trình rủi ro vCISO)"
      ],
      prerequisites:
        "Độc lập (không yêu cầu gói nền tảng); tự khai thác thêm tín hiệu Sophos sẵn có.",
      metric:
        "Theo User (thuê bao 1–3 năm hoặc MSP Flex hằng tháng cho vCISO)."
    }
  }
];
