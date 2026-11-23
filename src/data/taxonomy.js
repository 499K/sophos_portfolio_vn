window.SP = window.SP || {};

/**
 * Sophos Portfolio 2026 — Taxonomy & Core Sophos Fusion Architecture
 * Ngôn ngữ: Tiếng Việt khách quan, chuẩn kỹ thuật An toàn Thông tin
 */

window.SP.CATEGORIES = [
  {
    id: "endpoint",
    name: "Endpoint & Thiết bị",
    shortName: "Endpoint",
    color: "#00F0FF",
    description:
      "Bảo vệ máy trạm, máy chủ và thiết bị di động trước ransomware, mã độc không tập tin (fileless) và khai thác lỗ hổng dựa trên Deep Learning AI và phân tích hành vi."
  },
  {
    id: "network",
    name: "Hạ tầng Mạng (Network)",
    shortName: "Network",
    color: "#38BDF8",
    description:
      "Phòng thủ biên mạng, phân đoạn nội bộ, kết nối chi nhánh (Firewall, Switch, Wireless) và phân tích lưu lượng mạng sâu (NDR) nhằm hạn chế di chuyển ngang."
  },
  {
    id: "secops",
    name: "Vận hành SOC (SecOps)",
    shortName: "SecOps",
    color: "#60A5FA",
    description:
      "Phát hiện, điều tra, săn tìm mối đe dọa và phản ứng sự cố hợp nhất (EDR, XDR, MDR 24/7, Next-Gen SIEM) kết hợp giữa Agentic AI và chuyên gia SOC."
  },
  {
    id: "identity",
    name: "Bảo mật Danh tính (Identity)",
    shortName: "Identity",
    color: "#A78BFA",
    description:
      "Giám sát và hỗ trợ ngăn chặn tấn công đánh cắp danh tính, leo thang đặc quyền trên Microsoft Entra ID và Active Directory nội bộ."
  },
  {
    id: "workspace",
    name: "Không gian làm việc & Email",
    shortName: "Workspace",
    color: "#34D399",
    description:
      "Bảo vệ người dùng làm việc kết hợp (hybrid), trình duyệt doanh nghiệp (Protected Browser), ZTNA và hệ thống Email trước phishing, BEC và rủi ro rò rỉ dữ liệu."
  },
  {
    id: "governance",
    name: "Quản trị Rủi ro, Chiến lược & AI",
    shortName: "Governance & AI",
    color: "#FBBF24",
    description:
      "Đánh giá rủi ro bề mặt tấn công, kiểm soát việc sử dụng GenAI / Shadow AI theo chính sách và cung cấp góc nhìn quản trị cho CISO / vCISO và Ban Lãnh đạo."
  }
];

