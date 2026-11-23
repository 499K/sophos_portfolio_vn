window.SP = window.SP || {};

window.SP.COMPARISONS = {
  matrices: [
    {
      id: "endpoint-edr-xdr-mdr",
      title: "Endpoint vs EDR vs XDR vs MDR — Chọn cấp độ nào?",
      subtitle:
        "So sánh bốn cấp độ bảo vệ từ ngăn chặn trên thiết bị đầu cuối đến điều tra đa lớp và dịch vụ giám sát SOC 24/7.",
      columns: [
        { key: "endpoint", label: "Sophos Endpoint", highlight: false },
        { key: "edr", label: "Sophos EDR", highlight: false },
        { key: "xdr", label: "Sophos XDR", highlight: false },
        { key: "mdr", label: "Sophos MDR", highlight: true }
      ],
      rows: [
        {
          criteria: "Trọng tâm cốt lõi",
          values: {
            endpoint:
              "Ngăn chặn tự động ransomware, khai thác lỗ hổng và mã độc bằng AI cùng CryptoGuard.",
            edr: "Bổ sung năng lực phát hiện, truy vết tiến trình và điều tra sự cố trên máy trạm và máy chủ.",
            xdr: "Tương quan dữ liệu đa lớp (Endpoint, Firewall, Email, Cloud, Identity và nguồn bên thứ ba).",
            mdr: "Dịch vụ chuyên gia SOC Sophos giám sát, săn tìm mối đe dọa và hỗ trợ ứng cứu 24/7."
          }
        },
        {
          criteria: "Phạm vi dữ liệu (Telemetry)",
          values: {
            endpoint:
              "Sự kiện ngăn chặn mối đe dọa tại thiết bị đầu cuối (Windows, macOS, Linux, Server).",
            edr: "Lịch sử tiến trình, tập tin, registry và chuỗi thực thi trên thiết bị đầu cuối.",
            xdr: "Unified Context Lake hợp nhất dữ liệu mạng, email, danh tính, đám mây và thiết bị với 500+ tích hợp đa hãng.",
            mdr: "Dữ liệu XDR kết hợp trí tuệ đe dọa toàn cầu từ hơn 625.000 tổ chức được bảo vệ."
          }
        },
        {
          criteria: "Nhân lực vận hành phía khách hàng",
          values: {
            endpoint: "Đội IT tổng hợp quản trị thuận tiện với cơ chế ngăn chặn tự động.",
            edr: "Phù hợp nhân sự IT/Security có kỹ năng truy vết và phân tích nguyên nhân gốc rễ.",
            xdr: "Phù hợp đội ngũ SOC nội bộ (In-house SecOps) cần bảng điều khiển hợp nhất.",
            mdr: "Phù hợp tổ chức chưa có đội SOC trực 24/7; IT nội bộ phối hợp theo quy trình định sẵn."
          }
        },
        {
          criteria: "Ứng cứu ngoài giờ (Ban đêm / Cuối tuần)",
          values: {
            endpoint: "Tự động chặn theo chính sách; đội IT kiểm tra báo cáo khi làm việc.",
            edr: "Cảnh báo sự cố để đội IT truy cập từ xa thực hiện cô lập hoặc điều tra thêm.",
            xdr: "Cung cấp ngữ cảnh đa lớp và hành động phản ứng do đội SecOps nội bộ quyết định.",
            mdr: "Đội ngũ MDR kết hợp Agentic AI (xử lý ~52% ca tự động trong ~89 giây) trực 24/7/365."
          }
        },
        {
          criteria: "Cấp phép & Điều kiện",
          values: {
            endpoint:
              "Độc lập (Sophos Endpoint – User / Server hoặc gói SMB Sophos Endpoint 100); tính theo User và Server.",
            edr: "Độc lập (đã gồm lớp Sophos Endpoint, không cần mua riêng Endpoint); nâng cấp qua license.",
            xdr: "Độc lập (đã gồm Endpoint + EDR); là gói nền tảng bắt buộc cho Next-Gen SIEM và AI Defense.",
            mdr: "Độc lập (Sophos MDR và Sophos MDR Plus, đã gồm lớp Endpoint/XDR); là nền tảng cho Managed Risk, Next-Gen SIEM và AI Defense (tích hợp linh hoạt cùng NDR)."
          }
        },
        {
          criteria: "Phù hợp nhất cho",
          values: {
            endpoint: "Tổ chức cần lớp bảo vệ máy trạm và máy chủ trước ransomware và mã độc.",
            edr: "Doanh nghiệp có nhân sự kỹ thuật muốn tự điều tra sâu hoạt động trên thiết bị.",
            xdr: "Doanh nghiệp Mid-Market/Enterprise có đội SecOps cần hợp nhất log và telemetry.",
            mdr: "Tổ chức thiếu nhân sự trực SOC 24/7 hoặc muốn bổ sung Breach Protection Warranty (đi kèm gói Sophos MDR Plus theo điều kiện áp dụng)."
          }
        }
      ],
      partnerTakeaway:
        "Lưu ý tư vấn thực tế: Cả bốn cấp độ đều có thể mua khởi điểm độc lập mà không cần mua chồng chéo license Endpoint trước. Nếu khách hàng không có nhân sự trực cảnh báo ngoài giờ hành chính, nên ưu tiên giới thiệu Sophos MDR / MDR Plus thay vì tự vận hành EDR/XDR; nếu khách hàng đã có đội SecOps và muốn giữ quyền tự chủ hoặc mở rộng lên Next-Gen SIEM, Sophos XDR là điểm xuất phát phù hợp."
    },
    {
      id: "managed-risk-vs-ciso-advantage",
      title: "Managed Risk vs CISO Advantage — Quản lý Lỗ hổng hay Chiến lược vCISO?",
      subtitle:
        "Phân biệt lớp rà soát lỗ hổng kỹ thuật (Powered by Tenable) và lớp quản trị rủi ro chiến lược ứng dụng Agentic AI.",
      columns: [
        { key: "managedRisk", label: "Sophos Managed Risk", highlight: false },
        { key: "cisoAdvantage", label: "Sophos CISO Advantage", highlight: true },
        { key: "combined", label: "Kết hợp cả hai", highlight: false }
      ],
      rows: [
        {
          criteria: "Vai trò chính",
          values: {
            managedRisk:
              "Tìm kiếm, phân loại và sắp xếp thứ tự ưu tiên vá lỗ hổng cùng bề mặt tấn công (ASM).",
            cisoAdvantage:
              "Tổng hợp rủi ro đa nguồn bằng Agentic AI, đối chiếu khung chuẩn và hỗ trợ báo cáo lãnh đạo.",
            combined:
              "Kết nối quy trình từ phát hiện lỗ hổng kỹ thuật đến hoạch định lộ trình giảm thiểu rủi ro."
          }
        },
        {
          criteria: "Công nghệ & Dữ liệu lõi",
          values: {
            managedRisk: "Powered by Tenable kết hợp ngữ cảnh thực tế từ đội ngũ Sophos MDR.",
            cisoAdvantage:
              "Agentic AI tổng hợp tín hiệu từ hệ sinh thái Sophos Fusion.",
            combined:
              "Kết quả rà soát lỗ hổng từ Managed Risk được phản ánh vào hồ sơ rủi ro trên CISO Advantage."
          }
        },
        {
          criteria: "Đối tượng sử dụng trực tiếp",
          values: {
            managedRisk:
              "IT Infrastructure, quản trị hệ thống và SecOps cần danh sách lỗ hổng ưu tiên khắc phục.",
            cisoAdvantage:
              "CIO/CISO, Ban Giám Đốc và đối tác cung cấp dịch vụ tư vấn vCISO.",
            combined:
              "Đội kỹ thuật có danh sách đầu việc vá lỗi; cấp quản lý có số liệu phục vụ quyết định ngân sách."
          }
        },
        {
          criteria: "Đáp ứng tiêu chuẩn & Tuân thủ",
          values: {
            managedRisk:
              "Hỗ trợ nhu cầu rà quét lỗ hổng định kỳ và kiểm soát tài sản phơi nhiễm Internet.",
            cisoAdvantage:
              "Đối chiếu tự động theo các khung chuẩn NIST CSF, ISO 27001 và CIS Controls v8.",
            combined:
              "Vừa có dữ liệu kiểm tra lỗ hổng định kỳ, vừa có bảng đối chiếu theo chuẩn quốc tế."
          }
        },
        {
          criteria: "Cấp phép & Điều kiện",
          values: {
            managedRisk:
              "Gói Add-on bắt buộc có Sophos MDR hoặc Sophos MDR Plus trước; không bán độc lập, khớp số User + Server của MDR.",
            cisoAdvantage:
              "Độc lập (Standalone — Thuê bao theo User; không bắt buộc gói Sophos nền tảng trước), hỗ trợ thuê bao năm hoặc MSP Flex hàng tháng.",
            combined:
              "Cần thuê bao nền tảng Sophos MDR / MDR Plus để kích hoạt Managed Risk, kết hợp CISO Advantage theo số User."
          }
        },
        {
          criteria: "Giá trị cho MSP / Partner",
          values: {
            managedRisk:
              "Cung cấp thông tin cụ thể về bề mặt tấn công để mở rộng trao đổi kỹ thuật với khách hàng đang dùng MDR.",
            cisoAdvantage:
              "Hỗ trợ chuẩn hóa dữ liệu đánh giá cho các buổi họp QBR và gói dịch vụ tư vấn vCISO định kỳ.",
            combined:
              "Tạo sự liên thông giữa dịch vụ giám sát vận hành (MDR + Managed Risk) và tư vấn quản trị."
          }
        }
      ],
      partnerTakeaway:
        "Lưu ý quan trọng về điều kiện cấp phép: Sophos Managed Risk là gói bổ sung bắt buộc phải có Sophos MDR hoặc Sophos MDR Plus làm nền tảng và khớp tổng số User + Server, không bán tách rời. Trong khi đó, Managed Risk giải quyết bài toán kỹ thuật 'cần vá lỗ hổng nào trước', còn CISO Advantage hỗ trợ trả lời câu hỏi quản trị 'mức độ sẵn sàng theo ISO 27001 / NIST CSF / CIS v8 đang ở đâu'."
    },
    {
      id: "firewall-vs-workspace-protection",
      title: "Firewall vs Workspace Protection — Bảo vệ Biên mạng hay Không gian làm việc Hybrid?",
      subtitle:
        "Phân định vai trò giữa tường lửa bảo vệ hạ tầng văn phòng và giải pháp trình duyệt bảo mật + ZTNA thay thế SASE cồng kềnh.",
      columns: [
        { key: "firewall", label: "Sophos Firewall", highlight: false },
        { key: "workspace", label: "Sophos Workspace Protection", highlight: true }
      ],
      rows: [
        {
          criteria: "Phạm vi bảo vệ trọng tâm",
          values: {
            firewall:
              "Biên mạng văn phòng, chi nhánh, trung tâm dữ liệu, kết nối SD-WAN và máy chủ nội bộ.",
            workspace:
              "Người dùng làm việc Hybrid, trình duyệt doanh nghiệp, ứng dụng SaaS và truy cập từ xa / BYOD."
          }
        },
        {
          criteria: "Kiến trúc triển khai",
          values: {
            firewall:
              "Thiết bị phần cứng XGS Series (Gen 2), máy ảo (VM) hoặc triển khai trên Cloud (AWS/Azure).",
            workspace:
              "Gói gộp gồm Sophos Protected Browser (công nghệ Island), Sophos ZTNA, DNS Protection for Endpoints và Email Monitoring System."
          }
        },
        {
          criteria: "Kiểm soát dữ liệu SaaS & Web trên trình duyệt",
          values: {
            firewall:
              "Kiểm soát lưu lượng mạng đi qua cổng văn phòng (phụ thuộc giải mã SSL tại tường lửa).",
            workspace:
              "Kiểm soát thao tác sao chép/dán, tải xuống, chụp màn hình và watermark trực tiếp trong Protected Browser."
          }
        },
        {
          criteria: "So sánh với VPN & Heavy SASE",
          values: {
            firewall:
              "Hỗ trợ kết nối Site-to-Site IPsec VPN và SD-WAN ổn định giữa các địa điểm văn phòng.",
            workspace:
              "Thay thế gọn nhẹ cho Remote Access VPN và hạ tầng SASE phức tạp, hạn chế độ trễ định tuyến."
          }
        },
        {
          criteria: "Tích hợp Synchronized Security",
          values: {
            firewall:
              "Nhận Security Heartbeat từ Sophos Endpoint để hạn chế di chuyển ngang và cô lập máy nhiễm mã độc.",
            workspace:
              "Khi dùng cùng Sophos Endpoint hoặc Mobile, kết hợp thêm trạng thái thiết bị cho chính sách truy cập ZTNA."
          }
        },
        {
          criteria: "Cấp phép & Điều kiện",
          values: {
            firewall:
              "Phần cứng XGS / VM + gói thuê bao (Standard Protection, Xstream Protection hoặc Xstream Protection Plus); triển khai độc lập.",
            workspace:
              "Triển khai độc lập (Standalone Bundle) hoặc gói kết hợp Sophos Endpoint Plus Workspace Protection; tính theo User, không bắt buộc mua Sophos Firewall."
          }
        }
      ],
      partnerTakeaway:
        "Hai giải pháp bổ trợ cho nhau theo ngữ cảnh làm việc: Sophos Firewall bảo vệ hạ tầng vật lý, chi nhánh, server và thiết bị IoT tại văn phòng; Sophos Workspace Protection (triển khai độc lập không cần Firewall, hoặc mua gói Sophos Endpoint Plus Workspace Protection) tập trung vào người dùng làm việc từ xa, nhà thầu BYOD và ứng dụng SaaS như một phương án gọn nhẹ thay cho SASE truyền thống."
    },
    {
      id: "nextgen-siem-vs-traditional-siem",
      title: "Sophos Next-Gen SIEM vs SIEM Truyền thống — Tối ưu Chi phí & Tuân thủ",
      subtitle:
        "So sánh mô hình tính phí theo User/Server trên Unified Context Lake với cách tính phí theo dung lượng GB/ngày của SIEM cũ.",
      columns: [
        { key: "traditional", label: "SIEM Truyền thống", highlight: false },
        { key: "nextGen", label: "Sophos Next-Gen SIEM", highlight: true }
      ],
      rows: [
        {
          criteria: "Mô hình định giá (Licensing)",
          values: {
            traditional:
              "Thường tính theo dung lượng log nạp vào (GB/ngày) hoặc EPS, dễ phát sinh chênh lệch khi lưu lượng tăng.",
            nextGen:
              "Tính phí theo số lượng User và Server khớp gói nền tảng thay vì tính phí thuần theo GB log/ngày."
          }
        },
        {
          criteria: "Kiến trúc dữ liệu & Ngữ cảnh",
          values: {
            traditional:
              "Kho lưu trữ log tách rời công cụ điều tra; thường cần tự cấu hình parser và luật tương quan.",
            nextGen:
              "Mở rộng trực tiếp trên Unified Context Lake (500+ tích hợp) dùng chung dữ liệu với Sophos XDR và MDR."
          }
        },
        {
          criteria: "Lưu trữ phục vụ kiểm toán dài hạn",
          values: {
            traditional:
              "Chi phí lưu giữ log dài hạn (3–10 năm) cao, dẫn đến tình trạng phải chọn lọc hoặc tắt bớt nguồn log.",
            nextGen:
              "13 tháng tiêu chuẩn, mở rộng tùy chọn 3, 5, 7 hoặc 10 năm (Data Retention Add-on) cho yêu cầu kiểm toán ISO 27001, PCI-DSS."
          }
        },
        {
          criteria: "Thời gian triển khai & Bảo trì",
          values: {
            traditional:
              "Đòi hỏi thời gian chuẩn hóa parser, quản trị dung lượng lưu trữ và nhân sự bảo trì liên tục.",
            nextGen:
              "Cloud-native trên Sophos Fusion, giảm tải bảo trì hạ tầng lưu trữ và cấu hình ban đầu."
          }
        },
        {
          criteria: "Khả năng vận hành SOC 24/7",
          values: {
            traditional:
              "Chủ yếu cung cấp nền tảng gom log; tổ chức cần tự vận hành hoặc thuê thêm đơn vị giám sát ngoài.",
            nextGen:
              "Phối hợp liền mạch trên cùng nền tảng khi khách hàng sử dụng dịch vụ giám sát Sophos MDR / MDR Plus 24/7."
          }
        },
        {
          criteria: "Cấp phép & Điều kiện",
          values: {
            traditional:
              "Mua license độc lập theo GB/ngày hoặc gói dung lượng kèm hạ tầng lưu trữ riêng.",
            nextGen:
              "Gói Add-on bắt buộc có nền tảng Sophos XDR hoặc Sophos MDR / MDR Plus trước (không bán độc lập); khớp toàn bộ User & Server."
          }
        }
      ],
      partnerTakeaway:
        "Điểm cần làm rõ khi tư vấn: Sophos Next-Gen SIEM là gói Add-on bắt buộc đi kèm Sophos XDR hoặc Sophos MDR / MDR Plus (không bán độc lập). Lợi thế thực tế cho khách hàng đã dùng XDR/MDR là có thể mở rộng lưu trữ log đa nguồn (13 tháng tiêu chuẩn, tùy chọn mở rộng 3, 5, 7 hoặc 10 năm) cho ISO 27001 / PCI-DSS với chi phí dự đoán theo User & Server thay vì lo ngại biến động chi phí theo GB/ngày."
    }
  ],
  bundles: [
    {
      id: "bundle-smb-foundation",
      title: "Gói Nền tảng SMB (Chống Ransomware & Phishing)",
      targetAudience: "Doanh nghiệp vừa và nhỏ (20 – 250 nhân sự), văn phòng vận hành gọn nhẹ",
      problemSolved:
        "Giảm thiểu rủi ro từ ba bề mặt tấn công phổ biến: email lừa đảo (Phishing/BEC), mã hóa ransomware trên máy trạm/máy chủ và xâm nhập qua biên mạng.",
      productIds: ["sophos-endpoint", "sophos-firewall", "sophos-email"],
      synergyHighlight:
        "Ba giải pháp triển khai độc lập nhưng chia sẻ cảnh báo trên Sophos Fusion (trước đây là Sophos Central): Sophos Email lọc tệp và liên kết độc hại trước khi vào hộp thư; nếu mã độc xuất hiện trên thiết bị, Sophos Endpoint (CryptoGuard) khóa tiến trình mã hóa và gửi Security Heartbeat để Sophos Firewall hạn chế lưu lượng ra ngoài.",
      partnerTip:
        "Cấu hình khởi điểm phù hợp để thay thế AV và tường lửa rời rạc; có thể nâng cấp phần Endpoint lên Sophos MDR / MDR Plus khi khách hàng cần thêm đội giám sát 24/7."
    },
    {
      id: "bundle-hybrid-shadow-ai",
      title: "Gói Hybrid Workspace & Chống Shadow AI",
      targetAudience:
        "Doanh nghiệp có nhân sự làm việc từ xa, sử dụng nhà thầu BYOD, ứng dụng SaaS và công cụ GenAI",
      problemSolved:
        "Kiểm soát rò rỉ dữ liệu lên dịch vụ AI công cộng, thay thế VPN truy cập từ xa cũ, bảo vệ thiết bị di động và giám sát rủi ro tài khoản trên Microsoft Entra ID / AD.",
      productIds: [
        "sophos-workspace-protection",
        "sophos-ai-defense",
        "sophos-itdr",
        "sophos-mobile"
      ],
      synergyHighlight:
        "Sophos Protected Browser (công nghệ Island) trong Workspace Protection thực thi kiểm soát dữ liệu trên trình duyệt, đồng thời kết hợp kiểm tra trạng thái tuân thủ từ Sophos Mobile và điểm rủi ro tài khoản từ Sophos ITDR trước khi cấp quyền truy cập ZTNA.",
      partnerTip:
        "Lưu ý điều kiện cấp phép: Workspace Protection, Mobile và ITDR có thể triển khai độc lập; riêng Sophos AI Defense là gói Add-on yêu cầu phải có nền tảng Sophos EDR, XDR hoặc MDR / MDR Plus kèm theo."
    },
    {
      id: "bundle-branch-sync",
      title: "Gói Hạ tầng Chi nhánh Đồng bộ",
      targetAudience:
        "Chuỗi bán lẻ, nhà máy sản xuất, trường học, phòng khám hoặc doanh nghiệp có nhiều chi nhánh",
      problemSolved:
        "Hợp nhất quản trị hạ tầng mạng (Firewall, Switch, Wi-Fi AP6) trên đám mây Sophos Fusion (trước đây là Sophos Central) và bổ sung giám sát lưu lượng nội bộ đối với các thiết bị không cài được agent.",
      productIds: [
        "sophos-firewall",
        "sophos-switch",
        "sophos-wireless",
        "sophos-ndr"
      ],
      synergyHighlight:
        "Firewall, Switch và AP6 Wireless quản trị tập trung qua Sophos Fusion; kết hợp Sophos NDR giám sát thụ động lưu lượng Đông–Tây trong mạng nội bộ (bao gồm hệ thống OT/IoT/camera) để phát hiện sớm hành vi di chuyển ngang.",
      partnerTip:
        "Lưu ý triển khai: Cả 4 giải pháp đều triển khai độc lập — Firewall, Switch và Wireless quản trị qua gói Support and Services; Sophos NDR vận hành độc lập (không bắt buộc có XDR/MDR trước) và chỉ cần hạ tầng cảm biến (máy ảo/phần cứng) cùng cổng SPAN/TAP tại switch lõi."
    },
    {
      id: "bundle-enterprise-secops",
      title: "Gói Doanh nghiệp SecOps Toàn diện 24/7",
      targetAudience:
        "Doanh nghiệp Mid-Market, Enterprise, tài chính, y tế hoặc khách hàng sử dụng dịch vụ vCISO",
      problemSolved:
        "Kết hợp giám sát SOC 24/7, tương quan dữ liệu XDR, lưu trữ log kiểm toán dài hạn (13 tháng tiêu chuẩn, mở rộng 3–10 năm) theo User/Server, ưu tiên vá lỗ hổng bề mặt tấn công và báo cáo chiến lược theo NIST/ISO/CIS v8.",
      productIds: [
        "sophos-mdr",
        "sophos-xdr",
        "sophos-next-gen-siem",
        "sophos-managed-risk",
        "sophos-ciso-advantage"
      ],
      synergyHighlight:
        "Xây dựng trên Unified Context Lake (500+ tích hợp): Sophos Managed Risk rà soát bề mặt tấn công, XDR và Next-Gen SIEM hợp nhất telemetry cùng lưu trữ log 13 tháng – 10 năm, đội ngũ Sophos MDR / MDR Plus hỗ trợ giám sát và ứng cứu 24/7, còn CISO Advantage tổng hợp điểm tuân thủ NIST/ISO/CIS v8 cho Ban Điều Hành.",
      partnerTip:
        "Lưu ý kiến trúc cấp phép: Dùng Sophos MDR / MDR Plus làm gói nền tảng để kích hoạt Add-on Managed Risk và Next-Gen SIEM (khớp số User & Server), hoặc dùng Sophos XDR làm nền tảng cho Next-Gen SIEM nếu khách hàng tự vận hành đội SOC nội bộ."
    }
  ]
};
