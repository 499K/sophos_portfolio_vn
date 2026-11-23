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
    productType: "Nền tảng Bảo vệ Thiết bị đầu cuối (Endpoint Protection Platform — EPP)",
    deploymentModels: [
      "Quản trị đám mây qua Sophos Fusion (trước đây là Sophos Central)",
      "Hỗ trợ Windows, macOS, Linux & Windows/Linux Server",
      "Triển khai gọn nhẹ, cập nhật chính sách tập trung từ đám mây"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["anti-ransomware", "hybrid-work", "compliance"],
    requiresBefore: [],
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
          "Kích hoạt Adaptive Attack Protection để tạm thời nâng mức bảo vệ khi phát hiện kẻ tấn công đang thao tác trực tiếp trên thiết bị."
      }
    ],
    shortSummary:
      "Giải pháp bảo vệ máy trạm và máy chủ giúp phát hiện và ngăn chặn ransomware, mã độc không tập tin và các kỹ thuật khai thác lỗ hổng phổ biến.",
    positioning: {
      headline: "Lớp phòng thủ trọng tâm tại thiết bị người dùng và máy chủ doanh nghiệp",
      whereItFits:
        "Đóng vai trò Control Point nền tảng ở vị trí 12 giờ trong kiến trúc Sophos Fusion, cung cấp tín hiệu Security Heartbeat™ và dữ liệu hành vi đầu vào cho các lớp khác.",
      idealCustomer:
        "Doanh nghiệp từ SMB đến Enterprise cần nâng cấp từ phần mềm diệt virus truyền thống lên nền tảng chống ransomware, mã độc không tập tin và bảo vệ nhân sự làm việc linh hoạt."
    },
    strengths: [
      "Công nghệ CryptoGuard phát hiện hành vi mã hóa trái phép theo thời gian thực và tự động khôi phục (rollback) các tệp tin bị ảnh hưởng.",
      "Deep Learning AI hỗ trợ nhận diện mã độc mới và biến thể chưa biết mà không phụ thuộc hoàn toàn vào cơ sở dữ liệu chữ ký truyền thống.",
      "Adaptive Attack Protection tự động kích hoạt chế độ phòng thủ siết chặt khi phát hiện dấu hiệu kẻ tấn công đang thao tác trực tiếp trên thiết bị.",
      "Ngăn chặn tấn công khai thác lỗ hổng (Exploit Prevention) và bảo vệ vùng khởi động hệ thống với WipeGuard.",
      "Tính năng Account Health Check rà soát cấu hình sai lệch, giúp phát hiện tính năng bảo mật bị tắt hoặc chính sách chưa tối ưu."
    ],
    synchronizedWith: [],
    syncStory:
      "Khi một máy trạm xuất hiện tiến trình đáng ngờ hoặc dấu hiệu ransomware, Sophos Endpoint tự động đổi trạng thái Security Heartbeat™ sang Đỏ. Sophos Firewall dựa vào tín hiệu này để hạn chế lưu lượng ra ngoài của máy đó nhằm giảm nguy cơ lây lan sang máy chủ nội bộ, đồng thời gửi telemetry lên Unified Context Lake hỗ trợ EDR/MDR điều tra kịp thời.",
    licensing: {
      model: "Độc lập (Standalone)",
      packages: [
        "Sophos Endpoint (User — bảo vệ máy trạm Windows, macOS, Linux với Deep Learning AI, CryptoGuard, Exploit Prevention, Adaptive Attack Protection)",
        "Sophos Endpoint – Server (phiên bản chuyên biệt cho máy chủ Windows/Linux)",
        "Sophos Endpoint 100 (gói giá cố định tối giản cho doanh nghiệp nhỏ đến 100 người dùng và tối đa 10 máy chủ)",
        "Gói kết hợp tùy chọn: Sophos Endpoint Plus Workspace Protection"
      ],
      prerequisites:
        "Không yêu cầu gói Sophos khác; là nền tảng cơ sở nếu muốn nâng cấp lên EDR, XDR hoặc MDR.",
      metric:
        "Tính theo User (máy trạm) và theo Server riêng biệt; thuê bao 1–3 năm hoặc MSP Flex hàng tháng."
    },
    partnerKit: {
      crossSellUpsell: [
        "Nâng cấp từ Sophos Endpoint lên Sophos EDR, Sophos XDR hoặc Sophos MDR / MDR Plus khi khách hàng cần điều tra sâu hoặc giám sát 24/7.",
        "Kết hợp Sophos Firewall để kích hoạt Synchronized Security Heartbeat™, hoặc bổ sung Sophos Workspace Protection cho nhân sự hybrid."
      ],
      discoveryQuestions: [
        "Hiện tại doanh nghiệp đang dùng giải pháp AV/EPP nào và mất bao lâu để phát hiện nếu một máy trạm bị nhiễm ransomware vào ban đêm?",
        "Nếu một nhân viên bấm nhầm tệp đính kèm độc hại, hệ thống hiện tại có tự động khôi phục dữ liệu bị mã hóa và cô lập máy đó khỏi mạng nội bộ không?",
        "Đội ngũ IT có gặp khó khăn khi kiểm soát tình trạng bật/tắt tính năng bảo mật trên nhiều máy tính làm việc từ xa không?"
      ],
      licensingNote:
        "Độc lập — tính theo User (Sophos Endpoint / Endpoint 100) và Server riêng biệt (1–3 năm hoặc MSP Flex); nền tảng nâng cấp lên EDR/XDR/MDR."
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
    productType: "Tường lửa Thế hệ mới (NGFW — XGS Series Appliance / Virtual / Cloud)",
    deploymentModels: [
      "Thiết bị phần cứng XGS Series (Gen 2, Dual-Processor Xstream)",
      "Máy ảo VMware, Hyper-V, KVM & Public Cloud (AWS, Azure, GCP)",
      "Quản trị tập trung trên Sophos Fusion (trước đây là Sophos Central) với Zero-Touch SD-WAN"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["anti-ransomware", "hybrid-work", "compliance"],
    requiresBefore: [],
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
        title: "Tự động cách ly phân vùng mạng theo tín hiệu Heartbeat",
        scenario:
          "Khi nhận tín hiệu Security Heartbeat màu Đỏ từ máy trạm nhiễm mã độc, tường lửa hạn chế lưu lượng ra ngoài và chặn lây lan ngang qua các phân mạng."
      },
      {
        title: "Bảo vệ máy chủ web công khai (WAF) & ngăn xâm nhập (IPS)",
        scenario:
          "Đứng trước các ứng dụng web nội bộ công bố ra Internet để lọc các mẫu tấn công SQLi, XSS và quét khai thác lỗ hổng biên mạng."
      }
    ],
    shortSummary:
      "Tường lửa thế hệ mới kiến trúc Xstream Dual-Processor giúp tăng tốc kiểm tra lưu lượng mã hóa TLS 1.3 và tự động cô lập mối đe dọa nhờ Security Heartbeat™.",
    positioning: {
      headline: "Kiểm soát sâu lưu lượng mạng biên và điều phối phòng thủ chi nhánh đồng bộ",
      whereItFits:
        "Trấn giữ tầng biên mạng và kết nối SD-WAN đa chi nhánh, liên thông hai chiều với Endpoint, Switch và Wireless qua cơ chế Synchronized Security™.",
      idealCustomer:
        "Doanh nghiệp có trụ sở chính, nhiều chi nhánh, nhà máy hoặc môi trường hybrid cloud cần hiệu năng kiểm tra TLS cao nhưng vận hành tập trung."
    },
    strengths: [
      "Kiến trúc Xstream Flow Processor chuyên dụng giảm tải CPU, tăng tốc kiểm tra gói tin sâu (DPI) và giải mã TLS 1.3 giúp duy trì thông lượng ổn định.",
      "Synchronized Application Control giúp nhận diện các ứng dụng chưa định danh dựa trên tín hiệu từ Sophos Endpoint.",
      "Active Threat Response tự động chặn các IP, domain độc hại theo chính sách dựa trên nguồn tin tình báo từ Sophos X-Ops và MDR.",
      "Tích hợp sẵn SD-WAN đa đường truyền, điều hướng thông minh và triển khai Zero-Touch cho các chi nhánh từ xa.",
      "Tường lửa ứng dụng web (WAF), IPS và Zero-Day Threat Protection tích hợp trên cùng một thiết bị."
    ],
    synchronizedWith: [],
    syncStory:
      "Khi Sophos Endpoint báo trạng thái sức khỏe Đỏ hoặc đội MDR phát hiện địa chỉ C2 độc hại, Sophos Firewall tự động chặn kết nối của thiết bị vi phạm, đồng thời phối hợp cùng Sophos Switch và Sophos Wireless cách ly thiết bị tại cổng mạng truy cập để hạn chế di chuyển ngang trong mạng LAN.",
    licensing: {
      model: "Phần cứng / Máy ảo + Gói thuê bao",
      packages: [
        "Thiết bị XGS Series (hoặc Virtual / Cloud instance) + Base License (Firewall, Routing, VPN, HA)",
        "Standard Protection (Network Protection, Web Protection, Enhanced Support)",
        "Xstream Protection (bao gồm Standard + Zero-Day Protection, Central Orchestration, DNS Protection)",
        "Xstream Protection Plus / Xstream Plus (bổ sung lưu trữ log báo cáo 1 năm và Workspace Protection tùy theo dòng thiết bị)",
        "Module tùy chọn: Email Protection, Webserver Protection (WAF)"
      ],
      prerequisites:
        "Triển khai độc lập, không bắt buộc sản phẩm khác. Để bật Synchronized Security Heartbeat™ cần có thêm Sophos Endpoint.",
      metric:
        "Tính theo từng thiết bị phần cứng (XGS) hoặc cấu hình vCPU/RAM (Virtual/Cloud); thuê bao 1–3 năm."
    },
    partnerKit: {
      crossSellUpsell: [
        "Kết hợp Sophos Switch & Sophos Wireless tạo thành bộ hạ tầng mạng chi nhánh đồng bộ quản lý chung trên Sophos Fusion.",
        "Bổ sung Sophos Endpoint để kích hoạt Security Heartbeat™ hoặc kết hợp Sophos NDR nhằm giám sát sâu lưu lượng Đông-Tây nội bộ."
      ],
      discoveryQuestions: [
        "Hệ thống tường lửa hiện tại có bị sụt giảm thông lượng khi bật giải mã HTTPS/TLS 1.3 và IPS cùng lúc không?",
        "Khi một máy tính trong mạng LAN có dấu hiệu nhiễm mã độc, tường lửa hiện tại có tự biết để cắt luồng kết nối của máy đó sang vùng máy chủ không?",
        "Việc cấu hình VPN và giám sát đường truyền giữa trụ sở với các chi nhánh có đang tốn nhiều nhân lực vận hành tại chỗ không?"
      ],
      licensingNote:
        "Phần cứng XGS (Gen 2) hoặc Virtual/Cloud + gói thuê bao Standard Protection, Xstream Protection hoặc Xstream Protection Plus (1–3 năm)."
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
    productType: "Dịch vụ Giám sát, Săn tìm & Ứng cứu Sự cố An ninh mạng 24/7 (Managed Detection & Response)",
    deploymentModels: [
      "Dịch vụ SOC 24/7/365 vận hành trên nền tảng Sophos Fusion (trước đây là Sophos Central) & Unified Context Lake",
      "Hỗ trợ đa hệ sinh thái: tích hợp Sophos và hơn 500+ công cụ bảo mật bên thứ ba",
      "Tùy chọn chế độ Authorize, Collaborate hoặc Notify khi ứng cứu"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["soc-247", "anti-ransomware", "identity-breach", "compliance"],
    requiresBefore: [],
    productUseCases: [
      {
        title: "Giám sát, săn tìm & ứng cứu sự cố 24/7/365 ngoài giờ",
        scenario:
          "Bù đắp khoảng trống trực an ninh ban đêm, cuối tuần và ngày lễ khi doanh nghiệp chưa thể duy trì đội ngũ SOC nội bộ hoạt động liên tục."
      },
      {
        title: "Phối hợp xử lý sự cố theo 3 cấp độ linh hoạt",
        scenario:
          "Cho phép IT nội bộ chọn chế độ: chỉ nhận cảnh báo, phối hợp duyệt hành động, hoặc ủy quyền đội ngũ Sophos chủ động cô lập và dọn dẹp mối đe dọa."
      },
      {
        title: "Tích hợp đa nguồn log bảo mật bên thứ ba hiện hữu",
        scenario:
          "Thu thập tín hiệu từ tường lửa, email, cloud, identity của các hãng khác ngoài Sophos để phục vụ điều tra tổng thể mà không cần thay mới toàn bộ hạ tầng."
      }
    ],
    shortSummary:
      "Dịch vụ SOC 24/7 kết hợp AI Tác tử tự động phân tích ~52% vụ việc trong ~89 giây và đội ngũ chuyên gia hỗ trợ doanh nghiệp phát hiện, điều tra và xử lý các cuộc tấn công tinh vi.",
    positioning: {
      headline: "Dịch vụ SOC 24/7 kết hợp Agentic AI và chuyên gia an ninh mạng",
      whereItFits:
        "Là dịch vụ trọng tâm thuộc lớp Agentic Autonomy + Human Judgment trong Sophos Fusion, chuyển hóa dữ liệu từ Unified Context Lake thành hành động giám sát và ứng cứu 24/7.",
      idealCustomer:
        "Doanh nghiệp thiếu đội ngũ SOC trực 24/7, hoặc tổ chức lớn đã có công cụ đa hãng (Microsoft, Fortinet, Palo Alto, AWS...) nhưng cần đội ngũ chuyên gia săn tìm và xử lý sự cố chuyên sâu."
    },
    strengths: [
      "Kế thừa dữ liệu từ hơn 625.000+ tổ chức được bảo vệ: Agentic AI tự động xử lý ~52% vụ việc trong thời gian trung bình ~89 giây dưới sự giám sát của chuyên gia con người.",
      "Hỗ trợ ứng cứu sự cố 24/7 (xử lý sự cố đầu–cuối không giới hạn số giờ bởi chuyên gia Sophos trên gói Sophos MDR Plus): trực tiếp cô lập, gỡ bỏ mối đe dọa và điều tra nguyên nhân gốc rễ.",
      "Tích hợp mở với hơn 500+ nguồn bên thứ ba (Firewall, Cloud, Identity, Email, Microsoft Defender...) mà không bắt buộc thay thế hạ tầng cũ.",
      "Gói Sophos MDR Plus đi kèm Incident Response Lead chuyên trách, hỗ trợ gọi trực tiếp, cam kết SLT và chính sách Breach Protection Warranty lên đến $1 triệu (tối đa $1.000 mỗi thiết bị) theo điều kiện áp dụng.",
      "Phạm vi giám sát linh hoạt cho máy trạm, máy chủ và dữ liệu nhật ký mặc định 90 ngày trên Unified Context Lake."
    ],
    synchronizedWith: [],
    syncStory:
      "Khi kẻ tấn công sử dụng mật khẩu bị lộ đăng nhập bất thường qua Microsoft Entra ID ngoài giờ làm việc, ITDR và Endpoint cùng gửi tín hiệu vào Unified Context Lake. Agentic AI hỗ trợ tương quan chuỗi tấn công nhanh chóng, sau đó chuyên gia Sophos MDR chủ động vô hiệu hóa phiên đăng nhập, cô lập thiết bị và khóa tài khoản trước khi mã độc kịp kích hoạt.",
    licensing: {
      model: "Độc lập (Dịch vụ quản lý 24/7 — đã bao gồm lớp Endpoint/XDR)",
      packages: [
        "Sophos MDR (giám sát 24/7, săn tìm mối đe dọa, cô lập chủ động và hướng dẫn đội ngũ IT xử lý)",
        "Sophos MDR Plus (bổ sung xử lý sự cố đầu–cuối không giới hạn giờ bởi chuyên gia Sophos, Incident Response Lead chuyên trách, cam kết SLT và Breach Protection Warranty lên đến $1 triệu theo điều kiện áp dụng)",
        "Sophos MDR / MDR Plus – Server (phiên bản tương ứng cho máy chủ)",
        "Tích hợp sẵn 500+ nguồn telemetry bên thứ ba và lưu trữ mặc định 90 ngày (tùy chọn mở rộng lưu trữ 1 năm hoặc bổ sung Sophos Next-Gen SIEM)"
      ],
      prerequisites:
        "Không bắt buộc mua riêng Endpoint hay XDR trước (công nghệ nền đã đi kèm dịch vụ). Hỗ trợ dùng với Sophos Endpoint hoặc giải pháp endpoint bên thứ ba tương thích.",
      metric:
        "Tính theo User và theo Server riêng biệt; thuê bao 1–3 năm hoặc MSP Flex hàng tháng."
    },
    partnerKit: {
      crossSellUpsell: [
        "Nâng cấp từ Sophos Endpoint/XDR lên Sophos MDR hoặc Sophos MDR Plus để giải quyết bài toán thiếu nhân sự trực đêm và cuối tuần.",
        "Bổ sung add-on Sophos Managed Risk (yêu cầu có MDR trước) để rà soát lỗ hổng chủ động và Sophos Next-Gen SIEM để lưu trữ log dài hạn phục vụ kiểm toán."
      ],
      discoveryQuestions: [
        "Ai là người chịu trách nhiệm kiểm tra và xử lý cảnh báo bảo mật nếu cuộc tấn công xảy ra lúc 2 giờ sáng hoặc dịp nghỉ lễ?",
        "Doanh nghiệp đang dùng nhiều công cụ từ các hãng khác nhau — đội IT có bị quá tải vì phải ghép nối cảnh báo thủ công không?",
        "Nếu xảy ra sự cố xâm nhập thực tế, chi phí thuê đội ứng cứu sự cố (IR Retainer) bên ngoài và thời gian gián đoạn kinh doanh sẽ là bao nhiêu?"
      ],
      licensingNote:
        "Độc lập (bao gồm sẵn Endpoint/XDR, 500+ tích hợp) — tính theo User và Server cho gói Sophos MDR hoặc Sophos MDR Plus (1–3 năm hoặc MSP Flex)."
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
    productType: "Bảo mật Email Đám mây Chống Phishing, BEC & Rò rỉ Dữ liệu",
    deploymentModels: [
      "SaaS Cloud-native quản trị trên Sophos Fusion (trước đây là Sophos Central)",
      "Hỗ trợ linh hoạt Gateway mode (MX routing) hoặc Integrated API mode (Microsoft 365 / Google Workspace)",
      "Triển khai nhanh qua API mà không cần thay đổi bản ghi MX"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["anti-ransomware", "hybrid-work", "compliance"],
    requiresBefore: [],
    productUseCases: [
      {
        title: "Chặn lừa đảo giả mạo lãnh đạo, đối tác & hóa đơn (BEC)",
        scenario:
          "Phân tích ngữ nghĩa, tên miền tương tự và xác thực SPF/DKIM/DMARC để phát hiện email giả danh yêu cầu chuyển tiền hoặc đánh cắp tài khoản."
      },
      {
        title: "Kiểm tra liên kết lúc nhấp (Time-of-Click) & Sandbox tệp đính kèm",
        scenario:
          "Phân tích các tệp thực thi/tài liệu nghi ngờ trong môi trường cô lập và quét lại URL ngay thời điểm nhân viên bấm vào đường link."
      },
      {
        title: "Mã hóa thư tự động & kiểm soát rò rỉ dữ liệu qua email (DLP)",
        scenario:
          "Áp dụng quy tắc tự động mã hóa hoặc chặn gửi ra ngoài đối với email chứa thông tin nhạy cảm như hợp đồng, số thẻ, dữ liệu tài chính."
      },
      {
        title: "Phát hiện tài khoản hòm thư nội bộ bị chiếm đoạt",
        scenario:
          "Nhận diện bất thường khi hòm thư Microsoft 365 / Google Workspace gửi thư hàng loạt bất thường để cảnh báo và khóa phiên gửi kịp thời."
      }
    ],
    shortSummary:
      "Giải pháp bảo vệ email đám mây ngăn chặn lừa đảo (phishing), giả mạo lãnh đạo (BEC), mã độc QR-code và tự động thu hồi email độc hại sau khi gửi.",
    positioning: {
      headline: "Bảo vệ kênh giao tiếp email trước các chiến dịch lừa đảo, giả mạo tài chính và phát tán mã độc",
      whereItFits:
        "Bảo vệ kênh giao tiếp trọng yếu trong nhóm Không gian làm việc, chia sẻ thông tin chiến dịch phishing với Endpoint, ITDR và Unified Context Lake.",
      idealCustomer:
        "Doanh nghiệp sử dụng Microsoft 365, Google Workspace hoặc hệ thống mail tại chỗ thường xuyên đối mặt thư giả mạo hóa đơn, đánh cắp tài khoản."
    },
    strengths: [
      "AI phát hiện giả mạo (Impersonation & BEC Protection) phân tích văn phong, ngữ cảnh để chặn thư lừa đảo chuyển tiền không chứa liên kết hay tệp độc hại.",
      "Time-of-Click URL Protection kiểm tra lại đường dẫn tại thời điểm người dùng bấm chuột và phát hiện liên kết lừa đảo ẩn trong mã QR (Quishing).",
      "Post-delivery Auto-remediation tự động quét lại và gỡ bỏ email độc hại khỏi hộp thư nhân viên khi có cập nhật thông tin mối đe dọa mới.",
      "Sandboxing và phân tích tệp đính kèm không chữ ký kết hợp kiểm soát DLP, mã hóa email chiều gửi đi.",
      "Triển khai chế độ API cho Microsoft 365 trong vài phút, vận hành song song ổn định với bộ lọc sẵn có."
    ],
    synchronizedWith: [],
    syncStory:
      "Khi một chiến dịch phishing nhắm vào phòng tài chính bị Sophos Email phát hiện, thông tin người nhận mục tiêu và URL độc hại được chuyển tới Sophos Workspace Protection (Protected Browser) để chặn truy cập trang web giả mạo, đồng thời cảnh báo cho ITDR tăng cường theo dõi rủi ro xâm nhập tài khoản M365 của nhóm nhân sự đó.",
    licensing: {
      model: "Độc lập (Standalone)",
      packages: [
        "Sophos Email (gói tiêu chuẩn: lọc spam/mã độc, quét mã QR, AI phát hiện phishing/BEC bằng NLP, Cloud Sandbox, kiểm tra URL Time-of-Click, DLP và tích hợp XDR/MDR)",
        "Sophos Email Plus (gói nâng cao: bổ sung tích hợp sẵn DMARC Manager bảo vệ tên miền, lưu trữ lịch sử thư & vùng cách ly 90 ngày, Message Replay, Outbound DKIM và BATV)",
        "Add-on tùy chọn: Portal Encryption (mã hóa cổng web tùy biến thương hiệu), DMARC Manager (cho gói Sophos Email tiêu chuẩn), Sophos Phish Threat"
      ],
      prerequisites:
        "Không yêu cầu sản phẩm Sophos khác; tích hợp với Microsoft 365, Google Workspace hoặc hệ thống email tại chỗ.",
      metric:
        "Tính theo số lượng Mailbox / User (không tính phí alias hoặc distribution list); thuê bao 1–3 năm hoặc MSP Flex hàng tháng."
    },
    partnerKit: {
      crossSellUpsell: [
        "Gói nền tảng phổ biến cho doanh nghiệp SMB: kết hợp Endpoint + Firewall + Email.",
        "Bổ sung Sophos ITDR (giám sát tài khoản Entra ID/M365 sau bước phishing) hoặc Sophos Phish Threat (diễn tập và đào tạo nhận thức người dùng)."
      ],
      discoveryQuestions: [
        "Nhân viên công ty có hay nhận được email giả mạo lãnh đạo, đối tác yêu cầu chuyển khoản hoặc đổi thông tin thanh toán không?",
        "Bộ lọc mặc định của Microsoft 365/Google Workspace hiện có đang để lọt email chứa mã QR lừa đảo hoặc link chuyển hướng tinh vi không?",
        "Nếu phát hiện một email lừa đảo đã nằm trong hộp thư của nhiều nhân viên, bộ phận IT mất bao lâu để rà soát và thu hồi thủ công?"
      ],
      licensingNote:
        "Độc lập — tính theo số lượng Mailbox / User (không tính alias/distribution list) cho gói Sophos Email hoặc Sophos Email Plus (1–3 năm hoặc MSP Flex)."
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
    productType: "Dịch vụ Quản lý Bề mặt Tấn công & Ưu tiên Xử lý Lỗ hổng (VRM)",
    deploymentModels: [
      "Dịch vụ đánh giá bề mặt tấn công do chuyên gia Sophos hỗ trợ vận hành trên nền tảng Tenable",
      "Quét liên tục Bề mặt tấn công bên ngoài (EASM) không cần cài agent & đánh giá lỗ hổng nội bộ",
      "Tích hợp trực tiếp trên bảng điều khiển Sophos Fusion (trước đây là Sophos Central)"
    ],
    targetSegments: ["Mid-Market", "Enterprise", "MSP"],
    useCases: ["vciso-risk", "compliance", "anti-ransomware"],
    requiresBefore: ["sophos-mdr"],
    productUseCases: [
      {
        title: "Khám phá liên tục bề mặt tấn công đối ngoại (EASM)",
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
      "Dịch vụ quản lý rủi ro lỗ hổng do chuyên gia Sophos hỗ trợ vận hành trên nền tảng Tenable, giúp phát hiện tài sản lộ ngoài internet và ưu tiên xử lý các lỗ hổng có mức rủi ro thực tế cao.",
    positioning: {
      headline: "Đánh giá hệ thống từ góc nhìn bên ngoài để ưu tiên khắc phục lỗ hổng trước khi bị khai thác",
      whereItFits:
        "Đóng vai trò lớp phòng ngừa chủ động (Proactive Exposure Management) trong trụ cột Governance, bổ trợ trực tiếp cho gói nền tảng Sophos MDR.",
      idealCustomer:
        "Doanh nghiệp đã hoặc đang triển khai Sophos MDR, có nhiều máy chủ public, ứng dụng web, cổng VPN/RDP nhưng thiếu nhân sự chuyên trách rà quét và phân loại mức độ ưu tiên CVE."
    },
    strengths: [
      "Phát hiện bề mặt tấn công bên ngoài (EASM): tìm ra tên miền phụ bị bỏ quên, IP mở cổng rủi ro, chứng chỉ SSL hết hạn và dịch vụ lộ trên internet.",
      "Công nghệ Vulnerability Prioritization Rating (VPR) từ Tenable giúp lọc ra các lỗ hổng có khả năng bị tin tặc khai thác cao thay vì chỉ dựa vào điểm CVSS.",
      "Cảnh báo sớm các lỗ hổng nghiêm trọng mới công bố kèm hướng dẫn khắc phục cụ thể cho đội IT.",
      "Chuyên gia Sophos trao đổi định kỳ cùng khách hàng để rà soát tiến độ vá lỗi và điều chỉnh kế hoạch giảm thiểu rủi ro.",
      "Cung cấp báo cáo trực quan phục vụ kiểm toán nội bộ và chứng minh năng lực kiểm soát rủi ro theo chuẩn ISO 27001, PCI-DSS."
    ],
    synchronizedWith: [],
    syncStory:
      "Sophos Managed Risk phát hiện một thiết bị cổng VPN hoặc máy chủ web ở biên mạng tồn tại lỗ hổng nghiêm trọng đang bị khai thác ngoài thực tế. Thông tin rủi ro được đồng bộ sang Sophos CISO Advantage để cập nhật hồ sơ rủi ro, đồng thời đội Sophos MDR theo dõi chặt dấu hiệu khai thác và hướng dẫn IT đóng cổng/vá lỗi qua Firewall kịp thời.",
    licensing: {
      model: "Gói bổ sung (Add-on)",
      packages: [
        "Sophos Managed Risk (Powered by Tenable) — đánh giá bề mặt tấn công (ASM) và ưu tiên lỗ hổng do đội ngũ Sophos hỗ trợ vận hành"
      ],
      prerequisites:
        "Bắt buộc có thuê bao Sophos MDR hoặc Sophos MDR Plus trước; không bán độc lập. Số lượng license Managed Risk phải khớp tổng số User và Server của gói MDR hiện hữu.",
      metric:
        "Tính theo tổng số User + Server khớp với gói MDR nền tảng (phạm vi quét tài sản mở rộng theo hạn mức quy định)."
    },
    partnerKit: {
      crossSellUpsell: [
        "Đề xuất bổ sung ngay cho khách hàng đang dùng Sophos MDR hoặc Sophos MDR Plus để vừa rà soát thu hẹp lỗ hổng, vừa giám sát phản ứng sự cố 24/7.",
        "Kết hợp cùng Sophos CISO Advantage để chuyển danh sách lỗ hổng kỹ thuật thành lộ trình quản trị và báo cáo cho Ban Giám đốc."
      ],
      discoveryQuestions: [
        "Lần gần nhất doanh nghiệp kiểm tra xem có cổng dịch vụ, máy chủ thử nghiệm hay tên miền cũ nào vô tình mở công khai ra internet là khi nào?",
        "Khi một công cụ quét lỗ hổng trả về hàng nghìn CVE, đội ngũ IT dựa vào tiêu chí nào để biết lỗi nào cần vá trước?",
        "Doanh nghiệp có cần báo cáo đánh giá lỗ hổng định kỳ để đáp ứng yêu cầu kiểm toán ISO 27001, PCI-DSS hoặc đối tác khách hàng lớn không?"
      ],
      licensingNote:
        "Gói bổ sung (Add-on) — bắt buộc có thuê bao Sophos MDR hoặc Sophos MDR Plus trước và khớp tổng số User + Server của gói MDR hiện hữu."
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
    productType: "Phát hiện & Phản ứng Sự cố trên Thiết bị đầu cuối (Endpoint Detection & Response)",
    deploymentModels: [
      "Nền tảng SaaS tích hợp liền mạch trên agent Sophos Endpoint sẵn có",
      "Không cần cài thêm agent phụ, quản trị tập trung tại Sophos Fusion (trước đây là Sophos Central)"
    ],
    targetSegments: ["SMB", "Mid-Market", "Enterprise", "MSP"],
    useCases: ["anti-ransomware", "soc-247", "compliance"],
    requiresBefore: [],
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
      "Công cụ điều tra chuyên sâu và săn tìm mối đe dọa trên máy trạm/máy chủ, tích hợp Trợ lý AI giúp đội ngũ IT nhanh chóng truy vết nguyên nhân gốc rễ và xử lý từ xa.",
    positioning: {
      headline: "Trao quyền điều tra và xử lý sự cố chuyên sâu cho đội ngũ IT nội bộ",
      whereItFits:
        "Bước nâng cấp tự nhiên từ Sophos Endpoint trong lớp SecOps, cung cấp khả năng điều tra chủ động và nền tảng để tiến tới XDR hoặc MDR.",
      idealCustomer:
        "Doanh nghiệp đã có nhân sự IT/Security muốn chủ động xem chi tiết diễn biến tấn công (Root Cause Analysis), truy vấn dữ liệu trên toàn hệ thống và khắc phục thiết bị từ xa."
    },
    strengths: [
      "Sơ đồ phân tích nguyên nhân gốc rễ (Root Cause Analysis) trực quan hóa toàn bộ cây tiến trình, tệp tin, registry và kết nối mạng của sự cố.",
      "Sophos AI Assistant hỗ trợ tóm tắt chuỗi sự kiện phức tạp thành ngôn ngữ tự nhiên và gợi ý câu truy vấn điều tra cho quản trị viên.",
      "Live Discover (SQL/OSQuery) cho phép truy vấn trạng thái bảo mật, phần mềm cài đặt, lỗ hổng trên toàn bộ máy trạm và máy chủ từ bảng điều khiển tập trung.",
      "Live Response cung cấp dòng lệnh từ xa bảo mật (CLI) để chuyên viên IT xử lý sự cố trên thiết bị ở bất kỳ đâu mà không cần VPN.",
      "Dùng chung một agent gọn nhẹ với Sophos Endpoint, giúp nâng cấp nhanh qua license mà không cần triển khai lại phần mềm."
    ],
    synchronizedWith: [],
    syncStory:
      "Khi Sophos Endpoint chặn một tệp script PowerShell đáng ngờ, Sophos EDR ghi lại đầy đủ chuỗi hành vi trước đó để IT biết nhân viên đã tải tệp từ đâu, script đã gọi tới IP nào qua Sophos Firewall, và sử dụng Live Discover kiểm tra xem còn máy nào khác trong công ty từng chạy lệnh tương tự hay chưa.",
    licensing: {
      model: "Độc lập (Gói nâng cấp tích hợp sẵn lớp Endpoint)",
      packages: [
        "Sophos EDR (User — đã tích hợp đầy đủ lớp bảo vệ Sophos Endpoint + công cụ điều tra, truy vết, săn tìm mối đe dọa và trợ lý AI)",
        "Sophos EDR – Server (phiên bản dành cho máy chủ Windows/Linux)"
      ],
      prerequisites:
        "Không cần mua riêng Sophos Endpoint vì đã tích hợp sẵn trong gói. Khách hàng đang dùng Sophos Endpoint có thể nâng cấp trực tiếp qua license trên Sophos Fusion mà không cần cài lại agent.",
      metric:
        "Tính theo User và theo Server riêng biệt; thuê bao 1–3 năm hoặc MSP Flex hàng tháng."
    },
    partnerKit: {
      crossSellUpsell: [
        "Nâng cấp từ gói Sophos Endpoint cơ bản lên Sophos EDR cho các khách hàng có bộ phận IT chuyên trách.",
        "Lộ trình mở rộng tiếp theo: sang Sophos XDR (với 500+ tích hợp đa nguồn) hoặc Sophos MDR / MDR Plus (khi cần đội ngũ Sophos trực 24/7)."
      ],
      discoveryQuestions: [
        "Khi phần mềm diệt virus báo vừa chặn một mã độc, đội IT hiện có biết mã độc đó đi vào từ đâu và đã chạm tới những thư mục hay máy khác nào không?",
        "Nếu một nhân viên ở chi nhánh xa gặp sự cố bảo mật, bộ phận IT mất bao lâu để kết nối kiểm tra và cô lập máy đó?",
        "Đội ngũ IT có công cụ để rà soát nhanh toàn công ty xem có máy nào đang mở dịch vụ lạ hoặc chạy phiên bản phần mềm chứa lỗ hổng vừa công bố không?"
      ],
      licensingNote:
        "Độc lập (tích hợp sẵn Sophos Endpoint) — tính theo User và Server riêng biệt; nâng cấp từ Sophos Endpoint qua license."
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
    productType: "Phát hiện & Phản ứng Mối đe dọa Mạng (Network Detection & Response)",
    deploymentModels: [
      "Triển khai thụ động (Passive SPAN / TAP) hạn chế tác động lên hiệu năng đường truyền",
      "Hỗ trợ Sensor máy ảo (VMware, Hyper-V, KVM, AWS) và thiết bị phần cứng chuyên dụng",
      "Triển khai độc lập trên Sophos Fusion hoặc đẩy trực tiếp telemetry vào Unified Context Lake cho XDR / MDR"
    ],
    targetSegments: ["Mid-Market", "Enterprise"],
    useCases: ["soc-247", "anti-ransomware", "compliance"],
    requiresBefore: [],
    productUseCases: [
      {
        title: "Giám sát lưu lượng nội bộ Đông–Tây (East–West) trong LAN / Data Center",
        scenario:
          "Phát hiện các hành vi quét cổng, dò mật khẩu SMB/RDP và kết nối điều khiển (C2) di chuyển ngang giữa các máy chủ mà firewall biên không nhìn thấy."
      },
      {
        title: "Bảo vệ tầm nhìn cho thiết bị không thể cài agent",
        scenario:
          "Giám sát an ninh cho máy chủ hệ điều hành cũ, camera IP, máy in, thiết bị IoT/OT trong nhà máy hoặc máy tính khách vãng lai."
      },
      {
        title: "Phân tích metadata lưu lượng mã hóa TLS tìm dấu hiệu rò rỉ dữ liệu",
        scenario:
          "Kiểm tra đặc trưng phiên kết nối mã hóa và giao thức bất thường để phát hiện kênh truyền dữ liệu ngầm ra ngoài ngay cả khi lưu lượng được mã hóa."
      }
    ],
    shortSummary:
      "Giám sát thụ động lưu lượng mạng nội bộ (East-West) và lưu lượng mã hóa để phát hiện sớm hành vi di chuyển ngang, thiết bị IoT/OT bị xâm nhập và kênh điều khiển C2.",
    positioning: {
      headline: "Mở rộng tầm nhìn lưu lượng mạng nội bộ và bảo vệ các thiết bị không thể cài agent",
      whereItFits:
        "Bổ sung tầm nhìn mạng sâu (East-West visibility) bên cạnh Sophos Firewall (biên mạng), có thể vận hành độc lập trên Sophos Fusion hoặc cung cấp nguồn tín hiệu mạng cho Sophos XDR / MDR.",
      idealCustomer:
        "Nhà máy sản xuất (OT/ICS), bệnh viện, tổ chức tài chính, trường học hoặc doanh nghiệp có nhiều thiết bị IoT, máy in, camera, BYOD không thể cài Endpoint agent, cần giám sát lưu lượng nội bộ độc lập hoặc kết hợp SOC."
    },
    strengths: [
      "Phân tích lưu lượng mã hóa (Encrypted Traffic Analysis) bằng Deep Learning để nhận diện C2 và mã độc mà không cần giải mã TLS làm ảnh hưởng băng thông.",
      "Hỗ trợ phát hiện sớm thiết bị lạ (Rogue devices), thiết bị IoT/OT bị chiếm quyền, hành vi quét cổng nội bộ và di chuyển ngang (Lateral Movement).",
      "Theo dõi giao thức sinh tên miền thuật toán (DGA) và phát hiện hành vi rò rỉ dữ liệu âm thầm ra bên ngoài (Data Exfiltration).",
      "Triển khai thụ động qua cổng SPAN/Mirror (out-of-band), hạn chế tác động lên đường truyền sản xuất hiện hữu.",
      "Hỗ trợ triển khai độc lập không bắt buộc XDR/MDR trước, đồng thời dễ dàng tích hợp vào Sophos XDR và MDR để đối chiếu lưu lượng mạng với nhật ký danh tính và thiết bị đầu cuối."
    ],
    synchronizedWith: [],
    syncStory:
      "Một camera IP hoặc thiết bị sản xuất OT (không cài được Endpoint agent) bị kẻ tấn công lợi dụng làm bàn đạp quét dò máy chủ dữ liệu qua mạng nội bộ. Sophos NDR phát hiện luồng giao tiếp Đông-Tây bất thường ngay khi vận hành độc lập trên Sophos Fusion, đồng thời có thể phối hợp với Sophos Firewall & Switch hoặc chuyển cảnh báo sang XDR/MDR khi triển khai cùng nhau.",
    licensing: {
      model: "Độc lập (Standalone) hoặc Bổ sung cho XDR/MDR",
      packages: [
        "Sophos NDR (Network Detection and Response) — cảm biến mạng thụ động (máy ảo VMware/Hyper-V/KVM/AWS hoặc thiết bị chuyên dụng) giám sát lưu lượng nội bộ độc lập hoặc kết hợp XDR/MDR"
      ],
      prerequisites:
        "Không bắt buộc có Sophos XDR hay Sophos MDR trước (đã hỗ trợ triển khai độc lập trên Sophos Fusion). Yêu cầu hạ tầng máy ảo (hoặc thiết bị cảm biến) và cổng SPAN/TAP tại switch lõi.",
      metric:
        "Tính theo User và Server (thuê bao 1–3 năm hoặc MSP Flex hàng tháng), triển khai độc lập hoặc khớp quy mô khi kết hợp Sophos XDR / MDR."
    },
    partnerKit: {
      crossSellUpsell: [
        "Đề xuất triển khai độc lập cho nhà máy sản xuất, y tế, tài chính hoặc văn phòng có nhiều thiết bị IoT/OT không cài được agent; hoặc kết hợp cùng Sophos XDR / MDR / MDR Plus để mở rộng điều tra đa miền.",
        "Kết hợp cùng Sophos Switch và Firewall để tự động hóa bước cách ly khi phát hiện luồng mạng độc hại."
      ],
      discoveryQuestions: [
        "Trong hạ tầng mạng của anh/chị có bao nhiêu thiết bị như camera, máy chấm công, thiết bị y tế hay máy sản xuất OT không thể cài phần mềm bảo mật?",
        "Nếu kẻ tấn công đã vượt qua tường lửa biên và đang dò quét ngang giữa các VLAN nội bộ, hiện tại hệ thống nào đang giám sát lưu lượng East-West này?",
        "Làm thế nào để đội ngũ an ninh phát hiện mã độc ẩn trong lưu lượng HTTPS mã hóa mà không làm nghẽn băng thông cốt lõi?"
      ],
      licensingNote:
        "Độc lập (không cần XDR/MDR trước) hoặc kết hợp XDR/MDR — tính theo User & Server (yêu cầu cổng SPAN/TAP và hạ tầng triển khai cảm biến)."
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
    productType: "Nền tảng Phát hiện & Phản ứng Mở rộng Đa miền (Extended Detection & Response)",
    deploymentModels: [
      "Nền tảng SaaS hợp nhất công nghệ Sophos XDR và Secureworks Taegis™",
      "Vận hành trực tiếp trên Unified Context Lake với 500+ bộ kết nối đa hãng",
      "Tích hợp Agentic AI & tự động hóa quy trình phản ứng (SOAR Playbooks)"
    ],
    targetSegments: ["Mid-Market", "Enterprise", "MSP"],
    useCases: ["soc-247", "identity-breach", "anti-ransomware", "compliance"],
    requiresBefore: [],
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
        title: "Hỗ trợ điều tra bằng AI Assistant & kịch bản phản ứng đa lớp",
        scenario:
          "Tóm tắt diễn biến sự cố tự động, đề xuất truy vấn săn tìm và kích hoạt cô lập đồng thời trên Endpoint, Identity và Firewall."
      }
    ],
    shortSummary:
      "Nền tảng XDR kết hợp công nghệ Sophos và Secureworks, tương quan dữ liệu đa miền từ Endpoint, Network, Cloud, Email, Identity cùng Agentic AI giúp đội SOC giảm nhiễu cảnh báo và đẩy nhanh quá trình điều tra, phản ứng.",
    positioning: {
      headline: "Nền tảng tác chiến hợp nhất cho đội ngũ SOC trên hạ tầng đa hãng",
      whereItFits:
        "Nằm tại lớp cốt lõi kết nối trực tiếp Unified Context Lake với Agentic Autonomy, thu thập ngữ cảnh từ 16 Control Points và các công cụ bên thứ ba.",
      idealCustomer:
        "Doanh nghiệp Mid-Market, Enterprise hoặc MSSP có đội ngũ SecOps/SOC nội bộ muốn hợp nhất các màn hình cảnh báo rời rạc thành một nền tảng điều tra và tự động hóa tập trung."
    },
    strengths: [
      "Kết hợp công nghệ Secureworks Taegis™ và Sophos Fusion: tương quan tự động sự kiện xuyên suốt Endpoint, Firewall, NDR, Email, Cloud và Identity.",
      "Hệ sinh thái mở hỗ trợ hơn 500+ tích hợp sẵn với Microsoft, CrowdStrike, Palo Alto, Fortinet, Okta, AWS, Azure, Google Cloud...",
      "Agentic AI tự động gom nhóm cảnh báo thành vụ việc liên kết (Case Correlation), giúp giảm tình trạng quá tải cảnh báo nhiễu (Alert Fatigue).",
      "Tích hợp các Playbook phản ứng tự động (SOAR): khóa tài khoản AD/Entra ID, chặn IP trên tường lửa, cách ly máy trạm từ một giao diện quản trị.",
      "Trợ lý AI điều tra ngôn ngữ tự nhiên hỗ trợ phân tích viên SOC rút ngắn thời gian truy vấn và tổng hợp báo cáo sự cố."
    ],
    synchronizedWith: [],
    syncStory:
      "Một cuộc tấn công phối hợp bắt đầu từ email lừa đảo (Sophos Email), dẫn tới lộ mật khẩu trên Entra ID (ITDR), kết nối từ IP lạ qua Firewall và tạo luồng bất thường sang máy chủ (NDR). Sophos XDR gom 4 tín hiệu rời rạc thành một Case ưu tiên cao trên Unified Context Lake, cho phép chuyên viên SOC khóa tài khoản và cô lập máy trạm đồng thời.",
    licensing: {
      model: "Độc lập (Nền tảng XDR hợp nhất — tích hợp công nghệ Secureworks)",
      packages: [
        "Sophos XDR (User — bao gồm Sophos Endpoint + Sophos EDR + tương quan đa miền trên Unified Context Lake với 500+ tích hợp)",
        "Sophos XDR – Server (phiên bản dành cho máy chủ Windows/Linux)",
        "Tùy chọn mở rộng: Sophos Next-Gen SIEM, Sophos AI Defense (và kết hợp đồng bộ với Sophos NDR)"
      ],
      prerequisites:
        "Không yêu cầu mua riêng Endpoint/EDR trước (đã bao gồm trong gói). Là gói nền tảng cần có trước nếu muốn bổ sung Next-Gen SIEM hoặc AI Defense.",
      metric:
        "Tính theo User và theo Server riêng biệt; thuê bao 1–3 năm hoặc MSP Flex hàng tháng."
    },
    partnerKit: {
      crossSellUpsell: [
        "Bổ sung add-on Sophos Next-Gen SIEM để mở rộng lưu trữ log dài hạn nhiều năm phục vụ kiểm toán, hoặc thêm AI Defense / kết hợp đồng bộ với Sophos NDR.",
        "Chuyển đổi hoặc kết hợp cùng Sophos MDR / MDR Plus (Co-managed SOC) khi đội ngũ SOC nội bộ của khách hàng cần hỗ trợ trực đêm và cuối tuần."
      ],
      discoveryQuestions: [
        "Mỗi ngày đội ngũ SOC/IT phải chuyển qua lại giữa bao nhiêu màn hình quản trị khác nhau để ghép nối một sự cố từ Email, Firewall, AD và Endpoint?",
        "Tỷ lệ cảnh báo giả (false positives) hiện tại có đang khiến các chuyên viên mất nhiều thời gian sàng lọc hoặc bỏ sót dấu hiệu tấn công thực sự không?",
        "Nếu chuyển sang dịch vụ giám sát bên ngoài hoặc nâng cấp lên SIEM dài hạn, hệ thống hiện tại có dùng chung được trên một nền tảng dữ liệu không?"
      ],
      licensingNote:
        "Độc lập (gồm sẵn Sophos Endpoint/EDR + Secureworks, 500+ tích hợp) — tính theo User và Server; nền tảng cho Next-Gen SIEM hoặc AI Defense."
    }
  }
];