window.SP.USE_CASES = [
  {
    id: "anti-ransomware",
    name: "Chống Ransomware & Khôi phục dữ liệu",
    shortName: "Chống Ransomware",
    description:
      "Phát hiện hành vi mã hóa trái phép theo thời gian thực, hỗ trợ khôi phục tệp bị ảnh hưởng và cô lập thiết bị có dấu hiệu xâm nhập trước khi lây lan sang máy chủ."
  },
  {
    id: "soc-247",
    name: "Giám sát & Ứng cứu SOC 24/7",
    shortName: "SOC 24/7",
    description:
      "Săn tìm mối đe dọa, tương quan cảnh báo đa miền và ứng cứu sự cố liên tục 24/7 kết hợp giữa khả năng xử lý của Agentic AI và phán đoán của chuyên gia con người."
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
    name: "Bảo mật Làm việc từ xa & Chi nhánh",
    shortName: "Hybrid & Chi nhánh",
    description:
      "Cung cấp giải pháp bảo vệ gọn nhẹ thay thế kiến trúc SASE phức tạp cho nhân sự từ xa và đồng bộ hạ tầng mạng (Firewall, Switch, Wi-Fi) tại các chi nhánh."
  },
  {
    id: "identity-breach",
    name: "Chống chiếm đoạt Tài khoản & Active Directory",
    shortName: "Bảo vệ Danh tính",
    description:
      "Phát hiện sớm nguy cơ lộ thông tin đăng nhập, lạm dụng MFA, Kerberoasting và các bất thường trên Active Directory / Microsoft Entra ID."
  },
  {
    id: "compliance",
    name: "Lưu trữ log & Đáp ứng kiểm toán (ISO 27001, PCI-DSS)",
    shortName: "Kiểm toán & Log",
    description:
      "Đáp ứng nhu cầu lưu trữ nhật ký dài hạn, quản trị truy cập, đối chiếu lỗ hổng và ánh xạ khung kiểm soát kỹ thuật theo tiêu chuẩn ISO 27001, PCI-DSS, NIST CSF và CIS v8."
  },
  {
    id: "vciso-risk",
    name: "Quản lý Bề mặt tấn công & Báo cáo C-Level",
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
    viTitle: "Unified Context Lake — Hồ Dữ Liệu Ngữ Cảnh Hợp Nhất",
    shortSummary:
      "Nền tảng dữ liệu trung tâm của Sophos Fusion, thu thập và chuẩn hóa telemetry từ các sản phẩm Sophos cùng hơn 500 nguồn tích hợp bên thứ ba.",
    description:
      "Unified Context Lake giúp giảm thiểu tình trạng dữ liệu phân mảnh (data silos) trong doanh nghiệp. Thay vì mỗi công cụ lưu trữ nhật ký tách rời, tín hiệu từ Endpoint, Firewall, NDR, Email, Cloud, Identity và hơn 500 bộ tích hợp bên thứ ba (kết hợp giữa Sophos Fusion (trước đây là Sophos Central) và công nghệ Secureworks Taegis) được tập hợp vào một hồ dữ liệu ngữ cảnh chung. Nhờ đó, hệ thống vừa phục vụ điều tra XDR/MDR nhanh chóng, vừa lưu trữ nhật ký dài hạn cho Next-Gen SIEM với chi phí dễ dự toán.",
    keyMetrics: [
      "500+ nguồn tích hợp từ hệ sinh thái Sophos và các hãng bảo mật bên thứ ba",
      "Chuẩn hóa dữ liệu đa miền (Endpoint, Network, Cloud, Identity)",
      "Lưu trữ nhật ký dài hạn nhiều năm phục vụ điều tra và kiểm toán",
      "Cung cấp dữ liệu ngữ cảnh thống nhất cho Agentic AI và chuyên gia SOC"
    ],
    customerBenefits: [
      "Giảm điểm mù bảo mật: cảnh báo được gắn ngữ cảnh người dùng, thiết bị và luồng mạng liên quan.",
      "Tận dụng hạ tầng sẵn có: kết nối dễ dàng với tường lửa, nền tảng cloud hoặc IAM mà doanh nghiệp đang vận hành.",
      "Hỗ trợ truy vấn lịch sử sự cố và xuất báo cáo phục vụ kiểm toán ISO 27001, PCI-DSS, NIST CSF, CIS v8."
    ],
    partnerPitch:
      "Khi khách hàng gặp khó khăn vì nhiều công cụ bảo mật rời rạc hoặc chi phí SIEM tính theo GB/ngày tăng cao, hãy giới thiệu Unified Context Lake như nền tảng hợp nhất giúp tận dụng hạ tầng hiện hữu và tối ưu chi phí vận hành.",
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
    viTitle: "Synchronized Security™ — Bảo Mật Đồng Bộ Tự Động",
    shortSummary:
      "Cơ chế Security Heartbeat™ giúp các điểm kiểm soát Sophos chia sẻ trạng thái an toàn và tự động cô lập thiết bị vi phạm chính sách trong vài giây.",
    description:
      "Synchronized Security™ kết nối các điểm kiểm soát rời rạc thành một cơ chế phản ứng phối hợp. Thông qua giao thức Security Heartbeat™, khi Sophos Endpoint, MDR hoặc ITDR phát hiện thiết bị hay tài khoản có dấu hiệu bị xâm nhập (trạng thái Heartbeat Đỏ), tín hiệu được gửi tới Sophos Firewall, Sophos Switch, Sophos Wireless và Workspace Protection để tự động hạn chế lưu lượng ngang hàng (lateral movement), kiểm soát quyền truy cập ứng dụng và cô lập phân vùng mạng theo chính sách mà không cần chờ thao tác thủ công.",
    keyMetrics: [
      "Phối hợp phản ứng và cô lập thiết bị có dấu hiệu xâm nhập trong vài giây qua Security Heartbeat™",
      "Liên kết tự động giữa Endpoint ↔ Firewall ↔ Switch ↔ Wireless ↔ ITDR",
      "Tự động khôi phục kết nối bình thường sau khi thiết bị được xử lý sạch và trở lại trạng thái Xanh",
      "Hỗ trợ nhận diện các ứng dụng chưa định danh (Synchronized App Control) dựa trên tín hiệu từ Endpoint"
    ],
    customerBenefits: [
      "Hỗ trợ ngăn chặn ransomware lây lan sang máy chủ và chi nhánh ngay cả ngoài giờ hành chính.",
      "Giảm tải thao tác thủ công cho đội ngũ IT quy mô nhỏ nhờ khả năng tự cô lập theo chính sách.",
      "Gia tăng hiệu quả phòng thủ khi kết hợp nhiều lớp sản phẩm Sophos trong cùng một hệ thống quản trị."
    ],
    partnerPitch:
      "Đây là điểm khác biệt kiến trúc nổi bật của Sophos so với các giải pháp đơn lẻ: minh họa kịch bản máy trạm nhiễm mã độc tự động bị Firewall và Switch cô lập cổng mạng giúp khách hàng thấy rõ giá trị khi triển khai đồng bộ.",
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
    viTitle: "Agentic Autonomy + Human Judgment — AI Tác Tử & Chuyên Gia Con Người",
    shortSummary:
      "Kết hợp Agentic AI tự động xử lý ~52% vụ việc trong ~89 giây cùng đội ngũ chuyên gia SOC và CISO bảo vệ hơn 625.000+ tổ chức toàn cầu.",
    description:
      "Kiến trúc Sophos Fusion 2026 kết hợp giữa các AI Tác tử (Agentic AI) và sự đánh giá của chuyên gia con người. Được xây dựng trên kinh nghiệm bảo vệ hơn 625.000+ tổ chức toàn cầu và công nghệ từ Secureworks, các AI Agents hỗ trợ sàng lọc nhiễu, phân tích chuỗi tấn công đa lớp và xử lý khoảng 52% số vụ việc trong thời gian trung bình ~89 giây. Với các sự cố phức tạp hoặc quyết định tác động cao tới hệ thống vận hành, chuyên gia SOC 24/7 giám sát theo nguyên tắc Human-in-the-loop và Human-on-the-loop để đảm bảo độ tin cậy.",
    keyMetrics: [
      "625.000+ tổ chức toàn cầu được bảo vệ, tạo nguồn dữ liệu mối đe dọa thực tế phong phú",
      "~52% số vụ việc được Agentic AI tự động điều tra và xử lý theo quy trình chuẩn hóa",
      "~89 giây thời gian trung bình để AI Agents phân tích và đóng một vụ việc",
      "Mô hình Human-in-the-loop / Human-on-the-loop giúp kiểm soát rủi ro và giảm cảnh báo giả"
    ],
    customerBenefits: [
      "Rút ngắn đáng kể thời gian phát hiện và xử lý (MTTD/MTTR), kịp thời hạn chế thiệt hại trước khi mã độc lan rộng.",
      "Giảm áp lực cho đội ngũ IT/SOC nội bộ trước khối lượng lớn cảnh báo nhiễu hằng ngày.",
      "Duy trì sự kiểm soát và giải trình rõ ràng từ chuyên gia an ninh mạng đối với các tình huống nhạy cảm."
    ],
    partnerPitch:
      "Khi khách hàng băn khoăn về việc AI tự động có thể chặn nhầm hệ thống sản xuất hoặc dịch vụ con người phản ứng chậm, hãy dẫn chứng số liệu 625.000+ tổ chức, ~52% case xử lý trong ~89 giây và cơ chế Human-on-the-loop.",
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
    viTitle: "Control Points — Hệ Thống Điểm Kiểm Soát Đa Lớp",
    shortSummary:
      "Vòng bảo vệ ngoài cùng gồm 16 giải pháp chuyên sâu bao phủ từ Endpoint, Network, Workspace, Identity đến Quản trị Rủi ro và Bảo vệ AI.",
    description:
      "Control Points là tầng thực thi chính sách bảo mật trực tiếp tại các điểm chạm của doanh nghiệp hiện đại. Hệ sinh thái gồm 16 giải pháp thuộc 6 nhóm chính: Thiết bị đầu cuối (Endpoint, Mobile), Hạ tầng mạng (Firewall, Switch, Wireless, NDR), Không gian làm việc (Email, Workspace Protection), Danh tính (ITDR), Vận hành SOC (EDR, XDR, MDR, Next-Gen SIEM) và Quản trị rủi ro/AI (Managed Risk, AI Defense, CISO Advantage). Doanh nghiệp có thể triển khai từng giải pháp theo ưu tiên và mở rộng dần trên nền tảng Sophos Fusion (trước đây là Sophos Central).",
    keyMetrics: [
      "16 giải pháp trong hệ sinh thái bao phủ 6 nhóm bề mặt tấn công phổ biến",
      "Hỗ trợ triển khai trên môi trường On-Premises, Hybrid Work và Multi-Cloud",
      "Lộ trình mở rộng linh hoạt theo từng giai đoạn trên một giao diện Sophos Fusion",
      "Mỗi điểm kiểm soát vừa phòng thủ tại chỗ vừa cấp tín hiệu cho Unified Context Lake"
    ],
    customerBenefits: [
      "Giảm thiểu các lỗ hổng phổ biến từ ransomware, email lừa đảo, rò rỉ dữ liệu qua GenAI đến xâm nhập tài khoản AD/Entra ID.",
      "Đơn giản hóa công tác quản trị và tích hợp khi hợp nhất nhiều giải pháp về cùng một nền tảng.",
      "Dễ dàng mở rộng quy mô bảo mật theo ngân sách và mức độ trưởng thành từng năm."
    ],
    partnerPitch:
      "Sử dụng bản đồ 16 Control Points để rà soát hiện trạng cùng khách hàng (Whitespace Mapping): xác định các lớp bảo vệ đã có và chỉ ra những khoảng trống rủi ro (như ITDR, AI Defense, Workspace Protection, Managed Risk) cần bổ sung theo lộ trình.",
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