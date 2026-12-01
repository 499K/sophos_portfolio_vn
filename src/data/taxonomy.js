window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — Taxonomy & Core Sophos Fusion Architecture
 * Ngôn ngữ: Tiếng Việt khách quan, chuẩn kỹ thuật an toàn thông tin
 */

window.SP.CATEGORIES = [
  {
    id: "endpoint",
    name: "Endpoint & thiết bị",
    shortName: "Endpoint",
    color: "#005BC8",
    description:
      "Bảo vệ máy trạm, máy chủ và thiết bị di động trước ransomware, mã độc fileless và khai thác lỗ hổng dựa trên Deep Learning AI và phân tích hành vi."
  },
  {
    id: "network",
    name: "Hạ tầng mạng (Network)",
    shortName: "Network",
    color: "#0284C7",
    description:
      "Phòng thủ biên mạng, phân đoạn nội bộ, kết nối chi nhánh (Firewall, Switch, Wireless) và phân tích lưu lượng mạng sâu (NDR) nhằm ngăn chặn kẻ tấn công lây lan ngang trong mạng nội bộ (lateral movement)."
  },
  {
    id: "secops",
    name: "Vận hành SOC (SecOps)",
    shortName: "SecOps",
    color: "#2563EB",
    description:
      "Phát hiện, điều tra, săn tìm mối đe dọa và phản ứng sự cố hợp nhất (EDR, XDR, MDR 24/7, Next-Gen SIEM) kết hợp giữa Agentic AI và chuyên gia SOC."
  },
  {
    id: "identity",
    name: "Bảo mật danh tính (Identity)",
    shortName: "Identity",
    color: "#6D28D9",
    description:
      "Giám sát và ngăn chặn tấn công đánh cắp danh tính, leo thang đặc quyền trên Microsoft Entra ID và Active Directory nội bộ."
  },
  {
    id: "workspace",
    name: "Workspace & Email",
    shortName: "Workspace",
    color: "#059669",
    description:
      "Bảo vệ nhân sự làm việc từ xa/hybrid, trình duyệt doanh nghiệp (Protected Browser), ZTNA và hệ thống email trước phishing, BEC và rủi ro rò rỉ dữ liệu."
  },
  {
    id: "governance",
    name: "Quản trị rủi ro, chiến lược & AI",
    shortName: "Governance & AI",
    color: "#D97706",
    description:
      "Đánh giá rủi ro bề mặt tấn công, kiểm soát việc sử dụng GenAI / Shadow AI theo chính sách và cung cấp góc nhìn quản trị cho CISO / vCISO và Ban lãnh đạo."
  }
];

window.SP.USE_CASES = [
  {
    id: "anti-ransomware",
    name: "Chống ransomware & khôi phục dữ liệu",
    shortName: "Chống ransomware",
    description:
      "Phát hiện hành vi mã hóa trái phép theo thời gian thực, tự động khôi phục tệp bị ảnh hưởng và cô lập thiết bị có dấu hiệu xâm nhập trước khi lây lan sang máy chủ."
  },
  {
    id: "soc-247",
    name: "Giám sát & ứng phó SOC 24/7",
    shortName: "SOC 24/7",
    description:
      "Săn tìm mối đe dọa, phân tích tương quan cảnh báo đa miền và ứng phó sự cố liên tục 24/7, kết hợp giữa Agentic AI và đội ngũ chuyên gia SOC."
  },
  {
    id: "shadow-ai",
    name: "Kiểm soát GenAI / ChatGPT & Shadow IT",
    shortName: "GenAI & Shadow IT",
    description:
      "Nhận diện việc sử dụng công cụ GenAI, trợ lý lập trình AI và ứng dụng SaaS chưa được phê duyệt; áp dụng chính sách giảm thiểu rủi ro rò rỉ dữ liệu nhạy cảm."
  },
  {
    id: "hybrid-work",
    name: "Bảo mật làm việc từ xa & chi nhánh",
    shortName: "Hybrid & Chi nhánh",
    description:
      "Cung cấp giải pháp bảo vệ gọn nhẹ thay thế kiến trúc SASE phức tạp cho nhân sự từ xa và đồng bộ hạ tầng mạng (Firewall, Switch, Wi-Fi) tại các chi nhánh."
  },
  {
    id: "identity-breach",
    name: "Chống chiếm đoạt tài khoản & Active Directory",
    shortName: "Bảo vệ danh tính",
    description:
      "Phát hiện sớm nguy cơ lộ thông tin đăng nhập, lạm dụng MFA, Kerberoasting và các bất thường trên Active Directory / Microsoft Entra ID."
  },
  {
    id: "compliance",
    name: "Lưu trữ log & đáp ứng kiểm toán (ISO 27001, PCI-DSS)",
    shortName: "Kiểm toán & Log",
    description:
      "Đáp ứng nhu cầu lưu trữ log dài hạn, quản trị truy cập, đối chiếu lỗ hổng và ánh xạ khung kiểm soát kỹ thuật theo tiêu chuẩn ISO 27001, PCI-DSS, NIST CSF và CIS v8."
  },
  {
    id: "vciso-risk",
    name: "Quản lý bề mặt tấn công & báo cáo C-Level",
    shortName: "Rủi ro & C-Level",
    description:
      "Đo lường liên tục bề mặt tấn công bên ngoài và nội bộ, chấm điểm ưu tiên rủi ro và chuyển đổi dữ liệu kỹ thuật thành báo cáo quản trị cho lãnh đạo."
  }
];

