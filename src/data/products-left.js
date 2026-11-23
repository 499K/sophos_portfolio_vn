window.SP = window.SP || {};

window.SP.PRODUCTS_LEFT = [
  {
    id: "sophos-ai-defense",
    wheelOrder: 8,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "AI DEFENSE",
    fullName: "Sophos AI Defense",
    poweredBy: "",
    iconKey: "ai-defense",
    category: "governance",
    productType: "Quản trị & Bảo mật Ứng dụng AI Doanh nghiệp (AI Governance & Security)",
    deploymentModels: [
      "Quản lý tập trung trên Sophos Fusion Cloud (trước đây là Sophos Central)",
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
          "Kiểm soát hành vi dán mã nguồn, số liệu tài chính hoặc dữ liệu khách hàng lên các nền tảng AI công cộng chưa được doanh nghiệp kiểm soát."
      }
    ],
    shortSummary:
      "Nhận diện việc sử dụng Shadow AI trong tổ chức (công cụ GenAI, tiện ích mở rộng trình duyệt và AI agent ngoài phạm vi kiểm soát) và áp dụng chính sách kiểm soát để giảm rủi ro rò rỉ dữ liệu nhạy cảm.",
    positioning: {
      headline: "Hiển thị Shadow AI và thiết lập ranh giới sử dụng GenAI an toàn",
      whereItFits:
        "Lớp quản trị và kiểm soát hành vi tương tác với AI tạo sinh (chatbot LLM, browser extensions, AI coding assistants và AI agent) gắn trên nền tảng Sophos EDR, XDR hoặc MDR / MDR Plus.",
      idealCustomer:
        "Tổ chức có nhân viên sử dụng công cụ GenAI trong công việc hằng ngày, đội phát triển phần mềm dùng trợ lý viết code, hoặc doanh nghiệp cần minh bạch dữ liệu để đáp ứng ISO 27001 và chính sách nội bộ."
    },
    strengths: [
      "Tăng khả năng quan sát Shadow AI: thống kê các công cụ GenAI không được phê duyệt, tiện ích mở rộng trình duyệt, ứng dụng LLM và AI agent đang hoạt động ngoài danh mục quản lý của IT.",
      "Hỗ trợ thiết lập chính sách phân cấp theo nhóm người dùng: cho phép có ghi nhận, hiển thị cảnh báo nhắc nhở, hoặc chặn các dịch vụ AI chưa đạt chuẩn bảo mật.",
      "Giảm nguy cơ lộ lọt thông tin nhạy cảm (dữ liệu khách hàng, mã nguồn, tài liệu nội bộ) khi nhân viên nhập nội dung vào các công cụ AI công cộng.",
      "Đưa tín hiệu rủi ro sử dụng AI về Unified Context Lake để phục vụ theo dõi tập trung cùng sự kiện từ Endpoint, XDR hoặc MDR.",
      "Hỗ trợ doanh nghiệp định hướng nhân viên chuyển sang các nền tảng AI được phê duyệt thay vì áp dụng biện pháp cấm cứng nhắc."
    ],
    requiresBefore: ["sophos-edr", "sophos-xdr", "sophos-mdr"],
    synchronizedWith: [],
    syncStory:
      "Hoạt động trên nền tảng Sophos EDR / XDR / MDR, Sophos AI Defense chia sẻ dữ liệu nhận diện ứng dụng và AI agent với Unified Context Lake; khi kết hợp cùng Sophos Workspace Protection và CISO Advantage, tổ chức có thêm cơ chế thực thi trên trình duyệt và số liệu đưa vào báo cáo quản trị rủi ro.",
    licensing: {
      model: "Gói bổ sung (Add-on)",
      packages: [
        "Sophos AI Defense (phát hiện & kiểm soát Shadow AI, browser extensions, AI agent)"
      ],
      prerequisites:
        "Bắt buộc có Sophos EDR, XDR hoặc MDR / MDR Plus trước (khớp 1:1 User & Server).",
      metric:
        "Theo User và Server khớp 1:1 với gói nền tảng."
    }
  },
  {
    id: "sophos-switch",
    wheelOrder: 9,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "SWITCH",
    fullName: "Sophos Switch",
    poweredBy: "",
    iconKey: "switch",
    category: "network",
    productType: "Thiết bị Chuyển mạch Lớp Truy cập Quản lý Cloud (Cloud-Managed Access Switch)",
    deploymentModels: [
      "Phần cứng Switch 8 / 24 / 48 cổng (tùy chọn PoE / PoE+)",
      "Quản trị tập trung trên Sophos Fusion (trước đây là Sophos Central) qua gói Support and Services hoặc Web UI/CLI cục bộ"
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
          "Tách biệt lưu lượng giữa mạng nhân viên, thiết bị IoT và hệ thống nội bộ; áp dụng kiểm soát DHCP Snooping và ARP Inspection ở tầng Layer 2."
      },
      {
        title: "Quản trị & cập nhật cấu hình switch đa chi nhánh từ xa",
        scenario:
          "Theo dõi trạng thái từng cổng mạng, cấu hình VLAN và xử lý sự cố tập trung trên Sophos Fusion mà không cần kỹ sư tới tận chi nhánh."
      }
    ],
    shortSummary:
      "Thiết bị chuyển mạch lớp truy cập hỗ trợ quản trị tập trung trên đám mây Sophos Fusion và kết nối Security Heartbeat để cô lập cổng mạng khi phát hiện thiết bị có dấu hiệu nhiễm mã độc.",
    positioning: {
      headline: "Chuyển mạch mạng lớp truy cập — Hỗ trợ cô lập thiết bị rủi ro tại tầng Layer 2",
      whereItFits:
        "Lớp kết nối mạng nội bộ có dây tại văn phòng và chi nhánh, giúp hợp nhất quản lý Switch cùng Firewall và Wireless trên bảng điều khiển Sophos Fusion.",
      idealCustomer:
        "Doanh nghiệp vừa và nhỏ, hệ thống chuỗi cửa hàng, trường học, phòng khám hoặc MSP muốn chuẩn hóa hạ tầng mạng chi nhánh và vận hành từ xa."
    },
    strengths: [
      "Hỗ trợ Synchronized Security ở tầng LAN: phối hợp tín hiệu Security Heartbeat (khi dùng cùng Endpoint/Firewall) để tự động hạn chế hoặc cách ly cổng mạng của thiết bị bất thường.",
      "Giảm rủi ro di chuyển ngang giữa các máy trong cùng phân đoạn mạng nội bộ nơi lưu lượng không đi qua tường lửa biên.",
      "Hỗ trợ triển khai và quản lý cấu hình nhiều chi nhánh tập trung từ xa qua Sophos Fusion thông qua gói Switch Support and Services.",
      "Cung cấp các phiên bản 8, 24 và 48 cổng với tùy chọn cấp nguồn PoE/PoE+ cho Access Point Wi-Fi, camera IP và điện thoại văn phòng.",
      "Trang bị các tính năng mạng lớp truy cập tiêu chuẩn như VLAN, QoS, STP, Link Aggregation và xác thực cổng 802.1X."
    ],
    requiresBefore: [],
    synchronizedWith: [],
    syncStory:
      "Khi kết hợp Sophos Switch với Sophos Endpoint và Sophos Firewall, trạng thái Security Heartbeat được chia sẻ xuyên suốt từ thiết bị đầu cuối xuống cổng chuyển mạch; nếu một máy trạm chuyển trạng thái cảnh báo đỏ, cổng switch tương ứng có thể tự động chuyển sang VLAN cách ly theo chính sách.",
    licensing: {
      model: "Phần cứng + Dịch vụ quản trị Cloud",
      packages: [
        "Phần cứng Sophos Switch (8 / 24 / 48 cổng; tùy chọn PoE / PoE+)",
        "Sophos Switch Support and Services (quản trị Sophos Fusion & hỗ trợ phần cứng)"
      ],
      prerequisites:
        "Chạy độc lập qua Web UI/CLI; cần Switch Support and Services để quản trị trên Sophos Fusion.",
      metric:
        "Mua phần cứng một lần + thuê bao theo thiết bị (1–3 năm hoặc MSP Flex)."
    }
  },
  {
    id: "sophos-mobile",
    wheelOrder: 10,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "MOBILE",
    fullName: "Sophos Mobile",
    poweredBy: "",
    iconKey: "mobile",
    category: "endpoint",
    productType: "Quản lý Thiết bị & Bảo mật Di động Hợp nhất (UEM & Mobile Threat Defense)",
    deploymentModels: [
      "Quản trị tập trung trên Sophos Fusion (trước đây là Sophos Central)",
      "Sophos Mobile Threat Defense (iOS / Android / ChromeOS)",
      "Tích hợp Microsoft Intune & Conditional Access"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["hybrid-work", "compliance"],
    productUseCases: [
      {
        title: "Quản trị tập trung vòng đời thiết bị iOS, Android & Windows (UEM)",
        scenario:
          "Cấp phát tự động hồ sơ Wi-Fi, VPN, email công ty, đẩy ứng dụng nội bộ và thực hiện khóa/xóa dữ liệu từ xa khi thiết bị bị thất lạc."
      },
      {
        title: "Tách biệt dữ liệu công việc & cá nhân cho mô hình BYOD",
        scenario:
          "Tạo vùng chứa bảo mật riêng cho ứng dụng và dữ liệu doanh nghiệp trên điện thoại cá nhân nhân viên mà không can thiệp dữ liệu riêng tư."
      },
      {
        title: "Phát hiện mối đe dọa di động & kiểm tra tuân thủ (MTD)",
        scenario:
          "Cảnh báo ứng dụng chứa mã độc, liên kết lừa đảo qua SMS/Web và thiết bị bị root/jailbreak để chặn truy cập vào tài nguyên công ty."
      }
    ],
    shortSummary:
      "Giải pháp quản lý thiết bị di động (UEM) kết hợp phòng vệ mối đe dọa di động (MTD), hỗ trợ quản trị chính sách và bảo vệ thiết bị iOS, Android, ChromeOS, Windows trước ứng dụng độc hại và liên kết lừa đảo.",
    positioning: {
      headline: "Quản trị thiết bị di động & phòng vệ mối đe dọa trên cùng một bảng điều khiển",
      whereItFits:
        "Điểm kiểm soát cho điện thoại và máy tính bảng (cả thiết bị công ty cấp lẫn thiết bị cá nhân BYOD) truy cập email và ứng dụng nội bộ.",
      idealCustomer:
        "Doanh nghiệp có nhân sự kinh doanh/hiện trường dùng thiết bị di động truy cập dữ liệu công việc, hoặc tổ chức đã có MDM (như Microsoft Intune) muốn bổ sung lớp phòng vệ mối đe dọa di động."
    },
    strengths: [
      "Cung cấp cấu trúc 3 lựa chọn linh hoạt trên Sophos Fusion: Sophos Mobile Threat Defense (MTD), Sophos Mobile Device Management (MDM/UEM) hoặc gói đầy đủ Sophos Mobile kết hợp cả hai năng lực.",
      "Hỗ trợ phát hiện liên kết phishing qua SMS, ứng dụng nhắn tin, cảnh báo mạng Wi-Fi không an toàn và ứng dụng có rủi ro bảo mật.",
      "Tách biệt vùng dữ liệu công việc và dữ liệu cá nhân thông qua container bảo mật (Android Enterprise / Apple Business Manager) phù hợp cho mô hình BYOD.",
      "Hỗ trợ đồng bộ trạng thái tuân thủ của thiết bị sang Microsoft Intune / Entra ID hoặc Sophos ZTNA / Workspace Protection để giới hạn truy cập khi thiết bị bị root/jailbreak.",
      "Cho phép đội IT khóa máy hoặc xóa dữ liệu công việc từ xa khi thiết bị bị thất lạc."
    ],
    requiresBefore: [],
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
        "Theo User hoặc Thiết bị (1–3 năm hoặc MSP Flex hàng tháng)."
    }
  },
  {
    id: "sophos-wireless",
    wheelOrder: 11,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "WIRELESS",
    fullName: "Sophos Wireless",
    poweredBy: "",
    iconKey: "wireless",
    category: "network",
    productType: "Hệ thống Wi-Fi Doanh nghiệp Quản lý Cloud (AP6 Series)",
    deploymentModels: [
      "Phần cứng Access Point Sophos AP6 Series (Wi-Fi 6 / 6E trong nhà và ngoài trời)",
      "Quản trị tập trung trên Sophos Fusion (trước đây là Sophos Central) qua gói AP6 Support and Services"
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
      "Hỗ trợ cảnh báo điểm phát sóng giả mạo (Rogue AP) lân cận nhằm giảm nguy cơ đánh cắp kết nối trong văn phòng.",
      "Dễ dàng cấp nguồn qua PoE/PoE+ từ Sophos Switch và kết hợp chính sách tường lửa trên Sophos Firewall."
    ],
    requiresBefore: [],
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
        "Mua phần cứng một lần + thuê bao theo Access Point (1–3 năm hoặc MSP Flex)."
    }
  },
  {
    id: "sophos-workspace-protection",
    wheelOrder: 12,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "WORKSPACE PROTECTION",
    fullName: "Sophos Workspace Protection",
    poweredBy: "",
    iconKey: "workspace-protection",
    category: "workspace",
    productType: "Bảo vệ Không gian Làm việc Hybrid & Trình duyệt Doanh nghiệp (SASE Alternative)",
    deploymentModels: [
      "Sophos Protected Browser (công nghệ Island — chạy như trình duyệt doanh nghiệp độc lập hoặc tiện ích mở rộng Chromium)",
      "Sophos ZTNA, DNS Protection for Endpoints và Email Monitoring System",
      "Quản lý tập trung trên Sophos Fusion (trước đây là Sophos Central) — độc lập hoặc kết hợp Sophos Endpoint"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["hybrid-work", "shadow-ai", "compliance"],
    productUseCases: [
      {
        title: "Bảo vệ làm việc hybrid & nhà thầu qua Sophos Protected Browser",
        scenario:
          "Triển khai trình duyệt doanh nghiệp độc lập hoặc tiện ích mở rộng Chromium (công nghệ Island) để chặn sao chép, chụp màn hình, tải xuống hoặc tải lên dữ liệu trái phép trên máy cá nhân hoặc nhà thầu."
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
      "Tích hợp Sophos Protected Browser (công nghệ Island — chạy như trình duyệt doanh nghiệp độc lập hoặc tiện ích mở rộng Chromium): kiểm soát thao tác sao chép/dán, tải xuống tệp, in ấn, chụp màn hình và đóng watermark ngay trong trình duyệt.",
      "Cung cấp giải pháp thay thế nhẹ nhàng hơn các nền tảng SASE truyền thống: giảm độ trễ định tuyến vòng qua proxy đám mây và rút ngắn thời gian triển khai.",
      "Tích hợp Sophos ZTNA giúp cấp quyền truy cập chi tiết theo từng ứng dụng nội bộ dựa trên danh tính người dùng thay vì mở rộng toàn bộ dải mạng như VPN cũ.",
      "Bao gồm Sophos DNS Protection for Endpoints và Email Monitoring System giúp tăng lớp bảo vệ tên miền độc hại và theo dõi an toàn hộp thư.",
      "Hỗ trợ bảo vệ nhà thầu và thiết bị cá nhân BYOD nhanh chóng qua trình duyệt doanh nghiệp mà không cần can thiệp sâu vào hệ điều hành máy riêng."
    ],
    requiresBefore: [],
    synchronizedWith: [],
    syncStory:
      "Sophos Workspace Protection có thể triển khai độc lập cho người dùng Hybrid/BYOD; khi dùng cùng Sophos Endpoint hoặc Sophos Mobile, ZTNA kiểm tra thêm trạng thái sức khỏe thiết bị trước khi cho phép truy cập ứng dụng nội bộ, đồng thời kết nối với ITDR và AI Defense để tăng cường kiểm soát danh tính và dữ liệu trên trình duyệt.",
    licensing: {
      model: "Độc lập (Standalone) hoặc Bundle Endpoint",
      packages: [
        "Sophos Workspace Protection (Protected Browser, ZTNA, DNS Protection & EMS)",
        "Bundle: Sophos Endpoint Plus Workspace Protection"
      ],
      prerequisites:
        "Triển khai độc lập, không cần Sophos Firewall (thêm Endpoint để kiểm tra sức khỏe ZTNA).",
      metric:
        "Tính theo User (thuê bao năm hoặc MSP Flex hàng tháng)."
    }
  },
  {
    id: "sophos-itdr",
    wheelOrder: 13,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "ITDR",
    fullName: "Sophos ITDR",
    poweredBy: "",
    iconKey: "itdr",
    category: "identity",
    productType: "Phát hiện & Ứng cứu Mối đe dọa Danh tính (Identity Threat Detection & Response)",
    deploymentModels: [
      "Tích hợp Microsoft Entra ID (P1/P2)",
      "Giám sát Active Directory tại chỗ (On-prem AD)",
      "Quản lý trên Sophos Fusion (trước đây là Sophos Central) & Unified Context Lake"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["identity-breach", "soc-247", "compliance"],
    productUseCases: [
      {
        title: "Rà soát sai cấu hình & lỗ hổng trên Microsoft Entra ID / Active Directory",
        scenario:
          "Thực hiện 160+ bài kiểm tra cấu hình định danh tự động chạy mỗi 2 giờ (ánh xạ MITRE ATT&CK) để phát hiện tài khoản đặc quyền dư thừa, mật khẩu không hết hạn và cấu hình định danh rủi ro."
      },
      {
        title: "Giám sát lộ lọt thông tin đăng nhập trên Dark Web",
        scenario:
          "Cảnh báo sớm khi tài khoản và mật khẩu nhân sự xuất hiện trong các bộ dữ liệu bị rò rỉ công khai hoặc giao dịch trên Dark Web."
      },
      {
        title: "Phát hiện chiếm đoạt tài khoản, vượt MFA & lạm dụng Non-human identity",
        scenario:
          "Nhận diện đăng nhập bất thường, tấn công Kerberoasting và lạm dụng service principal/tài khoản máy để leo thang đặc quyền."
      },
      {
        title: "Chấm điểm rủi ro danh tính & phản ứng thu hồi phiên truy cập",
        scenario:
          "Cập nhật điểm rủi ro hằng ngày theo từng tài khoản và hỗ trợ khóa tài khoản, buộc đặt lại mật khẩu hoặc chuyển xử lý sang Sophos MDR."
      }
    ],
    shortSummary:
      "Phát hiện bất thường danh tính và đánh giá rủi ro tài khoản liên tục thông qua tích hợp trực tiếp với Microsoft Entra ID và Active Directory tại chỗ, kết hợp 160+ bài kiểm tra tự động mỗi 2 giờ.",
    positioning: {
      headline: "Bảo vệ hệ thống định danh — Phát hiện sớm rủi ro tài khoản trên Entra ID & AD",
      whereItFits:
        "Lớp phòng thủ chuyên trách bề mặt tấn công danh tính (Identity) trên Sophos Fusion, có thể mua độc lập hoặc bổ sung để kết nối tín hiệu với Endpoint, XDR và MDR.",
      idealCustomer:
        "Doanh nghiệp đang vận hành Microsoft 365 / Entra ID (P1/P2) hoặc Active Directory nội bộ, cần rà soát sai lệch cấu hình đặc quyền và phát hiện hành vi chiếm đoạt tài khoản."
    },
    strengths: [
      "Hỗ trợ bảo vệ đồng thời cả danh tính đám mây (Microsoft Entra ID) lẫn danh tính nội bộ (Active Directory tại chỗ) trên cùng giao diện Sophos Fusion.",
      "Sử dụng AI chấm điểm rủi ro (AI risk scoring) cập nhật hằng ngày cho từng người dùng và tài khoản đặc quyền, giúp IT tập trung xử lý các tài khoản có mức độ phơi nhiễm cao.",
      "Thực thi 160+ bài kiểm tra cấu hình định danh tự động mỗi 2 giờ (ánh xạ MITRE ATT&CK) nhằm phát hiện sai cấu hình AD/Entra ID, chuỗi leo thang đặc quyền và dấu hiệu lộ thông tin xác thực.",
      "Phát hiện các hành vi tấn công danh tính phổ biến như đăng nhập bất thường (impossible travel), tấn công MFA fatigue, Kerberoasting hoặc Pass-the-Hash.",
      "Cung cấp ngữ cảnh danh tính trực tiếp vào Unified Context Lake để kết hợp điều tra cùng XDR/MDR hoặc cảnh báo sớm khi tài khoản bị lợi dụng."
    ],
    requiresBefore: [],
    synchronizedWith: [],
    syncStory:
      "Nhiều chuỗi tấn công ransomware hiện đại khởi phát từ thông tin đăng nhập bị đánh cắp. Khi Sophos ITDR ghi nhận tài khoản AD hoặc Entra ID có điểm rủi ro tăng cao hay đăng nhập bất thường, cảnh báo được đối chiếu ngay với telemetry trên Sophos XDR / MDR để hỗ trợ khóa phiên hoặc xử lý kịp thời.",
    licensing: {
      model: "Độc lập (Standalone) hoặc Bổ sung cho XDR/MDR",
      packages: [
        "Sophos ITDR (giám sát Entra ID / AD, 160+ kiểm tra mỗi 2 giờ, AI risk scoring)"
      ],
      prerequisites:
        "Mua độc lập (không cần XDR/MDR); yêu cầu Entra ID (P1/P2) hoặc On-prem AD.",
      metric:
        "Theo User định danh được bảo vệ (thuê bao năm hoặc MSP Flex)."
    }
  },
  {
    id: "sophos-next-gen-siem",
    wheelOrder: 14,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "NEXT-GEN SIEM",
    fullName: "Sophos Next-Gen SIEM",
    poweredBy: "",
    iconKey: "next-gen-siem",
    category: "secops",
    productType: "SIEM Thế hệ mới Lưu trữ Dài hạn & Quản lý Log Tuân thủ",
    deploymentModels: [
      "Cloud-native mở rộng trên Unified Context Lake (Sophos Fusion — trước đây là Sophos Central)",
      "Thu thập log đa nguồn (Sophos + 500+ nguồn tích hợp IT/Cloud/bảo mật bên thứ ba)",
      "Lưu trữ chuẩn 13 tháng, tùy chọn Data Retention Add-on (3, 5, 7 hoặc 10 năm) & kết hợp Sophos MDR / MDR Plus"
    ],
    targetSegments: ["Mid-Market", "Enterprise", "MSP"],
    useCases: ["compliance", "soc-247"],
    productUseCases: [
      {
        title: "Lưu trữ nhật ký bảo mật dài hạn phục vụ kiểm toán (13 tháng – 10 năm)",
        scenario:
          "Cung cấp 13 tháng lưu trữ dữ liệu tiêu chuẩn cùng tùy chọn mở rộng 3, 5, 7 hoặc 10 năm (Data Retention Add-on) phục vụ kiểm toán ISO 27001, PCI-DSS, SOC 2, HIPAA."
      },
      {
        title: "Thu thập & chuẩn hóa log đa nguồn với chi phí theo User/Server",
        scenario:
          "Mở rộng tiếp nhận log từ 500+ nguồn tích hợp (ứng dụng, firewall, server, cloud đa hãng) trên Unified Context Lake với mô hình tính phí dự đoán theo User/Server thay vì theo GB log/ngày."
      },
      {
        title: "Hợp nhất phân tích XDR/MDR và tra cứu lịch sử trên Unified Context Lake",
        scenario:
          "Cho phép đội ngũ an ninh truy vấn dữ liệu log quá khứ phục vụ điều tra pháp chứng (forensics) mà không cần vận hành hệ thống SIEM rời rạc."
      }
    ],
    shortSummary:
      "Giải pháp SIEM thế hệ mới mở rộng trực tiếp trên nền tảng XDR/MDR và Unified Context Lake (500+ nguồn tích hợp), hỗ trợ lưu trữ log 13 tháng tiêu chuẩn (mở rộng 3–10 năm) với cách tính phí theo User/Server.",
    positioning: {
      headline: "Lưu trữ log dài hạn (13 tháng – 10 năm) & phân tích hợp nhất theo User/Server",
      whereItFits:
        "Gói mở rộng (Add-on) trên nền tảng Sophos XDR hoặc Sophos MDR / MDR Plus, hợp nhất việc lưu giữ nhật ký tuân thủ và tìm kiếm lịch sử ngay trên Unified Context Lake.",
      idealCustomer:
        "Doanh nghiệp tài chính, sản xuất, y tế, thương mại điện tử đang dùng hoặc triển khai Sophos XDR hoặc MDR / MDR Plus và có nhu cầu lưu log kiểm toán dài hạn (ISO 27001, PCI-DSS) với ngân sách dễ kiểm soát."
    },
    strengths: [
      "Định giá theo số lượng User và Server khớp gói XDR hoặc MDR nền tảng, giúp hạn chế rủi ro đội chi phí đột biến theo lưu lượng GB log/ngày như mô hình SIEM truyền thống.",
      "Vận hành trực tiếp trên Unified Context Lake (500+ nguồn tích hợp) dùng chung với Sophos XDR và MDR, tránh phân mảnh giữa hệ thống lưu log tuân thủ và công cụ điều tra SOC.",
      "Hỗ trợ thu thập, chuẩn hóa log đa nguồn từ sản phẩm Sophos và hạ tầng bên thứ ba (tường lửa, cloud, AD/Entra ID, máy chủ, ứng dụng).",
      "Cung cấp 13 tháng lưu trữ dữ liệu tiêu chuẩn và tùy chọn mở rộng 3, 5, 7 hoặc 10 năm (Data Retention Add-on) phục vụ truy vết sự cố lịch sử và xuất báo cáo kiểm toán ISO 27001, PCI-DSS.",
      "Giảm khối lượng vận hành hạ tầng lưu trữ và viết parser thủ công nhờ kiến trúc cloud-native quản trị trên Sophos Fusion."
    ],
    requiresBefore: ["sophos-xdr", "sophos-mdr"],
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
        "Bắt buộc có Sophos XDR hoặc MDR / MDR Plus trước (khớp tổng User & Server).",
      metric:
        "Theo User và Server khớp gói XDR/MDR (không tính theo GB log/ngày)."
    }
  },
  {
    id: "sophos-ciso-advantage",
    wheelOrder: 15,
    showOnWheel: true,
    featuredRingHighlight: false,
    brandPrefix: "SOPHOS",
    name: "CISO ADVANTAGE",
    fullName: "Sophos CISO Advantage",
    poweredBy: "",
    iconKey: "ciso-advantage",
    category: "governance",
    productType: "Nền tảng Quản trị Rủi ro Chiến lược & vCISO Ứng dụng Agentic AI",
    deploymentModels: [
      "Nền tảng SaaS độc lập trên Sophos Fusion (trước đây là Sophos Central)",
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
        title: "Báo cáo rủi ro & lập lộ trình đầu tư cho Ban Giám Đốc / HĐQT",
        scenario:
          "Chuyển hóa dữ liệu kỹ thuật và hồ sơ rủi ro thành bảng tổng hợp dễ hiểu giúp lãnh đạo ra quyết định phân bổ ngân sách an toàn thông tin."
      },
      {
        title: "Chuẩn hóa dịch vụ tư vấn vCISO định kỳ cho MSP / Partner",
        scenario:
          "Cung cấp công cụ tự động đánh giá, theo dõi tiến độ cải thiện hàng quý để đối tác triển khai dịch vụ CISO ảo cho nhiều khách hàng."
      }
    ],
    shortSummary:
      "Nền tảng quản trị rủi ro an ninh mạng độc lập trên Sophos Fusion ứng dụng Agentic AI giúp thu hẹp khoảng trống thiếu hụt nhân sự CISO, tự động đối chiếu khung chuẩn NIST/ISO/CIS v8 và hỗ trợ đối tác cung cấp dịch vụ vCISO.",
    positioning: {
      headline: "Quản trị rủi ro cấp chiến lược bằng Agentic AI — Chuẩn hóa báo cáo lên Ban Điều Hành",
      whereItFits:
        "Lớp quản trị chiến lược trên Sophos Fusion, vận hành độc lập hoặc kết nối với các sản phẩm Sophos sẵn có để chuyển hóa tín hiệu kỹ thuật thành lộ trình giảm thiểu rủi ro.",
      idealCustomer:
        "Doanh nghiệp Mid-Market/Enterprise chưa có CISO chuyên trách hoặc Giám đốc CNTT cần báo cáo tuân thủ cho lãnh đạo, cùng các đối tác MSP triển khai dịch vụ tư vấn vCISO."
    },
    strengths: [
      "Ứng dụng Agentic AI để tổng hợp hiện trạng bảo mật của tổ chức và đề xuất thứ tự ưu tiên các hành động giảm thiểu rủi ro.",
      "Tự động đối chiếu (mapping) mức độ sẵn sàng hiện tại theo các khung tiêu chuẩn phổ biến: NIST CSF, ISO 27001 và CIS Controls v8.",
      "Tạo báo cáo trực quan phù hợp cho Ban Giám Đốc và Hội đồng quản trị (board-ready insights), giúp minh bạch tiến độ cải thiện an toàn thông tin theo thời gian.",
      "Hỗ trợ lấp khoảng trống thiếu hụt nhân sự CISO chuyên trách bằng công cụ theo dõi liên tục và lộ trình khuyến nghị thực tế cho CIO / IT Manager.",
      "Cung cấp nền tảng chuẩn hóa cho MSP và đối tác trên Sophos Fusion để tổ chức các buổi đánh giá định kỳ (QBR) và vận hành dịch vụ vCISO."
    ],
    requiresBefore: [],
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
        "Theo User (thuê bao năm hoặc MSP Flex hàng tháng cho vCISO)."
    }
  }
];