window.SP.CORE_LAYERS = [
  {
    id: "unified-context-lake",
    ringIndex: 1,
    enLabel: "UNIFIED CONTEXT LAKE",
    viTitle: "Unified Context Lake — Kho dữ liệu ngữ cảnh hợp nhất",
    shortSummary:
      "Nền tảng dữ liệu trung tâm của Sophos Fusion, thu thập và chuẩn hóa telemetry từ các sản phẩm Sophos cùng hơn 500 nguồn tích hợp bên thứ ba.",
    description:
      "Unified Context Lake xóa bỏ tình trạng dữ liệu phân mảnh (data silos) trong doanh nghiệp. Thay vì mỗi công cụ lưu trữ log tách rời, tín hiệu từ Endpoint, Firewall, NDR, Email, Cloud, Identity và hơn 500 bộ tích hợp bên thứ ba (kết hợp giữa Sophos Fusion và công nghệ Secureworks Taegis) được hợp nhất vào một kho dữ liệu ngữ cảnh chung. Nhờ đó, hệ thống vừa phục vụ điều tra XDR/MDR nhanh chóng, vừa lưu trữ log dài hạn cho Next-Gen SIEM với chi phí dễ dự toán.",
    keyMetrics: [
      "500+ nguồn tích hợp từ hệ sinh thái Sophos và các hãng bảo mật bên thứ ba",
      "Chuẩn hóa dữ liệu đa miền (Endpoint, Network, Cloud, Identity)",
      "Lưu trữ log dài hạn nhiều năm phục vụ điều tra và kiểm toán",
      "Cung cấp dữ liệu ngữ cảnh thống nhất cho Agentic AI và chuyên gia SOC"
    ],
    customerBenefits: [
      "Giảm điểm mù bảo mật: cảnh báo được gắn ngữ cảnh người dùng, thiết bị và luồng mạng liên quan.",
      "Tận dụng hạ tầng sẵn có: kết nối dễ dàng với tường lửa, nền tảng cloud hoặc IAM mà doanh nghiệp đang vận hành.",
      "Truy vấn nhanh lịch sử sự cố và xuất báo cáo phục vụ kiểm toán ISO 27001, PCI-DSS, NIST CSF, CIS v8."
    ],
    relatedProductIds: [
      "sophos-xdr",
      "sophos-next-gen-siem",
      "sophos-mdr",
      "sophos-ndr"
    ]
  },
  {
    id: "synchronized-security",
    ringIndex: 2,
    enLabel: "SYNCHRONIZED SECURITY™",
    viTitle: "Synchronized Security™ — Bảo mật đồng bộ tự động",
    shortSummary:
      "Cơ chế Security Heartbeat™ giúp các điểm kiểm soát Sophos chia sẻ trạng thái an toàn và tự động cô lập thiết bị vi phạm chính sách trong vài giây.",
    description:
      "Synchronized Security™ kết nối các điểm kiểm soát rời rạc thành một cơ chế phản ứng phối hợp qua giao thức Security Heartbeat™. Khi Sophos Endpoint, MDR hoặc ITDR phát hiện thiết bị hay tài khoản có dấu hiệu xâm nhập (Heartbeat™ Đỏ), tín hiệu lập tức gửi tới Firewall, Switch, Wireless và Workspace Protection để ngăn lây lan ngang, siết quyền truy cập và cô lập phân vùng mạng tự động mà không cần thao tác thủ công.",
    keyMetrics: [
      "Phối hợp phản ứng và cô lập thiết bị có dấu hiệu xâm nhập trong vài giây qua Security Heartbeat™",
      "Liên kết tự động giữa Endpoint ↔ Firewall ↔ Switch ↔ Wireless ↔ ITDR",
      "Tự động khôi phục kết nối bình thường sau khi thiết bị được xử lý sạch và trở lại trạng thái Xanh",
      "Nhận diện các ứng dụng chưa phân loại (Synchronized App Control) dựa trên tín hiệu từ Endpoint"
    ],
    customerBenefits: [
      "Ngăn chặn kịp thời ransomware lây lan sang máy chủ và chi nhánh ngay cả ngoài giờ hành chính.",
      "Giảm tải thao tác thủ công cho đội ngũ IT quy mô nhỏ nhờ khả năng tự cô lập theo chính sách.",
      "Gia tăng hiệu quả phòng thủ khi kết hợp nhiều lớp sản phẩm Sophos trong cùng một hệ thống quản trị."
    ],
    relatedProductIds: [
      "sophos-endpoint",
      "sophos-firewall",
      "sophos-switch",
      "sophos-wireless",
      "sophos-itdr"
    ]
  },
  {
    id: "agentic-autonomy",
    ringIndex: 3,
    enLabel: "AGENTIC AUTONOMY + HUMAN JUDGMENT",
    viTitle: "Agentic Autonomy + Human Judgment — Agentic AI & Chuyên gia SOC",
    shortSummary:
      "Kết hợp Agentic AI tự động xử lý ~52% vụ việc trong ~89 giây cùng đội ngũ chuyên gia SOC và CISO bảo vệ hơn 625.000 tổ chức toàn cầu.",
    description:
      "Kiến trúc Sophos Fusion 2026 kết hợp giữa Agentic AI tự vận hành và kinh nghiệm đánh giá của đội ngũ chuyên gia SOC. Xây dựng trên dữ liệu bảo vệ hơn 625.000 tổ chức toàn cầu cùng công nghệ Secureworks, Agentic AI tự động sàng lọc nhiễu, phân tích chuỗi tấn công đa lớp và xử lý khoảng 52% vụ việc trong thời gian trung bình ~89 giây. Với các sự cố phức tạp hoặc quyết định tác động cao, đội ngũ kỹ sư SOC 24/7 trực tiếp giám sát theo nguyên tắc Human-in-the-loop và Human-on-the-loop để bảo đảm độ chính xác.",
    keyMetrics: [
      "625.000+ tổ chức toàn cầu được bảo vệ, tạo nguồn dữ liệu mối đe dọa thực tế phong phú",
      "~52% số vụ việc được Agentic AI tự động điều tra và xử lý theo quy trình chuẩn hóa",
      "~89 giây thời gian trung bình AI xử lý và đóng một vụ việc",
      "Mô hình Human-in-the-loop / Human-on-the-loop giúp kiểm soát rủi ro và giảm cảnh báo giả"
    ],
    customerBenefits: [
      "Rút ngắn đáng kể thời gian phát hiện và xử lý (MTTD/MTTR), kịp thời hạn chế thiệt hại trước khi mã độc lan rộng.",
      "Giảm áp lực cho đội ngũ IT/SOC nội bộ trước khối lượng lớn cảnh báo nhiễu hằng ngày.",
      "Duy trì sự kiểm soát và giải trình rõ ràng từ chuyên gia an ninh mạng đối với các tình huống nhạy cảm."
    ],
    relatedProductIds: [
      "sophos-mdr",
      "sophos-xdr",
      "sophos-ciso-advantage",
      "sophos-edr",
      "sophos-ai-defense"
    ]
  },
  {
    id: "control-points",
    ringIndex: 4,
    enLabel: "CONTROL POINTS",
    viTitle: "Control Points — Hệ thống điểm kiểm soát đa lớp",
    shortSummary:
      "Vòng bảo vệ ngoài cùng gồm 16 giải pháp chuyên sâu bao phủ từ Endpoint, Network, Workspace, Identity đến quản trị rủi ro và bảo vệ AI.",
    description:
      "Control Points là tầng thực thi chính sách bảo mật trực tiếp trên toàn bộ hạ tầng doanh nghiệp. Hệ sinh thái gồm 16 giải pháp thuộc 6 nhóm chính: Thiết bị đầu cuối (Endpoint, Mobile), Hạ tầng mạng (Firewall, Switch, Wireless, NDR), Workspace & Email (Email, Workspace Protection), Danh tính (ITDR), Vận hành SOC (EDR, XDR, MDR, Next-Gen SIEM) và Quản trị rủi ro/AI (Managed Risk, AI Defense, CISO Advantage). Doanh nghiệp có thể triển khai từng giải pháp theo ưu tiên và mở rộng dần trên nền tảng Sophos Fusion.",
    keyMetrics: [
      "16 giải pháp trong hệ sinh thái bao phủ 6 nhóm bề mặt tấn công phổ biến",
      "Triển khai linh hoạt trên môi trường On-Premises, Hybrid Work và Multi-Cloud",
      "Lộ trình mở rộng theo từng giai đoạn trên một giao diện Sophos Fusion",
      "Mỗi điểm kiểm soát vừa phòng thủ tại chỗ vừa cấp tín hiệu cho Unified Context Lake"
    ],
    customerBenefits: [
      "Giảm thiểu rủi ro từ các mối đe dọa phổ biến như ransomware, email lừa đảo, rò rỉ dữ liệu qua GenAI và chiếm đoạt tài khoản AD/Entra ID.",
      "Đơn giản hóa công tác quản trị và tích hợp khi hợp nhất nhiều giải pháp về cùng một nền tảng.",
      "Dễ dàng mở rộng quy mô bảo mật theo ngân sách và mức độ trưởng thành từng năm."
    ],
    relatedProductIds: [
      "sophos-endpoint",
      "sophos-firewall",
      "sophos-workspace-protection",
      "sophos-ai-defense",
      "sophos-itdr",
      "sophos-managed-risk"
    ]
  }
];

window.SP.SEGMENTS = ["SMB", "Mid-Market", "Enterprise", "MSP"];